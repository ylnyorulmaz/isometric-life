import { test } from "node:test";
import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { Scene } from "three";
import { gingerCat } from "../src/catModel.ts";
import { inside, surround } from "../src/garden.ts";
import { gridFor } from "../src/navigation.ts";
import { FRIEND, readTrust, stray, strayCat } from "../src/strayCat.ts";
import { footprint, newParcel } from "../src/world.ts";
import { household } from "./support/household.mjs";

const catalog = readdirSync("items")
  .filter((f) => f.endsWith(".json"))
  .map((f) => JSON.parse(readFileSync("items/" + f)));
const world = newParcel("home", catalog);
surround(world, catalog);
const grid = gridFor(
  world.lotW,
  world.lotD,
  world.instances.map((i) => {
    const [w, d] = footprint(
      catalog.find((a) => a.id === i.defId),
      i.rot,
    );
    return { ...i, w, d };
  }),
);
const seeded = (seed) => () =>
  (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 2 ** 32;
const dt = 0.05;
function until(cat, done, people = [], limit = 400, check) {
  for (let t = 0; t < limit; t += dt) {
    if (done()) return t;
    cat.update(dt, grid, world, people);
    check?.();
  }
  assert.fail("timed out");
}
const onLawn = (cat) => () => cat.present && cat.pose.z < world.lotD - 0.6;

test("the street cat comes in, stays off the house and furniture, and leaves", () => {
  for (let seed = 1; seed <= 12; seed++) {
    const cat = strayCat(seeded(seed));
    assert.equal(cat.present, false);
    let visited = false;
    const check = () => {
      if (!cat.present) return;
      const { x, z } = cat.pose;
      assert.ok(x >= 0 && x <= world.lotW && z <= world.lotD + 0.43);
      if (z >= world.lotD) return;
      visited = true;
      const tile = [Math.floor(x), Math.floor(z)];
      assert.ok(!inside(world.garden, ...tile), "entered the house");
      assert.ok(grid.isWalkableAt(...tile), "walked through " + tile);
    };
    until(cat, () => cat.present, [], 400, check);
    until(cat, () => !cat.present, [], 400, check);
    assert.ok(visited);
    // Another visit follows, and pausing freezes it.
    until(cat, () => cat.present, [], 400, check);
    const before = { ...cat.pose };
    cat.update(0, grid, world, []);
    assert.deepEqual(cat.pose, before);
  }
});
test("a resident nearby scares a stranger but not a friend", () => {
  for (const [trust, flees] of [
    [0, true],
    [FRIEND, false],
  ]) {
    const cat = strayCat(seeded(5), trust);
    until(cat, onLawn(cat));
    until(cat, () => !cat.walking);
    cat.takeNote();
    const [x, z] = cat.cells[0];
    const person = {
      record: {
        cell: [
          [x + 1, z],
          [x - 1, z],
          [x, z + 1],
          [x, z - 1],
        ].find((c) => grid.isWalkableAt(...c) && !inside(world.garden, ...c)),
      },
      route: [],
    };
    cat.update(dt, grid, world, [person]);
    assert.equal(cat.takeNote() === "Sokak kedisi tıslayıp kaçtı.", flees);
    if (flees) assert.ok(until(cat, () => !cat.present, [person]) < 30);
  }
});
test("trust grows once per visit, then taps show affection", () => {
  const cat = strayCat(seeded(3));
  for (let visit = 1; visit <= FRIEND; visit++) {
    until(cat, onLawn(cat));
    cat.greet();
    assert.equal(cat.trust, visit);
    assert.equal(cat.pose.affection > 0, visit === FRIEND);
    cat.greet();
    assert.equal(cat.trust, visit);
    until(cat, () => !cat.present);
  }
  assert.deepEqual(
    [undefined, "2", NaN, -4, 2, 99].map(readTrust),
    [0, 0, 0, 0, 2, 3],
  );
});
test("a lot without a garden or with a blocked front row gets no visit", () => {
  const cat = strayCat(seeded(1));
  const full = gridFor(world.lotW, world.lotD, [
    { x: 0, z: world.lotD - 1, w: world.lotW, d: 1 },
  ]);
  for (let i = 0; i < 4000; i++) {
    cat.update(dt, full, world, []);
    cat.update(dt, grid, { ...world, garden: undefined }, []);
    assert.equal(cat.present, false);
  }
});
test("the visitor wears no collar", () => {
  const count = (collar) => {
    let n = 0;
    gingerCat(new Scene(), stray, collar).root.traverse(() => n++);
    return n;
  };
  assert.equal(count(true) - count(false), 2);
});
test("in the game it visits without joining the household, and building ends it", async () => {
  const h = await household(7, { strayTrust: 2 });
  assert.equal(h.visitor.trust, 2);
  for (let i = 0; i < 4000 && !h.visitor.present; i++) h.step(50);
  assert.ok(h.visitor.present);
  assert.equal(h.pets.length, 1);
  h.setBuilding(true);
  assert.equal(h.visitor.present, false);
});
