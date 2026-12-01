import{l as K,F as tt,C as R,s as J,g as v}from"./ink-button-D82X6k-w.js";const et=1.5,ot=.75,j=()=>Math.min(devicePixelRatio||1,K.on?ot:et),it="attribute vec2 p; varying vec2 v; void main(){ v = vec2(p.x * 0.5 + 0.5, 0.5 - p.y * 0.5); gl_Position = vec4(p, 0.0, 1.0); }",rt=`
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
uniform sampler2D uSrc;
uniform float uTime, uStir, uRefl, uDepth, uAsp, uSeed, uH, uSquash;
uniform vec3 uPaper, uIndigo, uInk, uFoot;
uniform vec4 uWake;
uniform vec4 uRing[3];
varying vec2 v;

float hash(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), u.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), u.x), u.y);
}
float fbm(vec2 p) {
  float a = 0.5, s = 0.0;
  for (int i = 0; i < 5; i++) { s += a * noise(p); p = p * 2.03 + 11.7; a *= 0.5; }
  return s;
}
float fbmAA(vec2 p, float fp) {
  float a = 0.5, s = 0.0, f = fp;
  for (int i = 0; i < 5; i++) { s += a * mix(noise(p), 0.5, smoothstep(0.18, 0.4, f)); p = p * 2.03 + 11.7; a *= 0.5; f *= 2.03; }
  return s;
}
float lines(vec2 q, float z, float t, float k, float seed, float keep, float fz) {
  float r = z * k;
  float id = floor(r);
  float h = hash(vec2(id, seed));
  float h2 = hash(vec2(id + 3.1, seed * 1.7));
  float x = q.x * mix(0.9, 2.2, h) + t * 0.012 * (0.5 + h) + h * 40.0;
float press = fbm(vec2(x * 1.3, id * 0.7 + seed));
  float f = fract(r + (noise(vec2(x * 0.8, id)) - 0.5) * 0.18);
  float thick = mix(0.04, 0.22, h2) * smoothstep(0.25, 0.75, press);
float fr = fz * k;
  float hi = max(thick, thick * 0.2 + 1.5 * fr);
  float prof = (1.0 - smoothstep(thick * 0.2, hi, abs(f - mix(0.35, 0.65, h)))) * thick / hi;
float seg = smoothstep(0.36, 0.64, fbm(vec2(x * 0.9, id * 1.7 + seed)));
float dry = mix(0.35, 1.0, smoothstep(0.3, 0.7, fbmAA(vec2(x * 9.0, f * 3.0 + id * 2.3), 3.0 * fr)));
  return prof * seg * dry * step(1.0 - keep, h2 * 0.5 + h * 0.5);
}

void main() {
  float y = v.y;
  float t = uTime;
  float z = 1.0 / (y + 0.05);
  float fz = z * z / uH;
  vec2 q = vec2(v.x * uAsp, y);
  float edge = 1.0 - smoothstep(0.93, 1.0, y);

vec2 push = vec2(0.0);
  float ringInk = 0.0;
  for (int i = 0; i < 3; i++) {
    vec4 r = uRing[i];
    if (r.z > 0.001) {
      vec2 d = vec2((v.x - r.x) * uAsp, (y - r.w) * uSquash);
      float k = length(d) - r.y * uAsp;
      ringInk += exp(-k * k * 2200.0) * r.z;
      push += normalize(d + 1e-4) * sin(k * 90.0) * exp(-k * k * 300.0) * r.z * 0.004;
    }
  }
  if (uWake.w > 0.001) {
    vec2 d = vec2((v.x - uWake.x) * uAsp, (y - uWake.y) * 3.5);
    float dist = length(d);
    float k = dist - uWake.z * 0.22;
    push += normalize(d + 1e-4) * sin(k * 70.0) * exp(-k * k * 160.0) * exp(-dist * 2.5) * uWake.w * 0.006;
  }
  float w = 0.65 * sin(z * 1.5 - t * 0.9 + 0.7 * sin(v.x * 4.0 + t * 0.25))
          + 0.35 * sin(z * 3.2 - t * 1.3 + v.x * 9.0);
  float amp = (0.0006 + 0.007 * y * y + 0.002 * y) * uStir * smoothstep(0.0, 0.04, y);

float deep = pow(smoothstep(0.0, 1.0, y), 0.75);
  vec3 c = mix(uPaper, uIndigo, deep);
  float wash = fbmAA(vec2(q.x * 0.7 + t * 0.008, z * 0.45), 0.45 * fz) - 0.5;
  vec3 inkWater = mix(uIndigo, uInk, 0.38);
  c = mix(c, inkWater, smoothstep(0.35, 1.0, y) * (0.42 + wash * 0.5 * edge));
  c = mix(c, uFoot, smoothstep(0.86, 1.0, y));
  float mist = exp(-y * 22.0);
  c = mix(c, uPaper * 1.015, mist * 0.8);

vec2 sq = vec2(v.x + w * amp + push.x, 1.0 - y * uDepth + push.y * 0.5 + 0.002 * y * cos(z * 2.0 - t) * uStir);
  float smear = (0.006 + 0.26 * y) * uDepth;
  float streak = fbm(vec2(v.x * 38.0, y * 1.6 + 3.0));
  vec4 r = vec4(0.0);
  float jit = hash(gl_FragCoord.xy * 1.37);
  for (int i = 0; i < 12; i++) {
    float fi = (float(i) + jit) / 12.0;
    float o = fi * fi * smear * (0.6 + 0.8 * streak);
    float sx = (fi - 0.5) * 0.008 * (0.2 + y);
    r += texture2D(uSrc, clamp(sq + vec2(sx + (streak - 0.5) * 0.02 * fi, o), vec2(0.001), vec2(0.999)));
  }
  r /= 12.0;
  float fade = uRefl * exp(-y * uDepth * 1.9) * step(0.0, sq.y) * mix(0.75, 1.1, streak);
vec2 rq = vec2(v.x * uAsp * 2.2 + w * 0.6 + t * 0.03, z * 3.4 - t * 0.12);
  float rn = fbmAA(rq * vec2(1.0, 2.6), 3.4 * 2.6 * fz);
  float rn2 = mix(noise(rq * vec2(5.0, 9.0) + 7.0), 0.5, smoothstep(0.18, 0.4, 3.4 * 9.0 * fz));
  float glint = smoothstep(0.64, 0.74, rn) * smoothstep(0.35, 0.8, rn2) * smoothstep(0.1, 0.32, y) * edge;
  float dip = smoothstep(0.3, 0.22, rn) * smoothstep(0.4, 0.8, rn2) * smoothstep(0.1, 0.45, y) * edge;
  vec3 rc = r.rgb / max(r.a, 0.001);
  rc = mix(rc, inkWater * 0.6, 0.35);
  c = mix(c, rc, r.a * fade * 0.55 * (1.0 - 0.6 * glint));

float ink = lines(q, z, t, 3.2, uSeed, 0.55, fz);
  c = mix(c, uInk, ink * 0.12 * deep * (1.0 - mist) * edge);
  c = mix(c, uPaper * 1.05, glint * mix(0.45, 0.25, deep));
  c = mix(c, inkWater * 0.75, dip * 0.16);
float side = smoothstep(0.35, 0.95, abs(v.x - 0.5) * 2.0) * smoothstep(0.2, 1.0, y) * edge;
  c = mix(c, inkWater, side * 0.18);

  c = mix(c, uInk, clamp(ringInk, 0.0, 1.0) * 0.26);
  c += (hash(gl_FragCoord.xy * 0.73) - 0.5) * 0.018;
  gl_FragColor = vec4(c, 1.0);
}`,B=e=>{if(e=e.trim(),e[0]==="#"){const a=e.length===4?[...e.slice(1)].map(l=>l+l).join(""):e.slice(1,7);return[0,2,4].map(l=>parseInt(a.slice(l,l+2),16)/255)}return(e.match(/\d+(\.\d+)?/g)||[0,0,0]).slice(0,3).map(a=>+a/255)};function nt({canvas:e,above:a,items:l,line:s,motion:h=!0,squash:m=6}){const t=e.getContext("webgl",{alpha:!1,antialias:!1,premultipliedAlpha:!0});if(!t)return null;const y=(o,i)=>{const r=t.createShader(o);return t.shaderSource(r,i),t.compileShader(r),t.getShaderParameter(r,t.COMPILE_STATUS)||console.error(t.getShaderInfoLog(r)),r},f=t.createProgram();if(t.attachShader(f,y(t.VERTEX_SHADER,it)),t.attachShader(f,y(t.FRAGMENT_SHADER,rt)),t.bindAttribLocation(f,0,"p"),t.linkProgram(f),!t.getProgramParameter(f,t.LINK_STATUS))return null;t.useProgram(f),t.bindBuffer(t.ARRAY_BUFFER,t.createBuffer()),t.bufferData(t.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),t.STATIC_DRAW),t.enableVertexAttribArray(0),t.vertexAttribPointer(0,2,t.FLOAT,!1,0,0);const n=o=>t.getUniformLocation(f,o),k=t.createTexture();t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,k);for(const[o,i]of[[t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE],[t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE],[t.TEXTURE_MIN_FILTER,t.LINEAR],[t.TEXTURE_MAG_FILTER,t.LINEAR]])t.texParameteri(t.TEXTURE_2D,o,i);t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),t.uniform1i(n("uSrc"),0);const b=getComputedStyle(document.documentElement),A=(o,i)=>B(b.getPropertyValue(o).trim()||i);t.uniform3f(n("uPaper"),...A("--paper-sky","rgb(228,228,226)")),t.uniform3f(n("uIndigo"),...B(getComputedStyle(e).getPropertyValue("--water-deep")||"rgb(186,193,208)")),t.uniform3f(n("uInk"),...A("--grey-900","rgb(11,11,12)")),t.uniform3f(n("uFoot"),...B(getComputedStyle(e).getPropertyValue("--water-foot")||"rgb(160,166,180)")),t.uniform1f(n("uSeed"),3.7),t.uniform1f(n("uSquash"),m);const p={wake:n("uWake"),time:n("uTime"),stir:n("uStir"),refl:n("uRefl"),depth:n("uDepth"),asp:n("uAsp"),ring:n("uRing"),h:n("uH")},w=document.createElement("canvas"),c=w.getContext("2d"),C=o=>{const i=getComputedStyle(o),r=parseFloat(i.fontSize);c.font=`${i.fontWeight} ${r}px ${i.fontFamily}`,"letterSpacing"in c&&(c.letterSpacing=i.letterSpacing),c.fillStyle=i.color,c.textBaseline="alphabetic";const S=c.measureText(o.textContent),F=S.fontBoundingBoxAscent,O=S.fontBoundingBoxDescent,X=parseFloat(i.lineHeight)||r,Y=(i.filter.match(/blur\(([\d.]+)px\)/)||[])[1];c.filter=Y?`blur(${Y}px)`:"none",c.globalAlpha=parseFloat(i.opacity)||1;const V=o.querySelectorAll(".water-scene__line");if(V.length)for(const P of V){const $=P.getBoundingClientRect();c.fillText(P.textContent,$.left,$.top+(X-(F+O))/2+F)}else{const P=o.getBoundingClientRect();c.fillText(o.textContent,P.left+parseFloat(i.paddingLeft),P.top+parseFloat(i.paddingTop)+(X-(F+O))/2+F)}c.filter="none",c.globalAlpha=1},W=o=>{const i=o.tagName==="IMG"?o:o.querySelector("img");if(!(i!=null&&i.complete)||!i.naturalWidth)return;const r=i.getBoundingClientRect();c.globalAlpha=parseFloat(getComputedStyle(o).opacity)||1,c.drawImage(i,r.left,r.top,r.width,r.height),c.globalAlpha=1};let d=1;function L(){const o=a.getBoundingClientRect();if(!o.width||!o.height)return;d=j();const i=Math.round(o.width*d),r=Math.round(o.height*d);(w.width!==i||w.height!==r)&&(w.width=i,w.height=r),c.setTransform(d,0,0,d,-o.left*d,-o.top*d),c.clearRect(o.left,o.top,o.width,o.height);for(const S of l())(S.tagName==="IMG"||S.querySelector("img")?W:C)(S);t.bindTexture(t.TEXTURE_2D,k),t.texImage2D(t.TEXTURE_2D,0,t.RGBA,t.RGBA,t.UNSIGNED_BYTE,w)}const g={stir:1,refl:0,rings:[0,1,2].map(()=>({x:.5,r:0,a:0}))},x={x:.5,y:.5,at:-10,s:0};let T=0;(a.closest("section")||e.parentElement).addEventListener("pointermove",o=>{const i=e.getBoundingClientRect();if(o.clientY<i.top||o.pointerType!=="mouse")return;const r=performance.now();r-T<450||(T=r,Object.assign(x,{x:(o.clientX-i.left)/i.width,y:(o.clientY-i.top)/i.height,at:r,s:1}))});let _=!0;function D(){const o=j();e.width=Math.max(1,Math.round(e.clientWidth*o)),e.height=Math.max(1,Math.round(e.clientHeight*o)),t.viewport(0,0,e.width,e.height),t.uniform1f(p.asp,e.clientWidth/e.clientHeight||1),t.uniform1f(p.h,e.height),t.uniform1f(p.depth,e.clientHeight/(s()||1)),_=!0}const N=new Float32Array(12);function I(o){_&&(L(),_=!1),t.uniform1f(p.time,o);const i=(performance.now()-x.at)/1e3;t.uniform4f(p.wake,x.x,x.y,i,i<3.2?x.s*(1-i/3.2):0),t.uniform1f(p.stir,g.stir),t.uniform1f(p.refl,g.refl),g.rings.forEach((r,S)=>N.set([r.x,r.r,r.a,r.y||0],S*4)),t.uniform4fv(p.ring,N),t.drawArrays(t.TRIANGLE_STRIP,0,4)}let E=!1,q=0,z=0;const H=performance.now(),G=()=>{z>0&&(_=!0,z--),I((performance.now()-H)/1e3),q=E?requestAnimationFrame(G):0};return new IntersectionObserver(([o])=>{E=o.isIntersecting&&h,E&&!q&&(q=requestAnimationFrame(G))}).observe(e),new ResizeObserver(()=>{D(),I(E?(performance.now()-H)/1e3:0)}).observe(e),D(),I(0),K.on||tt(()=>{D(),I(E?(performance.now()-H)/1e3:0)}),{state:g,mark(o=2){z=Math.max(z,o),_=!0,E||I(0)}}}R.get("dad")||R.create("dad","0.625,0.05,0,1");R.get("reveal")||R.create("reveal","0.16,1,0.3,1");R.get("melt")||R.create("melt","0.3,0.2,0.35,1");const at="dadSink",pt=new Set(["/portfolio/b2w-llm-platform/","/portfolio/resume-jd-lead-ai/","/portfolio/clarity-cdp/","/portfolio/event-etl-pipelines/","/portfolio/ai-email-support/","/portfolio/uat-cloud-infra/"]),u={fade:.7,glide:.95,rise:.85,riseAt:.55,sink:1.05,sinkAt:1.25,under:.35,go:.45,calm:.6},Q=.66,st=.5;let Z=null;function ct(){const e=document.createElement("div");e.className="sink is-warm",e.setAttribute("aria-hidden","true"),e.innerHTML='<div class="sink__paper"></div><div class="sink__above"><img class="sink__card" alt=""></div><div class="sink__water"><canvas></canvas></div>';const[a,l,s,h]=["paper","above","water","card"].map(t=>e.querySelector(`.sink__${t}`));v.set(h,{autoAlpha:0}),v.set(s,{yPercent:100}),document.body.append(e);const m=nt({canvas:s.querySelector("canvas"),above:l,items:()=>[h],line:()=>innerHeight*Q,motion:!0});return m&&(m.state.refl=1),{stage:e,paper:a,above:l,water:s,twin:h,sea:m}}const lt=()=>Z??(Z=ct());let M=null;addEventListener("pageshow",e=>{if(!e.persisted||!M)return;M.kill(),M=null;const{stage:a,paper:l,above:s,water:h,twin:m}=Z;a.classList.add("is-warm"),v.set(l,{opacity:0}),v.set(s,{clearProps:"overflow"}),v.set(m,{autoAlpha:0,y:0,rotation:0}),v.set(h,{yPercent:100}),v.set(h.querySelector("canvas"),{opacity:1}),J.start()});const U=Math.PI/180;function ft(e){let a=0;for(let f=e;f&&f!==document.body;f=f.parentElement){const n=getComputedStyle(f);if(n.transform&&n.transform!=="none"){const b=new DOMMatrix(n.transform);a+=Math.atan2(b.b,b.a)/U}const k=/^(-?[\d.]+)deg$/.exec(n.rotate||"");k&&(a+=parseFloat(k[1]))}const l=e.naturalWidth&&e.naturalHeight?e.naturalWidth/e.naturalHeight:e.offsetWidth/e.offsetHeight,s=e.getBoundingClientRect(),h=Math.abs(Math.cos(a*U)),m=Math.abs(Math.sin(a*U)),t=s.height/(l*m+h),y=t*l;return{left:s.left+s.width/2-y/2,top:s.top+s.height/2-t/2,width:y,height:t,k:l,deg:a}}function ht(e,a){const l=new URL(e.href,location.href),s=ft(a);J.stop();const{stage:h,paper:m,above:t,water:y,twin:f,sea:n}=lt();h.classList.remove("is-warm"),f.src=a.currentSrc||a.src;const k=innerHeight,b=k*Q,A=k*st,p=A*s.k,w=A*92/1442,c={left:(innerWidth-p)/2,top:b-A+w};v.set(f,{left:s.left,top:s.top,width:s.width,height:s.height,rotation:s.deg,autoAlpha:1});const C=[0,1,2].map(()=>({r:0,a:0})),W=()=>{n&&(C.forEach((g,x)=>Object.assign(n.state.rings[x],{x:.5,r:g.r,a:g.a})),n.mark(2))},d=M=v.timeline({onUpdate:W});d.to(m,{opacity:1,duration:u.fade,ease:"melt"},0).to(f,{...c,width:p,height:A,rotation:0,duration:u.glide,ease:"dad"},0).to(y,{yPercent:0,duration:u.rise,ease:"dad"},u.riseAt).set(t,{overflow:"clip"},u.sinkAt).to(f,{y:A*1.05,duration:u.sink,ease:"power2.in"},u.sinkAt);const L=u.sinkAt+Math.sqrt(u.under/1.05)*u.sink;C.forEach((g,x)=>{const T=L+x*.28;d.fromTo(g,{r:p/innerWidth*.45},{r:p/innerWidth*(2.4+x*.9),duration:2.2,ease:"reveal"},T).fromTo(g,{a:0},{a:.7,duration:.25,ease:"none"},T).to(g,{a:0,duration:1.9,ease:"melt"},T+.25)}),d.to(y.querySelector("canvas"),{opacity:0,duration:u.calm,ease:"sine.inOut"},u.sinkAt+u.sink+u.go-u.calm),d.call(()=>{try{sessionStorage.setItem(at,JSON.stringify({t:Date.now()}))}catch{}location.assign(l.href)},null,u.sinkAt+u.sink+u.go)}export{pt as S,at as a,nt as i,ht as s,lt as w};
