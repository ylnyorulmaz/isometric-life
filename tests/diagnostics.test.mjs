import { test } from "node:test";
import assert from "node:assert/strict";
import { Scene } from "three";
import { loadItems } from "../src/items.ts";
import {
  isFailure,
  log,
  recentLog,
  resetLogForTests,
  installErrorHandlers,
} from "../src/log.ts";
import { household } from "./support/household.mjs";
import { radio } from "../src/radio.ts";

test("repeated errors are counted, scrubbed and detached from the diagnostic snapshot", (t) => {
  resetLogForTests();
  const output = [];
  t.mock.method(console, "warn", (...args) => output.push(args));
  const e = new Error("token=private https://example.org/private");
  e.stack = "at file:///private/avlu.js:3:12";
  for (let i = 1; i <= 5; i++) log("warn", "save", e, { attempts: i });
  const entries = recentLog();
  assert.equal(entries.length, 1);
  assert.equal(entries[0].count, 5);
  assert.equal(entries[0].source, "avlu.js:3:12");
  entries[0].context.attempts = 9;
  assert.equal(recentLog()[0].context.attempts, 5);
  assert.equal(output.length, 1);
  assert.doesNotMatch(JSON.stringify([entries, output]), /private/);
});
test("global handlers tolerate hostile rejections and a broken console", (t) => {
  resetLogForTests();
  t.mock.method(console, "error", () => {
    throw Error("no console");
  });
  const listeners = {};
  const target = { addEventListener: (name, fn) => (listeners[name] = fn) };
  installErrorHandlers(target);
  listeners.error({ error: new TypeError("sample"), lineno: 33, colno: 5 });
  listeners.unhandledrejection({
    reason: new Proxy(
      {},
      {
        getPrototypeOf() {
          throw Error();
        },
      },
    ),
  });
  assert.equal(globalThis.sudeLog()[0].context.line, 33);
  assert.equal(recentLog().length, 2);
  delete globalThis.sudeLog;
  resetLogForTests();
});
test("quota errors include wrapped Dexie errors, even cyclic causes terminate", () => {
  assert.ok(
    isFailure(
      { inner: { cause: { name: "QuotaExceededError" } } },
      "QuotaExceededError",
    ),
  );
  const err = {};
  err.inner = err;
  assert.equal(isFailure(err, "SecurityError"), false);
});
test("failed autosave releases the write lock and retries current state", async () => {
  let calls = 0,
    saved;
  const store = {
    persistent: true,
    load: async () => ({ characters: [] }),
    neighborhood: async () => undefined,
    save: async (world) => {
      if (++calls === 1) throw Error("write failed");
      saved = world;
    },
  };
  const h = await household(1, null, [], undefined, store);
  await h.flush();
  h.step(200);
  await h.flush();
  assert.equal(calls, 2);
  assert.equal(saved.clock, h.clock);
});
test("missing model uses the same footprint and invalid batch leaves no ghosts", async (t) => {
  t.mock.method(console, "warn", () => {});
  const scene = new Scene(),
    catalog = [{ id: "lamp", model: "bad.glb", size: [1, 2] }];
  const item = { defId: "lamp", uid: "a", x: 0, z: 1, rot: 1 };
  globalThis.ASSETS = {};
  t.after(() => delete globalThis.ASSETS);
  await assert.rejects(
    loadItems(scene, catalog, [item, { ...item, defId: "invalid" }]),
  );
  assert.equal(scene.children.length, 0);
  const [a] = await loadItems(scene, catalog, [item]);
  assert.deepEqual([a.w, a.d], [2, 1]);
  assert.equal(scene.children.length, 1);
  assert.equal(a.model.children.length, 1);
  assert.equal(a.data, catalog[0]);
});
test("late rejection of an old channel does not stop a newer request", async (t) => {
  let reject;
  globalThis.AudioContext = class {
    resume() {
      return new Promise((_, r) => (reject = r));
    }
  };
  t.after(() => delete globalThis.AudioContext);
  const r = radio();
  const first = r.play("Caz");
  r.stop();
  reject(Error("cancelled"));
  await first;
  assert.equal(r.style, undefined);
});
