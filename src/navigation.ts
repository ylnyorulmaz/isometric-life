import PF from "pathfinding";
import { N, type Cell, type Rect } from "./catalog.ts";
import { wallBlocks, type Opening } from "./structure.ts";

export const gridFor = (
  lotW: number,
  lotD: number,
  layout: Rect[],
  walls: Set<string> = new Set(),
  openings: Opening[] = [],
) => {
  const grid = new PF.Grid(lotW, lotD);
  for (const { x, z, w, d } of layout)
    for (let a = x; a < x + w; a++)
      for (let b = z; b < z + d; b++) grid.setWalkableAt(a, b, false);
  for (let z = 0; z < lotD; z++)
    for (let x = 0; x < lotW; x++)
      if (wallBlocks(walls, openings, x, z))
        grid.setWalkableAt(x, z, false);
  return grid;
};

// Sekiz yönde gerçek mesafeye uygun octile sezgiseli.
const finder = new PF.AStarFinder({
  diagonalMovement: PF.DiagonalMovement.OnlyWhenNoObstacles,
  heuristic: (dx, dz) => Math.max(dx, dz) + (Math.SQRT2 - 1) * Math.min(dx, dz),
});

export function pathTo(
  grid: InstanceType<typeof PF.Grid>,
  from: Cell,
  goal: Cell,
) {
  if (!grid.isWalkableAt(...goal)) return [];
  return finder.findPath(...from, ...goal, grid.clone()) as Cell[];
}
export function shuffleLayout(
  lotW: number,
  lotD: number,
  items: Rect[],
  protectedCells: Cell[],
) {
  const next: Rect[] = [];

  for (const item of items) {
    const { w, d } = item,
      choices = [];
    for (let x = 1; x < lotW - w; x++)
      for (let z = 1; z < lotD - d; z++) {
        if (x === item.x && z === item.z) continue;
        if (
          protectedCells.some(
            ([a, b]) => a >= x - 1 && a <= x + w && b >= z - 1 && b <= z + d,
          )
        )
          continue;
        if (
          next.some(
            (o) =>
              x <= o.x + o.w && x + w >= o.x && z <= o.z + o.d && z + d >= o.z,
          )
        )
          continue;
        choices.push({ x, z, w, d });
      }
    if (!choices.length) return;
    next.push(choices[Math.floor(Math.random() * choices.length)]);
  }

  return next;
}
