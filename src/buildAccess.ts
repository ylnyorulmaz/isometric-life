import type { Cell, Rect } from "./catalog.ts";
import { shared, spots, pairSpotsCompatible, type SpotTarget } from "./activities.ts";
import { gridFor, type PathContext } from "./navigation.ts";
import { canCross } from "./structure.ts";

export type AccessMarker = {cell:Cell;open:boolean};
export type AccessResult = {markers:AccessMarker[];usable:boolean;pairReady:boolean;message:string};
const key=(cell:Cell)=>cell.join(",");
/** Use the same role-specific spots as actual actions, including closed sides
 * for red hints. Connectivity uses static geometry, not transient occupants. */
export function buildAccess(item:SpotTarget, obstacles:Rect[], residents:Cell[],ctx:PathContext):AccessResult {
  const interactions=item.data.interactions;
  if(!interactions.length)return {markers:[],usable:true,pairReady:true,message:"Dekor · yaklaşma alanı gerekmez."};
  const pair=interactions.some(a=>shared(a.activity)), solo=interactions.some(a=>!shared(a.activity));
  const from=residents[0]??[item.x,item.z] as Cell;
  const grid=gridFor(ctx.lotW,ctx.lotD,obstacles);
  // The proposed footprint is occupied; wall decorations do not occupy a tile.
  if(!item.data.wall)for(let x=item.x;x<item.x+item.w;x++)for(let z=item.z;z<item.z+item.d;z++)
    if(grid.isInside(x,z))grid.setWalkableAt(x,z,false);
  const reachable=new Set<string>(), queue:Cell[]=[];
  for(const cell of residents)if(grid.isWalkableAt(...cell)&&!reachable.has(key(cell))){reachable.add(key(cell));queue.push(cell);}
  for(let i=0;i<queue.length;i++){
    const c=queue[i];
    for(const next of [[c[0]+1,c[1]],[c[0]-1,c[1]],[c[0],c[1]+1],[c[0],c[1]-1]] as Cell[]){
      if(!grid.isWalkableAt(...next)||reachable.has(key(next))||!canCross(c,next,ctx.lotW,ctx.lotD,ctx.structure))continue;
      reachable.add(key(next));queue.push(next);
    }
  }
  const open=(cell:Cell)=>grid.isWalkableAt(...cell)&&(!residents.length||reachable.has(key(cell)));
  const left=spots(item,from,ctx).filter(open);
  const right=pair?spots(item,from,ctx,true).filter(open):[];
  const leftKeys=new Set(left.map(key)),rightKeys=new Set(right.map(key));
  const all=new Map<string,Cell>();
  for(const cell of [...spots(item,from,ctx,false,true),...(pair?spots(item,from,ctx,true,true):[])])all.set(key(cell),cell);
  const markers=[...all.values()].map(cell=>({cell,open:leftKeys.has(key(cell))||rightKeys.has(key(cell))}));
  const pairReady=!pair||left.some(a=>right.some(b=>pairSpotsCompatible(item,a,b)));
  const usable=solo?left.length>0:pairReady;
  const message=!usable?"Erişim kapalı · okların gösterdiği boş bir geçiş bırak."
    :pair&&!pairReady?"Tek kişi erişebilir · iki kişilik eylem için ikinci geçişi aç."
    :pair?"Erişim açık · iki kişilik kullanım için ayrı yeşil oklar.":"Erişim açık · en az bir yeşil oku boş bırak.";
  return {markers,usable,pairReady,message};
}
