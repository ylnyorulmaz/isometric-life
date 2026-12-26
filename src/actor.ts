import * as THREE from "three";
import { ball, box, shape, group, oak, cream, dark } from "./shapes";
export function character(scene: THREE.Scene) {
  // Karakterin ayak noktası (0,0) hücresinin merkezidir.
  const actor = group(scene, 0.5, 0.05, 0.5),
    body = group(actor);
  actor.rotation.y = Math.PI / 4;
  const skin = 0xffb481,
    legs: THREE.Group[] = [],
    arms: THREE.Group[] = [];
  for (const s of [-1, 1]) {
    const leg = group(body, s * 0.145, 0.68, 0),
      arm = group(body, s * 0.336, 1.22, 0);
    legs.push(leg);
    arms.push(arm);
    box(leg, 0x304363, 0, -0.29, 0, 0.23, 0.58, 0.28);
    box(leg, cream, 0, -0.57, 0.055, 0.25, 0.17, 0.41);
    ball(arm, skin, 0, -0.31, 0, 0.105, 0.34, 0.11);
    box(arm, 0xffa622, 0, -0.095, 0, 0.2, 0.34, 0.35);
  }
  box(body, 0xffac21, 0, 0.99, 0, 0.56, 0.67, 0.44);
  ball(body, skin, 0, 1.65, 0, 0.398, 0.407, 0.385);
  ball(body, dark, 0, 1.855, -0.07, 0.431, 0.331, 0.42);
  ball(body, dark, 0, 2.15, -0.135, 0.23, 0.23, 0.23);
  for (const s of [-1, 1])
    ball(body, dark, s * 0.144, 1.64, 0.357, 0.036, 0.061, 0.033);

  return { actor, body, legs, arms };
}
