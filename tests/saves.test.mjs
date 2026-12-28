import { test } from "node:test";
import assert from "node:assert/strict";
import { NewerSaveError, SAVE_VERSION, upgradeSave } from "../src/saves.ts";
import { sanitizeRecord } from "../src/state.ts";

const old = () => ({
  world: { key: "world", clock: 1234, instances: [], companionSeeded: true },
  characters: [{ id: 3, name: "Sude", needs: { energy: 41 }, cell: [2, 2] }],
});
test("saves made before versioning keep their household", () => {
  const save = upgradeSave(old());
  assert.equal(save.world.clock, 1234);
  assert.equal(sanitizeRecord(save.characters[0], 0).name, "Sude");
  assert.equal(sanitizeRecord(save.characters[0], 0).needs.energy, 41);
});
test("empty, current and damaged versions load", () => {
  assert.deepEqual(upgradeSave({ characters: [] }), { characters: [] });
  for (const version of [SAVE_VERSION, 0, -1, "2", NaN, null]) {
    const save = old();
    save.world.version = version;
    assert.equal(upgradeSave(save).characters.length, 1);
  }
});
test("a save from a newer game is refused instead of overwritten", () => {
  const save = old();
  save.world.version = SAVE_VERSION + 1;
  assert.throws(() => upgradeSave(save), NewerSaveError);
});
