import { toLocal } from "./rotation.ts";
import type { character } from "./actor.ts";
import type { Item } from "./items.ts";
import type { Activity } from "./catalog.ts";
import { HIP } from "./anatomy.ts";
import {
  pianoActivity,
  vinylActivity,
  swingAngle,
  swingLength,
  swingPivot,
} from "./leisure.ts";

type Rig = ReturnType<typeof character>;

// Transfer only the visual body onto a seat; the actor's route tile stays free.
// The target coordinates are in the furniture's local space.
function atSeat(
  r: Rig,
  item: Item,
  x: number,
  y: number,
  z: number,
  yaw: number,
  f: number,
) {
  const turn = (item.rot * Math.PI) / 2,
    cs = Math.cos(turn),
    sn = Math.sin(turn);
  const dx = item.x + item.w / 2 + x * cs + z * sn - r.actor.position.x;
  const dz = item.z + item.d / 2 - x * sn + z * cs - r.actor.position.z;
  r.actor.rotation.y = turn + yaw;
  const c = Math.cos(r.actor.rotation.y),
    s = Math.sin(r.actor.rotation.y);
  r.body.position.set(
    (dx * c - dz * s) * f,
    (y - HIP * r.height) * f,
    (dx * s + dz * c) * f,
  );
  for (const leg of r.legs) leg.rotation.x = -1.5 * f;
  for (const knee of r.knees) knee.rotation.x = 1.52 * f;
}
function seatSide(r: Rig, item: Item) {
  const dx = r.actor.position.x - item.x - item.w / 2,
    dz = r.actor.position.z - item.z - item.d / 2;
  return toLocal(dx,dz,item.rot)[0] >= 0 ? 1 : -1;
}
export function leisurePose(
  r: Rig,
  item: Item,
  kind: Activity,
  t: number,
  duration: number,
  f: number,
  partner?: Rig,
) {
  const { actor, body, head, spine, arms, elbows, legs, knees, props } = r;
  if (pianoActivity(kind)) {
    const side = seatSide(r, item);
    atSeat(r, item, side * 0.51, 0.76, 0.69, Math.PI, f);
    const pulse = Math.sin(t * 14 + (partner ? 1.57 : 0));
    head.rotation.x = 0.17 * f;
    spine.rotation.x = 0.12 * f;
    for (let i = 0; i < 2; i++) {
      const move = Math.sin(
        t * (kind === "piano-practice" ? 9 : 12) + i * 2.15,
      );
      arms[i].rotation.x = (-0.81 + 0.13 * move) * f;
      elbows[i].rotation.x = (-0.82 + 0.18 * move) * f;
      arms[i].rotation.z = (i ? 1 : -1) * (0.2 + 0.09 * pulse) * f;
      arms[i].rotation.y = 0.23 * move * f;
    }
    return true;
  }
  if (kind === "swing-solo" || kind === "swing-chat" || kind === "swing-rest") {
    const theta = swingAngle(t / duration, kind === "swing-rest");
    const z = -swingLength * Math.sin(theta),
      y = swingPivot - swingLength * Math.cos(theta) + 0.1;
    atSeat(r, item, seatSide(r, item) * 0.62, y, z, 0, f);
    body.rotation.x = theta * 0.77 * f;
    head.rotation.x = -theta * 0.42 * f;
    for (let i = 0; i < 2; i++) {
      const s = i ? 1 : -1;
      arms[i].rotation.x = (-0.83 + 0.12 * Math.cos(t * 3)) * f;
      arms[i].rotation.z = s * 0.25 * f;
      elbows[i].rotation.x = -0.62 * f;
      legs[i].rotation.x = (-1.45 - theta * 0.85) * f;
      knees[i].rotation.x = (1.45 - theta * 0.66) * f;
    }
    if (kind === "swing-chat")
      head.rotation.y = (partner ? -0.21 : 0.21) * Math.sin(t * 2) * f;
    return true;
  }
  if (
    kind === "scope-view" ||
    kind === "scope-stars" ||
    kind === "scope-duet"
  ) {
    // Start on the front tiles. One peers through the eyepiece; the guest
    // looks up and points without clipping into the scope.
    const angle = (item.rot * Math.PI) / 2;
    actor.rotation.y = angle + Math.PI;
    head.rotation.x = (partner ? -0.52 : -0.2) * f;
    spine.rotation.x = (partner ? 0.04 : 0.32) * f;
    if (!partner) body.position.z = 0.34 * f;
    arms[0].rotation.x = (partner ? -0.4 : -0.88) * f;
    elbows[0].rotation.x = -0.83 * f;
    arms[1].rotation.x = (partner ? -1.8 : -1.08) * f;
    elbows[1].rotation.x = (partner ? -0.25 : -0.65) * f;
    arms[1].rotation.y = 0.14 * Math.sin(t * 1.7) * f;
    return true;
  }
  if (vinylActivity(kind)) {
    if (kind === "vinyl-dance") {
      if (partner)
        actor.rotation.y = Math.atan2(
          partner.actor.position.x - actor.position.x,
          partner.actor.position.z - actor.position.z,
        );
      const beat = Math.sin(t * Math.PI * 2.2 + (partner ? Math.PI : 0));
      body.position.set(
        0.096 * beat * f,
        0.04 * (1 + Math.cos(t * Math.PI * 4.4)) * f,
        0,
      );
      spine.rotation.z = -0.13 * beat * f;
      head.rotation.y = 0.21 * beat * f;
      for (let i = 0; i < 2; i++) {
        const s = i ? 1 : -1;
        arms[i].rotation.z = s * (0.85 + 0.55 * s * beat) * f;
        elbows[i].rotation.x = -1.05 * f;
        legs[i].rotation.x = -Math.max(0, s * beat) * 0.36 * f;
        knees[i].rotation.x = Math.max(0, s * beat) * 0.32 * f;
      }
    } else {
      head.rotation.x = 0.12 * Math.sin(t * 4) * f;
      spine.rotation.z = 0.045 * Math.sin(t * 3) * f;
      arms[1].rotation.x = -0.43 * f;
      elbows[1].rotation.x = -0.65 * f;
    }
    return true;
  }
  if (kind === "yarn-wind") {
    body.position.y = -0.31 * f;
    body.position.z = 0.21 * f;
    spine.rotation.x = 0.42 * f;
    head.rotation.x = 0.27 * f;
    for (let i = 0; i < 2; i++) {
      legs[i].rotation.x = -0.86 * f;
      knees[i].rotation.x = 0.85 * f;
      arms[i].rotation.x = -0.78 * f;
      elbows[i].rotation.x = (-0.92 + 0.19 * Math.sin(t * 11 + i * 2)) * f;
    }
    // The basket animates in place; the resident reaches down to turn its ball.
    return true;
  }
  return false;
}
