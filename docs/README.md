# DSA Practice tracker

A personal practice sheet with 294 problems:

- **282 single-question problems:** the Apna College DSA sheet (190) and DP sheet (50), with duplicates merged and broken links fixed, plus the common interview problems those sheets miss and the rest of NeetCode 150. Every LeetCode link was checked against current LeetCode data on 29 Dec 2026.
- **12 staged problems:** open-ended questions that grow in four stages, the way Jane Street and similar interviews work.

**Live site: https://isithm.github.io/DSA_track/**

GitHub Pages publishes this `docs` folder from the `main` branch. To change the site, edit the files here and commit. It updates in a minute or two.

## Bringing progress from a copy on your computer

1. Open the old copy, go to **Settings** and click **Export backup**.
2. Open the live site, go to **Settings** and click **Import backup**. It adds your old solves to what's already there.

## Staged problems

They're the last topic on the sheet. You can also pick **Staged problems** in the source filter. Click a title to open one.

1. Start the timer. The target is stages 1 to 3 in 45 minutes; stage 4 is a stretch.
2. Write stage 1 in your own editor, without AI. Test it yourself first.
3. Open **Checks**, copy them to the end of your file, and run it. It prints a line when everything passes.
4. Only then open the next stage. The copied checks always include the earlier stages, because your new code mustn't break them.
5. After stage 4, the review has questions to answer out loud, notes on what a strong answer does, and a model answer.

They come back for revision after 14 days (clean), 7 days (slow) or 3 days (peeked), and the stages are hidden again when they do.

Seven of them follow topics that candidates report from Jane Street, and those have a **Reported** tag. The wording, stages and checks were written for this tracker.

## How it works

- **Log a solve** with the circle next to a problem. Pick how it went:
  - **Clean AC**: you solved it alone, within the target time.
  - **Slow AC**: you solved it, but slowly or with bugs.
  - **Peeked**: you needed hints or the solution.
- **Revision schedule.** A clean solve brings the problem back after 3 days, then about 7, 15, 33 and 60 days. Slow solves grow the gap more slowly, and a peek brings it back tomorrow. Due problems appear in the **Revise** tab.
- **History.** Each problem keeps every solve: the date, how many days passed since the previous one, your rating, the minutes it took and a note. The dot strip in each row shows the spacing; open a problem (⋯) for the full timeline. You can backdate a solve you forgot to log.
- **Calendar.** A 26-week activity map, a month view with new solves, revisions and due reviews for each day, and your streaks.
- **Timer.** Start it on any problem, and the minutes are filled in when you log the solve. Targets are set per level in Settings.
- **Mixed practice.** You get a problem without its topic and guess the pattern before solving. The Stats tab shows which patterns you miss most.
- **Views.** Group the sheet by topic, by Apna order (the DP sheet comes right after Day 28), by pattern, by level or by source. You can filter by status, priority (Core / Extra / Optional), source and pattern.

## Your data

Anyone can open the site, but nobody can see your progress. It's stored in your browser (localStorage), not in this repo. Clearing your browser's site data erases your progress, so:

- **Export a backup** from Settings now and then. Import merges the backup with what's in the browser, so nothing is lost.
- Or turn on **sync** in Settings. It keeps your progress in a secret GitHub gist, so your laptop and phone stay in step. It needs a token with only the Gists permission. The token stays in your browser and is never put in backups or the gist.

## Editing the problem list

Add your own problems from Settings, or edit `js/problems.js` and `js/staged.js`. Keep each `id` unchanged, because your progress is stored by id.

Font: Archivo (SIL Open Font License, see `fonts/OFL.txt`).
