import * as THREE from "three";
import { ball, group, shape, cream } from "./shapes.ts";
import { colorOf, hairColors, outfitOf, skinTones, type Look } from "./look.ts";

// Horizontal elliptical sections, in local joint coordinates. +Z is forward.
type Section = [y: number, width: number, depth: number, forward?: number];
function profile(...rows: Section[]) {
  const vertices: number[] = [],
    indices: number[] = [],
    sides = 16;
  rows.forEach(([y, w, d, z = 0], r) => {
    for (let i = 0; i < sides; i++) {
      const a = (i * 2 * Math.PI) / sides;
      vertices.push(w * Math.sin(a), y, z + d * Math.cos(a));
      if (r) {
        const u = (r - 1) * sides + i,
          v = (r - 1) * sides + ((i + 1) % sides);
        indices.push(u, v, u + sides, v, v + sides, u + sides);
      }
    }
  });
  const last = (rows.length - 1) * sides;
  for (let i = 1; i < sides - 1; i++)
    indices.push(0, i + 1, i, last, last + i, last + i + 1);
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(vertices, 3));
  g.setIndex(indices);
  g.computeVertexNormals();
  return g;
}
const torso = profile(
  [0.948, 0.269, 0.194],
  [0.975, 0.276, 0.194],
  [1.065, 0.236, 0.168],
  [1.16, 0.205, 0.145],
  [1.34, 0.25, 0.177, 0.012],
  [1.45, 0.269, 0.156],
  [1.51, 0.235, 0.136],
  [1.557, 0.107, 0.094],
);
// Opaque terrycloth wrap: generous coverage, rolled edge and overlapping fold.
const towelWrap = profile(
  [0.86, 0.278, 0.203], [0.94, 0.286, 0.207],
  [1.10, 0.26, 0.192], [1.34, 0.28, 0.196, 0.008],
  [1.48, 0.291, 0.177], [1.53, 0.249, 0.151],
);
const towelEdge = profile(
  [1.465, 0.293, 0.18], [1.49, 0.296, 0.18], [1.525, 0.258, 0.157],
);
const towelBottom = profile(
  [0.86, 0.279, 0.205], [0.89, 0.287, 0.21], [0.915, 0.287, 0.21],
);
const hem = profile(
  [0.929, 0.26, 0.18],
  [0.939, 0.275, 0.196],
  [0.969, 0.276, 0.196],
);
const thigh = profile(
  [-0.49, 0.081, 0.087],
  [-0.439, 0.102, 0.107],
  [-0.24, 0.107, 0.122],
  [-0.06, 0.121, 0.14],
  [0.045, 0.103, 0.114],
  [0.09, 0.071, 0.08],
);
const calf = profile(
  [-0.392, 0.072, 0.084],
  [-0.36, 0.086, 0.093],
  [-0.203, 0.1, 0.112, -0.015],
  [-0.06, 0.095, 0.101],
  [0.022, 0.096, 0.1],
  [0.063, 0.066, 0.075],
);
const sleeve = profile(
  [-0.248, 0.087, 0.09],
  [-0.213, 0.097, 0.102],
  [-0.02, 0.11, 0.12],
  [0.046, 0.096, 0.107],
  [0.082, 0.066, 0.079],
  [0.097, 0.027, 0.034],
);
const forearm = profile(
  [-0.307, 0.05, 0.054],
  [-0.22, 0.058, 0.063],
  [-0.1, 0.079, 0.082],
  [-0.018, 0.075, 0.078],
  [0.05, 0.051, 0.058],
);
const shoe = profile(
  [-0.473, 0.093, 0.164, 0.064],
  [-0.445, 0.103, 0.183, 0.071],
  [-0.396, 0.102, 0.173, 0.064],
  [-0.37, 0.094, 0.137, 0.034],
  [-0.333, 0.079, 0.092],
);
const sole = profile(
  [-0.5, 0.088, 0.161, 0.072],
  [-0.487, 0.105, 0.184, 0.071],
  [-0.451, 0.105, 0.185, 0.071],
  [-0.443, 0.1, 0.175, 0.071],
);
const face = profile(
  [-0.278, 0.063, 0.092, 0.057],
  [-0.252, 0.137, 0.157, 0.043],
  [-0.168, 0.23, 0.209, 0.026],
  [-0.067, 0.277, 0.248, 0.01],
  [0.075, 0.28, 0.251],
  [0.17, 0.255, 0.225],
  [0.248, 0.18, 0.172],
  [0.29, 0.072, 0.085],
);
const smile = new THREE.TubeGeometry(
  new THREE.QuadraticBezierCurve3(
    new THREE.Vector3(-0.062, 0, -0.005),
    new THREE.Vector3(0, -0.039, 0.012),
    new THREE.Vector3(0.062, 0, -0.005),
  ),
  8,
  0.009,
  5,
  false,
);
const orb = new THREE.SphereGeometry(1, 12, 8);
const shade = (hex: number, n: number) =>
  new THREE.Color(hex).multiplyScalar(n).getHex();
const matte = new THREE.MeshStandardMaterial({
  vertexColors: true,
  roughness: 0.86,
});

// The face stays in one draw call. Relative blend shapes affect only the
// mouth and eyebrows, so all hair and skin variants use the same expressions.
function faceTargets(
  geometry: THREE.BufferGeometry,
  ranges: { start: number; end: number; name: string }[],
) {
  const pos = geometry.getAttribute("position");
  const frown = new Float32Array(pos.count * 3),
    speech = new Float32Array(pos.count * 3),
    brows = new Float32Array(pos.count * 3);
  for (const { start, end, name } of ranges)
    for (let i = start; i < end; i++) {
      const x = pos.getX(i),
        y = pos.getY(i);
      const j = i * 3 + 1;
      if (name === "brow") {
        // Positive values pinch the inner ends downward, negative values lift them.
        brows[j] = (Math.abs(x) - 0.106) * 0.55 - 0.012;
      } else if (name === "mouth") {
        const middle = Math.max(0, 1 - (x / 0.062) ** 2);
        frown[j] = 0.043 * middle - 0.026;
        speech[j] = (y + 0.15 + 0.0195 * middle) * 2.3 - 0.006;
        speech[i * 3 + 2] = 0.009;
      }
    }
  geometry.morphTargetsRelative = true;
  geometry.morphAttributes.position = [frown, speech, brows].map(
    (data) => new THREE.BufferAttribute(data, 3),
  );
}

// Bake rigid details into one draw per joint. Never combine moving joints or props.
function batch(part: THREE.Group, owned: THREE.BufferGeometry[]) {
  const meshes = part.children.filter(
    (
      child,
    ): child is THREE.Mesh<THREE.BufferGeometry, THREE.MeshStandardMaterial> =>
      child instanceof THREE.Mesh,
  );
  if (meshes.length < 2) return;
  const positions: number[] = [],
    colors: number[] = [],
    indices: number[] = [];
  const ranges: { start: number; end: number; name: string }[] = [];
  const v = new THREE.Vector3();
  for (const mesh of meshes) {
    mesh.updateMatrix();
    const offset = positions.length / 3;
    const p = mesh.geometry.getAttribute("position"),
      index = mesh.geometry.index!;
    for (let i = 0; i < p.count; i++) {
      v.fromBufferAttribute(p, i).applyMatrix4(mesh.matrix);
      positions.push(v.x, v.y, v.z);
      const c = mesh.material.color;
      colors.push(c.r, c.g, c.b);
    }
    if (mesh.name)
      ranges.push({ name: mesh.name, start: offset, end: offset + p.count });
    for (let i = 0; i < index.count; i++) indices.push(index.getX(i) + offset);
    part.remove(mesh);
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute("color", new THREE.Float32BufferAttribute(colors, 3));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  if (ranges.length) faceTargets(geo, ranges);
  owned.push(geo);
  const baked = new THREE.Mesh(geo, matte);
  baked.castShadow = baked.receiveShadow = true;
  part.add(baked);
  return baked;
}
export const HIP = 0.92;
export const THIGH_LENGTH = 0.447,
  SHIN_LENGTH = 0.377;
export const phoneAnchor = new THREE.Vector3(0.348, 1.784, 0.057);
export function anatomy(body: THREE.Group, look: Look) {
  const skin = colorOf(skinTones, look.skin),
    hair = colorOf(hairColors, look.hairColor),
    outfit = outfitOf(look.outfit);
  const legs: THREE.Group[] = [],
    knees: THREE.Group[] = [],
    ankles: THREE.Group[] = [],
    arms: THREE.Group[] = [],
    elbows: THREE.Group[] = [];
  const owned: THREE.BufferGeometry[] = [];
  const width =
    look.frame === "ince" ? 0.88 : look.frame === "genis" ? 1.14 : 1;
  const height =
    look.height === "kisa" ? 0.93 : look.height === "uzun" ? 1.07 : 1;
  body.scale.y = height;
  const spine = group(body, 0, HIP, 0);
  const upper = group(spine, 0, -HIP, 0);
  const trim = shade(outfit.top, 0.62);
  const oval = (
    parent: THREE.Group,
    c: number,
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    d: number,
  ) => shape(parent, orb, c, x, y, z, w, h, d);
  const piece = (
    parent: THREE.Group,
    g: THREE.BufferGeometry,
    c: number,
    w = 1,
    d = w,
  ) => shape(parent, g, c, 0, 0, 0, w, 1, d);
  oval(
    upper,
    outfit.legs,
    0,
    0.927,
    -0.012,
    0.239 * width,
    0.135,
    0.169 * width,
  );
  piece(upper, torso, outfit.top, width);
  piece(upper, hem, trim, width);
  oval(upper, skin, 0, 1.598, 0, 0.095, 0.16, 0.09);
  oval(upper, trim, 0, 1.536, 0, 0.158, 0.037, 0.126);
  oval(upper, skin, 0, 1.557, 0, 0.119, 0.03, 0.102);
  // The waist and sleeve widths vary independently of head and hand size.
  for (const s of [-1, 1]) {
    const leg = group(body, s * 0.126 * width, HIP, 0),
      knee = group(leg, 0, -THIGH_LENGTH, 0);
    const ankle = group(knee, 0, -SHIN_LENGTH, 0);
    const foot = group(ankle, 0, SHIN_LENGTH, 0);
    ankles.push(ankle);
    const arm = group(upper, s * 0.277 * width, 1.43, 0),
      elbow = group(arm, 0, -0.349, 0);
    legs.push(leg);
    knees.push(knee);
    arms.push(arm);
    elbows.push(elbow);
    piece(leg, thigh, outfit.legs, width);
    piece(knee, calf, outfit.legs, width);
    piece(foot, shoe, cream);
    piece(foot, sole, 0xa87551);
    oval(foot, trim, 0, -0.386, 0.165, 0.084, 0.016, 0.026);
    batch(foot, owned);
    piece(arm, sleeve, outfit.sleeve, width);
    oval(arm, trim, 0, -0.232, 0, 0.097 * width, 0.024, 0.102 * width);
    oval(arm, skin, 0, -0.277, 0, 0.076 * width, 0.137, 0.079 * width);
    const long = look.outfit === "yesil" || look.outfit === "mor";
    piece(elbow, forearm, long ? outfit.sleeve : skin, long ? 1.22 : width);
    if (long) {
      oval(
        arm,
        outfit.sleeve,
        0,
        -0.273,
        0,
        0.087 * width,
        0.152,
        0.091 * width,
      );
      oval(elbow, trim, 0, -0.275, 0, 0.074, 0.032, 0.073);
    }
    oval(elbow, skin, 0, -0.347, 0.018, 0.063, 0.096, 0.075);
    oval(elbow, skin, -s * 0.044, -0.324, 0.072, 0.031, 0.054, 0.031);
  }
  const head = group(upper, 0, 1.86, 0.01);
  piece(head, face, skin);
  const eyes: THREE.Group[] = [];
  const rose = new THREE.Color(skin)
    .lerp(new THREE.Color(0xdb6350), 0.34)
    .getHex();
  for (const s of [-1, 1]) {
    oval(head, skin, 0.273 * s, -0.031, 0, 0.054, 0.083, 0.052);
    oval(head, rose, 0.296 * s, -0.033, 0.034, 0.026, 0.046, 0.019);
    const eye = group(head, 0.105 * s, -0.023, 0.24);
    eye.rotation.y = s * 0.33;
    eye.scale.y = 0.061;
    oval(eye, 0x33242b, 0, 0, 0, 0.032, 0.715, 0.018);
    oval(eye, 0xfff9e4, -0.008, 0.22, 0.016, 0.009, 0.147, 0.006);
    eyes.push(eye);
    const brow = oval(
      head,
      shade(hair, 0.52),
      s * 0.106,
      0.057,
      0.236,
      0.062,
      0.013,
      0.012,
    );
    brow.name = "brow";
    brow.rotation.y = 0.36 * s;
    brow.rotation.z = -s * 0.09;
    oval(head, rose, s * 0.16, -0.093, 0.208, 0.044, 0.021, 0.011).rotation.y =
      s * 0.63;
  }
  oval(head, shade(skin, 0.87), 0, -0.079, 0.255, 0.033, 0.033, 0.036);
  shape(head, smile, 0x813e37, 0, -0.15, 0.243, 1, 1, 1).name = "mouth";
  // Sculpt a swept hairline, a layered crown and a separate nape.
  ball(head, hair, 0, 0.1, -0.069, 0.311, 0.264, 0.273);
  oval(head, hair, 0, -0.028, -0.143, 0.282, 0.223, 0.167);
  for (const s of [-1, 1]) {
    oval(head, hair, s * 0.249, 0.099, 0.039, 0.059, 0.151, 0.123).rotation.z =
      0.19 * s;
    const lock = oval(head, hair, s * 0.161, 0.205, 0.156, 0.152, 0.097, 0.121);
    lock.rotation.z = -s * 0.49;
  }
  const short = look.hair === "kisa";
  const fringe = oval(
    head,
    hair,
    short ? 0.056 : -0.048,
    0.229,
    0.174,
    0.213,
    0.1,
    0.123,
  );
  fringe.rotation.z = short ? -0.27 : 0.24;
  const highlight = shade(hair, 1.18);
  oval(
    head,
    highlight,
    short ? 0.056 : -0.056,
    0.268,
    0.191,
    0.174,
    0.048,
    0.097,
  ).rotation.z = short ? -0.26 : 0.23;
  if (look.hair === "topuz") {
    oval(head, trim, 0, 0.31, -0.123, 0.13, 0.05, 0.121);
    ball(head, hair, 0, 0.41, -0.144, 0.179, 0.147, 0.172);
    oval(head, highlight, -0.034, 0.465, -0.115, 0.132, 0.085, 0.127);
  } else if (look.hair === "uzun") {
    for (const s of [-1, 1]) {
      oval(
        head,
        hair,
        s * 0.181,
        -0.169,
        -0.153,
        0.137,
        0.316,
        0.151,
      ).rotation.z = s * 0.18;
      oval(
        head,
        highlight,
        s * 0.246,
        -0.12,
        -0.088,
        0.063,
        0.26,
        0.095,
      ).rotation.z = s * 0.15;
    }
    oval(head, hair, 0, -0.155, -0.207, 0.25, 0.324, 0.129);
    oval(head, hair, -0.247, -0.125, 0.081, 0.062, 0.313, 0.082).rotation.z =
      -0.09;
    oval(
      head,
      highlight,
      -0.268,
      -0.305,
      0.119,
      0.045,
      0.169,
      0.055,
    ).rotation.z = -0.2;
  } else {
    for (let i = 0; i < 3; i++) {
      oval(
        head,
        i === 1 ? highlight : hair,
        -0.134 + 0.107 * i,
        0.297,
        0.061 + 0.038 * i,
        0.092,
        0.127,
        0.13,
      ).rotation.z = -0.72;
    }
  }
  const expression = batch(head, owned)!.morphTargetInfluences!;
  for (const joint of [upper, ...eyes, ...legs, ...knees, ...arms, ...elbows])
    batch(joint, owned);
  // Alternate bath outfit is built once, not per pose. Keep the everyday
  // outfit batches intact so leaving/cancelling a bath is an exact reset.
  const normal: THREE.Object3D[] = [], bathing: THREE.Group[] = [];
  const replace = (joint: THREE.Group) => {
    normal.push(...joint.children.filter(child => child instanceof THREE.Mesh));
    const alternate = group(joint);
    alternate.visible = false;
    bathing.push(alternate);
    return alternate;
  };
  const towel = replace(upper);
  const cloth = 0xfff3dc, seam = 0xc2d8cf;
  piece(towel, towelWrap, cloth, width);
  piece(towel, towelEdge, seam, width);
  piece(towel, towelBottom, seam, width);
  oval(towel, cloth, .125 * width, 1.21, .182 * width, .065 * width, .29, .035).rotation.z = -.16;
  oval(towel, skin, 0, 1.598, 0, .095, .16, .09);
  for (let i = 0; i < 2; i++) {
    const arm = replace(arms[i]), elbow = replace(elbows[i]);
    piece(arm, sleeve, skin, width);
    piece(elbow, forearm, skin, width);
    oval(elbow, skin, 0, -.347, .018, .063, .096, .075);
    oval(elbow, skin, (i ? -1 : 1) * .044, -.324, .072, .031, .054, .031);
    piece(replace(legs[i]), thigh, cloth, width);
    piece(replace(knees[i]), calf, skin, width);
    const foot = ankles[i].children[0] as THREE.Group;
    const bathFoot = replace(foot);
    oval(bathFoot, skin, 0, -.43, .065, .090, .066, .155);
  }
  let inBath = false;
  function setBathwear(on: boolean) {
    if (on === inBath) return;
    inBath = on;
    for (const mesh of normal) mesh.visible = !on;
    for (const alternate of bathing) alternate.visible = on;
  }
  return {
    expression,
    setBathwear,
    spine,
    ankles,
    legs,
    knees,
    arms,
    elbows,
    eyes,
    head,
    height,
    dispose: () => owned.forEach((g) => g.dispose()),
  };
}
