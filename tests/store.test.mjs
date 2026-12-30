import { test } from "node:test";
import assert from "node:assert/strict";
import { MemoryStore } from "../src/store.ts";
import { defaultLook } from "../src/look.ts";
import { initialNeeds } from "../src/needs.ts";

test("the store keeps records, assigns ids and drops removed characters", async () => {
  const store = new MemoryStore();
  assert.deepEqual(await store.load(), { world: undefined, characters: [] });
  const a = {
    name: "A",
    look: defaultLook,
    needs: initialNeeds(),
    cell: [0, 0],
    createdAt: 1,
  };
  const b = { ...a, name: "B", cell: [1, 0], createdAt: 2 };
  const world = {
    key: "world",
    layout: { sofa: [5, 4] },
    camera: { zoom: 1, quarter: 0, ox: 0, oy: 0 },
    selected: 0,
    savedAt: 5,
  };
  await store.save(world, [a, b]);
  assert.deepEqual([a.id, b.id], [1, 2]);
  b.needs.hunger = 10;
  await store.save(world, [b]);
  const loaded = await store.load();
  assert.deepEqual(
    loaded.characters.map((record) => [record.name, record.needs.hunger]),
    [["B", 10]],
  );
  assert.deepEqual(loaded.world, world);
  await store.clear();
  assert.deepEqual(await store.load(), { world: undefined, characters: [] });
});
test("saving and loading isolate nested state and reserve imported ids", async () => {
  const store = new MemoryStore();
  const a = { id: 1, needs: initialNeeds() },
    b = { needs: initialNeeds() };
  const original = a.needs.fun;
  const world = { key: "world", journal: { pages: { 0: "İlk gün" } } };
  await store.save(world, [a, b]);
  a.needs.fun = 0;
  world.journal.pages[0] = "Değişti";
  const snapshot = await store.load();
  assert.equal(snapshot.characters[0].needs.fun, original);
  assert.equal(snapshot.world.journal.pages[0], "İlk gün");
  snapshot.characters[0].needs.fun = 1;
  assert.equal((await store.load()).characters[0].needs.fun, original);
  assert.notEqual(a.id, b.id);
});
