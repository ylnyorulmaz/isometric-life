import { test } from "node:test";
import assert from "node:assert/strict";
import Ajv from "ajv";
import { readFileSync, readdirSync } from "node:fs";
const json = (path) => JSON.parse(readFileSync(path, "utf8"));
const validate = new Ajv().compile(json("schemas/item.schema.json"));
test("all shipped definitions satisfy the contributor schema", () => {
  for (const f of readdirSync("items").filter((f) => f.endsWith(".json")))
    assert.ok(validate(json("items/" + f)), f);
});
test("reject bad GLB paths, malformed footprints and unknown action fields", () => {
  const item = {
    name: "Desk",
    id: "desk",
    size: [2, 1],
    price: 0,
    model: "desk.glb",
    interactions: [],
  };
  assert.ok(validate(item));
  for (const bad of [
    { model: "../desk.glb" },
    { size: [0, 1] },
    { interactions: [{ action: "Read", duration: 1, fn: 10 }] },
    { interactions: [{ action: "Read", duration: 0 }] },
  ])
    assert.equal(validate({ ...item, ...bad }), false);
});
