import type { Save } from "./store.ts";
import type { NeighborhoodRecord } from "./neighborhoodState.ts";
import { upgradeSave, SAVE_VERSION } from "./saves.ts";

export type Snapshot = Save & { neighborhood?: NeighborhoodRecord };
export type Backup = { key: string; at: number; data: Snapshot };
export const MAX_BYTES = 16 * 1024 * 1024;

function check(ok: unknown): asserts ok {
  if (!ok) throw new Error("Geçersiz SUDE yedeği");
}

function validateHouse(house: Save) {
  check(Array.isArray(house.characters) && house.characters.length <= 6);
  const ids = new Set<number>();
  for (const person of house.characters) {
    check(
      typeof person?.name === "string" &&
        person.name.trim() &&
        Number.isFinite(person.createdAt),
    );
    if (person.id !== undefined) {
      check(
        Number.isSafeInteger(person.id) &&
          person.id > 0 &&
          person.id < 2 ** 48 &&
          !ids.has(person.id),
      );
      ids.add(person.id);
    }
  }
  const w = house.world;
  if (w !== undefined) {
    check(
      w?.key === "world" &&
        Number.isFinite(w.clock) &&
        Number.isFinite(w.savedAt),
    );
    check(
      w.version === undefined ||
        (Number.isSafeInteger(w.version) && w.version >= 0),
    );
    if (w.timeZone !== undefined) {
      check(typeof w.timeZone === "string");
      new Intl.DateTimeFormat("tr-TR", { timeZone: w.timeZone });
    }
    if (w.journal !== undefined)
      check(
        w.journal?.pages &&
          typeof w.journal.pages === "object" &&
          Array.isArray(w.journal.events),
      );
    upgradeSave(house);
    w.version = SAVE_VERSION;
  }
}

// Never accept database keys from the file outside these two fixed records.
export function prepareRestore(input: Snapshot): Snapshot {
  const data = structuredClone(input);
  check(data?.world && data.characters?.length);
  validateHouse(data);
  const n = data.neighborhood;
  if (n !== undefined) {
    check(
      n?.key === "neighborhood" &&
        Array.isArray(n.plots) &&
        n.plots.length === 6 &&
        Number.isInteger(n.active) &&
        n.active >= 0 &&
        n.active < 6,
    );
    for (const p of n.plots) {
      check(typeof p?.name === "string" && p.name.trim());
      validateHouse(p);
    }
  }
  data.world.savedAt = Date.now();
  return data;
}

export function encodeArchive(data: Snapshot) {
  return JSON.stringify({ format: "SUDE", version: 1, data });
}
export function decodeArchive(text: string): Snapshot {
  check(new TextEncoder().encode(text).length <= MAX_BYTES);
  const file = JSON.parse(text, (key, value) => {
    check(!["__proto__", "prototype", "constructor"].includes(key));
    check(typeof value !== "number" || Number.isFinite(value));
    return value;
  });
  check(file?.format === "SUDE" && file.version === 1);
  return prepareRestore(file.data);
}
