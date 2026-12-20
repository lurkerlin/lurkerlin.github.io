import{r as e}from"./rolldown-runtime.BLXQ4ufn.js";import{t}from"./react.DCcXTWyA.js";import{t as n}from"./button.DiS1_5_4.js";import{a as r,c as i,i as a,l as o,n as s,o as c,t as l,u}from"./panel.CBOLcksB.js";import{t as d}from"./DemoShell.Bd1da6iA.js";import{n as f,t as p}from"./animation.B-4aRNHM.js";import{t as m}from"./LabDock.BUuPNODF.js";import{r as h}from"./frames.DuDnupZH.js";import{t as g}from"./jsx-runtime.DeJmsdMv.js";var _=e(t(),1),v={velocityDissipation:.2,densityDissipation:.985,pressureIterations:24,curl:32,splatRadius:.0018,splatForce:6800,autoSplat:0,background:`aurora`,colorSpeed:8,shading:!0,bloom:!0,bloomIntensity:.72,bloomThreshold:.52,dyeResolution:512,simResolution:128,quality:`medium`},y=4,b=1/30,x=`#version 300 es
precision highp float;
layout(location = 0) in vec2 aPosition;
out vec2 vUv;
out vec2 vL;
out vec2 vR;
out vec2 vT;
out vec2 vB;
uniform vec2 texelSize;
void main () {
  vUv = aPosition * 0.5 + 0.5;
  vL = vUv - vec2(texelSize.x, 0.0);
  vR = vUv + vec2(texelSize.x, 0.0);
  vT = vUv + vec2(0.0, texelSize.y);
  vB = vUv - vec2(0.0, texelSize.y);
  gl_Position = vec4(aPosition, 0.0, 1.0);
}`,S={advection:`#version 300 es
precision highp float;
in vec2 vUv;
out vec4 outColor;
uniform sampler2D uVelocity;
uniform sampler2D uSource;
uniform vec2 texelSize;
uniform float dt;
uniform float dissipation;
void main () {
  vec2 coord = vUv - dt * texture(uVelocity, vUv).xy * texelSize;
  vec4 result = texture(uSource, coord);
  float decay = 1.0 + dissipation * dt;
  outColor = result / decay;
}`,divergence:`#version 300 es
precision highp float;
in vec2 vUv;
in vec2 vL;
in vec2 vR;
in vec2 vT;
in vec2 vB;
out vec4 outColor;
uniform sampler2D uVelocity;
void main () {
  float L = texture(uVelocity, vL).x;
  float R = texture(uVelocity, vR).x;
  float T = texture(uVelocity, vT).y;
  float B = texture(uVelocity, vB).y;
  vec2 C = texture(uVelocity, vUv).xy;
  if (vL.x < 0.0) { L = -C.x; }
  if (vR.x > 1.0) { R = -C.x; }
  if (vT.y > 1.0) { T = -C.y; }
  if (vB.y < 0.0) { B = -C.y; }
  outColor = vec4(0.5 * (R - L + T - B), 0.0, 0.0, 1.0);
}`,curl:`#version 300 es
precision highp float;
in vec2 vL;
in vec2 vR;
in vec2 vT;
in vec2 vB;
out vec4 outColor;
uniform sampler2D uVelocity;
void main () {
  float L = texture(uVelocity, vL).y;
  float R = texture(uVelocity, vR).y;
  float T = texture(uVelocity, vT).x;
  float B = texture(uVelocity, vB).x;
  outColor = vec4(0.5 * (R - L - T + B), 0.0, 0.0, 1.0);
}`,vorticity:`#version 300 es
precision highp float;
in vec2 vUv;
in vec2 vL;
in vec2 vR;
in vec2 vT;
in vec2 vB;
out vec4 outColor;
uniform sampler2D uVelocity;
uniform sampler2D uCurl;
uniform float curl;
uniform float dt;
void main () {
  float L = texture(uCurl, vL).x;
  float R = texture(uCurl, vR).x;
  float T = texture(uCurl, vT).x;
  float B = texture(uCurl, vB).x;
  float C = texture(uCurl, vUv).x;

  vec2 force = 0.5 * vec2(abs(T) - abs(B), abs(R) - abs(L));
  force /= length(force) + 0.0001;
  force *= curl * C;
  force.y *= -1.0;

  vec2 velocity = texture(uVelocity, vUv).xy;
  velocity += force * dt;
  velocity = clamp(velocity, vec2(-1000.0), vec2(1000.0));
  outColor = vec4(velocity, 0.0, 1.0);
}`,pressure:`#version 300 es
precision highp float;
in vec2 vUv;
in vec2 vL;
in vec2 vR;
in vec2 vT;
in vec2 vB;
out vec4 outColor;
uniform sampler2D uPressure;
uniform sampler2D uDivergence;
void main () {
  float L = texture(uPressure, vL).x;
  float R = texture(uPressure, vR).x;
  float T = texture(uPressure, vT).x;
  float B = texture(uPressure, vB).x;
  float divergence = texture(uDivergence, vUv).x;
  outColor = vec4((L + R + B + T - divergence) * 0.25, 0.0, 0.0, 1.0);
}`,gradientSubtract:`#version 300 es
precision highp float;
in vec2 vUv;
in vec2 vL;
in vec2 vR;
in vec2 vT;
in vec2 vB;
out vec4 outColor;
uniform sampler2D uPressure;
uniform sampler2D uVelocity;
void main () {
  float L = texture(uPressure, vL).x;
  float R = texture(uPressure, vR).x;
  float T = texture(uPressure, vT).x;
  float B = texture(uPressure, vB).x;
  vec2 velocity = texture(uVelocity, vUv).xy;
  velocity.xy -= vec2(R - L, T - B);
  outColor = vec4(velocity, 0.0, 1.0);
}`,splat:`#version 300 es
precision highp float;
in vec2 vUv;
out vec4 outColor;
uniform sampler2D uTarget;
uniform float aspectRatio;
uniform vec3 color;
uniform vec2 point;
uniform float radius;
void main () {
  vec2 p = vUv - point;
  p.x *= aspectRatio;
  vec3 splat = exp(-dot(p, p) / radius) * color;
  vec3 base = texture(uTarget, vUv).xyz;
  outColor = vec4(base + splat, 1.0);
}`,bloomPrefilter:`#version 300 es
precision highp float;
in vec2 vUv;
out vec4 outColor;
uniform sampler2D uTexture;
uniform float uThreshold;
void main () {
  vec3 c = texture(uTexture, vUv).rgb;
  float brightness = max(c.r, max(c.g, c.b));
  outColor = vec4(c * smoothstep(uThreshold, 1.0, brightness), 1.0);
}`,bloomBlur:`#version 300 es
precision highp float;
in vec2 vUv;
out vec4 outColor;
uniform sampler2D uTexture;
uniform vec2 uTexelSize;
uniform vec2 uDirection;
void main () {
  vec3 sum = texture(uTexture, vUv).rgb * 0.2270270270;
  sum += texture(uTexture, vUv + uDirection * uTexelSize * 1.3846153846).rgb * 0.3162162162;
  sum += texture(uTexture, vUv - uDirection * uTexelSize * 1.3846153846).rgb * 0.3162162162;
  sum += texture(uTexture, vUv + uDirection * uTexelSize * 3.2307692308).rgb * 0.0702702703;
  sum += texture(uTexture, vUv - uDirection * uTexelSize * 3.2307692308).rgb * 0.0702702703;
  outColor = vec4(sum, 1.0);
}`,display:`#version 300 es
precision highp float;
in vec2 vUv;
in vec2 vL;
in vec2 vR;
in vec2 vT;
in vec2 vB;
out vec4 outColor;
uniform sampler2D uTexture;
uniform sampler2D uBloomTexture;
uniform vec3 uBackground;
uniform float uShading;
uniform float uBloomIntensity;
void main () {
  vec3 c = texture(uTexture, vUv).rgb;

  if (uShading > 0.5) {
    vec3 lc = texture(uTexture, vL).rgb;
    vec3 rc = texture(uTexture, vR).rgb;
    vec3 tc = texture(uTexture, vT).rgb;
    vec3 bc = texture(uTexture, vB).rgb;
    float dx = length(rc) - length(lc);
    float dy = length(tc) - length(bc);
    vec3 n = normalize(vec3(dx, dy, 0.35));
    c *= clamp(dot(n, vec3(0.0, 0.0, 1.0)) + 0.7, 0.7, 1.0);
  }

  if (uBloomIntensity > 0.0) {
    c += texture(uBloomTexture, vUv).rgb * uBloomIntensity;
  }

  // A shared knee compresses highlights while preserving the hue of each ribbon.
  float peak = max(max(c.r, c.g), c.b);
  float gain = (1.0 - exp(-1.65 * peak)) / max(peak, 0.00001);
  outColor = vec4(uBackground + (1.0 - uBackground) * c * gain, 1.0);
}`};function C(e,t,n){let r=Math.floor(e*6),i=e*6-r,a=n*(1-t),o=n*(1-i*t),s=n*(1-(1-i)*t);switch(r%6){case 0:return[n,s,a];case 1:return[o,n,a];case 2:return[a,n,s];case 3:return[a,o,n];case 4:return[s,a,n];default:return[n,a,o]}}function w(e){switch(e){case`ember`:return[26/255,7/255,12/255];case`void`:return[2/255,4/255,8/255];case`black`:return[0,0,0];default:return[8/255,12/255,28/255]}}function T(e){let[t,n,r]=C(Math.random(),1,1);return[t*e,n*e,r*e]}function E(e,t){if(e===null)throw Error(`webgl: could not create ${t}`);return e}function D(e,t,n){let r=E(e.createShader(t),`shader`);if(e.shaderSource(r,n),e.compileShader(r),!e.getShaderParameter(r,e.COMPILE_STATUS))throw Error(e.getShaderInfoLog(r)??`shader compile failed`);return r}function O(e,t){let n=E(e.createProgram(),`program`),r=D(e,e.VERTEX_SHADER,x),i=D(e,e.FRAGMENT_SHADER,t);if(e.attachShader(n,r),e.attachShader(n,i),e.deleteShader(r),e.deleteShader(i),e.linkProgram(n),!e.getProgramParameter(n,e.LINK_STATUS))throw Error(e.getProgramInfoLog(n)??`program link failed`);let a=new Map;return{program:n,uniform(t){let r=a.get(t);return r===void 0&&(r=e.getUniformLocation(n,t),a.set(t,r)),r}}}function k(e,t,n,r,i,a,o){e.activeTexture(e.TEXTURE0);let s=E(e.createTexture(),`texture`);e.bindTexture(e.TEXTURE_2D,s),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,o),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,o),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texImage2D(e.TEXTURE_2D,0,r,t,n,0,i,a,null);let c=E(e.createFramebuffer(),`framebuffer`);return e.bindFramebuffer(e.FRAMEBUFFER,c),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,s,0),e.viewport(0,0,t,n),e.clear(e.COLOR_BUFFER_BIT),{texture:s,fbo:c,width:t,height:n,attach(t){return e.activeTexture(e.TEXTURE0+t),e.bindTexture(e.TEXTURE_2D,s),t}}}function A(e,t,n,r,i,a,o){let s=k(e,t,n,r,i,a,o),c=k(e,t,n,r,i,a,o);return{get read(){return s},get write(){return c},swap(){let e=s;s=c,c=e}}}function j(e,t,n){let r=e.getContext(`webgl2`,{alpha:!1,depth:!1,stencil:!1,antialias:!1,preserveDrawingBuffer:!1});if(!r)throw Error(`WebGL2 is not available`);let i=r,a=i.HALF_FLOAT;i.getExtension(`EXT_color_buffer_float`);let o=i.getExtension(`OES_texture_float_linear`)?i.LINEAR:i.NEAREST,s={advection:O(i,S.advection),divergence:O(i,S.divergence),curl:O(i,S.curl),vorticity:O(i,S.vorticity),pressure:O(i,S.pressure),gradient:O(i,S.gradientSubtract),splat:O(i,S.splat),bloomPrefilter:O(i,S.bloomPrefilter),bloomBlur:O(i,S.bloomBlur),display:O(i,S.display)},c=E(i.createBuffer(),`vertex buffer`);i.bindBuffer(i.ARRAY_BUFFER,c),i.bufferData(i.ARRAY_BUFFER,new Float32Array([-1,-1,-1,1,1,1,1,-1]),i.STATIC_DRAW);let l=E(i.createBuffer(),`index buffer`);i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,l),i.bufferData(i.ELEMENT_ARRAY_BUFFER,new Uint16Array([0,1,2,0,2,3]),i.STATIC_DRAW),i.vertexAttribPointer(0,2,i.FLOAT,!1,0,0),i.enableVertexAttribArray(0);let u=t,d=!1,f=0,m=0,g=0,_=T(.15),v=0,x,C,D,j,M,N=[],P=[],F=t=>{let n=e.width/e.height;return n>=1?{width:Math.round(t*n),height:t}:{width:t,height:Math.round(t/n)}};function I(){let e=[x?.read,x?.write,C?.read,C?.write,D?.read,D?.write,j,M,...N,...P];for(let t of e)t&&(i.deleteTexture(t.texture),i.deleteFramebuffer(t.fbo))}function L(){I();let e=F(u.simResolution),t=F(u.dyeResolution);x=A(i,e.width,e.height,i.RG16F,i.RG,a,o),C=A(i,t.width,t.height,i.RGBA16F,i.RGBA,a,o),D=A(i,e.width,e.height,i.R16F,i.RED,a,o),j=k(i,e.width,e.height,i.R16F,i.RED,a,o),M=k(i,e.width,e.height,i.R16F,i.RED,a,o),N=[],P=[];for(let e=1;e<=y;e+=1){let n=Math.max(2,t.width>>e),r=Math.max(2,t.height>>e);N.push(k(i,n,r,i.RGBA16F,i.RGBA,a,o)),P.push(k(i,n,r,i.RGBA16F,i.RGBA,a,o))}}function R(){let t=h(e.clientWidth,e.clientHeight,window.devicePixelRatio),n=Math.max(2,Math.floor(e.clientWidth*t)),r=Math.max(2,Math.floor(e.clientHeight*t));x&&e.width===n&&e.height===r||(e.width=n,e.height=r,L())}function z(t){i.bindFramebuffer(i.FRAMEBUFFER,t?t.fbo:null),i.viewport(0,0,t?t.width:e.width,t?t.height:e.height),i.drawElements(i.TRIANGLES,6,i.UNSIGNED_SHORT,0)}function B(e,t,n,r){i.useProgram(s.bloomBlur.program),i.uniform2f(s.bloomBlur.uniform(`uTexelSize`),1/e.width,1/e.height),i.uniform2f(s.bloomBlur.uniform(`uDirection`),n[0],n[1]),i.uniform1i(s.bloomBlur.uniform(`uTexture`),e.attach(0)),r?(i.enable(i.BLEND),i.blendFunc(i.ONE,i.ONE)):i.disable(i.BLEND),z(t),i.disable(i.BLEND)}function V(){i.useProgram(s.bloomPrefilter.program),i.uniform1i(s.bloomPrefilter.uniform(`uTexture`),C.read.attach(0)),i.uniform1f(s.bloomPrefilter.uniform(`uThreshold`),u.bloomThreshold),i.disable(i.BLEND),z(N[0]);for(let e=1;e<y;e+=1)B(N[e-1],P[e],[1,0],!1),B(P[e],N[e],[0,1],!1);for(let e=3;e>0;--e)B(N[e],P[e],[1,0],!1),B(P[e],N[e-1],[0,1],!0)}function H(e){i.disable(i.BLEND),i.useProgram(s.advection.program),i.uniform2f(s.advection.uniform(`texelSize`),1/x.read.width,1/x.read.height),i.uniform1i(s.advection.uniform(`uVelocity`),x.read.attach(0)),i.uniform1i(s.advection.uniform(`uSource`),x.read.attach(0)),i.uniform1f(s.advection.uniform(`dt`),e),i.uniform1f(s.advection.uniform(`dissipation`),u.velocityDissipation),z(x.write),x.swap(),i.useProgram(s.curl.program),i.uniform2f(s.curl.uniform(`texelSize`),1/x.read.width,1/x.read.height),i.uniform1i(s.curl.uniform(`uVelocity`),x.read.attach(0)),z(M),i.useProgram(s.vorticity.program),i.uniform2f(s.vorticity.uniform(`texelSize`),1/x.read.width,1/x.read.height),i.uniform1i(s.vorticity.uniform(`uVelocity`),x.read.attach(0)),i.uniform1i(s.vorticity.uniform(`uCurl`),M.attach(1)),i.uniform1f(s.vorticity.uniform(`curl`),u.curl),i.uniform1f(s.vorticity.uniform(`dt`),e),z(x.write),x.swap(),i.useProgram(s.divergence.program),i.uniform2f(s.divergence.uniform(`texelSize`),1/x.read.width,1/x.read.height),i.uniform1i(s.divergence.uniform(`uVelocity`),x.read.attach(0)),z(j),i.useProgram(s.pressure.program),i.uniform2f(s.pressure.uniform(`texelSize`),1/x.read.width,1/x.read.height),i.uniform1i(s.pressure.uniform(`uDivergence`),j.attach(0));let t=Math.max(1,Math.round(u.pressureIterations));for(let e=0;e<t;e+=1)i.uniform1i(s.pressure.uniform(`uPressure`),D.read.attach(1)),z(D.write),D.swap();i.useProgram(s.gradient.program),i.uniform2f(s.gradient.uniform(`texelSize`),1/x.read.width,1/x.read.height),i.uniform1i(s.gradient.uniform(`uPressure`),D.read.attach(0)),i.uniform1i(s.gradient.uniform(`uVelocity`),x.read.attach(1)),z(x.write),x.swap(),i.useProgram(s.advection.program),i.uniform2f(s.advection.uniform(`texelSize`),1/C.read.width,1/C.read.height),i.uniform1i(s.advection.uniform(`uVelocity`),x.read.attach(0)),i.uniform1i(s.advection.uniform(`uSource`),C.read.attach(1)),i.uniform1f(s.advection.uniform(`dt`),e),i.uniform1f(s.advection.uniform(`dissipation`),u.densityDissipation),z(C.write),C.swap()}function U(t,n,r,a,o){let c=Math.max(2e-4,u.splatRadius);e.width>e.height&&(c*=e.width/e.height),i.disable(i.BLEND),i.useProgram(s.splat.program),i.uniform1i(s.splat.uniform(`uTarget`),x.read.attach(0)),i.uniform1f(s.splat.uniform(`aspectRatio`),e.width/e.height),i.uniform2f(s.splat.uniform(`point`),t,n),i.uniform3f(s.splat.uniform(`color`),r,a,0),i.uniform1f(s.splat.uniform(`radius`),c),z(x.write),x.swap(),i.uniform1i(s.splat.uniform(`uTarget`),C.read.attach(0)),i.uniform2f(s.splat.uniform(`point`),t,n),i.uniform3f(s.splat.uniform(`color`),o[0],o[1],o[2]),i.uniform1f(s.splat.uniform(`radius`),c*2.2),z(C.write),C.swap(),d&&Q.request()}function W(e){for(let t=0;t<e;t+=1)U(.2+Math.random()*.6,.2+Math.random()*.6,1e3*(Math.random()-.5),1e3*(Math.random()-.5),T(1.5))}let G={x:.5,y:.5,has:!1,down:!1};function K(t){let n=e.getBoundingClientRect(),r=(t.clientX-n.left)/n.width,i=1-(t.clientY-n.top)/n.height;if(!G.has){G={x:r,y:i,has:!0,down:G.down};return}let a=r-G.x,o=i-G.y,s=G.down;G={x:r,y:i,has:!0,down:s},s&&(Math.abs(a)<1e-6&&Math.abs(o)<1e-6||U(r,i,a*u.splatForce,o*u.splatForce,_))}let q=t=>{let n=e.getBoundingClientRect(),r=(t.clientX-n.left)/n.width,i=1-(t.clientY-n.top)/n.height;e.setPointerCapture(t.pointerId),G={x:r,y:i,has:!0,down:!0},U(r,i,10*(Math.random()-.5),30*(Math.random()-.5),T(1.5))},J=()=>{G={...G,down:!1}},Y=()=>{G={...G,has:!1,down:!1}};e.addEventListener(`pointerdown`,q),e.addEventListener(`pointermove`,K),e.addEventListener(`pointerup`,J),e.addEventListener(`pointercancel`,J),e.addEventListener(`pointerleave`,Y);let X=new ResizeObserver(()=>{R(),Q.request()});function Z(e){let t=Math.min(b,e);if(!d&&t>0){let e=performance.now();f++,e-m>=1e3&&(n?.(Math.round(f*1e3/(e-m))),f=0,m=e),u.colorSpeed>0&&(v+=t*u.colorSpeed,v>=1&&(v-=Math.floor(v),_=T(.15))),H(t),u.autoSplat>0&&(g+=t,g>u.autoSplat&&(g=0,W(1)))}u.bloom&&V(),i.useProgram(s.display.program),i.uniform2f(s.display.uniform(`texelSize`),1/C.read.width,1/C.read.height),i.uniform1i(s.display.uniform(`uTexture`),C.read.attach(0)),i.uniform1i(s.display.uniform(`uBloomTexture`),N[0].attach(1)),i.uniform1f(s.display.uniform(`uShading`),+!!u.shading),i.uniform1f(s.display.uniform(`uBloomIntensity`),u.bloom?u.bloomIntensity:0);let[r,a,o]=w(u.background);return i.uniform3f(s.display.uniform(`uBackground`),r,a,o),z(null),!d}R(),X.observe(e);let Q=p(e,Z,()=>{G.has=G.down=!1,m=performance.now(),f=0});for(let e=0;e<9;e++){let t=e*Math.PI*2/9,n=e%4==0?[1.2,.34,.08]:e%2?[.03,.74,1.14]:[.24,.13,1.15];U(.5+.21*Math.cos(t),.5+.25*Math.sin(t),-510*Math.sin(t),420*Math.cos(t),n)}return{splat:W,singleStep(){d=!0,H(1/60),Q.request()},setSettings(e){let t=e.dyeResolution!==u.dyeResolution||e.simResolution!==u.simResolution;u=e,t&&L(),Q.request()},setPaused(e){d=e,f=0,m=performance.now(),Q.request()},destroy(){Q.dispose(),X.disconnect(),e.removeEventListener(`pointerdown`,q),e.removeEventListener(`pointermove`,K),e.removeEventListener(`pointerup`,J),e.removeEventListener(`pointercancel`,J),e.removeEventListener(`pointerleave`,Y),I(),i.deleteBuffer(c),i.deleteBuffer(l);for(let e of Object.values(s))i.deleteProgram(e.program)}}}var M=g(),N=[{value:`aurora`,label:`极光`},{value:`ember`,label:`余烬`},{value:`void`,label:`虚空`},{value:`black`,label:`纯黑`}],P=[{value:`1024`,label:`1024 · 清晰`},{value:`512`,label:`512 · 省电`}],F=[{value:`256`,label:`256`},{value:`128`,label:`128`},{value:`64`,label:`64`},{value:`32`,label:`32`}],I={"very low":{simResolution:32,dyeResolution:512,label:`极低`},low:{simResolution:64,dyeResolution:512,label:`低`},medium:{simResolution:128,dyeResolution:512,label:`中`},high:{simResolution:256,dyeResolution:1024,label:`高`}},L=Object.entries(I).map(([e,t])=>({value:e,label:t.label}));function R(){let e=(0,_.useRef)(null),t=(0,_.useRef)(null),[p,h]=(0,_.useState)(v),[g,y]=(0,_.useState)(()=>typeof window<`u`&&window.matchMedia(`(prefers-reduced-motion: reduce)`).matches),[b,x]=(0,_.useState)(null),[S,C]=(0,_.useState)(60),w=(0,_.useEffectEvent)(e=>{let t=j(e,p,C);return t.setPaused(g),t});(0,_.useEffect)(()=>{let n=e.current;if(n)return f(n,()=>{let e;x(null);try{e=w(n)}catch(e){x(e instanceof Error?e.message:`无法初始化 WebGL2`);return}return t.current=e,()=>{t.current=null,e.destroy()}})},[]),(0,_.useEffect)(()=>{t.current?.setSettings(p)},[p]),(0,_.useEffect)(()=>{t.current?.setPaused(g)},[g]);let T=(0,_.useCallback)((e,t)=>{h(n=>({...n,[e]:t}))},[]);function E(){y(!0),t.current?.singleStep()}return(0,M.jsx)(d,{label:`参数`,overlay:(0,M.jsxs)(m,{label:`染料控制`,caption:b||`拖动注入颜色，观察涡流如何卷起色带`,children:[(0,M.jsx)(n,{primary:!0,onClick:()=>t.current?.splat(10),children:`注入染料`}),(0,M.jsx)(n,{active:g,onClick:()=>y(e=>!e),children:g?`继续`:`暂停`}),(0,M.jsx)(n,{onClick:E,children:`单步`})]}),panel:(0,M.jsxs)(M.Fragment,{children:[(0,M.jsxs)(s,{children:[(0,M.jsx)(l,{primary:!0,onClick:()=>t.current?.splat(10),children:`注入染料`}),(0,M.jsx)(l,{active:g,onClick:()=>y(e=>!e),children:g?`已暂停`:`暂停`}),(0,M.jsx)(l,{onClick:E,children:`单步`}),(0,M.jsx)(l,{onClick:()=>h(v),children:`重置`})]}),(0,M.jsxs)(a,{title:`流体`,children:[(0,M.jsx)(o,{label:`速度耗散`,hint:`速度场的衰减。调低，涡流会保留更久`,min:0,max:2,step:.01,value:p.velocityDissipation,onChange:e=>T(`velocityDissipation`,e)}),(0,M.jsx)(o,{label:`染料耗散`,hint:`颜色消失的快慢；调高画面会更快回到黑`,min:0,max:3,step:.001,value:p.densityDissipation,format:e=>e.toFixed(3),onChange:e=>T(`densityDissipation`,e)}),(0,M.jsx)(o,{label:`涡度约束`,hint:`把平流抹掉的小旋涡推回来，是画面「有筋」的来源`,min:0,max:80,step:1,value:p.curl,onChange:e=>T(`curl`,e)}),(0,M.jsx)(o,{label:`压力迭代`,hint:`Jacobi 迭代次数：越多越接近无散度，代价是每帧的 pass 数`,min:1,max:40,step:1,value:p.pressureIterations,onChange:e=>T(`pressureIterations`,e)})]}),(0,M.jsxs)(a,{title:`输入`,defaultOpen:!1,children:[(0,M.jsx)(o,{label:`注入半径`,hint:`高斯 splat 的宽度`,min:4e-4,max:.006,step:1e-4,value:p.splatRadius,format:e=>e.toFixed(4),onChange:e=>T(`splatRadius`,e)}),(0,M.jsx)(o,{label:`注入力度`,hint:`一次指针移动给流体的冲量`,min:500,max:12e3,step:100,value:p.splatForce,format:e=>String(Math.round(e)),onChange:e=>T(`splatForce`,e)}),(0,M.jsx)(o,{label:`自动注色间隔`,hint:`0 关闭；否则闲置时每 N 秒自动喷一次`,min:0,max:10,step:.1,value:p.autoSplat,format:e=>e===0?`关`:`${e.toFixed(1)}s`,onChange:e=>T(`autoSplat`,e)})]}),(0,M.jsxs)(a,{title:`显示`,defaultOpen:!1,children:[(0,M.jsx)(i,{label:`背景`,hint:`原版的三种底色；染料本身始终是彩色循环`,value:p.background,options:N,onChange:e=>T(`background`,e)}),(0,M.jsx)(o,{label:`颜色循环速度`,hint:`原版 COLOR_UPDATE_SPEED = 8；0 固定当前颜色`,min:0,max:20,step:.5,value:p.colorSpeed,onChange:e=>T(`colorSpeed`,e)}),(0,M.jsx)(u,{label:`体积着色`,hint:`用染料自身的梯度求法线，烟会看起来有厚度`,checked:p.shading,onChange:e=>T(`shading`,e)}),(0,M.jsx)(u,{label:`泛光`,hint:`亮部溢出的辉光，模拟相机的眩光`,checked:p.bloom,onChange:e=>T(`bloom`,e)}),(0,M.jsx)(o,{label:`泛光强度`,hint:`辉光叠加的比例`,min:0,max:2,step:.05,value:p.bloomIntensity,onChange:e=>T(`bloomIntensity`,e)}),(0,M.jsx)(o,{label:`泛光阈值`,hint:`多亮才算亮部；调低，更多区域会发光`,min:0,max:1,step:.01,value:p.bloomThreshold,onChange:e=>T(`bloomThreshold`,e)})]}),(0,M.jsxs)(a,{title:`质量`,defaultOpen:!1,children:[(0,M.jsx)(i,{label:`质量`,hint:`同时设定流速网格与染料分辨率`,value:p.quality,options:L,onChange:e=>{let t=I[e];h(n=>({...n,quality:e,simResolution:t.simResolution,dyeResolution:t.dyeResolution}))}}),(0,M.jsx)(i,{label:`模拟分辨率`,hint:`速度与压力场的网格宽度。越大越细腻，GPU 开销按面积增长`,value:String(p.simResolution),options:F,onChange:e=>T(`simResolution`,Number(e))}),(0,M.jsx)(i,{label:`染料分辨率`,hint:`染料纹理的宽度。1024 保留更细的色带，512 更省电`,value:String(p.dyeResolution),options:P,onChange:e=>T(`dyeResolution`,e===`512`?512:1024)})]}),(0,M.jsxs)(a,{title:`状态`,defaultOpen:!1,children:[(0,M.jsx)(c,{label:`帧率`,value:g?`已暂停`:`${S} fps`}),(0,M.jsx)(c,{label:`速度网格`,value:`${p.simResolution} · RG16F`}),(0,M.jsx)(c,{label:`染料网格`,value:`${p.dyeResolution} · RGBA16F`}),b&&(0,M.jsx)(`p`,{className:`field-hint`,children:b})]}),(0,M.jsxs)(a,{title:`参考实现`,defaultOpen:!1,children:[(0,M.jsx)(r,{href:`/labs/fluid-original/index.html`,external:!0,children:`打开原版 WebGL Fluid ↗`}),(0,M.jsx)(`p`,{className:`field-hint`,children:`Pavel Dobryakov, 2017, MIT。那一版有太阳光束与更密的染料。`})]})]}),children:(0,M.jsx)(`canvas`,{className:`demo-fill`,ref:e,"aria-label":`GPU 流体：移动或拖动指针注入染料`})})}export{R as default};