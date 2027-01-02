import { toWorld } from "./rotation.ts";
import { log } from "./log.ts";
import * as THREE from "three";
import { group, box, ball } from "./shapes.ts";
import { createFlock, type Perch, type Point } from "./flock.ts";
import { inside } from "./garden.ts";
import type { Item } from "./items.ts";
import type { WorldState } from "./world.ts";

// Short pitch sweeps with a rough, modulated caw. No audio downloads.
function call(ctx: AudioContext, id: number) {
  const now = ctx.currentTime;
  const pitches = [
    [3300, 5100, 3700],
    [820, 540, 410],
    [1040, 1790, 890],
  ][id];
  const duration = [0.135, 0.39, 0.58][id];
  for (let i = 0; i < [3, 2, 1][id]; i++) {
    const start = now + i * duration * 1.45,
      end = start + duration;
    const voice = ctx.createOscillator(),
      gain = ctx.createGain();
    voice.type = id === 1 ? "sawtooth" : id === 2 ? "triangle" : "sine";
    voice.frequency.setValueAtTime(pitches[0], start);
    voice.frequency.exponentialRampToValueAtTime(
      pitches[1],
      start + duration * 0.36,
    );
    voice.frequency.exponentialRampToValueAtTime(pitches[2], end);
    if (id === 1) {
      const rasp = ctx.createOscillator(),
        depth = ctx.createGain();
      rasp.frequency.value = 49;
      depth.gain.value = 100;
      rasp.connect(depth).connect(voice.frequency);
      rasp.start(start);
      rasp.stop(end);
    }
    gain.gain.setValueAtTime(0, start);
    gain.gain.linearRampToValueAtTime([0.025, 0.021, 0.041][id], start + 0.028);
    gain.gain.exponentialRampToValueAtTime(0.0001, end);
    voice.connect(gain).connect(ctx.destination);
    voice.start(start);
    voice.stop(end);
  }
}
// Sparrow, crow, gull, chaffinch and magpie. Relatives share a voice.
const species = [
  { color: 0xa5693c, head: 0x613f33, wing: 0xa5693c, tip: 0x664435 },
  { color: 0x292a36, head: 0x292a36, wing: 0x292a36, tip: 0x353445 },
  { color: 0xfffaf1, head: 0xfffaf1, wing: 0xcad6dc, tip: 0x353445 },
  { color: 0xd98565, head: 0x71889b, wing: 0x5b4a44, tip: 0xf3ead9 },
  { color: 0xf6f1e8, head: 0x23242e, wing: 0x2c3a5a, tip: 0x23242e },
].map((look, id) => ({
  ...look,
  voice: [0, 1, 2, 0, 1][id],
  beak: [0xe39d35, 0x353139, 0xe39d35, 0x8d8f96, 0x353139][id],
  size: [0.7, 0.94, 1.08, 0.7, 0.9][id],
  speed: [4.8, 3.9, 4.2, 4.8, 4][id],
  flap: [23, 13, 9, 23, 14][id],
}));
const LEG = 0.25;

// Spots a bird can stand on right now.
export function landingSpots(
  world: WorldState,
  items: readonly Item[],
  roofline: () => { x: number; y: number; z: number }[],
  walkers: () => { x: number; z: number }[],
): Perch[] {
  const perches: Perch[] = [];
  const quiet = (x: number, z: number) =>
    walkers().every((p) => Math.hypot(p.x - x, p.z - z) > 1.7);
  const open = (x: number, z: number) =>
    !(world.garden && inside(world.garden, x, z)) &&
    !items.some((i) => inside(i, x, z));
  if (world.garden)
    for (let z = 0; z < world.lotD; z++)
      for (let x = 0; x < world.lotW; x++) {
        const holds = () =>
          x < world.lotW &&
          z < world.lotD &&
          open(x, z) &&
          quiet(x + 0.5, z + 0.5);
        if (holds())
          perches.push({ kind: "ground", x: x + 0.5, y: 0, z: z + 0.5, holds });
      }
  const ray = new THREE.Raycaster();
  for (const item of items) {
    if (!item.data.outdoor || item.w * item.d < 2) continue;
    if (item.data.model === "birdfeeder") {
      const {x:left,z:top,rot}=item;
      // The tray projects in front of the roof. Only garden placements
      // invite actual birds; a feeder can still be decorative indoors.
      if (!world.garden || inside(world.garden,left+item.w/2,top+item.d/2)) continue;
      const [dx,dz]=toWorld(0,.49,rot);
      const x=left+item.w/2+dx,z=top+item.d/2+dz;
      const holds=()=>items.includes(item)&&item.x===left&&item.z===top&&item.rot===rot
        && walkers().every(p=>Math.hypot(p.x-x,p.z-z)>.85);
      if(holds())perches.push({kind:"feeder",x,y:1.653,z,holds});
      continue;
    }
    const { x: left, z: top, rot } = item;
    const x = left + item.w / 2 + (Math.random() - 0.5) * 1.1,
      z = top + item.d / 2 + (Math.random() - 0.5) * 1.1;
    item.model.updateWorldMatrix(true, true);
    ray.set(new THREE.Vector3(x, 20, z), new THREE.Vector3(0, -1, 0));
    const hit = ray.intersectObject(item.model, true)[0];
    if (!hit) continue;
    const y = hit.point.y;
    perches.push({
      kind: "item",
      x,
      y,
      z,
      holds: () =>
        items.includes(item) &&
        item.x === left &&
        item.z === top &&
        item.rot === rot &&
        (y > 2 || quiet(x, z)),
    });
  }
  for (const { x, y, z } of roofline())
    perches.push({
      kind: "wall",
      x,
      y,
      z,
      holds: () => roofline().some((p) => p.x === x && p.z === z),
    });
  return perches;
}

// Follow a direction from the lot until the point leaves the screen. Skip
// directions where the camera planes would clip the bird in plain view.
export function wayOut(
  camera: THREE.Camera,
  world: { lotW: number; lotD: number },
) {
  const p = new THREE.Vector3();
  const project = ({ x, y, z }: Point) => p.set(x, y, z).project(camera);
  const hidden = (at: Point) => {
    const { x, y } = project(at);
    return Math.abs(x) > 1.08 || Math.abs(y) > 1.08;
  };
  function exit(angle: number): Point | undefined {
    const start = Math.hypot(world.lotW, world.lotD) / 2 + 3;
    for (let r = start; r < start + 120; r += 1.5) {
      const at = {
        x: world.lotW / 2 + Math.cos(angle) * r,
        y: 7,
        z: world.lotD / 2 + Math.sin(angle) * r,
      };
      if (Math.abs(project(at).z) > 0.98) return;
      if (hidden(at)) return at;
    }
  }
  return { hidden, exit };
}

export function gardenBirds(
  scene: THREE.Scene,
  camera: THREE.Camera,
  world: WorldState,
  items: readonly Item[],
  roofline: () => { x: number; y: number; z: number }[],
  walkers: () => { x: number; z: number }[],
) {
  let audio: AudioContext | undefined,
    enabled = true;
  const toggle = document.querySelector<HTMLButtonElement>("#birds")!;
  try {
    enabled = localStorage.getItem("sude-birds") !== "off";
  } catch (error) { log("warn", "Kuş sesi ayarı okunamadı", error); }
  function mute(error: unknown) {
    enabled = false;
    label();
    log("warn", "Kuş sesleri durduruldu", error);
  }
  function unlock() {
    if (!enabled || !window.AudioContext) return;
    try {
      audio ??= new AudioContext();
      if (audio.state === "suspended") void audio.resume().catch(mute);
    } catch (error) { mute(error); }
  }
  for (const event of ["pointerup", "click", "keydown"])
    window.addEventListener(event, unlock);
  function label() {
    toggle.textContent = "Kuş sesleri · " + (enabled ? "Açık" : "Kapalı");
    toggle.setAttribute("aria-pressed", String(enabled));
  }
  label();
  toggle.onclick = () => {
    enabled = !enabled;
    label();
    try {
      localStorage.setItem("sude-birds", enabled ? "on" : "off");
    } catch (error) { log("warn", "Kuş sesi ayarı saklanamadı", error); }
    if (enabled) unlock();
    else void audio?.suspend().catch(error => log("warn", "Kuş sesi askıya alınamadı", error));
  };
  const models = species.map((look) => {
    const bird = group(scene);
    bird.scale.setScalar(look.size);
    bird.visible = false;
    const body = group(bird, 0, LEG, 0);
    ball(body, look.color, 0, 0, 0, 0.34, 0.16, 0.14);
    ball(body, look.head, 0.24, 0.11, 0, 0.146, 0.138, 0.13);
    box(body, look.beak, 0.42, 0.1, 0, 0.17, 0.06, 0.07);
    box(body, look.wing, -0.34, 0.025, 0, 0.29, 0.05, 0.19).rotation.z = -0.14;
    const wings = [-1, 1].map((side) => {
      const wing = group(body);
      box(wing, look.wing, 0, 0.03, side * 0.24, 0.26, 0.055, 0.47);
      box(
        wing,
        look.tip,
        -0.09,
        0.03,
        side * 0.56,
        0.16,
        0.045,
        0.25,
      ).rotation.y = -side * 0.42;
      return wing;
    });
    const legs = group(bird);
    for (const z of [-0.06, 0.06]) {
      box(legs, look.beak, 0, 0.08, z, 0.03, 0.18, 0.03);
      box(legs, look.beak, 0.04, 0.01, z, 0.12, 0.02, 0.05);
    }
    return { bird, body, wings, legs, fold: 0 };
  });
  const flock = createFlock(
    species.map((s) => s.speed),
    {
      size: () => ({ w: world.lotW, d: world.lotD }),
      perches: () => landingSpots(world, items, roofline, walkers),
      ...wayOut(camera, world),
    },
  );
  let time = 0,
    next = 3;
  return (dt: number, night: boolean) => {
    time += dt;
    flock.update(dt, night);
    for (const b of flock.birds) {
      const model = models[b.id],
        { bird, body, wings, legs } = model;
      bird.visible = b.state !== "away";
      if (!bird.visible) continue;
      const resting = b.state === "perched",
        t = time + b.id * 2.3;
      bird.position.set(b.at.x, b.at.y, b.at.z);
      model.fold += (Number(resting) - model.fold) * Math.min(1, dt * 9);
      const fold = model.fold;
      // Look around between hops of the head. Peck only on the grass.
      bird.rotation.y =
        -b.heading + (resting ? 0.5 * Math.sign(Math.sin(t * 1.3)) * fold : 0);
      const peck =
        (b.perch?.kind === "ground" || b.perch?.kind === "feeder") && Math.sin(t * 0.9) > 0.2
          ? Math.max(0, Math.sin(t * 9))
          : 0;
      const climb = Math.atan2(
        b.velocity.y,
        Math.hypot(b.velocity.x, b.velocity.z) + 1.5,
      );
      body.rotation.z = resting ? 0.16 - peck * 0.75 : climb * 0.6;
      legs.visible = resting || b.state === "landing";
      // Glide only in level flight. Climbing and landing take steady beats.
      const glide = Math.abs(climb) < 0.25 && Math.sin(t * 1.4) > 0.4;
      const beat =
        0.2 + Math.sin(time * species[b.id].flap) * (glide ? 0.07 : 0.51);
      wings.forEach((wing, i) => {
        const side = i ? 1 : -1;
        wing.rotation.x = -side * beat * (1 - fold);
        wing.rotation.y = -side * 1.45 * fold;
        wing.position.z = side * 0.11 * fold;
        wing.scale.setScalar(1 - 0.38 * fold);
      });
    }
    if (enabled && audio?.state === "running" && time >= next) {
      const here = flock.birds.filter((b) => b.state !== "away");
      if (night || !here.length) return;
      const singer = here[Math.floor(Math.random() * here.length)];
      try { call(audio, species[singer.id].voice); } catch (error) { mute(error); }
      next = time + 8 + Math.random() * 9;
    }
  };
}
