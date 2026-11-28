(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,69072,e=>{"use strict";var t=e.i(43476),l=e.i(71645),o=e.i(98903),a=e.i(38408),i=e.i(90072),u=e.i(84694),n=e.i(20531),r=e.i(65065);let v=(e,t=[.5,.5,.5])=>new i.cE(...e??t),c=e=>e?`oklch(${e[0]} ${e[1]} ${e[2]})`:"#808080",s=(e,t,l)=>e+(t-e)*l,m=(e,t,l)=>e<t?t:e>l?l:e;function f(){return[...document.querySelectorAll("[data-kx-art]")].map(e=>({el:e,title:e.dataset.title??"",index:e.dataset.index??"",meta:e.dataset.meta??"",eco:e.dataset.kxEco??"shell"}))}function p(e,t){return getComputedStyle(document.documentElement).getPropertyValue(e).trim()||t}function d(e,t){"fontStretch"in e&&(e.fontStretch=t)}let h=`
uniform float uTime, uLen, uWidth, uAmp, uTwist, uScroll, uPull;
uniform vec2 uPointer;
varying vec2 vUv;
varying vec3 vN;
varying float vDepth;

vec3 pathAt(float u) {
  float x = (u - 0.5) * uLen;
  float t = uTime;
  float y = sin(x * 0.0041 + t * 0.55) * uAmp + sin(x * 0.0012 - t * 0.27) * uAmp * 0.75;
  float z = cos(x * 0.0034 + t * 0.42) * uAmp * 1.1;
  float dx = (x - uPointer.x) / 300.0;
  float g = exp(-dx * dx) * uPull;
  y = mix(y, uPointer.y, g * 0.6);
  z += g * 160.0;
  return vec3(x, y, z);
}

void main() {
  float u = uv.x;
  vec3 c = pathAt(u);
  vec3 T = normalize(pathAt(u + 0.0015) - c);
  vec3 B0 = normalize(cross(T, vec3(0.0, 0.0, 1.0)));
  vec3 N0 = normalize(cross(B0, T));
  float th = (u - 0.5) * uTwist + uTime * 0.35 + uScroll * 4.0;
  vec3 side = B0 * cos(th) + N0 * sin(th);
  vec3 p = c + side * (uv.y - 0.5) * uWidth;
  vN = normalize(normalMatrix * cross(T, side));
  vUv = uv;
  vDepth = p.z;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
}
`,x=`
uniform sampler2D uTex;
uniform vec3 uFront, uBack, uInkF, uInkB;
uniform float uTime, uRepeat, uReveal, uAmp;
varying vec2 vUv;
varying vec3 vN;
varying float vDepth;

void main() {
  if (vUv.x > uReveal) discard;
  bool front = gl_FrontFacing;
  // arka y\xfczde yalnız v \xe7evrilir → metin her iki y\xfczde de soldan sağa, d\xfcz okunur
  vec2 tuv = vec2(vUv.x * uRepeat - uTime * 0.06, front ? vUv.y : 1.0 - vUv.y);
  float m = texture2D(uTex, tuv).r;
  vec3 base = front ? uFront : uBack;
  vec3 ink = front ? uInkF : uInkB;
  vec3 col = mix(base, ink, m);
  float edge = step(vUv.y, 0.055) + step(0.945, vUv.y);
  col = mix(col, ink, edge);
  vec3 n = normalize(front ? vN : -vN);
  float l = 0.62 + 0.38 * max(dot(n, normalize(vec3(-0.35, 0.55, 0.75))), 0.0);
  l *= 0.82 + 0.18 * clamp(vDepth / (uAmp * 1.4) + 0.5, 0.0, 1.0);
  gl_FragColor = vec4(col * l, 1.0);
  #include <colorspace_fragment>
}
`,g=`
uniform vec2 uSize, uCenter, uMouse;
uniform float uViewH, uVel, uHover;
varying vec2 vUv;
varying float vShade;

void main() {
  vUv = uv;
  vec3 p = vec3(position.x * uSize.x, position.y * uSize.y, 0.0);
  float sy = (uCenter.y + p.y) / (uViewH * 0.5);
  float e = max(abs(sy) - 0.35, 0.0);
  p.z -= e * e * uViewH * 0.42;
  p.y -= sign(sy) * e * e * uViewH * 0.06;
  float bow = sin(uv.x * 3.14159265);
  p.z -= uVel * bow * 170.0;
  p.y -= uVel * bow * 70.0;
  vec2 d = (uv - uMouse) * vec2(uSize.x / uSize.y, 1.0);
  float bump = exp(-dot(d, d) * 6.0) * uHover;
  p.z += bump * 80.0;
  vShade = clamp(1.0 + p.z / (uViewH * 0.5), 0.45, 1.0) + bump * 0.06;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
}
`,y=`
uniform sampler2D uTex;
uniform float uVel, uTime, uHover;
varying vec2 vUv;
varying float vShade;

float hash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }

void main() {
  vec2 uv = (vUv - 0.5) * (1.0 - uHover * 0.05) + 0.5;
  float s = uVel * 0.014;
  vec4 c = texture2D(uTex, uv);
  float r = texture2D(uTex, uv + vec2(0.0, s)).r;
  float b = texture2D(uTex, uv - vec2(0.0, s)).b;
  vec3 col = vec3(r, c.g, b) * vShade;
  col += (hash(gl_FragCoord.xy + fract(uTime * 7.0) * 113.0) - 0.5) * 0.035;
  gl_FragColor = vec4(col, 1.0);
  #include <colorspace_fragment>
}
`;e.s(["default",0,()=>{let e=(0,a.f)(e=>e.set),w=(0,l.useMemo)(()=>new i.zm(30,1,10,2e4),[]),[T]=(0,l.useState)(f),[k,S]=(0,l.useState)(!1),b=(0,l.useRef)(null),z=(0,l.useRef)([]),M=(0,l.useRef)(-1),C=(0,l.useRef)({pull:0,vel:0,lastY:0,tilt:T.map(()=>({x:0,y:0,h:0,mx:.5,my:.5}))}),R=u.T.kinetic??{},A=(0,l.useMemo)(()=>new i.CQ(1,1,520,1),[]),V=(0,l.useMemo)(()=>new i.CQ(1,1,40,28),[]),B=(0,l.useMemo)(()=>new i.Zg({vertexShader:h,fragmentShader:x,side:i.Vs,uniforms:{uTex:{value:null},uTime:{value:0},uLen:{value:2e3},uWidth:{value:110},uAmp:{value:140},uTwist:{value:9},uScroll:{value:0},uPull:{value:0},uPointer:{value:new i.wq},uRepeat:{value:4},uReveal:{value:0},uFront:{value:v(R.accent)},uInkF:{value:v(R.onAccent)},uBack:{value:v(R.ink)},uInkB:{value:v(R.bg)}}}),[]),P=(0,l.useMemo)(()=>T.map(()=>new i.Zg({vertexShader:g,fragmentShader:y,uniforms:{uTex:{value:null},uSize:{value:new i.wq(1,1)},uCenter:{value:new i.wq},uMouse:{value:new i.wq(.5,.5)},uViewH:{value:800},uVel:{value:0},uHover:{value:0},uTime:{value:0}}})),[T]),U=(0,l.useRef)(8);(0,l.useLayoutEffect)(()=>{e({camera:w})},[e,w]),(0,l.useEffect)(()=>{let e=!0,t=p("--font-kx-display","sans-serif"),l=p("--font-kx-mono","monospace"),o=[];return Promise.all([document.fonts.load(`900 100px ${t}`),document.fonts.load(`500 20px ${l}`)]).catch(()=>[]).then(()=>{var a;let n,v,s,m,f,p,h;if(!e)return;let x=(a=T.length?T.map(e=>e.title):["Seçilmiş işler"],n=document.createElement("canvas").getContext("2d"),n.font=v=`900 143px ${t}`,d(n,"semi-condensed"),s=a.map(e=>`${e.toLocaleUpperCase("tr")}  —  `).join(""),m=Math.min(8192,Math.ceil(n.measureText(s).width)),(f=document.createElement("canvas")).width=m,f.height=256,(p=f.getContext("2d")).fillStyle="#000",p.fillRect(0,0,m,256),p.fillStyle="#fff",p.font=v,d(p,"semi-condensed"),p.textBaseline="middle",p.fillText(s,0,138.24),(h=new i.Nk(f)).colorSpace=i.Ik,h.wrapS=i.FP,h.minFilter=i.VV,h.generateMipmaps=!1,{tex:h,tileRatio:m/256});U.current=x.tileRatio,B.uniforms.uTex.value=x.tex,o.push(x.tex),T.forEach((e,a)=>{let n=function(e,t,l){let o=document.createElement("canvas");o.width=1600,o.height=1e3;let a=o.getContext("2d"),n=u.j[e.eco]?.[0]??"kinetic",r=u.t[n]??u.t.kinetic??{},v=u.t.kinetic??{},s=c(r.accent??v.accent),m=c(r.onAccent??v.onAccent);a.fillStyle=s,a.fillRect(0,0,1600,1e3),a.globalAlpha=.12,a.strokeStyle=m,a.lineWidth=2;for(let e=0;e<=1600;e+=100)a.beginPath(),a.moveTo(e,0),a.lineTo(e,1e3),a.stroke();a.globalAlpha=1,a.font=`900 620px ${t}`,d(a,"extra-condensed"),a.textBaseline="top",a.textAlign="right",a.lineWidth=4,a.strokeStyle=m,a.strokeText(e.index,1552,28);let f=e.title.toLocaleUpperCase("tr").split(/\s+/).filter(Boolean);a.textAlign="left",a.textBaseline="alphabetic",a.font=`900 100px ${t}`,d(a,"extra-condensed");let p=1488/Math.max(1,...f.map(e=>a.measureText(e).width))*100;p=Math.min(p,740/(.84*f.length),500),a.font=`900 ${p}px ${t}`,d(a,"extra-condensed"),a.fillStyle=m;let h=936;for(let e=f.length-1;e>=0;e--)a.fillText(f[e]??"",52,h),h-=.84*p;a.font=`500 26px ${l}`,a.textBaseline="top",a.fillText(e.meta.toLocaleUpperCase("tr"),56,48);let x=new i.Nk(o);return x.colorSpace=i.nj,x.anisotropy=4,x}(e,t,l);o.push(n);let r=P[a];r&&(r.uniforms.uTex.value=n)}),S(!0),(0,r.G)()}),()=>{for(let t of(e=!1,o))t.dispose()}},[T,P,B]),(0,l.useEffect)(()=>{if(!k)return;let e=document.documentElement;return e.dataset.kxScene="on",()=>{delete e.dataset.kxScene}},[k]),(0,l.useEffect)(()=>()=>{for(let e of(A.dispose(),V.dispose(),B.dispose(),P))e.dispose()},[A,V,B,P]);let E=(0,l.useRef)(0);return(0,l.useEffect)(()=>{let e=()=>{E.current=performance.now(),(0,r.G)()};return window.addEventListener("pointermove",e,{passive:!0}),()=>window.removeEventListener("pointermove",e)},[]),(0,o.f)(e=>{let t=performance.now();n.a.drive&&(n.a.drive(t),n.a.lastGlDrive=t);let l=window.innerWidth,o=window.innerHeight;if(w.userData.vh!==o&&(w.userData.vh=o,w.position.set(0,0,o/2/Math.tan(30*Math.PI/360)),w.lookAt(0,0,0)),!k)return void(0,r.G)();M.current<0&&(M.current=e.clock.elapsedTime);let a=e.clock.elapsedTime-M.current,i=C.current,u=window.scrollY;i.vel=s(i.vel,u-i.lastY,.16),i.lastY=u;let v=m(i.vel/55,-1.4,1.4),c=n.a.pointer.x-l/2,f=-(n.a.pointer.y-o/2),p=b.current,d=document.querySelector("[data-kx-headline]");if(p&&d){let e=d.getBoundingClientRect(),t=d.closest("[data-kx-hero]")?.getBoundingClientRect()??e,u=m(-t.top/Math.max(1,t.height),0,1);p.visible=t.bottom>-40;let r=e.left+e.width/2-l/2,h=-(e.top+e.height/2-o/2);p.position.set(r,h,0);let x=B.uniforms,g=m(.21*e.height,34,140),y=1.9*l;x.uTime.value=a,x.uLen.value=y,x.uWidth.value=g,x.uAmp.value=.4*e.height*(1+1.4*u),x.uTwist.value=8+10*u,x.uScroll.value=u+.05*v,x.uRepeat.value=y/(U.current*g),x.uReveal.value=1-Math.pow(1-m((a-.25)/1.8,0,1),3);let w=n.a.pointer.has&&n.a.pointer.y<t.bottom&&n.a.pointer.y>t.top;i.pull=s(i.pull,+!!w,.05),x.uPull.value=i.pull,x.uPointer.value.set(c-r,f-h);let T=n.a.pointer.has?(n.a.pointer.y/o-.5)*.18:0,k=n.a.pointer.has?(n.a.pointer.x/l-.5)*.22:0;p.rotation.x=s(p.rotation.x,T,.05),p.rotation.y=s(p.rotation.y,k,.05),p.rotation.z=s(p.rotation.z,-.06+.25*u,.08)}T.forEach((e,t)=>{let u=z.current[t],r=P[t],c=i.tilt[t];if(!u||!r||!c)return;let f=e.el.getBoundingClientRect(),p=f.bottom>-(.4*o)&&f.top<1.4*o&&f.width>0;if(u.visible=p,!p)return;let d=f.left+f.width/2-l/2,h=-(f.top+f.height/2-o/2);u.position.set(d,h,0);let x=n.a.hover===t&&n.a.pointer.has,g=x?m((n.a.pointer.x-f.left)/f.width,0,1):.5,y=x?m(1-(n.a.pointer.y-f.top)/f.height,0,1):.5;c.h=s(c.h,+!!x,.08),c.mx=s(c.mx,g,.12),c.my=s(c.my,y,.12),c.x=s(c.x,x?-((y-.5)*.2):0,.08),c.y=s(c.y,x?(g-.5)*.26:0,.08),u.rotation.set(c.x,c.y,0);let w=r.uniforms;w.uSize.value.set(f.width,f.height),w.uCenter.value.set(d,h),w.uMouse.value.set(c.mx,c.my),w.uViewH.value=o,w.uVel.value=v,w.uHover.value=c.h,w.uTime.value=a}),(b.current?.visible||Math.abs(i.vel)>.05||n.a.hover>=0||t-E.current<1500||i.tilt.some(e=>e.h>.002))&&(0,r.G)()}),(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)("mesh",{ref:b,geometry:A,material:B,frustumCulled:!1,visible:!1}),P.map((e,l)=>(0,t.jsx)("mesh",{ref:e=>{z.current[l]=e},geometry:V,material:e,frustumCulled:!1,visible:!1},l))]})}])},20531,e=>{"use strict";e.s(["e",0,40,"a",0,{pointer:{x:0,y:0,has:!1},hover:-1,drive:null,lastGlDrive:-1/0}])}]);