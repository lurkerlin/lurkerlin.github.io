import{i as e,r as t,t as n}from"./grid.g_BtI2fs.js";import{$t as r,At as i,Ct as a,It as o,M as s,N as c,Qt as l,Z as u,d,ht as f,lt as p,p as m,tn as h,w as g}from"./three.module.D9d03oeT.js";var _=`// One fragment owns one cell. The framebuffer being sampled is never the one being written.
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
`,v=`varying vec2 coord;
void main(){coord=uv;gl_Position=vec4(position.xy,0.,1.);}`;function y(s,l,u,d=_,y={}){let b=!u&&s.extensions.has(`EXT_color_buffer_float`),x=Array.from({length:2},()=>new h(l,l,{type:c,depthBuffer:!1,magFilter:f,minFilter:f})),S=b?[]:[new Float32Array(l*l*4),new Float32Array(l*l*4)],C,w=S.map(e=>new g(e,l,l,i,c)),T={state:{value:x[0].texture},advance:{value:!1},pulse:{value:new r},...y},E=new o({vertexShader:v,fragmentShader:d,uniforms:T,defines:{GRID:l.toFixed(1),SPAN:10 .toFixed(1)},depthTest:!1,depthWrite:!1}),D=new p(new a(2,2),E);D.frustumCulled=!1;let O=new m,k=0;function A(){if(k=0,b){for(let e of x)s.setRenderTarget(e),s.clear();s.setRenderTarget(null)}else for(let[e,t]of w.entries())S[e].fill(0),t.needsUpdate=!0}function j(r,i,a){let o=1-k;if(b)T.state.value=x[k].texture,T.advance.value=r,i?T.pulse.value.copy(i):T.pulse.value.z=0,s.setRenderTarget(x[o]),s.render(D,O),s.setRenderTarget(null);else{let s=S[o];if(r?e(S[k],s,l,C):s.set(S[k]),i||a)for(let e=0;e<l*l;e++){let t=(e%l/(l-1)-.5)*10,r=(Math.floor(e/l)/(l-1)-.5)*10;if(i){let a=Math.hypot(t-i.x,r-i.y)/i.z;s[e*4]+=i.w*(n(a)-.25*n(.5*a))}a&&(s[e*4]+=a(t,r))}t(s),w[o].needsUpdate=!0}k=o}return{reset:A,update:j,gpu:b,get read(){return k},texture(e=k){return b?x[e].texture:w[e]},change(e,t){b?(E.fragmentShader=e,E.needsUpdate=!0):C=t},dispose(){E.dispose(),D.geometry.dispose();for(let e of[...x,...w])e.dispose()}}}var b=`// Lines follow the very same height field as the shaded surface. Only the middle row
// survives the transition to a cross-section. No image crossfade or captured frame.
uniform sampler2D heights;
uniform float flatten, aspect;
// Centre and half-extents in clip space, shared by the cover and the full-size cutaway.
uniform vec4 profile;
varying float opacity, centre;
void main(){
  centre=position.y*(1.-smoothstep(.05,.94,flatten));
  float h=texture2D(heights,(position.xz/SPAN*(GRID-1.)+GRID*.5)/GRID).r;
  vec4 clip=projectionMatrix*viewMatrix*vec4(position.x,h*mix(3.75,1.,flatten),position.z,1.);
  vec2 line=profile.xy+vec2(position.x*2./SPAN,h*min(2.6,aspect*1.35))*profile.zw;
  gl_Position=mix(clip,vec4(line*clip.w,0.,clip.w),flatten);
  opacity=mix(.48,1.,position.y);
  if(position.y<.5) opacity*=1.-smoothstep(.55,.96,flatten);
}
`,x=5;function S(e){let t=[];for(let n=0;n<e;n+=8){let r=10*(n/(e-1)-.5);for(let n=0;n<e-1;n++){let i=10*(n/(e-1)-.5),a=i+10/(e-1);t.push(i,+(r===0),r,a,+(r===0),r,r,0,i,r,0,a)}}let n=new d;return n.setAttribute(`position`,new s(t,3)),n}function C(e,t){let n={SPAN:10 .toFixed(1),GRID:e.toFixed(1)},r=new o({defines:n,uniforms:t,vertexShader:b,transparent:!0,depthTest:!1,depthWrite:!1,fragmentShader:`uniform float reveal;varying float opacity;
      varying float centre;
      void main(){
        vec3 ink=mix(vec3(.38,.91,.94),vec3(1.,.73,.39),centre);
        gl_FragColor=vec4(ink,opacity*reveal);
      }`}),i=new u(S(e),r);return i.frustumCulled=!1,i}function w(e){let t=new o({vertexShader:v,depthTest:!1,depthWrite:!1,uniforms:{a:{value:e.texture(0)},b:{value:e.texture(1)},mode:{value:0},current:{value:0},ratio:{value:1}},fragmentShader:`varying vec2 coord;uniform sampler2D a,b;uniform int mode,current;uniform float ratio;
    void main(){
      vec2 uv=coord;
      if(mode==0) uv.x=fract(uv.x*2.);
      float aspect=mode==0 ? ratio*.5 : ratio;
      uv=(uv-.5)*vec2(max(1.,aspect),max(1.,1./aspect))*1.07+.5;
      if(min(uv.x,uv.y)<0.||max(uv.x,uv.y)>1.) discard;
      bool first=mode==0 ? coord.x<.5 : current==0;
      vec4 value=first?texture2D(a,uv):texture2D(b,uv);
      if(mode==3){gl_FragColor=vec4(value.rrr*2.,1.);return;}
      float x=mode==2?value.g*4.:value.r;
      vec3 color=x<0.?vec3(.035,.23,.58):vec3(1.,.73,.34);
      gl_FragColor=vec4(mix(vec3(.035,.18,.23),color,1.-exp(-abs(x)*80.)),1.);
    }`}),n=new p(new a(2,2),t);return n.frustumCulled=!1,n}function T(e,t,n){let r=n?(e.x+1)%1*2-1:e.x,i=t/(n?2:1),a=r*Math.max(1,i)*.535,o=e.y*Math.max(1,1/i)*.535;return Math.max(Math.abs(a),Math.abs(o))<=.5?{x:10*a,z:10*o}:null}function E(e,t,n,r,i,a,o=!1){let s=new l;e.clearViewOffset(),e.aspect=t/n,e.zoom=1;let c=a===void 0,u=i+Math.max(0,1-e.aspect)*.39;e.position.set(Math.sin(r)*Math.cos(u),Math.sin(u),Math.cos(r)*Math.cos(u)).multiplyScalar(20),e.lookAt(0,c?0:-1.35,0),e.updateMatrixWorld(),e.updateProjectionMatrix();let d=1/0,f=1/0,p=-1/0,m=-1/0;for(let t of[-x,x])for(let n of c?[-.36,.36]:[-a,.82])for(let r of[-x,x])s.set(t,n,r).project(e),d=Math.min(d,s.x),p=Math.max(p,s.x),m=Math.max(m,s.y),f=Math.min(f,s.y);let h=Math.min(1.88/(p-d),(o?1.49:1.84)/(m-f));e.zoom=h,e.setViewOffset(t,n,h*(d+p)*t/4,-h*(m+f)*n/4,t,n)}export{y as a,C as i,T as n,_ as o,w as r,E as t};