import { test } from "node:test";
import assert from "node:assert/strict";
import {
  edgeKey,
  edgesBetween,
  isPerimeterEdge,
  perimeterEdges,
  pickEdge,
} from "../src/edges.ts";

test("perimeter edges cover lot border", () => {
  const edges = perimeterEdges(10, 8);
  assert.ok(edges.has(edgeKey("h", 0, -1)));
  assert.ok(edges.has(edgeKey("v", 9, 0)));
  assert.ok(!isPerimeterEdge(edgeKey("h", 3, 3), 10, 8));
});

test("edge stroke picks a horizontal run", () => {
  const from = edgeKey("h", 2, 4);
  const to = edgeKey("h", 5, 4);
  const run = edgesBetween(12, 12, from, to);
  assert.deepEqual(run, ["h:2,4", "h:3,4", "h:4,4", "h:5,4"]);
});

test("pickEdge chooses nearest side from local coords", () => {
  assert.equal(pickEdge(12, 12, [4, 4], 4.85, 4.5), edgeKey("v", 4, 4));
  assert.equal(pickEdge(12, 12, [4, 4], 4.5, 4.85), edgeKey("h", 4, 4));
});