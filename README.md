# The Great Contraption

A chain-reaction machine game for **mechanical advantage** and **gear ratios**. Students set levers, pulleys, and gear trains so a passenger (Pip the ping-pong ball, Henrietta the hen, or Cria the baby llama) makes it from the start to the goal. Every mistake is physical: the passenger hits a wall and falls, gets stuck, or goes flying, and the game explains why.

Made for PLTW Gateway **Design and Modeling / Automation and Robotics** students at North College Hill High School.

**Play:** `https://abbyusesaithatcodes.github.io/RubeGoldbergMath/` (after the first Pages release; see [Publishing](#publishing)).

## What Students Do

| Mode | What It Is |
| --- | --- |
| **Learn** | A coached tutorial with one lever, one pulley, and one rack-and-pinion. The coach waits for each action. |
| **Challenge** | Level 1 (4 machines), Level 2 (6 machines), Level 3 (13 machines). The math stays hidden until a student tests a part or asks for a hint. |
| **Free Play** | Any of the ten machines on its own, with the math always visible and "new numbers" by switching passengers. |

For each machine students can open it, change its settings, read its live mechanical-advantage or gear-ratio diagram, **Test This Part** alone, then **Run The Whole Machine**.

### The Ten Machines

| Family | Machine | What The Student Sets | Main Idea |
| --- | --- | --- | --- |
| Lever | Seesaw Lift | Fulcrum position | First class: MA = effort arm ÷ load arm |
| Lever | Winch Wheelbarrow | Fulcrum position | Second class: load in the middle |
| Lever | Piston Flipper | Piston position | Third class: MA < 1, trades force for distance |
| Pulley | Block And Tackle | Supporting strands | MA = strands; lift = effort distance ÷ strands |
| Pulley | Sandbag Elevator | Sandbags (effort force) | Just more than load ÷ MA; too much trips the 1 m/s safety brake |
| Pulley | Motor Hoist | Strands and rope length | Enough strands for the motor, then enough rope |
| Gear | Rack And Pinion Lift | Driver and driven gears | Rotary to linear; GR = driven ÷ driver |
| Gear | Compound Gear Lift | Four gears | Multiply two gear ratios |
| Gear | Hole Aligner | Driver and driven gears | Two spinning holes must line up at the same moment |
| Gear | Sorting Wheel | Driver and driven gears | The wheel must stop exactly at the exit door |

## Student Logs

Every action is recorded (opening machines, every setting change, every test and run with its result, hints, reference use, time away from the tab). Students press **Download My Log** to save a `.gclog` file and turn it in on Google Classroom.

* **No personal information is collected.** There are no name fields. Each browser gets a random game code like `GC-F7A2-5ANC-2JZX`, saved in that browser and kept across reloads. Students turn logs in through Google Classroom, which records who submitted each file.
* **Each student's puzzle numbers come from their own ID,** so one student's settings do not work in another student's game.
* The file is compressed, scrambled, signed, and hash-chained. It is not readable in a text editor, and edits are detected.
* Teachers open logs with **`teacher/LogReader.html`** (double-click it; it works offline). It flags edited files, duplicated session IDs, and identical activity, shows a timeline for each student, and exports a CSV. See the [Teacher Guide](docs/TEACHER-GUIDE.md).

The Log Reader is deliberately **not** published on GitHub Pages.

## Running It

Requires Node.js 22 or newer.

```powershell
npm ci
npm run dev
```

Then open http://localhost:5173/.

| Command | Purpose |
| --- | --- |
| `npm test` | Physics, machine, level, and log tests (Node test runner) |
| `npm run build` | Identified build into `dist/` |
| `npm run test:browser` | Playwright checks against `dist/`, with screenshots in `artifacts/` |
| `node scripts/build-reader.mjs` | Rebuild `teacher/LogReader.html` |
| `npm run read-log -- file.gclog --timeline` | Read logs from the command line |
| `npm run soak` | Play every level start to finish for 300 random game codes (about 3 minutes) |
| `npm run release` | Build and verify a Pages payload in `site/` |
| `npm run build:workshop` | Build the teacher Workshop into `teacher/Workshop.html` (not committed, never published) |
| `npm run test:workshop` | Browser checks for the Workshop, opened from disk |
| `npm run content:import -- edits.json` | Bring a Workshop export into the game: merge, validate, test, and log it |

## Content And The Teacher Workshop

The words students see and the machines in each level live in one file, [`content/content.json`](content/content.json): level titles and machine lists, machine names and setting labels, the tutorial coach, the vocabulary, and the formulas. Physics and the rules that make each student's puzzle numbers stay in `src/sim`.

The teacher edits content in the **Workshop** (`npm run build:workshop`, then open `teacher/Workshop.html`). It also has an answer key by game code and a machine inspector. Its **Export Edits** tab downloads one `contraption-edits-DATE.json` file. To bring that in:

```powershell
npm run content:import -- path\to\contraption-edits-DATE.json
```

The import merges the teacher's edits onto the current content (even if it changed since), stops on clashes or problems, prints every change in plain English, then runs the unit tests, a soak of any level whose machines changed, and a fresh build with the browser checks. If anything fails it puts the old content back. If everything passes it records the changes in [`docs/CONTENT_CHANGES.md`](docs/CONTENT_CHANGES.md). It never commits or publishes: open a PR, then release as usual. Add `--dry-run` to only look.

The built Workshop is not committed: this repository is public, and an answer key by game code should not be one click away for students.

## Publishing

This follows the same "locally verified payload" pattern as Measure Twice and Mean Machine:

1. Commit your work, then run `npm run release`. It refuses a dirty tree, runs every test, builds an identified copy into `site/`, runs the browser checks against it, and writes `deployment/payload.json` and `deployment/LOCAL_VALIDATION.json`.
2. Commit `site/`, `deployment/`, and `build/ledger.json`, and push to `main`.
3. In GitHub, run **Actions → Publish Locally Verified Pages** with the printed build ID. The workflow only verifies and publishes those exact bytes.

GitHub Pages must be set to **Source: GitHub Actions** once in the repository settings.

## More

* [Teacher Guide](docs/TEACHER-GUIDE.md): the math for every machine, reading logs, the Workshop, honest limits
* [Content Changes](docs/CONTENT_CHANGES.md): every imported Workshop edit
* [Verification](docs/VERIFICATION.md): what is tested and how
* [Curricular Mapping](docs/CURRICULAR-MAPPING.md)
* [Graphics](docs/GRAPHICS.md) and [Build Identity](docs/BUILD_IDENTITY.md)
* [Third-Party Notices](THIRD_PARTY_NOTICES.md)

"Rube Goldberg" is a registered trademark of Rube Goldberg Inc., so the game itself is titled *The Great Contraption*; the repository keeps its original name.
