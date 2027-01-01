import * as T from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { box as b, ball, group, shape, dark, cream, oak } from "./shapes.ts";
import type { Parts } from "./models.ts";

const brass = 0xe4ac57,
  enamel = 0x337a73,
  walnut = 0x663733,
  coral = 0xd45639,
  mint = 0x94c1a4;
const drum = new T.CylinderGeometry(1, 1, 1, 24),
  ring = new T.TorusGeometry(1, 0.085, 6, 28);
type G = T.Object3D;
function disc(
  g: G,
  c: number,
  x: number,
  y: number,
  z: number,
  r: number,
  h: number,
) {
  return shape(g, drum, c, x, y, z, r, h, r);
}
function rim(g: G, c: number, x: number, y: number, z: number, r: number) {
  const m = shape(g, ring, c, x, y, z, r, r, r);
  m.rotation.x = Math.PI / 2;
  return m;
}
// Bake fixed trim and inlays once per design. Only moving parts need separate draws.
const baked = new Map<string, T.BufferGeometry>();
const paint = new T.MeshStandardMaterial({
  vertexColors: true,
  roughness: 0.78,
});
export function detail(parent: G, key: string, draw: (g: T.Group) => void) {
  let geo = baked.get(key);
  if (!geo) {
    const root = new T.Group();
    draw(root);
    root.updateMatrixWorld();
    const pieces: T.BufferGeometry[] = [];
    root.traverse((obj) => {
      if (!(obj instanceof T.Mesh)) return;
      const m = obj.geometry.clone().applyMatrix4(obj.matrixWorld);
      const color = new Float32Array(m.attributes.position.count * 3);
      for (let i = 0; i < color.length; i += 3)
        obj.material.color.toArray(color, i);
      m.setAttribute("color", new T.BufferAttribute(color, 3));
      pieces.push(m);
    });
    // Some procedural primitives (e.g. foliage) are non-indexed.
    // Normalize only mixed batches so existing indexed models stay compact.
    const mixed = pieces.some(m => !m.index) && pieces.some(m => m.index);
    const compatible = mixed ? pieces.map(m => m.index ? m.toNonIndexed() : m) : pieces;
    const merged = mergeGeometries(compatible);
    for (const m of compatible) if (!pieces.includes(m)) m.dispose();
    for (const m of pieces) m.dispose();
    if (!merged) throw Error("Eşya geometrisi birleştirilemedi: " + key);
    geo = merged;
    baked.set(key, geo);
  }
  const mesh = new T.Mesh(geo, paint);
  mesh.castShadow = mesh.receiveShadow = true;
  parent.add(mesh);
}
function vapor(g: G, x: number, y: number, z: number) {
  const clouds = Array.from({ length: 5 }, () =>
    ball(g, cream, 0, 0, 0, 0.06, 0.1, 0.06),
  );
  return (t: number) => {
    clouds.forEach((p, i) => {
      const f = (t * 6 + i * 0.2) % 1;
      p.visible = t > 0 && t < 1;
      p.position.set(
        x + 0.16 * Math.sin(f * 5 + i),
        y + f * 0.75,
        z + 0.1 * Math.cos(i),
      );
      p.scale.setScalar(0.095 * Math.sin(Math.PI * f));
      p.scale.y *= 1.6;
    });
  };
}
export function range(g: T.Group): Parts {
  detail(g, "range", (s) => {
    for (const x of [-0.71, 0.71])
      for (const z of [-0.58, 0.58]) disc(s, dark, x, 0.1, z, 0.092, 0.2);
    b(s, enamel, 0, 0.72, 0, 1.81, 1.15, 1.5);
    b(s, cream, 0, 1.31, 0, 1.87, 0.09, 1.56);
    b(s, enamel, 0, 1.48, -0.72, 1.86, 0.32, 0.11);
    b(s, brass, 0, 1.65, -0.72, 1.88, 0.04, 0.12);
    for (const x of [-0.45, 0.45])
      for (const z of [-0.34, 0.34]) {
        disc(s, dark, x, 1.375, z, 0.29, 0.05);
        rim(s, 0x85847b, x, 1.407, z, 0.22);
        for (let i = 0; i < 2; i++)
          b(s, dark, x, 1.43, z, 0.63, 0.04, 0.045).rotation.y = i * 1.57;
      }
    b(s, cream, 0, 1.14, 0.766, 1.78, 0.26, 0.07);
    for (const x of [-0.65, -0.33, 0.33, 0.65]) {
      disc(s, dark, x, 1.14, 0.85, 0.091, 0.09).rotation.x = 1.57;
      b(s, brass, x, 1.18, 0.9, 0.022, 0.067, 0.018);
    }
    b(s, dark, 0, 1.14, 0.81, 0.32, 0.16, 0.02);
    for (let i = -1; i <= 1; i++)
      b(s, 0xffdb84, i * 0.075, 1.14, 0.83, 0.038, 0.084, 0.012);
    b(s, brass, 0, 0.626, 0.77, 1.55, 0.73, 0.08);
    b(s, dark, 0, 0.61, 0.82, 1.43, 0.59, 0.04);
    b(s, 0x41454b, 0, 0.6, 0.85, 1.29, 0.42, 0.02);
    b(s, brass, 0, 0.92, 0.91, 1.52, 0.065, 0.09);
    for(const x of [-.911,.911]){
      b(s,0x28635f,x,.68,0,.018,.85,1.14);
      for(let i=0;i<5;i++)b(s,brass,x,.9+i*.032,-.42,.021,.013,.37);
    }
    b(s,0x7d8a85,0,.59,.864,1.14,.016,.008);
    for (const x of [-0.83, -0.07])
      b(s, walnut, x, 1.6, 0.32, 0.22, 0.07, 0.08);
    disc(s, coral, -0.45, 1.61, 0.32, 0.34, 0.34);
    rim(s, cream, -0.45, 1.79, 0.32, 0.337);
    disc(s, 0xe48638, -0.45, 1.775, 0.32, 0.306, 0.025);
    for (let i = 0; i < 6; i++)
      ball(
        s,
        i % 2 ? mint : cream,
        -0.45 + 0.19 * Math.sin(i),
        1.795,
        0.32 + 0.19 * Math.cos(i),
        0.045,
        0.026,
        0.048,
      );
  });
  const steam = vapor(g, -0.45, 1.82, 0.32);
  const spoon = group(g, -0.45, 1.78, 0.32);
  b(spoon, oak, 0, 0.19, 0, 0.045, 0.58, 0.05).rotation.z = 0.44;
  const light = b(g, 0xff9743, 0, 0.54, 0.87, 1.12, 0.084, 0.03);
  light.visible = false;
  return {
    play(t, k) {
      steam(k === "cake" ? 0 : t);
      spoon.rotation.y = t * 44;
      light.visible = k === "cake" && t > 0 && t < 1;
    },
  };
}
export function grill(g: T.Group): Parts {
  detail(g, "grill", (s) => {
    for (const x of [-0.61, 0.61])
      for (const z of [-0.4, 0.4]) {
        b(s, dark, x, 0.58, z, 0.075, 1.08, 0.075);
        disc(s, dark, x, 0.16, z, 0.15, 0.09).rotation.z = 1.57;
        disc(s, brass, x, 0.16, z, 0.065, 0.105).rotation.z = 1.57;
      }
    for (let i = -2; i <= 2; i++)
      b(s, oak, 0, 0.34, i * 0.17, 1.32, 0.05, 0.14);
    b(s, coral, 0, 1, 0, 1.55, 0.41, 1.07);
    b(s, dark, 0, 1.21, 0, 1.61, 0.07, 1.11);
    for (let i = -6; i <= 6; i++) {
      b(s, 0x78746c, i * 0.117, 1.28, 0, 0.032, 0.035, 1.06);
      if (i % 2) b(s, 0xff7835, i * 0.117, 1.255, 0, 0.06, 0.016, 0.78);
    }
    b(s, coral, 0, 1.61, -0.64, 1.58, 0.82, 0.13).rotation.x = -0.23;
    b(s, brass, 0, 2.02, -0.65, 0.6, 0.07, 0.09);
    for (const x of [-0.88, 0.88]) {
      b(s, oak, x, 1.17, 0, 0.19, 0.08, 1);
      for(let j=0;j<4;j++)b(s,walnut,x,1.212,(j-1.5)*.23,.16,.006,.018);
    }
    for(let j=0;j<6;j++)b(s,0xad573c,(j-2.5)*.22,1.03,.541,.024,.27,.012);
    b(s,brass,0,1.0,.555,.37,.05,.024);
  });
  const skewers = [-0.48, 0, 0.48].map((x) => {
    const stick = group(g, x, 1.4, 0);
    b(stick, brass, 0, 0, 0.09, 0.032, 0.032, 1.31);
    b(stick, walnut, 0, 0, 0.7, 0.074, 0.075, 0.3);
    for (let i = 0; i < 5; i++)
      b(
        stick,
        [0x619443, 0xb86637, 0xffc961, 0xd64d31, 0x8f442d][i],
        0,
        0,
        (i - 2) * 0.18,
        0.21,
        0.17,
        0.155,
      ).rotation.z = i * 0.25;
    return stick;
  });
  const steam = vapor(g, 0, 1.49, 0);
  return {
    play(t) {
      steam(t);
      skewers.forEach(
        (o, i) =>
          (o.rotation.z = Math.PI * 2 * Math.max(0, Math.min(1, t * 4 - i))),
      );
    },
  };
}
function table(s: G, cloth: boolean) {
  const wood = cloth ? oak : walnut;
  for (const x of [-0.8, 0.8])
    for (const z of [-0.5, 0.5]) {
      b(s, wood, x, 0.55, z, 0.12, 1.1, 0.12);
      b(s, brass, x, 0.11, z, 0.13, 0.14, 0.13);
    }
  b(s, wood, 0, 1, 0, 2.04, 0.21, 1.39);
  b(s, brass, 0, 1.08, 0, 2.1, 0.04, 1.43);
  for (let i = -3; i <= 3; i++)
    b(
      s,
      i % 2 ? wood : cloth ? 0xbb7752 : 0x794334,
      i * 0.305,
      1.16,
      0,
      0.301,
      0.13,
      1.52,
    );
  // Short broken grain lines along the planks, including on the exposed ends.
  for (let i = -3; i <= 3; i++)
    for (let j = 0; j < 5; j++) {
      const n = Math.sin(i * 5 + j * 17);
      const z = (j - 2) * 0.29;
      b(
        s,
        cloth ? 0x964d32 : 0x542e2a,
        i * 0.305 + 0.095 * n,
        1.226,
        z,
        0.009,
        0.003,
        0.11 + 0.06 * n,
      ).rotation.y = 0.047 * n;
    }
  for (const sign of [-1, 1]) {
    const z = sign * 1.12;
    for (const x of [-0.34, 0.34]) {
      for (const d of [-0.28, 0.28])
        b(s, wood, x, 0.3, z + d, 0.075, 0.6, 0.075);
      b(s, wood, x, 0.97, z + 0.28 * sign, 0.075, 0.99, 0.075);
    }
    b(s, wood, 0, 0.55, z, 0.83, 0.1, 0.71);
    b(s, cloth ? enamel : coral, 0, 0.65, z, 0.8, 0.13, 0.67);
    for (let i = 0; i < 3; i++)
      b(s, wood, 0, 1.11 + i * 0.16, z + 0.28 * sign, 0.77, 0.105, 0.07);
  }
}
export function dining(g: T.Group): Parts {
  detail(g, "dining", (s) => {
    table(s, true);
    b(s, cream, 0, 1.24, 0, 2.17, 0.025, 0.47);
    for (let i = -4; i <= 4; i++) {
      const x = i * 0.21;
      b(
        s,
        i % 2 ? enamel : coral,
        x,
        1.256,
        0,
        0.103,
        0.006,
        0.103,
      ).rotation.y = Math.PI / 4;
      b(s, cream, x, 1.261, 0, 0.047, 0.006, 0.047).rotation.y = Math.PI / 4;
    }
    for (const z of [-0.19, 0.19]) b(s, coral, 0, 1.257, z, 2.17, 0.01, 0.03);
    for (const sign of [-1, 1]) {
      b(s, cream, 1.073 * sign, 1.04, 0, 0.021, 0.42, 0.47);
      for (const z of [-0.19, 0.19])
        b(s, coral, 1.09 * sign, 1.04, z, 0.02, 0.42, 0.03);
      const z = sign * 0.455;
      disc(s, cream, 0, 1.25, z, 0.295, 0.042);
      rim(s, enamel, 0, 1.279, z, 0.247);
      disc(s, enamel, 0.56 * sign, 1.35, z, 0.11, 0.21);
      disc(s, walnut, 0.56 * sign, 1.46, z, 0.084, 0.012);
      b(s, brass, -0.37 * sign, 1.26, z, 0.037, 0.03, 0.44);
      for (let i = -1; i <= 1; i++)
        b(
          s,
          brass,
          -0.37 * sign + 0.03 * i,
          1.26,
          z - 0.2 * sign,
          0.017,
          0.024,
          0.12,
        );
    }
    ball(s, enamel, -0.77, 1.42, 0, 0.155, 0.19, 0.155);
    for (let i = -1; i <= 1; i++) {
      b(s, 0x416b36, -0.77 + i * 0.064, 1.67, 0, 0.026, 0.4, 0.026).rotation.z =
        -i * 0.37;
      ball(
        s,
        i ? coral : brass,
        -0.77 + i * 0.15,
        1.85 - Math.abs(i) * 0.06,
        0,
        0.106,
        0.103,
        0.09,
      );
    }
  });
  const food = group(g);
  for (const z of [-0.455, 0.455])
    for (let i = 0; i < 5; i++)
      ball(
        food,
        [coral, brass, mint, oak, cream][i],
        0.11 * Math.sin(i * 1.3),
        1.32,
        z + 0.1 * Math.cos(i * 1.3),
        0.088,
        0.073,
        0.08,
      );
  food.visible = false;
  return {
    play(t) {
      food.visible = t > 0 && t < 1;
      food.scale.x = 1 - 0.8 * t;
    },
  };
}
export function chess(g: T.Group): Parts {
  detail(g, "chess", (s) => {
    table(s, false);
    b(s, brass, 0, 1.26, 0, 1.39, 0.07, 1.39);
    for (let x = 0; x < 8; x++)
      for (let z = 0; z < 8; z++)
        b(
          s,
          (x + z) % 2 ? cream : enamel,
          (x - 3.5) * 0.16,
          1.31,
          (z - 3.5) * 0.16,
          0.16,
          0.032,
          0.16,
        );
    for (const x of [-0.82, 0.82]) {
      b(s, dark, x, 1.34, 0, 0.18, 0.2, 0.47);
      for (const z of [-0.11, 0.11]) disc(s, cream, x, 1.45, z, 0.06, 0.02);
    }
  });
  const moving: T.Group[] = [];
  function piece(s: G, x: number, z: number, side: number, pawn: boolean) {
    const c = side === 1 ? 0xffdeaa : 0x392331;
    disc(s, c, x, 1.35, z, 0.065, 0.042);
    disc(s, c, x, 1.41, z, 0.033, pawn ? 0.09 : 0.16);
    if (pawn) ball(s, c, x, 1.47, z, 0.051, 0.05, 0.051);
    else if (Math.abs(x) > 0.5) b(s, c, x, 1.5, z, 0.101, 0.064, 0.095);
    else if (Math.abs(x) > 0.36)
      b(s, c, x, 1.51, z, 0.07, 0.107, 0.112).rotation.x = side * 0.52;
    else {
      ball(s, c, x, 1.51, z, 0.054, 0.076, 0.054);
      if (Math.abs(x) < 0.1) disc(s, c, x, 1.61, z, 0.025, 0.07);
    }
  }
  detail(g, "pieces", (s) => {
    for (const sign of [-1, 1])
      for (let i = 0; i < 8; i++) {
        piece(s, (i - 3.5) * 0.16, sign * 0.56, sign, false);
        if (i < 2 || i > 5) piece(s, (i - 3.5) * 0.16, sign * 0.4, sign, true);
      }
  });
  for (const i of [4, 3, 2, 5])
    for (const sign of [1, -1]) {
      const p = group(g, (i - 3.5) * 0.16, 0, sign * 0.4);
      piece(p, 0, 0, sign, true);
      moving.push(p);
    }
  return {
    play(t) {
      moving.forEach((p, i) => {
        const f = Math.min(1, Math.max(0, t * 8 - i));
        p.position.y = Math.sin(f * Math.PI) * 0.19;
        p.position.z = (i % 2 ? -1 : 1) * (0.4 - (i < 2 ? 0.32 : 0.16) * f);
      });
    },
  };
}
export function guitar(g: T.Group): Parts {
  detail(g, "stand", (s) => {
    for (const x of [-0.32, 0.32]) b(s, dark, x, 0.09, 0, 0.082, 0.12, 0.84);
    b(s, dark, 0, 0.75, -0.2, 0.08, 1.48, 0.09);
    b(s, brass, 0, 0.34, 0, 0.83, 0.08, 0.09);
  });
  const instrument = group(g);
  detail(instrument, "guitar", (s) => {
    for (const [y, r] of [
      [-0.145, 0.407],
      [0.22, 0.315],
    ]) {
      ball(s, walnut, 0, y, 0, r, 0.38, 0.139);
      ball(s, brass, 0, y, 0.042, r * 0.99, 0.366, 0.125);
      ball(s, 0xe48b3e, 0, y, 0.063, r * 0.945, 0.349, 0.114);
    }
    for(let j=0;j<5;j++)b(s,0xb76a31,(j-2)*.10,-.23,.181-.02*Math.abs(j-2),.008,.28,.008);
    b(s, walnut, 0, 0.87, 0.08, 0.137, 1.28, 0.125);
    b(s, dark, 0, 0.89, 0.149, 0.126, 1.19, 0.024);
    for (let i = 0; i < 12; i++)
      b(s, brass, 0, 0.43 + i * 0.086, 0.168, 0.133, 0.012, 0.012);
    b(s, oak, 0, 1.59, 0.082, 0.187, 0.34, 0.11);
    for (const x of [-0.118, 0.118])
      for (let i = 0; i < 3; i++)
        ball(s, cream, x, 1.49 + i * 0.1, 0.08, 0.041, 0.028, 0.033);
    ball(s, dark, 0, 0.094, 0.178, 0.128, 0.128, 0.01);
    rim(s, cream, 0, 0.094, 0.18, 0.132).rotation.x = 0;
    b(s, walnut, 0, -0.26, 0.182, 0.3, 0.066, 0.046);
    for (let i = 0; i < 6; i++)
      b(s, cream, (i - 2.5) * 0.018, 0.63, 0.198, 0.006, 1.78, 0.006);
  });
  function play(t: number, _?: unknown, body?: G) {
    if (!body || !t) {
      if (instrument.parent !== g) g.add(instrument);
      instrument.position.set(0, 0.73, 0);
      instrument.rotation.set(-0.08, 0, -0.13);
      instrument.scale.setScalar(1);
    } else {
      if (instrument.parent !== body) body.add(instrument);
      instrument.position.set(-0.25, 1.08, 0.41);
      instrument.rotation.set(-0.12, 0, -1.18 + 0.05 * Math.sin(t * 28));
      instrument.scale.setScalar(0.75);
    }
  }
  play(0);
  return { play };
}
