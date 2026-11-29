# Curricular Mapping

**Dependency:** the Curricular Goals Document for the PLTW Gateway Automation and Robotics mechanisms lessons was not available while this game was built. This mapping therefore follows the teacher's written request (November 29, 2026) and does not claim official alignment. Replace or confirm it when the document is available.

| Teacher Goal | Student Action | Feedback | Evidence In The Log |
| --- | --- | --- | --- |
| Effort force | Choose fulcrum, strands, sandbags, or gears so the effort is enough | Stalls ("not enough effort") with the numbers; math box compares effort needed to effort available | `test-part` / `run` results with code `stall` |
| Effort distance and load distance | Match a lift height using effort distance ÷ MA | Carrier stops above or below the doorway on a centimeter ruler | `measured.liftCm` vs `targetCm` |
| Mechanical advantage of levers (three classes) | Seesaw, wheelbarrow, flipper | Colored effort/load arms in 3D and in the diagram | settings history per machine |
| Mechanical advantage of pulleys | Count and choose supporting strands | Numbered strands; "each strand holds W ÷ n" | `set` events on `strands` |
| Force–distance trade-off and "just enough" force | Sandbag elevator and motor hoist | Too little stalls; too much trips the safety brake | codes `stall` / `governor` |
| Gear ratio, driver and driven | Rack lifts, hole aligner, sorting wheel | Live turn counters and spinning gear diagram | `set` events on teeth, test results |
| Rotary to linear motion | Rack and pinion | Rack slips off if it runs too far | code `derail` |
| Compound gear trains | Compound gear lift | Two ratios multiplied | Level 3 results |

Learning feedback in the game is formative. It is not a validated summative assessment.
