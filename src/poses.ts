import type { character } from "./actor.ts";
import type { Animation, Rect } from "./catalog.ts";
type Rig = ReturnType<typeof character>;

// Keep the pathfinder on the free approach cell. Only the visual rig moves
// onto a seat, so interrupts always leave the actor on a walkable square.
export function resetPose({
  body,
  legs,
  arms,
  knees,
  elbows,
  props,
  eyes,
}: Rig) {
  for (const eye of eyes) eye.scale.y = 0.061;
  body.position.set(0, 0, 0);
  body.rotation.set(0, 0, 0);
  for (const joint of [...legs, ...arms, ...knees, ...elbows])
    joint.rotation.set(0, 0, 0);
  for (const prop of Object.values(props)) prop.visible = false;
}
export function pose(
  rig: Rig,
  item: Rect & { data: { model?: string } },
  animation: Animation | undefined,
  t: number,
  left: number,
) {
  const { actor, body, legs, arms, knees, elbows, props } = rig;
  resetPose(rig);
  const blend = Math.min(1, t / 0.55, left / 0.55);
  const f = blend * blend * (3 - 2 * blend);
  const beat = Math.sin(t * 5);
  const dx = item.x + item.w / 2 - actor.position.x,
    dz = item.z + item.d / 2 - actor.position.z;
  const yaw = actor.rotation.y;
  let angle = Math.atan2(dx, dz),
    x = 0,
    y = 0,
    z = 0;
  const show = f > 0.7;
  if (animation === "sit" || animation === "sleep") {
    const sleep = animation === "sleep";
    angle = sleep ? Math.PI / 2 : 0;
    x = dx + (sleep ? 1.12 : 0);
    z = dz + (sleep ? 0.42 : item.data.model === "toilet" ? 0.27 : 0.63);
    y = sleep ? 1.4 + 0.018 * Math.sin(t * 3) : 0.5;
    if (sleep) {
      for (const eye of rig.eyes) eye.scale.y = 0.061 - 0.05 * f;
      body.rotation.x = (-Math.PI / 2) * f;
      for (const arm of arms) arm.rotation.x = -0.25 * f;
    } else {
      for (const leg of legs) leg.rotation.x = (-Math.PI / 2) * f;
      for (const knee of knees) knee.rotation.x = (Math.PI / 2) * f;
      for (const arm of arms) arm.rotation.x = -0.42 * f;
      for (const elbow of elbows) elbow.rotation.x = -0.9 * f;
    }
  } else if (animation === "eat") {
    const bite = (1 - Math.cos(t * 4)) * 0.5;
    props.snack.visible = show;
    props.snack.position.set(
      0.28 - 0.15 * bite,
      1.11 + 0.39 * bite,
      0.52 - 0.04 * bite,
    );
    arms[1].rotation.x = -(0.91 + 0.48 * bite) * f;
    elbows[1].rotation.x = -(1.12 + 0.39 * bite) * f;
    arms[1].rotation.y = -0.27 * f;
  } else if (animation === "call") {
    props.handset.visible = show;
    arms[1].rotation.x = -1.46 * f;
    elbows[1].rotation.x = -2.04 * f;
    arms[0].rotation.x = -(0.5 + 0.4 * beat) * f;
  } else if (animation === "read") {
    props.book.visible = show;
    props.book.position.y = 1.15 + 0.032 * beat;
    for (const arm of arms) arm.rotation.x = -0.92 * f;
    for (const elbow of elbows) elbow.rotation.x = -1.18 * f;
  } else if (animation === "water" || animation === "wash") {
    const plant = animation === "water";
    props.can.visible = plant && show;
    props.can.rotation.x = 0.7 + 0.15 * beat;
    props.drops.visible = show;
    props.drops.children.forEach((drop, i) => {
      const p = (t * 1.9 + i / 6) % 1;
      drop.position.set(
        (plant ? 0.28 : 0) + Math.sin(i * 2) * 0.09,
        (plant ? 0.87 : 1.46) - p * (plant ? 0.66 : 0.3),
        plant ? 0.95 + 0.12 * p : 0.66,
      );
    });
    for (const [i, arm] of arms.entries()) {
      arm.rotation.x = -(plant ? 0.9 : 1.48 + (i ? 1 : -1) * 0.14 * beat) * f;
      arm.rotation.y = (plant ? 0 : i ? -0.45 : 0.45) * f;
    }
  } else arms[1].rotation.x = -(1 + 0.25 * beat) * f;
  // World offsets must be transformed back into the walking parent's frame.
  body.position.set(
    f * (x * Math.cos(yaw) - z * Math.sin(yaw)),
    f * y + 0.16 * Math.sin(Math.PI * f) * (y ? 1 : 0),
    f * (x * Math.sin(yaw) + z * Math.cos(yaw)),
  );
  const turn = angle - yaw;
  body.rotation.order = "YXZ";
  body.rotation.y = f * Math.atan2(Math.sin(turn), Math.cos(turn));
}
