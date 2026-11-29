# Verification

## Automated Tests (`npm test`)

| Suite | What It Proves |
| --- | --- |
| `physics.test.mjs` | Resting contact is stable; rolling down a slope is a little slower than the ideal 5/7·g·sinθ because small drag and rolling resistance are modeled; bounces decay; moving platforms carry the ball; fast balls do not tunnel through thin walls. |
| `machines.test.mjs` | **Physics agrees with the math.** For all ten machines, several random student seeds, and all three passengers, every setting the formulas call a pass reaches the next machine in the simulation, and every setting they call a fail does not. Settings within about 1.5 cm (or 1.5°) of a threshold are skipped as too close to call; single-setting machines never generate such near-misses. Every generated puzzle (40 seeds × 3 passengers per machine) has an answer and starts unsolved. |
| `levels.test.mjs` | Levels have the requested sizes and families; layouts never go below the floor and every ramp runs downhill; correct settings deliver every passenger to the goal on every level; one wrong machine stops the run **at that machine**; Test This Part runs only one machine; a missed lift really drops the passenger into the pit. |
| `log.test.mjs` | SHA-256 and HMAC match Node's crypto; 20,000 session IDs are unique; IDs survive reloads; saved logs are unreadable as text but open and verify; single-character edits, header ID swaps, and deleted events are all detected. |

Set `MACHINE_SEEDS=8` for a longer physics sweep (CI uses 5).

## Calibration Record

The doorway's acceptance window was measured, not assumed: a kicker speed of 1.8 m/s and a sill offset of 10.5 cm give a clean ±4 cm window for every passenger and doorway height from 30 to 130 cm, with no "lucky hop" pockets. A faster kicker (2.4 m/s) produced a hop pocket around −6 cm and was rejected. An earlier "car slams the top" mechanism for the elevator gave non-monotonic results and was replaced by the overspeed governor.

## Browser Checks (`npm run test:browser`)

Run against the built site in Chromium at 1366×768 (a common Chromebook size), then 1280×720 and 820×1180: load with build ID and no errors; name dialog and session ID; the tutorial coach advancing; a correct part test turning green; a wrong setting failing with an explanation; Level 1 end to end with the llama; Challenge mode hiding the math until a hint; all ten machines rendering in Free Play; hand-off parts explaining themselves on hover; the welcome popup containing no text fields; vocabulary cards and reference search; downloading a log and verifying it with the real decoder; the ID surviving a reload; no horizontal overflow; no console errors. Screenshots and a JSON report go to `artifacts/`.

## Not Yet Verified

* Real classroom Chromebooks (frame rate on low-end GPUs) and projector legibility.
* Safari and Firefox (only Chromium is automated).
* Teacher acceptance of the visuals, wording, and difficulty, and the codename (still `Unassigned`).
