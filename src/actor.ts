import * as THREE from "three";
import { ball, box, group, cream, dark } from "./shapes.ts";
import {
  colorOf,
  defaultLook,
  hairColors,
  outfitOf,
  skinTones,
  type Look,
} from "./look.ts";

export function character(scene: THREE.Scene, look: Look = defaultLook) {
  // Karakterin ayak noktası (0,0) hücresinin merkezidir.
  const actor = group(scene, 0.5, 0.05, 0.5),
    body = group(actor);
  actor.rotation.y = Math.PI / 4;
  const skin = colorOf(skinTones, look.skin),
    hair = colorOf(hairColors, look.hairColor),
    outfit = outfitOf(look.outfit),
    legs: THREE.Group[] = [],
    knees: THREE.Group[] = [],
    elbows: THREE.Group[] = [],
    arms: THREE.Group[] = [];
  for (const s of [-1, 1]) {
    const leg = group(body, s * 0.145, 0.68, 0),
      arm = group(body, s * 0.336, 1.22, 0);
    legs.push(leg);
    arms.push(arm);
    const knee = group(leg, 0, -0.34, 0),
      elbow = group(arm, 0, -0.31, 0);
    knees.push(knee);
    elbows.push(elbow);
    box(leg, outfit.legs, 0, -0.15, 0, 0.23, 0.39, 0.28);
    box(knee, outfit.legs, 0, -0.09, 0, 0.23, 0.33, 0.28);
    box(knee, cream, 0, -0.23, 0.055, 0.25, 0.17, 0.41);
    ball(elbow, skin, 0, -0.12, 0, 0.107, 0.23, 0.11);
    box(arm, outfit.sleeve, 0, -0.095, 0, 0.2, 0.34, 0.35);
  }
  box(body, outfit.top, 0, 0.99, 0, 0.56, 0.67, 0.44);
  ball(body, skin, 0, 1.65, 0, 0.398, 0.407, 0.385);
  ball(body, hair, 0, 1.855, -0.07, 0.431, 0.331, 0.42);
  if (look.hair === "topuz") ball(body, hair, 0, 2.15, -0.135, 0.23, 0.23, 0.23);
  if (look.hair === "uzun") ball(body, hair, 0, 1.66, -0.19, 0.44, 0.56, 0.3);
  const eyes = [-1, 1].map((s) =>
    ball(body, dark, s * 0.144, 1.64, 0.357, 0.036, 0.061, 0.033),
  );

  const book = group(body, 0, 1.17, 0.55);
  for (const side of [-1, 1]) {
    const page = group(book, side * 0.21, 0, 0);
    page.rotation.y = side * 0.36;
    box(page, 0x267469, 0, 0, 0, 0.45, 0.45, 0.06);
    box(page, cream, 0, 0, -0.04, 0.41, 0.41, 0.035);
  }
  book.rotation.x = -0.55;
  const snack = group(body);
  ball(snack, 0xce4936, 0, 0, 0, 0.145, 0.15, 0.14);
  ball(snack, 0x397546, 0.05, 0.15, 0, 0.08, 0.035, 0.045);
  const handset = group(body, 0.42, 1.6, 0.08);
  box(handset, 0xb33327, 0, 0, 0, 0.12, 0.51, 0.14);
  for (const y of [-0.22, 0.22])
    ball(handset, 0xb33327, 0, y, 0, 0.11, 0.11, 0.12);
  const can = group(body, 0.28, 0.99, 0.51);
  box(can, 0x358e86, 0, 0, 0, 0.32, 0.37, 0.39);
  box(can, 0x358e86, 0, 0.02, 0.29, 0.09, 0.09, 0.44).rotation.x = -0.46;
  const drops = group(body);
  for (let i = 0; i < 6; i++)
    ball(drops, 0x74ccec, 0, 0, 0, 0.035, 0.055, 0.035);
  const props = { book, snack, handset, can, drops };
  for (const prop of Object.values(props)) prop.visible = false;
  return { actor, body, legs, arms, knees, elbows, props, eyes };
}