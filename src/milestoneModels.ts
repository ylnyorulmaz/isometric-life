import * as T from "three";
import {box as b, ball, group, shape, cream, dark} from "./shapes.ts";
import {detail} from "./activityModels.ts";
import type {Parts} from "./models.ts";

const wood=0xa7784d, walnut=0x664a37, brass=0xc99e53, silver=0xb8bec0,
  teal=0x367d78, olive=0x718b58, red=0xb34b43, black=0x2c393c, linen=0xe0ceaf;
const cylinder=new T.CylinderGeometry(1,1,1,20);
const torus=new T.TorusGeometry(1,.045,6,36);
const cone=new T.ConeGeometry(1,1,12);
const disc=(g:T.Object3D,c:number,x:number,y:number,z:number,r:number,h:number)=>shape(g,cylinder,c,x,y,z,r,h,r);
const ring=(g:T.Object3D,c:number,x:number,y:number,z:number,r:number)=>{const m=shape(g,torus,c,x,y,z,r,r,r);m.rotation.x=Math.PI/2;return m};
const active=(t:number)=>t>0&&t<1;
function rod(g:T.Object3D,c:number,a:[number,number,number],e:[number,number,number],radius:number){
  const v=new T.Vector3(e[0]-a[0],e[1]-a[1],e[2]-a[2]);
  const m=shape(g,cylinder,c,(a[0]+e[0])/2,(a[1]+e[1])/2,(a[2]+e[2])/2,radius,v.length(),radius);
  m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),v.normalize());
}
function bench(g:T.Object3D,w:number,d:number,y=1.08){
  for(const x of [-w/2+.16,w/2-.16])for(const z of [-d/2+.16,d/2-.16]){
    b(g,walnut,x,y*.46,z,.13,y*.92,.13); b(g,black,x,.04,z,.17,.08,.17);
  }
  for(const z of [-d/2+.16,d/2-.16])b(g,walnut,0,.26,z,w-.26,.13,.10);
  b(g,wood,0,y,0,w,.13,d);
  for(let i=1;i<5;i++)b(g,walnut,-w/2+w*i/5,y+.066,0,.012,.005,d-.07);
}
const tau=Math.PI*2;
// A curved passing siding connects to the main track at both ends.
function trainRadius(a:number,siding:boolean){return siding?.34*Math.pow(Math.max(0,Math.sin(a)),2):0}
function track(a:number,siding:boolean,offset=0){
  const r=trainRadius(a,siding);
  return [(1.49-r+offset)*Math.cos(a),(.93-r*.68+offset)*Math.sin(a)] as const;
}
export function modeltrain(g:T.Group):Parts{
  detail(g,"milestone-train-table",s=>{
    bench(s,3.83,2.78,.87);b(s,olive,0,.97,0,3.73,.09,2.68);
    b(s,walnut,0,1.05,-1.3,3.78,.12,.07);b(s,walnut,0,1.05,1.3,3.78,.12,.07);
    for(const x of [-1.87,1.87])b(s,walnut,x,1.05,0,.07,.12,2.64);
    for(const siding of [false,true])for(let i=0;i<72;i++){
      if(siding&&i>=36)continue;
      const a=i*tau/72, next=(i+1)*tau/72;
      for(const off of [-.09,.09]){
        const [x,z]=track(a,siding,off),[ex,ez]=track(next,siding,off);
        rod(s,silver,[x,1.075,z],[ex,1.075,ez],.018);
      }
      const [x,z]=track(a,siding);
      b(s,walnut,x,1.033,z,.24,.035,.055).rotation.y=-a;
    }
    // Tunnel and rocky little hill on the far side of the loop.
    for(let i=0;i<5;i++){
      const x=-.47+i*.20;
      ball(s,0x60755a,x,1.76,-.90,.30,.23+.04*(i%3),.40);
    }
    for(const x of [-.52,.52]){
      b(s,0x9a9180,0,1.28,-.94+x*.51,.78,.39,.10);
    }
    b(s,0xa6a092,0,1.57,-.94,1.12,.12,.68);
    // Station building and canopy, platform on the outside.
    b(s,linen,.62,1.11,.65,.95,.13,.36);
    b(s,cream,.60,1.30,.43,.52,.36,.30);
    for(const x of [.38,.78])b(s,teal,x,1.31,.59,.115,.14,.02);
    for(const x of [-.12,.12]){const roof=b(s,red,.60+x,1.52,.43,.31,.06,.42);roof.rotation.z=x>0?-.45:.45;}
    for(const x of [.13,1.07])b(s,wood,x,1.28,.79,.04,.31,.04);
    b(s,red,.60,1.45,.79,1.03,.05,.28);
    for(const [x,z] of [[-.24,.03],[-.64,-.28],[.10,-.36]]){
      disc(s,walnut,x,1.17,z,.035,.27);shape(s,cone,0x426b50,x,1.43,z,.16,.44,.16);
    }
    b(s,teal,-1.40,1.05,1.08,.49,.10,.27);
    for(const x of [-1.52,-1.30])disc(s,brass,x,1.12,1.08,.063,.05);
  });
  const train=[group(g),group(g),group(g)];
  train.forEach((car,i)=>detail(car,"milestone-train-car-"+i,s=>{
    b(s,black,0,.084,0,.19,.06,.41);
    for(const x of [-.10,.10])for(const z of [-.14,.14]){
      disc(s,black,x,.063,z,.062,.039).rotation.z=Math.PI/2;
      disc(s,brass,x*1.12,.063,z,.024,.018).rotation.z=Math.PI/2;
    }
    if(!i){
      disc(s,red,0,.17,.045,.105,.28).rotation.x=Math.PI/2;
      b(s,teal,0,.20,-.112,.20,.23,.17);
      b(s,cream,0,.23,-.205,.13,.095,.012);
      b(s,black,0,.325,-.112,.24,.055,.20);
      disc(s,black,0,.29,.11,.045,.12);
      ball(s,0xffe4a0,0,.19,.202,.043,.043,.019);
      b(s,red,0,.09,.204,.24,.06,.025);
    } else {
      b(s,i===1?teal:wood,0,.18,0,.21,.16,.40);
      b(s,cream,0,.266,0,.23,.04,.43);
      for(const x of [-.11,.11])for(const z of [-.125,0,.125])b(s,0x45646b,x,.20,z,.014,.075,.083);
    }
  }));
  const lever=group(g,-1.40,1.12,1.08);
  rod(lever,black,[0,0,0],[0,.13,0],.017);ball(lever,red,0,.13,0,.035,.035,.035);
  function animate(t:number,kind?:string){
    const running=active(t), siding=running&&kind==="train-switch";
    lever.rotation.z=siding?-.55:0;
    for(let i=0;i<train.length;i++){
      const a=3.75+(running?t*tau*2.1:0)-i*.44;
      const [x,z]=track(a,siding),[nx,nz]=track(a+.006,siding);
      train[i].position.set(x,1.075,z);train[i].rotation.y=Math.atan2(nx-x,nz-z);
    }
  }
  animate(0);return {play:animate};
}

function shell(g:T.Object3D,x:number,y:number,z:number,r:number,h:number,color:number){
  const p=group(g,x,y,z);
  detail(p,"drum-shell-"+r+"-"+h+"-"+color,s=>{
    disc(s,color,0,0,0,r,h);
    for(const dy of [-h/2,h/2]){disc(s,cream,0,dy,0,r*1.01,.028);ring(s,silver,0,dy+.014,0,r*1.02)}
    for(let i=0;i<8;i++){
      const a=i*tau/8;rod(s,silver,[r*Math.cos(a),-h*.42,r*Math.sin(a)],[r*Math.cos(a),h*.42,r*Math.sin(a)],.018);
    }
  });return p;
}
export function drumkit(g:T.Group):Parts{
  detail(g,"milestone-drum-stands",s=>{
    // Rug and chrome tripod stands.
    disc(s,0x69847d,0,.017,0,1.40,.03);
    for(const [x,z,y] of [[-1.02,-.18,1.47],[1.04,-.39,1.66],[-.78,.55,1.10],[.78,-.74,1.06]] as const){
      rod(s,silver,[x,.10,z],[x,y,z],.035);
      for(let i=0;i<3;i++){const a=i*tau/3;rod(s,black,[x,.20,z],[x+Math.cos(a)*.29,.04,z+Math.sin(a)*.29],.028)}
    }
    disc(s,black,0,.63,1.02,.35,.12);rod(s,silver,[0,.07,1.02],[0,.6,1.02],.055);
    for(const x of [-.26,.26])rod(s,black,[0,.13,1.02],[x,.06,1.20],.035);
    b(s,black,0,.08,.20,.18,.075,.43);b(s,silver,0,.126,.20,.13,.03,.26);
  });
  const bass=shell(g,0,.52,-.53,.48,.60,red);bass.rotation.x=Math.PI/2;
  const snare=shell(g,-.58,.91,.43,.33,.22,teal);
  const left=shell(g,-.35,1.13,-.43,.30,.31,red);left.rotation.x=.19;
  const right=shell(g,.32,1.17,-.43,.33,.34,red);right.rotation.x=.19;
  shell(g,.79,.75,-.38,.38,.50,red);
  const cymbals=[[-1.02,1.48,-.18,.36],[1.04,1.66,-.39,.40],[-.78,1.12,.55,.26]].map(([x,y,z,r])=>{
    const p=group(g,x,y,z);
    detail(p,"milestone-cymbal-"+r,s=>{
      disc(s,brass,0,0,0,r,.035);disc(s,0xe1ba6c,0,.029,0,r*.68,.024);
      ball(s,brass,0,.05,0,r*.22,.07,r*.22);disc(s,silver,0,.12,0,.04,.055);
      for(const ratio of [.36,.62,.83])ring(s,0xbd904e,0,.019,0,r*ratio);
    });return p;
  });
  const sticks=[group(g),group(g)];
  sticks.forEach(p=>{rod(p,wood,[0,0,-.19],[0,0,.19],.021);ball(p,linen,0,0,.19,.027,.025,.039)});
  function home(){sticks.forEach((p,i)=>{if(p.parent!==g)g.add(p);p.position.set(-.58+i*.09,1.055,.43);p.rotation.set(0,0,0)});cymbals.forEach(p=>p.rotation.set(0,0,0));snare.scale.y=left.scale.y=right.scale.y=1;}
  home();return{play(t,kind,body){
    if(!active(t)){home();return;}
    const rhythm=t*(kind==="drum-solo"?52:32)*Math.PI;
    cymbals.forEach((p,i)=>p.rotation.z=.08*Math.sin(rhythm+i)*Math.pow(Math.max(0,Math.sin(rhythm*.25+i)),3));
    snare.scale.y=1-.04*Math.max(0,Math.sin(rhythm));left.scale.y=1-.03*Math.max(0,Math.cos(rhythm));right.scale.y=1-.03*Math.max(0,Math.sin(rhythm+1));
    if(body)sticks.forEach((p,i)=>{if(p.parent!==body)body.add(p);const hit=Math.sin(rhythm+i*Math.PI);p.position.set((i?1:-1)*.31,.98+.12*hit,.49);p.rotation.set(-.40+.77*hit,.14*(i?1:-1),0)});
  }};
}

// An open hollow ceramic shell, with an actual interior rather than a solid box.
const tubGeometry=new T.LatheGeometry([
  new T.Vector2(0,.06),new T.Vector2(.62,.06),new T.Vector2(.78,.16),
  new T.Vector2(.98,.68),new T.Vector2(1,.76),new T.Vector2(.96,.81),
  new T.Vector2(.84,.81),new T.Vector2(.83,.73),new T.Vector2(.67,.27),
  new T.Vector2(.53,.23),new T.Vector2(0,.23)],48);
export function bathtub(g:T.Group):Parts{
  detail(g,"milestone-bath",s=>{
    for(const x of [-.91,.91])for(const z of [-.47,.47]){
      ball(s,brass,x,.13,z,.14,.15,.13);
      rod(s,brass,[x,.11,z],[x*.86,.33,z*.80],.076);
      for(const a of [-.07,.07])ball(s,brass,x+a,.07,z+.08,.06,.045,.06);
    }
    shape(s,tubGeometry,cream,0,.19,0,1.43,1,.94);
    const band=shape(s,torus,teal,0,.94,0,1.34,.93,.057);band.rotation.x=Math.PI/2;band.scale.set(1.35,.89,.10);
    rod(s,brass,[1.10,.93,-.49],[1.10,1.44,-.49],.048);
    rod(s,brass,[1.10,1.44,-.49],[.79,1.44,-.39],.044);
    disc(s,brass,.79,1.39,-.39,.061,.10);
    for(const z of [-.65,-.28]){disc(s,brass,1.15,1.03,z,.074,.08);b(s,silver,1.15,1.09,z,.16,.04,.037)}
    b(s,0xd0af86,-1.12,1.02,.49,.36,.08,.41);
    for(let i=0;i<4;i++)b(s,linen,-1.12,1.055+i*.025,.49,.33,.025,.38);
    disc(s,0x829d9c,.90,.46,.1,.071,.025);
  });
  const water=ball(g,0x91d1d3,0,.54,0,1.10,.045,.69);water.visible=false;
  const foam=group(g);
  for(let i=0;i<28;i++){
    const a=i*2.39996,r=Math.sqrt((i+.5)/28);
    ball(foam,i%3?0xfff7e9:0xd7f1ed,.98*r*Math.cos(a),.04*(i%3),.59*r*Math.sin(a),.18+.04*(i%3),.085+.02*(i%2),.15+.025*(i%4));
  }
  foam.position.y=.79;foam.visible=false;
  const droplets=group(g,.79,1.32,-.39);
  for(let i=0;i<5;i++)ball(droplets,0x78c1d1,0,-i*.09,0,.023,.036,.023);
  droplets.visible=false;
  return {play(t,kind){
    const on=active(t);water.visible=on;foam.visible=on;droplets.visible=on&&t<.23;
    water.position.y=on?.73+.013*Math.sin(t*18):.54;
    foam.position.y=on?.79+.012*Math.sin(t*23):.79;
    foam.scale.set(1,kind==="bath-soak"&&on?.70:1,1);
    droplets.position.y=on&&t<.23?1.32-.06*((t*24)%1):1.32;
  }};
}

export function birdfeeder(g:T.Group):Parts{
  detail(g,"milestone-feeder",s=>{
    disc(s,0x777769,0,.07,0,.37,.14);disc(s,0x9b957d,0,.15,0,.24,.12);
    disc(s,walnut,0,.84,0,.085,1.37);
    for(const x of [-.43,.43])rod(s,wood,[0,.98,0],[x,1.50,0],.06);
    b(s,wood,0,1.53,.08,1.42,.12,1.32);
    b(s,teal,0,1.611,.08,1.32,.055,1.21);
    for(const x of [-.65,.65])b(s,walnut,x,1.67,.08,.075,.10,1.24);
    b(s,walnut,0,1.67,.72,1.32,.10,.075);
    for(const x of [-.52,.52])for(const z of [-.49,.22])b(s,wood,x,1.91,z,.074,.60,.074);
    for(const side of [-1,1]){
      b(s,red,side*.34,2.28,-.25,.79,.095,1.02).rotation.z=-side*.48;
      for(let i=0;i<5;i++)b(s,0x85463a,side*.34,2.331,-.65+i*.20,.79,.016,.019).rotation.z=-side*.48;
    }
    b(s,walnut,0,2.47,-.25,.10,.11,1.07);
    // Transparent-looking pale teal hopper with little seed window.
    b(s,teal,0,1.93,-.23,.43,.48,.35);
    b(s,0xcfa56c,0,1.93,-.041,.29,.35,.022);
    for(let i=0;i<12;i++)ball(s,i%2?linen:wood,-.10+(i%4)*.066,1.80+Math.floor(i/4)*.085,-.024,.023,.034,.012);
    b(s,cream,0,2.19,-.23,.48,.06,.42);
  });
  const seeds=group(g,0,1.652,.35);
  detail(seeds,"milestone-feeder-seeds",s=>{
    for(let i=0;i<22;i++)ball(s,i%3===0?wood:0xe2c28b,.43*Math.sin(i*2.4),.015,.22*Math.cos(i*2.4),.034,.018,.024);
  });
  const scoop=group(g,.45,1.68,.30);
  ball(scoop,brass,0,0,0,.13,.038,.085);b(scoop,wood,.15,0,0,.18,.04,.045);
  const falling=group(g,0,1.85,.34);
  for(let i=0;i<6;i++)ball(falling,linen,.04*Math.sin(i*2),i*.055,.035*Math.cos(i),.024,.026,.02);
  falling.visible=false;
  return {play(t,kind){
    const filling=active(t)&&kind==="bird-feed";const watching=active(t)&&kind==="bird-watch";
    scoop.rotation.z=filling?-.8*Math.sin(t*Math.PI):0;
    scoop.position.y=filling?1.68+.26*Math.sin(t*Math.PI):1.68;
    falling.visible=filling&&t>.25&&t<.84;falling.position.y=falling.visible?1.76+.18*(1-(t*9)%1):1.85;
    seeds.scale.setScalar(filling?.75+.25*t:watching?1+.02*Math.sin(t*15):1);
  }};
}

export function woodbench(g:T.Group):Parts{
  detail(g,"milestone-woodbench",s=>{
    bench(s,2.85,1.73,1.03);
    b(s,walnut,0,.48,-.55,2.57,.07,.49);
    for(const x of [-1.21,1.21])b(s,black,x,1.13,.66,.22,.16,.16);
    b(s,0xa58866,0,1.11,-.60,2.73,.07,.35);
    b(s,wood,0,1.55,-.75,2.73,.85,.10);
    for(let i=0;i<9;i++)for(let j=0;j<4;j++)ball(s,walnut,-1.12+i*.28,1.28+j*.18,-.69,.021,.021,.012);
    for(const [x,z] of [[-1.05,-.38],[.96,-.30]]){
      b(s,black,x,1.18,z,.42,.10,.30);b(s,silver,x,1.29,z,.43,.13,.06);
    }
    for(const [x,h,c] of [[-.85,.35,red],[-.49,.42,teal],[.68,.30,brass]] as const){
      rod(s,c,[x,1.66,-.64],[x,1.66+h*.48,-.64],.04);
      rod(s,silver,[x,1.66+h*.48,-.64],[x,1.66+h,-.64],.019);
    }
    b(s,teal,.99,1.14,.42,.42,.09,.44);
    for(let i=0;i<3;i++)b(s,linen,.99,1.20+i*.027,.42,.34,.027,.34);
  });
  const block=group(g,0,1.19,.12);
  b(block,wood,0,.09,0,.52,.18,.38);
  for(let i=0;i<4;i++)b(block,0xc89562,0,.184,-.14+i*.09,.49,.008,.016);
  const sculpture=group(g,0,1.22,.12);
  detail(sculpture,"milestone-wood-bird",s=>{
    ball(s,wood,0,.13,0,.24,.14,.13);ball(s,wood,.17,.26,0,.125,.125,.11);
    shape(s,cone,brass,.29,.24,0,.07,.15,.07).rotation.z=-Math.PI/2;
    ball(s,walnut,.19,.29,.09,.019,.019,.014);ball(s,walnut,.19,.29,-.09,.019,.019,.014);
    ball(s,0xad8357,-.13,.13,.09,.14,.08,.04);
    b(s,walnut,0,.03,0,.38,.06,.18);
  });sculpture.visible=false;
  const tool=group(g,-.47,1.16,.35);
  rod(tool,red,[0,0,-.14],[0,0,.08],.047);b(tool,silver,0,0,.17,.068,.031,.18);
  const sanding=group(g,.45,1.15,.16);b(sanding,0x9b734b,0,0,0,.21,.065,.25);
  const chips=group(g);
  detail(chips,"milestone-shavings",s=>{for(let i=0;i<12;i++){const a=i*2.4;b(s,linen,.3*Math.cos(a),.013,.23*Math.sin(a),.09,.022,.035).rotation.y=a;}});
  chips.position.set(0,1.16,.12);chips.visible=false;
  return {play(t,kind){
    const on=active(t),sand=on&&kind==="wood-sand",carve=on&&!sand;
    block.visible=!on||kind!=="wood-sculpt"||t<.56;
    sculpture.visible=on&&kind==="wood-sculpt"&&t>=.56;
    sculpture.scale.setScalar(sculpture.visible?.7+.3*t:1);
    block.scale.set(1,carve?1-.34*t:1,1);
    tool.position.set(carve?.15*Math.sin(t*34):-.47,carve?1.41:1.16,carve?.32:.35);
    tool.rotation.x=carve?-.58+.2*Math.sin(t*42):0;
    sanding.position.set(sand?.19*Math.sin(t*53):.45,sand?1.40:1.15,.16);
    chips.visible=on&&t>.1;chips.scale.setScalar(chips.visible?.25+.75*t:1);
  }};
}

export function icecream(g:T.Group):Parts{
  detail(g,"milestone-ice-stand",s=>{
    bench(s,1.83,1.60,.89);
    b(s,teal,0,.45,-.28,1.53,.70,.89);
    for(const x of [-.38,.38]){b(s,0x79a79a,x,.46,.18,.71,.58,.045);ball(s,brass,x*.57,.53,.217,.058,.058,.024)}
    // Rounded appliance, stainless trim, vents and chute.
    b(s,cream,-.22,1.38,-.28,1.18,.81,.85);
    ball(s,cream,-.22,1.75,-.28,.59,.19,.425);
    b(s,red,-.22,1.47,.16,1.14,.39,.05);
    b(s,black,-.42,1.48,.197,.41,.19,.029);
    b(s,0xa4dbbd,-.42,1.48,.217,.32,.115,.018);
    for(let i=0;i<4;i++)b(s,0x669889,-.55+i*.084,1.48,.23,.011,.08,.014);
    disc(s,brass,.13,1.47,.24,.095,.077).rotation.x=Math.PI/2;
    for(let i=0;i<5;i++)b(s,black,.32,1.22,-.52+i*.11,.019,.17,.038);
    rod(s,silver,[-.22,1.31,.23],[-.22,1.19,.39],.06);
    disc(s,silver,-.22,1.17,.39,.075,.051);
    for(const [x,z] of [[.54,-.26],[.55,.03]]){disc(s,0xc69c62,x,1.05,z,.11,.18);disc(s,cream,x,1.14,z,.115,.025)}
  });
  const churn=group(g,-.22,1.81,-.28);
  disc(churn,silver,0,0,0,.29,.10);disc(churn,teal,0,.055,0,.23,.03);
  b(churn,brass,0,.105,0,.28,.07,.05);
  const cups=[group(g),group(g)];
  cups.forEach((p,i)=>detail(p,"milestone-ice-cup-"+i,s=>{
    const cup=shape(s,cone,0xc6a273,0,0,0,.10,.19,.10);cup.rotation.z=Math.PI;
    ring(s,cream,0,.078,0,.10);ball(s,i?0xd49eae:0xb5cb93,0,.129,0,.103,.079,.10);
    ball(s,cream,.045,.174,-.015,.073,.06,.071);
    rod(s,linen,[.06,.09,.04],[.13,.24,.06],.014);
  }));
  const stream=disc(g,cream,-.22,1.105,.39,.035,.12);stream.visible=false;
  function reset(){churn.rotation.y=0;stream.visible=false;cups.forEach((p,i)=>{if(p.parent!==g)g.add(p);p.position.set(i?.48:-.22,1.045,.39);p.rotation.set(0,0,0);p.scale.setScalar(1);});}
  reset();
  return {play(t,kind,body,guest){
    if(!active(t)){reset();return;}
    const making=kind==="ice-make"&&t<.70;
    churn.rotation.y=t*40;stream.visible=making&&t>.25;
    const hold=(p:T.Group,rig:T.Object3D,other:boolean)=>{
      if(p.parent!==rig)rig.add(p);
      const bite=Math.pow(Math.max(0,Math.sin(t*23+(other?2:0))),2);
      p.position.set(.27,1.16+.26*bite,.43-.15*bite);p.rotation.x=-.12-.22*bite;p.scale.setScalar(1-.24*t);
    };
    if(body&&!making)hold(cups[0],body,false);
    if(guest)hold(cups[1],guest,true);
    if(making)cups[0].scale.setScalar(.70+.30*t/.70);
  }};
}
