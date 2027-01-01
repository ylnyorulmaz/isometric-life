// Ev hayvanlarıyla etkileşimler: sev, başını okşa, oyna, uzun oyna.
// Sakin hayvanın yanına yürür, çömelir ve eylem bitince etkiler uygulanır.
import type { character } from "./actor.ts";
import type { Cell } from "./catalog.ts";
import { meters, type Effects, type Need } from "./needs.ts";
import { resetPose } from "./poses.ts";
import { THIGH_LENGTH, SHIN_LENGTH } from "./anatomy.ts";

type Rig = ReturnType<typeof character>;

// Durations are simulation seconds: at 1× one real second, one game minute.
export const careKinds = {
  pet: {
    label: "Sev",
    time: "6 sn",
    duration: 6,
    gains: { fun: 4, social: 6, energy: -1 },
    bond: 2,
    play: false,
    verb: "ile vakit geçirip onu sevdi",
  },
  scratch: {
    label: "Başını okşa",
    time: "10 sn",
    duration: 10,
    gains: { fun: 6, social: 9, energy: -2 },
    bond: 3,
    play: false,
    verb: "ile oturup onu okşadı",
  },
  play: {
    label: "Oyna",
    time: "1 dk",
    duration: 60,
    gains: { fun: 20, social: 14, energy: -4 },
    bond: 5,
    play: true,
    verb: "ile oynadı",
  },
  play2: {
    label: "Uzun oyna",
    time: "2 dk",
    duration: 120,
    gains: { fun: 32, social: 18, energy: -8 },
    bond: 8,
    play: true,
    verb: "ile uzun uzun oynadı",
  },
  brush: {
    label: "Tüylerini tara", time: "14 sn", duration: 14,
    gains: { fun: 5, social: 10, energy: -2 }, bond: 4, play: false,
    verb: "ile ilgilendi, tüylerini taradı",
  },
  train: {
    label: "Pati vermeyi öğret", time: "20 sn", duration: 20,
    gains: { fun: 12, social: 8, energy: -3 }, bond: 4, play: true,
    verb: "ile pati verme alıştırması yaptı",
  },
  yarn: {
    label: "Yün yumağıyla oyna", time: "18 sn", duration: 18,
    gains: { fun: 17, social: 12, energy: -3 }, bond: 5, play: true,
    verb: "ile yün yumağı oynadı",
  },
  "dog-ball": {
    label:"Topla oyna", time:"20 sn", duration:20,
    gains:{fun:20,social:14,energy:-4}, bond:6, play:true, verb:"ile top oynadı",
  },
  play3: {
    label: "Oyun maratonu",
    time: "3 dk",
    duration: 180,
    gains: { fun: 42, social: 22, energy: -12 },
    bond: 10,
    play: true,
    verb: "ile uzun uzun oynadı",
  },
} satisfies Record<
  string,
  {
    label: string;
    time: string;
    duration: number;
    gains: Effects;
    bond: number;
    play: boolean;
    verb: string;
  }
>;
export type CareKind = keyof typeof careKinds;
export const careOrder = (Object.keys(careKinds) as CareKind[]).filter(k=>k!=="yarn"&&k!=="dog-ball");

export const careLabel = (kind: CareKind) =>
  careKinds[kind].label + " · " + careKinds[kind].time;

/** Which needs rise or fall, for tooltips. */
export function careSummary(kind: CareKind) {
  const gains = careKinds[kind].gains as Partial<Record<Need, number>>;
  return (Object.keys(gains) as Need[])
    .map((k) => meters[k].label + (gains[k]! > 0 ? " ↑" : " ↓"))
    .concat("Bağ ↑")
    .join(" · ");
}

/** Journal line, e.g. "Ada, Tarçın ile oynadı." */
export function careSentence(person: string, pet: string, kind: CareKind) {
  return person + ", " + pet + " " + careKinds[kind].verb + ".";
}

export const MAX_BOND = 100;
export const readBond = (value: unknown) =>
  typeof value === "number" && Number.isFinite(value)
    ? Math.max(0, Math.min(MAX_BOND, Math.round(value)))
    : 0;
export const addBond = (bond: unknown, kind: CareKind) =>
  Math.min(MAX_BOND, readBond(bond) + careKinds[kind].bond);
export function bondLabel(bond: unknown) {
  const b = readBond(bond);
  return b >= 60
    ? "Can dostu"
    : b >= 30
      ? "Yakın"
      : b >= 10
        ? "Isınıyor"
        : "Yeni tanışıyorlar";
}

/** A walkable tile beside the pet that the resident can reach and touch from.
 *  Prefers the side nearest to the resident. */
export function careSpot(
  pet: Cell,
  from: Cell,
  open: (c: Cell) => boolean,
  touch: (a: Cell, b: Cell) => boolean,
): Cell | undefined {
  const sides: Cell[] = [
    [pet[0] + 1, pet[1]],
    [pet[0] - 1, pet[1]],
    [pet[0], pet[1] + 1],
    [pet[0], pet[1] - 1],
  ];
  return sides
    .filter((c) => open(c) && touch(c, pet))
    .sort(
      (a, b) =>
        Math.hypot(a[0] - from[0], a[1] - from[1]) -
        Math.hypot(b[0] - from[0], b[1] - from[1]),
    )[0];
}

const ease = (v: number) => {
  const c = Math.min(1, Math.max(0, v));
  return c * c * (3 - 2 * c);
};

// Squat geometry: thigh forward by a, knee back by b. The hip drops so that the
// feet stay on the floor, and the body shifts back over the heels.
const THIGH = 1.55,
  KNEE = 2.35;
const ankleY =
  -THIGH_LENGTH * Math.cos(THIGH) - SHIN_LENGTH * Math.cos(THIGH - KNEE);
const ankleZ =
  THIGH_LENGTH * Math.sin(THIGH) + SHIN_LENGTH * Math.sin(THIGH - KNEE);
export const SQUAT_DROP = THIGH_LENGTH + SHIN_LENGTH + ankleY;

/** Crouches beside the pet and strokes, scratches or plays with it.
 *  t is seconds since the touch began, left the seconds still to go. */
export function carePose(
  rig: Rig,
  target: { x: number; z: number },
  kind: CareKind,
  t: number,
  left: number,
) {
  resetPose(rig);
  const { actor, body, legs, knees, arms, elbows, ankles, head, spine } = rig;
  const f = ease(Math.min(t / 0.6, left / 0.6));
  const yaw = Math.atan2(
    target.x - actor.position.x,
    target.z - actor.position.z,
  );
  const delta = yaw - actor.rotation.y;
  actor.rotation.y += Math.atan2(Math.sin(delta), Math.cos(delta)) * Math.min(1, f * 2);
  const h = rig.height;
  body.position.y = -SQUAT_DROP * h * f;
  body.position.z = -ankleZ * 0.8 * h * f;
  for (const leg of legs) leg.rotation.x = -THIGH * f;
  for (const knee of knees) knee.rotation.x = KNEE * f;
  for (const ankle of ankles) ankle.rotation.x = (THIGH - KNEE) * f;
  spine.rotation.x = 0.42 * f;
  head.rotation.x = 0.3 * f;
  for (const eye of rig.eyes) eye.scale.y *= 1 - 0.35 * f;
  rig.expression[0] = -0.3 * f;
  const care = careKinds[kind];
  if (!care.play) {
    // One hand rests on the knee, the other strokes the back or the head.
    const slow = kind === "pet";
    const beat = Math.sin(t * (slow ? 3.2 : 9));
    arms[0].rotation.x = -0.55 * f;
    elbows[0].rotation.x = -0.9 * f;
    arms[1].rotation.x = -(slow ? 0.95 + 0.22 * beat : 1.05 + 0.06 * beat) * f;
    arms[1].rotation.y = (slow ? 0 : 0.12 * Math.sin(t * 4.5)) * f;
    elbows[1].rotation.x = -(slow ? 0.25 : 0.55 + 0.25 * beat) * f;
    head.rotation.z = 0.12 * Math.sin(t * 1.3) * f;
  } else {
    // Playful swipes from side to side, with the odd tease held up high.
    const swing = Math.sin(t * 4.2);
    const tease = Math.max(0, Math.sin(t * 0.9)) ** 6;
    for (const [i, arm] of arms.entries()) {
      const s = i ? 1 : -1;
      arm.rotation.x =
        -(0.9 + 0.3 * Math.max(0, s * swing) + (i ? 1.1 * tease : 0)) * f;
      arm.rotation.z = s * 0.25 * swing * f;
      elbows[i].rotation.x = -(0.35 + (i ? 0.4 * tease : 0)) * f;
    }
    body.rotation.z = 0.06 * swing * f;
    head.rotation.y = 0.25 * swing * f;
    rig.expression[1] = 0.4 * Math.max(0, Math.sin(t * 6)) * f;
    if(kind==="yarn" && f>.2 && rig.yarn){
      const yarn=rig.yarn;
      yarn.visible=true;
      yarn.position.set(.24*swing,.34+.13*Math.abs(Math.sin(t*5)),-body.position.z+.68);
      yarn.rotation.z=t*5;
    }
    if(kind==="dog-ball"&&f>.2&&rig.dogToy){
      const toy=rig.dogToy;
      toy.visible=true;
      // Tease the toy at nose height, rolling it left and right near the
      // dog rather than teleporting a pet through a wall.
      toy.position.set(.28*swing,.45+.20*Math.abs(Math.sin(t*4)),-body.position.z+.74);
      toy.rotation.z=t*4;
    }
  }
}
