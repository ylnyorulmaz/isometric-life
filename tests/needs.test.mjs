import { test } from "node:test";
import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import {
  keys,
  apply,
  decay,
  initialNeeds,
  meters,
  MAX_AWAY_SECONDS,
  mood,
  effect,
} from "../src/needs.ts";
import { newParcel, footprint } from "../src/world.ts";
import { gridFor, pathTo, approachCells } from "../src/navigation.ts";
test("all needs decay by elapsed time, independently of frame rate", () => {
  const a = initialNeeds(),
    b = initialNeeds();
  decay(a, 60);
  for (let i = 0; i < 3600; i++) decay(b, 1 / 60);
  for (const k of keys) {
    assert.ok(a[k] < initialNeeds()[k]);
    assert.ok(Math.abs(a[k] - b[k]) < 1e-8);
  }
  decay(a, 10000);
  assert.ok(Object.values(a).every((v) => v < 0.05));
});
test("decay slows down in proportion to the meter", () => {
  const full = Object.fromEntries(keys.map((k) => [k, 100])),
    half = Object.fromEntries(keys.map((k) => [k, 50]));
  decay(full, 60);
  decay(half, 60);
  for (const k of keys) {
    const lost = 100 - full[k];
    assert.ok(lost > 0 && lost < meters[k].perMinute);
    assert.ok(Math.abs(50 - half[k] - lost / 2) < 1e-9);
  }
});
test("one simulated hour uses the base exponential rates", () => {
  assert.equal(MAX_AWAY_SECONDS, 24 * 60 * 60);
  const minute = initialNeeds();
  decay(minute, 60);
  assert.ok(Math.abs(minute.hunger - 64 * Math.exp(-0.12)) < 1e-9);
  assert.ok(Math.abs(minute.energy - 82 * Math.exp(-0.07)) < 1e-9);
});
test("effects clamp, apply costs, and preserve legacy happiness", () => {
  const s = initialNeeds();
  apply(s, { hunger: 50, bladder: -110, happiness: 8 });
  assert.equal(s.hunger, 100);
  assert.equal(s.bladder, 0);
  assert.equal(s.fun, 63);
});
test("an urgent need overrides a high average mood", () => {
  const s = initialNeeds();
  for (const k of keys) s[k] = 100;
  assert.equal(mood(s).label, "Harika");
  s.hygiene = 5;
  assert.deepEqual(mood(s), { label: "Çok kötü", lowest: "hygiene" });
});
test("all six needs can be restored from reachable furniture in each furnished starter house", () => {
  const catalog = readdirSync("items")
    .filter(f=>f.endsWith(".json"))
    .map(f=>JSON.parse(readFileSync("items/"+f)));
  // A build catalog is not a room: packing every optional object into the
  // old 16×16 layout increasingly obscures routes that no player starts with.
  for(const [preset,spawn] of [["home",[0,0]],["rooms",[10,7]]]){
    const world=newParcel(preset,catalog);
    const entries=world.instances.map(inst=>{
      const data=catalog.find(d=>d.id===inst.defId);
      const [w,d]=footprint(data,inst.rot);
      return {...inst,w,d,data};
    });
    const grid=gridFor(world.lotW,world.lotD,entries.filter(i=>!i.data.wall));
    for(const key of keys){
      const reachable=entries.some(item=>
        item.data.interactions.some(a=>effect(a,key)>0)&&
        approachCells(item,spawn,world).some(goal=>grid.isWalkableAt(...goal)&&pathTo(grid,spawn,goal,world).length>0)
      );
      assert.ok(reachable,preset+" "+key);
    }
  }
});
test("a missed meal reduces patience, full and hungry curves compose exactly", async () => {
  const { socialGains } = await import("../src/social.ts");
  const a = initialNeeds(),
    b = initialNeeds();
  a.hunger = b.hunger = 100;
  decay(a, 1440);
  for (let i = 0; i < 1440; i++) decay(b, 1);
  assert.ok(Math.abs(a.hunger - b.hunger) < 1e-8);
  assert.ok(a.hunger > 10 && a.hunger < 15);
  const person = (hunger) => ({
    needs: { hunger },
    personality: { bond: "talk" },
  });
  assert.ok(
    socialGains("joke", person(25)).fun < socialGains("joke", person(70)).fun,
  );
  assert.ok(
    socialGains("argue", person(25)).fun < socialGains("argue", person(70)).fun,
  );
});

test("offline hours follow the real elapsed time and stop at 24 hours", async () => {
  const { applyAbsence } = await import("../src/simulation.ts");
  const now = 2e12;
  const after = (h) => {
    const needs = initialNeeds();
    needs.hunger = 100;
    const elapsed = applyAbsence(
      [{ needs }],
      now - h * 3600000,
      now,
      "2026-04-03",
      480,
    );
    assert.equal(elapsed, Math.min(24, Math.max(0, h)) * 3600);
    return needs;
  };
  const two = after(2),
    twelve = after(12),
    day = after(24);
  assert.ok(Math.abs(two.hunger - 100 * Math.exp(-0.24)) < 1e-8);
  for (const k of keys)
    assert.ok(two[k] > twelve[k] && twelve[k] > day[k] && day[k] > 0);
  for (const h of [25, 48, 24 * 14]) assert.deepEqual(after(h), day);
  assert.deepEqual(after(-1), after(0));
});
