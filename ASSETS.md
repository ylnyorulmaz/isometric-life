# SUDE visual assets

[MIT](LICENSE) covers the project code and its technical documentation. This includes the TypeScript functions that draw procedural objects.

The MIT grant excludes visual assets such as logos, illustrations, textures, icons, screenshots and 3D model files, including copies embedded in the static bundle. Their owners retain their rights. Unless a separate license accompanies an asset, obtain permission from its owner before reusing or distributing it. Replace unlicensed assets when publishing your own build. Bundling a file does not change its license.

For each new asset, include a sidecar file such as `models/desk.LICENSE.md` with the creator, source, license or written permission, attribution and changes. Confirm permission to distribute the asset through the repository and the game. Submit original work or material with compatible terms. If unsure, use a procedural box.

Third-party software retains its own [notices](THIRD_PARTY_NOTICES.txt).

### Playroom collection

`src/playroomModels.ts` and `src/dogToyModel.ts` are original procedural Three.js designs: brass tripod and camera detail, wood-inlaid tavla with 24 points/30 checkers/dice, a rotating ceramic wheel with hollow cup and bowl, woven pet toy basket, and regulation-inspired table tennis surface with a moving ball and paddles. Static detail is baked with the existing shared geometry/material cache. Moving parts are created only when their item or an explicit pet-play prop is created. No downloaded models, textures, recordings or third-party art.

### Fifty-item milestone

`src/milestoneModels.ts` contains six original procedural designs: miniature railroad and rolling stock, acoustic drum kit, hollow ceramic bathtub, garden feeder, woodworking station and ice-cream maker. The static trim uses existing baked geometry; all moving parts are reused and reset on interruption. Percussion is synthesized without recordings. No third-party art or sound files.
