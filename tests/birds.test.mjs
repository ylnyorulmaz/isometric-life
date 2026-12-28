import test from "node:test";
import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import * as THREE from "three";
import { createFlock, MAX_VISITORS } from "../src/flock.ts";
import { landingSpots, wayOut } from "../src/birds.ts";
import { surround, inside } from "../src/garden.ts";
import { loadItems } from "../src/items.ts";
import { newParcel } from "../src/world.ts";
import { worldScene } from "../src/worldscene.ts";

const catalog = readdirSync("items")
  .filter((f) => f.endsWith(".json"))
  .map((f) => JSON.parse(readFileSync("items/" + f)));
function seeded(seed) {
  return () =>
    (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 2 ** 32;
}
const spots = ["ground", "item", "wall"].map((kind, i) => ({
  kind,
  x: 3 + i * 8,
  y: [0, 3.7, 2.24][i],
  z: 2 + i,
  holds: () => true,
}));
const EDGE = 40;
function sky(perches = spots) {
  return {
    size: () => ({ w: 24, d: 24 }),
    perches: () => perches,
    exit: (a) => ({
      x: 12 + Math.cos(a) * (EDGE + 1),
      y: 7,
      z: 12 + Math.sin(a) * (EDGE + 1),
    }),
    hidden: (p) => Math.hypot(p.x - 12, p.z - 12) > EDGE,
  };
}
function run(flock, seconds, look = () => {}, night = false) {
  for (let t = 0; t < seconds; t += 0.05) {
    flock.update(0.05, night);
    look(t);
  }
}

test("birds land everywhere, disappear out of sight and others take over", () => {
  for (let seed = 1; seed <= 5; seed++) {
    const flock = createFlock([4.8, 3.9, 4.2, 4.8, 4], sky(), seeded(seed));
    const kinds = new Set(),
      seen = new Set();
    const visits = [0, 0, 0, 0, 0];
    let before = flock.birds.map((b) => ({ state: b.state, at: { ...b.at } }));
    run(flock, 900, () => {
      const here = flock.birds.filter((b) => b.state !== "away");
      assert.ok(here.length <= MAX_VISITORS);
      flock.birds.forEach((b, i) => {
        const old = before[i];
        const r = Math.hypot(b.at.x - 12, b.at.z - 12);
        if (old.state === "away" && b.state !== "away") visits[i]++;
        // Appearing and vanishing both happen off screen.
        if ((old.state === "away") !== (b.state === "away"))
          assert.ok(r > EDGE - 1, "popped at " + r);
        else if (b.state !== "away") {
          const step = Math.hypot(
            b.at.x - old.at.x,
            b.at.y - old.at.y,
            b.at.z - old.at.z,
          );
          assert.ok(step < 0.75, "jumped " + step);
          assert.ok(b.at.y > -0.05, "below ground " + b.at.y);
          seen.add(i);
        }
        if (b.state === "perched") {
          kinds.add(b.perch.kind);
          assert.ok(Math.abs(b.at.y - b.perch.y) < 1e-6);
        }
      });
      before = flock.birds.map((b) => ({ state: b.state, at: { ...b.at } }));
    });
    assert.deepEqual([...kinds].sort(), ["ground", "item", "wall"]);
    assert.equal(seen.size, 5);
    assert.ok(visits.some((n) => n > 1));
  }
});
test("a lost perch and nightfall send birds away", () => {
  let firm = true;
  const flock = createFlock(
    [4, 4, 4],
    sky([{ ...spots[1], holds: () => firm }]),
    seeded(3),
  );
  let bird;
  run(flock, 300, () => {
    bird ??= flock.birds.find((b) => b.state === "perched");
    if (bird && firm) {
      firm = false;
      flock.update(0.05, false);
      assert.notEqual(bird.state, "perched");
    }
  });
  assert.ok(bird);
  run(flock, 60, undefined, true);
  assert.ok(flock.birds.every((b) => b.state === "away"));
  run(flock, 60);
  assert.ok(flock.birds.some((b) => b.state !== "away"));
});
test("landing spots follow the garden, trees, walls and walkers", async () => {
  const world = newParcel("home", catalog);
  surround(world, catalog);
  const scene = new THREE.Scene();
  const items = await loadItems(scene, catalog, world.instances);
  const view = worldScene(scene, world);
  const person = { x: -9, z: -9 };
  const find = () => landingSpots(world, items, view.roofline, () => [person]);
  const all = find();
  const ground = all.filter((p) => p.kind === "ground");
  assert.ok(ground.length > 50);
  for (const p of ground) {
    assert.ok(!inside(world.garden, p.x, p.z));
    assert.ok(!items.some((i) => inside(i, p.x, p.z)));
  }
  const tree = all.find((p) => p.kind === "item" && p.y > 3);
  assert.ok(tree?.holds());
  const wall = all.find((p) => p.kind === "wall");
  assert.ok(wall.holds());
  view.setView("down", 0, false, 12, 12);
  assert.equal(wall.holds(), false);
  Object.assign(person, { x: ground[0].x, z: ground[0].z });
  assert.equal(ground[0].holds(), false);
  items.splice(0);
  assert.equal(tree.holds(), false);
});
test("exits are past the lot and off screen at every zoom and shape", () => {
  for (const [w, h] of [
    [56, 31],
    [75, 42],
    [40, 86],
    [53, 113],
    [14, 8],
  ]) {
    const camera = new THREE.OrthographicCamera(
      -w / 2,
      w / 2,
      h / 2,
      -h / 2,
      0.1,
      100,
    );
    camera.position.set(36, 25.65, 36);
    camera.lookAt(12, 1.65, 12);
    camera.updateMatrixWorld();
    const { exit, hidden } = wayOut(camera, { lotW: 24, lotD: 24 });
    const points = Array.from({ length: 72 }, (_, i) =>
      exit((i / 72) * Math.PI * 2),
    ).filter(Boolean);
    assert.ok(points.length >= 16, w + "x" + h + ": " + points.length);
    for (const p of points) {
      assert.ok(hidden(p));
      assert.ok(Math.hypot(p.x - 12, p.z - 12) > 17);
    }
  }
});
