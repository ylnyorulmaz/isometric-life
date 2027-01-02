import {dogBall} from "./dogToyModel.ts";
import { yarnBall } from "./yarnModel.ts";
import * as THREE from "three";
import { ball, box, group, cream } from "./shapes.ts";
import { defaultLook, type Look } from "./look.ts";
import { anatomy, phoneAnchor } from "./anatomy.ts";

export function character(scene: THREE.Scene, look: Look = defaultLook) {
  // Karakterin ayak noktası (0,0) hücresinin merkezidir.
  const actor = group(scene, 0.5, 0.05, 0.5),
    body = group(actor);
  actor.rotation.y = Math.PI / 4;
  const rig = anatomy(body, look);
  const book = group(body, 0, 1.17, 0.55);
  for (const side of [-1, 1]) {
    const page = group(book, side * 0.21, 0, 0);
    page.rotation.y = side * 0.36;
    box(page, 0x267469, 0, 0, 0, 0.45, 0.45, 0.06);
    box(page, cream, 0, 0, -0.04, 0.41, 0.41, 0.035);
  }
  book.rotation.x = -0.55;
  const snack = group(body);
  ball(snack, 0xce4936, 0, 0, 0, 0.145, 0.15, 0.14);
  ball(snack, 0x397546, 0.05, 0.15, 0, 0.08, 0.035, 0.045);
  const handset = group(body, phoneAnchor.x, phoneAnchor.y, phoneAnchor.z);
  box(handset, 0xb33327, 0, 0, 0, 0.12, 0.51, 0.14);
  for (const y of [-0.22, 0.22])
    ball(handset, 0xb33327, 0, y, 0, 0.11, 0.11, 0.12);
  const can = group(body, 0.28, 0.99, 0.51);
  box(can, 0x358e86, 0, 0, 0, 0.32, 0.37, 0.39);
  box(can, 0x358e86, 0, 0.02, 0.29, 0.09, 0.09, 0.44).rotation.x = -0.46;
  const drops = group(body);
  for (let i = 0; i < 6; i++)
    ball(drops, 0x74ccec, 0, 0, 0, 0.035, 0.055, 0.035);
  let yarn: THREE.Group | undefined, dogToy: THREE.Group | undefined;
  // A household without the toy never creates extra rig geometry. Create it
  // once when a yarn command starts, not during the frame/pose loop.
  function ensureYarn() {
    if (!yarn) { yarn=yarnBall(body); yarn.visible=false; }
    return yarn;
  }
  function ensureDogToy() {
    if(!dogToy){dogToy=dogBall(body,.15);dogToy.visible=false;}
    return dogToy;
  }
  // Small ceramic cup used by tea/coffee actions; like other props it
  // belongs to the rig and is never allocated during animation.
  const cup=group(body,.24,1.22,.47);
  ball(cup,cream,0,0,0,.105,.125,.105);
  ball(cup,0x66402e,0,.105,0,.084,.016,.084);
  ball(cup,cream,.106,.02,0,.048,.054,.035);
  const props = { book, snack, handset, can, drops, cup };
  for (const prop of Object.values(props)) prop.visible = false;
  return { actor, body, props, ensureYarn, ensureDogToy, get yarn(){return yarn;}, get dogToy(){return dogToy;}, ...rig };
}
