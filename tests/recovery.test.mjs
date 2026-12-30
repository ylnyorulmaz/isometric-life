import "fake-indexeddb/auto";
import Dexie from "dexie";
import test from "node:test";
import assert from "node:assert/strict";
import { DexieStore } from "../src/store.ts";
import { decodeArchive, encodeArchive } from "../src/archive.ts";
import { SAVE_VERSION, NewerSaveError } from "../src/saves.ts";
import { readNeighborhood } from "../src/neighborhoodState.ts";

const world = { key: "world", clock: 480, savedAt: 1, version: 1 };
const residents = [{ id: 1, name: "Deniz", createdAt: 10 }];
const home = { world, characters: residents };
const map = readNeighborhood();
map.plots[0] = { name: "Ada", ...home };
const archive = { ...home, neighborhood: map };
test("portable backup upgrades all plots and rejects damaged records", () => {
  const copy = decodeArchive(encodeArchive(archive));
  assert.equal(copy.world.version, SAVE_VERSION);
  assert.equal(copy.neighborhood.plots[0].world.version, SAVE_VERSION);
  assert.deepEqual(copy.world.journal.pages, {});
  assert.equal(world.version, 1);
  for (const invalid of [
    {},
    { ...home, characters: [...residents, ...residents] },
    { ...home, world: { ...world, key: "neighborhood" } },
    { ...home, neighborhood: { ...map, active: 6 } },
  ])
    assert.throws(() => decodeArchive(encodeArchive(invalid)));
  const newer = structuredClone(copy);
  newer.neighborhood.plots[0].world.version++;
  assert.throws(() => decodeArchive(encodeArchive(newer)), NewerSaveError);
  assert.throws(() => decodeArchive('{"__proto__":{}}'));
});

test("upgrade v1 database, stale writes, atomic rollback, rotation and reset", async () => {
  const db = new Dexie("avlu");
  db.version(1).stores({ characters: "++id, createdAt", world: "key" });
  await db.open();
  await db.world.put(world);
  await db.characters.bulkAdd(residents);
  await db.world.put(map);
  db.close();
  const a = new DexieStore(),
    b = new DexieStore();
  await a.open();
  await b.open();
  assert.deepEqual(await a.load(), home);
  await b.load();
  const saved = { ...world, clock: 555 };
  await a.save(saved, residents);
  for (const op of [
    () => b.save(world, residents),
    () => b.clear(),
    () => b.restore(home),
    () => b.saveNeighborhood(map),
    () => b.travel(map, home),
  ])
    await assert.rejects(op, /başka bir sekmede/);
  assert.equal((await a.load()).world.clock, 555);
  const first = (await a.backups())[0];
  assert.deepEqual(first.data, archive);
  await a.restore(first.data);
  assert.equal((await a.load()).world.clock, 480);
  const rollback = (await a.backups()).find((x) => x.key === "rollback");
  assert.equal(rollback.data.world.clock, 555);
  await a.restore(rollback.data);
  assert.equal((await a.load()).world.clock, 555);
  const before = await a.backups();
  await assert.rejects(
    a.restore({ ...home, characters: [{ ...residents[0], bad: () => {} }] }),
  );
  // Fail after the rollback point was written and both live tables cleared.
  const add = IDBObjectStore.prototype.add;
  try {
    IDBObjectStore.prototype.add = function (...args) {
      if (this.name === "characters")
        throw new DOMException("full", "QuotaExceededError");
      return add.apply(this, args);
    };
    await assert.rejects(a.restore(home));
  } finally {
    IDBObjectStore.prototype.add = add;
  }
  assert.deepEqual(await a.backups(), before);
  assert.equal((await a.load()).world.clock, 555);
  assert.equal((await a.neighborhood()).active, map.active);
  for (let i = 0; i < 6; i++) await a.travel(map, structuredClone(home));
  assert.equal((await a.backups()).length, 4);
  await b.load();
  await a.clear();
  await assert.rejects(b.save(world, residents));
  assert.deepEqual(await a.backups(), []);
  assert.equal((await a.load()).world, undefined);
  assert.equal(await a.neighborhood(), undefined);
  await b.load();
  const writes = await Promise.allSettled([
    a.save(world, residents),
    b.save(saved, residents),
  ]);
  assert.equal(writes.filter((x) => x.status === "fulfilled").length, 1);
  await a.load();
  a.freeze();
  await assert.rejects(a.clear());
});
