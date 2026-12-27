import { test } from "node:test";
import assert from "node:assert/strict";
import { ACT_BELOW, urgency } from "../src/ai.ts";
import { initialNeeds } from "../src/needs.ts";

const eat = { action: "Yemek ye", duration: 3, hunger: 45, bladder: -8 };
const call = { action: "Ara", duration: 3, social: 40, fun: 8 };
const nothing = { action: "Bak", duration: 1 };

test("an action only scores while the need it restores is urgent", () => {
  const needs = initialNeeds();
  for (const key of Object.keys(needs)) needs[key] = 100;
  assert.equal(urgency(eat, needs), 0);
  assert.equal(urgency(nothing, needs), 0);
  needs.hunger = ACT_BELOW;
  assert.equal(urgency(eat, needs), 0);
  needs.hunger = ACT_BELOW - 10;
  assert.equal(urgency(eat, needs), 45 * 10);
});

test("the most urgent need wins and costs never count as gains", () => {
  const needs = initialNeeds();
  for (const key of Object.keys(needs)) needs[key] = 100;
  needs.hunger = 30;
  needs.social = 20;
  assert.equal(urgency(call, needs), 40 * 35);
  assert.equal(urgency(eat, needs), 45 * 25);
  needs.bladder = 5;
  assert.equal(urgency(eat, needs), 45 * 25, "bladder cost is ignored");
});