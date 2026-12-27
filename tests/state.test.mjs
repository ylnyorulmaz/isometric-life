import { test } from "node:test";
import assert from "node:assert/strict";
import {
  awaySeconds,
  freeCell,
  isCell,
  MAX_NAME,
  restoreLayout,
  sanitizeName,
  sanitizeNeeds,
  sanitizeRecord,
} from "../src/state.ts";
import {
  initialNeeds,
  keys,
  MAX_AWAY_SECONDS,
} from "../src/needs.ts";
import { defaultLook } from "../src/look.ts";

test("time away counts only up to 24 hours", () => {
  const now = 1_700_000_000_000,
    hour = 3600 * 1000;
  assert.equal(awaySeconds(now - 60_000, now), 60);
  assert.equal(awaySeconds(now - 2 * hour, now), 7200);
  assert.equal(awaySeconds(now - 20 * hour, now), 20 * 3600);
  assert.equal(awaySeconds(now - 24 * hour, now), MAX_AWAY_SECONDS);
  assert.equal(awaySeconds(now - 48 * hour, now), MAX_AWAY_SECONDS);
  assert.equal(awaySeconds(now - 90 * 24 * hour, now), MAX_AWAY_SECONDS);
  assert.equal(awaySeconds(now + hour, now), 0);
  assert.equal(awaySeconds(undefined, now), 0);
  assert.equal(awaySeconds("dün", now), 0);
});
test("needs from a save are clamped and missing meters reset", () => {
  const needs = sanitizeNeeds({ hunger: 140, energy: -20, hygiene: "x" });
  assert.equal(needs.hunger, 100);
  assert.equal(needs.energy, 0);
  assert.equal(needs.hygiene, initialNeeds().hygiene);
  assert.deepEqual(sanitizeNeeds(null), initialNeeds());
});

test("names collapse whitespace, respect the limit and fall back when empty", () => {
  assert.equal(sanitizeName("  Ayşe   Yılmaz ", "Sakin 1"), "Ayşe Yılmaz");
  assert.equal(sanitizeName("   ", "Sakin 1"), "Sakin 1");
  assert.equal(sanitizeName(42, "Sakin 1"), "Sakin 1");
  assert.equal(sanitizeName("ç".repeat(40), "Sakin 1").length, MAX_NAME);
});

test("a damaged character record still yields a usable character", () => {
  const record = sanitizeRecord({ id: 7, name: "", look: 3, cell: [99, -1] }, 1);
  assert.equal(record.id, 7);
  assert.equal(record.name, "Sakin 2");
  assert.deepEqual(record.look, defaultLook);
  assert.deepEqual(record.cell, [0, 0]);
  assert.deepEqual(record.needs, initialNeeds());
  assert.equal(sanitizeRecord(undefined, 0).id, undefined);
  assert.ok(isCell([3, 4]) && !isCell([3]) && !isCell([3.5, 4]));
});

test("a saved layout is applied only when every item still fits", () => {
  const make = () => [
    { x: 1, z: 1, w: 2, d: 2, data: { id: "a" } },
    { x: 5, z: 5, w: 1, d: 1, data: { id: "b" } },
  ];
  const items = make();
  assert.equal(restoreLayout(items, { a: [3, 3], b: [8, 8] }), true);
  assert.deepEqual(
    items.map((item) => [item.x, item.z]),
    [
      [3, 3],
      [8, 8],
    ],
  );
  for (const broken of [
    { a: [3, 3], b: [3, 3] },
    { a: [0, 0], b: [8, 8] },
    { a: [15, 3], b: [8, 8] },
    { a: [3, 3] },
    { a: [3, 3], b: "8,8" },
    null,
  ]) {
    const untouched = make();
    assert.equal(restoreLayout(untouched, broken), false);
    assert.deepEqual(
      untouched.map((item) => [item.x, item.z]),
      [
        [1, 1],
        [5, 5],
      ],
    );
  }
});

test("the spawn cell is walkable, unused and nearest to the room centre", () => {
  const walkable = (x, z) => !(x === 7 && z === 7) && !(x === 8 && z === 8);
  assert.deepEqual(freeCell(walkable, [[7, 8]]), [8, 7]);
  assert.deepEqual(freeCell(() => false), undefined);
  assert.ok(keys.length > 0);
});