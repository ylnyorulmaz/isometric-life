import test from "node:test";
import assert from "node:assert/strict";
import {catalog,household} from "./support/household.mjs";
import {categories,catalogItems,catalogMeta} from "../src/buildCatalog.ts";
import {buildAccess} from "../src/buildAccess.ts";
import {spots,shared} from "../src/activities.ts";
import {localCell,rotateTurn,toWorld} from "../src/rotation.ts";
import {footprint,sanitizeWorld} from "../src/world.ts";
import {rotated} from "../src/placement.ts";
import {perimeterEdges,edgeKey} from "../src/edges.ts";
import {keys} from "../src/needs.ts";

const ctx={lotW:20,lotD:20,structure:{edges:perimeterEdges(20,20),openings:[]}};
const drums=catalog.find(d=>d.id==="drumkit"),desk=catalog.find(d=>d.id==="computer");
const target=(data,rot,x=8,z=8)=>{const [w,d]=footprint(data,rot);return{x,z,w,d,rot,data}};
test("all 50 catalog definitions are individually categorized, all filters preserve them",()=>{
 assert.equal(catalogItems(catalog,"all").length,50);
 const ids=categories.flatMap(c=>Object.keys(c.items));
 assert.equal(new Set(ids).size,50);
 assert.deepEqual([...ids].sort(),catalog.map(d=>d.id).sort());
 assert.equal(categories.reduce((n,c)=>n+catalogItems(catalog,c.id).length,0),50);
 for(const d of catalog)assert.ok(catalogMeta(d).icon);
});
test("four quarter-turns preserve dimensions, snapped anchor, and save orientation",()=>{
 const defs=catalog.filter(d=>!d.wall);
 for(const d of defs){
  let rect={x:7,z:7,w:d.size[0],d:d.size[1]},turn=0;const original={...rect};
  for(let i=0;i<4;i++){
   turn=rotateTurn(turn);rect=rotated(rect);
   assert.deepEqual([rect.w,rect.d],footprint(d,turn));
   const saved=sanitizeWorld({lotW:20,lotD:20,instances:[{uid:"test",defId:d.id,x:rect.x,z:rect.z,rot:turn}]},catalog);
   assert.equal(saved.instances[0].rot,turn);
   assert.equal(saved.instances[0].x,rect.x);
  }
  assert.deepEqual(rect,original);assert.equal(turn,0);
 }
});
test("preview arrows exactly match actual access spots in every rotation of all usable items",()=>{
 for(const d of catalog.filter(d=>!d.wall&&d.interactions.length)){
  for(const rot of [0,1,2,3]){
   const item=target(d,rot);
   const result=buildAccess(item,[],[[3,3],[4,3]],ctx);
   assert.ok(result.usable,d.id+" turn "+rot);
   assert.ok(result.markers.length,d.id);
   const expected=spots(item,[3,3],ctx).concat(d.interactions.some(a=>shared(a.activity))?spots(item,[3,3],ctx,true):[]);
   assert.deepEqual(new Set(result.markers.filter(m=>m.open).map(m=>m.cell.join(","))),new Set(expected.map(c=>c.join(","))),d.id);
  }
 }
});
test("fence, wall and furniture produce red markers, rotating points them toward accessible tiles",()=>{
 const bad=target(desk,0,5,18);
 const first=buildAccess(bad,[],[[4,18]],ctx);
 assert.ok(!first.usable);assert.ok(first.markers.every(m=>!m.open));
 const turned=target(desk,2,5,18);
 const second=buildAccess(turned,[],[[4,18]],ctx);
 assert.ok(second.usable);assert.ok(second.markers.every(m=>m.open));
 const blocked=buildAccess(turned,[{x:5,z:17,w:2,d:1}],[[4,18]],ctx);
 assert.ok(!blocked.usable);
 const wallCtx={...ctx,structure:{edges:new Set([...ctx.structure.edges,edgeKey("h",5,17),edgeKey("h",6,17)]),openings:[]}};
 assert.ok(!buildAccess(turned,[],[[4,18]],wallCtx).usable);
 const drum=target(drums,0,5,17);
 const result=buildAccess(drum,[],[[8,19]],ctx);
 assert.ok(result.usable);assert.ok(result.markers.some(m=>!m.open));assert.ok(result.markers.some(m=>m.open));
});
test("both drum actions run and persist with rear-facing quarter turns",async()=>{
 const when=Date.UTC(2027,0,2,8);
 for(const rot of [2,3]){
  const item=target(drums,rot,8,8),world={parcelId:"starter",lotW:20,lotD:20,garden:{x:1,z:1,w:16,d:16},clock:480,savedAt:when,calendarStart:"2027-01-02",companionSeeded:true,pets:[],instances:[{uid:"drums",defId:"drumkit",x:item.x,z:item.z,rot}],wallet:{balance:1000,sandbox:false}};
  const people=[{name:"Sakin",createdAt:1,agency:"manual",cell:[6,6],needs:Object.fromEntries(keys.map(k=>[k,55]))}];
  const h=await household(42,world,people,undefined,undefined,when);h.setSpeed(10);h.pause(false);
  const p=h.people[0],drum=h.items.find(i=>i.data.id==="drumkit");
  assert.equal(drum.rot,rot);
  for(const [index,a] of drum.data.interactions.entries()){
   const before=h.book.events.length;assert.ok(h.enqueue(p,{type:"item",item:drum,index,label:a.action}));
   for(let i=0;i<1800&&p.queue.list.length;i++)h.step(50);
   assert.equal(p.queue.list.length,0);
   assert.ok(h.book.events.slice(before).some(e=>e.text.includes(index?"bateride solo çaldı":"bateride ritim çalıştı")));
  }
  assert.equal(h.snapshot().world.instances.find(i=>i.uid==="drums").rot,rot);
 }
});
