import{r as e}from"./rolldown-runtime.BLXQ4ufn.js";import{t}from"./react.DCcXTWyA.js";import{t as n}from"./button.DiS1_5_4.js";import{i as r,l as i,s as a,u as o}from"./panel.CBOLcksB.js";import{t as s}from"./range.BMd6vYq8.js";import{n as c,r as l,t as u}from"./movie.BIwDGguo.js";import{t as d}from"./DemoShell.Bd1da6iA.js";import{t as f}from"./LabDock.BUuPNODF.js";import{$t as p,At as m,C as h,Ct as g,F as _,It as v,Nt as y,Q as b,Yt as x,Zt as S,lt as C,m as w,p as T,r as E,tn as D}from"./three.module.D9d03oeT.js";import{t as O}from"./animation.B-4aRNHM.js";import{t as k}from"./frames.DuDnupZH.js";import{a as A,c as j,d as M,f as N,i as P,l as F,m as I,n as L,o as R,p as ee,r as z,s as B,t as te,u as ne}from"./weather.BAso_JQW.js";import{t as V}from"./jsx-runtime.DeJmsdMv.js";var H=e(t(),1);function U(e){return e.lineCap=`round`,{fill:(t,n)=>{e.fillStyle=t,e.fill(new Path2D(n))},stroke:(t,n,r)=>{e.strokeStyle=t,e.lineWidth=n,e.stroke(new Path2D(r))}}}function W(e){let{fill:t,stroke:n}=U(e);t(`#30411499`,`M-79 0Q-81-11-9-10Q51-10 62-1Q34 10-61 5Z`),t(`#c27332`,`M-41-6C-51-39-8-48 19-28Q37-13 21-3Q10 3-31 1Z`),t(`#ffca78`,`M-42-14C-42-36-10-47 14-31Q-11-33-17-11Q-31-2-42-14Z`),t(`#b35e27`,`M-26-33Q-30-24-23-18Q-24-28-18-36ZM-14-37Q-20-29-13-23Q-11-33-6-37ZM0-37Q-5-29 0-25L8-34Z`),t(`#fff4dd`,`M-22-10Q-11-27 0-23Q15-20 25-14L40-9Q50-8 46-4Q33-1 19-2Q-14 4-22-10Z`),n(`#ad652f`,11,`M-39-19C-47-1-26 1-11-7Q-2-11 5-6`),n(`#ed9b41`,7,`M-42-22C-54 1-28-4-14-10Q-4-14 3-8`),n(`#fff1da`,9,`M-10-10Q-4-12 4-8`),n(`#8f4d23`,4,`M-34-11L-31-2M-24-12L-21-4`)}function G(e,t,n){let{fill:r,stroke:i}=U(e),a=t?.lift??0,o=t?.turn??0,s=t?.ears??0;if(a>0){e.save(),e.globalAlpha=Math.min(1,a*4);let t=-31-a*9;r(`#c27332`,`M-6-24Q0 ${t} 17 ${t}L31-29Q30-15 40-9Q19-4 7-12Z`),r(`#fff4dd`,`M4-13Q13-19 16-29L30-30Q29-14 42-9Q28-3 17-6Z`),e.restore()}e.translate(23+3*o,-26-13*a),e.rotate(-o*.1),e.translate(-23,26);let c=2-9*s,l=42+9*s,u=-51+10*s;if(r(`#ffdd9c`,`M2-32L${c} ${u}L16-42Q22-45 30-43L${l} ${u}L42-34Q52-9 25-8Q-3-7 2-32`),r(`#df8841`,`M2-33L${c+2} ${u+3}L16-40Q36-43 ${l-1} ${u+3}L41-33Q50-11 25-10Q-1-8 2-33Z`),r(`#a7532a`,`M5-35L${c+3} ${u+6}L13-39ZM34-40L${l-2} ${u+5}L39-36ZM16-41L20-32L21-42ZM24-42L25-33L29-42Z`),r(`#fff5df`,`M1-24Q3-14 14-15Q23-27 25-29Q28-19 32-18L44-23Q42-10 26-9Q5-9 1-24Z`),i(`#5c3125`,1.7,`M24-20Q25-17 27-20`),i(`#fff1d6`,.85,`M36-20L52-23M36-18L50-15M13-19L-6-21M13-17L-4-14`),t)for(let[r,i,a]of q)e.save(),e.translate(r+.8*o,i-.8*t.eyes),e.scale(a,1+.2*t.eyes),J(e,t.eyes,.78,a,n,o),e.restore()}function K(e,t,n){let r=Math.floor(e-15*n),i=Math.floor(t-77*n),a=document.createElement(`canvas`);a.width=Math.ceil(e+64*n)-r,a.height=Math.ceil(t+3*n)-i;let o=a.getContext(`2d`);if(!o)throw Error(`猫咪画布不可用`);let s,c=c=>s===c||s&&c&&s.lift===c.lift&&s.turn===c.turn&&s.ears===c.ears&&s.eyes===c.eyes?!1:(s=c,o.clearRect(0,0,a.width,a.height),o.save(),o.translate(e-r,t-i),o.scale(n,n),G(o,c,n),o.restore(),!0);return c(null),{canvas:a,left:r,top:i,update:c}}var q=[[15.5,-26,1],[34,-26.5,-1]];function J(e,t,n,r,i,a=0){let o=3.2-7*t,s=3.2+.35*t,c=new Path2D;if(c.moveTo(-4.6,-.3),c.bezierCurveTo(-2.9,o,2.9,o,4.4,.3),e.lineCap=`round`,e.strokeStyle=`#4c2c22`,t>0){let t=new Path2D(c);t.bezierCurveTo(2.9,s,-2.9,s,-4.6,-.3),t.closePath();let o=e.createLinearGradient(0,-2.6,0,2.6);o.addColorStop(0,`#426853`),o.addColorStop(.55,`#a8d295`),o.addColorStop(1,`#e4dd95`),e.fillStyle=o,e.fill(t),e.lineWidth=.75,e.stroke(t),e.save(),e.clip(t),e.translate(a*r,0);let l=Math.max(.92,Math.min(1.8,.65/i)),u=(l+(3-l)*n)*4/3,d=1+1.9*n;e.fillStyle=`#211d16`,e.beginPath(),e.moveTo(0,-3),e.bezierCurveTo(u,-d,u,d,0,3),e.bezierCurveTo(-u,d,-u,-d,0,-3),e.fill(),e.fillStyle=`#fffae0`,e.beginPath(),e.arc(-r,-.7,Math.min(.62,i),0,2*Math.PI),e.fill(),e.restore()}e.lineWidth=1.7-.5*t,e.stroke(c)}function re(e,t,n){let r=document.createElement(`canvas`),i=Math.floor(e+8*n),a=Math.floor(t-33*n),o=Math.ceil(e+42*n)-i,s=Math.ceil(t-19*n)-a,c=n<1?4:2;r.width=o*13,r.height=s*9;let l=document.createElement(`canvas`);l.width=r.width*c,l.height=r.height*c;let u=l.getContext(`2d`);if(!u)throw Error(`猫眼画布不可用`);u.scale(c,c);for(let r=0;r<9;r++){let c=r/8;for(let l=0;l<13;l++){let d=l/12;for(let[f,p,m]of q){u.save();let h=e-i+f*n,g=n<.62?Math.floor(h)+.5:h;u.translate(l*o+g,r*s+t-a+p*n),u.scale(m*n,n),J(u,d,c,m,n),u.restore()}}}let d=r.getContext(`2d`);if(!d)throw Error(`猫眼画布不可用`);return d.imageSmoothingQuality=`high`,d.drawImage(l,0,0,r.width,r.height),{atlas:r,left:i,top:a,width:o,height:s,back:e-18*n}}function ie(e,t){let n=document.createElement(`canvas`);n.width=e,n.height=t;let r=n.getContext(`2d`);if(!r)throw Error(`草坡画布不可用`);let i=r,a=M(632),o=e=>.791-.043*Math.cos(4.3*e-.73)+.012*Math.sin(9*e),s=Math.min(e/920,t/615),c=e<t?.24:.25,l=e*c,u=t*o(c)+s*11,d=Math.min(t*.0012,e*.0023);function f(n,r,a,o){let s=i.createLinearGradient(0,t*o,0,t*(o+.21));s.addColorStop(0,r),s.addColorStop(1,a),i.fillStyle=s,i.beginPath(),i.moveTo(0,t);for(let r=0;r<=e;r++)i.lineTo(r,t*n(r/e));i.lineTo(e,t),i.fill()}let p=e=>Math.sin(52*e)*.004+Math.sin(123*e)*.002+Math.sin(213*e)*.001+a()*.003;f(e=>.705-.032*Math.sin(11*e+1.2)-.019*Math.cos(21*e)+p(e),`#87abc7`,`#dfeced`,.66),f(e=>.739-.042*Math.cos(8*e-.5)-.016*Math.sin(16*e)+p(e),`#5486a1`,`#c1d9cf`,.68),f(e=>.78-.05*Math.sin(7*e+2.6)+.012*Math.sin(19*e)+p(e)*.55,`#4a8177`,`#abcc91`,.72),f(e=>.812-.055*Math.cos(6*e)+.008*Math.cos(15*e),`#93b862`,`#47733c`,.748),f(o,`#c7d96a`,`#527b29`,.747);let m=[`#638022`,`#ccd966`,`#acc849`,`#ebec82`,`#638d41`,`#8daf38`,`#709c37`,`#dfdc62`];for(let n=0;n<76;n++){n===7&&(i.save(),i.globalAlpha=1,i.translate(l,u),i.scale(d,d),W(i),i.restore());let r=n/75;for(let l=0;l<e/(2.5+r*3);l++){let l=a(),u=l*e,d=t*(o(l)+r*.3+a()*.013),f=(2+a()*10)*(.58+r*2.5)*Math.max(s,.55),p=(.62-a()*.9+Math.sin(36*l+r*5)*.35)*f,h=u+p;i.globalAlpha=.26+a()*.69,i.fillStyle=m[Math.floor(a()*m.length)],i.beginPath(),i.moveTo(u,d),i.quadraticCurveTo(u+p*.23,d-f*.63,h,d-f),i.lineTo(u+Math.max(1.25,f*.25),d),i.fill(),a()<.016&&(Math.abs(l-c)>.064||n>13)&&(i.globalAlpha=1,i.fillStyle=a()<.68?`#fffce9`:`#fbca38`,i.beginPath(),i.ellipse(h,d-f,f*.21,f*.13,-.23,0,2*Math.PI),i.fill())}}return{canvas:n,eyes:re(l,u,d),head:K(l,u,d)}}var ae=`uniform sampler2D sky;
uniform sampler2D ground;
uniform sampler2D eyeAtlas;
uniform sampler2D exposure;
uniform vec4 eyeRect;
uniform float backX;
uniform float daylight;
uniform float response;
uniform float blink;
uniform vec2 sun;
uniform vec2 resolution;
uniform float aspect;
uniform float height;
uniform float dusk;
uniform float night;
uniform float storm;
uniform float lightning;
uniform vec2 strike;
uniform sampler2D boltMap;
uniform float bolt;
uniform float gust;
uniform sampler2D headMap;
uniform vec4 headRect;
uniform bool reacting;
uniform float elapsed;
uniform float breeze;
varying vec2 point;

float random(vec2 coord) {
  vec3 seed = fract(vec3(coord.xyx) * 0.1031);
  seed += dot(seed, seed.yzx + 33.33);
  return fract((seed.x + seed.y) * seed.z);
}
float stars(vec2 cell) {
  vec2 tile = floor(cell);
  float seed = random(tile);
  vec2 centre = vec2(0.25 + 0.5 * random(tile+1.9), 0.25 + 0.5 * random(tile+3.1));
  float radius = length(fract(cell) - centre);
  return step(0.81, seed) * exp(-radius * 45.0) * (1.2 + 0.6 * sin(elapsed + seed * 450.0));
}
float groundLight(vec2 position, out float distance, out float back) {
  distance = smoothstep(0.0, 0.29, position.y);
  back = smoothstep(0.239, 0.308, position.y);
  vec2 coord = vec2(position.x + (sun.x - 0.5) * 0.14, 0.82 - 0.285 * distance);
  coord.x = mix(coord.x, sun.x, 0.18 * back);
  float transmission = texture2D(sky, coord).a * 0.36;
  vec2 offset = vec2(0.019 / aspect, 0.014);
  transmission += 0.16 * texture2D(sky, coord + offset).a;
  transmission += 0.16 * texture2D(sky, coord - offset).a;
  transmission += 0.16 * texture2D(sky, coord + vec2(offset.x, -offset.y)).a;
  transmission += 0.16 * texture2D(sky, coord - vec2(offset.x, -offset.y)).a;
  return transmission;
}
#ifdef CAT_LIGHT
void main() {
  vec2 face = (eyeRect.xy + eyeRect.zw * 0.5) / resolution;
  float distance, back;
  float headLight = groundLight(face, distance, back);
  float bodyLight = groundLight(vec2(backX, face.y), distance, back);
  float light = mix(headLight, bodyLight, 0.55) * daylight;
  float faceLight = mix(headLight, bodyLight, 0.25) * daylight * (1.0 - 0.65 * dusk);
  vec2 previous = texelFetch(exposure, ivec2(0), 0).rg;
  vec2 target = vec2(smoothstep(0.1, 0.56, light), 1.0 - smoothstep(0.06, 0.64, faceLight));
  float lidRate = target.x < previous.x ? 1.0 - sqrt(1.0 - response) : response;
  vec2 state = mix(previous, target, vec2(lidRate, response));
  state = mix(state, target, lessThan(abs(target - previous), vec2(0.065)));
  gl_FragColor = vec4(state, 0.0, 1.0);
}
#else
void main() {
  vec4 layer = texture2D(sky, point);
  vec3 color = layer.rgb;
  vec2 delta = (point - sun) * vec2(aspect, 1.0);
  float angle = length(delta);
  vec3 disk = mix(vec3(1.0, 1.0, 0.97), vec3(1.0, 0.924, 0.69), dusk);
  disk = mix(disk, vec3(0.96, 0.98, 1.0), night);
  float radius = mix(0.024, 0.031, dusk) * min(1.0, 0.72 + aspect * 0.28);
  float edge = 1.0 / resolution.y;
  float visible = 1.0 - smoothstep(radius - edge, radius + edge, angle);
  float halo = exp(-abs(angle - radius) * 32.0);
  color += disk * halo * layer.a * (0.045 + 0.125 * dusk);
  color = mix(color, disk, visible * pow(layer.a, 0.68) * (1.0 - 0.82 * storm));
  color += vec3(0.93, 0.966, 1.0) * stars(point * vec2(aspect, 1.0) * 24.0) * night * layer.a * smoothstep(0.31, 0.94, point.y);
  float shafts = 0.0;
  if (point.y < sun.y && point.y < 0.7 && height < 0.45 && night < 1.0 && storm < 1.0) {
    float glow = 0.0;
    float jitter = random(gl_FragCoord.xy);
    for (int index = 0; index < 18; ++index) {
      vec2 samplePoint = mix(point, sun, (float(index) + jitter) * 0.042);
      glow += texture2D(sky, samplePoint).a;
    }
    float veil = smoothstep(0.0, 0.18, sun.y - point.y) * (1.0 - smoothstep(0.34, 0.70, point.y));
    veil *= (1.0 - smoothstep(0.0, 0.45, height)) * (1.0 - night) * (1.0 - storm);
    shafts = glow * 0.014 * veil * exp(-angle * 1.65);
    color += shafts * vec3(1.0, 0.895, 0.69);
  }
  vec2 surface = point + vec2(0.0, height * 0.95);
  float glow = 0.0;
  if (lightning > 0.001) {
    vec2 offset = (surface - strike) * vec2(aspect, 0.68);
    glow = lightning * exp(-dot(offset, offset) * 14.0);
    color += vec3(0.31, 0.35, 0.6) * glow;
    if (bolt > 0.004) {
      float filament = textureLod(boltMap, surface, 0.0).a;
      color += vec3(0.56, 0.7, 1.0) * filament * bolt * 2.3;
    }
  }
  float brush = 1.0 - smoothstep(0.015, 0.209, surface.y);
  if (brush > 0.0) {
    float phase = point.x * aspect * 13.5 + surface.y * 24.0 - breeze;
    float sway = sin(phase) + 0.43 * sin(2.3 * phase + surface.y * 61.0);
    surface.x += 0.0023 * brush * (sway - gust * (2.2 + 1.25 * sin(phase * 0.64))) / aspect;
  }
  vec4 field = textureLod(ground, surface, 0.0);
  vec2 local = (surface * resolution - headRect.xy) / headRect.zw;
  if (all(greaterThanEqual(local, vec2(0.0))) && all(lessThan(local, vec2(1.0)))) {
    vec4 head = textureLod(headMap, local, 0.0);
    float behind = field.a * (1.0 - head.a);
    field.a = head.a + behind;
    field.rgb = (head.rgb * head.a + field.rgb * behind) / max(field.a, 0.0001);
  }
  if (field.a > 0.0) {
    vec2 face = (surface * resolution - eyeRect.xy) / eyeRect.zw;
    if (!reacting && all(greaterThanEqual(face, vec2(0.0))) && all(lessThan(face, vec2(1.0)))) {
      vec2 state = texelFetch(exposure, ivec2(0), 0).rg;
      vec2 frames = vec2(textureSize(eyeAtlas, 0)) / eyeRect.zw;
      vec2 frame = floor(vec2(state.x * blink, 1.0 - state.y) * (frames - 1.0) + 0.5);
      vec4 eyes = textureLod(eyeAtlas, (frame + face) / frames, 0.0);
      field.rgb = mix(field.rgb, eyes.rgb, eyes.a);
    }
    float distance, back;
    float illumination = groundLight(vec2(point.x, surface.y), distance, back);
    vec3 tint = mix(vec3(1.0), vec3(1.02, 0.6, 0.46), dusk);
    tint = mix(tint, vec3(0.193, 0.282, 0.52), night);
    tint = mix(tint, vec3(0.44, 0.555, 0.689) * (1.0 - night * 0.57), storm);
    float meadow = smoothstep(-0.04, 0.145, field.g - field.b);
    vec3 grass = mix(field.rgb * vec3(0.53, 0.66, 0.80), field.rgb * vec3(1.12, 1.06, 0.97), illumination);
    grass = mix(grass, field.rgb, max(back, (1.0 - meadow) * distance * 0.72));
    grass *= tint;
    grass += vec3(0.52,0.21,0.14) * dusk * distance * (1.0 - night) * 0.31;
    grass += shafts * vec3(1.0, 0.82, 0.52) * distance * 0.92;
    grass += 0.28 * vec3(1.0, 0.49, 0.19) * dusk * exp(-angle * 5.2) * distance;
    grass += vec3(0.56, 0.69, 1.0) * (0.32 * glow + lightning * 0.09) * (0.53 + field.g);
    color = mix(color, grass, field.a);
  }
  float grain = (random(gl_FragCoord.xy) - 0.5) * (0.006 + 0.003 * night);
  gl_FragColor = vec4(color + grain, 1.0);
}
#endif
`;function Y(e,t){let n=M(t.seed),{width:r,height:i}=e.canvas,a=Math.min(i,r*1.4),o=r*t.x,s=i*(1-t.y),c=Math.min(1,r/i*1.32);function l(e){let t=(e-o)*c,n=(t<0?o:r-o)-r*.035;return o+n*Math.tanh(t/n)}let u=[];function d(e,t,r,i,a){let o=new Path2D,s=Math.hypot(r,i),c=a===0?84:a===1?32:13,f=n()*Math.PI*2,p=0;o.moveTo(l(e),t);for(let u=1;u<=c;u++){let m=u/c;p=p*.85+(n()-.5)*.055;let h=Math.sin(m*12+f)*Math.sin(m*Math.PI)*.065,g=e+r*m+(p+h)*s,_=t+i*m+s*(n()-.5)*.019;if(o.lineTo(l(g),_),a<2&&m<.81&&n()<.093){let e=(.12+n()*.32)*s;d(g,_,(n()>.5?1:-1)*e*(.35+n()),e*(.25+n()),a+1)}}u.push({path:o,weight:[1,.48,.23][a]})}d(o,s,(n()-.5)*a*.22,i*.79-s,0),e.clearRect(0,0,r,i),e.save(),e.lineCap=e.lineJoin=`round`,e.globalCompositeOperation=`lighter`,e.strokeStyle=e.shadowColor=`white`;for(let[t,n,r]of[[4.4,15,.13],[2.7,4.2,.26],[1.22,0,1]]){e.shadowBlur=n*a/720;for(let{path:n,weight:i}of u)e.globalAlpha=r*Math.sqrt(i),e.lineWidth=Math.max(.38,t*i*a/720),e.stroke(n)}e.globalCompositeOperation=`destination-in`,e.globalAlpha=1;let f=e.createLinearGradient(0,s,0,i*.8);f.addColorStop(0,`transparent`),f.addColorStop(.26,`white`),f.addColorStop(1,`white`),e.fillStyle=f,e.fillRect(0,0,r,i),e.restore()}function oe(){let e=document.createElement(`canvas`),t=e.getContext(`2d`),n=null;return{canvas:e,resized:!1,draw(r,i){if(!t||!r.strike||r.bolt<.004)return!1;let a=Math.max(2,Math.round(Math.min(1600,960*i))),o=Math.max(2,Math.round(a/i));return this.resized=a!==e.width||o!==e.height,n===r.strike&&!this.resized?!1:(this.resized&&(e.width=a,e.height=o),n=r.strike,Y(t,r.strike),!0)}}}var X=(e,t,n)=>e+(t-e)*n,se=e=>e*e*e*(e*(e*6-15)+10);function ce(e,t){let n=M(t),r=Float32Array.from({length:e**3*3},n),i=r.map(e=>e*2-1),a=e-1,o=(t,n,r)=>((t&a)+((n&a)+(r&a)*e)*e)*3;function s(e,t,n,r,a,s){let c=o(e,t,n);return i[c]*r+i[c+1]*a+i[c+2]*s}function c(e,t,n,r,i,a){return X(X(s(e,t,n,r,i,a),s(e+1,t,n,r-1,i,a),se(r)),X(s(e,t+1,n,r,i-1,a),s(e+1,t+1,n,r-1,i-1,a),se(r)),se(i))}function l(e,t,n){let r=Math.floor(e),i=Math.floor(t),a=Math.floor(n),o=e-r,s=t-i,l=n-a;return X(c(r,i,a,o,s,l),c(r,i,a+1,o,s,l-1),se(l))}function u(e,t,n){let i=Math.floor(e),a=Math.floor(t),s=Math.floor(n),c=1;for(let l=s-1;l<=s+1;l++)for(let s=a-1;s<=a+1;s++)for(let a=i-1;a<=i+1;a++){let i=o(a,s,l),u=a+r[i]-e,d=s+r[i+1]-t,f=l+r[i+2]-n;c=Math.min(c,u*u+d*d+f*f)}return 1-Math.sqrt(c)}return{perlin:l,worley:u}}function le(e){let t=new Uint8Array(e**3*4),n=[4,8,16].map(e=>({...ce(e,471+e),count:e}));for(let r=0;r<e**3;r++){let i=r%e/e,a=Math.floor(r/e)%e/e,o=Math.floor(r/(e*e))/e,s=0,c=1;for(let{perlin:e,worley:l,count:u}of n){let n=[i*u,a*u,o*u];s+=c*e(...n),t[4*r+Math.log2(u)-1]=255*l(...n),c*=.5}t[4*r]=255*z(s*.91+.5)}return t}function ue(e,t,n,r,i,a,o){let s=e=>[1,3,5].map(t=>Number.parseInt(e.slice(t,t+2),16)),c=s(a),l=s(o),{perlin:u}=ce(8,74),d=new Float32Array(t*n),f=i/100;for(let e=0;e<n;e++){let i=e/n,a=X(.47,.87,f),o=Math.abs(i-a)*(1.44-f*.55);for(let n=0;n<t;n++){let a=n/t,s=0,c=.5;for(let e=1;e<=16;e*=2)s+=c*u(a*8*e,i*3.5*e,.6),c*=.57;let l=.15*Math.cos(6*Math.PI*(a-.12))*(1-f);d[e*t+n]=s+l+r*.0049-.07-o}}let p=Math.max(1,Math.round(n/28));for(let n=0;n<d.length;n++){let r=d[n],i=d[Math.max(0,n-p*t)],a=z(.72-1.6*i+1.14*(r-i)),o=z(r*9);for(let t=0;t<3;t++)e[4*n+t]=X(l[t],c[t],a);e[4*n+3]=255*o*o*(3-2*o)}}var de=e=>e/343;function Z(e){let t=z(e);return t*t*(3-2*t)}function fe(e,t,n,r){let i=z(e.energy*r*1.4),a=e.ground?Z((1490-e.distance)/630):0;if(t<.55){let e=i*(.35+.65*a)*Z(t/.075)*Z((.55-t)/.42);return{lift:-.21*e,ears:.73*e,turn:0,eyes:0}}let o=.65+1.95*a;if(n<0||n>=o)return null;let s=i*Z(n/.065)*Z((.39-n)/.29);if(!a)return s?{lift:0,ears:.58*s,turn:0,eyes:0}:null;let c=i*a*Z((n-.07)/.17)*Z((o-n)/.85),l=z((e.x-.25)*4,-1,1);return{lift:c*(.9+.17*Math.exp(-(((n-.25)/.12)**2)))-.16*s,ears:.84*s-.18*c,turn:l*c*Z((n-.17)/.24),eyes:Math.max(c,i*a*Z(n/.11)*Z((o-n)/.65))}}function pe(e=831){let t=M(e),n=0,r=1.85,i=0,a=!1,o=0,s=null,c=[];function l(){n=o=i=0,t=M(e),r=1.85,s=null,c.length=0,a=!1}function u(e,t,r,i){if(e.scene!==`storm`||r<.34||!e.lightning)return;let a=c.findIndex(n=>Math.hypot((n.x-t)*i,n.y-r)<e.radius/100);if(e.brush===`wind`)a>=0&&c.splice(a,1);else if(a>=0){let e=c[a];e.strength=Math.min(4,e.strength+.5),e.x+=(t-e.x)/e.strength,e.y+=(r-e.y)/e.strength}else c.length===12&&c.shift(),c.push({x:t,y:r,strength:1,time:n})}function d(e,l){let u=e.scene===`storm`;n+=e.paused?0:l;let d=e.altitude/100,f=u?e.lightning/100:0,p=z((e.cover-18)/62),m=(u?p*z(1-d*1.85):0)*(.52+.31*Math.sin(n*1.37)+.17*Math.sin(n*3.11));f||(c.length=0,s=null);let h;for(let e=c.length-1;e>=0;e--){let t=c[e];n-t.time>7?c.splice(e,1):(!h||t.strength>h.strength)&&(h=t)}let g=s?i+de(s.distance)+1.3:0,_=h&&n>=h.time+.85/Math.sqrt(h.strength);if(f&&!e.paused&&n>=g&&(_||p&&n>=r)){let e=!!h||o===0||o>1&&t()<.6,l=e?480+t()*830:1240+t()*710;s={seed:Math.floor(t()*0x7fffffff),x:h?z(h.x,.08,.92):.17+t()*.66,y:h?z(h.y,.49,.84):(e?.53:.61)+t()*.16,distance:l,ground:e,energy:(.82+t()*.32)*(h?1:p)},o++,i=n,r=n+Math.max(de(l)+1.6,(4.3+4.5*t())/(.48+.65*f)),a=!1,c.length=0}let v=n-i,y=s?v-de(s.distance):-1,b=!a&&y>=0&&!e.paused?s:null;b&&(a=!0);let x=s&&!e.reduced&&d<.4?fe(s,v,y,f):null,S=(s?.energy??0)*f*z((.86-d)/.47),C=(e,t)=>e<0?0:Math.exp(-e/t),w=s&&s.seed%3?C(v-.21,.125)*.65:0,T=e.reduced?.19*S*Math.sin(Math.PI*z(v/1.4))**2:S*(C(v,.245)+w),E=s?.ground&&!e.reduced?S*(C(v,.155)+w):0;return{strike:s,flash:T,bolt:E,gust:m,thunder:b,cat:x}}return{brush:u,reset:l,step:d}}function me(e,t,n){let r=e.getContext(`2d`),i=document.createElement(`canvas`),a=i.getContext(`2d`);if(!r||!a)return null;let o=t,s=pe(),c=oe(),l,u=0,d=1,f=!1,p=0,m=0,h=[],g=document.createElement(`canvas`),_=g.getContext(`2d`),v=document.createElement(`canvas`),y=v.getContext(`2d`,{willReadFrequently:!0}),b=``;function x(){if(f&&l)return;let{width:t,height:n}=B(e.clientWidth,e.clientHeight,1);if(l&&t===e.width&&n===e.height&&b)return;e.width=t,e.height=n;let r=o.quality===`light`?.32:o.quality===`fine`?.9:.55;i.width=Math.ceil(t*r),i.height=Math.ceil(n*r),g.width=Math.max(320,Math.min(960,Math.ceil(i.width*1.5))),g.height=Math.max(180,Math.min(600,i.height)),v.width=i.width,v.height=Math.ceil(i.height*.34),b=``,l=ie(t,n)}function S(e,t,n,r,a,o){let s=r*i.height,c=t*i.width,l=n*i.height,u=e.createRadialGradient(c,l-s*.32,0,c,l,s);u.addColorStop(0,a),u.addColorStop(.63,o),u.addColorStop(1,`${o}00`),e.fillStyle=u,e.fillRect(c-s,l-s,2*s,2*s)}function C(t){if(!r||!a||!_)return!1;x();let{width:C,height:w}=e,{hour:T,scene:E,wind:D,altitude:O,cover:k,paused:A,lapse:j}=o,M=A?0:t,N=s.step(o,M);n.update(o,N);let P=M*(D*(1+.48*N.gust))*(j?8:1)*63e-5*w/C;p+=P,m+=M;let I=ne(T),R=E===`storm`&&O<85,B=T>16.5||T<8.5||E===`storm`&&F(T,O).dusk>.28,V=r.createLinearGradient(0,0,0,w*.8);V.addColorStop(0,R?`#223346`:I?`#0b1639`:B?`#4e538a`:`#1769be`),V.addColorStop(1,R?`#b5c3d0`:I?`#506395`:B?`#ffb371`:`#d7f4ff`),R&&!I&&V.addColorStop(.9,`#d3b192`),r.fillStyle=V,r.fillRect(0,0,C,w);let H=ee(T,O);r.fillStyle=I?`#edf6ff`:`#fffad7`,r.shadowColor=I?`#cee2ff`:`#fff3bb`,r.shadowBlur=w*.06,r.beginPath(),r.arc(H.x*C,(1-H.y)*w,w*.026,0,2*Math.PI),r.fill(),r.shadowBlur=0,a.clearRect(0,0,i.width,i.height);let U=R?`#788ca3`:I?`#98acd7`:B?`#ffdf9a`:`#ffffff`,W=R?`#1c2940`:I?`#273352`:B?`#b86c65`:`#c8ddf1`,G=[U,W,k,O].join(`/`);if(G!==b){let e=_.createImageData(g.width,g.height);ue(e.data,g.width,g.height,k,O,U,W),_.putImageData(e,0,0),b=G}let K=Math.round(i.width*1.5),q=Math.round((p/1.5%1+1)%1*K);a.drawImage(g,q-K,0,K,i.height),a.drawImage(g,q,0,K,i.height);for(let e of h){e.left+=P;let t=z(1-(m-e.born)/9);a.globalAlpha=t,a.globalCompositeOperation=e.clear?`destination-out`:`source-over`,S(a,e.left,e.top,e.size,U,W)}for(a.globalAlpha=1,a.globalCompositeOperation=`source-over`;h.length&&m-h[0].born>9;)h.shift();if(r.drawImage(i,0,0,C,w),N.flash>.001&&N.strike&&(r.save(),r.globalCompositeOperation=`lighter`,r.globalAlpha=z(N.flash),S(r,N.strike.x*C/i.width,(1-N.strike.y+O*.01)*w/i.height,.46*w/i.height,`#b7ceff`,`#25324f`),N.bolt>.004&&(c.draw(N,C/w),r.globalAlpha=z(N.bolt*1.65),r.drawImage(c.canvas,0,w*O/100,C,w)),r.restore()),O<45){r.filter=I?`brightness(0.28) hue-rotate(80deg)`:R?`brightness(${.56+.43*N.flash})`:B?`sepia(0.55) brightness(0.85)`:`none`;let e=w*O/100;r.drawImage(l.canvas,0,e);let{head:t}=l;t.update(N.cat),r.drawImage(t.canvas,t.left,t.top+e);let{atlas:n,left:a,top:s,width:c,height:f,back:p}=l.eyes,{daylight:h,response:g,blink:_}=L(o,m,M),b=1,x=1;if(y){let{width:t,height:n}=v;if(y.clearRect(0,0,t,n),y.save(),y.translate((.5-H.x)*t*.14,i.height*.49),y.scale(1,-1),y.drawImage(i,0,0),y.restore(),h&&s+e<w){let e=Math.floor(((s+f/2)/w-.66)/.34*n),r=Math.floor(p/C*t),i=Math.floor((a+c/2)/C*t),{data:o}=y.getImageData(r,e,i-r+1,1);x=1-o[3]/255,b=1-o[o.length-1]/255}y.globalCompositeOperation=`source-in`;let r=y.createLinearGradient(0,0,0,n);r.addColorStop(0,`#11285400`),r.addColorStop(.24,`#11285469`),r.addColorStop(1,`#11285480`),y.fillStyle=r,y.fillRect(0,0,t,n),y.globalCompositeOperation=`source-over`}let S=te(b,x,h,F(T).dusk),E=S.opening<u?1-Math.sqrt(1-g):g;u+=(S.opening-u)*E,d+=(S.dilation-d)*g;let D=Math.round(u*_*12),k=Math.round(d*8);N.cat||r.drawImage(n,D*c,k*f,c,f,a,s+e,c,f),r.filter=`none`,y&&r.drawImage(v,0,w*.66+e,C,w*.34)}return!A||f}let w=O(e,C,n.active),T=new ResizeObserver(w.request);T.observe(e);function E(){s.reset(),n.reset(),h.length=0,p=m=0,w.request()}return{reset:E,set(e){e.scene!==o.scene&&E(),e.quality!==o.quality&&(b=``),o=e,w.request()},push(t){s.brush(o,t.toX,t.toY,e.width/e.height),o.brush===`wind`&&n.sweep(t,o);let r=t.toX-t.fromX,i=t.toY-t.fromY,a=o.radius/100,c=Math.min(48,Math.max(1,Math.ceil(Math.hypot(r*e.width/e.height,i)/(a*.5))));for(let e=1;e<=c;e++)h.push({left:t.fromX+r*e/c,top:1-t.fromY-i*e/c,size:a,born:m,clear:o.brush===`wind`});h.length>256&&h.splice(0,h.length-256),w.request()},lock(e){f=e,w.request()},dispose(){w.dispose(),T.disconnect()}}}var he=`precision highp sampler3D;
uniform sampler3D volume;
uniform sampler2D edits;
uniform sampler2D history;
uniform vec2 sun;
uniform vec2 resolution;
uniform vec2 travel;
uniform float shift;
uniform float aspect;
uniform float height;
uniform float cover;
uniform float dusk;
uniform float night;
uniform float storm;
uniform float lightning;
uniform vec2 strike;
uniform float frame;
uniform float retention;
uniform int steps;
varying vec2 point;

float saturate(float amount) { return clamp(amount, 0.0, 1.0); }
float square(float amount) { return amount * amount; }
float cell(vec4 data) { return dot(data.gba, vec3(0.61, 0.27, 0.12)); }
float lump(vec3 pos, vec3 centre, vec3 extent) {
  vec3 local = (pos - centre) / extent;
  return max(0.0, 1.0 - dot(local, local));
}

float shape(vec3 pos, float bias, bool detail) {
  float level = (pos.y - 0.58 + 0.18 * storm) / (2.0 + 0.18 * storm);
  if (level <= 0.0 || level >= 1.0) return 0.0;
  vec3 local = pos - vec3(travel.x, 0.0, travel.y);
  float side = min(1.0, aspect * 0.76);
  local.x /= max(0.53, side);
  vec4 base = textureLod(volume, local * vec3(0.107, 0.125, 0.107) + vec3(0.14, 0.29, 0.64), 0.0);
  vec4 folds = textureLod(volume, local * 0.275 + vec3(0.315, -travel.x * 0.048, 0.912), 0.0);
  float convection = 0.29 * base.r + 0.31 * cell(base) + 0.4 * cell(folds);
  vec3 front = local + (folds.gbr - 0.5) * 0.32 + (base.rgb - 0.5) * 0.52;
  front.z += travel.y;
  front.x = mod(front.x + 3.95, 11.0) - 3.95;
  float tower = lump(front, vec3(-1.44, 1.22, 3.65), vec3(1.51, 0.95, 1.28));
  tower = max(tower, lump(front, vec3(-1.86, 1.91, 3.61), vec3(0.84, 0.83, 0.88)));
  tower = max(tower, lump(front, vec3(-2.59, 1.28, 3.1), vec3(0.97, 0.77, 0.97)));
  tower = max(tower, lump(front, vec3(-0.73, 1.1, 2.82), vec3(0.69, 0.69, 0.76)));
  tower = max(tower, lump(front, vec3(-0.13, 0.95, 3.30), vec3(0.57, 0.39, 0.79)));
  tower = max(tower, lump(front, vec3(2.79, 1.08, 3.06), vec3(1.63, 0.99, 1.32)));
  tower = max(tower, lump(front, vec3(1.44, 0.94, 4.68), vec3(0.82, 0.52, 0.85)));
  tower = max(tower, lump(front, vec3(4.67, 0.86, 3.56), vec3(2.2, 0.74, 1.0)));
  float mid = smoothstep(0.5, 1.6, pos.z) * (1.0 - smoothstep(4.4, 7.5, pos.z));
  float distant = 0.085 - 0.38 * level - 0.26 * level * level;
  float influence = mix(distant, -0.159 + tower * 0.35, mid * (1.0 - storm * 0.68));
  influence -= 0.20 * (1.0 - smoothstep(0.0, 0.12, level));
  influence -= 0.28 * smoothstep(0.75, 1.0, level);
  float amount = convection - 0.519 + influence + (cover - 0.5) * 0.68;
  amount -= (1.0 - smoothstep(0.85, 2.2, pos.z)) * (0.115 - storm * 0.052);
  amount -= storm * (0.098 + 0.063 * sin(local.x * 1.6 + local.z * 0.8) + 0.05 * (1.0 - smoothstep(0.06, 0.4, level)));
  amount -= (0.18 * dusk + 0.1 * night) * mid * smoothstep(0.8, 1.7, local.x);
  amount -= 0.123 * smoothstep(0.36, 0.78, level) * (1.0 - tower) * (1.0 - storm);
  float germ = smoothstep(1.1, 2.25, pos.z) * (1.0 - smoothstep(4.7, 7.0, pos.z));
  germ *= smoothstep(0.0, 0.08, level) * (1.0 - smoothstep(0.78, 1.0, level));
  float turbulence = (folds.r - 0.5) * 0.32 + (base.g - 0.5) * 0.26;
  amount += bias * (mix(0.69, 0.43 * germ + 0.025, step(0.0, bias)) + turbulence);
  if (amount < -0.13) return 0.0;
  if (detail) {
    vec3 whorl = local * 0.83 + vec3(travel.x * 0.08, -travel.x * 0.14, 0.0) + (folds.gbr - 0.5) * 0.12;
    vec4 small = textureLod(volume, whorl, 0.0);
    float edge = 0.24 * small.r + 0.76 * cell(small);
    amount += (edge - 0.49) * 0.55;
    amount += (cell(textureLod(volume, whorl * 3.75, 0.0)) - 0.49) * 0.24;
  }
  return smoothstep(-0.025, 0.17, amount) * smoothstep(0.0, 0.053, level);
}

float shadow(vec3 pos, vec3 light, float bias) {
  float optical = 0.0;
  float stride = 0.036;
  for (int index = 0; index < 5; ++index) {
    pos += light * stride;
    optical += shape(pos, bias, index < 2) * stride;
    stride *= 2.08;
  }
  return 0.64 * exp(-optical * 7.5) + 0.36 * exp(-optical * 1.92);
}

vec3 valley(vec3 ray, vec3 mist, vec3 shade, vec3 lit) {
  float distance = (0.42 + 3.24 * height) / max(-ray.y, 0.01);
  vec2 ground = ray.xz * distance;
  vec3 floorColor = mix(vec3(0.13, 0.32, 0.39), shade, 0.47 + 0.53 * night);
  vec4 ridge = textureLod(volume, vec3(ground * 0.05, 0.63), 0.0);
  vec4 cliff = textureLod(volume, vec3(ground * 0.22, 0.7), 0.0);
  floorColor += (ridge.r * 0.23 + cliff.r * 0.09) * (1.0 - night);
  vec3 layer = vec3((ground - travel * 0.35) * 0.054, 0.46);
  vec4 base = textureLod(volume, layer, 0.0);
  vec4 billow = textureLod(volume, layer * 3.7, 0.0);
  float density = base.r * 0.4 + cell(base) * 0.27 + cell(billow) * 0.2;
  density += cell(textureLod(volume, layer * 11.3, 0.0)) * 0.13;
  density += (cover - 0.45) * 0.55;
  vec3 fog = mix(shade, lit, smoothstep(0.39, 0.79, density));
  vec3 valleyColor = mix(floorColor, fog, smoothstep(0.37, 0.57, density));
  return mix(mist, valleyColor, exp(-distance * 0.092) * smoothstep(0.0, 0.36, height));
}

void main() {
  float jitter = fract(52.982 * fract(dot(gl_FragCoord.xy, vec2(0.06711, 0.005838))) + frame * 0.61803);
  float horizon = 0.28 + 0.29 * height;
  vec2 extent = vec2(aspect, 1.0) * 1.32;
  vec3 eye = vec3(0.0, 3.24 * height, 0.0);
  vec3 ray = normalize(vec3((point - vec2(0.5, horizon)) * extent, 1.0));
  vec3 light = normalize(vec3((sun - vec2(0.5, horizon)) * extent, 1.0));
  float facing = max(dot(ray, light), 0.0);
  float angle = length((point - sun) * extent);
  float up = saturate((point.y - horizon) / (1.0 - horizon));
  float fade = exp(-up * 3.8);
  vec3 zenith = mix(vec3(0.052, 0.302, 0.654), vec3(0.253, 0.234, 0.485), dusk);
  vec3 mist = mix(vec3(0.887, 0.953, 1.0), vec3(1.0, 0.69, 0.44), dusk);
  zenith = mix(zenith, vec3(0.018, 0.038, 0.144), night);
  mist = mix(mist, vec3(0.278, 0.392, 0.596), night);
  zenith = mix(zenith, vec3(0.045, 0.085, 0.15) * (1.0 - 0.55 * night), storm);
  mist = mix(mist, vec3(0.555, 0.645, 0.69) * (1.0 - 0.64 * night), storm);
  vec3 air = mix(zenith, mist, fade);
  air += vec3(0.016, 0.116, 0.116) * (1.0 - dusk) * (1.0 - night) * (1.0 - storm) * sin(up * 3.14);
  air += vec3(0.52, 0.182, 0.143) * dusk * exp(-square((up - 0.26) * 4.4));
  float glow = 0.12 * pow(facing, 8.0) + 0.18 * exp(-angle * 6.0) + 0.56 * exp(-angle * 15.0);
  vec3 sunlight = mix(vec3(1.0, 0.94, 0.80), vec3(1.0, 0.43, 0.13), dusk);
  sunlight = mix(sunlight, vec3(0.47, 0.61, 0.84), night);
  float glare = glow * (1.0 - storm * 0.84) * (1.0 - night * 0.53);
  air = mix(air, sunlight, glare * 0.73) + sunlight * glare * 0.24;
  float slit = exp(-square(up * 9.5) - square((point.x - sun.x) * 4.0));
  air += vec3(0.49, 0.22, 0.035) * slit * storm * (1.0 - night);
  vec4 high = textureLod(volume, vec3(ray.xy * vec2(0.37, 1.1) - travel * 0.02, 0.05), 0.0);
  air += 0.12 * smoothstep(0.64, 0.94, high.r) * high.g * (1.0 - storm) * (1.0 - night);
  vec3 shade = mix(vec3(0.284, 0.399, 0.606), vec3(0.285, 0.204, 0.37), dusk);
  shade = mix(shade, vec3(0.04, 0.074, 0.169), night);
  shade = mix(shade, vec3(0.052, 0.076, 0.14) * (1.0 - night * 0.47), storm);
  vec3 lit = mix(vec3(1.0, 1.0, 1.0), vec3(1.0, 0.56, 0.27), dusk);
  lit = mix(lit, vec3(0.41, 0.55, 0.79), night);
  lit = mix(lit, vec3(0.49, 0.58, 0.66) * (1.0 - night * 0.5), storm);
  if (ray.y < 0.0 && height > 0.0) {
    air = mix(air, valley(ray, mist, shade, lit), smoothstep(0.0, 0.15, -ray.y));
  }
  vec2 windUV = point * vec2(aspect, 1.0) - travel * 0.2;
  vec2 curl = textureLod(volume, vec3(windUV * 1.85, travel.x * 0.07), 0.0).rg - 0.5;
  curl += 0.46 * (textureLod(volume, vec3(windUV * 6.8, travel.y), 0.0).rg - 0.5);
  vec2 driftUV = point + curl * 0.062 / vec2(aspect, 1.0);
  vec3 flow = (texture2D(edits, driftUV).rgb - 128.0 / 255.0) * 2.0;
  float slope = abs(ray.y) < 0.0001 ? 0.0001 : ray.y;
  vec2 bounds = (vec2(0.58 - 0.18 * storm, 2.58) - eye.y) / slope;
  vec2 flashCenter = strike - vec2(0.0, height * 0.95);
  vec2 flashDelta = (point - flashCenter) * vec2(aspect, 1.4);
  float sheet = lightning * exp(-dot(flashDelta, flashDelta) * 9.0);
  float near = max(0.08, min(bounds.x, bounds.y));
  float far = min(30.0, max(bounds.x, bounds.y));
  float transmission = 1.0;
  vec3 radiance = vec3(0.0);
  if (far > near) {
    float count = float(steps);
    float ratio = pow((far + 1.5) / (near + 1.5), 1.0 / count);
    float distance = near + 1.5;
    float rim = 0.16 * pow(facing, 9.0) + 0.55 * pow(facing, 86.0);
    for (int index = 0; index < 96; ++index) {
      if (index >= steps || transmission < 0.009) break;
      float stride = distance * (ratio - 1.0);
      vec3 pos = eye + ray * (distance - 1.5 + stride * jitter);
      distance *= ratio;
      pos.xy -= flow.xy * 0.42;
      float density = shape(pos, flow.z, true);
      if (density <= 0.001) continue;
      float direct = shadow(pos, light, flow.z);
      float altitude = saturate((pos.y - 0.58) * 0.5);
      float powder = 1.0 - exp(-density * 4.0);
      float bounce = 0.055 + 0.48 * altitude + 0.16 * (1.0 - powder);
      vec3 ambient = shade + (lit - shade) * bounce;
      vec3 color = mix(ambient, lit, direct * 0.98);
      color += sunlight * direct * (rim + 0.045) * (1.0 - storm * 0.86) * (1.0 - night * 0.57);
      if (sheet > 0.001) {
        float core = 0.4 + 1.7 * exp(-square((pos.z - 2.9) * 0.8));
        color += vec3(0.68, 0.73, 1.0) * sheet * core * (0.55 + powder * 0.58);
      }
      float haze = 1.0 - exp(-max(0.0, distance - 5.0) * 0.102);
      color = mix(color, mist, haze);
      float absorb = 1.0 - exp(-density * stride * 18.5);
      radiance += color * (transmission * absorb);
      transmission *= 1.0 - absorb;
    }
  }
  vec4 result = vec4(radiance + air * transmission, transmission);
  vec3 peak = max(vec3(0.0), result.rgb - 0.87);
  result.rgb += 0.13 * (1.0 - exp(-peak / 0.13)) - peak;
  vec2 last = point - vec2(shift, 0.0) * (1.0 - transmission) / vec2(aspect, 1.0);
  vec4 past = texture2D(history, last);
  float reuse = retention;
  gl_FragColor = mix(clamp(result, 0.0, 1.0), past, reuse);
}
`,ge=`uniform sampler2D previous;
uniform vec2 pixel;
uniform float aspect;
uniform float drift;
uniform float delta;
uniform float radius;
uniform vec4 stroke;
uniform int mode;
uniform bool clearWind;
varying vec2 point;

const float neutral = 128.0 / 255.0;
vec3 field(vec2 pos) {
  if (any(lessThan(pos, vec2(0.0))) || any(greaterThan(pos, vec2(1.0)))) return vec3(0.0);
  return (texture2D(previous, pos).xyz - neutral) * 2.0;
}

void main() {
  vec2 scale = vec2(aspect, 1.0);
  vec2 flow = field(point).xy;
  vec2 source = point - delta * (flow + vec2(drift, 0.0)) / scale;
  vec3 state = field(source);
  if (delta > 0.0) {
    vec3 east = field(source + vec2(pixel.x, 0.0));
    vec3 west = field(source - vec2(pixel.x, 0.0));
    vec3 north = field(source + vec2(0.0, pixel.y));
    vec3 south = field(source - vec2(0.0, pixel.y));
    vec3 mean = (east + west + north + south) * 0.25;
    state = mix(state, mean, delta * 6.0);
    state.xy -= vec2(east.z - west.z, north.z - south.z) * delta * 0.45;
    state.z -= delta * 1.5 * (east.x - west.x + north.y - south.y);
    state *= exp(-vec3(2.7, 2.7, 0.22) * delta);
  }
  if (mode > 0) {
    vec2 path = (stroke.zw - stroke.xy) * scale;
    vec2 offset = (point - stroke.xy) * scale;
    float along = clamp(dot(path, offset) / max(1e-7, dot(path,path)), 0.0, 1.0);
    vec2 dist = (offset - path * along) / radius;
    float square = dot(dist, dist);
    float weight = exp(-2.6 * square);
    vec2 outward = dist * weight;
    if (mode == 2 && square < 2.25) {
      state.z = mix(state.z, max(state.z, 0.8 * weight), smoothstep(0.0, 0.12, weight));
      state.xy += outward * 0.02;
    } else if (mode == 1 && square < 2.25) {
      vec2 impulse = path / max(length(path), 0.042);
      float strength = 0.25 + min(length(path) * 14.0, 0.75);
      vec2 swirl = impulse * (1.0 - 2.3 * square) + dist * dot(dist, impulse) * 2.3;
      state.xy = clamp(state.xy + (0.38 * outward + 0.38 * swirl * weight) * strength, -0.54, 0.54);
      state.z = mix(state.z, min(state.z, -0.95 * weight), smoothstep(0.0, 0.16, weight));
      float crest = smoothstep(0.72, 1.02, square) * (1.0 - smoothstep(1.02, 2.25, square));
      state.z += max(0.0, 0.09 - state.z) * 0.24 * strength * crest;
    }
  }
  if (clearWind) state = vec3(0.0);
  gl_FragColor = vec4(clamp(state, -0.99, 0.99) * 0.5 + neutral, 1.0);
}
`,_e=`varying vec2 point;
void main() {
  point = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}`;function ve(e,t,n=x){return Array.from({length:2},()=>new D(e,t,{depthBuffer:!1,type:n}))}function ye(e){let t=new w(e);return t.generateMipmaps=!1,t.minFilter=b,t}function be(e,t,n,r){let i=e.getContext(`webgl2`,{alpha:!1,antialias:!1,depth:!1,preserveDrawingBuffer:!0});if(!i)return me(e,t,r);let a=pe(),o,s=oe(),c=ye(s.canvas),l=new E({canvas:e,context:i,alpha:!1});l.debug.onShaderError=(e,t,r,i)=>{console.error(e.getProgramInfoLog(t),e.getShaderInfoLog(r),e.getShaderInfoLog(i)),n(`天空渲染失败，请重新加载。`)};let u=new g(2,2),d=new T,f=new h(le(64),64,64,64);f.format=m,f.minFilter=f.magFilter=b,f.wrapS=f.wrapT=f.wrapR=y,f.needsUpdate=!0;let w=ve(2,2),D=l.extensions.has(`EXT_color_buffer_float`)?_:x,A=ve(320,192,D),j=ve(1,1,D),M={sun:{value:new S},resolution:{value:new S},aspect:{value:1},height:{value:0},dusk:{value:0},night:{value:0},storm:{value:0},lightning:{value:0},strike:{value:new S}},N={aspect:M.aspect,previous:{value:A[0].texture},pixel:{value:new S(1/320,1/192)},drift:{value:0},delta:{value:0},mode:{value:0},stroke:{value:new p},radius:{value:.11},clearWind:{value:!0}},P={...M,volume:{value:f},edits:{value:A[0].texture},history:{value:w[0].texture},travel:{value:new S},shift:{value:0},cover:{value:.5},frame:{value:0},retention:{value:0},steps:{value:54}},I={...M,sky:{value:w[0].texture},ground:{value:null},eyeAtlas:{value:null},eyeRect:{value:new p},backX:{value:0},exposure:{value:j[0].texture},daylight:{value:0},response:{value:1},blink:{value:1},boltMap:{value:c},bolt:{value:0},gust:{value:0},headMap:{value:null},headRect:{value:new p},reacting:{value:!1},elapsed:{value:0},breeze:{value:0}};function R(e,t){let n=new v({vertexShader:_e,fragmentShader:e,uniforms:t,depthWrite:!1,depthTest:!1}),r=new C(u,n);return r.frustumCulled=!1,r}let z=R(he,P),te=R(ge,N),ne=R(`#define CAT_LIGHT\n${ae}`,I),V=R(ae,I),H=k(),U=t,W=0,G=0,K=0,q=!0,J=!1,re=!1,Y=[];function X(){if(J&&I.ground.value)return;let{width:t,height:n}=B(e.clientWidth,e.clientHeight,window.devicePixelRatio);if(t===e.width&&n===e.height&&M.resolution.value.x)return;l.setSize(t,n,!1),M.aspect.value=t/n,M.resolution.value.set(t,n);let r=ie(t,n);o=r.head,I.headMap.value?.dispose(),I.headMap.value=ye(o.canvas),I.headRect.value.set(o.left,n-o.top-o.canvas.height,o.canvas.width,o.canvas.height);let{atlas:i,left:a,top:s,width:c,height:u,back:d}=r.eyes;I.ground.value?.dispose(),I.eyeAtlas.value?.dispose(),I.ground.value=ye(r.canvas),I.eyeAtlas.value=ye(i),I.eyeRect.value.set(a,n-s-u,c,u),I.backX.value=d/t,q=!0}function se(e,t){N.previous.value=A[0].texture,N.delta.value=e,N.mode.value=t?U.brush===`paint`?2:1:0,t&&N.stroke.value.set(t.fromX,t.fromY,t.toX,t.toY),l.setRenderTarget(A[1]),l.render(te,d),A.reverse(),N.clearWind.value=!1}function ce(t){X();let{paused:n,scene:i,wind:u,altitude:f,hour:p,cover:m,lapse:h,radius:g,quality:_}=U,v=n?0:t,y=h?8:1;W+=v;let b=a.step(U,v);r.update(U,b);let x=u*(1+.48*b.gust);K+=v*y*x*.0026;let S=ee(p,f);M.sun.value.set(S.x,S.y),M.height.value=f/100;let C=F(p,i===`storm`?f:0);M.night.value=C.night,M.dusk.value=C.dusk,M.storm.value=i===`storm`?Math.min(1,(100-f)/35):0,M.lightning.value=b.flash,b.strike&&M.strike.value.set(b.strike.x,b.strike.y),s.draw(b,M.aspect.value)&&(s.resized&&c.dispose(),c.needsUpdate=!0),I.bolt.value=b.bolt,I.gust.value=b.gust*(u/45),I.reacting.value=!!b.cat,o.update(b.cat)&&I.headMap.value&&(I.headMap.value.needsUpdate=!0),I.elapsed.value=W,I.breeze.value=K*48;let T=_===`fine`,E=_===`light`,D=T?1:E?.44:H(t)*.75,O=Math.min(D,Math.sqrt((T?15e5:E?185e3:72e4)/(e.width*e.height))*(T||E?1:D/.75)),k=Math.max(2,Math.round(e.width*O)),R=Math.max(2,Math.round(e.height*O));if(w[0].width!==k||w[0].height!==R){for(let e of w)e.setSize(k,R);q=!0}if(N.drift.value=x*y*63e-5,N.radius.value=g/100*Math.min(1,Math.max(.58,M.aspect.value)),(N.clearWind.value||re&&v>0)&&se(v),Y.length){for(let e of Y)se(0,e);Y.length=0,q=re=!0}P.edits.value=A[0].texture,P.history.value=w[0].texture,P.travel.value.set(K,K*.15),P.shift.value=N.drift.value*v,P.cover.value=m/100,P.steps.value=T?86:E?32:56,q&&(G=0),P.frame.value=G%4096,P.retention.value=Math.min(G/(G+1),n?.94:h?.42:.78),b.flash>.02&&(P.retention.value*=.32),l.setRenderTarget(w[1]),l.render(z,d),w.reverse(),I.sky.value=w[0].texture;let B=L(U,W,v);return I.daylight.value=B.daylight,I.response.value=B.response,I.blink.value=B.blink,l.setRenderTarget(j[1]),l.render(ne,d),j.reverse(),I.exposure.value=j[0].texture,l.setRenderTarget(null),l.render(V,d),q=!1,G++,!n||G<12||J}let ue=O(e,ce,r.active),de=new ResizeObserver(ue.request);de.observe(e);function Z(){a.reset(),r.reset(),Y.length=0,K=W=0,re=!1,N.clearWind.value=q=!0,ue.request()}return{reset:Z,set(e){e.scene!==U.scene&&Z(),(e.altitude!==U.altitude||e.hour!==U.hour&&!e.lapse||e.cover!==U.cover||e.quality!==U.quality||e.paused!==U.paused)&&(q=!0),U=e,ue.request()},push(e){a.brush(U,e.toX,e.toY,M.aspect.value),U.brush===`wind`&&r.sweep(e,U),Y.length<12?Y.push(e):Object.assign(Y[11],{toX:e.toX,toY:e.toY}),ue.request()},lock(e){J=e,ue.request()},dispose(){ue.dispose(),de.disconnect();for(let e of[...A,...w,...j])e.dispose();for(let e of[te,z,ne,V])e.material.dispose();f.dispose(),c.dispose(),u.dispose(),I.ground.value?.dispose(),I.eyeAtlas.value?.dispose(),I.headMap.value?.dispose(),l.dispose()}}}function xe(e,t=16){return z(e*400/Math.max(5,t))}function Se(e,t){let{night:n,dusk:r}=F(e.hour),i=e.altitude/100,a=(1-i)**3,o=Math.sin(i*Math.PI),s=e.scene===`storm`?1-i**2:0,c=z(Math.abs(e.wind)/60),l=e.scene===`storm`?0:a*(1-.65*c);return{wind:(.12+c*.45+t*.2+o*.19)*(1-i*.52),air:.11+.15*i+.12*o+s*c*.32,birds:l*(1-n)*(.61-.31*r),cicadas:l*(1-n)*(1-r)*.27,night:l*(n*.26+r*.16),thunder:s*(e.lightning/100)*(1-i*.78),purr:l*(.34-n*.17),pan:e.wind/150,muffling:1-.79*o}}var Ce=[`wind`,`thunder`,`roll`,`birds`,`cicadas`,`night`,`purr`,`chirp`,`owl`,`bee`];function we(e){let t=M(773),n=e.createBuffer(2,Math.round(e.sampleRate*1.9),e.sampleRate);for(let r=0;r<2;r++){let i=n.getChannelData(r);for(let n=0;n<i.length;n++){let r=n/e.sampleRate;r>.13&&(i[n]=(t()-.5)*Math.exp(-3.8*r))}for(let n of[.18,.32,.55,.82])i[Math.floor((n+t()*.03)*e.sampleRate)]=9*Math.exp(-n*3)}let r=e.createConvolver();return r.buffer=n,r}function Te(e,t){let n=new AudioContext,r=n.createGain();r.gain.value=0;let i=n.createDynamicsCompressor();i.threshold.value=-14,i.knee.value=14,i.ratio.value=5,i.attack.value=.008,i.release.value=.3,r.connect(i).connect(n.destination);let a=we(n);function o(){let e=n.createGain();return e.gain.value=0,e.connect(r),e}let s={birds:o(),purr:o(),night:o(),thunder:o()},c={...s,wind:r,roll:s.thunder,chirp:s.night,owl:s.night,bee:s.birds},l=n.createGain();l.gain.value=.35,a.connect(l).connect(s.thunder);let u=new AbortController,d=new Map,f=new Map,p=new Set,m,h=!1,g=!1,_=!0,v=0,y=0,b=0,x=0,S=0,C=-1,w=-1,T=``,E;function D(){window.clearTimeout(E),n.state!==`running`&&n.resume().catch(()=>e(`请再点一次扬声器开启声音。`))}function O(){window.clearTimeout(E),E=window.setTimeout(()=>{_&&n.state===`running`&&n.suspend().catch(()=>{})},240)}function k(e,t,i,a,o=r){let s=n.createBufferSource();s.buffer=e,s.playbackRate.value=t;let c=n.createBiquadFilter();c.type=`lowpass`,c.frequency.value=a,c.Q.value=.35;let l=n.createGain();l.gain.value=0;let u=n.createStereoPanner();return u.pan.value=i,s.connect(c).connect(u).connect(l).connect(o),{source:s,filter:c,gain:l,stereo:u}}function A(e,t,n,r){let i=k(t,n,0,r);i.source.loop=!0,i.source.start(0,e===`air`?t.duration*.43:0),f.set(e,i)}function j(){if(!h){h=!0;for(let t of Ce)fetch(`/labs/cloud/sounds/${t}.mp3`,{signal:u.signal}).then(e=>{if(!e.ok)throw Error(e.statusText);return e.arrayBuffer()}).then(e=>n.decodeAudioData(e)).then(e=>{u.signal.aborted||(d.set(t,e),t===`wind`?(A(`wind`,e,1,4500),A(`air`,e,.66,850)):(t===`cicadas`||t===`night`)&&A(t,e,1,11e3))}).catch(()=>{u.signal.aborted||g||(g=!0,e(`有些环境声没能加载，请刷新后重试。`))})}}function M(e,r,i,o,s,l,u=0){let f=d.get(e);if(!f||_||r<.003)return;let m=Math.min(l,(f.duration-u)/o);if(m<=.04)return;let h=e===`thunder`||e===`roll`,g=k(f,o,z(i,-1,1),s,c[e]),{source:v,gain:y}=g;h&&y.connect(a);let b=n.currentTime,x=h?.015:Math.min(.28,m*.18);y.gain.setValueAtTime(0,b),y.gain.linearRampToValueAtTime(r,b+x),y.gain.setValueAtTime(r,b+m*(h?.4:.68)),y.gain.linearRampToValueAtTime(0,b+m),p.add(g),v.onended=()=>{p.delete(g),y.disconnect()},v.start(b,u),v.stop(b+m);let S={thunder:i<0?`左侧传来一声雷响`:`右侧传来一声雷响`,roll:`远处滚雷回荡`,purr:`猫轻轻打呼噜`,chirp:`蟋蟀唧唧叫`,birds:`鸟鸣`,bee:`蜜蜂飞过`,owl:`远处的猫头鹰`,wind:``};return S[e]&&t(S[e],Math.min(2.8,m)),g}function N(){let e=n.currentTime;for(let{source:t,gain:n}of p)n.gain.cancelScheduledValues(e),n.gain.setTargetAtTime(0,e,.045),t.stop(e+.22);p.clear(),y=e+.55,b=e+6,x=e+2,S=e+10+Math.random()*6,C=-1,T=``}function P(e){if(e===w)return;let t=n.currentTime;r.gain.cancelScheduledValues(t),r.gain.setTargetAtTime(e,t,e>0?.12:.015),_=e===0,_&&N(),w=e}function F(e,r){if(_)return;let i=n.currentTime;if(r.thunder){let{distance:t,x:n,energy:i,ground:a}=r.thunder,o=z(1-t/2100);e.altitude<94&&M(a?`thunder`:`roll`,i*(.38+o*.65),n*1.7-.85,.79+o*.28+Math.random()*.08,370+o**2*6200,a?7:10)}if(i-C<.08)return;C=i;let a=Se(e,r.gust);for(let e of[`birds`,`night`,`purr`,`thunder`])s[e].gain.setTargetAtTime(a[e],i,.2);let o=e.altitude>60?`高空风声`:a.night>.04?`风声，夜虫鸣叫`:a.cicadas>.06?`风声，蝉鸣`:`风声`;f.size&&T!==o&&(T=o,t(T,2.2));for(let[e,t]of f)t.gain.gain.setTargetAtTime(a[e],i,.42),(e===`wind`||e===`air`)&&(t.stereo.pan.setTargetAtTime(a.pan,i,.38),t.filter.frequency.setTargetAtTime((e===`air`?830:5200)*a.muffling,i,.21),t.source.playbackRate.setTargetAtTime((e===`air`?.54:.85)+a.wind*.54,i,.4));if(i>=y&&a.birds>.02&&d.has(`birds`)&&(M(`birds`,1,Math.random()*1.5-.75,.92+Math.random()*.18,1e4,3.2+Math.random()*3,Math.random()*9),y=i+9+10*Math.random()),i>=x&&a.night>.04&&(M(`chirp`,.56,1.4*Math.random()-.7,.83+Math.random()*.3,9e3,3),x=i+8+11*Math.random()),i>=b&&a.purr>.05&&(M(`purr`,1,-.47,.9,1100,1.9),b=i+17+16*Math.random()),i>=S&&(a.cicadas>.14||a.night>.19)){let e=Math.random()<.5?-1:1;a.night>.19?M(`owl`,.75,e*.42,1,1600,4.4):M(`bee`,.3,e*.74,1,3500,2.05)?.stereo.pan.linearRampToValueAtTime(-e*.74,i+1.85),S=i+25+Math.random()*36}}function I(e){let t=n.currentTime,r=e.toX-e.fromX,i=xe(Math.hypot(r,e.toY-e.fromY),e.milliseconds);_||t<v||i<.035||(M(`wind`,.32+i*.53,e.fromX*2-1,1.27+i,2700,.54,3.8)?.stereo.pan.linearRampToValueAtTime(z(2*e.toX-1+r*6,-1,1),t+.38),v=t+.23)}return N(),{load:j,volume:P,reset:N,sweep:I,update:F,resume:D,suspend:O,track(){if(n.createMediaStreamDestination)return T=``,m||(m=n.createMediaStreamDestination(),i.connect(m)),m.stream.getAudioTracks()[0]?.clone()},dispose(){window.clearTimeout(E),u.abort();for(let e of f.values())e.source.stop();for(let e of m?.stream.getTracks()??[])e.stop();n.close().catch(()=>{})}}}function Ee(e){let t,n=!0,r=!1,i=0,a=0,o;function s(e,t){o?.push({at:(performance.now()-a)/1e3,text:e,span:t})}function c(){let e=o??[];return o=void 0,l(),e}function l(){if(!t)return;let e=n&&!r?i:0;t.volume(e),e||o?t.resume():t.suspend()}function u(){try{return t??=Te(e,s),t.load(),t.resume(),!0}catch{return e(`此浏览器暂时无法播放环境声。`),!1}}return{enable:u,set(e,t){i=e/100,r=t,l()},active(e){n=e,l()},update(e,i){n&&!r&&t?.update(e,i)},sweep(e,r){n&&!r.paused&&t?.sweep(e)},reset:()=>t?.reset(),track(){try{t??=Te(e,s),t.resume();let n=t.track();return n&&(o=[],a=performance.now()),n}catch{return}},finish:c,dispose(){o=void 0,t?.dispose(),t=void 0}}}var Q=V(),De={sound:`M3 9h4l5-5v16l-5-5H3ZM16 8q4 4 0 8M19 5q7 7 0 14`,mute:`M3 9h4l5-5v16l-5-5H3ZM16 9l6 6m0-6-6 6`,wind:`M2 8h11a3 3 0 1 0-3-3M2 12h17a3 3 0 1 0-3-3M5 16h9a3 3 0 1 1-3 3`,paint:`M8 19H6a4.5 4.5 0 0 1-.5-9 6.5 6.5 0 0 1 12.7-.6A4.6 4.6 0 0 1 20 18M14 14v8m-4-4h8`,play:`M7 4l13 8-13 8Z`,pause:`M8 5v14m8-14v14`,camera:`M3 7h4l2-3h6l2 3h4v13H3ZM16 13a4 4 0 1 0-8 0 4 4 0 1 0 8 0Z`,movie:`M2 6h13v12H2ZM15 10l7-4v12l-7-4`,stop:`M6 6h12v12H6Z`,left:`M15 5l-7 7 7 7`,right:`M9 5l7 7-7 7`,sun:`M16 12a4 4 0 1 1-8 0 4 4 0 1 1 8 0ZM12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5`,moon:`M20 16A9 9 0 0 1 8 4a9.1 9.1 0 1 0 12 12Z`,reset:`M3 5v6h6M3.5 11a8.5 8.5 0 1 1 1 5`,hide:`M3 9V3h6M15 3h6v6M3 15v6h6m6 0h6v-6`,show:`M9 3v6H3M21 9h-6V3M3 15h6v6m6 0v-6h6`};function $({name:e}){return(0,Q.jsx)(`svg`,{width:`19`,height:`19`,viewBox:`0 0 24 24`,fill:e===`stop`?`currentColor`:`none`,stroke:`currentColor`,strokeWidth:e===`pause`?3:1.7,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":`true`,children:(0,Q.jsx)(`path`,{d:De[e]})})}var Oe=Object.keys(N);function ke({clip:e,close:t}){let r=(0,H.useRef)(null),i=(0,H.useRef)(null),a=(0,H.useRef)(null);return(0,H.useEffect)(()=>{let t=URL.createObjectURL(e.blob);i.current&&(i.current.src=t);let n=a.current?.track;if(n&&typeof VTTCue<`u`)for(let{at:t,span:r,text:i}of e.captions)n.addCue(new VTTCue(t,t+r,`[${i}]`));return r.current?.showModal(),()=>URL.revokeObjectURL(t)},[e]),(0,Q.jsxs)(`dialog`,{className:`cloud-preview`,ref:r,"aria-label":`录屏回看`,onClose:t,children:[(0,Q.jsx)(`video`,{ref:i,controls:!0,playsInline:!0,autoPlay:!0,"aria-label":`云图录像`,children:(0,Q.jsx)(`track`,{ref:a,kind:`captions`,srcLang:`zh`,label:`环境声`})}),(0,Q.jsxs)(`div`,{children:[(0,Q.jsx)(n,{onClick:()=>r.current?.close(),children:`继续看云`}),(0,Q.jsx)(n,{primary:!0,onClick:()=>{i.current&&c(i.current.src,`云图.${e.blob.type.includes(`mp4`)?`mp4`:`webm`}`)},children:`保存视频`})]})]})}function Ae(){let e=(0,H.useRef)(null),t=(0,H.useRef)(null),p=(0,H.useRef)(null),m=(0,H.useRef)(null),h=(0,H.useRef)(null),[g,_]=(0,H.useState)(()=>j(window.matchMedia(`(prefers-reduced-motion: reduce)`).matches)),[v]=(0,H.useState)(g),y=(0,H.useRef)({target:v.altitude,frame:0}),[b,x]=(0,H.useState)(``),[S]=(0,H.useState)(()=>Ee(x)),[C,w]=(0,H.useState)(!1),[T,E]=(0,H.useState)(64),D=typeof AudioContext<`u`,[O,k]=(0,H.useState)(null),[M,F]=(0,H.useState)(null),[L,B]=(0,H.useState)(!1),[te,V]=(0,H.useState)(``),U=(0,H.useCallback)(e=>{let t=e.altitude??(e.paused?y.current.target:void 0);t!==void 0&&(cancelAnimationFrame(y.current.frame),y.current={target:t,frame:0}),_(n=>({...n,...e,altitude:t??n.altitude}))},[]),W=e=>U({...N[e],scene:e,lapse:!1}),G=e=>W(Oe[(Oe.indexOf(g.scene)+e+Oe.length)%Oe.length]),K=()=>U({paused:!g.paused});function q(){C?w(!1):S.enable()&&(T||E(64),w(!0),g.paused&&x(`播放天空时会响起环境声。`))}let J=M!==null,re=()=>{W(g.scene),p.current?.reset()},ie=(0,H.useCallback)(()=>h.current?.stop(),[]),ae=(0,H.useEffectEvent)(e=>{if(e.defaultPrevented||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;let{deltaMode:t,deltaX:n,deltaY:r}=e;if(Math.abs(n)>=Math.abs(r))return;let i=y.current,a=I(i.target,r,t);if(a===i.target)return;if(e.preventDefault(),g.paused||window.matchMedia(`(prefers-reduced-motion: reduce)`).matches){U({altitude:a});return}if(i.target=a,i.frame)return;let o=g.altitude,s=performance.now(),c=e=>{let t=R(o,i.target,e-s);s=e,o=t,_(e=>({...e,altitude:t})),i.frame=t===i.target?0:requestAnimationFrame(c)};i.frame=requestAnimationFrame(c)});(0,H.useEffect)(()=>{let t=e.current;if(t)return t.addEventListener(`wheel`,ae,{passive:!1}),()=>{t.removeEventListener(`wheel`,ae),cancelAnimationFrame(y.current.frame)}},[]),(0,H.useEffect)(()=>{let e=t.current;if(!e)return;p.current=be(e,v,V,S),p.current?e.getContext(`webgl2`)||x(`已切换到轻量天空`):V(`无法打开画布，请重新加载。`);let n=()=>{S.active(!1),ie(),V(`画面暂时中断，正在恢复…`)},r=()=>{S.active(!0),V(``),p.current?.reset()};return e.addEventListener(`webglcontextlost`,n),e.addEventListener(`webglcontextrestored`,r),()=>{e.removeEventListener(`webglcontextlost`,n),e.removeEventListener(`webglcontextrestored`,r),h.current?.dispose(),p.current?.dispose(),S.dispose(),p.current=null}},[v,S,ie]),(0,H.useEffect)(()=>{S.set(C?T:0,g.paused||!!O)},[S,C,T,g.paused,O]),(0,H.useEffect)(()=>{p.current?.set({...g,paused:g.paused||!!O})},[g,O]),(0,H.useEffect)(()=>{let e=window.matchMedia(`(prefers-reduced-motion: reduce)`),t=()=>{U(e.matches?{reduced:!0,paused:!0,lapse:!1}:{reduced:!1})},n=e=>{e.key===`Escape`&&B(!1)};return e.addEventListener(`change`,t),window.addEventListener(`keydown`,n),()=>{e.removeEventListener(`change`,t),window.removeEventListener(`keydown`,n)}},[U]),(0,H.useEffect)(()=>{if(!g.lapse||g.paused||O)return;let e=performance.now(),t=window.setInterval(()=>{let t=performance.now(),n=Math.min(250,t-e);e=t,document.hidden||_(e=>({...e,hour:(e.hour+n/2400)%24}))},80);return()=>window.clearInterval(t)},[g.lapse,g.paused,O]),(0,H.useEffect)(()=>{if(!J)return;let e=performance.now(),t=window.setInterval(()=>{let t=Math.floor((performance.now()-e)/1e3);t>=120?ie():F(t)},250),n=()=>{document.hidden&&ie()};return document.addEventListener(`visibilitychange`,n),()=>{window.clearInterval(t),document.removeEventListener(`visibilitychange`,n)}},[J,ie]),(0,H.useEffect)(()=>{if(!b)return;let e=window.setTimeout(()=>x(``),2700);return()=>window.clearTimeout(e)},[b]);function Y(){if(J)ie();else if(t.current&&!h.current)try{let e=S.track();C&&!e&&x(`此浏览器只能录下画面。`),h.current=l(t.current,e,e=>{h.current=null,p.current?.lock(!1),F(null);let t=S.finish();e?k({blob:e,captions:t}):x(`这次没能录下画面，请试试拍照。`)}),p.current?.lock(!0),F(0)}catch{S.finish(),x(`浏览器无法录屏，请试试拍照。`)}}function oe(){t.current?.toBlob(e=>{if(!e){x(`照片保存失败，请再试一次。`);return}let t=URL.createObjectURL(e);c(t,`云图-${N[g.scene].name}.png`),window.setTimeout(()=>URL.revokeObjectURL(t),2e4)})}function X(e){let t=e.currentTarget.getBoundingClientRect();return{x:z((e.clientX-t.left)/t.width),y:z(1-(e.clientY-t.top)/t.height)}}function se(e){if(!e.isPrimary||e.button!==0)return;let{x:t,y:n}=X(e),r=ee(g.hour,g.altitude),i=e.currentTarget;i.matches(`:focus-visible`)&&i.blur(),i.setPointerCapture(e.pointerId);let a=g.brush===`wind`&&Math.hypot((r.x-t)*i.clientWidth,(r.y-n)*i.clientHeight)<Math.max(26,i.clientHeight*.05);m.current={id:e.pointerId,x:t,y:n,light:a,moon:ne(g.hour),time:e.timeStamp},a?U({lapse:!1}):p.current?.push({fromX:t,fromY:n,toX:t,toY:n})}function ce(e){let t=m.current;if(!t||t.id!==e.pointerId)return;let{x:n,y:r}=X(e);t.light?U({hour:A(n,r,g.altitude,t.moon)}):p.current?.push({fromX:t.x,fromY:t.y,toX:n,toY:r,milliseconds:e.timeStamp-t.time}),t.time=e.timeStamp,t.x=n,t.y=r}return(0,Q.jsx)(`div`,{className:`cloud-atlas`,"data-hidden":L,children:(0,Q.jsxs)(d,{label:`天气`,panel:(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsxs)(r,{title:`天空`,children:[(0,Q.jsx)(`div`,{className:`cloud-presets`,children:Oe.map(e=>(0,Q.jsx)(n,{active:e===g.scene,onClick:()=>W(e),children:N[e].name},e))}),(0,Q.jsx)(i,{label:`时间`,value:g.hour,min:0,max:24,step:.05,format:P,onChange:e=>U({hour:e,lapse:!1})}),(0,Q.jsx)(i,{label:`飞行高度`,value:Math.round(g.altitude),min:0,max:100,step:1,format:e=>e===0?`草坡`:e===100?`云端`:`${e}%`,onChange:e=>U({altitude:e})}),(0,Q.jsx)(o,{label:`延时摄影`,checked:g.lapse,onChange:e=>U({lapse:e,paused:!e&&g.paused})})]}),(0,Q.jsxs)(r,{title:`风和云`,children:[(0,Q.jsx)(i,{label:`云量`,value:g.cover,min:0,max:100,step:1,format:e=>`${e}%`,onChange:e=>U({cover:e})}),(0,Q.jsx)(i,{label:`风速`,value:g.wind,min:-60,max:60,step:1,format:e=>e===0?`无风`:(e<0?`向左 `:`向右 `)+Math.abs(e),onChange:e=>U({wind:e})}),(0,Q.jsx)(i,{label:`笔触大小`,value:g.radius,min:4,max:24,step:1,onChange:e=>U({radius:e})})]}),(D||g.scene===`storm`)&&(0,Q.jsxs)(r,{title:g.scene===`storm`?D?`声音与雷电`:`雷电`:`声音`,children:[D&&(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)(o,{label:`环境声`,checked:C,onChange:q}),(0,Q.jsx)(i,{label:`环境音量`,value:T,min:0,max:100,step:1,format:e=>`${e}%`,onChange:e=>{E(e),e?!C&&S.enable()&&w(!0):w(!1)}})]}),g.scene===`storm`&&(0,Q.jsx)(i,{label:`雷电强度`,value:g.lightning,min:0,max:100,step:1,format:e=>e===0?`关闭`:`${e}%`,onChange:e=>U({lightning:e})})]}),(0,Q.jsx)(r,{title:`画质`,defaultOpen:!1,children:(0,Q.jsx)(a,{label:`画质`,value:g.quality,options:[{value:`light`,label:`流畅`},{value:`auto`,label:`自动`},{value:`fine`,label:`细腻`}],onChange:e=>U({quality:e})})})]}),panelFooter:e=>(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)(n,{onClick:re,children:`重置天空`}),(0,Q.jsx)(n,{primary:!0,onClick:e,children:`看云`})]}),children:[(0,Q.jsx)(`button`,{ref:e,type:`button`,"aria-label":`互动天空`,className:`cloud-stage`,"data-brush":g.brush,onPointerDown:se,onPointerMove:ce,onLostPointerCapture:()=>{m.current=null},onKeyDown:e=>{let t=e.key;t===` `?(e.preventDefault(),e.repeat||K()):[`ArrowUp`,`ArrowDown`,`ArrowLeft`,`ArrowRight`,`Enter`].includes(t)&&(e.preventDefault(),p.current?.push({fromX:.34,fromY:.55,toX:.34+(t===`ArrowRight`?.18:t===`ArrowLeft`?-.18:0),toY:.55+(t===`ArrowUp`?.16:t===`ArrowDown`?-.16:0)}))},children:(0,Q.jsx)(`canvas`,{ref:t})}),!L&&(0,Q.jsxs)(`div`,{className:`cloud-corner`,children:[(0,Q.jsxs)(`div`,{className:`cloud-change`,children:[(0,Q.jsx)(n,{"aria-label":`上一个场景`,onClick:()=>G(-1),children:(0,Q.jsx)($,{name:`left`})}),(0,Q.jsx)(`span`,{"aria-live":`polite`,children:N[g.scene].name}),(0,Q.jsx)(n,{"aria-label":`下一个场景`,onClick:()=>G(1),children:(0,Q.jsx)($,{name:`right`})})]}),(0,Q.jsxs)(`div`,{className:`cloud-time`,children:[(0,Q.jsx)($,{name:ne(g.hour)?`moon`:`sun`}),(0,Q.jsx)(s,{"aria-label":`天色`,min:0,max:24,step:.05,value:g.hour,"aria-valuetext":P(g.hour),onChange:e=>U({hour:e.target.valueAsNumber,lapse:!1})}),(0,Q.jsx)(`span`,{children:P(g.hour)})]})]}),(!L||J)&&(0,Q.jsxs)(f,{label:`云图工具`,children:[!L&&(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsxs)(n,{active:g.brush===`wind`,onClick:()=>U({brush:`wind`}),children:[(0,Q.jsx)($,{name:`wind`}),`拨云`]}),(0,Q.jsxs)(n,{active:g.brush===`paint`,onClick:()=>U({brush:`paint`}),children:[(0,Q.jsx)($,{name:`paint`}),`造云`]}),(0,Q.jsx)(`span`,{className:`cloud-rule`}),D&&(0,Q.jsx)(n,{title:C?`静音`:`开启环境声`,"aria-label":C?`静音`:`开启环境声`,onClick:q,children:(0,Q.jsx)($,{name:C?`sound`:`mute`})}),(0,Q.jsx)(n,{title:g.paused?`播放`:`暂停`,"aria-label":g.paused?`播放`:`暂停`,onClick:K,children:(0,Q.jsx)($,{name:g.paused?`play`:`pause`})}),(0,Q.jsx)(n,{title:`重置天空`,"aria-label":`重置天空`,onClick:re,children:(0,Q.jsx)($,{name:`reset`})}),(0,Q.jsx)(`span`,{className:`cloud-rule`}),(0,Q.jsx)(n,{title:`拍照`,"aria-label":`拍照`,onClick:oe,children:(0,Q.jsx)($,{name:`camera`})})]}),u()&&(0,Q.jsxs)(n,{title:J?`停止录屏`:`录屏`,"aria-label":J?`停止录屏`:`录屏`,primary:J,className:J?`cloud-recording`:``,onClick:Y,children:[(0,Q.jsx)($,{name:J?`stop`:`movie`}),M!==null&&(0,Q.jsxs)(`span`,{children:[M,`s`]})]})]}),(0,Q.jsx)(n,{className:`cloud-focus`,"aria-label":L?`显示工具`:`隐藏工具`,title:L?`显示工具`:`隐藏工具`,onClick:()=>B(!L),children:(0,Q.jsx)($,{name:L?`show`:`hide`})}),(b||te)&&(0,Q.jsx)(`p`,{className:`cloud-notice`,role:`status`,children:te||b}),O&&(0,Q.jsx)(ke,{clip:O,close:()=>k(null)})]})})}export{Ae as default};