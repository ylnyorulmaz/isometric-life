// A household without a screen. Same rules as main.ts, no rendering.
import { readFileSync, readdirSync } from "node:fs";
import { autonomy } from "../../src/autonomy.ts";
import { remember } from "../../src/ai.ts";
import { layout, validateCatalog } from "../../src/catalog.ts";
import { gridFor } from "../../src/navigation.ts";
import { initialNeeds } from "../../src/needs.ts";
import { balanced, walkPace } from "../../src/personality.ts";
import {
  isSleep,
  slices,
  stepAction,
  stepMovement,
  stepSimulation,
  wakes,
} from "../../src/simulation.ts";
import { advanceSocial, encounter } from "../../src/social.ts";
import { newParcel, sanitizeWorld } from "../../src/world.ts";
import { surround } from "../../src/garden.ts";

const read = (file) =>
  JSON.parse(readFileSync(new URL(file, import.meta.url), "utf8"));
const catalog = readdirSync(new URL("../../items", import.meta.url))
  .filter((f) => f.endsWith(".json"))
  .sort()
  .map((f) => read("../../items/" + f));
validateCatalog(catalog);
layout(catalog.filter(item => item.position));

export function household({
  size = 1,
  speed = 1,
  fps = 60,
  clock = 480,
  sofas = 1,
  needs = {},
  parcel,
  onDone = () => {},
}) {
  // By default the 16×16 house of older saves. "rooms" is the new game's home,
  // with its yard, so residents start outside and walk in by the front door.
  const world = parcel
    ? newParcel(parcel, catalog)
    : sanitizeWorld({ calendarStart: "2026-04-01" }, catalog);
  if (parcel) surround(world, catalog);
  const items = world.instances.map(({ defId, x, z, rot }) => {
    const data = catalog.find((d) => d.id === defId);
    const [w, d] = rot ? [data.size[1], data.size[0]] : data.size;
    return { x, z, w, d, rot, data };
  });
  const sofa = items.find((i) => i.data.id === "sofa");
  // Same footprint, reached by whoever finds the first one taken.
  for (let i = 1; i < sofas; i++) items.push({ ...sofa });
  const grid = gridFor(world.lotW, world.lotD, items);
  const people = Array.from({ length: size }, (_, i) => ({
    record: {
      cell: [i, 0],
      needs: { ...initialNeeds(), ...needs },
      personality: balanced(),
    },
    position: { x: i + 0.5, z: 0.5, heading: 0 },
    route: [],
    recent: [],
    hold: 0,
    queue: { list: [] },
  }));
  const owner = new Map();
  let sim = 0,
    minutesAsleepTogether = 0;
  const { think } = autonomy({
    people,
    items,
    grid: () => grid,
    ctx: () => ({
      lotW: world.lotW,
      lotD: world.lotD,
      structure: world.structure,
    }),
    clock: () => clock,
    reserved: () => false,
    taken: (item) => owner.has(item),
    useItem(p, item, index, path) {
      const { duration } = item.data.interactions[index];
      owner.set(item, p);
      p.pending = { item, index, remaining: duration };
      p.route = path.slice(1);
      return true;
    },
    socialize(a, b, kind, path) {
      a.route = path.slice(1);
      a.pair = b.pair = { a, b, event: encounter(kind) };
      return true;
    },
    idle() {},
  });
  function walk(p, dt) {
    const pace = walkPace(p.record.personality);
    while (p.route.length && dt > 1e-9) {
      const m = stepMovement(
        p.position,
        p.position.heading,
        p.route[0],
        dt * pace,
      );
      p.position = m;
      if (!m.arrived) return;
      p.record.cell = p.route.shift();
      dt = m.left / pace;
    }
  }
  function finish(p, key) {
    remember(p.recent, key, sim);
    onDone(p, key, clock);
  }
  function step(seconds) {
    const before = clock;
    const tick = stepSimulation(
      { seconds, clock, speed, calendarStart: world.calendarStart },
      people,
    );
    clock = tick.clock;
    if (tick.sleeping) minutesAsleepTogether += clock - before;
    sim += tick.dt * 1000;
    think(sim);
    for (const p of people) {
      walk(p, tick.dt);
      if (p.route.length || !p.pending) continue;
      const { item, index } = p.pending;
      const action = item.data.interactions[index];
      const done = isSleep(action)
        ? wakes(p.record.needs, clock, tick.sleeping)
        : stepAction(p.record.needs, action, p.pending, tick.dt);
      if (!done) continue;
      p.pending = undefined;
      owner.delete(item);
      finish(p, item.data.id + ":" + index);
    }
    for (const { pair } of people) {
      if (!pair || pair.a.route.length) continue;
      if (!advanceSocial(pair.event, pair.a.record, pair.b.record, tick.dt))
        continue;
      for (const p of [pair.a, pair.b]) {
        p.pair = undefined;
        p.hold = sim + 6000;
        finish(p, "social:" + pair.event.kind);
      }
    }
  }
  return {
    people,
    items,
    get clock() {
      return clock;
    },
    get minutesAsleepTogether() {
      return minutesAsleepTogether;
    },
    run(minutes) {
      const end = clock + minutes;
      while (clock < end) {
        const s = slices(1 / fps, speed);
        for (let i = 0; i < s.count; i++) step(s.seconds);
      }
    },
  };
}
