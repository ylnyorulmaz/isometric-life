import { test } from "node:test";
import assert from "node:assert/strict";
import { decide, remember } from "../src/ai.ts";
import { balanced } from "../src/personality.ts";
import { initialNeeds } from "../src/needs.ts";
import { socialGains } from "../src/social.ts";

const ctx = (needs = {}) => ({
  needs: { ...initialNeeds(), ...needs },
  personality: balanced(),
  night: false,
  history: [],
  now: 100000,
});
const option = (key, effects, steps = 0) => ({
  target: key,
  key,
  action: { action: key, duration: 3, ...effects },
  route: () => Array.from({ length: steps + 1 }, (_, x) => [x, 0]),
});
const food = option("meal", { hunger: 45, bladder: -8 }, 10);
const book = option("book", { animation: "read", fun: 35 });
const call = option("call", { animation: "call", social: 40, fun: 8 });
const pick = (c, ...items) => decide(c, items)?.target;

test("reachable critical needs beat hobbies even when repeated, unreachable ones don't block fallback", () => {
  const c = ctx({ hunger: 23, fun: 1 });
  c.personality.leisure = "books";
  remember(c.history, "meal", c.now);
  assert.equal(pick(c, book, food), "meal");
  assert.equal(pick(c, book, { ...food, route: () => [] }), "book");
  assert.equal(pick(c, { ...food, route: () => undefined }), undefined);
});
test("social choices compete with food and account for the other resident", () => {
  const c = ctx({ social: 45, hunger: 26 });
  const talk = option("talk", socialGains("talk", c));
  talk.partnerBenefit = 290;
  assert.equal(pick(c, talk, food, call), "meal");
  c.needs.hunger = 90;
  assert.equal(pick(c, call, talk), "talk");
  assert.equal(
    pick(c, talk, { ...talk, target: "lonely", partnerBenefit: 600 }),
    "lonely",
  );
});
test("travel detours and time affect identical rewards, no path search for dominated options", () => {
  const far = option("far", { fun: 35 }, 15);
  const slow = option("slow", { fun: 35, duration: 10 });
  assert.equal(pick(ctx({ fun: 20 }), far, book), "book");
  assert.equal(
    pick(ctx({ fun: 20 }), book, { ...slow, route: () => assert.fail() }),
    "book",
  );
  assert.equal(pick(ctx({ fun: 20 }), slow, far), "far");
});
test("a resident remembers three completions and the variety penalty expires", () => {
  const c = ctx({ fun: 40, social: 90 }),
    magazine = option("magazine", { fun: 24 });
  for (const key of ["old", "call", "meal", "book"])
    remember(c.history, key, c.now);
  assert.equal(c.history.length, 3);
  assert.equal(pick(c, book, magazine), "magazine");
  c.now += 60000;
  assert.equal(pick(c, book, magazine), "book");
});
test("a preferred hobby can start while content but respects cooldown and night", () => {
  const c = ctx({ fun: 70, social: 75 });
  assert.equal(pick(c, book), undefined);
  c.personality.leisure = "books";
  assert.equal(pick(c, book), undefined);
  c.now = 180_000;
  assert.equal(pick(c, book), "book");
  assert.equal(pick({ ...c, night: true }, book), undefined);
  remember(c.history, "meal", c.now);
  assert.equal(pick(c, book), undefined);
});
test("side effects matter when another meter is low, sleep wins at night", () => {
  const c = ctx({ bladder: 30, hunger: 40 });
  const snack = option("snack", { hunger: 34 }, 10);
  assert.equal(pick(c, food, snack), "snack");
  c.needs.bladder = 95;
  assert.equal(pick(c, food, snack), "meal");
  const nap = option("sleep", { animation: "sleep", duration: 9, energy: 65 });
  const sit = option("sit", { animation: "sit", energy: 60 });
  c.needs.energy = 40;
  assert.equal(pick(c, nap, sit), "sit");
  assert.equal(pick({ ...c, night: true }, nap, sit), "sleep");
});
