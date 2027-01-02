import test from "node:test";
import assert from "node:assert/strict";
import * as T from "three";
import {pickNearest,itemPickTarget} from "../src/picking.ts";
import {character} from "../src/actor.ts";
import {activityPose} from "../src/activityPose.ts";
import {resetPose} from "../src/poses.ts";
import {builders} from "../src/models.ts";
import {defaultLook} from "../src/look.ts";

const cube = new T.BoxGeometry(1,1,1);
const mat = new T.MeshBasicMaterial();
const mesh = (parent,x,y,z) => {
  const m = new T.Mesh(cube,mat); m.position.set(x,y,z); parent.add(m); return m;
};
const camera = new T.OrthographicCamera(-5,5,5,-5,.1,100);
camera.position.set(0,0,10);camera.lookAt(0,0,0); camera.updateMatrixWorld(true);
const ray = new T.Raycaster();
ray.setFromCamera(new T.Vector2(0,0),camera);

test("closest visible physical target wins over nearer resident label and hidden meshes",()=>{
  const person=new T.Group(), furniture=new T.Group(), pet=new T.Group();
  mesh(person,3,0,0);
  const tag=new T.Sprite(new T.SpriteMaterial());tag.position.z=6;person.add(tag);
  mesh(furniture,0,0,1);
  const animal=mesh(pet,0,0,3);
  const choices=[{root:person,label:tag,value:"person"},{root:furniture,value:"furniture"},{root:pet,value:"pet"}];
  assert.equal(pickNearest(ray,choices).target.value,"pet");
  animal.visible=false;
  assert.equal(pickNearest(ray,choices).target.value,"furniture");
  furniture.visible=false;
  assert.equal(pickNearest(ray,choices).target.value,"person");
  assert.equal(pickNearest(ray,choices).label,true);
  tag.visible=false;
  assert.equal(pickNearest(ray,choices),undefined);
});

test("open model proxy is rotated with the item and does not swallow a visible pet",()=>{
  for(const name of ["shower","tv"]){
    const model=new T.Group(), item={data:{model:name},model};
    model.rotation.y=Math.PI/2;
    const y=name==="tv"?1.8:2;
    const r=new T.Raycaster(new T.Vector3(5,y,0),new T.Vector3(-1,0,0));
    const target=itemPickTarget(item);
    assert.equal(pickNearest(r,[target]).target.value,item);
    const pet=new T.Group();mesh(pet,0,y,0);
    assert.equal(pickNearest(r,[target,{root:pet,value:"pet"}]).target.value,"pet");
    model.visible=false;
    assert.equal(pickNearest(r,[target]),undefined);
    model.visible=true;
    r.ray.origin.y=4;
    assert.equal(pickNearest(r,[target]),undefined);
  }
});

test("both baths replace clothing with opaque towel and restore exact normal outfit on completion or cancel",()=>{
  for(const frame of ["ince","normal","genis"]){
    const r=character(new T.Scene(),{...defaultLook,frame});
    const model=new T.Group(),parts=builders.bathtub(model);
    const item={x:0,z:0,w:3,d:2,rot:0,data:{model:"bathtub"},model,parts};
    const visible=()=>{const out=[];r.actor.traverseVisible(o=>{if(o.isMesh)out.push(o.uuid)});return out};
    const rest=visible(),anchor=r.actor.position.clone();
    for(const action of ["bath-soak","bath-bubbles"]){
      activityPose(r,item,action,4,20);
      const bath=visible();
      assert.notDeepEqual(bath,rest);
      assert.ok(bath.filter(id=>!rest.includes(id)).length>8);
      assert.deepEqual(r.actor.position,anchor);
      activityPose(r,item,action,20,20);
      assert.deepEqual(visible(),rest);
      activityPose(r,item,action,4,20);
      assert.deepEqual(visible(),bath,"bath geometry must be reused");
      resetPose(r);
      assert.deepEqual(visible(),rest);
    }
    r.dispose();
  }
});
