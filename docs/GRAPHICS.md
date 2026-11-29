# Graphics

All 3D graphics are **procedural** and original to this repository: rounded boxes, cylinders, extruded spur gears, holed plates, canvas-drawn rulers, labels, pegboard, and floor textures, plus the three passengers built from primitives. There are no image or model files.

| Source | Contents |
| --- | --- |
| `src/render/kit.js` | Palette, materials, rounded boxes, ropes, gear and holed-plate generators, labels, the centimeter ruler |
| `src/render/machines3d.js` | Lift station (rails, carrier, kicker, gate, doorway tower, ruler) and every machine's mechanism |
| `src/render/cargo3d.js` | Pip, Henrietta in her pod, Cria in hers |
| `src/render/scene.js` | Workshop environment, towers, ramps, goal props, effects |

Colors follow the existing lever games: effort teal, fulcrum purple, load amber, with gold driver gears and blue driven gears.

**Hand-off parts** (the start gate, carrier gates, kickers, and the Sorting Wheel's exit door) all share one yellow-and-black safety-stripe material (`hazardMaterial()` in `kit.js`). That look belongs to no math idea, so it never competes with the effort/load/fulcrum colors, and red stays reserved for targets. Every hand-off part moves in a physically sensible way: carrier and start gates slide down into slots, the kicker flips up on a hinge and is pushed by a visible spring plunger, and the exit door slides along the shroud. Pointing at any of them shows a one-line explanation.

## Edugames Graphics Storage

The shared standards ask for original graphics to be stored in [Edugames Graphics Storage](https://github.com/AbbyUsesAIThatCodes/EdugamesGraphicsStorage). That repository currently has Easy As Pie and Levers packs only, and nothing for gears or pulleys, so nothing was reused. A `the-great-contraption` pack (generator sources, palette, provenance, reference screenshots) has **not** been added yet; that is a separate change to that repository.
