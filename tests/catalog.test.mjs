import { test } from "node:test";
import assert from "node:assert/strict";
import { layout } from "../src/catalog.ts";
const sample = {
  id: "lamp",
  name: "Lamp",
  price: 15,
  size: [1, 1],
  interactions: [{ action: "Read", duration: 1, happiness: 4 }],
};
test("automatic positions respect fixed furniture and spawn", () => {
  const [a, b] = layout([
    sample,
    { ...sample, id: "chair", position: [1, 1], model: "chair.glb" },
  ]);
  assert.deepEqual([a.x, a.z, b.x, b.z], [1, 1, 2, 1]);
});
test("rejects invalid content before bundling", () => {
  for (const patch of [
    { position: [0, 0] },
    { size: [0, 2] },
    { position: [15, 16] },
    { model: "../other.glb" },
    { price: -1 },
    { interactions: [{ action: "A", duration: 1, typo: 10 }] },
  ])
    assert.throws(() => layout([{ ...sample, ...patch }]));
  assert.throws(() => layout([sample, sample]));
  assert.throws(() =>
    layout([
      { ...sample, position: [4, 5] },
      { ...sample, id: "chair", position: [4, 5] },
    ]),
  );
});
