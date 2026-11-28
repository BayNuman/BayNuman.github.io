(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,8262,e=>{"use strict";var t=e.i(71645),a=e.i(98903),r=e.i(38408),n=e.i(90072),l=e.i(20531),i=e.i(84694),s=e.i(65065);let o=(e,t=0,a=1)=>e<t?t:e>a?a:e,c=(e,t,a)=>e+(t-e)*a,u=(e,t,a)=>{let r=o((a-e)/(t-e));return r*r*(3-2*r)},d=[.5,.5,.5],p={p:0,enter:0,exit:0,visible:!1};e.s(["K",0,function(e=function(){let e=document.querySelector("[data-kxc-root]");return e?.dataset.eco??"shell"}()){let t=i.T.kinetic??{},a=i.j[e]?.[0],r=(a?i.T[a]:void 0)??{};return{bg:t.bg??d,surface:t.surface??d,ink:t.ink??d,muted:t.muted??d,rule:t.rule??d,accent:r.accent??t.accent??d,onAccent:r.onAccent??t.onAccent??d,alt:r.cipher??r.muted??t.muted??d}},"O",0,o,"u",0,e=>1-Math.pow(1-o(e),3),"h",0,c,"k",0,u,"d",0,function(e,i){let d=(0,r.f)(e=>e.set),h=(0,t.useMemo)(()=>new n.zm(30,1,10,2e4),[]),m=(0,t.useRef)(null),f=(0,t.useRef)({vel:0,lastY:0,t0:-1,wake:0}),x=(0,t.useRef)(i);return x.current=i,(0,t.useLayoutEffect)(()=>{d({camera:h})},[d,h]),(0,t.useEffect)(()=>{if(!e)return;let t=document.documentElement;return t.dataset.kxcScene="on",(0,s.G)(),()=>{delete t.dataset.kxcScene}},[e]),(0,t.useEffect)(()=>{let e=()=>{f.current.wake=performance.now(),(0,s.G)()};return window.addEventListener("pointermove",e,{passive:!0}),window.addEventListener("resize",e,{passive:!0}),()=>{window.removeEventListener("pointermove",e),window.removeEventListener("resize",e)}},[]),(0,a.f)(t=>{let a=performance.now();l.a.drive&&(l.a.drive(a),l.a.lastGlDrive=a);let r=window.innerWidth,n=window.innerHeight;if(h.userData.vh!==n&&(h.userData.vh=n,h.position.set(0,0,n/2/Math.tan(30*Math.PI/360)),h.lookAt(0,0,0)),!e)return void(0,s.G)();let i=m.current;(!i||i.stages.some(([,e])=>!e.isConnected))&&(i=m.current={stages:[...document.querySelectorAll("[data-kxc-stage]")].map(e=>[e.dataset.kxcStage??"",e]),chapters:new Map([...document.querySelectorAll("[data-kxc-chapter]")].map(e=>[e.dataset.kxcChapter??"",e]))});let d=f.current;d.t0<0&&(d.t0=t.clock.elapsedTime);let v=window.scrollY;d.vel=c(d.vel,v-d.lastY,.16),d.lastY=v;let M=i.stages.map(([e,t])=>{let a=t.getBoundingClientRect(),l=-(a.top+a.height/2-n/2),i=Math.abs(l)/n;return{id:e,cx:a.left+a.width/2-r/2,cy:l,w:a.width,h:a.height,weight:a.width>0?1-u(.18,.78,i):0}}),y=l.a.pointer,g=new Map,w={now:a,t:t.clock.elapsedTime-d.t0,vw:r,vh:n,vel:o(d.vel/55,-1.4,1.4),pointer:{x:y.x-r/2,y:-(y.y-n/2),nx:y.has?o(y.x/r*2-1,-1,1):0,ny:y.has?o(-(y.y/n*2-1),-1,1):0,has:y.has},stages:M,stage:e=>M.find(t=>t.id===e),chapter(e){let t=g.get(e);return t||g.set(e,t=function(e,t){if(!e)return p;let a=e.getBoundingClientRect();return{p:o(-a.top/Math.max(1,a.height-t)),enter:o((t-a.top)/t),exit:o((t-a.bottom)/t),visible:a.bottom>0&&a.top<t}}(i.chapters.get(e),n)),t},blend(e){let t=0,a={};for(let r of M)if(!(r.weight<=0))for(let[n,l]of(t+=r.weight,Object.entries(e(r))))a[n]=(a[n]??0)+l*r.weight;if(t>0)for(let e of Object.keys(a))a[e]=a[e]/t;else M[0]&&Object.assign(a,e(M[0]));return{...a,presence:Math.min(1,t)}}};(x.current(w)||Math.abs(d.vel)>.05||a-d.wake<1200)&&(0,s.G)()}),h}])},2782,e=>{"use strict";var t=e.i(43476),a=e.i(71645),r=e.i(90072);let n="[ÜYE]",l=[{name:"Deniz",x:-.45,y:.05},{name:"Ece",x:-.37,y:-.13},{name:"Kerem",x:-.29,y:.15},{name:"Ada",x:-.22,y:-.02},{name:"Mert",x:-.14,y:-.16},{name:"Selin",x:-.09,y:.1},{name:"Arda",x:0,y:-.06},{name:"Zeynep",x:.06,y:.17},{name:"Bora",x:.13,y:.02},{name:"İpek",x:.2,y:-.15},{name:"Cem",x:.26,y:.12},{name:"Nil",x:.32,y:-.04},{name:"Efe",x:.39,y:.16},{name:"Lale",x:.44,y:-.12}],i=[[0,1],[0,2],[0,3],[1,3],[1,4],[2,3],[2,5],[3,5],[3,6],[4,6],[5,6],[5,7],[6,8],[7,8],[7,10],[8,9],[8,10],[8,11],[9,11],[6,9],[4,9],[10,11],[10,12],[11,13],[12,13],[11,12]],s=e=>{let[t,a]=i[e];return 9===t||9===a},o=[10,16],c=[0,3,6,8,11,12,15,17,19,21,23,25].map((e,t)=>({edge:e,off:.37*t%1,speed:.8+7*t%5*.11,dir:t%2?-1:1}));var u=e.i(8262);let d=l.length,p=d+1,h=i.length+2,m=[.74,.74,.9,.55,1,.6];function f(){let e=new r.kG(1,1,1),t=e.getAttribute("position").count,a=new Float32Array(3*t);for(let e=0;e<t;e++)a[3*e]=a[3*e+1]=a[3*e+2]=m[Math.floor(e/4)]??1;return e.setAttribute("color",new r.ki(a,3)),e}let x=`
attribute float aCell;
attribute float aAlpha;
varying vec2 vUv;
varying float vX;
varying float vCell;
varying float vA;
void main() {
  vec4 lp = instanceMatrix * vec4(position, 1.0);
  vX = lp.x;
  vUv = uv;
  vCell = aCell;
  vA = aAlpha;
  gl_Position = projectionMatrix * modelViewMatrix * lp;
}`,v=`
uniform sampler2D uAtlas;
uniform float uEdge;
uniform vec3 uInk;
uniform vec3 uChip;
uniform vec3 uChipText;
varying vec2 vUv;
varying float vX;
varying float vCell;
varying float vA;
vec2 cellUv(float c, vec2 uv) {
  // varying hassasiyeti: 4.0 → 3.9999 olmasın diye tamsayıya yuvarla
  float cc = floor(c + 0.5);
  float cy = floor((cc + 0.5) / 4.0);
  float cx = cc - cy * 4.0;
  return vec2((cx + uv.x) / 4.0, 1.0 - (cy + 1.0 - uv.y) / 4.0);
}
void main() {
  vec4 col;
  if (vX < uEdge) {
    // perdenin arkası: ad yerine [\xdcYE] \xe7ipi (MaskingDictionary.mask)
    float g = texture2D(uAtlas, cellUv(${d}.0, vUv)).a;
    col = vec4(mix(uChip, uChipText, g), 1.0);
  } else {
    float g = texture2D(uAtlas, cellUv(vCell, vUv)).a;
    col = vec4(uInk, g);
  }
  col.a *= vA;
  if (col.a < 0.004) discard;
  gl_FragColor = col;
  #include <colorspace_fragment>
}`,M=`
uniform float uW;
varying vec2 vUv;
void main() {
  vUv = uv;
  vec3 p = position;
  // kıvrımlar \xf6n kenardan geriye sayılır: kumaş kenarla birlikte \xe7ekilir
  p.z += sin((1.0 - uv.x) * uW * 36.0 * 6.2831853) * 0.0035;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
}`,y=`
uniform float uW;
uniform float uAlpha;
uniform vec3 uSurface;
uniform vec3 uMuted;
uniform vec3 uAccent;
varying vec2 vUv;
void main() {
  float f = 0.5 + 0.5 * sin((1.0 - vUv.x) * uW * 36.0 * 6.2831853);
  vec3 col = mix(uSurface, uMuted, 0.04 + 0.11 * f * f);
  float edge = step(uW - 0.0045, vUv.x * uW);
  col = mix(col, uAccent, edge);
  gl_FragColor = vec4(col, mix(uAlpha, 1.0, edge));
  #include <colorspace_fragment>
}`;e.s(["default",0,()=>{let[e,m]=(0,a.useState)(!1),g=(0,a.useRef)(null),w=(0,a.useRef)(null),k=(0,a.useRef)(null),A=(0,a.useRef)(null),b=(0,a.useRef)(null),C=(0,a.useRef)(null),E=(0,a.useRef)(null),U=(0,a.useMemo)(()=>{let e=(0,u.K)(),t=e=>new r.Es(e[0],e[1],e[2]);return{bg:t(e.bg),surface:t(e.surface),ink:t(e.ink),muted:t(e.muted),rule:t(e.rule),accent:t(e.accent)}},[]),S=(0,a.useMemo)(f,[]),j=(0,a.useMemo)(()=>new r.CQ(1,1,192,1),[]),R=(0,a.useMemo)(()=>{let e=new r.CQ(1,1);return e.translate(.5,0,0),e.setAttribute("aCell",new r.VZ(Float32Array.from(l,(e,t)=>t),1)),e.setAttribute("aAlpha",new r.VZ(new Float32Array(d),1)),e},[]),T=(0,a.useMemo)(()=>new r.Zg({vertexShader:M,fragmentShader:y,uniforms:{uW:{value:0},uAlpha:{value:.72},uSurface:{value:U.surface},uMuted:{value:U.muted},uAccent:{value:U.accent}},transparent:!0,depthWrite:!1,toneMapped:!1}),[U]),W=(0,a.useMemo)(()=>new r.Zg({vertexShader:x,fragmentShader:v,uniforms:{uAtlas:{value:null},uEdge:{value:-.56},uInk:{value:U.ink},uChip:{value:U.accent},uChipText:{value:U.surface}},transparent:!0,depthWrite:!1,depthTest:!1,toneMapped:!1}),[U]),z=(0,a.useMemo)(()=>({o:new r.t,c:new r.Es,px:new Float32Array(d),py:new Float32Array(d)}),[]),B=(0,a.useRef)({cx:0,cy:0,s:0,pres:0,rx:0,ry:0,rz:0,mx:0,my:0,pull:0,c:0,cMax:0,phase:0,last:-1,first:!0});return(0,a.useEffect)(()=>{let e=!0,t=null,a=getComputedStyle(document.documentElement).getPropertyValue("--font-kx-mono").trim()||"monospace";return document.fonts.load(`600 40px ${a}`,`${n}${l.map(e=>e.name).join("")}İ`).catch(()=>[]).then(()=>{if(e){let e,i,s,o;(e=document.createElement("canvas")).width=1024,e.height=256,(i=e.getContext("2d")).fillStyle="#fff",i.font=`600 40px ${a}`,i.textBaseline="middle",s=(e,t,a)=>{let r=e%4*256,n=64*Math.floor(e/4);i.textAlign=a?"center":"left",i.fillText(t,a?r+128:r+10,n+32+2,236)},l.forEach((e,t)=>s(t,e.name.toLocaleUpperCase("tr"),!1)),s(d,n,!0),(o=new r.Nk(e)).colorSpace=r.Ik,t=o,W.uniforms.uAtlas.value=t,m(!0)}}),()=>{e=!1,t?.dispose()}},[W]),(0,a.useEffect)(()=>()=>{S.dispose(),j.dispose(),R.dispose(),T.dispose(),W.dispose()},[S,j,R,T,W]),(0,u.d)(e,e=>{let t=g.current,a=w.current,r=k.current,n=A.current,p=b.current,h=C.current,m=E.current;if(!t||!a||!r||!n||!p||!h||!m)return!0;let{o:f,c:x,px:v,py:M}=z,y=B.current,S=e.blend(t=>{let a,r;return{cx:t.cx,cy:t.cy,s:(a=e.vw,r=e.vh,"hero"===t.id?Math.min(.86*a,1.8*r):Math.min(.95*t.w,1.75*t.h))}}),j=y.first?1:.12;y.first=!1,y.cx=(0,u.h)(y.cx,S.cx,j),y.cy=(0,u.h)(y.cy,S.cy,j),y.s=(0,u.h)(y.s,S.s,j),y.pres=(0,u.h)(y.pres,S.presence,j);let D=y.last<0?0:Math.min(.1,(e.now-y.last)/1e3);y.last=e.now;let O=e.stage("hero")?.weight??0,F=e.chapter("perde"),G=e.chapter("opt-out"),L=e.chapter("kural"),P=t=>(0,u.u)((e.t-.1-.05*t)/.6),I=Math.max(.32*(0,u.u)((e.t-.9)/1.2),F.p>0?(0,u.h)(.32,1,(0,u.k)(.05,.85,F.p)):0);y.cMax=Math.max(y.cMax,I),y.c=(0,u.h)(y.c,y.cMax,0===y.c&&y.cMax>.9?1:.14);let Y=-.56+(.6- -.56)*y.c,_=(0,u.k)(.08,.7,G.p),K=(0,u.k)(.05,.55,L.p);y.phase+=.16*D*O+.012*Math.abs(e.vel);let V=(0,u.u)(y.pres),X=Math.max(1e-4,y.s*V);t.visible=V>.01,t.position.set(y.cx,y.cy,0),t.scale.setScalar(X);let Z=O*Math.sin(.5*e.t)*.06,$=-(.1*e.pointer.ny),q=.2*e.pointer.nx+Z,N=-.03*e.vel;y.rx=(0,u.h)(y.rx,$,.06),y.ry=(0,u.h)(y.ry,q,.06),y.rz=(0,u.h)(y.rz,N,.1),a.rotation.set(y.rx,y.ry,y.rz);let Q=e.pointer.has?(e.pointer.x-y.cx)/X:0,H=e.pointer.has?(e.pointer.y-y.cy)/X:0;y.mx=(0,u.h)(y.mx,Q,.1),y.my=(0,u.h)(y.my,H,.1),y.pull=(0,u.h)(y.pull,+!!e.pointer.has,.08);for(let e=0;e<d;e++){let t=l[e],a=y.mx-t.x,n=y.my-t.y,i=.24*Math.exp(-(a*a+n*n)/.012)*y.pull,s=t.x+a*i,o=t.y+n*i,c=P(e);9===e&&(s+=.07*(0,u.u)(_),o+=-.11*(0,u.u)(_),c*=1-.55*_),v[e]=s,M[e]=o;let d=Math.max(1e-4,.018*c);f.position.set(s,o,0),f.rotation.set(0,0,0),f.scale.set(d,d,d),f.updateMatrix(),r.setMatrixAt(e,f.matrix),x.copy(U.ink),9===e&&x.lerp(U.muted,(0,u.k)(0,.5,_)).lerp(U.bg,.7*(0,u.k)(.5,1,_)),r.setColorAt(e,x)}{let e=Math.max(1e-4,.0225*(0,u.u)(K));f.position.set(-.03,.27,0),f.rotation.set(0,0,Math.PI/4),f.scale.set(e,e,e),f.updateMatrix(),r.setMatrixAt(d,f.matrix),r.setColorAt(d,U.accent)}r.instanceMatrix.needsUpdate=!0,r.instanceColor&&(r.instanceColor.needsUpdate=!0);let J=(e,t,a,r,l,i,s)=>{let o=r-t,c=l-a;f.position.set((t+r)/2,(a+l)/2,0),f.rotation.set(0,0,Math.atan2(c,o)),f.scale.set(Math.max(1e-4,Math.hypot(o,c)),Math.max(1e-4,i),Math.max(1e-4,i)),f.updateMatrix(),n.setMatrixAt(e,f.matrix),n.setColorAt(e,s)};i.forEach(([e,t],a)=>{let r=Math.min(P(e),P(t)),n=s(a)?1-(0,u.k)(0,.55,_):1,l=K>0&&o.includes(a)?K:0;x.copy(U.rule).lerp(U.muted,.5).lerp(U.accent,l).lerp(U.bg,1-n);let i=(0,u.h)(v[e],v[t],r),c=(0,u.h)(M[e],M[t],r);J(a,v[e],M[e],i,c,.0034*(1+.8*l)*(r>0)*n,x)}),o.forEach((e,t)=>{let a=function(e){let[t,a]=i[e];return{x:(l[t].x+l[a].x)/2,y:(l[t].y+l[a].y)/2}}(e),r=(0,u.u)((0,u.k)(.15+.12*t,.7+.12*t,1.2*K));J(i.length+t,-.03,.27,(0,u.h)(-.03,a.x,r),(0,u.h)(.27,a.y,r),1.4*.0034*(r>.001),U.accent)}),n.instanceMatrix.needsUpdate=!0,n.instanceColor&&(n.instanceColor.needsUpdate=!0),c.forEach((e,t)=>{let a,[r,n]=i[e.edge],l=Math.min(P(r),P(n)),o=(s(e.edge)?1-(0,u.k)(0,.4,_):1)*(0,u.k)(.8,1,l),c=(a=((y.phase*e.speed+e.off)%1+1)%1,e.dir>0?a:1-a),d=v[r],h=M[r],m=v[n]-d,x=M[n]-h,g=.03*Math.min(1,6*c,(1-c)*6)*o;f.position.set(d+m*c,h+x*c,.002),f.rotation.set(0,0,Math.atan2(x,m)),f.scale.set(Math.max(1e-4,g),Math.max(1e-4,.0068*o),Math.max(1e-4,.0068*o)),f.updateMatrix(),p.setMatrixAt(t,f.matrix)}),p.instanceMatrix.needsUpdate=!0;let ee=Y- -.56;m.visible=ee>.004,m.position.set((-.56+Y)/2,0,.05),m.scale.set(Math.max(1e-4,ee),.5,1),T.uniforms.uW.value=ee,W.uniforms.uEdge.value=m.visible?Y:-1.56;let et=R.getAttribute("aAlpha");for(let e=0;e<d;e++)f.position.set(v[e]+.016,M[e],.058),f.rotation.set(0,0,0),f.scale.set(.088,.022,1),f.updateMatrix(),h.setMatrixAt(e,f.matrix),et.setX(e,(0,u.k)(.4,1,P(e))*(9===e?1-(0,u.k)(.1,.5,_):1));return et.needsUpdate=!0,h.instanceMatrix.needsUpdate=!0,Math.abs(y.cx-S.cx)+Math.abs(y.cy-S.cy)+Math.abs(y.s-S.s)>.5||Math.abs(y.pres-S.presence)>.002||Math.abs(y.rx-$)+Math.abs(y.ry-q)+Math.abs(y.rz-N)>.002||Math.abs(y.mx-Q)+Math.abs(y.my-H)>5e-4||Math.abs(y.c-y.cMax)>5e-4||O>.05||e.t<2.6}),(0,t.jsx)("group",{ref:g,visible:!1,children:(0,t.jsxs)("group",{ref:w,children:[(0,t.jsx)("instancedMesh",{ref:A,args:[S,void 0,h],frustumCulled:!1,children:(0,t.jsx)("meshBasicMaterial",{vertexColors:!0,toneMapped:!1})}),(0,t.jsx)("instancedMesh",{ref:k,args:[S,void 0,p],frustumCulled:!1,children:(0,t.jsx)("meshBasicMaterial",{vertexColors:!0,toneMapped:!1})}),(0,t.jsx)("instancedMesh",{ref:b,args:[S,void 0,c.length],frustumCulled:!1,children:(0,t.jsx)("meshBasicMaterial",{vertexColors:!0,color:U.accent,toneMapped:!1})}),(0,t.jsx)("mesh",{ref:E,geometry:j,material:T,frustumCulled:!1,renderOrder:1,visible:!1}),(0,t.jsx)("instancedMesh",{ref:C,args:[R,W,d],frustumCulled:!1,renderOrder:2})]})})}],2782)},20531,e=>{"use strict";e.s(["e",0,40,"a",0,{pointer:{x:0,y:0,has:!1},hover:-1,drive:null,lastGlDrive:-1/0}])}]);