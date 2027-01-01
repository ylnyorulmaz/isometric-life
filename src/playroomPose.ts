import type { character } from "./actor.ts";
import type { Item } from "./items.ts";
import type { Activity } from "./catalog.ts";
import { HIP } from "./anatomy.ts";
type Rig=ReturnType<typeof character>;
export const playroomNotes:Partial<Record<Activity,string>>={
  "photo-frame":"fotoğraf makinesinin kadrajını ayarladı",
  "photo-shot":"manzara fotoğrafını bir anı olarak günlüğe kaydetti",
  "tavla-setup":"tavla taşlarını hazırladı",
  "pottery-cup":"seramik çarkında bir kupa biçimlendirdi",
  "pottery-bowl":"seramik çarkında bir kase biçimlendirdi",
  "dog-tidy":"köpeğin oyuncaklarını düzenledi",
  "pong-serve":"masa tenisinde servis çalıştı",
};
export function playroomResult(kind:Activity,a:string,b:string,roll:number){
  if(kind==="photo-portrait")return a+", "+b+" için bir portre anısı kaydetti.";
  if(kind==="tavla-match")return (roll<.5?a:b)+" tavlayı kazandı · "+a+" ve "+b+".";
  if(kind==="pong-match")return (roll<.5?a:b)+" masa tenisini kazandı · "+a+" ve "+b+".";
}
export function playroomPose(r:Rig,item:Item,kind:Activity,t:number,duration:number,f:number,partner?:Rig){
  const {actor,body,head,spine,arms,elbows,legs,knees}=r;
  const beat=Math.sin(t*5);
  const dx=item.x+item.w/2-actor.position.x,dz=item.z+item.d/2-actor.position.z;
  if(kind==="photo-frame"||kind==="photo-shot"||kind==="photo-portrait"){
    const turn=item.rot*Math.PI/2;
    actor.rotation.y=turn+(partner?0:Math.PI);
    if(partner){
      // Person in front of the lens straightens up and strikes a pose.
      head.rotation.z=.09*Math.sin(t*1.7)*f;
      spine.rotation.z=.08*beat*f;
      arms[0].rotation.z=-.36*f;
      arms[1].rotation.x=-.43*f;elbows[1].rotation.x=-.75*f;
      r.expression[1]=.32*f;
    }else{
      // Align the visual body with the viewfinder, preserving the free tile.
      const c=Math.cos(actor.rotation.y),s=Math.sin(actor.rotation.y);
      body.position.set((dx*c-dz*s)*f,0,Math.max(0,Math.hypot(dx,dz)-.81)*f);
      spine.rotation.x=.15*f;head.rotation.x=.13*f;
      arms[0].rotation.x=-1.15*f;elbows[0].rotation.x=-.54*f;
      arms[1].rotation.x=(-1.17-.14*Math.sin(t*4))*f;elbows[1].rotation.x=-.58*f;
    }
    return true;
  }
  if(kind==="pottery-cup"||kind==="pottery-bowl"){
    actor.rotation.y=item.rot*Math.PI/2+Math.PI;
    const c=Math.cos(actor.rotation.y),s=Math.sin(actor.rotation.y);
    body.position.set((dx*c-dz*s)*f,(.76-HIP*r.height)*f,Math.max(0,Math.hypot(dx,dz)-.65)*f);
    for(const leg of legs)leg.rotation.x=-1.5*f;
    for(const knee of knees)knee.rotation.x=1.52*f;
    spine.rotation.x=(.29+.06*beat)*f;head.rotation.x=.36*f;
    for(let i=0;i<2;i++){
      arms[i].rotation.x=(-.88+.07*Math.sin(t*5+i))*f;
      arms[i].rotation.z=(i?1:-1)*.19*f;
      elbows[i].rotation.x=(-.83+.14*Math.sin(t*3+i))*f;
    }
    return true;
  }
  if(kind==="tavla-setup"||kind==="tavla-match"){
    const phase=(t/duration*8)%1,reach=Math.sin(Math.PI*phase)*(partner?.7:1);
    body.position.z=Math.max(0,Math.hypot(dx,dz)-1.05)*f;
    body.position.y=(.77-HIP*r.height)*f;
    for(const leg of legs)leg.rotation.x=-1.5*f;
    for(const knee of knees)knee.rotation.x=1.52*f;
    spine.rotation.x=(.13+.21*reach)*f;head.rotation.x=.31*f;
    arms[0].rotation.x=-.63*f;elbows[0].rotation.x=-.9*f;
    arms[1].rotation.x=(-.71-.73*reach)*f;
    elbows[1].rotation.x=(-.77+.32*reach)*f;
    arms[1].rotation.y=.14*Math.sin(t*2)*f;
    return true;
  }
  if(kind==="pong-serve"||kind==="pong-match"){
    const pulse=Math.sin(t/duration*12*Math.PI+(partner?Math.PI:0));
    body.position.set(.14*pulse*f,-.12*f,.43*f);
    spine.rotation.x=.19*f;spine.rotation.y=.37*pulse*f;
    head.rotation.y=-.18*pulse*f;
    for(const leg of legs)leg.rotation.x=-.29*f;
    for(const knee of knees)knee.rotation.x=.48*f;
    arms[0].rotation.x=-.51*f;elbows[0].rotation.x=-.75*f;
    arms[1].rotation.x=(-.95-.27*pulse)*f;
    arms[1].rotation.z=(.58+.31*pulse)*f;
    elbows[1].rotation.x=(-.65+.23*pulse)*f;
    return true;
  }
  if(kind==="dog-tidy"){
    body.position.set(0,-.38*f,.25*f);
    spine.rotation.x=.46*f;head.rotation.x=.38*f;
    for(let i=0;i<2;i++){legs[i].rotation.x=-.88*f;knees[i].rotation.x=.89*f;arms[i].rotation.x=(-.83+.21*Math.sin(t*6+i))*f;elbows[i].rotation.x=-.78*f}
    return true;
  }
  return false;
}
