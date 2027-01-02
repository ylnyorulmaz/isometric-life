import test from "node:test";
import assert from "node:assert/strict";
import { Scene, Vector3 } from "three";
import { catalog, household } from "./support/household.mjs";
import { catalogItems, readFavorites } from "../src/buildCatalog.ts";
import { buildAccess } from "../src/buildAccess.ts";
import { spots, shared, routesFor } from "../src/activities.ts";
import { footprint } from "../src/world.ts";
import { gridFor, pathTo } from "../src/navigation.ts";
import { edgeKey, perimeterEdges } from "../src/edges.ts";
import { toWorld } from "../src/rotation.ts";
import { character } from "../src/actor.ts";
import { pose, resetPose } from "../src/poses.ts";
import { sharedActivityPose } from "../src/activityPose.ts";
import { upgradeSave } from "../src/saves.ts";
import { setRole, feelings } from "../src/relationships.ts";
import { keys } from "../src/needs.ts";
import { createBuildTap } from "../src/buildsession.ts";

const ctx={lotW:20,lotD:20,structure:{edges:perimeterEdges(20,20),openings:[]}};
const def=id=>catalog.find(d=>d.id===id);
const target=(data,rot,x=8,z=8)=>{const [w,d]=footprint(data,rot);return{x,z,w,d,rot,data}};
const residents=[[3,3],[4,3]];
const inside=(c)=>c[0]>=0&&c[0]<20&&c[1]>=0&&c[1]<20;
test("search accepts Turkish and plain ASCII, respects category, validates persisted favorites",()=>{
  assert.deepEqual(catalogItems(catalog,"all","BİLGİSAYAR").map(d=>d.id),["computer"]);
  assert.deepEqual(catalogItems(catalog,"all","bilgisayar").map(d=>d.id),["computer"]);
  assert.deepEqual(catalogItems(catalog,"living","bilgisayar"),[]);
  const favorites=readFavorites(["computer","piano","computer",null,"missing"],catalog);
  assert.equal(favorites.size,2);
  assert.equal(catalogItems(catalog,"favorites","",favorites).length,2);
  assert.equal(catalogItems(catalog,"favorites","piyano",favorites)[0].id,"piano");
  assert.equal(readFavorites({},catalog).size,0);
});

test("every catalog item in four turns: green approaches lead to actual paths, narrow placements reject inaccessible objects",()=>{
  let checked=0;
  for(const data of catalog)for(const rot of [0,1,2,3]){
    const item=target(data,rot);
    let local=ctx;
    if(data.wall){ // wall is on the rotated rear side
      const [dx,dz]=toWorld(0,-1,rot);
      const [x,z]=[item.x,item.z];
      local={...ctx,structure:{edges:new Set([...ctx.structure.edges,
        dx===0?edgeKey("h",x,z+(dz<0?-1:0)):edgeKey("v",x+(dx<0?-1:0),z)]),openings:[]}};
    }
    const result=buildAccess(item,[],residents,local);
    assert.ok(result.usable,data.id+" turn "+rot);
    checked++;
    if(!data.interactions.length)continue;
    const grid=gridFor(20,20,data.wall?[]:[item]);
    for(const m of result.markers.filter(m=>m.open)){
      assert.ok(residents.some(c=>pathTo(grid,c,m.cell,local).length),data.id+" turn "+rot+" "+m.cell);
    }
    if(data.interactions.some(a=>shared(a.activity))) {
      assert.ok(result.pairReady,data.id+" pair");
      const routes=routesFor(item,residents[0],residents[1],grid,grid,local);
      assert.ok(routes,data.id+" actual two routes");
      assert.notDeepEqual(routes[0].at(-1),routes[1].at(-1));
    }
    // Block every actual approach slot independently of the model bounding box.
    const all=[...spots(item,residents[0],local),...spots(item,residents[0],local,true)];
    const blocked=[...new Set(all.filter(inside).map(c=>c.join(",")))].map(s=>{
      const [x,z]=s.split(",").map(Number);return {x,z,w:1,d:1};
    });
    const bad=buildAccess(item,blocked,residents,local);
    assert.equal(bad.usable,false,data.id+" blocked turn "+rot);
  }
  assert.equal(checked,200);
});

test("two spots in one room do not promise a pair when the guest is trapped elsewhere",()=>{
  const other=[2,2], item=target(def("piano"),0);
  const closed={...ctx,structure:{edges:new Set([...ctx.structure.edges,
    edgeKey("v",1,2),edgeKey("v",2,2),edgeKey("h",2,1),edgeKey("h",2,2)]),openings:[]}};
  const result=buildAccess(item,[],[[3,3],other],closed);
  assert.equal(result.usable,true);
  assert.equal(result.pairReady,false);
  assert.equal(result.reachableResidents,1);
});

test("unreachable purchase is rejected before creating or charging for furniture",async()=>{
  const wallet={balance:1000,sandbox:false,resale:{}},scene=new Scene(),items=[],notes=[];
  const tap=createBuildTap({wallet,scene,items,world:{},catalog,day:()=>1,getTool:()=>"place",getPlaceId:()=>"piano",getPlaceRot:()=>2,
    pick:()=>[8,8],findItem:()=>undefined,placeable:()=>true,accessBlock:()=>"Erişim kapalı",notice:t=>notes.push(t)});
  await tap({});
  assert.equal(wallet.balance,1000);
  assert.equal(items.length,0);
  assert.equal(scene.children.length,0);
  assert.deepEqual(notes,["Erişim kapalı"]);
});

const when=Date.UTC(2027,0,2,12);
const make=async (overrides={})=>household(41,{lotW:20,lotD:20,clock:720,savedAt:when,calendarStart:"2027-01-02",companionSeeded:true,pets:[],instances:[
 {uid:"piano",defId:"piano",x:8,z:8,rot:2},{uid:"sofa",defId:"sofa",x:4,z:7,rot:0}],wallet:{balance:1000,sandbox:false},...overrides},
 ["Sakin","Deniz"].map((name,i)=>({name,createdAt:i+1,agency:"manual",cell:[5+i,5],needs:Object.fromEntries(keys.map(k=>[k,55]))})),undefined,undefined,when);
function until(h,condition,max=1600){for(let i=0;i<max&&!condition();i++)h.step(50);assert.ok(condition(),"condition not reached");}
test("an unreachable order gives a journal reason and continues the next command",async()=>{
  const h=await make(),[a]=h.people;
  // Append atomically to reproduce a target invalidated after the player clicked.
  h.enqueue(a,{type:"walk",goal:[0,99],label:"Yürü"},{type:"item",item:h.items[1],index:0,label:"Otur"});
  until(h,()=>!a.queue.list.length);
  assert.ok(h.book.events.some(e=>e.text.includes("Hedef kareye yol yok")));
  assert.ok(!a.pending);
});
test("an explicit duet takes priority over optional autonomous activity but waits for an older manual order",async()=>{
  const h=await make(),[a,b]=h.people;
  const piano=h.items.find(i=>i.uid==="piano"),sofa=h.items.find(i=>i.uid==="sofa");
  h.enqueue(b,{type:"item",item:sofa,index:0,label:"Otur"});
  until(h,()=>b.pending&&b.queue.active);
  h.enqueue(a,{type:"item",item:piano,index:2,guest:b,label:"Dört el"});
  h.step(50);
  assert.equal(b.pending.item,sofa);
  assert.ok(a.queue.waiting);
  until(h,()=>a.pair);
  until(h,()=>!a.queue.list.length);
  // Set up an autonomous activity through the normal AI at low fun.
  b.record.agency="free";b.record.needs.fun=8;b.hold=0;b.grace=0;
  until(h,()=>b.pending&&!b.queue.active);
  h.enqueue(a,{type:"item",item:piano,index:2,guest:b,label:"Dört el"});
  until(h,()=>a.pair);
  assert.equal(a.pair,b.pair);
  assert.equal(b.pending,undefined);
  until(h,()=>!a.queue.list.length);
  assert.equal(h.owner.has(piano),false);
});

test("old 0/1-rotation saves preserve furniture identity, balances, pets and reciprocal roles on reload",async()=>{
  const when=Date.UTC(2027,0,2,12);
  let h=await make({instances:[{uid:"a",defId:"piano",x:8,z:8,rot:1},{uid:"b",defId:"sofa",x:4,z:7,rot:0}],
    pets:[{name:"Tarçın",breed:"cat",coat:"ginger",temper:"playful",petKey:"pet-cat",cell:[3,3],bond:42},{name:"Badem",breed:"corgi",coat:"honey",temper:"calm",petKey:"pet-dog",cell:[4,4],bond:26}],
    wallet:{balance:4321,sandbox:false,resale:{a:240,b:90}}});
  setRole(h.people[0].record,h.people[1].record,"friend");
  const old=h.snapshot();
  delete old.world.version;
  const migrated=upgradeSave(old);
  h=await household(41,migrated.world,migrated.characters,undefined,undefined,when);
  const current=h.snapshot();
  assert.equal(current.world.wallet.balance,4321);
  assert.equal(JSON.stringify(current.world.wallet.resale),JSON.stringify(old.world.wallet.resale));
  assert.equal(JSON.stringify(current.world.instances),JSON.stringify(old.world.instances));
  assert.equal(JSON.stringify(current.world.pets.map(p=>[p.petKey,p.name,p.bond])),JSON.stringify(old.world.pets.map(p=>[p.petKey,p.name,p.bond])));
  assert.equal(feelings(h.people[0].record,h.people[1].record).role,"friend");
  assert.equal(feelings(h.people[1].record,h.people[0].record).role,"friend");
});

test("bench and shower use their actual model anchors at every orientation; interruption restores pose",()=>{
  for(const rot of [0,1,2,3]){
    const rig=character(new Scene());
    for(const id of ["gardenbench","shower"]){
      const item=target(def(id),rot),goal=spots(item,[2,2],ctx)[0];
      rig.actor.position.set(goal[0]+.5,.05,goal[1]+.5);
      const anchor=rig.actor.position.clone();
      pose(rig,item,id==="shower"?"wash":"sit",2,3);
      const hip=rig.legs[0].getWorldPosition(new Vector3());
      if(id==="gardenbench")assert.ok(Math.abs(hip.y-.78)<.001,"bench hip rests on low seat");
      else {
        const pos=rig.body.getWorldPosition(new Vector3());
        assert.ok(Math.abs(pos.x-item.x-item.w/2)<.001);
        assert.ok(Math.abs(pos.z-item.z-item.d/2)<.001);
        assert.ok(rig.props.drops.visible);
      }
      assert.deepEqual(rig.actor.position.toArray(),anchor.toArray());
      resetPose(rig);
      assert.equal(rig.body.position.length(),0);
      assert.ok(!rig.props.drops.visible);
    }
    rig.dispose();
  }
});

test("each shared activity updates props once after both rigs pose, and both rigs reset",()=>{
  const scene=new Scene(),a=character(scene),b=character(scene);
  for(const data of catalog.filter(d=>d.interactions.some(x=>shared(x.activity)))){
    for(const action of data.interactions.filter(x=>shared(x.activity))){
      const item=target(data,0);
      const grid=gridFor(20,20,[item]);
      const route=routesFor(item,residents[0],residents[1],grid,grid,ctx);
      const [p,q]=route.map(r=>r.at(-1));
      a.actor.position.set(p[0]+.5,.05,p[1]+.5);b.actor.position.set(q[0]+.5,.05,q[1]+.5);
      let calls=0;
      item.parts={play:(t,kind,host,guest)=>{calls++;assert.equal(host,a.body);assert.equal(guest,b.body);assert.equal(kind,action.activity);}};
      sharedActivityPose(a,b,item,action.activity,action.duration/2,action.duration);
      assert.equal(calls,1,action.activity);
      assert.notDeepEqual(a.actor.position.toArray(),b.actor.position.toArray());
      for(const r of [a,b]){
        assert.ok(r.body.position.toArray().every(Number.isFinite));
        resetPose(r);assert.equal(r.body.position.length(),0);
      }
    }
  }
  a.dispose();b.dispose();
});
