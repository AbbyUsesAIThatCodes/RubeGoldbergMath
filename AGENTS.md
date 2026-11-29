# Repository Working Instructions

- Follow the shared Edugames standards: Comic Sans everywhere, Title Case headings, bold vocabulary with nested definitions and a searchable reference, Free Play / Learn / Challenge, cartoony 3D with a movable camera.
- **Physics must agree with the math.** If you change a machine, a tolerance, or the lift station, run `npm test` (and `MACHINE_SEEDS=8 npm test` for a longer sweep). Never weaken `machines.test.mjs` to make a change pass; recalibrate and record it in `docs/VERIFICATION.md`.
- Puzzle numbers come from the student's session ID. Do not change `generateConfigs` seeding or machine `generate` functions casually: it changes every student's numbers mid-unit.
- Do not change the log format, `PEPPER`, or chain hashing without bumping the log `version` and keeping the reader able to open old logs.
- Keep teacher material (the Log Reader, answer notes) out of `site/` and Pages.
- Follow `docs/BUILD_IDENTITY.md`. Keep every reserved ordinal. Publish only through `npm run release` and the manual Pages workflow; leave merging and production acceptance to the teacher.
