import * as T from "three";
import { box as b, ball, group, shape, oak, cream, dark } from "./shapes.ts";
import { detail } from "./activityModels.ts";
import { dogBall } from "./dogToyModel.ts";
import type { Parts } from "./models.ts";
const walnut=0x76503b,wood=0xaf8054,brass=0xd3a561,teal=0x397c76,
  sage=0x91ac94,slate=0x3e5058,linen=0xe2ceb1,coral=0xb96e55,black=0x343638;
const drum=new T.CylinderGeometry(1,1,1,24),rimGeo=new T.TorusGeometry(1,.045,6,24);
const triangle=new T.CylinderGeometry(1,1,1,3);
const active=(t:number)=>t>0&&t<1;
const flashMaterial=new T.MeshStandardMaterial({color:0xfff5ce,emissive:0xffecd1,emissiveIntensity:.9});
const disc=(g:T.Object3D,c:number,x:number,y:number,z:number,r:number,h:number)=>shape(g,drum,c,x,y,z,r,h,r);
function rim(g:T.Object3D,c:number,x:number,y:number,z:number,r:number){
  const m=shape(g,rimGeo,c,x,y,z,r,r,r);m.rotation.x=Math.PI/2;return m;
}
function pole(g:T.Object3D,c:number,a:[number,number,number],e:[number,number,number],r:number){
  const v=new T.Vector3(e[0]-a[0],e[1]-a[1],e[2]-a[2]);
  const m=shape(g,drum,c,(a[0]+e[0])/2,(a[1]+e[1])/2,(a[2]+e[2])/2,r,v.length(),r);
  m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),v.normalize());
}
function stool(g:T.Object3D,x:number,z:number){
  for(const a of [-.25,.25])for(const c of [-.25,.25])
    pole(g,walnut,[x+a,.03,z+c],[x+a*.82,.69,z+c*.82],.045);
  b(g,wood,x,.64,z,.66,.12,.61);
  b(g,linen,x,.73,z,.64,.13,.6);
  for(const a of [-.18,0,.18])b(g,0xc5ac8e,x+a,.799,z,.012,.008,.52);
}

export function tripodcamera(g:T.Group):Parts{
  detail(g,"photo-tripod",(s)=>{
    for(const angle of [0,Math.PI*2/3,Math.PI*4/3]){
      const x=Math.cos(angle)*.73,z=Math.sin(angle)*.73;
      pole(s,slate,[x,.06,z],[x*.19,1.61,z*.19],.052);
      pole(s,brass,[x*.7,.53,z*.7],[x*.48,.86,z*.48],.064);
      ball(s,black,x,.052,z,.11,.055,.1);
      pole(s,black,[x*.58,.74,z*.58],[0,.96,0],.028);
    }
    disc(s,walnut,0,1.54,0,.20,.15);
    disc(s,brass,0,1.65,0,.123,.16);
    b(s,slate,0,1.75,0,.42,.13,.29);
    pole(s,black,[.14,1.68,.03],[.55,1.49,.55],.04);
    ball(s,walnut,.55,1.49,.55,.075,.075,.075);
  });
  const camera=group(g,0,1.89,0);
  detail(camera,"photo-camera-body",(s)=>{
    b(s,black,0,0,0,.6,.36,.31);
    b(s,slate,0,.176,0,.62,.068,.31);
    b(s,walnut,.19,0,.11,.20,.32,.18);
    b(s,0x787f7d,0,.016,.164,.32,.22,.027);
    b(s,0x648f88,0,.016,.183,.25,.15,.008);
    for(const y of [-.055,0,.055])b(s,0x86a6a0,0,.017+y,.19,.21,.008,.006);
    disc(s,brass,-.19,.22,0,.074,.045);
    disc(s,black,.22,.225,0,.063,.05);
    b(s,slate,-.02,.25,-.025,.21,.15,.23);
    b(s,cream,-.02,.258,-.154,.17,.072,.012);
    for(const [z,r,depth,c] of [[-.20,.22,.12,slate],[-.30,.18,.15,black],[-.39,.19,.056,brass],[-.43,.145,.035,0x375e6b]] as const){
      disc(s,c,0,-.005,z,r,depth).rotation.x=Math.PI/2;
    }
    ball(s,0x7da6a2,-.046,.045,-.456,.037,.025,.01);
    for(let i=0;i<7;i++) b(s,0x696e6d,-.13+i*.043,-.14,-.32,.012,.03,.07);
  });
  const flash=b(camera,0xfff4d4,-.02,.26,-.167,.16,.074,.015);
  // A tiny flash surface rather than a scene light; no postprocessing spike.
  flash.material=flashMaterial;
  flash.visible=false;
  return {play(t,kind){
    camera.rotation.set(active(t)?-.09*Math.sin(t*Math.PI*4):0,active(t)?.20*Math.sin(t*Math.PI*2):0,0);
    flash.visible=active(t)&&kind!=="photo-frame"&&Math.abs(t-.73)<.035;
  }};
}

export function tavla(g:T.Group):Parts{
  detail(g,"tavla-table",(s)=>{
    for(const x of [-.83,.83])for(const z of [-.55,.55]){
      pole(s,walnut,[x,.04,z],[x*.86,1.12,z*.85],.073);
      b(s,brass,x,.10,z,.17,.06,.17);
    }
    b(s,walnut,0,1.13,0,1.93,.16,1.46);
    b(s,wood,0,1.24,0,2.05,.09,1.55);
    for(const z of [-1.05,1.05])stool(s,0,z);
    b(s,0x6e4936,0,1.32,0,1.76,.12,1.29);
    for(const side of [-1,1]){
      b(s,linen,side*.42,1.393,0,.78,.025,1.12);
      for(let i=0;i<6;i++)for(const z of [-1,1]){
        const tip=shape(s,triangle,(i+Number(z>0)+Number(side>0))%2?teal:coral,side*(.11+i*.129),1.413,z*.345,.074,.012,.288);
        tip.rotation.y=z>0?Math.PI:0;
      }
    }
    b(s,walnut,0,1.45,0,.076,.09,1.19);
    for(const z of [-.63,.63])b(s,wood,0,1.45,z,1.74,.12,.073);
    for(const x of [-.85,.85])b(s,wood,x,1.45,0,.073,.12,1.24);
    for(const x of [-.42,.42])b(s,brass,x,1.45,-.64,.16,.071,.035);
  });
  const tokens:T.Group[]=[];
  const bases:[number,number,number][]=[];
  for(const side of [-1,1]){
    const color=side<0?cream:0x4c3736;
    // Four opposing stacks, 15 checkers per side; compact miniature board.
    for(const [x,z,count] of [[.76,.49,2],[-.76,.49,5],[-.38,-.49,3],[.38,-.49,5]] as const){
      for(let i=0;i<count;i++){
        const base:[number,number,number]=[x,1.455,side*(z-Math.sign(z)*i*.105)];
        bases.push(base);
        const token=group(g,...base);
        disc(token,color,0,0,0,.049,.042);
        rim(token,side<0?0xc3a47b:0x8c6850,0,.023,0,.032);
        tokens.push(token);
      }
    }
  }
  const dice=[group(g,-.13,1.47,0),group(g,.13,1.47,0)];
  for(const d of dice){
    b(d,cream,0,0,0,.12,.12,.12);
    for(const x of [-.034,.034])for(const z of [-.034,.034])ball(d,black,x,.062,z,.012,.004,.012);
    ball(d,black,0,.062,0,.012,.004,.012);
    for(const y of [-.032,.032])ball(d,black,.062,y,0,.004,.012,.012);
  }
  return {play(t,kind){
    const run=active(t), turn=Math.floor(t*8),f=(t*8)%1;
    for(let i=0;i<tokens.length;i++){
      const [x,y,z]=bases[i],moving=run&&i===(turn*7)%30;
      tokens[i].position.set(x+(moving?.17*Math.sin(Math.PI*f):0),y+(moving?.17*Math.sin(Math.PI*f):0),z+(moving?.21*Math.sin(Math.PI*f):0));
    }
    for(let i=0;i<2;i++){
      const d=dice[i], roll=run&&f<.45;
      d.position.set(i?.13:-.13,1.47+(roll?.20*Math.sin(Math.PI*f/.45):0),roll?.12*Math.sin(f*15+i):0);
      d.rotation.set(roll?f*9:0,roll?f*7:0,roll?f*11:0);
    }
  }};
}

export function potterywheel(g:T.Group):Parts{
  detail(g,"pottery-station",(s)=>{
    // Low pedal wheel, canvas apron stool, clay-tools ledge.
    for(const x of [-.69,.69])for(const z of [-.56,.36])
      pole(s,slate,[x,.045,z],[x*.85,.95,z*.83],.065);
    b(s,teal,0,.51,-.14,1.39,.77,.93);
    b(s,0x537f74,0,.65,.345,1.33,.47,.045);
    for(let i=0;i<7;i++)b(s,0x365e57,-.48+i*.16,.63,.375,.07,.22,.013);
    b(s,wood,0,1.03,-.18,1.78,.12,1.18);
    b(s,linen,0,1.11,-.17,1.64,.038,1.07);
    for(const x of [-.64,.64]){
      b(s,walnut,x,1.15,-.70,.29,.07,.13);
      ball(s,brass,x,1.16,-.56,.073,.035,.043);
    }
    disc(s,slate,0,1.15,-.14,.52,.10);
    rim(s,brass,0,1.22,-.14,.49);
    disc(s,linen,-.65,1.19,-.32,.15,.13);
    rim(s,teal,-.65,1.25,-.32,.145);
    for(let j=0;j<3;j++){
      const m=b(s,walnut,.58,1.15,-.53+j*.17,.29,.035,.038);m.rotation.y=-.3+j*.14;
    }
    stool(s,0,.62);
    b(s,slate,.52,.09,.64,.22,.08,.27).rotation.x=-.25;
    pole(s,black,[.52,.1,.52],[.68,.50,.22],.023);
  });
  const wheel=group(g,0,1.245,-.14);
  detail(wheel,"pottery-disc",(s)=>{
    disc(s,0xb5aba0,0,0,0,.46,.05);
    for(const r of [.17,.28,.38])rim(s,0x8c8172,0,.028,0,r);
    b(s,coral,.37,.032,0,.065,.01,.056);
  });
  // A genuinely hollow lathed vessel. Profile ring/bevel are precomputed once.
  const cup=shape(wheel,potteryCup,coral,0,.035,0,1,1,1);
  const bowl=shape(wheel,potteryBowl,0xc18361,0,.035,0,1,1,1);
  const lump=ball(wheel,0xbb7e60,0,.15,0,.23,.135,.23);
  cup.visible=bowl.visible=false;
  return {play(t,kind){
    const run=active(t),f=run?Math.min(1,t*2):0;
    wheel.rotation.y=run?t*Math.PI*20:0;
    lump.visible=!run||t<.12;
    lump.scale.set(.23,.135,.23);
    cup.visible=run&&t>=.12&&kind==="pottery-cup";bowl.visible=run&&t>=.12&&kind==="pottery-bowl";
    cup.scale.set(.75+.25*f,.25+.75*f,.75+.25*f);
    bowl.scale.set(.55+.45*f,.3+.7*f,.55+.45*f);
    if(!run){cup.scale.setScalar(1);bowl.scale.setScalar(1);}
  }};
}
const potteryCup=new T.LatheGeometry([[0,0],[.17,0],[.19,.04],[.20,.23],[.23,.34],[.22,.36],[.185,.36],[.17,.23],[.15,.06],[0,.06]].map(([x,y])=>new T.Vector2(x,y)),24);
const potteryBowl=new T.LatheGeometry([[0,0],[.13,0],[.20,.04],[.30,.14],[.36,.25],[.35,.27],[.32,.27],[.26,.16],[.16,.05],[0,.05]].map(([x,y])=>new T.Vector2(x,y)),24);

export function dogtoybox(g:T.Group):Parts{
  detail(g,"dog-toy-box",(s)=>{
    b(s,walnut,0,.055,0,1.7,.10,1.06);
    b(s,linen,0,.13,0,1.6,.09,.94);
    for(const z of [-.52,.52])for(let j=0;j<6;j++){
      b(s,j%2?wood:0xc39a6c,0,.17+j*.071,z,1.72,.062,.065);
      for(let i=0;i<11;i++)b(s,walnut,-.77+i*.154,.17+j*.071,z+Math.sign(z)*.037,.018,.045,.009);
    }
    for(const x of [-.85,.85])for(let j=0;j<6;j++){
      b(s,j%2?wood:0xc39a6c,x,.17+j*.071,0,.065,.062,1.10);
      for(let i=0;i<7;i++)b(s,walnut,x+Math.sign(x)*.037,.17+j*.071,-.46+i*.153,.009,.045,.018);
    }
    for(const z of [-.53,.53])b(s,walnut,0,.61,z,1.79,.10,.11);
    for(const x of [-.88,.88])b(s,walnut,x,.61,0,.10,.10,1.12);
    b(s,teal,0,.43,.56,.47,.23,.024);
    for(const [x,y] of [[-.12,.48],[-.04,.53],[.05,.53],[.13,.48]])ball(s,cream,x,y,.58,.038,.038,.012);
    ball(s,cream,0,.40,.58,.08,.06,.012);
    // Chew bone and a rope ring in the basket.
    b(s,cream,-.39,.31,.05,.47,.11,.14).rotation.y=.36;
    for(const x of [-.59,-.19])for(const z of [-.06,.12])ball(s,cream,x,.32,z,.12,.11,.12);
    rim(s,teal,.43,.34,-.15,.20);
    for(let i=0;i<12;i++){const a=i*Math.PI/6;ball(s,0x90b5a5,.43+Math.cos(a)*.20,.36,-.15+Math.sin(a)*.20,.045,.045,.045);}
  });
  const toy=dogBall(g,.18);toy.position.set(.34,.43,.19);
  return {play(t){toy.position.set(.34,active(t)?.43+.36*Math.abs(Math.sin(t*Math.PI*3)):.43,.19);toy.rotation.set(0,0,active(t)?t*Math.PI*6:0);}};
}
function paddle(parent:T.Object3D,color:number){
  const g=group(parent);
  detail(g,"pong-paddle-"+color,(s)=>{
    ball(s,walnut,0,0,0,.16,.19,.027);
    ball(s,color,0,0,.019,.148,.178,.021);
    ball(s,black,0,0,-.021,.149,.178,.018);
    b(s,wood,0,-.23,0,.075,.17,.075);
    b(s,brass,0,-.29,0,.08,.025,.078);
  });
  return g;
}
export function pingpong(g:T.Group):Parts{
  detail(g,"pingpong-table",(s)=>{
    for(const x of [-.93,.93])for(const z of [-1.23,1.23]){
      pole(s,slate,[x,.09,z],[x*.94,1.06,z*.95],.065);
      ball(s,black,x,.095,z,.12,.095,.12);
    }
    for(const z of [-1.23,1.23])pole(s,brass,[-.93,.38,z],[.93,.38,z],.038);
    for(const x of [-.85,.85])pole(s,slate,[x,.39,-1.26],[x,.39,1.26],.034);
    b(s,walnut,0,1.07,0,2.56,.13,3.71);
    b(s,teal,0,1.18,0,2.56,.12,3.71);
    for(const x of [-1.22,1.22])b(s,cream,x,1.246,0,.032,.012,3.60);
    for(const z of [-1.79,1.79])b(s,cream,0,1.246,z,2.46,.012,.032);
    b(s,cream,0,1.246,0,.021,.012,3.57);
    for(const x of [-1.32,1.32]){
      b(s,slate,x,1.43,0,.06,.37,.06);ball(s,brass,x,1.63,0,.047,.043,.047);
    }
    b(s,linen,0,1.59,0,2.64,.042,.035);
    b(s,slate,0,1.29,0,2.61,.03,.028);
    for(let i=0;i<31;i++)b(s,0x7f988e,-1.27+i*.085,1.44,0,.014,.28,.014);
    for(let i=0;i<5;i++)b(s,0x7f988e,0,1.34+i*.058,0,2.60,.013,.013);
  });
  const rackets=[paddle(g,coral),paddle(g,0x629bb0)];
  const pong=ball(g,0xf1d99a,.73,1.30,1.23,.065,.065,.065);
  function home(){
    rackets[0].position.set(-.74,1.28,1.3);rackets[0].rotation.set(Math.PI/2,0,-.36);
    rackets[1].position.set(.73,1.28,-1.3);rackets[1].rotation.set(Math.PI/2,0,.43);
    for(const racket of rackets){if(racket.parent!==g)g.add(racket);racket.scale.setScalar(1);}
    pong.position.set(.73,1.30,1.23);
  }
  home();
  return {play(t,kind,body,guest){
    if(!active(t)){home();return;}
    const cycle=t*12,pass=Math.floor(cycle),f=cycle%1;
    pong.position.set(.36*Math.sin(cycle*1.6),1.32+.52*Math.sin(Math.PI*f), (pass%2?1:-1)*(1.72-3.44*f));
    const hold=(r:T.Group,body:T.Object3D,other:boolean)=>{
      if(r.parent!==body)body.add(r);
      r.position.set(.39,1.04+.11*Math.sin(cycle*Math.PI+Number(other)*Math.PI),.72);
      r.rotation.set(-.38,0,-.52+.35*Math.sin(cycle*Math.PI+Number(other)*Math.PI));
      r.scale.setScalar(.86);
    };
    if(body)hold(rackets[0],body,false);
    if(guest)hold(rackets[1],guest,true);
  }};
}
