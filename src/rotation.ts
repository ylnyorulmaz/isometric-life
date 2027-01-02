import type { Cell, Rect } from "./catalog.ts";
export type Turn = 0 | 1 | 2 | 3;
export function readTurn(value: unknown): Turn {
  return value === 1 || value === 2 || value === 3 ? value : 0;
}
export const rotateTurn = (rot: Turn): Turn => ((rot + 1) % 4) as Turn;
export const swapsAxes = (rot: Turn) => rot % 2 === 1;
// Model local +Z is its front; clockwise quarter-turns match Three.js Y rotation.
export function toWorld(x: number, z: number, turn: Turn): Cell {
  switch (turn) {
    case 1: return [z, -x];
    case 2: return [-x, -z];
    case 3: return [-z, x];
    default: return [x, z];
  }
}
export function toLocal(x: number, z: number, turn: Turn): Cell {
  return toWorld(x, z, ((4 - turn) % 4) as Turn);
}
export function localSize(item: Rect & {rot: Turn}): Cell {
  return swapsAxes(item.rot) ? [item.d,item.w] : [item.w,item.d];
}
// Integer tile coordinates, including cells immediately outside an item.
export function localCell(item: Rect & {rot: Turn}, cell: Cell): Cell {
  const [w,d]=localSize(item);
  const [x,z]=toLocal(cell[0]+.5-item.x-item.w/2,cell[1]+.5-item.z-item.d/2,item.rot);
  return [x+w/2-.5,z+d/2-.5];
}
