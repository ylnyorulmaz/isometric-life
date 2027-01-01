import type { Pet } from "./pets.ts";
import { attachment } from "./catMemory.ts";
import type { Cell } from "./catalog.ts";
import { freeCell, isCell } from "./state.ts";
import { neighbors, type gridFor, type PathContext } from "./navigation.ts";
import { stepMovement } from "./simulation.ts";

type Grid = ReturnType<typeof gridFor>;
type Resident = { record: { cell: Cell }; route: Cell[] };
const same = (a: Cell, b?: Cell) => a[0] === b?.[0] && a[1] === b[1];

// The pet yields to residents. It never takes a household slot or blocks a doorway.
export function houseCat(
  random = Math.random,
  savedMemory?: unknown,
  pet?: Pet,
) {
  const bond = attachment(savedMemory, pet?.name, !!pet && pet.breed !== "cat");
  let chase = 0, spin = 0, mischiefNote = false;
  const ginger = pet?.breed === "cat" && pet.coat === "ginger";
  const calm = pet?.temper === "calm",
    curious = pet?.temper === "curious";
  const pace = calm ? 0.75 : pet?.temper === "playful" ? 1.25 : 1;
  const delay = () =>
    ginger ? (calm ? 2 : 1) * (35 + random() * 65) : Infinity;
  let mischief = delay(),
    note = "",
    spinning = false,
    burst = 0;

  let trip: ReturnType<typeof bond.plan>;
  let explore = false;
  // Climbing onto a sofa where someone sleeps: walk beside it, hop up and
  // curl up on the sleeper or in a corner, then hop down again.
  type Nest = {
    path: Cell[];
    up: number;
    stay: number;
    leaving: boolean;
    note: string;
    spot: { x: number; y: number; z: number; heading: number };
    base: { x: number; z: number };
  };
  let nest: Nest | undefined;
  function abandon() {
    trip = undefined;
    bond.stop();
    if (nest && nest.up > 0) nest.leaving = true;
    else nest = undefined;
  }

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
    sleep: 0,
    longing: 0,
    spin: 0,
    bounce: 0,
    // 0..1 blends for playing with a resident, a wary crouch and a hiss.
    play: 0,
    crouch: 0,
    hiss: 0,
  } as {
    x: number;
    z: number;
    heading: number;
    time: number;
    stride: number;
    sit: number;
    affection: number;
    sleep: number;
    longing: number;
    spin: number;
    bounce: number;
    play: number;
    crouch: number;
    hiss: number;
    // Height above the floor and a curled-up blend while on a sofa.
    lift?: number;
    curl?: number;
  };
  // While a resident tends the pet it stays put and faces them.
  let held = 0,
    playing = false;
  const faceAt = { x: 0, z: 0 };
  function reset(
    saved: unknown,
    grid: Grid,
    ctx: PathContext,
    people: Resident[],
    seats: Parameters<typeof bond.layout>[0] = [],
    reserved: Cell[] = [],
  ) {
    abandon();
    nest = undefined;
    pose.lift = pose.curl = 0;
    explore = false;
    bond.layout(seats, ctx);
    burst = pose.spin = pose.bounce = 0;
    pose.sleep = pose.longing = 0;
    const taken = people.flatMap((p) => [
      p.record.cell,
      ...p.route.slice(0, 2),
    ]);
    taken.push(...reserved);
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
  const smooth = (v: number) => {
    const c = Math.min(1, Math.max(0, v));
    return c * c * (3 - 2 * c);
  };
  // A short hop up onto the cushion, a curl, and the same way back down.
  function climb(n: Nest, dt: number) {
    const before = n.up;
    if (n.leaving) n.up = Math.max(0, n.up - dt / 0.7);
    else {
      n.up = Math.min(1, n.up + dt / 0.8);
      if (n.up >= 1) {
        n.stay -= dt;
        if (n.stay <= 0) n.leaving = true;
      }
    }
    if (before < 1 && n.up >= 1 && n.note) {
      mischiefNote = false;
      note = n.note;
      n.note = "";
    }
    const f = smooth(n.up);
    pose.x = n.base.x + (n.spot.x - n.base.x) * f;
    pose.z = n.base.z + (n.spot.z - n.base.z) * f;
    pose.lift = n.spot.y * f + 0.32 * Math.sin(Math.PI * Math.min(1, n.up));
    const turn = n.spot.heading - pose.heading;
    pose.heading +=
      Math.atan2(Math.sin(turn), Math.cos(turn)) * (1 - Math.exp(-6 * dt));
    const curl = smooth((n.up - 0.55) / 0.45);
    pose.curl = curl;
    pose.sit = 1 - curl;
    pose.bounce = 0;
    if (n.up <= 0 && n.leaving) {
      nest = undefined;
      pose.lift = pose.curl = 0;
      pose.x = n.base.x;
      pose.z = n.base.z;
      wait = 3;
      steps = 0;
    }
  }
  function update(
    dt: number,
    grid: Grid,
    ctx: PathContext,
    people: Resident[],
    occupied?: (c: Cell) => boolean,
  ) {
    if (!cell || dt <= 0) return;
    pose.time += dt;
    const missing = bond.missing;
    bond.tick(dt);
    if (missing && !bond.missing) {
      trip = undefined;
      wait = 0;
      explore = false;
    }
    const blend = 1 - Math.exp(-5 * dt);
    const curled = !!nest && nest.up >= 1 && !nest.leaving;
    pose.sleep +=
      (((bond.sleeping || curled) && pose.affection <= 0 ? 1 : 0) -
        pose.sleep) *
      blend;
    pose.longing += ((bond.waiting ? 1 : 0) - pose.longing) * blend;
    pose.affection = Math.max(0, pose.affection - dt);
    if (held > 0) held = Math.max(0, held - dt);
    pose.play += ((held && playing ? 1 : 0) - pose.play) * blend;
    const blocked = (c: Cell) =>
      occupied?.(c) ||
      people.some(
        (p) =>
          same(c, p.record.cell) || same(c, p.route[0]) || same(c, p.route[1]),
      );
    const yieldWay = blocked(cell);
    if (yieldWay) {
      abandon();
      burst = pose.spin = pose.bounce = 0;
    }
    if (nest && nest.up > 0) {
      if (held || yieldWay) nest.leaving = true;
      climb(nest, dt);
      return;
    }
    if (held > 0 && !next && !yieldWay) {
      // Finish any step first (or step aside for a resident), then settle and face the resident.
      const turn =
        Math.atan2(faceAt.x - pose.x, faceAt.z - pose.z) - pose.heading;
      pose.heading += Math.atan2(Math.sin(turn), Math.cos(turn)) * blend;
      pose.sit += ((playing ? 0.2 : 1) - pose.sit) * blend;
      pose.bounce = playing ? 0.09 * Math.max(0, Math.sin(pose.time * 7)) : 0;
      wait = Math.max(wait, 2);
      return;
    }
    // Quiet while sleeping or waiting for a missing favorite. Movement still
    // uses the ordinary wall, furniture and household collision checks.
    if (
      ginger &&
      !nest &&
      !bond.sleeping &&
      !bond.waiting &&
      !pose.affection &&
      !yieldWay
    ) {
      mischief -= dt;
      if (mischief <= 0 && !next && !trip) {
        mischief = delay();
        explore = true;
        mischiefNote = true;
        spinning = random() >= 0.5;
        if (!spinning) {
          burst = 3;
          steps = 10;
          wait = 0;
          note = pet!.name + [
            " görünmez bir şeyin peşine düştü!",
            " bir anda hızlandı. Yarışı kiminle yaptığı hâlâ belirsiz.",
            " sanki biri adını seslenmiş gibi fırladı.",
            " gölgesini geçmeye çalıştı.",
          ][chase++ % 4];
        } else {
          burst = 1.8;
          wait = 2;
          steps = 0;
          note = pet!.name + [
            " kendi kuyruğuna pusu kurdu!",
            " kuyruğunu yakalamaya çalışırken başı döndü.",
            " olduğu yerde fırıldak gibi döndü.",
            " kuyruğuyla bir rövanş daha yaptı.",
          ][spin++ % 4];
        }
      }
    }
    if (burst > 0) {
      burst = Math.max(0, burst - dt);
      if (spinning) {
        pose.spin = 2 * Math.PI * (1 + Math.cos((Math.PI * burst) / 1.8));
      }
      pose.bounce = 0.14 * Math.abs(Math.sin(burst * 8));
      if (!burst) pose.spin = 0;
    }
    // Finish the current step before turning, or back out if someone approaches.
    if (next && blocked(next) && !yieldWay) {
      abandon();
      next = cell;
      steps = 0;
    }
    if (nest && !next) {
      const target = nest.path.shift();
      if (!target) {
        // Beside the sofa: hop up next tick.
        nest.base = { x: pose.x, z: pose.z };
        climb(nest, dt);
        return;
      }
      if (blocked(target)) nest = undefined;
      else next = target;
    }
    if (!next) {
      wait -= dt;
      if (yieldWay || wait <= 0) {
        bond.stop();
        if (!trip && !yieldWay && !steps && !explore)
          trip = bond.plan(cell, grid, ctx, blocked);
        if (trip) {
          if (!trip.path.length) {
            bond.arrive(cell, trip.seat);
            if (trip.seat)
              pose.heading = Math.atan2(
                trip.seat.x + trip.seat.w / 2 - pose.x,
                trip.seat.z + trip.seat.d / 2 - pose.z,
              );
            wait = trip.seat ? (calm ? 17 : 10) : 22;
            explore = true;
            trip = undefined;
            return;
          }
          const target = trip.path.shift()!;
          if (!blocked(target)) next = target;
          else abandon();
        }
        if (!next) {
          explore = false;
          const options = neighbors(cell, ctx, grid).filter((c) => !blocked(c));
          const onward = options.filter((c) => !same(c, previous));
          const choices = onward.length ? onward : options;
          next = choices[Math.floor(random() * choices.length)];
          if (!steps) steps = (curious ? 6 : 2) + Math.floor(random() * 5);
          if (!next) {
            wait = 1;
            steps = 0;
          }
        }
      }
    }
    pose.sit += ((next ? 0 : 1) - pose.sit) * (1 - Math.exp(-9 * dt));
    if (!next) return;
    const move = stepMovement(
      pose,
      pose.heading,
      next,
      dt * (yieldWay ? 1.2 : burst > 0 ? 1.35 : 0.55 * pace),
    );
    pose.x = move.x;
    pose.z = move.z;
    pose.heading = move.heading;
    pose.stride += move.step * 9;
    if (move.arrived) {
      previous = cell;
      cell = next;
      next = undefined;
      if (trip) {
        wait = 0;
      } else if (steps <= 1) {
        steps = 0;
        wait = (calm ? 9 : curious ? 2 : 4) + random() * 6;
      } else steps--;
    }
  }
  return {
    pose,
    bond,
    reset,
    update,
    get cell() {
      return cell;
    },
    get next() {
      return next;
    },
    get isMischief() { return !!note && mischiefNote; },
    takeNote() {
      const text = note || bond.takeMessage();
      note = "";
      mischiefNote = false;
      return text;
    },
    get walking() {
      return !!next || burst > 0;
    },
    /** Keeps the pet in place for a moment, facing (x, z). Call every tick
     *  while a resident walks over and tends it. */
    attend(x: number, z: number, play = false) {
      if (!held) {
        abandon();
        burst = pose.spin = pose.bounce = 0;
        steps = 0;
      }
      held = 0.5;
      playing = play;
      faceAt.x = x;
      faceAt.z = z;
    },
    ride(at: Cell, x: number, z: number, angle: number) {
      abandon(); next = undefined; cell = at; held = 0.5; steps = 0;
      Object.assign(pose, { x, z, heading: angle, lift: 0.88, sit: 1, bounce: 0, spin: 0 });
    },
    dismount() {
      held = 0; pose.lift = 0;
      if (cell) { pose.x = cell[0] + 0.5; pose.z = cell[1] + 0.5; }
    },
    get attended() {
      return held > 0;
    },
    /** Walks the path beside the sofa, then hops up to spot. */
    nestle(path: Cell[], spot: Nest["spot"], stay: number, text = "") {
      if (!cell || nest || held) return false;
      abandon();
      burst = pose.spin = pose.bounce = 0;
      steps = 0;
      nest = {
        path: [...path],
        up: 0,
        stay,
        leaving: false,
        note: text,
        spot: { ...spot },
        base: { x: pose.x, z: pose.z },
      };
      return true;
    },
    /** The sleeper breathes and shifts. Keep the cat on top of them. */
    nestAt(spot: Nest["spot"]) {
      if (nest) Object.assign(nest.spot, spot);
    },
    /** Hop down, for instance when the sleeper wakes up. */
    leaveNest() {
      if (!nest) return;
      if (nest.up > 0) nest.leaving = true;
      else nest = undefined;
    },
    get nesting() {
      return !nest ? undefined : nest.up > 0 ? "up" : "walk";
    },
    pet() {
      abandon();
      burst = pose.spin = pose.bounce = 0;
      pose.affection = 1.6;
      wait = 4;
      steps = 0;
    },
  };
}
export type CatPose = ReturnType<typeof houseCat>["pose"];
