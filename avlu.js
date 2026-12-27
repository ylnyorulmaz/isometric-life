"use strict";(()=>{var F0=Object.create;var wl=Object.defineProperty;var B0=Object.getOwnPropertyDescriptor;var k0=Object.getOwnPropertyNames;var z0=Object.getPrototypeOf,H0=Object.prototype.hasOwnProperty;var V0=(i,e,t)=>e in i?wl(i,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[e]=t;var Mf=(i,e)=>()=>(i&&(e=i(i=0)),e);var tn=(i,e)=>()=>(e||i((e={exports:{}}).exports,e),e.exports);var G0=(i,e,t,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let r of k0(e))!H0.call(i,r)&&r!==t&&wl(i,r,{get:()=>e[r],enumerable:!(n=B0(e,r))||n.enumerable});return i};var Sf=(i,e,t)=>(t=i!=null?F0(z0(i)):{},G0(e||!i||!i.__esModule?wl(t,"default",{value:i,enumerable:!0}):t,i));var Tr=(i,e,t)=>V0(i,typeof e!="symbol"?e+"":e,t);var ut,Me=Mf(()=>{ut={}});var ht,Se=Mf(()=>{ht=[{id:"fridge",name:"Buzdolab\u0131",position:[1,3],size:[2,2],model:"fridge",price:150,interactions:[{action:"Yemek ye",duration:3,hunger:45,bladder:-8,animation:"eat"}]},{id:"phone",name:"Telefon",position:[12,6],size:[1,1],model:"phone",price:150,interactions:[{action:"Arkada\u015F\u0131n\u0131 ara",duration:3,social:40,fun:8,animation:"call"}]},{id:"plant",name:"Bitki",price:45,size:[2,2],position:[1,11],model:"plant",interactions:[{action:"Sula",duration:2,happiness:5,animation:"water"}]},{id:"shelf",name:"Kitapl\u0131k",price:210,size:[3,1],position:[12,1],model:"shelf",interactions:[{action:"Kitap oku",duration:2,fun:35,animation:"read"}]},{id:"sink",name:"Lavabo",position:[5,1],size:[2,1],model:"sink",price:150,interactions:[{action:"Y\u0131kan",duration:3,hygiene:45,animation:"wash"}]},{id:"sofa",name:"Kanepe",price:350,size:[4,2],position:[5,4],model:"sofa",interactions:[{action:"Otur",duration:4,energy:20,animation:"sit"},{action:"Uyu",animation:"sleep",duration:9,energy:65,hunger:-5}]},{id:"stool",name:"Puf",price:80,size:[2,2],position:[11,10],model:"stool",interactions:[{action:"Mola ver",duration:2,energy:5,animation:"sit"}]},{id:"table",name:"Sehpa",price:95,size:[3,2],position:[6,8],model:"table",interactions:[{action:"Dergi oku",duration:2,happiness:4,animation:"read"}]},{id:"toilet",name:"Tuvalet",position:[9,1],size:[1,2],model:"toilet",price:150,interactions:[{action:"Tuvaleti kullan",duration:3,bladder:80,hygiene:-5,animation:"sit"}]}]});var Vp=tn((Hp,ko)=>{Me();Se();(function(){var i,e,t,n,r,s,o,a,u,h,f,d,m,v,M;t=Math.floor,h=Math.min,e=function(x,y){return x<y?-1:x>y?1:0},u=function(x,y,g,E,S){var P;if(g==null&&(g=0),S==null&&(S=e),g<0)throw new Error("lo must be non-negative");for(E==null&&(E=x.length);g<E;)P=t((g+E)/2),S(y,x[P])<0?E=P:g=P+1;return[].splice.apply(x,[g,g-g].concat(y)),y},s=function(x,y,g){return g==null&&(g=e),x.push(y),v(x,0,x.length-1,g)},r=function(x,y){var g,E;return y==null&&(y=e),g=x.pop(),x.length?(E=x[0],x[0]=g,M(x,0,y)):E=g,E},a=function(x,y,g){var E;return g==null&&(g=e),E=x[0],x[0]=y,M(x,0,g),E},o=function(x,y,g){var E;return g==null&&(g=e),x.length&&g(x[0],y)<0&&(E=[x[0],y],y=E[0],x[0]=E[1],M(x,0,g)),y},n=function(x,y){var g,E,S,P,k,D,A,G;for(y==null&&(y=e),D=(function(){G=[];for(var C=0,L=t(x.length/2);0<=L?C<L:C>L;0<=L?C++:C--)G.push(C);return G}).apply(this).reverse(),A=[],E=0,P=D.length;E<P;E++)g=D[E],A.push(M(x,g,y));return A},m=function(x,y,g){var E;if(g==null&&(g=e),E=x.indexOf(y),E!==-1)return v(x,0,E,g),M(x,E,g)},f=function(x,y,g){var E,S,P,k,D;if(g==null&&(g=e),S=x.slice(0,y),!S.length)return S;for(n(S,g),D=x.slice(y),P=0,k=D.length;P<k;P++)E=D[P],o(S,E,g);return S.sort(g).reverse()},d=function(x,y,g){var E,S,P,k,D,A,G,C,L,Z;if(g==null&&(g=e),y*10<=x.length){if(k=x.slice(0,y).sort(g),!k.length)return k;for(P=k[k.length-1],C=x.slice(y),D=0,G=C.length;D<G;D++)E=C[D],g(E,P)<0&&(u(k,E,0,null,g),k.pop(),P=k[k.length-1]);return k}for(n(x,g),Z=[],S=A=0,L=h(y,x.length);0<=L?A<L:A>L;S=0<=L?++A:--A)Z.push(r(x,g));return Z},v=function(x,y,g,E){var S,P,k;for(E==null&&(E=e),S=x[g];g>y;){if(k=g-1>>1,P=x[k],E(S,P)<0){x[g]=P,g=k;continue}break}return x[g]=S},M=function(x,y,g){var E,S,P,k,D;for(g==null&&(g=e),S=x.length,D=y,P=x[y],E=2*y+1;E<S;)k=E+1,k<S&&!(g(x[E],x[k])<0)&&(E=k),x[y]=x[E],y=E,E=2*y+1;return x[y]=P,v(x,D,y,g)},i=(function(){x.push=s,x.pop=r,x.replace=a,x.pushpop=o,x.heapify=n,x.updateItem=m,x.nlargest=f,x.nsmallest=d;function x(y){this.cmp=y??e,this.nodes=[]}return x.prototype.push=function(y){return s(this.nodes,y,this.cmp)},x.prototype.pop=function(){return r(this.nodes,this.cmp)},x.prototype.peek=function(){return this.nodes[0]},x.prototype.contains=function(y){return this.nodes.indexOf(y)!==-1},x.prototype.replace=function(y){return a(this.nodes,y,this.cmp)},x.prototype.pushpop=function(y){return o(this.nodes,y,this.cmp)},x.prototype.heapify=function(){return n(this.nodes,this.cmp)},x.prototype.updateItem=function(y){return m(this.nodes,y,this.cmp)},x.prototype.clear=function(){return this.nodes=[]},x.prototype.empty=function(){return this.nodes.length===0},x.prototype.size=function(){return this.nodes.length},x.prototype.clone=function(){var y;return y=new x,y.nodes=this.nodes.slice(0),y},x.prototype.toArray=function(){return this.nodes.slice(0)},x.prototype.insert=x.prototype.push,x.prototype.top=x.prototype.peek,x.prototype.front=x.prototype.peek,x.prototype.has=x.prototype.contains,x.prototype.copy=x.prototype.clone,x})(),typeof ko<"u"&&ko!==null&&ko.exports?ko.exports=i:window.Heap=i}).call(Hp)});var zo=tn((Ew,Gp)=>{Me();Se();Gp.exports=Vp()});var Ec=tn((Rw,Wp)=>{Me();Se();function dS(i,e,t){this.x=i,this.y=e,this.walkable=t===void 0?!0:t}Wp.exports=dS});var kn=tn((Iw,Xp)=>{Me();Se();var pS={Always:1,Never:2,IfAtMostOneObstacle:3,OnlyWhenNoObstacles:4};Xp.exports=pS});var Yp=tn((Nw,Kp)=>{Me();Se();var qp=Ec(),Ac=kn();function Vi(i,e,t){var n;typeof i!="object"?n=i:(e=i.length,n=i[0].length,t=i),this.width=n,this.height=e,this.nodes=this._buildNodes(n,e,t)}Vi.prototype._buildNodes=function(i,e,t){var n,r,s=new Array(e);for(n=0;n<e;++n)for(s[n]=new Array(i),r=0;r<i;++r)s[n][r]=new qp(r,n);if(t===void 0)return s;if(t.length!==e||t[0].length!==i)throw new Error("Matrix size does not fit");for(n=0;n<e;++n)for(r=0;r<i;++r)t[n][r]&&(s[n][r].walkable=!1);return s};Vi.prototype.getNodeAt=function(i,e){return this.nodes[e][i]};Vi.prototype.isWalkableAt=function(i,e){return this.isInside(i,e)&&this.nodes[e][i].walkable};Vi.prototype.isInside=function(i,e){return i>=0&&i<this.width&&e>=0&&e<this.height};Vi.prototype.setWalkableAt=function(i,e,t){this.nodes[e][i].walkable=t};Vi.prototype.getNeighbors=function(i,e){var t=i.x,n=i.y,r=[],s=!1,o=!1,a=!1,u=!1,h=!1,f=!1,d=!1,m=!1,v=this.nodes;if(this.isWalkableAt(t,n-1)&&(r.push(v[n-1][t]),s=!0),this.isWalkableAt(t+1,n)&&(r.push(v[n][t+1]),a=!0),this.isWalkableAt(t,n+1)&&(r.push(v[n+1][t]),h=!0),this.isWalkableAt(t-1,n)&&(r.push(v[n][t-1]),d=!0),e===Ac.Never)return r;if(e===Ac.OnlyWhenNoObstacles)o=d&&s,u=s&&a,f=a&&h,m=h&&d;else if(e===Ac.IfAtMostOneObstacle)o=d||s,u=s||a,f=a||h,m=h||d;else if(e===Ac.Always)o=!0,u=!0,f=!0,m=!0;else throw new Error("Incorrect value of diagonalMovement");return o&&this.isWalkableAt(t-1,n-1)&&r.push(v[n-1][t-1]),u&&this.isWalkableAt(t+1,n-1)&&r.push(v[n-1][t+1]),f&&this.isWalkableAt(t+1,n+1)&&r.push(v[n+1][t+1]),m&&this.isWalkableAt(t-1,n+1)&&r.push(v[n+1][t-1]),r};Vi.prototype.clone=function(){var i,e,t=this.width,n=this.height,r=this.nodes,s=new Vi(t,n),o=new Array(n);for(i=0;i<n;++i)for(o[i]=new Array(t),e=0;e<t;++e)o[i][e]=new qp(e,i,r[i][e].walkable);return s.nodes=o,s};Kp.exports=Vi});var dr=tn(fr=>{Me();Se();function ju(i){for(var e=[[i.x,i.y]];i.parent;)i=i.parent,e.push([i.x,i.y]);return e.reverse()}fr.backtrace=ju;function mS(i,e){var t=ju(i),n=ju(e);return t.concat(n.reverse())}fr.biBacktrace=mS;function gS(i){var e,t=0,n,r,s,o;for(e=1;e<i.length;++e)n=i[e-1],r=i[e],s=n[0]-r[0],o=n[1]-r[1],t+=Math.sqrt(s*s+o*o);return t}fr.pathLength=gS;function Zu(i,e,t,n){var r=Math.abs,s=[],o,a,u,h,f,d;for(u=r(t-i),h=r(n-e),o=i<t?1:-1,a=e<n?1:-1,f=u-h;s.push([i,e]),!(i===t&&e===n);)d=2*f,d>-h&&(f=f-h,i=i+o),d<u&&(f=f+u,e=e+a);return s}fr.interpolate=Zu;function vS(i){var e=[],t=i.length,n,r,s,o,a,u;if(t<2)return e;for(a=0;a<t-1;++a)for(n=i[a],r=i[a+1],s=Zu(n[0],n[1],r[0],r[1]),o=s.length,u=0;u<o-1;++u)e.push(s[u]);return e.push(i[t-1]),e}fr.expandPath=vS;function yS(i,e){var t=e.length,n=e[0][0],r=e[0][1],s=e[t-1][0],o=e[t-1][1],a,u,h,f,d,m,v,M,x,y,g;for(a=n,u=r,d=[[a,u]],m=2;m<t;++m){for(M=e[m],h=M[0],f=M[1],x=Zu(a,u,h,f),g=!1,v=1;v<x.length;++v)if(y=x[v],!i.isWalkableAt(y[0],y[1])){g=!0;break}g&&(lastValidCoord=e[m-1],d.push(lastValidCoord),a=lastValidCoord[0],u=lastValidCoord[1])}return d.push([s,o]),d}fr.smoothenPath=yS;function _S(i){if(i.length<3)return i;var e=[],t=i[0][0],n=i[0][1],r=i[1][0],s=i[1][1],o=r-t,a=s-n,u,h,f,d,m,v;for(m=Math.sqrt(o*o+a*a),o/=m,a/=m,e.push([t,n]),v=2;v<i.length;v++)u=r,h=s,f=o,d=a,r=i[v][0],s=i[v][1],o=r-u,a=s-h,m=Math.sqrt(o*o+a*a),o/=m,a/=m,(o!==f||a!==d)&&e.push([u,h]);return e.push([r,s]),e}fr.compressPath=_S});var zs=tn((zw,jp)=>{Me();Se();jp.exports={manhattan:function(i,e){return i+e},euclidean:function(i,e){return Math.sqrt(i*i+e*e)},octile:function(i,e){var t=Math.SQRT2-1;return i<e?t*i+e:t*e+i},chebyshev:function(i,e){return Math.max(i,e)}}});var Rc=tn((Gw,Jp)=>{Me();Se();var xS=zo(),bS=dr(),Ju=zs(),Tc=kn();function Zp(i){i=i||{},this.allowDiagonal=i.allowDiagonal,this.dontCrossCorners=i.dontCrossCorners,this.heuristic=i.heuristic||Ju.manhattan,this.weight=i.weight||1,this.diagonalMovement=i.diagonalMovement,this.diagonalMovement||(this.allowDiagonal?this.dontCrossCorners?this.diagonalMovement=Tc.OnlyWhenNoObstacles:this.diagonalMovement=Tc.IfAtMostOneObstacle:this.diagonalMovement=Tc.Never),this.diagonalMovement===Tc.Never?this.heuristic=i.heuristic||Ju.manhattan:this.heuristic=i.heuristic||Ju.octile}Zp.prototype.findPath=function(i,e,t,n,r){var s=new xS(function(k,D){return k.f-D.f}),o=r.getNodeAt(i,e),a=r.getNodeAt(t,n),u=this.heuristic,h=this.diagonalMovement,f=this.weight,d=Math.abs,m=Math.SQRT2,v,M,x,y,g,E,S,P;for(o.g=0,o.f=0,s.push(o),o.opened=!0;!s.empty();){if(v=s.pop(),v.closed=!0,v===a)return bS.backtrace(a);for(M=r.getNeighbors(v,h),y=0,g=M.length;y<g;++y)x=M[y],!x.closed&&(E=x.x,S=x.y,P=v.g+(E-v.x===0||S-v.y===0?1:m),(!x.opened||P<x.g)&&(x.g=P,x.h=x.h||f*u(d(E-t),d(S-n)),x.f=x.g+x.h,x.parent=v,x.opened?s.updateItem(x):(s.push(x),x.opened=!0)))}return[]};Jp.exports=Zp});var em=tn((qw,Qp)=>{Me();Se();var $p=Rc();function Cc(i){$p.call(this,i);var e=this.heuristic;this.heuristic=function(t,n){return e(t,n)*1e6}}Cc.prototype=new $p;Cc.prototype.constructor=Cc;Qp.exports=Cc});var im=tn((jw,nm)=>{Me();Se();var MS=dr(),$u=kn();function tm(i){i=i||{},this.allowDiagonal=i.allowDiagonal,this.dontCrossCorners=i.dontCrossCorners,this.diagonalMovement=i.diagonalMovement,this.diagonalMovement||(this.allowDiagonal?this.dontCrossCorners?this.diagonalMovement=$u.OnlyWhenNoObstacles:this.diagonalMovement=$u.IfAtMostOneObstacle:this.diagonalMovement=$u.Never)}tm.prototype.findPath=function(i,e,t,n,r){var s=[],o=this.diagonalMovement,a=r.getNodeAt(i,e),u=r.getNodeAt(t,n),h,f,d,m,v;for(s.push(a),a.opened=!0;s.length;){if(d=s.shift(),d.closed=!0,d===u)return MS.backtrace(u);for(h=r.getNeighbors(d,o),m=0,v=h.length;m<v;++m)f=h[m],!(f.closed||f.opened)&&(s.push(f),f.opened=!0,f.parent=d)}return[]};nm.exports=tm});var om=tn(($w,sm)=>{Me();Se();var rm=Rc();function Pc(i){rm.call(this,i),this.heuristic=function(e,t){return 0}}Pc.prototype=new rm;Pc.prototype.constructor=Pc;sm.exports=Pc});var Lc=tn((tE,um)=>{Me();Se();var am=zo(),cm=dr(),Qu=zs(),Ic=kn();function lm(i){i=i||{},this.allowDiagonal=i.allowDiagonal,this.dontCrossCorners=i.dontCrossCorners,this.diagonalMovement=i.diagonalMovement,this.heuristic=i.heuristic||Qu.manhattan,this.weight=i.weight||1,this.diagonalMovement||(this.allowDiagonal?this.dontCrossCorners?this.diagonalMovement=Ic.OnlyWhenNoObstacles:this.diagonalMovement=Ic.IfAtMostOneObstacle:this.diagonalMovement=Ic.Never),this.diagonalMovement===Ic.Never?this.heuristic=i.heuristic||Qu.manhattan:this.heuristic=i.heuristic||Qu.octile}lm.prototype.findPath=function(i,e,t,n,r){var s=function(C,L){return C.f-L.f},o=new am(s),a=new am(s),u=r.getNodeAt(i,e),h=r.getNodeAt(t,n),f=this.heuristic,d=this.diagonalMovement,m=this.weight,v=Math.abs,M=Math.SQRT2,x,y,g,E,S,P,k,D,A=1,G=2;for(u.g=0,u.f=0,o.push(u),u.opened=A,h.g=0,h.f=0,a.push(h),h.opened=G;!o.empty()&&!a.empty();){for(x=o.pop(),x.closed=!0,y=r.getNeighbors(x,d),E=0,S=y.length;E<S;++E)if(g=y[E],!g.closed){if(g.opened===G)return cm.biBacktrace(x,g);P=g.x,k=g.y,D=x.g+(P-x.x===0||k-x.y===0?1:M),(!g.opened||D<g.g)&&(g.g=D,g.h=g.h||m*f(v(P-t),v(k-n)),g.f=g.g+g.h,g.parent=x,g.opened?o.updateItem(g):(o.push(g),g.opened=A))}for(x=a.pop(),x.closed=!0,y=r.getNeighbors(x,d),E=0,S=y.length;E<S;++E)if(g=y[E],!g.closed){if(g.opened===A)return cm.biBacktrace(g,x);P=g.x,k=g.y,D=x.g+(P-x.x===0||k-x.y===0?1:M),(!g.opened||D<g.g)&&(g.g=D,g.h=g.h||m*f(v(P-i),v(k-e)),g.f=g.g+g.h,g.parent=x,g.opened?a.updateItem(g):(a.push(g),g.opened=G))}}return[]};um.exports=lm});var dm=tn((rE,fm)=>{Me();Se();var hm=Lc();function Dc(i){hm.call(this,i);var e=this.heuristic;this.heuristic=function(t,n){return e(t,n)*1e6}}Dc.prototype=new hm;Dc.prototype.constructor=Dc;fm.exports=Dc});var vm=tn((aE,gm)=>{Me();Se();var pm=dr(),eh=kn();function mm(i){i=i||{},this.allowDiagonal=i.allowDiagonal,this.dontCrossCorners=i.dontCrossCorners,this.diagonalMovement=i.diagonalMovement,this.diagonalMovement||(this.allowDiagonal?this.dontCrossCorners?this.diagonalMovement=eh.OnlyWhenNoObstacles:this.diagonalMovement=eh.IfAtMostOneObstacle:this.diagonalMovement=eh.Never)}mm.prototype.findPath=function(i,e,t,n,r){var s=r.getNodeAt(i,e),o=r.getNodeAt(t,n),a=[],u=[],h,f,d,m=this.diagonalMovement,v=0,M=1,x,y;for(a.push(s),s.opened=!0,s.by=v,u.push(o),o.opened=!0,o.by=M;a.length&&u.length;){for(d=a.shift(),d.closed=!0,h=r.getNeighbors(d,m),x=0,y=h.length;x<y;++x)if(f=h[x],!f.closed){if(f.opened){if(f.by===M)return pm.biBacktrace(d,f);continue}a.push(f),f.parent=d,f.opened=!0,f.by=v}for(d=u.shift(),d.closed=!0,h=r.getNeighbors(d,m),x=0,y=h.length;x<y;++x)if(f=h[x],!f.closed){if(f.opened){if(f.by===v)return pm.biBacktrace(f,d);continue}u.push(f),f.parent=d,f.opened=!0,f.by=M}}return[]};gm.exports=mm});var xm=tn((uE,_m)=>{Me();Se();var ym=Lc();function Nc(i){ym.call(this,i),this.heuristic=function(e,t){return 0}}Nc.prototype=new ym;Nc.prototype.constructor=Nc;_m.exports=Nc});var wm=tn((pE,Sm)=>{Me();Se();var dE=dr(),th=zs(),bm=Ec(),Oc=kn();function Mm(i){i=i||{},this.allowDiagonal=i.allowDiagonal,this.dontCrossCorners=i.dontCrossCorners,this.diagonalMovement=i.diagonalMovement,this.heuristic=i.heuristic||th.manhattan,this.weight=i.weight||1,this.trackRecursion=i.trackRecursion||!1,this.timeLimit=i.timeLimit||1/0,this.diagonalMovement||(this.allowDiagonal?this.dontCrossCorners?this.diagonalMovement=Oc.OnlyWhenNoObstacles:this.diagonalMovement=Oc.IfAtMostOneObstacle:this.diagonalMovement=Oc.Never),this.diagonalMovement===Oc.Never?this.heuristic=i.heuristic||th.manhattan:this.heuristic=i.heuristic||th.octile}Mm.prototype.findPath=function(i,e,t,n,r){var s=0,o=new Date().getTime(),a=function(y,g){return this.heuristic(Math.abs(g.x-y.x),Math.abs(g.y-y.y))}.bind(this),u=function(y,g){return y.x===g.x||y.y===g.y?1:Math.SQRT2},h=function(y,g,E,S,P){if(s++,this.timeLimit>0&&new Date().getTime()-o>this.timeLimit*1e3)return 1/0;var k=g+a(y,d)*this.weight;if(k>E)return k;if(y==d)return S[P]=[y.x,y.y],y;var D,A,G,C,L=r.getNeighbors(y,this.diagonalMovement);for(G=0,D=1/0;C=L[G];++G){if(this.trackRecursion&&(C.retainCount=C.retainCount+1||1,C.tested!==!0&&(C.tested=!0)),A=h(C,g+u(y,C),E,S,P+1),A instanceof bm)return S[P]=[y.x,y.y],A;this.trackRecursion&&--C.retainCount===0&&(C.tested=!1),A<D&&(D=A)}return D}.bind(this),f=r.getNodeAt(i,e),d=r.getNodeAt(t,n),m=a(f,d),v,M,x;for(v=0;;++v){if(M=[],x=h(f,0,m,M,0),x===1/0)return[];if(x instanceof bm)return M;m=x}return[]};Sm.exports=Mm});var Ho=tn((yE,Tm)=>{Me();Se();var SS=zo(),Em=dr(),Am=zs(),vE=kn();function nh(i){i=i||{},this.heuristic=i.heuristic||Am.manhattan,this.trackJumpRecursion=i.trackJumpRecursion||!1}nh.prototype.findPath=function(i,e,t,n,r){var s=this.openList=new SS(function(h,f){return h.f-f.f}),o=this.startNode=r.getNodeAt(i,e),a=this.endNode=r.getNodeAt(t,n),u;for(this.grid=r,o.g=0,o.f=0,s.push(o),o.opened=!0;!s.empty();){if(u=s.pop(),u.closed=!0,u===a)return Em.expandPath(Em.backtrace(a));this._identifySuccessors(u)}return[]};nh.prototype._identifySuccessors=function(i){var e=this.grid,t=this.heuristic,n=this.openList,r=this.endNode.x,s=this.endNode.y,o,a,u,h,f,d=i.x,m=i.y,v,M,x,y,g,E,S,P=Math.abs,k=Math.max;for(o=this._findNeighbors(i),h=0,f=o.length;h<f;++h)if(a=o[h],u=this._jump(a[0],a[1],d,m),u){if(v=u[0],M=u[1],S=e.getNodeAt(v,M),S.closed)continue;g=Am.octile(P(v-d),P(M-m)),E=i.g+g,(!S.opened||E<S.g)&&(S.g=E,S.h=S.h||t(P(v-r),P(M-s)),S.f=S.g+S.h,S.parent=i,S.opened?n.updateItem(S):(n.push(S),S.opened=!0))}};Tm.exports=nh});var Pm=tn((bE,Cm)=>{Me();Se();var Rm=Ho(),wS=kn();function Hs(i){Rm.call(this,i)}Hs.prototype=new Rm;Hs.prototype.constructor=Hs;Hs.prototype._jump=function(i,e,t,n){var r=this.grid,s=i-t,o=e-n;if(!r.isWalkableAt(i,e))return null;if(this.trackJumpRecursion===!0&&(r.getNodeAt(i,e).tested=!0),r.getNodeAt(i,e)===this.endNode)return[i,e];if(s!==0){if(r.isWalkableAt(i,e-1)&&!r.isWalkableAt(i-s,e-1)||r.isWalkableAt(i,e+1)&&!r.isWalkableAt(i-s,e+1))return[i,e]}else if(o!==0){if(r.isWalkableAt(i-1,e)&&!r.isWalkableAt(i-1,e-o)||r.isWalkableAt(i+1,e)&&!r.isWalkableAt(i+1,e-o))return[i,e];if(this._jump(i+1,e,i,e)||this._jump(i-1,e,i,e))return[i,e]}else throw new Error("Only horizontal and vertical movements are allowed");return this._jump(i+s,e+o,i,e)};Hs.prototype._findNeighbors=function(i){var e=i.parent,t=i.x,n=i.y,r=this.grid,s,o,a,u,h,f,d=[],m,v,M,x;if(e)s=e.x,o=e.y,h=(t-s)/Math.max(Math.abs(t-s),1),f=(n-o)/Math.max(Math.abs(n-o),1),h!==0?(r.isWalkableAt(t,n-1)&&d.push([t,n-1]),r.isWalkableAt(t,n+1)&&d.push([t,n+1]),r.isWalkableAt(t+h,n)&&d.push([t+h,n])):f!==0&&(r.isWalkableAt(t-1,n)&&d.push([t-1,n]),r.isWalkableAt(t+1,n)&&d.push([t+1,n]),r.isWalkableAt(t,n+f)&&d.push([t,n+f]));else for(m=r.getNeighbors(i,wS.Never),M=0,x=m.length;M<x;++M)v=m[M],d.push([v.x,v.y]);return d};Cm.exports=Hs});var Dm=tn((wE,Lm)=>{Me();Se();var Im=Ho(),ES=kn();function Vs(i){Im.call(this,i)}Vs.prototype=new Im;Vs.prototype.constructor=Vs;Vs.prototype._jump=function(i,e,t,n){var r=this.grid,s=i-t,o=e-n;if(!r.isWalkableAt(i,e))return null;if(this.trackJumpRecursion===!0&&(r.getNodeAt(i,e).tested=!0),r.getNodeAt(i,e)===this.endNode)return[i,e];if(s!==0&&o!==0){if(r.isWalkableAt(i-s,e+o)&&!r.isWalkableAt(i-s,e)||r.isWalkableAt(i+s,e-o)&&!r.isWalkableAt(i,e-o))return[i,e];if(this._jump(i+s,e,i,e)||this._jump(i,e+o,i,e))return[i,e]}else if(s!==0){if(r.isWalkableAt(i+s,e+1)&&!r.isWalkableAt(i,e+1)||r.isWalkableAt(i+s,e-1)&&!r.isWalkableAt(i,e-1))return[i,e]}else if(r.isWalkableAt(i+1,e+o)&&!r.isWalkableAt(i+1,e)||r.isWalkableAt(i-1,e+o)&&!r.isWalkableAt(i-1,e))return[i,e];return this._jump(i+s,e+o,i,e)};Vs.prototype._findNeighbors=function(i){var e=i.parent,t=i.x,n=i.y,r=this.grid,s,o,a,u,h,f,d=[],m,v,M,x;if(e)s=e.x,o=e.y,h=(t-s)/Math.max(Math.abs(t-s),1),f=(n-o)/Math.max(Math.abs(n-o),1),h!==0&&f!==0?(r.isWalkableAt(t,n+f)&&d.push([t,n+f]),r.isWalkableAt(t+h,n)&&d.push([t+h,n]),r.isWalkableAt(t+h,n+f)&&d.push([t+h,n+f]),r.isWalkableAt(t-h,n)||d.push([t-h,n+f]),r.isWalkableAt(t,n-f)||d.push([t+h,n-f])):h===0?(r.isWalkableAt(t,n+f)&&d.push([t,n+f]),r.isWalkableAt(t+1,n)||d.push([t+1,n+f]),r.isWalkableAt(t-1,n)||d.push([t-1,n+f])):(r.isWalkableAt(t+h,n)&&d.push([t+h,n]),r.isWalkableAt(t,n+1)||d.push([t+h,n+1]),r.isWalkableAt(t,n-1)||d.push([t+h,n-1]));else for(m=r.getNeighbors(i,ES.Always),M=0,x=m.length;M<x;++M)v=m[M],d.push([v.x,v.y]);return d};Lm.exports=Vs});var Um=tn((TE,Om)=>{Me();Se();var Nm=Ho(),AS=kn();function Gs(i){Nm.call(this,i)}Gs.prototype=new Nm;Gs.prototype.constructor=Gs;Gs.prototype._jump=function(i,e,t,n){var r=this.grid,s=i-t,o=e-n;if(!r.isWalkableAt(i,e))return null;if(this.trackJumpRecursion===!0&&(r.getNodeAt(i,e).tested=!0),r.getNodeAt(i,e)===this.endNode)return[i,e];if(s!==0&&o!==0){if(this._jump(i+s,e,i,e)||this._jump(i,e+o,i,e))return[i,e]}else if(s!==0){if(r.isWalkableAt(i,e-1)&&!r.isWalkableAt(i-s,e-1)||r.isWalkableAt(i,e+1)&&!r.isWalkableAt(i-s,e+1))return[i,e]}else if(o!==0&&(r.isWalkableAt(i-1,e)&&!r.isWalkableAt(i-1,e-o)||r.isWalkableAt(i+1,e)&&!r.isWalkableAt(i+1,e-o)))return[i,e];return r.isWalkableAt(i+s,e)&&r.isWalkableAt(i,e+o)?this._jump(i+s,e+o,i,e):null};Gs.prototype._findNeighbors=function(i){var e=i.parent,t=i.x,n=i.y,r=this.grid,s,o,a,u,h,f,d=[],m,v,M,x;if(e)if(s=e.x,o=e.y,h=(t-s)/Math.max(Math.abs(t-s),1),f=(n-o)/Math.max(Math.abs(n-o),1),h!==0&&f!==0)r.isWalkableAt(t,n+f)&&d.push([t,n+f]),r.isWalkableAt(t+h,n)&&d.push([t+h,n]),r.isWalkableAt(t,n+f)&&r.isWalkableAt(t+h,n)&&d.push([t+h,n+f]);else{var y;if(h!==0){y=r.isWalkableAt(t+h,n);var g=r.isWalkableAt(t,n+1),E=r.isWalkableAt(t,n-1);y&&(d.push([t+h,n]),g&&d.push([t+h,n+1]),E&&d.push([t+h,n-1])),g&&d.push([t,n+1]),E&&d.push([t,n-1])}else if(f!==0){y=r.isWalkableAt(t,n+f);var S=r.isWalkableAt(t+1,n),P=r.isWalkableAt(t-1,n);y&&(d.push([t,n+f]),S&&d.push([t+1,n+f]),P&&d.push([t-1,n+f])),S&&d.push([t+1,n]),P&&d.push([t-1,n])}}else for(m=r.getNeighbors(i,AS.OnlyWhenNoObstacles),M=0,x=m.length;M<x;++M)v=m[M],d.push([v.x,v.y]);return d};Om.exports=Gs});var km=tn((PE,Bm)=>{Me();Se();var Fm=Ho(),TS=kn();function Ws(i){Fm.call(this,i)}Ws.prototype=new Fm;Ws.prototype.constructor=Ws;Ws.prototype._jump=function(i,e,t,n){var r=this.grid,s=i-t,o=e-n;if(!r.isWalkableAt(i,e))return null;if(this.trackJumpRecursion===!0&&(r.getNodeAt(i,e).tested=!0),r.getNodeAt(i,e)===this.endNode)return[i,e];if(s!==0&&o!==0){if(r.isWalkableAt(i-s,e+o)&&!r.isWalkableAt(i-s,e)||r.isWalkableAt(i+s,e-o)&&!r.isWalkableAt(i,e-o))return[i,e];if(this._jump(i+s,e,i,e)||this._jump(i,e+o,i,e))return[i,e]}else if(s!==0){if(r.isWalkableAt(i+s,e+1)&&!r.isWalkableAt(i,e+1)||r.isWalkableAt(i+s,e-1)&&!r.isWalkableAt(i,e-1))return[i,e]}else if(r.isWalkableAt(i+1,e+o)&&!r.isWalkableAt(i+1,e)||r.isWalkableAt(i-1,e+o)&&!r.isWalkableAt(i-1,e))return[i,e];return r.isWalkableAt(i+s,e)||r.isWalkableAt(i,e+o)?this._jump(i+s,e+o,i,e):null};Ws.prototype._findNeighbors=function(i){var e=i.parent,t=i.x,n=i.y,r=this.grid,s,o,a,u,h,f,d=[],m,v,M,x;if(e)s=e.x,o=e.y,h=(t-s)/Math.max(Math.abs(t-s),1),f=(n-o)/Math.max(Math.abs(n-o),1),h!==0&&f!==0?(r.isWalkableAt(t,n+f)&&d.push([t,n+f]),r.isWalkableAt(t+h,n)&&d.push([t+h,n]),(r.isWalkableAt(t,n+f)||r.isWalkableAt(t+h,n))&&d.push([t+h,n+f]),!r.isWalkableAt(t-h,n)&&r.isWalkableAt(t,n+f)&&d.push([t-h,n+f]),!r.isWalkableAt(t,n-f)&&r.isWalkableAt(t+h,n)&&d.push([t+h,n-f])):h===0?r.isWalkableAt(t,n+f)&&(d.push([t,n+f]),r.isWalkableAt(t+1,n)||d.push([t+1,n+f]),r.isWalkableAt(t-1,n)||d.push([t-1,n+f])):r.isWalkableAt(t+h,n)&&(d.push([t+h,n]),r.isWalkableAt(t,n+1)||d.push([t+h,n+1]),r.isWalkableAt(t,n-1)||d.push([t+h,n-1]));else for(m=r.getNeighbors(i,TS.IfAtMostOneObstacle),M=0,x=m.length;M<x;++M)v=m[M],d.push([v.x,v.y]);return d};Bm.exports=Ws});var Hm=tn((DE,zm)=>{Me();Se();var ih=kn(),RS=Pm(),CS=Dm(),PS=Um(),IS=km();function LS(i){return i=i||{},i.diagonalMovement===ih.Never?new RS(i):i.diagonalMovement===ih.Always?new CS(i):i.diagonalMovement===ih.OnlyWhenNoObstacles?new PS(i):new IS(i)}zm.exports=LS});var Gm=tn((UE,Vm)=>{Me();Se();Vm.exports={Heap:zo(),Node:Ec(),Grid:Yp(),Util:dr(),DiagonalMovement:kn(),Heuristic:zs(),AStarFinder:Rc(),BestFirstFinder:em(),BreadthFirstFinder:im(),DijkstraFinder:om(),BiAStarFinder:Lc(),BiBestFirstFinder:dm(),BiBreadthFirstFinder:vm(),BiDijkstraFinder:xm(),IDAStarFinder:wm(),JumpPointFinder:Hm()}});var Xm=tn((kE,Wm)=>{Me();Se();Wm.exports=Gm()});var Sg=tn((kh,zh)=>{Me();Se();(function(i,e){typeof kh=="object"&&typeof zh<"u"?zh.exports=e():typeof define=="function"&&define.amd?define(e):(i=typeof globalThis<"u"?globalThis:i||self,i.Dexie=e())})(kh,(function(){"use strict";var i=function(c,l){return i=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(p,_){p.__proto__=_}||function(p,_){for(var b in _)Object.prototype.hasOwnProperty.call(_,b)&&(p[b]=_[b])},i(c,l)};function e(c,l){if(typeof l!="function"&&l!==null)throw new TypeError("Class extends value "+String(l)+" is not a constructor or null");i(c,l);function p(){this.constructor=c}c.prototype=l===null?Object.create(l):(p.prototype=l.prototype,new p)}var t=function(){return t=Object.assign||function(l){for(var p,_=1,b=arguments.length;_<b;_++){p=arguments[_];for(var w in p)Object.prototype.hasOwnProperty.call(p,w)&&(l[w]=p[w])}return l},t.apply(this,arguments)};function n(c,l,p){if(p||arguments.length===2)for(var _=0,b=l.length,w;_<b;_++)(w||!(_ in l))&&(w||(w=Array.prototype.slice.call(l,0,_)),w[_]=l[_]);return c.concat(w||Array.prototype.slice.call(l))}typeof SuppressedError=="function"&&SuppressedError;var r=typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:global,s=Object.keys,o=Array.isArray;typeof Promise<"u"&&!r.Promise&&(r.Promise=Promise);function a(c,l){return typeof l!="object"||s(l).forEach(function(p){c[p]=l[p]}),c}var u=Object.getPrototypeOf,h={}.hasOwnProperty;function f(c,l){return h.call(c,l)}function d(c,l){typeof l=="function"&&(l=l(u(c))),(typeof Reflect>"u"?s:Reflect.ownKeys)(l).forEach(function(p){v(c,p,l[p])})}var m=Object.defineProperty;function v(c,l,p,_){m(c,l,a(p&&f(p,"get")&&typeof p.get=="function"?{get:p.get,set:p.set,configurable:!0}:{value:p,configurable:!0,writable:!0},_))}function M(c){return{from:function(l){return c.prototype=Object.create(l.prototype),v(c.prototype,"constructor",c),{extend:d.bind(null,c.prototype)}}}}var x=Object.getOwnPropertyDescriptor;function y(c,l){var p=x(c,l),_;return p||(_=u(c))&&y(_,l)}var g=[].slice;function E(c,l,p){return g.call(c,l,p)}function S(c,l){return l(c)}function P(c){if(!c)throw new Error("Assertion Failed")}function k(c){r.setImmediate?setImmediate(c):setTimeout(c,0)}function D(c,l){return c.reduce(function(p,_,b){var w=l(_,b);return w&&(p[w[0]]=w[1]),p},{})}function A(c,l){if(typeof l=="string"&&f(c,l))return c[l];if(!l)return c;if(typeof l!="string"){for(var p=[],_=0,b=l.length;_<b;++_){var w=A(c,l[_]);p.push(w)}return p}var T=l.indexOf(".");if(T!==-1){var U=c[l.substr(0,T)];return U==null?void 0:A(U,l.substr(T+1))}}function G(c,l,p){if(!(!c||l===void 0)&&!("isFrozen"in Object&&Object.isFrozen(c)))if(typeof l!="string"&&"length"in l){P(typeof p!="string"&&"length"in p);for(var _=0,b=l.length;_<b;++_)G(c,l[_],p[_])}else{var w=l.indexOf(".");if(w!==-1){var T=l.substr(0,w),U=l.substr(w+1);if(U==="")p===void 0?o(c)&&!isNaN(parseInt(T))?c.splice(T,1):delete c[T]:c[T]=p;else{var F=c[T];if(!F||!f(c,T)){if(p===void 0)return;F=c[T]={}}G(F,U,p)}}else p===void 0?o(c)&&!isNaN(parseInt(l))?c.splice(l,1):delete c[l]:c[l]=p}}function C(c,l){typeof l=="string"?G(c,l,void 0):"length"in l&&[].map.call(l,function(p){G(c,p,void 0)})}function L(c){var l={};for(var p in c)f(c,p)&&(l[p]=c[p]);return l}var Z=[].concat;function ce(c){return Z.apply([],c)}var Ae="BigUint64Array,BigInt64Array,Array,Boolean,String,Date,RegExp,Blob,File,FileList,FileSystemFileHandle,FileSystemDirectoryHandle,ArrayBuffer,DataView,Uint8ClampedArray,ImageBitmap,ImageData,Map,Set,CryptoKey".split(",").concat(ce([8,16,32,64].map(function(c){return["Int","Uint","Float"].map(function(l){return l+c+"Array"})}))).filter(function(c){return r[c]}),W=new Set(Ae.map(function(c){return r[c]}));function X(c){var l={};for(var p in c)if(f(c,p)){var _=c[p];l[p]=!_||typeof _!="object"||W.has(_.constructor)?_:X(_)}return l}var te=null;function oe(c){te=new WeakMap;var l=ue(c);return te=null,l}function ue(c){if(!c||typeof c!="object")return c;var l=te.get(c);if(l)return l;if(o(c)){l=[],te.set(c,l);for(var p=0,_=c.length;p<_;++p)l.push(ue(c[p]))}else if(W.has(c.constructor))l=c;else{var b=u(c);l=b===Object.prototype?{}:Object.create(b),te.set(c,l);for(var w in c)f(c,w)&&(l[w]=ue(c[w]))}return l}var fe={}.toString;function xe(c){return fe.call(c).slice(8,-1)}var Te=typeof Symbol<"u"?Symbol.iterator:"@@iterator",Xe=typeof Te=="symbol"?function(c){var l;return c!=null&&(l=c[Te])&&l.apply(c)}:function(){return null};function se(c,l){var p=c.indexOf(l);return p>=0&&c.splice(p,1),p>=0}var ve={};function Le(c){var l,p,_,b;if(arguments.length===1){if(o(c))return c.slice();if(this===ve&&typeof c=="string")return[c];if(b=Xe(c)){for(p=[];_=b.next(),!_.done;)p.push(_.value);return p}if(c==null)return[c];if(l=c.length,typeof l=="number"){for(p=new Array(l);l--;)p[l]=c[l];return p}return[c]}for(l=arguments.length,p=new Array(l);l--;)p[l]=arguments[l];return p}var Je=typeof Symbol<"u"?function(c){return c[Symbol.toStringTag]==="AsyncFunction"}:function(){return!1},Qe=["Modify","Bulk","OpenFailed","VersionChange","Schema","Upgrade","InvalidTable","MissingAPI","NoSuchDatabase","InvalidArgument","SubTransaction","Unsupported","Internal","DatabaseClosed","PrematureCommit","ForeignAwait"],Ye=["Unknown","Constraint","Data","TransactionInactive","ReadOnly","Version","NotFound","InvalidState","InvalidAccess","Abort","Timeout","QuotaExceeded","Syntax","DataClone"],_t=Qe.concat(Ye),dt={VersionChanged:"Database version changed by other database connection",DatabaseClosed:"Database has been closed",Abort:"Transaction aborted",TransactionInactive:"Transaction has already completed or failed",MissingAPI:"IndexedDB API missing. Please visit https://tinyurl.com/y2uuvskb"};function wt(c,l){this.name=c,this.message=l}M(wt).from(Error).extend({toString:function(){return this.name+": "+this.message}});function ne(c,l){return c+". Errors: "+Object.keys(l).map(function(p){return l[p].toString()}).filter(function(p,_,b){return b.indexOf(p)===_}).join(`
`)}function an(c,l,p,_){this.failures=l,this.failedKeys=_,this.successCount=p,this.message=ne(c,l)}M(an).from(wt);function je(c,l){this.name="BulkError",this.failures=Object.keys(l).map(function(p){return l[p]}),this.failuresByPos=l,this.message=ne(c,this.failures)}M(je).from(wt);var ft=_t.reduce(function(c,l){return c[l]=l+"Error",c},{}),Ze=wt,Pe=_t.reduce(function(c,l){var p=l+"Error";function _(b,w){this.name=p,b?typeof b=="string"?(this.message="".concat(b).concat(w?`
 `+w:""),this.inner=w||null):typeof b=="object"&&(this.message="".concat(b.name," ").concat(b.message),this.inner=b):(this.message=dt[l]||p,this.inner=null)}return M(_).from(Ze),c[l]=_,c},{});Pe.Syntax=SyntaxError,Pe.Type=TypeError,Pe.Range=RangeError;var Mt=Ye.reduce(function(c,l){return c[l+"Error"]=Pe[l],c},{});function B(c,l){if(!c||c instanceof wt||c instanceof TypeError||c instanceof SyntaxError||!c.name||!Mt[c.name])return c;var p=new Mt[c.name](l||c.message,c);return"stack"in c&&v(p,"stack",{get:function(){return this.inner.stack}}),p}var I=_t.reduce(function(c,l){return["Syntax","Type","Range"].indexOf(l)===-1&&(c[l+"Error"]=Pe[l]),c},{});I.ModifyError=an,I.DexieError=wt,I.BulkError=je;function j(){}function be(c){return c}function Ee(c,l){return c==null||c===be?l:function(p){return l(c(p))}}function we(c,l){return function(){c.apply(this,arguments),l.apply(this,arguments)}}function et(c,l){return c===j?l:function(){var p=c.apply(this,arguments);p!==void 0&&(arguments[0]=p);var _=this.onsuccess,b=this.onerror;this.onsuccess=null,this.onerror=null;var w=l.apply(this,arguments);return _&&(this.onsuccess=this.onsuccess?we(_,this.onsuccess):_),b&&(this.onerror=this.onerror?we(b,this.onerror):b),w!==void 0?w:p}}function ze(c,l){return c===j?l:function(){c.apply(this,arguments);var p=this.onsuccess,_=this.onerror;this.onsuccess=this.onerror=null,l.apply(this,arguments),p&&(this.onsuccess=this.onsuccess?we(p,this.onsuccess):p),_&&(this.onerror=this.onerror?we(_,this.onerror):_)}}function qe(c,l){return c===j?l:function(){var p=c.apply(this,arguments),_=arguments[0];a(_,p);var b=this.onsuccess,w=this.onerror;this.onsuccess=null,this.onerror=null;var T=l.apply(this,arguments);return b&&(this.onsuccess=this.onsuccess?we(b,this.onsuccess):b),w&&(this.onerror=this.onerror?we(w,this.onerror):w),p===void 0?T===void 0?void 0:T:a(p,T)}}function lt(c,l){return c===j?l:function(){return l.apply(this,arguments)===!1?!1:c.apply(this,arguments)}}function mt(c,l){return c===j?l:function(){var p=c.apply(this,arguments);if(p&&typeof p.then=="function"){for(var _=this,b=arguments.length,w=new Array(b);b--;)w[b]=arguments[b];return p.then(function(){return l.apply(_,w)})}return l.apply(this,arguments)}}var _e=typeof location<"u"&&/^(http|https):\/\/(localhost|127\.0\.0\.1)/.test(location.href);function Pt(c,l){_e=c}var St={},pt=100,it=typeof Promise>"u"?[]:(function(){var c=Promise.resolve();if(typeof crypto>"u"||!crypto.subtle)return[c,u(c),c];var l=crypto.subtle.digest("SHA-512",new Uint8Array([0]));return[l,u(l),c]})(),Ke=it[0],ot=it[1],Ut=it[2],Xt=ot&&ot.then,gt=Ke&&Ke.constructor,Ce=!!Ut;function H(){queueMicrotask(_r)}var Ie=function(c,l){It.push([c,l]),st&&(H(),st=!1)},De=!0,st=!0,$e=[],kt=[],zt=be,Wt={id:"global",global:!0,ref:0,unhandleds:[],onunhandled:j,pgp:!1,env:{},finalize:j},He=Wt,It=[],Qt=0,xn=[];function Ne(c){if(typeof this!="object")throw new TypeError("Promises must be constructed via new");this._listeners=[],this._lib=!1;var l=this._PSD=He;if(typeof c!="function"){if(c!==St)throw new TypeError("Not a function");this._state=arguments[1],this._value=arguments[2],this._state===!1&&ni(this,this._value);return}this._state=null,this._value=null,++l.ref,mi(this,c)}var vr={get:function(){var c=He,l=Ue;function p(_,b){var w=this,T=!c.global&&(c!==He||l!==Ue),U=T&&!en(),F=new Ne(function(z,K){Wi(w,new Si(gi(_,c,T,U),gi(b,c,T,U),z,K,c))});return this._consoleTask&&(F._consoleTask=this._consoleTask),F}return p.prototype=St,p},set:function(c){v(this,"then",c&&c.prototype===St?vr:{get:function(){return c},set:vr.set})}};d(Ne.prototype,{then:vr,_then:function(c,l){Wi(this,new Si(null,null,c,l,He))},catch:function(c){if(arguments.length===1)return this.then(null,c);var l=arguments[0],p=arguments[1];return typeof l=="function"?this.then(null,function(_){return _ instanceof l?p(_):q(_)}):this.then(null,function(_){return _&&_.name===l?p(_):q(_)})},finally:function(c){return this.then(function(l){return Ne.resolve(c()).then(function(){return l})},function(l){return Ne.resolve(c()).then(function(){return q(l)})})},timeout:function(c,l){var p=this;return c<1/0?new Ne(function(_,b){var w=setTimeout(function(){return b(new Pe.Timeout(l))},c);p.then(_,b).finally(clearTimeout.bind(null,w))}):this}}),typeof Symbol<"u"&&Symbol.toStringTag&&v(Ne.prototype,Symbol.toStringTag,"Dexie.Promise"),Wt.env=zn();function Si(c,l,p,_,b){this.onFulfilled=typeof c=="function"?c:null,this.onRejected=typeof l=="function"?l:null,this.resolve=p,this.reject=_,this.psd=b}d(Ne,{all:function(){var c=Le.apply(null,arguments).map(Dt);return new Ne(function(l,p){c.length===0&&l([]);var _=c.length;c.forEach(function(b,w){return Ne.resolve(b).then(function(T){c[w]=T,--_||l(c)},p)})})},resolve:function(c){if(c instanceof Ne)return c;if(c&&typeof c.then=="function")return new Ne(function(p,_){c.then(p,_)});var l=new Ne(St,!0,c);return l},reject:q,race:function(){var c=Le.apply(null,arguments).map(Dt);return new Ne(function(l,p){c.map(function(_){return Ne.resolve(_).then(l,p)})})},PSD:{get:function(){return He},set:function(c){return He=c}},totalEchoes:{get:function(){return Ue}},newPSD:Bt,usePSD:qn,scheduler:{get:function(){return Ie},set:function(c){Ie=c}},rejectionMapper:{get:function(){return zt},set:function(c){zt=c}},follow:function(c,l){return new Ne(function(p,_){return Bt(function(b,w){var T=He;T.unhandleds=[],T.onunhandled=w,T.finalize=we(function(){var U=this;ie(function(){U.unhandleds.length===0?b():w(U.unhandleds[0])})},T.finalize),c()},l,p,_)})}}),gt&&(gt.allSettled&&v(Ne,"allSettled",function(){var c=Le.apply(null,arguments).map(Dt);return new Ne(function(l){c.length===0&&l([]);var p=c.length,_=new Array(p);c.forEach(function(b,w){return Ne.resolve(b).then(function(T){return _[w]={status:"fulfilled",value:T}},function(T){return _[w]={status:"rejected",reason:T}}).then(function(){return--p||l(_)})})})}),gt.any&&typeof AggregateError<"u"&&v(Ne,"any",function(){var c=Le.apply(null,arguments).map(Dt);return new Ne(function(l,p){c.length===0&&p(new AggregateError([]));var _=c.length,b=new Array(_);c.forEach(function(w,T){return Ne.resolve(w).then(function(U){return l(U)},function(U){b[T]=U,--_||p(new AggregateError(b))})})})}),gt.withResolvers&&(Ne.withResolvers=gt.withResolvers));function mi(c,l){try{l(function(p){if(c._state===null){if(p===c)throw new TypeError("A promise cannot be resolved with itself.");var _=c._lib&&ii();p&&typeof p.then=="function"?mi(c,function(b,w){p instanceof Ne?p._then(b,w):p.then(b,w)}):(c._state=!0,c._value=p,yr(c)),_&&N()}},ni.bind(null,c))}catch(p){ni(c,p)}}function ni(c,l){if(kt.push(l),c._state===null){var p=c._lib&&ii();l=zt(l),c._state=!1,c._value=l,R(c),yr(c),p&&N()}}function yr(c){var l=c._listeners;c._listeners=[];for(var p=0,_=l.length;p<_;++p)Wi(c,l[p]);var b=c._PSD;--b.ref||b.finalize(),Qt===0&&(++Qt,Ie(function(){--Qt===0&&J()},[]))}function Wi(c,l){if(c._state===null){c._listeners.push(l);return}var p=c._state?l.onFulfilled:l.onRejected;if(p===null)return(c._state?l.resolve:l.reject)(c._value);++l.psd.ref,++Qt,Ie(wi,[p,c,l])}function wi(c,l,p){try{var _,b=l._value;!l._state&&kt.length&&(kt=[]),_=_e&&l._consoleTask?l._consoleTask.run(function(){return c(b)}):c(b),!l._state&&kt.indexOf(b)===-1&&O(l),p.resolve(_)}catch(w){p.reject(w)}finally{--Qt===0&&J(),--p.psd.ref||p.psd.finalize()}}function _r(){qn(Wt,function(){ii()&&N()})}function ii(){var c=De;return De=!1,st=!1,c}function N(){var c,l,p;do for(;It.length>0;)for(c=It,It=[],p=c.length,l=0;l<p;++l){var _=c[l];_[0].apply(null,_[1])}while(It.length>0);De=!0,st=!0}function J(){var c=$e;$e=[],c.forEach(function(_){_._PSD.onunhandled.call(null,_._value,_)});for(var l=xn.slice(0),p=l.length;p;)l[--p]()}function ie(c){function l(){c(),xn.splice(xn.indexOf(l),1)}xn.push(l),++Qt,Ie(function(){--Qt===0&&J()},[])}function R(c){$e.some(function(l){return l._value===c._value})||$e.push(c)}function O(c){for(var l=$e.length;l;)if($e[--l]._value===c._value){$e.splice(l,1);return}}function q(c){return new Ne(St,!1,c)}function $(c,l){var p=He;return function(){var _=ii(),b=He;try{return Lt(p,!0),c.apply(this,arguments)}catch(w){l&&l(w)}finally{Lt(b,!1),_&&N()}}}var ge={awaits:0,echoes:0,id:0},Re=0,Oe=[],Ge=0,Ue=0,Tt=0;function Bt(c,l,p,_){var b=He,w=Object.create(b);w.parent=b,w.ref=0,w.global=!1,w.id=++Tt,Wt.env,w.env=Ce?{Promise:Ne,PromiseProp:{value:Ne,configurable:!0,writable:!0},all:Ne.all,race:Ne.race,allSettled:Ne.allSettled,any:Ne.any,resolve:Ne.resolve,reject:Ne.reject}:{},l&&a(w,l),++b.ref,w.finalize=function(){--this.parent.ref||this.parent.finalize()};var T=qn(w,c,p,_);return w.ref===0&&w.finalize(),T}function Ht(){return ge.id||(ge.id=++Re),++ge.awaits,ge.echoes+=pt,ge.id}function en(){return ge.awaits?(--ge.awaits===0&&(ge.id=0),ge.echoes=ge.awaits*pt,!0):!1}(""+Xt).indexOf("[native code]")===-1&&(Ht=en=j);function Dt(c){return ge.echoes&&c&&c.constructor===gt?(Ht(),c.then(function(l){return en(),l},function(l){return en(),Rt(l)})):c}function xt(c){++Ue,(!ge.echoes||--ge.echoes===0)&&(ge.echoes=ge.awaits=ge.id=0),Oe.push(He),Lt(c,!0)}function Vt(){var c=Oe[Oe.length-1];Oe.pop(),Lt(c,!1)}function Lt(c,l){var p=He;if((l?ge.echoes&&(!Ge++||c!==He):Ge&&(!--Ge||c!==He))&&queueMicrotask(l?xt.bind(null,c):Vt),c!==He&&(He=c,p===Wt&&(Wt.env=zn()),Ce)){var _=Wt.env.Promise,b=c.env;(p.global||c.global)&&(Object.defineProperty(r,"Promise",b.PromiseProp),_.all=b.all,_.race=b.race,_.resolve=b.resolve,_.reject=b.reject,b.allSettled&&(_.allSettled=b.allSettled),b.any&&(_.any=b.any))}}function zn(){var c=r.Promise;return Ce?{Promise:c,PromiseProp:Object.getOwnPropertyDescriptor(r,"Promise"),all:c.all,race:c.race,allSettled:c.allSettled,any:c.any,resolve:c.resolve,reject:c.reject}:{}}function qn(c,l,p,_,b){var w=He;try{return Lt(c,!0),l(p,_,b)}finally{Lt(w,!1)}}function gi(c,l,p,_){return typeof c!="function"?c:function(){var b=He;p&&Ht(),Lt(l,!0);try{return c.apply(this,arguments)}finally{Lt(b,!1),_&&queueMicrotask(en)}}}function xr(c){Promise===gt&&ge.echoes===0?Ge===0?c():enqueueNativeMicroTask(c):setTimeout(c,0)}var Rt=Ne.reject;function ri(c,l,p,_){if(!c.idbdb||!c._state.openComplete&&!He.letThrough&&!c._vip){if(c._state.openComplete)return Rt(new Pe.DatabaseClosed(c._state.dbOpenError));if(!c._state.isBeingOpened){if(!c._state.autoOpen)return Rt(new Pe.DatabaseClosed);c.open().catch(j)}return c._state.dbReadyPromise.then(function(){return ri(c,l,p,_)})}else{var b=c._createTransaction(l,p,c._dbSchema);try{b.create(),c._state.PR1398_maxLoop=3}catch(w){return w.name===ft.InvalidState&&c.isOpen()&&--c._state.PR1398_maxLoop>0?(console.warn("Dexie: Need to reopen db"),c.close({disableAutoOpen:!1}),c.open().then(function(){return ri(c,l,p,_)})):Rt(w)}return b._promise(l,function(w,T){return Bt(function(){return He.trans=b,_(w,T,b)})}).then(function(w){if(l==="readwrite")try{b.idbtrans.commit()}catch{}return l==="readonly"?w:b._completion.then(function(){return w})})}}var jr="4.4.7",un="\uFFFF",br=-1/0,si="Invalid key provided. Keys must be of type string, number, Date or Array<string | number | Date>.",Js="String expected.",Kh=1e3,Wo="__dbnames",$c="readonly",Qc="readwrite";function Mr(c,l){return c?l?function(){return c.apply(this,arguments)&&l.apply(this,arguments)}:c:l}var Yh={type:3,lower:-1/0,lowerOpen:!1,upper:[[]],upperOpen:!1};function Xo(c){return typeof c=="string"&&!/\./.test(c)?function(l){return l[c]===void 0&&c in l&&(l=oe(l),delete l[c]),l}:function(l){return l}}function jh(){throw Pe.Type("Entity instances must never be new:ed. Instances are generated by the framework bypassing the constructor.")}function Ft(c,l){try{var p=Zh(c),_=Zh(l);if(p!==_)return p==="Array"?1:_==="Array"?-1:p==="binary"?1:_==="binary"?-1:p==="string"?1:_==="string"?-1:p==="Date"?1:_!=="Date"?NaN:-1;switch(p){case"number":case"Date":case"string":return c>l?1:c<l?-1:0;case"binary":return Lg(Jh(c),Jh(l));case"Array":return Ig(c,l)}}catch{}return NaN}function Ig(c,l){for(var p=c.length,_=l.length,b=p<_?p:_,w=0;w<b;++w){var T=Ft(c[w],l[w]);if(T!==0)return T}return p===_?0:p<_?-1:1}function Lg(c,l){for(var p=c.length,_=l.length,b=p<_?p:_,w=0;w<b;++w)if(c[w]!==l[w])return c[w]<l[w]?-1:1;return p===_?0:p<_?-1:1}function Zh(c){var l=typeof c;if(l!=="object")return l;if(ArrayBuffer.isView(c))return"binary";var p=xe(c);return p==="ArrayBuffer"?"binary":p}function Jh(c){return c instanceof Uint8Array?c:ArrayBuffer.isView(c)?new Uint8Array(c.buffer,c.byteOffset,c.byteLength):new Uint8Array(c)}function qo(c,l,p){var _=c.schema.yProps;return _?(l&&p.numFailures>0&&(l=l.filter(function(b,w){return!p.failures[w]})),Promise.all(_.map(function(b){var w=b.updatesTable;return l?c.db.table(w).where("k").anyOf(l).delete():c.db.table(w).clear()})).then(function(){return p})):p}var $s=(function(){function c(l){this["@@propmod"]=l}return c.prototype.execute=function(l){var p,_=this["@@propmod"];if(_.add!==void 0){var b=_.add;if(o(b))return n(n([],o(l)?l:[],!0),b,!0).sort();if(typeof b=="number")return(Number(l)||0)+b;if(typeof b=="bigint")try{return BigInt(l)+b}catch{return BigInt(0)+b}throw new TypeError("Invalid term ".concat(b))}if(_.remove!==void 0){var w=_.remove;if(o(w))return o(l)?l.filter(function(U){return!w.includes(U)}).sort():[];if(typeof w=="number")return Number(l)-w;if(typeof w=="bigint")try{return BigInt(l)-w}catch{return BigInt(0)-w}throw new TypeError("Invalid subtrahend ".concat(w))}var T=(p=_.replacePrefix)===null||p===void 0?void 0:p[0];return T&&typeof l=="string"&&l.startsWith(T)?_.replacePrefix[1]+l.substring(T.length):l},c})();function $h(c,l){for(var p=s(l),_=p.length,b=!1,w=0;w<_;++w){var T=p[w],U=l[T],F=A(c,T);U instanceof $s?(G(c,T,U.execute(F)),b=!0):F!==U&&(G(c,T,U),b=!0)}return b}var Qh=(function(){function c(){}return c.prototype._trans=function(l,p,_){var b=this._tx||He.trans,w=this.name,T=_e&&typeof console<"u"&&console.createTask&&console.createTask("Dexie: ".concat(l==="readonly"?"read":"write"," ").concat(this.name));function U(K,ee,re){if(!re.schema[w])throw new Pe.NotFound("Table "+w+" not part of transaction");return p(re.idbtrans,re)}var F=ii();try{var z=b&&b.db._novip===this.db._novip?b===He.trans?b._promise(l,U,_):Bt(function(){return b._promise(l,U,_)},{trans:b,transless:He.transless||He}):ri(this.db,l,[this.name],U);return T&&(z._consoleTask=T,z=z.catch(function(K){return console.trace(K),Rt(K)})),z}finally{F&&N()}},c.prototype.get=function(l,p){var _=this;return l&&l.constructor===Object?this.where(l).first(p):l==null?Rt(new Pe.Type("Invalid argument to Table.get()")):this._trans("readonly",function(b){return _.core.get({trans:b,key:l}).then(function(w){return _.hook.reading.fire(w)})}).then(p)},c.prototype.where=function(l){if(typeof l=="string")return new this.db.WhereClause(this,l);if(o(l))return new this.db.WhereClause(this,"[".concat(l.join("+"),"]"));var p=s(l);if(p.length===1)return this.where(p[0]).equals(l[p[0]]);var _=this.schema.indexes.concat(this.schema.primKey).filter(function(K){if(K.compound&&p.every(function(re){return K.keyPath.indexOf(re)>=0})){for(var ee=0;ee<p.length;++ee)if(p.indexOf(K.keyPath[ee])===-1)return!1;return!0}return!1}).sort(function(K,ee){return K.keyPath.length-ee.keyPath.length})[0];if(_&&this.db._maxKey!==un){var b=_.keyPath.slice(0,p.length);return this.where(b).equals(b.map(function(K){return l[K]}))}!_&&_e&&console.warn("The query ".concat(JSON.stringify(l)," on ").concat(this.name," would benefit from a ")+"compound index [".concat(p.join("+"),"]"));var w=this.schema.idxByName;function T(K,ee){return Ft(K,ee)===0}var U=p.reduce(function(K,ee){var re=K[0],pe=K[1],Y=w[ee],Q=l[ee];return[re||Y,re||!Y?Mr(pe,Y&&Y.multi?function(le){var ae=A(le,ee);return o(ae)&&ae.some(function(ye){return T(Q,ye)})}:function(le){return T(Q,A(le,ee))}):pe]},[null,null]),F=U[0],z=U[1];return F?this.where(F.name).equals(l[F.keyPath]).filter(z):_?this.filter(z):this.where(p).equals("")},c.prototype.filter=function(l){return this.toCollection().and(l)},c.prototype.count=function(l){return this.toCollection().count(l)},c.prototype.offset=function(l){return this.toCollection().offset(l)},c.prototype.limit=function(l){return this.toCollection().limit(l)},c.prototype.each=function(l){return this.toCollection().each(l)},c.prototype.toArray=function(l){return this.toCollection().toArray(l)},c.prototype.toCollection=function(){return new this.db.Collection(new this.db.WhereClause(this))},c.prototype.orderBy=function(l){return new this.db.Collection(new this.db.WhereClause(this,o(l)?"[".concat(l.join("+"),"]"):l))},c.prototype.reverse=function(){return this.toCollection().reverse()},c.prototype.mapToClass=function(l){var p=this,_=p.db,b=p.name;this.schema.mappedClass=l,l.prototype instanceof jh&&(l=(function(F){e(z,F);function z(){return F!==null&&F.apply(this,arguments)||this}return Object.defineProperty(z.prototype,"db",{get:function(){return _},enumerable:!1,configurable:!0}),z.prototype.table=function(){return b},z})(l));for(var w=new Set,T=l.prototype;T;T=u(T))Object.getOwnPropertyNames(T).forEach(function(F){return w.add(F)});var U=function(F){if(!F)return F;var z=Object.create(l.prototype);for(var K in F)if(!w.has(K))try{z[K]=F[K]}catch{}return z};return this.schema.readHook&&this.hook.reading.unsubscribe(this.schema.readHook),this.schema.readHook=U,this.hook("reading",U),l},c.prototype.defineClass=function(){function l(p){a(this,p)}return this.mapToClass(l)},c.prototype.add=function(l,p){var _=this,b=this.schema.primKey,w=b.auto,T=b.keyPath,U=l;return T&&w&&(U=Xo(T)(l)),this._trans("readwrite",function(F){return _.core.mutate({trans:F,type:"add",keys:p!=null?[p]:null,values:[U]})}).then(function(F){return F.numFailures?Ne.reject(F.failures[0]):F.lastResult}).then(function(F){if(T)try{G(l,T,F)}catch{}return F})},c.prototype.upsert=function(l,p){var _=this,b=this.schema.primKey.keyPath;return this._trans("readwrite",function(w){return _.core.get({trans:w,key:l}).then(function(T){var U=T??{};return $h(U,p),b&&G(U,b,l),_.core.mutate({trans:w,type:"put",values:[U],keys:[l],upsert:!0,updates:{keys:[l],changeSpecs:[p]}}).then(function(F){return F.numFailures?Ne.reject(F.failures[0]):!!T})})})},c.prototype.update=function(l,p){if(typeof l=="object"&&!o(l)){var _=A(l,this.schema.primKey.keyPath);return _===void 0?Rt(new Pe.InvalidArgument("Given object does not contain its primary key")):this.where(":id").equals(_).modify(p)}else return this.where(":id").equals(l).modify(p)},c.prototype.put=function(l,p){var _=this,b=this.schema.primKey,w=b.auto,T=b.keyPath,U=l;return T&&w&&(U=Xo(T)(l)),this._trans("readwrite",function(F){return _.core.mutate({trans:F,type:"put",values:[U],keys:p!=null?[p]:null})}).then(function(F){return F.numFailures?Ne.reject(F.failures[0]):F.lastResult}).then(function(F){if(T)try{G(l,T,F)}catch{}return F})},c.prototype.delete=function(l){var p=this;return this._trans("readwrite",function(_){return p.core.mutate({trans:_,type:"delete",keys:[l]}).then(function(b){return qo(p,[l],b)}).then(function(b){return b.numFailures?Ne.reject(b.failures[0]):void 0})})},c.prototype.clear=function(){var l=this;return this._trans("readwrite",function(p){return l.core.mutate({trans:p,type:"deleteRange",range:Yh}).then(function(_){return qo(l,null,_)})}).then(function(p){return p.numFailures?Ne.reject(p.failures[0]):void 0})},c.prototype.bulkGet=function(l){var p=this;return this._trans("readonly",function(_){return p.core.getMany({keys:l,trans:_}).then(function(b){return b.map(function(w){return p.hook.reading.fire(w)})})})},c.prototype.bulkAdd=function(l,p,_){var b=this,w=Array.isArray(p)?p:void 0;_=_||(w?void 0:p);var T=_?_.allKeys:void 0;return this._trans("readwrite",function(U){var F=b.schema.primKey,z=F.auto,K=F.keyPath;if(K&&w)throw new Pe.InvalidArgument("bulkAdd(): keys argument invalid on tables with inbound keys");if(w&&w.length!==l.length)throw new Pe.InvalidArgument("Arguments objects and keys must have the same length");var ee=l.length,re=K&&z?l.map(Xo(K)):l;return b.core.mutate({trans:U,type:"add",keys:w,values:re,wantResults:T}).then(function(pe){var Y=pe.numFailures,Q=pe.results,le=pe.lastResult,ae=pe.failures,ye=T?Q:le;if(Y===0)return ye;throw new je("".concat(b.name,".bulkAdd(): ").concat(Y," of ").concat(ee," operations failed"),ae)})})},c.prototype.bulkPut=function(l,p,_){var b=this,w=Array.isArray(p)?p:void 0;_=_||(w?void 0:p);var T=_?_.allKeys:void 0;return this._trans("readwrite",function(U){var F=b.schema.primKey,z=F.auto,K=F.keyPath;if(K&&w)throw new Pe.InvalidArgument("bulkPut(): keys argument invalid on tables with inbound keys");if(w&&w.length!==l.length)throw new Pe.InvalidArgument("Arguments objects and keys must have the same length");var ee=l.length,re=K&&z?l.map(Xo(K)):l;return b.core.mutate({trans:U,type:"put",keys:w,values:re,wantResults:T}).then(function(pe){var Y=pe.numFailures,Q=pe.results,le=pe.lastResult,ae=pe.failures,ye=T?Q:le;if(Y===0)return ye;throw new je("".concat(b.name,".bulkPut(): ").concat(Y," of ").concat(ee," operations failed"),ae)})})},c.prototype.bulkUpdate=function(l){var p=this,_=l.map(function(T){return T.key}),b=l.map(function(T){return T.changes}),w=[];return this._trans("readwrite",function(T){var U=p.core;return U.getMany({trans:T,keys:_,cache:"clone"}).then(function(F){var z=U.schema.primaryKey,K=z.outbound,ee=z.extractKey,re=[],pe=[];l.forEach(function(Q,le){var ae=Q.key,ye=Q.changes,me=F[le];if(me){for(var he=0,de=Object.keys(ye);he<de.length;he++){var Ve=de[he];G(me,Ve,ye[Ve])}if(!K&&Ft(ee(me),ae)!==0)throw new Pe.Constraint("Cannot update primary key in bulkUpdate()");w.push(le),re.push(ae),pe.push(me)}});var Y=re.length;return U.mutate({trans:T,type:"put",keys:re,values:pe,updates:{keys:_,changeSpecs:b}}).then(function(Q){var le=Q.numFailures,ae=Q.failures;if(le===0)return Y;for(var ye=0,me=Object.keys(ae);ye<me.length;ye++){var he=me[ye],de=w[Number(he)];if(de!=null){var Ve=ae[he];delete ae[he],ae[de]=Ve}}throw new je("".concat(p.name,".bulkUpdate(): ").concat(le," of ").concat(Y," operations failed"),ae)})})})},c.prototype.bulkDelete=function(l){var p=this,_=l.length;return this._trans("readwrite",function(b){return p.core.mutate({trans:b,type:"delete",keys:l}).then(function(w){return qo(p,l,w)})}).then(function(b){var w=b.numFailures,T=b.lastResult,U=b.failures;if(w===0)return T;throw new je("".concat(p.name,".bulkDelete(): ").concat(w," of ").concat(_," operations failed"),U)})},c})();function Qs(c){var l={},p=function(U,F){if(F){for(var z=arguments.length,K=new Array(z-1);--z;)K[z-1]=arguments[z];return l[U].subscribe.apply(null,K),c}else if(typeof U=="string")return l[U]};p.addEventType=w;for(var _=1,b=arguments.length;_<b;++_)w(arguments[_]);return p;function w(U,F,z){if(typeof U=="object")return T(U);F||(F=lt),z||(z=j);var K={subscribers:[],fire:z,subscribe:function(ee){K.subscribers.indexOf(ee)===-1&&(K.subscribers.push(ee),K.fire=F(K.fire,ee))},unsubscribe:function(ee){K.subscribers=K.subscribers.filter(function(re){return re!==ee}),K.fire=K.subscribers.reduce(F,z)}};return l[U]=p[U]=K,K}function T(U){s(U).forEach(function(F){var z=U[F];if(o(z))w(F,U[F][0],U[F][1]);else if(z==="asap")var K=w(F,be,function(){for(var re=arguments.length,pe=new Array(re);re--;)pe[re]=arguments[re];K.subscribers.forEach(function(Y){k(function(){Y.apply(null,pe)})})});else throw new Pe.InvalidArgument("Invalid event config")})}}function eo(c,l){return M(l).from({prototype:c}),l}function Dg(c){return eo(Qh.prototype,function(p,_,b){this.db=c,this._tx=b,this.name=p,this.schema=_,this.hook=c._allTables[p]?c._allTables[p].hook:Qs(null,{creating:[et,j],reading:[Ee,be],updating:[qe,j],deleting:[ze,j]})})}function Zr(c,l){return!(c.filter||c.algorithm||c.or)&&(l?c.justLimit:!c.replayFilter)}function el(c,l){c.filter=Mr(c.filter,l)}function tl(c,l,p){var _=c.replayFilter;c.replayFilter=_?function(){return Mr(_(),l())}:l,c.justLimit=p&&!_}function Ng(c,l){c.isMatch=Mr(c.isMatch,l)}function Ko(c,l){if(c.isPrimKey)return l.primaryKey;var p=l.getIndexByKeyPath(c.index);if(!p)throw new Pe.Schema("KeyPath "+c.index+" on object store "+l.name+" is not indexed");return p}function ef(c,l,p){var _=Ko(c,l.schema);return l.openCursor({trans:p,values:!c.keysOnly,reverse:c.dir==="prev",unique:!!c.unique,query:{index:_,range:c.range}})}function Yo(c,l,p,_){var b=c.replayFilter?Mr(c.filter,c.replayFilter()):c.filter;if(c.or){var w={},T=function(U,F,z){if(!b||b(F,z,function(re){return F.stop(re)},function(re){return F.fail(re)})){var K=F.primaryKey,ee=""+K;ee==="[object ArrayBuffer]"&&(ee=""+new Uint8Array(K)),f(w,ee)||(w[ee]=!0,l(U,F,z))}};return Promise.all([c.or._iterate(T,p),tf(ef(c,_,p),c.algorithm,T,!c.keysOnly&&c.valueMapper)])}else return tf(ef(c,_,p),Mr(c.algorithm,b),l,!c.keysOnly&&c.valueMapper)}function tf(c,l,p,_){var b=_?function(T,U,F){return p(_(T),U,F)}:p,w=$(b);return c.then(function(T){if(T)return T.start(function(){var U=function(){return T.continue()};(!l||l(T,function(F){return U=F},function(F){T.stop(F),U=j},function(F){T.fail(F),U=j}))&&w(T.value,T,function(F){return U=F}),U()})})}var Og=(function(){function c(){}return c.prototype._read=function(l,p){var _=this._ctx;return _.error?_.table._trans(null,Rt.bind(null,_.error)):_.table._trans("readonly",l).then(p)},c.prototype._write=function(l){var p=this._ctx;return p.error?p.table._trans(null,Rt.bind(null,p.error)):p.table._trans("readwrite",l,"locked")},c.prototype._addAlgorithm=function(l){var p=this._ctx;p.algorithm=Mr(p.algorithm,l)},c.prototype._iterate=function(l,p){return Yo(this._ctx,l,p,this._ctx.table.core)},c.prototype.clone=function(l){var p=Object.create(this.constructor.prototype),_=Object.create(this._ctx);return l&&a(_,l),p._ctx=_,p},c.prototype.raw=function(){return this._ctx.valueMapper=null,this},c.prototype.each=function(l){var p=this._ctx;return this._read(function(_){return Yo(p,l,_,p.table.core)})},c.prototype.count=function(l){var p=this;return this._read(function(_){var b=p._ctx,w=b.table.core;if(Zr(b,!0))return w.count({trans:_,query:{index:Ko(b,w.schema),range:b.range}}).then(function(U){return Math.min(U,b.limit)});var T=0;return Yo(b,function(){return++T,!1},_,w).then(function(){return T})}).then(l)},c.prototype.sortBy=function(l,p){var _=l.split(".").reverse(),b=_[0],w=_.length-1;function T(z,K){return K?T(z[_[K]],K-1):z[b]}var U=this._ctx.dir==="next"?1:-1;function F(z,K){var ee=T(z,w),re=T(K,w);return Ft(ee,re)*U}return this.toArray(function(z){return z.slice().sort(F)}).then(p)},c.prototype.toArray=function(l){var p=this;return this._read(function(_){var b=p._ctx;if(Zr(b,!0)&&b.limit>0){var w=b.valueMapper,T=Ko(b,b.table.core.schema);return b.table.core.query({trans:_,limit:b.limit,values:!0,direction:b.dir==="prev"?"prev":void 0,query:{index:T,range:b.range}}).then(function(F){var z=F.result;return w?z.map(w):z})}else{var U=[];return Yo(b,function(F){return U.push(F)},_,b.table.core).then(function(){return U})}},l)},c.prototype.offset=function(l){var p=this._ctx;return l<=0?this:(p.offset+=l,Zr(p)?tl(p,function(){var _=l;return function(b,w){return _===0?!0:_===1?(--_,!1):(w(function(){b.advance(_),_=0}),!1)}}):tl(p,function(){var _=l;return function(){return--_<0}}),this)},c.prototype.limit=function(l){return this._ctx.limit=Math.min(this._ctx.limit,l),tl(this._ctx,function(){var p=l;return function(_,b,w){return--p<=0&&b(w),p>=0}},!0),this},c.prototype.until=function(l,p){return el(this._ctx,function(_,b,w){return l(_.value)?(b(w),p):!0}),this},c.prototype.first=function(l){return this.limit(1).toArray(function(p){return p[0]}).then(l)},c.prototype.last=function(l){return this.reverse().first(l)},c.prototype.filter=function(l){return el(this._ctx,function(p){return l(p.value)}),Ng(this._ctx,l),this},c.prototype.and=function(l){return this.filter(l)},c.prototype.or=function(l){return new this.db.WhereClause(this._ctx.table,l,this)},c.prototype.reverse=function(){return this._ctx.dir=this._ctx.dir==="prev"?"next":"prev",this._ondirectionchange&&this._ondirectionchange(this._ctx.dir),this},c.prototype.desc=function(){return this.reverse()},c.prototype.eachKey=function(l){var p=this._ctx;return p.keysOnly=!p.isMatch,this.each(function(_,b){l(b.key,b)})},c.prototype.eachUniqueKey=function(l){return this._ctx.unique="unique",this.eachKey(l)},c.prototype.eachPrimaryKey=function(l){var p=this._ctx;return p.keysOnly=!p.isMatch,this.each(function(_,b){l(b.primaryKey,b)})},c.prototype.keys=function(l){var p=this._ctx;p.keysOnly=!p.isMatch;var _=[];return this.each(function(b,w){_.push(w.key)}).then(function(){return _}).then(l)},c.prototype.primaryKeys=function(l){var p=this._ctx;if(Zr(p,!0)&&p.limit>0)return this._read(function(b){var w=Ko(p,p.table.core.schema);return p.table.core.query({trans:b,values:!1,limit:p.limit,direction:p.dir==="prev"?"prev":void 0,query:{index:w,range:p.range}})}).then(function(b){var w=b.result;return w}).then(l);p.keysOnly=!p.isMatch;var _=[];return this.each(function(b,w){_.push(w.primaryKey)}).then(function(){return _}).then(l)},c.prototype.uniqueKeys=function(l){return this._ctx.unique="unique",this.keys(l)},c.prototype.firstKey=function(l){return this.limit(1).keys(function(p){return p[0]}).then(l)},c.prototype.lastKey=function(l){return this.reverse().firstKey(l)},c.prototype.distinct=function(){var l=this._ctx,p=l.index&&l.table.schema.idxByName[l.index];if(!p||!p.multi)return this;var _={};return el(this._ctx,function(b){var w=b.primaryKey.toString(),T=f(_,w);return _[w]=!0,!T}),this},c.prototype.modify=function(l){var p=this,_=this._ctx;return this._write(function(b){var w;typeof l=="function"?w=l:w=function(ae){return $h(ae,l)};var T=_.table.core,U=T.schema.primaryKey,F=U.outbound,z=U.extractKey,K=200,ee=p.db._options.modifyChunkSize;ee&&(typeof ee=="object"?K=ee[T.name]||ee["*"]||200:K=ee);var re=[],pe=0,Y=[],Q=function(ae,ye){var me=ye.failures,he=ye.numFailures;pe+=ae-he;for(var de=0,Ve=s(me);de<Ve.length;de++){var Fe=Ve[de];re.push(me[Fe])}},le=l===nf;return p.clone().primaryKeys().then(function(ae){var ye=Zr(_)&&_.limit===1/0&&(typeof l!="function"||le)&&{index:_.index,range:_.range},me=function(he){var de=Math.min(K,ae.length-he),Ve=ae.slice(he,he+de);return(le?Promise.resolve([]):T.getMany({trans:b,keys:Ve,cache:"immutable"})).then(function(Fe){var ke=[],tt=[],Nt=F?[]:null,at=le?Ve:[];if(!le)for(var nt=0;nt<de;++nt){var vt=Fe[nt],bt={value:oe(vt),primKey:ae[he+nt]};w.call(bt,bt.value,bt)!==!1&&(bt.value==null?at.push(ae[he+nt]):!F&&Ft(z(vt),z(bt.value))!==0?(at.push(ae[he+nt]),ke.push(bt.value)):(tt.push(bt.value),F&&Nt.push(ae[he+nt])))}return Promise.resolve(ke.length>0&&T.mutate({trans:b,type:"add",values:ke}).then(function(Yt){for(var ct in Yt.failures)at.splice(parseInt(ct),1);Q(ke.length,Yt)})).then(function(){return(tt.length>0||ye&&typeof l=="object")&&T.mutate({trans:b,type:"put",keys:Nt,values:tt,criteria:ye,changeSpec:typeof l!="function"&&l,isAdditionalChunk:he>0}).then(function(Yt){return Q(tt.length,Yt)})}).then(function(){return(at.length>0||ye&&le)&&T.mutate({trans:b,type:"delete",keys:at,criteria:ye,isAdditionalChunk:he>0}).then(function(Yt){return qo(_.table,at,Yt)}).then(function(Yt){return Q(at.length,Yt)})}).then(function(){return ae.length>he+de&&me(he+K)})})};return me(0).then(function(){if(re.length>0)throw new an("Error modifying one or more objects",re,pe,Y);return ae.length})})})},c.prototype.delete=function(){var l=this._ctx,p=l.range;return Zr(l)&&!l.table.schema.yProps&&(l.isPrimKey||p.type===3)?this._write(function(_){var b=l.table.core.schema.primaryKey,w=p;return l.table.core.count({trans:_,query:{index:b,range:w}}).then(function(T){return l.table.core.mutate({trans:_,type:"deleteRange",range:w}).then(function(U){var F=U.failures,z=U.numFailures;if(z)throw new an("Could not delete some values",Object.keys(F).map(function(K){return F[K]}),T-z);return T-z})})}):this.modify(nf)},c})(),nf=function(c,l){return l.value=null};function Ug(c){return eo(Og.prototype,function(p,_){this.db=c;var b=Yh,w=null;if(_)try{b=_()}catch(z){w=z}var T=p._ctx,U=T.table,F=U.hook.reading.fire;this._ctx={table:U,index:T.index,isPrimKey:!T.index||U.schema.primKey.keyPath&&T.index===U.schema.primKey.name,range:b,keysOnly:!1,dir:"next",unique:"",algorithm:null,filter:null,replayFilter:null,justLimit:!0,isMatch:null,offset:0,limit:1/0,error:w,or:T.or,valueMapper:F!==be?F:null}})}function Fg(c,l){return c<l?-1:c===l?0:1}function Bg(c,l){return c>l?-1:c===l?0:1}function Hn(c,l,p){var _=c instanceof sf?new c.Collection(c):c;return _._ctx.error=p?new p(l):new TypeError(l),_}function Jr(c){var l=new c.Collection(c,function(){return rf("")});return l._addAlgorithm(function(){return!1}),l}function kg(c){return c==="next"?function(l){return l.toUpperCase()}:function(l){return l.toLowerCase()}}function zg(c){return c==="next"?function(l){return l.toLowerCase()}:function(l){return l.toUpperCase()}}function Hg(c,l,p,_,b,w){for(var T=Math.min(c.length,_.length),U=-1,F=0;F<T;++F){var z=l[F];if(z!==_[F])return b(c[F],p[F])<0?c.substr(0,F)+p[F]+p.substr(F+1):b(c[F],_[F])<0?c.substr(0,F)+_[F]+p.substr(F+1):U>=0?c.substr(0,U)+l[U]+p.substr(U+1):null;b(c[F],z)<0&&(U=F)}return T<_.length&&w==="next"?c+p.substr(c.length):T<c.length&&w==="prev"?c.substr(0,p.length):U<0?null:c.substr(0,U)+_[U]+p.substr(U+1)}function jo(c,l,p,_){var b,w,T,U,F,z,K,ee=p.length;if(!p.every(function(Q){return typeof Q=="string"}))return Hn(c,Js);function re(Q){b=kg(Q),w=zg(Q),T=Q==="next"?Fg:Bg;var le=p.map(function(ae){return{lower:w(ae),upper:b(ae)}}).sort(function(ae,ye){return T(ae.lower,ye.lower)});U=le.map(function(ae){return ae.upper}),F=le.map(function(ae){return ae.lower}),z=Q,K=Q==="next"?"":_}re("next");var pe=new c.Collection(c,function(){return Xi(U[0],F[ee-1]+_)});pe._ondirectionchange=function(Q){re(Q)};var Y=0;return pe._addAlgorithm(function(Q,le,ae){var ye=Q.key;if(typeof ye!="string")return!1;var me=w(ye);if(l(me,F,Y))return!0;for(var he=null,de=Y;de<ee;++de){var Ve=Hg(ye,me,U[de],F[de],T,z);Ve===null&&he===null?Y=de+1:(he===null||T(he,Ve)>0)&&(he=Ve)}return le(he!==null?function(){Q.continue(he+K)}:ae),!1}),pe}function Xi(c,l,p,_){return{type:2,lower:c,upper:l,lowerOpen:p,upperOpen:_}}function rf(c){return{type:1,lower:c,upper:c}}var sf=(function(){function c(){}return Object.defineProperty(c.prototype,"Collection",{get:function(){return this._ctx.table.db.Collection},enumerable:!1,configurable:!0}),c.prototype.between=function(l,p,_,b){_=_!==!1,b=b===!0;try{return this._cmp(l,p)>0||this._cmp(l,p)===0&&(_||b)&&!(_&&b)?Jr(this):new this.Collection(this,function(){return Xi(l,p,!_,!b)})}catch{return Hn(this,si)}},c.prototype.equals=function(l){return l==null?Hn(this,si):new this.Collection(this,function(){return rf(l)})},c.prototype.above=function(l){return l==null?Hn(this,si):new this.Collection(this,function(){return Xi(l,void 0,!0)})},c.prototype.aboveOrEqual=function(l){return l==null?Hn(this,si):new this.Collection(this,function(){return Xi(l,void 0,!1)})},c.prototype.below=function(l){return l==null?Hn(this,si):new this.Collection(this,function(){return Xi(void 0,l,!1,!0)})},c.prototype.belowOrEqual=function(l){return l==null?Hn(this,si):new this.Collection(this,function(){return Xi(void 0,l)})},c.prototype.startsWith=function(l){return typeof l!="string"?Hn(this,Js):this.between(l,l+un,!0,!0)},c.prototype.startsWithIgnoreCase=function(l){return l===""?this.startsWith(l):jo(this,function(p,_){return p.indexOf(_[0])===0},[l],un)},c.prototype.equalsIgnoreCase=function(l){return jo(this,function(p,_){return p===_[0]},[l],"")},c.prototype.anyOfIgnoreCase=function(){var l=Le.apply(ve,arguments);return l.length===0?Jr(this):jo(this,function(p,_){return _.indexOf(p)!==-1},l,"")},c.prototype.startsWithAnyOfIgnoreCase=function(){var l=Le.apply(ve,arguments);return l.length===0?Jr(this):jo(this,function(p,_){return _.some(function(b){return p.indexOf(b)===0})},l,un)},c.prototype.anyOf=function(){var l=this,p=Le.apply(ve,arguments),_=this._cmp;try{p.sort(_)}catch{return Hn(this,si)}if(p.length===0)return Jr(this);var b=new this.Collection(this,function(){return Xi(p[0],p[p.length-1])});b._ondirectionchange=function(T){_=T==="next"?l._ascending:l._descending,p.sort(_)};var w=0;return b._addAlgorithm(function(T,U,F){for(var z=T.key;_(z,p[w])>0;)if(++w,w===p.length)return U(F),!1;return _(z,p[w])===0?!0:(U(function(){T.continue(p[w])}),!1)}),b},c.prototype.notEqual=function(l){return this.inAnyRange([[br,l],[l,this.db._maxKey]],{includeLowers:!1,includeUppers:!1})},c.prototype.noneOf=function(){var l=Le.apply(ve,arguments);if(l.length===0)return new this.Collection(this);try{l.sort(this._ascending)}catch{return Hn(this,si)}var p=l.reduce(function(_,b){return _?_.concat([[_[_.length-1][1],b]]):[[br,b]]},null);return p.push([l[l.length-1],this.db._maxKey]),this.inAnyRange(p,{includeLowers:!1,includeUppers:!1})},c.prototype.inAnyRange=function(l,p){var _=this,b=this._cmp,w=this._ascending,T=this._descending,U=this._min,F=this._max;if(l.length===0)return Jr(this);if(!l.every(function(de){return de[0]!==void 0&&de[1]!==void 0&&w(de[0],de[1])<=0}))return Hn(this,"First argument to inAnyRange() must be an Array of two-value Arrays [lower,upper] where upper must not be lower than lower",Pe.InvalidArgument);var z=!p||p.includeLowers!==!1,K=p&&p.includeUppers===!0;function ee(de,Ve){for(var Fe=0,ke=de.length;Fe<ke;++Fe){var tt=de[Fe];if(b(Ve[0],tt[1])<0&&b(Ve[1],tt[0])>0){tt[0]=U(tt[0],Ve[0]),tt[1]=F(tt[1],Ve[1]);break}}return Fe===ke&&de.push(Ve),de}var re=w;function pe(de,Ve){return re(de[0],Ve[0])}var Y;try{Y=l.reduce(ee,[]),Y.sort(pe)}catch{return Hn(this,si)}var Q=0,le=K?function(de){return w(de,Y[Q][1])>0}:function(de){return w(de,Y[Q][1])>=0},ae=z?function(de){return T(de,Y[Q][0])>0}:function(de){return T(de,Y[Q][0])>=0};function ye(de){return!le(de)&&!ae(de)}var me=le,he=new this.Collection(this,function(){return Xi(Y[0][0],Y[Y.length-1][1],!z,!K)});return he._ondirectionchange=function(de){de==="next"?(me=le,re=w):(me=ae,re=T),Y.sort(pe)},he._addAlgorithm(function(de,Ve,Fe){for(var ke=de.key;me(ke);)if(++Q,Q===Y.length)return Ve(Fe),!1;return ye(ke)?!0:(_._cmp(ke,Y[Q][1])===0||_._cmp(ke,Y[Q][0])===0||Ve(function(){re===w?de.continue(Y[Q][0]):de.continue(Y[Q][1])}),!1)}),he},c.prototype.startsWithAnyOf=function(){var l=Le.apply(ve,arguments);return l.every(function(p){return typeof p=="string"})?l.length===0?Jr(this):this.inAnyRange(l.map(function(p){return[p,p+un]})):Hn(this,"startsWithAnyOf() only works with strings")},c})();function Vg(c){return eo(sf.prototype,function(p,_,b){if(this.db=c,this._ctx={table:p,index:_===":id"?null:_,or:b},this._cmp=this._ascending=Ft,this._descending=function(w,T){return Ft(T,w)},this._max=function(w,T){return Ft(w,T)>0?w:T},this._min=function(w,T){return Ft(w,T)<0?w:T},this._IDBKeyRange=c._deps.IDBKeyRange,!this._IDBKeyRange)throw new Pe.MissingAPI})}function oi(c){return $(function(l){return to(l),c(l.target.error),!1})}function to(c){c.stopPropagation&&c.stopPropagation(),c.preventDefault&&c.preventDefault()}var Zo="storagemutated",nl="x-storagemutated-1",qi=Qs(null,Zo),Gg=(function(){function c(){}return c.prototype._lock=function(){return P(!He.global),++this._reculock,this._reculock===1&&!He.global&&(He.lockOwnerFor=this),this},c.prototype._unlock=function(){if(P(!He.global),--this._reculock===0)for(He.global||(He.lockOwnerFor=null);this._blockedFuncs.length>0&&!this._locked();){var l=this._blockedFuncs.shift();try{qn(l[1],l[0])}catch{}}return this},c.prototype._locked=function(){return this._reculock&&He.lockOwnerFor!==this},c.prototype.create=function(l){var p=this;if(!this.mode)return this;var _=this.db.idbdb,b=this.db._state.dbOpenError;if(P(!this.idbtrans),!l&&!_)switch(b&&b.name){case"DatabaseClosedError":throw new Pe.DatabaseClosed(b);case"MissingAPIError":throw new Pe.MissingAPI(b.message,b);default:throw new Pe.OpenFailed(b)}if(!this.active)throw new Pe.TransactionInactive;return P(this._completion._state===null),l=this.idbtrans=l||(this.db.core?this.db.core.transaction(this.storeNames,this.mode,{durability:this.chromeTransactionDurability}):_.transaction(this.storeNames,this.mode,{durability:this.chromeTransactionDurability})),l.onerror=$(function(w){to(w),p._reject(l.error)}),l.onabort=$(function(w){to(w),p.active&&p._reject(new Pe.Abort(l.error)),p.active=!1,p.on("abort").fire(w)}),l.oncomplete=$(function(){p.active=!1,p._resolve(),"mutatedParts"in l&&qi.storagemutated.fire(l.mutatedParts)}),this},c.prototype._promise=function(l,p,_){var b=this;if(l==="readwrite"&&this.mode!=="readwrite")return Rt(new Pe.ReadOnly("Transaction is readonly"));if(!this.active)return Rt(new Pe.TransactionInactive);if(this._locked())return new Ne(function(T,U){b._blockedFuncs.push([function(){b._promise(l,p,_).then(T,U)},He])});if(_)return Bt(function(){var T=new Ne(function(U,F){b._lock();var z=p(U,F,b);z&&z.then&&z.then(U,F)});return T.finally(function(){return b._unlock()}),T._lib=!0,T});var w=new Ne(function(T,U){var F=p(T,U,b);F&&F.then&&F.then(T,U)});return w._lib=!0,w},c.prototype._root=function(){return this.parent?this.parent._root():this},c.prototype.waitFor=function(l){var p=this._root(),_=Ne.resolve(l);if(p._waitingFor)p._waitingFor=p._waitingFor.then(function(){return _});else{p._waitingFor=_,p._waitingQueue=[];var b=p.idbtrans.objectStore(p.storeNames[0]);(function T(){for(++p._spinCount;p._waitingQueue.length;)p._waitingQueue.shift()();p._waitingFor&&(b.get(-1/0).onsuccess=T)})()}var w=p._waitingFor;return new Ne(function(T,U){_.then(function(F){return p._waitingQueue.push($(T.bind(null,F)))},function(F){return p._waitingQueue.push($(U.bind(null,F)))}).finally(function(){p._waitingFor===w&&(p._waitingFor=null)})})},c.prototype.abort=function(){this.active&&(this.active=!1,this.idbtrans&&this.idbtrans.abort(),this._reject(new Pe.Abort))},c.prototype.table=function(l){var p=this._memoizedTables||(this._memoizedTables={});if(f(p,l))return p[l];var _=this.schema[l];if(!_)throw new Pe.NotFound("Table "+l+" not part of transaction");var b=new this.db.Table(l,_,this);return b.core=this.db.core.table(l),p[l]=b,b},c})();function Wg(c){return eo(Gg.prototype,function(p,_,b,w,T){var U=this;p!=="readonly"&&_.forEach(function(F){var z,K=(z=b[F])===null||z===void 0?void 0:z.yProps;K&&(_=_.concat(K.map(function(ee){return ee.updatesTable})))}),this.db=c,this.mode=p,this.storeNames=_,this.schema=b,this.chromeTransactionDurability=w,this.idbtrans=null,this.on=Qs(this,"complete","error","abort"),this.parent=T||null,this.active=!0,this._reculock=0,this._blockedFuncs=[],this._resolve=null,this._reject=null,this._waitingFor=null,this._waitingQueue=null,this._spinCount=0,this._completion=new Ne(function(F,z){U._resolve=F,U._reject=z}),this._completion.then(function(){U.active=!1,U.on.complete.fire()},function(F){var z=U.active;return U.active=!1,U.on.error.fire(F),U.parent?U.parent._reject(F):z&&U.idbtrans&&U.idbtrans.abort(),Rt(F)})})}function il(c,l,p,_,b,w,T,U){return{name:c,keyPath:l,unique:p,multi:_,auto:b,compound:w,src:(p&&!T?"&":"")+(_?"*":"")+(b?"++":"")+of(l),type:U}}function of(c){return typeof c=="string"?c:c?"["+[].join.call(c,"+")+"]":""}function rl(c,l,p){return{name:c,primKey:l,indexes:p,mappedClass:null,idxByName:D(p,function(_){return[_.name,_]})}}function Xg(c){return c.length===1?c[0]:c}var no=function(c){try{return c.only([[]]),no=function(){return[[]]},[[]]}catch{return no=function(){return un},un}};function sl(c){return c==null?function(){}:typeof c=="string"?qg(c):function(l){return A(l,c)}}function qg(c){var l=c.split(".");return l.length===1?function(p){return p[c]}:function(p){return A(p,c)}}function af(c){return[].slice.call(c)}var Kg=0;function io(c){return c==null?":id":typeof c=="string"?c:"[".concat(c.join("+"),"]")}function Yg(c,l,p){function _(re,pe){var Y=af(re.objectStoreNames),Q=Y.length>0?pe.objectStore(Y[0]):{};return{schema:{name:re.name,tables:Y.map(function(le){return pe.objectStore(le)}).map(function(le){var ae=le.keyPath,ye=le.autoIncrement,me=o(ae),he=ae==null,de={},Ve={name:le.name,primaryKey:{name:null,isPrimaryKey:!0,outbound:he,compound:me,keyPath:ae,autoIncrement:ye,unique:!0,extractKey:sl(ae)},indexes:af(le.indexNames).map(function(Fe){return le.index(Fe)}).map(function(Fe){var ke=Fe.name,tt=Fe.unique,Nt=Fe.multiEntry,at=Fe.keyPath,nt=o(at),vt={name:ke,compound:nt,keyPath:at,unique:tt,multiEntry:Nt,extractKey:sl(at)};return de[io(at)]=vt,vt}),getIndexByKeyPath:function(Fe){return de[io(Fe)]}};return de[":id"]=Ve.primaryKey,ae!=null&&(de[io(ae)]=Ve.primaryKey),Ve})},hasGetAll:Y.length>0&&"getAll"in Q&&!(typeof navigator<"u"&&/Safari/.test(navigator.userAgent)&&!/(Chrome\/|Edge\/)/.test(navigator.userAgent)&&[].concat(navigator.userAgent.match(/Safari\/(\d*)/))[1]<604),hasIdb3Features:"getAllRecords"in Q}}function b(re){if(re.type===3)return null;if(re.type===4)throw new Error("Cannot convert never type to IDBKeyRange");var pe=re.lower,Y=re.upper,Q=re.lowerOpen,le=re.upperOpen,ae=pe===void 0?Y===void 0?null:l.upperBound(Y,!!le):Y===void 0?l.lowerBound(pe,!!Q):l.bound(pe,Y,!!Q,!!le);return ae}function w(re){var pe=re.name;function Y(ae){var ye=ae.trans,me=ae.type,he=ae.keys,de=ae.values,Ve=ae.range;return new Promise(function(Fe,ke){Fe=$(Fe);var tt=ye.objectStore(pe),Nt=tt.keyPath==null,at=me==="put"||me==="add";if(!at&&me!=="delete"&&me!=="deleteRange")throw new Error("Invalid operation type: "+me);var nt=(he||de||{length:1}).length;if(he&&de&&he.length!==de.length)throw new Error("Given keys array must have same length as given values array.");if(nt===0)return Fe({numFailures:0,failures:{},results:[],lastResult:void 0});var vt,bt=[],Yt=[],ct=0,fn=function(bn){++ct,to(bn)};if(me==="deleteRange"){if(Ve.type===4)return Fe({numFailures:ct,failures:Yt,results:[],lastResult:void 0});Ve.type===3?bt.push(vt=tt.clear()):bt.push(vt=tt.delete(b(Ve)))}else{var Kn=at?Nt?[de,he]:[de,null]:[he,null],Cn=Kn[0],Er=Kn[1];if(at)for(var En=0;En<nt;++En)bt.push(vt=Er&&Er[En]!==void 0?tt[me](Cn[En],Er[En]):tt[me](Cn[En])),vt.onerror=fn;else for(var En=0;En<nt;++En)bt.push(vt=tt[me](Cn[En])),vt.onerror=fn}var Yn=function(bn){var Ar=bn.target.result;bt.forEach(function(ai,ca){return ai.error!=null&&(Yt[ca]=ai.error)}),Fe({numFailures:ct,failures:Yt,results:me==="delete"?he:bt.map(function(ai){return ai.result}),lastResult:Ar})};vt.onerror=function(bn){fn(bn),Yn(bn)},vt.onsuccess=Yn})}function Q(ae){var ye=ae.trans,me=ae.values,he=ae.query,de=ae.reverse,Ve=ae.unique;return new Promise(function(Fe,ke){Fe=$(Fe);var tt=he.index,Nt=he.range,at=ye.objectStore(pe),nt=tt.isPrimaryKey?at:at.index(tt.name),vt=de?Ve?"prevunique":"prev":Ve?"nextunique":"next",bt=me||!("openKeyCursor"in nt)?nt.openCursor(b(Nt),vt):nt.openKeyCursor(b(Nt),vt);bt.onerror=oi(ke),bt.onsuccess=$(function(Yt){var ct=bt.result;if(!ct){Fe(null);return}ct.___id=++Kg,ct.done=!1;var fn=ct.continue.bind(ct),Kn=ct.continuePrimaryKey;Kn&&(Kn=Kn.bind(ct));var Cn=ct.advance.bind(ct),Er=function(){throw new Error("Cursor not started")},En=function(){throw new Error("Cursor not stopped")};ct.trans=ye,ct.stop=ct.continue=ct.continuePrimaryKey=ct.advance=Er,ct.fail=$(ke),ct.next=function(){var Yn=this,bn=1;return this.start(function(){return bn--?Yn.continue():Yn.stop()}).then(function(){return Yn})},ct.start=function(Yn){var bn=new Promise(function(ai,ca){ai=$(ai),bt.onerror=oi(ca),ct.fail=ca,ct.stop=function(U0){ct.stop=ct.continue=ct.continuePrimaryKey=ct.advance=En,ai(U0)}}),Ar=function(){if(bt.result)try{Yn()}catch(ai){ct.fail(ai)}else ct.done=!0,ct.start=function(){throw new Error("Cursor behind last entry")},ct.stop()};return bt.onsuccess=$(function(ai){bt.onsuccess=Ar,Ar()}),ct.continue=fn,ct.continuePrimaryKey=Kn,ct.advance=Cn,Ar(),bn},Fe(ct)},ke)})}function le(ae,ye){return function(me){return new Promise(function(he,de){var Ve;he=$(he);var Fe=me.trans,ke=me.values,tt=me.limit,Nt=me.query,at=(Ve=me.direction)!==null&&Ve!==void 0?Ve:"next",nt=tt===1/0?void 0:tt,vt=Nt.index,bt=Nt.range,Yt=Fe.objectStore(pe),ct=vt.isPrimaryKey?Yt:Yt.index(vt.name),fn=b(bt);if(tt===0)return he({result:[]});if(ye){var Kn={query:fn,count:nt,direction:at},Cn=ke?ct.getAll(Kn):ct.getAllKeys(Kn);Cn.onsuccess=function(bn){return he({result:bn.target.result})},Cn.onerror=oi(de)}else if(ae&&at==="next"){var Cn=ke?ct.getAll(fn,nt):ct.getAllKeys(fn,nt);Cn.onsuccess=function(Ar){return he({result:Ar.target.result})},Cn.onerror=oi(de)}else{var Er=0,En=ke||!("openKeyCursor"in ct)?ct.openCursor(fn,at):ct.openKeyCursor(fn,at),Yn=[];En.onsuccess=function(){var bn=En.result;if(!bn)return he({result:Yn});if(Yn.push(ke?bn.value:bn.primaryKey),++Er===tt)return he({result:Yn});bn.continue()},En.onerror=oi(de)}})}}return{name:pe,schema:re,mutate:Y,getMany:function(ae){var ye=ae.trans,me=ae.keys;return new Promise(function(he,de){he=$(he);for(var Ve=ye.objectStore(pe),Fe=me.length,ke=new Array(Fe),tt=0,Nt=0,at,nt=function(ct){var fn=ct.target;(ke[fn._pos]=fn.result)!=null,++Nt===tt&&he(ke)},vt=oi(de),bt=0;bt<Fe;++bt){var Yt=me[bt];Yt!=null&&(at=Ve.get(me[bt]),at._pos=bt,at.onsuccess=nt,at.onerror=vt,++tt)}tt===0&&he(ke)})},get:function(ae){var ye=ae.trans,me=ae.key;return new Promise(function(he,de){he=$(he);var Ve=ye.objectStore(pe),Fe=Ve.get(me);Fe.onsuccess=function(ke){return he(ke.target.result)},Fe.onerror=oi(de)})},query:le(F,z),openCursor:Q,count:function(ae){var ye=ae.query,me=ae.trans,he=ye.index,de=ye.range;return new Promise(function(Ve,Fe){var ke=me.objectStore(pe),tt=he.isPrimaryKey?ke:ke.index(he.name),Nt=b(de),at=Nt?tt.count(Nt):tt.count();at.onsuccess=$(function(nt){return Ve(nt.target.result)}),at.onerror=oi(Fe)})}}}var T=_(c,p),U=T.schema,F=T.hasGetAll,z=T.hasIdb3Features,K=U.tables.map(function(re){return w(re)}),ee={};return K.forEach(function(re){return ee[re.name]=re}),{stack:"dbcore",transaction:c.transaction.bind(c),table:function(re){var pe=ee[re];if(!pe)throw new Error("Table '".concat(re,"' not found"));return ee[re]},MIN_KEY:-1/0,MAX_KEY:no(l),schema:U}}function jg(c,l){return l.reduce(function(p,_){var b=_.create;return t(t({},p),b(p))},c)}function Zg(c,l,p,_){var b=p.IDBKeyRange;p.indexedDB;var w=jg(Yg(l,b,_),c.dbcore);return{dbcore:w}}function Jo(c,l){var p=l.db,_=Zg(c._middlewares,p,c._deps,l);c.core=_.dbcore,c.tables.forEach(function(b){var w=b.name;c.core.schema.tables.some(function(T){return T.name===w})&&(b.core=c.core.table(w),c[w]instanceof c.Table&&(c[w].core=b.core))})}function $o(c,l,p,_){p.forEach(function(b){var w=_[b];l.forEach(function(T){var U=y(T,b);(!U||"value"in U&&U.value===void 0)&&(T===c.Transaction.prototype||T instanceof c.Transaction?v(T,b,{get:function(){return this.table(b)},set:function(F){m(this,b,{value:F,writable:!0,configurable:!0,enumerable:!0})}}):T[b]=new c.Table(b,w))})})}function ol(c,l){l.forEach(function(p){for(var _ in p)p[_]instanceof c.Table&&delete p[_]})}function Jg(c,l){return c._cfg.version-l._cfg.version}function $g(c,l,p,_){var b=c._dbSchema;p.objectStoreNames.contains("$meta")&&!b.$meta&&(b.$meta=rl("$meta",lf("")[0],[]),c._storeNames.push("$meta"));var w=c._createTransaction("readwrite",c._storeNames,b);w.create(p),w._completion.catch(_);var T=w._reject.bind(w),U=He.transless||He;Bt(function(){if(He.trans=w,He.transless=U,l===0)s(b).forEach(function(F){cl(p,F,b[F].primKey,b[F].indexes)}),Jo(c,p),Ne.follow(function(){return c.on.populate.fire(w)}).catch(T);else return Jo(c,p),e0(c,w,l).then(function(F){return t0(c,F,w,p)}).catch(T)})}function Qg(c,l){cf(c._dbSchema,l),l.db.version%10===0&&!l.objectStoreNames.contains("$meta")&&l.db.createObjectStore("$meta").add(Math.ceil(l.db.version/10-1),"version");var p=ea(c,c.idbdb,l);ta(c,c._dbSchema,l);for(var _=al(p,c._dbSchema),b=function(z){if(z.change.length||z.recreate)return console.warn("Unable to patch indexes of table ".concat(z.name," because it has changes on the type of index or primary key.")),{value:void 0};var K=l.objectStore(z.name);z.add.forEach(function(ee){_e&&console.debug("Dexie upgrade patch: Creating missing index ".concat(z.name,".").concat(ee.src)),Qo(K,ee)})},w=0,T=_.change;w<T.length;w++){var U=T[w],F=b(U);if(typeof F=="object")return F.value}}function e0(c,l,p){return l.storeNames.includes("$meta")?l.table("$meta").get("version").then(function(_){return _??p}):Ne.resolve(p)}function t0(c,l,p,_){var b=[],w=c._versions,T=c._dbSchema=ea(c,c.idbdb,_),U=w.filter(function(z){return z._cfg.version>=l});if(U.length===0)return Ne.resolve();U.forEach(function(z){b.push(function(){var K=T,ee=z._cfg.dbschema;ta(c,K,_),ta(c,ee,_),T=c._dbSchema=ee;var re=al(K,ee);re.add.forEach(function(ye){cl(_,ye[0],ye[1].primKey,ye[1].indexes)}),re.change.forEach(function(ye){if(ye.recreate)throw new Pe.Upgrade("Not yet support for changing primary key");var me=_.objectStore(ye.name);ye.add.forEach(function(he){return Qo(me,he)}),ye.change.forEach(function(he){me.deleteIndex(he.name),Qo(me,he)}),ye.del.forEach(function(he){return me.deleteIndex(he)})});var pe=z._cfg.contentUpgrade;if(pe&&z._cfg.version>l){Jo(c,_),p._memoizedTables={};var Y=L(ee);re.del.forEach(function(ye){Y[ye]=K[ye]}),ol(c,[c.Transaction.prototype]),$o(c,[c.Transaction.prototype],s(Y),Y),p.schema=Y;var Q=Je(pe);Q&&Ht();var le,ae=Ne.follow(function(){if(le=pe(p),le&&Q){var ye=en.bind(null,null);le.then(ye,ye)}});return le&&typeof le.then=="function"?Ne.resolve(le):ae.then(function(){return le})}}),b.push(function(K){var ee=z._cfg.dbschema;n0(ee,K),ol(c,[c.Transaction.prototype]),$o(c,[c.Transaction.prototype],c._storeNames,c._dbSchema),p.schema=c._dbSchema}),b.push(function(K){c.idbdb.objectStoreNames.contains("$meta")&&(Math.ceil(c.idbdb.version/10)===z._cfg.version?(c.idbdb.deleteObjectStore("$meta"),delete c._dbSchema.$meta,c._storeNames=c._storeNames.filter(function(ee){return ee!=="$meta"})):K.objectStore("$meta").put(z._cfg.version,"version"))})});function F(){return b.length?Ne.resolve(b.shift()(p.idbtrans)).then(F):Ne.resolve()}return F().then(function(){cf(T,_)})}function al(c,l){var p={del:[],add:[],change:[]},_;for(_ in c)l[_]||p.del.push(_);for(_ in l){var b=c[_],w=l[_];if(!b)p.add.push([_,w]);else{var T={name:_,def:w,recreate:!1,del:[],add:[],change:[]};if(""+(b.primKey.keyPath||"")!=""+(w.primKey.keyPath||"")||b.primKey.auto!==w.primKey.auto)T.recreate=!0,p.change.push(T);else{var U=b.idxByName,F=w.idxByName,z=void 0;for(z in U)F[z]||T.del.push(z);for(z in F){var K=U[z],ee=F[z];K?K.src!==ee.src&&T.change.push(ee):T.add.push(ee)}(T.del.length>0||T.add.length>0||T.change.length>0)&&p.change.push(T)}}}return p}function cl(c,l,p,_){var b=c.db.createObjectStore(l,p.keyPath?{keyPath:p.keyPath,autoIncrement:p.auto}:{autoIncrement:p.auto});return _.forEach(function(w){return Qo(b,w)}),b}function cf(c,l){s(c).forEach(function(p){l.db.objectStoreNames.contains(p)||(_e&&console.debug("Dexie: Creating missing table",p),cl(l,p,c[p].primKey,c[p].indexes))})}function n0(c,l){[].slice.call(l.db.objectStoreNames).forEach(function(p){return c[p]==null&&l.db.deleteObjectStore(p)})}function Qo(c,l){c.createIndex(l.name,l.keyPath,{unique:l.unique,multiEntry:l.multi})}function ea(c,l,p){var _={},b=E(l.objectStoreNames,0);return b.forEach(function(w){for(var T=p.objectStore(w),U=T.keyPath,F=il(of(U),U||"",!0,!1,!!T.autoIncrement,U&&typeof U!="string",!0),z=[],K=0;K<T.indexNames.length;++K){var ee=T.index(T.indexNames[K]);U=ee.keyPath;var re=il(ee.name,U,!!ee.unique,!!ee.multiEntry,!1,U&&typeof U!="string",!1);z.push(re)}_[w]=rl(w,F,z)}),_}function i0(c,l,p){c.verno=l.version/10;var _=c._dbSchema=ea(c,l,p);c._storeNames=E(l.objectStoreNames,0),$o(c,[c._allTables],s(_),_)}function r0(c,l){var p=ea(c,c.idbdb,l),_=al(p,c._dbSchema);return!(_.add.length||_.change.some(function(b){return b.add.length||b.change.length}))}function ta(c,l,p){for(var _=p.db.objectStoreNames,b=0;b<_.length;++b){var w=_[b],T=p.objectStore(w);c._hasGetAll="getAll"in T;for(var U=0;U<T.indexNames.length;++U){var F=T.indexNames[U],z=T.index(F).keyPath,K=typeof z=="string"?z:"["+E(z).join("+")+"]";if(l[w]){var ee=l[w].idxByName[K];ee&&(ee.name=F,delete l[w].idxByName[K],l[w].idxByName[F]=ee)}}}typeof navigator<"u"&&/Safari/.test(navigator.userAgent)&&!/(Chrome\/|Edge\/)/.test(navigator.userAgent)&&r.WorkerGlobalScope&&r instanceof r.WorkerGlobalScope&&[].concat(navigator.userAgent.match(/Safari\/(\d*)/))[1]<604&&(c._hasGetAll=!1)}function lf(c){return c.split(",").map(function(l,p){var _,b=l.split(":"),w=(_=b[1])===null||_===void 0?void 0:_.trim();l=b[0].trim();var T=l.replace(/([&*]|\+\+)/g,""),U=/^\[/.test(T)?T.match(/^\[(.*)\]$/)[1].split("+"):T;return il(T,U||null,/\&/.test(l),/\*/.test(l),/\+\+/.test(l),o(U),p===0,w)})}var s0=(function(){function c(){}return c.prototype._createTableSchema=function(l,p,_){return rl(l,p,_)},c.prototype._parseIndexSyntax=function(l){return lf(l)},c.prototype._parseStoresSpec=function(l,p){var _=this;s(l).forEach(function(b){if(l[b]!==null){var w=_._parseIndexSyntax(l[b]),T=w.shift();if(!T)throw new Pe.Schema("Invalid schema for table "+b+": "+l[b]);if(T.unique=!0,T.multi)throw new Pe.Schema("Primary key cannot be multiEntry*");w.forEach(function(F){if(F.auto)throw new Pe.Schema("Only primary key can be marked as autoIncrement (++)");if(!F.keyPath)throw new Pe.Schema("Index must have a name and cannot be an empty string")});var U=_._createTableSchema(b,T,w);p[b]=U}})},c.prototype.stores=function(l){var p=this.db;this._cfg.storesSource=this._cfg.storesSource?a(this._cfg.storesSource,l):l;var _=p._versions,b={},w={};return _.forEach(function(T){a(b,T._cfg.storesSource),w=T._cfg.dbschema={},T._parseStoresSpec(b,w)}),p._dbSchema=w,ol(p,[p._allTables,p,p.Transaction.prototype]),$o(p,[p._allTables,p,p.Transaction.prototype,this._cfg.tables],s(w),w),p._storeNames=s(w),this},c.prototype.upgrade=function(l){return this._cfg.contentUpgrade=mt(this._cfg.contentUpgrade||j,l),this},c})();function o0(c){return eo(s0.prototype,function(p){this.db=c,this._cfg={version:p,storesSource:null,dbschema:{},tables:{},contentUpgrade:null}})}var ro=a0();function a0(){if(typeof FinalizationRegistry<"u"&&typeof WeakRef<"u"){var c=new Set,l=new FinalizationRegistry(function(T){c.delete(T)}),p=function(){return Array.from(c).map(function(T){return T.deref()}).filter(function(T){return T!==void 0})},_=function(T){var U=new WeakRef(T._novip);if(c.add(U),l.register(T._novip,U,U),c.size>T._options.maxConnections){var F=c.values().next().value;c.delete(F),l.unregister(F)}},b=function(T){if(T)for(var U=c.values(),F=U.next();!F.done;){var z=F.value;if(z.deref()===T._novip){c.delete(z),l.unregister(z);return}F=U.next()}};return{toArray:p,add:_,remove:b}}else{var w=[],p=function(){return w},_=function(z){w.push(z._novip)},b=function(z){if(z){var K=w.indexOf(z._novip);K!==-1&&w.splice(K,1)}};return{toArray:p,add:_,remove:b}}}function ll(c,l){var p=c._dbNamesDB;return p||(p=c._dbNamesDB=new Ei(Wo,{addons:[],indexedDB:c,IDBKeyRange:l}),p.version(1).stores({dbnames:"name"})),p.table("dbnames")}function ul(c){return c&&typeof c.databases=="function"}function c0(c){var l=c.indexedDB,p=c.IDBKeyRange;return ul(l)?Promise.resolve(l.databases()).then(function(_){return _.map(function(b){return b.name}).filter(function(b){return b!==Wo})}):ll(l,p).toCollection().primaryKeys()}function l0(c,l){var p=c.indexedDB,_=c.IDBKeyRange;!ul(p)&&l!==Wo&&ll(p,_).put({name:l}).catch(j)}function u0(c,l){var p=c.indexedDB,_=c.IDBKeyRange;!ul(p)&&l!==Wo&&ll(p,_).delete(l).catch(j)}function hl(c){return Bt(function(){return He.letThrough=!0,c()})}function h0(){var c=!navigator.userAgentData&&/Safari\//.test(navigator.userAgent)&&!/Chrom(e|ium)\//.test(navigator.userAgent);if(!c||!indexedDB.databases)return Promise.resolve();var l;return new Promise(function(p){var _=function(){return indexedDB.databases().finally(p)};l=setInterval(_,100),_()}).finally(function(){return clearInterval(l)})}var fl;function dl(c){return!("from"in c)}var wn=function(c,l){if(this)a(this,arguments.length?{d:1,from:c,to:arguments.length>1?l:c}:{d:0});else{var p=new wn;return c&&"d"in c&&a(p,c),p}};d(wn.prototype,(fl={add:function(c){return oo(this,c),this},addKey:function(c){return so(this,c,c),this},addKeys:function(c){var l=this;return c.forEach(function(p){return so(l,p,p)}),this},hasKey:function(c){var l=na(this).next(c).value;return l&&Ft(l.from,c)<=0&&Ft(l.to,c)>=0}},fl[Te]=function(){return na(this)},fl));function so(c,l,p){var _=Ft(l,p);if(!isNaN(_)){if(_>0)throw RangeError();if(dl(c))return a(c,{from:l,to:p,d:1});var b=c.l,w=c.r;if(Ft(p,c.from)<0)return b?so(b,l,p):c.l={from:l,to:p,d:1,l:null,r:null},hf(c);if(Ft(l,c.to)>0)return w?so(w,l,p):c.r={from:l,to:p,d:1,l:null,r:null},hf(c);Ft(l,c.from)<0&&(c.from=l,c.l=null,c.d=w?w.d+1:1),Ft(p,c.to)>0&&(c.to=p,c.r=null,c.d=c.l?c.l.d+1:1);var T=!c.r;b&&!c.l&&oo(c,b),w&&T&&oo(c,w)}}function oo(c,l){function p(_,b){var w=b.from,T=b.to,U=b.l,F=b.r;so(_,w,T),U&&p(_,U),F&&p(_,F)}dl(l)||p(c,l)}function uf(c,l){var p=na(l),_=p.next();if(_.done)return!1;for(var b=_.value,w=na(c),T=w.next(b.from),U=T.value;!_.done&&!T.done;){if(Ft(U.from,b.to)<=0&&Ft(U.to,b.from)>=0)return!0;Ft(b.from,U.from)<0?b=(_=p.next(U.from)).value:U=(T=w.next(b.from)).value}return!1}function na(c){var l=dl(c)?null:{s:0,n:c};return{next:function(p){for(var _=arguments.length>0;l;)switch(l.s){case 0:if(l.s=1,_)for(;l.n.l&&Ft(p,l.n.from)<0;)l={up:l,n:l.n.l,s:1};else for(;l.n.l;)l={up:l,n:l.n.l,s:1};case 1:if(l.s=2,!_||Ft(p,l.n.to)<=0)return{value:l.n,done:!1};case 2:if(l.n.r){l.s=3,l={up:l,n:l.n.r,s:0};continue}case 3:l=l.up}return{done:!0}}}}function hf(c){var l,p,_=(((l=c.r)===null||l===void 0?void 0:l.d)||0)-(((p=c.l)===null||p===void 0?void 0:p.d)||0),b=_>1?"r":_<-1?"l":"";if(b){var w=b==="r"?"l":"r",T=t({},c),U=c[b];c.from=U.from,c.to=U.to,c[b]=U[b],T[b]=U[w],c[w]=T,T.d=ff(T)}c.d=ff(c)}function ff(c){var l=c.r,p=c.l;return(l?p?Math.max(l.d,p.d):l.d:p?p.d:0)+1}function ia(c,l){return s(l).forEach(function(p){c[p]?oo(c[p],l[p]):c[p]=X(l[p])}),c}function pl(c,l){return c.all||l.all||Object.keys(c).some(function(p){return l[p]&&uf(l[p],c[p])})}var Sr={},ml={},gl=!1;function ra(c,l){ia(ml,c),gl||(gl=!0,setTimeout(function(){gl=!1;var p=ml;ml={},vl(p,!1)},0))}function vl(c,l){l===void 0&&(l=!1);var p=new Set;if(c.all)for(var _=0,b=Object.values(Sr);_<b.length;_++){var w=b[_];df(w,c,p,l)}else for(var T in c){var U=/^idb\:\/\/(.*)\/(.*)\//.exec(T);if(U){var F=U[1],z=U[2],w=Sr["idb://".concat(F,"/").concat(z)];w&&df(w,c,p,l)}}p.forEach(function(K){return K()})}function df(c,l,p,_){for(var b=[],w=0,T=Object.entries(c.queries.query);w<T.length;w++){for(var U=T[w],F=U[0],z=U[1],K=[],ee=0,re=z;ee<re.length;ee++){var pe=re[ee];pl(l,pe.obsSet)?pe.subscribers.forEach(function(ae){return p.add(ae)}):_&&K.push(pe)}_&&b.push([F,K])}if(_)for(var Y=0,Q=b;Y<Q.length;Y++){var le=Q[Y],F=le[0],K=le[1];c.queries.query[F]=K}}function f0(c){var l=c._state,p=c._deps.indexedDB;if(l.isBeingOpened||c.idbdb)return l.dbReadyPromise.then(function(){return l.dbOpenError?Rt(l.dbOpenError):c});l.isBeingOpened=!0,l.dbOpenError=null,l.openComplete=!1;var _=l.openCanceller,b=Math.round(c.verno*10),w=!1;function T(){if(l.openCanceller!==_)throw new Pe.DatabaseClosed("db.open() was cancelled")}var U=l.dbReadyResolve,F=null,z=!1,K=function(){return new Ne(function(re,pe){if(T(),!p)throw new Pe.MissingAPI;var Y=c.name,Q=l.autoSchema||!b?p.open(Y):p.open(Y,b);if(!Q)throw new Pe.MissingAPI;Q.onerror=oi(pe),Q.onblocked=$(c._fireOnBlocked),Q.onupgradeneeded=$(function(le){if(F=Q.transaction,l.autoSchema&&!c._options.allowEmptyDB){Q.onerror=to,F.abort(),Q.result.close();var ae=p.deleteDatabase(Y);ae.onsuccess=ae.onerror=$(function(){pe(new Pe.NoSuchDatabase("Database ".concat(Y," doesnt exist")))})}else{F.onerror=oi(pe);var ye=le.oldVersion>Math.pow(2,62)?0:le.oldVersion;z=ye<1,c.idbdb=Q.result,w&&Qg(c,F),$g(c,ye/10,F,pe)}},pe),Q.onsuccess=$(function(){F=null;var le=c.idbdb=Q.result,ae=E(le.objectStoreNames);if(ae.length>0)try{var ye=le.transaction(Xg(ae),"readonly");if(l.autoSchema)i0(c,le,ye);else if(ta(c,c._dbSchema,ye),!r0(c,ye)&&!w)return console.warn("Dexie SchemaDiff: Schema was extended without increasing the number passed to db.version(). Dexie will add missing parts and increment native version number to workaround this."),le.close(),b=le.version+1,w=!0,re(K());Jo(c,ye)}catch{}ro.add(c),le.onversionchange=$(function(me){l.vcFired=!0,c.on("versionchange").fire(me)}),le.onclose=$(function(){c.close({disableAutoOpen:!1})}),z&&l0(c._deps,Y),re()},pe)}).catch(function(re){switch(re?.name){case"UnknownError":if(l.PR1398_maxLoop>0)return l.PR1398_maxLoop--,console.warn("Dexie: Workaround for Chrome UnknownError on open()"),K();break;case"VersionError":if(b>0)return b=0,K();break}return Ne.reject(re)})},ee=typeof navigator<"u"&&!!p&&p===r.indexedDB;return Ne.race([_,(ee?h0():Ne.resolve()).then(K)]).then(function(){return T(),l.onReadyBeingFired=[],Ne.resolve(hl(function(){return c.on.ready.fire(c.vip)})).then(function re(){if(l.onReadyBeingFired.length>0){var pe=l.onReadyBeingFired.reduce(mt,j);return l.onReadyBeingFired=[],Ne.resolve(hl(function(){return pe(c.vip)})).then(re)}})}).finally(function(){l.openCanceller===_&&(l.onReadyBeingFired=null,l.isBeingOpened=!1)}).catch(function(re){l.dbOpenError=re;try{F&&F.abort()}catch{}return _===l.openCanceller&&c._close(),Rt(re)}).finally(function(){l.openComplete=!0,U()}).then(function(){if(z){var re={};c.tables.forEach(function(pe){pe.schema.indexes.forEach(function(Y){Y.name&&(re["idb://".concat(c.name,"/").concat(pe.name,"/").concat(Y.name)]=new wn(-1/0,[[[]]]))}),re["idb://".concat(c.name,"/").concat(pe.name,"/")]=re["idb://".concat(c.name,"/").concat(pe.name,"/:dels")]=new wn(-1/0,[[[]]])}),qi(Zo).fire(re),vl(re,!0)}return c})}function yl(c){var l=function(T){return c.next(T)},p=function(T){return c.throw(T)},_=w(l),b=w(p);function w(T){return function(U){var F=T(U),z=F.value;return F.done?z:!z||typeof z.then!="function"?o(z)?Promise.all(z).then(_,b):_(z):z.then(_,b)}}return w(l)()}function d0(c,l,p){var _=arguments.length;if(_<2)throw new Pe.InvalidArgument("Too few arguments");for(var b=new Array(_-1);--_;)b[_-1]=arguments[_];p=b.pop();var w=ce(b);return[c,w,p]}function pf(c,l,p,_,b){return Ne.resolve().then(function(){var w=He.transless||He,T=c._createTransaction(l,p,c._dbSchema,_);T.explicit=!0;var U={trans:T,transless:w};if(_)T.idbtrans=_.idbtrans;else try{T.create(),T.idbtrans._explicit=!0,c._state.PR1398_maxLoop=3}catch(ee){return ee.name===ft.InvalidState&&c.isOpen()&&--c._state.PR1398_maxLoop>0?(console.warn("Dexie: Need to reopen db"),c.close({disableAutoOpen:!1}),c.open().then(function(){return pf(c,l,p,null,b)})):Rt(ee)}var F=Je(b);F&&Ht();var z,K=Ne.follow(function(){if(z=b.call(T,T),z)if(F){var ee=en.bind(null,null);z.then(ee,ee)}else typeof z.next=="function"&&typeof z.throw=="function"&&(z=yl(z))},U);return(z&&typeof z.then=="function"?Ne.resolve(z).then(function(ee){return T.active?ee:Rt(new Pe.PrematureCommit("Transaction committed too early. See http://bit.ly/2kdckMn"))}):K.then(function(){return z})).then(function(ee){return _&&T._resolve(),T._completion.then(function(){return ee})}).catch(function(ee){return T._reject(ee),Rt(ee)})})}function sa(c,l,p){for(var _=o(c)?c.slice():[c],b=0;b<p;++b)_.push(l);return _}function p0(c){return t(t({},c),{table:function(l){var p=c.table(l),_=p.schema,b=Object.create(null),w=[];function T(Q,le,ae){var ye=io(Q),me=b[ye]=b[ye]||[],he=Q==null?0:typeof Q=="string"?1:Q.length,de=le>0,Ve=t(t({},ae),{name:de?"".concat(ye,"(virtual-from:").concat(ae.name,")"):ae.name,lowLevelIndex:ae,isVirtual:de,keyTail:le,keyLength:he,extractKey:sl(Q),unique:!de&&ae.unique});if(me.push(Ve),Ve.isPrimaryKey||w.push(Ve),he>1){var Fe=he===2?Q[0]:Q.slice(0,he-1);T(Fe,le+1,ae)}return me.sort(function(ke,tt){return ke.keyTail-tt.keyTail}),Ve}var U=T(_.primaryKey.keyPath,0,_.primaryKey);b[":id"]=[U];for(var F=0,z=_.indexes;F<z.length;F++){var K=z[F];T(K.keyPath,0,K)}function ee(Q){var le=b[io(Q)];return le&&le[0]}function re(Q,le){return{type:Q.type===1?2:Q.type,lower:sa(Q.lower,Q.lowerOpen?c.MAX_KEY:c.MIN_KEY,le),lowerOpen:!0,upper:sa(Q.upper,Q.upperOpen?c.MIN_KEY:c.MAX_KEY,le),upperOpen:!0}}function pe(Q){var le=Q.query.index;return le.isVirtual?t(t({},Q),{query:{index:le.lowLevelIndex,range:re(Q.query.range,le.keyTail)}}):Q}var Y=t(t({},p),{schema:t(t({},_),{primaryKey:U,indexes:w,getIndexByKeyPath:ee}),count:function(Q){return p.count(pe(Q))},query:function(Q){return p.query(pe(Q))},openCursor:function(Q){var le=Q.query.index,ae=le.keyTail,ye=le.isVirtual,me=le.keyLength;if(!ye)return p.openCursor(Q);function he(de){function Ve(ke){ke!=null?de.continue(sa(ke,Q.reverse?c.MAX_KEY:c.MIN_KEY,ae)):Q.unique?de.continue(de.key.slice(0,me).concat(Q.reverse?c.MIN_KEY:c.MAX_KEY,ae)):de.continue()}var Fe=Object.create(de,{continue:{value:Ve},continuePrimaryKey:{value:function(ke,tt){de.continuePrimaryKey(sa(ke,c.MAX_KEY,ae),tt)}},primaryKey:{get:function(){return de.primaryKey}},key:{get:function(){var ke=de.key;return me===1?ke[0]:ke.slice(0,me)}},value:{get:function(){return de.value}}});return Fe}return p.openCursor(pe(Q)).then(function(de){return de&&he(de)})}});return Y}})}var m0={stack:"dbcore",name:"VirtualIndexMiddleware",level:1,create:p0};function _l(c,l,p,_){return p=p||{},_=_||"",s(c).forEach(function(b){if(!f(l,b))p[_+b]=void 0;else{var w=c[b],T=l[b];if(typeof w=="object"&&typeof T=="object"&&w&&T){var U=xe(w),F=xe(T);U!==F?p[_+b]=l[b]:U==="Object"?_l(w,T,p,_+b+"."):w!==T&&(p[_+b]=l[b])}else w!==T&&(p[_+b]=l[b])}}),s(l).forEach(function(b){f(c,b)||(p[_+b]=l[b])}),p}function xl(c,l){return l.type==="delete"?l.keys:l.keys||l.values.map(c.extractKey)}var g0={stack:"dbcore",name:"HooksMiddleware",level:2,create:function(c){return t(t({},c),{table:function(l){var p=c.table(l),_=p.schema.primaryKey,b=t(t({},p),{mutate:function(w){var T=He.trans,U=T.table(l).hook,F=U.deleting,z=U.creating,K=U.updating;switch(w.type){case"add":if(z.fire===j)break;return T._promise("readwrite",function(){return ee(w)},!0);case"put":if(z.fire===j&&K.fire===j)break;return T._promise("readwrite",function(){return ee(w)},!0);case"delete":if(F.fire===j)break;return T._promise("readwrite",function(){return ee(w)},!0);case"deleteRange":if(F.fire===j)break;return T._promise("readwrite",function(){return re(w)},!0)}return p.mutate(w);function ee(Y){var Q=He.trans,le=Y.keys||xl(_,Y);if(!le)throw new Error("Keys missing");return Y=Y.type==="add"||Y.type==="put"?t(t({},Y),{keys:le}):t({},Y),Y.type!=="delete"&&(Y.values=n([],Y.values,!0)),Y.keys&&(Y.keys=n([],Y.keys,!0)),v0(p,Y,le).then(function(ae){var ye=le.map(function(me,he){var de=ae[he],Ve={onerror:null,onsuccess:null};if(Y.type==="delete")F.fire.call(Ve,me,de,Q);else if(Y.type==="add"||de===void 0){var Fe=z.fire.call(Ve,me,Y.values[he],Q);me==null&&Fe!=null&&(me=Fe,Y.keys[he]=me,_.outbound||G(Y.values[he],_.keyPath,me))}else{var ke=_l(de,Y.values[he]),tt=K.fire.call(Ve,ke,me,de,Q);if(tt){var Nt=Y.values[he];Object.keys(tt).forEach(function(at){f(Nt,at)?Nt[at]=tt[at]:G(Nt,at,tt[at])})}}return Ve});return p.mutate(Y).then(function(me){for(var he=me.failures,de=me.results,Ve=me.numFailures,Fe=me.lastResult,ke=0;ke<le.length;++ke){var tt=de?de[ke]:le[ke],Nt=ye[ke];tt==null?Nt.onerror&&Nt.onerror(he[ke]):Nt.onsuccess&&Nt.onsuccess(Y.type==="put"&&ae[ke]?Y.values[ke]:tt)}return{failures:he,results:de,numFailures:Ve,lastResult:Fe}}).catch(function(me){return ye.forEach(function(he){return he.onerror&&he.onerror(me)}),Promise.reject(me)})})}function re(Y){return pe(Y.trans,Y.range,1e4)}function pe(Y,Q,le){return p.query({trans:Y,values:!1,query:{index:_,range:Q},limit:le}).then(function(ae){var ye=ae.result;return ee({type:"delete",keys:ye,trans:Y}).then(function(me){return me.numFailures>0?Promise.reject(me.failures[0]):ye.length<le?{failures:[],numFailures:0,lastResult:void 0}:pe(Y,t(t({},Q),{lower:ye[ye.length-1],lowerOpen:!0}),le)})})}}});return b}})}};function v0(c,l,p){return l.type==="add"?Promise.resolve([]):c.getMany({trans:l.trans,keys:p,cache:"immutable"})}function mf(c,l,p){try{if(!l||l.keys.length<c.length)return null;for(var _=[],b=0,w=0;b<l.keys.length&&w<c.length;++b)Ft(l.keys[b],c[w])===0&&(_.push(p?oe(l.values[b]):l.values[b]),++w);return _.length===c.length?_:null}catch{return null}}var y0={stack:"dbcore",level:-1,create:function(c){return{table:function(l){var p=c.table(l);return t(t({},p),{getMany:function(_){if(!_.cache)return p.getMany(_);var b=mf(_.keys,_.trans._cache,_.cache==="clone");return b?Ne.resolve(b):p.getMany(_).then(function(w){return _.trans._cache={keys:_.keys,values:_.cache==="clone"?oe(w):w},w})},mutate:function(_){return _.type!=="add"&&(_.trans._cache=null),p.mutate(_)}})}}}};function gf(c,l){return c.trans.mode==="readonly"&&!!c.subscr&&!c.trans.explicit&&c.trans.db._options.cache!=="disabled"&&!l.schema.primaryKey.outbound}function vf(c,l){switch(c){case"query":return l.values&&!l.unique;case"get":return!1;case"getMany":return!1;case"count":return!1;case"openCursor":return!1}}var _0={stack:"dbcore",level:0,name:"Observability",create:function(c){var l=c.schema.name,p=new wn(c.MIN_KEY,c.MAX_KEY);return t(t({},c),{transaction:function(_,b,w){if(He.subscr&&b!=="readonly")throw new Pe.ReadOnly("Readwrite transaction in liveQuery context. Querier source: ".concat(He.querier));return c.transaction(_,b,w)},table:function(_){var b=c.table(_),w=b.schema,T=w.primaryKey,U=w.indexes,F=T.extractKey,z=T.outbound,K=T.autoIncrement&&U.filter(function(Y){return Y.compound&&Y.keyPath.includes(T.keyPath)}),ee=t(t({},b),{mutate:function(Y){var Q,le,ae=Y.trans,ye=Y.mutatedParts||(Y.mutatedParts={}),me=function(vt){var bt="idb://".concat(l,"/").concat(_,"/").concat(vt);return ye[bt]||(ye[bt]=new wn)},he=me(""),de=me(":dels"),Ve=Y.type,Fe=Y.type==="deleteRange"?[Y.range]:Y.type==="delete"?[Y.keys]:Y.values.length<50?[xl(T,Y).filter(function(vt){return vt!=null}),Y.values]:[],ke=Fe[0],tt=Fe[1],Nt=Y.trans._cache;if(o(ke)){he.addKeys(ke);var at=Ve==="delete"||ke.length===tt.length?mf(ke,Nt):null;at||de.addKeys(ke),(at||tt)&&x0(me,w,at,tt)}else if(ke){var nt={from:(Q=ke.lower)!==null&&Q!==void 0?Q:c.MIN_KEY,to:(le=ke.upper)!==null&&le!==void 0?le:c.MAX_KEY};de.add(nt),he.add(nt)}else he.add(p),de.add(p),w.indexes.forEach(function(vt){return me(vt.name).add(p)});return b.mutate(Y).then(function(vt){return ke&&(Y.type==="add"||Y.type==="put")&&(he.addKeys(vt.results),K&&K.forEach(function(bt){for(var Yt=Y.values.map(function(Cn){return bt.extractKey(Cn)}),ct=bt.keyPath.findIndex(function(Cn){return Cn===T.keyPath}),fn=0,Kn=vt.results.length;fn<Kn;++fn)Yt[fn][ct]=vt.results[fn];me(bt.name).addKeys(Yt)})),ae.mutatedParts=ia(ae.mutatedParts||{},ye),vt})}}),re=function(Y){var Q,le,ae=Y.query,ye=ae.index,me=ae.range;return[ye,new wn((Q=me.lower)!==null&&Q!==void 0?Q:c.MIN_KEY,(le=me.upper)!==null&&le!==void 0?le:c.MAX_KEY)]},pe={get:function(Y){return[T,new wn(Y.key)]},getMany:function(Y){return[T,new wn().addKeys(Y.keys)]},count:re,query:re,openCursor:re};return s(pe).forEach(function(Y){ee[Y]=function(Q){var le=He.subscr,ae=!!le,ye=gf(He,b)&&vf(Y,Q),me=ye?Q.obsSet={}:le;if(ae){var he=function(at){var nt="idb://".concat(l,"/").concat(_,"/").concat(at);return me[nt]||(me[nt]=new wn)},de=he(""),Ve=he(":dels"),Fe=pe[Y](Q),ke=Fe[0],tt=Fe[1];if(Y==="query"&&ke.isPrimaryKey&&!Q.values?Ve.add(tt):he(ke.name||"").add(tt),!ke.isPrimaryKey)if(Y==="count")Ve.add(p);else{var Nt=Y==="query"&&z&&Q.values&&b.query(t(t({},Q),{values:!1}));return b[Y].apply(this,arguments).then(function(at){if(Y==="query"){if(z&&Q.values)return Nt.then(function(Yt){var ct=Yt.result;return de.addKeys(ct),at});var nt=Q.values?at.result.map(F):at.result;Q.values?de.addKeys(nt):Ve.addKeys(nt)}else if(Y==="openCursor"){var vt=at,bt=Q.values;return vt&&Object.create(vt,{key:{get:function(){return Ve.addKey(vt.primaryKey),vt.key}},primaryKey:{get:function(){var Yt=vt.primaryKey;return Ve.addKey(Yt),Yt}},value:{get:function(){return bt&&de.addKey(vt.primaryKey),vt.value}}})}return at})}}return b[Y].apply(this,arguments)}}),ee}})}};function x0(c,l,p,_){function b(w){var T=c(w.name||"");function U(z){return z!=null?w.extractKey(z):null}var F=function(z){return w.multiEntry&&o(z)?z.forEach(function(K){return T.addKey(K)}):T.addKey(z)};(p||_).forEach(function(z,K){var ee=p&&U(p[K]),re=_&&U(_[K]);Ft(ee,re)!==0&&(ee!=null&&F(ee),re!=null&&F(re))})}l.indexes.forEach(b)}function yf(c,l,p){if(p.numFailures===0)return l;if(l.type==="deleteRange")return null;var _=l.keys?l.keys.length:"values"in l&&l.values?l.values.length:1;if(p.numFailures===_)return null;var b=t({},l);return o(b.keys)&&(b.keys=b.keys.filter(function(w,T){return!(T in p.failures)})),"values"in b&&o(b.values)&&(b.values=b.values.filter(function(w,T){return!(T in p.failures)})),b}function b0(c,l){return l.lower===void 0?!0:l.lowerOpen?Ft(c,l.lower)>0:Ft(c,l.lower)>=0}function M0(c,l){return l.upper===void 0?!0:l.upperOpen?Ft(c,l.upper)<0:Ft(c,l.upper)<=0}function bl(c,l){return b0(c,l)&&M0(c,l)}function _f(c,l,p,_,b,w){if(!p||p.length===0)return c;var T=l.query.index,U=T.multiEntry,F=l.query.range,z=_.schema.primaryKey,K=z.extractKey,ee=T.extractKey,re=(T.lowLevelIndex||T).extractKey,pe=p.reduce(function(Q,le){var ae=Q,ye=[];if(le.type==="add"||le.type==="put")for(var me=new wn,he=le.values.length-1;he>=0;--he){var de=le.values[he],Ve=K(de);if(!me.hasKey(Ve)){var Fe=ee(de);(U&&o(Fe)?Fe.some(function(nt){return bl(nt,F)}):bl(Fe,F))&&(me.addKey(Ve),ye.push(de))}}switch(le.type){case"add":{var ke=new wn().addKeys(l.values?Q.map(function(nt){return K(nt)}):Q);ae=Q.concat(l.values?ye.filter(function(nt){var vt=K(nt);return ke.hasKey(vt)?!1:(ke.addKey(vt),!0)}):ye.map(function(nt){return K(nt)}).filter(function(nt){return ke.hasKey(nt)?!1:(ke.addKey(nt),!0)}));break}case"put":{var tt=new wn().addKeys(le.values.map(function(nt){return K(nt)}));ae=Q.filter(function(nt){return!tt.hasKey(l.values?K(nt):nt)}).concat(l.values?ye:ye.map(function(nt){return K(nt)}));break}case"delete":var Nt=new wn().addKeys(le.keys);ae=Q.filter(function(nt){return!Nt.hasKey(l.values?K(nt):nt)});break;case"deleteRange":var at=le.range;ae=Q.filter(function(nt){return!bl(K(nt),at)});break}return ae},c);if(pe===c)return c;var Y=function(Q,le){return Ft(re(Q),re(le))||Ft(K(Q),K(le))};return pe.sort(l.direction==="prev"||l.direction==="prevunique"?function(Q,le){return Y(le,Q)}:Y),l.limit&&l.limit<1/0&&(pe.length>l.limit?pe.length=l.limit:c.length===l.limit&&pe.length<l.limit&&(b.dirty=!0)),w?Object.freeze(pe):pe}function xf(c,l){return Ft(c.lower,l.lower)===0&&Ft(c.upper,l.upper)===0&&!!c.lowerOpen==!!l.lowerOpen&&!!c.upperOpen==!!l.upperOpen}function S0(c,l,p,_){if(c===void 0)return l!==void 0?-1:0;if(l===void 0)return 1;var b=Ft(c,l);if(b===0){if(p&&_)return 0;if(p)return 1;if(_)return-1}return b}function w0(c,l,p,_){if(c===void 0)return l!==void 0?1:0;if(l===void 0)return-1;var b=Ft(c,l);if(b===0){if(p&&_)return 0;if(p)return-1;if(_)return 1}return b}function E0(c,l){return S0(c.lower,l.lower,c.lowerOpen,l.lowerOpen)<=0&&w0(c.upper,l.upper,c.upperOpen,l.upperOpen)>=0}function A0(c,l,p,_){var b,w=Sr["idb://".concat(c,"/").concat(l)];if(!w)return[];var T=w.queries[p];if(!T)return[null,!1,w,null];var U=_.query?_.query.index.name:null,F=T[U||""];if(!F)return[null,!1,w,null];switch(p){case"query":var z=(b=_.direction)!==null&&b!==void 0?b:"next",K=F.find(function(pe){var Y;return pe.req.limit===_.limit&&pe.req.values===_.values&&((Y=pe.req.direction)!==null&&Y!==void 0?Y:"next")===z&&xf(pe.req.query.range,_.query.range)});if(K)return[K,!0,w,F];var ee=F.find(function(pe){var Y,Q="limit"in pe.req?pe.req.limit:1/0;return Q>=_.limit&&((Y=pe.req.direction)!==null&&Y!==void 0?Y:"next")===z&&(_.values?pe.req.values:!0)&&E0(pe.req.query.range,_.query.range)});return[ee,!1,w,F];case"count":var re=F.find(function(pe){return xf(pe.req.query.range,_.query.range)});return[re,!!re,w,F]}}function T0(c,l,p,_){c.subscribers.add(p),_.addEventListener("abort",function(){c.subscribers.delete(p),c.subscribers.size===0&&R0(c,l)})}function R0(c,l){setTimeout(function(){c.subscribers.size===0&&se(l,c)},3e3)}var C0={stack:"dbcore",level:0,name:"Cache",create:function(c){var l=c.schema.name,p=t(t({},c),{transaction:function(_,b,w){var T=c.transaction(_,b,w);if(b==="readwrite"){var U=new AbortController,F=U.signal,z=function(K){return function(){if(U.abort(),b==="readwrite"){for(var ee=new Set,re=0,pe=_;re<pe.length;re++){var Y=pe[re],Q=Sr["idb://".concat(l,"/").concat(Y)];if(Q){var le=c.table(Y),ae=Q.optimisticOps.filter(function(bt){return bt.trans===T});if(T._explicit&&K&&T.mutatedParts)for(var ye=0,me=Object.values(Q.queries.query);ye<me.length;ye++)for(var he=me[ye],de=0,Ve=he.slice();de<Ve.length;de++){var Fe=Ve[de];pl(Fe.obsSet,T.mutatedParts)&&(se(he,Fe),Fe.subscribers.forEach(function(bt){return ee.add(bt)}))}else if(ae.length>0){Q.optimisticOps=Q.optimisticOps.filter(function(bt){return bt.trans!==T});for(var ke=0,tt=Object.values(Q.queries.query);ke<tt.length;ke++)for(var he=tt[ke],Nt=0,at=he.slice();Nt<at.length;Nt++){var Fe=at[Nt];if(Fe.res!=null&&T.mutatedParts)if(K&&!Fe.dirty){var nt=Object.isFrozen(Fe.res),vt=_f(Fe.res,Fe.req,ae,le,Fe,nt);Fe.dirty?(se(he,Fe),Fe.subscribers.forEach(function(ct){return ee.add(ct)})):vt!==Fe.res&&(Fe.res=vt,Fe.promise=Ne.resolve({result:vt}))}else Fe.dirty&&se(he,Fe),Fe.subscribers.forEach(function(ct){return ee.add(ct)})}}}}ee.forEach(function(bt){return bt()})}}};T.addEventListener("abort",z(!1),{signal:F}),T.addEventListener("error",z(!1),{signal:F}),T.addEventListener("complete",z(!0),{signal:F})}return T},table:function(_){var b=c.table(_),w=b.schema.primaryKey,T=t(t({},b),{mutate:function(U){var F=He.trans;if(w.outbound||F.db._options.cache==="disabled"||F.explicit||F.idbtrans.mode!=="readwrite")return b.mutate(U);var z=Sr["idb://".concat(l,"/").concat(_)];if(!z)return b.mutate(U);var K=b.mutate(U);return(U.type==="add"||U.type==="put")&&(U.values.length>=50||xl(w,U).some(function(ee){return ee==null}))?K.then(function(ee){var re=t(t({},U),{values:U.values.map(function(Y,Q){var le;if(ee.failures[Q])return Y;var ae=!((le=w.keyPath)===null||le===void 0)&&le.includes(".")?oe(Y):t({},Y);return G(ae,w.keyPath,ee.results[Q]),ae})}),pe=yf(z,re,ee);z.optimisticOps.push(pe),queueMicrotask(function(){return U.mutatedParts&&ra(U.mutatedParts)})}):(z.optimisticOps.push(U),U.mutatedParts&&ra(U.mutatedParts),K.then(function(ee){if(ee.numFailures>0){se(z.optimisticOps,U);var re=yf(z,U,ee);re&&z.optimisticOps.push(re),U.mutatedParts&&ra(U.mutatedParts)}}),K.catch(function(){se(z.optimisticOps,U),U.mutatedParts&&ra(U.mutatedParts)})),K},query:function(U){var F;if(!gf(He,b)||!vf("query",U))return b.query(U);var z=((F=He.trans)===null||F===void 0?void 0:F.db._options.cache)==="immutable",K=He,ee=K.requery,re=K.signal,pe=A0(l,_,"query",U),Y=pe[0],Q=pe[1],le=pe[2],ae=pe[3];if(Y&&Q)Y.obsSet=U.obsSet;else{var ye=b.query(U).then(function(me){var he=me.result;if(Y&&(Y.res=he),z){for(var de=0,Ve=he.length;de<Ve;++de)Object.freeze(he[de]);Object.freeze(he)}return me}).catch(function(me){return ae&&Y&&se(ae,Y),Promise.reject(me)});Y={obsSet:U.obsSet,promise:ye,subscribers:new Set,type:"query",req:U,dirty:!1},ae?ae.push(Y):(ae=[Y],le||(le=Sr["idb://".concat(l,"/").concat(_)]={queries:{query:{},count:{}},objs:new Map,optimisticOps:[],unsignaledParts:{}}),le.queries.query[U.query.index.name||""]=ae)}return T0(Y,ae,ee,re),Y.promise.then(function(me){var he=_f(me.result,U,le?.optimisticOps,b,Y,z);return{result:z?he:oe(he)}})}});return T}});return p}};function oa(c,l){return new Proxy(c,{get:function(p,_,b){return _==="db"?l:Reflect.get(p,_,b)}})}var Ei=(function(){function c(l,p){var _=this;this._middlewares={},this.verno=0;var b=c.dependencies;this._options=p=t({addons:c.addons,autoOpen:!0,indexedDB:b.indexedDB,IDBKeyRange:b.IDBKeyRange,cache:"cloned",maxConnections:Kh},p),this._deps={indexedDB:p.indexedDB,IDBKeyRange:p.IDBKeyRange};var w=p.addons;this._dbSchema={},this._versions=[],this._storeNames=[],this._allTables={},this.idbdb=null,this._novip=this;var T={dbOpenError:null,isBeingOpened:!1,onReadyBeingFired:null,openComplete:!1,dbReadyResolve:j,dbReadyPromise:null,cancelOpen:j,openCanceller:null,autoSchema:!0,PR1398_maxLoop:3,autoOpen:p.autoOpen};T.dbReadyPromise=new Ne(function(F){T.dbReadyResolve=F}),T.openCanceller=new Ne(function(F,z){T.cancelOpen=z}),this._state=T,this.name=l,this.on=Qs(this,"populate","blocked","versionchange","close",{ready:[mt,j]}),this.once=function(F,z){var K=function(){for(var ee=[],re=0;re<arguments.length;re++)ee[re]=arguments[re];_.on(F).unsubscribe(K),z.apply(_,ee)};return _.on(F,K)},this.on.ready.subscribe=S(this.on.ready.subscribe,function(F){return function(z,K){c.vip(function(){var ee=_._state;if(ee.openComplete)ee.dbOpenError||Ne.resolve().then(z),K&&F(z);else if(ee.onReadyBeingFired)ee.onReadyBeingFired.push(z),K&&F(z);else{F(z);var re=_;K||F(function pe(){re.on.ready.unsubscribe(z),re.on.ready.unsubscribe(pe)})}})}}),this.Collection=Ug(this),this.Table=Dg(this),this.Transaction=Wg(this),this.Version=o0(this),this.WhereClause=Vg(this),this.on("versionchange",function(F){F.newVersion>0?console.warn("Another connection wants to upgrade database '".concat(_.name,"'. Closing db now to resume the upgrade.")):console.warn("Another connection wants to delete database '".concat(_.name,"'. Closing db now to resume the delete request.")),_.close({disableAutoOpen:!1})}),this.on("blocked",function(F){!F.newVersion||F.newVersion<F.oldVersion?console.warn("Dexie.delete('".concat(_.name,"') was blocked")):console.warn("Upgrade '".concat(_.name,"' blocked by other connection holding version ").concat(F.oldVersion/10))}),this._maxKey=no(p.IDBKeyRange),this._createTransaction=function(F,z,K,ee){return new _.Transaction(F,z,K,_._options.chromeTransactionDurability,ee)},this._fireOnBlocked=function(F){_.on("blocked").fire(F),ro.toArray().filter(function(z){return z.name===_.name&&z!==_&&!z._state.vcFired}).map(function(z){return z.on("versionchange").fire(F)})},this.use(y0),this.use(C0),this.use(_0),this.use(m0),this.use(g0);var U=new Proxy(this,{get:function(F,z,K){if(z==="_vip")return!0;if(z==="table")return function(re){return oa(_.table(re),U)};var ee=Reflect.get(F,z,K);return ee instanceof Qh?oa(ee,U):z==="tables"?ee.map(function(re){return oa(re,U)}):z==="_createTransaction"?function(){var re=ee.apply(this,arguments);return oa(re,U)}:ee}});this.vip=U,w.forEach(function(F){return F(_)})}return c.prototype.version=function(l){if(isNaN(l)||l<.1)throw new Pe.Type("Given version is not a positive number");if(l=Math.round(l*10)/10,this.idbdb||this._state.isBeingOpened)throw new Pe.Schema("Cannot add version when database is open");this.verno=Math.max(this.verno,l);var p=this._versions,_=p.filter(function(b){return b._cfg.version===l})[0];return _||(_=new this.Version(l),p.push(_),p.sort(Jg),_.stores({}),this._state.autoSchema=!1,_)},c.prototype._whenReady=function(l){var p=this;return this.idbdb&&(this._state.openComplete||He.letThrough||this._vip)?l():new Ne(function(_,b){if(p._state.openComplete)return b(new Pe.DatabaseClosed(p._state.dbOpenError));if(!p._state.isBeingOpened){if(!p._state.autoOpen){b(new Pe.DatabaseClosed);return}p.open().catch(j)}p._state.dbReadyPromise.then(_,b)}).then(l)},c.prototype.use=function(l){var p=l.stack,_=l.create,b=l.level,w=l.name;w&&this.unuse({stack:p,name:w});var T=this._middlewares[p]||(this._middlewares[p]=[]);return T.push({stack:p,create:_,level:b??10,name:w}),T.sort(function(U,F){return U.level-F.level}),this},c.prototype.unuse=function(l){var p=l.stack,_=l.name,b=l.create;return p&&this._middlewares[p]&&(this._middlewares[p]=this._middlewares[p].filter(function(w){return b?w.create!==b:_?w.name!==_:!1})),this},c.prototype.open=function(){var l=this;return qn(Wt,function(){return f0(l)})},c.prototype._close=function(){this.on.close.fire(new CustomEvent("close"));var l=this._state;if(ro.remove(this),this.idbdb){try{this.idbdb.close()}catch{}this.idbdb=null}l.isBeingOpened||(l.dbReadyPromise=new Ne(function(p){l.dbReadyResolve=p}),l.openCanceller=new Ne(function(p,_){l.cancelOpen=_}))},c.prototype.close=function(l){var p=l===void 0?{disableAutoOpen:!0}:l,_=p.disableAutoOpen,b=this._state;_?(b.isBeingOpened&&b.cancelOpen(new Pe.DatabaseClosed),this._close(),b.autoOpen=!1,b.dbOpenError=new Pe.DatabaseClosed):(this._close(),b.autoOpen=this._options.autoOpen||b.isBeingOpened,b.openComplete=!1,b.dbOpenError=null)},c.prototype.delete=function(l){var p=this;l===void 0&&(l={disableAutoOpen:!0});var _=arguments.length>0&&typeof arguments[0]!="object",b=this._state;return new Ne(function(w,T){var U=function(){p.close(l);var F=p._deps.indexedDB.deleteDatabase(p.name);F.onsuccess=$(function(){u0(p._deps,p.name),w()}),F.onerror=oi(T),F.onblocked=p._fireOnBlocked};if(_)throw new Pe.InvalidArgument("Invalid closeOptions argument to db.delete()");b.isBeingOpened?b.dbReadyPromise.then(U):U()})},c.prototype.backendDB=function(){return this.idbdb},c.prototype.isOpen=function(){return this.idbdb!==null},c.prototype.hasBeenClosed=function(){var l=this._state.dbOpenError;return l&&l.name==="DatabaseClosedError"},c.prototype.hasFailed=function(){return this._state.dbOpenError!==null},c.prototype.dynamicallyOpened=function(){return this._state.autoSchema},Object.defineProperty(c.prototype,"tables",{get:function(){var l=this;return s(this._allTables).map(function(p){return l._allTables[p]})},enumerable:!1,configurable:!0}),c.prototype.transaction=function(){var l=d0.apply(this,arguments);return this._transaction.apply(this,l)},c.prototype._transaction=function(l,p,_){var b=this,w=He.trans;(!w||w.db!==this||l.indexOf("!")!==-1)&&(w=null);var T=l.indexOf("?")!==-1;l=l.replace("!","").replace("?","");var U,F;try{if(F=p.map(function(K){var ee=K instanceof b.Table?K.name:K;if(typeof ee!="string")throw new TypeError("Invalid table argument to Dexie.transaction(). Only Table or String are allowed");return ee}),l=="r"||l===$c)U=$c;else if(l=="rw"||l==Qc)U=Qc;else throw new Pe.InvalidArgument("Invalid transaction mode: "+l);if(w){if(w.mode===$c&&U===Qc)if(T)w=null;else throw new Pe.SubTransaction("Cannot enter a sub-transaction with READWRITE mode when parent transaction is READONLY");w&&F.forEach(function(K){if(w&&w.storeNames.indexOf(K)===-1)if(T)w=null;else throw new Pe.SubTransaction("Table "+K+" not included in parent transaction.")}),T&&w&&!w.active&&(w=null)}}catch(K){return w?w._promise(null,function(ee,re){re(K)}):Rt(K)}var z=pf.bind(null,this,U,F,w,_);return w?w._promise(U,z,"lock"):He.trans?qn(He.transless,function(){return b._whenReady(z)}):this._whenReady(z)},c.prototype.table=function(l){if(!f(this._allTables,l))throw new Pe.InvalidTable("Table ".concat(l," does not exist"));return this._allTables[l]},c})(),P0=typeof Symbol<"u"&&"observable"in Symbol?Symbol.observable:"@@observable",I0=(function(){function c(l){this._subscribe=l}return c.prototype.subscribe=function(l,p,_){return this._subscribe(!l||typeof l=="function"?{next:l,error:p,complete:_}:l)},c.prototype[P0]=function(){return this},c})(),aa;try{aa={indexedDB:r.indexedDB||r.mozIndexedDB||r.webkitIndexedDB||r.msIndexedDB,IDBKeyRange:r.IDBKeyRange||r.webkitIDBKeyRange}}catch{aa={indexedDB:null,IDBKeyRange:null}}function bf(c){var l=!1,p,_=new I0(function(b){var w=Je(c);function T(ae){var ye=ii();try{w&&Ht();var me=Bt(c,ae);return w&&(me=me.finally(en)),me}finally{ye&&N()}}var U=!1,F,z={},K={},ee={get closed(){return U},unsubscribe:function(){U||(U=!0,F&&F.abort(),re&&qi.storagemutated.unsubscribe(Q))}};b.start&&b.start(ee);var re=!1,pe=function(){return xr(le)};function Y(){return pl(K,z)}var Q=function(ae){ia(z,ae),Y()&&pe()},le=function(){if(!(U||!aa.indexedDB)){z={};var ae={};F&&F.abort(),F=new AbortController;var ye={subscr:ae,signal:F.signal,requery:pe,querier:c,trans:null},me=T(ye);re||(qi.storagemutated.subscribe(Q),re=!0),Promise.resolve(me).then(function(he){l=!0,p=he,!(U||ye.signal.aborted)&&(Y()?pe():(K=ae,Y()?pe():(z={},xr(function(){return!U&&b.next&&b.next(he)}))))},function(he){U||ye.signal.aborted||(l=!1,["DatabaseClosedError","AbortError"].includes(he?.name)||U||xr(function(){U||b.error&&b.error(he)}))})}};return setTimeout(pe,0),ee});return _.hasValue=function(){return l},_.getValue=function(){return p},_}var wr=Ei;d(wr,t(t({},I),{delete:function(c){var l=new wr(c,{addons:[]});return l.delete()},exists:function(c){return new wr(c,{addons:[]}).open().then(function(l){return l.close(),!0}).catch("NoSuchDatabaseError",function(){return!1})},getDatabaseNames:function(c){try{return c0(wr.dependencies).then(c)}catch{return Rt(new Pe.MissingAPI)}},defineClass:function(){function c(l){a(this,l)}return c},ignoreTransaction:function(c){return He.trans?qn(He.transless||Wt,c):c()},vip:hl,async:function(c){return function(){try{var l=yl(c.apply(this,arguments));return!l||typeof l.then!="function"?Ne.resolve(l):l}catch(p){return Rt(p)}}},spawn:function(c,l,p){try{var _=yl(c.apply(p,l||[]));return!_||typeof _.then!="function"?Ne.resolve(_):_}catch(b){return Rt(b)}},currentTransaction:{get:function(){return He.trans||null}},waitFor:function(c,l){var p=Ne.resolve(typeof c=="function"?wr.ignoreTransaction(c):c).timeout(l||6e4);return He.trans?He.trans.waitFor(p):p},Promise:Ne,debug:{get:function(){return _e},set:function(c){Pt(c)}},derive:M,extend:a,props:d,override:S,Events:Qs,on:qi,liveQuery:bf,extendObservabilitySet:ia,getByKeyPath:A,setByKeyPath:G,delByKeyPath:C,shallowClone:L,deepClone:oe,getObjectDiff:_l,cmp:Ft,asap:k,minKey:br,addons:[],connections:{get:ro.toArray},errnames:ft,dependencies:aa,cache:Sr,semVer:jr,version:jr.split(".").map(function(c){return parseInt(c)}).reduce(function(c,l,p){return c+l/Math.pow(10,p*2)})})),wr.maxKey=no(wr.dependencies.IDBKeyRange),typeof dispatchEvent<"u"&&typeof addEventListener<"u"&&(qi(Zo,function(c){if(!Ki){var l;l=new CustomEvent(nl,{detail:c}),Ki=!0,dispatchEvent(l),Ki=!1}}),addEventListener(nl,function(c){var l=c.detail;Ki||Ml(l)}));function Ml(c){var l=Ki;try{Ki=!0,qi.storagemutated.fire(c),vl(c,!0)}finally{Ki=l}}var Ki=!1,Yi,Sl=function(){};typeof BroadcastChannel<"u"&&(Sl=function(){Yi=new BroadcastChannel(nl),Yi.onmessage=function(c){return c.data&&Ml(c.data)}},Sl(),typeof Yi.unref=="function"&&Yi.unref(),qi(Zo,function(c){Ki||Yi.postMessage(c)})),typeof addEventListener<"u"&&(addEventListener("pagehide",function(c){if(!Ei.disableBfCache&&c.persisted){_e&&console.debug("Dexie: handling persisted pagehide"),Yi?.close();for(var l=0,p=ro.toArray();l<p.length;l++){var _=p[l];_.close({disableAutoOpen:!1})}}}),addEventListener("pageshow",function(c){!Ei.disableBfCache&&c.persisted&&(_e&&console.debug("Dexie: handling persisted pageshow"),Sl(),Ml({all:new wn(-1/0,[[]])}))}));function L0(c){return new $s({add:c})}function D0(c){return new $s({remove:c})}function N0(c,l){return new $s({replacePrefix:[c,l]})}Ne.rejectionMapper=B,Pt(_e);var O0=Object.freeze({__proto__:null,DEFAULT_MAX_CONNECTIONS:Kh,Dexie:Ei,Entity:jh,PropModification:$s,RangeSet:wn,add:L0,cmp:Ft,default:Ei,liveQuery:bf,mergeRanges:oo,rangesOverlap:uf,remove:D0,replacePrefix:N0});return t(Ei,O0,{default:Ei}),Ei}))});Me();Se();Me();Se();var Rr={hunger:{label:"Tokluk",initial:64,perMinute:12},energy:{label:"Enerji",initial:82,perMinute:7},hygiene:{label:"Hijyen",initial:72,perMinute:6},fun:{label:"E\u011Flence",initial:55,perMinute:9},social:{label:"Sosyallik",initial:46,perMinute:5},bladder:{label:"Tuvalet",initial:84,perMinute:11}},ao=1440*60,Nn=Object.keys(Rr),co=()=>Object.fromEntries(Nn.map(i=>[i,Rr[i].initial]));function la(i,e){if(!Number.isFinite(e)||e<=0)return;let t=Math.min(e,ao);for(let n of Nn)i[n]*=Math.exp(-Rr[n].perMinute*t/6e3)}function lo(i,e){return i[e]??(e==="fun"?i.happiness:0)??0}function wf(i,e){for(let t of Nn)i[t]=Math.min(100,Math.max(0,i[t]+lo(e,t)))}function Ef(i){let e=Nn.reduce((s,o)=>i[s]<=i[o]?s:o),t=Nn.reduce((s,o)=>s+i[o],0)/Nn.length,n=Math.round(.65*t+.35*i[e]);return{label:i[e]<=10?"\xC7ok k\xF6t\xFC":i[e]<=25||n<40?"Huzursuz":n<55?"\u0130dare eder":n<75?"\u0130yi":"Harika",lowest:e}}Me();Se();function Af(i){let e=document.querySelector("#needs"),t=e.querySelector("summary"),n=e.querySelector("div");e.open=innerHeight>=580;let r=Nn.map(s=>{let o=document.createElement("button");o.type="button",o.innerHTML="<span></span><output></output><i></i>",o.querySelector("span").textContent=Rr[s].label,o.onclick=()=>i(s),n.append(o);let a=o.querySelector("output"),u=o.querySelector("i");return{key:s,button:o,bar:u,output:a}});return s=>{let{label:o,lowest:a}=Ef(s),u="Ruh h\xE2li \xB7 "+o+(s[a]<=25?"  \u2014  "+Rr[a].label+" d\xFC\u015F\xFCk":"");t.textContent!==u&&(t.textContent=u);for(let{key:h,button:f,bar:d,output:m}of r){let v=Math.round(s[h]);m.value!==String(v)&&(m.value=String(v),f.setAttribute("aria-label",Rr[h].label+" "+v+"/100, kar\u015F\u0131la"),d.style.setProperty("--value",v+"%"),d.style.setProperty("--tone",v<=25?"#be4934":v<50?"#d49332":"#348568"))}}}Me();Se();var q0=0,Tf=1,K0=2;var gp=1,Hu=2,Li=3,_i=0,Un=1,On=2;var nr=0,bs=1,Rf=2,Cf=3,Pf=4,Y0=5,Nr=100,j0=101,Z0=102,If=103,Lf=104,J0=200,$0=201,Q0=202,ev=203,su=204,ou=205,tv=206,nv=207,iv=208,rv=209,sv=210,ov=211,av=212,cv=213,lv=214,uv=0,hv=1,fv=2,Ha=3,dv=4,pv=5,mv=6,gv=7,vp=0,vv=1,yv=2,ir=0,_v=1,xv=2,bv=3,Mv=4,Sv=5,wv=6,Df="attached",Ev="detached",yp=300,ws=301,Es=302,au=303,cu=304,xc=306,zr=1e3,Wn=1001,Ao=1002,dn=1003,Va=1004;var bo=1005;var Ln=1006,Vu=1007;var sr=1008;var rr=1009,Av=1010,Tv=1011,Gu=1012,_p=1013,er=1014,Di=1015,To=1016,xp=1017,bp=1018,Fr=1020,Rv=1021,Zn=1023,Cv=1024,Pv=1025,Br=1026,As=1027,Iv=1028,Mp=1029,Lv=1030,Sp=1031,wp=1033,El=33776,Al=33777,Tl=33778,Rl=33779,Nf=35840,Of=35841,Uf=35842,Ff=35843,Ep=36196,Bf=37492,kf=37496,zf=37808,Hf=37809,Vf=37810,Gf=37811,Wf=37812,Xf=37813,qf=37814,Kf=37815,Yf=37816,jf=37817,Zf=37818,Jf=37819,$f=37820,Qf=37821,Cl=36492,ed=36494,td=36495,Dv=36283,nd=36284,id=36285,rd=36286;var Ts=2300,Hr=2301,Pl=2302,sd=2400,od=2401,ad=2402,Nv=2500;var Ap=0,bc=1,Bo=2,Tp=3e3,kr=3001,Ov=3200,Uv=3201,Rp=0,Fv=1,Jn="",rn="srgb",mn="srgb-linear",Wu="display-p3",Mc="display-p3-linear",Ga="linear",nn="srgb",Wa="rec709",Xa="p3";var $r=7680;var cd=519,Bv=512,kv=513,zv=514,Cp=515,Hv=516,Vv=517,Gv=518,Wv=519,lu=35044;var ld="300 es",uu=1035,Ni=2e3,qa=2001,or=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let r=this._listeners[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},An=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ud=1234567,Mo=Math.PI/180,Rs=180/Math.PI;function fi(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(An[i&255]+An[i>>8&255]+An[i>>16&255]+An[i>>24&255]+"-"+An[e&255]+An[e>>8&255]+"-"+An[e>>16&15|64]+An[e>>24&255]+"-"+An[t&63|128]+An[t>>8&255]+"-"+An[t>>16&255]+An[t>>24&255]+An[n&255]+An[n>>8&255]+An[n>>16&255]+An[n>>24&255]).toLowerCase()}function Rn(i,e,t){return Math.max(e,Math.min(t,i))}function Xu(i,e){return(i%e+e)%e}function Xv(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)}function qv(i,e,t){return i!==e?(t-i)/(e-i):0}function So(i,e,t){return(1-t)*i+t*e}function Kv(i,e,t,n){return So(i,e,1-Math.exp(-t*n))}function Yv(i,e=1){return e-Math.abs(Xu(i,e*2)-e)}function jv(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Zv(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Jv(i,e){return i+Math.floor(Math.random()*(e-i+1))}function $v(i,e){return i+Math.random()*(e-i)}function Qv(i){return i*(.5-Math.random())}function ey(i){i!==void 0&&(ud=i);let e=ud+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function ty(i){return i*Mo}function ny(i){return i*Rs}function hu(i){return(i&i-1)===0&&i!==0}function iy(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Ka(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function ry(i,e,t,n,r){let s=Math.cos,o=Math.sin,a=s(t/2),u=o(t/2),h=s((e+n)/2),f=o((e+n)/2),d=s((e-n)/2),m=o((e-n)/2),v=s((n-e)/2),M=o((n-e)/2);switch(r){case"XYX":i.set(a*f,u*d,u*m,a*h);break;case"YZY":i.set(u*m,a*f,u*d,a*h);break;case"ZXZ":i.set(u*d,u*m,a*f,a*h);break;case"XZX":i.set(a*f,u*M,u*v,a*h);break;case"YXY":i.set(u*v,a*f,u*M,a*h);break;case"ZYZ":i.set(u*M,u*v,a*f,a*h);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function yi(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function qt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Sc={DEG2RAD:Mo,RAD2DEG:Rs,generateUUID:fi,clamp:Rn,euclideanModulo:Xu,mapLinear:Xv,inverseLerp:qv,lerp:So,damp:Kv,pingpong:Yv,smoothstep:jv,smootherstep:Zv,randInt:Jv,randFloat:$v,randFloatSpread:Qv,seededRandom:ey,degToRad:ty,radToDeg:ny,isPowerOfTwo:hu,ceilPowerOfTwo:iy,floorPowerOfTwo:Ka,setQuaternionFromProperEuler:ry,normalize:qt,denormalize:yi},yt=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Rn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*r+e.x,this.y=s*r+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ct=class i{constructor(e,t,n,r,s,o,a,u,h){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,u,h)}set(e,t,n,r,s,o,a,u,h){let f=this.elements;return f[0]=e,f[1]=r,f[2]=a,f[3]=t,f[4]=s,f[5]=u,f[6]=n,f[7]=o,f[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[3],u=n[6],h=n[1],f=n[4],d=n[7],m=n[2],v=n[5],M=n[8],x=r[0],y=r[3],g=r[6],E=r[1],S=r[4],P=r[7],k=r[2],D=r[5],A=r[8];return s[0]=o*x+a*E+u*k,s[3]=o*y+a*S+u*D,s[6]=o*g+a*P+u*A,s[1]=h*x+f*E+d*k,s[4]=h*y+f*S+d*D,s[7]=h*g+f*P+d*A,s[2]=m*x+v*E+M*k,s[5]=m*y+v*S+M*D,s[8]=m*g+v*P+M*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],u=e[6],h=e[7],f=e[8];return t*o*f-t*a*h-n*s*f+n*a*u+r*s*h-r*o*u}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],u=e[6],h=e[7],f=e[8],d=f*o-a*h,m=a*u-f*s,v=h*s-o*u,M=t*d+n*m+r*v;if(M===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/M;return e[0]=d*x,e[1]=(r*h-f*n)*x,e[2]=(a*n-r*o)*x,e[3]=m*x,e[4]=(f*t-r*u)*x,e[5]=(r*s-a*t)*x,e[6]=v*x,e[7]=(n*u-h*t)*x,e[8]=(o*t-n*s)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,o,a){let u=Math.cos(s),h=Math.sin(s);return this.set(n*u,n*h,-n*(u*o+h*a)+o+e,-r*h,r*u,-r*(-h*o+u*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Il.makeScale(e,t)),this}rotate(e){return this.premultiply(Il.makeRotation(-e)),this}translate(e,t){return this.premultiply(Il.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Il=new Ct;function Pp(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Ro(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function sy(){let i=Ro("canvas");return i.style.display="block",i}var hd={};function wo(i){i in hd||(hd[i]=!0,console.warn(i))}var fd=new Ct().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),dd=new Ct().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),ua={[mn]:{transfer:Ga,primaries:Wa,toReference:i=>i,fromReference:i=>i},[rn]:{transfer:nn,primaries:Wa,toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[Mc]:{transfer:Ga,primaries:Xa,toReference:i=>i.applyMatrix3(dd),fromReference:i=>i.applyMatrix3(fd)},[Wu]:{transfer:nn,primaries:Xa,toReference:i=>i.convertSRGBToLinear().applyMatrix3(dd),fromReference:i=>i.applyMatrix3(fd).convertLinearToSRGB()}},oy=new Set([mn,Mc]),Gt={enabled:!0,_workingColorSpace:mn,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!oy.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,e,t){if(this.enabled===!1||e===t||!e||!t)return i;let n=ua[e].toReference,r=ua[t].fromReference;return r(n(i))},fromWorkingColorSpace:function(i,e){return this.convert(i,this._workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this._workingColorSpace)},getPrimaries:function(i){return ua[i].primaries},getTransfer:function(i){return i===Jn?Ga:ua[i].transfer}};function Ms(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ll(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Qr,Ya=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Qr===void 0&&(Qr=Ro("canvas")),Qr.width=e.width,Qr.height=e.height;let n=Qr.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Qr}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ro("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Ms(s[o]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ms(t[n]/255)*255):t[n]=Ms(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},ay=0,ja=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ay++}),this.uuid=fi(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Dl(r[o].image)):s.push(Dl(r[o]))}else s=Dl(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function Dl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ya.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var cy=0,Sn=class i extends or{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Wn,r=Wn,s=Ln,o=sr,a=Zn,u=rr,h=i.DEFAULT_ANISOTROPY,f=Jn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:cy++}),this.uuid=fi(),this.name="",this.source=new ja(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=h,this.format=a,this.internalFormat=null,this.type=u,this.offset=new yt(0,0),this.repeat=new yt(1,1),this.center=new yt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ct,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof f=="string"?this.colorSpace=f:(wo("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=f===kr?rn:Jn),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==yp)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case zr:e.x=e.x-Math.floor(e.x);break;case Wn:e.x=e.x<0?0:1;break;case Ao:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case zr:e.y=e.y-Math.floor(e.y);break;case Wn:e.y=e.y<0?0:1;break;case Ao:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return wo("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===rn?kr:Tp}set encoding(e){wo("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===kr?rn:Jn}};Sn.DEFAULT_IMAGE=null;Sn.DEFAULT_MAPPING=yp;Sn.DEFAULT_ANISOTROPY=1;var Kt=class i{constructor(e=0,t=0,n=0,r=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*r+o[15]*s,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,u=e.elements,h=u[0],f=u[4],d=u[8],m=u[1],v=u[5],M=u[9],x=u[2],y=u[6],g=u[10];if(Math.abs(f-m)<.01&&Math.abs(d-x)<.01&&Math.abs(M-y)<.01){if(Math.abs(f+m)<.1&&Math.abs(d+x)<.1&&Math.abs(M+y)<.1&&Math.abs(h+v+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(h+1)/2,P=(v+1)/2,k=(g+1)/2,D=(f+m)/4,A=(d+x)/4,G=(M+y)/4;return S>P&&S>k?S<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(S),r=D/n,s=A/n):P>k?P<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(P),n=D/r,s=G/r):k<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(k),n=A/s,r=G/s),this.set(n,r,s,t),this}let E=Math.sqrt((y-M)*(y-M)+(d-x)*(d-x)+(m-f)*(m-f));return Math.abs(E)<.001&&(E=1),this.x=(y-M)/E,this.y=(d-x)/E,this.z=(m-f)/E,this.w=Math.acos((h+v+g-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},fu=class extends or{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Kt(0,0,e,t),this.scissorTest=!1,this.viewport=new Kt(0,0,e,t);let r={width:e,height:t,depth:1};n.encoding!==void 0&&(wo("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===kr?rn:Jn),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ln,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new Sn(r,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(e,t,n=1){(this.width!==e||this.height!==t||this.depth!==n)&&(this.width=e,this.height=t,this.depth=n,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new ja(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Oi=class extends fu{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Za=class extends Sn{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=dn,this.minFilter=dn,this.wrapR=Wn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var du=class extends Sn{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=dn,this.minFilter=dn,this.wrapR=Wn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var di=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,o,a){let u=n[r+0],h=n[r+1],f=n[r+2],d=n[r+3],m=s[o+0],v=s[o+1],M=s[o+2],x=s[o+3];if(a===0){e[t+0]=u,e[t+1]=h,e[t+2]=f,e[t+3]=d;return}if(a===1){e[t+0]=m,e[t+1]=v,e[t+2]=M,e[t+3]=x;return}if(d!==x||u!==m||h!==v||f!==M){let y=1-a,g=u*m+h*v+f*M+d*x,E=g>=0?1:-1,S=1-g*g;if(S>Number.EPSILON){let k=Math.sqrt(S),D=Math.atan2(k,g*E);y=Math.sin(y*D)/k,a=Math.sin(a*D)/k}let P=a*E;if(u=u*y+m*P,h=h*y+v*P,f=f*y+M*P,d=d*y+x*P,y===1-a){let k=1/Math.sqrt(u*u+h*h+f*f+d*d);u*=k,h*=k,f*=k,d*=k}}e[t]=u,e[t+1]=h,e[t+2]=f,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,r,s,o){let a=n[r],u=n[r+1],h=n[r+2],f=n[r+3],d=s[o],m=s[o+1],v=s[o+2],M=s[o+3];return e[t]=a*M+f*d+u*v-h*m,e[t+1]=u*M+f*m+h*d-a*v,e[t+2]=h*M+f*v+a*m-u*d,e[t+3]=f*M-a*d-u*m-h*v,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,u=Math.sin,h=a(n/2),f=a(r/2),d=a(s/2),m=u(n/2),v=u(r/2),M=u(s/2);switch(o){case"XYZ":this._x=m*f*d+h*v*M,this._y=h*v*d-m*f*M,this._z=h*f*M+m*v*d,this._w=h*f*d-m*v*M;break;case"YXZ":this._x=m*f*d+h*v*M,this._y=h*v*d-m*f*M,this._z=h*f*M-m*v*d,this._w=h*f*d+m*v*M;break;case"ZXY":this._x=m*f*d-h*v*M,this._y=h*v*d+m*f*M,this._z=h*f*M+m*v*d,this._w=h*f*d-m*v*M;break;case"ZYX":this._x=m*f*d-h*v*M,this._y=h*v*d+m*f*M,this._z=h*f*M-m*v*d,this._w=h*f*d+m*v*M;break;case"YZX":this._x=m*f*d+h*v*M,this._y=h*v*d+m*f*M,this._z=h*f*M-m*v*d,this._w=h*f*d-m*v*M;break;case"XZY":this._x=m*f*d-h*v*M,this._y=h*v*d-m*f*M,this._z=h*f*M+m*v*d,this._w=h*f*d+m*v*M;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],o=t[1],a=t[5],u=t[9],h=t[2],f=t[6],d=t[10],m=n+a+d;if(m>0){let v=.5/Math.sqrt(m+1);this._w=.25/v,this._x=(f-u)*v,this._y=(s-h)*v,this._z=(o-r)*v}else if(n>a&&n>d){let v=2*Math.sqrt(1+n-a-d);this._w=(f-u)/v,this._x=.25*v,this._y=(r+o)/v,this._z=(s+h)/v}else if(a>d){let v=2*Math.sqrt(1+a-n-d);this._w=(s-h)/v,this._x=(r+o)/v,this._y=.25*v,this._z=(u+f)/v}else{let v=2*Math.sqrt(1+d-n-a);this._w=(o-r)/v,this._x=(s+h)/v,this._y=(u+f)/v,this._z=.25*v}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Rn(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,o=e._w,a=t._x,u=t._y,h=t._z,f=t._w;return this._x=n*f+o*a+r*h-s*u,this._y=r*f+o*u+s*a-n*h,this._z=s*f+o*h+n*u-r*a,this._w=o*f-n*a-r*u-s*h,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,s=this._z,o=this._w,a=o*e._w+n*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=r,this._z=s,this;let u=1-a*a;if(u<=Number.EPSILON){let v=1-t;return this._w=v*o+t*this._w,this._x=v*n+t*this._x,this._y=v*r+t*this._y,this._z=v*s+t*this._z,this.normalize(),this}let h=Math.sqrt(u),f=Math.atan2(h,a),d=Math.sin((1-t)*f)/h,m=Math.sin(t*f)/h;return this._w=o*d+this._w*m,this._x=n*d+this._x*m,this._y=r*d+this._y*m,this._z=s*d+this._z*m,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=Math.random(),t=Math.sqrt(1-e),n=Math.sqrt(e),r=2*Math.PI*Math.random(),s=2*Math.PI*Math.random();return this.set(t*Math.cos(r),n*Math.sin(s),n*Math.cos(s),t*Math.sin(r))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(pd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(pd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,o=e.y,a=e.z,u=e.w,h=2*(o*r-a*n),f=2*(a*t-s*r),d=2*(s*n-o*t);return this.x=t+u*h+o*d-a*f,this.y=n+u*f+a*h-s*d,this.z=r+u*d+s*f-o*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,o=t.x,a=t.y,u=t.z;return this.x=r*u-s*a,this.y=s*o-n*u,this.z=n*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Nl.copy(this).projectOnVector(e),this.sub(Nl)}reflect(e){return this.sub(Nl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Rn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=(Math.random()-.5)*2,t=Math.random()*Math.PI*2,n=Math.sqrt(1-e**2);return this.x=n*Math.cos(t),this.y=n*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Nl=new V,pd=new di,Fn=class{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ci.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ci.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ci.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,ci):ci.fromBufferAttribute(s,o),ci.applyMatrix4(e.matrixWorld),this.expandByPoint(ci);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ha.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ha.copy(n.boundingBox)),ha.applyMatrix4(e.matrixWorld),this.union(ha)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,ci),ci.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(uo),fa.subVectors(this.max,uo),es.subVectors(e.a,uo),ts.subVectors(e.b,uo),ns.subVectors(e.c,uo),ji.subVectors(ts,es),Zi.subVectors(ns,ts),Cr.subVectors(es,ns);let t=[0,-ji.z,ji.y,0,-Zi.z,Zi.y,0,-Cr.z,Cr.y,ji.z,0,-ji.x,Zi.z,0,-Zi.x,Cr.z,0,-Cr.x,-ji.y,ji.x,0,-Zi.y,Zi.x,0,-Cr.y,Cr.x,0];return!Ol(t,es,ts,ns,fa)||(t=[1,0,0,0,1,0,0,0,1],!Ol(t,es,ts,ns,fa))?!1:(da.crossVectors(ji,Zi),t=[da.x,da.y,da.z],Ol(t,es,ts,ns,fa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ci).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ci).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ai[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ai[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ai[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ai[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ai[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ai[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ai[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ai[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ai),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Ai=[new V,new V,new V,new V,new V,new V,new V,new V],ci=new V,ha=new Fn,es=new V,ts=new V,ns=new V,ji=new V,Zi=new V,Cr=new V,uo=new V,fa=new V,da=new V,Pr=new V;function Ol(i,e,t,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){Pr.fromArray(i,s);let a=r.x*Math.abs(Pr.x)+r.y*Math.abs(Pr.y)+r.z*Math.abs(Pr.z),u=e.dot(Pr),h=t.dot(Pr),f=n.dot(Pr);if(Math.max(-Math.max(u,h,f),Math.min(u,h,f))>a)return!1}return!0}var ly=new Fn,ho=new V,Ul=new V,Xn=class{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):ly.setFromPoints(e).getCenter(n);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ho.subVectors(e,this.center);let t=ho.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(ho,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ul.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ho.copy(e.center).add(Ul)),this.expandByPoint(ho.copy(e.center).sub(Ul))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Ti=new V,Fl=new V,pa=new V,Ji=new V,Bl=new V,ma=new V,kl=new V,Vr=class{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ti)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ti.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ti.copy(this.origin).addScaledVector(this.direction,t),Ti.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Fl.copy(e).add(t).multiplyScalar(.5),pa.copy(t).sub(e).normalize(),Ji.copy(this.origin).sub(Fl);let s=e.distanceTo(t)*.5,o=-this.direction.dot(pa),a=Ji.dot(this.direction),u=-Ji.dot(pa),h=Ji.lengthSq(),f=Math.abs(1-o*o),d,m,v,M;if(f>0)if(d=o*u-a,m=o*a-u,M=s*f,d>=0)if(m>=-M)if(m<=M){let x=1/f;d*=x,m*=x,v=d*(d+o*m+2*a)+m*(o*d+m+2*u)+h}else m=s,d=Math.max(0,-(o*m+a)),v=-d*d+m*(m+2*u)+h;else m=-s,d=Math.max(0,-(o*m+a)),v=-d*d+m*(m+2*u)+h;else m<=-M?(d=Math.max(0,-(-o*s+a)),m=d>0?-s:Math.min(Math.max(-s,-u),s),v=-d*d+m*(m+2*u)+h):m<=M?(d=0,m=Math.min(Math.max(-s,-u),s),v=m*(m+2*u)+h):(d=Math.max(0,-(o*s+a)),m=d>0?s:Math.min(Math.max(-s,-u),s),v=-d*d+m*(m+2*u)+h);else m=o>0?-s:s,d=Math.max(0,-(o*m+a)),v=-d*d+m*(m+2*u)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(Fl).addScaledVector(pa,m),v}intersectSphere(e,t){Ti.subVectors(e.center,this.origin);let n=Ti.dot(this.direction),r=Ti.dot(Ti)-n*n,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=n-o,u=n+o;return u<0?null:a<0?this.at(u,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,o,a,u,h=1/this.direction.x,f=1/this.direction.y,d=1/this.direction.z,m=this.origin;return h>=0?(n=(e.min.x-m.x)*h,r=(e.max.x-m.x)*h):(n=(e.max.x-m.x)*h,r=(e.min.x-m.x)*h),f>=0?(s=(e.min.y-m.y)*f,o=(e.max.y-m.y)*f):(s=(e.max.y-m.y)*f,o=(e.min.y-m.y)*f),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),d>=0?(a=(e.min.z-m.z)*d,u=(e.max.z-m.z)*d):(a=(e.max.z-m.z)*d,u=(e.min.z-m.z)*d),n>u||a>r)||((a>n||n!==n)&&(n=a),(u<r||r!==r)&&(r=u),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Ti)!==null}intersectTriangle(e,t,n,r,s){Bl.subVectors(t,e),ma.subVectors(n,e),kl.crossVectors(Bl,ma);let o=this.direction.dot(kl),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ji.subVectors(this.origin,e);let u=a*this.direction.dot(ma.crossVectors(Ji,ma));if(u<0)return null;let h=a*this.direction.dot(Bl.cross(Ji));if(h<0||u+h>o)return null;let f=-a*Ji.dot(kl);return f<0?null:this.at(f/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Et=class i{constructor(e,t,n,r,s,o,a,u,h,f,d,m,v,M,x,y){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,u,h,f,d,m,v,M,x,y)}set(e,t,n,r,s,o,a,u,h,f,d,m,v,M,x,y){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=s,g[5]=o,g[9]=a,g[13]=u,g[2]=h,g[6]=f,g[10]=d,g[14]=m,g[3]=v,g[7]=M,g[11]=x,g[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/is.setFromMatrixColumn(e,0).length(),s=1/is.setFromMatrixColumn(e,1).length(),o=1/is.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),u=Math.cos(r),h=Math.sin(r),f=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){let m=o*f,v=o*d,M=a*f,x=a*d;t[0]=u*f,t[4]=-u*d,t[8]=h,t[1]=v+M*h,t[5]=m-x*h,t[9]=-a*u,t[2]=x-m*h,t[6]=M+v*h,t[10]=o*u}else if(e.order==="YXZ"){let m=u*f,v=u*d,M=h*f,x=h*d;t[0]=m+x*a,t[4]=M*a-v,t[8]=o*h,t[1]=o*d,t[5]=o*f,t[9]=-a,t[2]=v*a-M,t[6]=x+m*a,t[10]=o*u}else if(e.order==="ZXY"){let m=u*f,v=u*d,M=h*f,x=h*d;t[0]=m-x*a,t[4]=-o*d,t[8]=M+v*a,t[1]=v+M*a,t[5]=o*f,t[9]=x-m*a,t[2]=-o*h,t[6]=a,t[10]=o*u}else if(e.order==="ZYX"){let m=o*f,v=o*d,M=a*f,x=a*d;t[0]=u*f,t[4]=M*h-v,t[8]=m*h+x,t[1]=u*d,t[5]=x*h+m,t[9]=v*h-M,t[2]=-h,t[6]=a*u,t[10]=o*u}else if(e.order==="YZX"){let m=o*u,v=o*h,M=a*u,x=a*h;t[0]=u*f,t[4]=x-m*d,t[8]=M*d+v,t[1]=d,t[5]=o*f,t[9]=-a*f,t[2]=-h*f,t[6]=v*d+M,t[10]=m-x*d}else if(e.order==="XZY"){let m=o*u,v=o*h,M=a*u,x=a*h;t[0]=u*f,t[4]=-d,t[8]=h*f,t[1]=m*d+x,t[5]=o*f,t[9]=v*d-M,t[2]=M*d-v,t[6]=a*f,t[10]=x*d+m}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(uy,e,hy)}lookAt(e,t,n){let r=this.elements;return Vn.subVectors(e,t),Vn.lengthSq()===0&&(Vn.z=1),Vn.normalize(),$i.crossVectors(n,Vn),$i.lengthSq()===0&&(Math.abs(n.z)===1?Vn.x+=1e-4:Vn.z+=1e-4,Vn.normalize(),$i.crossVectors(n,Vn)),$i.normalize(),ga.crossVectors(Vn,$i),r[0]=$i.x,r[4]=ga.x,r[8]=Vn.x,r[1]=$i.y,r[5]=ga.y,r[9]=Vn.y,r[2]=$i.z,r[6]=ga.z,r[10]=Vn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[4],u=n[8],h=n[12],f=n[1],d=n[5],m=n[9],v=n[13],M=n[2],x=n[6],y=n[10],g=n[14],E=n[3],S=n[7],P=n[11],k=n[15],D=r[0],A=r[4],G=r[8],C=r[12],L=r[1],Z=r[5],ce=r[9],Ae=r[13],W=r[2],X=r[6],te=r[10],oe=r[14],ue=r[3],fe=r[7],xe=r[11],Te=r[15];return s[0]=o*D+a*L+u*W+h*ue,s[4]=o*A+a*Z+u*X+h*fe,s[8]=o*G+a*ce+u*te+h*xe,s[12]=o*C+a*Ae+u*oe+h*Te,s[1]=f*D+d*L+m*W+v*ue,s[5]=f*A+d*Z+m*X+v*fe,s[9]=f*G+d*ce+m*te+v*xe,s[13]=f*C+d*Ae+m*oe+v*Te,s[2]=M*D+x*L+y*W+g*ue,s[6]=M*A+x*Z+y*X+g*fe,s[10]=M*G+x*ce+y*te+g*xe,s[14]=M*C+x*Ae+y*oe+g*Te,s[3]=E*D+S*L+P*W+k*ue,s[7]=E*A+S*Z+P*X+k*fe,s[11]=E*G+S*ce+P*te+k*xe,s[15]=E*C+S*Ae+P*oe+k*Te,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],o=e[1],a=e[5],u=e[9],h=e[13],f=e[2],d=e[6],m=e[10],v=e[14],M=e[3],x=e[7],y=e[11],g=e[15];return M*(+s*u*d-r*h*d-s*a*m+n*h*m+r*a*v-n*u*v)+x*(+t*u*v-t*h*m+s*o*m-r*o*v+r*h*f-s*u*f)+y*(+t*h*d-t*a*v-s*o*d+n*o*v+s*a*f-n*h*f)+g*(-r*a*f-t*u*d+t*a*m+r*o*d-n*o*m+n*u*f)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],u=e[6],h=e[7],f=e[8],d=e[9],m=e[10],v=e[11],M=e[12],x=e[13],y=e[14],g=e[15],E=d*y*h-x*m*h+x*u*v-a*y*v-d*u*g+a*m*g,S=M*m*h-f*y*h-M*u*v+o*y*v+f*u*g-o*m*g,P=f*x*h-M*d*h+M*a*v-o*x*v-f*a*g+o*d*g,k=M*d*u-f*x*u-M*a*m+o*x*m+f*a*y-o*d*y,D=t*E+n*S+r*P+s*k;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/D;return e[0]=E*A,e[1]=(x*m*s-d*y*s-x*r*v+n*y*v+d*r*g-n*m*g)*A,e[2]=(a*y*s-x*u*s+x*r*h-n*y*h-a*r*g+n*u*g)*A,e[3]=(d*u*s-a*m*s-d*r*h+n*m*h+a*r*v-n*u*v)*A,e[4]=S*A,e[5]=(f*y*s-M*m*s+M*r*v-t*y*v-f*r*g+t*m*g)*A,e[6]=(M*u*s-o*y*s-M*r*h+t*y*h+o*r*g-t*u*g)*A,e[7]=(o*m*s-f*u*s+f*r*h-t*m*h-o*r*v+t*u*v)*A,e[8]=P*A,e[9]=(M*d*s-f*x*s-M*n*v+t*x*v+f*n*g-t*d*g)*A,e[10]=(o*x*s-M*a*s+M*n*h-t*x*h-o*n*g+t*a*g)*A,e[11]=(f*a*s-o*d*s-f*n*h+t*d*h+o*n*v-t*a*v)*A,e[12]=k*A,e[13]=(f*x*r-M*d*r+M*n*m-t*x*m-f*n*y+t*d*y)*A,e[14]=(M*a*r-o*x*r-M*n*u+t*x*u+o*n*y-t*a*y)*A,e[15]=(o*d*r-f*a*r+f*n*u-t*d*u-o*n*m+t*a*m)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,o=e.x,a=e.y,u=e.z,h=s*o,f=s*a;return this.set(h*o+n,h*a-r*u,h*u+r*a,0,h*a+r*u,f*a+n,f*u-r*o,0,h*u-r*a,f*u+r*o,s*u*u+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,o){return this.set(1,n,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,o=t._y,a=t._z,u=t._w,h=s+s,f=o+o,d=a+a,m=s*h,v=s*f,M=s*d,x=o*f,y=o*d,g=a*d,E=u*h,S=u*f,P=u*d,k=n.x,D=n.y,A=n.z;return r[0]=(1-(x+g))*k,r[1]=(v+P)*k,r[2]=(M-S)*k,r[3]=0,r[4]=(v-P)*D,r[5]=(1-(m+g))*D,r[6]=(y+E)*D,r[7]=0,r[8]=(M+S)*A,r[9]=(y-E)*A,r[10]=(1-(m+x))*A,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,s=is.set(r[0],r[1],r[2]).length(),o=is.set(r[4],r[5],r[6]).length(),a=is.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],li.copy(this);let h=1/s,f=1/o,d=1/a;return li.elements[0]*=h,li.elements[1]*=h,li.elements[2]*=h,li.elements[4]*=f,li.elements[5]*=f,li.elements[6]*=f,li.elements[8]*=d,li.elements[9]*=d,li.elements[10]*=d,t.setFromRotationMatrix(li),n.x=s,n.y=o,n.z=a,this}makePerspective(e,t,n,r,s,o,a=Ni){let u=this.elements,h=2*s/(t-e),f=2*s/(n-r),d=(t+e)/(t-e),m=(n+r)/(n-r),v,M;if(a===Ni)v=-(o+s)/(o-s),M=-2*o*s/(o-s);else if(a===qa)v=-o/(o-s),M=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return u[0]=h,u[4]=0,u[8]=d,u[12]=0,u[1]=0,u[5]=f,u[9]=m,u[13]=0,u[2]=0,u[6]=0,u[10]=v,u[14]=M,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(e,t,n,r,s,o,a=Ni){let u=this.elements,h=1/(t-e),f=1/(n-r),d=1/(o-s),m=(t+e)*h,v=(n+r)*f,M,x;if(a===Ni)M=(o+s)*d,x=-2*d;else if(a===qa)M=s*d,x=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return u[0]=2*h,u[4]=0,u[8]=0,u[12]=-m,u[1]=0,u[5]=2*f,u[9]=0,u[13]=-v,u[2]=0,u[6]=0,u[10]=x,u[14]=-M,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},is=new V,li=new Et,uy=new V(0,0,0),hy=new V(1,1,1),$i=new V,ga=new V,Vn=new V,md=new Et,gd=new di,Ja=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],u=r[1],h=r[5],f=r[9],d=r[2],m=r[6],v=r[10];switch(t){case"XYZ":this._y=Math.asin(Rn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-f,v),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(m,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Rn(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(a,v),this._z=Math.atan2(u,h)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(Rn(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(-d,v),this._z=Math.atan2(-o,h)):(this._y=0,this._z=Math.atan2(u,s));break;case"ZYX":this._y=Math.asin(-Rn(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(m,v),this._z=Math.atan2(u,s)):(this._x=0,this._z=Math.atan2(-o,h));break;case"YZX":this._z=Math.asin(Rn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(-f,h),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(a,v));break;case"XZY":this._z=Math.asin(-Rn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(m,h),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-f,v),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return md.makeRotationFromQuaternion(e),this.setFromRotationMatrix(md,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return gd.setFromEuler(this),this.setFromQuaternion(gd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ja.DEFAULT_ORDER="XYZ";var Co=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},fy=0,vd=new V,rs=new di,Ri=new Et,va=new V,fo=new V,dy=new V,py=new di,yd=new V(1,0,0),_d=new V(0,1,0),xd=new V(0,0,1),my={type:"added"},gy={type:"removed"},cn=class i extends or{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:fy++}),this.uuid=fi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new V,t=new Ja,n=new di,r=new V(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Et},normalMatrix:{value:new Ct}}),this.matrix=new Et,this.matrixWorld=new Et,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Co,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return rs.setFromAxisAngle(e,t),this.quaternion.multiply(rs),this}rotateOnWorldAxis(e,t){return rs.setFromAxisAngle(e,t),this.quaternion.premultiply(rs),this}rotateX(e){return this.rotateOnAxis(yd,e)}rotateY(e){return this.rotateOnAxis(_d,e)}rotateZ(e){return this.rotateOnAxis(xd,e)}translateOnAxis(e,t){return vd.copy(e).applyQuaternion(this.quaternion),this.position.add(vd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(yd,e)}translateY(e){return this.translateOnAxis(_d,e)}translateZ(e){return this.translateOnAxis(xd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ri.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?va.copy(e):va.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),fo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ri.lookAt(fo,va,this.up):Ri.lookAt(va,fo,this.up),this.quaternion.setFromRotationMatrix(Ri),r&&(Ri.extractRotation(r.matrixWorld),rs.setFromRotationMatrix(Ri),this.quaternion.premultiply(rs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(my)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(gy)),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ri.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ri.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ri),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fo,e,dy),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fo,py,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++){let s=t[n];(s.matrixWorldAutoUpdate===!0||e===!0)&&s.updateMatrixWorld(e)}}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++){let a=r[s];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),r.maxGeometryCount=this._maxGeometryCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(a,u){return a[u.uuid]===void 0&&(a[u.uuid]=u.toJSON(e)),u.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let u=a.shapes;if(Array.isArray(u))for(let h=0,f=u.length;h<f;h++){let d=u[h];s(e.shapes,d)}else s(e.shapes,u)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let u=0,h=this.material.length;u<h;u++)a.push(s(e.materials,this.material[u]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let u=this.animations[a];r.animations.push(s(e.animations,u))}}if(t){let a=o(e.geometries),u=o(e.materials),h=o(e.textures),f=o(e.images),d=o(e.shapes),m=o(e.skeletons),v=o(e.animations),M=o(e.nodes);a.length>0&&(n.geometries=a),u.length>0&&(n.materials=u),h.length>0&&(n.textures=h),f.length>0&&(n.images=f),d.length>0&&(n.shapes=d),m.length>0&&(n.skeletons=m),v.length>0&&(n.animations=v),M.length>0&&(n.nodes=M)}return n.object=r,n;function o(a){let u=[];for(let h in a){let f=a[h];delete f.metadata,u.push(f)}return u}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}};cn.DEFAULT_UP=new V(0,1,0);cn.DEFAULT_MATRIX_AUTO_UPDATE=!0;cn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ui=new V,Ci=new V,zl=new V,Pi=new V,ss=new V,os=new V,bd=new V,Hl=new V,Vl=new V,Gl=new V,ya=!1,Ur=class i{constructor(e=new V,t=new V,n=new V){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),ui.subVectors(e,t),r.cross(ui);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){ui.subVectors(r,t),Ci.subVectors(n,t),zl.subVectors(e,t);let o=ui.dot(ui),a=ui.dot(Ci),u=ui.dot(zl),h=Ci.dot(Ci),f=Ci.dot(zl),d=o*h-a*a;if(d===0)return s.set(0,0,0),null;let m=1/d,v=(h*u-a*f)*m,M=(o*f-a*u)*m;return s.set(1-v-M,M,v)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Pi)===null?!1:Pi.x>=0&&Pi.y>=0&&Pi.x+Pi.y<=1}static getUV(e,t,n,r,s,o,a,u){return ya===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),ya=!0),this.getInterpolation(e,t,n,r,s,o,a,u)}static getInterpolation(e,t,n,r,s,o,a,u){return this.getBarycoord(e,t,n,r,Pi)===null?(u.x=0,u.y=0,"z"in u&&(u.z=0),"w"in u&&(u.w=0),null):(u.setScalar(0),u.addScaledVector(s,Pi.x),u.addScaledVector(o,Pi.y),u.addScaledVector(a,Pi.z),u)}static isFrontFacing(e,t,n,r){return ui.subVectors(n,t),Ci.subVectors(e,t),ui.cross(Ci).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ui.subVectors(this.c,this.b),Ci.subVectors(this.a,this.b),ui.cross(Ci).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,n,r,s){return ya===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),ya=!0),i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,o,a;ss.subVectors(r,n),os.subVectors(s,n),Hl.subVectors(e,n);let u=ss.dot(Hl),h=os.dot(Hl);if(u<=0&&h<=0)return t.copy(n);Vl.subVectors(e,r);let f=ss.dot(Vl),d=os.dot(Vl);if(f>=0&&d<=f)return t.copy(r);let m=u*d-f*h;if(m<=0&&u>=0&&f<=0)return o=u/(u-f),t.copy(n).addScaledVector(ss,o);Gl.subVectors(e,s);let v=ss.dot(Gl),M=os.dot(Gl);if(M>=0&&v<=M)return t.copy(s);let x=v*h-u*M;if(x<=0&&h>=0&&M<=0)return a=h/(h-M),t.copy(n).addScaledVector(os,a);let y=f*M-v*d;if(y<=0&&d-f>=0&&v-M>=0)return bd.subVectors(s,r),a=(d-f)/(d-f+(v-M)),t.copy(r).addScaledVector(bd,a);let g=1/(y+x+m);return o=x*g,a=m*g,t.copy(n).addScaledVector(ss,o).addScaledVector(os,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ip={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Qi={h:0,s:0,l:0},_a={h:0,s:0,l:0};function Wl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var rt=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=rn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Gt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,r=Gt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Gt.toWorkingColorSpace(this,r),this}setHSL(e,t,n,r=Gt.workingColorSpace){if(e=Xu(e,1),t=Rn(t,0,1),n=Rn(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=Wl(o,s,e+1/3),this.g=Wl(o,s,e),this.b=Wl(o,s,e-1/3)}return Gt.toWorkingColorSpace(this,r),this}setStyle(e,t=rn){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=rn){let n=Ip[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ms(e.r),this.g=Ms(e.g),this.b=Ms(e.b),this}copyLinearToSRGB(e){return this.r=Ll(e.r),this.g=Ll(e.g),this.b=Ll(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=rn){return Gt.fromWorkingColorSpace(Tn.copy(this),e),Math.round(Rn(Tn.r*255,0,255))*65536+Math.round(Rn(Tn.g*255,0,255))*256+Math.round(Rn(Tn.b*255,0,255))}getHexString(e=rn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Gt.workingColorSpace){Gt.fromWorkingColorSpace(Tn.copy(this),t);let n=Tn.r,r=Tn.g,s=Tn.b,o=Math.max(n,r,s),a=Math.min(n,r,s),u,h,f=(a+o)/2;if(a===o)u=0,h=0;else{let d=o-a;switch(h=f<=.5?d/(o+a):d/(2-o-a),o){case n:u=(r-s)/d+(r<s?6:0);break;case r:u=(s-n)/d+2;break;case s:u=(n-r)/d+4;break}u/=6}return e.h=u,e.s=h,e.l=f,e}getRGB(e,t=Gt.workingColorSpace){return Gt.fromWorkingColorSpace(Tn.copy(this),t),e.r=Tn.r,e.g=Tn.g,e.b=Tn.b,e}getStyle(e=rn){Gt.fromWorkingColorSpace(Tn.copy(this),e);let t=Tn.r,n=Tn.g,r=Tn.b;return e!==rn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(Qi),this.setHSL(Qi.h+e,Qi.s+t,Qi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Qi),e.getHSL(_a);let n=So(Qi.h,_a.h,t),r=So(Qi.s,_a.s,t),s=So(Qi.l,_a.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Tn=new rt;rt.NAMES=Ip;var vy=0,Bn=class extends or{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:vy++}),this.uuid=fi(),this.name="",this.type="Material",this.blending=bs,this.side=_i,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=su,this.blendDst=ou,this.blendEquation=Nr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new rt(0,0,0),this.blendAlpha=0,this.depthFunc=Ha,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=cd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=$r,this.stencilZFail=$r,this.stencilZPass=$r,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==bs&&(n.blending=this.blending),this.side!==_i&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==su&&(n.blendSrc=this.blendSrc),this.blendDst!==ou&&(n.blendDst=this.blendDst),this.blendEquation!==Nr&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ha&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==cd&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==$r&&(n.stencilFail=this.stencilFail),this.stencilZFail!==$r&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==$r&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let o=[];for(let a in s){let u=s[a];delete u.metadata,o.push(u)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Dn=class extends Bn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new rt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=vp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var hn=new V,xa=new yt,pn=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=lu,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Di,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)xa.fromBufferAttribute(this,t),xa.applyMatrix3(e),this.setXY(t,xa.x,xa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)hn.fromBufferAttribute(this,t),hn.applyMatrix3(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)hn.fromBufferAttribute(this,t),hn.applyMatrix4(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)hn.fromBufferAttribute(this,t),hn.applyNormalMatrix(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)hn.fromBufferAttribute(this,t),hn.transformDirection(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=yi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=qt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=yi(t,this.array)),t}setX(e,t){return this.normalized&&(t=qt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=yi(t,this.array)),t}setY(e,t){return this.normalized&&(t=qt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=yi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=qt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=yi(t,this.array)),t}setW(e,t){return this.normalized&&(t=qt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=qt(t,this.array),n=qt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=qt(t,this.array),n=qt(n,this.array),r=qt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=qt(t,this.array),n=qt(n,this.array),r=qt(r,this.array),s=qt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==lu&&(e.usage=this.usage),e}};var $a=class extends pn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Qa=class extends pn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Jt=class extends pn{constructor(e,t,n){super(new Float32Array(e),t,n)}};var yy=0,jn=new Et,Xl=new cn,as=new V,Gn=new Fn,po=new Fn,yn=new V,_n=class i extends or{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:yy++}),this.uuid=fi(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Pp(e)?Qa:$a)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Ct().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return jn.makeRotationFromQuaternion(e),this.applyMatrix4(jn),this}rotateX(e){return jn.makeRotationX(e),this.applyMatrix4(jn),this}rotateY(e){return jn.makeRotationY(e),this.applyMatrix4(jn),this}rotateZ(e){return jn.makeRotationZ(e),this.applyMatrix4(jn),this}translate(e,t,n){return jn.makeTranslation(e,t,n),this.applyMatrix4(jn),this}scale(e,t,n){return jn.makeScale(e,t,n),this.applyMatrix4(jn),this}lookAt(e){return Xl.lookAt(e),Xl.updateMatrix(),this.applyMatrix4(Xl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(as).negate(),this.translate(as.x,as.y,as.z),this}setFromPoints(e){let t=[];for(let n=0,r=e.length;n<r;n++){let s=e[n];t.push(s.x,s.y,s.z||0)}return this.setAttribute("position",new Jt(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Fn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];Gn.setFromBufferAttribute(s),this.morphTargetsRelative?(yn.addVectors(this.boundingBox.min,Gn.min),this.boundingBox.expandByPoint(yn),yn.addVectors(this.boundingBox.max,Gn.max),this.boundingBox.expandByPoint(yn)):(this.boundingBox.expandByPoint(Gn.min),this.boundingBox.expandByPoint(Gn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Xn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new V,1/0);return}if(e){let n=this.boundingSphere.center;if(Gn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];po.setFromBufferAttribute(a),this.morphTargetsRelative?(yn.addVectors(Gn.min,po.min),Gn.expandByPoint(yn),yn.addVectors(Gn.max,po.max),Gn.expandByPoint(yn)):(Gn.expandByPoint(po.min),Gn.expandByPoint(po.max))}Gn.getCenter(n);let r=0;for(let s=0,o=e.count;s<o;s++)yn.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(yn));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],u=this.morphTargetsRelative;for(let h=0,f=a.count;h<f;h++)yn.fromBufferAttribute(a,h),u&&(as.fromBufferAttribute(e,h),yn.add(as)),r=Math.max(r,n.distanceToSquared(yn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.array,r=t.position.array,s=t.normal.array,o=t.uv.array,a=r.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new pn(new Float32Array(4*a),4));let u=this.getAttribute("tangent").array,h=[],f=[];for(let L=0;L<a;L++)h[L]=new V,f[L]=new V;let d=new V,m=new V,v=new V,M=new yt,x=new yt,y=new yt,g=new V,E=new V;function S(L,Z,ce){d.fromArray(r,L*3),m.fromArray(r,Z*3),v.fromArray(r,ce*3),M.fromArray(o,L*2),x.fromArray(o,Z*2),y.fromArray(o,ce*2),m.sub(d),v.sub(d),x.sub(M),y.sub(M);let Ae=1/(x.x*y.y-y.x*x.y);isFinite(Ae)&&(g.copy(m).multiplyScalar(y.y).addScaledVector(v,-x.y).multiplyScalar(Ae),E.copy(v).multiplyScalar(x.x).addScaledVector(m,-y.x).multiplyScalar(Ae),h[L].add(g),h[Z].add(g),h[ce].add(g),f[L].add(E),f[Z].add(E),f[ce].add(E))}let P=this.groups;P.length===0&&(P=[{start:0,count:n.length}]);for(let L=0,Z=P.length;L<Z;++L){let ce=P[L],Ae=ce.start,W=ce.count;for(let X=Ae,te=Ae+W;X<te;X+=3)S(n[X+0],n[X+1],n[X+2])}let k=new V,D=new V,A=new V,G=new V;function C(L){A.fromArray(s,L*3),G.copy(A);let Z=h[L];k.copy(Z),k.sub(A.multiplyScalar(A.dot(Z))).normalize(),D.crossVectors(G,Z);let Ae=D.dot(f[L])<0?-1:1;u[L*4]=k.x,u[L*4+1]=k.y,u[L*4+2]=k.z,u[L*4+3]=Ae}for(let L=0,Z=P.length;L<Z;++L){let ce=P[L],Ae=ce.start,W=ce.count;for(let X=Ae,te=Ae+W;X<te;X+=3)C(n[X+0]),C(n[X+1]),C(n[X+2])}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new pn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let m=0,v=n.count;m<v;m++)n.setXYZ(m,0,0,0);let r=new V,s=new V,o=new V,a=new V,u=new V,h=new V,f=new V,d=new V;if(e)for(let m=0,v=e.count;m<v;m+=3){let M=e.getX(m+0),x=e.getX(m+1),y=e.getX(m+2);r.fromBufferAttribute(t,M),s.fromBufferAttribute(t,x),o.fromBufferAttribute(t,y),f.subVectors(o,s),d.subVectors(r,s),f.cross(d),a.fromBufferAttribute(n,M),u.fromBufferAttribute(n,x),h.fromBufferAttribute(n,y),a.add(f),u.add(f),h.add(f),n.setXYZ(M,a.x,a.y,a.z),n.setXYZ(x,u.x,u.y,u.z),n.setXYZ(y,h.x,h.y,h.z)}else for(let m=0,v=t.count;m<v;m+=3)r.fromBufferAttribute(t,m+0),s.fromBufferAttribute(t,m+1),o.fromBufferAttribute(t,m+2),f.subVectors(o,s),d.subVectors(r,s),f.cross(d),n.setXYZ(m+0,f.x,f.y,f.z),n.setXYZ(m+1,f.x,f.y,f.z),n.setXYZ(m+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)yn.fromBufferAttribute(e,t),yn.normalize(),e.setXYZ(t,yn.x,yn.y,yn.z)}toNonIndexed(){function e(a,u){let h=a.array,f=a.itemSize,d=a.normalized,m=new h.constructor(u.length*f),v=0,M=0;for(let x=0,y=u.length;x<y;x++){a.isInterleavedBufferAttribute?v=u[x]*a.data.stride+a.offset:v=u[x]*f;for(let g=0;g<f;g++)m[M++]=h[v++]}return new pn(m,f,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let a in r){let u=r[a],h=e(u,n);t.setAttribute(a,h)}let s=this.morphAttributes;for(let a in s){let u=[],h=s[a];for(let f=0,d=h.length;f<d;f++){let m=h[f],v=e(m,n);u.push(v)}t.morphAttributes[a]=u}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,u=o.length;a<u;a++){let h=o[a];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let u=this.parameters;for(let h in u)u[h]!==void 0&&(e[h]=u[h]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let u in n){let h=n[u];e.data.attributes[u]=h.toJSON(e.data)}let r={},s=!1;for(let u in this.morphAttributes){let h=this.morphAttributes[u],f=[];for(let d=0,m=h.length;d<m;d++){let v=h[d];f.push(v.toJSON(e.data))}f.length>0&&(r[u]=f,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let r=e.attributes;for(let h in r){let f=r[h];this.setAttribute(h,f.clone(t))}let s=e.morphAttributes;for(let h in s){let f=[],d=s[h];for(let m=0,v=d.length;m<v;m++)f.push(d[m].clone(t));this.morphAttributes[h]=f}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let h=0,f=o.length;h<f;h++){let d=o[h];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let u=e.boundingSphere;return u!==null&&(this.boundingSphere=u.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Md=new Et,Ir=new Vr,ba=new Xn,Sd=new V,cs=new V,ls=new V,us=new V,ql=new V,Ma=new V,Sa=new yt,wa=new yt,Ea=new yt,wd=new V,Ed=new V,Ad=new V,Aa=new V,Ta=new V,Zt=class extends cn{constructor(e=new _n,t=new Dn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){Ma.set(0,0,0);for(let u=0,h=s.length;u<h;u++){let f=a[u],d=s[u];f!==0&&(ql.fromBufferAttribute(d,e),o?Ma.addScaledVector(ql,f):Ma.addScaledVector(ql.sub(t),f))}t.add(Ma)}return t}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ba.copy(n.boundingSphere),ba.applyMatrix4(s),Ir.copy(e.ray).recast(e.near),!(ba.containsPoint(Ir.origin)===!1&&(Ir.intersectSphere(ba,Sd)===null||Ir.origin.distanceToSquared(Sd)>(e.far-e.near)**2))&&(Md.copy(s).invert(),Ir.copy(e.ray).applyMatrix4(Md),!(n.boundingBox!==null&&Ir.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ir)))}_computeIntersections(e,t,n){let r,s=this.geometry,o=this.material,a=s.index,u=s.attributes.position,h=s.attributes.uv,f=s.attributes.uv1,d=s.attributes.normal,m=s.groups,v=s.drawRange;if(a!==null)if(Array.isArray(o))for(let M=0,x=m.length;M<x;M++){let y=m[M],g=o[y.materialIndex],E=Math.max(y.start,v.start),S=Math.min(a.count,Math.min(y.start+y.count,v.start+v.count));for(let P=E,k=S;P<k;P+=3){let D=a.getX(P),A=a.getX(P+1),G=a.getX(P+2);r=Ra(this,g,e,n,h,f,d,D,A,G),r&&(r.faceIndex=Math.floor(P/3),r.face.materialIndex=y.materialIndex,t.push(r))}}else{let M=Math.max(0,v.start),x=Math.min(a.count,v.start+v.count);for(let y=M,g=x;y<g;y+=3){let E=a.getX(y),S=a.getX(y+1),P=a.getX(y+2);r=Ra(this,o,e,n,h,f,d,E,S,P),r&&(r.faceIndex=Math.floor(y/3),t.push(r))}}else if(u!==void 0)if(Array.isArray(o))for(let M=0,x=m.length;M<x;M++){let y=m[M],g=o[y.materialIndex],E=Math.max(y.start,v.start),S=Math.min(u.count,Math.min(y.start+y.count,v.start+v.count));for(let P=E,k=S;P<k;P+=3){let D=P,A=P+1,G=P+2;r=Ra(this,g,e,n,h,f,d,D,A,G),r&&(r.faceIndex=Math.floor(P/3),r.face.materialIndex=y.materialIndex,t.push(r))}}else{let M=Math.max(0,v.start),x=Math.min(u.count,v.start+v.count);for(let y=M,g=x;y<g;y+=3){let E=y,S=y+1,P=y+2;r=Ra(this,o,e,n,h,f,d,E,S,P),r&&(r.faceIndex=Math.floor(y/3),t.push(r))}}}};function _y(i,e,t,n,r,s,o,a){let u;if(e.side===Un?u=n.intersectTriangle(o,s,r,!0,a):u=n.intersectTriangle(r,s,o,e.side===_i,a),u===null)return null;Ta.copy(a),Ta.applyMatrix4(i.matrixWorld);let h=t.ray.origin.distanceTo(Ta);return h<t.near||h>t.far?null:{distance:h,point:Ta.clone(),object:i}}function Ra(i,e,t,n,r,s,o,a,u,h){i.getVertexPosition(a,cs),i.getVertexPosition(u,ls),i.getVertexPosition(h,us);let f=_y(i,e,t,n,cs,ls,us,Aa);if(f){r&&(Sa.fromBufferAttribute(r,a),wa.fromBufferAttribute(r,u),Ea.fromBufferAttribute(r,h),f.uv=Ur.getInterpolation(Aa,cs,ls,us,Sa,wa,Ea,new yt)),s&&(Sa.fromBufferAttribute(s,a),wa.fromBufferAttribute(s,u),Ea.fromBufferAttribute(s,h),f.uv1=Ur.getInterpolation(Aa,cs,ls,us,Sa,wa,Ea,new yt),f.uv2=f.uv1),o&&(wd.fromBufferAttribute(o,a),Ed.fromBufferAttribute(o,u),Ad.fromBufferAttribute(o,h),f.normal=Ur.getInterpolation(Aa,cs,ls,us,wd,Ed,Ad,new V),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));let d={a,b:u,c:h,normal:new V,materialIndex:0};Ur.getNormal(cs,ls,us,d.normal),f.face=d}return f}var Ui=class i extends _n{constructor(e=1,t=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let u=[],h=[],f=[],d=[],m=0,v=0;M("z","y","x",-1,-1,n,t,e,o,s,0),M("z","y","x",1,-1,n,t,-e,o,s,1),M("x","z","y",1,1,e,n,t,r,o,2),M("x","z","y",1,-1,e,n,-t,r,o,3),M("x","y","z",1,-1,e,t,n,r,s,4),M("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(u),this.setAttribute("position",new Jt(h,3)),this.setAttribute("normal",new Jt(f,3)),this.setAttribute("uv",new Jt(d,2));function M(x,y,g,E,S,P,k,D,A,G,C){let L=P/A,Z=k/G,ce=P/2,Ae=k/2,W=D/2,X=A+1,te=G+1,oe=0,ue=0,fe=new V;for(let xe=0;xe<te;xe++){let Te=xe*Z-Ae;for(let Xe=0;Xe<X;Xe++){let se=Xe*L-ce;fe[x]=se*E,fe[y]=Te*S,fe[g]=W,h.push(fe.x,fe.y,fe.z),fe[x]=0,fe[y]=0,fe[g]=D>0?1:-1,f.push(fe.x,fe.y,fe.z),d.push(Xe/A),d.push(1-xe/G),oe+=1}}for(let xe=0;xe<G;xe++)for(let Te=0;Te<A;Te++){let Xe=m+Te+X*xe,se=m+Te+X*(xe+1),ve=m+(Te+1)+X*(xe+1),Le=m+(Te+1)+X*xe;u.push(Xe,se,Le),u.push(se,ve,Le),ue+=6}a.addGroup(v,ue,C),v+=ue,m+=oe}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Cs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function In(i){let e={};for(let t=0;t<i.length;t++){let n=Cs(i[t]);for(let r in n)e[r]=n[r]}return e}function xy(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Lp(i){return i.getRenderTarget()===null?i.outputColorSpace:Gt.workingColorSpace}var by={clone:Cs,merge:In},My=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Sy=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Fi=class extends Bn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=My,this.fragmentShader=Sy,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Cs(e.uniforms),this.uniformsGroups=xy(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},ec=class extends cn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Et,this.projectionMatrix=new Et,this.projectionMatrixInverse=new Et,this.coordinateSystem=Ni}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Mn=class extends ec{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Rs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Mo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Rs*2*Math.atan(Math.tan(Mo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,n,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Mo*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let u=o.fullWidth,h=o.fullHeight;s+=o.offsetX*r/u,t-=o.offsetY*n/h,r*=o.width/u,n*=o.height/h}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},hs=-90,fs=1,pu=class extends cn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Mn(hs,fs,e,t);r.layers=this.layers,this.add(r);let s=new Mn(hs,fs,e,t);s.layers=this.layers,this.add(s);let o=new Mn(hs,fs,e,t);o.layers=this.layers,this.add(o);let a=new Mn(hs,fs,e,t);a.layers=this.layers,this.add(a);let u=new Mn(hs,fs,e,t);u.layers=this.layers,this.add(u);let h=new Mn(hs,fs,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,o,a,u]=t;for(let h of t)this.remove(h);if(e===Ni)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),u.up.set(0,1,0),u.lookAt(0,0,-1);else if(e===qa)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),u.up.set(0,-1,0),u.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let h of t)this.add(h),h.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,u,h,f]=this.children,d=e.getRenderTarget(),m=e.getActiveCubeFace(),v=e.getActiveMipmapLevel(),M=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,o),e.setRenderTarget(n,2,r),e.render(t,a),e.setRenderTarget(n,3,r),e.render(t,u),e.setRenderTarget(n,4,r),e.render(t,h),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,r),e.render(t,f),e.setRenderTarget(d,m,v),e.xr.enabled=M,n.texture.needsPMREMUpdate=!0}},tc=class extends Sn{constructor(e,t,n,r,s,o,a,u,h,f){e=e!==void 0?e:[],t=t!==void 0?t:ws,super(e,t,n,r,s,o,a,u,h,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},mu=class extends Oi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];t.encoding!==void 0&&(wo("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===kr?rn:Jn),this.texture=new tc(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Ln}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Ui(5,5,5),s=new Fi({name:"CubemapFromEquirect",uniforms:Cs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Un,blending:nr});s.uniforms.tEquirect.value=t;let o=new Zt(r,s),a=t.minFilter;return t.minFilter===sr&&(t.minFilter=Ln),new pu(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,r){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,r);e.setRenderTarget(s)}},Kl=new V,wy=new V,Ey=new Ct,hi=class{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Kl.subVectors(n,t).cross(wy.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Kl),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Ey.getNormalMatrix(e),r=this.coplanarPoint(Kl).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Lr=new Xn,Ca=new V,Po=class{constructor(e=new hi,t=new hi,n=new hi,r=new hi,s=new hi,o=new hi){this.planes=[e,t,n,r,s,o]}set(e,t,n,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ni){let n=this.planes,r=e.elements,s=r[0],o=r[1],a=r[2],u=r[3],h=r[4],f=r[5],d=r[6],m=r[7],v=r[8],M=r[9],x=r[10],y=r[11],g=r[12],E=r[13],S=r[14],P=r[15];if(n[0].setComponents(u-s,m-h,y-v,P-g).normalize(),n[1].setComponents(u+s,m+h,y+v,P+g).normalize(),n[2].setComponents(u+o,m+f,y+M,P+E).normalize(),n[3].setComponents(u-o,m-f,y-M,P-E).normalize(),n[4].setComponents(u-a,m-d,y-x,P-S).normalize(),t===Ni)n[5].setComponents(u+a,m+d,y+x,P+S).normalize();else if(t===qa)n[5].setComponents(a,d,x,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Lr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Lr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Lr)}intersectsSprite(e){return Lr.center.set(0,0,0),Lr.radius=.7071067811865476,Lr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Lr)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Ca.x=r.normal.x>0?e.max.x:e.min.x,Ca.y=r.normal.y>0?e.max.y:e.min.y,Ca.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Ca)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Dp(){let i=null,e=!1,t=null,n=null;function r(s,o){t(s,o),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function Ay(i,e){let t=e.isWebGL2,n=new WeakMap;function r(h,f){let d=h.array,m=h.usage,v=d.byteLength,M=i.createBuffer();i.bindBuffer(f,M),i.bufferData(f,d,m),h.onUploadCallback();let x;if(d instanceof Float32Array)x=i.FLOAT;else if(d instanceof Uint16Array)if(h.isFloat16BufferAttribute)if(t)x=i.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else x=i.UNSIGNED_SHORT;else if(d instanceof Int16Array)x=i.SHORT;else if(d instanceof Uint32Array)x=i.UNSIGNED_INT;else if(d instanceof Int32Array)x=i.INT;else if(d instanceof Int8Array)x=i.BYTE;else if(d instanceof Uint8Array)x=i.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)x=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:M,type:x,bytesPerElement:d.BYTES_PER_ELEMENT,version:h.version,size:v}}function s(h,f,d){let m=f.array,v=f._updateRange,M=f.updateRanges;if(i.bindBuffer(d,h),v.count===-1&&M.length===0&&i.bufferSubData(d,0,m),M.length!==0){for(let x=0,y=M.length;x<y;x++){let g=M[x];t?i.bufferSubData(d,g.start*m.BYTES_PER_ELEMENT,m,g.start,g.count):i.bufferSubData(d,g.start*m.BYTES_PER_ELEMENT,m.subarray(g.start,g.start+g.count))}f.clearUpdateRanges()}v.count!==-1&&(t?i.bufferSubData(d,v.offset*m.BYTES_PER_ELEMENT,m,v.offset,v.count):i.bufferSubData(d,v.offset*m.BYTES_PER_ELEMENT,m.subarray(v.offset,v.offset+v.count)),v.count=-1),f.onUploadCallback()}function o(h){return h.isInterleavedBufferAttribute&&(h=h.data),n.get(h)}function a(h){h.isInterleavedBufferAttribute&&(h=h.data);let f=n.get(h);f&&(i.deleteBuffer(f.buffer),n.delete(h))}function u(h,f){if(h.isGLBufferAttribute){let m=n.get(h);(!m||m.version<h.version)&&n.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}h.isInterleavedBufferAttribute&&(h=h.data);let d=n.get(h);if(d===void 0)n.set(h,r(h,f));else if(d.version<h.version){if(d.size!==h.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(d.buffer,h,f),d.version=h.version}}return{get:o,remove:a,update:u}}var Io=class i extends _n{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(n),u=Math.floor(r),h=a+1,f=u+1,d=e/a,m=t/u,v=[],M=[],x=[],y=[];for(let g=0;g<f;g++){let E=g*m-o;for(let S=0;S<h;S++){let P=S*d-s;M.push(P,-E,0),x.push(0,0,1),y.push(S/a),y.push(1-g/u)}}for(let g=0;g<u;g++)for(let E=0;E<a;E++){let S=E+h*g,P=E+h*(g+1),k=E+1+h*(g+1),D=E+1+h*g;v.push(S,P,D),v.push(P,k,D)}this.setIndex(v),this.setAttribute("position",new Jt(M,3)),this.setAttribute("normal",new Jt(x,3)),this.setAttribute("uv",new Jt(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Ty=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ry=`#ifdef USE_ALPHAHASH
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
#endif`,Cy=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Py=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Iy=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,Ly=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Dy=`#ifdef USE_AOMAP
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
#endif`,Ny=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Oy=`#ifdef USE_BATCHING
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
#endif`,Uy=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,Fy=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,By=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ky=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,zy=`#ifdef USE_IRIDESCENCE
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
#endif`,Hy=`#ifdef USE_BUMPMAP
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
#endif`,Vy=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Gy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Wy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Xy=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,qy=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Ky=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Yy=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,jy=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,Zy=`#define PI 3.141592653589793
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
} // validated`,Jy=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,$y=`vec3 transformedNormal = objectNormal;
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
#endif`,Qy=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,e_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,t_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,n_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,i_="gl_FragColor = linearToOutputTexel( gl_FragColor );",r_=`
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
}`,s_=`#ifdef USE_ENVMAP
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
#endif`,o_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,a_=`#ifdef USE_ENVMAP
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
#endif`,c_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,l_=`#ifdef USE_ENVMAP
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
#endif`,u_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,h_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,f_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,d_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,p_=`#ifdef USE_GRADIENTMAP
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
}`,m_=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,g_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,v_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,y_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,__=`uniform bool receiveShadow;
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
#endif`,x_=`#ifdef USE_ENVMAP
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
#endif`,b_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,M_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,S_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,w_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,E_=`PhysicalMaterial material;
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
#endif`,A_=`struct PhysicalMaterial {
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
}`,T_=`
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
#endif`,R_=`#if defined( RE_IndirectDiffuse )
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
#endif`,C_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,P_=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,I_=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,L_=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,D_=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,N_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,O_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,U_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,F_=`#if defined( USE_POINTS_UV )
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
#endif`,B_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,k_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,z_=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,H_=`#ifdef USE_MORPHNORMALS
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
#endif`,V_=`#ifdef USE_MORPHTARGETS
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
#endif`,G_=`#ifdef USE_MORPHTARGETS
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
#endif`,W_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,X_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,q_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,K_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Y_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,j_=`#ifdef USE_NORMALMAP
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
#endif`,Z_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,J_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,$_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Q_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ex=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,tx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,nx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ix=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,rx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,sx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ox=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ax=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,cx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,lx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ux=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,hx=`float getShadowMask() {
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
}`,fx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,dx=`#ifdef USE_SKINNING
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
#endif`,px=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,mx=`#ifdef USE_SKINNING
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
#endif`,gx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,vx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,yx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,_x=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,xx=`#ifdef USE_TRANSMISSION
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
#endif`,bx=`#ifdef USE_TRANSMISSION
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
#endif`,Mx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ex=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ax=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Tx=`uniform sampler2D t2D;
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
}`,Rx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Cx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Px=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ix=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Lx=`#include <common>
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
}`,Dx=`#if DEPTH_PACKING == 3200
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
}`,Nx=`#define DISTANCE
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
}`,Ox=`#define DISTANCE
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
}`,Ux=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Fx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Bx=`uniform float scale;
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
}`,kx=`uniform vec3 diffuse;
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
}`,zx=`#include <common>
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
}`,Hx=`uniform vec3 diffuse;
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
}`,Vx=`#define LAMBERT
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
}`,Gx=`#define LAMBERT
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
}`,Wx=`#define MATCAP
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
}`,Xx=`#define MATCAP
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
}`,qx=`#define NORMAL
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
}`,Kx=`#define NORMAL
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
}`,Yx=`#define PHONG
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
}`,jx=`#define PHONG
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
}`,Zx=`#define STANDARD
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
}`,Jx=`#define STANDARD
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
}`,$x=`#define TOON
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
}`,Qx=`#define TOON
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
}`,eb=`uniform float size;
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
}`,tb=`uniform vec3 diffuse;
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
}`,nb=`#include <common>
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
}`,ib=`uniform vec3 color;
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
}`,rb=`uniform float rotation;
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
}`,sb=`uniform vec3 diffuse;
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
}`,At={alphahash_fragment:Ty,alphahash_pars_fragment:Ry,alphamap_fragment:Cy,alphamap_pars_fragment:Py,alphatest_fragment:Iy,alphatest_pars_fragment:Ly,aomap_fragment:Dy,aomap_pars_fragment:Ny,batching_pars_vertex:Oy,batching_vertex:Uy,begin_vertex:Fy,beginnormal_vertex:By,bsdfs:ky,iridescence_fragment:zy,bumpmap_pars_fragment:Hy,clipping_planes_fragment:Vy,clipping_planes_pars_fragment:Gy,clipping_planes_pars_vertex:Wy,clipping_planes_vertex:Xy,color_fragment:qy,color_pars_fragment:Ky,color_pars_vertex:Yy,color_vertex:jy,common:Zy,cube_uv_reflection_fragment:Jy,defaultnormal_vertex:$y,displacementmap_pars_vertex:Qy,displacementmap_vertex:e_,emissivemap_fragment:t_,emissivemap_pars_fragment:n_,colorspace_fragment:i_,colorspace_pars_fragment:r_,envmap_fragment:s_,envmap_common_pars_fragment:o_,envmap_pars_fragment:a_,envmap_pars_vertex:c_,envmap_physical_pars_fragment:x_,envmap_vertex:l_,fog_vertex:u_,fog_pars_vertex:h_,fog_fragment:f_,fog_pars_fragment:d_,gradientmap_pars_fragment:p_,lightmap_fragment:m_,lightmap_pars_fragment:g_,lights_lambert_fragment:v_,lights_lambert_pars_fragment:y_,lights_pars_begin:__,lights_toon_fragment:b_,lights_toon_pars_fragment:M_,lights_phong_fragment:S_,lights_phong_pars_fragment:w_,lights_physical_fragment:E_,lights_physical_pars_fragment:A_,lights_fragment_begin:T_,lights_fragment_maps:R_,lights_fragment_end:C_,logdepthbuf_fragment:P_,logdepthbuf_pars_fragment:I_,logdepthbuf_pars_vertex:L_,logdepthbuf_vertex:D_,map_fragment:N_,map_pars_fragment:O_,map_particle_fragment:U_,map_particle_pars_fragment:F_,metalnessmap_fragment:B_,metalnessmap_pars_fragment:k_,morphcolor_vertex:z_,morphnormal_vertex:H_,morphtarget_pars_vertex:V_,morphtarget_vertex:G_,normal_fragment_begin:W_,normal_fragment_maps:X_,normal_pars_fragment:q_,normal_pars_vertex:K_,normal_vertex:Y_,normalmap_pars_fragment:j_,clearcoat_normal_fragment_begin:Z_,clearcoat_normal_fragment_maps:J_,clearcoat_pars_fragment:$_,iridescence_pars_fragment:Q_,opaque_fragment:ex,packing:tx,premultiplied_alpha_fragment:nx,project_vertex:ix,dithering_fragment:rx,dithering_pars_fragment:sx,roughnessmap_fragment:ox,roughnessmap_pars_fragment:ax,shadowmap_pars_fragment:cx,shadowmap_pars_vertex:lx,shadowmap_vertex:ux,shadowmask_pars_fragment:hx,skinbase_vertex:fx,skinning_pars_vertex:dx,skinning_vertex:px,skinnormal_vertex:mx,specularmap_fragment:gx,specularmap_pars_fragment:vx,tonemapping_fragment:yx,tonemapping_pars_fragment:_x,transmission_fragment:xx,transmission_pars_fragment:bx,uv_pars_fragment:Mx,uv_pars_vertex:Sx,uv_vertex:wx,worldpos_vertex:Ex,background_vert:Ax,background_frag:Tx,backgroundCube_vert:Rx,backgroundCube_frag:Cx,cube_vert:Px,cube_frag:Ix,depth_vert:Lx,depth_frag:Dx,distanceRGBA_vert:Nx,distanceRGBA_frag:Ox,equirect_vert:Ux,equirect_frag:Fx,linedashed_vert:Bx,linedashed_frag:kx,meshbasic_vert:zx,meshbasic_frag:Hx,meshlambert_vert:Vx,meshlambert_frag:Gx,meshmatcap_vert:Wx,meshmatcap_frag:Xx,meshnormal_vert:qx,meshnormal_frag:Kx,meshphong_vert:Yx,meshphong_frag:jx,meshphysical_vert:Zx,meshphysical_frag:Jx,meshtoon_vert:$x,meshtoon_frag:Qx,points_vert:eb,points_frag:tb,shadow_vert:nb,shadow_frag:ib,sprite_vert:rb,sprite_frag:sb},Be={common:{diffuse:{value:new rt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ct},alphaMap:{value:null},alphaMapTransform:{value:new Ct},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ct}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ct}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ct}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ct},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ct},normalScale:{value:new yt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ct},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ct}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ct}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ct}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new rt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new rt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ct},alphaTest:{value:0},uvTransform:{value:new Ct}},sprite:{diffuse:{value:new rt(16777215)},opacity:{value:1},center:{value:new yt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ct},alphaMap:{value:null},alphaMapTransform:{value:new Ct},alphaTest:{value:0}}},vi={basic:{uniforms:In([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.fog]),vertexShader:At.meshbasic_vert,fragmentShader:At.meshbasic_frag},lambert:{uniforms:In([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,Be.lights,{emissive:{value:new rt(0)}}]),vertexShader:At.meshlambert_vert,fragmentShader:At.meshlambert_frag},phong:{uniforms:In([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,Be.lights,{emissive:{value:new rt(0)},specular:{value:new rt(1118481)},shininess:{value:30}}]),vertexShader:At.meshphong_vert,fragmentShader:At.meshphong_frag},standard:{uniforms:In([Be.common,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.roughnessmap,Be.metalnessmap,Be.fog,Be.lights,{emissive:{value:new rt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:At.meshphysical_vert,fragmentShader:At.meshphysical_frag},toon:{uniforms:In([Be.common,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.gradientmap,Be.fog,Be.lights,{emissive:{value:new rt(0)}}]),vertexShader:At.meshtoon_vert,fragmentShader:At.meshtoon_frag},matcap:{uniforms:In([Be.common,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,{matcap:{value:null}}]),vertexShader:At.meshmatcap_vert,fragmentShader:At.meshmatcap_frag},points:{uniforms:In([Be.points,Be.fog]),vertexShader:At.points_vert,fragmentShader:At.points_frag},dashed:{uniforms:In([Be.common,Be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:At.linedashed_vert,fragmentShader:At.linedashed_frag},depth:{uniforms:In([Be.common,Be.displacementmap]),vertexShader:At.depth_vert,fragmentShader:At.depth_frag},normal:{uniforms:In([Be.common,Be.bumpmap,Be.normalmap,Be.displacementmap,{opacity:{value:1}}]),vertexShader:At.meshnormal_vert,fragmentShader:At.meshnormal_frag},sprite:{uniforms:In([Be.sprite,Be.fog]),vertexShader:At.sprite_vert,fragmentShader:At.sprite_frag},background:{uniforms:{uvTransform:{value:new Ct},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:At.background_vert,fragmentShader:At.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:At.backgroundCube_vert,fragmentShader:At.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:At.cube_vert,fragmentShader:At.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:At.equirect_vert,fragmentShader:At.equirect_frag},distanceRGBA:{uniforms:In([Be.common,Be.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:At.distanceRGBA_vert,fragmentShader:At.distanceRGBA_frag},shadow:{uniforms:In([Be.lights,Be.fog,{color:{value:new rt(0)},opacity:{value:1}}]),vertexShader:At.shadow_vert,fragmentShader:At.shadow_frag}};vi.physical={uniforms:In([vi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ct},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ct},clearcoatNormalScale:{value:new yt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ct},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ct},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ct},sheen:{value:0},sheenColor:{value:new rt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ct},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ct},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ct},transmissionSamplerSize:{value:new yt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ct},attenuationDistance:{value:0},attenuationColor:{value:new rt(0)},specularColor:{value:new rt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ct},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ct},anisotropyVector:{value:new yt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ct}}]),vertexShader:At.meshphysical_vert,fragmentShader:At.meshphysical_frag};var Pa={r:0,b:0,g:0};function ob(i,e,t,n,r,s,o){let a=new rt(0),u=s===!0?0:1,h,f,d=null,m=0,v=null;function M(y,g){let E=!1,S=g.isScene===!0?g.background:null;S&&S.isTexture&&(S=(g.backgroundBlurriness>0?t:e).get(S)),S===null?x(a,u):S&&S.isColor&&(x(S,1),E=!0);let P=i.xr.getEnvironmentBlendMode();P==="additive"?n.buffers.color.setClear(0,0,0,1,o):P==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||E)&&i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil),S&&(S.isCubeTexture||S.mapping===xc)?(f===void 0&&(f=new Zt(new Ui(1,1,1),new Fi({name:"BackgroundCubeMaterial",uniforms:Cs(vi.backgroundCube.uniforms),vertexShader:vi.backgroundCube.vertexShader,fragmentShader:vi.backgroundCube.fragmentShader,side:Un,depthTest:!1,depthWrite:!1,fog:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(k,D,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(f)),f.material.uniforms.envMap.value=S,f.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=g.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,f.material.toneMapped=Gt.getTransfer(S.colorSpace)!==nn,(d!==S||m!==S.version||v!==i.toneMapping)&&(f.material.needsUpdate=!0,d=S,m=S.version,v=i.toneMapping),f.layers.enableAll(),y.unshift(f,f.geometry,f.material,0,0,null)):S&&S.isTexture&&(h===void 0&&(h=new Zt(new Io(2,2),new Fi({name:"BackgroundMaterial",uniforms:Cs(vi.background.uniforms),vertexShader:vi.background.vertexShader,fragmentShader:vi.background.fragmentShader,side:_i,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(h)),h.material.uniforms.t2D.value=S,h.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,h.material.toneMapped=Gt.getTransfer(S.colorSpace)!==nn,S.matrixAutoUpdate===!0&&S.updateMatrix(),h.material.uniforms.uvTransform.value.copy(S.matrix),(d!==S||m!==S.version||v!==i.toneMapping)&&(h.material.needsUpdate=!0,d=S,m=S.version,v=i.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null))}function x(y,g){y.getRGB(Pa,Lp(i)),n.buffers.color.setClear(Pa.r,Pa.g,Pa.b,g,o)}return{getClearColor:function(){return a},setClearColor:function(y,g=1){a.set(y),u=g,x(a,u)},getClearAlpha:function(){return u},setClearAlpha:function(y){u=y,x(a,u)},render:M}}function ab(i,e,t,n){let r=i.getParameter(i.MAX_VERTEX_ATTRIBS),s=n.isWebGL2?null:e.get("OES_vertex_array_object"),o=n.isWebGL2||s!==null,a={},u=y(null),h=u,f=!1;function d(W,X,te,oe,ue){let fe=!1;if(o){let xe=x(oe,te,X);h!==xe&&(h=xe,v(h.object)),fe=g(W,oe,te,ue),fe&&E(W,oe,te,ue)}else{let xe=X.wireframe===!0;(h.geometry!==oe.id||h.program!==te.id||h.wireframe!==xe)&&(h.geometry=oe.id,h.program=te.id,h.wireframe=xe,fe=!0)}ue!==null&&t.update(ue,i.ELEMENT_ARRAY_BUFFER),(fe||f)&&(f=!1,G(W,X,te,oe),ue!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(ue).buffer))}function m(){return n.isWebGL2?i.createVertexArray():s.createVertexArrayOES()}function v(W){return n.isWebGL2?i.bindVertexArray(W):s.bindVertexArrayOES(W)}function M(W){return n.isWebGL2?i.deleteVertexArray(W):s.deleteVertexArrayOES(W)}function x(W,X,te){let oe=te.wireframe===!0,ue=a[W.id];ue===void 0&&(ue={},a[W.id]=ue);let fe=ue[X.id];fe===void 0&&(fe={},ue[X.id]=fe);let xe=fe[oe];return xe===void 0&&(xe=y(m()),fe[oe]=xe),xe}function y(W){let X=[],te=[],oe=[];for(let ue=0;ue<r;ue++)X[ue]=0,te[ue]=0,oe[ue]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:X,enabledAttributes:te,attributeDivisors:oe,object:W,attributes:{},index:null}}function g(W,X,te,oe){let ue=h.attributes,fe=X.attributes,xe=0,Te=te.getAttributes();for(let Xe in Te)if(Te[Xe].location>=0){let ve=ue[Xe],Le=fe[Xe];if(Le===void 0&&(Xe==="instanceMatrix"&&W.instanceMatrix&&(Le=W.instanceMatrix),Xe==="instanceColor"&&W.instanceColor&&(Le=W.instanceColor)),ve===void 0||ve.attribute!==Le||Le&&ve.data!==Le.data)return!0;xe++}return h.attributesNum!==xe||h.index!==oe}function E(W,X,te,oe){let ue={},fe=X.attributes,xe=0,Te=te.getAttributes();for(let Xe in Te)if(Te[Xe].location>=0){let ve=fe[Xe];ve===void 0&&(Xe==="instanceMatrix"&&W.instanceMatrix&&(ve=W.instanceMatrix),Xe==="instanceColor"&&W.instanceColor&&(ve=W.instanceColor));let Le={};Le.attribute=ve,ve&&ve.data&&(Le.data=ve.data),ue[Xe]=Le,xe++}h.attributes=ue,h.attributesNum=xe,h.index=oe}function S(){let W=h.newAttributes;for(let X=0,te=W.length;X<te;X++)W[X]=0}function P(W){k(W,0)}function k(W,X){let te=h.newAttributes,oe=h.enabledAttributes,ue=h.attributeDivisors;te[W]=1,oe[W]===0&&(i.enableVertexAttribArray(W),oe[W]=1),ue[W]!==X&&((n.isWebGL2?i:e.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](W,X),ue[W]=X)}function D(){let W=h.newAttributes,X=h.enabledAttributes;for(let te=0,oe=X.length;te<oe;te++)X[te]!==W[te]&&(i.disableVertexAttribArray(te),X[te]=0)}function A(W,X,te,oe,ue,fe,xe){xe===!0?i.vertexAttribIPointer(W,X,te,ue,fe):i.vertexAttribPointer(W,X,te,oe,ue,fe)}function G(W,X,te,oe){if(n.isWebGL2===!1&&(W.isInstancedMesh||oe.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;S();let ue=oe.attributes,fe=te.getAttributes(),xe=X.defaultAttributeValues;for(let Te in fe){let Xe=fe[Te];if(Xe.location>=0){let se=ue[Te];if(se===void 0&&(Te==="instanceMatrix"&&W.instanceMatrix&&(se=W.instanceMatrix),Te==="instanceColor"&&W.instanceColor&&(se=W.instanceColor)),se!==void 0){let ve=se.normalized,Le=se.itemSize,Je=t.get(se);if(Je===void 0)continue;let Qe=Je.buffer,Ye=Je.type,_t=Je.bytesPerElement,dt=n.isWebGL2===!0&&(Ye===i.INT||Ye===i.UNSIGNED_INT||se.gpuType===_p);if(se.isInterleavedBufferAttribute){let wt=se.data,ne=wt.stride,an=se.offset;if(wt.isInstancedInterleavedBuffer){for(let je=0;je<Xe.locationSize;je++)k(Xe.location+je,wt.meshPerAttribute);W.isInstancedMesh!==!0&&oe._maxInstanceCount===void 0&&(oe._maxInstanceCount=wt.meshPerAttribute*wt.count)}else for(let je=0;je<Xe.locationSize;je++)P(Xe.location+je);i.bindBuffer(i.ARRAY_BUFFER,Qe);for(let je=0;je<Xe.locationSize;je++)A(Xe.location+je,Le/Xe.locationSize,Ye,ve,ne*_t,(an+Le/Xe.locationSize*je)*_t,dt)}else{if(se.isInstancedBufferAttribute){for(let wt=0;wt<Xe.locationSize;wt++)k(Xe.location+wt,se.meshPerAttribute);W.isInstancedMesh!==!0&&oe._maxInstanceCount===void 0&&(oe._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let wt=0;wt<Xe.locationSize;wt++)P(Xe.location+wt);i.bindBuffer(i.ARRAY_BUFFER,Qe);for(let wt=0;wt<Xe.locationSize;wt++)A(Xe.location+wt,Le/Xe.locationSize,Ye,ve,Le*_t,Le/Xe.locationSize*wt*_t,dt)}}else if(xe!==void 0){let ve=xe[Te];if(ve!==void 0)switch(ve.length){case 2:i.vertexAttrib2fv(Xe.location,ve);break;case 3:i.vertexAttrib3fv(Xe.location,ve);break;case 4:i.vertexAttrib4fv(Xe.location,ve);break;default:i.vertexAttrib1fv(Xe.location,ve)}}}}D()}function C(){ce();for(let W in a){let X=a[W];for(let te in X){let oe=X[te];for(let ue in oe)M(oe[ue].object),delete oe[ue];delete X[te]}delete a[W]}}function L(W){if(a[W.id]===void 0)return;let X=a[W.id];for(let te in X){let oe=X[te];for(let ue in oe)M(oe[ue].object),delete oe[ue];delete X[te]}delete a[W.id]}function Z(W){for(let X in a){let te=a[X];if(te[W.id]===void 0)continue;let oe=te[W.id];for(let ue in oe)M(oe[ue].object),delete oe[ue];delete te[W.id]}}function ce(){Ae(),f=!0,h!==u&&(h=u,v(h.object))}function Ae(){u.geometry=null,u.program=null,u.wireframe=!1}return{setup:d,reset:ce,resetDefaultState:Ae,dispose:C,releaseStatesOfGeometry:L,releaseStatesOfProgram:Z,initAttributes:S,enableAttribute:P,disableUnusedAttributes:D}}function cb(i,e,t,n){let r=n.isWebGL2,s;function o(f){s=f}function a(f,d){i.drawArrays(s,f,d),t.update(d,s,1)}function u(f,d,m){if(m===0)return;let v,M;if(r)v=i,M="drawArraysInstanced";else if(v=e.get("ANGLE_instanced_arrays"),M="drawArraysInstancedANGLE",v===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}v[M](s,f,d,m),t.update(d,s,m)}function h(f,d,m){if(m===0)return;let v=e.get("WEBGL_multi_draw");if(v===null)for(let M=0;M<m;M++)this.render(f[M],d[M]);else{v.multiDrawArraysWEBGL(s,f,0,d,0,m);let M=0;for(let x=0;x<m;x++)M+=d[x];t.update(M,s,1)}}this.setMode=o,this.render=a,this.renderInstances=u,this.renderMultiDraw=h}function lb(i,e,t){let n;function r(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){let A=e.get("EXT_texture_filter_anisotropic");n=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function s(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=typeof WebGL2RenderingContext<"u"&&i.constructor.name==="WebGL2RenderingContext",a=t.precision!==void 0?t.precision:"highp",u=s(a);u!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",u,"instead."),a=u);let h=o||e.has("WEBGL_draw_buffers"),f=t.logarithmicDepthBuffer===!0,d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),M=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),x=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),g=i.getParameter(i.MAX_VARYING_VECTORS),E=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=m>0,P=o||e.has("OES_texture_float"),k=S&&P,D=o?i.getParameter(i.MAX_SAMPLES):0;return{isWebGL2:o,drawBuffers:h,getMaxAnisotropy:r,getMaxPrecision:s,precision:a,logarithmicDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:M,maxAttributes:x,maxVertexUniforms:y,maxVaryings:g,maxFragmentUniforms:E,vertexTextures:S,floatFragmentTextures:P,floatVertexTextures:k,maxSamples:D}}function ub(i){let e=this,t=null,n=0,r=!1,s=!1,o=new hi,a=new Ct,u={value:null,needsUpdate:!1};this.uniform=u,this.numPlanes=0,this.numIntersection=0,this.init=function(d,m){let v=d.length!==0||m||n!==0||r;return r=m,n=d.length,v},this.beginShadows=function(){s=!0,f(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,m){t=f(d,m,0)},this.setState=function(d,m,v){let M=d.clippingPlanes,x=d.clipIntersection,y=d.clipShadows,g=i.get(d);if(!r||M===null||M.length===0||s&&!y)s?f(null):h();else{let E=s?0:n,S=E*4,P=g.clippingState||null;u.value=P,P=f(M,m,S,v);for(let k=0;k!==S;++k)P[k]=t[k];g.clippingState=P,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=E}};function h(){u.value!==t&&(u.value=t,u.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function f(d,m,v,M){let x=d!==null?d.length:0,y=null;if(x!==0){if(y=u.value,M!==!0||y===null){let g=v+x*4,E=m.matrixWorldInverse;a.getNormalMatrix(E),(y===null||y.length<g)&&(y=new Float32Array(g));for(let S=0,P=v;S!==x;++S,P+=4)o.copy(d[S]).applyMatrix4(E,a),o.normal.toArray(y,P),y[P+3]=o.constant}u.value=y,u.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,y}}function hb(i){let e=new WeakMap;function t(o,a){return a===au?o.mapping=ws:a===cu&&(o.mapping=Es),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===au||a===cu)if(e.has(o)){let u=e.get(o).texture;return t(u,o.mapping)}else{let u=o.image;if(u&&u.height>0){let h=new mu(u.height/2);return h.fromEquirectangularTexture(i,o),e.set(o,h),o.addEventListener("dispose",r),t(h.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let u=e.get(a);u!==void 0&&(e.delete(a),u.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}var xi=class extends ec{constructor(e=-1,t=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,o=n+e,a=r+t,u=r-t;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=h*this.view.offsetX,o=s+h*this.view.width,a-=f*this.view.offsetY,u=a-f*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,u,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},_s=4,Td=[.125,.215,.35,.446,.526,.582],Or=20,Yl=new xi,Rd=new rt,jl=null,Zl=0,Jl=0,Dr=(1+Math.sqrt(5))/2,ds=1/Dr,Cd=[new V(1,1,1),new V(-1,1,1),new V(1,1,-1),new V(-1,1,-1),new V(0,Dr,ds),new V(0,Dr,-ds),new V(ds,0,Dr),new V(-ds,0,Dr),new V(Dr,ds,0),new V(-Dr,ds,0)],nc=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100){jl=this._renderer.getRenderTarget(),Zl=this._renderer.getActiveCubeFace(),Jl=this._renderer.getActiveMipmapLevel(),this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,r,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ld(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Id(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(jl,Zl,Jl),e.scissorTest=!1,Ia(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ws||e.mapping===Es?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),jl=this._renderer.getRenderTarget(),Zl=this._renderer.getActiveCubeFace(),Jl=this._renderer.getActiveMipmapLevel();let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Ln,minFilter:Ln,generateMipmaps:!1,type:To,format:Zn,colorSpace:mn,depthBuffer:!1},r=Pd(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Pd(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=fb(s)),this._blurMaterial=db(s,e,t)}return r}_compileMaterial(e){let t=new Zt(this._lodPlanes[0],e);this._renderer.compile(t,Yl)}_sceneToCubeUV(e,t,n,r){let a=new Mn(90,1,t,n),u=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,d=f.autoClear,m=f.toneMapping;f.getClearColor(Rd),f.toneMapping=ir,f.autoClear=!1;let v=new Dn({name:"PMREM.Background",side:Un,depthWrite:!1,depthTest:!1}),M=new Zt(new Ui,v),x=!1,y=e.background;y?y.isColor&&(v.color.copy(y),e.background=null,x=!0):(v.color.copy(Rd),x=!0);for(let g=0;g<6;g++){let E=g%3;E===0?(a.up.set(0,u[g],0),a.lookAt(h[g],0,0)):E===1?(a.up.set(0,0,u[g]),a.lookAt(0,h[g],0)):(a.up.set(0,u[g],0),a.lookAt(0,0,h[g]));let S=this._cubeSize;Ia(r,E*S,g>2?S:0,S,S),f.setRenderTarget(r),x&&f.render(M,a),f.render(e,a)}M.geometry.dispose(),M.material.dispose(),f.toneMapping=m,f.autoClear=d,e.background=y}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===ws||e.mapping===Es;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ld()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Id());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new Zt(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;let u=this._cubeSize;Ia(t,0,0,3*u,2*u),n.setRenderTarget(t),n.render(o,Yl)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;for(let r=1;r<this._lodPlanes.length;r++){let s=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Cd[(r-1)%Cd.length];this._blur(e,r-1,r,s,o)}t.autoClear=n}_blur(e,t,n,r,s){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,r,"latitudinal",s),this._halfBlur(o,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,o,a){let u=this._renderer,h=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let f=3,d=new Zt(this._lodPlanes[r],h),m=h.uniforms,v=this._sizeLods[n]-1,M=isFinite(s)?Math.PI/(2*v):2*Math.PI/(2*Or-1),x=s/M,y=isFinite(s)?1+Math.floor(f*x):Or;y>Or&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${y} samples when the maximum is set to ${Or}`);let g=[],E=0;for(let A=0;A<Or;++A){let G=A/x,C=Math.exp(-G*G/2);g.push(C),A===0?E+=C:A<y&&(E+=2*C)}for(let A=0;A<g.length;A++)g[A]=g[A]/E;m.envMap.value=e.texture,m.samples.value=y,m.weights.value=g,m.latitudinal.value=o==="latitudinal",a&&(m.poleAxis.value=a);let{_lodMax:S}=this;m.dTheta.value=M,m.mipInt.value=S-n;let P=this._sizeLods[r],k=3*P*(r>S-_s?r-S+_s:0),D=4*(this._cubeSize-P);Ia(t,k,D,3*P,2*P),u.setRenderTarget(t),u.render(d,Yl)}};function fb(i){let e=[],t=[],n=[],r=i,s=i-_s+1+Td.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);t.push(a);let u=1/a;o>i-_s?u=Td[o-i+_s-1]:o===0&&(u=0),n.push(u);let h=1/(a-2),f=-h,d=1+h,m=[f,f,d,f,d,d,f,f,d,d,f,d],v=6,M=6,x=3,y=2,g=1,E=new Float32Array(x*M*v),S=new Float32Array(y*M*v),P=new Float32Array(g*M*v);for(let D=0;D<v;D++){let A=D%3*2/3-1,G=D>2?0:-1,C=[A,G,0,A+2/3,G,0,A+2/3,G+1,0,A,G,0,A+2/3,G+1,0,A,G+1,0];E.set(C,x*M*D),S.set(m,y*M*D);let L=[D,D,D,D,D,D];P.set(L,g*M*D)}let k=new _n;k.setAttribute("position",new pn(E,x)),k.setAttribute("uv",new pn(S,y)),k.setAttribute("faceIndex",new pn(P,g)),e.push(k),r>_s&&r--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Pd(i,e,t){let n=new Oi(i,e,t);return n.texture.mapping=xc,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ia(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function db(i,e,t){let n=new Float32Array(Or),r=new V(0,1,0);return new Fi({name:"SphericalGaussianBlur",defines:{n:Or,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:qu(),fragmentShader:`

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
		`,blending:nr,depthTest:!1,depthWrite:!1})}function Id(){return new Fi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:qu(),fragmentShader:`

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
		`,blending:nr,depthTest:!1,depthWrite:!1})}function Ld(){return new Fi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:qu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:nr,depthTest:!1,depthWrite:!1})}function qu(){return`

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
	`}function pb(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let u=a.mapping,h=u===au||u===cu,f=u===ws||u===Es;if(h||f)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let d=e.get(a);return t===null&&(t=new nc(i)),d=h?t.fromEquirectangular(a,d):t.fromCubemap(a,d),e.set(a,d),d.texture}else{if(e.has(a))return e.get(a).texture;{let d=a.image;if(h&&d&&d.height>0||f&&d&&r(d)){t===null&&(t=new nc(i));let m=h?t.fromEquirectangular(a):t.fromCubemap(a);return e.set(a,m),a.addEventListener("dispose",s),m.texture}else return null}}}return a}function r(a){let u=0,h=6;for(let f=0;f<h;f++)a[f]!==void 0&&u++;return u===h}function s(a){let u=a.target;u.removeEventListener("dispose",s);let h=e.get(u);h!==void 0&&(e.delete(u),h.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function mb(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(n){n.isWebGL2?(t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance")):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(n){let r=t(n);return r===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function gb(i,e,t,n){let r={},s=new WeakMap;function o(d){let m=d.target;m.index!==null&&e.remove(m.index);for(let M in m.attributes)e.remove(m.attributes[M]);for(let M in m.morphAttributes){let x=m.morphAttributes[M];for(let y=0,g=x.length;y<g;y++)e.remove(x[y])}m.removeEventListener("dispose",o),delete r[m.id];let v=s.get(m);v&&(e.remove(v),s.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function a(d,m){return r[m.id]===!0||(m.addEventListener("dispose",o),r[m.id]=!0,t.memory.geometries++),m}function u(d){let m=d.attributes;for(let M in m)e.update(m[M],i.ARRAY_BUFFER);let v=d.morphAttributes;for(let M in v){let x=v[M];for(let y=0,g=x.length;y<g;y++)e.update(x[y],i.ARRAY_BUFFER)}}function h(d){let m=[],v=d.index,M=d.attributes.position,x=0;if(v!==null){let E=v.array;x=v.version;for(let S=0,P=E.length;S<P;S+=3){let k=E[S+0],D=E[S+1],A=E[S+2];m.push(k,D,D,A,A,k)}}else if(M!==void 0){let E=M.array;x=M.version;for(let S=0,P=E.length/3-1;S<P;S+=3){let k=S+0,D=S+1,A=S+2;m.push(k,D,D,A,A,k)}}else return;let y=new(Pp(m)?Qa:$a)(m,1);y.version=x;let g=s.get(d);g&&e.remove(g),s.set(d,y)}function f(d){let m=s.get(d);if(m){let v=d.index;v!==null&&m.version<v.version&&h(d)}else h(d);return s.get(d)}return{get:a,update:u,getWireframeAttribute:f}}function vb(i,e,t,n){let r=n.isWebGL2,s;function o(v){s=v}let a,u;function h(v){a=v.type,u=v.bytesPerElement}function f(v,M){i.drawElements(s,M,a,v*u),t.update(M,s,1)}function d(v,M,x){if(x===0)return;let y,g;if(r)y=i,g="drawElementsInstanced";else if(y=e.get("ANGLE_instanced_arrays"),g="drawElementsInstancedANGLE",y===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}y[g](s,M,a,v*u,x),t.update(M,s,x)}function m(v,M,x){if(x===0)return;let y=e.get("WEBGL_multi_draw");if(y===null)for(let g=0;g<x;g++)this.render(v[g]/u,M[g]);else{y.multiDrawElementsWEBGL(s,M,0,a,v,0,x);let g=0;for(let E=0;E<x;E++)g+=M[E];t.update(g,s,1)}}this.setMode=o,this.setIndex=h,this.render=f,this.renderInstances=d,this.renderMultiDraw=m}function yb(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(s/3);break;case i.LINES:t.lines+=a*(s/2);break;case i.LINE_STRIP:t.lines+=a*(s-1);break;case i.LINE_LOOP:t.lines+=a*s;break;case i.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function _b(i,e){return i[0]-e[0]}function xb(i,e){return Math.abs(e[1])-Math.abs(i[1])}function bb(i,e,t){let n={},r=new Float32Array(8),s=new WeakMap,o=new Kt,a=[];for(let h=0;h<8;h++)a[h]=[h,0];function u(h,f,d){let m=h.morphTargetInfluences;if(e.isWebGL2===!0){let v=f.morphAttributes.position||f.morphAttributes.normal||f.morphAttributes.color,M=v!==void 0?v.length:0,x=s.get(f);if(x===void 0||x.count!==M){let W=function(){ce.dispose(),s.delete(f),f.removeEventListener("dispose",W)};x!==void 0&&x.texture.dispose();let E=f.morphAttributes.position!==void 0,S=f.morphAttributes.normal!==void 0,P=f.morphAttributes.color!==void 0,k=f.morphAttributes.position||[],D=f.morphAttributes.normal||[],A=f.morphAttributes.color||[],G=0;E===!0&&(G=1),S===!0&&(G=2),P===!0&&(G=3);let C=f.attributes.position.count*G,L=1;C>e.maxTextureSize&&(L=Math.ceil(C/e.maxTextureSize),C=e.maxTextureSize);let Z=new Float32Array(C*L*4*M),ce=new Za(Z,C,L,M);ce.type=Di,ce.needsUpdate=!0;let Ae=G*4;for(let X=0;X<M;X++){let te=k[X],oe=D[X],ue=A[X],fe=C*L*4*X;for(let xe=0;xe<te.count;xe++){let Te=xe*Ae;E===!0&&(o.fromBufferAttribute(te,xe),Z[fe+Te+0]=o.x,Z[fe+Te+1]=o.y,Z[fe+Te+2]=o.z,Z[fe+Te+3]=0),S===!0&&(o.fromBufferAttribute(oe,xe),Z[fe+Te+4]=o.x,Z[fe+Te+5]=o.y,Z[fe+Te+6]=o.z,Z[fe+Te+7]=0),P===!0&&(o.fromBufferAttribute(ue,xe),Z[fe+Te+8]=o.x,Z[fe+Te+9]=o.y,Z[fe+Te+10]=o.z,Z[fe+Te+11]=ue.itemSize===4?o.w:1)}}x={count:M,texture:ce,size:new yt(C,L)},s.set(f,x),f.addEventListener("dispose",W)}let y=0;for(let E=0;E<m.length;E++)y+=m[E];let g=f.morphTargetsRelative?1:1-y;d.getUniforms().setValue(i,"morphTargetBaseInfluence",g),d.getUniforms().setValue(i,"morphTargetInfluences",m),d.getUniforms().setValue(i,"morphTargetsTexture",x.texture,t),d.getUniforms().setValue(i,"morphTargetsTextureSize",x.size)}else{let v=m===void 0?0:m.length,M=n[f.id];if(M===void 0||M.length!==v){M=[];for(let S=0;S<v;S++)M[S]=[S,0];n[f.id]=M}for(let S=0;S<v;S++){let P=M[S];P[0]=S,P[1]=m[S]}M.sort(xb);for(let S=0;S<8;S++)S<v&&M[S][1]?(a[S][0]=M[S][0],a[S][1]=M[S][1]):(a[S][0]=Number.MAX_SAFE_INTEGER,a[S][1]=0);a.sort(_b);let x=f.morphAttributes.position,y=f.morphAttributes.normal,g=0;for(let S=0;S<8;S++){let P=a[S],k=P[0],D=P[1];k!==Number.MAX_SAFE_INTEGER&&D?(x&&f.getAttribute("morphTarget"+S)!==x[k]&&f.setAttribute("morphTarget"+S,x[k]),y&&f.getAttribute("morphNormal"+S)!==y[k]&&f.setAttribute("morphNormal"+S,y[k]),r[S]=D,g+=D):(x&&f.hasAttribute("morphTarget"+S)===!0&&f.deleteAttribute("morphTarget"+S),y&&f.hasAttribute("morphNormal"+S)===!0&&f.deleteAttribute("morphNormal"+S),r[S]=0)}let E=f.morphTargetsRelative?1:1-g;d.getUniforms().setValue(i,"morphTargetBaseInfluence",E),d.getUniforms().setValue(i,"morphTargetInfluences",r)}}return{update:u}}function Mb(i,e,t,n){let r=new WeakMap;function s(u){let h=n.render.frame,f=u.geometry,d=e.get(u,f);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),u.isInstancedMesh&&(u.hasEventListener("dispose",a)===!1&&u.addEventListener("dispose",a),r.get(u)!==h&&(t.update(u.instanceMatrix,i.ARRAY_BUFFER),u.instanceColor!==null&&t.update(u.instanceColor,i.ARRAY_BUFFER),r.set(u,h))),u.isSkinnedMesh){let m=u.skeleton;r.get(m)!==h&&(m.update(),r.set(m,h))}return d}function o(){r=new WeakMap}function a(u){let h=u.target;h.removeEventListener("dispose",a),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:s,dispose:o}}var ic=class extends Sn{constructor(e,t,n,r,s,o,a,u,h,f){if(f=f!==void 0?f:Br,f!==Br&&f!==As)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&f===Br&&(n=er),n===void 0&&f===As&&(n=Fr),super(null,r,s,o,a,u,f,n,h),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:dn,this.minFilter=u!==void 0?u:dn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Np=new Sn,Op=new ic(1,1);Op.compareFunction=Cp;var Up=new Za,Fp=new du,Bp=new tc,Dd=[],Nd=[],Od=new Float32Array(16),Ud=new Float32Array(9),Fd=new Float32Array(4);function ks(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=Dd[r];if(s===void 0&&(s=new Float32Array(r),Dd[r]=s),e!==0){n.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(s,a)}return s}function gn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function vn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function wc(i,e){let t=Nd[e];t===void 0&&(t=new Int32Array(e),Nd[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Sb(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function wb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(gn(t,e))return;i.uniform2fv(this.addr,e),vn(t,e)}}function Eb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(gn(t,e))return;i.uniform3fv(this.addr,e),vn(t,e)}}function Ab(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(gn(t,e))return;i.uniform4fv(this.addr,e),vn(t,e)}}function Tb(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(gn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),vn(t,e)}else{if(gn(t,n))return;Fd.set(n),i.uniformMatrix2fv(this.addr,!1,Fd),vn(t,n)}}function Rb(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(gn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),vn(t,e)}else{if(gn(t,n))return;Ud.set(n),i.uniformMatrix3fv(this.addr,!1,Ud),vn(t,n)}}function Cb(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(gn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),vn(t,e)}else{if(gn(t,n))return;Od.set(n),i.uniformMatrix4fv(this.addr,!1,Od),vn(t,n)}}function Pb(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Ib(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(gn(t,e))return;i.uniform2iv(this.addr,e),vn(t,e)}}function Lb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(gn(t,e))return;i.uniform3iv(this.addr,e),vn(t,e)}}function Db(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(gn(t,e))return;i.uniform4iv(this.addr,e),vn(t,e)}}function Nb(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Ob(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(gn(t,e))return;i.uniform2uiv(this.addr,e),vn(t,e)}}function Ub(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(gn(t,e))return;i.uniform3uiv(this.addr,e),vn(t,e)}}function Fb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(gn(t,e))return;i.uniform4uiv(this.addr,e),vn(t,e)}}function Bb(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s=this.type===i.SAMPLER_2D_SHADOW?Op:Np;t.setTexture2D(e||s,r)}function kb(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||Fp,r)}function zb(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||Bp,r)}function Hb(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||Up,r)}function Vb(i){switch(i){case 5126:return Sb;case 35664:return wb;case 35665:return Eb;case 35666:return Ab;case 35674:return Tb;case 35675:return Rb;case 35676:return Cb;case 5124:case 35670:return Pb;case 35667:case 35671:return Ib;case 35668:case 35672:return Lb;case 35669:case 35673:return Db;case 5125:return Nb;case 36294:return Ob;case 36295:return Ub;case 36296:return Fb;case 35678:case 36198:case 36298:case 36306:case 35682:return Bb;case 35679:case 36299:case 36307:return kb;case 35680:case 36300:case 36308:case 36293:return zb;case 36289:case 36303:case 36311:case 36292:return Hb}}function Gb(i,e){i.uniform1fv(this.addr,e)}function Wb(i,e){let t=ks(e,this.size,2);i.uniform2fv(this.addr,t)}function Xb(i,e){let t=ks(e,this.size,3);i.uniform3fv(this.addr,t)}function qb(i,e){let t=ks(e,this.size,4);i.uniform4fv(this.addr,t)}function Kb(i,e){let t=ks(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Yb(i,e){let t=ks(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function jb(i,e){let t=ks(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Zb(i,e){i.uniform1iv(this.addr,e)}function Jb(i,e){i.uniform2iv(this.addr,e)}function $b(i,e){i.uniform3iv(this.addr,e)}function Qb(i,e){i.uniform4iv(this.addr,e)}function eM(i,e){i.uniform1uiv(this.addr,e)}function tM(i,e){i.uniform2uiv(this.addr,e)}function nM(i,e){i.uniform3uiv(this.addr,e)}function iM(i,e){i.uniform4uiv(this.addr,e)}function rM(i,e,t){let n=this.cache,r=e.length,s=wc(t,r);gn(n,s)||(i.uniform1iv(this.addr,s),vn(n,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||Np,s[o])}function sM(i,e,t){let n=this.cache,r=e.length,s=wc(t,r);gn(n,s)||(i.uniform1iv(this.addr,s),vn(n,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||Fp,s[o])}function oM(i,e,t){let n=this.cache,r=e.length,s=wc(t,r);gn(n,s)||(i.uniform1iv(this.addr,s),vn(n,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||Bp,s[o])}function aM(i,e,t){let n=this.cache,r=e.length,s=wc(t,r);gn(n,s)||(i.uniform1iv(this.addr,s),vn(n,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||Up,s[o])}function cM(i){switch(i){case 5126:return Gb;case 35664:return Wb;case 35665:return Xb;case 35666:return qb;case 35674:return Kb;case 35675:return Yb;case 35676:return jb;case 5124:case 35670:return Zb;case 35667:case 35671:return Jb;case 35668:case 35672:return $b;case 35669:case 35673:return Qb;case 5125:return eM;case 36294:return tM;case 36295:return nM;case 36296:return iM;case 35678:case 36198:case 36298:case 36306:case 35682:return rM;case 35679:case 36299:case 36307:return sM;case 35680:case 36300:case 36308:case 36293:return oM;case 36289:case 36303:case 36311:case 36292:return aM}}var gu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Vb(t.type)}},vu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=cM(t.type)}},yu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],n)}}},$l=/(\w+)(\])?(\[|\.)?/g;function Bd(i,e){i.seq.push(e),i.map[e.id]=e}function lM(i,e,t){let n=i.name,r=n.length;for($l.lastIndex=0;;){let s=$l.exec(n),o=$l.lastIndex,a=s[1],u=s[2]==="]",h=s[3];if(u&&(a=a|0),h===void 0||h==="["&&o+2===r){Bd(t,h===void 0?new gu(a,i,e):new vu(a,i,e));break}else{let d=t.map[a];d===void 0&&(d=new yu(a),Bd(t,d)),t=d}}}var Ss=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);lM(s,o,this)}}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],u=n[a.id];u.needsUpdate!==!1&&a.setValue(e,u.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&n.push(o)}return n}};function kd(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var uM=37297,hM=0;function fM(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}function dM(i){let e=Gt.getPrimaries(Gt.workingColorSpace),t=Gt.getPrimaries(i),n;switch(e===t?n="":e===Xa&&t===Wa?n="LinearDisplayP3ToLinearSRGB":e===Wa&&t===Xa&&(n="LinearSRGBToLinearDisplayP3"),i){case mn:case Mc:return[n,"LinearTransferOETF"];case rn:case Wu:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function zd(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=i.getShaderInfoLog(e).trim();if(n&&r==="")return"";let s=/ERROR: 0:(\d+)/.exec(r);if(s){let o=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+fM(i.getShaderSource(e),o)}else return r}function pM(i,e){let t=dM(e);return`vec4 ${i}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function mM(i,e){let t;switch(e){case _v:t="Linear";break;case xv:t="Reinhard";break;case bv:t="OptimizedCineon";break;case Mv:t="ACESFilmic";break;case wv:t="AgX";break;case Sv:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function gM(i){return[i.extensionDerivatives||i.envMapCubeUVHeight||i.bumpMap||i.normalMapTangentSpace||i.clearcoatNormalMap||i.flatShading||i.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(i.extensionFragDepth||i.logarithmicDepthBuffer)&&i.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",i.extensionDrawBuffers&&i.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(i.extensionShaderTextureLOD||i.envMap||i.transmission)&&i.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(xs).join(`
`)}function vM(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(xs).join(`
`)}function yM(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function _M(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(e,r),o=s.name,a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function xs(i){return i!==""}function Hd(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Vd(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var xM=/^[ \t]*#include +<([\w\d./]+)>/gm;function _u(i){return i.replace(xM,MM)}var bM=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function MM(i,e){let t=At[e];if(t===void 0){let n=bM.get(e);if(n!==void 0)t=At[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return _u(t)}var SM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Gd(i){return i.replace(SM,wM)}function wM(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Wd(i){let e="precision "+i.precision+` float;
precision `+i.precision+" int;";return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function EM(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===gp?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Hu?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Li&&(e="SHADOWMAP_TYPE_VSM"),e}function AM(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ws:case Es:e="ENVMAP_TYPE_CUBE";break;case xc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function TM(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Es:e="ENVMAP_MODE_REFRACTION";break}return e}function RM(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case vp:e="ENVMAP_BLENDING_MULTIPLY";break;case vv:e="ENVMAP_BLENDING_MIX";break;case yv:e="ENVMAP_BLENDING_ADD";break}return e}function CM(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function PM(i,e,t,n){let r=i.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,u=EM(t),h=AM(t),f=TM(t),d=RM(t),m=CM(t),v=t.isWebGL2?"":gM(t),M=vM(t),x=yM(s),y=r.createProgram(),g,E,S=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(xs).join(`
`),g.length>0&&(g+=`
`),E=[v,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(xs).join(`
`),E.length>0&&(E+=`
`)):(g=[Wd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+u:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(xs).join(`
`),E=[v,Wd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",t.envMap?"#define "+d:"",m?"#define CUBEUV_TEXEL_WIDTH "+m.texelWidth:"",m?"#define CUBEUV_TEXEL_HEIGHT "+m.texelHeight:"",m?"#define CUBEUV_MAX_MIP "+m.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+u:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ir?"#define TONE_MAPPING":"",t.toneMapping!==ir?At.tonemapping_pars_fragment:"",t.toneMapping!==ir?mM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",At.colorspace_pars_fragment,pM("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(xs).join(`
`)),o=_u(o),o=Hd(o,t),o=Vd(o,t),a=_u(a),a=Hd(a,t),a=Vd(a,t),o=Gd(o),a=Gd(a),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,g=[M,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,E=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===ld?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ld?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+E);let P=S+g+o,k=S+E+a,D=kd(r,r.VERTEX_SHADER,P),A=kd(r,r.FRAGMENT_SHADER,k);r.attachShader(y,D),r.attachShader(y,A),t.index0AttributeName!==void 0?r.bindAttribLocation(y,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(y,0,"position"),r.linkProgram(y);function G(ce){if(i.debug.checkShaderErrors){let Ae=r.getProgramInfoLog(y).trim(),W=r.getShaderInfoLog(D).trim(),X=r.getShaderInfoLog(A).trim(),te=!0,oe=!0;if(r.getProgramParameter(y,r.LINK_STATUS)===!1)if(te=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,y,D,A);else{let ue=zd(r,D,"vertex"),fe=zd(r,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(y,r.VALIDATE_STATUS)+`

Program Info Log: `+Ae+`
`+ue+`
`+fe)}else Ae!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Ae):(W===""||X==="")&&(oe=!1);oe&&(ce.diagnostics={runnable:te,programLog:Ae,vertexShader:{log:W,prefix:g},fragmentShader:{log:X,prefix:E}})}r.deleteShader(D),r.deleteShader(A),C=new Ss(r,y),L=_M(r,y)}let C;this.getUniforms=function(){return C===void 0&&G(this),C};let L;this.getAttributes=function(){return L===void 0&&G(this),L};let Z=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return Z===!1&&(Z=r.getProgramParameter(y,uM)),Z},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=hM++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=D,this.fragmentShader=A,this}var IM=0,xu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new bu(e),t.set(e,n)),n}},bu=class{constructor(e){this.id=IM++,this.code=e,this.usedTimes=0}};function LM(i,e,t,n,r,s,o){let a=new Co,u=new xu,h=[],f=r.isWebGL2,d=r.logarithmicDepthBuffer,m=r.vertexTextures,v=r.precision,M={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(C){return C===0?"uv":`uv${C}`}function y(C,L,Z,ce,Ae){let W=ce.fog,X=Ae.geometry,te=C.isMeshStandardMaterial?ce.environment:null,oe=(C.isMeshStandardMaterial?t:e).get(C.envMap||te),ue=oe&&oe.mapping===xc?oe.image.height:null,fe=M[C.type];C.precision!==null&&(v=r.getMaxPrecision(C.precision),v!==C.precision&&console.warn("THREE.WebGLProgram.getParameters:",C.precision,"not supported, using",v,"instead."));let xe=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Te=xe!==void 0?xe.length:0,Xe=0;X.morphAttributes.position!==void 0&&(Xe=1),X.morphAttributes.normal!==void 0&&(Xe=2),X.morphAttributes.color!==void 0&&(Xe=3);let se,ve,Le,Je;if(fe){let He=vi[fe];se=He.vertexShader,ve=He.fragmentShader}else se=C.vertexShader,ve=C.fragmentShader,u.update(C),Le=u.getVertexShaderID(C),Je=u.getFragmentShaderID(C);let Qe=i.getRenderTarget(),Ye=Ae.isInstancedMesh===!0,_t=Ae.isBatchedMesh===!0,dt=!!C.map,wt=!!C.matcap,ne=!!oe,an=!!C.aoMap,je=!!C.lightMap,ft=!!C.bumpMap,Ze=!!C.normalMap,Pe=!!C.displacementMap,Mt=!!C.emissiveMap,B=!!C.metalnessMap,I=!!C.roughnessMap,j=C.anisotropy>0,be=C.clearcoat>0,Ee=C.iridescence>0,we=C.sheen>0,et=C.transmission>0,ze=j&&!!C.anisotropyMap,qe=be&&!!C.clearcoatMap,lt=be&&!!C.clearcoatNormalMap,mt=be&&!!C.clearcoatRoughnessMap,_e=Ee&&!!C.iridescenceMap,Pt=Ee&&!!C.iridescenceThicknessMap,St=we&&!!C.sheenColorMap,pt=we&&!!C.sheenRoughnessMap,it=!!C.specularMap,Ke=!!C.specularColorMap,ot=!!C.specularIntensityMap,Ut=et&&!!C.transmissionMap,Xt=et&&!!C.thicknessMap,gt=!!C.gradientMap,Ce=!!C.alphaMap,H=C.alphaTest>0,Ie=!!C.alphaHash,De=!!C.extensions,st=!!X.attributes.uv1,$e=!!X.attributes.uv2,kt=!!X.attributes.uv3,zt=ir;return C.toneMapped&&(Qe===null||Qe.isXRRenderTarget===!0)&&(zt=i.toneMapping),{isWebGL2:f,shaderID:fe,shaderType:C.type,shaderName:C.name,vertexShader:se,fragmentShader:ve,defines:C.defines,customVertexShaderID:Le,customFragmentShaderID:Je,isRawShaderMaterial:C.isRawShaderMaterial===!0,glslVersion:C.glslVersion,precision:v,batching:_t,instancing:Ye,instancingColor:Ye&&Ae.instanceColor!==null,supportsVertexTextures:m,outputColorSpace:Qe===null?i.outputColorSpace:Qe.isXRRenderTarget===!0?Qe.texture.colorSpace:mn,map:dt,matcap:wt,envMap:ne,envMapMode:ne&&oe.mapping,envMapCubeUVHeight:ue,aoMap:an,lightMap:je,bumpMap:ft,normalMap:Ze,displacementMap:m&&Pe,emissiveMap:Mt,normalMapObjectSpace:Ze&&C.normalMapType===Fv,normalMapTangentSpace:Ze&&C.normalMapType===Rp,metalnessMap:B,roughnessMap:I,anisotropy:j,anisotropyMap:ze,clearcoat:be,clearcoatMap:qe,clearcoatNormalMap:lt,clearcoatRoughnessMap:mt,iridescence:Ee,iridescenceMap:_e,iridescenceThicknessMap:Pt,sheen:we,sheenColorMap:St,sheenRoughnessMap:pt,specularMap:it,specularColorMap:Ke,specularIntensityMap:ot,transmission:et,transmissionMap:Ut,thicknessMap:Xt,gradientMap:gt,opaque:C.transparent===!1&&C.blending===bs,alphaMap:Ce,alphaTest:H,alphaHash:Ie,combine:C.combine,mapUv:dt&&x(C.map.channel),aoMapUv:an&&x(C.aoMap.channel),lightMapUv:je&&x(C.lightMap.channel),bumpMapUv:ft&&x(C.bumpMap.channel),normalMapUv:Ze&&x(C.normalMap.channel),displacementMapUv:Pe&&x(C.displacementMap.channel),emissiveMapUv:Mt&&x(C.emissiveMap.channel),metalnessMapUv:B&&x(C.metalnessMap.channel),roughnessMapUv:I&&x(C.roughnessMap.channel),anisotropyMapUv:ze&&x(C.anisotropyMap.channel),clearcoatMapUv:qe&&x(C.clearcoatMap.channel),clearcoatNormalMapUv:lt&&x(C.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:mt&&x(C.clearcoatRoughnessMap.channel),iridescenceMapUv:_e&&x(C.iridescenceMap.channel),iridescenceThicknessMapUv:Pt&&x(C.iridescenceThicknessMap.channel),sheenColorMapUv:St&&x(C.sheenColorMap.channel),sheenRoughnessMapUv:pt&&x(C.sheenRoughnessMap.channel),specularMapUv:it&&x(C.specularMap.channel),specularColorMapUv:Ke&&x(C.specularColorMap.channel),specularIntensityMapUv:ot&&x(C.specularIntensityMap.channel),transmissionMapUv:Ut&&x(C.transmissionMap.channel),thicknessMapUv:Xt&&x(C.thicknessMap.channel),alphaMapUv:Ce&&x(C.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(Ze||j),vertexColors:C.vertexColors,vertexAlphas:C.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,vertexUv1s:st,vertexUv2s:$e,vertexUv3s:kt,pointsUvs:Ae.isPoints===!0&&!!X.attributes.uv&&(dt||Ce),fog:!!W,useFog:C.fog===!0,fogExp2:W&&W.isFogExp2,flatShading:C.flatShading===!0,sizeAttenuation:C.sizeAttenuation===!0,logarithmicDepthBuffer:d,skinning:Ae.isSkinnedMesh===!0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:Te,morphTextureStride:Xe,numDirLights:L.directional.length,numPointLights:L.point.length,numSpotLights:L.spot.length,numSpotLightMaps:L.spotLightMap.length,numRectAreaLights:L.rectArea.length,numHemiLights:L.hemi.length,numDirLightShadows:L.directionalShadowMap.length,numPointLightShadows:L.pointShadowMap.length,numSpotLightShadows:L.spotShadowMap.length,numSpotLightShadowsWithMaps:L.numSpotLightShadowsWithMaps,numLightProbes:L.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:C.dithering,shadowMapEnabled:i.shadowMap.enabled&&Z.length>0,shadowMapType:i.shadowMap.type,toneMapping:zt,useLegacyLights:i._useLegacyLights,decodeVideoTexture:dt&&C.map.isVideoTexture===!0&&Gt.getTransfer(C.map.colorSpace)===nn,premultipliedAlpha:C.premultipliedAlpha,doubleSided:C.side===On,flipSided:C.side===Un,useDepthPacking:C.depthPacking>=0,depthPacking:C.depthPacking||0,index0AttributeName:C.index0AttributeName,extensionDerivatives:De&&C.extensions.derivatives===!0,extensionFragDepth:De&&C.extensions.fragDepth===!0,extensionDrawBuffers:De&&C.extensions.drawBuffers===!0,extensionShaderTextureLOD:De&&C.extensions.shaderTextureLOD===!0,extensionClipCullDistance:De&&C.extensions.clipCullDistance&&n.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:f||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:f||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:f||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:C.customProgramCacheKey()}}function g(C){let L=[];if(C.shaderID?L.push(C.shaderID):(L.push(C.customVertexShaderID),L.push(C.customFragmentShaderID)),C.defines!==void 0)for(let Z in C.defines)L.push(Z),L.push(C.defines[Z]);return C.isRawShaderMaterial===!1&&(E(L,C),S(L,C),L.push(i.outputColorSpace)),L.push(C.customProgramCacheKey),L.join()}function E(C,L){C.push(L.precision),C.push(L.outputColorSpace),C.push(L.envMapMode),C.push(L.envMapCubeUVHeight),C.push(L.mapUv),C.push(L.alphaMapUv),C.push(L.lightMapUv),C.push(L.aoMapUv),C.push(L.bumpMapUv),C.push(L.normalMapUv),C.push(L.displacementMapUv),C.push(L.emissiveMapUv),C.push(L.metalnessMapUv),C.push(L.roughnessMapUv),C.push(L.anisotropyMapUv),C.push(L.clearcoatMapUv),C.push(L.clearcoatNormalMapUv),C.push(L.clearcoatRoughnessMapUv),C.push(L.iridescenceMapUv),C.push(L.iridescenceThicknessMapUv),C.push(L.sheenColorMapUv),C.push(L.sheenRoughnessMapUv),C.push(L.specularMapUv),C.push(L.specularColorMapUv),C.push(L.specularIntensityMapUv),C.push(L.transmissionMapUv),C.push(L.thicknessMapUv),C.push(L.combine),C.push(L.fogExp2),C.push(L.sizeAttenuation),C.push(L.morphTargetsCount),C.push(L.morphAttributeCount),C.push(L.numDirLights),C.push(L.numPointLights),C.push(L.numSpotLights),C.push(L.numSpotLightMaps),C.push(L.numHemiLights),C.push(L.numRectAreaLights),C.push(L.numDirLightShadows),C.push(L.numPointLightShadows),C.push(L.numSpotLightShadows),C.push(L.numSpotLightShadowsWithMaps),C.push(L.numLightProbes),C.push(L.shadowMapType),C.push(L.toneMapping),C.push(L.numClippingPlanes),C.push(L.numClipIntersection),C.push(L.depthPacking)}function S(C,L){a.disableAll(),L.isWebGL2&&a.enable(0),L.supportsVertexTextures&&a.enable(1),L.instancing&&a.enable(2),L.instancingColor&&a.enable(3),L.matcap&&a.enable(4),L.envMap&&a.enable(5),L.normalMapObjectSpace&&a.enable(6),L.normalMapTangentSpace&&a.enable(7),L.clearcoat&&a.enable(8),L.iridescence&&a.enable(9),L.alphaTest&&a.enable(10),L.vertexColors&&a.enable(11),L.vertexAlphas&&a.enable(12),L.vertexUv1s&&a.enable(13),L.vertexUv2s&&a.enable(14),L.vertexUv3s&&a.enable(15),L.vertexTangents&&a.enable(16),L.anisotropy&&a.enable(17),L.alphaHash&&a.enable(18),L.batching&&a.enable(19),C.push(a.mask),a.disableAll(),L.fog&&a.enable(0),L.useFog&&a.enable(1),L.flatShading&&a.enable(2),L.logarithmicDepthBuffer&&a.enable(3),L.skinning&&a.enable(4),L.morphTargets&&a.enable(5),L.morphNormals&&a.enable(6),L.morphColors&&a.enable(7),L.premultipliedAlpha&&a.enable(8),L.shadowMapEnabled&&a.enable(9),L.useLegacyLights&&a.enable(10),L.doubleSided&&a.enable(11),L.flipSided&&a.enable(12),L.useDepthPacking&&a.enable(13),L.dithering&&a.enable(14),L.transmission&&a.enable(15),L.sheen&&a.enable(16),L.opaque&&a.enable(17),L.pointsUvs&&a.enable(18),L.decodeVideoTexture&&a.enable(19),C.push(a.mask)}function P(C){let L=M[C.type],Z;if(L){let ce=vi[L];Z=by.clone(ce.uniforms)}else Z=C.uniforms;return Z}function k(C,L){let Z;for(let ce=0,Ae=h.length;ce<Ae;ce++){let W=h[ce];if(W.cacheKey===L){Z=W,++Z.usedTimes;break}}return Z===void 0&&(Z=new PM(i,L,C,s),h.push(Z)),Z}function D(C){if(--C.usedTimes===0){let L=h.indexOf(C);h[L]=h[h.length-1],h.pop(),C.destroy()}}function A(C){u.remove(C)}function G(){u.dispose()}return{getParameters:y,getProgramCacheKey:g,getUniforms:P,acquireProgram:k,releaseProgram:D,releaseShaderCache:A,programs:h,dispose:G}}function DM(){let i=new WeakMap;function e(s){let o=i.get(s);return o===void 0&&(o={},i.set(s,o)),o}function t(s){i.delete(s)}function n(s,o,a){i.get(s)[o]=a}function r(){i=new WeakMap}return{get:e,remove:t,update:n,dispose:r}}function NM(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Xd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function qd(){let i=[],e=0,t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function o(d,m,v,M,x,y){let g=i[e];return g===void 0?(g={id:d.id,object:d,geometry:m,material:v,groupOrder:M,renderOrder:d.renderOrder,z:x,group:y},i[e]=g):(g.id=d.id,g.object=d,g.geometry=m,g.material=v,g.groupOrder=M,g.renderOrder=d.renderOrder,g.z=x,g.group=y),e++,g}function a(d,m,v,M,x,y){let g=o(d,m,v,M,x,y);v.transmission>0?n.push(g):v.transparent===!0?r.push(g):t.push(g)}function u(d,m,v,M,x,y){let g=o(d,m,v,M,x,y);v.transmission>0?n.unshift(g):v.transparent===!0?r.unshift(g):t.unshift(g)}function h(d,m){t.length>1&&t.sort(d||NM),n.length>1&&n.sort(m||Xd),r.length>1&&r.sort(m||Xd)}function f(){for(let d=e,m=i.length;d<m;d++){let v=i[d];if(v.id===null)break;v.id=null,v.object=null,v.geometry=null,v.material=null,v.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:a,unshift:u,finish:f,sort:h}}function OM(){let i=new WeakMap;function e(n,r){let s=i.get(n),o;return s===void 0?(o=new qd,i.set(n,[o])):r>=s.length?(o=new qd,s.push(o)):o=s[r],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function UM(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new V,color:new rt};break;case"SpotLight":t={position:new V,direction:new V,color:new rt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new V,color:new rt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new V,skyColor:new rt,groundColor:new rt};break;case"RectAreaLight":t={color:new rt,position:new V,halfWidth:new V,halfHeight:new V};break}return i[e.id]=t,t}}}function FM(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt};break;case"SpotLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt};break;case"PointLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var BM=0;function kM(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function zM(i,e){let t=new UM,n=FM(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let f=0;f<9;f++)r.probe.push(new V);let s=new V,o=new Et,a=new Et;function u(f,d){let m=0,v=0,M=0;for(let ce=0;ce<9;ce++)r.probe[ce].set(0,0,0);let x=0,y=0,g=0,E=0,S=0,P=0,k=0,D=0,A=0,G=0,C=0;f.sort(kM);let L=d===!0?Math.PI:1;for(let ce=0,Ae=f.length;ce<Ae;ce++){let W=f[ce],X=W.color,te=W.intensity,oe=W.distance,ue=W.shadow&&W.shadow.map?W.shadow.map.texture:null;if(W.isAmbientLight)m+=X.r*te*L,v+=X.g*te*L,M+=X.b*te*L;else if(W.isLightProbe){for(let fe=0;fe<9;fe++)r.probe[fe].addScaledVector(W.sh.coefficients[fe],te);C++}else if(W.isDirectionalLight){let fe=t.get(W);if(fe.color.copy(W.color).multiplyScalar(W.intensity*L),W.castShadow){let xe=W.shadow,Te=n.get(W);Te.shadowBias=xe.bias,Te.shadowNormalBias=xe.normalBias,Te.shadowRadius=xe.radius,Te.shadowMapSize=xe.mapSize,r.directionalShadow[x]=Te,r.directionalShadowMap[x]=ue,r.directionalShadowMatrix[x]=W.shadow.matrix,P++}r.directional[x]=fe,x++}else if(W.isSpotLight){let fe=t.get(W);fe.position.setFromMatrixPosition(W.matrixWorld),fe.color.copy(X).multiplyScalar(te*L),fe.distance=oe,fe.coneCos=Math.cos(W.angle),fe.penumbraCos=Math.cos(W.angle*(1-W.penumbra)),fe.decay=W.decay,r.spot[g]=fe;let xe=W.shadow;if(W.map&&(r.spotLightMap[A]=W.map,A++,xe.updateMatrices(W),W.castShadow&&G++),r.spotLightMatrix[g]=xe.matrix,W.castShadow){let Te=n.get(W);Te.shadowBias=xe.bias,Te.shadowNormalBias=xe.normalBias,Te.shadowRadius=xe.radius,Te.shadowMapSize=xe.mapSize,r.spotShadow[g]=Te,r.spotShadowMap[g]=ue,D++}g++}else if(W.isRectAreaLight){let fe=t.get(W);fe.color.copy(X).multiplyScalar(te),fe.halfWidth.set(W.width*.5,0,0),fe.halfHeight.set(0,W.height*.5,0),r.rectArea[E]=fe,E++}else if(W.isPointLight){let fe=t.get(W);if(fe.color.copy(W.color).multiplyScalar(W.intensity*L),fe.distance=W.distance,fe.decay=W.decay,W.castShadow){let xe=W.shadow,Te=n.get(W);Te.shadowBias=xe.bias,Te.shadowNormalBias=xe.normalBias,Te.shadowRadius=xe.radius,Te.shadowMapSize=xe.mapSize,Te.shadowCameraNear=xe.camera.near,Te.shadowCameraFar=xe.camera.far,r.pointShadow[y]=Te,r.pointShadowMap[y]=ue,r.pointShadowMatrix[y]=W.shadow.matrix,k++}r.point[y]=fe,y++}else if(W.isHemisphereLight){let fe=t.get(W);fe.skyColor.copy(W.color).multiplyScalar(te*L),fe.groundColor.copy(W.groundColor).multiplyScalar(te*L),r.hemi[S]=fe,S++}}E>0&&(e.isWebGL2?i.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Be.LTC_FLOAT_1,r.rectAreaLTC2=Be.LTC_FLOAT_2):(r.rectAreaLTC1=Be.LTC_HALF_1,r.rectAreaLTC2=Be.LTC_HALF_2):i.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Be.LTC_FLOAT_1,r.rectAreaLTC2=Be.LTC_FLOAT_2):i.has("OES_texture_half_float_linear")===!0?(r.rectAreaLTC1=Be.LTC_HALF_1,r.rectAreaLTC2=Be.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),r.ambient[0]=m,r.ambient[1]=v,r.ambient[2]=M;let Z=r.hash;(Z.directionalLength!==x||Z.pointLength!==y||Z.spotLength!==g||Z.rectAreaLength!==E||Z.hemiLength!==S||Z.numDirectionalShadows!==P||Z.numPointShadows!==k||Z.numSpotShadows!==D||Z.numSpotMaps!==A||Z.numLightProbes!==C)&&(r.directional.length=x,r.spot.length=g,r.rectArea.length=E,r.point.length=y,r.hemi.length=S,r.directionalShadow.length=P,r.directionalShadowMap.length=P,r.pointShadow.length=k,r.pointShadowMap.length=k,r.spotShadow.length=D,r.spotShadowMap.length=D,r.directionalShadowMatrix.length=P,r.pointShadowMatrix.length=k,r.spotLightMatrix.length=D+A-G,r.spotLightMap.length=A,r.numSpotLightShadowsWithMaps=G,r.numLightProbes=C,Z.directionalLength=x,Z.pointLength=y,Z.spotLength=g,Z.rectAreaLength=E,Z.hemiLength=S,Z.numDirectionalShadows=P,Z.numPointShadows=k,Z.numSpotShadows=D,Z.numSpotMaps=A,Z.numLightProbes=C,r.version=BM++)}function h(f,d){let m=0,v=0,M=0,x=0,y=0,g=d.matrixWorldInverse;for(let E=0,S=f.length;E<S;E++){let P=f[E];if(P.isDirectionalLight){let k=r.directional[m];k.direction.setFromMatrixPosition(P.matrixWorld),s.setFromMatrixPosition(P.target.matrixWorld),k.direction.sub(s),k.direction.transformDirection(g),m++}else if(P.isSpotLight){let k=r.spot[M];k.position.setFromMatrixPosition(P.matrixWorld),k.position.applyMatrix4(g),k.direction.setFromMatrixPosition(P.matrixWorld),s.setFromMatrixPosition(P.target.matrixWorld),k.direction.sub(s),k.direction.transformDirection(g),M++}else if(P.isRectAreaLight){let k=r.rectArea[x];k.position.setFromMatrixPosition(P.matrixWorld),k.position.applyMatrix4(g),a.identity(),o.copy(P.matrixWorld),o.premultiply(g),a.extractRotation(o),k.halfWidth.set(P.width*.5,0,0),k.halfHeight.set(0,P.height*.5,0),k.halfWidth.applyMatrix4(a),k.halfHeight.applyMatrix4(a),x++}else if(P.isPointLight){let k=r.point[v];k.position.setFromMatrixPosition(P.matrixWorld),k.position.applyMatrix4(g),v++}else if(P.isHemisphereLight){let k=r.hemi[y];k.direction.setFromMatrixPosition(P.matrixWorld),k.direction.transformDirection(g),y++}}}return{setup:u,setupView:h,state:r}}function Kd(i,e){let t=new zM(i,e),n=[],r=[];function s(){n.length=0,r.length=0}function o(d){n.push(d)}function a(d){r.push(d)}function u(d){t.setup(n,d)}function h(d){t.setupView(n,d)}return{init:s,state:{lightsArray:n,shadowsArray:r,lights:t},setupLights:u,setupLightsView:h,pushLight:o,pushShadow:a}}function HM(i,e){let t=new WeakMap;function n(s,o=0){let a=t.get(s),u;return a===void 0?(u=new Kd(i,e),t.set(s,[u])):o>=a.length?(u=new Kd(i,e),a.push(u)):u=a[o],u}function r(){t=new WeakMap}return{get:n,dispose:r}}var Mu=class extends Bn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ov,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Su=class extends Bn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},VM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,GM=`uniform sampler2D shadow_pass;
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
}`;function WM(i,e,t){let n=new Po,r=new yt,s=new yt,o=new Kt,a=new Mu({depthPacking:Uv}),u=new Su,h={},f=t.maxTextureSize,d={[_i]:Un,[Un]:_i,[On]:On},m=new Fi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new yt},radius:{value:4}},vertexShader:VM,fragmentShader:GM}),v=m.clone();v.defines.HORIZONTAL_PASS=1;let M=new _n;M.setAttribute("position",new pn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Zt(M,m),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=gp;let g=this.type;this.render=function(D,A,G){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||D.length===0)return;let C=i.getRenderTarget(),L=i.getActiveCubeFace(),Z=i.getActiveMipmapLevel(),ce=i.state;ce.setBlending(nr),ce.buffers.color.setClear(1,1,1,1),ce.buffers.depth.setTest(!0),ce.setScissorTest(!1);let Ae=g!==Li&&this.type===Li,W=g===Li&&this.type!==Li;for(let X=0,te=D.length;X<te;X++){let oe=D[X],ue=oe.shadow;if(ue===void 0){console.warn("THREE.WebGLShadowMap:",oe,"has no shadow.");continue}if(ue.autoUpdate===!1&&ue.needsUpdate===!1)continue;r.copy(ue.mapSize);let fe=ue.getFrameExtents();if(r.multiply(fe),s.copy(ue.mapSize),(r.x>f||r.y>f)&&(r.x>f&&(s.x=Math.floor(f/fe.x),r.x=s.x*fe.x,ue.mapSize.x=s.x),r.y>f&&(s.y=Math.floor(f/fe.y),r.y=s.y*fe.y,ue.mapSize.y=s.y)),ue.map===null||Ae===!0||W===!0){let Te=this.type!==Li?{minFilter:dn,magFilter:dn}:{};ue.map!==null&&ue.map.dispose(),ue.map=new Oi(r.x,r.y,Te),ue.map.texture.name=oe.name+".shadowMap",ue.camera.updateProjectionMatrix()}i.setRenderTarget(ue.map),i.clear();let xe=ue.getViewportCount();for(let Te=0;Te<xe;Te++){let Xe=ue.getViewport(Te);o.set(s.x*Xe.x,s.y*Xe.y,s.x*Xe.z,s.y*Xe.w),ce.viewport(o),ue.updateMatrices(oe,Te),n=ue.getFrustum(),P(A,G,ue.camera,oe,this.type)}ue.isPointLightShadow!==!0&&this.type===Li&&E(ue,G),ue.needsUpdate=!1}g=this.type,y.needsUpdate=!1,i.setRenderTarget(C,L,Z)};function E(D,A){let G=e.update(x);m.defines.VSM_SAMPLES!==D.blurSamples&&(m.defines.VSM_SAMPLES=D.blurSamples,v.defines.VSM_SAMPLES=D.blurSamples,m.needsUpdate=!0,v.needsUpdate=!0),D.mapPass===null&&(D.mapPass=new Oi(r.x,r.y)),m.uniforms.shadow_pass.value=D.map.texture,m.uniforms.resolution.value=D.mapSize,m.uniforms.radius.value=D.radius,i.setRenderTarget(D.mapPass),i.clear(),i.renderBufferDirect(A,null,G,m,x,null),v.uniforms.shadow_pass.value=D.mapPass.texture,v.uniforms.resolution.value=D.mapSize,v.uniforms.radius.value=D.radius,i.setRenderTarget(D.map),i.clear(),i.renderBufferDirect(A,null,G,v,x,null)}function S(D,A,G,C){let L=null,Z=G.isPointLight===!0?D.customDistanceMaterial:D.customDepthMaterial;if(Z!==void 0)L=Z;else if(L=G.isPointLight===!0?u:a,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){let ce=L.uuid,Ae=A.uuid,W=h[ce];W===void 0&&(W={},h[ce]=W);let X=W[Ae];X===void 0&&(X=L.clone(),W[Ae]=X,A.addEventListener("dispose",k)),L=X}if(L.visible=A.visible,L.wireframe=A.wireframe,C===Li?L.side=A.shadowSide!==null?A.shadowSide:A.side:L.side=A.shadowSide!==null?A.shadowSide:d[A.side],L.alphaMap=A.alphaMap,L.alphaTest=A.alphaTest,L.map=A.map,L.clipShadows=A.clipShadows,L.clippingPlanes=A.clippingPlanes,L.clipIntersection=A.clipIntersection,L.displacementMap=A.displacementMap,L.displacementScale=A.displacementScale,L.displacementBias=A.displacementBias,L.wireframeLinewidth=A.wireframeLinewidth,L.linewidth=A.linewidth,G.isPointLight===!0&&L.isMeshDistanceMaterial===!0){let ce=i.properties.get(L);ce.light=G}return L}function P(D,A,G,C,L){if(D.visible===!1)return;if(D.layers.test(A.layers)&&(D.isMesh||D.isLine||D.isPoints)&&(D.castShadow||D.receiveShadow&&L===Li)&&(!D.frustumCulled||n.intersectsObject(D))){D.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,D.matrixWorld);let Ae=e.update(D),W=D.material;if(Array.isArray(W)){let X=Ae.groups;for(let te=0,oe=X.length;te<oe;te++){let ue=X[te],fe=W[ue.materialIndex];if(fe&&fe.visible){let xe=S(D,fe,C,L);D.onBeforeShadow(i,D,A,G,Ae,xe,ue),i.renderBufferDirect(G,null,Ae,xe,D,ue),D.onAfterShadow(i,D,A,G,Ae,xe,ue)}}}else if(W.visible){let X=S(D,W,C,L);D.onBeforeShadow(i,D,A,G,Ae,X,null),i.renderBufferDirect(G,null,Ae,X,D,null),D.onAfterShadow(i,D,A,G,Ae,X,null)}}let ce=D.children;for(let Ae=0,W=ce.length;Ae<W;Ae++)P(ce[Ae],A,G,C,L)}function k(D){D.target.removeEventListener("dispose",k);for(let G in h){let C=h[G],L=D.target.uuid;L in C&&(C[L].dispose(),delete C[L])}}}function XM(i,e,t){let n=t.isWebGL2;function r(){let H=!1,Ie=new Kt,De=null,st=new Kt(0,0,0,0);return{setMask:function($e){De!==$e&&!H&&(i.colorMask($e,$e,$e,$e),De=$e)},setLocked:function($e){H=$e},setClear:function($e,kt,zt,Wt,He){He===!0&&($e*=Wt,kt*=Wt,zt*=Wt),Ie.set($e,kt,zt,Wt),st.equals(Ie)===!1&&(i.clearColor($e,kt,zt,Wt),st.copy(Ie))},reset:function(){H=!1,De=null,st.set(-1,0,0,0)}}}function s(){let H=!1,Ie=null,De=null,st=null;return{setTest:function($e){$e?_t(i.DEPTH_TEST):dt(i.DEPTH_TEST)},setMask:function($e){Ie!==$e&&!H&&(i.depthMask($e),Ie=$e)},setFunc:function($e){if(De!==$e){switch($e){case uv:i.depthFunc(i.NEVER);break;case hv:i.depthFunc(i.ALWAYS);break;case fv:i.depthFunc(i.LESS);break;case Ha:i.depthFunc(i.LEQUAL);break;case dv:i.depthFunc(i.EQUAL);break;case pv:i.depthFunc(i.GEQUAL);break;case mv:i.depthFunc(i.GREATER);break;case gv:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}De=$e}},setLocked:function($e){H=$e},setClear:function($e){st!==$e&&(i.clearDepth($e),st=$e)},reset:function(){H=!1,Ie=null,De=null,st=null}}}function o(){let H=!1,Ie=null,De=null,st=null,$e=null,kt=null,zt=null,Wt=null,He=null;return{setTest:function(It){H||(It?_t(i.STENCIL_TEST):dt(i.STENCIL_TEST))},setMask:function(It){Ie!==It&&!H&&(i.stencilMask(It),Ie=It)},setFunc:function(It,Qt,xn){(De!==It||st!==Qt||$e!==xn)&&(i.stencilFunc(It,Qt,xn),De=It,st=Qt,$e=xn)},setOp:function(It,Qt,xn){(kt!==It||zt!==Qt||Wt!==xn)&&(i.stencilOp(It,Qt,xn),kt=It,zt=Qt,Wt=xn)},setLocked:function(It){H=It},setClear:function(It){He!==It&&(i.clearStencil(It),He=It)},reset:function(){H=!1,Ie=null,De=null,st=null,$e=null,kt=null,zt=null,Wt=null,He=null}}}let a=new r,u=new s,h=new o,f=new WeakMap,d=new WeakMap,m={},v={},M=new WeakMap,x=[],y=null,g=!1,E=null,S=null,P=null,k=null,D=null,A=null,G=null,C=new rt(0,0,0),L=0,Z=!1,ce=null,Ae=null,W=null,X=null,te=null,oe=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),ue=!1,fe=0,xe=i.getParameter(i.VERSION);xe.indexOf("WebGL")!==-1?(fe=parseFloat(/^WebGL (\d)/.exec(xe)[1]),ue=fe>=1):xe.indexOf("OpenGL ES")!==-1&&(fe=parseFloat(/^OpenGL ES (\d)/.exec(xe)[1]),ue=fe>=2);let Te=null,Xe={},se=i.getParameter(i.SCISSOR_BOX),ve=i.getParameter(i.VIEWPORT),Le=new Kt().fromArray(se),Je=new Kt().fromArray(ve);function Qe(H,Ie,De,st){let $e=new Uint8Array(4),kt=i.createTexture();i.bindTexture(H,kt),i.texParameteri(H,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(H,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let zt=0;zt<De;zt++)n&&(H===i.TEXTURE_3D||H===i.TEXTURE_2D_ARRAY)?i.texImage3D(Ie,0,i.RGBA,1,1,st,0,i.RGBA,i.UNSIGNED_BYTE,$e):i.texImage2D(Ie+zt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,$e);return kt}let Ye={};Ye[i.TEXTURE_2D]=Qe(i.TEXTURE_2D,i.TEXTURE_2D,1),Ye[i.TEXTURE_CUBE_MAP]=Qe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(Ye[i.TEXTURE_2D_ARRAY]=Qe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ye[i.TEXTURE_3D]=Qe(i.TEXTURE_3D,i.TEXTURE_3D,1,1)),a.setClear(0,0,0,1),u.setClear(1),h.setClear(0),_t(i.DEPTH_TEST),u.setFunc(Ha),Mt(!1),B(Tf),_t(i.CULL_FACE),Ze(nr);function _t(H){m[H]!==!0&&(i.enable(H),m[H]=!0)}function dt(H){m[H]!==!1&&(i.disable(H),m[H]=!1)}function wt(H,Ie){return v[H]!==Ie?(i.bindFramebuffer(H,Ie),v[H]=Ie,n&&(H===i.DRAW_FRAMEBUFFER&&(v[i.FRAMEBUFFER]=Ie),H===i.FRAMEBUFFER&&(v[i.DRAW_FRAMEBUFFER]=Ie)),!0):!1}function ne(H,Ie){let De=x,st=!1;if(H)if(De=M.get(Ie),De===void 0&&(De=[],M.set(Ie,De)),H.isWebGLMultipleRenderTargets){let $e=H.texture;if(De.length!==$e.length||De[0]!==i.COLOR_ATTACHMENT0){for(let kt=0,zt=$e.length;kt<zt;kt++)De[kt]=i.COLOR_ATTACHMENT0+kt;De.length=$e.length,st=!0}}else De[0]!==i.COLOR_ATTACHMENT0&&(De[0]=i.COLOR_ATTACHMENT0,st=!0);else De[0]!==i.BACK&&(De[0]=i.BACK,st=!0);st&&(t.isWebGL2?i.drawBuffers(De):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(De))}function an(H){return y!==H?(i.useProgram(H),y=H,!0):!1}let je={[Nr]:i.FUNC_ADD,[j0]:i.FUNC_SUBTRACT,[Z0]:i.FUNC_REVERSE_SUBTRACT};if(n)je[If]=i.MIN,je[Lf]=i.MAX;else{let H=e.get("EXT_blend_minmax");H!==null&&(je[If]=H.MIN_EXT,je[Lf]=H.MAX_EXT)}let ft={[J0]:i.ZERO,[$0]:i.ONE,[Q0]:i.SRC_COLOR,[su]:i.SRC_ALPHA,[sv]:i.SRC_ALPHA_SATURATE,[iv]:i.DST_COLOR,[tv]:i.DST_ALPHA,[ev]:i.ONE_MINUS_SRC_COLOR,[ou]:i.ONE_MINUS_SRC_ALPHA,[rv]:i.ONE_MINUS_DST_COLOR,[nv]:i.ONE_MINUS_DST_ALPHA,[ov]:i.CONSTANT_COLOR,[av]:i.ONE_MINUS_CONSTANT_COLOR,[cv]:i.CONSTANT_ALPHA,[lv]:i.ONE_MINUS_CONSTANT_ALPHA};function Ze(H,Ie,De,st,$e,kt,zt,Wt,He,It){if(H===nr){g===!0&&(dt(i.BLEND),g=!1);return}if(g===!1&&(_t(i.BLEND),g=!0),H!==Y0){if(H!==E||It!==Z){if((S!==Nr||D!==Nr)&&(i.blendEquation(i.FUNC_ADD),S=Nr,D=Nr),It)switch(H){case bs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Rf:i.blendFunc(i.ONE,i.ONE);break;case Cf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Pf:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}else switch(H){case bs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Rf:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Cf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Pf:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}P=null,k=null,A=null,G=null,C.set(0,0,0),L=0,E=H,Z=It}return}$e=$e||Ie,kt=kt||De,zt=zt||st,(Ie!==S||$e!==D)&&(i.blendEquationSeparate(je[Ie],je[$e]),S=Ie,D=$e),(De!==P||st!==k||kt!==A||zt!==G)&&(i.blendFuncSeparate(ft[De],ft[st],ft[kt],ft[zt]),P=De,k=st,A=kt,G=zt),(Wt.equals(C)===!1||He!==L)&&(i.blendColor(Wt.r,Wt.g,Wt.b,He),C.copy(Wt),L=He),E=H,Z=!1}function Pe(H,Ie){H.side===On?dt(i.CULL_FACE):_t(i.CULL_FACE);let De=H.side===Un;Ie&&(De=!De),Mt(De),H.blending===bs&&H.transparent===!1?Ze(nr):Ze(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),u.setFunc(H.depthFunc),u.setTest(H.depthTest),u.setMask(H.depthWrite),a.setMask(H.colorWrite);let st=H.stencilWrite;h.setTest(st),st&&(h.setMask(H.stencilWriteMask),h.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),h.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),j(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?_t(i.SAMPLE_ALPHA_TO_COVERAGE):dt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Mt(H){ce!==H&&(H?i.frontFace(i.CW):i.frontFace(i.CCW),ce=H)}function B(H){H!==q0?(_t(i.CULL_FACE),H!==Ae&&(H===Tf?i.cullFace(i.BACK):H===K0?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):dt(i.CULL_FACE),Ae=H}function I(H){H!==W&&(ue&&i.lineWidth(H),W=H)}function j(H,Ie,De){H?(_t(i.POLYGON_OFFSET_FILL),(X!==Ie||te!==De)&&(i.polygonOffset(Ie,De),X=Ie,te=De)):dt(i.POLYGON_OFFSET_FILL)}function be(H){H?_t(i.SCISSOR_TEST):dt(i.SCISSOR_TEST)}function Ee(H){H===void 0&&(H=i.TEXTURE0+oe-1),Te!==H&&(i.activeTexture(H),Te=H)}function we(H,Ie,De){De===void 0&&(Te===null?De=i.TEXTURE0+oe-1:De=Te);let st=Xe[De];st===void 0&&(st={type:void 0,texture:void 0},Xe[De]=st),(st.type!==H||st.texture!==Ie)&&(Te!==De&&(i.activeTexture(De),Te=De),i.bindTexture(H,Ie||Ye[H]),st.type=H,st.texture=Ie)}function et(){let H=Xe[Te];H!==void 0&&H.type!==void 0&&(i.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function ze(){try{i.compressedTexImage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function qe(){try{i.compressedTexImage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function lt(){try{i.texSubImage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function mt(){try{i.texSubImage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function _e(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Pt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function St(){try{i.texStorage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function pt(){try{i.texStorage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function it(){try{i.texImage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Ke(){try{i.texImage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ot(H){Le.equals(H)===!1&&(i.scissor(H.x,H.y,H.z,H.w),Le.copy(H))}function Ut(H){Je.equals(H)===!1&&(i.viewport(H.x,H.y,H.z,H.w),Je.copy(H))}function Xt(H,Ie){let De=d.get(Ie);De===void 0&&(De=new WeakMap,d.set(Ie,De));let st=De.get(H);st===void 0&&(st=i.getUniformBlockIndex(Ie,H.name),De.set(H,st))}function gt(H,Ie){let st=d.get(Ie).get(H);f.get(Ie)!==st&&(i.uniformBlockBinding(Ie,st,H.__bindingPointIndex),f.set(Ie,st))}function Ce(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),n===!0&&(i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null)),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),m={},Te=null,Xe={},v={},M=new WeakMap,x=[],y=null,g=!1,E=null,S=null,P=null,k=null,D=null,A=null,G=null,C=new rt(0,0,0),L=0,Z=!1,ce=null,Ae=null,W=null,X=null,te=null,Le.set(0,0,i.canvas.width,i.canvas.height),Je.set(0,0,i.canvas.width,i.canvas.height),a.reset(),u.reset(),h.reset()}return{buffers:{color:a,depth:u,stencil:h},enable:_t,disable:dt,bindFramebuffer:wt,drawBuffers:ne,useProgram:an,setBlending:Ze,setMaterial:Pe,setFlipSided:Mt,setCullFace:B,setLineWidth:I,setPolygonOffset:j,setScissorTest:be,activeTexture:Ee,bindTexture:we,unbindTexture:et,compressedTexImage2D:ze,compressedTexImage3D:qe,texImage2D:it,texImage3D:Ke,updateUBOMapping:Xt,uniformBlockBinding:gt,texStorage2D:St,texStorage3D:pt,texSubImage2D:lt,texSubImage3D:mt,compressedTexSubImage2D:_e,compressedTexSubImage3D:Pt,scissor:ot,viewport:Ut,reset:Ce}}function qM(i,e,t,n,r,s,o){let a=r.isWebGL2,u=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),f=new WeakMap,d,m=new WeakMap,v=!1;try{v=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function M(B,I){return v?new OffscreenCanvas(B,I):Ro("canvas")}function x(B,I,j,be){let Ee=1;if((B.width>be||B.height>be)&&(Ee=be/Math.max(B.width,B.height)),Ee<1||I===!0)if(typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&B instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&B instanceof ImageBitmap){let we=I?Ka:Math.floor,et=we(Ee*B.width),ze=we(Ee*B.height);d===void 0&&(d=M(et,ze));let qe=j?M(et,ze):d;return qe.width=et,qe.height=ze,qe.getContext("2d").drawImage(B,0,0,et,ze),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+B.width+"x"+B.height+") to ("+et+"x"+ze+")."),qe}else return"data"in B&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+B.width+"x"+B.height+")."),B;return B}function y(B){return hu(B.width)&&hu(B.height)}function g(B){return a?!1:B.wrapS!==Wn||B.wrapT!==Wn||B.minFilter!==dn&&B.minFilter!==Ln}function E(B,I){return B.generateMipmaps&&I&&B.minFilter!==dn&&B.minFilter!==Ln}function S(B){i.generateMipmap(B)}function P(B,I,j,be,Ee=!1){if(a===!1)return I;if(B!==null){if(i[B]!==void 0)return i[B];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+B+"'")}let we=I;if(I===i.RED&&(j===i.FLOAT&&(we=i.R32F),j===i.HALF_FLOAT&&(we=i.R16F),j===i.UNSIGNED_BYTE&&(we=i.R8)),I===i.RED_INTEGER&&(j===i.UNSIGNED_BYTE&&(we=i.R8UI),j===i.UNSIGNED_SHORT&&(we=i.R16UI),j===i.UNSIGNED_INT&&(we=i.R32UI),j===i.BYTE&&(we=i.R8I),j===i.SHORT&&(we=i.R16I),j===i.INT&&(we=i.R32I)),I===i.RG&&(j===i.FLOAT&&(we=i.RG32F),j===i.HALF_FLOAT&&(we=i.RG16F),j===i.UNSIGNED_BYTE&&(we=i.RG8)),I===i.RGBA){let et=Ee?Ga:Gt.getTransfer(be);j===i.FLOAT&&(we=i.RGBA32F),j===i.HALF_FLOAT&&(we=i.RGBA16F),j===i.UNSIGNED_BYTE&&(we=et===nn?i.SRGB8_ALPHA8:i.RGBA8),j===i.UNSIGNED_SHORT_4_4_4_4&&(we=i.RGBA4),j===i.UNSIGNED_SHORT_5_5_5_1&&(we=i.RGB5_A1)}return(we===i.R16F||we===i.R32F||we===i.RG16F||we===i.RG32F||we===i.RGBA16F||we===i.RGBA32F)&&e.get("EXT_color_buffer_float"),we}function k(B,I,j){return E(B,j)===!0||B.isFramebufferTexture&&B.minFilter!==dn&&B.minFilter!==Ln?Math.log2(Math.max(I.width,I.height))+1:B.mipmaps!==void 0&&B.mipmaps.length>0?B.mipmaps.length:B.isCompressedTexture&&Array.isArray(B.image)?I.mipmaps.length:1}function D(B){return B===dn||B===Va||B===bo?i.NEAREST:i.LINEAR}function A(B){let I=B.target;I.removeEventListener("dispose",A),C(I),I.isVideoTexture&&f.delete(I)}function G(B){let I=B.target;I.removeEventListener("dispose",G),Z(I)}function C(B){let I=n.get(B);if(I.__webglInit===void 0)return;let j=B.source,be=m.get(j);if(be){let Ee=be[I.__cacheKey];Ee.usedTimes--,Ee.usedTimes===0&&L(B),Object.keys(be).length===0&&m.delete(j)}n.remove(B)}function L(B){let I=n.get(B);i.deleteTexture(I.__webglTexture);let j=B.source,be=m.get(j);delete be[I.__cacheKey],o.memory.textures--}function Z(B){let I=B.texture,j=n.get(B),be=n.get(I);if(be.__webglTexture!==void 0&&(i.deleteTexture(be.__webglTexture),o.memory.textures--),B.depthTexture&&B.depthTexture.dispose(),B.isWebGLCubeRenderTarget)for(let Ee=0;Ee<6;Ee++){if(Array.isArray(j.__webglFramebuffer[Ee]))for(let we=0;we<j.__webglFramebuffer[Ee].length;we++)i.deleteFramebuffer(j.__webglFramebuffer[Ee][we]);else i.deleteFramebuffer(j.__webglFramebuffer[Ee]);j.__webglDepthbuffer&&i.deleteRenderbuffer(j.__webglDepthbuffer[Ee])}else{if(Array.isArray(j.__webglFramebuffer))for(let Ee=0;Ee<j.__webglFramebuffer.length;Ee++)i.deleteFramebuffer(j.__webglFramebuffer[Ee]);else i.deleteFramebuffer(j.__webglFramebuffer);if(j.__webglDepthbuffer&&i.deleteRenderbuffer(j.__webglDepthbuffer),j.__webglMultisampledFramebuffer&&i.deleteFramebuffer(j.__webglMultisampledFramebuffer),j.__webglColorRenderbuffer)for(let Ee=0;Ee<j.__webglColorRenderbuffer.length;Ee++)j.__webglColorRenderbuffer[Ee]&&i.deleteRenderbuffer(j.__webglColorRenderbuffer[Ee]);j.__webglDepthRenderbuffer&&i.deleteRenderbuffer(j.__webglDepthRenderbuffer)}if(B.isWebGLMultipleRenderTargets)for(let Ee=0,we=I.length;Ee<we;Ee++){let et=n.get(I[Ee]);et.__webglTexture&&(i.deleteTexture(et.__webglTexture),o.memory.textures--),n.remove(I[Ee])}n.remove(I),n.remove(B)}let ce=0;function Ae(){ce=0}function W(){let B=ce;return B>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+B+" texture units while this GPU supports only "+r.maxTextures),ce+=1,B}function X(B){let I=[];return I.push(B.wrapS),I.push(B.wrapT),I.push(B.wrapR||0),I.push(B.magFilter),I.push(B.minFilter),I.push(B.anisotropy),I.push(B.internalFormat),I.push(B.format),I.push(B.type),I.push(B.generateMipmaps),I.push(B.premultiplyAlpha),I.push(B.flipY),I.push(B.unpackAlignment),I.push(B.colorSpace),I.join()}function te(B,I){let j=n.get(B);if(B.isVideoTexture&&Pe(B),B.isRenderTargetTexture===!1&&B.version>0&&j.__version!==B.version){let be=B.image;if(be===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(be.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Le(j,B,I);return}}t.bindTexture(i.TEXTURE_2D,j.__webglTexture,i.TEXTURE0+I)}function oe(B,I){let j=n.get(B);if(B.version>0&&j.__version!==B.version){Le(j,B,I);return}t.bindTexture(i.TEXTURE_2D_ARRAY,j.__webglTexture,i.TEXTURE0+I)}function ue(B,I){let j=n.get(B);if(B.version>0&&j.__version!==B.version){Le(j,B,I);return}t.bindTexture(i.TEXTURE_3D,j.__webglTexture,i.TEXTURE0+I)}function fe(B,I){let j=n.get(B);if(B.version>0&&j.__version!==B.version){Je(j,B,I);return}t.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture,i.TEXTURE0+I)}let xe={[zr]:i.REPEAT,[Wn]:i.CLAMP_TO_EDGE,[Ao]:i.MIRRORED_REPEAT},Te={[dn]:i.NEAREST,[Va]:i.NEAREST_MIPMAP_NEAREST,[bo]:i.NEAREST_MIPMAP_LINEAR,[Ln]:i.LINEAR,[Vu]:i.LINEAR_MIPMAP_NEAREST,[sr]:i.LINEAR_MIPMAP_LINEAR},Xe={[Bv]:i.NEVER,[Wv]:i.ALWAYS,[kv]:i.LESS,[Cp]:i.LEQUAL,[zv]:i.EQUAL,[Gv]:i.GEQUAL,[Hv]:i.GREATER,[Vv]:i.NOTEQUAL};function se(B,I,j){if(j?(i.texParameteri(B,i.TEXTURE_WRAP_S,xe[I.wrapS]),i.texParameteri(B,i.TEXTURE_WRAP_T,xe[I.wrapT]),(B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY)&&i.texParameteri(B,i.TEXTURE_WRAP_R,xe[I.wrapR]),i.texParameteri(B,i.TEXTURE_MAG_FILTER,Te[I.magFilter]),i.texParameteri(B,i.TEXTURE_MIN_FILTER,Te[I.minFilter])):(i.texParameteri(B,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(B,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),(B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY)&&i.texParameteri(B,i.TEXTURE_WRAP_R,i.CLAMP_TO_EDGE),(I.wrapS!==Wn||I.wrapT!==Wn)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),i.texParameteri(B,i.TEXTURE_MAG_FILTER,D(I.magFilter)),i.texParameteri(B,i.TEXTURE_MIN_FILTER,D(I.minFilter)),I.minFilter!==dn&&I.minFilter!==Ln&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),I.compareFunction&&(i.texParameteri(B,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(B,i.TEXTURE_COMPARE_FUNC,Xe[I.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){let be=e.get("EXT_texture_filter_anisotropic");if(I.magFilter===dn||I.minFilter!==bo&&I.minFilter!==sr||I.type===Di&&e.has("OES_texture_float_linear")===!1||a===!1&&I.type===To&&e.has("OES_texture_half_float_linear")===!1)return;(I.anisotropy>1||n.get(I).__currentAnisotropy)&&(i.texParameterf(B,be.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(I.anisotropy,r.getMaxAnisotropy())),n.get(I).__currentAnisotropy=I.anisotropy)}}function ve(B,I){let j=!1;B.__webglInit===void 0&&(B.__webglInit=!0,I.addEventListener("dispose",A));let be=I.source,Ee=m.get(be);Ee===void 0&&(Ee={},m.set(be,Ee));let we=X(I);if(we!==B.__cacheKey){Ee[we]===void 0&&(Ee[we]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,j=!0),Ee[we].usedTimes++;let et=Ee[B.__cacheKey];et!==void 0&&(Ee[B.__cacheKey].usedTimes--,et.usedTimes===0&&L(I)),B.__cacheKey=we,B.__webglTexture=Ee[we].texture}return j}function Le(B,I,j){let be=i.TEXTURE_2D;(I.isDataArrayTexture||I.isCompressedArrayTexture)&&(be=i.TEXTURE_2D_ARRAY),I.isData3DTexture&&(be=i.TEXTURE_3D);let Ee=ve(B,I),we=I.source;t.bindTexture(be,B.__webglTexture,i.TEXTURE0+j);let et=n.get(we);if(we.version!==et.__version||Ee===!0){t.activeTexture(i.TEXTURE0+j);let ze=Gt.getPrimaries(Gt.workingColorSpace),qe=I.colorSpace===Jn?null:Gt.getPrimaries(I.colorSpace),lt=I.colorSpace===Jn||ze===qe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,I.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,I.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,lt);let mt=g(I)&&y(I.image)===!1,_e=x(I.image,mt,!1,r.maxTextureSize);_e=Mt(I,_e);let Pt=y(_e)||a,St=s.convert(I.format,I.colorSpace),pt=s.convert(I.type),it=P(I.internalFormat,St,pt,I.colorSpace,I.isVideoTexture);se(be,I,Pt);let Ke,ot=I.mipmaps,Ut=a&&I.isVideoTexture!==!0&&it!==Ep,Xt=et.__version===void 0||Ee===!0,gt=k(I,_e,Pt);if(I.isDepthTexture)it=i.DEPTH_COMPONENT,a?I.type===Di?it=i.DEPTH_COMPONENT32F:I.type===er?it=i.DEPTH_COMPONENT24:I.type===Fr?it=i.DEPTH24_STENCIL8:it=i.DEPTH_COMPONENT16:I.type===Di&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),I.format===Br&&it===i.DEPTH_COMPONENT&&I.type!==Gu&&I.type!==er&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),I.type=er,pt=s.convert(I.type)),I.format===As&&it===i.DEPTH_COMPONENT&&(it=i.DEPTH_STENCIL,I.type!==Fr&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),I.type=Fr,pt=s.convert(I.type))),Xt&&(Ut?t.texStorage2D(i.TEXTURE_2D,1,it,_e.width,_e.height):t.texImage2D(i.TEXTURE_2D,0,it,_e.width,_e.height,0,St,pt,null));else if(I.isDataTexture)if(ot.length>0&&Pt){Ut&&Xt&&t.texStorage2D(i.TEXTURE_2D,gt,it,ot[0].width,ot[0].height);for(let Ce=0,H=ot.length;Ce<H;Ce++)Ke=ot[Ce],Ut?t.texSubImage2D(i.TEXTURE_2D,Ce,0,0,Ke.width,Ke.height,St,pt,Ke.data):t.texImage2D(i.TEXTURE_2D,Ce,it,Ke.width,Ke.height,0,St,pt,Ke.data);I.generateMipmaps=!1}else Ut?(Xt&&t.texStorage2D(i.TEXTURE_2D,gt,it,_e.width,_e.height),t.texSubImage2D(i.TEXTURE_2D,0,0,0,_e.width,_e.height,St,pt,_e.data)):t.texImage2D(i.TEXTURE_2D,0,it,_e.width,_e.height,0,St,pt,_e.data);else if(I.isCompressedTexture)if(I.isCompressedArrayTexture){Ut&&Xt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,gt,it,ot[0].width,ot[0].height,_e.depth);for(let Ce=0,H=ot.length;Ce<H;Ce++)Ke=ot[Ce],I.format!==Zn?St!==null?Ut?t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ce,0,0,0,Ke.width,Ke.height,_e.depth,St,Ke.data,0,0):t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Ce,it,Ke.width,Ke.height,_e.depth,0,Ke.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ut?t.texSubImage3D(i.TEXTURE_2D_ARRAY,Ce,0,0,0,Ke.width,Ke.height,_e.depth,St,pt,Ke.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Ce,it,Ke.width,Ke.height,_e.depth,0,St,pt,Ke.data)}else{Ut&&Xt&&t.texStorage2D(i.TEXTURE_2D,gt,it,ot[0].width,ot[0].height);for(let Ce=0,H=ot.length;Ce<H;Ce++)Ke=ot[Ce],I.format!==Zn?St!==null?Ut?t.compressedTexSubImage2D(i.TEXTURE_2D,Ce,0,0,Ke.width,Ke.height,St,Ke.data):t.compressedTexImage2D(i.TEXTURE_2D,Ce,it,Ke.width,Ke.height,0,Ke.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ut?t.texSubImage2D(i.TEXTURE_2D,Ce,0,0,Ke.width,Ke.height,St,pt,Ke.data):t.texImage2D(i.TEXTURE_2D,Ce,it,Ke.width,Ke.height,0,St,pt,Ke.data)}else if(I.isDataArrayTexture)Ut?(Xt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,gt,it,_e.width,_e.height,_e.depth),t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,_e.width,_e.height,_e.depth,St,pt,_e.data)):t.texImage3D(i.TEXTURE_2D_ARRAY,0,it,_e.width,_e.height,_e.depth,0,St,pt,_e.data);else if(I.isData3DTexture)Ut?(Xt&&t.texStorage3D(i.TEXTURE_3D,gt,it,_e.width,_e.height,_e.depth),t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,_e.width,_e.height,_e.depth,St,pt,_e.data)):t.texImage3D(i.TEXTURE_3D,0,it,_e.width,_e.height,_e.depth,0,St,pt,_e.data);else if(I.isFramebufferTexture){if(Xt)if(Ut)t.texStorage2D(i.TEXTURE_2D,gt,it,_e.width,_e.height);else{let Ce=_e.width,H=_e.height;for(let Ie=0;Ie<gt;Ie++)t.texImage2D(i.TEXTURE_2D,Ie,it,Ce,H,0,St,pt,null),Ce>>=1,H>>=1}}else if(ot.length>0&&Pt){Ut&&Xt&&t.texStorage2D(i.TEXTURE_2D,gt,it,ot[0].width,ot[0].height);for(let Ce=0,H=ot.length;Ce<H;Ce++)Ke=ot[Ce],Ut?t.texSubImage2D(i.TEXTURE_2D,Ce,0,0,St,pt,Ke):t.texImage2D(i.TEXTURE_2D,Ce,it,St,pt,Ke);I.generateMipmaps=!1}else Ut?(Xt&&t.texStorage2D(i.TEXTURE_2D,gt,it,_e.width,_e.height),t.texSubImage2D(i.TEXTURE_2D,0,0,0,St,pt,_e)):t.texImage2D(i.TEXTURE_2D,0,it,St,pt,_e);E(I,Pt)&&S(be),et.__version=we.version,I.onUpdate&&I.onUpdate(I)}B.__version=I.version}function Je(B,I,j){if(I.image.length!==6)return;let be=ve(B,I),Ee=I.source;t.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+j);let we=n.get(Ee);if(Ee.version!==we.__version||be===!0){t.activeTexture(i.TEXTURE0+j);let et=Gt.getPrimaries(Gt.workingColorSpace),ze=I.colorSpace===Jn?null:Gt.getPrimaries(I.colorSpace),qe=I.colorSpace===Jn||et===ze?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,I.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,I.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,qe);let lt=I.isCompressedTexture||I.image[0].isCompressedTexture,mt=I.image[0]&&I.image[0].isDataTexture,_e=[];for(let Ce=0;Ce<6;Ce++)!lt&&!mt?_e[Ce]=x(I.image[Ce],!1,!0,r.maxCubemapSize):_e[Ce]=mt?I.image[Ce].image:I.image[Ce],_e[Ce]=Mt(I,_e[Ce]);let Pt=_e[0],St=y(Pt)||a,pt=s.convert(I.format,I.colorSpace),it=s.convert(I.type),Ke=P(I.internalFormat,pt,it,I.colorSpace),ot=a&&I.isVideoTexture!==!0,Ut=we.__version===void 0||be===!0,Xt=k(I,Pt,St);se(i.TEXTURE_CUBE_MAP,I,St);let gt;if(lt){ot&&Ut&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Xt,Ke,Pt.width,Pt.height);for(let Ce=0;Ce<6;Ce++){gt=_e[Ce].mipmaps;for(let H=0;H<gt.length;H++){let Ie=gt[H];I.format!==Zn?pt!==null?ot?t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,H,0,0,Ie.width,Ie.height,pt,Ie.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,H,Ke,Ie.width,Ie.height,0,Ie.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ot?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,H,0,0,Ie.width,Ie.height,pt,it,Ie.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,H,Ke,Ie.width,Ie.height,0,pt,it,Ie.data)}}}else{gt=I.mipmaps,ot&&Ut&&(gt.length>0&&Xt++,t.texStorage2D(i.TEXTURE_CUBE_MAP,Xt,Ke,_e[0].width,_e[0].height));for(let Ce=0;Ce<6;Ce++)if(mt){ot?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,0,0,_e[Ce].width,_e[Ce].height,pt,it,_e[Ce].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,Ke,_e[Ce].width,_e[Ce].height,0,pt,it,_e[Ce].data);for(let H=0;H<gt.length;H++){let De=gt[H].image[Ce].image;ot?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,H+1,0,0,De.width,De.height,pt,it,De.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,H+1,Ke,De.width,De.height,0,pt,it,De.data)}}else{ot?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,0,0,pt,it,_e[Ce]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,Ke,pt,it,_e[Ce]);for(let H=0;H<gt.length;H++){let Ie=gt[H];ot?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,H+1,0,0,pt,it,Ie.image[Ce]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,H+1,Ke,pt,it,Ie.image[Ce])}}}E(I,St)&&S(i.TEXTURE_CUBE_MAP),we.__version=Ee.version,I.onUpdate&&I.onUpdate(I)}B.__version=I.version}function Qe(B,I,j,be,Ee,we){let et=s.convert(j.format,j.colorSpace),ze=s.convert(j.type),qe=P(j.internalFormat,et,ze,j.colorSpace);if(!n.get(I).__hasExternalTextures){let mt=Math.max(1,I.width>>we),_e=Math.max(1,I.height>>we);Ee===i.TEXTURE_3D||Ee===i.TEXTURE_2D_ARRAY?t.texImage3D(Ee,we,qe,mt,_e,I.depth,0,et,ze,null):t.texImage2D(Ee,we,qe,mt,_e,0,et,ze,null)}t.bindFramebuffer(i.FRAMEBUFFER,B),Ze(I)?u.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,be,Ee,n.get(j).__webglTexture,0,ft(I)):(Ee===i.TEXTURE_2D||Ee>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Ee<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,be,Ee,n.get(j).__webglTexture,we),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ye(B,I,j){if(i.bindRenderbuffer(i.RENDERBUFFER,B),I.depthBuffer&&!I.stencilBuffer){let be=a===!0?i.DEPTH_COMPONENT24:i.DEPTH_COMPONENT16;if(j||Ze(I)){let Ee=I.depthTexture;Ee&&Ee.isDepthTexture&&(Ee.type===Di?be=i.DEPTH_COMPONENT32F:Ee.type===er&&(be=i.DEPTH_COMPONENT24));let we=ft(I);Ze(I)?u.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,we,be,I.width,I.height):i.renderbufferStorageMultisample(i.RENDERBUFFER,we,be,I.width,I.height)}else i.renderbufferStorage(i.RENDERBUFFER,be,I.width,I.height);i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.RENDERBUFFER,B)}else if(I.depthBuffer&&I.stencilBuffer){let be=ft(I);j&&Ze(I)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,be,i.DEPTH24_STENCIL8,I.width,I.height):Ze(I)?u.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,be,i.DEPTH24_STENCIL8,I.width,I.height):i.renderbufferStorage(i.RENDERBUFFER,i.DEPTH_STENCIL,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.RENDERBUFFER,B)}else{let be=I.isWebGLMultipleRenderTargets===!0?I.texture:[I.texture];for(let Ee=0;Ee<be.length;Ee++){let we=be[Ee],et=s.convert(we.format,we.colorSpace),ze=s.convert(we.type),qe=P(we.internalFormat,et,ze,we.colorSpace),lt=ft(I);j&&Ze(I)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,lt,qe,I.width,I.height):Ze(I)?u.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,lt,qe,I.width,I.height):i.renderbufferStorage(i.RENDERBUFFER,qe,I.width,I.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function _t(B,I){if(I&&I.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,B),!(I.depthTexture&&I.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(I.depthTexture).__webglTexture||I.depthTexture.image.width!==I.width||I.depthTexture.image.height!==I.height)&&(I.depthTexture.image.width=I.width,I.depthTexture.image.height=I.height,I.depthTexture.needsUpdate=!0),te(I.depthTexture,0);let be=n.get(I.depthTexture).__webglTexture,Ee=ft(I);if(I.depthTexture.format===Br)Ze(I)?u.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,be,0,Ee):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,be,0);else if(I.depthTexture.format===As)Ze(I)?u.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,be,0,Ee):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,be,0);else throw new Error("Unknown depthTexture format")}function dt(B){let I=n.get(B),j=B.isWebGLCubeRenderTarget===!0;if(B.depthTexture&&!I.__autoAllocateDepthBuffer){if(j)throw new Error("target.depthTexture not supported in Cube render targets");_t(I.__webglFramebuffer,B)}else if(j){I.__webglDepthbuffer=[];for(let be=0;be<6;be++)t.bindFramebuffer(i.FRAMEBUFFER,I.__webglFramebuffer[be]),I.__webglDepthbuffer[be]=i.createRenderbuffer(),Ye(I.__webglDepthbuffer[be],B,!1)}else t.bindFramebuffer(i.FRAMEBUFFER,I.__webglFramebuffer),I.__webglDepthbuffer=i.createRenderbuffer(),Ye(I.__webglDepthbuffer,B,!1);t.bindFramebuffer(i.FRAMEBUFFER,null)}function wt(B,I,j){let be=n.get(B);I!==void 0&&Qe(be.__webglFramebuffer,B,B.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),j!==void 0&&dt(B)}function ne(B){let I=B.texture,j=n.get(B),be=n.get(I);B.addEventListener("dispose",G),B.isWebGLMultipleRenderTargets!==!0&&(be.__webglTexture===void 0&&(be.__webglTexture=i.createTexture()),be.__version=I.version,o.memory.textures++);let Ee=B.isWebGLCubeRenderTarget===!0,we=B.isWebGLMultipleRenderTargets===!0,et=y(B)||a;if(Ee){j.__webglFramebuffer=[];for(let ze=0;ze<6;ze++)if(a&&I.mipmaps&&I.mipmaps.length>0){j.__webglFramebuffer[ze]=[];for(let qe=0;qe<I.mipmaps.length;qe++)j.__webglFramebuffer[ze][qe]=i.createFramebuffer()}else j.__webglFramebuffer[ze]=i.createFramebuffer()}else{if(a&&I.mipmaps&&I.mipmaps.length>0){j.__webglFramebuffer=[];for(let ze=0;ze<I.mipmaps.length;ze++)j.__webglFramebuffer[ze]=i.createFramebuffer()}else j.__webglFramebuffer=i.createFramebuffer();if(we)if(r.drawBuffers){let ze=B.texture;for(let qe=0,lt=ze.length;qe<lt;qe++){let mt=n.get(ze[qe]);mt.__webglTexture===void 0&&(mt.__webglTexture=i.createTexture(),o.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(a&&B.samples>0&&Ze(B)===!1){let ze=we?I:[I];j.__webglMultisampledFramebuffer=i.createFramebuffer(),j.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let qe=0;qe<ze.length;qe++){let lt=ze[qe];j.__webglColorRenderbuffer[qe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,j.__webglColorRenderbuffer[qe]);let mt=s.convert(lt.format,lt.colorSpace),_e=s.convert(lt.type),Pt=P(lt.internalFormat,mt,_e,lt.colorSpace,B.isXRRenderTarget===!0),St=ft(B);i.renderbufferStorageMultisample(i.RENDERBUFFER,St,Pt,B.width,B.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+qe,i.RENDERBUFFER,j.__webglColorRenderbuffer[qe])}i.bindRenderbuffer(i.RENDERBUFFER,null),B.depthBuffer&&(j.__webglDepthRenderbuffer=i.createRenderbuffer(),Ye(j.__webglDepthRenderbuffer,B,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Ee){t.bindTexture(i.TEXTURE_CUBE_MAP,be.__webglTexture),se(i.TEXTURE_CUBE_MAP,I,et);for(let ze=0;ze<6;ze++)if(a&&I.mipmaps&&I.mipmaps.length>0)for(let qe=0;qe<I.mipmaps.length;qe++)Qe(j.__webglFramebuffer[ze][qe],B,I,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,qe);else Qe(j.__webglFramebuffer[ze],B,I,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,0);E(I,et)&&S(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(we){let ze=B.texture;for(let qe=0,lt=ze.length;qe<lt;qe++){let mt=ze[qe],_e=n.get(mt);t.bindTexture(i.TEXTURE_2D,_e.__webglTexture),se(i.TEXTURE_2D,mt,et),Qe(j.__webglFramebuffer,B,mt,i.COLOR_ATTACHMENT0+qe,i.TEXTURE_2D,0),E(mt,et)&&S(i.TEXTURE_2D)}t.unbindTexture()}else{let ze=i.TEXTURE_2D;if((B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(a?ze=B.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(ze,be.__webglTexture),se(ze,I,et),a&&I.mipmaps&&I.mipmaps.length>0)for(let qe=0;qe<I.mipmaps.length;qe++)Qe(j.__webglFramebuffer[qe],B,I,i.COLOR_ATTACHMENT0,ze,qe);else Qe(j.__webglFramebuffer,B,I,i.COLOR_ATTACHMENT0,ze,0);E(I,et)&&S(ze),t.unbindTexture()}B.depthBuffer&&dt(B)}function an(B){let I=y(B)||a,j=B.isWebGLMultipleRenderTargets===!0?B.texture:[B.texture];for(let be=0,Ee=j.length;be<Ee;be++){let we=j[be];if(E(we,I)){let et=B.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,ze=n.get(we).__webglTexture;t.bindTexture(et,ze),S(et),t.unbindTexture()}}}function je(B){if(a&&B.samples>0&&Ze(B)===!1){let I=B.isWebGLMultipleRenderTargets?B.texture:[B.texture],j=B.width,be=B.height,Ee=i.COLOR_BUFFER_BIT,we=[],et=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ze=n.get(B),qe=B.isWebGLMultipleRenderTargets===!0;if(qe)for(let lt=0;lt<I.length;lt++)t.bindFramebuffer(i.FRAMEBUFFER,ze.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ze.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ze.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ze.__webglFramebuffer);for(let lt=0;lt<I.length;lt++){we.push(i.COLOR_ATTACHMENT0+lt),B.depthBuffer&&we.push(et);let mt=ze.__ignoreDepthValues!==void 0?ze.__ignoreDepthValues:!1;if(mt===!1&&(B.depthBuffer&&(Ee|=i.DEPTH_BUFFER_BIT),B.stencilBuffer&&(Ee|=i.STENCIL_BUFFER_BIT)),qe&&i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ze.__webglColorRenderbuffer[lt]),mt===!0&&(i.invalidateFramebuffer(i.READ_FRAMEBUFFER,[et]),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[et])),qe){let _e=n.get(I[lt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,_e,0)}i.blitFramebuffer(0,0,j,be,0,0,j,be,Ee,i.NEAREST),h&&i.invalidateFramebuffer(i.READ_FRAMEBUFFER,we)}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),qe)for(let lt=0;lt<I.length;lt++){t.bindFramebuffer(i.FRAMEBUFFER,ze.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.RENDERBUFFER,ze.__webglColorRenderbuffer[lt]);let mt=n.get(I[lt]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ze.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.TEXTURE_2D,mt,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ze.__webglMultisampledFramebuffer)}}function ft(B){return Math.min(r.maxSamples,B.samples)}function Ze(B){let I=n.get(B);return a&&B.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&I.__useRenderToTexture!==!1}function Pe(B){let I=o.render.frame;f.get(B)!==I&&(f.set(B,I),B.update())}function Mt(B,I){let j=B.colorSpace,be=B.format,Ee=B.type;return B.isCompressedTexture===!0||B.isVideoTexture===!0||B.format===uu||j!==mn&&j!==Jn&&(Gt.getTransfer(j)===nn?a===!1?e.has("EXT_sRGB")===!0&&be===Zn?(B.format=uu,B.minFilter=Ln,B.generateMipmaps=!1):I=Ya.sRGBToLinear(I):(be!==Zn||Ee!==rr)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",j)),I}this.allocateTextureUnit=W,this.resetTextureUnits=Ae,this.setTexture2D=te,this.setTexture2DArray=oe,this.setTexture3D=ue,this.setTextureCube=fe,this.rebindTextures=wt,this.setupRenderTarget=ne,this.updateRenderTargetMipmap=an,this.updateMultisampleRenderTarget=je,this.setupDepthRenderbuffer=dt,this.setupFrameBufferTexture=Qe,this.useMultisampledRTT=Ze}function KM(i,e,t){let n=t.isWebGL2;function r(s,o=Jn){let a,u=Gt.getTransfer(o);if(s===rr)return i.UNSIGNED_BYTE;if(s===xp)return i.UNSIGNED_SHORT_4_4_4_4;if(s===bp)return i.UNSIGNED_SHORT_5_5_5_1;if(s===Av)return i.BYTE;if(s===Tv)return i.SHORT;if(s===Gu)return i.UNSIGNED_SHORT;if(s===_p)return i.INT;if(s===er)return i.UNSIGNED_INT;if(s===Di)return i.FLOAT;if(s===To)return n?i.HALF_FLOAT:(a=e.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(s===Rv)return i.ALPHA;if(s===Zn)return i.RGBA;if(s===Cv)return i.LUMINANCE;if(s===Pv)return i.LUMINANCE_ALPHA;if(s===Br)return i.DEPTH_COMPONENT;if(s===As)return i.DEPTH_STENCIL;if(s===uu)return a=e.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(s===Iv)return i.RED;if(s===Mp)return i.RED_INTEGER;if(s===Lv)return i.RG;if(s===Sp)return i.RG_INTEGER;if(s===wp)return i.RGBA_INTEGER;if(s===El||s===Al||s===Tl||s===Rl)if(u===nn)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(s===El)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===Al)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===Tl)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===Rl)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(s===El)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===Al)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===Tl)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===Rl)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===Nf||s===Of||s===Uf||s===Ff)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(s===Nf)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===Of)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===Uf)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===Ff)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===Ep)return a=e.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(s===Bf||s===kf)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(s===Bf)return u===nn?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(s===kf)return u===nn?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(s===zf||s===Hf||s===Vf||s===Gf||s===Wf||s===Xf||s===qf||s===Kf||s===Yf||s===jf||s===Zf||s===Jf||s===$f||s===Qf)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(s===zf)return u===nn?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===Hf)return u===nn?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===Vf)return u===nn?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===Gf)return u===nn?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===Wf)return u===nn?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===Xf)return u===nn?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===qf)return u===nn?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===Kf)return u===nn?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===Yf)return u===nn?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===jf)return u===nn?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===Zf)return u===nn?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===Jf)return u===nn?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===$f)return u===nn?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===Qf)return u===nn?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===Cl||s===ed||s===td)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(s===Cl)return u===nn?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===ed)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===td)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===Dv||s===nd||s===id||s===rd)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(s===Cl)return a.COMPRESSED_RED_RGTC1_EXT;if(s===nd)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===id)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===rd)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===Fr?n?i.UNSIGNED_INT_24_8:(a=e.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):i[s]!==void 0?i[s]:null}return{convert:r}}var wu=class extends Mn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},$n=class extends cn{constructor(){super(),this.isGroup=!0,this.type="Group"}},YM={type:"move"},Eo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new $n,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new $n,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new $n,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,o=null,a=this._targetRay,u=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){o=!0;for(let x of e.hand.values()){let y=t.getJointPose(x,n),g=this._getHandJoint(h,x);y!==null&&(g.matrix.fromArray(y.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=y.radius),g.visible=y!==null}let f=h.joints["index-finger-tip"],d=h.joints["thumb-tip"],m=f.position.distanceTo(d.position),v=.02,M=.005;h.inputState.pinching&&m>v+M?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&m<=v-M&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else u!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(u.matrix.fromArray(s.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,s.linearVelocity?(u.hasLinearVelocity=!0,u.linearVelocity.copy(s.linearVelocity)):u.hasLinearVelocity=!1,s.angularVelocity?(u.hasAngularVelocity=!0,u.angularVelocity.copy(s.angularVelocity)):u.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(YM)))}return a!==null&&(a.visible=r!==null),u!==null&&(u.visible=s!==null),h!==null&&(h.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new $n;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Eu=class extends or{constructor(e,t){super();let n=this,r=null,s=1,o=null,a="local-floor",u=1,h=null,f=null,d=null,m=null,v=null,M=null,x=t.getContextAttributes(),y=null,g=null,E=[],S=[],P=new yt,k=null,D=new Mn;D.layers.enable(1),D.viewport=new Kt;let A=new Mn;A.layers.enable(2),A.viewport=new Kt;let G=[D,A],C=new wu;C.layers.enable(1),C.layers.enable(2);let L=null,Z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(se){let ve=E[se];return ve===void 0&&(ve=new Eo,E[se]=ve),ve.getTargetRaySpace()},this.getControllerGrip=function(se){let ve=E[se];return ve===void 0&&(ve=new Eo,E[se]=ve),ve.getGripSpace()},this.getHand=function(se){let ve=E[se];return ve===void 0&&(ve=new Eo,E[se]=ve),ve.getHandSpace()};function ce(se){let ve=S.indexOf(se.inputSource);if(ve===-1)return;let Le=E[ve];Le!==void 0&&(Le.update(se.inputSource,se.frame,h||o),Le.dispatchEvent({type:se.type,data:se.inputSource}))}function Ae(){r.removeEventListener("select",ce),r.removeEventListener("selectstart",ce),r.removeEventListener("selectend",ce),r.removeEventListener("squeeze",ce),r.removeEventListener("squeezestart",ce),r.removeEventListener("squeezeend",ce),r.removeEventListener("end",Ae),r.removeEventListener("inputsourceschange",W);for(let se=0;se<E.length;se++){let ve=S[se];ve!==null&&(S[se]=null,E[se].disconnect(ve))}L=null,Z=null,e.setRenderTarget(y),v=null,m=null,d=null,r=null,g=null,Xe.stop(),n.isPresenting=!1,e.setPixelRatio(k),e.setSize(P.width,P.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(se){s=se,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(se){a=se,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||o},this.setReferenceSpace=function(se){h=se},this.getBaseLayer=function(){return m!==null?m:v},this.getBinding=function(){return d},this.getFrame=function(){return M},this.getSession=function(){return r},this.setSession=async function(se){if(r=se,r!==null){if(y=e.getRenderTarget(),r.addEventListener("select",ce),r.addEventListener("selectstart",ce),r.addEventListener("selectend",ce),r.addEventListener("squeeze",ce),r.addEventListener("squeezestart",ce),r.addEventListener("squeezeend",ce),r.addEventListener("end",Ae),r.addEventListener("inputsourceschange",W),x.xrCompatible!==!0&&await t.makeXRCompatible(),k=e.getPixelRatio(),e.getSize(P),r.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let ve={antialias:r.renderState.layers===void 0?x.antialias:!0,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:s};v=new XRWebGLLayer(r,t,ve),r.updateRenderState({baseLayer:v}),e.setPixelRatio(1),e.setSize(v.framebufferWidth,v.framebufferHeight,!1),g=new Oi(v.framebufferWidth,v.framebufferHeight,{format:Zn,type:rr,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil})}else{let ve=null,Le=null,Je=null;x.depth&&(Je=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ve=x.stencil?As:Br,Le=x.stencil?Fr:er);let Qe={colorFormat:t.RGBA8,depthFormat:Je,scaleFactor:s};d=new XRWebGLBinding(r,t),m=d.createProjectionLayer(Qe),r.updateRenderState({layers:[m]}),e.setPixelRatio(1),e.setSize(m.textureWidth,m.textureHeight,!1),g=new Oi(m.textureWidth,m.textureHeight,{format:Zn,type:rr,depthTexture:new ic(m.textureWidth,m.textureHeight,Le,void 0,void 0,void 0,void 0,void 0,void 0,ve),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0});let Ye=e.properties.get(g);Ye.__ignoreDepthValues=m.ignoreDepthValues}g.isXRRenderTarget=!0,this.setFoveation(u),h=null,o=await r.requestReferenceSpace(a),Xe.setContext(r),Xe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode};function W(se){for(let ve=0;ve<se.removed.length;ve++){let Le=se.removed[ve],Je=S.indexOf(Le);Je>=0&&(S[Je]=null,E[Je].disconnect(Le))}for(let ve=0;ve<se.added.length;ve++){let Le=se.added[ve],Je=S.indexOf(Le);if(Je===-1){for(let Ye=0;Ye<E.length;Ye++)if(Ye>=S.length){S.push(Le),Je=Ye;break}else if(S[Ye]===null){S[Ye]=Le,Je=Ye;break}if(Je===-1)break}let Qe=E[Je];Qe&&Qe.connect(Le)}}let X=new V,te=new V;function oe(se,ve,Le){X.setFromMatrixPosition(ve.matrixWorld),te.setFromMatrixPosition(Le.matrixWorld);let Je=X.distanceTo(te),Qe=ve.projectionMatrix.elements,Ye=Le.projectionMatrix.elements,_t=Qe[14]/(Qe[10]-1),dt=Qe[14]/(Qe[10]+1),wt=(Qe[9]+1)/Qe[5],ne=(Qe[9]-1)/Qe[5],an=(Qe[8]-1)/Qe[0],je=(Ye[8]+1)/Ye[0],ft=_t*an,Ze=_t*je,Pe=Je/(-an+je),Mt=Pe*-an;ve.matrixWorld.decompose(se.position,se.quaternion,se.scale),se.translateX(Mt),se.translateZ(Pe),se.matrixWorld.compose(se.position,se.quaternion,se.scale),se.matrixWorldInverse.copy(se.matrixWorld).invert();let B=_t+Pe,I=dt+Pe,j=ft-Mt,be=Ze+(Je-Mt),Ee=wt*dt/I*B,we=ne*dt/I*B;se.projectionMatrix.makePerspective(j,be,Ee,we,B,I),se.projectionMatrixInverse.copy(se.projectionMatrix).invert()}function ue(se,ve){ve===null?se.matrixWorld.copy(se.matrix):se.matrixWorld.multiplyMatrices(ve.matrixWorld,se.matrix),se.matrixWorldInverse.copy(se.matrixWorld).invert()}this.updateCamera=function(se){if(r===null)return;C.near=A.near=D.near=se.near,C.far=A.far=D.far=se.far,(L!==C.near||Z!==C.far)&&(r.updateRenderState({depthNear:C.near,depthFar:C.far}),L=C.near,Z=C.far);let ve=se.parent,Le=C.cameras;ue(C,ve);for(let Je=0;Je<Le.length;Je++)ue(Le[Je],ve);Le.length===2?oe(C,D,A):C.projectionMatrix.copy(D.projectionMatrix),fe(se,C,ve)};function fe(se,ve,Le){Le===null?se.matrix.copy(ve.matrixWorld):(se.matrix.copy(Le.matrixWorld),se.matrix.invert(),se.matrix.multiply(ve.matrixWorld)),se.matrix.decompose(se.position,se.quaternion,se.scale),se.updateMatrixWorld(!0),se.projectionMatrix.copy(ve.projectionMatrix),se.projectionMatrixInverse.copy(ve.projectionMatrixInverse),se.isPerspectiveCamera&&(se.fov=Rs*2*Math.atan(1/se.projectionMatrix.elements[5]),se.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(m===null&&v===null))return u},this.setFoveation=function(se){u=se,m!==null&&(m.fixedFoveation=se),v!==null&&v.fixedFoveation!==void 0&&(v.fixedFoveation=se)};let xe=null;function Te(se,ve){if(f=ve.getViewerPose(h||o),M=ve,f!==null){let Le=f.views;v!==null&&(e.setRenderTargetFramebuffer(g,v.framebuffer),e.setRenderTarget(g));let Je=!1;Le.length!==C.cameras.length&&(C.cameras.length=0,Je=!0);for(let Qe=0;Qe<Le.length;Qe++){let Ye=Le[Qe],_t=null;if(v!==null)_t=v.getViewport(Ye);else{let wt=d.getViewSubImage(m,Ye);_t=wt.viewport,Qe===0&&(e.setRenderTargetTextures(g,wt.colorTexture,m.ignoreDepthValues?void 0:wt.depthStencilTexture),e.setRenderTarget(g))}let dt=G[Qe];dt===void 0&&(dt=new Mn,dt.layers.enable(Qe),dt.viewport=new Kt,G[Qe]=dt),dt.matrix.fromArray(Ye.transform.matrix),dt.matrix.decompose(dt.position,dt.quaternion,dt.scale),dt.projectionMatrix.fromArray(Ye.projectionMatrix),dt.projectionMatrixInverse.copy(dt.projectionMatrix).invert(),dt.viewport.set(_t.x,_t.y,_t.width,_t.height),Qe===0&&(C.matrix.copy(dt.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),Je===!0&&C.cameras.push(dt)}}for(let Le=0;Le<E.length;Le++){let Je=S[Le],Qe=E[Le];Je!==null&&Qe!==void 0&&Qe.update(Je,ve,h||o)}xe&&xe(se,ve),ve.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ve}),M=null}let Xe=new Dp;Xe.setAnimationLoop(Te),this.setAnimationLoop=function(se){xe=se},this.dispose=function(){}}};function jM(i,e){function t(y,g){y.matrixAutoUpdate===!0&&y.updateMatrix(),g.value.copy(y.matrix)}function n(y,g){g.color.getRGB(y.fogColor.value,Lp(i)),g.isFog?(y.fogNear.value=g.near,y.fogFar.value=g.far):g.isFogExp2&&(y.fogDensity.value=g.density)}function r(y,g,E,S,P){g.isMeshBasicMaterial||g.isMeshLambertMaterial?s(y,g):g.isMeshToonMaterial?(s(y,g),d(y,g)):g.isMeshPhongMaterial?(s(y,g),f(y,g)):g.isMeshStandardMaterial?(s(y,g),m(y,g),g.isMeshPhysicalMaterial&&v(y,g,P)):g.isMeshMatcapMaterial?(s(y,g),M(y,g)):g.isMeshDepthMaterial?s(y,g):g.isMeshDistanceMaterial?(s(y,g),x(y,g)):g.isMeshNormalMaterial?s(y,g):g.isLineBasicMaterial?(o(y,g),g.isLineDashedMaterial&&a(y,g)):g.isPointsMaterial?u(y,g,E,S):g.isSpriteMaterial?h(y,g):g.isShadowMaterial?(y.color.value.copy(g.color),y.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function s(y,g){y.opacity.value=g.opacity,g.color&&y.diffuse.value.copy(g.color),g.emissive&&y.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(y.map.value=g.map,t(g.map,y.mapTransform)),g.alphaMap&&(y.alphaMap.value=g.alphaMap,t(g.alphaMap,y.alphaMapTransform)),g.bumpMap&&(y.bumpMap.value=g.bumpMap,t(g.bumpMap,y.bumpMapTransform),y.bumpScale.value=g.bumpScale,g.side===Un&&(y.bumpScale.value*=-1)),g.normalMap&&(y.normalMap.value=g.normalMap,t(g.normalMap,y.normalMapTransform),y.normalScale.value.copy(g.normalScale),g.side===Un&&y.normalScale.value.negate()),g.displacementMap&&(y.displacementMap.value=g.displacementMap,t(g.displacementMap,y.displacementMapTransform),y.displacementScale.value=g.displacementScale,y.displacementBias.value=g.displacementBias),g.emissiveMap&&(y.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,y.emissiveMapTransform)),g.specularMap&&(y.specularMap.value=g.specularMap,t(g.specularMap,y.specularMapTransform)),g.alphaTest>0&&(y.alphaTest.value=g.alphaTest);let E=e.get(g).envMap;if(E&&(y.envMap.value=E,y.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,y.reflectivity.value=g.reflectivity,y.ior.value=g.ior,y.refractionRatio.value=g.refractionRatio),g.lightMap){y.lightMap.value=g.lightMap;let S=i._useLegacyLights===!0?Math.PI:1;y.lightMapIntensity.value=g.lightMapIntensity*S,t(g.lightMap,y.lightMapTransform)}g.aoMap&&(y.aoMap.value=g.aoMap,y.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,y.aoMapTransform))}function o(y,g){y.diffuse.value.copy(g.color),y.opacity.value=g.opacity,g.map&&(y.map.value=g.map,t(g.map,y.mapTransform))}function a(y,g){y.dashSize.value=g.dashSize,y.totalSize.value=g.dashSize+g.gapSize,y.scale.value=g.scale}function u(y,g,E,S){y.diffuse.value.copy(g.color),y.opacity.value=g.opacity,y.size.value=g.size*E,y.scale.value=S*.5,g.map&&(y.map.value=g.map,t(g.map,y.uvTransform)),g.alphaMap&&(y.alphaMap.value=g.alphaMap,t(g.alphaMap,y.alphaMapTransform)),g.alphaTest>0&&(y.alphaTest.value=g.alphaTest)}function h(y,g){y.diffuse.value.copy(g.color),y.opacity.value=g.opacity,y.rotation.value=g.rotation,g.map&&(y.map.value=g.map,t(g.map,y.mapTransform)),g.alphaMap&&(y.alphaMap.value=g.alphaMap,t(g.alphaMap,y.alphaMapTransform)),g.alphaTest>0&&(y.alphaTest.value=g.alphaTest)}function f(y,g){y.specular.value.copy(g.specular),y.shininess.value=Math.max(g.shininess,1e-4)}function d(y,g){g.gradientMap&&(y.gradientMap.value=g.gradientMap)}function m(y,g){y.metalness.value=g.metalness,g.metalnessMap&&(y.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,y.metalnessMapTransform)),y.roughness.value=g.roughness,g.roughnessMap&&(y.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,y.roughnessMapTransform)),e.get(g).envMap&&(y.envMapIntensity.value=g.envMapIntensity)}function v(y,g,E){y.ior.value=g.ior,g.sheen>0&&(y.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),y.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(y.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,y.sheenColorMapTransform)),g.sheenRoughnessMap&&(y.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,y.sheenRoughnessMapTransform))),g.clearcoat>0&&(y.clearcoat.value=g.clearcoat,y.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(y.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,y.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(y.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,y.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(y.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,y.clearcoatNormalMapTransform),y.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Un&&y.clearcoatNormalScale.value.negate())),g.iridescence>0&&(y.iridescence.value=g.iridescence,y.iridescenceIOR.value=g.iridescenceIOR,y.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],y.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(y.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,y.iridescenceMapTransform)),g.iridescenceThicknessMap&&(y.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,y.iridescenceThicknessMapTransform))),g.transmission>0&&(y.transmission.value=g.transmission,y.transmissionSamplerMap.value=E.texture,y.transmissionSamplerSize.value.set(E.width,E.height),g.transmissionMap&&(y.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,y.transmissionMapTransform)),y.thickness.value=g.thickness,g.thicknessMap&&(y.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,y.thicknessMapTransform)),y.attenuationDistance.value=g.attenuationDistance,y.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(y.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(y.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,y.anisotropyMapTransform))),y.specularIntensity.value=g.specularIntensity,y.specularColor.value.copy(g.specularColor),g.specularColorMap&&(y.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,y.specularColorMapTransform)),g.specularIntensityMap&&(y.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,y.specularIntensityMapTransform))}function M(y,g){g.matcap&&(y.matcap.value=g.matcap)}function x(y,g){let E=e.get(g).light;y.referencePosition.value.setFromMatrixPosition(E.matrixWorld),y.nearDistance.value=E.shadow.camera.near,y.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function ZM(i,e,t,n){let r={},s={},o=[],a=t.isWebGL2?i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS):0;function u(E,S){let P=S.program;n.uniformBlockBinding(E,P)}function h(E,S){let P=r[E.id];P===void 0&&(M(E),P=f(E),r[E.id]=P,E.addEventListener("dispose",y));let k=S.program;n.updateUBOMapping(E,k);let D=e.render.frame;s[E.id]!==D&&(m(E),s[E.id]=D)}function f(E){let S=d();E.__bindingPointIndex=S;let P=i.createBuffer(),k=E.__size,D=E.usage;return i.bindBuffer(i.UNIFORM_BUFFER,P),i.bufferData(i.UNIFORM_BUFFER,k,D),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,S,P),P}function d(){for(let E=0;E<a;E++)if(o.indexOf(E)===-1)return o.push(E),E;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function m(E){let S=r[E.id],P=E.uniforms,k=E.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let D=0,A=P.length;D<A;D++){let G=Array.isArray(P[D])?P[D]:[P[D]];for(let C=0,L=G.length;C<L;C++){let Z=G[C];if(v(Z,D,C,k)===!0){let ce=Z.__offset,Ae=Array.isArray(Z.value)?Z.value:[Z.value],W=0;for(let X=0;X<Ae.length;X++){let te=Ae[X],oe=x(te);typeof te=="number"||typeof te=="boolean"?(Z.__data[0]=te,i.bufferSubData(i.UNIFORM_BUFFER,ce+W,Z.__data)):te.isMatrix3?(Z.__data[0]=te.elements[0],Z.__data[1]=te.elements[1],Z.__data[2]=te.elements[2],Z.__data[3]=0,Z.__data[4]=te.elements[3],Z.__data[5]=te.elements[4],Z.__data[6]=te.elements[5],Z.__data[7]=0,Z.__data[8]=te.elements[6],Z.__data[9]=te.elements[7],Z.__data[10]=te.elements[8],Z.__data[11]=0):(te.toArray(Z.__data,W),W+=oe.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,ce,Z.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function v(E,S,P,k){let D=E.value,A=S+"_"+P;if(k[A]===void 0)return typeof D=="number"||typeof D=="boolean"?k[A]=D:k[A]=D.clone(),!0;{let G=k[A];if(typeof D=="number"||typeof D=="boolean"){if(G!==D)return k[A]=D,!0}else if(G.equals(D)===!1)return G.copy(D),!0}return!1}function M(E){let S=E.uniforms,P=0,k=16;for(let A=0,G=S.length;A<G;A++){let C=Array.isArray(S[A])?S[A]:[S[A]];for(let L=0,Z=C.length;L<Z;L++){let ce=C[L],Ae=Array.isArray(ce.value)?ce.value:[ce.value];for(let W=0,X=Ae.length;W<X;W++){let te=Ae[W],oe=x(te),ue=P%k;ue!==0&&k-ue<oe.boundary&&(P+=k-ue),ce.__data=new Float32Array(oe.storage/Float32Array.BYTES_PER_ELEMENT),ce.__offset=P,P+=oe.storage}}}let D=P%k;return D>0&&(P+=k-D),E.__size=P,E.__cache={},this}function x(E){let S={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(S.boundary=4,S.storage=4):E.isVector2?(S.boundary=8,S.storage=8):E.isVector3||E.isColor?(S.boundary=16,S.storage=12):E.isVector4?(S.boundary=16,S.storage=16):E.isMatrix3?(S.boundary=48,S.storage=48):E.isMatrix4?(S.boundary=64,S.storage=64):E.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",E),S}function y(E){let S=E.target;S.removeEventListener("dispose",y);let P=o.indexOf(S.__bindingPointIndex);o.splice(P,1),i.deleteBuffer(r[S.id]),delete r[S.id],delete s[S.id]}function g(){for(let E in r)i.deleteBuffer(r[E]);o=[],r={},s={}}return{bind:u,update:h,dispose:g}}var Gr=class{constructor(e={}){let{canvas:t=sy(),context:n=null,depth:r=!0,stencil:s=!0,alpha:o=!1,antialias:a=!1,premultipliedAlpha:u=!0,preserveDrawingBuffer:h=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:d=!1}=e;this.isWebGLRenderer=!0;let m;n!==null?m=n.getContextAttributes().alpha:m=o;let v=new Uint32Array(4),M=new Int32Array(4),x=null,y=null,g=[],E=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=rn,this._useLegacyLights=!1,this.toneMapping=ir,this.toneMappingExposure=1;let S=this,P=!1,k=0,D=0,A=null,G=-1,C=null,L=new Kt,Z=new Kt,ce=null,Ae=new rt(0),W=0,X=t.width,te=t.height,oe=1,ue=null,fe=null,xe=new Kt(0,0,X,te),Te=new Kt(0,0,X,te),Xe=!1,se=new Po,ve=!1,Le=!1,Je=null,Qe=new Et,Ye=new yt,_t=new V,dt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function wt(){return A===null?oe:1}let ne=n;function an(N,J){for(let ie=0;ie<N.length;ie++){let R=N[ie],O=t.getContext(R,J);if(O!==null)return O}return null}try{let N={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:u,preserveDrawingBuffer:h,powerPreference:f,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r160"),t.addEventListener("webglcontextlost",Ce,!1),t.addEventListener("webglcontextrestored",H,!1),t.addEventListener("webglcontextcreationerror",Ie,!1),ne===null){let J=["webgl2","webgl","experimental-webgl"];if(S.isWebGL1Renderer===!0&&J.shift(),ne=an(J,N),ne===null)throw an(J)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&ne instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),ne.getShaderPrecisionFormat===void 0&&(ne.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(N){throw console.error("THREE.WebGLRenderer: "+N.message),N}let je,ft,Ze,Pe,Mt,B,I,j,be,Ee,we,et,ze,qe,lt,mt,_e,Pt,St,pt,it,Ke,ot,Ut;function Xt(){je=new mb(ne),ft=new lb(ne,je,e),je.init(ft),Ke=new KM(ne,je,ft),Ze=new XM(ne,je,ft),Pe=new yb(ne),Mt=new DM,B=new qM(ne,je,Ze,Mt,ft,Ke,Pe),I=new hb(S),j=new pb(S),be=new Ay(ne,ft),ot=new ab(ne,je,be,ft),Ee=new gb(ne,be,Pe,ot),we=new Mb(ne,Ee,be,Pe),St=new bb(ne,ft,B),mt=new ub(Mt),et=new LM(S,I,j,je,ft,ot,mt),ze=new jM(S,Mt),qe=new OM,lt=new HM(je,ft),Pt=new ob(S,I,j,Ze,we,m,u),_e=new WM(S,we,ft),Ut=new ZM(ne,Pe,ft,Ze),pt=new cb(ne,je,Pe,ft),it=new vb(ne,je,Pe,ft),Pe.programs=et.programs,S.capabilities=ft,S.extensions=je,S.properties=Mt,S.renderLists=qe,S.shadowMap=_e,S.state=Ze,S.info=Pe}Xt();let gt=new Eu(S,ne);this.xr=gt,this.getContext=function(){return ne},this.getContextAttributes=function(){return ne.getContextAttributes()},this.forceContextLoss=function(){let N=je.get("WEBGL_lose_context");N&&N.loseContext()},this.forceContextRestore=function(){let N=je.get("WEBGL_lose_context");N&&N.restoreContext()},this.getPixelRatio=function(){return oe},this.setPixelRatio=function(N){N!==void 0&&(oe=N,this.setSize(X,te,!1))},this.getSize=function(N){return N.set(X,te)},this.setSize=function(N,J,ie=!0){if(gt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=N,te=J,t.width=Math.floor(N*oe),t.height=Math.floor(J*oe),ie===!0&&(t.style.width=N+"px",t.style.height=J+"px"),this.setViewport(0,0,N,J)},this.getDrawingBufferSize=function(N){return N.set(X*oe,te*oe).floor()},this.setDrawingBufferSize=function(N,J,ie){X=N,te=J,oe=ie,t.width=Math.floor(N*ie),t.height=Math.floor(J*ie),this.setViewport(0,0,N,J)},this.getCurrentViewport=function(N){return N.copy(L)},this.getViewport=function(N){return N.copy(xe)},this.setViewport=function(N,J,ie,R){N.isVector4?xe.set(N.x,N.y,N.z,N.w):xe.set(N,J,ie,R),Ze.viewport(L.copy(xe).multiplyScalar(oe).floor())},this.getScissor=function(N){return N.copy(Te)},this.setScissor=function(N,J,ie,R){N.isVector4?Te.set(N.x,N.y,N.z,N.w):Te.set(N,J,ie,R),Ze.scissor(Z.copy(Te).multiplyScalar(oe).floor())},this.getScissorTest=function(){return Xe},this.setScissorTest=function(N){Ze.setScissorTest(Xe=N)},this.setOpaqueSort=function(N){ue=N},this.setTransparentSort=function(N){fe=N},this.getClearColor=function(N){return N.copy(Pt.getClearColor())},this.setClearColor=function(){Pt.setClearColor.apply(Pt,arguments)},this.getClearAlpha=function(){return Pt.getClearAlpha()},this.setClearAlpha=function(){Pt.setClearAlpha.apply(Pt,arguments)},this.clear=function(N=!0,J=!0,ie=!0){let R=0;if(N){let O=!1;if(A!==null){let q=A.texture.format;O=q===wp||q===Sp||q===Mp}if(O){let q=A.texture.type,$=q===rr||q===er||q===Gu||q===Fr||q===xp||q===bp,ge=Pt.getClearColor(),Re=Pt.getClearAlpha(),Oe=ge.r,Ge=ge.g,Ue=ge.b;$?(v[0]=Oe,v[1]=Ge,v[2]=Ue,v[3]=Re,ne.clearBufferuiv(ne.COLOR,0,v)):(M[0]=Oe,M[1]=Ge,M[2]=Ue,M[3]=Re,ne.clearBufferiv(ne.COLOR,0,M))}else R|=ne.COLOR_BUFFER_BIT}J&&(R|=ne.DEPTH_BUFFER_BIT),ie&&(R|=ne.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ne.clear(R)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Ce,!1),t.removeEventListener("webglcontextrestored",H,!1),t.removeEventListener("webglcontextcreationerror",Ie,!1),qe.dispose(),lt.dispose(),Mt.dispose(),I.dispose(),j.dispose(),we.dispose(),ot.dispose(),Ut.dispose(),et.dispose(),gt.dispose(),gt.removeEventListener("sessionstart",He),gt.removeEventListener("sessionend",It),Je&&(Je.dispose(),Je=null),Qt.stop()};function Ce(N){N.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function H(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;let N=Pe.autoReset,J=_e.enabled,ie=_e.autoUpdate,R=_e.needsUpdate,O=_e.type;Xt(),Pe.autoReset=N,_e.enabled=J,_e.autoUpdate=ie,_e.needsUpdate=R,_e.type=O}function Ie(N){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",N.statusMessage)}function De(N){let J=N.target;J.removeEventListener("dispose",De),st(J)}function st(N){$e(N),Mt.remove(N)}function $e(N){let J=Mt.get(N).programs;J!==void 0&&(J.forEach(function(ie){et.releaseProgram(ie)}),N.isShaderMaterial&&et.releaseShaderCache(N))}this.renderBufferDirect=function(N,J,ie,R,O,q){J===null&&(J=dt);let $=O.isMesh&&O.matrixWorld.determinant()<0,ge=wi(N,J,ie,R,O);Ze.setMaterial(R,$);let Re=ie.index,Oe=1;if(R.wireframe===!0){if(Re=Ee.getWireframeAttribute(ie),Re===void 0)return;Oe=2}let Ge=ie.drawRange,Ue=ie.attributes.position,Tt=Ge.start*Oe,Bt=(Ge.start+Ge.count)*Oe;q!==null&&(Tt=Math.max(Tt,q.start*Oe),Bt=Math.min(Bt,(q.start+q.count)*Oe)),Re!==null?(Tt=Math.max(Tt,0),Bt=Math.min(Bt,Re.count)):Ue!=null&&(Tt=Math.max(Tt,0),Bt=Math.min(Bt,Ue.count));let Ht=Bt-Tt;if(Ht<0||Ht===1/0)return;ot.setup(O,R,ge,ie,Re);let en,Dt=pt;if(Re!==null&&(en=be.get(Re),Dt=it,Dt.setIndex(en)),O.isMesh)R.wireframe===!0?(Ze.setLineWidth(R.wireframeLinewidth*wt()),Dt.setMode(ne.LINES)):Dt.setMode(ne.TRIANGLES);else if(O.isLine){let xt=R.linewidth;xt===void 0&&(xt=1),Ze.setLineWidth(xt*wt()),O.isLineSegments?Dt.setMode(ne.LINES):O.isLineLoop?Dt.setMode(ne.LINE_LOOP):Dt.setMode(ne.LINE_STRIP)}else O.isPoints?Dt.setMode(ne.POINTS):O.isSprite&&Dt.setMode(ne.TRIANGLES);if(O.isBatchedMesh)Dt.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else if(O.isInstancedMesh)Dt.renderInstances(Tt,Ht,O.count);else if(ie.isInstancedBufferGeometry){let xt=ie._maxInstanceCount!==void 0?ie._maxInstanceCount:1/0,Vt=Math.min(ie.instanceCount,xt);Dt.renderInstances(Tt,Ht,Vt)}else Dt.render(Tt,Ht)};function kt(N,J,ie){N.transparent===!0&&N.side===On&&N.forceSinglePass===!1?(N.side=Un,N.needsUpdate=!0,ni(N,J,ie),N.side=_i,N.needsUpdate=!0,ni(N,J,ie),N.side=On):ni(N,J,ie)}this.compile=function(N,J,ie=null){ie===null&&(ie=N),y=lt.get(ie),y.init(),E.push(y),ie.traverseVisible(function(O){O.isLight&&O.layers.test(J.layers)&&(y.pushLight(O),O.castShadow&&y.pushShadow(O))}),N!==ie&&N.traverseVisible(function(O){O.isLight&&O.layers.test(J.layers)&&(y.pushLight(O),O.castShadow&&y.pushShadow(O))}),y.setupLights(S._useLegacyLights);let R=new Set;return N.traverse(function(O){let q=O.material;if(q)if(Array.isArray(q))for(let $=0;$<q.length;$++){let ge=q[$];kt(ge,ie,O),R.add(ge)}else kt(q,ie,O),R.add(q)}),E.pop(),y=null,R},this.compileAsync=function(N,J,ie=null){let R=this.compile(N,J,ie);return new Promise(O=>{function q(){if(R.forEach(function($){Mt.get($).currentProgram.isReady()&&R.delete($)}),R.size===0){O(N);return}setTimeout(q,10)}je.get("KHR_parallel_shader_compile")!==null?q():setTimeout(q,10)})};let zt=null;function Wt(N){zt&&zt(N)}function He(){Qt.stop()}function It(){Qt.start()}let Qt=new Dp;Qt.setAnimationLoop(Wt),typeof self<"u"&&Qt.setContext(self),this.setAnimationLoop=function(N){zt=N,gt.setAnimationLoop(N),N===null?Qt.stop():Qt.start()},gt.addEventListener("sessionstart",He),gt.addEventListener("sessionend",It),this.render=function(N,J){if(J!==void 0&&J.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),J.parent===null&&J.matrixWorldAutoUpdate===!0&&J.updateMatrixWorld(),gt.enabled===!0&&gt.isPresenting===!0&&(gt.cameraAutoUpdate===!0&&gt.updateCamera(J),J=gt.getCamera()),N.isScene===!0&&N.onBeforeRender(S,N,J,A),y=lt.get(N,E.length),y.init(),E.push(y),Qe.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),se.setFromProjectionMatrix(Qe),Le=this.localClippingEnabled,ve=mt.init(this.clippingPlanes,Le),x=qe.get(N,g.length),x.init(),g.push(x),xn(N,J,0,S.sortObjects),x.finish(),S.sortObjects===!0&&x.sort(ue,fe),this.info.render.frame++,ve===!0&&mt.beginShadows();let ie=y.state.shadowsArray;if(_e.render(ie,N,J),ve===!0&&mt.endShadows(),this.info.autoReset===!0&&this.info.reset(),Pt.render(x,N),y.setupLights(S._useLegacyLights),J.isArrayCamera){let R=J.cameras;for(let O=0,q=R.length;O<q;O++){let $=R[O];Ne(x,N,$,$.viewport)}}else Ne(x,N,J);A!==null&&(B.updateMultisampleRenderTarget(A),B.updateRenderTargetMipmap(A)),N.isScene===!0&&N.onAfterRender(S,N,J),ot.resetDefaultState(),G=-1,C=null,E.pop(),E.length>0?y=E[E.length-1]:y=null,g.pop(),g.length>0?x=g[g.length-1]:x=null};function xn(N,J,ie,R){if(N.visible===!1)return;if(N.layers.test(J.layers)){if(N.isGroup)ie=N.renderOrder;else if(N.isLOD)N.autoUpdate===!0&&N.update(J);else if(N.isLight)y.pushLight(N),N.castShadow&&y.pushShadow(N);else if(N.isSprite){if(!N.frustumCulled||se.intersectsSprite(N)){R&&_t.setFromMatrixPosition(N.matrixWorld).applyMatrix4(Qe);let $=we.update(N),ge=N.material;ge.visible&&x.push(N,$,ge,ie,_t.z,null)}}else if((N.isMesh||N.isLine||N.isPoints)&&(!N.frustumCulled||se.intersectsObject(N))){let $=we.update(N),ge=N.material;if(R&&(N.boundingSphere!==void 0?(N.boundingSphere===null&&N.computeBoundingSphere(),_t.copy(N.boundingSphere.center)):($.boundingSphere===null&&$.computeBoundingSphere(),_t.copy($.boundingSphere.center)),_t.applyMatrix4(N.matrixWorld).applyMatrix4(Qe)),Array.isArray(ge)){let Re=$.groups;for(let Oe=0,Ge=Re.length;Oe<Ge;Oe++){let Ue=Re[Oe],Tt=ge[Ue.materialIndex];Tt&&Tt.visible&&x.push(N,$,Tt,ie,_t.z,Ue)}}else ge.visible&&x.push(N,$,ge,ie,_t.z,null)}}let q=N.children;for(let $=0,ge=q.length;$<ge;$++)xn(q[$],J,ie,R)}function Ne(N,J,ie,R){let O=N.opaque,q=N.transmissive,$=N.transparent;y.setupLightsView(ie),ve===!0&&mt.setGlobalState(S.clippingPlanes,ie),q.length>0&&vr(O,q,J,ie),R&&Ze.viewport(L.copy(R)),O.length>0&&Si(O,J,ie),q.length>0&&Si(q,J,ie),$.length>0&&Si($,J,ie),Ze.buffers.depth.setTest(!0),Ze.buffers.depth.setMask(!0),Ze.buffers.color.setMask(!0),Ze.setPolygonOffset(!1)}function vr(N,J,ie,R){if((ie.isScene===!0?ie.overrideMaterial:null)!==null)return;let q=ft.isWebGL2;Je===null&&(Je=new Oi(1,1,{generateMipmaps:!0,type:je.has("EXT_color_buffer_half_float")?To:rr,minFilter:sr,samples:q?4:0})),S.getDrawingBufferSize(Ye),q?Je.setSize(Ye.x,Ye.y):Je.setSize(Ka(Ye.x),Ka(Ye.y));let $=S.getRenderTarget();S.setRenderTarget(Je),S.getClearColor(Ae),W=S.getClearAlpha(),W<1&&S.setClearColor(16777215,.5),S.clear();let ge=S.toneMapping;S.toneMapping=ir,Si(N,ie,R),B.updateMultisampleRenderTarget(Je),B.updateRenderTargetMipmap(Je);let Re=!1;for(let Oe=0,Ge=J.length;Oe<Ge;Oe++){let Ue=J[Oe],Tt=Ue.object,Bt=Ue.geometry,Ht=Ue.material,en=Ue.group;if(Ht.side===On&&Tt.layers.test(R.layers)){let Dt=Ht.side;Ht.side=Un,Ht.needsUpdate=!0,mi(Tt,ie,R,Bt,Ht,en),Ht.side=Dt,Ht.needsUpdate=!0,Re=!0}}Re===!0&&(B.updateMultisampleRenderTarget(Je),B.updateRenderTargetMipmap(Je)),S.setRenderTarget($),S.setClearColor(Ae,W),S.toneMapping=ge}function Si(N,J,ie){let R=J.isScene===!0?J.overrideMaterial:null;for(let O=0,q=N.length;O<q;O++){let $=N[O],ge=$.object,Re=$.geometry,Oe=R===null?$.material:R,Ge=$.group;ge.layers.test(ie.layers)&&mi(ge,J,ie,Re,Oe,Ge)}}function mi(N,J,ie,R,O,q){N.onBeforeRender(S,J,ie,R,O,q),N.modelViewMatrix.multiplyMatrices(ie.matrixWorldInverse,N.matrixWorld),N.normalMatrix.getNormalMatrix(N.modelViewMatrix),O.onBeforeRender(S,J,ie,R,N,q),O.transparent===!0&&O.side===On&&O.forceSinglePass===!1?(O.side=Un,O.needsUpdate=!0,S.renderBufferDirect(ie,J,R,O,N,q),O.side=_i,O.needsUpdate=!0,S.renderBufferDirect(ie,J,R,O,N,q),O.side=On):S.renderBufferDirect(ie,J,R,O,N,q),N.onAfterRender(S,J,ie,R,O,q)}function ni(N,J,ie){J.isScene!==!0&&(J=dt);let R=Mt.get(N),O=y.state.lights,q=y.state.shadowsArray,$=O.state.version,ge=et.getParameters(N,O.state,q,J,ie),Re=et.getProgramCacheKey(ge),Oe=R.programs;R.environment=N.isMeshStandardMaterial?J.environment:null,R.fog=J.fog,R.envMap=(N.isMeshStandardMaterial?j:I).get(N.envMap||R.environment),Oe===void 0&&(N.addEventListener("dispose",De),Oe=new Map,R.programs=Oe);let Ge=Oe.get(Re);if(Ge!==void 0){if(R.currentProgram===Ge&&R.lightsStateVersion===$)return Wi(N,ge),Ge}else ge.uniforms=et.getUniforms(N),N.onBuild(ie,ge,S),N.onBeforeCompile(ge,S),Ge=et.acquireProgram(ge,Re),Oe.set(Re,Ge),R.uniforms=ge.uniforms;let Ue=R.uniforms;return(!N.isShaderMaterial&&!N.isRawShaderMaterial||N.clipping===!0)&&(Ue.clippingPlanes=mt.uniform),Wi(N,ge),R.needsLights=ii(N),R.lightsStateVersion=$,R.needsLights&&(Ue.ambientLightColor.value=O.state.ambient,Ue.lightProbe.value=O.state.probe,Ue.directionalLights.value=O.state.directional,Ue.directionalLightShadows.value=O.state.directionalShadow,Ue.spotLights.value=O.state.spot,Ue.spotLightShadows.value=O.state.spotShadow,Ue.rectAreaLights.value=O.state.rectArea,Ue.ltc_1.value=O.state.rectAreaLTC1,Ue.ltc_2.value=O.state.rectAreaLTC2,Ue.pointLights.value=O.state.point,Ue.pointLightShadows.value=O.state.pointShadow,Ue.hemisphereLights.value=O.state.hemi,Ue.directionalShadowMap.value=O.state.directionalShadowMap,Ue.directionalShadowMatrix.value=O.state.directionalShadowMatrix,Ue.spotShadowMap.value=O.state.spotShadowMap,Ue.spotLightMatrix.value=O.state.spotLightMatrix,Ue.spotLightMap.value=O.state.spotLightMap,Ue.pointShadowMap.value=O.state.pointShadowMap,Ue.pointShadowMatrix.value=O.state.pointShadowMatrix),R.currentProgram=Ge,R.uniformsList=null,Ge}function yr(N){if(N.uniformsList===null){let J=N.currentProgram.getUniforms();N.uniformsList=Ss.seqWithValue(J.seq,N.uniforms)}return N.uniformsList}function Wi(N,J){let ie=Mt.get(N);ie.outputColorSpace=J.outputColorSpace,ie.batching=J.batching,ie.instancing=J.instancing,ie.instancingColor=J.instancingColor,ie.skinning=J.skinning,ie.morphTargets=J.morphTargets,ie.morphNormals=J.morphNormals,ie.morphColors=J.morphColors,ie.morphTargetsCount=J.morphTargetsCount,ie.numClippingPlanes=J.numClippingPlanes,ie.numIntersection=J.numClipIntersection,ie.vertexAlphas=J.vertexAlphas,ie.vertexTangents=J.vertexTangents,ie.toneMapping=J.toneMapping}function wi(N,J,ie,R,O){J.isScene!==!0&&(J=dt),B.resetTextureUnits();let q=J.fog,$=R.isMeshStandardMaterial?J.environment:null,ge=A===null?S.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:mn,Re=(R.isMeshStandardMaterial?j:I).get(R.envMap||$),Oe=R.vertexColors===!0&&!!ie.attributes.color&&ie.attributes.color.itemSize===4,Ge=!!ie.attributes.tangent&&(!!R.normalMap||R.anisotropy>0),Ue=!!ie.morphAttributes.position,Tt=!!ie.morphAttributes.normal,Bt=!!ie.morphAttributes.color,Ht=ir;R.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Ht=S.toneMapping);let en=ie.morphAttributes.position||ie.morphAttributes.normal||ie.morphAttributes.color,Dt=en!==void 0?en.length:0,xt=Mt.get(R),Vt=y.state.lights;if(ve===!0&&(Le===!0||N!==C)){let un=N===C&&R.id===G;mt.setState(R,N,un)}let Lt=!1;R.version===xt.__version?(xt.needsLights&&xt.lightsStateVersion!==Vt.state.version||xt.outputColorSpace!==ge||O.isBatchedMesh&&xt.batching===!1||!O.isBatchedMesh&&xt.batching===!0||O.isInstancedMesh&&xt.instancing===!1||!O.isInstancedMesh&&xt.instancing===!0||O.isSkinnedMesh&&xt.skinning===!1||!O.isSkinnedMesh&&xt.skinning===!0||O.isInstancedMesh&&xt.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&xt.instancingColor===!1&&O.instanceColor!==null||xt.envMap!==Re||R.fog===!0&&xt.fog!==q||xt.numClippingPlanes!==void 0&&(xt.numClippingPlanes!==mt.numPlanes||xt.numIntersection!==mt.numIntersection)||xt.vertexAlphas!==Oe||xt.vertexTangents!==Ge||xt.morphTargets!==Ue||xt.morphNormals!==Tt||xt.morphColors!==Bt||xt.toneMapping!==Ht||ft.isWebGL2===!0&&xt.morphTargetsCount!==Dt)&&(Lt=!0):(Lt=!0,xt.__version=R.version);let zn=xt.currentProgram;Lt===!0&&(zn=ni(R,J,O));let qn=!1,gi=!1,xr=!1,Rt=zn.getUniforms(),ri=xt.uniforms;if(Ze.useProgram(zn.program)&&(qn=!0,gi=!0,xr=!0),R.id!==G&&(G=R.id,gi=!0),qn||C!==N){Rt.setValue(ne,"projectionMatrix",N.projectionMatrix),Rt.setValue(ne,"viewMatrix",N.matrixWorldInverse);let un=Rt.map.cameraPosition;un!==void 0&&un.setValue(ne,_t.setFromMatrixPosition(N.matrixWorld)),ft.logarithmicDepthBuffer&&Rt.setValue(ne,"logDepthBufFC",2/(Math.log(N.far+1)/Math.LN2)),(R.isMeshPhongMaterial||R.isMeshToonMaterial||R.isMeshLambertMaterial||R.isMeshBasicMaterial||R.isMeshStandardMaterial||R.isShaderMaterial)&&Rt.setValue(ne,"isOrthographic",N.isOrthographicCamera===!0),C!==N&&(C=N,gi=!0,xr=!0)}if(O.isSkinnedMesh){Rt.setOptional(ne,O,"bindMatrix"),Rt.setOptional(ne,O,"bindMatrixInverse");let un=O.skeleton;un&&(ft.floatVertexTextures?(un.boneTexture===null&&un.computeBoneTexture(),Rt.setValue(ne,"boneTexture",un.boneTexture,B)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}O.isBatchedMesh&&(Rt.setOptional(ne,O,"batchingTexture"),Rt.setValue(ne,"batchingTexture",O._matricesTexture,B));let jr=ie.morphAttributes;if((jr.position!==void 0||jr.normal!==void 0||jr.color!==void 0&&ft.isWebGL2===!0)&&St.update(O,ie,zn),(gi||xt.receiveShadow!==O.receiveShadow)&&(xt.receiveShadow=O.receiveShadow,Rt.setValue(ne,"receiveShadow",O.receiveShadow)),R.isMeshGouraudMaterial&&R.envMap!==null&&(ri.envMap.value=Re,ri.flipEnvMap.value=Re.isCubeTexture&&Re.isRenderTargetTexture===!1?-1:1),gi&&(Rt.setValue(ne,"toneMappingExposure",S.toneMappingExposure),xt.needsLights&&_r(ri,xr),q&&R.fog===!0&&ze.refreshFogUniforms(ri,q),ze.refreshMaterialUniforms(ri,R,oe,te,Je),Ss.upload(ne,yr(xt),ri,B)),R.isShaderMaterial&&R.uniformsNeedUpdate===!0&&(Ss.upload(ne,yr(xt),ri,B),R.uniformsNeedUpdate=!1),R.isSpriteMaterial&&Rt.setValue(ne,"center",O.center),Rt.setValue(ne,"modelViewMatrix",O.modelViewMatrix),Rt.setValue(ne,"normalMatrix",O.normalMatrix),Rt.setValue(ne,"modelMatrix",O.matrixWorld),R.isShaderMaterial||R.isRawShaderMaterial){let un=R.uniformsGroups;for(let br=0,si=un.length;br<si;br++)if(ft.isWebGL2){let Js=un[br];Ut.update(Js,zn),Ut.bind(Js,zn)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return zn}function _r(N,J){N.ambientLightColor.needsUpdate=J,N.lightProbe.needsUpdate=J,N.directionalLights.needsUpdate=J,N.directionalLightShadows.needsUpdate=J,N.pointLights.needsUpdate=J,N.pointLightShadows.needsUpdate=J,N.spotLights.needsUpdate=J,N.spotLightShadows.needsUpdate=J,N.rectAreaLights.needsUpdate=J,N.hemisphereLights.needsUpdate=J}function ii(N){return N.isMeshLambertMaterial||N.isMeshToonMaterial||N.isMeshPhongMaterial||N.isMeshStandardMaterial||N.isShadowMaterial||N.isShaderMaterial&&N.lights===!0}this.getActiveCubeFace=function(){return k},this.getActiveMipmapLevel=function(){return D},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(N,J,ie){Mt.get(N.texture).__webglTexture=J,Mt.get(N.depthTexture).__webglTexture=ie;let R=Mt.get(N);R.__hasExternalTextures=!0,R.__hasExternalTextures&&(R.__autoAllocateDepthBuffer=ie===void 0,R.__autoAllocateDepthBuffer||je.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),R.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(N,J){let ie=Mt.get(N);ie.__webglFramebuffer=J,ie.__useDefaultFramebuffer=J===void 0},this.setRenderTarget=function(N,J=0,ie=0){A=N,k=J,D=ie;let R=!0,O=null,q=!1,$=!1;if(N){let Re=Mt.get(N);Re.__useDefaultFramebuffer!==void 0?(Ze.bindFramebuffer(ne.FRAMEBUFFER,null),R=!1):Re.__webglFramebuffer===void 0?B.setupRenderTarget(N):Re.__hasExternalTextures&&B.rebindTextures(N,Mt.get(N.texture).__webglTexture,Mt.get(N.depthTexture).__webglTexture);let Oe=N.texture;(Oe.isData3DTexture||Oe.isDataArrayTexture||Oe.isCompressedArrayTexture)&&($=!0);let Ge=Mt.get(N).__webglFramebuffer;N.isWebGLCubeRenderTarget?(Array.isArray(Ge[J])?O=Ge[J][ie]:O=Ge[J],q=!0):ft.isWebGL2&&N.samples>0&&B.useMultisampledRTT(N)===!1?O=Mt.get(N).__webglMultisampledFramebuffer:Array.isArray(Ge)?O=Ge[ie]:O=Ge,L.copy(N.viewport),Z.copy(N.scissor),ce=N.scissorTest}else L.copy(xe).multiplyScalar(oe).floor(),Z.copy(Te).multiplyScalar(oe).floor(),ce=Xe;if(Ze.bindFramebuffer(ne.FRAMEBUFFER,O)&&ft.drawBuffers&&R&&Ze.drawBuffers(N,O),Ze.viewport(L),Ze.scissor(Z),Ze.setScissorTest(ce),q){let Re=Mt.get(N.texture);ne.framebufferTexture2D(ne.FRAMEBUFFER,ne.COLOR_ATTACHMENT0,ne.TEXTURE_CUBE_MAP_POSITIVE_X+J,Re.__webglTexture,ie)}else if($){let Re=Mt.get(N.texture),Oe=J||0;ne.framebufferTextureLayer(ne.FRAMEBUFFER,ne.COLOR_ATTACHMENT0,Re.__webglTexture,ie||0,Oe)}G=-1},this.readRenderTargetPixels=function(N,J,ie,R,O,q,$){if(!(N&&N.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ge=Mt.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&$!==void 0&&(ge=ge[$]),ge){Ze.bindFramebuffer(ne.FRAMEBUFFER,ge);try{let Re=N.texture,Oe=Re.format,Ge=Re.type;if(Oe!==Zn&&Ke.convert(Oe)!==ne.getParameter(ne.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let Ue=Ge===To&&(je.has("EXT_color_buffer_half_float")||ft.isWebGL2&&je.has("EXT_color_buffer_float"));if(Ge!==rr&&Ke.convert(Ge)!==ne.getParameter(ne.IMPLEMENTATION_COLOR_READ_TYPE)&&!(Ge===Di&&(ft.isWebGL2||je.has("OES_texture_float")||je.has("WEBGL_color_buffer_float")))&&!Ue){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}J>=0&&J<=N.width-R&&ie>=0&&ie<=N.height-O&&ne.readPixels(J,ie,R,O,Ke.convert(Oe),Ke.convert(Ge),q)}finally{let Re=A!==null?Mt.get(A).__webglFramebuffer:null;Ze.bindFramebuffer(ne.FRAMEBUFFER,Re)}}},this.copyFramebufferToTexture=function(N,J,ie=0){let R=Math.pow(2,-ie),O=Math.floor(J.image.width*R),q=Math.floor(J.image.height*R);B.setTexture2D(J,0),ne.copyTexSubImage2D(ne.TEXTURE_2D,ie,0,0,N.x,N.y,O,q),Ze.unbindTexture()},this.copyTextureToTexture=function(N,J,ie,R=0){let O=J.image.width,q=J.image.height,$=Ke.convert(ie.format),ge=Ke.convert(ie.type);B.setTexture2D(ie,0),ne.pixelStorei(ne.UNPACK_FLIP_Y_WEBGL,ie.flipY),ne.pixelStorei(ne.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ie.premultiplyAlpha),ne.pixelStorei(ne.UNPACK_ALIGNMENT,ie.unpackAlignment),J.isDataTexture?ne.texSubImage2D(ne.TEXTURE_2D,R,N.x,N.y,O,q,$,ge,J.image.data):J.isCompressedTexture?ne.compressedTexSubImage2D(ne.TEXTURE_2D,R,N.x,N.y,J.mipmaps[0].width,J.mipmaps[0].height,$,J.mipmaps[0].data):ne.texSubImage2D(ne.TEXTURE_2D,R,N.x,N.y,$,ge,J.image),R===0&&ie.generateMipmaps&&ne.generateMipmap(ne.TEXTURE_2D),Ze.unbindTexture()},this.copyTextureToTexture3D=function(N,J,ie,R,O=0){if(S.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let q=N.max.x-N.min.x+1,$=N.max.y-N.min.y+1,ge=N.max.z-N.min.z+1,Re=Ke.convert(R.format),Oe=Ke.convert(R.type),Ge;if(R.isData3DTexture)B.setTexture3D(R,0),Ge=ne.TEXTURE_3D;else if(R.isDataArrayTexture||R.isCompressedArrayTexture)B.setTexture2DArray(R,0),Ge=ne.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}ne.pixelStorei(ne.UNPACK_FLIP_Y_WEBGL,R.flipY),ne.pixelStorei(ne.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),ne.pixelStorei(ne.UNPACK_ALIGNMENT,R.unpackAlignment);let Ue=ne.getParameter(ne.UNPACK_ROW_LENGTH),Tt=ne.getParameter(ne.UNPACK_IMAGE_HEIGHT),Bt=ne.getParameter(ne.UNPACK_SKIP_PIXELS),Ht=ne.getParameter(ne.UNPACK_SKIP_ROWS),en=ne.getParameter(ne.UNPACK_SKIP_IMAGES),Dt=ie.isCompressedTexture?ie.mipmaps[O]:ie.image;ne.pixelStorei(ne.UNPACK_ROW_LENGTH,Dt.width),ne.pixelStorei(ne.UNPACK_IMAGE_HEIGHT,Dt.height),ne.pixelStorei(ne.UNPACK_SKIP_PIXELS,N.min.x),ne.pixelStorei(ne.UNPACK_SKIP_ROWS,N.min.y),ne.pixelStorei(ne.UNPACK_SKIP_IMAGES,N.min.z),ie.isDataTexture||ie.isData3DTexture?ne.texSubImage3D(Ge,O,J.x,J.y,J.z,q,$,ge,Re,Oe,Dt.data):ie.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),ne.compressedTexSubImage3D(Ge,O,J.x,J.y,J.z,q,$,ge,Re,Dt.data)):ne.texSubImage3D(Ge,O,J.x,J.y,J.z,q,$,ge,Re,Oe,Dt),ne.pixelStorei(ne.UNPACK_ROW_LENGTH,Ue),ne.pixelStorei(ne.UNPACK_IMAGE_HEIGHT,Tt),ne.pixelStorei(ne.UNPACK_SKIP_PIXELS,Bt),ne.pixelStorei(ne.UNPACK_SKIP_ROWS,Ht),ne.pixelStorei(ne.UNPACK_SKIP_IMAGES,en),O===0&&R.generateMipmaps&&ne.generateMipmap(Ge),Ze.unbindTexture()},this.initTexture=function(N){N.isCubeTexture?B.setTextureCube(N,0):N.isData3DTexture?B.setTexture3D(N,0):N.isDataArrayTexture||N.isCompressedArrayTexture?B.setTexture2DArray(N,0):B.setTexture2D(N,0),Ze.unbindTexture()},this.resetState=function(){k=0,D=0,A=null,Ze.reset(),ot.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ni}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===Wu?"display-p3":"srgb",t.unpackColorSpace=Gt.workingColorSpace===Mc?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===rn?kr:Tp}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===kr?rn:mn}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}},Au=class extends Gr{};Au.prototype.isWebGL1Renderer=!0;var Ps=class extends cn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}},Is=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=lu,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=fi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=fi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=fi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Pn=new V,Wr=class i{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Pn.fromBufferAttribute(this,t),Pn.applyMatrix4(e),this.setXYZ(t,Pn.x,Pn.y,Pn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Pn.fromBufferAttribute(this,t),Pn.applyNormalMatrix(e),this.setXYZ(t,Pn.x,Pn.y,Pn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Pn.fromBufferAttribute(this,t),Pn.transformDirection(e),this.setXYZ(t,Pn.x,Pn.y,Pn.z);return this}setX(e,t){return this.normalized&&(t=qt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=qt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=qt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=qt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=yi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=yi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=yi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=yi(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=qt(t,this.array),n=qt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=qt(t,this.array),n=qt(n,this.array),r=qt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=qt(t,this.array),n=qt(n,this.array),r=qt(r,this.array),s=qt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new pn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Lo=class extends Bn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new rt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ps,mo=new V,ms=new V,gs=new V,vs=new yt,go=new yt,kp=new Et,La=new V,vo=new V,Da=new V,Yd=new yt,Ql=new yt,jd=new yt,rc=class extends cn{constructor(e=new Lo){if(super(),this.isSprite=!0,this.type="Sprite",ps===void 0){ps=new _n;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Is(t,5);ps.setIndex([0,1,2,0,2,3]),ps.setAttribute("position",new Wr(n,3,0,!1)),ps.setAttribute("uv",new Wr(n,2,3,!1))}this.geometry=ps,this.material=e,this.center=new yt(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ms.setFromMatrixScale(this.matrixWorld),kp.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),gs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ms.multiplyScalar(-gs.z);let n=this.material.rotation,r,s;n!==0&&(s=Math.cos(n),r=Math.sin(n));let o=this.center;Na(La.set(-.5,-.5,0),gs,o,ms,r,s),Na(vo.set(.5,-.5,0),gs,o,ms,r,s),Na(Da.set(.5,.5,0),gs,o,ms,r,s),Yd.set(0,0),Ql.set(1,0),jd.set(1,1);let a=e.ray.intersectTriangle(La,vo,Da,!1,mo);if(a===null&&(Na(vo.set(-.5,.5,0),gs,o,ms,r,s),Ql.set(0,1),a=e.ray.intersectTriangle(La,Da,vo,!1,mo),a===null))return;let u=e.ray.origin.distanceTo(mo);u<e.near||u>e.far||t.push({distance:u,point:mo.clone(),uv:Ur.getInterpolation(mo,La,vo,Da,Yd,Ql,jd,new yt),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Na(i,e,t,n,r,s){vs.subVectors(i,t).addScalar(.5).multiply(n),r!==void 0?(go.x=s*vs.x-r*vs.y,go.y=r*vs.x+s*vs.y):go.copy(vs),i.copy(e),i.x+=go.x,i.y+=go.y,i.applyMatrix4(kp)}var Zd=new V,Jd=new Kt,$d=new Kt,JM=new V,Qd=new Et,Oa=new V,eu=new Xn,ep=new Et,tu=new Vr,sc=class extends Zt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Df,this.bindMatrix=new Et,this.bindMatrixInverse=new Et,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Fn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Oa),this.boundingBox.expandByPoint(Oa)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Xn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Oa),this.boundingSphere.expandByPoint(Oa)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),eu.copy(this.boundingSphere),eu.applyMatrix4(r),e.ray.intersectsSphere(eu)!==!1&&(ep.copy(r).invert(),tu.copy(e.ray).applyMatrix4(ep),!(this.boundingBox!==null&&tu.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,tu)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Kt,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Df?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Ev?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;Jd.fromBufferAttribute(r.attributes.skinIndex,e),$d.fromBufferAttribute(r.attributes.skinWeight,e),Zd.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let s=0;s<4;s++){let o=$d.getComponent(s);if(o!==0){let a=Jd.getComponent(s);Qd.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(JM.copy(Zd).applyMatrix4(Qd),o)}}return t.applyMatrix4(this.bindMatrixInverse)}boneTransform(e,t){return console.warn("THREE.SkinnedMesh: .boneTransform() was renamed to .applyBoneTransform() in r151."),this.applyBoneTransform(e,t)}},Do=class extends cn{constructor(){super(),this.isBone=!0,this.type="Bone"}},Tu=class extends Sn{constructor(e=null,t=1,n=1,r,s,o,a,u,h=dn,f=dn,d,m){super(null,o,a,u,h,f,r,s,d,m),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},tp=new Et,$M=new Et,oc=class i{constructor(e=[],t=[]){this.uuid=fi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,r=this.bones.length;n<r;n++)this.boneInverses.push(new Et)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Et;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let s=0,o=e.length;s<o;s++){let a=e[s]?e[s].matrixWorld:$M;tp.multiplyMatrices(a,t[s]),tp.toArray(n,s*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Tu(t,e,e,Zn,Di);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let r=this.bones[t];if(r.name===e)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let s=e.bones[n],o=t[s];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),o=new Do),this.bones.push(o),this.boneInverses.push(new Et().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,s=t.length;r<s;r++){let o=t[r];e.bones.push(o.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},Xr=class extends pn{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ys=new Et,np=new Et,Ua=[],ip=new Fn,QM=new Et,yo=new Zt,_o=new Xn,Ls=class extends Zt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Xr(new Float32Array(n*16),16),this.instanceColor=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,QM)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Fn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ys),ip.copy(e.boundingBox).applyMatrix4(ys),this.boundingBox.union(ip)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Xn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ys),_o.copy(e.boundingSphere).applyMatrix4(ys),this.boundingSphere.union(_o)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}raycast(e,t){let n=this.matrixWorld,r=this.count;if(yo.geometry=this.geometry,yo.material=this.material,yo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),_o.copy(this.boundingSphere),_o.applyMatrix4(n),e.ray.intersectsSphere(_o)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,ys),np.multiplyMatrices(n,ys),yo.matrixWorld=np,yo.raycast(e,Ua);for(let o=0,a=Ua.length;o<a;o++){let u=Ua[o];u.instanceId=s,u.object=this,t.push(u)}Ua.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Xr(new Float32Array(this.instanceMatrix.count*3),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var Ds=class extends Bn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new rt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},rp=new V,sp=new V,op=new Et,nu=new Vr,Fa=new Xn,Ns=class extends cn{constructor(e=new _n,t=new Ds){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let r=1,s=t.count;r<s;r++)rp.fromBufferAttribute(t,r-1),sp.fromBufferAttribute(t,r),n[r]=n[r-1],n[r]+=rp.distanceTo(sp);e.setAttribute("lineDistance",new Jt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Fa.copy(n.boundingSphere),Fa.applyMatrix4(r),Fa.radius+=s,e.ray.intersectsSphere(Fa)===!1)return;op.copy(r).invert(),nu.copy(e.ray).applyMatrix4(op);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),u=a*a,h=new V,f=new V,d=new V,m=new V,v=this.isLineSegments?2:1,M=n.index,y=n.attributes.position;if(M!==null){let g=Math.max(0,o.start),E=Math.min(M.count,o.start+o.count);for(let S=g,P=E-1;S<P;S+=v){let k=M.getX(S),D=M.getX(S+1);if(h.fromBufferAttribute(y,k),f.fromBufferAttribute(y,D),nu.distanceSqToSegment(h,f,m,d)>u)continue;m.applyMatrix4(this.matrixWorld);let G=e.ray.origin.distanceTo(m);G<e.near||G>e.far||t.push({distance:G,point:d.clone().applyMatrix4(this.matrixWorld),index:S,face:null,faceIndex:null,object:this})}}else{let g=Math.max(0,o.start),E=Math.min(y.count,o.start+o.count);for(let S=g,P=E-1;S<P;S+=v){if(h.fromBufferAttribute(y,S),f.fromBufferAttribute(y,S+1),nu.distanceSqToSegment(h,f,m,d)>u)continue;m.applyMatrix4(this.matrixWorld);let D=e.ray.origin.distanceTo(m);D<e.near||D>e.far||t.push({distance:D,point:d.clone().applyMatrix4(this.matrixWorld),index:S,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}},ap=new V,cp=new V,No=class extends Ns{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let r=0,s=t.count;r<s;r+=2)ap.fromBufferAttribute(t,r),cp.fromBufferAttribute(t,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+ap.distanceTo(cp);e.setAttribute("lineDistance",new Jt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},ac=class extends Ns{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Oo=class extends Bn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new rt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},lp=new Et,Ru=new Vr,Ba=new Xn,ka=new V,cc=class extends cn{constructor(e=new _n,t=new Oo){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ba.copy(n.boundingSphere),Ba.applyMatrix4(r),Ba.radius+=s,e.ray.intersectsSphere(Ba)===!1)return;lp.copy(r).invert(),Ru.copy(e.ray).applyMatrix4(lp);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),u=a*a,h=n.index,d=n.attributes.position;if(h!==null){let m=Math.max(0,o.start),v=Math.min(h.count,o.start+o.count);for(let M=m,x=v;M<x;M++){let y=h.getX(M);ka.fromBufferAttribute(d,y),up(ka,y,u,r,e,t,this)}}else{let m=Math.max(0,o.start),v=Math.min(d.count,o.start+o.count);for(let M=m,x=v;M<x;M++)ka.fromBufferAttribute(d,M),up(ka,M,u,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function up(i,e,t,n,r,s,o){let a=Ru.distanceSqToPoint(i);if(a<t){let u=new V;Ru.closestPointToPoint(i,u),u.applyMatrix4(n);let h=r.ray.origin.distanceTo(u);if(h<r.near||h>r.far)return;s.push({distance:h,distanceToRay:Math.sqrt(a),point:u,index:e,face:null,object:o})}}var lc=class extends Sn{constructor(e,t,n,r,s,o,a,u,h){super(e,t,n,r,s,o,a,u,h),this.isCanvasTexture=!0,this.needsUpdate=!0}};var uc=class i extends _n{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let s=[],o=[],a=[],u=[],h=new V,f=new yt;o.push(0,0,0),a.push(0,0,1),u.push(.5,.5);for(let d=0,m=3;d<=t;d++,m+=3){let v=n+d/t*r;h.x=e*Math.cos(v),h.y=e*Math.sin(v),o.push(h.x,h.y,h.z),a.push(0,0,1),f.x=(o[m]/e+1)/2,f.y=(o[m+1]/e+1)/2,u.push(f.x,f.y)}for(let d=1;d<=t;d++)s.push(d,d+1,0);this.setIndex(s),this.setAttribute("position",new Jt(o,3)),this.setAttribute("normal",new Jt(a,3)),this.setAttribute("uv",new Jt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},hc=class i extends _n{constructor(e=1,t=1,n=1,r=32,s=1,o=!1,a=0,u=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:u};let h=this;r=Math.floor(r),s=Math.floor(s);let f=[],d=[],m=[],v=[],M=0,x=[],y=n/2,g=0;E(),o===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(f),this.setAttribute("position",new Jt(d,3)),this.setAttribute("normal",new Jt(m,3)),this.setAttribute("uv",new Jt(v,2));function E(){let P=new V,k=new V,D=0,A=(t-e)/n;for(let G=0;G<=s;G++){let C=[],L=G/s,Z=L*(t-e)+e;for(let ce=0;ce<=r;ce++){let Ae=ce/r,W=Ae*u+a,X=Math.sin(W),te=Math.cos(W);k.x=Z*X,k.y=-L*n+y,k.z=Z*te,d.push(k.x,k.y,k.z),P.set(X,A,te).normalize(),m.push(P.x,P.y,P.z),v.push(Ae,1-L),C.push(M++)}x.push(C)}for(let G=0;G<r;G++)for(let C=0;C<s;C++){let L=x[C][G],Z=x[C+1][G],ce=x[C+1][G+1],Ae=x[C][G+1];f.push(L,Z,Ae),f.push(Z,ce,Ae),D+=6}h.addGroup(g,D,0),g+=D}function S(P){let k=M,D=new yt,A=new V,G=0,C=P===!0?e:t,L=P===!0?1:-1;for(let ce=1;ce<=r;ce++)d.push(0,y*L,0),m.push(0,L,0),v.push(.5,.5),M++;let Z=M;for(let ce=0;ce<=r;ce++){let W=ce/r*u+a,X=Math.cos(W),te=Math.sin(W);A.x=C*te,A.y=y*L,A.z=C*X,d.push(A.x,A.y,A.z),m.push(0,L,0),D.x=X*.5+.5,D.y=te*.5*L+.5,v.push(D.x,D.y),M++}for(let ce=0;ce<r;ce++){let Ae=k+ce,W=Z+ce;P===!0?f.push(W,W+1,Ae):f.push(W+1,W,Ae),G+=3}h.addGroup(g,G,P===!0?1:2),g+=G}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var fc=class i extends _n{constructor(e=.5,t=1,n=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:s,thetaLength:o},n=Math.max(3,n),r=Math.max(1,r);let a=[],u=[],h=[],f=[],d=e,m=(t-e)/r,v=new V,M=new yt;for(let x=0;x<=r;x++){for(let y=0;y<=n;y++){let g=s+y/n*o;v.x=d*Math.cos(g),v.y=d*Math.sin(g),u.push(v.x,v.y,v.z),h.push(0,0,1),M.x=(v.x/t+1)/2,M.y=(v.y/t+1)/2,f.push(M.x,M.y)}d+=m}for(let x=0;x<r;x++){let y=x*(n+1);for(let g=0;g<n;g++){let E=g+y,S=E,P=E+n+1,k=E+n+2,D=E+1;a.push(S,P,D),a.push(P,k,D)}}this.setIndex(a),this.setAttribute("position",new Jt(u,3)),this.setAttribute("normal",new Jt(h,3)),this.setAttribute("uv",new Jt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Os=class i extends _n{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let u=Math.min(o+a,Math.PI),h=0,f=[],d=new V,m=new V,v=[],M=[],x=[],y=[];for(let g=0;g<=n;g++){let E=[],S=g/n,P=0;g===0&&o===0?P=.5/t:g===n&&u===Math.PI&&(P=-.5/t);for(let k=0;k<=t;k++){let D=k/t;d.x=-e*Math.cos(r+D*s)*Math.sin(o+S*a),d.y=e*Math.cos(o+S*a),d.z=e*Math.sin(r+D*s)*Math.sin(o+S*a),M.push(d.x,d.y,d.z),m.copy(d).normalize(),x.push(m.x,m.y,m.z),y.push(D+P,1-S),E.push(h++)}f.push(E)}for(let g=0;g<n;g++)for(let E=0;E<t;E++){let S=f[g][E+1],P=f[g][E],k=f[g+1][E],D=f[g+1][E+1];(g!==0||o>0)&&v.push(S,P,D),(g!==n-1||u<Math.PI)&&v.push(P,k,D)}this.setIndex(v),this.setAttribute("position",new Jt(M,3)),this.setAttribute("normal",new Jt(x,3)),this.setAttribute("uv",new Jt(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var pi=class extends Bn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new rt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new rt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Rp,this.normalScale=new yt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Qn=class extends pi{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new yt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Rn(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new rt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new rt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new rt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function za(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function eS(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function tS(i){function e(r,s){return i[r]-i[s]}let t=i.length,n=new Array(t);for(let r=0;r!==t;++r)n[r]=r;return n.sort(e),n}function hp(i,e,t){let n=i.length,r=new i.constructor(n);for(let s=0,o=0;o!==n;++s){let a=t[s]*e;for(let u=0;u!==e;++u)r[o++]=i[a+u]}return r}function zp(i,e,t,n){let r=1,s=i[0];for(;s!==void 0&&s[n]===void 0;)s=i[r++];if(s===void 0)return;let o=s[n];if(o!==void 0)if(Array.isArray(o))do o=s[n],o!==void 0&&(e.push(s.time),t.push.apply(t,o)),s=i[r++];while(s!==void 0);else if(o.toArray!==void 0)do o=s[n],o!==void 0&&(e.push(s.time),o.toArray(t,t.length)),s=i[r++];while(s!==void 0);else do o=s[n],o!==void 0&&(e.push(s.time),t.push(o)),s=i[r++];while(s!==void 0)}var ar=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];n:{e:{let o;t:{i:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=r,r=t[++n],e<r)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(n=2,s=a);for(let u=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===u)break;if(r=s,s=t[--n-1],e>=s)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=n[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Cu=class extends ar{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:sd,endingEnd:sd}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],u=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case od:s=e,a=2*t-n;break;case ad:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=n}if(u===void 0)switch(this.getSettings_().endingEnd){case od:o=e,u=2*n-t;break;case ad:o=1,u=n+r[1]-r[0];break;default:o=e-1,u=t}let h=(n-t)*.5,f=this.valueSize;this._weightPrev=h/(t-a),this._weightNext=h/(u-n),this._offsetPrev=s*f,this._offsetNext=o*f}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,u=e*a,h=u-a,f=this._offsetPrev,d=this._offsetNext,m=this._weightPrev,v=this._weightNext,M=(n-t)/(r-t),x=M*M,y=x*M,g=-m*y+2*m*x-m*M,E=(1+m)*y+(-1.5-2*m)*x+(-.5+m)*M+1,S=(-1-v)*y+(1.5+v)*x+.5*M,P=v*y-v*x;for(let k=0;k!==a;++k)s[k]=g*o[f+k]+E*o[h+k]+S*o[u+k]+P*o[d+k];return s}},Pu=class extends ar{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,u=e*a,h=u-a,f=(n-t)/(r-t),d=1-f;for(let m=0;m!==a;++m)s[m]=o[h+m]*d+o[u+m]*f;return s}},Iu=class extends ar{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},ei=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=za(t,this.TimeBufferType),this.values=za(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:za(e.times,Array),values:za(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Iu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Pu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Cu(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ts:t=this.InterpolantFactoryMethodDiscrete;break;case Hr:t=this.InterpolantFactoryMethodLinear;break;case Pl:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ts;case this.InterpolantFactoryMethodLinear:return Hr;case this.InterpolantFactoryMethodSmooth:return Pl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,s=0,o=r-1;for(;s!==r&&n[s]<e;)++s;for(;o!==-1&&n[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let u=n[a];if(typeof u=="number"&&isNaN(u)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,u),e=!1;break}if(o!==null&&o>u){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,u,o),e=!1;break}o=u}if(r!==void 0&&eS(r))for(let a=0,u=r.length;a!==u;++a){let h=r[a];if(isNaN(h)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,h),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Pl,s=e.length-1,o=1;for(let a=1;a<s;++a){let u=!1,h=e[a],f=e[a+1];if(h!==f&&(a!==1||h!==e[0]))if(r)u=!0;else{let d=a*n,m=d-n,v=d+n;for(let M=0;M!==n;++M){let x=t[d+M];if(x!==t[m+M]||x!==t[v+M]){u=!0;break}}}if(u){if(a!==o){e[o]=e[a];let d=a*n,m=o*n;for(let v=0;v!==n;++v)t[m+v]=t[d+v]}++o}}if(s>0){e[o]=e[s];for(let a=s*n,u=o*n,h=0;h!==n;++h)t[u+h]=t[a+h];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};ei.prototype.TimeBufferType=Float32Array;ei.prototype.ValueBufferType=Float32Array;ei.prototype.DefaultInterpolation=Hr;var cr=class extends ei{};cr.prototype.ValueTypeName="bool";cr.prototype.ValueBufferType=Array;cr.prototype.DefaultInterpolation=Ts;cr.prototype.InterpolantFactoryMethodLinear=void 0;cr.prototype.InterpolantFactoryMethodSmooth=void 0;var dc=class extends ei{};dc.prototype.ValueTypeName="color";var Bi=class extends ei{};Bi.prototype.ValueTypeName="number";var Lu=class extends ar{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,u=(n-t)/(r-t),h=e*a;for(let f=h+a;h!==f;h+=4)di.slerpFlat(s,0,o,h-a,o,h,u);return s}},bi=class extends ei{InterpolantFactoryMethodLinear(e){return new Lu(this.times,this.values,this.getValueSize(),e)}};bi.prototype.ValueTypeName="quaternion";bi.prototype.DefaultInterpolation=Hr;bi.prototype.InterpolantFactoryMethodSmooth=void 0;var lr=class extends ei{};lr.prototype.ValueTypeName="string";lr.prototype.ValueBufferType=Array;lr.prototype.DefaultInterpolation=Ts;lr.prototype.InterpolantFactoryMethodLinear=void 0;lr.prototype.InterpolantFactoryMethodSmooth=void 0;var ki=class extends ei{};ki.prototype.ValueTypeName="vector";var pc=class{constructor(e,t=-1,n,r=Nv){this.name=e,this.tracks=n,this.duration=t,this.blendMode=r,this.uuid=fi(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,r=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(iS(n[o]).scale(r));let s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s}static toJSON(e){let t=[],n=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let s=0,o=n.length;s!==o;++s)t.push(ei.toJSON(n[s]));return r}static CreateFromMorphTargetSequence(e,t,n,r){let s=t.length,o=[];for(let a=0;a<s;a++){let u=[],h=[];u.push((a+s-1)%s,a,(a+1)%s),h.push(0,1,0);let f=tS(u);u=hp(u,1,f),h=hp(h,1,f),!r&&u[0]===0&&(u.push(s),h.push(h[0])),o.push(new Bi(".morphTargetInfluences["+t[a].name+"]",u,h).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let r=e;n=r.geometry&&r.geometry.animations||r.animations}for(let r=0;r<n.length;r++)if(n[r].name===t)return n[r];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let r={},s=/^([\w-]*?)([\d]+)$/;for(let a=0,u=e.length;a<u;a++){let h=e[a],f=h.name.match(s);if(f&&f.length>1){let d=f[1],m=r[d];m||(r[d]=m=[]),m.push(h)}}let o=[];for(let a in r)o.push(this.CreateFromMorphTargetSequence(a,r[a],t,n));return o}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(d,m,v,M,x){if(v.length!==0){let y=[],g=[];zp(v,y,g,M),y.length!==0&&x.push(new d(m,y,g))}},r=[],s=e.name||"default",o=e.fps||30,a=e.blendMode,u=e.length||-1,h=e.hierarchy||[];for(let d=0;d<h.length;d++){let m=h[d].keys;if(!(!m||m.length===0))if(m[0].morphTargets){let v={},M;for(M=0;M<m.length;M++)if(m[M].morphTargets)for(let x=0;x<m[M].morphTargets.length;x++)v[m[M].morphTargets[x]]=-1;for(let x in v){let y=[],g=[];for(let E=0;E!==m[M].morphTargets.length;++E){let S=m[M];y.push(S.time),g.push(S.morphTarget===x?1:0)}r.push(new Bi(".morphTargetInfluence["+x+"]",y,g))}u=v.length*o}else{let v=".bones["+t[d].name+"]";n(ki,v+".position",m,"pos",r),n(bi,v+".quaternion",m,"rot",r),n(ki,v+".scale",m,"scl",r)}}return r.length===0?null:new this(s,u,r,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,r=e.length;n!==r;++n){let s=this.tracks[n];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function nS(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Bi;case"vector":case"vector2":case"vector3":case"vector4":return ki;case"color":return dc;case"quaternion":return bi;case"bool":case"boolean":return cr;case"string":return lr}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function iS(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=nS(i.type);if(i.times===void 0){let t=[],n=[];zp(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}var tr={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Du=class{constructor(e,t,n){let r=this,s=!1,o=0,a=0,u,h=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(f){a++,s===!1&&r.onStart!==void 0&&r.onStart(f,o,a),s=!0},this.itemEnd=function(f){o++,r.onProgress!==void 0&&r.onProgress(f,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(f){r.onError!==void 0&&r.onError(f)},this.resolveURL=function(f){return u?u(f):f},this.setURLModifier=function(f){return u=f,this},this.addHandler=function(f,d){return h.push(f,d),this},this.removeHandler=function(f){let d=h.indexOf(f);return d!==-1&&h.splice(d,2),this},this.getHandler=function(f){for(let d=0,m=h.length;d<m;d+=2){let v=h[d],M=h[d+1];if(v.global&&(v.lastIndex=0),v.test(f))return M}return null}}},rS=new Du,zi=class{constructor(e){this.manager=e!==void 0?e:rS,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};zi.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ii={},Nu=class extends Error{constructor(e,t){super(e),this.response=t}},Uo=class extends zi{constructor(e){super(e)}load(e,t,n,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=tr.get(e);if(s!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0),s;if(Ii[e]!==void 0){Ii[e].push({onLoad:t,onProgress:n,onError:r});return}Ii[e]=[],Ii[e].push({onLoad:t,onProgress:n,onError:r});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,u=this.responseType;fetch(o).then(h=>{if(h.status===200||h.status===0){if(h.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||h.body===void 0||h.body.getReader===void 0)return h;let f=Ii[e],d=h.body.getReader(),m=h.headers.get("Content-Length")||h.headers.get("X-File-Size"),v=m?parseInt(m):0,M=v!==0,x=0,y=new ReadableStream({start(g){E();function E(){d.read().then(({done:S,value:P})=>{if(S)g.close();else{x+=P.byteLength;let k=new ProgressEvent("progress",{lengthComputable:M,loaded:x,total:v});for(let D=0,A=f.length;D<A;D++){let G=f[D];G.onProgress&&G.onProgress(k)}g.enqueue(P),E()}})}}});return new Response(y)}else throw new Nu(`fetch for "${h.url}" responded with ${h.status}: ${h.statusText}`,h)}).then(h=>{switch(u){case"arraybuffer":return h.arrayBuffer();case"blob":return h.blob();case"document":return h.text().then(f=>new DOMParser().parseFromString(f,a));case"json":return h.json();default:if(a===void 0)return h.text();{let d=/charset="?([^;"\s]*)"?/i.exec(a),m=d&&d[1]?d[1].toLowerCase():void 0,v=new TextDecoder(m);return h.arrayBuffer().then(M=>v.decode(M))}}}).then(h=>{tr.add(e,h);let f=Ii[e];delete Ii[e];for(let d=0,m=f.length;d<m;d++){let v=f[d];v.onLoad&&v.onLoad(h)}}).catch(h=>{let f=Ii[e];if(f===void 0)throw this.manager.itemError(e),h;delete Ii[e];for(let d=0,m=f.length;d<m;d++){let v=f[d];v.onError&&v.onError(h)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var Ou=class extends zi{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=tr.get(e);if(o!==void 0)return s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0),o;let a=Ro("img");function u(){f(),tr.add(e,this),t&&t(this),s.manager.itemEnd(e)}function h(d){f(),r&&r(d),s.manager.itemError(e),s.manager.itemEnd(e)}function f(){a.removeEventListener("load",u,!1),a.removeEventListener("error",h,!1)}return a.addEventListener("load",u,!1),a.addEventListener("error",h,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),s.manager.itemStart(e),a.src=e,a}};var mc=class extends zi{constructor(e){super(e)}load(e,t,n,r){let s=new Sn,o=new Ou(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){s.image=a,s.needsUpdate=!0,t!==void 0&&t(s)},n,r),s}},Us=class extends cn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new rt(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}};var iu=new Et,fp=new V,dp=new V,Fo=class{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new yt(512,512),this.map=null,this.mapPass=null,this.matrix=new Et,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Po,this._frameExtents=new yt(1,1),this._viewportCount=1,this._viewports=[new Kt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;fp.setFromMatrixPosition(e.matrixWorld),t.position.copy(fp),dp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(dp),t.updateMatrixWorld(),iu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(iu),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(iu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Uu=class extends Fo{constructor(){super(new Mn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=Rs*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height,s=e.distance||t.far;(n!==t.fov||r!==t.aspect||s!==t.far)&&(t.fov=n,t.aspect=r,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},gc=class extends Us{constructor(e,t,n=0,r=Math.PI/3,s=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(cn.DEFAULT_UP),this.updateMatrix(),this.target=new cn,this.distance=n,this.angle=r,this.penumbra=s,this.decay=o,this.map=null,this.shadow=new Uu}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},pp=new Et,xo=new V,ru=new V,Fu=class extends Fo{constructor(){super(new Mn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new yt(4,2),this._viewportCount=6,this._viewports=[new Kt(2,1,1,1),new Kt(0,1,1,1),new Kt(3,1,1,1),new Kt(1,1,1,1),new Kt(3,0,1,1),new Kt(1,0,1,1)],this._cubeDirections=[new V(1,0,0),new V(-1,0,0),new V(0,0,1),new V(0,0,-1),new V(0,1,0),new V(0,-1,0)],this._cubeUps=[new V(0,1,0),new V(0,1,0),new V(0,1,0),new V(0,1,0),new V(0,0,1),new V(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,r=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),xo.setFromMatrixPosition(e.matrixWorld),n.position.copy(xo),ru.copy(n.position),ru.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(ru),n.updateMatrixWorld(),r.makeTranslation(-xo.x,-xo.y,-xo.z),pp.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(pp)}},Fs=class extends Us{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new Fu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Bu=class extends Fo{constructor(){super(new xi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ur=class extends Us{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(cn.DEFAULT_UP),this.updateMatrix(),this.target=new cn,this.shadow=new Bu}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Bs=class extends Us{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}};var hr=class{static decodeText(e){if(typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,r=e.length;n<r;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var vc=class extends zi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=tr.get(e);if(o!==void 0){if(s.manager.itemStart(e),o.then){o.then(h=>{t&&t(h),s.manager.itemEnd(e)}).catch(h=>{r&&r(h)});return}return setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;let u=fetch(e,a).then(function(h){return h.blob()}).then(function(h){return createImageBitmap(h,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(h){return tr.add(e,h),t&&t(h),s.manager.itemEnd(e),h}).catch(function(h){r&&r(h),tr.remove(e),s.manager.itemError(e),s.manager.itemEnd(e)});tr.add(e,u),s.manager.itemStart(e)}};var Ku="\\[\\]\\.:\\/",sS=new RegExp("["+Ku+"]","g"),Yu="[^"+Ku+"]",oS="[^"+Ku.replace("\\.","")+"]",aS=/((?:WC+[\/:])*)/.source.replace("WC",Yu),cS=/(WCOD+)?/.source.replace("WCOD",oS),lS=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Yu),uS=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Yu),hS=new RegExp("^"+aS+cS+lS+uS+"$"),fS=["material","materials","bones","map"],ku=class{constructor(e,t,n){let r=n||jt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},jt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(sS,"")}static parseTrackName(e){let t=hS.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);fS.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let u=n(a.children);if(u)return u}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let h=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let f=0;f<e.length;f++)if(e[f].name===h){h=f;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(h!==void 0){if(e[h]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[h]}}let o=e[r];if(o===void 0){let h=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+h+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let u=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}u=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(u=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(u=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[u],this.setValue=this.SetterByBindingTypeAndVersioning[u][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};jt.Composite=ku;jt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};jt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};jt.prototype.GetterByBindingType=[jt.prototype._getValue_direct,jt.prototype._getValue_array,jt.prototype._getValue_arrayElement,jt.prototype._getValue_toArray];jt.prototype.SetterByBindingTypeAndVersioning=[[jt.prototype._setValue_direct,jt.prototype._setValue_direct_setNeedsUpdate,jt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[jt.prototype._setValue_array,jt.prototype._setValue_array_setNeedsUpdate,jt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[jt.prototype._setValue_arrayElement,jt.prototype._setValue_arrayElement_setNeedsUpdate,jt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[jt.prototype._setValue_fromArray,jt.prototype._setValue_fromArray_setNeedsUpdate,jt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var xw=new Float32Array(1);var yc=class{constructor(e,t,n=0,r=1/0){this.ray=new Vr(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new Co,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}intersectObject(e,t=!0,n=[]){return zu(e,this,n,t),n.sort(mp),n}intersectObjects(e,t=!0,n=[]){for(let r=0,s=e.length;r<s;r++)zu(e[r],this,n,t);return n.sort(mp),n}};function mp(i,e){return i.distance-e.distance}function zu(i,e,t,n){if(i.layers.test(e.layers)&&i.raycast(e,t),n===!0){let r=i.children;for(let s=0,o=r.length;s<o;s++)zu(r[s],e,t,!0)}}var _c=class extends No{constructor(e=10,t=10,n=4473924,r=8947848){n=new rt(n),r=new rt(r);let s=t/2,o=e/t,a=e/2,u=[],h=[];for(let m=0,v=0,M=-a;m<=t;m++,M+=o){u.push(-a,0,M,a,0,M),u.push(M,0,-a,M,0,a);let x=m===s?n:r;x.toArray(h,v),v+=3,x.toArray(h,v),v+=3,x.toArray(h,v),v+=3,x.toArray(h,v),v+=3}let f=new _n;f.setAttribute("position",new Jt(u,3)),f.setAttribute("color",new Jt(h,3));let d=new Ds({vertexColors:!0,toneMapped:!1});super(f,d),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="160");Me();Se();var Fc=Sf(Xm(),1);Me();Se();var DS=["sit","sleep","read","water","call","wash","eat"],ln=16,qm=i=>Array.isArray(i)&&i.length===2&&i.every(Number.isInteger),Uc=i=>typeof i=="string"&&i.trim().length>0;function Km(i){let e=new Set,t=[];for(let n of[...i].sort((r,s)=>+!!s.position-+!!r.position)){let{id:r,name:s,price:o,size:a,position:u,model:h,color:f,interactions:d}=n,m=S=>{throw Error(String(r)+": invalid "+S)};(!Uc(r)||!/^[a-z][a-z0-9_-]*$/.test(r)||e.has(r))&&m("or duplicate id"),e.add(r),(!Uc(s)||!Number.isFinite(o)||o<0)&&m("name/price"),(!qm(a)||a.some(S=>S<1||S>ln-2))&&m("size"),u!==void 0&&!qm(u)&&m("position"),f!==void 0&&!/^#[0-9a-f]{6}$/i.test(f)&&m("color"),h!==void 0&&(!Uc(h)||!/^(?:[a-z][a-z0-9_-]*|(?:models\/)?[\w-]+\.glb)$/.test(h))&&m("model"),Array.isArray(d)||m("interactions");for(let S of d){(!Uc(S.action)||!Number.isFinite(S.duration)||S.duration<=0)&&m("action/duration");for(let[P,k]of Object.entries(S)){if(P==="animation"){DS.includes(k)||m("animation");continue}P==="action"||P==="duration"||(![...Nn,"happiness"].includes(P)||!Number.isFinite(k))&&m(P)}}let[v,M]=a,x=([S,P])=>S>=0&&P>=0&&S+v<=ln&&P+M<=ln&&(S>0||P>0)&&!t.some(k=>S<k.x+k.w&&S+v>k.x&&P<k.z+k.d&&P+M>k.z),y=[];for(let S=1;S<ln-M;S++)for(let P=1;P<ln-v;P++)y.push([P,S]);let[g,E]=u??y.find(x)??m("placement");x([g,E])||m("position or overlap"),t.push({data:n,x:g,z:E,w:v,d:M})}return t}var Bc=i=>{let e=new Fc.default.Grid(ln,ln);for(let{x:t,z:n,w:r,d:s}of i)for(let o=t;o<t+r;o++)for(let a=n;a<n+s;a++)e.setWalkableAt(o,a,!1);return e},NS=new Fc.default.AStarFinder({diagonalMovement:Fc.default.DiagonalMovement.OnlyWhenNoObstacles,heuristic:(i,e)=>Math.max(i,e)+(Math.SQRT2-1)*Math.min(i,e)});function rh(i,e,t){return i.isWalkableAt(...t)?NS.findPath(...e,...t,i.clone()):[]}function Ym(i,e){let t=[];for(let n of i){let{w:r,d:s}=n,o=[];for(let a=1;a<ln-r;a++)for(let u=1;u<ln-s;u++)a===n.x&&u===n.z||e.some(([h,f])=>h>=a-1&&h<=a+r&&f>=u-1&&f<=u+s)||t.some(h=>a<=h.x+h.w&&a+r>=h.x&&u<=h.z+h.d&&u+s>=h.z)||o.push({x:a,z:u,w:r,d:s});if(!o.length)return;t.push(o[Math.floor(Math.random()*o.length)])}return t}Me();Se();Me();Se();var OS=new Ui,US=new Os(1,20,14),sh=new Map;function kc(i,e,t,n,r,s,o,a,u){sh.has(t)||sh.set(t,new pi({color:t}));let h=new Zt(e,sh.get(t));return h.scale.set(o,a,u),h.position.set(n,r,s),h.castShadow=h.receiveShadow=!0,i.add(h),h}var We=(i,...e)=>kc(i,OS,...e),on=(i,...e)=>kc(i,US,...e);function $t(i,e=0,t=0,n=0){let r=new $n;return r.position.set(e,t,n),i.add(r),r}var Mi=11036227,sn=16773074,Gi=4796724;Me();Se();var FS=[1,2,3],BS=60,jm=6,kS=20,zS=["Pazartesi","Sal\u0131","\xC7ar\u015Famba","Per\u015Fembe","Cuma","Cumartesi","Pazar"],Jm=i=>{let e=(i%1440+1440)%1440/60;return e>=22||e<6},$m=i=>typeof i=="number"&&Number.isFinite(i)&&i>=0?i:480,Qm=i=>FS.includes(i)?i:1;function eg(i,e,t,n){return!Number.isFinite(e)||e<=0||t<=0?i:i+e*t*(n?BS:1)}var Zm=i=>String(i).padStart(2,"0");function tg(i){let e=Math.floor(i),t=Math.floor(e/1440),n=e%1440;return{time:Zm(Math.floor(n/60))+":"+Zm(n%60),day:t+1,weekday:zS[t%7]}}function ng(i){let e=(i%1440+1440)%1440/60,t=Math.PI*(e-jm)/(kS-jm),n=Math.sin(t);return{angle:t,height:n,sun:Math.max(0,n),night:Math.min(1,Math.max(0,(.3-n)/.6))}}var HS=46;function ig(i,e){let t=new Bs(16774892,1.65),n=new ur(16773593,2.05);n.position.set(12,19,16),n.target.position.set(8,0,8),n.castShadow=!0,Object.assign(n.shadow.camera,{left:-13,right:13,top:13,bottom:-13,near:1,far:70}),n.shadow.mapSize.set(2048,2048),n.shadow.normalBias=.018,i.add(t,n,n.target),We(i,Mi,8,-.39,8,16.15,.48,16.15),We(i,sn,8,-.105,8,16.1,.19,16.1);let r=new Ls(new Ui(1,.08,1),new pi,e*e);r.receiveShadow=!0;let s=[15648151,15384721,15317641,15780253];for(let D=0;D<e;D++)for(let A=0;A<e;A++)r.setMatrixAt(D*e+A,new Et().makeTranslation(D+.5,-.04,A+.5)),r.setColorAt(D*e+A,new rt(s[(D*7+A*3+D*A)%4]));i.add(r);let o=new _c(e,e,8803120,8803120);o.position.set(8,.009,8),o.material.transparent=!0,o.material.opacity=.26,i.add(o);let a=$t(i),u=$t(i);a.rotation.y=Math.PI/2;for(let D of[a,u]){let A=D===a?-8:8;We(D,D===a?9091239:11980727,A,1.85,-.13,16.25,3.7,.26),We(D,sn,A,3.72,-.13,16.38,.14,.36),We(D,sn,A,.15,.04,16,.3,.09);for(let G of[A-8,A+8])We(D,sn,G,1.85,0,.13,3.7,.15)}let h;for(let D of[-11.8,-5.4]){We(a,sn,D,2,.07,3.65,2.55,.15),h=We(a,10476781,D,2,.16,3.36,2.25,.06);for(let A of[-.58,.58])We(a,sn,D+A,2,.23,.09,2.3,.1);We(a,sn,D,2.28,.23,3.4,.09,.1),We(a,Mi,D,.73,.2,3.95,.13,.54)}for(let D of[4,6.5,9])We(u,Mi,D,2.15,.08,1.98,2.44,.14),We(u,sn,D,2.15,.16,1.8,2.26,.05),on(u,15304003,D-.26,2.55,.2,.38,.38,.03),We(u,5539703,D,1.68,.21,1.52,.72,.04),We(u,2711127,D,1.49,.24,1.52,.34,.04);let f=[],d=[];function m(D,A){We(D,Gi,A,2.5,.1,.22,.62,.12),We(D,Gi,A,2.9,.32,.09,.09,.44);let G=new pi({color:16774108,emissive:16758876,emissiveIntensity:0}),C=new Zt(new Os(.24,20,14),G);C.position.set(A,2.72,.52),D.add(C);let L=new Fs(16761466,0,20,1.4);L.position.set(A,2.7,1.5),D.add(L),f.push(L),d.push(G)}m(a,-8.6),m(u,2.1),m(u,11.2),We(i,11894877,8,.012,8,7,.018,6).castShadow=!1,We(i,16768936,8,.025,8,6.76,.012,5.76).castShadow=!1;for(let D of[5,11])for(let A of[-.1,.1])We(i,13595983,D+A,.034,8,.08,.007,5.74).castShadow=!1;o.position.y=.045;let v=new rt(16774892),M=new rt(7440068),x=new rt(16773593),y=new rt(16751181),g=new rt(11123967),E=new rt(10476781),S=new rt(1845842),P=D=>Math.min(1,Math.max(0,D));function k(D){let{angle:A,height:G,night:C}=ng(D);G>0?(n.position.set(8+26*Math.cos(A),2+24*Math.sin(A),22),n.color.copy(y).lerp(x,P(G*2.4)),n.intensity=2.05*P(G*1.7)):(n.position.set(22,24,26),n.color.copy(g),n.intensity=.6*P(-G/.3)),t.intensity=1.65-1.05*C,t.color.copy(v).lerp(M,C);let L=P((C-.4)/.4);for(let Z of f)Z.intensity=HS*L;for(let Z of d)Z.emissiveIntensity=1.8*L;return h?.material.color.copy(E).lerp(S,C),C}return{left:a,right:u,update:k}}Me();Se();var VS=new V(.42,1.6,.08),GS=new V,zc=new V,Xs=i=>{let e=Math.min(1,Math.max(0,i));return e*e*(3-2*e)};function rg(i){var t;let e=(t=i.userData).rest??(t.rest={position:i.position.clone(),rotation:i.rotation.clone(),visible:i.visible});i.position.copy(e.position),i.rotation.copy(e.rotation),i.visible=e.visible}function oh(i,e){let{body:t,legs:n,arms:r,knees:s,elbows:o,props:a,eyes:u}=i;for(let h of u)h.scale.y=.061;t.position.set(0,0,0),t.rotation.set(0,0,0);for(let h of[...n,...r,...s,...o])h.rotation.set(0,0,0);for(let h of Object.values(a))rg(h),h.visible=!1;for(let h of Object.values(e?.parts??{}))h&&rg(h)}function sg(i,e,t,n,r){let{actor:s,body:o,legs:a,arms:u,knees:h,elbows:f,props:d}=i;oh(i,e);let m=Math.min(1,n/.55,r/.55),v=m*m*(3-2*m),M=Math.sin(n*5),x=e.x+e.w/2-s.position.x,y=e.z+e.d/2-s.position.z,g=s.rotation.y,E=Math.hypot(x,y)||1,S=Math.atan2(x,y),P=0,k=0,D=0,A=t==="call"?e.parts?.handset:t==="read"?e.parts?.book??e.parts?.magazine:t==="eat"?e.parts?.food:void 0,G=!!A,C=Xs(n/.4)*Xs(r/.4),L=Xs((n-.4)/.45)*Xs(r/.4),Z=G?C*(1-L):0,ce=G?L:1,Ae=v>.7;if(t==="sit"||t==="sleep"){let oe=t==="sleep";if(S=oe?Math.PI/2:0,P=x+(oe?1.12:0),D=y+(oe?.42:e.data.model==="toilet"?.27:.63),k=oe?1.4+.018*Math.sin(n*3):.5,oe){for(let ue of i.eyes)ue.scale.y=.061-.05*v;o.rotation.x=-Math.PI/2*v;for(let ue of u)ue.rotation.x=-.25*v}else{for(let ue of a)ue.rotation.x=-Math.PI/2*v;for(let ue of h)ue.rotation.x=Math.PI/2*v;for(let ue of u)ue.rotation.x=-.42*v;for(let ue of f)ue.rotation.x=-.9*v}}else if(t==="eat"){let oe=(1-Math.cos(n*4))*.5;d.snack.visible=Ae,d.snack.position.set(.28-.15*oe,1.11+.39*oe,.52-.04*oe),u[1].rotation.x=-(1.35*Z+(.91+.48*oe)*ce)*v,f[1].rotation.x=-(.2*Z+(1.12+.39*oe)*ce)*v,u[1].rotation.y=-.27*ce*v}else if(t==="call")d.handset.visible=Ae,u[1].rotation.x=-(1.3*Z+1.46*ce)*v,f[1].rotation.x=-(.25*Z+2.04*ce)*v,u[0].rotation.x=-(.5+.4*M)*v*ce;else if(t==="read")d.book.visible=Ae,d.book.position.y=1.15+.032*M,u[0].rotation.x=-.92*v*ce,f[0].rotation.x=-1.18*v*ce,u[1].rotation.x=-(1.35*Z+.92*ce)*v,f[1].rotation.x=-(.2*Z+1.18*ce)*v;else if(t==="water"||t==="wash"){let oe=t==="water";d.can.visible=oe&&Ae,d.can.rotation.x=.7+.15*M,d.drops.visible=Ae,d.drops.children.forEach((ue,fe)=>{let xe=(n*1.9+fe/6)%1;ue.position.set((oe?.28:0)+Math.sin(fe*2)*.09,(oe?.87:1.46)-xe*(oe?.66:.3),oe?.95+.12*xe:.66)});for(let[ue,fe]of u.entries())fe.rotation.x=-(oe?.9:1.48+(ue?1:-1)*.14*M)*v,fe.rotation.y=(oe?0:ue?-.45:.45)*v}else u[1].rotation.x=-(1+.25*M)*v;if(G){let oe=.32*Z;P+=x/E*oe,D+=y/E*oe}o.position.set(v*(P*Math.cos(g)-D*Math.sin(g)),v*k+.16*Math.sin(Math.PI*v)*(k?1:0),v*(P*Math.sin(g)+D*Math.cos(g)));let W=S-g;if(o.rotation.order="YXZ",o.rotation.y=v*Math.atan2(Math.sin(W),Math.cos(W)),!G)return;s.updateWorldMatrix(!0,!0);let X=o.worldToLocal(A.getWorldPosition(GS)),te=L>.02;if(t==="call")d.handset.visible=te,d.handset.position.lerpVectors(X,VS,L),d.handset.rotation.z=(1-L)*Math.PI/2,A.visible=L<.5;else if(t==="read")d.book.visible=te,zc.copy(d.book.position),d.book.position.lerpVectors(X,zc,L),A.visible=L<.5;else{d.snack.visible=te,zc.copy(d.snack.position),d.snack.position.lerpVectors(X,zc,L);let oe=e.parts?.door;oe&&(oe.rotation.y=1.08*Xs(n/.5)*Xs(r/.5))}}Me();Se();Me();Se();var Hc={kisa:"K\u0131sa",topuz:"Topuz",uzun:"Uzun"},Ks=[{id:"kahve",label:"Koyu kahve",color:4796724},{id:"siyah",label:"Siyah",color:1972763},{id:"sari",label:"Sar\u0131",color:14131515},{id:"kizil",label:"K\u0131z\u0131l",color:10831407},{id:"gri",label:"Gri",color:12170414}],Ys=[{id:"acik",label:"A\xE7\u0131k",color:16767416},{id:"bugday",label:"Bu\u011Fday",color:16757889},{id:"esmer",label:"Esmer",color:14061404},{id:"koyu",label:"Koyu",color:9067068}],qs=[{id:"turuncu",label:"Turuncu ti\u015F\xF6rt",top:16755745,sleeve:16754210,legs:3162979},{id:"yesil",label:"Ye\u015Fil kazak",top:4165483,sleeve:4165483,legs:3096134},{id:"kirmizi",label:"K\u0131rm\u0131z\u0131 g\xF6mlek",top:13191226,sleeve:13191226,legs:2829634},{id:"mor",label:"Mor sweatshirt",top:8019624,sleeve:8019624,legs:3881807}],pr={hair:"topuz",hairColor:"kahve",skin:"bugday",outfit:"turuncu"},WS=i=>typeof i=="string"&&Object.hasOwn(Hc,i),ah=(i,e)=>i.some(t=>t.id===e);function Vc(i){let e=typeof i=="object"&&i!==null?i:{};return{hair:WS(e.hair)?e.hair:pr.hair,hairColor:ah(Ks,e.hairColor)?e.hairColor:pr.hairColor,skin:ah(Ys,e.skin)?e.skin:pr.skin,outfit:ah(qs,e.outfit)?e.outfit:pr.outfit}}var ch=(i,e)=>(i.find(t=>t.id===e)??i[0]).color,og=i=>qs.find(e=>e.id===i)??qs[0];function Gc(i,e=pr){let t=$t(i,.5,.05,.5),n=$t(t);t.rotation.y=Math.PI/4;let r=ch(Ys,e.skin),s=ch(Ks,e.hairColor),o=og(e.outfit),a=[],u=[],h=[],f=[];for(let E of[-1,1]){let S=$t(n,E*.145,.68,0),P=$t(n,E*.336,1.22,0);a.push(S),f.push(P);let k=$t(S,0,-.34,0),D=$t(P,0,-.31,0);u.push(k),h.push(D),We(S,o.legs,0,-.15,0,.23,.39,.28),We(k,o.legs,0,-.09,0,.23,.33,.28),We(k,sn,0,-.23,.055,.25,.17,.41),on(D,r,0,-.12,0,.107,.23,.11),We(P,o.sleeve,0,-.095,0,.2,.34,.35)}We(n,o.top,0,.99,0,.56,.67,.44),on(n,r,0,1.65,0,.398,.407,.385),on(n,s,0,1.855,-.07,.431,.331,.42),e.hair==="topuz"&&on(n,s,0,2.15,-.135,.23,.23,.23),e.hair==="uzun"&&on(n,s,0,1.66,-.19,.44,.56,.3);let d=[-1,1].map(E=>on(n,Gi,E*.144,1.64,.357,.036,.061,.033)),m=$t(n,0,1.17,.55);for(let E of[-1,1]){let S=$t(m,E*.21,0,0);S.rotation.y=E*.36,We(S,2520169,0,0,0,.45,.45,.06),We(S,sn,0,0,-.04,.41,.41,.035)}m.rotation.x=-.55;let v=$t(n);on(v,13519158,0,0,0,.145,.15,.14),on(v,3765574,.05,.15,0,.08,.035,.045);let M=$t(n,.42,1.6,.08);We(M,11744039,0,0,0,.12,.51,.14);for(let E of[-.22,.22])on(M,11744039,0,E,0,.11,.11,.12);let x=$t(n,.28,.99,.51);We(x,3509894,0,0,0,.32,.37,.39),We(x,3509894,0,.02,.29,.09,.09,.44).rotation.x=-.46;let y=$t(n);for(let E=0;E<6;E++)on(y,7654636,0,0,0,.035,.055,.035);let g={book:m,snack:v,handset:M,can:x,drops:y};for(let E of Object.values(g))E.visible=!1;return{actor:t,body:n,legs:a,arms:f,knees:u,elbows:h,props:g,eyes:d}}Me();Se();Me();Se();Me();Se();function lh(i,e){if(e===Ap)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Bo||e===bc){let t=i.getIndex();if(t===null){let o=[],a=i.getAttribute("position");if(a!==void 0){for(let u=0;u<a.count;u++)o.push(u);i.setIndex(o),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,r=[];if(e===Bo)for(let o=1;o<=n;o++)r.push(t.getX(0)),r.push(t.getX(o)),r.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(r.push(t.getX(o)),r.push(t.getX(o+1)),r.push(t.getX(o+2))):(r.push(t.getX(o+2)),r.push(t.getX(o+1)),r.push(t.getX(o)));r.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let s=i.clone();return s.setIndex(r),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}var Wc=class extends zi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new gh(t)}),this.register(function(t){return new Eh(t)}),this.register(function(t){return new Ah(t)}),this.register(function(t){return new Th(t)}),this.register(function(t){return new yh(t)}),this.register(function(t){return new _h(t)}),this.register(function(t){return new xh(t)}),this.register(function(t){return new bh(t)}),this.register(function(t){return new mh(t)}),this.register(function(t){return new Mh(t)}),this.register(function(t){return new vh(t)}),this.register(function(t){return new wh(t)}),this.register(function(t){return new Sh(t)}),this.register(function(t){return new dh(t)}),this.register(function(t){return new Rh(t)}),this.register(function(t){return new Ch(t)})}load(e,t,n,r){let s=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let h=hr.extractUrlBase(e);o=hr.resolveURL(h,this.path)}else o=hr.extractUrlBase(e);this.manager.itemStart(e);let a=function(h){r?r(h):console.error(h),s.manager.itemError(e),s.manager.itemEnd(e)},u=new Uo(this.manager);u.setPath(this.path),u.setResponseType("arraybuffer"),u.setRequestHeader(this.requestHeader),u.setWithCredentials(this.withCredentials),u.load(e,function(h){try{s.parse(h,o,function(f){t(f),s.manager.itemEnd(e)},a)}catch(f){a(f)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setDDSLoader(){throw new Error('THREE.GLTFLoader: "MSFT_texture_dds" no longer supported. Please update to "KHR_texture_basisu".')}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,r){let s,o={},a={},u=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(u.decode(new Uint8Array(e,0,4))===hg){try{o[Ot.KHR_BINARY_GLTF]=new Ph(e)}catch(d){r&&r(d);return}s=JSON.parse(o[Ot.KHR_BINARY_GLTF].content)}else s=JSON.parse(u.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){r&&r(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let h=new Fh(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});h.fileLoader.setRequestHeader(this.requestHeader);for(let f=0;f<this.pluginCallbacks.length;f++){let d=this.pluginCallbacks[f](h);d.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[d.name]=d,o[d.name]=!0}if(s.extensionsUsed)for(let f=0;f<s.extensionsUsed.length;++f){let d=s.extensionsUsed[f],m=s.extensionsRequired||[];switch(d){case Ot.KHR_MATERIALS_UNLIT:o[d]=new ph;break;case Ot.KHR_DRACO_MESH_COMPRESSION:o[d]=new Ih(s,this.dracoLoader);break;case Ot.KHR_TEXTURE_TRANSFORM:o[d]=new Lh;break;case Ot.KHR_MESH_QUANTIZATION:o[d]=new Dh;break;default:m.indexOf(d)>=0&&a[d]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+d+'".')}}h.setExtensions(o),h.setPlugins(a),h.parse(n,r)}parseAsync(e,t){let n=this;return new Promise(function(r,s){n.parse(e,t,r,s)})}};function XS(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}var Ot={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},dh=class{constructor(e){this.parser=e,this.name=Ot.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,r=t.length;n<r;n++){let s=t[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,r=t.cache.get(n);if(r)return r;let s=t.json,u=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e],h,f=new rt(16777215);u.color!==void 0&&f.setRGB(u.color[0],u.color[1],u.color[2],mn);let d=u.range!==void 0?u.range:0;switch(u.type){case"directional":h=new ur(f),h.target.position.set(0,0,-1),h.add(h.target);break;case"point":h=new Fs(f),h.distance=d;break;case"spot":h=new gc(f),h.distance=d,u.spot=u.spot||{},u.spot.innerConeAngle=u.spot.innerConeAngle!==void 0?u.spot.innerConeAngle:0,u.spot.outerConeAngle=u.spot.outerConeAngle!==void 0?u.spot.outerConeAngle:Math.PI/4,h.angle=u.spot.outerConeAngle,h.penumbra=1-u.spot.innerConeAngle/u.spot.outerConeAngle,h.target.position.set(0,0,-1),h.add(h.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+u.type)}return h.position.set(0,0,0),h.decay=2,gr(h,u),u.intensity!==void 0&&(h.intensity=u.intensity),h.name=t.createUniqueName(u.name||"light_"+e),r=Promise.resolve(h),t.cache.add(n,r),r}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,s=n.json.nodes[e],a=(s.extensions&&s.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(u){return n._getNodeRef(t.cache,a,u)})}},ph=class{constructor(){this.name=Ot.KHR_MATERIALS_UNLIT}getMaterialType(){return Dn}extendParams(e,t,n){let r=[];e.color=new rt(1,1,1),e.opacity=1;let s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){let o=s.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],mn),e.opacity=o[3]}s.baseColorTexture!==void 0&&r.push(n.assignTexture(e,"map",s.baseColorTexture,rn))}return Promise.all(r)}},mh=class{constructor(e){this.parser=e,this.name=Ot.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let r=this.parser.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=r.extensions[this.name].emissiveStrength;return s!==void 0&&(t.emissiveIntensity=s),Promise.resolve()}},gh=class{constructor(e){this.parser=e,this.name=Ot.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Qn}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(s.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new yt(a,a)}return Promise.all(s)}},vh=class{constructor(e){this.parser=e,this.name=Ot.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Qn}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(s)}},yh=class{constructor(e){this.parser=e,this.name=Ot.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Qn}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[];t.sheenColor=new rt(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=r.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],mn)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&s.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,rn)),o.sheenRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(s)}},_h=class{constructor(e){this.parser=e,this.name=Ot.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Qn}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&s.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(s)}},xh=class{constructor(e){this.parser=e,this.name=Ot.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Qn}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&s.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new rt().setRGB(a[0],a[1],a[2],mn),Promise.all(s)}},bh=class{constructor(e){this.parser=e,this.name=Ot.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Qn}extendMaterialParams(e,t){let r=this.parser.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=r.extensions[this.name];return t.ior=s.ior!==void 0?s.ior:1.5,Promise.resolve()}},Mh=class{constructor(e){this.parser=e,this.name=Ot.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Qn}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&s.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new rt().setRGB(a[0],a[1],a[2],mn),o.specularColorTexture!==void 0&&s.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,rn)),Promise.all(s)}},Sh=class{constructor(e){this.parser=e,this.name=Ot.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Qn}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&s.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(s)}},wh=class{constructor(e){this.parser=e,this.name=Ot.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Qn}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&s.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(s)}},Eh=class{constructor(e){this.parser=e,this.name=Ot.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,r=n.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let s=r.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,o)}},Ah=class{constructor(e){this.parser=e,this.name=Ot.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,r=n.json,s=r.textures[e];if(!s.extensions||!s.extensions[t])return null;let o=s.extensions[t],a=r.images[o.source],u=n.textureLoader;if(a.uri){let h=n.options.manager.getHandler(a.uri);h!==null&&(u=h)}return this.detectSupport().then(function(h){if(h)return n.loadTextureImage(e,o.source,u);if(r.extensionsRequired&&r.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Th=class{constructor(e){this.parser=e,this.name=Ot.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,r=n.json,s=r.textures[e];if(!s.extensions||!s.extensions[t])return null;let o=s.extensions[t],a=r.images[o.source],u=n.textureLoader;if(a.uri){let h=n.options.manager.getHandler(a.uri);h!==null&&(u=h)}return this.detectSupport().then(function(h){if(h)return n.loadTextureImage(e,o.source,u);if(r.extensionsRequired&&r.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Rh=class{constructor(e){this.name=Ot.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let r=n.extensions[this.name],s=this.parser.getDependency("buffer",r.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(a){let u=r.byteOffset||0,h=r.byteLength||0,f=r.count,d=r.byteStride,m=new Uint8Array(a,u,h);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(f,d,m,r.mode,r.filter).then(function(v){return v.buffer}):o.ready.then(function(){let v=new ArrayBuffer(f*d);return o.decodeGltfBuffer(new Uint8Array(v),f,d,m,r.mode,r.filter),v})})}else return null}},Ch=class{constructor(e){this.name=Ot.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let r=t.meshes[n.mesh];for(let h of r.primitives)if(h.mode!==ti.TRIANGLES&&h.mode!==ti.TRIANGLE_STRIP&&h.mode!==ti.TRIANGLE_FAN&&h.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],u={};for(let h in o)a.push(this.parser.getDependency("accessor",o[h]).then(f=>(u[h]=f,u[h])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(h=>{let f=h.pop(),d=f.isGroup?f.children:[f],m=h[0].count,v=[];for(let M of d){let x=new Et,y=new V,g=new di,E=new V(1,1,1),S=new Ls(M.geometry,M.material,m);for(let P=0;P<m;P++)u.TRANSLATION&&y.fromBufferAttribute(u.TRANSLATION,P),u.ROTATION&&g.fromBufferAttribute(u.ROTATION,P),u.SCALE&&E.fromBufferAttribute(u.SCALE,P),S.setMatrixAt(P,x.compose(y,g,E));for(let P in u)if(P==="_COLOR_0"){let k=u[P];S.instanceColor=new Xr(k.array,k.itemSize,k.normalized)}else P!=="TRANSLATION"&&P!=="ROTATION"&&P!=="SCALE"&&M.geometry.setAttribute(P,u[P]);cn.prototype.copy.call(S,M),this.parser.assignFinalMaterial(S),v.push(S)}return f.isGroup?(f.clear(),f.add(...v),f):v[0]}))}},hg="glTF",Vo=12,ag={JSON:1313821514,BIN:5130562},Ph=class{constructor(e){this.name=Ot.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Vo),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==hg)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let r=this.header.length-Vo,s=new DataView(e,Vo),o=0;for(;o<r;){let a=s.getUint32(o,!0);o+=4;let u=s.getUint32(o,!0);if(o+=4,u===ag.JSON){let h=new Uint8Array(e,Vo+o,a);this.content=n.decode(h)}else if(u===ag.BIN){let h=Vo+o;this.body=e.slice(h,h+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Ih=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Ot.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,r=this.dracoLoader,s=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},u={},h={};for(let f in o){let d=Oh[f]||f.toLowerCase();a[d]=o[f]}for(let f in e.attributes){let d=Oh[f]||f.toLowerCase();if(o[f]!==void 0){let m=n.accessors[e.attributes[f]],v=js[m.componentType];h[d]=v.name,u[d]=m.normalized===!0}}return t.getDependency("bufferView",s).then(function(f){return new Promise(function(d,m){r.decodeDracoFile(f,function(v){for(let M in v.attributes){let x=v.attributes[M],y=u[M];y!==void 0&&(x.normalized=y)}d(v)},a,h,mn,m)})})}},Lh=class{constructor(){this.name=Ot.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Dh=class{constructor(){this.name=Ot.KHR_MESH_QUANTIZATION}},Xc=class extends ar{constructor(e,t,n,r){super(e,t,n,r)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r*3+r;for(let o=0;o!==r;o++)t[o]=n[s+o];return t}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,u=a*2,h=a*3,f=r-t,d=(n-t)/f,m=d*d,v=m*d,M=e*h,x=M-h,y=-2*v+3*m,g=v-m,E=1-y,S=g-m+d;for(let P=0;P!==a;P++){let k=o[x+P+a],D=o[x+P+u]*f,A=o[M+P+a],G=o[M+P]*f;s[P]=E*k+S*D+y*A+g*G}return s}},qS=new di,Nh=class extends Xc{interpolate_(e,t,n,r){let s=super.interpolate_(e,t,n,r);return qS.fromArray(s).normalize().toArray(s),s}},ti={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},js={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},cg={9728:dn,9729:Ln,9984:Va,9985:Vu,9986:bo,9987:sr},lg={33071:Wn,33648:Ao,10497:zr},uh={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Oh={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},mr={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},KS={CUBICSPLINE:void 0,LINEAR:Hr,STEP:Ts},hh={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function YS(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new pi({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:_i})),i.DefaultMaterial}function qr(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function gr(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function jS(i,e,t){let n=!1,r=!1,s=!1;for(let h=0,f=e.length;h<f;h++){let d=e[h];if(d.POSITION!==void 0&&(n=!0),d.NORMAL!==void 0&&(r=!0),d.COLOR_0!==void 0&&(s=!0),n&&r&&s)break}if(!n&&!r&&!s)return Promise.resolve(i);let o=[],a=[],u=[];for(let h=0,f=e.length;h<f;h++){let d=e[h];if(n){let m=d.POSITION!==void 0?t.getDependency("accessor",d.POSITION):i.attributes.position;o.push(m)}if(r){let m=d.NORMAL!==void 0?t.getDependency("accessor",d.NORMAL):i.attributes.normal;a.push(m)}if(s){let m=d.COLOR_0!==void 0?t.getDependency("accessor",d.COLOR_0):i.attributes.color;u.push(m)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(u)]).then(function(h){let f=h[0],d=h[1],m=h[2];return n&&(i.morphAttributes.position=f),r&&(i.morphAttributes.normal=d),s&&(i.morphAttributes.color=m),i.morphTargetsRelative=!0,i})}function ZS(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,r=t.length;n<r;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function JS(i){let e,t=i.extensions&&i.extensions[Ot.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+fh(t.attributes):e=i.indices+":"+fh(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,r=i.targets.length;n<r;n++)e+=":"+fh(i.targets[n]);return e}function fh(i){let e="",t=Object.keys(i).sort();for(let n=0,r=t.length;n<r;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Uh(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function $S(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":"image/png"}var QS=new Et,Fh=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new XS,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,r=!1,s=-1;typeof navigator<"u"&&(n=/^((?!chrome|android).)*safari/i.test(navigator.userAgent)===!0,r=navigator.userAgent.indexOf("Firefox")>-1,s=r?navigator.userAgent.match(/Firefox\/([0-9]+)\./)[1]:-1),typeof createImageBitmap>"u"||n||r&&s<98?this.textureLoader=new mc(this.options.manager):this.textureLoader=new vc(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Uo(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,r=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][r.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:r.asset,parser:n,userData:{}};return qr(s,a,r),gr(a,r),Promise.all(n._invokeAll(function(u){return u.afterRoot&&u.afterRoot(a)})).then(function(){e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let r=0,s=t.length;r<s;r++){let o=t[r].joints;for(let a=0,u=o.length;a<u;a++)e[o[a]].isBone=!0}for(let r=0,s=e.length;r<s;r++){let o=e[r];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let r=n.clone(),s=(o,a)=>{let u=this.associations.get(o);u!=null&&this.associations.set(a,u);for(let[h,f]of o.children.entries())s(f,a.children[h])};return s(n,r),r.name+="_instance_"+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let r=e(t[n]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let r=0;r<t.length;r++){let s=e(t[r]);s&&n.push(s)}return n}getDependency(e,t){let n=e+":"+t,r=this.cache.get(n);if(!r){switch(e){case"scene":r=this.loadScene(t);break;case"node":r=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":r=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":r=this.loadAccessor(t);break;case"bufferView":r=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":r=this.loadBuffer(t);break;case"material":r=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":r=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":r=this.loadSkin(t);break;case"animation":r=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":r=this.loadCamera(t);break;default:if(r=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!r)throw new Error("Unknown type: "+e);break}this.cache.add(n,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,r=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(r.map(function(s,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Ot.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(s,o){n.load(hr.resolveURL(t.uri,r.path),s,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let r=t.byteLength||0,s=t.byteOffset||0;return n.slice(s,s+r)})}loadAccessor(e){let t=this,n=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let o=uh[r.type],a=js[r.componentType],u=r.normalized===!0,h=new a(r.count*o);return Promise.resolve(new pn(h,o,u))}let s=[];return r.bufferView!==void 0?s.push(this.getDependency("bufferView",r.bufferView)):s.push(null),r.sparse!==void 0&&(s.push(this.getDependency("bufferView",r.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",r.sparse.values.bufferView))),Promise.all(s).then(function(o){let a=o[0],u=uh[r.type],h=js[r.componentType],f=h.BYTES_PER_ELEMENT,d=f*u,m=r.byteOffset||0,v=r.bufferView!==void 0?n.bufferViews[r.bufferView].byteStride:void 0,M=r.normalized===!0,x,y;if(v&&v!==d){let g=Math.floor(m/v),E="InterleavedBuffer:"+r.bufferView+":"+r.componentType+":"+g+":"+r.count,S=t.cache.get(E);S||(x=new h(a,g*v,r.count*v/f),S=new Is(x,v/f),t.cache.add(E,S)),y=new Wr(S,u,m%v/f,M)}else a===null?x=new h(r.count*u):x=new h(a,m,r.count*u),y=new pn(x,u,M);if(r.sparse!==void 0){let g=uh.SCALAR,E=js[r.sparse.indices.componentType],S=r.sparse.indices.byteOffset||0,P=r.sparse.values.byteOffset||0,k=new E(o[1],S,r.sparse.count*g),D=new h(o[2],P,r.sparse.count*u);a!==null&&(y=new pn(y.array.slice(),y.itemSize,y.normalized));for(let A=0,G=k.length;A<G;A++){let C=k[A];if(y.setX(C,D[A*u]),u>=2&&y.setY(C,D[A*u+1]),u>=3&&y.setZ(C,D[A*u+2]),u>=4&&y.setW(C,D[A*u+3]),u>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}}return y})}loadTexture(e){let t=this.json,n=this.options,s=t.textures[e].source,o=t.images[s],a=this.textureLoader;if(o.uri){let u=n.manager.getHandler(o.uri);u!==null&&(a=u)}return this.loadTextureImage(e,s,a)}loadTextureImage(e,t,n){let r=this,s=this.json,o=s.textures[e],a=s.images[t],u=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[u])return this.textureCache[u];let h=this.loadImageSource(t,n).then(function(f){f.flipY=!1,f.name=o.name||a.name||"",f.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(f.name=a.uri);let m=(s.samplers||{})[o.sampler]||{};return f.magFilter=cg[m.magFilter]||Ln,f.minFilter=cg[m.minFilter]||sr,f.wrapS=lg[m.wrapS]||zr,f.wrapT=lg[m.wrapT]||zr,r.associations.set(f,{textures:e}),f}).catch(function(){return null});return this.textureCache[u]=h,h}loadImageSource(e,t){let n=this,r=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());let o=r.images[e],a=self.URL||self.webkitURL,u=o.uri||"",h=!1;if(o.bufferView!==void 0)u=n.getDependency("bufferView",o.bufferView).then(function(d){h=!0;let m=new Blob([d],{type:o.mimeType});return u=a.createObjectURL(m),u});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let f=Promise.resolve(u).then(function(d){return new Promise(function(m,v){let M=m;t.isImageBitmapLoader===!0&&(M=function(x){let y=new Sn(x);y.needsUpdate=!0,m(y)}),t.load(hr.resolveURL(d,s.path),M,void 0,v)})}).then(function(d){return h===!0&&a.revokeObjectURL(u),d.userData.mimeType=o.mimeType||$S(o.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",u),d});return this.sourceCache[e]=f,f}assignTexture(e,t,n,r){let s=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),s.extensions[Ot.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[Ot.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let u=s.associations.get(o);o=s.extensions[Ot.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),s.associations.set(o,u)}}return r!==void 0&&(o.colorSpace=r),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,r=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,u=this.cache.get(a);u||(u=new Oo,Bn.prototype.copy.call(u,n),u.color.copy(n.color),u.map=n.map,u.sizeAttenuation=!1,this.cache.add(a,u)),n=u}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,u=this.cache.get(a);u||(u=new Ds,Bn.prototype.copy.call(u,n),u.color.copy(n.color),u.map=n.map,this.cache.add(a,u)),n=u}if(r||s||o){let a="ClonedMaterial:"+n.uuid+":";r&&(a+="derivative-tangents:"),s&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let u=this.cache.get(a);u||(u=n.clone(),s&&(u.vertexColors=!0),o&&(u.flatShading=!0),r&&(u.normalScale&&(u.normalScale.y*=-1),u.clearcoatNormalScale&&(u.clearcoatNormalScale.y*=-1)),this.cache.add(a,u),this.associations.set(u,this.associations.get(n))),n=u}e.material=n}getMaterialType(){return pi}loadMaterial(e){let t=this,n=this.json,r=this.extensions,s=n.materials[e],o,a={},u=s.extensions||{},h=[];if(u[Ot.KHR_MATERIALS_UNLIT]){let d=r[Ot.KHR_MATERIALS_UNLIT];o=d.getMaterialType(),h.push(d.extendParams(a,s,t))}else{let d=s.pbrMetallicRoughness||{};if(a.color=new rt(1,1,1),a.opacity=1,Array.isArray(d.baseColorFactor)){let m=d.baseColorFactor;a.color.setRGB(m[0],m[1],m[2],mn),a.opacity=m[3]}d.baseColorTexture!==void 0&&h.push(t.assignTexture(a,"map",d.baseColorTexture,rn)),a.metalness=d.metallicFactor!==void 0?d.metallicFactor:1,a.roughness=d.roughnessFactor!==void 0?d.roughnessFactor:1,d.metallicRoughnessTexture!==void 0&&(h.push(t.assignTexture(a,"metalnessMap",d.metallicRoughnessTexture)),h.push(t.assignTexture(a,"roughnessMap",d.metallicRoughnessTexture))),o=this._invokeOne(function(m){return m.getMaterialType&&m.getMaterialType(e)}),h.push(Promise.all(this._invokeAll(function(m){return m.extendMaterialParams&&m.extendMaterialParams(e,a)})))}s.doubleSided===!0&&(a.side=On);let f=s.alphaMode||hh.OPAQUE;if(f===hh.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,f===hh.MASK&&(a.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&o!==Dn&&(h.push(t.assignTexture(a,"normalMap",s.normalTexture)),a.normalScale=new yt(1,1),s.normalTexture.scale!==void 0)){let d=s.normalTexture.scale;a.normalScale.set(d,d)}if(s.occlusionTexture!==void 0&&o!==Dn&&(h.push(t.assignTexture(a,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&o!==Dn){let d=s.emissiveFactor;a.emissive=new rt().setRGB(d[0],d[1],d[2],mn)}return s.emissiveTexture!==void 0&&o!==Dn&&h.push(t.assignTexture(a,"emissiveMap",s.emissiveTexture,rn)),Promise.all(h).then(function(){let d=new o(a);return s.name&&(d.name=s.name),gr(d,s),t.associations.set(d,{materials:e}),s.extensions&&qr(r,d,s),d})}createUniqueName(e){let t=jt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,r=this.primitiveCache;function s(a){return n[Ot.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(u){return ug(u,a,t)})}let o=[];for(let a=0,u=e.length;a<u;a++){let h=e[a],f=JS(h),d=r[f];if(d)o.push(d.promise);else{let m;h.extensions&&h.extensions[Ot.KHR_DRACO_MESH_COMPRESSION]?m=s(h):m=ug(new _n,h,t),r[f]={primitive:h,promise:m},o.push(m)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,r=this.extensions,s=n.meshes[e],o=s.primitives,a=[];for(let u=0,h=o.length;u<h;u++){let f=o[u].material===void 0?YS(this.cache):this.getDependency("material",o[u].material);a.push(f)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(u){let h=u.slice(0,u.length-1),f=u[u.length-1],d=[];for(let v=0,M=f.length;v<M;v++){let x=f[v],y=o[v],g,E=h[v];if(y.mode===ti.TRIANGLES||y.mode===ti.TRIANGLE_STRIP||y.mode===ti.TRIANGLE_FAN||y.mode===void 0)g=s.isSkinnedMesh===!0?new sc(x,E):new Zt(x,E),g.isSkinnedMesh===!0&&g.normalizeSkinWeights(),y.mode===ti.TRIANGLE_STRIP?g.geometry=lh(g.geometry,bc):y.mode===ti.TRIANGLE_FAN&&(g.geometry=lh(g.geometry,Bo));else if(y.mode===ti.LINES)g=new No(x,E);else if(y.mode===ti.LINE_STRIP)g=new Ns(x,E);else if(y.mode===ti.LINE_LOOP)g=new ac(x,E);else if(y.mode===ti.POINTS)g=new cc(x,E);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+y.mode);Object.keys(g.geometry.morphAttributes).length>0&&ZS(g,s),g.name=t.createUniqueName(s.name||"mesh_"+e),gr(g,s),y.extensions&&qr(r,g,y),t.assignFinalMaterial(g),d.push(g)}for(let v=0,M=d.length;v<M;v++)t.associations.set(d[v],{meshes:e,primitives:v});if(d.length===1)return s.extensions&&qr(r,d[0],s),d[0];let m=new $n;s.extensions&&qr(r,m,s),t.associations.set(m,{meshes:e});for(let v=0,M=d.length;v<M;v++)m.add(d[v]);return m})}loadCamera(e){let t,n=this.json.cameras[e],r=n[n.type];if(!r){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Mn(Sc.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):n.type==="orthographic"&&(t=new xi(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),gr(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let r=0,s=t.joints.length;r<s;r++)n.push(this._loadNodeShallow(t.joints[r]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(r){let s=r.pop(),o=r,a=[],u=[];for(let h=0,f=o.length;h<f;h++){let d=o[h];if(d){a.push(d);let m=new Et;s!==null&&m.fromArray(s.array,h*16),u.push(m)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[h])}return new oc(a,u)})}loadAnimation(e){let t=this.json,n=this,r=t.animations[e],s=r.name?r.name:"animation_"+e,o=[],a=[],u=[],h=[],f=[];for(let d=0,m=r.channels.length;d<m;d++){let v=r.channels[d],M=r.samplers[v.sampler],x=v.target,y=x.node,g=r.parameters!==void 0?r.parameters[M.input]:M.input,E=r.parameters!==void 0?r.parameters[M.output]:M.output;x.node!==void 0&&(o.push(this.getDependency("node",y)),a.push(this.getDependency("accessor",g)),u.push(this.getDependency("accessor",E)),h.push(M),f.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(u),Promise.all(h),Promise.all(f)]).then(function(d){let m=d[0],v=d[1],M=d[2],x=d[3],y=d[4],g=[];for(let E=0,S=m.length;E<S;E++){let P=m[E],k=v[E],D=M[E],A=x[E],G=y[E];if(P===void 0)continue;P.updateMatrix&&P.updateMatrix();let C=n._createAnimationTracks(P,k,D,A,G);if(C)for(let L=0;L<C.length;L++)g.push(C[L])}return new pc(s,void 0,g)})}createNodeMesh(e){let t=this.json,n=this,r=t.nodes[e];return r.mesh===void 0?null:n.getDependency("mesh",r.mesh).then(function(s){let o=n._getNodeRef(n.meshCache,r.mesh,s);return r.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let u=0,h=r.weights.length;u<h;u++)a.morphTargetInfluences[u]=r.weights[u]}),o})}loadNode(e){let t=this.json,n=this,r=t.nodes[e],s=n._loadNodeShallow(e),o=[],a=r.children||[];for(let h=0,f=a.length;h<f;h++)o.push(n.getDependency("node",a[h]));let u=r.skin===void 0?Promise.resolve(null):n.getDependency("skin",r.skin);return Promise.all([s,Promise.all(o),u]).then(function(h){let f=h[0],d=h[1],m=h[2];m!==null&&f.traverse(function(v){v.isSkinnedMesh&&v.bind(m,QS)});for(let v=0,M=d.length;v<M;v++)f.add(d[v]);return f})}_loadNodeShallow(e){let t=this.json,n=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let s=t.nodes[e],o=s.name?r.createUniqueName(s.name):"",a=[],u=r._invokeOne(function(h){return h.createNodeMesh&&h.createNodeMesh(e)});return u&&a.push(u),s.camera!==void 0&&a.push(r.getDependency("camera",s.camera).then(function(h){return r._getNodeRef(r.cameraCache,s.camera,h)})),r._invokeAll(function(h){return h.createNodeAttachment&&h.createNodeAttachment(e)}).forEach(function(h){a.push(h)}),this.nodeCache[e]=Promise.all(a).then(function(h){let f;if(s.isBone===!0?f=new Do:h.length>1?f=new $n:h.length===1?f=h[0]:f=new cn,f!==h[0])for(let d=0,m=h.length;d<m;d++)f.add(h[d]);if(s.name&&(f.userData.name=s.name,f.name=o),gr(f,s),s.extensions&&qr(n,f,s),s.matrix!==void 0){let d=new Et;d.fromArray(s.matrix),f.applyMatrix4(d)}else s.translation!==void 0&&f.position.fromArray(s.translation),s.rotation!==void 0&&f.quaternion.fromArray(s.rotation),s.scale!==void 0&&f.scale.fromArray(s.scale);return r.associations.has(f)||r.associations.set(f,{}),r.associations.get(f).nodes=e,f}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],r=this,s=new $n;n.name&&(s.name=r.createUniqueName(n.name)),gr(s,n),n.extensions&&qr(t,s,n);let o=n.nodes||[],a=[];for(let u=0,h=o.length;u<h;u++)a.push(r.getDependency("node",o[u]));return Promise.all(a).then(function(u){for(let f=0,d=u.length;f<d;f++)s.add(u[f]);let h=f=>{let d=new Map;for(let[m,v]of r.associations)(m instanceof Bn||m instanceof Sn)&&d.set(m,v);return f.traverse(m=>{let v=r.associations.get(m);v!=null&&d.set(m,v)}),d};return r.associations=h(s),s})}_createAnimationTracks(e,t,n,r,s){let o=[],a=e.name?e.name:e.uuid,u=[];mr[s.path]===mr.weights?e.traverse(function(m){m.morphTargetInfluences&&u.push(m.name?m.name:m.uuid)}):u.push(a);let h;switch(mr[s.path]){case mr.weights:h=Bi;break;case mr.rotation:h=bi;break;case mr.position:case mr.scale:h=ki;break;default:switch(n.itemSize){case 1:h=Bi;break;case 2:case 3:default:h=ki;break}break}let f=r.interpolation!==void 0?KS[r.interpolation]:Hr,d=this._getArrayFromAccessor(n);for(let m=0,v=u.length;m<v;m++){let M=new h(u[m]+"."+mr[s.path],t.array,d,f);r.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(M),o.push(M)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Uh(t.constructor),r=new Float32Array(t.length);for(let s=0,o=t.length;s<o;s++)r[s]=t[s]*n;t=r}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let r=this instanceof bi?Nh:Xc;return new r(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function ew(i,e,t){let n=e.attributes,r=new Fn;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],u=a.min,h=a.max;if(u!==void 0&&h!==void 0){if(r.set(new V(u[0],u[1],u[2]),new V(h[0],h[1],h[2])),a.normalized){let f=Uh(js[a.componentType]);r.min.multiplyScalar(f),r.max.multiplyScalar(f)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let s=e.targets;if(s!==void 0){let a=new V,u=new V;for(let h=0,f=s.length;h<f;h++){let d=s[h];if(d.POSITION!==void 0){let m=t.json.accessors[d.POSITION],v=m.min,M=m.max;if(v!==void 0&&M!==void 0){if(u.setX(Math.max(Math.abs(v[0]),Math.abs(M[0]))),u.setY(Math.max(Math.abs(v[1]),Math.abs(M[1]))),u.setZ(Math.max(Math.abs(v[2]),Math.abs(M[2]))),m.normalized){let x=Uh(js[m.componentType]);u.multiplyScalar(x)}a.max(u)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}r.expandByVector(a)}i.boundingBox=r;let o=new Xn;r.getCenter(o.center),o.radius=r.min.distanceTo(r.max)/2,i.boundingSphere=o}function ug(i,e,t){let n=e.attributes,r=[];function s(o,a){return t.getDependency("accessor",o).then(function(u){i.setAttribute(a,u)})}for(let o in n){let a=Oh[o]||o.toLowerCase();a in i.attributes||r.push(s(n[o],a))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});r.push(o)}return Gt.workingColorSpace!==mn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Gt.workingColorSpace}" not supported.`),gr(i,e),ew(i,e,t),Promise.all(r).then(function(){return e.targets!==void 0?jS(i,e.targets,t):i})}Me();Se();var fg={sofa(i){We(i,12932155,0,.5,0,3.94,.74,1.88),We(i,13985353,0,1.18,-.73,3.9,1.25,.45);for(let e of[-1,1])We(i,15829601,e*.81,.92,.2,1.58,.32,1.35),We(i,14575947,e*1.78,.96,.12,.36,.78,1.62),We(i,e===1?sn:16760651,e*1.07,1.4,-.24,.78,.73,.33).rotation.z=e*.16;return{}},table(i){We(i,Mi,0,.81,0,2.88,.2,1.82);for(let t of[-1.2,1.2])for(let n of[-.68,.68])We(i,Gi,t,.38,n,.15,.76,.15);let e=$t(i,.52,.98,.15);return We(e,3570809,0,0,0,.78,.14,.96),We(e,sn,0,.012,.01,.79,.07,.96),{magazine:e}},shelf(i){We(i,7358003,0,1.32,-.41,2.96,2.64,.14);for(let t of[-1.4,1.4])We(i,Mi,t,1.32,0,.14,2.64,.93);let e={};for(let t=0;t<4;t++)if(We(i,Mi,0,.13+t*.83,0,2.96,.15,.96),t<3)for(let n=0;n<9;n++){let r=.38+(t+n*3)%5*.065,s=[sn,3573890,14849090,11816504][(t+n)%4],o=n*.28-1.12,a=.21+t*.83+r/2;if(t===1&&n===4){let u=$t(i,o,a,0);We(u,s,0,0,0,.24,r,.63),e.book=u}else We(i,s,o,a,0,.24,r,.63)}return e},plant(i){kc(i,new hc(.64,.44,1,16),12609091,0,.5,0,1,1,1);for(let e=0;e<9;e++){let t=$t(i);t.rotation.y=e*2.4,on(t,e%2?4556384:2582862,.35,1.52+e*.082,0,.27,.81,.22).rotation.z=-.49}return{}},stool(i){return We(i,2380883,0,.31,0,1.58,.52,1.58),We(i,4824729,0,.75,0,1.85,.58,1.85),We(i,7191216,0,1.06,0,1.78,.09,1.78),{}},fridge(i){i.rotation.y=Math.PI/2,We(i,4487538,0,1.44,0,1.64,2.86,1.42),We(i,2906709,0,1,.72,1.44,1.7,.03);for(let n of[.55,1.05,1.5])We(i,sn,0,n,.76,1.4,.04,.08);let e=$t(i,-.4,.7,.76);on(e,13519158,0,0,0,.11,.11,.05),We(i,16765034,.1,.72,.76,.3,.28,.08),on(i,3765574,.45,.68,.76,.1,.1,.06),We(i,15829601,-.2,1.22,.76,.34,.26,.08),We(i,9226941,.35,1.2,.76,.26,.22,.08);let t={food:e};for(let[n,[r,s]]of[[1,1.87],[2.42,.86]].entries()){let o=$t(i,.8,r,.73);We(o,9226941,-.8,0,0,1.6,s,.17),We(o,sn,-1.39,0,.15,.09,.54,.09),n===0?t.door=o:We(o,16765034,-.59,-.05,.11,.38,.35,.04).rotation.z=.2}return t},sink(i){We(i,Mi,0,.51,0,1.76,1,.84);for(let e of[-.44,.44])We(i,5539193,e,.53,.42,.83,.85,.05),on(i,sn,e,.78,.47,.06,.06,.06);return We(i,sn,0,1.08,0,1.94,.18,.98),on(i,8829644,0,1.17,0,.64,.03,.34),We(i,Gi,0,1.41,-.36,.07,.54,.07),We(i,Gi,0,1.66,-.22,.07,.07,.32),{}},toilet(i){return We(i,sn,0,.97,-.6,.94,1.6,.53),We(i,5671300,0,1.8,-.6,.99,.09,.59),We(i,sn,0,.31,.18,.62,.6,.79),on(i,sn,0,.67,.21,.49,.39,.72),on(i,8235429,0,.9,.21,.48,.14,.7),on(i,sn,0,.96,.21,.45,.12,.65),{}},phone(i){We(i,Mi,0,.55,0,.84,1.1,.83),We(i,15583378,0,1.12,0,.98,.1,.98),We(i,13387312,0,1.32,0,.69,.31,.62),on(i,sn,0,1.49,.1,.19,.03,.19);let e=$t(i,0,1.65,-.15);We(e,11020838,0,0,0,.87,.16,.19);for(let t of[-.33,.33])on(e,11744039,t,-.06,0,.14,.15,.16);return{handset:e}}};async function dg(i){return Promise.all(Km(ht).map(async e=>{let{data:t,x:n,z:r,w:s,d:o}=e,a=$t(i,n+s/2,0,r+o/2),u=t.model??"box",h={};if(u.endsWith(".glb")){let{scene:f}=await new Wc().loadAsync(ut[u]),d=new Fn().setFromObject(f),m=d.getSize(new V),v=d.getCenter(new V),M=.96*Math.min(s/m.x,o/m.z,3.5/m.y),x=$t(a);x.add(f),x.scale.setScalar(M),x.position.set(-v.x,-d.min.y,-v.z).multiplyScalar(M),f.traverse(y=>{y instanceof Zt&&(y.castShadow=y.receiveShadow=!0)})}else u==="box"?We(a,parseInt((t.color??"#528678").slice(1),16),0,.55,0,s*.94,1.1,o*.94):h=fg[u](a);return{...e,model:a,parts:h}}))}Me();Se();var Go=Sc.clamp,qc=i=>typeof i=="number"&&Number.isFinite(i);function pg(i,e,t,n,r){let s=i.domElement,o=new V(8,1.65,8),a=1,u=0,h=1,f=0,d=0,m=0;function v(){r();let A=innerWidth,G=innerHeight,C=h*a;f=Go(f,-Math.min(10*C,A*.34+9*h*(a-1)),Math.min(10*C,A*.34+9*h*(a-1))),d=Go(d,-Math.min(6*C,G*.3+5*h*(a-1)),Math.min(6*C,G*.3+5*h*(a-1)));let L=Math.abs(f)/(11*C)+Math.abs(d)/(6.4*C);L>1&&(f/=L,d/=L),e.left=(-A/2-f)/C,e.right=e.left+A/C,e.top=(m+d)/C,e.bottom=e.top-G/C;let Z=[1,1,-1,-1][u],ce=[1,-1,-1,1][u];e.position.set(8+24*Z,1.65+24,8+24*ce),e.lookAt(o),e.updateProjectionMatrix(),e.updateMatrixWorld(),t.left.visible=Z>0,t.right.visible=ce>0}function M(){let A=innerWidth,G=innerHeight,C=A<=650?126:76,L=A<=740&&G>=580?212:94;m=(G+L-C)/2;let Z=Math.min(A/24.5,Math.max(G*.4,G-L-C)/16.5);f*=Z/h,d*=Z/h,h=Z,i.setPixelRatio(Math.min(devicePixelRatio,2)),i.setSize(A,G),v()}function x(A,G,C=G){let L=Go(a*A,.75,4);f=C.x-innerWidth/2-(G.x-innerWidth/2-f)*L/a,d=C.y-m-(G.y-m-d)*L/a,a=L,v()}function y(A){if(A==="reset")f=d=u=0,a=1;else if(A==="cw"||A==="ccw")u=(u+(A==="cw"?1:3))%4;else return x(A==="in"?1.25:.8,{x:innerWidth/2,y:m});v()}document.querySelectorAll("nav button").forEach(A=>A.onclick=()=>y(A.id)),window.addEventListener("keydown",A=>{if(A.altKey||A.ctrlKey||A.metaKey)return;let G=A.target;if(G?.isContentEditable||/^(INPUT|TEXTAREA|SELECT)$/.test(G?.tagName??"")||document.querySelector("dialog[open]"))return;let L={q:"ccw",e:"cw",home:"reset","+":"in","=":"in","-":"out"}[A.key.toLowerCase()];L&&(A.preventDefault(),y(L))}),s.addEventListener("wheel",A=>{A.preventDefault(),x(Math.exp(-Go(A.deltaY*(A.deltaMode?16:1),-180,180)*.002),{x:A.clientX,y:A.clientY})},{passive:!1});let g=new Map,E=!1,S={x:0,y:0},P=A=>({x:A.clientX,y:A.clientY}),k=(A,G)=>Math.hypot(A.x-G.x,A.y-G.y);function D(){let[A,G]=g.values();return G?{mid:{x:(A.x+G.x)/2,y:(A.y+G.y)/2},span:Math.max(1,k(A,G))}:{mid:A,span:1}}return s.onpointerdown=A=>{A.button!==0||g.size>=2||(s.setPointerCapture(A.pointerId),g.set(A.pointerId,P(A)),S=P(A),E=g.size>1,r())},s.addEventListener("pointermove",A=>{if(!g.has(A.pointerId)||!E&&k(P(A),S)<6)return;E=!0;let G=D();g.set(A.pointerId,P(A));let C=D();x(C.span/G.span,G.mid,C.mid)}),s.onpointerup=A=>{g.delete(A.pointerId)&&!E&&k(P(A),S)<6&&n(A)},s.onlostpointercapture=s.onpointercancel=A=>{g.delete(A.pointerId),E=!0},window.addEventListener("resize",M),M(),{state:()=>({zoom:a,quarter:u,ox:f,oy:d}),restore(A){A&&(qc(A.zoom)&&(a=Go(A.zoom,.75,4)),qc(A.quarter)&&(u=(Math.round(A.quarter)%4+4)%4),qc(A.ox)&&(f=A.ox),qc(A.oy)&&(d=A.oy),v())}}}Me();Se();var mg=.4;function gg(i){let e=document.createElement("canvas"),t=new lc(e);t.colorSpace=rn;let n=new rc(new Lo({map:t,transparent:!0,depthTest:!1,depthWrite:!1}));n.renderOrder=10,n.position.y=2.66;let r=i,s=!1,o=!1;function a(){let u=Math.min(globalThis.devicePixelRatio||1,2),h=e.getContext("2d"),f=`600 ${28*u}px system-ui, sans-serif`,d=r||"Sakin";h.font=f;let m=Math.ceil(h.measureText(d).width+36*u),v=Math.ceil(46*u);e.width=m,e.height=v,h.font=f,h.textBaseline="middle",h.textAlign="center",h.beginPath(),h.roundRect(0,0,m,v,v/2),h.fillStyle=s?"#214d41":"#fffdf5",h.fill(),h.fillStyle=s?"#ffffff":"#254539",h.fillText(d,m/2,v/2+u),t.needsUpdate=!0,n.scale.set(m/v*mg,mg,1),o=!0}return{sprite:n,update(u,h){o&&u===r&&h===s||(r=u,s=h,a())},dispose(){t.dispose(),n.material.dispose()}}}Me();Se();function vg(i){let e=document.querySelector("#menu-button"),t=document.querySelector("#menu"),n=document.querySelector("#new-character"),r=document.querySelector("#delete-character"),s=document.querySelector("#new-game"),o=document.querySelector("#menu-note"),a=document.querySelector("#confirm"),u=a.querySelector("#confirm-title"),h=a.querySelector("#confirm-text"),f=a.querySelector("#confirm-yes"),d=a.querySelector("#confirm-no");function m(M){if(t.hidden=!M,e.setAttribute("aria-expanded",String(M)),!M)return;let{count:x,max:y,persistent:g}=i.status();n.disabled=x>=y,r.disabled=x<=1,o.textContent=x+"/"+y+" karakter \xB7 "+(g?"kay\u0131t a\xE7\u0131k":"kay\u0131t kapal\u0131, bu oturumla s\u0131n\u0131rl\u0131")}function v(M,x,y,g){u.textContent=M,h.textContent=x,f.textContent=y,f.onclick=()=>{a.close(),g()},a.showModal()}return e.onclick=()=>m(t.hidden),n.onclick=()=>{m(!1),i.create()},r.onclick=()=>{m(!1),v("Karakter silinsin mi?","Se\xE7ili karakter ve ihtiya\xE7lar\u0131 kal\u0131c\u0131 olarak silinir.","Sil",i.remove)},s.onclick=()=>{m(!1),v("Yeni oyun ba\u015Flat\u0131ls\u0131n m\u0131?","T\xFCm karakterler, ihtiya\xE7lar ve mobilya d\xFCzeni silinir. Bu i\u015Flem geri al\u0131namaz.","S\u0131f\u0131rla",i.reset)},d.onclick=()=>a.close(),document.addEventListener("pointerdown",M=>{if(t.hidden)return;let x=M.target;t.contains(x)||e.contains(x)||(m(!1),M.stopPropagation())},!0),document.addEventListener("keydown",M=>{M.key==="Escape"&&!t.hidden&&m(!1)}),{close:()=>m(!1)}}Me();Se();var Kc=i=>i[Math.floor(Math.random()*i.length)],yg=()=>({hair:Kc(Object.keys(Hc)),hairColor:Kc(Ks).id,skin:Kc(Ys).id,outfit:Kc(qs).id});function tw(i){let n=new Gr({canvas:i,alpha:!0,antialias:!0});n.setPixelRatio(Math.min(devicePixelRatio,2)),n.setSize(220,260,!1);let r=new Ps;r.add(new Bs(16774892,1.65));let s=new ur(16773593,2.05);s.position.set(4,9,8),r.add(s);let o=new Zt(new uc(.8,40),new Dn({color:15128765}));o.rotation.x=-Math.PI/2,o.position.y=.01,r.add(o);let a=1.55,u=new xi(-a*220/260,a*220/260,a,-a,.1,60);u.position.set(4.2,4.4,9),u.lookAt(0,1.15,0);let h;return{show(f){h&&r.remove(h.actor),h=Gc(r,f),h.actor.position.set(0,.05,0),h.actor.rotation.y=.5,n.render(r,u)}}}function _g(i){let e=document.querySelector("#creator"),t=document.querySelector("#creator-form"),n=document.querySelector("#c-name"),r=document.querySelector("#preview"),s=document.querySelector("#creator-cancel"),o=yg(),a;try{a=tw(r)}catch(d){console.warn("\xD6nizleme a\xE7\u0131lamad\u0131.",d),r.hidden=!0}function u(d,m,v,M){let x=document.querySelector(d),y=m.map(g=>{let E=document.createElement("button");if(E.type="button",g.color!==void 0){let S=document.createElement("i");S.style.background="#"+g.color.toString(16).padStart(6,"0"),E.append(S)}return E.append(g.label),E.onclick=()=>{M(g.id),f()},x.append(E),{button:E,id:g.id}});return()=>y.forEach(({button:g,id:E})=>g.setAttribute("aria-pressed",String(E===v())))}let h=[u("#c-hair",Object.entries(Hc).map(([d,m])=>({id:d,label:m})),()=>o.hair,d=>o={...o,hair:d}),u("#c-hair-color",Ks,()=>o.hairColor,d=>o={...o,hairColor:d}),u("#c-skin",Ys,()=>o.skin,d=>o={...o,skin:d}),u("#c-outfit",qs.map(({id:d,label:m,top:v})=>({id:d,label:m,color:v})),()=>o.outfit,d=>o={...o,outfit:d})];function f(){h.forEach(d=>d()),a?.show(o)}return t.onsubmit=d=>{d.preventDefault(),e.close(),i.save(n.value,o)},s.onclick=()=>e.close(),{open(){o=yg(),n.value="",n.placeholder=i.suggestName(),e.showModal(),f(),n.focus()}}}Me();Se();function xg(i){let e=document.querySelector("#decorate-menu"),t=document.querySelector("#decorate"),n=document.querySelector("#decorate-item"),r=document.querySelector("#decorate-rotate"),s=document.querySelector("#decorate-done"),o=document.querySelector("#decorate-toggle");function a(){let u=i.isActive(),h=i.selected();e.setAttribute("aria-pressed",String(u)),o.setAttribute("aria-pressed",String(u)),t.hidden=!u,r.disabled=!h,n.textContent=h?h.data.name:"Bir mobilya se\xE7"}return e.onclick=()=>{i.setActive(!i.isActive()),a()},o.onclick=()=>{i.setActive(!i.isActive()),a()},s.onclick=()=>{i.setActive(!1),i.select(void 0),a()},r.onclick=()=>{let u=i.selected();u&&i.rotate(u),a()},{refresh:a,close(){i.setActive(!1),i.select(void 0),a()}}}Me();Se();var bg=(i,e)=>i.x<e.x+e.w&&i.x+i.w>e.x&&i.z<e.z+e.d&&i.z+i.d>e.z;function Zs(i,e,t={}){let{x:n,z:r,w:s,d:o}=i;if(!Number.isInteger(n+r+s+o)||s<1||o<1||n<0||r<0||n+s>ln||r+o>ln||n===0&&r===0)return!1;for(let a of t.blocked??[])if(bg(i,a))return!1;for(let a of e)if(!(t.ignore&&a===t.ignore)&&bg(i,a))return!1;return!0}function Mg(i){let{x:e,z:t,w:n,d:r}=i,s=e+n/2,o=t+r/2,a=r,u=n;return{x:Math.round(s-a/2),z:Math.round(o-u/2),w:a,d:u}}function Bh(i,e){let[t,n]=e,r=t-Math.floor(i.w/2),s=n-Math.floor(i.d/2);return{x:r,z:s,w:i.w,d:i.d}}Me();Se();Me();Se();var Yc=Sf(Sg(),1),wg=Symbol.for("Dexie"),jc=globalThis[wg]||(globalThis[wg]=Yc.default);if(Yc.default.semVer!==jc.semVer)throw new Error(`Two different versions of Dexie loaded in the same app: ${Yc.default.semVer} and ${jc.semVer}`);var{liveQuery:cT,mergeRanges:lT,rangesOverlap:uT,RangeSet:hT,cmp:fT,Entity:dT,PropModification:pT,replacePrefix:mT,add:gT,remove:vT,DexieYProvider:yT}=jc;var Eg=jc;var Zc=class{constructor(){Tr(this,"persistent",!1);Tr(this,"world");Tr(this,"characters",[]);Tr(this,"nextId",1)}async load(){return{world:this.world,characters:this.characters.map(e=>({...e}))}}async save(e,t){this.world={...e};for(let r of t)r.id??(r.id=this.nextId++);let n=new Set(t.map(r=>r.id));this.characters=t.filter(r=>n.has(r.id)).map(r=>({...r}))}async clear(){this.world=void 0,this.characters=[]}},Hh=class{constructor(){Tr(this,"persistent",!0);Tr(this,"db");this.db=new Eg("avlu"),this.db.version(1).stores({characters:"++id, createdAt",world:"key"})}get people(){return this.db.table("characters")}get world(){return this.db.table("world")}async load(){let[e,t]=await Promise.all([this.world.get("world"),this.people.orderBy("createdAt").toArray()]);return{world:e,characters:t}}async save(e,t){await this.db.transaction("rw",this.people,this.world,async()=>{await this.world.put(e);let n=[];for(let{id:s,...o}of t){let a=s===void 0?await this.people.add(o):await this.people.put({...o,id:s});t[n.length].id=a,n.push(a)}let r=await this.people.toCollection().primaryKeys();await this.people.bulkDelete(r.filter(s=>!n.includes(s)))})}async clear(){await this.db.transaction("rw",this.people,this.world,async()=>{await this.people.clear(),await this.world.clear()})}};async function Ag(){if(typeof indexedDB>"u")return new Zc;try{let i=new Hh;return await i.load(),i}catch(i){return console.warn("IndexedDB kullan\u0131lam\u0131yor; kay\u0131t bu oturumla s\u0131n\u0131rl\u0131.",i),new Zc}}Me();Se();var nw=55;function Tg(i,e){let t=0;for(let n of Nn){let r=lo(i,n);if(r<=0)continue;let s=r*Math.max(0,nw-e[n]);s>t&&(t=s)}return t}Me();Se();var Jc=6,iw=20;function Vh(i,e=Date.now()){return typeof i!="number"||!Number.isFinite(i)||i<=0?0:Math.min(ao,Math.max(0,(e-i)/1e3))}var Rg=i=>Array.isArray(i)&&i.length===2&&i.every(e=>Number.isInteger(e)&&e>=0&&e<ln);function rw(i){let e=typeof i=="object"&&i!==null?i:{},t=co();for(let n of Nn){let r=e[n];typeof r=="number"&&Number.isFinite(r)&&(t[n]=Math.min(100,Math.max(0,r)))}return t}function Gh(i,e){let t=typeof i=="string"?i.replace(/\s+/g," ").trim():"";return t?[...t].slice(0,iw).join(""):e}function Cg(i,e){let t=typeof i=="object"&&i!==null?i:{};return{id:typeof t.id=="number"&&Number.isInteger(t.id)?t.id:void 0,name:Gh(t.name,"Sakin "+(e+1)),look:Vc(t.look),needs:rw(t.needs),cell:Rg(t.cell)?t.cell:[0,0],createdAt:typeof t.createdAt=="number"&&Number.isFinite(t.createdAt)?t.createdAt:Date.now()}}function Pg(i,e){let t=typeof e=="object"&&e!==null?e:{},n=[];for(let r of i){let s=t[r.data.id];if(!Rg(s))return!1;let[o,a]=s,u={x:o,z:a,w:r.w,d:r.d};if(!Zs(u,n))return!1;n.push(u)}for(let[r,s]of i.entries())Object.assign(s,n[r]);return!0}var sw=([i,e])=>i+","+e;function Wh(i,e=[]){let t=new Set(e.map(sw)),n=ln/2-.5,r,s=1/0;for(let o=0;o<ln;o++)for(let a=0;a<ln;a++){if(!i(a,o)||t.has(a+","+o))continue;let u=Math.hypot(a-n,o-n);u<s&&(s=u,r=[a,o])}return r}var Yr=document.querySelector("#hint"),Xh=document.querySelector("#shuffle"),Kr=document.querySelector("#status"),ow=document.querySelector("#who"),qh="Zemine t\u0131kla \xB7 S\xFCr\xFCkleyerek kayd\u0131r",aw="Mobilyaya t\u0131kla \xB7 Yere ta\u015F\u0131 \xB7 D ile mod";function cw(i){let e=Math.max(1,Math.round(i/60));if(e<60)return e+" dakika";let t=e%60;return Math.floor(e/60)+" saat"+(t?" "+t+" dakika":"")}async function lw(){let i=await Ag(),e=await i.load(),t=$m(e.world?.clock),n=Qm(e.world?.speed),r=!1,s=new Ps,o=new xi(-12,12,12,-12,.1,100),a;try{a=new Gr({alpha:!0,antialias:!0})}catch{Yr.textContent="Bu sahne i\xE7in WebGL deste\u011Fi gerekiyor.";return}document.body.append(a.domElement),a.shadowMap.enabled=!0,a.shadowMap.type=Hu;let u=ig(s,ln),h=await dg(s);Pg(h,e.world?.layout);for(let R of h)E(R);let f=Bc(h),d=new hi(new V(0,1,0),0),m=new yc,v=new V;function M(R,O=.32,q=.46){let $=new Zt(new fc(O,q,40),new Dn({color:R,side:On}));return $.rotation.x=-Math.PI/2,$.visible=!1,s.add($),$}let x=M(44376),y=M(16777215),g=M(2182465,.43,.53);function E(R){R.model.position.set(R.x+R.w/2,0,R.z+R.d/2)}let S=!1,P,k=new Zt(new Io(1,1),new Dn({color:44376,transparent:!0,opacity:.38,side:On,depthWrite:!1}));k.rotation.x=-Math.PI/2,k.visible=!1,s.add(k);let D=k.material,A=!0,G=a.domElement;function C(R){if(m.setFromCamera(new yt(R.clientX/innerWidth*2-1,1-R.clientY/innerHeight*2),o),!m.ray.intersectPlane(d,v))return;let O=Math.floor(v.x),q=Math.floor(v.z);if(f.isInside(O,q))return[O,q]}G.onpointermove=R=>{if(R.buttons||R.pointerType!=="mouse")return;A=!0;let O=C(R);if(S&&P&&O){y.visible=!1;let q=Bh(P,O),$=Zs(q,Ut(P),{blocked:Xt()});k.scale.set(P.w,P.d,1),k.position.set(q.x+P.w/2,.045,q.z+P.d/2),D.color.setHex($?44376:11814959),k.visible=!0;return}k.visible=!1,y.visible=!!O&&f.isWalkableAt(...O)&&R.pointerType==="mouse",O&&y.visible&&y.position.set(O[0]+.5,.055,O[1]+.5)};let L=()=>{y.visible=!1,k.visible=!1,A=!0};G.onpointerleave=L;let Z=document.querySelector("#actions"),ce=document.querySelector("#progress"),Ae=document.querySelector("#cancel"),W,X=[],te,oe=!1,ue=!1,fe=!1,xe=0,Te,Xe=()=>({key:"world",layout:Object.fromEntries(h.map(R=>[R.data.id,[R.x,R.z]])),camera:Je.state(),selected:te?.record.id??0,savedAt:document.hidden&&xe?xe:Date.now(),clock:t,speed:n});async function se(){if(!(fe||!te)){if(oe){ue=!0;return}oe=!0;try{await i.save(Xe(),X.map(R=>R.record))}catch(R){console.warn("Kay\u0131t yaz\u0131lamad\u0131.",R)}finally{oe=!1,ue&&(ue=!1,se())}}}function ve(){clearTimeout(Te),Te=setTimeout(()=>void se(),400)}function Le(R){S?He(R):Wt(R)}let Je=pg(a,o,u,Le,L);Je.restore(e.world?.camera);let Qe;function Ye(R,O=1700){clearTimeout(Qe),Yr.textContent=R,Qe=setTimeout(()=>Yr.textContent=qh,O)}function _t(R){R<60||Ye(R>=ao?"24 saatten uzun uzaktayd\u0131n; ihtiya\xE7lar 24 saatlik d\xFC\u015F\xFC\u015F kadar azald\u0131.":cw(R)+" uzaktayd\u0131n; ihtiya\xE7lar bu s\xFCre kadar azald\u0131.",4500)}let dt=document.querySelector("#clock"),wt=document.querySelector("#day"),ne=document.querySelector("#pace"),an=[...document.querySelectorAll("#speed button")],je=!1;function ft(){for(let R of an){let O=R.dataset.speed,q=O==="pause"?r:!r&&Number(O)===n;R.setAttribute("aria-pressed",String(q))}ne.textContent=r?"duraklat\u0131ld\u0131":je?"uyurken zaman h\u0131zland\u0131":"",A=!0}function Ze(R){n=R,r=!1,ft(),ve()}function Pe(){r=!r,ft()}for(let R of an)R.onclick=()=>{let O=R.dataset.speed;O==="pause"?Pe():Ze(Number(O)),R.blur()};window.addEventListener("keydown",R=>{if(R.altKey||R.ctrlKey||R.metaKey)return;let O=R.target;O?.isContentEditable||/^(INPUT|TEXTAREA|SELECT)$/.test(O?.tagName??"")||document.querySelector("dialog[open]")||(R.key===" "?(R.preventDefault(),Pe()):R.key==="1"||R.key==="2"||R.key==="3"?Ze(Number(R.key)):R.key.toLowerCase()==="d"&&ni(!S))});let Mt="";function B(){let{time:R,day:O,weekday:q}=tg(t),$=q+" \xB7 "+R;$!==Mt&&(Mt=$,dt.textContent=$,wt.textContent="G\xFCn "+O)}function I(R){let O=(q,$)=>Math.round(q+($-q)*R);document.body.style.background="radial-gradient(ellipse at 50% 40%, rgb("+[O(255,26),O(249,34),O(234,56)].join(",")+"), rgb("+[O(235,15),O(223,21),O(206,36)].join(",")+"))"}function j(R){let O=Gc(s,R.look),[q,$]=R.cell;O.actor.position.set(q+.5,.05,$+.5);let ge=gg(R.name);return O.actor.add(ge.sprite),{record:R,rig:O,tag:ge,route:[],phase:0,hold:0}}function be(){let R=te;Ae.hidden=!(W||R?.pending||R?.route.length),ce.hidden=!R?.pending||R.route.length>0}function Ee(R){if(te!==R){te=R,R.hold=performance.now()+1e4;for(let O of X)O.tag.update(O.record.name,O===R);ow.textContent=R.record.name,W=void 0,Z.hidden=!0,Kr.textContent="",g.visible=!0,be(),A=!0,ve()}}let we=[],et=e.characters.length?e.characters.slice(0,Jc).map(Cg):[{name:"Sakin",look:pr,needs:co(),cell:[0,0],createdAt:Date.now()}];for(let R of et){let[O,q]=R.cell,$=f.isWalkableAt(O,q)&&!we.some(([ge,Re])=>ge===O&&Re===q);R.cell=$?R.cell:Wh((ge,Re)=>f.isWalkableAt(ge,Re),we)??[0,0],we.push(R.cell),X.push(j(R))}let ze=Vh(e.world?.savedAt);for(let R of X)la(R.record.needs,ze);Ee(X.find(R=>R.record.id===e.world?.selected)??X[0]);function qe(R){let O=f.clone();for(let q of X)if(q!==R)for(let $ of[q.record.cell,q.route.at(-1)])$&&O.setWalkableAt($[0],$[1],!1);return O}let lt=(R,[O,q])=>X.some($=>$!==R&&[$.record.cell,$.route.at(-1)].some(ge=>ge&&ge[0]===O&&ge[1]===q)),mt=new WeakMap;function _e(R){for(let O=0;O<h.length;O++)mt.get(h[O])===R&&mt.delete(h[O])}let Pt={item:void 0,index:0};function St(R){let O=R.record.needs,q=Jm(t),$=0;Pt.item=void 0;for(let ge=0;ge<h.length;ge++){let Re=h[ge],Oe=mt.get(Re);if(Oe&&Oe!==R)continue;let Ge=Re.data.interactions;for(let Ue=0;Ue<Ge.length;Ue++){let Tt=Tg(Ge[Ue],O);q&&Ge[Ue].animation==="sleep"&&(Tt=Tt*3+1),Tt>$&&($=Tt,Pt.item=Re,Pt.index=Ue)}}return Pt.item}let pt=0,it=0;function Ke(R){if(!(R-it<1500)){it=R;for(let O=0;O<X.length;O++){let q=X[(pt+O)%X.length];if(q.route.length||q.pending||R<q.hold)continue;pt=(pt+O+1)%X.length;let $=St(q);$&&!It(q,$,Pt.index)&&(q.hold=R+5e3);return}}}function ot(R){let O=R.pending?.item;R.pending=void 0,_e(R),oh(R.rig,O),A=!0,R===te&&(Kr.textContent="",be())}function Ut(R){return h.filter(O=>O!==R).map(({x:O,z:q,w:$,d:ge})=>({x:O,z:q,w:$,d:ge}))}function Xt(){let R=[];for(let O of X)for(let q of[O.record.cell,O.route[0]])q&&R.push({x:q[0],z:q[1],w:1,d:1});return R}function gt(R,O){Object.assign(R,O),E(R),f=Bc(h);for(let q of X)q.pending?.item===R&&ot(q),q.route=q.route.slice(0,1);W=void 0,Z.hidden=!0,A=!0,ve()}function Ce(R,O,q){let $={x:O,z:q,w:R.w,d:R.d};return Zs($,Ut(R),{blocked:Xt()})?(gt(R,$),Ye(R.data.name+" ta\u015F\u0131nd\u0131.",1200),!0):(Ye("Buraya yerle\u015Ftirilemez."),!1)}function H(R){let O=Mg(R);return Zs(O,Ut(R),{blocked:Xt()})?(gt(R,O),Ye(R.data.name+" d\xF6nd\xFCr\xFCld\xFC.",1200),!0):(Ye("D\xF6nd\xFCr\xFClemez; yer yok."),!1)}function Ie(R,O){R.route=[],ot(R),R===te&&(x.visible=!1,Ye(O))}function De(){let R=te;R&&(ot(R),R.route=R.route.slice(0,1),R.hold=performance.now()+15e3,W=void 0,Z.hidden=!0,x.visible=!1,be(),Ye("\u0130ptal edildi."))}Ae.onclick=De,window.addEventListener("keydown",R=>{R.key==="Escape"&&!Ae.hidden&&!document.querySelector("dialog[open]")&&De()});let st=Af(R=>{let O=te;if(!O)return;let $=h.flatMap(ge=>ge.data.interactions.map((Re,Oe)=>({item:ge,index:Oe,gain:lo(Re,R)}))).sort((ge,Re)=>Re.gain-ge.gain)[0];if(!$||$.gain<=0)return Ye("Uygun e\u015Fya yok.");O.hold=performance.now()+15e3,It(O,$.item,$.index,!0)});st(te.record.needs);function $e(R,O){let q=R.route[0]||R.record.cell,$=rh(qe(R),q,O);return $.length?(R.route=R.route.length?$:$.slice(1),A=!0,R!==te||(x.position.set(O[0]+.5,.065,O[1]+.5),x.visible=!0,y.visible=!1),!0):!1}let kt=R=>{for(let O=R;O;O=O.parent)if(!O.visible)return!1;return!0};function zt(R){for(let O=R;O;O=O.parent)for(let q of X)if(q.rig.actor===O)return q}function Wt(R){let O=te;if(!O)return;let q=C(R),$=m.intersectObjects(X.map(Ue=>Ue.rig.actor),!0).find(Ue=>kt(Ue.object)),ge=$&&zt($.object);if(ge){ge!==O&&Ee(ge);return}let Oe=m.intersectObjects(h.map(Ue=>Ue.model),!0)[0]?.object;for(;Oe&&Oe.parent!==s;)Oe=Oe.parent;let Ge=h.find(Ue=>Ue.model===Oe)??(q&&h.find(Ue=>q[0]>=Ue.x&&q[0]<Ue.x+Ue.w&&q[1]>=Ue.z&&q[1]<Ue.z+Ue.d));if(!Ge){if(!q)return;if(!f.isWalkableAt(...q)||lt(O,q)||(O.hold=performance.now()+15e3,!$e(O,q)))return Ye("Bu kareye yol yok.");ot(O),W=void 0,Z.hidden=!0;return}if(O.hold=performance.now()+15e3,Ge.data.interactions.length<=1)return It(O,Ge,0,!0);ot(O),O.route=O.route.slice(0,1),x.visible=!1,W=Ge,Z.replaceChildren(),Z.hidden=!1,Kr.textContent=Ge.data.name,Ge.data.interactions.forEach((Ue,Tt)=>{let Bt=document.createElement("button");Bt.textContent=Ue.action+" \xB7 "+Ue.duration+" sn",Bt.onclick=()=>It(O,Ge,Tt,!0),Z.append(Bt)}),be()}function He(R){let q=m.intersectObjects(h.map(Oe=>Oe.model),!0)[0]?.object;for(;q&&q.parent!==s;)q=q.parent;let $=h.find(Oe=>Oe.model===q);if($){P=$,mi.refresh(),A=!0,Ye($.data.name+" se\xE7ildi.",1100);return}let ge=C(R);if(!P||!ge)return;let Re=Bh(P,ge);Ce(P,Re.x,Re.z),mi.refresh()}function It(R,O,q,$=!1){let ge=R===te,Re=mt.get(O);if(Re&&Re!==R){if(!$)return!1;ot(Re),Re.route=Re.route.slice(0,1)}if(!O.data.interactions.length)return ge&&Ye(O.data.name),!1;let{x:Oe,z:Ge,w:Ue,d:Tt}=O,Bt=[];for(let Vt=Oe;Vt<Oe+Ue;Vt++)Bt.push([Vt,Ge-1],[Vt,Ge+Tt]);for(let Vt=Ge;Vt<Ge+Tt;Vt++)Bt.push([Oe-1,Vt],[Oe+Ue,Vt]);let[Ht,en]=R.route[0]||R.record.cell,Dt=([Vt,Lt])=>{let zn=O.data.model==="fridge",qn=zn?Vt===Oe+Ue:Lt===Ge+Tt,gi=zn&&Lt===Ge;return Math.hypot(Vt-Ht,Lt-en)+(qn?0:2*ln)+(gi?ln:0)};if(!Bt.sort((Vt,Lt)=>Dt(Vt)-Dt(Lt)).some(Vt=>f.isWalkableAt(...Vt)&&!lt(R,Vt)&&$e(R,Vt)))return ge&&Ye("Yol yok."),!1;let xt=O.data.interactions[q];return ot(R),mt.set(O,R),R.pending={item:O,index:q,remaining:xt.duration},ge&&(W=void 0,Z.hidden=!0,ce.max=xt.duration,ce.value=0,Kr.textContent=O.data.name+" \xB7 "+xt.action+(R.route.length?" \u2026":""),be()),!0}function Qt(R,O){let q=R.pending;if(!q)return;q.remaining-=O;let $=q.item.data.interactions[q.index],ge=R===te;if(q.remaining>0){let Re=$.duration-q.remaining;ge&&(ce.hidden=!1,x.visible=!1,ce.value=Re),sg(R.rig,q.item,$.animation,Re,q.remaining),A=!0;let Oe=$.action+" \xB7 "+Math.ceil(q.remaining)+" sn";ge&&Kr.textContent!==Oe&&(Kr.textContent=Oe);return}wf(R.record.needs,$),ot(R),ge&&(st(R.record.needs),Kr.textContent="\u2713 "+$.action),ve()}Xh.onclick=()=>{let R=X.flatMap(q=>[q.record.cell,q.route[0]].filter($=>!!$)),O=Ym(h,R);if(!O)return Ye("Yeni d\xFCzen i\xE7in tekrar dene.");O.forEach((q,$)=>{Object.assign(h[$],q),E(h[$])}),f=Bc(h);for(let q of X)ot(q),q.route=q.route.slice(0,1);W=void 0,Z.hidden=!0,A=!0,x.visible=y.visible=!1,be(),ve(),Ye("Mobilyalar ta\u015F\u0131nd\u0131.")};function xn(R,O){let{actor:q,body:$,legs:ge,arms:Re}=R.rig,Oe=R.route;if(Oe.length){let[Ue,Tt]=Oe[0];if(!f.isWalkableAt(Ue,Tt)||X.some(Vt=>Vt!==R&&Vt.record.cell[0]===Ue&&Vt.record.cell[1]===Tt)){let Vt=rh(qe(R),R.record.cell,Oe[Oe.length-1]);Vt.length?R.route=Vt.slice(1):Ie(R,"Yol kapand\u0131.");return}let Bt=Ue+.5-q.position.x,Ht=Tt+.5-q.position.z,en=Math.hypot(Bt,Ht),Dt=Math.min(en,O*4),xt=Math.atan2(Bt,Ht)-q.rotation.y;q.rotation.y+=Math.atan2(Math.sin(xt),Math.cos(xt))*(1-Math.exp(-19*O)),Dt>=en?(q.position.set(Ue+.5,.05,Tt+.5),R.record.cell=Oe.shift()):(q.position.x+=Dt*Bt/en,q.position.z+=Dt*Ht/en),R.phase+=Dt*4.2,A=!0}let Ge=R.route.length?Math.sin(R.phase)*.55:0;ge[0].rotation.x=Re[1].rotation.x=Ge,ge[1].rotation.x=Re[0].rotation.x=-Ge,$.position.y=Math.abs(Ge)*.11}function Ne(R,O){let q=X.flatMap(Oe=>[Oe.record.cell,Oe.route.at(-1)].filter(Ge=>!!Ge)),$=X.length<Jc?Wh((Oe,Ge)=>f.isWalkableAt(Oe,Ge),q):void 0;if(!$)return Ye("Oda dolu.");let ge={name:Gh(R,"Sakin "+(X.length+1)),look:Vc(O),needs:co(),cell:$,createdAt:Date.now()},Re=j(ge);X.push(Re),Ee(Re),se(),Ye(ge.name+" odaya kat\u0131ld\u0131.")}function vr(){let R=te;!R||X.length<=1||(ot(R),s.remove(R.rig.actor),R.tag.dispose(),X.splice(X.indexOf(R),1),te=void 0,Ee(X[0]),se(),Ye(R.record.name+" silindi."))}async function Si(){fe=!0,clearTimeout(Te);try{await i.clear()}catch(R){return console.error(R),fe=!1,Ye("S\u0131f\u0131rlanamad\u0131.")}location.reload()}let mi;function ni(R){if(S=R,!R)P=void 0,k.visible=!1,Yr.textContent=qh;else{W=void 0,Z.hidden=!0,x.visible=!1;for(let O of X)ot(O),O.route=O.route.slice(0,1);Yr.textContent=aw}Xh.disabled=R,be(),mi.refresh(),A=!0}let yr=vg({status:()=>({count:X.length,max:Jc,persistent:i.persistent}),create:()=>Wi.open(),remove:vr,reset:()=>void Si()});mi=xg({items:()=>h,selected:()=>P,select:R=>{P=R,A=!0},move:Ce,rotate:H,isActive:()=>S,setActive:R=>{R&&yr.close(),ni(R)}});let Wi=_g({suggestName:()=>"Sakin "+(X.length+1),save:Ne});Yr.textContent=qh,Xh.disabled=!1,_t(ze);let wi=performance.now();document.addEventListener("visibilitychange",()=>{if(document.hidden){xe=Date.now(),se();return}let R=Vh(xe);xe=0,wi=performance.now();for(let O of X)la(O.record.needs,R);te&&st(te.record.needs),A=!0,_t(R)}),window.addEventListener("pagehide",()=>void se()),setInterval(()=>{document.hidden||se()},3e3);let _r=0,ii=-1,N=0,J=R=>{let O=R.pending;return!!O&&!R.route.length&&O.item.data.interactions[O.index].animation==="sleep"};function ie(R){if(document.hidden){wi=R,requestAnimationFrame(ie);return}let O=Math.max(0,(R-wi)/1e3),q=Math.min(.05,O),$=r?0:n;_r+=O;let ge=$>0&&X.some(J);if(ge!==je&&(je=ge,ft()),t=eg(t,O,$,je),$>0&&!S){Ke(R);for(let Re of X)la(Re.record.needs,O*$),xn(Re,q*$),Re.route.length||Qt(Re,O*$)}if(_r>=.2&&te&&(st(te.record.needs),_r=0),B(),Math.abs(t-ii)>=5&&R-N>120&&(ii=t,N=R,I(u.update(t)),A=!0),wi=R,A||$>0&&X.some(Re=>Re.route.length)){let Re=te;Re&&(g.position.set(Re.rig.actor.position.x,.06,Re.rig.actor.position.z),x.scale.setScalar(Re.route.length?.94+.07*Math.sin(R*.006):1)),a.render(s,o),A=!1}requestAnimationFrame(ie)}document.querySelector("#menu-button").hidden=!1,document.querySelector("#decorate-toggle").hidden=!1,document.querySelector("#time").hidden=!1,ft(),B(),ie(wi)}lw().catch(i=>{console.error(i),Yr.textContent="Oda y\xFCklenemedi."});})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2023 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
