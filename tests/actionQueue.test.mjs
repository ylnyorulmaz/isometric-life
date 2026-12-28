import { test } from "node:test";
import assert from "node:assert/strict";
import {
  actionQueue,
  ordered,
  readyOrders,
  LIMIT,
} from "../src/actionQueue.ts";

test("a chain starts only one step at a time and does not reapply while busy", () => {
  const q = actionQueue(),
    starts = [];
  q.append(["eat", "wash", "sleep"], 1);
  const start = (c) => {
    starts.push(c);
    return "started";
  };
  for (let i = 0; i < 3; i++) {
    assert.equal(q.tick(i, false, start), "started");
    for (let n = 0; n < 50; n++) q.tick(i, true, start);
    assert.equal(q.tick(i, false, start), "finished");
    assert.equal(starts.length, i + 1);
  }
  assert.deepEqual(starts, ["eat", "wash", "sleep"]);
  assert.equal(q.ticket, Infinity);
});
test("batches fit atomically and individual cancellations preserve order", () => {
  const q = actionQueue();
  q.append(
    Array.from({ length: LIMIT - 1 }, (_, i) => i),
    0,
  );
  assert.equal(q.append([100, 101], LIMIT), false);
  q.remove(2);
  q.remove(0);
  assert.deepEqual(
    q.list.slice(0, 2).map((x) => x.command),
    [1, 3],
  );
  assert.ok(q.append([100, 101], LIMIT));
  q.tick(0, false, () => "started");
  q.clear();
  assert.equal(q.active, false);
  assert.equal(q.list.length, 0);
});
test("orders for one resource wait in ticket order, with no claim on later steps", () => {
  const a = { queue: actionQueue() },
    b = { queue: actionQueue() },
    idle = { queue: actionQueue() };
  a.queue.append(["wash", "eat"], 1);
  b.queue.append(["wash"], 3);
  const people = [b, idle, a];
  const claims = new Map();
  function run(now) {
    for (const p of ordered(people))
      p.queue.tick(now, [...claims.values()].includes(p), (key) => {
        if (claims.has(key)) return "wait";
        claims.set(key, p);
        return "started";
      });
  }
  run(0);
  assert.equal(claims.get("wash"), a);
  assert.equal(claims.has("eat"), false);
  assert.ok(b.queue.waiting);
  assert.deepEqual(ordered(people), [a, b]);
  claims.delete("wash");
  run(100);
  assert.equal(claims.get("wash"), b);
  assert.equal(b.queue.waiting, false);
  run(200);
  assert.equal(claims.get("eat"), a);
});
test("blocked steps time out only on active time and unreachable targets do not stall the chain", () => {
  const q = actionQueue();
  q.append(["busy", "gone", "pet"], 0);
  for (const ms of [100, 100, 100, 30099])
    assert.equal(
      q.tick(ms, false, () => "wait"),
      "wait",
    );
  assert.equal(
    q.tick(30100, false, () => "wait"),
    "skip",
  );
  assert.equal(q.waiting, false);
  assert.equal(
    q.tick(30200, false, () => "skip"),
    "skip",
  );
  assert.equal(
    q.tick(30300, false, (c) => {
      assert.equal(c, "pet");
      return "done";
    }),
    "done",
  );
  assert.equal(q.list.length, 0);
});
test("canceling a waiter clears its deadline and a busy partner never starts two actions", () => {
  const q = actionQueue();
  q.append(["old", "new"], 1);
  q.tick(0, false, () => "wait");
  q.remove(0);
  q.tick(30500, true, () => assert.fail());
  assert.equal(
    q.tick(31000, false, () => "wait"),
    "wait",
  );
  q.clear();
  assert.equal(q.waiting, false);
});
test("completed and instant steps expose the next order before autonomy without jumping older tickets", () => {
  const a = { queue: actionQueue() },
    b = { queue: actionQueue() };
  a.queue.append(["meal"], 1);
  b.queue.append(["wash"], 2);
  a.queue.append(["pet", "meal"], 3);
  a.queue.tick(0, false, () => "started");
  const calls = [];
  for (const p of readyOrders([a, b])) {
    p.queue.tick(100, false, (key) => {
      calls.push(key);
      return key === "pet" ? "done" : key === "wash" ? "wait" : "started";
    });
  }
  assert.deepEqual(calls, ["wash", "pet", "meal"]);
  assert.ok(a.queue.active);
  assert.ok(b.queue.waiting);
});
test("the timeout only runs once nobody is asleep", () => {
  const q = actionQueue(),
    wait = () => "wait";
  q.append(["sit"], 1);
  assert.equal(q.tick(0, false, wait, true), "wait");
  assert.equal(q.tick(200_000, false, wait, true), "wait");
  assert.equal(q.tick(229_000, false, wait), "wait");
  assert.equal(q.tick(230_000, false, wait), "skip");
});
