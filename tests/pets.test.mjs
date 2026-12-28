import { test } from "node:test";
import assert from "node:assert/strict";
import { readPets, tarcin, MAX_PETS, colorsFor } from "../src/pets.ts";
import { houseCat } from "../src/cat.ts";
import { gridFor } from "../src/navigation.ts";
import { structureForLot } from "../src/structure.ts";

const ctx = { lotW: 16, lotD: 16, structure: structureForLot(16, 16) };
const grid = gridFor(16, 16, []);
const dog = { breed: "corgi", name: "Kömür", coat: "black", temper: "calm" };
function spawn(data, r = 0.1, reserved = []) {
  const p = houseCat(() => r, undefined, data);
  p.reset([6, 6], grid, ctx, [], [], reserved);
  return p;
}
test("legacy cat keeps location and attachment when another animal joins", () => {
  const catMemory = {
    uid: "old",
    kind: "sofa",
    spot: [7, 6],
    anchor: [7, 5],
    naps: 3,
    absence: 0,
  };
  const [cat] = readPets({ catCell: [7, 5], catMemory });
  const pets = readPets(JSON.parse(JSON.stringify({ pets: [cat, dog] })));
  assert.deepEqual(pets[0], { ...tarcin, cell: [7, 5], memory: catMemory });
  assert.equal(pets[1].memory, undefined);
  assert.equal(pets[1].name, "Kömür");
  assert.equal(pets[1].temper, "calm");
});
test("species palettes and household limit apply on restore", () => {
  assert.equal(readPets({ pets: Array(30).fill(dog) }).length, MAX_PETS);
  assert.deepEqual(
    readPets({
      pets: [
        null,
        { ...dog, coat: "ginger" },
        { ...dog, breed: "constructor" },
      ],
    }),
    readPets(),
  );
  for (const breed of ["corgi", "lab", "dachshund", "cat"])
    for (const coat of colorsFor(breed))
      assert.equal(
        readPets({ pets: [{ ...dog, breed, coat }] })[0].name,
        dog.name,
      );
});
test("only ginger cats dash or spin, pausing freezes the timer", () => {
  for (const [data, r, event] of [
    [tarcin, 0.1, /görünmez/],
    [tarcin, 0.7, /kuyruğuna/],
    [{ ...tarcin, coat: "grey" }, 0.7, null],
    [dog, 0.1, null],
  ]) {
    const p = spawn(data, r);
    for (let i = 0; i < 1200; i++) p.update(0, grid, ctx, []);
    assert.equal(p.takeNote(), "");
    let note = "";
    for (let i = 0; i < 1200 && !note; i++) {
      p.update(0.1, grid, ctx, []);
      note = p.takeNote();
    }
    if (!event) {
      assert.equal(note, "");
      continue;
    }
    assert.match(note, event);
    assert.equal(!!p.pose.spin, r > 0.5);
    assert.ok(p.pose.bounce > 0);
    p.pet();
    assert.equal(p.pose.spin, 0);
    assert.equal(p.pose.bounce, 0);
  }
});
test("temperament changes movement and pets reserve separate destinations", () => {
  const slow = spawn(dog),
    fast = spawn({ ...dog, temper: "playful" });
  for (const p of [slow, fast]) p.update(5, grid, ctx, []);
  assert.equal(slow.pose.stride, fast.pose.stride);
  for (const p of [slow, fast]) p.update(0.1, grid, ctx, []);
  assert.ok(fast.pose.stride > slow.pose.stride);
  const a = spawn(tarcin),
    b = spawn(dog, 0.1, [a.cell]);
  for (let i = 0; i < 1600; i++) {
    for (const [p, q] of [
      [a, b],
      [b, a],
    ])
      p.update(0.1, grid, ctx, [], (c) =>
        [q.cell, q.next].some((t) => t && String(t) === String(c)),
      );
    for (const c of [a.cell, a.next].filter(Boolean))
      for (const d of [b.cell, b.next].filter(Boolean))
        assert.notDeepEqual(c, d);
  }
});
