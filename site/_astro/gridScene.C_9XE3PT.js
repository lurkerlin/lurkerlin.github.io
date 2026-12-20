import{$t as e,Qt as t,St as n,Zt as r,jt as i,r as a,xt as o}from"./three.module.D9d03oeT.js";import{t as s}from"./animation.B-4aRNHM.js";import{r as c}from"./frames.DuDnupZH.js";import{a as l,i as u,n as d,o as f,r as ee,t as p}from"./fieldView.Cm0wWIAv.js";import{n as m}from"./grid.g_BtI2fs.js";function h(h,g,_,v){let y=g===`mesh`,b=y?97:193,x=new a({canvas:h,antialias:!0}),S=l(x,b,y),C=new o(36,1,.1,120),w={heights:{value:S.texture()},reveal:{value:1},flatten:{value:0},aspect:{value:1}},T=y?u(b,w):null,E=ee(S),D=E.material.uniforms,O=matchMedia(`(prefers-reduced-motion: reduce)`),k=0,A=0,j=0,M=0,N=!0,P=!1,F=.69,I=.44,L=s(h,U),R=new ResizeObserver(L.request);R.observe(h);let z=new AbortController,{signal:B}=z;function V(e){P=!1,N=e,v(N?`播放`:`暂停`),M=0,L.request()}function H(){S.update(!0),A++}function U(e){let t=Math.max(1,h.clientWidth),n=Math.max(1,h.clientHeight),r=c(t,n,devicePixelRatio);if((h.width!==Math.floor(t*r)||h.height!==Math.floor(n*r))&&x.setDrawingBufferSize(t,n,r),!N){for(j+=e;j>=1/120;)H(),j-=1/120;M+=e,M>=7&&(V(!0),P=!0)}return k===0&&T?(p(C,t,n,F,I),w.heights.value=S.texture(),x.render(T,C)):(D.mode.value=k,D.ratio.value=t/n,D.current.value=S.read,x.render(E,C)),y||_(`${S.gpu?``:`CPU · `}第 ${A} 步 · 读 ${S.read?`B`:`A`}　写 ${S.read?`A`:`B`}`),!N}function W(t=0,n=0,r=-.25,i=.5){P&&V(!1),S.update(!1,new e(t,n,i,r)),M=0,L.request()}function G(){if(S.reset(),j=A=0,F=.69,I=.44,y){W(0,0,-.38,.9);for(let e=0;e<26;e++)H()}else W(0,0,-.31,.78);V(!y||O.matches)}let K=new i,q=new n(new t(0,1,0),0),J=new t,Y=new r,X=!1,Z=0,Q=0;function $(e){let t=h.getBoundingClientRect();return Y.set(2*(e.clientX-t.left)/t.width-1,1-2*(e.clientY-t.top)/t.height),!y||k!==0?d(Y,t.width/t.height,k===0):(K.setFromCamera(Y,C),K.ray.intersectPlane(q,J)&&Math.max(Math.abs(J.x),Math.abs(J.z))<5?J:null)}return h.addEventListener(`pointerdown`,e=>{if(!e.isPrimary||e.button!==0)return;let t=$(e);X=y&&k===0&&(!t||e.shiftKey),!X&&t&&W(t.x,t.z),y&&k===0&&(Z=e.clientX,Q=e.clientY,h.setPointerCapture(e.pointerId))},{signal:B}),h.addEventListener(`pointermove`,e=>{if(h.hasPointerCapture(e.pointerId)){if(X)F-=(e.clientX-Z)*.008,I=m(I+(e.clientY-Q)*.006,.11,1.21),Z=e.clientX,Q=e.clientY,L.request();else{let t=$(e);t&&W(t.x,t.z,-.066,.39)}}},{signal:B}),h.addEventListener(`keydown`,e=>{if(e.key===`Enter`)W();else if(y&&k===0&&(e.key===`ArrowLeft`||e.key===`ArrowRight`))F+=e.key===`ArrowLeft`?-.16:.16,L.request();else return;e.preventDefault()},{signal:B}),h.addEventListener(`webglcontextrestored`,G,{signal:B}),G(),{reset:G,drop:W,select(e){k=e,L.request()},toggle(){V(!N)},step(){V(!0),H()},edit(e,t,n){if(!`// One fragment owns one cell. The framebuffer being sampled is never the one being written.
varying vec2 coord;
uniform sampler2D state;
uniform vec4 pulse;
uniform bool advance;
float atCell(vec2 offset){return texture2D(state,coord+offset/GRID).r;}
float hill(float d){return .5+.5*cos(3.141593*min(d,1.0));}
void main(){
  vec2 samplePair=texture2D(state,coord).rg;
  float h=samplePair.r, v=samplePair.g;
  vec2 p=(coord-.5)*GRID/(GRID-1.0)*SPAN;
  if (advance) {
    float laplace = atCell(vec2(-1, 0)) + atCell(vec2(1, 0))
                  + atCell(vec2(0, -1)) + atCell(vec2(0, 1)) - 4.0 * h;
    v = (v + 0.29 * laplace) * 0.993;
    h += v;
  }
  if(pulse.z>0.0){
    float d=length(p-pulse.xy)/pulse.z;
    h+=pulse.w*(hill(d)-.25*hill(.5*d));
  }
  #ifdef EXTERNAL_FORCE
    h += addedHeight(p);
  #endif
  gl_FragColor=vec4(clamp(h,-.42,.42),clamp(v,-.16,.16),0.,1.);
}
`.includes(e))throw Error(`找不到速度公式。`);S.change(f.replace(e,t),n),G()},dispose(){z.abort(),R.disconnect(),L.dispose(),S.dispose(),T?.geometry.dispose(),T?.material.dispose(),E.geometry.dispose(),E.material.dispose(),x.dispose()}}}export{h as gridScene};