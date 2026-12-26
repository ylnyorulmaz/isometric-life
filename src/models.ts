import * as THREE from "three";
import { ball, box, shape, group, oak, cream, dark } from "./shapes.ts";
export const builders = {
  sofa(sofa: THREE.Group) {
    box(sofa, 0xc5543b, 0, 0.5, 0, 3.94, 0.74, 1.88);
    box(sofa, 0xd56649, 0, 1.18, -0.73, 3.9, 1.25, 0.45);
    for (const s of [-1, 1]) {
      box(sofa, 0xf18a61, s * 0.81, 0.92, 0.2, 1.58, 0.32, 1.35);
      box(sofa, 0xde694b, s * 1.78, 0.96, 0.12, 0.36, 0.78, 1.62);
      box(
        sofa,
        s === 1 ? cream : 0xffbf4b,
        s * 1.07,
        1.4,
        -0.24,
        0.78,
        0.73,
        0.33,
      ).rotation.z = s * 0.16;
    }
  },
  table(table: THREE.Group) {
    box(table, oak, 0, 0.81, 0, 2.88, 0.2, 1.82);
    for (const x of [-1.2, 1.2])
      for (const z of [-0.68, 0.68])
        box(table, dark, x, 0.38, z, 0.15, 0.76, 0.15);
    box(table, 0x367c79, 0.52, 0.98, 0.15, 0.78, 0.14, 0.96);
    box(table, cream, 0.52, 0.992, 0.16, 0.79, 0.07, 0.96);
  },
  shelf(shelf: THREE.Group) {
    box(shelf, 0x704633, 0, 1.32, -0.41, 2.96, 2.64, 0.14);
    for (const x of [-1.4, 1.4]) box(shelf, oak, x, 1.32, 0, 0.14, 2.64, 0.93);
    for (let i = 0; i < 4; i++) {
      box(shelf, oak, 0, 0.13 + i * 0.83, 0, 2.96, 0.15, 0.96);
      if (i < 3)
        for (let j = 0; j < 9; j++) {
          const h = 0.38 + ((i + j * 3) % 5) * 0.065;
          box(
            shelf,
            [cream, 0x368882, 0xe29442, 0xb44e38][(i + j) % 4],
            j * 0.28 - 1.12,
            0.21 + i * 0.83 + h / 2,
            0,
            0.24,
            h,
            0.63,
          );
        }
    }
  },
  plant(plant: THREE.Group) {
    shape(
      plant,
      new THREE.CylinderGeometry(0.64, 0.44, 1, 16),
      0xc06643,
      0,
      0.5,
      0,
      1,
      1,
      1,
    );
    for (let i = 0; i < 9; i++) {
      const stem = group(plant);
      stem.rotation.y = i * 2.4;
      ball(
        stem,
        i % 2 ? 0x458660 : 0x27694e,
        0.35,
        1.52 + i * 0.082,
        0,
        0.27,
        0.81,
        0.22,
      ).rotation.z = -0.49;
    }
  },
  stool(stool: THREE.Group) {
    box(stool, 0x245453, 0, 0.31, 0, 1.58, 0.52, 1.58);
    box(stool, 0x499e99, 0, 0.75, 0, 1.85, 0.58, 1.85);
    box(stool, 0x6dbab0, 0, 1.06, 0, 1.78, 0.09, 1.78);
  },
  fridge(g: THREE.Group) {
    g.rotation.y = Math.PI / 2;
    box(g, 0x447972, 0, 1.44, 0, 1.64, 2.86, 1.42);
    for (const [y, h] of [
      [1, 1.87],
      [2.42, 0.86],
    ]) {
      box(g, 0x8ccabd, 0, y, 0.73, 1.6, h, 0.17);
      box(g, cream, -0.59, y, 0.88, 0.09, 0.54, 0.09);
    }
    box(g, 0xffd06a, 0.21, 2.37, 0.84, 0.38, 0.35, 0.04).rotation.z = 0.2;
  },
  sink(g: THREE.Group) {
    box(g, oak, 0, 0.51, 0, 1.76, 1, 0.84);
    for (const x of [-0.44, 0.44]) {
      box(g, 0x548579, x, 0.53, 0.42, 0.83, 0.85, 0.05);
      ball(g, cream, x, 0.78, 0.47, 0.06, 0.06, 0.06);
    }
    box(g, cream, 0, 1.08, 0, 1.94, 0.18, 0.98);
    ball(g, 0x86bacc, 0, 1.17, 0, 0.64, 0.03, 0.34);
    box(g, dark, 0, 1.41, -0.36, 0.07, 0.54, 0.07);
    box(g, dark, 0, 1.66, -0.22, 0.07, 0.07, 0.32);
  },
  toilet(g: THREE.Group) {
    box(g, cream, 0, 0.97, -0.6, 0.94, 1.6, 0.53);
    box(g, 0x568984, 0, 1.8, -0.6, 0.99, 0.09, 0.59);
    box(g, cream, 0, 0.31, 0.18, 0.62, 0.6, 0.79);
    ball(g, cream, 0, 0.67, 0.21, 0.49, 0.39, 0.72);
    ball(g, 0x7da9a5, 0, 0.9, 0.21, 0.48, 0.14, 0.7);
    ball(g, cream, 0, 0.96, 0.21, 0.45, 0.12, 0.65);
  },
  phone(g: THREE.Group) {
    box(g, oak, 0, 0.55, 0, 0.84, 1.1, 0.83);
    box(g, 0xedc892, 0, 1.12, 0, 0.98, 0.1, 0.98);
    box(g, 0xcc4630, 0, 1.32, 0, 0.69, 0.31, 0.62);
    ball(g, cream, 0, 1.49, 0.1, 0.19, 0.03, 0.19);
    box(g, 0xa82a26, 0, 1.65, -0.15, 0.87, 0.16, 0.19);
    for (const x of [-0.33, 0.33])
      ball(g, 0xb33327, x, 1.59, -0.15, 0.14, 0.15, 0.16);
  },
};
