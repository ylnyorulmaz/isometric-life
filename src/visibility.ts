import type { EdgeKind } from "./edges.ts";
export type WallMode = "cut" | "up" | "down";

// Coordinate of a wall on its normal axis, relative to the camera focus.
export function wallScale(
  mode: WallMode,
  kind: EdgeKind,
  offset: number,
  quarter: number,
) {
  if (mode === "up") return 1;
  if (mode === "down") return 0.06;
  const sign = kind === "v" ? [1, 1, -1, -1][quarter] : [1, -1, -1, 1][quarter];
  return sign * offset > 0 ? 0.12 : 1;
}
