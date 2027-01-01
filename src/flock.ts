// Where the garden birds are and what they do next. No DOM or Three.js here.
export type Point = { x: number; y: number; z: number };
export type Perch = Point & {
  kind: "ground" | "item" | "wall" | "feeder";
  // False once the tree is sold, the wall is lowered or someone walks by.
  holds: () => boolean;
};
export type Sky = {
  size: () => { w: number; d: number };
  perches: () => Perch[];
  // Nearest point out of sight in this direction, if there is one.
  exit: (angle: number) => Point | undefined;
  hidden: (p: Point) => boolean;
};
type Leg = {
  from: Point;
  to: Point;
  start: Point;
  end: Point;
  time: number;
  length: number;
};
export type Bird = {
  id: number;
  speed: number;
  state: "away" | "flying" | "landing" | "perched" | "leaving";
  at: Point;
  velocity: Point;
  heading: number;
  perch?: Perch;
  wait: number;
  stay: number;
};
type Flyer = Bird & { legs: Leg[]; from: number };

export const MAX_VISITORS = 3;
// Clears the treetops, so only takeoff and landing pass between branches.
export const CRUISE = 4.4;
const still = (): Point => ({ x: 0, y: 0, z: 0 });
const gap = (a: Point, b: Point) =>
  Math.hypot(a.x - b.x, a.y - b.y, a.z - b.z);
const flat = (a: Point, b: Point) => Math.hypot(a.x - b.x, a.z - b.z);

export function createFlock(
  speeds: number[],
  sky: Sky,
  random: () => number = Math.random,
) {
  const between = (a: number, b: number) => a + (b - a) * random();
  const birds: Flyer[] = speeds.map((speed, id) => ({
    id,
    speed,
    state: "away",
    at: still(),
    velocity: still(),
    heading: 0,
    wait: 0,
    stay: 0,
    legs: [],
    from: 0,
  }));
  let arrival = 0.5,
    last = -1;

  // Each leg starts with the velocity the previous one ends with.
  function fly(b: Flyer, to: Point, end: Point) {
    const prev = b.legs.at(-1);
    const from = prev?.to ?? { ...b.at },
      start = prev?.end ?? { ...b.velocity };
    b.legs.push({
      from,
      to,
      start,
      end,
      time: 0,
      length: Math.max(0.5, gap(from, to) / b.speed),
    });
  }
  function through(b: Flyer, points: Point[]) {
    points.forEach((p, i) => {
      const before = i ? points[i - 1] : (b.legs.at(-1)?.to ?? b.at);
      const after = points[i + 1] ?? p;
      const d = gap(before, after) || 1,
        s = b.speed / d;
      fly(b, p, {
        x: (after.x - before.x) * s,
        y: (after.y - before.y) * s,
        z: (after.z - before.z) * s,
      });
    });
  }
  function takeOff(b: Flyer) {
    if (b.state === "perched")
      b.velocity = {
        x: Math.cos(b.heading) * 0.9,
        y: 2.6,
        z: Math.sin(b.heading) * 0.9,
      };
    b.perch = undefined;
    b.legs = [];
    b.wait = 0;
    if (b.at.y >= CRUISE - 0.6) return;
    fly(
      b,
      {
        x: b.at.x + Math.cos(b.heading) * 2,
        y: CRUISE + 0.2,
        z: b.at.z + Math.sin(b.heading) * 2,
      },
      {
        x: Math.cos(b.heading) * b.speed,
        y: 0.6,
        z: Math.sin(b.heading) * b.speed,
      },
    );
  }
  // Part of a lap around the house, or a few turns across and past the fence.
  function wander(b: Flyer) {
    takeOff(b);
    b.state = "flying";
    const { w, d } = sky.size();
    const points: Point[] = [];
    if (random() < 0.4) {
      const turn = random() < 0.5 ? -1 : 1,
        first = Math.atan2(b.at.z - d / 2, b.at.x - w / 2);
      const steps = 2 + Math.floor(random() * 4);
      for (let i = 1; i <= steps; i++) {
        const a = first + turn * i * 0.8,
          r = between(0.42, 0.56);
        points.push({
          x: w / 2 + Math.cos(a) * w * r,
          y: between(CRUISE, 6.2),
          z: d / 2 + Math.sin(a) * d * r,
        });
      }
    } else
      for (let i = 1 + Math.floor(random() * 3); i > 0; i--)
        points.push({
          x: between(-5, w + 5),
          y: between(CRUISE, 6.8),
          z: between(-5, d + 5),
        });
    through(b, points);
  }
  function land(b: Flyer) {
    const free = sky
      .perches()
      .filter(
        (p) =>
          flat(p, b.at) > 2 &&
          birds.every((o) => o === b || !o.perch || flat(o.perch, p) > 1.4),
      );
    // Choose the kind first. Grass has far more spots than the trees do.
    const kinds = [...new Set(free.map((p) => p.kind))];
    const kind = kinds[Math.floor(random() * kinds.length)];
    const spots = free.filter((p) => p.kind === kind);
    const perch = spots[Math.floor(random() * spots.length)];
    if (!perch) return wander(b);
    takeOff(b);
    b.state = "landing";
    b.perch = perch;
    const from = b.legs.at(-1)?.to ?? b.at;
    const d = flat(perch, from) || 1;
    const x = (perch.x - from.x) / d,
      z = (perch.z - from.z) / d;
    fly(
      b,
      {
        x: perch.x - x * 1.6,
        y: Math.max(CRUISE - 0.2, perch.y + 1),
        z: perch.z - z * 1.6,
      },
      { x: x * 1.6, y: -1.2, z: z * 1.6 },
    );
    fly(
      b,
      { x: perch.x, y: perch.y, z: perch.z },
      { x: x * 0.4, y: -0.5, z: z * 0.4 },
    );
  }
  function way(avoid?: number) {
    for (let i = 0; i < 24; i++) {
      const angle = random() * Math.PI * 2;
      if (avoid !== undefined && Math.cos(angle - avoid) > 0.5) continue;
      const point = sky.exit(angle);
      if (point) return { angle, point };
    }
  }
  function leave(b: Flyer) {
    const out = way(b.from);
    if (!out) return wander(b);
    takeOff(b);
    b.state = "leaving";
    through(b, [out.point]);
  }
  function enter(b: Flyer) {
    const origin = way();
    if (!origin) return;
    const { w, d } = sky.size();
    b.at = { ...origin.point };
    b.from = origin.angle;
    b.heading = origin.angle + Math.PI;
    b.velocity = {
      x: Math.cos(b.heading) * b.speed,
      y: 0,
      z: Math.sin(b.heading) * b.speed,
    };
    b.legs = [];
    b.stay = between(22, 60);
    b.state = "flying";
    through(b, [
      { x: between(2, w - 2), y: between(CRUISE, 6), z: between(2, d - 2) },
    ]);
  }
  function vanish(b: Flyer) {
    b.state = "away";
    b.legs = [];
    b.perch = undefined;
    last = b.id;
  }
  function move(b: Flyer, dt: number) {
    const leg = b.legs[0];
    if (!leg) return;
    leg.time = Math.min(leg.length, leg.time + dt);
    const n = leg.length,
      t = leg.time / n;
    const curve = (k: "x" | "y" | "z") => {
      const p = leg.from[k],
        q = leg.to[k],
        u = leg.start[k] * n,
        v = leg.end[k] * n;
      const a = 2 * (p - q) + u + v,
        c = 3 * (q - p) - 2 * u - v;
      b.at[k] = ((a * t + c) * t + u) * t + p;
      b.velocity[k] = ((3 * a * t + 2 * c) * t + u) / n;
    };
    curve("x");
    curve("y");
    curve("z");
    if (Math.hypot(b.velocity.x, b.velocity.z) > 0.15) {
      const want = Math.atan2(b.velocity.z, b.velocity.x);
      const turn = Math.atan2(
        Math.sin(want - b.heading),
        Math.cos(want - b.heading),
      );
      b.heading += Math.max(-6 * dt, Math.min(6 * dt, turn));
    }
    if (t === 1) b.legs.shift();
  }
  function outside(p: Point) {
    const { w, d } = sky.size();
    return p.x < -2 || p.z < -2 || p.x > w + 2 || p.z > d + 2;
  }
  function update(dt: number, night: boolean) {
    for (const b of birds) {
      if (b.state === "away") continue;
      b.stay -= dt;
      move(b, dt);
      if (b.state === "leaving") {
        if (outside(b.at) && sky.hidden(b.at)) vanish(b);
        // The camera moved or zoomed out, so the edge is further away now.
        else if (!b.legs.length) leave(b);
      } else if (night) leave(b);
      else if (b.perch && !b.perch.holds()) wander(b);
      else if (b.state === "perched") {
        b.wait -= dt;
        if (b.wait > 0) continue;
        if (b.stay <= 0) leave(b);
        else if (random() < 0.35) land(b);
        else wander(b);
      } else if (!b.legs.length) {
        if (b.state === "landing") {
          b.state = "perched";
          b.velocity = still();
          b.wait = between(5, 15);
        } else if (b.stay <= 0) leave(b);
        else if (random() < 0.7) land(b);
        else wander(b);
      }
    }
    if (night) return;
    arrival -= dt;
    if (arrival > 0) return;
    arrival = between(5, 16);
    const away = birds.filter((b) => b.state === "away");
    if (birds.length - away.length >= MAX_VISITORS) return;
    // The one that has just gone lets another bird visit first.
    const others = away.filter((b) => b.id !== last);
    const pool = others.length ? others : away;
    enter(pool[Math.floor(random() * pool.length)]);
  }
  return { birds: birds as readonly Bird[], update };
}
