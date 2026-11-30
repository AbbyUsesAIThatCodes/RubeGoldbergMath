# Repository Working Instructions

- Follow the shared Edugames standards: Comic Sans everywhere, Title Case headings, bold vocabulary with nested definitions and a searchable reference, Free Play / Learn / Challenge, cartoony 3D with a movable camera.
- **Physics must agree with the math.** If you change a machine, a tolerance, or the lift station, run `npm test` (and `MACHINE_SEEDS=8 npm test` for a longer sweep). Never weaken `machines.test.mjs` to make a change pass; recalibrate and record it in `docs/VERIFICATION.md`.
- Puzzle numbers come from the student's session ID. Do not change `generateConfigs` seeding or machine `generate` functions casually: it changes every student's numbers mid-unit.
- Do not change the log format, `PEPPER`, or chain hashing without bumping the log `version` and keeping the reader able to open old logs.
- Keep teacher material (the Log Reader, the Workshop, answer notes) out of `site/` and Pages. Do not commit `teacher/Workshop.html`: the repo is public and it contains an answer key.
- Words and level layouts live in `content/content.json`. Bring teacher edits in with `npm run content:import -- file.json` (never hand-merge them); it validates, tests, rolls back on failure, and logs to `docs/CONTENT_CHANGES.md`. Rebuild the Workshop after content changes so the teacher edits the current copy.
- Follow `docs/BUILD_IDENTITY.md`. Keep every reserved ordinal. Publish only through `npm run release` and the manual Pages workflow; leave merging and production acceptance to the teacher.
