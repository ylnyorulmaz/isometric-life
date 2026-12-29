import { intensity, type Emotion } from "./emotions.ts";
import type { character } from "./actor.ts";
import { THIGH_LENGTH as thigh, SHIN_LENGTH as shin } from "./anatomy.ts";
import { moodScore, type Needs } from "./needs.ts";
import { walkPace, type Personality } from "./personality.ts";

type Rig = ReturnType<typeof character>;
const tau = 2 * Math.PI;
const clamp = (n: number) => Math.min(1, Math.max(0, n));
const smooth = (n: number) => clamp(n) ** 2 * (3 - 2 * clamp(n));
export const strideLength = 1.6;
export function motionState(seed: number) {
  return { time: ((seed * 0.61803399) % 1) * 9, cycle: 0, weight: 0, run: 0 };
}
type Motion = ReturnType<typeof motionState>;

// During stance the foot moves backwards at ground speed relative to the
// advancing hip. The second half-cycle lifts and returns it to heel strike.
// run blends into a longer, bent-kneed stride that leaves the ground between
// steps.
export function gait(rig: Rig, cycle: number, weight: number, run = 0) {
  const { legs, knees, ankles, body } = rig;
  const reach = (strideLength / 4) * (1 + 0.5 * run);
  const phase = (cycle % 0.5) * 2;
  const support = reach * (1 - 2 * phase) * weight;
  const length = thigh + shin;
  const drop =
    length - Math.sqrt(length * length - support * support) + 0.012 * weight;
  const crouch = 0.035 * run * weight;
  const flight = 0.04 * run * weight * Math.cos(Math.PI * phase) ** 2;
  body.position.y = (flight - drop - crouch) * rig.height;
  for (let i = 0; i < 2; i++) {
    const p = (cycle + i * 0.5) % 1;
    const swing = p >= 0.5;
    const u = swing ? (p - 0.5) * 2 : 0;
    const forward = swing ? reach * (2 * smooth(u) - 1) * weight : support;
    const lift = (0.16 + 0.13 * run) * Math.sin(Math.PI * u) ** 2 * weight;
    const vertical = length - drop - crouch - lift;
    // Solve the knee and thigh in the sagittal plane. Preserve the sole's
    // orientation during support and roll the toe only while it clears the floor.
    const cos =
      (vertical * vertical + forward * forward - thigh * thigh - shin * shin) /
      (2 * thigh * shin);
    const knee = Math.acos(Math.min(1, Math.max(-1, cos)));
    const hip =
      -Math.atan2(forward, vertical) -
      Math.atan2(shin * Math.sin(knee), thigh + shin * Math.cos(knee));
    legs[i].rotation.x = hip;
    knees[i].rotation.x = knee;
    ankles[i].rotation.x = -hip - knee + lift * 1.1 * Math.cos(Math.PI * u);
  }
}

// Two slightly different intervals avoid synchronized blinking across a room.
export function blink(time: number) {
  const pulse = (center: number) =>
    1 - smooth(Math.abs((time % 8.7) - center) / 0.135);
  return Math.max(pulse(2.42), pulse(6.97));
}

export function locomotion(
  rig: Rig,
  state: Motion,
  needs: Needs,
  traits: Personality,
  step: number,
  dt: number,
  running = false,
  emotion?: Emotion,
) {
  if (dt <= 0) return;
  state.time += dt;
  // Ease between walking and running instead of snapping.
  const was = state.run ?? 0;
  state.run = running
    ? Math.min(1, was + 5 * dt)
    : Math.max(0, was - 5 * dt);
  const r = state.run;
  state.cycle = (state.cycle + step / (strideLength * (1 + 0.5 * r))) % 1;
  state.weight =
    step > 0
      ? Math.min(1, state.weight + step * 3)
      : Math.max(0, state.weight - 7 * dt);
  const { time: t, cycle, weight: w } = state;
  const tired = clamp((38 - needs.energy) / 28);
  const feeling = moodScore(needs);
  const stress = Math.max(
    clamp((55 - feeling.score) / 32),
    clamp((31 - needs[feeling.lowest]) / 20),
  );
  const joy = clamp((feeling.score - 57) / 23) * (1 - stress);
  const breath = Math.sin(t * (1.85 + stress * 0.65));
  const sway = Math.sin(t * 1.17);
  const turn = Math.cos(cycle * tau) * w;
  const idle = 1 - w;
  const yawn =
    tired * idle * smooth(((t % 10) - 5) * 2) * smooth((7.1 - (t % 10)) * 2);
  const { spine, head, arms, elbows, eyes, expression } = rig;
  gait(rig, cycle, w, r);
  spine.scale.y = 1 + 0.012 * breath * idle;
  spine.scale.z = 1 + 0.018 * breath * idle;
  spine.rotation.set(
    0.085 * w +
      0.17 * r * w +
      0.15 * tired +
      0.07 * stress -
      0.032 * joy +
      0.015 * breath,
    -0.15 * turn + 0.035 * sway * idle,
    0.035 * Math.sin(cycle * tau) * w + 0.052 * sway * idle,
  );
  head.rotation.set(
    0.14 * tired +
      0.08 * stress -
      0.05 * joy -
      0.055 * w -
      0.1 * r * w -
      0.22 * yawn,
    0.11 * turn + idle * 0.34 * Math.sin(t * 0.79) ** 5,
    0.04 * idle * Math.sin(t * 1.35) + 0.07 * stress,
  );
  const vigor = walkPace(traits) - 0.33 * tired;
  for (let i = 0; i < 2; i++) {
    const side = i ? 1 : -1;
    arms[i].rotation.set(
      -side * turn * 0.51 * vigor * (1 + 0.7 * r) -
        0.04 +
        0.028 * breath * idle -
        (i ? 0.95 * yawn : 0),
      i ? -0.58 * yawn : 0,
      side * (0.07 + 0.04 * joy) - (i ? 0.16 * yawn : 0),
    );
    elbows[i].rotation.x =
      -0.1 -
      w * (0.16 + 0.12 * side * turn + 1.1 * r) -
      (i ? 2.05 * yawn : 0);
  }
  // Expression channels are frown, open mouth and brow tension.
  expression[0] = 0.32 + 0.68 * stress - 0.5 * joy;
  expression[1] = 0.98 * yawn;
  expression[2] = -0.78 * stress - 0.18 * joy;
  // Blend over the existing needs pose, leaving planted feet and task poses alone.
  if (emotion) {
    const strength = intensity(emotion);
    const impulse = idle * strength ** 8;
    const angry = emotion.trigger === "anger";
    const hurt = emotion.trigger === "hurt";
    if(emotion.trigger==="longing"){
      head.rotation.x+=.16*strength;
      head.rotation.z-=.08*strength;
      spine.rotation.x+=.06*strength;
      expression[0]+=(.48-expression[0])*strength;
    } else if (angry || hurt) {
      expression[0] += (1 - expression[0]) * strength;
      expression[2] += ((angry ? -1 : 0.6) - expression[2]) * strength;
      if (angry) {
        head.rotation.y += 0.32 * Math.sin(t * 6) * impulse;
        spine.rotation.x += 0.09 * strength;
        for (const elbow of elbows) elbow.rotation.x -= 0.7 * impulse;
      } else {
        head.rotation.x += 0.24 * strength;
        head.rotation.y -= 0.45 * impulse;
        spine.rotation.x += 0.12 * strength;
      }
    } else {
      const laugh = emotion.trigger === "joy" || emotion.trigger === "play";
      const lift = laugh ? 0.5 + 0.5 * Math.sin(9 * t) : 0.4;
      expression[0] -= (expression[0] + 0.22) * strength * (1 - stress * 0.6);
      expression[1] = Math.max(expression[1], impulse * lift * (laugh ? 0.7 : 0.22));
      head.rotation.x -= impulse * lift * 0.18;
      head.rotation.z += idle * strength * (laugh ? 0.07 : 0.14);
      spine.rotation.x -= 0.055 * strength;
    }
  }
  const close = Math.max(blink(t), yawn);
  for (const eye of eyes)
    eye.scale.y = 0.061 * (1 - 0.34 * tired) * (1 - 0.91 * close);
}
