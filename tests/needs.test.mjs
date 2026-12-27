import { test } from "node:test";
import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import {
  keys,
  apply,
  decay,
  initialNeeds,
  meters,
  MAX_AWAY_SECONDS,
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
  assert.ok(Object.values(a).every((v) => v < 0.05));
});
test("decay slows down in proportion to the meter", () => {
  const full = Object.fromEntries(keys.map((k) => [k, 100])),
    half = Object.fromEntries(keys.map((k) => [k, 50]));
  decay(full, 60);
  decay(half, 60);
  for (const k of keys) {
    const lost = 100 - full[k];
    assert.ok(lost > 0 && lost < meters[k].perMinute);
    assert.ok(Math.abs(50 - half[k] - lost / 2) < 1e-9);
  }
});
test("a single decay never applies more than 24 hours", () => {
  assert.equal(MAX_AWAY_SECONDS, 24 * 60 * 60);
  const day = initialNeeds(),
    month = initialNeeds();
  decay(day, MAX_AWAY_SECONDS);
  decay(month, MAX_AWAY_SECONDS * 30);
  assert.deepEqual(day, month);
  const minute = initialNeeds();
  decay(minute, 60);
  assert.ok(Math.abs(minute.hunger - 64 * Math.exp(-0.12)) < 1e-9);
  assert.ok(Math.abs(minute.energy - 82 * Math.exp(-0.07)) < 1e-9);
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
  const grid = gridFor(16, 16, entries);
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
