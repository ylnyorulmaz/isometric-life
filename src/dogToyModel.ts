import { ball, group, shape } from "./shapes.ts";
import * as T from "three";
const stripe = new T.TorusGeometry(1, 0.045, 6, 24);
// Shared by the basket and the lazily created play prop.
export function dogBall(parent:T.Object3D, radius=0.16) {
  const g=group(parent);
  ball(g,0xb9a64c,0,0,0,radius,radius,radius);
  for(const angle of [0,Math.PI/2]){
    const ring=shape(g,stripe,0xf6eac5,0,0,0,radius*.985,radius*.985,radius*.985);
    ring.rotation.y=angle;
  }
  return g;
}
