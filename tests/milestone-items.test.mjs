import test from "node:test";
import assert from "node:assert/strict";
import {Group,Scene,Box3} from "three";
import {household,catalog} from "./support/household.mjs";
import {builders} from "../src/models.ts";
import {activityPose} from "../src/activityPose.ts";
import {character} from "../src/actor.ts";
import {milestoneNotes,milestoneSharedNotes} from "../src/milestonePose.ts";
import {shared} from "../src/activities.ts";
import {validateCatalog,layout} from "../src/catalog.ts";
import {newParcel} from "../src/world.ts";
import {surround} from "../src/garden.ts";
import {landingSpots} from "../src/birds.ts";
import {loadItems} from "../src/items.ts";
import {keys} from "../src/needs.ts";

const ids=["modeltrain","drumkit","bathtub","birdfeeder","woodbench","icecream"];
const instances=ids.map((defId,i)=>({uid:defId,defId,x:3+(i%3)*6,z:3+Math.floor(i/3)*7,rot:i%2}));
const when=Date.UTC(2027,0,2,8);
const world={parcelId:"starter",lotW:24,lotD:20,clock:480,savedAt:when,calendarStart:"2027-01-02",companionSeeded:true,pets:[],instances,wallet:{balance:1000,sandbox:false}};
const people=["Ada","Deniz"].map((name,i)=>({name,createdAt:i+1,agency:"manual",cell:[6+i,7],needs:Object.fromEntries(keys.map(k=>[k,49]))}));
const state=g=>{const out=[];g.traverse(o=>out.push([o.uuid,o.visible,o.position.toArray(),o.rotation.toArray().slice(0,3),o.scale.toArray()]));return out.sort((a,b)=>a[0].localeCompare(b[0]));};
test("50-item catalog validation is independent of fixed starter layout",()=>{
 assert.equal(catalog.length,50);validateCatalog(catalog);
 assert.ok(layout(catalog.filter(i=>i.position)).length<50);
 for(const plot of ["starter","rooms"]){
   const w=newParcel(plot,catalog);
   assert.ok(!w.instances.some(i=>ids.includes(i.defId)),plot);
 }
});
test("six original models fit their footprints and restore all animated parts",()=>{
 for(const id of ids){
  const data=catalog.find(i=>i.id===id),root=new Group(),parts=builders[id](root);
  const bounds=new Box3().setFromObject(root);
  assert.ok(bounds.max.x-bounds.min.x<=data.size[0]+.08,id+" width "+(bounds.max.x-bounds.min.x));
  assert.ok(bounds.max.z-bounds.min.z<=data.size[1]+.08,id+" depth "+(bounds.max.z-bounds.min.z));
  const rest=state(root),a=character(new Scene()),guest=character(new Scene());
  const item={x:0,z:0,w:data.size[0],d:data.size[1],rot:0,data,model:root,parts};
  a.actor.position.set(item.w/2,0,item.d+.5);guest.actor.position.set(item.w/2,0,-.5);
  for(const action of data.interactions){
   const cell=a.actor.position.toArray();
   activityPose(a,item,action.activity,action.duration*.37,action.duration);
   if(shared(action.activity))activityPose(guest,item,action.activity,action.duration*.37,action.duration,a);
   assert.deepEqual(a.actor.position.toArray(),cell);
   assert.notDeepEqual(state(root),rest,action.action);
   parts.play(0);assert.deepEqual(state(root),rest,action.action+" reset");
  }
 }
});
function until(h,pred){for(let i=0;i<4000&&!pred();i++)h.step(50);assert.ok(pred(),"command stalled");}
test("all 15 new orders complete, shared reservations survive reload",async()=>{
 let h=await household(93,world,people,undefined,undefined,when);h.setSpeed(10);
 let count=0;
 for(const id of ids){
  const def=catalog.find(i=>i.id===id);
  for(const [index,a] of def.interactions.entries()){
   let p=h.people[0],item=h.items.find(i=>i.data.id===id);
   assert.ok(h.enqueue(p,{type:"item",item,index,guest:shared(a.activity)?h.people[1]:undefined,label:a.action}));
   if(shared(a.activity)){
    until(h,()=>p.pair&&!p.route.length&&!h.people[1].route.length&&p.pair.event.remaining<a.duration-1);
    const save=h.snapshot();h=await household(93,save.world,save.characters,undefined,undefined,when);h.setSpeed(10);
    p=h.people[0];item=h.items.find(i=>i.data.id===id);assert.ok(p.pair);
   }
   until(h,()=>!p.queue.list.length);
   assert.ok(!p.pending&&!p.pair&&!h.owner.has(item),a.action);
   const note=milestoneNotes[a.activity]??milestoneSharedNotes[a.activity];
   assert.equal(h.book.events.filter(e=>e.text.includes(note)).length,1,a.action);count++;
  }
 }
 assert.equal(count,15);
});
test("feeder offers a real outdoor landing spot, excludes indoor and disappears on sale",async()=>{
 const w=newParcel("rooms",catalog);surround(w,catalog);
 const items=await loadItems(new Scene(),catalog,[{uid:"outside",defId:"birdfeeder",x:0,z:0,rot:0},{uid:"inside",defId:"birdfeeder",x:w.garden.x+3,z:w.garden.z+3,rot:0}]);
 const perches=landingSpots(w,items,()=>[],()=>[]).filter(p=>p.kind==="feeder");
 assert.equal(perches.length,1);assert.ok(perches[0].holds());items.shift();assert.ok(!perches[0].holds());
});
