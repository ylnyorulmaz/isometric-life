import * as THREE from "three";
import { group, box, ball } from "./shapes.ts";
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
export function gardenBirds(scene: THREE.Scene, world: WorldState) {
  let audio: AudioContext | undefined,
    enabled = true;
  const toggle = document.querySelector<HTMLButtonElement>("#birds")!;
  try {
    enabled = localStorage.getItem("sude-birds") !== "off";
  } catch {}
  function unlock() {
    if (!enabled || !window.AudioContext) return;
    try {
      audio ??= new AudioContext();
      if (audio.state === "suspended") void audio.resume().catch(() => {});
    } catch {}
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
    } catch {}
    if (enabled) unlock();
    else void audio?.suspend();
  };
  const flock = [0xa5693c, 0x292a36, 0xfffaf1].map((color, id) => {
    const bird = group(scene);
    bird.scale.setScalar([0.7, 0.94, 1.08][id]);
    ball(bird, color, 0, 0, 0, 0.34, 0.16, 0.14);
    ball(bird, id === 0 ? 0x613f33 : color, 0.24, 0.11, 0, 0.146, 0.138, 0.13);
    box(bird, id === 1 ? 0x353139 : 0xe39d35, 0.42, 0.1, 0, 0.17, 0.06, 0.07);
    box(bird, color, -0.34, 0.025, 0, 0.29, 0.05, 0.19).rotation.z = -0.14;
    const wings = [-1, 1].map((side) => {
      const wing = group(bird);
      box(
        wing,
        id === 2 ? 0xcad6dc : color,
        0,
        0.03,
        side * 0.24,
        0.26,
        0.055,
        0.47,
      );
      box(
        wing,
        id === 0 ? 0x664435 : 0x353445,
        -0.09,
        0.03,
        side * 0.56,
        0.16,
        0.045,
        0.25,
      ).rotation.y = -side * 0.42;
      return wing;
    });
    return { bird, wings };
  });
  let time = 0,
    next = 3,
    species = 0;
  // Rounded rectangular orbits keep the birds above the four strips of grass.
  function track(t: number) {
    const x = Math.cos(t),
      z = Math.sin(t),
      k = Math.pow(x ** 8 + z ** 8, -1 / 8);
    return [
      world.lotW / 2 + x * k * (world.lotW / 2 - 1),
      world.lotD / 2 + z * k * (world.lotD / 2 - 1),
    ];
  }
  return (dt: number, night: boolean) => {
    time += dt;
    flock.forEach(({ bird, wings }, i) => {
      bird.visible = !night;
      if (night) return;
      const t = time * [0.31, -0.21, 0.25][i] + i * 2.3;
      const [x, z] = track(t),
        [a, b] = track(t + (i === 1 ? -0.01 : 0.01));
      bird.position.set(x, 3.6 + i * 0.48 + 0.29 * Math.sin(t * 4), z);
      bird.rotation.y = -Math.atan2(b - z, a - x);
      wings[0].rotation.x =
        0.2 +
        Math.sin(time * [23, 13, 9][i]) * (Math.sin(t * 5) > 0.4 ? 0.07 : 0.51);
      wings[1].rotation.x = -wings[0].rotation.x;
    });
    if (!night && enabled && audio?.state === "running" && time >= next) {
      call(audio, species);
      species = (species + 1) % 3;
      next = time + 8 + Math.random() * 9;
    }
  };
}
