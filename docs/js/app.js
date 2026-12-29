/* DSA Practice tracker: UI. Plain JavaScript, no build step. Data lives in localStorage
   (key 'dsa-tracker:v1'), with optional backup files and optional sync to a private GitHub gist. */
(function () {
  'use strict';

  const C = window.DSACore;
  const DATA = window.DSA_DATA;
  const STAGED = (window.DSA_STAGED || []).map((p) => Object.assign({}, p, {
    url: '', site: '', num: null, sec: 'staged', pat: 'Design', prio: 'core', nc150: false,
    src: [{ s: 'Staged', g: 'Staged problems', o: 15000 + p.order }],
  }));
  const STORE_KEY = 'dsa-tracker:v1';
  const GIST_FILE = 'dsa-tracker.json';
  const DIFFS = ['Easy', 'Medium', 'Hard'];
  const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const MONTHS_LONG = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  const DOW = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  // ---------- small helpers ----------
  const $ = (s, el) => (el || document).querySelector(s);
  const $$ = (s, el) => Array.from((el || document).querySelectorAll(s));
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const plural = (n, one, many) => n + ' ' + (n === 1 ? one : many || one + 's');
  const pct = (a, b) => (b ? Math.round((100 * a) / b) : 0);

  function fmtDate(s, mode) {
    const d = new Date(C.dayNum(s) * C.DAY_MS);
    const day = d.getUTCDate();
    const m = d.getUTCMonth();
    const y = d.getUTCFullYear();
    const w = DOW[d.getUTCDay()];
    if (mode === 'long') return w + ' ' + day + ' ' + MONTHS_LONG[m] + ' ' + y;
    if (mode === 'year') return day + ' ' + MONTHS[m] + ' ' + y;
    if (mode === 'dow') return w + ' ' + day + ' ' + MONTHS[m];
    return day + ' ' + MONTHS[m];
  }
  function ago(n) {
    if (n <= 0) return 'today';
    if (n === 1) return 'yesterday';
    return n + 'd ago';
  }
  function dueText(n) {
    if (n === 0) return 'Due today';
    if (n < 0) return 'Overdue ' + -n + 'd';
    if (n === 1) return 'Tomorrow';
    return 'In ' + n + 'd';
  }
  function timeAgoMs(ms) {
    const s = Math.round((Date.now() - ms) / 1000);
    if (s < 60) return 'just now';
    if (s < 3600) return Math.round(s / 60) + ' min ago';
    if (s < 86400) return Math.round(s / 3600) + ' h ago';
    return Math.round(s / 86400) + ' d ago';
  }

  const ICON = {
    check: '<path d="M5 12.5l4.2 4.2L19 7"/>',
    clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
    play: '<path d="M8 5.5v13l10.5-6.5z"/>',
    pause: '<path d="M8.5 5.5v13M15.5 5.5v13"/>',
    star: '<path d="M12 3.8l2.5 5.2 5.7.7-4.2 3.9 1.1 5.6L12 16.4l-5.1 2.8 1.1-5.6-4.2-3.9 5.7-.7z"/>',
    more: '<circle cx="5.5" cy="12" r="1.2"/><circle cx="12" cy="12" r="1.2"/><circle cx="18.5" cy="12" r="1.2"/>',
    ext: '<path d="M14 4.5h5.5V10M19.5 4.5L11 13M17 13.5v5a1 1 0 01-1 1H5.5a1 1 0 01-1-1V8a1 1 0 011-1h5"/>',
    chev: '<path d="M6.5 9.5l5.5 5.5 5.5-5.5"/>',
    left: '<path d="M14.5 6L8.5 12l6 6"/>',
    right: '<path d="M9.5 6l6 6-6 6"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M4.6 4.6L6 6M18 18l1.4 1.4M2.5 12h2M19.5 12h2M4.6 19.4L6 18M18 6l1.4-1.4"/>',
    moon: '<path d="M19.5 14.5A8 8 0 019.5 4.5a8 8 0 1010 10z"/>',
    gear: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 00.3 1.8l.1.1a2 2 0 11-2.8 2.8l-.1-.1a1.7 1.7 0 00-1.8-.3 1.7 1.7 0 00-1 1.5V21a2 2 0 11-4 0v-.1a1.7 1.7 0 00-1.1-1.5 1.7 1.7 0 00-1.8.3l-.1.1a2 2 0 11-2.8-2.8l.1-.1a1.7 1.7 0 00.3-1.8 1.7 1.7 0 00-1.5-1H3a2 2 0 110-4h.1a1.7 1.7 0 001.5-1.1 1.7 1.7 0 00-.3-1.8l-.1-.1a2 2 0 112.8-2.8l.1.1a1.7 1.7 0 001.8.3H9a1.7 1.7 0 001-1.5V3a2 2 0 114 0v.1a1.7 1.7 0 001 1.5 1.7 1.7 0 001.8-.3l.1-.1a2 2 0 112.8 2.8l-.1.1a1.7 1.7 0 00-.3 1.8V9a1.7 1.7 0 001.5 1H21a2 2 0 110 4h-.1a1.7 1.7 0 00-1.5 1z"/>',
    search: '<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/>',
    trash: '<path d="M5 7h14M10 7V5h4v2M7 7l1 12h8l1-12"/>',
    x: '<path d="M6 6l12 12M18 6L6 18"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
  };
  const icon = (name, cls, filled) =>
    '<svg class="i ' + (cls || '') + '" viewBox="0 0 24 24" aria-hidden="true"' + (filled ? ' style="fill:currentColor"' : '') + '>' + ICON[name] + '</svg>';

  // ---------- state ----------
  let state = loadState();
  let saveFailed = false;
  function loadState() {
    try {
      const raw = localStorage.getItem(STORE_KEY);
      if (raw) return C.normalizeState(JSON.parse(raw));
    } catch (err) {
      console.warn('Could not read saved data', err);
    }
    return C.emptyState();
  }
  function save(opts) {
    state.updatedAt = Date.now();
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify(state));
      saveFailed = false;
    } catch (err) {
      if (!saveFailed) toast("Couldn't save in this browser. Export a backup from Settings.", { err: true });
      saveFailed = true;
    }
    if (!(opts && opts.noSync)) scheduleSync();
  }
  const ui = () => state.settings.ui;

  // ---------- problems + derived data ----------
  const SECTION_NAME = {};
  DATA.sections.forEach((s) => (SECTION_NAME[s.id] = s.name));
  SECTION_NAME.staged = 'Staged problems';
  SECTION_NAME.custom = 'My problems';
  const SECTION_ORDER = DATA.sections.map((s) => s.id).concat(['staged', 'custom']);
  const PATTERNS = DATA.patterns;
  const PATTERN_LIST = Object.keys(PATTERNS);
  const FAMILIES = Array.from(new Set(Object.values(PATTERNS)));

  let problems = [];
  let byId = new Map();
  let statsById = new Map();
  let activity = new Map();
  let today = C.todayStr();

  function siteOf(url) {
    const m = /^https?:\/\/(?:www\.)?([^/]+)/.exec(url || '');
    if (!m) return '';
    const h = m[1];
    if (h.includes('leetcode')) return 'LeetCode';
    if (h.includes('geeksforgeeks')) return 'GFG';
    if (h.includes('lintcode')) return 'LintCode';
    if (h.includes('codeforces')) return 'Codeforces';
    if (h.includes('hackerrank')) return 'HackerRank';
    return h;
  }
  function customToProblem(c) {
    return {
      id: c.id, title: c.title, url: c.url, diff: c.diff, num: null,
      sec: SECTION_NAME[c.sec] ? c.sec : 'custom', pat: PATTERNS[c.pat] ? c.pat : 'Other', prio: c.prio,
      nc150: false, site: siteOf(c.url), src: [{ s: 'Custom', g: 'My problems', o: 20000 }], custom: true,
    };
  }
  function rebuild() {
    problems = DATA.problems.concat(STAGED, state.custom.filter((c) => !state.customDeleted[c.id]).map(customToProblem));
    byId = new Map(problems.map((p) => [p.id, p]));
    recompute();
  }
  function liveEntries(pid) {
    const list = state.logs[pid];
    return list ? list.filter((e) => !state.deleted[e.id]) : [];
  }
  const firstIntervals = (p) => (p.stages ? C.STAGED_FIRST : C.FIRST_INTERVAL);
  const targetOf = (p) => p.minutes || state.settings.targets[p.diff];
  function recompute() {
    today = C.todayStr();
    statsById = new Map();
    const logs = {};
    for (const p of problems) {
      const en = liveEntries(p.id);
      statsById.set(p.id, C.problemStats(en, today, firstIntervals(p)));
      if (en.length) logs[p.id] = en;
    }
    activity = C.buildActivity(logs);
  }
  const S = (pid) => statsById.get(pid) || { count: 0, status: 'new', entries: [] };
  const metaOf = (pid) => state.meta[pid] || { star: false, note: '', t: 0 };

  function summary(list) {
    let solved = 0, due = 0, mastered = 0;
    for (const p of list) {
      const s = S(p.id);
      if (s.count) solved++;
      if (s.status === 'due') due++;
      if (s.status === 'mastered') mastered++;
    }
    return { total: list.length, solved, due, mastered };
  }
  function streakInfo() {
    return C.streaks(Array.from(activity.keys()), today);
  }
  function dueByDate() {
    const map = new Map();
    for (const p of problems) {
      const s = S(p.id);
      if (!s.count) continue;
      const d = s.dueIn <= 0 ? today : s.due;
      if (!map.has(d)) map.set(d, []);
      map.get(d).push(p);
    }
    return map;
  }
  function heatLevel(n) {
    return n <= 0 ? 0 : n === 1 ? 1 : n <= 3 ? 2 : n <= 5 ? 3 : 4;
  }

  // ---------- filtering + grouping ----------
  function matches(p, f) {
    if (!f.prio[p.prio]) return false;
    if (f.diff !== 'all' && p.diff !== f.diff) return false;
    if (f.pattern !== 'all' && p.pat !== f.pattern) return false;
    if (f.source !== 'all') {
      const has = (name) => p.src.some((s) => s.s === name);
      if (f.source === 'apna-dsa' && !has('Apna DSA')) return false;
      if (f.source === 'apna-dp' && !has('Apna DP')) return false;
      if (f.source === 'added' && !has('Added')) return false;
      if (f.source === 'nc150' && !p.nc150) return false;
      if (f.source === 'staged' && !p.stages) return false;
      if (f.source === 'custom' && !p.custom) return false;
    }
    if (f.status !== 'all') {
      const st = S(p.id);
      if (f.status === 'new' && st.count) return false;
      if (f.status === 'solved' && !st.count) return false;
      if (f.status === 'due' && st.status !== 'due') return false;
      if (f.status === 'mastered' && st.status !== 'mastered') return false;
      if (f.status === 'starred' && !metaOf(p.id).star) return false;
    }
    if (f.q) {
      const hay = [p.title, p.pat, SECTION_NAME[p.sec], p.num ? '#' + p.num + ' ' + p.num : '', p.src.map((s) => s.a || '').join(' ')].join(' ').toLowerCase();
      if (!f.q.toLowerCase().split(/\s+/).filter(Boolean).every((w) => hay.includes(w))) return false;
    }
    return true;
  }
  function narrowing(f) {
    return !!f.q || f.status !== 'all' || f.pattern !== 'all';
  }
  function apnaSource(p) {
    return p.src.find((s) => s.s === 'Apna DP') || p.src[0] || { s: 'Custom', g: 'My problems', o: 20000 };
  }
  function apnaGroupOrder(s) {
    if (s.s === 'Apna DP') return 2850 + Math.floor((s.o - 4000) / 100); // DP sheet right after Day 28
    if (s.s === 'Added') return 9000;
    if (s.s === 'NeetCode 150') return 9500;
    if (s.s === 'Staged') return 15000;
    if (s.s === 'Custom') return 20000;
    return Math.floor(s.o / 100) * 100;
  }
  const SOURCE_GROUPS = { 'Apna DSA': 'Apna DSA sheet', 'Apna DP': 'Apna DP sheet', Added: 'Added: missing essentials', 'NeetCode 150': 'Added: NeetCode 150 extras', Staged: 'Staged problems', Custom: 'My problems' };
  const SOURCE_ORDER = ['Apna DSA', 'Apna DP', 'Added', 'NeetCode 150', 'Staged', 'Custom'];

  function group(list, mode) {
    const groups = new Map();
    const put = (key, label, order, p, sortKey) => {
      if (!groups.has(key)) groups.set(key, { key, label, order, items: [] });
      groups.get(key).items.push({ p, sortKey });
    };
    list.forEach((p, i) => {
      if (mode === 'apna') {
        const s = apnaSource(p);
        put('apna:' + s.g, s.g, apnaGroupOrder(s), p, s.o);
      } else if (mode === 'pattern') {
        const fam = PATTERNS[p.pat] ? FAMILIES.indexOf(PATTERNS[p.pat]) : 999;
        put('pat:' + p.pat, p.pat, fam * 100 + (PATTERN_LIST.indexOf(p.pat) + 1), p, i);
      } else if (mode === 'diff') {
        put('diff:' + p.diff, p.diff, DIFFS.indexOf(p.diff), p, i);
      } else if (mode === 'source') {
        const s = p.custom ? 'Custom' : p.src[0].s;
        put('src:' + s, SOURCE_GROUPS[s], SOURCE_ORDER.indexOf(s), p, i);
      } else {
        const idx = SECTION_ORDER.indexOf(p.sec);
        put('sec:' + p.sec, SECTION_NAME[p.sec] || p.sec, idx < 0 ? 999 : idx, p, i);
      }
    });
    const out = Array.from(groups.values()).sort((a, b) => a.order - b.order);
    out.forEach((g) => g.items.sort((a, b) => a.sortKey - b.sortKey));
    return out;
  }
  function nextProblem() {
    const list = problems.filter((p) => p.prio !== 'optional' && !S(p.id).count);
    const gs = group(list, ui().groupBy);
    return gs.length ? gs[0].items[0].p : null;
  }

  // ---------- pieces used by several views ----------
  // A problem without a link (a staged one, or your own without a URL) opens its details instead.
  function titleHtml(p) {
    return p.url
      ? '<a href="' + esc(p.url) + '" target="_blank" rel="noopener">' + esc(p.title) + '</a>'
      : '<button type="button" class="title-btn" data-action="open" data-pid="' + esc(p.id) + '">' + esc(p.title) + '</button>';
  }
  function tagsHtml(p) {
    const t = [];
    for (const s of p.src) {
      if (s.s === 'Apna DSA') {
        const day = s.g.split(':')[0];
        if (!t.some((x) => x.includes('>' + day + '<'))) t.push('<span class="tag" title="Apna DSA sheet, ' + esc(s.g) + '">' + esc(day) + '</span>');
      } else if (s.s === 'Apna DP') {
        if (!t.some((x) => x.includes('>DP sheet<'))) t.push('<span class="tag" title="Apna ' + esc(s.g) + '">DP sheet</span>');
      } else if (s.s === 'Added') t.push('<span class="tag" title="Added: a common problem the Apna sheets miss">Added</span>');
      else if (s.s === 'NeetCode 150') t.push('<span class="tag" title="From NeetCode 150, not on the Apna sheets">NeetCode</span>');
      else if (s.s === 'Staged') {
        t.push('<span class="tag">' + p.stages.length + ' stages</span>');
        if (p.reported) t.push('<span class="tag" title="Candidates report a question like this from Jane Street">Reported</span>');
      } else if (s.s === 'Custom') t.push('<span class="tag">Mine</span>');
    }
    if (p.nc150 && !p.src.some((s) => s.s === 'NeetCode 150')) t.push('<span class="tag" title="Also in NeetCode 150">NC150</span>');
    if (p.site && p.site !== 'LeetCode') t.push('<span class="tag site">' + esc(p.site) + '</span>');
    if (p.prio === 'extra') t.push('<span class="tag extra" title="Recommended after the core problems">Extra</span>');
    if (p.prio === 'optional') t.push('<span class="tag optional" title="Low priority for big-tech interviews">Optional</span>');
    if (p.note) t.push('<span class="tag note" title="' + esc(p.note) + '">Note</span>');
    return t.join('');
  }

  function stripTitle(st) {
    if (!st.count) return 'Not solved yet';
    const parts = ['First solved ' + fmtDate(st.first, 'year')];
    if (st.gaps.length) parts.push('came back after ' + st.gaps.map((g) => g + 'd').join(', '));
    parts.push('last solve ' + ago(st.daysSince));
    return plural(st.count, 'solve') + '. ' + parts.join(', ') + '.';
  }
  function stripHtml(st) {
    if (!st.count) return '<span class="strip-empty">Not solved</span>';
    const W = 76;
    const es = st.entries.slice(-6);
    const days = es.map((e) => C.dayNum(e.date));
    let xs = [6];
    if (es.length > 1) {
      const gaps = [];
      for (let i = 1; i < days.length; i++) gaps.push(Math.sqrt(Math.max(0, days[i] - days[i - 1])) + 0.5);
      const total = gaps.reduce((a, b) => a + b, 0);
      let acc = 0;
      gaps.forEach((g) => {
        acc += g;
        xs.push(6 + ((W - 12) * acc) / total);
      });
    }
    const line = es.length > 1 ? '<line x1="' + xs[0] + '" y1="8" x2="' + xs[xs.length - 1].toFixed(1) + '" y2="8"/>' : '';
    const dots = es.map((e, i) => '<circle class="' + e.rating + '" cx="' + xs[i].toFixed(1) + '" cy="8" r="4.3"/>').join('');
    const title = stripTitle(st);
    return '<svg class="strip" viewBox="0 0 ' + W + ' 16" role="img" aria-label="' + esc(title) + '"><title>' + esc(title) + '</title>' + line + dots + '</svg>' +
      '<span class="strip-label" title="' + esc(title) + '"><b>' + st.count + '×</b> ' + ago(st.daysSince) + '</span>';
  }
  function nextHtml(st) {
    if (!st.count) return '<div class="next"></div>';
    const cls = st.status === 'due' ? 'due' : st.status === 'mastered' ? 'mastered' : '';
    const title = st.status === 'mastered' ? 'Mastered. Next check ' + fmtDate(st.due, 'year') : 'Next review ' + fmtDate(st.due, 'year');
    return '<div class="next ' + cls + '" title="' + esc(title) + '">' + dueText(st.dueIn) + '</div>';
  }
  function statusButton(p, st) {
    const cls = st.count ? st.status : 'new';
    const label = !st.count ? 'Log a solve' : st.status === 'due' ? 'Due for revision: log a solve' : 'Log another solve';
    const ic = !st.count ? icon('check', 'sm') : st.status === 'due' ? icon('clock', 'sm') : icon('check', 'sm');
    return '<button type="button" class="status ' + cls + '" data-action="log" data-pid="' + esc(p.id) + '" aria-label="' + esc(label + ': ' + p.title) + '" title="' + esc(label) + '">' + ic + '</button>';
  }
  function actionsHtml(p) {
    const t = state.timer && state.timer.pid === p.id;
    const running = t && state.timer.running;
    const star = metaOf(p.id).star;
    return '<div class="actions">' +
      '<button type="button" class="icon-btn ' + (t ? 'timing' : '') + '" data-action="timer" data-pid="' + esc(p.id) + '" aria-label="' + (running ? 'Pause timer' : t ? 'Resume timer' : 'Start timer') + '" title="' + (running ? 'Pause timer' : t ? 'Resume timer' : 'Start timer') + '">' + icon(running ? 'pause' : 'play') + '</button>' +
      '<button type="button" class="icon-btn ' + (star ? 'star-on' : '') + '" data-action="star" data-pid="' + esc(p.id) + '" aria-pressed="' + star + '" aria-label="' + (star ? 'Unstar' : 'Star') + '" title="' + (star ? 'Starred' : 'Star for later') + '">' + icon('star', '', star) + '</button>' +
      '<button type="button" class="icon-btn" data-action="open" data-pid="' + esc(p.id) + '" aria-label="Details and history" title="Details and history">' + icon('more') + '</button>' +
      '</div>';
  }
  function rowHtml(p) {
    const st = S(p.id);
    return '<div class="row ' + p.prio + '" data-pid="' + esc(p.id) + '">' +
      '<div class="status-cell">' + statusButton(p, st) + '</div>' +
      '<div class="p-main"><div class="p-title">' + titleHtml(p) +
      (p.num ? '<span class="p-num">#' + p.num + '</span>' : '') + '</div><div class="p-tags">' + tagsHtml(p) + '</div></div>' +
      '<div class="diff ' + p.diff + '">' + p.diff + '</div>' +
      '<div class="pat" title="' + esc(p.pat) + '">' + esc(p.pat) + '</div>' +
      '<div class="strip-cell">' + stripHtml(st) + '</div>' +
      nextHtml(st) +
      '<div class="meta-m"><span class="diff ' + p.diff + '">' + p.diff + '</span>' +
      (st.count ? '<span class="strip-label"><b>' + st.count + '×</b> ' + ago(st.daysSince) + '</span>' : '') +
      (st.count ? '<span class="next ' + (st.status === 'due' ? 'due' : '') + '">' + dueText(st.dueIn) + '</span>' : '') + '</div>' +
      actionsHtml(p) +
      '</div>';
  }
  const ROW_HEAD = '<div class="row row-head" aria-hidden="true"><span></span><span>Problem</span><span>Level</span><span class="pat">Pattern</span><span>Solves</span><span>Next review</span><span></span></div>';

  function todayBand() {
    const due = problems.filter((p) => S(p.id).status === 'due');
    const items = activity.get(today) || [];
    const fresh = items.filter((i) => i.kind === 'first').length;
    const revised = items.length - fresh;
    const st = streakInfo();
    const all = summary(problems);
    let h;
    if (due.length) h = '<span class="due-n">' + due.length + '</span> ' + (due.length === 1 ? 'problem is' : 'problems are') + ' due for revision today.';
    else if (items.length) h = 'Nothing left to revise today. <span class="ok-n">' + items.length + '</span> logged so far.';
    else if (!all.solved) h = 'Start with the first problem. Log every solve and the sheet schedules your revisions.';
    else h = 'Nothing due today. Time for a new problem.';
    const next = nextProblem();
    const actions = [];
    if (due.length && ui().tab !== 'revise') actions.push('<button type="button" class="btn primary" data-tab="revise">Revise now</button>');
    if (next) actions.push('<button type="button" class="btn ' + (due.length ? '' : 'primary') + '" data-action="open" data-pid="' + esc(next.id) + '">Next new problem</button>');
    return '<section class="today"><div><h1>' + h + '</h1><div class="today-facts">' +
      '<span>Today: <b>' + fresh + '</b> new, <b>' + revised + '</b> revised</span>' +
      '<span>Streak: <b>' + plural(st.current, 'day') + '</b>' + (st.longest > st.current ? ' (best ' + st.longest + ')' : '') + '</span>' +
      '<span>Solved: <b>' + all.solved + '</b> of ' + all.total + '</span>' +
      '</div></div><div class="today-actions">' + actions.join('') + '</div></section>';
  }

  // ---------- sheet ----------
  function filtersHtml() {
    const f = ui().filters;
    const seg = (val, label) => '<button type="button" data-action="filter-diff" data-value="' + val + '" aria-pressed="' + (f.diff === val) + '">' + label + '</button>';
    const prio = (val, label) => '<button type="button" class="chip-toggle" data-action="toggle-prio" data-value="' + val + '" aria-pressed="' + !!f.prio[val] + '">' + label + '</button>';
    const opt = (v, l, cur) => '<option value="' + esc(v) + '"' + (cur === v ? ' selected' : '') + '>' + esc(l) + '</option>';
    const patOpts = FAMILIES.map((fam) => '<optgroup label="' + esc(fam) + '">' + PATTERN_LIST.filter((x) => PATTERNS[x] === fam).map((x) => opt(x, x, f.pattern)).join('') + '</optgroup>').join('');
    return '<div class="filters">' +
      '<label class="search">' + icon('search', 'sm') + '<input id="search" type="search" placeholder="Search problems, patterns, Apna names" value="' + esc(f.q) + '" aria-label="Search problems" autocomplete="off"><kbd>/</kbd></label>' +
      '<select class="select" id="group-by" aria-label="Group by">' +
      opt('section', 'Group by topic', ui().groupBy) + opt('apna', 'Apna order (DP sheet after Day 28)', ui().groupBy) + opt('pattern', 'Group by pattern', ui().groupBy) + opt('diff', 'Group by level', ui().groupBy) + opt('source', 'Group by source', ui().groupBy) +
      '</select>' +
      '<div class="seg" role="group" aria-label="Level">' + seg('all', 'All') + seg('Easy', 'Easy') + seg('Medium', 'Medium') + seg('Hard', 'Hard') + '</div>' +
      '<select class="select" id="f-status" aria-label="Status">' + opt('all', 'Any status', f.status) + opt('new', 'Not solved', f.status) + opt('solved', 'Solved', f.status) + opt('due', 'Due now', f.status) + opt('mastered', 'Mastered', f.status) + opt('starred', 'Starred', f.status) + '</select>' +
      '<select class="select" id="f-source" aria-label="Source">' + opt('all', 'All sources', f.source) + opt('apna-dsa', 'Apna DSA sheet', f.source) + opt('apna-dp', 'Apna DP sheet', f.source) + opt('added', 'Added essentials', f.source) + opt('nc150', 'NeetCode 150', f.source) + (STAGED.length ? opt('staged', 'Staged problems', f.source) : '') + (state.custom.length ? opt('custom', 'My problems', f.source) : '') + '</select>' +
      '<select class="select" id="f-pattern" aria-label="Pattern">' + opt('all', 'All patterns', f.pattern) + patOpts + '</select>' +
      '<div class="btn-row" role="group" aria-label="Priority">' + prio('core', 'Core') + prio('extra', 'Extra') + prio('optional', 'Optional') + '</div>' +
      '</div>';
  }
  function renderSheet() {
    const f = ui().filters;
    const visible = problems.filter((p) => matches(p, f));
    const groups = group(visible, ui().groupBy);
    const open = narrowing(f);
    const sum = summary(visible);
    const anyFilter = open || f.diff !== 'all' || f.source !== 'all' || !f.prio.core || !f.prio.extra || !f.prio.optional;
    const groupsHtml = groups.map((g) => {
      const s = summary(g.items.map((i) => i.p));
      const collapsed = !open && !!ui().collapsed[g.key];
      return '<section class="group"><button type="button" class="group-head" data-action="toggle-group" data-key="' + esc(g.key) + '" aria-expanded="' + !collapsed + '">' +
        icon('chev', 'chev') + '<span class="group-name">' + esc(g.label) + '</span>' +
        '<span class="group-meta">' + (s.due ? '<span class="due-pill">' + s.due + ' due</span>' : '') + '<span>' + s.solved + ' / ' + s.total + '</span></span>' +
        '<span class="bar ac"><span style="width:' + pct(s.solved, s.total) + '%"></span></span></button>' +
        (collapsed ? '' : g.items.map((it) => rowHtml(it.p)).join('')) + '</section>';
    }).join('');
    const note = '<div class="filter-note"><span>Showing ' + visible.length + ' of ' + problems.length + ' problems, ' + sum.solved + ' solved</span>' +
      (anyFilter ? '<button type="button" class="btn ghost sm" data-action="clear-filters">Clear filters</button>' : '') +
      '<button type="button" class="btn ghost sm" data-action="collapse-all">Collapse all</button><button type="button" class="btn ghost sm" data-action="expand-all">Expand all</button></div>';
    const empty = '<div class="empty"><h3>No problems match</h3><p>Change the filters or clear the search.</p><button type="button" class="btn" data-action="clear-filters">Clear filters</button></div>';
    return todayBand() +
      '<div class="sheet-layout"><div class="sheet-main">' + filtersHtml() + note +
      '<div class="table">' + (groups.length ? ROW_HEAD + groupsHtml : empty) + '</div></div>' +
      '<aside class="side">' + progressPanel() + miniCalendar() + backupHint() + '</aside></div>';
  }

  function progressPanel() {
    const all = summary(problems);
    const core = summary(problems.filter((p) => p.prio === 'core'));
    const nc = summary(problems.filter((p) => p.nc150));
    const r = 31;
    const circ = 2 * Math.PI * r;
    const off = circ * (1 - (all.total ? all.solved / all.total : 0));
    const diffRows = DIFFS.map((d) => {
      const s = summary(problems.filter((p) => p.diff === d));
      return '<div class="bar-row"><span class="diff ' + d + '">' + d + '</span><span class="bar ' + d.toLowerCase() + '"><span style="width:' + pct(s.solved, s.total) + '%"></span></span><span class="n">' + s.solved + ' / ' + s.total + '</span></div>';
    }).join('');
    return '<section class="panel side-block"><h2>Progress</h2><div class="progress-top">' +
      '<svg class="ring" viewBox="0 0 76 76" aria-hidden="true"><circle class="track" cx="38" cy="38" r="' + r + '"/><circle class="fill" cx="38" cy="38" r="' + r + '" stroke-dasharray="' + circ.toFixed(1) + '" stroke-dashoffset="' + off.toFixed(1) + '" transform="rotate(-90 38 38)"/></svg>' +
      '<div><div class="progress-num">' + all.solved + ' <small>/ ' + all.total + '</small></div><div class="progress-sub">' + pct(all.solved, all.total) + '% solved, ' + all.mastered + ' mastered</div></div></div>' +
      '<div class="bars">' + diffRows +
      '<div class="bar-row"><span>Core</span><span class="bar ac"><span style="width:' + pct(core.solved, core.total) + '%"></span></span><span class="n">' + core.solved + ' / ' + core.total + '</span></div>' +
      '<div class="bar-row"><span>NC150</span><span class="bar ac"><span style="width:' + pct(nc.solved, nc.total) + '%"></span></span><span class="n">' + nc.solved + ' / ' + nc.total + '</span></div>' +
      '</div></section>';
  }

  function miniCalendar() {
    const ym = today.slice(0, 7);
    const first = ym + '-01';
    const startPad = C.weekday(first);
    const y = +ym.slice(0, 4), m = +ym.slice(5, 7);
    const daysInMonth = new Date(Date.UTC(y, m, 0)).getUTCDate();
    const dueMap = dueByDate();
    let cells = DOW.map((d) => '<span class="dow">' + d.slice(0, 2) + '</span>').join('');
    for (let i = 0; i < startPad; i++) cells += '<span class="blank"></span>';
    for (let d = 1; d <= daysInMonth; d++) {
      const ds = ym + '-' + (d < 10 ? '0' : '') + d;
      const n = (activity.get(ds) || []).length;
      const future = ds > today;
      const hasDue = ds >= today && dueMap.has(ds);
      const cls = [future ? 'future' : 'h' + heatLevel(n), ds === today ? 'today' : '', hasDue ? 'has-due' : ''].join(' ');
      const title = fmtDate(ds, 'dow') + ': ' + (n ? plural(n, 'solve') : 'no solves') + (hasDue ? ', ' + dueMap.get(ds).length + ' due' : '');
      cells += '<button type="button" class="' + cls + '" data-action="cal-day" data-date="' + ds + '" title="' + esc(title) + '" aria-label="' + esc(title) + '">' + d + '</button>';
    }
    const st = streakInfo();
    return '<section class="panel side-block"><div class="mini-cal-head"><h2 style="margin:0">' + MONTHS_LONG[m - 1] + '</h2><button type="button" class="btn ghost sm" data-tab="calendar">Open calendar</button></div>' +
      '<div class="mini-cal">' + cells + '</div>' +
      '<p class="muted small" style="margin:10px 0 0">' + (st.todayDone ? 'You practised today.' : st.current ? 'Log a solve today to keep your ' + st.current + '-day streak.' : 'Days you practise turn green. Orange dots mark due revisions.') + '</p></section>';
  }

  function backupHint() {
    const anyLogs = Object.keys(state.logs).length > 0;
    const g = state.settings.gist;
    if (!anyLogs || (g.token && g.id)) return '';
    const age = Date.now() - (state.settings.lastExport || 0);
    if (age < 14 * C.DAY_MS) return '';
    return '<section class="panel backup-hint"><div><b>Your progress is saved only in this browser.</b> Clearing site data would erase it. Export a backup, or turn on sync in Settings.<div class="btn-row"><button type="button" class="btn sm" data-action="export">Export backup</button><button type="button" class="btn ghost sm" data-action="open-settings">Set up sync</button></div></div></section>';
  }

  // ---------- revise ----------
  function reviseRow(p) {
    const st = S(p.id);
    const gapLine = st.gaps.length ? 'came back after ' + st.gaps.slice(-3).map((g) => g + 'd').join(', ') : 'solved once';
    return '<div class="row ' + p.prio + '" data-pid="' + esc(p.id) + '">' +
      '<div class="status-cell">' + statusButton(p, st) + '</div>' +
      '<div class="p-main"><div class="p-title">' + titleHtml(p) + (p.num ? '<span class="p-num">#' + p.num + '</span>' : '') + '</div>' +
      '<div class="p-tags"><span>' + esc(gapLine) + '</span></div></div>' +
      '<div class="diff ' + p.diff + '">' + p.diff + '</div>' +
      '<div class="pat">' + esc(p.pat) + '</div>' +
      '<div class="next ' + (st.status === 'due' ? 'due' : '') + '">Last solved ' + ago(st.daysSince) + (st.status === 'due' && st.dueIn < 0 ? ', ' + -st.dueIn + 'd late' : '') + '</div>' +
      '<div class="meta-m"><span class="diff ' + p.diff + '">' + p.diff + '</span><span class="strip-label">Last solved ' + ago(st.daysSince) + '</span></div>' +
      actionsHtml(p) + '</div>';
  }
  function renderRevise() {
    const due = problems.filter((p) => S(p.id).status === 'due').sort((a, b) => S(a.id).dueIn - S(b.id).dueIn || S(b.id).daysSince - S(a.id).daysSince);
    const upcoming = new Map();
    for (const p of problems) {
      const s = S(p.id);
      if (s.count && s.dueIn > 0 && s.dueIn <= 14) {
        if (!upcoming.has(s.due)) upcoming.set(s.due, []);
        upcoming.get(s.due).push(p);
      }
    }
    const upDates = Array.from(upcoming.keys()).sort();
    let html = todayBand();
    html += '<div class="list-title"><h2>Due now</h2><span class="muted small">Most overdue first. Solve it again without looking at your old code, then log how it went.</span></div>';
    html += due.length
      ? '<div class="table list-panel">' + due.map(reviseRow).join('') + '</div>'
      : '<div class="table"><div class="empty"><h3>Nothing to revise right now</h3><p>Problems come back here a few days after you solve them. Clean solves come back later; peeks come back tomorrow.</p><button type="button" class="btn" data-tab="sheet">Go to the sheet</button></div></div>';
    html += '<div class="list-title"><h2>Coming up</h2><span class="muted small">Next 14 days</span></div>';
    html += upDates.length
      ? '<div class="table list-panel">' + upDates.map((d) => '<div class="day-heading">' + fmtDate(d, 'dow') + ' (' + dueText(C.daysBetween(today, d)).toLowerCase() + '), ' + plural(upcoming.get(d).length, 'problem') + '</div>' + upcoming.get(d).map(reviseRow).join('')).join('') + '</div>'
      : '<p class="muted">Nothing scheduled in the next two weeks yet.</p>';
    return html;
  }

  // ---------- calendar ----------
  let calSel = null;
  let calMonth = null;
  function renderCalendar() {
    if (!calSel) calSel = today;
    if (!calMonth) calMonth = calSel.slice(0, 7);
    const st = streakInfo();
    const dueMap = dueByDate();
    const monthLogs = Array.from(activity.entries()).filter(([d]) => d.slice(0, 7) === calMonth).reduce((a, [, list]) => a + list.length, 0);

    // 26-week heatmap
    const weeks = 26;
    const end = C.addDays(today, 6 - C.weekday(today));
    const start = C.addDays(end, -(weeks * 7 - 1));
    let heat = '';
    for (let i = 0; i < weeks * 7; i++) {
      const d = C.addDays(start, i);
      const n = (activity.get(d) || []).length;
      const out = d > today;
      heat += '<button type="button" class="h' + heatLevel(n) + (out ? ' out' : '') + (d === calSel ? ' sel' : '') + '" data-action="cal-day" data-date="' + d + '" title="' + esc(fmtDate(d, 'dow') + ': ' + plural(n, 'solve')) + '" aria-label="' + esc(fmtDate(d, 'dow') + ': ' + plural(n, 'solve')) + '"' + (out ? ' tabindex="-1"' : '') + '></button>';
    }

    // month grid
    const y = +calMonth.slice(0, 4), m = +calMonth.slice(5, 7);
    const first = calMonth + '-01';
    const daysInMonth = new Date(Date.UTC(y, m, 0)).getUTCDate();
    const gridStart = C.addDays(first, -C.weekday(first));
    const last = calMonth + '-' + daysInMonth;
    const gridEnd = C.addDays(last, 6 - C.weekday(last));
    let cells = DOW.map((d) => '<div class="dow">' + d + '</div>').join('');
    for (let d = gridStart; d <= gridEnd; d = C.addDays(d, 1)) {
      const items = activity.get(d) || [];
      const fresh = items.filter((i) => i.kind === 'first').length;
      const rev = items.length - fresh;
      const dues = d >= today ? (dueMap.get(d) || []).length : 0;
      const cls = ['cell', d.slice(0, 7) !== calMonth ? 'other' : '', d === today ? 'today' : '', d === calSel ? 'sel' : ''].join(' ');
      const lvl = heatLevel(items.length);
      cells += '<button type="button" class="' + cls + '" data-action="cal-day" data-date="' + d + '" aria-label="' + esc(fmtDate(d, 'long') + ': ' + plural(fresh, 'new solve') + ', ' + plural(rev, 'revision') + (dues ? ', ' + dues + ' due' : '')) + '">' +
        '<span class="d">' + +d.slice(8) + '</span>' +
        (fresh ? '<span class="c-solved">' + fresh + ' new</span>' : '') +
        (rev ? '<span class="c-rev">' + rev + ' revised</span>' : '') +
        (dues ? '<span class="c-due">' + dues + ' due</span>' : '') +
        (lvl ? '<span class="heatbar" style="background:var(--heat-' + lvl + ')"></span>' : '') +
        '</button>';
    }

    return '<div class="streak-line">' +
      '<div><div class="s-num">' + st.current + '</div><div class="s-lab">day streak' + (st.todayDone ? '' : ' (log today to extend)') + '</div></div>' +
      '<div><div class="s-num">' + st.longest + '</div><div class="s-lab">longest streak</div></div>' +
      '<div><div class="s-num">' + st.activeDays + '</div><div class="s-lab">days practised</div></div>' +
      '<div><div class="s-num">' + monthLogs + '</div><div class="s-lab">solves in ' + MONTHS_LONG[m - 1] + '</div></div>' +
      '</div>' +
      '<section class="panel heat-wrap"><h2 class="block-title">Last 26 weeks</h2><div class="heat" role="group" aria-label="Activity, last 26 weeks">' + heat + '</div>' +
      '<div class="heat-legend">Less <i style="background:var(--heat-0)"></i><i style="background:var(--heat-1)"></i><i style="background:var(--heat-2)"></i><i style="background:var(--heat-3)"></i><i style="background:var(--heat-4)"></i> More</div></section>' +
      '<div class="cal-layout"><div><div class="month-head"><h2>' + MONTHS_LONG[m - 1] + ' ' + y + '</h2>' +
      '<button type="button" class="icon-btn" data-action="cal-prev" aria-label="Previous month">' + icon('left') + '</button>' +
      '<button type="button" class="icon-btn" data-action="cal-next" aria-label="Next month">' + icon('right') + '</button>' +
      '<button type="button" class="btn ghost sm" data-action="cal-today">Today</button></div>' +
      '<div class="month">' + cells + '</div></div>' +
      '<aside class="panel daypanel">' + dayPanel(calSel, dueMap) + '</aside></div>';
  }
  function dayPanel(d, dueMap) {
    const items = (activity.get(d) || []).slice().sort((a, b) => (a.entry.ts || 0) - (b.entry.ts || 0));
    const fresh = items.filter((i) => i.kind === 'first');
    const rev = items.filter((i) => i.kind === 'revision');
    const dues = d >= today ? dueMap.get(d) || [] : [];
    const li = (i) => {
      const p = byId.get(i.pid);
      if (!p) return '';
      const sub = i.kind === 'first' ? 'First solve' : 'Solve #' + i.n + ', came back after ' + plural(i.gap, 'day');
      return '<li><span class="dot ' + i.entry.rating + '"></span><div><button type="button" class="linkish" data-action="open" data-pid="' + esc(p.id) + '">' + esc(p.title) + '</button>' +
        '<div class="h-sub">' + esc(sub) + ', ' + esc(C.RATINGS[i.entry.rating].label) + (i.entry.minutes ? ', ' + i.entry.minutes + ' min' : '') + '</div></div></li>';
    };
    let html = '<h3>' + fmtDate(d, 'long') + '</h3><div class="muted small">' + (d === today ? 'Today' : d > today ? dueText(C.daysBetween(today, d)) : ago(C.daysBetween(d, today))) + '</div>';
    if (fresh.length) html += '<div class="day-group-label">Solved for the first time (' + fresh.length + ')</div><ul class="day-list">' + fresh.map(li).join('') + '</ul>';
    if (rev.length) html += '<div class="day-group-label">Revised (' + rev.length + ')</div><ul class="day-list">' + rev.map(li).join('') + '</ul>';
    if (dues.length) {
      html += '<div class="day-group-label">' + (d === today ? 'Due today, including overdue (' : 'Due for revision (') + dues.length + ')</div><ul class="day-list">' +
        dues.map((p) => '<li><span class="dot" style="background:var(--due)"></span><div><button type="button" class="linkish" data-action="open" data-pid="' + esc(p.id) + '">' + esc(p.title) + '</button><div class="h-sub">Last solved ' + ago(S(p.id).daysSince) + '</div></div></li>').join('') + '</ul>';
    }
    if (!items.length && !dues.length) html += '<p class="muted small" style="margin-top:14px">' + (d > today ? 'Nothing scheduled for this day.' : 'No solves logged on this day. To add one you forgot, open the problem and log it with this date.') + '</p>';
    return html;
  }

  // ---------- stats ----------
  function renderStats() {
    const all = summary(problems);
    let solves = 0, revisions = 0;
    for (const p of problems) {
      const s = S(p.id);
      solves += s.count;
      if (s.count > 1) revisions += s.count - 1;
    }
    const st = streakInfo();
    const g = state.guesses;
    const exact = g.filter((x) => x.result === 'exact').length;

    const secRows = SECTION_ORDER.filter((sid) => problems.some((p) => p.sec === sid)).map((sid) => {
      const s = summary(problems.filter((p) => p.sec === sid));
      return '<tr><td>' + esc(SECTION_NAME[sid]) + '</td><td><span class="bar ac"><span style="width:' + pct(s.solved, s.total) + '%"></span></span></td><td class="num">' + s.solved + ' / ' + s.total + '</td><td class="num">' + (s.due ? '<span class="due-pill">' + s.due + ' due</span>' : '') + '</td></tr>';
    }).join('');

    const patRows = PATTERN_LIST.filter((pt) => problems.some((p) => p.pat === pt)).map((pt) => {
      const s = summary(problems.filter((p) => p.pat === pt));
      const gs = g.filter((x) => x.actual === pt);
      const ok = gs.filter((x) => x.result === 'exact').length;
      return '<tr><td>' + esc(pt) + '</td><td class="num">' + s.solved + ' / ' + s.total + '</td><td class="num">' + (gs.length ? pct(ok, gs.length) + '% of ' + gs.length : '<span class="muted">no guesses</span>') + '</td></tr>';
    }).join('');

    const srcRow = (label, list) => {
      const s = summary(list);
      return '<tr><td>' + label + '</td><td><span class="bar ac"><span style="width:' + pct(s.solved, s.total) + '%"></span></span></td><td class="num">' + s.solved + ' / ' + s.total + '</td></tr>';
    };

    const days30 = [];
    for (let i = 29; i >= 0; i--) {
      const d = C.addDays(today, -i);
      days30.push({ d, n: (activity.get(d) || []).length });
    }
    const max30 = Math.max(1, ...days30.map((x) => x.n));
    const spark = days30.map((x) => '<span class="' + (x.n ? '' : 'zero') + '" style="height:' + (x.n ? Math.max(6, Math.round((100 * x.n) / max30)) : 2) + '%" title="' + esc(fmtDate(x.d, 'dow') + ': ' + plural(x.n, 'solve')) + '"></span>').join('');

    const timeRow = (label, list, target) => {
      const mins = [];
      for (const p of list) for (const e of S(p.id).entries || []) if (e.minutes) mins.push(e.minutes);
      const avg = mins.length ? Math.round(mins.reduce((a, b) => a + b, 0) / mins.length) : null;
      return '<tr><td>' + label + '</td><td class="num">' + (avg == null ? '<span class="muted">no timed solves</span>' : avg + ' min avg') + '</td><td class="num">target ' + target + ' min</td><td class="num">' + (mins.length ? plural(mins.length, 'timed solve') : '') + '</td></tr>';
    };
    const timeRows = DIFFS.map((d) => timeRow('<span class="diff ' + d + '">' + d + '</span>', problems.filter((p) => p.diff === d && !p.stages), state.settings.targets[d])).join('') +
      (STAGED.length ? timeRow('Staged', STAGED, STAGED[0].minutes) : '');

    return '<div class="stat-line">' +
      '<div><div class="s-num">' + all.solved + '</div><div class="s-lab">problems solved of ' + all.total + '</div></div>' +
      '<div><div class="s-num">' + solves + '</div><div class="s-lab">solves logged</div></div>' +
      '<div><div class="s-num">' + revisions + '</div><div class="s-lab">revisions done</div></div>' +
      '<div><div class="s-num">' + all.due + '</div><div class="s-lab">due now</div></div>' +
      '<div><div class="s-num">' + all.mastered + '</div><div class="s-lab">mastered (30+ day interval)</div></div>' +
      '<div><div class="s-num">' + st.activeDays + '</div><div class="s-lab">days practised</div></div>' +
      '<div><div class="s-num">' + (g.length ? pct(exact, g.length) + '%' : '–') + '</div><div class="s-lab">pattern guesses right' + (g.length ? ' (' + g.length + ')' : '') + '</div></div>' +
      '</div>' +
      '<div class="stat-grid"><div style="display:grid;gap:22px">' +
      '<section class="panel side-block"><h2 class="block-title">By topic</h2><table class="stat-table"><thead><tr><th>Topic</th><th style="width:38%">Progress</th><th class="num">Solved</th><th></th></tr></thead><tbody>' + secRows + '</tbody></table></section>' +
      '<section class="panel side-block"><h2 class="block-title">By pattern</h2><table class="stat-table"><thead><tr><th>Pattern</th><th class="num">Solved</th><th class="num">Guessed right in mixed practice</th></tr></thead><tbody>' + patRows + '</tbody></table></section>' +
      '</div><div style="display:grid;gap:22px">' +
      '<section class="panel side-block"><h2 class="block-title">Last 30 days</h2><div class="spark">' + spark + '</div><div class="spark-axis"><span>' + fmtDate(days30[0].d) + '</span><span>Today</span></div></section>' +
      '<section class="panel side-block"><h2 class="block-title">By source</h2><table class="stat-table"><tbody>' +
      srcRow('Apna DSA sheet', problems.filter((p) => p.src.some((s) => s.s === 'Apna DSA'))) +
      srcRow('Apna DP sheet', problems.filter((p) => p.src.some((s) => s.s === 'Apna DP'))) +
      srcRow('Added essentials', problems.filter((p) => p.src.some((s) => s.s === 'Added'))) +
      srcRow('NeetCode 150', problems.filter((p) => p.nc150)) +
      (STAGED.length ? srcRow('Staged problems', STAGED) : '') +
      '</tbody></table></section>' +
      '<section class="panel side-block"><h2 class="block-title">Time per solve</h2><table class="stat-table"><tbody>' + timeRows + '</tbody></table><p class="muted small" style="margin:10px 0 0">Use the timer on a problem and the minutes are filled in when you log it.</p></section>' +
      '</div></div>';
  }

  // ---------- mixed practice ----------
  const practice = { pid: null, guess: '', result: null };
  function practicePool(kind) {
    return problems.filter((p) => {
      if (!PATTERNS[p.pat] || p.stages) return false;
      const s = S(p.id);
      if (kind === 'unsolved') return !s.count && p.prio !== 'optional';
      if (kind === 'due') return s.status === 'due';
      if (kind === 'solved') return s.count > 0;
      return true;
    });
  }
  function drawPractice() {
    const pool = practicePool(ui().practicePool).filter((p) => p.id !== practice.pid);
    const pick = pool.length ? pool[Math.floor(Math.random() * pool.length)] : null;
    practice.pid = pick ? pick.id : null;
    practice.guess = '';
    practice.result = null;
  }
  function renderPractice() {
    const pools = [['unsolved', 'Not solved yet'], ['due', 'Due for revision'], ['solved', 'Solved before'], ['all', 'Everything']];
    const poolBtns = pools.map(([v, l]) => '<button type="button" data-action="practice-pool" data-value="' + v + '" aria-pressed="' + (ui().practicePool === v) + '">' + l + ' (' + practicePool(v).length + ')</button>').join('');
    let card;
    const p = practice.pid ? byId.get(practice.pid) : null;
    if (!p) {
      card = '<div class="panel pcard"><div class="p-big">Draw a problem to start</div><p class="muted">You get the problem without its topic. Pick the pattern you would use before you write any code.</p><button type="button" class="btn primary" data-action="practice-draw">Draw a problem</button></div>';
    } else {
      const opts = FAMILIES.map((fam) => '<optgroup label="' + esc(fam) + '">' + PATTERN_LIST.filter((x) => PATTERNS[x] === fam).map((x) => '<option value="' + esc(x) + '"' + (practice.guess === x ? ' selected' : '') + '>' + esc(x) + '</option>').join('') + '</optgroup>').join('');
      card = '<div class="panel pcard"><div class="muted small">' + esc(p.diff) + (p.site && p.site !== 'LeetCode' ? ', on ' + esc(p.site) : '') + '</div>' +
        '<div class="p-big">' + titleHtml(p) + '</div>' +
        '<p class="muted small" style="margin:8px 0 0">Read the problem, then decide the pattern in under 3 minutes.</p>';
      if (!practice.result) {
        card += '<div class="guess-row"><select class="select" id="practice-guess" aria-label="Your pattern guess"><option value="">Choose a pattern</option>' + opts + '</select>' +
          '<button type="button" class="btn primary" data-action="practice-reveal">Check my guess</button><button type="button" class="btn ghost" data-action="practice-draw">Skip</button></div>';
      } else {
        const r = practice.result;
        const msg = r === 'exact' ? 'Right.' : r === 'close' ? 'Close: same family, different pattern.' : 'Not this time.';
        card += '<div class="verdict ' + r + '"><b>' + msg + '</b> You said ' + esc(practice.guess) + '. The pattern is <b>' + esc(p.pat) + '</b> (' + esc(SECTION_NAME[p.sec] || '') + ').' + (p.note ? '<div class="small" style="margin-top:6px">' + esc(p.note) + '</div>' : '') + '</div>' +
          '<div class="guess-row"><button type="button" class="btn primary" data-action="practice-draw">Next problem</button><button type="button" class="btn" data-action="log" data-pid="' + esc(p.id) + '">Log a solve</button><button type="button" class="btn ghost" data-action="open" data-pid="' + esc(p.id) + '">Details</button></div>';
      }
      card += '</div>';
    }
    const g = state.guesses;
    const last20 = g.slice(-20);
    const misses = {};
    g.filter((x) => x.result !== 'exact').forEach((x) => (misses[x.actual] = (misses[x.actual] || 0) + 1));
    const topMiss = Object.entries(misses).sort((a, b) => b[1] - a[1]).slice(0, 5);
    const stats = g.length
      ? '<section class="panel side-block"><h2 class="block-title">Your recognition</h2><p style="margin:0 0 8px">Right on ' + pct(g.filter((x) => x.result === 'exact').length, g.length) + '% of ' + plural(g.length, 'guess', 'guesses') + '; last 20: ' + pct(last20.filter((x) => x.result === 'exact').length, last20.length) + '%.</p>' +
        (topMiss.length ? '<p class="muted small" style="margin:0">Most missed: ' + topMiss.map(([pt, n]) => esc(pt) + ' (' + n + ')').join(', ') + '</p>' : '') + '</section>'
      : '';
    return '<div class="practice"><section class="today" style="display:block"><h1>Mixed practice</h1><div class="today-facts"><span>Problems come without their topic, the way interviews do.</span></div></section>' +
      '<p class="practice-intro">A sheet sorted by topic tells you the pattern before you start. Here you have to spot it yourself. Your guesses are saved, and the Stats tab shows which patterns you miss most.</p>' +
      '<div class="seg" role="group" aria-label="Problem pool">' + poolBtns + '</div>' + card + stats + '</div>';
  }

  // ---------- drawer ----------
  let drawerPid = null;
  let lastFocus = null;
  function openDrawer(pid) {
    if (!byId.has(pid)) return;
    if (!drawerPid) lastFocus = document.activeElement;
    drawerPid = pid;
    const shown = ui().stage[pid];
    if (shown && shown.d < today && S(pid).count && S(pid).last >= shown.d) {
      delete ui().stage[pid]; // you finished it on an earlier day, so this visit starts from stage 1
      save({ noSync: true });
    }
    renderDrawer();
    $('#overlay').hidden = false;
    $('#drawer').hidden = false;
    const btn = $('#drawer .close');
    if (btn) btn.focus();
  }
  function closeDrawer() {
    drawerPid = null;
    $('#drawer').hidden = true;
    $('#drawer').innerHTML = '';
    if ($('#modal').hidden) $('#overlay').hidden = true;
    if (lastFocus && document.contains(lastFocus)) lastFocus.focus();
  }
  function timelineSvg(st) {
    const es = st.entries;
    const n = es.length;
    const days = es.map((e) => C.dayNum(e.date));
    const hasNext = true;
    const W = Math.max(380, 70 * (n + 1));
    const pad = 22;
    const gaps = [];
    for (let i = 1; i < n; i++) gaps.push(days[i] - days[i - 1]);
    const units = gaps.map((g) => Math.sqrt(Math.max(0, g)) + 0.8);
    const nextGap = st.interval;
    const nextUnit = Math.sqrt(nextGap) + 0.8;
    const total = units.reduce((a, b) => a + b, 0) + (hasNext ? nextUnit : 0) || 1;
    const xs = [pad];
    let acc = 0;
    units.forEach((u) => {
      acc += u;
      xs.push(pad + ((W - 2 * pad) * acc) / total);
    });
    const nx = W - pad;
    let svg = '<svg class="tl" viewBox="0 0 ' + W + ' 64" width="' + W + '" role="img" aria-label="Solve timeline">';
    svg += '<line class="axis" x1="' + pad + '" y1="30" x2="' + xs[n - 1].toFixed(1) + '" y2="30"/>';
    svg += '<line class="due-line" x1="' + xs[n - 1].toFixed(1) + '" y1="30" x2="' + nx + '" y2="30"/>';
    for (let i = 1; i < n; i++) svg += '<text class="gap-label" x="' + ((xs[i - 1] + xs[i]) / 2).toFixed(1) + '" y="18">+' + gaps[i - 1] + 'd</text>';
    svg += '<text class="gap-label" x="' + ((xs[n - 1] + nx) / 2).toFixed(1) + '" y="18">+' + nextGap + 'd</text>';
    es.forEach((e, i) => {
      svg += '<circle class="' + e.rating + '" cx="' + xs[i].toFixed(1) + '" cy="30" r="6.5"><title>' + esc(fmtDate(e.date, 'year') + ': ' + C.RATINGS[e.rating].label) + '</title></circle>';
      svg += '<text class="date-label" x="' + xs[i].toFixed(1) + '" y="54">' + fmtDate(e.date) + '</text>';
    });
    svg += '<circle class="due-mark" cx="' + nx + '" cy="30" r="6.5"><title>Next review ' + esc(fmtDate(st.due, 'year')) + '</title></circle>';
    svg += '<text class="date-label" x="' + nx + '" y="54" style="text-anchor:end">' + (st.dueIn <= 0 ? 'due now' : 'due ' + fmtDate(st.due)) + '</text>';
    return svg + '</svg>';
  }
  function renderDrawer() {
    const p = byId.get(drawerPid);
    if (!p) return closeDrawer();
    const st = S(p.id);
    const meta = metaOf(p.id);
    const t = state.timer && state.timer.pid === p.id;
    const running = t && state.timer.running;
    const srcLines = p.src.map((s) => {
      if (s.s === 'Apna DSA') return 'Apna DSA sheet, ' + esc(s.g) + (s.a && norm(s.a) !== norm(p.title) ? ', listed as “' + esc(s.a) + '”' : '');
      if (s.s === 'Apna DP') return 'Apna ' + esc(s.g) + (s.a && norm(s.a) !== norm(p.title) ? ', listed as “' + esc(s.a) + '”' : '');
      if (s.s === 'Added') return 'Added: a common interview problem the Apna sheets miss';
      if (s.s === 'NeetCode 150') return 'NeetCode 150 (not on the Apna sheets)';
      if (s.s === 'Staged') {
        return p.reported
          ? 'Candidates report a question like this from Jane Street. The wording, stages and checks were written for this tracker.'
          : 'Written for this tracker in the same style. It isn’t a reported question.';
      }
      return 'Added by you';
    });
    if (p.nc150 && !p.src.some((s) => s.s === 'NeetCode 150')) srcLines.push('Also in NeetCode 150');
    const facts = st.count
      ? '<div class="facts">' +
        fact('Solves', st.count) +
        fact('First solved', fmtDate(st.first, 'year')) +
        fact('Last solved', ago(st.daysSince)) +
        fact('Next review', st.dueIn <= 0 ? dueText(st.dueIn) : fmtDate(st.due, 'year'), st.dueIn <= 0 ? 'due' : '') +
        fact('Interval', st.interval + ' days' + (st.mastered ? ', mastered' : '')) +
        fact('Time', st.avgMin ? st.avgMin + ' min avg' + (st.bestMin !== st.avgMin ? ', best ' + st.bestMin : '') : 'not timed') +
        '</div>'
      : '<p class="muted" style="margin:0">Not solved yet. When you solve it, log it here and it comes back for revision in ' + firstIntervals(p).help + ' to ' + firstIntervals(p).clean + ' days, depending on how it went.</p>';
    const hist = st.count
      ? '<ul class="history">' + st.entries.slice().reverse().map((e) => {
          const i = st.entries.indexOf(e);
          const sub = i === 0 ? 'First solve' : 'Came back after ' + plural(C.daysBetween(st.entries[i - 1].date, e.date), 'day');
          return '<li><span class="dot ' + e.rating + '"></span><div><div class="h-main"><b>' + esc(C.RATINGS[e.rating].label) + '</b>, ' + fmtDate(e.date, 'long') + '</div>' +
            '<div class="h-sub">' + esc(sub) + (e.minutes ? ', ' + e.minutes + ' min' : '') + '</div>' +
            (e.note ? '<div class="h-note">' + esc(e.note) + '</div>' : '') + '</div>' +
            '<button type="button" class="icon-btn" data-action="delete-entry" data-pid="' + esc(p.id) + '" data-id="' + esc(e.id) + '" aria-label="Delete this entry" title="Delete this entry">' + icon('trash', 'sm') + '</button></li>';
        }).join('') + '</ul>'
      : '';
    const box = $('#drawer');
    const openKeys = box.dataset.pid === p.id ? $$('details[open]', box).map((d) => d.dataset.key) : [];
    box.dataset.pid = p.id;
    box.classList.toggle('wide', !!p.stages);
    box.innerHTML =
      '<div class="drawer-head"><button type="button" class="icon-btn close" data-action="close-drawer" aria-label="Close details">' + icon('x') + '</button>' +
      '<h2>' + esc(p.title) + '</h2>' +
      '<div class="drawer-sub">' + (p.num ? '<span>#' + p.num + '</span>' : '') + '<span class="diff ' + p.diff + '">' + p.diff + '</span><span>' + esc(p.pat) + '</span><span>' + esc(SECTION_NAME[p.sec] || '') + '</span>' + (p.prio !== 'core' ? '<span class="tag ' + p.prio + '">' + (p.prio === 'extra' ? 'Extra' : 'Optional') + '</span>' : '') + '</div>' +
      '<div class="drawer-actions">' + (p.url ? '<a class="btn primary" href="' + esc(p.url) + '" target="_blank" rel="noopener">Open on ' + esc(p.site || 'site') + icon('ext', 'sm') + '</a>' : '') +
      '<button type="button" class="btn" data-action="log" data-pid="' + esc(p.id) + '">Log a solve</button>' +
      '<button type="button" class="btn" data-action="timer" data-pid="' + esc(p.id) + '">' + icon(running ? 'pause' : 'play', 'sm') + (running ? 'Pause timer' : t ? 'Resume timer' : 'Start timer') + '</button>' +
      '<button type="button" class="btn ghost" data-action="star" data-pid="' + esc(p.id) + '" aria-pressed="' + meta.star + '">' + icon('star', 'sm', meta.star) + (meta.star ? 'Starred' : 'Star') + '</button></div></div>' +
      '<div class="drawer-body">' +
      (p.note ? '<div class="callout"><b>Note.</b> ' + esc(p.note) + '</div>' : '') +
      (p.alt ? '<div class="small muted">This is a LeetCode Premium problem, so the main link goes to the free version. <a href="' + esc(p.alt.url) + '" target="_blank" rel="noopener">' + esc(p.alt.label) + '</a></div>' : '') +
      (p.stages ? stagesHtml(p) : '') +
      '<section><h3 class="block-title">History</h3>' + facts + (st.count ? '<div class="timeline-wrap" style="margin-top:16px">' + timelineSvg(st) + '</div>' + hist : '') + '</section>' +
      '<section><h3 class="block-title">Your notes</h3><textarea class="textarea" id="note-input" data-pid="' + esc(p.id) + '" placeholder="Key idea, edge cases, the bug that got you">' + esc(meta.note || '') + '</textarea></section>' +
      '<section><h3 class="block-title">Where it comes from</h3><div class="sources">' + srcLines.map((l) => '<div>' + l + '</div>').join('') + '</div></section>' +
      '</div>';
    $$('details', box).forEach((d) => { if (openKeys.includes(d.dataset.key)) d.open = true; });
  }

  // ---------- staged problems ----------
  // One question that grows. The next stage stays hidden until you ask for it, the way it would in an interview.
  const md = (t) => esc(t).replace(/`([^`]+)`/g, '<code>$1</code>');
  const bullets = (list) => '<ul>' + list.map((x) => '<li>' + md(x) + '</li>').join('') + '</ul>';
  const prose = (list) => '<div class="prose">' + list.map((x) => (Array.isArray(x) ? bullets(x) : '<p>' + md(x) + '</p>')).join('') + '</div>';
  const codeHtml = (code) => '<pre class="code" tabindex="0"><code>' + esc(code.trimEnd()) + '</code></pre>';
  function stepsShown(p) {
    const x = ui().stage[p.id];
    return Math.min(x ? x.n : 1, p.stages.length + 1); // the step after the last stage is the review
  }
  function checksFor(p, n) {
    const upTo = n === 1 ? 'Stage 1 passes.' : 'Stages 1 to ' + n + ' pass.';
    return p.stages.slice(0, n).map((s, i) => '# Stage ' + (i + 1) + ': ' + s.title + '\n' + s.checks).join('\n') + '\nprint("' + upTo + '")\n';
  }
  function stagesHtml(p) {
    const shown = stepsShown(p);
    const total = p.stages.length;
    const btn = (action, label, cls, value) => '<button type="button" class="btn ' + cls + '" data-action="' + action + '" data-pid="' + esc(p.id) + '"' + (value ? ' data-value="' + value + '"' : '') + '>' + label + '</button>';
    let html = '<section class="stages">' + prose([p.intro]) +
      '<p class="muted small how">Write it in your own editor, without AI. Test it yourself first. Then copy the checks to the end of your file and run it. When they pass, open the next stage. Aim for stages 1 to 3 in ' + p.minutes + ' minutes; stage 4 is a stretch.</p>';
    p.stages.slice(0, shown).forEach((s, i) => {
      const n = i + 1;
      html += '<section class="stage" data-step="' + n + '"><h3 tabindex="-1"><span class="stage-n">Stage ' + n + ' of ' + total + '</span>' + esc(s.title) + '</h3>' +
        prose(s.text) + (s.api ? codeHtml(s.api) : '') +
        '<details data-key="checks-' + n + '"><summary>Checks</summary>' + btn('copy-checks', n === 1 ? 'Copy checks' : 'Copy checks for stages 1 to ' + n, 'sm', n) + codeHtml(s.checks) + '</details></section>';
    });
    if (shown > total) {
      html += '<section class="stage" data-step="' + (total + 1) + '"><h3 tabindex="-1">Review</h3>' +
        '<h4>Answer these out loud</h4><div class="prose">' + bullets(p.talk) + '</div>' +
        '<h4>What a strong answer does</h4><div class="prose">' + bullets(p.review) + '</div>' +
        '<details data-key="answer"><summary>Model answer for all ' + total + ' stages</summary>' + btn('copy-answer', 'Copy model answer', 'sm') + codeHtml(p.answer) + '</details></section>';
    }
    return html + '<div class="btn-row">' +
      (shown < total ? btn('stage-next', 'Show stage ' + (shown + 1), 'primary') : shown === total ? btn('stage-next', 'Show the review', 'primary') : '') +
      (shown > 1 ? btn('stage-reset', 'Hide everything after stage 1', 'ghost') : '') + '</div></section>';
  }
  function goToStep(n) {
    const box = $('#drawer');
    const el = $('.stage[data-step="' + n + '"]', box);
    if (!el) return;
    box.scrollTop = el.offsetTop - $('.drawer-head', box).offsetHeight - 4;
    $('h3', el).focus({ preventScroll: true });
  }
  function copyText(text) {
    const byHand = () => {
      const t = document.createElement('textarea');
      t.value = text;
      t.style.cssText = 'position:fixed;top:0;opacity:0';
      document.body.appendChild(t);
      t.select();
      let ok = false;
      try { ok = document.execCommand('copy'); } catch (err) { /* not allowed */ }
      t.remove();
      if (ok) toast('Copied.');
      else toast('Couldn’t copy. Select the code and copy it yourself.', { err: true });
    };
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(text).then(() => toast('Copied.'), byHand);
    else byHand();
  }
  function fact(k, v, cls) {
    return '<div class="fact"><div class="k">' + esc(k) + '</div><div class="v ' + (cls || '') + '">' + esc(v) + '</div></div>';
  }
  const norm = (s) => String(s).toLowerCase().replace(/[^a-z0-9]/g, '');

  // ---------- modal ----------
  let modalCleanup = null;
  function openModal(html, opts) {
    const wrap = $('#modal');
    wrap.innerHTML = '<div class="modal ' + ((opts && opts.wide) ? 'wide' : '') + '" role="dialog" aria-modal="true" aria-labelledby="modal-title">' + html + '</div>';
    wrap.hidden = false;
    const first = wrap.querySelector('[autofocus]') || wrap.querySelector('button, input, select, textarea');
    if (first) first.focus();
    modalCleanup = (opts && opts.onClose) || null;
  }
  function closeModal() {
    const wrap = $('#modal');
    wrap.hidden = true;
    wrap.innerHTML = '';
    if (modalCleanup) modalCleanup();
    modalCleanup = null;
  }
  function modalHead(title, sub) {
    return '<div class="modal-head"><h2 id="modal-title">' + title + '</h2><button type="button" class="icon-btn close" data-action="close-modal" aria-label="Close">' + icon('x') + '</button></div>' + (sub ? '<div class="sub">' + sub + '</div>' : '');
  }
  function confirmModal(title, body, okLabel, onOk, danger) {
    openModal(modalHead(esc(title), esc(body)) + '<div class="btn-row" style="justify-content:flex-end"><button type="button" class="btn ghost" data-action="close-modal">Cancel</button><button type="button" class="btn ' + (danger ? 'danger' : 'primary') + '" id="confirm-ok">' + esc(okLabel) + '</button></div>');
    $('#confirm-ok').addEventListener('click', () => {
      closeModal();
      onOk();
    });
  }

  // log a solve
  function previewInterval(pid, date, rating) {
    const sch = C.schedule(liveEntries(pid).concat([{ id: 'preview', date, ts: Date.now(), rating }]), firstIntervals(byId.get(pid)));
    return sch.interval;
  }
  function openLog(pid, opts) {
    const p = byId.get(pid);
    if (!p) return;
    const st = S(pid);
    const minutes = (opts && opts.minutes) || '';
    const sub = st.count
      ? 'Solve #' + (st.count + 1) + '. You last solved it ' + ago(st.daysSince) + ' (' + fmtDate(st.last, 'year') + ').'
      : 'First solve. Pick the button that matches how it went; that sets when it comes back.';
    const ratingBtn = (r) => '<button type="button" class="rating ' + r + '" data-action="log-rating" data-value="' + r + '"><span></span><span><span class="r-label">' + C.RATINGS[r].label + '</span><br><span class="r-hint">' + C.RATINGS[r].hint + '</span></span><span class="r-next" data-next="' + r + '"></span></button>';
    openModal(
      modalHead('Log a solve', esc(p.title) + '<br><span class="small muted">' + esc(sub) + '</span>') +
      '<div class="form-row"><label class="field">Date<input class="input" type="date" id="log-date" value="' + today + '" max="' + today + '" required></label>' +
      '<label class="field">Minutes (optional)<input class="input" type="number" id="log-min" min="1" max="600" inputmode="numeric" value="' + esc(minutes) + '" placeholder="Target ' + targetOf(p) + '"></label></div>' +
      '<label class="field" style="margin-bottom:14px">Note (optional)<textarea id="log-note" placeholder="What tripped you up, or the key idea"></textarea></label>' +
      '<div class="ratings">' + ratingBtn('clean') + ratingBtn('slow') + ratingBtn('help') + '</div>',
      { onClose: () => { if (opts && opts.fromTimer && state.timer) renderTimer(); } }
    );
    $('#modal').dataset.pid = pid;
    const refresh = () => {
      const d = $('#log-date').value;
      const ok = C.isDay(d) && d <= today;
      $$('[data-next]').forEach((el) => {
        el.textContent = ok ? 'back in ' + plural(previewInterval(pid, d, el.dataset.next), 'day') : '';
      });
    };
    $('#log-date').addEventListener('input', refresh);
    refresh();
    const first = $('.rating.clean');
    if (first) first.focus();
  }
  function logSolve(pid, rating) {
    const p = byId.get(pid);
    const date = $('#log-date').value;
    if (!C.isDay(date) || date > today) {
      toast("Pick a date that isn't in the future.", { err: true });
      return;
    }
    const minutes = parseInt($('#log-min').value, 10);
    const note = $('#log-note').value.trim();
    const e = { id: C.newId(), date, ts: Date.now(), rating };
    if (minutes > 0) e.minutes = Math.min(600, minutes);
    if (note) e.note = note.slice(0, 2000);
    (state.logs[pid] = state.logs[pid] || []).push(e);
    if (state.timer && state.timer.pid === pid) state.timer = null;
    save();
    recompute();
    closeModal();
    render();
    renderTimer();
    const st = S(pid);
    toast('Logged ' + p.title + '. ' + (st.dueIn <= 0 ? 'It’s due again today.' : 'Next review ' + (st.dueIn === 1 ? 'tomorrow' : 'in ' + st.dueIn + ' days') + '.'), {
      action: 'Undo',
      onAction: () => removeEntry(pid, e.id, true),
    });
  }
  function removeEntry(pid, id, silent) {
    const list = state.logs[pid] || [];
    const e = list.find((x) => x.id === id);
    if (!e) return;
    state.logs[pid] = list.filter((x) => x.id !== id);
    if (!state.logs[pid].length) delete state.logs[pid];
    state.deleted[id] = Date.now();
    save();
    recompute();
    render();
    if (!silent) {
      toast('Entry deleted.', {
        action: 'Undo',
        onAction: () => {
          delete state.deleted[id];
          (state.logs[pid] = state.logs[pid] || []).push(e);
          save();
          recompute();
          render();
        },
      });
    }
  }

  // ---------- timer ----------
  let tick = null;
  function elapsedMs() {
    const t = state.timer;
    if (!t) return 0;
    return t.acc + (t.running ? Date.now() - t.start : 0);
  }
  function timerAction(pid) {
    const t = state.timer;
    if (t && t.pid === pid) {
      if (t.running) {
        t.acc += Date.now() - t.start;
        t.running = false;
      } else {
        t.start = Date.now();
        t.running = true;
      }
      save({ noSync: true });
      renderTimer();
      render();
      return;
    }
    const begin = () => {
      state.timer = { pid, start: Date.now(), acc: 0, running: true };
      save({ noSync: true });
      renderTimer();
      render();
    };
    if (t && byId.has(t.pid)) {
      confirmModal('Switch the timer?', 'The timer for ' + byId.get(t.pid).title + ' will be discarded.', 'Switch timer', begin);
    } else begin();
  }
  function renderTimer() {
    const bar = $('#timerbar');
    const t = state.timer;
    if (!t || !byId.has(t.pid)) {
      bar.hidden = true;
      bar.innerHTML = '';
      clearInterval(tick);
      tick = null;
      return;
    }
    const p = byId.get(t.pid);
    const target = targetOf(p);
    bar.hidden = false;
    bar.innerHTML = '<span class="t-time" id="t-time"></span><div class="t-meta"><div>' + esc(p.title) + '</div><div>Target ' + target + ' min</div></div>' +
      '<button type="button" class="btn sm" data-action="timer" data-pid="' + esc(p.id) + '">' + (t.running ? 'Pause' : 'Resume') + '</button>' +
      '<button type="button" class="btn sm primary" data-action="timer-done">Done</button>' +
      '<button type="button" class="btn sm" data-action="timer-discard" aria-label="Discard timer">' + icon('x', 'sm') + '</button>';
    const upd = () => {
      const ms = elapsedMs();
      const s = Math.floor(ms / 1000);
      const el = $('#t-time');
      if (!el) return;
      el.textContent = Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
      el.classList.toggle('over', s > target * 60);
    };
    upd();
    clearInterval(tick);
    tick = t.running ? setInterval(upd, 1000) : null;
  }

  // ---------- toasts ----------
  function toast(msg, opts) {
    const box = $('#toasts');
    const el = document.createElement('div');
    el.className = 'toast' + (opts && opts.err ? ' err' : '');
    el.innerHTML = '<span>' + esc(msg) + '</span>';
    if (opts && opts.action) {
      const b = document.createElement('button');
      b.type = 'button';
      b.textContent = opts.action;
      b.addEventListener('click', () => {
        el.remove();
        opts.onAction();
      });
      el.appendChild(b);
    }
    box.appendChild(el);
    while (box.children.length > 3) box.firstChild.remove();
    setTimeout(() => el.remove(), opts && opts.action ? 8000 : 5000);
  }

  // ---------- settings, backup, sync ----------
  function openSettings() {
    const s = state.settings;
    const g = s.gist;
    const themeBtn = (v, l) => '<button type="button" data-action="set-theme" data-value="' + v + '" aria-pressed="' + (s.theme === v) + '">' + l + '</button>';
    const secOpts = DATA.sections.map((x) => '<option value="' + x.id + '">' + esc(x.name) + '</option>').join('') + '<option value="custom" selected>My problems</option>';
    const patOpts = FAMILIES.map((fam) => '<optgroup label="' + esc(fam) + '">' + PATTERN_LIST.filter((x) => PATTERNS[x] === fam).map((x) => '<option>' + esc(x) + '</option>').join('') + '</optgroup>').join('');
    const customs = state.custom.filter((c) => !state.customDeleted[c.id]);
    openModal(
      modalHead('Settings') +
      '<section class="settings-section"><h3>Theme</h3><div class="seg" role="group" aria-label="Theme">' + themeBtn('system', 'Match system') + themeBtn('light', 'Light') + themeBtn('dark', 'Dark') + '</div></section>' +
      '<section class="settings-section"><h3>Timer targets</h3><p>The timer turns orange when you pass the target. Interview pace is roughly 20 to 25 minutes for a medium. Staged problems always use 45 minutes.</p><div class="btn-row">' +
      DIFFS.map((d) => '<label class="field" style="width:110px">' + d + ' (min)<input class="input" type="number" min="1" max="180" data-target="' + d + '" value="' + s.targets[d] + '"></label>').join('') + '</div></section>' +
      '<section class="settings-section"><h3>Backup</h3><p>Your progress is stored in this browser only. Export a file now and then, or use sync below. Importing merges the file with what is here; nothing is lost.</p>' +
      '<div class="btn-row"><button type="button" class="btn" data-action="export">Export backup</button><label class="btn" tabindex="0">Import backup<input type="file" id="import-file" accept="application/json,.json" hidden></label>' +
      '<button type="button" class="btn ghost danger" data-action="reset">Erase all progress</button></div>' +
      '<div class="status-line">' + (s.lastExport ? 'Last export: ' + timeAgoMs(s.lastExport) : 'No backup exported yet.') + '</div></section>' +
      '<section class="settings-section"><h3>Sync across devices (GitHub gist)</h3>' +
      '<p>Keeps your progress in a secret gist on your GitHub account, so your laptop and phone stay in step. Create a <a href="https://github.com/settings/personal-access-tokens/new" target="_blank" rel="noopener">fine-grained token</a> with only the <b>Gists: read and write</b> permission (or a classic token with only the <b>gist</b> scope). The token stays in this browser and is never included in backups. Use the same token and gist ID on each device.</p>' +
      '<div class="form-row"><label class="field">Token<input class="input" type="password" id="gist-token" value="' + esc(g.token) + '" placeholder="github_pat_…" autocomplete="off"></label>' +
      '<label class="field">Gist ID (leave empty to create one)<input class="input" id="gist-id" value="' + esc(g.id) + '" placeholder="Filled in after the first sync" autocomplete="off"></label></div>' +
      '<div class="btn-row"><button type="button" class="btn primary" data-action="gist-save">Save and sync now</button>' +
      '<label class="chip-toggle" style="cursor:pointer"><input type="checkbox" id="gist-auto" ' + (g.auto ? 'checked' : '') + '> Sync automatically</label>' +
      (g.token || g.id ? '<button type="button" class="btn ghost" data-action="gist-forget">Disconnect</button>' : '') + '</div>' +
      '<div class="status-line ' + (syncStatus.state === 'err' ? 'err' : '') + '" id="sync-status">' + esc(syncStatus.msg || (g.last ? 'Last synced ' + timeAgoMs(g.last) : 'Not connected.')) + '</div></section>' +
      '<section class="settings-section"><h3>Add your own problem</h3><p>For problems from contests, company lists or friends. They get the same tracking and revision schedule.</p>' +
      '<div class="form-row"><label class="field">Title<input class="input" id="c-title" placeholder="e.g. Minimum Window Subsequence"></label><label class="field">Link<input class="input" id="c-url" type="url" placeholder="https://leetcode.com/problems/…"></label></div>' +
      '<div class="form-row"><label class="field">Level<select class="select" id="c-diff"><option>Easy</option><option selected>Medium</option><option>Hard</option></select></label>' +
      '<label class="field">Topic<select class="select" id="c-sec">' + secOpts + '</select></label></div>' +
      '<div class="form-row"><label class="field">Pattern<select class="select" id="c-pat">' + patOpts + '</select></label>' +
      '<label class="field">Priority<select class="select" id="c-prio"><option value="core">Core</option><option value="extra">Extra</option><option value="optional">Optional</option></select></label></div>' +
      '<button type="button" class="btn" data-action="custom-add">' + icon('plus', 'sm') + 'Add problem</button>' +
      (customs.length ? '<ul class="custom-list">' + customs.map((c) => '<li><span>' + esc(c.title) + ' <span class="muted small">' + esc(c.diff) + '</span></span><button type="button" class="icon-btn" data-action="custom-remove" data-id="' + esc(c.id) + '" aria-label="Remove ' + esc(c.title) + '">' + icon('trash', 'sm') + '</button></li>').join('') + '</ul>' : '') +
      '</section>' +
      '<section class="settings-section"><h3>About this sheet</h3><p>' + DATA.problems.length + ' problems: the Apna College DSA and DP sheets with duplicates merged and broken links fixed, the common problems they miss, and the rest of NeetCode 150. Problem data from ' + esc(DATA.version) + '.' + (STAGED.length ? ' There are also ' + STAGED.length + ' staged problems, for interviews where one question keeps growing.' : '') + '</p>' +
      '<p>Revision schedule: a clean solve brings a problem back after 3 days, then about 7, 15, 33 and 60. A slow solve grows the gap more slowly, and a peek brings it back tomorrow. Staged problems start at 14 days, because each one takes about 45 minutes.</p></section>',
      { wide: true }
    );
    $$('#modal [data-target]').forEach((inp) =>
      inp.addEventListener('change', () => {
        const v = parseInt(inp.value, 10);
        if (v > 0 && v <= 180) {
          state.settings.targets[inp.dataset.target] = v;
          save();
          renderTimer();
        }
      })
    );
    $('#import-file').addEventListener('change', (ev) => {
      const f = ev.target.files && ev.target.files[0];
      if (f) importFile(f);
    });
    $('#gist-auto').addEventListener('change', (ev) => {
      state.settings.gist.auto = ev.target.checked;
      save({ noSync: true });
      if (ev.target.checked && state.settings.gist.token) syncNow({});
    });
  }

  function exportData() {
    const data = JSON.stringify(C.exportable(state), null, 1);
    const blob = new Blob([data], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'dsa-tracker-backup-' + today + '.json';
    document.body.appendChild(a);
    a.click();
    setTimeout(() => {
      URL.revokeObjectURL(a.href);
      a.remove();
    }, 1000);
    state.settings.lastExport = Date.now();
    save({ noSync: true });
    toast('Backup downloaded.');
    if (!$('#modal').hidden && $('#gist-token')) openSettings();
    else render();
  }
  function importFile(file) {
    const reader = new FileReader();
    reader.onload = () => {
      let data;
      try {
        data = JSON.parse(reader.result);
      } catch (err) {
        toast("That file isn't valid JSON.", { err: true });
        return;
      }
      if (!data || typeof data !== 'object' || typeof data.logs !== 'object') {
        toast("That file doesn't look like a tracker backup.", { err: true });
        return;
      }
      const before = countEntries(state);
      const merged = C.mergeStates(state, data);
      merged.settings = state.settings;
      merged.timer = state.timer;
      state = merged;
      save();
      rebuild();
      closeModal();
      render();
      toast('Imported. ' + plural(countEntries(state) - before, 'new solve') + ' added.');
    };
    reader.readAsText(file);
  }
  function countEntries(s) {
    return Object.values(s.logs).reduce((a, l) => a + l.filter((e) => !s.deleted[e.id]).length, 0);
  }

  let syncing = false;
  let syncTimer = null;
  let syncStatus = { state: 'idle', msg: '' };
  function setSyncStatus(st, msg) {
    syncStatus = { state: st, msg };
    const dot = $('#sync-dot');
    const g = state.settings.gist;
    dot.hidden = !(g.token && g.id);
    dot.className = 'sync-dot ' + (st === 'err' ? 'err' : st === 'busy' ? 'busy' : '');
    dot.title = msg || '';
    const line = $('#sync-status');
    if (line) {
      line.textContent = msg;
      line.classList.toggle('err', st === 'err');
    }
  }
  function scheduleSync() {
    const g = state.settings.gist;
    if (!g.auto || !g.token || !g.id) return;
    clearTimeout(syncTimer);
    syncTimer = setTimeout(() => syncNow({ quiet: true }), 4000);
  }
  async function gh(method, path, body) {
    const headers = { Accept: 'application/vnd.github+json', Authorization: 'Bearer ' + state.settings.gist.token, 'X-GitHub-Api-Version': '2022-11-28' };
    if (body) headers['Content-Type'] = 'application/json';
    const res = await fetch('https://api.github.com' + path, { method, headers, body: body ? JSON.stringify(body) : undefined, cache: 'no-store' });
    if (!res.ok) {
      let msg = '';
      try {
        msg = (await res.json()).message || '';
      } catch (err) { /* ignore */ }
      if (res.status === 401) throw new Error('GitHub rejected the token (401). Check that it is correct and not expired.');
      if (res.status === 403) throw new Error('The token lacks gist permission (403).' + (msg ? ' ' + msg : ''));
      if (res.status === 404) throw new Error('Gist not found (404). Check the gist ID, or clear it to create a new one.');
      throw new Error('GitHub returned ' + res.status + (msg ? ': ' + msg : ''));
    }
    return res.json();
  }
  async function syncNow(opts) {
    const g = state.settings.gist;
    if (!g.token) {
      setSyncStatus('err', 'Add a token first.');
      return;
    }
    if (syncing) return;
    syncing = true;
    setSyncStatus('busy', 'Syncing…');
    try {
      if (!g.id) {
        const created = await gh('POST', '/gists', { description: 'DSA practice tracker data', public: false, files: { [GIST_FILE]: { content: JSON.stringify(C.exportable(state)) } } });
        g.id = created.id;
      } else {
        const gist = await gh('GET', '/gists/' + encodeURIComponent(g.id));
        const f = gist.files && gist.files[GIST_FILE];
        if (f) {
          let text = f.content;
          if (f.truncated && f.raw_url) text = await (await fetch(f.raw_url, { cache: 'no-store' })).text();
          const remote = JSON.parse(text);
          const merged = C.mergeStates(state, remote);
          merged.settings = state.settings;
          merged.timer = state.timer;
          state = merged;
        }
        await gh('PATCH', '/gists/' + encodeURIComponent(g.id), { files: { [GIST_FILE]: { content: JSON.stringify(C.exportable(state)) } } });
      }
      state.settings.gist.last = Date.now();
      save({ noSync: true });
      rebuild();
      render();
      renderTimer();
      setSyncStatus('ok', 'Synced just now.');
      const idInput = $('#gist-id');
      if (idInput) idInput.value = state.settings.gist.id;
      if (!(opts && opts.quiet)) toast('Synced with your gist.');
    } catch (err) {
      setSyncStatus('err', 'Sync failed: ' + err.message);
      if (!(opts && opts.quiet)) toast('Sync failed: ' + err.message, { err: true });
    } finally {
      syncing = false;
    }
  }

  // ---------- theme ----------
  function resolvedTheme() {
    const t = state.settings.theme;
    if (t === 'system') return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    return t;
  }
  function applyTheme() {
    const t = resolvedTheme();
    document.documentElement.dataset.theme = t;
    const meta = $('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', t === 'dark' ? '#10131a' : '#f4f6f2');
    const btn = $('[data-action="toggle-theme"]');
    if (btn) btn.innerHTML = icon(t === 'dark' ? 'sun' : 'moon');
  }

  // ---------- render ----------
  function render() {
    const tab = ui().tab;
    $$('#tabs [data-tab]').forEach((b) => {
      if (b.dataset.tab === tab) b.setAttribute('aria-current', 'page');
      else b.removeAttribute('aria-current');
    });
    const dueN = problems.filter((p) => S(p.id).status === 'due').length;
    const badge = $('#due-count');
    badge.hidden = !dueN;
    badge.textContent = dueN;

    const active = document.activeElement;
    const focusId = active && active.id;
    const selStart = active && 'selectionStart' in active ? active.selectionStart : null;

    const app = $('#app');
    app.innerHTML = tab === 'revise' ? renderRevise() : tab === 'calendar' ? renderCalendar() : tab === 'stats' ? renderStats() : tab === 'practice' ? renderPractice() : renderSheet();

    if (focusId && focusId !== 'note-input') {
      const el = document.getElementById(focusId);
      if (el && app.contains(el)) {
        el.focus();
        if (selStart != null && el.setSelectionRange) {
          try { el.setSelectionRange(selStart, selStart); } catch (err) { /* number inputs */ }
        }
      }
    }
    if (drawerPid) renderDrawer();
  }
  function setTab(tab) {
    const valid = ['sheet', 'revise', 'calendar', 'stats', 'practice'];
    if (!valid.includes(tab)) tab = 'sheet';
    ui().tab = tab;
    save({ noSync: true });
    if (history.replaceState) history.replaceState(null, '', '#' + tab);
    if (tab === 'practice' && !practice.pid) drawPractice();
    render();
    window.scrollTo(0, 0);
  }

  // ---------- events ----------
  let searchTimer = null;
  let noteTimer = null;
  document.addEventListener('click', (ev) => {
    if (ev.target.id === 'overlay') {
      closeDrawer();
      return;
    }
    if (ev.target.id === 'modal') {
      closeModal();
      return;
    }
    const el = ev.target.closest('[data-action], [data-tab]');
    if (!el) return;
    if (el.dataset.tab && !el.dataset.action) {
      if (el.closest('#drawer')) closeDrawer();
      setTab(el.dataset.tab);
      return;
    }
    const a = el.dataset.action;
    const pid = el.dataset.pid;
    const f = ui().filters;
    switch (a) {
      case 'log':
        openLog(pid);
        break;
      case 'log-rating':
        logSolve($('#modal').dataset.pid, el.dataset.value);
        break;
      case 'open':
        openDrawer(pid);
        break;
      case 'stage-next': {
        const p = byId.get(pid);
        const n = Math.min(stepsShown(p) + 1, p.stages.length + 1);
        ui().stage[pid] = { n, d: today };
        save({ noSync: true });
        renderDrawer();
        goToStep(n);
        break;
      }
      case 'stage-reset':
        delete ui().stage[pid];
        save({ noSync: true });
        renderDrawer();
        goToStep(1);
        break;
      case 'copy-checks':
        copyText(checksFor(byId.get(pid), +el.dataset.value));
        break;
      case 'copy-answer':
        copyText(byId.get(pid).answer);
        break;
      case 'close-drawer':
        closeDrawer();
        break;
      case 'close-modal':
        closeModal();
        break;
      case 'star': {
        const m = Object.assign({ star: false, note: '' }, state.meta[pid]);
        m.star = !m.star;
        m.t = Date.now();
        state.meta[pid] = m;
        save();
        render();
        break;
      }
      case 'timer':
        timerAction(pid);
        break;
      case 'timer-done':
        if (state.timer) {
          const t = state.timer;
          if (t.running) {
            t.acc += Date.now() - t.start;
            t.running = false;
          }
          save({ noSync: true });
          renderTimer();
          openLog(t.pid, { minutes: Math.max(1, Math.round(elapsedMs() / 60000)), fromTimer: true });
        }
        break;
      case 'timer-discard':
        state.timer = null;
        save({ noSync: true });
        renderTimer();
        render();
        break;
      case 'delete-entry':
        removeEntry(pid, el.dataset.id);
        break;
      case 'toggle-group': {
        const k = el.dataset.key;
        ui().collapsed[k] = !ui().collapsed[k];
        save({ noSync: true });
        render();
        break;
      }
      case 'collapse-all':
        group(problems.filter((p) => matches(p, f)), ui().groupBy).forEach((g) => (ui().collapsed[g.key] = true));
        save({ noSync: true });
        render();
        break;
      case 'expand-all':
        ui().collapsed = {};
        save({ noSync: true });
        render();
        break;
      case 'filter-diff':
        f.diff = el.dataset.value;
        save({ noSync: true });
        render();
        break;
      case 'toggle-prio':
        f.prio[el.dataset.value] = !f.prio[el.dataset.value];
        save({ noSync: true });
        render();
        break;
      case 'clear-filters':
        Object.assign(f, { q: '', diff: 'all', status: 'all', source: 'all', pattern: 'all', prio: { core: true, extra: true, optional: true } });
        save({ noSync: true });
        render();
        break;
      case 'cal-day':
        calSel = el.dataset.date;
        calMonth = calSel.slice(0, 7);
        if (ui().tab !== 'calendar') setTab('calendar');
        else render();
        break;
      case 'cal-prev':
      case 'cal-next': {
        const y = +calMonth.slice(0, 4), m = +calMonth.slice(5, 7) + (a === 'cal-next' ? 1 : -1);
        const d = new Date(Date.UTC(y, m - 1, 1));
        calMonth = d.getUTCFullYear() + '-' + String(d.getUTCMonth() + 1).padStart(2, '0');
        render();
        break;
      }
      case 'cal-today':
        calSel = today;
        calMonth = today.slice(0, 7);
        render();
        break;
      case 'practice-pool':
        ui().practicePool = el.dataset.value;
        save({ noSync: true });
        drawPractice();
        render();
        break;
      case 'practice-draw':
        drawPractice();
        render();
        break;
      case 'practice-reveal': {
        const guess = $('#practice-guess').value;
        if (!guess) {
          toast('Choose a pattern first.');
          return;
        }
        const p = byId.get(practice.pid);
        practice.guess = guess;
        practice.result = C.scoreGuess(guess, p.pat, PATTERNS);
        state.guesses.push({ id: C.newId(), pid: p.id, guess, actual: p.pat, result: practice.result, ts: Date.now() });
        save();
        render();
        break;
      }
      case 'toggle-theme':
        state.settings.theme = resolvedTheme() === 'dark' ? 'light' : 'dark';
        save({ noSync: true });
        applyTheme();
        break;
      case 'set-theme':
        state.settings.theme = el.dataset.value;
        save({ noSync: true });
        applyTheme();
        $$('#modal [data-action="set-theme"]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.value === state.settings.theme));
        break;
      case 'open-settings':
        openSettings();
        break;
      case 'export':
        exportData();
        break;
      case 'reset':
        openModal(modalHead('Erase all progress?', 'This deletes every logged solve, note and star in this browser. Type ERASE to confirm. Export a backup first if you might want it back.') +
          '<label class="field">Confirmation<input class="input" id="reset-confirm" autocomplete="off"></label><div class="btn-row" style="justify-content:flex-end;margin-top:14px"><button type="button" class="btn ghost" data-action="close-modal">Cancel</button><button type="button" class="btn danger" data-action="reset-confirm">Erase everything</button></div>');
        break;
      case 'reset-confirm':
        if ($('#reset-confirm').value.trim() !== 'ERASE') {
          toast('Type ERASE to confirm.', { err: true });
          return;
        }
        {
          const keep = state.settings;
          state = C.emptyState();
          state.settings = keep;
          state.settings.ui.stage = {};
          state.settings.gist.auto = false;
          save({ noSync: true });
          rebuild();
          closeModal();
          closeDrawer();
          render();
          renderTimer();
          toast('All progress erased. Sync was turned off so the gist keeps its copy.');
        }
        break;
      case 'gist-save': {
        const g = state.settings.gist;
        g.token = $('#gist-token').value.trim();
        g.id = $('#gist-id').value.trim().replace(/^https?:\/\/gist\.github\.com\/[^/]+\//, '');
        g.auto = $('#gist-auto').checked;
        save({ noSync: true });
        syncNow({});
        break;
      }
      case 'gist-forget':
        state.settings.gist = { id: '', token: '', auto: false, last: 0 };
        save({ noSync: true });
        setSyncStatus('idle', 'Disconnected. Your gist is still on GitHub.');
        openSettings();
        break;
      case 'custom-add': {
        const title = $('#c-title').value.trim();
        const url = $('#c-url').value.trim();
        if (!title) {
          toast('Give the problem a title.', { err: true });
          return;
        }
        if (url && !/^https?:\/\//.test(url)) {
          toast('The link should start with https://', { err: true });
          return;
        }
        state.custom.push({ id: 'custom:' + C.newId(), title, url, diff: $('#c-diff').value, sec: $('#c-sec').value, pat: $('#c-pat').value, prio: $('#c-prio').value, t: Date.now() });
        save();
        rebuild();
        render();
        openSettings();
        toast('Added ' + title + '.');
        break;
      }
      case 'custom-remove': {
        const id = el.dataset.id;
        state.customDeleted[id] = Date.now();
        state.custom = state.custom.filter((c) => c.id !== id);
        save();
        rebuild();
        render();
        openSettings();
        break;
      }
      default:
        break;
    }
  });

  document.addEventListener('input', (ev) => {
    const t = ev.target;
    if (t.id === 'search') {
      ui().filters.q = t.value;
      clearTimeout(searchTimer);
      searchTimer = setTimeout(() => {
        save({ noSync: true });
        render();
      }, 120);
    } else if (t.id === 'note-input') {
      const pid = t.dataset.pid;
      clearTimeout(noteTimer);
      noteTimer = setTimeout(() => {
        const m = Object.assign({ star: false, note: '' }, state.meta[pid]);
        m.note = t.value.slice(0, 5000);
        m.t = Date.now();
        state.meta[pid] = m;
        save();
      }, 400);
    }
  });
  document.addEventListener('change', (ev) => {
    const t = ev.target;
    const f = ui().filters;
    if (t.id === 'group-by') ui().groupBy = t.value;
    else if (t.id === 'f-status') f.status = t.value;
    else if (t.id === 'f-source') f.source = t.value;
    else if (t.id === 'f-pattern') f.pattern = t.value;
    else if (t.id === 'practice-guess') {
      practice.guess = t.value;
      return;
    } else return;
    save({ noSync: true });
    render();
  });
  document.addEventListener('keydown', (ev) => {
    if (ev.key === 'Escape') {
      if (!$('#modal').hidden) closeModal();
      else if (drawerPid) closeDrawer();
      return;
    }
    const typing = /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName);
    if (ev.key === '/' && !typing && $('#modal').hidden && !drawerPid) {
      const s = $('#search');
      if (s) {
        ev.preventDefault();
        s.focus();
        s.select();
      }
    }
    // label-wrapped file input: open on Enter/Space
    if ((ev.key === 'Enter' || ev.key === ' ') && document.activeElement.tagName === 'LABEL' && document.activeElement.querySelector('input[type=file]')) {
      ev.preventDefault();
      document.activeElement.querySelector('input[type=file]').click();
    }
  });
  // keep "today" right if the tab stays open past midnight, and pick up changes from another tab
  function refreshIfStale() {
    if (C.todayStr() !== today) {
      recompute();
      render();
    }
  }
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState !== 'visible') return;
    refreshIfStale();
    const g = state.settings.gist;
    if (g.auto && g.token && g.id && Date.now() - g.last > 60000) syncNow({ quiet: true });
  });
  setInterval(refreshIfStale, 60000);
  window.addEventListener('storage', (ev) => {
    if (ev.key !== STORE_KEY || !ev.newValue) return;
    try {
      state = C.normalizeState(JSON.parse(ev.newValue));
      rebuild();
      applyTheme();
      render();
      renderTimer();
    } catch (err) { /* ignore */ }
  });
  if (window.matchMedia) {
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const onChange = () => { if (state.settings.theme === 'system') applyTheme(); };
    if (mq.addEventListener) mq.addEventListener('change', onChange);
  }

  // ---------- start ----------
  rebuild();
  const hashTab = (location.hash || '').slice(1);
  if (['sheet', 'revise', 'calendar', 'stats', 'practice'].includes(hashTab)) ui().tab = hashTab;
  if (ui().tab === 'practice') drawPractice();
  applyTheme();
  $('[data-action="open-settings"]').innerHTML = icon('gear');
  render();
  renderTimer();
  const g0 = state.settings.gist;
  if (g0.token && g0.id) {
    setSyncStatus('idle', g0.last ? 'Last synced ' + timeAgoMs(g0.last) : 'Sync is set up.');
    if (g0.auto) setTimeout(() => syncNow({ quiet: true }), 800);
  }
  window.__dsaTracker = { get state() { return state; }, rebuild, render, syncNow };
})();
