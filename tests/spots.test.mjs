import { test } from "node:test";
import assert from "node:assert/strict";
import { edgePoint, seatSide, SEAT_MARGIN } from "../src/spots.ts";

test("the reach point is the nearest edge of the furniture to the actor", () => {
  const fridge = { x: 4, z: 4, w: 2, d: 2 };
  assert.deepEqual(edgePoint(fridge, 6.5, 4.5), { x: 6, z: 4.5 });
  assert.deepEqual(edgePoint(fridge, 4.5, 3.5), { x: 4.5, z: 4 });
  assert.deepEqual(edgePoint(fridge, 4.5, 6.5), { x: 4.5, z: 6 });
  // Inside the footprint it falls back to the centre.
  assert.deepEqual(edgePoint(fridge, 5, 5), { x: 5, z: 5 });
});

test("a wide sofa gives each approach side its own seat within the cushions", () => {
  const sofa = { x: 5, z: 4, w: 4, d: 2, rot: 0 };
  const limit = 4 / 2 - SEAT_MARGIN;
  assert.ok(Math.abs(seatSide(sofa, 5.5, 6.5) + limit) < 1e-9);
  assert.ok(Math.abs(seatSide(sofa, 8.5, 6.5) - limit) < 1e-9);
  assert.ok(seatSide(sofa, 5.5, 6.5) < seatSide(sofa, 8.5, 6.5));
  // The rotated sofa swaps its local axes.
  const turned = { x: 4, z: 5, w: 2, d: 4, rot: 1 };
  assert.ok(seatSide(turned, 2.5, 8.5) < 0);
  assert.ok(seatSide(turned, 2.5, 5.5) > 0);
});

test("a small stool keeps the single middle seat", () => {
  assert.equal(seatSide({ x: 4, z: 4, w: 2, d: 2 }, 4.5, 6.5), 0);
});
