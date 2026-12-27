"use strict";(()=>{var vv=Object.create;var Bl=Object.defineProperty;var yv=Object.getOwnPropertyDescriptor;var _v=Object.getOwnPropertyNames;var xv=Object.getPrototypeOf,bv=Object.prototype.hasOwnProperty;var Mv=(i,e,t)=>e in i?Bl(i,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[e]=t;var Ff=(i,e)=>()=>(i&&(e=i(i=0)),e);var un=(i,e)=>()=>(e||i((e={exports:{}}).exports,e),e.exports);var Sv=(i,e,t,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let r of _v(e))!bv.call(i,r)&&r!==t&&Bl(i,r,{get:()=>e[r],enumerable:!(n=yv(e,r))||n.enumerable});return i};var Bf=(i,e,t)=>(t=i!=null?vv(xv(i)):{},Sv(e||!i||!i.__esModule?Bl(t,"default",{value:i,enumerable:!0}):t,i));var Dr=(i,e,t)=>Mv(i,typeof e!="symbol"?e+"":e,t);var lt,_e=Ff(()=>{lt={}});var $e,xe=Ff(()=>{$e=[{id:"fridge",name:"Buzdolab\u0131",position:[1,3],size:[2,2],model:"fridge",price:150,interactions:[{action:"Yemek ye",duration:3,hunger:45,bladder:-8,animation:"eat"}]},{id:"phone",name:"Telefon",position:[12,6],size:[1,1],model:"phone",price:150,interactions:[{action:"Arkada\u015F\u0131n\u0131 ara",duration:3,social:40,fun:8,animation:"call"}]},{id:"plant",name:"Bitki",price:45,size:[2,2],position:[1,11],model:"plant",interactions:[{action:"Sula",duration:2,happiness:5,animation:"water"}]},{id:"shelf",name:"Kitapl\u0131k",price:210,size:[3,1],position:[12,1],model:"shelf",interactions:[{action:"Kitap oku",duration:2,fun:35,animation:"read"}]},{id:"sink",name:"Lavabo",position:[5,1],size:[2,1],model:"sink",price:150,interactions:[{action:"Y\u0131kan",duration:3,hygiene:45,animation:"wash"}]},{id:"sofa",name:"Kanepe",price:350,size:[4,2],position:[5,4],model:"sofa",interactions:[{action:"Otur",duration:4,energy:20,animation:"sit"},{action:"Uyu",animation:"sleep",duration:9,energy:65,hunger:-5}]},{id:"stool",name:"Puf",price:80,size:[2,2],position:[11,10],model:"stool",interactions:[{action:"Mola ver",duration:2,energy:5,animation:"sit"}]},{id:"table",name:"Sehpa",price:95,size:[3,2],position:[6,8],model:"table",interactions:[{action:"Dergi oku",duration:2,happiness:4,animation:"read"}]},{id:"toilet",name:"Tuvalet",position:[9,1],size:[1,2],model:"toilet",price:150,interactions:[{action:"Tuvaleti kullan",duration:3,bladder:80,hygiene:-5,animation:"sit"}]}]});var im=un((nm,Zo)=>{_e();xe();(function(){var i,e,t,n,r,s,o,a,c,u,f,d,m,v,b;t=Math.floor,u=Math.min,e=function(x,y){return x<y?-1:x>y?1:0},c=function(x,y,g,E,S){var C;if(g==null&&(g=0),S==null&&(S=e),g<0)throw new Error("lo must be non-negative");for(E==null&&(E=x.length);g<E;)C=t((g+E)/2),S(y,x[C])<0?E=C:g=C+1;return[].splice.apply(x,[g,g-g].concat(y)),y},s=function(x,y,g){return g==null&&(g=e),x.push(y),v(x,0,x.length-1,g)},r=function(x,y){var g,E;return y==null&&(y=e),g=x.pop(),x.length?(E=x[0],x[0]=g,b(x,0,y)):E=g,E},a=function(x,y,g){var E;return g==null&&(g=e),E=x[0],x[0]=y,b(x,0,g),E},o=function(x,y,g){var E;return g==null&&(g=e),x.length&&g(x[0],y)<0&&(E=[x[0],y],y=E[0],x[0]=E[1],b(x,0,g)),y},n=function(x,y){var g,E,S,C,B,U,R,z;for(y==null&&(y=e),U=(function(){z=[];for(var A=0,P=t(x.length/2);0<=P?A<P:A>P;0<=P?A++:A--)z.push(A);return z}).apply(this).reverse(),R=[],E=0,C=U.length;E<C;E++)g=U[E],R.push(b(x,g,y));return R},m=function(x,y,g){var E;if(g==null&&(g=e),E=x.indexOf(y),E!==-1)return v(x,0,E,g),b(x,E,g)},f=function(x,y,g){var E,S,C,B,U;if(g==null&&(g=e),S=x.slice(0,y),!S.length)return S;for(n(S,g),U=x.slice(y),C=0,B=U.length;C<B;C++)E=U[C],o(S,E,g);return S.sort(g).reverse()},d=function(x,y,g){var E,S,C,B,U,R,z,A,P,X;if(g==null&&(g=e),y*10<=x.length){if(B=x.slice(0,y).sort(g),!B.length)return B;for(C=B[B.length-1],A=x.slice(y),U=0,z=A.length;U<z;U++)E=A[U],g(E,C)<0&&(c(B,E,0,null,g),B.pop(),C=B[B.length-1]);return B}for(n(x,g),X=[],S=R=0,P=u(y,x.length);0<=P?R<P:R>P;S=0<=P?++R:--R)X.push(r(x,g));return X},v=function(x,y,g,E){var S,C,B;for(E==null&&(E=e),S=x[g];g>y;){if(B=g-1>>1,C=x[B],E(S,C)<0){x[g]=C,g=B;continue}break}return x[g]=S},b=function(x,y,g){var E,S,C,B,U;for(g==null&&(g=e),S=x.length,U=y,C=x[y],E=2*y+1;E<S;)B=E+1,B<S&&!(g(x[E],x[B])<0)&&(E=B),x[y]=x[E],y=E,E=2*y+1;return x[y]=C,v(x,U,y,g)},i=(function(){x.push=s,x.pop=r,x.replace=a,x.pushpop=o,x.heapify=n,x.updateItem=m,x.nlargest=f,x.nsmallest=d;function x(y){this.cmp=y??e,this.nodes=[]}return x.prototype.push=function(y){return s(this.nodes,y,this.cmp)},x.prototype.pop=function(){return r(this.nodes,this.cmp)},x.prototype.peek=function(){return this.nodes[0]},x.prototype.contains=function(y){return this.nodes.indexOf(y)!==-1},x.prototype.replace=function(y){return a(this.nodes,y,this.cmp)},x.prototype.pushpop=function(y){return o(this.nodes,y,this.cmp)},x.prototype.heapify=function(){return n(this.nodes,this.cmp)},x.prototype.updateItem=function(y){return m(this.nodes,y,this.cmp)},x.prototype.clear=function(){return this.nodes=[]},x.prototype.empty=function(){return this.nodes.length===0},x.prototype.size=function(){return this.nodes.length},x.prototype.clone=function(){var y;return y=new x,y.nodes=this.nodes.slice(0),y},x.prototype.toArray=function(){return this.nodes.slice(0)},x.prototype.insert=x.prototype.push,x.prototype.top=x.prototype.peek,x.prototype.front=x.prototype.peek,x.prototype.has=x.prototype.contains,x.prototype.copy=x.prototype.clone,x})(),typeof Zo<"u"&&Zo!==null&&Zo.exports?Zo.exports=i:window.Heap=i}).call(nm)});var Jo=un((fE,rm)=>{_e();xe();rm.exports=im()});var Fc=un((mE,sm)=>{_e();xe();function KS(i,e,t){this.x=i,this.y=e,this.walkable=t===void 0?!0:t}sm.exports=KS});var jn=un((yE,om)=>{_e();xe();var YS={Always:1,Never:2,IfAtMostOneObstacle:3,OnlyWhenNoObstacles:4};om.exports=YS});var lm=un((bE,cm)=>{_e();xe();var am=Fc(),Bc=jn();function Qi(i,e,t){var n;typeof i!="object"?n=i:(e=i.length,n=i[0].length,t=i),this.width=n,this.height=e,this.nodes=this._buildNodes(n,e,t)}Qi.prototype._buildNodes=function(i,e,t){var n,r,s=new Array(e);for(n=0;n<e;++n)for(s[n]=new Array(i),r=0;r<i;++r)s[n][r]=new am(r,n);if(t===void 0)return s;if(t.length!==e||t[0].length!==i)throw new Error("Matrix size does not fit");for(n=0;n<e;++n)for(r=0;r<i;++r)t[n][r]&&(s[n][r].walkable=!1);return s};Qi.prototype.getNodeAt=function(i,e){return this.nodes[e][i]};Qi.prototype.isWalkableAt=function(i,e){return this.isInside(i,e)&&this.nodes[e][i].walkable};Qi.prototype.isInside=function(i,e){return i>=0&&i<this.width&&e>=0&&e<this.height};Qi.prototype.setWalkableAt=function(i,e,t){this.nodes[e][i].walkable=t};Qi.prototype.getNeighbors=function(i,e){var t=i.x,n=i.y,r=[],s=!1,o=!1,a=!1,c=!1,u=!1,f=!1,d=!1,m=!1,v=this.nodes;if(this.isWalkableAt(t,n-1)&&(r.push(v[n-1][t]),s=!0),this.isWalkableAt(t+1,n)&&(r.push(v[n][t+1]),a=!0),this.isWalkableAt(t,n+1)&&(r.push(v[n+1][t]),u=!0),this.isWalkableAt(t-1,n)&&(r.push(v[n][t-1]),d=!0),e===Bc.Never)return r;if(e===Bc.OnlyWhenNoObstacles)o=d&&s,c=s&&a,f=a&&u,m=u&&d;else if(e===Bc.IfAtMostOneObstacle)o=d||s,c=s||a,f=a||u,m=u||d;else if(e===Bc.Always)o=!0,c=!0,f=!0,m=!0;else throw new Error("Incorrect value of diagonalMovement");return o&&this.isWalkableAt(t-1,n-1)&&r.push(v[n-1][t-1]),c&&this.isWalkableAt(t+1,n-1)&&r.push(v[n-1][t+1]),f&&this.isWalkableAt(t+1,n+1)&&r.push(v[n+1][t+1]),m&&this.isWalkableAt(t-1,n+1)&&r.push(v[n+1][t-1]),r};Qi.prototype.clone=function(){var i,e,t=this.width,n=this.height,r=this.nodes,s=new Qi(t,n),o=new Array(n);for(i=0;i<n;++i)for(o[i]=new Array(t),e=0;e<t;++e)o[i][e]=new am(e,i,r[i][e].walkable);return s.nodes=o,s};cm.exports=Qi});var wr=un(Sr=>{_e();xe();function lh(i){for(var e=[[i.x,i.y]];i.parent;)i=i.parent,e.push([i.x,i.y]);return e.reverse()}Sr.backtrace=lh;function jS(i,e){var t=lh(i),n=lh(e);return t.concat(n.reverse())}Sr.biBacktrace=jS;function ZS(i){var e,t=0,n,r,s,o;for(e=1;e<i.length;++e)n=i[e-1],r=i[e],s=n[0]-r[0],o=n[1]-r[1],t+=Math.sqrt(s*s+o*o);return t}Sr.pathLength=ZS;function uh(i,e,t,n){var r=Math.abs,s=[],o,a,c,u,f,d;for(c=r(t-i),u=r(n-e),o=i<t?1:-1,a=e<n?1:-1,f=c-u;s.push([i,e]),!(i===t&&e===n);)d=2*f,d>-u&&(f=f-u,i=i+o),d<c&&(f=f+c,e=e+a);return s}Sr.interpolate=uh;function JS(i){var e=[],t=i.length,n,r,s,o,a,c;if(t<2)return e;for(a=0;a<t-1;++a)for(n=i[a],r=i[a+1],s=uh(n[0],n[1],r[0],r[1]),o=s.length,c=0;c<o-1;++c)e.push(s[c]);return e.push(i[t-1]),e}Sr.expandPath=JS;function $S(i,e){var t=e.length,n=e[0][0],r=e[0][1],s=e[t-1][0],o=e[t-1][1],a,c,u,f,d,m,v,b,x,y,g;for(a=n,c=r,d=[[a,c]],m=2;m<t;++m){for(b=e[m],u=b[0],f=b[1],x=uh(a,c,u,f),g=!1,v=1;v<x.length;++v)if(y=x[v],!i.isWalkableAt(y[0],y[1])){g=!0;break}g&&(lastValidCoord=e[m-1],d.push(lastValidCoord),a=lastValidCoord[0],c=lastValidCoord[1])}return d.push([s,o]),d}Sr.smoothenPath=$S;function QS(i){if(i.length<3)return i;var e=[],t=i[0][0],n=i[0][1],r=i[1][0],s=i[1][1],o=r-t,a=s-n,c,u,f,d,m,v;for(m=Math.sqrt(o*o+a*a),o/=m,a/=m,e.push([t,n]),v=2;v<i.length;v++)c=r,u=s,f=o,d=a,r=i[v][0],s=i[v][1],o=r-c,a=s-u,m=Math.sqrt(o*o+a*a),o/=m,a/=m,(o!==f||a!==d)&&e.push([c,u]);return e.push([r,s]),e}Sr.compressPath=QS});var Ks=un((TE,um)=>{_e();xe();um.exports={manhattan:function(i,e){return i+e},euclidean:function(i,e){return Math.sqrt(i*i+e*e)},octile:function(i,e){var t=Math.SQRT2-1;return i<e?t*i+e:t*e+i},chebyshev:function(i,e){return Math.max(i,e)}}});var zc=un((PE,fm)=>{_e();xe();var ew=Jo(),tw=wr(),hh=Ks(),kc=jn();function hm(i){i=i||{},this.allowDiagonal=i.allowDiagonal,this.dontCrossCorners=i.dontCrossCorners,this.heuristic=i.heuristic||hh.manhattan,this.weight=i.weight||1,this.diagonalMovement=i.diagonalMovement,this.diagonalMovement||(this.allowDiagonal?this.dontCrossCorners?this.diagonalMovement=kc.OnlyWhenNoObstacles:this.diagonalMovement=kc.IfAtMostOneObstacle:this.diagonalMovement=kc.Never),this.diagonalMovement===kc.Never?this.heuristic=i.heuristic||hh.manhattan:this.heuristic=i.heuristic||hh.octile}hm.prototype.findPath=function(i,e,t,n,r){var s=new ew(function(B,U){return B.f-U.f}),o=r.getNodeAt(i,e),a=r.getNodeAt(t,n),c=this.heuristic,u=this.diagonalMovement,f=this.weight,d=Math.abs,m=Math.SQRT2,v,b,x,y,g,E,S,C;for(o.g=0,o.f=0,s.push(o),o.opened=!0;!s.empty();){if(v=s.pop(),v.closed=!0,v===a)return tw.backtrace(a);for(b=r.getNeighbors(v,u),y=0,g=b.length;y<g;++y)x=b[y],!x.closed&&(E=x.x,S=x.y,C=v.g+(E-v.x===0||S-v.y===0?1:m),(!x.opened||C<x.g)&&(x.g=C,x.h=x.h||f*c(d(E-t),d(S-n)),x.f=x.g+x.h,x.parent=v,x.opened?s.updateItem(x):(s.push(x),x.opened=!0)))}return[]};fm.exports=hm});var mm=un((DE,pm)=>{_e();xe();var dm=zc();function Hc(i){dm.call(this,i);var e=this.heuristic;this.heuristic=function(t,n){return e(t,n)*1e6}}Hc.prototype=new dm;Hc.prototype.constructor=Hc;pm.exports=Hc});var ym=un((UE,vm)=>{_e();xe();var nw=wr(),fh=jn();function gm(i){i=i||{},this.allowDiagonal=i.allowDiagonal,this.dontCrossCorners=i.dontCrossCorners,this.diagonalMovement=i.diagonalMovement,this.diagonalMovement||(this.allowDiagonal?this.dontCrossCorners?this.diagonalMovement=fh.OnlyWhenNoObstacles:this.diagonalMovement=fh.IfAtMostOneObstacle:this.diagonalMovement=fh.Never)}gm.prototype.findPath=function(i,e,t,n,r){var s=[],o=this.diagonalMovement,a=r.getNodeAt(i,e),c=r.getNodeAt(t,n),u,f,d,m,v;for(s.push(a),a.opened=!0;s.length;){if(d=s.shift(),d.closed=!0,d===c)return nw.backtrace(c);for(u=r.getNeighbors(d,o),m=0,v=u.length;m<v;++m)f=u[m],!(f.closed||f.opened)&&(s.push(f),f.opened=!0,f.parent=d)}return[]};vm.exports=gm});var bm=un((kE,xm)=>{_e();xe();var _m=zc();function Vc(i){_m.call(this,i),this.heuristic=function(e,t){return 0}}Vc.prototype=new _m;Vc.prototype.constructor=Vc;xm.exports=Vc});var Wc=un((VE,Em)=>{_e();xe();var Mm=Jo(),Sm=wr(),dh=Ks(),Gc=jn();function wm(i){i=i||{},this.allowDiagonal=i.allowDiagonal,this.dontCrossCorners=i.dontCrossCorners,this.diagonalMovement=i.diagonalMovement,this.heuristic=i.heuristic||dh.manhattan,this.weight=i.weight||1,this.diagonalMovement||(this.allowDiagonal?this.dontCrossCorners?this.diagonalMovement=Gc.OnlyWhenNoObstacles:this.diagonalMovement=Gc.IfAtMostOneObstacle:this.diagonalMovement=Gc.Never),this.diagonalMovement===Gc.Never?this.heuristic=i.heuristic||dh.manhattan:this.heuristic=i.heuristic||dh.octile}wm.prototype.findPath=function(i,e,t,n,r){var s=function(A,P){return A.f-P.f},o=new Mm(s),a=new Mm(s),c=r.getNodeAt(i,e),u=r.getNodeAt(t,n),f=this.heuristic,d=this.diagonalMovement,m=this.weight,v=Math.abs,b=Math.SQRT2,x,y,g,E,S,C,B,U,R=1,z=2;for(c.g=0,c.f=0,o.push(c),c.opened=R,u.g=0,u.f=0,a.push(u),u.opened=z;!o.empty()&&!a.empty();){for(x=o.pop(),x.closed=!0,y=r.getNeighbors(x,d),E=0,S=y.length;E<S;++E)if(g=y[E],!g.closed){if(g.opened===z)return Sm.biBacktrace(x,g);C=g.x,B=g.y,U=x.g+(C-x.x===0||B-x.y===0?1:b),(!g.opened||U<g.g)&&(g.g=U,g.h=g.h||m*f(v(C-t),v(B-n)),g.f=g.g+g.h,g.parent=x,g.opened?o.updateItem(g):(o.push(g),g.opened=R))}for(x=a.pop(),x.closed=!0,y=r.getNeighbors(x,d),E=0,S=y.length;E<S;++E)if(g=y[E],!g.closed){if(g.opened===R)return Sm.biBacktrace(g,x);C=g.x,B=g.y,U=x.g+(C-x.x===0||B-x.y===0?1:b),(!g.opened||U<g.g)&&(g.g=U,g.h=g.h||m*f(v(C-i),v(B-e)),g.f=g.g+g.h,g.parent=x,g.opened?a.updateItem(g):(a.push(g),g.opened=z))}}return[]};Em.exports=wm});var Rm=un((XE,Tm)=>{_e();xe();var Am=Wc();function Xc(i){Am.call(this,i);var e=this.heuristic;this.heuristic=function(t,n){return e(t,n)*1e6}}Xc.prototype=new Am;Xc.prototype.constructor=Xc;Tm.exports=Xc});var Lm=un((YE,Im)=>{_e();xe();var Cm=wr(),ph=jn();function Pm(i){i=i||{},this.allowDiagonal=i.allowDiagonal,this.dontCrossCorners=i.dontCrossCorners,this.diagonalMovement=i.diagonalMovement,this.diagonalMovement||(this.allowDiagonal?this.dontCrossCorners?this.diagonalMovement=ph.OnlyWhenNoObstacles:this.diagonalMovement=ph.IfAtMostOneObstacle:this.diagonalMovement=ph.Never)}Pm.prototype.findPath=function(i,e,t,n,r){var s=r.getNodeAt(i,e),o=r.getNodeAt(t,n),a=[],c=[],u,f,d,m=this.diagonalMovement,v=0,b=1,x,y;for(a.push(s),s.opened=!0,s.by=v,c.push(o),o.opened=!0,o.by=b;a.length&&c.length;){for(d=a.shift(),d.closed=!0,u=r.getNeighbors(d,m),x=0,y=u.length;x<y;++x)if(f=u[x],!f.closed){if(f.opened){if(f.by===b)return Cm.biBacktrace(d,f);continue}a.push(f),f.parent=d,f.opened=!0,f.by=v}for(d=c.shift(),d.closed=!0,u=r.getNeighbors(d,m),x=0,y=u.length;x<y;++x)if(f=u[x],!f.closed){if(f.opened){if(f.by===v)return Cm.biBacktrace(f,d);continue}c.push(f),f.parent=d,f.opened=!0,f.by=b}}return[]};Im.exports=Pm});var Om=un((JE,Nm)=>{_e();xe();var Dm=Wc();function qc(i){Dm.call(this,i),this.heuristic=function(e,t){return 0}}qc.prototype=new Dm;qc.prototype.constructor=qc;Nm.exports=qc});var km=un((tA,Bm)=>{_e();xe();var eA=wr(),mh=Ks(),Um=Fc(),Kc=jn();function Fm(i){i=i||{},this.allowDiagonal=i.allowDiagonal,this.dontCrossCorners=i.dontCrossCorners,this.diagonalMovement=i.diagonalMovement,this.heuristic=i.heuristic||mh.manhattan,this.weight=i.weight||1,this.trackRecursion=i.trackRecursion||!1,this.timeLimit=i.timeLimit||1/0,this.diagonalMovement||(this.allowDiagonal?this.dontCrossCorners?this.diagonalMovement=Kc.OnlyWhenNoObstacles:this.diagonalMovement=Kc.IfAtMostOneObstacle:this.diagonalMovement=Kc.Never),this.diagonalMovement===Kc.Never?this.heuristic=i.heuristic||mh.manhattan:this.heuristic=i.heuristic||mh.octile}Fm.prototype.findPath=function(i,e,t,n,r){var s=0,o=new Date().getTime(),a=function(y,g){return this.heuristic(Math.abs(g.x-y.x),Math.abs(g.y-y.y))}.bind(this),c=function(y,g){return y.x===g.x||y.y===g.y?1:Math.SQRT2},u=function(y,g,E,S,C){if(s++,this.timeLimit>0&&new Date().getTime()-o>this.timeLimit*1e3)return 1/0;var B=g+a(y,d)*this.weight;if(B>E)return B;if(y==d)return S[C]=[y.x,y.y],y;var U,R,z,A,P=r.getNeighbors(y,this.diagonalMovement);for(z=0,U=1/0;A=P[z];++z){if(this.trackRecursion&&(A.retainCount=A.retainCount+1||1,A.tested!==!0&&(A.tested=!0)),R=u(A,g+c(y,A),E,S,C+1),R instanceof Um)return S[C]=[y.x,y.y],R;this.trackRecursion&&--A.retainCount===0&&(A.tested=!1),R<U&&(U=R)}return U}.bind(this),f=r.getNodeAt(i,e),d=r.getNodeAt(t,n),m=a(f,d),v,b,x;for(v=0;;++v){if(b=[],x=u(f,0,m,b,0),x===1/0)return[];if(x instanceof Um)return b;m=x}return[]};Bm.exports=Fm});var $o=un((sA,Vm)=>{_e();xe();var iw=Jo(),zm=wr(),Hm=Ks(),rA=jn();function gh(i){i=i||{},this.heuristic=i.heuristic||Hm.manhattan,this.trackJumpRecursion=i.trackJumpRecursion||!1}gh.prototype.findPath=function(i,e,t,n,r){var s=this.openList=new iw(function(u,f){return u.f-f.f}),o=this.startNode=r.getNodeAt(i,e),a=this.endNode=r.getNodeAt(t,n),c;for(this.grid=r,o.g=0,o.f=0,s.push(o),o.opened=!0;!s.empty();){if(c=s.pop(),c.closed=!0,c===a)return zm.expandPath(zm.backtrace(a));this._identifySuccessors(c)}return[]};gh.prototype._identifySuccessors=function(i){var e=this.grid,t=this.heuristic,n=this.openList,r=this.endNode.x,s=this.endNode.y,o,a,c,u,f,d=i.x,m=i.y,v,b,x,y,g,E,S,C=Math.abs,B=Math.max;for(o=this._findNeighbors(i),u=0,f=o.length;u<f;++u)if(a=o[u],c=this._jump(a[0],a[1],d,m),c){if(v=c[0],b=c[1],S=e.getNodeAt(v,b),S.closed)continue;g=Hm.octile(C(v-d),C(b-m)),E=i.g+g,(!S.opened||E<S.g)&&(S.g=E,S.h=S.h||t(C(v-r),C(b-s)),S.f=S.g+S.h,S.parent=i,S.opened?n.updateItem(S):(n.push(S),S.opened=!0))}};Vm.exports=gh});var Xm=un((cA,Wm)=>{_e();xe();var Gm=$o(),rw=jn();function Ys(i){Gm.call(this,i)}Ys.prototype=new Gm;Ys.prototype.constructor=Ys;Ys.prototype._jump=function(i,e,t,n){var r=this.grid,s=i-t,o=e-n;if(!r.isWalkableAt(i,e))return null;if(this.trackJumpRecursion===!0&&(r.getNodeAt(i,e).tested=!0),r.getNodeAt(i,e)===this.endNode)return[i,e];if(s!==0){if(r.isWalkableAt(i,e-1)&&!r.isWalkableAt(i-s,e-1)||r.isWalkableAt(i,e+1)&&!r.isWalkableAt(i-s,e+1))return[i,e]}else if(o!==0){if(r.isWalkableAt(i-1,e)&&!r.isWalkableAt(i-1,e-o)||r.isWalkableAt(i+1,e)&&!r.isWalkableAt(i+1,e-o))return[i,e];if(this._jump(i+1,e,i,e)||this._jump(i-1,e,i,e))return[i,e]}else throw new Error("Only horizontal and vertical movements are allowed");return this._jump(i+s,e+o,i,e)};Ys.prototype._findNeighbors=function(i){var e=i.parent,t=i.x,n=i.y,r=this.grid,s,o,a,c,u,f,d=[],m,v,b,x;if(e)s=e.x,o=e.y,u=(t-s)/Math.max(Math.abs(t-s),1),f=(n-o)/Math.max(Math.abs(n-o),1),u!==0?(r.isWalkableAt(t,n-1)&&d.push([t,n-1]),r.isWalkableAt(t,n+1)&&d.push([t,n+1]),r.isWalkableAt(t+u,n)&&d.push([t+u,n])):f!==0&&(r.isWalkableAt(t-1,n)&&d.push([t-1,n]),r.isWalkableAt(t+1,n)&&d.push([t+1,n]),r.isWalkableAt(t,n+f)&&d.push([t,n+f]));else for(m=r.getNeighbors(i,rw.Never),b=0,x=m.length;b<x;++b)v=m[b],d.push([v.x,v.y]);return d};Wm.exports=Ys});var Ym=un((hA,Km)=>{_e();xe();var qm=$o(),sw=jn();function js(i){qm.call(this,i)}js.prototype=new qm;js.prototype.constructor=js;js.prototype._jump=function(i,e,t,n){var r=this.grid,s=i-t,o=e-n;if(!r.isWalkableAt(i,e))return null;if(this.trackJumpRecursion===!0&&(r.getNodeAt(i,e).tested=!0),r.getNodeAt(i,e)===this.endNode)return[i,e];if(s!==0&&o!==0){if(r.isWalkableAt(i-s,e+o)&&!r.isWalkableAt(i-s,e)||r.isWalkableAt(i+s,e-o)&&!r.isWalkableAt(i,e-o))return[i,e];if(this._jump(i+s,e,i,e)||this._jump(i,e+o,i,e))return[i,e]}else if(s!==0){if(r.isWalkableAt(i+s,e+1)&&!r.isWalkableAt(i,e+1)||r.isWalkableAt(i+s,e-1)&&!r.isWalkableAt(i,e-1))return[i,e]}else if(r.isWalkableAt(i+1,e+o)&&!r.isWalkableAt(i+1,e)||r.isWalkableAt(i-1,e+o)&&!r.isWalkableAt(i-1,e))return[i,e];return this._jump(i+s,e+o,i,e)};js.prototype._findNeighbors=function(i){var e=i.parent,t=i.x,n=i.y,r=this.grid,s,o,a,c,u,f,d=[],m,v,b,x;if(e)s=e.x,o=e.y,u=(t-s)/Math.max(Math.abs(t-s),1),f=(n-o)/Math.max(Math.abs(n-o),1),u!==0&&f!==0?(r.isWalkableAt(t,n+f)&&d.push([t,n+f]),r.isWalkableAt(t+u,n)&&d.push([t+u,n]),r.isWalkableAt(t+u,n+f)&&d.push([t+u,n+f]),r.isWalkableAt(t-u,n)||d.push([t-u,n+f]),r.isWalkableAt(t,n-f)||d.push([t+u,n-f])):u===0?(r.isWalkableAt(t,n+f)&&d.push([t,n+f]),r.isWalkableAt(t+1,n)||d.push([t+1,n+f]),r.isWalkableAt(t-1,n)||d.push([t-1,n+f])):(r.isWalkableAt(t+u,n)&&d.push([t+u,n]),r.isWalkableAt(t,n+1)||d.push([t+u,n+1]),r.isWalkableAt(t,n-1)||d.push([t+u,n-1]));else for(m=r.getNeighbors(i,sw.Always),b=0,x=m.length;b<x;++b)v=m[b],d.push([v.x,v.y]);return d};Km.exports=js});var Jm=un((pA,Zm)=>{_e();xe();var jm=$o(),ow=jn();function Zs(i){jm.call(this,i)}Zs.prototype=new jm;Zs.prototype.constructor=Zs;Zs.prototype._jump=function(i,e,t,n){var r=this.grid,s=i-t,o=e-n;if(!r.isWalkableAt(i,e))return null;if(this.trackJumpRecursion===!0&&(r.getNodeAt(i,e).tested=!0),r.getNodeAt(i,e)===this.endNode)return[i,e];if(s!==0&&o!==0){if(this._jump(i+s,e,i,e)||this._jump(i,e+o,i,e))return[i,e]}else if(s!==0){if(r.isWalkableAt(i,e-1)&&!r.isWalkableAt(i-s,e-1)||r.isWalkableAt(i,e+1)&&!r.isWalkableAt(i-s,e+1))return[i,e]}else if(o!==0&&(r.isWalkableAt(i-1,e)&&!r.isWalkableAt(i-1,e-o)||r.isWalkableAt(i+1,e)&&!r.isWalkableAt(i+1,e-o)))return[i,e];return r.isWalkableAt(i+s,e)&&r.isWalkableAt(i,e+o)?this._jump(i+s,e+o,i,e):null};Zs.prototype._findNeighbors=function(i){var e=i.parent,t=i.x,n=i.y,r=this.grid,s,o,a,c,u,f,d=[],m,v,b,x;if(e)if(s=e.x,o=e.y,u=(t-s)/Math.max(Math.abs(t-s),1),f=(n-o)/Math.max(Math.abs(n-o),1),u!==0&&f!==0)r.isWalkableAt(t,n+f)&&d.push([t,n+f]),r.isWalkableAt(t+u,n)&&d.push([t+u,n]),r.isWalkableAt(t,n+f)&&r.isWalkableAt(t+u,n)&&d.push([t+u,n+f]);else{var y;if(u!==0){y=r.isWalkableAt(t+u,n);var g=r.isWalkableAt(t,n+1),E=r.isWalkableAt(t,n-1);y&&(d.push([t+u,n]),g&&d.push([t+u,n+1]),E&&d.push([t+u,n-1])),g&&d.push([t,n+1]),E&&d.push([t,n-1])}else if(f!==0){y=r.isWalkableAt(t,n+f);var S=r.isWalkableAt(t+1,n),C=r.isWalkableAt(t-1,n);y&&(d.push([t,n+f]),S&&d.push([t+1,n+f]),C&&d.push([t-1,n+f])),S&&d.push([t+1,n]),C&&d.push([t-1,n])}}else for(m=r.getNeighbors(i,ow.OnlyWhenNoObstacles),b=0,x=m.length;b<x;++b)v=m[b],d.push([v.x,v.y]);return d};Zm.exports=Zs});var eg=un((vA,Qm)=>{_e();xe();var $m=$o(),aw=jn();function Js(i){$m.call(this,i)}Js.prototype=new $m;Js.prototype.constructor=Js;Js.prototype._jump=function(i,e,t,n){var r=this.grid,s=i-t,o=e-n;if(!r.isWalkableAt(i,e))return null;if(this.trackJumpRecursion===!0&&(r.getNodeAt(i,e).tested=!0),r.getNodeAt(i,e)===this.endNode)return[i,e];if(s!==0&&o!==0){if(r.isWalkableAt(i-s,e+o)&&!r.isWalkableAt(i-s,e)||r.isWalkableAt(i+s,e-o)&&!r.isWalkableAt(i,e-o))return[i,e];if(this._jump(i+s,e,i,e)||this._jump(i,e+o,i,e))return[i,e]}else if(s!==0){if(r.isWalkableAt(i+s,e+1)&&!r.isWalkableAt(i,e+1)||r.isWalkableAt(i+s,e-1)&&!r.isWalkableAt(i,e-1))return[i,e]}else if(r.isWalkableAt(i+1,e+o)&&!r.isWalkableAt(i+1,e)||r.isWalkableAt(i-1,e+o)&&!r.isWalkableAt(i-1,e))return[i,e];return r.isWalkableAt(i+s,e)||r.isWalkableAt(i,e+o)?this._jump(i+s,e+o,i,e):null};Js.prototype._findNeighbors=function(i){var e=i.parent,t=i.x,n=i.y,r=this.grid,s,o,a,c,u,f,d=[],m,v,b,x;if(e)s=e.x,o=e.y,u=(t-s)/Math.max(Math.abs(t-s),1),f=(n-o)/Math.max(Math.abs(n-o),1),u!==0&&f!==0?(r.isWalkableAt(t,n+f)&&d.push([t,n+f]),r.isWalkableAt(t+u,n)&&d.push([t+u,n]),(r.isWalkableAt(t,n+f)||r.isWalkableAt(t+u,n))&&d.push([t+u,n+f]),!r.isWalkableAt(t-u,n)&&r.isWalkableAt(t,n+f)&&d.push([t-u,n+f]),!r.isWalkableAt(t,n-f)&&r.isWalkableAt(t+u,n)&&d.push([t+u,n-f])):u===0?r.isWalkableAt(t,n+f)&&(d.push([t,n+f]),r.isWalkableAt(t+1,n)||d.push([t+1,n+f]),r.isWalkableAt(t-1,n)||d.push([t-1,n+f])):r.isWalkableAt(t+u,n)&&(d.push([t+u,n]),r.isWalkableAt(t,n+1)||d.push([t+u,n+1]),r.isWalkableAt(t,n-1)||d.push([t+u,n-1]));else for(m=r.getNeighbors(i,aw.IfAtMostOneObstacle),b=0,x=m.length;b<x;++b)v=m[b],d.push([v.x,v.y]);return d};Qm.exports=Js});var ng=un((xA,tg)=>{_e();xe();var vh=jn(),cw=Xm(),lw=Ym(),uw=Jm(),hw=eg();function fw(i){return i=i||{},i.diagonalMovement===vh.Never?new cw(i):i.diagonalMovement===vh.Always?new lw(i):i.diagonalMovement===vh.OnlyWhenNoObstacles?new uw(i):new hw(i)}tg.exports=fw});var rg=un((SA,ig)=>{_e();xe();ig.exports={Heap:Jo(),Node:Fc(),Grid:lm(),Util:wr(),DiagonalMovement:jn(),Heuristic:Ks(),AStarFinder:zc(),BestFirstFinder:mm(),BreadthFirstFinder:ym(),DijkstraFinder:bm(),BiAStarFinder:Wc(),BiBestFirstFinder:Rm(),BiBreadthFirstFinder:Lm(),BiDijkstraFinder:Om(),IDAStarFinder:km(),JumpPointFinder:ng()}});var og=un((AA,sg)=>{_e();xe();sg.exports=rg()});var o0=un((af,cf)=>{_e();xe();(function(i,e){typeof af=="object"&&typeof cf<"u"?cf.exports=e():typeof define=="function"&&define.amd?define(e):(i=typeof globalThis<"u"?globalThis:i||self,i.Dexie=e())})(af,(function(){"use strict";var i=function(l,h){return i=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(p,_){p.__proto__=_}||function(p,_){for(var M in _)Object.prototype.hasOwnProperty.call(_,M)&&(p[M]=_[M])},i(l,h)};function e(l,h){if(typeof h!="function"&&h!==null)throw new TypeError("Class extends value "+String(h)+" is not a constructor or null");i(l,h);function p(){this.constructor=l}l.prototype=h===null?Object.create(h):(p.prototype=h.prototype,new p)}var t=function(){return t=Object.assign||function(h){for(var p,_=1,M=arguments.length;_<M;_++){p=arguments[_];for(var w in p)Object.prototype.hasOwnProperty.call(p,w)&&(h[w]=p[w])}return h},t.apply(this,arguments)};function n(l,h,p){if(p||arguments.length===2)for(var _=0,M=h.length,w;_<M;_++)(w||!(_ in h))&&(w||(w=Array.prototype.slice.call(h,0,_)),w[_]=h[_]);return l.concat(w||Array.prototype.slice.call(h))}typeof SuppressedError=="function"&&SuppressedError;var r=typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:global,s=Object.keys,o=Array.isArray;typeof Promise<"u"&&!r.Promise&&(r.Promise=Promise);function a(l,h){return typeof h!="object"||s(h).forEach(function(p){l[p]=h[p]}),l}var c=Object.getPrototypeOf,u={}.hasOwnProperty;function f(l,h){return u.call(l,h)}function d(l,h){typeof h=="function"&&(h=h(c(l))),(typeof Reflect>"u"?s:Reflect.ownKeys)(h).forEach(function(p){v(l,p,h[p])})}var m=Object.defineProperty;function v(l,h,p,_){m(l,h,a(p&&f(p,"get")&&typeof p.get=="function"?{get:p.get,set:p.set,configurable:!0}:{value:p,configurable:!0,writable:!0},_))}function b(l){return{from:function(h){return l.prototype=Object.create(h.prototype),v(l.prototype,"constructor",l),{extend:d.bind(null,l.prototype)}}}}var x=Object.getOwnPropertyDescriptor;function y(l,h){var p=x(l,h),_;return p||(_=c(l))&&y(_,h)}var g=[].slice;function E(l,h,p){return g.call(l,h,p)}function S(l,h){return h(l)}function C(l){if(!l)throw new Error("Assertion Failed")}function B(l){r.setImmediate?setImmediate(l):setTimeout(l,0)}function U(l,h){return l.reduce(function(p,_,M){var w=h(_,M);return w&&(p[w[0]]=w[1]),p},{})}function R(l,h){if(typeof h=="string"&&f(l,h))return l[h];if(!h)return l;if(typeof h!="string"){for(var p=[],_=0,M=h.length;_<M;++_){var w=R(l,h[_]);p.push(w)}return p}var T=h.indexOf(".");if(T!==-1){var N=l[h.substr(0,T)];return N==null?void 0:R(N,h.substr(T+1))}}function z(l,h,p){if(!(!l||h===void 0)&&!("isFrozen"in Object&&Object.isFrozen(l)))if(typeof h!="string"&&"length"in h){C(typeof p!="string"&&"length"in p);for(var _=0,M=h.length;_<M;++_)z(l,h[_],p[_])}else{var w=h.indexOf(".");if(w!==-1){var T=h.substr(0,w),N=h.substr(w+1);if(N==="")p===void 0?o(l)&&!isNaN(parseInt(T))?l.splice(T,1):delete l[T]:l[T]=p;else{var O=l[T];if(!O||!f(l,T)){if(p===void 0)return;O=l[T]={}}z(O,N,p)}}else p===void 0?o(l)&&!isNaN(parseInt(h))?l.splice(h,1):delete l[h]:l[h]=p}}function A(l,h){typeof h=="string"?z(l,h,void 0):"length"in h&&[].map.call(h,function(p){z(l,p,void 0)})}function P(l){var h={};for(var p in l)f(l,p)&&(h[p]=l[p]);return h}var X=[].concat;function re(l){return X.apply([],l)}var we="BigUint64Array,BigInt64Array,Array,Boolean,String,Date,RegExp,Blob,File,FileList,FileSystemFileHandle,FileSystemDirectoryHandle,ArrayBuffer,DataView,Uint8ClampedArray,ImageBitmap,ImageData,Map,Set,CryptoKey".split(",").concat(re([8,16,32,64].map(function(l){return["Int","Uint","Float"].map(function(h){return h+l+"Array"})}))).filter(function(l){return r[l]}),G=new Set(we.map(function(l){return r[l]}));function $(l){var h={};for(var p in l)if(f(l,p)){var _=l[p];h[p]=!_||typeof _!="object"||G.has(_.constructor)?_:$(_)}return h}var Z=null;function W(l){Z=new WeakMap;var h=ee(l);return Z=null,h}function ee(l){if(!l||typeof l!="object")return l;var h=Z.get(l);if(h)return h;if(o(l)){h=[],Z.set(l,h);for(var p=0,_=l.length;p<_;++p)h.push(ee(l[p]))}else if(G.has(l.constructor))h=l;else{var M=c(l);h=M===Object.prototype?{}:Object.create(M),Z.set(l,h);for(var w in l)f(l,w)&&(h[w]=ee(l[w]))}return h}var le={}.toString;function be(l){return le.call(l).slice(8,-1)}var Ee=typeof Symbol<"u"?Symbol.iterator:"@@iterator",Oe=typeof Ee=="symbol"?function(l){var h;return l!=null&&(h=l[Ee])&&h.apply(l)}:function(){return null};function he(l,h){var p=l.indexOf(h);return p>=0&&l.splice(p,1),p>=0}var ye={};function De(l){var h,p,_,M;if(arguments.length===1){if(o(l))return l.slice();if(this===ye&&typeof l=="string")return[l];if(M=Oe(l)){for(p=[];_=M.next(),!_.done;)p.push(_.value);return p}if(l==null)return[l];if(h=l.length,typeof h=="number"){for(p=new Array(h);h--;)p[h]=l[h];return p}return[l]}for(h=arguments.length,p=new Array(h);h--;)p[h]=arguments[h];return p}var et=typeof Symbol<"u"?function(l){return l[Symbol.toStringTag]==="AsyncFunction"}:function(){return!1},je=["Modify","Bulk","OpenFailed","VersionChange","Schema","Upgrade","InvalidTable","MissingAPI","NoSuchDatabase","InvalidArgument","SubTransaction","Unsupported","Internal","DatabaseClosed","PrematureCommit","ForeignAwait"],Be=["Unknown","Constraint","Data","TransactionInactive","ReadOnly","Version","NotFound","InvalidState","InvalidAccess","Abort","Timeout","QuotaExceeded","Syntax","DataClone"],Ze=je.concat(Be),vt={VersionChanged:"Database version changed by other database connection",DatabaseClosed:"Database has been closed",Abort:"Transaction aborted",TransactionInactive:"Transaction has already completed or failed",MissingAPI:"IndexedDB API missing. Please visit https://tinyurl.com/y2uuvskb"};function It(l,h){this.name=l,this.message=h}b(It).from(Error).extend({toString:function(){return this.name+": "+this.message}});function ne(l,h){return l+". Errors: "+Object.keys(h).map(function(p){return h[p].toString()}).filter(function(p,_,M){return M.indexOf(p)===_}).join(`
`)}function rn(l,h,p,_){this.failures=h,this.failedKeys=_,this.successCount=p,this.message=ne(l,h)}b(rn).from(It);function tt(l,h){this.name="BulkError",this.failures=Object.keys(h).map(function(p){return h[p]}),this.failuresByPos=h,this.message=ne(l,this.failures)}b(tt).from(It);var _t=Ze.reduce(function(l,h){return l[h]=h+"Error",l},{}),nt=It,Ie=Ze.reduce(function(l,h){var p=h+"Error";function _(M,w){this.name=p,M?typeof M=="string"?(this.message="".concat(M).concat(w?`
 `+w:""),this.inner=w||null):typeof M=="object"&&(this.message="".concat(M.name," ").concat(M.message),this.inner=M):(this.message=vt[h]||p,this.inner=null)}return b(_).from(nt),l[h]=_,l},{});Ie.Syntax=SyntaxError,Ie.Type=TypeError,Ie.Range=RangeError;var it=Be.reduce(function(l,h){return l[h+"Error"]=Ie[h],l},{});function F(l,h){if(!l||l instanceof It||l instanceof TypeError||l instanceof SyntaxError||!l.name||!it[l.name])return l;var p=new it[l.name](h||l.message,l);return"stack"in l&&v(p,"stack",{get:function(){return this.inner.stack}}),p}var I=Ze.reduce(function(l,h){return["Syntax","Type","Range"].indexOf(h)===-1&&(l[h+"Error"]=Ie[h]),l},{});I.ModifyError=rn,I.DexieError=It,I.BulkError=tt;function j(){}function de(l){return l}function Re(l,h){return l==null||l===de?h:function(p){return h(l(p))}}function Te(l,h){return function(){l.apply(this,arguments),h.apply(this,arguments)}}function rt(l,h){return l===j?h:function(){var p=l.apply(this,arguments);p!==void 0&&(arguments[0]=p);var _=this.onsuccess,M=this.onerror;this.onsuccess=null,this.onerror=null;var w=h.apply(this,arguments);return _&&(this.onsuccess=this.onsuccess?Te(_,this.onsuccess):_),M&&(this.onerror=this.onerror?Te(M,this.onerror):M),w!==void 0?w:p}}function We(l,h){return l===j?h:function(){l.apply(this,arguments);var p=this.onsuccess,_=this.onerror;this.onsuccess=this.onerror=null,h.apply(this,arguments),p&&(this.onsuccess=this.onsuccess?Te(p,this.onsuccess):p),_&&(this.onerror=this.onerror?Te(_,this.onerror):_)}}function Je(l,h){return l===j?h:function(){var p=l.apply(this,arguments),_=arguments[0];a(_,p);var M=this.onsuccess,w=this.onerror;this.onsuccess=null,this.onerror=null;var T=h.apply(this,arguments);return M&&(this.onsuccess=this.onsuccess?Te(M,this.onsuccess):M),w&&(this.onerror=this.onerror?Te(w,this.onerror):w),p===void 0?T===void 0?void 0:T:a(p,T)}}function pt(l,h){return l===j?h:function(){return h.apply(this,arguments)===!1?!1:l.apply(this,arguments)}}function wt(l,h){return l===j?h:function(){var p=l.apply(this,arguments);if(p&&typeof p.then=="function"){for(var _=this,M=arguments.length,w=new Array(M);M--;)w[M]=arguments[M];return p.then(function(){return h.apply(_,w)})}return h.apply(this,arguments)}}var Me=typeof location<"u"&&/^(http|https):\/\/(localhost|127\.0\.0\.1)/.test(location.href);function Vt(l,h){Me=l}var Pt={},Mt=100,ct=typeof Promise>"u"?[]:(function(){var l=Promise.resolve();if(typeof crypto>"u"||!crypto.subtle)return[l,c(l),l];var h=crypto.subtle.digest("SHA-512",new Uint8Array([0]));return[h,c(h),l]})(),Ye=ct[0],yt=ct[1],Bt=ct[2],Jt=yt&&yt.then,Et=Ye&&Ye.constructor,Le=!!Bt;function H(){queueMicrotask(oo)}var Ue=function(l,h){Lt.push([l,h]),gt&&(H(),gt=!1)},Ne=!0,gt=!0,Qe=[],Wt=[],Gt=de,Xt={id:"global",global:!0,ref:0,unhandleds:[],onunhandled:j,pgp:!1,env:{},finalize:j},Ve=Xt,Lt=[],$t=0,Tn=[];function Pe(l){if(typeof this!="object")throw new TypeError("Promises must be constructed via new");this._listeners=[],this._lib=!1;var h=this._PSD=Ve;if(typeof l!="function"){if(l!==Pt)throw new TypeError("Not a function");this._state=arguments[1],this._value=arguments[2],this._state===!1&&Ei(this,this._value);return}this._state=null,this._value=null,++h.ref,Rr(this,l)}var er={get:function(){var l=Ve,h=At;function p(_,M){var w=this,T=!l.global&&(l!==Ve||h!==At),N=T&&!gn(),O=new Pe(function(k,q){di(w,new Oi(Ae(_,l,T,N),Ae(M,l,T,N),k,q,l))});return this._consoleTask&&(O._consoleTask=this._consoleTask),O}return p.prototype=Pt,p},set:function(l){v(this,"then",l&&l.prototype===Pt?er:{get:function(){return l},set:er.set})}};d(Pe.prototype,{then:er,_then:function(l,h){di(this,new Oi(null,null,l,h,Ve))},catch:function(l){if(arguments.length===1)return this.then(null,l);var h=arguments[0],p=arguments[1];return typeof h=="function"?this.then(null,function(_){return _ instanceof h?p(_):Xe(_)}):this.then(null,function(_){return _&&_.name===h?p(_):Xe(_)})},finally:function(l){return this.then(function(h){return Pe.resolve(l()).then(function(){return h})},function(h){return Pe.resolve(l()).then(function(){return Xe(h)})})},timeout:function(l,h){var p=this;return l<1/0?new Pe(function(_,M){var w=setTimeout(function(){return M(new Ie.Timeout(h))},l);p.then(_,M).finally(clearTimeout.bind(null,w))}):this}}),typeof Symbol<"u"&&Symbol.toStringTag&&v(Pe.prototype,Symbol.toStringTag,"Dexie.Promise"),Xt.env=K();function Oi(l,h,p,_,M){this.onFulfilled=typeof l=="function"?l:null,this.onRejected=typeof h=="function"?h:null,this.resolve=p,this.reject=_,this.psd=M}d(Pe,{all:function(){var l=De.apply(null,arguments).map(qt);return new Pe(function(h,p){l.length===0&&h([]);var _=l.length;l.forEach(function(M,w){return Pe.resolve(M).then(function(T){l[w]=T,--_||h(l)},p)})})},resolve:function(l){if(l instanceof Pe)return l;if(l&&typeof l.then=="function")return new Pe(function(p,_){l.then(p,_)});var h=new Pe(Pt,!0,l);return h},reject:Xe,race:function(){var l=De.apply(null,arguments).map(qt);return new Pe(function(h,p){l.map(function(_){return Pe.resolve(_).then(h,p)})})},PSD:{get:function(){return Ve},set:function(l){return Ve=l}},totalEchoes:{get:function(){return At}},newPSD:Qt,usePSD:oe,scheduler:{get:function(){return Ue},set:function(l){Ue=l}},rejectionMapper:{get:function(){return Gt},set:function(l){Gt=l}},follow:function(l,h){return new Pe(function(p,_){return Qt(function(M,w){var T=Ve;T.unhandleds=[],T.onunhandled=w,T.finalize=Te(function(){var N=this;se(function(){N.unhandleds.length===0?M():w(N.unhandleds[0])})},T.finalize),l()},h,p,_)})}}),Et&&(Et.allSettled&&v(Pe,"allSettled",function(){var l=De.apply(null,arguments).map(qt);return new Pe(function(h){l.length===0&&h([]);var p=l.length,_=new Array(p);l.forEach(function(M,w){return Pe.resolve(M).then(function(T){return _[w]={status:"fulfilled",value:T}},function(T){return _[w]={status:"rejected",reason:T}}).then(function(){return--p||h(_)})})})}),Et.any&&typeof AggregateError<"u"&&v(Pe,"any",function(){var l=De.apply(null,arguments).map(qt);return new Pe(function(h,p){l.length===0&&p(new AggregateError([]));var _=l.length,M=new Array(_);l.forEach(function(w,T){return Pe.resolve(w).then(function(N){return h(N)},function(N){M[T]=N,--_||p(new AggregateError(M))})})})}),Et.withResolvers&&(Pe.withResolvers=Et.withResolvers));function Rr(l,h){try{h(function(p){if(l._state===null){if(p===l)throw new TypeError("A promise cannot be resolved with itself.");var _=l._lib&&Ai();p&&typeof p.then=="function"?Rr(l,function(M,w){p instanceof Pe?p._then(M,w):p.then(M,w)}):(l._state=!0,l._value=p,tr(l)),_&&L()}},Ei.bind(null,l))}catch(p){Ei(l,p)}}function Ei(l,h){if(Wt.push(h),l._state===null){var p=l._lib&&Ai();h=Gt(h),l._state=!1,l._value=h,ae(l),tr(l),p&&L()}}function tr(l){var h=l._listeners;l._listeners=[];for(var p=0,_=h.length;p<_;++p)di(l,h[p]);var M=l._PSD;--M.ref||M.finalize(),$t===0&&(++$t,Ue(function(){--$t===0&&J()},[]))}function di(l,h){if(l._state===null){l._listeners.push(h);return}var p=l._state?h.onFulfilled:h.onRejected;if(p===null)return(l._state?h.resolve:h.reject)(l._value);++h.psd.ref,++$t,Ue(rs,[p,l,h])}function rs(l,h,p){try{var _,M=h._value;!h._state&&Wt.length&&(Wt=[]),_=Me&&h._consoleTask?h._consoleTask.run(function(){return l(M)}):l(M),!h._state&&Wt.indexOf(M)===-1&&ie(h),p.resolve(_)}catch(w){p.reject(w)}finally{--$t===0&&J(),--p.psd.ref||p.psd.finalize()}}function oo(){oe(Xt,function(){Ai()&&L()})}function Ai(){var l=Ne;return Ne=!1,gt=!1,l}function L(){var l,h,p;do for(;Lt.length>0;)for(l=Lt,Lt=[],p=l.length,h=0;h<p;++h){var _=l[h];_[0].apply(null,_[1])}while(Lt.length>0);Ne=!0,gt=!0}function J(){var l=Qe;Qe=[],l.forEach(function(_){_._PSD.onunhandled.call(null,_._value,_)});for(var h=Tn.slice(0),p=h.length;p;)h[--p]()}function se(l){function h(){l(),Tn.splice(Tn.indexOf(h),1)}Tn.push(h),++$t,Ue(function(){--$t===0&&J()},[])}function ae(l){Qe.some(function(h){return h._value===l._value})||Qe.push(l)}function ie(l){for(var h=Qe.length;h;)if(Qe[--h]._value===l._value){Qe.splice(h,1);return}}function Xe(l){return new Pe(Pt,!1,l)}function Fe(l,h){var p=Ve;return function(){var _=Ai(),M=Ve;try{return D(p,!0),l.apply(this,arguments)}catch(w){h&&h(w)}finally{D(M,!1),_&&L()}}}var Ke={awaits:0,echoes:0,id:0},St=0,xt=[],bt=0,At=0,cn=0;function Qt(l,h,p,_){var M=Ve,w=Object.create(M);w.parent=M,w.ref=0,w.global=!1,w.id=++cn,Xt.env,w.env=Le?{Promise:Pe,PromiseProp:{value:Pe,configurable:!0,writable:!0},all:Pe.all,race:Pe.race,allSettled:Pe.allSettled,any:Pe.any,resolve:Pe.resolve,reject:Pe.reject}:{},h&&a(w,h),++M.ref,w.finalize=function(){--this.parent.ref||this.parent.finalize()};var T=oe(w,l,p,_);return w.ref===0&&w.finalize(),T}function jt(){return Ke.id||(Ke.id=++St),++Ke.awaits,Ke.echoes+=Mt,Ke.id}function gn(){return Ke.awaits?(--Ke.awaits===0&&(Ke.id=0),Ke.echoes=Ke.awaits*Mt,!0):!1}(""+Jt).indexOf("[native code]")===-1&&(jt=gn=j);function qt(l){return Ke.echoes&&l&&l.constructor===Et?(jt(),l.then(function(h){return gn(),h},function(h){return gn(),Ce(h)})):l}function Dt(l){++At,(!Ke.echoes||--Ke.echoes===0)&&(Ke.echoes=Ke.awaits=Ke.id=0),xt.push(Ve),D(l,!0)}function Ui(){var l=xt[xt.length-1];xt.pop(),D(l,!1)}function D(l,h){var p=Ve;if((h?Ke.echoes&&(!bt++||l!==Ve):bt&&(!--bt||l!==Ve))&&queueMicrotask(h?Dt.bind(null,l):Ui),l!==Ve&&(Ve=l,p===Xt&&(Xt.env=K()),Le)){var _=Xt.env.Promise,M=l.env;(p.global||l.global)&&(Object.defineProperty(r,"Promise",M.PromiseProp),_.all=M.all,_.race=M.race,_.resolve=M.resolve,_.reject=M.reject,M.allSettled&&(_.allSettled=M.allSettled),M.any&&(_.any=M.any))}}function K(){var l=r.Promise;return Le?{Promise:l,PromiseProp:Object.getOwnPropertyDescriptor(r,"Promise"),all:l.all,race:l.race,allSettled:l.allSettled,any:l.any,resolve:l.resolve,reject:l.reject}:{}}function oe(l,h,p,_,M){var w=Ve;try{return D(l,!0),h(p,_,M)}finally{D(w,!1)}}function Ae(l,h,p,_){return typeof l!="function"?l:function(){var M=Ve;p&&jt(),D(h,!0);try{return l.apply(this,arguments)}finally{D(M,!1),_&&queueMicrotask(gn)}}}function st(l){Promise===Et&&Ke.echoes===0?bt===0?l():enqueueNativeMicroTask(l):setTimeout(l,0)}var Ce=Pe.reject;function mt(l,h,p,_){if(!l.idbdb||!l._state.openComplete&&!Ve.letThrough&&!l._vip){if(l._state.openComplete)return Ce(new Ie.DatabaseClosed(l._state.dbOpenError));if(!l._state.isBeingOpened){if(!l._state.autoOpen)return Ce(new Ie.DatabaseClosed);l.open().catch(j)}return l._state.dbReadyPromise.then(function(){return mt(l,h,p,_)})}else{var M=l._createTransaction(h,p,l._dbSchema);try{M.create(),l._state.PR1398_maxLoop=3}catch(w){return w.name===_t.InvalidState&&l.isOpen()&&--l._state.PR1398_maxLoop>0?(console.warn("Dexie: Need to reopen db"),l.close({disableAutoOpen:!1}),l.open().then(function(){return mt(l,h,p,_)})):Ce(w)}return M._promise(h,function(w,T){return Qt(function(){return Ve.trans=M,_(w,T,M)})}).then(function(w){if(h==="readwrite")try{M.idbtrans.commit()}catch{}return h==="readonly"?w:M._completion.then(function(){return w})})}}var Ft="4.4.7",ht="\uFFFF",tn=-1/0,ln="Invalid key provided. Keys must be of type string, number, Date or Array<string | number | Date>.",Zn="String expected.",pi=1e3,ii="__dbnames",Ti="readonly",Zt="readwrite";function Jn(l,h){return l?h?function(){return l.apply(this,arguments)&&h.apply(this,arguments)}:l:h}var ao={type:3,lower:-1/0,lowerOpen:!1,upper:[[]],upperOpen:!1};function ss(l){return typeof l=="string"&&!/\./.test(l)?function(h){return h[l]===void 0&&l in h&&(h=W(h),delete h[l]),h}:function(h){return h}}function na(){throw Ie.Type("Entity instances must never be new:ed. Instances are generated by the framework bypassing the constructor.")}function Ht(l,h){try{var p=ff(l),_=ff(h);if(p!==_)return p==="Array"?1:_==="Array"?-1:p==="binary"?1:_==="binary"?-1:p==="string"?1:_==="string"?-1:p==="Date"?1:_!=="Date"?NaN:-1;switch(p){case"number":case"Date":case"string":return l>h?1:l<h?-1:0;case"binary":return f0(df(l),df(h));case"Array":return h0(l,h)}}catch{}return NaN}function h0(l,h){for(var p=l.length,_=h.length,M=p<_?p:_,w=0;w<M;++w){var T=Ht(l[w],h[w]);if(T!==0)return T}return p===_?0:p<_?-1:1}function f0(l,h){for(var p=l.length,_=h.length,M=p<_?p:_,w=0;w<M;++w)if(l[w]!==h[w])return l[w]<h[w]?-1:1;return p===_?0:p<_?-1:1}function ff(l){var h=typeof l;if(h!=="object")return h;if(ArrayBuffer.isView(l))return"binary";var p=be(l);return p==="ArrayBuffer"?"binary":p}function df(l){return l instanceof Uint8Array?l:ArrayBuffer.isView(l)?new Uint8Array(l.buffer,l.byteOffset,l.byteLength):new Uint8Array(l)}function ia(l,h,p){var _=l.schema.yProps;return _?(h&&p.numFailures>0&&(h=h.filter(function(M,w){return!p.failures[w]})),Promise.all(_.map(function(M){var w=M.updatesTable;return h?l.db.table(w).where("k").anyOf(h).delete():l.db.table(w).clear()})).then(function(){return p})):p}var co=(function(){function l(h){this["@@propmod"]=h}return l.prototype.execute=function(h){var p,_=this["@@propmod"];if(_.add!==void 0){var M=_.add;if(o(M))return n(n([],o(h)?h:[],!0),M,!0).sort();if(typeof M=="number")return(Number(h)||0)+M;if(typeof M=="bigint")try{return BigInt(h)+M}catch{return BigInt(0)+M}throw new TypeError("Invalid term ".concat(M))}if(_.remove!==void 0){var w=_.remove;if(o(w))return o(h)?h.filter(function(N){return!w.includes(N)}).sort():[];if(typeof w=="number")return Number(h)-w;if(typeof w=="bigint")try{return BigInt(h)-w}catch{return BigInt(0)-w}throw new TypeError("Invalid subtrahend ".concat(w))}var T=(p=_.replacePrefix)===null||p===void 0?void 0:p[0];return T&&typeof h=="string"&&h.startsWith(T)?_.replacePrefix[1]+h.substring(T.length):h},l})();function pf(l,h){for(var p=s(h),_=p.length,M=!1,w=0;w<_;++w){var T=p[w],N=h[T],O=R(l,T);N instanceof co?(z(l,T,N.execute(O)),M=!0):O!==N&&(z(l,T,N),M=!0)}return M}var mf=(function(){function l(){}return l.prototype._trans=function(h,p,_){var M=this._tx||Ve.trans,w=this.name,T=Me&&typeof console<"u"&&console.createTask&&console.createTask("Dexie: ".concat(h==="readonly"?"read":"write"," ").concat(this.name));function N(q,te,ce){if(!ce.schema[w])throw new Ie.NotFound("Table "+w+" not part of transaction");return p(ce.idbtrans,ce)}var O=Ai();try{var k=M&&M.db._novip===this.db._novip?M===Ve.trans?M._promise(h,N,_):Qt(function(){return M._promise(h,N,_)},{trans:M,transless:Ve.transless||Ve}):mt(this.db,h,[this.name],N);return T&&(k._consoleTask=T,k=k.catch(function(q){return console.trace(q),Ce(q)})),k}finally{O&&L()}},l.prototype.get=function(h,p){var _=this;return h&&h.constructor===Object?this.where(h).first(p):h==null?Ce(new Ie.Type("Invalid argument to Table.get()")):this._trans("readonly",function(M){return _.core.get({trans:M,key:h}).then(function(w){return _.hook.reading.fire(w)})}).then(p)},l.prototype.where=function(h){if(typeof h=="string")return new this.db.WhereClause(this,h);if(o(h))return new this.db.WhereClause(this,"[".concat(h.join("+"),"]"));var p=s(h);if(p.length===1)return this.where(p[0]).equals(h[p[0]]);var _=this.schema.indexes.concat(this.schema.primKey).filter(function(q){if(q.compound&&p.every(function(ce){return q.keyPath.indexOf(ce)>=0})){for(var te=0;te<p.length;++te)if(p.indexOf(q.keyPath[te])===-1)return!1;return!0}return!1}).sort(function(q,te){return q.keyPath.length-te.keyPath.length})[0];if(_&&this.db._maxKey!==ht){var M=_.keyPath.slice(0,p.length);return this.where(M).equals(M.map(function(q){return h[q]}))}!_&&Me&&console.warn("The query ".concat(JSON.stringify(h)," on ").concat(this.name," would benefit from a ")+"compound index [".concat(p.join("+"),"]"));var w=this.schema.idxByName;function T(q,te){return Ht(q,te)===0}var N=p.reduce(function(q,te){var ce=q[0],ge=q[1],Y=w[te],Q=h[te];return[ce||Y,ce||!Y?Jn(ge,Y&&Y.multi?function(fe){var ue=R(fe,te);return o(ue)&&ue.some(function(Se){return T(Q,Se)})}:function(fe){return T(Q,R(fe,te))}):ge]},[null,null]),O=N[0],k=N[1];return O?this.where(O.name).equals(h[O.keyPath]).filter(k):_?this.filter(k):this.where(p).equals("")},l.prototype.filter=function(h){return this.toCollection().and(h)},l.prototype.count=function(h){return this.toCollection().count(h)},l.prototype.offset=function(h){return this.toCollection().offset(h)},l.prototype.limit=function(h){return this.toCollection().limit(h)},l.prototype.each=function(h){return this.toCollection().each(h)},l.prototype.toArray=function(h){return this.toCollection().toArray(h)},l.prototype.toCollection=function(){return new this.db.Collection(new this.db.WhereClause(this))},l.prototype.orderBy=function(h){return new this.db.Collection(new this.db.WhereClause(this,o(h)?"[".concat(h.join("+"),"]"):h))},l.prototype.reverse=function(){return this.toCollection().reverse()},l.prototype.mapToClass=function(h){var p=this,_=p.db,M=p.name;this.schema.mappedClass=h,h.prototype instanceof na&&(h=(function(O){e(k,O);function k(){return O!==null&&O.apply(this,arguments)||this}return Object.defineProperty(k.prototype,"db",{get:function(){return _},enumerable:!1,configurable:!0}),k.prototype.table=function(){return M},k})(h));for(var w=new Set,T=h.prototype;T;T=c(T))Object.getOwnPropertyNames(T).forEach(function(O){return w.add(O)});var N=function(O){if(!O)return O;var k=Object.create(h.prototype);for(var q in O)if(!w.has(q))try{k[q]=O[q]}catch{}return k};return this.schema.readHook&&this.hook.reading.unsubscribe(this.schema.readHook),this.schema.readHook=N,this.hook("reading",N),h},l.prototype.defineClass=function(){function h(p){a(this,p)}return this.mapToClass(h)},l.prototype.add=function(h,p){var _=this,M=this.schema.primKey,w=M.auto,T=M.keyPath,N=h;return T&&w&&(N=ss(T)(h)),this._trans("readwrite",function(O){return _.core.mutate({trans:O,type:"add",keys:p!=null?[p]:null,values:[N]})}).then(function(O){return O.numFailures?Pe.reject(O.failures[0]):O.lastResult}).then(function(O){if(T)try{z(h,T,O)}catch{}return O})},l.prototype.upsert=function(h,p){var _=this,M=this.schema.primKey.keyPath;return this._trans("readwrite",function(w){return _.core.get({trans:w,key:h}).then(function(T){var N=T??{};return pf(N,p),M&&z(N,M,h),_.core.mutate({trans:w,type:"put",values:[N],keys:[h],upsert:!0,updates:{keys:[h],changeSpecs:[p]}}).then(function(O){return O.numFailures?Pe.reject(O.failures[0]):!!T})})})},l.prototype.update=function(h,p){if(typeof h=="object"&&!o(h)){var _=R(h,this.schema.primKey.keyPath);return _===void 0?Ce(new Ie.InvalidArgument("Given object does not contain its primary key")):this.where(":id").equals(_).modify(p)}else return this.where(":id").equals(h).modify(p)},l.prototype.put=function(h,p){var _=this,M=this.schema.primKey,w=M.auto,T=M.keyPath,N=h;return T&&w&&(N=ss(T)(h)),this._trans("readwrite",function(O){return _.core.mutate({trans:O,type:"put",values:[N],keys:p!=null?[p]:null})}).then(function(O){return O.numFailures?Pe.reject(O.failures[0]):O.lastResult}).then(function(O){if(T)try{z(h,T,O)}catch{}return O})},l.prototype.delete=function(h){var p=this;return this._trans("readwrite",function(_){return p.core.mutate({trans:_,type:"delete",keys:[h]}).then(function(M){return ia(p,[h],M)}).then(function(M){return M.numFailures?Pe.reject(M.failures[0]):void 0})})},l.prototype.clear=function(){var h=this;return this._trans("readwrite",function(p){return h.core.mutate({trans:p,type:"deleteRange",range:ao}).then(function(_){return ia(h,null,_)})}).then(function(p){return p.numFailures?Pe.reject(p.failures[0]):void 0})},l.prototype.bulkGet=function(h){var p=this;return this._trans("readonly",function(_){return p.core.getMany({keys:h,trans:_}).then(function(M){return M.map(function(w){return p.hook.reading.fire(w)})})})},l.prototype.bulkAdd=function(h,p,_){var M=this,w=Array.isArray(p)?p:void 0;_=_||(w?void 0:p);var T=_?_.allKeys:void 0;return this._trans("readwrite",function(N){var O=M.schema.primKey,k=O.auto,q=O.keyPath;if(q&&w)throw new Ie.InvalidArgument("bulkAdd(): keys argument invalid on tables with inbound keys");if(w&&w.length!==h.length)throw new Ie.InvalidArgument("Arguments objects and keys must have the same length");var te=h.length,ce=q&&k?h.map(ss(q)):h;return M.core.mutate({trans:N,type:"add",keys:w,values:ce,wantResults:T}).then(function(ge){var Y=ge.numFailures,Q=ge.results,fe=ge.lastResult,ue=ge.failures,Se=T?Q:fe;if(Y===0)return Se;throw new tt("".concat(M.name,".bulkAdd(): ").concat(Y," of ").concat(te," operations failed"),ue)})})},l.prototype.bulkPut=function(h,p,_){var M=this,w=Array.isArray(p)?p:void 0;_=_||(w?void 0:p);var T=_?_.allKeys:void 0;return this._trans("readwrite",function(N){var O=M.schema.primKey,k=O.auto,q=O.keyPath;if(q&&w)throw new Ie.InvalidArgument("bulkPut(): keys argument invalid on tables with inbound keys");if(w&&w.length!==h.length)throw new Ie.InvalidArgument("Arguments objects and keys must have the same length");var te=h.length,ce=q&&k?h.map(ss(q)):h;return M.core.mutate({trans:N,type:"put",keys:w,values:ce,wantResults:T}).then(function(ge){var Y=ge.numFailures,Q=ge.results,fe=ge.lastResult,ue=ge.failures,Se=T?Q:fe;if(Y===0)return Se;throw new tt("".concat(M.name,".bulkPut(): ").concat(Y," of ").concat(te," operations failed"),ue)})})},l.prototype.bulkUpdate=function(h){var p=this,_=h.map(function(T){return T.key}),M=h.map(function(T){return T.changes}),w=[];return this._trans("readwrite",function(T){var N=p.core;return N.getMany({trans:T,keys:_,cache:"clone"}).then(function(O){var k=N.schema.primaryKey,q=k.outbound,te=k.extractKey,ce=[],ge=[];h.forEach(function(Q,fe){var ue=Q.key,Se=Q.changes,ve=O[fe];if(ve){for(var pe=0,me=Object.keys(Se);pe<me.length;pe++){var Ge=me[pe];z(ve,Ge,Se[Ge])}if(!q&&Ht(te(ve),ue)!==0)throw new Ie.Constraint("Cannot update primary key in bulkUpdate()");w.push(fe),ce.push(ue),ge.push(ve)}});var Y=ce.length;return N.mutate({trans:T,type:"put",keys:ce,values:ge,updates:{keys:_,changeSpecs:M}}).then(function(Q){var fe=Q.numFailures,ue=Q.failures;if(fe===0)return Y;for(var Se=0,ve=Object.keys(ue);Se<ve.length;Se++){var pe=ve[Se],me=w[Number(pe)];if(me!=null){var Ge=ue[pe];delete ue[pe],ue[me]=Ge}}throw new tt("".concat(p.name,".bulkUpdate(): ").concat(fe," of ").concat(Y," operations failed"),ue)})})})},l.prototype.bulkDelete=function(h){var p=this,_=h.length;return this._trans("readwrite",function(M){return p.core.mutate({trans:M,type:"delete",keys:h}).then(function(w){return ia(p,h,w)})}).then(function(M){var w=M.numFailures,T=M.lastResult,N=M.failures;if(w===0)return T;throw new tt("".concat(p.name,".bulkDelete(): ").concat(w," of ").concat(_," operations failed"),N)})},l})();function lo(l){var h={},p=function(N,O){if(O){for(var k=arguments.length,q=new Array(k-1);--k;)q[k-1]=arguments[k];return h[N].subscribe.apply(null,q),l}else if(typeof N=="string")return h[N]};p.addEventType=w;for(var _=1,M=arguments.length;_<M;++_)w(arguments[_]);return p;function w(N,O,k){if(typeof N=="object")return T(N);O||(O=pt),k||(k=j);var q={subscribers:[],fire:k,subscribe:function(te){q.subscribers.indexOf(te)===-1&&(q.subscribers.push(te),q.fire=O(q.fire,te))},unsubscribe:function(te){q.subscribers=q.subscribers.filter(function(ce){return ce!==te}),q.fire=q.subscribers.reduce(O,k)}};return h[N]=p[N]=q,q}function T(N){s(N).forEach(function(O){var k=N[O];if(o(k))w(O,N[O][0],N[O][1]);else if(k==="asap")var q=w(O,de,function(){for(var ce=arguments.length,ge=new Array(ce);ce--;)ge[ce]=arguments[ce];q.subscribers.forEach(function(Y){B(function(){Y.apply(null,ge)})})});else throw new Ie.InvalidArgument("Invalid event config")})}}function uo(l,h){return b(h).from({prototype:l}),h}function d0(l){return uo(mf.prototype,function(p,_,M){this.db=l,this._tx=M,this.name=p,this.schema=_,this.hook=l._allTables[p]?l._allTables[p].hook:lo(null,{creating:[rt,j],reading:[Re,de],updating:[Je,j],deleting:[We,j]})})}function os(l,h){return!(l.filter||l.algorithm||l.or)&&(h?l.justLimit:!l.replayFilter)}function pl(l,h){l.filter=Jn(l.filter,h)}function ml(l,h,p){var _=l.replayFilter;l.replayFilter=_?function(){return Jn(_(),h())}:h,l.justLimit=p&&!_}function p0(l,h){l.isMatch=Jn(l.isMatch,h)}function ra(l,h){if(l.isPrimKey)return h.primaryKey;var p=h.getIndexByKeyPath(l.index);if(!p)throw new Ie.Schema("KeyPath "+l.index+" on object store "+h.name+" is not indexed");return p}function gf(l,h,p){var _=ra(l,h.schema);return h.openCursor({trans:p,values:!l.keysOnly,reverse:l.dir==="prev",unique:!!l.unique,query:{index:_,range:l.range}})}function sa(l,h,p,_){var M=l.replayFilter?Jn(l.filter,l.replayFilter()):l.filter;if(l.or){var w={},T=function(N,O,k){if(!M||M(O,k,function(ce){return O.stop(ce)},function(ce){return O.fail(ce)})){var q=O.primaryKey,te=""+q;te==="[object ArrayBuffer]"&&(te=""+new Uint8Array(q)),f(w,te)||(w[te]=!0,h(N,O,k))}};return Promise.all([l.or._iterate(T,p),vf(gf(l,_,p),l.algorithm,T,!l.keysOnly&&l.valueMapper)])}else return vf(gf(l,_,p),Jn(l.algorithm,M),h,!l.keysOnly&&l.valueMapper)}function vf(l,h,p,_){var M=_?function(T,N,O){return p(_(T),N,O)}:p,w=Fe(M);return l.then(function(T){if(T)return T.start(function(){var N=function(){return T.continue()};(!h||h(T,function(O){return N=O},function(O){T.stop(O),N=j},function(O){T.fail(O),N=j}))&&w(T.value,T,function(O){return N=O}),N()})})}var m0=(function(){function l(){}return l.prototype._read=function(h,p){var _=this._ctx;return _.error?_.table._trans(null,Ce.bind(null,_.error)):_.table._trans("readonly",h).then(p)},l.prototype._write=function(h){var p=this._ctx;return p.error?p.table._trans(null,Ce.bind(null,p.error)):p.table._trans("readwrite",h,"locked")},l.prototype._addAlgorithm=function(h){var p=this._ctx;p.algorithm=Jn(p.algorithm,h)},l.prototype._iterate=function(h,p){return sa(this._ctx,h,p,this._ctx.table.core)},l.prototype.clone=function(h){var p=Object.create(this.constructor.prototype),_=Object.create(this._ctx);return h&&a(_,h),p._ctx=_,p},l.prototype.raw=function(){return this._ctx.valueMapper=null,this},l.prototype.each=function(h){var p=this._ctx;return this._read(function(_){return sa(p,h,_,p.table.core)})},l.prototype.count=function(h){var p=this;return this._read(function(_){var M=p._ctx,w=M.table.core;if(os(M,!0))return w.count({trans:_,query:{index:ra(M,w.schema),range:M.range}}).then(function(N){return Math.min(N,M.limit)});var T=0;return sa(M,function(){return++T,!1},_,w).then(function(){return T})}).then(h)},l.prototype.sortBy=function(h,p){var _=h.split(".").reverse(),M=_[0],w=_.length-1;function T(k,q){return q?T(k[_[q]],q-1):k[M]}var N=this._ctx.dir==="next"?1:-1;function O(k,q){var te=T(k,w),ce=T(q,w);return Ht(te,ce)*N}return this.toArray(function(k){return k.slice().sort(O)}).then(p)},l.prototype.toArray=function(h){var p=this;return this._read(function(_){var M=p._ctx;if(os(M,!0)&&M.limit>0){var w=M.valueMapper,T=ra(M,M.table.core.schema);return M.table.core.query({trans:_,limit:M.limit,values:!0,direction:M.dir==="prev"?"prev":void 0,query:{index:T,range:M.range}}).then(function(O){var k=O.result;return w?k.map(w):k})}else{var N=[];return sa(M,function(O){return N.push(O)},_,M.table.core).then(function(){return N})}},h)},l.prototype.offset=function(h){var p=this._ctx;return h<=0?this:(p.offset+=h,os(p)?ml(p,function(){var _=h;return function(M,w){return _===0?!0:_===1?(--_,!1):(w(function(){M.advance(_),_=0}),!1)}}):ml(p,function(){var _=h;return function(){return--_<0}}),this)},l.prototype.limit=function(h){return this._ctx.limit=Math.min(this._ctx.limit,h),ml(this._ctx,function(){var p=h;return function(_,M,w){return--p<=0&&M(w),p>=0}},!0),this},l.prototype.until=function(h,p){return pl(this._ctx,function(_,M,w){return h(_.value)?(M(w),p):!0}),this},l.prototype.first=function(h){return this.limit(1).toArray(function(p){return p[0]}).then(h)},l.prototype.last=function(h){return this.reverse().first(h)},l.prototype.filter=function(h){return pl(this._ctx,function(p){return h(p.value)}),p0(this._ctx,h),this},l.prototype.and=function(h){return this.filter(h)},l.prototype.or=function(h){return new this.db.WhereClause(this._ctx.table,h,this)},l.prototype.reverse=function(){return this._ctx.dir=this._ctx.dir==="prev"?"next":"prev",this._ondirectionchange&&this._ondirectionchange(this._ctx.dir),this},l.prototype.desc=function(){return this.reverse()},l.prototype.eachKey=function(h){var p=this._ctx;return p.keysOnly=!p.isMatch,this.each(function(_,M){h(M.key,M)})},l.prototype.eachUniqueKey=function(h){return this._ctx.unique="unique",this.eachKey(h)},l.prototype.eachPrimaryKey=function(h){var p=this._ctx;return p.keysOnly=!p.isMatch,this.each(function(_,M){h(M.primaryKey,M)})},l.prototype.keys=function(h){var p=this._ctx;p.keysOnly=!p.isMatch;var _=[];return this.each(function(M,w){_.push(w.key)}).then(function(){return _}).then(h)},l.prototype.primaryKeys=function(h){var p=this._ctx;if(os(p,!0)&&p.limit>0)return this._read(function(M){var w=ra(p,p.table.core.schema);return p.table.core.query({trans:M,values:!1,limit:p.limit,direction:p.dir==="prev"?"prev":void 0,query:{index:w,range:p.range}})}).then(function(M){var w=M.result;return w}).then(h);p.keysOnly=!p.isMatch;var _=[];return this.each(function(M,w){_.push(w.primaryKey)}).then(function(){return _}).then(h)},l.prototype.uniqueKeys=function(h){return this._ctx.unique="unique",this.keys(h)},l.prototype.firstKey=function(h){return this.limit(1).keys(function(p){return p[0]}).then(h)},l.prototype.lastKey=function(h){return this.reverse().firstKey(h)},l.prototype.distinct=function(){var h=this._ctx,p=h.index&&h.table.schema.idxByName[h.index];if(!p||!p.multi)return this;var _={};return pl(this._ctx,function(M){var w=M.primaryKey.toString(),T=f(_,w);return _[w]=!0,!T}),this},l.prototype.modify=function(h){var p=this,_=this._ctx;return this._write(function(M){var w;typeof h=="function"?w=h:w=function(ue){return pf(ue,h)};var T=_.table.core,N=T.schema.primaryKey,O=N.outbound,k=N.extractKey,q=200,te=p.db._options.modifyChunkSize;te&&(typeof te=="object"?q=te[T.name]||te["*"]||200:q=te);var ce=[],ge=0,Y=[],Q=function(ue,Se){var ve=Se.failures,pe=Se.numFailures;ge+=ue-pe;for(var me=0,Ge=s(ve);me<Ge.length;me++){var ke=Ge[me];ce.push(ve[ke])}},fe=h===yf;return p.clone().primaryKeys().then(function(ue){var Se=os(_)&&_.limit===1/0&&(typeof h!="function"||fe)&&{index:_.index,range:_.range},ve=function(pe){var me=Math.min(q,ue.length-pe),Ge=ue.slice(pe,pe+me);return(fe?Promise.resolve([]):T.getMany({trans:M,keys:Ge,cache:"immutable"})).then(function(ke){var He=[],ot=[],kt=O?[]:null,ft=fe?Ge:[];if(!fe)for(var at=0;at<me;++at){var Tt=ke[at],Ct={value:W(Tt),primKey:ue[pe+at]};w.call(Ct,Ct.value,Ct)!==!1&&(Ct.value==null?ft.push(ue[pe+at]):!O&&Ht(k(Tt),k(Ct.value))!==0?(ft.push(ue[pe+at]),He.push(Ct.value)):(ot.push(Ct.value),O&&kt.push(ue[pe+at])))}return Promise.resolve(He.length>0&&T.mutate({trans:M,type:"add",values:He}).then(function(sn){for(var dt in sn.failures)ft.splice(parseInt(dt),1);Q(He.length,sn)})).then(function(){return(ot.length>0||Se&&typeof h=="object")&&T.mutate({trans:M,type:"put",keys:kt,values:ot,criteria:Se,changeSpec:typeof h!="function"&&h,isAdditionalChunk:pe>0}).then(function(sn){return Q(ot.length,sn)})}).then(function(){return(ft.length>0||Se&&fe)&&T.mutate({trans:M,type:"delete",keys:ft,criteria:Se,isAdditionalChunk:pe>0}).then(function(sn){return ia(_.table,ft,sn)}).then(function(sn){return Q(ft.length,sn)})}).then(function(){return ue.length>pe+me&&ve(pe+q)})})};return ve(0).then(function(){if(ce.length>0)throw new rn("Error modifying one or more objects",ce,ge,Y);return ue.length})})})},l.prototype.delete=function(){var h=this._ctx,p=h.range;return os(h)&&!h.table.schema.yProps&&(h.isPrimKey||p.type===3)?this._write(function(_){var M=h.table.core.schema.primaryKey,w=p;return h.table.core.count({trans:_,query:{index:M,range:w}}).then(function(T){return h.table.core.mutate({trans:_,type:"deleteRange",range:w}).then(function(N){var O=N.failures,k=N.numFailures;if(k)throw new rn("Could not delete some values",Object.keys(O).map(function(q){return O[q]}),T-k);return T-k})})}):this.modify(yf)},l})(),yf=function(l,h){return h.value=null};function g0(l){return uo(m0.prototype,function(p,_){this.db=l;var M=ao,w=null;if(_)try{M=_()}catch(k){w=k}var T=p._ctx,N=T.table,O=N.hook.reading.fire;this._ctx={table:N,index:T.index,isPrimKey:!T.index||N.schema.primKey.keyPath&&T.index===N.schema.primKey.name,range:M,keysOnly:!1,dir:"next",unique:"",algorithm:null,filter:null,replayFilter:null,justLimit:!0,isMatch:null,offset:0,limit:1/0,error:w,or:T.or,valueMapper:O!==de?O:null}})}function v0(l,h){return l<h?-1:l===h?0:1}function y0(l,h){return l>h?-1:l===h?0:1}function $n(l,h,p){var _=l instanceof xf?new l.Collection(l):l;return _._ctx.error=p?new p(h):new TypeError(h),_}function as(l){var h=new l.Collection(l,function(){return _f("")});return h._addAlgorithm(function(){return!1}),h}function _0(l){return l==="next"?function(h){return h.toUpperCase()}:function(h){return h.toLowerCase()}}function x0(l){return l==="next"?function(h){return h.toLowerCase()}:function(h){return h.toUpperCase()}}function b0(l,h,p,_,M,w){for(var T=Math.min(l.length,_.length),N=-1,O=0;O<T;++O){var k=h[O];if(k!==_[O])return M(l[O],p[O])<0?l.substr(0,O)+p[O]+p.substr(O+1):M(l[O],_[O])<0?l.substr(0,O)+_[O]+p.substr(O+1):N>=0?l.substr(0,N)+h[N]+p.substr(N+1):null;M(l[O],k)<0&&(N=O)}return T<_.length&&w==="next"?l+p.substr(l.length):T<l.length&&w==="prev"?l.substr(0,p.length):N<0?null:l.substr(0,N)+_[N]+p.substr(N+1)}function oa(l,h,p,_){var M,w,T,N,O,k,q,te=p.length;if(!p.every(function(Q){return typeof Q=="string"}))return $n(l,Zn);function ce(Q){M=_0(Q),w=x0(Q),T=Q==="next"?v0:y0;var fe=p.map(function(ue){return{lower:w(ue),upper:M(ue)}}).sort(function(ue,Se){return T(ue.lower,Se.lower)});N=fe.map(function(ue){return ue.upper}),O=fe.map(function(ue){return ue.lower}),k=Q,q=Q==="next"?"":_}ce("next");var ge=new l.Collection(l,function(){return nr(N[0],O[te-1]+_)});ge._ondirectionchange=function(Q){ce(Q)};var Y=0;return ge._addAlgorithm(function(Q,fe,ue){var Se=Q.key;if(typeof Se!="string")return!1;var ve=w(Se);if(h(ve,O,Y))return!0;for(var pe=null,me=Y;me<te;++me){var Ge=b0(Se,ve,N[me],O[me],T,k);Ge===null&&pe===null?Y=me+1:(pe===null||T(pe,Ge)>0)&&(pe=Ge)}return fe(pe!==null?function(){Q.continue(pe+q)}:ue),!1}),ge}function nr(l,h,p,_){return{type:2,lower:l,upper:h,lowerOpen:p,upperOpen:_}}function _f(l){return{type:1,lower:l,upper:l}}var xf=(function(){function l(){}return Object.defineProperty(l.prototype,"Collection",{get:function(){return this._ctx.table.db.Collection},enumerable:!1,configurable:!0}),l.prototype.between=function(h,p,_,M){_=_!==!1,M=M===!0;try{return this._cmp(h,p)>0||this._cmp(h,p)===0&&(_||M)&&!(_&&M)?as(this):new this.Collection(this,function(){return nr(h,p,!_,!M)})}catch{return $n(this,ln)}},l.prototype.equals=function(h){return h==null?$n(this,ln):new this.Collection(this,function(){return _f(h)})},l.prototype.above=function(h){return h==null?$n(this,ln):new this.Collection(this,function(){return nr(h,void 0,!0)})},l.prototype.aboveOrEqual=function(h){return h==null?$n(this,ln):new this.Collection(this,function(){return nr(h,void 0,!1)})},l.prototype.below=function(h){return h==null?$n(this,ln):new this.Collection(this,function(){return nr(void 0,h,!1,!0)})},l.prototype.belowOrEqual=function(h){return h==null?$n(this,ln):new this.Collection(this,function(){return nr(void 0,h)})},l.prototype.startsWith=function(h){return typeof h!="string"?$n(this,Zn):this.between(h,h+ht,!0,!0)},l.prototype.startsWithIgnoreCase=function(h){return h===""?this.startsWith(h):oa(this,function(p,_){return p.indexOf(_[0])===0},[h],ht)},l.prototype.equalsIgnoreCase=function(h){return oa(this,function(p,_){return p===_[0]},[h],"")},l.prototype.anyOfIgnoreCase=function(){var h=De.apply(ye,arguments);return h.length===0?as(this):oa(this,function(p,_){return _.indexOf(p)!==-1},h,"")},l.prototype.startsWithAnyOfIgnoreCase=function(){var h=De.apply(ye,arguments);return h.length===0?as(this):oa(this,function(p,_){return _.some(function(M){return p.indexOf(M)===0})},h,ht)},l.prototype.anyOf=function(){var h=this,p=De.apply(ye,arguments),_=this._cmp;try{p.sort(_)}catch{return $n(this,ln)}if(p.length===0)return as(this);var M=new this.Collection(this,function(){return nr(p[0],p[p.length-1])});M._ondirectionchange=function(T){_=T==="next"?h._ascending:h._descending,p.sort(_)};var w=0;return M._addAlgorithm(function(T,N,O){for(var k=T.key;_(k,p[w])>0;)if(++w,w===p.length)return N(O),!1;return _(k,p[w])===0?!0:(N(function(){T.continue(p[w])}),!1)}),M},l.prototype.notEqual=function(h){return this.inAnyRange([[tn,h],[h,this.db._maxKey]],{includeLowers:!1,includeUppers:!1})},l.prototype.noneOf=function(){var h=De.apply(ye,arguments);if(h.length===0)return new this.Collection(this);try{h.sort(this._ascending)}catch{return $n(this,ln)}var p=h.reduce(function(_,M){return _?_.concat([[_[_.length-1][1],M]]):[[tn,M]]},null);return p.push([h[h.length-1],this.db._maxKey]),this.inAnyRange(p,{includeLowers:!1,includeUppers:!1})},l.prototype.inAnyRange=function(h,p){var _=this,M=this._cmp,w=this._ascending,T=this._descending,N=this._min,O=this._max;if(h.length===0)return as(this);if(!h.every(function(me){return me[0]!==void 0&&me[1]!==void 0&&w(me[0],me[1])<=0}))return $n(this,"First argument to inAnyRange() must be an Array of two-value Arrays [lower,upper] where upper must not be lower than lower",Ie.InvalidArgument);var k=!p||p.includeLowers!==!1,q=p&&p.includeUppers===!0;function te(me,Ge){for(var ke=0,He=me.length;ke<He;++ke){var ot=me[ke];if(M(Ge[0],ot[1])<0&&M(Ge[1],ot[0])>0){ot[0]=N(ot[0],Ge[0]),ot[1]=O(ot[1],Ge[1]);break}}return ke===He&&me.push(Ge),me}var ce=w;function ge(me,Ge){return ce(me[0],Ge[0])}var Y;try{Y=h.reduce(te,[]),Y.sort(ge)}catch{return $n(this,ln)}var Q=0,fe=q?function(me){return w(me,Y[Q][1])>0}:function(me){return w(me,Y[Q][1])>=0},ue=k?function(me){return T(me,Y[Q][0])>0}:function(me){return T(me,Y[Q][0])>=0};function Se(me){return!fe(me)&&!ue(me)}var ve=fe,pe=new this.Collection(this,function(){return nr(Y[0][0],Y[Y.length-1][1],!k,!q)});return pe._ondirectionchange=function(me){me==="next"?(ve=fe,ce=w):(ve=ue,ce=T),Y.sort(ge)},pe._addAlgorithm(function(me,Ge,ke){for(var He=me.key;ve(He);)if(++Q,Q===Y.length)return Ge(ke),!1;return Se(He)?!0:(_._cmp(He,Y[Q][1])===0||_._cmp(He,Y[Q][0])===0||Ge(function(){ce===w?me.continue(Y[Q][0]):me.continue(Y[Q][1])}),!1)}),pe},l.prototype.startsWithAnyOf=function(){var h=De.apply(ye,arguments);return h.every(function(p){return typeof p=="string"})?h.length===0?as(this):this.inAnyRange(h.map(function(p){return[p,p+ht]})):$n(this,"startsWithAnyOf() only works with strings")},l})();function M0(l){return uo(xf.prototype,function(p,_,M){if(this.db=l,this._ctx={table:p,index:_===":id"?null:_,or:M},this._cmp=this._ascending=Ht,this._descending=function(w,T){return Ht(T,w)},this._max=function(w,T){return Ht(w,T)>0?w:T},this._min=function(w,T){return Ht(w,T)<0?w:T},this._IDBKeyRange=l._deps.IDBKeyRange,!this._IDBKeyRange)throw new Ie.MissingAPI})}function mi(l){return Fe(function(h){return ho(h),l(h.target.error),!1})}function ho(l){l.stopPropagation&&l.stopPropagation(),l.preventDefault&&l.preventDefault()}var aa="storagemutated",gl="x-storagemutated-1",ir=lo(null,aa),S0=(function(){function l(){}return l.prototype._lock=function(){return C(!Ve.global),++this._reculock,this._reculock===1&&!Ve.global&&(Ve.lockOwnerFor=this),this},l.prototype._unlock=function(){if(C(!Ve.global),--this._reculock===0)for(Ve.global||(Ve.lockOwnerFor=null);this._blockedFuncs.length>0&&!this._locked();){var h=this._blockedFuncs.shift();try{oe(h[1],h[0])}catch{}}return this},l.prototype._locked=function(){return this._reculock&&Ve.lockOwnerFor!==this},l.prototype.create=function(h){var p=this;if(!this.mode)return this;var _=this.db.idbdb,M=this.db._state.dbOpenError;if(C(!this.idbtrans),!h&&!_)switch(M&&M.name){case"DatabaseClosedError":throw new Ie.DatabaseClosed(M);case"MissingAPIError":throw new Ie.MissingAPI(M.message,M);default:throw new Ie.OpenFailed(M)}if(!this.active)throw new Ie.TransactionInactive;return C(this._completion._state===null),h=this.idbtrans=h||(this.db.core?this.db.core.transaction(this.storeNames,this.mode,{durability:this.chromeTransactionDurability}):_.transaction(this.storeNames,this.mode,{durability:this.chromeTransactionDurability})),h.onerror=Fe(function(w){ho(w),p._reject(h.error)}),h.onabort=Fe(function(w){ho(w),p.active&&p._reject(new Ie.Abort(h.error)),p.active=!1,p.on("abort").fire(w)}),h.oncomplete=Fe(function(){p.active=!1,p._resolve(),"mutatedParts"in h&&ir.storagemutated.fire(h.mutatedParts)}),this},l.prototype._promise=function(h,p,_){var M=this;if(h==="readwrite"&&this.mode!=="readwrite")return Ce(new Ie.ReadOnly("Transaction is readonly"));if(!this.active)return Ce(new Ie.TransactionInactive);if(this._locked())return new Pe(function(T,N){M._blockedFuncs.push([function(){M._promise(h,p,_).then(T,N)},Ve])});if(_)return Qt(function(){var T=new Pe(function(N,O){M._lock();var k=p(N,O,M);k&&k.then&&k.then(N,O)});return T.finally(function(){return M._unlock()}),T._lib=!0,T});var w=new Pe(function(T,N){var O=p(T,N,M);O&&O.then&&O.then(T,N)});return w._lib=!0,w},l.prototype._root=function(){return this.parent?this.parent._root():this},l.prototype.waitFor=function(h){var p=this._root(),_=Pe.resolve(h);if(p._waitingFor)p._waitingFor=p._waitingFor.then(function(){return _});else{p._waitingFor=_,p._waitingQueue=[];var M=p.idbtrans.objectStore(p.storeNames[0]);(function T(){for(++p._spinCount;p._waitingQueue.length;)p._waitingQueue.shift()();p._waitingFor&&(M.get(-1/0).onsuccess=T)})()}var w=p._waitingFor;return new Pe(function(T,N){_.then(function(O){return p._waitingQueue.push(Fe(T.bind(null,O)))},function(O){return p._waitingQueue.push(Fe(N.bind(null,O)))}).finally(function(){p._waitingFor===w&&(p._waitingFor=null)})})},l.prototype.abort=function(){this.active&&(this.active=!1,this.idbtrans&&this.idbtrans.abort(),this._reject(new Ie.Abort))},l.prototype.table=function(h){var p=this._memoizedTables||(this._memoizedTables={});if(f(p,h))return p[h];var _=this.schema[h];if(!_)throw new Ie.NotFound("Table "+h+" not part of transaction");var M=new this.db.Table(h,_,this);return M.core=this.db.core.table(h),p[h]=M,M},l})();function w0(l){return uo(S0.prototype,function(p,_,M,w,T){var N=this;p!=="readonly"&&_.forEach(function(O){var k,q=(k=M[O])===null||k===void 0?void 0:k.yProps;q&&(_=_.concat(q.map(function(te){return te.updatesTable})))}),this.db=l,this.mode=p,this.storeNames=_,this.schema=M,this.chromeTransactionDurability=w,this.idbtrans=null,this.on=lo(this,"complete","error","abort"),this.parent=T||null,this.active=!0,this._reculock=0,this._blockedFuncs=[],this._resolve=null,this._reject=null,this._waitingFor=null,this._waitingQueue=null,this._spinCount=0,this._completion=new Pe(function(O,k){N._resolve=O,N._reject=k}),this._completion.then(function(){N.active=!1,N.on.complete.fire()},function(O){var k=N.active;return N.active=!1,N.on.error.fire(O),N.parent?N.parent._reject(O):k&&N.idbtrans&&N.idbtrans.abort(),Ce(O)})})}function vl(l,h,p,_,M,w,T,N){return{name:l,keyPath:h,unique:p,multi:_,auto:M,compound:w,src:(p&&!T?"&":"")+(_?"*":"")+(M?"++":"")+bf(h),type:N}}function bf(l){return typeof l=="string"?l:l?"["+[].join.call(l,"+")+"]":""}function yl(l,h,p){return{name:l,primKey:h,indexes:p,mappedClass:null,idxByName:U(p,function(_){return[_.name,_]})}}function E0(l){return l.length===1?l[0]:l}var fo=function(l){try{return l.only([[]]),fo=function(){return[[]]},[[]]}catch{return fo=function(){return ht},ht}};function _l(l){return l==null?function(){}:typeof l=="string"?A0(l):function(h){return R(h,l)}}function A0(l){var h=l.split(".");return h.length===1?function(p){return p[l]}:function(p){return R(p,l)}}function Mf(l){return[].slice.call(l)}var T0=0;function po(l){return l==null?":id":typeof l=="string"?l:"[".concat(l.join("+"),"]")}function R0(l,h,p){function _(ce,ge){var Y=Mf(ce.objectStoreNames),Q=Y.length>0?ge.objectStore(Y[0]):{};return{schema:{name:ce.name,tables:Y.map(function(fe){return ge.objectStore(fe)}).map(function(fe){var ue=fe.keyPath,Se=fe.autoIncrement,ve=o(ue),pe=ue==null,me={},Ge={name:fe.name,primaryKey:{name:null,isPrimaryKey:!0,outbound:pe,compound:ve,keyPath:ue,autoIncrement:Se,unique:!0,extractKey:_l(ue)},indexes:Mf(fe.indexNames).map(function(ke){return fe.index(ke)}).map(function(ke){var He=ke.name,ot=ke.unique,kt=ke.multiEntry,ft=ke.keyPath,at=o(ft),Tt={name:He,compound:at,keyPath:ft,unique:ot,multiEntry:kt,extractKey:_l(ft)};return me[po(ft)]=Tt,Tt}),getIndexByKeyPath:function(ke){return me[po(ke)]}};return me[":id"]=Ge.primaryKey,ue!=null&&(me[po(ue)]=Ge.primaryKey),Ge})},hasGetAll:Y.length>0&&"getAll"in Q&&!(typeof navigator<"u"&&/Safari/.test(navigator.userAgent)&&!/(Chrome\/|Edge\/)/.test(navigator.userAgent)&&[].concat(navigator.userAgent.match(/Safari\/(\d*)/))[1]<604),hasIdb3Features:"getAllRecords"in Q}}function M(ce){if(ce.type===3)return null;if(ce.type===4)throw new Error("Cannot convert never type to IDBKeyRange");var ge=ce.lower,Y=ce.upper,Q=ce.lowerOpen,fe=ce.upperOpen,ue=ge===void 0?Y===void 0?null:h.upperBound(Y,!!fe):Y===void 0?h.lowerBound(ge,!!Q):h.bound(ge,Y,!!Q,!!fe);return ue}function w(ce){var ge=ce.name;function Y(ue){var Se=ue.trans,ve=ue.type,pe=ue.keys,me=ue.values,Ge=ue.range;return new Promise(function(ke,He){ke=Fe(ke);var ot=Se.objectStore(ge),kt=ot.keyPath==null,ft=ve==="put"||ve==="add";if(!ft&&ve!=="delete"&&ve!=="deleteRange")throw new Error("Invalid operation type: "+ve);var at=(pe||me||{length:1}).length;if(pe&&me&&pe.length!==me.length)throw new Error("Given keys array must have same length as given values array.");if(at===0)return ke({numFailures:0,failures:{},results:[],lastResult:void 0});var Tt,Ct=[],sn=[],dt=0,yn=function(Rn){++dt,ho(Rn)};if(ve==="deleteRange"){if(Ge.type===4)return ke({numFailures:dt,failures:sn,results:[],lastResult:void 0});Ge.type===3?Ct.push(Tt=ot.clear()):Ct.push(Tt=ot.delete(M(Ge)))}else{var ri=ft?kt?[me,pe]:[me,null]:[pe,null],Fn=ri[0],Ir=ri[1];if(ft)for(var Ln=0;Ln<at;++Ln)Ct.push(Tt=Ir&&Ir[Ln]!==void 0?ot[ve](Fn[Ln],Ir[Ln]):ot[ve](Fn[Ln])),Tt.onerror=yn;else for(var Ln=0;Ln<at;++Ln)Ct.push(Tt=ot[ve](Fn[Ln])),Tt.onerror=yn}var si=function(Rn){var Lr=Rn.target.result;Ct.forEach(function(gi,_a){return gi.error!=null&&(sn[_a]=gi.error)}),ke({numFailures:dt,failures:sn,results:ve==="delete"?pe:Ct.map(function(gi){return gi.result}),lastResult:Lr})};Tt.onerror=function(Rn){yn(Rn),si(Rn)},Tt.onsuccess=si})}function Q(ue){var Se=ue.trans,ve=ue.values,pe=ue.query,me=ue.reverse,Ge=ue.unique;return new Promise(function(ke,He){ke=Fe(ke);var ot=pe.index,kt=pe.range,ft=Se.objectStore(ge),at=ot.isPrimaryKey?ft:ft.index(ot.name),Tt=me?Ge?"prevunique":"prev":Ge?"nextunique":"next",Ct=ve||!("openKeyCursor"in at)?at.openCursor(M(kt),Tt):at.openKeyCursor(M(kt),Tt);Ct.onerror=mi(He),Ct.onsuccess=Fe(function(sn){var dt=Ct.result;if(!dt){ke(null);return}dt.___id=++T0,dt.done=!1;var yn=dt.continue.bind(dt),ri=dt.continuePrimaryKey;ri&&(ri=ri.bind(dt));var Fn=dt.advance.bind(dt),Ir=function(){throw new Error("Cursor not started")},Ln=function(){throw new Error("Cursor not stopped")};dt.trans=Se,dt.stop=dt.continue=dt.continuePrimaryKey=dt.advance=Ir,dt.fail=Fe(He),dt.next=function(){var si=this,Rn=1;return this.start(function(){return Rn--?si.continue():si.stop()}).then(function(){return si})},dt.start=function(si){var Rn=new Promise(function(gi,_a){gi=Fe(gi),Ct.onerror=mi(_a),dt.fail=_a,dt.stop=function(gv){dt.stop=dt.continue=dt.continuePrimaryKey=dt.advance=Ln,gi(gv)}}),Lr=function(){if(Ct.result)try{si()}catch(gi){dt.fail(gi)}else dt.done=!0,dt.start=function(){throw new Error("Cursor behind last entry")},dt.stop()};return Ct.onsuccess=Fe(function(gi){Ct.onsuccess=Lr,Lr()}),dt.continue=yn,dt.continuePrimaryKey=ri,dt.advance=Fn,Lr(),Rn},ke(dt)},He)})}function fe(ue,Se){return function(ve){return new Promise(function(pe,me){var Ge;pe=Fe(pe);var ke=ve.trans,He=ve.values,ot=ve.limit,kt=ve.query,ft=(Ge=ve.direction)!==null&&Ge!==void 0?Ge:"next",at=ot===1/0?void 0:ot,Tt=kt.index,Ct=kt.range,sn=ke.objectStore(ge),dt=Tt.isPrimaryKey?sn:sn.index(Tt.name),yn=M(Ct);if(ot===0)return pe({result:[]});if(Se){var ri={query:yn,count:at,direction:ft},Fn=He?dt.getAll(ri):dt.getAllKeys(ri);Fn.onsuccess=function(Rn){return pe({result:Rn.target.result})},Fn.onerror=mi(me)}else if(ue&&ft==="next"){var Fn=He?dt.getAll(yn,at):dt.getAllKeys(yn,at);Fn.onsuccess=function(Lr){return pe({result:Lr.target.result})},Fn.onerror=mi(me)}else{var Ir=0,Ln=He||!("openKeyCursor"in dt)?dt.openCursor(yn,ft):dt.openKeyCursor(yn,ft),si=[];Ln.onsuccess=function(){var Rn=Ln.result;if(!Rn)return pe({result:si});if(si.push(He?Rn.value:Rn.primaryKey),++Ir===ot)return pe({result:si});Rn.continue()},Ln.onerror=mi(me)}})}}return{name:ge,schema:ce,mutate:Y,getMany:function(ue){var Se=ue.trans,ve=ue.keys;return new Promise(function(pe,me){pe=Fe(pe);for(var Ge=Se.objectStore(ge),ke=ve.length,He=new Array(ke),ot=0,kt=0,ft,at=function(dt){var yn=dt.target;(He[yn._pos]=yn.result)!=null,++kt===ot&&pe(He)},Tt=mi(me),Ct=0;Ct<ke;++Ct){var sn=ve[Ct];sn!=null&&(ft=Ge.get(ve[Ct]),ft._pos=Ct,ft.onsuccess=at,ft.onerror=Tt,++ot)}ot===0&&pe(He)})},get:function(ue){var Se=ue.trans,ve=ue.key;return new Promise(function(pe,me){pe=Fe(pe);var Ge=Se.objectStore(ge),ke=Ge.get(ve);ke.onsuccess=function(He){return pe(He.target.result)},ke.onerror=mi(me)})},query:fe(O,k),openCursor:Q,count:function(ue){var Se=ue.query,ve=ue.trans,pe=Se.index,me=Se.range;return new Promise(function(Ge,ke){var He=ve.objectStore(ge),ot=pe.isPrimaryKey?He:He.index(pe.name),kt=M(me),ft=kt?ot.count(kt):ot.count();ft.onsuccess=Fe(function(at){return Ge(at.target.result)}),ft.onerror=mi(ke)})}}}var T=_(l,p),N=T.schema,O=T.hasGetAll,k=T.hasIdb3Features,q=N.tables.map(function(ce){return w(ce)}),te={};return q.forEach(function(ce){return te[ce.name]=ce}),{stack:"dbcore",transaction:l.transaction.bind(l),table:function(ce){var ge=te[ce];if(!ge)throw new Error("Table '".concat(ce,"' not found"));return te[ce]},MIN_KEY:-1/0,MAX_KEY:fo(h),schema:N}}function C0(l,h){return h.reduce(function(p,_){var M=_.create;return t(t({},p),M(p))},l)}function P0(l,h,p,_){var M=p.IDBKeyRange;p.indexedDB;var w=C0(R0(h,M,_),l.dbcore);return{dbcore:w}}function ca(l,h){var p=h.db,_=P0(l._middlewares,p,l._deps,h);l.core=_.dbcore,l.tables.forEach(function(M){var w=M.name;l.core.schema.tables.some(function(T){return T.name===w})&&(M.core=l.core.table(w),l[w]instanceof l.Table&&(l[w].core=M.core))})}function la(l,h,p,_){p.forEach(function(M){var w=_[M];h.forEach(function(T){var N=y(T,M);(!N||"value"in N&&N.value===void 0)&&(T===l.Transaction.prototype||T instanceof l.Transaction?v(T,M,{get:function(){return this.table(M)},set:function(O){m(this,M,{value:O,writable:!0,configurable:!0,enumerable:!0})}}):T[M]=new l.Table(M,w))})})}function xl(l,h){h.forEach(function(p){for(var _ in p)p[_]instanceof l.Table&&delete p[_]})}function I0(l,h){return l._cfg.version-h._cfg.version}function L0(l,h,p,_){var M=l._dbSchema;p.objectStoreNames.contains("$meta")&&!M.$meta&&(M.$meta=yl("$meta",wf("")[0],[]),l._storeNames.push("$meta"));var w=l._createTransaction("readwrite",l._storeNames,M);w.create(p),w._completion.catch(_);var T=w._reject.bind(w),N=Ve.transless||Ve;Qt(function(){if(Ve.trans=w,Ve.transless=N,h===0)s(M).forEach(function(O){Ml(p,O,M[O].primKey,M[O].indexes)}),ca(l,p),Pe.follow(function(){return l.on.populate.fire(w)}).catch(T);else return ca(l,p),N0(l,w,h).then(function(O){return O0(l,O,w,p)}).catch(T)})}function D0(l,h){Sf(l._dbSchema,h),h.db.version%10===0&&!h.objectStoreNames.contains("$meta")&&h.db.createObjectStore("$meta").add(Math.ceil(h.db.version/10-1),"version");var p=ha(l,l.idbdb,h);fa(l,l._dbSchema,h);for(var _=bl(p,l._dbSchema),M=function(k){if(k.change.length||k.recreate)return console.warn("Unable to patch indexes of table ".concat(k.name," because it has changes on the type of index or primary key.")),{value:void 0};var q=h.objectStore(k.name);k.add.forEach(function(te){Me&&console.debug("Dexie upgrade patch: Creating missing index ".concat(k.name,".").concat(te.src)),ua(q,te)})},w=0,T=_.change;w<T.length;w++){var N=T[w],O=M(N);if(typeof O=="object")return O.value}}function N0(l,h,p){return h.storeNames.includes("$meta")?h.table("$meta").get("version").then(function(_){return _??p}):Pe.resolve(p)}function O0(l,h,p,_){var M=[],w=l._versions,T=l._dbSchema=ha(l,l.idbdb,_),N=w.filter(function(k){return k._cfg.version>=h});if(N.length===0)return Pe.resolve();N.forEach(function(k){M.push(function(){var q=T,te=k._cfg.dbschema;fa(l,q,_),fa(l,te,_),T=l._dbSchema=te;var ce=bl(q,te);ce.add.forEach(function(Se){Ml(_,Se[0],Se[1].primKey,Se[1].indexes)}),ce.change.forEach(function(Se){if(Se.recreate)throw new Ie.Upgrade("Not yet support for changing primary key");var ve=_.objectStore(Se.name);Se.add.forEach(function(pe){return ua(ve,pe)}),Se.change.forEach(function(pe){ve.deleteIndex(pe.name),ua(ve,pe)}),Se.del.forEach(function(pe){return ve.deleteIndex(pe)})});var ge=k._cfg.contentUpgrade;if(ge&&k._cfg.version>h){ca(l,_),p._memoizedTables={};var Y=P(te);ce.del.forEach(function(Se){Y[Se]=q[Se]}),xl(l,[l.Transaction.prototype]),la(l,[l.Transaction.prototype],s(Y),Y),p.schema=Y;var Q=et(ge);Q&&jt();var fe,ue=Pe.follow(function(){if(fe=ge(p),fe&&Q){var Se=gn.bind(null,null);fe.then(Se,Se)}});return fe&&typeof fe.then=="function"?Pe.resolve(fe):ue.then(function(){return fe})}}),M.push(function(q){var te=k._cfg.dbschema;U0(te,q),xl(l,[l.Transaction.prototype]),la(l,[l.Transaction.prototype],l._storeNames,l._dbSchema),p.schema=l._dbSchema}),M.push(function(q){l.idbdb.objectStoreNames.contains("$meta")&&(Math.ceil(l.idbdb.version/10)===k._cfg.version?(l.idbdb.deleteObjectStore("$meta"),delete l._dbSchema.$meta,l._storeNames=l._storeNames.filter(function(te){return te!=="$meta"})):q.objectStore("$meta").put(k._cfg.version,"version"))})});function O(){return M.length?Pe.resolve(M.shift()(p.idbtrans)).then(O):Pe.resolve()}return O().then(function(){Sf(T,_)})}function bl(l,h){var p={del:[],add:[],change:[]},_;for(_ in l)h[_]||p.del.push(_);for(_ in h){var M=l[_],w=h[_];if(!M)p.add.push([_,w]);else{var T={name:_,def:w,recreate:!1,del:[],add:[],change:[]};if(""+(M.primKey.keyPath||"")!=""+(w.primKey.keyPath||"")||M.primKey.auto!==w.primKey.auto)T.recreate=!0,p.change.push(T);else{var N=M.idxByName,O=w.idxByName,k=void 0;for(k in N)O[k]||T.del.push(k);for(k in O){var q=N[k],te=O[k];q?q.src!==te.src&&T.change.push(te):T.add.push(te)}(T.del.length>0||T.add.length>0||T.change.length>0)&&p.change.push(T)}}}return p}function Ml(l,h,p,_){var M=l.db.createObjectStore(h,p.keyPath?{keyPath:p.keyPath,autoIncrement:p.auto}:{autoIncrement:p.auto});return _.forEach(function(w){return ua(M,w)}),M}function Sf(l,h){s(l).forEach(function(p){h.db.objectStoreNames.contains(p)||(Me&&console.debug("Dexie: Creating missing table",p),Ml(h,p,l[p].primKey,l[p].indexes))})}function U0(l,h){[].slice.call(h.db.objectStoreNames).forEach(function(p){return l[p]==null&&h.db.deleteObjectStore(p)})}function ua(l,h){l.createIndex(h.name,h.keyPath,{unique:h.unique,multiEntry:h.multi})}function ha(l,h,p){var _={},M=E(h.objectStoreNames,0);return M.forEach(function(w){for(var T=p.objectStore(w),N=T.keyPath,O=vl(bf(N),N||"",!0,!1,!!T.autoIncrement,N&&typeof N!="string",!0),k=[],q=0;q<T.indexNames.length;++q){var te=T.index(T.indexNames[q]);N=te.keyPath;var ce=vl(te.name,N,!!te.unique,!!te.multiEntry,!1,N&&typeof N!="string",!1);k.push(ce)}_[w]=yl(w,O,k)}),_}function F0(l,h,p){l.verno=h.version/10;var _=l._dbSchema=ha(l,h,p);l._storeNames=E(h.objectStoreNames,0),la(l,[l._allTables],s(_),_)}function B0(l,h){var p=ha(l,l.idbdb,h),_=bl(p,l._dbSchema);return!(_.add.length||_.change.some(function(M){return M.add.length||M.change.length}))}function fa(l,h,p){for(var _=p.db.objectStoreNames,M=0;M<_.length;++M){var w=_[M],T=p.objectStore(w);l._hasGetAll="getAll"in T;for(var N=0;N<T.indexNames.length;++N){var O=T.indexNames[N],k=T.index(O).keyPath,q=typeof k=="string"?k:"["+E(k).join("+")+"]";if(h[w]){var te=h[w].idxByName[q];te&&(te.name=O,delete h[w].idxByName[q],h[w].idxByName[O]=te)}}}typeof navigator<"u"&&/Safari/.test(navigator.userAgent)&&!/(Chrome\/|Edge\/)/.test(navigator.userAgent)&&r.WorkerGlobalScope&&r instanceof r.WorkerGlobalScope&&[].concat(navigator.userAgent.match(/Safari\/(\d*)/))[1]<604&&(l._hasGetAll=!1)}function wf(l){return l.split(",").map(function(h,p){var _,M=h.split(":"),w=(_=M[1])===null||_===void 0?void 0:_.trim();h=M[0].trim();var T=h.replace(/([&*]|\+\+)/g,""),N=/^\[/.test(T)?T.match(/^\[(.*)\]$/)[1].split("+"):T;return vl(T,N||null,/\&/.test(h),/\*/.test(h),/\+\+/.test(h),o(N),p===0,w)})}var k0=(function(){function l(){}return l.prototype._createTableSchema=function(h,p,_){return yl(h,p,_)},l.prototype._parseIndexSyntax=function(h){return wf(h)},l.prototype._parseStoresSpec=function(h,p){var _=this;s(h).forEach(function(M){if(h[M]!==null){var w=_._parseIndexSyntax(h[M]),T=w.shift();if(!T)throw new Ie.Schema("Invalid schema for table "+M+": "+h[M]);if(T.unique=!0,T.multi)throw new Ie.Schema("Primary key cannot be multiEntry*");w.forEach(function(O){if(O.auto)throw new Ie.Schema("Only primary key can be marked as autoIncrement (++)");if(!O.keyPath)throw new Ie.Schema("Index must have a name and cannot be an empty string")});var N=_._createTableSchema(M,T,w);p[M]=N}})},l.prototype.stores=function(h){var p=this.db;this._cfg.storesSource=this._cfg.storesSource?a(this._cfg.storesSource,h):h;var _=p._versions,M={},w={};return _.forEach(function(T){a(M,T._cfg.storesSource),w=T._cfg.dbschema={},T._parseStoresSpec(M,w)}),p._dbSchema=w,xl(p,[p._allTables,p,p.Transaction.prototype]),la(p,[p._allTables,p,p.Transaction.prototype,this._cfg.tables],s(w),w),p._storeNames=s(w),this},l.prototype.upgrade=function(h){return this._cfg.contentUpgrade=wt(this._cfg.contentUpgrade||j,h),this},l})();function z0(l){return uo(k0.prototype,function(p){this.db=l,this._cfg={version:p,storesSource:null,dbschema:{},tables:{},contentUpgrade:null}})}var mo=H0();function H0(){if(typeof FinalizationRegistry<"u"&&typeof WeakRef<"u"){var l=new Set,h=new FinalizationRegistry(function(T){l.delete(T)}),p=function(){return Array.from(l).map(function(T){return T.deref()}).filter(function(T){return T!==void 0})},_=function(T){var N=new WeakRef(T._novip);if(l.add(N),h.register(T._novip,N,N),l.size>T._options.maxConnections){var O=l.values().next().value;l.delete(O),h.unregister(O)}},M=function(T){if(T)for(var N=l.values(),O=N.next();!O.done;){var k=O.value;if(k.deref()===T._novip){l.delete(k),h.unregister(k);return}O=N.next()}};return{toArray:p,add:_,remove:M}}else{var w=[],p=function(){return w},_=function(k){w.push(k._novip)},M=function(k){if(k){var q=w.indexOf(k._novip);q!==-1&&w.splice(q,1)}};return{toArray:p,add:_,remove:M}}}function Sl(l,h){var p=l._dbNamesDB;return p||(p=l._dbNamesDB=new Fi(ii,{addons:[],indexedDB:l,IDBKeyRange:h}),p.version(1).stores({dbnames:"name"})),p.table("dbnames")}function wl(l){return l&&typeof l.databases=="function"}function V0(l){var h=l.indexedDB,p=l.IDBKeyRange;return wl(h)?Promise.resolve(h.databases()).then(function(_){return _.map(function(M){return M.name}).filter(function(M){return M!==ii})}):Sl(h,p).toCollection().primaryKeys()}function G0(l,h){var p=l.indexedDB,_=l.IDBKeyRange;!wl(p)&&h!==ii&&Sl(p,_).put({name:h}).catch(j)}function W0(l,h){var p=l.indexedDB,_=l.IDBKeyRange;!wl(p)&&h!==ii&&Sl(p,_).delete(h).catch(j)}function El(l){return Qt(function(){return Ve.letThrough=!0,l()})}function X0(){var l=!navigator.userAgentData&&/Safari\//.test(navigator.userAgent)&&!/Chrom(e|ium)\//.test(navigator.userAgent);if(!l||!indexedDB.databases)return Promise.resolve();var h;return new Promise(function(p){var _=function(){return indexedDB.databases().finally(p)};h=setInterval(_,100),_()}).finally(function(){return clearInterval(h)})}var Al;function Tl(l){return!("from"in l)}var In=function(l,h){if(this)a(this,arguments.length?{d:1,from:l,to:arguments.length>1?h:l}:{d:0});else{var p=new In;return l&&"d"in l&&a(p,l),p}};d(In.prototype,(Al={add:function(l){return vo(this,l),this},addKey:function(l){return go(this,l,l),this},addKeys:function(l){var h=this;return l.forEach(function(p){return go(h,p,p)}),this},hasKey:function(l){var h=da(this).next(l).value;return h&&Ht(h.from,l)<=0&&Ht(h.to,l)>=0}},Al[Ee]=function(){return da(this)},Al));function go(l,h,p){var _=Ht(h,p);if(!isNaN(_)){if(_>0)throw RangeError();if(Tl(l))return a(l,{from:h,to:p,d:1});var M=l.l,w=l.r;if(Ht(p,l.from)<0)return M?go(M,h,p):l.l={from:h,to:p,d:1,l:null,r:null},Af(l);if(Ht(h,l.to)>0)return w?go(w,h,p):l.r={from:h,to:p,d:1,l:null,r:null},Af(l);Ht(h,l.from)<0&&(l.from=h,l.l=null,l.d=w?w.d+1:1),Ht(p,l.to)>0&&(l.to=p,l.r=null,l.d=l.l?l.l.d+1:1);var T=!l.r;M&&!l.l&&vo(l,M),w&&T&&vo(l,w)}}function vo(l,h){function p(_,M){var w=M.from,T=M.to,N=M.l,O=M.r;go(_,w,T),N&&p(_,N),O&&p(_,O)}Tl(h)||p(l,h)}function Ef(l,h){var p=da(h),_=p.next();if(_.done)return!1;for(var M=_.value,w=da(l),T=w.next(M.from),N=T.value;!_.done&&!T.done;){if(Ht(N.from,M.to)<=0&&Ht(N.to,M.from)>=0)return!0;Ht(M.from,N.from)<0?M=(_=p.next(N.from)).value:N=(T=w.next(M.from)).value}return!1}function da(l){var h=Tl(l)?null:{s:0,n:l};return{next:function(p){for(var _=arguments.length>0;h;)switch(h.s){case 0:if(h.s=1,_)for(;h.n.l&&Ht(p,h.n.from)<0;)h={up:h,n:h.n.l,s:1};else for(;h.n.l;)h={up:h,n:h.n.l,s:1};case 1:if(h.s=2,!_||Ht(p,h.n.to)<=0)return{value:h.n,done:!1};case 2:if(h.n.r){h.s=3,h={up:h,n:h.n.r,s:0};continue}case 3:h=h.up}return{done:!0}}}}function Af(l){var h,p,_=(((h=l.r)===null||h===void 0?void 0:h.d)||0)-(((p=l.l)===null||p===void 0?void 0:p.d)||0),M=_>1?"r":_<-1?"l":"";if(M){var w=M==="r"?"l":"r",T=t({},l),N=l[M];l.from=N.from,l.to=N.to,l[M]=N[M],T[M]=N[w],l[w]=T,T.d=Tf(T)}l.d=Tf(l)}function Tf(l){var h=l.r,p=l.l;return(h?p?Math.max(h.d,p.d):h.d:p?p.d:0)+1}function pa(l,h){return s(h).forEach(function(p){l[p]?vo(l[p],h[p]):l[p]=$(h[p])}),l}function Rl(l,h){return l.all||h.all||Object.keys(l).some(function(p){return h[p]&&Ef(h[p],l[p])})}var Cr={},Cl={},Pl=!1;function ma(l,h){pa(Cl,l),Pl||(Pl=!0,setTimeout(function(){Pl=!1;var p=Cl;Cl={},Il(p,!1)},0))}function Il(l,h){h===void 0&&(h=!1);var p=new Set;if(l.all)for(var _=0,M=Object.values(Cr);_<M.length;_++){var w=M[_];Rf(w,l,p,h)}else for(var T in l){var N=/^idb\:\/\/(.*)\/(.*)\//.exec(T);if(N){var O=N[1],k=N[2],w=Cr["idb://".concat(O,"/").concat(k)];w&&Rf(w,l,p,h)}}p.forEach(function(q){return q()})}function Rf(l,h,p,_){for(var M=[],w=0,T=Object.entries(l.queries.query);w<T.length;w++){for(var N=T[w],O=N[0],k=N[1],q=[],te=0,ce=k;te<ce.length;te++){var ge=ce[te];Rl(h,ge.obsSet)?ge.subscribers.forEach(function(ue){return p.add(ue)}):_&&q.push(ge)}_&&M.push([O,q])}if(_)for(var Y=0,Q=M;Y<Q.length;Y++){var fe=Q[Y],O=fe[0],q=fe[1];l.queries.query[O]=q}}function q0(l){var h=l._state,p=l._deps.indexedDB;if(h.isBeingOpened||l.idbdb)return h.dbReadyPromise.then(function(){return h.dbOpenError?Ce(h.dbOpenError):l});h.isBeingOpened=!0,h.dbOpenError=null,h.openComplete=!1;var _=h.openCanceller,M=Math.round(l.verno*10),w=!1;function T(){if(h.openCanceller!==_)throw new Ie.DatabaseClosed("db.open() was cancelled")}var N=h.dbReadyResolve,O=null,k=!1,q=function(){return new Pe(function(ce,ge){if(T(),!p)throw new Ie.MissingAPI;var Y=l.name,Q=h.autoSchema||!M?p.open(Y):p.open(Y,M);if(!Q)throw new Ie.MissingAPI;Q.onerror=mi(ge),Q.onblocked=Fe(l._fireOnBlocked),Q.onupgradeneeded=Fe(function(fe){if(O=Q.transaction,h.autoSchema&&!l._options.allowEmptyDB){Q.onerror=ho,O.abort(),Q.result.close();var ue=p.deleteDatabase(Y);ue.onsuccess=ue.onerror=Fe(function(){ge(new Ie.NoSuchDatabase("Database ".concat(Y," doesnt exist")))})}else{O.onerror=mi(ge);var Se=fe.oldVersion>Math.pow(2,62)?0:fe.oldVersion;k=Se<1,l.idbdb=Q.result,w&&D0(l,O),L0(l,Se/10,O,ge)}},ge),Q.onsuccess=Fe(function(){O=null;var fe=l.idbdb=Q.result,ue=E(fe.objectStoreNames);if(ue.length>0)try{var Se=fe.transaction(E0(ue),"readonly");if(h.autoSchema)F0(l,fe,Se);else if(fa(l,l._dbSchema,Se),!B0(l,Se)&&!w)return console.warn("Dexie SchemaDiff: Schema was extended without increasing the number passed to db.version(). Dexie will add missing parts and increment native version number to workaround this."),fe.close(),M=fe.version+1,w=!0,ce(q());ca(l,Se)}catch{}mo.add(l),fe.onversionchange=Fe(function(ve){h.vcFired=!0,l.on("versionchange").fire(ve)}),fe.onclose=Fe(function(){l.close({disableAutoOpen:!1})}),k&&G0(l._deps,Y),ce()},ge)}).catch(function(ce){switch(ce?.name){case"UnknownError":if(h.PR1398_maxLoop>0)return h.PR1398_maxLoop--,console.warn("Dexie: Workaround for Chrome UnknownError on open()"),q();break;case"VersionError":if(M>0)return M=0,q();break}return Pe.reject(ce)})},te=typeof navigator<"u"&&!!p&&p===r.indexedDB;return Pe.race([_,(te?X0():Pe.resolve()).then(q)]).then(function(){return T(),h.onReadyBeingFired=[],Pe.resolve(El(function(){return l.on.ready.fire(l.vip)})).then(function ce(){if(h.onReadyBeingFired.length>0){var ge=h.onReadyBeingFired.reduce(wt,j);return h.onReadyBeingFired=[],Pe.resolve(El(function(){return ge(l.vip)})).then(ce)}})}).finally(function(){h.openCanceller===_&&(h.onReadyBeingFired=null,h.isBeingOpened=!1)}).catch(function(ce){h.dbOpenError=ce;try{O&&O.abort()}catch{}return _===h.openCanceller&&l._close(),Ce(ce)}).finally(function(){h.openComplete=!0,N()}).then(function(){if(k){var ce={};l.tables.forEach(function(ge){ge.schema.indexes.forEach(function(Y){Y.name&&(ce["idb://".concat(l.name,"/").concat(ge.name,"/").concat(Y.name)]=new In(-1/0,[[[]]]))}),ce["idb://".concat(l.name,"/").concat(ge.name,"/")]=ce["idb://".concat(l.name,"/").concat(ge.name,"/:dels")]=new In(-1/0,[[[]]])}),ir(aa).fire(ce),Il(ce,!0)}return l})}function Ll(l){var h=function(T){return l.next(T)},p=function(T){return l.throw(T)},_=w(h),M=w(p);function w(T){return function(N){var O=T(N),k=O.value;return O.done?k:!k||typeof k.then!="function"?o(k)?Promise.all(k).then(_,M):_(k):k.then(_,M)}}return w(h)()}function K0(l,h,p){var _=arguments.length;if(_<2)throw new Ie.InvalidArgument("Too few arguments");for(var M=new Array(_-1);--_;)M[_-1]=arguments[_];p=M.pop();var w=re(M);return[l,w,p]}function Cf(l,h,p,_,M){return Pe.resolve().then(function(){var w=Ve.transless||Ve,T=l._createTransaction(h,p,l._dbSchema,_);T.explicit=!0;var N={trans:T,transless:w};if(_)T.idbtrans=_.idbtrans;else try{T.create(),T.idbtrans._explicit=!0,l._state.PR1398_maxLoop=3}catch(te){return te.name===_t.InvalidState&&l.isOpen()&&--l._state.PR1398_maxLoop>0?(console.warn("Dexie: Need to reopen db"),l.close({disableAutoOpen:!1}),l.open().then(function(){return Cf(l,h,p,null,M)})):Ce(te)}var O=et(M);O&&jt();var k,q=Pe.follow(function(){if(k=M.call(T,T),k)if(O){var te=gn.bind(null,null);k.then(te,te)}else typeof k.next=="function"&&typeof k.throw=="function"&&(k=Ll(k))},N);return(k&&typeof k.then=="function"?Pe.resolve(k).then(function(te){return T.active?te:Ce(new Ie.PrematureCommit("Transaction committed too early. See http://bit.ly/2kdckMn"))}):q.then(function(){return k})).then(function(te){return _&&T._resolve(),T._completion.then(function(){return te})}).catch(function(te){return T._reject(te),Ce(te)})})}function ga(l,h,p){for(var _=o(l)?l.slice():[l],M=0;M<p;++M)_.push(h);return _}function Y0(l){return t(t({},l),{table:function(h){var p=l.table(h),_=p.schema,M=Object.create(null),w=[];function T(Q,fe,ue){var Se=po(Q),ve=M[Se]=M[Se]||[],pe=Q==null?0:typeof Q=="string"?1:Q.length,me=fe>0,Ge=t(t({},ue),{name:me?"".concat(Se,"(virtual-from:").concat(ue.name,")"):ue.name,lowLevelIndex:ue,isVirtual:me,keyTail:fe,keyLength:pe,extractKey:_l(Q),unique:!me&&ue.unique});if(ve.push(Ge),Ge.isPrimaryKey||w.push(Ge),pe>1){var ke=pe===2?Q[0]:Q.slice(0,pe-1);T(ke,fe+1,ue)}return ve.sort(function(He,ot){return He.keyTail-ot.keyTail}),Ge}var N=T(_.primaryKey.keyPath,0,_.primaryKey);M[":id"]=[N];for(var O=0,k=_.indexes;O<k.length;O++){var q=k[O];T(q.keyPath,0,q)}function te(Q){var fe=M[po(Q)];return fe&&fe[0]}function ce(Q,fe){return{type:Q.type===1?2:Q.type,lower:ga(Q.lower,Q.lowerOpen?l.MAX_KEY:l.MIN_KEY,fe),lowerOpen:!0,upper:ga(Q.upper,Q.upperOpen?l.MIN_KEY:l.MAX_KEY,fe),upperOpen:!0}}function ge(Q){var fe=Q.query.index;return fe.isVirtual?t(t({},Q),{query:{index:fe.lowLevelIndex,range:ce(Q.query.range,fe.keyTail)}}):Q}var Y=t(t({},p),{schema:t(t({},_),{primaryKey:N,indexes:w,getIndexByKeyPath:te}),count:function(Q){return p.count(ge(Q))},query:function(Q){return p.query(ge(Q))},openCursor:function(Q){var fe=Q.query.index,ue=fe.keyTail,Se=fe.isVirtual,ve=fe.keyLength;if(!Se)return p.openCursor(Q);function pe(me){function Ge(He){He!=null?me.continue(ga(He,Q.reverse?l.MAX_KEY:l.MIN_KEY,ue)):Q.unique?me.continue(me.key.slice(0,ve).concat(Q.reverse?l.MIN_KEY:l.MAX_KEY,ue)):me.continue()}var ke=Object.create(me,{continue:{value:Ge},continuePrimaryKey:{value:function(He,ot){me.continuePrimaryKey(ga(He,l.MAX_KEY,ue),ot)}},primaryKey:{get:function(){return me.primaryKey}},key:{get:function(){var He=me.key;return ve===1?He[0]:He.slice(0,ve)}},value:{get:function(){return me.value}}});return ke}return p.openCursor(ge(Q)).then(function(me){return me&&pe(me)})}});return Y}})}var j0={stack:"dbcore",name:"VirtualIndexMiddleware",level:1,create:Y0};function Dl(l,h,p,_){return p=p||{},_=_||"",s(l).forEach(function(M){if(!f(h,M))p[_+M]=void 0;else{var w=l[M],T=h[M];if(typeof w=="object"&&typeof T=="object"&&w&&T){var N=be(w),O=be(T);N!==O?p[_+M]=h[M]:N==="Object"?Dl(w,T,p,_+M+"."):w!==T&&(p[_+M]=h[M])}else w!==T&&(p[_+M]=h[M])}}),s(h).forEach(function(M){f(l,M)||(p[_+M]=h[M])}),p}function Nl(l,h){return h.type==="delete"?h.keys:h.keys||h.values.map(l.extractKey)}var Z0={stack:"dbcore",name:"HooksMiddleware",level:2,create:function(l){return t(t({},l),{table:function(h){var p=l.table(h),_=p.schema.primaryKey,M=t(t({},p),{mutate:function(w){var T=Ve.trans,N=T.table(h).hook,O=N.deleting,k=N.creating,q=N.updating;switch(w.type){case"add":if(k.fire===j)break;return T._promise("readwrite",function(){return te(w)},!0);case"put":if(k.fire===j&&q.fire===j)break;return T._promise("readwrite",function(){return te(w)},!0);case"delete":if(O.fire===j)break;return T._promise("readwrite",function(){return te(w)},!0);case"deleteRange":if(O.fire===j)break;return T._promise("readwrite",function(){return ce(w)},!0)}return p.mutate(w);function te(Y){var Q=Ve.trans,fe=Y.keys||Nl(_,Y);if(!fe)throw new Error("Keys missing");return Y=Y.type==="add"||Y.type==="put"?t(t({},Y),{keys:fe}):t({},Y),Y.type!=="delete"&&(Y.values=n([],Y.values,!0)),Y.keys&&(Y.keys=n([],Y.keys,!0)),J0(p,Y,fe).then(function(ue){var Se=fe.map(function(ve,pe){var me=ue[pe],Ge={onerror:null,onsuccess:null};if(Y.type==="delete")O.fire.call(Ge,ve,me,Q);else if(Y.type==="add"||me===void 0){var ke=k.fire.call(Ge,ve,Y.values[pe],Q);ve==null&&ke!=null&&(ve=ke,Y.keys[pe]=ve,_.outbound||z(Y.values[pe],_.keyPath,ve))}else{var He=Dl(me,Y.values[pe]),ot=q.fire.call(Ge,He,ve,me,Q);if(ot){var kt=Y.values[pe];Object.keys(ot).forEach(function(ft){f(kt,ft)?kt[ft]=ot[ft]:z(kt,ft,ot[ft])})}}return Ge});return p.mutate(Y).then(function(ve){for(var pe=ve.failures,me=ve.results,Ge=ve.numFailures,ke=ve.lastResult,He=0;He<fe.length;++He){var ot=me?me[He]:fe[He],kt=Se[He];ot==null?kt.onerror&&kt.onerror(pe[He]):kt.onsuccess&&kt.onsuccess(Y.type==="put"&&ue[He]?Y.values[He]:ot)}return{failures:pe,results:me,numFailures:Ge,lastResult:ke}}).catch(function(ve){return Se.forEach(function(pe){return pe.onerror&&pe.onerror(ve)}),Promise.reject(ve)})})}function ce(Y){return ge(Y.trans,Y.range,1e4)}function ge(Y,Q,fe){return p.query({trans:Y,values:!1,query:{index:_,range:Q},limit:fe}).then(function(ue){var Se=ue.result;return te({type:"delete",keys:Se,trans:Y}).then(function(ve){return ve.numFailures>0?Promise.reject(ve.failures[0]):Se.length<fe?{failures:[],numFailures:0,lastResult:void 0}:ge(Y,t(t({},Q),{lower:Se[Se.length-1],lowerOpen:!0}),fe)})})}}});return M}})}};function J0(l,h,p){return h.type==="add"?Promise.resolve([]):l.getMany({trans:h.trans,keys:p,cache:"immutable"})}function Pf(l,h,p){try{if(!h||h.keys.length<l.length)return null;for(var _=[],M=0,w=0;M<h.keys.length&&w<l.length;++M)Ht(h.keys[M],l[w])===0&&(_.push(p?W(h.values[M]):h.values[M]),++w);return _.length===l.length?_:null}catch{return null}}var $0={stack:"dbcore",level:-1,create:function(l){return{table:function(h){var p=l.table(h);return t(t({},p),{getMany:function(_){if(!_.cache)return p.getMany(_);var M=Pf(_.keys,_.trans._cache,_.cache==="clone");return M?Pe.resolve(M):p.getMany(_).then(function(w){return _.trans._cache={keys:_.keys,values:_.cache==="clone"?W(w):w},w})},mutate:function(_){return _.type!=="add"&&(_.trans._cache=null),p.mutate(_)}})}}}};function If(l,h){return l.trans.mode==="readonly"&&!!l.subscr&&!l.trans.explicit&&l.trans.db._options.cache!=="disabled"&&!h.schema.primaryKey.outbound}function Lf(l,h){switch(l){case"query":return h.values&&!h.unique;case"get":return!1;case"getMany":return!1;case"count":return!1;case"openCursor":return!1}}var Q0={stack:"dbcore",level:0,name:"Observability",create:function(l){var h=l.schema.name,p=new In(l.MIN_KEY,l.MAX_KEY);return t(t({},l),{transaction:function(_,M,w){if(Ve.subscr&&M!=="readonly")throw new Ie.ReadOnly("Readwrite transaction in liveQuery context. Querier source: ".concat(Ve.querier));return l.transaction(_,M,w)},table:function(_){var M=l.table(_),w=M.schema,T=w.primaryKey,N=w.indexes,O=T.extractKey,k=T.outbound,q=T.autoIncrement&&N.filter(function(Y){return Y.compound&&Y.keyPath.includes(T.keyPath)}),te=t(t({},M),{mutate:function(Y){var Q,fe,ue=Y.trans,Se=Y.mutatedParts||(Y.mutatedParts={}),ve=function(Tt){var Ct="idb://".concat(h,"/").concat(_,"/").concat(Tt);return Se[Ct]||(Se[Ct]=new In)},pe=ve(""),me=ve(":dels"),Ge=Y.type,ke=Y.type==="deleteRange"?[Y.range]:Y.type==="delete"?[Y.keys]:Y.values.length<50?[Nl(T,Y).filter(function(Tt){return Tt!=null}),Y.values]:[],He=ke[0],ot=ke[1],kt=Y.trans._cache;if(o(He)){pe.addKeys(He);var ft=Ge==="delete"||He.length===ot.length?Pf(He,kt):null;ft||me.addKeys(He),(ft||ot)&&ev(ve,w,ft,ot)}else if(He){var at={from:(Q=He.lower)!==null&&Q!==void 0?Q:l.MIN_KEY,to:(fe=He.upper)!==null&&fe!==void 0?fe:l.MAX_KEY};me.add(at),pe.add(at)}else pe.add(p),me.add(p),w.indexes.forEach(function(Tt){return ve(Tt.name).add(p)});return M.mutate(Y).then(function(Tt){return He&&(Y.type==="add"||Y.type==="put")&&(pe.addKeys(Tt.results),q&&q.forEach(function(Ct){for(var sn=Y.values.map(function(Fn){return Ct.extractKey(Fn)}),dt=Ct.keyPath.findIndex(function(Fn){return Fn===T.keyPath}),yn=0,ri=Tt.results.length;yn<ri;++yn)sn[yn][dt]=Tt.results[yn];ve(Ct.name).addKeys(sn)})),ue.mutatedParts=pa(ue.mutatedParts||{},Se),Tt})}}),ce=function(Y){var Q,fe,ue=Y.query,Se=ue.index,ve=ue.range;return[Se,new In((Q=ve.lower)!==null&&Q!==void 0?Q:l.MIN_KEY,(fe=ve.upper)!==null&&fe!==void 0?fe:l.MAX_KEY)]},ge={get:function(Y){return[T,new In(Y.key)]},getMany:function(Y){return[T,new In().addKeys(Y.keys)]},count:ce,query:ce,openCursor:ce};return s(ge).forEach(function(Y){te[Y]=function(Q){var fe=Ve.subscr,ue=!!fe,Se=If(Ve,M)&&Lf(Y,Q),ve=Se?Q.obsSet={}:fe;if(ue){var pe=function(ft){var at="idb://".concat(h,"/").concat(_,"/").concat(ft);return ve[at]||(ve[at]=new In)},me=pe(""),Ge=pe(":dels"),ke=ge[Y](Q),He=ke[0],ot=ke[1];if(Y==="query"&&He.isPrimaryKey&&!Q.values?Ge.add(ot):pe(He.name||"").add(ot),!He.isPrimaryKey)if(Y==="count")Ge.add(p);else{var kt=Y==="query"&&k&&Q.values&&M.query(t(t({},Q),{values:!1}));return M[Y].apply(this,arguments).then(function(ft){if(Y==="query"){if(k&&Q.values)return kt.then(function(sn){var dt=sn.result;return me.addKeys(dt),ft});var at=Q.values?ft.result.map(O):ft.result;Q.values?me.addKeys(at):Ge.addKeys(at)}else if(Y==="openCursor"){var Tt=ft,Ct=Q.values;return Tt&&Object.create(Tt,{key:{get:function(){return Ge.addKey(Tt.primaryKey),Tt.key}},primaryKey:{get:function(){var sn=Tt.primaryKey;return Ge.addKey(sn),sn}},value:{get:function(){return Ct&&me.addKey(Tt.primaryKey),Tt.value}}})}return ft})}}return M[Y].apply(this,arguments)}}),te}})}};function ev(l,h,p,_){function M(w){var T=l(w.name||"");function N(k){return k!=null?w.extractKey(k):null}var O=function(k){return w.multiEntry&&o(k)?k.forEach(function(q){return T.addKey(q)}):T.addKey(k)};(p||_).forEach(function(k,q){var te=p&&N(p[q]),ce=_&&N(_[q]);Ht(te,ce)!==0&&(te!=null&&O(te),ce!=null&&O(ce))})}h.indexes.forEach(M)}function Df(l,h,p){if(p.numFailures===0)return h;if(h.type==="deleteRange")return null;var _=h.keys?h.keys.length:"values"in h&&h.values?h.values.length:1;if(p.numFailures===_)return null;var M=t({},h);return o(M.keys)&&(M.keys=M.keys.filter(function(w,T){return!(T in p.failures)})),"values"in M&&o(M.values)&&(M.values=M.values.filter(function(w,T){return!(T in p.failures)})),M}function tv(l,h){return h.lower===void 0?!0:h.lowerOpen?Ht(l,h.lower)>0:Ht(l,h.lower)>=0}function nv(l,h){return h.upper===void 0?!0:h.upperOpen?Ht(l,h.upper)<0:Ht(l,h.upper)<=0}function Ol(l,h){return tv(l,h)&&nv(l,h)}function Nf(l,h,p,_,M,w){if(!p||p.length===0)return l;var T=h.query.index,N=T.multiEntry,O=h.query.range,k=_.schema.primaryKey,q=k.extractKey,te=T.extractKey,ce=(T.lowLevelIndex||T).extractKey,ge=p.reduce(function(Q,fe){var ue=Q,Se=[];if(fe.type==="add"||fe.type==="put")for(var ve=new In,pe=fe.values.length-1;pe>=0;--pe){var me=fe.values[pe],Ge=q(me);if(!ve.hasKey(Ge)){var ke=te(me);(N&&o(ke)?ke.some(function(at){return Ol(at,O)}):Ol(ke,O))&&(ve.addKey(Ge),Se.push(me))}}switch(fe.type){case"add":{var He=new In().addKeys(h.values?Q.map(function(at){return q(at)}):Q);ue=Q.concat(h.values?Se.filter(function(at){var Tt=q(at);return He.hasKey(Tt)?!1:(He.addKey(Tt),!0)}):Se.map(function(at){return q(at)}).filter(function(at){return He.hasKey(at)?!1:(He.addKey(at),!0)}));break}case"put":{var ot=new In().addKeys(fe.values.map(function(at){return q(at)}));ue=Q.filter(function(at){return!ot.hasKey(h.values?q(at):at)}).concat(h.values?Se:Se.map(function(at){return q(at)}));break}case"delete":var kt=new In().addKeys(fe.keys);ue=Q.filter(function(at){return!kt.hasKey(h.values?q(at):at)});break;case"deleteRange":var ft=fe.range;ue=Q.filter(function(at){return!Ol(q(at),ft)});break}return ue},l);if(ge===l)return l;var Y=function(Q,fe){return Ht(ce(Q),ce(fe))||Ht(q(Q),q(fe))};return ge.sort(h.direction==="prev"||h.direction==="prevunique"?function(Q,fe){return Y(fe,Q)}:Y),h.limit&&h.limit<1/0&&(ge.length>h.limit?ge.length=h.limit:l.length===h.limit&&ge.length<h.limit&&(M.dirty=!0)),w?Object.freeze(ge):ge}function Of(l,h){return Ht(l.lower,h.lower)===0&&Ht(l.upper,h.upper)===0&&!!l.lowerOpen==!!h.lowerOpen&&!!l.upperOpen==!!h.upperOpen}function iv(l,h,p,_){if(l===void 0)return h!==void 0?-1:0;if(h===void 0)return 1;var M=Ht(l,h);if(M===0){if(p&&_)return 0;if(p)return 1;if(_)return-1}return M}function rv(l,h,p,_){if(l===void 0)return h!==void 0?1:0;if(h===void 0)return-1;var M=Ht(l,h);if(M===0){if(p&&_)return 0;if(p)return-1;if(_)return 1}return M}function sv(l,h){return iv(l.lower,h.lower,l.lowerOpen,h.lowerOpen)<=0&&rv(l.upper,h.upper,l.upperOpen,h.upperOpen)>=0}function ov(l,h,p,_){var M,w=Cr["idb://".concat(l,"/").concat(h)];if(!w)return[];var T=w.queries[p];if(!T)return[null,!1,w,null];var N=_.query?_.query.index.name:null,O=T[N||""];if(!O)return[null,!1,w,null];switch(p){case"query":var k=(M=_.direction)!==null&&M!==void 0?M:"next",q=O.find(function(ge){var Y;return ge.req.limit===_.limit&&ge.req.values===_.values&&((Y=ge.req.direction)!==null&&Y!==void 0?Y:"next")===k&&Of(ge.req.query.range,_.query.range)});if(q)return[q,!0,w,O];var te=O.find(function(ge){var Y,Q="limit"in ge.req?ge.req.limit:1/0;return Q>=_.limit&&((Y=ge.req.direction)!==null&&Y!==void 0?Y:"next")===k&&(_.values?ge.req.values:!0)&&sv(ge.req.query.range,_.query.range)});return[te,!1,w,O];case"count":var ce=O.find(function(ge){return Of(ge.req.query.range,_.query.range)});return[ce,!!ce,w,O]}}function av(l,h,p,_){l.subscribers.add(p),_.addEventListener("abort",function(){l.subscribers.delete(p),l.subscribers.size===0&&cv(l,h)})}function cv(l,h){setTimeout(function(){l.subscribers.size===0&&he(h,l)},3e3)}var lv={stack:"dbcore",level:0,name:"Cache",create:function(l){var h=l.schema.name,p=t(t({},l),{transaction:function(_,M,w){var T=l.transaction(_,M,w);if(M==="readwrite"){var N=new AbortController,O=N.signal,k=function(q){return function(){if(N.abort(),M==="readwrite"){for(var te=new Set,ce=0,ge=_;ce<ge.length;ce++){var Y=ge[ce],Q=Cr["idb://".concat(h,"/").concat(Y)];if(Q){var fe=l.table(Y),ue=Q.optimisticOps.filter(function(Ct){return Ct.trans===T});if(T._explicit&&q&&T.mutatedParts)for(var Se=0,ve=Object.values(Q.queries.query);Se<ve.length;Se++)for(var pe=ve[Se],me=0,Ge=pe.slice();me<Ge.length;me++){var ke=Ge[me];Rl(ke.obsSet,T.mutatedParts)&&(he(pe,ke),ke.subscribers.forEach(function(Ct){return te.add(Ct)}))}else if(ue.length>0){Q.optimisticOps=Q.optimisticOps.filter(function(Ct){return Ct.trans!==T});for(var He=0,ot=Object.values(Q.queries.query);He<ot.length;He++)for(var pe=ot[He],kt=0,ft=pe.slice();kt<ft.length;kt++){var ke=ft[kt];if(ke.res!=null&&T.mutatedParts)if(q&&!ke.dirty){var at=Object.isFrozen(ke.res),Tt=Nf(ke.res,ke.req,ue,fe,ke,at);ke.dirty?(he(pe,ke),ke.subscribers.forEach(function(dt){return te.add(dt)})):Tt!==ke.res&&(ke.res=Tt,ke.promise=Pe.resolve({result:Tt}))}else ke.dirty&&he(pe,ke),ke.subscribers.forEach(function(dt){return te.add(dt)})}}}}te.forEach(function(Ct){return Ct()})}}};T.addEventListener("abort",k(!1),{signal:O}),T.addEventListener("error",k(!1),{signal:O}),T.addEventListener("complete",k(!0),{signal:O})}return T},table:function(_){var M=l.table(_),w=M.schema.primaryKey,T=t(t({},M),{mutate:function(N){var O=Ve.trans;if(w.outbound||O.db._options.cache==="disabled"||O.explicit||O.idbtrans.mode!=="readwrite")return M.mutate(N);var k=Cr["idb://".concat(h,"/").concat(_)];if(!k)return M.mutate(N);var q=M.mutate(N);return(N.type==="add"||N.type==="put")&&(N.values.length>=50||Nl(w,N).some(function(te){return te==null}))?q.then(function(te){var ce=t(t({},N),{values:N.values.map(function(Y,Q){var fe;if(te.failures[Q])return Y;var ue=!((fe=w.keyPath)===null||fe===void 0)&&fe.includes(".")?W(Y):t({},Y);return z(ue,w.keyPath,te.results[Q]),ue})}),ge=Df(k,ce,te);k.optimisticOps.push(ge),queueMicrotask(function(){return N.mutatedParts&&ma(N.mutatedParts)})}):(k.optimisticOps.push(N),N.mutatedParts&&ma(N.mutatedParts),q.then(function(te){if(te.numFailures>0){he(k.optimisticOps,N);var ce=Df(k,N,te);ce&&k.optimisticOps.push(ce),N.mutatedParts&&ma(N.mutatedParts)}}),q.catch(function(){he(k.optimisticOps,N),N.mutatedParts&&ma(N.mutatedParts)})),q},query:function(N){var O;if(!If(Ve,M)||!Lf("query",N))return M.query(N);var k=((O=Ve.trans)===null||O===void 0?void 0:O.db._options.cache)==="immutable",q=Ve,te=q.requery,ce=q.signal,ge=ov(h,_,"query",N),Y=ge[0],Q=ge[1],fe=ge[2],ue=ge[3];if(Y&&Q)Y.obsSet=N.obsSet;else{var Se=M.query(N).then(function(ve){var pe=ve.result;if(Y&&(Y.res=pe),k){for(var me=0,Ge=pe.length;me<Ge;++me)Object.freeze(pe[me]);Object.freeze(pe)}return ve}).catch(function(ve){return ue&&Y&&he(ue,Y),Promise.reject(ve)});Y={obsSet:N.obsSet,promise:Se,subscribers:new Set,type:"query",req:N,dirty:!1},ue?ue.push(Y):(ue=[Y],fe||(fe=Cr["idb://".concat(h,"/").concat(_)]={queries:{query:{},count:{}},objs:new Map,optimisticOps:[],unsignaledParts:{}}),fe.queries.query[N.query.index.name||""]=ue)}return av(Y,ue,te,ce),Y.promise.then(function(ve){var pe=Nf(ve.result,N,fe?.optimisticOps,M,Y,k);return{result:k?pe:W(pe)}})}});return T}});return p}};function va(l,h){return new Proxy(l,{get:function(p,_,M){return _==="db"?h:Reflect.get(p,_,M)}})}var Fi=(function(){function l(h,p){var _=this;this._middlewares={},this.verno=0;var M=l.dependencies;this._options=p=t({addons:l.addons,autoOpen:!0,indexedDB:M.indexedDB,IDBKeyRange:M.IDBKeyRange,cache:"cloned",maxConnections:pi},p),this._deps={indexedDB:p.indexedDB,IDBKeyRange:p.IDBKeyRange};var w=p.addons;this._dbSchema={},this._versions=[],this._storeNames=[],this._allTables={},this.idbdb=null,this._novip=this;var T={dbOpenError:null,isBeingOpened:!1,onReadyBeingFired:null,openComplete:!1,dbReadyResolve:j,dbReadyPromise:null,cancelOpen:j,openCanceller:null,autoSchema:!0,PR1398_maxLoop:3,autoOpen:p.autoOpen};T.dbReadyPromise=new Pe(function(O){T.dbReadyResolve=O}),T.openCanceller=new Pe(function(O,k){T.cancelOpen=k}),this._state=T,this.name=h,this.on=lo(this,"populate","blocked","versionchange","close",{ready:[wt,j]}),this.once=function(O,k){var q=function(){for(var te=[],ce=0;ce<arguments.length;ce++)te[ce]=arguments[ce];_.on(O).unsubscribe(q),k.apply(_,te)};return _.on(O,q)},this.on.ready.subscribe=S(this.on.ready.subscribe,function(O){return function(k,q){l.vip(function(){var te=_._state;if(te.openComplete)te.dbOpenError||Pe.resolve().then(k),q&&O(k);else if(te.onReadyBeingFired)te.onReadyBeingFired.push(k),q&&O(k);else{O(k);var ce=_;q||O(function ge(){ce.on.ready.unsubscribe(k),ce.on.ready.unsubscribe(ge)})}})}}),this.Collection=g0(this),this.Table=d0(this),this.Transaction=w0(this),this.Version=z0(this),this.WhereClause=M0(this),this.on("versionchange",function(O){O.newVersion>0?console.warn("Another connection wants to upgrade database '".concat(_.name,"'. Closing db now to resume the upgrade.")):console.warn("Another connection wants to delete database '".concat(_.name,"'. Closing db now to resume the delete request.")),_.close({disableAutoOpen:!1})}),this.on("blocked",function(O){!O.newVersion||O.newVersion<O.oldVersion?console.warn("Dexie.delete('".concat(_.name,"') was blocked")):console.warn("Upgrade '".concat(_.name,"' blocked by other connection holding version ").concat(O.oldVersion/10))}),this._maxKey=fo(p.IDBKeyRange),this._createTransaction=function(O,k,q,te){return new _.Transaction(O,k,q,_._options.chromeTransactionDurability,te)},this._fireOnBlocked=function(O){_.on("blocked").fire(O),mo.toArray().filter(function(k){return k.name===_.name&&k!==_&&!k._state.vcFired}).map(function(k){return k.on("versionchange").fire(O)})},this.use($0),this.use(lv),this.use(Q0),this.use(j0),this.use(Z0);var N=new Proxy(this,{get:function(O,k,q){if(k==="_vip")return!0;if(k==="table")return function(ce){return va(_.table(ce),N)};var te=Reflect.get(O,k,q);return te instanceof mf?va(te,N):k==="tables"?te.map(function(ce){return va(ce,N)}):k==="_createTransaction"?function(){var ce=te.apply(this,arguments);return va(ce,N)}:te}});this.vip=N,w.forEach(function(O){return O(_)})}return l.prototype.version=function(h){if(isNaN(h)||h<.1)throw new Ie.Type("Given version is not a positive number");if(h=Math.round(h*10)/10,this.idbdb||this._state.isBeingOpened)throw new Ie.Schema("Cannot add version when database is open");this.verno=Math.max(this.verno,h);var p=this._versions,_=p.filter(function(M){return M._cfg.version===h})[0];return _||(_=new this.Version(h),p.push(_),p.sort(I0),_.stores({}),this._state.autoSchema=!1,_)},l.prototype._whenReady=function(h){var p=this;return this.idbdb&&(this._state.openComplete||Ve.letThrough||this._vip)?h():new Pe(function(_,M){if(p._state.openComplete)return M(new Ie.DatabaseClosed(p._state.dbOpenError));if(!p._state.isBeingOpened){if(!p._state.autoOpen){M(new Ie.DatabaseClosed);return}p.open().catch(j)}p._state.dbReadyPromise.then(_,M)}).then(h)},l.prototype.use=function(h){var p=h.stack,_=h.create,M=h.level,w=h.name;w&&this.unuse({stack:p,name:w});var T=this._middlewares[p]||(this._middlewares[p]=[]);return T.push({stack:p,create:_,level:M??10,name:w}),T.sort(function(N,O){return N.level-O.level}),this},l.prototype.unuse=function(h){var p=h.stack,_=h.name,M=h.create;return p&&this._middlewares[p]&&(this._middlewares[p]=this._middlewares[p].filter(function(w){return M?w.create!==M:_?w.name!==_:!1})),this},l.prototype.open=function(){var h=this;return oe(Xt,function(){return q0(h)})},l.prototype._close=function(){this.on.close.fire(new CustomEvent("close"));var h=this._state;if(mo.remove(this),this.idbdb){try{this.idbdb.close()}catch{}this.idbdb=null}h.isBeingOpened||(h.dbReadyPromise=new Pe(function(p){h.dbReadyResolve=p}),h.openCanceller=new Pe(function(p,_){h.cancelOpen=_}))},l.prototype.close=function(h){var p=h===void 0?{disableAutoOpen:!0}:h,_=p.disableAutoOpen,M=this._state;_?(M.isBeingOpened&&M.cancelOpen(new Ie.DatabaseClosed),this._close(),M.autoOpen=!1,M.dbOpenError=new Ie.DatabaseClosed):(this._close(),M.autoOpen=this._options.autoOpen||M.isBeingOpened,M.openComplete=!1,M.dbOpenError=null)},l.prototype.delete=function(h){var p=this;h===void 0&&(h={disableAutoOpen:!0});var _=arguments.length>0&&typeof arguments[0]!="object",M=this._state;return new Pe(function(w,T){var N=function(){p.close(h);var O=p._deps.indexedDB.deleteDatabase(p.name);O.onsuccess=Fe(function(){W0(p._deps,p.name),w()}),O.onerror=mi(T),O.onblocked=p._fireOnBlocked};if(_)throw new Ie.InvalidArgument("Invalid closeOptions argument to db.delete()");M.isBeingOpened?M.dbReadyPromise.then(N):N()})},l.prototype.backendDB=function(){return this.idbdb},l.prototype.isOpen=function(){return this.idbdb!==null},l.prototype.hasBeenClosed=function(){var h=this._state.dbOpenError;return h&&h.name==="DatabaseClosedError"},l.prototype.hasFailed=function(){return this._state.dbOpenError!==null},l.prototype.dynamicallyOpened=function(){return this._state.autoSchema},Object.defineProperty(l.prototype,"tables",{get:function(){var h=this;return s(this._allTables).map(function(p){return h._allTables[p]})},enumerable:!1,configurable:!0}),l.prototype.transaction=function(){var h=K0.apply(this,arguments);return this._transaction.apply(this,h)},l.prototype._transaction=function(h,p,_){var M=this,w=Ve.trans;(!w||w.db!==this||h.indexOf("!")!==-1)&&(w=null);var T=h.indexOf("?")!==-1;h=h.replace("!","").replace("?","");var N,O;try{if(O=p.map(function(q){var te=q instanceof M.Table?q.name:q;if(typeof te!="string")throw new TypeError("Invalid table argument to Dexie.transaction(). Only Table or String are allowed");return te}),h=="r"||h===Ti)N=Ti;else if(h=="rw"||h==Zt)N=Zt;else throw new Ie.InvalidArgument("Invalid transaction mode: "+h);if(w){if(w.mode===Ti&&N===Zt)if(T)w=null;else throw new Ie.SubTransaction("Cannot enter a sub-transaction with READWRITE mode when parent transaction is READONLY");w&&O.forEach(function(q){if(w&&w.storeNames.indexOf(q)===-1)if(T)w=null;else throw new Ie.SubTransaction("Table "+q+" not included in parent transaction.")}),T&&w&&!w.active&&(w=null)}}catch(q){return w?w._promise(null,function(te,ce){ce(q)}):Ce(q)}var k=Cf.bind(null,this,N,O,w,_);return w?w._promise(N,k,"lock"):Ve.trans?oe(Ve.transless,function(){return M._whenReady(k)}):this._whenReady(k)},l.prototype.table=function(h){if(!f(this._allTables,h))throw new Ie.InvalidTable("Table ".concat(h," does not exist"));return this._allTables[h]},l})(),uv=typeof Symbol<"u"&&"observable"in Symbol?Symbol.observable:"@@observable",hv=(function(){function l(h){this._subscribe=h}return l.prototype.subscribe=function(h,p,_){return this._subscribe(!h||typeof h=="function"?{next:h,error:p,complete:_}:h)},l.prototype[uv]=function(){return this},l})(),ya;try{ya={indexedDB:r.indexedDB||r.mozIndexedDB||r.webkitIndexedDB||r.msIndexedDB,IDBKeyRange:r.IDBKeyRange||r.webkitIDBKeyRange}}catch{ya={indexedDB:null,IDBKeyRange:null}}function Uf(l){var h=!1,p,_=new hv(function(M){var w=et(l);function T(ue){var Se=Ai();try{w&&jt();var ve=Qt(l,ue);return w&&(ve=ve.finally(gn)),ve}finally{Se&&L()}}var N=!1,O,k={},q={},te={get closed(){return N},unsubscribe:function(){N||(N=!0,O&&O.abort(),ce&&ir.storagemutated.unsubscribe(Q))}};M.start&&M.start(te);var ce=!1,ge=function(){return st(fe)};function Y(){return Rl(q,k)}var Q=function(ue){pa(k,ue),Y()&&ge()},fe=function(){if(!(N||!ya.indexedDB)){k={};var ue={};O&&O.abort(),O=new AbortController;var Se={subscr:ue,signal:O.signal,requery:ge,querier:l,trans:null},ve=T(Se);ce||(ir.storagemutated.subscribe(Q),ce=!0),Promise.resolve(ve).then(function(pe){h=!0,p=pe,!(N||Se.signal.aborted)&&(Y()?ge():(q=ue,Y()?ge():(k={},st(function(){return!N&&M.next&&M.next(pe)}))))},function(pe){N||Se.signal.aborted||(h=!1,["DatabaseClosedError","AbortError"].includes(pe?.name)||N||st(function(){N||M.error&&M.error(pe)}))})}};return setTimeout(ge,0),te});return _.hasValue=function(){return h},_.getValue=function(){return p},_}var Pr=Fi;d(Pr,t(t({},I),{delete:function(l){var h=new Pr(l,{addons:[]});return h.delete()},exists:function(l){return new Pr(l,{addons:[]}).open().then(function(h){return h.close(),!0}).catch("NoSuchDatabaseError",function(){return!1})},getDatabaseNames:function(l){try{return V0(Pr.dependencies).then(l)}catch{return Ce(new Ie.MissingAPI)}},defineClass:function(){function l(h){a(this,h)}return l},ignoreTransaction:function(l){return Ve.trans?oe(Ve.transless||Xt,l):l()},vip:El,async:function(l){return function(){try{var h=Ll(l.apply(this,arguments));return!h||typeof h.then!="function"?Pe.resolve(h):h}catch(p){return Ce(p)}}},spawn:function(l,h,p){try{var _=Ll(l.apply(p,h||[]));return!_||typeof _.then!="function"?Pe.resolve(_):_}catch(M){return Ce(M)}},currentTransaction:{get:function(){return Ve.trans||null}},waitFor:function(l,h){var p=Pe.resolve(typeof l=="function"?Pr.ignoreTransaction(l):l).timeout(h||6e4);return Ve.trans?Ve.trans.waitFor(p):p},Promise:Pe,debug:{get:function(){return Me},set:function(l){Vt(l)}},derive:b,extend:a,props:d,override:S,Events:lo,on:ir,liveQuery:Uf,extendObservabilitySet:pa,getByKeyPath:R,setByKeyPath:z,delByKeyPath:A,shallowClone:P,deepClone:W,getObjectDiff:Dl,cmp:Ht,asap:B,minKey:tn,addons:[],connections:{get:mo.toArray},errnames:_t,dependencies:ya,cache:Cr,semVer:Ft,version:Ft.split(".").map(function(l){return parseInt(l)}).reduce(function(l,h,p){return l+h/Math.pow(10,p*2)})})),Pr.maxKey=fo(Pr.dependencies.IDBKeyRange),typeof dispatchEvent<"u"&&typeof addEventListener<"u"&&(ir(aa,function(l){if(!rr){var h;h=new CustomEvent(gl,{detail:l}),rr=!0,dispatchEvent(h),rr=!1}}),addEventListener(gl,function(l){var h=l.detail;rr||Ul(h)}));function Ul(l){var h=rr;try{rr=!0,ir.storagemutated.fire(l),Il(l,!0)}finally{rr=h}}var rr=!1,sr,Fl=function(){};typeof BroadcastChannel<"u"&&(Fl=function(){sr=new BroadcastChannel(gl),sr.onmessage=function(l){return l.data&&Ul(l.data)}},Fl(),typeof sr.unref=="function"&&sr.unref(),ir(aa,function(l){rr||sr.postMessage(l)})),typeof addEventListener<"u"&&(addEventListener("pagehide",function(l){if(!Fi.disableBfCache&&l.persisted){Me&&console.debug("Dexie: handling persisted pagehide"),sr?.close();for(var h=0,p=mo.toArray();h<p.length;h++){var _=p[h];_.close({disableAutoOpen:!1})}}}),addEventListener("pageshow",function(l){!Fi.disableBfCache&&l.persisted&&(Me&&console.debug("Dexie: handling persisted pageshow"),Fl(),Ul({all:new In(-1/0,[[]])}))}));function fv(l){return new co({add:l})}function dv(l){return new co({remove:l})}function pv(l,h){return new co({replacePrefix:[l,h]})}Pe.rejectionMapper=F,Vt(Me);var mv=Object.freeze({__proto__:null,DEFAULT_MAX_CONNECTIONS:pi,Dexie:Fi,Entity:na,PropModification:co,RangeSet:In,add:fv,cmp:Ht,default:Fi,liveQuery:Uf,mergeRanges:vo,rangesOverlap:Ef,remove:dv,replacePrefix:pv});return t(Fi,mv,{default:Fi}),Fi}))});_e();xe();_e();xe();var Nr={hunger:{label:"Tokluk",initial:64,perMinute:12},energy:{label:"Enerji",initial:82,perMinute:7},hygiene:{label:"Hijyen",initial:72,perMinute:6},fun:{label:"E\u011Flence",initial:55,perMinute:9},social:{label:"Sosyallik",initial:46,perMinute:5},bladder:{label:"Tuvalet",initial:84,perMinute:11}},yo=1440*60,Wn=Object.keys(Nr),_o=()=>Object.fromEntries(Wn.map(i=>[i,Nr[i].initial]));function xa(i,e){if(!Number.isFinite(e)||e<=0)return;let t=Math.min(e,yo);for(let n of Wn)i[n]*=Math.exp(-Nr[n].perMinute*t/6e3)}function xo(i,e){return i[e]??(e==="fun"?i.happiness:0)??0}function kf(i,e){for(let t of Wn)i[t]=Math.min(100,Math.max(0,i[t]+xo(e,t)))}function zf(i){let e=Wn.reduce((s,o)=>i[s]<=i[o]?s:o),t=Wn.reduce((s,o)=>s+i[o],0)/Wn.length,n=Math.round(.65*t+.35*i[e]);return{label:i[e]<=10?"\xC7ok k\xF6t\xFC":i[e]<=25||n<40?"Huzursuz":n<55?"\u0130dare eder":n<75?"\u0130yi":"Harika",lowest:e}}_e();xe();function Hf(i){let e=document.querySelector("#needs"),t=e.querySelector("summary"),n=e.querySelector("div");e.open=innerHeight>=580;let r=Wn.map(s=>{let o=document.createElement("button");o.type="button",o.innerHTML="<span></span><output></output><i></i>",o.querySelector("span").textContent=Nr[s].label,o.onclick=()=>i(s),n.append(o);let a=o.querySelector("output"),c=o.querySelector("i");return{key:s,button:o,bar:c,output:a}});return s=>{let{label:o,lowest:a}=zf(s),c="Ruh h\xE2li \xB7 "+o+(s[a]<=25?"  \u2014  "+Nr[a].label+" d\xFC\u015F\xFCk":"");t.textContent!==c&&(t.textContent=c);for(let{key:u,button:f,bar:d,output:m}of r){let v=Math.round(s[u]);m.value!==String(v)&&(m.value=String(v),f.setAttribute("aria-label",Nr[u].label+" "+v+"/100, kar\u015F\u0131la"),d.style.setProperty("--value",v+"%"),d.style.setProperty("--tone",v<=25?"#be4934":v<50?"#d49332":"#348568"))}}}_e();xe();var Av=0,Vf=1,Tv=2;var Ip=1,th=2,Wi=3,Pi=0,qn=1,Xn=2;var dr=0,Is=1,Gf=2,Wf=3,Xf=4,Rv=5,zr=100,Cv=101,Pv=102,qf=103,Kf=104,Iv=200,Lv=201,Dv=202,Nv=203,_u=204,xu=205,Ov=206,Uv=207,Fv=208,Bv=209,kv=210,zv=211,Hv=212,Vv=213,Gv=214,Wv=0,Xv=1,qv=2,$a=3,Kv=4,Yv=5,jv=6,Zv=7,Lp=0,Jv=1,$v=2,pr=0,Qv=1,ey=2,ty=3,ny=4,iy=5,ry=6,Yf="attached",sy="detached",Dp=300,Ns=301,Os=302,bu=303,Mu=304,Lc=306,qr=1e3,ti=1001,Uo=1002,_n=1003,Qa=1004;var Io=1005;var zn=1006,nh=1007;var gr=1008;var mr=1009,oy=1010,ay=1011,ih=1012,Np=1013,hr=1014,Xi=1015,Fo=1016,Op=1017,Up=1018,Gr=1020,cy=1021,ai=1023,ly=1024,uy=1025,Wr=1026,Us=1027,hy=1028,Fp=1029,fy=1030,Bp=1031,kp=1033,kl=33776,zl=33777,Hl=33778,Vl=33779,jf=35840,Zf=35841,Jf=35842,$f=35843,zp=36196,Qf=37492,ed=37496,td=37808,nd=37809,id=37810,rd=37811,sd=37812,od=37813,ad=37814,cd=37815,ld=37816,ud=37817,hd=37818,fd=37819,dd=37820,pd=37821,Gl=36492,md=36494,gd=36495,dy=36283,vd=36284,yd=36285,_d=36286;var Fs=2300,Kr=2301,Wl=2302,xd=2400,bd=2401,Md=2402,py=2500;var Hp=0,Dc=1,jo=2,Vp=3e3,Xr=3001,my=3200,gy=3201,Gp=0,vy=1,ci="",fn="srgb",bn="srgb-linear",rh="display-p3",Nc="display-p3-linear",ec="linear",hn="srgb",tc="rec709",nc="p3";var cs=7680;var Sd=519,yy=512,_y=513,xy=514,Wp=515,by=516,My=517,Sy=518,wy=519,Su=35044;var wd="300 es",wu=1035,qi=2e3,ic=2001,vr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let r=this._listeners[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},Dn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ed=1234567,Lo=Math.PI/180,Bs=180/Math.PI;function bi(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Dn[i&255]+Dn[i>>8&255]+Dn[i>>16&255]+Dn[i>>24&255]+"-"+Dn[e&255]+Dn[e>>8&255]+"-"+Dn[e>>16&15|64]+Dn[e>>24&255]+"-"+Dn[t&63|128]+Dn[t>>8&255]+"-"+Dn[t>>16&255]+Dn[t>>24&255]+Dn[n&255]+Dn[n>>8&255]+Dn[n>>16&255]+Dn[n>>24&255]).toLowerCase()}function On(i,e,t){return Math.max(e,Math.min(t,i))}function sh(i,e){return(i%e+e)%e}function Ey(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)}function Ay(i,e,t){return i!==e?(t-i)/(e-i):0}function Do(i,e,t){return(1-t)*i+t*e}function Ty(i,e,t,n){return Do(i,e,1-Math.exp(-t*n))}function Ry(i,e=1){return e-Math.abs(sh(i,e*2)-e)}function Cy(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Py(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Iy(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Ly(i,e){return i+Math.random()*(e-i)}function Dy(i){return i*(.5-Math.random())}function Ny(i){i!==void 0&&(Ed=i);let e=Ed+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Oy(i){return i*Lo}function Uy(i){return i*Bs}function Eu(i){return(i&i-1)===0&&i!==0}function Fy(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function rc(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function By(i,e,t,n,r){let s=Math.cos,o=Math.sin,a=s(t/2),c=o(t/2),u=s((e+n)/2),f=o((e+n)/2),d=s((e-n)/2),m=o((e-n)/2),v=s((n-e)/2),b=o((n-e)/2);switch(r){case"XYX":i.set(a*f,c*d,c*m,a*u);break;case"YZY":i.set(c*m,a*f,c*d,a*u);break;case"ZXZ":i.set(c*d,c*m,a*f,a*u);break;case"XZX":i.set(a*f,c*b,c*v,a*u);break;case"YXY":i.set(c*v,a*f,c*b,a*u);break;case"ZYZ":i.set(c*b,c*v,a*f,a*u);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Ci(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function en(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Oc={DEG2RAD:Lo,RAD2DEG:Bs,generateUUID:bi,clamp:On,euclideanModulo:sh,mapLinear:Ey,inverseLerp:Ay,lerp:Do,damp:Ty,pingpong:Ry,smoothstep:Cy,smootherstep:Py,randInt:Iy,randFloat:Ly,randFloatSpread:Dy,seededRandom:Ny,degToRad:Oy,radToDeg:Uy,isPowerOfTwo:Eu,ceilPowerOfTwo:Fy,floorPowerOfTwo:rc,setQuaternionFromProperEuler:By,normalize:en,denormalize:Ci},Rt=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(On(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*r+e.x,this.y=s*r+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ut=class i{constructor(e,t,n,r,s,o,a,c,u){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,c,u)}set(e,t,n,r,s,o,a,c,u){let f=this.elements;return f[0]=e,f[1]=r,f[2]=a,f[3]=t,f[4]=s,f[5]=c,f[6]=n,f[7]=o,f[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[3],c=n[6],u=n[1],f=n[4],d=n[7],m=n[2],v=n[5],b=n[8],x=r[0],y=r[3],g=r[6],E=r[1],S=r[4],C=r[7],B=r[2],U=r[5],R=r[8];return s[0]=o*x+a*E+c*B,s[3]=o*y+a*S+c*U,s[6]=o*g+a*C+c*R,s[1]=u*x+f*E+d*B,s[4]=u*y+f*S+d*U,s[7]=u*g+f*C+d*R,s[2]=m*x+v*E+b*B,s[5]=m*y+v*S+b*U,s[8]=m*g+v*C+b*R,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],u=e[7],f=e[8];return t*o*f-t*a*u-n*s*f+n*a*c+r*s*u-r*o*c}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],u=e[7],f=e[8],d=f*o-a*u,m=a*c-f*s,v=u*s-o*c,b=t*d+n*m+r*v;if(b===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/b;return e[0]=d*x,e[1]=(r*u-f*n)*x,e[2]=(a*n-r*o)*x,e[3]=m*x,e[4]=(f*t-r*c)*x,e[5]=(r*s-a*t)*x,e[6]=v*x,e[7]=(n*c-u*t)*x,e[8]=(o*t-n*s)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,o,a){let c=Math.cos(s),u=Math.sin(s);return this.set(n*c,n*u,-n*(c*o+u*a)+o+e,-r*u,r*c,-r*(-u*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Xl.makeScale(e,t)),this}rotate(e){return this.premultiply(Xl.makeRotation(-e)),this}translate(e,t){return this.premultiply(Xl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Xl=new Ut;function Xp(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Bo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ky(){let i=Bo("canvas");return i.style.display="block",i}var Ad={};function No(i){i in Ad||(Ad[i]=!0,console.warn(i))}var Td=new Ut().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Rd=new Ut().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),ba={[bn]:{transfer:ec,primaries:tc,toReference:i=>i,fromReference:i=>i},[fn]:{transfer:hn,primaries:tc,toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[Nc]:{transfer:ec,primaries:nc,toReference:i=>i.applyMatrix3(Rd),fromReference:i=>i.applyMatrix3(Td)},[rh]:{transfer:hn,primaries:nc,toReference:i=>i.convertSRGBToLinear().applyMatrix3(Rd),fromReference:i=>i.applyMatrix3(Td).convertLinearToSRGB()}},zy=new Set([bn,Nc]),Kt={enabled:!0,_workingColorSpace:bn,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!zy.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,e,t){if(this.enabled===!1||e===t||!e||!t)return i;let n=ba[e].toReference,r=ba[t].fromReference;return r(n(i))},fromWorkingColorSpace:function(i,e){return this.convert(i,this._workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this._workingColorSpace)},getPrimaries:function(i){return ba[i].primaries},getTransfer:function(i){return i===ci?ec:ba[i].transfer}};function Ls(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ql(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ls,sc=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{ls===void 0&&(ls=Bo("canvas")),ls.width=e.width,ls.height=e.height;let n=ls.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=ls}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Bo("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Ls(s[o]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ls(t[n]/255)*255):t[n]=Ls(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Hy=0,oc=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Hy++}),this.uuid=bi(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Kl(r[o].image)):s.push(Kl(r[o]))}else s=Kl(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function Kl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?sc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Vy=0,Pn=class i extends vr{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=ti,r=ti,s=zn,o=gr,a=ai,c=mr,u=i.DEFAULT_ANISOTROPY,f=ci){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Vy++}),this.uuid=bi(),this.name="",this.source=new oc(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=u,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Rt(0,0),this.repeat=new Rt(1,1),this.center=new Rt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ut,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof f=="string"?this.colorSpace=f:(No("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=f===Xr?fn:ci),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Dp)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case qr:e.x=e.x-Math.floor(e.x);break;case ti:e.x=e.x<0?0:1;break;case Uo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case qr:e.y=e.y-Math.floor(e.y);break;case ti:e.y=e.y<0?0:1;break;case Uo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return No("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===fn?Xr:Vp}set encoding(e){No("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===Xr?fn:ci}};Pn.DEFAULT_IMAGE=null;Pn.DEFAULT_MAPPING=Dp;Pn.DEFAULT_ANISOTROPY=1;var nn=class i{constructor(e=0,t=0,n=0,r=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*r+o[15]*s,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,c=e.elements,u=c[0],f=c[4],d=c[8],m=c[1],v=c[5],b=c[9],x=c[2],y=c[6],g=c[10];if(Math.abs(f-m)<.01&&Math.abs(d-x)<.01&&Math.abs(b-y)<.01){if(Math.abs(f+m)<.1&&Math.abs(d+x)<.1&&Math.abs(b+y)<.1&&Math.abs(u+v+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(u+1)/2,C=(v+1)/2,B=(g+1)/2,U=(f+m)/4,R=(d+x)/4,z=(b+y)/4;return S>C&&S>B?S<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(S),r=U/n,s=R/n):C>B?C<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(C),n=U/r,s=z/r):B<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(B),n=R/s,r=z/s),this.set(n,r,s,t),this}let E=Math.sqrt((y-b)*(y-b)+(d-x)*(d-x)+(m-f)*(m-f));return Math.abs(E)<.001&&(E=1),this.x=(y-b)/E,this.y=(d-x)/E,this.z=(m-f)/E,this.w=Math.acos((u+v+g-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Au=class extends vr{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new nn(0,0,e,t),this.scissorTest=!1,this.viewport=new nn(0,0,e,t);let r={width:e,height:t,depth:1};n.encoding!==void 0&&(No("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===Xr?fn:ci),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:zn,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new Pn(r,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(e,t,n=1){(this.width!==e||this.height!==t||this.depth!==n)&&(this.width=e,this.height=t,this.depth=n,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new oc(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ki=class extends Au{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ac=class extends Pn{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=_n,this.minFilter=_n,this.wrapR=ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Tu=class extends Pn{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=_n,this.minFilter=_n,this.wrapR=ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Mi=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,o,a){let c=n[r+0],u=n[r+1],f=n[r+2],d=n[r+3],m=s[o+0],v=s[o+1],b=s[o+2],x=s[o+3];if(a===0){e[t+0]=c,e[t+1]=u,e[t+2]=f,e[t+3]=d;return}if(a===1){e[t+0]=m,e[t+1]=v,e[t+2]=b,e[t+3]=x;return}if(d!==x||c!==m||u!==v||f!==b){let y=1-a,g=c*m+u*v+f*b+d*x,E=g>=0?1:-1,S=1-g*g;if(S>Number.EPSILON){let B=Math.sqrt(S),U=Math.atan2(B,g*E);y=Math.sin(y*U)/B,a=Math.sin(a*U)/B}let C=a*E;if(c=c*y+m*C,u=u*y+v*C,f=f*y+b*C,d=d*y+x*C,y===1-a){let B=1/Math.sqrt(c*c+u*u+f*f+d*d);c*=B,u*=B,f*=B,d*=B}}e[t]=c,e[t+1]=u,e[t+2]=f,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,r,s,o){let a=n[r],c=n[r+1],u=n[r+2],f=n[r+3],d=s[o],m=s[o+1],v=s[o+2],b=s[o+3];return e[t]=a*b+f*d+c*v-u*m,e[t+1]=c*b+f*m+u*d-a*v,e[t+2]=u*b+f*v+a*m-c*d,e[t+3]=f*b-a*d-c*m-u*v,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,c=Math.sin,u=a(n/2),f=a(r/2),d=a(s/2),m=c(n/2),v=c(r/2),b=c(s/2);switch(o){case"XYZ":this._x=m*f*d+u*v*b,this._y=u*v*d-m*f*b,this._z=u*f*b+m*v*d,this._w=u*f*d-m*v*b;break;case"YXZ":this._x=m*f*d+u*v*b,this._y=u*v*d-m*f*b,this._z=u*f*b-m*v*d,this._w=u*f*d+m*v*b;break;case"ZXY":this._x=m*f*d-u*v*b,this._y=u*v*d+m*f*b,this._z=u*f*b+m*v*d,this._w=u*f*d-m*v*b;break;case"ZYX":this._x=m*f*d-u*v*b,this._y=u*v*d+m*f*b,this._z=u*f*b-m*v*d,this._w=u*f*d+m*v*b;break;case"YZX":this._x=m*f*d+u*v*b,this._y=u*v*d+m*f*b,this._z=u*f*b-m*v*d,this._w=u*f*d-m*v*b;break;case"XZY":this._x=m*f*d-u*v*b,this._y=u*v*d-m*f*b,this._z=u*f*b+m*v*d,this._w=u*f*d+m*v*b;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],o=t[1],a=t[5],c=t[9],u=t[2],f=t[6],d=t[10],m=n+a+d;if(m>0){let v=.5/Math.sqrt(m+1);this._w=.25/v,this._x=(f-c)*v,this._y=(s-u)*v,this._z=(o-r)*v}else if(n>a&&n>d){let v=2*Math.sqrt(1+n-a-d);this._w=(f-c)/v,this._x=.25*v,this._y=(r+o)/v,this._z=(s+u)/v}else if(a>d){let v=2*Math.sqrt(1+a-n-d);this._w=(s-u)/v,this._x=(r+o)/v,this._y=.25*v,this._z=(c+f)/v}else{let v=2*Math.sqrt(1+d-n-a);this._w=(o-r)/v,this._x=(s+u)/v,this._y=(c+f)/v,this._z=.25*v}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(On(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,o=e._w,a=t._x,c=t._y,u=t._z,f=t._w;return this._x=n*f+o*a+r*u-s*c,this._y=r*f+o*c+s*a-n*u,this._z=s*f+o*u+n*c-r*a,this._w=o*f-n*a-r*c-s*u,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,s=this._z,o=this._w,a=o*e._w+n*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=r,this._z=s,this;let c=1-a*a;if(c<=Number.EPSILON){let v=1-t;return this._w=v*o+t*this._w,this._x=v*n+t*this._x,this._y=v*r+t*this._y,this._z=v*s+t*this._z,this.normalize(),this}let u=Math.sqrt(c),f=Math.atan2(u,a),d=Math.sin((1-t)*f)/u,m=Math.sin(t*f)/u;return this._w=o*d+this._w*m,this._x=n*d+this._x*m,this._y=r*d+this._y*m,this._z=s*d+this._z*m,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=Math.random(),t=Math.sqrt(1-e),n=Math.sqrt(e),r=2*Math.PI*Math.random(),s=2*Math.PI*Math.random();return this.set(t*Math.cos(r),n*Math.sin(s),n*Math.cos(s),t*Math.sin(r))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Cd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Cd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,o=e.y,a=e.z,c=e.w,u=2*(o*r-a*n),f=2*(a*t-s*r),d=2*(s*n-o*t);return this.x=t+c*u+o*d-a*f,this.y=n+c*f+a*u-s*d,this.z=r+c*d+s*f-o*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,o=t.x,a=t.y,c=t.z;return this.x=r*c-s*a,this.y=s*o-n*c,this.z=n*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Yl.copy(this).projectOnVector(e),this.sub(Yl)}reflect(e){return this.sub(Yl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(On(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=(Math.random()-.5)*2,t=Math.random()*Math.PI*2,n=Math.sqrt(1-e**2);return this.x=n*Math.cos(t),this.y=n*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Yl=new V,Cd=new Mi,Kn=class{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(vi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(vi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=vi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,vi):vi.fromBufferAttribute(s,o),vi.applyMatrix4(e.matrixWorld),this.expandByPoint(vi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ma.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ma.copy(n.boundingBox)),Ma.applyMatrix4(e.matrixWorld),this.union(Ma)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,vi),vi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(bo),Sa.subVectors(this.max,bo),us.subVectors(e.a,bo),hs.subVectors(e.b,bo),fs.subVectors(e.c,bo),or.subVectors(hs,us),ar.subVectors(fs,hs),Or.subVectors(us,fs);let t=[0,-or.z,or.y,0,-ar.z,ar.y,0,-Or.z,Or.y,or.z,0,-or.x,ar.z,0,-ar.x,Or.z,0,-Or.x,-or.y,or.x,0,-ar.y,ar.x,0,-Or.y,Or.x,0];return!jl(t,us,hs,fs,Sa)||(t=[1,0,0,0,1,0,0,0,1],!jl(t,us,hs,fs,Sa))?!1:(wa.crossVectors(or,ar),t=[wa.x,wa.y,wa.z],jl(t,us,hs,fs,Sa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,vi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(vi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Bi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Bi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Bi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Bi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Bi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Bi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Bi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Bi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Bi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Bi=[new V,new V,new V,new V,new V,new V,new V,new V],vi=new V,Ma=new Kn,us=new V,hs=new V,fs=new V,or=new V,ar=new V,Or=new V,bo=new V,Sa=new V,wa=new V,Ur=new V;function jl(i,e,t,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){Ur.fromArray(i,s);let a=r.x*Math.abs(Ur.x)+r.y*Math.abs(Ur.y)+r.z*Math.abs(Ur.z),c=e.dot(Ur),u=t.dot(Ur),f=n.dot(Ur);if(Math.max(-Math.max(c,u,f),Math.min(c,u,f))>a)return!1}return!0}var Gy=new Kn,Mo=new V,Zl=new V,ni=class{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Gy.setFromPoints(e).getCenter(n);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Mo.subVectors(e,this.center);let t=Mo.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(Mo,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Zl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Mo.copy(e.center).add(Zl)),this.expandByPoint(Mo.copy(e.center).sub(Zl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},ki=new V,Jl=new V,Ea=new V,cr=new V,$l=new V,Aa=new V,Ql=new V,Yr=class{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ki)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ki.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ki.copy(this.origin).addScaledVector(this.direction,t),ki.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Jl.copy(e).add(t).multiplyScalar(.5),Ea.copy(t).sub(e).normalize(),cr.copy(this.origin).sub(Jl);let s=e.distanceTo(t)*.5,o=-this.direction.dot(Ea),a=cr.dot(this.direction),c=-cr.dot(Ea),u=cr.lengthSq(),f=Math.abs(1-o*o),d,m,v,b;if(f>0)if(d=o*c-a,m=o*a-c,b=s*f,d>=0)if(m>=-b)if(m<=b){let x=1/f;d*=x,m*=x,v=d*(d+o*m+2*a)+m*(o*d+m+2*c)+u}else m=s,d=Math.max(0,-(o*m+a)),v=-d*d+m*(m+2*c)+u;else m=-s,d=Math.max(0,-(o*m+a)),v=-d*d+m*(m+2*c)+u;else m<=-b?(d=Math.max(0,-(-o*s+a)),m=d>0?-s:Math.min(Math.max(-s,-c),s),v=-d*d+m*(m+2*c)+u):m<=b?(d=0,m=Math.min(Math.max(-s,-c),s),v=m*(m+2*c)+u):(d=Math.max(0,-(o*s+a)),m=d>0?s:Math.min(Math.max(-s,-c),s),v=-d*d+m*(m+2*c)+u);else m=o>0?-s:s,d=Math.max(0,-(o*m+a)),v=-d*d+m*(m+2*c)+u;return n&&n.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(Jl).addScaledVector(Ea,m),v}intersectSphere(e,t){ki.subVectors(e.center,this.origin);let n=ki.dot(this.direction),r=ki.dot(ki)-n*n,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,o,a,c,u=1/this.direction.x,f=1/this.direction.y,d=1/this.direction.z,m=this.origin;return u>=0?(n=(e.min.x-m.x)*u,r=(e.max.x-m.x)*u):(n=(e.max.x-m.x)*u,r=(e.min.x-m.x)*u),f>=0?(s=(e.min.y-m.y)*f,o=(e.max.y-m.y)*f):(s=(e.max.y-m.y)*f,o=(e.min.y-m.y)*f),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),d>=0?(a=(e.min.z-m.z)*d,c=(e.max.z-m.z)*d):(a=(e.max.z-m.z)*d,c=(e.min.z-m.z)*d),n>c||a>r)||((a>n||n!==n)&&(n=a),(c<r||r!==r)&&(r=c),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,ki)!==null}intersectTriangle(e,t,n,r,s){$l.subVectors(t,e),Aa.subVectors(n,e),Ql.crossVectors($l,Aa);let o=this.direction.dot(Ql),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;cr.subVectors(this.origin,e);let c=a*this.direction.dot(Aa.crossVectors(cr,Aa));if(c<0)return null;let u=a*this.direction.dot($l.cross(cr));if(u<0||c+u>o)return null;let f=-a*cr.dot(Ql);return f<0?null:this.at(f/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Nt=class i{constructor(e,t,n,r,s,o,a,c,u,f,d,m,v,b,x,y){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,c,u,f,d,m,v,b,x,y)}set(e,t,n,r,s,o,a,c,u,f,d,m,v,b,x,y){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=s,g[5]=o,g[9]=a,g[13]=c,g[2]=u,g[6]=f,g[10]=d,g[14]=m,g[3]=v,g[7]=b,g[11]=x,g[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/ds.setFromMatrixColumn(e,0).length(),s=1/ds.setFromMatrixColumn(e,1).length(),o=1/ds.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(r),u=Math.sin(r),f=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){let m=o*f,v=o*d,b=a*f,x=a*d;t[0]=c*f,t[4]=-c*d,t[8]=u,t[1]=v+b*u,t[5]=m-x*u,t[9]=-a*c,t[2]=x-m*u,t[6]=b+v*u,t[10]=o*c}else if(e.order==="YXZ"){let m=c*f,v=c*d,b=u*f,x=u*d;t[0]=m+x*a,t[4]=b*a-v,t[8]=o*u,t[1]=o*d,t[5]=o*f,t[9]=-a,t[2]=v*a-b,t[6]=x+m*a,t[10]=o*c}else if(e.order==="ZXY"){let m=c*f,v=c*d,b=u*f,x=u*d;t[0]=m-x*a,t[4]=-o*d,t[8]=b+v*a,t[1]=v+b*a,t[5]=o*f,t[9]=x-m*a,t[2]=-o*u,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let m=o*f,v=o*d,b=a*f,x=a*d;t[0]=c*f,t[4]=b*u-v,t[8]=m*u+x,t[1]=c*d,t[5]=x*u+m,t[9]=v*u-b,t[2]=-u,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let m=o*c,v=o*u,b=a*c,x=a*u;t[0]=c*f,t[4]=x-m*d,t[8]=b*d+v,t[1]=d,t[5]=o*f,t[9]=-a*f,t[2]=-u*f,t[6]=v*d+b,t[10]=m-x*d}else if(e.order==="XZY"){let m=o*c,v=o*u,b=a*c,x=a*u;t[0]=c*f,t[4]=-d,t[8]=u*f,t[1]=m*d+x,t[5]=o*f,t[9]=v*d-b,t[2]=b*d-v,t[6]=a*f,t[10]=x*d+m}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Wy,e,Xy)}lookAt(e,t,n){let r=this.elements;return Qn.subVectors(e,t),Qn.lengthSq()===0&&(Qn.z=1),Qn.normalize(),lr.crossVectors(n,Qn),lr.lengthSq()===0&&(Math.abs(n.z)===1?Qn.x+=1e-4:Qn.z+=1e-4,Qn.normalize(),lr.crossVectors(n,Qn)),lr.normalize(),Ta.crossVectors(Qn,lr),r[0]=lr.x,r[4]=Ta.x,r[8]=Qn.x,r[1]=lr.y,r[5]=Ta.y,r[9]=Qn.y,r[2]=lr.z,r[6]=Ta.z,r[10]=Qn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[4],c=n[8],u=n[12],f=n[1],d=n[5],m=n[9],v=n[13],b=n[2],x=n[6],y=n[10],g=n[14],E=n[3],S=n[7],C=n[11],B=n[15],U=r[0],R=r[4],z=r[8],A=r[12],P=r[1],X=r[5],re=r[9],we=r[13],G=r[2],$=r[6],Z=r[10],W=r[14],ee=r[3],le=r[7],be=r[11],Ee=r[15];return s[0]=o*U+a*P+c*G+u*ee,s[4]=o*R+a*X+c*$+u*le,s[8]=o*z+a*re+c*Z+u*be,s[12]=o*A+a*we+c*W+u*Ee,s[1]=f*U+d*P+m*G+v*ee,s[5]=f*R+d*X+m*$+v*le,s[9]=f*z+d*re+m*Z+v*be,s[13]=f*A+d*we+m*W+v*Ee,s[2]=b*U+x*P+y*G+g*ee,s[6]=b*R+x*X+y*$+g*le,s[10]=b*z+x*re+y*Z+g*be,s[14]=b*A+x*we+y*W+g*Ee,s[3]=E*U+S*P+C*G+B*ee,s[7]=E*R+S*X+C*$+B*le,s[11]=E*z+S*re+C*Z+B*be,s[15]=E*A+S*we+C*W+B*Ee,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],o=e[1],a=e[5],c=e[9],u=e[13],f=e[2],d=e[6],m=e[10],v=e[14],b=e[3],x=e[7],y=e[11],g=e[15];return b*(+s*c*d-r*u*d-s*a*m+n*u*m+r*a*v-n*c*v)+x*(+t*c*v-t*u*m+s*o*m-r*o*v+r*u*f-s*c*f)+y*(+t*u*d-t*a*v-s*o*d+n*o*v+s*a*f-n*u*f)+g*(-r*a*f-t*c*d+t*a*m+r*o*d-n*o*m+n*c*f)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],u=e[7],f=e[8],d=e[9],m=e[10],v=e[11],b=e[12],x=e[13],y=e[14],g=e[15],E=d*y*u-x*m*u+x*c*v-a*y*v-d*c*g+a*m*g,S=b*m*u-f*y*u-b*c*v+o*y*v+f*c*g-o*m*g,C=f*x*u-b*d*u+b*a*v-o*x*v-f*a*g+o*d*g,B=b*d*c-f*x*c-b*a*m+o*x*m+f*a*y-o*d*y,U=t*E+n*S+r*C+s*B;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/U;return e[0]=E*R,e[1]=(x*m*s-d*y*s-x*r*v+n*y*v+d*r*g-n*m*g)*R,e[2]=(a*y*s-x*c*s+x*r*u-n*y*u-a*r*g+n*c*g)*R,e[3]=(d*c*s-a*m*s-d*r*u+n*m*u+a*r*v-n*c*v)*R,e[4]=S*R,e[5]=(f*y*s-b*m*s+b*r*v-t*y*v-f*r*g+t*m*g)*R,e[6]=(b*c*s-o*y*s-b*r*u+t*y*u+o*r*g-t*c*g)*R,e[7]=(o*m*s-f*c*s+f*r*u-t*m*u-o*r*v+t*c*v)*R,e[8]=C*R,e[9]=(b*d*s-f*x*s-b*n*v+t*x*v+f*n*g-t*d*g)*R,e[10]=(o*x*s-b*a*s+b*n*u-t*x*u-o*n*g+t*a*g)*R,e[11]=(f*a*s-o*d*s-f*n*u+t*d*u+o*n*v-t*a*v)*R,e[12]=B*R,e[13]=(f*x*r-b*d*r+b*n*m-t*x*m-f*n*y+t*d*y)*R,e[14]=(b*a*r-o*x*r-b*n*c+t*x*c+o*n*y-t*a*y)*R,e[15]=(o*d*r-f*a*r+f*n*c-t*d*c-o*n*m+t*a*m)*R,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,o=e.x,a=e.y,c=e.z,u=s*o,f=s*a;return this.set(u*o+n,u*a-r*c,u*c+r*a,0,u*a+r*c,f*a+n,f*c-r*o,0,u*c-r*a,f*c+r*o,s*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,o){return this.set(1,n,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,o=t._y,a=t._z,c=t._w,u=s+s,f=o+o,d=a+a,m=s*u,v=s*f,b=s*d,x=o*f,y=o*d,g=a*d,E=c*u,S=c*f,C=c*d,B=n.x,U=n.y,R=n.z;return r[0]=(1-(x+g))*B,r[1]=(v+C)*B,r[2]=(b-S)*B,r[3]=0,r[4]=(v-C)*U,r[5]=(1-(m+g))*U,r[6]=(y+E)*U,r[7]=0,r[8]=(b+S)*R,r[9]=(y-E)*R,r[10]=(1-(m+x))*R,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,s=ds.set(r[0],r[1],r[2]).length(),o=ds.set(r[4],r[5],r[6]).length(),a=ds.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],yi.copy(this);let u=1/s,f=1/o,d=1/a;return yi.elements[0]*=u,yi.elements[1]*=u,yi.elements[2]*=u,yi.elements[4]*=f,yi.elements[5]*=f,yi.elements[6]*=f,yi.elements[8]*=d,yi.elements[9]*=d,yi.elements[10]*=d,t.setFromRotationMatrix(yi),n.x=s,n.y=o,n.z=a,this}makePerspective(e,t,n,r,s,o,a=qi){let c=this.elements,u=2*s/(t-e),f=2*s/(n-r),d=(t+e)/(t-e),m=(n+r)/(n-r),v,b;if(a===qi)v=-(o+s)/(o-s),b=-2*o*s/(o-s);else if(a===ic)v=-o/(o-s),b=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=f,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=v,c[14]=b,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,s,o,a=qi){let c=this.elements,u=1/(t-e),f=1/(n-r),d=1/(o-s),m=(t+e)*u,v=(n+r)*f,b,x;if(a===qi)b=(o+s)*d,x=-2*d;else if(a===ic)b=s*d,x=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*u,c[4]=0,c[8]=0,c[12]=-m,c[1]=0,c[5]=2*f,c[9]=0,c[13]=-v,c[2]=0,c[6]=0,c[10]=x,c[14]=-b,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ds=new V,yi=new Nt,Wy=new V(0,0,0),Xy=new V(1,1,1),lr=new V,Ta=new V,Qn=new V,Pd=new Nt,Id=new Mi,cc=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],c=r[1],u=r[5],f=r[9],d=r[2],m=r[6],v=r[10];switch(t){case"XYZ":this._y=Math.asin(On(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-f,v),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(m,u),this._z=0);break;case"YXZ":this._x=Math.asin(-On(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(a,v),this._z=Math.atan2(c,u)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(On(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(-d,v),this._z=Math.atan2(-o,u)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-On(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(m,v),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,u));break;case"YZX":this._z=Math.asin(On(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-f,u),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(a,v));break;case"XZY":this._z=Math.asin(-On(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(m,u),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-f,v),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Pd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Pd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Id.setFromEuler(this),this.setFromQuaternion(Id,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};cc.DEFAULT_ORDER="XYZ";var ko=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},qy=0,Ld=new V,ps=new Mi,zi=new Nt,Ra=new V,So=new V,Ky=new V,Yy=new Mi,Dd=new V(1,0,0),Nd=new V(0,1,0),Od=new V(0,0,1),jy={type:"added"},Zy={type:"removed"},pn=class i extends vr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:qy++}),this.uuid=bi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new V,t=new cc,n=new Mi,r=new V(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Nt},normalMatrix:{value:new Ut}}),this.matrix=new Nt,this.matrixWorld=new Nt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ko,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ps.setFromAxisAngle(e,t),this.quaternion.multiply(ps),this}rotateOnWorldAxis(e,t){return ps.setFromAxisAngle(e,t),this.quaternion.premultiply(ps),this}rotateX(e){return this.rotateOnAxis(Dd,e)}rotateY(e){return this.rotateOnAxis(Nd,e)}rotateZ(e){return this.rotateOnAxis(Od,e)}translateOnAxis(e,t){return Ld.copy(e).applyQuaternion(this.quaternion),this.position.add(Ld.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Dd,e)}translateY(e){return this.translateOnAxis(Nd,e)}translateZ(e){return this.translateOnAxis(Od,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(zi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ra.copy(e):Ra.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),So.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?zi.lookAt(So,Ra,this.up):zi.lookAt(Ra,So,this.up),this.quaternion.setFromRotationMatrix(zi),r&&(zi.extractRotation(r.matrixWorld),ps.setFromRotationMatrix(zi),this.quaternion.premultiply(ps.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(jy)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Zy)),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),zi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),zi.multiply(e.parent.matrixWorld)),e.applyMatrix4(zi),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(So,e,Ky),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(So,Yy,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++){let s=t[n];(s.matrixWorldAutoUpdate===!0||e===!0)&&s.updateMatrixWorld(e)}}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++){let a=r[s];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),r.maxGeometryCount=this._maxGeometryCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let u=0,f=c.length;u<f;u++){let d=c[u];s(e.shapes,d)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,u=this.material.length;c<u;c++)a.push(s(e.materials,this.material[c]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];r.animations.push(s(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),u=o(e.textures),f=o(e.images),d=o(e.shapes),m=o(e.skeletons),v=o(e.animations),b=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),u.length>0&&(n.textures=u),f.length>0&&(n.images=f),d.length>0&&(n.shapes=d),m.length>0&&(n.skeletons=m),v.length>0&&(n.animations=v),b.length>0&&(n.nodes=b)}return n.object=r,n;function o(a){let c=[];for(let u in a){let f=a[u];delete f.metadata,c.push(f)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}};pn.DEFAULT_UP=new V(0,1,0);pn.DEFAULT_MATRIX_AUTO_UPDATE=!0;pn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var _i=new V,Hi=new V,eu=new V,Vi=new V,ms=new V,gs=new V,Ud=new V,tu=new V,nu=new V,iu=new V,Ca=!1,Vr=class i{constructor(e=new V,t=new V,n=new V){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),_i.subVectors(e,t),r.cross(_i);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){_i.subVectors(r,t),Hi.subVectors(n,t),eu.subVectors(e,t);let o=_i.dot(_i),a=_i.dot(Hi),c=_i.dot(eu),u=Hi.dot(Hi),f=Hi.dot(eu),d=o*u-a*a;if(d===0)return s.set(0,0,0),null;let m=1/d,v=(u*c-a*f)*m,b=(o*f-a*c)*m;return s.set(1-v-b,b,v)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Vi)===null?!1:Vi.x>=0&&Vi.y>=0&&Vi.x+Vi.y<=1}static getUV(e,t,n,r,s,o,a,c){return Ca===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Ca=!0),this.getInterpolation(e,t,n,r,s,o,a,c)}static getInterpolation(e,t,n,r,s,o,a,c){return this.getBarycoord(e,t,n,r,Vi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,Vi.x),c.addScaledVector(o,Vi.y),c.addScaledVector(a,Vi.z),c)}static isFrontFacing(e,t,n,r){return _i.subVectors(n,t),Hi.subVectors(e,t),_i.cross(Hi).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return _i.subVectors(this.c,this.b),Hi.subVectors(this.a,this.b),_i.cross(Hi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,n,r,s){return Ca===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Ca=!0),i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,o,a;ms.subVectors(r,n),gs.subVectors(s,n),tu.subVectors(e,n);let c=ms.dot(tu),u=gs.dot(tu);if(c<=0&&u<=0)return t.copy(n);nu.subVectors(e,r);let f=ms.dot(nu),d=gs.dot(nu);if(f>=0&&d<=f)return t.copy(r);let m=c*d-f*u;if(m<=0&&c>=0&&f<=0)return o=c/(c-f),t.copy(n).addScaledVector(ms,o);iu.subVectors(e,s);let v=ms.dot(iu),b=gs.dot(iu);if(b>=0&&v<=b)return t.copy(s);let x=v*u-c*b;if(x<=0&&u>=0&&b<=0)return a=u/(u-b),t.copy(n).addScaledVector(gs,a);let y=f*b-v*d;if(y<=0&&d-f>=0&&v-b>=0)return Ud.subVectors(s,r),a=(d-f)/(d-f+(v-b)),t.copy(r).addScaledVector(Ud,a);let g=1/(y+x+m);return o=x*g,a=m*g,t.copy(n).addScaledVector(ms,o).addScaledVector(gs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},qp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ur={h:0,s:0,l:0},Pa={h:0,s:0,l:0};function ru(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var ut=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=fn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Kt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,r=Kt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Kt.toWorkingColorSpace(this,r),this}setHSL(e,t,n,r=Kt.workingColorSpace){if(e=sh(e,1),t=On(t,0,1),n=On(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=ru(o,s,e+1/3),this.g=ru(o,s,e),this.b=ru(o,s,e-1/3)}return Kt.toWorkingColorSpace(this,r),this}setStyle(e,t=fn){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=fn){let n=qp[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ls(e.r),this.g=Ls(e.g),this.b=Ls(e.b),this}copyLinearToSRGB(e){return this.r=ql(e.r),this.g=ql(e.g),this.b=ql(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=fn){return Kt.fromWorkingColorSpace(Nn.copy(this),e),Math.round(On(Nn.r*255,0,255))*65536+Math.round(On(Nn.g*255,0,255))*256+Math.round(On(Nn.b*255,0,255))}getHexString(e=fn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Kt.workingColorSpace){Kt.fromWorkingColorSpace(Nn.copy(this),t);let n=Nn.r,r=Nn.g,s=Nn.b,o=Math.max(n,r,s),a=Math.min(n,r,s),c,u,f=(a+o)/2;if(a===o)c=0,u=0;else{let d=o-a;switch(u=f<=.5?d/(o+a):d/(2-o-a),o){case n:c=(r-s)/d+(r<s?6:0);break;case r:c=(s-n)/d+2;break;case s:c=(n-r)/d+4;break}c/=6}return e.h=c,e.s=u,e.l=f,e}getRGB(e,t=Kt.workingColorSpace){return Kt.fromWorkingColorSpace(Nn.copy(this),t),e.r=Nn.r,e.g=Nn.g,e.b=Nn.b,e}getStyle(e=fn){Kt.fromWorkingColorSpace(Nn.copy(this),e);let t=Nn.r,n=Nn.g,r=Nn.b;return e!==fn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(ur),this.setHSL(ur.h+e,ur.s+t,ur.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ur),e.getHSL(Pa);let n=Do(ur.h,Pa.h,t),r=Do(ur.s,Pa.s,t),s=Do(ur.l,Pa.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Nn=new ut;ut.NAMES=qp;var Jy=0,Yn=class extends vr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Jy++}),this.uuid=bi(),this.name="",this.type="Material",this.blending=Is,this.side=Pi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=_u,this.blendDst=xu,this.blendEquation=zr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ut(0,0,0),this.blendAlpha=0,this.depthFunc=$a,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Sd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=cs,this.stencilZFail=cs,this.stencilZPass=cs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Is&&(n.blending=this.blending),this.side!==Pi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==_u&&(n.blendSrc=this.blendSrc),this.blendDst!==xu&&(n.blendDst=this.blendDst),this.blendEquation!==zr&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==$a&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Sd&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==cs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==cs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==cs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let o=[];for(let a in s){let c=s[a];delete c.metadata,o.push(c)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Hn=class extends Yn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ut(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Lp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var vn=new V,Ia=new Rt,xn=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Su,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Xi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ia.fromBufferAttribute(this,t),Ia.applyMatrix3(e),this.setXY(t,Ia.x,Ia.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)vn.fromBufferAttribute(this,t),vn.applyMatrix3(e),this.setXYZ(t,vn.x,vn.y,vn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)vn.fromBufferAttribute(this,t),vn.applyMatrix4(e),this.setXYZ(t,vn.x,vn.y,vn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)vn.fromBufferAttribute(this,t),vn.applyNormalMatrix(e),this.setXYZ(t,vn.x,vn.y,vn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)vn.fromBufferAttribute(this,t),vn.transformDirection(e),this.setXYZ(t,vn.x,vn.y,vn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Ci(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=en(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ci(t,this.array)),t}setX(e,t){return this.normalized&&(t=en(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ci(t,this.array)),t}setY(e,t){return this.normalized&&(t=en(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ci(t,this.array)),t}setZ(e,t){return this.normalized&&(t=en(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ci(t,this.array)),t}setW(e,t){return this.normalized&&(t=en(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=en(t,this.array),n=en(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=en(t,this.array),n=en(n,this.array),r=en(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=en(t,this.array),n=en(n,this.array),r=en(r,this.array),s=en(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Su&&(e.usage=this.usage),e}};var lc=class extends xn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var uc=class extends xn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var an=class extends xn{constructor(e,t,n){super(new Float32Array(e),t,n)}};var $y=0,oi=new Nt,su=new pn,vs=new V,ei=new Kn,wo=new Kn,wn=new V,En=class i extends vr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:$y++}),this.uuid=bi(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Xp(e)?uc:lc)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Ut().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return oi.makeRotationFromQuaternion(e),this.applyMatrix4(oi),this}rotateX(e){return oi.makeRotationX(e),this.applyMatrix4(oi),this}rotateY(e){return oi.makeRotationY(e),this.applyMatrix4(oi),this}rotateZ(e){return oi.makeRotationZ(e),this.applyMatrix4(oi),this}translate(e,t,n){return oi.makeTranslation(e,t,n),this.applyMatrix4(oi),this}scale(e,t,n){return oi.makeScale(e,t,n),this.applyMatrix4(oi),this}lookAt(e){return su.lookAt(e),su.updateMatrix(),this.applyMatrix4(su.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(vs).negate(),this.translate(vs.x,vs.y,vs.z),this}setFromPoints(e){let t=[];for(let n=0,r=e.length;n<r;n++){let s=e[n];t.push(s.x,s.y,s.z||0)}return this.setAttribute("position",new an(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Kn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];ei.setFromBufferAttribute(s),this.morphTargetsRelative?(wn.addVectors(this.boundingBox.min,ei.min),this.boundingBox.expandByPoint(wn),wn.addVectors(this.boundingBox.max,ei.max),this.boundingBox.expandByPoint(wn)):(this.boundingBox.expandByPoint(ei.min),this.boundingBox.expandByPoint(ei.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ni);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new V,1/0);return}if(e){let n=this.boundingSphere.center;if(ei.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];wo.setFromBufferAttribute(a),this.morphTargetsRelative?(wn.addVectors(ei.min,wo.min),ei.expandByPoint(wn),wn.addVectors(ei.max,wo.max),ei.expandByPoint(wn)):(ei.expandByPoint(wo.min),ei.expandByPoint(wo.max))}ei.getCenter(n);let r=0;for(let s=0,o=e.count;s<o;s++)wn.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(wn));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],c=this.morphTargetsRelative;for(let u=0,f=a.count;u<f;u++)wn.fromBufferAttribute(a,u),c&&(vs.fromBufferAttribute(e,u),wn.add(vs)),r=Math.max(r,n.distanceToSquared(wn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.array,r=t.position.array,s=t.normal.array,o=t.uv.array,a=r.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new xn(new Float32Array(4*a),4));let c=this.getAttribute("tangent").array,u=[],f=[];for(let P=0;P<a;P++)u[P]=new V,f[P]=new V;let d=new V,m=new V,v=new V,b=new Rt,x=new Rt,y=new Rt,g=new V,E=new V;function S(P,X,re){d.fromArray(r,P*3),m.fromArray(r,X*3),v.fromArray(r,re*3),b.fromArray(o,P*2),x.fromArray(o,X*2),y.fromArray(o,re*2),m.sub(d),v.sub(d),x.sub(b),y.sub(b);let we=1/(x.x*y.y-y.x*x.y);isFinite(we)&&(g.copy(m).multiplyScalar(y.y).addScaledVector(v,-x.y).multiplyScalar(we),E.copy(v).multiplyScalar(x.x).addScaledVector(m,-y.x).multiplyScalar(we),u[P].add(g),u[X].add(g),u[re].add(g),f[P].add(E),f[X].add(E),f[re].add(E))}let C=this.groups;C.length===0&&(C=[{start:0,count:n.length}]);for(let P=0,X=C.length;P<X;++P){let re=C[P],we=re.start,G=re.count;for(let $=we,Z=we+G;$<Z;$+=3)S(n[$+0],n[$+1],n[$+2])}let B=new V,U=new V,R=new V,z=new V;function A(P){R.fromArray(s,P*3),z.copy(R);let X=u[P];B.copy(X),B.sub(R.multiplyScalar(R.dot(X))).normalize(),U.crossVectors(z,X);let we=U.dot(f[P])<0?-1:1;c[P*4]=B.x,c[P*4+1]=B.y,c[P*4+2]=B.z,c[P*4+3]=we}for(let P=0,X=C.length;P<X;++P){let re=C[P],we=re.start,G=re.count;for(let $=we,Z=we+G;$<Z;$+=3)A(n[$+0]),A(n[$+1]),A(n[$+2])}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new xn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let m=0,v=n.count;m<v;m++)n.setXYZ(m,0,0,0);let r=new V,s=new V,o=new V,a=new V,c=new V,u=new V,f=new V,d=new V;if(e)for(let m=0,v=e.count;m<v;m+=3){let b=e.getX(m+0),x=e.getX(m+1),y=e.getX(m+2);r.fromBufferAttribute(t,b),s.fromBufferAttribute(t,x),o.fromBufferAttribute(t,y),f.subVectors(o,s),d.subVectors(r,s),f.cross(d),a.fromBufferAttribute(n,b),c.fromBufferAttribute(n,x),u.fromBufferAttribute(n,y),a.add(f),c.add(f),u.add(f),n.setXYZ(b,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(y,u.x,u.y,u.z)}else for(let m=0,v=t.count;m<v;m+=3)r.fromBufferAttribute(t,m+0),s.fromBufferAttribute(t,m+1),o.fromBufferAttribute(t,m+2),f.subVectors(o,s),d.subVectors(r,s),f.cross(d),n.setXYZ(m+0,f.x,f.y,f.z),n.setXYZ(m+1,f.x,f.y,f.z),n.setXYZ(m+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)wn.fromBufferAttribute(e,t),wn.normalize(),e.setXYZ(t,wn.x,wn.y,wn.z)}toNonIndexed(){function e(a,c){let u=a.array,f=a.itemSize,d=a.normalized,m=new u.constructor(c.length*f),v=0,b=0;for(let x=0,y=c.length;x<y;x++){a.isInterleavedBufferAttribute?v=c[x]*a.data.stride+a.offset:v=c[x]*f;for(let g=0;g<f;g++)m[b++]=u[v++]}return new xn(m,f,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let a in r){let c=r[a],u=e(c,n);t.setAttribute(a,u)}let s=this.morphAttributes;for(let a in s){let c=[],u=s[a];for(let f=0,d=u.length;f<d;f++){let m=u[f],v=e(m,n);c.push(v)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let u=o[a];t.addGroup(u.start,u.count,u.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let u in c)c[u]!==void 0&&(e[u]=c[u]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let u=n[c];e.data.attributes[c]=u.toJSON(e.data)}let r={},s=!1;for(let c in this.morphAttributes){let u=this.morphAttributes[c],f=[];for(let d=0,m=u.length;d<m;d++){let v=u[d];f.push(v.toJSON(e.data))}f.length>0&&(r[c]=f,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let r=e.attributes;for(let u in r){let f=r[u];this.setAttribute(u,f.clone(t))}let s=e.morphAttributes;for(let u in s){let f=[],d=s[u];for(let m=0,v=d.length;m<v;m++)f.push(d[m].clone(t));this.morphAttributes[u]=f}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let u=0,f=o.length;u<f;u++){let d=o[u];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Fd=new Nt,Fr=new Yr,La=new ni,Bd=new V,ys=new V,_s=new V,xs=new V,ou=new V,Da=new V,Na=new Rt,Oa=new Rt,Ua=new Rt,kd=new V,zd=new V,Hd=new V,Fa=new V,Ba=new V,dn=class extends pn{constructor(e=new En,t=new Hn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){Da.set(0,0,0);for(let c=0,u=s.length;c<u;c++){let f=a[c],d=s[c];f!==0&&(ou.fromBufferAttribute(d,e),o?Da.addScaledVector(ou,f):Da.addScaledVector(ou.sub(t),f))}t.add(Da)}return t}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),La.copy(n.boundingSphere),La.applyMatrix4(s),Fr.copy(e.ray).recast(e.near),!(La.containsPoint(Fr.origin)===!1&&(Fr.intersectSphere(La,Bd)===null||Fr.origin.distanceToSquared(Bd)>(e.far-e.near)**2))&&(Fd.copy(s).invert(),Fr.copy(e.ray).applyMatrix4(Fd),!(n.boundingBox!==null&&Fr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Fr)))}_computeIntersections(e,t,n){let r,s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,u=s.attributes.uv,f=s.attributes.uv1,d=s.attributes.normal,m=s.groups,v=s.drawRange;if(a!==null)if(Array.isArray(o))for(let b=0,x=m.length;b<x;b++){let y=m[b],g=o[y.materialIndex],E=Math.max(y.start,v.start),S=Math.min(a.count,Math.min(y.start+y.count,v.start+v.count));for(let C=E,B=S;C<B;C+=3){let U=a.getX(C),R=a.getX(C+1),z=a.getX(C+2);r=ka(this,g,e,n,u,f,d,U,R,z),r&&(r.faceIndex=Math.floor(C/3),r.face.materialIndex=y.materialIndex,t.push(r))}}else{let b=Math.max(0,v.start),x=Math.min(a.count,v.start+v.count);for(let y=b,g=x;y<g;y+=3){let E=a.getX(y),S=a.getX(y+1),C=a.getX(y+2);r=ka(this,o,e,n,u,f,d,E,S,C),r&&(r.faceIndex=Math.floor(y/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(o))for(let b=0,x=m.length;b<x;b++){let y=m[b],g=o[y.materialIndex],E=Math.max(y.start,v.start),S=Math.min(c.count,Math.min(y.start+y.count,v.start+v.count));for(let C=E,B=S;C<B;C+=3){let U=C,R=C+1,z=C+2;r=ka(this,g,e,n,u,f,d,U,R,z),r&&(r.faceIndex=Math.floor(C/3),r.face.materialIndex=y.materialIndex,t.push(r))}}else{let b=Math.max(0,v.start),x=Math.min(c.count,v.start+v.count);for(let y=b,g=x;y<g;y+=3){let E=y,S=y+1,C=y+2;r=ka(this,o,e,n,u,f,d,E,S,C),r&&(r.faceIndex=Math.floor(y/3),t.push(r))}}}};function Qy(i,e,t,n,r,s,o,a){let c;if(e.side===qn?c=n.intersectTriangle(o,s,r,!0,a):c=n.intersectTriangle(r,s,o,e.side===Pi,a),c===null)return null;Ba.copy(a),Ba.applyMatrix4(i.matrixWorld);let u=t.ray.origin.distanceTo(Ba);return u<t.near||u>t.far?null:{distance:u,point:Ba.clone(),object:i}}function ka(i,e,t,n,r,s,o,a,c,u){i.getVertexPosition(a,ys),i.getVertexPosition(c,_s),i.getVertexPosition(u,xs);let f=Qy(i,e,t,n,ys,_s,xs,Fa);if(f){r&&(Na.fromBufferAttribute(r,a),Oa.fromBufferAttribute(r,c),Ua.fromBufferAttribute(r,u),f.uv=Vr.getInterpolation(Fa,ys,_s,xs,Na,Oa,Ua,new Rt)),s&&(Na.fromBufferAttribute(s,a),Oa.fromBufferAttribute(s,c),Ua.fromBufferAttribute(s,u),f.uv1=Vr.getInterpolation(Fa,ys,_s,xs,Na,Oa,Ua,new Rt),f.uv2=f.uv1),o&&(kd.fromBufferAttribute(o,a),zd.fromBufferAttribute(o,c),Hd.fromBufferAttribute(o,u),f.normal=Vr.getInterpolation(Fa,ys,_s,xs,kd,zd,Hd,new V),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));let d={a,b:c,c:u,normal:new V,materialIndex:0};Vr.getNormal(ys,_s,xs,d.normal),f.face=d}return f}var Ii=class i extends En{constructor(e=1,t=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let c=[],u=[],f=[],d=[],m=0,v=0;b("z","y","x",-1,-1,n,t,e,o,s,0),b("z","y","x",1,-1,n,t,-e,o,s,1),b("x","z","y",1,1,e,n,t,r,o,2),b("x","z","y",1,-1,e,n,-t,r,o,3),b("x","y","z",1,-1,e,t,n,r,s,4),b("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(c),this.setAttribute("position",new an(u,3)),this.setAttribute("normal",new an(f,3)),this.setAttribute("uv",new an(d,2));function b(x,y,g,E,S,C,B,U,R,z,A){let P=C/R,X=B/z,re=C/2,we=B/2,G=U/2,$=R+1,Z=z+1,W=0,ee=0,le=new V;for(let be=0;be<Z;be++){let Ee=be*X-we;for(let Oe=0;Oe<$;Oe++){let he=Oe*P-re;le[x]=he*E,le[y]=Ee*S,le[g]=G,u.push(le.x,le.y,le.z),le[x]=0,le[y]=0,le[g]=U>0?1:-1,f.push(le.x,le.y,le.z),d.push(Oe/R),d.push(1-be/z),W+=1}}for(let be=0;be<z;be++)for(let Ee=0;Ee<R;Ee++){let Oe=m+Ee+$*be,he=m+Ee+$*(be+1),ye=m+(Ee+1)+$*(be+1),De=m+(Ee+1)+$*be;c.push(Oe,he,De),c.push(he,ye,De),ee+=6}a.addGroup(v,ee,A),v+=ee,m+=W}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function ks(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function kn(i){let e={};for(let t=0;t<i.length;t++){let n=ks(i[t]);for(let r in n)e[r]=n[r]}return e}function e_(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Kp(i){return i.getRenderTarget()===null?i.outputColorSpace:Kt.workingColorSpace}var t_={clone:ks,merge:kn},n_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,i_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Yi=class extends Yn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=n_,this.fragmentShader=i_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ks(e.uniforms),this.uniformsGroups=e_(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},hc=class extends pn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Nt,this.projectionMatrix=new Nt,this.projectionMatrixInverse=new Nt,this.coordinateSystem=qi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Cn=class extends hc{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Bs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Lo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Bs*2*Math.atan(Math.tan(Lo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,n,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Lo*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,u=o.fullHeight;s+=o.offsetX*r/c,t-=o.offsetY*n/u,r*=o.width/c,n*=o.height/u}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},bs=-90,Ms=1,Ru=class extends pn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Cn(bs,Ms,e,t);r.layers=this.layers,this.add(r);let s=new Cn(bs,Ms,e,t);s.layers=this.layers,this.add(s);let o=new Cn(bs,Ms,e,t);o.layers=this.layers,this.add(o);let a=new Cn(bs,Ms,e,t);a.layers=this.layers,this.add(a);let c=new Cn(bs,Ms,e,t);c.layers=this.layers,this.add(c);let u=new Cn(bs,Ms,e,t);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,o,a,c]=t;for(let u of t)this.remove(u);if(e===qi)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===ic)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let u of t)this.add(u),u.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,c,u,f]=this.children,d=e.getRenderTarget(),m=e.getActiveCubeFace(),v=e.getActiveMipmapLevel(),b=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,o),e.setRenderTarget(n,2,r),e.render(t,a),e.setRenderTarget(n,3,r),e.render(t,c),e.setRenderTarget(n,4,r),e.render(t,u),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,r),e.render(t,f),e.setRenderTarget(d,m,v),e.xr.enabled=b,n.texture.needsPMREMUpdate=!0}},fc=class extends Pn{constructor(e,t,n,r,s,o,a,c,u,f){e=e!==void 0?e:[],t=t!==void 0?t:Ns,super(e,t,n,r,s,o,a,c,u,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Cu=class extends Ki{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];t.encoding!==void 0&&(No("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===Xr?fn:ci),this.texture=new fc(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:zn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Ii(5,5,5),s=new Yi({name:"CubemapFromEquirect",uniforms:ks(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:qn,blending:dr});s.uniforms.tEquirect.value=t;let o=new dn(r,s),a=t.minFilter;return t.minFilter===gr&&(t.minFilter=zn),new Ru(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,r){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,r);e.setRenderTarget(s)}},au=new V,r_=new V,s_=new Ut,xi=class{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=au.subVectors(n,t).cross(r_.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(au),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||s_.getNormalMatrix(e),r=this.coplanarPoint(au).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Br=new ni,za=new V,zo=class{constructor(e=new xi,t=new xi,n=new xi,r=new xi,s=new xi,o=new xi){this.planes=[e,t,n,r,s,o]}set(e,t,n,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=qi){let n=this.planes,r=e.elements,s=r[0],o=r[1],a=r[2],c=r[3],u=r[4],f=r[5],d=r[6],m=r[7],v=r[8],b=r[9],x=r[10],y=r[11],g=r[12],E=r[13],S=r[14],C=r[15];if(n[0].setComponents(c-s,m-u,y-v,C-g).normalize(),n[1].setComponents(c+s,m+u,y+v,C+g).normalize(),n[2].setComponents(c+o,m+f,y+b,C+E).normalize(),n[3].setComponents(c-o,m-f,y-b,C-E).normalize(),n[4].setComponents(c-a,m-d,y-x,C-S).normalize(),t===qi)n[5].setComponents(c+a,m+d,y+x,C+S).normalize();else if(t===ic)n[5].setComponents(a,d,x,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Br.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Br.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Br)}intersectsSprite(e){return Br.center.set(0,0,0),Br.radius=.7071067811865476,Br.applyMatrix4(e.matrixWorld),this.intersectsSphere(Br)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(za.x=r.normal.x>0?e.max.x:e.min.x,za.y=r.normal.y>0?e.max.y:e.min.y,za.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(za)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Yp(){let i=null,e=!1,t=null,n=null;function r(s,o){t(s,o),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function o_(i,e){let t=e.isWebGL2,n=new WeakMap;function r(u,f){let d=u.array,m=u.usage,v=d.byteLength,b=i.createBuffer();i.bindBuffer(f,b),i.bufferData(f,d,m),u.onUploadCallback();let x;if(d instanceof Float32Array)x=i.FLOAT;else if(d instanceof Uint16Array)if(u.isFloat16BufferAttribute)if(t)x=i.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else x=i.UNSIGNED_SHORT;else if(d instanceof Int16Array)x=i.SHORT;else if(d instanceof Uint32Array)x=i.UNSIGNED_INT;else if(d instanceof Int32Array)x=i.INT;else if(d instanceof Int8Array)x=i.BYTE;else if(d instanceof Uint8Array)x=i.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)x=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:b,type:x,bytesPerElement:d.BYTES_PER_ELEMENT,version:u.version,size:v}}function s(u,f,d){let m=f.array,v=f._updateRange,b=f.updateRanges;if(i.bindBuffer(d,u),v.count===-1&&b.length===0&&i.bufferSubData(d,0,m),b.length!==0){for(let x=0,y=b.length;x<y;x++){let g=b[x];t?i.bufferSubData(d,g.start*m.BYTES_PER_ELEMENT,m,g.start,g.count):i.bufferSubData(d,g.start*m.BYTES_PER_ELEMENT,m.subarray(g.start,g.start+g.count))}f.clearUpdateRanges()}v.count!==-1&&(t?i.bufferSubData(d,v.offset*m.BYTES_PER_ELEMENT,m,v.offset,v.count):i.bufferSubData(d,v.offset*m.BYTES_PER_ELEMENT,m.subarray(v.offset,v.offset+v.count)),v.count=-1),f.onUploadCallback()}function o(u){return u.isInterleavedBufferAttribute&&(u=u.data),n.get(u)}function a(u){u.isInterleavedBufferAttribute&&(u=u.data);let f=n.get(u);f&&(i.deleteBuffer(f.buffer),n.delete(u))}function c(u,f){if(u.isGLBufferAttribute){let m=n.get(u);(!m||m.version<u.version)&&n.set(u,{buffer:u.buffer,type:u.type,bytesPerElement:u.elementSize,version:u.version});return}u.isInterleavedBufferAttribute&&(u=u.data);let d=n.get(u);if(d===void 0)n.set(u,r(u,f));else if(d.version<u.version){if(d.size!==u.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(d.buffer,u,f),d.version=u.version}}return{get:o,remove:a,update:c}}var Ho=class i extends En{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(n),c=Math.floor(r),u=a+1,f=c+1,d=e/a,m=t/c,v=[],b=[],x=[],y=[];for(let g=0;g<f;g++){let E=g*m-o;for(let S=0;S<u;S++){let C=S*d-s;b.push(C,-E,0),x.push(0,0,1),y.push(S/a),y.push(1-g/c)}}for(let g=0;g<c;g++)for(let E=0;E<a;E++){let S=E+u*g,C=E+u*(g+1),B=E+1+u*(g+1),U=E+1+u*g;v.push(S,C,U),v.push(C,B,U)}this.setIndex(v),this.setAttribute("position",new an(b,3)),this.setAttribute("normal",new an(x,3)),this.setAttribute("uv",new an(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},a_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,c_=`#ifdef USE_ALPHAHASH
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
#endif`,l_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,u_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,h_=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,f_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,d_=`#ifdef USE_AOMAP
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
#endif`,p_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,m_=`#ifdef USE_BATCHING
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
#endif`,g_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,v_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,y_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,__=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,x_=`#ifdef USE_IRIDESCENCE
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
#endif`,b_=`#ifdef USE_BUMPMAP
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
#endif`,M_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,S_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,w_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,E_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,A_=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,T_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,R_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,C_=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,P_=`#define PI 3.141592653589793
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
} // validated`,I_=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,L_=`vec3 transformedNormal = objectNormal;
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
#endif`,D_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,N_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,O_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,U_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,F_="gl_FragColor = linearToOutputTexel( gl_FragColor );",B_=`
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
}`,k_=`#ifdef USE_ENVMAP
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
#endif`,z_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,H_=`#ifdef USE_ENVMAP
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
#endif`,V_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,G_=`#ifdef USE_ENVMAP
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
#endif`,W_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,X_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,q_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,K_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Y_=`#ifdef USE_GRADIENTMAP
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
}`,j_=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,Z_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,J_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,$_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Q_=`uniform bool receiveShadow;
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
#endif`,ex=`#ifdef USE_ENVMAP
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
#endif`,tx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,nx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ix=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,rx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,sx=`PhysicalMaterial material;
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
#endif`,ox=`struct PhysicalMaterial {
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
}`,ax=`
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
#endif`,cx=`#if defined( RE_IndirectDiffuse )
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
#endif`,lx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ux=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,hx=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,fx=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,dx=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,px=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,mx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,gx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,vx=`#if defined( USE_POINTS_UV )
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
#endif`,yx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,_x=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,xx=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,bx=`#ifdef USE_MORPHNORMALS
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
#endif`,Mx=`#ifdef USE_MORPHTARGETS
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
#endif`,Sx=`#ifdef USE_MORPHTARGETS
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
#endif`,wx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ex=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ax=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Tx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Rx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Cx=`#ifdef USE_NORMALMAP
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
#endif`,Px=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ix=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Lx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Dx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Nx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ox=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ux=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Fx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Bx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,kx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,zx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Hx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Vx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Gx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Wx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Xx=`float getShadowMask() {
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
}`,qx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Kx=`#ifdef USE_SKINNING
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
#endif`,Yx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,jx=`#ifdef USE_SKINNING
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
#endif`,Zx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Jx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,$x=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Qx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,eb=`#ifdef USE_TRANSMISSION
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
#endif`,tb=`#ifdef USE_TRANSMISSION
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
#endif`,nb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ib=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sb=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ob=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ab=`uniform sampler2D t2D;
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
}`,cb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,lb=`#ifdef ENVMAP_TYPE_CUBE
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
}`,ub=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hb=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fb=`#include <common>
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
}`,db=`#if DEPTH_PACKING == 3200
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
}`,pb=`#define DISTANCE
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
}`,mb=`#define DISTANCE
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
}`,gb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,vb=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yb=`uniform float scale;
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
}`,_b=`uniform vec3 diffuse;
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
}`,xb=`#include <common>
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
}`,bb=`uniform vec3 diffuse;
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
}`,Mb=`#define LAMBERT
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
}`,Sb=`#define LAMBERT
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
}`,wb=`#define MATCAP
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
}`,Eb=`#define MATCAP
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
}`,Ab=`#define NORMAL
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
}`,Tb=`#define NORMAL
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
}`,Rb=`#define PHONG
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
}`,Cb=`#define PHONG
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
}`,Pb=`#define STANDARD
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
}`,Ib=`#define STANDARD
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
}`,Lb=`#define TOON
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
}`,Db=`#define TOON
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
}`,Nb=`uniform float size;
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
}`,Ob=`uniform vec3 diffuse;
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
}`,Ub=`#include <common>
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
}`,Fb=`uniform vec3 color;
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
}`,Bb=`uniform float rotation;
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
}`,kb=`uniform vec3 diffuse;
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
}`,Ot={alphahash_fragment:a_,alphahash_pars_fragment:c_,alphamap_fragment:l_,alphamap_pars_fragment:u_,alphatest_fragment:h_,alphatest_pars_fragment:f_,aomap_fragment:d_,aomap_pars_fragment:p_,batching_pars_vertex:m_,batching_vertex:g_,begin_vertex:v_,beginnormal_vertex:y_,bsdfs:__,iridescence_fragment:x_,bumpmap_pars_fragment:b_,clipping_planes_fragment:M_,clipping_planes_pars_fragment:S_,clipping_planes_pars_vertex:w_,clipping_planes_vertex:E_,color_fragment:A_,color_pars_fragment:T_,color_pars_vertex:R_,color_vertex:C_,common:P_,cube_uv_reflection_fragment:I_,defaultnormal_vertex:L_,displacementmap_pars_vertex:D_,displacementmap_vertex:N_,emissivemap_fragment:O_,emissivemap_pars_fragment:U_,colorspace_fragment:F_,colorspace_pars_fragment:B_,envmap_fragment:k_,envmap_common_pars_fragment:z_,envmap_pars_fragment:H_,envmap_pars_vertex:V_,envmap_physical_pars_fragment:ex,envmap_vertex:G_,fog_vertex:W_,fog_pars_vertex:X_,fog_fragment:q_,fog_pars_fragment:K_,gradientmap_pars_fragment:Y_,lightmap_fragment:j_,lightmap_pars_fragment:Z_,lights_lambert_fragment:J_,lights_lambert_pars_fragment:$_,lights_pars_begin:Q_,lights_toon_fragment:tx,lights_toon_pars_fragment:nx,lights_phong_fragment:ix,lights_phong_pars_fragment:rx,lights_physical_fragment:sx,lights_physical_pars_fragment:ox,lights_fragment_begin:ax,lights_fragment_maps:cx,lights_fragment_end:lx,logdepthbuf_fragment:ux,logdepthbuf_pars_fragment:hx,logdepthbuf_pars_vertex:fx,logdepthbuf_vertex:dx,map_fragment:px,map_pars_fragment:mx,map_particle_fragment:gx,map_particle_pars_fragment:vx,metalnessmap_fragment:yx,metalnessmap_pars_fragment:_x,morphcolor_vertex:xx,morphnormal_vertex:bx,morphtarget_pars_vertex:Mx,morphtarget_vertex:Sx,normal_fragment_begin:wx,normal_fragment_maps:Ex,normal_pars_fragment:Ax,normal_pars_vertex:Tx,normal_vertex:Rx,normalmap_pars_fragment:Cx,clearcoat_normal_fragment_begin:Px,clearcoat_normal_fragment_maps:Ix,clearcoat_pars_fragment:Lx,iridescence_pars_fragment:Dx,opaque_fragment:Nx,packing:Ox,premultiplied_alpha_fragment:Ux,project_vertex:Fx,dithering_fragment:Bx,dithering_pars_fragment:kx,roughnessmap_fragment:zx,roughnessmap_pars_fragment:Hx,shadowmap_pars_fragment:Vx,shadowmap_pars_vertex:Gx,shadowmap_vertex:Wx,shadowmask_pars_fragment:Xx,skinbase_vertex:qx,skinning_pars_vertex:Kx,skinning_vertex:Yx,skinnormal_vertex:jx,specularmap_fragment:Zx,specularmap_pars_fragment:Jx,tonemapping_fragment:$x,tonemapping_pars_fragment:Qx,transmission_fragment:eb,transmission_pars_fragment:tb,uv_pars_fragment:nb,uv_pars_vertex:ib,uv_vertex:rb,worldpos_vertex:sb,background_vert:ob,background_frag:ab,backgroundCube_vert:cb,backgroundCube_frag:lb,cube_vert:ub,cube_frag:hb,depth_vert:fb,depth_frag:db,distanceRGBA_vert:pb,distanceRGBA_frag:mb,equirect_vert:gb,equirect_frag:vb,linedashed_vert:yb,linedashed_frag:_b,meshbasic_vert:xb,meshbasic_frag:bb,meshlambert_vert:Mb,meshlambert_frag:Sb,meshmatcap_vert:wb,meshmatcap_frag:Eb,meshnormal_vert:Ab,meshnormal_frag:Tb,meshphong_vert:Rb,meshphong_frag:Cb,meshphysical_vert:Pb,meshphysical_frag:Ib,meshtoon_vert:Lb,meshtoon_frag:Db,points_vert:Nb,points_frag:Ob,shadow_vert:Ub,shadow_frag:Fb,sprite_vert:Bb,sprite_frag:kb},ze={common:{diffuse:{value:new ut(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ut},alphaMap:{value:null},alphaMapTransform:{value:new Ut},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ut}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ut}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ut}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ut},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ut},normalScale:{value:new Rt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ut},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ut}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ut}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ut}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ut(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ut(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ut},alphaTest:{value:0},uvTransform:{value:new Ut}},sprite:{diffuse:{value:new ut(16777215)},opacity:{value:1},center:{value:new Rt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ut},alphaMap:{value:null},alphaMapTransform:{value:new Ut},alphaTest:{value:0}}},Ri={basic:{uniforms:kn([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.fog]),vertexShader:Ot.meshbasic_vert,fragmentShader:Ot.meshbasic_frag},lambert:{uniforms:kn([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,ze.lights,{emissive:{value:new ut(0)}}]),vertexShader:Ot.meshlambert_vert,fragmentShader:Ot.meshlambert_frag},phong:{uniforms:kn([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,ze.lights,{emissive:{value:new ut(0)},specular:{value:new ut(1118481)},shininess:{value:30}}]),vertexShader:Ot.meshphong_vert,fragmentShader:Ot.meshphong_frag},standard:{uniforms:kn([ze.common,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.roughnessmap,ze.metalnessmap,ze.fog,ze.lights,{emissive:{value:new ut(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ot.meshphysical_vert,fragmentShader:Ot.meshphysical_frag},toon:{uniforms:kn([ze.common,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.gradientmap,ze.fog,ze.lights,{emissive:{value:new ut(0)}}]),vertexShader:Ot.meshtoon_vert,fragmentShader:Ot.meshtoon_frag},matcap:{uniforms:kn([ze.common,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,{matcap:{value:null}}]),vertexShader:Ot.meshmatcap_vert,fragmentShader:Ot.meshmatcap_frag},points:{uniforms:kn([ze.points,ze.fog]),vertexShader:Ot.points_vert,fragmentShader:Ot.points_frag},dashed:{uniforms:kn([ze.common,ze.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ot.linedashed_vert,fragmentShader:Ot.linedashed_frag},depth:{uniforms:kn([ze.common,ze.displacementmap]),vertexShader:Ot.depth_vert,fragmentShader:Ot.depth_frag},normal:{uniforms:kn([ze.common,ze.bumpmap,ze.normalmap,ze.displacementmap,{opacity:{value:1}}]),vertexShader:Ot.meshnormal_vert,fragmentShader:Ot.meshnormal_frag},sprite:{uniforms:kn([ze.sprite,ze.fog]),vertexShader:Ot.sprite_vert,fragmentShader:Ot.sprite_frag},background:{uniforms:{uvTransform:{value:new Ut},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ot.background_vert,fragmentShader:Ot.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:Ot.backgroundCube_vert,fragmentShader:Ot.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ot.cube_vert,fragmentShader:Ot.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ot.equirect_vert,fragmentShader:Ot.equirect_frag},distanceRGBA:{uniforms:kn([ze.common,ze.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ot.distanceRGBA_vert,fragmentShader:Ot.distanceRGBA_frag},shadow:{uniforms:kn([ze.lights,ze.fog,{color:{value:new ut(0)},opacity:{value:1}}]),vertexShader:Ot.shadow_vert,fragmentShader:Ot.shadow_frag}};Ri.physical={uniforms:kn([Ri.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ut},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ut},clearcoatNormalScale:{value:new Rt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ut},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ut},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ut},sheen:{value:0},sheenColor:{value:new ut(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ut},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ut},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ut},transmissionSamplerSize:{value:new Rt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ut},attenuationDistance:{value:0},attenuationColor:{value:new ut(0)},specularColor:{value:new ut(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ut},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ut},anisotropyVector:{value:new Rt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ut}}]),vertexShader:Ot.meshphysical_vert,fragmentShader:Ot.meshphysical_frag};var Ha={r:0,b:0,g:0};function zb(i,e,t,n,r,s,o){let a=new ut(0),c=s===!0?0:1,u,f,d=null,m=0,v=null;function b(y,g){let E=!1,S=g.isScene===!0?g.background:null;S&&S.isTexture&&(S=(g.backgroundBlurriness>0?t:e).get(S)),S===null?x(a,c):S&&S.isColor&&(x(S,1),E=!0);let C=i.xr.getEnvironmentBlendMode();C==="additive"?n.buffers.color.setClear(0,0,0,1,o):C==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||E)&&i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil),S&&(S.isCubeTexture||S.mapping===Lc)?(f===void 0&&(f=new dn(new Ii(1,1,1),new Yi({name:"BackgroundCubeMaterial",uniforms:ks(Ri.backgroundCube.uniforms),vertexShader:Ri.backgroundCube.vertexShader,fragmentShader:Ri.backgroundCube.fragmentShader,side:qn,depthTest:!1,depthWrite:!1,fog:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(B,U,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(f)),f.material.uniforms.envMap.value=S,f.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=g.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,f.material.toneMapped=Kt.getTransfer(S.colorSpace)!==hn,(d!==S||m!==S.version||v!==i.toneMapping)&&(f.material.needsUpdate=!0,d=S,m=S.version,v=i.toneMapping),f.layers.enableAll(),y.unshift(f,f.geometry,f.material,0,0,null)):S&&S.isTexture&&(u===void 0&&(u=new dn(new Ho(2,2),new Yi({name:"BackgroundMaterial",uniforms:ks(Ri.background.uniforms),vertexShader:Ri.background.vertexShader,fragmentShader:Ri.background.fragmentShader,side:Pi,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),Object.defineProperty(u.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(u)),u.material.uniforms.t2D.value=S,u.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,u.material.toneMapped=Kt.getTransfer(S.colorSpace)!==hn,S.matrixAutoUpdate===!0&&S.updateMatrix(),u.material.uniforms.uvTransform.value.copy(S.matrix),(d!==S||m!==S.version||v!==i.toneMapping)&&(u.material.needsUpdate=!0,d=S,m=S.version,v=i.toneMapping),u.layers.enableAll(),y.unshift(u,u.geometry,u.material,0,0,null))}function x(y,g){y.getRGB(Ha,Kp(i)),n.buffers.color.setClear(Ha.r,Ha.g,Ha.b,g,o)}return{getClearColor:function(){return a},setClearColor:function(y,g=1){a.set(y),c=g,x(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,x(a,c)},render:b}}function Hb(i,e,t,n){let r=i.getParameter(i.MAX_VERTEX_ATTRIBS),s=n.isWebGL2?null:e.get("OES_vertex_array_object"),o=n.isWebGL2||s!==null,a={},c=y(null),u=c,f=!1;function d(G,$,Z,W,ee){let le=!1;if(o){let be=x(W,Z,$);u!==be&&(u=be,v(u.object)),le=g(G,W,Z,ee),le&&E(G,W,Z,ee)}else{let be=$.wireframe===!0;(u.geometry!==W.id||u.program!==Z.id||u.wireframe!==be)&&(u.geometry=W.id,u.program=Z.id,u.wireframe=be,le=!0)}ee!==null&&t.update(ee,i.ELEMENT_ARRAY_BUFFER),(le||f)&&(f=!1,z(G,$,Z,W),ee!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(ee).buffer))}function m(){return n.isWebGL2?i.createVertexArray():s.createVertexArrayOES()}function v(G){return n.isWebGL2?i.bindVertexArray(G):s.bindVertexArrayOES(G)}function b(G){return n.isWebGL2?i.deleteVertexArray(G):s.deleteVertexArrayOES(G)}function x(G,$,Z){let W=Z.wireframe===!0,ee=a[G.id];ee===void 0&&(ee={},a[G.id]=ee);let le=ee[$.id];le===void 0&&(le={},ee[$.id]=le);let be=le[W];return be===void 0&&(be=y(m()),le[W]=be),be}function y(G){let $=[],Z=[],W=[];for(let ee=0;ee<r;ee++)$[ee]=0,Z[ee]=0,W[ee]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:$,enabledAttributes:Z,attributeDivisors:W,object:G,attributes:{},index:null}}function g(G,$,Z,W){let ee=u.attributes,le=$.attributes,be=0,Ee=Z.getAttributes();for(let Oe in Ee)if(Ee[Oe].location>=0){let ye=ee[Oe],De=le[Oe];if(De===void 0&&(Oe==="instanceMatrix"&&G.instanceMatrix&&(De=G.instanceMatrix),Oe==="instanceColor"&&G.instanceColor&&(De=G.instanceColor)),ye===void 0||ye.attribute!==De||De&&ye.data!==De.data)return!0;be++}return u.attributesNum!==be||u.index!==W}function E(G,$,Z,W){let ee={},le=$.attributes,be=0,Ee=Z.getAttributes();for(let Oe in Ee)if(Ee[Oe].location>=0){let ye=le[Oe];ye===void 0&&(Oe==="instanceMatrix"&&G.instanceMatrix&&(ye=G.instanceMatrix),Oe==="instanceColor"&&G.instanceColor&&(ye=G.instanceColor));let De={};De.attribute=ye,ye&&ye.data&&(De.data=ye.data),ee[Oe]=De,be++}u.attributes=ee,u.attributesNum=be,u.index=W}function S(){let G=u.newAttributes;for(let $=0,Z=G.length;$<Z;$++)G[$]=0}function C(G){B(G,0)}function B(G,$){let Z=u.newAttributes,W=u.enabledAttributes,ee=u.attributeDivisors;Z[G]=1,W[G]===0&&(i.enableVertexAttribArray(G),W[G]=1),ee[G]!==$&&((n.isWebGL2?i:e.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](G,$),ee[G]=$)}function U(){let G=u.newAttributes,$=u.enabledAttributes;for(let Z=0,W=$.length;Z<W;Z++)$[Z]!==G[Z]&&(i.disableVertexAttribArray(Z),$[Z]=0)}function R(G,$,Z,W,ee,le,be){be===!0?i.vertexAttribIPointer(G,$,Z,ee,le):i.vertexAttribPointer(G,$,Z,W,ee,le)}function z(G,$,Z,W){if(n.isWebGL2===!1&&(G.isInstancedMesh||W.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;S();let ee=W.attributes,le=Z.getAttributes(),be=$.defaultAttributeValues;for(let Ee in le){let Oe=le[Ee];if(Oe.location>=0){let he=ee[Ee];if(he===void 0&&(Ee==="instanceMatrix"&&G.instanceMatrix&&(he=G.instanceMatrix),Ee==="instanceColor"&&G.instanceColor&&(he=G.instanceColor)),he!==void 0){let ye=he.normalized,De=he.itemSize,et=t.get(he);if(et===void 0)continue;let je=et.buffer,Be=et.type,Ze=et.bytesPerElement,vt=n.isWebGL2===!0&&(Be===i.INT||Be===i.UNSIGNED_INT||he.gpuType===Np);if(he.isInterleavedBufferAttribute){let It=he.data,ne=It.stride,rn=he.offset;if(It.isInstancedInterleavedBuffer){for(let tt=0;tt<Oe.locationSize;tt++)B(Oe.location+tt,It.meshPerAttribute);G.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=It.meshPerAttribute*It.count)}else for(let tt=0;tt<Oe.locationSize;tt++)C(Oe.location+tt);i.bindBuffer(i.ARRAY_BUFFER,je);for(let tt=0;tt<Oe.locationSize;tt++)R(Oe.location+tt,De/Oe.locationSize,Be,ye,ne*Ze,(rn+De/Oe.locationSize*tt)*Ze,vt)}else{if(he.isInstancedBufferAttribute){for(let It=0;It<Oe.locationSize;It++)B(Oe.location+It,he.meshPerAttribute);G.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=he.meshPerAttribute*he.count)}else for(let It=0;It<Oe.locationSize;It++)C(Oe.location+It);i.bindBuffer(i.ARRAY_BUFFER,je);for(let It=0;It<Oe.locationSize;It++)R(Oe.location+It,De/Oe.locationSize,Be,ye,De*Ze,De/Oe.locationSize*It*Ze,vt)}}else if(be!==void 0){let ye=be[Ee];if(ye!==void 0)switch(ye.length){case 2:i.vertexAttrib2fv(Oe.location,ye);break;case 3:i.vertexAttrib3fv(Oe.location,ye);break;case 4:i.vertexAttrib4fv(Oe.location,ye);break;default:i.vertexAttrib1fv(Oe.location,ye)}}}}U()}function A(){re();for(let G in a){let $=a[G];for(let Z in $){let W=$[Z];for(let ee in W)b(W[ee].object),delete W[ee];delete $[Z]}delete a[G]}}function P(G){if(a[G.id]===void 0)return;let $=a[G.id];for(let Z in $){let W=$[Z];for(let ee in W)b(W[ee].object),delete W[ee];delete $[Z]}delete a[G.id]}function X(G){for(let $ in a){let Z=a[$];if(Z[G.id]===void 0)continue;let W=Z[G.id];for(let ee in W)b(W[ee].object),delete W[ee];delete Z[G.id]}}function re(){we(),f=!0,u!==c&&(u=c,v(u.object))}function we(){c.geometry=null,c.program=null,c.wireframe=!1}return{setup:d,reset:re,resetDefaultState:we,dispose:A,releaseStatesOfGeometry:P,releaseStatesOfProgram:X,initAttributes:S,enableAttribute:C,disableUnusedAttributes:U}}function Vb(i,e,t,n){let r=n.isWebGL2,s;function o(f){s=f}function a(f,d){i.drawArrays(s,f,d),t.update(d,s,1)}function c(f,d,m){if(m===0)return;let v,b;if(r)v=i,b="drawArraysInstanced";else if(v=e.get("ANGLE_instanced_arrays"),b="drawArraysInstancedANGLE",v===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}v[b](s,f,d,m),t.update(d,s,m)}function u(f,d,m){if(m===0)return;let v=e.get("WEBGL_multi_draw");if(v===null)for(let b=0;b<m;b++)this.render(f[b],d[b]);else{v.multiDrawArraysWEBGL(s,f,0,d,0,m);let b=0;for(let x=0;x<m;x++)b+=d[x];t.update(b,s,1)}}this.setMode=o,this.render=a,this.renderInstances=c,this.renderMultiDraw=u}function Gb(i,e,t){let n;function r(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){let R=e.get("EXT_texture_filter_anisotropic");n=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function s(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=typeof WebGL2RenderingContext<"u"&&i.constructor.name==="WebGL2RenderingContext",a=t.precision!==void 0?t.precision:"highp",c=s(a);c!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",c,"instead."),a=c);let u=o||e.has("WEBGL_draw_buffers"),f=t.logarithmicDepthBuffer===!0,d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),b=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),x=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),g=i.getParameter(i.MAX_VARYING_VECTORS),E=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=m>0,C=o||e.has("OES_texture_float"),B=S&&C,U=o?i.getParameter(i.MAX_SAMPLES):0;return{isWebGL2:o,drawBuffers:u,getMaxAnisotropy:r,getMaxPrecision:s,precision:a,logarithmicDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:b,maxAttributes:x,maxVertexUniforms:y,maxVaryings:g,maxFragmentUniforms:E,vertexTextures:S,floatFragmentTextures:C,floatVertexTextures:B,maxSamples:U}}function Wb(i){let e=this,t=null,n=0,r=!1,s=!1,o=new xi,a=new Ut,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,m){let v=d.length!==0||m||n!==0||r;return r=m,n=d.length,v},this.beginShadows=function(){s=!0,f(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,m){t=f(d,m,0)},this.setState=function(d,m,v){let b=d.clippingPlanes,x=d.clipIntersection,y=d.clipShadows,g=i.get(d);if(!r||b===null||b.length===0||s&&!y)s?f(null):u();else{let E=s?0:n,S=E*4,C=g.clippingState||null;c.value=C,C=f(b,m,S,v);for(let B=0;B!==S;++B)C[B]=t[B];g.clippingState=C,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=E}};function u(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function f(d,m,v,b){let x=d!==null?d.length:0,y=null;if(x!==0){if(y=c.value,b!==!0||y===null){let g=v+x*4,E=m.matrixWorldInverse;a.getNormalMatrix(E),(y===null||y.length<g)&&(y=new Float32Array(g));for(let S=0,C=v;S!==x;++S,C+=4)o.copy(d[S]).applyMatrix4(E,a),o.normal.toArray(y,C),y[C+3]=o.constant}c.value=y,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,y}}function Xb(i){let e=new WeakMap;function t(o,a){return a===bu?o.mapping=Ns:a===Mu&&(o.mapping=Os),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===bu||a===Mu)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let u=new Cu(c.height/2);return u.fromEquirectangularTexture(i,o),e.set(o,u),o.addEventListener("dispose",r),t(u.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}var Li=class extends hc{constructor(e=-1,t=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,o=n+e,a=r+t,c=r-t;if(this.view!==null&&this.view.enabled){let u=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=u*this.view.offsetX,o=s+u*this.view.width,a-=f*this.view.offsetY,c=a-f*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Cs=4,Vd=[.125,.215,.35,.446,.526,.582],Hr=20,cu=new Li,Gd=new ut,lu=null,uu=0,hu=0,kr=(1+Math.sqrt(5))/2,Ss=1/kr,Wd=[new V(1,1,1),new V(-1,1,1),new V(1,1,-1),new V(-1,1,-1),new V(0,kr,Ss),new V(0,kr,-Ss),new V(Ss,0,kr),new V(-Ss,0,kr),new V(kr,Ss,0),new V(-kr,Ss,0)],dc=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100){lu=this._renderer.getRenderTarget(),uu=this._renderer.getActiveCubeFace(),hu=this._renderer.getActiveMipmapLevel(),this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,r,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Kd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=qd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(lu,uu,hu),e.scissorTest=!1,Va(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ns||e.mapping===Os?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),lu=this._renderer.getRenderTarget(),uu=this._renderer.getActiveCubeFace(),hu=this._renderer.getActiveMipmapLevel();let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:zn,minFilter:zn,generateMipmaps:!1,type:Fo,format:ai,colorSpace:bn,depthBuffer:!1},r=Xd(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Xd(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=qb(s)),this._blurMaterial=Kb(s,e,t)}return r}_compileMaterial(e){let t=new dn(this._lodPlanes[0],e);this._renderer.compile(t,cu)}_sceneToCubeUV(e,t,n,r){let a=new Cn(90,1,t,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],f=this._renderer,d=f.autoClear,m=f.toneMapping;f.getClearColor(Gd),f.toneMapping=pr,f.autoClear=!1;let v=new Hn({name:"PMREM.Background",side:qn,depthWrite:!1,depthTest:!1}),b=new dn(new Ii,v),x=!1,y=e.background;y?y.isColor&&(v.color.copy(y),e.background=null,x=!0):(v.color.copy(Gd),x=!0);for(let g=0;g<6;g++){let E=g%3;E===0?(a.up.set(0,c[g],0),a.lookAt(u[g],0,0)):E===1?(a.up.set(0,0,c[g]),a.lookAt(0,u[g],0)):(a.up.set(0,c[g],0),a.lookAt(0,0,u[g]));let S=this._cubeSize;Va(r,E*S,g>2?S:0,S,S),f.setRenderTarget(r),x&&f.render(b,a),f.render(e,a)}b.geometry.dispose(),b.material.dispose(),f.toneMapping=m,f.autoClear=d,e.background=y}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===Ns||e.mapping===Os;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Kd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=qd());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new dn(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;let c=this._cubeSize;Va(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,cu)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;for(let r=1;r<this._lodPlanes.length;r++){let s=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Wd[(r-1)%Wd.length];this._blur(e,r-1,r,s,o)}t.autoClear=n}_blur(e,t,n,r,s){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,r,"latitudinal",s),this._halfBlur(o,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,o,a){let c=this._renderer,u=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let f=3,d=new dn(this._lodPlanes[r],u),m=u.uniforms,v=this._sizeLods[n]-1,b=isFinite(s)?Math.PI/(2*v):2*Math.PI/(2*Hr-1),x=s/b,y=isFinite(s)?1+Math.floor(f*x):Hr;y>Hr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${y} samples when the maximum is set to ${Hr}`);let g=[],E=0;for(let R=0;R<Hr;++R){let z=R/x,A=Math.exp(-z*z/2);g.push(A),R===0?E+=A:R<y&&(E+=2*A)}for(let R=0;R<g.length;R++)g[R]=g[R]/E;m.envMap.value=e.texture,m.samples.value=y,m.weights.value=g,m.latitudinal.value=o==="latitudinal",a&&(m.poleAxis.value=a);let{_lodMax:S}=this;m.dTheta.value=b,m.mipInt.value=S-n;let C=this._sizeLods[r],B=3*C*(r>S-Cs?r-S+Cs:0),U=4*(this._cubeSize-C);Va(t,B,U,3*C,2*C),c.setRenderTarget(t),c.render(d,cu)}};function qb(i){let e=[],t=[],n=[],r=i,s=i-Cs+1+Vd.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);t.push(a);let c=1/a;o>i-Cs?c=Vd[o-i+Cs-1]:o===0&&(c=0),n.push(c);let u=1/(a-2),f=-u,d=1+u,m=[f,f,d,f,d,d,f,f,d,d,f,d],v=6,b=6,x=3,y=2,g=1,E=new Float32Array(x*b*v),S=new Float32Array(y*b*v),C=new Float32Array(g*b*v);for(let U=0;U<v;U++){let R=U%3*2/3-1,z=U>2?0:-1,A=[R,z,0,R+2/3,z,0,R+2/3,z+1,0,R,z,0,R+2/3,z+1,0,R,z+1,0];E.set(A,x*b*U),S.set(m,y*b*U);let P=[U,U,U,U,U,U];C.set(P,g*b*U)}let B=new En;B.setAttribute("position",new xn(E,x)),B.setAttribute("uv",new xn(S,y)),B.setAttribute("faceIndex",new xn(C,g)),e.push(B),r>Cs&&r--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Xd(i,e,t){let n=new Ki(i,e,t);return n.texture.mapping=Lc,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Va(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function Kb(i,e,t){let n=new Float32Array(Hr),r=new V(0,1,0);return new Yi({name:"SphericalGaussianBlur",defines:{n:Hr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:oh(),fragmentShader:`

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
		`,blending:dr,depthTest:!1,depthWrite:!1})}function qd(){return new Yi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:oh(),fragmentShader:`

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
		`,blending:dr,depthTest:!1,depthWrite:!1})}function Kd(){return new Yi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:oh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:dr,depthTest:!1,depthWrite:!1})}function oh(){return`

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
	`}function Yb(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,u=c===bu||c===Mu,f=c===Ns||c===Os;if(u||f)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let d=e.get(a);return t===null&&(t=new dc(i)),d=u?t.fromEquirectangular(a,d):t.fromCubemap(a,d),e.set(a,d),d.texture}else{if(e.has(a))return e.get(a).texture;{let d=a.image;if(u&&d&&d.height>0||f&&d&&r(d)){t===null&&(t=new dc(i));let m=u?t.fromEquirectangular(a):t.fromCubemap(a);return e.set(a,m),a.addEventListener("dispose",s),m.texture}else return null}}}return a}function r(a){let c=0,u=6;for(let f=0;f<u;f++)a[f]!==void 0&&c++;return c===u}function s(a){let c=a.target;c.removeEventListener("dispose",s);let u=e.get(c);u!==void 0&&(e.delete(c),u.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function jb(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(n){n.isWebGL2?(t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance")):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(n){let r=t(n);return r===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function Zb(i,e,t,n){let r={},s=new WeakMap;function o(d){let m=d.target;m.index!==null&&e.remove(m.index);for(let b in m.attributes)e.remove(m.attributes[b]);for(let b in m.morphAttributes){let x=m.morphAttributes[b];for(let y=0,g=x.length;y<g;y++)e.remove(x[y])}m.removeEventListener("dispose",o),delete r[m.id];let v=s.get(m);v&&(e.remove(v),s.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function a(d,m){return r[m.id]===!0||(m.addEventListener("dispose",o),r[m.id]=!0,t.memory.geometries++),m}function c(d){let m=d.attributes;for(let b in m)e.update(m[b],i.ARRAY_BUFFER);let v=d.morphAttributes;for(let b in v){let x=v[b];for(let y=0,g=x.length;y<g;y++)e.update(x[y],i.ARRAY_BUFFER)}}function u(d){let m=[],v=d.index,b=d.attributes.position,x=0;if(v!==null){let E=v.array;x=v.version;for(let S=0,C=E.length;S<C;S+=3){let B=E[S+0],U=E[S+1],R=E[S+2];m.push(B,U,U,R,R,B)}}else if(b!==void 0){let E=b.array;x=b.version;for(let S=0,C=E.length/3-1;S<C;S+=3){let B=S+0,U=S+1,R=S+2;m.push(B,U,U,R,R,B)}}else return;let y=new(Xp(m)?uc:lc)(m,1);y.version=x;let g=s.get(d);g&&e.remove(g),s.set(d,y)}function f(d){let m=s.get(d);if(m){let v=d.index;v!==null&&m.version<v.version&&u(d)}else u(d);return s.get(d)}return{get:a,update:c,getWireframeAttribute:f}}function Jb(i,e,t,n){let r=n.isWebGL2,s;function o(v){s=v}let a,c;function u(v){a=v.type,c=v.bytesPerElement}function f(v,b){i.drawElements(s,b,a,v*c),t.update(b,s,1)}function d(v,b,x){if(x===0)return;let y,g;if(r)y=i,g="drawElementsInstanced";else if(y=e.get("ANGLE_instanced_arrays"),g="drawElementsInstancedANGLE",y===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}y[g](s,b,a,v*c,x),t.update(b,s,x)}function m(v,b,x){if(x===0)return;let y=e.get("WEBGL_multi_draw");if(y===null)for(let g=0;g<x;g++)this.render(v[g]/c,b[g]);else{y.multiDrawElementsWEBGL(s,b,0,a,v,0,x);let g=0;for(let E=0;E<x;E++)g+=b[E];t.update(g,s,1)}}this.setMode=o,this.setIndex=u,this.render=f,this.renderInstances=d,this.renderMultiDraw=m}function $b(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(s/3);break;case i.LINES:t.lines+=a*(s/2);break;case i.LINE_STRIP:t.lines+=a*(s-1);break;case i.LINE_LOOP:t.lines+=a*s;break;case i.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function Qb(i,e){return i[0]-e[0]}function eM(i,e){return Math.abs(e[1])-Math.abs(i[1])}function tM(i,e,t){let n={},r=new Float32Array(8),s=new WeakMap,o=new nn,a=[];for(let u=0;u<8;u++)a[u]=[u,0];function c(u,f,d){let m=u.morphTargetInfluences;if(e.isWebGL2===!0){let v=f.morphAttributes.position||f.morphAttributes.normal||f.morphAttributes.color,b=v!==void 0?v.length:0,x=s.get(f);if(x===void 0||x.count!==b){let G=function(){re.dispose(),s.delete(f),f.removeEventListener("dispose",G)};x!==void 0&&x.texture.dispose();let E=f.morphAttributes.position!==void 0,S=f.morphAttributes.normal!==void 0,C=f.morphAttributes.color!==void 0,B=f.morphAttributes.position||[],U=f.morphAttributes.normal||[],R=f.morphAttributes.color||[],z=0;E===!0&&(z=1),S===!0&&(z=2),C===!0&&(z=3);let A=f.attributes.position.count*z,P=1;A>e.maxTextureSize&&(P=Math.ceil(A/e.maxTextureSize),A=e.maxTextureSize);let X=new Float32Array(A*P*4*b),re=new ac(X,A,P,b);re.type=Xi,re.needsUpdate=!0;let we=z*4;for(let $=0;$<b;$++){let Z=B[$],W=U[$],ee=R[$],le=A*P*4*$;for(let be=0;be<Z.count;be++){let Ee=be*we;E===!0&&(o.fromBufferAttribute(Z,be),X[le+Ee+0]=o.x,X[le+Ee+1]=o.y,X[le+Ee+2]=o.z,X[le+Ee+3]=0),S===!0&&(o.fromBufferAttribute(W,be),X[le+Ee+4]=o.x,X[le+Ee+5]=o.y,X[le+Ee+6]=o.z,X[le+Ee+7]=0),C===!0&&(o.fromBufferAttribute(ee,be),X[le+Ee+8]=o.x,X[le+Ee+9]=o.y,X[le+Ee+10]=o.z,X[le+Ee+11]=ee.itemSize===4?o.w:1)}}x={count:b,texture:re,size:new Rt(A,P)},s.set(f,x),f.addEventListener("dispose",G)}let y=0;for(let E=0;E<m.length;E++)y+=m[E];let g=f.morphTargetsRelative?1:1-y;d.getUniforms().setValue(i,"morphTargetBaseInfluence",g),d.getUniforms().setValue(i,"morphTargetInfluences",m),d.getUniforms().setValue(i,"morphTargetsTexture",x.texture,t),d.getUniforms().setValue(i,"morphTargetsTextureSize",x.size)}else{let v=m===void 0?0:m.length,b=n[f.id];if(b===void 0||b.length!==v){b=[];for(let S=0;S<v;S++)b[S]=[S,0];n[f.id]=b}for(let S=0;S<v;S++){let C=b[S];C[0]=S,C[1]=m[S]}b.sort(eM);for(let S=0;S<8;S++)S<v&&b[S][1]?(a[S][0]=b[S][0],a[S][1]=b[S][1]):(a[S][0]=Number.MAX_SAFE_INTEGER,a[S][1]=0);a.sort(Qb);let x=f.morphAttributes.position,y=f.morphAttributes.normal,g=0;for(let S=0;S<8;S++){let C=a[S],B=C[0],U=C[1];B!==Number.MAX_SAFE_INTEGER&&U?(x&&f.getAttribute("morphTarget"+S)!==x[B]&&f.setAttribute("morphTarget"+S,x[B]),y&&f.getAttribute("morphNormal"+S)!==y[B]&&f.setAttribute("morphNormal"+S,y[B]),r[S]=U,g+=U):(x&&f.hasAttribute("morphTarget"+S)===!0&&f.deleteAttribute("morphTarget"+S),y&&f.hasAttribute("morphNormal"+S)===!0&&f.deleteAttribute("morphNormal"+S),r[S]=0)}let E=f.morphTargetsRelative?1:1-g;d.getUniforms().setValue(i,"morphTargetBaseInfluence",E),d.getUniforms().setValue(i,"morphTargetInfluences",r)}}return{update:c}}function nM(i,e,t,n){let r=new WeakMap;function s(c){let u=n.render.frame,f=c.geometry,d=e.get(c,f);if(r.get(d)!==u&&(e.update(d),r.set(d,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),r.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let m=c.skeleton;r.get(m)!==u&&(m.update(),r.set(m,u))}return d}function o(){r=new WeakMap}function a(c){let u=c.target;u.removeEventListener("dispose",a),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:s,dispose:o}}var pc=class extends Pn{constructor(e,t,n,r,s,o,a,c,u,f){if(f=f!==void 0?f:Wr,f!==Wr&&f!==Us)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&f===Wr&&(n=hr),n===void 0&&f===Us&&(n=Gr),super(null,r,s,o,a,c,f,n,u),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:_n,this.minFilter=c!==void 0?c:_n,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},jp=new Pn,Zp=new pc(1,1);Zp.compareFunction=Wp;var Jp=new ac,$p=new Tu,Qp=new fc,Yd=[],jd=[],Zd=new Float32Array(16),Jd=new Float32Array(9),$d=new Float32Array(4);function qs(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=Yd[r];if(s===void 0&&(s=new Float32Array(r),Yd[r]=s),e!==0){n.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(s,a)}return s}function Mn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Sn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Uc(i,e){let t=jd[e];t===void 0&&(t=new Int32Array(e),jd[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function iM(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function rM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mn(t,e))return;i.uniform2fv(this.addr,e),Sn(t,e)}}function sM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Mn(t,e))return;i.uniform3fv(this.addr,e),Sn(t,e)}}function oM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mn(t,e))return;i.uniform4fv(this.addr,e),Sn(t,e)}}function aM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Mn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Sn(t,e)}else{if(Mn(t,n))return;$d.set(n),i.uniformMatrix2fv(this.addr,!1,$d),Sn(t,n)}}function cM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Mn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Sn(t,e)}else{if(Mn(t,n))return;Jd.set(n),i.uniformMatrix3fv(this.addr,!1,Jd),Sn(t,n)}}function lM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Mn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Sn(t,e)}else{if(Mn(t,n))return;Zd.set(n),i.uniformMatrix4fv(this.addr,!1,Zd),Sn(t,n)}}function uM(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function hM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mn(t,e))return;i.uniform2iv(this.addr,e),Sn(t,e)}}function fM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Mn(t,e))return;i.uniform3iv(this.addr,e),Sn(t,e)}}function dM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mn(t,e))return;i.uniform4iv(this.addr,e),Sn(t,e)}}function pM(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function mM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mn(t,e))return;i.uniform2uiv(this.addr,e),Sn(t,e)}}function gM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Mn(t,e))return;i.uniform3uiv(this.addr,e),Sn(t,e)}}function vM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mn(t,e))return;i.uniform4uiv(this.addr,e),Sn(t,e)}}function yM(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s=this.type===i.SAMPLER_2D_SHADOW?Zp:jp;t.setTexture2D(e||s,r)}function _M(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||$p,r)}function xM(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||Qp,r)}function bM(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||Jp,r)}function MM(i){switch(i){case 5126:return iM;case 35664:return rM;case 35665:return sM;case 35666:return oM;case 35674:return aM;case 35675:return cM;case 35676:return lM;case 5124:case 35670:return uM;case 35667:case 35671:return hM;case 35668:case 35672:return fM;case 35669:case 35673:return dM;case 5125:return pM;case 36294:return mM;case 36295:return gM;case 36296:return vM;case 35678:case 36198:case 36298:case 36306:case 35682:return yM;case 35679:case 36299:case 36307:return _M;case 35680:case 36300:case 36308:case 36293:return xM;case 36289:case 36303:case 36311:case 36292:return bM}}function SM(i,e){i.uniform1fv(this.addr,e)}function wM(i,e){let t=qs(e,this.size,2);i.uniform2fv(this.addr,t)}function EM(i,e){let t=qs(e,this.size,3);i.uniform3fv(this.addr,t)}function AM(i,e){let t=qs(e,this.size,4);i.uniform4fv(this.addr,t)}function TM(i,e){let t=qs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function RM(i,e){let t=qs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function CM(i,e){let t=qs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function PM(i,e){i.uniform1iv(this.addr,e)}function IM(i,e){i.uniform2iv(this.addr,e)}function LM(i,e){i.uniform3iv(this.addr,e)}function DM(i,e){i.uniform4iv(this.addr,e)}function NM(i,e){i.uniform1uiv(this.addr,e)}function OM(i,e){i.uniform2uiv(this.addr,e)}function UM(i,e){i.uniform3uiv(this.addr,e)}function FM(i,e){i.uniform4uiv(this.addr,e)}function BM(i,e,t){let n=this.cache,r=e.length,s=Uc(t,r);Mn(n,s)||(i.uniform1iv(this.addr,s),Sn(n,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||jp,s[o])}function kM(i,e,t){let n=this.cache,r=e.length,s=Uc(t,r);Mn(n,s)||(i.uniform1iv(this.addr,s),Sn(n,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||$p,s[o])}function zM(i,e,t){let n=this.cache,r=e.length,s=Uc(t,r);Mn(n,s)||(i.uniform1iv(this.addr,s),Sn(n,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||Qp,s[o])}function HM(i,e,t){let n=this.cache,r=e.length,s=Uc(t,r);Mn(n,s)||(i.uniform1iv(this.addr,s),Sn(n,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||Jp,s[o])}function VM(i){switch(i){case 5126:return SM;case 35664:return wM;case 35665:return EM;case 35666:return AM;case 35674:return TM;case 35675:return RM;case 35676:return CM;case 5124:case 35670:return PM;case 35667:case 35671:return IM;case 35668:case 35672:return LM;case 35669:case 35673:return DM;case 5125:return NM;case 36294:return OM;case 36295:return UM;case 36296:return FM;case 35678:case 36198:case 36298:case 36306:case 35682:return BM;case 35679:case 36299:case 36307:return kM;case 35680:case 36300:case 36308:case 36293:return zM;case 36289:case 36303:case 36311:case 36292:return HM}}var Pu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=MM(t.type)}},Iu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=VM(t.type)}},Lu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],n)}}},fu=/(\w+)(\])?(\[|\.)?/g;function Qd(i,e){i.seq.push(e),i.map[e.id]=e}function GM(i,e,t){let n=i.name,r=n.length;for(fu.lastIndex=0;;){let s=fu.exec(n),o=fu.lastIndex,a=s[1],c=s[2]==="]",u=s[3];if(c&&(a=a|0),u===void 0||u==="["&&o+2===r){Qd(t,u===void 0?new Pu(a,i,e):new Iu(a,i,e));break}else{let d=t.map[a];d===void 0&&(d=new Lu(a),Qd(t,d)),t=d}}}var Ds=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);GM(s,o,this)}}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&n.push(o)}return n}};function ep(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var WM=37297,XM=0;function qM(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}function KM(i){let e=Kt.getPrimaries(Kt.workingColorSpace),t=Kt.getPrimaries(i),n;switch(e===t?n="":e===nc&&t===tc?n="LinearDisplayP3ToLinearSRGB":e===tc&&t===nc&&(n="LinearSRGBToLinearDisplayP3"),i){case bn:case Nc:return[n,"LinearTransferOETF"];case fn:case rh:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function tp(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=i.getShaderInfoLog(e).trim();if(n&&r==="")return"";let s=/ERROR: 0:(\d+)/.exec(r);if(s){let o=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+qM(i.getShaderSource(e),o)}else return r}function YM(i,e){let t=KM(e);return`vec4 ${i}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function jM(i,e){let t;switch(e){case Qv:t="Linear";break;case ey:t="Reinhard";break;case ty:t="OptimizedCineon";break;case ny:t="ACESFilmic";break;case ry:t="AgX";break;case iy:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function ZM(i){return[i.extensionDerivatives||i.envMapCubeUVHeight||i.bumpMap||i.normalMapTangentSpace||i.clearcoatNormalMap||i.flatShading||i.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(i.extensionFragDepth||i.logarithmicDepthBuffer)&&i.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",i.extensionDrawBuffers&&i.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(i.extensionShaderTextureLOD||i.envMap||i.transmission)&&i.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Ps).join(`
`)}function JM(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(Ps).join(`
`)}function $M(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function QM(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(e,r),o=s.name,a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Ps(i){return i!==""}function np(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function ip(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var eS=/^[ \t]*#include +<([\w\d./]+)>/gm;function Du(i){return i.replace(eS,nS)}var tS=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function nS(i,e){let t=Ot[e];if(t===void 0){let n=tS.get(e);if(n!==void 0)t=Ot[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Du(t)}var iS=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function rp(i){return i.replace(iS,rS)}function rS(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function sp(i){let e="precision "+i.precision+` float;
precision `+i.precision+" int;";return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function sS(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Ip?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===th?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Wi&&(e="SHADOWMAP_TYPE_VSM"),e}function oS(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ns:case Os:e="ENVMAP_TYPE_CUBE";break;case Lc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function aS(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Os:e="ENVMAP_MODE_REFRACTION";break}return e}function cS(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Lp:e="ENVMAP_BLENDING_MULTIPLY";break;case Jv:e="ENVMAP_BLENDING_MIX";break;case $v:e="ENVMAP_BLENDING_ADD";break}return e}function lS(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function uS(i,e,t,n){let r=i.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,c=sS(t),u=oS(t),f=aS(t),d=cS(t),m=lS(t),v=t.isWebGL2?"":ZM(t),b=JM(t),x=$M(s),y=r.createProgram(),g,E,S=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Ps).join(`
`),g.length>0&&(g+=`
`),E=[v,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Ps).join(`
`),E.length>0&&(E+=`
`)):(g=[sp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ps).join(`
`),E=[v,sp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",t.envMap?"#define "+d:"",m?"#define CUBEUV_TEXEL_WIDTH "+m.texelWidth:"",m?"#define CUBEUV_TEXEL_HEIGHT "+m.texelHeight:"",m?"#define CUBEUV_MAX_MIP "+m.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==pr?"#define TONE_MAPPING":"",t.toneMapping!==pr?Ot.tonemapping_pars_fragment:"",t.toneMapping!==pr?jM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ot.colorspace_pars_fragment,YM("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ps).join(`
`)),o=Du(o),o=np(o,t),o=ip(o,t),a=Du(a),a=np(a,t),a=ip(a,t),o=rp(o),a=rp(a),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,g=[b,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,E=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===wd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===wd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+E);let C=S+g+o,B=S+E+a,U=ep(r,r.VERTEX_SHADER,C),R=ep(r,r.FRAGMENT_SHADER,B);r.attachShader(y,U),r.attachShader(y,R),t.index0AttributeName!==void 0?r.bindAttribLocation(y,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(y,0,"position"),r.linkProgram(y);function z(re){if(i.debug.checkShaderErrors){let we=r.getProgramInfoLog(y).trim(),G=r.getShaderInfoLog(U).trim(),$=r.getShaderInfoLog(R).trim(),Z=!0,W=!0;if(r.getProgramParameter(y,r.LINK_STATUS)===!1)if(Z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,y,U,R);else{let ee=tp(r,U,"vertex"),le=tp(r,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(y,r.VALIDATE_STATUS)+`

Program Info Log: `+we+`
`+ee+`
`+le)}else we!==""?console.warn("THREE.WebGLProgram: Program Info Log:",we):(G===""||$==="")&&(W=!1);W&&(re.diagnostics={runnable:Z,programLog:we,vertexShader:{log:G,prefix:g},fragmentShader:{log:$,prefix:E}})}r.deleteShader(U),r.deleteShader(R),A=new Ds(r,y),P=QM(r,y)}let A;this.getUniforms=function(){return A===void 0&&z(this),A};let P;this.getAttributes=function(){return P===void 0&&z(this),P};let X=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return X===!1&&(X=r.getProgramParameter(y,WM)),X},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=XM++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=U,this.fragmentShader=R,this}var hS=0,Nu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Ou(e),t.set(e,n)),n}},Ou=class{constructor(e){this.id=hS++,this.code=e,this.usedTimes=0}};function fS(i,e,t,n,r,s,o){let a=new ko,c=new Nu,u=[],f=r.isWebGL2,d=r.logarithmicDepthBuffer,m=r.vertexTextures,v=r.precision,b={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(A){return A===0?"uv":`uv${A}`}function y(A,P,X,re,we){let G=re.fog,$=we.geometry,Z=A.isMeshStandardMaterial?re.environment:null,W=(A.isMeshStandardMaterial?t:e).get(A.envMap||Z),ee=W&&W.mapping===Lc?W.image.height:null,le=b[A.type];A.precision!==null&&(v=r.getMaxPrecision(A.precision),v!==A.precision&&console.warn("THREE.WebGLProgram.getParameters:",A.precision,"not supported, using",v,"instead."));let be=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,Ee=be!==void 0?be.length:0,Oe=0;$.morphAttributes.position!==void 0&&(Oe=1),$.morphAttributes.normal!==void 0&&(Oe=2),$.morphAttributes.color!==void 0&&(Oe=3);let he,ye,De,et;if(le){let Ve=Ri[le];he=Ve.vertexShader,ye=Ve.fragmentShader}else he=A.vertexShader,ye=A.fragmentShader,c.update(A),De=c.getVertexShaderID(A),et=c.getFragmentShaderID(A);let je=i.getRenderTarget(),Be=we.isInstancedMesh===!0,Ze=we.isBatchedMesh===!0,vt=!!A.map,It=!!A.matcap,ne=!!W,rn=!!A.aoMap,tt=!!A.lightMap,_t=!!A.bumpMap,nt=!!A.normalMap,Ie=!!A.displacementMap,it=!!A.emissiveMap,F=!!A.metalnessMap,I=!!A.roughnessMap,j=A.anisotropy>0,de=A.clearcoat>0,Re=A.iridescence>0,Te=A.sheen>0,rt=A.transmission>0,We=j&&!!A.anisotropyMap,Je=de&&!!A.clearcoatMap,pt=de&&!!A.clearcoatNormalMap,wt=de&&!!A.clearcoatRoughnessMap,Me=Re&&!!A.iridescenceMap,Vt=Re&&!!A.iridescenceThicknessMap,Pt=Te&&!!A.sheenColorMap,Mt=Te&&!!A.sheenRoughnessMap,ct=!!A.specularMap,Ye=!!A.specularColorMap,yt=!!A.specularIntensityMap,Bt=rt&&!!A.transmissionMap,Jt=rt&&!!A.thicknessMap,Et=!!A.gradientMap,Le=!!A.alphaMap,H=A.alphaTest>0,Ue=!!A.alphaHash,Ne=!!A.extensions,gt=!!$.attributes.uv1,Qe=!!$.attributes.uv2,Wt=!!$.attributes.uv3,Gt=pr;return A.toneMapped&&(je===null||je.isXRRenderTarget===!0)&&(Gt=i.toneMapping),{isWebGL2:f,shaderID:le,shaderType:A.type,shaderName:A.name,vertexShader:he,fragmentShader:ye,defines:A.defines,customVertexShaderID:De,customFragmentShaderID:et,isRawShaderMaterial:A.isRawShaderMaterial===!0,glslVersion:A.glslVersion,precision:v,batching:Ze,instancing:Be,instancingColor:Be&&we.instanceColor!==null,supportsVertexTextures:m,outputColorSpace:je===null?i.outputColorSpace:je.isXRRenderTarget===!0?je.texture.colorSpace:bn,map:vt,matcap:It,envMap:ne,envMapMode:ne&&W.mapping,envMapCubeUVHeight:ee,aoMap:rn,lightMap:tt,bumpMap:_t,normalMap:nt,displacementMap:m&&Ie,emissiveMap:it,normalMapObjectSpace:nt&&A.normalMapType===vy,normalMapTangentSpace:nt&&A.normalMapType===Gp,metalnessMap:F,roughnessMap:I,anisotropy:j,anisotropyMap:We,clearcoat:de,clearcoatMap:Je,clearcoatNormalMap:pt,clearcoatRoughnessMap:wt,iridescence:Re,iridescenceMap:Me,iridescenceThicknessMap:Vt,sheen:Te,sheenColorMap:Pt,sheenRoughnessMap:Mt,specularMap:ct,specularColorMap:Ye,specularIntensityMap:yt,transmission:rt,transmissionMap:Bt,thicknessMap:Jt,gradientMap:Et,opaque:A.transparent===!1&&A.blending===Is,alphaMap:Le,alphaTest:H,alphaHash:Ue,combine:A.combine,mapUv:vt&&x(A.map.channel),aoMapUv:rn&&x(A.aoMap.channel),lightMapUv:tt&&x(A.lightMap.channel),bumpMapUv:_t&&x(A.bumpMap.channel),normalMapUv:nt&&x(A.normalMap.channel),displacementMapUv:Ie&&x(A.displacementMap.channel),emissiveMapUv:it&&x(A.emissiveMap.channel),metalnessMapUv:F&&x(A.metalnessMap.channel),roughnessMapUv:I&&x(A.roughnessMap.channel),anisotropyMapUv:We&&x(A.anisotropyMap.channel),clearcoatMapUv:Je&&x(A.clearcoatMap.channel),clearcoatNormalMapUv:pt&&x(A.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:wt&&x(A.clearcoatRoughnessMap.channel),iridescenceMapUv:Me&&x(A.iridescenceMap.channel),iridescenceThicknessMapUv:Vt&&x(A.iridescenceThicknessMap.channel),sheenColorMapUv:Pt&&x(A.sheenColorMap.channel),sheenRoughnessMapUv:Mt&&x(A.sheenRoughnessMap.channel),specularMapUv:ct&&x(A.specularMap.channel),specularColorMapUv:Ye&&x(A.specularColorMap.channel),specularIntensityMapUv:yt&&x(A.specularIntensityMap.channel),transmissionMapUv:Bt&&x(A.transmissionMap.channel),thicknessMapUv:Jt&&x(A.thicknessMap.channel),alphaMapUv:Le&&x(A.alphaMap.channel),vertexTangents:!!$.attributes.tangent&&(nt||j),vertexColors:A.vertexColors,vertexAlphas:A.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,vertexUv1s:gt,vertexUv2s:Qe,vertexUv3s:Wt,pointsUvs:we.isPoints===!0&&!!$.attributes.uv&&(vt||Le),fog:!!G,useFog:A.fog===!0,fogExp2:G&&G.isFogExp2,flatShading:A.flatShading===!0,sizeAttenuation:A.sizeAttenuation===!0,logarithmicDepthBuffer:d,skinning:we.isSkinnedMesh===!0,morphTargets:$.morphAttributes.position!==void 0,morphNormals:$.morphAttributes.normal!==void 0,morphColors:$.morphAttributes.color!==void 0,morphTargetsCount:Ee,morphTextureStride:Oe,numDirLights:P.directional.length,numPointLights:P.point.length,numSpotLights:P.spot.length,numSpotLightMaps:P.spotLightMap.length,numRectAreaLights:P.rectArea.length,numHemiLights:P.hemi.length,numDirLightShadows:P.directionalShadowMap.length,numPointLightShadows:P.pointShadowMap.length,numSpotLightShadows:P.spotShadowMap.length,numSpotLightShadowsWithMaps:P.numSpotLightShadowsWithMaps,numLightProbes:P.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:A.dithering,shadowMapEnabled:i.shadowMap.enabled&&X.length>0,shadowMapType:i.shadowMap.type,toneMapping:Gt,useLegacyLights:i._useLegacyLights,decodeVideoTexture:vt&&A.map.isVideoTexture===!0&&Kt.getTransfer(A.map.colorSpace)===hn,premultipliedAlpha:A.premultipliedAlpha,doubleSided:A.side===Xn,flipSided:A.side===qn,useDepthPacking:A.depthPacking>=0,depthPacking:A.depthPacking||0,index0AttributeName:A.index0AttributeName,extensionDerivatives:Ne&&A.extensions.derivatives===!0,extensionFragDepth:Ne&&A.extensions.fragDepth===!0,extensionDrawBuffers:Ne&&A.extensions.drawBuffers===!0,extensionShaderTextureLOD:Ne&&A.extensions.shaderTextureLOD===!0,extensionClipCullDistance:Ne&&A.extensions.clipCullDistance&&n.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:f||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:f||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:f||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:A.customProgramCacheKey()}}function g(A){let P=[];if(A.shaderID?P.push(A.shaderID):(P.push(A.customVertexShaderID),P.push(A.customFragmentShaderID)),A.defines!==void 0)for(let X in A.defines)P.push(X),P.push(A.defines[X]);return A.isRawShaderMaterial===!1&&(E(P,A),S(P,A),P.push(i.outputColorSpace)),P.push(A.customProgramCacheKey),P.join()}function E(A,P){A.push(P.precision),A.push(P.outputColorSpace),A.push(P.envMapMode),A.push(P.envMapCubeUVHeight),A.push(P.mapUv),A.push(P.alphaMapUv),A.push(P.lightMapUv),A.push(P.aoMapUv),A.push(P.bumpMapUv),A.push(P.normalMapUv),A.push(P.displacementMapUv),A.push(P.emissiveMapUv),A.push(P.metalnessMapUv),A.push(P.roughnessMapUv),A.push(P.anisotropyMapUv),A.push(P.clearcoatMapUv),A.push(P.clearcoatNormalMapUv),A.push(P.clearcoatRoughnessMapUv),A.push(P.iridescenceMapUv),A.push(P.iridescenceThicknessMapUv),A.push(P.sheenColorMapUv),A.push(P.sheenRoughnessMapUv),A.push(P.specularMapUv),A.push(P.specularColorMapUv),A.push(P.specularIntensityMapUv),A.push(P.transmissionMapUv),A.push(P.thicknessMapUv),A.push(P.combine),A.push(P.fogExp2),A.push(P.sizeAttenuation),A.push(P.morphTargetsCount),A.push(P.morphAttributeCount),A.push(P.numDirLights),A.push(P.numPointLights),A.push(P.numSpotLights),A.push(P.numSpotLightMaps),A.push(P.numHemiLights),A.push(P.numRectAreaLights),A.push(P.numDirLightShadows),A.push(P.numPointLightShadows),A.push(P.numSpotLightShadows),A.push(P.numSpotLightShadowsWithMaps),A.push(P.numLightProbes),A.push(P.shadowMapType),A.push(P.toneMapping),A.push(P.numClippingPlanes),A.push(P.numClipIntersection),A.push(P.depthPacking)}function S(A,P){a.disableAll(),P.isWebGL2&&a.enable(0),P.supportsVertexTextures&&a.enable(1),P.instancing&&a.enable(2),P.instancingColor&&a.enable(3),P.matcap&&a.enable(4),P.envMap&&a.enable(5),P.normalMapObjectSpace&&a.enable(6),P.normalMapTangentSpace&&a.enable(7),P.clearcoat&&a.enable(8),P.iridescence&&a.enable(9),P.alphaTest&&a.enable(10),P.vertexColors&&a.enable(11),P.vertexAlphas&&a.enable(12),P.vertexUv1s&&a.enable(13),P.vertexUv2s&&a.enable(14),P.vertexUv3s&&a.enable(15),P.vertexTangents&&a.enable(16),P.anisotropy&&a.enable(17),P.alphaHash&&a.enable(18),P.batching&&a.enable(19),A.push(a.mask),a.disableAll(),P.fog&&a.enable(0),P.useFog&&a.enable(1),P.flatShading&&a.enable(2),P.logarithmicDepthBuffer&&a.enable(3),P.skinning&&a.enable(4),P.morphTargets&&a.enable(5),P.morphNormals&&a.enable(6),P.morphColors&&a.enable(7),P.premultipliedAlpha&&a.enable(8),P.shadowMapEnabled&&a.enable(9),P.useLegacyLights&&a.enable(10),P.doubleSided&&a.enable(11),P.flipSided&&a.enable(12),P.useDepthPacking&&a.enable(13),P.dithering&&a.enable(14),P.transmission&&a.enable(15),P.sheen&&a.enable(16),P.opaque&&a.enable(17),P.pointsUvs&&a.enable(18),P.decodeVideoTexture&&a.enable(19),A.push(a.mask)}function C(A){let P=b[A.type],X;if(P){let re=Ri[P];X=t_.clone(re.uniforms)}else X=A.uniforms;return X}function B(A,P){let X;for(let re=0,we=u.length;re<we;re++){let G=u[re];if(G.cacheKey===P){X=G,++X.usedTimes;break}}return X===void 0&&(X=new uS(i,P,A,s),u.push(X)),X}function U(A){if(--A.usedTimes===0){let P=u.indexOf(A);u[P]=u[u.length-1],u.pop(),A.destroy()}}function R(A){c.remove(A)}function z(){c.dispose()}return{getParameters:y,getProgramCacheKey:g,getUniforms:C,acquireProgram:B,releaseProgram:U,releaseShaderCache:R,programs:u,dispose:z}}function dS(){let i=new WeakMap;function e(s){let o=i.get(s);return o===void 0&&(o={},i.set(s,o)),o}function t(s){i.delete(s)}function n(s,o,a){i.get(s)[o]=a}function r(){i=new WeakMap}return{get:e,remove:t,update:n,dispose:r}}function pS(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function op(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function ap(){let i=[],e=0,t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function o(d,m,v,b,x,y){let g=i[e];return g===void 0?(g={id:d.id,object:d,geometry:m,material:v,groupOrder:b,renderOrder:d.renderOrder,z:x,group:y},i[e]=g):(g.id=d.id,g.object=d,g.geometry=m,g.material=v,g.groupOrder=b,g.renderOrder=d.renderOrder,g.z=x,g.group=y),e++,g}function a(d,m,v,b,x,y){let g=o(d,m,v,b,x,y);v.transmission>0?n.push(g):v.transparent===!0?r.push(g):t.push(g)}function c(d,m,v,b,x,y){let g=o(d,m,v,b,x,y);v.transmission>0?n.unshift(g):v.transparent===!0?r.unshift(g):t.unshift(g)}function u(d,m){t.length>1&&t.sort(d||pS),n.length>1&&n.sort(m||op),r.length>1&&r.sort(m||op)}function f(){for(let d=e,m=i.length;d<m;d++){let v=i[d];if(v.id===null)break;v.id=null,v.object=null,v.geometry=null,v.material=null,v.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:a,unshift:c,finish:f,sort:u}}function mS(){let i=new WeakMap;function e(n,r){let s=i.get(n),o;return s===void 0?(o=new ap,i.set(n,[o])):r>=s.length?(o=new ap,s.push(o)):o=s[r],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function gS(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new V,color:new ut};break;case"SpotLight":t={position:new V,direction:new V,color:new ut,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new V,color:new ut,distance:0,decay:0};break;case"HemisphereLight":t={direction:new V,skyColor:new ut,groundColor:new ut};break;case"RectAreaLight":t={color:new ut,position:new V,halfWidth:new V,halfHeight:new V};break}return i[e.id]=t,t}}}function vS(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt};break;case"SpotLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt};break;case"PointLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var yS=0;function _S(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function xS(i,e){let t=new gS,n=vS(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let f=0;f<9;f++)r.probe.push(new V);let s=new V,o=new Nt,a=new Nt;function c(f,d){let m=0,v=0,b=0;for(let re=0;re<9;re++)r.probe[re].set(0,0,0);let x=0,y=0,g=0,E=0,S=0,C=0,B=0,U=0,R=0,z=0,A=0;f.sort(_S);let P=d===!0?Math.PI:1;for(let re=0,we=f.length;re<we;re++){let G=f[re],$=G.color,Z=G.intensity,W=G.distance,ee=G.shadow&&G.shadow.map?G.shadow.map.texture:null;if(G.isAmbientLight)m+=$.r*Z*P,v+=$.g*Z*P,b+=$.b*Z*P;else if(G.isLightProbe){for(let le=0;le<9;le++)r.probe[le].addScaledVector(G.sh.coefficients[le],Z);A++}else if(G.isDirectionalLight){let le=t.get(G);if(le.color.copy(G.color).multiplyScalar(G.intensity*P),G.castShadow){let be=G.shadow,Ee=n.get(G);Ee.shadowBias=be.bias,Ee.shadowNormalBias=be.normalBias,Ee.shadowRadius=be.radius,Ee.shadowMapSize=be.mapSize,r.directionalShadow[x]=Ee,r.directionalShadowMap[x]=ee,r.directionalShadowMatrix[x]=G.shadow.matrix,C++}r.directional[x]=le,x++}else if(G.isSpotLight){let le=t.get(G);le.position.setFromMatrixPosition(G.matrixWorld),le.color.copy($).multiplyScalar(Z*P),le.distance=W,le.coneCos=Math.cos(G.angle),le.penumbraCos=Math.cos(G.angle*(1-G.penumbra)),le.decay=G.decay,r.spot[g]=le;let be=G.shadow;if(G.map&&(r.spotLightMap[R]=G.map,R++,be.updateMatrices(G),G.castShadow&&z++),r.spotLightMatrix[g]=be.matrix,G.castShadow){let Ee=n.get(G);Ee.shadowBias=be.bias,Ee.shadowNormalBias=be.normalBias,Ee.shadowRadius=be.radius,Ee.shadowMapSize=be.mapSize,r.spotShadow[g]=Ee,r.spotShadowMap[g]=ee,U++}g++}else if(G.isRectAreaLight){let le=t.get(G);le.color.copy($).multiplyScalar(Z),le.halfWidth.set(G.width*.5,0,0),le.halfHeight.set(0,G.height*.5,0),r.rectArea[E]=le,E++}else if(G.isPointLight){let le=t.get(G);if(le.color.copy(G.color).multiplyScalar(G.intensity*P),le.distance=G.distance,le.decay=G.decay,G.castShadow){let be=G.shadow,Ee=n.get(G);Ee.shadowBias=be.bias,Ee.shadowNormalBias=be.normalBias,Ee.shadowRadius=be.radius,Ee.shadowMapSize=be.mapSize,Ee.shadowCameraNear=be.camera.near,Ee.shadowCameraFar=be.camera.far,r.pointShadow[y]=Ee,r.pointShadowMap[y]=ee,r.pointShadowMatrix[y]=G.shadow.matrix,B++}r.point[y]=le,y++}else if(G.isHemisphereLight){let le=t.get(G);le.skyColor.copy(G.color).multiplyScalar(Z*P),le.groundColor.copy(G.groundColor).multiplyScalar(Z*P),r.hemi[S]=le,S++}}E>0&&(e.isWebGL2?i.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=ze.LTC_FLOAT_1,r.rectAreaLTC2=ze.LTC_FLOAT_2):(r.rectAreaLTC1=ze.LTC_HALF_1,r.rectAreaLTC2=ze.LTC_HALF_2):i.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=ze.LTC_FLOAT_1,r.rectAreaLTC2=ze.LTC_FLOAT_2):i.has("OES_texture_half_float_linear")===!0?(r.rectAreaLTC1=ze.LTC_HALF_1,r.rectAreaLTC2=ze.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),r.ambient[0]=m,r.ambient[1]=v,r.ambient[2]=b;let X=r.hash;(X.directionalLength!==x||X.pointLength!==y||X.spotLength!==g||X.rectAreaLength!==E||X.hemiLength!==S||X.numDirectionalShadows!==C||X.numPointShadows!==B||X.numSpotShadows!==U||X.numSpotMaps!==R||X.numLightProbes!==A)&&(r.directional.length=x,r.spot.length=g,r.rectArea.length=E,r.point.length=y,r.hemi.length=S,r.directionalShadow.length=C,r.directionalShadowMap.length=C,r.pointShadow.length=B,r.pointShadowMap.length=B,r.spotShadow.length=U,r.spotShadowMap.length=U,r.directionalShadowMatrix.length=C,r.pointShadowMatrix.length=B,r.spotLightMatrix.length=U+R-z,r.spotLightMap.length=R,r.numSpotLightShadowsWithMaps=z,r.numLightProbes=A,X.directionalLength=x,X.pointLength=y,X.spotLength=g,X.rectAreaLength=E,X.hemiLength=S,X.numDirectionalShadows=C,X.numPointShadows=B,X.numSpotShadows=U,X.numSpotMaps=R,X.numLightProbes=A,r.version=yS++)}function u(f,d){let m=0,v=0,b=0,x=0,y=0,g=d.matrixWorldInverse;for(let E=0,S=f.length;E<S;E++){let C=f[E];if(C.isDirectionalLight){let B=r.directional[m];B.direction.setFromMatrixPosition(C.matrixWorld),s.setFromMatrixPosition(C.target.matrixWorld),B.direction.sub(s),B.direction.transformDirection(g),m++}else if(C.isSpotLight){let B=r.spot[b];B.position.setFromMatrixPosition(C.matrixWorld),B.position.applyMatrix4(g),B.direction.setFromMatrixPosition(C.matrixWorld),s.setFromMatrixPosition(C.target.matrixWorld),B.direction.sub(s),B.direction.transformDirection(g),b++}else if(C.isRectAreaLight){let B=r.rectArea[x];B.position.setFromMatrixPosition(C.matrixWorld),B.position.applyMatrix4(g),a.identity(),o.copy(C.matrixWorld),o.premultiply(g),a.extractRotation(o),B.halfWidth.set(C.width*.5,0,0),B.halfHeight.set(0,C.height*.5,0),B.halfWidth.applyMatrix4(a),B.halfHeight.applyMatrix4(a),x++}else if(C.isPointLight){let B=r.point[v];B.position.setFromMatrixPosition(C.matrixWorld),B.position.applyMatrix4(g),v++}else if(C.isHemisphereLight){let B=r.hemi[y];B.direction.setFromMatrixPosition(C.matrixWorld),B.direction.transformDirection(g),y++}}}return{setup:c,setupView:u,state:r}}function cp(i,e){let t=new xS(i,e),n=[],r=[];function s(){n.length=0,r.length=0}function o(d){n.push(d)}function a(d){r.push(d)}function c(d){t.setup(n,d)}function u(d){t.setupView(n,d)}return{init:s,state:{lightsArray:n,shadowsArray:r,lights:t},setupLights:c,setupLightsView:u,pushLight:o,pushShadow:a}}function bS(i,e){let t=new WeakMap;function n(s,o=0){let a=t.get(s),c;return a===void 0?(c=new cp(i,e),t.set(s,[c])):o>=a.length?(c=new cp(i,e),a.push(c)):c=a[o],c}function r(){t=new WeakMap}return{get:n,dispose:r}}var Uu=class extends Yn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=my,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Fu=class extends Yn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},MS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,SS=`uniform sampler2D shadow_pass;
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
}`;function wS(i,e,t){let n=new zo,r=new Rt,s=new Rt,o=new nn,a=new Uu({depthPacking:gy}),c=new Fu,u={},f=t.maxTextureSize,d={[Pi]:qn,[qn]:Pi,[Xn]:Xn},m=new Yi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Rt},radius:{value:4}},vertexShader:MS,fragmentShader:SS}),v=m.clone();v.defines.HORIZONTAL_PASS=1;let b=new En;b.setAttribute("position",new xn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new dn(b,m),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ip;let g=this.type;this.render=function(U,R,z){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||U.length===0)return;let A=i.getRenderTarget(),P=i.getActiveCubeFace(),X=i.getActiveMipmapLevel(),re=i.state;re.setBlending(dr),re.buffers.color.setClear(1,1,1,1),re.buffers.depth.setTest(!0),re.setScissorTest(!1);let we=g!==Wi&&this.type===Wi,G=g===Wi&&this.type!==Wi;for(let $=0,Z=U.length;$<Z;$++){let W=U[$],ee=W.shadow;if(ee===void 0){console.warn("THREE.WebGLShadowMap:",W,"has no shadow.");continue}if(ee.autoUpdate===!1&&ee.needsUpdate===!1)continue;r.copy(ee.mapSize);let le=ee.getFrameExtents();if(r.multiply(le),s.copy(ee.mapSize),(r.x>f||r.y>f)&&(r.x>f&&(s.x=Math.floor(f/le.x),r.x=s.x*le.x,ee.mapSize.x=s.x),r.y>f&&(s.y=Math.floor(f/le.y),r.y=s.y*le.y,ee.mapSize.y=s.y)),ee.map===null||we===!0||G===!0){let Ee=this.type!==Wi?{minFilter:_n,magFilter:_n}:{};ee.map!==null&&ee.map.dispose(),ee.map=new Ki(r.x,r.y,Ee),ee.map.texture.name=W.name+".shadowMap",ee.camera.updateProjectionMatrix()}i.setRenderTarget(ee.map),i.clear();let be=ee.getViewportCount();for(let Ee=0;Ee<be;Ee++){let Oe=ee.getViewport(Ee);o.set(s.x*Oe.x,s.y*Oe.y,s.x*Oe.z,s.y*Oe.w),re.viewport(o),ee.updateMatrices(W,Ee),n=ee.getFrustum(),C(R,z,ee.camera,W,this.type)}ee.isPointLightShadow!==!0&&this.type===Wi&&E(ee,z),ee.needsUpdate=!1}g=this.type,y.needsUpdate=!1,i.setRenderTarget(A,P,X)};function E(U,R){let z=e.update(x);m.defines.VSM_SAMPLES!==U.blurSamples&&(m.defines.VSM_SAMPLES=U.blurSamples,v.defines.VSM_SAMPLES=U.blurSamples,m.needsUpdate=!0,v.needsUpdate=!0),U.mapPass===null&&(U.mapPass=new Ki(r.x,r.y)),m.uniforms.shadow_pass.value=U.map.texture,m.uniforms.resolution.value=U.mapSize,m.uniforms.radius.value=U.radius,i.setRenderTarget(U.mapPass),i.clear(),i.renderBufferDirect(R,null,z,m,x,null),v.uniforms.shadow_pass.value=U.mapPass.texture,v.uniforms.resolution.value=U.mapSize,v.uniforms.radius.value=U.radius,i.setRenderTarget(U.map),i.clear(),i.renderBufferDirect(R,null,z,v,x,null)}function S(U,R,z,A){let P=null,X=z.isPointLight===!0?U.customDistanceMaterial:U.customDepthMaterial;if(X!==void 0)P=X;else if(P=z.isPointLight===!0?c:a,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){let re=P.uuid,we=R.uuid,G=u[re];G===void 0&&(G={},u[re]=G);let $=G[we];$===void 0&&($=P.clone(),G[we]=$,R.addEventListener("dispose",B)),P=$}if(P.visible=R.visible,P.wireframe=R.wireframe,A===Wi?P.side=R.shadowSide!==null?R.shadowSide:R.side:P.side=R.shadowSide!==null?R.shadowSide:d[R.side],P.alphaMap=R.alphaMap,P.alphaTest=R.alphaTest,P.map=R.map,P.clipShadows=R.clipShadows,P.clippingPlanes=R.clippingPlanes,P.clipIntersection=R.clipIntersection,P.displacementMap=R.displacementMap,P.displacementScale=R.displacementScale,P.displacementBias=R.displacementBias,P.wireframeLinewidth=R.wireframeLinewidth,P.linewidth=R.linewidth,z.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let re=i.properties.get(P);re.light=z}return P}function C(U,R,z,A,P){if(U.visible===!1)return;if(U.layers.test(R.layers)&&(U.isMesh||U.isLine||U.isPoints)&&(U.castShadow||U.receiveShadow&&P===Wi)&&(!U.frustumCulled||n.intersectsObject(U))){U.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,U.matrixWorld);let we=e.update(U),G=U.material;if(Array.isArray(G)){let $=we.groups;for(let Z=0,W=$.length;Z<W;Z++){let ee=$[Z],le=G[ee.materialIndex];if(le&&le.visible){let be=S(U,le,A,P);U.onBeforeShadow(i,U,R,z,we,be,ee),i.renderBufferDirect(z,null,we,be,U,ee),U.onAfterShadow(i,U,R,z,we,be,ee)}}}else if(G.visible){let $=S(U,G,A,P);U.onBeforeShadow(i,U,R,z,we,$,null),i.renderBufferDirect(z,null,we,$,U,null),U.onAfterShadow(i,U,R,z,we,$,null)}}let re=U.children;for(let we=0,G=re.length;we<G;we++)C(re[we],R,z,A,P)}function B(U){U.target.removeEventListener("dispose",B);for(let z in u){let A=u[z],P=U.target.uuid;P in A&&(A[P].dispose(),delete A[P])}}}function ES(i,e,t){let n=t.isWebGL2;function r(){let H=!1,Ue=new nn,Ne=null,gt=new nn(0,0,0,0);return{setMask:function(Qe){Ne!==Qe&&!H&&(i.colorMask(Qe,Qe,Qe,Qe),Ne=Qe)},setLocked:function(Qe){H=Qe},setClear:function(Qe,Wt,Gt,Xt,Ve){Ve===!0&&(Qe*=Xt,Wt*=Xt,Gt*=Xt),Ue.set(Qe,Wt,Gt,Xt),gt.equals(Ue)===!1&&(i.clearColor(Qe,Wt,Gt,Xt),gt.copy(Ue))},reset:function(){H=!1,Ne=null,gt.set(-1,0,0,0)}}}function s(){let H=!1,Ue=null,Ne=null,gt=null;return{setTest:function(Qe){Qe?Ze(i.DEPTH_TEST):vt(i.DEPTH_TEST)},setMask:function(Qe){Ue!==Qe&&!H&&(i.depthMask(Qe),Ue=Qe)},setFunc:function(Qe){if(Ne!==Qe){switch(Qe){case Wv:i.depthFunc(i.NEVER);break;case Xv:i.depthFunc(i.ALWAYS);break;case qv:i.depthFunc(i.LESS);break;case $a:i.depthFunc(i.LEQUAL);break;case Kv:i.depthFunc(i.EQUAL);break;case Yv:i.depthFunc(i.GEQUAL);break;case jv:i.depthFunc(i.GREATER);break;case Zv:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ne=Qe}},setLocked:function(Qe){H=Qe},setClear:function(Qe){gt!==Qe&&(i.clearDepth(Qe),gt=Qe)},reset:function(){H=!1,Ue=null,Ne=null,gt=null}}}function o(){let H=!1,Ue=null,Ne=null,gt=null,Qe=null,Wt=null,Gt=null,Xt=null,Ve=null;return{setTest:function(Lt){H||(Lt?Ze(i.STENCIL_TEST):vt(i.STENCIL_TEST))},setMask:function(Lt){Ue!==Lt&&!H&&(i.stencilMask(Lt),Ue=Lt)},setFunc:function(Lt,$t,Tn){(Ne!==Lt||gt!==$t||Qe!==Tn)&&(i.stencilFunc(Lt,$t,Tn),Ne=Lt,gt=$t,Qe=Tn)},setOp:function(Lt,$t,Tn){(Wt!==Lt||Gt!==$t||Xt!==Tn)&&(i.stencilOp(Lt,$t,Tn),Wt=Lt,Gt=$t,Xt=Tn)},setLocked:function(Lt){H=Lt},setClear:function(Lt){Ve!==Lt&&(i.clearStencil(Lt),Ve=Lt)},reset:function(){H=!1,Ue=null,Ne=null,gt=null,Qe=null,Wt=null,Gt=null,Xt=null,Ve=null}}}let a=new r,c=new s,u=new o,f=new WeakMap,d=new WeakMap,m={},v={},b=new WeakMap,x=[],y=null,g=!1,E=null,S=null,C=null,B=null,U=null,R=null,z=null,A=new ut(0,0,0),P=0,X=!1,re=null,we=null,G=null,$=null,Z=null,W=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),ee=!1,le=0,be=i.getParameter(i.VERSION);be.indexOf("WebGL")!==-1?(le=parseFloat(/^WebGL (\d)/.exec(be)[1]),ee=le>=1):be.indexOf("OpenGL ES")!==-1&&(le=parseFloat(/^OpenGL ES (\d)/.exec(be)[1]),ee=le>=2);let Ee=null,Oe={},he=i.getParameter(i.SCISSOR_BOX),ye=i.getParameter(i.VIEWPORT),De=new nn().fromArray(he),et=new nn().fromArray(ye);function je(H,Ue,Ne,gt){let Qe=new Uint8Array(4),Wt=i.createTexture();i.bindTexture(H,Wt),i.texParameteri(H,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(H,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Gt=0;Gt<Ne;Gt++)n&&(H===i.TEXTURE_3D||H===i.TEXTURE_2D_ARRAY)?i.texImage3D(Ue,0,i.RGBA,1,1,gt,0,i.RGBA,i.UNSIGNED_BYTE,Qe):i.texImage2D(Ue+Gt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Qe);return Wt}let Be={};Be[i.TEXTURE_2D]=je(i.TEXTURE_2D,i.TEXTURE_2D,1),Be[i.TEXTURE_CUBE_MAP]=je(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(Be[i.TEXTURE_2D_ARRAY]=je(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Be[i.TEXTURE_3D]=je(i.TEXTURE_3D,i.TEXTURE_3D,1,1)),a.setClear(0,0,0,1),c.setClear(1),u.setClear(0),Ze(i.DEPTH_TEST),c.setFunc($a),it(!1),F(Vf),Ze(i.CULL_FACE),nt(dr);function Ze(H){m[H]!==!0&&(i.enable(H),m[H]=!0)}function vt(H){m[H]!==!1&&(i.disable(H),m[H]=!1)}function It(H,Ue){return v[H]!==Ue?(i.bindFramebuffer(H,Ue),v[H]=Ue,n&&(H===i.DRAW_FRAMEBUFFER&&(v[i.FRAMEBUFFER]=Ue),H===i.FRAMEBUFFER&&(v[i.DRAW_FRAMEBUFFER]=Ue)),!0):!1}function ne(H,Ue){let Ne=x,gt=!1;if(H)if(Ne=b.get(Ue),Ne===void 0&&(Ne=[],b.set(Ue,Ne)),H.isWebGLMultipleRenderTargets){let Qe=H.texture;if(Ne.length!==Qe.length||Ne[0]!==i.COLOR_ATTACHMENT0){for(let Wt=0,Gt=Qe.length;Wt<Gt;Wt++)Ne[Wt]=i.COLOR_ATTACHMENT0+Wt;Ne.length=Qe.length,gt=!0}}else Ne[0]!==i.COLOR_ATTACHMENT0&&(Ne[0]=i.COLOR_ATTACHMENT0,gt=!0);else Ne[0]!==i.BACK&&(Ne[0]=i.BACK,gt=!0);gt&&(t.isWebGL2?i.drawBuffers(Ne):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(Ne))}function rn(H){return y!==H?(i.useProgram(H),y=H,!0):!1}let tt={[zr]:i.FUNC_ADD,[Cv]:i.FUNC_SUBTRACT,[Pv]:i.FUNC_REVERSE_SUBTRACT};if(n)tt[qf]=i.MIN,tt[Kf]=i.MAX;else{let H=e.get("EXT_blend_minmax");H!==null&&(tt[qf]=H.MIN_EXT,tt[Kf]=H.MAX_EXT)}let _t={[Iv]:i.ZERO,[Lv]:i.ONE,[Dv]:i.SRC_COLOR,[_u]:i.SRC_ALPHA,[kv]:i.SRC_ALPHA_SATURATE,[Fv]:i.DST_COLOR,[Ov]:i.DST_ALPHA,[Nv]:i.ONE_MINUS_SRC_COLOR,[xu]:i.ONE_MINUS_SRC_ALPHA,[Bv]:i.ONE_MINUS_DST_COLOR,[Uv]:i.ONE_MINUS_DST_ALPHA,[zv]:i.CONSTANT_COLOR,[Hv]:i.ONE_MINUS_CONSTANT_COLOR,[Vv]:i.CONSTANT_ALPHA,[Gv]:i.ONE_MINUS_CONSTANT_ALPHA};function nt(H,Ue,Ne,gt,Qe,Wt,Gt,Xt,Ve,Lt){if(H===dr){g===!0&&(vt(i.BLEND),g=!1);return}if(g===!1&&(Ze(i.BLEND),g=!0),H!==Rv){if(H!==E||Lt!==X){if((S!==zr||U!==zr)&&(i.blendEquation(i.FUNC_ADD),S=zr,U=zr),Lt)switch(H){case Is:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Gf:i.blendFunc(i.ONE,i.ONE);break;case Wf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Xf:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}else switch(H){case Is:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Gf:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Wf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Xf:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}C=null,B=null,R=null,z=null,A.set(0,0,0),P=0,E=H,X=Lt}return}Qe=Qe||Ue,Wt=Wt||Ne,Gt=Gt||gt,(Ue!==S||Qe!==U)&&(i.blendEquationSeparate(tt[Ue],tt[Qe]),S=Ue,U=Qe),(Ne!==C||gt!==B||Wt!==R||Gt!==z)&&(i.blendFuncSeparate(_t[Ne],_t[gt],_t[Wt],_t[Gt]),C=Ne,B=gt,R=Wt,z=Gt),(Xt.equals(A)===!1||Ve!==P)&&(i.blendColor(Xt.r,Xt.g,Xt.b,Ve),A.copy(Xt),P=Ve),E=H,X=!1}function Ie(H,Ue){H.side===Xn?vt(i.CULL_FACE):Ze(i.CULL_FACE);let Ne=H.side===qn;Ue&&(Ne=!Ne),it(Ne),H.blending===Is&&H.transparent===!1?nt(dr):nt(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),c.setFunc(H.depthFunc),c.setTest(H.depthTest),c.setMask(H.depthWrite),a.setMask(H.colorWrite);let gt=H.stencilWrite;u.setTest(gt),gt&&(u.setMask(H.stencilWriteMask),u.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),u.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),j(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?Ze(i.SAMPLE_ALPHA_TO_COVERAGE):vt(i.SAMPLE_ALPHA_TO_COVERAGE)}function it(H){re!==H&&(H?i.frontFace(i.CW):i.frontFace(i.CCW),re=H)}function F(H){H!==Av?(Ze(i.CULL_FACE),H!==we&&(H===Vf?i.cullFace(i.BACK):H===Tv?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):vt(i.CULL_FACE),we=H}function I(H){H!==G&&(ee&&i.lineWidth(H),G=H)}function j(H,Ue,Ne){H?(Ze(i.POLYGON_OFFSET_FILL),($!==Ue||Z!==Ne)&&(i.polygonOffset(Ue,Ne),$=Ue,Z=Ne)):vt(i.POLYGON_OFFSET_FILL)}function de(H){H?Ze(i.SCISSOR_TEST):vt(i.SCISSOR_TEST)}function Re(H){H===void 0&&(H=i.TEXTURE0+W-1),Ee!==H&&(i.activeTexture(H),Ee=H)}function Te(H,Ue,Ne){Ne===void 0&&(Ee===null?Ne=i.TEXTURE0+W-1:Ne=Ee);let gt=Oe[Ne];gt===void 0&&(gt={type:void 0,texture:void 0},Oe[Ne]=gt),(gt.type!==H||gt.texture!==Ue)&&(Ee!==Ne&&(i.activeTexture(Ne),Ee=Ne),i.bindTexture(H,Ue||Be[H]),gt.type=H,gt.texture=Ue)}function rt(){let H=Oe[Ee];H!==void 0&&H.type!==void 0&&(i.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function We(){try{i.compressedTexImage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Je(){try{i.compressedTexImage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function pt(){try{i.texSubImage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function wt(){try{i.texSubImage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Me(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Vt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Pt(){try{i.texStorage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Mt(){try{i.texStorage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ct(){try{i.texImage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Ye(){try{i.texImage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function yt(H){De.equals(H)===!1&&(i.scissor(H.x,H.y,H.z,H.w),De.copy(H))}function Bt(H){et.equals(H)===!1&&(i.viewport(H.x,H.y,H.z,H.w),et.copy(H))}function Jt(H,Ue){let Ne=d.get(Ue);Ne===void 0&&(Ne=new WeakMap,d.set(Ue,Ne));let gt=Ne.get(H);gt===void 0&&(gt=i.getUniformBlockIndex(Ue,H.name),Ne.set(H,gt))}function Et(H,Ue){let gt=d.get(Ue).get(H);f.get(Ue)!==gt&&(i.uniformBlockBinding(Ue,gt,H.__bindingPointIndex),f.set(Ue,gt))}function Le(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),n===!0&&(i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null)),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),m={},Ee=null,Oe={},v={},b=new WeakMap,x=[],y=null,g=!1,E=null,S=null,C=null,B=null,U=null,R=null,z=null,A=new ut(0,0,0),P=0,X=!1,re=null,we=null,G=null,$=null,Z=null,De.set(0,0,i.canvas.width,i.canvas.height),et.set(0,0,i.canvas.width,i.canvas.height),a.reset(),c.reset(),u.reset()}return{buffers:{color:a,depth:c,stencil:u},enable:Ze,disable:vt,bindFramebuffer:It,drawBuffers:ne,useProgram:rn,setBlending:nt,setMaterial:Ie,setFlipSided:it,setCullFace:F,setLineWidth:I,setPolygonOffset:j,setScissorTest:de,activeTexture:Re,bindTexture:Te,unbindTexture:rt,compressedTexImage2D:We,compressedTexImage3D:Je,texImage2D:ct,texImage3D:Ye,updateUBOMapping:Jt,uniformBlockBinding:Et,texStorage2D:Pt,texStorage3D:Mt,texSubImage2D:pt,texSubImage3D:wt,compressedTexSubImage2D:Me,compressedTexSubImage3D:Vt,scissor:yt,viewport:Bt,reset:Le}}function AS(i,e,t,n,r,s,o){let a=r.isWebGL2,c=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,u=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),f=new WeakMap,d,m=new WeakMap,v=!1;try{v=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function b(F,I){return v?new OffscreenCanvas(F,I):Bo("canvas")}function x(F,I,j,de){let Re=1;if((F.width>de||F.height>de)&&(Re=de/Math.max(F.width,F.height)),Re<1||I===!0)if(typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&F instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&F instanceof ImageBitmap){let Te=I?rc:Math.floor,rt=Te(Re*F.width),We=Te(Re*F.height);d===void 0&&(d=b(rt,We));let Je=j?b(rt,We):d;return Je.width=rt,Je.height=We,Je.getContext("2d").drawImage(F,0,0,rt,We),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+F.width+"x"+F.height+") to ("+rt+"x"+We+")."),Je}else return"data"in F&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+F.width+"x"+F.height+")."),F;return F}function y(F){return Eu(F.width)&&Eu(F.height)}function g(F){return a?!1:F.wrapS!==ti||F.wrapT!==ti||F.minFilter!==_n&&F.minFilter!==zn}function E(F,I){return F.generateMipmaps&&I&&F.minFilter!==_n&&F.minFilter!==zn}function S(F){i.generateMipmap(F)}function C(F,I,j,de,Re=!1){if(a===!1)return I;if(F!==null){if(i[F]!==void 0)return i[F];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+F+"'")}let Te=I;if(I===i.RED&&(j===i.FLOAT&&(Te=i.R32F),j===i.HALF_FLOAT&&(Te=i.R16F),j===i.UNSIGNED_BYTE&&(Te=i.R8)),I===i.RED_INTEGER&&(j===i.UNSIGNED_BYTE&&(Te=i.R8UI),j===i.UNSIGNED_SHORT&&(Te=i.R16UI),j===i.UNSIGNED_INT&&(Te=i.R32UI),j===i.BYTE&&(Te=i.R8I),j===i.SHORT&&(Te=i.R16I),j===i.INT&&(Te=i.R32I)),I===i.RG&&(j===i.FLOAT&&(Te=i.RG32F),j===i.HALF_FLOAT&&(Te=i.RG16F),j===i.UNSIGNED_BYTE&&(Te=i.RG8)),I===i.RGBA){let rt=Re?ec:Kt.getTransfer(de);j===i.FLOAT&&(Te=i.RGBA32F),j===i.HALF_FLOAT&&(Te=i.RGBA16F),j===i.UNSIGNED_BYTE&&(Te=rt===hn?i.SRGB8_ALPHA8:i.RGBA8),j===i.UNSIGNED_SHORT_4_4_4_4&&(Te=i.RGBA4),j===i.UNSIGNED_SHORT_5_5_5_1&&(Te=i.RGB5_A1)}return(Te===i.R16F||Te===i.R32F||Te===i.RG16F||Te===i.RG32F||Te===i.RGBA16F||Te===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Te}function B(F,I,j){return E(F,j)===!0||F.isFramebufferTexture&&F.minFilter!==_n&&F.minFilter!==zn?Math.log2(Math.max(I.width,I.height))+1:F.mipmaps!==void 0&&F.mipmaps.length>0?F.mipmaps.length:F.isCompressedTexture&&Array.isArray(F.image)?I.mipmaps.length:1}function U(F){return F===_n||F===Qa||F===Io?i.NEAREST:i.LINEAR}function R(F){let I=F.target;I.removeEventListener("dispose",R),A(I),I.isVideoTexture&&f.delete(I)}function z(F){let I=F.target;I.removeEventListener("dispose",z),X(I)}function A(F){let I=n.get(F);if(I.__webglInit===void 0)return;let j=F.source,de=m.get(j);if(de){let Re=de[I.__cacheKey];Re.usedTimes--,Re.usedTimes===0&&P(F),Object.keys(de).length===0&&m.delete(j)}n.remove(F)}function P(F){let I=n.get(F);i.deleteTexture(I.__webglTexture);let j=F.source,de=m.get(j);delete de[I.__cacheKey],o.memory.textures--}function X(F){let I=F.texture,j=n.get(F),de=n.get(I);if(de.__webglTexture!==void 0&&(i.deleteTexture(de.__webglTexture),o.memory.textures--),F.depthTexture&&F.depthTexture.dispose(),F.isWebGLCubeRenderTarget)for(let Re=0;Re<6;Re++){if(Array.isArray(j.__webglFramebuffer[Re]))for(let Te=0;Te<j.__webglFramebuffer[Re].length;Te++)i.deleteFramebuffer(j.__webglFramebuffer[Re][Te]);else i.deleteFramebuffer(j.__webglFramebuffer[Re]);j.__webglDepthbuffer&&i.deleteRenderbuffer(j.__webglDepthbuffer[Re])}else{if(Array.isArray(j.__webglFramebuffer))for(let Re=0;Re<j.__webglFramebuffer.length;Re++)i.deleteFramebuffer(j.__webglFramebuffer[Re]);else i.deleteFramebuffer(j.__webglFramebuffer);if(j.__webglDepthbuffer&&i.deleteRenderbuffer(j.__webglDepthbuffer),j.__webglMultisampledFramebuffer&&i.deleteFramebuffer(j.__webglMultisampledFramebuffer),j.__webglColorRenderbuffer)for(let Re=0;Re<j.__webglColorRenderbuffer.length;Re++)j.__webglColorRenderbuffer[Re]&&i.deleteRenderbuffer(j.__webglColorRenderbuffer[Re]);j.__webglDepthRenderbuffer&&i.deleteRenderbuffer(j.__webglDepthRenderbuffer)}if(F.isWebGLMultipleRenderTargets)for(let Re=0,Te=I.length;Re<Te;Re++){let rt=n.get(I[Re]);rt.__webglTexture&&(i.deleteTexture(rt.__webglTexture),o.memory.textures--),n.remove(I[Re])}n.remove(I),n.remove(F)}let re=0;function we(){re=0}function G(){let F=re;return F>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+F+" texture units while this GPU supports only "+r.maxTextures),re+=1,F}function $(F){let I=[];return I.push(F.wrapS),I.push(F.wrapT),I.push(F.wrapR||0),I.push(F.magFilter),I.push(F.minFilter),I.push(F.anisotropy),I.push(F.internalFormat),I.push(F.format),I.push(F.type),I.push(F.generateMipmaps),I.push(F.premultiplyAlpha),I.push(F.flipY),I.push(F.unpackAlignment),I.push(F.colorSpace),I.join()}function Z(F,I){let j=n.get(F);if(F.isVideoTexture&&Ie(F),F.isRenderTargetTexture===!1&&F.version>0&&j.__version!==F.version){let de=F.image;if(de===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(de.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{De(j,F,I);return}}t.bindTexture(i.TEXTURE_2D,j.__webglTexture,i.TEXTURE0+I)}function W(F,I){let j=n.get(F);if(F.version>0&&j.__version!==F.version){De(j,F,I);return}t.bindTexture(i.TEXTURE_2D_ARRAY,j.__webglTexture,i.TEXTURE0+I)}function ee(F,I){let j=n.get(F);if(F.version>0&&j.__version!==F.version){De(j,F,I);return}t.bindTexture(i.TEXTURE_3D,j.__webglTexture,i.TEXTURE0+I)}function le(F,I){let j=n.get(F);if(F.version>0&&j.__version!==F.version){et(j,F,I);return}t.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture,i.TEXTURE0+I)}let be={[qr]:i.REPEAT,[ti]:i.CLAMP_TO_EDGE,[Uo]:i.MIRRORED_REPEAT},Ee={[_n]:i.NEAREST,[Qa]:i.NEAREST_MIPMAP_NEAREST,[Io]:i.NEAREST_MIPMAP_LINEAR,[zn]:i.LINEAR,[nh]:i.LINEAR_MIPMAP_NEAREST,[gr]:i.LINEAR_MIPMAP_LINEAR},Oe={[yy]:i.NEVER,[wy]:i.ALWAYS,[_y]:i.LESS,[Wp]:i.LEQUAL,[xy]:i.EQUAL,[Sy]:i.GEQUAL,[by]:i.GREATER,[My]:i.NOTEQUAL};function he(F,I,j){if(j?(i.texParameteri(F,i.TEXTURE_WRAP_S,be[I.wrapS]),i.texParameteri(F,i.TEXTURE_WRAP_T,be[I.wrapT]),(F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY)&&i.texParameteri(F,i.TEXTURE_WRAP_R,be[I.wrapR]),i.texParameteri(F,i.TEXTURE_MAG_FILTER,Ee[I.magFilter]),i.texParameteri(F,i.TEXTURE_MIN_FILTER,Ee[I.minFilter])):(i.texParameteri(F,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(F,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),(F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY)&&i.texParameteri(F,i.TEXTURE_WRAP_R,i.CLAMP_TO_EDGE),(I.wrapS!==ti||I.wrapT!==ti)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),i.texParameteri(F,i.TEXTURE_MAG_FILTER,U(I.magFilter)),i.texParameteri(F,i.TEXTURE_MIN_FILTER,U(I.minFilter)),I.minFilter!==_n&&I.minFilter!==zn&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),I.compareFunction&&(i.texParameteri(F,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(F,i.TEXTURE_COMPARE_FUNC,Oe[I.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){let de=e.get("EXT_texture_filter_anisotropic");if(I.magFilter===_n||I.minFilter!==Io&&I.minFilter!==gr||I.type===Xi&&e.has("OES_texture_float_linear")===!1||a===!1&&I.type===Fo&&e.has("OES_texture_half_float_linear")===!1)return;(I.anisotropy>1||n.get(I).__currentAnisotropy)&&(i.texParameterf(F,de.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(I.anisotropy,r.getMaxAnisotropy())),n.get(I).__currentAnisotropy=I.anisotropy)}}function ye(F,I){let j=!1;F.__webglInit===void 0&&(F.__webglInit=!0,I.addEventListener("dispose",R));let de=I.source,Re=m.get(de);Re===void 0&&(Re={},m.set(de,Re));let Te=$(I);if(Te!==F.__cacheKey){Re[Te]===void 0&&(Re[Te]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,j=!0),Re[Te].usedTimes++;let rt=Re[F.__cacheKey];rt!==void 0&&(Re[F.__cacheKey].usedTimes--,rt.usedTimes===0&&P(I)),F.__cacheKey=Te,F.__webglTexture=Re[Te].texture}return j}function De(F,I,j){let de=i.TEXTURE_2D;(I.isDataArrayTexture||I.isCompressedArrayTexture)&&(de=i.TEXTURE_2D_ARRAY),I.isData3DTexture&&(de=i.TEXTURE_3D);let Re=ye(F,I),Te=I.source;t.bindTexture(de,F.__webglTexture,i.TEXTURE0+j);let rt=n.get(Te);if(Te.version!==rt.__version||Re===!0){t.activeTexture(i.TEXTURE0+j);let We=Kt.getPrimaries(Kt.workingColorSpace),Je=I.colorSpace===ci?null:Kt.getPrimaries(I.colorSpace),pt=I.colorSpace===ci||We===Je?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,I.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,I.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,pt);let wt=g(I)&&y(I.image)===!1,Me=x(I.image,wt,!1,r.maxTextureSize);Me=it(I,Me);let Vt=y(Me)||a,Pt=s.convert(I.format,I.colorSpace),Mt=s.convert(I.type),ct=C(I.internalFormat,Pt,Mt,I.colorSpace,I.isVideoTexture);he(de,I,Vt);let Ye,yt=I.mipmaps,Bt=a&&I.isVideoTexture!==!0&&ct!==zp,Jt=rt.__version===void 0||Re===!0,Et=B(I,Me,Vt);if(I.isDepthTexture)ct=i.DEPTH_COMPONENT,a?I.type===Xi?ct=i.DEPTH_COMPONENT32F:I.type===hr?ct=i.DEPTH_COMPONENT24:I.type===Gr?ct=i.DEPTH24_STENCIL8:ct=i.DEPTH_COMPONENT16:I.type===Xi&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),I.format===Wr&&ct===i.DEPTH_COMPONENT&&I.type!==ih&&I.type!==hr&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),I.type=hr,Mt=s.convert(I.type)),I.format===Us&&ct===i.DEPTH_COMPONENT&&(ct=i.DEPTH_STENCIL,I.type!==Gr&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),I.type=Gr,Mt=s.convert(I.type))),Jt&&(Bt?t.texStorage2D(i.TEXTURE_2D,1,ct,Me.width,Me.height):t.texImage2D(i.TEXTURE_2D,0,ct,Me.width,Me.height,0,Pt,Mt,null));else if(I.isDataTexture)if(yt.length>0&&Vt){Bt&&Jt&&t.texStorage2D(i.TEXTURE_2D,Et,ct,yt[0].width,yt[0].height);for(let Le=0,H=yt.length;Le<H;Le++)Ye=yt[Le],Bt?t.texSubImage2D(i.TEXTURE_2D,Le,0,0,Ye.width,Ye.height,Pt,Mt,Ye.data):t.texImage2D(i.TEXTURE_2D,Le,ct,Ye.width,Ye.height,0,Pt,Mt,Ye.data);I.generateMipmaps=!1}else Bt?(Jt&&t.texStorage2D(i.TEXTURE_2D,Et,ct,Me.width,Me.height),t.texSubImage2D(i.TEXTURE_2D,0,0,0,Me.width,Me.height,Pt,Mt,Me.data)):t.texImage2D(i.TEXTURE_2D,0,ct,Me.width,Me.height,0,Pt,Mt,Me.data);else if(I.isCompressedTexture)if(I.isCompressedArrayTexture){Bt&&Jt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Et,ct,yt[0].width,yt[0].height,Me.depth);for(let Le=0,H=yt.length;Le<H;Le++)Ye=yt[Le],I.format!==ai?Pt!==null?Bt?t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Le,0,0,0,Ye.width,Ye.height,Me.depth,Pt,Ye.data,0,0):t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Le,ct,Ye.width,Ye.height,Me.depth,0,Ye.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Bt?t.texSubImage3D(i.TEXTURE_2D_ARRAY,Le,0,0,0,Ye.width,Ye.height,Me.depth,Pt,Mt,Ye.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Le,ct,Ye.width,Ye.height,Me.depth,0,Pt,Mt,Ye.data)}else{Bt&&Jt&&t.texStorage2D(i.TEXTURE_2D,Et,ct,yt[0].width,yt[0].height);for(let Le=0,H=yt.length;Le<H;Le++)Ye=yt[Le],I.format!==ai?Pt!==null?Bt?t.compressedTexSubImage2D(i.TEXTURE_2D,Le,0,0,Ye.width,Ye.height,Pt,Ye.data):t.compressedTexImage2D(i.TEXTURE_2D,Le,ct,Ye.width,Ye.height,0,Ye.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Bt?t.texSubImage2D(i.TEXTURE_2D,Le,0,0,Ye.width,Ye.height,Pt,Mt,Ye.data):t.texImage2D(i.TEXTURE_2D,Le,ct,Ye.width,Ye.height,0,Pt,Mt,Ye.data)}else if(I.isDataArrayTexture)Bt?(Jt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Et,ct,Me.width,Me.height,Me.depth),t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Me.width,Me.height,Me.depth,Pt,Mt,Me.data)):t.texImage3D(i.TEXTURE_2D_ARRAY,0,ct,Me.width,Me.height,Me.depth,0,Pt,Mt,Me.data);else if(I.isData3DTexture)Bt?(Jt&&t.texStorage3D(i.TEXTURE_3D,Et,ct,Me.width,Me.height,Me.depth),t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Me.width,Me.height,Me.depth,Pt,Mt,Me.data)):t.texImage3D(i.TEXTURE_3D,0,ct,Me.width,Me.height,Me.depth,0,Pt,Mt,Me.data);else if(I.isFramebufferTexture){if(Jt)if(Bt)t.texStorage2D(i.TEXTURE_2D,Et,ct,Me.width,Me.height);else{let Le=Me.width,H=Me.height;for(let Ue=0;Ue<Et;Ue++)t.texImage2D(i.TEXTURE_2D,Ue,ct,Le,H,0,Pt,Mt,null),Le>>=1,H>>=1}}else if(yt.length>0&&Vt){Bt&&Jt&&t.texStorage2D(i.TEXTURE_2D,Et,ct,yt[0].width,yt[0].height);for(let Le=0,H=yt.length;Le<H;Le++)Ye=yt[Le],Bt?t.texSubImage2D(i.TEXTURE_2D,Le,0,0,Pt,Mt,Ye):t.texImage2D(i.TEXTURE_2D,Le,ct,Pt,Mt,Ye);I.generateMipmaps=!1}else Bt?(Jt&&t.texStorage2D(i.TEXTURE_2D,Et,ct,Me.width,Me.height),t.texSubImage2D(i.TEXTURE_2D,0,0,0,Pt,Mt,Me)):t.texImage2D(i.TEXTURE_2D,0,ct,Pt,Mt,Me);E(I,Vt)&&S(de),rt.__version=Te.version,I.onUpdate&&I.onUpdate(I)}F.__version=I.version}function et(F,I,j){if(I.image.length!==6)return;let de=ye(F,I),Re=I.source;t.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+j);let Te=n.get(Re);if(Re.version!==Te.__version||de===!0){t.activeTexture(i.TEXTURE0+j);let rt=Kt.getPrimaries(Kt.workingColorSpace),We=I.colorSpace===ci?null:Kt.getPrimaries(I.colorSpace),Je=I.colorSpace===ci||rt===We?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,I.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,I.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Je);let pt=I.isCompressedTexture||I.image[0].isCompressedTexture,wt=I.image[0]&&I.image[0].isDataTexture,Me=[];for(let Le=0;Le<6;Le++)!pt&&!wt?Me[Le]=x(I.image[Le],!1,!0,r.maxCubemapSize):Me[Le]=wt?I.image[Le].image:I.image[Le],Me[Le]=it(I,Me[Le]);let Vt=Me[0],Pt=y(Vt)||a,Mt=s.convert(I.format,I.colorSpace),ct=s.convert(I.type),Ye=C(I.internalFormat,Mt,ct,I.colorSpace),yt=a&&I.isVideoTexture!==!0,Bt=Te.__version===void 0||de===!0,Jt=B(I,Vt,Pt);he(i.TEXTURE_CUBE_MAP,I,Pt);let Et;if(pt){yt&&Bt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Jt,Ye,Vt.width,Vt.height);for(let Le=0;Le<6;Le++){Et=Me[Le].mipmaps;for(let H=0;H<Et.length;H++){let Ue=Et[H];I.format!==ai?Mt!==null?yt?t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,H,0,0,Ue.width,Ue.height,Mt,Ue.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,H,Ye,Ue.width,Ue.height,0,Ue.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):yt?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,H,0,0,Ue.width,Ue.height,Mt,ct,Ue.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,H,Ye,Ue.width,Ue.height,0,Mt,ct,Ue.data)}}}else{Et=I.mipmaps,yt&&Bt&&(Et.length>0&&Jt++,t.texStorage2D(i.TEXTURE_CUBE_MAP,Jt,Ye,Me[0].width,Me[0].height));for(let Le=0;Le<6;Le++)if(wt){yt?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,0,0,Me[Le].width,Me[Le].height,Mt,ct,Me[Le].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,Ye,Me[Le].width,Me[Le].height,0,Mt,ct,Me[Le].data);for(let H=0;H<Et.length;H++){let Ne=Et[H].image[Le].image;yt?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,H+1,0,0,Ne.width,Ne.height,Mt,ct,Ne.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,H+1,Ye,Ne.width,Ne.height,0,Mt,ct,Ne.data)}}else{yt?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,0,0,Mt,ct,Me[Le]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,Ye,Mt,ct,Me[Le]);for(let H=0;H<Et.length;H++){let Ue=Et[H];yt?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,H+1,0,0,Mt,ct,Ue.image[Le]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,H+1,Ye,Mt,ct,Ue.image[Le])}}}E(I,Pt)&&S(i.TEXTURE_CUBE_MAP),Te.__version=Re.version,I.onUpdate&&I.onUpdate(I)}F.__version=I.version}function je(F,I,j,de,Re,Te){let rt=s.convert(j.format,j.colorSpace),We=s.convert(j.type),Je=C(j.internalFormat,rt,We,j.colorSpace);if(!n.get(I).__hasExternalTextures){let wt=Math.max(1,I.width>>Te),Me=Math.max(1,I.height>>Te);Re===i.TEXTURE_3D||Re===i.TEXTURE_2D_ARRAY?t.texImage3D(Re,Te,Je,wt,Me,I.depth,0,rt,We,null):t.texImage2D(Re,Te,Je,wt,Me,0,rt,We,null)}t.bindFramebuffer(i.FRAMEBUFFER,F),nt(I)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,de,Re,n.get(j).__webglTexture,0,_t(I)):(Re===i.TEXTURE_2D||Re>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Re<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,de,Re,n.get(j).__webglTexture,Te),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Be(F,I,j){if(i.bindRenderbuffer(i.RENDERBUFFER,F),I.depthBuffer&&!I.stencilBuffer){let de=a===!0?i.DEPTH_COMPONENT24:i.DEPTH_COMPONENT16;if(j||nt(I)){let Re=I.depthTexture;Re&&Re.isDepthTexture&&(Re.type===Xi?de=i.DEPTH_COMPONENT32F:Re.type===hr&&(de=i.DEPTH_COMPONENT24));let Te=_t(I);nt(I)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Te,de,I.width,I.height):i.renderbufferStorageMultisample(i.RENDERBUFFER,Te,de,I.width,I.height)}else i.renderbufferStorage(i.RENDERBUFFER,de,I.width,I.height);i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.RENDERBUFFER,F)}else if(I.depthBuffer&&I.stencilBuffer){let de=_t(I);j&&nt(I)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,de,i.DEPTH24_STENCIL8,I.width,I.height):nt(I)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,de,i.DEPTH24_STENCIL8,I.width,I.height):i.renderbufferStorage(i.RENDERBUFFER,i.DEPTH_STENCIL,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.RENDERBUFFER,F)}else{let de=I.isWebGLMultipleRenderTargets===!0?I.texture:[I.texture];for(let Re=0;Re<de.length;Re++){let Te=de[Re],rt=s.convert(Te.format,Te.colorSpace),We=s.convert(Te.type),Je=C(Te.internalFormat,rt,We,Te.colorSpace),pt=_t(I);j&&nt(I)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,pt,Je,I.width,I.height):nt(I)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,pt,Je,I.width,I.height):i.renderbufferStorage(i.RENDERBUFFER,Je,I.width,I.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ze(F,I){if(I&&I.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,F),!(I.depthTexture&&I.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(I.depthTexture).__webglTexture||I.depthTexture.image.width!==I.width||I.depthTexture.image.height!==I.height)&&(I.depthTexture.image.width=I.width,I.depthTexture.image.height=I.height,I.depthTexture.needsUpdate=!0),Z(I.depthTexture,0);let de=n.get(I.depthTexture).__webglTexture,Re=_t(I);if(I.depthTexture.format===Wr)nt(I)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,de,0,Re):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,de,0);else if(I.depthTexture.format===Us)nt(I)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,de,0,Re):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,de,0);else throw new Error("Unknown depthTexture format")}function vt(F){let I=n.get(F),j=F.isWebGLCubeRenderTarget===!0;if(F.depthTexture&&!I.__autoAllocateDepthBuffer){if(j)throw new Error("target.depthTexture not supported in Cube render targets");Ze(I.__webglFramebuffer,F)}else if(j){I.__webglDepthbuffer=[];for(let de=0;de<6;de++)t.bindFramebuffer(i.FRAMEBUFFER,I.__webglFramebuffer[de]),I.__webglDepthbuffer[de]=i.createRenderbuffer(),Be(I.__webglDepthbuffer[de],F,!1)}else t.bindFramebuffer(i.FRAMEBUFFER,I.__webglFramebuffer),I.__webglDepthbuffer=i.createRenderbuffer(),Be(I.__webglDepthbuffer,F,!1);t.bindFramebuffer(i.FRAMEBUFFER,null)}function It(F,I,j){let de=n.get(F);I!==void 0&&je(de.__webglFramebuffer,F,F.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),j!==void 0&&vt(F)}function ne(F){let I=F.texture,j=n.get(F),de=n.get(I);F.addEventListener("dispose",z),F.isWebGLMultipleRenderTargets!==!0&&(de.__webglTexture===void 0&&(de.__webglTexture=i.createTexture()),de.__version=I.version,o.memory.textures++);let Re=F.isWebGLCubeRenderTarget===!0,Te=F.isWebGLMultipleRenderTargets===!0,rt=y(F)||a;if(Re){j.__webglFramebuffer=[];for(let We=0;We<6;We++)if(a&&I.mipmaps&&I.mipmaps.length>0){j.__webglFramebuffer[We]=[];for(let Je=0;Je<I.mipmaps.length;Je++)j.__webglFramebuffer[We][Je]=i.createFramebuffer()}else j.__webglFramebuffer[We]=i.createFramebuffer()}else{if(a&&I.mipmaps&&I.mipmaps.length>0){j.__webglFramebuffer=[];for(let We=0;We<I.mipmaps.length;We++)j.__webglFramebuffer[We]=i.createFramebuffer()}else j.__webglFramebuffer=i.createFramebuffer();if(Te)if(r.drawBuffers){let We=F.texture;for(let Je=0,pt=We.length;Je<pt;Je++){let wt=n.get(We[Je]);wt.__webglTexture===void 0&&(wt.__webglTexture=i.createTexture(),o.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(a&&F.samples>0&&nt(F)===!1){let We=Te?I:[I];j.__webglMultisampledFramebuffer=i.createFramebuffer(),j.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let Je=0;Je<We.length;Je++){let pt=We[Je];j.__webglColorRenderbuffer[Je]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,j.__webglColorRenderbuffer[Je]);let wt=s.convert(pt.format,pt.colorSpace),Me=s.convert(pt.type),Vt=C(pt.internalFormat,wt,Me,pt.colorSpace,F.isXRRenderTarget===!0),Pt=_t(F);i.renderbufferStorageMultisample(i.RENDERBUFFER,Pt,Vt,F.width,F.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Je,i.RENDERBUFFER,j.__webglColorRenderbuffer[Je])}i.bindRenderbuffer(i.RENDERBUFFER,null),F.depthBuffer&&(j.__webglDepthRenderbuffer=i.createRenderbuffer(),Be(j.__webglDepthRenderbuffer,F,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Re){t.bindTexture(i.TEXTURE_CUBE_MAP,de.__webglTexture),he(i.TEXTURE_CUBE_MAP,I,rt);for(let We=0;We<6;We++)if(a&&I.mipmaps&&I.mipmaps.length>0)for(let Je=0;Je<I.mipmaps.length;Je++)je(j.__webglFramebuffer[We][Je],F,I,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+We,Je);else je(j.__webglFramebuffer[We],F,I,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+We,0);E(I,rt)&&S(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Te){let We=F.texture;for(let Je=0,pt=We.length;Je<pt;Je++){let wt=We[Je],Me=n.get(wt);t.bindTexture(i.TEXTURE_2D,Me.__webglTexture),he(i.TEXTURE_2D,wt,rt),je(j.__webglFramebuffer,F,wt,i.COLOR_ATTACHMENT0+Je,i.TEXTURE_2D,0),E(wt,rt)&&S(i.TEXTURE_2D)}t.unbindTexture()}else{let We=i.TEXTURE_2D;if((F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(a?We=F.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(We,de.__webglTexture),he(We,I,rt),a&&I.mipmaps&&I.mipmaps.length>0)for(let Je=0;Je<I.mipmaps.length;Je++)je(j.__webglFramebuffer[Je],F,I,i.COLOR_ATTACHMENT0,We,Je);else je(j.__webglFramebuffer,F,I,i.COLOR_ATTACHMENT0,We,0);E(I,rt)&&S(We),t.unbindTexture()}F.depthBuffer&&vt(F)}function rn(F){let I=y(F)||a,j=F.isWebGLMultipleRenderTargets===!0?F.texture:[F.texture];for(let de=0,Re=j.length;de<Re;de++){let Te=j[de];if(E(Te,I)){let rt=F.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,We=n.get(Te).__webglTexture;t.bindTexture(rt,We),S(rt),t.unbindTexture()}}}function tt(F){if(a&&F.samples>0&&nt(F)===!1){let I=F.isWebGLMultipleRenderTargets?F.texture:[F.texture],j=F.width,de=F.height,Re=i.COLOR_BUFFER_BIT,Te=[],rt=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,We=n.get(F),Je=F.isWebGLMultipleRenderTargets===!0;if(Je)for(let pt=0;pt<I.length;pt++)t.bindFramebuffer(i.FRAMEBUFFER,We.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,We.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,We.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,We.__webglFramebuffer);for(let pt=0;pt<I.length;pt++){Te.push(i.COLOR_ATTACHMENT0+pt),F.depthBuffer&&Te.push(rt);let wt=We.__ignoreDepthValues!==void 0?We.__ignoreDepthValues:!1;if(wt===!1&&(F.depthBuffer&&(Re|=i.DEPTH_BUFFER_BIT),F.stencilBuffer&&(Re|=i.STENCIL_BUFFER_BIT)),Je&&i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,We.__webglColorRenderbuffer[pt]),wt===!0&&(i.invalidateFramebuffer(i.READ_FRAMEBUFFER,[rt]),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[rt])),Je){let Me=n.get(I[pt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Me,0)}i.blitFramebuffer(0,0,j,de,0,0,j,de,Re,i.NEAREST),u&&i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Te)}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Je)for(let pt=0;pt<I.length;pt++){t.bindFramebuffer(i.FRAMEBUFFER,We.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.RENDERBUFFER,We.__webglColorRenderbuffer[pt]);let wt=n.get(I[pt]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,We.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.TEXTURE_2D,wt,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,We.__webglMultisampledFramebuffer)}}function _t(F){return Math.min(r.maxSamples,F.samples)}function nt(F){let I=n.get(F);return a&&F.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&I.__useRenderToTexture!==!1}function Ie(F){let I=o.render.frame;f.get(F)!==I&&(f.set(F,I),F.update())}function it(F,I){let j=F.colorSpace,de=F.format,Re=F.type;return F.isCompressedTexture===!0||F.isVideoTexture===!0||F.format===wu||j!==bn&&j!==ci&&(Kt.getTransfer(j)===hn?a===!1?e.has("EXT_sRGB")===!0&&de===ai?(F.format=wu,F.minFilter=zn,F.generateMipmaps=!1):I=sc.sRGBToLinear(I):(de!==ai||Re!==mr)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",j)),I}this.allocateTextureUnit=G,this.resetTextureUnits=we,this.setTexture2D=Z,this.setTexture2DArray=W,this.setTexture3D=ee,this.setTextureCube=le,this.rebindTextures=It,this.setupRenderTarget=ne,this.updateRenderTargetMipmap=rn,this.updateMultisampleRenderTarget=tt,this.setupDepthRenderbuffer=vt,this.setupFrameBufferTexture=je,this.useMultisampledRTT=nt}function TS(i,e,t){let n=t.isWebGL2;function r(s,o=ci){let a,c=Kt.getTransfer(o);if(s===mr)return i.UNSIGNED_BYTE;if(s===Op)return i.UNSIGNED_SHORT_4_4_4_4;if(s===Up)return i.UNSIGNED_SHORT_5_5_5_1;if(s===oy)return i.BYTE;if(s===ay)return i.SHORT;if(s===ih)return i.UNSIGNED_SHORT;if(s===Np)return i.INT;if(s===hr)return i.UNSIGNED_INT;if(s===Xi)return i.FLOAT;if(s===Fo)return n?i.HALF_FLOAT:(a=e.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(s===cy)return i.ALPHA;if(s===ai)return i.RGBA;if(s===ly)return i.LUMINANCE;if(s===uy)return i.LUMINANCE_ALPHA;if(s===Wr)return i.DEPTH_COMPONENT;if(s===Us)return i.DEPTH_STENCIL;if(s===wu)return a=e.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(s===hy)return i.RED;if(s===Fp)return i.RED_INTEGER;if(s===fy)return i.RG;if(s===Bp)return i.RG_INTEGER;if(s===kp)return i.RGBA_INTEGER;if(s===kl||s===zl||s===Hl||s===Vl)if(c===hn)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(s===kl)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===zl)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===Hl)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===Vl)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(s===kl)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===zl)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===Hl)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===Vl)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===jf||s===Zf||s===Jf||s===$f)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(s===jf)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===Zf)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===Jf)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===$f)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===zp)return a=e.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(s===Qf||s===ed)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(s===Qf)return c===hn?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(s===ed)return c===hn?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(s===td||s===nd||s===id||s===rd||s===sd||s===od||s===ad||s===cd||s===ld||s===ud||s===hd||s===fd||s===dd||s===pd)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(s===td)return c===hn?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===nd)return c===hn?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===id)return c===hn?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===rd)return c===hn?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===sd)return c===hn?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===od)return c===hn?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===ad)return c===hn?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===cd)return c===hn?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===ld)return c===hn?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===ud)return c===hn?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===hd)return c===hn?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===fd)return c===hn?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===dd)return c===hn?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===pd)return c===hn?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===Gl||s===md||s===gd)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(s===Gl)return c===hn?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===md)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===gd)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===dy||s===vd||s===yd||s===_d)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(s===Gl)return a.COMPRESSED_RED_RGTC1_EXT;if(s===vd)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===yd)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===_d)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===Gr?n?i.UNSIGNED_INT_24_8:(a=e.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):i[s]!==void 0?i[s]:null}return{convert:r}}var Bu=class extends Cn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},li=class extends pn{constructor(){super(),this.isGroup=!0,this.type="Group"}},RS={type:"move"},Oo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new li,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new li,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new li,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,o=null,a=this._targetRay,c=this._grip,u=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(u&&e.hand){o=!0;for(let x of e.hand.values()){let y=t.getJointPose(x,n),g=this._getHandJoint(u,x);y!==null&&(g.matrix.fromArray(y.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=y.radius),g.visible=y!==null}let f=u.joints["index-finger-tip"],d=u.joints["thumb-tip"],m=f.position.distanceTo(d.position),v=.02,b=.005;u.inputState.pinching&&m>v+b?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&m<=v-b&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(RS)))}return a!==null&&(a.visible=r!==null),c!==null&&(c.visible=s!==null),u!==null&&(u.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new li;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},ku=class extends vr{constructor(e,t){super();let n=this,r=null,s=1,o=null,a="local-floor",c=1,u=null,f=null,d=null,m=null,v=null,b=null,x=t.getContextAttributes(),y=null,g=null,E=[],S=[],C=new Rt,B=null,U=new Cn;U.layers.enable(1),U.viewport=new nn;let R=new Cn;R.layers.enable(2),R.viewport=new nn;let z=[U,R],A=new Bu;A.layers.enable(1),A.layers.enable(2);let P=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(he){let ye=E[he];return ye===void 0&&(ye=new Oo,E[he]=ye),ye.getTargetRaySpace()},this.getControllerGrip=function(he){let ye=E[he];return ye===void 0&&(ye=new Oo,E[he]=ye),ye.getGripSpace()},this.getHand=function(he){let ye=E[he];return ye===void 0&&(ye=new Oo,E[he]=ye),ye.getHandSpace()};function re(he){let ye=S.indexOf(he.inputSource);if(ye===-1)return;let De=E[ye];De!==void 0&&(De.update(he.inputSource,he.frame,u||o),De.dispatchEvent({type:he.type,data:he.inputSource}))}function we(){r.removeEventListener("select",re),r.removeEventListener("selectstart",re),r.removeEventListener("selectend",re),r.removeEventListener("squeeze",re),r.removeEventListener("squeezestart",re),r.removeEventListener("squeezeend",re),r.removeEventListener("end",we),r.removeEventListener("inputsourceschange",G);for(let he=0;he<E.length;he++){let ye=S[he];ye!==null&&(S[he]=null,E[he].disconnect(ye))}P=null,X=null,e.setRenderTarget(y),v=null,m=null,d=null,r=null,g=null,Oe.stop(),n.isPresenting=!1,e.setPixelRatio(B),e.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(he){s=he,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(he){a=he,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||o},this.setReferenceSpace=function(he){u=he},this.getBaseLayer=function(){return m!==null?m:v},this.getBinding=function(){return d},this.getFrame=function(){return b},this.getSession=function(){return r},this.setSession=async function(he){if(r=he,r!==null){if(y=e.getRenderTarget(),r.addEventListener("select",re),r.addEventListener("selectstart",re),r.addEventListener("selectend",re),r.addEventListener("squeeze",re),r.addEventListener("squeezestart",re),r.addEventListener("squeezeend",re),r.addEventListener("end",we),r.addEventListener("inputsourceschange",G),x.xrCompatible!==!0&&await t.makeXRCompatible(),B=e.getPixelRatio(),e.getSize(C),r.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let ye={antialias:r.renderState.layers===void 0?x.antialias:!0,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:s};v=new XRWebGLLayer(r,t,ye),r.updateRenderState({baseLayer:v}),e.setPixelRatio(1),e.setSize(v.framebufferWidth,v.framebufferHeight,!1),g=new Ki(v.framebufferWidth,v.framebufferHeight,{format:ai,type:mr,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil})}else{let ye=null,De=null,et=null;x.depth&&(et=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ye=x.stencil?Us:Wr,De=x.stencil?Gr:hr);let je={colorFormat:t.RGBA8,depthFormat:et,scaleFactor:s};d=new XRWebGLBinding(r,t),m=d.createProjectionLayer(je),r.updateRenderState({layers:[m]}),e.setPixelRatio(1),e.setSize(m.textureWidth,m.textureHeight,!1),g=new Ki(m.textureWidth,m.textureHeight,{format:ai,type:mr,depthTexture:new pc(m.textureWidth,m.textureHeight,De,void 0,void 0,void 0,void 0,void 0,void 0,ye),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0});let Be=e.properties.get(g);Be.__ignoreDepthValues=m.ignoreDepthValues}g.isXRRenderTarget=!0,this.setFoveation(c),u=null,o=await r.requestReferenceSpace(a),Oe.setContext(r),Oe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode};function G(he){for(let ye=0;ye<he.removed.length;ye++){let De=he.removed[ye],et=S.indexOf(De);et>=0&&(S[et]=null,E[et].disconnect(De))}for(let ye=0;ye<he.added.length;ye++){let De=he.added[ye],et=S.indexOf(De);if(et===-1){for(let Be=0;Be<E.length;Be++)if(Be>=S.length){S.push(De),et=Be;break}else if(S[Be]===null){S[Be]=De,et=Be;break}if(et===-1)break}let je=E[et];je&&je.connect(De)}}let $=new V,Z=new V;function W(he,ye,De){$.setFromMatrixPosition(ye.matrixWorld),Z.setFromMatrixPosition(De.matrixWorld);let et=$.distanceTo(Z),je=ye.projectionMatrix.elements,Be=De.projectionMatrix.elements,Ze=je[14]/(je[10]-1),vt=je[14]/(je[10]+1),It=(je[9]+1)/je[5],ne=(je[9]-1)/je[5],rn=(je[8]-1)/je[0],tt=(Be[8]+1)/Be[0],_t=Ze*rn,nt=Ze*tt,Ie=et/(-rn+tt),it=Ie*-rn;ye.matrixWorld.decompose(he.position,he.quaternion,he.scale),he.translateX(it),he.translateZ(Ie),he.matrixWorld.compose(he.position,he.quaternion,he.scale),he.matrixWorldInverse.copy(he.matrixWorld).invert();let F=Ze+Ie,I=vt+Ie,j=_t-it,de=nt+(et-it),Re=It*vt/I*F,Te=ne*vt/I*F;he.projectionMatrix.makePerspective(j,de,Re,Te,F,I),he.projectionMatrixInverse.copy(he.projectionMatrix).invert()}function ee(he,ye){ye===null?he.matrixWorld.copy(he.matrix):he.matrixWorld.multiplyMatrices(ye.matrixWorld,he.matrix),he.matrixWorldInverse.copy(he.matrixWorld).invert()}this.updateCamera=function(he){if(r===null)return;A.near=R.near=U.near=he.near,A.far=R.far=U.far=he.far,(P!==A.near||X!==A.far)&&(r.updateRenderState({depthNear:A.near,depthFar:A.far}),P=A.near,X=A.far);let ye=he.parent,De=A.cameras;ee(A,ye);for(let et=0;et<De.length;et++)ee(De[et],ye);De.length===2?W(A,U,R):A.projectionMatrix.copy(U.projectionMatrix),le(he,A,ye)};function le(he,ye,De){De===null?he.matrix.copy(ye.matrixWorld):(he.matrix.copy(De.matrixWorld),he.matrix.invert(),he.matrix.multiply(ye.matrixWorld)),he.matrix.decompose(he.position,he.quaternion,he.scale),he.updateMatrixWorld(!0),he.projectionMatrix.copy(ye.projectionMatrix),he.projectionMatrixInverse.copy(ye.projectionMatrixInverse),he.isPerspectiveCamera&&(he.fov=Bs*2*Math.atan(1/he.projectionMatrix.elements[5]),he.zoom=1)}this.getCamera=function(){return A},this.getFoveation=function(){if(!(m===null&&v===null))return c},this.setFoveation=function(he){c=he,m!==null&&(m.fixedFoveation=he),v!==null&&v.fixedFoveation!==void 0&&(v.fixedFoveation=he)};let be=null;function Ee(he,ye){if(f=ye.getViewerPose(u||o),b=ye,f!==null){let De=f.views;v!==null&&(e.setRenderTargetFramebuffer(g,v.framebuffer),e.setRenderTarget(g));let et=!1;De.length!==A.cameras.length&&(A.cameras.length=0,et=!0);for(let je=0;je<De.length;je++){let Be=De[je],Ze=null;if(v!==null)Ze=v.getViewport(Be);else{let It=d.getViewSubImage(m,Be);Ze=It.viewport,je===0&&(e.setRenderTargetTextures(g,It.colorTexture,m.ignoreDepthValues?void 0:It.depthStencilTexture),e.setRenderTarget(g))}let vt=z[je];vt===void 0&&(vt=new Cn,vt.layers.enable(je),vt.viewport=new nn,z[je]=vt),vt.matrix.fromArray(Be.transform.matrix),vt.matrix.decompose(vt.position,vt.quaternion,vt.scale),vt.projectionMatrix.fromArray(Be.projectionMatrix),vt.projectionMatrixInverse.copy(vt.projectionMatrix).invert(),vt.viewport.set(Ze.x,Ze.y,Ze.width,Ze.height),je===0&&(A.matrix.copy(vt.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale)),et===!0&&A.cameras.push(vt)}}for(let De=0;De<E.length;De++){let et=S[De],je=E[De];et!==null&&je!==void 0&&je.update(et,ye,u||o)}be&&be(he,ye),ye.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ye}),b=null}let Oe=new Yp;Oe.setAnimationLoop(Ee),this.setAnimationLoop=function(he){be=he},this.dispose=function(){}}};function CS(i,e){function t(y,g){y.matrixAutoUpdate===!0&&y.updateMatrix(),g.value.copy(y.matrix)}function n(y,g){g.color.getRGB(y.fogColor.value,Kp(i)),g.isFog?(y.fogNear.value=g.near,y.fogFar.value=g.far):g.isFogExp2&&(y.fogDensity.value=g.density)}function r(y,g,E,S,C){g.isMeshBasicMaterial||g.isMeshLambertMaterial?s(y,g):g.isMeshToonMaterial?(s(y,g),d(y,g)):g.isMeshPhongMaterial?(s(y,g),f(y,g)):g.isMeshStandardMaterial?(s(y,g),m(y,g),g.isMeshPhysicalMaterial&&v(y,g,C)):g.isMeshMatcapMaterial?(s(y,g),b(y,g)):g.isMeshDepthMaterial?s(y,g):g.isMeshDistanceMaterial?(s(y,g),x(y,g)):g.isMeshNormalMaterial?s(y,g):g.isLineBasicMaterial?(o(y,g),g.isLineDashedMaterial&&a(y,g)):g.isPointsMaterial?c(y,g,E,S):g.isSpriteMaterial?u(y,g):g.isShadowMaterial?(y.color.value.copy(g.color),y.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function s(y,g){y.opacity.value=g.opacity,g.color&&y.diffuse.value.copy(g.color),g.emissive&&y.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(y.map.value=g.map,t(g.map,y.mapTransform)),g.alphaMap&&(y.alphaMap.value=g.alphaMap,t(g.alphaMap,y.alphaMapTransform)),g.bumpMap&&(y.bumpMap.value=g.bumpMap,t(g.bumpMap,y.bumpMapTransform),y.bumpScale.value=g.bumpScale,g.side===qn&&(y.bumpScale.value*=-1)),g.normalMap&&(y.normalMap.value=g.normalMap,t(g.normalMap,y.normalMapTransform),y.normalScale.value.copy(g.normalScale),g.side===qn&&y.normalScale.value.negate()),g.displacementMap&&(y.displacementMap.value=g.displacementMap,t(g.displacementMap,y.displacementMapTransform),y.displacementScale.value=g.displacementScale,y.displacementBias.value=g.displacementBias),g.emissiveMap&&(y.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,y.emissiveMapTransform)),g.specularMap&&(y.specularMap.value=g.specularMap,t(g.specularMap,y.specularMapTransform)),g.alphaTest>0&&(y.alphaTest.value=g.alphaTest);let E=e.get(g).envMap;if(E&&(y.envMap.value=E,y.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,y.reflectivity.value=g.reflectivity,y.ior.value=g.ior,y.refractionRatio.value=g.refractionRatio),g.lightMap){y.lightMap.value=g.lightMap;let S=i._useLegacyLights===!0?Math.PI:1;y.lightMapIntensity.value=g.lightMapIntensity*S,t(g.lightMap,y.lightMapTransform)}g.aoMap&&(y.aoMap.value=g.aoMap,y.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,y.aoMapTransform))}function o(y,g){y.diffuse.value.copy(g.color),y.opacity.value=g.opacity,g.map&&(y.map.value=g.map,t(g.map,y.mapTransform))}function a(y,g){y.dashSize.value=g.dashSize,y.totalSize.value=g.dashSize+g.gapSize,y.scale.value=g.scale}function c(y,g,E,S){y.diffuse.value.copy(g.color),y.opacity.value=g.opacity,y.size.value=g.size*E,y.scale.value=S*.5,g.map&&(y.map.value=g.map,t(g.map,y.uvTransform)),g.alphaMap&&(y.alphaMap.value=g.alphaMap,t(g.alphaMap,y.alphaMapTransform)),g.alphaTest>0&&(y.alphaTest.value=g.alphaTest)}function u(y,g){y.diffuse.value.copy(g.color),y.opacity.value=g.opacity,y.rotation.value=g.rotation,g.map&&(y.map.value=g.map,t(g.map,y.mapTransform)),g.alphaMap&&(y.alphaMap.value=g.alphaMap,t(g.alphaMap,y.alphaMapTransform)),g.alphaTest>0&&(y.alphaTest.value=g.alphaTest)}function f(y,g){y.specular.value.copy(g.specular),y.shininess.value=Math.max(g.shininess,1e-4)}function d(y,g){g.gradientMap&&(y.gradientMap.value=g.gradientMap)}function m(y,g){y.metalness.value=g.metalness,g.metalnessMap&&(y.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,y.metalnessMapTransform)),y.roughness.value=g.roughness,g.roughnessMap&&(y.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,y.roughnessMapTransform)),e.get(g).envMap&&(y.envMapIntensity.value=g.envMapIntensity)}function v(y,g,E){y.ior.value=g.ior,g.sheen>0&&(y.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),y.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(y.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,y.sheenColorMapTransform)),g.sheenRoughnessMap&&(y.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,y.sheenRoughnessMapTransform))),g.clearcoat>0&&(y.clearcoat.value=g.clearcoat,y.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(y.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,y.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(y.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,y.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(y.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,y.clearcoatNormalMapTransform),y.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===qn&&y.clearcoatNormalScale.value.negate())),g.iridescence>0&&(y.iridescence.value=g.iridescence,y.iridescenceIOR.value=g.iridescenceIOR,y.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],y.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(y.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,y.iridescenceMapTransform)),g.iridescenceThicknessMap&&(y.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,y.iridescenceThicknessMapTransform))),g.transmission>0&&(y.transmission.value=g.transmission,y.transmissionSamplerMap.value=E.texture,y.transmissionSamplerSize.value.set(E.width,E.height),g.transmissionMap&&(y.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,y.transmissionMapTransform)),y.thickness.value=g.thickness,g.thicknessMap&&(y.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,y.thicknessMapTransform)),y.attenuationDistance.value=g.attenuationDistance,y.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(y.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(y.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,y.anisotropyMapTransform))),y.specularIntensity.value=g.specularIntensity,y.specularColor.value.copy(g.specularColor),g.specularColorMap&&(y.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,y.specularColorMapTransform)),g.specularIntensityMap&&(y.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,y.specularIntensityMapTransform))}function b(y,g){g.matcap&&(y.matcap.value=g.matcap)}function x(y,g){let E=e.get(g).light;y.referencePosition.value.setFromMatrixPosition(E.matrixWorld),y.nearDistance.value=E.shadow.camera.near,y.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function PS(i,e,t,n){let r={},s={},o=[],a=t.isWebGL2?i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS):0;function c(E,S){let C=S.program;n.uniformBlockBinding(E,C)}function u(E,S){let C=r[E.id];C===void 0&&(b(E),C=f(E),r[E.id]=C,E.addEventListener("dispose",y));let B=S.program;n.updateUBOMapping(E,B);let U=e.render.frame;s[E.id]!==U&&(m(E),s[E.id]=U)}function f(E){let S=d();E.__bindingPointIndex=S;let C=i.createBuffer(),B=E.__size,U=E.usage;return i.bindBuffer(i.UNIFORM_BUFFER,C),i.bufferData(i.UNIFORM_BUFFER,B,U),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,S,C),C}function d(){for(let E=0;E<a;E++)if(o.indexOf(E)===-1)return o.push(E),E;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function m(E){let S=r[E.id],C=E.uniforms,B=E.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let U=0,R=C.length;U<R;U++){let z=Array.isArray(C[U])?C[U]:[C[U]];for(let A=0,P=z.length;A<P;A++){let X=z[A];if(v(X,U,A,B)===!0){let re=X.__offset,we=Array.isArray(X.value)?X.value:[X.value],G=0;for(let $=0;$<we.length;$++){let Z=we[$],W=x(Z);typeof Z=="number"||typeof Z=="boolean"?(X.__data[0]=Z,i.bufferSubData(i.UNIFORM_BUFFER,re+G,X.__data)):Z.isMatrix3?(X.__data[0]=Z.elements[0],X.__data[1]=Z.elements[1],X.__data[2]=Z.elements[2],X.__data[3]=0,X.__data[4]=Z.elements[3],X.__data[5]=Z.elements[4],X.__data[6]=Z.elements[5],X.__data[7]=0,X.__data[8]=Z.elements[6],X.__data[9]=Z.elements[7],X.__data[10]=Z.elements[8],X.__data[11]=0):(Z.toArray(X.__data,G),G+=W.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,re,X.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function v(E,S,C,B){let U=E.value,R=S+"_"+C;if(B[R]===void 0)return typeof U=="number"||typeof U=="boolean"?B[R]=U:B[R]=U.clone(),!0;{let z=B[R];if(typeof U=="number"||typeof U=="boolean"){if(z!==U)return B[R]=U,!0}else if(z.equals(U)===!1)return z.copy(U),!0}return!1}function b(E){let S=E.uniforms,C=0,B=16;for(let R=0,z=S.length;R<z;R++){let A=Array.isArray(S[R])?S[R]:[S[R]];for(let P=0,X=A.length;P<X;P++){let re=A[P],we=Array.isArray(re.value)?re.value:[re.value];for(let G=0,$=we.length;G<$;G++){let Z=we[G],W=x(Z),ee=C%B;ee!==0&&B-ee<W.boundary&&(C+=B-ee),re.__data=new Float32Array(W.storage/Float32Array.BYTES_PER_ELEMENT),re.__offset=C,C+=W.storage}}}let U=C%B;return U>0&&(C+=B-U),E.__size=C,E.__cache={},this}function x(E){let S={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(S.boundary=4,S.storage=4):E.isVector2?(S.boundary=8,S.storage=8):E.isVector3||E.isColor?(S.boundary=16,S.storage=12):E.isVector4?(S.boundary=16,S.storage=16):E.isMatrix3?(S.boundary=48,S.storage=48):E.isMatrix4?(S.boundary=64,S.storage=64):E.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",E),S}function y(E){let S=E.target;S.removeEventListener("dispose",y);let C=o.indexOf(S.__bindingPointIndex);o.splice(C,1),i.deleteBuffer(r[S.id]),delete r[S.id],delete s[S.id]}function g(){for(let E in r)i.deleteBuffer(r[E]);o=[],r={},s={}}return{bind:c,update:u,dispose:g}}var jr=class{constructor(e={}){let{canvas:t=ky(),context:n=null,depth:r=!0,stencil:s=!0,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:u=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:d=!1}=e;this.isWebGLRenderer=!0;let m;n!==null?m=n.getContextAttributes().alpha:m=o;let v=new Uint32Array(4),b=new Int32Array(4),x=null,y=null,g=[],E=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=fn,this._useLegacyLights=!1,this.toneMapping=pr,this.toneMappingExposure=1;let S=this,C=!1,B=0,U=0,R=null,z=-1,A=null,P=new nn,X=new nn,re=null,we=new ut(0),G=0,$=t.width,Z=t.height,W=1,ee=null,le=null,be=new nn(0,0,$,Z),Ee=new nn(0,0,$,Z),Oe=!1,he=new zo,ye=!1,De=!1,et=null,je=new Nt,Be=new Rt,Ze=new V,vt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function It(){return R===null?W:1}let ne=n;function rn(L,J){for(let se=0;se<L.length;se++){let ae=L[se],ie=t.getContext(ae,J);if(ie!==null)return ie}return null}try{let L={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:u,powerPreference:f,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r160"),t.addEventListener("webglcontextlost",Le,!1),t.addEventListener("webglcontextrestored",H,!1),t.addEventListener("webglcontextcreationerror",Ue,!1),ne===null){let J=["webgl2","webgl","experimental-webgl"];if(S.isWebGL1Renderer===!0&&J.shift(),ne=rn(J,L),ne===null)throw rn(J)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&ne instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),ne.getShaderPrecisionFormat===void 0&&(ne.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(L){throw console.error("THREE.WebGLRenderer: "+L.message),L}let tt,_t,nt,Ie,it,F,I,j,de,Re,Te,rt,We,Je,pt,wt,Me,Vt,Pt,Mt,ct,Ye,yt,Bt;function Jt(){tt=new jb(ne),_t=new Gb(ne,tt,e),tt.init(_t),Ye=new TS(ne,tt,_t),nt=new ES(ne,tt,_t),Ie=new $b(ne),it=new dS,F=new AS(ne,tt,nt,it,_t,Ye,Ie),I=new Xb(S),j=new Yb(S),de=new o_(ne,_t),yt=new Hb(ne,tt,de,_t),Re=new Zb(ne,de,Ie,yt),Te=new nM(ne,Re,de,Ie),Pt=new tM(ne,_t,F),wt=new Wb(it),rt=new fS(S,I,j,tt,_t,yt,wt),We=new CS(S,it),Je=new mS,pt=new bS(tt,_t),Vt=new zb(S,I,j,nt,Te,m,c),Me=new wS(S,Te,_t),Bt=new PS(ne,Ie,_t,nt),Mt=new Vb(ne,tt,Ie,_t),ct=new Jb(ne,tt,Ie,_t),Ie.programs=rt.programs,S.capabilities=_t,S.extensions=tt,S.properties=it,S.renderLists=Je,S.shadowMap=Me,S.state=nt,S.info=Ie}Jt();let Et=new ku(S,ne);this.xr=Et,this.getContext=function(){return ne},this.getContextAttributes=function(){return ne.getContextAttributes()},this.forceContextLoss=function(){let L=tt.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){let L=tt.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(L){L!==void 0&&(W=L,this.setSize($,Z,!1))},this.getSize=function(L){return L.set($,Z)},this.setSize=function(L,J,se=!0){if(Et.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}$=L,Z=J,t.width=Math.floor(L*W),t.height=Math.floor(J*W),se===!0&&(t.style.width=L+"px",t.style.height=J+"px"),this.setViewport(0,0,L,J)},this.getDrawingBufferSize=function(L){return L.set($*W,Z*W).floor()},this.setDrawingBufferSize=function(L,J,se){$=L,Z=J,W=se,t.width=Math.floor(L*se),t.height=Math.floor(J*se),this.setViewport(0,0,L,J)},this.getCurrentViewport=function(L){return L.copy(P)},this.getViewport=function(L){return L.copy(be)},this.setViewport=function(L,J,se,ae){L.isVector4?be.set(L.x,L.y,L.z,L.w):be.set(L,J,se,ae),nt.viewport(P.copy(be).multiplyScalar(W).floor())},this.getScissor=function(L){return L.copy(Ee)},this.setScissor=function(L,J,se,ae){L.isVector4?Ee.set(L.x,L.y,L.z,L.w):Ee.set(L,J,se,ae),nt.scissor(X.copy(Ee).multiplyScalar(W).floor())},this.getScissorTest=function(){return Oe},this.setScissorTest=function(L){nt.setScissorTest(Oe=L)},this.setOpaqueSort=function(L){ee=L},this.setTransparentSort=function(L){le=L},this.getClearColor=function(L){return L.copy(Vt.getClearColor())},this.setClearColor=function(){Vt.setClearColor.apply(Vt,arguments)},this.getClearAlpha=function(){return Vt.getClearAlpha()},this.setClearAlpha=function(){Vt.setClearAlpha.apply(Vt,arguments)},this.clear=function(L=!0,J=!0,se=!0){let ae=0;if(L){let ie=!1;if(R!==null){let Xe=R.texture.format;ie=Xe===kp||Xe===Bp||Xe===Fp}if(ie){let Xe=R.texture.type,Fe=Xe===mr||Xe===hr||Xe===ih||Xe===Gr||Xe===Op||Xe===Up,Ke=Vt.getClearColor(),St=Vt.getClearAlpha(),xt=Ke.r,bt=Ke.g,At=Ke.b;Fe?(v[0]=xt,v[1]=bt,v[2]=At,v[3]=St,ne.clearBufferuiv(ne.COLOR,0,v)):(b[0]=xt,b[1]=bt,b[2]=At,b[3]=St,ne.clearBufferiv(ne.COLOR,0,b))}else ae|=ne.COLOR_BUFFER_BIT}J&&(ae|=ne.DEPTH_BUFFER_BIT),se&&(ae|=ne.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ne.clear(ae)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Le,!1),t.removeEventListener("webglcontextrestored",H,!1),t.removeEventListener("webglcontextcreationerror",Ue,!1),Je.dispose(),pt.dispose(),it.dispose(),I.dispose(),j.dispose(),Te.dispose(),yt.dispose(),Bt.dispose(),rt.dispose(),Et.dispose(),Et.removeEventListener("sessionstart",Ve),Et.removeEventListener("sessionend",Lt),et&&(et.dispose(),et=null),$t.stop()};function Le(L){L.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function H(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;let L=Ie.autoReset,J=Me.enabled,se=Me.autoUpdate,ae=Me.needsUpdate,ie=Me.type;Jt(),Ie.autoReset=L,Me.enabled=J,Me.autoUpdate=se,Me.needsUpdate=ae,Me.type=ie}function Ue(L){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function Ne(L){let J=L.target;J.removeEventListener("dispose",Ne),gt(J)}function gt(L){Qe(L),it.remove(L)}function Qe(L){let J=it.get(L).programs;J!==void 0&&(J.forEach(function(se){rt.releaseProgram(se)}),L.isShaderMaterial&&rt.releaseShaderCache(L))}this.renderBufferDirect=function(L,J,se,ae,ie,Xe){J===null&&(J=vt);let Fe=ie.isMesh&&ie.matrixWorld.determinant()<0,Ke=rs(L,J,se,ae,ie);nt.setMaterial(ae,Fe);let St=se.index,xt=1;if(ae.wireframe===!0){if(St=Re.getWireframeAttribute(se),St===void 0)return;xt=2}let bt=se.drawRange,At=se.attributes.position,cn=bt.start*xt,Qt=(bt.start+bt.count)*xt;Xe!==null&&(cn=Math.max(cn,Xe.start*xt),Qt=Math.min(Qt,(Xe.start+Xe.count)*xt)),St!==null?(cn=Math.max(cn,0),Qt=Math.min(Qt,St.count)):At!=null&&(cn=Math.max(cn,0),Qt=Math.min(Qt,At.count));let jt=Qt-cn;if(jt<0||jt===1/0)return;yt.setup(ie,ae,Ke,se,St);let gn,qt=Mt;if(St!==null&&(gn=de.get(St),qt=ct,qt.setIndex(gn)),ie.isMesh)ae.wireframe===!0?(nt.setLineWidth(ae.wireframeLinewidth*It()),qt.setMode(ne.LINES)):qt.setMode(ne.TRIANGLES);else if(ie.isLine){let Dt=ae.linewidth;Dt===void 0&&(Dt=1),nt.setLineWidth(Dt*It()),ie.isLineSegments?qt.setMode(ne.LINES):ie.isLineLoop?qt.setMode(ne.LINE_LOOP):qt.setMode(ne.LINE_STRIP)}else ie.isPoints?qt.setMode(ne.POINTS):ie.isSprite&&qt.setMode(ne.TRIANGLES);if(ie.isBatchedMesh)qt.renderMultiDraw(ie._multiDrawStarts,ie._multiDrawCounts,ie._multiDrawCount);else if(ie.isInstancedMesh)qt.renderInstances(cn,jt,ie.count);else if(se.isInstancedBufferGeometry){let Dt=se._maxInstanceCount!==void 0?se._maxInstanceCount:1/0,Ui=Math.min(se.instanceCount,Dt);qt.renderInstances(cn,jt,Ui)}else qt.render(cn,jt)};function Wt(L,J,se){L.transparent===!0&&L.side===Xn&&L.forceSinglePass===!1?(L.side=qn,L.needsUpdate=!0,Ei(L,J,se),L.side=Pi,L.needsUpdate=!0,Ei(L,J,se),L.side=Xn):Ei(L,J,se)}this.compile=function(L,J,se=null){se===null&&(se=L),y=pt.get(se),y.init(),E.push(y),se.traverseVisible(function(ie){ie.isLight&&ie.layers.test(J.layers)&&(y.pushLight(ie),ie.castShadow&&y.pushShadow(ie))}),L!==se&&L.traverseVisible(function(ie){ie.isLight&&ie.layers.test(J.layers)&&(y.pushLight(ie),ie.castShadow&&y.pushShadow(ie))}),y.setupLights(S._useLegacyLights);let ae=new Set;return L.traverse(function(ie){let Xe=ie.material;if(Xe)if(Array.isArray(Xe))for(let Fe=0;Fe<Xe.length;Fe++){let Ke=Xe[Fe];Wt(Ke,se,ie),ae.add(Ke)}else Wt(Xe,se,ie),ae.add(Xe)}),E.pop(),y=null,ae},this.compileAsync=function(L,J,se=null){let ae=this.compile(L,J,se);return new Promise(ie=>{function Xe(){if(ae.forEach(function(Fe){it.get(Fe).currentProgram.isReady()&&ae.delete(Fe)}),ae.size===0){ie(L);return}setTimeout(Xe,10)}tt.get("KHR_parallel_shader_compile")!==null?Xe():setTimeout(Xe,10)})};let Gt=null;function Xt(L){Gt&&Gt(L)}function Ve(){$t.stop()}function Lt(){$t.start()}let $t=new Yp;$t.setAnimationLoop(Xt),typeof self<"u"&&$t.setContext(self),this.setAnimationLoop=function(L){Gt=L,Et.setAnimationLoop(L),L===null?$t.stop():$t.start()},Et.addEventListener("sessionstart",Ve),Et.addEventListener("sessionend",Lt),this.render=function(L,J){if(J!==void 0&&J.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),J.parent===null&&J.matrixWorldAutoUpdate===!0&&J.updateMatrixWorld(),Et.enabled===!0&&Et.isPresenting===!0&&(Et.cameraAutoUpdate===!0&&Et.updateCamera(J),J=Et.getCamera()),L.isScene===!0&&L.onBeforeRender(S,L,J,R),y=pt.get(L,E.length),y.init(),E.push(y),je.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),he.setFromProjectionMatrix(je),De=this.localClippingEnabled,ye=wt.init(this.clippingPlanes,De),x=Je.get(L,g.length),x.init(),g.push(x),Tn(L,J,0,S.sortObjects),x.finish(),S.sortObjects===!0&&x.sort(ee,le),this.info.render.frame++,ye===!0&&wt.beginShadows();let se=y.state.shadowsArray;if(Me.render(se,L,J),ye===!0&&wt.endShadows(),this.info.autoReset===!0&&this.info.reset(),Vt.render(x,L),y.setupLights(S._useLegacyLights),J.isArrayCamera){let ae=J.cameras;for(let ie=0,Xe=ae.length;ie<Xe;ie++){let Fe=ae[ie];Pe(x,L,Fe,Fe.viewport)}}else Pe(x,L,J);R!==null&&(F.updateMultisampleRenderTarget(R),F.updateRenderTargetMipmap(R)),L.isScene===!0&&L.onAfterRender(S,L,J),yt.resetDefaultState(),z=-1,A=null,E.pop(),E.length>0?y=E[E.length-1]:y=null,g.pop(),g.length>0?x=g[g.length-1]:x=null};function Tn(L,J,se,ae){if(L.visible===!1)return;if(L.layers.test(J.layers)){if(L.isGroup)se=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(J);else if(L.isLight)y.pushLight(L),L.castShadow&&y.pushShadow(L);else if(L.isSprite){if(!L.frustumCulled||he.intersectsSprite(L)){ae&&Ze.setFromMatrixPosition(L.matrixWorld).applyMatrix4(je);let Fe=Te.update(L),Ke=L.material;Ke.visible&&x.push(L,Fe,Ke,se,Ze.z,null)}}else if((L.isMesh||L.isLine||L.isPoints)&&(!L.frustumCulled||he.intersectsObject(L))){let Fe=Te.update(L),Ke=L.material;if(ae&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),Ze.copy(L.boundingSphere.center)):(Fe.boundingSphere===null&&Fe.computeBoundingSphere(),Ze.copy(Fe.boundingSphere.center)),Ze.applyMatrix4(L.matrixWorld).applyMatrix4(je)),Array.isArray(Ke)){let St=Fe.groups;for(let xt=0,bt=St.length;xt<bt;xt++){let At=St[xt],cn=Ke[At.materialIndex];cn&&cn.visible&&x.push(L,Fe,cn,se,Ze.z,At)}}else Ke.visible&&x.push(L,Fe,Ke,se,Ze.z,null)}}let Xe=L.children;for(let Fe=0,Ke=Xe.length;Fe<Ke;Fe++)Tn(Xe[Fe],J,se,ae)}function Pe(L,J,se,ae){let ie=L.opaque,Xe=L.transmissive,Fe=L.transparent;y.setupLightsView(se),ye===!0&&wt.setGlobalState(S.clippingPlanes,se),Xe.length>0&&er(ie,Xe,J,se),ae&&nt.viewport(P.copy(ae)),ie.length>0&&Oi(ie,J,se),Xe.length>0&&Oi(Xe,J,se),Fe.length>0&&Oi(Fe,J,se),nt.buffers.depth.setTest(!0),nt.buffers.depth.setMask(!0),nt.buffers.color.setMask(!0),nt.setPolygonOffset(!1)}function er(L,J,se,ae){if((se.isScene===!0?se.overrideMaterial:null)!==null)return;let Xe=_t.isWebGL2;et===null&&(et=new Ki(1,1,{generateMipmaps:!0,type:tt.has("EXT_color_buffer_half_float")?Fo:mr,minFilter:gr,samples:Xe?4:0})),S.getDrawingBufferSize(Be),Xe?et.setSize(Be.x,Be.y):et.setSize(rc(Be.x),rc(Be.y));let Fe=S.getRenderTarget();S.setRenderTarget(et),S.getClearColor(we),G=S.getClearAlpha(),G<1&&S.setClearColor(16777215,.5),S.clear();let Ke=S.toneMapping;S.toneMapping=pr,Oi(L,se,ae),F.updateMultisampleRenderTarget(et),F.updateRenderTargetMipmap(et);let St=!1;for(let xt=0,bt=J.length;xt<bt;xt++){let At=J[xt],cn=At.object,Qt=At.geometry,jt=At.material,gn=At.group;if(jt.side===Xn&&cn.layers.test(ae.layers)){let qt=jt.side;jt.side=qn,jt.needsUpdate=!0,Rr(cn,se,ae,Qt,jt,gn),jt.side=qt,jt.needsUpdate=!0,St=!0}}St===!0&&(F.updateMultisampleRenderTarget(et),F.updateRenderTargetMipmap(et)),S.setRenderTarget(Fe),S.setClearColor(we,G),S.toneMapping=Ke}function Oi(L,J,se){let ae=J.isScene===!0?J.overrideMaterial:null;for(let ie=0,Xe=L.length;ie<Xe;ie++){let Fe=L[ie],Ke=Fe.object,St=Fe.geometry,xt=ae===null?Fe.material:ae,bt=Fe.group;Ke.layers.test(se.layers)&&Rr(Ke,J,se,St,xt,bt)}}function Rr(L,J,se,ae,ie,Xe){L.onBeforeRender(S,J,se,ae,ie,Xe),L.modelViewMatrix.multiplyMatrices(se.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),ie.onBeforeRender(S,J,se,ae,L,Xe),ie.transparent===!0&&ie.side===Xn&&ie.forceSinglePass===!1?(ie.side=qn,ie.needsUpdate=!0,S.renderBufferDirect(se,J,ae,ie,L,Xe),ie.side=Pi,ie.needsUpdate=!0,S.renderBufferDirect(se,J,ae,ie,L,Xe),ie.side=Xn):S.renderBufferDirect(se,J,ae,ie,L,Xe),L.onAfterRender(S,J,se,ae,ie,Xe)}function Ei(L,J,se){J.isScene!==!0&&(J=vt);let ae=it.get(L),ie=y.state.lights,Xe=y.state.shadowsArray,Fe=ie.state.version,Ke=rt.getParameters(L,ie.state,Xe,J,se),St=rt.getProgramCacheKey(Ke),xt=ae.programs;ae.environment=L.isMeshStandardMaterial?J.environment:null,ae.fog=J.fog,ae.envMap=(L.isMeshStandardMaterial?j:I).get(L.envMap||ae.environment),xt===void 0&&(L.addEventListener("dispose",Ne),xt=new Map,ae.programs=xt);let bt=xt.get(St);if(bt!==void 0){if(ae.currentProgram===bt&&ae.lightsStateVersion===Fe)return di(L,Ke),bt}else Ke.uniforms=rt.getUniforms(L),L.onBuild(se,Ke,S),L.onBeforeCompile(Ke,S),bt=rt.acquireProgram(Ke,St),xt.set(St,bt),ae.uniforms=Ke.uniforms;let At=ae.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(At.clippingPlanes=wt.uniform),di(L,Ke),ae.needsLights=Ai(L),ae.lightsStateVersion=Fe,ae.needsLights&&(At.ambientLightColor.value=ie.state.ambient,At.lightProbe.value=ie.state.probe,At.directionalLights.value=ie.state.directional,At.directionalLightShadows.value=ie.state.directionalShadow,At.spotLights.value=ie.state.spot,At.spotLightShadows.value=ie.state.spotShadow,At.rectAreaLights.value=ie.state.rectArea,At.ltc_1.value=ie.state.rectAreaLTC1,At.ltc_2.value=ie.state.rectAreaLTC2,At.pointLights.value=ie.state.point,At.pointLightShadows.value=ie.state.pointShadow,At.hemisphereLights.value=ie.state.hemi,At.directionalShadowMap.value=ie.state.directionalShadowMap,At.directionalShadowMatrix.value=ie.state.directionalShadowMatrix,At.spotShadowMap.value=ie.state.spotShadowMap,At.spotLightMatrix.value=ie.state.spotLightMatrix,At.spotLightMap.value=ie.state.spotLightMap,At.pointShadowMap.value=ie.state.pointShadowMap,At.pointShadowMatrix.value=ie.state.pointShadowMatrix),ae.currentProgram=bt,ae.uniformsList=null,bt}function tr(L){if(L.uniformsList===null){let J=L.currentProgram.getUniforms();L.uniformsList=Ds.seqWithValue(J.seq,L.uniforms)}return L.uniformsList}function di(L,J){let se=it.get(L);se.outputColorSpace=J.outputColorSpace,se.batching=J.batching,se.instancing=J.instancing,se.instancingColor=J.instancingColor,se.skinning=J.skinning,se.morphTargets=J.morphTargets,se.morphNormals=J.morphNormals,se.morphColors=J.morphColors,se.morphTargetsCount=J.morphTargetsCount,se.numClippingPlanes=J.numClippingPlanes,se.numIntersection=J.numClipIntersection,se.vertexAlphas=J.vertexAlphas,se.vertexTangents=J.vertexTangents,se.toneMapping=J.toneMapping}function rs(L,J,se,ae,ie){J.isScene!==!0&&(J=vt),F.resetTextureUnits();let Xe=J.fog,Fe=ae.isMeshStandardMaterial?J.environment:null,Ke=R===null?S.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:bn,St=(ae.isMeshStandardMaterial?j:I).get(ae.envMap||Fe),xt=ae.vertexColors===!0&&!!se.attributes.color&&se.attributes.color.itemSize===4,bt=!!se.attributes.tangent&&(!!ae.normalMap||ae.anisotropy>0),At=!!se.morphAttributes.position,cn=!!se.morphAttributes.normal,Qt=!!se.morphAttributes.color,jt=pr;ae.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(jt=S.toneMapping);let gn=se.morphAttributes.position||se.morphAttributes.normal||se.morphAttributes.color,qt=gn!==void 0?gn.length:0,Dt=it.get(ae),Ui=y.state.lights;if(ye===!0&&(De===!0||L!==A)){let ht=L===A&&ae.id===z;wt.setState(ae,L,ht)}let D=!1;ae.version===Dt.__version?(Dt.needsLights&&Dt.lightsStateVersion!==Ui.state.version||Dt.outputColorSpace!==Ke||ie.isBatchedMesh&&Dt.batching===!1||!ie.isBatchedMesh&&Dt.batching===!0||ie.isInstancedMesh&&Dt.instancing===!1||!ie.isInstancedMesh&&Dt.instancing===!0||ie.isSkinnedMesh&&Dt.skinning===!1||!ie.isSkinnedMesh&&Dt.skinning===!0||ie.isInstancedMesh&&Dt.instancingColor===!0&&ie.instanceColor===null||ie.isInstancedMesh&&Dt.instancingColor===!1&&ie.instanceColor!==null||Dt.envMap!==St||ae.fog===!0&&Dt.fog!==Xe||Dt.numClippingPlanes!==void 0&&(Dt.numClippingPlanes!==wt.numPlanes||Dt.numIntersection!==wt.numIntersection)||Dt.vertexAlphas!==xt||Dt.vertexTangents!==bt||Dt.morphTargets!==At||Dt.morphNormals!==cn||Dt.morphColors!==Qt||Dt.toneMapping!==jt||_t.isWebGL2===!0&&Dt.morphTargetsCount!==qt)&&(D=!0):(D=!0,Dt.__version=ae.version);let K=Dt.currentProgram;D===!0&&(K=Ei(ae,J,ie));let oe=!1,Ae=!1,st=!1,Ce=K.getUniforms(),mt=Dt.uniforms;if(nt.useProgram(K.program)&&(oe=!0,Ae=!0,st=!0),ae.id!==z&&(z=ae.id,Ae=!0),oe||A!==L){Ce.setValue(ne,"projectionMatrix",L.projectionMatrix),Ce.setValue(ne,"viewMatrix",L.matrixWorldInverse);let ht=Ce.map.cameraPosition;ht!==void 0&&ht.setValue(ne,Ze.setFromMatrixPosition(L.matrixWorld)),_t.logarithmicDepthBuffer&&Ce.setValue(ne,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(ae.isMeshPhongMaterial||ae.isMeshToonMaterial||ae.isMeshLambertMaterial||ae.isMeshBasicMaterial||ae.isMeshStandardMaterial||ae.isShaderMaterial)&&Ce.setValue(ne,"isOrthographic",L.isOrthographicCamera===!0),A!==L&&(A=L,Ae=!0,st=!0)}if(ie.isSkinnedMesh){Ce.setOptional(ne,ie,"bindMatrix"),Ce.setOptional(ne,ie,"bindMatrixInverse");let ht=ie.skeleton;ht&&(_t.floatVertexTextures?(ht.boneTexture===null&&ht.computeBoneTexture(),Ce.setValue(ne,"boneTexture",ht.boneTexture,F)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}ie.isBatchedMesh&&(Ce.setOptional(ne,ie,"batchingTexture"),Ce.setValue(ne,"batchingTexture",ie._matricesTexture,F));let Ft=se.morphAttributes;if((Ft.position!==void 0||Ft.normal!==void 0||Ft.color!==void 0&&_t.isWebGL2===!0)&&Pt.update(ie,se,K),(Ae||Dt.receiveShadow!==ie.receiveShadow)&&(Dt.receiveShadow=ie.receiveShadow,Ce.setValue(ne,"receiveShadow",ie.receiveShadow)),ae.isMeshGouraudMaterial&&ae.envMap!==null&&(mt.envMap.value=St,mt.flipEnvMap.value=St.isCubeTexture&&St.isRenderTargetTexture===!1?-1:1),Ae&&(Ce.setValue(ne,"toneMappingExposure",S.toneMappingExposure),Dt.needsLights&&oo(mt,st),Xe&&ae.fog===!0&&We.refreshFogUniforms(mt,Xe),We.refreshMaterialUniforms(mt,ae,W,Z,et),Ds.upload(ne,tr(Dt),mt,F)),ae.isShaderMaterial&&ae.uniformsNeedUpdate===!0&&(Ds.upload(ne,tr(Dt),mt,F),ae.uniformsNeedUpdate=!1),ae.isSpriteMaterial&&Ce.setValue(ne,"center",ie.center),Ce.setValue(ne,"modelViewMatrix",ie.modelViewMatrix),Ce.setValue(ne,"normalMatrix",ie.normalMatrix),Ce.setValue(ne,"modelMatrix",ie.matrixWorld),ae.isShaderMaterial||ae.isRawShaderMaterial){let ht=ae.uniformsGroups;for(let tn=0,ln=ht.length;tn<ln;tn++)if(_t.isWebGL2){let Zn=ht[tn];Bt.update(Zn,K),Bt.bind(Zn,K)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return K}function oo(L,J){L.ambientLightColor.needsUpdate=J,L.lightProbe.needsUpdate=J,L.directionalLights.needsUpdate=J,L.directionalLightShadows.needsUpdate=J,L.pointLights.needsUpdate=J,L.pointLightShadows.needsUpdate=J,L.spotLights.needsUpdate=J,L.spotLightShadows.needsUpdate=J,L.rectAreaLights.needsUpdate=J,L.hemisphereLights.needsUpdate=J}function Ai(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(L,J,se){it.get(L.texture).__webglTexture=J,it.get(L.depthTexture).__webglTexture=se;let ae=it.get(L);ae.__hasExternalTextures=!0,ae.__hasExternalTextures&&(ae.__autoAllocateDepthBuffer=se===void 0,ae.__autoAllocateDepthBuffer||tt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ae.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(L,J){let se=it.get(L);se.__webglFramebuffer=J,se.__useDefaultFramebuffer=J===void 0},this.setRenderTarget=function(L,J=0,se=0){R=L,B=J,U=se;let ae=!0,ie=null,Xe=!1,Fe=!1;if(L){let St=it.get(L);St.__useDefaultFramebuffer!==void 0?(nt.bindFramebuffer(ne.FRAMEBUFFER,null),ae=!1):St.__webglFramebuffer===void 0?F.setupRenderTarget(L):St.__hasExternalTextures&&F.rebindTextures(L,it.get(L.texture).__webglTexture,it.get(L.depthTexture).__webglTexture);let xt=L.texture;(xt.isData3DTexture||xt.isDataArrayTexture||xt.isCompressedArrayTexture)&&(Fe=!0);let bt=it.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(bt[J])?ie=bt[J][se]:ie=bt[J],Xe=!0):_t.isWebGL2&&L.samples>0&&F.useMultisampledRTT(L)===!1?ie=it.get(L).__webglMultisampledFramebuffer:Array.isArray(bt)?ie=bt[se]:ie=bt,P.copy(L.viewport),X.copy(L.scissor),re=L.scissorTest}else P.copy(be).multiplyScalar(W).floor(),X.copy(Ee).multiplyScalar(W).floor(),re=Oe;if(nt.bindFramebuffer(ne.FRAMEBUFFER,ie)&&_t.drawBuffers&&ae&&nt.drawBuffers(L,ie),nt.viewport(P),nt.scissor(X),nt.setScissorTest(re),Xe){let St=it.get(L.texture);ne.framebufferTexture2D(ne.FRAMEBUFFER,ne.COLOR_ATTACHMENT0,ne.TEXTURE_CUBE_MAP_POSITIVE_X+J,St.__webglTexture,se)}else if(Fe){let St=it.get(L.texture),xt=J||0;ne.framebufferTextureLayer(ne.FRAMEBUFFER,ne.COLOR_ATTACHMENT0,St.__webglTexture,se||0,xt)}z=-1},this.readRenderTargetPixels=function(L,J,se,ae,ie,Xe,Fe){if(!(L&&L.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ke=it.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Fe!==void 0&&(Ke=Ke[Fe]),Ke){nt.bindFramebuffer(ne.FRAMEBUFFER,Ke);try{let St=L.texture,xt=St.format,bt=St.type;if(xt!==ai&&Ye.convert(xt)!==ne.getParameter(ne.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let At=bt===Fo&&(tt.has("EXT_color_buffer_half_float")||_t.isWebGL2&&tt.has("EXT_color_buffer_float"));if(bt!==mr&&Ye.convert(bt)!==ne.getParameter(ne.IMPLEMENTATION_COLOR_READ_TYPE)&&!(bt===Xi&&(_t.isWebGL2||tt.has("OES_texture_float")||tt.has("WEBGL_color_buffer_float")))&&!At){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}J>=0&&J<=L.width-ae&&se>=0&&se<=L.height-ie&&ne.readPixels(J,se,ae,ie,Ye.convert(xt),Ye.convert(bt),Xe)}finally{let St=R!==null?it.get(R).__webglFramebuffer:null;nt.bindFramebuffer(ne.FRAMEBUFFER,St)}}},this.copyFramebufferToTexture=function(L,J,se=0){let ae=Math.pow(2,-se),ie=Math.floor(J.image.width*ae),Xe=Math.floor(J.image.height*ae);F.setTexture2D(J,0),ne.copyTexSubImage2D(ne.TEXTURE_2D,se,0,0,L.x,L.y,ie,Xe),nt.unbindTexture()},this.copyTextureToTexture=function(L,J,se,ae=0){let ie=J.image.width,Xe=J.image.height,Fe=Ye.convert(se.format),Ke=Ye.convert(se.type);F.setTexture2D(se,0),ne.pixelStorei(ne.UNPACK_FLIP_Y_WEBGL,se.flipY),ne.pixelStorei(ne.UNPACK_PREMULTIPLY_ALPHA_WEBGL,se.premultiplyAlpha),ne.pixelStorei(ne.UNPACK_ALIGNMENT,se.unpackAlignment),J.isDataTexture?ne.texSubImage2D(ne.TEXTURE_2D,ae,L.x,L.y,ie,Xe,Fe,Ke,J.image.data):J.isCompressedTexture?ne.compressedTexSubImage2D(ne.TEXTURE_2D,ae,L.x,L.y,J.mipmaps[0].width,J.mipmaps[0].height,Fe,J.mipmaps[0].data):ne.texSubImage2D(ne.TEXTURE_2D,ae,L.x,L.y,Fe,Ke,J.image),ae===0&&se.generateMipmaps&&ne.generateMipmap(ne.TEXTURE_2D),nt.unbindTexture()},this.copyTextureToTexture3D=function(L,J,se,ae,ie=0){if(S.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let Xe=L.max.x-L.min.x+1,Fe=L.max.y-L.min.y+1,Ke=L.max.z-L.min.z+1,St=Ye.convert(ae.format),xt=Ye.convert(ae.type),bt;if(ae.isData3DTexture)F.setTexture3D(ae,0),bt=ne.TEXTURE_3D;else if(ae.isDataArrayTexture||ae.isCompressedArrayTexture)F.setTexture2DArray(ae,0),bt=ne.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}ne.pixelStorei(ne.UNPACK_FLIP_Y_WEBGL,ae.flipY),ne.pixelStorei(ne.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ae.premultiplyAlpha),ne.pixelStorei(ne.UNPACK_ALIGNMENT,ae.unpackAlignment);let At=ne.getParameter(ne.UNPACK_ROW_LENGTH),cn=ne.getParameter(ne.UNPACK_IMAGE_HEIGHT),Qt=ne.getParameter(ne.UNPACK_SKIP_PIXELS),jt=ne.getParameter(ne.UNPACK_SKIP_ROWS),gn=ne.getParameter(ne.UNPACK_SKIP_IMAGES),qt=se.isCompressedTexture?se.mipmaps[ie]:se.image;ne.pixelStorei(ne.UNPACK_ROW_LENGTH,qt.width),ne.pixelStorei(ne.UNPACK_IMAGE_HEIGHT,qt.height),ne.pixelStorei(ne.UNPACK_SKIP_PIXELS,L.min.x),ne.pixelStorei(ne.UNPACK_SKIP_ROWS,L.min.y),ne.pixelStorei(ne.UNPACK_SKIP_IMAGES,L.min.z),se.isDataTexture||se.isData3DTexture?ne.texSubImage3D(bt,ie,J.x,J.y,J.z,Xe,Fe,Ke,St,xt,qt.data):se.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),ne.compressedTexSubImage3D(bt,ie,J.x,J.y,J.z,Xe,Fe,Ke,St,qt.data)):ne.texSubImage3D(bt,ie,J.x,J.y,J.z,Xe,Fe,Ke,St,xt,qt),ne.pixelStorei(ne.UNPACK_ROW_LENGTH,At),ne.pixelStorei(ne.UNPACK_IMAGE_HEIGHT,cn),ne.pixelStorei(ne.UNPACK_SKIP_PIXELS,Qt),ne.pixelStorei(ne.UNPACK_SKIP_ROWS,jt),ne.pixelStorei(ne.UNPACK_SKIP_IMAGES,gn),ie===0&&ae.generateMipmaps&&ne.generateMipmap(bt),nt.unbindTexture()},this.initTexture=function(L){L.isCubeTexture?F.setTextureCube(L,0):L.isData3DTexture?F.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?F.setTexture2DArray(L,0):F.setTexture2D(L,0),nt.unbindTexture()},this.resetState=function(){B=0,U=0,R=null,nt.reset(),yt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return qi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===rh?"display-p3":"srgb",t.unpackColorSpace=Kt.workingColorSpace===Nc?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===fn?Xr:Vp}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===Xr?fn:bn}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}},zu=class extends jr{};zu.prototype.isWebGL1Renderer=!0;var zs=class extends pn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}},Hs=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Su,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=bi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=bi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=bi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Bn=new V,Zr=class i{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Bn.fromBufferAttribute(this,t),Bn.applyMatrix4(e),this.setXYZ(t,Bn.x,Bn.y,Bn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Bn.fromBufferAttribute(this,t),Bn.applyNormalMatrix(e),this.setXYZ(t,Bn.x,Bn.y,Bn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Bn.fromBufferAttribute(this,t),Bn.transformDirection(e),this.setXYZ(t,Bn.x,Bn.y,Bn.z);return this}setX(e,t){return this.normalized&&(t=en(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=en(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=en(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=en(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Ci(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Ci(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Ci(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Ci(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=en(t,this.array),n=en(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=en(t,this.array),n=en(n,this.array),r=en(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=en(t,this.array),n=en(n,this.array),r=en(r,this.array),s=en(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new xn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Vo=class extends Yn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ut(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ws,Eo=new V,Es=new V,As=new V,Ts=new Rt,Ao=new Rt,em=new Nt,Ga=new V,To=new V,Wa=new V,lp=new Rt,du=new Rt,up=new Rt,mc=class extends pn{constructor(e=new Vo){if(super(),this.isSprite=!0,this.type="Sprite",ws===void 0){ws=new En;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Hs(t,5);ws.setIndex([0,1,2,0,2,3]),ws.setAttribute("position",new Zr(n,3,0,!1)),ws.setAttribute("uv",new Zr(n,2,3,!1))}this.geometry=ws,this.material=e,this.center=new Rt(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Es.setFromMatrixScale(this.matrixWorld),em.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),As.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Es.multiplyScalar(-As.z);let n=this.material.rotation,r,s;n!==0&&(s=Math.cos(n),r=Math.sin(n));let o=this.center;Xa(Ga.set(-.5,-.5,0),As,o,Es,r,s),Xa(To.set(.5,-.5,0),As,o,Es,r,s),Xa(Wa.set(.5,.5,0),As,o,Es,r,s),lp.set(0,0),du.set(1,0),up.set(1,1);let a=e.ray.intersectTriangle(Ga,To,Wa,!1,Eo);if(a===null&&(Xa(To.set(-.5,.5,0),As,o,Es,r,s),du.set(0,1),a=e.ray.intersectTriangle(Ga,Wa,To,!1,Eo),a===null))return;let c=e.ray.origin.distanceTo(Eo);c<e.near||c>e.far||t.push({distance:c,point:Eo.clone(),uv:Vr.getInterpolation(Eo,Ga,To,Wa,lp,du,up,new Rt),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Xa(i,e,t,n,r,s){Ts.subVectors(i,t).addScalar(.5).multiply(n),r!==void 0?(Ao.x=s*Ts.x-r*Ts.y,Ao.y=r*Ts.x+s*Ts.y):Ao.copy(Ts),i.copy(e),i.x+=Ao.x,i.y+=Ao.y,i.applyMatrix4(em)}var hp=new V,fp=new nn,dp=new nn,IS=new V,pp=new Nt,qa=new V,pu=new ni,mp=new Nt,mu=new Yr,gc=class extends dn{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Yf,this.bindMatrix=new Nt,this.bindMatrixInverse=new Nt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Kn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,qa),this.boundingBox.expandByPoint(qa)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ni),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,qa),this.boundingSphere.expandByPoint(qa)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),pu.copy(this.boundingSphere),pu.applyMatrix4(r),e.ray.intersectsSphere(pu)!==!1&&(mp.copy(r).invert(),mu.copy(e.ray).applyMatrix4(mp),!(this.boundingBox!==null&&mu.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,mu)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new nn,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Yf?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===sy?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;fp.fromBufferAttribute(r.attributes.skinIndex,e),dp.fromBufferAttribute(r.attributes.skinWeight,e),hp.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let s=0;s<4;s++){let o=dp.getComponent(s);if(o!==0){let a=fp.getComponent(s);pp.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(IS.copy(hp).applyMatrix4(pp),o)}}return t.applyMatrix4(this.bindMatrixInverse)}boneTransform(e,t){return console.warn("THREE.SkinnedMesh: .boneTransform() was renamed to .applyBoneTransform() in r151."),this.applyBoneTransform(e,t)}},Go=class extends pn{constructor(){super(),this.isBone=!0,this.type="Bone"}},Hu=class extends Pn{constructor(e=null,t=1,n=1,r,s,o,a,c,u=_n,f=_n,d,m){super(null,o,a,c,u,f,r,s,d,m),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},gp=new Nt,LS=new Nt,vc=class i{constructor(e=[],t=[]){this.uuid=bi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,r=this.bones.length;n<r;n++)this.boneInverses.push(new Nt)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Nt;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let s=0,o=e.length;s<o;s++){let a=e[s]?e[s].matrixWorld:LS;gp.multiplyMatrices(a,t[s]),gp.toArray(n,s*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Hu(t,e,e,ai,Xi);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let r=this.bones[t];if(r.name===e)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let s=e.bones[n],o=t[s];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),o=new Go),this.bones.push(o),this.boneInverses.push(new Nt().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,s=t.length;r<s;r++){let o=t[r];e.bones.push(o.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},Jr=class extends xn{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Rs=new Nt,vp=new Nt,Ka=[],yp=new Kn,DS=new Nt,Ro=new dn,Co=new ni,$r=class extends dn{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Jr(new Float32Array(n*16),16),this.instanceColor=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,DS)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Kn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Rs),yp.copy(e.boundingBox).applyMatrix4(Rs),this.boundingBox.union(yp)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ni),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Rs),Co.copy(e.boundingSphere).applyMatrix4(Rs),this.boundingSphere.union(Co)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}raycast(e,t){let n=this.matrixWorld,r=this.count;if(Ro.geometry=this.geometry,Ro.material=this.material,Ro.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Co.copy(this.boundingSphere),Co.applyMatrix4(n),e.ray.intersectsSphere(Co)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Rs),vp.multiplyMatrices(n,Rs),Ro.matrixWorld=vp,Ro.raycast(e,Ka);for(let o=0,a=Ka.length;o<a;o++){let c=Ka[o];c.instanceId=s,c.object=this,t.push(c)}Ka.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Jr(new Float32Array(this.instanceMatrix.count*3),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var Vs=class extends Yn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ut(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},_p=new V,xp=new V,bp=new Nt,gu=new Yr,Ya=new ni,Gs=class extends pn{constructor(e=new En,t=new Vs){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let r=1,s=t.count;r<s;r++)_p.fromBufferAttribute(t,r-1),xp.fromBufferAttribute(t,r),n[r]=n[r-1],n[r]+=_p.distanceTo(xp);e.setAttribute("lineDistance",new an(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ya.copy(n.boundingSphere),Ya.applyMatrix4(r),Ya.radius+=s,e.ray.intersectsSphere(Ya)===!1)return;bp.copy(r).invert(),gu.copy(e.ray).applyMatrix4(bp);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,u=new V,f=new V,d=new V,m=new V,v=this.isLineSegments?2:1,b=n.index,y=n.attributes.position;if(b!==null){let g=Math.max(0,o.start),E=Math.min(b.count,o.start+o.count);for(let S=g,C=E-1;S<C;S+=v){let B=b.getX(S),U=b.getX(S+1);if(u.fromBufferAttribute(y,B),f.fromBufferAttribute(y,U),gu.distanceSqToSegment(u,f,m,d)>c)continue;m.applyMatrix4(this.matrixWorld);let z=e.ray.origin.distanceTo(m);z<e.near||z>e.far||t.push({distance:z,point:d.clone().applyMatrix4(this.matrixWorld),index:S,face:null,faceIndex:null,object:this})}}else{let g=Math.max(0,o.start),E=Math.min(y.count,o.start+o.count);for(let S=g,C=E-1;S<C;S+=v){if(u.fromBufferAttribute(y,S),f.fromBufferAttribute(y,S+1),gu.distanceSqToSegment(u,f,m,d)>c)continue;m.applyMatrix4(this.matrixWorld);let U=e.ray.origin.distanceTo(m);U<e.near||U>e.far||t.push({distance:U,point:d.clone().applyMatrix4(this.matrixWorld),index:S,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}},Mp=new V,Sp=new V,Wo=class extends Gs{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let r=0,s=t.count;r<s;r+=2)Mp.fromBufferAttribute(t,r),Sp.fromBufferAttribute(t,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+Mp.distanceTo(Sp);e.setAttribute("lineDistance",new an(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},yc=class extends Gs{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Xo=class extends Yn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ut(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},wp=new Nt,Vu=new Yr,ja=new ni,Za=new V,_c=class extends pn{constructor(e=new En,t=new Xo){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ja.copy(n.boundingSphere),ja.applyMatrix4(r),ja.radius+=s,e.ray.intersectsSphere(ja)===!1)return;wp.copy(r).invert(),Vu.copy(e.ray).applyMatrix4(wp);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,u=n.index,d=n.attributes.position;if(u!==null){let m=Math.max(0,o.start),v=Math.min(u.count,o.start+o.count);for(let b=m,x=v;b<x;b++){let y=u.getX(b);Za.fromBufferAttribute(d,y),Ep(Za,y,c,r,e,t,this)}}else{let m=Math.max(0,o.start),v=Math.min(d.count,o.start+o.count);for(let b=m,x=v;b<x;b++)Za.fromBufferAttribute(d,b),Ep(Za,b,c,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Ep(i,e,t,n,r,s,o){let a=Vu.distanceSqToPoint(i);if(a<t){let c=new V;Vu.closestPointToPoint(i,c),c.applyMatrix4(n);let u=r.ray.origin.distanceTo(c);if(u<r.near||u>r.far)return;s.push({distance:u,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,object:o})}}var xc=class extends Pn{constructor(e,t,n,r,s,o,a,c,u){super(e,t,n,r,s,o,a,c,u),this.isCanvasTexture=!0,this.needsUpdate=!0}};var bc=class i extends En{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let s=[],o=[],a=[],c=[],u=new V,f=new Rt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let d=0,m=3;d<=t;d++,m+=3){let v=n+d/t*r;u.x=e*Math.cos(v),u.y=e*Math.sin(v),o.push(u.x,u.y,u.z),a.push(0,0,1),f.x=(o[m]/e+1)/2,f.y=(o[m+1]/e+1)/2,c.push(f.x,f.y)}for(let d=1;d<=t;d++)s.push(d,d+1,0);this.setIndex(s),this.setAttribute("position",new an(o,3)),this.setAttribute("normal",new an(a,3)),this.setAttribute("uv",new an(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Mc=class i extends En{constructor(e=1,t=1,n=1,r=32,s=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:c};let u=this;r=Math.floor(r),s=Math.floor(s);let f=[],d=[],m=[],v=[],b=0,x=[],y=n/2,g=0;E(),o===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(f),this.setAttribute("position",new an(d,3)),this.setAttribute("normal",new an(m,3)),this.setAttribute("uv",new an(v,2));function E(){let C=new V,B=new V,U=0,R=(t-e)/n;for(let z=0;z<=s;z++){let A=[],P=z/s,X=P*(t-e)+e;for(let re=0;re<=r;re++){let we=re/r,G=we*c+a,$=Math.sin(G),Z=Math.cos(G);B.x=X*$,B.y=-P*n+y,B.z=X*Z,d.push(B.x,B.y,B.z),C.set($,R,Z).normalize(),m.push(C.x,C.y,C.z),v.push(we,1-P),A.push(b++)}x.push(A)}for(let z=0;z<r;z++)for(let A=0;A<s;A++){let P=x[A][z],X=x[A+1][z],re=x[A+1][z+1],we=x[A][z+1];f.push(P,X,we),f.push(X,re,we),U+=6}u.addGroup(g,U,0),g+=U}function S(C){let B=b,U=new Rt,R=new V,z=0,A=C===!0?e:t,P=C===!0?1:-1;for(let re=1;re<=r;re++)d.push(0,y*P,0),m.push(0,P,0),v.push(.5,.5),b++;let X=b;for(let re=0;re<=r;re++){let G=re/r*c+a,$=Math.cos(G),Z=Math.sin(G);R.x=A*Z,R.y=y*P,R.z=A*$,d.push(R.x,R.y,R.z),m.push(0,P,0),U.x=$*.5+.5,U.y=Z*.5*P+.5,v.push(U.x,U.y),b++}for(let re=0;re<r;re++){let we=B+re,G=X+re;C===!0?f.push(G,G+1,we):f.push(G+1,G,we),z+=3}u.addGroup(g,z,C===!0?1:2),g+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Sc=class i extends En{constructor(e=.5,t=1,n=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:s,thetaLength:o},n=Math.max(3,n),r=Math.max(1,r);let a=[],c=[],u=[],f=[],d=e,m=(t-e)/r,v=new V,b=new Rt;for(let x=0;x<=r;x++){for(let y=0;y<=n;y++){let g=s+y/n*o;v.x=d*Math.cos(g),v.y=d*Math.sin(g),c.push(v.x,v.y,v.z),u.push(0,0,1),b.x=(v.x/t+1)/2,b.y=(v.y/t+1)/2,f.push(b.x,b.y)}d+=m}for(let x=0;x<r;x++){let y=x*(n+1);for(let g=0;g<n;g++){let E=g+y,S=E,C=E+n+1,B=E+n+2,U=E+1;a.push(S,C,U),a.push(C,B,U)}}this.setIndex(a),this.setAttribute("position",new an(c,3)),this.setAttribute("normal",new an(u,3)),this.setAttribute("uv",new an(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var wc=class i extends En{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),u=0,f=[],d=new V,m=new V,v=[],b=[],x=[],y=[];for(let g=0;g<=n;g++){let E=[],S=g/n,C=0;g===0&&o===0?C=.5/t:g===n&&c===Math.PI&&(C=-.5/t);for(let B=0;B<=t;B++){let U=B/t;d.x=-e*Math.cos(r+U*s)*Math.sin(o+S*a),d.y=e*Math.cos(o+S*a),d.z=e*Math.sin(r+U*s)*Math.sin(o+S*a),b.push(d.x,d.y,d.z),m.copy(d).normalize(),x.push(m.x,m.y,m.z),y.push(U+C,1-S),E.push(u++)}f.push(E)}for(let g=0;g<n;g++)for(let E=0;E<t;E++){let S=f[g][E+1],C=f[g][E],B=f[g+1][E],U=f[g+1][E+1];(g!==0||o>0)&&v.push(S,C,U),(g!==n-1||c<Math.PI)&&v.push(C,B,U)}this.setIndex(v),this.setAttribute("position",new an(b,3)),this.setAttribute("normal",new an(x,3)),this.setAttribute("uv",new an(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Si=class extends Yn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new ut(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ut(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Gp,this.normalScale=new Rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ui=class extends Si{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Rt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return On(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ut(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ut(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ut(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function Ja(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function NS(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function OS(i){function e(r,s){return i[r]-i[s]}let t=i.length,n=new Array(t);for(let r=0;r!==t;++r)n[r]=r;return n.sort(e),n}function Ap(i,e,t){let n=i.length,r=new i.constructor(n);for(let s=0,o=0;o!==n;++s){let a=t[s]*e;for(let c=0;c!==e;++c)r[o++]=i[a+c]}return r}function tm(i,e,t,n){let r=1,s=i[0];for(;s!==void 0&&s[n]===void 0;)s=i[r++];if(s===void 0)return;let o=s[n];if(o!==void 0)if(Array.isArray(o))do o=s[n],o!==void 0&&(e.push(s.time),t.push.apply(t,o)),s=i[r++];while(s!==void 0);else if(o.toArray!==void 0)do o=s[n],o!==void 0&&(e.push(s.time),o.toArray(t,t.length)),s=i[r++];while(s!==void 0);else do o=s[n],o!==void 0&&(e.push(s.time),t.push(o)),s=i[r++];while(s!==void 0)}var yr=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];n:{e:{let o;t:{i:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=r,r=t[++n],e<r)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(n=2,s=a);for(let c=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(r=s,s=t[--n-1],e>=s)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=n[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Gu=class extends yr{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:xd,endingEnd:xd}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],c=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case bd:s=e,a=2*t-n;break;case Md:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case bd:o=e,c=2*n-t;break;case Md:o=1,c=n+r[1]-r[0];break;default:o=e-1,c=t}let u=(n-t)*.5,f=this.valueSize;this._weightPrev=u/(t-a),this._weightNext=u/(c-n),this._offsetPrev=s*f,this._offsetNext=o*f}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,u=c-a,f=this._offsetPrev,d=this._offsetNext,m=this._weightPrev,v=this._weightNext,b=(n-t)/(r-t),x=b*b,y=x*b,g=-m*y+2*m*x-m*b,E=(1+m)*y+(-1.5-2*m)*x+(-.5+m)*b+1,S=(-1-v)*y+(1.5+v)*x+.5*b,C=v*y-v*x;for(let B=0;B!==a;++B)s[B]=g*o[f+B]+E*o[u+B]+S*o[c+B]+C*o[d+B];return s}},Wu=class extends yr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,u=c-a,f=(n-t)/(r-t),d=1-f;for(let m=0;m!==a;++m)s[m]=o[u+m]*d+o[c+m]*f;return s}},Xu=class extends yr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},hi=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ja(t,this.TimeBufferType),this.values=Ja(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ja(e.times,Array),values:Ja(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Xu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Wu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Gu(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Fs:t=this.InterpolantFactoryMethodDiscrete;break;case Kr:t=this.InterpolantFactoryMethodLinear;break;case Wl:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Fs;case this.InterpolantFactoryMethodLinear:return Kr;case this.InterpolantFactoryMethodSmooth:return Wl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,s=0,o=r-1;for(;s!==r&&n[s]<e;)++s;for(;o!==-1&&n[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(r!==void 0&&NS(r))for(let a=0,c=r.length;a!==c;++a){let u=r[a];if(isNaN(u)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,u),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Wl,s=e.length-1,o=1;for(let a=1;a<s;++a){let c=!1,u=e[a],f=e[a+1];if(u!==f&&(a!==1||u!==e[0]))if(r)c=!0;else{let d=a*n,m=d-n,v=d+n;for(let b=0;b!==n;++b){let x=t[d+b];if(x!==t[m+b]||x!==t[v+b]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let d=a*n,m=o*n;for(let v=0;v!==n;++v)t[m+v]=t[d+v]}++o}}if(s>0){e[o]=e[s];for(let a=s*n,c=o*n,u=0;u!==n;++u)t[c+u]=t[a+u];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};hi.prototype.TimeBufferType=Float32Array;hi.prototype.ValueBufferType=Float32Array;hi.prototype.DefaultInterpolation=Kr;var _r=class extends hi{};_r.prototype.ValueTypeName="bool";_r.prototype.ValueBufferType=Array;_r.prototype.DefaultInterpolation=Fs;_r.prototype.InterpolantFactoryMethodLinear=void 0;_r.prototype.InterpolantFactoryMethodSmooth=void 0;var Ec=class extends hi{};Ec.prototype.ValueTypeName="color";var ji=class extends hi{};ji.prototype.ValueTypeName="number";var qu=class extends yr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(r-t),u=e*a;for(let f=u+a;u!==f;u+=4)Mi.slerpFlat(s,0,o,u-a,o,u,c);return s}},Di=class extends hi{InterpolantFactoryMethodLinear(e){return new qu(this.times,this.values,this.getValueSize(),e)}};Di.prototype.ValueTypeName="quaternion";Di.prototype.DefaultInterpolation=Kr;Di.prototype.InterpolantFactoryMethodSmooth=void 0;var xr=class extends hi{};xr.prototype.ValueTypeName="string";xr.prototype.ValueBufferType=Array;xr.prototype.DefaultInterpolation=Fs;xr.prototype.InterpolantFactoryMethodLinear=void 0;xr.prototype.InterpolantFactoryMethodSmooth=void 0;var Zi=class extends hi{};Zi.prototype.ValueTypeName="vector";var Ac=class{constructor(e,t=-1,n,r=py){this.name=e,this.tracks=n,this.duration=t,this.blendMode=r,this.uuid=bi(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,r=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(FS(n[o]).scale(r));let s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s}static toJSON(e){let t=[],n=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let s=0,o=n.length;s!==o;++s)t.push(hi.toJSON(n[s]));return r}static CreateFromMorphTargetSequence(e,t,n,r){let s=t.length,o=[];for(let a=0;a<s;a++){let c=[],u=[];c.push((a+s-1)%s,a,(a+1)%s),u.push(0,1,0);let f=OS(c);c=Ap(c,1,f),u=Ap(u,1,f),!r&&c[0]===0&&(c.push(s),u.push(u[0])),o.push(new ji(".morphTargetInfluences["+t[a].name+"]",c,u).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let r=e;n=r.geometry&&r.geometry.animations||r.animations}for(let r=0;r<n.length;r++)if(n[r].name===t)return n[r];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let r={},s=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){let u=e[a],f=u.name.match(s);if(f&&f.length>1){let d=f[1],m=r[d];m||(r[d]=m=[]),m.push(u)}}let o=[];for(let a in r)o.push(this.CreateFromMorphTargetSequence(a,r[a],t,n));return o}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(d,m,v,b,x){if(v.length!==0){let y=[],g=[];tm(v,y,g,b),y.length!==0&&x.push(new d(m,y,g))}},r=[],s=e.name||"default",o=e.fps||30,a=e.blendMode,c=e.length||-1,u=e.hierarchy||[];for(let d=0;d<u.length;d++){let m=u[d].keys;if(!(!m||m.length===0))if(m[0].morphTargets){let v={},b;for(b=0;b<m.length;b++)if(m[b].morphTargets)for(let x=0;x<m[b].morphTargets.length;x++)v[m[b].morphTargets[x]]=-1;for(let x in v){let y=[],g=[];for(let E=0;E!==m[b].morphTargets.length;++E){let S=m[b];y.push(S.time),g.push(S.morphTarget===x?1:0)}r.push(new ji(".morphTargetInfluence["+x+"]",y,g))}c=v.length*o}else{let v=".bones["+t[d].name+"]";n(Zi,v+".position",m,"pos",r),n(Di,v+".quaternion",m,"rot",r),n(Zi,v+".scale",m,"scl",r)}}return r.length===0?null:new this(s,c,r,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,r=e.length;n!==r;++n){let s=this.tracks[n];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function US(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ji;case"vector":case"vector2":case"vector3":case"vector4":return Zi;case"color":return Ec;case"quaternion":return Di;case"bool":case"boolean":return _r;case"string":return xr}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function FS(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=US(i.type);if(i.times===void 0){let t=[],n=[];tm(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}var fr={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Ku=class{constructor(e,t,n){let r=this,s=!1,o=0,a=0,c,u=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(f){a++,s===!1&&r.onStart!==void 0&&r.onStart(f,o,a),s=!0},this.itemEnd=function(f){o++,r.onProgress!==void 0&&r.onProgress(f,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(f){r.onError!==void 0&&r.onError(f)},this.resolveURL=function(f){return c?c(f):f},this.setURLModifier=function(f){return c=f,this},this.addHandler=function(f,d){return u.push(f,d),this},this.removeHandler=function(f){let d=u.indexOf(f);return d!==-1&&u.splice(d,2),this},this.getHandler=function(f){for(let d=0,m=u.length;d<m;d+=2){let v=u[d],b=u[d+1];if(v.global&&(v.lastIndex=0),v.test(f))return b}return null}}},BS=new Ku,Ji=class{constructor(e){this.manager=e!==void 0?e:BS,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Ji.DEFAULT_MATERIAL_NAME="__DEFAULT";var Gi={},Yu=class extends Error{constructor(e,t){super(e),this.response=t}},qo=class extends Ji{constructor(e){super(e)}load(e,t,n,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=fr.get(e);if(s!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0),s;if(Gi[e]!==void 0){Gi[e].push({onLoad:t,onProgress:n,onError:r});return}Gi[e]=[],Gi[e].push({onLoad:t,onProgress:n,onError:r});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,c=this.responseType;fetch(o).then(u=>{if(u.status===200||u.status===0){if(u.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||u.body===void 0||u.body.getReader===void 0)return u;let f=Gi[e],d=u.body.getReader(),m=u.headers.get("Content-Length")||u.headers.get("X-File-Size"),v=m?parseInt(m):0,b=v!==0,x=0,y=new ReadableStream({start(g){E();function E(){d.read().then(({done:S,value:C})=>{if(S)g.close();else{x+=C.byteLength;let B=new ProgressEvent("progress",{lengthComputable:b,loaded:x,total:v});for(let U=0,R=f.length;U<R;U++){let z=f[U];z.onProgress&&z.onProgress(B)}g.enqueue(C),E()}})}}});return new Response(y)}else throw new Yu(`fetch for "${u.url}" responded with ${u.status}: ${u.statusText}`,u)}).then(u=>{switch(c){case"arraybuffer":return u.arrayBuffer();case"blob":return u.blob();case"document":return u.text().then(f=>new DOMParser().parseFromString(f,a));case"json":return u.json();default:if(a===void 0)return u.text();{let d=/charset="?([^;"\s]*)"?/i.exec(a),m=d&&d[1]?d[1].toLowerCase():void 0,v=new TextDecoder(m);return u.arrayBuffer().then(b=>v.decode(b))}}}).then(u=>{fr.add(e,u);let f=Gi[e];delete Gi[e];for(let d=0,m=f.length;d<m;d++){let v=f[d];v.onLoad&&v.onLoad(u)}}).catch(u=>{let f=Gi[e];if(f===void 0)throw this.manager.itemError(e),u;delete Gi[e];for(let d=0,m=f.length;d<m;d++){let v=f[d];v.onError&&v.onError(u)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var ju=class extends Ji{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=fr.get(e);if(o!==void 0)return s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0),o;let a=Bo("img");function c(){f(),fr.add(e,this),t&&t(this),s.manager.itemEnd(e)}function u(d){f(),r&&r(d),s.manager.itemError(e),s.manager.itemEnd(e)}function f(){a.removeEventListener("load",c,!1),a.removeEventListener("error",u,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",u,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),s.manager.itemStart(e),a.src=e,a}};var Tc=class extends Ji{constructor(e){super(e)}load(e,t,n,r){let s=new Pn,o=new ju(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){s.image=a,s.needsUpdate=!0,t!==void 0&&t(s)},n,r),s}},Ws=class extends pn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ut(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}};var vu=new Nt,Tp=new V,Rp=new V,Ko=class{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Rt(512,512),this.map=null,this.mapPass=null,this.matrix=new Nt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new zo,this._frameExtents=new Rt(1,1),this._viewportCount=1,this._viewports=[new nn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Tp.setFromMatrixPosition(e.matrixWorld),t.position.copy(Tp),Rp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Rp),t.updateMatrixWorld(),vu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(vu),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(vu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Zu=class extends Ko{constructor(){super(new Cn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=Bs*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height,s=e.distance||t.far;(n!==t.fov||r!==t.aspect||s!==t.far)&&(t.fov=n,t.aspect=r,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Rc=class extends Ws{constructor(e,t,n=0,r=Math.PI/3,s=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(pn.DEFAULT_UP),this.updateMatrix(),this.target=new pn,this.distance=n,this.angle=r,this.penumbra=s,this.decay=o,this.map=null,this.shadow=new Zu}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Cp=new Nt,Po=new V,yu=new V,Ju=class extends Ko{constructor(){super(new Cn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Rt(4,2),this._viewportCount=6,this._viewports=[new nn(2,1,1,1),new nn(0,1,1,1),new nn(3,1,1,1),new nn(1,1,1,1),new nn(3,0,1,1),new nn(1,0,1,1)],this._cubeDirections=[new V(1,0,0),new V(-1,0,0),new V(0,0,1),new V(0,0,-1),new V(0,1,0),new V(0,-1,0)],this._cubeUps=[new V(0,1,0),new V(0,1,0),new V(0,1,0),new V(0,1,0),new V(0,0,1),new V(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,r=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),Po.setFromMatrixPosition(e.matrixWorld),n.position.copy(Po),yu.copy(n.position),yu.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(yu),n.updateMatrixWorld(),r.makeTranslation(-Po.x,-Po.y,-Po.z),Cp.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Cp)}},Cc=class extends Ws{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new Ju}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},$u=class extends Ko{constructor(){super(new Li(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},br=class extends Ws{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(pn.DEFAULT_UP),this.updateMatrix(),this.target=new pn,this.shadow=new $u}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Xs=class extends Ws{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}};var Mr=class{static decodeText(e){if(typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,r=e.length;n<r;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Pc=class extends Ji{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=fr.get(e);if(o!==void 0){if(s.manager.itemStart(e),o.then){o.then(u=>{t&&t(u),s.manager.itemEnd(e)}).catch(u=>{r&&r(u)});return}return setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;let c=fetch(e,a).then(function(u){return u.blob()}).then(function(u){return createImageBitmap(u,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(u){return fr.add(e,u),t&&t(u),s.manager.itemEnd(e),u}).catch(function(u){r&&r(u),fr.remove(e),s.manager.itemError(e),s.manager.itemEnd(e)});fr.add(e,c),s.manager.itemStart(e)}};var ah="\\[\\]\\.:\\/",kS=new RegExp("["+ah+"]","g"),ch="[^"+ah+"]",zS="[^"+ah.replace("\\.","")+"]",HS=/((?:WC+[\/:])*)/.source.replace("WC",ch),VS=/(WCOD+)?/.source.replace("WCOD",zS),GS=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ch),WS=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ch),XS=new RegExp("^"+HS+VS+GS+WS+"$"),qS=["material","materials","bones","map"],Qu=class{constructor(e,t,n){let r=n||on.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},on=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(kS,"")}static parseTrackName(e){let t=XS.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);qS.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let u=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let f=0;f<e.length;f++)if(e[f].name===u){u=f;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(u!==void 0){if(e[u]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[u]}}let o=e[r];if(o===void 0){let u=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+u+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};on.Composite=Qu;on.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};on.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};on.prototype.GetterByBindingType=[on.prototype._getValue_direct,on.prototype._getValue_array,on.prototype._getValue_arrayElement,on.prototype._getValue_toArray];on.prototype.SetterByBindingTypeAndVersioning=[[on.prototype._setValue_direct,on.prototype._setValue_direct_setNeedsUpdate,on.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[on.prototype._setValue_array,on.prototype._setValue_array_setNeedsUpdate,on.prototype._setValue_array_setMatrixWorldNeedsUpdate],[on.prototype._setValue_arrayElement,on.prototype._setValue_arrayElement_setNeedsUpdate,on.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[on.prototype._setValue_fromArray,on.prototype._setValue_fromArray_setNeedsUpdate,on.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var aE=new Float32Array(1);var Ic=class{constructor(e,t,n=0,r=1/0){this.ray=new Yr(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new ko,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}intersectObject(e,t=!0,n=[]){return eh(e,this,n,t),n.sort(Pp),n}intersectObjects(e,t=!0,n=[]){for(let r=0,s=e.length;r<s;r++)eh(e[r],this,n,t);return n.sort(Pp),n}};function Pp(i,e){return i.distance-e.distance}function eh(i,e,t,n){if(i.layers.test(e.layers)&&i.raycast(e,t),n===!0){let r=i.children;for(let s=0,o=r.length;s<o;s++)eh(r[s],e,t,!0)}}var Yo=class extends Wo{constructor(e=10,t=10,n=4473924,r=8947848){n=new ut(n),r=new ut(r);let s=t/2,o=e/t,a=e/2,c=[],u=[];for(let m=0,v=0,b=-a;m<=t;m++,b+=o){c.push(-a,0,b,a,0,b),c.push(b,0,-a,b,0,a);let x=m===s?n:r;x.toArray(u,v),v+=3,x.toArray(u,v),v+=3,x.toArray(u,v),v+=3,x.toArray(u,v),v+=3}let f=new En;f.setAttribute("position",new an(c,3)),f.setAttribute("color",new an(u,3));let d=new Vs({vertexColors:!0,toneMapped:!1});super(f,d),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="160");_e();xe();var Jc=Bf(og(),1);_e();xe();var dw=["sit","sleep","read","water","call","wash","eat"],Vn=16,wi=28,ag=i=>Array.isArray(i)&&i.length===2&&i.every(Number.isInteger),Yc=i=>typeof i=="string"&&i.trim().length>0;function jc(i){let e=new Set,t=[];for(let n of[...i].sort((r,s)=>+!!s.position-+!!r.position)){let{id:r,name:s,price:o,size:a,position:c,model:u,color:f,interactions:d}=n,m=S=>{throw Error(String(r)+": invalid "+S)};(!Yc(r)||!/^[a-z][a-z0-9_-]*$/.test(r)||e.has(r))&&m("or duplicate id"),e.add(r),(!Yc(s)||!Number.isFinite(o)||o<0)&&m("name/price"),(!ag(a)||a.some(S=>S<1||S>Vn-2))&&m("size"),c!==void 0&&!ag(c)&&m("position"),f!==void 0&&!/^#[0-9a-f]{6}$/i.test(f)&&m("color"),u!==void 0&&(!Yc(u)||!/^(?:[a-z][a-z0-9_-]*|(?:models\/)?[\w-]+\.glb)$/.test(u))&&m("model"),Array.isArray(d)||m("interactions");for(let S of d){(!Yc(S.action)||!Number.isFinite(S.duration)||S.duration<=0)&&m("action/duration");for(let[C,B]of Object.entries(S)){if(C==="animation"){dw.includes(B)||m("animation");continue}C==="action"||C==="duration"||(![...Wn,"happiness"].includes(C)||!Number.isFinite(B))&&m(C)}}let[v,b]=a,x=([S,C])=>S>=0&&C>=0&&S+v<=Vn&&C+b<=Vn&&(S>0||C>0)&&!t.some(B=>S<B.x+B.w&&S+v>B.x&&C<B.z+B.d&&C+b>B.z),y=[];for(let S=1;S<Vn-b;S++)for(let C=1;C<Vn-v;C++)y.push([C,S]);let[g,E]=c??y.find(x)??m("placement");x([g,E])||m("position or overlap"),t.push({data:n,x:g,z:E,w:v,d:b})}return t}_e();xe();_e();xe();function An(i,e,t){return`${i}:${e},${t}`}function Gn(i){let e=/^([hv]):(-?\d+),(-?\d+)$/.exec(i);if(e)return{kind:e[1],x:Number(e[2]),z:Number(e[3])}}function Qr(i,e){let t=new Set;for(let n=0;n<i;n++)t.add(An("h",n,-1)),t.add(An("h",n,e-1));for(let n=0;n<e;n++)t.add(An("v",-1,n)),t.add(An("v",i-1,n));return t}function Ni(i,e,t){let n=Gn(i);if(!n)return!1;let{kind:r,x:s,z:o}=n;return r==="h"?o<0||o>=t-1:s<0||s>=e-1}function cg(i,e,t){let n=Qr(e,t);for(let r of i){let[s,o]=r.split(",").map(Number);!Number.isInteger(s)||!Number.isInteger(o)||s<0||o<0||s>=e||o>=t||s===0||o===0||s===e-1||o===t-1||(o>0&&n.add(An("h",s,o-1)),o<t-1&&n.add(An("h",s,o)),s>0&&n.add(An("v",s-1,o)),s<e-1&&n.add(An("v",s,o)))}return n}function lg(i){for(let e of i){if(typeof e!="string"||Gn(e))return!1;if(/^\d+,\d+$/.test(e))return!0}return!1}function ug(i,e,t,n,r){let[s,o]=t,a=n-(s+.5),c=r-(o+.5);if(Math.abs(a)>Math.abs(c)){let m=a>0?s:s-1;if(m>=-1&&m<i-1)return An("v",m,o)}let f=c>0?o:o-1;return An("h",s,Math.min(e-1,Math.max(-1,f)))}function hg(i,e,t,n){let r=Gn(t),s=Gn(n);if(!r||!s||r.kind!==s.kind)return[t];let o=[];if(r.kind==="h"){let f=r.z;if(f<-1||f>=e-1)return[t];let d=Math.min(r.x,s.x),m=Math.max(r.x,s.x);for(let v=d;v<=m&&v<i;v++)o.push(An("h",v,f));return o.length?o:[t]}let a=r.x;if(a<-1||a>=i-1)return[t];let c=Math.min(r.z,s.z),u=Math.max(r.z,s.z);for(let f=c;f<=u&&f<e;f++)o.push(An("v",a,f));return o.length?o:[t]}function fg(i,e){return{edges:Qr(i,e),openings:[]}}function dg(i,e,t,n){let r=Array.isArray(i)?i.filter(a=>typeof a=="string"):[],s;if(!r.length)s=Qr(t,n);else if(lg(r))s=cg(r,t,n);else{s=new Set;for(let a of r)Gn(a)&&s.add(a);if(!s.size)s=Qr(t,n);else for(let a of Qr(t,n))s.add(a)}let o=[];if(Array.isArray(e))for(let a of e){let c=a,u=c.kind;if(u!=="window"&&u!=="door")continue;let f;typeof c.edge=="string"?f=Gn(c.edge)?c.edge:void 0:typeof c.x=="number"&&typeof c.z=="number"&&(f=An("h",c.x,c.z)),!(!f||!Gn(f))&&Ni(f,t,n)&&o.push({edge:f,kind:u})}return{edges:s,openings:o}}function Zc(i,e){return i.find(t=>t.edge===e)}function pw(i,e,t){return Zc(e,t)?.kind==="door"?!1:i.has(t)}function Qo(i,e,t,n,r){let[s,o]=i,[a,c]=e,u=a-s,f=c-o;if(Math.abs(u)+Math.abs(f)!==1)return!1;let d;return u===1?d=An("v",s,o):u===-1?d=An("v",a,c):f===1?d=An("h",s,o):d=An("h",s,c),!pw(r.edges,r.openings,d)}function pg(i,e,t,n){return!Gn(e)||Ni(e,t,n)?!1:i.edges.has(e)?(i.edges.delete(e),i.openings=i.openings.filter(r=>r.edge!==e),!0):(i.edges.add(e),!0)}function yh(i,e,t,n,r){return!Gn(e)||!Ni(e,n,r)?!1:(i.edges.add(e),i.openings=i.openings.filter(s=>s.edge!==e),t==="door"&&i.edges.delete(e),i.openings.push({edge:e,kind:t}),!0)}function mw(i,e,t,n,r){if(n<=e&&r<=t)return!1;for(let s of Qr(n,r))i.edges.add(s);return!0}function mg(i,e,t,n,r,s){let o=hg(n,r,e,t);for(let a of o)Ni(a,n,r)||(s?i.edges.add(a):(i.edges.delete(a),i.openings=i.openings.filter(c=>c.edge!==a)));return o.length}function gg(i,e,t,n,r){return mw(i,e,t,n,r)}var vg=(i,e,t)=>{let n=new Jc.default.Grid(i,e);for(let{x:r,z:s,w:o,d:a}of t)for(let c=r;c<r+o;c++)for(let u=s;u<s+a;u++)n.setWalkableAt(c,u,!1);return n},gw=new Jc.default.AStarFinder({diagonalMovement:Jc.default.DiagonalMovement.OnlyWhenNoObstacles,heuristic:(i,e)=>Math.max(i,e)+(Math.SQRT2-1)*Math.min(i,e)});function vw(i,e){let[t,n]=i,r=[],s=[[t+1,n],[t-1,n],[t,n+1],[t,n-1]],o=[[[t+1,n],[t,n+1],[t+1,n+1]],[[t-1,n],[t,n+1],[t-1,n+1]],[[t+1,n],[t,n-1],[t+1,n-1]],[[t-1,n],[t,n-1],[t-1,n-1]]],{lotW:a,lotD:c}=e;for(let[u,f]of s)u<0||f<0||u>=a||f>=c||Qo(i,[u,f],a,c,e.structure)&&r.push([u,f]);for(let[u,f,d]of o){let[m,v]=d;m<0||v<0||m>=a||v>=c||Qo(i,u,a,c,e.structure)&&Qo(i,f,a,c,e.structure)&&Qo(u,d,a,c,e.structure)&&r.push(d)}return r}function yw(i,e,t,n){if(!i.isWalkableAt(...t)||!i.isWalkableAt(...e))return[];let r=d=>d[0]+","+d[1],s=new Set([r(e)]),o=new Map,a=new Map([[r(e),0]]),c=new Map([[r(e),0]]),u=d=>{let[m,v]=d.split(",").map(Number);return[m,v]},f=d=>Math.hypot(d[0]-t[0],d[1]-t[1]);for(c.set(r(e),f(e));s.size;){let d=[...s].sort((v,b)=>(c.get(v)??0)-(c.get(b)??0))[0];if(d===r(t)){let v=[],b=d;for(;b;)v.unshift(u(b)),b=o.get(b);return v}s.delete(d);let m=u(d);for(let v of vw(m,n)){let b=r(v),x=(a.get(d)??1/0)+1;x>=(a.get(b)??1/0)||(o.set(b,d),a.set(b,x),c.set(b,x+f(v)),s.add(b))}}return[]}function _h(i,e,t,n){return i.isWalkableAt(...t)?n?yw(i,e,t,n):gw.findPath(...e,...t,i.clone()):[]}function yg(i,e,t,n){let r=[];for(let s of t){let{w:o,d:a}=s,c=[];for(let u=1;u<i-o;u++)for(let f=1;f<e-a;f++)u===s.x&&f===s.z||n.some(([d,m])=>d>=u-1&&d<=u+o&&m>=f-1&&m<=f+a)||r.some(d=>u<=d.x+d.w&&u+o>=d.x&&f<=d.z+d.d&&f+a>=d.z)||c.push({x:u,z:f,w:o,d:a});if(!c.length)return;r.push(c[Math.floor(Math.random()*c.length)])}return r}_e();xe();_e();xe();var _w=new Ii,xw=new wc(1,20,14),xh=new Map;function $c(i,e,t,n,r,s,o,a,c){xh.has(t)||xh.set(t,new Si({color:t}));let u=new dn(e,xh.get(t));return u.scale.set(o,a,c),u.position.set(n,r,s),u.castShadow=u.receiveShadow=!0,i.add(u),u}var qe=(i,...e)=>$c(i,_w,...e),mn=(i,...e)=>$c(i,xw,...e);function Yt(i,e=0,t=0,n=0){let r=new li;return r.position.set(e,t,n),i.add(r),r}var $s=11036227,Un=16773074,Qs=4796724;_e();xe();var bw=[1,2,3],Mw=60,_g=6,Sw=20,ww=["Pazartesi","Sal\u0131","\xC7ar\u015Famba","Per\u015Fembe","Cuma","Cumartesi","Pazar"],bg=i=>{let e=(i%1440+1440)%1440/60;return e>=22||e<6},Mg=i=>typeof i=="number"&&Number.isFinite(i)&&i>=0?i:480,Sg=i=>bw.includes(i)?i:1;function wg(i,e,t,n){return!Number.isFinite(e)||e<=0||t<=0?i:i+e*t*(n?Mw:1)}var xg=i=>String(i).padStart(2,"0");function Eg(i){let e=Math.floor(i),t=Math.floor(e/1440),n=e%1440;return{time:xg(Math.floor(n/60))+":"+xg(n%60),day:t+1,weekday:ww[t%7]}}function Ag(i){let e=(i%1440+1440)%1440/60,t=Math.PI*(e-_g)/(Sw-_g),n=Math.sin(t);return{angle:t,height:n,sun:Math.max(0,n),night:Math.min(1,Math.max(0,(.3-n)/.6))}}_e();xe();var Qc=[{id:"parke",label:"Parke",color:15648151},{id:"fayans",label:"Fayans",color:14214376},{id:"cimen",label:"\xC7im",color:8236394},{id:"beton",label:"Beton",color:12169896},{id:"kilim",label:"Kilim",color:11894877}],el=[{id:"krem",label:"Krem",color:15984854},{id:"yesil",label:"Ye\u015Fil",color:11980727},{id:"mavi",label:"Mavi",color:10139860},{id:"turuncu",label:"Turuncu",color:15246966},{id:"antrasit",label:"Antrasit",color:4871504}],Tg=[{id:"none",label:"\xC7at\u0131 yok"},{id:"flat",label:"D\xFCz \xE7at\u0131"},{id:"gable",label:"Be\u015Fik"}],bh=(i,e,t)=>i.find(n=>n.id===e)?.color??t;function Rg(i,e){let t=e.lotW/2,n=e.lotD/2,r=new Xs(16774892,1.65),s=new br(16773593,2.05);s.position.set(t+4,19,n+8),s.target.position.set(t,0,n),s.castShadow=!0;let o=Math.max(e.lotW,e.lotD);Object.assign(s.shadow.camera,{left:-o,right:o,top:o,bottom:-o,near:1,far:70}),s.shadow.mapSize.set(2048,2048),s.shadow.normalBias=.018,i.add(r,s,s.target);let a=wi*wi,c=new $r(new Ii(1,.08,1),new Si,a);c.receiveShadow=!0,i.add(c);let u=new Yo(Math.max(e.lotW,e.lotD),Math.max(e.lotW,e.lotD),8803120,8803120);u.position.set(t,.009,n),u.material.transparent=!0,u.material.opacity=.26,i.add(u);let f=Yt(i),d=Yt(i);f.visible=d.visible=!1;let m=Yt(i),v=Yt(i),b=Yt(i),x=Yt(i);x.visible=!1,i.add(x);let y=new ut(16774892),g=new ut(7440068),E=new ut(16773593),S=new ut(16751181),C=new ut(11123967),B=Z=>Math.min(1,Math.max(0,Z));function U(Z,W){return[15648151,15384721,15317641,15780253][(Z*7+W*3+Z*W)%4]}function R(){i.remove(u),u.geometry.dispose(),u=new Yo(Math.max(e.lotW,e.lotD),Math.max(e.lotW,e.lotD),8803120,8803120),u.material.transparent=!0,u.material.opacity=.26,u.position.set(t,.045,n),u.scale.set(e.lotW/Math.max(e.lotW,e.lotD),1,e.lotD/Math.max(e.lotW,e.lotD)),i.add(u)}function z(){let Z=e.lotW*e.lotD;Z>a&&(i.remove(c),c.geometry.dispose(),c.material.dispose(),a=wi*wi,c=new $r(new Ii(1,.08,1),new Si,a),c.receiveShadow=!0,i.add(c));let W=0;for(let ee=0;ee<e.lotD;ee++)for(let le=0;le<e.lotW;le++,W++){c.setMatrixAt(W,new Nt().makeTranslation(le+.5,-.04,ee+.5));let be=e.floors[le+","+ee],Ee=be?bh(Qc,be,U(le,ee)):U(le,ee);c.setColorAt(W,new ut(Ee))}c.count=Z,c.instanceMatrix.needsUpdate=!0,c.instanceColor&&(c.instanceColor.needsUpdate=!0),R()}function A(Z){let W=Gn(Z);if(!W)return;let ee=Zc(e.structure.openings,Z),le=e.wallColors[Z],be=Ni(Z,e.lotW,e.lotD),Ee=bh(el,le,be?11980727:14148314);if(ee?.kind==="window"){if(W.kind==="h"){let Oe=W.z+.5;qe(m,Ee,W.x+.5,1.1,Oe,.98,2.2,.1),qe(m,10476781,W.x+.5,1.35,Oe,.65,1.05,.06)}else{let Oe=W.x+.5;qe(m,Ee,Oe,1.1,W.z+.5,.1,2.2,.98),qe(m,10476781,Oe,1.35,W.z+.5,.06,1.05,.65)}return}if(ee?.kind==="door"){W.kind==="h"?qe(m,9067068,W.x+.5,1.05,W.z+.5,.8,2.05,.1):qe(m,9067068,W.x+.5,1.05,W.z+.5,.1,2.05,.8);return}if(W.kind==="h"){let Oe=W.z+.5;qe(m,Ee,W.x+.5,1.1,Oe,.98,2.2,.1)}else{let Oe=W.x+.5;qe(m,Ee,Oe,1.1,W.z+.5,.1,2.2,.98)}}function P(){m.clear();for(let Z of e.structure.edges)!Gn(Z)||Zc(e.structure.openings,Z)?.kind==="door"||A(Z);for(let Z of e.structure.openings)Z.kind==="door"&&A(Z.edge)}function X(){if(v.clear(),e.roof==="none")return;let Z=2.45;if(e.roof==="flat"){qe(v,9068370,t,Z,n,e.lotW*.92,.16,e.lotD*.92);return}qe(v,10120029,t,Z+.55,n,e.lotW*.9,.1,e.lotD*.55),qe(v,10120029,t,Z+.55,n,e.lotW*.55,.1,e.lotD*.9)}function re(){if(b.clear(),!e.fence)return;let Z=.75;for(let W=0;W<e.lotW;W++)qe(b,10122069,W+.5,Z/2,-.15,.08,Z,.08),qe(b,10122069,W+.5,Z/2,e.lotD-.85,.08,Z,.08);for(let W=0;W<e.lotD;W++)qe(b,10122069,-.15,Z/2,W+.5,.08,Z,.08),qe(b,10122069,e.lotW-.85,Z/2,W+.5,.08,Z,.08)}z(),P(),X(),re();function we(){t=e.lotW/2,n=e.lotD/2,s.target.position.set(t,0,n),z(),P(),X(),re()}function G(Z,W){if(x.clear(),!Z||!Gn(Z)){x.visible=!1;return}let ee=Gn(Z),le=W?44376:11814959;ee.kind==="h"?qe(x,le,ee.x+.5,.05,ee.z+.5,1.02,.02,.1):qe(x,le,ee.x+.5,.05,ee.z+.5,.1,.02,1.02),x.visible=!0}function $(Z){let{angle:W,height:ee,night:le}=Ag(Z);return ee>0?(s.position.set(t+26*Math.cos(W),2+24*Math.sin(W),n+14),s.color.copy(S).lerp(E,B(ee*2.4)),s.intensity=2.05*B(ee*1.7)):(s.position.set(t+14,24,n+18),s.color.copy(C),s.intensity=.6*B(-ee/.3)),r.intensity=1.65-1.05*le,r.color.copy(y).lerp(g,le),le}return{left:f,right:d,update:$,sync:we,center:{x:t,z:n},showEdgePreview:G}}_e();xe();var Ew=new V(.42,1.6,.08),Aw=new V,tl=new V,eo=i=>{let e=Math.min(1,Math.max(0,i));return e*e*(3-2*e)};function Cg(i){var t;let e=(t=i.userData).rest??(t.rest={position:i.position.clone(),rotation:i.rotation.clone(),visible:i.visible});i.position.copy(e.position),i.rotation.copy(e.rotation),i.visible=e.visible}function Mh(i,e){let{body:t,legs:n,arms:r,knees:s,elbows:o,props:a,eyes:c}=i;for(let u of c)u.scale.y=.061;t.position.set(0,0,0),t.rotation.set(0,0,0);for(let u of[...n,...r,...s,...o])u.rotation.set(0,0,0);for(let u of Object.values(a))Cg(u),u.visible=!1;for(let u of Object.values(e?.parts??{}))u&&Cg(u)}function Pg(i,e,t,n,r){let{actor:s,body:o,legs:a,arms:c,knees:u,elbows:f,props:d}=i;Mh(i,e);let m=Math.min(1,n/.55,r/.55),v=m*m*(3-2*m),b=Math.sin(n*5),x=e.x+e.w/2-s.position.x,y=e.z+e.d/2-s.position.z,g=s.rotation.y,E=Math.hypot(x,y)||1,S=Math.atan2(x,y),C=0,B=0,U=0,R=t==="call"?e.parts?.handset:t==="read"?e.parts?.book??e.parts?.magazine:t==="eat"?e.parts?.food:void 0,z=!!R,A=eo(n/.4)*eo(r/.4),P=eo((n-.4)/.45)*eo(r/.4),X=z?A*(1-P):0,re=z?P:1,we=v>.7;if(t==="sit"||t==="sleep"){let W=t==="sleep";if(S=W?Math.PI/2:0,C=x+(W?1.12:0),U=y+(W?.42:e.data.model==="toilet"?.27:.63),B=W?1.4+.018*Math.sin(n*3):.5,W){for(let ee of i.eyes)ee.scale.y=.061-.05*v;o.rotation.x=-Math.PI/2*v;for(let ee of c)ee.rotation.x=-.25*v}else{for(let ee of a)ee.rotation.x=-Math.PI/2*v;for(let ee of u)ee.rotation.x=Math.PI/2*v;for(let ee of c)ee.rotation.x=-.42*v;for(let ee of f)ee.rotation.x=-.9*v}}else if(t==="eat"){let W=(1-Math.cos(n*4))*.5;d.snack.visible=we,d.snack.position.set(.28-.15*W,1.11+.39*W,.52-.04*W),c[1].rotation.x=-(1.35*X+(.91+.48*W)*re)*v,f[1].rotation.x=-(.2*X+(1.12+.39*W)*re)*v,c[1].rotation.y=-.27*re*v}else if(t==="call")d.handset.visible=we,c[1].rotation.x=-(1.3*X+1.46*re)*v,f[1].rotation.x=-(.25*X+2.04*re)*v,c[0].rotation.x=-(.5+.4*b)*v*re;else if(t==="read")d.book.visible=we,d.book.position.y=1.15+.032*b,c[0].rotation.x=-.92*v*re,f[0].rotation.x=-1.18*v*re,c[1].rotation.x=-(1.35*X+.92*re)*v,f[1].rotation.x=-(.2*X+1.18*re)*v;else if(t==="water"||t==="wash"){let W=t==="water";d.can.visible=W&&we,d.can.rotation.x=.7+.15*b,d.drops.visible=we,d.drops.children.forEach((ee,le)=>{let be=(n*1.9+le/6)%1;ee.position.set((W?.28:0)+Math.sin(le*2)*.09,(W?.87:1.46)-be*(W?.66:.3),W?.95+.12*be:.66)});for(let[ee,le]of c.entries())le.rotation.x=-(W?.9:1.48+(ee?1:-1)*.14*b)*v,le.rotation.y=(W?0:ee?-.45:.45)*v}else c[1].rotation.x=-(1+.25*b)*v;if(z){let W=.32*X;C+=x/E*W,U+=y/E*W}o.position.set(v*(C*Math.cos(g)-U*Math.sin(g)),v*B+.16*Math.sin(Math.PI*v)*(B?1:0),v*(C*Math.sin(g)+U*Math.cos(g)));let G=S-g;if(o.rotation.order="YXZ",o.rotation.y=v*Math.atan2(Math.sin(G),Math.cos(G)),!z)return;s.updateWorldMatrix(!0,!0);let $=o.worldToLocal(R.getWorldPosition(Aw)),Z=P>.02;if(t==="call")d.handset.visible=Z,d.handset.position.lerpVectors($,Ew,P),d.handset.rotation.z=(1-P)*Math.PI/2,R.visible=P<.5;else if(t==="read")d.book.visible=Z,tl.copy(d.book.position),d.book.position.lerpVectors($,tl,P),R.visible=P<.5;else{d.snack.visible=Z,tl.copy(d.snack.position),d.snack.position.lerpVectors($,tl,P);let W=e.parts?.door;W&&(W.rotation.y=1.08*eo(n/.5)*eo(r/.5))}}_e();xe();_e();xe();var nl={kisa:"K\u0131sa",topuz:"Topuz",uzun:"Uzun"},no=[{id:"kahve",label:"Koyu kahve",color:4796724},{id:"siyah",label:"Siyah",color:1972763},{id:"sari",label:"Sar\u0131",color:14131515},{id:"kizil",label:"K\u0131z\u0131l",color:10831407},{id:"gri",label:"Gri",color:12170414}],io=[{id:"acik",label:"A\xE7\u0131k",color:16767416},{id:"bugday",label:"Bu\u011Fday",color:16757889},{id:"esmer",label:"Esmer",color:14061404},{id:"koyu",label:"Koyu",color:9067068}],to=[{id:"turuncu",label:"Turuncu ti\u015F\xF6rt",top:16755745,sleeve:16754210,legs:3162979},{id:"yesil",label:"Ye\u015Fil kazak",top:4165483,sleeve:4165483,legs:3096134},{id:"kirmizi",label:"K\u0131rm\u0131z\u0131 g\xF6mlek",top:13191226,sleeve:13191226,legs:2829634},{id:"mor",label:"Mor sweatshirt",top:8019624,sleeve:8019624,legs:3881807}],Er={hair:"topuz",hairColor:"kahve",skin:"bugday",outfit:"turuncu"},Tw=i=>typeof i=="string"&&Object.hasOwn(nl,i),Sh=(i,e)=>i.some(t=>t.id===e);function il(i){let e=typeof i=="object"&&i!==null?i:{};return{hair:Tw(e.hair)?e.hair:Er.hair,hairColor:Sh(no,e.hairColor)?e.hairColor:Er.hairColor,skin:Sh(io,e.skin)?e.skin:Er.skin,outfit:Sh(to,e.outfit)?e.outfit:Er.outfit}}var wh=(i,e)=>(i.find(t=>t.id===e)??i[0]).color,Ig=i=>to.find(e=>e.id===i)??to[0];function rl(i,e=Er){let t=Yt(i,.5,.05,.5),n=Yt(t);t.rotation.y=Math.PI/4;let r=wh(io,e.skin),s=wh(no,e.hairColor),o=Ig(e.outfit),a=[],c=[],u=[],f=[];for(let E of[-1,1]){let S=Yt(n,E*.145,.68,0),C=Yt(n,E*.336,1.22,0);a.push(S),f.push(C);let B=Yt(S,0,-.34,0),U=Yt(C,0,-.31,0);c.push(B),u.push(U),qe(S,o.legs,0,-.15,0,.23,.39,.28),qe(B,o.legs,0,-.09,0,.23,.33,.28),qe(B,Un,0,-.23,.055,.25,.17,.41),mn(U,r,0,-.12,0,.107,.23,.11),qe(C,o.sleeve,0,-.095,0,.2,.34,.35)}qe(n,o.top,0,.99,0,.56,.67,.44),mn(n,r,0,1.65,0,.398,.407,.385),mn(n,s,0,1.855,-.07,.431,.331,.42),e.hair==="topuz"&&mn(n,s,0,2.15,-.135,.23,.23,.23),e.hair==="uzun"&&mn(n,s,0,1.66,-.19,.44,.56,.3);let d=[-1,1].map(E=>mn(n,Qs,E*.144,1.64,.357,.036,.061,.033)),m=Yt(n,0,1.17,.55);for(let E of[-1,1]){let S=Yt(m,E*.21,0,0);S.rotation.y=E*.36,qe(S,2520169,0,0,0,.45,.45,.06),qe(S,Un,0,0,-.04,.41,.41,.035)}m.rotation.x=-.55;let v=Yt(n);mn(v,13519158,0,0,0,.145,.15,.14),mn(v,3765574,.05,.15,0,.08,.035,.045);let b=Yt(n,.42,1.6,.08);qe(b,11744039,0,0,0,.12,.51,.14);for(let E of[-.22,.22])mn(b,11744039,0,E,0,.11,.11,.12);let x=Yt(n,.28,.99,.51);qe(x,3509894,0,0,0,.32,.37,.39),qe(x,3509894,0,.02,.29,.09,.09,.44).rotation.x=-.46;let y=Yt(n);for(let E=0;E<6;E++)mn(y,7654636,0,0,0,.035,.055,.035);let g={book:m,snack:v,handset:b,can:x,drops:y};for(let E of Object.values(g))E.visible=!1;return{actor:t,body:n,legs:a,arms:f,knees:c,elbows:u,props:g,eyes:d}}_e();xe();_e();xe();_e();xe();function Eh(i,e){if(e===Hp)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===jo||e===Dc){let t=i.getIndex();if(t===null){let o=[],a=i.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);i.setIndex(o),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,r=[];if(e===jo)for(let o=1;o<=n;o++)r.push(t.getX(0)),r.push(t.getX(o)),r.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(r.push(t.getX(o)),r.push(t.getX(o+1)),r.push(t.getX(o+2))):(r.push(t.getX(o+2)),r.push(t.getX(o+1)),r.push(t.getX(o)));r.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let s=i.clone();return s.setIndex(r),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}var sl=class extends Ji{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Lh(t)}),this.register(function(t){return new Hh(t)}),this.register(function(t){return new Vh(t)}),this.register(function(t){return new Gh(t)}),this.register(function(t){return new Nh(t)}),this.register(function(t){return new Oh(t)}),this.register(function(t){return new Uh(t)}),this.register(function(t){return new Fh(t)}),this.register(function(t){return new Ih(t)}),this.register(function(t){return new Bh(t)}),this.register(function(t){return new Dh(t)}),this.register(function(t){return new zh(t)}),this.register(function(t){return new kh(t)}),this.register(function(t){return new Ch(t)}),this.register(function(t){return new Wh(t)}),this.register(function(t){return new Xh(t)})}load(e,t,n,r){let s=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let u=Mr.extractUrlBase(e);o=Mr.resolveURL(u,this.path)}else o=Mr.extractUrlBase(e);this.manager.itemStart(e);let a=function(u){r?r(u):console.error(u),s.manager.itemError(e),s.manager.itemEnd(e)},c=new qo(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(u){try{s.parse(u,o,function(f){t(f),s.manager.itemEnd(e)},a)}catch(f){a(f)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setDDSLoader(){throw new Error('THREE.GLTFLoader: "MSFT_texture_dds" no longer supported. Please update to "KHR_texture_basisu".')}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,r){let s,o={},a={},c=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===Ug){try{o[zt.KHR_BINARY_GLTF]=new qh(e)}catch(d){r&&r(d);return}s=JSON.parse(o[zt.KHR_BINARY_GLTF].content)}else s=JSON.parse(c.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){r&&r(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let u=new Qh(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});u.fileLoader.setRequestHeader(this.requestHeader);for(let f=0;f<this.pluginCallbacks.length;f++){let d=this.pluginCallbacks[f](u);d.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[d.name]=d,o[d.name]=!0}if(s.extensionsUsed)for(let f=0;f<s.extensionsUsed.length;++f){let d=s.extensionsUsed[f],m=s.extensionsRequired||[];switch(d){case zt.KHR_MATERIALS_UNLIT:o[d]=new Ph;break;case zt.KHR_DRACO_MESH_COMPRESSION:o[d]=new Kh(s,this.dracoLoader);break;case zt.KHR_TEXTURE_TRANSFORM:o[d]=new Yh;break;case zt.KHR_MESH_QUANTIZATION:o[d]=new jh;break;default:m.indexOf(d)>=0&&a[d]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+d+'".')}}u.setExtensions(o),u.setPlugins(a),u.parse(n,r)}parseAsync(e,t){let n=this;return new Promise(function(r,s){n.parse(e,t,r,s)})}};function Rw(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}var zt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Ch=class{constructor(e){this.parser=e,this.name=zt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,r=t.length;n<r;n++){let s=t[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,r=t.cache.get(n);if(r)return r;let s=t.json,c=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e],u,f=new ut(16777215);c.color!==void 0&&f.setRGB(c.color[0],c.color[1],c.color[2],bn);let d=c.range!==void 0?c.range:0;switch(c.type){case"directional":u=new br(f),u.target.position.set(0,0,-1),u.add(u.target);break;case"point":u=new Cc(f),u.distance=d;break;case"spot":u=new Rc(f),u.distance=d,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,u.angle=c.spot.outerConeAngle,u.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,u.target.position.set(0,0,-1),u.add(u.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return u.position.set(0,0,0),u.decay=2,Tr(u,c),c.intensity!==void 0&&(u.intensity=c.intensity),u.name=t.createUniqueName(c.name||"light_"+e),r=Promise.resolve(u),t.cache.add(n,r),r}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,s=n.json.nodes[e],a=(s.extensions&&s.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}},Ph=class{constructor(){this.name=zt.KHR_MATERIALS_UNLIT}getMaterialType(){return Hn}extendParams(e,t,n){let r=[];e.color=new ut(1,1,1),e.opacity=1;let s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){let o=s.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],bn),e.opacity=o[3]}s.baseColorTexture!==void 0&&r.push(n.assignTexture(e,"map",s.baseColorTexture,fn))}return Promise.all(r)}},Ih=class{constructor(e){this.parser=e,this.name=zt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let r=this.parser.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=r.extensions[this.name].emissiveStrength;return s!==void 0&&(t.emissiveIntensity=s),Promise.resolve()}},Lh=class{constructor(e){this.parser=e,this.name=zt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ui}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(s.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Rt(a,a)}return Promise.all(s)}},Dh=class{constructor(e){this.parser=e,this.name=zt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ui}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(s)}},Nh=class{constructor(e){this.parser=e,this.name=zt.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ui}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[];t.sheenColor=new ut(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=r.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],bn)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&s.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,fn)),o.sheenRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(s)}},Oh=class{constructor(e){this.parser=e,this.name=zt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ui}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&s.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(s)}},Uh=class{constructor(e){this.parser=e,this.name=zt.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ui}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&s.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new ut().setRGB(a[0],a[1],a[2],bn),Promise.all(s)}},Fh=class{constructor(e){this.parser=e,this.name=zt.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ui}extendMaterialParams(e,t){let r=this.parser.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=r.extensions[this.name];return t.ior=s.ior!==void 0?s.ior:1.5,Promise.resolve()}},Bh=class{constructor(e){this.parser=e,this.name=zt.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ui}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&s.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new ut().setRGB(a[0],a[1],a[2],bn),o.specularColorTexture!==void 0&&s.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,fn)),Promise.all(s)}},kh=class{constructor(e){this.parser=e,this.name=zt.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ui}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&s.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(s)}},zh=class{constructor(e){this.parser=e,this.name=zt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ui}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&s.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(s)}},Hh=class{constructor(e){this.parser=e,this.name=zt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,r=n.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let s=r.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,o)}},Vh=class{constructor(e){this.parser=e,this.name=zt.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,r=n.json,s=r.textures[e];if(!s.extensions||!s.extensions[t])return null;let o=s.extensions[t],a=r.images[o.source],c=n.textureLoader;if(a.uri){let u=n.options.manager.getHandler(a.uri);u!==null&&(c=u)}return this.detectSupport().then(function(u){if(u)return n.loadTextureImage(e,o.source,c);if(r.extensionsRequired&&r.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Gh=class{constructor(e){this.parser=e,this.name=zt.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,r=n.json,s=r.textures[e];if(!s.extensions||!s.extensions[t])return null;let o=s.extensions[t],a=r.images[o.source],c=n.textureLoader;if(a.uri){let u=n.options.manager.getHandler(a.uri);u!==null&&(c=u)}return this.detectSupport().then(function(u){if(u)return n.loadTextureImage(e,o.source,c);if(r.extensionsRequired&&r.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Wh=class{constructor(e){this.name=zt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let r=n.extensions[this.name],s=this.parser.getDependency("buffer",r.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(a){let c=r.byteOffset||0,u=r.byteLength||0,f=r.count,d=r.byteStride,m=new Uint8Array(a,c,u);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(f,d,m,r.mode,r.filter).then(function(v){return v.buffer}):o.ready.then(function(){let v=new ArrayBuffer(f*d);return o.decodeGltfBuffer(new Uint8Array(v),f,d,m,r.mode,r.filter),v})})}else return null}},Xh=class{constructor(e){this.name=zt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let r=t.meshes[n.mesh];for(let u of r.primitives)if(u.mode!==fi.TRIANGLES&&u.mode!==fi.TRIANGLE_STRIP&&u.mode!==fi.TRIANGLE_FAN&&u.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],c={};for(let u in o)a.push(this.parser.getDependency("accessor",o[u]).then(f=>(c[u]=f,c[u])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(u=>{let f=u.pop(),d=f.isGroup?f.children:[f],m=u[0].count,v=[];for(let b of d){let x=new Nt,y=new V,g=new Mi,E=new V(1,1,1),S=new $r(b.geometry,b.material,m);for(let C=0;C<m;C++)c.TRANSLATION&&y.fromBufferAttribute(c.TRANSLATION,C),c.ROTATION&&g.fromBufferAttribute(c.ROTATION,C),c.SCALE&&E.fromBufferAttribute(c.SCALE,C),S.setMatrixAt(C,x.compose(y,g,E));for(let C in c)if(C==="_COLOR_0"){let B=c[C];S.instanceColor=new Jr(B.array,B.itemSize,B.normalized)}else C!=="TRANSLATION"&&C!=="ROTATION"&&C!=="SCALE"&&b.geometry.setAttribute(C,c[C]);pn.prototype.copy.call(S,b),this.parser.assignFinalMaterial(S),v.push(S)}return f.isGroup?(f.clear(),f.add(...v),f):v[0]}))}},Ug="glTF",ea=12,Lg={JSON:1313821514,BIN:5130562},qh=class{constructor(e){this.name=zt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,ea),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Ug)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let r=this.header.length-ea,s=new DataView(e,ea),o=0;for(;o<r;){let a=s.getUint32(o,!0);o+=4;let c=s.getUint32(o,!0);if(o+=4,c===Lg.JSON){let u=new Uint8Array(e,ea+o,a);this.content=n.decode(u)}else if(c===Lg.BIN){let u=ea+o;this.body=e.slice(u,u+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Kh=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=zt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,r=this.dracoLoader,s=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},u={};for(let f in o){let d=Jh[f]||f.toLowerCase();a[d]=o[f]}for(let f in e.attributes){let d=Jh[f]||f.toLowerCase();if(o[f]!==void 0){let m=n.accessors[e.attributes[f]],v=ro[m.componentType];u[d]=v.name,c[d]=m.normalized===!0}}return t.getDependency("bufferView",s).then(function(f){return new Promise(function(d,m){r.decodeDracoFile(f,function(v){for(let b in v.attributes){let x=v.attributes[b],y=c[b];y!==void 0&&(x.normalized=y)}d(v)},a,u,bn,m)})})}},Yh=class{constructor(){this.name=zt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},jh=class{constructor(){this.name=zt.KHR_MESH_QUANTIZATION}},ol=class extends yr{constructor(e,t,n,r){super(e,t,n,r)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r*3+r;for(let o=0;o!==r;o++)t[o]=n[s+o];return t}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,u=a*3,f=r-t,d=(n-t)/f,m=d*d,v=m*d,b=e*u,x=b-u,y=-2*v+3*m,g=v-m,E=1-y,S=g-m+d;for(let C=0;C!==a;C++){let B=o[x+C+a],U=o[x+C+c]*f,R=o[b+C+a],z=o[b+C]*f;s[C]=E*B+S*U+y*R+g*z}return s}},Cw=new Mi,Zh=class extends ol{interpolate_(e,t,n,r){let s=super.interpolate_(e,t,n,r);return Cw.fromArray(s).normalize().toArray(s),s}},fi={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},ro={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Dg={9728:_n,9729:zn,9984:Qa,9985:nh,9986:Io,9987:gr},Ng={33071:ti,33648:Uo,10497:qr},Ah={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Jh={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Ar={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Pw={CUBICSPLINE:void 0,LINEAR:Kr,STEP:Fs},Th={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Iw(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Si({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Pi})),i.DefaultMaterial}function es(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Tr(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Lw(i,e,t){let n=!1,r=!1,s=!1;for(let u=0,f=e.length;u<f;u++){let d=e[u];if(d.POSITION!==void 0&&(n=!0),d.NORMAL!==void 0&&(r=!0),d.COLOR_0!==void 0&&(s=!0),n&&r&&s)break}if(!n&&!r&&!s)return Promise.resolve(i);let o=[],a=[],c=[];for(let u=0,f=e.length;u<f;u++){let d=e[u];if(n){let m=d.POSITION!==void 0?t.getDependency("accessor",d.POSITION):i.attributes.position;o.push(m)}if(r){let m=d.NORMAL!==void 0?t.getDependency("accessor",d.NORMAL):i.attributes.normal;a.push(m)}if(s){let m=d.COLOR_0!==void 0?t.getDependency("accessor",d.COLOR_0):i.attributes.color;c.push(m)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(u){let f=u[0],d=u[1],m=u[2];return n&&(i.morphAttributes.position=f),r&&(i.morphAttributes.normal=d),s&&(i.morphAttributes.color=m),i.morphTargetsRelative=!0,i})}function Dw(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,r=t.length;n<r;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Nw(i){let e,t=i.extensions&&i.extensions[zt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Rh(t.attributes):e=i.indices+":"+Rh(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,r=i.targets.length;n<r;n++)e+=":"+Rh(i.targets[n]);return e}function Rh(i){let e="",t=Object.keys(i).sort();for(let n=0,r=t.length;n<r;n++)e+=t[n]+":"+i[t[n]]+";";return e}function $h(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Ow(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":"image/png"}var Uw=new Nt,Qh=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Rw,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,r=!1,s=-1;typeof navigator<"u"&&(n=/^((?!chrome|android).)*safari/i.test(navigator.userAgent)===!0,r=navigator.userAgent.indexOf("Firefox")>-1,s=r?navigator.userAgent.match(/Firefox\/([0-9]+)\./)[1]:-1),typeof createImageBitmap>"u"||n||r&&s<98?this.textureLoader=new Tc(this.options.manager):this.textureLoader=new Pc(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new qo(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,r=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][r.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:r.asset,parser:n,userData:{}};return es(s,a,r),Tr(a,r),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let r=0,s=t.length;r<s;r++){let o=t[r].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let r=0,s=e.length;r<s;r++){let o=e[r];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let r=n.clone(),s=(o,a)=>{let c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(let[u,f]of o.children.entries())s(f,a.children[u])};return s(n,r),r.name+="_instance_"+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let r=e(t[n]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let r=0;r<t.length;r++){let s=e(t[r]);s&&n.push(s)}return n}getDependency(e,t){let n=e+":"+t,r=this.cache.get(n);if(!r){switch(e){case"scene":r=this.loadScene(t);break;case"node":r=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":r=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":r=this.loadAccessor(t);break;case"bufferView":r=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":r=this.loadBuffer(t);break;case"material":r=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":r=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":r=this.loadSkin(t);break;case"animation":r=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":r=this.loadCamera(t);break;default:if(r=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!r)throw new Error("Unknown type: "+e);break}this.cache.add(n,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,r=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(r.map(function(s,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[zt.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(s,o){n.load(Mr.resolveURL(t.uri,r.path),s,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let r=t.byteLength||0,s=t.byteOffset||0;return n.slice(s,s+r)})}loadAccessor(e){let t=this,n=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let o=Ah[r.type],a=ro[r.componentType],c=r.normalized===!0,u=new a(r.count*o);return Promise.resolve(new xn(u,o,c))}let s=[];return r.bufferView!==void 0?s.push(this.getDependency("bufferView",r.bufferView)):s.push(null),r.sparse!==void 0&&(s.push(this.getDependency("bufferView",r.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",r.sparse.values.bufferView))),Promise.all(s).then(function(o){let a=o[0],c=Ah[r.type],u=ro[r.componentType],f=u.BYTES_PER_ELEMENT,d=f*c,m=r.byteOffset||0,v=r.bufferView!==void 0?n.bufferViews[r.bufferView].byteStride:void 0,b=r.normalized===!0,x,y;if(v&&v!==d){let g=Math.floor(m/v),E="InterleavedBuffer:"+r.bufferView+":"+r.componentType+":"+g+":"+r.count,S=t.cache.get(E);S||(x=new u(a,g*v,r.count*v/f),S=new Hs(x,v/f),t.cache.add(E,S)),y=new Zr(S,c,m%v/f,b)}else a===null?x=new u(r.count*c):x=new u(a,m,r.count*c),y=new xn(x,c,b);if(r.sparse!==void 0){let g=Ah.SCALAR,E=ro[r.sparse.indices.componentType],S=r.sparse.indices.byteOffset||0,C=r.sparse.values.byteOffset||0,B=new E(o[1],S,r.sparse.count*g),U=new u(o[2],C,r.sparse.count*c);a!==null&&(y=new xn(y.array.slice(),y.itemSize,y.normalized));for(let R=0,z=B.length;R<z;R++){let A=B[R];if(y.setX(A,U[R*c]),c>=2&&y.setY(A,U[R*c+1]),c>=3&&y.setZ(A,U[R*c+2]),c>=4&&y.setW(A,U[R*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}}return y})}loadTexture(e){let t=this.json,n=this.options,s=t.textures[e].source,o=t.images[s],a=this.textureLoader;if(o.uri){let c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,s,a)}loadTextureImage(e,t,n){let r=this,s=this.json,o=s.textures[e],a=s.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];let u=this.loadImageSource(t,n).then(function(f){f.flipY=!1,f.name=o.name||a.name||"",f.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(f.name=a.uri);let m=(s.samplers||{})[o.sampler]||{};return f.magFilter=Dg[m.magFilter]||zn,f.minFilter=Dg[m.minFilter]||gr,f.wrapS=Ng[m.wrapS]||qr,f.wrapT=Ng[m.wrapT]||qr,r.associations.set(f,{textures:e}),f}).catch(function(){return null});return this.textureCache[c]=u,u}loadImageSource(e,t){let n=this,r=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());let o=r.images[e],a=self.URL||self.webkitURL,c=o.uri||"",u=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(d){u=!0;let m=new Blob([d],{type:o.mimeType});return c=a.createObjectURL(m),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let f=Promise.resolve(c).then(function(d){return new Promise(function(m,v){let b=m;t.isImageBitmapLoader===!0&&(b=function(x){let y=new Pn(x);y.needsUpdate=!0,m(y)}),t.load(Mr.resolveURL(d,s.path),b,void 0,v)})}).then(function(d){return u===!0&&a.revokeObjectURL(c),d.userData.mimeType=o.mimeType||Ow(o.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),d});return this.sourceCache[e]=f,f}assignTexture(e,t,n,r){let s=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),s.extensions[zt.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[zt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let c=s.associations.get(o);o=s.extensions[zt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),s.associations.set(o,c)}}return r!==void 0&&(o.colorSpace=r),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,r=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new Xo,Yn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new Vs,Yn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(r||s||o){let a="ClonedMaterial:"+n.uuid+":";r&&(a+="derivative-tangents:"),s&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),s&&(c.vertexColors=!0),o&&(c.flatShading=!0),r&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return Si}loadMaterial(e){let t=this,n=this.json,r=this.extensions,s=n.materials[e],o,a={},c=s.extensions||{},u=[];if(c[zt.KHR_MATERIALS_UNLIT]){let d=r[zt.KHR_MATERIALS_UNLIT];o=d.getMaterialType(),u.push(d.extendParams(a,s,t))}else{let d=s.pbrMetallicRoughness||{};if(a.color=new ut(1,1,1),a.opacity=1,Array.isArray(d.baseColorFactor)){let m=d.baseColorFactor;a.color.setRGB(m[0],m[1],m[2],bn),a.opacity=m[3]}d.baseColorTexture!==void 0&&u.push(t.assignTexture(a,"map",d.baseColorTexture,fn)),a.metalness=d.metallicFactor!==void 0?d.metallicFactor:1,a.roughness=d.roughnessFactor!==void 0?d.roughnessFactor:1,d.metallicRoughnessTexture!==void 0&&(u.push(t.assignTexture(a,"metalnessMap",d.metallicRoughnessTexture)),u.push(t.assignTexture(a,"roughnessMap",d.metallicRoughnessTexture))),o=this._invokeOne(function(m){return m.getMaterialType&&m.getMaterialType(e)}),u.push(Promise.all(this._invokeAll(function(m){return m.extendMaterialParams&&m.extendMaterialParams(e,a)})))}s.doubleSided===!0&&(a.side=Xn);let f=s.alphaMode||Th.OPAQUE;if(f===Th.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,f===Th.MASK&&(a.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&o!==Hn&&(u.push(t.assignTexture(a,"normalMap",s.normalTexture)),a.normalScale=new Rt(1,1),s.normalTexture.scale!==void 0)){let d=s.normalTexture.scale;a.normalScale.set(d,d)}if(s.occlusionTexture!==void 0&&o!==Hn&&(u.push(t.assignTexture(a,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&o!==Hn){let d=s.emissiveFactor;a.emissive=new ut().setRGB(d[0],d[1],d[2],bn)}return s.emissiveTexture!==void 0&&o!==Hn&&u.push(t.assignTexture(a,"emissiveMap",s.emissiveTexture,fn)),Promise.all(u).then(function(){let d=new o(a);return s.name&&(d.name=s.name),Tr(d,s),t.associations.set(d,{materials:e}),s.extensions&&es(r,d,s),d})}createUniqueName(e){let t=on.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,r=this.primitiveCache;function s(a){return n[zt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return Og(c,a,t)})}let o=[];for(let a=0,c=e.length;a<c;a++){let u=e[a],f=Nw(u),d=r[f];if(d)o.push(d.promise);else{let m;u.extensions&&u.extensions[zt.KHR_DRACO_MESH_COMPRESSION]?m=s(u):m=Og(new En,u,t),r[f]={primitive:u,promise:m},o.push(m)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,r=this.extensions,s=n.meshes[e],o=s.primitives,a=[];for(let c=0,u=o.length;c<u;c++){let f=o[c].material===void 0?Iw(this.cache):this.getDependency("material",o[c].material);a.push(f)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(c){let u=c.slice(0,c.length-1),f=c[c.length-1],d=[];for(let v=0,b=f.length;v<b;v++){let x=f[v],y=o[v],g,E=u[v];if(y.mode===fi.TRIANGLES||y.mode===fi.TRIANGLE_STRIP||y.mode===fi.TRIANGLE_FAN||y.mode===void 0)g=s.isSkinnedMesh===!0?new gc(x,E):new dn(x,E),g.isSkinnedMesh===!0&&g.normalizeSkinWeights(),y.mode===fi.TRIANGLE_STRIP?g.geometry=Eh(g.geometry,Dc):y.mode===fi.TRIANGLE_FAN&&(g.geometry=Eh(g.geometry,jo));else if(y.mode===fi.LINES)g=new Wo(x,E);else if(y.mode===fi.LINE_STRIP)g=new Gs(x,E);else if(y.mode===fi.LINE_LOOP)g=new yc(x,E);else if(y.mode===fi.POINTS)g=new _c(x,E);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+y.mode);Object.keys(g.geometry.morphAttributes).length>0&&Dw(g,s),g.name=t.createUniqueName(s.name||"mesh_"+e),Tr(g,s),y.extensions&&es(r,g,y),t.assignFinalMaterial(g),d.push(g)}for(let v=0,b=d.length;v<b;v++)t.associations.set(d[v],{meshes:e,primitives:v});if(d.length===1)return s.extensions&&es(r,d[0],s),d[0];let m=new li;s.extensions&&es(r,m,s),t.associations.set(m,{meshes:e});for(let v=0,b=d.length;v<b;v++)m.add(d[v]);return m})}loadCamera(e){let t,n=this.json.cameras[e],r=n[n.type];if(!r){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Cn(Oc.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):n.type==="orthographic"&&(t=new Li(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Tr(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let r=0,s=t.joints.length;r<s;r++)n.push(this._loadNodeShallow(t.joints[r]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(r){let s=r.pop(),o=r,a=[],c=[];for(let u=0,f=o.length;u<f;u++){let d=o[u];if(d){a.push(d);let m=new Nt;s!==null&&m.fromArray(s.array,u*16),c.push(m)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[u])}return new vc(a,c)})}loadAnimation(e){let t=this.json,n=this,r=t.animations[e],s=r.name?r.name:"animation_"+e,o=[],a=[],c=[],u=[],f=[];for(let d=0,m=r.channels.length;d<m;d++){let v=r.channels[d],b=r.samplers[v.sampler],x=v.target,y=x.node,g=r.parameters!==void 0?r.parameters[b.input]:b.input,E=r.parameters!==void 0?r.parameters[b.output]:b.output;x.node!==void 0&&(o.push(this.getDependency("node",y)),a.push(this.getDependency("accessor",g)),c.push(this.getDependency("accessor",E)),u.push(b),f.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(u),Promise.all(f)]).then(function(d){let m=d[0],v=d[1],b=d[2],x=d[3],y=d[4],g=[];for(let E=0,S=m.length;E<S;E++){let C=m[E],B=v[E],U=b[E],R=x[E],z=y[E];if(C===void 0)continue;C.updateMatrix&&C.updateMatrix();let A=n._createAnimationTracks(C,B,U,R,z);if(A)for(let P=0;P<A.length;P++)g.push(A[P])}return new Ac(s,void 0,g)})}createNodeMesh(e){let t=this.json,n=this,r=t.nodes[e];return r.mesh===void 0?null:n.getDependency("mesh",r.mesh).then(function(s){let o=n._getNodeRef(n.meshCache,r.mesh,s);return r.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,u=r.weights.length;c<u;c++)a.morphTargetInfluences[c]=r.weights[c]}),o})}loadNode(e){let t=this.json,n=this,r=t.nodes[e],s=n._loadNodeShallow(e),o=[],a=r.children||[];for(let u=0,f=a.length;u<f;u++)o.push(n.getDependency("node",a[u]));let c=r.skin===void 0?Promise.resolve(null):n.getDependency("skin",r.skin);return Promise.all([s,Promise.all(o),c]).then(function(u){let f=u[0],d=u[1],m=u[2];m!==null&&f.traverse(function(v){v.isSkinnedMesh&&v.bind(m,Uw)});for(let v=0,b=d.length;v<b;v++)f.add(d[v]);return f})}_loadNodeShallow(e){let t=this.json,n=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let s=t.nodes[e],o=s.name?r.createUniqueName(s.name):"",a=[],c=r._invokeOne(function(u){return u.createNodeMesh&&u.createNodeMesh(e)});return c&&a.push(c),s.camera!==void 0&&a.push(r.getDependency("camera",s.camera).then(function(u){return r._getNodeRef(r.cameraCache,s.camera,u)})),r._invokeAll(function(u){return u.createNodeAttachment&&u.createNodeAttachment(e)}).forEach(function(u){a.push(u)}),this.nodeCache[e]=Promise.all(a).then(function(u){let f;if(s.isBone===!0?f=new Go:u.length>1?f=new li:u.length===1?f=u[0]:f=new pn,f!==u[0])for(let d=0,m=u.length;d<m;d++)f.add(u[d]);if(s.name&&(f.userData.name=s.name,f.name=o),Tr(f,s),s.extensions&&es(n,f,s),s.matrix!==void 0){let d=new Nt;d.fromArray(s.matrix),f.applyMatrix4(d)}else s.translation!==void 0&&f.position.fromArray(s.translation),s.rotation!==void 0&&f.quaternion.fromArray(s.rotation),s.scale!==void 0&&f.scale.fromArray(s.scale);return r.associations.has(f)||r.associations.set(f,{}),r.associations.get(f).nodes=e,f}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],r=this,s=new li;n.name&&(s.name=r.createUniqueName(n.name)),Tr(s,n),n.extensions&&es(t,s,n);let o=n.nodes||[],a=[];for(let c=0,u=o.length;c<u;c++)a.push(r.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let f=0,d=c.length;f<d;f++)s.add(c[f]);let u=f=>{let d=new Map;for(let[m,v]of r.associations)(m instanceof Yn||m instanceof Pn)&&d.set(m,v);return f.traverse(m=>{let v=r.associations.get(m);v!=null&&d.set(m,v)}),d};return r.associations=u(s),s})}_createAnimationTracks(e,t,n,r,s){let o=[],a=e.name?e.name:e.uuid,c=[];Ar[s.path]===Ar.weights?e.traverse(function(m){m.morphTargetInfluences&&c.push(m.name?m.name:m.uuid)}):c.push(a);let u;switch(Ar[s.path]){case Ar.weights:u=ji;break;case Ar.rotation:u=Di;break;case Ar.position:case Ar.scale:u=Zi;break;default:switch(n.itemSize){case 1:u=ji;break;case 2:case 3:default:u=Zi;break}break}let f=r.interpolation!==void 0?Pw[r.interpolation]:Kr,d=this._getArrayFromAccessor(n);for(let m=0,v=c.length;m<v;m++){let b=new u(c[m]+"."+Ar[s.path],t.array,d,f);r.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(b),o.push(b)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=$h(t.constructor),r=new Float32Array(t.length);for(let s=0,o=t.length;s<o;s++)r[s]=t[s]*n;t=r}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let r=this instanceof Di?Zh:ol;return new r(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Fw(i,e,t){let n=e.attributes,r=new Kn;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],c=a.min,u=a.max;if(c!==void 0&&u!==void 0){if(r.set(new V(c[0],c[1],c[2]),new V(u[0],u[1],u[2])),a.normalized){let f=$h(ro[a.componentType]);r.min.multiplyScalar(f),r.max.multiplyScalar(f)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let s=e.targets;if(s!==void 0){let a=new V,c=new V;for(let u=0,f=s.length;u<f;u++){let d=s[u];if(d.POSITION!==void 0){let m=t.json.accessors[d.POSITION],v=m.min,b=m.max;if(v!==void 0&&b!==void 0){if(c.setX(Math.max(Math.abs(v[0]),Math.abs(b[0]))),c.setY(Math.max(Math.abs(v[1]),Math.abs(b[1]))),c.setZ(Math.max(Math.abs(v[2]),Math.abs(b[2]))),m.normalized){let x=$h(ro[m.componentType]);c.multiplyScalar(x)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}r.expandByVector(a)}i.boundingBox=r;let o=new ni;r.getCenter(o.center),o.radius=r.min.distanceTo(r.max)/2,i.boundingSphere=o}function Og(i,e,t){let n=e.attributes,r=[];function s(o,a){return t.getDependency("accessor",o).then(function(c){i.setAttribute(a,c)})}for(let o in n){let a=Jh[o]||o.toLowerCase();a in i.attributes||r.push(s(n[o],a))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});r.push(o)}return Kt.workingColorSpace!==bn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Kt.workingColorSpace}" not supported.`),Tr(i,e),Fw(i,e,t),Promise.all(r).then(function(){return e.targets!==void 0?Lw(i,e.targets,t):i})}_e();xe();var Fg={sofa(i){qe(i,12932155,0,.5,0,3.94,.74,1.88),qe(i,13985353,0,1.18,-.73,3.9,1.25,.45);for(let e of[-1,1])qe(i,15829601,e*.81,.92,.2,1.58,.32,1.35),qe(i,14575947,e*1.78,.96,.12,.36,.78,1.62),qe(i,e===1?Un:16760651,e*1.07,1.4,-.24,.78,.73,.33).rotation.z=e*.16;return{}},table(i){qe(i,$s,0,.81,0,2.88,.2,1.82);for(let t of[-1.2,1.2])for(let n of[-.68,.68])qe(i,Qs,t,.38,n,.15,.76,.15);let e=Yt(i,.52,.98,.15);return qe(e,3570809,0,0,0,.78,.14,.96),qe(e,Un,0,.012,.01,.79,.07,.96),{magazine:e}},shelf(i){qe(i,7358003,0,1.32,-.41,2.96,2.64,.14);for(let t of[-1.4,1.4])qe(i,$s,t,1.32,0,.14,2.64,.93);let e={};for(let t=0;t<4;t++)if(qe(i,$s,0,.13+t*.83,0,2.96,.15,.96),t<3)for(let n=0;n<9;n++){let r=.38+(t+n*3)%5*.065,s=[Un,3573890,14849090,11816504][(t+n)%4],o=n*.28-1.12,a=.21+t*.83+r/2;if(t===1&&n===4){let c=Yt(i,o,a,0);qe(c,s,0,0,0,.24,r,.63),e.book=c}else qe(i,s,o,a,0,.24,r,.63)}return e},plant(i){$c(i,new Mc(.64,.44,1,16),12609091,0,.5,0,1,1,1);for(let e=0;e<9;e++){let t=Yt(i);t.rotation.y=e*2.4,mn(t,e%2?4556384:2582862,.35,1.52+e*.082,0,.27,.81,.22).rotation.z=-.49}return{}},stool(i){return qe(i,2380883,0,.31,0,1.58,.52,1.58),qe(i,4824729,0,.75,0,1.85,.58,1.85),qe(i,7191216,0,1.06,0,1.78,.09,1.78),{}},fridge(i){i.rotation.y=Math.PI/2,qe(i,4487538,0,1.44,0,1.64,2.86,1.42),qe(i,2906709,0,1,.72,1.44,1.7,.03);for(let n of[.55,1.05,1.5])qe(i,Un,0,n,.76,1.4,.04,.08);let e=Yt(i,-.4,.7,.76);mn(e,13519158,0,0,0,.11,.11,.05),qe(i,16765034,.1,.72,.76,.3,.28,.08),mn(i,3765574,.45,.68,.76,.1,.1,.06),qe(i,15829601,-.2,1.22,.76,.34,.26,.08),qe(i,9226941,.35,1.2,.76,.26,.22,.08);let t={food:e};for(let[n,[r,s]]of[[1,1.87],[2.42,.86]].entries()){let o=Yt(i,.8,r,.73);qe(o,9226941,-.8,0,0,1.6,s,.17),qe(o,Un,-1.39,0,.15,.09,.54,.09),n===0?t.door=o:qe(o,16765034,-.59,-.05,.11,.38,.35,.04).rotation.z=.2}return t},sink(i){qe(i,$s,0,.51,0,1.76,1,.84);for(let e of[-.44,.44])qe(i,5539193,e,.53,.42,.83,.85,.05),mn(i,Un,e,.78,.47,.06,.06,.06);return qe(i,Un,0,1.08,0,1.94,.18,.98),mn(i,8829644,0,1.17,0,.64,.03,.34),qe(i,Qs,0,1.41,-.36,.07,.54,.07),qe(i,Qs,0,1.66,-.22,.07,.07,.32),{}},toilet(i){return qe(i,Un,0,.97,-.6,.94,1.6,.53),qe(i,5671300,0,1.8,-.6,.99,.09,.59),qe(i,Un,0,.31,.18,.62,.6,.79),mn(i,Un,0,.67,.21,.49,.39,.72),mn(i,8235429,0,.9,.21,.48,.14,.7),mn(i,Un,0,.96,.21,.45,.12,.65),{}},phone(i){qe(i,$s,0,.55,0,.84,1.1,.83),qe(i,15583378,0,1.12,0,.98,.1,.98),qe(i,13387312,0,1.32,0,.69,.31,.62),mn(i,Un,0,1.49,.1,.19,.03,.19);let e=Yt(i,0,1.65,-.15);qe(e,11020838,0,0,0,.87,.16,.19);for(let t of[-.33,.33])mn(e,11744039,t,-.06,0,.14,.15,.16);return{handset:e}}};_e();xe();_e();xe();_e();xe();var Bg=(i,e)=>i.x<e.x+e.w&&i.x+i.w>e.x&&i.z<e.z+e.d&&i.z+i.d>e.z;function so(i,e,t={}){let{x:n,z:r,w:s,d:o}=i,a=t.lotW??Vn,c=t.lotD??Vn;if(!Number.isInteger(n+r+s+o)||s<1||o<1||n<0||r<0||n+s>a||r+o>c||n===0&&r===0)return!1;if(t.walls){for(let u=n;u<n+s;u++)for(let f=r;f<r+o;f++)if(t.walls.has(u+","+f))return!1}for(let u of t.blocked??[])if(Bg(i,u))return!1;for(let u of e)if(!(t.ignore&&u===t.ignore)&&Bg(i,u))return!1;return!0}function kg(i){let{x:e,z:t,w:n,d:r}=i,s=e+n/2,o=t+r/2,a=r,c=n;return{x:Math.round(s-a/2),z:Math.round(o-c/2),w:a,d:c}}function al(i,e){let[t,n]=e,r=t-Math.floor(i.w/2),s=n-Math.floor(i.d/2);return{x:r,z:s,w:i.w,d:i.d}}var cl=6,Bw=20;function ef(i,e=Date.now()){return typeof i!="number"||!Number.isFinite(i)||i<=0?0:Math.min(yo,Math.max(0,(e-i)/1e3))}var kw=i=>Array.isArray(i)&&i.length===2&&i.every(e=>Number.isInteger(e)&&e>=0&&e<wi);function zw(i){let e=typeof i=="object"&&i!==null?i:{},t=_o();for(let n of Wn){let r=e[n];typeof r=="number"&&Number.isFinite(r)&&(t[n]=Math.min(100,Math.max(0,r)))}return t}function tf(i,e){let t=typeof i=="string"?i.replace(/\s+/g," ").trim():"";return t?[...t].slice(0,Bw).join(""):e}function zg(i,e){let t=typeof i=="object"&&i!==null?i:{};return{id:typeof t.id=="number"&&Number.isInteger(t.id)?t.id:void 0,name:tf(t.name,"Sakin "+(e+1)),look:il(t.look),needs:zw(t.needs),cell:kw(t.cell)?t.cell:[0,0],createdAt:typeof t.createdAt=="number"&&Number.isFinite(t.createdAt)?t.createdAt:Date.now()}}var nf=([i,e])=>i+","+e;function rf(i,e=[],t=Vn,n=Vn){let r=new Set(e.map(nf)),s=t/2-.5,o,a=1/0;for(let c=0;c<n;c++)for(let u=0;u<t;u++){if(!i(u,c)||r.has(u+","+c))continue;let f=Math.hypot(u-s,c-s);f<a&&(a=f,o=[u,c])}return o}var Hw=10;var ts=[{id:"home",label:"Mevcut ev",lotW:16,lotD:16,empty:!1},{id:"starter",label:"K\xFC\xE7\xFCk parsel",lotW:14,lotD:14,empty:!0},{id:"wide",label:"Geni\u015F parsel",lotW:22,lotD:18,empty:!0},{id:"estate",label:"B\xFCy\xFCk arsa",lotW:26,lotD:24,empty:!0}];function Hg(i,e){return typeof i!="number"||!Number.isInteger(i)?e:Math.min(wi,Math.max(Hw,i))}function of(i,e){let[t,n]=i.size;return e?[n,t]:[t,n]}function sf(i,e){let t=jc(i),n=[];for(let r of t){let s=e[r.data.id],[o,a]=s??[r.x,r.z];n.push({uid:r.data.id,defId:r.data.id,x:o,z:a,rot:0})}return n}function Vw(i,e,t){if(!Array.isArray(i)||!i.length)return sf(e,t);let n=new Set(e.map(s=>s.id)),r=[];for(let s of i){let o=s;if(typeof o.defId!="string"||!n.has(o.defId))continue;let a=o.x,c=o.z;if(typeof a!="number"||typeof c!="number"||!Number.isInteger(a)||!Number.isInteger(c))continue;let u=o.rot===1?1:0,f=typeof o.uid=="string"&&o.uid?o.uid:o.defId+"-"+r.length;r.push({uid:f,defId:o.defId,x:a,z:c,rot:u})}return r.length?r:sf(e,t)}function Vg(i,e){let t=i?.layout&&typeof i.layout=="object"?i.layout:{},n=typeof i?.parcelId=="string"?ts.find(v=>v.id===i.parcelId)?.id??"home":"home",r=ts.find(v=>v.id===n)??ts[0],s=Hg(i?.lotW,r.lotW),o=Hg(i?.lotD,r.lotD),a=dg(i?.walls,i?.openings,s,o),c=i?.floors&&typeof i.floors=="object"?i.floors:{},u=i?.wallColors&&typeof i.wallColors=="object"?i.wallColors:{},f=i?.roof==="flat"||i?.roof==="gable"||i?.roof==="none"?i.roof:"gable",d=i?.fence===!0,m=r.empty?[]:Vw(i?.instances,e,t);return{lotW:s,lotD:o,structure:a,floors:c,wallColors:u,roof:f,fence:d,parcelId:n,instances:m}}function Gg(i,e){let t=ts.find(r=>r.id===i)??ts[0],n=fg(t.lotW,t.lotD);return{lotW:t.lotW,lotD:t.lotD,structure:n,floors:{},wallColors:{},roof:"gable",fence:!0,parcelId:t.id,instances:t.empty?[]:sf(e,{})}}function Wg(i,e=2){let t=Math.min(wi,i.lotW+e),n=Math.min(wi,i.lotD+e);return t===i.lotW&&n===i.lotD?!1:(gg(i.structure,i.lotW,i.lotD,t,n),i.lotW=t,i.lotD=n,!0)}function Xg(i,e){return{key:"world",...e,lotW:i.lotW,lotD:i.lotD,walls:[...i.structure.edges],openings:i.structure.openings,floors:i.floors,wallColors:i.wallColors,roof:i.roof,fence:i.fence,parcelId:i.parcelId,instances:i.instances,layout:Object.fromEntries(i.instances.map(t=>[t.defId,[t.x,t.z]]))}}function qg(i,e,t){i.floors[nf(e)]=t}function Kg(i,e,t){i.wallColors[e]=t}async function Yg(i,e,t,n,r,s,o,a){let c=Yt(i,t+r/2,0,n+s/2),u=e.model??"box",f={};if(u.endsWith(".glb")){let{scene:d}=await new sl().loadAsync(lt[u]),m=new Kn().setFromObject(d),v=m.getSize(new V),b=m.getCenter(new V),x=.96*Math.min(r/v.x,s/v.z,3.5/v.y),y=Yt(c);y.add(d),y.scale.setScalar(x),y.position.set(-b.x,-m.min.y,-b.z).multiplyScalar(x),d.traverse(g=>{g instanceof dn&&(g.castShadow=g.receiveShadow=!0)})}else u==="box"?qe(c,parseInt((e.color??"#528678").slice(1),16),0,.55,0,r*.94,1.1,s*.94):f=Fg[u](c);return{data:e,x:t,z:n,w:r,d:s,uid:o,rot:a,model:c,parts:f}}async function jg(i,e,t){let n=new Map(e.map(s=>[s.id,s])),r=t.length>0?t:jc(e).map(s=>({uid:s.data.id,defId:s.data.id,x:s.x,z:s.z,rot:0}));return Promise.all(r.map(async s=>{let o=n.get(s.defId);if(!o)throw Error("Unknown item "+s.defId);let[a,c]=of(o,s.rot);return Yg(i,o,s.x,s.z,a,c,s.uid,s.rot)}))}function Zg(i,e){i.remove(e.model)}async function Jg(i,e,t,n,r,s,o){let[a,c]=of(t,s);return Yg(i,t,n,r,a,c,o,s)}_e();xe();var ta=Oc.clamp,ll=i=>typeof i=="number"&&Number.isFinite(i);function $g(i,e,t,n,r){let s=i.domElement,o=new V(8,1.65,8),a=1,c=0,u=1,f=0,d=0,m=0;function v(){r();let R=innerWidth,z=innerHeight,A=u*a;f=ta(f,-Math.min(10*A,R*.34+9*u*(a-1)),Math.min(10*A,R*.34+9*u*(a-1))),d=ta(d,-Math.min(6*A,z*.3+5*u*(a-1)),Math.min(6*A,z*.3+5*u*(a-1)));let P=Math.abs(f)/(11*A)+Math.abs(d)/(6.4*A);P>1&&(f/=P,d/=P),e.left=(-R/2-f)/A,e.right=e.left+R/A,e.top=(m+d)/A,e.bottom=e.top-z/A;let X=[1,1,-1,-1][c],re=[1,-1,-1,1][c];e.position.set(8+24*X,1.65+24,8+24*re),e.lookAt(o),e.updateProjectionMatrix(),e.updateMatrixWorld(),t.left.visible=X>0,t.right.visible=re>0}function b(){let R=innerWidth,z=innerHeight,A=R<=650?126:76,P=R<=740&&z>=580?212:94;m=(z+P-A)/2;let X=Math.min(R/24.5,Math.max(z*.4,z-P-A)/16.5);f*=X/u,d*=X/u,u=X,i.setPixelRatio(Math.min(devicePixelRatio,2)),i.setSize(R,z),v()}function x(R,z,A=z){let P=ta(a*R,.75,4);f=A.x-innerWidth/2-(z.x-innerWidth/2-f)*P/a,d=A.y-m-(z.y-m-d)*P/a,a=P,v()}function y(R){if(R==="reset")f=d=c=0,a=1;else if(R==="cw"||R==="ccw")c=(c+(R==="cw"?1:3))%4;else return x(R==="in"?1.25:.8,{x:innerWidth/2,y:m});v()}document.querySelectorAll("nav button").forEach(R=>R.onclick=()=>y(R.id)),window.addEventListener("keydown",R=>{if(R.altKey||R.ctrlKey||R.metaKey)return;let z=R.target;if(z?.isContentEditable||/^(INPUT|TEXTAREA|SELECT)$/.test(z?.tagName??"")||document.querySelector("dialog[open]"))return;let P={q:"ccw",e:"cw",home:"reset","+":"in","=":"in","-":"out"}[R.key.toLowerCase()];P&&(R.preventDefault(),y(P))}),s.addEventListener("wheel",R=>{R.preventDefault(),x(Math.exp(-ta(R.deltaY*(R.deltaMode?16:1),-180,180)*.002),{x:R.clientX,y:R.clientY})},{passive:!1});let g=new Map,E=!1,S={x:0,y:0},C=R=>({x:R.clientX,y:R.clientY}),B=(R,z)=>Math.hypot(R.x-z.x,R.y-z.y);function U(){let[R,z]=g.values();return z?{mid:{x:(R.x+z.x)/2,y:(R.y+z.y)/2},span:Math.max(1,B(R,z))}:{mid:R,span:1}}return s.onpointerdown=R=>{R.button!==0||g.size>=2||(s.setPointerCapture(R.pointerId),g.set(R.pointerId,C(R)),S=C(R),E=g.size>1,r())},s.addEventListener("pointermove",R=>{if(!g.has(R.pointerId)||!E&&B(C(R),S)<6)return;E=!0;let z=U();g.set(R.pointerId,C(R));let A=U();x(A.span/z.span,z.mid,A.mid)}),s.onpointerup=R=>{g.delete(R.pointerId)&&!E&&B(C(R),S)<6&&n(R)},s.onlostpointercapture=s.onpointercancel=R=>{g.delete(R.pointerId),E=!0},window.addEventListener("resize",b),b(),{state:()=>({zoom:a,quarter:c,ox:f,oy:d}),restore(R){R&&(ll(R.zoom)&&(a=ta(R.zoom,.75,4)),ll(R.quarter)&&(c=(Math.round(R.quarter)%4+4)%4),ll(R.ox)&&(f=R.ox),ll(R.oy)&&(d=R.oy),v())}}}_e();xe();var Qg=.4;function e0(i){let e=document.createElement("canvas"),t=new xc(e);t.colorSpace=fn;let n=new mc(new Vo({map:t,transparent:!0,depthTest:!1,depthWrite:!1}));n.renderOrder=10,n.position.y=2.66;let r=i,s=!1,o=!1;function a(){let c=Math.min(globalThis.devicePixelRatio||1,2),u=e.getContext("2d"),f=`600 ${28*c}px system-ui, sans-serif`,d=r||"Sakin";u.font=f;let m=Math.ceil(u.measureText(d).width+36*c),v=Math.ceil(46*c);e.width=m,e.height=v,u.font=f,u.textBaseline="middle",u.textAlign="center",u.beginPath(),u.roundRect(0,0,m,v,v/2),u.fillStyle=s?"#214d41":"#fffdf5",u.fill(),u.fillStyle=s?"#ffffff":"#254539",u.fillText(d,m/2,v/2+c),t.needsUpdate=!0,n.scale.set(m/v*Qg,Qg,1),o=!0}return{sprite:n,update(c,u){o&&c===r&&u===s||(r=c,s=u,a())},dispose(){t.dispose(),n.material.dispose()}}}_e();xe();function t0(i){let e=document.querySelector("#menu-button"),t=document.querySelector("#menu"),n=document.querySelector("#new-character"),r=document.querySelector("#delete-character"),s=document.querySelector("#new-game"),o=document.querySelector("#menu-note"),a=document.querySelector("#confirm"),c=a.querySelector("#confirm-title"),u=a.querySelector("#confirm-text"),f=a.querySelector("#confirm-yes"),d=a.querySelector("#confirm-no");function m(b){if(t.hidden=!b,e.setAttribute("aria-expanded",String(b)),!b)return;let{count:x,max:y,persistent:g}=i.status();n.disabled=x>=y,r.disabled=x<=1,o.textContent=x+"/"+y+" karakter \xB7 "+(g?"kay\u0131t a\xE7\u0131k":"kay\u0131t kapal\u0131, bu oturumla s\u0131n\u0131rl\u0131")}function v(b,x,y,g){c.textContent=b,u.textContent=x,f.textContent=y,f.onclick=()=>{a.close(),g()},a.showModal()}return e.onclick=()=>m(t.hidden),n.onclick=()=>{m(!1),i.create()},r.onclick=()=>{m(!1),v("Karakter silinsin mi?","Se\xE7ili karakter ve ihtiya\xE7lar\u0131 kal\u0131c\u0131 olarak silinir.","Sil",i.remove)},s.onclick=()=>{m(!1),v("Yeni oyun ba\u015Flat\u0131ls\u0131n m\u0131?","T\xFCm karakterler, ihtiya\xE7lar ve mobilya d\xFCzeni silinir. Bu i\u015Flem geri al\u0131namaz.","S\u0131f\u0131rla",i.reset)},d.onclick=()=>a.close(),document.addEventListener("pointerdown",b=>{if(t.hidden)return;let x=b.target;t.contains(x)||e.contains(x)||(m(!1),b.stopPropagation())},!0),document.addEventListener("keydown",b=>{b.key==="Escape"&&!t.hidden&&m(!1)}),{close:()=>m(!1)}}_e();xe();var ul=i=>i[Math.floor(Math.random()*i.length)],n0=()=>({hair:ul(Object.keys(nl)),hairColor:ul(no).id,skin:ul(io).id,outfit:ul(to).id});function Gw(i){let n=new jr({canvas:i,alpha:!0,antialias:!0});n.setPixelRatio(Math.min(devicePixelRatio,2)),n.setSize(220,260,!1);let r=new zs;r.add(new Xs(16774892,1.65));let s=new br(16773593,2.05);s.position.set(4,9,8),r.add(s);let o=new dn(new bc(.8,40),new Hn({color:15128765}));o.rotation.x=-Math.PI/2,o.position.y=.01,r.add(o);let a=1.55,c=new Li(-a*220/260,a*220/260,a,-a,.1,60);c.position.set(4.2,4.4,9),c.lookAt(0,1.15,0);let u;return{show(f){u&&r.remove(u.actor),u=rl(r,f),u.actor.position.set(0,.05,0),u.actor.rotation.y=.5,n.render(r,c)}}}function i0(i){let e=document.querySelector("#creator"),t=document.querySelector("#creator-form"),n=document.querySelector("#c-name"),r=document.querySelector("#preview"),s=document.querySelector("#creator-cancel"),o=n0(),a;try{a=Gw(r)}catch(d){console.warn("\xD6nizleme a\xE7\u0131lamad\u0131.",d),r.hidden=!0}function c(d,m,v,b){let x=document.querySelector(d),y=m.map(g=>{let E=document.createElement("button");if(E.type="button",g.color!==void 0){let S=document.createElement("i");S.style.background="#"+g.color.toString(16).padStart(6,"0"),E.append(S)}return E.append(g.label),E.onclick=()=>{b(g.id),f()},x.append(E),{button:E,id:g.id}});return()=>y.forEach(({button:g,id:E})=>g.setAttribute("aria-pressed",String(E===v())))}let u=[c("#c-hair",Object.entries(nl).map(([d,m])=>({id:d,label:m})),()=>o.hair,d=>o={...o,hair:d}),c("#c-hair-color",no,()=>o.hairColor,d=>o={...o,hairColor:d}),c("#c-skin",io,()=>o.skin,d=>o={...o,skin:d}),c("#c-outfit",to.map(({id:d,label:m,top:v})=>({id:d,label:m,color:v})),()=>o.outfit,d=>o={...o,outfit:d})];function f(){u.forEach(d=>d()),a?.show(o)}return t.onsubmit=d=>{d.preventDefault(),e.close(),i.save(n.value,o)},s.onclick=()=>e.close(),{open(){o=n0(),n.value="",n.placeholder=i.suggestName(),e.showModal(),f(),n.focus()}}}_e();xe();var Ww=[{id:"wall",label:"Duvar"},{id:"window",label:"Pencere"},{id:"door",label:"Kap\u0131"},{id:"floor",label:"Zemin"},{id:"paint",label:"Boya"},{id:"place",label:"E\u015Fya koy"},{id:"move",label:"Ta\u015F\u0131"},{id:"erase",label:"Sil"},{id:"lot",label:"Parsel"},{id:"roof",label:"\xC7at\u0131"},{id:"fence",label:"\xC7it"}],Xw={wall:"Kare kenar\u0131na t\u0131kla veya s\xFCr\xFCkle \xB7 Alt ile sil.",window:"D\u0131\u015F duvar kenar\u0131na pencere.",door:"D\u0131\u015F duvar kenar\u0131na kap\u0131.",floor:"Zemin kaplamas\u0131 se\xE7, kareye boya.",paint:"Duvar rengi se\xE7, duvara boya.",place:"E\u015Fya se\xE7, zemine yerle\u015Ftir.",move:"Mobilyaya t\u0131kla, yere ta\u015F\u0131; d\xF6nd\xFCr ile \xE7evir.",erase:"Kald\u0131rmak i\xE7in mobilyaya t\u0131kla.",lot:"Yeni parsel se\xE7 veya alan\u0131 geni\u015Flet.",roof:"\xC7at\u0131 tipi.",fence:"Bah\xE7e \xE7iti a\xE7/kapa."};function r0(i){let e=document.querySelector("#decorate-menu"),t=document.querySelector("#build"),n=document.querySelector("#build-tools"),r=document.querySelector("#build-context"),s=document.querySelector("#build-done"),o=document.querySelector("#decorate-toggle"),a=document.querySelector("#build-status"),c=document.querySelector("#build-floors"),u=document.querySelector("#build-walls"),f=document.querySelector("#build-catalog"),d=document.querySelector("#build-parcels"),m=document.querySelector("#build-roofs"),v=document.querySelector("#build-expand"),b=document.querySelector("#build-fence"),x=document.querySelector("#build-undo"),y=Ww.map(z=>{let A=document.createElement("button");return A.type="button",A.textContent=z.label,A.onclick=()=>{i.setTool(z.id),R()},n.append(A),{button:A,id:z.id}});function g(z,A,P,X){z.replaceChildren();for(let re of A){let we=document.createElement("button");we.type="button";let G=document.createElement("i");G.style.background="#"+re.color.toString(16).padStart(6,"0"),we.append(G,re.label),we.onclick=()=>X(re.id),z.append(we)}return()=>{for(let re of z.querySelectorAll("button")){let we=A.find(G=>re.textContent?.includes(G.label))?.id;we&&re.setAttribute("aria-pressed",String(we===P()))}}}let E=g(c,Qc,()=>i.floorId(),z=>{i.setFloorId(z),i.setTool("floor"),R()}),S=g(u,el,()=>i.wallId(),z=>{i.setWallId(z),i.setTool("paint"),R()});function C(){f.replaceChildren();for(let z of i.catalog()){let A=document.createElement("button");A.type="button",A.textContent=z.name,A.onclick=()=>{i.setPlaceId(z.id),i.setTool("place"),R()},A.setAttribute("aria-pressed",String(i.placeId()===z.id&&i.tool()==="place")),f.append(A)}}function B(){d.replaceChildren();for(let z of ts){let A=document.createElement("button");A.type="button",A.textContent=z.label,A.onclick=()=>i.applyParcel(z.id),d.append(A)}}function U(){m.replaceChildren();for(let z of Tg){let A=document.createElement("button");A.type="button",A.textContent=z.label,A.onclick=()=>{i.setRoof(z.id),R()},A.setAttribute("aria-pressed",String(i.roof()===z.id)),m.append(A)}}function R(){let z=i.isActive();e.setAttribute("aria-pressed",String(z)),o.setAttribute("aria-pressed",String(z)),t.hidden=!z;let A=i.tool();a.textContent=Xw[A];for(let{button:P,id:X}of y)P.setAttribute("aria-pressed",String(X===A));r.querySelectorAll("[data-pane]").forEach(P=>{let X=P.dataset.pane??"";P.hidden=X!==A&&!(A==="place"&&X==="catalog")&&!(A==="floor"&&X==="floors")&&!(A==="paint"&&X==="walls")&&!(A==="lot"&&X==="parcels")&&!(A==="roof"&&X==="roofs")&&!(A==="fence"&&X==="fence")}),A==="place"&&C(),A==="floor"&&E(),A==="paint"&&S(),A==="lot"&&B(),A==="roof"&&U(),b.textContent=i.fence()?"\xC7iti kapat":"\xC7iti a\xE7"}return e.onclick=()=>{i.setActive(!i.isActive()),R()},o.onclick=()=>{i.setActive(!i.isActive()),R()},s.onclick=()=>{i.setActive(!1),R()},v.onclick=()=>i.expandLot(),b.onclick=()=>i.toggleFence(),x.onclick=()=>i.undo(),{refresh:R,close:()=>(i.setActive(!1),R())}}_e();xe();function s0(i=40){let e=[];return{push(t){e.push(t),e.length>i&&e.shift()},pop(){let t=e.pop();return t?(t(),!0):!1}}}_e();xe();_e();xe();var hl=Bf(o0(),1),a0=Symbol.for("Dexie"),fl=globalThis[a0]||(globalThis[a0]=hl.default);if(hl.default.semVer!==fl.semVer)throw new Error(`Two different versions of Dexie loaded in the same app: ${hl.default.semVer} and ${fl.semVer}`);var{liveQuery:C1,mergeRanges:P1,rangesOverlap:I1,RangeSet:L1,cmp:D1,Entity:N1,PropModification:O1,replacePrefix:U1,add:F1,remove:B1,DexieYProvider:k1}=fl;var c0=fl;var dl=class{constructor(){Dr(this,"persistent",!1);Dr(this,"world");Dr(this,"characters",[]);Dr(this,"nextId",1)}async load(){return{world:this.world,characters:this.characters.map(e=>({...e}))}}async save(e,t){this.world={...e};for(let r of t)r.id??(r.id=this.nextId++);let n=new Set(t.map(r=>r.id));this.characters=t.filter(r=>n.has(r.id)).map(r=>({...r}))}async clear(){this.world=void 0,this.characters=[]}},lf=class{constructor(){Dr(this,"persistent",!0);Dr(this,"db");this.db=new c0("avlu"),this.db.version(1).stores({characters:"++id, createdAt",world:"key"})}get people(){return this.db.table("characters")}get world(){return this.db.table("world")}async load(){let[e,t]=await Promise.all([this.world.get("world"),this.people.orderBy("createdAt").toArray()]);return{world:e,characters:t}}async save(e,t){await this.db.transaction("rw",this.people,this.world,async()=>{await this.world.put(e);let n=[];for(let{id:s,...o}of t){let a=s===void 0?await this.people.add(o):await this.people.put({...o,id:s});t[n.length].id=a,n.push(a)}let r=await this.people.toCollection().primaryKeys();await this.people.bulkDelete(r.filter(s=>!n.includes(s)))})}async clear(){await this.db.transaction("rw",this.people,this.world,async()=>{await this.people.clear(),await this.world.clear()})}};async function l0(){if(typeof indexedDB>"u")return new dl;try{let i=new lf;return await i.load(),i}catch(i){return console.warn("IndexedDB kullan\u0131lam\u0131yor; kay\u0131t bu oturumla s\u0131n\u0131rl\u0131.",i),new dl}}_e();xe();var qw=55;function u0(i,e){let t=0;for(let n of Wn){let r=xo(i,n);if(r<=0)continue;let s=r*Math.max(0,qw-e[n]);s>t&&(t=s)}return t}var is=document.querySelector("#hint"),uf=document.querySelector("#shuffle"),ns=document.querySelector("#status"),Kw=document.querySelector("#who"),hf="Zemine t\u0131kla \xB7 S\xFCr\xFCkleyerek kayd\u0131r",Yw="\u0130n\u015Faat: kenara t\u0131kla/s\xFCr\xFCkle \xB7 Ctrl+Z geri al \xB7 D mod";function jw(i){let e=Math.max(1,Math.round(i/60));if(e<60)return e+" dakika";let t=e%60;return Math.floor(e/60)+" saat"+(t?" "+t+" dakika":"")}async function Zw(){let i=await l0(),e=await i.load(),t=Mg(e.world?.clock),n=Sg(e.world?.speed),r=!1,s=new zs,o=new Li(-12,12,12,-12,.1,100),a;try{a=new jr({alpha:!0,antialias:!0})}catch{is.textContent="Bu sahne i\xE7in WebGL deste\u011Fi gerekiyor.";return}document.body.append(a.domElement),a.shadowMap.enabled=!0,a.shadowMap.type=th;let c=Vg(e.world,$e),u=Rg(s,c),f=await jg(s,$e,c.instances);for(let D of f)z(D);let d=()=>({lotW:c.lotW,lotD:c.lotD,structure:c.structure}),m=()=>({lotW:c.lotW,lotD:c.lotD,blocked:Tn()});function v(){return vg(c.lotW,c.lotD,f)}let b=s0();function x(){let D=new Set(c.structure.edges),K=c.structure.openings.map(oe=>({...oe}));b.push(()=>{c.structure.edges=D,c.structure.openings=K,Pe(),u.sync(),it()})}let y=v(),g=new xi(new V(0,1,0),0),E=new Ic,S=new V;function C(D,K=.32,oe=.46){let Ae=new dn(new Sc(K,oe,40),new Hn({color:D,side:Xn}));return Ae.rotation.x=-Math.PI/2,Ae.visible=!1,s.add(Ae),Ae}let B=C(44376),U=C(16777215),R=C(2182465,.43,.53);function z(D){D.model.position.set(D.x+D.w/2,0,D.z+D.d/2)}let A=!1,P="move",X,re=$e[0]?.id??"plant",we="parke",G="krem",$=new dn(new Ho(1,1),new Hn({color:44376,transparent:!0,opacity:.38,side:Xn,depthWrite:!1}));$.rotation.x=-Math.PI/2,$.visible=!1,s.add($);let Z=$.material,W=!0,ee=a.domElement;function le(D){return be(D)?.cell}function be(D){if(E.setFromCamera(new Rt(D.clientX/innerWidth*2-1,1-D.clientY/innerHeight*2),o),!E.ray.intersectPlane(g,S))return;let K=Math.floor(S.x),oe=Math.floor(S.z);if(!y.isInside(K,oe))return;let Ae=[K,oe],st=ug(c.lotW,c.lotD,Ae,S.x,S.z);return{cell:Ae,edge:st}}let Ee,Oe=!1;ee.onpointermove=D=>{if(D.buttons||D.pointerType!=="mouse")return;W=!0;let K=le(D);if(A&&K&&(P==="move"||P==="place")){let oe=1,Ae=1;if(P==="place"){let mt=$e.find(Ft=>Ft.id===re);if(!mt)return;[oe,Ae]=mt.size}else if(X)oe=X.w,Ae=X.d;else return;U.visible=!1;let st=al({x:0,z:0,w:oe,d:Ae},K),Ce=so(st,$t(P==="place"?void 0:X),m());$.scale.set(oe,Ae,1),$.position.set(st.x+oe/2,.045,st.z+Ae/2),Z.color.setHex(Ce?44376:11814959),$.visible=!0;return}if(A&&K&&(P==="wall"||P==="window"||P==="door"||P==="paint")){let oe=be(D);if(oe){U.visible=!1,$.visible=!1;let Ae=P==="wall"?!Ni(oe.edge,c.lotW,c.lotD):Ni(oe.edge,c.lotW,c.lotD);u.showEdgePreview(oe.edge,Ae);return}}u.showEdgePreview(void 0,!1),$.visible=!1,U.visible=!!K&&y.isWalkableAt(...K)&&D.pointerType==="mouse",K&&U.visible&&U.position.set(K[0]+.5,.055,K[1]+.5)};let he=()=>{U.visible=!1,$.visible=!1,u.showEdgePreview(void 0,!1),W=!0};ee.onpointerleave=he;let ye=document.querySelector("#actions"),De=document.querySelector("#progress"),et=document.querySelector("#cancel"),je,Be=[],Ze,vt=!1,It=!1,ne=!1,rn=0,tt;function _t(){c.instances=f.map(D=>({uid:D.uid,defId:D.data.id,x:D.x,z:D.z,rot:D.rot}))}let nt=()=>(_t(),Xg(c,{camera:I.state(),selected:Ze?.record.id??0,savedAt:document.hidden&&rn?rn:Date.now(),clock:t,speed:n}));async function Ie(){if(!(ne||!Ze)){if(vt){It=!0;return}vt=!0;try{await i.save(nt(),Be.map(D=>D.record))}catch(D){console.warn("Kay\u0131t yaz\u0131lamad\u0131.",D)}finally{vt=!1,It&&(It=!1,Ie())}}}function it(){clearTimeout(tt),tt=setTimeout(()=>void Ie(),400)}function F(D){A?se(D):L(D)}let I=$g(a,o,u,F,he);I.restore(e.world?.camera),ee.addEventListener("pointerdown",D=>{if(!A||P!=="wall"||D.button!==0)return;let K=be(D);K&&(Ee=K.edge)},!0),ee.addEventListener("pointerup",D=>{if(!A||P!=="wall"||Ee===void 0)return;let K=Ee,oe=be(D);Ee=void 0,!(!oe||oe.edge===K)&&(x(),mg(c.structure,K,oe.edge,c.lotW,c.lotD,!D.altKey),Pe(),it(),Oe=!0)},!0);let j;function de(D,K=1700){clearTimeout(j),is.textContent=D,j=setTimeout(()=>is.textContent=hf,K)}function Re(D){D<60||de(D>=yo?"24 saatten uzun uzaktayd\u0131n; ihtiya\xE7lar 24 saatlik d\xFC\u015F\xFC\u015F kadar azald\u0131.":jw(D)+" uzaktayd\u0131n; ihtiya\xE7lar bu s\xFCre kadar azald\u0131.",4500)}let Te=document.querySelector("#clock"),rt=document.querySelector("#day"),We=document.querySelector("#pace"),Je=[...document.querySelectorAll("#speed button")],pt=!1;function wt(){for(let D of Je){let K=D.dataset.speed,oe=K==="pause"?r:!r&&Number(K)===n;D.setAttribute("aria-pressed",String(oe))}We.textContent=r?"duraklat\u0131ld\u0131":pt?"uyurken zaman h\u0131zland\u0131":"",W=!0}function Me(D){n=D,r=!1,wt(),it()}function Vt(){r=!r,wt()}for(let D of Je)D.onclick=()=>{let K=D.dataset.speed;K==="pause"?Vt():Me(Number(K)),D.blur()};window.addEventListener("keydown",D=>{let K=D.target,oe=K?.isContentEditable||/^(INPUT|TEXTAREA|SELECT)$/.test(K?.tagName??"")||!!document.querySelector("dialog[open]");if(A&&(D.ctrlKey||D.metaKey)&&!D.shiftKey&&D.key.toLowerCase()==="z"&&!oe){D.preventDefault(),b.pop()?de("Geri al\u0131nd\u0131.",900):de("Geri al\u0131nacak ad\u0131m yok.",900);return}D.altKey||D.ctrlKey||D.metaKey||oe||(D.key===" "?(D.preventDefault(),Vt()):D.key==="1"||D.key==="2"||D.key==="3"?Me(Number(D.key)):D.key.toLowerCase()==="d"&&bt(!A))});let Pt="";function Mt(){let{time:D,day:K,weekday:oe}=Eg(t),Ae=oe+" \xB7 "+D;Ae!==Pt&&(Pt=Ae,Te.textContent=Ae,rt.textContent="G\xFCn "+K)}function ct(D){let K=(oe,Ae)=>Math.round(oe+(Ae-oe)*D);document.body.style.background="radial-gradient(ellipse at 50% 40%, rgb("+[K(255,26),K(249,34),K(234,56)].join(",")+"), rgb("+[K(235,15),K(223,21),K(206,36)].join(",")+"))"}function Ye(D){let K=rl(s,D.look),[oe,Ae]=D.cell;K.actor.position.set(oe+.5,.05,Ae+.5);let st=e0(D.name);return K.actor.add(st.sprite),{record:D,rig:K,tag:st,route:[],phase:0,hold:0}}function yt(){let D=Ze;et.hidden=!(je||D?.pending||D?.route.length),De.hidden=!D?.pending||D.route.length>0}function Bt(D){if(Ze!==D){Ze=D,D.hold=performance.now()+1e4;for(let K of Be)K.tag.update(K.record.name,K===D);Kw.textContent=D.record.name,je=void 0,ye.hidden=!0,ns.textContent="",R.visible=!0,yt(),W=!0,it()}}let Jt=[],Et=e.characters.length?e.characters.slice(0,cl).map(zg):[{name:"Sakin",look:Er,needs:_o(),cell:[0,0],createdAt:Date.now()}];for(let D of Et){let[K,oe]=D.cell,Ae=y.isWalkableAt(K,oe)&&!Jt.some(([st,Ce])=>st===K&&Ce===oe);D.cell=Ae?D.cell:rf((st,Ce)=>y.isWalkableAt(st,Ce),Jt)??[0,0],Jt.push(D.cell),Be.push(Ye(D))}let Le=ef(e.world?.savedAt);for(let D of Be)xa(D.record.needs,Le);Bt(Be.find(D=>D.record.id===e.world?.selected)??Be[0]);function H(D){let K=y.clone();for(let oe of Be)if(oe!==D)for(let Ae of[oe.record.cell,oe.route.at(-1)])Ae&&K.setWalkableAt(Ae[0],Ae[1],!1);return K}let Ue=(D,[K,oe])=>Be.some(Ae=>Ae!==D&&[Ae.record.cell,Ae.route.at(-1)].some(st=>st&&st[0]===K&&st[1]===oe)),Ne=new WeakMap;function gt(D){for(let K=0;K<f.length;K++)Ne.get(f[K])===D&&Ne.delete(f[K])}let Qe={item:void 0,index:0};function Wt(D){let K=D.record.needs,oe=bg(t),Ae=0;Qe.item=void 0;for(let st=0;st<f.length;st++){let Ce=f[st],mt=Ne.get(Ce);if(mt&&mt!==D)continue;let Ft=Ce.data.interactions;for(let ht=0;ht<Ft.length;ht++){let tn=u0(Ft[ht],K);oe&&Ft[ht].animation==="sleep"&&(tn=tn*3+1),tn>Ae&&(Ae=tn,Qe.item=Ce,Qe.index=ht)}}return Qe.item}let Gt=0,Xt=0;function Ve(D){if(!(D-Xt<1500)){Xt=D;for(let K=0;K<Be.length;K++){let oe=Be[(Gt+K)%Be.length];if(oe.route.length||oe.pending||D<oe.hold)continue;Gt=(Gt+K+1)%Be.length;let Ae=Wt(oe);Ae&&!ae(oe,Ae,Qe.index)&&(oe.hold=D+5e3);return}}}function Lt(D){let K=D.pending?.item;D.pending=void 0,gt(D),Mh(D.rig,K),W=!0,D===Ze&&(ns.textContent="",yt())}function $t(D){return f.filter(K=>K!==D).map(({x:K,z:oe,w:Ae,d:st})=>({x:K,z:oe,w:Ae,d:st}))}function Tn(){let D=[];for(let K of Be)for(let oe of[K.record.cell,K.route[0]])oe&&D.push({x:oe[0],z:oe[1],w:1,d:1});return D}function Pe(){y=v(),u.sync(),_t()}function er(D,K){Object.assign(D,K),z(D),Pe();for(let oe of Be)oe.pending?.item===D&&Lt(oe),oe.route=oe.route.slice(0,1);je=void 0,ye.hidden=!0,W=!0,it()}function Oi(D,K,oe){let Ae={x:K,z:oe,w:D.w,d:D.d};return so(Ae,$t(D),m())?(er(D,Ae),de(D.data.name+" ta\u015F\u0131nd\u0131.",1200),!0):(de("Buraya yerle\u015Ftirilemez."),!1)}function Rr(D){let K=D.rot?0:1,[oe,Ae]=K===1?[D.d,D.w]:[D.data.size[0],D.data.size[1]],Ce={...kg({x:D.x,z:D.z,w:D.w,d:D.d}),w:oe,d:Ae};return so(Ce,$t(D),m())?(D.rot=K,er(D,{x:Ce.x,z:Ce.z,w:oe,d:Ae}),de(D.data.name+" d\xF6nd\xFCr\xFCld\xFC.",1200),!0):(de("D\xF6nd\xFCr\xFClemez; yer yok."),!1)}function Ei(D,K){D.route=[],Lt(D),D===Ze&&(B.visible=!1,de(K))}function tr(){let D=Ze;D&&(Lt(D),D.route=D.route.slice(0,1),D.hold=performance.now()+15e3,je=void 0,ye.hidden=!0,B.visible=!1,yt(),de("\u0130ptal edildi."))}et.onclick=tr,window.addEventListener("keydown",D=>{D.key==="Escape"&&!et.hidden&&!document.querySelector("dialog[open]")&&tr()});let di=Hf(D=>{let K=Ze;if(!K)return;let Ae=f.flatMap(st=>st.data.interactions.map((Ce,mt)=>({item:st,index:mt,gain:xo(Ce,D)}))).sort((st,Ce)=>Ce.gain-st.gain)[0];if(!Ae||Ae.gain<=0)return de("Uygun e\u015Fya yok.");K.hold=performance.now()+15e3,ae(K,Ae.item,Ae.index,!0)});di(Ze.record.needs);function rs(D,K){let oe=D.route[0]||D.record.cell,Ae=_h(H(D),oe,K,d());return Ae.length?(D.route=D.route.length?Ae:Ae.slice(1),W=!0,D!==Ze||(B.position.set(K[0]+.5,.065,K[1]+.5),B.visible=!0,U.visible=!1),!0):!1}let oo=D=>{for(let K=D;K;K=K.parent)if(!K.visible)return!1;return!0};function Ai(D){for(let K=D;K;K=K.parent)for(let oe of Be)if(oe.rig.actor===K)return oe}function L(D){let K=Ze;if(!K)return;let oe=le(D),Ae=E.intersectObjects(Be.map(ht=>ht.rig.actor),!0).find(ht=>oo(ht.object)),st=Ae&&Ai(Ae.object);if(st){st!==K&&Bt(st);return}let mt=E.intersectObjects(f.map(ht=>ht.model),!0)[0]?.object;for(;mt&&mt.parent!==s;)mt=mt.parent;let Ft=f.find(ht=>ht.model===mt)??(oe&&f.find(ht=>oe[0]>=ht.x&&oe[0]<ht.x+ht.w&&oe[1]>=ht.z&&oe[1]<ht.z+ht.d));if(!Ft){if(!oe)return;if(!y.isWalkableAt(...oe)||Ue(K,oe)||(K.hold=performance.now()+15e3,!rs(K,oe)))return de("Bu kareye yol yok.");Lt(K),je=void 0,ye.hidden=!0;return}if(K.hold=performance.now()+15e3,Ft.data.interactions.length<=1)return ae(K,Ft,0,!0);Lt(K),K.route=K.route.slice(0,1),B.visible=!1,je=Ft,ye.replaceChildren(),ye.hidden=!1,ns.textContent=Ft.data.name,Ft.data.interactions.forEach((ht,tn)=>{let ln=document.createElement("button");ln.textContent=ht.action+" \xB7 "+ht.duration+" sn",ln.onclick=()=>ae(K,Ft,tn,!0),ye.append(ln)}),yt()}function J(D){let oe=E.intersectObjects(f.map(Ae=>Ae.model),!0)[0]?.object;for(;oe&&oe.parent!==s;)oe=oe.parent;return f.find(Ae=>Ae.model===oe)}async function se(D){let K=le(D),oe=J(D);if(P==="erase"&&oe){Zg(s,oe),f.splice(f.indexOf(oe),1),Pe(),it(),de(oe.data.name+" kald\u0131r\u0131ld\u0131.");return}if(P==="move"){if(oe){X=oe,de(oe.data.name+" se\xE7ildi.",1100);return}if(!X||!K)return;let mt=al(X,K);Oi(X,mt.x,mt.z);return}if(P==="place"&&K){let mt=$e.find(pi=>pi.id===re);if(!mt)return;let[Ft,ht]=mt.size,tn=al({x:0,z:0,w:Ft,d:ht},K);if(!so(tn,$t(),m())){de("Buraya yerle\u015Ftirilemez.");return}let ln=mt.id+"-"+Math.random().toString(36).slice(2,8),Zn=await Jg(s,$e,mt,tn.x,tn.z,0,ln);f.push(Zn),Pe(),it(),de(mt.name+" yerle\u015Ftirildi.");return}let Ae=be(D);if(!Ae)return;let{cell:st,edge:Ce}=Ae;if(P==="wall"){if(Oe){Oe=!1;return}if(x(),!pg(c.structure,Ce,c.lotW,c.lotD)){de("Duvar de\u011Fi\u015Ftirilemedi.");return}Pe(),u.sync(),it();return}if(P==="window"){x(),yh(c.structure,Ce,"window",c.lotW,c.lotD)?(Pe(),u.sync(),it()):de("Buraya pencere konamaz.");return}if(P==="door"){x(),yh(c.structure,Ce,"door",c.lotW,c.lotD)?(Pe(),u.sync(),it()):de("Buraya kap\u0131 konamaz.");return}if(P==="floor"){qg(c,st,we),u.sync(),it();return}if(P==="paint"){if(!c.structure.edges.has(Ce)){de("\xD6nce duvar olmal\u0131.");return}x(),Kg(c,Ce,G),u.sync(),it()}}function ae(D,K,oe,Ae=!1){let st=D===Ze,Ce=Ne.get(K);if(Ce&&Ce!==D){if(!Ae)return!1;Lt(Ce),Ce.route=Ce.route.slice(0,1)}if(!K.data.interactions.length)return st&&de(K.data.name),!1;let{x:mt,z:Ft,w:ht,d:tn}=K,ln=[];for(let Zt=mt;Zt<mt+ht;Zt++)ln.push([Zt,Ft-1],[Zt,Ft+tn]);for(let Zt=Ft;Zt<Ft+tn;Zt++)ln.push([mt-1,Zt],[mt+ht,Zt]);let[Zn,pi]=D.route[0]||D.record.cell,ii=([Zt,Jn])=>{let ao=K.data.model==="fridge",ss=ao?Zt===mt+ht:Jn===Ft+tn,na=ao&&Jn===Ft;return Math.hypot(Zt-Zn,Jn-pi)+(ss?0:2*Vn)+(na?Vn:0)};if(!ln.sort((Zt,Jn)=>ii(Zt)-ii(Jn)).some(Zt=>y.isWalkableAt(...Zt)&&!Ue(D,Zt)&&rs(D,Zt)))return st&&de("Yol yok."),!1;let Ti=K.data.interactions[oe];return Lt(D),Ne.set(K,D),D.pending={item:K,index:oe,remaining:Ti.duration},st&&(je=void 0,ye.hidden=!0,De.max=Ti.duration,De.value=0,ns.textContent=K.data.name+" \xB7 "+Ti.action+(D.route.length?" \u2026":""),yt()),!0}function ie(D,K){let oe=D.pending;if(!oe)return;oe.remaining-=K;let Ae=oe.item.data.interactions[oe.index],st=D===Ze;if(oe.remaining>0){let Ce=Ae.duration-oe.remaining;st&&(De.hidden=!1,B.visible=!1,De.value=Ce),Pg(D.rig,oe.item,Ae.animation,Ce,oe.remaining),W=!0;let mt=Ae.action+" \xB7 "+Math.ceil(oe.remaining)+" sn";st&&ns.textContent!==mt&&(ns.textContent=mt);return}kf(D.record.needs,Ae),Lt(D),st&&(di(D.record.needs),ns.textContent="\u2713 "+Ae.action),it()}uf.onclick=()=>{let D=Be.flatMap(oe=>[oe.record.cell,oe.route[0]].filter(Ae=>!!Ae)),K=yg(c.lotW,c.lotD,f,D);if(!K)return de("Yeni d\xFCzen i\xE7in tekrar dene.");K.forEach((oe,Ae)=>{Object.assign(f[Ae],oe),z(f[Ae])}),Pe();for(let oe of Be)Lt(oe),oe.route=oe.route.slice(0,1);je=void 0,ye.hidden=!0,W=!0,B.visible=U.visible=!1,yt(),it(),de("Mobilyalar ta\u015F\u0131nd\u0131.")};function Xe(D,K){let{actor:oe,body:Ae,legs:st,arms:Ce}=D.rig,mt=D.route;if(mt.length){let[ht,tn]=mt[0];if(!y.isWalkableAt(ht,tn)||Be.some(Zt=>Zt!==D&&Zt.record.cell[0]===ht&&Zt.record.cell[1]===tn)){let Zt=_h(H(D),D.record.cell,mt[mt.length-1],d());Zt.length?D.route=Zt.slice(1):Ei(D,"Yol kapand\u0131.");return}let ln=ht+.5-oe.position.x,Zn=tn+.5-oe.position.z,pi=Math.hypot(ln,Zn),ii=Math.min(pi,K*4),Ti=Math.atan2(ln,Zn)-oe.rotation.y;oe.rotation.y+=Math.atan2(Math.sin(Ti),Math.cos(Ti))*(1-Math.exp(-19*K)),ii>=pi?(oe.position.set(ht+.5,.05,tn+.5),D.record.cell=mt.shift()):(oe.position.x+=ii*ln/pi,oe.position.z+=ii*Zn/pi),D.phase+=ii*4.2,W=!0}let Ft=D.route.length?Math.sin(D.phase)*.55:0;st[0].rotation.x=Ce[1].rotation.x=Ft,st[1].rotation.x=Ce[0].rotation.x=-Ft,Ae.position.y=Math.abs(Ft)*.11}function Fe(D,K){let oe=Be.flatMap(mt=>[mt.record.cell,mt.route.at(-1)].filter(Ft=>!!Ft)),Ae=Be.length<cl?rf((mt,Ft)=>y.isWalkableAt(mt,Ft),oe):void 0;if(!Ae)return de("Oda dolu.");let st={name:tf(D,"Sakin "+(Be.length+1)),look:il(K),needs:_o(),cell:Ae,createdAt:Date.now()},Ce=Ye(st);Be.push(Ce),Bt(Ce),Ie(),de(st.name+" odaya kat\u0131ld\u0131.")}function Ke(){let D=Ze;!D||Be.length<=1||(Lt(D),s.remove(D.rig.actor),D.tag.dispose(),Be.splice(Be.indexOf(D),1),Ze=void 0,Bt(Be[0]),Ie(),de(D.record.name+" silindi."))}async function St(){ne=!0,clearTimeout(tt);try{await i.clear()}catch(D){return console.error(D),ne=!1,de("S\u0131f\u0131rlanamad\u0131.")}location.reload()}let xt;function bt(D){if(A=D,!D)X=void 0,$.visible=!1,is.textContent=hf;else{je=void 0,ye.hidden=!0,B.visible=!1;for(let K of Be)Lt(K),K.route=K.route.slice(0,1);is.textContent=Yw}uf.disabled=D,yt(),xt.refresh(),W=!0}let At=t0({status:()=>({count:Be.length,max:cl,persistent:i.persistent}),create:()=>cn.open(),remove:Ke,reset:()=>void St()});xt=r0({isActive:()=>A,setActive:D=>{D&&At.close(),bt(D)},tool:()=>P,setTool:D=>{P=D,xt.refresh()},catalog:()=>$e,placeId:()=>re,setPlaceId:D=>{re=D},floorId:()=>we,setFloorId:D=>{we=D},wallId:()=>G,setWallId:D=>{G=D},roof:()=>c.roof,setRoof:D=>{c.roof=D,u.sync(),it(),xt.refresh()},fence:()=>c.fence,toggleFence:()=>{c.fence=!c.fence,u.sync(),it(),xt.refresh()},expandLot:()=>{if(!Wg(c))return de("Maksimum parsel boyutu.");u.sync(),Pe(),it(),de("Parsel geni\u015Fletildi.")},applyParcel:async D=>{if(D===c.parcelId)return;let K=Gg(D,$e);Object.assign(c,K),_t(),await Ie(),location.reload()},undo:()=>{b.pop()?de("Geri al\u0131nd\u0131.",900):de("Geri al\u0131nacak ad\u0131m yok.",900)}}),document.querySelector("#build-rotate").onclick=()=>{X&&Rr(X)};let cn=i0({suggestName:()=>"Sakin "+(Be.length+1),save:Fe});is.textContent=hf,uf.disabled=!1,Re(Le);let Qt=performance.now();document.addEventListener("visibilitychange",()=>{if(document.hidden){rn=Date.now(),Ie();return}let D=ef(rn);rn=0,Qt=performance.now();for(let K of Be)xa(K.record.needs,D);Ze&&di(Ze.record.needs),W=!0,Re(D)}),window.addEventListener("pagehide",()=>void Ie()),setInterval(()=>{document.hidden||Ie()},3e3);let jt=0,gn=-1,qt=0,Dt=D=>{let K=D.pending;return!!K&&!D.route.length&&K.item.data.interactions[K.index].animation==="sleep"};function Ui(D){if(document.hidden){Qt=D,requestAnimationFrame(Ui);return}let K=Math.max(0,(D-Qt)/1e3),oe=Math.min(.05,K),Ae=r?0:n;jt+=K;let st=Ae>0&&Be.some(Dt);if(st!==pt&&(pt=st,wt()),t=wg(t,K,Ae,pt),Ae>0&&!A){Ve(D);for(let Ce of Be)xa(Ce.record.needs,K*Ae),Xe(Ce,oe*Ae),Ce.route.length||ie(Ce,K*Ae)}if(jt>=.2&&Ze&&(di(Ze.record.needs),jt=0),Mt(),Math.abs(t-gn)>=5&&D-qt>120&&(gn=t,qt=D,ct(u.update(t)),W=!0),Qt=D,W||Ae>0&&Be.some(Ce=>Ce.route.length)){let Ce=Ze;Ce&&(R.position.set(Ce.rig.actor.position.x,.06,Ce.rig.actor.position.z),B.scale.setScalar(Ce.route.length?.94+.07*Math.sin(D*.006):1)),a.render(s,o),W=!1}requestAnimationFrame(Ui)}document.querySelector("#menu-button").hidden=!1,document.querySelector("#decorate-toggle").hidden=!1,document.querySelector("#time").hidden=!1,wt(),Mt(),Ui(Qt)}Zw().catch(i=>{console.error(i),is.textContent="Oda y\xFCklenemedi."});})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2023 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
