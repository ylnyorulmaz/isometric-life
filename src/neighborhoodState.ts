// Çınar Mahallesi: six plots. Only the house you are in runs. The others
// wait as saved snapshots until you go back, like closed doors.
import type { CharacterRecord, WorldRecord } from "./state.ts";
import type { Save } from "./store.ts";

export type Plot = {
  name: string;
  /** Parcel preset for a house nobody has opened yet. Absent: empty plot. */
  parcel?: string;
  /** The house as it was left. Absent while you are inside, or never visited. */
  world?: WorldRecord;
  /** Residents while you are elsewhere. */
  characters: CharacterRecord[];
  /** Opened in this neighborhood: starts with no pets and no companion. */
  fresh?: boolean;
};
export type NeighborhoodRecord = {
  key: "neighborhood";
  active: number;
  plots: Plot[];
};

export const HOME_PLOT = 1;
const defaults: Omit<Plot, "characters">[] = [
  { name: "İncir Evi", parcel: "rooms", fresh: true },
  { name: "Evimiz", parcel: "rooms" },
  { name: "Boş arsa" },
  { name: "Boş arsa" },
  { name: "Ada Evi", parcel: "rooms", fresh: true },
  { name: "Limon Evi", parcel: "home", fresh: true },
];
export const houseTypes = [
  { id: "rooms", label: "Odalı ev" },
  { id: "home", label: "Küçük ev" },
] as const;

const isRecord = (v: unknown): v is Record<string, unknown> =>
  !!v && typeof v === "object";

/** Older saves have no neighborhood: their house is Evimiz. */
export function readNeighborhood(value: unknown): NeighborhoodRecord {
  const saved = isRecord(value) && Array.isArray(value.plots) ? value : {};
  const rows = (saved as { plots?: unknown[] }).plots ?? [];
  const plots = defaults.map((d, i): Plot => {
    const row = isRecord(rows[i]) ? rows[i] : {};
    const name =
      typeof row.name === "string" && row.name.trim()
        ? row.name.trim().slice(0, 40)
        : d.name;
    const parcel =
      typeof row.parcel === "string"
        ? row.parcel
        : isRecord(rows[i])
          ? undefined
          : d.parcel;
    return {
      name,
      ...(parcel ? { parcel } : {}),
      ...(isRecord(row.world) ? { world: row.world as WorldRecord } : {}),
      characters: Array.isArray(row.characters)
        ? (row.characters.filter(isRecord) as CharacterRecord[])
        : [],
      ...((isRecord(rows[i]) ? row.fresh === true : d.fresh)
        ? { fresh: true }
        : {}),
    };
  });
  const active = (saved as { active?: unknown }).active;
  return {
    key: "neighborhood",
    active:
      Number.isInteger(active) &&
      (active as number) >= 0 &&
      (active as number) < plots.length
        ? (active as number)
        : HOME_PLOT,
    plots,
  };
}

export type PlotStatus = "here" | "lived" | "vacant" | "empty";
export function plotStatus(n: NeighborhoodRecord, i: number): PlotStatus {
  if (i === n.active) return "here";
  const plot = n.plots[i];
  if (plot.characters.length) return "lived";
  return plot.parcel || plot.world ? "vacant" : "empty";
}

/** Keeps the current house in its plot and returns what the next one loads. */
export function travel(
  n: NeighborhoodRecord,
  current: Save,
  target: number,
): { neighborhood: NeighborhoodRecord; save: Save } {
  const plots = n.plots.map((p) => ({ ...p, characters: [...p.characters] }));
  const here = plots[n.active];
  plots[n.active] = {
    ...here,
    ...(current.world ? { world: current.world } : {}),
    characters: current.characters.map((c) => ({ ...c })),
  };
  const next = plots[target];
  const save: Save = {
    world: next.world,
    characters: next.characters.map((c) => ({ ...c })),
  };
  plots[target] = { ...next, characters: [] };
  delete plots[target].world;
  return {
    neighborhood: { key: "neighborhood", active: target, plots },
    save,
  };
}

/** Sends one resident from the current house to another plot's household. */
export function moveResident(
  n: NeighborhoodRecord,
  record: CharacterRecord,
  target: number,
): NeighborhoodRecord {
  const plots = n.plots.map((p, i) =>
    i === target ? { ...p, characters: [...p.characters, { ...record }] } : p,
  );
  return { ...n, plots };
}

/** An empty plot gets a house. The first resident moves in with it. */
export function buildHouse(
  n: NeighborhoodRecord,
  target: number,
  parcel: string,
  name: string,
): NeighborhoodRecord {
  const plots = n.plots.map((p, i) =>
    i === target
      ? { name, parcel, fresh: true, characters: [...p.characters] }
      : p,
  );
  return { ...n, plots };
}

export function residents(
  n: NeighborhoodRecord,
  i: number,
  here: CharacterRecord[],
) {
  return (i === n.active ? here : n.plots[i].characters).map((c) => c.name);
}
