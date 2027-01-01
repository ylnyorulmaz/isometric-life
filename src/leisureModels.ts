import * as T from "three";
import { box as b, ball, group, shape, oak, cream, dark } from "./shapes.ts";
import { detail } from "./activityModels.ts";
import { yarnBall } from "./yarnModel.ts";
import type { Parts } from "./models.ts";
import { swingAngle, swingLength, swingPivot } from "./leisure.ts";

const brass = 0xcfa35a,
  walnut = 0x704735,
  wood = 0xa86e48,
  linen = 0xe8d4b5,
  sage = 0x7ea596,
  teal = 0x397c77,
  slate = 0x354a54,
  coral = 0xb96551,
  black = 0x3a3335;
const drum = new T.CylinderGeometry(1, 1, 1, 32),
  torus = new T.TorusGeometry(1, 0.045, 6, 32);
const bevel = new T.CylinderGeometry(0.92, 1, 1, 28);
const lidGeo = new T.BoxGeometry(1, 1, 1);
const lidGlass = new T.MeshStandardMaterial({
  color: 0x91b8b7,
  transparent: true,
  opacity: 0.2,
  roughness: 0.35,
  depthWrite: false,
});
const cone = new T.CylinderGeometry(0.4, 1, 1, 16);
type G = T.Object3D;
const on = (t: number) => t > 0 && t < 1;
const disc = (
  g: G,
  c: number,
  x: number,
  y: number,
  z: number,
  r: number,
  h: number,
) => shape(g, drum, c, x, y, z, r, h, r);
function rim(g: G, c: number, x: number, y: number, z: number, r: number) {
  const o = shape(g, torus, c, x, y, z, r, r, r);
  o.rotation.x = Math.PI / 2;
  return o;
}
/** Rounded poles with shared cylinder geometry; no matrices allocated during play. */
function pole(
  g: G,
  color: number,
  a: [number, number, number],
  b2: [number, number, number],
  r: number,
) {
  const dir = new T.Vector3(b2[0] - a[0], b2[1] - a[1], b2[2] - a[2]);
  const m = shape(
    g,
    drum,
    color,
    (a[0] + b2[0]) / 2,
    (a[1] + b2[1]) / 2,
    (a[2] + b2[2]) / 2,
    r,
    dir.length(),
    r,
  );
  m.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), dir.normalize());
  return m;
}
function grain(g: G, x: number, y: number, z: number, w: number, c: number) {
  for (let j = 0; j < 7; j++) {
    const yy = y + (j - 3) * 0.045;
    b(
      g,
      c,
      x + Math.sin(j * 2.4) * 0.06,
      yy,
      z,
      w * (0.48 + 0.09 * (j % 4)),
      0.009,
      0.009,
    );
  }
}
export function piano(g: T.Group): Parts {
  detail(g, "leisure-piano", (s) => {
    for (const x of [-1.25, 1.25]) {
      b(s, walnut, x, 0.99, -0.43, 0.21, 1.95, 0.94);
      b(s, wood, x, 0.99, -0.43, 0.07, 1.92, 0.99);
      b(s, brass, x, 0.08, -0.43, 0.24, 0.11, 0.93);
    }
    b(s, walnut, 0, 1.43, -0.51, 2.72, 1.02, 0.8);
    b(s, wood, 0, 1.79, -0.5, 2.87, 0.14, 0.91);
    b(s, brass, 0, 1.83, -0.047, 2.64, 0.034, 0.037);
    b(s, oak, 0, 1.39, -0.085, 2.49, 0.37, 0.035);
    b(s, walnut, 0, 0.69, -0.36, 2.48, 0.42, 0.59);
    b(s, wood, 0, 1.01, 0.1, 2.79, 0.12, 0.62);
    b(s, black, 0, 1.102, 0.12, 2.6, 0.06, 0.57);
    grain(s, 0, 1.39, -0.061, 2.22, 0x865436);
    for (const x of [-0.98, 0.98]) {
      b(s, brass, x, 1.44, -0.058, 0.053, 0.11, 0.022);
      for (let z = 0; z < 4; z++)
        b(s, black, x + (z - 1.5) * 0.051, 1.49, -0.029, 0.023, 0.14, 0.012);
    }
    // Music holder, pages and visible staff lines (no reproduced score).
    b(s, walnut, 0, 1.78, -0.14, 1.05, 0.45, 0.07).rotation.x = -0.34;
    for (const sign of [-1, 1]) {
      const pg = group(s, sign * 0.24, 1.81, -0.084);
      pg.rotation.x = -0.34;
      b(pg, cream, 0, 0, 0, 0.46, 0.35, 0.022);
      for (let j = 0; j < 5; j++)
        b(pg, 0xb5a38a, 0, 0.095 - j * 0.038, 0.014, 0.35, 0.008, 0.006);
    }
    for (const x of [-0.13, 0, 0.13])
      b(s, brass, x, 0.18, -0.02, 0.08, 0.05, 0.27).rotation.x = -0.16;
    // Wide two-person upholstered bench and tapered legs.
    for (const x of [-0.83, 0.83])
      for (const z of [0.51, 0.87]) {
        const leg = shape(s, bevel, walnut, x, 0.32, z, 0.08, 0.6, 0.08);
        leg.rotation.z = x * 0.075;
        b(s, brass, x, 0.08, z, 0.13, 0.065, 0.12);
      }
    b(s, walnut, 0, 0.58, 0.69, 2.03, 0.12, 0.54);
    b(s, sage, 0, 0.69, 0.69, 2.02, 0.15, 0.53);
    for (let i = 0; i < 7; i++)
      ball(s, teal, (i - 3) * 0.26, 0.771, 0.69, 0.038, 0.013, 0.038);
  });
  const keys: T.Mesh[] = [];
  for (let i = 0; i < 21; i++) {
    keys.push(b(g, cream, (i - 10) * 0.121, 1.175, 0.135, 0.115, 0.085, 0.48));
    if (i < 20 && i % 7 !== 2 && i % 7 !== 6)
      keys.push(
        b(g, black, (i - 9.5) * 0.121, 1.224, 0.02, 0.072, 0.073, 0.28),
      );
  }
  const note = ball(g, brass, 0, 1.8, -0.03, 0.05, 0.035, 0.014);
  function play(t: number) {
    for (let i = 0; i < keys.length; i++) {
      const k = keys[i],
        base = k.scale.z < 0.4 ? 1.224 : 1.175;
      const step = Math.floor(t * 96);
      k.position.y =
        base -
        (on(t) &&
        (i === step % keys.length || i === (step * 3 + 7) % keys.length)
          ? 0.047
          : 0);
    }
    note.visible = on(t);
    note.position.x = 0.36 * Math.sin(t * 16);
  }
  play(0);
  return { play };
}

export function telescope(g: T.Group): Parts {
  detail(g, "leisure-scope", (s) => {
    for (let i = 0; i < 3; i++) {
      const a = (i * Math.PI * 2) / 3 + 0.28,
        x = 0.81 * Math.sin(a),
        z = 0.81 * Math.cos(a);
      pole(
        s,
        walnut,
        [0.14 * Math.sin(a), 1.29, 0.14 * Math.cos(a)],
        [x, 0.13, z],
        0.07,
      );
      pole(
        s,
        brass,
        [0.43 * Math.sin(a), 0.78, 0.43 * Math.cos(a)],
        [x, 0.13, z],
        0.047,
      );
      ball(s, black, x, 0.1, z, 0.105, 0.065, 0.105);
      pole(s, black, [0, 0.73, 0], [x * 0.66, 0.57, z * 0.66], 0.026);
    }
    disc(s, brass, 0, 1.36, 0, 0.22, 0.13);
    disc(s, slate, 0, 1.47, 0, 0.16, 0.12);
    b(s, walnut, 0.18, 0.88, 0.03, 0.32, 0.065, 0.24);
    b(s, cream, 0.18, 0.94, 0.03, 0.23, 0.032, 0.15).rotation.y = 0.13;
  });
  const mount = group(g, 0, 1.52, 0);
  const tube = group(mount, 0, 0.08, 0);
  detail(tube, "leisure-scope-tube", (s) => {
    const axial = (c: number, z: number, r: number, h: number) => {
      const m = disc(s, c, 0, 0, z, r, h);
      m.rotation.x = Math.PI / 2;
    };
    axial(teal, -0.1, 0.205, 0.99);
    axial(brass, -0.56, 0.239, 0.11);
    axial(black, -0.63, 0.218, 0.13);
    axial(0x326e91, -0.708, 0.177, 0.025);
    axial(brass, 0.38, 0.16, 0.12);
    axial(black, 0.56, 0.095, 0.25);
    axial(cream, 0.69, 0.085, 0.055);
    for (const z of [-0.35, 0.18]) axial(brass, z, 0.22, 0.034);
    pole(s, slate, [0.18, 0.15, -0.36], [0.18, 0.15, 0.25], 0.045);
    axial(0x85baca, 0.64, 0.048, 0.022);
    ball(s, brass, 0.23, 0.03, 0.2, 0.085, 0.085, 0.085);
  });
  const lens = ball(tube, 0x94c5cc, 0, 0, -0.73, 0.148, 0.148, 0.018);
  function play(t: number, kind?: Parameters<NonNullable<Parts["play"]>>[1]) {
    mount.rotation.y = on(t) ? Math.sin(t * 6.2) * 0.16 : 0;
    tube.rotation.x =
      (kind === "scope-view" && on(t) ? 0.06 : 0.27) +
      (on(t) ? 0.05 * Math.sin(t * 8) : 0);
    lens.visible = true;
  }
  play(0);
  return { play };
}

export function swing(g: T.Group): Parts {
  detail(g, "leisure-swing-frame", (s) => {
    for (const x of [-1.72, 1.72]) {
      for (const z of [-1.16, 1.16]) {
        pole(s, walnut, [x, 2.72, 0], [x, 0.12, z], 0.11);
        pole(s, oak, [x, 2.57, 0], [x, 0.34, z * 0.9], 0.066);
        b(s, brass, x, 0.07, z, 0.27, 0.14, 0.28);
      }
      pole(s, walnut, [x, 0.75, -0.84], [x, 0.75, 0.84], 0.065);
      for (const z of [-0.56, 0.56])
        ball(s, brass, x, 1.43, z, 0.11, 0.07, 0.09);
    }
    pole(s, walnut, [-1.84, 2.76, 0], [1.84, 2.76, 0], 0.13);
    pole(s, oak, [-1.8, 2.86, 0], [1.8, 2.86, 0], 0.058);
    for (const x of [-1.13, 1.13])
      ball(s, brass, x, 2.66, 0, 0.115, 0.095, 0.11);
  });
  const pendulum = group(g, 0, swingPivot, 0);
  detail(pendulum, "leisure-swing-seat", (s) => {
    for (const x of [-1.12, 1.12]) {
      for (let i = 0; i < 15; i++) {
        const y = -0.12 - i * 0.104;
        const link = shape(s, torus, brass, x, y, 0, 0.06, 0.075, 0.052);
        link.rotation.y = ((i % 2) * Math.PI) / 2;
      }
      pole(s, walnut, [x, -1.54, 0], [x, -swingLength + 0.07, 0.4], 0.05);
      pole(s, walnut, [x, -1.54, 0], [x, -swingLength + 0.07, -0.43], 0.05);
    }
    const y = -swingLength;
    for (let i = 0; i < 6; i++)
      b(
        s,
        i % 2 ? oak : wood,
        0,
        y - 0.06,
        (i - 2.5) * 0.14,
        2.33,
        0.11,
        0.136,
      );
    for (let i = 0; i < 5; i++)
      b(s, i % 2 ? oak : wood, 0, y + 0.29 + i * 0.12, -0.43, 2.33, 0.1, 0.075);
    for (const x of [-1.13, 1.13]) {
      b(s, walnut, x, y + 0.18, 0, 0.082, 0.1, 0.91);
      pole(s, walnut, [x, y + 0.15, 0.34], [x, y - 0.03, 0.34], 0.04);
    }
    for (const x of [-0.62, 0.62]) {
      b(s, sage, x, y + 0.03, 0, 1.06, 0.12, 0.75);
      b(s, linen, x, y + 0.37, -0.35, 1.03, 0.55, 0.12).rotation.x = -0.1;
      for (let i = 0; i < 3; i++)
        b(s, coral, x + (i - 1) * 0.25, y + 0.39, -0.281, 0.054, 0.38, 0.008);
    }
  });
  function play(t: number, kind?: Parameters<NonNullable<Parts["play"]>>[1]) {
    pendulum.rotation.x = swingAngle(t, kind === "swing-rest");
  }
  play(0);
  return { play };
}

export function turntable(g: T.Group): Parts {
  detail(g, "leisure-turntable", (s) => {
    for (const x of [-0.74, 0.74])
      for (const z of [-0.65, 0.65]) {
        const leg = shape(s, bevel, walnut, x, 0.27, z, 0.08, 0.54, 0.08);
        leg.rotation.z = x * 0.12;
      }
    b(s, walnut, 0, 0.87, 0, 1.83, 0.79, 1.64);
    b(s, oak, 0, 1.29, 0, 1.89, 0.095, 1.7);
    b(s, teal, 0, 0.94, 0.835, 1.72, 0.5, 0.045);
    for (let i = 0; i < 22; i++)
      b(s, 0x78a294, (i - 10.5) * 0.074, 0.94, 0.864, 0.037, 0.42, 0.016);
    b(s, brass, 0, 1.215, 0.856, 1.74, 0.037, 0.025);
    for (const x of [-0.53, 0.53]) {
      const knob = disc(s, brass, x, 1.14, 0.864, 0.096, 0.048);
      knob.rotation.x = Math.PI / 2;
    }
    b(s, black, 0, 1.14, 0.887, 0.27, 0.088, 0.025);
    b(s, black, 0, 1.385, -0.05, 1.67, 0.1, 1.43);
    b(s, oak, 0.54, 1.41, -0.53, 0.18, 0.14, 0.18);
    for (let i = 0; i < 4; i++)
      b(
        s,
        [cream, coral, sage, brass][i],
        -0.64 + i * 0.11,
        0.6,
        0.56,
        0.09,
        0.3,
        0.34,
      ).rotation.z = -0.1;
    // Partially-open transparent-look blue smoked lid represented by its frame.
    for (const x of [-0.79, 0.79])
      pole(s, teal, [x, 1.46, -0.73], [x, 2.03, 0.34], 0.034);
    pole(s, teal, [-0.79, 2.03, 0.34], [0.79, 2.03, 0.34], 0.035);
  });
  const cover = new T.Mesh(lidGeo, lidGlass);
  cover.scale.set(1.56, 0.024, 1.21);
  cover.position.set(0, 1.745, -0.195);
  cover.rotation.x = -Math.atan2(0.57, 1.07);
  g.add(cover);
  const platter = group(g, -0.17, 1.47, -0.03);
  disc(platter, black, 0, 0, 0, 0.55, 0.065);
  for (let i = 0; i < 9; i++)
    rim(platter, i % 2 ? 0x47505a : 0x272a32, 0, 0.037, 0, 0.53 - i * 0.035);
  disc(platter, coral, 0, 0.044, 0, 0.19, 0.018);
  disc(platter, cream, 0, 0.06, 0, 0.046, 0.012);
  b(platter, linen, 0.05, 0.065, 0.06, 0.11, 0.008, 0.035).rotation.y = 0.6;
  const tone = group(g, 0.63, 1.51, -0.53);
  disc(tone, brass, 0, 0, 0, 0.082, 0.13);
  pole(tone, brass, [0, 0.075, 0], [-0.3, 0.075, 0.49], 0.029);
  b(tone, black, -0.3, 0.07, 0.51, 0.125, 0.07, 0.16).rotation.y = -0.5;
  const led = b(g, 0xa5d9a3, 0, 1.14, 0.903, 0.12, 0.048, 0.011);
  function play(t: number) {
    platter.rotation.y = on(t) ? t * 72 : 0;
    tone.rotation.y = on(t) ? -0.31 - 0.19 * t : 0.28;
    led.visible = on(t);
  }
  play(0);
  return { play };
}

export function yarnbasket(g: T.Group): Parts {
  detail(g, "leisure-yarn-basket", (s) => {
    const base = shape(s, bevel, wood, 0, 0.15, 0, 0.41, 0.29, 0.39);
    base.rotation.x = Math.PI;
    for (let i = 0; i < 5; i++)
      rim(s, i % 2 ? oak : linen, 0, 0.085 + i * 0.049, 0, 0.34 + i * 0.017);
    for (let i = 0; i < 20; i++) {
      const a = (i * Math.PI * 2) / 20,
        r = 0.397;
      b(
        s,
        i % 2 ? wood : brass,
        r * Math.sin(a),
        0.2,
        r * Math.cos(a),
        0.027,
        0.24,
        0.03,
      ).rotation.y = a;
    }
    rim(s, oak, 0, 0.34, 0, 0.426);
    for (const [x, z, c] of [
      [-0.12, -0.09, teal],
      [0.11, -0.07, brass],
    ] as const) {
      const y = yarnBall(s, c, false);
      y.position.set(x, 0.36, z);
      y.scale.setScalar(0.85);
    }
  });
  const yarn = yarnBall(g, 0xc85866);
  yarn.position.set(0.06, 0.37, 0.14);
  function play(t: number) {
    yarn.rotation.x = on(t) ? t * 22 : 0;
    yarn.rotation.z = on(t) ? 0.2 * Math.sin(t * 12) : 0;
    yarn.position.y =
      0.37 + (on(t) ? 0.19 * Math.abs(Math.sin(t * Math.PI * 3)) : 0);
  }
  play(0);
  return { play };
}
