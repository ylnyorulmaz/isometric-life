import { test } from "node:test";
import assert from "node:assert/strict";
import {
  colorOf,
  defaultLook,
  hairColors,
  hairStyles,
  normalizeLook,
  outfitOf,
  outfits,
  skinTones,
} from "../src/look.ts";

test("unknown or missing look values fall back to the default", () => {
  assert.deepEqual(normalizeLook(undefined), defaultLook);
  assert.deepEqual(
    normalizeLook({ hair: "mohawk", hairColor: "pembe", skin: 3, outfit: null }),
    defaultLook,
  );
  assert.deepEqual(
    normalizeLook({
      hair: "uzun",
      hairColor: "sari",
      skin: "esmer",
      outfit: "mor",
    }),
    { hair: "uzun", hairColor: "sari", skin: "esmer", outfit: "mor" },
  );
});

test("every option is addressable and has a label and colour", () => {
  for (const options of [hairColors, skinTones, outfits]) {
    const ids = options.map((option) => option.id);
    assert.equal(new Set(ids).size, ids.length);
    for (const option of options) {
      assert.ok(option.label.length > 0);
      assert.equal(typeof (option.color ?? option.top), "number");
    }
  }
  for (const [id, label] of Object.entries(hairStyles))
    assert.ok(label.length > 0, id);
  assert.equal(colorOf(hairColors, "yok"), hairColors[0].color);
  assert.equal(outfitOf("yok"), outfits[0]);
});