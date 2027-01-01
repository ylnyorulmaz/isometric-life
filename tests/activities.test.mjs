import test from "node:test";
import assert from "node:assert/strict";
import { household } from "./support/household.mjs";
import {
  feelings,
  setRole,
  readTies,
  rememberEncounter,
} from "../src/relationships.ts";
import { pantry, finishGame } from "../src/activities.ts";
import { sanitizeRecord } from "../src/state.ts";
import { Group, Scene } from "three";
import { builders } from "../src/models.ts";
import { character } from "../src/actor.ts";
import { activityPose } from "../src/activityPose.ts";
const fresh = async () => {
  const h = await household(14, null);
  for (const p of h.people) p.record.agency = "manual";
  return h;
};
function order(h, id, index, pair = false) {
  const [p, b] = h.people;
  const item = h.items.find((x) => x.data.id === id);
  assert.ok(item, id);
  assert.ok(
    h.enqueue(p, {
      type: "item",
      item,
      index,
      guest: pair ? b : undefined,
      label: id,
    }),
  );
  return item;
}
function until(h, check = () => !h.people[0].queue.list.length) {
  for (let i = 0; i < 1250 && !check(); i++) h.step(50);
  assert.ok(check());
}
test("roles are reciprocal and independent of tension, trust and memories", () => {
  const a = sanitizeRecord({ createdAt: 1 }, 0),
    b = sanitizeRecord({ createdAt: 2 }, 1);
  for (const role of [
    "friend",
    "cousin",
    "spouse",
    "partner",
    "lover",
    "sibling",
    "roommate",
  ]) {
    setRole(a, b, role);
    assert.equal(feelings(b, a).role, role);
  }
  setRole(a, b, "mother");
  rememberEncounter(a, b, "argue", 10, "Ev");
  assert.equal(feelings(b, a).role, "child");
  assert.equal(feelings(b, a).tension, 40);
  setRole(b, a, "child");
  assert.equal(feelings(a, b).role, "mother");
  setRole(a, b, "father");
  assert.equal(feelings(sanitizeRecord(a, 0), b).role, "father");
  setRole(a, b);
  assert.equal(feelings(b, a).role, undefined);
  assert.equal(feelings(a, b).memories.length, 1);
  assert.equal(
    readTies({ "person-test": { role: "unknown" } })["person-test"].role,
    undefined,
  );
});
test("cooking, two reserved seats, interrupted dinner, resumed meal and solo BBQ", async () => {
  const h = await fresh(),
    [a, b] = h.people;
  order(h, "range", 0);
  until(h);
  assert.equal(h.meals.length, 2);
  const table = order(h, "dining", 0, true);
  until(h, () => a.pair?.event.remaining < 10);
  assert.ok(h.owner.has(table, b) && h.owner.has(table, a));
  assert.notEqual(String(a.record.cell), String(b.record.cell));
  h.stop(true);
  assert.equal(h.meals.length, 2);
  assert.ok(!a.pair && !b.pair && !h.owner.has(table));
  order(h, "dining", 0, true);
  until(h, () => a.pair?.event.remaining < 6);
  const save = h.snapshot();
  const next = await household(8, save.world, save.characters);
  assert.ok(next.people[0].pair.event.remaining <= 6);
  until(next);
  assert.equal(next.meals.length, 0);
  assert.equal(
    next.book.events.filter((e) => e.text.includes("sofrayı")).length,
    1,
  );
  order(next, "grill", 1);
  until(next);
  assert.equal(next.meals[0], "Izgara köfte");
  order(next, "dining", 1);
  until(next);
  assert.equal(next.meals.length, 1);
  order(next, "dining", 0, true);
  until(next);
  assert.equal(next.meals.length, 1);
  assert.equal(pantry(Array(20).fill("Menemen")).length, 12);
  assert.equal(pantry(["?", null]).length, 0);
});
test("chess, practice, a rematch and guitar/dance give both players a shared history", async () => {
  const h = await fresh(),
    [a, b] = h.people;
  order(h, "chess", 1);
  until(h);
  assert.equal(a.record.chessPractice, 1);
  for (const n of [1, 2]) {
    order(h, "chess", 0, true);
    until(h);
    assert.equal(
      (feelings(a.record, b.record).wins ?? 0) +
        (feelings(b.record, a.record).wins ?? 0),
      n,
    );
  }
  const guitar = order(h, "guitar", 1, true);
  until(h, () => a.pair?.event.remaining < 11);
  assert.equal(a.pair, b.pair);
  assert.ok(h.owner.has(guitar));
  until(h);
  assert.ok(!h.owner.has(guitar));
  assert.ok(h.book.events.some((e) => e.text.includes("dans etti")));
  const save = h.snapshot(),
    r = await household(17, save.world, save.characters);
  assert.equal(r.people[0].record.chessPractice, 1);
  assert.equal(
    feelings(r.people[1].record, r.people[0].record).memories.length,
    3,
  );
  assert.ok(
    finishGame(a.record, b.record, 0).includes(a.record.name + " satrancı"),
  );
});
test("the instrument leaves its stand for a performance and returns on interruption", () => {
  const model = new Group(),
    parts = builders.guitar(model),
    rig = character(new Scene());
  const item = {
    model,
    parts,
    x: 1,
    z: 0,
    w: 2,
    d: 1,
    data: { model: "guitar" },
  };
  const instrument = model.children.at(-1);
  activityPose(rig, item, "solo", 4, 12);
  assert.equal(instrument.parent, rig.body);
  parts.play(0);
  assert.equal(instrument.parent, model);
});

test("pantry capacity, pending cooks and reserved portions share one blocking rule", async () => {
  const {mealBlockReason,PANTRY_LIMIT}=await import("../src/activities.ts");
  assert.equal(PANTRY_LIMIT,12);
  assert.match(mealBlockReason("eggs",11,0,0),/Dolap dolu/);
  assert.match(mealBlockReason("grill",9,2,0),/Dolap dolu/);
  assert.equal(mealBlockReason("eggs",10,0,0),undefined);
  assert.match(mealBlockReason("dine",2,0,1),/Yemek yetmiyor/);
  assert.equal(mealBlockReason("dine",2,0,0),undefined);
  assert.equal(mealBlockReason("breakfast",0,0,0),undefined);
});
