import{A as e,Ft as t,It as n,Lt as r,M as i,P as a,Ut as o,Zt as s,bt as c,d as l,lt as u,r as d,ut as f,y as p}from"./three.module.D9d03oeT.js";import{t as m}from"./animation.B-4aRNHM.js";import{r as h}from"./frames.DuDnupZH.js";import{t as g}from"./motion.Bb8Jc4L5.js";var _=new r;_.moveTo(-.32,-.5),_.lineTo(.32,-.5),_.quadraticCurveTo(.5,-.5,.5,-.32),_.lineTo(.5,.32),_.quadraticCurveTo(.5,.5,.32,.5),_.lineTo(-.32,.5),_.quadraticCurveTo(-.5,.5,-.5,.32),_.lineTo(-.5,-.32),_.quadraticCurveTo(-.5,-.5,-.32,-.5);var v=new r;v.moveTo(-.27,-.32),v.bezierCurveTo(-.55,-.33,-.56,.24,-.28,.23),v.bezierCurveTo(-.22,.54,.13,.58,.21,.27),v.bezierCurveTo(.46,.31,.55,-.05,.41,-.23),v.bezierCurveTo(.37,-.35,.22,-.39,.13,-.34),v.bezierCurveTo(.02,-.5,-.18,-.46,-.27,-.32);var y=new r,b=Array.from({length:10},(e,t)=>{let n=t*Math.PI/5,r=t%2?.28:.56;return new s(Math.sin(n)*r,Math.cos(n)*r)});for(let e=0;e<b.length;e++){let t=b[e],n=t.clone().lerp(b[(e+9)%10],.17),r=t.clone().lerp(b[(e+1)%10],.17);e===0?y.moveTo(n.x,n.y):y.lineTo(n.x,n.y),y.quadraticCurveTo(t.x,t.y,r.x,r.y)}y.closePath();function x(t,n){let r=new e(t,{depth:.25,bevelEnabled:!0,bevelThickness:.085,bevelSize:n,bevelSegments:7,curveSegments:14});return r.center(),r.scale(1/(1+2*n),1/(1+2*n),1),r}function S(e,t,r=!1){return new n({uniforms:{ink:{value:new p(e)},edge:{value:new p(t)},pearl:{value:r}},vertexShader:`varying vec3 n;
    varying vec3 local;
    void main(){
      n = normalize(normalMatrix * normal);
      local = position;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.);
    }`,fragmentShader:`uniform vec3 ink;
    uniform vec3 edge;
    uniform bool pearl;
    varying vec3 n;
    varying vec3 local;
    float speck(vec2 uv){return fract(52.982*fract(dot(uv,vec2(0.06711056,0.00583715))));}
    void main(){
      vec3 normal=normalize(n);
      float light=dot(normal,normalize(vec3(-.62,.78,1.)));
      float rim=1.-max(0.,normal.z);
      vec3 paper=vec3(1.,.961,.83);
      float grain = speck(gl_FragCoord.xy)-.5;
      vec3 color=mix(edge,ink,.16+.84*smoothstep(-.25,.45,light));
      color*=.97+local.y*.11+grain*.055;
      if(pearl){
        color=mix(color, paper,.36*smoothstep(-.2,.83,light));
        color=mix(color, vec3(.92,.66,.39),sin(rim*3.14)*.16);
        color+=vec3(.5,.52,.48)*pow(rim,2.)*.74;
        vec2 reflection=(normal.xy-vec2(-.35,.49))*vec2(1.,1.3);
        float stripe=length(vec2(reflection.x+reflection.y*.58,reflection.y*.64));
        color=mix(color,vec3(1.),.97*(1.-smoothstep(.12,.145,stripe)));
        color=mix(color,vec3(1.),1.-smoothstep(.041,.06,length(normal.xy-vec2(-.12,.58))));
        color+=.32*paper*smoothstep(.56,.75,-normal.y)*(1.-smoothstep(.75,.82,-normal.y));
      }else{
        color=mix(color,edge,.69*(1.-smoothstep(-.02,.13,local.z)));
        color+=paper*.31*smoothstep(.80,.98,light);
        color+=paper*.25*pow(max(0.,dot(normal,normalize(vec3(-.38,.47,1.)))),55.);
        color+=paper*.09*smoothstep(.28,.48,rim);
      }
      color=mix(color,edge*.21,smoothstep(.71,.99,rim)*.85);
      gl_FragColor=vec4(color,1.);
      #include <colorspace_fragment>
    }`})}function C(){let e=new r;e.absarc(0,0,.5,0,2*Math.PI,!1);let t={pearl:new o(.5,56,36),key:x(_,.076),cloud:x(v,.045),coin:x(e,.06),star:x(y,.022)},n={pearl:S(`#ffedce`,`#bb7952`,!0),cream:S(`#ffebc4`,`#bc8553`),amber:S(`#ffad32`,`#ae4615`),green:S(`#27524a`,`#0b2421`)},s=new f({color:530709,transparent:!0,opacity:.55}),c=new l;c.setAttribute(`position`,new i([0,.29,0,-1.06,.17,0,0,.12,0,0,.095,0,-1.54,-.03,0,0,-.12,0,0,-.13,0,-.84,-.36,0,0,-.29,0],3));let d=new f({color:0xffecc3,side:2,transparent:!0,opacity:.93});return{create(e){let r=e.dataset.model,i=t[r],o=new a,l=new u(i,n.cream),f=new u(i,s),p=new u(c,d);return f.position.set(.025,-.067,-.33),f.scale.set(1.035,1.03,.12),p.position.z=-.24,o.add(f,p,l),{group:o,pose(t,i,a,o,s){let c=Math.min(.18,Math.abs(i)*.011),u=r===`pearl`;l.material=u?n.pearl:n[e.dataset.finish]??n.cream,l.rotation.set(u?0:.29+t*.09,o*.105,-i*.006),l.position.y=(u?0:.026)-t*.073+s*.24,l.scale.set(1+c*.48+s*.2,1-c-t*.046+s*.3,1-t*.23),f.position.y=-.067+t*.025,p.visible=Math.abs(a)>.07,p.scale.x=a}}},dispose(){for(let e of[...Object.values(t),...Object.values(n),s,c,d])e.dispose()}}}function w(e,n,r){let i=e.getContext(`webgl2`,{alpha:!0,antialias:!0});if(!i)return;let a=new d({canvas:e,context:i,alpha:!0,antialias:!0}),o=new c(0,1,1,0,1,2e3);o.position.z=1e3;let s=new t,l=C(),u=new Map,f=!0,p=!0,_=0,v=0;function y(e){let t=l.create(e);return s.add(t.group),T.observe(e),{...t,left:0,top:0,action:e.closest(`[data-control]`),track:e.closest(`[data-track]`),travel:0,slide:{position:Number(e.dataset.position??0),velocity:0},push:{position:0,velocity:0},strike:``,elapsed:1/0}}function b(){for(let[e,t]of u)n.contains(e)||(T.unobserve(e),s.remove(t.group),u.delete(e));for(let e of n.querySelectorAll(`[data-model]`))u.has(e)||u.set(e,y(e));f=!1,p=!0}function x(){let t=e.getBoundingClientRect();(_!==t.width||v!==t.height)&&(_=t.width,v=t.height,_&&v&&(a.setPixelRatio(h(_,v,window.devicePixelRatio)),a.setSize(_,v,!1),o.right=_,o.top=v,o.updateProjectionMatrix()));for(let[e,n]of u){let r=e.getBoundingClientRect(),i=n.track?.getBoundingClientRect();n.left=(i?.left??r.left)-t.left+r.width/2,n.top=r.top-t.top+r.height/2,n.travel=i?i.width-r.width:0,n.group.scale.set(r.width,r.height,Math.min(r.width,r.height)),n.group.visible=n.top+r.height>0&&n.top-r.height<v&&!!r.width}p=!1}let S=m(e,e=>{if(f&&b(),p&&x(),!_||!v||i.isContextLost())return!1;let{settings:t,reduced:c,rate:l}=r(),d=!1;for(let[n,r]of u){let{group:i,push:a,slide:o,action:s}=r,u=Number(n.dataset.position??0),f=s?.dataset.control,p=s?.dataset.strike??``;r.strike!==p&&(r.strike=p,r.elapsed=0),r.elapsed+=e*l;let m=n.dataset.model===`star`,h=+(n.dataset.down===`true`||f!==`radio`&&!m&&s?.dataset.down===`true`),_=n.dataset.model===`pearl`;if(c||!i.visible||!_?(o.position=u,o.velocity=0):g(o,u,e*l,t)&&(d=!0),c||!i.visible?(a.position=h,a.velocity=0):g(a,h,e*l,t)&&(d=!0),!i.visible)continue;let y=_?o.velocity:Number(n.dataset.speed??0),b=t.streaks&&!c?Math.sign(y)*Math.min(.9,Math.max(0,Math.abs(y)-.8)*.14):0,x=Number(s?.dataset.tilt??0),S=Math.min(1.035,Math.max(-.035,o.position));i.position.set(r.left+r.travel*S,v-r.top,0),i.rotation.z=Number(n.dataset.angle??0);let C=0;if(!c&&r.elapsed<.55){let e=Number(n.dataset.delay??0),t=r.elapsed-e;t>=0&&t<.34&&(C=Math.cos(t*26)*Math.exp(-t*10)),d=!0}if(m)i.rotation.z+=C*.28,r.pose(0,0,0,x,C);else{let e=f===`undo`?.48:1;r.pose(Math.min(1.1,a.position+C*.88)*e,y,b,x,0)}}return a.render(s,o),n.dataset.graphics=`3d`,d}),w=()=>{p=!0,S.request()},T=new ResizeObserver(w);T.observe(e);let E=new MutationObserver(e=>{for(let t of e){if(t.type===`childList`){if(t.target instanceof Element&&t.target.closest(`.tui-fx`))continue;f=!0}S.request()}});E.observe(n,{subtree:!0,childList:!0,attributes:!0,attributeFilter:[`data-position`,`data-down`,`data-tilt`,`data-speed`,`data-finish`,`data-angle`,`data-strike`,`data-rate`,`data-reduced`]});let D=()=>{delete n.dataset.graphics};return e.addEventListener(`webglcontextlost`,D),n.addEventListener(`scroll`,w,!0),window.addEventListener(`resize`,w),()=>{S.dispose(),E.disconnect(),T.disconnect(),D(),e.removeEventListener(`webglcontextlost`,D),n.removeEventListener(`scroll`,w,!0),window.removeEventListener(`resize`,w),l.dispose(),a.dispose()}}export{w as mountModels};