import type { Cell } from "./catalog.ts";

// Two taps on the ground this close in time and place make a run order.
export const DOUBLE_TAP_MS = 350;
export type GroundTap = { at: number; cell: Cell; who: unknown };
export function doubleTap(
  prev: GroundTap | undefined,
  next: GroundTap,
): boolean {
  return (
    !!prev &&
    prev.who === next.who &&
    next.at - prev.at >= 0 &&
    next.at - prev.at <= DOUBLE_TAP_MS &&
    Math.abs(prev.cell[0] - next.cell[0]) <= 1 &&
    Math.abs(prev.cell[1] - next.cell[1]) <= 1
  );
}
