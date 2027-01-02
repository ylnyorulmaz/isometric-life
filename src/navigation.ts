import { localCell, localSize, type Turn } from "./rotation.ts";
import PF from "pathfinding";
import { N, type Cell, type Rect } from "./catalog.ts";
import { canCross, type StructureState } from "./structure.ts";
import { frontCell, wallFacing } from "./wallDecor.ts";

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

export function neighbors(
  cell: Cell,
  ctx: PathContext,
  grid: InstanceType<typeof PF.Grid>,
): Cell[] {
  const [x, z] = cell;
  const next: Cell[] = [];
  const cardinals: Cell[] = [
    [x + 1, z],
    [x - 1, z],
    [x, z + 1],
    [x, z - 1],
  ];
  const { lotW, lotD } = ctx;
  for (const [nx, nz] of cardinals) {
    if (nx < 0 || nz < 0 || nx >= lotW || nz >= lotD) continue;
    if (
      !grid.isWalkableAt(nx, nz) ||
      !canCross(cell, [nx, nz], lotW, lotD, ctx.structure)
    )
      continue;
    next.push([nx, nz]);
  }
  // A diagonal must be legal along BOTH orthogonal decompositions.
  for (const dx of [-1, 1])
    for (const dz of [-1, 1]) {
      const target: Cell = [x + dx, z + dz];
      if (!grid.isWalkableAt(...target)) continue;
      const clear = (mid: Cell) =>
        grid.isWalkableAt(...mid) &&
        canCross(cell, mid, lotW, lotD, ctx.structure) &&
        canCross(mid, target, lotW, lotD, ctx.structure);
      if (clear([x + dx, z]) && clear([x, z + dz])) next.push(target);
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
    let current = [...open].sort(
      (a, b) => (f.get(a) ?? 0) - (f.get(b) ?? 0),
    )[0];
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
    for (const n of neighbors(cell, ctx, grid)) {
      const nk = key(n);
      const tentative =
        (g.get(current) ?? Infinity) +
        (cell[0] !== n[0] && cell[1] !== n[1] ? Math.SQRT2 : 1);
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

// Rotate both the model front and the fridge hinge. Never reach through a wall.
export function approachCells(
  item: Rect & { rot: Turn; data: { model?: string; wall?: boolean } },
  from: Cell,
  ctx: PathContext,
  includeBlocked = false,
) {
  const { x, z, w, d } = item;
  if (item.data.wall) {
    // Stand back one cell facing the wall, or right under the decoration.
    const turn = wallFacing([x, z], ctx.structure);
    if (turn === undefined) return [];
    const front = frontCell([x, z], turn);
    return (includeBlocked || canCross(front, [x, z], ctx.lotW, ctx.lotD, ctx.structure))
      ? [front, [x, z] as Cell]
      : [[x, z] as Cell];
  }
  const edges: Cell[] = [];
  function add(outside: Cell, inside: Cell) {
    if (includeBlocked || (outside[0] >= 0 && outside[1] >= 0 &&
        outside[0] < ctx.lotW && outside[1] < ctx.lotD &&
        canCross(outside, inside, ctx.lotW, ctx.lotD, ctx.structure)))
      edges.push(outside);
  }
  for (let a = x; a < x + w; a++) {
    add([a, z - 1], [a, z]);
    add([a, z + d], [a, z + d - 1]);
  }
  for (let b = z; b < z + d; b++) {
    add([x - 1, b], [x, b]);
    add([x + w, b], [x + w - 1, b]);
  }
  const [lw,ld] = localSize(item);
  const front = (cell: Cell) => localCell(item,cell)[1] === ld;
  function rank(cell: Cell) {
    const [a,b]=cell, [u,v]=localCell(item,cell);
    const fridge=item.data.model==="fridge";
    const preferred=fridge ? u===lw : front(cell);
    const hinge=fridge && v===0;
    return Math.hypot(a-from[0],b-from[1])+(preferred?0:100)+(hinge?50:0);
  }
  // Control panels and built-in chairs are on the front of these objects.
  // Do not animate through a rear wall or from behind a desk.
  // A drum stool is at local +Z, with open access from the front corners
  // and either side of its last row. A fence may remove the center tile
  // entirely; side entry is legitimate and never crosses the drum shells.
  if (item.data.model === "drumkit") {
    const side = (cell: Cell) => {
      const [u,v]=localCell(item,cell);
      return v===ld-1 && (u===-1 || u===lw);
    };
    const center = (cell: Cell) => front(cell) && localCell(item,cell)[0]===1;
    return edges.filter(p => front(p) || side(p)).sort((a,b) =>
      (center(a) ? -200 : front(a) ? -100 : 0) -
      (center(b) ? -200 : front(b) ? -100 : 0) + rank(a) - rank(b));
  }
  const frontOnly = item.data.model === "computer" || item.data.model === "laundry" ||
    item.data.model === "fireplace" || item.data.model === "sewing" ||
    item.data.model === "piano" || item.data.model === "telescope" ||
    item.data.model === "swing" || item.data.model === "turntable" || item.data.model === "potterywheel" ||
    item.data.model === "woodbench" || item.data.model === "birdfeeder" || item.data.model === "bathtub" || item.data.model === "easel";
  // A shower has an open front and right side; the other two are glass.
  // For the low bench the backrest should never be used as an entrance.
  const accessible = item.data.model==="shower"?edges.filter(cell=>front(cell)||localCell(item,cell)[0]===lw)
    : frontOnly||item.data.model==="gardenbench" ? edges.filter(front) : edges;
  // Reserve a real seat on either side of the bench, even after rotation.
  const seats = item.data.model === "piano" || item.data.model === "swing"
    ? accessible.filter(([a,b]) => {
        const pos=localCell(item,[a,b])[0], span=lw;
        return span===3 ? pos===0 || pos===2 : pos===1 || pos===2;
      }) : accessible;
  return seats.sort((a, b) => rank(a) - rank(b));
}
