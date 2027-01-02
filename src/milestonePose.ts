import type {character} from "./actor.ts";
import type {Activity} from "./catalog.ts";
import type {Item} from "./items.ts";
import {HIP} from "./anatomy.ts";
type Rig=ReturnType<typeof character>;

export const milestoneNotes:Partial<Record<Activity,string>>={
  "train-run":"minyatür treni çalıştırdı",
  "train-switch":"treni yan hatta yönlendirdi",
  "drum-practice":"bateride ritim çalıştı",
  "drum-solo":"bateride solo çaldı",
  "bath-soak":"ılık küvette dinlendi",
  "bath-bubbles":"köpük banyosu yaptı",
  "bird-feed":"bahçe yemliğine yem doldurdu",
  "bird-watch":"kuş yemliğini gözlemledi",
  "wood-carve":"ahşap oydu",
  "wood-sand":"ahşabı zımparaladı",
  "wood-sculpt":"küçük bir ahşap kuş biçimlendirdi",
  "ice-make":"dondurma hazırlayıp tadına baktı",
  "ice-eat":"dondurma yedi",
};
export const milestoneSharedNotes:Partial<Record<Activity,string>>={
  "train-watch":"minyatür trenin turunu birlikte izledi",
  "ice-share":"birlikte dondurma yedi",
};
function place(r:Rig,item:Item,x:number,y:number,z:number,yaw:number,f:number){
  const turn=item.rot*Math.PI/2,c=Math.cos(turn),s=Math.sin(turn);
  const dx=item.x+item.w/2+x*c+z*s-r.actor.position.x;
  const dz=item.z+item.d/2-x*s+z*c-r.actor.position.z;
  r.actor.rotation.y=turn+yaw;
  const ca=Math.cos(r.actor.rotation.y),sa=Math.sin(r.actor.rotation.y);
  r.body.position.set((dx*ca-dz*sa)*f,(y-HIP*r.height)*f,(dx*sa+dz*ca)*f);
}
export function milestonePose(r:Rig,item:Item,kind:Activity,t:number,duration:number,f:number,partner?:Rig){
  const {actor,body,head,spine,arms,elbows,legs,knees}=r;
  const wave=Math.sin(t*5),turn=item.rot*Math.PI/2;
  if(kind==="train-run"||kind==="train-switch"||kind==="train-watch"){
    head.rotation.x=.29*f;head.rotation.y=.35*Math.sin(t*1.9)*f;
    spine.rotation.x=.15*f;
    if(kind!=="train-watch"||!partner){
      arms[1].rotation.x=(-.85-.29*Math.sin(t*2.2))*f;
      elbows[1].rotation.x=-.65*f;
      arms[0].rotation.x=-.25*f;elbows[0].rotation.x=-.47*f;
    }else{arms[0].rotation.x=-.31*f;elbows[0].rotation.x=-.56*f;}
    return true;
  }
  if(kind==="drum-practice"||kind==="drum-solo"){
    place(r,item,0,.71,1.02,Math.PI,f);
    const pulse=t/duration*(kind==="drum-solo"?52:32)*Math.PI;
    spine.rotation.x=.15*f;head.rotation.x=(.12+.09*Math.sin(pulse*.5))*f;
    for(let i=0;i<2;i++){
      const hit=Math.sin(pulse+i*Math.PI);
      legs[i].rotation.x=-1.5*f;knees[i].rotation.x=(1.4+.12*Math.max(0,hit))*f;
      arms[i].rotation.x=(-.82+.28*hit)*f;arms[i].rotation.z=(i?1:-1)*.23*f;
      elbows[i].rotation.x=(-.82+.48*hit)*f;
    }
    return true;
  }
  if(kind==="bath-soak"||kind==="bath-bubbles"){
    // Change only the visual outfit; the saved look and path anchor stay
    // untouched. At both ends the ordinary outfit is restored.
    r.setBathwear(f > .65);
    place(r,item,-.47,.71,0,Math.PI/2,f);
    spine.rotation.x=(-.42+.03*wave)*f;head.rotation.x=.18*f;
    for(let i=0;i<2;i++){
      legs[i].rotation.x=-1.47*f;knees[i].rotation.x=.88*f;
      arms[i].rotation.z=(i?1:-1)*.36*f;
      arms[i].rotation.x=(-.61+(kind==="bath-bubbles"?.17*wave:0))*f;
      elbows[i].rotation.x=-.77*f;
    }
    r.expression[1]=.26*f;return true;
  }
  if(kind==="bird-feed"||kind==="bird-watch"){
    actor.rotation.y=turn+Math.PI;head.rotation.x=-.11*f;
    head.rotation.y=(kind==="bird-watch"?.32*Math.sin(t*1.7):0)*f;
    if(kind==="bird-feed"){
      body.position.z=.30*f;spine.rotation.x=.10*f;
      arms[0].rotation.x=-1.15*f;elbows[0].rotation.x=-.65*f;
      arms[1].rotation.x=(-1.43+.22*wave)*f;elbows[1].rotation.x=-.83*f;
    }else{arms[0].rotation.x=-.33*f;elbows[0].rotation.x=-.82*f;}
    return true;
  }
  if(kind==="wood-carve"||kind==="wood-sand"||kind==="wood-sculpt"){
    actor.rotation.y=turn+Math.PI;body.position.z=.35*f;
    spine.rotation.x=.30*f;head.rotation.x=.27*f;
    arms[0].rotation.x=-.99*f;elbows[0].rotation.x=-.72*f;
    arms[1].rotation.x=(-1.04+.24*Math.sin(t*(kind==="wood-sand"?11:7)))*f;
    elbows[1].rotation.x=(-.78+.20*wave)*f;arms[1].rotation.y=.27*wave*f;
    return true;
  }
  if(kind==="ice-make"||kind==="ice-eat"||kind==="ice-share"){
    const making=kind==="ice-make"&&t/duration<.70;
    if(making){body.position.z=.31*f;arms[1].rotation.x=-1.13*f;elbows[1].rotation.x=(-.72+.26*wave)*f;head.rotation.x=.28*f;}
    else{
      const bite=Math.pow(Math.max(0,Math.sin(t/duration*23+(partner?2:0))),2);
      head.rotation.x=.22*bite*f;arms[1].rotation.x=(-.81-.68*bite)*f;
      elbows[1].rotation.x=(-.90-.29*bite)*f;arms[0].rotation.x=-.26*f;
    }
    return true;
  }
  return false;
}
