import { test } from "node:test";
import assert from "node:assert/strict";
import {
  identify,
  feelings,
  readTies,
  stage,
  affinity,
  rememberEncounter,
  refusesHug,
} from "../src/relationships.ts";
import { preferredSocial } from "../src/social.ts";
import { sanitizeRecord } from "../src/state.ts";
import { household } from "./support/household.mjs";
import { upgradeSave } from "../src/saves.ts";

const make = () => sanitizeRecord({ name: "Ece", createdAt: 42 }, 0);
const action = (other, kind) => ({ type: "social", kind, other, label: kind });
function until(h, condition) {
  for (let i = 0; i < 800 && !condition(); i++) h.step(50);
  assert.ok(condition());
}

test("v2 migration distinguishes namesakes born together and keeps their keys", () => {
  const save = { world: { version: 2 }, characters: [make(), make()] };
  const [a, b] = upgradeSave(save).characters;
  const id = a.personKey;
  assert.ok(id && b.personKey !== id);
  assert.equal(upgradeSave(save).characters[0].personKey, id);
  assert.deepEqual(
    readTies({
      __bad__: {},
      [id]: {
        trust: 999,
        closeness: NaN,
        tension: -1,
        memories: [null, { kind: "unknown" }],
      },
    }),
    { [id]: { trust: 100, closeness: 0, tension: 0, memories: [] } },
  );
});
test("each side remembers who started a conflict and can recover through conversation", () => {
  const a = make(),
    b = make();
  a.personality.bond = b.personality.bond = "hug";
  a.needs.social = 10;
  assert.equal(preferredSocial(a, b), "hug");
  assert.match(rememberEncounter(a, b, "argue", 560, "Ada Evi"), /gerilim/);
  assert.equal(feelings(a, b).memories[0].initiated, true);
  assert.equal(feelings(b, a).memories[0].initiated, false);
  assert.equal(refusesHug(b, a), true);
  assert.equal(refusesHug(a, b), false);
  assert.ok(affinity(b, a) < affinity(a, b));
  assert.equal(preferredSocial(a, b), "talk");
  assert.match(rememberEncounter(a, b, "talk", 600, "Ada Evi"), /azaldı/);
  assert.equal(refusesHug(b, a), false);
});
test("trust persists when old memories roll off and is not inherited by a namesake", () => {
  const a = make(),
    b = make(),
    c = make();
  identify(c);
  const milestones = [];
  for (let i = 0; i < 30; i++)
    milestones.push(rememberEncounter(a, b, "hug", 500 + i, "Evimiz"));
  const saved = sanitizeRecord(JSON.parse(JSON.stringify(a)), 0);
  const tie = feelings(saved, b);
  assert.equal(tie.memories.length, 6);
  assert.equal(tie.memories[0].minute, 524);
  assert.equal(tie.trust, 100);
  assert.equal(stage(tie), "Çok yakın");
  assert.equal(milestones.filter(Boolean).length, 2);
  assert.equal(feelings(saved, c).memories.length, 0);
});
test("cancelled meetings leave no memory, resumed arguments count once and queued hugs respect refusal", async () => {
  const h = await household();
  const [a, b] = h.people;
  h.enqueue(a, action(b, "talk"));
  h.step(50);
  assert.ok(a.pair);
  h.stop(true);
  assert.equal(feelings(a.record, b.record).memories.length, 0);
  h.enqueue(a, action(b, "argue"), action(b, "hug"));
  until(h, () => a.pair?.event.remaining < 3);
  const s = h.snapshot();
  const again = await household(2, s.world, s.characters);
  const [x, y] = again.people;
  until(again, () => !x.queue.list.length);
  assert.equal(feelings(x.record, y.record).memories.length, 1);
  assert.equal(feelings(y.record, x.record).tension, 40);
  assert.ok(again.book.events.some((e) => e.text.includes("gerilim")));
  assert.ok(again.book.events.some((e) => e.text.includes("istemedi")));
});
test("a failed move leaves both people in place, retry commits the resident and history together", async () => {
  let failed = true,
    commit;
  const store = {
    persistent: true,
    load: async () => ({ characters: [] }),
    neighborhood: async () => undefined,
    save: async () => {},
    travel: async (map, save) => {
      if (failed) throw Error("storage full");
      commit = structuredClone({ map, save });
    },
  };
  const h = await household(4, {}, [], undefined, store);
  const [a, b] = h.people;
  h.enqueue(a, action(b, "hug"));
  until(h, () => !a.queue.list.length);
  await h.moveSelected(0);
  assert.equal(h.people.length, 2);
  assert.equal(commit, undefined);
  failed = false;
  await h.moveSelected(0);
  assert.equal(h.people.length, 1);
  const moved = commit.map.plots[0].characters[0];
  assert.equal(moved.personKey, a.record.personKey);
  assert.equal(commit.save.characters.length, 1);
  assert.equal(
    feelings(moved, commit.save.characters[0]).memories[0].kind,
    "hug",
  );
  assert.equal(
    feelings(commit.save.characters[0], moved).memories[0].kind,
    "hug",
  );
});
