# Add an item

Create `items/espresso_machine.json`. Each JSON file places one item in the room. No TypeScript edits are needed.

```json
{
  "id": "espresso_machine",
  "name": "Espresso Makinesi",
  "price": 180,
  "size": [1, 1],
  "model": "box",
  "color": "#97523e",
  "interactions": [
    { "action": "Kahve iç", "duration": 3, "energy": 25, "bladder": -10, "happiness": 5 }
  ]
}
```

- Use a unique lowercase ID starting with a letter. Digits, underscores and hyphens are allowed. Price must be nonnegative.
- Size is the occupied width and depth in cells. Set e.g. `"position": [2, 3]` for the minimum X and Z corner to place the item in the old 16×16 house. Without a position it is only in build mode, unless you add it to the house with rooms in `src/homePlan.ts`. Keep the spawn at [0,0] free and leave a walkable adjacent cell.
- Model defaults to box. Other built-ins are sofa, shelf, table, plant, stool, fridge, phone, sink and toilet. Color applies to boxes.
- For a custom model, add a self-contained, uncompressed glTF 2.0 binary under `models/`. Use `"model": "espresso_machine.glb"`. Use a simple filename without spaces, Y up, +Z forward, embedded textures, and no external resources or decoder extensions. Models are centered, scaled to fit and grounded automatically. Keep assets small because the build embeds them. Include source and permission details in your PR.
- Duration is in simulation seconds. For `sleep` with positive energy each unit is 20 game minutes in bed, and effects arrive gradually until energy is full. Effects add to values clamped to 0–100. Use hunger (positive means more food), energy, hygiene, fun, social and bladder (positive means relief). Legacy happiness maps to fun when fun is absent. Use an empty interactions array for decoration. Multiple actions open a choice menu.

The optional `animation` field on an interaction accepts `sit`, `sleep`, `read`, `write`, `paint`, `look`, `run`, `eat`, `call`, `wash` or `water`. Player orders with `write` or `paint` create collectible stories or paintings on completion. Without it the character turns toward the item and reaches out. Use sit for a seat around 1 unit high, sleep for a sofa at least 3 units wide. Both assume a front facing +Z. Built-in models also move their own parts during an action: the phone handset is lifted for `call`, a book or magazine is taken for `read`, and the fridge door opens for `eat`. Box and `.glb` models animate the character only. For example, use `{"action":"Kitap oku","duration":4,"animation":"read","fun":20}`.

## Check your change

1. With Node.js 24 run `npm ci`, `npm test`, then `npm run build`. Invalid IDs, footprints, effects or missing models fail the build.
2. Open index.html. Verify the item from all four views, walk around it, use it, then shuffle the room.
3. Include the source and regenerated avlu.js in the PR. Never hand-edit the bundle. If you only have the GitHub web editor, submit the JSON in a draft PR and flag that the maintainer needs to rebuild before merging.

## Before opening a pull request

Start with [starter tasks](GOOD_FIRST_ISSUES.md), [architecture](ARCHITECTURE.md) and [art direction](ART_DIRECTION.md). The [item schema](schemas/item.schema.json) powers JSON suggestions in VS Code and is enforced during the build. To associate it manually, add `"$schema": "../schemas/item.schema.json"` inside your item.

Submit code under the [MIT license](LICENSE). Document separate rights for [visual assets](ASSETS.md). Describe how you tested the change and whether it affects existing saves.
