import test from "node:test";
import assert from "node:assert/strict";
import {
  readHabits,
  learn,
  due,
  strength,
  itemActivity,
  petActivity,
} from "../src/habits.ts";
import { sanitizeRecord } from "../src/state.ts";
import { household } from "./support/household.mjs";

const morning = (day) => day * 1440 + 480;
const reading = { key: "book", label: "Kitap oku" };
function healthy(p) {
  for (const key in p.needs) p.needs[key] = 100;
  return p;
}
function train(p, activity) {
  for (let day = 0; day < 3; day++) learn(p, 1, morning(day), activity);
}
test("distinct days, time windows and homes isolate each routine", () => {
  const p = healthy(sanitizeRecord({}, 0));
  for (let i = 0; i < 10; i++)
    assert.equal(learn(p, 1, 480 + i, reading), undefined);
  learn(p, 1, 1080, reading);
  learn(p, 2, 480, reading);
  assert.equal(p.habits.length, 3);
  learn(p, 1, morning(1), reading);
  assert.equal(learn(p, 1, morning(2), reading).count, 3);
  assert.equal(due(p, 1, morning(2)).length, 0);
  const next = morning(3);
  assert.equal(due(p, 1, next).length, 1);
  for (const offset of [240, 600, 840])
    assert.equal(due(p, 1, next + offset).length, 0);
  assert.equal(due(p, 2, next).length, 0);
  p.needs.hunger = 10;
  assert.equal(due(p, 1, next).length, 0);
  assert.equal(strength(p.habits[0], morning(4)), 2);
  assert.equal(strength(p.habits[0], morning(6)), 0);
});
test("corrupt, duplicate and excess observations are bounded", () => {
  const p = {};
  train(p, reading);
  const [h] = p.habits;
  assert.deepEqual(
    readHabits([
      null,
      h,
      h,
      { ...h, day: -1 },
      { ...h, period: 3 },
      { ...h, count: 4 },
    ]),
    [h],
  );
  for (let i = 0; i < 50; i++)
    learn(p, 1, morning(2), { key: String(i), label: "x" });
  assert.equal(p.habits.length, 18);
  assert.ok(p.habits.includes(h));
  assert.equal(readHabits(null).length, 0);
});
function until(h, done, max = 900) {
  for (let n = 0; n < max && !done(); n++) h.step(100);
  assert.ok(done());
}
const order = (item) => ({ type: "item", item, index: 0, label: "Oku" });
const shelf = (h) => h.items.find((x) => x.uid === "shelf");
async function tomorrow(h, day) {
  const { world, characters } = h.snapshot();
  characters.forEach(healthy);
  return household(3, { ...world, clock: morning(day) }, characters);
}
test("three mornings of reading are journaled once and the same shelf is chosen on day four", async () => {
  let h = await household();
  for (let i = 0; i < 3; i++) {
    if (i) h = await tomorrow(h, i);
    const p = h.people[0];
    h.enqueue(p, order(shelf(h)));
    until(h, () => !p.queue.list.length);
    assert.equal(p.record.habits[0].count, i + 1);
  }
  assert.equal(
    h.book.events.filter((e) => e.text.includes("yeni bir alışkanlık")).length,
    1,
  );
  h = await tomorrow(h, 3);
  const p = h.people[0];
  until(h, () => p.pending?.item === shelf(h));
  assert.equal(p.queue.list.length, 0);
  until(h, () => !p.pending);
  assert.equal(p.record.habits[0].day, 3);
  assert.equal(due(p.record, 1, h.clock).length, 0);
});
test("manual commands and reservations take precedence, cancellation does not teach", async () => {
  const h = await household(),
    [p, b] = h.people;
  h.enqueue(p, order(shelf(h)));
  h.step(50);
  h.stop(true);
  assert.ok(!p.record.habits?.length);
  const a = itemActivity(shelf(h), 0);
  assert.notEqual(itemActivity({ ...shelf(h), uid: "other" }, 0).key, a.key);
  train(p.record, a);
  const next = await tomorrow(h, 3),
    x = next.people[0];
  next.owner.set(shelf(next), next.people[1]);
  for (let i = 0; i < 200; i++) next.step(100);
  assert.notEqual(x.pending?.item, shelf(next));
  next.owner.delete(shelf(next));
  const plant = next.items.find((i) => i.uid === "plant");
  next.enqueue(x, order(plant));
  next.step(50);
  assert.equal(x.pending.item, plant);
});
test("pet play remembers the individual after reload and remains uninterrupted by idle AI", async () => {
  const h = await household(),
    p = h.people[0],
    pet = h.pets[0].data;
  const game = petActivity(pet, "play2");
  assert.notEqual(
    game.key,
    petActivity({ ...pet, petKey: "pet-new" }, "play").key,
  );
  train(p.record, game);
  const next = await tomorrow(h, 3),
    x = next.people[0];
  until(next, () => !!x.care);
  assert.equal(x.care.kind, "play");
  assert.equal(x.care.pet.data.petKey, pet.petKey);
  until(next, () => !x.care);
  assert.equal(x.record.habits[0].day, 3);
  assert.equal(x.record.emotion.trigger, "play");
});
test("sitting only teaches leisure if it restores energy or has a social or fun benefit", async () => {
  const h = await household();
  const action = (id, index = 0) =>
    itemActivity(
      h.items.find((i) => i.data.id === id),
      index,
    );
  for (const id of ["toilet", "sink", "fridge"])
    assert.equal(action(id), undefined);
  assert.equal(action("sofa", 1), undefined);
  for (const id of ["sofa", "stool", "gardenbench"]) assert.ok(action(id));
});
