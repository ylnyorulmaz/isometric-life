import { test } from "node:test";
import assert from "node:assert/strict";
import { household } from "./support/household.mjs";
import { initialNeeds } from "../src/needs.ts";
test("load charges the active home once even at 10x, without advancing clock or bills", async () => {
  const h = await household(
    1,
    {
      calendarStart: "2026-04-03",
      savedAt: Date.now() - 14 * 86400000,
      paused: true,
      speed: 10,
      clock: 480,
      companionSeeded: true,
      wallet: { balance: 700 },
    },
    [{ name: "Ada", createdAt: 1, needs: { ...initialNeeds(), hunger: 100 } }],
  );
  const s = h.snapshot();
  assert.equal(s.characters.length, 1);
  const value = s.characters[0].needs.hunger;
  assert.ok(value > 10 && value < 15);
  assert.equal(h.clock, 480);
  assert.equal(h.wallet.balance, 700);
  const next = await household(2, s.world, s.characters);
  assert.ok(
    Math.abs(next.snapshot().characters[0].needs.hunger - value) < 0.01,
  );
});
