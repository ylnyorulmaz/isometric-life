// Store only editable world data. Keep a reference to each immutable model
// resource, never clone GPU objects or rewind the household's needs.
import type { WorldState } from "./world.ts";
import type { Cell } from "./catalog.ts";
import type { Item } from "./items.ts";

export function snapshot(world: WorldState, items: Item[], cells: Cell[]) {
  const data = structuredClone({ world, cells });
  const key = JSON.stringify(data, (_, value) =>
    value instanceof Set ? [...value] : value,
  );
  return { ...data, key, models: items.map((item) => ({ ...item })) };
}
export type Snapshot = ReturnType<typeof snapshot>;
export function history(limit = 40) {
  const states: Snapshot[] = [];
  let cursor = -1;
  return {
    begin(s: Snapshot) {
      states.splice(0, states.length, s);
      cursor = 0;
    },
    commit(s: Snapshot) {
      if (s.key === states[cursor]?.key) return;
      states.splice(cursor + 1);
      states.push(s);
      if (states.length > limit + 1) states.shift();
      cursor = states.length - 1;
    },
    get canUndo() {
      return cursor > 0;
    },
    get canRedo() {
      return cursor + 1 < states.length;
    },
    step(delta: -1 | 1) {
      const entry = states[cursor + delta];
      if (!entry) return;
      cursor += delta;
      return {
        ...structuredClone({ world: entry.world, cells: entry.cells }),
        models: entry.models.map((i) => ({ ...i })),
      };
    },
  };
}
