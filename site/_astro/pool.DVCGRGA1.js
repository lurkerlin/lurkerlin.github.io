import{n as e}from"./grid.g_BtI2fs.js";import{$t as t,Ct as n,Ft as r,Ht as i,It as a,P as o,Qt as s,St as c,Ut as ee,Zt as te,jt as ne,lt as l,r as re,tn as ie,xt as ae}from"./three.module.D9d03oeT.js";import{t as oe}from"./animation.B-4aRNHM.js";import{r as se,t as ce}from"./frames.DuDnupZH.js";import{a as u,i as le,n as ue,o as d,r as de,t as fe}from"./fieldView.Cm0wWIAv.js";import{n as f,r as pe,t as p}from"./physics.3oASvZp7.js";var m=`// Chapter 6 adds a source term to the Chapter 2 solver.
#define EXTERNAL_FORCE
uniform vec3 oldBall, newBall;
uniform float radius;
float footprint(vec2 p,vec3 ball){
  float r2=radius*radius-dot(p-ball.xz,p-ball.xz);
  float halfChord=sqrt(max(0.0,r2));
  return min(2.0*halfChord,max(0.0,halfChord-ball.y));
}

float addedHeight(vec2 p) {
  float displaced = footprint(p, newBall) - footprint(p, oldBall);
  return 0.13 * displaced;
}
`,me=`// Compiled for the water, the tiled faces and sphere and the light-map pass.
// Height, length and ray intersections are all in world units.
uniform sampler2D heights;
uniform sampler2D caustics;
uniform vec3 sun;
uniform vec3 ball;
uniform float reveal, divider, screenWidth;
uniform float slope, ior, reflection, focus;
uniform int view;
varying vec3 point, direction;

float level(vec2 p) {
  vec2 cell = (p / SPAN + 0.5) * (GRID - 1.0);
  return texture2D(heights, (cell + 0.5) / GRID).r;
}
vec2 travel(vec3 ray) {
  return ray.xz / max(0.02, -ray.y);
}
vec2 flatTravel() {
  return travel(refract(-sun, vec3(0,1,0), 1.0 / ior));
}

#ifdef POOL_VERTEX
void main() {
  point = position;
  direction = normal;
  #ifdef BALL
    point += ball;
  #endif
  #if !defined(WALL) && !defined(BALL)
    vec2 p = point.xz;
    point.y = level(p);
    float d = SPAN / (GRID - 1.0);
    vec2 dx = vec2(d, 0.0), dz = dx.yx;
    float sx = (level(p + dx) - level(p - dx)) / (2.0 * d);
    float sz = (level(p + dz) - level(p - dz)) / (2.0 * d);
    direction = normalize(vec3(-sx * slope, 1.0, -sz * slope));
  #endif
  #ifdef LIGHT_MAP
    // Project into the floor plane, then store the XZ of the *flat* ray's
    // water entry. Every receiver can now query the same texture.
    vec3 n = normalize(mix(vec3(0,1,0), direction, 0.68));
    vec2 shift = travel(refract(-sun, n, 1.0 / ior));
    vec2 floorHit = point.xz + shift * (DEPTH + point.y);
    vec2 entry = floorHit - flatTravel() * DEPTH;
    gl_Position = vec4(entry * (2.0 / MAP_SPAN), 0.0, 1.0);
  #else
    gl_Position = projectionMatrix * viewMatrix * vec4(point, 1.0);
  #endif
}
#elif defined(LIGHT_MAP)
void main() {
  // The determinant measures the source area covered by one destination pixel.
  vec2 a = dFdx(point.xz) * (MAP_SIZE / MAP_SPAN);
  vec2 b = dFdy(point.xz) * (MAP_SIZE / MAP_SPAN);
  float gain = abs(a.x * b.y - a.y * b.x);
  gl_FragColor = vec4(vec3(min(1.0, 0.16 * gain)), 1.0);
}
#else
const float halfWidth = SPAN * 0.5;
const float rim = 0.77;

float concentration(vec2 entry) {
  vec2 uv = entry / MAP_SPAN + 0.5;
  float gain = texture2D(caustics, uv).r / 0.16;
  return max(0.0, 1.0 + focus * (gain - 1.0));
}

vec2 tileUV(vec3 p, vec3 face) {
  return face.y > 0.5 ? p.xz : vec2(abs(face.x) > 0.5 ? p.z : p.x, p.y);
}

vec3 tileColor(vec3 p, vec3 face, vec2 uv, vec2 footprint) {
  const float tilesPerUnit = 2.3;
  bool floorHit = face.y > 0.5;
  vec2 grid = uv * tilesPerUnit;
  vec2 edge = abs(fract(grid + 0.5) - 0.5);
  vec2 aa = clamp(footprint * tilesPerUnit * 0.62, 0.001, 0.23);
  vec2 tile = smoothstep(0.023 - aa, 0.023 + aa, edge);
  float grain = fract(sin(dot(floor(grid),vec2(12.9898, 78.233))) * 43758.545);
  float enamel = mix(0.31, 1.0, tile.x * tile.y) * (0.93 + grain * 0.11);
  float edgeDist = floorHit ? halfWidth - max(abs(p.x), abs(p.z)) : min(p.y + DEPTH, halfWidth - abs(uv.x));
  float ao = mix(0.53, 1.0, smoothstep(0.0,1.8,edgeDist));
  float wet = 1.0 - smoothstep(-0.012, 0.012, p.y - level(p.xz));
  vec2 entry = p.xz + flatTravel() * min(p.y, 0.0);
  vec2 aperture = entry - rim * travel(-sun);
  float border = max(abs(aperture.x), abs(aperture.y));
  float light = 1.0 - smoothstep(halfWidth - 0.2, halfWidth + 0.2, border);
  vec2 delta = entry - (ball.xz + flatTravel() * ball.y);
  float shade = 1.0 - 0.86 * (1.0 - smoothstep(0.58, 0.97, length(delta)));
  float bright = concentration(entry);
  vec3 transmitted = refract(-sun, vec3(0,1,0), 1.0 / ior);
  float diffuse = 0.22 + 0.78 * max(0.0, dot(-transmitted,face));
  vec3 dry = vec3(0.49, 0.53, 0.55) * (0.68 + 0.29 * dot(sun,face));
  vec3 submerged = vec3(0.016, 0.086, 0.115) * (0.66 + 0.38 * diffuse);
  submerged += vec3(0.038, 0.19, 0.218) * diffuse * bright * light * shade;
  submerged += vec3(0.092,0.31,0.36) * pow(max(0.0,bright-1.0),1.3) * diffuse * light * shade;
  submerged *= 0.65 + 0.35 * shade;
  if(view == 5) return vec3(0.06,0.28,0.34) * bright * (0.4 + 0.6 * light) * shade;
  if(view == 6) return vec3(0.56,0.65,0.7) * (0.14 + light * shade * 0.86) * enamel;
  if(view == 1 || view == 2 || view == 7) return vec3(0.026,0.065,0.086) * enamel * ao;
  return mix(dry,submerged,wet) * enamel * ao;
}

// Use the same paint for the physical sphere, its reflection and its virtual image.
vec3 lacquer(vec3 p, vec3 n, vec3 ray){
  float band=abs(dot(n,normalize(vec3(.31,1.,.2))));
  float ivory=1.-smoothstep(.065,.078,abs(band-.25));
  vec3 paint=mix(vec3(.96,.106,.023),vec3(1.,.87,.62),ivory);
  float light=max(0.,dot(sun,n));
  vec3 bounce=vec3(.14,.55,.64)*max(0.,-n.y);
  vec3 col=paint*(.29+.82*light)+bounce*.28;
  vec3 r=reflect(ray,n);
  col+=vec3(1.,.93,.85)*pow(max(0.,dot(r,sun)),90.)*1.9;
  col+=vec3(.5,.67,.78)*pow(clamp(1.+dot(n,ray),0.,1.),3.);
  if(p.y<level(p.xz)) col*=vec3(.45,.78,.9)*(.46+.35*concentration(p.xz+flatTravel()*p.y));
  return col;
}
#ifdef WATER
vec3 sphereHit(vec3 p,vec3 ray,float limit,vec3 background){
  vec3 q=p-ball;
  float b=dot(q,ray);
  float d=b*b-dot(q,q)+RADIUS*RADIUS;
  if(d<0.) return background;
  float t=-b-sqrt(d);
  if(t<.0001 || t>=limit) return background;
  vec3 hit=p+ray*t;
  return lacquer(hit,normalize(hit-ball),ray);
}

vec3 tracePool(vec3 p, vec3 ray) {
  vec2 signXZ = mix(vec2(-1),vec2(1),step(vec2(0),ray.xz));
  vec2 wall = (halfWidth - signXZ * p.xz) / max(abs(ray.xz),vec2(0.00001));
  float bottom = ray.y < 0.0 ? (-DEPTH-p.y)/ray.y : 1e5;
  float t = max(0.0,min(bottom,min(wall.x,wall.y)));
  vec3 hit = p + t * ray;
  vec3 normal = bottom <= min(wall.x,wall.y) ? vec3(0,1,0) :
    (wall.x < wall.y ? vec3(-signXZ.x,0,0) : vec3(0,0,-signXZ.y));
  // Neighbouring pixels can hit the sky. Take derivatives before their paths diverge.
  vec2 uv = tileUV(hit, normal);
  vec2 footprint = fwidth(uv);
  vec3 result;
  if(hit.y <= rim) {
    result = tileColor(hit, normal, uv, footprint);
  } else {
    float specular = max(0.0,dot(ray,sun));
    result = mix(vec3(0.22,0.45,0.73),vec3(0.045,0.2,0.51),sqrt(max(0.0,ray.y)));
    result += vec3(1,0.94,0.78)*(0.38*pow(specular,24.0)+14.0*pow(specular,550.0));
    float streak=sin(ray.x*7.+ray.z*11.)*.043+sin(ray.z*17.-ray.x*9.)*.018;
    result+=vec3(.5,.68,.85)*(1.-smoothstep(.02,.11,abs(ray.y-.38+streak)))*.46;
  }
  return sphereHit(p,ray,t,result);
}

vec3 waterColor() {
  vec3 n = normalize(direction);
  if(view==1 || view==7) {
    float height = point.y;
    vec3 paint = height < 0.0 ? vec3(0.015,0.055,0.28) : vec3(1.5,0.84,0.14);
    return mix(vec3(0.047,0.23,0.27),paint,1.0-exp(-abs(height)*95.0));
  }
  if(view==2) return clamp(vec3(0.2,0.26,0.3)+vec3(n.x,n.y-1.0,n.z)*4.4,0.0,1.0);
  if(view==8) return vec3(.05,.43,.48)*(.35+.65*max(0.,dot(n,sun)))+vec3(.7)*pow(max(0.,dot(n,normalize(sun+normalize(cameraPosition-point)))),90.);
  vec3 incoming = normalize(point-cameraPosition);
  vec3 transmitted = refract(incoming, n, 1.0 / ior);
  vec3 below = tracePool(point,transmitted);
  if(view==3) return below;
  vec3 reflected = tracePool(point, reflect(incoming,n));
  if(gl_FragCoord.x < divider*screenWidth) return below;
  float grazing = 1.0 - clamp(dot(-incoming,n),0.0,1.0);
  float weight = mix(reflection, 1.0, pow(grazing, 5.0));
  if(view==4) return reflected * weight;
  return mix(below,reflected,weight);
}
#endif
void main() {
  #ifdef WALL
    vec3 face = normalize(direction);
    vec2 uv = tileUV(point, face);
    vec3 color = tileColor(point, face, uv, fwidth(uv));
  #elif defined(BALL)
    vec3 color = lacquer(point,normalize(direction),normalize(point-cameraPosition));
  #else
    vec3 color = waterColor();
  #endif
  gl_FragColor = vec4(color * (1.0-reveal),1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
#endif
`;function h(t,n,r){let i=f**2-(t-r.x)**2-(n-r.z)**2;if(i<=0||r.y>=.82)return 0;let a=Math.sqrt(i);return e(a-r.y,0,2*a)}function he(e,t,n){let r=n?m+d:d,i={value:new s},a={value:new s},o=u(e,t,!1,r,n?{oldBall:i,newBall:a,radius:{value:f}}:{}),c=e=>.13*e;function ee(e,t){return c(h(e,t,a.value)-h(e,t,i.value),0)}function te(e,t,r,s){n&&(i.value.copy(t),a.value.copy(r));let te=!o.gpu&&n&&(!t.equals(r)||c(0,0)!==0);o.update(e,s,te?ee:void 0)}function ne(e,t,n){if(!r.includes(e))return!1;let i=m.includes(e);return i&&(c=n),o.change(r.replace(e,t),i?void 0:n),!0}return{field:o,update:te,edit:ne}}var ge=5,_e=t=>{let n=e(t);return n*n*(3-2*n)};function g(u,d=`cover`,m){let h=d===`cover`,g=h||d===`sphere`||d===`frame`||d===`coda`,_=new re({canvas:u,antialias:!0,alpha:!1});_.toneMapping=4,_.setClearColor(0);let{field:v,update:y,edit:ve}=he(_,193,g),ye=u.clientWidth<760?512:1024,b=new ie(ye,ye,{depthBuffer:!1}),be=new r,xe=new r,x=new ae(36,1,.1,120),S=new s,C=new s,w={y:0,speed:0},Se=new s(.66,1,-.36).normalize(),T={heights:{value:v.texture()},caustics:{value:b.texture},sun:{value:Se},ball:{value:S},slope:{value:1},ior:{value:1.333},reflection:{value:.07},focus:{value:d===`refraction`||d===`reflection`?0:1},view:{value:0},reveal:{value:0},flatten:{value:0},profile:{value:new t(0,0,.87,1)},aspect:{value:1},divider:{value:d===`reflection`?.5:0},screenWidth:{value:1}},Ce={SPAN:10 .toFixed(1),DEPTH:p,RADIUS:f,GRID:193 .toFixed(1),MAP_SIZE:ye.toFixed(1),MAP_SPAN:`12.0`};function E(e){return new a({defines:{...Ce,[e]:1},uniforms:T,vertexShader:`#define POOL_VERTEX\n${me}`,fragmentShader:me,...e===`LIGHT_MAP`?{depthTest:!1,depthWrite:!1,side:2,blending:2,transparent:!0,forceSinglePass:!0,toneMapped:!1}:{}})}let we=E(`WATER`),D=E(`WALL`),Te=E(`BALL`),Ee=E(`LIGHT_MAP`),De=new n(10,10,192,192).rotateX(-Math.PI/2),Oe=new l(De,we),ke=new l(De,Ee);ke.frustumCulled=!1,xe.add(ke);let O=new o;O.add(new l(new n(10,10).rotateX(-Math.PI/2).translate(0,-p,0),D));for(let e=0;e<4;e++){let t=new n(10,p+.77).translate(0,(.77-p)/2,-ge).rotateY(e*Math.PI/2);O.add(new l(t,D))}let k=new l(new ee(f,64,48),Te);k.frustumCulled=!1;let A=le(193,T);be.add(Oe,O,k,A);let j=de(v),Ae=j.material,M=.69,N=.44,P=0,je=d===`sphere`?.24:.36,F=!1,I=d===`normals`?`normal`:d===`refraction`?`tiles`:`water`,L=!1,R=0,z=0,B=0,V=0,H=0,Me=0,Ne=matchMedia(`(prefers-reduced-motion: reduce)`),Pe=ce();function U(){fe(x,V,H,M,N,d===`normals`?void 0:p,h)}function Fe(e){let t=Pe(e),n=Math.max(1,u.clientWidth),r=Math.max(1,u.clientHeight),i=se(n,r,devicePixelRatio,t);if((n!==V||r!==H||Me!==i)&&(V=n,H=r,Me=i,_.setDrawingBufferSize(n,r,Me),U(),T.aspect.value=Ae.uniforms.ratio.value=n/r,T.screenWidth.value=u.width),!F&&(B<7||Math.abs(w.speed)>5e-4)){for(z+=e;z>=1/120;)q(),z-=1/120;B+=e}T.heights.value=v.texture();let a=_e((P-.14)/.35);if(T.reveal.value=a,T.flatten.value=_e((P-.48)/.48),Oe.visible=a<1&&I!==`shadow`,O.visible=a<1&&I!==`normal`&&I!==`lit`,A.visible=a>0,k.visible=g&&a<1&&I!==`shadow`,T.view.value=I===`normal`?2:I===`tiles`?3:I===`lit`?8:I===`shadow`?6:0,a<1&&(I===`light`||I===`water`)&&T.focus.value>0&&(_.setRenderTarget(b),_.render(xe,x),_.setRenderTarget(null)),[`height`,`speed`,`light`].includes(I)){let e=Ae.uniforms;e.current.value=v.read,e.a.value=I===`light`?b.texture:v.texture(0),e.b.value=I===`light`?b.texture:v.texture(1),e.mode.value=I===`speed`?2:I===`light`?3:1,_.render(j,x)}else _.render(be,x);let o=B<7||Math.abs(w.speed)>5e-4;return!h&&!o&&(L=!0,F=!0),m?.(R,v.read,F),!F&&o}let Ie=oe(u,Fe),W=Ie.request,G=()=>{B=0,W()},Le=new ResizeObserver(W);Le.observe(u);let Re=new t;function K(e,t,n=-.25,r=.5){L&&=(F=!1,!1),y(!1,S,S,Re.set(e,t,r,n)),G()}function q(){C.copy(S),g&&Z!==`ball`&&(pe(w,1/120,je),S.y=w.y),y(!0,C,S),R++}function J(){if(M=.69,N=.44,z=0,R=0,L=!1,v.reset(),w.y=d===`sphere`?2.55:.15,w.speed=0,S.set(-1.32,g?w.y:50,.5),g||(S.x=80),d===`sphere`)S.set(0,w.y,0);else{K(-2,-1.25,-.27,.6);for(let e=0;e<48;e++)q();K(1.5,1.55,-.32,.62);for(let e=0;e<30;e++)q();K(1.9,-2.4,.2,.46);for(let e=0;e<12;e++)q()}R=0,F=Ne.matches||d===`frame`||d===`coda`,V&&U(),G()}let Y=new ne,ze=new te,X=new s,Be=new c(new s(0,1,0),0),Ve=new c,He=new s,Ue=new s,We=new i(S,f),Z=null,Q=-1,Ge=0,Ke=0,$=new AbortController;function qe(e){let t=u.getBoundingClientRect();return ze.set(2*(e.clientX-t.left)/t.width-1,1-2*(e.clientY-t.top)/t.height),Y.setFromCamera(ze,x),Y.ray.intersectPlane(Be,X)&&Math.max(Math.abs(X.x),Math.abs(X.z))<ge}u.addEventListener(`pointerdown`,e=>{if(!V||Q!==-1||e.button!==0||P>.38)return;Q=e.pointerId,Ge=e.clientX,Ke=e.clientY;let t=qe(e);if([`light`,`speed`,`height`].includes(I)){let e=ue(ze,V/H,!1);I!==`light`&&e&&K(e.x,e.z),Q=-1}else g&&Y.ray.intersectsSphere(We)?(Z=`ball`,L&&=(F=!1,!1),Ve.setFromNormalAndCoplanarPoint(x.getWorldDirection(Ue),S),Y.ray.intersectPlane(Ve,He),He.sub(S),w.speed=0):t&&!e.shiftKey?(Z=`water`,K(X.x,X.z)):Z=`orbit`,u.setPointerCapture(Q)},{signal:$.signal}),u.addEventListener(`pointermove`,t=>{if(Q!==t.pointerId)return;let n=qe(t);if(Z===`water`&&n&&K(X.x,X.z,-.066,.39),Z===`orbit`&&(M-=(t.clientX-Ge)*.008,N=e(N+(t.clientY-Ke)*.006,.11,1.21),U(),W()),Z===`ball`&&Y.ray.intersectPlane(Ve,X)){C.copy(S),X.sub(He);let t=ge-f;S.set(e(X.x,-t,t),e(X.y,-p+f,3),e(X.z,-t,t)),w.y=S.y,y(!1,C,S),G()}Ge=t.clientX,Ke=t.clientY},{signal:$.signal});function Je(){Q=-1,Z=null,G()}return u.addEventListener(`lostpointercapture`,Je,{signal:$.signal}),u.addEventListener(`webglcontextrestored`,J,{signal:$.signal}),J(),{gpu:v.gpu,reset:J,step(){L=!1,F=!0,q(),G()},pause(e){L=!1,F=e,G()},get paused(){return F},setLayer(e){I=e,W()},rotate(e){M+=e,V&&U(),W()},section(t,n){P=e(t);let r=T.profile.value.set(0,0,.87,1);n&&(r.x=n.x*n.amount,r.y=n.y*n.amount,r.z+=(n.width-r.z)*n.amount,r.w+=(n.height-r.w)*n.amount),W()},split(e){T.divider.value=e,W()},drop(){K(0,0,-.33,.6)},releaseBall(e){je=e,J(),F=!1},lift(){L&&=(F=!1,!1),C.copy(S),w.y=S.y=2.55,w.speed=0,y(!1,C,S),G()},edit(e,{code:t,rule:n}){if(e===`1.0 / ior`&&(t=`refract(incoming, n, ${t})`,e=`refract(incoming, n, 1.0 / ior)`),ve(e,t,n)){J();return}if(!`// Compiled for the water, the tiled faces and sphere and the light-map pass.
// Height, length and ray intersections are all in world units.
uniform sampler2D heights;
uniform sampler2D caustics;
uniform vec3 sun;
uniform vec3 ball;
uniform float reveal, divider, screenWidth;
uniform float slope, ior, reflection, focus;
uniform int view;
varying vec3 point, direction;

float level(vec2 p) {
  vec2 cell = (p / SPAN + 0.5) * (GRID - 1.0);
  return texture2D(heights, (cell + 0.5) / GRID).r;
}
vec2 travel(vec3 ray) {
  return ray.xz / max(0.02, -ray.y);
}
vec2 flatTravel() {
  return travel(refract(-sun, vec3(0,1,0), 1.0 / ior));
}

#ifdef POOL_VERTEX
void main() {
  point = position;
  direction = normal;
  #ifdef BALL
    point += ball;
  #endif
  #if !defined(WALL) && !defined(BALL)
    vec2 p = point.xz;
    point.y = level(p);
    float d = SPAN / (GRID - 1.0);
    vec2 dx = vec2(d, 0.0), dz = dx.yx;
    float sx = (level(p + dx) - level(p - dx)) / (2.0 * d);
    float sz = (level(p + dz) - level(p - dz)) / (2.0 * d);
    direction = normalize(vec3(-sx * slope, 1.0, -sz * slope));
  #endif
  #ifdef LIGHT_MAP
    // Project into the floor plane, then store the XZ of the *flat* ray's
    // water entry. Every receiver can now query the same texture.
    vec3 n = normalize(mix(vec3(0,1,0), direction, 0.68));
    vec2 shift = travel(refract(-sun, n, 1.0 / ior));
    vec2 floorHit = point.xz + shift * (DEPTH + point.y);
    vec2 entry = floorHit - flatTravel() * DEPTH;
    gl_Position = vec4(entry * (2.0 / MAP_SPAN), 0.0, 1.0);
  #else
    gl_Position = projectionMatrix * viewMatrix * vec4(point, 1.0);
  #endif
}
#elif defined(LIGHT_MAP)
void main() {
  // The determinant measures the source area covered by one destination pixel.
  vec2 a = dFdx(point.xz) * (MAP_SIZE / MAP_SPAN);
  vec2 b = dFdy(point.xz) * (MAP_SIZE / MAP_SPAN);
  float gain = abs(a.x * b.y - a.y * b.x);
  gl_FragColor = vec4(vec3(min(1.0, 0.16 * gain)), 1.0);
}
#else
const float halfWidth = SPAN * 0.5;
const float rim = 0.77;

float concentration(vec2 entry) {
  vec2 uv = entry / MAP_SPAN + 0.5;
  float gain = texture2D(caustics, uv).r / 0.16;
  return max(0.0, 1.0 + focus * (gain - 1.0));
}

vec2 tileUV(vec3 p, vec3 face) {
  return face.y > 0.5 ? p.xz : vec2(abs(face.x) > 0.5 ? p.z : p.x, p.y);
}

vec3 tileColor(vec3 p, vec3 face, vec2 uv, vec2 footprint) {
  const float tilesPerUnit = 2.3;
  bool floorHit = face.y > 0.5;
  vec2 grid = uv * tilesPerUnit;
  vec2 edge = abs(fract(grid + 0.5) - 0.5);
  vec2 aa = clamp(footprint * tilesPerUnit * 0.62, 0.001, 0.23);
  vec2 tile = smoothstep(0.023 - aa, 0.023 + aa, edge);
  float grain = fract(sin(dot(floor(grid),vec2(12.9898, 78.233))) * 43758.545);
  float enamel = mix(0.31, 1.0, tile.x * tile.y) * (0.93 + grain * 0.11);
  float edgeDist = floorHit ? halfWidth - max(abs(p.x), abs(p.z)) : min(p.y + DEPTH, halfWidth - abs(uv.x));
  float ao = mix(0.53, 1.0, smoothstep(0.0,1.8,edgeDist));
  float wet = 1.0 - smoothstep(-0.012, 0.012, p.y - level(p.xz));
  vec2 entry = p.xz + flatTravel() * min(p.y, 0.0);
  vec2 aperture = entry - rim * travel(-sun);
  float border = max(abs(aperture.x), abs(aperture.y));
  float light = 1.0 - smoothstep(halfWidth - 0.2, halfWidth + 0.2, border);
  vec2 delta = entry - (ball.xz + flatTravel() * ball.y);
  float shade = 1.0 - 0.86 * (1.0 - smoothstep(0.58, 0.97, length(delta)));
  float bright = concentration(entry);
  vec3 transmitted = refract(-sun, vec3(0,1,0), 1.0 / ior);
  float diffuse = 0.22 + 0.78 * max(0.0, dot(-transmitted,face));
  vec3 dry = vec3(0.49, 0.53, 0.55) * (0.68 + 0.29 * dot(sun,face));
  vec3 submerged = vec3(0.016, 0.086, 0.115) * (0.66 + 0.38 * diffuse);
  submerged += vec3(0.038, 0.19, 0.218) * diffuse * bright * light * shade;
  submerged += vec3(0.092,0.31,0.36) * pow(max(0.0,bright-1.0),1.3) * diffuse * light * shade;
  submerged *= 0.65 + 0.35 * shade;
  if(view == 5) return vec3(0.06,0.28,0.34) * bright * (0.4 + 0.6 * light) * shade;
  if(view == 6) return vec3(0.56,0.65,0.7) * (0.14 + light * shade * 0.86) * enamel;
  if(view == 1 || view == 2 || view == 7) return vec3(0.026,0.065,0.086) * enamel * ao;
  return mix(dry,submerged,wet) * enamel * ao;
}

// Use the same paint for the physical sphere, its reflection and its virtual image.
vec3 lacquer(vec3 p, vec3 n, vec3 ray){
  float band=abs(dot(n,normalize(vec3(.31,1.,.2))));
  float ivory=1.-smoothstep(.065,.078,abs(band-.25));
  vec3 paint=mix(vec3(.96,.106,.023),vec3(1.,.87,.62),ivory);
  float light=max(0.,dot(sun,n));
  vec3 bounce=vec3(.14,.55,.64)*max(0.,-n.y);
  vec3 col=paint*(.29+.82*light)+bounce*.28;
  vec3 r=reflect(ray,n);
  col+=vec3(1.,.93,.85)*pow(max(0.,dot(r,sun)),90.)*1.9;
  col+=vec3(.5,.67,.78)*pow(clamp(1.+dot(n,ray),0.,1.),3.);
  if(p.y<level(p.xz)) col*=vec3(.45,.78,.9)*(.46+.35*concentration(p.xz+flatTravel()*p.y));
  return col;
}
#ifdef WATER
vec3 sphereHit(vec3 p,vec3 ray,float limit,vec3 background){
  vec3 q=p-ball;
  float b=dot(q,ray);
  float d=b*b-dot(q,q)+RADIUS*RADIUS;
  if(d<0.) return background;
  float t=-b-sqrt(d);
  if(t<.0001 || t>=limit) return background;
  vec3 hit=p+ray*t;
  return lacquer(hit,normalize(hit-ball),ray);
}

vec3 tracePool(vec3 p, vec3 ray) {
  vec2 signXZ = mix(vec2(-1),vec2(1),step(vec2(0),ray.xz));
  vec2 wall = (halfWidth - signXZ * p.xz) / max(abs(ray.xz),vec2(0.00001));
  float bottom = ray.y < 0.0 ? (-DEPTH-p.y)/ray.y : 1e5;
  float t = max(0.0,min(bottom,min(wall.x,wall.y)));
  vec3 hit = p + t * ray;
  vec3 normal = bottom <= min(wall.x,wall.y) ? vec3(0,1,0) :
    (wall.x < wall.y ? vec3(-signXZ.x,0,0) : vec3(0,0,-signXZ.y));
  // Neighbouring pixels can hit the sky. Take derivatives before their paths diverge.
  vec2 uv = tileUV(hit, normal);
  vec2 footprint = fwidth(uv);
  vec3 result;
  if(hit.y <= rim) {
    result = tileColor(hit, normal, uv, footprint);
  } else {
    float specular = max(0.0,dot(ray,sun));
    result = mix(vec3(0.22,0.45,0.73),vec3(0.045,0.2,0.51),sqrt(max(0.0,ray.y)));
    result += vec3(1,0.94,0.78)*(0.38*pow(specular,24.0)+14.0*pow(specular,550.0));
    float streak=sin(ray.x*7.+ray.z*11.)*.043+sin(ray.z*17.-ray.x*9.)*.018;
    result+=vec3(.5,.68,.85)*(1.-smoothstep(.02,.11,abs(ray.y-.38+streak)))*.46;
  }
  return sphereHit(p,ray,t,result);
}

vec3 waterColor() {
  vec3 n = normalize(direction);
  if(view==1 || view==7) {
    float height = point.y;
    vec3 paint = height < 0.0 ? vec3(0.015,0.055,0.28) : vec3(1.5,0.84,0.14);
    return mix(vec3(0.047,0.23,0.27),paint,1.0-exp(-abs(height)*95.0));
  }
  if(view==2) return clamp(vec3(0.2,0.26,0.3)+vec3(n.x,n.y-1.0,n.z)*4.4,0.0,1.0);
  if(view==8) return vec3(.05,.43,.48)*(.35+.65*max(0.,dot(n,sun)))+vec3(.7)*pow(max(0.,dot(n,normalize(sun+normalize(cameraPosition-point)))),90.);
  vec3 incoming = normalize(point-cameraPosition);
  vec3 transmitted = refract(incoming, n, 1.0 / ior);
  vec3 below = tracePool(point,transmitted);
  if(view==3) return below;
  vec3 reflected = tracePool(point, reflect(incoming,n));
  if(gl_FragCoord.x < divider*screenWidth) return below;
  float grazing = 1.0 - clamp(dot(-incoming,n),0.0,1.0);
  float weight = mix(reflection, 1.0, pow(grazing, 5.0));
  if(view==4) return reflected * weight;
  return mix(below,reflected,weight);
}
#endif
void main() {
  #ifdef WALL
    vec3 face = normalize(direction);
    vec2 uv = tileUV(point, face);
    vec3 color = tileColor(point, face, uv, fwidth(uv));
  #elif defined(BALL)
    vec3 color = lacquer(point,normalize(direction),normalize(point-cameraPosition));
  #else
    vec3 color = waterColor();
  #endif
  gl_FragColor = vec4(color * (1.0-reveal),1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
#endif
`.includes(e))throw Error(`找不到这条公式。`);let r=me.replace(e,t);for(let e of[we,Te,D,Ee])e.vertexShader=`#define POOL_VERTEX\n${r}`,e.fragmentShader=r,e.needsUpdate=!0;W()},dispose(){$.abort(),Le.disconnect(),Ie.dispose(),v.dispose(),b.dispose();for(let e of[Oe,A,k,j,...O.children])e.geometry.dispose();for(let e of[we,Te,D,Ee,A.material,Ae])e.dispose();_.dispose()}}}export{g as pool};