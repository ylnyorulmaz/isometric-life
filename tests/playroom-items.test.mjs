import test from "node:test";
import assert from "node:assert/strict";
import {Group,Scene,Box3} from "three";
import {household,catalog} from "./support/household.mjs";
import {builders} from "../src/models.ts";
import {activityPose} from "../src/activityPose.ts";
import {character} from "../src/actor.ts";
import {carePose} from "../src/petCare.ts";
import {playroomNotes} from "../src/playroomPose.ts";
import {shared,routesFor,spots} from "../src/activities.ts";
import {structureForLot} from "../src/structure.ts";
import {gridFor} from "../src/navigation.ts";
import {keys} from "../src/needs.ts";
const ids=["tripodcamera","tavla","potterywheel","dogtoybox","pingpong"];
const instances=[
 {uid:"camera",defId:ids[0],x:3,z:3,rot:0},
 {uid:"tavla",defId:ids[1],x:10,z:3,rot:0},
 {uid:"pottery",defId:ids[2],x:3,z:11,rot:1},
 {uid:"dogtoy",defId:ids[3],x:9,z:11,rot:0},
 {uid:"pong",defId:ids[4],x:16,z:8,rot:1},
];
const when=Date.UTC(2027,0,2,8);
const world={parcelId:"starter",lotW:23,lotD:19,clock:480,savedAt:when,calendarStart:"2027-01-02",companionSeeded:true,
 pets:[{name:"Badem",breed:"corgi",coat:"honey",temper:"playful",cell:[7,8],bond:8},{name:"Tarçın",breed:"cat",coat:"ginger",temper:"playful",cell:[8,9],bond:8}],instances,wallet:{balance:1000,sandbox:false}};
const people=["Ada","Deniz"].map((name,i)=>({name,createdAt:i+1,agency:"manual",cell:[6+i,7],needs:Object.fromEntries(keys.map(k=>[k,49]))}));
const create=()=>household(93,world,people,undefined,undefined,when);
function until(h,pred){for(let i=0;i<4000&&!pred();i++)h.step(50);assert.ok(pred(),"game command stalled");}
function order(h,item,index){const a=item.data.interactions[index];assert.ok(h.enqueue(h.people[0],{type:"item",item,index,guest:shared(a.activity)?h.people[1]:undefined,label:a.action}));}
function visibleState(g){const data=[];g.traverse(o=>data.push({id:o.uuid,v:o.visible,p:o.position.toArray(),r:o.rotation.toArray().slice(0,3),s:o.scale.toArray()}));return data.sort((a,b)=>a.id.localeCompare(b.id));}
test("five distinctive meshes stay inside their placement footprints and reset after animation",()=>{
 for(const id of ids){
  const def=catalog.find(i=>i.id===id),root=new Group(),parts=builders[id](root);
  const b=new Box3().setFromObject(root);
  assert.ok(b.max.x-b.min.x<=def.size[0]+.08,id+" width");
  assert.ok(b.max.z-b.min.z<=def.size[1]+.08,id+" depth");
  const idle=visibleState(root),a=character(new Scene()),guest=character(new Scene());
  a.actor.position.set(def.size[0]/2,0,def.size[1]+.5);
  guest.actor.position.set(def.size[0]/2,0,-.5);
  const item={x:0,z:0,w:def.size[0],d:def.size[1],rot:0,data:def,model:root,parts};
  for(const action of def.interactions){
   const pos=a.actor.position.toArray();const elapsed=action.duration*.37;
   activityPose(a,item,action.activity,elapsed,action.duration);
   if(shared(action.activity))activityPose(guest,item,action.activity,elapsed,action.duration,a);
   assert.deepEqual(a.actor.position.toArray(),pos,"actor route anchor remains intact");
   assert.notDeepEqual(visibleState(root),idle,action.action);
   root.traverse(o=>assert.ok([...o.position.toArray(),...o.scale.toArray(),...o.rotation.toArray().slice(0,3)].every(Number.isFinite)));
   parts.play(0);assert.deepEqual(visibleState(root),idle,action.action+" reset");
  }
 }
});
test("camera and competitive tables reserve opposed, correctly rotated approach tiles",()=>{
 const ctx={lotW:20,lotD:20,structure:structureForLot(20,20)};
 for(const id of ["tripodcamera","tavla","pingpong"]){
  const data=catalog.find(i=>i.id===id);
  for(const rot of [0,1]){
   const [w,d]=rot?[data.size[1],data.size[0]]:data.size,item={x:7,z:7,w,d,rot,data};
   const candidates=spots(item,[4,5],ctx);
   assert.ok(candidates.length>=2);
   const ga=gridFor(20,20,[item]),gb=gridFor(20,20,[item]);
   const paths=routesFor(item,[4,5],[11,12],ga,gb,ctx);
   assert.ok(paths,id);
   const a=paths[0].at(-1),b=paths[1].at(-1);
   assert.notEqual(rot?a[0]:a[1],rot?b[0]:b[1],id+" opposite ends");
   if(id==="tripodcamera"){assert.ok(candidates.every(([x,z])=>rot?x===7+w:z===7+d));assert.ok(spots(item,[4,5],ctx,true).every(([x,z])=>rot?x===6:z===6))}
  }
 }
});
test("all ten furniture orders and three paired activities finish once, even across reload",async()=>{
 let h=await create();h.setSpeed(10);let count=0,pairs=0;
 for(const id of ids){
  const def=catalog.find(i=>i.id===id);
  for(const [i,action] of def.interactions.entries()){
   let item=h.items.find(x=>x.data.id===id),p=h.people[0];
   order(h,item,i);
   if(shared(action.activity)){
    until(h,()=>p.pair&&!p.route.length&&!h.people[1].route.length&&p.pair.event.remaining<action.duration-1);
    assert.ok(h.owner.has(item,p)&&h.owner.has(item,h.people[1]));
    assert.notEqual(String(p.record.cell),String(h.people[1].record.cell));
    const save=h.snapshot();h=await household(93,save.world,save.characters,undefined,undefined,when);h.setSpeed(10);
    p=h.people[0];item=h.items.find(x=>x.data.id===id);assert.ok(p.pair);
    pairs++;
   }
   until(h,()=>!p.queue.list.length);
   assert.ok(!p.pending&&!p.pair&&!h.owner.has(item),action.action);
   const search=action.activity==="photo-portrait"?"portre anısı kaydetti":action.activity==="tavla-match"?"tavlayı kazandı":action.activity==="pong-match"?"masa tenisini kazandı":playroomNotes[action.activity];
   assert.equal(h.book.events.filter(e=>e.text.includes(search)).length,1,action.action);
   count++;
  }
 }
 assert.equal(count,10);assert.equal(pairs,3);
 const saved=h.snapshot(),restored=await household(94,saved.world,saved.characters,undefined,undefined,when);
 assert.equal(restored.items.filter(x=>ids.includes(x.data.id)).length,5);assert.equal(restored.wallet.balance,1000);
});
test("dog ball is an actual dog-only play order, resets prop and rejects missing toy",async()=>{
 const h=await create(),p=h.people[0],dog=h.pets.find(x=>x.data.breed==="corgi"),cat=h.pets.find(x=>x.data.breed==="cat");
 h.setSpeed(10);assert.ok(h.enqueue(p,{type:"pet",pet:dog,kind:"dog-ball",label:"Top"}));
 until(h,()=>p.care?.elapsed>3);
 assert.ok(p.rig.dogToy.visible);until(h,()=>!p.queue.list.length);
 assert.equal(dog.data.bond,14);assert.ok(!p.rig.dogToy.visible);
 assert.equal(h.book.events.filter(e=>e.text.includes("Badem ile top oynadı")).length,1);
 h.enqueue(p,{type:"pet",pet:cat,kind:"dog-ball",label:"Top"});until(h,()=>!p.queue.list.length);assert.equal(cat.data.bond,8);
 const missing=await household(93,{...world,instances:instances.filter(i=>i.defId!=="dogtoybox")},people,undefined,undefined,when);
 missing.setSpeed(10);missing.enqueue(missing.people[0],{type:"pet",pet:missing.pets[0],kind:"dog-ball",label:"Top"});
 until(missing,()=>!missing.people[0].queue.list.length);assert.equal(missing.pets[0].data.bond,8);
});
