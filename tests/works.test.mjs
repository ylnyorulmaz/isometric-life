import { test } from "node:test";
import assert from "node:assert/strict";
import {
  createWork,
  readWorks,
  price,
  gift,
  recall,
  sellWork,
  limit,
} from "../src/works.ts";
import { readCareer, readWallet } from "../src/economy.ts";
import { household } from "./support/household.mjs";

const author = () => ({
  name: "Deniz",
  personKey: "person-a",
  career: readCareer(),
});
test("quality and price freeze at creation, corrupt and duplicate entries cannot fill the collection", () => {
  const p = author(),
    w = createWork(p, "paint", 1);
  p.career.xp.art = 16;
  const later = createWork(p, "paint", 2);
  assert.notEqual(later.id, w.id);
  assert.ok(price(later) > price(w));
  const restored = readWorks([
    null,
    {},
    w,
    w,
    { ...later, quality: 900 },
    later,
  ]);
  assert.equal(restored.length, 2);
  assert.equal(restored[0].quality, 1);
  assert.equal(price(restored[1]), price(later));
  for (let i = 2; i < limit; i++) createWork(p, "write", i);
  assert.equal(createWork(p, "paint", 10), undefined);
  assert.ok(p.works.includes(w));
});
test("gift changes ownership once, tension colors memories, sale cannot be repeated", () => {
  const a = author(),
    b = { name: "Ece", personKey: "person-b" },
    w = createWork(a, "paint", 1);
  assert.ok(!gift(a, a, w));
  assert.ok(gift(a, b, w));
  assert.ok(!gift(a, b, w));
  assert.equal(b.emotion.trigger, "keepsake");
  b.ties = { "person-a": { tension: 35 } };
  assert.match(recall(b, w), /özledi/);
  assert.equal(b.emotion.trigger, "longing");
  const wallet = readWallet(undefined, [], true);
  assert.equal(sellWork(b, w, wallet, 3), false);
  wallet.sandbox = false;
  assert.ok(!sellWork(a, w, wallet, 3));
  assert.ok(sellWork(b, w, wallet, 3));
  assert.ok(!sellWork(b, w, wallet, 3));
  assert.equal(wallet.balance, 1000 + price(w));
  assert.equal(wallet.ledger.length, 1);
});
function until(h, condition) {
  for (let i = 0; i < 1300 && !condition(); i++) h.step(50);
  assert.ok(condition(), condition.toString());
}
for (const kind of ["paint", "write"])
  test(
    kind + " produces exactly one work after resuming and none on cancellation",
    async () => {
      const defId = kind === "paint" ? "easel" : "shelf";
      let h = await household(
        9,
        {
          companionSeeded: true,
          instances: [{ uid: defId, defId, x: 3, z: 3, rot: 0 }],
        },
        [{ name: "Deniz", createdAt: 1, agency: "manual" }],
      );
      const p = h.people[0];
      const item = h.items.find((i) =>
        i.data.interactions.some((a) => a.animation === kind),
      );
      const order = () =>
        h.enqueue(p, {
          type: "item",
          item,
          index: item.data.interactions.findIndex((a) => a.animation === kind),
          label: kind,
        });
      order();
      until(h, () => p.pending?.elapsed > 0);
      h.stop(true);
      assert.equal(p.record.works.length, 0);
      order();
      until(h, () => p.pending?.elapsed > 0);
      let s = h.snapshot();
      h = await household(10, s.world, s.characters);
      until(h, () => h.people[0].record.works.length);
      const work = h.people[0].record.works[0];
      assert.equal(work.kind, kind);
      if (kind === "write") assert.ok(work.text);
      s = h.snapshot();
      h = await household(11, s.world, s.characters);
      for (let i = 0; i < 300; i++) h.step(50);
      assert.equal(h.people[0].record.works.length, 1);
      assert.equal(h.people[0].record.works[0].id, work.id);
    },
  );
test("market demand is shared across sellers, persists and resets the next day", () => {
  const a = author(),
    b = { ...author(), personKey: "person-b", name: "Ada" };
  const first = createWork(a, "paint", 1),
    second = createWork(a, "write", 1),
    third = createWork(a, "paint", 1);
  let w = readWallet(undefined, []);
  assert.ok(sellWork(a, first, w, 1));
  assert.ok(gift(a, b, second));
  w = readWallet(w, []);
  assert.ok(sellWork(b, second, w, 1));
  assert.equal(w.balance, 1000 + price(first) + Math.floor(price(second) / 2));
  w = readWallet(w, []);
  for (let i = 0; i < 2; i++) {
    const extra = createWork(a, "paint", 1);
    assert.ok(sellWork(a, extra, w, 1));
    assert.equal(w.ledger.at(-1).amount, Math.floor(price(extra) / 4));
    w = readWallet(w, []);
  }
  assert.ok(!sellWork(a, third, w, 1));
  assert.ok(a.works.includes(third));
  assert.ok(sellWork(a, third, w, 2));
  assert.equal(w.ledger.at(-1).amount, price(third));
});
test("missing a giver after a sale changes social choices", async () => {
  const { socialWeight } = await import("../src/emotions.ts");
  const a = author(),
    b = { ...author(), personKey: "person-b", name: "Ada" };
  const w = createWork(a, "paint", 0);
  gift(a, b, w);
  assert.ok(socialWeight(b, a) > 1);
  sellWork(b, w, readWallet(undefined, []), 0);
  assert.ok(socialWeight(b, a) < 1);
});

test("48 days of paired creative shifts fit the market without unsold stock", () => {
  const painter = author(), editor = { ...author(), name: "Ece", personKey: "person-b" };
  let wallet = readWallet(undefined, []);
  for (let day = 0; day < 48; day++) {
    for (const person of [painter, editor]) {
      for (let i = 0; i < 2; i++) {
        const work = createWork(person, person === painter ? "paint" : "write", day);
        assert.ok(sellWork(person, work, wallet, day));
      }
      wallet = readWallet(wallet, []);
      assert.equal(person.works.length, 0);
    }
    assert.equal(wallet.market.sold, 4);
  }
});
