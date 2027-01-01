import Ajv from "ajv";
import { builders } from "./src/models.ts";
import { build } from "esbuild";
import { readFileSync, readdirSync } from "node:fs";
import { layout, validateCatalog } from "./src/catalog.ts";
const ajv = new Ajv({ allErrors: true });
const validate = ajv.compile(
  JSON.parse(readFileSync("schemas/item.schema.json", "utf8")),
);
const catalog = readdirSync("items")
  .filter((f) => f.endsWith(".json"))
  .sort()
  .map((f) => {
    const data = JSON.parse(readFileSync("items/" + f, "utf8"));
    if (!validate(data)) throw Error(f + " " + ajv.errorsText(validate.errors));
    return data;
  });
validateCatalog(catalog);
layout(catalog.filter(item => item.position));
const assets = {};
for (const { model } of catalog) {
  if (!model || model === "box" || Object.hasOwn(builders, model)) continue;
  if (!model.endsWith(".glb")) throw Error("Unknown model: " + model);
  const file = readFileSync("models/" + model.replace(/^models\//, ""));
  if (
    file.toString("ascii", 0, 4) !== "glTF" ||
    file.readUInt32LE(4) !== 2 ||
    file.readUInt32LE(8) !== file.length
  )
    throw Error("Invalid GLB: " + model);
  const json = JSON.parse(
    file.toString("utf8", 20, 20 + file.readUInt32LE(12)),
  );
  if (
    !json.meshes?.length ||
    [...(json.buffers ?? []), ...(json.images ?? [])].some(
      (v) => v.uri && !v.uri.startsWith("data:"),
    )
  )
    throw Error("Use a self-contained GLB with geometry");
  assets[model] = "data:model/gltf-binary;base64," + file.toString("base64");
}
await build({
  entryPoints: ["src/bootstrap.ts"],
  bundle: true,
  minify: true,
  outfile: "avlu.js",
  target: "es2020",
  define: {
    HEADLESS: "false",
    CATALOG: JSON.stringify(catalog),
    ASSETS: JSON.stringify(assets),
  },
});
