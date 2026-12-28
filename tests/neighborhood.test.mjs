// Çınar Mahallesi: several houses, one running at a time.
import { test } from "node:test";
import assert from "node:assert/strict";
import {
  HOME_PLOT,
  buildHouse,
  moveResident,
  plotStatus,
  readNeighborhood,
  residents,
  travel,
} from "../src/neighborhoodState.ts";
import { MemoryStore } from "../src/store.ts";
import { household } from "./support/household.mjs";
import { initialNeeds } from "../src/needs.ts";
import { balanced } from "../src/personality.ts";
import { defaultLook } from "../src/look.ts";

const person = (name, id) => ({
  id,
  name,
  needs: {},
  cell: [3, 3],
  createdAt: id ?? 0,
});
const house = (tag) => ({ key: "world", tag, clock: 600 });

test("an older save lives in Evimiz; the rest of the street is waiting", () => {
  const n = readNeighborhood(undefined);
  assert.equal(n.active, HOME_PLOT);
  assert.equal(n.plots[HOME_PLOT].name, "Evimiz");
  assert.deepEqual(
    n.plots.map((_, i) => plotStatus(n, i)),
    ["vacant", "here", "empty", "empty", "vacant", "vacant"],
  );
  assert.deepEqual(
    readNeighborhood({ active: 99, plots: "x" }).active,
    HOME_PLOT,
  );
});

test("travelling keeps the house you leave and opens the other one", () => {
  let n = readNeighborhood(undefined);
  n = moveResident(n, person("Ada", 2), 4);
  assert.equal(plotStatus(n, 4), "lived");
  const out = travel(
    n,
    { world: house("evimiz"), characters: [person("Can", 1)] },
    4,
  );
  assert.equal(out.neighborhood.active, 4);
  assert.deepEqual(
    out.save.characters.map((c) => c.name),
    ["Ada"],
  );
  assert.equal(out.save.world, undefined, "never visited: built on arrival");
  assert.equal(out.neighborhood.plots[HOME_PLOT].world.tag, "evimiz");
  assert.deepEqual(residents(out.neighborhood, HOME_PLOT, []), ["Can"]);
  assert.equal(
    out.neighborhood.plots[4].characters.length,
    0,
    "now live, not stored",
  );

  const back = travel(
    out.neighborhood,
    { world: house("ada"), characters: out.save.characters },
    HOME_PLOT,
  );
  assert.equal(back.save.world.tag, "evimiz");
  assert.deepEqual(
    back.save.characters.map((c) => c.name),
    ["Can"],
  );
  assert.equal(back.neighborhood.plots[4].world.tag, "ada");
  assert.equal(back.neighborhood.plots[HOME_PLOT].world, undefined);
  // A save and load of the record gives the same street.
  const again = readNeighborhood(JSON.parse(JSON.stringify(back.neighborhood)));
  assert.deepEqual(again, back.neighborhood);
});

test("an empty plot gets a house that starts with nobody but its first resident", () => {
  let n = readNeighborhood(undefined);
  n = buildHouse(n, 2, "rooms", "Odalı ev · No. 3");
  assert.equal(plotStatus(n, 2), "vacant");
  assert.equal(n.plots[2].fresh, true);
  n = moveResident(n, person("Ece"), 2);
  const out = travel(n, { world: house("evimiz"), characters: [] }, 2);
  assert.deepEqual(
    out.save.characters.map((c) => c.name),
    ["Ece"],
  );
  assert.equal(
    plotStatus(out.neighborhood, HOME_PLOT),
    "vacant",
    "Evimiz is left empty",
  );
  assert.equal(out.neighborhood.plots[2].name, "Odalı ev · No. 3");
});

test("the store swaps houses in one step and a reset forgets the street", async () => {
  const store = new MemoryStore();
  await store.save(house("evimiz"), [person("Can")]);
  let n = moveResident(
    readNeighborhood(await store.neighborhood()),
    person("Ada"),
    0,
  );
  const current = await store.load();
  const out = travel(n, current, 0);
  await store.travel(out.neighborhood, out.save);
  const loaded = await store.load();
  assert.equal(loaded.world, undefined);
  assert.deepEqual(
    loaded.characters.map((c) => c.name),
    ["Ada"],
  );
  assert.ok(loaded.characters[0].id !== undefined);
  n = readNeighborhood(await store.neighborhood());
  assert.equal(n.active, 0);
  assert.equal(n.plots[HOME_PLOT].world.tag, "evimiz");
  assert.deepEqual(
    n.plots[HOME_PLOT].characters.map((c) => c.name),
    ["Can"],
  );
  await store.clear();
  assert.equal(await store.neighborhood(), undefined);
});

test("a house opened on the street starts with its own resident, no pets and no companion", async () => {
  const first = {
    name: "Ece",
    look: defaultLook,
    personality: balanced(),
    needs: initialNeeds(),
    cell: [0, 0],
    createdAt: 1,
  };
  let n = buildHouse(
    readNeighborhood(undefined),
    2,
    "rooms",
    "Odalı ev · No. 3",
  );
  n = travel(moveResident(n, first, 2), { characters: [] }, 2).neighborhood;
  const h = await household(1, null, [first], n);
  assert.equal(h.people.map((p) => p.record.name).join(), "Ece");
  assert.equal(h.pets.length, 0);
  assert.equal(h.worldState.parcelId, "rooms");
  assert.ok(h.items.some((i) => i.data.id === "treadmill"));
});

test("nobody moves into a full house, or anywhere while saving is off", async () => {
  const first = {
    name: "Ece",
    look: defaultLook,
    personality: balanced(),
    needs: initialNeeds(),
    cell: [0, 0],
    createdAt: 1,
  };
  let n = readNeighborhood(undefined);
  for (let k = 0; k < 6; k++)
    n = moveResident(n, { ...first, name: "Sakin " + k, createdAt: 10 + k }, 4);
  const h = await household(1, {}, [], n);
  const before = h.people.length;
  await h.moveSelected(4);
  assert.equal(h.people.length, before, "Ada Evi is full");
  await h.moveSelected(0);
  assert.equal(h.people.length, before, "this test store does not persist");
});
