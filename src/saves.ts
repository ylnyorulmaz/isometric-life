import { identify } from "./relationships.ts";
// Versioned saves. Add a step here whenever the stored shape changes meaning.
// state.ts and world.ts still repair missing or damaged fields afterwards.
import type { Save } from "./store.ts";

// Step n turns a version n save into version n + 1. Saves made before
// versioning count as 0 and already load through the field checks.
const steps: ((save: Save) => Save)[] = [
  (save) => save,
  (save) => {
    if (save.world) save.world.journal ??= { pages: {}, events: [] };
    return save;
  },
  (save) => {
    for (const resident of save.characters)
      if (resident && typeof resident === "object") identify(resident);
    return save;
  },
  // v4 adds optional, transient feelings. Never replay historical arguments.
  (save) => save,
  // v5 starts with no learned routines in older households.
  (save) => save,
  // v6 adds optional onboarding and daily goal progress; older saves lack them.
  (save) => save,
  // v7 stores optional bed assignments and overnight intent.
  (save) => save,
  // v8 keeps daily wishes and autonomy settings per resident.
  (save) => save,
  // v9 adds per-house finances and personal skills. Prior homes start in sandbox.
  (save) => save,
  // v10 stores a portable collection per resident.
  (save) => save,
  // v11 preserves prior skills and starts fresh practice and demand counters.
  (save) => save,
  // v12 initializes the home helper lazily on the original plot.
  (save) => save,
];
export const SAVE_VERSION = steps.length;

// An older copy of the game must not overwrite a save it cannot read.
export class NewerSaveError extends Error {}

export function upgradeSave(save: Save): Save {
  const found: unknown = save.world?.version;
  let version =
    typeof found === "number" && Number.isInteger(found) && found > 0
      ? found
      : 0;
  if (version > SAVE_VERSION)
    throw new NewerSaveError("Save version " + version);
  for (; version < SAVE_VERSION; version++) save = steps[version](save);
  return save;
}
