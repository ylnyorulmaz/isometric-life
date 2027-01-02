import type { Cell, Rect } from "./catalog.ts";
import { shared, spots, pairSpotsCompatible, type SpotTarget } from "./activities.ts";
import { gridFor, type PathContext } from "./navigation.ts";
import { canCross } from "./structure.ts";

export type AccessMarker = {cell:Cell;open:boolean};
export type AccessResult = {markers:AccessMarker[];usable:boolean;pairReady:boolean;message:string;reachableResidents:number};
const key=(cell:Cell)=>cell.join(",");
/** Check separate connected components. A guest cannot borrow the host's
 * reachable cells across a locked room. Ignore transient occupants. */
export function buildAccess(item:SpotTarget, obstacles:Rect[], residents:Cell[],ctx:PathContext):AccessResult {
  const interactions=item.data.interactions;
  if(!interactions.length)return {markers:[],usable:true,pairReady:true,message:"Dekor · yaklaşma alanı gerekmez.",reachableResidents:residents.length};
  const pair=interactions.some(a=>shared(a.activity)), solo=interactions.some(a=>!shared(a.activity));
  const from=residents[0]??[item.x,item.z] as Cell;
  const grid=gridFor(ctx.lotW,ctx.lotD,obstacles);
  if(!item.data.wall)for(let x=item.x;x<item.x+item.w;x++)for(let z=item.z;z<item.z+item.d;z++)
    if(grid.isInside(x,z))grid.setWalkableAt(x,z,false);
  const components=new Map<string,Set<string>>();
  function component(start:Cell){
    if(!grid.isWalkableAt(...start))return new Set<string>();
    const cached=components.get(key(start));if(cached)return cached;
    const reached=new Set([key(start)]),queue=[start];
    for(let i=0;i<queue.length;i++){
      const c=queue[i];components.set(key(c),reached);
      for(const next of [[c[0]+1,c[1]],[c[0]-1,c[1]],[c[0],c[1]+1],[c[0],c[1]-1]] as Cell[]){
        if(!grid.isWalkableAt(...next)||reached.has(key(next))||!canCross(c,next,ctx.lotW,ctx.lotD,ctx.structure))continue;
        reached.add(key(next));queue.push(next);
      }
    }
    return reached;
  }
  const available=residents.map(component);
  const reachable=(cell:Cell,i:number)=>grid.isWalkableAt(...cell)&&(!residents.length||available[i].has(key(cell)));
  const left=spots(item,from,ctx),right=pair?spots(item,from,ctx,true):[];
  const hosts=Array.from({length:Math.max(1,residents.length)},(_,i)=>left.filter(c=>reachable(c,i)));
  const guests=hosts.map((_,i)=>right.filter(c=>reachable(c,i)));
  const leftKeys=new Set(hosts.flat().map(key)),rightKeys=new Set(guests.flat().map(key));
  const all=new Map<string,Cell>();
  for(const cell of [...spots(item,from,ctx,false,true),...(pair?spots(item,from,ctx,true,true):[])])all.set(key(cell),cell);
  const markers=[...all.values()].map(cell=>({cell,open:leftKeys.has(key(cell))||rightKeys.has(key(cell))}));
  const pairReady=!pair||hosts.some((cells,i)=>guests.some((other,j)=>
    (hosts.length===1||i!==j)&&cells.some(a=>other.some(b=>pairSpotsCompatible(item,a,b)))));
  const reachableResidents=residents.length?hosts.filter(c=>c.length).length:0;
  const usable=solo?hosts.some(c=>c.length>0):pairReady;
  const message=!usable?"Erişim kapalı · okların gösterdiği boş bir geçiş bırak."
    :pair&&!pairReady?"Tek kişilik kullanım açık · iki kişi için ayrı geçişler gerekli."
    :reachableResidents<residents.length?"Bazı sakinler ulaşamıyor · kapı ve geçişleri kontrol et."
    :pair?"Erişim açık · iki kişilik kullanım için ayrı yeşil oklar.":"Erişim açık · en az bir yeşil oku boş bırak.";
  return {markers,usable,pairReady,message,reachableResidents};
}
