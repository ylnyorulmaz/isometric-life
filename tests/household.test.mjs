import { asleep, sleepMinutesLeft } from "../src/simulation.ts";
import { test } from "node:test";
import assert from "node:assert/strict";
import { household } from "./support/household.mjs";
import { profiles } from "../src/personality.ts";
import { keys } from "../src/needs.ts";
import { tarcin } from "../src/pets.ts";
import { edgeKey } from "../src/edges.ts";
import { canCross } from "../src/structure.ts";

const wall = Array.from({ length: 16 }, (_, z) => edgeKey("v", 10, z));
const pack = Array.from({ length: 6 }, (_, i) =>
  i % 2
    ? { name: "Dog" + i, breed: "lab", coat: "honey", temper: "curious" }
    : { ...tarcin, name: "Cat" + i },
);
const frameMs = 50;

function populate(h, count) {
  while (h.people.length < count) {
    const i = h.people.length;
    h.createPerson(
      "Resident " + i,
      h.people[0].record.look,
      Object.values(profiles)[i],
    );
    assert.equal(h.people.length, i + 1);
  }
}
function checkClaims(h) {
  for (const item of h.items) {
    const owner = h.owner.get(item);
    if (owner)
      assert.ok(
        h.people.includes(owner) && owner.pending?.item === item,
        "orphaned reservation",
      );
  }
  for (const p of h.people) {
    if (p.pending)
      assert.ok(
        h.owner.get(p.pending.item) === p,
        "missing or double reservation",
      );
    if (p.pair)
      assert.ok(
        p.pair.a.pair === p.pair && p.pair.b.pair === p.pair && !p.pending,
      );
  }
}

for (const scenario of [
  { count: 2, speed: 1, seed: 42, season: "2026-01-01" },
  { count: 6, speed: 3, seed: 124, season: "2026-07-01", pets: pack },
  {
    count: 6,
    speed: 2,
    seed: 86,
    season: "2026-10-01",
    walls: wall,
    openings: [{ edge: wall[12], kind: "door" }],
  },
]) {
  test(
    "autonomy, " +
      scenario.count +
      " residents at " +
      scenario.speed +
      "x, seed " +
      scenario.seed,
    async (t) => {
      const { seed, season, count, ...settings } = scenario;
      const h = await household(seed, { ...settings, calendarStart: season });
      populate(h, count);
      assert.equal(h.pets.length, scenario.pets?.length ?? 1);
      const days = Number(process.env.SUDE_DAYS ?? 2);
      assert.ok(Number.isInteger(days) && days >= 1 && days <= 365);
      const frames = (days * 1440 * 1000) / frameMs / scenario.speed;
      const stats = h.people.map(() => ({
        completed: 0,
        min: 100,
        active: 0,
        max: 0,
        benefits: new Set(),
      }));
      const start = h.clock;
      for (let i = 0; i < frames; i++) {
        h.step(frameMs);
        checkClaims(h);
        const occupied = new Set();
        for (const [j, p] of h.people.entries()) {
          const s = stats[j],
            cell = p.record.cell;
          const key = cell[0] + h.worldState.lotW * cell[1];
          assert.ok(
            h.grid.isWalkableAt(...cell) && !occupied.has(key),
            "invalid or shared cell at frame " + i,
          );
          occupied.add(key);
          if (s.cell && s.cell !== cell) {
            const [x, z] = s.cell,
              [a, b] = cell;
            assert.ok(Math.max(Math.abs(x - a), Math.abs(z - b)) <= 1);
            const cross = (from, to) =>
              canCross(
                from,
                to,
                h.worldState.lotW,
                h.worldState.lotD,
                h.worldState.structure,
              );
            if (x === a || z === b)
              assert.ok(cross(s.cell, cell), "wall crossed");
            else
              for (const mid of [
                [x, b],
                [a, z],
              ])
                assert.ok(
                  h.grid.isWalkableAt(...mid) &&
                    cross(s.cell, mid) &&
                    cross(mid, cell),
                  "corner cut",
                );
          }
          s.cell = cell;
          if (p.recent[0] !== s.last) {
            s.completed++;
            s.last = p.recent[0];
          }
          if (asleep(p)) {
            const a = p.pending.item.data.interactions[p.pending.index];
            s.deadline ??=
              h.clock + sleepMinutesLeft(p.record.needs, a) + 8 * 60 + 4;
            assert.ok(
              h.clock <= s.deadline,
              "sleep exceeded recovery and overnight wait",
            );
            s.active = 0;
          } else {
            s.deadline = undefined;
            s.active = p.pending || p.pair || p.route.length ? s.active + 1 : 0;
          }
          s.max = Math.max(s.max, s.active);
          assert.ok(s.active * frameMs < 60000, "stalled resident " + j);
          for (const k of keys) {
            const value = p.record.needs[k];
            assert.ok(value >= 0 && value <= 100);
            if (value > s[k]) s.benefits.add(k);
            s[k] = value;
            s.min = Math.min(s.min, value);
          }
        }
      }
      assert.ok(h.clock - start >= days * 1440 - 0.001);
      t.diagnostic(
        JSON.stringify({
          frames,
          days: (h.clock - start) / 1440,
          completions: stats.map((s) => s.completed),
          min: Math.min(...stats.map((s) => s.min)),
          longestBusySeconds:
            (Math.max(...stats.map((s) => s.max)) * frameMs) / 1000,
        }),
      );
      for (const s of stats) {
        assert.ok(s.completed >= days * 6);
        assert.ok(s.min > 10, "unmet critical need");
        assert.deepEqual(
          s.benefits,
          new Set(keys),
          "some need never recovered",
        );
      }
    },
  );
}

const use = (h, id) => ({
  type: "item",
  item: h.items.find((x) => x.data.id === id),
  index: 0,
  label: id,
});
test("six fridge requests survive pause and release in order on cancel, deletion and completion", async () => {
  const h = await household();
  populate(h, 6);
  const order = [...h.people].reverse();
  const meal = use(h, "fridge");
  for (const p of order) h.enqueue(p, meal);
  h.step(50);
  assert.ok(h.owner.get(meal.item) === order[0]);
  const before = JSON.stringify(
    h.people.map((p) => [p.record, p.route, p.queue.waiting]),
  );
  h.pause(true);
  h.step(90000);
  assert.equal(
    JSON.stringify(h.people.map((p) => [p.record, p.route, p.queue.waiting])),
    before,
  );
  h.pause(false);
  h.select(order[0]);
  h.stop(true);
  h.step(50);
  assert.ok(h.owner.get(meal.item) === order[1]);
  h.select(order[1]);
  h.removeSelected();
  h.step(50);
  assert.ok(h.owner.get(meal.item) === order[2]);
  const completed = [];
  for (let i = 0; i < 600 && order.some((p) => p.queue.list.length); i++) {
    const owner = h.owner.get(meal.item);
    h.step(frameMs);
    if (owner && !h.owner.has(meal.item)) completed.push(owner.record.name);
    checkClaims(h);
  }
  assert.deepEqual(
    completed,
    Array.from(order.slice(2), (p) => p.record.name),
  );
  assert.ok(h.people.every((p) => !p.queue.list.length));
});
test("sealed room skips phone, continues meal, build cancels all claims", async () => {
  const h = await household(1, { walls: wall });
  const p = h.people[0],
    meal = use(h, "fridge");
  h.enqueue(p, use(h, "phone"), meal);
  h.step(frameMs);
  assert.ok(h.owner.get(meal.item) === p);
  assert.equal(p.queue.list.length, 1);
  h.setBuilding(true);
  h.step(60000);
  assert.ok(!h.owner.has(meal.item) && !p.queue.list.length && !p.pending);
  checkClaims(h);
});

test("a walker cannot claim another resident's next step before arrival", async () => {
  const h = await household();
  const [a, b] = h.people;
  const goal = [5, 4];
  h.enqueue(a, { type: "walk", goal: [6, 4], label: "walk" });
  h.enqueue(b, { type: "walk", goal, label: "walk" });
  h.step(frameMs);
  assert.equal(String(a.route[0]), String(goal));
  assert.ok(b.queue.waiting);
  assert.equal(b.route.length, 0);
  for (let i = 0; i < 100; i++) h.step(frameMs);
  assert.equal(String(a.record.cell), "6,4");
  assert.equal(String(b.record.cell), "5,4");
  assert.equal(b.queue.list.length, 0);
});

test("competing social requests finish before autonomy and clean up both participants", async () => {
  const h = await household();
  const [a, b] = h.people;
  h.enqueue(a, { type: "social", other: b, kind: "talk", label: "talk" });
  h.enqueue(b, { type: "social", other: a, kind: "joke", label: "joke" });
  for (let i = 0; i < 300; i++) {
    h.step(frameMs);
    checkClaims(h);
  }
  for (const p of h.people) {
    assert.equal(p.queue.list.length, 0);
    assert.equal(p.pair, undefined);
    assert.equal(p.recent[0].key, "social:joke");
    assert.equal(p.recent[1].key, "social:talk");
    assert.equal(
      h.book.events.filter((e) => e.text.endsWith("sohbet etti.")).length,
      1,
    );
    assert.equal(
      h.book.events.filter((e) => e.text.endsWith("şakalaştı.")).length,
      1,
    );
  }
});
