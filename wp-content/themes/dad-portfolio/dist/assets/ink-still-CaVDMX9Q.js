const y=`#version 300 es
precision highp float;
out vec4 o; uniform sampler2D T; uniform vec2 res, isz; uniform float time; uniform int mode;
uniform vec4 box;
uniform vec3 spans[3];
uniform vec3 tassels[3];
uniform vec4 corner;
uniform vec4 P0, P1;
float h(vec2 p){ vec3 p3 = fract(vec3(p.xyx) * 0.1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
float n(vec2 p){ vec2 i = floor(p), f = fract(p), u = f * f * (3.0 - 2.0 * f);
  return mix(mix(h(i), h(i + vec2(1, 0)), u.x), mix(h(i + vec2(0, 1)), h(i + vec2(1, 1)), u.x), u.y); }
float band(float a, float b, float e, float x){ return smoothstep(a - e, a + e, x) * (1.0 - smoothstep(b - e, b + e, x)); }
void main(){
  vec2 q = vec2(gl_FragCoord.x, res.y - gl_FragCoord.y) / res * isz;
  vec2 d = vec2(0.0);
  if (mode == 1) {
float up = clamp((box.w - q.y) / (box.w - box.y), 0.0, 1.0);
    float w = band(box.x - 10.0, box.z + 10.0, 22.0, q.x) * band(box.y, box.w, 14.0, q.y) * up;
    float ph = q.y * 0.045 + time * 1.6;
    d.x = (sin(ph) * 14.0 + (n(vec2(q.y * 0.02 + time * 0.45, 3.0)) - 0.5) * 18.0) * w;
    d.y = (n(vec2(q.x * 0.03, q.y * 0.02 + time * 0.6)) - 0.5) * 3.0 * w;
  } else if (mode == 3) {
float g = 0.5 + 0.5 * sin(time * 1.3) * (0.7 + 0.3 * sin(time * 0.41 + 0.8));
    float r = length(q - corner.xy) / corner.z, w = pow(clamp(1.0 - r, 0.0, 1.0), 2.0) * (1.0 - smoothstep(corner.w - 25.0, corner.w, q.y));
    d = vec2(-6.0, -44.0) * w * g;
  } else if (mode == 2) {
float g = sin(time * 1.1) * 0.6 + sin(time * 0.53 + 1.7) * 0.4;
    vec3 a = spans[0]; vec3 lo = spans[1];
    float u = clamp((q.x - a.x) / (a.y - a.x), 0.0, 1.0), ul = (lo.x - a.x) / (a.y - a.x);
    float prof = u < ul ? sin(1.5708 * u / ul) : sin(1.5708 * (1.0 - u) / (1.0 - ul));
    float yr = a.z + lo.y * prof;
    float inX = smoothstep(a.x - 2.0, a.x + 10.0, q.x) * (1.0 - smoothstep(a.y - 10.0, a.y + 2.0, q.x));
    d.y = prof * inX * band(yr - 18.0, 768.0, 8.0, q.y) * g * 8.0;
    for (int i = 0; i < 3; i++) {
      vec3 t = tassels[i];
      float k = clamp((q.y - t.y) / (t.z - t.y), 0.0, 1.0);
      d.x += band(t.x - 7.0, t.x + 7.0, 3.0, q.x) * band(t.y, t.z + 6.0, 4.0, q.y) * k * (g * 5.0 + sin(time * 2.3 + t.x) * 1.5);
    }
  } else if (mode == 4 || mode == 7) {
vec2 g = vec2(q.x - P0.x, (q.y - P0.y) / P0.w);
    float r = length(g), u = r / P0.z;
    vec2 dir = r > 0.5 ? g / r : vec2(0.0);
    float env = smoothstep(0.12, 0.3, u) * (1.0 - smoothstep(0.75, 1.0, u));
    float still = 1.0 - band(P1.z, P1.w, 14.0, q.x) * (1.0 - smoothstep(P0.y - 10.0, P0.y + 30.0, q.y));
    float wv = sin(r / P1.x * 6.2832 - time * 1.4) * (0.75 + 0.25 * sin(time * 0.37));
    d = vec2(dir.x, dir.y * P0.w) * wv * P1.y * env * still;
  } else if (mode == 5) {
vec2 ax = P0.zw - P0.xy; float L = length(ax); vec2 t = ax / L, nrm = vec2(-t.y, t.x);
    vec2 rel = q - P0.xy; float k = clamp(dot(rel, t) / L, 0.0, 1.0), off = dot(rel, nrm);
    float w = k * k * (1.0 - smoothstep(P1.x * 0.6, P1.x, abs(off))) * smoothstep(-20.0, 30.0, dot(rel, t)) * (1.0 - smoothstep(P1.z - 15.0, P1.z + 15.0, q.y));
    float g = sin(time * 0.9) * 0.7 + sin(time * 0.47 + 1.3) * 0.3;
    d = (nrm * 0.8 + t * 0.25) * g * P1.y * w;
  } else if (mode == 6) {
float side = sign(q.x - P0.x), w = smoothstep(P0.z, P0.w, abs(q.x - P0.x)) * (1.0 - smoothstep(P0.y - 80.0, P0.y + 10.0, q.y));
    w *= 1.0 - band(P1.z, P1.w, 25.0, q.x);
    float g = sin(time * 1.05 + side * 0.7) * 0.7 + sin(time * 0.43 + 2.0) * 0.3;
    d = vec2(1.0, -0.35 * side) * g * P1.x * w * w;
  }
  o = texture(T, (q - d) / isz);
}`;async function P(t,a){await t.decode();const c=+t.getAttribute("width")||t.naturalWidth,x=+t.getAttribute("height")||t.naturalHeight,d=Math.min(devicePixelRatio||1,2),o=document.createElement("canvas");o.className=t.className,o.style.cssText=t.style.cssText,o.setAttribute("aria-hidden","true");for(const r in t.dataset)o.dataset[r]=t.dataset[r];const m=t.getBoundingClientRect().height||t.offsetHeight;o.width=Math.round(m*c/x*d),o.height=Math.round(m*d);const e=o.getContext("webgl2",{premultipliedAlpha:!0,alpha:!0,antialias:!1});if(!e)return null;const u=(r,f)=>{const n=e.createShader(r);return e.shaderSource(n,f),e.compileShader(n),e.getShaderParameter(n,e.COMPILE_STATUS)||console.error(e.getShaderInfoLog(n)),n},s=e.createProgram();e.attachShader(s,u(e.VERTEX_SHADER,`#version 300 es
in vec2 p; void main(){ gl_Position = vec4(p, 0.0, 1.0); }`)),e.attachShader(s,u(e.FRAGMENT_SHADER,y)),e.bindAttribLocation(s,0,"p"),e.linkProgram(s),e.useProgram(s),e.bindBuffer(e.ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,e.createTexture()),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,t),e.generateMipmap(e.TEXTURE_2D),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR_MIPMAP_LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR);for(const r of[e.TEXTURE_WRAP_S,e.TEXTURE_WRAP_T])e.texParameteri(e.TEXTURE_2D,r,e.CLAMP_TO_EDGE);const i=r=>e.getUniformLocation(s,r);e.uniform1i(i("T"),0),e.uniform2f(i("res"),o.width,o.height),e.uniform2f(i("isz"),c,x),e.uniform1i(i("mode"),{steam:1,rope:2,sheet:3,well:4,tip:5,leaves:6,ripple:7}[a.mode]),a.p0&&e.uniform4f(i("P0"),...a.p0),a.p1&&e.uniform4f(i("P1"),...a.p1),a.corner&&e.uniform4f(i("corner"),...a.corner),a.box&&e.uniform4f(i("box"),...a.box),a.spans&&e.uniform3fv(i("spans"),a.spans.flat()),a.tassels&&e.uniform3fv(i("tassels"),a.tassels.flat()),e.viewport(0,0,o.width,o.height);const v=i("time");t.replaceWith(o);let h=!1;new IntersectionObserver(([r])=>{h=r.isIntersecting}).observe(o);const p=r=>{e.uniform1f(v,r),e.clearColor(0,0,0,0),e.clear(e.COLOR_BUFFER_BIT),e.drawArrays(e.TRIANGLE_STRIP,0,4)};p(0);const l={canvas:o,img:t,lost:!1,draw(r,f){h&&f&&!l.lost&&p(r)}};return o.addEventListener("webglcontextlost",()=>{l.lost=!0,t.style.cssText=o.style.cssText,o.replaceWith(t),l.canvas=t},{once:!0}),l}export{P as i};
