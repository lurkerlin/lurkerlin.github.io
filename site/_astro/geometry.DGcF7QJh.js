import{r as e}from"./rolldown-runtime.BLXQ4ufn.js";import{t}from"./react.DCcXTWyA.js";import{n,t as r}from"./clipboard.B8xeqxh3.js";import{A as i,Ct as a,It as o,Lt as s,Pt as c,Qt as l,Rt as u,Zt as d,ct as f,d as p,m,st as h,u as g,w as _}from"./three.module.D9d03oeT.js";var v={common:{label:`Common`,mark:`●`,weight:46,rank:0},uncommon:{label:`Uncommon`,mark:`◆`,weight:26,rank:1},rare:{label:`Rare`,mark:`◆◆`,weight:16,rank:2},epic:{label:`Epic`,mark:`✦`,weight:8,rank:3},legendary:{label:`Legendary`,mark:`★`,weight:4,rank:4}},y={gloss:`亮面覆膜`,pearl:`珠光`,galaxy:`星河闪粉`,dots:`点阵镭射`,sunburst:`放射镭射`,chrome:`镜面银箔`},b=[{id:`shard`,number:1,name:`Shard`,type:`CRYSTAL`,flavor:`Grows a new facet every full moon.`,rarity:`epic`,finish:`galaxy`,character:`gem`,backdrop:`nebula`,palette:{stock:[`#2b2350`,`#1a1636`],ink:`#f4f0ff`,pill:`#f4f0ff`,pillInk:`#2b2350`,art:[`#6a3cc9`,`#1b1240`]}},{id:`orbo`,number:2,name:`Orbo`,type:`PLANET`,flavor:`Its ring is mostly lost socks.`,rarity:`rare`,finish:`dots`,character:`planet`,backdrop:`grid`,palette:{stock:[`#1d2a5c`,`#121a3d`],ink:`#eef3ff`,pill:`#5df2c2`,pillInk:`#0f2a33`,art:[`#2b3f8f`,`#141c49`]}},{id:`mochi`,number:3,name:`Mochi`,type:`JELLY`,flavor:`Bounces twice before it says hello.`,rarity:`common`,finish:`pearl`,character:`jelly`,backdrop:`rings`,palette:{stock:[`#ffe1d6`,`#ffcfbf`],ink:`#5a2a22`,pill:`#5a2a22`,pillInk:`#ffe8df`,art:[`#ffb39c`,`#ff8a6f`]}},{id:`twinkle`,number:4,name:`Twinkle`,type:`STAR`,flavor:`Shows up late, outshines everyone.`,rarity:`legendary`,finish:`sunburst`,character:`star`,backdrop:`rays`,palette:{stock:[`#ffd2e4`,`#ffb3cf`],ink:`#5b1838`,pill:`#5b1838`,pillInk:`#ffe3ee`,art:[`#ffe36b`,`#ff4f9a`]}},{id:`blocky`,number:5,name:`Blocky`,type:`BLOCK`,flavor:`Six sides, one opinion.`,rarity:`common`,finish:`gloss`,character:`cube`,backdrop:`glow`,palette:{stock:[`#e6f8c8`,`#d3f0a4`],ink:`#2c4210`,pill:`#2c4210`,pillInk:`#eefbd6`,art:[`#b8ec5a`,`#1f6b46`]}},{id:`drip`,number:6,name:`Drip`,type:`WATER`,flavor:`Never spills a secret, only itself.`,rarity:`uncommon`,finish:`gloss`,character:`drop`,backdrop:`bubbles`,palette:{stock:[`#d9f4ff`,`#bfe9fb`],ink:`#0f3d52`,pill:`#0f3d52`,pillInk:`#def6ff`,art:[`#7fe0ff`,`#2a8fd6`]}},{id:`puff`,number:7,name:`Puff`,type:`CLOUD`,flavor:`Naps wherever the wind leaves it.`,rarity:`uncommon`,finish:`pearl`,character:`cloud`,backdrop:`sky`,palette:{stock:[`#ece6ff`,`#dcd2ff`],ink:`#3a2d6b`,pill:`#3a2d6b`,pillInk:`#f1edff`,art:[`#c9d8ff`,`#9f8cf5`]}},{id:`luno`,number:8,name:`Luno`,type:`MOON`,flavor:`Only half awake, all the time.`,rarity:`rare`,finish:`chrome`,character:`moon`,backdrop:`chrome`,palette:{stock:[`#e9ebf0`,`#cfd3dc`],ink:`#262a35`,pill:`#262a35`,pillInk:`#eef0f4`,art:[`#f4f5f8`,`#8e95a6`]}}],ee=v.rare.rank;function te(e=Math.random,t=b,n=5){let r=[...t],i=[],a=t=>{let n=t.reduce((e,t)=>e+v[t.rarity].weight,0),r=e()*n;for(let e of t)if(r-=v[e.rarity].weight,r<0)return e;return t[t.length-1]};for(;i.length<n&&r.length>0;){let e=i.length===n-1,t=i.some(e=>v[e.rarity].rank>=ee),o=r.filter(e=>v[e.rarity].rank>=ee),s=a(e&&!t&&o.length>0?o:r);i.push(s),r.splice(r.indexOf(s),1)}return i.sort((e,t)=>v[e.rarity].rank-v[t.rarity].rank||e.number-t.number)}function ne(e,t){let n={...e},r=[];for(let{id:e}of t)n[e]||r.push(e),n[e]=(n[e]??0)+1;return{counts:n,fresh:r}}function re(e){let t=e>>>0||1;return()=>{t=t+0x6d2b79f5>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function ie(e,t=b){let n=e=>String(e).padStart(3,`0`);return`No. ${n(e.number)} / ${n(t.length)}`}var ae=[1,1.4],x=640,S=896,oe=1.25,C={x:36,y:36,w:568,h:580,r:26},w=C.x+C.w/2,T=C.y+C.h/2,se=[(w/x-.5)*ae[0],(.5-T/S)*ae[1]],E=`"ui-rounded", "SF Pro Rounded", "Nunito", "Segoe UI", "PingFang SC", system-ui, sans-serif`,ce=`ui-monospace, "SF Mono", "Cascadia Mono", Menlo, Consolas, monospace`;function D(e=oe){let t=document.createElement(`canvas`);t.width=Math.round(x*e),t.height=Math.round(S*e);let n=t.getContext(`2d`);if(!n)throw Error(`2D canvas unavailable`);return n.scale(e,e),{canvas:t,ctx:n}}function O(e,t,n=!1){let r=new m(e);return r.colorSpace=t?c:``,r.premultiplyAlpha=n,r.anisotropy=8,r}function k(e,t,n,r,i,a){e.beginPath(),e.moveTo(t+a,n),e.arcTo(t+r,n,t+r,n+i,a),e.arcTo(t+r,n+i,t,n+i,a),e.arcTo(t,n+i,t,n,a),e.arcTo(t,n,t+r,n,a),e.closePath()}function A(e,t,n,r,i){let a=e.createRadialGradient(t,n,0,t,n,r);for(let[e,t]of i)a.addColorStop(e,t);return a}function j(e,t,n,r,i,a){e.save(),e.translate(t,n),e.scale(1,i/r),e.fillStyle=A(e,0,0,r,[[0,a],[1,a.replace(/[\d.]+\)$/,`0)`)]]),e.beginPath(),e.arc(0,0,r,0,Math.PI*2),e.fill(),e.restore()}function M(e,t,n,r){e.beginPath(),e.moveTo(t,n-r),e.quadraticCurveTo(t,n,t+r,n),e.quadraticCurveTo(t,n,t,n+r),e.quadraticCurveTo(t,n,t-r,n),e.quadraticCurveTo(t,n,t,n-r),e.fill()}function N(e,t){`letterSpacing`in e&&(e.letterSpacing=t)}function P(e,t,n,r,i=.16,a=`#1c1430`,o=!0){for(let s of[-1,1]){let c=t+s*i*r;e.fillStyle=a,e.beginPath(),e.ellipse(c,n,.042*r,.056*r,0,0,Math.PI*2),e.fill(),e.fillStyle=`#ffffff`,e.beginPath(),e.arc(c-.013*r,n-.02*r,.017*r,0,Math.PI*2),e.fill(),e.beginPath(),e.arc(c+.014*r,n+.02*r,.007*r,0,Math.PI*2),e.fill(),o&&j(e,t+s*(i+.08)*r,n+.075*r,.06*r,.032*r,`rgba(255,95,135,0.55)`)}e.strokeStyle=a,e.lineWidth=.017*r,e.lineCap=`round`,e.beginPath(),e.arc(t,n+.045*r,.04*r,.18*Math.PI,.82*Math.PI),e.stroke()}var le=(e,t,n,r)=>{let i=[[0,-.52],[.4,-.2],[.34,.3],[0,.52],[-.34,.3],[-.4,-.2]],a=[`#c9b8ff`,`#8f6bff`,`#5634d1`,`#3d2aa3`,`#6d86ff`,`#b7a4ff`],o=t,s=n-.04*r;i.forEach(([c,l],u)=>{let[d,f]=i[(u+1)%i.length],p=e.createLinearGradient(t+c*r,n+l*r,t+d*r,n+f*r);p.addColorStop(0,a[u]),p.addColorStop(1,a[(u+1)%a.length]),e.fillStyle=p,e.beginPath(),e.moveTo(o,s),e.lineTo(t+c*r,n+l*r),e.lineTo(t+d*r,n+f*r),e.closePath(),e.fill()}),e.strokeStyle=`rgba(255,255,255,0.55)`,e.lineWidth=.008*r,e.lineJoin=`round`;for(let[a,c]of i)e.beginPath(),e.moveTo(o,s),e.lineTo(t+a*r,n+c*r),e.stroke();e.strokeStyle=`#2a1a72`,e.lineWidth=.014*r,e.beginPath(),i.forEach(([i,a],o)=>{o===0?e.moveTo(t+i*r,n+a*r):e.lineTo(t+i*r,n+a*r)}),e.closePath(),e.stroke(),e.fillStyle=`rgba(255,255,255,0.6)`,e.beginPath(),e.moveTo(t-.3*r,n-.19*r),e.lineTo(t-.06*r,n-.44*r),e.lineTo(t-.1*r,n-.3*r),e.closePath(),e.fill(),P(e,t,n+.08*r,r,.14,`#140c33`)},ue=(e,t,n,r)=>{let i=i=>{let a=e.createLinearGradient(t-.6*r,n,t+.6*r,n);a.addColorStop(0,`#ff8fcf`),a.addColorStop(.5,`#ffd77a`),a.addColorStop(1,`#ff7db4`),e.strokeStyle=a,e.lineWidth=.06*r,e.lineCap=`round`,e.beginPath(),e.ellipse(t,n+.02*r,.6*r,.15*r,-.3,i?0:Math.PI,i?Math.PI:Math.PI*2),e.stroke()};i(!1),e.fillStyle=A(e,t-.13*r,n-.15*r,.5*r,[[0,`#b9d4ff`],[.4,`#5f72ff`],[1,`#2a1f94`]]),e.beginPath(),e.arc(t,n,.36*r,0,Math.PI*2),e.fill(),e.fillStyle=`rgba(255,255,255,0.16)`;for(let[i,a,o]of[[.16,-.18,.04],[-.2,.16,.05],[.22,.12,.03]])e.beginPath(),e.arc(t+i*r,n+a*r,o*r,0,Math.PI*2),e.fill();j(e,t-.14*r,n-.18*r,.1*r,.06*r,`rgba(255,255,255,0.7)`),P(e,t,n+.03*r,r,.14,`#120d3a`),i(!0)},de=(e,t,n,r)=>{e.fillStyle=A(e,t-.12*r,n-.16*r,.55*r,[[0,`#ffc2b6`],[.45,`#ff4d3f`],[1,`#b8121f`]]),e.beginPath(),e.ellipse(t,n+.02*r,.42*r,.39*r,0,0,Math.PI*2),e.fill(),e.strokeStyle=`rgba(255,200,190,0.5)`,e.lineWidth=.02*r,e.beginPath(),e.ellipse(t,n+.02*r,.38*r,.35*r,0,.2*Math.PI,.8*Math.PI),e.stroke(),e.save(),e.translate(t-.17*r,n-.2*r),e.rotate(-.6),e.fillStyle=`rgba(255,255,255,0.85)`,e.beginPath(),e.ellipse(0,0,.11*r,.055*r,0,0,Math.PI*2),e.fill(),e.restore(),e.fillStyle=`rgba(255,255,255,0.8)`,e.beginPath(),e.arc(t-.03*r,n-.29*r,.025*r,0,Math.PI*2),e.fill(),P(e,t,n+.04*r,r,.15,`#3a0a10`)};function fe(e,t,n,r,i){e.beginPath();for(let a=0;a<10;a++){let o=-Math.PI/2+a*Math.PI/5,s=a%2==0?r:i;a===0?e.moveTo(t+Math.cos(o)*s,n+Math.sin(o)*s):e.lineTo(t+Math.cos(o)*s,n+Math.sin(o)*s)}e.closePath()}function pe(e,t,n,r,i){e.lineJoin=`round`,fe(e,t,n+.03*r,.44*r,.22*r),e.fillStyle=i,e.strokeStyle=i,e.lineWidth=.1*r,e.fill(),e.stroke()}var me={gem:le,planet:ue,jelly:de,star:(e,t,n,r)=>{pe(e,t,n,r,A(e,t-.1*r,n-.12*r,.55*r,[[0,`#fff8c4`],[.45,`#ffd23f`],[1,`#e98d00`]])),e.strokeStyle=`rgba(255,255,255,0.7)`,e.lineWidth=.022*r,e.lineCap=`round`,e.beginPath(),e.moveTo(t-.06*r,n-.33*r),e.lineTo(t-.13*r,n-.16*r),e.stroke(),P(e,t,n+.06*r,r,.12,`#4a2600`)},cube:(e,t,n,r)=>{let i=.5*r,a=.17*r,o=-.13*r,s=t-.3*r,c=n-.18*r,l=(t,n)=>{e.beginPath(),t.forEach(([t,n],r)=>{r===0?e.moveTo(t,n):e.lineTo(t,n)}),e.closePath(),e.fillStyle=n,e.strokeStyle=n,e.lineJoin=`round`,e.lineWidth=.06*r,e.fill(),e.stroke()};l([[s,c],[s+i,c],[s+i+a,c+o],[s+a,c+o]],`#f4ffc2`),l([[s+i,c],[s+i+a,c+o],[s+i+a,c+i+o],[s+i,c+i]],`#93cf2a`);let u=e.createLinearGradient(s,c,s+i,c+i);u.addColorStop(0,`#e2fd7c`),u.addColorStop(1,`#b1e53a`),l([[s,c],[s+i,c],[s+i,c+i],[s,c+i]],u),j(e,s+.1*r,c+.08*r,.09*r,.05*r,`rgba(255,255,255,0.75)`),P(e,s+i/2,c+i*.52,r,.11,`#203300`)},drop:(e,t,n,r)=>{e.fillStyle=A(e,t-.1*r,n-.02*r,.5*r,[[0,`#d8f9ff`],[.45,`#4ccaf6`],[1,`#1670c4`]]),e.beginPath(),e.moveTo(t,n-.5*r),e.quadraticCurveTo(t+.36*r,n-.12*r,t+.32*r,n+.12*r),e.arc(t,n+.12*r,.32*r,0,Math.PI),e.quadraticCurveTo(t-.36*r,n-.12*r,t,n-.5*r),e.fill(),j(e,t-.13*r,n-.06*r,.07*r,.11*r,`rgba(255,255,255,0.8)`),P(e,t,n+.14*r,r,.13,`#06263f`)},cloud:(e,t,n,r)=>{let i=e.createLinearGradient(t,n-.35*r,t,n+.35*r);i.addColorStop(0,`#ffffff`),i.addColorStop(1,`#c8bdff`),e.fillStyle=i;for(let[i,a,o]of[[-.25,.06,.2],[0,-.07,.27],[.25,.04,.21],[-.1,.15,.2],[.12,.15,.2]])e.beginPath(),e.arc(t+i*r,n+a*r,o*r,0,Math.PI*2),e.fill();j(e,t-.08*r,n-.2*r,.12*r,.05*r,`rgba(255,255,255,0.9)`),P(e,t,n+.07*r,r,.13,`#2d2060`)},moon:(e,t,n,r)=>{e.fillStyle=A(e,t-.15*r,n-.1*r,.55*r,[[0,`#ffffff`],[.5,`#dfe3ec`],[1,`#8d97ae`]]),e.beginPath(),e.arc(t,n,.42*r,0,Math.PI*2),e.fill(),e.save(),e.globalCompositeOperation=`destination-out`,e.beginPath(),e.arc(t+.24*r,n-.12*r,.33*r,0,Math.PI*2),e.fill(),e.restore(),e.fillStyle=`rgba(120,130,155,0.35)`;for(let[i,a,o]of[[-.3,-.05,.04],[-.12,.3,.05],[.12,.3,.03]])e.beginPath(),e.arc(t+i*r,n+a*r,o*r,0,Math.PI*2),e.fill();P(e,t-.17*r,n+.1*r,r,.09,`#1d2233`)}},he={nebula:(e,t,n)=>{e.fillStyle=A(e,w,T,560,[[0,t.palette.art[0]],[1,t.palette.art[1]]]),e.fillRect(0,0,x,S);for(let t of[`rgba(255,90,200,0.35)`,`rgba(80,200,255,0.3)`,`rgba(160,110,255,0.4)`])j(e,80+n()*480,80+n()*480,160+n()*120,120,t);e.fillStyle=`#ffffff`;for(let t=0;t<160;t++)e.globalAlpha=.3+n()*.7,e.beginPath(),e.arc(n()*x,n()*S,.6+n()*1.8,0,Math.PI*2),e.fill();e.globalAlpha=1;for(let t=0;t<6;t++)M(e,60+n()*520,60+n()*520,7+n()*9)},grid:(e,t,n)=>{let r=e.createLinearGradient(0,0,x,S);r.addColorStop(0,t.palette.art[0]),r.addColorStop(1,t.palette.art[1]),e.fillStyle=r,e.fillRect(0,0,x,S),e.fillStyle=`rgba(170,200,255,0.32)`;for(let t=14;t<S;t+=26)for(let n=14;n<x;n+=26)e.beginPath(),e.arc(n,t,2.6,0,Math.PI*2),e.fill();e.fillStyle=`#ffffff`;for(let t=0;t<7;t++)M(e,60+n()*520,60+n()*520,6+n()*10)},rings:(e,t)=>{e.fillStyle=A(e,w,T,460,[[0,t.palette.art[0]],[1,t.palette.art[1]]]),e.fillRect(0,0,x,S),e.lineWidth=16;for(let t=60,n=0;t<520;t+=46,n++)e.strokeStyle=n%2==0?`rgba(255,255,255,0.22)`:`rgba(255,255,255,0.08)`,k(e,w-t,T-t,t*2,t*2,t*.42),e.stroke()},rays:(e,t)=>{e.fillStyle=A(e,w,T,520,[[0,t.palette.art[0]],[.55,`#ff9a6b`],[1,t.palette.art[1]]]),e.fillRect(0,0,x,S),e.fillStyle=`rgba(255,255,255,0.2)`;for(let t=0;t<16;t++){let n=t/16*Math.PI*2,r=n+Math.PI/16;e.beginPath(),e.moveTo(w,T),e.lineTo(w+Math.cos(n)*900,T+Math.sin(n)*900),e.lineTo(w+Math.cos(r)*900,T+Math.sin(r)*900),e.closePath(),e.fill()}},glow:(e,t)=>{e.fillStyle=A(e,w,T-40,520,[[0,t.palette.art[0]],[1,t.palette.art[1]]]),e.fillRect(0,0,x,S),j(e,w,T-60,260,220,`rgba(255,255,220,0.35)`)},chrome:(e,t)=>{let n=e.createLinearGradient(0,0,x,S*.7),r=[t.palette.art[0],t.palette.art[1],`#ffffff`,t.palette.art[1],`#c7ccd8`];r.forEach((e,t)=>{n.addColorStop(t/(r.length-1),e)}),e.fillStyle=n,e.fillRect(0,0,x,S),e.strokeStyle=`rgba(255,255,255,0.35)`,e.lineWidth=2;for(let t=120;t<700;t+=38)e.beginPath(),e.arc(w+120,T-120,t,0,Math.PI*2),e.stroke()},sky:(e,t,n)=>{let r=e.createLinearGradient(0,0,0,S*.7);r.addColorStop(0,t.palette.art[0]),r.addColorStop(1,t.palette.art[1]),e.fillStyle=r,e.fillRect(0,0,x,S),e.fillStyle=`rgba(255,255,255,0.8)`;for(let t=0;t<9;t++)M(e,50+n()*540,50+n()*540,5+n()*9);for(let[t,n,r]of[[110,520,60],[540,140,46]])j(e,t,n,r*1.6,r*.7,`rgba(255,255,255,0.55)`)},bubbles:(e,t,n)=>{e.fillStyle=A(e,w,T-60,520,[[0,t.palette.art[0]],[1,t.palette.art[1]]]),e.fillRect(0,0,x,S),e.strokeStyle=`rgba(255,255,255,0.45)`,e.lineWidth=3;for(let t=0;t<18;t++){let t=8+n()*30;e.beginPath(),e.arc(30+n()*580,30+n()*580,t,0,Math.PI*2),e.stroke()}}},F=340;function ge(e,t,n){let{palette:r}=t;e.font=`700 18px ${E}`,N(e,`2px`);let i=t.type?Math.min(208,e.measureText(t.type).width+30):0;e.textBaseline=`alphabetic`,e.textAlign=`left`,e.fillStyle=n??r.ink,e.font=`800 60px ${E}`,N(e,`-1px`),e.fillText(t.name,44,700,552-i-(i?14:0)),i&&(e.fillStyle=n??r.pill,k(e,596-i,662,i,34,17),e.fill(),n||(e.font=`700 18px ${E}`,N(e,`2px`),e.fillStyle=r.pillInk,e.textAlign=`center`,e.fillText(t.type,596-i/2+1,685,i-30)))}function _e(e,t,n){let{palette:r}=t,i=e.createLinearGradient(0,0,0,S);i.addColorStop(0,r.stock[0]),i.addColorStop(1,r.stock[1]),e.fillStyle=i,e.fillRect(0,0,x,S),e.globalCompositeOperation=`destination-out`,k(e,C.x,C.y,C.w,C.h,C.r),e.fill(),e.globalCompositeOperation=`source-over`,e.strokeStyle=`rgba(255,255,255,0.4)`,e.lineWidth=3,k(e,C.x-1.5,C.y-1.5,C.w+3,C.h+3,C.r+1.5),e.stroke(),ge(e,t),e.fillStyle=r.ink,e.textAlign=`left`,e.globalAlpha=.68,e.font=`500 21px ${E}`,N(e,`0px`);let a=e.measureText(t.flavor).width;if(a<=552)e.fillText(t.flavor,44,752);else{e.font=`500 ${Math.min(21,Math.max(15,Math.floor(34776/a)))}px ${E}`;let n=[],r=``;for(let i of t.flavor)r&&n.length<2&&e.measureText(r+i).width>552&&(n.push(r),r=``),r+=i;n.push(r),n.forEach((t,r)=>{e.fillText(t,44,752+(r-(n.length-1)/2)*24,552)})}e.globalAlpha=.16,e.fillRect(44,790,552,2),e.globalAlpha=.75,e.font=`600 17px ${ce}`,e.fillText(n,44,846,340);let o=v[t.rarity];e.textAlign=`right`,e.font=`700 18px ${E}`,N(e,`1px`),e.fillText(`${o.mark}  ${o.label}`,596,846),e.globalAlpha=1}function ve(e,t){he[t.backdrop](e,t,re(t.number*97)),j(e,w,T+F*.5,F*.36,F*.07,`rgba(10,5,30,0.38)`)}function ye(e,t,n){let r=Math.max(x/t.width,(C.h+2*C.y)/t.height),i=t.width*r,a=t.height*r,o=w-i/2,s=T-a/2;e.fillStyle=n,e.fillRect(0,0,x,S),e.drawImage(t,o,s,i,a),s+a<S&&e.drawImage(t,0,t.height-1,t.width,1,o,s+a,i,S-s-a)}function be(e){let{canvas:t,ctx:n}=D();return me[e.character](n,w,T-6,F),t}function xe(e,t){e.fillStyle=`rgb(0,0,0)`,e.fillRect(0,0,x,S),e.fillStyle=`rgb(0,255,0)`,k(e,C.x,C.y,C.w,C.h,C.r),e.fill(),e.globalCompositeOperation=`lighter`,ge(e,t,`rgb(0,0,255)`),e.globalCompositeOperation=`source-over`}function Se(e,t=ie(e)){let n=D(),r=D(),i=D();_e(n.ctx,e,t),ve(r.ctx,e),xe(i.ctx,e);let a={frame:O(n.canvas,!0,!0),art:O(r.canvas,!0),character:O(be(e),!0,!0),mask:O(i.canvas,!1)},o=e;return{textures:a,setPrint(e,t){_e(n.ctx,e,t),a.frame.needsUpdate=!0,(o.name!==e.name||o.type!==e.type)&&(xe(i.ctx,e),a.mask.needsUpdate=!0),o=e},setArtwork(t){t?ye(r.ctx,t,e.palette.art[1]):ve(r.ctx,e),a.art.needsUpdate=!0}}}var I=new Map;function Ce(e){let t=I.get(e.id);if(t)return t;let{textures:n}=Se(e);return I.set(e.id,n),n}function we(){for(let e of I.values())for(let t of Object.values(e))t.dispose();if(I.clear(),L){for(let e of Object.values(L))e.dispose();L=null}}function Te(){let{canvas:e,ctx:t}=D(),n=t.createLinearGradient(0,0,x,S);n.addColorStop(0,`#34307a`),n.addColorStop(1,`#15143a`),t.fillStyle=n,t.fillRect(0,0,x,S),t.fillStyle=`rgba(255,255,255,0.07)`;for(let e=40,n=0;e<S;e+=56,n++)for(let r=n%2?68:40;r<x;r+=56)M(t,r,e,7);t.strokeStyle=`rgba(255,255,255,0.2)`,t.lineWidth=3,k(t,26,26,588,844,26),t.stroke();let r=x/2;return t.fillStyle=A(t,r,380,170,[[0,`rgba(255,255,255,0.22)`],[1,`rgba(255,255,255,0)`]]),t.beginPath(),t.arc(r,380,170,0,Math.PI*2),t.fill(),t.strokeStyle=`rgba(255,255,255,0.35)`,t.beginPath(),t.arc(r,380,132,0,Math.PI*2),t.stroke(),t.fillStyle=`#ffffff`,M(t,r,380,92),t.textAlign=`center`,t.textBaseline=`alphabetic`,t.font=`800 76px ${E}`,N(t,`-2px`),t.fillText(`glint`,r,640),t.globalAlpha=.6,t.font=`700 17px ${E}`,N(t,`4px`),t.fillText(`TRADING CARDS · SERIES 01`,r,690),t.globalAlpha=1,e}function Ee(){let{canvas:e,ctx:t}=D();return t.fillStyle=`rgb(0,0,0)`,t.fillRect(0,0,x,S),e}var L=null;function De(){if(L)return L;let e=document.createElement(`canvas`);return e.width=2,e.height=2,L={frame:O(e,!0,!0),art:O(Te(),!0),character:O(e,!0,!0),mask:O(Ee(),!1)},L}function Oe(){let{canvas:e,ctx:t}=D(2);t.fillStyle=`black`,t.fillRect(0,0,x,S),t.fillStyle=`#ff0000`,t.translate(56,150),t.fill(new Path2D(`M44 36V29H67V84C67 111 45 124 7 113L9 94C30 102 44 99 44 81V80C31 99 0 88 0 58C0 28 31 19 44 36Z M44 58C44 42 24 42 24 58C24 74 44 74 44 58Z M74 0H98V88H74Z M106 29H130V88H106Z M138 29H161V37C173 21 201 24 201 49V88H177V54C177 43 162 43 162 54V88H138Z M213 15L237 9V29H250V47H237V65Q237 73 250 69V87Q213 95 213 69V47H205V29H213Z`),`evenodd`),t.beginPath(),t.ellipse(118,12,13,12,0,0,2*Math.PI),t.fill(),t.translate(-56,-150),t.font=`500 24px ${E}`,t.fillText(`Trading card pack`,56,782,194),t.textAlign=`right`,t.fillText(`5 cards`,585,782,80),t.lineJoin=`round`,fe(t,320,520,158,79),t.lineWidth=62,t.strokeStyle=`#ff0000`,t.stroke(),t.lineWidth=36,t.strokeStyle=t.fillStyle=`#00ff00`,t.fill(),t.stroke();for(let e of[-1,1])t.beginPath(),t.ellipse(320+e*70,553,14,8,0,0,2*Math.PI),t.fillStyle=`#00ff80`,t.fill();return P(t,320,528,360,.12,`#0000ff`,!1),O(e,!1)}var R=e(t(),1),ke=1200;function Ae(e,t,i){let[a,o]=(0,R.useState)(`idle`),s=(0,R.useRef)(e);s.current=e;let c=(0,R.useRef)(null);(0,R.useEffect)(()=>{let e=n({text:()=>s.current(),onChange:o,resetMs:ke});return c.current=e,()=>{e.dispose(),c.current===e&&(c.current=null)}},[]);let l=(0,R.useRef)(i);(0,R.useEffect)(()=>{Object.is(l.current,i)||(l.current=i,c.current?.reset())},[i]);let u=(0,R.useCallback)(()=>{c.current?.copy()},[]);return{label:r(a,t),copy:u}}var z=[{key:`strength`,uniform:`uStrength`,label:`工艺强度`,hint:`整层镭射/闪粉的强度；0 只剩印刷面和覆膜高光`,min:0,max:2,step:.01,default:1},{key:`iridescence`,uniform:`uIridescence`,label:`虹彩`,hint:`随视角流动的彩虹底色`,min:0,max:1.5,step:.01,default:.7},{key:`sparkle`,uniform:`uSparkle`,label:`闪点`,hint:`闪粉、点阵和星芒的亮度`,min:0,max:2,step:.01,default:1},{key:`sheen`,uniform:`uSheen`,label:`覆膜高光`,hint:`卡面覆膜反射的那道白光`,min:0,max:1.5,step:.01,default:.6},{key:`gloss`,uniform:`uGloss`,label:`光泽度`,hint:`越大高光越窄越锐`,min:4,max:160,step:1,default:48},{key:`depth`,uniform:`uDepth`,label:`立体深度`,hint:`角色浮出卡面、背景沉进卡框的距离；转动卡片时能看出层次`,min:0,max:2,step:.01,default:1},{key:`hue`,uniform:`uHue`,label:`色相偏移`,hint:`旋转彩虹的起始颜色`,min:0,max:1,step:.01,default:0},{key:`scale`,uniform:`uScale`,label:`纹理尺度`,hint:`闪粉颗粒、点阵和放射线的疏密`,min:.4,max:2.5,step:.01,default:1}];function je(){let e={};for(let t of z)e[t.key]=t.default;return e}var Me=[`gradient`,`bands`,`fineGlitter`,`coarseGlitter`,`dots`,`rays`,`reflection`,`brush`,`diffuse`,`highlight`,`sweep`,`spot`],B=Object.fromEntries(Me.map((e,t)=>[e,1<<t])),V=B.diffuse|B.highlight|B.sweep|B.spot,H={gloss:V,pearl:V|B.gradient|B.fineGlitter,galaxy:V|B.bands|B.fineGlitter|B.coarseGlitter,dots:V|B.dots|B.gradient,sunburst:V|B.rays|B.fineGlitter,chrome:V|B.reflection|B.brush|B.fineGlitter},Ne={gloss:{strength:0,sheen:.8,gloss:70},pearl:{iridescence:.55,sparkle:.35,sheen:.55,gloss:36},galaxy:{iridescence:.8,sparkle:1.2,sheen:.5,hue:.62},dots:{iridescence:.45,sparkle:1.1,sheen:.5,hue:.45},sunburst:{iridescence:.75,sparkle:.8,sheen:.6,hue:.05},chrome:{iridescence:.35,sparkle:.6,sheen:.9,gloss:90}};function Pe(e){return{...je(),...Ne[e]}}var U={gradientFrequency:.35,gradientBrightness:.16,gradientHue:0,bandFrequency:5,bandBrightness:1,bandHue:0,fineDensity:70,fineBrightness:2,coarseDensity:34,coarseBrightness:4,dotDensity:22,dotBrightness:1,rayCount:16,rayBrightness:1,reflectionFrequency:5,reflectionBrightness:.55,brushDensity:420,brushBrightness:.08,diffuseStrength:.12,highlightStrength:.6,highlightSharpness:48,sweepWidth:1,sweepAngle:0,sweepStrength:.096,spotStrength:.36,spotSharpness:24},Fe=Object.keys(U),Ie={gloss:{},pearl:{},galaxy:{fineDensity:90,fineBrightness:3},dots:{gradientFrequency:.3,gradientBrightness:.12},sunburst:{fineDensity:60,fineBrightness:2.5},chrome:{fineDensity:80}};function Le(e,t){switch(e){case`highlightStrength`:return t.settings.sheen;case`highlightSharpness`:return t.settings.gloss;case`sweepStrength`:return t.settings.sheen*.16;case`spotStrength`:return t.settings.sheen*.6;case`spotSharpness`:return t.settings.gloss*.5;default:return Ie[t.finish][e]??U[e]}}var W={stock:0,gradient:[.25,.5],flakeRainbow:0,tint:[1,1,1]},Re={gloss:W,pearl:{...W,stock:.45},galaxy:{...W,stock:.35,flakeRainbow:.55},dots:{...W,stock:.25,gradient:[0,0]},sunburst:{...W,stock:.3,tint:[1,.92,.65]},chrome:{...W,stock:.3}},ze={highlightStrength:`uSheen`,highlightSharpness:`uGloss`,sweepAngle:`uSweepDirection`},G=Fe.map(e=>({key:e,uniform:ze[e]??e})),Be=`
varying vec2 vUv;
varying vec3 vPos;
void main() {
  vUv = uv;
  vPos = position;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,Ve=`
precision highp float;

varying vec2 vUv;
varying vec3 vPos;

uniform sampler2D uFrame;
uniform sampler2D uArt;
uniform sampler2D uChar;
uniform sampler2D uMask;
// Camera position and key-light direction, both in this face's own space.
uniform vec3 uCam;
uniform vec3 uLight;
uniform float uTime;
// Optional tabletop finish. The standalone viewer uses its own calibrated lighting.
uniform float uTable;
uniform float uReveal;
uniform float uMouth;
uniform float uEdgeFoil;
uniform int uEffectMask;
uniform vec2 uGradient;
uniform float uFlakeRainbow;
uniform vec3 uFineTint;
uniform vec3 uLayers; // art, character, frame
uniform vec2 uArtCenter;
uniform vec2 uSize;
uniform float uDim;
uniform float uStockFoil;
uniform float uStrength;
uniform float uIridescence;
uniform float uSparkle;
${G.map(({key:e,uniform:t})=>`uniform ${e===`sweepAngle`?`vec2`:`float`} ${t};`).join(`
`)}
uniform float uDepth;
uniform float uHue;
uniform float uScale;

bool hasEffect(int bit) {
  return (uEffectMask & bit) != 0;
}

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}

vec3 rainbow(float t) {
  return 0.5 + 0.5 * cos(6.2831853 * (t + vec3(0.0, 0.33, 0.67)));
}

float luma(vec3 c) {
  return dot(c, vec3(0.299, 0.587, 0.114));
}

vec3 screen(vec3 a, vec3 b) {
  return 1.0 - (1.0 - a) * (1.0 - clamp(b, 0.0, 1.0));
}

// Glitter as a grid of tiny tilted mirrors: a flake lights only while its own
// tilt lines the key light up with the eye, so turning the card walks the
// sparkle across the face instead of fading it in and out.
float glitter(vec2 p, vec3 V, vec3 L, float density, out float seed) {
  vec2 g = p * density;
  vec2 id = floor(g);
  vec2 f = fract(g) - 0.5;
  seed = hash(id);
  vec2 tilt = vec2(hash(id + 3.1), hash(id + 7.7)) - 0.5;
  vec3 n = normalize(vec3(tilt * 1.3, 1.0));
  vec3 H = normalize(L + V);
  float catchLight = pow(max(dot(n, H), 0.0), 260.0);
  vec2 jitter = (vec2(hash(id + 1.3), hash(id + 2.9)) - 0.5) * 0.4;
  // Fade individual mirrors before multiple cells alias into a single pixel.
  vec2 footprint = fwidth(g);
  float resolved = 1.0 - smoothstep(0.35, 1.1, max(footprint.x, footprint.y));
  float shape = (1.0 - smoothstep(0.0, 0.4, length(f - jitter))) * resolved;
  float twinkle = 0.7 + 0.3 * sin(uTime * (1.0 + 2.0 * seed) + seed * 40.0);
  return catchLight * shape * twinkle * step(0.3, hash(id + 11.0));
}

void main() {
  vec3 V = normalize(uCam - vPos);
  vec3 L = normalize(uLight);
  vec3 N = vec3(0.0, 0.0, 1.0);
  // Grows without bound as the card turns edge-on; clamped so the layers stop sliding.
  vec2 tilt = V.xy / max(V.z, 0.35);
  vec2 toUv = 1.0 / uSize;
  float view = dot(tilt, vec2(0.8, 0.5));

  vec4 mask = texture2D(uMask, vUv);
  float window = mask.g;

  // Layers: the art sinks, the character floats, the frame stays on the surface.
  float sink = 0.035 * uDepth;
  float lift = 0.05 * uDepth;
  vec3 art = texture2D(uArt, vUv - tilt * sink * toUv).rgb * uLayers.x;
  vec4 ch = texture2D(uChar, vUv + tilt * lift * toUv) * uLayers.y;
  vec4 frame = texture2D(uFrame, vUv) * uLayers.z;

  vec3 col = art;
  float onChar = ch.a * window;
  // Frame and character are premultiplied: their edges blend without a dark fringe.
  col = col * (1.0 - onChar) + ch.rgb * window;
  col = col * (1.0 - frame.a) + frame.rgb;
  float alpha = 1.0 - (1.0 - uLayers.x) * (1.0 - onChar) * (1.0 - frame.a);
  if (alpha == 0.0) discard;
  // Screen and the framebuffer both expect straight colour.
  col /= alpha;

  // Foil pattern space rides the art layer inside the window and the stock outside.
  float pigment = luma(col);
  vec2 local = vPos.xy - tilt * sink * window;
  vec2 p = local * uScale;
  vec3 foil = vec3(0.0);
  if (hasEffect(${B.gradient})) {
    vec3 c = mix(rainbow(view * 0.5 + vPos.y * gradientFrequency + uHue + gradientHue), vec3(1.0), uGradient.x);
    foil += c * gradientBrightness * uIridescence * (1.0 - luma(col) * uGradient.y);
  }
  if (hasEffect(${B.bands})) {
    float band = 0.5 + 0.5 * sin((p.x * 0.9 + p.y * 0.55) * bandFrequency + view * 5.0);
    vec3 wash = rainbow(band * 0.35 + view * 0.6 + uHue + bandHue) * (0.2 + 0.4 * band);
    foil += wash * bandBrightness * uIridescence * (1.0 - luma(col) * 0.6);
  }
  if (hasEffect(${B.dots})) {
    vec2 q = p * dotDensity;
    vec2 id = floor(q);
    vec2 footprint = fwidth(q);
    float aa = max(0.04, 0.5 * max(footprint.x, footprint.y));
    float dotShape = 1.0 - smoothstep(0.26 - aa, 0.26 + aa, length(fract(q) - 0.5));
    dotShape = mix(dotShape, 0.212, smoothstep(0.25, 0.5, aa));
    float wave = pow(0.5 + 0.5 * sin(id.x * 0.45 - id.y * 0.3 + view * 9.0 + uTime * 0.4), 4.0);
    vec3 c = rainbow(id.x * 0.02 + id.y * 0.015 + view * 0.8 + uHue);
    foil += c * dotShape * (0.15 + 0.95 * wave) * dotBrightness * uSparkle;
  }
  if (hasEffect(${B.rays})) {
    vec2 q = local - uArtCenter;
    float a = atan(q.y, q.x);
    float r = length(q);
    float phase = a * rayCount * uScale;
    float aa = max(0.2, 0.5 * fwidth(phase));
    float rays = smoothstep(-aa, aa, sin(phase));
    float shimmer = 0.5 + 0.5 * sin(a * 3.0 + r * 6.0 - view * 6.0);
    vec3 c = rainbow(a / 6.2831853 * 2.0 + r * 1.2 + view * 0.9 + uHue);
    foil += c * rays * (0.2 + 0.55 * shimmer) * rayBrightness * uIridescence;
  }
  if (hasEffect(${B.reflection|B.brush})) {
    vec3 R = reflect(-V, N);
    float env = hasEffect(${B.reflection}) ? smoothstep(0.15, 0.95, 0.5 + 0.5 * sin(R.x * reflectionFrequency + R.y * 2.0 + vPos.y * 1.5)) : 0.0;
    float line = vPos.y * brushDensity;
    float grain = mix(hash(vec2(floor(line), 3.0)), 0.5, smoothstep(0.4, 1.1, fwidth(line)));
    float brushed = hasEffect(${B.brush}) ? grain * brushBrightness : 0.0;
    foil += (env * reflectionBrightness + brushed) * mix(vec3(1.0), rainbow(R.x + uHue), 0.3 * uIridescence);
  }
  if (hasEffect(${B.fineGlitter})) {
    float seed;
    float fine = glitter(p, V, L, fineDensity, seed);
    vec3 c = uFineTint;
    if (uFlakeRainbow > 0.0) c = mix(c, rainbow(seed + view + uHue), uFlakeRainbow);
    foil += c * fine * fineBrightness * uSparkle;
  }
  if (hasEffect(${B.coarseGlitter})) {
    float seed;
    float coarse = glitter(p + 13.7, V, L, coarseDensity, seed);
    foil += mix(rainbow(seed + view * 1.3 + uHue), vec3(1.0), 0.3) * coarse * coarseBrightness * uSparkle;
  }

  // Foil covers the whole window, and as much of the stock as the finish lays down there.
  // The character is printed over the foil, so only a trace of it shows on top of it.
  float cover = mix(uStockFoil, 1.0, window);
  float foilWeight = cover * (1.0 - onChar * (1.0 - frame.a) * 0.85);
  col = screen(col, foil * foilWeight * uStrength);

  // Laminate: one key-light highlight, one soft sweep, and spot gloss on the type.
  vec3 H = normalize(L + V);
  float nh = max(dot(N, H), 0.0);
  float spec = hasEffect(${B.highlight}) ? pow(nh, uGloss) * uSheen : 0.0;
  float sweep = hasEffect(${B.sweep}) ? pow(0.5 + 0.5 * sin(dot(vPos.xy, uSweepDirection) + tilt.x * 3.0 + tilt.y * 1.8), 12.0 / (sweepWidth * sweepWidth)) * sweepStrength : 0.0;
  float spot = hasEffect(${B.spot}) ? pow(nh, spotSharpness) * mask.b * uLayers.z * spotStrength : 0.0;
  if (hasEffect(${B.diffuse})) col *= 1.0 - diffuseStrength * (1.0 - max(dot(N, L), 0.0));
  col = screen(col, vec3(spec + sweep + spot));
  if (uTable > 0.) {
    vec2 a = abs(vPos.xy) - 0.5 * uSize + vec2(0.056);
    float margin = 0.056 - length(max(a, vec2(0.))) - min(max(a.x, a.y), 0.);
    float grain = hash(floor(vUv * vec2(730., 1022.))) - 0.5;
    vec3 pearl = vec3(0.98, 0.88, 0.68);
    vec3 film = mix(pearl, rainbow(0.46 + vUv.x * 0.67 + dot(tilt, vec2(2.1, -0.87))), 0.68);
    float rim = 1. - smoothstep(0.002, 0.008, margin);
    col *= vec3(0.95, 0.90, 0.86) + 0.044 * vPos.y + 0.093 * grain;
    col = mix(col, film, rim * uEdgeFoil);
    col = mix(col, vec3(1., 0.91, 0.81), 0.7 * (1. - smoothstep(0.0005, 0.003, margin)));
    float reflection = dot(vPos.xy, vec2(1., -0.73)) + view * 1.3;
    float glint = exp(-pow(abs(reflection + 0.27) / 0.075, 2.));
    float line = exp(-pow(abs(reflection - uReveal) / 0.08, 2.));
    float coat = 0.12 + 0.41 * window + 0.34 * onChar + 0.48 * rim;
    col = screen(col, (0.10 * glint * uEdgeFoil + 0.79 * line) * coat * film);
    if (hasEffect(${B.rays})) {
      // Diffracted order in the same printed layer as the existing sunburst.
      // View-space tilt sweeps the narrow spectrum across the foil at rest.
      vec2 q = local - uArtCenter;
      float distanceToStar = length(q);
      float order = dot(q, vec2(0.76, -0.57)) + 0.85 * view + 0.011;
      vec3 spectrum = rainbow(order * 12.8 + uHue + 0.81);
      float spread = exp(-pow(abs(order) / 0.029, 2.));
      float flare = exp(-pow(abs(order) / 0.009, 2.));
      float strength = clamp(uStrength * uIridescence, 0., 1.);
      float reserve = smoothstep(0.10, 0.47, pigment) * (1. - mask.b);
      float lacquer = window * reserve * mix(1., smoothstep(0.058, 0.147, distanceToStar), onChar);
      vec3 diffracted = spectrum + 0.17 * flare;
      col = mix(col, diffracted, strength * spread * lacquer * 0.77);
      col = screen(col, (spectrum + 0.14) * (flare + 0.58 * spread) * lacquer * strength);

      // A pair of light/dark shoulders on each stamped spoke catches the lamp.
      float angle = atan(q.y, q.x);
      float frequency = max(1., floor(rayCount * uScale * 4. + 0.5));
      float edge = sin(angle * frequency * 0.5) * 2. * distanceToStar / frequency;
      float aa = max(fwidth(edge), 0.0001);
      float stroke = 1. - smoothstep(0.00025, 0.00061 + 0.68 * aa, abs(edge));
      float envelope = smoothstep(0.14, 0.21, distanceToStar) * (1. - smoothstep(0.37, 0.425, distanceToStar));
      float facets = 0.68 + 0.32 * cos(3. * angle + 12. * view);
      float stamp = envelope * (1. - onChar) * window * strength * facets;
      col *= 1. - stamp * (1. - smoothstep(0., aa + 0.0006, abs(edge + 0.00135))) * 0.61;
      col = screen(col, stamp * stroke * vec3(1., 0.93, 0.65));
      vec2 offset = vec2(0.0019, -0.0015);
      vec2 charUV = vUv + tilt * lift * toUv;
      float bevel = texture2D(uChar, charUV + offset).a - texture2D(uChar, charUV - offset).a;
      col = screen(col, vec3(1., 0.86, 0.61) * max(0., bevel) * strength);
      col *= 1. + 0.43 * min(0., bevel) * strength;

      float track = 1. - smoothstep(0.0024, 0.0053, abs(margin - 0.016));
      vec3 rimTint = rainbow(view * 1.84 + 1.28 * vPos.x + 0.56 * vPos.y + uHue);
      float foilEdge = track * strength * (0.23 + 0.77 * smoothstep(0.15, 0.62, abs(vPos.y)));
      col = mix(col, rimTint + 0.047, foilEdge);
      col = screen(col, foilEdge * (rimTint + 0.16) * 0.84);
    }
    col *= 1. - uMouth * (0.41 - 0.35 * smoothstep(0.6, 0.70, vPos.y));
  }
  col *= 1.0 - uDim * 0.45;

  gl_FragColor = vec4(col, alpha);
  #include <colorspace_fragment>
}
`,He=new l(.55,.85,1).normalize();function Ue(e){let t=new _(new Uint8Array(e),1,1);return t.needsUpdate=!0,t}function We(e){let t=Ue([0,0,0,0]),n={uFrame:{value:t},uArt:{value:t},uChar:{value:t},uMask:{value:t},uCam:{value:new l(0,0,1)},uLight:{value:He.clone()},uTime:{value:0},uTable:{value:0},uReveal:{value:-4},uMouth:{value:0},uEdgeFoil:{value:0},uEffectMask:{value:H.gloss},uGradient:{value:W.gradient},uFlakeRainbow:{value:W.flakeRainbow},uFineTint:{value:W.tint},uLayers:{value:new l(1,1,1)},uArtCenter:{value:new d(...e.artCenter)},uSize:{value:new d(...e.size)},uDim:{value:0},uStockFoil:{value:0}};for(let e of z)n[e.uniform]={value:e.default};for(let{key:e,uniform:t}of G)n[t]??={value:e===`sweepAngle`?new d(2.2,1.1):U[e]};let r=new o({uniforms:n,vertexShader:Be,fragmentShader:Ve,toneMapped:!1});r.addEventListener(`dispose`,()=>t.dispose());let i=new f;return{material:r,setTextures:e=>{n.uFrame.value=e.frame,n.uArt.value=e.art,n.uChar.value=e.character,n.uMask.value=e.mask},setLook:(e,t=H[e.finish],r)=>{let i=Re[e.finish];n.uEffectMask.value=t,n.uStockFoil.value=i.stock,n.uGradient.value=i.gradient,n.uFlakeRainbow.value=i.flakeRainbow,n.uFineTint.value=i.tint,Ge(n,e.settings);for(let{key:t,uniform:i}of G){let a=r?.[t],o=typeof a==`number`?a:Le(t,e);if(t===`sweepAngle`){let e=h.degToRad(o),t=Math.cos(e),r=Math.sin(e);n[i].value.set(2.2*t-1.1*r,2.2*r+1.1*t)}else n[i].value=o}},setLayers:(e,t,r)=>{n.uLayers.value.set(Number(e),Number(t),Number(r))},setDim:e=>{n.uDim.value=e},update:(e,t,r)=>{t.updateWorldMatrix(!0,!1),i.copy(t.matrixWorld).invert(),n.uCam.value.copy(e.position).applyMatrix4(i),n.uLight.value.copy(He).transformDirection(i),n.uTime.value=r}}}function Ge(e,t){for(let n of z){let r=t[n.key];r!==void 0&&e[n.uniform]&&(e[n.uniform].value=r)}}var K=1.4,Ke=.014,qe=.06;function Je(e,t,n){let r=new s,i=-e/2,a=-t/2;return r.moveTo(i+n,a),r.lineTo(i+e-n,a),r.quadraticCurveTo(i+e,a,i+e,a+n),r.lineTo(i+e,a+t-n),r.quadraticCurveTo(i+e,a+t,i+e-n,a+t),r.lineTo(i+n,a+t),r.quadraticCurveTo(i,a+t,i,a+t-n),r.lineTo(i,a+n),r.quadraticCurveTo(i,a,i+n,a),r}function Ye(){let e=new u(Je(1,K,qe),10),t=e.getAttribute(`position`),n=new Float32Array(t.count*2);for(let e=0;e<t.count;e++)n[e*2]=+t.getX(e)+.5,n[e*2+1]=t.getY(e)/K+.5;return e.setAttribute(`uv`,new g(n,2)),e}function Xe(){let e=new i(Je(1,K,qe),{depth:Ke,bevelEnabled:!1,curveSegments:10});e.translate(0,0,-.007);let t=e.groups.find(e=>e.materialIndex===1);return t&&(e.clearGroups(),e.addGroup(t.start,t.count,0),e.setDrawRange(t.start,t.count)),e}var q=1.5,Ze=2.1,Qe=.805,J=.905,Y=276,X=q/2,Z=h.smoothstep,Q=e=>Math.exp(-e*e);function $e(e){return Qe+.003*(Math.sin(e*419)+.8*Math.sin(e*1429+1)+.7*Math.sin(e*173))+.004*Math.sin(e*17)+.002*Math.cos(e*47)}function $(e,t,n,r){let i=(t-n*e)/(r+.075*e);return(Q(i)-.48*Q(i-1.5))*Q(e/.18)}function et(e,t,n){let r=X-Math.abs(e),i=J-Math.abs(t);if(i<=0)return .0026+.0017*n;let a=e>0?1:-1,o=a<0?t-.165:t-.035,s=.47*Math.sin(11*t+a)-.92*Q(o/.073)+.35*Math.sin(19*t-a)-.45*Q((t+.47)/.12),c=1-Math.exp(-r/(.029+.006*s)),l=1-Math.exp(-i/.061),u=Z(r,0,.044)*Z(i,0,.024),d=.0082*$(r,i,.46+.12*a*Math.sign(t),.008)-.006*$(r,i,.21,.007)+.008*$(i,r,.38-a*.08,.008)-.006*$(i,r,.8,.009)+.009*$(i,r,.16+a*.04,.005)-.006*$(r,i,.81-a*.04,.007),f=Q(o/.067)+.8*Q((t-a*.47)/.098),p=Q((o+a*(r-.05)*.62)/(.011+.12*r)),m=(-.006*f-.005*p)*Q((r-.067)/.058),h=(.002*s+.0022*Math.sin(50*r+1.7*s))*Q(r/.125),g=.009*Q((r-.044-.43*(i-.2))/.015)*Q((i-.22)/.07),_=i-.014*(1-e*e*1.6),v=.0026*Q((_-.022)/.02)-.0049*Q((_-.069)/.046),y=.001*Math.sin(6*e+4*t)+.001*Math.cos(12*t-3*e);return .0026+.0017*n*Q(i/.01)+.066*c*l+u*(d+m+h+v+y+g*(a<0&&t<0?1:.22))}function tt(e){let t=e?26:106,n=(t+1)*277,r=new Float32Array(n*2*3),i=new Float32Array(n*2*2),a=new Float32Array(n*2),o=new Float32Array(n*2),s=new Uint16Array(Y*t*12),c=0;for(let l=0;l<=Y;l++){let u=l/Y,d=(u-.5)*q,f=u*46,p=Math.cos(2*Math.PI*f),m=.007*(.5-Math.abs(f%1*2-1)),g=$e(d);for(let f=0;f<=t;f++){let _;if(e)_=f<=14?h.lerp(g,J,f/14):h.lerp(J,Ze/2+m,(f-14)/12);else if(f<12)_=h.lerp(-1.05-m,-.905,f/12);else{let e=(f-12)/(t-12);_=h.lerp(-.905,g,.27*e+.73*Z(e,0,1))}let v=et(d,_,p)*Math.min(1,(X-Math.abs(d))*500),y=(1-Z(Math.abs(_),.785,J))*(.01+.0015*Math.sin(13*_+d)+.001*Math.sin(23*_-d));for(let e=0;e<=1;e++){let p=e*n+f*277+l,m=1-e*2;r[3*p]=d*(1-y*(d/X)**6),r[3*p+1]=_,r[3*p+2]=v*m,i[2*p]=u,i[2*p+1]=_/Ze+.5,a[p]=m,o[p]=Math.abs(_-g),f!==t&&l!==Y&&(s[c++]=p,s[c++]=p+1,s[c++]=p+277,s[c++]=p+277,s[c++]=p+1,s[c++]=p+277+1)}}}let l=new p;return l.setAttribute(`position`,new g(r,3)),l.setAttribute(`uv`,new g(i,2)),l.setAttribute(`sheet`,new g(a,1)),l.setAttribute(`toEdge`,new g(o,1)),l.setIndex(new g(s,1)),l.computeVertexNormals(),l}function nt(e){let t=new a(1,1,32,1),n=t.getAttribute(`position`),r=new g(new Float32Array(n.count*3),3),i=e.getAttribute(`position`),o=i.count/2-Y-1;t.setAttribute(`bend`,r);function s(){for(let e=0;e<n.count;e++){let t=h.clamp(n.getX(e)*2.6,-.75,X),a=Math.round((t/q+.5)*Y);r.setXYZ(e,.32*((i.getX(a)+i.getX(o+a))*.5-t),(i.getY(a)+i.getY(o+a))*.5,(i.getZ(a)+i.getZ(o+a))*.5)}r.needsUpdate=!0}return{geometry:t,update:s}}export{ne as A,Ce as C,b as D,we as E,re as M,y as O,De as S,Oe as T,U as _,q as a,Ae as b,Ye as c,We as d,z as f,H as g,Me as h,Qe as i,te as j,v as k,tt as l,Pe as m,Ke as n,J as o,je as p,Ze as r,Xe as s,K as t,nt as u,Fe as v,Se as w,se as x,Le as y};