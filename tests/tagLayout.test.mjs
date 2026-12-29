import { test } from "node:test";
import assert from "node:assert/strict";
import { stackTags } from "../src/tagLayout.ts";

test("overlapping labels stack upward and keep their order", () => {
  const boxes = [
    { id: "a", x: 100, top: 200, width: 80, height: 22, priority: 0 },
    { id: "b", x: 104, top: 202, width: 80, height: 22, priority: 0 },
  ];
  const placed = stackTags(boxes, 4);
  const [a, b] = placed;
  // The label lower on screen stays; the one behind it rises.
  assert.equal(b.top, 202);
  assert.equal(a.top, 202 - 22 - 4);
  assert.equal(b.lift, 0);
  assert.ok(a.lift > 0);
});

test("selected and hovered labels stay put while others move", () => {
  const boxes = [
    { id: "other", x: 50, top: 100, width: 60, height: 20, priority: 0 },
    { id: "hover", x: 52, top: 100, width: 60, height: 20, priority: 1 },
    { id: "selected", x: 54, top: 100, width: 60, height: 20, priority: 2 },
  ];
  const placed = new Map(stackTags(boxes, 4).map((p) => [p.id, p]));
  assert.equal(placed.get("selected").lift, 0);
  assert.ok(placed.get("hover").lift > 0);
  assert.ok(placed.get("other").lift > placed.get("hover").lift);
});

test("labels beside each other are never moved", () => {
  const placed = stackTags([
    { id: "a", x: 100, top: 100, width: 60, height: 20, priority: 0 },
    { id: "b", x: 200, top: 100, width: 60, height: 20, priority: 0 },
  ]);
  assert.ok(placed.every((p) => p.lift === 0));
});

test("a chain of labels lifts further when the row above is taken", () => {
  const placed = new Map(
    stackTags(
      [
        { id: "a", x: 100, top: 200, width: 80, height: 20, priority: 0 },
        { id: "b", x: 100, top: 201, width: 80, height: 20, priority: 0 },
        { id: "c", x: 100, top: 202, width: 80, height: 20, priority: 0 },
      ],
      4,
    ).map((p) => [p.id, p]),
  );
  const tops = ["a", "b", "c"].map((id) => placed.get(id).top);
  assert.equal(new Set(tops).size, 3);
  const sorted = [...tops].sort((x, y) => y - x);
  assert.ok(sorted[0] - sorted[1] >= 24);
  assert.ok(sorted[1] - sorted[2] >= 24);
});
