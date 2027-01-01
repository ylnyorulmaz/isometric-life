import * as T from "three";
import { ball, group, shape } from "./shapes.ts";
import { detail } from "./activityModels.ts";

const fiber = new T.TorusGeometry(1, 0.045, 5, 28);
const accent = [0x873c4d, 0xd96d73, 0xf4ae92] as const;
// Wrapped thread bands around a soft sphere, shared geometry, no image asset.
export function yarnBall(parent: T.Object3D, color = 0xc85866, bake = true) {
  const g = group(parent);
  const draw = (root: T.Group) => {
    ball(root, color, 0, 0, 0, 0.17, 0.166, 0.17);
    for (let i = 0; i < 13; i++) {
      const r = 0.166 - Math.abs(i - 6) * 0.006;
      const loop = shape(
        root,
        fiber,
        i % 3 === 0 ? accent[2] : i % 3 === 1 ? color : accent[0],
        0,
        (i - 6) * 0.013,
        0,
        r,
        r,
        r,
      );
      loop.rotation.set(Math.PI / 2 + i * 0.12, 0.31 * i, -0.22 + i * 0.13);
    }
  };
  if (bake) detail(g, "yarnball-" + color, draw);
  else draw(g);
  return g;
}
