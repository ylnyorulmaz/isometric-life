# SUDE architecture

SUDE runs in one browser tab. Node 24 builds the static bundle and runs tests. There is no simulation server.

## Frame lifecycle

1. `src/bootstrap.ts` starts the browser app. `src/main.ts` loads the store, restores the lot and actors, wires input and schedules frames. It coordinates AI, path reservations, interaction poses and saves.
2. `src/simulation.ts` accepts elapsed seconds and household state. It advances the clock and mutates needs using time.ts, season.ts and needs.ts. It returns separate action and movement deltas. Hidden tabs, pause and construction freeze progression. Sleep accelerates the clock only when everyone is asleep.
3. AI ranks needs in ai.ts. Navigation uses X/Z cells, structure edges and occupied tiles. A walk targets a cell centre. stepMovement returns the next position and heading. stepAction applies effects once on completion. Cancelling discards the pending action.
4. `src/render.ts` owns WebGL initialization, sky, markers and drawing. worldscene.ts projects the lot into meshes. visibility.ts chooses wall heights without changing collision data. camera.ts handles gestures, quarter turns and tracking. timeControls.ts owns speed controls, clock labels and keyboard shortcuts.

## Editing and saves

build.ts manages the palette. buildsession.ts translates pointer input into edits. A successful edit synchronizes instances before undo.ts snapshots the world and resident cells. Mesh resources are shared by reference. Undo and redo restore placement, occupancy, the scene and character cells. A new edit discards the redo branch. The last 40 changes are available within a construction session.

Only the resulting state is persisted. store.ts uses Dexie and IndexedDB. state.ts and world.ts validate loaded data. When changing the save format, add an older record to the tests and check reload after an edit.

## Content and tests

build.mjs validates items against [the schema](schemas/item.schema.json), then checks IDs, placement, model names and GLB resources. It embeds the catalog and models in avlu.js. Run `npm ci`, `npm test` and `npm run build`. Commit avlu.js alongside source changes.

Run `node --test tests/simulation.test.mjs` without a browser. The simulation module must remain independent of the DOM and Three.js. Scene tests construct geometry without a GPU. Check actual pointer input, shadows and mobile layout separately in a browser.

## Resident animation

`anatomy.ts` builds the joints and facial morph targets. Each resident has a transient clock and stride phase in `motion.ts`. Advance the phase with actual distance travelled, including partial steps. The two-link leg solver holds the supporting sole level during straight, steady walking. Idle gestures read needs and personality without changing them.

Furniture and social actions take over the rig through `poses.ts` and `socialPose.ts`. Clear joint offsets, expressions and props in `resetPose` when an action ends or is interrupted. Keep navigation coordinates and animation offsets separate.

## Headless simulation

The Node harness in `tests/support/household.mjs` bundles the game with esbuild and runs each household in a fresh VM context. It provides a seeded random source, an in-memory fixture and inert display adapters. The clock, need decay, pets, utility decisions, pathfinding, queue, social interactions and resource ownership all use the game loop from `src/main.ts`. The browser build sets `HEADLESS` to false at compile time and omits the manual stepping API.

`npm test` includes two simulated days in each of three homes. For a longer run use `SUDE_DAYS=30 node --test tests/household.test.mjs` on a POSIX shell. The 50 ms steps correspond to 20 frames per second at 1×, 2× or 3×. Sleep acceleration can increase calendar time. Each scenario reports per-resident completion counts, the minimum of all need meters and the longest uninterrupted busy interval. A busy interval of 60 active seconds or a need at or below 10 fails these furnished-home scenarios. Other tests exercise competing reservations, cancellation, deletion, blocked paths and social orders. This harness does not measure frame rate, WebGL or IndexedDB.
