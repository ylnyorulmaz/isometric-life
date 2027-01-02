import * as THREE from "three";
import { ball, box, group, oak, cream, dark } from "./shapes.ts";

const jade = 0x24655c,
  brass = 0xd99342,
  coral = 0xe15e43;
function cabinet(g: THREE.Group, width: number) {
  for (const x of [-1, 1])
    for (const z of [-0.29, 0.29])
      box(g, dark, x * (width / 2 - 0.18), 0.18, z, 0.12, 0.36, 0.12);
  box(g, oak, 0, 0.49, 0, width, 0.48, 0.84);
  for (const side of [-1, 1]) {
    box(g, jade, side * width * 0.24, 0.49, 0.427, width * 0.46, 0.38, 0.04);
    ball(g, brass, side * 0.14, 0.49, 0.47, 0.05, 0.05, 0.03);
  }
  box(g, cream, 0, 0.76, 0, width + 0.05, 0.08, 0.91);
}

// Three original miniature illustrations shared by all sets. The player
// switches the mesh material, with no network request or live video decoder.
function picture(channel: number) {
  const pixels = new Uint8Array(64 * 36 * 4);
  function rect(x: number, y: number, w: number, h: number, color: number) {
    for (let j = y; j < y + h; j++)
      for (let i = x; i < x + w; i++)
        pixels.set(
          [color >> 16, (color >> 8) & 255, color & 255, 255],
          ((35 - j) * 64 + i) * 4,
        );
  }
  function disc(x: number, y: number, r: number, c: number) {
    for (let i = -r; i <= r; i++) {
      const dx = Math.floor(Math.sqrt(r * r - i * i));
      rect(x - dx, y + i, 2 * dx + 1, 1, c);
    }
  }
  if (channel === 0) {
    rect(0, 0, 64, 36, 0xf18471);
    disc(43, 14, 10, 0xffdc80);
    rect(0, 21, 64, 15, 0x26618a);
    for (let i = 0; i < 8; i++) rect(39 + (i % 3), 21 + i, 10 - i, 1, 0xffb17e);
    for (let i = 0; i < 17; i++) rect(23 - i, 6 + i, i + 1, 1, cream);
    rect(9, 24, 24, 3, dark);
    rect(13, 27, 16, 2, dark);
    rect(0, 0, 64, 3, 0x18253f);
    rect(0, 33, 64, 3, 0x18253f);
  } else if (channel === 1) {
    rect(0, 0, 64, 36, 0x55d4c7);
    for (const x of [17, 47]) disc(x, 9, 7, 0xff8931);
    disc(32, 18, 17, 0xffae45);
    for (const x of [25, 39]) {
      disc(x, 16, 5, cream);
      disc(x + 1, 16, 3, dark);
    }
    disc(32, 25, 6, cream);
    rect(29, 22, 7, 3, dark);
    for (const x of [4, 52]) rect(x, 25, 8, 2, cream);
  } else {
    rect(0, 0, 64, 36, 0x693b85);
    rect(30, 0, 4, 36, 0xf56e82);
    for (const x of [15, 49]) {
      disc(x, 12, 10, dark);
      disc(x, 14, 8, x === 15 ? 0xe39669 : 0xffc48f);
      for (const off of [-3, 3]) rect(x + off, 13, 2, 2, dark);
      rect(x - 2, 18, 5, 1, dark);
      disc(x, 28, 7, x === 15 ? 0x68e0cd : 0xffb248);
    }
    rect(0, 28, 64, 8, 0xde365e);
    rect(6, 31, 23, 2, cream);
    rect(33, 31, 11, 2, cream);
  }
  const map = new THREE.DataTexture(pixels, 64, 36);
  map.colorSpace = THREE.SRGBColorSpace;
  map.needsUpdate = true;
  return new THREE.MeshBasicMaterial({ map });
}
const shows = [0, 1, 2].map(picture);
const off = new THREE.MeshBasicMaterial({ color: 0x203139 });
const panel = new THREE.PlaneGeometry(2.58, 1.45);
export function tv(g: THREE.Group) {
  cabinet(g, 2.86);
  box(g, dark, 0, 0.91, 0, 0.68, 0.25, 0.23);
  box(g, 0x2e292e, 0, 1.83, 0, 2.75, 1.64, 0.19);
  const screen = new THREE.Mesh(panel, off);
  screen.position.set(0, 1.84, 0.099);
  g.add(screen);
  let current = -1;
  return {
    television: {
      get channel() {
        return current;
      },
      tune(index: number) {
        current = shows[index] ? index : -1;
        screen.material = shows[current] ?? off;
      },
    },
  };
}

export function shower(g: THREE.Group) {
  box(g, cream, 0, 0.1, 0, 1.94, 0.2, 1.93);
  box(g, 0x89c6be, 0, 1.48, -0.9, 1.91, 2.8, 0.1);
  box(g, 0x478783, -0.9, 1.48, 0, 0.1, 2.8, 1.91);
  for (const x of [-0.91, 0.91]) {
    box(g, brass, x, 1.5, 0.91, 0.06, 2.8, 0.06);
    box(g, cream, x, 2.9, 0, 0.08, 0.09, 1.93);
  }
  box(g, brass, 0, 2.9, 0.91, 1.91, 0.09, 0.08);
  box(g, jade, 0, 1.87, -0.79, 0.08, 1.63, 0.09);
  box(g, jade, 0, 2.66, -0.52, 0.08, 0.08, 0.58);
  ball(g, brass, 0, 2.59, -0.24, 0.3, 0.085, 0.3);
  for (const x of [-0.18, 0.18])
    ball(g, cream, x, 1.17, -0.77, 0.09, 0.09, 0.09);
  box(g, 0x579f9a, -0.52, 0.64, 0.87, 0.73, 0.92, 0.07);
  box(g, cream, -0.52, 1.12, 0.87, 0.75, 0.06, 0.08);
  return {};
}

export function aquarium(g: THREE.Group) {
  cabinet(g, 1.86);
  box(g, 0x267f8d, 0, 1.36, -0.36, 1.84, 1.12, 0.06);
  for (const x of [-0.9, 0.9]) box(g, jade, x, 1.36, 0, 0.05, 1.13, 0.8);
  box(g, dark, 0, 1.95, 0, 1.91, 0.12, 0.86);
  box(g, brass, 0, 0.87, 0, 1.8, 0.13, 0.74);
  for (const x of [-0.71, -0.55, 0.7])
    ball(g, 0x58b66c, x, 1.13, 0, 0.09, 0.34, 0.09).rotation.z = x * 0.35;
  const fishGroups:THREE.Group[]=[];
  for (const side of [-1, 1]) {
    const fish = group(g, 0.31 * side, 1.4 + side * 0.19, 0.12);
    fishGroups.push(fish);
    fish.rotation.y = side === 1 ? 0 : Math.PI;
    ball(fish, side === 1 ? coral : brass, 0, 0, 0, 0.21, 0.135, 0.09);
    box(fish, cream, -0.21, 0, 0, 0.12, 0.12, 0.03).rotation.z = 0.79;
    for (const z of [-0.08, 0.08])
      ball(fish, dark, 0.09, 0.03, z, 0.025, 0.025, 0.025);
  }
  // Two small fish swim along opposite paths, with no allocations per tick.
  return {animate(t:number){
    for(let i=0;i<fishGroups.length;i++){
      const fish=fishGroups[i],side=i?1:-1,phase=t*4*Math.PI+i*Math.PI;
      fish.position.set(.31*side+(t?.17*Math.sin(phase):0),1.4+side*.19+(t?.04*Math.sin(phase*2):0),.12+(t?.07*Math.sin(phase):0));
      fish.rotation.y=t===0?(side===1?0:Math.PI):Math.cos(phase)<0?Math.PI:0;
    }
  }};
}

export function tea(g: THREE.Group) {
  cabinet(g, 1.84);
  for (const [y, r] of [
    [1.05, 0.31],
    [1.46, 0.22],
  ]) {
    ball(g, coral, -0.32, y, 0, r, 0.23, r);
    ball(g, dark, 0.01, y, 0, 0.11, 0.14, 0.055);
    box(g, coral, -0.62, y + 0.07, 0, 0.33, 0.08, 0.09).rotation.z = -0.52;
  }
  ball(g, brass, -0.32, 1.71, 0, 0.09, 0.07, 0.09);
  for (const x of [0.35, 0.7]) {
    ball(g, cream, x, 0.83, 0.16, 0.16, 0.03, 0.16);
    ball(g, 0x91412c, x, 0.97, 0.16, 0.1, 0.15, 0.1);
  }
  return {};
}
