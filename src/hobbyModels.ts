import * as T from "three";
import { box as b, ball, group, shape, oak, cream, dark } from "./shapes.ts";
import { detail } from "./activityModels.ts";
import type { Parts } from "./models.ts";

const teal = 0x337a73,
  brass = 0xc79a58,
  rose = 0xc96d65,
  slate = 0x344653,
  white = 0xe4e4da,
  wood = 0x855640;
const cylinder = new T.CylinderGeometry(1, 1, 1, 24);
const torus = new T.TorusGeometry(1, 0.11, 8, 28);
const leaf = new T.DodecahedronGeometry(1);
type Obj = T.Object3D;
const disc = (
  g: Obj,
  color: number,
  x: number,
  y: number,
  z: number,
  r: number,
  depth: number,
) => {
  const m = shape(g, cylinder, color, x, y, z, r, depth, r);
  m.rotation.x = Math.PI / 2;
  return m;
};
const ring = (
  g: Obj,
  color: number,
  x: number,
  y: number,
  z: number,
  r: number,
) => shape(g, torus, color, x, y, z, r, r, r);
const active = (t: number) => t > 0 && t < 1;

function desk(g: Obj, color: number) {
  for (const x of [-0.83, 0.83])
    for (const z of [-0.74, 0.05]) b(g, wood, x, 0.57, z, 0.105, 1.14, 0.1);
  b(g, oak, 0, 1.18, -0.34, 1.9, 0.14, 1.06);
  b(g, color, 0.61, 0.85, -0.32, 0.58, 0.49, 0.88);
  b(g, brass, 0.61, 0.9, 0.135, 0.2, 0.04, 0.05);
  for (const x of [-0.31, 0.31])
    for (const z of [0.36, 0.85]) b(g, wood, x, 0.31, z, 0.08, 0.62, 0.08);
  b(g, color, 0, 0.66, 0.61, 0.76, 0.12, 0.65);
  b(g, wood, 0, 0.94, 0.9, 0.69, 0.48, 0.09);
}

// All displays are modeled in geometry; no external images or video, no texture
// allocations during play. Idle shows a dark monitor, active shows one view.
export function computer(g: T.Group): Parts {
  detail(g, "hobby-computer", (s) => {
    desk(s, teal);
    b(s, slate, -0.18, 1.33, -0.57, 0.42, 0.13, 0.36);
    b(s, slate, -0.18, 1.5, -0.57, 0.14, 0.26, 0.13);
    b(s, cream, -0.18, 1.88, -0.57, 1.28, 0.81, 0.27);
    b(s, slate, -0.18, 1.9, -0.42, 1.09, 0.61, 0.035);
    b(s, teal, 0.34, 1.52, -0.41, 0.07, 0.045, 0.03);
    b(s, cream, -0.15, 1.28, -0.015, 1.04, 0.067, 0.29);
    for (let y = 0; y < 3; y++)
      for (let x = 0; x < 11; x++)
        b(
          s,
          slate,
          (x - 5) * 0.088 - 0.15,
          1.322,
          (y - 1) * 0.075 - 0.015,
          0.063,
          0.031,
          0.054,
        );
    b(s, slate, 0.58, 1.28, 0.08, 0.35, 0.04, 0.25);
    ball(s, white, 0.58, 1.34, 0.08, 0.105, 0.065, 0.15);
    b(s, slate, 0.73, 0.47, -0.56, 0.3, 0.74, 0.52);
    b(s, teal, 0.73, 0.67, -0.286, 0.12, 0.055, 0.018);
  });
  const screen = group(g, -0.18, 1.9, -0.394);
  const game = group(screen),
    draw = group(screen),
    chat = group(screen);
  b(game, 0x254b68, 0, 0, 0, 1.04, 0.57, 0.015);
  b(game, 0x78b7b1, 0, -0.2, 0.02, 1.01, 0.04, 0.015);
  for (let i = 0; i < 5; i++)
    b(
      game,
      i % 2 ? rose : brass,
      (i - 2) * 0.19,
      0.17,
      0.02,
      0.145,
      0.095,
      0.018,
    );
  const pixel = b(game, cream, 0, -0.12, 0.035, 0.11, 0.115, 0.02);
  b(draw, 0xffe8bf, 0, 0, 0, 1.04, 0.57, 0.015);
  const swatches = [teal, rose, brass, slate, 0x78b7b1].map((c, i) =>
    b(draw, c, -0.4 + i * 0.2, -0.19, 0.025, 0.17, 0.1, 0.02),
  );
  const strokes = Array.from({ length: 7 }, (_, i) =>
    b(
      draw,
      [teal, rose, brass][i % 3],
      -0.39 + i * 0.13,
      0.03 + Math.sin(i) * 0.1,
      0.03,
      0.17,
      0.08,
      0.02,
    ),
  );
  b(chat, 0x47717b, 0, 0, 0, 1.04, 0.57, 0.015);
  const bubbles = Array.from({ length: 5 }, (_, i) =>
    b(
      chat,
      i % 2 ? cream : 0x98c8a9,
      i % 2 ? 0.15 : -0.15,
      0.18 - i * 0.092,
      0.03,
      0.65,
      0.063,
      0.02,
    ),
  );
  const led = b(g, 0x9de6a4, 0.34, 1.52, -0.384, 0.055, 0.035, 0.018);
  function play(t: number, kind?: Parameters<NonNullable<Parts["play"]>>[1]) {
    const on = active(t);
    game.visible = on && kind === "pc-game";
    draw.visible = on && kind === "pc-draw";
    chat.visible = on && kind === "pc-chat";
    led.visible = on;
    pixel.position.x = 0.42 * Math.sin(t * 27);
    pixel.position.y = -0.12 + 0.19 * Math.abs(Math.sin(t * 22));
    strokes.forEach((s, i) => (s.visible = t * 9 > i));
    bubbles.forEach((s, i) => (s.visible = t * 7 > i));
    swatches.forEach(
      (s, i) => (s.scale.y = 0.1 * (i === Math.floor(t * 6) % 5 ? 1.3 : 1)),
    );
  }
  play(0);
  return { play };
}

export function laundry(g: T.Group): Parts {
  detail(g, "hobby-laundry", (s) => {
    b(s, white, 0, 0.85, 0, 1.78, 1.62, 1.62);
    b(s, cream, 0, 1.69, 0, 1.84, 0.09, 1.67);
    b(s, slate, 0, 1.45, 0.825, 1.77, 0.31, 0.06);
    b(s, teal, -0.47, 1.46, 0.87, 0.45, 0.14, 0.035);
    disc(s, brass, 0.54, 1.45, 0.87, 0.115, 0.07);
    b(s, cream, 0.56, 1.46, 0.91, 0.025, 0.09, 0.025);
    disc(s, dark, 0, 0.8, 0.825, 0.59, 0.058);
    ring(s, slate, 0, 0.8, 0.88, 0.58);
    for (const x of [-0.71, 0.71])
      for (const z of [-0.63, 0.63]) b(s, slate, x, 0.045, z, 0.19, 0.09, 0.19);
    b(s, oak, 0.53, 1.8, -0.36, 0.61, 0.11, 0.52);
    for (let i = 0; i < 3; i++)
      b(
        s,
        [rose, teal, cream][i],
        0.53,
        1.9 + i * 0.07,
        -0.36,
        0.5,
        0.088,
        0.43,
      );
  });
  const drum = group(g, 0, 0.8, 0.89);
  disc(drum, 0x486876, 0, 0, 0, 0.48, 0.028);
  for (let i = 0; i < 8; i++) {
    const angle = (i * Math.PI) / 4;
    ball(
      drum,
      i % 3 === 0 ? rose : i % 3 === 1 ? teal : cream,
      Math.cos(angle) * 0.23,
      Math.sin(angle) * 0.23,
      0.04,
      0.18,
      0.12,
      0.055,
    ).rotation.z = angle;
  }
  const door = group(g, -0.6, 0.8, 0.91);
  ring(door, white, 0.6, 0, 0, 0.56);
  const handle = b(door, brass, 1.16, 0, 0.03, 0.12, 0.18, 0.1);
  const fold = group(g, -0.38, 1.79, 0.09);
  const cloth = b(fold, rose, 0, 0.03, 0, 0.61, 0.07, 0.5);
  const led = b(g, 0x9ee5a5, -0.58, 1.46, 0.9, 0.21, 0.075, 0.016);
  const bubbles = Array.from({ length: 5 }, (_, i) =>
    ball(drum, cream, 0, 0.0, 0.1, 0.04, 0.04, 0.017),
  );
  function play(t: number, kind?: Parameters<NonNullable<Parts["play"]>>[1]) {
    const on = active(t),
      washing = on && kind !== "laundry-fold",
      folding = on && kind === "laundry-fold";
    // Accelerating drum then stop; hinged door opens only at the loading/unloading ends.
    drum.rotation.z = washing
      ? Math.PI * 2 * (kind === "laundry-quick" ? 7 : 13) * t
      : 0;
    door.rotation.y = washing
      ? -1.02 * Math.max(0, 1 - Math.min(t, 1 - t) * 8)
      : 0;
    handle.visible = true;
    led.visible = washing;
    fold.visible = folding;
    cloth.scale.x = 0.61 * (folding ? 1 - 0.45 * t : 1);
    cloth.scale.z = 0.5 * (folding ? 1 - 0.26 * t : 1);
    cloth.rotation.x = folding ? 0.45 * Math.sin(t * Math.PI * 6) : 0;
    bubbles.forEach((o, i) => {
      o.visible = washing;
      o.position.set(
        0.28 * Math.sin(i * 1.7 + t * 17),
        0.27 * Math.cos(i * 1.3 + t * 20),
        0.1,
      );
    });
  }
  play(0);
  return { play };
}

export function fireplace(g: T.Group): Parts {
  detail(g, "hobby-fireplace", (s) => {
    b(s, wood, 0, 0.09, 0.025, 1.96, 0.18, 0.93);
    b(s, 0x563d37, 0, 0.66, -0.29, 1.63, 1.06, 0.2);
    for (const side of [-1, 1])
      for (let row = 0; row < 6; row++) {
        const y = 0.24 + row * 0.205;
        b(
          s,
          row % 2 ? 0xae6c53 : 0x9d5b48,
          side * 0.7,
          y,
          -0.04,
          0.47,
          0.18,
          0.79,
        );
        b(s, cream, side * 0.7, y + 0.1, 0.36, 0.44, 0.022, 0.013);
      }
    b(s, 0xaf7255, 0, 1.41, -0.04, 1.84, 0.35, 0.8);
    b(s, oak, 0, 1.65, -0.04, 1.99, 0.15, 0.92);
    b(s, dark, 0, 0.2, 0.04, 1.19, 0.14, 0.65);
    for (let i = 0; i < 3; i++) {
      b(s, 0x73472f, (i - 1) * 0.21, 0.31, 0.12, 0.69, 0.12, 0.13).rotation.y =
        (i - 1) * 0.65;
      ball(s, 0x9c4f31, (i - 1) * 0.21, 0.39, 0.08, 0.075, 0.055, 0.11);
    }
    b(s, teal, -0.55, 1.86, -0.07, 0.24, 0.32, 0.22);
    b(s, brass, -0.55, 1.87, 0.052, 0.14, 0.19, 0.02);
    for (let i = 0; i < 3; i++)
      b(
        s,
        cream,
        0.39 + i * 0.12,
        1.78 + i * 0.02,
        -0.07,
        0.09,
        0.16 + i * 0.04,
        0.21,
      );
  });
  const flame = group(g, 0, 0.34, 0.08);
  const tongues = Array.from({ length: 6 }, (_, i) =>
    ball(flame, i % 2 ? 0xffb94c : 0xe86c31, 0, 0, 0, 0.13, 0.25, 0.08),
  );
  const sparks = Array.from({ length: 4 }, () =>
    ball(flame, 0xffdf92, 0, 0, 0, 0.035, 0.04, 0.024),
  );
  const glow = b(g, 0xb95430, 0, 0.23, 0.13, 0.88, 0.045, 0.38);
  function play(t: number) {
    flame.visible = active(t);
    glow.visible = active(t);
    tongues.forEach((o, i) => {
      const pulse = 0.5 + 0.5 * Math.sin(t * 67 + i * 2.1);
      o.position.set(
        (i - 2.5) * 0.12,
        0.15 + pulse * 0.12,
        0.065 * Math.sin(i),
      );
      o.scale.set(0.1 + 0.03 * pulse, 0.19 + 0.25 * pulse, 0.08);
      o.rotation.z = 0.22 * Math.sin(t * 39 + i);
    });
    sparks.forEach((o, i) => {
      const f = (t * 12 + i * 0.25) % 1;
      o.position.set(0.29 * Math.sin(i + t * 8), 0.3 + f * 0.48, 0.08);
      o.scale.setScalar(0.04 * Math.sin(Math.PI * f));
    });
  }
  play(0);
  return { play };
}

export function sewing(g: T.Group): Parts {
  detail(g, "hobby-sewing", (s) => {
    desk(s, rose);
    b(s, cream, -0.07, 1.3, -0.24, 1.2, 0.1, 0.7);
    b(s, teal, -0.47, 1.63, -0.29, 0.35, 0.7, 0.4);
    b(s, teal, -0.03, 1.94, -0.29, 1.2, 0.28, 0.4);
    b(s, teal, 0.49, 1.72, -0.29, 0.22, 0.55, 0.4);
    b(s, brass, 0.49, 1.47, -0.04, 0.18, 0.14, 0.07);
    b(s, slate, 0.49, 1.42, -0.08, 0.15, 0.05, 0.24);
    b(s, cream, 0.1, 2.105, -0.28, 0.11, 0.13, 0.1);
    for (let i = 0; i < 4; i++)
      b(
        s,
        [rose, teal, brass, cream][i],
        -0.77,
        1.29,
        -0.47 + i * 0.145,
        0.13,
        0.09,
        0.12,
      );
    b(s, slate, 0.75, 1.28, 0.03, 0.55, 0.04, 0.12).rotation.y = 0.55;
  });
  const wheel = group(g, -0.67, 1.77, -0.29);
  const w = disc(wheel, brass, 0, 0, 0, 0.22, 0.1);
  w.rotation.y = Math.PI / 2;
  for (let i = 0; i < 4; i++)
    b(wheel, slate, 0, 0, 0, 0.09, 0.4, 0.035).rotation.x = (i * Math.PI) / 4;
  const needle = b(g, slate, 0.49, 1.43, -0.09, 0.025, 0.23, 0.027);
  const spool = group(g, 0.1, 2.14, -0.28);
  b(spool, rose, 0, 0, 0, 0.16, 0.14, 0.14);
  b(spool, cream, 0, 0.083, 0, 0.2, 0.026, 0.18);
  const fabric = group(g, 0.31, 1.365, 0.02);
  b(fabric, 0xb5cbac, 0, 0.015, 0, 0.73, 0.055, 0.56);
  const patch = b(fabric, rose, -0.08, 0.047, 0, 0.25, 0.026, 0.24);
  const stitches = Array.from({ length: 10 }, (_, i) =>
    b(fabric, cream, 0.14, 0.052, -0.22 + i * 0.047, 0.027, 0.009, 0.024),
  );
  function play(t: number, kind?: Parameters<NonNullable<Parts["play"]>>[1]) {
    const on = active(t);
    needle.position.y = 1.43 + (on ? 0.075 * Math.sin(t * 220) : 0);
    wheel.rotation.x = on ? t * 54 : 0;
    spool.rotation.y = on ? t * 45 : 0;
    fabric.position.z = on ? 0.02 + 0.24 * t : 0.02;
    patch.visible = on && kind === "sew-patch";
    stitches.forEach((s, i) => (s.visible = on && t * 12 > i));
  }
  play(0);
  return { play };
}

export function vegetablebed(g: T.Group): Parts {
  detail(g, "hobby-vegetablebed", (s) => {
    b(s, 0x80543a, 0, 0.17, 0, 2.88, 0.34, 1.87);
    b(s, 0x614332, 0, 0.35, 0, 2.62, 0.07, 1.6);
    for (const x of [-1.4, 1.4]) b(s, oak, x, 0.28, 0, 0.14, 0.45, 1.88);
    for (const z of [-0.87, 0.87]) b(s, oak, 0, 0.28, z, 2.9, 0.45, 0.14);
    for (let x = -1; x <= 1; x++)
      for (let z = -1; z <= 1; z++)
        b(s, 0x76503b, x * 0.85, 0.403, z * 0.51, 0.65, 0.045, 0.035);
    for (let i = 0; i < 3; i++) {
      const x = -0.92 + i * 0.92;
      b(s, oak, x, 0.73, -0.43, 0.045, 0.8, 0.045);
      b(s, 0x558752, x, 0.66, -0.42, 0.08, 0.64, 0.08);
      for (let j = 0; j < 4; j++)
        shape(
          s,
          leaf,
          j % 2 ? 0x719a54 : 0x42794d,
          x + 0.15 * Math.sin(j * 2.6),
          0.55 + j * 0.16,
          -0.42 + 0.1 * Math.cos(j),
          0.28,
          0.17,
          0.22,
        );
      for (let j = 0; j < 3; j++)
        shape(
          s,
          leaf,
          j % 2 ? 0x8dbd5c : 0x4f9458,
          x + 0.17 * Math.sin(j * 2.2),
          0.46 + j * 0.1,
          0.42 + 0.13 * Math.cos(j),
          0.26,
          0.13,
          0.23,
        );
    }
  });
  const fruit = Array.from({ length: 6 }, (_, i) =>
    ball(
      g,
      0xd75b3f,
      -0.92 + Math.floor(i / 2) * 0.92 + (i % 2 ? 0.18 : -0.15),
      0.77 + (i % 2) * 0.13,
      -0.21,
      0.114,
      0.125,
      0.105,
    ),
  );
  const water = Array.from({ length: 7 }, () =>
    ball(g, 0x81c6d4, 0, 0, 0, 0.035, 0.05, 0.035),
  );
  const soil = Array.from({ length: 6 }, () =>
    ball(g, 0xa06d4f, 0, 0, 0, 0.055, 0.042, 0.045),
  );
  function play(t: number, kind?: Parameters<NonNullable<Parts["play"]>>[1]) {
    const on = active(t);
    fruit.forEach((o, i) => {
      o.visible = !(on && kind === "veg-pick" && i === 0 && t > 0.45);
    });
    water.forEach((o, i) => {
      const f = (t * 9 + i / 7) % 1;
      o.visible = on && kind === "veg-water";
      o.position.set(-1 + 0.33 * i, 0.92 - f * 0.5, 0.14 + 0.17 * Math.sin(i));
    });
    soil.forEach((o, i) => {
      const f = (t * 4 + i / 6) % 1;
      o.visible = on && kind === "veg-tend";
      o.position.set(
        -0.9 + i * 0.33,
        0.43 + 0.26 * Math.sin(Math.PI * f),
        0.11 + f * 0.29,
      );
    });
  }
  play(0);
  return { play };
}
