import * as T from "three";
import type { Rect } from "./catalog.ts";
import type { AccessMarker } from "./buildAccess.ts";

function shape(points:number[][]){
  const s=new T.Shape();
  points.forEach(([x,y],i)=>i?s.lineTo(x,y):s.moveTo(x,y));s.closePath();
  const g=new T.ShapeGeometry(s);g.rotateX(Math.PI/2);return g;
}
const arrow=shape([[-.12,-.34],[.12,-.34],[.12,.04],[.31,.04],[0,.41],[-.31,.04],[-.12,.04]]);
const cross=shape([[-.25,-.14],[-.14,-.25],[0,-.11],[.14,-.25],[.25,-.14],[.11,0],[.25,.14],[.14,.25],[0,.11],[-.14,.25],[-.25,.14],[-.11,0]]);
const material=(color:number)=>new T.MeshBasicMaterial({color,side:T.DoubleSide,depthTest:false,depthWrite:false,transparent:true,opacity:.98});
export function accessArrows(scene:T.Scene, reduced=false){
  const root=new T.Group();root.name="build-access-arrows";root.visible=false;scene.add(root);
  const white=material(0xfff9e9),green=material(0x008e55),red=material(0xc03232);
  const pool:{group:T.Group;edge:T.Mesh;fill:T.Mesh}[]=[];
  function get(i:number){
    if(pool[i])return pool[i];
    const group=new T.Group(),edge=new T.Mesh(arrow,white),fill=new T.Mesh(arrow,green);
    edge.scale.setScalar(1.16);edge.renderOrder=19;fill.renderOrder=20;
    group.add(edge,fill);root.add(group);const entry={group,edge,fill};pool.push(entry);return entry;
  }
  function show(rect:Rect,markers:AccessMarker[]){
    root.visible=markers.length>0;
    for(let i=0;i<markers.length;i++){
      const {cell:[x,z],open}=markers[i],p=get(i);
      // Aim towards the nearest edge of the object, not the center of a long sofa.
      const px=x+.5,pz=z+.5;
      const dx=T.MathUtils.clamp(px,rect.x+.5,rect.x+rect.w-.5)-px;
      const dz=T.MathUtils.clamp(pz,rect.z+.5,rect.z+rect.d-.5)-pz;
      p.group.position.set(px,.14,pz);
      p.group.scale.setScalar(1.48);
      p.group.rotation.y=Math.atan2(dx,dz);
      p.group.visible=true;p.edge.geometry=p.fill.geometry=open?arrow:cross;
      p.fill.material=open?green:red;
    }
    for(let i=markers.length;i<pool.length;i++)pool[i].group.visible=false;
  }
  let last=-Infinity;
  return {
    show,
    hide(){root.visible=false;},
    pulse(now:number){
      if(!root.visible||reduced||now-last<180)return false;
      last=now;green.opacity=.82+.17*(.5+.5*Math.sin(now/450));return true;
    },
  };
}
