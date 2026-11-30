import{l as j,g as c,S as B,k as J,r as z,m as ee,W as Y}from"./ink-button-D82X6k-w.js";const te=`
attribute vec2 p;
varying vec2 vUv;
void main() {
  vUv = p * 0.5 + 0.5;
  vUv.y = 1.0 - vUv.y;
  gl_Position = vec4(p, 0.0, 1.0);
}`,oe=`
precision highp float;
varying vec2 vUv;
uniform sampler2D uTex;
uniform vec2 uRes;
uniform vec2 uImg;
uniform vec2 uOrigin;
uniform float uProg;
uniform float uColor;
uniform float uSeed;
uniform vec2 uDir;
uniform float uNoise;
uniform float uRim;
uniform float uReach;
uniform float uOut;
uniform vec2 uOutDir;
uniform float uSway;
uniform float uTime;
uniform vec2 uPivot;
uniform float uLift;

float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), u.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), u.x), u.y);
}
float fbm(vec2 p) {
  float v = 0.0, a = 0.5;
  for (int i = 0; i < 5; i++) { v += a * noise(p); p *= 2.03; a *= 0.5; }
  return v;
}

vec2 swayed(vec2 p) {
  float ia = uImg.x / uImg.y;
  float w = smoothstep(0.86, 0.3, p.y) + 0.6 * clamp((uPivot.x - p.x) / 0.5, 0.0, 1.0) * smoothstep(0.86, 0.55, p.y);
  vec2 r = (p - uPivot) * vec2(ia, 1.0);
  float lag = length(r) * 1.4;
  float a = uSway * w * (sin(uTime * 0.9 - lag) * 0.7 + sin(uTime * 1.63 - lag * 1.3 + 1.3) * 0.3);
  float s = sin(a), c = cos(a);
  p = uPivot + vec2(c * r.x - s * r.y, s * r.x + c * r.y) / vec2(ia, 1.0);
  float f = 0.0011 * min(w, 1.0) * min(uSway / 0.01, 1.0);
  return p + vec2(sin(uTime * 2.3 + p.y * 41.0 + p.x * 23.0), cos(uTime * 2.1 + p.x * 37.0 + p.y * 19.0)) * f;
}

void main() {
float ra = uRes.x / uRes.y, ia = uImg.x / uImg.y;
  vec2 uv = vUv;
  if (ra > ia) uv.y = (uv.y - 0.5) * ia / ra + 0.5; else uv.x = (uv.x - 0.5) * ra / ia + 0.5;
  vec4 img;
  if (uSway > 0.0) {
vec2 s = swayed(uv);
    img = s == clamp(s, 0.0, 1.0) ? texture2D(uTex, s) : vec4(0.0);
if (uProg >= 1.0 && uColor >= 1.0) {
      gl_FragColor = img;
      return;
    }
  } else {
    img = texture2D(uTex, uv);
  }

vec2 q = vec2(vUv.x * ra, vUv.y);
  vec2 o = vec2(uOrigin.x * ra, uOrigin.y);
  float span = length(vec2(ra, 1.0)) * uReach;
  float d = dot(uDir, uDir) > 0.0 ? dot(q - o, uDir) / dot(vec2(ra, 1.0), abs(uDir)) : distance(q, o) / span;
  float n = fbm(q * 2.6 + uSeed) - 0.5;
  float fib = fbm(q * 14.0 + uSeed * 3.1) - 0.5;
  float field = d + n * uNoise + fib * 0.06;

  float t = mix(-0.25, 1.25, uProg);
  float m = smoothstep(t, t - 0.035, field);
  float rim = smoothstep(t - 0.16, t - 0.01, field) * m;
  float tc = mix(-0.35, 1.25, uColor);
  float c = uColor >= 1.0 ? 1.0 : smoothstep(tc, tc - 0.12, field);
  if (uOut > 0.0) {
    float e = dot(vUv - 0.5, normalize(uOutDir)) + 0.5 + n * uNoise * 0.6 + fib * 0.06;
    float to = mix(-0.3, 1.6, uOut);
    m *= smoothstep(to - 0.035, to, e);
  }

float grey = dot(img.rgb, vec3(0.299, 0.587, 0.114));
  vec3 ink = vec3(grey) * vec3(0.98, 0.98, 0.97);
  ink = mix(ink, vec3(0.9, 0.9, 0.89) * img.a, uLift);
  vec3 col = mix(ink, img.rgb, c);
  col = mix(col, vec3(0.043, 0.043, 0.047) * img.a, rim * uRim);
  gl_FragColor = vec4(col, img.a) * m;
}`,re=12e5,ie=52e4;function V(n,m,x){const t=n.createShader(m);return n.shaderSource(t,x),n.compileShader(t),t}function Q(n,m,{origin:x=[0,0],seed:t=Math.random()*10,dir:C=[0,0],noise:T=.42,rim:p=.78,reach:E=1,lift:L=0,dpr:U=1.5}={}){if(j.on)return null;const e=n.getContext("webgl",{premultipliedAlpha:!0,alpha:!0,antialias:!1,preserveDrawingBuffer:!0});if(!e)return null;const D=e.getExtension("KHR_parallel_shader_compile"),d=V(e,e.VERTEX_SHADER,te),R=V(e,e.FRAGMENT_SHADER,oe),s=e.createProgram();e.attachShader(s,d),e.attachShader(s,R),e.bindAttribLocation(s,0,"p"),e.linkProgram(s);const a={prog:0,color:0,origin:x,src:m,out:0,outDir:[1,0],sway:0,time:0,pivot:[.5,1]};let y=null,S=!1,h,i;const u=new Promise((o,r)=>(h=o,i=r));function v(){if(!(!y||S)){if(a.src){const o=a.src;a.src=null,e.uniform2f(y.img,o.naturalWidth||o.width,o.naturalHeight||o.height),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,o),o instanceof ImageBitmap&&o.close()}e.viewport(0,0,n.width,n.height),e.uniform2f(y.res,n.width,n.height),e.uniform2f(y.origin,a.origin[0],a.origin[1]),e.uniform1f(y.prog,a.prog),e.uniform1f(y.color,a.color),e.uniform1f(y.out,a.out),e.uniform2f(y.outDir,a.outDir[0],a.outDir[1]),e.uniform1f(y.sway,a.sway),e.uniform1f(y.time,a.time),e.uniform2f(y.pivot,a.pivot[0],a.pivot[1]),e.drawArrays(e.TRIANGLE_STRIP,0,4)}}function _(){if(!e.getProgramParameter(s,e.LINK_STATUS)){i(new Error(e.getProgramInfoLog(s)||e.getShaderInfoLog(R)||e.getShaderInfoLog(d)));return}e.useProgram(s);const o=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,o),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0);const r=I=>e.getUniformLocation(s,I);e.uniform2f(r("uDir"),C[0],C[1]),e.uniform1f(r("uNoise"),T),e.uniform1f(r("uRim"),p),e.uniform1f(r("uReach"),E),e.uniform1f(r("uSeed"),t),e.uniform1f(r("uLift"),L);const g=e.createTexture();e.bindTexture(e.TEXTURE_2D,g),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),y={res:r("uRes"),img:r("uImg"),origin:r("uOrigin"),prog:r("uProg"),color:r("uColor"),out:r("uOut"),outDir:r("uOutDir"),sway:r("uSway"),time:r("uTime"),pivot:r("uPivot")};const l=a.src;if(l instanceof ImageBitmap&&l.width*l.height>re){a.src=null,S=!0,e.uniform2f(y.img,l.width,l.height),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,l.width,l.height,0,e.RGBA,e.UNSIGNED_BYTE,null);const I=Math.max(1,Math.floor(ie/l.width)),b=[];for(let P=0;P<l.height;P+=I)b.push([P,Math.min(I,l.height-P)]);Promise.all(b.map(([P,F])=>createImageBitmap(l,0,P,l.width,F))).then(P=>{l.close();const F=()=>{if(e.isContextLost())return P.forEach(Z=>Z.close());const H=P.shift();if(e.texSubImage2D(e.TEXTURE_2D,0,0,b.shift()[0],e.RGBA,e.UNSIGNED_BYTE,H),H.close(),P.length)return requestAnimationFrame(F);S=!1,v(),h()};requestAnimationFrame(F)},i);return}v(),h()}let A=!1;const O=[];n.addEventListener("webglcontextlost",()=>{A=!0,n.style.visibility="hidden",i(new Error("WebGL context lost")),O.forEach(o=>o())},{once:!0});const G=()=>A?void 0:e.getProgramParameter(s,D.COMPLETION_STATUS_KHR)?_():requestAnimationFrame(G);D?requestAnimationFrame(G):_();function f(){const o=Math.min(devicePixelRatio||1,U);n.width=Math.round(n.clientWidth*o),n.height=Math.round(n.clientHeight*o),v()}return new ResizeObserver(f).observe(n),f(),{ready:u,set(o,r=a.color,g=!1){o===a.prog&&r===a.color||(a.prog=o,a.color=r,g||v())},origin(o,r){a.origin=[o,r]},out(o,r=a.outDir){a.out=o,a.outDir=r,v()},sway(o,r,g=a.pivot){a.sway=o,a.time=r%1e3,a.pivot=g,v()},texture(o){a.src=o,v()},draw:v,lost(o){A?o():O.push(o)}}}c.registerPlugin(B);const k=12,ne=[1,2,3].map(n=>`/wp-content/themes/dad-portfolio/dist/works/ripple-${n}.webp`),ae=[1,2,3,4,5].map(n=>`/wp-content/themes/dad-portfolio/dist/works/petal-${n}.webp`),se=[[36,14],[17,22],[43,32],[40,57]],ue=3,w=1.2,N=2.4,K=4.8,le=[.36,.6,.84],M={deg:2.6,half:3.6,wait:1.8};function ge({motion:n}){const m=document.querySelector(".pond");if(!m)return;const x=m.querySelector(".pond__reflection"),t=x.firstElementChild,C=t.textContent.trim(),T=100/k,p=Array.from({length:k},(f,o)=>{const r=document.createElement("span");return r.className="pond__strip",r.textContent=C,r.style.clipPath=`inset(${Math.max(0,100-(o+1)*T-.4)}% 0 ${Math.max(0,o*T-.4)}% 0)`,r});t.replaceChildren(...p);let E=0;const L=f=>{const o=1.6+E*5;p.forEach((r,g)=>{const l=(g+1)/k,I=o*(.35+l)*(Math.sin(f*1.3+g*.9)+.5*Math.sin(f*.7-g*1.7));r.style.transform=`translateX(${I.toFixed(2)}px)`})};if(L(.6),!n)return;const U=m.querySelector(".pond__water"),e=m.querySelector(".pond__branch"),D=[U,x,e].map(f=>+getComputedStyle(f).opacity);c.set([U,x,e],{opacity:0});const d={prog:0,color:0,fx:null},R=e.querySelector("img");let s=!1;R.loading="eager";const a=R.decode();J(()=>a.then(()=>{if(s)return;const f=document.createElement("canvas");R.after(f);const o=Q(f,R,{origin:[.03,.97],noise:.36,rim:.32,seed:4.2});return o?(o.lost(()=>{d.fx===o&&(d.fx=null),R.style.opacity="",f.remove()}),o.ready.then(()=>{if(s)return f.remove();d.fx=o,R.style.opacity=0},()=>f.remove())):f.remove()}));const y=se.map(([f,o])=>{const r=document.createElement("span");return r.className="pond__bud",r.style.left=`${f}%`,r.style.top=`${o}%`,e.append(r),r}),S=c.to(e,{rotation:`-=${M.deg}`,duration:M.half,yoyo:!0,repeat:-1,ease:"sine.inOut",paused:!0}),h=(f,o,r)=>{const g=document.createElement("span");g.className="pond__ring",g.innerHTML=ne.map(F=>`<img src="${F}" alt="">`).join(""),g.style.left=`${f}px`,g.style.top=`${o}px`,m.append(g);const[l,I,b]=g.children;if(c.timeline({onComplete:()=>g.remove()}).fromTo(g,{xPercent:-50,yPercent:-50,scaleX:.3,scaleY:.18},{scaleX:1.15,scaleY:.7,duration:w*4,ease:"reveal"},0).to(l,{opacity:1,duration:.3,ease:"none"},0).to(l,{opacity:0,duration:w,ease:"none"},w).to(I,{opacity:1,duration:w,ease:"none"},w).to(I,{opacity:0,duration:w,ease:"none"},w*2).to(b,{opacity:1,duration:w,ease:"none"},w*2).to(b,{opacity:0,duration:w,ease:"none"},w*3),!r)return;const P={v:1};c.to(P,{v:0,duration:w*4,ease:"sine.inOut",onUpdate:()=>E=P.v})},i=f=>{const o=m.getBoundingClientRect(),r=c.utils.shuffle([...y]).map(b=>b.getBoundingClientRect()).map(b=>({x:b.left-o.left,y:b.top-o.top})).find(b=>b.y<o.height*.6&&b.x>0&&b.x<o.width);if(!r)return;const g={x:o.width*(f+c.utils.random(-.03,.03)),y:Math.min(o.height*.66,Math.max(r.y+24,o.height*c.utils.random(.42,.5)))},l=document.createElement("img");l.className="pond__fall",l.src=c.utils.random(ae),l.alt="",m.append(l);const I=c.utils.random(-200,200);c.set(l,{x:r.x,y:r.y,xPercent:-50,yPercent:-50,rotation:c.utils.random(0,360)}),c.timeline({onComplete:()=>l.remove()}).to(l,{y:g.y,duration:N,ease:"none"},0).to(l,{x:g.x,duration:N,ease:"sine.inOut"},0).to(l,{rotation:`+=${I}`,duration:N,ease:"none"},0).to(l,{scaleY:.45,duration:.3,ease:"reveal"},N-.15).call(()=>h(g.x,g.y,!1),null,N).to(l,{x:g.x-24,rotation:`+=${I*.1}`,duration:K,ease:"reveal"},N).to(l,{opacity:0,duration:w*2,ease:"none"},N+w)};let u=null;const v=()=>{const f=m.getBoundingClientRect(),o=x.getBoundingClientRect();h(o.left+o.width/2-f.left,f.height*.3,!0);let r=0;const g=()=>{i(le[r]),u=++r<ue?c.delayedCall(N,g):c.delayedCall(N+K,v)};u=c.delayedCall(w,g)},_=f=>L(f);let A=!1;const O=()=>{A||(A=!0,c.ticker.add(_),S.play(),v())},G=()=>{A&&(A=!1,c.ticker.remove(_),S.pause(),u==null||u.kill())};B.create({trigger:m,start:"top 85%",once:!0,onEnter:()=>{if(s=!0,c.to([U,x],{opacity:f=>D[f],duration:1.2,stagger:.3,ease:"reveal"}),d.fx){const{fx:f}=d,o=()=>f.set(d.prog,d.color);c.set(e,{opacity:D[2]}),c.to(d,{prog:1,duration:2.4,delay:.6,ease:"reveal",onUpdate:o}),c.to(d,{color:1,duration:2.4,delay:1.2,ease:"reveal",onUpdate:o,onComplete:()=>{var g,l;const r=e.querySelector("canvas");R.style.opacity="",(l=(g=r==null?void 0:r.getContext("webgl"))==null?void 0:g.getExtension("WEBGL_lose_context"))==null||l.loseContext(),r==null||r.remove(),d.fx=null}})}else c.to(e,{opacity:D[2],duration:1.2,delay:.6,ease:"reveal"});c.delayedCall(M.wait,()=>{O(),new IntersectionObserver(([f])=>f.isIntersecting?O():G()).observe(m)})}})}c.registerPlugin(B);const ce=1.5,X={speed:1,near:.011,far:.0015},W={from:.45,to:.75,half:4},q={noise:.36,rim:.32,seed:4.2,reach:.72},fe="attribute vec2 p; varying vec2 v; void main(){ v = vec2(p.x * 0.5 + 0.5, 0.5 - p.y * 0.5); gl_Position = vec4(p, 0.0, 1.0); }",me=`
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
uniform sampler2D uTex, uRefl;
uniform float uTime, uTop, uNear, uFar;
uniform vec4 uTwig;
uniform float uRa;
uniform float uMirror;
uniform vec2 uOrigin;
uniform float uTurn;
uniform float uAsp;
uniform float uProg, uColor, uNoise, uRim, uSeed, uReach;
varying vec2 v;
float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), u.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), u.x), u.y);
}
float fbm(vec2 p) {
  float v = 0.0, a = 0.5;
  for (int i = 0; i < 5; i++) { v += a * noise(p); p *= 2.03; a *= 0.5; }
  return v;
}
void main() {
  float y = v.y;
  float z = 1.0 / (y + 0.06);
  float t = uTime;
  float w = 0.6 * sin(z * 2.2 - t * 1.1 + 0.6 * sin(v.x * 6.0 + t * 0.3))
          + 0.4 * sin(z * 5.3 - t * 1.7 + v.x * 14.0);
  float amp = mix(uFar, uNear, y) * smoothstep(0.0, 0.06, y);
  vec2 q = vec2(v.x + w * amp, uTop + y * (1.0 - uTop) + 0.004 * y * cos(z * 3.1 - t * 1.3));
  q.y = max(q.y, uTop + 0.002);
  vec3 c = texture2D(uTex, q).rgb;
vec2 pv = uTwig.xy + uOrigin * uTwig.zw;
  vec2 bd = (vec2(q.x, uMirror - q.y) - pv) * vec2(uAsp, 1.0);
  float cs = cos(uTurn), sn = sin(uTurn);
  vec2 rest = pv + vec2(bd.x * cs + bd.y * sn, -bd.x * sn + bd.y * cs) / vec2(uAsp, 1.0);
  vec4 r = texture2D(uRefl, vec2(rest.x, uMirror - rest.y));
  if (r.a > 0.002) {
    float m = 1.0, rim = 0.0, cw = 1.0;
    if (uProg < 1.0 || uColor < 1.0) {
      vec2 b = (rest - uTwig.xy) / uTwig.zw;
      vec2 bq = vec2(b.x * uRa, b.y);
      float d = distance(bq, vec2(uOrigin.x * uRa, uOrigin.y)) / (length(vec2(uRa, 1.0)) * uReach);
      float n = fbm(bq * 2.6 + uSeed) - 0.5;
      float fib = fbm(bq * 14.0 + uSeed * 3.1) - 0.5;
      float field = d + n * uNoise + fib * 0.06;
      float tp = mix(-0.25, 1.25, uProg);
      m = smoothstep(tp, tp - 0.035, field);
      rim = smoothstep(tp - 0.16, tp - 0.01, field) * m;
      float tc = mix(-0.35, 1.25, uColor);
      cw = uColor >= 1.0 ? 1.0 : smoothstep(tc, tc - 0.12, field);
    }
    vec3 rc = mix(vec3(dot(r.rgb, vec3(0.299, 0.587, 0.114))) * vec3(0.98, 0.98, 0.97), r.rgb, cw);
    rc = mix(rc, vec3(0.043, 0.043, 0.047) * r.a, rim * uRim);
    c = c * (1.0 - r.a * m) + rc * m;
  }
  float a = smoothstep(0.0, 0.03, y);
  gl_FragColor = vec4(c * a, a);
}`,$=(n,m)=>getComputedStyle(n).getPropertyValue(m).trim().split(/\s+/).map(x=>parseFloat(x)/100);function pe(n,m,x){if(j.on)return null;const t=n.getContext("webgl",{alpha:!0,antialias:!1,premultipliedAlpha:!0});if(!t)return null;const C=(h,i)=>{const u=t.createShader(h);return t.shaderSource(u,i),t.compileShader(u),u},T=t.createProgram();if(t.attachShader(T,C(t.VERTEX_SHADER,fe)),t.attachShader(T,C(t.FRAGMENT_SHADER,me)),t.bindAttribLocation(T,0,"p"),t.linkProgram(T),!t.getProgramParameter(T,t.LINK_STATUS))return null;t.useProgram(T),t.bindBuffer(t.ARRAY_BUFFER,t.createBuffer()),t.bufferData(t.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),t.STATIC_DRAW),t.enableVertexAttribArray(0),t.vertexAttribPointer(0,2,t.FLOAT,!1,0,0);const p=h=>t.getUniformLocation(T,h);for(const h of[0,1]){t.activeTexture(t.TEXTURE0+h),t.bindTexture(t.TEXTURE_2D,t.createTexture());for(const[i,u]of[[t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE],[t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE],[t.TEXTURE_MIN_FILTER,t.LINEAR],[t.TEXTURE_MAG_FILTER,t.LINEAR]])t.texParameteri(t.TEXTURE_2D,i,u)}t.uniform1i(p("uTex"),0),t.uniform1i(p("uRefl"),1),t.uniform1f(p("uNear"),X.near),t.uniform1f(p("uFar"),X.far),t.uniform1f(p("uNoise"),q.noise),t.uniform1f(p("uRim"),q.rim),t.uniform1f(p("uSeed"),q.seed),t.uniform1f(p("uReach"),q.reach);const E={time:p("uTime"),top:p("uTop"),twig:p("uTwig"),ra:p("uRa"),mirror:p("uMirror"),origin:p("uOrigin"),turn:p("uTurn"),asp:p("uAsp"),prog:p("uProg"),color:p("uColor")};let L=!1,U;const e=new Promise(h=>U=h),D=matchMedia("(max-width: 599px)"),d=()=>D.matches?"m":"d",R=()=>{const h=d(),i=["water","refl"].map((u,v)=>fetch(`/wp-content/themes/dad-portfolio/dist/contact/${u}-${h}.webp`).then(_=>_.blob()).then(_=>createImageBitmap(_,{premultiplyAlpha:v?"premultiply":"none"})));Promise.all(i).then(u=>{if(h!==d())return u.forEach(v=>v.close());u.forEach((v,_)=>{t.activeTexture(t.TEXTURE0+_);const A=_?t.RGBA:t.RGB;t.texImage2D(t.TEXTURE_2D,0,A,A,t.UNSIGNED_BYTE,v),v.close()}),L=!0,U()},()=>{})};D.addEventListener("change",R),R();const s=n.parentElement,a=()=>{const h=Math.min(devicePixelRatio||1,ce);n.width=Math.round(n.clientWidth*h),n.height=Math.round(n.clientHeight*h);const i=s.clientWidth,u=s.clientHeight;t.uniform1f(E.top,$(n,"--horizon")[0]||.5),t.uniform1f(E.mirror,parseFloat(getComputedStyle(n).getPropertyValue("--mirror"))||1),t.uniform4f(E.twig,m.offsetLeft/i,m.offsetTop/u,m.offsetWidth/i,m.offsetHeight/u),t.uniform1f(E.ra,m.offsetWidth/m.offsetHeight||1),t.uniform2f(E.origin,...$(m,"--twig-o")),t.uniform1f(E.asp,i/u||1),S()};let y=0;const S=(h=y)=>{y=h,!(!L||!n.width)&&(t.viewport(0,0,n.width,n.height),t.uniform1f(E.time,h*X.speed),t.uniform1f(E.prog,x.prog),t.uniform1f(E.color,x.color),t.uniform1f(E.turn,c.getProperty(m,"rotation")*Math.PI/180),t.drawArrays(t.TRIANGLE_STRIP,0,4))};return new ResizeObserver(a).observe(n),a(),S.ready=e,S}function he({motion:n=!0}={}){const m=document.querySelector(".contact");if(!m||!n)return;const x=m.querySelector(".contact__lake"),t=x.querySelector(".contact__plate"),C=x.querySelector(".contact__glow"),T=x.querySelector(".contact__twig"),p=T.querySelector("img"),E=z(m.querySelectorAll(".contact__body")),L=z(m.querySelectorAll(".contact__btn"),{alpha:"opacity"});ee(m.querySelector(".contact__title"),{start:"top 55%",add:(i,u)=>{E(i,u+Y.text),L(i,u+Y.text+.4)}});const U=c.fromTo(C,{opacity:W.from},{opacity:W.to,duration:W.half,yoyo:!0,repeat:-1,ease:"sine.inOut",paused:!0}),e=c.to(T,{rotation:`-=${M.deg}`,duration:M.half,yoyo:!0,repeat:-1,ease:"sine.inOut",paused:!0});let D=!1;const d={prog:1,color:1,fx:null};let R=!1,s=null;const a=i=>s==null?void 0:s(i);let y=!1;const S=()=>{const i=document.createElement("canvas");return i.className="contact__water",i.setAttribute("aria-hidden","true"),t.closest("picture").after(i),s=pe(i,T,d),s?(i.addEventListener("webglcontextlost",()=>{s=null,i.remove(),y=!0},{once:!0}),s):(i.remove(),null)};J(()=>{if(S())return p.loading="eager",Promise.all([s.ready,p.decode()]).then(()=>{if(R)return;const i=document.createElement("canvas");p.after(i);const u=Q(i,p,{origin:$(T,"--twig-o"),...q});return u?(u.lost(()=>{d.fx===u&&(d.fx=null),d.prog=d.color=1,p.style.opacity="",i.remove(),s==null||s()}),u.ready.then(()=>{if(R)return i.remove();d.fx=u,d.prog=d.color=0,p.style.opacity=0,s==null||s()},()=>i.remove())):i.remove()})}),B.create({trigger:T,start:"top 75%",once:!0,onEnter:()=>{R=!0,c.delayedCall(M.wait,()=>{D=!0,h&&e.play()});const{fx:i}=d;if(!i)return;const u=()=>i.set(d.prog,d.color);c.to(d,{prog:1,duration:2.4,delay:.6,ease:"reveal",onUpdate:u}),c.to(d,{color:1,duration:2.4,delay:1.2,ease:"reveal",onUpdate:u,onComplete:()=>{var _,A;const v=T.querySelector("canvas");p.style.opacity="",(A=(_=v==null?void 0:v.getContext("webgl"))==null?void 0:_.getExtension("WEBGL_lose_context"))==null||A.loseContext(),v==null||v.remove(),d.fx=null,s==null||s()}})}});let h=!1;new IntersectionObserver(([i])=>{i.isIntersecting!==h&&(h=i.isIntersecting,h&&y&&(y=!1,S()),h?(c.ticker.add(a),U.play(),D&&e.play()):(c.ticker.remove(a),U.pause(),e.pause()))}).observe(x)}export{Q as a,ge as b,he as i};
