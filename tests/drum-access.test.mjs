import test from "node:test";
import assert from "node:assert/strict";
import {household,catalog} from "./support/household.mjs";
import {approachCells,gridFor,pathTo} from "../src/navigation.ts";
import {edgeKey,perimeterEdges} from "../src/edges.ts";
import {keys} from "../src/needs.ts";

const when=Date.UTC(2027,0,2,8);
const def=catalog.find(d=>d.id==="drumkit");
function fixture(rot=0, seal=false){
 const lotW=20,lotD=20;
 const rect=rot?{x:17,z:4,w:3,d:3}:{x:4,z:17,w:3,d:3};
 const start=rot?[19,7]:[7,19];
 const behind=rot?"v":"h";
 const walls=[...perimeterEdges(lotW,lotD)];
 for(let i=0;i<20;i++)walls.push(rot?edgeKey(behind,16,i):edgeKey(behind,i,16));
 if(seal){
   for(let i=0;i<3;i++){
     if(rot){walls.push(edgeKey("h",17+i,3),edgeKey("h",17+i,6));}
     else{walls.push(edgeKey("v",3,17+i),edgeKey("v",6,17+i));}
   }
 }
 const instances=[{uid:"drums",defId:"drumkit",x:rect.x,z:rect.z,rot}];
 const world={key:"world",parcelId:"starter",lotW,lotD,garden:{x:1,z:1,w:15,d:15},clock:480,savedAt:when,calendarStart:"2027-01-02",companionSeeded:true,pets:[],instances,wallet:{balance:1000,sandbox:false},walls,openings:[],fence:true};
 const people=[{name:"Sakin",createdAt:1,agency:"manual",cell:start,needs:Object.fromEntries(keys.map(k=>[k,55]))}];
 return {world,people,rect,rot,start,ctx:{lotW,lotD,structure:{edges:new Set(walls),openings:[]}}};
}
test("side of stool remains reachable when drums sit against the lot fence, in either rotation",()=>{
 for(const rot of [0,1]){
   const {rect,start,ctx}=fixture(rot);
   const grid=gridFor(20,20,[rect]);
   const candidates=approachCells({...rect,rot,data:def},start,ctx);
   assert.ok(candidates.some(c=>pathTo(grid,start,c,ctx).length),"stool must be accessible from side");
   assert.ok(candidates.every(([x,z])=>x>=0&&x<20&&z>=0&&z<20));
 }
});
test("both drum actions actually complete on narrow garden strip, not just leave queue",async()=>{
 for(const rot of [0,1]){
  const f=fixture(rot),h=await household(42,f.world,f.people,undefined,undefined,when);h.setSpeed(10);h.pause(false);
  const p=h.people[0],item=h.items.find(i=>i.data.id==="drumkit");
  for(const [index,a] of item.data.interactions.entries()){
   const before=h.book.events.length;
   assert.ok(h.enqueue(p,{type:"item",item,index,label:a.action}));
   for(let i=0;i<1800&&p.queue.list.length;i++)h.step(50);
   assert.equal(p.queue.list.length,0);
   const text=index?"bateride solo çaldı":"bateride ritim çalıştı";
   assert.ok(h.book.events.slice(before).some(e=>e.text.includes(text)),a.action+" was skipped");
   assert.ok(!p.pending&&!h.owner.has(item));
  }
 }
});
test("a fully walled stool cannot be reached through a wall or fence",()=>{
 for(const rot of [0,1]){
   const {rect,start,ctx}=fixture(rot,true);
   assert.deepEqual(approachCells({...rect,rot,data:def},start,ctx),[]);
 }
});
