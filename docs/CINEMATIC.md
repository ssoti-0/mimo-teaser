# mīmo teaser — "One Night" cinematic (real-time 3D)

Status: SPEC — awaiting Greg's storyboard sign-off (RACI: R/A on design).
The current scroll page (design/one-night) ships as the fallback and
remains the demo baseline until this replaces it.

## Concept
The page is one night in the nursery, rendered live in the browser.
Scroll scrubs a single authored shot: camera drifts through the room,
the butterfly wakes and flies, real baked lighting dawns from 21:47 to
07:30, and the shot ends on a soft-focus close-up — the butterfly
landing on the sleeping baby's nose. The reveal: the room was never
empty; the night was simply okay. HTML text and the signup form stay
live, choreographed to scroll ranges.

## Storyboard (scroll 0 → 1)
- 00–12%  21:47 — establishing from the doorway; butterfly asleep on
  the star mobile. Wordmark + motto.
- 12–30%  Deep night — butterfly wakes, lifts off; camera drifts in.
  "The quiet is what wakes you up." + checking-loop copy.
- 30–60%  The vows — three stations as it crosses the room:
  dark cornerwith no lens (No camera.) / over the empty-seeming cot,
  nothing worn (No contact.) / the silent hallway light (No noise.)
- 60–80%  First light — sun bleeds through the curtain (lightmap
  blend), butterfly spirals down. "A quieter way to know the night
  was okay."
- 80–100% Morning — close on the crib, shallow DOF: landing on the
  baby's nose. Held beat. Form rises over the final framing:
  "Bring quiet back to the room."

## Architecture
- three.js (vanilla), Astro island; loads only after capability check
- Dawn = TWO baked lightmap sets (night / morning), crossfaded in a
  custom shader by scroll progress. No real-time GI.
- Camera + butterfly paths keyframed IN BLENDER, exported as glTF
  animation tracks, scrubbed by scroll with the existing smoothing
  (inertia) layer. Code is the projectionist, not the choreographer.
- Butterfly: existing rigged Sketchfab monarch (CC-BY, R. Domínguez),
  flap via AnimationMixer, credit already on privacy page.
- Ending DOF: BokehPass on capable devices only; pre-blurred fallback.
- Form landing: final 5% blends butterfly to the live DOM button
  position (rig already exists in index.astro).

## Budgets (hard)
- <= 6 MB total transfer (Draco glTF, KTX2/Basis textures, 2K lightmaps)
- 60 fps mid-tier phone, adaptive pixelRatio
- Fallback: current one-night page for reduced-motion, no-JS, weak
  GPU (WebGL2 check + heuristics). Nothing about the fallback regresses.

## Risk order (build nothing before its gate)
1. GATE: Greg approves storyboard + this spec.
2. Baby close-up prototype FIRST. Kill criterion: if the soft-focus
   nose shot is not unmistakably tender within 2 Blender sessions,
   ending switches to crib-rail landing. No sunk-cost debate.
3. Nursery assembly from purchased/CC assets (no scratch modeling).
4. Cinematography pass (camera + flight + two light states + bakes).
5. Export pipeline; 6. web build; 7. device QA.

## Blender session briefs
### Session A — baby prototype (do first)
Open mimo-butterfly-rig.blend. New collection "ending-test". Build
suggestive geometry only: smooth cheek + nose forms, closed-eye
suggestion, blanket with soft cloth material, warm 07:30 key light.
Camera: 85mm equivalent, f/1.8-style strong DOF, nose in focus,
everything else falls off. Butterfly posed landed on the nose tip.
One 1280x720 Cycles still. Judge: tender or uncanny. Iterate max
twice, then decide per kill criterion.

### Session B — nursery assembly (after gate)
Search Sketchfab for CC nursery / crib room packs; assemble cot,
door, curtain, rug to match the existing teaser photos' layout and
palette (deep warm browns, #171009-#f6f1e8 range). No blue anywhere.

## Web integration contract (what Blender must export)
- scene.glb: room (Draco), butterfly (rigged, flap action named
  "Flap"), camera "ShotCam" with keyframed path action "Shot",
  butterfly path action "Flight", empties "vow1/2/3", "land".
- lightmaps: lm_night_*.ktx2, lm_morning_*.ktx2 (per lightmap UV set)
- timing.json: frame ranges for each storyboard beat (drives HTML
  text choreography)
