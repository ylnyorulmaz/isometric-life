import { toWorld, type Turn } from "./rotation.ts";
import { blink } from "./motion.ts";
import * as THREE from "three";
import type { character } from "./actor.ts";
import type { Animation, Rect } from "./catalog.ts";
import type { Parts } from "./models.ts";
type Rig = ReturnType<typeof character>;
type Item = Rect & {
  rot?: Turn;
  data: { model?: string };
  parts?: Parts;
  model?: { rotation: { y: number } };
};

import { HIP, phoneAnchor as EAR } from "./anatomy.ts";
import { edgePoint, seatSide } from "./spots.ts";
const point = new THREE.Vector3(),
  temp = new THREE.Vector3();
const smooth = (value: number) => {
  const c = Math.min(1, Math.max(0, value));
  return c * c * (3 - 2 * c);
};

// Parçayı ilk görüldüğü konuma, dönüşe ve görünürlüğe geri koyar.
function rest(part: THREE.Object3D) {
  const saved = (part.userData.rest ??= {
    position: part.position.clone(),
    rotation: part.rotation.clone(),
    visible: part.visible,
  });
  part.position.copy(saved.position);
  part.rotation.copy(saved.rotation);
  part.visible = saved.visible;
}

// Keep the pathfinder on the free approach cell. Only the visual rig moves
// onto a seat, so interrupts always leave the actor on a walkable square.
export function resetPose(rig: Rig, item?: Item) {
  const { body, legs, arms, knees, elbows, props, eyes } = rig;
  for (const eye of eyes) eye.scale.y = 0.061;
  rig.setBathwear(false);
  rig.expression.fill(0);
  rig.spine.rotation.set(0, 0, 0);
  rig.spine.scale.setScalar(1);
  for (const ankle of rig.ankles) ankle.rotation.set(0, 0, 0);
  rig.head.rotation.set(0, 0, 0);
  body.position.set(0, 0, 0);
  body.rotation.set(0, 0, 0);
  for (const joint of [...legs, ...arms, ...knees, ...elbows])
    joint.rotation.set(0, 0, 0);
  for (const prop of Object.values(props)) {
    rest(prop);
    prop.visible = false;
  }
  if (rig.yarn) { rest(rig.yarn); rig.yarn.visible=false; }
  if (rig.dogToy) { rest(rig.dogToy); rig.dogToy.visible=false; }
  for (const part of Object.values(item?.parts ?? {})) if (part instanceof THREE.Object3D) rest(part);
}

export function pose(
  rig: Rig,
  item: Item,
  animation: Animation | undefined,
  t: number,
  left: number,
  seat?: number,
  actionIndex = 0,
) {
  const { actor, body, legs, arms, knees, elbows, props } = rig;
  resetPose(rig, item);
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

  // Eşyadan bir parça alınıyorsa: önce uzan, sonra elde tut, bitince geri bırak.
  const part =
    animation === "call"
      ? item.parts?.handset
      : animation === "read" || animation === "write"
        ? (item.parts?.book ?? item.parts?.magazine)
        : animation === "eat"
          ? item.parts?.food
          : undefined;
  const grabbing = !!part;
  const reach = smooth(t / 0.4) * smooth(left / 0.4);
  const hold = smooth((t - 0.4) / 0.45) * smooth(left / 0.4);
  const out = grabbing ? reach * (1 - hold) : 0,
    inHand = grabbing ? hold : 1;
  const show = f > 0.7;

  if (animation !== "sleep") {
    for (const eye of rig.eyes) eye.scale.y *= 1 - 0.9 * blink(t + 0.9);
  }
  if (animation === "sit" || animation === "sleep") {
    const sleep = animation === "sleep";
    const sofa = item.data.model === "sofa";
    // A bed is lain along its length with the head on the pillow. The sofa
    // keeps its own offsets: across the seat, feet by the right armrest.
    const bed = sleep && item.data.model === "bed";
    const side = bed
        ? 0
        : sleep
          ? 1.12
          : seat ?? seatSide(item, actor.position.x, actor.position.z),
      front = bed
        ? 0.7
        : sleep
          ? 0.42
          : item.data.model === "toilet"
            ? 0.27
            : item.data.model === "gardenbench" || item.data.model === "stool" ? 0 : 0.63;
    angle = (((sleep && !bed ? 1 : 0) + (item.rot ?? 0)) * Math.PI) / 2;
    const [ox,oz]=toWorld(side,front,item.rot??0);
    x=dx+ox;z=dz+oz;
    y = sleep
      ? (bed ? 1.04 : 1.34) + 0.018 * Math.sin(t * 3)
      : (item.data.model==="gardenbench"?.73:item.data.model==="stool"?1.21:item.data.model==="toilet"?1.12:1.18) - HIP * rig.height;
    // Sitting down and getting up lean the chest over the knees.
    const rise = Math.sin(Math.PI * f);
    if (sleep) {
      // First sit on the edge facing out, then swing the legs up and lie back.
      const lie = smooth((t - 0.4) / 0.6) * smooth(left / 0.6),
        perch = 1 - lie;
      const ex = dx * 0.55,
        ez = dz * 0.55;
      x = ex + (x - ex) * lie;
      z = ez + (z - ez) * lie;
      const seat = (bed ? 0.88 : 1.18) - HIP * rig.height;
      y = seat + (y - seat) * lie;
      const out = Math.atan2(-dx, -dz),
        swing = Math.atan2(Math.sin(angle - out), Math.cos(angle - out));
      angle = out + swing * lie;
      for (const eye of rig.eyes) eye.scale.y = 0.061 - 0.05 * lie * f;
      rig.spine.scale.z = 1 + 0.045 * Math.sin(t * 2) * lie * f;
      rig.spine.rotation.x = (0.3 * rise * perch + 0.12 * perch) * f;
      body.rotation.x = (-Math.PI / 2) * lie * f;
      // In bed the legs rest almost straight; on the short sofa they curl.
      const thigh = sofa ? -0.55 : -0.18,
        shin = sofa ? 1.05 : 0.32;
      for (const [i, leg] of legs.entries())
        leg.rotation.x =
          ((-Math.PI / 2) * perch + (thigh - (i ? 0.08 : 0)) * lie) * f;
      for (const [i, knee] of knees.entries())
        knee.rotation.x =
          ((Math.PI / 2) * perch + (shin + (i ? 0.16 : 0)) * lie) * f;
      // One hand rests on the chest, the other by the side or on the belly.
      arms[0].rotation.x = (-0.42 * perch - 0.55 * lie) * f;
      elbows[0].rotation.x = (-0.9 * perch - 1.55 * lie) * f;
      arms[1].rotation.x = (-0.42 * perch - (sofa ? 0.5 : 0.12) * lie) * f;
      elbows[1].rotation.x = (-0.9 * perch - (sofa ? 1.3 : 0.25) * lie) * f;
      rig.head.rotation.z = 0.2 * lie * f;
      rig.head.rotation.x = -0.12 * lie * f;
    } else {
      // A sofa invites leaning back with an arm along the backrest.
      rig.spine.rotation.x = ((sofa ? -0.15 : -0.065) + 0.38 * rise) * f;
      rig.spine.scale.z = 1 + 0.012 * Math.sin(t * 1.9) * f;
      rig.head.rotation.y = 0.19 * f * Math.sin(t * 1.7);
      rig.head.rotation.x = (sofa ? 0.08 : 0) * f;
      for (const [i, leg] of legs.entries()) {
        leg.rotation.x = (-Math.PI / 2) * f;
        leg.rotation.z = (i ? -0.07 : 0.07) * f;
      }
      for (const knee of knees) knee.rotation.x = (Math.PI / 2) * f;
      for (const arm of arms) arm.rotation.x = -0.42 * f;
      for (const elbow of elbows) elbow.rotation.x = -0.9 * f;
      if (sofa) {
        arms[1].rotation.x = -0.2 * f;
        arms[1].rotation.z = 0.55 * f;
        elbows[1].rotation.x = -0.55 * f;
      }
    }
  } else if (animation === "run") {
    // On the belt, facing the console at the model's -z end.
    const r = ((item.rot ?? 0) * Math.PI) / 2;
    angle = Math.PI + r;
    x = dx + 0.3 * Math.sin(r);
    z = dz + 0.3 * Math.cos(r);
    const stride = Math.sin(t * 10);
    y = 0.27 + 0.05 * Math.abs(stride);
    legs[0].rotation.x = -0.65 * stride * f;
    legs[1].rotation.x = 0.65 * stride * f;
    knees[0].rotation.x = (0.35 + 0.55 * Math.max(0, stride)) * f;
    knees[1].rotation.x = (0.35 + 0.55 * Math.max(0, -stride)) * f;
    arms[0].rotation.x = 0.55 * stride * f;
    arms[1].rotation.x = -0.55 * stride * f;
    for (const elbow of elbows) elbow.rotation.x = -1.2 * f;
    rig.spine.rotation.x = 0.08 * f;
  } else if (animation === "paint") {
    if(item.data.model==="easel"){
      angle=(item.rot??0)*Math.PI/2+Math.PI;
      const [fx,fz]=toWorld(0,.83,item.rot??0);
      x=dx+fx;z=dz+fz;
      rig.spine.rotation.x=.14*f;
    }
    // Brush strokes on the canvas with the right hand, the left holds still.
    const stroke = Math.sin(t * 3.2);
    arms[1].rotation.x = -(1.25 + 0.18 * stroke) * f;
    arms[1].rotation.y = 0.28 * Math.sin(t * 1.9) * f;
    elbows[1].rotation.x = -(0.55 + 0.2 * stroke) * f;
    arms[0].rotation.x = -0.6 * f;
    elbows[0].rotation.x = -1.1 * f;
    rig.head.rotation.y = 0.12 * Math.sin(t * 0.9) * f;
    rig.head.rotation.x = -0.05 * f;
  } else if (animation === "eat") {
    const bite = (1 - Math.cos(t * 4)) * 0.5;
    rig.expression[1] = bite * f;
    rig.head.rotation.x = 0.08 * bite * f;
    props.snack.visible = show;
    props.snack.position.set(
      0.28 - 0.15 * bite,
      1.23 + 0.45 * bite,
      0.54 - 0.15 * bite,
    );
    arms[1].rotation.x = -(1.35 * out + (0.75 + 0.39 * bite) * inHand) * f;
    elbows[1].rotation.x = -(0.2 * out + (1.36 + 0.64 * bite) * inHand) * f;
    arms[1].rotation.y = -0.19 * inHand * f;
  } else if (animation === "call") {
    rig.expression[1] =
      f * Math.max(0, Math.sin(3 * t)) * (0.5 + 0.5 * Math.sin(17 * t));
    rig.head.rotation.z = -0.055 * f;
    props.handset.visible = show;
    arms[1].rotation.x = -(1.3 * out + 1.56 * inHand) * f;
    elbows[1].rotation.x = -(0.25 * out + 2.24 * inHand) * f;
    arms[1].rotation.y = 0.2 * f * inHand;
    arms[0].rotation.x = -(0.5 + 0.4 * beat) * f * inHand;
  } else if (animation === "read" || animation === "write") {
    props.book.visible = show;
    props.book.position.y = 1.32 + 0.032 * beat;
    rig.head.rotation.y = 0.1 * Math.sin(t * 3) * f;
    rig.head.rotation.x = 0.23 * f;
    props.book.position.z = 0.635;
    const spread = (0.415 - Math.abs(arms[0].position.x)) / 0.56;
    arms[0].rotation.y = -spread * f * inHand;
    arms[1].rotation.y = spread * f * inHand;
    arms[0].rotation.x = -0.92 * f * inHand;
    elbows[0].rotation.x = -1.18 * f * inHand;
    arms[1].rotation.x = -(1.35 * out + 0.92 * inHand) * f;
    elbows[1].rotation.x = -(0.2 * out + 1.18 * inHand) * f;
    if (animation === "write") arms[1].rotation.y += (0.37 + 0.1 * Math.sin(14*t)) * f * inHand;
  } else if (animation==="wash" && item.data.model==="shower") {
    // The cabin is open on +Z and +X. Step inside only visually and keep
    // the walkable navigation anchor outside. The towel is opaque.
    angle=(item.rot??0)*Math.PI/2;
    x=dx;z=dz;y=.21;
    rig.setBathwear(f>.65);
    rig.head.rotation.x=.13*f;
    rig.spine.rotation.x=.10*f;
    props.drops.visible=show;
    props.drops.children.forEach((drop,i)=>{
      const fall=(t*2.2+i/6)%1;
      drop.position.set(.29*Math.sin(i*2.4),2.5-1.8*fall,.24*Math.cos(i*2.4));
    });
    for(const [i,arm] of arms.entries()){
      arm.rotation.x=(-.98-.32*Math.sin(t*3+i*Math.PI))*f;
      arm.rotation.y=(i?1:-1)*.28*f;
      elbows[i].rotation.x=(-1.15+.16*Math.sin(t*4+i))*f;
    }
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
  } else if (animation==="look" && (item.data.model==="tea"||item.data.model==="coffee.glb")) {
    const sipping=item.data.model==="tea"?actionIndex===1:t>=(t+left)*.58;
    const sip=sipping?(1-Math.cos(t*3))*.5:0;
    const reachFactor=sipping?0:.6+.18*beat;
    const distance=Math.hypot(dx,dz)||1;
    x=dx/distance*.20;z=dz/distance*.20;
    rig.head.rotation.x=(.14-.18*sip)*f;
    arms[1].rotation.x=-(.78+.56*sip+.40*reachFactor)*f;
    elbows[1].rotation.x=-(.85+.8*sip)*f;
    arms[0].rotation.x=-.28*f;
    elbows[0].rotation.x=-.65*f;
    props.cup.visible=show&&sipping;
    props.cup.position.set(.27-.14*sip,1.18+.52*sip,.52-.23*sip);
    props.cup.rotation.x=-.30*sip;
  } else if (animation==="look" && item.data.model==="aquarium" && actionIndex===1) {
    const feed=Math.pow(Math.max(0,Math.sin(t*3)),2);
    rig.head.rotation.x=-.16*f;
    arms[1].rotation.x=-(1.45+.21*feed)*f;
    elbows[1].rotation.x=-(.49+.39*feed)*f;
    arms[1].rotation.y=.19*Math.sin(t*2)*f;
    rig.spine.rotation.x=.10*f;
  } else if (animation === "look") {
    // Standing back a little with the hands loosely behind, the head tipped
    // up to the wall and slowly taking it in. Right under the decoration,
    // turn to the wall it hangs on.
    if (Math.hypot(dx, dz) < 0.3 && item.model)
      angle = item.model.rotation.y + Math.PI;
    rig.spine.rotation.x = -0.05 * f;
    rig.head.rotation.x = -0.14 * f;
    rig.head.rotation.y = 0.16 * Math.sin(t * 0.8) * f;
    rig.head.rotation.z = 0.05 * Math.sin(t * 0.5) * f;
    for (const [i, arm] of arms.entries()) {
      arm.rotation.x = 0.42 * f;
      arm.rotation.z = (i ? -0.12 : 0.12) * f;
    }
    for (const elbow of elbows) elbow.rotation.x = -0.85 * f;
  } else arms[1].rotation.x = -(1 + 0.25 * beat) * f;

  // Uzanırken gövde eşyanın en yakın kenarına doğru hafifçe yaklaşır.
  if (grabbing) {
    const edge = edgePoint(item, actor.position.x, actor.position.z);
    const rx = edge.x - actor.position.x,
      rz = edge.z - actor.position.z;
    const reachDistance = Math.hypot(rx, rz) || 1;
    const lean = 0.32 * out;
    x += (rx / reachDistance) * lean;
    z += (rz / reachDistance) * lean;
  }
  // World offsets must be transformed back into the walking parent's frame.
  body.position.set(
    f * (x * Math.cos(yaw) - z * Math.sin(yaw)),
    f * y + 0.16 * Math.sin(Math.PI * f) * (y ? 1 : 0),
    f * (x * Math.sin(yaw) + z * Math.cos(yaw)),
  );
  const turn = angle - yaw;
  body.rotation.order = "YXZ";
  body.rotation.y = f * Math.atan2(Math.sin(turn), Math.cos(turn));
  if (!grabbing) return;

  // Eldeki nesne eşyadaki parçadan başlar ve kullanım bitince geri döner.
  actor.updateWorldMatrix(true, true);
  const start = body.worldToLocal(part!.getWorldPosition(point));
  const taken = hold > 0.02;
  if (animation === "call") {
    props.handset.visible = taken;
    props.handset.position.lerpVectors(start, EAR, hold);
    props.handset.rotation.z = ((1 - hold) * Math.PI) / 2;
    part!.visible = hold < 0.5;
  } else if (animation === "read" || animation === "write") {
    props.book.visible = taken;
    temp.copy(props.book.position);
    props.book.position.lerpVectors(start, temp, hold);
    part!.visible = hold < 0.5;
  } else {
    // Yemek buzdolabında kalır; eldeki porsiyon oradan çıkar.
    props.snack.visible = taken;
    temp.copy(props.snack.position);
    props.snack.position.lerpVectors(start, temp, hold);
    const door = item.parts?.door;
    if (door) {
      // The free hand pulls the door open, it swings a little past and
      // settles, and the same hand pushes it shut at the end.
      const p = Math.min(1, Math.max(0, (t - 0.18) / 0.55)) - 1;
      const swing = 1 + 2.2 * p ** 3 + 1.2 * p ** 2;
      const open = swing * smooth((left - 0.05) / 0.5);
      door.rotation.y = 1.08 * open;
      const handle =
        smooth(t / 0.25) * (1 - smooth((t - 0.8) / 0.3)) +
        smooth((0.75 - left) / 0.25) * smooth(left / 0.1);
      const pull = Math.min(1, handle);
      arms[0].rotation.x = -1.15 * pull;
      arms[0].rotation.y = 0.35 * pull;
      elbows[0].rotation.x = -(0.35 + 0.4 * open) * pull;
    }
  }
}
