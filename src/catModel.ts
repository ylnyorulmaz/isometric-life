import * as THREE from "three";
import { group, ball, box, shape } from "./shapes.ts";
import type { CatPose } from "./cat.ts";

// Local +Z points toward the nose. All joints rotate about their attachment points.
export function gingerCat(scene: THREE.Scene) {
  const orange = 0xf47b19,
    stripe = 0xb44411,
    milk = 0xffefd3,
    ink = 0x372021;
  const root = group(scene),
    body = group(root),
    head = group(body, 0, 0.64, 0.28);
  root.name = "Tarçın";
  root.scale.setScalar(1.12);
  const torso = ball(body, orange, 0, 0.4, 0, 0.26, 0.27, 0.44);
  ball(body, milk, 0, 0.4, 0.27, 0.2, 0.24, 0.16);
  const legs: { leg: THREE.Group; end: number; side: number }[] = [],
    eyes: THREE.Group[] = [];
  const ear = new THREE.ConeGeometry(1, 1, 4);
  ball(head, orange, 0, 0, 0, 0.347, 0.3, 0.302);
  for (const side of [-1, 1]) {
    const pinna = group(head, side * 0.218, 0.242, 0);
    pinna.rotation.z = -side * 0.28;
    shape(pinna, ear, orange, 0, 0, 0, 0.154, 0.332, 0.149);
    shape(pinna, ear, 0xffaa87, 0, 0.02, 0.072, 0.092, 0.2, 0.082);
    const eye = group(head, side * 0.137, 0.04, 0.273);
    eyes.push(eye);
    ball(eye, ink, 0, 0, 0, 0.043, 0.062, 0.026);
    ball(eye, milk, -0.011, 0.024, 0.02, 0.013, 0.014, 0.009);
    ball(head, milk, side * 0.068, -0.065, 0.265, 0.104, 0.085, 0.077);
    for (const y of [-0.04, 0.02])
      box(
        head,
        milk,
        side * 0.24,
        y - 0.06,
        0.269,
        0.2,
        0.012,
        0.012,
      ).rotation.z = side * y * 4;
    for (const end of [-1, 1]) {
      const leg = group(body, side * 0.146, 0.36, end * 0.218);
      ball(leg, orange, 0, -0.105, 0, 0.095, 0.18, 0.095);
      ball(leg, milk, 0, -0.28, 0.03, 0.096, 0.077, 0.118);
      legs.push({ leg, end, side });
    }
  }
  ball(head, 0x863929, 0, -0.018, 0.34, 0.045, 0.029, 0.024);
  for (const s of [-1, 0, 1]) {
    ball(
      head,
      stripe,
      s * 0.087,
      0.209,
      0.179,
      0.026,
      s ? 0.065 : 0.096,
      0.047,
    ).rotation.x = -0.76;
    ball(body, stripe, 0, 0.637 - s * s * 0.032, s * 0.135, 0.151, 0.04, 0.037);
  }
  ball(body, 0x126960, 0, 0.56, 0.257, 0.241, 0.072, 0.207);
  ball(body, 0xffc442, 0, 0.495, 0.454, 0.049, 0.054, 0.041);

  const tail = group(body, 0, 0.38, -0.318);
  let tip = tail;
  for (let i = 0; i < 7; i++) {
    tip = group(tip, 0, i ? 0.112 : 0, 0);
    tip.rotation.x = [-0.82, -0.36, 0.58, 0.57, 0.19, 0.04, 0.05][i];
    ball(
      tip,
      i === 6 ? milk : i % 2 ? stripe : orange,
      0,
      0.056,
      0,
      0.069,
      0.105,
      0.069,
    );
  }
  // A small floating heart gives touch feedback without adding a HUD control.
  const heart = group(root);
  const curve = new THREE.Shape();
  curve.moveTo(0, -0.12);
  curve.bezierCurveTo(-0.31, 0.08, -0.075, 0.207, 0, 0.076);
  curve.bezierCurveTo(0.075, 0.207, 0.31, 0.08, 0, -0.12);
  heart.add(
    new THREE.Mesh(
      new THREE.ShapeGeometry(curve),
      new THREE.MeshBasicMaterial({ color: 0xe03748, side: THREE.DoubleSide }),
    ),
  );
  heart.visible = false;
  function draw(p: CatPose, camera: THREE.Camera) {
    const { time: t, sit, stride, affection, sleep, longing } = p;
    root.position.set(p.x, 0.012, p.z);
    root.rotation.y = p.heading;
    torso.rotation.x = -sit * 0.53;
    torso.position.y = 0.4 - 0.048 * sit;
    head.position.set(
      0,
      0.65 +
        0.108 * sit +
        0.016 * Math.sin(t * 3) -
        0.21 * sleep -
        0.06 * longing,
      0.28 - 0.085 * sit + 0.14 * sleep,
    );
    head.rotation.y =
      (0.29 + 0.42 * longing) * Math.sin(t * 1.42) * sit * (1 - sleep);
    head.rotation.z = 0.19 * affection + 0.18 * longing;
    head.rotation.x = -0.13 - 0.12 * sit + 0.65 * sleep + 0.2 * longing;
    const blink =
      affection > 0.35
        ? 0.12
        : Math.min(1, 0.08 + Math.abs((t % 4) - 3.2) * 11);
    for (const eye of eyes) eye.scale.y = blink * (1 - 0.94 * sleep);
    for (const { leg, side, end } of legs) {
      leg.rotation.x = (1 - sit) * Math.sin(stride) * side * end * 0.6;
      if (end < 0) {
        leg.scale.y = 1 - 0.37 * sit;
        leg.position.y = 0.36 - 0.132 * sit;
      }
    }
    tail.rotation.z =
      0.35 * (1 - 0.88 * sleep) * Math.sin(t * (affection ? 6 : 2.3)) +
      0.52 * sit;
    tail.rotation.x = -0.12 - 0.24 * sit;
    heart.visible = affection > 0;
    if (heart.visible) {
      heart.position.y = 1.24 + (1.6 - affection) * 0.34;
      heart.scale.setScalar(Math.min(1, affection * 3));
      heart.quaternion
        .copy(root.quaternion)
        .invert()
        .multiply(camera.quaternion);
    }
  }
  return { root, draw };
}
