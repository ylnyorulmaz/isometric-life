import type { CatPose } from "./cat.ts";
import type { Cell, Rect } from "./catalog.ts";
import { inside } from "./garden.ts";
import { pathTo, type gridFor, type PathContext } from "./navigation.ts";
import type { Pet } from "./pets.ts";
import { stepMovement } from "./simulation.ts";

type Grid = ReturnType<typeof gridFor>;
type Resident = { record: { cell: Cell }; route: Cell[] };
export type Yard = PathContext & {
  garden?: Rect;
  floors: Record<string, string>;
  fence: boolean;
};
export const FRIEND = 3;
// Distance at which a wary street cat runs from a resident, in tiles.
export const SHY = 3.2;
export const stray: Pet = {
  name: "Sokak kedisi",
  breed: "cat",
  coat: "grey",
  temper: "curious",
};
const same = (a: Cell, b?: Cell) => a[0] === b?.[0] && a[1] === b[1];
export const readTrust = (value: unknown) =>
  Number.isInteger(value) ? Math.max(0, Math.min(FRIEND, value as number)) : 0;

// A visitor from the street. It stays outdoors and owns no household slot.
export function strayCat(random = Math.random, savedTrust?: unknown) {
  let trust = readTrust(savedTrust);
  let state: "away" | "visit" | "leave" = "away";
  let timer = 25 + random() * 25,
    wait = 0,
    greeted = false,
    hurry = false,
    hop = false,
    size = 0,
    note = "";
  let cell: Cell | undefined;
  let route: Cell[] = [];
  const pose: CatPose = {
    x: 0,
    z: 0,
    heading: 0,
    time: 0,
    stride: 0,
    sit: 0,
    affection: 0,
    sleep: 0,
    longing: 0,
    spin: 0,
    bounce: 0,
    play: 0,
    crouch: 0.6,
    hiss: 0,
  };

  // Building and shuffling can put furniture anywhere, so the visit ends.
  function reset() {
    if (state === "away") return;
    state = "away";
    cell = undefined;
    route = [];
    timer = 20 + random() * 30;
  }
  const outdoors = (yard: Yard, [x, z]: Cell) =>
    !yard.garden || !inside(yard.garden, x, z);
  function lawn(grid: Grid, yard: Yard, blocked: (c: Cell) => boolean) {
    const open = grid.clone();
    for (let z = 0; z < yard.lotD; z++)
      for (let x = 0; x < yard.lotW; x++)
        if (!outdoors(yard, [x, z]) || blocked([x, z]))
          open.setWalkableAt(x, z, false);
    return open;
  }
  // The front row meets the pavement. Mostly use the path, sometimes the fence.
  function gates(open: Grid, yard: Yard) {
    const z = yard.lotD - 1;
    const row: Cell[] = [];
    for (let x = 1; x < yard.lotW - 1; x++)
      if (open.isWalkableAt(x, z)) row.push([x, z]);
    const paved = row.filter((c) => yard.floors[c.join()] === "tas");
    return paved.length && random() < 0.65 ? paved : row;
  }
  const pick = <T>(list: T[]) => list[Math.floor(random() * list.length)];
  const pavement = (x: number, yard: Yard): Cell => [x, yard.lotD - 0.08];
  const corner = (yard: Yard) =>
    pavement(random() < 0.5 ? -0.5 : yard.lotW - 0.5, yard);

  function arrive(open: Grid, yard: Yard) {
    const gate = yard.garden && pick(gates(open, yard));
    if (!gate) {
      timer = 20;
      return;
    }
    const start = corner(yard);
    cell = start;
    route = [pavement(gate[0], yard), gate];
    pose.x = start[0] + 0.5;
    pose.z = start[1] + 0.5;
    pose.heading = start[0] < 0 ? Math.PI / 2 : -Math.PI / 2;
    pose.sit = pose.affection = pose.bounce = 0;
    state = "visit";
    timer = (trust >= FRIEND ? 90 : 60) + random() * 50;
    wait = 0;
    greeted = hurry = false;
    note = "Bahçeye bir sokak kedisi geldi.";
  }
  function depart(open: Grid, yard: Yard) {
    const gate = pick(gates(open, yard));
    const path = gate ? pathTo(open, cell!, gate, yard) : [];
    if (!path.length) {
      wait = 1;
      return;
    }
    route = [...path.slice(1), pavement(gate[0], yard), corner(yard)];
  }
  function stroll(open: Grid, yard: Yard) {
    for (let i = 0; i < 6; i++) {
      const goal: Cell = [
        Math.floor(random() * yard.lotW),
        Math.floor(random() * yard.lotD),
      ];
      if (!open.isWalkableAt(...goal) || same(goal, cell)) continue;
      const path = pathTo(open, cell!, goal, yard);
      if (path.length < 2) continue;
      route = path.slice(1);
      return;
    }
    wait = 2;
  }

  function update(
    dt: number,
    grid: Grid,
    yard: Yard,
    people: Resident[],
    occupied: (c: Cell) => boolean = () => false,
  ) {
    if (dt <= 0) return;
    const blocked = (c: Cell) =>
      occupied(c) ||
      people.some(
        (p) =>
          same(c, p.record.cell) || same(c, p.route[0]) || same(c, p.route[1]),
      );
    timer -= dt;
    if (state === "away") {
      if (timer <= 0) arrive(lawn(grid, yard, blocked), yard);
      return;
    }
    pose.time += dt;
    pose.affection = Math.max(0, pose.affection - dt);
    pose.hiss = Math.max(0, pose.hiss - dt);
    // A street cat keeps low until it trusts the household.
    const low = trust >= FRIEND ? 0.15 : 0.6;
    pose.crouch += (low - pose.crouch) * (1 - Math.exp(-3 * dt));
    const inGarden = pose.z < yard.lotD;
    if (state === "visit" && inGarden) {
      const scared =
        trust < FRIEND &&
        people.some(
          ({ record: { cell: c } }) =>
            outdoors(yard, c) &&
            Math.hypot(c[0] + 0.5 - pose.x, c[1] + 0.5 - pose.z) < SHY,
        );
      if (scared || timer <= 0) {
        state = "leave";
        hurry = scared;
        wait = 0;
        // Finish the current step, then turn towards the street.
        route = route.slice(0, 1);
        if (scared) {
          pose.hiss = 1.2;
          note = "Sokak kedisi tıslayıp kaçtı.";
        }
      }
    }
    if (route[0] && !same(route[0], cell) && blocked(route[0])) {
      // Back out on the lawn. On the pavement, wait for the gate to clear.
      if (Number.isInteger(cell![1])) route = [cell!];
      else if (pose.z >= yard.lotD + 0.4) {
        pose.sit += (1 - pose.sit) * (1 - Math.exp(-9 * dt));
        return;
      }
    }
    if (!route.length) {
      wait -= dt;
      const push = blocked(cell!);
      if (wait <= 0 || push) {
        const open = lawn(grid, yard, blocked);
        open.setWalkableAt(...cell!, true);
        if (state === "leave") depart(open, yard);
        else stroll(open, yard);
      }
    }
    const next = route[0];
    pose.sit += ((next ? 0 : 1) - pose.sit) * (1 - Math.exp(-9 * dt));
    if (!next) return;
    const move = stepMovement(
      pose,
      pose.heading,
      next,
      dt * (hurry ? 1.3 : blocked(cell!) ? 1 : 0.5),
    );
    pose.x = move.x;
    pose.z = move.z;
    pose.heading = move.heading;
    pose.stride += move.step * 9;
    // Clear the fence between the front row and the pavement.
    const gate = next[1] < yard.lotD - 0.5 ? next : cell!;
    hop = yard.fence && yard.floors[gate.join()] !== "tas";
    const over = (pose.z - yard.lotD + 0.5) / 0.92;
    pose.bounce =
      hop && over > 0 && over < 1 ? 0.95 * Math.sin(Math.PI * over) : 0;
    // The street ends at the edge of the map: shrink in and out of view there.
    size =
      pose.z > yard.lotD + 0.4
        ? Math.min(1, Math.max(0, Math.min(pose.x, yard.lotW - pose.x) / 0.8))
        : 1;
    if (!move.arrived) return;
    cell = route.shift();
    if (route.length) return;
    if (state === "leave" && cell![1] > yard.lotD - 0.5) {
      state = "away";
      cell = undefined;
      timer = 90 + random() * 120;
    } else if (state === "visit") wait = 3 + random() * 7;
  }

  // One step of trust per visit. After three visits it accepts affection.
  function greet() {
    if (trust < FRIEND) {
      pose.hiss = 1;
      if (greeted) return "Sokak kedisi tıslıyor, seni uzaktan izliyor.";
      greeted = true;
      trust++;
      if (trust < FRIEND)
        return "Sokak kedisi tısladı ama kaçmadı · Güven " + trust + "/" + FRIEND;
      pose.hiss = 0;
      note = "";
      pose.affection = 1.6;
      return "Sokak kedisi artık sana güveniyor!";
    }
    pose.affection = 1.6;
    if (state === "visit" && Number.isInteger(cell![1])) {
      route = route.slice(0, 1);
      wait = 4;
    }
    return "Sokak kedisi sevilmekten hoşlandı.";
  }
  return {
    pose,
    reset,
    update,
    greet,
    get present() {
      return state !== "away";
    },
    get trust() {
      return trust;
    },
    get size() {
      return size;
    },
    get walking() {
      return route.length > 0;
    },
    // Only whole tiles count. The pavement is outside the lot.
    get cells() {
      return [cell, route[0]].filter(
        (c): c is Cell =>
          !!c && Number.isInteger(c[0]) && Number.isInteger(c[1]),
      );
    },
    takeNote() {
      const text = note;
      note = "";
      return text;
    },
  };
}
