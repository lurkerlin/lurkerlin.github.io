import{r as e}from"./rolldown-runtime.BLXQ4ufn.js";import{t}from"./react.DCcXTWyA.js";import{t as n}from"./button.DiS1_5_4.js";import{t as r}from"./DemoShell.Bd1da6iA.js";import{A as i,C as a,D as o,E as s,M as c,O as l,S as u,T as d,a as f,b as p,c as m,d as h,f as g,i as _,j as v,k as y,l as b,m as x,n as S,o as C,r as w,s as T,t as E,u as D,x as O}from"./geometry.DGcF7QJh.js";import{$ as k,It as A,Nt as j,O as M,Q as N,Qt as P,Tt as F,Zt as I,d as L,st as R,u as z,w as B}from"./three.module.D9d03oeT.js";import{t as ee}from"./jsx-runtime.DeJmsdMv.js";import{i as te,l as ne,u as V}from"./panel.CBOLcksB.js";import{a as re,s as H,t as ie}from"./react-three-fiber.esm.C4yGLpyO.js";import{t as ae}from"./visibility.b8OZs25o.js";var U=e(t(),1),W=ee(),oe=`glint:album:1`;function se(){try{let e=JSON.parse(localStorage.getItem(oe)??`{}`),t={};for(let{id:n}of o)Number.isSafeInteger(e?.[n])&&e[n]>0&&(t[n]=e[n]);return t}catch{return{}}}function ce(){let[e,t]=(0,U.useState)(se),[n,r]=(0,U.useState)([]),[a,o]=(0,U.useState)(!1);(0,U.useEffect)(()=>{let e=e=>{!a&&e.key===oe&&t(se())};return window.addEventListener(`storage`,e),()=>window.removeEventListener(`storage`,e)},[a]);function s(n){let{counts:s,fresh:c}=i(a?e:se(),n);r(c),t(s);try{localStorage.setItem(oe,JSON.stringify(s)),o(!1)}catch{o(!0)}}return{counts:e,fresh:n,collect:s,temporary:a}}function le({card:e}){let t=(0,U.useRef)(null);return(0,U.useEffect)(()=>{let n=t.current?.getContext(`2d`);if(!n)return;let{art:r,character:i,frame:o}=a(e);for(let e of[r,i,o])n.drawImage(e.image,0,0,400,560)},[e]),(0,W.jsx)(`canvas`,{ref:t,width:`400`,height:`560`,"aria-label":e.name})}function ue({counts:e,fresh:t,temporary:r}){let i=(0,U.useRef)(null),[a,s]=(0,U.useState)(!1),[c,u]=(0,U.useState)(),d=Object.keys(e).length;return(0,W.jsxs)(W.Fragment,{children:[(0,W.jsxs)(n,{className:`pack-book`,onClick:()=>{s(!0),u(void 0),i.current?.showModal()},children:[`图鉴 `,d,`/`,o.length]}),(0,W.jsxs)(`dialog`,{ref:i,className:`pack-album`,"aria-label":`GLINT 收藏图鉴`,onClose:()=>s(!1),children:[(0,W.jsxs)(`header`,{children:[(0,W.jsxs)(`strong`,{children:[`GLINT　/`,d===o.length?`全套集齐`:`已收集 ${d} / ${o.length}`]}),(0,W.jsx)(n,{onClick:()=>i.current?.close(),children:`完成`})]}),a&&(0,W.jsx)(`div`,{className:`pack-pages`,children:o.map(r=>(0,W.jsxs)(n,{disabled:!e[r.id],active:c===r,onClick:()=>u(r),children:[e[r.id]?(0,W.jsx)(le,{card:r}):(0,W.jsxs)(`span`,{children:[`0`,r.number]}),(0,W.jsx)(`small`,{children:e[r.id]?`${t.includes(r.id)?`新 · `:``}${r.name} ×${e[r.id]}`:`待发现`})]},r.id))}),(0,W.jsx)(`p`,{"aria-live":`polite`,children:c?`${c.name} · ${y[c.rarity].label} · ${l[c.finish]}　${c.flavor}`:`亮卡后自动收录，点卡片查看初始工艺和角色小传。`}),r&&(0,W.jsx)(`small`,{children:`浏览器未能保存进度，本次收藏仅在当前页面有效。`})]})]})}var de=Object.keys(l),fe={gloss:`一层透明亮膜。斜着看，白色高光会掠过画面。`,pearl:`像贝壳内侧的光，细闪藏在柔和的浅彩里。`,galaxy:`两种大小的闪粉散在彩带上，转动时亮起一片星群。`,dots:`一排排圆点随角度变色，像印刷网点里的彩虹。`,sunburst:`彩光从画面中心向外展开，转动时沿放射纹游走。`,chrome:`冷银底上有细密的拉丝，明暗反差最强。`},pe={idle:`复制 JSON`,copied:`已复制`,failed:`复制失败`};function me({cards:e,selected:t,select:r,look:i,change:a,reset:o,edited:s,original:c,compare:u,sparkles:d,setSparkles:f}){let[m,h]=(0,U.useState)(`galaxy`),_=e[t],v=_?i.finish:m,b=_?JSON.stringify({card:_.id,...i},null,2):``,S=p(()=>b,pe,b),C=v===`gloss`?[`sheen`,`gloss`]:[`strength`,`sparkle`],w=g.filter(e=>v!==`gloss`||C.includes(e.key)||e.key===`depth`);function T(e){return w.filter(t=>C.includes(t.key)===e).map(({key:e,label:t,min:n,max:r,step:o})=>(0,W.jsx)(ne,{label:t,min:n,max:r,step:o,value:i.settings[e],onChange:t=>a({...i,settings:{...i.settings,[e]:t}})},e))}return(0,W.jsxs)(`div`,{className:`pack-finishes`,children:[_&&(0,W.jsxs)(W.Fragment,{children:[(0,W.jsx)(`fieldset`,{className:`pack-prints`,"aria-label":`本包卡片`,children:e.map((e,i)=>(0,W.jsx)(n,{active:i===t,"aria-label":`查看 ${e.name}`,onClick:()=>r(i),children:(0,W.jsx)(le,{card:e})},e.id))}),(0,W.jsxs)(`div`,{className:`pack-identity`,children:[(0,W.jsx)(`strong`,{children:_.name}),(0,W.jsxs)(`span`,{children:[y[_.rarity].mark,` `,y[_.rarity].label]}),(0,W.jsxs)(`small`,{children:[`#`,String(_.number).padStart(2,`0`)]})]})]}),(0,W.jsx)(`fieldset`,{className:`pack-samples`,"aria-label":`选择卡面工艺`,children:de.map(e=>(0,W.jsxs)(n,{active:v===e,onClick:()=>{_?e===v?u(!1):a({finish:e,settings:x(e)}):h(e)},children:[(0,W.jsx)(`span`,{"data-foil":e,"aria-hidden":`true`}),l[e]]},e))}),_?(0,W.jsxs)(W.Fragment,{children:[(0,W.jsx)(`div`,{className:`pack-adjustments`,children:T(!0)}),(0,W.jsxs)(`div`,{className:`pack-compare`,children:[(0,W.jsx)(n,{active:c,disabled:!s,onClick:()=>u(!c),children:c?`看调整后`:`对比原版`}),(0,W.jsx)(n,{disabled:!s,onClick:o,children:`还原`})]}),(0,W.jsxs)(te,{title:`精细调整`,defaultOpen:!1,children:[T(!1),(0,W.jsx)(n,{onClick:S.copy,children:S.label})]})]}):(0,W.jsxs)(W.Fragment,{children:[(0,W.jsx)(`p`,{"aria-live":`polite`,children:fe[m]}),(0,W.jsx)(`p`,{children:`开包后，选一张卡试试不同工艺。`}),(0,W.jsx)(V,{label:`裂口与卡边闪光`,checked:d,onChange:f})]})]})}var G=()=>({x:0,y:0,z:0,rx:0,ry:0,rz:0,s:1}),K=e=>Math.min(1,Math.max(0,e)),q=(e,t,n)=>e+(t-e)*n,he=e=>1-(1-e)**3,ge=e=>e**3,_e=e=>e<.5?4*e**3:1-(-2*e+2)**3/2,ve=e=>1+2.5*(e-1)**3+1.5*(e-1)**2;function ye(e,t,n){return{x:q(e.x,t.x,n),y:q(e.y,t.y,n),z:q(e.z,t.z,n),rx:q(e.rx,t.rx,n),ry:q(e.ry,t.ry,n),rz:q(e.rz,t.rz,n),s:q(e.s,t.s,n)}}function be(e,t,n,r){let i=1-Math.exp(-n*r);for(let n of[`x`,`y`,`z`,`rx`,`ry`,`rz`,`s`]){let r=t[n]-e[n];e[n]=Math.abs(r)<1e-4?t[n]:e[n]+r*i}}var xe=.95;function Se(e,t,n){let r=e-(t-1)/2;return{...G(),x:r*(n?.235:.466),y:.08-r*(n?.091:.046)-.025*r*r,z:-.084+.022*e,rz:-r*(n?.125:.15)}}function Ce(e){return e?{halfWidth:1.17,halfHeight:1.34}:{halfWidth:1.79,halfHeight:1.235}}var J={shakeEnd:.12,emergeStart:.12,emergeDuration:.28,dropStart:.12,dropDuration:.47,fanStart:.4,fanDuration:.48,fanStagger:.055,shineDuration:.4};function Y(e){return J.fanStart+e*J.fanStagger+J.fanDuration}function we(e){return Y(e-1)+J.shineDuration}var Te=.028;function Ee(e){let t=G(),n=K(e/J.shakeEnd),r=Math.sin(n*2*Math.PI)*(1-n),i=_e(K((e-J.dropStart)/J.dropDuration));t.y=-i*4-r*.05,t.x=r*.054,t.rz=-.043*r-.047*i;let a=G(),o=he(K(e/.55));return a.x=1.35*o,a.y=1.1*o,a.rz=-.54*o,a.z=.21*o,{pack:t,strip:a}}function De(e,t){return{...G(),x:e*.002,y:.052000000000000005+(e-(t-1)/2)*.008,z:((t-1)/2-e)*.017,ry:Math.PI,s:1.066}}function Oe(e,t,n,r,i=!1){let a=De(t,n);if(e<=J.emergeStart)return a;let o=_e(K((e-J.emergeStart)/J.emergeDuration));a.y+=o*(i?.04:.32);let s=t-(n-1)/2,c=J.fanStart,l=Y(n-1),u=_e(K((e-c)/.31)),d=K((e-c-.1)/(l-c-.28)),f=Math.PI*(1-d*d*(3-2*d)),p=Math.sin(f),m=s*.27*p*u,h=K(1-(Y(t)-e)/.25),g=h*h*(3-2*h),_=ye(a,r,u);return _.y=q(a.y,r.y,.64*u+.36*g),i?(_.z=r.z,_.ry=0,_):(_.ry=f+m,_.rz=r.rz*g,_.z=q(a.z,r.z,.5+.5*Math.cos(f))+.65*p+.19*u*(1-g),_)}var ke={duration:.31,stagger:.035};function Ae(e){return ke.duration+(e-1)*ke.stagger}function je(e,t,n,r){let i=t-(n-1)/2,a=ge(K((e-t*ke.stagger)/ke.duration));return{...r,y:r.y-a*4.4,z:r.z-a*.4,rz:r.rz+i*.5*a}}var Me=.41;function Ne(e){return q(-3.6,0,ve(K(e/Me)))}var Pe=`
  attribute float sheet;
  attribute float toEdge;
  varying vec3 vNormal;
  varying vec3 vEye;
  varying vec2 vUv;
  varying float vSide;
  varying float vCut;
  void main() {
    vUv = uv;
    vSide = sheet;
    vCut = toEdge;
    vNormal = normalMatrix * normal;
    vec4 pos = modelViewMatrix * vec4(position, 1.0);
    vEye = -pos.xyz;
    gl_Position = projectionMatrix * pos;
  }
`,Fe=`
  uniform sampler2D uPrint;
  uniform sampler2D uGrain;
  uniform float uFront;
  uniform float uRelease;
  uniform float uStrip;
  varying vec3 vNormal;
  varying vec3 vEye;
  varying vec2 vUv;
  varying float vSide;
  varying float vCut;
  const vec2 size = vec2(${f}, ${w});
  const float tau = 6.283185307;

  float bell(float x) { return exp(-x*x); }
  float band(float x, float radius) { return bell(x / radius); }

  // Softbox, strip lights, and dark flags in reflection space. Convolve the
  // short and long axes separately so the pressed ribs have a thin sheen.
  float box(vec2 ray, vec2 center, vec2 width) {
    vec2 d = (ray - center) / width;
    return exp(-dot(d, d));
  }
  vec3 spectrum(float t) {
    return 0.5 + 0.5 * cos(tau * (t + vec3(0., 0.67, 0.33)));
  }
  vec3 sticker(vec2 pos, vec3 eye, vec3 n, float noise) {
    vec2 p = pos + vec2(0., 0.134);
    vec2 tilt = n.xy - eye.xy * 0.44;
    float angle = atan(p.y, p.x) / tau;
    float order = angle + dot(tilt, vec2(1.12, 0.91)) + 0.009 * noise;
    vec3 hologram = spectrum(order - 0.112);
    hologram = mix(hologram, spectrum(0.185 + 2.0 * order), 0.12);
    float blaze = band(sin(tau * (order - 0.04)), 0.42);
    return vec3(0.14, 0.023, -0.115) * band(order - 0.29, 0.047) + vec3(0.48, 0.565, 0.642) + hologram * vec3(0.467, 0.363, 0.307)
      + 0.044 * noise + 0.068 * blaze;
  }

  void main() {
    vec2 pos = (vUv - 0.5) * size;
    vec3 eye = normalize(vEye);
    vec3 normal = normalize(vNormal) * (gl_FrontFacing ? 1. : -1.);
    vec3 grain = texture2D(uGrain, pos * 2.6).rgb - 0.5;
    vec3 bump = texture2D(uGrain, pos * 0.22).rgb - 0.5;
    float side = size.x * 0.5 - abs(pos.x);
    float end = ${C} - abs(pos.y);
    float jaw = 1. - smoothstep(-0.002, 0.001, end);
    float fine = grain.r + 0.46 * grain.b;
    float rib = tau * (vUv.x * 46.0 + 0.012 * sin(34. * pos.y + 7. * pos.x));
    float corrugation = sin(rib) + 0.42 * sin(2.0 * rib);
    float pitch = 0.169 * corrugation * jaw;
    float groove = 0.5 + 0.5 * cos(rib);
    float rim = band(end + 0.013, 0.007) + 0.36 * band(end + 0.135, 0.006);
    vec2 rough = (grain.rg * 0.021 + bump.rg * 0.010) * (1. + 1.3 * jaw + 0.45 * band(side, 0.1));
    vec3 n = normalize(normal + vec3(rough + vec2(pitch, 0.135 * rim), 0.));
    vec3 r = reflect(-eye, n);
    vec2 ray = r.xy / max(0.56, 0.68 + 0.32 * r.z);
    float light = box(ray, vec2(-0.14, 0.31), vec2(0.86, 0.142));
    float key = box(ray, vec2(-0.14, 0.267), vec2(1.06, 0.061));
    float left = box(ray, vec2(-0.55, 0.07), vec2(0.235, 0.89));
    float right = box(ray, vec2(0.66, 0.03), vec2(0.24, 0.9));
    float window = box(ray, vec2(-0.91, 0.26), vec2(0.18, 0.68));
    float kicker = box(ray, vec2(-1.5, 0.32), vec2(0.12, 0.76));
    float glint = (0.93 * key + 1.08 * left + 0.81 * right + 0.87 * window + 1.7 * kicker) * (1. - 0.43 * jaw);
    glint *= 1. - 0.32 * band(end - 0.033, 0.041);
    float mirror = box(ray, vec2(-0.63, 0.25), vec2(0.058, 0.84))
      + 0.57 * box(ray, vec2(0.7, 0.32), vec2(0.052, 0.94));
    float flag = box(ray, vec2(0.20, -0.43), vec2(0.84, 0.22));
    float fresnel = pow(1.0 - clamp(dot(n, eye), 0.0, 1.0), 4.0);
    float roughness = clamp(0.23 + 0.09 * fine - 0.064 * jaw, 0.11, 0.33);
    // Dyed metal under a slightly rough clear carrier. The silver back takes
    // the same light sources through broad warm and cool reflected bands.
    float field = 0.95 + 0.045 * sin(pos.x * 9. + pos.y * 4.) + 0.035 * bump.z;
    vec3 red = vec3(0.703, 0.105, 0.025) * field;
    red *= 1.0 - 0.30 * flag - 0.26 * jaw * (1. - groove) - 0.39 * band(side, 0.015);
    red *= 1. - 0.15 * band(end, 0.012);
    red *= 1. - 0.20 * band(end - 0.045, 0.064) * (1. - smoothstep(-0.28, 0., ray.y));
    red += vec3(0.30, 0.19, 0.069) * light;
    red += vec3(0.44, 0.36, 0.22) * glint * (1.25 - roughness);
    red += vec3(0.52, 0.41, 0.29) * (mirror * (1. - 0.84 * jaw) + fresnel);
    red += vec3(0.24, 0.159, 0.094) * box(ray, vec2(-0.12, 0.16), vec2(0.99, 0.21)) * band(end - 0.16, 0.115);
    // The inward fold catches a second, narrower strip of the softbox.
    float fold = band(end - 0.054 - 0.005 * cos(pos.x * 4.7) - 0.013 * ray.y, 0.012);
    red += vec3(0.25, 0.091, 0.054) * fold * smoothstep(0.02, 0.17, side) * smoothstep(0., 0.2, ray.y);
    red += vec3(0.075, 0.036, 0.017) * groove * jaw;
    red *= 1. - jaw * vec3(0.14, 0.41, 0.53);
    float line = band(end + 0.002, 0.002) * smoothstep(-0.7, 0.6, ray.y);
    red += vec3(0.63, 0.415, 0.24) * (line + jaw * pow(groove, 14.) * (0.09 + 0.24 * left));
    red += vec3(1.22, 0.98, 0.81) * pow(groove, 6.) * rim * (0.86 + 0.4 * grain.r + 0.26 * sin(117. * pos.x) + 0.24 * ray.x);
    red += vec3(0.15, 0.037, 0.009) * (rim + 0.55 * groove * jaw);
    red += vec3(0.098, 0.077, 0.058) * fine;
    float torn = max(uRelease, smoothstep(0., 0.028, uFront - pos.x));
    float edge = torn * (1. - smoothstep(0.001, 0.004, vCut));
    float curl = band(vCut, 0.045) * torn;
    bool inside = (vSide > 0.) != gl_FrontFacing;
    vec3 col = red;
    if (inside) {
      // Softbox and table reflected in the metal. The free web has diagonal
      // stress lines, with the pressed ribs confined to the jaws.
      vec2 axis = vec2(pos.x + 0.71 * vCut, vCut - 0.25 * pos.x);
      vec2 crease = texture2D(uGrain, axis * vec2(0.065, 0.034)).rg - 0.5;
      vec2 foil = ray + (crease * 0.29 + bump.xy * 0.065) * (1. - jaw);
      float h = dot(foil, vec2(0.67, 0.74));
      float glancing = band(h + 0.15, 0.18) + 0.61 * band(h - 0.6, 0.072);
      float bounce = band(foil.x - 0.34 * foil.y + 0.36, 0.10);
      float backing = 0.39 + 0.12 * foil.y + 0.13 * fine;
      vec3 silver = vec3(1., 0.94, 0.87) * (backing + 0.68 * glancing + 0.46 * bounce);
      silver += vec3(0.92, 0.85, 0.79) * box(foil, vec2(-1.18, -0.7), vec2(0.31, 0.53));
      silver += vec3(0.82, 0.74, 0.68) * box(foil, vec2(-0.41, -1.33), vec2(0.24, 0.43));
      silver += vec3(0.86, 0.84, 0.79) * band(foil.x + 0.18 * foil.y - 1.17, 0.21);
      silver += vec3(0.68, 0.58, 0.49) * band(foil.y - 0.24 * foil.x - 0.20, 0.039);
      float pinched = smoothstep(0.005, 0.10, vCut) + 0.4 * band(uFront - pos.x, 0.15);
      col = silver * (1. - 0.62 * pinched) + vec3(0.128, 0.071, 0.034) * curl;
    }
    if (!inside && vSide > 0. && uStrip < 0.5) {
      vec3 ink = texture2D(uPrint, vUv).rgb;
      float cover = clamp(ink.r + ink.g + ink.b, 0., 1.);
      float white = ink.r;
      float black = ink.b * (1. - ink.r) * (1. - ink.g);
      float blush = ink.g * ink.b;
      vec3 pigment = vec3(0.88, 0.845, 0.81) + 0.041 * fine + 0.07 * light;
      vec3 print = mix(sticker(pos, eye, n, fine), pigment, white);
      print = mix(print, vec3(0.12, 0.114, 0.128) + 0.09 * light, black);
      print = mix(print, vec3(0.96, 0.38, 0.53), blush * 1.4 * (1. - white));
      vec3 offset = texture2D(uPrint, vUv + vec2(-0.0014, 0.0011)).rgb;
      float emboss = clamp(offset.r + offset.g + offset.b, 0., 1.) - cover;
      emboss += 0.49 * (offset.g - ink.g);
      col = mix(col, print, cover) - 0.27 * emboss;
    }
    col = mix(col, vec3(1., 0.95, 0.83) * (0.92 + 0.32 * fine), edge);
    // Smooth highlight shoulder, preserving the deep red body colour.
    vec3 excess = max(col - 0.89, 0.);
    col = min(col, 0.89) + 0.11 * (1. - exp(-excess * 9.1));
    gl_FragColor = vec4(col, 1.);
  }
`;function Ie(e){let t=d(),n={value:-f/2},r={value:0},i=i=>new A({vertexShader:Pe,fragmentShader:Fe,side:2,toneMapped:!1,uniforms:{uGrain:{value:e},uPrint:{value:t},uFront:n,uRelease:r,uStrip:{value:Number(i)}}}),a=i(!1),o=i(!0);return{body:a,strip:o,front:n,release:r,dispose(){a.dispose(),o.dispose(),t.dispose()}}}function Le(){return(0,U.useMemo)(()=>{let e=new z(new Float32Array(9),3),t=new z(new Float32Array(3),1),n=new P,r=new L;r.setAttribute(`position`,e),r.setAttribute(`radius`,t);let i=new A({depthWrite:!1,transparent:!0,toneMapped:!1,uniforms:{uHeight:{value:1}},vertexShader:`
        attribute float radius;
        uniform float uHeight;
        void main() {
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
          gl_PointSize = radius * uHeight * projectionMatrix[1][1] / gl_Position.w;
        }
      `,fragmentShader:`
        void main() {
          vec2 p = abs(gl_PointCoord - 0.5) * 2.;
          float r = length(p);
          float ray = exp(-65. * min(p.x, p.y)) * (1. - smoothstep(0.10, 0.97, r));
          float core = exp(-53. * r * r);
          float halo = exp(-4.9 * r);
          gl_FragColor = vec4(1., 0.83 + 0.17 * core, 0.54 + 0.46 * core,
            min(1., 1.55 * core + 1.1 * ray + 0.53 * halo));
        }
      `}),a=new F(r,i);a.frustumCulled=!1,a.renderOrder=3,a.raycast=()=>{};function o(n,r,i,a,o){e.setXYZ(n,r,i,a),t.setX(n,o)}return{points:a,aim(r,s,c,l,u,d){n.set(s,c,l),r.localToWorld(n),a.visible=u>.006,i.uniforms.uHeight.value=d,o(0,n.x,n.y,n.z,u),o(1,n.x+.056,n.y+.028,n.z,u*.44),o(2,n.x-.038,n.y-.052,n.z,u*.32),e.needsUpdate=t.needsUpdate=!0},dispose(){i.dispose(),r.dispose()}}},[])}function Re(){let e=c(187),t=new Uint8Array(262144);for(let n=0;n<t.length;n++)t[n]=256*e();let n=new B(t,256,256);return n.wrapS=n.wrapT=j,n.magFilter=N,n.minFilter=k,n.generateMipmaps=!0,n.needsUpdate=!0,n}function ze(e){return new A({depthWrite:!1,toneMapped:!1,uniforms:{uGrain:{value:e},uAspect:{value:1}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = vec4(position.xy * 2., 0.999, 1.);
      }
    `,fragmentShader:`
      varying vec2 vUv;
      uniform sampler2D uGrain;
      uniform float uAspect;
      float bell(float v) { return exp(-v * v); }
      void main() {
        vec2 sheet = vec2(uAspect, 1.);
        vec2 p = vUv * sheet;
        vec2 q = vec2(0.72 * p.x + 0.69 * p.y, 0.72 * p.y - 0.69 * p.x);
        vec3 grain = texture2D(uGrain, q * 3.5).rgb - 0.5;
        vec3 pulp = texture2D(uGrain, q * vec2(1.25, 3.)).rgb - 0.5;
        vec3 thread = texture2D(uGrain, q * vec2(0.55, 4.8)).rgb;
        float fibre = 0.041 * dot(grain, vec3(1., 0.6, 0.45)) + 0.027 * pulp.r
                    + 0.028 * (thread.g - thread.b) + 0.012 * (texture2D(uGrain, q * 0.31).r - 0.5);
        vec2 corner = vec2(p.x, 1. - p.y) / min(1., uAspect * 1.32);
        float frame = bell((corner.y - 0.66 * corner.x - 0.044) / 0.034)
          + bell((corner.y - 0.66 * corner.x - 0.30) / 0.044)
          + bell((corner.y - 0.66 * corner.x + 0.21) / 0.06)
          + bell((corner.x + corner.y * 0.46 - 0.254) / 0.036);
        float shadow = frame * (1. - smoothstep(0.03, 0.57, length(corner)));
        vec3 paper = vec3(0.985, 0.911, 0.824) - vec3(0.047, 0.061, 0.068) * length(vUv - vec2(0.17, 0.74));
        paper += 0.014 * sin(q.x * 6.47 + 0.27) + 0.014 * pulp.b;
        paper -= vec3(0.134, 0.125, 0.118) * shadow;
        float unit = min(1., uAspect * 1.12);
        vec2 mat = vec2(sheet.x - p.x, p.y) / unit;
        vec2 grid = abs(fract(mat * 25. + vec2(0.26, 0.11)) - 0.5);
        vec2 aa = fwidth(mat * 25.);
        vec2 line = (1. - smoothstep(vec2(0.), aa * 1.28, grid)) * min(vec2(1.), 0.021 / aa);
        vec3 green = vec3(0.233, 0.332, 0.285) + 0.39 * max(line.x, line.y);
        float cut = mat.x + mat.y - 0.185;
        float width = fwidth(cut);
        green *= 1. - 0.48 * bell(cut / 0.003);
        vec3 color = mix(green, paper, smoothstep(-0.5 * width, 0.5 * width, cut));
        gl_FragColor = vec4(color + fibre, 1.);
      }
    `})}function Be(e,t,n=!1){return new A({defines:n&&t<2.1?{CURLED:1}:{},transparent:!0,depthWrite:!1,toneMapped:!1,side:2,uniforms:{uHalf:{value:new I(e/2,t/2)},uStrength:{value:1},uReceiver:{value:-.1},uRed:{value:Number(n)},uMouth:{value:-2}},vertexShader:`
      uniform vec2 uHalf;
      uniform float uReceiver;
      #ifdef CURLED
        attribute vec3 bend;
      #endif
      varying float vHeight;
      varying vec2 vLocal;
      void main() {
        vLocal = position.xy * (2. * uHalf + 1.1);
        vec3 point = vec3(vLocal, 0.);
        #ifdef CURLED
          point += bend;
        #endif
        vec4 world = modelMatrix * vec4(point, 1.);
        vHeight = max(0., world.z - uReceiver);
        #ifdef CURLED
          world.xy += vec2(0.20, -0.81) * vHeight;
        #else
          world.xy += vec2(0.48, -0.81) * min(vHeight, 0.46);
        #endif
        world.z = uReceiver;
        gl_Position = projectionMatrix * viewMatrix * world;
      }
    `,fragmentShader:`
      uniform vec2 uHalf;
      uniform float uStrength;
      uniform float uRed;
      uniform float uMouth;
      varying float vHeight;
      varying vec2 vLocal;
      float box(vec2 p, float r) {
        vec2 d = abs(p) - uHalf + r;
        // The upper caster recedes with the tear, leaving a soft shadow under the curl.
        if (p.y > 0.) d.y += ${w/2-_} * smoothstep(-0.08, 0.08, uMouth - p.x);
        return min(max(d.x, d.y), 0.) + length(max(d, 0.)) - r;
      }
      float coverage(float d, float w) { return 1. - smoothstep(-w, w, d); }
      void main() {
        float r = mix(0.065, 0.022, uRed);
        float h = min(vHeight, 0.48);
        float contact = box(vLocal + vec2(0.44, -0.67) * h, r);
        float projected = box(vLocal, r);
        float ao = coverage(contact, 0.023 + h * 0.64);
        float penumbra = coverage(projected, 0.012 + h * 0.52);
        float diffuse = coverage(projected, 0.087 + h * 0.79);
        float alpha = (0.38 * ao + 0.64 * penumbra + 0.23 * diffuse) * uStrength / (1. + h * 2.6);
        float bleed = exp(-abs(contact) * 12.) * uRed * exp(-4.8 * h);
        vec3 color = vec3(0.19, 0.079, 0.036) + vec3(0.14, 0.046, 0.014) * bleed;
        float bounce = bleed * uStrength * (1. - smoothstep(0.055, 0.51, alpha));
        color = mix(color, vec3(1., 0.21, 0.055), min(1., 2.2 * bounce));
        gl_FragColor = vec4(color, min(0.94, alpha + 0.14 * bounce));
      }
    `})}var X=f/2,Ve=.11,He=.95,Ue=()=>({target:0,shown:0,auto:!1,flex:0,velocity:0,lift:0}),Z=e=>Math.min(1,Math.max(0,e)),Q=e=>e*e*(3-2*e);function We(e,t,n=460){e.target=Z(e.target+t/n)}function Ge(e,t){e.auto&&(e.target=Z(e.target+t/He));let n=e.shown,r=1-Math.exp(-105*t);e.shown+=(e.target-e.shown)*r,Math.abs(e.target-e.shown)<.002&&(e.shown=e.target);let i=Math.min(t,1/30),a=390*(Math.max(-3,Math.min(3,(e.shown-n)/Math.max(t,.001)))*.12+e.lift-e.flex);return e.velocity=(e.velocity+a*i)*Math.exp(-15*i),e.flex+=e.velocity*i,e.shown}function Ke(e,t){return e<=0||t<=0?0:Math.min(1,Math.sqrt(e/(2*t)))}var qe=e=>-X+e*f,Je=224,Ye=new Float32Array(225),Xe=new Float32Array(225),Ze=new Float32Array(225),Qe=new Float32Array(225),$e=new Float32Array(225);function et(e,t,n){let r=Q(Z(n*14)),i=Math.hypot(e,t);if(i>.57||e<=-.29)return 0;let a=Math.atan2(t,e),o=a+.11*Math.sin(3*a)+.27*Math.sin(2*a+.4),s=Math.sin(o*4+i*3.7)+.51*Math.sin(o*9-i*5.1);return r*(Q(Z((e+.29)/.19))*Q(Z((.57-i)/.14)))*Math.exp(-i*6.1)*(.038+.028*s*Math.min(1,i*18))}function tt(e,t,n){if(n<=0){t.set(e);return}let r=qe(n);for(let i=0;i<t.length;i+=3){let a=e[i],o=e[i+1];if(o<.805-.58)continue;let s=e[i+2],c=i<t.length/2?1:-1,l=Q(Z((X-Math.abs(a))/.048)),u=r-a,d=Q(Z(u/.55))*Q(Z(1+(o-_)/.47)),f=et(u,o-_,n);t[i]=a+d*(.018+(1-l)*.021),t[i+1]=o-d*(.084+(c>0?.021+.024*Math.sin(6*a+3):-.071)*l),t[i+2]=s+c*l*(f+d*(.035+.012*Math.sin(a*31)))}}function nt(e,t,n,r=0,i=0){if(n<=0){t.set(e);return}let a=qe(n),o=(f+.1)/Je,s=Q(Z((n-.13)/.35)),c=.48+.17*i+.3*(1-s),l=.21+.11*i,u=a,d=0,p=0;Ye[0]=u,Xe[0]=d,Ze[0]=p,Qe[0]=0,$e[0]=0;for(let e=1;e<=Je;e++){let t=e*o,r=Q(Z(t/Ve)),a=n*f-t,m=Q(Z(1-a/.32)),h=Math.exp(-(((a-.31)/.145)**2)),g=.12*Math.sin(9*t)-.15*Math.sin(4.2*t),_=(c*Math.exp(-t*2.7)+.45*g+s*(.38*h-.95*m))*r,v=(l*Math.exp(-t)+.17*Math.sin(6.3*t)+.31*h+(.56+.12*i)*m)*r;u-=Math.cos(_)*Math.cos(v)*o,d+=Math.sin(_)*Math.cos(v)*o,p+=Math.sin(v)*o,Ye[e]=u,Xe[e]=d,Ze[e]=p,Qe[e]=_,$e[e]=v}for(let c=0;c<e.length;c+=3){let l=a-e[c],u=e[c+2],d=e[c+1]-r,f=(c<t.length/2?1:-1)*Q(Z((X-Math.abs(e[c]))/.048))*et(l,d,n);if(l<=0){t[c]=e[c],t[c+1]=e[c+1],t[c+2]=u+f;continue}let p=Math.min(Je,l/o),m=Math.min(223,Math.floor(p)),h=p-m,g=Ye[m]+(Ye[m+1]-Ye[m])*h,_=Xe[m]+(Xe[m+1]-Xe[m])*h,v=Ze[m]+(Ze[m+1]-Ze[m])*h,y=Qe[m]+(Qe[m+1]-Qe[m])*h,b=$e[m]+($e[m+1]-$e[m])*h,x=Q(Z(l/.38)),S=Q(Z(1-d/(w/2-C))),T=Q(Z((e[c]+X)/.07)),E=Math.sign(u)*x*S*T,D=Q(Z(1-(e[c]+X)/.43)),O=x*(.17*Math.sin(8*l)-D*s*(.71+.16*i)),k=d*Math.cos(O)-u*Math.sin(O)+E*(.016+.047*D)*s,A=e[c]+X,j=.012*Math.exp(-(((A-.132+.72*d)/.033)**2))-.009*Math.exp(-(((A-.29-1.25*d)/.018)**2))+.005*Math.exp(-(((A-.55-.63*d)/.044)**2))-.004*Math.exp(-(((A-.88+1.56*d)/.026)**2)),M=d*Math.sin(O)+u*Math.cos(O)+E*j*s,N=M*Math.sin(b);t[c]=g+k*Math.sin(y)*.33+N*Math.cos(y)*.44,t[c+1]=r+_+k*Math.cos(y)-N*Math.sin(y)*.54,t[c+2]=M*Math.cos(b)+v+f}}var rt=18,it=Math.tan(rt*Math.PI/360),at=-.104,ot={finish:`pearl`,settings:{...x(`pearl`),depth:0,iridescence:.3,sparkle:.5,sheen:.4}},st=()=>null;function ct(e){let t=(0,U.useRef)({hovered:null,tilt:{x:0,y:0},packHover:!1,drag:{active:!1,moved:!1,x:0,y:0},tear:{active:!1,lastX:0,startY:0,torn:!1,distance:1,width:1,pointerId:-1},yaw:0,pitch:0,flipped:!1}).current,{phase:n,onFocus:r}=e,[i,a]=(0,U.useState)(()=>$(window.devicePixelRatio,1.35,2));return(0,W.jsxs)(ie,{frameloop:`demand`,camera:{position:[0,0,8],fov:rt},dpr:i,gl:{alpha:!1,antialias:!0},onPointerMissed:()=>{t.drag.moved||n===`focus`&&r(null)},children:[(0,W.jsx)(`ambientLight`,{intensity:1.1}),(0,W.jsx)(`directionalLight`,{position:[-3,4,5],intensity:1.8}),(0,W.jsx)(dt,{...e,interaction:t,setDpr:a})]})}function lt(e){let t={size:[1,E],artCenter:O},n=h(t),r=h(t);for(let e of[n,r])e.material.uniforms.uTable.value=1;return r.material.uniforms.uEdgeFoil.value=1,r.setTextures(u()),r.setLook(ot),{id:e,group:null,front:null,back:null,shadow:null,frontMaterial:n,backMaterial:r,shadowMaterial:Be(1,E),current:G(),from:G(),dim:0}}var $=(e,t,n)=>Math.min(n,Math.max(t,e));function ut(e){return e.reducedMotion?2.5:1}function dt(e){let{cards:t,looks:n,phase:r,focus:i,interaction:o}=e,c=Le();(0,U.useEffect)(()=>()=>c.dispose(),[c]);let l=H(e=>e.camera),d=H(e=>e.size),p=H(e=>e.gl),h=H(e=>e.invalidate),g=(0,U.useRef)({visible:!1,activeUntil:0,resumed:!0,slowFrames:0}),v=(0,U.useRef)(e);(0,U.useEffect)(()=>{let t=v.current;v.current=e,t!==e&&(g.current.activeUntil=performance.now()+1400,g.current.visible&&h())},[h,e]);function y(){let e=v.current;return e.phase===`pack`&&(!x.current||(C.current-O.current)*ut(e)>=.287)}let x=(0,U.useRef)(!1),C=(0,U.useRef)(0),O=(0,U.useRef)(0),k=(0,U.useRef)(0),A=(0,U.useRef)(0),j=(0,U.useRef)(e.flipRequest),N=(0,U.useRef)({shine:!1,done:!1}),P=(0,U.useMemo)(()=>m(),[]),F=(0,U.useMemo)(()=>T(),[]),I=t.length,L=(0,U.useMemo)(()=>Array.from({length:I},(e,t)=>lt(t)),[I]),z=(0,U.useMemo)(()=>{let e=Re(),t=Ie(e),n=b(!1),r=b(!0);for(let e of[n,r])for(let t of[`position`,`normal`])e.getAttribute(t).setUsage(M);return{body:n,top:r,grain:e,foil:t,bodyRest:Float32Array.from(n.getAttribute(`position`).array),topRest:Float32Array.from(r.getAttribute(`position`).array),paper:ze(e),shadow:Be(f,w,!0),caster:D(r),stripShadow:Be(f,w/2-_,!0),tilt:{x:0,y:0},tear:Ue(),lastProgress:0,lastFlex:0}},[]),B=(0,U.useRef)(null),ee=(0,U.useRef)(null),te=(0,U.useRef)(null),ne=(0,U.useRef)(null),V=(0,U.useRef)(null),ie=(0,U.useRef)(null);(0,U.useEffect)(()=>()=>{P.dispose(),F.dispose(),z.body.dispose(),z.top.dispose(),z.foil.dispose(),z.grain.dispose(),z.paper.dispose(),z.shadow.dispose(),z.caster.geometry.dispose(),z.stripShadow.dispose()},[P,F,z]),(0,U.useEffect)(()=>()=>{for(let e of L)e.frontMaterial.material.dispose(),e.backMaterial.material.dispose(),e.shadowMaterial.dispose();s()},[L]),(0,U.useEffect)(()=>{let e=new Set(Object.values(u()));t.forEach((t,n)=>{let r=a(t);L[n]?.frontMaterial.setTextures(r);for(let t of Object.values(r))e.add(t)});let n=[...e],r=requestAnimationFrame(i);function i(){let e=n.pop();e&&(p.initTexture(e),r=requestAnimationFrame(i))}return()=>cancelAnimationFrame(r)},[t,p,L]),(0,U.useEffect)(()=>{n.forEach((e,t)=>{L[t]?.frontMaterial.setLook(e)})},[n,L]),(0,U.useEffect)(()=>{if(O.current=C.current,N.current={shine:!1,done:!1},r===`collecting`)for(let e of L)e.from={...e.current};r!==`fan`&&(o.hovered=null),r===`collecting`&&(x.current=!0),r===`pack`&&(o.packHover=!1,Object.assign(o.tear,{active:!1,torn:!1}),Object.assign(z.tear,Ue()),A.current=0,v.current.onProgress(0))},[r,o]),(0,U.useEffect)(()=>{o.yaw=0,o.pitch=0,o.flipped=!1;for(let e of L)e.current.ry=Math.atan2(Math.sin(e.current.ry),Math.cos(e.current.ry))},[i,o,L]),(0,U.useEffect)(()=>{let e=p.domElement,t=o.drag,n=o.tear,r=g.current,i=()=>{r.activeUntil=performance.now()+900,r.visible&&h()},a=r=>{if(!r.isPrimary||r.button!==0)return;i(),n.pointerId=r.pointerId;let a=e.getBoundingClientRect().right-r.clientX,o=Math.max(.1,1-z.tear.target);n.distance=Math.max(n.width*.48,Math.min(n.width,(a-10)/o)),t.active=!0,t.moved=!1,t.x=r.clientX,t.y=r.clientY,n.lastX=r.clientX,n.startY=r.clientY},s=r=>{if(!r.isPrimary||t.active&&r.pointerId!==n.pointerId)return;if((t.active||r.target===e)&&i(),n.active&&t.active){let e=r.clientX-n.lastX;n.lastX=r.clientX,We(z.tear,e,n.distance),z.tear.lift=$((n.startY-r.clientY)/n.width,-.25,.4)}if(!t.active)return;let a=r.clientX-t.x,s=r.clientY-t.y;!t.moved&&Math.hypot(a,s)<6||(t.moved=!0,t.x=r.clientX,t.y=r.clientY,v.current.phase===`focus`&&(o.yaw+=a*.01,o.pitch=$(o.pitch+s*.008,-.7,.7)))},c=e=>{e instanceof PointerEvent&&e.pointerId!==n.pointerId||(t.active=!1,z.tear.lift=0,n.active&&!n.torn&&(n.active=!1,v.current.onScrub(!1)))},l=e=>{e.key===`Escape`&&!e.defaultPrevented&&!document.querySelector(`dialog[open]`)&&!n.torn&&(n.active||z.tear.target>0)&&(se(),i())},u=ae(e,e=>{r.visible=e,r.resumed=!0,e?i():(v.current.audio.current?.pauseTear(),c())});return e.addEventListener(`pointerdown`,a),window.addEventListener(`pointermove`,s),window.addEventListener(`pointerup`,c),window.addEventListener(`pointercancel`,c),window.addEventListener(`blur`,c),window.addEventListener(`keydown`,l),()=>{u(),e.removeEventListener(`pointerdown`,a),window.removeEventListener(`pointermove`,s),window.removeEventListener(`pointerup`,c),window.removeEventListener(`pointercancel`,c),window.removeEventListener(`blur`,c),window.removeEventListener(`keydown`,l)}},[p,o,z,h]);function oe(){let e=o.tear;e.active||e.torn||!y()||(e.active=!0,z.tear.auto=!1,v.current.onScrub(!0))}function se(){o.tear.active=!1,z.tear.auto=!1,z.tear.target=0,v.current.onScrub(!1)}function ce(){let e=o.tear;z.tear.auto=!1,e.torn=!0,e.active=!1,v.current.onScrub(!1),v.current.onOpen()}re((t,n)=>{let r=g.current;if(!r.visible)return;let i=r.resumed?0:Math.min(n,.05),a=p.getPixelRatio();!r.resumed&&a>.75&&(r.slowFrames=Math.max(0,r.slowFrames+(n>.034?1:-1)),(r.slowFrames>=8||p.domElement.width*p.domElement.height>52e5)&&(e.setDpr(Math.max(.75,a*.74)),r.slowFrames=0)),r.resumed=!1,C.current+=i;let s=v.current,u=(C.current-O.current)*ut(s),m=Math.max(1,d.width)/Math.max(1,d.height),h=m<xe,_=Ce(h),b=Math.max(1,d.height),x=d.width<=b*1.12&&b>420?106:0,S=Math.max(.43,1-2*x/b),w=Math.max(1.39,.955/m,1.055/S),T=Math.max(.45,1-(b<450?132:190)/b),E=Math.max(_.halfHeight,_.halfWidth/m,(h?1.01:.97)/T),D=s.phase===`pack`?0:s.phase===`opening`?R.smootherstep(u,.12,.83):1,M=R.lerp(w,E,D),P=M/it+.045;o.tear.width=d.height*f/(M*2),z.paper.uniforms.uAspect.value=m,l.position.z!==P&&(l.position.z=P,r.activeUntil=performance.now()+1200);let F=t.pointer;k.current!==s.autoTear&&y()&&!o.tear.torn&&(k.current=s.autoTear,o.tear.active=!1,z.tear.auto=!0),j.current!==s.flipRequest&&(j.current=s.flipRequest,s.phase===`focus`&&(o.flipped=!o.flipped,s.audio.current?.turn())),c.points.visible=!1,le(u,i,s,F),ue(u,i,s,F,h,m,P,t.camera),s.phase===`opening`?(A.current<I&&u>=Y(A.current)&&(s.audio.current?.deal(A.current),A.current++),!N.current.shine&&u>=Y(I-1)&&(N.current.shine=!0,s.audio.current?.shine()),!N.current.done&&u>=we(I)&&(N.current.done=!0,s.onOpened())):s.phase===`collecting`&&!N.current.done&&u>=Ae(I)+.1&&(N.current.done=!0,s.onCollected());let L=s.phase===`focus`?o.drag.active&&o.drag.moved?`grabbing`:`grab`:s.phase===`pack`&&o.tear.active?`grabbing`:s.phase===`pack`&&o.packHover?`pointer`:o.hovered===null?``:`pointer`;p.domElement.style.cursor!==L&&(p.domElement.style.cursor=L),(s.phase===`opening`||s.phase===`collecting`||o.drag.active||s.phase===`pack`&&(u<.41||z.tear.auto||z.tear.shown!==z.tear.target)||performance.now()<r.activeUntil)&&t.invalidate()});function le(e,t,n,r){let i=B.current,a=ee.current,s=te.current,l=V.current,u=ie.current,d=ne.current;if(!i||!a||!s||!d||!l||!u)return;let f=n.phase===`pack`,m=f||n.phase===`opening`;if(i.visible=s.visible=a.visible=d.visible=m,!m){l.position.set(0,0,0),l.rotation.set(0,0,0),u.position.set(0,0,0);return}let h=o.tear.active||z.tear.auto,g=f&&!h&&!n.reducedMotion&&!z.tear.target?1:0;z.tilt.x=R.damp(z.tilt.x,-r.y*.125*g,12,t),z.tilt.y=R.damp(z.tilt.y,r.x*.16*g,12,t);let v=z.tear.shown,y=f?Ge(z.tear,t):z.tear.shown;y!==v&&n.onProgress(y),f&&n.audio.current?.tear(v,h?Ke(y-v,t):0),f&&y>=1&&!o.tear.torn&&ce();let b=f&&x.current&&!n.reducedMotion?Ne(e):0,S=f?null:Ee(e),C=Math.sin(Math.PI*y),w=Te+b-.034*C,T=Math.abs(z.tilt.x)+.75*Math.abs(z.tilt.y)+.03*C;i.position.set(S?.pack.x??0,w+(S?.pack.y??0),T),i.rotation.set(z.tilt.x,z.tilt.y,(S?.pack.rz??0)+.043*C);let E=S?.strip??G();if(a.position.set(E.x,w+E.y,T+E.z),a.rotation.set(z.tilt.x,z.tilt.y,E.rz+.043*C),n.sparkles&&!n.reducedMotion&&p.getPixelRatio()>.8&&y>.17){let t=Math.max(-.5,qe(y)-.48),n=(f?R.smoothstep(y,.17,.34):1-R.smoothstep(e,.04,.34))*(.081+.018*Math.cos(y*35));c.aim(i,t,.755,.142,n,p.domElement.height)}z.foil.front.value=qe(y),z.foil.release.value=f?0:Math.min(1,e/.05);let D=(z.tear.flex+Math.sin(25*e))*Math.exp(-5*e),O=n.reducedMotion?0:f?z.tear.flex:D;if(y!==z.lastProgress){let e=z.body.getAttribute(`position`);tt(z.bodyRest,e.array,y),e.needsUpdate=!0,z.body.computeVertexNormals()}if(y!==z.lastProgress||Math.abs(O-z.lastFlex)>4e-4){let e=z.top.getAttribute(`position`);nt(z.topRest,e.array,y,_,O),e.needsUpdate=!0,z.top.computeVertexNormals(),z.caster.update(),z.lastFlex=O,z.lastProgress=y}s.position.copy(i.position),s.rotation.copy(i.rotation),z.shadow.uniforms.uStrength.value=.97,z.shadow.uniforms.uMouth.value=f?qe(y):2,d.position.copy(a.position),d.rotation.copy(a.rotation),d.visible=y>0,z.stripShadow.uniforms.uStrength.value=.69*R.smoothstep(y,0,.38),l.position.copy(i.position),l.position.y-=S?.pack.y??0,l.rotation.copy(i.rotation),S&&e>=J.emergeStart&&(l.rotation.z=0),u.position.set(0,-Te,0)}function ue(e,t,n,r,i,a,s,l){let u=n.cards.length;L.forEach((f,m)=>{let{group:h,front:g,back:_,shadow:v}=f;if(!h||!g||!_||!v)return;let y=n.phase===`pack`&&z.tear.shown<=.002||m>=u;if(h.visible=!y,v.visible=!y,y)return;let b=Se(m,u,i),x=1,S=0;if(n.phase===`pack`)Object.assign(f.current,De(m,u)),x=0;else if(n.phase===`opening`)Object.assign(f.current,Oe(e,m,u,b,n.reducedMotion)),x=R.smoothstep(e,.26,.63);else if(n.phase===`collecting`)Object.assign(f.current,je(e,m,u,f.from)),x=1-$(e/.35,0,1);else{let e={...b};if(n.phase===`focus`&&n.focus===m){let t=Math.max(E/(2*it*$(1-(d.height<450?125:176)/d.height,.49,.74)),1/(2*it*a*.82));e.s=1,e.x=0,e.y=.04,e.z=s-t;let i=n.reducedMotion||o.drag.active?0:1;e.rx=o.pitch-r.y*.12*i,e.ry=o.yaw+(o.flipped?Math.PI:0)+r.x*.18*i,e.rz=0,x=0}else n.phase===`focus`?(e.y-=i?.05:.12,e.s=i?.66:.88,e.x*=i?.28:.92,S=1):!n.reducedMotion&&o.hovered===m&&(e.s=1.015,e.z+=.23,e.rx=-o.tilt.y*.22,e.ry=o.tilt.x*.28);be(f.current,e,n.reducedMotion?25:10,t)}let C=f.current;h.position.set(C.x,C.y,C.z),h.rotation.set(C.rx,C.ry,C.rz),h.scale.setScalar(C.s),f.dim=R.damp(f.dim,S,6,t);let w=n.phase===`opening`&&m===u-1&&!n.reducedMotion,T=(e-Y(u-1))/J.shineDuration;f.frontMaterial.material.uniforms.uReveal.value=w?2.7*T-1.35:-4,w&&n.sparkles&&p.getPixelRatio()>.8&&T>0&&T<1&&c.aim(h,.48,.58-T,.009,.098*Math.sin(Math.PI*T),p.domElement.height),f.frontMaterial.material.uniforms.uEdgeFoil.value=n.looks[m].finish===`gloss`?0:1;let D=n.phase===`pack`||n.phase===`opening`;f.backMaterial.material.uniforms.uMouth.value=D?1-R.smoothstep(n.phase===`pack`?0:e,.17,.4):0,f.frontMaterial.setDim(f.dim),f.backMaterial.setDim(f.dim),f.frontMaterial.update(l,g,0),f.backMaterial.update(l,_,0),v.position.copy(h.position);let O=Math.abs(Math.cos(C.ry)-.48*Math.sin(C.ry)),k=R.smoothstep(C.z,.04,.55);v.rotation.set(C.rx,0,C.rz),v.scale.copy(h.scale),v.scale.x*=Math.max(.51,O),v.visible=x>.01,f.shadowMaterial.uniforms.uReceiver.value=Math.max(at,Math.min(C.z-.012,b.z-.012)),f.shadowMaterial.uniforms.uStrength.value=.75*x*(1-f.dim*.25)*(1-.68*k)})}let de=r===`pack`?{onPointerDown:e=>{v.current.phase===`pack`&&e.nativeEvent.isPrimary&&e.button===0&&(e.stopPropagation(),o.tear.lastX=e.nativeEvent.clientX,oe())},onPointerOver:()=>{o.packHover=!0},onPointerOut:()=>{o.packHover=!1}}:{},fe=(e,t)=>r===`focus`||r===`fan`?{onPointerOver:t=>{t.stopPropagation(),t.nativeEvent.pointerType!==`touch`&&v.current.phase===`fan`&&(o.hovered=e)},onPointerOut:()=>{o.hovered===e&&(o.hovered=null,g.current.activeUntil=performance.now()+900,h())},onPointerMove:n=>{if(o.hovered!==e||!t.group)return;let r=t.group.worldToLocal(n.point.clone());o.tilt.x=$(+r.x,-.5,.5),o.tilt.y=$(r.y/E,-.5,.5)},onClick:t=>{t.stopPropagation();let n=v.current;o.drag.moved||(n.phase===`fan`?n.onFocus(e):n.phase===`focus`&&(n.focus===e?(o.flipped=!o.flipped,n.audio.current?.turn()):n.onFocus(e)))}}:{};return(0,W.jsxs)(W.Fragment,{children:[(0,W.jsx)(`primitive`,{object:c.points}),(0,W.jsx)(`mesh`,{material:z.paper,frustumCulled:!1,raycast:st,renderOrder:-10,children:(0,W.jsx)(`planeGeometry`,{})}),(0,W.jsx)(`mesh`,{ref:te,material:z.shadow,raycast:st,renderOrder:-2,children:(0,W.jsx)(`planeGeometry`,{})}),(0,W.jsx)(`mesh`,{ref:ne,geometry:z.caster.geometry,material:z.stripShadow,raycast:st,renderOrder:-2,frustumCulled:!1}),(0,W.jsxs)(`group`,{ref:B,children:[(0,W.jsx)(`mesh`,{geometry:z.body,material:z.foil.body,raycast:st}),(0,W.jsx)(`mesh`,{...de,visible:!1,children:(0,W.jsx)(`planeGeometry`,{args:[f*1.06,w*1.1]})})]}),(0,W.jsx)(`group`,{ref:ee,children:(0,W.jsx)(`mesh`,{geometry:z.top,material:z.foil.strip,raycast:st,frustumCulled:!1})}),(0,W.jsx)(`group`,{ref:V,children:(0,W.jsx)(`group`,{ref:ie,children:L.map((e,t)=>(0,W.jsxs)(`group`,{children:[(0,W.jsx)(`mesh`,{ref:t=>{e.shadow=t},material:e.shadowMaterial,raycast:st,renderOrder:-1,children:(0,W.jsx)(`planeGeometry`,{})}),(0,W.jsxs)(`group`,{ref:t=>{e.group=t},...fe(t,e),children:[(0,W.jsx)(`mesh`,{geometry:F,children:(0,W.jsx)(`meshStandardMaterial`,{color:`#fff1db`,roughness:.48})}),(0,W.jsx)(`mesh`,{ref:t=>{e.front=t},geometry:P,material:e.frontMaterial.material,"position-z":S/2+5e-4}),(0,W.jsx)(`mesh`,{ref:t=>{e.back=t},geometry:P,material:e.backMaterial.material,"position-z":-S/2-5e-4,"rotation-y":Math.PI})]})]},e.id))})})]})}var ft=`/_astro/foil.jScqthlo.mp3`,pt=.16,mt=.94,ht=1,gt=1.35,_t;function vt(){return _t??=fetch(ft).then(e=>{if(!e.ok)throw Error(`Foil sound unavailable`);return e.arrayBuffer()}).catch(()=>(_t=void 0,null)),_t}function yt(e){let t=null,n;vt().then(t=>t&&e.decodeAudioData(t.slice(0))).then(e=>{t=e}).catch(()=>{});function r(){if(!n)return;let t=e.currentTime;n.volume.setTargetAtTime(0,t,.006),n.source.stop(t+.035),n=void 0}function i(i,a){if(!a)return r();if(!t)return;let o=e.currentTime;if(!n){let r=e.createBufferSource();r.buffer=t,r.loop=!0,r.loopStart=pt,r.loopEnd=mt;let a=e.createGain();a.gain.value=0,r.connect(a).connect(e.destination),r.start(o,i===0?0:pt+i*.7799999999999999),n={source:r,volume:a.gain}}n.volume.setTargetAtTime(.46*a,o,.012),n.source.playbackRate.setTargetAtTime(.68+.42*a,o,.025)}function a(n,r,i){if(!t)return;let a=e.createBufferSource();a.buffer=t;let o=e.createGain();o.gain.value=r,a.connect(o).connect(e.destination),a.start(e.currentTime,n,i)}return{tear:i,pauseTear:r,snap(){r(),a(ht,.48,.3500000000000001)},turn:()=>a(gt,.21)}}function bt(){let e=new AudioContext,t=e.createBuffer(1,Math.ceil(e.sampleRate*.4),e.sampleRate),n=t.getChannelData(0);for(let e=0;e<n.length;e++)n[e]=Math.random()*2-1;function r(t,n,r,i){let a=e.createGain(),o=e.currentTime;a.gain.setValueAtTime(0,o),a.gain.linearRampToValueAtTime(r,o+.003),a.gain.exponentialRampToValueAtTime(1e-4,o+i),n.connect(a).connect(e.destination),t.start(o),t.stop(o+i)}function i(n,i,a){let o=e.createBufferSource();o.buffer=t,o.playbackRate.value=.8+Math.random()*.4;let s=e.createBiquadFilter();s.type=`bandpass`,s.frequency.value=n,s.frequency.exponentialRampToValueAtTime(n*.35,e.currentTime+a),o.connect(s),r(o,s,i,a)}function a(t,n,i){let a=e.createOscillator();a.frequency.value=t,r(a,a,n,i)}return{context:e,...yt(e),deal(e){i(1950,.16,.12),a(165+e*14,.05,.06),a([523,659,784,988,1175][e%5],.018,.16)},shine(){a(1568,.026,.36),a(2349,.015,.44)},collect:()=>i(1250,.34,.3)}}function xt(){let[e,t]=(0,U.useState)(()=>{try{return localStorage.getItem(`glint-muted`)!==`yes`}catch{return!0}}),n=(0,U.useRef)(null);(0,U.useEffect)(()=>{e&&vt()},[e]);let r=(0,U.useCallback)(()=>{n.current?.context.close(),n.current=null},[]);(0,U.useEffect)(()=>{let e=()=>{let e=n.current?.context;e&&e.state!==`closed`&&(document.hidden?e.suspend():e.resume()).catch(()=>{})};return document.addEventListener(`visibilitychange`,e),()=>{document.removeEventListener(`visibilitychange`,e),r()}},[r]);function i(){if(typeof AudioContext<`u`)try{n.current??=bt(),n.current.context.state!==`running`&&n.current.context.resume().catch(()=>{})}catch{}}function a(){e?r():i(),t(!e);try{localStorage.setItem(`glint-muted`,e?`yes`:`no`)}catch{}}return{audio:n,enabled:e,toggle:a,arm:e?i:void 0}}var St=e=>({finish:e.finish,settings:x(e.finish)});function Ct(){let[e,t]=(0,U.useState)(()=>window.matchMedia?.(`(prefers-reduced-motion: reduce)`).matches??!1);return(0,U.useEffect)(()=>{let e=window.matchMedia?.(`(prefers-reduced-motion: reduce)`);if(!e)return;let n=()=>t(e.matches);return e.addEventListener(`change`,n),()=>e.removeEventListener(`change`,n)},[]),e}function wt(){let{audio:e,enabled:t,toggle:i,arm:a}=xt(),o=(0,U.useRef)(null),[s,c]=(0,U.useState)(0),u=Ct(),[d,f]=(0,U.useState)(()=>v()),[p,m]=(0,U.useState)(1),[h,g]=(0,U.useState)(`pack`),[_,b]=(0,U.useState)(null),[x,S]=(0,U.useState)(0),[C,w]=(0,U.useState)({}),[T,E]=(0,U.useState)(!u),[D,O]=(0,U.useState)(!1),k=(0,U.useMemo)(()=>d.map(e=>C[e.id]??St(e)),[d,C]),A=h===`fan`||h===`focus`,j=d[x],M=k[x],N=(0,U.useMemo)(()=>D?k.map((e,t)=>t===x?St(j):e):k,[D,k,x,j]),P=(0,U.useCallback)(()=>{e.current?.snap(),g(e=>e===`pack`?`opening`:e)},[e]),[F,I]=(0,U.useState)(0),[L,R]=(0,U.useState)(!1);function z(){a?.(),I(e=>e+1)}let B=ce();function ee(){B.collect(d),g(`fan`)}let te=(0,U.useCallback)(()=>{e.current?.collect(),b(null),g(e=>e===`fan`||e===`focus`?`collecting`:e)},[e]),ne=(0,U.useCallback)(()=>{f(v()),m(e=>e+1),O(!1),S(0),g(`pack`)},[]),V=(0,U.useCallback)(t=>{O(!1),e.current?.turn(),b(t),t===null?g(e=>e===`focus`?`fan`:e):(S(t),g(e=>e===`fan`||e===`focus`?`focus`:e))},[e]);(0,U.useEffect)(()=>{if(h!==`focus`)return;let e=e=>{e.defaultPrevented||document.querySelector(`.demo-panel[data-open=true], .toy-info[open], dialog[open]`)||(e.key===`Escape`&&V(null),_===null||e.altKey||e.metaKey||e.ctrlKey||(e.key===`ArrowLeft`&&V((_+d.length-1)%d.length),e.key===`ArrowRight`&&V((_+1)%d.length)))};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)},[h,V,_,d.length]);let re=(0,W.jsx)(me,{cards:A?d:[],selected:x,select:V,look:M,change:e=>{j&&(_===null&&V(x),O(!1),w(t=>({...t,[j.id]:e})))},reset:()=>{j&&(O(!1),w(e=>{let{[j.id]:t,...n}=e;return n}))},edited:!!C[j.id],original:D,compare:O,sparkles:T,setSparkles:E}),H=_===null?null:d[_],ie=(0,W.jsxs)(`div`,{className:`pack-hud`,children:[(0,W.jsxs)(`div`,{className:`pack-meta`,children:[(0,W.jsx)(n,{active:t,"aria-label":`开包音效`,title:t?`静音`:`开启音效`,onClick:i,children:(0,W.jsxs)(`svg`,{width:`18`,height:`18`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.7`,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":`true`,children:[(0,W.jsx)(`path`,{d:`M3 9h4l5-4v14l-5-4H3z`}),(0,W.jsx)(`path`,{d:t?`M16 9q3 3 0 6M19 6q6 6 0 12`:`M16 10l5 5m0-5-5 5`})]})}),(0,W.jsx)(ue,{...B})]}),(0,W.jsxs)(`div`,{className:`pack-hud-bottom`,children:[(0,W.jsx)(`progress`,{ref:o,max:`1`,"aria-label":`撕包进度`,hidden:h!==`pack`}),h===`pack`&&(0,W.jsxs)(W.Fragment,{children:[(0,W.jsx)(n,{className:`pack-cta`,onClick:z,children:`撕开卡包 →`}),(0,W.jsx)(`p`,{children:L?`松开暂停 · 向左回退`:`按住封条向右拖，也可以直接点按钮`})]}),A&&(0,W.jsxs)(W.Fragment,{children:[(0,W.jsxs)(`fieldset`,{className:`lab-dock`,"aria-label":`本包卡片`,children:[d.map((e,t)=>(0,W.jsx)(n,{active:t===_,title:e.name,"aria-label":`查看${e.name}`,onClick:()=>V(t),children:String(t+1).padStart(2,`0`)},e.id)),H?(0,W.jsxs)(W.Fragment,{children:[(0,W.jsx)(n,{onClick:()=>c(e=>e+1),children:`翻面`}),(0,W.jsx)(n,{primary:!0,onClick:()=>V(null),children:`收起`})]}):(0,W.jsx)(n,{primary:!0,onClick:te,children:`下一包`})]}),(0,W.jsx)(`p`,{"aria-live":`polite`,children:H?`${H.name} · ${y[H.rarity].label} · ${l[N[x].finish]}`:`第 ${p} 包 · 新收录 ${B.fresh.length} 张 · 点卡片细看`})]})]})]});return(0,W.jsx)(r,{label:`工艺样册`,panel:re,overlay:ie,children:(0,W.jsx)(`div`,{className:`demo-fill card-pack-stage`,onPointerDownCapture:a,children:(0,W.jsx)(ct,{cards:d,looks:N,phase:h,focus:_,sparkles:T,reducedMotion:u,onOpen:P,autoTear:F,flipRequest:s,audio:e,onProgress:e=>{o.current&&(o.current.value=e)},onScrub:R,onOpened:ee,onCollected:ne,onFocus:V})})})}export{wt as default};