import PF from "pathfinding";
import { N, type Cell, type Rect } from "./catalog.ts";
import { canCross, type StructureState } from "./structure.ts";

export const gridFor = (lotW: number, lotD: number, layout: Rect[]) => {
  const grid = new PF.Grid(lotW, lotD);
  for (const { x, z, w, d } of layout)
    for (let a = x; a < x + w; a++)
      for (let b = z; b < z + d; b++) grid.setWalkableAt(a, b, false);
  return grid;
};

const finder = new PF.AStarFinder({
  diagonalMovement: PF.DiagonalMovement.OnlyWhenNoObstacles,
  heuristic: (dx, dz) => Math.max(dx, dz) + (Math.SQRT2 - 1) * Math.min(dx, dz),
});

export type PathContext = {
  lotW: number;
  lotD: number;
  structure: StructureState;
};

function neighbors(cell: Cell, ctx: PathContext): Cell[] {
  const [x, z] = cell;
  const next: Cell[] = [];
  const cardinals: Cell[] = [
    [x + 1, z],
    [x - 1, z],
    [x, z + 1],
    [x, z - 1],
  ];
  const diagonals: [Cell, Cell, Cell][] = [
    [
      [x + 1, z],
      [x, z + 1],
      [x + 1, z + 1],
    ],
    [
      [x - 1, z],
      [x, z + 1],
      [x - 1, z + 1],
    ],
    [
      [x + 1, z],
      [x, z - 1],
      [x + 1, z - 1],
    ],
    [
      [x - 1, z],
      [x, z - 1],
      [x - 1, z - 1],
    ],
  ];
  const { lotW, lotD } = ctx;
  for (const [nx, nz] of cardinals) {
    if (nx < 0 || nz < 0 || nx >= lotW || nz >= lotD) continue;
    if (!canCross(cell, [nx, nz], lotW, lotD, ctx.structure)) continue;
    next.push([nx, nz]);
  }
  for (const [a, b, target] of diagonals) {
    const [tx, tz] = target;
    if (tx < 0 || tz < 0 || tx >= lotW || tz >= lotD) continue;
    if (!canCross(cell, a, lotW, lotD, ctx.structure)) continue;
    if (!canCross(cell, b, lotW, lotD, ctx.structure)) continue;
    if (!canCross(a, target, lotW, lotD, ctx.structure)) continue;
    next.push(target);
  }
  return next;
}

function pathWithEdges(
  grid: InstanceType<typeof PF.Grid>,
  from: Cell,
  goal: Cell,
  ctx: PathContext,
) {
  if (!grid.isWalkableAt(...goal) || !grid.isWalkableAt(...from)) return [];
  const key = (c: Cell) => c[0] + "," + c[1];
  const open = new Set([key(from)]);
  const came = new Map<string, string>();
  const g = new Map([[key(from), 0]]);
  const f = new Map([[key(from), 0]]);
  const parse = (s: string): Cell => {
    const [x, z] = s.split(",").map(Number);
    return [x, z];
  };
  const heuristic = (c: Cell) => Math.hypot(c[0] - goal[0], c[1] - goal[1]);
  f.set(key(from), heuristic(from));
  while (open.size) {
    let current = [...open].sort((a, b) => (f.get(a) ?? 0) - (f.get(b) ?? 0))[0];
    if (current === key(goal)) {
      const path: Cell[] = [];
      let cur: string | undefined = current;
      while (cur) {
        path.unshift(parse(cur));
        cur = came.get(cur);
      }
      return path;
    }
    open.delete(current);
    const cell = parse(current);
    for (const n of neighbors(cell, ctx)) {
      const nk = key(n);
      const tentative = (g.get(current) ?? Infinity) + 1;
      if (tentative >= (g.get(nk) ?? Infinity)) continue;
      came.set(nk, current);
      g.set(nk, tentative);
      f.set(nk, tentative + heuristic(n));
      open.add(nk);
    }
  }
  return [];
}

export function pathTo(
  grid: InstanceType<typeof PF.Grid>,
  from: Cell,
  goal: Cell,
  ctx?: PathContext,
) {
  if (!grid.isWalkableAt(...goal)) return [];
  if (ctx) return pathWithEdges(grid, from, goal, ctx);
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

export { N };