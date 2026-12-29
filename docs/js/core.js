/* Core logic for the tracker: dates, the revision schedule, per-problem stats, streaks and merging.
   No DOM access here, so it can be tested in Node as well as used in the browser. */
(function (root) {
  'use strict';

  const DAY_MS = 86400000;
  const MAX_INTERVAL = 60;     // days; the schedule never pushes a problem further out than this
  const MASTER_INTERVAL = 30;  // a problem counts as mastered once its interval reaches this with a clean solve
  const FIRST_INTERVAL = { clean: 3, slow: 2, help: 1 };
  const STAGED_FIRST = { clean: 14, slow: 7, help: 3 }; // staged problems take 45 minutes, so they come back later

  const RATINGS = {
    clean: { label: 'Clean AC', hint: 'Solved alone, within the target time' },
    slow: { label: 'Slow AC', hint: 'Solved, but slow, buggy or after several tries' },
    help: { label: 'Peeked', hint: 'Needed hints, the editorial or a video' },
  };

  // ---------- dates (local calendar days as 'YYYY-MM-DD') ----------
  const pad = (n) => (n < 10 ? '0' : '') + n;
  function todayStr(d) {
    d = d || new Date();
    return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
  }
  function dayNum(s) {
    const p = s.split('-');
    return Math.round(Date.UTC(+p[0], +p[1] - 1, +p[2]) / DAY_MS);
  }
  function dayStr(n) {
    const d = new Date(n * DAY_MS);
    return d.getUTCFullYear() + '-' + pad(d.getUTCMonth() + 1) + '-' + pad(d.getUTCDate());
  }
  const daysBetween = (a, b) => dayNum(b) - dayNum(a);
  const addDays = (s, n) => dayStr(dayNum(s) + n);
  const weekday = (s) => new Date(dayNum(s) * DAY_MS).getUTCDay(); // 0 = Sunday
  function isDay(s) {
    return typeof s === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(s) && dayStr(dayNum(s)) === s;
  }

  function newId() {
    return Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 8);
  }

  // ---------- entries ----------
  function sortEntries(list) {
    return list.slice().sort((a, b) => (a.date < b.date ? -1 : a.date > b.date ? 1 : (a.ts || 0) - (b.ts || 0)));
  }

  /* Replays a problem's solve history and returns its current review interval and due date.
     Several logs on the same day count once (the last one wins). Reviewing early grows the
     interval from the days that actually passed, not from the scheduled interval.
     `first` sets the starting intervals (FIRST_INTERVAL unless given). */
  function schedule(entries, first) {
    first = first || FIRST_INTERVAL;
    const days = [];
    for (const e of sortEntries(entries)) {
      const last = days[days.length - 1];
      if (last && last.date === e.date) last.rating = e.rating;
      else days.push({ date: e.date, rating: e.rating });
    }
    if (!days.length) return null;
    let interval = 0;
    let prev = null;
    days.forEach((d, i) => {
      if (i === 0) {
        interval = first[d.rating] || 1;
      } else {
        const elapsed = daysBetween(prev, d.date);
        const base = Math.max(1, Math.min(elapsed, interval * 2));
        if (d.rating === 'help') interval = first.help;
        else if (d.rating === 'slow') interval = Math.min(MAX_INTERVAL, Math.max(first.slow, Math.round(base * 1.3)));
        else interval = Math.min(MAX_INTERVAL, Math.max(base + 2, Math.round(base * 2.2)));
      }
      prev = d.date;
    });
    const last = days[days.length - 1];
    return { interval, lastDate: last.date, due: addDays(last.date, interval), lastRating: last.rating, solveDays: days.length };
  }

  function problemStats(entries, today, first) {
    const list = sortEntries(entries || []);
    if (!list.length) return { count: 0, status: 'new', entries: [] };
    const sch = schedule(list, first);
    const gaps = [];
    for (let i = 1; i < list.length; i++) gaps.push(daysBetween(list[i - 1].date, list[i].date));
    const mins = list.map((e) => e.minutes).filter((m) => m > 0);
    const dueIn = daysBetween(today, sch.due);
    const mastered = sch.interval >= MASTER_INTERVAL && sch.lastRating === 'clean';
    return {
      count: list.length,
      entries: list,
      first: list[0].date,
      last: list[list.length - 1].date,
      daysSince: daysBetween(list[list.length - 1].date, today),
      gaps,
      interval: sch.interval,
      due: sch.due,
      dueIn,
      lastRating: sch.lastRating,
      mastered,
      status: dueIn <= 0 ? 'due' : mastered ? 'mastered' : 'scheduled',
      avgMin: mins.length ? Math.round(mins.reduce((a, b) => a + b, 0) / mins.length) : null,
      bestMin: mins.length ? Math.min.apply(null, mins) : null,
      lastMin: list[list.length - 1].minutes || null,
    };
  }

  /* date -> list of {pid, entry, kind: 'first' | 'revision', n, gap} */
  function buildActivity(logsByPid) {
    const byDate = new Map();
    for (const pid of Object.keys(logsByPid)) {
      const list = sortEntries(logsByPid[pid]);
      list.forEach((e, i) => {
        const item = {
          pid,
          entry: e,
          kind: i === 0 ? 'first' : 'revision',
          n: i + 1,
          gap: i === 0 ? null : daysBetween(list[i - 1].date, e.date),
        };
        if (!byDate.has(e.date)) byDate.set(e.date, []);
        byDate.get(e.date).push(item);
      });
    }
    return byDate;
  }

  function streaks(activeDates, today) {
    const dates = Array.from(new Set(activeDates)).sort();
    let longest = 0;
    let run = 0;
    let prev = null;
    for (const d of dates) {
      run = prev && daysBetween(prev, d) === 1 ? run + 1 : 1;
      if (run > longest) longest = run;
      prev = d;
    }
    const set = new Set(dates);
    let current = 0;
    let d = set.has(today) ? today : addDays(today, -1);
    while (set.has(d)) {
      current++;
      d = addDays(d, -1);
    }
    return { current, longest, activeDays: dates.length, todayDone: set.has(today) };
  }

  function scoreGuess(guess, actual, patterns) {
    if (guess === actual) return 'exact';
    if (patterns[guess] && patterns[guess] === patterns[actual]) return 'close';
    return 'miss';
  }

  // ---------- state ----------
  function defaultSettings() {
    return {
      theme: 'system',
      targets: { Easy: 15, Medium: 25, Hard: 40 },
      lastExport: 0,
      ui: {
        tab: 'sheet',
        groupBy: 'section',
        filters: { q: '', diff: 'all', status: 'all', source: 'all', pattern: 'all', prio: { core: true, extra: true, optional: true } },
        collapsed: {},
        stage: {},
        practicePool: 'unsolved',
      },
      gist: { id: '', token: '', auto: false, last: 0 },
    };
  }

  function emptyState() {
    return { v: 1, logs: {}, meta: {}, deleted: {}, custom: [], customDeleted: {}, guesses: [], settings: defaultSettings(), timer: null, updatedAt: 0 };
  }

  const isObj = (x) => x && typeof x === 'object' && !Array.isArray(x);

  /* Accepts anything (old versions, partial imports) and returns a well-formed state. */
  function normalizeState(raw) {
    const s = emptyState();
    if (!isObj(raw)) return s;
    if (isObj(raw.logs)) {
      for (const pid of Object.keys(raw.logs)) {
        const list = Array.isArray(raw.logs[pid]) ? raw.logs[pid] : [];
        const clean = list
          .filter((e) => isObj(e) && isDay(e.date) && RATINGS[e.rating])
          .map((e) => {
            const out = { id: String(e.id || newId()), date: e.date, ts: +e.ts || 0, rating: e.rating };
            if (+e.minutes > 0) out.minutes = Math.round(+e.minutes);
            if (e.note) out.note = String(e.note).slice(0, 2000);
            return out;
          });
        if (clean.length) s.logs[pid] = clean;
      }
    }
    if (isObj(raw.meta)) {
      for (const pid of Object.keys(raw.meta)) {
        const m = raw.meta[pid];
        if (!isObj(m)) continue;
        s.meta[pid] = { star: !!m.star, note: m.note ? String(m.note) : '', t: +m.t || 0 };
      }
    }
    if (isObj(raw.deleted)) for (const k of Object.keys(raw.deleted)) s.deleted[k] = +raw.deleted[k] || 1;
    if (isObj(raw.customDeleted)) for (const k of Object.keys(raw.customDeleted)) s.customDeleted[k] = +raw.customDeleted[k] || 1;
    if (Array.isArray(raw.custom)) {
      s.custom = raw.custom
        .filter((c) => isObj(c) && c.id && c.title)
        .map((c) => ({
          id: String(c.id), title: String(c.title), url: String(c.url || ''), diff: ['Easy', 'Medium', 'Hard'].includes(c.diff) ? c.diff : 'Medium',
          sec: String(c.sec || 'custom'), pat: String(c.pat || 'Other'), prio: ['core', 'extra', 'optional'].includes(c.prio) ? c.prio : 'core', t: +c.t || 0,
        }));
    }
    if (Array.isArray(raw.guesses)) {
      s.guesses = raw.guesses.filter((g) => isObj(g) && g.id && g.pid && g.result).map((g) => ({
        id: String(g.id), pid: String(g.pid), guess: String(g.guess || ''), actual: String(g.actual || ''), result: String(g.result), ts: +g.ts || 0,
      }));
    }
    if (isObj(raw.settings)) {
      const r = raw.settings;
      if (['system', 'light', 'dark'].includes(r.theme)) s.settings.theme = r.theme;
      if (isObj(r.targets)) for (const k of ['Easy', 'Medium', 'Hard']) if (+r.targets[k] > 0) s.settings.targets[k] = Math.round(+r.targets[k]);
      s.settings.lastExport = +r.lastExport || 0;
      if (isObj(r.ui)) {
        const u = r.ui;
        const su = s.settings.ui;
        if (typeof u.tab === 'string') su.tab = u.tab;
        if (typeof u.groupBy === 'string') su.groupBy = u.groupBy;
        if (isObj(u.collapsed)) su.collapsed = Object.assign({}, u.collapsed);
        if (isObj(u.stage)) {
          for (const pid of Object.keys(u.stage)) {
            const x = u.stage[pid];
            if (isObj(x) && +x.n >= 1 && isDay(x.d)) su.stage[pid] = { n: Math.floor(+x.n), d: x.d };
          }
        }
        if (typeof u.practicePool === 'string') su.practicePool = u.practicePool;
        if (isObj(u.filters)) {
          const f = u.filters;
          for (const k of ['q', 'diff', 'status', 'source', 'pattern']) if (typeof f[k] === 'string') su.filters[k] = f[k];
          if (isObj(f.prio)) for (const k of ['core', 'extra', 'optional']) if (k in f.prio) su.filters.prio[k] = !!f.prio[k];
        }
      }
      if (isObj(r.gist)) {
        s.settings.gist = { id: String(r.gist.id || ''), token: String(r.gist.token || ''), auto: !!r.gist.auto, last: +r.gist.last || 0 };
      }
    }
    if (isObj(raw.timer) && raw.timer.pid) {
      s.timer = { pid: String(raw.timer.pid), start: +raw.timer.start || 0, acc: +raw.timer.acc || 0, running: !!raw.timer.running };
    }
    s.updatedAt = +raw.updatedAt || 0;
    return s;
  }

  /* What goes into backups and the sync gist: everything except the token, the live timer and view settings. */
  function exportable(state) {
    return {
      v: 1,
      app: 'dsa-tracker',
      exportedAt: new Date().toISOString(),
      logs: state.logs,
      meta: state.meta,
      deleted: state.deleted,
      custom: state.custom,
      customDeleted: state.customDeleted,
      guesses: state.guesses,
      settings: { targets: state.settings.targets },
      updatedAt: state.updatedAt,
    };
  }

  /* Union merge used by import and sync. Solve entries are merged by id, deletions are kept as
     tombstones so a deleted entry doesn't come back, and notes/stars take the newer copy. */
  function mergeStates(local, remote) {
    const a = normalizeState(local);
    const b = normalizeState(remote);
    const out = normalizeState(local);
    out.deleted = Object.assign({}, b.deleted, a.deleted);
    const pids = new Set(Object.keys(a.logs).concat(Object.keys(b.logs)));
    out.logs = {};
    for (const pid of pids) {
      const map = new Map();
      for (const e of b.logs[pid] || []) map.set(e.id, e);
      for (const e of a.logs[pid] || []) map.set(e.id, e);
      const list = Array.from(map.values()).filter((e) => !out.deleted[e.id]);
      if (list.length) out.logs[pid] = sortEntries(list);
    }
    out.meta = {};
    for (const pid of new Set(Object.keys(a.meta).concat(Object.keys(b.meta)))) {
      const x = a.meta[pid];
      const y = b.meta[pid];
      out.meta[pid] = !x ? y : !y ? x : (y.t || 0) > (x.t || 0) ? y : x;
    }
    out.customDeleted = Object.assign({}, b.customDeleted, a.customDeleted);
    const cmap = new Map();
    for (const c of b.custom) cmap.set(c.id, c);
    for (const c of a.custom) cmap.set(c.id, c);
    out.custom = Array.from(cmap.values()).filter((c) => !out.customDeleted[c.id]);
    const gmap = new Map();
    for (const g of b.guesses.concat(a.guesses)) gmap.set(g.id, g);
    out.guesses = Array.from(gmap.values()).sort((x, y) => x.ts - y.ts);
    out.updatedAt = Math.max(a.updatedAt, b.updatedAt);
    return out;
  }

  const api = {
    DAY_MS, MAX_INTERVAL, MASTER_INTERVAL, FIRST_INTERVAL, STAGED_FIRST, RATINGS,
    todayStr, dayNum, dayStr, daysBetween, addDays, weekday, isDay, newId,
    sortEntries, schedule, problemStats, buildActivity, streaks, scoreGuess,
    emptyState, defaultSettings, normalizeState, exportable, mergeStates,
  };
  root.DSACore = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
