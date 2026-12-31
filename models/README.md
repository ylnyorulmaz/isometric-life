Place optional, self-contained .glb assets here. See [CONTRIBUTING.md](../CONTRIBUTING.md).

## Animated example

`items/coffee.json` references `coffee.glb`. The original SUDE model is generated
with `node tools/coffee.mjs`. Run `npm run build` to embed it in the browser bundle.
A clip named `use` plays once over the duration of the interaction and rewinds
on completion or cancellation. Static models need no clip. Set `manual` to
`true` on actions that should only be chosen by the player.
