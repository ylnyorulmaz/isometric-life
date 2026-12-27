"use strict";(()=>{var uv=Object.create;var Ll=Object.defineProperty;var hv=Object.getOwnPropertyDescriptor;var fv=Object.getOwnPropertyNames;var dv=Object.getPrototypeOf,pv=Object.prototype.hasOwnProperty;var mv=(i,e,t)=>e in i?Ll(i,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[e]=t;var Nf=(i,e)=>()=>(i&&(e=i(i=0)),e);var on=(i,e)=>()=>(e||i((e={exports:{}}).exports,e),e.exports);var gv=(i,e,t,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let r of fv(e))!pv.call(i,r)&&r!==t&&Ll(i,r,{get:()=>e[r],enumerable:!(n=hv(e,r))||n.enumerable});return i};var Of=(i,e,t)=>(t=i!=null?uv(dv(i)):{},gv(e||!i||!i.__esModule?Ll(t,"default",{value:i,enumerable:!0}):t,i));var Tr=(i,e,t)=>mv(i,typeof e!="symbol"?e+"":e,t);var ut,xe=Nf(()=>{ut={}});var et,be=Nf(()=>{et=[{id:"fridge",name:"Buzdolab\u0131",position:[1,3],size:[2,2],model:"fridge",price:150,interactions:[{action:"Yemek ye",duration:3,hunger:45,bladder:-8,animation:"eat"}]},{id:"phone",name:"Telefon",position:[12,6],size:[1,1],model:"phone",price:150,interactions:[{action:"Arkada\u015F\u0131n\u0131 ara",duration:3,social:40,fun:8,animation:"call"}]},{id:"plant",name:"Bitki",price:45,size:[2,2],position:[1,11],model:"plant",interactions:[{action:"Sula",duration:2,happiness:5,animation:"water"}]},{id:"shelf",name:"Kitapl\u0131k",price:210,size:[3,1],position:[12,1],model:"shelf",interactions:[{action:"Kitap oku",duration:2,fun:35,animation:"read"}]},{id:"sink",name:"Lavabo",position:[5,1],size:[2,1],model:"sink",price:150,interactions:[{action:"Y\u0131kan",duration:3,hygiene:45,animation:"wash"}]},{id:"sofa",name:"Kanepe",price:350,size:[4,2],position:[5,4],model:"sofa",interactions:[{action:"Otur",duration:4,energy:20,animation:"sit"},{action:"Uyu",animation:"sleep",duration:9,energy:65,hunger:-5}]},{id:"stool",name:"Puf",price:80,size:[2,2],position:[11,10],model:"stool",interactions:[{action:"Mola ver",duration:2,energy:5,animation:"sit"}]},{id:"table",name:"Sehpa",price:95,size:[3,2],position:[6,8],model:"table",interactions:[{action:"Dergi oku",duration:2,happiness:4,animation:"read"}]},{id:"toilet",name:"Tuvalet",position:[9,1],size:[1,2],model:"toilet",price:150,interactions:[{action:"Tuvaleti kullan",duration:3,bladder:80,hygiene:-5,animation:"sit"}]}]});var em=on((Qp,Ho)=>{xe();be();(function(){var i,e,t,n,r,s,o,a,l,h,f,d,m,v,M;t=Math.floor,h=Math.min,e=function(x,y){return x<y?-1:x>y?1:0},l=function(x,y,g,A,S){var C;if(g==null&&(g=0),S==null&&(S=e),g<0)throw new Error("lo must be non-negative");for(A==null&&(A=x.length);g<A;)C=t((g+A)/2),S(y,x[C])<0?A=C:g=C+1;return[].splice.apply(x,[g,g-g].concat(y)),y},s=function(x,y,g){return g==null&&(g=e),x.push(y),v(x,0,x.length-1,g)},r=function(x,y){var g,A;return y==null&&(y=e),g=x.pop(),x.length?(A=x[0],x[0]=g,M(x,0,y)):A=g,A},a=function(x,y,g){var A;return g==null&&(g=e),A=x[0],x[0]=y,M(x,0,g),A},o=function(x,y,g){var A;return g==null&&(g=e),x.length&&g(x[0],y)<0&&(A=[x[0],y],y=A[0],x[0]=A[1],M(x,0,g)),y},n=function(x,y){var g,A,S,C,B,O,E,k;for(y==null&&(y=e),O=(function(){k=[];for(var R=0,I=t(x.length/2);0<=I?R<I:R>I;0<=I?R++:R--)k.push(R);return k}).apply(this).reverse(),E=[],A=0,C=O.length;A<C;A++)g=O[A],E.push(M(x,g,y));return E},m=function(x,y,g){var A;if(g==null&&(g=e),A=x.indexOf(y),A!==-1)return v(x,0,A,g),M(x,A,g)},f=function(x,y,g){var A,S,C,B,O;if(g==null&&(g=e),S=x.slice(0,y),!S.length)return S;for(n(S,g),O=x.slice(y),C=0,B=O.length;C<B;C++)A=O[C],o(S,A,g);return S.sort(g).reverse()},d=function(x,y,g){var A,S,C,B,O,E,k,R,I,W;if(g==null&&(g=e),y*10<=x.length){if(B=x.slice(0,y).sort(g),!B.length)return B;for(C=B[B.length-1],R=x.slice(y),O=0,k=R.length;O<k;O++)A=R[O],g(A,C)<0&&(l(B,A,0,null,g),B.pop(),C=B[B.length-1]);return B}for(n(x,g),W=[],S=E=0,I=h(y,x.length);0<=I?E<I:E>I;S=0<=I?++E:--E)W.push(r(x,g));return W},v=function(x,y,g,A){var S,C,B;for(A==null&&(A=e),S=x[g];g>y;){if(B=g-1>>1,C=x[B],A(S,C)<0){x[g]=C,g=B;continue}break}return x[g]=S},M=function(x,y,g){var A,S,C,B,O;for(g==null&&(g=e),S=x.length,O=y,C=x[y],A=2*y+1;A<S;)B=A+1,B<S&&!(g(x[A],x[B])<0)&&(A=B),x[y]=x[A],y=A,A=2*y+1;return x[y]=C,v(x,O,y,g)},i=(function(){x.push=s,x.pop=r,x.replace=a,x.pushpop=o,x.heapify=n,x.updateItem=m,x.nlargest=f,x.nsmallest=d;function x(y){this.cmp=y??e,this.nodes=[]}return x.prototype.push=function(y){return s(this.nodes,y,this.cmp)},x.prototype.pop=function(){return r(this.nodes,this.cmp)},x.prototype.peek=function(){return this.nodes[0]},x.prototype.contains=function(y){return this.nodes.indexOf(y)!==-1},x.prototype.replace=function(y){return a(this.nodes,y,this.cmp)},x.prototype.pushpop=function(y){return o(this.nodes,y,this.cmp)},x.prototype.heapify=function(){return n(this.nodes,this.cmp)},x.prototype.updateItem=function(y){return m(this.nodes,y,this.cmp)},x.prototype.clear=function(){return this.nodes=[]},x.prototype.empty=function(){return this.nodes.length===0},x.prototype.size=function(){return this.nodes.length},x.prototype.clone=function(){var y;return y=new x,y.nodes=this.nodes.slice(0),y},x.prototype.toArray=function(){return this.nodes.slice(0)},x.prototype.insert=x.prototype.push,x.prototype.top=x.prototype.peek,x.prototype.front=x.prototype.peek,x.prototype.has=x.prototype.contains,x.prototype.copy=x.prototype.clone,x})(),typeof Ho<"u"&&Ho!==null&&Ho.exports?Ho.exports=i:window.Heap=i}).call(Qp)});var Vo=on((tA,tm)=>{xe();be();tm.exports=em()});var Pc=on((rA,nm)=>{xe();be();function zS(i,e,t){this.x=i,this.y=e,this.walkable=t===void 0?!0:t}nm.exports=zS});var qn=on((aA,im)=>{xe();be();var HS={Always:1,Never:2,IfAtMostOneObstacle:3,OnlyWhenNoObstacles:4};im.exports=HS});var om=on((uA,sm)=>{xe();be();var rm=Pc(),Ic=qn();function Gi(i,e,t){var n;typeof i!="object"?n=i:(e=i.length,n=i[0].length,t=i),this.width=n,this.height=e,this.nodes=this._buildNodes(n,e,t)}Gi.prototype._buildNodes=function(i,e,t){var n,r,s=new Array(e);for(n=0;n<e;++n)for(s[n]=new Array(i),r=0;r<i;++r)s[n][r]=new rm(r,n);if(t===void 0)return s;if(t.length!==e||t[0].length!==i)throw new Error("Matrix size does not fit");for(n=0;n<e;++n)for(r=0;r<i;++r)t[n][r]&&(s[n][r].walkable=!1);return s};Gi.prototype.getNodeAt=function(i,e){return this.nodes[e][i]};Gi.prototype.isWalkableAt=function(i,e){return this.isInside(i,e)&&this.nodes[e][i].walkable};Gi.prototype.isInside=function(i,e){return i>=0&&i<this.width&&e>=0&&e<this.height};Gi.prototype.setWalkableAt=function(i,e,t){this.nodes[e][i].walkable=t};Gi.prototype.getNeighbors=function(i,e){var t=i.x,n=i.y,r=[],s=!1,o=!1,a=!1,l=!1,h=!1,f=!1,d=!1,m=!1,v=this.nodes;if(this.isWalkableAt(t,n-1)&&(r.push(v[n-1][t]),s=!0),this.isWalkableAt(t+1,n)&&(r.push(v[n][t+1]),a=!0),this.isWalkableAt(t,n+1)&&(r.push(v[n+1][t]),h=!0),this.isWalkableAt(t-1,n)&&(r.push(v[n][t-1]),d=!0),e===Ic.Never)return r;if(e===Ic.OnlyWhenNoObstacles)o=d&&s,l=s&&a,f=a&&h,m=h&&d;else if(e===Ic.IfAtMostOneObstacle)o=d||s,l=s||a,f=a||h,m=h||d;else if(e===Ic.Always)o=!0,l=!0,f=!0,m=!0;else throw new Error("Incorrect value of diagonalMovement");return o&&this.isWalkableAt(t-1,n-1)&&r.push(v[n-1][t-1]),l&&this.isWalkableAt(t+1,n-1)&&r.push(v[n-1][t+1]),f&&this.isWalkableAt(t+1,n+1)&&r.push(v[n+1][t+1]),m&&this.isWalkableAt(t-1,n+1)&&r.push(v[n+1][t-1]),r};Gi.prototype.clone=function(){var i,e,t=this.width,n=this.height,r=this.nodes,s=new Gi(t,n),o=new Array(n);for(i=0;i<n;++i)for(o[i]=new Array(t),e=0;e<t;++e)o[i][e]=new rm(e,i,r[i][e].walkable);return s.nodes=o,s};sm.exports=Gi});var gr=on(mr=>{xe();be();function ih(i){for(var e=[[i.x,i.y]];i.parent;)i=i.parent,e.push([i.x,i.y]);return e.reverse()}mr.backtrace=ih;function VS(i,e){var t=ih(i),n=ih(e);return t.concat(n.reverse())}mr.biBacktrace=VS;function GS(i){var e,t=0,n,r,s,o;for(e=1;e<i.length;++e)n=i[e-1],r=i[e],s=n[0]-r[0],o=n[1]-r[1],t+=Math.sqrt(s*s+o*o);return t}mr.pathLength=GS;function rh(i,e,t,n){var r=Math.abs,s=[],o,a,l,h,f,d;for(l=r(t-i),h=r(n-e),o=i<t?1:-1,a=e<n?1:-1,f=l-h;s.push([i,e]),!(i===t&&e===n);)d=2*f,d>-h&&(f=f-h,i=i+o),d<l&&(f=f+l,e=e+a);return s}mr.interpolate=rh;function WS(i){var e=[],t=i.length,n,r,s,o,a,l;if(t<2)return e;for(a=0;a<t-1;++a)for(n=i[a],r=i[a+1],s=rh(n[0],n[1],r[0],r[1]),o=s.length,l=0;l<o-1;++l)e.push(s[l]);return e.push(i[t-1]),e}mr.expandPath=WS;function XS(i,e){var t=e.length,n=e[0][0],r=e[0][1],s=e[t-1][0],o=e[t-1][1],a,l,h,f,d,m,v,M,x,y,g;for(a=n,l=r,d=[[a,l]],m=2;m<t;++m){for(M=e[m],h=M[0],f=M[1],x=rh(a,l,h,f),g=!1,v=1;v<x.length;++v)if(y=x[v],!i.isWalkableAt(y[0],y[1])){g=!0;break}g&&(lastValidCoord=e[m-1],d.push(lastValidCoord),a=lastValidCoord[0],l=lastValidCoord[1])}return d.push([s,o]),d}mr.smoothenPath=XS;function qS(i){if(i.length<3)return i;var e=[],t=i[0][0],n=i[0][1],r=i[1][0],s=i[1][1],o=r-t,a=s-n,l,h,f,d,m,v;for(m=Math.sqrt(o*o+a*a),o/=m,a/=m,e.push([t,n]),v=2;v<i.length;v++)l=r,h=s,f=o,d=a,r=i[v][0],s=i[v][1],o=r-l,a=s-h,m=Math.sqrt(o*o+a*a),o/=m,a/=m,(o!==f||a!==d)&&e.push([l,h]);return e.push([r,s]),e}mr.compressPath=qS});var ks=on((gA,am)=>{xe();be();am.exports={manhattan:function(i,e){return i+e},euclidean:function(i,e){return Math.sqrt(i*i+e*e)},octile:function(i,e){var t=Math.SQRT2-1;return i<e?t*i+e:t*e+i},chebyshev:function(i,e){return Math.max(i,e)}}});var Dc=on((_A,lm)=>{xe();be();var KS=Vo(),YS=gr(),sh=ks(),Lc=qn();function cm(i){i=i||{},this.allowDiagonal=i.allowDiagonal,this.dontCrossCorners=i.dontCrossCorners,this.heuristic=i.heuristic||sh.manhattan,this.weight=i.weight||1,this.diagonalMovement=i.diagonalMovement,this.diagonalMovement||(this.allowDiagonal?this.dontCrossCorners?this.diagonalMovement=Lc.OnlyWhenNoObstacles:this.diagonalMovement=Lc.IfAtMostOneObstacle:this.diagonalMovement=Lc.Never),this.diagonalMovement===Lc.Never?this.heuristic=i.heuristic||sh.manhattan:this.heuristic=i.heuristic||sh.octile}cm.prototype.findPath=function(i,e,t,n,r){var s=new KS(function(B,O){return B.f-O.f}),o=r.getNodeAt(i,e),a=r.getNodeAt(t,n),l=this.heuristic,h=this.diagonalMovement,f=this.weight,d=Math.abs,m=Math.SQRT2,v,M,x,y,g,A,S,C;for(o.g=0,o.f=0,s.push(o),o.opened=!0;!s.empty();){if(v=s.pop(),v.closed=!0,v===a)return YS.backtrace(a);for(M=r.getNeighbors(v,h),y=0,g=M.length;y<g;++y)x=M[y],!x.closed&&(A=x.x,S=x.y,C=v.g+(A-v.x===0||S-v.y===0?1:m),(!x.opened||C<x.g)&&(x.g=C,x.h=x.h||f*l(d(A-t),d(S-n)),x.f=x.g+x.h,x.parent=v,x.opened?s.updateItem(x):(s.push(x),x.opened=!0)))}return[]};lm.exports=cm});var fm=on((MA,hm)=>{xe();be();var um=Dc();function Nc(i){um.call(this,i);var e=this.heuristic;this.heuristic=function(t,n){return e(t,n)*1e6}}Nc.prototype=new um;Nc.prototype.constructor=Nc;hm.exports=Nc});var mm=on((AA,pm)=>{xe();be();var jS=gr(),oh=qn();function dm(i){i=i||{},this.allowDiagonal=i.allowDiagonal,this.dontCrossCorners=i.dontCrossCorners,this.diagonalMovement=i.diagonalMovement,this.diagonalMovement||(this.allowDiagonal?this.dontCrossCorners?this.diagonalMovement=oh.OnlyWhenNoObstacles:this.diagonalMovement=oh.IfAtMostOneObstacle:this.diagonalMovement=oh.Never)}dm.prototype.findPath=function(i,e,t,n,r){var s=[],o=this.diagonalMovement,a=r.getNodeAt(i,e),l=r.getNodeAt(t,n),h,f,d,m,v;for(s.push(a),a.opened=!0;s.length;){if(d=s.shift(),d.closed=!0,d===l)return jS.backtrace(l);for(h=r.getNeighbors(d,o),m=0,v=h.length;m<v;++m)f=h[m],!(f.closed||f.opened)&&(s.push(f),f.opened=!0,f.parent=d)}return[]};pm.exports=dm});var ym=on((RA,vm)=>{xe();be();var gm=Dc();function Oc(i){gm.call(this,i),this.heuristic=function(e,t){return 0}}Oc.prototype=new gm;Oc.prototype.constructor=Oc;vm.exports=Oc});var Fc=on((IA,Mm)=>{xe();be();var _m=Vo(),xm=gr(),ah=ks(),Uc=qn();function bm(i){i=i||{},this.allowDiagonal=i.allowDiagonal,this.dontCrossCorners=i.dontCrossCorners,this.diagonalMovement=i.diagonalMovement,this.heuristic=i.heuristic||ah.manhattan,this.weight=i.weight||1,this.diagonalMovement||(this.allowDiagonal?this.dontCrossCorners?this.diagonalMovement=Uc.OnlyWhenNoObstacles:this.diagonalMovement=Uc.IfAtMostOneObstacle:this.diagonalMovement=Uc.Never),this.diagonalMovement===Uc.Never?this.heuristic=i.heuristic||ah.manhattan:this.heuristic=i.heuristic||ah.octile}bm.prototype.findPath=function(i,e,t,n,r){var s=function(R,I){return R.f-I.f},o=new _m(s),a=new _m(s),l=r.getNodeAt(i,e),h=r.getNodeAt(t,n),f=this.heuristic,d=this.diagonalMovement,m=this.weight,v=Math.abs,M=Math.SQRT2,x,y,g,A,S,C,B,O,E=1,k=2;for(l.g=0,l.f=0,o.push(l),l.opened=E,h.g=0,h.f=0,a.push(h),h.opened=k;!o.empty()&&!a.empty();){for(x=o.pop(),x.closed=!0,y=r.getNeighbors(x,d),A=0,S=y.length;A<S;++A)if(g=y[A],!g.closed){if(g.opened===k)return xm.biBacktrace(x,g);C=g.x,B=g.y,O=x.g+(C-x.x===0||B-x.y===0?1:M),(!g.opened||O<g.g)&&(g.g=O,g.h=g.h||m*f(v(C-t),v(B-n)),g.f=g.g+g.h,g.parent=x,g.opened?o.updateItem(g):(o.push(g),g.opened=E))}for(x=a.pop(),x.closed=!0,y=r.getNeighbors(x,d),A=0,S=y.length;A<S;++A)if(g=y[A],!g.closed){if(g.opened===E)return xm.biBacktrace(g,x);C=g.x,B=g.y,O=x.g+(C-x.x===0||B-x.y===0?1:M),(!g.opened||O<g.g)&&(g.g=O,g.h=g.h||m*f(v(C-i),v(B-e)),g.f=g.g+g.h,g.parent=x,g.opened?a.updateItem(g):(a.push(g),g.opened=k))}}return[]};Mm.exports=bm});var Am=on((NA,wm)=>{xe();be();var Sm=Fc();function Bc(i){Sm.call(this,i);var e=this.heuristic;this.heuristic=function(t,n){return e(t,n)*1e6}}Bc.prototype=new Sm;Bc.prototype.constructor=Bc;wm.exports=Bc});var Cm=on((FA,Rm)=>{xe();be();var Em=gr(),ch=qn();function Tm(i){i=i||{},this.allowDiagonal=i.allowDiagonal,this.dontCrossCorners=i.dontCrossCorners,this.diagonalMovement=i.diagonalMovement,this.diagonalMovement||(this.allowDiagonal?this.dontCrossCorners?this.diagonalMovement=ch.OnlyWhenNoObstacles:this.diagonalMovement=ch.IfAtMostOneObstacle:this.diagonalMovement=ch.Never)}Tm.prototype.findPath=function(i,e,t,n,r){var s=r.getNodeAt(i,e),o=r.getNodeAt(t,n),a=[],l=[],h,f,d,m=this.diagonalMovement,v=0,M=1,x,y;for(a.push(s),s.opened=!0,s.by=v,l.push(o),o.opened=!0,o.by=M;a.length&&l.length;){for(d=a.shift(),d.closed=!0,h=r.getNeighbors(d,m),x=0,y=h.length;x<y;++x)if(f=h[x],!f.closed){if(f.opened){if(f.by===M)return Em.biBacktrace(d,f);continue}a.push(f),f.parent=d,f.opened=!0,f.by=v}for(d=l.shift(),d.closed=!0,h=r.getNeighbors(d,m),x=0,y=h.length;x<y;++x)if(f=h[x],!f.closed){if(f.opened){if(f.by===v)return Em.biBacktrace(f,d);continue}l.push(f),f.parent=d,f.opened=!0,f.by=M}}return[]};Rm.exports=Tm});var Lm=on((zA,Im)=>{xe();be();var Pm=Fc();function kc(i){Pm.call(this,i),this.heuristic=function(e,t){return 0}}kc.prototype=new Pm;kc.prototype.constructor=kc;Im.exports=kc});var Um=on((WA,Om)=>{xe();be();var GA=gr(),lh=ks(),Dm=Pc(),zc=qn();function Nm(i){i=i||{},this.allowDiagonal=i.allowDiagonal,this.dontCrossCorners=i.dontCrossCorners,this.diagonalMovement=i.diagonalMovement,this.heuristic=i.heuristic||lh.manhattan,this.weight=i.weight||1,this.trackRecursion=i.trackRecursion||!1,this.timeLimit=i.timeLimit||1/0,this.diagonalMovement||(this.allowDiagonal?this.dontCrossCorners?this.diagonalMovement=zc.OnlyWhenNoObstacles:this.diagonalMovement=zc.IfAtMostOneObstacle:this.diagonalMovement=zc.Never),this.diagonalMovement===zc.Never?this.heuristic=i.heuristic||lh.manhattan:this.heuristic=i.heuristic||lh.octile}Nm.prototype.findPath=function(i,e,t,n,r){var s=0,o=new Date().getTime(),a=function(y,g){return this.heuristic(Math.abs(g.x-y.x),Math.abs(g.y-y.y))}.bind(this),l=function(y,g){return y.x===g.x||y.y===g.y?1:Math.SQRT2},h=function(y,g,A,S,C){if(s++,this.timeLimit>0&&new Date().getTime()-o>this.timeLimit*1e3)return 1/0;var B=g+a(y,d)*this.weight;if(B>A)return B;if(y==d)return S[C]=[y.x,y.y],y;var O,E,k,R,I=r.getNeighbors(y,this.diagonalMovement);for(k=0,O=1/0;R=I[k];++k){if(this.trackRecursion&&(R.retainCount=R.retainCount+1||1,R.tested!==!0&&(R.tested=!0)),E=h(R,g+l(y,R),A,S,C+1),E instanceof Dm)return S[C]=[y.x,y.y],E;this.trackRecursion&&--R.retainCount===0&&(R.tested=!1),E<O&&(O=E)}return O}.bind(this),f=r.getNodeAt(i,e),d=r.getNodeAt(t,n),m=a(f,d),v,M,x;for(v=0;;++v){if(M=[],x=h(f,0,m,M,0),x===1/0)return[];if(x instanceof Dm)return M;m=x}return[]};Om.exports=Nm});var Go=on((YA,km)=>{xe();be();var ZS=Vo(),Fm=gr(),Bm=ks(),KA=qn();function uh(i){i=i||{},this.heuristic=i.heuristic||Bm.manhattan,this.trackJumpRecursion=i.trackJumpRecursion||!1}uh.prototype.findPath=function(i,e,t,n,r){var s=this.openList=new ZS(function(h,f){return h.f-f.f}),o=this.startNode=r.getNodeAt(i,e),a=this.endNode=r.getNodeAt(t,n),l;for(this.grid=r,o.g=0,o.f=0,s.push(o),o.opened=!0;!s.empty();){if(l=s.pop(),l.closed=!0,l===a)return Fm.expandPath(Fm.backtrace(a));this._identifySuccessors(l)}return[]};uh.prototype._identifySuccessors=function(i){var e=this.grid,t=this.heuristic,n=this.openList,r=this.endNode.x,s=this.endNode.y,o,a,l,h,f,d=i.x,m=i.y,v,M,x,y,g,A,S,C=Math.abs,B=Math.max;for(o=this._findNeighbors(i),h=0,f=o.length;h<f;++h)if(a=o[h],l=this._jump(a[0],a[1],d,m),l){if(v=l[0],M=l[1],S=e.getNodeAt(v,M),S.closed)continue;g=Bm.octile(C(v-d),C(M-m)),A=i.g+g,(!S.opened||A<S.g)&&(S.g=A,S.h=S.h||t(C(v-r),C(M-s)),S.f=S.g+S.h,S.parent=i,S.opened?n.updateItem(S):(n.push(S),S.opened=!0))}};km.exports=uh});var Vm=on((JA,Hm)=>{xe();be();var zm=Go(),JS=qn();function zs(i){zm.call(this,i)}zs.prototype=new zm;zs.prototype.constructor=zs;zs.prototype._jump=function(i,e,t,n){var r=this.grid,s=i-t,o=e-n;if(!r.isWalkableAt(i,e))return null;if(this.trackJumpRecursion===!0&&(r.getNodeAt(i,e).tested=!0),r.getNodeAt(i,e)===this.endNode)return[i,e];if(s!==0){if(r.isWalkableAt(i,e-1)&&!r.isWalkableAt(i-s,e-1)||r.isWalkableAt(i,e+1)&&!r.isWalkableAt(i-s,e+1))return[i,e]}else if(o!==0){if(r.isWalkableAt(i-1,e)&&!r.isWalkableAt(i-1,e-o)||r.isWalkableAt(i+1,e)&&!r.isWalkableAt(i+1,e-o))return[i,e];if(this._jump(i+1,e,i,e)||this._jump(i-1,e,i,e))return[i,e]}else throw new Error("Only horizontal and vertical movements are allowed");return this._jump(i+s,e+o,i,e)};zs.prototype._findNeighbors=function(i){var e=i.parent,t=i.x,n=i.y,r=this.grid,s,o,a,l,h,f,d=[],m,v,M,x;if(e)s=e.x,o=e.y,h=(t-s)/Math.max(Math.abs(t-s),1),f=(n-o)/Math.max(Math.abs(n-o),1),h!==0?(r.isWalkableAt(t,n-1)&&d.push([t,n-1]),r.isWalkableAt(t,n+1)&&d.push([t,n+1]),r.isWalkableAt(t+h,n)&&d.push([t+h,n])):f!==0&&(r.isWalkableAt(t-1,n)&&d.push([t-1,n]),r.isWalkableAt(t+1,n)&&d.push([t+1,n]),r.isWalkableAt(t,n+f)&&d.push([t,n+f]));else for(m=r.getNeighbors(i,JS.Never),M=0,x=m.length;M<x;++M)v=m[M],d.push([v.x,v.y]);return d};Hm.exports=zs});var Xm=on((eE,Wm)=>{xe();be();var Gm=Go(),$S=qn();function Hs(i){Gm.call(this,i)}Hs.prototype=new Gm;Hs.prototype.constructor=Hs;Hs.prototype._jump=function(i,e,t,n){var r=this.grid,s=i-t,o=e-n;if(!r.isWalkableAt(i,e))return null;if(this.trackJumpRecursion===!0&&(r.getNodeAt(i,e).tested=!0),r.getNodeAt(i,e)===this.endNode)return[i,e];if(s!==0&&o!==0){if(r.isWalkableAt(i-s,e+o)&&!r.isWalkableAt(i-s,e)||r.isWalkableAt(i+s,e-o)&&!r.isWalkableAt(i,e-o))return[i,e];if(this._jump(i+s,e,i,e)||this._jump(i,e+o,i,e))return[i,e]}else if(s!==0){if(r.isWalkableAt(i+s,e+1)&&!r.isWalkableAt(i,e+1)||r.isWalkableAt(i+s,e-1)&&!r.isWalkableAt(i,e-1))return[i,e]}else if(r.isWalkableAt(i+1,e+o)&&!r.isWalkableAt(i+1,e)||r.isWalkableAt(i-1,e+o)&&!r.isWalkableAt(i-1,e))return[i,e];return this._jump(i+s,e+o,i,e)};Hs.prototype._findNeighbors=function(i){var e=i.parent,t=i.x,n=i.y,r=this.grid,s,o,a,l,h,f,d=[],m,v,M,x;if(e)s=e.x,o=e.y,h=(t-s)/Math.max(Math.abs(t-s),1),f=(n-o)/Math.max(Math.abs(n-o),1),h!==0&&f!==0?(r.isWalkableAt(t,n+f)&&d.push([t,n+f]),r.isWalkableAt(t+h,n)&&d.push([t+h,n]),r.isWalkableAt(t+h,n+f)&&d.push([t+h,n+f]),r.isWalkableAt(t-h,n)||d.push([t-h,n+f]),r.isWalkableAt(t,n-f)||d.push([t+h,n-f])):h===0?(r.isWalkableAt(t,n+f)&&d.push([t,n+f]),r.isWalkableAt(t+1,n)||d.push([t+1,n+f]),r.isWalkableAt(t-1,n)||d.push([t-1,n+f])):(r.isWalkableAt(t+h,n)&&d.push([t+h,n]),r.isWalkableAt(t,n+1)||d.push([t+h,n+1]),r.isWalkableAt(t,n-1)||d.push([t+h,n-1]));else for(m=r.getNeighbors(i,$S.Always),M=0,x=m.length;M<x;++M)v=m[M],d.push([v.x,v.y]);return d};Wm.exports=Hs});var Ym=on((iE,Km)=>{xe();be();var qm=Go(),QS=qn();function Vs(i){qm.call(this,i)}Vs.prototype=new qm;Vs.prototype.constructor=Vs;Vs.prototype._jump=function(i,e,t,n){var r=this.grid,s=i-t,o=e-n;if(!r.isWalkableAt(i,e))return null;if(this.trackJumpRecursion===!0&&(r.getNodeAt(i,e).tested=!0),r.getNodeAt(i,e)===this.endNode)return[i,e];if(s!==0&&o!==0){if(this._jump(i+s,e,i,e)||this._jump(i,e+o,i,e))return[i,e]}else if(s!==0){if(r.isWalkableAt(i,e-1)&&!r.isWalkableAt(i-s,e-1)||r.isWalkableAt(i,e+1)&&!r.isWalkableAt(i-s,e+1))return[i,e]}else if(o!==0&&(r.isWalkableAt(i-1,e)&&!r.isWalkableAt(i-1,e-o)||r.isWalkableAt(i+1,e)&&!r.isWalkableAt(i+1,e-o)))return[i,e];return r.isWalkableAt(i+s,e)&&r.isWalkableAt(i,e+o)?this._jump(i+s,e+o,i,e):null};Vs.prototype._findNeighbors=function(i){var e=i.parent,t=i.x,n=i.y,r=this.grid,s,o,a,l,h,f,d=[],m,v,M,x;if(e)if(s=e.x,o=e.y,h=(t-s)/Math.max(Math.abs(t-s),1),f=(n-o)/Math.max(Math.abs(n-o),1),h!==0&&f!==0)r.isWalkableAt(t,n+f)&&d.push([t,n+f]),r.isWalkableAt(t+h,n)&&d.push([t+h,n]),r.isWalkableAt(t,n+f)&&r.isWalkableAt(t+h,n)&&d.push([t+h,n+f]);else{var y;if(h!==0){y=r.isWalkableAt(t+h,n);var g=r.isWalkableAt(t,n+1),A=r.isWalkableAt(t,n-1);y&&(d.push([t+h,n]),g&&d.push([t+h,n+1]),A&&d.push([t+h,n-1])),g&&d.push([t,n+1]),A&&d.push([t,n-1])}else if(f!==0){y=r.isWalkableAt(t,n+f);var S=r.isWalkableAt(t+1,n),C=r.isWalkableAt(t-1,n);y&&(d.push([t,n+f]),S&&d.push([t+1,n+f]),C&&d.push([t-1,n+f])),S&&d.push([t+1,n]),C&&d.push([t-1,n])}}else for(m=r.getNeighbors(i,QS.OnlyWhenNoObstacles),M=0,x=m.length;M<x;++M)v=m[M],d.push([v.x,v.y]);return d};Km.exports=Vs});var Jm=on((oE,Zm)=>{xe();be();var jm=Go(),ew=qn();function Gs(i){jm.call(this,i)}Gs.prototype=new jm;Gs.prototype.constructor=Gs;Gs.prototype._jump=function(i,e,t,n){var r=this.grid,s=i-t,o=e-n;if(!r.isWalkableAt(i,e))return null;if(this.trackJumpRecursion===!0&&(r.getNodeAt(i,e).tested=!0),r.getNodeAt(i,e)===this.endNode)return[i,e];if(s!==0&&o!==0){if(r.isWalkableAt(i-s,e+o)&&!r.isWalkableAt(i-s,e)||r.isWalkableAt(i+s,e-o)&&!r.isWalkableAt(i,e-o))return[i,e];if(this._jump(i+s,e,i,e)||this._jump(i,e+o,i,e))return[i,e]}else if(s!==0){if(r.isWalkableAt(i+s,e+1)&&!r.isWalkableAt(i,e+1)||r.isWalkableAt(i+s,e-1)&&!r.isWalkableAt(i,e-1))return[i,e]}else if(r.isWalkableAt(i+1,e+o)&&!r.isWalkableAt(i+1,e)||r.isWalkableAt(i-1,e+o)&&!r.isWalkableAt(i-1,e))return[i,e];return r.isWalkableAt(i+s,e)||r.isWalkableAt(i,e+o)?this._jump(i+s,e+o,i,e):null};Gs.prototype._findNeighbors=function(i){var e=i.parent,t=i.x,n=i.y,r=this.grid,s,o,a,l,h,f,d=[],m,v,M,x;if(e)s=e.x,o=e.y,h=(t-s)/Math.max(Math.abs(t-s),1),f=(n-o)/Math.max(Math.abs(n-o),1),h!==0&&f!==0?(r.isWalkableAt(t,n+f)&&d.push([t,n+f]),r.isWalkableAt(t+h,n)&&d.push([t+h,n]),(r.isWalkableAt(t,n+f)||r.isWalkableAt(t+h,n))&&d.push([t+h,n+f]),!r.isWalkableAt(t-h,n)&&r.isWalkableAt(t,n+f)&&d.push([t-h,n+f]),!r.isWalkableAt(t,n-f)&&r.isWalkableAt(t+h,n)&&d.push([t+h,n-f])):h===0?r.isWalkableAt(t,n+f)&&(d.push([t,n+f]),r.isWalkableAt(t+1,n)||d.push([t+1,n+f]),r.isWalkableAt(t-1,n)||d.push([t-1,n+f])):r.isWalkableAt(t+h,n)&&(d.push([t+h,n]),r.isWalkableAt(t,n+1)||d.push([t+h,n+1]),r.isWalkableAt(t,n-1)||d.push([t+h,n-1]));else for(m=r.getNeighbors(i,ew.IfAtMostOneObstacle),M=0,x=m.length;M<x;++M)v=m[M],d.push([v.x,v.y]);return d};Zm.exports=Gs});var Qm=on((lE,$m)=>{xe();be();var hh=qn(),tw=Vm(),nw=Xm(),iw=Ym(),rw=Jm();function sw(i){return i=i||{},i.diagonalMovement===hh.Never?new tw(i):i.diagonalMovement===hh.Always?new nw(i):i.diagonalMovement===hh.OnlyWhenNoObstacles?new iw(i):new rw(i)}$m.exports=sw});var tg=on((fE,eg)=>{xe();be();eg.exports={Heap:Vo(),Node:Pc(),Grid:om(),Util:gr(),DiagonalMovement:qn(),Heuristic:ks(),AStarFinder:Dc(),BestFirstFinder:fm(),BreadthFirstFinder:mm(),DijkstraFinder:ym(),BiAStarFinder:Fc(),BiBestFirstFinder:Am(),BiBreadthFirstFinder:Cm(),BiDijkstraFinder:Lm(),IDAStarFinder:Um(),JumpPointFinder:Qm()}});var ig=on((mE,ng)=>{xe();be();ng.exports=tg()});var Qg=on((tf,nf)=>{xe();be();(function(i,e){typeof tf=="object"&&typeof nf<"u"?nf.exports=e():typeof define=="function"&&define.amd?define(e):(i=typeof globalThis<"u"?globalThis:i||self,i.Dexie=e())})(tf,(function(){"use strict";var i=function(c,u){return i=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(p,_){p.__proto__=_}||function(p,_){for(var b in _)Object.prototype.hasOwnProperty.call(_,b)&&(p[b]=_[b])},i(c,u)};function e(c,u){if(typeof u!="function"&&u!==null)throw new TypeError("Class extends value "+String(u)+" is not a constructor or null");i(c,u);function p(){this.constructor=c}c.prototype=u===null?Object.create(u):(p.prototype=u.prototype,new p)}var t=function(){return t=Object.assign||function(u){for(var p,_=1,b=arguments.length;_<b;_++){p=arguments[_];for(var w in p)Object.prototype.hasOwnProperty.call(p,w)&&(u[w]=p[w])}return u},t.apply(this,arguments)};function n(c,u,p){if(p||arguments.length===2)for(var _=0,b=u.length,w;_<b;_++)(w||!(_ in u))&&(w||(w=Array.prototype.slice.call(u,0,_)),w[_]=u[_]);return c.concat(w||Array.prototype.slice.call(u))}typeof SuppressedError=="function"&&SuppressedError;var r=typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:global,s=Object.keys,o=Array.isArray;typeof Promise<"u"&&!r.Promise&&(r.Promise=Promise);function a(c,u){return typeof u!="object"||s(u).forEach(function(p){c[p]=u[p]}),c}var l=Object.getPrototypeOf,h={}.hasOwnProperty;function f(c,u){return h.call(c,u)}function d(c,u){typeof u=="function"&&(u=u(l(c))),(typeof Reflect>"u"?s:Reflect.ownKeys)(u).forEach(function(p){v(c,p,u[p])})}var m=Object.defineProperty;function v(c,u,p,_){m(c,u,a(p&&f(p,"get")&&typeof p.get=="function"?{get:p.get,set:p.set,configurable:!0}:{value:p,configurable:!0,writable:!0},_))}function M(c){return{from:function(u){return c.prototype=Object.create(u.prototype),v(c.prototype,"constructor",c),{extend:d.bind(null,c.prototype)}}}}var x=Object.getOwnPropertyDescriptor;function y(c,u){var p=x(c,u),_;return p||(_=l(c))&&y(_,u)}var g=[].slice;function A(c,u,p){return g.call(c,u,p)}function S(c,u){return u(c)}function C(c){if(!c)throw new Error("Assertion Failed")}function B(c){r.setImmediate?setImmediate(c):setTimeout(c,0)}function O(c,u){return c.reduce(function(p,_,b){var w=u(_,b);return w&&(p[w[0]]=w[1]),p},{})}function E(c,u){if(typeof u=="string"&&f(c,u))return c[u];if(!u)return c;if(typeof u!="string"){for(var p=[],_=0,b=u.length;_<b;++_){var w=E(c,u[_]);p.push(w)}return p}var T=u.indexOf(".");if(T!==-1){var D=c[u.substr(0,T)];return D==null?void 0:E(D,u.substr(T+1))}}function k(c,u,p){if(!(!c||u===void 0)&&!("isFrozen"in Object&&Object.isFrozen(c)))if(typeof u!="string"&&"length"in u){C(typeof p!="string"&&"length"in p);for(var _=0,b=u.length;_<b;++_)k(c,u[_],p[_])}else{var w=u.indexOf(".");if(w!==-1){var T=u.substr(0,w),D=u.substr(w+1);if(D==="")p===void 0?o(c)&&!isNaN(parseInt(T))?c.splice(T,1):delete c[T]:c[T]=p;else{var N=c[T];if(!N||!f(c,T)){if(p===void 0)return;N=c[T]={}}k(N,D,p)}}else p===void 0?o(c)&&!isNaN(parseInt(u))?c.splice(u,1):delete c[u]:c[u]=p}}function R(c,u){typeof u=="string"?k(c,u,void 0):"length"in u&&[].map.call(u,function(p){k(c,p,void 0)})}function I(c){var u={};for(var p in c)f(c,p)&&(u[p]=c[p]);return u}var W=[].concat;function q(c){return W.apply([],c)}var me="BigUint64Array,BigInt64Array,Array,Boolean,String,Date,RegExp,Blob,File,FileList,FileSystemFileHandle,FileSystemDirectoryHandle,ArrayBuffer,DataView,Uint8ClampedArray,ImageBitmap,ImageData,Map,Set,CryptoKey".split(",").concat(q([8,16,32,64].map(function(c){return["Int","Uint","Float"].map(function(u){return u+c+"Array"})}))).filter(function(c){return r[c]}),H=new Set(me.map(function(c){return r[c]}));function $(c){var u={};for(var p in c)if(f(c,p)){var _=c[p];u[p]=!_||typeof _!="object"||H.has(_.constructor)?_:$(_)}return u}var ce=null;function le(c){ce=new WeakMap;var u=oe(c);return ce=null,u}function oe(c){if(!c||typeof c!="object")return c;var u=ce.get(c);if(u)return u;if(o(c)){u=[],ce.set(c,u);for(var p=0,_=c.length;p<_;++p)u.push(oe(c[p]))}else if(H.has(c.constructor))u=c;else{var b=l(c);u=b===Object.prototype?{}:Object.create(b),ce.set(c,u);for(var w in c)f(c,w)&&(u[w]=oe(c[w]))}return u}var de={}.toString;function we(c){return de.call(c).slice(8,-1)}var Ee=typeof Symbol<"u"?Symbol.iterator:"@@iterator",Ae=typeof Ee=="symbol"?function(c){var u;return c!=null&&(u=c[Ee])&&u.apply(c)}:function(){return null};function ee(c,u){var p=c.indexOf(u);return p>=0&&c.splice(p,1),p>=0}var Se={};function De(c){var u,p,_,b;if(arguments.length===1){if(o(c))return c.slice();if(this===Se&&typeof c=="string")return[c];if(b=Ae(c)){for(p=[];_=b.next(),!_.done;)p.push(_.value);return p}if(c==null)return[c];if(u=c.length,typeof u=="number"){for(p=new Array(u);u--;)p[u]=c[u];return p}return[c]}for(u=arguments.length,p=new Array(u);u--;)p[u]=arguments[u];return p}var tt=typeof Symbol<"u"?function(c){return c[Symbol.toStringTag]==="AsyncFunction"}:function(){return!1},$e=["Modify","Bulk","OpenFailed","VersionChange","Schema","Upgrade","InvalidTable","MissingAPI","NoSuchDatabase","InvalidArgument","SubTransaction","Unsupported","Internal","DatabaseClosed","PrematureCommit","ForeignAwait"],_t=["Unknown","Constraint","Data","TransactionInactive","ReadOnly","Version","NotFound","InvalidState","InvalidAccess","Abort","Timeout","QuotaExceeded","Syntax","DataClone"],xt=$e.concat(_t),mt={VersionChanged:"Database version changed by other database connection",DatabaseClosed:"Database has been closed",Abort:"Transaction aborted",TransactionInactive:"Transaction has already completed or failed",MissingAPI:"IndexedDB API missing. Please visit https://tinyurl.com/y2uuvskb"};function vt(c,u){this.name=c,this.message=u}M(vt).from(Error).extend({toString:function(){return this.name+": "+this.message}});function J(c,u){return c+". Errors: "+Object.keys(u).map(function(p){return u[p].toString()}).filter(function(p,_,b){return b.indexOf(p)===_}).join(`
`)}function hn(c,u,p,_){this.failures=u,this.failedKeys=_,this.successCount=p,this.message=J(c,u)}M(hn).from(vt);function it(c,u){this.name="BulkError",this.failures=Object.keys(u).map(function(p){return u[p]}),this.failuresByPos=u,this.message=J(c,this.failures)}M(it).from(vt);var yt=xt.reduce(function(c,u){return c[u]=u+"Error",c},{}),Ie=vt,Fe=xt.reduce(function(c,u){var p=u+"Error";function _(b,w){this.name=p,b?typeof b=="string"?(this.message="".concat(b).concat(w?`
 `+w:""),this.inner=w||null):typeof b=="object"&&(this.message="".concat(b.name," ").concat(b.message),this.inner=b):(this.message=mt[u]||p,this.inner=null)}return M(_).from(Ie),c[u]=_,c},{});Fe.Syntax=SyntaxError,Fe.Type=TypeError,Fe.Range=RangeError;var It=_t.reduce(function(c,u){return c[u+"Error"]=Fe[u],c},{});function U(c,u){if(!c||c instanceof vt||c instanceof TypeError||c instanceof SyntaxError||!c.name||!It[c.name])return c;var p=new It[c.name](u||c.message,c);return"stack"in c&&v(p,"stack",{get:function(){return this.inner.stack}}),p}var P=xt.reduce(function(c,u){return["Syntax","Type","Range"].indexOf(u)===-1&&(c[u+"Error"]=Fe[u]),c},{});P.ModifyError=hn,P.DexieError=vt,P.BulkError=it;function j(){}function Te(c){return c}function Re(c,u){return c==null||c===Te?u:function(p){return u(c(p))}}function Ce(c,u){return function(){c.apply(this,arguments),u.apply(this,arguments)}}function nt(c,u){return c===j?u:function(){var p=c.apply(this,arguments);p!==void 0&&(arguments[0]=p);var _=this.onsuccess,b=this.onerror;this.onsuccess=null,this.onerror=null;var w=u.apply(this,arguments);return _&&(this.onsuccess=this.onsuccess?Ce(_,this.onsuccess):_),b&&(this.onerror=this.onerror?Ce(b,this.onerror):b),w!==void 0?w:p}}function Ve(c,u){return c===j?u:function(){c.apply(this,arguments);var p=this.onsuccess,_=this.onerror;this.onsuccess=this.onerror=null,u.apply(this,arguments),p&&(this.onsuccess=this.onsuccess?Ce(p,this.onsuccess):p),_&&(this.onerror=this.onerror?Ce(_,this.onerror):_)}}function je(c,u){return c===j?u:function(){var p=c.apply(this,arguments),_=arguments[0];a(_,p);var b=this.onsuccess,w=this.onerror;this.onsuccess=null,this.onerror=null;var T=u.apply(this,arguments);return b&&(this.onsuccess=this.onsuccess?Ce(b,this.onsuccess):b),w&&(this.onerror=this.onerror?Ce(w,this.onerror):w),p===void 0?T===void 0?void 0:T:a(p,T)}}function dt(c,u){return c===j?u:function(){return u.apply(this,arguments)===!1?!1:c.apply(this,arguments)}}function Rt(c,u){return c===j?u:function(){var p=c.apply(this,arguments);if(p&&typeof p.then=="function"){for(var _=this,b=arguments.length,w=new Array(b);b--;)w[b]=arguments[b];return p.then(function(){return u.apply(_,w)})}return u.apply(this,arguments)}}var _e=typeof location<"u"&&/^(http|https):\/\/(localhost|127\.0\.0\.1)/.test(location.href);function kt(c,u){_e=c}var At={},bt=100,ot=typeof Promise>"u"?[]:(function(){var c=Promise.resolve();if(typeof crypto>"u"||!crypto.subtle)return[c,l(c),c];var u=crypto.subtle.digest("SHA-512",new Uint8Array([0]));return[u,l(u),c]})(),Ke=ot[0],Ct=ot[1],Bt=ot[2],Qt=Ct&&Ct.then,ft=Ke&&Ke.constructor,Le=!!Bt;function V(){queueMicrotask(Qs)}var Ne=function(c,u){Gt.push([c,u]),Je&&(V(),Je=!1)},Be=!0,Je=!0,Qe=[],Wt=[],Ut=Te,qt={id:"global",global:!0,ref:0,unhandleds:[],onunhandled:j,pgp:!1,env:{},finalize:j},Ge=qt,Gt=[],sn=0,bn=[];function Oe(c){if(typeof this!="object")throw new TypeError("Promises must be constructed via new");this._listeners=[],this._lib=!1;var u=this._PSD=Ge;if(typeof c!="function"){if(c!==At)throw new TypeError("Not a function");this._state=arguments[1],this._value=arguments[2],this._state===!1&&vi(this,this._value);return}this._state=null,this._value=null,++u.ref,xr(this,c)}var Wi={get:function(){var c=Ge,u=Mt;function p(_,b){var w=this,T=!c.global&&(c!==Ge||u!==Mt),D=T&&!ae(),N=new Oe(function(z,K){Xi(w,new Ai(en(_,c,T,D),en(b,c,T,D),z,K,c))});return this._consoleTask&&(N._consoleTask=this._consoleTask),N}return p.prototype=At,p},set:function(c){v(this,"then",c&&c.prototype===At?Wi:{get:function(){return c},set:Wi.set})}};d(Oe.prototype,{then:Wi,_then:function(c,u){Xi(this,new Ai(null,null,c,u,Ge))},catch:function(c){if(arguments.length===1)return this.then(null,c);var u=arguments[0],p=arguments[1];return typeof u=="function"?this.then(null,function(_){return _ instanceof u?p(_):Xe(_)}):this.then(null,function(_){return _&&_.name===u?p(_):Xe(_)})},finally:function(c){return this.then(function(u){return Oe.resolve(c()).then(function(){return u})},function(u){return Oe.resolve(c()).then(function(){return Xe(u)})})},timeout:function(c,u){var p=this;return c<1/0?new Oe(function(_,b){var w=setTimeout(function(){return b(new Fe.Timeout(u))},c);p.then(_,b).finally(clearTimeout.bind(null,w))}):this}}),typeof Symbol<"u"&&Symbol.toStringTag&&v(Oe.prototype,Symbol.toStringTag,"Dexie.Promise"),qt.env=Dt();function Ai(c,u,p,_,b){this.onFulfilled=typeof c=="function"?c:null,this.onRejected=typeof u=="function"?u:null,this.resolve=p,this.reject=_,this.psd=b}d(Oe,{all:function(){var c=De.apply(null,arguments).map(pe);return new Oe(function(u,p){c.length===0&&u([]);var _=c.length;c.forEach(function(b,w){return Oe.resolve(b).then(function(T){c[w]=T,--_||u(c)},p)})})},resolve:function(c){if(c instanceof Oe)return c;if(c&&typeof c.then=="function")return new Oe(function(p,_){c.then(p,_)});var u=new Oe(At,!0,c);return u},reject:Xe,race:function(){var c=De.apply(null,arguments).map(pe);return new Oe(function(u,p){c.map(function(_){return Oe.resolve(_).then(u,p)})})},PSD:{get:function(){return Ge},set:function(c){return Ge=c}},totalEchoes:{get:function(){return Mt}},newPSD:F,usePSD:Pt,scheduler:{get:function(){return Ne},set:function(c){Ne=c}},rejectionMapper:{get:function(){return Ut},set:function(c){Ut=c}},follow:function(c,u){return new Oe(function(p,_){return F(function(b,w){var T=Ge;T.unhandleds=[],T.onunhandled=w,T.finalize=Ce(function(){var D=this;ie(function(){D.unhandleds.length===0?b():w(D.unhandleds[0])})},T.finalize),c()},u,p,_)})}}),ft&&(ft.allSettled&&v(Oe,"allSettled",function(){var c=De.apply(null,arguments).map(pe);return new Oe(function(u){c.length===0&&u([]);var p=c.length,_=new Array(p);c.forEach(function(b,w){return Oe.resolve(b).then(function(T){return _[w]={status:"fulfilled",value:T}},function(T){return _[w]={status:"rejected",reason:T}}).then(function(){return--p||u(_)})})})}),ft.any&&typeof AggregateError<"u"&&v(Oe,"any",function(){var c=De.apply(null,arguments).map(pe);return new Oe(function(u,p){c.length===0&&p(new AggregateError([]));var _=c.length,b=new Array(_);c.forEach(function(w,T){return Oe.resolve(w).then(function(D){return u(D)},function(D){b[T]=D,--_||p(new AggregateError(b))})})})}),ft.withResolvers&&(Oe.withResolvers=ft.withResolvers));function xr(c,u){try{u(function(p){if(c._state===null){if(p===c)throw new TypeError("A promise cannot be resolved with itself.");var _=c._lib&&yi();p&&typeof p.then=="function"?xr(c,function(b,w){p instanceof Oe?p._then(b,w):p.then(b,w)}):(c._state=!0,c._value=p,br(c)),_&&L()}},vi.bind(null,c))}catch(p){vi(c,p)}}function vi(c,u){if(Wt.push(u),c._state===null){var p=c._lib&&yi();u=Ut(u),c._state=!1,c._value=u,re(c),br(c),p&&L()}}function br(c){var u=c._listeners;c._listeners=[];for(var p=0,_=u.length;p<_;++p)Xi(c,u[p]);var b=c._PSD;--b.ref||b.finalize(),sn===0&&(++sn,Ne(function(){--sn===0&&Z()},[]))}function Xi(c,u){if(c._state===null){c._listeners.push(u);return}var p=c._state?u.onFulfilled:u.onRejected;if(p===null)return(c._state?u.resolve:u.reject)(c._value);++u.psd.ref,++sn,Ne(qi,[p,c,u])}function qi(c,u,p){try{var _,b=u._value;!u._state&&Wt.length&&(Wt=[]),_=_e&&u._consoleTask?u._consoleTask.run(function(){return c(b)}):c(b),!u._state&&Wt.indexOf(b)===-1&&ne(u),p.resolve(_)}catch(w){p.reject(w)}finally{--sn===0&&Z(),--p.psd.ref||p.psd.finalize()}}function Qs(){Pt(qt,function(){yi()&&L()})}function yi(){var c=Be;return Be=!1,Je=!1,c}function L(){var c,u,p;do for(;Gt.length>0;)for(c=Gt,Gt=[],p=c.length,u=0;u<p;++u){var _=c[u];_[0].apply(null,_[1])}while(Gt.length>0);Be=!0,Je=!0}function Z(){var c=Qe;Qe=[],c.forEach(function(_){_._PSD.onunhandled.call(null,_._value,_)});for(var u=bn.slice(0),p=u.length;p;)u[--p]()}function ie(c){function u(){c(),bn.splice(bn.indexOf(u),1)}bn.push(u),++sn,Ne(function(){--sn===0&&Z()},[])}function re(c){Qe.some(function(u){return u._value===c._value})||Qe.push(c)}function ne(c){for(var u=Qe.length;u;)if(Qe[--u]._value===c._value){Qe.splice(u,1);return}}function Xe(c){return new Oe(At,!1,c)}function Ue(c,u){var p=Ge;return function(){var _=yi(),b=Ge;try{return Ye(p,!0),c.apply(this,arguments)}catch(w){u&&u(w)}finally{Ye(b,!1),_&&L()}}}var qe={awaits:0,echoes:0,id:0},pt=0,Et=[],gt=0,Mt=0,Zt=0;function F(c,u,p,_){var b=Ge,w=Object.create(b);w.parent=b,w.ref=0,w.global=!1,w.id=++Zt,qt.env,w.env=Le?{Promise:Oe,PromiseProp:{value:Oe,configurable:!0,writable:!0},all:Oe.all,race:Oe.race,allSettled:Oe.allSettled,any:Oe.any,resolve:Oe.resolve,reject:Oe.reject}:{},u&&a(w,u),++b.ref,w.finalize=function(){--this.parent.ref||this.parent.finalize()};var T=Pt(w,c,p,_);return w.ref===0&&w.finalize(),T}function X(){return qe.id||(qe.id=++pt),++qe.awaits,qe.echoes+=bt,qe.id}function ae(){return qe.awaits?(--qe.awaits===0&&(qe.id=0),qe.echoes=qe.awaits*bt,!0):!1}(""+Qt).indexOf("[native code]")===-1&&(X=ae=j);function pe(c){return qe.echoes&&c&&c.constructor===ft?(X(),c.then(function(u){return ae(),u},function(u){return ae(),Lt(u)})):c}function Pe(c){++Mt,(!qe.echoes||--qe.echoes===0)&&(qe.echoes=qe.awaits=qe.id=0),Et.push(Ge),Ye(c,!0)}function ht(){var c=Et[Et.length-1];Et.pop(),Ye(c,!1)}function Ye(c,u){var p=Ge;if((u?qe.echoes&&(!gt++||c!==Ge):gt&&(!--gt||c!==Ge))&&queueMicrotask(u?Pe.bind(null,c):ht),c!==Ge&&(Ge=c,p===qt&&(qt.env=Dt()),Le)){var _=qt.env.Promise,b=c.env;(p.global||c.global)&&(Object.defineProperty(r,"Promise",b.PromiseProp),_.all=b.all,_.race=b.race,_.resolve=b.resolve,_.reject=b.reject,b.allSettled&&(_.allSettled=b.allSettled),b.any&&(_.any=b.any))}}function Dt(){var c=r.Promise;return Le?{Promise:c,PromiseProp:Object.getOwnPropertyDescriptor(r,"Promise"),all:c.all,race:c.race,allSettled:c.allSettled,any:c.any,resolve:c.resolve,reject:c.reject}:{}}function Pt(c,u,p,_,b){var w=Ge;try{return Ye(c,!0),u(p,_,b)}finally{Ye(w,!1)}}function en(c,u,p,_){return typeof c!="function"?c:function(){var b=Ge;p&&X(),Ye(u,!0);try{return c.apply(this,arguments)}finally{Ye(b,!1),_&&queueMicrotask(ae)}}}function dn(c){Promise===ft&&qe.echoes===0?gt===0?c():enqueueNativeMicroTask(c):setTimeout(c,0)}var Lt=Oe.reject;function Mn(c,u,p,_){if(!c.idbdb||!c._state.openComplete&&!Ge.letThrough&&!c._vip){if(c._state.openComplete)return Lt(new Fe.DatabaseClosed(c._state.dbOpenError));if(!c._state.isBeingOpened){if(!c._state.autoOpen)return Lt(new Fe.DatabaseClosed);c.open().catch(j)}return c._state.dbReadyPromise.then(function(){return Mn(c,u,p,_)})}else{var b=c._createTransaction(u,p,c._dbSchema);try{b.create(),c._state.PR1398_maxLoop=3}catch(w){return w.name===yt.InvalidState&&c.isOpen()&&--c._state.PR1398_maxLoop>0?(console.warn("Dexie: Need to reopen db"),c.close({disableAutoOpen:!1}),c.open().then(function(){return Mn(c,u,p,_)})):Lt(w)}return b._promise(u,function(w,T){return F(function(){return Ge.trans=b,_(w,T,b)})}).then(function(w){if(u==="readwrite")try{b.idbtrans.commit()}catch{}return u==="readonly"?w:b._completion.then(function(){return w})})}}var zn="4.4.7",Jt="\uFFFF",Xt=-1/0,An="Invalid key provided. Keys must be of type string, number, Date or Array<string | number | Date>.",Ki="String expected.",Ko=1e3,Zr="__dbnames",ol="readonly",al="readwrite";function Mr(c,u){return c?u?function(){return c.apply(this,arguments)&&u.apply(this,arguments)}:c:u}var af={type:3,lower:-1/0,lowerOpen:!1,upper:[[]],upperOpen:!1};function Yo(c){return typeof c=="string"&&!/\./.test(c)?function(u){return u[c]===void 0&&c in u&&(u=le(u),delete u[c]),u}:function(u){return u}}function cf(){throw Fe.Type("Entity instances must never be new:ed. Instances are generated by the framework bypassing the constructor.")}function Vt(c,u){try{var p=lf(c),_=lf(u);if(p!==_)return p==="Array"?1:_==="Array"?-1:p==="binary"?1:_==="binary"?-1:p==="string"?1:_==="string"?-1:p==="Date"?1:_!=="Date"?NaN:-1;switch(p){case"number":case"Date":case"string":return c>u?1:c<u?-1:0;case"binary":return s0(uf(c),uf(u));case"Array":return r0(c,u)}}catch{}return NaN}function r0(c,u){for(var p=c.length,_=u.length,b=p<_?p:_,w=0;w<b;++w){var T=Vt(c[w],u[w]);if(T!==0)return T}return p===_?0:p<_?-1:1}function s0(c,u){for(var p=c.length,_=u.length,b=p<_?p:_,w=0;w<b;++w)if(c[w]!==u[w])return c[w]<u[w]?-1:1;return p===_?0:p<_?-1:1}function lf(c){var u=typeof c;if(u!=="object")return u;if(ArrayBuffer.isView(c))return"binary";var p=we(c);return p==="ArrayBuffer"?"binary":p}function uf(c){return c instanceof Uint8Array?c:ArrayBuffer.isView(c)?new Uint8Array(c.buffer,c.byteOffset,c.byteLength):new Uint8Array(c)}function jo(c,u,p){var _=c.schema.yProps;return _?(u&&p.numFailures>0&&(u=u.filter(function(b,w){return!p.failures[w]})),Promise.all(_.map(function(b){var w=b.updatesTable;return u?c.db.table(w).where("k").anyOf(u).delete():c.db.table(w).clear()})).then(function(){return p})):p}var eo=(function(){function c(u){this["@@propmod"]=u}return c.prototype.execute=function(u){var p,_=this["@@propmod"];if(_.add!==void 0){var b=_.add;if(o(b))return n(n([],o(u)?u:[],!0),b,!0).sort();if(typeof b=="number")return(Number(u)||0)+b;if(typeof b=="bigint")try{return BigInt(u)+b}catch{return BigInt(0)+b}throw new TypeError("Invalid term ".concat(b))}if(_.remove!==void 0){var w=_.remove;if(o(w))return o(u)?u.filter(function(D){return!w.includes(D)}).sort():[];if(typeof w=="number")return Number(u)-w;if(typeof w=="bigint")try{return BigInt(u)-w}catch{return BigInt(0)-w}throw new TypeError("Invalid subtrahend ".concat(w))}var T=(p=_.replacePrefix)===null||p===void 0?void 0:p[0];return T&&typeof u=="string"&&u.startsWith(T)?_.replacePrefix[1]+u.substring(T.length):u},c})();function hf(c,u){for(var p=s(u),_=p.length,b=!1,w=0;w<_;++w){var T=p[w],D=u[T],N=E(c,T);D instanceof eo?(k(c,T,D.execute(N)),b=!0):N!==D&&(k(c,T,D),b=!0)}return b}var ff=(function(){function c(){}return c.prototype._trans=function(u,p,_){var b=this._tx||Ge.trans,w=this.name,T=_e&&typeof console<"u"&&console.createTask&&console.createTask("Dexie: ".concat(u==="readonly"?"read":"write"," ").concat(this.name));function D(K,te,se){if(!se.schema[w])throw new Fe.NotFound("Table "+w+" not part of transaction");return p(se.idbtrans,se)}var N=yi();try{var z=b&&b.db._novip===this.db._novip?b===Ge.trans?b._promise(u,D,_):F(function(){return b._promise(u,D,_)},{trans:b,transless:Ge.transless||Ge}):Mn(this.db,u,[this.name],D);return T&&(z._consoleTask=T,z=z.catch(function(K){return console.trace(K),Lt(K)})),z}finally{N&&L()}},c.prototype.get=function(u,p){var _=this;return u&&u.constructor===Object?this.where(u).first(p):u==null?Lt(new Fe.Type("Invalid argument to Table.get()")):this._trans("readonly",function(b){return _.core.get({trans:b,key:u}).then(function(w){return _.hook.reading.fire(w)})}).then(p)},c.prototype.where=function(u){if(typeof u=="string")return new this.db.WhereClause(this,u);if(o(u))return new this.db.WhereClause(this,"[".concat(u.join("+"),"]"));var p=s(u);if(p.length===1)return this.where(p[0]).equals(u[p[0]]);var _=this.schema.indexes.concat(this.schema.primKey).filter(function(K){if(K.compound&&p.every(function(se){return K.keyPath.indexOf(se)>=0})){for(var te=0;te<p.length;++te)if(p.indexOf(K.keyPath[te])===-1)return!1;return!0}return!1}).sort(function(K,te){return K.keyPath.length-te.keyPath.length})[0];if(_&&this.db._maxKey!==Jt){var b=_.keyPath.slice(0,p.length);return this.where(b).equals(b.map(function(K){return u[K]}))}!_&&_e&&console.warn("The query ".concat(JSON.stringify(u)," on ").concat(this.name," would benefit from a ")+"compound index [".concat(p.join("+"),"]"));var w=this.schema.idxByName;function T(K,te){return Vt(K,te)===0}var D=p.reduce(function(K,te){var se=K[0],ve=K[1],Y=w[te],Q=u[te];return[se||Y,se||!Y?Mr(ve,Y&&Y.multi?function(he){var ue=E(he,te);return o(ue)&&ue.some(function(Me){return T(Q,Me)})}:function(he){return T(Q,E(he,te))}):ve]},[null,null]),N=D[0],z=D[1];return N?this.where(N.name).equals(u[N.keyPath]).filter(z):_?this.filter(z):this.where(p).equals("")},c.prototype.filter=function(u){return this.toCollection().and(u)},c.prototype.count=function(u){return this.toCollection().count(u)},c.prototype.offset=function(u){return this.toCollection().offset(u)},c.prototype.limit=function(u){return this.toCollection().limit(u)},c.prototype.each=function(u){return this.toCollection().each(u)},c.prototype.toArray=function(u){return this.toCollection().toArray(u)},c.prototype.toCollection=function(){return new this.db.Collection(new this.db.WhereClause(this))},c.prototype.orderBy=function(u){return new this.db.Collection(new this.db.WhereClause(this,o(u)?"[".concat(u.join("+"),"]"):u))},c.prototype.reverse=function(){return this.toCollection().reverse()},c.prototype.mapToClass=function(u){var p=this,_=p.db,b=p.name;this.schema.mappedClass=u,u.prototype instanceof cf&&(u=(function(N){e(z,N);function z(){return N!==null&&N.apply(this,arguments)||this}return Object.defineProperty(z.prototype,"db",{get:function(){return _},enumerable:!1,configurable:!0}),z.prototype.table=function(){return b},z})(u));for(var w=new Set,T=u.prototype;T;T=l(T))Object.getOwnPropertyNames(T).forEach(function(N){return w.add(N)});var D=function(N){if(!N)return N;var z=Object.create(u.prototype);for(var K in N)if(!w.has(K))try{z[K]=N[K]}catch{}return z};return this.schema.readHook&&this.hook.reading.unsubscribe(this.schema.readHook),this.schema.readHook=D,this.hook("reading",D),u},c.prototype.defineClass=function(){function u(p){a(this,p)}return this.mapToClass(u)},c.prototype.add=function(u,p){var _=this,b=this.schema.primKey,w=b.auto,T=b.keyPath,D=u;return T&&w&&(D=Yo(T)(u)),this._trans("readwrite",function(N){return _.core.mutate({trans:N,type:"add",keys:p!=null?[p]:null,values:[D]})}).then(function(N){return N.numFailures?Oe.reject(N.failures[0]):N.lastResult}).then(function(N){if(T)try{k(u,T,N)}catch{}return N})},c.prototype.upsert=function(u,p){var _=this,b=this.schema.primKey.keyPath;return this._trans("readwrite",function(w){return _.core.get({trans:w,key:u}).then(function(T){var D=T??{};return hf(D,p),b&&k(D,b,u),_.core.mutate({trans:w,type:"put",values:[D],keys:[u],upsert:!0,updates:{keys:[u],changeSpecs:[p]}}).then(function(N){return N.numFailures?Oe.reject(N.failures[0]):!!T})})})},c.prototype.update=function(u,p){if(typeof u=="object"&&!o(u)){var _=E(u,this.schema.primKey.keyPath);return _===void 0?Lt(new Fe.InvalidArgument("Given object does not contain its primary key")):this.where(":id").equals(_).modify(p)}else return this.where(":id").equals(u).modify(p)},c.prototype.put=function(u,p){var _=this,b=this.schema.primKey,w=b.auto,T=b.keyPath,D=u;return T&&w&&(D=Yo(T)(u)),this._trans("readwrite",function(N){return _.core.mutate({trans:N,type:"put",values:[D],keys:p!=null?[p]:null})}).then(function(N){return N.numFailures?Oe.reject(N.failures[0]):N.lastResult}).then(function(N){if(T)try{k(u,T,N)}catch{}return N})},c.prototype.delete=function(u){var p=this;return this._trans("readwrite",function(_){return p.core.mutate({trans:_,type:"delete",keys:[u]}).then(function(b){return jo(p,[u],b)}).then(function(b){return b.numFailures?Oe.reject(b.failures[0]):void 0})})},c.prototype.clear=function(){var u=this;return this._trans("readwrite",function(p){return u.core.mutate({trans:p,type:"deleteRange",range:af}).then(function(_){return jo(u,null,_)})}).then(function(p){return p.numFailures?Oe.reject(p.failures[0]):void 0})},c.prototype.bulkGet=function(u){var p=this;return this._trans("readonly",function(_){return p.core.getMany({keys:u,trans:_}).then(function(b){return b.map(function(w){return p.hook.reading.fire(w)})})})},c.prototype.bulkAdd=function(u,p,_){var b=this,w=Array.isArray(p)?p:void 0;_=_||(w?void 0:p);var T=_?_.allKeys:void 0;return this._trans("readwrite",function(D){var N=b.schema.primKey,z=N.auto,K=N.keyPath;if(K&&w)throw new Fe.InvalidArgument("bulkAdd(): keys argument invalid on tables with inbound keys");if(w&&w.length!==u.length)throw new Fe.InvalidArgument("Arguments objects and keys must have the same length");var te=u.length,se=K&&z?u.map(Yo(K)):u;return b.core.mutate({trans:D,type:"add",keys:w,values:se,wantResults:T}).then(function(ve){var Y=ve.numFailures,Q=ve.results,he=ve.lastResult,ue=ve.failures,Me=T?Q:he;if(Y===0)return Me;throw new it("".concat(b.name,".bulkAdd(): ").concat(Y," of ").concat(te," operations failed"),ue)})})},c.prototype.bulkPut=function(u,p,_){var b=this,w=Array.isArray(p)?p:void 0;_=_||(w?void 0:p);var T=_?_.allKeys:void 0;return this._trans("readwrite",function(D){var N=b.schema.primKey,z=N.auto,K=N.keyPath;if(K&&w)throw new Fe.InvalidArgument("bulkPut(): keys argument invalid on tables with inbound keys");if(w&&w.length!==u.length)throw new Fe.InvalidArgument("Arguments objects and keys must have the same length");var te=u.length,se=K&&z?u.map(Yo(K)):u;return b.core.mutate({trans:D,type:"put",keys:w,values:se,wantResults:T}).then(function(ve){var Y=ve.numFailures,Q=ve.results,he=ve.lastResult,ue=ve.failures,Me=T?Q:he;if(Y===0)return Me;throw new it("".concat(b.name,".bulkPut(): ").concat(Y," of ").concat(te," operations failed"),ue)})})},c.prototype.bulkUpdate=function(u){var p=this,_=u.map(function(T){return T.key}),b=u.map(function(T){return T.changes}),w=[];return this._trans("readwrite",function(T){var D=p.core;return D.getMany({trans:T,keys:_,cache:"clone"}).then(function(N){var z=D.schema.primaryKey,K=z.outbound,te=z.extractKey,se=[],ve=[];u.forEach(function(Q,he){var ue=Q.key,Me=Q.changes,ye=N[he];if(ye){for(var fe=0,ge=Object.keys(Me);fe<ge.length;fe++){var We=ge[fe];k(ye,We,Me[We])}if(!K&&Vt(te(ye),ue)!==0)throw new Fe.Constraint("Cannot update primary key in bulkUpdate()");w.push(he),se.push(ue),ve.push(ye)}});var Y=se.length;return D.mutate({trans:T,type:"put",keys:se,values:ve,updates:{keys:_,changeSpecs:b}}).then(function(Q){var he=Q.numFailures,ue=Q.failures;if(he===0)return Y;for(var Me=0,ye=Object.keys(ue);Me<ye.length;Me++){var fe=ye[Me],ge=w[Number(fe)];if(ge!=null){var We=ue[fe];delete ue[fe],ue[ge]=We}}throw new it("".concat(p.name,".bulkUpdate(): ").concat(he," of ").concat(Y," operations failed"),ue)})})})},c.prototype.bulkDelete=function(u){var p=this,_=u.length;return this._trans("readwrite",function(b){return p.core.mutate({trans:b,type:"delete",keys:u}).then(function(w){return jo(p,u,w)})}).then(function(b){var w=b.numFailures,T=b.lastResult,D=b.failures;if(w===0)return T;throw new it("".concat(p.name,".bulkDelete(): ").concat(w," of ").concat(_," operations failed"),D)})},c})();function to(c){var u={},p=function(D,N){if(N){for(var z=arguments.length,K=new Array(z-1);--z;)K[z-1]=arguments[z];return u[D].subscribe.apply(null,K),c}else if(typeof D=="string")return u[D]};p.addEventType=w;for(var _=1,b=arguments.length;_<b;++_)w(arguments[_]);return p;function w(D,N,z){if(typeof D=="object")return T(D);N||(N=dt),z||(z=j);var K={subscribers:[],fire:z,subscribe:function(te){K.subscribers.indexOf(te)===-1&&(K.subscribers.push(te),K.fire=N(K.fire,te))},unsubscribe:function(te){K.subscribers=K.subscribers.filter(function(se){return se!==te}),K.fire=K.subscribers.reduce(N,z)}};return u[D]=p[D]=K,K}function T(D){s(D).forEach(function(N){var z=D[N];if(o(z))w(N,D[N][0],D[N][1]);else if(z==="asap")var K=w(N,Te,function(){for(var se=arguments.length,ve=new Array(se);se--;)ve[se]=arguments[se];K.subscribers.forEach(function(Y){B(function(){Y.apply(null,ve)})})});else throw new Fe.InvalidArgument("Invalid event config")})}}function no(c,u){return M(u).from({prototype:c}),u}function o0(c){return no(ff.prototype,function(p,_,b){this.db=c,this._tx=b,this.name=p,this.schema=_,this.hook=c._allTables[p]?c._allTables[p].hook:to(null,{creating:[nt,j],reading:[Re,Te],updating:[je,j],deleting:[Ve,j]})})}function Jr(c,u){return!(c.filter||c.algorithm||c.or)&&(u?c.justLimit:!c.replayFilter)}function cl(c,u){c.filter=Mr(c.filter,u)}function ll(c,u,p){var _=c.replayFilter;c.replayFilter=_?function(){return Mr(_(),u())}:u,c.justLimit=p&&!_}function a0(c,u){c.isMatch=Mr(c.isMatch,u)}function Zo(c,u){if(c.isPrimKey)return u.primaryKey;var p=u.getIndexByKeyPath(c.index);if(!p)throw new Fe.Schema("KeyPath "+c.index+" on object store "+u.name+" is not indexed");return p}function df(c,u,p){var _=Zo(c,u.schema);return u.openCursor({trans:p,values:!c.keysOnly,reverse:c.dir==="prev",unique:!!c.unique,query:{index:_,range:c.range}})}function Jo(c,u,p,_){var b=c.replayFilter?Mr(c.filter,c.replayFilter()):c.filter;if(c.or){var w={},T=function(D,N,z){if(!b||b(N,z,function(se){return N.stop(se)},function(se){return N.fail(se)})){var K=N.primaryKey,te=""+K;te==="[object ArrayBuffer]"&&(te=""+new Uint8Array(K)),f(w,te)||(w[te]=!0,u(D,N,z))}};return Promise.all([c.or._iterate(T,p),pf(df(c,_,p),c.algorithm,T,!c.keysOnly&&c.valueMapper)])}else return pf(df(c,_,p),Mr(c.algorithm,b),u,!c.keysOnly&&c.valueMapper)}function pf(c,u,p,_){var b=_?function(T,D,N){return p(_(T),D,N)}:p,w=Ue(b);return c.then(function(T){if(T)return T.start(function(){var D=function(){return T.continue()};(!u||u(T,function(N){return D=N},function(N){T.stop(N),D=j},function(N){T.fail(N),D=j}))&&w(T.value,T,function(N){return D=N}),D()})})}var c0=(function(){function c(){}return c.prototype._read=function(u,p){var _=this._ctx;return _.error?_.table._trans(null,Lt.bind(null,_.error)):_.table._trans("readonly",u).then(p)},c.prototype._write=function(u){var p=this._ctx;return p.error?p.table._trans(null,Lt.bind(null,p.error)):p.table._trans("readwrite",u,"locked")},c.prototype._addAlgorithm=function(u){var p=this._ctx;p.algorithm=Mr(p.algorithm,u)},c.prototype._iterate=function(u,p){return Jo(this._ctx,u,p,this._ctx.table.core)},c.prototype.clone=function(u){var p=Object.create(this.constructor.prototype),_=Object.create(this._ctx);return u&&a(_,u),p._ctx=_,p},c.prototype.raw=function(){return this._ctx.valueMapper=null,this},c.prototype.each=function(u){var p=this._ctx;return this._read(function(_){return Jo(p,u,_,p.table.core)})},c.prototype.count=function(u){var p=this;return this._read(function(_){var b=p._ctx,w=b.table.core;if(Jr(b,!0))return w.count({trans:_,query:{index:Zo(b,w.schema),range:b.range}}).then(function(D){return Math.min(D,b.limit)});var T=0;return Jo(b,function(){return++T,!1},_,w).then(function(){return T})}).then(u)},c.prototype.sortBy=function(u,p){var _=u.split(".").reverse(),b=_[0],w=_.length-1;function T(z,K){return K?T(z[_[K]],K-1):z[b]}var D=this._ctx.dir==="next"?1:-1;function N(z,K){var te=T(z,w),se=T(K,w);return Vt(te,se)*D}return this.toArray(function(z){return z.slice().sort(N)}).then(p)},c.prototype.toArray=function(u){var p=this;return this._read(function(_){var b=p._ctx;if(Jr(b,!0)&&b.limit>0){var w=b.valueMapper,T=Zo(b,b.table.core.schema);return b.table.core.query({trans:_,limit:b.limit,values:!0,direction:b.dir==="prev"?"prev":void 0,query:{index:T,range:b.range}}).then(function(N){var z=N.result;return w?z.map(w):z})}else{var D=[];return Jo(b,function(N){return D.push(N)},_,b.table.core).then(function(){return D})}},u)},c.prototype.offset=function(u){var p=this._ctx;return u<=0?this:(p.offset+=u,Jr(p)?ll(p,function(){var _=u;return function(b,w){return _===0?!0:_===1?(--_,!1):(w(function(){b.advance(_),_=0}),!1)}}):ll(p,function(){var _=u;return function(){return--_<0}}),this)},c.prototype.limit=function(u){return this._ctx.limit=Math.min(this._ctx.limit,u),ll(this._ctx,function(){var p=u;return function(_,b,w){return--p<=0&&b(w),p>=0}},!0),this},c.prototype.until=function(u,p){return cl(this._ctx,function(_,b,w){return u(_.value)?(b(w),p):!0}),this},c.prototype.first=function(u){return this.limit(1).toArray(function(p){return p[0]}).then(u)},c.prototype.last=function(u){return this.reverse().first(u)},c.prototype.filter=function(u){return cl(this._ctx,function(p){return u(p.value)}),a0(this._ctx,u),this},c.prototype.and=function(u){return this.filter(u)},c.prototype.or=function(u){return new this.db.WhereClause(this._ctx.table,u,this)},c.prototype.reverse=function(){return this._ctx.dir=this._ctx.dir==="prev"?"next":"prev",this._ondirectionchange&&this._ondirectionchange(this._ctx.dir),this},c.prototype.desc=function(){return this.reverse()},c.prototype.eachKey=function(u){var p=this._ctx;return p.keysOnly=!p.isMatch,this.each(function(_,b){u(b.key,b)})},c.prototype.eachUniqueKey=function(u){return this._ctx.unique="unique",this.eachKey(u)},c.prototype.eachPrimaryKey=function(u){var p=this._ctx;return p.keysOnly=!p.isMatch,this.each(function(_,b){u(b.primaryKey,b)})},c.prototype.keys=function(u){var p=this._ctx;p.keysOnly=!p.isMatch;var _=[];return this.each(function(b,w){_.push(w.key)}).then(function(){return _}).then(u)},c.prototype.primaryKeys=function(u){var p=this._ctx;if(Jr(p,!0)&&p.limit>0)return this._read(function(b){var w=Zo(p,p.table.core.schema);return p.table.core.query({trans:b,values:!1,limit:p.limit,direction:p.dir==="prev"?"prev":void 0,query:{index:w,range:p.range}})}).then(function(b){var w=b.result;return w}).then(u);p.keysOnly=!p.isMatch;var _=[];return this.each(function(b,w){_.push(w.primaryKey)}).then(function(){return _}).then(u)},c.prototype.uniqueKeys=function(u){return this._ctx.unique="unique",this.keys(u)},c.prototype.firstKey=function(u){return this.limit(1).keys(function(p){return p[0]}).then(u)},c.prototype.lastKey=function(u){return this.reverse().firstKey(u)},c.prototype.distinct=function(){var u=this._ctx,p=u.index&&u.table.schema.idxByName[u.index];if(!p||!p.multi)return this;var _={};return cl(this._ctx,function(b){var w=b.primaryKey.toString(),T=f(_,w);return _[w]=!0,!T}),this},c.prototype.modify=function(u){var p=this,_=this._ctx;return this._write(function(b){var w;typeof u=="function"?w=u:w=function(ue){return hf(ue,u)};var T=_.table.core,D=T.schema.primaryKey,N=D.outbound,z=D.extractKey,K=200,te=p.db._options.modifyChunkSize;te&&(typeof te=="object"?K=te[T.name]||te["*"]||200:K=te);var se=[],ve=0,Y=[],Q=function(ue,Me){var ye=Me.failures,fe=Me.numFailures;ve+=ue-fe;for(var ge=0,We=s(ye);ge<We.length;ge++){var ke=We[ge];se.push(ye[ke])}},he=u===mf;return p.clone().primaryKeys().then(function(ue){var Me=Jr(_)&&_.limit===1/0&&(typeof u!="function"||he)&&{index:_.index,range:_.range},ye=function(fe){var ge=Math.min(K,ue.length-fe),We=ue.slice(fe,fe+ge);return(he?Promise.resolve([]):T.getMany({trans:b,keys:We,cache:"immutable"})).then(function(ke){var He=[],rt=[],zt=N?[]:null,ct=he?We:[];if(!he)for(var st=0;st<ge;++st){var St=ke[st],Tt={value:le(St),primKey:ue[fe+st]};w.call(Tt,Tt.value,Tt)!==!1&&(Tt.value==null?ct.push(ue[fe+st]):!N&&Vt(z(St),z(Tt.value))!==0?(ct.push(ue[fe+st]),He.push(Tt.value)):(rt.push(Tt.value),N&&zt.push(ue[fe+st])))}return Promise.resolve(He.length>0&&T.mutate({trans:b,type:"add",values:He}).then(function(tn){for(var lt in tn.failures)ct.splice(parseInt(lt),1);Q(He.length,tn)})).then(function(){return(rt.length>0||Me&&typeof u=="object")&&T.mutate({trans:b,type:"put",keys:zt,values:rt,criteria:Me,changeSpec:typeof u!="function"&&u,isAdditionalChunk:fe>0}).then(function(tn){return Q(rt.length,tn)})}).then(function(){return(ct.length>0||Me&&he)&&T.mutate({trans:b,type:"delete",keys:ct,criteria:Me,isAdditionalChunk:fe>0}).then(function(tn){return jo(_.table,ct,tn)}).then(function(tn){return Q(ct.length,tn)})}).then(function(){return ue.length>fe+ge&&ye(fe+K)})})};return ye(0).then(function(){if(se.length>0)throw new hn("Error modifying one or more objects",se,ve,Y);return ue.length})})})},c.prototype.delete=function(){var u=this._ctx,p=u.range;return Jr(u)&&!u.table.schema.yProps&&(u.isPrimKey||p.type===3)?this._write(function(_){var b=u.table.core.schema.primaryKey,w=p;return u.table.core.count({trans:_,query:{index:b,range:w}}).then(function(T){return u.table.core.mutate({trans:_,type:"deleteRange",range:w}).then(function(D){var N=D.failures,z=D.numFailures;if(z)throw new hn("Could not delete some values",Object.keys(N).map(function(K){return N[K]}),T-z);return T-z})})}):this.modify(mf)},c})(),mf=function(c,u){return u.value=null};function l0(c){return no(c0.prototype,function(p,_){this.db=c;var b=af,w=null;if(_)try{b=_()}catch(z){w=z}var T=p._ctx,D=T.table,N=D.hook.reading.fire;this._ctx={table:D,index:T.index,isPrimKey:!T.index||D.schema.primKey.keyPath&&T.index===D.schema.primKey.name,range:b,keysOnly:!1,dir:"next",unique:"",algorithm:null,filter:null,replayFilter:null,justLimit:!0,isMatch:null,offset:0,limit:1/0,error:w,or:T.or,valueMapper:N!==Te?N:null}})}function u0(c,u){return c<u?-1:c===u?0:1}function h0(c,u){return c>u?-1:c===u?0:1}function Yn(c,u,p){var _=c instanceof vf?new c.Collection(c):c;return _._ctx.error=p?new p(u):new TypeError(u),_}function $r(c){var u=new c.Collection(c,function(){return gf("")});return u._addAlgorithm(function(){return!1}),u}function f0(c){return c==="next"?function(u){return u.toUpperCase()}:function(u){return u.toLowerCase()}}function d0(c){return c==="next"?function(u){return u.toLowerCase()}:function(u){return u.toUpperCase()}}function p0(c,u,p,_,b,w){for(var T=Math.min(c.length,_.length),D=-1,N=0;N<T;++N){var z=u[N];if(z!==_[N])return b(c[N],p[N])<0?c.substr(0,N)+p[N]+p.substr(N+1):b(c[N],_[N])<0?c.substr(0,N)+_[N]+p.substr(N+1):D>=0?c.substr(0,D)+u[D]+p.substr(D+1):null;b(c[N],z)<0&&(D=N)}return T<_.length&&w==="next"?c+p.substr(c.length):T<c.length&&w==="prev"?c.substr(0,p.length):D<0?null:c.substr(0,D)+_[D]+p.substr(D+1)}function $o(c,u,p,_){var b,w,T,D,N,z,K,te=p.length;if(!p.every(function(Q){return typeof Q=="string"}))return Yn(c,Ki);function se(Q){b=f0(Q),w=d0(Q),T=Q==="next"?u0:h0;var he=p.map(function(ue){return{lower:w(ue),upper:b(ue)}}).sort(function(ue,Me){return T(ue.lower,Me.lower)});D=he.map(function(ue){return ue.upper}),N=he.map(function(ue){return ue.lower}),z=Q,K=Q==="next"?"":_}se("next");var ve=new c.Collection(c,function(){return Yi(D[0],N[te-1]+_)});ve._ondirectionchange=function(Q){se(Q)};var Y=0;return ve._addAlgorithm(function(Q,he,ue){var Me=Q.key;if(typeof Me!="string")return!1;var ye=w(Me);if(u(ye,N,Y))return!0;for(var fe=null,ge=Y;ge<te;++ge){var We=p0(Me,ye,D[ge],N[ge],T,z);We===null&&fe===null?Y=ge+1:(fe===null||T(fe,We)>0)&&(fe=We)}return he(fe!==null?function(){Q.continue(fe+K)}:ue),!1}),ve}function Yi(c,u,p,_){return{type:2,lower:c,upper:u,lowerOpen:p,upperOpen:_}}function gf(c){return{type:1,lower:c,upper:c}}var vf=(function(){function c(){}return Object.defineProperty(c.prototype,"Collection",{get:function(){return this._ctx.table.db.Collection},enumerable:!1,configurable:!0}),c.prototype.between=function(u,p,_,b){_=_!==!1,b=b===!0;try{return this._cmp(u,p)>0||this._cmp(u,p)===0&&(_||b)&&!(_&&b)?$r(this):new this.Collection(this,function(){return Yi(u,p,!_,!b)})}catch{return Yn(this,An)}},c.prototype.equals=function(u){return u==null?Yn(this,An):new this.Collection(this,function(){return gf(u)})},c.prototype.above=function(u){return u==null?Yn(this,An):new this.Collection(this,function(){return Yi(u,void 0,!0)})},c.prototype.aboveOrEqual=function(u){return u==null?Yn(this,An):new this.Collection(this,function(){return Yi(u,void 0,!1)})},c.prototype.below=function(u){return u==null?Yn(this,An):new this.Collection(this,function(){return Yi(void 0,u,!1,!0)})},c.prototype.belowOrEqual=function(u){return u==null?Yn(this,An):new this.Collection(this,function(){return Yi(void 0,u)})},c.prototype.startsWith=function(u){return typeof u!="string"?Yn(this,Ki):this.between(u,u+Jt,!0,!0)},c.prototype.startsWithIgnoreCase=function(u){return u===""?this.startsWith(u):$o(this,function(p,_){return p.indexOf(_[0])===0},[u],Jt)},c.prototype.equalsIgnoreCase=function(u){return $o(this,function(p,_){return p===_[0]},[u],"")},c.prototype.anyOfIgnoreCase=function(){var u=De.apply(Se,arguments);return u.length===0?$r(this):$o(this,function(p,_){return _.indexOf(p)!==-1},u,"")},c.prototype.startsWithAnyOfIgnoreCase=function(){var u=De.apply(Se,arguments);return u.length===0?$r(this):$o(this,function(p,_){return _.some(function(b){return p.indexOf(b)===0})},u,Jt)},c.prototype.anyOf=function(){var u=this,p=De.apply(Se,arguments),_=this._cmp;try{p.sort(_)}catch{return Yn(this,An)}if(p.length===0)return $r(this);var b=new this.Collection(this,function(){return Yi(p[0],p[p.length-1])});b._ondirectionchange=function(T){_=T==="next"?u._ascending:u._descending,p.sort(_)};var w=0;return b._addAlgorithm(function(T,D,N){for(var z=T.key;_(z,p[w])>0;)if(++w,w===p.length)return D(N),!1;return _(z,p[w])===0?!0:(D(function(){T.continue(p[w])}),!1)}),b},c.prototype.notEqual=function(u){return this.inAnyRange([[Xt,u],[u,this.db._maxKey]],{includeLowers:!1,includeUppers:!1})},c.prototype.noneOf=function(){var u=De.apply(Se,arguments);if(u.length===0)return new this.Collection(this);try{u.sort(this._ascending)}catch{return Yn(this,An)}var p=u.reduce(function(_,b){return _?_.concat([[_[_.length-1][1],b]]):[[Xt,b]]},null);return p.push([u[u.length-1],this.db._maxKey]),this.inAnyRange(p,{includeLowers:!1,includeUppers:!1})},c.prototype.inAnyRange=function(u,p){var _=this,b=this._cmp,w=this._ascending,T=this._descending,D=this._min,N=this._max;if(u.length===0)return $r(this);if(!u.every(function(ge){return ge[0]!==void 0&&ge[1]!==void 0&&w(ge[0],ge[1])<=0}))return Yn(this,"First argument to inAnyRange() must be an Array of two-value Arrays [lower,upper] where upper must not be lower than lower",Fe.InvalidArgument);var z=!p||p.includeLowers!==!1,K=p&&p.includeUppers===!0;function te(ge,We){for(var ke=0,He=ge.length;ke<He;++ke){var rt=ge[ke];if(b(We[0],rt[1])<0&&b(We[1],rt[0])>0){rt[0]=D(rt[0],We[0]),rt[1]=N(rt[1],We[1]);break}}return ke===He&&ge.push(We),ge}var se=w;function ve(ge,We){return se(ge[0],We[0])}var Y;try{Y=u.reduce(te,[]),Y.sort(ve)}catch{return Yn(this,An)}var Q=0,he=K?function(ge){return w(ge,Y[Q][1])>0}:function(ge){return w(ge,Y[Q][1])>=0},ue=z?function(ge){return T(ge,Y[Q][0])>0}:function(ge){return T(ge,Y[Q][0])>=0};function Me(ge){return!he(ge)&&!ue(ge)}var ye=he,fe=new this.Collection(this,function(){return Yi(Y[0][0],Y[Y.length-1][1],!z,!K)});return fe._ondirectionchange=function(ge){ge==="next"?(ye=he,se=w):(ye=ue,se=T),Y.sort(ve)},fe._addAlgorithm(function(ge,We,ke){for(var He=ge.key;ye(He);)if(++Q,Q===Y.length)return We(ke),!1;return Me(He)?!0:(_._cmp(He,Y[Q][1])===0||_._cmp(He,Y[Q][0])===0||We(function(){se===w?ge.continue(Y[Q][0]):ge.continue(Y[Q][1])}),!1)}),fe},c.prototype.startsWithAnyOf=function(){var u=De.apply(Se,arguments);return u.every(function(p){return typeof p=="string"})?u.length===0?$r(this):this.inAnyRange(u.map(function(p){return[p,p+Jt]})):Yn(this,"startsWithAnyOf() only works with strings")},c})();function m0(c){return no(vf.prototype,function(p,_,b){if(this.db=c,this._ctx={table:p,index:_===":id"?null:_,or:b},this._cmp=this._ascending=Vt,this._descending=function(w,T){return Vt(T,w)},this._max=function(w,T){return Vt(w,T)>0?w:T},this._min=function(w,T){return Vt(w,T)<0?w:T},this._IDBKeyRange=c._deps.IDBKeyRange,!this._IDBKeyRange)throw new Fe.MissingAPI})}function li(c){return Ue(function(u){return io(u),c(u.target.error),!1})}function io(c){c.stopPropagation&&c.stopPropagation(),c.preventDefault&&c.preventDefault()}var Qo="storagemutated",ul="x-storagemutated-1",ji=to(null,Qo),g0=(function(){function c(){}return c.prototype._lock=function(){return C(!Ge.global),++this._reculock,this._reculock===1&&!Ge.global&&(Ge.lockOwnerFor=this),this},c.prototype._unlock=function(){if(C(!Ge.global),--this._reculock===0)for(Ge.global||(Ge.lockOwnerFor=null);this._blockedFuncs.length>0&&!this._locked();){var u=this._blockedFuncs.shift();try{Pt(u[1],u[0])}catch{}}return this},c.prototype._locked=function(){return this._reculock&&Ge.lockOwnerFor!==this},c.prototype.create=function(u){var p=this;if(!this.mode)return this;var _=this.db.idbdb,b=this.db._state.dbOpenError;if(C(!this.idbtrans),!u&&!_)switch(b&&b.name){case"DatabaseClosedError":throw new Fe.DatabaseClosed(b);case"MissingAPIError":throw new Fe.MissingAPI(b.message,b);default:throw new Fe.OpenFailed(b)}if(!this.active)throw new Fe.TransactionInactive;return C(this._completion._state===null),u=this.idbtrans=u||(this.db.core?this.db.core.transaction(this.storeNames,this.mode,{durability:this.chromeTransactionDurability}):_.transaction(this.storeNames,this.mode,{durability:this.chromeTransactionDurability})),u.onerror=Ue(function(w){io(w),p._reject(u.error)}),u.onabort=Ue(function(w){io(w),p.active&&p._reject(new Fe.Abort(u.error)),p.active=!1,p.on("abort").fire(w)}),u.oncomplete=Ue(function(){p.active=!1,p._resolve(),"mutatedParts"in u&&ji.storagemutated.fire(u.mutatedParts)}),this},c.prototype._promise=function(u,p,_){var b=this;if(u==="readwrite"&&this.mode!=="readwrite")return Lt(new Fe.ReadOnly("Transaction is readonly"));if(!this.active)return Lt(new Fe.TransactionInactive);if(this._locked())return new Oe(function(T,D){b._blockedFuncs.push([function(){b._promise(u,p,_).then(T,D)},Ge])});if(_)return F(function(){var T=new Oe(function(D,N){b._lock();var z=p(D,N,b);z&&z.then&&z.then(D,N)});return T.finally(function(){return b._unlock()}),T._lib=!0,T});var w=new Oe(function(T,D){var N=p(T,D,b);N&&N.then&&N.then(T,D)});return w._lib=!0,w},c.prototype._root=function(){return this.parent?this.parent._root():this},c.prototype.waitFor=function(u){var p=this._root(),_=Oe.resolve(u);if(p._waitingFor)p._waitingFor=p._waitingFor.then(function(){return _});else{p._waitingFor=_,p._waitingQueue=[];var b=p.idbtrans.objectStore(p.storeNames[0]);(function T(){for(++p._spinCount;p._waitingQueue.length;)p._waitingQueue.shift()();p._waitingFor&&(b.get(-1/0).onsuccess=T)})()}var w=p._waitingFor;return new Oe(function(T,D){_.then(function(N){return p._waitingQueue.push(Ue(T.bind(null,N)))},function(N){return p._waitingQueue.push(Ue(D.bind(null,N)))}).finally(function(){p._waitingFor===w&&(p._waitingFor=null)})})},c.prototype.abort=function(){this.active&&(this.active=!1,this.idbtrans&&this.idbtrans.abort(),this._reject(new Fe.Abort))},c.prototype.table=function(u){var p=this._memoizedTables||(this._memoizedTables={});if(f(p,u))return p[u];var _=this.schema[u];if(!_)throw new Fe.NotFound("Table "+u+" not part of transaction");var b=new this.db.Table(u,_,this);return b.core=this.db.core.table(u),p[u]=b,b},c})();function v0(c){return no(g0.prototype,function(p,_,b,w,T){var D=this;p!=="readonly"&&_.forEach(function(N){var z,K=(z=b[N])===null||z===void 0?void 0:z.yProps;K&&(_=_.concat(K.map(function(te){return te.updatesTable})))}),this.db=c,this.mode=p,this.storeNames=_,this.schema=b,this.chromeTransactionDurability=w,this.idbtrans=null,this.on=to(this,"complete","error","abort"),this.parent=T||null,this.active=!0,this._reculock=0,this._blockedFuncs=[],this._resolve=null,this._reject=null,this._waitingFor=null,this._waitingQueue=null,this._spinCount=0,this._completion=new Oe(function(N,z){D._resolve=N,D._reject=z}),this._completion.then(function(){D.active=!1,D.on.complete.fire()},function(N){var z=D.active;return D.active=!1,D.on.error.fire(N),D.parent?D.parent._reject(N):z&&D.idbtrans&&D.idbtrans.abort(),Lt(N)})})}function hl(c,u,p,_,b,w,T,D){return{name:c,keyPath:u,unique:p,multi:_,auto:b,compound:w,src:(p&&!T?"&":"")+(_?"*":"")+(b?"++":"")+yf(u),type:D}}function yf(c){return typeof c=="string"?c:c?"["+[].join.call(c,"+")+"]":""}function fl(c,u,p){return{name:c,primKey:u,indexes:p,mappedClass:null,idxByName:O(p,function(_){return[_.name,_]})}}function y0(c){return c.length===1?c[0]:c}var ro=function(c){try{return c.only([[]]),ro=function(){return[[]]},[[]]}catch{return ro=function(){return Jt},Jt}};function dl(c){return c==null?function(){}:typeof c=="string"?_0(c):function(u){return E(u,c)}}function _0(c){var u=c.split(".");return u.length===1?function(p){return p[c]}:function(p){return E(p,c)}}function _f(c){return[].slice.call(c)}var x0=0;function so(c){return c==null?":id":typeof c=="string"?c:"[".concat(c.join("+"),"]")}function b0(c,u,p){function _(se,ve){var Y=_f(se.objectStoreNames),Q=Y.length>0?ve.objectStore(Y[0]):{};return{schema:{name:se.name,tables:Y.map(function(he){return ve.objectStore(he)}).map(function(he){var ue=he.keyPath,Me=he.autoIncrement,ye=o(ue),fe=ue==null,ge={},We={name:he.name,primaryKey:{name:null,isPrimaryKey:!0,outbound:fe,compound:ye,keyPath:ue,autoIncrement:Me,unique:!0,extractKey:dl(ue)},indexes:_f(he.indexNames).map(function(ke){return he.index(ke)}).map(function(ke){var He=ke.name,rt=ke.unique,zt=ke.multiEntry,ct=ke.keyPath,st=o(ct),St={name:He,compound:st,keyPath:ct,unique:rt,multiEntry:zt,extractKey:dl(ct)};return ge[so(ct)]=St,St}),getIndexByKeyPath:function(ke){return ge[so(ke)]}};return ge[":id"]=We.primaryKey,ue!=null&&(ge[so(ue)]=We.primaryKey),We})},hasGetAll:Y.length>0&&"getAll"in Q&&!(typeof navigator<"u"&&/Safari/.test(navigator.userAgent)&&!/(Chrome\/|Edge\/)/.test(navigator.userAgent)&&[].concat(navigator.userAgent.match(/Safari\/(\d*)/))[1]<604),hasIdb3Features:"getAllRecords"in Q}}function b(se){if(se.type===3)return null;if(se.type===4)throw new Error("Cannot convert never type to IDBKeyRange");var ve=se.lower,Y=se.upper,Q=se.lowerOpen,he=se.upperOpen,ue=ve===void 0?Y===void 0?null:u.upperBound(Y,!!he):Y===void 0?u.lowerBound(ve,!!Q):u.bound(ve,Y,!!Q,!!he);return ue}function w(se){var ve=se.name;function Y(ue){var Me=ue.trans,ye=ue.type,fe=ue.keys,ge=ue.values,We=ue.range;return new Promise(function(ke,He){ke=Ue(ke);var rt=Me.objectStore(ve),zt=rt.keyPath==null,ct=ye==="put"||ye==="add";if(!ct&&ye!=="delete"&&ye!=="deleteRange")throw new Error("Invalid operation type: "+ye);var st=(fe||ge||{length:1}).length;if(fe&&ge&&fe.length!==ge.length)throw new Error("Given keys array must have same length as given values array.");if(st===0)return ke({numFailures:0,failures:{},results:[],lastResult:void 0});var St,Tt=[],tn=[],lt=0,mn=function(En){++lt,io(En)};if(ye==="deleteRange"){if(We.type===4)return ke({numFailures:lt,failures:tn,results:[],lastResult:void 0});We.type===3?Tt.push(St=rt.clear()):Tt.push(St=rt.delete(b(We)))}else{var ei=ct?zt?[ge,fe]:[ge,null]:[fe,null],On=ei[0],Ar=ei[1];if(ct)for(var Pn=0;Pn<st;++Pn)Tt.push(St=Ar&&Ar[Pn]!==void 0?rt[ye](On[Pn],Ar[Pn]):rt[ye](On[Pn])),St.onerror=mn;else for(var Pn=0;Pn<st;++Pn)Tt.push(St=rt[ye](On[Pn])),St.onerror=mn}var ti=function(En){var Er=En.target.result;Tt.forEach(function(ui,ha){return ui.error!=null&&(tn[ha]=ui.error)}),ke({numFailures:lt,failures:tn,results:ye==="delete"?fe:Tt.map(function(ui){return ui.result}),lastResult:Er})};St.onerror=function(En){mn(En),ti(En)},St.onsuccess=ti})}function Q(ue){var Me=ue.trans,ye=ue.values,fe=ue.query,ge=ue.reverse,We=ue.unique;return new Promise(function(ke,He){ke=Ue(ke);var rt=fe.index,zt=fe.range,ct=Me.objectStore(ve),st=rt.isPrimaryKey?ct:ct.index(rt.name),St=ge?We?"prevunique":"prev":We?"nextunique":"next",Tt=ye||!("openKeyCursor"in st)?st.openCursor(b(zt),St):st.openKeyCursor(b(zt),St);Tt.onerror=li(He),Tt.onsuccess=Ue(function(tn){var lt=Tt.result;if(!lt){ke(null);return}lt.___id=++x0,lt.done=!1;var mn=lt.continue.bind(lt),ei=lt.continuePrimaryKey;ei&&(ei=ei.bind(lt));var On=lt.advance.bind(lt),Ar=function(){throw new Error("Cursor not started")},Pn=function(){throw new Error("Cursor not stopped")};lt.trans=Me,lt.stop=lt.continue=lt.continuePrimaryKey=lt.advance=Ar,lt.fail=Ue(He),lt.next=function(){var ti=this,En=1;return this.start(function(){return En--?ti.continue():ti.stop()}).then(function(){return ti})},lt.start=function(ti){var En=new Promise(function(ui,ha){ui=Ue(ui),Tt.onerror=li(ha),lt.fail=ha,lt.stop=function(lv){lt.stop=lt.continue=lt.continuePrimaryKey=lt.advance=Pn,ui(lv)}}),Er=function(){if(Tt.result)try{ti()}catch(ui){lt.fail(ui)}else lt.done=!0,lt.start=function(){throw new Error("Cursor behind last entry")},lt.stop()};return Tt.onsuccess=Ue(function(ui){Tt.onsuccess=Er,Er()}),lt.continue=mn,lt.continuePrimaryKey=ei,lt.advance=On,Er(),En},ke(lt)},He)})}function he(ue,Me){return function(ye){return new Promise(function(fe,ge){var We;fe=Ue(fe);var ke=ye.trans,He=ye.values,rt=ye.limit,zt=ye.query,ct=(We=ye.direction)!==null&&We!==void 0?We:"next",st=rt===1/0?void 0:rt,St=zt.index,Tt=zt.range,tn=ke.objectStore(ve),lt=St.isPrimaryKey?tn:tn.index(St.name),mn=b(Tt);if(rt===0)return fe({result:[]});if(Me){var ei={query:mn,count:st,direction:ct},On=He?lt.getAll(ei):lt.getAllKeys(ei);On.onsuccess=function(En){return fe({result:En.target.result})},On.onerror=li(ge)}else if(ue&&ct==="next"){var On=He?lt.getAll(mn,st):lt.getAllKeys(mn,st);On.onsuccess=function(Er){return fe({result:Er.target.result})},On.onerror=li(ge)}else{var Ar=0,Pn=He||!("openKeyCursor"in lt)?lt.openCursor(mn,ct):lt.openKeyCursor(mn,ct),ti=[];Pn.onsuccess=function(){var En=Pn.result;if(!En)return fe({result:ti});if(ti.push(He?En.value:En.primaryKey),++Ar===rt)return fe({result:ti});En.continue()},Pn.onerror=li(ge)}})}}return{name:ve,schema:se,mutate:Y,getMany:function(ue){var Me=ue.trans,ye=ue.keys;return new Promise(function(fe,ge){fe=Ue(fe);for(var We=Me.objectStore(ve),ke=ye.length,He=new Array(ke),rt=0,zt=0,ct,st=function(lt){var mn=lt.target;(He[mn._pos]=mn.result)!=null,++zt===rt&&fe(He)},St=li(ge),Tt=0;Tt<ke;++Tt){var tn=ye[Tt];tn!=null&&(ct=We.get(ye[Tt]),ct._pos=Tt,ct.onsuccess=st,ct.onerror=St,++rt)}rt===0&&fe(He)})},get:function(ue){var Me=ue.trans,ye=ue.key;return new Promise(function(fe,ge){fe=Ue(fe);var We=Me.objectStore(ve),ke=We.get(ye);ke.onsuccess=function(He){return fe(He.target.result)},ke.onerror=li(ge)})},query:he(N,z),openCursor:Q,count:function(ue){var Me=ue.query,ye=ue.trans,fe=Me.index,ge=Me.range;return new Promise(function(We,ke){var He=ye.objectStore(ve),rt=fe.isPrimaryKey?He:He.index(fe.name),zt=b(ge),ct=zt?rt.count(zt):rt.count();ct.onsuccess=Ue(function(st){return We(st.target.result)}),ct.onerror=li(ke)})}}}var T=_(c,p),D=T.schema,N=T.hasGetAll,z=T.hasIdb3Features,K=D.tables.map(function(se){return w(se)}),te={};return K.forEach(function(se){return te[se.name]=se}),{stack:"dbcore",transaction:c.transaction.bind(c),table:function(se){var ve=te[se];if(!ve)throw new Error("Table '".concat(se,"' not found"));return te[se]},MIN_KEY:-1/0,MAX_KEY:ro(u),schema:D}}function M0(c,u){return u.reduce(function(p,_){var b=_.create;return t(t({},p),b(p))},c)}function S0(c,u,p,_){var b=p.IDBKeyRange;p.indexedDB;var w=M0(b0(u,b,_),c.dbcore);return{dbcore:w}}function ea(c,u){var p=u.db,_=S0(c._middlewares,p,c._deps,u);c.core=_.dbcore,c.tables.forEach(function(b){var w=b.name;c.core.schema.tables.some(function(T){return T.name===w})&&(b.core=c.core.table(w),c[w]instanceof c.Table&&(c[w].core=b.core))})}function ta(c,u,p,_){p.forEach(function(b){var w=_[b];u.forEach(function(T){var D=y(T,b);(!D||"value"in D&&D.value===void 0)&&(T===c.Transaction.prototype||T instanceof c.Transaction?v(T,b,{get:function(){return this.table(b)},set:function(N){m(this,b,{value:N,writable:!0,configurable:!0,enumerable:!0})}}):T[b]=new c.Table(b,w))})})}function pl(c,u){u.forEach(function(p){for(var _ in p)p[_]instanceof c.Table&&delete p[_]})}function w0(c,u){return c._cfg.version-u._cfg.version}function A0(c,u,p,_){var b=c._dbSchema;p.objectStoreNames.contains("$meta")&&!b.$meta&&(b.$meta=fl("$meta",bf("")[0],[]),c._storeNames.push("$meta"));var w=c._createTransaction("readwrite",c._storeNames,b);w.create(p),w._completion.catch(_);var T=w._reject.bind(w),D=Ge.transless||Ge;F(function(){if(Ge.trans=w,Ge.transless=D,u===0)s(b).forEach(function(N){gl(p,N,b[N].primKey,b[N].indexes)}),ea(c,p),Oe.follow(function(){return c.on.populate.fire(w)}).catch(T);else return ea(c,p),T0(c,w,u).then(function(N){return R0(c,N,w,p)}).catch(T)})}function E0(c,u){xf(c._dbSchema,u),u.db.version%10===0&&!u.objectStoreNames.contains("$meta")&&u.db.createObjectStore("$meta").add(Math.ceil(u.db.version/10-1),"version");var p=ia(c,c.idbdb,u);ra(c,c._dbSchema,u);for(var _=ml(p,c._dbSchema),b=function(z){if(z.change.length||z.recreate)return console.warn("Unable to patch indexes of table ".concat(z.name," because it has changes on the type of index or primary key.")),{value:void 0};var K=u.objectStore(z.name);z.add.forEach(function(te){_e&&console.debug("Dexie upgrade patch: Creating missing index ".concat(z.name,".").concat(te.src)),na(K,te)})},w=0,T=_.change;w<T.length;w++){var D=T[w],N=b(D);if(typeof N=="object")return N.value}}function T0(c,u,p){return u.storeNames.includes("$meta")?u.table("$meta").get("version").then(function(_){return _??p}):Oe.resolve(p)}function R0(c,u,p,_){var b=[],w=c._versions,T=c._dbSchema=ia(c,c.idbdb,_),D=w.filter(function(z){return z._cfg.version>=u});if(D.length===0)return Oe.resolve();D.forEach(function(z){b.push(function(){var K=T,te=z._cfg.dbschema;ra(c,K,_),ra(c,te,_),T=c._dbSchema=te;var se=ml(K,te);se.add.forEach(function(Me){gl(_,Me[0],Me[1].primKey,Me[1].indexes)}),se.change.forEach(function(Me){if(Me.recreate)throw new Fe.Upgrade("Not yet support for changing primary key");var ye=_.objectStore(Me.name);Me.add.forEach(function(fe){return na(ye,fe)}),Me.change.forEach(function(fe){ye.deleteIndex(fe.name),na(ye,fe)}),Me.del.forEach(function(fe){return ye.deleteIndex(fe)})});var ve=z._cfg.contentUpgrade;if(ve&&z._cfg.version>u){ea(c,_),p._memoizedTables={};var Y=I(te);se.del.forEach(function(Me){Y[Me]=K[Me]}),pl(c,[c.Transaction.prototype]),ta(c,[c.Transaction.prototype],s(Y),Y),p.schema=Y;var Q=tt(ve);Q&&X();var he,ue=Oe.follow(function(){if(he=ve(p),he&&Q){var Me=ae.bind(null,null);he.then(Me,Me)}});return he&&typeof he.then=="function"?Oe.resolve(he):ue.then(function(){return he})}}),b.push(function(K){var te=z._cfg.dbschema;C0(te,K),pl(c,[c.Transaction.prototype]),ta(c,[c.Transaction.prototype],c._storeNames,c._dbSchema),p.schema=c._dbSchema}),b.push(function(K){c.idbdb.objectStoreNames.contains("$meta")&&(Math.ceil(c.idbdb.version/10)===z._cfg.version?(c.idbdb.deleteObjectStore("$meta"),delete c._dbSchema.$meta,c._storeNames=c._storeNames.filter(function(te){return te!=="$meta"})):K.objectStore("$meta").put(z._cfg.version,"version"))})});function N(){return b.length?Oe.resolve(b.shift()(p.idbtrans)).then(N):Oe.resolve()}return N().then(function(){xf(T,_)})}function ml(c,u){var p={del:[],add:[],change:[]},_;for(_ in c)u[_]||p.del.push(_);for(_ in u){var b=c[_],w=u[_];if(!b)p.add.push([_,w]);else{var T={name:_,def:w,recreate:!1,del:[],add:[],change:[]};if(""+(b.primKey.keyPath||"")!=""+(w.primKey.keyPath||"")||b.primKey.auto!==w.primKey.auto)T.recreate=!0,p.change.push(T);else{var D=b.idxByName,N=w.idxByName,z=void 0;for(z in D)N[z]||T.del.push(z);for(z in N){var K=D[z],te=N[z];K?K.src!==te.src&&T.change.push(te):T.add.push(te)}(T.del.length>0||T.add.length>0||T.change.length>0)&&p.change.push(T)}}}return p}function gl(c,u,p,_){var b=c.db.createObjectStore(u,p.keyPath?{keyPath:p.keyPath,autoIncrement:p.auto}:{autoIncrement:p.auto});return _.forEach(function(w){return na(b,w)}),b}function xf(c,u){s(c).forEach(function(p){u.db.objectStoreNames.contains(p)||(_e&&console.debug("Dexie: Creating missing table",p),gl(u,p,c[p].primKey,c[p].indexes))})}function C0(c,u){[].slice.call(u.db.objectStoreNames).forEach(function(p){return c[p]==null&&u.db.deleteObjectStore(p)})}function na(c,u){c.createIndex(u.name,u.keyPath,{unique:u.unique,multiEntry:u.multi})}function ia(c,u,p){var _={},b=A(u.objectStoreNames,0);return b.forEach(function(w){for(var T=p.objectStore(w),D=T.keyPath,N=hl(yf(D),D||"",!0,!1,!!T.autoIncrement,D&&typeof D!="string",!0),z=[],K=0;K<T.indexNames.length;++K){var te=T.index(T.indexNames[K]);D=te.keyPath;var se=hl(te.name,D,!!te.unique,!!te.multiEntry,!1,D&&typeof D!="string",!1);z.push(se)}_[w]=fl(w,N,z)}),_}function P0(c,u,p){c.verno=u.version/10;var _=c._dbSchema=ia(c,u,p);c._storeNames=A(u.objectStoreNames,0),ta(c,[c._allTables],s(_),_)}function I0(c,u){var p=ia(c,c.idbdb,u),_=ml(p,c._dbSchema);return!(_.add.length||_.change.some(function(b){return b.add.length||b.change.length}))}function ra(c,u,p){for(var _=p.db.objectStoreNames,b=0;b<_.length;++b){var w=_[b],T=p.objectStore(w);c._hasGetAll="getAll"in T;for(var D=0;D<T.indexNames.length;++D){var N=T.indexNames[D],z=T.index(N).keyPath,K=typeof z=="string"?z:"["+A(z).join("+")+"]";if(u[w]){var te=u[w].idxByName[K];te&&(te.name=N,delete u[w].idxByName[K],u[w].idxByName[N]=te)}}}typeof navigator<"u"&&/Safari/.test(navigator.userAgent)&&!/(Chrome\/|Edge\/)/.test(navigator.userAgent)&&r.WorkerGlobalScope&&r instanceof r.WorkerGlobalScope&&[].concat(navigator.userAgent.match(/Safari\/(\d*)/))[1]<604&&(c._hasGetAll=!1)}function bf(c){return c.split(",").map(function(u,p){var _,b=u.split(":"),w=(_=b[1])===null||_===void 0?void 0:_.trim();u=b[0].trim();var T=u.replace(/([&*]|\+\+)/g,""),D=/^\[/.test(T)?T.match(/^\[(.*)\]$/)[1].split("+"):T;return hl(T,D||null,/\&/.test(u),/\*/.test(u),/\+\+/.test(u),o(D),p===0,w)})}var L0=(function(){function c(){}return c.prototype._createTableSchema=function(u,p,_){return fl(u,p,_)},c.prototype._parseIndexSyntax=function(u){return bf(u)},c.prototype._parseStoresSpec=function(u,p){var _=this;s(u).forEach(function(b){if(u[b]!==null){var w=_._parseIndexSyntax(u[b]),T=w.shift();if(!T)throw new Fe.Schema("Invalid schema for table "+b+": "+u[b]);if(T.unique=!0,T.multi)throw new Fe.Schema("Primary key cannot be multiEntry*");w.forEach(function(N){if(N.auto)throw new Fe.Schema("Only primary key can be marked as autoIncrement (++)");if(!N.keyPath)throw new Fe.Schema("Index must have a name and cannot be an empty string")});var D=_._createTableSchema(b,T,w);p[b]=D}})},c.prototype.stores=function(u){var p=this.db;this._cfg.storesSource=this._cfg.storesSource?a(this._cfg.storesSource,u):u;var _=p._versions,b={},w={};return _.forEach(function(T){a(b,T._cfg.storesSource),w=T._cfg.dbschema={},T._parseStoresSpec(b,w)}),p._dbSchema=w,pl(p,[p._allTables,p,p.Transaction.prototype]),ta(p,[p._allTables,p,p.Transaction.prototype,this._cfg.tables],s(w),w),p._storeNames=s(w),this},c.prototype.upgrade=function(u){return this._cfg.contentUpgrade=Rt(this._cfg.contentUpgrade||j,u),this},c})();function D0(c){return no(L0.prototype,function(p){this.db=c,this._cfg={version:p,storesSource:null,dbschema:{},tables:{},contentUpgrade:null}})}var oo=N0();function N0(){if(typeof FinalizationRegistry<"u"&&typeof WeakRef<"u"){var c=new Set,u=new FinalizationRegistry(function(T){c.delete(T)}),p=function(){return Array.from(c).map(function(T){return T.deref()}).filter(function(T){return T!==void 0})},_=function(T){var D=new WeakRef(T._novip);if(c.add(D),u.register(T._novip,D,D),c.size>T._options.maxConnections){var N=c.values().next().value;c.delete(N),u.unregister(N)}},b=function(T){if(T)for(var D=c.values(),N=D.next();!N.done;){var z=N.value;if(z.deref()===T._novip){c.delete(z),u.unregister(z);return}N=D.next()}};return{toArray:p,add:_,remove:b}}else{var w=[],p=function(){return w},_=function(z){w.push(z._novip)},b=function(z){if(z){var K=w.indexOf(z._novip);K!==-1&&w.splice(K,1)}};return{toArray:p,add:_,remove:b}}}function vl(c,u){var p=c._dbNamesDB;return p||(p=c._dbNamesDB=new Ei(Zr,{addons:[],indexedDB:c,IDBKeyRange:u}),p.version(1).stores({dbnames:"name"})),p.table("dbnames")}function yl(c){return c&&typeof c.databases=="function"}function O0(c){var u=c.indexedDB,p=c.IDBKeyRange;return yl(u)?Promise.resolve(u.databases()).then(function(_){return _.map(function(b){return b.name}).filter(function(b){return b!==Zr})}):vl(u,p).toCollection().primaryKeys()}function U0(c,u){var p=c.indexedDB,_=c.IDBKeyRange;!yl(p)&&u!==Zr&&vl(p,_).put({name:u}).catch(j)}function F0(c,u){var p=c.indexedDB,_=c.IDBKeyRange;!yl(p)&&u!==Zr&&vl(p,_).delete(u).catch(j)}function _l(c){return F(function(){return Ge.letThrough=!0,c()})}function B0(){var c=!navigator.userAgentData&&/Safari\//.test(navigator.userAgent)&&!/Chrom(e|ium)\//.test(navigator.userAgent);if(!c||!indexedDB.databases)return Promise.resolve();var u;return new Promise(function(p){var _=function(){return indexedDB.databases().finally(p)};u=setInterval(_,100),_()}).finally(function(){return clearInterval(u)})}var xl;function bl(c){return!("from"in c)}var Cn=function(c,u){if(this)a(this,arguments.length?{d:1,from:c,to:arguments.length>1?u:c}:{d:0});else{var p=new Cn;return c&&"d"in c&&a(p,c),p}};d(Cn.prototype,(xl={add:function(c){return co(this,c),this},addKey:function(c){return ao(this,c,c),this},addKeys:function(c){var u=this;return c.forEach(function(p){return ao(u,p,p)}),this},hasKey:function(c){var u=sa(this).next(c).value;return u&&Vt(u.from,c)<=0&&Vt(u.to,c)>=0}},xl[Ee]=function(){return sa(this)},xl));function ao(c,u,p){var _=Vt(u,p);if(!isNaN(_)){if(_>0)throw RangeError();if(bl(c))return a(c,{from:u,to:p,d:1});var b=c.l,w=c.r;if(Vt(p,c.from)<0)return b?ao(b,u,p):c.l={from:u,to:p,d:1,l:null,r:null},Sf(c);if(Vt(u,c.to)>0)return w?ao(w,u,p):c.r={from:u,to:p,d:1,l:null,r:null},Sf(c);Vt(u,c.from)<0&&(c.from=u,c.l=null,c.d=w?w.d+1:1),Vt(p,c.to)>0&&(c.to=p,c.r=null,c.d=c.l?c.l.d+1:1);var T=!c.r;b&&!c.l&&co(c,b),w&&T&&co(c,w)}}function co(c,u){function p(_,b){var w=b.from,T=b.to,D=b.l,N=b.r;ao(_,w,T),D&&p(_,D),N&&p(_,N)}bl(u)||p(c,u)}function Mf(c,u){var p=sa(u),_=p.next();if(_.done)return!1;for(var b=_.value,w=sa(c),T=w.next(b.from),D=T.value;!_.done&&!T.done;){if(Vt(D.from,b.to)<=0&&Vt(D.to,b.from)>=0)return!0;Vt(b.from,D.from)<0?b=(_=p.next(D.from)).value:D=(T=w.next(b.from)).value}return!1}function sa(c){var u=bl(c)?null:{s:0,n:c};return{next:function(p){for(var _=arguments.length>0;u;)switch(u.s){case 0:if(u.s=1,_)for(;u.n.l&&Vt(p,u.n.from)<0;)u={up:u,n:u.n.l,s:1};else for(;u.n.l;)u={up:u,n:u.n.l,s:1};case 1:if(u.s=2,!_||Vt(p,u.n.to)<=0)return{value:u.n,done:!1};case 2:if(u.n.r){u.s=3,u={up:u,n:u.n.r,s:0};continue}case 3:u=u.up}return{done:!0}}}}function Sf(c){var u,p,_=(((u=c.r)===null||u===void 0?void 0:u.d)||0)-(((p=c.l)===null||p===void 0?void 0:p.d)||0),b=_>1?"r":_<-1?"l":"";if(b){var w=b==="r"?"l":"r",T=t({},c),D=c[b];c.from=D.from,c.to=D.to,c[b]=D[b],T[b]=D[w],c[w]=T,T.d=wf(T)}c.d=wf(c)}function wf(c){var u=c.r,p=c.l;return(u?p?Math.max(u.d,p.d):u.d:p?p.d:0)+1}function oa(c,u){return s(u).forEach(function(p){c[p]?co(c[p],u[p]):c[p]=$(u[p])}),c}function Ml(c,u){return c.all||u.all||Object.keys(c).some(function(p){return u[p]&&Mf(u[p],c[p])})}var Sr={},Sl={},wl=!1;function aa(c,u){oa(Sl,c),wl||(wl=!0,setTimeout(function(){wl=!1;var p=Sl;Sl={},Al(p,!1)},0))}function Al(c,u){u===void 0&&(u=!1);var p=new Set;if(c.all)for(var _=0,b=Object.values(Sr);_<b.length;_++){var w=b[_];Af(w,c,p,u)}else for(var T in c){var D=/^idb\:\/\/(.*)\/(.*)\//.exec(T);if(D){var N=D[1],z=D[2],w=Sr["idb://".concat(N,"/").concat(z)];w&&Af(w,c,p,u)}}p.forEach(function(K){return K()})}function Af(c,u,p,_){for(var b=[],w=0,T=Object.entries(c.queries.query);w<T.length;w++){for(var D=T[w],N=D[0],z=D[1],K=[],te=0,se=z;te<se.length;te++){var ve=se[te];Ml(u,ve.obsSet)?ve.subscribers.forEach(function(ue){return p.add(ue)}):_&&K.push(ve)}_&&b.push([N,K])}if(_)for(var Y=0,Q=b;Y<Q.length;Y++){var he=Q[Y],N=he[0],K=he[1];c.queries.query[N]=K}}function k0(c){var u=c._state,p=c._deps.indexedDB;if(u.isBeingOpened||c.idbdb)return u.dbReadyPromise.then(function(){return u.dbOpenError?Lt(u.dbOpenError):c});u.isBeingOpened=!0,u.dbOpenError=null,u.openComplete=!1;var _=u.openCanceller,b=Math.round(c.verno*10),w=!1;function T(){if(u.openCanceller!==_)throw new Fe.DatabaseClosed("db.open() was cancelled")}var D=u.dbReadyResolve,N=null,z=!1,K=function(){return new Oe(function(se,ve){if(T(),!p)throw new Fe.MissingAPI;var Y=c.name,Q=u.autoSchema||!b?p.open(Y):p.open(Y,b);if(!Q)throw new Fe.MissingAPI;Q.onerror=li(ve),Q.onblocked=Ue(c._fireOnBlocked),Q.onupgradeneeded=Ue(function(he){if(N=Q.transaction,u.autoSchema&&!c._options.allowEmptyDB){Q.onerror=io,N.abort(),Q.result.close();var ue=p.deleteDatabase(Y);ue.onsuccess=ue.onerror=Ue(function(){ve(new Fe.NoSuchDatabase("Database ".concat(Y," doesnt exist")))})}else{N.onerror=li(ve);var Me=he.oldVersion>Math.pow(2,62)?0:he.oldVersion;z=Me<1,c.idbdb=Q.result,w&&E0(c,N),A0(c,Me/10,N,ve)}},ve),Q.onsuccess=Ue(function(){N=null;var he=c.idbdb=Q.result,ue=A(he.objectStoreNames);if(ue.length>0)try{var Me=he.transaction(y0(ue),"readonly");if(u.autoSchema)P0(c,he,Me);else if(ra(c,c._dbSchema,Me),!I0(c,Me)&&!w)return console.warn("Dexie SchemaDiff: Schema was extended without increasing the number passed to db.version(). Dexie will add missing parts and increment native version number to workaround this."),he.close(),b=he.version+1,w=!0,se(K());ea(c,Me)}catch{}oo.add(c),he.onversionchange=Ue(function(ye){u.vcFired=!0,c.on("versionchange").fire(ye)}),he.onclose=Ue(function(){c.close({disableAutoOpen:!1})}),z&&U0(c._deps,Y),se()},ve)}).catch(function(se){switch(se?.name){case"UnknownError":if(u.PR1398_maxLoop>0)return u.PR1398_maxLoop--,console.warn("Dexie: Workaround for Chrome UnknownError on open()"),K();break;case"VersionError":if(b>0)return b=0,K();break}return Oe.reject(se)})},te=typeof navigator<"u"&&!!p&&p===r.indexedDB;return Oe.race([_,(te?B0():Oe.resolve()).then(K)]).then(function(){return T(),u.onReadyBeingFired=[],Oe.resolve(_l(function(){return c.on.ready.fire(c.vip)})).then(function se(){if(u.onReadyBeingFired.length>0){var ve=u.onReadyBeingFired.reduce(Rt,j);return u.onReadyBeingFired=[],Oe.resolve(_l(function(){return ve(c.vip)})).then(se)}})}).finally(function(){u.openCanceller===_&&(u.onReadyBeingFired=null,u.isBeingOpened=!1)}).catch(function(se){u.dbOpenError=se;try{N&&N.abort()}catch{}return _===u.openCanceller&&c._close(),Lt(se)}).finally(function(){u.openComplete=!0,D()}).then(function(){if(z){var se={};c.tables.forEach(function(ve){ve.schema.indexes.forEach(function(Y){Y.name&&(se["idb://".concat(c.name,"/").concat(ve.name,"/").concat(Y.name)]=new Cn(-1/0,[[[]]]))}),se["idb://".concat(c.name,"/").concat(ve.name,"/")]=se["idb://".concat(c.name,"/").concat(ve.name,"/:dels")]=new Cn(-1/0,[[[]]])}),ji(Qo).fire(se),Al(se,!0)}return c})}function El(c){var u=function(T){return c.next(T)},p=function(T){return c.throw(T)},_=w(u),b=w(p);function w(T){return function(D){var N=T(D),z=N.value;return N.done?z:!z||typeof z.then!="function"?o(z)?Promise.all(z).then(_,b):_(z):z.then(_,b)}}return w(u)()}function z0(c,u,p){var _=arguments.length;if(_<2)throw new Fe.InvalidArgument("Too few arguments");for(var b=new Array(_-1);--_;)b[_-1]=arguments[_];p=b.pop();var w=q(b);return[c,w,p]}function Ef(c,u,p,_,b){return Oe.resolve().then(function(){var w=Ge.transless||Ge,T=c._createTransaction(u,p,c._dbSchema,_);T.explicit=!0;var D={trans:T,transless:w};if(_)T.idbtrans=_.idbtrans;else try{T.create(),T.idbtrans._explicit=!0,c._state.PR1398_maxLoop=3}catch(te){return te.name===yt.InvalidState&&c.isOpen()&&--c._state.PR1398_maxLoop>0?(console.warn("Dexie: Need to reopen db"),c.close({disableAutoOpen:!1}),c.open().then(function(){return Ef(c,u,p,null,b)})):Lt(te)}var N=tt(b);N&&X();var z,K=Oe.follow(function(){if(z=b.call(T,T),z)if(N){var te=ae.bind(null,null);z.then(te,te)}else typeof z.next=="function"&&typeof z.throw=="function"&&(z=El(z))},D);return(z&&typeof z.then=="function"?Oe.resolve(z).then(function(te){return T.active?te:Lt(new Fe.PrematureCommit("Transaction committed too early. See http://bit.ly/2kdckMn"))}):K.then(function(){return z})).then(function(te){return _&&T._resolve(),T._completion.then(function(){return te})}).catch(function(te){return T._reject(te),Lt(te)})})}function ca(c,u,p){for(var _=o(c)?c.slice():[c],b=0;b<p;++b)_.push(u);return _}function H0(c){return t(t({},c),{table:function(u){var p=c.table(u),_=p.schema,b=Object.create(null),w=[];function T(Q,he,ue){var Me=so(Q),ye=b[Me]=b[Me]||[],fe=Q==null?0:typeof Q=="string"?1:Q.length,ge=he>0,We=t(t({},ue),{name:ge?"".concat(Me,"(virtual-from:").concat(ue.name,")"):ue.name,lowLevelIndex:ue,isVirtual:ge,keyTail:he,keyLength:fe,extractKey:dl(Q),unique:!ge&&ue.unique});if(ye.push(We),We.isPrimaryKey||w.push(We),fe>1){var ke=fe===2?Q[0]:Q.slice(0,fe-1);T(ke,he+1,ue)}return ye.sort(function(He,rt){return He.keyTail-rt.keyTail}),We}var D=T(_.primaryKey.keyPath,0,_.primaryKey);b[":id"]=[D];for(var N=0,z=_.indexes;N<z.length;N++){var K=z[N];T(K.keyPath,0,K)}function te(Q){var he=b[so(Q)];return he&&he[0]}function se(Q,he){return{type:Q.type===1?2:Q.type,lower:ca(Q.lower,Q.lowerOpen?c.MAX_KEY:c.MIN_KEY,he),lowerOpen:!0,upper:ca(Q.upper,Q.upperOpen?c.MIN_KEY:c.MAX_KEY,he),upperOpen:!0}}function ve(Q){var he=Q.query.index;return he.isVirtual?t(t({},Q),{query:{index:he.lowLevelIndex,range:se(Q.query.range,he.keyTail)}}):Q}var Y=t(t({},p),{schema:t(t({},_),{primaryKey:D,indexes:w,getIndexByKeyPath:te}),count:function(Q){return p.count(ve(Q))},query:function(Q){return p.query(ve(Q))},openCursor:function(Q){var he=Q.query.index,ue=he.keyTail,Me=he.isVirtual,ye=he.keyLength;if(!Me)return p.openCursor(Q);function fe(ge){function We(He){He!=null?ge.continue(ca(He,Q.reverse?c.MAX_KEY:c.MIN_KEY,ue)):Q.unique?ge.continue(ge.key.slice(0,ye).concat(Q.reverse?c.MIN_KEY:c.MAX_KEY,ue)):ge.continue()}var ke=Object.create(ge,{continue:{value:We},continuePrimaryKey:{value:function(He,rt){ge.continuePrimaryKey(ca(He,c.MAX_KEY,ue),rt)}},primaryKey:{get:function(){return ge.primaryKey}},key:{get:function(){var He=ge.key;return ye===1?He[0]:He.slice(0,ye)}},value:{get:function(){return ge.value}}});return ke}return p.openCursor(ve(Q)).then(function(ge){return ge&&fe(ge)})}});return Y}})}var V0={stack:"dbcore",name:"VirtualIndexMiddleware",level:1,create:H0};function Tl(c,u,p,_){return p=p||{},_=_||"",s(c).forEach(function(b){if(!f(u,b))p[_+b]=void 0;else{var w=c[b],T=u[b];if(typeof w=="object"&&typeof T=="object"&&w&&T){var D=we(w),N=we(T);D!==N?p[_+b]=u[b]:D==="Object"?Tl(w,T,p,_+b+"."):w!==T&&(p[_+b]=u[b])}else w!==T&&(p[_+b]=u[b])}}),s(u).forEach(function(b){f(c,b)||(p[_+b]=u[b])}),p}function Rl(c,u){return u.type==="delete"?u.keys:u.keys||u.values.map(c.extractKey)}var G0={stack:"dbcore",name:"HooksMiddleware",level:2,create:function(c){return t(t({},c),{table:function(u){var p=c.table(u),_=p.schema.primaryKey,b=t(t({},p),{mutate:function(w){var T=Ge.trans,D=T.table(u).hook,N=D.deleting,z=D.creating,K=D.updating;switch(w.type){case"add":if(z.fire===j)break;return T._promise("readwrite",function(){return te(w)},!0);case"put":if(z.fire===j&&K.fire===j)break;return T._promise("readwrite",function(){return te(w)},!0);case"delete":if(N.fire===j)break;return T._promise("readwrite",function(){return te(w)},!0);case"deleteRange":if(N.fire===j)break;return T._promise("readwrite",function(){return se(w)},!0)}return p.mutate(w);function te(Y){var Q=Ge.trans,he=Y.keys||Rl(_,Y);if(!he)throw new Error("Keys missing");return Y=Y.type==="add"||Y.type==="put"?t(t({},Y),{keys:he}):t({},Y),Y.type!=="delete"&&(Y.values=n([],Y.values,!0)),Y.keys&&(Y.keys=n([],Y.keys,!0)),W0(p,Y,he).then(function(ue){var Me=he.map(function(ye,fe){var ge=ue[fe],We={onerror:null,onsuccess:null};if(Y.type==="delete")N.fire.call(We,ye,ge,Q);else if(Y.type==="add"||ge===void 0){var ke=z.fire.call(We,ye,Y.values[fe],Q);ye==null&&ke!=null&&(ye=ke,Y.keys[fe]=ye,_.outbound||k(Y.values[fe],_.keyPath,ye))}else{var He=Tl(ge,Y.values[fe]),rt=K.fire.call(We,He,ye,ge,Q);if(rt){var zt=Y.values[fe];Object.keys(rt).forEach(function(ct){f(zt,ct)?zt[ct]=rt[ct]:k(zt,ct,rt[ct])})}}return We});return p.mutate(Y).then(function(ye){for(var fe=ye.failures,ge=ye.results,We=ye.numFailures,ke=ye.lastResult,He=0;He<he.length;++He){var rt=ge?ge[He]:he[He],zt=Me[He];rt==null?zt.onerror&&zt.onerror(fe[He]):zt.onsuccess&&zt.onsuccess(Y.type==="put"&&ue[He]?Y.values[He]:rt)}return{failures:fe,results:ge,numFailures:We,lastResult:ke}}).catch(function(ye){return Me.forEach(function(fe){return fe.onerror&&fe.onerror(ye)}),Promise.reject(ye)})})}function se(Y){return ve(Y.trans,Y.range,1e4)}function ve(Y,Q,he){return p.query({trans:Y,values:!1,query:{index:_,range:Q},limit:he}).then(function(ue){var Me=ue.result;return te({type:"delete",keys:Me,trans:Y}).then(function(ye){return ye.numFailures>0?Promise.reject(ye.failures[0]):Me.length<he?{failures:[],numFailures:0,lastResult:void 0}:ve(Y,t(t({},Q),{lower:Me[Me.length-1],lowerOpen:!0}),he)})})}}});return b}})}};function W0(c,u,p){return u.type==="add"?Promise.resolve([]):c.getMany({trans:u.trans,keys:p,cache:"immutable"})}function Tf(c,u,p){try{if(!u||u.keys.length<c.length)return null;for(var _=[],b=0,w=0;b<u.keys.length&&w<c.length;++b)Vt(u.keys[b],c[w])===0&&(_.push(p?le(u.values[b]):u.values[b]),++w);return _.length===c.length?_:null}catch{return null}}var X0={stack:"dbcore",level:-1,create:function(c){return{table:function(u){var p=c.table(u);return t(t({},p),{getMany:function(_){if(!_.cache)return p.getMany(_);var b=Tf(_.keys,_.trans._cache,_.cache==="clone");return b?Oe.resolve(b):p.getMany(_).then(function(w){return _.trans._cache={keys:_.keys,values:_.cache==="clone"?le(w):w},w})},mutate:function(_){return _.type!=="add"&&(_.trans._cache=null),p.mutate(_)}})}}}};function Rf(c,u){return c.trans.mode==="readonly"&&!!c.subscr&&!c.trans.explicit&&c.trans.db._options.cache!=="disabled"&&!u.schema.primaryKey.outbound}function Cf(c,u){switch(c){case"query":return u.values&&!u.unique;case"get":return!1;case"getMany":return!1;case"count":return!1;case"openCursor":return!1}}var q0={stack:"dbcore",level:0,name:"Observability",create:function(c){var u=c.schema.name,p=new Cn(c.MIN_KEY,c.MAX_KEY);return t(t({},c),{transaction:function(_,b,w){if(Ge.subscr&&b!=="readonly")throw new Fe.ReadOnly("Readwrite transaction in liveQuery context. Querier source: ".concat(Ge.querier));return c.transaction(_,b,w)},table:function(_){var b=c.table(_),w=b.schema,T=w.primaryKey,D=w.indexes,N=T.extractKey,z=T.outbound,K=T.autoIncrement&&D.filter(function(Y){return Y.compound&&Y.keyPath.includes(T.keyPath)}),te=t(t({},b),{mutate:function(Y){var Q,he,ue=Y.trans,Me=Y.mutatedParts||(Y.mutatedParts={}),ye=function(St){var Tt="idb://".concat(u,"/").concat(_,"/").concat(St);return Me[Tt]||(Me[Tt]=new Cn)},fe=ye(""),ge=ye(":dels"),We=Y.type,ke=Y.type==="deleteRange"?[Y.range]:Y.type==="delete"?[Y.keys]:Y.values.length<50?[Rl(T,Y).filter(function(St){return St!=null}),Y.values]:[],He=ke[0],rt=ke[1],zt=Y.trans._cache;if(o(He)){fe.addKeys(He);var ct=We==="delete"||He.length===rt.length?Tf(He,zt):null;ct||ge.addKeys(He),(ct||rt)&&K0(ye,w,ct,rt)}else if(He){var st={from:(Q=He.lower)!==null&&Q!==void 0?Q:c.MIN_KEY,to:(he=He.upper)!==null&&he!==void 0?he:c.MAX_KEY};ge.add(st),fe.add(st)}else fe.add(p),ge.add(p),w.indexes.forEach(function(St){return ye(St.name).add(p)});return b.mutate(Y).then(function(St){return He&&(Y.type==="add"||Y.type==="put")&&(fe.addKeys(St.results),K&&K.forEach(function(Tt){for(var tn=Y.values.map(function(On){return Tt.extractKey(On)}),lt=Tt.keyPath.findIndex(function(On){return On===T.keyPath}),mn=0,ei=St.results.length;mn<ei;++mn)tn[mn][lt]=St.results[mn];ye(Tt.name).addKeys(tn)})),ue.mutatedParts=oa(ue.mutatedParts||{},Me),St})}}),se=function(Y){var Q,he,ue=Y.query,Me=ue.index,ye=ue.range;return[Me,new Cn((Q=ye.lower)!==null&&Q!==void 0?Q:c.MIN_KEY,(he=ye.upper)!==null&&he!==void 0?he:c.MAX_KEY)]},ve={get:function(Y){return[T,new Cn(Y.key)]},getMany:function(Y){return[T,new Cn().addKeys(Y.keys)]},count:se,query:se,openCursor:se};return s(ve).forEach(function(Y){te[Y]=function(Q){var he=Ge.subscr,ue=!!he,Me=Rf(Ge,b)&&Cf(Y,Q),ye=Me?Q.obsSet={}:he;if(ue){var fe=function(ct){var st="idb://".concat(u,"/").concat(_,"/").concat(ct);return ye[st]||(ye[st]=new Cn)},ge=fe(""),We=fe(":dels"),ke=ve[Y](Q),He=ke[0],rt=ke[1];if(Y==="query"&&He.isPrimaryKey&&!Q.values?We.add(rt):fe(He.name||"").add(rt),!He.isPrimaryKey)if(Y==="count")We.add(p);else{var zt=Y==="query"&&z&&Q.values&&b.query(t(t({},Q),{values:!1}));return b[Y].apply(this,arguments).then(function(ct){if(Y==="query"){if(z&&Q.values)return zt.then(function(tn){var lt=tn.result;return ge.addKeys(lt),ct});var st=Q.values?ct.result.map(N):ct.result;Q.values?ge.addKeys(st):We.addKeys(st)}else if(Y==="openCursor"){var St=ct,Tt=Q.values;return St&&Object.create(St,{key:{get:function(){return We.addKey(St.primaryKey),St.key}},primaryKey:{get:function(){var tn=St.primaryKey;return We.addKey(tn),tn}},value:{get:function(){return Tt&&ge.addKey(St.primaryKey),St.value}}})}return ct})}}return b[Y].apply(this,arguments)}}),te}})}};function K0(c,u,p,_){function b(w){var T=c(w.name||"");function D(z){return z!=null?w.extractKey(z):null}var N=function(z){return w.multiEntry&&o(z)?z.forEach(function(K){return T.addKey(K)}):T.addKey(z)};(p||_).forEach(function(z,K){var te=p&&D(p[K]),se=_&&D(_[K]);Vt(te,se)!==0&&(te!=null&&N(te),se!=null&&N(se))})}u.indexes.forEach(b)}function Pf(c,u,p){if(p.numFailures===0)return u;if(u.type==="deleteRange")return null;var _=u.keys?u.keys.length:"values"in u&&u.values?u.values.length:1;if(p.numFailures===_)return null;var b=t({},u);return o(b.keys)&&(b.keys=b.keys.filter(function(w,T){return!(T in p.failures)})),"values"in b&&o(b.values)&&(b.values=b.values.filter(function(w,T){return!(T in p.failures)})),b}function Y0(c,u){return u.lower===void 0?!0:u.lowerOpen?Vt(c,u.lower)>0:Vt(c,u.lower)>=0}function j0(c,u){return u.upper===void 0?!0:u.upperOpen?Vt(c,u.upper)<0:Vt(c,u.upper)<=0}function Cl(c,u){return Y0(c,u)&&j0(c,u)}function If(c,u,p,_,b,w){if(!p||p.length===0)return c;var T=u.query.index,D=T.multiEntry,N=u.query.range,z=_.schema.primaryKey,K=z.extractKey,te=T.extractKey,se=(T.lowLevelIndex||T).extractKey,ve=p.reduce(function(Q,he){var ue=Q,Me=[];if(he.type==="add"||he.type==="put")for(var ye=new Cn,fe=he.values.length-1;fe>=0;--fe){var ge=he.values[fe],We=K(ge);if(!ye.hasKey(We)){var ke=te(ge);(D&&o(ke)?ke.some(function(st){return Cl(st,N)}):Cl(ke,N))&&(ye.addKey(We),Me.push(ge))}}switch(he.type){case"add":{var He=new Cn().addKeys(u.values?Q.map(function(st){return K(st)}):Q);ue=Q.concat(u.values?Me.filter(function(st){var St=K(st);return He.hasKey(St)?!1:(He.addKey(St),!0)}):Me.map(function(st){return K(st)}).filter(function(st){return He.hasKey(st)?!1:(He.addKey(st),!0)}));break}case"put":{var rt=new Cn().addKeys(he.values.map(function(st){return K(st)}));ue=Q.filter(function(st){return!rt.hasKey(u.values?K(st):st)}).concat(u.values?Me:Me.map(function(st){return K(st)}));break}case"delete":var zt=new Cn().addKeys(he.keys);ue=Q.filter(function(st){return!zt.hasKey(u.values?K(st):st)});break;case"deleteRange":var ct=he.range;ue=Q.filter(function(st){return!Cl(K(st),ct)});break}return ue},c);if(ve===c)return c;var Y=function(Q,he){return Vt(se(Q),se(he))||Vt(K(Q),K(he))};return ve.sort(u.direction==="prev"||u.direction==="prevunique"?function(Q,he){return Y(he,Q)}:Y),u.limit&&u.limit<1/0&&(ve.length>u.limit?ve.length=u.limit:c.length===u.limit&&ve.length<u.limit&&(b.dirty=!0)),w?Object.freeze(ve):ve}function Lf(c,u){return Vt(c.lower,u.lower)===0&&Vt(c.upper,u.upper)===0&&!!c.lowerOpen==!!u.lowerOpen&&!!c.upperOpen==!!u.upperOpen}function Z0(c,u,p,_){if(c===void 0)return u!==void 0?-1:0;if(u===void 0)return 1;var b=Vt(c,u);if(b===0){if(p&&_)return 0;if(p)return 1;if(_)return-1}return b}function J0(c,u,p,_){if(c===void 0)return u!==void 0?1:0;if(u===void 0)return-1;var b=Vt(c,u);if(b===0){if(p&&_)return 0;if(p)return-1;if(_)return 1}return b}function $0(c,u){return Z0(c.lower,u.lower,c.lowerOpen,u.lowerOpen)<=0&&J0(c.upper,u.upper,c.upperOpen,u.upperOpen)>=0}function Q0(c,u,p,_){var b,w=Sr["idb://".concat(c,"/").concat(u)];if(!w)return[];var T=w.queries[p];if(!T)return[null,!1,w,null];var D=_.query?_.query.index.name:null,N=T[D||""];if(!N)return[null,!1,w,null];switch(p){case"query":var z=(b=_.direction)!==null&&b!==void 0?b:"next",K=N.find(function(ve){var Y;return ve.req.limit===_.limit&&ve.req.values===_.values&&((Y=ve.req.direction)!==null&&Y!==void 0?Y:"next")===z&&Lf(ve.req.query.range,_.query.range)});if(K)return[K,!0,w,N];var te=N.find(function(ve){var Y,Q="limit"in ve.req?ve.req.limit:1/0;return Q>=_.limit&&((Y=ve.req.direction)!==null&&Y!==void 0?Y:"next")===z&&(_.values?ve.req.values:!0)&&$0(ve.req.query.range,_.query.range)});return[te,!1,w,N];case"count":var se=N.find(function(ve){return Lf(ve.req.query.range,_.query.range)});return[se,!!se,w,N]}}function ev(c,u,p,_){c.subscribers.add(p),_.addEventListener("abort",function(){c.subscribers.delete(p),c.subscribers.size===0&&tv(c,u)})}function tv(c,u){setTimeout(function(){c.subscribers.size===0&&ee(u,c)},3e3)}var nv={stack:"dbcore",level:0,name:"Cache",create:function(c){var u=c.schema.name,p=t(t({},c),{transaction:function(_,b,w){var T=c.transaction(_,b,w);if(b==="readwrite"){var D=new AbortController,N=D.signal,z=function(K){return function(){if(D.abort(),b==="readwrite"){for(var te=new Set,se=0,ve=_;se<ve.length;se++){var Y=ve[se],Q=Sr["idb://".concat(u,"/").concat(Y)];if(Q){var he=c.table(Y),ue=Q.optimisticOps.filter(function(Tt){return Tt.trans===T});if(T._explicit&&K&&T.mutatedParts)for(var Me=0,ye=Object.values(Q.queries.query);Me<ye.length;Me++)for(var fe=ye[Me],ge=0,We=fe.slice();ge<We.length;ge++){var ke=We[ge];Ml(ke.obsSet,T.mutatedParts)&&(ee(fe,ke),ke.subscribers.forEach(function(Tt){return te.add(Tt)}))}else if(ue.length>0){Q.optimisticOps=Q.optimisticOps.filter(function(Tt){return Tt.trans!==T});for(var He=0,rt=Object.values(Q.queries.query);He<rt.length;He++)for(var fe=rt[He],zt=0,ct=fe.slice();zt<ct.length;zt++){var ke=ct[zt];if(ke.res!=null&&T.mutatedParts)if(K&&!ke.dirty){var st=Object.isFrozen(ke.res),St=If(ke.res,ke.req,ue,he,ke,st);ke.dirty?(ee(fe,ke),ke.subscribers.forEach(function(lt){return te.add(lt)})):St!==ke.res&&(ke.res=St,ke.promise=Oe.resolve({result:St}))}else ke.dirty&&ee(fe,ke),ke.subscribers.forEach(function(lt){return te.add(lt)})}}}}te.forEach(function(Tt){return Tt()})}}};T.addEventListener("abort",z(!1),{signal:N}),T.addEventListener("error",z(!1),{signal:N}),T.addEventListener("complete",z(!0),{signal:N})}return T},table:function(_){var b=c.table(_),w=b.schema.primaryKey,T=t(t({},b),{mutate:function(D){var N=Ge.trans;if(w.outbound||N.db._options.cache==="disabled"||N.explicit||N.idbtrans.mode!=="readwrite")return b.mutate(D);var z=Sr["idb://".concat(u,"/").concat(_)];if(!z)return b.mutate(D);var K=b.mutate(D);return(D.type==="add"||D.type==="put")&&(D.values.length>=50||Rl(w,D).some(function(te){return te==null}))?K.then(function(te){var se=t(t({},D),{values:D.values.map(function(Y,Q){var he;if(te.failures[Q])return Y;var ue=!((he=w.keyPath)===null||he===void 0)&&he.includes(".")?le(Y):t({},Y);return k(ue,w.keyPath,te.results[Q]),ue})}),ve=Pf(z,se,te);z.optimisticOps.push(ve),queueMicrotask(function(){return D.mutatedParts&&aa(D.mutatedParts)})}):(z.optimisticOps.push(D),D.mutatedParts&&aa(D.mutatedParts),K.then(function(te){if(te.numFailures>0){ee(z.optimisticOps,D);var se=Pf(z,D,te);se&&z.optimisticOps.push(se),D.mutatedParts&&aa(D.mutatedParts)}}),K.catch(function(){ee(z.optimisticOps,D),D.mutatedParts&&aa(D.mutatedParts)})),K},query:function(D){var N;if(!Rf(Ge,b)||!Cf("query",D))return b.query(D);var z=((N=Ge.trans)===null||N===void 0?void 0:N.db._options.cache)==="immutable",K=Ge,te=K.requery,se=K.signal,ve=Q0(u,_,"query",D),Y=ve[0],Q=ve[1],he=ve[2],ue=ve[3];if(Y&&Q)Y.obsSet=D.obsSet;else{var Me=b.query(D).then(function(ye){var fe=ye.result;if(Y&&(Y.res=fe),z){for(var ge=0,We=fe.length;ge<We;++ge)Object.freeze(fe[ge]);Object.freeze(fe)}return ye}).catch(function(ye){return ue&&Y&&ee(ue,Y),Promise.reject(ye)});Y={obsSet:D.obsSet,promise:Me,subscribers:new Set,type:"query",req:D,dirty:!1},ue?ue.push(Y):(ue=[Y],he||(he=Sr["idb://".concat(u,"/").concat(_)]={queries:{query:{},count:{}},objs:new Map,optimisticOps:[],unsignaledParts:{}}),he.queries.query[D.query.index.name||""]=ue)}return ev(Y,ue,te,se),Y.promise.then(function(ye){var fe=If(ye.result,D,he?.optimisticOps,b,Y,z);return{result:z?fe:le(fe)}})}});return T}});return p}};function la(c,u){return new Proxy(c,{get:function(p,_,b){return _==="db"?u:Reflect.get(p,_,b)}})}var Ei=(function(){function c(u,p){var _=this;this._middlewares={},this.verno=0;var b=c.dependencies;this._options=p=t({addons:c.addons,autoOpen:!0,indexedDB:b.indexedDB,IDBKeyRange:b.IDBKeyRange,cache:"cloned",maxConnections:Ko},p),this._deps={indexedDB:p.indexedDB,IDBKeyRange:p.IDBKeyRange};var w=p.addons;this._dbSchema={},this._versions=[],this._storeNames=[],this._allTables={},this.idbdb=null,this._novip=this;var T={dbOpenError:null,isBeingOpened:!1,onReadyBeingFired:null,openComplete:!1,dbReadyResolve:j,dbReadyPromise:null,cancelOpen:j,openCanceller:null,autoSchema:!0,PR1398_maxLoop:3,autoOpen:p.autoOpen};T.dbReadyPromise=new Oe(function(N){T.dbReadyResolve=N}),T.openCanceller=new Oe(function(N,z){T.cancelOpen=z}),this._state=T,this.name=u,this.on=to(this,"populate","blocked","versionchange","close",{ready:[Rt,j]}),this.once=function(N,z){var K=function(){for(var te=[],se=0;se<arguments.length;se++)te[se]=arguments[se];_.on(N).unsubscribe(K),z.apply(_,te)};return _.on(N,K)},this.on.ready.subscribe=S(this.on.ready.subscribe,function(N){return function(z,K){c.vip(function(){var te=_._state;if(te.openComplete)te.dbOpenError||Oe.resolve().then(z),K&&N(z);else if(te.onReadyBeingFired)te.onReadyBeingFired.push(z),K&&N(z);else{N(z);var se=_;K||N(function ve(){se.on.ready.unsubscribe(z),se.on.ready.unsubscribe(ve)})}})}}),this.Collection=l0(this),this.Table=o0(this),this.Transaction=v0(this),this.Version=D0(this),this.WhereClause=m0(this),this.on("versionchange",function(N){N.newVersion>0?console.warn("Another connection wants to upgrade database '".concat(_.name,"'. Closing db now to resume the upgrade.")):console.warn("Another connection wants to delete database '".concat(_.name,"'. Closing db now to resume the delete request.")),_.close({disableAutoOpen:!1})}),this.on("blocked",function(N){!N.newVersion||N.newVersion<N.oldVersion?console.warn("Dexie.delete('".concat(_.name,"') was blocked")):console.warn("Upgrade '".concat(_.name,"' blocked by other connection holding version ").concat(N.oldVersion/10))}),this._maxKey=ro(p.IDBKeyRange),this._createTransaction=function(N,z,K,te){return new _.Transaction(N,z,K,_._options.chromeTransactionDurability,te)},this._fireOnBlocked=function(N){_.on("blocked").fire(N),oo.toArray().filter(function(z){return z.name===_.name&&z!==_&&!z._state.vcFired}).map(function(z){return z.on("versionchange").fire(N)})},this.use(X0),this.use(nv),this.use(q0),this.use(V0),this.use(G0);var D=new Proxy(this,{get:function(N,z,K){if(z==="_vip")return!0;if(z==="table")return function(se){return la(_.table(se),D)};var te=Reflect.get(N,z,K);return te instanceof ff?la(te,D):z==="tables"?te.map(function(se){return la(se,D)}):z==="_createTransaction"?function(){var se=te.apply(this,arguments);return la(se,D)}:te}});this.vip=D,w.forEach(function(N){return N(_)})}return c.prototype.version=function(u){if(isNaN(u)||u<.1)throw new Fe.Type("Given version is not a positive number");if(u=Math.round(u*10)/10,this.idbdb||this._state.isBeingOpened)throw new Fe.Schema("Cannot add version when database is open");this.verno=Math.max(this.verno,u);var p=this._versions,_=p.filter(function(b){return b._cfg.version===u})[0];return _||(_=new this.Version(u),p.push(_),p.sort(w0),_.stores({}),this._state.autoSchema=!1,_)},c.prototype._whenReady=function(u){var p=this;return this.idbdb&&(this._state.openComplete||Ge.letThrough||this._vip)?u():new Oe(function(_,b){if(p._state.openComplete)return b(new Fe.DatabaseClosed(p._state.dbOpenError));if(!p._state.isBeingOpened){if(!p._state.autoOpen){b(new Fe.DatabaseClosed);return}p.open().catch(j)}p._state.dbReadyPromise.then(_,b)}).then(u)},c.prototype.use=function(u){var p=u.stack,_=u.create,b=u.level,w=u.name;w&&this.unuse({stack:p,name:w});var T=this._middlewares[p]||(this._middlewares[p]=[]);return T.push({stack:p,create:_,level:b??10,name:w}),T.sort(function(D,N){return D.level-N.level}),this},c.prototype.unuse=function(u){var p=u.stack,_=u.name,b=u.create;return p&&this._middlewares[p]&&(this._middlewares[p]=this._middlewares[p].filter(function(w){return b?w.create!==b:_?w.name!==_:!1})),this},c.prototype.open=function(){var u=this;return Pt(qt,function(){return k0(u)})},c.prototype._close=function(){this.on.close.fire(new CustomEvent("close"));var u=this._state;if(oo.remove(this),this.idbdb){try{this.idbdb.close()}catch{}this.idbdb=null}u.isBeingOpened||(u.dbReadyPromise=new Oe(function(p){u.dbReadyResolve=p}),u.openCanceller=new Oe(function(p,_){u.cancelOpen=_}))},c.prototype.close=function(u){var p=u===void 0?{disableAutoOpen:!0}:u,_=p.disableAutoOpen,b=this._state;_?(b.isBeingOpened&&b.cancelOpen(new Fe.DatabaseClosed),this._close(),b.autoOpen=!1,b.dbOpenError=new Fe.DatabaseClosed):(this._close(),b.autoOpen=this._options.autoOpen||b.isBeingOpened,b.openComplete=!1,b.dbOpenError=null)},c.prototype.delete=function(u){var p=this;u===void 0&&(u={disableAutoOpen:!0});var _=arguments.length>0&&typeof arguments[0]!="object",b=this._state;return new Oe(function(w,T){var D=function(){p.close(u);var N=p._deps.indexedDB.deleteDatabase(p.name);N.onsuccess=Ue(function(){F0(p._deps,p.name),w()}),N.onerror=li(T),N.onblocked=p._fireOnBlocked};if(_)throw new Fe.InvalidArgument("Invalid closeOptions argument to db.delete()");b.isBeingOpened?b.dbReadyPromise.then(D):D()})},c.prototype.backendDB=function(){return this.idbdb},c.prototype.isOpen=function(){return this.idbdb!==null},c.prototype.hasBeenClosed=function(){var u=this._state.dbOpenError;return u&&u.name==="DatabaseClosedError"},c.prototype.hasFailed=function(){return this._state.dbOpenError!==null},c.prototype.dynamicallyOpened=function(){return this._state.autoSchema},Object.defineProperty(c.prototype,"tables",{get:function(){var u=this;return s(this._allTables).map(function(p){return u._allTables[p]})},enumerable:!1,configurable:!0}),c.prototype.transaction=function(){var u=z0.apply(this,arguments);return this._transaction.apply(this,u)},c.prototype._transaction=function(u,p,_){var b=this,w=Ge.trans;(!w||w.db!==this||u.indexOf("!")!==-1)&&(w=null);var T=u.indexOf("?")!==-1;u=u.replace("!","").replace("?","");var D,N;try{if(N=p.map(function(K){var te=K instanceof b.Table?K.name:K;if(typeof te!="string")throw new TypeError("Invalid table argument to Dexie.transaction(). Only Table or String are allowed");return te}),u=="r"||u===ol)D=ol;else if(u=="rw"||u==al)D=al;else throw new Fe.InvalidArgument("Invalid transaction mode: "+u);if(w){if(w.mode===ol&&D===al)if(T)w=null;else throw new Fe.SubTransaction("Cannot enter a sub-transaction with READWRITE mode when parent transaction is READONLY");w&&N.forEach(function(K){if(w&&w.storeNames.indexOf(K)===-1)if(T)w=null;else throw new Fe.SubTransaction("Table "+K+" not included in parent transaction.")}),T&&w&&!w.active&&(w=null)}}catch(K){return w?w._promise(null,function(te,se){se(K)}):Lt(K)}var z=Ef.bind(null,this,D,N,w,_);return w?w._promise(D,z,"lock"):Ge.trans?Pt(Ge.transless,function(){return b._whenReady(z)}):this._whenReady(z)},c.prototype.table=function(u){if(!f(this._allTables,u))throw new Fe.InvalidTable("Table ".concat(u," does not exist"));return this._allTables[u]},c})(),iv=typeof Symbol<"u"&&"observable"in Symbol?Symbol.observable:"@@observable",rv=(function(){function c(u){this._subscribe=u}return c.prototype.subscribe=function(u,p,_){return this._subscribe(!u||typeof u=="function"?{next:u,error:p,complete:_}:u)},c.prototype[iv]=function(){return this},c})(),ua;try{ua={indexedDB:r.indexedDB||r.mozIndexedDB||r.webkitIndexedDB||r.msIndexedDB,IDBKeyRange:r.IDBKeyRange||r.webkitIDBKeyRange}}catch{ua={indexedDB:null,IDBKeyRange:null}}function Df(c){var u=!1,p,_=new rv(function(b){var w=tt(c);function T(ue){var Me=yi();try{w&&X();var ye=F(c,ue);return w&&(ye=ye.finally(ae)),ye}finally{Me&&L()}}var D=!1,N,z={},K={},te={get closed(){return D},unsubscribe:function(){D||(D=!0,N&&N.abort(),se&&ji.storagemutated.unsubscribe(Q))}};b.start&&b.start(te);var se=!1,ve=function(){return dn(he)};function Y(){return Ml(K,z)}var Q=function(ue){oa(z,ue),Y()&&ve()},he=function(){if(!(D||!ua.indexedDB)){z={};var ue={};N&&N.abort(),N=new AbortController;var Me={subscr:ue,signal:N.signal,requery:ve,querier:c,trans:null},ye=T(Me);se||(ji.storagemutated.subscribe(Q),se=!0),Promise.resolve(ye).then(function(fe){u=!0,p=fe,!(D||Me.signal.aborted)&&(Y()?ve():(K=ue,Y()?ve():(z={},dn(function(){return!D&&b.next&&b.next(fe)}))))},function(fe){D||Me.signal.aborted||(u=!1,["DatabaseClosedError","AbortError"].includes(fe?.name)||D||dn(function(){D||b.error&&b.error(fe)}))})}};return setTimeout(ve,0),te});return _.hasValue=function(){return u},_.getValue=function(){return p},_}var wr=Ei;d(wr,t(t({},P),{delete:function(c){var u=new wr(c,{addons:[]});return u.delete()},exists:function(c){return new wr(c,{addons:[]}).open().then(function(u){return u.close(),!0}).catch("NoSuchDatabaseError",function(){return!1})},getDatabaseNames:function(c){try{return O0(wr.dependencies).then(c)}catch{return Lt(new Fe.MissingAPI)}},defineClass:function(){function c(u){a(this,u)}return c},ignoreTransaction:function(c){return Ge.trans?Pt(Ge.transless||qt,c):c()},vip:_l,async:function(c){return function(){try{var u=El(c.apply(this,arguments));return!u||typeof u.then!="function"?Oe.resolve(u):u}catch(p){return Lt(p)}}},spawn:function(c,u,p){try{var _=El(c.apply(p,u||[]));return!_||typeof _.then!="function"?Oe.resolve(_):_}catch(b){return Lt(b)}},currentTransaction:{get:function(){return Ge.trans||null}},waitFor:function(c,u){var p=Oe.resolve(typeof c=="function"?wr.ignoreTransaction(c):c).timeout(u||6e4);return Ge.trans?Ge.trans.waitFor(p):p},Promise:Oe,debug:{get:function(){return _e},set:function(c){kt(c)}},derive:M,extend:a,props:d,override:S,Events:to,on:ji,liveQuery:Df,extendObservabilitySet:oa,getByKeyPath:E,setByKeyPath:k,delByKeyPath:R,shallowClone:I,deepClone:le,getObjectDiff:Tl,cmp:Vt,asap:B,minKey:Xt,addons:[],connections:{get:oo.toArray},errnames:yt,dependencies:ua,cache:Sr,semVer:zn,version:zn.split(".").map(function(c){return parseInt(c)}).reduce(function(c,u,p){return c+u/Math.pow(10,p*2)})})),wr.maxKey=ro(wr.dependencies.IDBKeyRange),typeof dispatchEvent<"u"&&typeof addEventListener<"u"&&(ji(Qo,function(c){if(!Zi){var u;u=new CustomEvent(ul,{detail:c}),Zi=!0,dispatchEvent(u),Zi=!1}}),addEventListener(ul,function(c){var u=c.detail;Zi||Pl(u)}));function Pl(c){var u=Zi;try{Zi=!0,ji.storagemutated.fire(c),Al(c,!0)}finally{Zi=u}}var Zi=!1,Ji,Il=function(){};typeof BroadcastChannel<"u"&&(Il=function(){Ji=new BroadcastChannel(ul),Ji.onmessage=function(c){return c.data&&Pl(c.data)}},Il(),typeof Ji.unref=="function"&&Ji.unref(),ji(Qo,function(c){Zi||Ji.postMessage(c)})),typeof addEventListener<"u"&&(addEventListener("pagehide",function(c){if(!Ei.disableBfCache&&c.persisted){_e&&console.debug("Dexie: handling persisted pagehide"),Ji?.close();for(var u=0,p=oo.toArray();u<p.length;u++){var _=p[u];_.close({disableAutoOpen:!1})}}}),addEventListener("pageshow",function(c){!Ei.disableBfCache&&c.persisted&&(_e&&console.debug("Dexie: handling persisted pageshow"),Il(),Pl({all:new Cn(-1/0,[[]])}))}));function sv(c){return new eo({add:c})}function ov(c){return new eo({remove:c})}function av(c,u){return new eo({replacePrefix:[c,u]})}Oe.rejectionMapper=U,kt(_e);var cv=Object.freeze({__proto__:null,DEFAULT_MAX_CONNECTIONS:Ko,Dexie:Ei,Entity:cf,PropModification:eo,RangeSet:Cn,add:sv,cmp:Vt,default:Ei,liveQuery:Df,mergeRanges:co,rangesOverlap:Mf,remove:ov,replacePrefix:av});return t(Ei,cv,{default:Ei}),Ei}))});xe();be();xe();be();var Rr={hunger:{label:"Tokluk",initial:64,perMinute:12},energy:{label:"Enerji",initial:82,perMinute:7},hygiene:{label:"Hijyen",initial:72,perMinute:6},fun:{label:"E\u011Flence",initial:55,perMinute:9},social:{label:"Sosyallik",initial:46,perMinute:5},bladder:{label:"Tuvalet",initial:84,perMinute:11}},lo=1440*60,Hn=Object.keys(Rr),uo=()=>Object.fromEntries(Hn.map(i=>[i,Rr[i].initial]));function fa(i,e){if(!Number.isFinite(e)||e<=0)return;let t=Math.min(e,lo);for(let n of Hn)i[n]*=Math.exp(-Rr[n].perMinute*t/6e3)}function ho(i,e){return i[e]??(e==="fun"?i.happiness:0)??0}function Uf(i,e){for(let t of Hn)i[t]=Math.min(100,Math.max(0,i[t]+ho(e,t)))}function Ff(i){let e=Hn.reduce((s,o)=>i[s]<=i[o]?s:o),t=Hn.reduce((s,o)=>s+i[o],0)/Hn.length,n=Math.round(.65*t+.35*i[e]);return{label:i[e]<=10?"\xC7ok k\xF6t\xFC":i[e]<=25||n<40?"Huzursuz":n<55?"\u0130dare eder":n<75?"\u0130yi":"Harika",lowest:e}}xe();be();function Bf(i){let e=document.querySelector("#needs"),t=e.querySelector("summary"),n=e.querySelector("div");e.open=innerHeight>=580;let r=Hn.map(s=>{let o=document.createElement("button");o.type="button",o.innerHTML="<span></span><output></output><i></i>",o.querySelector("span").textContent=Rr[s].label,o.onclick=()=>i(s),n.append(o);let a=o.querySelector("output"),l=o.querySelector("i");return{key:s,button:o,bar:l,output:a}});return s=>{let{label:o,lowest:a}=Ff(s),l="Ruh h\xE2li \xB7 "+o+(s[a]<=25?"  \u2014  "+Rr[a].label+" d\xFC\u015F\xFCk":"");t.textContent!==l&&(t.textContent=l);for(let{key:h,button:f,bar:d,output:m}of r){let v=Math.round(s[h]);m.value!==String(v)&&(m.value=String(v),f.setAttribute("aria-label",Rr[h].label+" "+v+"/100, kar\u015F\u0131la"),d.style.setProperty("--value",v+"%"),d.style.setProperty("--tone",v<=25?"#be4934":v<50?"#d49332":"#348568"))}}}xe();be();var _v=0,kf=1,xv=2;var Rp=1,ju=2,Di=3,bi=0,Gn=1,Vn=2;var sr=0,Ms=1,zf=2,Hf=3,Vf=4,bv=5,Nr=100,Mv=101,Sv=102,Gf=103,Wf=104,wv=200,Av=201,Ev=202,Tv=203,du=204,pu=205,Rv=206,Cv=207,Pv=208,Iv=209,Lv=210,Dv=211,Nv=212,Ov=213,Uv=214,Fv=0,Bv=1,kv=2,Wa=3,zv=4,Hv=5,Vv=6,Gv=7,Cp=0,Wv=1,Xv=2,or=0,qv=1,Kv=2,Yv=3,jv=4,Zv=5,Jv=6,Xf="attached",$v="detached",Pp=300,As=301,Es=302,mu=303,gu=304,Ac=306,zr=1e3,Jn=1001,Ro=1002,gn=1003,Xa=1004;var So=1005;var Bn=1006,Zu=1007;var cr=1008;var ar=1009,Qv=1010,ey=1011,Ju=1012,Ip=1013,ir=1014,Ni=1015,Co=1016,Lp=1017,Dp=1018,Fr=1020,ty=1021,ii=1023,ny=1024,iy=1025,Br=1026,Ts=1027,ry=1028,Np=1029,sy=1030,Op=1031,Up=1033,Dl=33776,Nl=33777,Ol=33778,Ul=33779,qf=35840,Kf=35841,Yf=35842,jf=35843,Fp=36196,Zf=37492,Jf=37496,$f=37808,Qf=37809,ed=37810,td=37811,nd=37812,id=37813,rd=37814,sd=37815,od=37816,ad=37817,cd=37818,ld=37819,ud=37820,hd=37821,Fl=36492,fd=36494,dd=36495,oy=36283,pd=36284,md=36285,gd=36286;var Rs=2300,Hr=2301,Bl=2302,vd=2400,yd=2401,_d=2402,ay=2500;var Bp=0,Ec=1,zo=2,kp=3e3,kr=3001,cy=3200,ly=3201,zp=0,uy=1,ri="",cn="srgb",yn="srgb-linear",$u="display-p3",Tc="display-p3-linear",qa="linear",an="srgb",Ka="rec709",Ya="p3";var Qr=7680;var xd=519,hy=512,fy=513,dy=514,Hp=515,py=516,my=517,gy=518,vy=519,vu=35044;var bd="300 es",yu=1035,Oi=2e3,ja=2001,lr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let r=this._listeners[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},In=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Md=1234567,wo=Math.PI/180,Cs=180/Math.PI;function mi(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(In[i&255]+In[i>>8&255]+In[i>>16&255]+In[i>>24&255]+"-"+In[e&255]+In[e>>8&255]+"-"+In[e>>16&15|64]+In[e>>24&255]+"-"+In[t&63|128]+In[t>>8&255]+"-"+In[t>>16&255]+In[t>>24&255]+In[n&255]+In[n>>8&255]+In[n>>16&255]+In[n>>24&255]).toLowerCase()}function Dn(i,e,t){return Math.max(e,Math.min(t,i))}function Qu(i,e){return(i%e+e)%e}function yy(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)}function _y(i,e,t){return i!==e?(t-i)/(e-i):0}function Ao(i,e,t){return(1-t)*i+t*e}function xy(i,e,t,n){return Ao(i,e,1-Math.exp(-t*n))}function by(i,e=1){return e-Math.abs(Qu(i,e*2)-e)}function My(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Sy(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function wy(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Ay(i,e){return i+Math.random()*(e-i)}function Ey(i){return i*(.5-Math.random())}function Ty(i){i!==void 0&&(Md=i);let e=Md+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Ry(i){return i*wo}function Cy(i){return i*Cs}function _u(i){return(i&i-1)===0&&i!==0}function Py(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Za(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Iy(i,e,t,n,r){let s=Math.cos,o=Math.sin,a=s(t/2),l=o(t/2),h=s((e+n)/2),f=o((e+n)/2),d=s((e-n)/2),m=o((e-n)/2),v=s((n-e)/2),M=o((n-e)/2);switch(r){case"XYX":i.set(a*f,l*d,l*m,a*h);break;case"YZY":i.set(l*m,a*f,l*d,a*h);break;case"ZXZ":i.set(l*d,l*m,a*f,a*h);break;case"XZX":i.set(a*f,l*M,l*v,a*h);break;case"YXY":i.set(l*v,a*f,l*M,a*h);break;case"ZYZ":i.set(l*M,l*v,a*f,a*h);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function xi(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function jt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Rc={DEG2RAD:wo,RAD2DEG:Cs,generateUUID:mi,clamp:Dn,euclideanModulo:Qu,mapLinear:yy,inverseLerp:_y,lerp:Ao,damp:xy,pingpong:by,smoothstep:My,smootherstep:Sy,randInt:wy,randFloat:Ay,randFloatSpread:Ey,seededRandom:Ty,degToRad:Ry,radToDeg:Cy,isPowerOfTwo:_u,ceilPowerOfTwo:Py,floorPowerOfTwo:Za,setQuaternionFromProperEuler:Iy,normalize:jt,denormalize:xi},wt=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Dn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*r+e.x,this.y=s*r+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ft=class i{constructor(e,t,n,r,s,o,a,l,h){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,l,h)}set(e,t,n,r,s,o,a,l,h){let f=this.elements;return f[0]=e,f[1]=r,f[2]=a,f[3]=t,f[4]=s,f[5]=l,f[6]=n,f[7]=o,f[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[3],l=n[6],h=n[1],f=n[4],d=n[7],m=n[2],v=n[5],M=n[8],x=r[0],y=r[3],g=r[6],A=r[1],S=r[4],C=r[7],B=r[2],O=r[5],E=r[8];return s[0]=o*x+a*A+l*B,s[3]=o*y+a*S+l*O,s[6]=o*g+a*C+l*E,s[1]=h*x+f*A+d*B,s[4]=h*y+f*S+d*O,s[7]=h*g+f*C+d*E,s[2]=m*x+v*A+M*B,s[5]=m*y+v*S+M*O,s[8]=m*g+v*C+M*E,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],h=e[7],f=e[8];return t*o*f-t*a*h-n*s*f+n*a*l+r*s*h-r*o*l}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],h=e[7],f=e[8],d=f*o-a*h,m=a*l-f*s,v=h*s-o*l,M=t*d+n*m+r*v;if(M===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/M;return e[0]=d*x,e[1]=(r*h-f*n)*x,e[2]=(a*n-r*o)*x,e[3]=m*x,e[4]=(f*t-r*l)*x,e[5]=(r*s-a*t)*x,e[6]=v*x,e[7]=(n*l-h*t)*x,e[8]=(o*t-n*s)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,o,a){let l=Math.cos(s),h=Math.sin(s);return this.set(n*l,n*h,-n*(l*o+h*a)+o+e,-r*h,r*l,-r*(-h*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(kl.makeScale(e,t)),this}rotate(e){return this.premultiply(kl.makeRotation(-e)),this}translate(e,t){return this.premultiply(kl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},kl=new Ft;function Vp(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Po(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ly(){let i=Po("canvas");return i.style.display="block",i}var Sd={};function Eo(i){i in Sd||(Sd[i]=!0,console.warn(i))}var wd=new Ft().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Ad=new Ft().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),da={[yn]:{transfer:qa,primaries:Ka,toReference:i=>i,fromReference:i=>i},[cn]:{transfer:an,primaries:Ka,toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[Tc]:{transfer:qa,primaries:Ya,toReference:i=>i.applyMatrix3(Ad),fromReference:i=>i.applyMatrix3(wd)},[$u]:{transfer:an,primaries:Ya,toReference:i=>i.convertSRGBToLinear().applyMatrix3(Ad),fromReference:i=>i.applyMatrix3(wd).convertLinearToSRGB()}},Dy=new Set([yn,Tc]),Kt={enabled:!0,_workingColorSpace:yn,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!Dy.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,e,t){if(this.enabled===!1||e===t||!e||!t)return i;let n=da[e].toReference,r=da[t].fromReference;return r(n(i))},fromWorkingColorSpace:function(i,e){return this.convert(i,this._workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this._workingColorSpace)},getPrimaries:function(i){return da[i].primaries},getTransfer:function(i){return i===ri?qa:da[i].transfer}};function Ss(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function zl(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var es,Ja=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{es===void 0&&(es=Po("canvas")),es.width=e.width,es.height=e.height;let n=es.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=es}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Po("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Ss(s[o]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ss(t[n]/255)*255):t[n]=Ss(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Ny=0,$a=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ny++}),this.uuid=mi(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Hl(r[o].image)):s.push(Hl(r[o]))}else s=Hl(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function Hl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ja.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Oy=0,Rn=class i extends lr{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Jn,r=Jn,s=Bn,o=cr,a=ii,l=ar,h=i.DEFAULT_ANISOTROPY,f=ri){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Oy++}),this.uuid=mi(),this.name="",this.source=new $a(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=h,this.format=a,this.internalFormat=null,this.type=l,this.offset=new wt(0,0),this.repeat=new wt(1,1),this.center=new wt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ft,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof f=="string"?this.colorSpace=f:(Eo("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=f===kr?cn:ri),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Pp)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case zr:e.x=e.x-Math.floor(e.x);break;case Jn:e.x=e.x<0?0:1;break;case Ro:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case zr:e.y=e.y-Math.floor(e.y);break;case Jn:e.y=e.y<0?0:1;break;case Ro:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return Eo("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===cn?kr:kp}set encoding(e){Eo("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===kr?cn:ri}};Rn.DEFAULT_IMAGE=null;Rn.DEFAULT_MAPPING=Pp;Rn.DEFAULT_ANISOTROPY=1;var $t=class i{constructor(e=0,t=0,n=0,r=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*r+o[15]*s,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,l=e.elements,h=l[0],f=l[4],d=l[8],m=l[1],v=l[5],M=l[9],x=l[2],y=l[6],g=l[10];if(Math.abs(f-m)<.01&&Math.abs(d-x)<.01&&Math.abs(M-y)<.01){if(Math.abs(f+m)<.1&&Math.abs(d+x)<.1&&Math.abs(M+y)<.1&&Math.abs(h+v+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(h+1)/2,C=(v+1)/2,B=(g+1)/2,O=(f+m)/4,E=(d+x)/4,k=(M+y)/4;return S>C&&S>B?S<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(S),r=O/n,s=E/n):C>B?C<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(C),n=O/r,s=k/r):B<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(B),n=E/s,r=k/s),this.set(n,r,s,t),this}let A=Math.sqrt((y-M)*(y-M)+(d-x)*(d-x)+(m-f)*(m-f));return Math.abs(A)<.001&&(A=1),this.x=(y-M)/A,this.y=(d-x)/A,this.z=(m-f)/A,this.w=Math.acos((h+v+g-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},xu=class extends lr{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new $t(0,0,e,t),this.scissorTest=!1,this.viewport=new $t(0,0,e,t);let r={width:e,height:t,depth:1};n.encoding!==void 0&&(Eo("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===kr?cn:ri),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Bn,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new Rn(r,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(e,t,n=1){(this.width!==e||this.height!==t||this.depth!==n)&&(this.width=e,this.height=t,this.depth=n,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new $a(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ui=class extends xu{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Qa=class extends Rn{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=gn,this.minFilter=gn,this.wrapR=Jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var bu=class extends Rn{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=gn,this.minFilter=gn,this.wrapR=Jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var gi=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,o,a){let l=n[r+0],h=n[r+1],f=n[r+2],d=n[r+3],m=s[o+0],v=s[o+1],M=s[o+2],x=s[o+3];if(a===0){e[t+0]=l,e[t+1]=h,e[t+2]=f,e[t+3]=d;return}if(a===1){e[t+0]=m,e[t+1]=v,e[t+2]=M,e[t+3]=x;return}if(d!==x||l!==m||h!==v||f!==M){let y=1-a,g=l*m+h*v+f*M+d*x,A=g>=0?1:-1,S=1-g*g;if(S>Number.EPSILON){let B=Math.sqrt(S),O=Math.atan2(B,g*A);y=Math.sin(y*O)/B,a=Math.sin(a*O)/B}let C=a*A;if(l=l*y+m*C,h=h*y+v*C,f=f*y+M*C,d=d*y+x*C,y===1-a){let B=1/Math.sqrt(l*l+h*h+f*f+d*d);l*=B,h*=B,f*=B,d*=B}}e[t]=l,e[t+1]=h,e[t+2]=f,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,r,s,o){let a=n[r],l=n[r+1],h=n[r+2],f=n[r+3],d=s[o],m=s[o+1],v=s[o+2],M=s[o+3];return e[t]=a*M+f*d+l*v-h*m,e[t+1]=l*M+f*m+h*d-a*v,e[t+2]=h*M+f*v+a*m-l*d,e[t+3]=f*M-a*d-l*m-h*v,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,h=a(n/2),f=a(r/2),d=a(s/2),m=l(n/2),v=l(r/2),M=l(s/2);switch(o){case"XYZ":this._x=m*f*d+h*v*M,this._y=h*v*d-m*f*M,this._z=h*f*M+m*v*d,this._w=h*f*d-m*v*M;break;case"YXZ":this._x=m*f*d+h*v*M,this._y=h*v*d-m*f*M,this._z=h*f*M-m*v*d,this._w=h*f*d+m*v*M;break;case"ZXY":this._x=m*f*d-h*v*M,this._y=h*v*d+m*f*M,this._z=h*f*M+m*v*d,this._w=h*f*d-m*v*M;break;case"ZYX":this._x=m*f*d-h*v*M,this._y=h*v*d+m*f*M,this._z=h*f*M-m*v*d,this._w=h*f*d+m*v*M;break;case"YZX":this._x=m*f*d+h*v*M,this._y=h*v*d+m*f*M,this._z=h*f*M-m*v*d,this._w=h*f*d-m*v*M;break;case"XZY":this._x=m*f*d-h*v*M,this._y=h*v*d-m*f*M,this._z=h*f*M+m*v*d,this._w=h*f*d+m*v*M;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],h=t[2],f=t[6],d=t[10],m=n+a+d;if(m>0){let v=.5/Math.sqrt(m+1);this._w=.25/v,this._x=(f-l)*v,this._y=(s-h)*v,this._z=(o-r)*v}else if(n>a&&n>d){let v=2*Math.sqrt(1+n-a-d);this._w=(f-l)/v,this._x=.25*v,this._y=(r+o)/v,this._z=(s+h)/v}else if(a>d){let v=2*Math.sqrt(1+a-n-d);this._w=(s-h)/v,this._x=(r+o)/v,this._y=.25*v,this._z=(l+f)/v}else{let v=2*Math.sqrt(1+d-n-a);this._w=(o-r)/v,this._x=(s+h)/v,this._y=(l+f)/v,this._z=.25*v}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Dn(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,h=t._z,f=t._w;return this._x=n*f+o*a+r*h-s*l,this._y=r*f+o*l+s*a-n*h,this._z=s*f+o*h+n*l-r*a,this._w=o*f-n*a-r*l-s*h,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,s=this._z,o=this._w,a=o*e._w+n*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=r,this._z=s,this;let l=1-a*a;if(l<=Number.EPSILON){let v=1-t;return this._w=v*o+t*this._w,this._x=v*n+t*this._x,this._y=v*r+t*this._y,this._z=v*s+t*this._z,this.normalize(),this}let h=Math.sqrt(l),f=Math.atan2(h,a),d=Math.sin((1-t)*f)/h,m=Math.sin(t*f)/h;return this._w=o*d+this._w*m,this._x=n*d+this._x*m,this._y=r*d+this._y*m,this._z=s*d+this._z*m,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=Math.random(),t=Math.sqrt(1-e),n=Math.sqrt(e),r=2*Math.PI*Math.random(),s=2*Math.PI*Math.random();return this.set(t*Math.cos(r),n*Math.sin(s),n*Math.cos(s),t*Math.sin(r))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},G=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ed.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ed.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,h=2*(o*r-a*n),f=2*(a*t-s*r),d=2*(s*n-o*t);return this.x=t+l*h+o*d-a*f,this.y=n+l*f+a*h-s*d,this.z=r+l*d+s*f-o*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-n*l,this.z=n*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Vl.copy(this).projectOnVector(e),this.sub(Vl)}reflect(e){return this.sub(Vl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Dn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=(Math.random()-.5)*2,t=Math.random()*Math.PI*2,n=Math.sqrt(1-e**2);return this.x=n*Math.cos(t),this.y=n*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Vl=new G,Ed=new gi,Wn=class{constructor(e=new G(1/0,1/0,1/0),t=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(hi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(hi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=hi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,hi):hi.fromBufferAttribute(s,o),hi.applyMatrix4(e.matrixWorld),this.expandByPoint(hi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),pa.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),pa.copy(n.boundingBox)),pa.applyMatrix4(e.matrixWorld),this.union(pa)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,hi),hi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(fo),ma.subVectors(this.max,fo),ts.subVectors(e.a,fo),ns.subVectors(e.b,fo),is.subVectors(e.c,fo),$i.subVectors(ns,ts),Qi.subVectors(is,ns),Cr.subVectors(ts,is);let t=[0,-$i.z,$i.y,0,-Qi.z,Qi.y,0,-Cr.z,Cr.y,$i.z,0,-$i.x,Qi.z,0,-Qi.x,Cr.z,0,-Cr.x,-$i.y,$i.x,0,-Qi.y,Qi.x,0,-Cr.y,Cr.x,0];return!Gl(t,ts,ns,is,ma)||(t=[1,0,0,0,1,0,0,0,1],!Gl(t,ts,ns,is,ma))?!1:(ga.crossVectors($i,Qi),t=[ga.x,ga.y,ga.z],Gl(t,ts,ns,is,ma))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,hi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(hi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ti[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ti[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ti[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ti[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ti[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ti[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ti[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ti[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ti),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Ti=[new G,new G,new G,new G,new G,new G,new G,new G],hi=new G,pa=new Wn,ts=new G,ns=new G,is=new G,$i=new G,Qi=new G,Cr=new G,fo=new G,ma=new G,ga=new G,Pr=new G;function Gl(i,e,t,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){Pr.fromArray(i,s);let a=r.x*Math.abs(Pr.x)+r.y*Math.abs(Pr.y)+r.z*Math.abs(Pr.z),l=e.dot(Pr),h=t.dot(Pr),f=n.dot(Pr);if(Math.max(-Math.max(l,h,f),Math.min(l,h,f))>a)return!1}return!0}var Uy=new Wn,po=new G,Wl=new G,$n=class{constructor(e=new G,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Uy.setFromPoints(e).getCenter(n);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;po.subVectors(e,this.center);let t=po.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(po,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Wl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(po.copy(e.center).add(Wl)),this.expandByPoint(po.copy(e.center).sub(Wl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Ri=new G,Xl=new G,va=new G,er=new G,ql=new G,ya=new G,Kl=new G,Vr=class{constructor(e=new G,t=new G(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ri)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ri.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ri.copy(this.origin).addScaledVector(this.direction,t),Ri.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Xl.copy(e).add(t).multiplyScalar(.5),va.copy(t).sub(e).normalize(),er.copy(this.origin).sub(Xl);let s=e.distanceTo(t)*.5,o=-this.direction.dot(va),a=er.dot(this.direction),l=-er.dot(va),h=er.lengthSq(),f=Math.abs(1-o*o),d,m,v,M;if(f>0)if(d=o*l-a,m=o*a-l,M=s*f,d>=0)if(m>=-M)if(m<=M){let x=1/f;d*=x,m*=x,v=d*(d+o*m+2*a)+m*(o*d+m+2*l)+h}else m=s,d=Math.max(0,-(o*m+a)),v=-d*d+m*(m+2*l)+h;else m=-s,d=Math.max(0,-(o*m+a)),v=-d*d+m*(m+2*l)+h;else m<=-M?(d=Math.max(0,-(-o*s+a)),m=d>0?-s:Math.min(Math.max(-s,-l),s),v=-d*d+m*(m+2*l)+h):m<=M?(d=0,m=Math.min(Math.max(-s,-l),s),v=m*(m+2*l)+h):(d=Math.max(0,-(o*s+a)),m=d>0?s:Math.min(Math.max(-s,-l),s),v=-d*d+m*(m+2*l)+h);else m=o>0?-s:s,d=Math.max(0,-(o*m+a)),v=-d*d+m*(m+2*l)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(Xl).addScaledVector(va,m),v}intersectSphere(e,t){Ri.subVectors(e.center,this.origin);let n=Ri.dot(this.direction),r=Ri.dot(Ri)-n*n,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,o,a,l,h=1/this.direction.x,f=1/this.direction.y,d=1/this.direction.z,m=this.origin;return h>=0?(n=(e.min.x-m.x)*h,r=(e.max.x-m.x)*h):(n=(e.max.x-m.x)*h,r=(e.min.x-m.x)*h),f>=0?(s=(e.min.y-m.y)*f,o=(e.max.y-m.y)*f):(s=(e.max.y-m.y)*f,o=(e.min.y-m.y)*f),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),d>=0?(a=(e.min.z-m.z)*d,l=(e.max.z-m.z)*d):(a=(e.max.z-m.z)*d,l=(e.min.z-m.z)*d),n>l||a>r)||((a>n||n!==n)&&(n=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Ri)!==null}intersectTriangle(e,t,n,r,s){ql.subVectors(t,e),ya.subVectors(n,e),Kl.crossVectors(ql,ya);let o=this.direction.dot(Kl),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;er.subVectors(this.origin,e);let l=a*this.direction.dot(ya.crossVectors(er,ya));if(l<0)return null;let h=a*this.direction.dot(ql.cross(er));if(h<0||l+h>o)return null;let f=-a*er.dot(Kl);return f<0?null:this.at(f/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Nt=class i{constructor(e,t,n,r,s,o,a,l,h,f,d,m,v,M,x,y){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,l,h,f,d,m,v,M,x,y)}set(e,t,n,r,s,o,a,l,h,f,d,m,v,M,x,y){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=s,g[5]=o,g[9]=a,g[13]=l,g[2]=h,g[6]=f,g[10]=d,g[14]=m,g[3]=v,g[7]=M,g[11]=x,g[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/rs.setFromMatrixColumn(e,0).length(),s=1/rs.setFromMatrixColumn(e,1).length(),o=1/rs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(r),h=Math.sin(r),f=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){let m=o*f,v=o*d,M=a*f,x=a*d;t[0]=l*f,t[4]=-l*d,t[8]=h,t[1]=v+M*h,t[5]=m-x*h,t[9]=-a*l,t[2]=x-m*h,t[6]=M+v*h,t[10]=o*l}else if(e.order==="YXZ"){let m=l*f,v=l*d,M=h*f,x=h*d;t[0]=m+x*a,t[4]=M*a-v,t[8]=o*h,t[1]=o*d,t[5]=o*f,t[9]=-a,t[2]=v*a-M,t[6]=x+m*a,t[10]=o*l}else if(e.order==="ZXY"){let m=l*f,v=l*d,M=h*f,x=h*d;t[0]=m-x*a,t[4]=-o*d,t[8]=M+v*a,t[1]=v+M*a,t[5]=o*f,t[9]=x-m*a,t[2]=-o*h,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let m=o*f,v=o*d,M=a*f,x=a*d;t[0]=l*f,t[4]=M*h-v,t[8]=m*h+x,t[1]=l*d,t[5]=x*h+m,t[9]=v*h-M,t[2]=-h,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let m=o*l,v=o*h,M=a*l,x=a*h;t[0]=l*f,t[4]=x-m*d,t[8]=M*d+v,t[1]=d,t[5]=o*f,t[9]=-a*f,t[2]=-h*f,t[6]=v*d+M,t[10]=m-x*d}else if(e.order==="XZY"){let m=o*l,v=o*h,M=a*l,x=a*h;t[0]=l*f,t[4]=-d,t[8]=h*f,t[1]=m*d+x,t[5]=o*f,t[9]=v*d-M,t[2]=M*d-v,t[6]=a*f,t[10]=x*d+m}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Fy,e,By)}lookAt(e,t,n){let r=this.elements;return jn.subVectors(e,t),jn.lengthSq()===0&&(jn.z=1),jn.normalize(),tr.crossVectors(n,jn),tr.lengthSq()===0&&(Math.abs(n.z)===1?jn.x+=1e-4:jn.z+=1e-4,jn.normalize(),tr.crossVectors(n,jn)),tr.normalize(),_a.crossVectors(jn,tr),r[0]=tr.x,r[4]=_a.x,r[8]=jn.x,r[1]=tr.y,r[5]=_a.y,r[9]=jn.y,r[2]=tr.z,r[6]=_a.z,r[10]=jn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[4],l=n[8],h=n[12],f=n[1],d=n[5],m=n[9],v=n[13],M=n[2],x=n[6],y=n[10],g=n[14],A=n[3],S=n[7],C=n[11],B=n[15],O=r[0],E=r[4],k=r[8],R=r[12],I=r[1],W=r[5],q=r[9],me=r[13],H=r[2],$=r[6],ce=r[10],le=r[14],oe=r[3],de=r[7],we=r[11],Ee=r[15];return s[0]=o*O+a*I+l*H+h*oe,s[4]=o*E+a*W+l*$+h*de,s[8]=o*k+a*q+l*ce+h*we,s[12]=o*R+a*me+l*le+h*Ee,s[1]=f*O+d*I+m*H+v*oe,s[5]=f*E+d*W+m*$+v*de,s[9]=f*k+d*q+m*ce+v*we,s[13]=f*R+d*me+m*le+v*Ee,s[2]=M*O+x*I+y*H+g*oe,s[6]=M*E+x*W+y*$+g*de,s[10]=M*k+x*q+y*ce+g*we,s[14]=M*R+x*me+y*le+g*Ee,s[3]=A*O+S*I+C*H+B*oe,s[7]=A*E+S*W+C*$+B*de,s[11]=A*k+S*q+C*ce+B*we,s[15]=A*R+S*me+C*le+B*Ee,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],h=e[13],f=e[2],d=e[6],m=e[10],v=e[14],M=e[3],x=e[7],y=e[11],g=e[15];return M*(+s*l*d-r*h*d-s*a*m+n*h*m+r*a*v-n*l*v)+x*(+t*l*v-t*h*m+s*o*m-r*o*v+r*h*f-s*l*f)+y*(+t*h*d-t*a*v-s*o*d+n*o*v+s*a*f-n*h*f)+g*(-r*a*f-t*l*d+t*a*m+r*o*d-n*o*m+n*l*f)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],h=e[7],f=e[8],d=e[9],m=e[10],v=e[11],M=e[12],x=e[13],y=e[14],g=e[15],A=d*y*h-x*m*h+x*l*v-a*y*v-d*l*g+a*m*g,S=M*m*h-f*y*h-M*l*v+o*y*v+f*l*g-o*m*g,C=f*x*h-M*d*h+M*a*v-o*x*v-f*a*g+o*d*g,B=M*d*l-f*x*l-M*a*m+o*x*m+f*a*y-o*d*y,O=t*A+n*S+r*C+s*B;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/O;return e[0]=A*E,e[1]=(x*m*s-d*y*s-x*r*v+n*y*v+d*r*g-n*m*g)*E,e[2]=(a*y*s-x*l*s+x*r*h-n*y*h-a*r*g+n*l*g)*E,e[3]=(d*l*s-a*m*s-d*r*h+n*m*h+a*r*v-n*l*v)*E,e[4]=S*E,e[5]=(f*y*s-M*m*s+M*r*v-t*y*v-f*r*g+t*m*g)*E,e[6]=(M*l*s-o*y*s-M*r*h+t*y*h+o*r*g-t*l*g)*E,e[7]=(o*m*s-f*l*s+f*r*h-t*m*h-o*r*v+t*l*v)*E,e[8]=C*E,e[9]=(M*d*s-f*x*s-M*n*v+t*x*v+f*n*g-t*d*g)*E,e[10]=(o*x*s-M*a*s+M*n*h-t*x*h-o*n*g+t*a*g)*E,e[11]=(f*a*s-o*d*s-f*n*h+t*d*h+o*n*v-t*a*v)*E,e[12]=B*E,e[13]=(f*x*r-M*d*r+M*n*m-t*x*m-f*n*y+t*d*y)*E,e[14]=(M*a*r-o*x*r-M*n*l+t*x*l+o*n*y-t*a*y)*E,e[15]=(o*d*r-f*a*r+f*n*l-t*d*l-o*n*m+t*a*m)*E,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,o=e.x,a=e.y,l=e.z,h=s*o,f=s*a;return this.set(h*o+n,h*a-r*l,h*l+r*a,0,h*a+r*l,f*a+n,f*l-r*o,0,h*l-r*a,f*l+r*o,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,o){return this.set(1,n,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,h=s+s,f=o+o,d=a+a,m=s*h,v=s*f,M=s*d,x=o*f,y=o*d,g=a*d,A=l*h,S=l*f,C=l*d,B=n.x,O=n.y,E=n.z;return r[0]=(1-(x+g))*B,r[1]=(v+C)*B,r[2]=(M-S)*B,r[3]=0,r[4]=(v-C)*O,r[5]=(1-(m+g))*O,r[6]=(y+A)*O,r[7]=0,r[8]=(M+S)*E,r[9]=(y-A)*E,r[10]=(1-(m+x))*E,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,s=rs.set(r[0],r[1],r[2]).length(),o=rs.set(r[4],r[5],r[6]).length(),a=rs.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],fi.copy(this);let h=1/s,f=1/o,d=1/a;return fi.elements[0]*=h,fi.elements[1]*=h,fi.elements[2]*=h,fi.elements[4]*=f,fi.elements[5]*=f,fi.elements[6]*=f,fi.elements[8]*=d,fi.elements[9]*=d,fi.elements[10]*=d,t.setFromRotationMatrix(fi),n.x=s,n.y=o,n.z=a,this}makePerspective(e,t,n,r,s,o,a=Oi){let l=this.elements,h=2*s/(t-e),f=2*s/(n-r),d=(t+e)/(t-e),m=(n+r)/(n-r),v,M;if(a===Oi)v=-(o+s)/(o-s),M=-2*o*s/(o-s);else if(a===ja)v=-o/(o-s),M=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=f,l[9]=m,l[13]=0,l[2]=0,l[6]=0,l[10]=v,l[14]=M,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,r,s,o,a=Oi){let l=this.elements,h=1/(t-e),f=1/(n-r),d=1/(o-s),m=(t+e)*h,v=(n+r)*f,M,x;if(a===Oi)M=(o+s)*d,x=-2*d;else if(a===ja)M=s*d,x=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*h,l[4]=0,l[8]=0,l[12]=-m,l[1]=0,l[5]=2*f,l[9]=0,l[13]=-v,l[2]=0,l[6]=0,l[10]=x,l[14]=-M,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},rs=new G,fi=new Nt,Fy=new G(0,0,0),By=new G(1,1,1),tr=new G,_a=new G,jn=new G,Td=new Nt,Rd=new gi,ec=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],h=r[5],f=r[9],d=r[2],m=r[6],v=r[10];switch(t){case"XYZ":this._y=Math.asin(Dn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-f,v),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(m,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Dn(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(a,v),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(Dn(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(-d,v),this._z=Math.atan2(-o,h)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Dn(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(m,v),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,h));break;case"YZX":this._z=Math.asin(Dn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,h),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(a,v));break;case"XZY":this._z=Math.asin(-Dn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(m,h),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-f,v),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Td.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Td,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Rd.setFromEuler(this),this.setFromQuaternion(Rd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ec.DEFAULT_ORDER="XYZ";var Io=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},ky=0,Cd=new G,ss=new gi,Ci=new Nt,xa=new G,mo=new G,zy=new G,Hy=new gi,Pd=new G(1,0,0),Id=new G(0,1,0),Ld=new G(0,0,1),Vy={type:"added"},Gy={type:"removed"},un=class i extends lr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ky++}),this.uuid=mi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new G,t=new ec,n=new gi,r=new G(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Nt},normalMatrix:{value:new Ft}}),this.matrix=new Nt,this.matrixWorld=new Nt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Io,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ss.setFromAxisAngle(e,t),this.quaternion.multiply(ss),this}rotateOnWorldAxis(e,t){return ss.setFromAxisAngle(e,t),this.quaternion.premultiply(ss),this}rotateX(e){return this.rotateOnAxis(Pd,e)}rotateY(e){return this.rotateOnAxis(Id,e)}rotateZ(e){return this.rotateOnAxis(Ld,e)}translateOnAxis(e,t){return Cd.copy(e).applyQuaternion(this.quaternion),this.position.add(Cd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Pd,e)}translateY(e){return this.translateOnAxis(Id,e)}translateZ(e){return this.translateOnAxis(Ld,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ci.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?xa.copy(e):xa.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),mo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ci.lookAt(mo,xa,this.up):Ci.lookAt(xa,mo,this.up),this.quaternion.setFromRotationMatrix(Ci),r&&(Ci.extractRotation(r.matrixWorld),ss.setFromRotationMatrix(Ci),this.quaternion.premultiply(ss.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(Vy)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Gy)),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ci.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ci.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ci),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(mo,e,zy),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(mo,Hy,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++){let s=t[n];(s.matrixWorldAutoUpdate===!0||e===!0)&&s.updateMatrixWorld(e)}}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++){let a=r[s];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),r.maxGeometryCount=this._maxGeometryCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let h=0,f=l.length;h<f;h++){let d=l[h];s(e.shapes,d)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,h=this.material.length;l<h;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),h=o(e.textures),f=o(e.images),d=o(e.shapes),m=o(e.skeletons),v=o(e.animations),M=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),h.length>0&&(n.textures=h),f.length>0&&(n.images=f),d.length>0&&(n.shapes=d),m.length>0&&(n.skeletons=m),v.length>0&&(n.animations=v),M.length>0&&(n.nodes=M)}return n.object=r,n;function o(a){let l=[];for(let h in a){let f=a[h];delete f.metadata,l.push(f)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}};un.DEFAULT_UP=new G(0,1,0);un.DEFAULT_MATRIX_AUTO_UPDATE=!0;un.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var di=new G,Pi=new G,Yl=new G,Ii=new G,os=new G,as=new G,Dd=new G,jl=new G,Zl=new G,Jl=new G,ba=!1,Ur=class i{constructor(e=new G,t=new G,n=new G){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),di.subVectors(e,t),r.cross(di);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){di.subVectors(r,t),Pi.subVectors(n,t),Yl.subVectors(e,t);let o=di.dot(di),a=di.dot(Pi),l=di.dot(Yl),h=Pi.dot(Pi),f=Pi.dot(Yl),d=o*h-a*a;if(d===0)return s.set(0,0,0),null;let m=1/d,v=(h*l-a*f)*m,M=(o*f-a*l)*m;return s.set(1-v-M,M,v)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Ii)===null?!1:Ii.x>=0&&Ii.y>=0&&Ii.x+Ii.y<=1}static getUV(e,t,n,r,s,o,a,l){return ba===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),ba=!0),this.getInterpolation(e,t,n,r,s,o,a,l)}static getInterpolation(e,t,n,r,s,o,a,l){return this.getBarycoord(e,t,n,r,Ii)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Ii.x),l.addScaledVector(o,Ii.y),l.addScaledVector(a,Ii.z),l)}static isFrontFacing(e,t,n,r){return di.subVectors(n,t),Pi.subVectors(e,t),di.cross(Pi).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return di.subVectors(this.c,this.b),Pi.subVectors(this.a,this.b),di.cross(Pi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,n,r,s){return ba===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),ba=!0),i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,o,a;os.subVectors(r,n),as.subVectors(s,n),jl.subVectors(e,n);let l=os.dot(jl),h=as.dot(jl);if(l<=0&&h<=0)return t.copy(n);Zl.subVectors(e,r);let f=os.dot(Zl),d=as.dot(Zl);if(f>=0&&d<=f)return t.copy(r);let m=l*d-f*h;if(m<=0&&l>=0&&f<=0)return o=l/(l-f),t.copy(n).addScaledVector(os,o);Jl.subVectors(e,s);let v=os.dot(Jl),M=as.dot(Jl);if(M>=0&&v<=M)return t.copy(s);let x=v*h-l*M;if(x<=0&&h>=0&&M<=0)return a=h/(h-M),t.copy(n).addScaledVector(as,a);let y=f*M-v*d;if(y<=0&&d-f>=0&&v-M>=0)return Dd.subVectors(s,r),a=(d-f)/(d-f+(v-M)),t.copy(r).addScaledVector(Dd,a);let g=1/(y+x+m);return o=x*g,a=m*g,t.copy(n).addScaledVector(os,o).addScaledVector(as,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Gp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},nr={h:0,s:0,l:0},Ma={h:0,s:0,l:0};function $l(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var at=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=cn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Kt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,r=Kt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Kt.toWorkingColorSpace(this,r),this}setHSL(e,t,n,r=Kt.workingColorSpace){if(e=Qu(e,1),t=Dn(t,0,1),n=Dn(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=$l(o,s,e+1/3),this.g=$l(o,s,e),this.b=$l(o,s,e-1/3)}return Kt.toWorkingColorSpace(this,r),this}setStyle(e,t=cn){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=cn){let n=Gp[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ss(e.r),this.g=Ss(e.g),this.b=Ss(e.b),this}copyLinearToSRGB(e){return this.r=zl(e.r),this.g=zl(e.g),this.b=zl(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=cn){return Kt.fromWorkingColorSpace(Ln.copy(this),e),Math.round(Dn(Ln.r*255,0,255))*65536+Math.round(Dn(Ln.g*255,0,255))*256+Math.round(Dn(Ln.b*255,0,255))}getHexString(e=cn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Kt.workingColorSpace){Kt.fromWorkingColorSpace(Ln.copy(this),t);let n=Ln.r,r=Ln.g,s=Ln.b,o=Math.max(n,r,s),a=Math.min(n,r,s),l,h,f=(a+o)/2;if(a===o)l=0,h=0;else{let d=o-a;switch(h=f<=.5?d/(o+a):d/(2-o-a),o){case n:l=(r-s)/d+(r<s?6:0);break;case r:l=(s-n)/d+2;break;case s:l=(n-r)/d+4;break}l/=6}return e.h=l,e.s=h,e.l=f,e}getRGB(e,t=Kt.workingColorSpace){return Kt.fromWorkingColorSpace(Ln.copy(this),t),e.r=Ln.r,e.g=Ln.g,e.b=Ln.b,e}getStyle(e=cn){Kt.fromWorkingColorSpace(Ln.copy(this),e);let t=Ln.r,n=Ln.g,r=Ln.b;return e!==cn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(nr),this.setHSL(nr.h+e,nr.s+t,nr.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(nr),e.getHSL(Ma);let n=Ao(nr.h,Ma.h,t),r=Ao(nr.s,Ma.s,t),s=Ao(nr.l,Ma.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ln=new at;at.NAMES=Gp;var Wy=0,Xn=class extends lr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Wy++}),this.uuid=mi(),this.name="",this.type="Material",this.blending=Ms,this.side=bi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=du,this.blendDst=pu,this.blendEquation=Nr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new at(0,0,0),this.blendAlpha=0,this.depthFunc=Wa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=xd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Qr,this.stencilZFail=Qr,this.stencilZPass=Qr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ms&&(n.blending=this.blending),this.side!==bi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==du&&(n.blendSrc=this.blendSrc),this.blendDst!==pu&&(n.blendDst=this.blendDst),this.blendEquation!==Nr&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Wa&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==xd&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Qr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Qr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Qr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},kn=class extends Xn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new at(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Cp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var pn=new G,Sa=new wt,vn=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=vu,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Ni,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Sa.fromBufferAttribute(this,t),Sa.applyMatrix3(e),this.setXY(t,Sa.x,Sa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)pn.fromBufferAttribute(this,t),pn.applyMatrix3(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)pn.fromBufferAttribute(this,t),pn.applyMatrix4(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)pn.fromBufferAttribute(this,t),pn.applyNormalMatrix(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)pn.fromBufferAttribute(this,t),pn.transformDirection(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=xi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=jt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=xi(t,this.array)),t}setX(e,t){return this.normalized&&(t=jt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=xi(t,this.array)),t}setY(e,t){return this.normalized&&(t=jt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=xi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=jt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=xi(t,this.array)),t}setW(e,t){return this.normalized&&(t=jt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=jt(t,this.array),n=jt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=jt(t,this.array),n=jt(n,this.array),r=jt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=jt(t,this.array),n=jt(n,this.array),r=jt(r,this.array),s=jt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==vu&&(e.usage=this.usage),e}};var tc=class extends vn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var nc=class extends vn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var rn=class extends vn{constructor(e,t,n){super(new Float32Array(e),t,n)}};var Xy=0,ni=new Nt,Ql=new un,cs=new G,Zn=new Wn,go=new Wn,Sn=new G,wn=class i extends lr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Xy++}),this.uuid=mi(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Vp(e)?nc:tc)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Ft().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ni.makeRotationFromQuaternion(e),this.applyMatrix4(ni),this}rotateX(e){return ni.makeRotationX(e),this.applyMatrix4(ni),this}rotateY(e){return ni.makeRotationY(e),this.applyMatrix4(ni),this}rotateZ(e){return ni.makeRotationZ(e),this.applyMatrix4(ni),this}translate(e,t,n){return ni.makeTranslation(e,t,n),this.applyMatrix4(ni),this}scale(e,t,n){return ni.makeScale(e,t,n),this.applyMatrix4(ni),this}lookAt(e){return Ql.lookAt(e),Ql.updateMatrix(),this.applyMatrix4(Ql.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(cs).negate(),this.translate(cs.x,cs.y,cs.z),this}setFromPoints(e){let t=[];for(let n=0,r=e.length;n<r;n++){let s=e[n];t.push(s.x,s.y,s.z||0)}return this.setAttribute("position",new rn(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Wn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];Zn.setFromBufferAttribute(s),this.morphTargetsRelative?(Sn.addVectors(this.boundingBox.min,Zn.min),this.boundingBox.expandByPoint(Sn),Sn.addVectors(this.boundingBox.max,Zn.max),this.boundingBox.expandByPoint(Sn)):(this.boundingBox.expandByPoint(Zn.min),this.boundingBox.expandByPoint(Zn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new $n);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new G,1/0);return}if(e){let n=this.boundingSphere.center;if(Zn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];go.setFromBufferAttribute(a),this.morphTargetsRelative?(Sn.addVectors(Zn.min,go.min),Zn.expandByPoint(Sn),Sn.addVectors(Zn.max,go.max),Zn.expandByPoint(Sn)):(Zn.expandByPoint(go.min),Zn.expandByPoint(go.max))}Zn.getCenter(n);let r=0;for(let s=0,o=e.count;s<o;s++)Sn.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(Sn));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],l=this.morphTargetsRelative;for(let h=0,f=a.count;h<f;h++)Sn.fromBufferAttribute(a,h),l&&(cs.fromBufferAttribute(e,h),Sn.add(cs)),r=Math.max(r,n.distanceToSquared(Sn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.array,r=t.position.array,s=t.normal.array,o=t.uv.array,a=r.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new vn(new Float32Array(4*a),4));let l=this.getAttribute("tangent").array,h=[],f=[];for(let I=0;I<a;I++)h[I]=new G,f[I]=new G;let d=new G,m=new G,v=new G,M=new wt,x=new wt,y=new wt,g=new G,A=new G;function S(I,W,q){d.fromArray(r,I*3),m.fromArray(r,W*3),v.fromArray(r,q*3),M.fromArray(o,I*2),x.fromArray(o,W*2),y.fromArray(o,q*2),m.sub(d),v.sub(d),x.sub(M),y.sub(M);let me=1/(x.x*y.y-y.x*x.y);isFinite(me)&&(g.copy(m).multiplyScalar(y.y).addScaledVector(v,-x.y).multiplyScalar(me),A.copy(v).multiplyScalar(x.x).addScaledVector(m,-y.x).multiplyScalar(me),h[I].add(g),h[W].add(g),h[q].add(g),f[I].add(A),f[W].add(A),f[q].add(A))}let C=this.groups;C.length===0&&(C=[{start:0,count:n.length}]);for(let I=0,W=C.length;I<W;++I){let q=C[I],me=q.start,H=q.count;for(let $=me,ce=me+H;$<ce;$+=3)S(n[$+0],n[$+1],n[$+2])}let B=new G,O=new G,E=new G,k=new G;function R(I){E.fromArray(s,I*3),k.copy(E);let W=h[I];B.copy(W),B.sub(E.multiplyScalar(E.dot(W))).normalize(),O.crossVectors(k,W);let me=O.dot(f[I])<0?-1:1;l[I*4]=B.x,l[I*4+1]=B.y,l[I*4+2]=B.z,l[I*4+3]=me}for(let I=0,W=C.length;I<W;++I){let q=C[I],me=q.start,H=q.count;for(let $=me,ce=me+H;$<ce;$+=3)R(n[$+0]),R(n[$+1]),R(n[$+2])}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new vn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let m=0,v=n.count;m<v;m++)n.setXYZ(m,0,0,0);let r=new G,s=new G,o=new G,a=new G,l=new G,h=new G,f=new G,d=new G;if(e)for(let m=0,v=e.count;m<v;m+=3){let M=e.getX(m+0),x=e.getX(m+1),y=e.getX(m+2);r.fromBufferAttribute(t,M),s.fromBufferAttribute(t,x),o.fromBufferAttribute(t,y),f.subVectors(o,s),d.subVectors(r,s),f.cross(d),a.fromBufferAttribute(n,M),l.fromBufferAttribute(n,x),h.fromBufferAttribute(n,y),a.add(f),l.add(f),h.add(f),n.setXYZ(M,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(y,h.x,h.y,h.z)}else for(let m=0,v=t.count;m<v;m+=3)r.fromBufferAttribute(t,m+0),s.fromBufferAttribute(t,m+1),o.fromBufferAttribute(t,m+2),f.subVectors(o,s),d.subVectors(r,s),f.cross(d),n.setXYZ(m+0,f.x,f.y,f.z),n.setXYZ(m+1,f.x,f.y,f.z),n.setXYZ(m+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Sn.fromBufferAttribute(e,t),Sn.normalize(),e.setXYZ(t,Sn.x,Sn.y,Sn.z)}toNonIndexed(){function e(a,l){let h=a.array,f=a.itemSize,d=a.normalized,m=new h.constructor(l.length*f),v=0,M=0;for(let x=0,y=l.length;x<y;x++){a.isInterleavedBufferAttribute?v=l[x]*a.data.stride+a.offset:v=l[x]*f;for(let g=0;g<f;g++)m[M++]=h[v++]}return new vn(m,f,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let a in r){let l=r[a],h=e(l,n);t.setAttribute(a,h)}let s=this.morphAttributes;for(let a in s){let l=[],h=s[a];for(let f=0,d=h.length;f<d;f++){let m=h[f],v=e(m,n);l.push(v)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let h=o[a];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(e[h]=l[h]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let h=n[l];e.data.attributes[l]=h.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],f=[];for(let d=0,m=h.length;d<m;d++){let v=h[d];f.push(v.toJSON(e.data))}f.length>0&&(r[l]=f,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let r=e.attributes;for(let h in r){let f=r[h];this.setAttribute(h,f.clone(t))}let s=e.morphAttributes;for(let h in s){let f=[],d=s[h];for(let m=0,v=d.length;m<v;m++)f.push(d[m].clone(t));this.morphAttributes[h]=f}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let h=0,f=o.length;h<f;h++){let d=o[h];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Nd=new Nt,Ir=new Vr,wa=new $n,Od=new G,ls=new G,us=new G,hs=new G,eu=new G,Aa=new G,Ea=new wt,Ta=new wt,Ra=new wt,Ud=new G,Fd=new G,Bd=new G,Ca=new G,Pa=new G,ln=class extends un{constructor(e=new wn,t=new kn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){Aa.set(0,0,0);for(let l=0,h=s.length;l<h;l++){let f=a[l],d=s[l];f!==0&&(eu.fromBufferAttribute(d,e),o?Aa.addScaledVector(eu,f):Aa.addScaledVector(eu.sub(t),f))}t.add(Aa)}return t}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),wa.copy(n.boundingSphere),wa.applyMatrix4(s),Ir.copy(e.ray).recast(e.near),!(wa.containsPoint(Ir.origin)===!1&&(Ir.intersectSphere(wa,Od)===null||Ir.origin.distanceToSquared(Od)>(e.far-e.near)**2))&&(Nd.copy(s).invert(),Ir.copy(e.ray).applyMatrix4(Nd),!(n.boundingBox!==null&&Ir.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ir)))}_computeIntersections(e,t,n){let r,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,h=s.attributes.uv,f=s.attributes.uv1,d=s.attributes.normal,m=s.groups,v=s.drawRange;if(a!==null)if(Array.isArray(o))for(let M=0,x=m.length;M<x;M++){let y=m[M],g=o[y.materialIndex],A=Math.max(y.start,v.start),S=Math.min(a.count,Math.min(y.start+y.count,v.start+v.count));for(let C=A,B=S;C<B;C+=3){let O=a.getX(C),E=a.getX(C+1),k=a.getX(C+2);r=Ia(this,g,e,n,h,f,d,O,E,k),r&&(r.faceIndex=Math.floor(C/3),r.face.materialIndex=y.materialIndex,t.push(r))}}else{let M=Math.max(0,v.start),x=Math.min(a.count,v.start+v.count);for(let y=M,g=x;y<g;y+=3){let A=a.getX(y),S=a.getX(y+1),C=a.getX(y+2);r=Ia(this,o,e,n,h,f,d,A,S,C),r&&(r.faceIndex=Math.floor(y/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let M=0,x=m.length;M<x;M++){let y=m[M],g=o[y.materialIndex],A=Math.max(y.start,v.start),S=Math.min(l.count,Math.min(y.start+y.count,v.start+v.count));for(let C=A,B=S;C<B;C+=3){let O=C,E=C+1,k=C+2;r=Ia(this,g,e,n,h,f,d,O,E,k),r&&(r.faceIndex=Math.floor(C/3),r.face.materialIndex=y.materialIndex,t.push(r))}}else{let M=Math.max(0,v.start),x=Math.min(l.count,v.start+v.count);for(let y=M,g=x;y<g;y+=3){let A=y,S=y+1,C=y+2;r=Ia(this,o,e,n,h,f,d,A,S,C),r&&(r.faceIndex=Math.floor(y/3),t.push(r))}}}};function qy(i,e,t,n,r,s,o,a){let l;if(e.side===Gn?l=n.intersectTriangle(o,s,r,!0,a):l=n.intersectTriangle(r,s,o,e.side===bi,a),l===null)return null;Pa.copy(a),Pa.applyMatrix4(i.matrixWorld);let h=t.ray.origin.distanceTo(Pa);return h<t.near||h>t.far?null:{distance:h,point:Pa.clone(),object:i}}function Ia(i,e,t,n,r,s,o,a,l,h){i.getVertexPosition(a,ls),i.getVertexPosition(l,us),i.getVertexPosition(h,hs);let f=qy(i,e,t,n,ls,us,hs,Ca);if(f){r&&(Ea.fromBufferAttribute(r,a),Ta.fromBufferAttribute(r,l),Ra.fromBufferAttribute(r,h),f.uv=Ur.getInterpolation(Ca,ls,us,hs,Ea,Ta,Ra,new wt)),s&&(Ea.fromBufferAttribute(s,a),Ta.fromBufferAttribute(s,l),Ra.fromBufferAttribute(s,h),f.uv1=Ur.getInterpolation(Ca,ls,us,hs,Ea,Ta,Ra,new wt),f.uv2=f.uv1),o&&(Ud.fromBufferAttribute(o,a),Fd.fromBufferAttribute(o,l),Bd.fromBufferAttribute(o,h),f.normal=Ur.getInterpolation(Ca,ls,us,hs,Ud,Fd,Bd,new G),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));let d={a,b:l,c:h,normal:new G,materialIndex:0};Ur.getNormal(ls,us,hs,d.normal),f.face=d}return f}var Fi=class i extends wn{constructor(e=1,t=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let l=[],h=[],f=[],d=[],m=0,v=0;M("z","y","x",-1,-1,n,t,e,o,s,0),M("z","y","x",1,-1,n,t,-e,o,s,1),M("x","z","y",1,1,e,n,t,r,o,2),M("x","z","y",1,-1,e,n,-t,r,o,3),M("x","y","z",1,-1,e,t,n,r,s,4),M("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new rn(h,3)),this.setAttribute("normal",new rn(f,3)),this.setAttribute("uv",new rn(d,2));function M(x,y,g,A,S,C,B,O,E,k,R){let I=C/E,W=B/k,q=C/2,me=B/2,H=O/2,$=E+1,ce=k+1,le=0,oe=0,de=new G;for(let we=0;we<ce;we++){let Ee=we*W-me;for(let Ae=0;Ae<$;Ae++){let ee=Ae*I-q;de[x]=ee*A,de[y]=Ee*S,de[g]=H,h.push(de.x,de.y,de.z),de[x]=0,de[y]=0,de[g]=O>0?1:-1,f.push(de.x,de.y,de.z),d.push(Ae/E),d.push(1-we/k),le+=1}}for(let we=0;we<k;we++)for(let Ee=0;Ee<E;Ee++){let Ae=m+Ee+$*we,ee=m+Ee+$*(we+1),Se=m+(Ee+1)+$*(we+1),De=m+(Ee+1)+$*we;l.push(Ae,ee,De),l.push(ee,Se,De),oe+=6}a.addGroup(v,oe,R),v+=oe,m+=le}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Ps(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function Fn(i){let e={};for(let t=0;t<i.length;t++){let n=Ps(i[t]);for(let r in n)e[r]=n[r]}return e}function Ky(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Wp(i){return i.getRenderTarget()===null?i.outputColorSpace:Kt.workingColorSpace}var Yy={clone:Ps,merge:Fn},jy=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Zy=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Bi=class extends Xn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=jy,this.fragmentShader=Zy,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ps(e.uniforms),this.uniformsGroups=Ky(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},ic=class extends un{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Nt,this.projectionMatrix=new Nt,this.projectionMatrixInverse=new Nt,this.coordinateSystem=Oi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Tn=class extends ic{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Cs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(wo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Cs*2*Math.atan(Math.tan(wo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,n,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(wo*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,h=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*n/h,r*=o.width/l,n*=o.height/h}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},fs=-90,ds=1,Mu=class extends un{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Tn(fs,ds,e,t);r.layers=this.layers,this.add(r);let s=new Tn(fs,ds,e,t);s.layers=this.layers,this.add(s);let o=new Tn(fs,ds,e,t);o.layers=this.layers,this.add(o);let a=new Tn(fs,ds,e,t);a.layers=this.layers,this.add(a);let l=new Tn(fs,ds,e,t);l.layers=this.layers,this.add(l);let h=new Tn(fs,ds,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,o,a,l]=t;for(let h of t)this.remove(h);if(e===Oi)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ja)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let h of t)this.add(h),h.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,h,f]=this.children,d=e.getRenderTarget(),m=e.getActiveCubeFace(),v=e.getActiveMipmapLevel(),M=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,o),e.setRenderTarget(n,2,r),e.render(t,a),e.setRenderTarget(n,3,r),e.render(t,l),e.setRenderTarget(n,4,r),e.render(t,h),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,r),e.render(t,f),e.setRenderTarget(d,m,v),e.xr.enabled=M,n.texture.needsPMREMUpdate=!0}},rc=class extends Rn{constructor(e,t,n,r,s,o,a,l,h,f){e=e!==void 0?e:[],t=t!==void 0?t:As,super(e,t,n,r,s,o,a,l,h,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Su=class extends Ui{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];t.encoding!==void 0&&(Eo("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===kr?cn:ri),this.texture=new rc(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Bn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new Fi(5,5,5),s=new Bi({name:"CubemapFromEquirect",uniforms:Ps(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Gn,blending:sr});s.uniforms.tEquirect.value=t;let o=new ln(r,s),a=t.minFilter;return t.minFilter===cr&&(t.minFilter=Bn),new Mu(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,r){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,r);e.setRenderTarget(s)}},tu=new G,Jy=new G,$y=new Ft,pi=class{constructor(e=new G(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=tu.subVectors(n,t).cross(Jy.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(tu),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||$y.getNormalMatrix(e),r=this.coplanarPoint(tu).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Lr=new $n,La=new G,Lo=class{constructor(e=new pi,t=new pi,n=new pi,r=new pi,s=new pi,o=new pi){this.planes=[e,t,n,r,s,o]}set(e,t,n,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Oi){let n=this.planes,r=e.elements,s=r[0],o=r[1],a=r[2],l=r[3],h=r[4],f=r[5],d=r[6],m=r[7],v=r[8],M=r[9],x=r[10],y=r[11],g=r[12],A=r[13],S=r[14],C=r[15];if(n[0].setComponents(l-s,m-h,y-v,C-g).normalize(),n[1].setComponents(l+s,m+h,y+v,C+g).normalize(),n[2].setComponents(l+o,m+f,y+M,C+A).normalize(),n[3].setComponents(l-o,m-f,y-M,C-A).normalize(),n[4].setComponents(l-a,m-d,y-x,C-S).normalize(),t===Oi)n[5].setComponents(l+a,m+d,y+x,C+S).normalize();else if(t===ja)n[5].setComponents(a,d,x,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Lr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Lr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Lr)}intersectsSprite(e){return Lr.center.set(0,0,0),Lr.radius=.7071067811865476,Lr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Lr)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(La.x=r.normal.x>0?e.max.x:e.min.x,La.y=r.normal.y>0?e.max.y:e.min.y,La.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(La)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Xp(){let i=null,e=!1,t=null,n=null;function r(s,o){t(s,o),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function Qy(i,e){let t=e.isWebGL2,n=new WeakMap;function r(h,f){let d=h.array,m=h.usage,v=d.byteLength,M=i.createBuffer();i.bindBuffer(f,M),i.bufferData(f,d,m),h.onUploadCallback();let x;if(d instanceof Float32Array)x=i.FLOAT;else if(d instanceof Uint16Array)if(h.isFloat16BufferAttribute)if(t)x=i.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else x=i.UNSIGNED_SHORT;else if(d instanceof Int16Array)x=i.SHORT;else if(d instanceof Uint32Array)x=i.UNSIGNED_INT;else if(d instanceof Int32Array)x=i.INT;else if(d instanceof Int8Array)x=i.BYTE;else if(d instanceof Uint8Array)x=i.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)x=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:M,type:x,bytesPerElement:d.BYTES_PER_ELEMENT,version:h.version,size:v}}function s(h,f,d){let m=f.array,v=f._updateRange,M=f.updateRanges;if(i.bindBuffer(d,h),v.count===-1&&M.length===0&&i.bufferSubData(d,0,m),M.length!==0){for(let x=0,y=M.length;x<y;x++){let g=M[x];t?i.bufferSubData(d,g.start*m.BYTES_PER_ELEMENT,m,g.start,g.count):i.bufferSubData(d,g.start*m.BYTES_PER_ELEMENT,m.subarray(g.start,g.start+g.count))}f.clearUpdateRanges()}v.count!==-1&&(t?i.bufferSubData(d,v.offset*m.BYTES_PER_ELEMENT,m,v.offset,v.count):i.bufferSubData(d,v.offset*m.BYTES_PER_ELEMENT,m.subarray(v.offset,v.offset+v.count)),v.count=-1),f.onUploadCallback()}function o(h){return h.isInterleavedBufferAttribute&&(h=h.data),n.get(h)}function a(h){h.isInterleavedBufferAttribute&&(h=h.data);let f=n.get(h);f&&(i.deleteBuffer(f.buffer),n.delete(h))}function l(h,f){if(h.isGLBufferAttribute){let m=n.get(h);(!m||m.version<h.version)&&n.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}h.isInterleavedBufferAttribute&&(h=h.data);let d=n.get(h);if(d===void 0)n.set(h,r(h,f));else if(d.version<h.version){if(d.size!==h.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(d.buffer,h,f),d.version=h.version}}return{get:o,remove:a,update:l}}var Do=class i extends wn{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(n),l=Math.floor(r),h=a+1,f=l+1,d=e/a,m=t/l,v=[],M=[],x=[],y=[];for(let g=0;g<f;g++){let A=g*m-o;for(let S=0;S<h;S++){let C=S*d-s;M.push(C,-A,0),x.push(0,0,1),y.push(S/a),y.push(1-g/l)}}for(let g=0;g<l;g++)for(let A=0;A<a;A++){let S=A+h*g,C=A+h*(g+1),B=A+1+h*(g+1),O=A+1+h*g;v.push(S,C,O),v.push(C,B,O)}this.setIndex(v),this.setAttribute("position",new rn(M,3)),this.setAttribute("normal",new rn(x,3)),this.setAttribute("uv",new rn(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},e_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,t_=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,n_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,i_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,r_=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,s_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,o_=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,a_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,c_=`#ifdef USE_BATCHING
	attribute float batchId;
	uniform highp sampler2D batchingTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,l_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,u_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,h_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,f_=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,d_=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,p_=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,m_=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#pragma unroll_loop_start
	for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
		plane = clippingPlanes[ i ];
		if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
	}
	#pragma unroll_loop_end
	#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
		bool clipped = true;
		#pragma unroll_loop_start
		for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
		}
		#pragma unroll_loop_end
		if ( clipped ) discard;
	#endif
#endif`,g_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,v_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,y_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,__=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,x_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,b_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,M_=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,S_=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,w_=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,A_=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,E_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,T_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,R_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,C_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,P_="gl_FragColor = linearToOutputTexel( gl_FragColor );",I_=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}
vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return sRGBTransferOETF( value );
}`,L_=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,D_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,N_=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,O_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,U_=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,F_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,B_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,k_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,z_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,H_=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,V_=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,G_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,W_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,X_=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,q_=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	#if defined ( LEGACY_LIGHTS )
		if ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
			return pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );
		}
		return 1.0;
	#else
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
		if ( cutoffDistance > 0.0 ) {
			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
		}
		return distanceFalloff;
	#endif
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,K_=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Y_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,j_=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Z_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,J_=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,$_=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Q_=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,ex=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,tx=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,nx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ix=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,rx=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sx=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,ox=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,ax=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,cx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,lx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,ux=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,hx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,fx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,dx=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,px=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
		objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
		objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
		objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
	#endif
#endif`,mx=`#ifdef USE_MORPHTARGETS
	uniform float morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
		uniform sampler2DArray morphTargetsTexture;
		uniform ivec2 morphTargetsTextureSize;
		vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
			int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
			int y = texelIndex / morphTargetsTextureSize.x;
			int x = texelIndex - y * morphTargetsTextureSize.x;
			ivec3 morphUV = ivec3( x, y, morphTargetIndex );
			return texelFetch( morphTargetsTexture, morphUV, 0 );
		}
	#else
		#ifndef USE_MORPHNORMALS
			uniform float morphTargetInfluences[ 8 ];
		#else
			uniform float morphTargetInfluences[ 4 ];
		#endif
	#endif
#endif`,gx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		transformed += morphTarget0 * morphTargetInfluences[ 0 ];
		transformed += morphTarget1 * morphTargetInfluences[ 1 ];
		transformed += morphTarget2 * morphTargetInfluences[ 2 ];
		transformed += morphTarget3 * morphTargetInfluences[ 3 ];
		#ifndef USE_MORPHNORMALS
			transformed += morphTarget4 * morphTargetInfluences[ 4 ];
			transformed += morphTarget5 * morphTargetInfluences[ 5 ];
			transformed += morphTarget6 * morphTargetInfluences[ 6 ];
			transformed += morphTarget7 * morphTargetInfluences[ 7 ];
		#endif
	#endif
#endif`,vx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,yx=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,_x=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,bx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Mx=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Sx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,wx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ax=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ex=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Tx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Rx=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Cx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Px=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ix=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Lx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Dx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Nx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ox=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return shadow;
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
		vec3 lightToPosition = shadowCoord.xyz;
		float dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );		dp += shadowBias;
		vec3 bd3D = normalize( lightToPosition );
		#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
			vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
			return (
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
			) * ( 1.0 / 9.0 );
		#else
			return texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
		#endif
	}
#endif`,Ux=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Fx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Bx=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,kx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,zx=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Hx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Vx=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Gx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Wx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Xx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,qx=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 OptimizedCineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color *= toneMappingExposure;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	return color;
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Kx=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Yx=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
		vec3 refractedRayExit = position + transmissionRay;
		vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
		vec2 refractionCoords = ndcPos.xy / ndcPos.w;
		refractionCoords += 1.0;
		refractionCoords /= 2.0;
		vec4 transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
		vec3 transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,jx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Zx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Jx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,$x=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Qx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,eb=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,nb=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ib=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,rb=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sb=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,ob=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#endif
}`,ab=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,cb=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,lb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ub=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hb=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,fb=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,db=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,pb=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,mb=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,gb=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,vb=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,yb=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,_b=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,xb=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), opacity );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,bb=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Mb=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Sb=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,wb=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ab=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Eb=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Tb=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Rb=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Cb=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Pb=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Ib=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Lb=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Ot={alphahash_fragment:e_,alphahash_pars_fragment:t_,alphamap_fragment:n_,alphamap_pars_fragment:i_,alphatest_fragment:r_,alphatest_pars_fragment:s_,aomap_fragment:o_,aomap_pars_fragment:a_,batching_pars_vertex:c_,batching_vertex:l_,begin_vertex:u_,beginnormal_vertex:h_,bsdfs:f_,iridescence_fragment:d_,bumpmap_pars_fragment:p_,clipping_planes_fragment:m_,clipping_planes_pars_fragment:g_,clipping_planes_pars_vertex:v_,clipping_planes_vertex:y_,color_fragment:__,color_pars_fragment:x_,color_pars_vertex:b_,color_vertex:M_,common:S_,cube_uv_reflection_fragment:w_,defaultnormal_vertex:A_,displacementmap_pars_vertex:E_,displacementmap_vertex:T_,emissivemap_fragment:R_,emissivemap_pars_fragment:C_,colorspace_fragment:P_,colorspace_pars_fragment:I_,envmap_fragment:L_,envmap_common_pars_fragment:D_,envmap_pars_fragment:N_,envmap_pars_vertex:O_,envmap_physical_pars_fragment:K_,envmap_vertex:U_,fog_vertex:F_,fog_pars_vertex:B_,fog_fragment:k_,fog_pars_fragment:z_,gradientmap_pars_fragment:H_,lightmap_fragment:V_,lightmap_pars_fragment:G_,lights_lambert_fragment:W_,lights_lambert_pars_fragment:X_,lights_pars_begin:q_,lights_toon_fragment:Y_,lights_toon_pars_fragment:j_,lights_phong_fragment:Z_,lights_phong_pars_fragment:J_,lights_physical_fragment:$_,lights_physical_pars_fragment:Q_,lights_fragment_begin:ex,lights_fragment_maps:tx,lights_fragment_end:nx,logdepthbuf_fragment:ix,logdepthbuf_pars_fragment:rx,logdepthbuf_pars_vertex:sx,logdepthbuf_vertex:ox,map_fragment:ax,map_pars_fragment:cx,map_particle_fragment:lx,map_particle_pars_fragment:ux,metalnessmap_fragment:hx,metalnessmap_pars_fragment:fx,morphcolor_vertex:dx,morphnormal_vertex:px,morphtarget_pars_vertex:mx,morphtarget_vertex:gx,normal_fragment_begin:vx,normal_fragment_maps:yx,normal_pars_fragment:_x,normal_pars_vertex:xx,normal_vertex:bx,normalmap_pars_fragment:Mx,clearcoat_normal_fragment_begin:Sx,clearcoat_normal_fragment_maps:wx,clearcoat_pars_fragment:Ax,iridescence_pars_fragment:Ex,opaque_fragment:Tx,packing:Rx,premultiplied_alpha_fragment:Cx,project_vertex:Px,dithering_fragment:Ix,dithering_pars_fragment:Lx,roughnessmap_fragment:Dx,roughnessmap_pars_fragment:Nx,shadowmap_pars_fragment:Ox,shadowmap_pars_vertex:Ux,shadowmap_vertex:Fx,shadowmask_pars_fragment:Bx,skinbase_vertex:kx,skinning_pars_vertex:zx,skinning_vertex:Hx,skinnormal_vertex:Vx,specularmap_fragment:Gx,specularmap_pars_fragment:Wx,tonemapping_fragment:Xx,tonemapping_pars_fragment:qx,transmission_fragment:Kx,transmission_pars_fragment:Yx,uv_pars_fragment:jx,uv_pars_vertex:Zx,uv_vertex:Jx,worldpos_vertex:$x,background_vert:Qx,background_frag:eb,backgroundCube_vert:tb,backgroundCube_frag:nb,cube_vert:ib,cube_frag:rb,depth_vert:sb,depth_frag:ob,distanceRGBA_vert:ab,distanceRGBA_frag:cb,equirect_vert:lb,equirect_frag:ub,linedashed_vert:hb,linedashed_frag:fb,meshbasic_vert:db,meshbasic_frag:pb,meshlambert_vert:mb,meshlambert_frag:gb,meshmatcap_vert:vb,meshmatcap_frag:yb,meshnormal_vert:_b,meshnormal_frag:xb,meshphong_vert:bb,meshphong_frag:Mb,meshphysical_vert:Sb,meshphysical_frag:wb,meshtoon_vert:Ab,meshtoon_frag:Eb,points_vert:Tb,points_frag:Rb,shadow_vert:Cb,shadow_frag:Pb,sprite_vert:Ib,sprite_frag:Lb},ze={common:{diffuse:{value:new at(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ft},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ft}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ft}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ft}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ft},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ft},normalScale:{value:new wt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ft},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ft}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ft}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ft}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new at(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new at(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0},uvTransform:{value:new Ft}},sprite:{diffuse:{value:new at(16777215)},opacity:{value:1},center:{value:new wt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ft},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0}}},_i={basic:{uniforms:Fn([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.fog]),vertexShader:Ot.meshbasic_vert,fragmentShader:Ot.meshbasic_frag},lambert:{uniforms:Fn([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,ze.lights,{emissive:{value:new at(0)}}]),vertexShader:Ot.meshlambert_vert,fragmentShader:Ot.meshlambert_frag},phong:{uniforms:Fn([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,ze.lights,{emissive:{value:new at(0)},specular:{value:new at(1118481)},shininess:{value:30}}]),vertexShader:Ot.meshphong_vert,fragmentShader:Ot.meshphong_frag},standard:{uniforms:Fn([ze.common,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.roughnessmap,ze.metalnessmap,ze.fog,ze.lights,{emissive:{value:new at(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ot.meshphysical_vert,fragmentShader:Ot.meshphysical_frag},toon:{uniforms:Fn([ze.common,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.gradientmap,ze.fog,ze.lights,{emissive:{value:new at(0)}}]),vertexShader:Ot.meshtoon_vert,fragmentShader:Ot.meshtoon_frag},matcap:{uniforms:Fn([ze.common,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,{matcap:{value:null}}]),vertexShader:Ot.meshmatcap_vert,fragmentShader:Ot.meshmatcap_frag},points:{uniforms:Fn([ze.points,ze.fog]),vertexShader:Ot.points_vert,fragmentShader:Ot.points_frag},dashed:{uniforms:Fn([ze.common,ze.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ot.linedashed_vert,fragmentShader:Ot.linedashed_frag},depth:{uniforms:Fn([ze.common,ze.displacementmap]),vertexShader:Ot.depth_vert,fragmentShader:Ot.depth_frag},normal:{uniforms:Fn([ze.common,ze.bumpmap,ze.normalmap,ze.displacementmap,{opacity:{value:1}}]),vertexShader:Ot.meshnormal_vert,fragmentShader:Ot.meshnormal_frag},sprite:{uniforms:Fn([ze.sprite,ze.fog]),vertexShader:Ot.sprite_vert,fragmentShader:Ot.sprite_frag},background:{uniforms:{uvTransform:{value:new Ft},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ot.background_vert,fragmentShader:Ot.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:Ot.backgroundCube_vert,fragmentShader:Ot.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ot.cube_vert,fragmentShader:Ot.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ot.equirect_vert,fragmentShader:Ot.equirect_frag},distanceRGBA:{uniforms:Fn([ze.common,ze.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ot.distanceRGBA_vert,fragmentShader:Ot.distanceRGBA_frag},shadow:{uniforms:Fn([ze.lights,ze.fog,{color:{value:new at(0)},opacity:{value:1}}]),vertexShader:Ot.shadow_vert,fragmentShader:Ot.shadow_frag}};_i.physical={uniforms:Fn([_i.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ft},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ft},clearcoatNormalScale:{value:new wt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ft},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ft},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ft},sheen:{value:0},sheenColor:{value:new at(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ft},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ft},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ft},transmissionSamplerSize:{value:new wt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ft},attenuationDistance:{value:0},attenuationColor:{value:new at(0)},specularColor:{value:new at(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ft},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ft},anisotropyVector:{value:new wt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ft}}]),vertexShader:Ot.meshphysical_vert,fragmentShader:Ot.meshphysical_frag};var Da={r:0,b:0,g:0};function Db(i,e,t,n,r,s,o){let a=new at(0),l=s===!0?0:1,h,f,d=null,m=0,v=null;function M(y,g){let A=!1,S=g.isScene===!0?g.background:null;S&&S.isTexture&&(S=(g.backgroundBlurriness>0?t:e).get(S)),S===null?x(a,l):S&&S.isColor&&(x(S,1),A=!0);let C=i.xr.getEnvironmentBlendMode();C==="additive"?n.buffers.color.setClear(0,0,0,1,o):C==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||A)&&i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil),S&&(S.isCubeTexture||S.mapping===Ac)?(f===void 0&&(f=new ln(new Fi(1,1,1),new Bi({name:"BackgroundCubeMaterial",uniforms:Ps(_i.backgroundCube.uniforms),vertexShader:_i.backgroundCube.vertexShader,fragmentShader:_i.backgroundCube.fragmentShader,side:Gn,depthTest:!1,depthWrite:!1,fog:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(B,O,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(f)),f.material.uniforms.envMap.value=S,f.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=g.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,f.material.toneMapped=Kt.getTransfer(S.colorSpace)!==an,(d!==S||m!==S.version||v!==i.toneMapping)&&(f.material.needsUpdate=!0,d=S,m=S.version,v=i.toneMapping),f.layers.enableAll(),y.unshift(f,f.geometry,f.material,0,0,null)):S&&S.isTexture&&(h===void 0&&(h=new ln(new Do(2,2),new Bi({name:"BackgroundMaterial",uniforms:Ps(_i.background.uniforms),vertexShader:_i.background.vertexShader,fragmentShader:_i.background.fragmentShader,side:bi,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(h)),h.material.uniforms.t2D.value=S,h.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,h.material.toneMapped=Kt.getTransfer(S.colorSpace)!==an,S.matrixAutoUpdate===!0&&S.updateMatrix(),h.material.uniforms.uvTransform.value.copy(S.matrix),(d!==S||m!==S.version||v!==i.toneMapping)&&(h.material.needsUpdate=!0,d=S,m=S.version,v=i.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null))}function x(y,g){y.getRGB(Da,Wp(i)),n.buffers.color.setClear(Da.r,Da.g,Da.b,g,o)}return{getClearColor:function(){return a},setClearColor:function(y,g=1){a.set(y),l=g,x(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,x(a,l)},render:M}}function Nb(i,e,t,n){let r=i.getParameter(i.MAX_VERTEX_ATTRIBS),s=n.isWebGL2?null:e.get("OES_vertex_array_object"),o=n.isWebGL2||s!==null,a={},l=y(null),h=l,f=!1;function d(H,$,ce,le,oe){let de=!1;if(o){let we=x(le,ce,$);h!==we&&(h=we,v(h.object)),de=g(H,le,ce,oe),de&&A(H,le,ce,oe)}else{let we=$.wireframe===!0;(h.geometry!==le.id||h.program!==ce.id||h.wireframe!==we)&&(h.geometry=le.id,h.program=ce.id,h.wireframe=we,de=!0)}oe!==null&&t.update(oe,i.ELEMENT_ARRAY_BUFFER),(de||f)&&(f=!1,k(H,$,ce,le),oe!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(oe).buffer))}function m(){return n.isWebGL2?i.createVertexArray():s.createVertexArrayOES()}function v(H){return n.isWebGL2?i.bindVertexArray(H):s.bindVertexArrayOES(H)}function M(H){return n.isWebGL2?i.deleteVertexArray(H):s.deleteVertexArrayOES(H)}function x(H,$,ce){let le=ce.wireframe===!0,oe=a[H.id];oe===void 0&&(oe={},a[H.id]=oe);let de=oe[$.id];de===void 0&&(de={},oe[$.id]=de);let we=de[le];return we===void 0&&(we=y(m()),de[le]=we),we}function y(H){let $=[],ce=[],le=[];for(let oe=0;oe<r;oe++)$[oe]=0,ce[oe]=0,le[oe]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:$,enabledAttributes:ce,attributeDivisors:le,object:H,attributes:{},index:null}}function g(H,$,ce,le){let oe=h.attributes,de=$.attributes,we=0,Ee=ce.getAttributes();for(let Ae in Ee)if(Ee[Ae].location>=0){let Se=oe[Ae],De=de[Ae];if(De===void 0&&(Ae==="instanceMatrix"&&H.instanceMatrix&&(De=H.instanceMatrix),Ae==="instanceColor"&&H.instanceColor&&(De=H.instanceColor)),Se===void 0||Se.attribute!==De||De&&Se.data!==De.data)return!0;we++}return h.attributesNum!==we||h.index!==le}function A(H,$,ce,le){let oe={},de=$.attributes,we=0,Ee=ce.getAttributes();for(let Ae in Ee)if(Ee[Ae].location>=0){let Se=de[Ae];Se===void 0&&(Ae==="instanceMatrix"&&H.instanceMatrix&&(Se=H.instanceMatrix),Ae==="instanceColor"&&H.instanceColor&&(Se=H.instanceColor));let De={};De.attribute=Se,Se&&Se.data&&(De.data=Se.data),oe[Ae]=De,we++}h.attributes=oe,h.attributesNum=we,h.index=le}function S(){let H=h.newAttributes;for(let $=0,ce=H.length;$<ce;$++)H[$]=0}function C(H){B(H,0)}function B(H,$){let ce=h.newAttributes,le=h.enabledAttributes,oe=h.attributeDivisors;ce[H]=1,le[H]===0&&(i.enableVertexAttribArray(H),le[H]=1),oe[H]!==$&&((n.isWebGL2?i:e.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](H,$),oe[H]=$)}function O(){let H=h.newAttributes,$=h.enabledAttributes;for(let ce=0,le=$.length;ce<le;ce++)$[ce]!==H[ce]&&(i.disableVertexAttribArray(ce),$[ce]=0)}function E(H,$,ce,le,oe,de,we){we===!0?i.vertexAttribIPointer(H,$,ce,oe,de):i.vertexAttribPointer(H,$,ce,le,oe,de)}function k(H,$,ce,le){if(n.isWebGL2===!1&&(H.isInstancedMesh||le.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;S();let oe=le.attributes,de=ce.getAttributes(),we=$.defaultAttributeValues;for(let Ee in de){let Ae=de[Ee];if(Ae.location>=0){let ee=oe[Ee];if(ee===void 0&&(Ee==="instanceMatrix"&&H.instanceMatrix&&(ee=H.instanceMatrix),Ee==="instanceColor"&&H.instanceColor&&(ee=H.instanceColor)),ee!==void 0){let Se=ee.normalized,De=ee.itemSize,tt=t.get(ee);if(tt===void 0)continue;let $e=tt.buffer,_t=tt.type,xt=tt.bytesPerElement,mt=n.isWebGL2===!0&&(_t===i.INT||_t===i.UNSIGNED_INT||ee.gpuType===Ip);if(ee.isInterleavedBufferAttribute){let vt=ee.data,J=vt.stride,hn=ee.offset;if(vt.isInstancedInterleavedBuffer){for(let it=0;it<Ae.locationSize;it++)B(Ae.location+it,vt.meshPerAttribute);H.isInstancedMesh!==!0&&le._maxInstanceCount===void 0&&(le._maxInstanceCount=vt.meshPerAttribute*vt.count)}else for(let it=0;it<Ae.locationSize;it++)C(Ae.location+it);i.bindBuffer(i.ARRAY_BUFFER,$e);for(let it=0;it<Ae.locationSize;it++)E(Ae.location+it,De/Ae.locationSize,_t,Se,J*xt,(hn+De/Ae.locationSize*it)*xt,mt)}else{if(ee.isInstancedBufferAttribute){for(let vt=0;vt<Ae.locationSize;vt++)B(Ae.location+vt,ee.meshPerAttribute);H.isInstancedMesh!==!0&&le._maxInstanceCount===void 0&&(le._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let vt=0;vt<Ae.locationSize;vt++)C(Ae.location+vt);i.bindBuffer(i.ARRAY_BUFFER,$e);for(let vt=0;vt<Ae.locationSize;vt++)E(Ae.location+vt,De/Ae.locationSize,_t,Se,De*xt,De/Ae.locationSize*vt*xt,mt)}}else if(we!==void 0){let Se=we[Ee];if(Se!==void 0)switch(Se.length){case 2:i.vertexAttrib2fv(Ae.location,Se);break;case 3:i.vertexAttrib3fv(Ae.location,Se);break;case 4:i.vertexAttrib4fv(Ae.location,Se);break;default:i.vertexAttrib1fv(Ae.location,Se)}}}}O()}function R(){q();for(let H in a){let $=a[H];for(let ce in $){let le=$[ce];for(let oe in le)M(le[oe].object),delete le[oe];delete $[ce]}delete a[H]}}function I(H){if(a[H.id]===void 0)return;let $=a[H.id];for(let ce in $){let le=$[ce];for(let oe in le)M(le[oe].object),delete le[oe];delete $[ce]}delete a[H.id]}function W(H){for(let $ in a){let ce=a[$];if(ce[H.id]===void 0)continue;let le=ce[H.id];for(let oe in le)M(le[oe].object),delete le[oe];delete ce[H.id]}}function q(){me(),f=!0,h!==l&&(h=l,v(h.object))}function me(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:d,reset:q,resetDefaultState:me,dispose:R,releaseStatesOfGeometry:I,releaseStatesOfProgram:W,initAttributes:S,enableAttribute:C,disableUnusedAttributes:O}}function Ob(i,e,t,n){let r=n.isWebGL2,s;function o(f){s=f}function a(f,d){i.drawArrays(s,f,d),t.update(d,s,1)}function l(f,d,m){if(m===0)return;let v,M;if(r)v=i,M="drawArraysInstanced";else if(v=e.get("ANGLE_instanced_arrays"),M="drawArraysInstancedANGLE",v===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}v[M](s,f,d,m),t.update(d,s,m)}function h(f,d,m){if(m===0)return;let v=e.get("WEBGL_multi_draw");if(v===null)for(let M=0;M<m;M++)this.render(f[M],d[M]);else{v.multiDrawArraysWEBGL(s,f,0,d,0,m);let M=0;for(let x=0;x<m;x++)M+=d[x];t.update(M,s,1)}}this.setMode=o,this.render=a,this.renderInstances=l,this.renderMultiDraw=h}function Ub(i,e,t){let n;function r(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){let E=e.get("EXT_texture_filter_anisotropic");n=i.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function s(E){if(E==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=typeof WebGL2RenderingContext<"u"&&i.constructor.name==="WebGL2RenderingContext",a=t.precision!==void 0?t.precision:"highp",l=s(a);l!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",l,"instead."),a=l);let h=o||e.has("WEBGL_draw_buffers"),f=t.logarithmicDepthBuffer===!0,d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),M=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),x=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),g=i.getParameter(i.MAX_VARYING_VECTORS),A=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=m>0,C=o||e.has("OES_texture_float"),B=S&&C,O=o?i.getParameter(i.MAX_SAMPLES):0;return{isWebGL2:o,drawBuffers:h,getMaxAnisotropy:r,getMaxPrecision:s,precision:a,logarithmicDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:M,maxAttributes:x,maxVertexUniforms:y,maxVaryings:g,maxFragmentUniforms:A,vertexTextures:S,floatFragmentTextures:C,floatVertexTextures:B,maxSamples:O}}function Fb(i){let e=this,t=null,n=0,r=!1,s=!1,o=new pi,a=new Ft,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,m){let v=d.length!==0||m||n!==0||r;return r=m,n=d.length,v},this.beginShadows=function(){s=!0,f(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,m){t=f(d,m,0)},this.setState=function(d,m,v){let M=d.clippingPlanes,x=d.clipIntersection,y=d.clipShadows,g=i.get(d);if(!r||M===null||M.length===0||s&&!y)s?f(null):h();else{let A=s?0:n,S=A*4,C=g.clippingState||null;l.value=C,C=f(M,m,S,v);for(let B=0;B!==S;++B)C[B]=t[B];g.clippingState=C,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=A}};function h(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function f(d,m,v,M){let x=d!==null?d.length:0,y=null;if(x!==0){if(y=l.value,M!==!0||y===null){let g=v+x*4,A=m.matrixWorldInverse;a.getNormalMatrix(A),(y===null||y.length<g)&&(y=new Float32Array(g));for(let S=0,C=v;S!==x;++S,C+=4)o.copy(d[S]).applyMatrix4(A,a),o.normal.toArray(y,C),y[C+3]=o.constant}l.value=y,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,y}}function Bb(i){let e=new WeakMap;function t(o,a){return a===mu?o.mapping=As:a===gu&&(o.mapping=Es),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===mu||a===gu)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let h=new Su(l.height/2);return h.fromEquirectangularTexture(i,o),e.set(o,h),o.addEventListener("dispose",r),t(h.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}var Mi=class extends ic{constructor(e=-1,t=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,o=n+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=h*this.view.offsetX,o=s+h*this.view.width,a-=f*this.view.offsetY,l=a-f*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},xs=4,kd=[.125,.215,.35,.446,.526,.582],Or=20,nu=new Mi,zd=new at,iu=null,ru=0,su=0,Dr=(1+Math.sqrt(5))/2,ps=1/Dr,Hd=[new G(1,1,1),new G(-1,1,1),new G(1,1,-1),new G(-1,1,-1),new G(0,Dr,ps),new G(0,Dr,-ps),new G(ps,0,Dr),new G(-ps,0,Dr),new G(Dr,ps,0),new G(-Dr,ps,0)],sc=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100){iu=this._renderer.getRenderTarget(),ru=this._renderer.getActiveCubeFace(),su=this._renderer.getActiveMipmapLevel(),this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,r,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Wd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Gd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(iu,ru,su),e.scissorTest=!1,Na(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===As||e.mapping===Es?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),iu=this._renderer.getRenderTarget(),ru=this._renderer.getActiveCubeFace(),su=this._renderer.getActiveMipmapLevel();let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Bn,minFilter:Bn,generateMipmaps:!1,type:Co,format:ii,colorSpace:yn,depthBuffer:!1},r=Vd(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Vd(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=kb(s)),this._blurMaterial=zb(s,e,t)}return r}_compileMaterial(e){let t=new ln(this._lodPlanes[0],e);this._renderer.compile(t,nu)}_sceneToCubeUV(e,t,n,r){let a=new Tn(90,1,t,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,d=f.autoClear,m=f.toneMapping;f.getClearColor(zd),f.toneMapping=or,f.autoClear=!1;let v=new kn({name:"PMREM.Background",side:Gn,depthWrite:!1,depthTest:!1}),M=new ln(new Fi,v),x=!1,y=e.background;y?y.isColor&&(v.color.copy(y),e.background=null,x=!0):(v.color.copy(zd),x=!0);for(let g=0;g<6;g++){let A=g%3;A===0?(a.up.set(0,l[g],0),a.lookAt(h[g],0,0)):A===1?(a.up.set(0,0,l[g]),a.lookAt(0,h[g],0)):(a.up.set(0,l[g],0),a.lookAt(0,0,h[g]));let S=this._cubeSize;Na(r,A*S,g>2?S:0,S,S),f.setRenderTarget(r),x&&f.render(M,a),f.render(e,a)}M.geometry.dispose(),M.material.dispose(),f.toneMapping=m,f.autoClear=d,e.background=y}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===As||e.mapping===Es;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Wd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Gd());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new ln(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;let l=this._cubeSize;Na(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,nu)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;for(let r=1;r<this._lodPlanes.length;r++){let s=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Hd[(r-1)%Hd.length];this._blur(e,r-1,r,s,o)}t.autoClear=n}_blur(e,t,n,r,s){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,r,"latitudinal",s),this._halfBlur(o,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,o,a){let l=this._renderer,h=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let f=3,d=new ln(this._lodPlanes[r],h),m=h.uniforms,v=this._sizeLods[n]-1,M=isFinite(s)?Math.PI/(2*v):2*Math.PI/(2*Or-1),x=s/M,y=isFinite(s)?1+Math.floor(f*x):Or;y>Or&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${y} samples when the maximum is set to ${Or}`);let g=[],A=0;for(let E=0;E<Or;++E){let k=E/x,R=Math.exp(-k*k/2);g.push(R),E===0?A+=R:E<y&&(A+=2*R)}for(let E=0;E<g.length;E++)g[E]=g[E]/A;m.envMap.value=e.texture,m.samples.value=y,m.weights.value=g,m.latitudinal.value=o==="latitudinal",a&&(m.poleAxis.value=a);let{_lodMax:S}=this;m.dTheta.value=M,m.mipInt.value=S-n;let C=this._sizeLods[r],B=3*C*(r>S-xs?r-S+xs:0),O=4*(this._cubeSize-C);Na(t,B,O,3*C,2*C),l.setRenderTarget(t),l.render(d,nu)}};function kb(i){let e=[],t=[],n=[],r=i,s=i-xs+1+kd.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);t.push(a);let l=1/a;o>i-xs?l=kd[o-i+xs-1]:o===0&&(l=0),n.push(l);let h=1/(a-2),f=-h,d=1+h,m=[f,f,d,f,d,d,f,f,d,d,f,d],v=6,M=6,x=3,y=2,g=1,A=new Float32Array(x*M*v),S=new Float32Array(y*M*v),C=new Float32Array(g*M*v);for(let O=0;O<v;O++){let E=O%3*2/3-1,k=O>2?0:-1,R=[E,k,0,E+2/3,k,0,E+2/3,k+1,0,E,k,0,E+2/3,k+1,0,E,k+1,0];A.set(R,x*M*O),S.set(m,y*M*O);let I=[O,O,O,O,O,O];C.set(I,g*M*O)}let B=new wn;B.setAttribute("position",new vn(A,x)),B.setAttribute("uv",new vn(S,y)),B.setAttribute("faceIndex",new vn(C,g)),e.push(B),r>xs&&r--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Vd(i,e,t){let n=new Ui(i,e,t);return n.texture.mapping=Ac,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Na(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function zb(i,e,t){let n=new Float32Array(Or),r=new G(0,1,0);return new Bi({name:"SphericalGaussianBlur",defines:{n:Or,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:eh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:sr,depthTest:!1,depthWrite:!1})}function Gd(){return new Bi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:eh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:sr,depthTest:!1,depthWrite:!1})}function Wd(){return new Bi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:eh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:sr,depthTest:!1,depthWrite:!1})}function eh(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Hb(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,h=l===mu||l===gu,f=l===As||l===Es;if(h||f)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let d=e.get(a);return t===null&&(t=new sc(i)),d=h?t.fromEquirectangular(a,d):t.fromCubemap(a,d),e.set(a,d),d.texture}else{if(e.has(a))return e.get(a).texture;{let d=a.image;if(h&&d&&d.height>0||f&&d&&r(d)){t===null&&(t=new sc(i));let m=h?t.fromEquirectangular(a):t.fromCubemap(a);return e.set(a,m),a.addEventListener("dispose",s),m.texture}else return null}}}return a}function r(a){let l=0,h=6;for(let f=0;f<h;f++)a[f]!==void 0&&l++;return l===h}function s(a){let l=a.target;l.removeEventListener("dispose",s);let h=e.get(l);h!==void 0&&(e.delete(l),h.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Vb(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(n){n.isWebGL2?(t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance")):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(n){let r=t(n);return r===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function Gb(i,e,t,n){let r={},s=new WeakMap;function o(d){let m=d.target;m.index!==null&&e.remove(m.index);for(let M in m.attributes)e.remove(m.attributes[M]);for(let M in m.morphAttributes){let x=m.morphAttributes[M];for(let y=0,g=x.length;y<g;y++)e.remove(x[y])}m.removeEventListener("dispose",o),delete r[m.id];let v=s.get(m);v&&(e.remove(v),s.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function a(d,m){return r[m.id]===!0||(m.addEventListener("dispose",o),r[m.id]=!0,t.memory.geometries++),m}function l(d){let m=d.attributes;for(let M in m)e.update(m[M],i.ARRAY_BUFFER);let v=d.morphAttributes;for(let M in v){let x=v[M];for(let y=0,g=x.length;y<g;y++)e.update(x[y],i.ARRAY_BUFFER)}}function h(d){let m=[],v=d.index,M=d.attributes.position,x=0;if(v!==null){let A=v.array;x=v.version;for(let S=0,C=A.length;S<C;S+=3){let B=A[S+0],O=A[S+1],E=A[S+2];m.push(B,O,O,E,E,B)}}else if(M!==void 0){let A=M.array;x=M.version;for(let S=0,C=A.length/3-1;S<C;S+=3){let B=S+0,O=S+1,E=S+2;m.push(B,O,O,E,E,B)}}else return;let y=new(Vp(m)?nc:tc)(m,1);y.version=x;let g=s.get(d);g&&e.remove(g),s.set(d,y)}function f(d){let m=s.get(d);if(m){let v=d.index;v!==null&&m.version<v.version&&h(d)}else h(d);return s.get(d)}return{get:a,update:l,getWireframeAttribute:f}}function Wb(i,e,t,n){let r=n.isWebGL2,s;function o(v){s=v}let a,l;function h(v){a=v.type,l=v.bytesPerElement}function f(v,M){i.drawElements(s,M,a,v*l),t.update(M,s,1)}function d(v,M,x){if(x===0)return;let y,g;if(r)y=i,g="drawElementsInstanced";else if(y=e.get("ANGLE_instanced_arrays"),g="drawElementsInstancedANGLE",y===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}y[g](s,M,a,v*l,x),t.update(M,s,x)}function m(v,M,x){if(x===0)return;let y=e.get("WEBGL_multi_draw");if(y===null)for(let g=0;g<x;g++)this.render(v[g]/l,M[g]);else{y.multiDrawElementsWEBGL(s,M,0,a,v,0,x);let g=0;for(let A=0;A<x;A++)g+=M[A];t.update(g,s,1)}}this.setMode=o,this.setIndex=h,this.render=f,this.renderInstances=d,this.renderMultiDraw=m}function Xb(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(s/3);break;case i.LINES:t.lines+=a*(s/2);break;case i.LINE_STRIP:t.lines+=a*(s-1);break;case i.LINE_LOOP:t.lines+=a*s;break;case i.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function qb(i,e){return i[0]-e[0]}function Kb(i,e){return Math.abs(e[1])-Math.abs(i[1])}function Yb(i,e,t){let n={},r=new Float32Array(8),s=new WeakMap,o=new $t,a=[];for(let h=0;h<8;h++)a[h]=[h,0];function l(h,f,d){let m=h.morphTargetInfluences;if(e.isWebGL2===!0){let v=f.morphAttributes.position||f.morphAttributes.normal||f.morphAttributes.color,M=v!==void 0?v.length:0,x=s.get(f);if(x===void 0||x.count!==M){let H=function(){q.dispose(),s.delete(f),f.removeEventListener("dispose",H)};x!==void 0&&x.texture.dispose();let A=f.morphAttributes.position!==void 0,S=f.morphAttributes.normal!==void 0,C=f.morphAttributes.color!==void 0,B=f.morphAttributes.position||[],O=f.morphAttributes.normal||[],E=f.morphAttributes.color||[],k=0;A===!0&&(k=1),S===!0&&(k=2),C===!0&&(k=3);let R=f.attributes.position.count*k,I=1;R>e.maxTextureSize&&(I=Math.ceil(R/e.maxTextureSize),R=e.maxTextureSize);let W=new Float32Array(R*I*4*M),q=new Qa(W,R,I,M);q.type=Ni,q.needsUpdate=!0;let me=k*4;for(let $=0;$<M;$++){let ce=B[$],le=O[$],oe=E[$],de=R*I*4*$;for(let we=0;we<ce.count;we++){let Ee=we*me;A===!0&&(o.fromBufferAttribute(ce,we),W[de+Ee+0]=o.x,W[de+Ee+1]=o.y,W[de+Ee+2]=o.z,W[de+Ee+3]=0),S===!0&&(o.fromBufferAttribute(le,we),W[de+Ee+4]=o.x,W[de+Ee+5]=o.y,W[de+Ee+6]=o.z,W[de+Ee+7]=0),C===!0&&(o.fromBufferAttribute(oe,we),W[de+Ee+8]=o.x,W[de+Ee+9]=o.y,W[de+Ee+10]=o.z,W[de+Ee+11]=oe.itemSize===4?o.w:1)}}x={count:M,texture:q,size:new wt(R,I)},s.set(f,x),f.addEventListener("dispose",H)}let y=0;for(let A=0;A<m.length;A++)y+=m[A];let g=f.morphTargetsRelative?1:1-y;d.getUniforms().setValue(i,"morphTargetBaseInfluence",g),d.getUniforms().setValue(i,"morphTargetInfluences",m),d.getUniforms().setValue(i,"morphTargetsTexture",x.texture,t),d.getUniforms().setValue(i,"morphTargetsTextureSize",x.size)}else{let v=m===void 0?0:m.length,M=n[f.id];if(M===void 0||M.length!==v){M=[];for(let S=0;S<v;S++)M[S]=[S,0];n[f.id]=M}for(let S=0;S<v;S++){let C=M[S];C[0]=S,C[1]=m[S]}M.sort(Kb);for(let S=0;S<8;S++)S<v&&M[S][1]?(a[S][0]=M[S][0],a[S][1]=M[S][1]):(a[S][0]=Number.MAX_SAFE_INTEGER,a[S][1]=0);a.sort(qb);let x=f.morphAttributes.position,y=f.morphAttributes.normal,g=0;for(let S=0;S<8;S++){let C=a[S],B=C[0],O=C[1];B!==Number.MAX_SAFE_INTEGER&&O?(x&&f.getAttribute("morphTarget"+S)!==x[B]&&f.setAttribute("morphTarget"+S,x[B]),y&&f.getAttribute("morphNormal"+S)!==y[B]&&f.setAttribute("morphNormal"+S,y[B]),r[S]=O,g+=O):(x&&f.hasAttribute("morphTarget"+S)===!0&&f.deleteAttribute("morphTarget"+S),y&&f.hasAttribute("morphNormal"+S)===!0&&f.deleteAttribute("morphNormal"+S),r[S]=0)}let A=f.morphTargetsRelative?1:1-g;d.getUniforms().setValue(i,"morphTargetBaseInfluence",A),d.getUniforms().setValue(i,"morphTargetInfluences",r)}}return{update:l}}function jb(i,e,t,n){let r=new WeakMap;function s(l){let h=n.render.frame,f=l.geometry,d=e.get(l,f);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==h&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let m=l.skeleton;r.get(m)!==h&&(m.update(),r.set(m,h))}return d}function o(){r=new WeakMap}function a(l){let h=l.target;h.removeEventListener("dispose",a),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:s,dispose:o}}var oc=class extends Rn{constructor(e,t,n,r,s,o,a,l,h,f){if(f=f!==void 0?f:Br,f!==Br&&f!==Ts)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&f===Br&&(n=ir),n===void 0&&f===Ts&&(n=Fr),super(null,r,s,o,a,l,f,n,h),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:gn,this.minFilter=l!==void 0?l:gn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},qp=new Rn,Kp=new oc(1,1);Kp.compareFunction=Hp;var Yp=new Qa,jp=new bu,Zp=new rc,Xd=[],qd=[],Kd=new Float32Array(16),Yd=new Float32Array(9),jd=new Float32Array(4);function Bs(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=Xd[r];if(s===void 0&&(s=new Float32Array(r),Xd[r]=s),e!==0){n.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(s,a)}return s}function _n(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function xn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Cc(i,e){let t=qd[e];t===void 0&&(t=new Int32Array(e),qd[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Zb(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Jb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_n(t,e))return;i.uniform2fv(this.addr,e),xn(t,e)}}function $b(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(_n(t,e))return;i.uniform3fv(this.addr,e),xn(t,e)}}function Qb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_n(t,e))return;i.uniform4fv(this.addr,e),xn(t,e)}}function eM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(_n(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),xn(t,e)}else{if(_n(t,n))return;jd.set(n),i.uniformMatrix2fv(this.addr,!1,jd),xn(t,n)}}function tM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(_n(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),xn(t,e)}else{if(_n(t,n))return;Yd.set(n),i.uniformMatrix3fv(this.addr,!1,Yd),xn(t,n)}}function nM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(_n(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),xn(t,e)}else{if(_n(t,n))return;Kd.set(n),i.uniformMatrix4fv(this.addr,!1,Kd),xn(t,n)}}function iM(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function rM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_n(t,e))return;i.uniform2iv(this.addr,e),xn(t,e)}}function sM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(_n(t,e))return;i.uniform3iv(this.addr,e),xn(t,e)}}function oM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_n(t,e))return;i.uniform4iv(this.addr,e),xn(t,e)}}function aM(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function cM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_n(t,e))return;i.uniform2uiv(this.addr,e),xn(t,e)}}function lM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(_n(t,e))return;i.uniform3uiv(this.addr,e),xn(t,e)}}function uM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_n(t,e))return;i.uniform4uiv(this.addr,e),xn(t,e)}}function hM(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s=this.type===i.SAMPLER_2D_SHADOW?Kp:qp;t.setTexture2D(e||s,r)}function fM(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||jp,r)}function dM(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||Zp,r)}function pM(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||Yp,r)}function mM(i){switch(i){case 5126:return Zb;case 35664:return Jb;case 35665:return $b;case 35666:return Qb;case 35674:return eM;case 35675:return tM;case 35676:return nM;case 5124:case 35670:return iM;case 35667:case 35671:return rM;case 35668:case 35672:return sM;case 35669:case 35673:return oM;case 5125:return aM;case 36294:return cM;case 36295:return lM;case 36296:return uM;case 35678:case 36198:case 36298:case 36306:case 35682:return hM;case 35679:case 36299:case 36307:return fM;case 35680:case 36300:case 36308:case 36293:return dM;case 36289:case 36303:case 36311:case 36292:return pM}}function gM(i,e){i.uniform1fv(this.addr,e)}function vM(i,e){let t=Bs(e,this.size,2);i.uniform2fv(this.addr,t)}function yM(i,e){let t=Bs(e,this.size,3);i.uniform3fv(this.addr,t)}function _M(i,e){let t=Bs(e,this.size,4);i.uniform4fv(this.addr,t)}function xM(i,e){let t=Bs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function bM(i,e){let t=Bs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function MM(i,e){let t=Bs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function SM(i,e){i.uniform1iv(this.addr,e)}function wM(i,e){i.uniform2iv(this.addr,e)}function AM(i,e){i.uniform3iv(this.addr,e)}function EM(i,e){i.uniform4iv(this.addr,e)}function TM(i,e){i.uniform1uiv(this.addr,e)}function RM(i,e){i.uniform2uiv(this.addr,e)}function CM(i,e){i.uniform3uiv(this.addr,e)}function PM(i,e){i.uniform4uiv(this.addr,e)}function IM(i,e,t){let n=this.cache,r=e.length,s=Cc(t,r);_n(n,s)||(i.uniform1iv(this.addr,s),xn(n,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||qp,s[o])}function LM(i,e,t){let n=this.cache,r=e.length,s=Cc(t,r);_n(n,s)||(i.uniform1iv(this.addr,s),xn(n,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||jp,s[o])}function DM(i,e,t){let n=this.cache,r=e.length,s=Cc(t,r);_n(n,s)||(i.uniform1iv(this.addr,s),xn(n,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||Zp,s[o])}function NM(i,e,t){let n=this.cache,r=e.length,s=Cc(t,r);_n(n,s)||(i.uniform1iv(this.addr,s),xn(n,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||Yp,s[o])}function OM(i){switch(i){case 5126:return gM;case 35664:return vM;case 35665:return yM;case 35666:return _M;case 35674:return xM;case 35675:return bM;case 35676:return MM;case 5124:case 35670:return SM;case 35667:case 35671:return wM;case 35668:case 35672:return AM;case 35669:case 35673:return EM;case 5125:return TM;case 36294:return RM;case 36295:return CM;case 36296:return PM;case 35678:case 36198:case 36298:case 36306:case 35682:return IM;case 35679:case 36299:case 36307:return LM;case 35680:case 36300:case 36308:case 36293:return DM;case 36289:case 36303:case 36311:case 36292:return NM}}var wu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=mM(t.type)}},Au=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=OM(t.type)}},Eu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],n)}}},ou=/(\w+)(\])?(\[|\.)?/g;function Zd(i,e){i.seq.push(e),i.map[e.id]=e}function UM(i,e,t){let n=i.name,r=n.length;for(ou.lastIndex=0;;){let s=ou.exec(n),o=ou.lastIndex,a=s[1],l=s[2]==="]",h=s[3];if(l&&(a=a|0),h===void 0||h==="["&&o+2===r){Zd(t,h===void 0?new wu(a,i,e):new Au(a,i,e));break}else{let d=t.map[a];d===void 0&&(d=new Eu(a),Zd(t,d)),t=d}}}var ws=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);UM(s,o,this)}}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&n.push(o)}return n}};function Jd(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var FM=37297,BM=0;function kM(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}function zM(i){let e=Kt.getPrimaries(Kt.workingColorSpace),t=Kt.getPrimaries(i),n;switch(e===t?n="":e===Ya&&t===Ka?n="LinearDisplayP3ToLinearSRGB":e===Ka&&t===Ya&&(n="LinearSRGBToLinearDisplayP3"),i){case yn:case Tc:return[n,"LinearTransferOETF"];case cn:case $u:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function $d(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=i.getShaderInfoLog(e).trim();if(n&&r==="")return"";let s=/ERROR: 0:(\d+)/.exec(r);if(s){let o=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+kM(i.getShaderSource(e),o)}else return r}function HM(i,e){let t=zM(e);return`vec4 ${i}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function VM(i,e){let t;switch(e){case qv:t="Linear";break;case Kv:t="Reinhard";break;case Yv:t="OptimizedCineon";break;case jv:t="ACESFilmic";break;case Jv:t="AgX";break;case Zv:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function GM(i){return[i.extensionDerivatives||i.envMapCubeUVHeight||i.bumpMap||i.normalMapTangentSpace||i.clearcoatNormalMap||i.flatShading||i.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(i.extensionFragDepth||i.logarithmicDepthBuffer)&&i.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",i.extensionDrawBuffers&&i.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(i.extensionShaderTextureLOD||i.envMap||i.transmission)&&i.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(bs).join(`
`)}function WM(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(bs).join(`
`)}function XM(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function qM(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(e,r),o=s.name,a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function bs(i){return i!==""}function Qd(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function ep(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var KM=/^[ \t]*#include +<([\w\d./]+)>/gm;function Tu(i){return i.replace(KM,jM)}var YM=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function jM(i,e){let t=Ot[e];if(t===void 0){let n=YM.get(e);if(n!==void 0)t=Ot[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Tu(t)}var ZM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function tp(i){return i.replace(ZM,JM)}function JM(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function np(i){let e="precision "+i.precision+` float;
precision `+i.precision+" int;";return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function $M(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Rp?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===ju?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Di&&(e="SHADOWMAP_TYPE_VSM"),e}function QM(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case As:case Es:e="ENVMAP_TYPE_CUBE";break;case Ac:e="ENVMAP_TYPE_CUBE_UV";break}return e}function eS(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Es:e="ENVMAP_MODE_REFRACTION";break}return e}function tS(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Cp:e="ENVMAP_BLENDING_MULTIPLY";break;case Wv:e="ENVMAP_BLENDING_MIX";break;case Xv:e="ENVMAP_BLENDING_ADD";break}return e}function nS(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function iS(i,e,t,n){let r=i.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,l=$M(t),h=QM(t),f=eS(t),d=tS(t),m=nS(t),v=t.isWebGL2?"":GM(t),M=WM(t),x=XM(s),y=r.createProgram(),g,A,S=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(bs).join(`
`),g.length>0&&(g+=`
`),A=[v,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(bs).join(`
`),A.length>0&&(A+=`
`)):(g=[np(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(bs).join(`
`),A=[v,np(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",t.envMap?"#define "+d:"",m?"#define CUBEUV_TEXEL_WIDTH "+m.texelWidth:"",m?"#define CUBEUV_TEXEL_HEIGHT "+m.texelHeight:"",m?"#define CUBEUV_MAX_MIP "+m.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==or?"#define TONE_MAPPING":"",t.toneMapping!==or?Ot.tonemapping_pars_fragment:"",t.toneMapping!==or?VM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ot.colorspace_pars_fragment,HM("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(bs).join(`
`)),o=Tu(o),o=Qd(o,t),o=ep(o,t),a=Tu(a),a=Qd(a,t),a=ep(a,t),o=tp(o),a=tp(a),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,g=[M,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,A=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===bd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===bd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+A);let C=S+g+o,B=S+A+a,O=Jd(r,r.VERTEX_SHADER,C),E=Jd(r,r.FRAGMENT_SHADER,B);r.attachShader(y,O),r.attachShader(y,E),t.index0AttributeName!==void 0?r.bindAttribLocation(y,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(y,0,"position"),r.linkProgram(y);function k(q){if(i.debug.checkShaderErrors){let me=r.getProgramInfoLog(y).trim(),H=r.getShaderInfoLog(O).trim(),$=r.getShaderInfoLog(E).trim(),ce=!0,le=!0;if(r.getProgramParameter(y,r.LINK_STATUS)===!1)if(ce=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,y,O,E);else{let oe=$d(r,O,"vertex"),de=$d(r,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(y,r.VALIDATE_STATUS)+`

Program Info Log: `+me+`
`+oe+`
`+de)}else me!==""?console.warn("THREE.WebGLProgram: Program Info Log:",me):(H===""||$==="")&&(le=!1);le&&(q.diagnostics={runnable:ce,programLog:me,vertexShader:{log:H,prefix:g},fragmentShader:{log:$,prefix:A}})}r.deleteShader(O),r.deleteShader(E),R=new ws(r,y),I=qM(r,y)}let R;this.getUniforms=function(){return R===void 0&&k(this),R};let I;this.getAttributes=function(){return I===void 0&&k(this),I};let W=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return W===!1&&(W=r.getProgramParameter(y,FM)),W},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=BM++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=O,this.fragmentShader=E,this}var rS=0,Ru=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Cu(e),t.set(e,n)),n}},Cu=class{constructor(e){this.id=rS++,this.code=e,this.usedTimes=0}};function sS(i,e,t,n,r,s,o){let a=new Io,l=new Ru,h=[],f=r.isWebGL2,d=r.logarithmicDepthBuffer,m=r.vertexTextures,v=r.precision,M={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(R){return R===0?"uv":`uv${R}`}function y(R,I,W,q,me){let H=q.fog,$=me.geometry,ce=R.isMeshStandardMaterial?q.environment:null,le=(R.isMeshStandardMaterial?t:e).get(R.envMap||ce),oe=le&&le.mapping===Ac?le.image.height:null,de=M[R.type];R.precision!==null&&(v=r.getMaxPrecision(R.precision),v!==R.precision&&console.warn("THREE.WebGLProgram.getParameters:",R.precision,"not supported, using",v,"instead."));let we=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,Ee=we!==void 0?we.length:0,Ae=0;$.morphAttributes.position!==void 0&&(Ae=1),$.morphAttributes.normal!==void 0&&(Ae=2),$.morphAttributes.color!==void 0&&(Ae=3);let ee,Se,De,tt;if(de){let Ge=_i[de];ee=Ge.vertexShader,Se=Ge.fragmentShader}else ee=R.vertexShader,Se=R.fragmentShader,l.update(R),De=l.getVertexShaderID(R),tt=l.getFragmentShaderID(R);let $e=i.getRenderTarget(),_t=me.isInstancedMesh===!0,xt=me.isBatchedMesh===!0,mt=!!R.map,vt=!!R.matcap,J=!!le,hn=!!R.aoMap,it=!!R.lightMap,yt=!!R.bumpMap,Ie=!!R.normalMap,Fe=!!R.displacementMap,It=!!R.emissiveMap,U=!!R.metalnessMap,P=!!R.roughnessMap,j=R.anisotropy>0,Te=R.clearcoat>0,Re=R.iridescence>0,Ce=R.sheen>0,nt=R.transmission>0,Ve=j&&!!R.anisotropyMap,je=Te&&!!R.clearcoatMap,dt=Te&&!!R.clearcoatNormalMap,Rt=Te&&!!R.clearcoatRoughnessMap,_e=Re&&!!R.iridescenceMap,kt=Re&&!!R.iridescenceThicknessMap,At=Ce&&!!R.sheenColorMap,bt=Ce&&!!R.sheenRoughnessMap,ot=!!R.specularMap,Ke=!!R.specularColorMap,Ct=!!R.specularIntensityMap,Bt=nt&&!!R.transmissionMap,Qt=nt&&!!R.thicknessMap,ft=!!R.gradientMap,Le=!!R.alphaMap,V=R.alphaTest>0,Ne=!!R.alphaHash,Be=!!R.extensions,Je=!!$.attributes.uv1,Qe=!!$.attributes.uv2,Wt=!!$.attributes.uv3,Ut=or;return R.toneMapped&&($e===null||$e.isXRRenderTarget===!0)&&(Ut=i.toneMapping),{isWebGL2:f,shaderID:de,shaderType:R.type,shaderName:R.name,vertexShader:ee,fragmentShader:Se,defines:R.defines,customVertexShaderID:De,customFragmentShaderID:tt,isRawShaderMaterial:R.isRawShaderMaterial===!0,glslVersion:R.glslVersion,precision:v,batching:xt,instancing:_t,instancingColor:_t&&me.instanceColor!==null,supportsVertexTextures:m,outputColorSpace:$e===null?i.outputColorSpace:$e.isXRRenderTarget===!0?$e.texture.colorSpace:yn,map:mt,matcap:vt,envMap:J,envMapMode:J&&le.mapping,envMapCubeUVHeight:oe,aoMap:hn,lightMap:it,bumpMap:yt,normalMap:Ie,displacementMap:m&&Fe,emissiveMap:It,normalMapObjectSpace:Ie&&R.normalMapType===uy,normalMapTangentSpace:Ie&&R.normalMapType===zp,metalnessMap:U,roughnessMap:P,anisotropy:j,anisotropyMap:Ve,clearcoat:Te,clearcoatMap:je,clearcoatNormalMap:dt,clearcoatRoughnessMap:Rt,iridescence:Re,iridescenceMap:_e,iridescenceThicknessMap:kt,sheen:Ce,sheenColorMap:At,sheenRoughnessMap:bt,specularMap:ot,specularColorMap:Ke,specularIntensityMap:Ct,transmission:nt,transmissionMap:Bt,thicknessMap:Qt,gradientMap:ft,opaque:R.transparent===!1&&R.blending===Ms,alphaMap:Le,alphaTest:V,alphaHash:Ne,combine:R.combine,mapUv:mt&&x(R.map.channel),aoMapUv:hn&&x(R.aoMap.channel),lightMapUv:it&&x(R.lightMap.channel),bumpMapUv:yt&&x(R.bumpMap.channel),normalMapUv:Ie&&x(R.normalMap.channel),displacementMapUv:Fe&&x(R.displacementMap.channel),emissiveMapUv:It&&x(R.emissiveMap.channel),metalnessMapUv:U&&x(R.metalnessMap.channel),roughnessMapUv:P&&x(R.roughnessMap.channel),anisotropyMapUv:Ve&&x(R.anisotropyMap.channel),clearcoatMapUv:je&&x(R.clearcoatMap.channel),clearcoatNormalMapUv:dt&&x(R.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Rt&&x(R.clearcoatRoughnessMap.channel),iridescenceMapUv:_e&&x(R.iridescenceMap.channel),iridescenceThicknessMapUv:kt&&x(R.iridescenceThicknessMap.channel),sheenColorMapUv:At&&x(R.sheenColorMap.channel),sheenRoughnessMapUv:bt&&x(R.sheenRoughnessMap.channel),specularMapUv:ot&&x(R.specularMap.channel),specularColorMapUv:Ke&&x(R.specularColorMap.channel),specularIntensityMapUv:Ct&&x(R.specularIntensityMap.channel),transmissionMapUv:Bt&&x(R.transmissionMap.channel),thicknessMapUv:Qt&&x(R.thicknessMap.channel),alphaMapUv:Le&&x(R.alphaMap.channel),vertexTangents:!!$.attributes.tangent&&(Ie||j),vertexColors:R.vertexColors,vertexAlphas:R.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,vertexUv1s:Je,vertexUv2s:Qe,vertexUv3s:Wt,pointsUvs:me.isPoints===!0&&!!$.attributes.uv&&(mt||Le),fog:!!H,useFog:R.fog===!0,fogExp2:H&&H.isFogExp2,flatShading:R.flatShading===!0,sizeAttenuation:R.sizeAttenuation===!0,logarithmicDepthBuffer:d,skinning:me.isSkinnedMesh===!0,morphTargets:$.morphAttributes.position!==void 0,morphNormals:$.morphAttributes.normal!==void 0,morphColors:$.morphAttributes.color!==void 0,morphTargetsCount:Ee,morphTextureStride:Ae,numDirLights:I.directional.length,numPointLights:I.point.length,numSpotLights:I.spot.length,numSpotLightMaps:I.spotLightMap.length,numRectAreaLights:I.rectArea.length,numHemiLights:I.hemi.length,numDirLightShadows:I.directionalShadowMap.length,numPointLightShadows:I.pointShadowMap.length,numSpotLightShadows:I.spotShadowMap.length,numSpotLightShadowsWithMaps:I.numSpotLightShadowsWithMaps,numLightProbes:I.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:R.dithering,shadowMapEnabled:i.shadowMap.enabled&&W.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ut,useLegacyLights:i._useLegacyLights,decodeVideoTexture:mt&&R.map.isVideoTexture===!0&&Kt.getTransfer(R.map.colorSpace)===an,premultipliedAlpha:R.premultipliedAlpha,doubleSided:R.side===Vn,flipSided:R.side===Gn,useDepthPacking:R.depthPacking>=0,depthPacking:R.depthPacking||0,index0AttributeName:R.index0AttributeName,extensionDerivatives:Be&&R.extensions.derivatives===!0,extensionFragDepth:Be&&R.extensions.fragDepth===!0,extensionDrawBuffers:Be&&R.extensions.drawBuffers===!0,extensionShaderTextureLOD:Be&&R.extensions.shaderTextureLOD===!0,extensionClipCullDistance:Be&&R.extensions.clipCullDistance&&n.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:f||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:f||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:f||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:R.customProgramCacheKey()}}function g(R){let I=[];if(R.shaderID?I.push(R.shaderID):(I.push(R.customVertexShaderID),I.push(R.customFragmentShaderID)),R.defines!==void 0)for(let W in R.defines)I.push(W),I.push(R.defines[W]);return R.isRawShaderMaterial===!1&&(A(I,R),S(I,R),I.push(i.outputColorSpace)),I.push(R.customProgramCacheKey),I.join()}function A(R,I){R.push(I.precision),R.push(I.outputColorSpace),R.push(I.envMapMode),R.push(I.envMapCubeUVHeight),R.push(I.mapUv),R.push(I.alphaMapUv),R.push(I.lightMapUv),R.push(I.aoMapUv),R.push(I.bumpMapUv),R.push(I.normalMapUv),R.push(I.displacementMapUv),R.push(I.emissiveMapUv),R.push(I.metalnessMapUv),R.push(I.roughnessMapUv),R.push(I.anisotropyMapUv),R.push(I.clearcoatMapUv),R.push(I.clearcoatNormalMapUv),R.push(I.clearcoatRoughnessMapUv),R.push(I.iridescenceMapUv),R.push(I.iridescenceThicknessMapUv),R.push(I.sheenColorMapUv),R.push(I.sheenRoughnessMapUv),R.push(I.specularMapUv),R.push(I.specularColorMapUv),R.push(I.specularIntensityMapUv),R.push(I.transmissionMapUv),R.push(I.thicknessMapUv),R.push(I.combine),R.push(I.fogExp2),R.push(I.sizeAttenuation),R.push(I.morphTargetsCount),R.push(I.morphAttributeCount),R.push(I.numDirLights),R.push(I.numPointLights),R.push(I.numSpotLights),R.push(I.numSpotLightMaps),R.push(I.numHemiLights),R.push(I.numRectAreaLights),R.push(I.numDirLightShadows),R.push(I.numPointLightShadows),R.push(I.numSpotLightShadows),R.push(I.numSpotLightShadowsWithMaps),R.push(I.numLightProbes),R.push(I.shadowMapType),R.push(I.toneMapping),R.push(I.numClippingPlanes),R.push(I.numClipIntersection),R.push(I.depthPacking)}function S(R,I){a.disableAll(),I.isWebGL2&&a.enable(0),I.supportsVertexTextures&&a.enable(1),I.instancing&&a.enable(2),I.instancingColor&&a.enable(3),I.matcap&&a.enable(4),I.envMap&&a.enable(5),I.normalMapObjectSpace&&a.enable(6),I.normalMapTangentSpace&&a.enable(7),I.clearcoat&&a.enable(8),I.iridescence&&a.enable(9),I.alphaTest&&a.enable(10),I.vertexColors&&a.enable(11),I.vertexAlphas&&a.enable(12),I.vertexUv1s&&a.enable(13),I.vertexUv2s&&a.enable(14),I.vertexUv3s&&a.enable(15),I.vertexTangents&&a.enable(16),I.anisotropy&&a.enable(17),I.alphaHash&&a.enable(18),I.batching&&a.enable(19),R.push(a.mask),a.disableAll(),I.fog&&a.enable(0),I.useFog&&a.enable(1),I.flatShading&&a.enable(2),I.logarithmicDepthBuffer&&a.enable(3),I.skinning&&a.enable(4),I.morphTargets&&a.enable(5),I.morphNormals&&a.enable(6),I.morphColors&&a.enable(7),I.premultipliedAlpha&&a.enable(8),I.shadowMapEnabled&&a.enable(9),I.useLegacyLights&&a.enable(10),I.doubleSided&&a.enable(11),I.flipSided&&a.enable(12),I.useDepthPacking&&a.enable(13),I.dithering&&a.enable(14),I.transmission&&a.enable(15),I.sheen&&a.enable(16),I.opaque&&a.enable(17),I.pointsUvs&&a.enable(18),I.decodeVideoTexture&&a.enable(19),R.push(a.mask)}function C(R){let I=M[R.type],W;if(I){let q=_i[I];W=Yy.clone(q.uniforms)}else W=R.uniforms;return W}function B(R,I){let W;for(let q=0,me=h.length;q<me;q++){let H=h[q];if(H.cacheKey===I){W=H,++W.usedTimes;break}}return W===void 0&&(W=new iS(i,I,R,s),h.push(W)),W}function O(R){if(--R.usedTimes===0){let I=h.indexOf(R);h[I]=h[h.length-1],h.pop(),R.destroy()}}function E(R){l.remove(R)}function k(){l.dispose()}return{getParameters:y,getProgramCacheKey:g,getUniforms:C,acquireProgram:B,releaseProgram:O,releaseShaderCache:E,programs:h,dispose:k}}function oS(){let i=new WeakMap;function e(s){let o=i.get(s);return o===void 0&&(o={},i.set(s,o)),o}function t(s){i.delete(s)}function n(s,o,a){i.get(s)[o]=a}function r(){i=new WeakMap}return{get:e,remove:t,update:n,dispose:r}}function aS(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function ip(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function rp(){let i=[],e=0,t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function o(d,m,v,M,x,y){let g=i[e];return g===void 0?(g={id:d.id,object:d,geometry:m,material:v,groupOrder:M,renderOrder:d.renderOrder,z:x,group:y},i[e]=g):(g.id=d.id,g.object=d,g.geometry=m,g.material=v,g.groupOrder=M,g.renderOrder=d.renderOrder,g.z=x,g.group=y),e++,g}function a(d,m,v,M,x,y){let g=o(d,m,v,M,x,y);v.transmission>0?n.push(g):v.transparent===!0?r.push(g):t.push(g)}function l(d,m,v,M,x,y){let g=o(d,m,v,M,x,y);v.transmission>0?n.unshift(g):v.transparent===!0?r.unshift(g):t.unshift(g)}function h(d,m){t.length>1&&t.sort(d||aS),n.length>1&&n.sort(m||ip),r.length>1&&r.sort(m||ip)}function f(){for(let d=e,m=i.length;d<m;d++){let v=i[d];if(v.id===null)break;v.id=null,v.object=null,v.geometry=null,v.material=null,v.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:a,unshift:l,finish:f,sort:h}}function cS(){let i=new WeakMap;function e(n,r){let s=i.get(n),o;return s===void 0?(o=new rp,i.set(n,[o])):r>=s.length?(o=new rp,s.push(o)):o=s[r],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function lS(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new G,color:new at};break;case"SpotLight":t={position:new G,direction:new G,color:new at,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new G,color:new at,distance:0,decay:0};break;case"HemisphereLight":t={direction:new G,skyColor:new at,groundColor:new at};break;case"RectAreaLight":t={color:new at,position:new G,halfWidth:new G,halfHeight:new G};break}return i[e.id]=t,t}}}function uS(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new wt};break;case"SpotLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new wt};break;case"PointLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new wt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var hS=0;function fS(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function dS(i,e){let t=new lS,n=uS(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let f=0;f<9;f++)r.probe.push(new G);let s=new G,o=new Nt,a=new Nt;function l(f,d){let m=0,v=0,M=0;for(let q=0;q<9;q++)r.probe[q].set(0,0,0);let x=0,y=0,g=0,A=0,S=0,C=0,B=0,O=0,E=0,k=0,R=0;f.sort(fS);let I=d===!0?Math.PI:1;for(let q=0,me=f.length;q<me;q++){let H=f[q],$=H.color,ce=H.intensity,le=H.distance,oe=H.shadow&&H.shadow.map?H.shadow.map.texture:null;if(H.isAmbientLight)m+=$.r*ce*I,v+=$.g*ce*I,M+=$.b*ce*I;else if(H.isLightProbe){for(let de=0;de<9;de++)r.probe[de].addScaledVector(H.sh.coefficients[de],ce);R++}else if(H.isDirectionalLight){let de=t.get(H);if(de.color.copy(H.color).multiplyScalar(H.intensity*I),H.castShadow){let we=H.shadow,Ee=n.get(H);Ee.shadowBias=we.bias,Ee.shadowNormalBias=we.normalBias,Ee.shadowRadius=we.radius,Ee.shadowMapSize=we.mapSize,r.directionalShadow[x]=Ee,r.directionalShadowMap[x]=oe,r.directionalShadowMatrix[x]=H.shadow.matrix,C++}r.directional[x]=de,x++}else if(H.isSpotLight){let de=t.get(H);de.position.setFromMatrixPosition(H.matrixWorld),de.color.copy($).multiplyScalar(ce*I),de.distance=le,de.coneCos=Math.cos(H.angle),de.penumbraCos=Math.cos(H.angle*(1-H.penumbra)),de.decay=H.decay,r.spot[g]=de;let we=H.shadow;if(H.map&&(r.spotLightMap[E]=H.map,E++,we.updateMatrices(H),H.castShadow&&k++),r.spotLightMatrix[g]=we.matrix,H.castShadow){let Ee=n.get(H);Ee.shadowBias=we.bias,Ee.shadowNormalBias=we.normalBias,Ee.shadowRadius=we.radius,Ee.shadowMapSize=we.mapSize,r.spotShadow[g]=Ee,r.spotShadowMap[g]=oe,O++}g++}else if(H.isRectAreaLight){let de=t.get(H);de.color.copy($).multiplyScalar(ce),de.halfWidth.set(H.width*.5,0,0),de.halfHeight.set(0,H.height*.5,0),r.rectArea[A]=de,A++}else if(H.isPointLight){let de=t.get(H);if(de.color.copy(H.color).multiplyScalar(H.intensity*I),de.distance=H.distance,de.decay=H.decay,H.castShadow){let we=H.shadow,Ee=n.get(H);Ee.shadowBias=we.bias,Ee.shadowNormalBias=we.normalBias,Ee.shadowRadius=we.radius,Ee.shadowMapSize=we.mapSize,Ee.shadowCameraNear=we.camera.near,Ee.shadowCameraFar=we.camera.far,r.pointShadow[y]=Ee,r.pointShadowMap[y]=oe,r.pointShadowMatrix[y]=H.shadow.matrix,B++}r.point[y]=de,y++}else if(H.isHemisphereLight){let de=t.get(H);de.skyColor.copy(H.color).multiplyScalar(ce*I),de.groundColor.copy(H.groundColor).multiplyScalar(ce*I),r.hemi[S]=de,S++}}A>0&&(e.isWebGL2?i.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=ze.LTC_FLOAT_1,r.rectAreaLTC2=ze.LTC_FLOAT_2):(r.rectAreaLTC1=ze.LTC_HALF_1,r.rectAreaLTC2=ze.LTC_HALF_2):i.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=ze.LTC_FLOAT_1,r.rectAreaLTC2=ze.LTC_FLOAT_2):i.has("OES_texture_half_float_linear")===!0?(r.rectAreaLTC1=ze.LTC_HALF_1,r.rectAreaLTC2=ze.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),r.ambient[0]=m,r.ambient[1]=v,r.ambient[2]=M;let W=r.hash;(W.directionalLength!==x||W.pointLength!==y||W.spotLength!==g||W.rectAreaLength!==A||W.hemiLength!==S||W.numDirectionalShadows!==C||W.numPointShadows!==B||W.numSpotShadows!==O||W.numSpotMaps!==E||W.numLightProbes!==R)&&(r.directional.length=x,r.spot.length=g,r.rectArea.length=A,r.point.length=y,r.hemi.length=S,r.directionalShadow.length=C,r.directionalShadowMap.length=C,r.pointShadow.length=B,r.pointShadowMap.length=B,r.spotShadow.length=O,r.spotShadowMap.length=O,r.directionalShadowMatrix.length=C,r.pointShadowMatrix.length=B,r.spotLightMatrix.length=O+E-k,r.spotLightMap.length=E,r.numSpotLightShadowsWithMaps=k,r.numLightProbes=R,W.directionalLength=x,W.pointLength=y,W.spotLength=g,W.rectAreaLength=A,W.hemiLength=S,W.numDirectionalShadows=C,W.numPointShadows=B,W.numSpotShadows=O,W.numSpotMaps=E,W.numLightProbes=R,r.version=hS++)}function h(f,d){let m=0,v=0,M=0,x=0,y=0,g=d.matrixWorldInverse;for(let A=0,S=f.length;A<S;A++){let C=f[A];if(C.isDirectionalLight){let B=r.directional[m];B.direction.setFromMatrixPosition(C.matrixWorld),s.setFromMatrixPosition(C.target.matrixWorld),B.direction.sub(s),B.direction.transformDirection(g),m++}else if(C.isSpotLight){let B=r.spot[M];B.position.setFromMatrixPosition(C.matrixWorld),B.position.applyMatrix4(g),B.direction.setFromMatrixPosition(C.matrixWorld),s.setFromMatrixPosition(C.target.matrixWorld),B.direction.sub(s),B.direction.transformDirection(g),M++}else if(C.isRectAreaLight){let B=r.rectArea[x];B.position.setFromMatrixPosition(C.matrixWorld),B.position.applyMatrix4(g),a.identity(),o.copy(C.matrixWorld),o.premultiply(g),a.extractRotation(o),B.halfWidth.set(C.width*.5,0,0),B.halfHeight.set(0,C.height*.5,0),B.halfWidth.applyMatrix4(a),B.halfHeight.applyMatrix4(a),x++}else if(C.isPointLight){let B=r.point[v];B.position.setFromMatrixPosition(C.matrixWorld),B.position.applyMatrix4(g),v++}else if(C.isHemisphereLight){let B=r.hemi[y];B.direction.setFromMatrixPosition(C.matrixWorld),B.direction.transformDirection(g),y++}}}return{setup:l,setupView:h,state:r}}function sp(i,e){let t=new dS(i,e),n=[],r=[];function s(){n.length=0,r.length=0}function o(d){n.push(d)}function a(d){r.push(d)}function l(d){t.setup(n,d)}function h(d){t.setupView(n,d)}return{init:s,state:{lightsArray:n,shadowsArray:r,lights:t},setupLights:l,setupLightsView:h,pushLight:o,pushShadow:a}}function pS(i,e){let t=new WeakMap;function n(s,o=0){let a=t.get(s),l;return a===void 0?(l=new sp(i,e),t.set(s,[l])):o>=a.length?(l=new sp(i,e),a.push(l)):l=a[o],l}function r(){t=new WeakMap}return{get:n,dispose:r}}var Pu=class extends Xn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=cy,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Iu=class extends Xn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},mS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,gS=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function vS(i,e,t){let n=new Lo,r=new wt,s=new wt,o=new $t,a=new Pu({depthPacking:ly}),l=new Iu,h={},f=t.maxTextureSize,d={[bi]:Gn,[Gn]:bi,[Vn]:Vn},m=new Bi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new wt},radius:{value:4}},vertexShader:mS,fragmentShader:gS}),v=m.clone();v.defines.HORIZONTAL_PASS=1;let M=new wn;M.setAttribute("position",new vn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ln(M,m),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Rp;let g=this.type;this.render=function(O,E,k){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||O.length===0)return;let R=i.getRenderTarget(),I=i.getActiveCubeFace(),W=i.getActiveMipmapLevel(),q=i.state;q.setBlending(sr),q.buffers.color.setClear(1,1,1,1),q.buffers.depth.setTest(!0),q.setScissorTest(!1);let me=g!==Di&&this.type===Di,H=g===Di&&this.type!==Di;for(let $=0,ce=O.length;$<ce;$++){let le=O[$],oe=le.shadow;if(oe===void 0){console.warn("THREE.WebGLShadowMap:",le,"has no shadow.");continue}if(oe.autoUpdate===!1&&oe.needsUpdate===!1)continue;r.copy(oe.mapSize);let de=oe.getFrameExtents();if(r.multiply(de),s.copy(oe.mapSize),(r.x>f||r.y>f)&&(r.x>f&&(s.x=Math.floor(f/de.x),r.x=s.x*de.x,oe.mapSize.x=s.x),r.y>f&&(s.y=Math.floor(f/de.y),r.y=s.y*de.y,oe.mapSize.y=s.y)),oe.map===null||me===!0||H===!0){let Ee=this.type!==Di?{minFilter:gn,magFilter:gn}:{};oe.map!==null&&oe.map.dispose(),oe.map=new Ui(r.x,r.y,Ee),oe.map.texture.name=le.name+".shadowMap",oe.camera.updateProjectionMatrix()}i.setRenderTarget(oe.map),i.clear();let we=oe.getViewportCount();for(let Ee=0;Ee<we;Ee++){let Ae=oe.getViewport(Ee);o.set(s.x*Ae.x,s.y*Ae.y,s.x*Ae.z,s.y*Ae.w),q.viewport(o),oe.updateMatrices(le,Ee),n=oe.getFrustum(),C(E,k,oe.camera,le,this.type)}oe.isPointLightShadow!==!0&&this.type===Di&&A(oe,k),oe.needsUpdate=!1}g=this.type,y.needsUpdate=!1,i.setRenderTarget(R,I,W)};function A(O,E){let k=e.update(x);m.defines.VSM_SAMPLES!==O.blurSamples&&(m.defines.VSM_SAMPLES=O.blurSamples,v.defines.VSM_SAMPLES=O.blurSamples,m.needsUpdate=!0,v.needsUpdate=!0),O.mapPass===null&&(O.mapPass=new Ui(r.x,r.y)),m.uniforms.shadow_pass.value=O.map.texture,m.uniforms.resolution.value=O.mapSize,m.uniforms.radius.value=O.radius,i.setRenderTarget(O.mapPass),i.clear(),i.renderBufferDirect(E,null,k,m,x,null),v.uniforms.shadow_pass.value=O.mapPass.texture,v.uniforms.resolution.value=O.mapSize,v.uniforms.radius.value=O.radius,i.setRenderTarget(O.map),i.clear(),i.renderBufferDirect(E,null,k,v,x,null)}function S(O,E,k,R){let I=null,W=k.isPointLight===!0?O.customDistanceMaterial:O.customDepthMaterial;if(W!==void 0)I=W;else if(I=k.isPointLight===!0?l:a,i.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){let q=I.uuid,me=E.uuid,H=h[q];H===void 0&&(H={},h[q]=H);let $=H[me];$===void 0&&($=I.clone(),H[me]=$,E.addEventListener("dispose",B)),I=$}if(I.visible=E.visible,I.wireframe=E.wireframe,R===Di?I.side=E.shadowSide!==null?E.shadowSide:E.side:I.side=E.shadowSide!==null?E.shadowSide:d[E.side],I.alphaMap=E.alphaMap,I.alphaTest=E.alphaTest,I.map=E.map,I.clipShadows=E.clipShadows,I.clippingPlanes=E.clippingPlanes,I.clipIntersection=E.clipIntersection,I.displacementMap=E.displacementMap,I.displacementScale=E.displacementScale,I.displacementBias=E.displacementBias,I.wireframeLinewidth=E.wireframeLinewidth,I.linewidth=E.linewidth,k.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let q=i.properties.get(I);q.light=k}return I}function C(O,E,k,R,I){if(O.visible===!1)return;if(O.layers.test(E.layers)&&(O.isMesh||O.isLine||O.isPoints)&&(O.castShadow||O.receiveShadow&&I===Di)&&(!O.frustumCulled||n.intersectsObject(O))){O.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,O.matrixWorld);let me=e.update(O),H=O.material;if(Array.isArray(H)){let $=me.groups;for(let ce=0,le=$.length;ce<le;ce++){let oe=$[ce],de=H[oe.materialIndex];if(de&&de.visible){let we=S(O,de,R,I);O.onBeforeShadow(i,O,E,k,me,we,oe),i.renderBufferDirect(k,null,me,we,O,oe),O.onAfterShadow(i,O,E,k,me,we,oe)}}}else if(H.visible){let $=S(O,H,R,I);O.onBeforeShadow(i,O,E,k,me,$,null),i.renderBufferDirect(k,null,me,$,O,null),O.onAfterShadow(i,O,E,k,me,$,null)}}let q=O.children;for(let me=0,H=q.length;me<H;me++)C(q[me],E,k,R,I)}function B(O){O.target.removeEventListener("dispose",B);for(let k in h){let R=h[k],I=O.target.uuid;I in R&&(R[I].dispose(),delete R[I])}}}function yS(i,e,t){let n=t.isWebGL2;function r(){let V=!1,Ne=new $t,Be=null,Je=new $t(0,0,0,0);return{setMask:function(Qe){Be!==Qe&&!V&&(i.colorMask(Qe,Qe,Qe,Qe),Be=Qe)},setLocked:function(Qe){V=Qe},setClear:function(Qe,Wt,Ut,qt,Ge){Ge===!0&&(Qe*=qt,Wt*=qt,Ut*=qt),Ne.set(Qe,Wt,Ut,qt),Je.equals(Ne)===!1&&(i.clearColor(Qe,Wt,Ut,qt),Je.copy(Ne))},reset:function(){V=!1,Be=null,Je.set(-1,0,0,0)}}}function s(){let V=!1,Ne=null,Be=null,Je=null;return{setTest:function(Qe){Qe?xt(i.DEPTH_TEST):mt(i.DEPTH_TEST)},setMask:function(Qe){Ne!==Qe&&!V&&(i.depthMask(Qe),Ne=Qe)},setFunc:function(Qe){if(Be!==Qe){switch(Qe){case Fv:i.depthFunc(i.NEVER);break;case Bv:i.depthFunc(i.ALWAYS);break;case kv:i.depthFunc(i.LESS);break;case Wa:i.depthFunc(i.LEQUAL);break;case zv:i.depthFunc(i.EQUAL);break;case Hv:i.depthFunc(i.GEQUAL);break;case Vv:i.depthFunc(i.GREATER);break;case Gv:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Be=Qe}},setLocked:function(Qe){V=Qe},setClear:function(Qe){Je!==Qe&&(i.clearDepth(Qe),Je=Qe)},reset:function(){V=!1,Ne=null,Be=null,Je=null}}}function o(){let V=!1,Ne=null,Be=null,Je=null,Qe=null,Wt=null,Ut=null,qt=null,Ge=null;return{setTest:function(Gt){V||(Gt?xt(i.STENCIL_TEST):mt(i.STENCIL_TEST))},setMask:function(Gt){Ne!==Gt&&!V&&(i.stencilMask(Gt),Ne=Gt)},setFunc:function(Gt,sn,bn){(Be!==Gt||Je!==sn||Qe!==bn)&&(i.stencilFunc(Gt,sn,bn),Be=Gt,Je=sn,Qe=bn)},setOp:function(Gt,sn,bn){(Wt!==Gt||Ut!==sn||qt!==bn)&&(i.stencilOp(Gt,sn,bn),Wt=Gt,Ut=sn,qt=bn)},setLocked:function(Gt){V=Gt},setClear:function(Gt){Ge!==Gt&&(i.clearStencil(Gt),Ge=Gt)},reset:function(){V=!1,Ne=null,Be=null,Je=null,Qe=null,Wt=null,Ut=null,qt=null,Ge=null}}}let a=new r,l=new s,h=new o,f=new WeakMap,d=new WeakMap,m={},v={},M=new WeakMap,x=[],y=null,g=!1,A=null,S=null,C=null,B=null,O=null,E=null,k=null,R=new at(0,0,0),I=0,W=!1,q=null,me=null,H=null,$=null,ce=null,le=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),oe=!1,de=0,we=i.getParameter(i.VERSION);we.indexOf("WebGL")!==-1?(de=parseFloat(/^WebGL (\d)/.exec(we)[1]),oe=de>=1):we.indexOf("OpenGL ES")!==-1&&(de=parseFloat(/^OpenGL ES (\d)/.exec(we)[1]),oe=de>=2);let Ee=null,Ae={},ee=i.getParameter(i.SCISSOR_BOX),Se=i.getParameter(i.VIEWPORT),De=new $t().fromArray(ee),tt=new $t().fromArray(Se);function $e(V,Ne,Be,Je){let Qe=new Uint8Array(4),Wt=i.createTexture();i.bindTexture(V,Wt),i.texParameteri(V,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(V,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ut=0;Ut<Be;Ut++)n&&(V===i.TEXTURE_3D||V===i.TEXTURE_2D_ARRAY)?i.texImage3D(Ne,0,i.RGBA,1,1,Je,0,i.RGBA,i.UNSIGNED_BYTE,Qe):i.texImage2D(Ne+Ut,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Qe);return Wt}let _t={};_t[i.TEXTURE_2D]=$e(i.TEXTURE_2D,i.TEXTURE_2D,1),_t[i.TEXTURE_CUBE_MAP]=$e(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(_t[i.TEXTURE_2D_ARRAY]=$e(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),_t[i.TEXTURE_3D]=$e(i.TEXTURE_3D,i.TEXTURE_3D,1,1)),a.setClear(0,0,0,1),l.setClear(1),h.setClear(0),xt(i.DEPTH_TEST),l.setFunc(Wa),It(!1),U(kf),xt(i.CULL_FACE),Ie(sr);function xt(V){m[V]!==!0&&(i.enable(V),m[V]=!0)}function mt(V){m[V]!==!1&&(i.disable(V),m[V]=!1)}function vt(V,Ne){return v[V]!==Ne?(i.bindFramebuffer(V,Ne),v[V]=Ne,n&&(V===i.DRAW_FRAMEBUFFER&&(v[i.FRAMEBUFFER]=Ne),V===i.FRAMEBUFFER&&(v[i.DRAW_FRAMEBUFFER]=Ne)),!0):!1}function J(V,Ne){let Be=x,Je=!1;if(V)if(Be=M.get(Ne),Be===void 0&&(Be=[],M.set(Ne,Be)),V.isWebGLMultipleRenderTargets){let Qe=V.texture;if(Be.length!==Qe.length||Be[0]!==i.COLOR_ATTACHMENT0){for(let Wt=0,Ut=Qe.length;Wt<Ut;Wt++)Be[Wt]=i.COLOR_ATTACHMENT0+Wt;Be.length=Qe.length,Je=!0}}else Be[0]!==i.COLOR_ATTACHMENT0&&(Be[0]=i.COLOR_ATTACHMENT0,Je=!0);else Be[0]!==i.BACK&&(Be[0]=i.BACK,Je=!0);Je&&(t.isWebGL2?i.drawBuffers(Be):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(Be))}function hn(V){return y!==V?(i.useProgram(V),y=V,!0):!1}let it={[Nr]:i.FUNC_ADD,[Mv]:i.FUNC_SUBTRACT,[Sv]:i.FUNC_REVERSE_SUBTRACT};if(n)it[Gf]=i.MIN,it[Wf]=i.MAX;else{let V=e.get("EXT_blend_minmax");V!==null&&(it[Gf]=V.MIN_EXT,it[Wf]=V.MAX_EXT)}let yt={[wv]:i.ZERO,[Av]:i.ONE,[Ev]:i.SRC_COLOR,[du]:i.SRC_ALPHA,[Lv]:i.SRC_ALPHA_SATURATE,[Pv]:i.DST_COLOR,[Rv]:i.DST_ALPHA,[Tv]:i.ONE_MINUS_SRC_COLOR,[pu]:i.ONE_MINUS_SRC_ALPHA,[Iv]:i.ONE_MINUS_DST_COLOR,[Cv]:i.ONE_MINUS_DST_ALPHA,[Dv]:i.CONSTANT_COLOR,[Nv]:i.ONE_MINUS_CONSTANT_COLOR,[Ov]:i.CONSTANT_ALPHA,[Uv]:i.ONE_MINUS_CONSTANT_ALPHA};function Ie(V,Ne,Be,Je,Qe,Wt,Ut,qt,Ge,Gt){if(V===sr){g===!0&&(mt(i.BLEND),g=!1);return}if(g===!1&&(xt(i.BLEND),g=!0),V!==bv){if(V!==A||Gt!==W){if((S!==Nr||O!==Nr)&&(i.blendEquation(i.FUNC_ADD),S=Nr,O=Nr),Gt)switch(V){case Ms:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case zf:i.blendFunc(i.ONE,i.ONE);break;case Hf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Vf:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}else switch(V){case Ms:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case zf:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Hf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Vf:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}C=null,B=null,E=null,k=null,R.set(0,0,0),I=0,A=V,W=Gt}return}Qe=Qe||Ne,Wt=Wt||Be,Ut=Ut||Je,(Ne!==S||Qe!==O)&&(i.blendEquationSeparate(it[Ne],it[Qe]),S=Ne,O=Qe),(Be!==C||Je!==B||Wt!==E||Ut!==k)&&(i.blendFuncSeparate(yt[Be],yt[Je],yt[Wt],yt[Ut]),C=Be,B=Je,E=Wt,k=Ut),(qt.equals(R)===!1||Ge!==I)&&(i.blendColor(qt.r,qt.g,qt.b,Ge),R.copy(qt),I=Ge),A=V,W=!1}function Fe(V,Ne){V.side===Vn?mt(i.CULL_FACE):xt(i.CULL_FACE);let Be=V.side===Gn;Ne&&(Be=!Be),It(Be),V.blending===Ms&&V.transparent===!1?Ie(sr):Ie(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),l.setFunc(V.depthFunc),l.setTest(V.depthTest),l.setMask(V.depthWrite),a.setMask(V.colorWrite);let Je=V.stencilWrite;h.setTest(Je),Je&&(h.setMask(V.stencilWriteMask),h.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),h.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),j(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?xt(i.SAMPLE_ALPHA_TO_COVERAGE):mt(i.SAMPLE_ALPHA_TO_COVERAGE)}function It(V){q!==V&&(V?i.frontFace(i.CW):i.frontFace(i.CCW),q=V)}function U(V){V!==_v?(xt(i.CULL_FACE),V!==me&&(V===kf?i.cullFace(i.BACK):V===xv?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):mt(i.CULL_FACE),me=V}function P(V){V!==H&&(oe&&i.lineWidth(V),H=V)}function j(V,Ne,Be){V?(xt(i.POLYGON_OFFSET_FILL),($!==Ne||ce!==Be)&&(i.polygonOffset(Ne,Be),$=Ne,ce=Be)):mt(i.POLYGON_OFFSET_FILL)}function Te(V){V?xt(i.SCISSOR_TEST):mt(i.SCISSOR_TEST)}function Re(V){V===void 0&&(V=i.TEXTURE0+le-1),Ee!==V&&(i.activeTexture(V),Ee=V)}function Ce(V,Ne,Be){Be===void 0&&(Ee===null?Be=i.TEXTURE0+le-1:Be=Ee);let Je=Ae[Be];Je===void 0&&(Je={type:void 0,texture:void 0},Ae[Be]=Je),(Je.type!==V||Je.texture!==Ne)&&(Ee!==Be&&(i.activeTexture(Be),Ee=Be),i.bindTexture(V,Ne||_t[V]),Je.type=V,Je.texture=Ne)}function nt(){let V=Ae[Ee];V!==void 0&&V.type!==void 0&&(i.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function Ve(){try{i.compressedTexImage2D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function je(){try{i.compressedTexImage3D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function dt(){try{i.texSubImage2D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Rt(){try{i.texSubImage3D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function _e(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function kt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function At(){try{i.texStorage2D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function bt(){try{i.texStorage3D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ot(){try{i.texImage2D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Ke(){try{i.texImage3D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Ct(V){De.equals(V)===!1&&(i.scissor(V.x,V.y,V.z,V.w),De.copy(V))}function Bt(V){tt.equals(V)===!1&&(i.viewport(V.x,V.y,V.z,V.w),tt.copy(V))}function Qt(V,Ne){let Be=d.get(Ne);Be===void 0&&(Be=new WeakMap,d.set(Ne,Be));let Je=Be.get(V);Je===void 0&&(Je=i.getUniformBlockIndex(Ne,V.name),Be.set(V,Je))}function ft(V,Ne){let Je=d.get(Ne).get(V);f.get(Ne)!==Je&&(i.uniformBlockBinding(Ne,Je,V.__bindingPointIndex),f.set(Ne,Je))}function Le(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),n===!0&&(i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null)),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),m={},Ee=null,Ae={},v={},M=new WeakMap,x=[],y=null,g=!1,A=null,S=null,C=null,B=null,O=null,E=null,k=null,R=new at(0,0,0),I=0,W=!1,q=null,me=null,H=null,$=null,ce=null,De.set(0,0,i.canvas.width,i.canvas.height),tt.set(0,0,i.canvas.width,i.canvas.height),a.reset(),l.reset(),h.reset()}return{buffers:{color:a,depth:l,stencil:h},enable:xt,disable:mt,bindFramebuffer:vt,drawBuffers:J,useProgram:hn,setBlending:Ie,setMaterial:Fe,setFlipSided:It,setCullFace:U,setLineWidth:P,setPolygonOffset:j,setScissorTest:Te,activeTexture:Re,bindTexture:Ce,unbindTexture:nt,compressedTexImage2D:Ve,compressedTexImage3D:je,texImage2D:ot,texImage3D:Ke,updateUBOMapping:Qt,uniformBlockBinding:ft,texStorage2D:At,texStorage3D:bt,texSubImage2D:dt,texSubImage3D:Rt,compressedTexSubImage2D:_e,compressedTexSubImage3D:kt,scissor:Ct,viewport:Bt,reset:Le}}function _S(i,e,t,n,r,s,o){let a=r.isWebGL2,l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),f=new WeakMap,d,m=new WeakMap,v=!1;try{v=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function M(U,P){return v?new OffscreenCanvas(U,P):Po("canvas")}function x(U,P,j,Te){let Re=1;if((U.width>Te||U.height>Te)&&(Re=Te/Math.max(U.width,U.height)),Re<1||P===!0)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap){let Ce=P?Za:Math.floor,nt=Ce(Re*U.width),Ve=Ce(Re*U.height);d===void 0&&(d=M(nt,Ve));let je=j?M(nt,Ve):d;return je.width=nt,je.height=Ve,je.getContext("2d").drawImage(U,0,0,nt,Ve),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+U.width+"x"+U.height+") to ("+nt+"x"+Ve+")."),je}else return"data"in U&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+U.width+"x"+U.height+")."),U;return U}function y(U){return _u(U.width)&&_u(U.height)}function g(U){return a?!1:U.wrapS!==Jn||U.wrapT!==Jn||U.minFilter!==gn&&U.minFilter!==Bn}function A(U,P){return U.generateMipmaps&&P&&U.minFilter!==gn&&U.minFilter!==Bn}function S(U){i.generateMipmap(U)}function C(U,P,j,Te,Re=!1){if(a===!1)return P;if(U!==null){if(i[U]!==void 0)return i[U];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let Ce=P;if(P===i.RED&&(j===i.FLOAT&&(Ce=i.R32F),j===i.HALF_FLOAT&&(Ce=i.R16F),j===i.UNSIGNED_BYTE&&(Ce=i.R8)),P===i.RED_INTEGER&&(j===i.UNSIGNED_BYTE&&(Ce=i.R8UI),j===i.UNSIGNED_SHORT&&(Ce=i.R16UI),j===i.UNSIGNED_INT&&(Ce=i.R32UI),j===i.BYTE&&(Ce=i.R8I),j===i.SHORT&&(Ce=i.R16I),j===i.INT&&(Ce=i.R32I)),P===i.RG&&(j===i.FLOAT&&(Ce=i.RG32F),j===i.HALF_FLOAT&&(Ce=i.RG16F),j===i.UNSIGNED_BYTE&&(Ce=i.RG8)),P===i.RGBA){let nt=Re?qa:Kt.getTransfer(Te);j===i.FLOAT&&(Ce=i.RGBA32F),j===i.HALF_FLOAT&&(Ce=i.RGBA16F),j===i.UNSIGNED_BYTE&&(Ce=nt===an?i.SRGB8_ALPHA8:i.RGBA8),j===i.UNSIGNED_SHORT_4_4_4_4&&(Ce=i.RGBA4),j===i.UNSIGNED_SHORT_5_5_5_1&&(Ce=i.RGB5_A1)}return(Ce===i.R16F||Ce===i.R32F||Ce===i.RG16F||Ce===i.RG32F||Ce===i.RGBA16F||Ce===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Ce}function B(U,P,j){return A(U,j)===!0||U.isFramebufferTexture&&U.minFilter!==gn&&U.minFilter!==Bn?Math.log2(Math.max(P.width,P.height))+1:U.mipmaps!==void 0&&U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?P.mipmaps.length:1}function O(U){return U===gn||U===Xa||U===So?i.NEAREST:i.LINEAR}function E(U){let P=U.target;P.removeEventListener("dispose",E),R(P),P.isVideoTexture&&f.delete(P)}function k(U){let P=U.target;P.removeEventListener("dispose",k),W(P)}function R(U){let P=n.get(U);if(P.__webglInit===void 0)return;let j=U.source,Te=m.get(j);if(Te){let Re=Te[P.__cacheKey];Re.usedTimes--,Re.usedTimes===0&&I(U),Object.keys(Te).length===0&&m.delete(j)}n.remove(U)}function I(U){let P=n.get(U);i.deleteTexture(P.__webglTexture);let j=U.source,Te=m.get(j);delete Te[P.__cacheKey],o.memory.textures--}function W(U){let P=U.texture,j=n.get(U),Te=n.get(P);if(Te.__webglTexture!==void 0&&(i.deleteTexture(Te.__webglTexture),o.memory.textures--),U.depthTexture&&U.depthTexture.dispose(),U.isWebGLCubeRenderTarget)for(let Re=0;Re<6;Re++){if(Array.isArray(j.__webglFramebuffer[Re]))for(let Ce=0;Ce<j.__webglFramebuffer[Re].length;Ce++)i.deleteFramebuffer(j.__webglFramebuffer[Re][Ce]);else i.deleteFramebuffer(j.__webglFramebuffer[Re]);j.__webglDepthbuffer&&i.deleteRenderbuffer(j.__webglDepthbuffer[Re])}else{if(Array.isArray(j.__webglFramebuffer))for(let Re=0;Re<j.__webglFramebuffer.length;Re++)i.deleteFramebuffer(j.__webglFramebuffer[Re]);else i.deleteFramebuffer(j.__webglFramebuffer);if(j.__webglDepthbuffer&&i.deleteRenderbuffer(j.__webglDepthbuffer),j.__webglMultisampledFramebuffer&&i.deleteFramebuffer(j.__webglMultisampledFramebuffer),j.__webglColorRenderbuffer)for(let Re=0;Re<j.__webglColorRenderbuffer.length;Re++)j.__webglColorRenderbuffer[Re]&&i.deleteRenderbuffer(j.__webglColorRenderbuffer[Re]);j.__webglDepthRenderbuffer&&i.deleteRenderbuffer(j.__webglDepthRenderbuffer)}if(U.isWebGLMultipleRenderTargets)for(let Re=0,Ce=P.length;Re<Ce;Re++){let nt=n.get(P[Re]);nt.__webglTexture&&(i.deleteTexture(nt.__webglTexture),o.memory.textures--),n.remove(P[Re])}n.remove(P),n.remove(U)}let q=0;function me(){q=0}function H(){let U=q;return U>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+U+" texture units while this GPU supports only "+r.maxTextures),q+=1,U}function $(U){let P=[];return P.push(U.wrapS),P.push(U.wrapT),P.push(U.wrapR||0),P.push(U.magFilter),P.push(U.minFilter),P.push(U.anisotropy),P.push(U.internalFormat),P.push(U.format),P.push(U.type),P.push(U.generateMipmaps),P.push(U.premultiplyAlpha),P.push(U.flipY),P.push(U.unpackAlignment),P.push(U.colorSpace),P.join()}function ce(U,P){let j=n.get(U);if(U.isVideoTexture&&Fe(U),U.isRenderTargetTexture===!1&&U.version>0&&j.__version!==U.version){let Te=U.image;if(Te===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Te.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{De(j,U,P);return}}t.bindTexture(i.TEXTURE_2D,j.__webglTexture,i.TEXTURE0+P)}function le(U,P){let j=n.get(U);if(U.version>0&&j.__version!==U.version){De(j,U,P);return}t.bindTexture(i.TEXTURE_2D_ARRAY,j.__webglTexture,i.TEXTURE0+P)}function oe(U,P){let j=n.get(U);if(U.version>0&&j.__version!==U.version){De(j,U,P);return}t.bindTexture(i.TEXTURE_3D,j.__webglTexture,i.TEXTURE0+P)}function de(U,P){let j=n.get(U);if(U.version>0&&j.__version!==U.version){tt(j,U,P);return}t.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture,i.TEXTURE0+P)}let we={[zr]:i.REPEAT,[Jn]:i.CLAMP_TO_EDGE,[Ro]:i.MIRRORED_REPEAT},Ee={[gn]:i.NEAREST,[Xa]:i.NEAREST_MIPMAP_NEAREST,[So]:i.NEAREST_MIPMAP_LINEAR,[Bn]:i.LINEAR,[Zu]:i.LINEAR_MIPMAP_NEAREST,[cr]:i.LINEAR_MIPMAP_LINEAR},Ae={[hy]:i.NEVER,[vy]:i.ALWAYS,[fy]:i.LESS,[Hp]:i.LEQUAL,[dy]:i.EQUAL,[gy]:i.GEQUAL,[py]:i.GREATER,[my]:i.NOTEQUAL};function ee(U,P,j){if(j?(i.texParameteri(U,i.TEXTURE_WRAP_S,we[P.wrapS]),i.texParameteri(U,i.TEXTURE_WRAP_T,we[P.wrapT]),(U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY)&&i.texParameteri(U,i.TEXTURE_WRAP_R,we[P.wrapR]),i.texParameteri(U,i.TEXTURE_MAG_FILTER,Ee[P.magFilter]),i.texParameteri(U,i.TEXTURE_MIN_FILTER,Ee[P.minFilter])):(i.texParameteri(U,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(U,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),(U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY)&&i.texParameteri(U,i.TEXTURE_WRAP_R,i.CLAMP_TO_EDGE),(P.wrapS!==Jn||P.wrapT!==Jn)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),i.texParameteri(U,i.TEXTURE_MAG_FILTER,O(P.magFilter)),i.texParameteri(U,i.TEXTURE_MIN_FILTER,O(P.minFilter)),P.minFilter!==gn&&P.minFilter!==Bn&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),P.compareFunction&&(i.texParameteri(U,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(U,i.TEXTURE_COMPARE_FUNC,Ae[P.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){let Te=e.get("EXT_texture_filter_anisotropic");if(P.magFilter===gn||P.minFilter!==So&&P.minFilter!==cr||P.type===Ni&&e.has("OES_texture_float_linear")===!1||a===!1&&P.type===Co&&e.has("OES_texture_half_float_linear")===!1)return;(P.anisotropy>1||n.get(P).__currentAnisotropy)&&(i.texParameterf(U,Te.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(P.anisotropy,r.getMaxAnisotropy())),n.get(P).__currentAnisotropy=P.anisotropy)}}function Se(U,P){let j=!1;U.__webglInit===void 0&&(U.__webglInit=!0,P.addEventListener("dispose",E));let Te=P.source,Re=m.get(Te);Re===void 0&&(Re={},m.set(Te,Re));let Ce=$(P);if(Ce!==U.__cacheKey){Re[Ce]===void 0&&(Re[Ce]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,j=!0),Re[Ce].usedTimes++;let nt=Re[U.__cacheKey];nt!==void 0&&(Re[U.__cacheKey].usedTimes--,nt.usedTimes===0&&I(P)),U.__cacheKey=Ce,U.__webglTexture=Re[Ce].texture}return j}function De(U,P,j){let Te=i.TEXTURE_2D;(P.isDataArrayTexture||P.isCompressedArrayTexture)&&(Te=i.TEXTURE_2D_ARRAY),P.isData3DTexture&&(Te=i.TEXTURE_3D);let Re=Se(U,P),Ce=P.source;t.bindTexture(Te,U.__webglTexture,i.TEXTURE0+j);let nt=n.get(Ce);if(Ce.version!==nt.__version||Re===!0){t.activeTexture(i.TEXTURE0+j);let Ve=Kt.getPrimaries(Kt.workingColorSpace),je=P.colorSpace===ri?null:Kt.getPrimaries(P.colorSpace),dt=P.colorSpace===ri||Ve===je?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,P.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,P.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,dt);let Rt=g(P)&&y(P.image)===!1,_e=x(P.image,Rt,!1,r.maxTextureSize);_e=It(P,_e);let kt=y(_e)||a,At=s.convert(P.format,P.colorSpace),bt=s.convert(P.type),ot=C(P.internalFormat,At,bt,P.colorSpace,P.isVideoTexture);ee(Te,P,kt);let Ke,Ct=P.mipmaps,Bt=a&&P.isVideoTexture!==!0&&ot!==Fp,Qt=nt.__version===void 0||Re===!0,ft=B(P,_e,kt);if(P.isDepthTexture)ot=i.DEPTH_COMPONENT,a?P.type===Ni?ot=i.DEPTH_COMPONENT32F:P.type===ir?ot=i.DEPTH_COMPONENT24:P.type===Fr?ot=i.DEPTH24_STENCIL8:ot=i.DEPTH_COMPONENT16:P.type===Ni&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),P.format===Br&&ot===i.DEPTH_COMPONENT&&P.type!==Ju&&P.type!==ir&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),P.type=ir,bt=s.convert(P.type)),P.format===Ts&&ot===i.DEPTH_COMPONENT&&(ot=i.DEPTH_STENCIL,P.type!==Fr&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),P.type=Fr,bt=s.convert(P.type))),Qt&&(Bt?t.texStorage2D(i.TEXTURE_2D,1,ot,_e.width,_e.height):t.texImage2D(i.TEXTURE_2D,0,ot,_e.width,_e.height,0,At,bt,null));else if(P.isDataTexture)if(Ct.length>0&&kt){Bt&&Qt&&t.texStorage2D(i.TEXTURE_2D,ft,ot,Ct[0].width,Ct[0].height);for(let Le=0,V=Ct.length;Le<V;Le++)Ke=Ct[Le],Bt?t.texSubImage2D(i.TEXTURE_2D,Le,0,0,Ke.width,Ke.height,At,bt,Ke.data):t.texImage2D(i.TEXTURE_2D,Le,ot,Ke.width,Ke.height,0,At,bt,Ke.data);P.generateMipmaps=!1}else Bt?(Qt&&t.texStorage2D(i.TEXTURE_2D,ft,ot,_e.width,_e.height),t.texSubImage2D(i.TEXTURE_2D,0,0,0,_e.width,_e.height,At,bt,_e.data)):t.texImage2D(i.TEXTURE_2D,0,ot,_e.width,_e.height,0,At,bt,_e.data);else if(P.isCompressedTexture)if(P.isCompressedArrayTexture){Bt&&Qt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ft,ot,Ct[0].width,Ct[0].height,_e.depth);for(let Le=0,V=Ct.length;Le<V;Le++)Ke=Ct[Le],P.format!==ii?At!==null?Bt?t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Le,0,0,0,Ke.width,Ke.height,_e.depth,At,Ke.data,0,0):t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Le,ot,Ke.width,Ke.height,_e.depth,0,Ke.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Bt?t.texSubImage3D(i.TEXTURE_2D_ARRAY,Le,0,0,0,Ke.width,Ke.height,_e.depth,At,bt,Ke.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Le,ot,Ke.width,Ke.height,_e.depth,0,At,bt,Ke.data)}else{Bt&&Qt&&t.texStorage2D(i.TEXTURE_2D,ft,ot,Ct[0].width,Ct[0].height);for(let Le=0,V=Ct.length;Le<V;Le++)Ke=Ct[Le],P.format!==ii?At!==null?Bt?t.compressedTexSubImage2D(i.TEXTURE_2D,Le,0,0,Ke.width,Ke.height,At,Ke.data):t.compressedTexImage2D(i.TEXTURE_2D,Le,ot,Ke.width,Ke.height,0,Ke.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Bt?t.texSubImage2D(i.TEXTURE_2D,Le,0,0,Ke.width,Ke.height,At,bt,Ke.data):t.texImage2D(i.TEXTURE_2D,Le,ot,Ke.width,Ke.height,0,At,bt,Ke.data)}else if(P.isDataArrayTexture)Bt?(Qt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ft,ot,_e.width,_e.height,_e.depth),t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,_e.width,_e.height,_e.depth,At,bt,_e.data)):t.texImage3D(i.TEXTURE_2D_ARRAY,0,ot,_e.width,_e.height,_e.depth,0,At,bt,_e.data);else if(P.isData3DTexture)Bt?(Qt&&t.texStorage3D(i.TEXTURE_3D,ft,ot,_e.width,_e.height,_e.depth),t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,_e.width,_e.height,_e.depth,At,bt,_e.data)):t.texImage3D(i.TEXTURE_3D,0,ot,_e.width,_e.height,_e.depth,0,At,bt,_e.data);else if(P.isFramebufferTexture){if(Qt)if(Bt)t.texStorage2D(i.TEXTURE_2D,ft,ot,_e.width,_e.height);else{let Le=_e.width,V=_e.height;for(let Ne=0;Ne<ft;Ne++)t.texImage2D(i.TEXTURE_2D,Ne,ot,Le,V,0,At,bt,null),Le>>=1,V>>=1}}else if(Ct.length>0&&kt){Bt&&Qt&&t.texStorage2D(i.TEXTURE_2D,ft,ot,Ct[0].width,Ct[0].height);for(let Le=0,V=Ct.length;Le<V;Le++)Ke=Ct[Le],Bt?t.texSubImage2D(i.TEXTURE_2D,Le,0,0,At,bt,Ke):t.texImage2D(i.TEXTURE_2D,Le,ot,At,bt,Ke);P.generateMipmaps=!1}else Bt?(Qt&&t.texStorage2D(i.TEXTURE_2D,ft,ot,_e.width,_e.height),t.texSubImage2D(i.TEXTURE_2D,0,0,0,At,bt,_e)):t.texImage2D(i.TEXTURE_2D,0,ot,At,bt,_e);A(P,kt)&&S(Te),nt.__version=Ce.version,P.onUpdate&&P.onUpdate(P)}U.__version=P.version}function tt(U,P,j){if(P.image.length!==6)return;let Te=Se(U,P),Re=P.source;t.bindTexture(i.TEXTURE_CUBE_MAP,U.__webglTexture,i.TEXTURE0+j);let Ce=n.get(Re);if(Re.version!==Ce.__version||Te===!0){t.activeTexture(i.TEXTURE0+j);let nt=Kt.getPrimaries(Kt.workingColorSpace),Ve=P.colorSpace===ri?null:Kt.getPrimaries(P.colorSpace),je=P.colorSpace===ri||nt===Ve?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,P.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,P.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,je);let dt=P.isCompressedTexture||P.image[0].isCompressedTexture,Rt=P.image[0]&&P.image[0].isDataTexture,_e=[];for(let Le=0;Le<6;Le++)!dt&&!Rt?_e[Le]=x(P.image[Le],!1,!0,r.maxCubemapSize):_e[Le]=Rt?P.image[Le].image:P.image[Le],_e[Le]=It(P,_e[Le]);let kt=_e[0],At=y(kt)||a,bt=s.convert(P.format,P.colorSpace),ot=s.convert(P.type),Ke=C(P.internalFormat,bt,ot,P.colorSpace),Ct=a&&P.isVideoTexture!==!0,Bt=Ce.__version===void 0||Te===!0,Qt=B(P,kt,At);ee(i.TEXTURE_CUBE_MAP,P,At);let ft;if(dt){Ct&&Bt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Qt,Ke,kt.width,kt.height);for(let Le=0;Le<6;Le++){ft=_e[Le].mipmaps;for(let V=0;V<ft.length;V++){let Ne=ft[V];P.format!==ii?bt!==null?Ct?t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,V,0,0,Ne.width,Ne.height,bt,Ne.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,V,Ke,Ne.width,Ne.height,0,Ne.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ct?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,V,0,0,Ne.width,Ne.height,bt,ot,Ne.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,V,Ke,Ne.width,Ne.height,0,bt,ot,Ne.data)}}}else{ft=P.mipmaps,Ct&&Bt&&(ft.length>0&&Qt++,t.texStorage2D(i.TEXTURE_CUBE_MAP,Qt,Ke,_e[0].width,_e[0].height));for(let Le=0;Le<6;Le++)if(Rt){Ct?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,0,0,_e[Le].width,_e[Le].height,bt,ot,_e[Le].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,Ke,_e[Le].width,_e[Le].height,0,bt,ot,_e[Le].data);for(let V=0;V<ft.length;V++){let Be=ft[V].image[Le].image;Ct?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,V+1,0,0,Be.width,Be.height,bt,ot,Be.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,V+1,Ke,Be.width,Be.height,0,bt,ot,Be.data)}}else{Ct?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,0,0,bt,ot,_e[Le]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,Ke,bt,ot,_e[Le]);for(let V=0;V<ft.length;V++){let Ne=ft[V];Ct?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,V+1,0,0,bt,ot,Ne.image[Le]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,V+1,Ke,bt,ot,Ne.image[Le])}}}A(P,At)&&S(i.TEXTURE_CUBE_MAP),Ce.__version=Re.version,P.onUpdate&&P.onUpdate(P)}U.__version=P.version}function $e(U,P,j,Te,Re,Ce){let nt=s.convert(j.format,j.colorSpace),Ve=s.convert(j.type),je=C(j.internalFormat,nt,Ve,j.colorSpace);if(!n.get(P).__hasExternalTextures){let Rt=Math.max(1,P.width>>Ce),_e=Math.max(1,P.height>>Ce);Re===i.TEXTURE_3D||Re===i.TEXTURE_2D_ARRAY?t.texImage3D(Re,Ce,je,Rt,_e,P.depth,0,nt,Ve,null):t.texImage2D(Re,Ce,je,Rt,_e,0,nt,Ve,null)}t.bindFramebuffer(i.FRAMEBUFFER,U),Ie(P)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Te,Re,n.get(j).__webglTexture,0,yt(P)):(Re===i.TEXTURE_2D||Re>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Re<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Te,Re,n.get(j).__webglTexture,Ce),t.bindFramebuffer(i.FRAMEBUFFER,null)}function _t(U,P,j){if(i.bindRenderbuffer(i.RENDERBUFFER,U),P.depthBuffer&&!P.stencilBuffer){let Te=a===!0?i.DEPTH_COMPONENT24:i.DEPTH_COMPONENT16;if(j||Ie(P)){let Re=P.depthTexture;Re&&Re.isDepthTexture&&(Re.type===Ni?Te=i.DEPTH_COMPONENT32F:Re.type===ir&&(Te=i.DEPTH_COMPONENT24));let Ce=yt(P);Ie(P)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ce,Te,P.width,P.height):i.renderbufferStorageMultisample(i.RENDERBUFFER,Ce,Te,P.width,P.height)}else i.renderbufferStorage(i.RENDERBUFFER,Te,P.width,P.height);i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.RENDERBUFFER,U)}else if(P.depthBuffer&&P.stencilBuffer){let Te=yt(P);j&&Ie(P)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Te,i.DEPTH24_STENCIL8,P.width,P.height):Ie(P)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Te,i.DEPTH24_STENCIL8,P.width,P.height):i.renderbufferStorage(i.RENDERBUFFER,i.DEPTH_STENCIL,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.RENDERBUFFER,U)}else{let Te=P.isWebGLMultipleRenderTargets===!0?P.texture:[P.texture];for(let Re=0;Re<Te.length;Re++){let Ce=Te[Re],nt=s.convert(Ce.format,Ce.colorSpace),Ve=s.convert(Ce.type),je=C(Ce.internalFormat,nt,Ve,Ce.colorSpace),dt=yt(P);j&&Ie(P)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,dt,je,P.width,P.height):Ie(P)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,dt,je,P.width,P.height):i.renderbufferStorage(i.RENDERBUFFER,je,P.width,P.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function xt(U,P){if(P&&P.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,U),!(P.depthTexture&&P.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(P.depthTexture).__webglTexture||P.depthTexture.image.width!==P.width||P.depthTexture.image.height!==P.height)&&(P.depthTexture.image.width=P.width,P.depthTexture.image.height=P.height,P.depthTexture.needsUpdate=!0),ce(P.depthTexture,0);let Te=n.get(P.depthTexture).__webglTexture,Re=yt(P);if(P.depthTexture.format===Br)Ie(P)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Te,0,Re):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Te,0);else if(P.depthTexture.format===Ts)Ie(P)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Te,0,Re):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Te,0);else throw new Error("Unknown depthTexture format")}function mt(U){let P=n.get(U),j=U.isWebGLCubeRenderTarget===!0;if(U.depthTexture&&!P.__autoAllocateDepthBuffer){if(j)throw new Error("target.depthTexture not supported in Cube render targets");xt(P.__webglFramebuffer,U)}else if(j){P.__webglDepthbuffer=[];for(let Te=0;Te<6;Te++)t.bindFramebuffer(i.FRAMEBUFFER,P.__webglFramebuffer[Te]),P.__webglDepthbuffer[Te]=i.createRenderbuffer(),_t(P.__webglDepthbuffer[Te],U,!1)}else t.bindFramebuffer(i.FRAMEBUFFER,P.__webglFramebuffer),P.__webglDepthbuffer=i.createRenderbuffer(),_t(P.__webglDepthbuffer,U,!1);t.bindFramebuffer(i.FRAMEBUFFER,null)}function vt(U,P,j){let Te=n.get(U);P!==void 0&&$e(Te.__webglFramebuffer,U,U.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),j!==void 0&&mt(U)}function J(U){let P=U.texture,j=n.get(U),Te=n.get(P);U.addEventListener("dispose",k),U.isWebGLMultipleRenderTargets!==!0&&(Te.__webglTexture===void 0&&(Te.__webglTexture=i.createTexture()),Te.__version=P.version,o.memory.textures++);let Re=U.isWebGLCubeRenderTarget===!0,Ce=U.isWebGLMultipleRenderTargets===!0,nt=y(U)||a;if(Re){j.__webglFramebuffer=[];for(let Ve=0;Ve<6;Ve++)if(a&&P.mipmaps&&P.mipmaps.length>0){j.__webglFramebuffer[Ve]=[];for(let je=0;je<P.mipmaps.length;je++)j.__webglFramebuffer[Ve][je]=i.createFramebuffer()}else j.__webglFramebuffer[Ve]=i.createFramebuffer()}else{if(a&&P.mipmaps&&P.mipmaps.length>0){j.__webglFramebuffer=[];for(let Ve=0;Ve<P.mipmaps.length;Ve++)j.__webglFramebuffer[Ve]=i.createFramebuffer()}else j.__webglFramebuffer=i.createFramebuffer();if(Ce)if(r.drawBuffers){let Ve=U.texture;for(let je=0,dt=Ve.length;je<dt;je++){let Rt=n.get(Ve[je]);Rt.__webglTexture===void 0&&(Rt.__webglTexture=i.createTexture(),o.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(a&&U.samples>0&&Ie(U)===!1){let Ve=Ce?P:[P];j.__webglMultisampledFramebuffer=i.createFramebuffer(),j.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let je=0;je<Ve.length;je++){let dt=Ve[je];j.__webglColorRenderbuffer[je]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,j.__webglColorRenderbuffer[je]);let Rt=s.convert(dt.format,dt.colorSpace),_e=s.convert(dt.type),kt=C(dt.internalFormat,Rt,_e,dt.colorSpace,U.isXRRenderTarget===!0),At=yt(U);i.renderbufferStorageMultisample(i.RENDERBUFFER,At,kt,U.width,U.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+je,i.RENDERBUFFER,j.__webglColorRenderbuffer[je])}i.bindRenderbuffer(i.RENDERBUFFER,null),U.depthBuffer&&(j.__webglDepthRenderbuffer=i.createRenderbuffer(),_t(j.__webglDepthRenderbuffer,U,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Re){t.bindTexture(i.TEXTURE_CUBE_MAP,Te.__webglTexture),ee(i.TEXTURE_CUBE_MAP,P,nt);for(let Ve=0;Ve<6;Ve++)if(a&&P.mipmaps&&P.mipmaps.length>0)for(let je=0;je<P.mipmaps.length;je++)$e(j.__webglFramebuffer[Ve][je],U,P,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,je);else $e(j.__webglFramebuffer[Ve],U,P,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,0);A(P,nt)&&S(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ce){let Ve=U.texture;for(let je=0,dt=Ve.length;je<dt;je++){let Rt=Ve[je],_e=n.get(Rt);t.bindTexture(i.TEXTURE_2D,_e.__webglTexture),ee(i.TEXTURE_2D,Rt,nt),$e(j.__webglFramebuffer,U,Rt,i.COLOR_ATTACHMENT0+je,i.TEXTURE_2D,0),A(Rt,nt)&&S(i.TEXTURE_2D)}t.unbindTexture()}else{let Ve=i.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(a?Ve=U.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(Ve,Te.__webglTexture),ee(Ve,P,nt),a&&P.mipmaps&&P.mipmaps.length>0)for(let je=0;je<P.mipmaps.length;je++)$e(j.__webglFramebuffer[je],U,P,i.COLOR_ATTACHMENT0,Ve,je);else $e(j.__webglFramebuffer,U,P,i.COLOR_ATTACHMENT0,Ve,0);A(P,nt)&&S(Ve),t.unbindTexture()}U.depthBuffer&&mt(U)}function hn(U){let P=y(U)||a,j=U.isWebGLMultipleRenderTargets===!0?U.texture:[U.texture];for(let Te=0,Re=j.length;Te<Re;Te++){let Ce=j[Te];if(A(Ce,P)){let nt=U.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,Ve=n.get(Ce).__webglTexture;t.bindTexture(nt,Ve),S(nt),t.unbindTexture()}}}function it(U){if(a&&U.samples>0&&Ie(U)===!1){let P=U.isWebGLMultipleRenderTargets?U.texture:[U.texture],j=U.width,Te=U.height,Re=i.COLOR_BUFFER_BIT,Ce=[],nt=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ve=n.get(U),je=U.isWebGLMultipleRenderTargets===!0;if(je)for(let dt=0;dt<P.length;dt++)t.bindFramebuffer(i.FRAMEBUFFER,Ve.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ve.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ve.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ve.__webglFramebuffer);for(let dt=0;dt<P.length;dt++){Ce.push(i.COLOR_ATTACHMENT0+dt),U.depthBuffer&&Ce.push(nt);let Rt=Ve.__ignoreDepthValues!==void 0?Ve.__ignoreDepthValues:!1;if(Rt===!1&&(U.depthBuffer&&(Re|=i.DEPTH_BUFFER_BIT),U.stencilBuffer&&(Re|=i.STENCIL_BUFFER_BIT)),je&&i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ve.__webglColorRenderbuffer[dt]),Rt===!0&&(i.invalidateFramebuffer(i.READ_FRAMEBUFFER,[nt]),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[nt])),je){let _e=n.get(P[dt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,_e,0)}i.blitFramebuffer(0,0,j,Te,0,0,j,Te,Re,i.NEAREST),h&&i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ce)}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),je)for(let dt=0;dt<P.length;dt++){t.bindFramebuffer(i.FRAMEBUFFER,Ve.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.RENDERBUFFER,Ve.__webglColorRenderbuffer[dt]);let Rt=n.get(P[dt]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ve.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.TEXTURE_2D,Rt,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ve.__webglMultisampledFramebuffer)}}function yt(U){return Math.min(r.maxSamples,U.samples)}function Ie(U){let P=n.get(U);return a&&U.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&P.__useRenderToTexture!==!1}function Fe(U){let P=o.render.frame;f.get(U)!==P&&(f.set(U,P),U.update())}function It(U,P){let j=U.colorSpace,Te=U.format,Re=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||U.format===yu||j!==yn&&j!==ri&&(Kt.getTransfer(j)===an?a===!1?e.has("EXT_sRGB")===!0&&Te===ii?(U.format=yu,U.minFilter=Bn,U.generateMipmaps=!1):P=Ja.sRGBToLinear(P):(Te!==ii||Re!==ar)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",j)),P}this.allocateTextureUnit=H,this.resetTextureUnits=me,this.setTexture2D=ce,this.setTexture2DArray=le,this.setTexture3D=oe,this.setTextureCube=de,this.rebindTextures=vt,this.setupRenderTarget=J,this.updateRenderTargetMipmap=hn,this.updateMultisampleRenderTarget=it,this.setupDepthRenderbuffer=mt,this.setupFrameBufferTexture=$e,this.useMultisampledRTT=Ie}function xS(i,e,t){let n=t.isWebGL2;function r(s,o=ri){let a,l=Kt.getTransfer(o);if(s===ar)return i.UNSIGNED_BYTE;if(s===Lp)return i.UNSIGNED_SHORT_4_4_4_4;if(s===Dp)return i.UNSIGNED_SHORT_5_5_5_1;if(s===Qv)return i.BYTE;if(s===ey)return i.SHORT;if(s===Ju)return i.UNSIGNED_SHORT;if(s===Ip)return i.INT;if(s===ir)return i.UNSIGNED_INT;if(s===Ni)return i.FLOAT;if(s===Co)return n?i.HALF_FLOAT:(a=e.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(s===ty)return i.ALPHA;if(s===ii)return i.RGBA;if(s===ny)return i.LUMINANCE;if(s===iy)return i.LUMINANCE_ALPHA;if(s===Br)return i.DEPTH_COMPONENT;if(s===Ts)return i.DEPTH_STENCIL;if(s===yu)return a=e.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(s===ry)return i.RED;if(s===Np)return i.RED_INTEGER;if(s===sy)return i.RG;if(s===Op)return i.RG_INTEGER;if(s===Up)return i.RGBA_INTEGER;if(s===Dl||s===Nl||s===Ol||s===Ul)if(l===an)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(s===Dl)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===Nl)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===Ol)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===Ul)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(s===Dl)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===Nl)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===Ol)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===Ul)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===qf||s===Kf||s===Yf||s===jf)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(s===qf)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===Kf)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===Yf)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===jf)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===Fp)return a=e.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(s===Zf||s===Jf)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(s===Zf)return l===an?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(s===Jf)return l===an?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(s===$f||s===Qf||s===ed||s===td||s===nd||s===id||s===rd||s===sd||s===od||s===ad||s===cd||s===ld||s===ud||s===hd)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(s===$f)return l===an?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===Qf)return l===an?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===ed)return l===an?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===td)return l===an?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===nd)return l===an?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===id)return l===an?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===rd)return l===an?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===sd)return l===an?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===od)return l===an?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===ad)return l===an?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===cd)return l===an?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===ld)return l===an?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===ud)return l===an?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===hd)return l===an?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===Fl||s===fd||s===dd)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(s===Fl)return l===an?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===fd)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===dd)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===oy||s===pd||s===md||s===gd)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(s===Fl)return a.COMPRESSED_RED_RGTC1_EXT;if(s===pd)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===md)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===gd)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===Fr?n?i.UNSIGNED_INT_24_8:(a=e.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):i[s]!==void 0?i[s]:null}return{convert:r}}var Lu=class extends Tn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},si=class extends un{constructor(){super(),this.isGroup=!0,this.type="Group"}},bS={type:"move"},To=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new si,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new si,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new si,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,o=null,a=this._targetRay,l=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){o=!0;for(let x of e.hand.values()){let y=t.getJointPose(x,n),g=this._getHandJoint(h,x);y!==null&&(g.matrix.fromArray(y.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=y.radius),g.visible=y!==null}let f=h.joints["index-finger-tip"],d=h.joints["thumb-tip"],m=f.position.distanceTo(d.position),v=.02,M=.005;h.inputState.pinching&&m>v+M?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&m<=v-M&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(bS)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),h!==null&&(h.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new si;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Du=class extends lr{constructor(e,t){super();let n=this,r=null,s=1,o=null,a="local-floor",l=1,h=null,f=null,d=null,m=null,v=null,M=null,x=t.getContextAttributes(),y=null,g=null,A=[],S=[],C=new wt,B=null,O=new Tn;O.layers.enable(1),O.viewport=new $t;let E=new Tn;E.layers.enable(2),E.viewport=new $t;let k=[O,E],R=new Lu;R.layers.enable(1),R.layers.enable(2);let I=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ee){let Se=A[ee];return Se===void 0&&(Se=new To,A[ee]=Se),Se.getTargetRaySpace()},this.getControllerGrip=function(ee){let Se=A[ee];return Se===void 0&&(Se=new To,A[ee]=Se),Se.getGripSpace()},this.getHand=function(ee){let Se=A[ee];return Se===void 0&&(Se=new To,A[ee]=Se),Se.getHandSpace()};function q(ee){let Se=S.indexOf(ee.inputSource);if(Se===-1)return;let De=A[Se];De!==void 0&&(De.update(ee.inputSource,ee.frame,h||o),De.dispatchEvent({type:ee.type,data:ee.inputSource}))}function me(){r.removeEventListener("select",q),r.removeEventListener("selectstart",q),r.removeEventListener("selectend",q),r.removeEventListener("squeeze",q),r.removeEventListener("squeezestart",q),r.removeEventListener("squeezeend",q),r.removeEventListener("end",me),r.removeEventListener("inputsourceschange",H);for(let ee=0;ee<A.length;ee++){let Se=S[ee];Se!==null&&(S[ee]=null,A[ee].disconnect(Se))}I=null,W=null,e.setRenderTarget(y),v=null,m=null,d=null,r=null,g=null,Ae.stop(),n.isPresenting=!1,e.setPixelRatio(B),e.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ee){s=ee,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ee){a=ee,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||o},this.setReferenceSpace=function(ee){h=ee},this.getBaseLayer=function(){return m!==null?m:v},this.getBinding=function(){return d},this.getFrame=function(){return M},this.getSession=function(){return r},this.setSession=async function(ee){if(r=ee,r!==null){if(y=e.getRenderTarget(),r.addEventListener("select",q),r.addEventListener("selectstart",q),r.addEventListener("selectend",q),r.addEventListener("squeeze",q),r.addEventListener("squeezestart",q),r.addEventListener("squeezeend",q),r.addEventListener("end",me),r.addEventListener("inputsourceschange",H),x.xrCompatible!==!0&&await t.makeXRCompatible(),B=e.getPixelRatio(),e.getSize(C),r.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let Se={antialias:r.renderState.layers===void 0?x.antialias:!0,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:s};v=new XRWebGLLayer(r,t,Se),r.updateRenderState({baseLayer:v}),e.setPixelRatio(1),e.setSize(v.framebufferWidth,v.framebufferHeight,!1),g=new Ui(v.framebufferWidth,v.framebufferHeight,{format:ii,type:ar,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil})}else{let Se=null,De=null,tt=null;x.depth&&(tt=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Se=x.stencil?Ts:Br,De=x.stencil?Fr:ir);let $e={colorFormat:t.RGBA8,depthFormat:tt,scaleFactor:s};d=new XRWebGLBinding(r,t),m=d.createProjectionLayer($e),r.updateRenderState({layers:[m]}),e.setPixelRatio(1),e.setSize(m.textureWidth,m.textureHeight,!1),g=new Ui(m.textureWidth,m.textureHeight,{format:ii,type:ar,depthTexture:new oc(m.textureWidth,m.textureHeight,De,void 0,void 0,void 0,void 0,void 0,void 0,Se),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0});let _t=e.properties.get(g);_t.__ignoreDepthValues=m.ignoreDepthValues}g.isXRRenderTarget=!0,this.setFoveation(l),h=null,o=await r.requestReferenceSpace(a),Ae.setContext(r),Ae.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode};function H(ee){for(let Se=0;Se<ee.removed.length;Se++){let De=ee.removed[Se],tt=S.indexOf(De);tt>=0&&(S[tt]=null,A[tt].disconnect(De))}for(let Se=0;Se<ee.added.length;Se++){let De=ee.added[Se],tt=S.indexOf(De);if(tt===-1){for(let _t=0;_t<A.length;_t++)if(_t>=S.length){S.push(De),tt=_t;break}else if(S[_t]===null){S[_t]=De,tt=_t;break}if(tt===-1)break}let $e=A[tt];$e&&$e.connect(De)}}let $=new G,ce=new G;function le(ee,Se,De){$.setFromMatrixPosition(Se.matrixWorld),ce.setFromMatrixPosition(De.matrixWorld);let tt=$.distanceTo(ce),$e=Se.projectionMatrix.elements,_t=De.projectionMatrix.elements,xt=$e[14]/($e[10]-1),mt=$e[14]/($e[10]+1),vt=($e[9]+1)/$e[5],J=($e[9]-1)/$e[5],hn=($e[8]-1)/$e[0],it=(_t[8]+1)/_t[0],yt=xt*hn,Ie=xt*it,Fe=tt/(-hn+it),It=Fe*-hn;Se.matrixWorld.decompose(ee.position,ee.quaternion,ee.scale),ee.translateX(It),ee.translateZ(Fe),ee.matrixWorld.compose(ee.position,ee.quaternion,ee.scale),ee.matrixWorldInverse.copy(ee.matrixWorld).invert();let U=xt+Fe,P=mt+Fe,j=yt-It,Te=Ie+(tt-It),Re=vt*mt/P*U,Ce=J*mt/P*U;ee.projectionMatrix.makePerspective(j,Te,Re,Ce,U,P),ee.projectionMatrixInverse.copy(ee.projectionMatrix).invert()}function oe(ee,Se){Se===null?ee.matrixWorld.copy(ee.matrix):ee.matrixWorld.multiplyMatrices(Se.matrixWorld,ee.matrix),ee.matrixWorldInverse.copy(ee.matrixWorld).invert()}this.updateCamera=function(ee){if(r===null)return;R.near=E.near=O.near=ee.near,R.far=E.far=O.far=ee.far,(I!==R.near||W!==R.far)&&(r.updateRenderState({depthNear:R.near,depthFar:R.far}),I=R.near,W=R.far);let Se=ee.parent,De=R.cameras;oe(R,Se);for(let tt=0;tt<De.length;tt++)oe(De[tt],Se);De.length===2?le(R,O,E):R.projectionMatrix.copy(O.projectionMatrix),de(ee,R,Se)};function de(ee,Se,De){De===null?ee.matrix.copy(Se.matrixWorld):(ee.matrix.copy(De.matrixWorld),ee.matrix.invert(),ee.matrix.multiply(Se.matrixWorld)),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.updateMatrixWorld(!0),ee.projectionMatrix.copy(Se.projectionMatrix),ee.projectionMatrixInverse.copy(Se.projectionMatrixInverse),ee.isPerspectiveCamera&&(ee.fov=Cs*2*Math.atan(1/ee.projectionMatrix.elements[5]),ee.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(m===null&&v===null))return l},this.setFoveation=function(ee){l=ee,m!==null&&(m.fixedFoveation=ee),v!==null&&v.fixedFoveation!==void 0&&(v.fixedFoveation=ee)};let we=null;function Ee(ee,Se){if(f=Se.getViewerPose(h||o),M=Se,f!==null){let De=f.views;v!==null&&(e.setRenderTargetFramebuffer(g,v.framebuffer),e.setRenderTarget(g));let tt=!1;De.length!==R.cameras.length&&(R.cameras.length=0,tt=!0);for(let $e=0;$e<De.length;$e++){let _t=De[$e],xt=null;if(v!==null)xt=v.getViewport(_t);else{let vt=d.getViewSubImage(m,_t);xt=vt.viewport,$e===0&&(e.setRenderTargetTextures(g,vt.colorTexture,m.ignoreDepthValues?void 0:vt.depthStencilTexture),e.setRenderTarget(g))}let mt=k[$e];mt===void 0&&(mt=new Tn,mt.layers.enable($e),mt.viewport=new $t,k[$e]=mt),mt.matrix.fromArray(_t.transform.matrix),mt.matrix.decompose(mt.position,mt.quaternion,mt.scale),mt.projectionMatrix.fromArray(_t.projectionMatrix),mt.projectionMatrixInverse.copy(mt.projectionMatrix).invert(),mt.viewport.set(xt.x,xt.y,xt.width,xt.height),$e===0&&(R.matrix.copy(mt.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),tt===!0&&R.cameras.push(mt)}}for(let De=0;De<A.length;De++){let tt=S[De],$e=A[De];tt!==null&&$e!==void 0&&$e.update(tt,Se,h||o)}we&&we(ee,Se),Se.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Se}),M=null}let Ae=new Xp;Ae.setAnimationLoop(Ee),this.setAnimationLoop=function(ee){we=ee},this.dispose=function(){}}};function MS(i,e){function t(y,g){y.matrixAutoUpdate===!0&&y.updateMatrix(),g.value.copy(y.matrix)}function n(y,g){g.color.getRGB(y.fogColor.value,Wp(i)),g.isFog?(y.fogNear.value=g.near,y.fogFar.value=g.far):g.isFogExp2&&(y.fogDensity.value=g.density)}function r(y,g,A,S,C){g.isMeshBasicMaterial||g.isMeshLambertMaterial?s(y,g):g.isMeshToonMaterial?(s(y,g),d(y,g)):g.isMeshPhongMaterial?(s(y,g),f(y,g)):g.isMeshStandardMaterial?(s(y,g),m(y,g),g.isMeshPhysicalMaterial&&v(y,g,C)):g.isMeshMatcapMaterial?(s(y,g),M(y,g)):g.isMeshDepthMaterial?s(y,g):g.isMeshDistanceMaterial?(s(y,g),x(y,g)):g.isMeshNormalMaterial?s(y,g):g.isLineBasicMaterial?(o(y,g),g.isLineDashedMaterial&&a(y,g)):g.isPointsMaterial?l(y,g,A,S):g.isSpriteMaterial?h(y,g):g.isShadowMaterial?(y.color.value.copy(g.color),y.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function s(y,g){y.opacity.value=g.opacity,g.color&&y.diffuse.value.copy(g.color),g.emissive&&y.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(y.map.value=g.map,t(g.map,y.mapTransform)),g.alphaMap&&(y.alphaMap.value=g.alphaMap,t(g.alphaMap,y.alphaMapTransform)),g.bumpMap&&(y.bumpMap.value=g.bumpMap,t(g.bumpMap,y.bumpMapTransform),y.bumpScale.value=g.bumpScale,g.side===Gn&&(y.bumpScale.value*=-1)),g.normalMap&&(y.normalMap.value=g.normalMap,t(g.normalMap,y.normalMapTransform),y.normalScale.value.copy(g.normalScale),g.side===Gn&&y.normalScale.value.negate()),g.displacementMap&&(y.displacementMap.value=g.displacementMap,t(g.displacementMap,y.displacementMapTransform),y.displacementScale.value=g.displacementScale,y.displacementBias.value=g.displacementBias),g.emissiveMap&&(y.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,y.emissiveMapTransform)),g.specularMap&&(y.specularMap.value=g.specularMap,t(g.specularMap,y.specularMapTransform)),g.alphaTest>0&&(y.alphaTest.value=g.alphaTest);let A=e.get(g).envMap;if(A&&(y.envMap.value=A,y.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,y.reflectivity.value=g.reflectivity,y.ior.value=g.ior,y.refractionRatio.value=g.refractionRatio),g.lightMap){y.lightMap.value=g.lightMap;let S=i._useLegacyLights===!0?Math.PI:1;y.lightMapIntensity.value=g.lightMapIntensity*S,t(g.lightMap,y.lightMapTransform)}g.aoMap&&(y.aoMap.value=g.aoMap,y.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,y.aoMapTransform))}function o(y,g){y.diffuse.value.copy(g.color),y.opacity.value=g.opacity,g.map&&(y.map.value=g.map,t(g.map,y.mapTransform))}function a(y,g){y.dashSize.value=g.dashSize,y.totalSize.value=g.dashSize+g.gapSize,y.scale.value=g.scale}function l(y,g,A,S){y.diffuse.value.copy(g.color),y.opacity.value=g.opacity,y.size.value=g.size*A,y.scale.value=S*.5,g.map&&(y.map.value=g.map,t(g.map,y.uvTransform)),g.alphaMap&&(y.alphaMap.value=g.alphaMap,t(g.alphaMap,y.alphaMapTransform)),g.alphaTest>0&&(y.alphaTest.value=g.alphaTest)}function h(y,g){y.diffuse.value.copy(g.color),y.opacity.value=g.opacity,y.rotation.value=g.rotation,g.map&&(y.map.value=g.map,t(g.map,y.mapTransform)),g.alphaMap&&(y.alphaMap.value=g.alphaMap,t(g.alphaMap,y.alphaMapTransform)),g.alphaTest>0&&(y.alphaTest.value=g.alphaTest)}function f(y,g){y.specular.value.copy(g.specular),y.shininess.value=Math.max(g.shininess,1e-4)}function d(y,g){g.gradientMap&&(y.gradientMap.value=g.gradientMap)}function m(y,g){y.metalness.value=g.metalness,g.metalnessMap&&(y.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,y.metalnessMapTransform)),y.roughness.value=g.roughness,g.roughnessMap&&(y.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,y.roughnessMapTransform)),e.get(g).envMap&&(y.envMapIntensity.value=g.envMapIntensity)}function v(y,g,A){y.ior.value=g.ior,g.sheen>0&&(y.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),y.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(y.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,y.sheenColorMapTransform)),g.sheenRoughnessMap&&(y.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,y.sheenRoughnessMapTransform))),g.clearcoat>0&&(y.clearcoat.value=g.clearcoat,y.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(y.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,y.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(y.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,y.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(y.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,y.clearcoatNormalMapTransform),y.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Gn&&y.clearcoatNormalScale.value.negate())),g.iridescence>0&&(y.iridescence.value=g.iridescence,y.iridescenceIOR.value=g.iridescenceIOR,y.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],y.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(y.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,y.iridescenceMapTransform)),g.iridescenceThicknessMap&&(y.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,y.iridescenceThicknessMapTransform))),g.transmission>0&&(y.transmission.value=g.transmission,y.transmissionSamplerMap.value=A.texture,y.transmissionSamplerSize.value.set(A.width,A.height),g.transmissionMap&&(y.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,y.transmissionMapTransform)),y.thickness.value=g.thickness,g.thicknessMap&&(y.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,y.thicknessMapTransform)),y.attenuationDistance.value=g.attenuationDistance,y.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(y.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(y.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,y.anisotropyMapTransform))),y.specularIntensity.value=g.specularIntensity,y.specularColor.value.copy(g.specularColor),g.specularColorMap&&(y.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,y.specularColorMapTransform)),g.specularIntensityMap&&(y.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,y.specularIntensityMapTransform))}function M(y,g){g.matcap&&(y.matcap.value=g.matcap)}function x(y,g){let A=e.get(g).light;y.referencePosition.value.setFromMatrixPosition(A.matrixWorld),y.nearDistance.value=A.shadow.camera.near,y.farDistance.value=A.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function SS(i,e,t,n){let r={},s={},o=[],a=t.isWebGL2?i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(A,S){let C=S.program;n.uniformBlockBinding(A,C)}function h(A,S){let C=r[A.id];C===void 0&&(M(A),C=f(A),r[A.id]=C,A.addEventListener("dispose",y));let B=S.program;n.updateUBOMapping(A,B);let O=e.render.frame;s[A.id]!==O&&(m(A),s[A.id]=O)}function f(A){let S=d();A.__bindingPointIndex=S;let C=i.createBuffer(),B=A.__size,O=A.usage;return i.bindBuffer(i.UNIFORM_BUFFER,C),i.bufferData(i.UNIFORM_BUFFER,B,O),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,S,C),C}function d(){for(let A=0;A<a;A++)if(o.indexOf(A)===-1)return o.push(A),A;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function m(A){let S=r[A.id],C=A.uniforms,B=A.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let O=0,E=C.length;O<E;O++){let k=Array.isArray(C[O])?C[O]:[C[O]];for(let R=0,I=k.length;R<I;R++){let W=k[R];if(v(W,O,R,B)===!0){let q=W.__offset,me=Array.isArray(W.value)?W.value:[W.value],H=0;for(let $=0;$<me.length;$++){let ce=me[$],le=x(ce);typeof ce=="number"||typeof ce=="boolean"?(W.__data[0]=ce,i.bufferSubData(i.UNIFORM_BUFFER,q+H,W.__data)):ce.isMatrix3?(W.__data[0]=ce.elements[0],W.__data[1]=ce.elements[1],W.__data[2]=ce.elements[2],W.__data[3]=0,W.__data[4]=ce.elements[3],W.__data[5]=ce.elements[4],W.__data[6]=ce.elements[5],W.__data[7]=0,W.__data[8]=ce.elements[6],W.__data[9]=ce.elements[7],W.__data[10]=ce.elements[8],W.__data[11]=0):(ce.toArray(W.__data,H),H+=le.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,q,W.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function v(A,S,C,B){let O=A.value,E=S+"_"+C;if(B[E]===void 0)return typeof O=="number"||typeof O=="boolean"?B[E]=O:B[E]=O.clone(),!0;{let k=B[E];if(typeof O=="number"||typeof O=="boolean"){if(k!==O)return B[E]=O,!0}else if(k.equals(O)===!1)return k.copy(O),!0}return!1}function M(A){let S=A.uniforms,C=0,B=16;for(let E=0,k=S.length;E<k;E++){let R=Array.isArray(S[E])?S[E]:[S[E]];for(let I=0,W=R.length;I<W;I++){let q=R[I],me=Array.isArray(q.value)?q.value:[q.value];for(let H=0,$=me.length;H<$;H++){let ce=me[H],le=x(ce),oe=C%B;oe!==0&&B-oe<le.boundary&&(C+=B-oe),q.__data=new Float32Array(le.storage/Float32Array.BYTES_PER_ELEMENT),q.__offset=C,C+=le.storage}}}let O=C%B;return O>0&&(C+=B-O),A.__size=C,A.__cache={},this}function x(A){let S={boundary:0,storage:0};return typeof A=="number"||typeof A=="boolean"?(S.boundary=4,S.storage=4):A.isVector2?(S.boundary=8,S.storage=8):A.isVector3||A.isColor?(S.boundary=16,S.storage=12):A.isVector4?(S.boundary=16,S.storage=16):A.isMatrix3?(S.boundary=48,S.storage=48):A.isMatrix4?(S.boundary=64,S.storage=64):A.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",A),S}function y(A){let S=A.target;S.removeEventListener("dispose",y);let C=o.indexOf(S.__bindingPointIndex);o.splice(C,1),i.deleteBuffer(r[S.id]),delete r[S.id],delete s[S.id]}function g(){for(let A in r)i.deleteBuffer(r[A]);o=[],r={},s={}}return{bind:l,update:h,dispose:g}}var Gr=class{constructor(e={}){let{canvas:t=Ly(),context:n=null,depth:r=!0,stencil:s=!0,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:d=!1}=e;this.isWebGLRenderer=!0;let m;n!==null?m=n.getContextAttributes().alpha:m=o;let v=new Uint32Array(4),M=new Int32Array(4),x=null,y=null,g=[],A=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=cn,this._useLegacyLights=!1,this.toneMapping=or,this.toneMappingExposure=1;let S=this,C=!1,B=0,O=0,E=null,k=-1,R=null,I=new $t,W=new $t,q=null,me=new at(0),H=0,$=t.width,ce=t.height,le=1,oe=null,de=null,we=new $t(0,0,$,ce),Ee=new $t(0,0,$,ce),Ae=!1,ee=new Lo,Se=!1,De=!1,tt=null,$e=new Nt,_t=new wt,xt=new G,mt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function vt(){return E===null?le:1}let J=n;function hn(L,Z){for(let ie=0;ie<L.length;ie++){let re=L[ie],ne=t.getContext(re,Z);if(ne!==null)return ne}return null}try{let L={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:f,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r160"),t.addEventListener("webglcontextlost",Le,!1),t.addEventListener("webglcontextrestored",V,!1),t.addEventListener("webglcontextcreationerror",Ne,!1),J===null){let Z=["webgl2","webgl","experimental-webgl"];if(S.isWebGL1Renderer===!0&&Z.shift(),J=hn(Z,L),J===null)throw hn(Z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&J instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),J.getShaderPrecisionFormat===void 0&&(J.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(L){throw console.error("THREE.WebGLRenderer: "+L.message),L}let it,yt,Ie,Fe,It,U,P,j,Te,Re,Ce,nt,Ve,je,dt,Rt,_e,kt,At,bt,ot,Ke,Ct,Bt;function Qt(){it=new Vb(J),yt=new Ub(J,it,e),it.init(yt),Ke=new xS(J,it,yt),Ie=new yS(J,it,yt),Fe=new Xb(J),It=new oS,U=new _S(J,it,Ie,It,yt,Ke,Fe),P=new Bb(S),j=new Hb(S),Te=new Qy(J,yt),Ct=new Nb(J,it,Te,yt),Re=new Gb(J,Te,Fe,Ct),Ce=new jb(J,Re,Te,Fe),At=new Yb(J,yt,U),Rt=new Fb(It),nt=new sS(S,P,j,it,yt,Ct,Rt),Ve=new MS(S,It),je=new cS,dt=new pS(it,yt),kt=new Db(S,P,j,Ie,Ce,m,l),_e=new vS(S,Ce,yt),Bt=new SS(J,Fe,yt,Ie),bt=new Ob(J,it,Fe,yt),ot=new Wb(J,it,Fe,yt),Fe.programs=nt.programs,S.capabilities=yt,S.extensions=it,S.properties=It,S.renderLists=je,S.shadowMap=_e,S.state=Ie,S.info=Fe}Qt();let ft=new Du(S,J);this.xr=ft,this.getContext=function(){return J},this.getContextAttributes=function(){return J.getContextAttributes()},this.forceContextLoss=function(){let L=it.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){let L=it.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return le},this.setPixelRatio=function(L){L!==void 0&&(le=L,this.setSize($,ce,!1))},this.getSize=function(L){return L.set($,ce)},this.setSize=function(L,Z,ie=!0){if(ft.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}$=L,ce=Z,t.width=Math.floor(L*le),t.height=Math.floor(Z*le),ie===!0&&(t.style.width=L+"px",t.style.height=Z+"px"),this.setViewport(0,0,L,Z)},this.getDrawingBufferSize=function(L){return L.set($*le,ce*le).floor()},this.setDrawingBufferSize=function(L,Z,ie){$=L,ce=Z,le=ie,t.width=Math.floor(L*ie),t.height=Math.floor(Z*ie),this.setViewport(0,0,L,Z)},this.getCurrentViewport=function(L){return L.copy(I)},this.getViewport=function(L){return L.copy(we)},this.setViewport=function(L,Z,ie,re){L.isVector4?we.set(L.x,L.y,L.z,L.w):we.set(L,Z,ie,re),Ie.viewport(I.copy(we).multiplyScalar(le).floor())},this.getScissor=function(L){return L.copy(Ee)},this.setScissor=function(L,Z,ie,re){L.isVector4?Ee.set(L.x,L.y,L.z,L.w):Ee.set(L,Z,ie,re),Ie.scissor(W.copy(Ee).multiplyScalar(le).floor())},this.getScissorTest=function(){return Ae},this.setScissorTest=function(L){Ie.setScissorTest(Ae=L)},this.setOpaqueSort=function(L){oe=L},this.setTransparentSort=function(L){de=L},this.getClearColor=function(L){return L.copy(kt.getClearColor())},this.setClearColor=function(){kt.setClearColor.apply(kt,arguments)},this.getClearAlpha=function(){return kt.getClearAlpha()},this.setClearAlpha=function(){kt.setClearAlpha.apply(kt,arguments)},this.clear=function(L=!0,Z=!0,ie=!0){let re=0;if(L){let ne=!1;if(E!==null){let Xe=E.texture.format;ne=Xe===Up||Xe===Op||Xe===Np}if(ne){let Xe=E.texture.type,Ue=Xe===ar||Xe===ir||Xe===Ju||Xe===Fr||Xe===Lp||Xe===Dp,qe=kt.getClearColor(),pt=kt.getClearAlpha(),Et=qe.r,gt=qe.g,Mt=qe.b;Ue?(v[0]=Et,v[1]=gt,v[2]=Mt,v[3]=pt,J.clearBufferuiv(J.COLOR,0,v)):(M[0]=Et,M[1]=gt,M[2]=Mt,M[3]=pt,J.clearBufferiv(J.COLOR,0,M))}else re|=J.COLOR_BUFFER_BIT}Z&&(re|=J.DEPTH_BUFFER_BIT),ie&&(re|=J.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),J.clear(re)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Le,!1),t.removeEventListener("webglcontextrestored",V,!1),t.removeEventListener("webglcontextcreationerror",Ne,!1),je.dispose(),dt.dispose(),It.dispose(),P.dispose(),j.dispose(),Ce.dispose(),Ct.dispose(),Bt.dispose(),nt.dispose(),ft.dispose(),ft.removeEventListener("sessionstart",Ge),ft.removeEventListener("sessionend",Gt),tt&&(tt.dispose(),tt=null),sn.stop()};function Le(L){L.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function V(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;let L=Fe.autoReset,Z=_e.enabled,ie=_e.autoUpdate,re=_e.needsUpdate,ne=_e.type;Qt(),Fe.autoReset=L,_e.enabled=Z,_e.autoUpdate=ie,_e.needsUpdate=re,_e.type=ne}function Ne(L){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function Be(L){let Z=L.target;Z.removeEventListener("dispose",Be),Je(Z)}function Je(L){Qe(L),It.remove(L)}function Qe(L){let Z=It.get(L).programs;Z!==void 0&&(Z.forEach(function(ie){nt.releaseProgram(ie)}),L.isShaderMaterial&&nt.releaseShaderCache(L))}this.renderBufferDirect=function(L,Z,ie,re,ne,Xe){Z===null&&(Z=mt);let Ue=ne.isMesh&&ne.matrixWorld.determinant()<0,qe=qi(L,Z,ie,re,ne);Ie.setMaterial(re,Ue);let pt=ie.index,Et=1;if(re.wireframe===!0){if(pt=Re.getWireframeAttribute(ie),pt===void 0)return;Et=2}let gt=ie.drawRange,Mt=ie.attributes.position,Zt=gt.start*Et,F=(gt.start+gt.count)*Et;Xe!==null&&(Zt=Math.max(Zt,Xe.start*Et),F=Math.min(F,(Xe.start+Xe.count)*Et)),pt!==null?(Zt=Math.max(Zt,0),F=Math.min(F,pt.count)):Mt!=null&&(Zt=Math.max(Zt,0),F=Math.min(F,Mt.count));let X=F-Zt;if(X<0||X===1/0)return;Ct.setup(ne,re,qe,ie,pt);let ae,pe=bt;if(pt!==null&&(ae=Te.get(pt),pe=ot,pe.setIndex(ae)),ne.isMesh)re.wireframe===!0?(Ie.setLineWidth(re.wireframeLinewidth*vt()),pe.setMode(J.LINES)):pe.setMode(J.TRIANGLES);else if(ne.isLine){let Pe=re.linewidth;Pe===void 0&&(Pe=1),Ie.setLineWidth(Pe*vt()),ne.isLineSegments?pe.setMode(J.LINES):ne.isLineLoop?pe.setMode(J.LINE_LOOP):pe.setMode(J.LINE_STRIP)}else ne.isPoints?pe.setMode(J.POINTS):ne.isSprite&&pe.setMode(J.TRIANGLES);if(ne.isBatchedMesh)pe.renderMultiDraw(ne._multiDrawStarts,ne._multiDrawCounts,ne._multiDrawCount);else if(ne.isInstancedMesh)pe.renderInstances(Zt,X,ne.count);else if(ie.isInstancedBufferGeometry){let Pe=ie._maxInstanceCount!==void 0?ie._maxInstanceCount:1/0,ht=Math.min(ie.instanceCount,Pe);pe.renderInstances(Zt,X,ht)}else pe.render(Zt,X)};function Wt(L,Z,ie){L.transparent===!0&&L.side===Vn&&L.forceSinglePass===!1?(L.side=Gn,L.needsUpdate=!0,vi(L,Z,ie),L.side=bi,L.needsUpdate=!0,vi(L,Z,ie),L.side=Vn):vi(L,Z,ie)}this.compile=function(L,Z,ie=null){ie===null&&(ie=L),y=dt.get(ie),y.init(),A.push(y),ie.traverseVisible(function(ne){ne.isLight&&ne.layers.test(Z.layers)&&(y.pushLight(ne),ne.castShadow&&y.pushShadow(ne))}),L!==ie&&L.traverseVisible(function(ne){ne.isLight&&ne.layers.test(Z.layers)&&(y.pushLight(ne),ne.castShadow&&y.pushShadow(ne))}),y.setupLights(S._useLegacyLights);let re=new Set;return L.traverse(function(ne){let Xe=ne.material;if(Xe)if(Array.isArray(Xe))for(let Ue=0;Ue<Xe.length;Ue++){let qe=Xe[Ue];Wt(qe,ie,ne),re.add(qe)}else Wt(Xe,ie,ne),re.add(Xe)}),A.pop(),y=null,re},this.compileAsync=function(L,Z,ie=null){let re=this.compile(L,Z,ie);return new Promise(ne=>{function Xe(){if(re.forEach(function(Ue){It.get(Ue).currentProgram.isReady()&&re.delete(Ue)}),re.size===0){ne(L);return}setTimeout(Xe,10)}it.get("KHR_parallel_shader_compile")!==null?Xe():setTimeout(Xe,10)})};let Ut=null;function qt(L){Ut&&Ut(L)}function Ge(){sn.stop()}function Gt(){sn.start()}let sn=new Xp;sn.setAnimationLoop(qt),typeof self<"u"&&sn.setContext(self),this.setAnimationLoop=function(L){Ut=L,ft.setAnimationLoop(L),L===null?sn.stop():sn.start()},ft.addEventListener("sessionstart",Ge),ft.addEventListener("sessionend",Gt),this.render=function(L,Z){if(Z!==void 0&&Z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),Z.parent===null&&Z.matrixWorldAutoUpdate===!0&&Z.updateMatrixWorld(),ft.enabled===!0&&ft.isPresenting===!0&&(ft.cameraAutoUpdate===!0&&ft.updateCamera(Z),Z=ft.getCamera()),L.isScene===!0&&L.onBeforeRender(S,L,Z,E),y=dt.get(L,A.length),y.init(),A.push(y),$e.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),ee.setFromProjectionMatrix($e),De=this.localClippingEnabled,Se=Rt.init(this.clippingPlanes,De),x=je.get(L,g.length),x.init(),g.push(x),bn(L,Z,0,S.sortObjects),x.finish(),S.sortObjects===!0&&x.sort(oe,de),this.info.render.frame++,Se===!0&&Rt.beginShadows();let ie=y.state.shadowsArray;if(_e.render(ie,L,Z),Se===!0&&Rt.endShadows(),this.info.autoReset===!0&&this.info.reset(),kt.render(x,L),y.setupLights(S._useLegacyLights),Z.isArrayCamera){let re=Z.cameras;for(let ne=0,Xe=re.length;ne<Xe;ne++){let Ue=re[ne];Oe(x,L,Ue,Ue.viewport)}}else Oe(x,L,Z);E!==null&&(U.updateMultisampleRenderTarget(E),U.updateRenderTargetMipmap(E)),L.isScene===!0&&L.onAfterRender(S,L,Z),Ct.resetDefaultState(),k=-1,R=null,A.pop(),A.length>0?y=A[A.length-1]:y=null,g.pop(),g.length>0?x=g[g.length-1]:x=null};function bn(L,Z,ie,re){if(L.visible===!1)return;if(L.layers.test(Z.layers)){if(L.isGroup)ie=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(Z);else if(L.isLight)y.pushLight(L),L.castShadow&&y.pushShadow(L);else if(L.isSprite){if(!L.frustumCulled||ee.intersectsSprite(L)){re&&xt.setFromMatrixPosition(L.matrixWorld).applyMatrix4($e);let Ue=Ce.update(L),qe=L.material;qe.visible&&x.push(L,Ue,qe,ie,xt.z,null)}}else if((L.isMesh||L.isLine||L.isPoints)&&(!L.frustumCulled||ee.intersectsObject(L))){let Ue=Ce.update(L),qe=L.material;if(re&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),xt.copy(L.boundingSphere.center)):(Ue.boundingSphere===null&&Ue.computeBoundingSphere(),xt.copy(Ue.boundingSphere.center)),xt.applyMatrix4(L.matrixWorld).applyMatrix4($e)),Array.isArray(qe)){let pt=Ue.groups;for(let Et=0,gt=pt.length;Et<gt;Et++){let Mt=pt[Et],Zt=qe[Mt.materialIndex];Zt&&Zt.visible&&x.push(L,Ue,Zt,ie,xt.z,Mt)}}else qe.visible&&x.push(L,Ue,qe,ie,xt.z,null)}}let Xe=L.children;for(let Ue=0,qe=Xe.length;Ue<qe;Ue++)bn(Xe[Ue],Z,ie,re)}function Oe(L,Z,ie,re){let ne=L.opaque,Xe=L.transmissive,Ue=L.transparent;y.setupLightsView(ie),Se===!0&&Rt.setGlobalState(S.clippingPlanes,ie),Xe.length>0&&Wi(ne,Xe,Z,ie),re&&Ie.viewport(I.copy(re)),ne.length>0&&Ai(ne,Z,ie),Xe.length>0&&Ai(Xe,Z,ie),Ue.length>0&&Ai(Ue,Z,ie),Ie.buffers.depth.setTest(!0),Ie.buffers.depth.setMask(!0),Ie.buffers.color.setMask(!0),Ie.setPolygonOffset(!1)}function Wi(L,Z,ie,re){if((ie.isScene===!0?ie.overrideMaterial:null)!==null)return;let Xe=yt.isWebGL2;tt===null&&(tt=new Ui(1,1,{generateMipmaps:!0,type:it.has("EXT_color_buffer_half_float")?Co:ar,minFilter:cr,samples:Xe?4:0})),S.getDrawingBufferSize(_t),Xe?tt.setSize(_t.x,_t.y):tt.setSize(Za(_t.x),Za(_t.y));let Ue=S.getRenderTarget();S.setRenderTarget(tt),S.getClearColor(me),H=S.getClearAlpha(),H<1&&S.setClearColor(16777215,.5),S.clear();let qe=S.toneMapping;S.toneMapping=or,Ai(L,ie,re),U.updateMultisampleRenderTarget(tt),U.updateRenderTargetMipmap(tt);let pt=!1;for(let Et=0,gt=Z.length;Et<gt;Et++){let Mt=Z[Et],Zt=Mt.object,F=Mt.geometry,X=Mt.material,ae=Mt.group;if(X.side===Vn&&Zt.layers.test(re.layers)){let pe=X.side;X.side=Gn,X.needsUpdate=!0,xr(Zt,ie,re,F,X,ae),X.side=pe,X.needsUpdate=!0,pt=!0}}pt===!0&&(U.updateMultisampleRenderTarget(tt),U.updateRenderTargetMipmap(tt)),S.setRenderTarget(Ue),S.setClearColor(me,H),S.toneMapping=qe}function Ai(L,Z,ie){let re=Z.isScene===!0?Z.overrideMaterial:null;for(let ne=0,Xe=L.length;ne<Xe;ne++){let Ue=L[ne],qe=Ue.object,pt=Ue.geometry,Et=re===null?Ue.material:re,gt=Ue.group;qe.layers.test(ie.layers)&&xr(qe,Z,ie,pt,Et,gt)}}function xr(L,Z,ie,re,ne,Xe){L.onBeforeRender(S,Z,ie,re,ne,Xe),L.modelViewMatrix.multiplyMatrices(ie.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),ne.onBeforeRender(S,Z,ie,re,L,Xe),ne.transparent===!0&&ne.side===Vn&&ne.forceSinglePass===!1?(ne.side=Gn,ne.needsUpdate=!0,S.renderBufferDirect(ie,Z,re,ne,L,Xe),ne.side=bi,ne.needsUpdate=!0,S.renderBufferDirect(ie,Z,re,ne,L,Xe),ne.side=Vn):S.renderBufferDirect(ie,Z,re,ne,L,Xe),L.onAfterRender(S,Z,ie,re,ne,Xe)}function vi(L,Z,ie){Z.isScene!==!0&&(Z=mt);let re=It.get(L),ne=y.state.lights,Xe=y.state.shadowsArray,Ue=ne.state.version,qe=nt.getParameters(L,ne.state,Xe,Z,ie),pt=nt.getProgramCacheKey(qe),Et=re.programs;re.environment=L.isMeshStandardMaterial?Z.environment:null,re.fog=Z.fog,re.envMap=(L.isMeshStandardMaterial?j:P).get(L.envMap||re.environment),Et===void 0&&(L.addEventListener("dispose",Be),Et=new Map,re.programs=Et);let gt=Et.get(pt);if(gt!==void 0){if(re.currentProgram===gt&&re.lightsStateVersion===Ue)return Xi(L,qe),gt}else qe.uniforms=nt.getUniforms(L),L.onBuild(ie,qe,S),L.onBeforeCompile(qe,S),gt=nt.acquireProgram(qe,pt),Et.set(pt,gt),re.uniforms=qe.uniforms;let Mt=re.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(Mt.clippingPlanes=Rt.uniform),Xi(L,qe),re.needsLights=yi(L),re.lightsStateVersion=Ue,re.needsLights&&(Mt.ambientLightColor.value=ne.state.ambient,Mt.lightProbe.value=ne.state.probe,Mt.directionalLights.value=ne.state.directional,Mt.directionalLightShadows.value=ne.state.directionalShadow,Mt.spotLights.value=ne.state.spot,Mt.spotLightShadows.value=ne.state.spotShadow,Mt.rectAreaLights.value=ne.state.rectArea,Mt.ltc_1.value=ne.state.rectAreaLTC1,Mt.ltc_2.value=ne.state.rectAreaLTC2,Mt.pointLights.value=ne.state.point,Mt.pointLightShadows.value=ne.state.pointShadow,Mt.hemisphereLights.value=ne.state.hemi,Mt.directionalShadowMap.value=ne.state.directionalShadowMap,Mt.directionalShadowMatrix.value=ne.state.directionalShadowMatrix,Mt.spotShadowMap.value=ne.state.spotShadowMap,Mt.spotLightMatrix.value=ne.state.spotLightMatrix,Mt.spotLightMap.value=ne.state.spotLightMap,Mt.pointShadowMap.value=ne.state.pointShadowMap,Mt.pointShadowMatrix.value=ne.state.pointShadowMatrix),re.currentProgram=gt,re.uniformsList=null,gt}function br(L){if(L.uniformsList===null){let Z=L.currentProgram.getUniforms();L.uniformsList=ws.seqWithValue(Z.seq,L.uniforms)}return L.uniformsList}function Xi(L,Z){let ie=It.get(L);ie.outputColorSpace=Z.outputColorSpace,ie.batching=Z.batching,ie.instancing=Z.instancing,ie.instancingColor=Z.instancingColor,ie.skinning=Z.skinning,ie.morphTargets=Z.morphTargets,ie.morphNormals=Z.morphNormals,ie.morphColors=Z.morphColors,ie.morphTargetsCount=Z.morphTargetsCount,ie.numClippingPlanes=Z.numClippingPlanes,ie.numIntersection=Z.numClipIntersection,ie.vertexAlphas=Z.vertexAlphas,ie.vertexTangents=Z.vertexTangents,ie.toneMapping=Z.toneMapping}function qi(L,Z,ie,re,ne){Z.isScene!==!0&&(Z=mt),U.resetTextureUnits();let Xe=Z.fog,Ue=re.isMeshStandardMaterial?Z.environment:null,qe=E===null?S.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:yn,pt=(re.isMeshStandardMaterial?j:P).get(re.envMap||Ue),Et=re.vertexColors===!0&&!!ie.attributes.color&&ie.attributes.color.itemSize===4,gt=!!ie.attributes.tangent&&(!!re.normalMap||re.anisotropy>0),Mt=!!ie.morphAttributes.position,Zt=!!ie.morphAttributes.normal,F=!!ie.morphAttributes.color,X=or;re.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(X=S.toneMapping);let ae=ie.morphAttributes.position||ie.morphAttributes.normal||ie.morphAttributes.color,pe=ae!==void 0?ae.length:0,Pe=It.get(re),ht=y.state.lights;if(Se===!0&&(De===!0||L!==R)){let Jt=L===R&&re.id===k;Rt.setState(re,L,Jt)}let Ye=!1;re.version===Pe.__version?(Pe.needsLights&&Pe.lightsStateVersion!==ht.state.version||Pe.outputColorSpace!==qe||ne.isBatchedMesh&&Pe.batching===!1||!ne.isBatchedMesh&&Pe.batching===!0||ne.isInstancedMesh&&Pe.instancing===!1||!ne.isInstancedMesh&&Pe.instancing===!0||ne.isSkinnedMesh&&Pe.skinning===!1||!ne.isSkinnedMesh&&Pe.skinning===!0||ne.isInstancedMesh&&Pe.instancingColor===!0&&ne.instanceColor===null||ne.isInstancedMesh&&Pe.instancingColor===!1&&ne.instanceColor!==null||Pe.envMap!==pt||re.fog===!0&&Pe.fog!==Xe||Pe.numClippingPlanes!==void 0&&(Pe.numClippingPlanes!==Rt.numPlanes||Pe.numIntersection!==Rt.numIntersection)||Pe.vertexAlphas!==Et||Pe.vertexTangents!==gt||Pe.morphTargets!==Mt||Pe.morphNormals!==Zt||Pe.morphColors!==F||Pe.toneMapping!==X||yt.isWebGL2===!0&&Pe.morphTargetsCount!==pe)&&(Ye=!0):(Ye=!0,Pe.__version=re.version);let Dt=Pe.currentProgram;Ye===!0&&(Dt=vi(re,Z,ne));let Pt=!1,en=!1,dn=!1,Lt=Dt.getUniforms(),Mn=Pe.uniforms;if(Ie.useProgram(Dt.program)&&(Pt=!0,en=!0,dn=!0),re.id!==k&&(k=re.id,en=!0),Pt||R!==L){Lt.setValue(J,"projectionMatrix",L.projectionMatrix),Lt.setValue(J,"viewMatrix",L.matrixWorldInverse);let Jt=Lt.map.cameraPosition;Jt!==void 0&&Jt.setValue(J,xt.setFromMatrixPosition(L.matrixWorld)),yt.logarithmicDepthBuffer&&Lt.setValue(J,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(re.isMeshPhongMaterial||re.isMeshToonMaterial||re.isMeshLambertMaterial||re.isMeshBasicMaterial||re.isMeshStandardMaterial||re.isShaderMaterial)&&Lt.setValue(J,"isOrthographic",L.isOrthographicCamera===!0),R!==L&&(R=L,en=!0,dn=!0)}if(ne.isSkinnedMesh){Lt.setOptional(J,ne,"bindMatrix"),Lt.setOptional(J,ne,"bindMatrixInverse");let Jt=ne.skeleton;Jt&&(yt.floatVertexTextures?(Jt.boneTexture===null&&Jt.computeBoneTexture(),Lt.setValue(J,"boneTexture",Jt.boneTexture,U)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}ne.isBatchedMesh&&(Lt.setOptional(J,ne,"batchingTexture"),Lt.setValue(J,"batchingTexture",ne._matricesTexture,U));let zn=ie.morphAttributes;if((zn.position!==void 0||zn.normal!==void 0||zn.color!==void 0&&yt.isWebGL2===!0)&&At.update(ne,ie,Dt),(en||Pe.receiveShadow!==ne.receiveShadow)&&(Pe.receiveShadow=ne.receiveShadow,Lt.setValue(J,"receiveShadow",ne.receiveShadow)),re.isMeshGouraudMaterial&&re.envMap!==null&&(Mn.envMap.value=pt,Mn.flipEnvMap.value=pt.isCubeTexture&&pt.isRenderTargetTexture===!1?-1:1),en&&(Lt.setValue(J,"toneMappingExposure",S.toneMappingExposure),Pe.needsLights&&Qs(Mn,dn),Xe&&re.fog===!0&&Ve.refreshFogUniforms(Mn,Xe),Ve.refreshMaterialUniforms(Mn,re,le,ce,tt),ws.upload(J,br(Pe),Mn,U)),re.isShaderMaterial&&re.uniformsNeedUpdate===!0&&(ws.upload(J,br(Pe),Mn,U),re.uniformsNeedUpdate=!1),re.isSpriteMaterial&&Lt.setValue(J,"center",ne.center),Lt.setValue(J,"modelViewMatrix",ne.modelViewMatrix),Lt.setValue(J,"normalMatrix",ne.normalMatrix),Lt.setValue(J,"modelMatrix",ne.matrixWorld),re.isShaderMaterial||re.isRawShaderMaterial){let Jt=re.uniformsGroups;for(let Xt=0,An=Jt.length;Xt<An;Xt++)if(yt.isWebGL2){let Ki=Jt[Xt];Bt.update(Ki,Dt),Bt.bind(Ki,Dt)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return Dt}function Qs(L,Z){L.ambientLightColor.needsUpdate=Z,L.lightProbe.needsUpdate=Z,L.directionalLights.needsUpdate=Z,L.directionalLightShadows.needsUpdate=Z,L.pointLights.needsUpdate=Z,L.pointLightShadows.needsUpdate=Z,L.spotLights.needsUpdate=Z,L.spotLightShadows.needsUpdate=Z,L.rectAreaLights.needsUpdate=Z,L.hemisphereLights.needsUpdate=Z}function yi(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(L,Z,ie){It.get(L.texture).__webglTexture=Z,It.get(L.depthTexture).__webglTexture=ie;let re=It.get(L);re.__hasExternalTextures=!0,re.__hasExternalTextures&&(re.__autoAllocateDepthBuffer=ie===void 0,re.__autoAllocateDepthBuffer||it.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),re.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(L,Z){let ie=It.get(L);ie.__webglFramebuffer=Z,ie.__useDefaultFramebuffer=Z===void 0},this.setRenderTarget=function(L,Z=0,ie=0){E=L,B=Z,O=ie;let re=!0,ne=null,Xe=!1,Ue=!1;if(L){let pt=It.get(L);pt.__useDefaultFramebuffer!==void 0?(Ie.bindFramebuffer(J.FRAMEBUFFER,null),re=!1):pt.__webglFramebuffer===void 0?U.setupRenderTarget(L):pt.__hasExternalTextures&&U.rebindTextures(L,It.get(L.texture).__webglTexture,It.get(L.depthTexture).__webglTexture);let Et=L.texture;(Et.isData3DTexture||Et.isDataArrayTexture||Et.isCompressedArrayTexture)&&(Ue=!0);let gt=It.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(gt[Z])?ne=gt[Z][ie]:ne=gt[Z],Xe=!0):yt.isWebGL2&&L.samples>0&&U.useMultisampledRTT(L)===!1?ne=It.get(L).__webglMultisampledFramebuffer:Array.isArray(gt)?ne=gt[ie]:ne=gt,I.copy(L.viewport),W.copy(L.scissor),q=L.scissorTest}else I.copy(we).multiplyScalar(le).floor(),W.copy(Ee).multiplyScalar(le).floor(),q=Ae;if(Ie.bindFramebuffer(J.FRAMEBUFFER,ne)&&yt.drawBuffers&&re&&Ie.drawBuffers(L,ne),Ie.viewport(I),Ie.scissor(W),Ie.setScissorTest(q),Xe){let pt=It.get(L.texture);J.framebufferTexture2D(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+Z,pt.__webglTexture,ie)}else if(Ue){let pt=It.get(L.texture),Et=Z||0;J.framebufferTextureLayer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0,pt.__webglTexture,ie||0,Et)}k=-1},this.readRenderTargetPixels=function(L,Z,ie,re,ne,Xe,Ue){if(!(L&&L.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let qe=It.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Ue!==void 0&&(qe=qe[Ue]),qe){Ie.bindFramebuffer(J.FRAMEBUFFER,qe);try{let pt=L.texture,Et=pt.format,gt=pt.type;if(Et!==ii&&Ke.convert(Et)!==J.getParameter(J.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let Mt=gt===Co&&(it.has("EXT_color_buffer_half_float")||yt.isWebGL2&&it.has("EXT_color_buffer_float"));if(gt!==ar&&Ke.convert(gt)!==J.getParameter(J.IMPLEMENTATION_COLOR_READ_TYPE)&&!(gt===Ni&&(yt.isWebGL2||it.has("OES_texture_float")||it.has("WEBGL_color_buffer_float")))&&!Mt){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Z>=0&&Z<=L.width-re&&ie>=0&&ie<=L.height-ne&&J.readPixels(Z,ie,re,ne,Ke.convert(Et),Ke.convert(gt),Xe)}finally{let pt=E!==null?It.get(E).__webglFramebuffer:null;Ie.bindFramebuffer(J.FRAMEBUFFER,pt)}}},this.copyFramebufferToTexture=function(L,Z,ie=0){let re=Math.pow(2,-ie),ne=Math.floor(Z.image.width*re),Xe=Math.floor(Z.image.height*re);U.setTexture2D(Z,0),J.copyTexSubImage2D(J.TEXTURE_2D,ie,0,0,L.x,L.y,ne,Xe),Ie.unbindTexture()},this.copyTextureToTexture=function(L,Z,ie,re=0){let ne=Z.image.width,Xe=Z.image.height,Ue=Ke.convert(ie.format),qe=Ke.convert(ie.type);U.setTexture2D(ie,0),J.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,ie.flipY),J.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ie.premultiplyAlpha),J.pixelStorei(J.UNPACK_ALIGNMENT,ie.unpackAlignment),Z.isDataTexture?J.texSubImage2D(J.TEXTURE_2D,re,L.x,L.y,ne,Xe,Ue,qe,Z.image.data):Z.isCompressedTexture?J.compressedTexSubImage2D(J.TEXTURE_2D,re,L.x,L.y,Z.mipmaps[0].width,Z.mipmaps[0].height,Ue,Z.mipmaps[0].data):J.texSubImage2D(J.TEXTURE_2D,re,L.x,L.y,Ue,qe,Z.image),re===0&&ie.generateMipmaps&&J.generateMipmap(J.TEXTURE_2D),Ie.unbindTexture()},this.copyTextureToTexture3D=function(L,Z,ie,re,ne=0){if(S.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let Xe=L.max.x-L.min.x+1,Ue=L.max.y-L.min.y+1,qe=L.max.z-L.min.z+1,pt=Ke.convert(re.format),Et=Ke.convert(re.type),gt;if(re.isData3DTexture)U.setTexture3D(re,0),gt=J.TEXTURE_3D;else if(re.isDataArrayTexture||re.isCompressedArrayTexture)U.setTexture2DArray(re,0),gt=J.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}J.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,re.flipY),J.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,re.premultiplyAlpha),J.pixelStorei(J.UNPACK_ALIGNMENT,re.unpackAlignment);let Mt=J.getParameter(J.UNPACK_ROW_LENGTH),Zt=J.getParameter(J.UNPACK_IMAGE_HEIGHT),F=J.getParameter(J.UNPACK_SKIP_PIXELS),X=J.getParameter(J.UNPACK_SKIP_ROWS),ae=J.getParameter(J.UNPACK_SKIP_IMAGES),pe=ie.isCompressedTexture?ie.mipmaps[ne]:ie.image;J.pixelStorei(J.UNPACK_ROW_LENGTH,pe.width),J.pixelStorei(J.UNPACK_IMAGE_HEIGHT,pe.height),J.pixelStorei(J.UNPACK_SKIP_PIXELS,L.min.x),J.pixelStorei(J.UNPACK_SKIP_ROWS,L.min.y),J.pixelStorei(J.UNPACK_SKIP_IMAGES,L.min.z),ie.isDataTexture||ie.isData3DTexture?J.texSubImage3D(gt,ne,Z.x,Z.y,Z.z,Xe,Ue,qe,pt,Et,pe.data):ie.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),J.compressedTexSubImage3D(gt,ne,Z.x,Z.y,Z.z,Xe,Ue,qe,pt,pe.data)):J.texSubImage3D(gt,ne,Z.x,Z.y,Z.z,Xe,Ue,qe,pt,Et,pe),J.pixelStorei(J.UNPACK_ROW_LENGTH,Mt),J.pixelStorei(J.UNPACK_IMAGE_HEIGHT,Zt),J.pixelStorei(J.UNPACK_SKIP_PIXELS,F),J.pixelStorei(J.UNPACK_SKIP_ROWS,X),J.pixelStorei(J.UNPACK_SKIP_IMAGES,ae),ne===0&&re.generateMipmaps&&J.generateMipmap(gt),Ie.unbindTexture()},this.initTexture=function(L){L.isCubeTexture?U.setTextureCube(L,0):L.isData3DTexture?U.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?U.setTexture2DArray(L,0):U.setTexture2D(L,0),Ie.unbindTexture()},this.resetState=function(){B=0,O=0,E=null,Ie.reset(),Ct.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Oi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===$u?"display-p3":"srgb",t.unpackColorSpace=Kt.workingColorSpace===Tc?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===cn?kr:kp}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===kr?cn:yn}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}},Nu=class extends Gr{};Nu.prototype.isWebGL1Renderer=!0;var Is=class extends un{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}},Ls=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=vu,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=mi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=mi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=mi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Un=new G,Wr=class i{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Un.fromBufferAttribute(this,t),Un.applyMatrix4(e),this.setXYZ(t,Un.x,Un.y,Un.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Un.fromBufferAttribute(this,t),Un.applyNormalMatrix(e),this.setXYZ(t,Un.x,Un.y,Un.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Un.fromBufferAttribute(this,t),Un.transformDirection(e),this.setXYZ(t,Un.x,Un.y,Un.z);return this}setX(e,t){return this.normalized&&(t=jt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=jt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=jt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=jt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=xi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=xi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=xi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=xi(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=jt(t,this.array),n=jt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=jt(t,this.array),n=jt(n,this.array),r=jt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=jt(t,this.array),n=jt(n,this.array),r=jt(r,this.array),s=jt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new vn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},No=class extends Xn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new at(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ms,vo=new G,gs=new G,vs=new G,ys=new wt,yo=new wt,Jp=new Nt,Oa=new G,_o=new G,Ua=new G,op=new wt,au=new wt,ap=new wt,ac=class extends un{constructor(e=new No){if(super(),this.isSprite=!0,this.type="Sprite",ms===void 0){ms=new wn;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Ls(t,5);ms.setIndex([0,1,2,0,2,3]),ms.setAttribute("position",new Wr(n,3,0,!1)),ms.setAttribute("uv",new Wr(n,2,3,!1))}this.geometry=ms,this.material=e,this.center=new wt(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),gs.setFromMatrixScale(this.matrixWorld),Jp.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),vs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&gs.multiplyScalar(-vs.z);let n=this.material.rotation,r,s;n!==0&&(s=Math.cos(n),r=Math.sin(n));let o=this.center;Fa(Oa.set(-.5,-.5,0),vs,o,gs,r,s),Fa(_o.set(.5,-.5,0),vs,o,gs,r,s),Fa(Ua.set(.5,.5,0),vs,o,gs,r,s),op.set(0,0),au.set(1,0),ap.set(1,1);let a=e.ray.intersectTriangle(Oa,_o,Ua,!1,vo);if(a===null&&(Fa(_o.set(-.5,.5,0),vs,o,gs,r,s),au.set(0,1),a=e.ray.intersectTriangle(Oa,Ua,_o,!1,vo),a===null))return;let l=e.ray.origin.distanceTo(vo);l<e.near||l>e.far||t.push({distance:l,point:vo.clone(),uv:Ur.getInterpolation(vo,Oa,_o,Ua,op,au,ap,new wt),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Fa(i,e,t,n,r,s){ys.subVectors(i,t).addScalar(.5).multiply(n),r!==void 0?(yo.x=s*ys.x-r*ys.y,yo.y=r*ys.x+s*ys.y):yo.copy(ys),i.copy(e),i.x+=yo.x,i.y+=yo.y,i.applyMatrix4(Jp)}var cp=new G,lp=new $t,up=new $t,wS=new G,hp=new Nt,Ba=new G,cu=new $n,fp=new Nt,lu=new Vr,cc=class extends ln{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Xf,this.bindMatrix=new Nt,this.bindMatrixInverse=new Nt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Wn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ba),this.boundingBox.expandByPoint(Ba)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new $n),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ba),this.boundingSphere.expandByPoint(Ba)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),cu.copy(this.boundingSphere),cu.applyMatrix4(r),e.ray.intersectsSphere(cu)!==!1&&(fp.copy(r).invert(),lu.copy(e.ray).applyMatrix4(fp),!(this.boundingBox!==null&&lu.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,lu)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new $t,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Xf?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===$v?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;lp.fromBufferAttribute(r.attributes.skinIndex,e),up.fromBufferAttribute(r.attributes.skinWeight,e),cp.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let s=0;s<4;s++){let o=up.getComponent(s);if(o!==0){let a=lp.getComponent(s);hp.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(wS.copy(cp).applyMatrix4(hp),o)}}return t.applyMatrix4(this.bindMatrixInverse)}boneTransform(e,t){return console.warn("THREE.SkinnedMesh: .boneTransform() was renamed to .applyBoneTransform() in r151."),this.applyBoneTransform(e,t)}},Oo=class extends un{constructor(){super(),this.isBone=!0,this.type="Bone"}},Ou=class extends Rn{constructor(e=null,t=1,n=1,r,s,o,a,l,h=gn,f=gn,d,m){super(null,o,a,l,h,f,r,s,d,m),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},dp=new Nt,AS=new Nt,lc=class i{constructor(e=[],t=[]){this.uuid=mi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,r=this.bones.length;n<r;n++)this.boneInverses.push(new Nt)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Nt;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let s=0,o=e.length;s<o;s++){let a=e[s]?e[s].matrixWorld:AS;dp.multiplyMatrices(a,t[s]),dp.toArray(n,s*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Ou(t,e,e,ii,Ni);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let r=this.bones[t];if(r.name===e)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let s=e.bones[n],o=t[s];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),o=new Oo),this.bones.push(o),this.boneInverses.push(new Nt().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,s=t.length;r<s;r++){let o=t[r];e.bones.push(o.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},Xr=class extends vn{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},_s=new Nt,pp=new Nt,ka=[],mp=new Wn,ES=new Nt,xo=new ln,bo=new $n,Ds=class extends ln{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Xr(new Float32Array(n*16),16),this.instanceColor=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,ES)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Wn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,_s),mp.copy(e.boundingBox).applyMatrix4(_s),this.boundingBox.union(mp)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new $n),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,_s),bo.copy(e.boundingSphere).applyMatrix4(_s),this.boundingSphere.union(bo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}raycast(e,t){let n=this.matrixWorld,r=this.count;if(xo.geometry=this.geometry,xo.material=this.material,xo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),bo.copy(this.boundingSphere),bo.applyMatrix4(n),e.ray.intersectsSphere(bo)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,_s),pp.multiplyMatrices(n,_s),xo.matrixWorld=pp,xo.raycast(e,ka);for(let o=0,a=ka.length;o<a;o++){let l=ka[o];l.instanceId=s,l.object=this,t.push(l)}ka.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Xr(new Float32Array(this.instanceMatrix.count*3),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var Ns=class extends Xn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new at(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},gp=new G,vp=new G,yp=new Nt,uu=new Vr,za=new $n,Os=class extends un{constructor(e=new wn,t=new Ns){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let r=1,s=t.count;r<s;r++)gp.fromBufferAttribute(t,r-1),vp.fromBufferAttribute(t,r),n[r]=n[r-1],n[r]+=gp.distanceTo(vp);e.setAttribute("lineDistance",new rn(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),za.copy(n.boundingSphere),za.applyMatrix4(r),za.radius+=s,e.ray.intersectsSphere(za)===!1)return;yp.copy(r).invert(),uu.copy(e.ray).applyMatrix4(yp);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,h=new G,f=new G,d=new G,m=new G,v=this.isLineSegments?2:1,M=n.index,y=n.attributes.position;if(M!==null){let g=Math.max(0,o.start),A=Math.min(M.count,o.start+o.count);for(let S=g,C=A-1;S<C;S+=v){let B=M.getX(S),O=M.getX(S+1);if(h.fromBufferAttribute(y,B),f.fromBufferAttribute(y,O),uu.distanceSqToSegment(h,f,m,d)>l)continue;m.applyMatrix4(this.matrixWorld);let k=e.ray.origin.distanceTo(m);k<e.near||k>e.far||t.push({distance:k,point:d.clone().applyMatrix4(this.matrixWorld),index:S,face:null,faceIndex:null,object:this})}}else{let g=Math.max(0,o.start),A=Math.min(y.count,o.start+o.count);for(let S=g,C=A-1;S<C;S+=v){if(h.fromBufferAttribute(y,S),f.fromBufferAttribute(y,S+1),uu.distanceSqToSegment(h,f,m,d)>l)continue;m.applyMatrix4(this.matrixWorld);let O=e.ray.origin.distanceTo(m);O<e.near||O>e.far||t.push({distance:O,point:d.clone().applyMatrix4(this.matrixWorld),index:S,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}},_p=new G,xp=new G,Uo=class extends Os{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let r=0,s=t.count;r<s;r+=2)_p.fromBufferAttribute(t,r),xp.fromBufferAttribute(t,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+_p.distanceTo(xp);e.setAttribute("lineDistance",new rn(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},uc=class extends Os{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Fo=class extends Xn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new at(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},bp=new Nt,Uu=new Vr,Ha=new $n,Va=new G,hc=class extends un{constructor(e=new wn,t=new Fo){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ha.copy(n.boundingSphere),Ha.applyMatrix4(r),Ha.radius+=s,e.ray.intersectsSphere(Ha)===!1)return;bp.copy(r).invert(),Uu.copy(e.ray).applyMatrix4(bp);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,h=n.index,d=n.attributes.position;if(h!==null){let m=Math.max(0,o.start),v=Math.min(h.count,o.start+o.count);for(let M=m,x=v;M<x;M++){let y=h.getX(M);Va.fromBufferAttribute(d,y),Mp(Va,y,l,r,e,t,this)}}else{let m=Math.max(0,o.start),v=Math.min(d.count,o.start+o.count);for(let M=m,x=v;M<x;M++)Va.fromBufferAttribute(d,M),Mp(Va,M,l,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Mp(i,e,t,n,r,s,o){let a=Uu.distanceSqToPoint(i);if(a<t){let l=new G;Uu.closestPointToPoint(i,l),l.applyMatrix4(n);let h=r.ray.origin.distanceTo(l);if(h<r.near||h>r.far)return;s.push({distance:h,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,object:o})}}var fc=class extends Rn{constructor(e,t,n,r,s,o,a,l,h){super(e,t,n,r,s,o,a,l,h),this.isCanvasTexture=!0,this.needsUpdate=!0}};var dc=class i extends wn{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let s=[],o=[],a=[],l=[],h=new G,f=new wt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,m=3;d<=t;d++,m+=3){let v=n+d/t*r;h.x=e*Math.cos(v),h.y=e*Math.sin(v),o.push(h.x,h.y,h.z),a.push(0,0,1),f.x=(o[m]/e+1)/2,f.y=(o[m+1]/e+1)/2,l.push(f.x,f.y)}for(let d=1;d<=t;d++)s.push(d,d+1,0);this.setIndex(s),this.setAttribute("position",new rn(o,3)),this.setAttribute("normal",new rn(a,3)),this.setAttribute("uv",new rn(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},pc=class i extends wn{constructor(e=1,t=1,n=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let h=this;r=Math.floor(r),s=Math.floor(s);let f=[],d=[],m=[],v=[],M=0,x=[],y=n/2,g=0;A(),o===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(f),this.setAttribute("position",new rn(d,3)),this.setAttribute("normal",new rn(m,3)),this.setAttribute("uv",new rn(v,2));function A(){let C=new G,B=new G,O=0,E=(t-e)/n;for(let k=0;k<=s;k++){let R=[],I=k/s,W=I*(t-e)+e;for(let q=0;q<=r;q++){let me=q/r,H=me*l+a,$=Math.sin(H),ce=Math.cos(H);B.x=W*$,B.y=-I*n+y,B.z=W*ce,d.push(B.x,B.y,B.z),C.set($,E,ce).normalize(),m.push(C.x,C.y,C.z),v.push(me,1-I),R.push(M++)}x.push(R)}for(let k=0;k<r;k++)for(let R=0;R<s;R++){let I=x[R][k],W=x[R+1][k],q=x[R+1][k+1],me=x[R][k+1];f.push(I,W,me),f.push(W,q,me),O+=6}h.addGroup(g,O,0),g+=O}function S(C){let B=M,O=new wt,E=new G,k=0,R=C===!0?e:t,I=C===!0?1:-1;for(let q=1;q<=r;q++)d.push(0,y*I,0),m.push(0,I,0),v.push(.5,.5),M++;let W=M;for(let q=0;q<=r;q++){let H=q/r*l+a,$=Math.cos(H),ce=Math.sin(H);E.x=R*ce,E.y=y*I,E.z=R*$,d.push(E.x,E.y,E.z),m.push(0,I,0),O.x=$*.5+.5,O.y=ce*.5*I+.5,v.push(O.x,O.y),M++}for(let q=0;q<r;q++){let me=B+q,H=W+q;C===!0?f.push(H,H+1,me):f.push(H+1,H,me),k+=3}h.addGroup(g,k,C===!0?1:2),g+=k}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var mc=class i extends wn{constructor(e=.5,t=1,n=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:s,thetaLength:o},n=Math.max(3,n),r=Math.max(1,r);let a=[],l=[],h=[],f=[],d=e,m=(t-e)/r,v=new G,M=new wt;for(let x=0;x<=r;x++){for(let y=0;y<=n;y++){let g=s+y/n*o;v.x=d*Math.cos(g),v.y=d*Math.sin(g),l.push(v.x,v.y,v.z),h.push(0,0,1),M.x=(v.x/t+1)/2,M.y=(v.y/t+1)/2,f.push(M.x,M.y)}d+=m}for(let x=0;x<r;x++){let y=x*(n+1);for(let g=0;g<n;g++){let A=g+y,S=A,C=A+n+1,B=A+n+2,O=A+1;a.push(S,C,O),a.push(C,B,O)}}this.setIndex(a),this.setAttribute("position",new rn(l,3)),this.setAttribute("normal",new rn(h,3)),this.setAttribute("uv",new rn(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var gc=class i extends wn{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),h=0,f=[],d=new G,m=new G,v=[],M=[],x=[],y=[];for(let g=0;g<=n;g++){let A=[],S=g/n,C=0;g===0&&o===0?C=.5/t:g===n&&l===Math.PI&&(C=-.5/t);for(let B=0;B<=t;B++){let O=B/t;d.x=-e*Math.cos(r+O*s)*Math.sin(o+S*a),d.y=e*Math.cos(o+S*a),d.z=e*Math.sin(r+O*s)*Math.sin(o+S*a),M.push(d.x,d.y,d.z),m.copy(d).normalize(),x.push(m.x,m.y,m.z),y.push(O+C,1-S),A.push(h++)}f.push(A)}for(let g=0;g<n;g++)for(let A=0;A<t;A++){let S=f[g][A+1],C=f[g][A],B=f[g+1][A],O=f[g+1][A+1];(g!==0||o>0)&&v.push(S,C,O),(g!==n-1||l<Math.PI)&&v.push(C,B,O)}this.setIndex(v),this.setAttribute("position",new rn(M,3)),this.setAttribute("normal",new rn(x,3)),this.setAttribute("uv",new rn(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Si=class extends Xn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new at(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new at(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=zp,this.normalScale=new wt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},oi=class extends Si{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new wt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Dn(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new at(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new at(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new at(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function Ga(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function TS(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function RS(i){function e(r,s){return i[r]-i[s]}let t=i.length,n=new Array(t);for(let r=0;r!==t;++r)n[r]=r;return n.sort(e),n}function Sp(i,e,t){let n=i.length,r=new i.constructor(n);for(let s=0,o=0;o!==n;++s){let a=t[s]*e;for(let l=0;l!==e;++l)r[o++]=i[a+l]}return r}function $p(i,e,t,n){let r=1,s=i[0];for(;s!==void 0&&s[n]===void 0;)s=i[r++];if(s===void 0)return;let o=s[n];if(o!==void 0)if(Array.isArray(o))do o=s[n],o!==void 0&&(e.push(s.time),t.push.apply(t,o)),s=i[r++];while(s!==void 0);else if(o.toArray!==void 0)do o=s[n],o!==void 0&&(e.push(s.time),o.toArray(t,t.length)),s=i[r++];while(s!==void 0);else do o=s[n],o!==void 0&&(e.push(s.time),t.push(o)),s=i[r++];while(s!==void 0)}var ur=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];n:{e:{let o;t:{i:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=r,r=t[++n],e<r)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(n=2,s=a);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(r=s,s=t[--n-1],e>=s)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=n[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Fu=class extends ur{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:vd,endingEnd:vd}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],l=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case yd:s=e,a=2*t-n;break;case _d:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case yd:o=e,l=2*n-t;break;case _d:o=1,l=n+r[1]-r[0];break;default:o=e-1,l=t}let h=(n-t)*.5,f=this.valueSize;this._weightPrev=h/(t-a),this._weightNext=h/(l-n),this._offsetPrev=s*f,this._offsetNext=o*f}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,h=l-a,f=this._offsetPrev,d=this._offsetNext,m=this._weightPrev,v=this._weightNext,M=(n-t)/(r-t),x=M*M,y=x*M,g=-m*y+2*m*x-m*M,A=(1+m)*y+(-1.5-2*m)*x+(-.5+m)*M+1,S=(-1-v)*y+(1.5+v)*x+.5*M,C=v*y-v*x;for(let B=0;B!==a;++B)s[B]=g*o[f+B]+A*o[h+B]+S*o[l+B]+C*o[d+B];return s}},Bu=class extends ur{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,h=l-a,f=(n-t)/(r-t),d=1-f;for(let m=0;m!==a;++m)s[m]=o[h+m]*d+o[l+m]*f;return s}},ku=class extends ur{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},ai=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ga(t,this.TimeBufferType),this.values=Ga(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ga(e.times,Array),values:Ga(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ku(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Bu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Fu(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Rs:t=this.InterpolantFactoryMethodDiscrete;break;case Hr:t=this.InterpolantFactoryMethodLinear;break;case Bl:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Rs;case this.InterpolantFactoryMethodLinear:return Hr;case this.InterpolantFactoryMethodSmooth:return Bl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,s=0,o=r-1;for(;s!==r&&n[s]<e;)++s;for(;o!==-1&&n[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(r!==void 0&&TS(r))for(let a=0,l=r.length;a!==l;++a){let h=r[a];if(isNaN(h)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,h),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Bl,s=e.length-1,o=1;for(let a=1;a<s;++a){let l=!1,h=e[a],f=e[a+1];if(h!==f&&(a!==1||h!==e[0]))if(r)l=!0;else{let d=a*n,m=d-n,v=d+n;for(let M=0;M!==n;++M){let x=t[d+M];if(x!==t[m+M]||x!==t[v+M]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let d=a*n,m=o*n;for(let v=0;v!==n;++v)t[m+v]=t[d+v]}++o}}if(s>0){e[o]=e[s];for(let a=s*n,l=o*n,h=0;h!==n;++h)t[l+h]=t[a+h];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};ai.prototype.TimeBufferType=Float32Array;ai.prototype.ValueBufferType=Float32Array;ai.prototype.DefaultInterpolation=Hr;var hr=class extends ai{};hr.prototype.ValueTypeName="bool";hr.prototype.ValueBufferType=Array;hr.prototype.DefaultInterpolation=Rs;hr.prototype.InterpolantFactoryMethodLinear=void 0;hr.prototype.InterpolantFactoryMethodSmooth=void 0;var vc=class extends ai{};vc.prototype.ValueTypeName="color";var ki=class extends ai{};ki.prototype.ValueTypeName="number";var zu=class extends ur{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(r-t),h=e*a;for(let f=h+a;h!==f;h+=4)gi.slerpFlat(s,0,o,h-a,o,h,l);return s}},wi=class extends ai{InterpolantFactoryMethodLinear(e){return new zu(this.times,this.values,this.getValueSize(),e)}};wi.prototype.ValueTypeName="quaternion";wi.prototype.DefaultInterpolation=Hr;wi.prototype.InterpolantFactoryMethodSmooth=void 0;var fr=class extends ai{};fr.prototype.ValueTypeName="string";fr.prototype.ValueBufferType=Array;fr.prototype.DefaultInterpolation=Rs;fr.prototype.InterpolantFactoryMethodLinear=void 0;fr.prototype.InterpolantFactoryMethodSmooth=void 0;var zi=class extends ai{};zi.prototype.ValueTypeName="vector";var yc=class{constructor(e,t=-1,n,r=ay){this.name=e,this.tracks=n,this.duration=t,this.blendMode=r,this.uuid=mi(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,r=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(PS(n[o]).scale(r));let s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s}static toJSON(e){let t=[],n=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let s=0,o=n.length;s!==o;++s)t.push(ai.toJSON(n[s]));return r}static CreateFromMorphTargetSequence(e,t,n,r){let s=t.length,o=[];for(let a=0;a<s;a++){let l=[],h=[];l.push((a+s-1)%s,a,(a+1)%s),h.push(0,1,0);let f=RS(l);l=Sp(l,1,f),h=Sp(h,1,f),!r&&l[0]===0&&(l.push(s),h.push(h[0])),o.push(new ki(".morphTargetInfluences["+t[a].name+"]",l,h).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let r=e;n=r.geometry&&r.geometry.animations||r.animations}for(let r=0;r<n.length;r++)if(n[r].name===t)return n[r];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let r={},s=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let h=e[a],f=h.name.match(s);if(f&&f.length>1){let d=f[1],m=r[d];m||(r[d]=m=[]),m.push(h)}}let o=[];for(let a in r)o.push(this.CreateFromMorphTargetSequence(a,r[a],t,n));return o}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(d,m,v,M,x){if(v.length!==0){let y=[],g=[];$p(v,y,g,M),y.length!==0&&x.push(new d(m,y,g))}},r=[],s=e.name||"default",o=e.fps||30,a=e.blendMode,l=e.length||-1,h=e.hierarchy||[];for(let d=0;d<h.length;d++){let m=h[d].keys;if(!(!m||m.length===0))if(m[0].morphTargets){let v={},M;for(M=0;M<m.length;M++)if(m[M].morphTargets)for(let x=0;x<m[M].morphTargets.length;x++)v[m[M].morphTargets[x]]=-1;for(let x in v){let y=[],g=[];for(let A=0;A!==m[M].morphTargets.length;++A){let S=m[M];y.push(S.time),g.push(S.morphTarget===x?1:0)}r.push(new ki(".morphTargetInfluence["+x+"]",y,g))}l=v.length*o}else{let v=".bones["+t[d].name+"]";n(zi,v+".position",m,"pos",r),n(wi,v+".quaternion",m,"rot",r),n(zi,v+".scale",m,"scl",r)}}return r.length===0?null:new this(s,l,r,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,r=e.length;n!==r;++n){let s=this.tracks[n];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function CS(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ki;case"vector":case"vector2":case"vector3":case"vector4":return zi;case"color":return vc;case"quaternion":return wi;case"bool":case"boolean":return hr;case"string":return fr}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function PS(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=CS(i.type);if(i.times===void 0){let t=[],n=[];$p(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}var rr={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Hu=class{constructor(e,t,n){let r=this,s=!1,o=0,a=0,l,h=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(f){a++,s===!1&&r.onStart!==void 0&&r.onStart(f,o,a),s=!0},this.itemEnd=function(f){o++,r.onProgress!==void 0&&r.onProgress(f,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(f){r.onError!==void 0&&r.onError(f)},this.resolveURL=function(f){return l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,d){return h.push(f,d),this},this.removeHandler=function(f){let d=h.indexOf(f);return d!==-1&&h.splice(d,2),this},this.getHandler=function(f){for(let d=0,m=h.length;d<m;d+=2){let v=h[d],M=h[d+1];if(v.global&&(v.lastIndex=0),v.test(f))return M}return null}}},IS=new Hu,Hi=class{constructor(e){this.manager=e!==void 0?e:IS,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Hi.DEFAULT_MATERIAL_NAME="__DEFAULT";var Li={},Vu=class extends Error{constructor(e,t){super(e),this.response=t}},Bo=class extends Hi{constructor(e){super(e)}load(e,t,n,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=rr.get(e);if(s!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0),s;if(Li[e]!==void 0){Li[e].push({onLoad:t,onProgress:n,onError:r});return}Li[e]=[],Li[e].push({onLoad:t,onProgress:n,onError:r});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,l=this.responseType;fetch(o).then(h=>{if(h.status===200||h.status===0){if(h.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||h.body===void 0||h.body.getReader===void 0)return h;let f=Li[e],d=h.body.getReader(),m=h.headers.get("Content-Length")||h.headers.get("X-File-Size"),v=m?parseInt(m):0,M=v!==0,x=0,y=new ReadableStream({start(g){A();function A(){d.read().then(({done:S,value:C})=>{if(S)g.close();else{x+=C.byteLength;let B=new ProgressEvent("progress",{lengthComputable:M,loaded:x,total:v});for(let O=0,E=f.length;O<E;O++){let k=f[O];k.onProgress&&k.onProgress(B)}g.enqueue(C),A()}})}}});return new Response(y)}else throw new Vu(`fetch for "${h.url}" responded with ${h.status}: ${h.statusText}`,h)}).then(h=>{switch(l){case"arraybuffer":return h.arrayBuffer();case"blob":return h.blob();case"document":return h.text().then(f=>new DOMParser().parseFromString(f,a));case"json":return h.json();default:if(a===void 0)return h.text();{let d=/charset="?([^;"\s]*)"?/i.exec(a),m=d&&d[1]?d[1].toLowerCase():void 0,v=new TextDecoder(m);return h.arrayBuffer().then(M=>v.decode(M))}}}).then(h=>{rr.add(e,h);let f=Li[e];delete Li[e];for(let d=0,m=f.length;d<m;d++){let v=f[d];v.onLoad&&v.onLoad(h)}}).catch(h=>{let f=Li[e];if(f===void 0)throw this.manager.itemError(e),h;delete Li[e];for(let d=0,m=f.length;d<m;d++){let v=f[d];v.onError&&v.onError(h)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var Gu=class extends Hi{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=rr.get(e);if(o!==void 0)return s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0),o;let a=Po("img");function l(){f(),rr.add(e,this),t&&t(this),s.manager.itemEnd(e)}function h(d){f(),r&&r(d),s.manager.itemError(e),s.manager.itemEnd(e)}function f(){a.removeEventListener("load",l,!1),a.removeEventListener("error",h,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",h,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),s.manager.itemStart(e),a.src=e,a}};var _c=class extends Hi{constructor(e){super(e)}load(e,t,n,r){let s=new Rn,o=new Gu(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){s.image=a,s.needsUpdate=!0,t!==void 0&&t(s)},n,r),s}},Us=class extends un{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new at(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}};var hu=new Nt,wp=new G,Ap=new G,ko=class{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new wt(512,512),this.map=null,this.mapPass=null,this.matrix=new Nt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Lo,this._frameExtents=new wt(1,1),this._viewportCount=1,this._viewports=[new $t(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;wp.setFromMatrixPosition(e.matrixWorld),t.position.copy(wp),Ap.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ap),t.updateMatrixWorld(),hu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(hu),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(hu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Wu=class extends ko{constructor(){super(new Tn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=Cs*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height,s=e.distance||t.far;(n!==t.fov||r!==t.aspect||s!==t.far)&&(t.fov=n,t.aspect=r,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},xc=class extends Us{constructor(e,t,n=0,r=Math.PI/3,s=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(un.DEFAULT_UP),this.updateMatrix(),this.target=new un,this.distance=n,this.angle=r,this.penumbra=s,this.decay=o,this.map=null,this.shadow=new Wu}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Ep=new Nt,Mo=new G,fu=new G,Xu=class extends ko{constructor(){super(new Tn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new wt(4,2),this._viewportCount=6,this._viewports=[new $t(2,1,1,1),new $t(0,1,1,1),new $t(3,1,1,1),new $t(1,1,1,1),new $t(3,0,1,1),new $t(1,0,1,1)],this._cubeDirections=[new G(1,0,0),new G(-1,0,0),new G(0,0,1),new G(0,0,-1),new G(0,1,0),new G(0,-1,0)],this._cubeUps=[new G(0,1,0),new G(0,1,0),new G(0,1,0),new G(0,1,0),new G(0,0,1),new G(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,r=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),Mo.setFromMatrixPosition(e.matrixWorld),n.position.copy(Mo),fu.copy(n.position),fu.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(fu),n.updateMatrixWorld(),r.makeTranslation(-Mo.x,-Mo.y,-Mo.z),Ep.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ep)}},bc=class extends Us{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new Xu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},qu=class extends ko{constructor(){super(new Mi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},dr=class extends Us{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(un.DEFAULT_UP),this.updateMatrix(),this.target=new un,this.shadow=new qu}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Fs=class extends Us{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}};var pr=class{static decodeText(e){if(typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,r=e.length;n<r;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Mc=class extends Hi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=rr.get(e);if(o!==void 0){if(s.manager.itemStart(e),o.then){o.then(h=>{t&&t(h),s.manager.itemEnd(e)}).catch(h=>{r&&r(h)});return}return setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;let l=fetch(e,a).then(function(h){return h.blob()}).then(function(h){return createImageBitmap(h,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(h){return rr.add(e,h),t&&t(h),s.manager.itemEnd(e),h}).catch(function(h){r&&r(h),rr.remove(e),s.manager.itemError(e),s.manager.itemEnd(e)});rr.add(e,l),s.manager.itemStart(e)}};var th="\\[\\]\\.:\\/",LS=new RegExp("["+th+"]","g"),nh="[^"+th+"]",DS="[^"+th.replace("\\.","")+"]",NS=/((?:WC+[\/:])*)/.source.replace("WC",nh),OS=/(WCOD+)?/.source.replace("WCOD",DS),US=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",nh),FS=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",nh),BS=new RegExp("^"+NS+OS+US+FS+"$"),kS=["material","materials","bones","map"],Ku=class{constructor(e,t,n){let r=n||nn.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},nn=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(LS,"")}static parseTrackName(e){let t=BS.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);kS.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let h=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let f=0;f<e.length;f++)if(e[f].name===h){h=f;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(h!==void 0){if(e[h]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[h]}}let o=e[r];if(o===void 0){let h=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+h+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};nn.Composite=Ku;nn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};nn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};nn.prototype.GetterByBindingType=[nn.prototype._getValue_direct,nn.prototype._getValue_array,nn.prototype._getValue_arrayElement,nn.prototype._getValue_toArray];nn.prototype.SetterByBindingTypeAndVersioning=[[nn.prototype._setValue_direct,nn.prototype._setValue_direct_setNeedsUpdate,nn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[nn.prototype._setValue_array,nn.prototype._setValue_array_setNeedsUpdate,nn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[nn.prototype._setValue_arrayElement,nn.prototype._setValue_arrayElement_setNeedsUpdate,nn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[nn.prototype._setValue_fromArray,nn.prototype._setValue_fromArray_setNeedsUpdate,nn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Zw=new Float32Array(1);var Sc=class{constructor(e,t,n=0,r=1/0){this.ray=new Vr(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new Io,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}intersectObject(e,t=!0,n=[]){return Yu(e,this,n,t),n.sort(Tp),n}intersectObjects(e,t=!0,n=[]){for(let r=0,s=e.length;r<s;r++)Yu(e[r],this,n,t);return n.sort(Tp),n}};function Tp(i,e){return i.distance-e.distance}function Yu(i,e,t,n){if(i.layers.test(e.layers)&&i.raycast(e,t),n===!0){let r=i.children;for(let s=0,o=r.length;s<o;s++)Yu(r[s],e,t,!0)}}var wc=class extends Uo{constructor(e=10,t=10,n=4473924,r=8947848){n=new at(n),r=new at(r);let s=t/2,o=e/t,a=e/2,l=[],h=[];for(let m=0,v=0,M=-a;m<=t;m++,M+=o){l.push(-a,0,M,a,0,M),l.push(M,0,-a,M,0,a);let x=m===s?n:r;x.toArray(h,v),v+=3,x.toArray(h,v),v+=3,x.toArray(h,v),v+=3,x.toArray(h,v),v+=3}let f=new wn;f.setAttribute("position",new rn(l,3)),f.setAttribute("color",new rn(h,3));let d=new Ns({vertexColors:!0,toneMapped:!1});super(f,d),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="160");xe();be();var Kc=Of(ig(),1);xe();be();xe();be();xe();be();var ow=["sit","sleep","read","water","call","wash","eat"],Kn=16,Ws=28,rg=i=>Array.isArray(i)&&i.length===2&&i.every(Number.isInteger),Hc=i=>typeof i=="string"&&i.trim().length>0;function Vc(i){let e=new Set,t=[];for(let n of[...i].sort((r,s)=>+!!s.position-+!!r.position)){let{id:r,name:s,price:o,size:a,position:l,model:h,color:f,interactions:d}=n,m=S=>{throw Error(String(r)+": invalid "+S)};(!Hc(r)||!/^[a-z][a-z0-9_-]*$/.test(r)||e.has(r))&&m("or duplicate id"),e.add(r),(!Hc(s)||!Number.isFinite(o)||o<0)&&m("name/price"),(!rg(a)||a.some(S=>S<1||S>Kn-2))&&m("size"),l!==void 0&&!rg(l)&&m("position"),f!==void 0&&!/^#[0-9a-f]{6}$/i.test(f)&&m("color"),h!==void 0&&(!Hc(h)||!/^(?:[a-z][a-z0-9_-]*|(?:models\/)?[\w-]+\.glb)$/.test(h))&&m("model"),Array.isArray(d)||m("interactions");for(let S of d){(!Hc(S.action)||!Number.isFinite(S.duration)||S.duration<=0)&&m("action/duration");for(let[C,B]of Object.entries(S)){if(C==="animation"){ow.includes(B)||m("animation");continue}C==="action"||C==="duration"||(![...Hn,"happiness"].includes(C)||!Number.isFinite(B))&&m(C)}}let[v,M]=a,x=([S,C])=>S>=0&&C>=0&&S+v<=Kn&&C+M<=Kn&&(S>0||C>0)&&!t.some(B=>S<B.x+B.w&&S+v>B.x&&C<B.z+B.d&&C+M>B.z),y=[];for(let S=1;S<Kn-M;S++)for(let C=1;C<Kn-v;C++)y.push([C,S]);let[g,A]=l??y.find(x)??m("placement");x([g,A])||m("position or overlap"),t.push({data:n,x:g,z:A,w:v,d:M})}return t}xe();be();var sg=(i,e)=>i.x<e.x+e.w&&i.x+i.w>e.x&&i.z<e.z+e.d&&i.z+i.d>e.z;function Xs(i,e,t={}){let{x:n,z:r,w:s,d:o}=i,a=t.lotW??Kn,l=t.lotD??Kn;if(!Number.isInteger(n+r+s+o)||s<1||o<1||n<0||r<0||n+s>a||r+o>l||n===0&&r===0)return!1;if(t.walls){for(let h=n;h<n+s;h++)for(let f=r;f<r+o;f++)if(t.walls.has(h+","+f))return!1}for(let h of t.blocked??[])if(sg(i,h))return!1;for(let h of e)if(!(t.ignore&&h===t.ignore)&&sg(i,h))return!1;return!0}function og(i){let{x:e,z:t,w:n,d:r}=i,s=e+n/2,o=t+r/2,a=r,l=n;return{x:Math.round(s-a/2),z:Math.round(o-l/2),w:a,d:l}}function Gc(i,e){let[t,n]=e,r=t-Math.floor(i.w/2),s=n-Math.floor(i.d/2);return{x:r,z:s,w:i.w,d:i.d}}xe();be();var Wc={kisa:"K\u0131sa",topuz:"Topuz",uzun:"Uzun"},Ks=[{id:"kahve",label:"Koyu kahve",color:4796724},{id:"siyah",label:"Siyah",color:1972763},{id:"sari",label:"Sar\u0131",color:14131515},{id:"kizil",label:"K\u0131z\u0131l",color:10831407},{id:"gri",label:"Gri",color:12170414}],Ys=[{id:"acik",label:"A\xE7\u0131k",color:16767416},{id:"bugday",label:"Bu\u011Fday",color:16757889},{id:"esmer",label:"Esmer",color:14061404},{id:"koyu",label:"Koyu",color:9067068}],qs=[{id:"turuncu",label:"Turuncu ti\u015F\xF6rt",top:16755745,sleeve:16754210,legs:3162979},{id:"yesil",label:"Ye\u015Fil kazak",top:4165483,sleeve:4165483,legs:3096134},{id:"kirmizi",label:"K\u0131rm\u0131z\u0131 g\xF6mlek",top:13191226,sleeve:13191226,legs:2829634},{id:"mor",label:"Mor sweatshirt",top:8019624,sleeve:8019624,legs:3881807}],vr={hair:"topuz",hairColor:"kahve",skin:"bugday",outfit:"turuncu"},aw=i=>typeof i=="string"&&Object.hasOwn(Wc,i),fh=(i,e)=>i.some(t=>t.id===e);function Xc(i){let e=typeof i=="object"&&i!==null?i:{};return{hair:aw(e.hair)?e.hair:vr.hair,hairColor:fh(Ks,e.hairColor)?e.hairColor:vr.hairColor,skin:fh(Ys,e.skin)?e.skin:vr.skin,outfit:fh(qs,e.outfit)?e.outfit:vr.outfit}}var dh=(i,e)=>(i.find(t=>t.id===e)??i[0]).color,ag=i=>qs.find(e=>e.id===i)??qs[0];var qc=6,cw=20;function ph(i,e=Date.now()){return typeof i!="number"||!Number.isFinite(i)||i<=0?0:Math.min(lo,Math.max(0,(e-i)/1e3))}var lw=i=>Array.isArray(i)&&i.length===2&&i.every(e=>Number.isInteger(e)&&e>=0&&e<Ws);function uw(i){let e=typeof i=="object"&&i!==null?i:{},t=uo();for(let n of Hn){let r=e[n];typeof r=="number"&&Number.isFinite(r)&&(t[n]=Math.min(100,Math.max(0,r)))}return t}function mh(i,e){let t=typeof i=="string"?i.replace(/\s+/g," ").trim():"";return t?[...t].slice(0,cw).join(""):e}function cg(i,e){let t=typeof i=="object"&&i!==null?i:{};return{id:typeof t.id=="number"&&Number.isInteger(t.id)?t.id:void 0,name:mh(t.name,"Sakin "+(e+1)),look:Xc(t.look),needs:uw(t.needs),cell:lw(t.cell)?t.cell:[0,0],createdAt:typeof t.createdAt=="number"&&Number.isFinite(t.createdAt)?t.createdAt:Date.now()}}var Qn=([i,e])=>i+","+e;function gh(i,e=[],t=Kn,n=Kn){let r=new Set(e.map(Qn)),s=t/2-.5,o,a=1/0;for(let l=0;l<n;l++)for(let h=0;h<t;h++){if(!i(h,l)||r.has(h+","+l))continue;let f=Math.hypot(h-s,l-s);f<a&&(a=f,o=[h,l])}return o}function Wo(i,e,t,n){return i===0||e===0||i===t-1||e===n-1}function lg(i,e){let t=[];for(let n=0;n<i;n++)t.push(Qn([n,0]),Qn([n,e-1]));for(let n=1;n<e-1;n++)t.push(Qn([0,n]),Qn([i-1,n]));return t}function vh(i,e){return{walls:new Set(lg(i,e)),openings:[]}}function ug(i,e,t){let n=new Set;if(Array.isArray(i))for(let r of i){if(typeof r!="string")continue;let[s,o]=r.split(",").map(Number);Number.isInteger(s)&&Number.isInteger(o)&&s>=0&&o>=0&&s<e&&o<t&&n.add(Qn([s,o]))}return n.size?n:vh(e,t).walls}function hg(i,e,t){if(!Array.isArray(i))return[];let n=[];for(let r of i){let s=r,o=s.kind;if(o!=="window"&&o!=="door")continue;let a=s.x,l=s.z;typeof a!="number"||typeof l!="number"||!Number.isInteger(a)||!Number.isInteger(l)||a<0||l<0||a>=e||l>=t||Wo(a,l,e,t)&&n.push({x:a,z:l,kind:o})}return n}function yh(i,e,t){return i.find(n=>n.x===e&&n.z===t)}function fg(i,e,t,n){let[r,s]=e;if(r<0||s<0||r>=t||s>=n)return!1;let o=Qn(e);return i.walls.has(o)?Wo(r,s,t,n)?!1:(i.walls.delete(o),i.openings=i.openings.filter(a=>a.x!==r||a.z!==s),!0):(i.walls.add(o),!0)}function _h(i,e,t,n,r){let[s,o]=e;if(!Wo(s,o,n,r))return!1;let a=Qn(e);return i.walls.has(a)||i.walls.add(a),i.openings=i.openings.filter(l=>l.x!==s||l.z!==o),t==="door"&&i.walls.delete(a),i.openings.push({x:s,z:o,kind:t}),!0}function dg(i,e,t,n){return yh(e,t,n)?.kind==="door"?!1:i.has(Qn([t,n]))}function pg(i,e,t,n,r){if(n<=e&&r<=t)return!1;let s=new Set;for(let o of lg(n,r))i.walls.has(o)||s.add(o);for(let o of s)i.walls.add(o);return!0}var mg=(i,e,t,n=new Set,r=[])=>{let s=new Kc.default.Grid(i,e);for(let{x:o,z:a,w:l,d:h}of t)for(let f=o;f<o+l;f++)for(let d=a;d<a+h;d++)s.setWalkableAt(f,d,!1);for(let o=0;o<e;o++)for(let a=0;a<i;a++)dg(n,r,a,o)&&s.setWalkableAt(a,o,!1);return s},hw=new Kc.default.AStarFinder({diagonalMovement:Kc.default.DiagonalMovement.OnlyWhenNoObstacles,heuristic:(i,e)=>Math.max(i,e)+(Math.SQRT2-1)*Math.min(i,e)});function xh(i,e,t){return i.isWalkableAt(...t)?hw.findPath(...e,...t,i.clone()):[]}function gg(i,e,t,n){let r=[];for(let s of t){let{w:o,d:a}=s,l=[];for(let h=1;h<i-o;h++)for(let f=1;f<e-a;f++)h===s.x&&f===s.z||n.some(([d,m])=>d>=h-1&&d<=h+o&&m>=f-1&&m<=f+a)||r.some(d=>h<=d.x+d.w&&h+o>=d.x&&f<=d.z+d.d&&f+a>=d.z)||l.push({x:h,z:f,w:o,d:a});if(!l.length)return;r.push(l[Math.floor(Math.random()*l.length)])}return r}xe();be();xe();be();var fw=new Fi,dw=new gc(1,20,14),bh=new Map;function Yc(i,e,t,n,r,s,o,a,l){bh.has(t)||bh.set(t,new Si({color:t}));let h=new ln(e,bh.get(t));return h.scale.set(o,a,l),h.position.set(n,r,s),h.castShadow=h.receiveShadow=!0,i.add(h),h}var Ze=(i,...e)=>Yc(i,fw,...e),fn=(i,...e)=>Yc(i,dw,...e);function Yt(i,e=0,t=0,n=0){let r=new si;return r.position.set(e,t,n),i.add(r),r}var js=11036227,Nn=16773074,Zs=4796724;xe();be();var pw=[1,2,3],mw=60,vg=6,gw=20,vw=["Pazartesi","Sal\u0131","\xC7ar\u015Famba","Per\u015Fembe","Cuma","Cumartesi","Pazar"],_g=i=>{let e=(i%1440+1440)%1440/60;return e>=22||e<6},xg=i=>typeof i=="number"&&Number.isFinite(i)&&i>=0?i:480,bg=i=>pw.includes(i)?i:1;function Mg(i,e,t,n){return!Number.isFinite(e)||e<=0||t<=0?i:i+e*t*(n?mw:1)}var yg=i=>String(i).padStart(2,"0");function Sg(i){let e=Math.floor(i),t=Math.floor(e/1440),n=e%1440;return{time:yg(Math.floor(n/60))+":"+yg(n%60),day:t+1,weekday:vw[t%7]}}function wg(i){let e=(i%1440+1440)%1440/60,t=Math.PI*(e-vg)/(gw-vg),n=Math.sin(t);return{angle:t,height:n,sun:Math.max(0,n),night:Math.min(1,Math.max(0,(.3-n)/.6))}}xe();be();var jc=[{id:"parke",label:"Parke",color:15648151},{id:"fayans",label:"Fayans",color:14214376},{id:"cimen",label:"\xC7im",color:8236394},{id:"beton",label:"Beton",color:12169896},{id:"kilim",label:"Kilim",color:11894877}],Zc=[{id:"krem",label:"Krem",color:15984854},{id:"yesil",label:"Ye\u015Fil",color:11980727},{id:"mavi",label:"Mavi",color:10139860},{id:"turuncu",label:"Turuncu",color:15246966},{id:"antrasit",label:"Antrasit",color:4871504}],Ag=[{id:"none",label:"\xC7at\u0131 yok"},{id:"flat",label:"D\xFCz \xE7at\u0131"},{id:"gable",label:"Be\u015Fik"}],Mh=(i,e,t)=>i.find(n=>n.id===e)?.color??t;function Eg(i,e){let t=e.lotW/2,n=e.lotD/2,r=new Fs(16774892,1.65),s=new dr(16773593,2.05);s.position.set(t+4,19,n+8),s.target.position.set(t,0,n),s.castShadow=!0;let o=Math.max(e.lotW,e.lotD);Object.assign(s.shadow.camera,{left:-o,right:o,top:o,bottom:-o,near:1,far:70}),s.shadow.mapSize.set(2048,2048),s.shadow.normalBias=.018,i.add(r,s,s.target);let a=new Ds(new Fi(1,.08,1),new Si,e.lotW*e.lotD);a.receiveShadow=!0,i.add(a);let l=new wc(Math.max(e.lotW,e.lotD),Math.max(e.lotW,e.lotD),8803120,8803120);l.position.set(t,.009,n),l.material.transparent=!0,l.material.opacity=.26,i.add(l);let h=Yt(i),f=Yt(i);h.rotation.y=Math.PI/2,h.visible=f.visible=!1;let d=Yt(i),m=Yt(i),v=Yt(i),M=new at(16774892),x=new at(7440068),y=new at(16773593),g=new at(16751181),A=new at(11123967),S=W=>Math.min(1,Math.max(0,W));function C(W,q){return[15648151,15384721,15317641,15780253][(W*7+q*3+W*q)%4]}function B(){let W=0;for(let q=0;q<e.lotD;q++)for(let me=0;me<e.lotW;me++,W++){a.setMatrixAt(W,new Nt().makeTranslation(me+.5,-.04,q+.5));let H=e.floors[me+","+q],$=H?Mh(jc,H,C(me,q)):C(me,q);a.setColorAt(W,new at($))}a.count=e.lotW*e.lotD,a.instanceMatrix.needsUpdate=!0,a.instanceColor&&(a.instanceColor.needsUpdate=!0),l.scale.set(e.lotW/Math.max(e.lotW,e.lotD),1,e.lotD/Math.max(e.lotW,e.lotD)),l.position.set(t,.045,n)}function O(){d.clear();for(let W of e.structure.walls){let[q,me]=W.split(",").map(Number),H=yh(e.structure.openings,q,me),$=e.wallColors[W],ce=Mh(Zc,$,Wo(q,me,e.lotW,e.lotD)?11980727:14148314);if(H?.kind==="window"){Ze(d,ce,q+.5,1.1,me+.5,.92,2.2,.18),Ze(d,10476781,q+.5,1.35,me+.5,.62,1.1,.08);continue}Ze(d,ce,q+.5,1.1,me+.5,.94,2.2,.94)}for(let W of e.structure.openings)W.kind==="door"&&Ze(d,9067068,W.x+.5,1.05,W.z+.5,.72,2.05,.14)}function E(){if(m.clear(),e.roof==="none")return;let W=2.45;if(e.roof==="flat"){Ze(m,9068370,t,W,n,e.lotW*.92,.16,e.lotD*.92);return}Ze(m,10120029,t,W+.55,n,e.lotW*.9,.1,e.lotD*.55),Ze(m,10120029,t,W+.55,n,e.lotW*.55,.1,e.lotD*.9)}function k(){if(v.clear(),!e.fence)return;let W=.75;for(let q=0;q<e.lotW;q++)Ze(v,10122069,q+.5,W/2,-.15,.08,W,.08),Ze(v,10122069,q+.5,W/2,e.lotD-.85,.08,W,.08);for(let q=0;q<e.lotD;q++)Ze(v,10122069,-.15,W/2,q+.5,.08,W,.08),Ze(v,10122069,e.lotW-.85,W/2,q+.5,.08,W,.08)}B(),O(),E(),k();function R(){B(),O(),E(),k()}function I(W){let{angle:q,height:me,night:H}=wg(W);return me>0?(s.position.set(t+26*Math.cos(q),2+24*Math.sin(q),n+14),s.color.copy(g).lerp(y,S(me*2.4)),s.intensity=2.05*S(me*1.7)):(s.position.set(t+14,24,n+18),s.color.copy(A),s.intensity=.6*S(-me/.3)),r.intensity=1.65-1.05*H,r.color.copy(M).lerp(x,H),H}return{left:h,right:f,update:I,sync:R,center:{x:t,z:n}}}xe();be();var yw=new G(.42,1.6,.08),_w=new G,Jc=new G,Js=i=>{let e=Math.min(1,Math.max(0,i));return e*e*(3-2*e)};function Tg(i){var t;let e=(t=i.userData).rest??(t.rest={position:i.position.clone(),rotation:i.rotation.clone(),visible:i.visible});i.position.copy(e.position),i.rotation.copy(e.rotation),i.visible=e.visible}function Sh(i,e){let{body:t,legs:n,arms:r,knees:s,elbows:o,props:a,eyes:l}=i;for(let h of l)h.scale.y=.061;t.position.set(0,0,0),t.rotation.set(0,0,0);for(let h of[...n,...r,...s,...o])h.rotation.set(0,0,0);for(let h of Object.values(a))Tg(h),h.visible=!1;for(let h of Object.values(e?.parts??{}))h&&Tg(h)}function Rg(i,e,t,n,r){let{actor:s,body:o,legs:a,arms:l,knees:h,elbows:f,props:d}=i;Sh(i,e);let m=Math.min(1,n/.55,r/.55),v=m*m*(3-2*m),M=Math.sin(n*5),x=e.x+e.w/2-s.position.x,y=e.z+e.d/2-s.position.z,g=s.rotation.y,A=Math.hypot(x,y)||1,S=Math.atan2(x,y),C=0,B=0,O=0,E=t==="call"?e.parts?.handset:t==="read"?e.parts?.book??e.parts?.magazine:t==="eat"?e.parts?.food:void 0,k=!!E,R=Js(n/.4)*Js(r/.4),I=Js((n-.4)/.45)*Js(r/.4),W=k?R*(1-I):0,q=k?I:1,me=v>.7;if(t==="sit"||t==="sleep"){let le=t==="sleep";if(S=le?Math.PI/2:0,C=x+(le?1.12:0),O=y+(le?.42:e.data.model==="toilet"?.27:.63),B=le?1.4+.018*Math.sin(n*3):.5,le){for(let oe of i.eyes)oe.scale.y=.061-.05*v;o.rotation.x=-Math.PI/2*v;for(let oe of l)oe.rotation.x=-.25*v}else{for(let oe of a)oe.rotation.x=-Math.PI/2*v;for(let oe of h)oe.rotation.x=Math.PI/2*v;for(let oe of l)oe.rotation.x=-.42*v;for(let oe of f)oe.rotation.x=-.9*v}}else if(t==="eat"){let le=(1-Math.cos(n*4))*.5;d.snack.visible=me,d.snack.position.set(.28-.15*le,1.11+.39*le,.52-.04*le),l[1].rotation.x=-(1.35*W+(.91+.48*le)*q)*v,f[1].rotation.x=-(.2*W+(1.12+.39*le)*q)*v,l[1].rotation.y=-.27*q*v}else if(t==="call")d.handset.visible=me,l[1].rotation.x=-(1.3*W+1.46*q)*v,f[1].rotation.x=-(.25*W+2.04*q)*v,l[0].rotation.x=-(.5+.4*M)*v*q;else if(t==="read")d.book.visible=me,d.book.position.y=1.15+.032*M,l[0].rotation.x=-.92*v*q,f[0].rotation.x=-1.18*v*q,l[1].rotation.x=-(1.35*W+.92*q)*v,f[1].rotation.x=-(.2*W+1.18*q)*v;else if(t==="water"||t==="wash"){let le=t==="water";d.can.visible=le&&me,d.can.rotation.x=.7+.15*M,d.drops.visible=me,d.drops.children.forEach((oe,de)=>{let we=(n*1.9+de/6)%1;oe.position.set((le?.28:0)+Math.sin(de*2)*.09,(le?.87:1.46)-we*(le?.66:.3),le?.95+.12*we:.66)});for(let[oe,de]of l.entries())de.rotation.x=-(le?.9:1.48+(oe?1:-1)*.14*M)*v,de.rotation.y=(le?0:oe?-.45:.45)*v}else l[1].rotation.x=-(1+.25*M)*v;if(k){let le=.32*W;C+=x/A*le,O+=y/A*le}o.position.set(v*(C*Math.cos(g)-O*Math.sin(g)),v*B+.16*Math.sin(Math.PI*v)*(B?1:0),v*(C*Math.sin(g)+O*Math.cos(g)));let H=S-g;if(o.rotation.order="YXZ",o.rotation.y=v*Math.atan2(Math.sin(H),Math.cos(H)),!k)return;s.updateWorldMatrix(!0,!0);let $=o.worldToLocal(E.getWorldPosition(_w)),ce=I>.02;if(t==="call")d.handset.visible=ce,d.handset.position.lerpVectors($,yw,I),d.handset.rotation.z=(1-I)*Math.PI/2,E.visible=I<.5;else if(t==="read")d.book.visible=ce,Jc.copy(d.book.position),d.book.position.lerpVectors($,Jc,I),E.visible=I<.5;else{d.snack.visible=ce,Jc.copy(d.snack.position),d.snack.position.lerpVectors($,Jc,I);let le=e.parts?.door;le&&(le.rotation.y=1.08*Js(n/.5)*Js(r/.5))}}xe();be();function $c(i,e=vr){let t=Yt(i,.5,.05,.5),n=Yt(t);t.rotation.y=Math.PI/4;let r=dh(Ys,e.skin),s=dh(Ks,e.hairColor),o=ag(e.outfit),a=[],l=[],h=[],f=[];for(let A of[-1,1]){let S=Yt(n,A*.145,.68,0),C=Yt(n,A*.336,1.22,0);a.push(S),f.push(C);let B=Yt(S,0,-.34,0),O=Yt(C,0,-.31,0);l.push(B),h.push(O),Ze(S,o.legs,0,-.15,0,.23,.39,.28),Ze(B,o.legs,0,-.09,0,.23,.33,.28),Ze(B,Nn,0,-.23,.055,.25,.17,.41),fn(O,r,0,-.12,0,.107,.23,.11),Ze(C,o.sleeve,0,-.095,0,.2,.34,.35)}Ze(n,o.top,0,.99,0,.56,.67,.44),fn(n,r,0,1.65,0,.398,.407,.385),fn(n,s,0,1.855,-.07,.431,.331,.42),e.hair==="topuz"&&fn(n,s,0,2.15,-.135,.23,.23,.23),e.hair==="uzun"&&fn(n,s,0,1.66,-.19,.44,.56,.3);let d=[-1,1].map(A=>fn(n,Zs,A*.144,1.64,.357,.036,.061,.033)),m=Yt(n,0,1.17,.55);for(let A of[-1,1]){let S=Yt(m,A*.21,0,0);S.rotation.y=A*.36,Ze(S,2520169,0,0,0,.45,.45,.06),Ze(S,Nn,0,0,-.04,.41,.41,.035)}m.rotation.x=-.55;let v=Yt(n);fn(v,13519158,0,0,0,.145,.15,.14),fn(v,3765574,.05,.15,0,.08,.035,.045);let M=Yt(n,.42,1.6,.08);Ze(M,11744039,0,0,0,.12,.51,.14);for(let A of[-.22,.22])fn(M,11744039,0,A,0,.11,.11,.12);let x=Yt(n,.28,.99,.51);Ze(x,3509894,0,0,0,.32,.37,.39),Ze(x,3509894,0,.02,.29,.09,.09,.44).rotation.x=-.46;let y=Yt(n);for(let A=0;A<6;A++)fn(y,7654636,0,0,0,.035,.055,.035);let g={book:m,snack:v,handset:M,can:x,drops:y};for(let A of Object.values(g))A.visible=!1;return{actor:t,body:n,legs:a,arms:f,knees:l,elbows:h,props:g,eyes:d}}xe();be();xe();be();xe();be();function wh(i,e){if(e===Bp)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===zo||e===Ec){let t=i.getIndex();if(t===null){let o=[],a=i.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);i.setIndex(o),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,r=[];if(e===zo)for(let o=1;o<=n;o++)r.push(t.getX(0)),r.push(t.getX(o)),r.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(r.push(t.getX(o)),r.push(t.getX(o+1)),r.push(t.getX(o+2))):(r.push(t.getX(o+2)),r.push(t.getX(o+1)),r.push(t.getX(o)));r.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let s=i.clone();return s.setIndex(r),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}var Qc=class extends Hi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Ih(t)}),this.register(function(t){return new zh(t)}),this.register(function(t){return new Hh(t)}),this.register(function(t){return new Vh(t)}),this.register(function(t){return new Dh(t)}),this.register(function(t){return new Nh(t)}),this.register(function(t){return new Oh(t)}),this.register(function(t){return new Uh(t)}),this.register(function(t){return new Ph(t)}),this.register(function(t){return new Fh(t)}),this.register(function(t){return new Lh(t)}),this.register(function(t){return new kh(t)}),this.register(function(t){return new Bh(t)}),this.register(function(t){return new Rh(t)}),this.register(function(t){return new Gh(t)}),this.register(function(t){return new Wh(t)})}load(e,t,n,r){let s=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let h=pr.extractUrlBase(e);o=pr.resolveURL(h,this.path)}else o=pr.extractUrlBase(e);this.manager.itemStart(e);let a=function(h){r?r(h):console.error(h),s.manager.itemError(e),s.manager.itemEnd(e)},l=new Bo(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(h){try{s.parse(h,o,function(f){t(f),s.manager.itemEnd(e)},a)}catch(f){a(f)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setDDSLoader(){throw new Error('THREE.GLTFLoader: "MSFT_texture_dds" no longer supported. Please update to "KHR_texture_basisu".')}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,r){let s,o={},a={},l=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Dg){try{o[Ht.KHR_BINARY_GLTF]=new Xh(e)}catch(d){r&&r(d);return}s=JSON.parse(o[Ht.KHR_BINARY_GLTF].content)}else s=JSON.parse(l.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){r&&r(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let h=new $h(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});h.fileLoader.setRequestHeader(this.requestHeader);for(let f=0;f<this.pluginCallbacks.length;f++){let d=this.pluginCallbacks[f](h);d.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[d.name]=d,o[d.name]=!0}if(s.extensionsUsed)for(let f=0;f<s.extensionsUsed.length;++f){let d=s.extensionsUsed[f],m=s.extensionsRequired||[];switch(d){case Ht.KHR_MATERIALS_UNLIT:o[d]=new Ch;break;case Ht.KHR_DRACO_MESH_COMPRESSION:o[d]=new qh(s,this.dracoLoader);break;case Ht.KHR_TEXTURE_TRANSFORM:o[d]=new Kh;break;case Ht.KHR_MESH_QUANTIZATION:o[d]=new Yh;break;default:m.indexOf(d)>=0&&a[d]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+d+'".')}}h.setExtensions(o),h.setPlugins(a),h.parse(n,r)}parseAsync(e,t){let n=this;return new Promise(function(r,s){n.parse(e,t,r,s)})}};function xw(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}var Ht={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Rh=class{constructor(e){this.parser=e,this.name=Ht.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,r=t.length;n<r;n++){let s=t[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,r=t.cache.get(n);if(r)return r;let s=t.json,l=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e],h,f=new at(16777215);l.color!==void 0&&f.setRGB(l.color[0],l.color[1],l.color[2],yn);let d=l.range!==void 0?l.range:0;switch(l.type){case"directional":h=new dr(f),h.target.position.set(0,0,-1),h.add(h.target);break;case"point":h=new bc(f),h.distance=d;break;case"spot":h=new xc(f),h.distance=d,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,h.angle=l.spot.outerConeAngle,h.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,h.target.position.set(0,0,-1),h.add(h.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return h.position.set(0,0,0),h.decay=2,_r(h,l),l.intensity!==void 0&&(h.intensity=l.intensity),h.name=t.createUniqueName(l.name||"light_"+e),r=Promise.resolve(h),t.cache.add(n,r),r}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,s=n.json.nodes[e],a=(s.extensions&&s.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}},Ch=class{constructor(){this.name=Ht.KHR_MATERIALS_UNLIT}getMaterialType(){return kn}extendParams(e,t,n){let r=[];e.color=new at(1,1,1),e.opacity=1;let s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){let o=s.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],yn),e.opacity=o[3]}s.baseColorTexture!==void 0&&r.push(n.assignTexture(e,"map",s.baseColorTexture,cn))}return Promise.all(r)}},Ph=class{constructor(e){this.parser=e,this.name=Ht.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let r=this.parser.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=r.extensions[this.name].emissiveStrength;return s!==void 0&&(t.emissiveIntensity=s),Promise.resolve()}},Ih=class{constructor(e){this.parser=e,this.name=Ht.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:oi}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(s.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new wt(a,a)}return Promise.all(s)}},Lh=class{constructor(e){this.parser=e,this.name=Ht.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:oi}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(s)}},Dh=class{constructor(e){this.parser=e,this.name=Ht.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:oi}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[];t.sheenColor=new at(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=r.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],yn)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&s.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,cn)),o.sheenRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(s)}},Nh=class{constructor(e){this.parser=e,this.name=Ht.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:oi}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&s.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(s)}},Oh=class{constructor(e){this.parser=e,this.name=Ht.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:oi}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&s.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new at().setRGB(a[0],a[1],a[2],yn),Promise.all(s)}},Uh=class{constructor(e){this.parser=e,this.name=Ht.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:oi}extendMaterialParams(e,t){let r=this.parser.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=r.extensions[this.name];return t.ior=s.ior!==void 0?s.ior:1.5,Promise.resolve()}},Fh=class{constructor(e){this.parser=e,this.name=Ht.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:oi}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&s.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new at().setRGB(a[0],a[1],a[2],yn),o.specularColorTexture!==void 0&&s.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,cn)),Promise.all(s)}},Bh=class{constructor(e){this.parser=e,this.name=Ht.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:oi}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&s.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(s)}},kh=class{constructor(e){this.parser=e,this.name=Ht.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:oi}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&s.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(s)}},zh=class{constructor(e){this.parser=e,this.name=Ht.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,r=n.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let s=r.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,o)}},Hh=class{constructor(e){this.parser=e,this.name=Ht.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,r=n.json,s=r.textures[e];if(!s.extensions||!s.extensions[t])return null;let o=s.extensions[t],a=r.images[o.source],l=n.textureLoader;if(a.uri){let h=n.options.manager.getHandler(a.uri);h!==null&&(l=h)}return this.detectSupport().then(function(h){if(h)return n.loadTextureImage(e,o.source,l);if(r.extensionsRequired&&r.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Vh=class{constructor(e){this.parser=e,this.name=Ht.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,r=n.json,s=r.textures[e];if(!s.extensions||!s.extensions[t])return null;let o=s.extensions[t],a=r.images[o.source],l=n.textureLoader;if(a.uri){let h=n.options.manager.getHandler(a.uri);h!==null&&(l=h)}return this.detectSupport().then(function(h){if(h)return n.loadTextureImage(e,o.source,l);if(r.extensionsRequired&&r.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Gh=class{constructor(e){this.name=Ht.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let r=n.extensions[this.name],s=this.parser.getDependency("buffer",r.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(a){let l=r.byteOffset||0,h=r.byteLength||0,f=r.count,d=r.byteStride,m=new Uint8Array(a,l,h);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(f,d,m,r.mode,r.filter).then(function(v){return v.buffer}):o.ready.then(function(){let v=new ArrayBuffer(f*d);return o.decodeGltfBuffer(new Uint8Array(v),f,d,m,r.mode,r.filter),v})})}else return null}},Wh=class{constructor(e){this.name=Ht.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let r=t.meshes[n.mesh];for(let h of r.primitives)if(h.mode!==ci.TRIANGLES&&h.mode!==ci.TRIANGLE_STRIP&&h.mode!==ci.TRIANGLE_FAN&&h.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let h in o)a.push(this.parser.getDependency("accessor",o[h]).then(f=>(l[h]=f,l[h])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(h=>{let f=h.pop(),d=f.isGroup?f.children:[f],m=h[0].count,v=[];for(let M of d){let x=new Nt,y=new G,g=new gi,A=new G(1,1,1),S=new Ds(M.geometry,M.material,m);for(let C=0;C<m;C++)l.TRANSLATION&&y.fromBufferAttribute(l.TRANSLATION,C),l.ROTATION&&g.fromBufferAttribute(l.ROTATION,C),l.SCALE&&A.fromBufferAttribute(l.SCALE,C),S.setMatrixAt(C,x.compose(y,g,A));for(let C in l)if(C==="_COLOR_0"){let B=l[C];S.instanceColor=new Xr(B.array,B.itemSize,B.normalized)}else C!=="TRANSLATION"&&C!=="ROTATION"&&C!=="SCALE"&&M.geometry.setAttribute(C,l[C]);un.prototype.copy.call(S,M),this.parser.assignFinalMaterial(S),v.push(S)}return f.isGroup?(f.clear(),f.add(...v),f):v[0]}))}},Dg="glTF",Xo=12,Cg={JSON:1313821514,BIN:5130562},Xh=class{constructor(e){this.name=Ht.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Xo),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Dg)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let r=this.header.length-Xo,s=new DataView(e,Xo),o=0;for(;o<r;){let a=s.getUint32(o,!0);o+=4;let l=s.getUint32(o,!0);if(o+=4,l===Cg.JSON){let h=new Uint8Array(e,Xo+o,a);this.content=n.decode(h)}else if(l===Cg.BIN){let h=Xo+o;this.body=e.slice(h,h+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},qh=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Ht.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,r=this.dracoLoader,s=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},h={};for(let f in o){let d=Zh[f]||f.toLowerCase();a[d]=o[f]}for(let f in e.attributes){let d=Zh[f]||f.toLowerCase();if(o[f]!==void 0){let m=n.accessors[e.attributes[f]],v=$s[m.componentType];h[d]=v.name,l[d]=m.normalized===!0}}return t.getDependency("bufferView",s).then(function(f){return new Promise(function(d,m){r.decodeDracoFile(f,function(v){for(let M in v.attributes){let x=v.attributes[M],y=l[M];y!==void 0&&(x.normalized=y)}d(v)},a,h,yn,m)})})}},Kh=class{constructor(){this.name=Ht.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Yh=class{constructor(){this.name=Ht.KHR_MESH_QUANTIZATION}},el=class extends ur{constructor(e,t,n,r){super(e,t,n,r)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r*3+r;for(let o=0;o!==r;o++)t[o]=n[s+o];return t}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,h=a*3,f=r-t,d=(n-t)/f,m=d*d,v=m*d,M=e*h,x=M-h,y=-2*v+3*m,g=v-m,A=1-y,S=g-m+d;for(let C=0;C!==a;C++){let B=o[x+C+a],O=o[x+C+l]*f,E=o[M+C+a],k=o[M+C]*f;s[C]=A*B+S*O+y*E+g*k}return s}},bw=new gi,jh=class extends el{interpolate_(e,t,n,r){let s=super.interpolate_(e,t,n,r);return bw.fromArray(s).normalize().toArray(s),s}},ci={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},$s={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Pg={9728:gn,9729:Bn,9984:Xa,9985:Zu,9986:So,9987:cr},Ig={33071:Jn,33648:Ro,10497:zr},Ah={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Zh={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},yr={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Mw={CUBICSPLINE:void 0,LINEAR:Hr,STEP:Rs},Eh={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Sw(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Si({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:bi})),i.DefaultMaterial}function qr(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function _r(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function ww(i,e,t){let n=!1,r=!1,s=!1;for(let h=0,f=e.length;h<f;h++){let d=e[h];if(d.POSITION!==void 0&&(n=!0),d.NORMAL!==void 0&&(r=!0),d.COLOR_0!==void 0&&(s=!0),n&&r&&s)break}if(!n&&!r&&!s)return Promise.resolve(i);let o=[],a=[],l=[];for(let h=0,f=e.length;h<f;h++){let d=e[h];if(n){let m=d.POSITION!==void 0?t.getDependency("accessor",d.POSITION):i.attributes.position;o.push(m)}if(r){let m=d.NORMAL!==void 0?t.getDependency("accessor",d.NORMAL):i.attributes.normal;a.push(m)}if(s){let m=d.COLOR_0!==void 0?t.getDependency("accessor",d.COLOR_0):i.attributes.color;l.push(m)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(h){let f=h[0],d=h[1],m=h[2];return n&&(i.morphAttributes.position=f),r&&(i.morphAttributes.normal=d),s&&(i.morphAttributes.color=m),i.morphTargetsRelative=!0,i})}function Aw(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,r=t.length;n<r;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Ew(i){let e,t=i.extensions&&i.extensions[Ht.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Th(t.attributes):e=i.indices+":"+Th(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,r=i.targets.length;n<r;n++)e+=":"+Th(i.targets[n]);return e}function Th(i){let e="",t=Object.keys(i).sort();for(let n=0,r=t.length;n<r;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Jh(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Tw(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":"image/png"}var Rw=new Nt,$h=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new xw,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,r=!1,s=-1;typeof navigator<"u"&&(n=/^((?!chrome|android).)*safari/i.test(navigator.userAgent)===!0,r=navigator.userAgent.indexOf("Firefox")>-1,s=r?navigator.userAgent.match(/Firefox\/([0-9]+)\./)[1]:-1),typeof createImageBitmap>"u"||n||r&&s<98?this.textureLoader=new _c(this.options.manager):this.textureLoader=new Mc(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Bo(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,r=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][r.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:r.asset,parser:n,userData:{}};return qr(s,a,r),_r(a,r),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let r=0,s=t.length;r<s;r++){let o=t[r].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let r=0,s=e.length;r<s;r++){let o=e[r];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let r=n.clone(),s=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[h,f]of o.children.entries())s(f,a.children[h])};return s(n,r),r.name+="_instance_"+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let r=e(t[n]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let r=0;r<t.length;r++){let s=e(t[r]);s&&n.push(s)}return n}getDependency(e,t){let n=e+":"+t,r=this.cache.get(n);if(!r){switch(e){case"scene":r=this.loadScene(t);break;case"node":r=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":r=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":r=this.loadAccessor(t);break;case"bufferView":r=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":r=this.loadBuffer(t);break;case"material":r=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":r=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":r=this.loadSkin(t);break;case"animation":r=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":r=this.loadCamera(t);break;default:if(r=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!r)throw new Error("Unknown type: "+e);break}this.cache.add(n,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,r=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(r.map(function(s,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Ht.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(s,o){n.load(pr.resolveURL(t.uri,r.path),s,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let r=t.byteLength||0,s=t.byteOffset||0;return n.slice(s,s+r)})}loadAccessor(e){let t=this,n=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let o=Ah[r.type],a=$s[r.componentType],l=r.normalized===!0,h=new a(r.count*o);return Promise.resolve(new vn(h,o,l))}let s=[];return r.bufferView!==void 0?s.push(this.getDependency("bufferView",r.bufferView)):s.push(null),r.sparse!==void 0&&(s.push(this.getDependency("bufferView",r.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",r.sparse.values.bufferView))),Promise.all(s).then(function(o){let a=o[0],l=Ah[r.type],h=$s[r.componentType],f=h.BYTES_PER_ELEMENT,d=f*l,m=r.byteOffset||0,v=r.bufferView!==void 0?n.bufferViews[r.bufferView].byteStride:void 0,M=r.normalized===!0,x,y;if(v&&v!==d){let g=Math.floor(m/v),A="InterleavedBuffer:"+r.bufferView+":"+r.componentType+":"+g+":"+r.count,S=t.cache.get(A);S||(x=new h(a,g*v,r.count*v/f),S=new Ls(x,v/f),t.cache.add(A,S)),y=new Wr(S,l,m%v/f,M)}else a===null?x=new h(r.count*l):x=new h(a,m,r.count*l),y=new vn(x,l,M);if(r.sparse!==void 0){let g=Ah.SCALAR,A=$s[r.sparse.indices.componentType],S=r.sparse.indices.byteOffset||0,C=r.sparse.values.byteOffset||0,B=new A(o[1],S,r.sparse.count*g),O=new h(o[2],C,r.sparse.count*l);a!==null&&(y=new vn(y.array.slice(),y.itemSize,y.normalized));for(let E=0,k=B.length;E<k;E++){let R=B[E];if(y.setX(R,O[E*l]),l>=2&&y.setY(R,O[E*l+1]),l>=3&&y.setZ(R,O[E*l+2]),l>=4&&y.setW(R,O[E*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}}return y})}loadTexture(e){let t=this.json,n=this.options,s=t.textures[e].source,o=t.images[s],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,s,a)}loadTextureImage(e,t,n){let r=this,s=this.json,o=s.textures[e],a=s.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let h=this.loadImageSource(t,n).then(function(f){f.flipY=!1,f.name=o.name||a.name||"",f.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(f.name=a.uri);let m=(s.samplers||{})[o.sampler]||{};return f.magFilter=Pg[m.magFilter]||Bn,f.minFilter=Pg[m.minFilter]||cr,f.wrapS=Ig[m.wrapS]||zr,f.wrapT=Ig[m.wrapT]||zr,r.associations.set(f,{textures:e}),f}).catch(function(){return null});return this.textureCache[l]=h,h}loadImageSource(e,t){let n=this,r=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());let o=r.images[e],a=self.URL||self.webkitURL,l=o.uri||"",h=!1;if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(d){h=!0;let m=new Blob([d],{type:o.mimeType});return l=a.createObjectURL(m),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let f=Promise.resolve(l).then(function(d){return new Promise(function(m,v){let M=m;t.isImageBitmapLoader===!0&&(M=function(x){let y=new Rn(x);y.needsUpdate=!0,m(y)}),t.load(pr.resolveURL(d,s.path),M,void 0,v)})}).then(function(d){return h===!0&&a.revokeObjectURL(l),d.userData.mimeType=o.mimeType||Tw(o.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),d});return this.sourceCache[e]=f,f}assignTexture(e,t,n,r){let s=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),s.extensions[Ht.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[Ht.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=s.associations.get(o);o=s.extensions[Ht.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),s.associations.set(o,l)}}return r!==void 0&&(o.colorSpace=r),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,r=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Fo,Xn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Ns,Xn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(r||s||o){let a="ClonedMaterial:"+n.uuid+":";r&&(a+="derivative-tangents:"),s&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),s&&(l.vertexColors=!0),o&&(l.flatShading=!0),r&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return Si}loadMaterial(e){let t=this,n=this.json,r=this.extensions,s=n.materials[e],o,a={},l=s.extensions||{},h=[];if(l[Ht.KHR_MATERIALS_UNLIT]){let d=r[Ht.KHR_MATERIALS_UNLIT];o=d.getMaterialType(),h.push(d.extendParams(a,s,t))}else{let d=s.pbrMetallicRoughness||{};if(a.color=new at(1,1,1),a.opacity=1,Array.isArray(d.baseColorFactor)){let m=d.baseColorFactor;a.color.setRGB(m[0],m[1],m[2],yn),a.opacity=m[3]}d.baseColorTexture!==void 0&&h.push(t.assignTexture(a,"map",d.baseColorTexture,cn)),a.metalness=d.metallicFactor!==void 0?d.metallicFactor:1,a.roughness=d.roughnessFactor!==void 0?d.roughnessFactor:1,d.metallicRoughnessTexture!==void 0&&(h.push(t.assignTexture(a,"metalnessMap",d.metallicRoughnessTexture)),h.push(t.assignTexture(a,"roughnessMap",d.metallicRoughnessTexture))),o=this._invokeOne(function(m){return m.getMaterialType&&m.getMaterialType(e)}),h.push(Promise.all(this._invokeAll(function(m){return m.extendMaterialParams&&m.extendMaterialParams(e,a)})))}s.doubleSided===!0&&(a.side=Vn);let f=s.alphaMode||Eh.OPAQUE;if(f===Eh.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,f===Eh.MASK&&(a.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&o!==kn&&(h.push(t.assignTexture(a,"normalMap",s.normalTexture)),a.normalScale=new wt(1,1),s.normalTexture.scale!==void 0)){let d=s.normalTexture.scale;a.normalScale.set(d,d)}if(s.occlusionTexture!==void 0&&o!==kn&&(h.push(t.assignTexture(a,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&o!==kn){let d=s.emissiveFactor;a.emissive=new at().setRGB(d[0],d[1],d[2],yn)}return s.emissiveTexture!==void 0&&o!==kn&&h.push(t.assignTexture(a,"emissiveMap",s.emissiveTexture,cn)),Promise.all(h).then(function(){let d=new o(a);return s.name&&(d.name=s.name),_r(d,s),t.associations.set(d,{materials:e}),s.extensions&&qr(r,d,s),d})}createUniqueName(e){let t=nn.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,r=this.primitiveCache;function s(a){return n[Ht.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return Lg(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let h=e[a],f=Ew(h),d=r[f];if(d)o.push(d.promise);else{let m;h.extensions&&h.extensions[Ht.KHR_DRACO_MESH_COMPRESSION]?m=s(h):m=Lg(new wn,h,t),r[f]={primitive:h,promise:m},o.push(m)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,r=this.extensions,s=n.meshes[e],o=s.primitives,a=[];for(let l=0,h=o.length;l<h;l++){let f=o[l].material===void 0?Sw(this.cache):this.getDependency("material",o[l].material);a.push(f)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(l){let h=l.slice(0,l.length-1),f=l[l.length-1],d=[];for(let v=0,M=f.length;v<M;v++){let x=f[v],y=o[v],g,A=h[v];if(y.mode===ci.TRIANGLES||y.mode===ci.TRIANGLE_STRIP||y.mode===ci.TRIANGLE_FAN||y.mode===void 0)g=s.isSkinnedMesh===!0?new cc(x,A):new ln(x,A),g.isSkinnedMesh===!0&&g.normalizeSkinWeights(),y.mode===ci.TRIANGLE_STRIP?g.geometry=wh(g.geometry,Ec):y.mode===ci.TRIANGLE_FAN&&(g.geometry=wh(g.geometry,zo));else if(y.mode===ci.LINES)g=new Uo(x,A);else if(y.mode===ci.LINE_STRIP)g=new Os(x,A);else if(y.mode===ci.LINE_LOOP)g=new uc(x,A);else if(y.mode===ci.POINTS)g=new hc(x,A);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+y.mode);Object.keys(g.geometry.morphAttributes).length>0&&Aw(g,s),g.name=t.createUniqueName(s.name||"mesh_"+e),_r(g,s),y.extensions&&qr(r,g,y),t.assignFinalMaterial(g),d.push(g)}for(let v=0,M=d.length;v<M;v++)t.associations.set(d[v],{meshes:e,primitives:v});if(d.length===1)return s.extensions&&qr(r,d[0],s),d[0];let m=new si;s.extensions&&qr(r,m,s),t.associations.set(m,{meshes:e});for(let v=0,M=d.length;v<M;v++)m.add(d[v]);return m})}loadCamera(e){let t,n=this.json.cameras[e],r=n[n.type];if(!r){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Tn(Rc.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):n.type==="orthographic"&&(t=new Mi(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),_r(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let r=0,s=t.joints.length;r<s;r++)n.push(this._loadNodeShallow(t.joints[r]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(r){let s=r.pop(),o=r,a=[],l=[];for(let h=0,f=o.length;h<f;h++){let d=o[h];if(d){a.push(d);let m=new Nt;s!==null&&m.fromArray(s.array,h*16),l.push(m)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[h])}return new lc(a,l)})}loadAnimation(e){let t=this.json,n=this,r=t.animations[e],s=r.name?r.name:"animation_"+e,o=[],a=[],l=[],h=[],f=[];for(let d=0,m=r.channels.length;d<m;d++){let v=r.channels[d],M=r.samplers[v.sampler],x=v.target,y=x.node,g=r.parameters!==void 0?r.parameters[M.input]:M.input,A=r.parameters!==void 0?r.parameters[M.output]:M.output;x.node!==void 0&&(o.push(this.getDependency("node",y)),a.push(this.getDependency("accessor",g)),l.push(this.getDependency("accessor",A)),h.push(M),f.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(h),Promise.all(f)]).then(function(d){let m=d[0],v=d[1],M=d[2],x=d[3],y=d[4],g=[];for(let A=0,S=m.length;A<S;A++){let C=m[A],B=v[A],O=M[A],E=x[A],k=y[A];if(C===void 0)continue;C.updateMatrix&&C.updateMatrix();let R=n._createAnimationTracks(C,B,O,E,k);if(R)for(let I=0;I<R.length;I++)g.push(R[I])}return new yc(s,void 0,g)})}createNodeMesh(e){let t=this.json,n=this,r=t.nodes[e];return r.mesh===void 0?null:n.getDependency("mesh",r.mesh).then(function(s){let o=n._getNodeRef(n.meshCache,r.mesh,s);return r.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,h=r.weights.length;l<h;l++)a.morphTargetInfluences[l]=r.weights[l]}),o})}loadNode(e){let t=this.json,n=this,r=t.nodes[e],s=n._loadNodeShallow(e),o=[],a=r.children||[];for(let h=0,f=a.length;h<f;h++)o.push(n.getDependency("node",a[h]));let l=r.skin===void 0?Promise.resolve(null):n.getDependency("skin",r.skin);return Promise.all([s,Promise.all(o),l]).then(function(h){let f=h[0],d=h[1],m=h[2];m!==null&&f.traverse(function(v){v.isSkinnedMesh&&v.bind(m,Rw)});for(let v=0,M=d.length;v<M;v++)f.add(d[v]);return f})}_loadNodeShallow(e){let t=this.json,n=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let s=t.nodes[e],o=s.name?r.createUniqueName(s.name):"",a=[],l=r._invokeOne(function(h){return h.createNodeMesh&&h.createNodeMesh(e)});return l&&a.push(l),s.camera!==void 0&&a.push(r.getDependency("camera",s.camera).then(function(h){return r._getNodeRef(r.cameraCache,s.camera,h)})),r._invokeAll(function(h){return h.createNodeAttachment&&h.createNodeAttachment(e)}).forEach(function(h){a.push(h)}),this.nodeCache[e]=Promise.all(a).then(function(h){let f;if(s.isBone===!0?f=new Oo:h.length>1?f=new si:h.length===1?f=h[0]:f=new un,f!==h[0])for(let d=0,m=h.length;d<m;d++)f.add(h[d]);if(s.name&&(f.userData.name=s.name,f.name=o),_r(f,s),s.extensions&&qr(n,f,s),s.matrix!==void 0){let d=new Nt;d.fromArray(s.matrix),f.applyMatrix4(d)}else s.translation!==void 0&&f.position.fromArray(s.translation),s.rotation!==void 0&&f.quaternion.fromArray(s.rotation),s.scale!==void 0&&f.scale.fromArray(s.scale);return r.associations.has(f)||r.associations.set(f,{}),r.associations.get(f).nodes=e,f}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],r=this,s=new si;n.name&&(s.name=r.createUniqueName(n.name)),_r(s,n),n.extensions&&qr(t,s,n);let o=n.nodes||[],a=[];for(let l=0,h=o.length;l<h;l++)a.push(r.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let f=0,d=l.length;f<d;f++)s.add(l[f]);let h=f=>{let d=new Map;for(let[m,v]of r.associations)(m instanceof Xn||m instanceof Rn)&&d.set(m,v);return f.traverse(m=>{let v=r.associations.get(m);v!=null&&d.set(m,v)}),d};return r.associations=h(s),s})}_createAnimationTracks(e,t,n,r,s){let o=[],a=e.name?e.name:e.uuid,l=[];yr[s.path]===yr.weights?e.traverse(function(m){m.morphTargetInfluences&&l.push(m.name?m.name:m.uuid)}):l.push(a);let h;switch(yr[s.path]){case yr.weights:h=ki;break;case yr.rotation:h=wi;break;case yr.position:case yr.scale:h=zi;break;default:switch(n.itemSize){case 1:h=ki;break;case 2:case 3:default:h=zi;break}break}let f=r.interpolation!==void 0?Mw[r.interpolation]:Hr,d=this._getArrayFromAccessor(n);for(let m=0,v=l.length;m<v;m++){let M=new h(l[m]+"."+yr[s.path],t.array,d,f);r.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(M),o.push(M)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Jh(t.constructor),r=new Float32Array(t.length);for(let s=0,o=t.length;s<o;s++)r[s]=t[s]*n;t=r}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let r=this instanceof wi?jh:el;return new r(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Cw(i,e,t){let n=e.attributes,r=new Wn;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],l=a.min,h=a.max;if(l!==void 0&&h!==void 0){if(r.set(new G(l[0],l[1],l[2]),new G(h[0],h[1],h[2])),a.normalized){let f=Jh($s[a.componentType]);r.min.multiplyScalar(f),r.max.multiplyScalar(f)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let s=e.targets;if(s!==void 0){let a=new G,l=new G;for(let h=0,f=s.length;h<f;h++){let d=s[h];if(d.POSITION!==void 0){let m=t.json.accessors[d.POSITION],v=m.min,M=m.max;if(v!==void 0&&M!==void 0){if(l.setX(Math.max(Math.abs(v[0]),Math.abs(M[0]))),l.setY(Math.max(Math.abs(v[1]),Math.abs(M[1]))),l.setZ(Math.max(Math.abs(v[2]),Math.abs(M[2]))),m.normalized){let x=Jh($s[m.componentType]);l.multiplyScalar(x)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}r.expandByVector(a)}i.boundingBox=r;let o=new $n;r.getCenter(o.center),o.radius=r.min.distanceTo(r.max)/2,i.boundingSphere=o}function Lg(i,e,t){let n=e.attributes,r=[];function s(o,a){return t.getDependency("accessor",o).then(function(l){i.setAttribute(a,l)})}for(let o in n){let a=Zh[o]||o.toLowerCase();a in i.attributes||r.push(s(n[o],a))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});r.push(o)}return Kt.workingColorSpace!==yn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Kt.workingColorSpace}" not supported.`),_r(i,e),Cw(i,e,t),Promise.all(r).then(function(){return e.targets!==void 0?ww(i,e.targets,t):i})}xe();be();var Ng={sofa(i){Ze(i,12932155,0,.5,0,3.94,.74,1.88),Ze(i,13985353,0,1.18,-.73,3.9,1.25,.45);for(let e of[-1,1])Ze(i,15829601,e*.81,.92,.2,1.58,.32,1.35),Ze(i,14575947,e*1.78,.96,.12,.36,.78,1.62),Ze(i,e===1?Nn:16760651,e*1.07,1.4,-.24,.78,.73,.33).rotation.z=e*.16;return{}},table(i){Ze(i,js,0,.81,0,2.88,.2,1.82);for(let t of[-1.2,1.2])for(let n of[-.68,.68])Ze(i,Zs,t,.38,n,.15,.76,.15);let e=Yt(i,.52,.98,.15);return Ze(e,3570809,0,0,0,.78,.14,.96),Ze(e,Nn,0,.012,.01,.79,.07,.96),{magazine:e}},shelf(i){Ze(i,7358003,0,1.32,-.41,2.96,2.64,.14);for(let t of[-1.4,1.4])Ze(i,js,t,1.32,0,.14,2.64,.93);let e={};for(let t=0;t<4;t++)if(Ze(i,js,0,.13+t*.83,0,2.96,.15,.96),t<3)for(let n=0;n<9;n++){let r=.38+(t+n*3)%5*.065,s=[Nn,3573890,14849090,11816504][(t+n)%4],o=n*.28-1.12,a=.21+t*.83+r/2;if(t===1&&n===4){let l=Yt(i,o,a,0);Ze(l,s,0,0,0,.24,r,.63),e.book=l}else Ze(i,s,o,a,0,.24,r,.63)}return e},plant(i){Yc(i,new pc(.64,.44,1,16),12609091,0,.5,0,1,1,1);for(let e=0;e<9;e++){let t=Yt(i);t.rotation.y=e*2.4,fn(t,e%2?4556384:2582862,.35,1.52+e*.082,0,.27,.81,.22).rotation.z=-.49}return{}},stool(i){return Ze(i,2380883,0,.31,0,1.58,.52,1.58),Ze(i,4824729,0,.75,0,1.85,.58,1.85),Ze(i,7191216,0,1.06,0,1.78,.09,1.78),{}},fridge(i){i.rotation.y=Math.PI/2,Ze(i,4487538,0,1.44,0,1.64,2.86,1.42),Ze(i,2906709,0,1,.72,1.44,1.7,.03);for(let n of[.55,1.05,1.5])Ze(i,Nn,0,n,.76,1.4,.04,.08);let e=Yt(i,-.4,.7,.76);fn(e,13519158,0,0,0,.11,.11,.05),Ze(i,16765034,.1,.72,.76,.3,.28,.08),fn(i,3765574,.45,.68,.76,.1,.1,.06),Ze(i,15829601,-.2,1.22,.76,.34,.26,.08),Ze(i,9226941,.35,1.2,.76,.26,.22,.08);let t={food:e};for(let[n,[r,s]]of[[1,1.87],[2.42,.86]].entries()){let o=Yt(i,.8,r,.73);Ze(o,9226941,-.8,0,0,1.6,s,.17),Ze(o,Nn,-1.39,0,.15,.09,.54,.09),n===0?t.door=o:Ze(o,16765034,-.59,-.05,.11,.38,.35,.04).rotation.z=.2}return t},sink(i){Ze(i,js,0,.51,0,1.76,1,.84);for(let e of[-.44,.44])Ze(i,5539193,e,.53,.42,.83,.85,.05),fn(i,Nn,e,.78,.47,.06,.06,.06);return Ze(i,Nn,0,1.08,0,1.94,.18,.98),fn(i,8829644,0,1.17,0,.64,.03,.34),Ze(i,Zs,0,1.41,-.36,.07,.54,.07),Ze(i,Zs,0,1.66,-.22,.07,.07,.32),{}},toilet(i){return Ze(i,Nn,0,.97,-.6,.94,1.6,.53),Ze(i,5671300,0,1.8,-.6,.99,.09,.59),Ze(i,Nn,0,.31,.18,.62,.6,.79),fn(i,Nn,0,.67,.21,.49,.39,.72),fn(i,8235429,0,.9,.21,.48,.14,.7),fn(i,Nn,0,.96,.21,.45,.12,.65),{}},phone(i){Ze(i,js,0,.55,0,.84,1.1,.83),Ze(i,15583378,0,1.12,0,.98,.1,.98),Ze(i,13387312,0,1.32,0,.69,.31,.62),fn(i,Nn,0,1.49,.1,.19,.03,.19);let e=Yt(i,0,1.65,-.15);Ze(e,11020838,0,0,0,.87,.16,.19);for(let t of[-.33,.33])fn(e,11744039,t,-.06,0,.14,.15,.16);return{handset:e}}};xe();be();var Pw=10;var Kr=[{id:"home",label:"Mevcut ev",lotW:16,lotD:16,empty:!1},{id:"starter",label:"K\xFC\xE7\xFCk parsel",lotW:14,lotD:14,empty:!0},{id:"wide",label:"Geni\u015F parsel",lotW:22,lotD:18,empty:!0},{id:"estate",label:"B\xFCy\xFCk arsa",lotW:26,lotD:24,empty:!0}];function Og(i,e){return typeof i!="number"||!Number.isInteger(i)?e:Math.min(Ws,Math.max(Pw,i))}function ef(i,e){let[t,n]=i.size;return e?[n,t]:[t,n]}function Qh(i,e){let t=Vc(i),n=[];for(let r of t){let s=e[r.data.id],[o,a]=s??[r.x,r.z];n.push({uid:r.data.id,defId:r.data.id,x:o,z:a,rot:0})}return n}function Iw(i,e,t){if(!Array.isArray(i)||!i.length)return Qh(e,t);let n=new Set(e.map(s=>s.id)),r=[];for(let s of i){let o=s;if(typeof o.defId!="string"||!n.has(o.defId))continue;let a=o.x,l=o.z;if(typeof a!="number"||typeof l!="number"||!Number.isInteger(a)||!Number.isInteger(l))continue;let h=o.rot===1?1:0,f=typeof o.uid=="string"&&o.uid?o.uid:o.defId+"-"+r.length;r.push({uid:f,defId:o.defId,x:a,z:l,rot:h})}return r.length?r:Qh(e,t)}function Ug(i,e){let t=i?.layout&&typeof i.layout=="object"?i.layout:{},n=typeof i?.parcelId=="string"?Kr.find(v=>v.id===i.parcelId)?.id??"home":"home",r=Kr.find(v=>v.id===n)??Kr[0],s=Og(i?.lotW,r.lotW),o=Og(i?.lotD,r.lotD),a={walls:ug(i?.walls,s,o),openings:hg(i?.openings,s,o)},l=i?.floors&&typeof i.floors=="object"?i.floors:{},h=i?.wallColors&&typeof i.wallColors=="object"?i.wallColors:{},f=i?.roof==="flat"||i?.roof==="gable"||i?.roof==="none"?i.roof:"gable",d=i?.fence===!0,m=r.empty?[]:Iw(i?.instances,e,t);return{lotW:s,lotD:o,structure:a,floors:l,wallColors:h,roof:f,fence:d,parcelId:n,instances:m}}function Fg(i,e){let t=Kr.find(r=>r.id===i)??Kr[0],n=vh(t.lotW,t.lotD);return{lotW:t.lotW,lotD:t.lotD,structure:n,floors:{},wallColors:{},roof:"gable",fence:!0,parcelId:t.id,instances:t.empty?[]:Qh(e,{})}}function Bg(i,e=2){let t=Math.min(Ws,i.lotW+e),n=Math.min(Ws,i.lotD+e);return t===i.lotW&&n===i.lotD?!1:(pg(i.structure,i.lotW,i.lotD,t,n),i.lotW=t,i.lotD=n,!0)}function kg(i,e){return{key:"world",...e,lotW:i.lotW,lotD:i.lotD,walls:[...i.structure.walls],openings:i.structure.openings,floors:i.floors,wallColors:i.wallColors,roof:i.roof,fence:i.fence,parcelId:i.parcelId,instances:i.instances,layout:Object.fromEntries(i.instances.map(t=>[t.defId,[t.x,t.z]]))}}function zg(i,e,t){i.floors[Qn(e)]=t}function Hg(i,e,t){i.wallColors[Qn(e)]=t}async function Vg(i,e,t,n,r,s,o,a){let l=Yt(i,t+r/2,0,n+s/2),h=e.model??"box",f={};if(h.endsWith(".glb")){let{scene:d}=await new Qc().loadAsync(ut[h]),m=new Wn().setFromObject(d),v=m.getSize(new G),M=m.getCenter(new G),x=.96*Math.min(r/v.x,s/v.z,3.5/v.y),y=Yt(l);y.add(d),y.scale.setScalar(x),y.position.set(-M.x,-m.min.y,-M.z).multiplyScalar(x),d.traverse(g=>{g instanceof ln&&(g.castShadow=g.receiveShadow=!0)})}else h==="box"?Ze(l,parseInt((e.color??"#528678").slice(1),16),0,.55,0,r*.94,1.1,s*.94):f=Ng[h](l);return{data:e,x:t,z:n,w:r,d:s,uid:o,rot:a,model:l,parts:f}}async function Gg(i,e,t){let n=new Map(e.map(s=>[s.id,s])),r=t.length>0?t:Vc(e).map(s=>({uid:s.data.id,defId:s.data.id,x:s.x,z:s.z,rot:0}));return Promise.all(r.map(async s=>{let o=n.get(s.defId);if(!o)throw Error("Unknown item "+s.defId);let[a,l]=ef(o,s.rot);return Vg(i,o,s.x,s.z,a,l,s.uid,s.rot)}))}function Wg(i,e){i.remove(e.model)}async function Xg(i,e,t,n,r,s,o){let[a,l]=ef(t,s);return Vg(i,t,n,r,a,l,o,s)}xe();be();var qo=Rc.clamp,tl=i=>typeof i=="number"&&Number.isFinite(i);function qg(i,e,t,n,r){let s=i.domElement,o=new G(8,1.65,8),a=1,l=0,h=1,f=0,d=0,m=0;function v(){r();let E=innerWidth,k=innerHeight,R=h*a;f=qo(f,-Math.min(10*R,E*.34+9*h*(a-1)),Math.min(10*R,E*.34+9*h*(a-1))),d=qo(d,-Math.min(6*R,k*.3+5*h*(a-1)),Math.min(6*R,k*.3+5*h*(a-1)));let I=Math.abs(f)/(11*R)+Math.abs(d)/(6.4*R);I>1&&(f/=I,d/=I),e.left=(-E/2-f)/R,e.right=e.left+E/R,e.top=(m+d)/R,e.bottom=e.top-k/R;let W=[1,1,-1,-1][l],q=[1,-1,-1,1][l];e.position.set(8+24*W,1.65+24,8+24*q),e.lookAt(o),e.updateProjectionMatrix(),e.updateMatrixWorld(),t.left.visible=W>0,t.right.visible=q>0}function M(){let E=innerWidth,k=innerHeight,R=E<=650?126:76,I=E<=740&&k>=580?212:94;m=(k+I-R)/2;let W=Math.min(E/24.5,Math.max(k*.4,k-I-R)/16.5);f*=W/h,d*=W/h,h=W,i.setPixelRatio(Math.min(devicePixelRatio,2)),i.setSize(E,k),v()}function x(E,k,R=k){let I=qo(a*E,.75,4);f=R.x-innerWidth/2-(k.x-innerWidth/2-f)*I/a,d=R.y-m-(k.y-m-d)*I/a,a=I,v()}function y(E){if(E==="reset")f=d=l=0,a=1;else if(E==="cw"||E==="ccw")l=(l+(E==="cw"?1:3))%4;else return x(E==="in"?1.25:.8,{x:innerWidth/2,y:m});v()}document.querySelectorAll("nav button").forEach(E=>E.onclick=()=>y(E.id)),window.addEventListener("keydown",E=>{if(E.altKey||E.ctrlKey||E.metaKey)return;let k=E.target;if(k?.isContentEditable||/^(INPUT|TEXTAREA|SELECT)$/.test(k?.tagName??"")||document.querySelector("dialog[open]"))return;let I={q:"ccw",e:"cw",home:"reset","+":"in","=":"in","-":"out"}[E.key.toLowerCase()];I&&(E.preventDefault(),y(I))}),s.addEventListener("wheel",E=>{E.preventDefault(),x(Math.exp(-qo(E.deltaY*(E.deltaMode?16:1),-180,180)*.002),{x:E.clientX,y:E.clientY})},{passive:!1});let g=new Map,A=!1,S={x:0,y:0},C=E=>({x:E.clientX,y:E.clientY}),B=(E,k)=>Math.hypot(E.x-k.x,E.y-k.y);function O(){let[E,k]=g.values();return k?{mid:{x:(E.x+k.x)/2,y:(E.y+k.y)/2},span:Math.max(1,B(E,k))}:{mid:E,span:1}}return s.onpointerdown=E=>{E.button!==0||g.size>=2||(s.setPointerCapture(E.pointerId),g.set(E.pointerId,C(E)),S=C(E),A=g.size>1,r())},s.addEventListener("pointermove",E=>{if(!g.has(E.pointerId)||!A&&B(C(E),S)<6)return;A=!0;let k=O();g.set(E.pointerId,C(E));let R=O();x(R.span/k.span,k.mid,R.mid)}),s.onpointerup=E=>{g.delete(E.pointerId)&&!A&&B(C(E),S)<6&&n(E)},s.onlostpointercapture=s.onpointercancel=E=>{g.delete(E.pointerId),A=!0},window.addEventListener("resize",M),M(),{state:()=>({zoom:a,quarter:l,ox:f,oy:d}),restore(E){E&&(tl(E.zoom)&&(a=qo(E.zoom,.75,4)),tl(E.quarter)&&(l=(Math.round(E.quarter)%4+4)%4),tl(E.ox)&&(f=E.ox),tl(E.oy)&&(d=E.oy),v())}}}xe();be();var Kg=.4;function Yg(i){let e=document.createElement("canvas"),t=new fc(e);t.colorSpace=cn;let n=new ac(new No({map:t,transparent:!0,depthTest:!1,depthWrite:!1}));n.renderOrder=10,n.position.y=2.66;let r=i,s=!1,o=!1;function a(){let l=Math.min(globalThis.devicePixelRatio||1,2),h=e.getContext("2d"),f=`600 ${28*l}px system-ui, sans-serif`,d=r||"Sakin";h.font=f;let m=Math.ceil(h.measureText(d).width+36*l),v=Math.ceil(46*l);e.width=m,e.height=v,h.font=f,h.textBaseline="middle",h.textAlign="center",h.beginPath(),h.roundRect(0,0,m,v,v/2),h.fillStyle=s?"#214d41":"#fffdf5",h.fill(),h.fillStyle=s?"#ffffff":"#254539",h.fillText(d,m/2,v/2+l),t.needsUpdate=!0,n.scale.set(m/v*Kg,Kg,1),o=!0}return{sprite:n,update(l,h){o&&l===r&&h===s||(r=l,s=h,a())},dispose(){t.dispose(),n.material.dispose()}}}xe();be();function jg(i){let e=document.querySelector("#menu-button"),t=document.querySelector("#menu"),n=document.querySelector("#new-character"),r=document.querySelector("#delete-character"),s=document.querySelector("#new-game"),o=document.querySelector("#menu-note"),a=document.querySelector("#confirm"),l=a.querySelector("#confirm-title"),h=a.querySelector("#confirm-text"),f=a.querySelector("#confirm-yes"),d=a.querySelector("#confirm-no");function m(M){if(t.hidden=!M,e.setAttribute("aria-expanded",String(M)),!M)return;let{count:x,max:y,persistent:g}=i.status();n.disabled=x>=y,r.disabled=x<=1,o.textContent=x+"/"+y+" karakter \xB7 "+(g?"kay\u0131t a\xE7\u0131k":"kay\u0131t kapal\u0131, bu oturumla s\u0131n\u0131rl\u0131")}function v(M,x,y,g){l.textContent=M,h.textContent=x,f.textContent=y,f.onclick=()=>{a.close(),g()},a.showModal()}return e.onclick=()=>m(t.hidden),n.onclick=()=>{m(!1),i.create()},r.onclick=()=>{m(!1),v("Karakter silinsin mi?","Se\xE7ili karakter ve ihtiya\xE7lar\u0131 kal\u0131c\u0131 olarak silinir.","Sil",i.remove)},s.onclick=()=>{m(!1),v("Yeni oyun ba\u015Flat\u0131ls\u0131n m\u0131?","T\xFCm karakterler, ihtiya\xE7lar ve mobilya d\xFCzeni silinir. Bu i\u015Flem geri al\u0131namaz.","S\u0131f\u0131rla",i.reset)},d.onclick=()=>a.close(),document.addEventListener("pointerdown",M=>{if(t.hidden)return;let x=M.target;t.contains(x)||e.contains(x)||(m(!1),M.stopPropagation())},!0),document.addEventListener("keydown",M=>{M.key==="Escape"&&!t.hidden&&m(!1)}),{close:()=>m(!1)}}xe();be();var nl=i=>i[Math.floor(Math.random()*i.length)],Zg=()=>({hair:nl(Object.keys(Wc)),hairColor:nl(Ks).id,skin:nl(Ys).id,outfit:nl(qs).id});function Lw(i){let n=new Gr({canvas:i,alpha:!0,antialias:!0});n.setPixelRatio(Math.min(devicePixelRatio,2)),n.setSize(220,260,!1);let r=new Is;r.add(new Fs(16774892,1.65));let s=new dr(16773593,2.05);s.position.set(4,9,8),r.add(s);let o=new ln(new dc(.8,40),new kn({color:15128765}));o.rotation.x=-Math.PI/2,o.position.y=.01,r.add(o);let a=1.55,l=new Mi(-a*220/260,a*220/260,a,-a,.1,60);l.position.set(4.2,4.4,9),l.lookAt(0,1.15,0);let h;return{show(f){h&&r.remove(h.actor),h=$c(r,f),h.actor.position.set(0,.05,0),h.actor.rotation.y=.5,n.render(r,l)}}}function Jg(i){let e=document.querySelector("#creator"),t=document.querySelector("#creator-form"),n=document.querySelector("#c-name"),r=document.querySelector("#preview"),s=document.querySelector("#creator-cancel"),o=Zg(),a;try{a=Lw(r)}catch(d){console.warn("\xD6nizleme a\xE7\u0131lamad\u0131.",d),r.hidden=!0}function l(d,m,v,M){let x=document.querySelector(d),y=m.map(g=>{let A=document.createElement("button");if(A.type="button",g.color!==void 0){let S=document.createElement("i");S.style.background="#"+g.color.toString(16).padStart(6,"0"),A.append(S)}return A.append(g.label),A.onclick=()=>{M(g.id),f()},x.append(A),{button:A,id:g.id}});return()=>y.forEach(({button:g,id:A})=>g.setAttribute("aria-pressed",String(A===v())))}let h=[l("#c-hair",Object.entries(Wc).map(([d,m])=>({id:d,label:m})),()=>o.hair,d=>o={...o,hair:d}),l("#c-hair-color",Ks,()=>o.hairColor,d=>o={...o,hairColor:d}),l("#c-skin",Ys,()=>o.skin,d=>o={...o,skin:d}),l("#c-outfit",qs.map(({id:d,label:m,top:v})=>({id:d,label:m,color:v})),()=>o.outfit,d=>o={...o,outfit:d})];function f(){h.forEach(d=>d()),a?.show(o)}return t.onsubmit=d=>{d.preventDefault(),e.close(),i.save(n.value,o)},s.onclick=()=>e.close(),{open(){o=Zg(),n.value="",n.placeholder=i.suggestName(),e.showModal(),f(),n.focus()}}}xe();be();var Dw=[{id:"wall",label:"Duvar"},{id:"window",label:"Pencere"},{id:"door",label:"Kap\u0131"},{id:"floor",label:"Zemin"},{id:"paint",label:"Boya"},{id:"place",label:"E\u015Fya koy"},{id:"move",label:"Ta\u015F\u0131"},{id:"erase",label:"Sil"},{id:"lot",label:"Parsel"},{id:"roof",label:"\xC7at\u0131"},{id:"fence",label:"\xC7it"}],Nw={wall:"\u0130\xE7 duvar eklemek i\xE7in kareye t\u0131kla (d\u0131\u015F kenar silinmez).",window:"D\u0131\u015F duvar karesine pencere.",door:"D\u0131\u015F duvar karesine kap\u0131.",floor:"Zemin kaplamas\u0131 se\xE7, kareye boya.",paint:"Duvar rengi se\xE7, duvara boya.",place:"E\u015Fya se\xE7, zemine yerle\u015Ftir.",move:"Mobilyaya t\u0131kla, yere ta\u015F\u0131; d\xF6nd\xFCr ile \xE7evir.",erase:"Kald\u0131rmak i\xE7in mobilyaya t\u0131kla.",lot:"Yeni parsel se\xE7 veya alan\u0131 geni\u015Flet.",roof:"\xC7at\u0131 tipi.",fence:"Bah\xE7e \xE7iti a\xE7/kapa."};function $g(i){let e=document.querySelector("#decorate-menu"),t=document.querySelector("#build"),n=document.querySelector("#build-tools"),r=document.querySelector("#build-context"),s=document.querySelector("#build-done"),o=document.querySelector("#decorate-toggle"),a=document.querySelector("#build-status"),l=document.querySelector("#build-floors"),h=document.querySelector("#build-walls"),f=document.querySelector("#build-catalog"),d=document.querySelector("#build-parcels"),m=document.querySelector("#build-roofs"),v=document.querySelector("#build-expand"),M=document.querySelector("#build-fence"),x=Dw.map(E=>{let k=document.createElement("button");return k.type="button",k.textContent=E.label,k.onclick=()=>{i.setTool(E.id),O()},n.append(k),{button:k,id:E.id}});function y(E,k,R,I){E.replaceChildren();for(let W of k){let q=document.createElement("button");q.type="button";let me=document.createElement("i");me.style.background="#"+W.color.toString(16).padStart(6,"0"),q.append(me,W.label),q.onclick=()=>I(W.id),E.append(q)}return()=>{for(let W of E.querySelectorAll("button")){let q=k.find(me=>W.textContent?.includes(me.label))?.id;q&&W.setAttribute("aria-pressed",String(q===R()))}}}let g=y(l,jc,()=>i.floorId(),E=>{i.setFloorId(E),i.setTool("floor"),O()}),A=y(h,Zc,()=>i.wallId(),E=>{i.setWallId(E),i.setTool("paint"),O()});function S(){f.replaceChildren();for(let E of i.catalog()){let k=document.createElement("button");k.type="button",k.textContent=E.name,k.onclick=()=>{i.setPlaceId(E.id),i.setTool("place"),O()},k.setAttribute("aria-pressed",String(i.placeId()===E.id&&i.tool()==="place")),f.append(k)}}function C(){d.replaceChildren();for(let E of Kr){let k=document.createElement("button");k.type="button",k.textContent=E.label,k.onclick=()=>i.applyParcel(E.id),d.append(k)}}function B(){m.replaceChildren();for(let E of Ag){let k=document.createElement("button");k.type="button",k.textContent=E.label,k.onclick=()=>{i.setRoof(E.id),O()},k.setAttribute("aria-pressed",String(i.roof()===E.id)),m.append(k)}}function O(){let E=i.isActive();e.setAttribute("aria-pressed",String(E)),o.setAttribute("aria-pressed",String(E)),t.hidden=!E;let k=i.tool();a.textContent=Nw[k];for(let{button:R,id:I}of x)R.setAttribute("aria-pressed",String(I===k));r.querySelectorAll("[data-pane]").forEach(R=>{let I=R.dataset.pane??"";R.hidden=I!==k&&!(k==="place"&&I==="catalog")&&!(k==="floor"&&I==="floors")&&!(k==="paint"&&I==="walls")&&!(k==="lot"&&I==="parcels")&&!(k==="roof"&&I==="roofs")&&!(k==="fence"&&I==="fence")}),k==="place"&&S(),k==="floor"&&g(),k==="paint"&&A(),k==="lot"&&C(),k==="roof"&&B(),M.textContent=i.fence()?"\xC7iti kapat":"\xC7iti a\xE7"}return e.onclick=()=>{i.setActive(!i.isActive()),O()},o.onclick=()=>{i.setActive(!i.isActive()),O()},s.onclick=()=>{i.setActive(!1),O()},v.onclick=()=>i.expandLot(),M.onclick=()=>i.toggleFence(),{refresh:O,close:()=>(i.setActive(!1),O())}}xe();be();xe();be();var il=Of(Qg(),1),e0=Symbol.for("Dexie"),rl=globalThis[e0]||(globalThis[e0]=il.default);if(il.default.semVer!==rl.semVer)throw new Error(`Two different versions of Dexie loaded in the same app: ${il.default.semVer} and ${rl.semVer}`);var{liveQuery:u1,mergeRanges:h1,rangesOverlap:f1,RangeSet:d1,cmp:p1,Entity:m1,PropModification:g1,replacePrefix:v1,add:y1,remove:_1,DexieYProvider:x1}=rl;var t0=rl;var sl=class{constructor(){Tr(this,"persistent",!1);Tr(this,"world");Tr(this,"characters",[]);Tr(this,"nextId",1)}async load(){return{world:this.world,characters:this.characters.map(e=>({...e}))}}async save(e,t){this.world={...e};for(let r of t)r.id??(r.id=this.nextId++);let n=new Set(t.map(r=>r.id));this.characters=t.filter(r=>n.has(r.id)).map(r=>({...r}))}async clear(){this.world=void 0,this.characters=[]}},rf=class{constructor(){Tr(this,"persistent",!0);Tr(this,"db");this.db=new t0("avlu"),this.db.version(1).stores({characters:"++id, createdAt",world:"key"})}get people(){return this.db.table("characters")}get world(){return this.db.table("world")}async load(){let[e,t]=await Promise.all([this.world.get("world"),this.people.orderBy("createdAt").toArray()]);return{world:e,characters:t}}async save(e,t){await this.db.transaction("rw",this.people,this.world,async()=>{await this.world.put(e);let n=[];for(let{id:s,...o}of t){let a=s===void 0?await this.people.add(o):await this.people.put({...o,id:s});t[n.length].id=a,n.push(a)}let r=await this.people.toCollection().primaryKeys();await this.people.bulkDelete(r.filter(s=>!n.includes(s)))})}async clear(){await this.db.transaction("rw",this.people,this.world,async()=>{await this.people.clear(),await this.world.clear()})}};async function n0(){if(typeof indexedDB>"u")return new sl;try{let i=new rf;return await i.load(),i}catch(i){return console.warn("IndexedDB kullan\u0131lam\u0131yor; kay\u0131t bu oturumla s\u0131n\u0131rl\u0131.",i),new sl}}xe();be();var Ow=55;function i0(i,e){let t=0;for(let n of Hn){let r=ho(i,n);if(r<=0)continue;let s=r*Math.max(0,Ow-e[n]);s>t&&(t=s)}return t}var jr=document.querySelector("#hint"),sf=document.querySelector("#shuffle"),Yr=document.querySelector("#status"),Uw=document.querySelector("#who"),of="Zemine t\u0131kla \xB7 S\xFCr\xFCkleyerek kayd\u0131r",Fw="\u0130n\u015Faat modu: ara\xE7 se\xE7, zemine/duvara t\u0131kla \xB7 D";function Bw(i){let e=Math.max(1,Math.round(i/60));if(e<60)return e+" dakika";let t=e%60;return Math.floor(e/60)+" saat"+(t?" "+t+" dakika":"")}async function kw(){let i=await n0(),e=await i.load(),t=xg(e.world?.clock),n=bg(e.world?.speed),r=!1,s=new Is,o=new Mi(-12,12,12,-12,.1,100),a;try{a=new Gr({alpha:!0,antialias:!0})}catch{jr.textContent="Bu sahne i\xE7in WebGL deste\u011Fi gerekiyor.";return}document.body.append(a.domElement),a.shadowMap.enabled=!0,a.shadowMap.type=ju;let l=Ug(e.world,et),h=Eg(s,l),f=await Gg(s,et,l.instances);for(let F of f)B(F);let d=()=>({lotW:l.lotW,lotD:l.lotD,walls:l.structure.walls,blocked:Wt()});function m(){return mg(l.lotW,l.lotD,f,l.structure.walls,l.structure.openings)}let v=m(),M=new pi(new G(0,1,0),0),x=new Sc,y=new G;function g(F,X=.32,ae=.46){let pe=new ln(new mc(X,ae,40),new kn({color:F,side:Vn}));return pe.rotation.x=-Math.PI/2,pe.visible=!1,s.add(pe),pe}let A=g(44376),S=g(16777215),C=g(2182465,.43,.53);function B(F){F.model.position.set(F.x+F.w/2,0,F.z+F.d/2)}let O=!1,E="move",k,R=et[0]?.id??"plant",I="parke",W="krem",q=new ln(new Do(1,1),new kn({color:44376,transparent:!0,opacity:.38,side:Vn,depthWrite:!1}));q.rotation.x=-Math.PI/2,q.visible=!1,s.add(q);let me=q.material,H=!0,$=a.domElement;function ce(F){if(x.setFromCamera(new wt(F.clientX/innerWidth*2-1,1-F.clientY/innerHeight*2),o),!x.ray.intersectPlane(M,y))return;let X=Math.floor(y.x),ae=Math.floor(y.z);if(v.isInside(X,ae))return[X,ae]}$.onpointermove=F=>{if(F.buttons||F.pointerType!=="mouse")return;H=!0;let X=ce(F);if(O&&X&&(E==="move"||E==="place")){let ae=1,pe=1;if(E==="place"){let Ye=et.find(Dt=>Dt.id===R);if(!Ye)return;[ae,pe]=Ye.size}else if(k)ae=k.w,pe=k.d;else return;S.visible=!1;let Pe=Gc({x:0,z:0,w:ae,d:pe},X),ht=Xs(Pe,Qe(E==="place"?void 0:k),d());q.scale.set(ae,pe,1),q.position.set(Pe.x+ae/2,.045,Pe.z+pe/2),me.color.setHex(ht?44376:11814959),q.visible=!0;return}q.visible=!1,S.visible=!!X&&v.isWalkableAt(...X)&&F.pointerType==="mouse",X&&S.visible&&S.position.set(X[0]+.5,.055,X[1]+.5)};let le=()=>{S.visible=!1,q.visible=!1,H=!0};$.onpointerleave=le;let oe=document.querySelector("#actions"),de=document.querySelector("#progress"),we=document.querySelector("#cancel"),Ee,Ae=[],ee,Se=!1,De=!1,tt=!1,$e=0,_t;function xt(){l.instances=f.map(F=>({uid:F.uid,defId:F.data.id,x:F.x,z:F.z,rot:F.rot}))}let mt=()=>(xt(),kg(l,{camera:it.state(),selected:ee?.record.id??0,savedAt:document.hidden&&$e?$e:Date.now(),clock:t,speed:n}));async function vt(){if(!(tt||!ee)){if(Se){De=!0;return}Se=!0;try{await i.save(mt(),Ae.map(F=>F.record))}catch(F){console.warn("Kay\u0131t yaz\u0131lamad\u0131.",F)}finally{Se=!1,De&&(De=!1,vt())}}}function J(){clearTimeout(_t),_t=setTimeout(()=>void vt(),400)}function hn(F){O?Xi(F):vi(F)}let it=qg(a,o,h,hn,le);it.restore(e.world?.camera);let yt;function Ie(F,X=1700){clearTimeout(yt),jr.textContent=F,yt=setTimeout(()=>jr.textContent=of,X)}function Fe(F){F<60||Ie(F>=lo?"24 saatten uzun uzaktayd\u0131n; ihtiya\xE7lar 24 saatlik d\xFC\u015F\xFC\u015F kadar azald\u0131.":Bw(F)+" uzaktayd\u0131n; ihtiya\xE7lar bu s\xFCre kadar azald\u0131.",4500)}let It=document.querySelector("#clock"),U=document.querySelector("#day"),P=document.querySelector("#pace"),j=[...document.querySelectorAll("#speed button")],Te=!1;function Re(){for(let F of j){let X=F.dataset.speed,ae=X==="pause"?r:!r&&Number(X)===n;F.setAttribute("aria-pressed",String(ae))}P.textContent=r?"duraklat\u0131ld\u0131":Te?"uyurken zaman h\u0131zland\u0131":"",H=!0}function Ce(F){n=F,r=!1,Re(),J()}function nt(){r=!r,Re()}for(let F of j)F.onclick=()=>{let X=F.dataset.speed;X==="pause"?nt():Ce(Number(X)),F.blur()};window.addEventListener("keydown",F=>{if(F.altKey||F.ctrlKey||F.metaKey)return;let X=F.target;X?.isContentEditable||/^(INPUT|TEXTAREA|SELECT)$/.test(X?.tagName??"")||document.querySelector("dialog[open]")||(F.key===" "?(F.preventDefault(),nt()):F.key==="1"||F.key==="2"||F.key==="3"?Ce(Number(F.key)):F.key.toLowerCase()==="d"&&ne(!O))});let Ve="";function je(){let{time:F,day:X,weekday:ae}=Sg(t),pe=ae+" \xB7 "+F;pe!==Ve&&(Ve=pe,It.textContent=pe,U.textContent="G\xFCn "+X)}function dt(F){let X=(ae,pe)=>Math.round(ae+(pe-ae)*F);document.body.style.background="radial-gradient(ellipse at 50% 40%, rgb("+[X(255,26),X(249,34),X(234,56)].join(",")+"), rgb("+[X(235,15),X(223,21),X(206,36)].join(",")+"))"}function Rt(F){let X=$c(s,F.look),[ae,pe]=F.cell;X.actor.position.set(ae+.5,.05,pe+.5);let Pe=Yg(F.name);return X.actor.add(Pe.sprite),{record:F,rig:X,tag:Pe,route:[],phase:0,hold:0}}function _e(){let F=ee;we.hidden=!(Ee||F?.pending||F?.route.length),de.hidden=!F?.pending||F.route.length>0}function kt(F){if(ee!==F){ee=F,F.hold=performance.now()+1e4;for(let X of Ae)X.tag.update(X.record.name,X===F);Uw.textContent=F.record.name,Ee=void 0,oe.hidden=!0,Yr.textContent="",C.visible=!0,_e(),H=!0,J()}}let At=[],bt=e.characters.length?e.characters.slice(0,qc).map(cg):[{name:"Sakin",look:vr,needs:uo(),cell:[0,0],createdAt:Date.now()}];for(let F of bt){let[X,ae]=F.cell,pe=v.isWalkableAt(X,ae)&&!At.some(([Pe,ht])=>Pe===X&&ht===ae);F.cell=pe?F.cell:gh((Pe,ht)=>v.isWalkableAt(Pe,ht),At)??[0,0],At.push(F.cell),Ae.push(Rt(F))}let ot=ph(e.world?.savedAt);for(let F of Ae)fa(F.record.needs,ot);kt(Ae.find(F=>F.record.id===e.world?.selected)??Ae[0]);function Ke(F){let X=v.clone();for(let ae of Ae)if(ae!==F)for(let pe of[ae.record.cell,ae.route.at(-1)])pe&&X.setWalkableAt(pe[0],pe[1],!1);return X}let Ct=(F,[X,ae])=>Ae.some(pe=>pe!==F&&[pe.record.cell,pe.route.at(-1)].some(Pe=>Pe&&Pe[0]===X&&Pe[1]===ae)),Bt=new WeakMap;function Qt(F){for(let X=0;X<f.length;X++)Bt.get(f[X])===F&&Bt.delete(f[X])}let ft={item:void 0,index:0};function Le(F){let X=F.record.needs,ae=_g(t),pe=0;ft.item=void 0;for(let Pe=0;Pe<f.length;Pe++){let ht=f[Pe],Ye=Bt.get(ht);if(Ye&&Ye!==F)continue;let Dt=ht.data.interactions;for(let Pt=0;Pt<Dt.length;Pt++){let en=i0(Dt[Pt],X);ae&&Dt[Pt].animation==="sleep"&&(en=en*3+1),en>pe&&(pe=en,ft.item=ht,ft.index=Pt)}}return ft.item}let V=0,Ne=0;function Be(F){if(!(F-Ne<1500)){Ne=F;for(let X=0;X<Ae.length;X++){let ae=Ae[(V+X)%Ae.length];if(ae.route.length||ae.pending||F<ae.hold)continue;V=(V+X+1)%Ae.length;let pe=Le(ae);pe&&!qi(ae,pe,ft.index)&&(ae.hold=F+5e3);return}}}function Je(F){let X=F.pending?.item;F.pending=void 0,Qt(F),Sh(F.rig,X),H=!0,F===ee&&(Yr.textContent="",_e())}function Qe(F){return f.filter(X=>X!==F).map(({x:X,z:ae,w:pe,d:Pe})=>({x:X,z:ae,w:pe,d:Pe}))}function Wt(){let F=[];for(let X of Ae)for(let ae of[X.record.cell,X.route[0]])ae&&F.push({x:ae[0],z:ae[1],w:1,d:1});return F}function Ut(){v=m(),h.sync(),xt()}function qt(F,X){Object.assign(F,X),B(F),Ut();for(let ae of Ae)ae.pending?.item===F&&Je(ae),ae.route=ae.route.slice(0,1);Ee=void 0,oe.hidden=!0,H=!0,J()}function Ge(F,X,ae){let pe={x:X,z:ae,w:F.w,d:F.d};return Xs(pe,Qe(F),d())?(qt(F,pe),Ie(F.data.name+" ta\u015F\u0131nd\u0131.",1200),!0):(Ie("Buraya yerle\u015Ftirilemez."),!1)}function Gt(F){let X=F.rot?0:1,[ae,pe]=X===1?[F.d,F.w]:[F.data.size[0],F.data.size[1]],ht={...og({x:F.x,z:F.z,w:F.w,d:F.d}),w:ae,d:pe};return Xs(ht,Qe(F),d())?(F.rot=X,qt(F,{x:ht.x,z:ht.z,w:ae,d:pe}),Ie(F.data.name+" d\xF6nd\xFCr\xFCld\xFC.",1200),!0):(Ie("D\xF6nd\xFCr\xFClemez; yer yok."),!1)}function sn(F,X){F.route=[],Je(F),F===ee&&(A.visible=!1,Ie(X))}function bn(){let F=ee;F&&(Je(F),F.route=F.route.slice(0,1),F.hold=performance.now()+15e3,Ee=void 0,oe.hidden=!0,A.visible=!1,_e(),Ie("\u0130ptal edildi."))}we.onclick=bn,window.addEventListener("keydown",F=>{F.key==="Escape"&&!we.hidden&&!document.querySelector("dialog[open]")&&bn()});let Oe=Bf(F=>{let X=ee;if(!X)return;let pe=f.flatMap(Pe=>Pe.data.interactions.map((ht,Ye)=>({item:Pe,index:Ye,gain:ho(ht,F)}))).sort((Pe,ht)=>ht.gain-Pe.gain)[0];if(!pe||pe.gain<=0)return Ie("Uygun e\u015Fya yok.");X.hold=performance.now()+15e3,qi(X,pe.item,pe.index,!0)});Oe(ee.record.needs);function Wi(F,X){let ae=F.route[0]||F.record.cell,pe=xh(Ke(F),ae,X);return pe.length?(F.route=F.route.length?pe:pe.slice(1),H=!0,F!==ee||(A.position.set(X[0]+.5,.065,X[1]+.5),A.visible=!0,S.visible=!1),!0):!1}let Ai=F=>{for(let X=F;X;X=X.parent)if(!X.visible)return!1;return!0};function xr(F){for(let X=F;X;X=X.parent)for(let ae of Ae)if(ae.rig.actor===X)return ae}function vi(F){let X=ee;if(!X)return;let ae=ce(F),pe=x.intersectObjects(Ae.map(Pt=>Pt.rig.actor),!0).find(Pt=>Ai(Pt.object)),Pe=pe&&xr(pe.object);if(Pe){Pe!==X&&kt(Pe);return}let Ye=x.intersectObjects(f.map(Pt=>Pt.model),!0)[0]?.object;for(;Ye&&Ye.parent!==s;)Ye=Ye.parent;let Dt=f.find(Pt=>Pt.model===Ye)??(ae&&f.find(Pt=>ae[0]>=Pt.x&&ae[0]<Pt.x+Pt.w&&ae[1]>=Pt.z&&ae[1]<Pt.z+Pt.d));if(!Dt){if(!ae)return;if(!v.isWalkableAt(...ae)||Ct(X,ae)||(X.hold=performance.now()+15e3,!Wi(X,ae)))return Ie("Bu kareye yol yok.");Je(X),Ee=void 0,oe.hidden=!0;return}if(X.hold=performance.now()+15e3,Dt.data.interactions.length<=1)return qi(X,Dt,0,!0);Je(X),X.route=X.route.slice(0,1),A.visible=!1,Ee=Dt,oe.replaceChildren(),oe.hidden=!1,Yr.textContent=Dt.data.name,Dt.data.interactions.forEach((Pt,en)=>{let dn=document.createElement("button");dn.textContent=Pt.action+" \xB7 "+Pt.duration+" sn",dn.onclick=()=>qi(X,Dt,en,!0),oe.append(dn)}),_e()}function br(F){let ae=x.intersectObjects(f.map(pe=>pe.model),!0)[0]?.object;for(;ae&&ae.parent!==s;)ae=ae.parent;return f.find(pe=>pe.model===ae)}async function Xi(F){let X=ce(F),ae=br(F);if(E==="erase"&&ae){Wg(s,ae),f.splice(f.indexOf(ae),1),Ut(),J(),Ie(ae.data.name+" kald\u0131r\u0131ld\u0131.");return}if(E==="move"){if(ae){k=ae,Ie(ae.data.name+" se\xE7ildi.",1100);return}if(!k||!X)return;let Pe=Gc(k,X);Ge(k,Pe.x,Pe.z);return}if(E==="place"&&X){let Pe=et.find(dn=>dn.id===R);if(!Pe)return;let[ht,Ye]=Pe.size,Dt=Gc({x:0,z:0,w:ht,d:Ye},X);if(!Xs(Dt,Qe(),d())){Ie("Buraya yerle\u015Ftirilemez.");return}let Pt=Pe.id+"-"+Math.random().toString(36).slice(2,8),en=await Xg(s,et,Pe,Dt.x,Dt.z,0,Pt);f.push(en),Ut(),J(),Ie(Pe.name+" yerle\u015Ftirildi.");return}if(!X)return;let pe=X;if(E==="wall"){if(!fg(l.structure,pe,l.lotW,l.lotD)){Ie("Duvar de\u011Fi\u015Ftirilemedi.");return}Ut(),h.sync(),J();return}if(E==="window"){_h(l.structure,pe,"window",l.lotW,l.lotD)?(Ut(),h.sync(),J()):Ie("Buraya pencere konamaz.");return}if(E==="door"){_h(l.structure,pe,"door",l.lotW,l.lotD)?(Ut(),h.sync(),J()):Ie("Buraya kap\u0131 konamaz.");return}if(E==="floor"){zg(l,pe,I),h.sync(),J();return}if(E==="paint"){let Pe=pe[0]+","+pe[1];if(!l.structure.walls.has(Pe)){Ie("\xD6nce duvar olmal\u0131.");return}Hg(l,pe,W),h.sync(),J()}}function qi(F,X,ae,pe=!1){let Pe=F===ee,ht=Bt.get(X);if(ht&&ht!==F){if(!pe)return!1;Je(ht),ht.route=ht.route.slice(0,1)}if(!X.data.interactions.length)return Pe&&Ie(X.data.name),!1;let{x:Ye,z:Dt,w:Pt,d:en}=X,dn=[];for(let Xt=Ye;Xt<Ye+Pt;Xt++)dn.push([Xt,Dt-1],[Xt,Dt+en]);for(let Xt=Dt;Xt<Dt+en;Xt++)dn.push([Ye-1,Xt],[Ye+Pt,Xt]);let[Lt,Mn]=F.route[0]||F.record.cell,zn=([Xt,An])=>{let Ki=X.data.model==="fridge",Ko=Ki?Xt===Ye+Pt:An===Dt+en,Zr=Ki&&An===Dt;return Math.hypot(Xt-Lt,An-Mn)+(Ko?0:2*Kn)+(Zr?Kn:0)};if(!dn.sort((Xt,An)=>zn(Xt)-zn(An)).some(Xt=>v.isWalkableAt(...Xt)&&!Ct(F,Xt)&&Wi(F,Xt)))return Pe&&Ie("Yol yok."),!1;let Jt=X.data.interactions[ae];return Je(F),Bt.set(X,F),F.pending={item:X,index:ae,remaining:Jt.duration},Pe&&(Ee=void 0,oe.hidden=!0,de.max=Jt.duration,de.value=0,Yr.textContent=X.data.name+" \xB7 "+Jt.action+(F.route.length?" \u2026":""),_e()),!0}function Qs(F,X){let ae=F.pending;if(!ae)return;ae.remaining-=X;let pe=ae.item.data.interactions[ae.index],Pe=F===ee;if(ae.remaining>0){let ht=pe.duration-ae.remaining;Pe&&(de.hidden=!1,A.visible=!1,de.value=ht),Rg(F.rig,ae.item,pe.animation,ht,ae.remaining),H=!0;let Ye=pe.action+" \xB7 "+Math.ceil(ae.remaining)+" sn";Pe&&Yr.textContent!==Ye&&(Yr.textContent=Ye);return}Uf(F.record.needs,pe),Je(F),Pe&&(Oe(F.record.needs),Yr.textContent="\u2713 "+pe.action),J()}sf.onclick=()=>{let F=Ae.flatMap(ae=>[ae.record.cell,ae.route[0]].filter(pe=>!!pe)),X=gg(l.lotW,l.lotD,f,F);if(!X)return Ie("Yeni d\xFCzen i\xE7in tekrar dene.");X.forEach((ae,pe)=>{Object.assign(f[pe],ae),B(f[pe])}),Ut();for(let ae of Ae)Je(ae),ae.route=ae.route.slice(0,1);Ee=void 0,oe.hidden=!0,H=!0,A.visible=S.visible=!1,_e(),J(),Ie("Mobilyalar ta\u015F\u0131nd\u0131.")};function yi(F,X){let{actor:ae,body:pe,legs:Pe,arms:ht}=F.rig,Ye=F.route;if(Ye.length){let[Pt,en]=Ye[0];if(!v.isWalkableAt(Pt,en)||Ae.some(Xt=>Xt!==F&&Xt.record.cell[0]===Pt&&Xt.record.cell[1]===en)){let Xt=xh(Ke(F),F.record.cell,Ye[Ye.length-1]);Xt.length?F.route=Xt.slice(1):sn(F,"Yol kapand\u0131.");return}let dn=Pt+.5-ae.position.x,Lt=en+.5-ae.position.z,Mn=Math.hypot(dn,Lt),zn=Math.min(Mn,X*4),Jt=Math.atan2(dn,Lt)-ae.rotation.y;ae.rotation.y+=Math.atan2(Math.sin(Jt),Math.cos(Jt))*(1-Math.exp(-19*X)),zn>=Mn?(ae.position.set(Pt+.5,.05,en+.5),F.record.cell=Ye.shift()):(ae.position.x+=zn*dn/Mn,ae.position.z+=zn*Lt/Mn),F.phase+=zn*4.2,H=!0}let Dt=F.route.length?Math.sin(F.phase)*.55:0;Pe[0].rotation.x=ht[1].rotation.x=Dt,Pe[1].rotation.x=ht[0].rotation.x=-Dt,pe.position.y=Math.abs(Dt)*.11}function L(F,X){let ae=Ae.flatMap(Ye=>[Ye.record.cell,Ye.route.at(-1)].filter(Dt=>!!Dt)),pe=Ae.length<qc?gh((Ye,Dt)=>v.isWalkableAt(Ye,Dt),ae):void 0;if(!pe)return Ie("Oda dolu.");let Pe={name:mh(F,"Sakin "+(Ae.length+1)),look:Xc(X),needs:uo(),cell:pe,createdAt:Date.now()},ht=Rt(Pe);Ae.push(ht),kt(ht),vt(),Ie(Pe.name+" odaya kat\u0131ld\u0131.")}function Z(){let F=ee;!F||Ae.length<=1||(Je(F),s.remove(F.rig.actor),F.tag.dispose(),Ae.splice(Ae.indexOf(F),1),ee=void 0,kt(Ae[0]),vt(),Ie(F.record.name+" silindi."))}async function ie(){tt=!0,clearTimeout(_t);try{await i.clear()}catch(F){return console.error(F),tt=!1,Ie("S\u0131f\u0131rlanamad\u0131.")}location.reload()}let re;function ne(F){if(O=F,!F)k=void 0,q.visible=!1,jr.textContent=of;else{Ee=void 0,oe.hidden=!0,A.visible=!1;for(let X of Ae)Je(X),X.route=X.route.slice(0,1);jr.textContent=Fw}sf.disabled=F,_e(),re.refresh(),H=!0}let Xe=jg({status:()=>({count:Ae.length,max:qc,persistent:i.persistent}),create:()=>Ue.open(),remove:Z,reset:()=>void ie()});re=$g({isActive:()=>O,setActive:F=>{F&&Xe.close(),ne(F)},tool:()=>E,setTool:F=>{E=F,re.refresh()},catalog:()=>et,placeId:()=>R,setPlaceId:F=>{R=F},floorId:()=>I,setFloorId:F=>{I=F},wallId:()=>W,setWallId:F=>{W=F},roof:()=>l.roof,setRoof:F=>{l.roof=F,h.sync(),J(),re.refresh()},fence:()=>l.fence,toggleFence:()=>{l.fence=!l.fence,h.sync(),J(),re.refresh()},expandLot:()=>{if(!Bg(l))return Ie("Maksimum parsel boyutu.");h.sync(),Ut(),J(),Ie("Parsel geni\u015Fletildi.")},applyParcel:async F=>{if(F===l.parcelId)return;let X=Fg(F,et);Object.assign(l,X),xt(),await vt(),location.reload()}}),document.querySelector("#build-rotate").onclick=()=>{k&&Gt(k)};let Ue=Jg({suggestName:()=>"Sakin "+(Ae.length+1),save:L});jr.textContent=of,sf.disabled=!1,Fe(ot);let qe=performance.now();document.addEventListener("visibilitychange",()=>{if(document.hidden){$e=Date.now(),vt();return}let F=ph($e);$e=0,qe=performance.now();for(let X of Ae)fa(X.record.needs,F);ee&&Oe(ee.record.needs),H=!0,Fe(F)}),window.addEventListener("pagehide",()=>void vt()),setInterval(()=>{document.hidden||vt()},3e3);let pt=0,Et=-1,gt=0,Mt=F=>{let X=F.pending;return!!X&&!F.route.length&&X.item.data.interactions[X.index].animation==="sleep"};function Zt(F){if(document.hidden){qe=F,requestAnimationFrame(Zt);return}let X=Math.max(0,(F-qe)/1e3),ae=Math.min(.05,X),pe=r?0:n;pt+=X;let Pe=pe>0&&Ae.some(Mt);if(Pe!==Te&&(Te=Pe,Re()),t=Mg(t,X,pe,Te),pe>0&&!O){Be(F);for(let ht of Ae)fa(ht.record.needs,X*pe),yi(ht,ae*pe),ht.route.length||Qs(ht,X*pe)}if(pt>=.2&&ee&&(Oe(ee.record.needs),pt=0),je(),Math.abs(t-Et)>=5&&F-gt>120&&(Et=t,gt=F,dt(h.update(t)),H=!0),qe=F,H||pe>0&&Ae.some(ht=>ht.route.length)){let ht=ee;ht&&(C.position.set(ht.rig.actor.position.x,.06,ht.rig.actor.position.z),A.scale.setScalar(ht.route.length?.94+.07*Math.sin(F*.006):1)),a.render(s,o),H=!1}requestAnimationFrame(Zt)}document.querySelector("#menu-button").hidden=!1,document.querySelector("#decorate-toggle").hidden=!1,document.querySelector("#time").hidden=!1,Re(),je(),Zt(qe)}kw().catch(i=>{console.error(i),jr.textContent="Oda y\xFCklenemedi."});})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2023 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
