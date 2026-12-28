# SUDE architecture

SUDE runs in one browser tab. Node 24 builds the static bundle and runs tests. There is no simulation server.

## Frame lifecycle

1. `src/bootstrap.ts` starts the browser app. `src/main.ts` loads the store, restores the lot and actors, wires input and schedules frames. It coordinates AI, path reservations, interaction poses and saves.
2. `src/simulation.ts` accepts elapsed seconds and household state. It advances the clock and mutates needs using time.ts, season.ts and needs.ts. `slices` splits a frame into steps of at most 0.05 game seconds, and a stalled page is limited to 0.25 real seconds per frame, so walking, needs and decisions stay in step at every speed and frame rate. Hidden tabs, pause and construction freeze progression. Sleep accelerates the clock only when everyone is asleep. `stepSleep` depends only on elapsed game minutes, never on who else is asleep.
3. `src/autonomy.ts` picks an idle resident and collects reachable furniture and social options. ai.ts ranks them. Neither touches the DOM or Three.js. main.ts passes in the household and carries out the choice. Navigation uses X/Z cells, structure edges and occupied tiles. A walk targets a cell centre. stepMovement returns the next position and heading. stepAction applies effects once on completion. Cancelling discards the pending action.
4. `src/render.ts` owns WebGL initialization, sky, markers and drawing. worldscene.ts projects the lot into meshes. visibility.ts chooses wall heights without changing collision data. camera.ts handles gestures, quarter turns and tracking. timeControls.ts owns speed controls, clock labels and keyboard shortcuts.

## Editing and saves

build.ts manages the palette. buildsession.ts translates pointer input into edits. A successful edit synchronizes instances before undo.ts snapshots the world and resident cells. Mesh resources are shared by reference. Undo and redo restore placement, occupancy, the scene and character cells. A new edit discards the redo branch. The last 40 changes are available within a construction session.

Only the resulting state is persisted. store.ts uses Dexie and IndexedDB. state.ts and world.ts validate loaded data. saves.ts stamps a version and upgrades older saves one step at a time. When stored data changes meaning, append a step there. A save newer than the running game stops loading before anything is written. When changing the save format, add an older record to the tests and check reload after an edit.

## Content and tests

build.mjs validates items against [the schema](schemas/item.schema.json), then checks IDs, placement, model names and GLB resources. It embeds the catalog and models in avlu.js. Run `npm ci`, `npm test` and `npm run build`. Commit avlu.js alongside source changes.

Run `node --test tests/simulation.test.mjs` without a browser. The simulation module must remain independent of the DOM and Three.js. `tests/helpers/household.mjs` runs whole days of a household without a screen. Scene tests construct geometry without a GPU. Check actual pointer input, shadows and mobile layout separately in a browser.

## Resident animation

`anatomy.ts` builds the joints and facial morph targets. Each resident has a transient clock and stride phase in `motion.ts`. Advance the phase with actual distance travelled, including partial steps. The two-link leg solver holds the supporting sole level during straight, steady walking. Idle gestures read needs and personality without changing them.

Furniture and social actions take over the rig through `poses.ts` and `socialPose.ts`. Clear joint offsets, expressions and props in `resetPose` when an action ends or is interrupted. Keep navigation coordinates and animation offsets separate.

## Garden birds

`flock.ts` decides when a bird arrives, wanders, lands and leaves. It knows nothing about the DOM or Three.js. `birds.ts` draws the birds, plays their calls and reports landing spots and the edge of the screen. Up to three of the five birds visit at a time. They leave at night. Birds are decoration and are never saved.

## Technical names

The game is called SUDE. The IndexedDB database `avlu` and the bundle avlu.js keep their original names. Renaming the database would hide existing saves.

## Headless simulation

The Node harness in `tests/support/household.mjs` bundles the game with esbuild and runs each household in a fresh VM context. It provides a seeded random source, an in-memory fixture and inert display adapters. The clock, need decay, pets, utility decisions, pathfinding, queue, social interactions and resource ownership all use the game loop from `src/main.ts`. The browser build sets `HEADLESS` to false at compile time and omits the manual stepping API.

`npm test` includes two simulated days in each of three homes. For a longer run use `SUDE_DAYS=30 node --test tests/household.test.mjs` on a POSIX shell. The 50 ms steps correspond to 20 frames per second at 1×, 2× or 3×. Sleep acceleration can increase calendar time. Each scenario reports per-resident completion counts, the minimum of all need meters and the longest uninterrupted busy interval. A waking busy interval of 60 active seconds or a need at or below 10 fails these furnished-home scenarios. Sleep is checked against recovery time plus the overnight wait. Other tests exercise competing reservations, cancellation, deletion, blocked paths and social orders. This harness does not measure frame rate, WebGL or IndexedDB.
