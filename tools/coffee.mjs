// Original SUDE counter and espresso machine. Rebuild with node tools/coffee.mjs.
import * as T from "three";
import { GLTFExporter } from "three/examples/jsm/exporters/GLTFExporter.js";
import { writeFile } from "node:fs/promises";
globalThis.FileReader = class {
  async readAsArrayBuffer(blob) {
    this.result = await blob.arrayBuffer();
    this.onloadend();
  }
};
const scene = new T.Scene();
const cube = new T.BoxGeometry(),
  cylinder = new T.CylinderGeometry(0.5, 0.5, 1, 16);
const teal = 0x236058,
  cream = 0xffedd3,
  brass = 0xe8ac50,
  ink = 0x312a30,
  oak = 0x985b39,
  red = 0xce563e;
const palette = new Map();
function part(color, x, y, z, w, h, d, geometry = cube) {
  if (!palette.has(color))
    palette.set(color, new T.MeshStandardMaterial({ color, roughness: 0.68 }));
  const mesh = new T.Mesh(geometry, palette.get(color));
  mesh.scale.set(w, h, d);
  mesh.position.set(x, y, z);
  scene.add(mesh);
  return mesh;
}
part(oak, 0, 0.43, 0, 1.6, 0.86, 0.87);
for (const x of [-0.38, 0.38]) {
  part(teal, x, 0.44, 0.44, 0.72, 0.74, 0.05);
  part(brass, x * 0.4, 0.55, 0.48, 0.07, 0.07, 0.07);
}
part(cream, 0, 0.91, 0, 1.7, 0.1, 0.96);
part(ink, 0, 1, 0, 1.12, 0.1, 0.76);
part(red, 0, 1.47, -0.22, 1.12, 0.86, 0.32);
part(red, 0, 1.91, 0, 1.19, 0.43, 0.8);
part(cream, 0, 1.92, 0.403, 1.05, 0.27, 0.02);
for (const x of [-0.4, 0.4])
  part(teal, x, 1.92, 0.44, 0.15, 0.06, 0.15, cylinder).rotation.x =
    Math.PI / 2;
part(ink, 0, 1.92, 0.435, 0.3, 0.15, 0.04);
part(brass, 0, 1.92, 0.46, 0.18, 0.05, 0.02);
part(ink, 0, 1.66, 0.2, 0.3, 0.1, 0.3, cylinder);
part(brass, 0, 1.59, 0.2, 0.09, 0.1, 0.09, cylinder);
part(ink, 0.29, 1.65, 0.2, 0.41, 0.056, 0.07);
part(cream, 0, 1.17, 0.2, 0.32, 0.24, 0.32, cylinder);
part(cream, 0.17, 1.18, 0.2, 1, 1, 1, new T.TorusGeometry(0.077, 0.022, 6, 14));
const stream = part(0x65341d, 0, 1.413, 0.2, 0.038, 0.001, 0.038, cylinder);
stream.name = "Pour";
const liquid = part(0x623b2c, 0, 1.286, 0.2, 0.26, 0.004, 0.26, cylinder);
liquid.name = "Espresso";
const animation = new T.AnimationClip("use", 1, [
  new T.VectorKeyframeTrack(
    "Pour.scale",
    [0, 0.16, 0.22, 0.76, 0.8, 1],
    [0.001, 0.001, 0.257, 0.257, 0.001, 0.001].flatMap((h) => [
      0.038,
      h,
      0.038,
    ]),
  ),
  new T.VectorKeyframeTrack(
    "Espresso.position",
    [0, 0.22, 0.72, 1],
    [1.286, 1.286, 1.3, 1.3].flatMap((y) => [0, y, 0.2]),
  ),
]);
const binary = await new GLTFExporter().parseAsync(scene, {
  binary: true,
  animations: [animation],
});
await writeFile("models/coffee.glb", new Uint8Array(binary));
