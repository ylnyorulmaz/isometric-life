import {milestonePose} from "./milestonePose.ts";
import {playroomPose} from "./playroomPose.ts";
import { leisurePose } from "./leisurePose.ts";
import { hobbyPose } from "./hobbyPose.ts";
import type { character } from "./actor.ts";
import type { Item } from "./items.ts";
import type { Activity } from "./catalog.ts";
import { resetPose } from "./poses.ts";
import { HIP } from "./anatomy.ts";
type Rig = ReturnType<typeof character>;
export function activityPose(
  r: Rig,
  item: Item,
  kind: Activity,
  t: number,
  duration: number,
  partner?: Rig,
  driveModel = true,
) {
  resetPose(r);
  const { actor, body, arms, elbows, head, spine } = r;
  const blend = Math.max(0, Math.min(1, t * 2, (duration - t) * 2));
  const f=blend*blend*(3-2*blend);
  const dx = item.x + item.w / 2 - actor.position.x,
    dz = item.z + item.d / 2 - actor.position.z;
  const beat = Math.sin(t * Math.PI * 4);
  actor.rotation.y = Math.atan2(dx, dz);
  if (milestonePose(r,item,kind,t,duration,f,partner)) {
    if(driveModel)item.parts.play?.(t/duration,kind,partner?.body??body,partner?body:undefined);
    return;
  }
  if (playroomPose(r,item,kind,t,duration,f,partner)) {
    if(driveModel)item.parts.play?.(t/duration,kind,partner?.body??body,partner?body:undefined);
    return;
  }
  if (leisurePose(r, item, kind, t, duration, f, partner)) {
    if (driveModel && !partner) item.parts.play?.(t / duration, kind, body);
    return;
  }
  if (hobbyPose(r, item, kind, t, f)) {
    if(driveModel)item.parts.play?.(t / duration, kind, body);
    return;
  }
  if (kind === "dance" && partner) {
    actor.rotation.y = Math.atan2(
      partner.actor.position.x - actor.position.x,
      partner.actor.position.z - actor.position.z,
    );
    const sway = Math.sin(t * Math.PI * 2);
    body.position.set(0.145 * sway * f, 0.073 * (1 + beat) * f, 0);
    spine.rotation.z = -0.17 * sway * f;
    head.rotation.y = 0.29 * sway * f;
    for (let i = 0; i < 2; i++) {
      const sign = i ? 1 : -1;
      arms[i].rotation.z = sign * (1.23 + 0.73 * sign * sway) * f;
      elbows[i].rotation.x = -1.12 * f;
      r.legs[i].rotation.x = -Math.max(0, sign * sway) * 0.51 * f;
      r.knees[i].rotation.x = Math.max(0, sign * sway) * 0.43 * f;
    }
  } else if (kind === "solo" || kind === "dance") {
    actor.rotation.y += Math.PI;
    spine.rotation.z = beat * 0.033 * f;
    head.rotation.x = (0.22 + 0.085 * beat) * f;
    arms[0].rotation.x = -0.45 * f;
    elbows[0].rotation.x = (-1.03 + 0.48 * beat) * f;
    arms[1].rotation.x = -1.08 * f;
    arms[1].rotation.z = 0.59 * f;
    elbows[1].rotation.x = -0.78 * f;
  } else if (item.data.model === "dining" || item.data.model === "chess") {
    const chess = item.data.model === "chess";
    const reach = chess
      ? Math.max(
          0,
          Math.sin(
            ((t * Math.PI) / 2) * (kind === "study" ? 2 : 1) +
              (partner ? Math.PI : 0),
          ),
        )
      : 0.5 + 0.5 * Math.sin(t * 3);
    body.position.z = (Math.hypot(dx, dz) - 1.09) * f;
    body.position.y = (0.76 - HIP * r.height) * f;
    for (const leg of r.legs) leg.rotation.x = -1.55 * f;
    for (const k of r.knees) k.rotation.x = 1.55 * f;
    spine.rotation.x = (0.12 + 0.24 * reach) * f;
    head.rotation.x = (chess ? 0.34 : 0.14) * f;
    arms[0].rotation.x = -0.6 * f;
    elbows[0].rotation.x = -1.07 * f;
    arms[1].rotation.x = -(0.57 + 0.98 * reach) * f;
    elbows[1].rotation.x = -(chess ? 1.11 - reach : 0.89 + 0.94 * reach) * f;
  } else {
    body.position.z = 0.34 * f;
    spine.rotation.x = 0.25 * f;
    head.rotation.x = 0.25 * f;
    arms[0].rotation.x = -0.89 * f;
    elbows[0].rotation.x = -0.94 * f;
    arms[1].rotation.x = (-1.16 + 0.17 * Math.sin(t * 5)) * f;
    arms[1].rotation.y = 0.34 * Math.cos(t * 5) * f;
    elbows[1].rotation.x = -0.61 * f;
  }
  if (driveModel && !partner) item.parts.play?.(t / duration, kind, body);
}

/** Both poses are calculated before the shared prop is advanced exactly once. */
export function sharedActivityPose(a:Rig,b:Rig,item:Item,kind:Activity,t:number,duration:number){
  activityPose(a,item,kind,t,duration,undefined,false);
  activityPose(b,item,kind,t,duration,a,false);
  item.parts.play?.(t/duration,kind,a.body,b.body);
}
