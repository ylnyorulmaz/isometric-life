import { test } from "node:test";
import assert from "node:assert/strict";
import { anchorAt, fits, rotated } from "../src/placement.ts";

test("fits rejects overlap, bounds and the blocked origin corner", () => {
  const others = [{ x: 2, z: 2, w: 2, d: 2 }];
  assert.ok(fits({ x: 5, z: 5, w: 1, d: 1 }, others));
  assert.ok(!fits({ x: 0, z: 0, w: 1, d: 1 }, others));
  assert.ok(!fits({ x: 3, z: 2, w: 2, d: 2 }, others));
  assert.ok(!fits({ x: 15, z: 15, w: 2, d: 2 }, others));
  assert.ok(
    fits({ x: 4, z: 2, w: 2, d: 2 }, others, { ignore: others[0] }),
  );
  assert.ok(
    !fits({ x: 4, z: 2, w: 2, d: 2 }, others, {
      blocked: [{ x: 4, z: 3, w: 1, d: 1 }],
    }),
  );
});

test("rotation swaps footprint around its centre", () => {
  const next = rotated({ x: 4, z: 3, w: 4, d: 2 });
  assert.deepEqual(next, { x: 5, z: 2, w: 2, d: 4 });
});

test("anchor snaps from grid cell to top-left placement", () => {
  const rect = anchorAt({ x: 0, z: 0, w: 3, d: 1 }, [5, 5]);
  assert.deepEqual(rect, { x: 4, z: 5, w: 3, d: 1 });
});