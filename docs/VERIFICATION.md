# Verification

## Automated Tests (`npm test`)

| Suite | What It Proves |
| --- | --- |
| `physics.test.mjs` | Resting contact is stable; rolling down a slope is a little slower than the ideal 5/7·g·sinθ because small drag and rolling resistance are modeled; bounces decay; moving platforms carry the ball; fast balls do not tunnel through thin walls. |
| `machines.test.mjs` | **Physics agrees with the math.** For all ten machines, several random student seeds, and all three passengers, every setting the formulas call a pass reaches the next machine in the simulation, and every setting they call a fail does not. Settings within about 1.5 cm (or 1.5°) of a threshold are skipped as too close to call; single-setting machines never generate such near-misses. Every generated puzzle (40 seeds × 3 passengers per machine) has an answer and starts unsolved. |
| `levels.test.mjs` | Levels have the requested sizes and families; layouts never go below the floor and every ramp runs downhill; correct settings deliver every passenger to the goal on every level; one wrong machine stops the run **at that machine**; Test This Part runs only one machine; a missed lift really drops the passenger into the pit. |
| `examples.test.mjs` | Every example starts inside its ranges; lever examples start as the right class with the effort winning; lever winners follow torque balance (including exact balance); lever classes are named correctly; pulley and gear example math. |
| `freemotion.test.mjs` | For the seesaw, block and tackle, and sandbag elevator, across passengers and seeds: free motion lifts the loaded carrier to the doorway when the effort wins, settles back down when the load wins (carrying motion over a setting change), never kicks the passenger out, and never reports a failure. Normal tests are unaffected. |
| `log.test.mjs` | SHA-256 and HMAC match Node's crypto; 20,000 session IDs are unique; IDs survive reloads; saved logs are unreadable as text but open and verify; single-character edits, header ID swaps, and deleted events are all detected. |

Set `MACHINE_SEEDS=8` for a longer physics sweep (CI uses 5).

## Soak Test (`npm run soak`)

Every student's puzzle numbers come from their game code, so the unit tests can only sample codes. The soak test plays **every level start to finish with every passenger** using the hidden answers, for many random game codes, and checks the layout (ramp slopes, floor, machine overlap, height) for many more. It runs on all CPU cores and writes `artifacts/soak-report.json`. Any failing code can be replayed exactly with `npm run soak -- --code GC-XXXX-XXXX-XXXX`.

**Result, November 29, 2026 (build 003 source):** 300 random game codes × 4 levels × 3 passengers = **3,600 full playthroughs, 3,600 reached the goal.** Layout checks on 5,000 more codes found **no problems.** It took 173 seconds on 16 threads.

Timing note: one full Level 3 playthrough took about 0.4 s of computer time on a fast desktop running alone, and up to 4.5 s when 16 ran at once. A built-in check at puzzle creation would likely take several seconds on classroom Chromebooks, so puzzles are verified by this offline soak test instead.

## Calibration Record

The doorway's acceptance window was measured, not assumed: a kicker speed of 1.8 m/s and a sill offset of 10.5 cm give a clean ±4 cm window for every passenger and doorway height from 30 to 130 cm, with no "lucky hop" pockets. A faster kicker (2.4 m/s) produced a hop pocket around −6 cm and was rejected. An earlier "car slams the top" mechanism for the elevator gave non-monotonic results and was replaced by the overspeed governor.

## Clipping Audit (`npm run audit:clip`)

Plays every machine through every setting (sampled for the two-setting machines), with the ping-pong ball and the llama, through Test This Part and through free motion, in a real browser. At each tenth of a second it checks that no part sinks below its machine's floor and that no moving part (carrier, gate, kicker, beam, effort weight, counterweight, sandbag bucket, pulley block, rack) enters a solid one (doorway walls, stop pillar, landing pads, gantry, pulley block, motors, winch). It runs before every release.

**First run, November 29, 2026:** seven kinds of clipping, all fixed. The seesaw weight sank through its stop and the floor (the beam was too low for the weight's drop), and the stop block sat partly underground. Pulley counterweights and the sandbag bucket started inside the gantry (their fall was taller than the frame). The motor hoist's moving block could be reeled up through the top pulley. After the fixes (a higher seesaw beam with a stop pillar sized to the drop, frames tall enough for the whole fall with landing pads, and a moving block that jams at the top pulley 40 cm above the doorway), the audit finds no clipping. The jam limit changed no pass/fail result: those settings already overshot the doorway.

## Content Refactor And The Workshop (`npm run test:workshop`)

**November 29, 2026:** the words and level layouts moved from code into `content/content.json`. Before and after, `tools/content-snapshot.mjs` captured every machine's text, the glossary, formulas, rendered tutorial coach HTML, and the puzzle numbers for 408 level × passenger × game code × Free Play puzzle sets. The two snapshots are identical, so no student's numbers or words changed. `tests/content.test.mjs` now guards a fingerprint of machine puzzle numbers, the content file's validity and layout, coach markup and escaping, and the edit merge (including clash detection).

The Workshop checks open `teacher/Workshop.html` from disk in Chromium: no errors; no teacher file in `public/`, `dist/`, or `site/`; the answer key matches the game's own answers for a game code; Check With Physics agrees with the math for every seesaw setting; a bad vocabulary link blocks the download; edits survive a reload; the export downloads and the import command reads it; and Play It Through delivers the passenger 15 of 15 times. A real import of that export ran the unit tests, a build, and all 21 browser checks; a second import that broke the level rules was rolled back automatically.

## Browser Checks (`npm run test:browser`)

Run against the built site in Chromium at 1366×768 (a common Chromebook size), then 1280×720 and 820×1180: load with build ID and no errors; name dialog and session ID; the tutorial coach advancing; a correct part test turning green; a wrong setting failing with an explanation; Level 1 end to end with the llama; Challenge mode hiding the math until a hint; all ten machines rendering in Free Play; hand-off parts explaining themselves on hover; panel sliders changing the 3D machine while sliding but recording only on release; math terms and their numbers colored like the matching 3D parts; dragging the seesaw fulcrum in 3D with a real mouse (in-between positions, snapping to a real hole, the beam lifting the passenger by itself in Learn); Challenge staying latched while dragging; every machine's draggable parts being reachable on screen; dragging the example's fulcrum and load with a real mouse (and the real machine staying unchanged); the example hiding numbers in Challenge; the welcome popup containing no text fields; vocabulary cards and reference search; downloading a log and verifying it with the real decoder; the ID surviving a reload; no horizontal overflow; no console errors. Screenshots and a JSON report go to `artifacts/`.

## Not Yet Verified

* Real classroom Chromebooks (frame rate on low-end GPUs) and projector legibility.
* Safari and Firefox (only Chromium is automated).
* Teacher acceptance of the visuals, wording, and difficulty, and the codename (still `Unassigned`).
