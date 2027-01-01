import type { Cell, Rect } from "./catalog.ts";
import {
  neighbors,
  pathTo,
  type PathContext,
  type gridFor,
} from "./navigation.ts";
import { borderEdgeBetween } from "./edges.ts";
import { isCell, type CharacterRecord } from "./state.ts";

type Grid = ReturnType<typeof gridFor>;
export type Order =
  "auto" | "home" | "room" | "spot" | "follow" | "dock" | "wait";
export type Gesture =
  "talk" | "joke" | "thank" | "pat" | "dance" | "scold" | "wipe" | "report" | "spin";
export type RobotSave = {
  name: string;
  battery: number;
  cell: Cell;
  dock: Cell;
  dirt: Cell[];
  bond: number;
  favorite: string;
  waiting: boolean;
  cleaned: number;
  socialDelay?: number;
  charging?: boolean;
  task?:
    | { mode: "home" | "room" | "spot"; target?: Cell }
    | { mode: "follow"; personKey: string };
};
const valid = (n: unknown, fallback: number) =>
  typeof n === "number" && Number.isFinite(n)
    ? Math.min(100, Math.max(0, n))
    : fallback;
const label = (s: unknown) =>
  typeof s === "string" ? s.trim().slice(0, 18) : "";
const dist = (a: Cell, b: Cell) =>
  Math.abs(a[0] - b[0]) + Math.abs(a[1] - b[1]);
// A doorway connects paths, but separates cleaning zones. Furniture doesn't split rooms.
export function zone(start: Cell, ctx: PathContext) {
  const { lotW: w, lotD: d, structure: s } = ctx;
  const edges = new Set([...s.edges, ...s.openings.map((o) => o.edge)]);
  const cells = [start],
    seen = new Set([String(start)]);
  for (const a of cells) {
    const [x, z] = a;
    for (const b of [
      [x + 1, z],
      [x - 1, z],
      [x, z + 1],
      [x, z - 1],
    ] as Cell[]) {
      if (b[0] < 0 || b[1] < 0 || b[0] >= w || b[1] >= d || seen.has(String(b)))
        continue;
      const edge = borderEdgeBetween(w, d, a, b);
      if (edge && edges.has(edge)) continue;
      seen.add(String(b));
      cells.push(b);
    }
  }
  return cells;
}

export function patik(
  saved: Partial<RobotSave> = {},
  note: (text: string, routine?: boolean) => void = () => {},
) {
  const bot = {
    name: label(saved.name) || "Patik",
    battery: valid(saved.battery, 100),
    bond: valid(saved.bond, 30),
    favorite: label(saved.favorite),
    cleaned:
      Number.isSafeInteger(saved.cleaned) && saved.cleaned! > 0
        ? saved.cleaned!
        : 0,
    cell: isCell(saved.cell) ? saved.cell : ([0, 0] as Cell),
    dock: isCell(saved.dock) ? saved.dock : ([0, 0] as Cell),
    x: 0,
    z: 0,
    angle: 0,
    mode: (saved.waiting === true ? "wait" : "auto") as Order,
    active: false,
    dirt: new Map<string, Cell>(),
    dance: 0,
    expression: "",
    moodTime: 0,
    moving: false,
    sweeping: false,
    time: 0,
  };
  if (Array.isArray(saved.dirt))
    for (const c of saved.dirt.slice(0, 32))
      if (isCell(c)) bot.dirt.set(String(c), c);
  let grid: Grid,
    ctx: PathContext,
    reachable = new Set<string>(),
    inside = new Set<string>(),
    route: Cell[] = [],
    targets: Cell[] = [],
    zoneKeys: Set<string> | undefined,
    follow: CharacterRecord | undefined;
  let firstLayout = true;
  let requested: Cell | undefined;
  let delay = 0,
    wander = 0,
    footsteps = 0,
    lastSong = "",
    lastSocial = valid(saved.socialDelay, 0) - 15;
  const previous = new WeakMap<CharacterRecord, Cell>();
  function stop(recenter = true) {
    route = [];
    targets = [];
    zoneKeys = undefined;
    delay = 0;
    bot.moving = bot.sweeping = false;
    requested = undefined;
    if (!recenter) return;
    bot.x = bot.cell[0] + 0.5;
    bot.z = bot.cell[1] + 0.5;
  }
  function layout(
    g: Grid,
    c: PathContext,
    house?: Rect,
    residents: CharacterRecord[] = [],
  ) {
    const restore = firstLayout;
    firstLayout = false;
    grid = g;
    ctx = c;
    inside.clear();
    reachable.clear();
    const center: Cell = [Math.floor(c.lotW / 2), Math.floor(c.lotD / 2)];
    const floors: Cell[] = [];
    const seen = new Set<string>();
    for (let x = 0; x < c.lotW; x++)
      for (let z = 0; z < c.lotD; z++) {
        if (seen.has(x + "," + z)) continue;
        const group = zone([x, z], c);
        const enclosed = !group.some(
          ([i, j]) =>
            i === 0 || j === 0 || i === c.lotW - 1 || j === c.lotD - 1,
        );
        for (const a of group) {
          seen.add(String(a));
          const [i, j] = a;
          if (
            !enclosed &&
            house &&
            (i < house.x ||
              j < house.z ||
              i >= house.x + house.w ||
              j >= house.z + house.d)
          )
            continue;
          if (g.isWalkableAt(i, j)) {
            inside.add(String(a));
            floors.push(a);
          }
        }
      }
    bot.active = !!floors.length;
    stop();
    if (!bot.active) return;
    if (!inside.has(String(bot.dock)))
      bot.dock = floors.sort(
        (a, b) => Math.abs(dist(a, center) - 5) - Math.abs(dist(b, center) - 5),
      )[0];
    const queue = [bot.dock];
    reachable.add(String(bot.dock));
    for (const a of queue)
      for (const n of neighbors(a, c, g))
        if (!reachable.has(String(n))) {
          reachable.add(String(n));
          queue.push(n);
        }
    if (!reachable.has(String(bot.cell)) || (restore && !isCell(saved.cell)))
      bot.cell = bot.dock;
    for (const key of bot.dirt.keys())
      if (!inside.has(key)) bot.dirt.delete(key);
    if (bot.mode !== "wait")
      bot.mode =
        bot.battery <= 20 ||
        bot.mode === "dock" ||
        (restore && saved.charging === true)
          ? "dock"
          : "auto";
    stop();
    // Only restore intent. Revalidate the person, room and route in today's layout.
    const task = saved.task;
    if (!restore || !task || bot.mode !== "auto") return;
    if (task.mode === "home") order("home");
    else if (
      (task.mode === "spot" || task.mode === "room") &&
      isCell(task.target)
    )
      order(task.mode, task.target);
    else if (task.mode === "follow" && typeof task.personKey === "string")
      order(
        "follow",
        undefined,
        residents.find((p) => p.personKey === task.personKey),
      );
  }
  function soil(c: Cell) {
    if (bot.dirt.size < 32 && inside.has(String(c))) bot.dirt.set(String(c), c);
  }
  function track(p: CharacterRecord, minutes: number) {
    const old = previous.get(p),
      c = p.cell;
    if (!old || dist(old, c)) {
      previous.set(p, c);
      if (old && (!inside.has(String(old)) || ++footsteps % 42 === 0)) soil(c);
    }
    if (bot.dirt.size >= 6 && inside.has(String(c))) {
      p.needs.hygiene = Math.max(0, p.needs.hygiene - minutes / 60);
      p.needs.fun = Math.max(0, p.needs.fun - minutes / 120);
    }
  }
  function order(mode: Order, target?: Cell, p?: CharacterRecord) {
    if (!bot.active) return "Şarj için evde yer aç.";
    if (mode !== "dock" && bot.battery <= 20)
      return "Önce biraz şarj olmalıyım.";
    if (
      (mode === "spot" || mode === "room") &&
      (!target || !inside.has(String(target)) || !reachable.has(String(target)))
    )
      return "Evin içinde ulaşılabilir bir yer seç.";
    if (mode === "follow" && (!p || !reachable.has(String(p.cell))))
      return "Oraya ulaşamıyorum.";
    stop(false);
    // Retrace a partial edge before turning. Never snap back or cut a corner.
    if (
      mode !== "wait" &&
      (bot.x !== bot.cell[0] + 0.5 || bot.z !== bot.cell[1] + 0.5)
    )
      route.push(bot.cell);
    requested = target;
    bot.mode = mode;
    follow = p;
    bot.dance = 0;
    if (mode === "dock" && !bot.battery) stopAtDock();
    if (mode === "home" || mode === "room" || mode === "spot") {
      const area =
        mode === "room" ? new Set(zone(target!, ctx).map(String)) : undefined;
      zoneKeys = mode === "spot" ? new Set([String(target)]) : area;
      targets =
        mode === "spot"
          ? []
          : [...bot.dirt.values()].filter(
              (a) => reachable.has(String(a)) && (!area || area.has(String(a))),
            );
      if (!targets.length) {
        if (target) targets.push(target);
        else
          targets = [...inside]
            .filter((key) => reachable.has(key))
            .filter((_, i) => i % 24 === 0)
            .map((key) => key.split(",").map(Number) as Cell);
      }
    }
    return "";
  }
  function stopAtDock() {
    bot.cell = bot.dock;
    stop();
    bot.mode = "dock";
  }
  function gesture(kind: Gesture, p: CharacterRecord) {
    if (!bot.active || bot.battery <= 20) return "Önce şarj olayım.";
    if (kind === "report") return bot.name + " · Pil %" + Math.round(bot.battery) + " · " + bot.cleaned + " kare temizlendi.";
    const good = kind !== "scold",
      reward = bot.time - lastSocial >= 15;
    bot.expression = kind;
    bot.moodTime = 3;
    if (kind === "spin") bot.dance = 7;
    if (kind === "dance" || kind === "joke") bot.dance = 4;
    if (reward) {
      lastSocial = bot.time;
      bot.bond = valid(bot.bond + (good ? 4 : -3), 30);
      if (good) {
        bot.favorite = p.name;
        p.needs.fun = Math.min(100, p.needs.fun + 2);
      }
    }
    const reply = {
      talk:
        bot.bond >= 50
          ? "Seni görünce pilim dolmuş gibi oluyor."
          : "Buralarda bir kırıntı görmüş müydün?",
      joke: "Şakayı anladım. Gülme modülü aranıyor…",
      thank: "Görev tamam. Biraz da övüneceğim.",
      pat: "Bip… bir daha?",
      spin: "Dönüyorum! Başım yok ki dönsün.",
      dance: "Fırçalar piste!",
      scold: "Tamam. Halıyla aramızda.",
      wipe: "Artık ben de parlıyorum!",
    };
    const line = bot.name + " · " + reply[kind];
    if (reward) note(p.name + " robota seslendi. " + line);
    return line;
  }
  function tick(minutes: number, song = "") {
    if (!bot.active || !Number.isFinite(minutes) || minutes <= 0) return;
    // Sleep acceleration can advance several game minutes in one render slice.
    while (minutes > 1e-9) {
      const part = Math.min(minutes, 0.05);
      advance(part, song);
      minutes -= part;
    }
  }
  function advance(minutes: number, song: string) {
    bot.time += minutes;
    bot.moodTime = Math.max(0, bot.moodTime - minutes);
    bot.moving = bot.sweeping = false;
    if (bot.battery <= 20 && bot.mode !== "dock") order("dock");
    if (bot.mode === "dock" && !route.length && !dist(bot.cell, bot.dock)) {
      bot.dance = 0;
      bot.battery = Math.min(100, bot.battery + (minutes * 100) / 120);
      if (bot.battery >= 100) bot.mode = "auto";
      return;
    }
    if (bot.mode === "wait" && bot.dance <= 0) return;
    if (song !== lastSong) {
      lastSong = song;
      if (song && bot.mode === "auto") bot.dance = 6;
    }
    if (bot.dance > 0) {
      bot.dance = Math.max(0, bot.dance - minutes);
      return;
    }
    delay -= minutes;
    if (delay > 0) return;
    if (!route.length) {
      let goal: Cell | undefined;
      if (bot.mode === "dock") goal = bot.dock;
      else if (bot.mode === "follow") {
        if (!follow || !reachable.has(String(follow.cell))) {
          bot.mode = "auto";
          return;
        }
        if (
          dist(bot.cell, follow.cell) &&
          !neighbors(bot.cell, ctx, grid).some((n) => !dist(n, follow!.cell))
        )
          goal = follow.cell;
        else {
          delay = 0.4;
          return;
        }
      } else if (bot.mode === "auto") {
        goal = [...bot.dirt.values()].find((a) => reachable.has(String(a)));
        if (!goal) {
          wander -= 2;
          if (wander <= 0) {
            wander = 55;
            const options = neighbors(bot.cell, ctx, grid).filter((a) =>
              inside.has(String(a)),
            );
            goal = options[Math.floor(bot.time) % options.length];
          }
          if (!goal) {
            delay = 2;
            return;
          }
        }
      } else
        goal = targets
          .sort((a, b) => dist(bot.cell, a) - dist(bot.cell, b))
          .shift();
      if (!goal) {
        bot.mode = "auto";
        zoneKeys = undefined;
        note(bot.name + " süpürmeyi bitirdi.", true);
        return;
      }
      route = pathTo(grid, bot.cell, goal, ctx).slice(1);
      if (bot.mode === "follow") route.pop();
    }
    if (route.length) {
      const [x, z] = route[0],
        dx = x + 0.5 - bot.x,
        dz = z + 0.5 - bot.z,
        n = Math.hypot(dx, dz);
      const f = Math.min(1, (minutes * 1.65) / (n || 1));
      bot.angle = Math.atan2(dx, dz);
      bot.x += dx * f;
      bot.z += dz * f;
      bot.moving = true;
      if (f === 1) {
        bot.cell = route.shift()!;
        if (bot.mode === "follow") route = [];
      }
    }
    bot.sweeping = bot.mode !== "dock" && bot.mode !== "follow";
    if (
      bot.sweeping &&
      (!zoneKeys || zoneKeys.has(String(bot.cell))) &&
      bot.dirt.delete(String(bot.cell))
    ) {
      bot.cleaned++;
      // Every so often the helper celebrates its own work too eagerly.
      if (bot.cleaned % 12 === 0 && bot.mode === "auto") {
        bot.dance = 2;
        note(
          bot.name +
            " son kırıntıyı da yakaladı. Zafer turu atarken kendi fırçasını kovaladı.", true,
        );
      }
    }
    if (!route.length && bot.sweeping) delay = 0.55;
    bot.battery = Math.max(0, bot.battery - (minutes * 100) / 360);
    if (!bot.battery) stopAtDock();
  }
  function snapshot(): RobotSave {
    const { name, battery, bond, cell, dock, favorite, cleaned } = bot;
    return {
      name,
      battery,
      bond,
      cell,
      dock,
      favorite,
      cleaned,
      task:
        bot.mode === "follow" && follow?.personKey
          ? { mode: "follow", personKey: follow.personKey }
          : bot.mode === "room" || bot.mode === "spot" || bot.mode === "home"
            ? { mode: bot.mode, target: requested }
            : undefined,
      waiting: bot.mode === "wait",
      charging: bot.mode === "dock",
      socialDelay: Math.max(0, 15 + lastSocial - bot.time),
      dirt: [...bot.dirt.values()],
    };
  }
  return {
    bot,
    layout,
    track,
    tick,
    order,
    gesture,
    soil,
    snapshot,
    forget(p: CharacterRecord) {
      if (follow === p && bot.mode === "follow") order("auto");
    },
  };
}
export type Patik = ReturnType<typeof patik>;
