import{t as e}from"./errors-DjppR7Ty.DGsI8bn7.js";var t={offset:{max:1,min:-1},scale:{max:2.5,min:.25}},n=Object.freeze({offsetX:0,offsetY:0,scale:1}),r=Object.freeze({offsetX:0,offsetY:-.5,scale:.5});function i(e,{max:t,min:n}){return Number.isFinite(e)?Math.min(t,Math.max(n,e)):n}function a(e){return{offsetX:i(e.offsetX,t.offset),offsetY:i(e.offsetY,t.offset),scale:i(e.scale,t.scale)}}function o(e,t){return{x:t.width>0?(e.x-t.left)/t.width-.5:0,y:t.height>0?(e.y-t.top)/t.height-1:0}}function s(e,n,r){let o=i(n,t.scale),s=e.scale===0?1:o/e.scale;return a({offsetX:r.x-(r.x-e.offsetX)*s,offsetY:r.y-(r.y-e.offsetY)*s,scale:o})}function c(e,t){return e.scale===t.scale&&e.offsetX===t.offsetX&&e.offsetY===t.offsetY}function l(e){return{offsetX:e.offsetX,offsetY:e.offsetY,scale:e.scale,units:`stage`}}function ee(e,t){if(e===`full`)return{...r};if(e===`upper-body`)return{...n};let i=e.units===`stage`,o=e.offsetX??0,s=e.offsetY??0;return a({offsetX:i?o:t.width>0?o/t.width:0,offsetY:i?s:t.height>0?s/t.height:0,scale:e.scale})}function u(e){return Number(e.toFixed(3))}function d(e){let{offsetX:t,offsetY:n,scale:r}=e;return`{ scale: ${u(r)}, offsetX: ${u(t)}, offsetY: ${u(n)}, units: 'stage' }`}var te=`
:host {
  --debug-accent: #ff718f;
  --debug-line: #343942;
  position: absolute;
  inset: 0;
  z-index: 2147483000;
  color-scheme: dark;
  color: #f5f5f6;
  font: 12px/1.45 'MiSans Latin', 'Pretendard Variable', ui-sans-serif, system-ui, sans-serif;
}

* { box-sizing: border-box; }

.surface {
  position: absolute;
  inset: 0;
  cursor: grab;
  touch-action: none;
  outline: none;
}
.surface[data-dragging='true'] { cursor: grabbing; }
.surface:focus-visible { box-shadow: inset 0 0 0 2px var(--debug-accent); }

.frame {
  position: absolute;
  inset: 0;
  border: 1px dashed rgba(245, 245, 246, .3);
  pointer-events: none;
}
.crosshair {
  position: absolute;
  background: rgba(245, 245, 246, .16);
  pointer-events: none;
}
.crosshair.x { left: 50%; top: 0; bottom: 0; width: 1px; }
.crosshair.y { top: 50%; left: 0; right: 0; height: 1px; }

/* One row at every width. A wrapping toolbar grew to a third of a phone-sized
   canvas, covering the model it exists to position. */
.bar {
  position: absolute;
  left: 50%;
  bottom: 14px;
  transform: translateX(-50%);
  display: flex;
  flex-wrap: nowrap;
  align-items: center;
  gap: 0;
  max-width: calc(100% - 24px);
  padding: 5px 7px;
  overflow-x: auto;
  scrollbar-width: none;
  border-radius: 13px;
  background: rgba(23, 26, 32, .94);
  white-space: nowrap;
}
.bar::-webkit-scrollbar { display: none; }
.bar[data-dragging='true'] { opacity: .3; }
@media (prefers-reduced-motion: no-preference) {
  .bar { transition: opacity .12s ease; }
}

/* Hierarchy by brightness, not by filling the selected item. A high-contrast
   chip on a near-black canvas pulls the eye off the model being positioned. */
button {
  flex: none;
  min-height: 26px;
  padding: 4px 10px;
  color: #8b919c;
  border: 0;
  border-radius: 8px;
  background: transparent;
  font: inherit;
  cursor: pointer;
}
button:hover { color: #d7dae0; }
button:disabled { color: #565c66; cursor: default; }
button:focus-visible { outline: 2px solid var(--debug-accent); outline-offset: -2px; }
button[aria-pressed='true'] { color: #f5f5f6; }
button.step { min-width: 28px; padding: 4px 0; font-size: 15px; }

.zoom {
  flex: none;
  min-width: 44px;
  color: #f5f5f6;
  text-align: center;
  font-variant-numeric: tabular-nums;
}

.divider {
  flex: none;
  width: 1px;
  height: 16px;
  margin: 0 7px;
  background: rgba(245, 245, 246, .12);
}

/* Onboarding, not chrome: it goes once the tool has been touched. */
.hint {
  position: absolute;
  left: 50%;
  bottom: 56px;
  transform: translateX(-50%);
  max-width: calc(100% - 24px);
  margin: 0;
  padding: 5px 12px;
  border-radius: 999px;
  background: rgba(23, 26, 32, .82);
  color: #8b919c;
  text-align: center;
}

/* Only shown when the clipboard refuses, so the value can still be selected. */
.value {
  position: absolute;
  left: 50%;
  bottom: 52px;
  transform: translateX(-50%);
  max-width: calc(100% - 24px);
  overflow-x: auto;
  padding: 6px 10px;
  border: 1px solid var(--debug-line);
  border-radius: 7px;
  background: #0b0d11;
  color: #d7dae0;
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  white-space: nowrap;
  user-select: all;
}

[hidden] { display: none !important; }
`,f=.01,ne=.001,p=.05,re={ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1]};function m(t){throw new e(`invalid-props`,t)}function h(e){e&&typeof e==`object`||m(`Debug overlay target must be a Live2D instance.`);for(let t of[`setFit`,`getFit`])typeof e[t]!=`function`&&m(`Debug overlay target must provide ${t}().`)}function g(t){if(typeof document>`u`)throw new e(`browser-only`,`The Live2D debug overlay can only be mounted in a browser.`);t&&typeof t==`object`||m(`mountLive2DDebugOverlay options must be an object.`),h(t.target),t.container instanceof HTMLElement||m(`mountLive2DDebugOverlay container must be an HTMLElement.`);let{container:i}=t,u=t.target,g=!1,_=0,v=!1,y=!1,b=0,ie=i.style.position,x=getComputedStyle(i).position;x&&x!==`static`||(i.style.position=`relative`);let S=document.createElement(`div`);S.dataset.live2dDebug=``;let ae=S.attachShadow({mode:`open`}),C=document.createElement(`style`);C.textContent=te;let w=document.createElement(`div`);w.className=`surface`,w.tabIndex=0,w.setAttribute(`role`,`application`),w.setAttribute(`aria-label`,`Live2D placement. Drag to move, scroll to zoom, arrow keys to nudge.`),w.innerHTML=`<div class="frame"></div><div class="crosshair x"></div><div class="crosshair y"></div>`;let T=document.createElement(`div`);T.className=`bar`;let E=document.createElement(`output`);E.className=`zoom`;let D=document.createElement(`code`);D.className=`value`,D.hidden=!0;let O=document.createElement(`p`);O.className=`hint`,O.textContent=`Drag to move, scroll to zoom, arrow keys to nudge.`;let k=(e,t,n)=>{let r=document.createElement(`button`);return r.type=`button`,r.textContent=e,n&&(r.className=n),r.addEventListener(`click`,t),r},A=()=>{let e=document.createElement(`span`);return e.className=`divider`,e.setAttribute(`aria-hidden`,`true`),e},j=()=>i.getBoundingClientRect(),M=e=>ee(e.getFit(),{height:j().height,width:j().width}),N=M(u),P,F,I,L,R={...N},z=()=>{D.textContent=d(N),E.textContent=`${Math.round(N.scale*100)}%`,P.setAttribute(`aria-pressed`,String(c(N,n))),F.setAttribute(`aria-pressed`,String(c(N,r))),I.disabled=c(N,R)},B=()=>{O.hidden=!0},V=e=>{N=a(e),z(),v||(v=!0,_=requestAnimationFrame(()=>{if(v=!1,_=0,g)return;let e=l(N);y=!0;try{u.setFit(e)}finally{y=!1}t.onChange?.(e)}))},oe=e=>{L.textContent=e,clearTimeout(b),b=window.setTimeout(()=>{g||(L.textContent=`Copy`)},2e3)},H=()=>{B();let e=d(N),t=navigator.clipboard;t?t.writeText(e).then(()=>oe(`Copied`)).catch(()=>{D.hidden=!1}):D.hidden=!1},U=e=>{B(),V({...e})},W=e=>{B(),G(e)};P=k(`Upper body`,()=>U(n)),F=k(`Full`,()=>U(r)),I=k(`Reset`,()=>U(R)),L=k(`Copy`,H),T.append(k(`−`,()=>W(-.05),`step`),E,k(`+`,()=>W(p),`step`),A(),P,F,I,A(),L),ae.append(C,w,O,D,T),i.append(S),z();function G(e){V(s(N,N.scale+e,{x:N.offsetX,y:N.offsetY}))}let K=null,q=e=>{w.dataset.dragging=String(e),T.dataset.dragging=String(e)},J=e=>{e.stopPropagation(),e.button===0&&(B(),w.setPointerCapture(e.pointerId),K={placement:N,pointerId:e.pointerId,x:e.clientX,y:e.clientY},q(!0),w.focus())},Y=e=>{if(!K||K.pointerId!==e.pointerId)return;e.stopPropagation();let t=j();V({...K.placement,offsetX:K.placement.offsetX+(e.clientX-K.x)/Math.max(1,t.width),offsetY:K.placement.offsetY+(e.clientY-K.y)/Math.max(1,t.height)})},X=e=>{K&&K.pointerId===e.pointerId&&(e.stopPropagation(),w.hasPointerCapture(e.pointerId)&&w.releasePointerCapture(e.pointerId),K=null,q(!1))},Z=e=>{e.preventDefault(),e.stopPropagation(),B();let t=e.deltaMode===1?e.deltaY*16:e.deltaY;V(s(N,N.scale*Math.exp(-t*.0015),o({x:e.clientX,y:e.clientY},j())))},Q=e=>{let t=re[e.key];if(t){e.preventDefault(),B();let n=e.shiftKey?ne:f;V({...N,offsetX:N.offsetX+t[0]*n,offsetY:N.offsetY+t[1]*n})}else e.key===`+`||e.key===`=`?(e.preventDefault(),B(),G(p)):e.key===`-`&&(e.preventDefault(),B(),G(-.05))},$=e=>e.stopPropagation();return w.addEventListener(`click`,$),w.addEventListener(`pointerdown`,J),w.addEventListener(`pointermove`,Y),w.addEventListener(`pointerup`,X),w.addEventListener(`pointercancel`,X),w.addEventListener(`wheel`,Z,{passive:!1}),w.addEventListener(`keydown`,Q),{dispose(){g||(g=!0,clearTimeout(b),_&&cancelAnimationFrame(_),_=0,v=!1,w.removeEventListener(`click`,$),w.removeEventListener(`pointerdown`,J),w.removeEventListener(`pointermove`,Y),w.removeEventListener(`pointerup`,X),w.removeEventListener(`pointercancel`,X),w.removeEventListener(`wheel`,Z),w.removeEventListener(`keydown`,Q),S.remove(),i.style.position=ie)},getFit:()=>l(N),refresh(){g||y||(N=M(u),R={...N},z())},setTarget(e){h(e),u=e,N=M(e),R={...N},z()}}}export{g as mountLive2DDebugOverlay};