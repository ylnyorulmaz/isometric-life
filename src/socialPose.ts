import type { Camera, Sprite } from "three";
import type { character } from "./actor.ts";
import { resetPose } from "./poses.ts";
import { socials, type Encounter } from "./social.ts";
type Rig = ReturnType<typeof character>;

// Keep both feet on their navigation cells. Blend gestures in and out.
export function socialPose(
  rig: Rig,
  partner: Rig,
  event: Encounter,
  reply: boolean,
) {
  resetPose(rig);
  const { actor, body, arms, elbows, eyes } = rig;
  const other = partner.actor.position;
  const t = socials[event.kind].duration - event.remaining;
  const blend = Math.min(1, t / 0.35, event.remaining / 0.35);
  const f = blend * blend * (3 - 2 * blend);
  const phase = t * Math.PI + (reply ? Math.PI : 0);
  const beat = (1 + Math.sin(phase)) / 2;
  const yaw = Math.atan2(
    other.x - actor.position.x,
    other.z - actor.position.z,
  );
  const delta = yaw - actor.rotation.y;
  actor.rotation.y += Math.atan2(Math.sin(delta), Math.cos(delta)) * f;
  if (event.kind === "hug") {
    body.position.z = 0.26 * f;
    body.position.x = 0.075 * f;
    body.rotation.z = -0.055 * f;
    for (const eye of eyes) eye.scale.y *= 1 - 0.88 * f;
    for (let i = 0; i < 2; i++) {
      arms[i].rotation.x = -(reply ? 1.25 : 1.54) * f;
      arms[i].rotation.y = (i ? 1 : -1) * 0.23 * f;
      elbows[i].rotation.x = -0.1 * f;
      elbows[i].rotation.z = (i ? -1 : 1) * 0.95 * f;
    }
  } else if (event.kind === "joke") {
    const laugh = Math.max(0, Math.sin((t - (reply ? 0.6 : 0)) * 4));
    body.position.y = 0.09 * laugh * f;
    body.rotation.x = 0.14 * laugh * f;
    body.rotation.z = 0.105 * Math.sin(phase * 2) * f;
    for (const eye of eyes) eye.scale.y *= 1 - 0.85 * laugh * f;
    for (const arm of arms) arm.rotation.x = -(0.24 + beat * 0.58) * f;
    for (const elbow of elbows) elbow.rotation.x = -1.85 * f;
  } else if (event.kind === "argue") {
    body.rotation.x = 0.035 * beat * f;
    body.rotation.y = 0.2 * Math.sin(phase * 2) * f;
    arms[0].rotation.x = -(0.36 + beat * 0.68) * f;
    elbows[0].rotation.x = -1.53 * f;
    arms[1].rotation.z = 0.65 * f;
    elbows[1].rotation.x = -1.35 * f;
  } else {
    body.rotation.x = 0.045 * Math.sin(phase * 2) * f;
    arms[1].rotation.x = -beat * 0.87 * f;
    elbows[1].rotation.x = -beat * 0.8 * f;
    arms[0].rotation.z = -beat * 0.32 * f;
  }
}

type Participant = { rig: Rig; tag: { sprite: Sprite } };
export function animatePair(
  a: Participant,
  b: Participant,
  event: Encounter,
  bubble: Sprite,
  camera: Camera,
) {
  // The nearer name tag sits lower in screen space at all four camera angles.
  const near =
    a.rig.actor.position.distanceToSquared(camera.position) <
    b.rig.actor.position.distanceToSquared(camera.position);
  a.tag.sprite.position.y = near ? 2.6 : 2.96;
  b.tag.sprite.position.y = near ? 2.96 : 2.6;
  const speaker = Math.floor(event.remaining * 1.4) % 2 ? a : b;
  bubble.visible = true;
  bubble.position
    .copy(speaker.rig.actor.position)
    .lerp(
      (speaker === a ? b : a).rig.actor.position,
      event.kind === "hug" ? 0.5 : 0.2,
    );
  bubble.position.y = 4.25 + 0.08 * Math.sin(event.remaining * 5);
  socialPose(a.rig, b.rig, event, false);
  socialPose(b.rig, a.rig, event, true);
}
