import type { Cell } from "./catalog.ts";
import { freeCell, isCell } from "./state.ts";
import { neighbors, type gridFor, type PathContext } from "./navigation.ts";
import { stepMovement } from "./simulation.ts";

type Grid = ReturnType<typeof gridFor>;
type Resident = { record: { cell: Cell }; route: Cell[] };
const same = (a: Cell, b?: Cell) => a[0] === b?.[0] && a[1] === b[1];

// The pet yields to residents. It never takes a household slot or blocks a doorway.
export function houseCat(random = Math.random) {
  let cell: Cell | undefined,
    next: Cell | undefined,
    previous: Cell | undefined;
  let wait = 5,
    steps = 0;
  const pose = {
    x: 0,
    z: 0,
    heading: Math.PI / 4,
    time: 0,
    stride: 0,
    sit: 1,
    affection: 0,
  };
  function reset(
    saved: unknown,
    grid: Grid,
    ctx: PathContext,
    people: Resident[],
  ) {
    const taken = people.flatMap((p) => [
      p.record.cell,
      ...p.route.slice(0, 2),
    ]);
    const valid = (c: Cell) =>
      grid.isWalkableAt(...c) && !taken.some((t) => same(t, c));
    const favorite: Cell = [
      Math.floor(ctx.lotW / 2) + 1,
      Math.floor(ctx.lotD / 2),
    ];
    cell =
      isCell(saved) && valid(saved)
        ? saved
        : valid(favorite)
          ? favorite
          : freeCell(
              (x, z) => grid.isWalkableAt(x, z),
              taken,
              ctx.lotW,
              ctx.lotD,
            );
    previous = next = undefined;
    wait = 5;
    steps = 0;
    pose.sit = 1;
    pose.affection = 0;
    if (cell) {
      pose.x = cell[0] + 0.5;
      pose.z = cell[1] + 0.5;
    }
  }
  function update(
    dt: number,
    grid: Grid,
    ctx: PathContext,
    people: Resident[],
  ) {
    if (!cell || dt <= 0) return;
    pose.time += dt;
    pose.affection = Math.max(0, pose.affection - dt);
    const blocked = (c: Cell) =>
      people.some(
        (p) =>
          same(c, p.record.cell) || same(c, p.route[0]) || same(c, p.route[1]),
      );
    const yieldWay = blocked(cell);
    // Finish the current step before turning, or back out if someone approaches.
    if (next && blocked(next) && !yieldWay) {
      next = cell;
      steps = 0;
    }
    if (!next) {
      wait -= dt;
      if (yieldWay || wait <= 0) {
        const options = neighbors(cell, ctx, grid).filter((c) => !blocked(c));
        const onward = options.filter((c) => !same(c, previous));
        const choices = onward.length ? onward : options;
        next = choices[Math.floor(random() * choices.length)];
        if (!steps) steps = 2 + Math.floor(random() * 5);
        if (!next) {
          wait = 1;
          steps = 0;
        }
      }
    }
    pose.sit += ((next ? 0 : 1) - pose.sit) * (1 - Math.exp(-9 * dt));
    if (!next) return;
    const move = stepMovement(
      pose,
      pose.heading,
      next,
      dt * (yieldWay ? 1.2 : 0.55),
    );
    pose.x = move.x;
    pose.z = move.z;
    pose.heading = move.heading;
    pose.stride += move.step * 9;
    if (move.arrived) {
      previous = cell;
      cell = next;
      next = undefined;
      if (--steps <= 0) {
        wait = 4 + random() * 6;
        steps = 0;
      }
    }
  }
  return {
    pose,
    reset,
    update,
    get cell() {
      return cell;
    },
    get walking() {
      return !!next;
    },
    pet() {
      pose.affection = 1.6;
      wait = 4;
      steps = 0;
    },
  };
}
export type CatPose = ReturnType<typeof houseCat>["pose"];
