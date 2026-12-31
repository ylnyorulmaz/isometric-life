import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { Scene, Group } from "three";
import { tv } from "../src/homeObjects.ts";
import { loadItems } from "../src/items.ts";
import { favorite, finishBook, readHistory } from "../src/reading.ts";
import { household } from "./support/household.mjs";

test("coffee GLB pours only during use, even after replay and interruption", async (t) => {
  globalThis.ASSETS = {
    "coffee.glb":
      "data:model/gltf-binary;base64," +
      readFileSync("models/coffee.glb").toString("base64"),
  };
  const old = globalThis.ProgressEvent;
  globalThis.ProgressEvent ??= class {};
  t.after(() => {
    delete globalThis.ASSETS;
    if (!old) delete globalThis.ProgressEvent;
  });
  const data = JSON.parse(readFileSync("items/coffee.json", "utf8"));
  const [coffee] = await loadItems(
    new Scene(),
    [data],
    [{ defId: "coffee", uid: "c", x: 0, z: 0, rot: 0 }],
  );
  const pour = coffee.model.getObjectByName("Pour");
  for (const fraction of [0, 0.5, 1, 0, 0.5, 0]) {
    coffee.parts.animate(fraction);
    assert.equal(pour.scale.y > 0.2, fraction === 0.5);
  }
});
test("each television switches independently between three pictures and off", () => {
  const g = new Group(),
    first = tv(g).television,
    second = tv(new Group()).television;
  const screen = g.children.find((o) => o.geometry?.type === "PlaneGeometry");
  const blank = screen.material,
    pictures = new Set();
  for (let i = 0; i < 3; i++) {
    first.tune(i);
    pictures.add(screen.material.map.image.data.toString());
    assert.equal(second.channel, -1);
  }
  assert.equal(pictures.size, 3);
  first.tune(-1);
  assert.equal(screen.material, blank);
});
test("a reading preference can change and ties give no bonus", () => {
  const p = {
    reading: readHistory({ scifi: 2, unknown: 50, history: -1, romance: 1.7 }),
  };
  assert.deepEqual(p.reading, { scifi: 2 });
  assert.equal(favorite(p), undefined);
  assert.equal(finishBook(p, "scifi").discovered, "scifi");
  assert.equal(finishBook(p, "scifi").bonus, 6);
  for (let i = 0; i < 4; i++) finishBook(p, "history");
  assert.equal(favorite(p), undefined);
  assert.deepEqual(finishBook(p, "history"), {
    bonus: 0,
    discovered: "history",
  });
});
test("only completed books count, per resident, across reloads", async () => {
  const h = await household(17, null),
    p = h.people[0];
  for (const id of ["tea", "coffee", "tv", "shower", "aquarium"])
    assert.ok(
      h.items.some((i) => i.data.id === id),
      id,
    );
  h.setSpeed(10);
  p.record.agency = "manual";
  const item = h.items.find((i) => i.data.id === "shelf"),
    index = item.data.interactions.findIndex((a) => a.genre === "scifi");
  const book = () => ({ type: "item", item, index, label: "Bilim kurgu" });
  h.enqueue(p, book());
  h.step(50);
  h.stop(true);
  assert.ok(!p.record.reading?.scifi);
  assert.ok(h.enqueue(p, book(), book(), book()));
  for (let i = 0; i < 1500 && p.queue.list.length; i++) h.step(50);
  assert.equal(p.record.reading.scifi, 3);
  const s = h.snapshot(),
    next = await household(17, s.world, s.characters);
  assert.equal(favorite(next.people[0].record), "scifi");
  assert.equal(favorite(next.people[1].record), undefined);
});
