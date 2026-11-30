# Teacher Guide

## Classroom Flow

1. Students open the game and read a short welcome message. **The game never asks for a name or any other personal information.** Each browser gets a random game code instead.
2. **Learn** first. The tutorial waits for each action: open the lever, move the fulcrum, test it, then the pulley, then the rack and pinion, then a full run.
3. **Challenge Level 1, 2, 3.** The math box shows each formula with the student's own numbers plugged in, but the answer is a "?" until they test that part or press **Show My Math (Hint)**. Hints are logged.
4. Students switch passengers to get new numbers: the llama (96 N) needs far more effort force than the ping-pong ball (12 N).
5. At the end of class: **Download My Log**, then turn in the `.gclog` file on Google Classroom. Classroom records who turned in each file, and the file itself contains no name.

**Machine panels** have three sections: the machine itself (its givens, its settings, and Test This Part), an example of how it works, and The Math. The example and math sections fold closed, and the game remembers that choice. Every setting has − and + buttons, a slider, and a numbers-only box. Typed values snap to the nearest real choice with a short explanation (for example, "Effort Arm choices go from 75 to 225 cm in steps of 25, so 112 became 100 cm."), so puzzles stay fair. The log records whether each change came from a button, the slider, or typing, and what was typed.

**Dragging parts in 3D:** students can grab a machine's part and drag it: the fulcrum stand or piston along the beam, a pulley block sideways for more strands, the sandbag bucket down for more sandbags, the winch down for more rope, or a gear's edge outward for more teeth. The part moves smoothly through in-between positions (a tip shows the value) and glides to the nearest real choice when released. Dragging is logged as `via: drag`.

**Free motion:** in Learn and Free Play, the three gravity machines (Seesaw Lift, Block And Tackle, Sandbag Elevator) move by their own physics while they are open, with the passenger already in the carrier. Drag the seesaw's fulcrum to a winning spot and the beam swings and lifts the passenger by itself; drag it to a losing spot and the beam settles back down. Motor-driven machines stay still until tested, because a motor only pushes when switched on. In **Challenge**, every machine stays latched until Test This Part or Run The Whole Machine, so students cannot find answers by dragging and watching.

**Example: How It Works** is a sandbox with its own friendly numbers. It never changes the student's machine. Students can drag the parts: slide the fulcrum, effort, and load along the beam; drag a weight down to make it heavier or up to make it lighter; drag the moving pulley block's handle for more strands; drag a gear's edge outward for more teeth. Every value also has buttons, a slider, and a numbers-only box. The lever label changes (first, second, or third class) as parts are rearranged, and the beam tips toward whichever side wins. In Challenge mode the example shows only pictures and "which side wins" until the student asks for a hint on that machine; in Learn and Free Play it shows the math. Example use is logged.

**Striped parts:** yellow-and-black parts are hand-off parts (gates, kickers, exit doors). They move the passenger from machine to machine and are not part of the math. Students can point at one to read what it does, and the status line narrates them during runs.

**Speed:** ½×, 1×, 2×, and 4× buttons. Level 3 takes about two minutes at 1×.
**Accessibility:** everything works with a keyboard; vocabulary terms open definition cards with mouse, keyboard focus, or touch; Reduced Motion turns off camera swoops and effects; Mute turns off sounds.

## The Math In Each Machine

Every lift has a yellow ruler, a red target mark, and a doorway. A lift is accepted within about **4 cm** of the doorway height; the physics, not a rule, decides this.

| Machine | Givens | Student Sets | Works When |
| --- | --- | --- | --- |
| Seesaw Lift (1st class) | Effort weight E, effort drop d, beam 300 cm, doorway H, load W | Effort arm Le (load arm = 300 − Le) | E > W × Ll ÷ Le **and** d × Ll ÷ Le = H |
| Winch Wheelbarrow (2nd class) | Winch force F, pull d, carrier-to-winch 50 cm | Load arm Ll (effort arm = Ll + 50) | F > W × Ll ÷ Le **and** d × Ll ÷ Le = H |
| Piston Flipper (3rd class) | Piston force F, stroke s, load arm 200 cm | Effort arm Le | F > W × 200 ÷ Le **and** s × 200 ÷ Le = H |
| Block And Tackle | Counterweight E, drop d | Strands n | n × E > W **and** d ÷ n = H |
| Sandbag Elevator | Strands n, bucket, bag weight | Number of bags | E > W ÷ n, and not so much that the car passes 1 m/s (roughly E ≤ 1.2 × W ÷ n) |
| Motor Hoist | Motor force F | Strands n and rope length L | n × F > W **and** L ÷ n = H |
| Rack And Pinion | Motor turns N, rack travel per pinion turn T, motor push F₀ | Driver and driven teeth | GR = driven ÷ driver; N ÷ GR × T = H **and** F₀ × GR > W |
| Compound Gear Lift | Same as above | Gears A, B, C, D | GR = (B ÷ A) × (D ÷ C), same rule |
| Hole Aligner | Motor turns, when each hole first reaches the tube | Top (driver) and bottom (driven) teeth | When the top gear has turned t (a time its hole is under the tube), the bottom plate has turned t ÷ GR, and that must also be a time its hole is under the tube |
| Sorting Wheel | Crank turns N, exit door position q | Crank (driver) and wheel (driven) teeth | N ÷ GR leaves exactly q of a turn left over (for example 1 3/8 turns stops at 3/8) |

Several machines have more than one correct answer (for example 12:24 and 16:32 are both 1:2). All correct answers work.

### Why Each Student Has Different Numbers

The session ID seeds every puzzle. The machine types and level layouts are the same for everyone, but targets, weights, strokes, motor turns, and hole or exit positions differ. A copied setting usually fails. Changing the passenger also changes the numbers.

## Reading Logs

Open `teacher/LogReader.html` from the repository (or a copy on your computer) in Chrome or Edge. Drag in any number of `.gclog` files.

| Status | Meaning |
| --- | --- |
| **Verified** | Unchanged since the game saved it, with a complete event chain |
| **Check** | Edited, events removed, a game code shared with another file, or identical activity to another file |
| **Note** | A very long log was trimmed |
| **Not Valid** | Not a log file, or its signature does not match |

Columns show active minutes (gaps over 5 minutes are not counted), and for each level which passengers were completed plus tests, runs, and hints. **Timeline** shows every recorded action in plain English. **Download Summary (CSV)** makes a gradebook-friendly sheet.

From a terminal: `npm run read-log -- path\to\*.gclog --timeline`.

### What The Log Can And Cannot Prove

* It proves what happened in **one browser session**: the ID lives in that browser's storage. Clearing site data or using a different computer starts a new ID; that shows up as a different ID in the reader.
* The seal stops casual editing. Someone who studies the game's source code could forge a log; this is a deterrent, not bank-grade security.
* Two students on one computer account share one session. School Chromebooks with individual logins avoid this.

## The Teacher Workshop

`teacher/Workshop.html` is a teacher-only page that opens from your computer (Wick builds it and hands you the file). It is not on the student website. Nothing you type leaves your computer.

* **Answer Key.** Type a student's **game code** (bottom of their screen, top of their log), pick the level and passenger, and see the answer for every machine with its given numbers. Check the passenger: changing it changes the numbers.
* **Machine Inspector.** Pick any machine, passenger, and code. It shows the given numbers, the hidden answer, and what happens with every possible setting. Click a row to see the math panel a student would see. **Check With Physics** runs the real simulation for every setting and confirms it agrees with the math.
* **Words And Levels.** Edit level titles, descriptions, and machine lists; machine names, descriptions, and setting labels; the tutorial coach; the vocabulary; and the formulas. Edits save on your computer as you type, and an orange dot marks anything changed. **Play It Through** runs a level start to finish for 5 game codes and every passenger.
* **Export Edits.** Lists every change in plain English and checks it (for example, a vocabulary link to a term that does not exist). **Download Edits File** saves one file. Hand that file to Wick; you can also reopen it later to keep editing.

**Timing:** changing the machines in a level gives every student new numbers for that level. Do that between units. Word changes are safe any time.

## Honest Limits Of The Simulation

* The passenger is a real 2D physics body: gravity, bouncing, friction, rolling, and a little air drag and rolling resistance.
* Machines are **ideal**: no friction, massless beams and ropes, a counterbalanced carrier. That keeps the classroom formulas exact.
* Weights are rounded classroom numbers (a real ping-pong ball weighs about 0.03 N) and sizes are cartoon-scaled.
* The levers use a guide rail so the carrier rises straight up; its rise equals the beam end's vertical travel.
* The overspeed brake is a real elevator safety idea, simplified to a fixed 1 m/s limit.
