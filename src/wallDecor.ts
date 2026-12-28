// Decorations hang on a wall edge of their cell instead of standing on the
// floor. They block no one, and a Sude looks at them from the cell in front.
import type { Cell } from "./catalog.ts";
import { edgeKey, type Edge } from "./edges.ts";
import { openingAt, type StructureState } from "./structure.ts";

// The turn that points the model's back (local -z) at the wall. North and
// west walls come first, as the default camera sees them.
export function wallFacing(
  cell: Cell,
  structure: StructureState,
  hidden: (edge: Edge) => boolean = () => false,
): number | undefined {
  const [x, z] = cell;
  const sides: [Edge, number][] = [
    [edgeKey("h", x, z - 1), 0],
    [edgeKey("v", x - 1, z), Math.PI / 2],
    [edgeKey("v", x, z), -Math.PI / 2],
    [edgeKey("h", x, z), Math.PI],
  ];
  for (const [edge, turn] of sides)
    if (
      structure.edges.has(edge) &&
      !openingAt(structure.openings, edge) &&
      !hidden(edge)
    )
      return turn;
}

// The cell a Sude stands in to look at a decoration with this turn.
export function frontCell(cell: Cell, turn: number): Cell {
  return [
    cell[0] + Math.round(Math.sin(turn)),
    cell[1] + Math.round(Math.cos(turn)),
  ];
}
