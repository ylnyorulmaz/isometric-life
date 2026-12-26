# Avlu

[Play in your browser](https://ylnyorulmaz.com/isometric-life/)

An isometric, single-player room prototype built with TypeScript, Three.js and PathFinding.js. The interface is in Turkish. Open index.html next to avlu.js to play offline. No server or account is required.

| Action | Controls |
| --- | --- |
| Walk or use furniture | Click or tap |
| Pan | Drag with mouse or finger |
| Zoom | Wheel, pinch, + or − |
| Rotate 90° | Q / E or arrow buttons |
| Reset | Home or house button |
| Shuffle | Yeni Mobilya Düzeni |

The actor walks to furniture before applying a timed effect. Tap the sofa to choose Otur (sit) or Uyu (sleep). Use İptal, Escape or a new destination to cancel. Effects apply only at completion. Tap a need to use the item with the largest matching gain. Hunger (shown as fullness), energy, hygiene, fun, social and bladder satisfaction decay while the tab is visible. All six meters range from 0 to 100. Mood weighs the mean (65%) and the lowest meter (35%), with overrides at 25 and 10. Values reset on reload. Prices are metadata for a future shop.

## Development

Use Node.js 24 and npm. Run `npm ci`, `npm test` and `npm run build`. Refresh index.html. The committed bundle keeps the site compatible with static hosting under a subpath.

[Add furniture or contribute code](CONTRIBUTING.md)

- src/catalog.ts and items/ define content, validation and initial placement.
- src/models.ts, src/items.ts and src/shapes.ts create and load objects.
- src/room.ts and src/actor.ts and src/poses.ts build the room and character.
- src/navigation.ts handles movement planning and layout changes.
- src/camera.ts handles camera and pointer gestures.
- src/main.ts coordinates input, walking, interactions and rendering.

Bundled dependencies are listed in THIRD_PARTY_NOTICES.txt.
