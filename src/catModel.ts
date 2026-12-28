import { coats, tarcin, type Pet } from "./pets.ts";
import * as THREE from "three";
import { group, ball, box, shape } from "./shapes.ts";
import type { CatPose } from "./cat.ts";

// Local +Z points toward the nose. All joints rotate about their attachment points.
const ear = new THREE.ConeGeometry(1, 1, 4);
export function gingerCat(
  scene: THREE.Scene,
  pet: Pet = tarcin,
  collar = true,
  // A street cat: duller, ruffled, muddy fur and a notched ear.
  wild = false,
) {
  const dog = pet.breed !== "cat",
    long = pet.breed === "dachshund",
    corgi = pet.breed === "corgi";
  const coat = coats[pet.coat];
  const dull = (hex: number) =>
    wild ? new THREE.Color(hex).lerp(new THREE.Color(0x6f6a5e), 0.38).getHex() : hex;
  const orange = dull(coat[1]),
    stripe = dull(coat[2]);
  const mud = 0x6b523c;
  const pinnas: { pinna: THREE.Group; side: number }[] = [];
  const milk = wild ? 0xd9cdb5 : 0xffefd3,
    ink = 0x372021;
  const root = group(scene),
    body = group(root),
    head = group(body, 0, 0.64, 0.28);
  root.name = pet.name;
  root.scale.setScalar(1.12);
  const torso = ball(body, orange, 0, 0.4, 0, 0.26, 0.27, 0.44);
  ball(body, milk, 0, 0.4, 0.27, 0.2, 0.24, 0.16);
  const legs: { leg: THREE.Group; end: number; side: number }[] = [],
    eyes: THREE.Group[] = [];
  if (dog) {
    root.scale.setScalar(long ? 0.98 : corgi ? 1.05 : 1.22);
    body.scale.set(1, long ? 0.74 : corgi ? 0.85 : 1, long ? 1.45 : 1.1);
    head.scale.set(1, long ? 1.24 : 1, long ? 0.83 : 1);
  }
  ball(head, orange, 0, 0, 0, 0.347, 0.3, 0.302);
  for (const side of [-1, 1]) {
    if (dog && !corgi) {
      const flap = ball(
        head,
        stripe,
        side * 0.31,
        -0.032,
        0.015,
        0.114,
        long ? 0.31 : 0.225,
        0.15,
      );
      flap.rotation.z = side * 0.17;
    } else {
      const pinna = group(head, side * 0.218, 0.242, 0);
      pinna.rotation.z = -side * 0.28;
      shape(pinna, ear, orange, 0, 0, 0, 0.154, 0.332, 0.149);
      shape(pinna, ear, 0xffaa87, 0, 0.02, 0.072, 0.092, 0.2, 0.082);
      if (corgi) pinna.scale.set(1.5, 1.35, 1.4);
      // An old scrap left one ear shorter, with a nick at the tip.
      if (wild && side < 0) {
        pinna.scale.y = 0.74;
        ball(pinna, 0x4d3a2e, 0.03, 0.2, 0.02, 0.035, 0.03, 0.06);
      }
      pinnas.push({ pinna, side });
    }
    if (pet.coat === "black")
      ball(head, 0xe7bf60, side * 0.137, 0.04, 0.265, 0.065, 0.079, 0.025);
    const eye = group(head, side * 0.137, 0.04, 0.284);
    eyes.push(eye);
    ball(eye, ink, 0, 0, 0, 0.043, 0.062, 0.026);
    ball(eye, milk, -0.011, 0.024, 0.02, 0.013, 0.014, 0.009);
    ball(head, milk, side * 0.068, -0.065, 0.265, 0.104, 0.085, 0.077);
    if (!dog)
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
      if (wild) ball(leg, mud, 0, -0.3, 0.03, 0.104, 0.07, 0.126);
      legs.push({ leg, end, side });
    }
  }
  if (dog) {
    ball(head, milk, 0, -0.085, 0.336, 0.176, 0.114, long ? 0.2 : 0.147);
    ball(head, ink, 0, -0.026, long ? 0.508 : 0.457, 0.087, 0.058, 0.061);
    ball(head, 0xeb747a, 0, -0.182, 0.401, 0.06, 0.075, 0.03);
    if (corgi) ball(head, milk, 0, 0.098, 0.265, 0.054, 0.166, 0.038);
  } else ball(head, 0x863929, 0, -0.018, 0.34, 0.045, 0.029, 0.024);
  if (!dog && pet.coat !== "snow")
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
      ball(
        body,
        stripe,
        0,
        0.637 - s * s * 0.032,
        s * 0.135,
        0.151,
        0.04,
        0.037,
      );
    }
  if (collar) {
    ball(body, dog ? 0xbf4334 : 0x126960, 0, 0.56, 0.257, 0.241, 0.072, 0.207);
    ball(body, 0xffc442, 0, 0.495, 0.454, 0.049, 0.054, 0.041);
  }

  // Ruffled tufts on the back and cheeks, mud on the belly and one cheek.
  const mouth = ball(head, 0x5a2530, 0, -0.13, 0.29, 0.07, 0.045, 0.03);
  mouth.visible = false;
  if (wild) {
    ball(body, mud, 0, 0.2, 0.06, 0.19, 0.07, 0.3);
    ball(head, mud, 0.17, -0.09, 0.25, 0.07, 0.05, 0.04);
    for (let i = 0; i < 5; i++) {
      const tuft = shape(body, ear, stripe, (i % 2 ? 1 : -1) * 0.05, 0.64, -0.26 + i * 0.12, 0.05, 0.13, 0.05);
      tuft.rotation.x = -0.5 + 0.2 * (i % 3);
      tuft.rotation.z = (i % 2 ? -1 : 1) * 0.35;
    }
    for (const side of [-1, 1]) {
      const tuft = shape(head, ear, orange, side * 0.31, -0.07, 0.06, 0.06, 0.13, 0.06);
      tuft.rotation.z = side * 1.25;
    }
  }
  const tail = group(body, 0, 0.38, -0.318);
  let tip = tail;
  for (let i = 0; i < (corgi ? 2 : dog ? 5 : 7); i++) {
    tip = group(tip, 0, i ? 0.112 : 0, 0);
    tip.rotation.x = [-0.82, -0.36, 0.58, 0.57, 0.19, 0.04, 0.05][i];
    ball(
      tip,
      dog ? orange : i === 6 ? milk : i % 2 ? stripe : orange,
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
    const curl = p.curl ?? 0;
    root.position.set(p.x, 0.012 + p.bounce + (p.lift ?? 0), p.z);
    root.rotation.y = p.heading + p.spin;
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
    if (dog)
      tail.rotation.z =
        (1 - sleep) *
        (affection ? 0.95 : 0.52) *
        Math.sin(t * (affection ? 18 : 8));
    // Playing: a play bow, swiping front paws and a bobbing head.
    const play = p.play ?? 0,
      crouch = p.crouch ?? 0,
      hiss = Math.min(1, p.hiss ?? 0);
    if (play > 0) {
      torso.rotation.x += 0.22 * play;
      head.rotation.x += 0.16 * play * Math.sin(t * 7);
      for (const { leg, side, end } of legs)
        if (end > 0)
          leg.rotation.x -= 0.95 * play * Math.max(0, Math.sin(t * 8 + side));
      if (dog) tail.rotation.z = (1 - sleep) * 0.95 * Math.sin(t * 20);
    }
    // A wary street cat walks low. A hiss arches the back, flattens the ears,
    // puffs the tail and opens the mouth.
    body.position.y = -0.07 * crouch * (1 - sit) + 0.06 * hiss;
    torso.scale.y = 0.27 * (1 + 0.12 * hiss);
    tail.scale.setScalar(1 + 0.55 * hiss);
    if (hiss > 0) tail.rotation.x -= 0.9 * hiss;
    for (const { pinna, side } of pinnas)
      pinna.rotation.z = -side * (0.28 + 0.75 * hiss);
    mouth.visible = hiss > 0.3;
    // Curled up on a sofa: low and round, paws tucked in, head on the flank
    // and the tail wrapped around the front.
    if (curl > 0) {
      body.position.y -= 0.2 * curl;
      body.rotation.z = 0.12 * curl;
      torso.scale.y = 0.27 * (1 + 0.18 * curl);
      for (const { leg, end } of legs) {
        // Rear legs were already set above for sitting.
        if (end > 0) {
          leg.scale.y = 1 - 0.55 * curl;
          leg.position.y = 0.36 - 0.04 * curl;
        } else leg.scale.y *= 1 - 0.55 * curl;
        leg.rotation.x *= 1 - curl;
      }
      head.position.y -= 0.12 * curl;
      head.position.x = 0.12 * curl;
      head.rotation.y += 0.95 * curl;
      tail.rotation.x += 1.05 * curl;
      tail.rotation.y = 1.25 * curl;
      tail.rotation.z *= 1 - 0.8 * curl;
    } else {
      body.rotation.z = 0;
      tail.rotation.y = 0;
      for (const { leg, end } of legs)
        if (end > 0) {
          leg.scale.y = 1;
          leg.position.y = 0.36;
        }
    }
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
  return {
    root,
    draw,
    dispose() {
      root.removeFromParent();
      // Other geometry and materials belong to the shared shape cache.
      for (const child of heart.children)
        if (child instanceof THREE.Mesh) {
          child.geometry.dispose();
          child.material.dispose();
        }
    },
  };
}
