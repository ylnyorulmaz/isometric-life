import { test } from "node:test";
import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import {
  keys,
  apply,
  decay,
  initialNeeds,
  mood,
  effect,
} from "../src/needs.ts";
import { layout } from "../src/catalog.ts";
import { gridFor, pathTo } from "../src/navigation.ts";
test("all needs decay by elapsed time, independently of frame rate", () => {
  const a = initialNeeds(),
    b = initialNeeds();
  decay(a, 60);
  for (let i = 0; i < 3600; i++) decay(b, 1 / 60);
  for (const k of keys) {
    assert.ok(a[k] < initialNeeds()[k]);
    assert.ok(Math.abs(a[k] - b[k]) < 1e-8);
  }
  decay(a, 10000);
  assert.ok(Object.values(a).every((v) => v === 0));
});
test("effects clamp, apply costs, and preserve legacy happiness", () => {
  const s = initialNeeds();
  apply(s, { hunger: 50, bladder: -110, happiness: 8 });
  assert.equal(s.hunger, 100);
  assert.equal(s.bladder, 0);
  assert.equal(s.fun, 63);
});
test("an urgent need overrides a high average mood", () => {
  const s = initialNeeds();
  for (const k of keys) s[k] = 100;
  assert.equal(mood(s).label, "Harika");
  s.hygiene = 5;
  assert.deepEqual(mood(s), { label: "Çok kötü", lowest: "hygiene" });
});
test("all six needs can be restored from reachable furniture", () => {
  const entries = layout(
    readdirSync("items")
      .filter((f) => f.endsWith(".json"))
      .map((f) => JSON.parse(readFileSync("items/" + f))),
  );
  const grid = gridFor(entries);
  for (const key of keys) {
    const item = entries.find((o) =>
      o.data.interactions.some((a) => effect(a, key) > 0),
    );
    assert.ok(item, key);
    const { x, z, w, d } = item;
    assert.ok(
      [
        [x - 1, z],
        [x + w, z],
        [x, z - 1],
        [x, z + d],
      ].some((goal) => pathTo(grid, [0, 0], goal).length),
      key,
    );
  }
});
