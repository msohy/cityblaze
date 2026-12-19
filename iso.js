// 3D (isometric) city drawing. The drawing kit and many buildings come from the Island Wonder site.
(function (G) {
const TW = 64, TH = 32;
const ISO_CSS = ".isoc .bob{animation:iso-bob 3s ease-in-out infinite}\n@keyframes iso-bob{50%{transform:translateY(4px)}}\n.isoc .spin{animation:iso-spin 14s linear infinite;transform-box:fill-box;transform-origin:center}\n@keyframes iso-spin{to{transform:rotate(360deg)}}\n.isoc .sway{animation:iso-sway 3.5s ease-in-out infinite;transform-box:fill-box;transform-origin:50% 100%}\n@keyframes iso-sway{50%{transform:rotate(3deg)}}\n.isoc .smoke{animation:iso-smoke 3s linear infinite;transform-box:fill-box;transform-origin:center;opacity:0}\n@keyframes iso-smoke{0%{opacity:.75;transform:translateY(0) scale(.6)}100%{opacity:0;transform:translateY(-30px) scale(1.6)}}\n.isoc .twinkle{animation:iso-twinkle 5s steps(1) infinite}\n@keyframes iso-twinkle{0%,55%{fill:#ffe9a3}56%,100%{}}\n.isoc .blink{animation:iso-blink 1s steps(1) infinite}.isoc .blink2{animation:iso-blink 1s steps(1) infinite;animation-delay:-.5s}\n@keyframes iso-blink{50%{opacity:.15}}\n.isoc .pulse{animation:iso-pulse 2s ease-in-out infinite;transform-box:fill-box;transform-origin:center}\n@keyframes iso-pulse{50%{transform:scale(1.15)}}\n.isoc .glow{animation:iso-glow 2.4s ease-in-out infinite}@keyframes iso-glow{50%{opacity:.7}}\n.isoc .ripple{animation:iso-ripple 3s ease-out infinite;transform-box:fill-box;transform-origin:center}\n@keyframes iso-ripple{0%{transform:scale(.3);opacity:.9}100%{transform:scale(1.25);opacity:0}}\n.isoc .wave{animation:iso-wave 1.4s ease-in-out infinite;transform-box:fill-box;transform-origin:0 50%}\n@keyframes iso-wave{50%{transform:skewY(12deg) scaleX(.85)}}\n.isoc .flutter{animation:iso-flutter 4s ease-in-out infinite}@keyframes iso-flutter{25%{transform:translate(10px,-6px)}50%{transform:translate(18px,0)}75%{transform:translate(8px,6px)}}\n.isoc .rot0{animation:iso-spin 4s linear infinite;transform-box:view-box;transform-origin:0 0}\n.isoc .legA{animation:iso-leg .45s ease-in-out infinite alternate;transform-box:fill-box;transform-origin:50% 0}\n.isoc .legB{animation:iso-leg .45s ease-in-out infinite alternate-reverse;transform-box:fill-box;transform-origin:50% 0}\n@keyframes iso-leg{from{transform:rotate(-25deg)}to{transform:rotate(25deg)}}\n.isoc .flapY{animation:iso-flapY .9s ease-in-out infinite;transform-box:fill-box;transform-origin:center}@keyframes iso-flapY{50%{transform:scaleY(.45)}}\n.isoc .wiggle{animation:iso-wiggle 1.2s ease-in-out infinite;transform-box:fill-box;transform-origin:50% 0}@keyframes iso-wiggle{50%{transform:skewX(15deg)}}\n.isoc .spout{animation:iso-spout 5s ease-out infinite;opacity:0;transform-box:fill-box;transform-origin:50% 100%}\n@keyframes iso-spout{0%,70%{opacity:0;transform:scaleY(.2)}80%{opacity:1;transform:scaleY(1)}100%{opacity:0;transform:scaleY(1.3)}}\n.isoc .waddle{animation:iso-waddle .8s ease-in-out infinite alternate;transform-box:fill-box;transform-origin:50% 100%}@keyframes iso-waddle{from{transform:rotate(-10deg)}to{transform:rotate(10deg)}}\n.isoc .flame{animation:iso-flame .2s steps(2) infinite;transform-box:fill-box;transform-origin:50% 0}@keyframes iso-flame{50%{transform:scaleY(.6)}}\n.isoc .drift{animation:iso-drift 6s ease-in-out infinite}@keyframes iso-drift{50%{transform:translateX(10px)}}";
let XF=null;
const Pt=(c,r,z=0)=>{if(XF){const u=c-XF.c0,v=r-XF.r0;c=XF.c0+v;r=XF.r0+u}return [(c-r)*TW/2,(c+r)*TH/2-z]};
const f1=v=>Math.round(v*10)/10;
const poly=(pts,f,o='')=>`<polygon points="${pts.map(p=>f1(p[0])+','+f1(p[1])).join(' ')}" fill="${f}" ${o}/>`;
const line3=(a,b,col,w=2,o='')=>{const [x1,y1]=Pt(...a),[x2,y2]=Pt(...b);return `<line x1="${f1(x1)}" y1="${f1(y1)}" x2="${f1(x2)}" y2="${f1(y2)}" stroke="${col}" stroke-width="${w}" stroke-linecap="round" ${o}/>`};
function shade(hex,k){const n=parseInt(hex.slice(1),16);const ch=[n>>16,(n>>8)&255,n&255].map(v=>Math.max(0,Math.min(255,Math.round(k>1?v+(255-v)*(k-1):v*k))));
  return '#'+ch.map(v=>v.toString(16).padStart(2,'0')).join('')}
function box(c,r,w,d,z,h,col,o={}){const z1=z+h;const L=o.left||col,Rr=o.right||shade(col,.78);
  return poly([Pt(c,r+d,z),Pt(c+w,r+d,z),Pt(c+w,r+d,z1),Pt(c,r+d,z1)],XF?Rr:L)
   +poly([Pt(c+w,r,z),Pt(c+w,r+d,z),Pt(c+w,r+d,z1),Pt(c+w,r,z1)],XF?L:Rr)
   +poly([Pt(c,r,z1),Pt(c+w,r,z1),Pt(c+w,r+d,z1),Pt(c,r+d,z1)],o.top||shade(col,1.2))}
const flat=(c,r,w,d,z,col,o='')=>poly([Pt(c,r,z),Pt(c+w,r,z),Pt(c+w,r+d,z),Pt(c,r+d,z)],col,o);
const faceL=(ca,cb,rf,za,zb,col,o='')=>poly([Pt(ca,rf,za),Pt(cb,rf,za),Pt(cb,rf,zb),Pt(ca,rf,zb)],col,o);
const faceR=(cf,ra,rb,za,zb,col,o='')=>poly([Pt(cf,ra,za),Pt(cf,rb,za),Pt(cf,rb,zb),Pt(cf,ra,zb)],col,o);
const twk=(i,j,tw)=>tw&&((i*7+j*3)%tw===0)?`class="twinkle" style="animation-delay:-${(i*3+j*5)%7}s"`:'';
function winL(c,r,w,d,z,h,nx,nz,col,m=.2,tw=0){let s='';const rf=r+d;for(let i=0;i<nx;i++)for(let j=0;j<nz;j++)s+=faceL(c+w*(i+m)/nx,c+w*(i+1-m)/nx,rf,z+h*(j+m)/nz,z+h*(j+1-m)/nz,col,twk(i,j,tw));return s}
function winR(c,r,w,d,z,h,nx,nz,col,m=.2,tw=0){let s='';const cf=c+w;const k=shade(col,.82);for(let i=0;i<nx;i++)for(let j=0;j<nz;j++)s+=faceR(cf,r+d*(i+m)/nx,r+d*(i+1-m)/nx,z+h*(j+m)/nz,z+h*(j+1-m)/nz,k,twk(i+1,j,tw));return s}
function gable(c,r,w,d,z,h,col,wall){const rm=r+d/2;
  return poly([Pt(c,r,z),Pt(c+w,r,z),Pt(c+w,rm,z+h),Pt(c,rm,z+h)],shade(col,1.12))
   +poly([Pt(c+w,r,z),Pt(c+w,r+d,z),Pt(c+w,rm,z+h)],wall?shade(wall,.78):shade(col,.7))
   +poly([Pt(c,r+d,z),Pt(c+w,r+d,z),Pt(c+w,rm,z+h),Pt(c,rm,z+h)],col)}
function pyr(c,r,w,d,z,h,col){const A=Pt(c+w/2,r+d/2,z+h);
  return poly([Pt(c,r,z),Pt(c+w,r,z),A],shade(col,1.15))+poly([Pt(c,r,z),Pt(c,r+d,z),A],shade(col,1.08))
   +poly([Pt(c,r+d,z),Pt(c+w,r+d,z),A],XF?shade(col,.75):col)+poly([Pt(c+w,r,z),Pt(c+w,r+d,z),A],XF?col:shade(col,.75))}
const RX=rad=>rad*TW/Math.SQRT2, RY=rad=>rad*TH/Math.SQRT2;
function cyl(c,r,rad,z,h,col){const [x,y]=Pt(c,r,z),y1=y-h,rx=RX(rad),ry=RY(rad);
  const d=`M${f1(x-rx)} ${f1(y1)} L${f1(x-rx)} ${f1(y)} A${f1(rx)} ${f1(ry)} 0 0 0 ${f1(x+rx)} ${f1(y)} L${f1(x+rx)} ${f1(y1)}Z`;
  return `<path d="${d}" fill="${col}"/><path d="${d}" fill="url(#cs)"/><ellipse cx="${f1(x)}" cy="${f1(y1)}" rx="${f1(rx)}" ry="${f1(ry)}" fill="${shade(col,1.18)}"/>`}
function cone(c,r,rad,z,h,col){const [x,y]=Pt(c,r,z),rx=RX(rad),ry=RY(rad);
  const d=`M${f1(x-rx)} ${f1(y)} A${f1(rx)} ${f1(ry)} 0 0 0 ${f1(x+rx)} ${f1(y)} L${f1(x)} ${f1(y-h)}Z`;return `<path d="${d}" fill="${col}"/><path d="${d}" fill="url(#cs)"/>`}
function ball(c,r,z,rp,col,o=''){const [x,y]=Pt(c,r,z+rp);return `<circle cx="${f1(x)}" cy="${f1(y)}" r="${rp}" fill="${col}" ${o}/><circle cx="${f1(x)}" cy="${f1(y)}" r="${rp}" fill="url(#bs)" ${o}/>`}
function dome(c,r,rad,z,col,o=''){const [x,y]=Pt(c,r,z),rx=RX(rad),ry=RY(rad),H=rx*0.85;
  return `<path d="M${f1(x-rx)} ${f1(y)} A${f1(rx)} ${f1(H)} 0 0 1 ${f1(x+rx)} ${f1(y)} A${f1(rx)} ${f1(ry)} 0 0 1 ${f1(x-rx)} ${f1(y)}Z" fill="${col}" ${o}/>`}
const gEll=(c,r,rad,z,col,o='')=>{const [x,y]=Pt(c,r,z);return `<ellipse cx="${f1(x)}" cy="${f1(y)}" rx="${f1(RX(rad))}" ry="${f1(RY(rad))}" fill="${col}" ${o}/>`};
// text and flat pictures stuck on a wall facing the viewer (works whichever way the building is turned)
function wallMatrix(c,rf,z){const A=Pt(c,rf,z),B=Pt(c+1,rf,z);let dx=B[0]-A[0],dy=B[1]-A[1];if(dx<0){dx=-dx;dy=-dy}const n=Math.hypot(dx,dy);return `matrix(${f1(dx/n*1000)/1000},${f1(dy/n*1000)/1000},0,1,${f1(A[0])},${f1(A[1])})`}
function signL(ca,cb,rf,z,h,txt,bg,fg){const A=Pt(ca,rf,z+h*.22),B=Pt(cb,rf,z+h*.22);const [s,e]=A[0]<=B[0]?[A,B]:[B,A];const dx=e[0]-s[0],dy=e[1]-s[1],len=Math.hypot(dx,dy);
  return faceL(ca,cb,rf,z,z+h,bg)+`<text transform="matrix(${f1(dx/len*1000)/1000},${f1(dy/len*1000)/1000},0,1,${f1(s[0])},${f1(s[1])})" x="${f1(len/2)}" y="0" font-size="${f1(h*0.72)}" text-anchor="middle" fill="${fg}" font-weight="800" font-family="sans-serif">${txt}</text>`}
const onL=(c,rf,z,inner)=>`<g transform="${wallMatrix(c,rf,z)}">${inner}</g>`;
const at=(c,r,z,inner,cls='')=>{const [x,y]=Pt(c,r,z);return `<g transform="translate(${f1(x)},${f1(y)})"${cls?` class="${cls}"`:''}>${inner}</g>`};
const vec=(c1,r1,c2,r2)=>{const a=Pt(c1,r1),b=Pt(c2,r2);return [f1(b[0]-a[0]),f1(b[1]-a[1])]};
// moves its contents out by (dx,dy) and back, with pauses: a parked vehicle that drives out every so often
const outBack=(inner,dx,dy,dur=14,kt='0;.45;.6;.85;1')=>`<g>${inner}<animateTransform attributeName="transform" type="translate" values="0 0;0 0;${dx} ${dy};${dx} ${dy};0 0" keyTimes="${kt}" dur="${dur}s" repeatCount="indefinite"/></g>`;
const toFro=(inner,dx,dy,dur=6)=>`<g>${inner}<animateTransform attributeName="transform" type="translate" values="0 0;${dx} ${dy};0 0" dur="${dur}s" repeatCount="indefinite"/></g>`;
const smoke=(c,r,z,col='#e8e8e8')=>at(c,r,z,[0,1,2].map(i=>`<circle r="${3+i}" cx="${i-1}" fill="${col}" class="smoke" style="animation-delay:-${i}s"/>`).join(''));
const flag=(c,r,z,h,col)=>{const [x,y]=Pt(c,r,z);return line3([c,r,z],[c,r,z+h],'#555',1.6)+`<path d="M${f1(x)} ${f1(y-h)} l12 3 l-12 4Z" fill="${col}" class="wave"/>`};
const ISO_DEFS=`<defs><linearGradient id="cs" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity=".18"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".28"/></linearGradient>
 <radialGradient id="bs" cx=".35" cy=".3" r=".75"><stop offset="0" stop-color="#fff" stop-opacity=".35"/><stop offset=".6" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".25"/></radialGradient>
 <linearGradient id="sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4cc0de"/><stop offset="1" stop-color="#16708f"/></linearGradient></defs>`;
const shadow=(c,r,w,d)=>flat(c,r,w,d,0,'#000','opacity=".12"');
const truck=(c,r,col,len=.5)=>box(c,r,len,.22,1,13,col)+box(c+len*.62,r+.02,len*.32,.18,14,7,'#cfe8f5')+line3([c+.05,r+.22,6],[c+len*.6,r+.22,6],'#fff',1.5);

/* ---- buildings: each takes the back corner (c,r) of its footprint ---- */
const ISO={
 tree:(c,r)=>gEll(c+.5,r+.5,.3,0,'#000','opacity=".12"')+cyl(c+.5,r+.5,.05,0,16,'#8b5a2b')+`<g class="sway">${ball(c+.5,r+.5,14,14,'#3cb85f')+ball(c+.36,r+.62,10,9,'#2e9e4f')}</g>`,
 palm:(c,r)=>{const [x,y]=Pt(c+.5,r+.5,0);return gEll(c+.5,r+.5,.28,0,'#000','opacity=".12"')+`<g transform="translate(${f1(x)},${f1(y)})"><g class="sway"><path d="M0 0 C-5 -18 6 -32 2 -48" stroke="#8b5a2b" stroke-width="6" fill="none" stroke-linecap="round"/>${[-160,-120,-70,-20,25,70].map(a=>`<ellipse cx="2" cy="-48" rx="20" ry="6" fill="${a%2?'#2e9e4f':'#3cb85f'}" transform="rotate(${a} 2 -48) translate(16 0)"/>`).join('')}<circle cx="-1" cy="-45" r="3.5" fill="#6b3f1d"/><circle cx="6" cy="-44" r="3.5" fill="#6b3f1d"/></g></g>`},
 flowers:(c,r)=>flat(c+.15,r+.15,.7,.7,0,'#6aa84f')+[[.3,.3,'#ff5d8f'],[.62,.28,'#ffd23f'],[.45,.52,'#b56bff'],[.28,.72,'#ff8c42'],[.7,.68,'#ff5d8f'],[.55,.82,'#ffd23f']].map(([a,b,col],i)=>line3([c+a,r+b,0],[c+a,r+b,7],'#2e7d32',1.5)+`<g class="pulse" style="animation-delay:-${i*.4}s">${ball(c+a,r+b,6,3.6,col)}</g>`).join('')
   +at(c+.5,r+.4,22,'<g class="flutter"><path d="M0 0 q-6 -6 -8 0 q2 4 8 0 q6 -6 8 0 q-2 4 -8 0" fill="#ffb3de"/></g>'),
 pond:(c,r)=>{const d=vec(c+.3,r+.5,c+.7,r+.5);return gEll(c+.5,r+.5,.42,0,'#3a9fc4')+gEll(c+.5,r+.5,.37,0,'#5ec4e8')+gEll(c+.5,r+.5,.2,.5,'none','stroke="#fff" stroke-width="1.5" class="ripple"')
   +gEll(c+.38,r+.45,.08,1,'#3cb85f')+toFro(at(c+.3,r+.5,1,'<ellipse rx="5" ry="3.5" fill="#fff"/><circle cx="4" cy="-4" r="2.6" fill="#fff"/><path d="M6 -4 l3 1 l-3 1Z" fill="#ff9800"/>'),d[0],d[1],7)},
 playground:(c,r)=>{const [x,y]=Pt(c+.5,r+.75,26);return flat(c+.08,r+.08,.84,.84,0,'#f3d28b')+box(c+.55,r+.15,.28,.28,0,22,'#2f7de1')+poly([Pt(c+.55,r+.22,22),Pt(c+.55,r+.36,22),Pt(c+.12,r+.36,2),Pt(c+.12,r+.22,2)],'#ffd23f')
   +line3([c+.2,r+.62,0],[c+.2,r+.75,26],'#e24b4b',2.5)+line3([c+.2,r+.88,0],[c+.2,r+.75,26],'#e24b4b',2.5)+line3([c+.8,r+.62,0],[c+.8,r+.75,26],'#e24b4b',2.5)+line3([c+.8,r+.88,0],[c+.8,r+.75,26],'#e24b4b',2.5)
   +line3([c+.2,r+.75,26],[c+.8,r+.75,26],'#e24b4b',3)
   +`<g><animateTransform attributeName="transform" type="rotate" values="-28 ${f1(x)} ${f1(y)};28 ${f1(x)} ${f1(y)};-28 ${f1(x)} ${f1(y)}" dur="2.2s" repeatCount="indefinite"/><line x1="${f1(x-3)}" y1="${f1(y)}" x2="${f1(x-3)}" y2="${f1(y+18)}" stroke="#555"/><line x1="${f1(x+3)}" y1="${f1(y)}" x2="${f1(x+3)}" y2="${f1(y+18)}" stroke="#555"/><rect x="${f1(x-5)}" y="${f1(y+17)}" width="10" height="3" fill="#8b5a2b"/><circle cx="${f1(x)}" cy="${f1(y+11)}" r="3" fill="#f1c27d"/><rect x="${f1(x-2.5)}" y="${f1(y+13)}" width="5" height="5" fill="#e24b4b"/></g>`},
 hut:(c,r)=>shadow(c+.15,r+.15,.75,.75)+box(c+.2,r+.2,.6,.6,0,16,'#c98b4e')+faceL(c+.42,c+.58,r+.8,0,11,'#6b3f1d')+pyr(c+.1,r+.1,.8,.8,16,22,'#e8c26a')+smoke(c+.5,r+.5,40,'#f0f0f0'),
 house:(c,r)=>shadow(c+.12,r+.15,.8,.75)+box(c+.15,r+.2,.7,.6,0,22,'#f6e7c8')+faceL(c+.42,c+.56,r+.8,0,13,'#8b5a2b')+faceL(c+.2,c+.34,r+.8,9,17,'#8fd3ff','class="twinkle"')+faceL(c+.64,c+.78,r+.8,9,17,'#8fd3ff')+faceR(c+.85,r+.35,r+.6,9,17,'#7bbfe6')
   +box(c+.6,r+.3,.1,.1,22,26,'#8b5a2b')+gable(c+.1,r+.15,.8,.7,22,18,'#d9534f','#f6e7c8')+smoke(c+.65,r+.35,50),
 flat:(c,r)=>shadow(c+.1,r+.1,.85,.85)+box(c+.15,r+.15,.7,.7,0,110,'#f4efe6')+winL(c+.15,r+.15,.7,.7,8,96,4,9,'#7fb3d5',.2,5)+winR(c+.15,r+.15,.7,.7,8,96,4,9,'#7fb3d5',.2,6)+box(c+.13,r+.13,.74,.74,110,6,'#ef8a62')+faceL(c+.44,c+.56,r+.85,0,8,'#555'),
 condo:(c,r)=>shadow(c+.15,r+.15,.75,.75)+box(c+.2,r+.2,.6,.6,0,150,'#4f9cc9')+winL(c+.2,r+.2,.6,.6,4,142,3,18,'#bfe6fa',.15,5)+winR(c+.2,r+.2,.6,.6,4,142,3,18,'#bfe6fa',.15,6)+box(c+.28,r+.28,.44,.44,150,10,'#3a7ea8')+ball(c+.5,r+.5,160,2.5,'#e24b4b','class="blink"'),
 cafe:(c,r)=>shadow(c+.1,r+.2,.8,.7)+box(c+.15,r+.25,.7,.55,0,24,'#fff3e0')+faceL(c+.2,c+.42,r+.8,6,16,'#8fd3ff')+faceL(c+.52,c+.66,r+.8,0,15,'#8b5a2b')
   +[0,1,2,3,4,5].map(i=>poly([Pt(c+.15+i*.7/6,r+.8,26),Pt(c+.15+(i+1)*.7/6,r+.8,26),Pt(c+.15+(i+1)*.7/6,r+.97,18),Pt(c+.15+i*.7/6,r+.97,18)],i%2?'#fff':'#e24b4b')).join('')
   +cyl(c+.5,r+.5,.06,24,10,'#8b5a2b')+cyl(c+.5,r+.5,.13,34,8,'#fff')+smoke(c+.5,r+.5,44,'#ffffff'),
 clock:(c,r)=>shadow(c+.25,r+.25,.55,.55)+box(c+.3,r+.3,.4,.4,0,100,'#c9a97a')+faceL(c+.43,c+.57,r+.7,0,14,'#6b3f1d')+winL(c+.3,r+.3,.4,.4,24,44,2,4,'#8a6d45')
   +onL(c+.5,r+.7,84,'<circle r="9" fill="#fff" stroke="#555" stroke-width="2"/><line x1="0" y1="0" x2="0" y2="-5" stroke="#222" stroke-width="1.8"><animateTransform attributeName="transform" type="rotate" from="0" to="360" dur="60s" repeatCount="indefinite"/></line><line x1="0" y1="0" x2="0" y2="-7.5" stroke="#e24b4b" stroke-width="1.2"><animateTransform attributeName="transform" type="rotate" from="0" to="360" dur="5s" repeatCount="indefinite"/></line>')
   +box(c+.27,r+.27,.46,.46,100,6,'#a88a5e')+pyr(c+.27,r+.27,.46,.46,106,30,'#6b8f71')+flag(c+.5,r+.5,136,16,'#e24b4b'),
 fire:(c,r)=>{const d=vec(c,r,c,r+.85);return shadow(c+.05,r+.1,1.9,.85)+box(c+1.5,r+.15,.35,.35,0,72,'#a83232')+winL(c+1.5,r+.15,.35,.35,50,18,2,1,'#ffd9d9')+box(c+.1,r+.2,1.8,.65,0,36,'#c94a3b')
   +[[.22,.8],[.95,1.53]].map(([a,b])=>faceL(c+a,c+b,r+.85,0,23,'#3a3a3a')).join('')+signL(c+.25,c+1.5,r+.85,25,9,'FIRE STATION','#fff','#c94a3b')+ball(c+1.75,r+.55,36,4,'#ffd23f','class="blink"')
   +outBack(truck(c+.25,r+.65,'#e53935',.52)+ball(c+.5,r+.75,21,2.5,'#4fc3f7','class="blink"'),d[0],d[1],15)},
 police:(c,r)=>{const d=vec(c,r,c,r+.8);return shadow(c+.05,r+.1,1.9,.85)+box(c+.1,r+.2,1.8,.65,0,40,'#3f5d8a')+winL(c+.1,r+.2,1.8,.65,16,18,6,1,'#cfe8f5',.2,4)
   +faceL(c+1.3,c+1.6,r+.85,0,16,'#1f2d44')+signL(c+.3,c+1.2,r+.85,26,10,'POLICE','#fff','#1f3a6b')+box(c+.75,r+.45,.5,.12,40,4,'#222')
   +ball(c+.85,r+.5,44,4,'#e53935','class="blink"')+ball(c+1.15,r+.5,44,4,'#2979ff','class="blink2"')
   +outBack(box(c+.2,r+.62,.45,.2,1,9,'#ffffff')+box(c+.3,r+.64,.22,.16,10,5,'#2f4858')+ball(c+.4,r+.72,15,2.2,'#e53935','class="blink"')+ball(c+.48,r+.72,15,2.2,'#2979ff','class="blink2"'),d[0],d[1],11,'0;.3;.5;.8;1')},
 library:(c,r)=>shadow(c+.05,r+.05,1.9,.9)+box(c+.05,r+.1,1.9,.85,0,4,'#cfd8dc')+box(c+.15,r+.2,1.7,.6,4,30,'#f3efe4')+faceL(c+.92,c+1.08,r+.8,4,22,'#6b3f1d')
   +[.25,.5,.75,1.25,1.5,1.75].map(a=>box(c+a-.03,r+.8,.06,.05,4,30,'#e6dfcc')).join('')+signL(c+.55,c+1.45,r+.85,24,7,'LIBRARY','#b85c38','#fff')
   +gable(c+.1,r+.15,1.8,.75,34,20,'#b85c38','#f3efe4')+flag(c+1.6,r+.5,54,18,'#2f7de1'),
 hawker:(c,r)=>flat(c+.08,r+.08,1.84,.84,0,'#d8d8d8')+[[.12,.12],[1.82,.12],[.12,.82],[1.82,.82],[.97,.12],[.97,.82]].map(([a,b])=>box(c+a,r+b,.06,.06,0,28,'#7d8fa3')).join('')
   +[[.45,.4],[.95,.55],[1.45,.4],[.7,.7],[1.25,.72]].map(([a,b])=>cyl(c+a,r+b,.03,0,9,'#8b5a2b')+cyl(c+a,r+b,.12,9,2,'#c98b4e')).join('')
   +box(c+.04,r+.04,1.92,.92,28,5,'#9fb3c8')+smoke(c+.5,r+.5,36)+smoke(c+1.4,r+.5,36)+box(c+.65,r+.9,.7,.04,33,11,'#e24b4b')+signL(c+.65,c+1.35,r+.94,33,11,'FOOD','#e24b4b','#fff'),
 museum:(c,r)=>shadow(c+.05,r+.05,2.9,.9)+box(c+.05,r+.1,2.9,.85,0,5,'#dfe6ea')+box(c+.2,r+.2,2.6,.6,5,38,'#f3efe4')+faceL(c+1.38,c+1.62,r+.8,5,28,'#6b3f1d')
   +[.35,.65,.95,1.25,1.75,2.05,2.35,2.65].map(a=>box(c+a-.03,r+.8,.06,.05,5,38,'#e6dfcc')).join('')
   +gable(c+.15,r+.15,2.7,.75,43,20,'#e9e2d0','#f3efe4')+dome(c+1.5,r+.52,.38,56,'#7fb3a3')+flag(c+1.5,r+.52,82,16,'#e24b4b')+signL(c+1.05,c+1.95,r+.85,32,8,'MUSEUM','#e9e2d0','#6b5a2b'),
 hospital:(c,r)=>{const d=vec(c,r,c,r+.7);const [hx,hy]=Pt(c+.6,r+.5,88);return shadow(c+.05,r+.05,2.9,.9)+box(c+.08,r+.1,2.84,.78,0,82,'#f7f9fa')+winL(c+.08,r+.1,2.84,.78,10,66,11,5,'#9cc9e3',.2,6)+winR(c+.08,r+.1,2.84,.78,10,66,3,5,'#9cc9e3')
   +flat(c+.3,r+.25,.6,.5,82.5,'#9aa5ad')+box(c+1.3,r+.42,.4,.12,82,3,'#e24b4b')+box(c+1.44,r+.28,.12,.4,82,3,'#e24b4b')
   +box(c+.48,r+.42,.24,.12,83,6,'#e24b4b')+`<g transform="translate(${f1(hx)},${f1(hy)}) scale(1,.5)"><g class="rot0"><rect x="-22" y="-1.5" width="44" height="3" fill="#333"/><rect x="-1.5" y="-22" width="3" height="44" fill="#333"/></g></g>`
   +shadow(c+.08,r+.88,.85,1.05)+box(c+.12,r+.88,.76,.98,0,38,'#f7f9fa')+signL(c+.15,c+.85,r+1.86,26,10,'A &amp; E','#e24b4b','#fff')+faceL(c+.3,c+.7,r+1.86,0,18,'#7fc8e8')+winR(c+.12,r+.88,.76,.98,8,16,3,1,'#9cc9e3')
   +outBack(box(c+.25,r+1.55,.4,.2,1,12,'#ffffff')+line3([c+.25,r+1.75,7],[c+.65,r+1.75,7],'#e24b4b',2)+ball(c+.45,r+1.65,13,2.5,'#e24b4b','class="blink"'),d[0],d[1],13,'0;.35;.55;.8;1')},
 school:(c,r)=>{const [ex,ey]=Pt(c+1.5,r+1.5,1),rx=f1(RX(.3)),ry=f1(RY(.3)),trk=`M${f1(ex-rx)} ${f1(ey)} a${rx} ${ry} 0 1 0 ${f1(2*rx)} 0 a${rx} ${ry} 0 1 0 ${f1(-2*rx)} 0`;
   return shadow(c+.05,r+.05,2.9,.9)+box(c+.08,r+.1,2.84,.78,0,52,'#f3d9a4')+winL(c+.08,r+.1,2.84,.78,8,38,11,2,'#7fb3d5')+box(c+.06,r+.08,2.88,.82,52,5,'#c0392b')
   +box(c+1.05,r+.84,.9,.05,57,13,'#2f7de1')+signL(c+1.05,c+1.95,r+.89,57,13,'SCHOOL','#2f7de1','#fff')+ball(c+1.5,r+.6,72,6,'#fff')
   +flat(c+1.05,r+1.05,.9,.9,0,'#6cc04a')+`<path d="${trk}" fill="none" stroke="#fff" stroke-width="2"/>`+flag(c+1.2,r+1.8,0,40,'#e24b4b')
   +[0,1.6,3.2].map((d,i)=>`<g><circle r="2.4" cy="-7" fill="#f1c27d"/><rect x="-2" y="-5" width="4" height="5" fill="${['#2f7de1','#e24b4b','#ffd23f'][i]}"/><animateMotion path="${trk}" dur="${5+i}s" begin="-${d}s" repeatCount="indefinite"/></g>`).join('')
   +[0,2].map(a=>shadow(c+a+.08,r+.88,.85,1.05)+box(c+a+.1,r+.88,.8,.98,0,40,'#f3d9a4')+winL(c+a+.1,r+.88,.8,.98,8,26,3,2,'#7fb3d5')+winR(c+a+.1,r+.88,.8,.98,8,26,3,2,'#7fb3d5')+box(c+a+.08,r+.86,.84,1.02,40,4,'#c0392b')).join('')},
 mall:(c,r)=>shadow(c+.05,r+.05,1.9,1.9)+box(c+.1,r+.1,1.8,1.8,0,88,'#e8eef3')+winL(c+.1,r+.1,1.8,1.8,18,64,7,4,'#7fc8e8',.12,4)+winR(c+.1,r+.1,1.8,1.8,18,64,7,4,'#7fc8e8',.12,5)
   +faceL(c+.7,c+1.3,r+1.9,0,16,'#4a90b8')+box(c+.5,r+.5,.3,.3,88,8,'#cfd8dc')+box(c+.55,r+1.82,.9,.05,88,16,'#e24b4b')+`<g class="glow">${signL(c+.55,c+1.45,r+1.87,88,16,'MALL','#e24b4b','#fff')}</g>`,
 busstop:(c,r)=>box(c+.25,r+.4,.04,.04,0,22,'#7d8fa3')+box(c+.7,r+.4,.04,.04,0,22,'#7d8fa3')+box(c+.25,r+.55,.5,.08,0,7,'#8b5a2b')+box(c+.2,r+.35,.6,.32,22,3,'#2bb673')
   +line3([c+.85,r+.8,0],[c+.85,r+.8,34],'#555',2)+ball(c+.85,r+.8,32,6,'#2f7de1','class="pulse"')+at(c+.85,r+.8,40,'<text y="3" font-size="8" text-anchor="middle" fill="#fff" font-weight="800" font-family="sans-serif">B</text>'),
 station:(c,r)=>{const d=vec(c,r,c+.7,r);return flat(c,r+.55,2,.42,0,'#8a8f96')+line3([c+.02,r+.68,1],[c+1.98,r+.68,1],'#5b5f66',1.5)+line3([c+.02,r+.86,1],[c+1.98,r+.86,1],'#5b5f66',1.5)
   +box(c+.1,r+.08,1.8,.42,0,34,'#d9c4a0')+winL(c+.1,r+.08,1.8,.42,6,20,6,1,'#9cc9e3')+gable(c+.05,r+.03,1.9,.52,34,14,'#6f8fb0','#d9c4a0')+onL(c+1,r+.5,30,'<circle r="5" fill="#fff" stroke="#555"/>')
   +`<g>${box(c+.05,r+.66,1.1,.24,2,15,'#e24b4b')+winL(c+.05,r+.66,1.1,.24,7,6,5,1,'#fff')+box(c+.05,r+.66,1.1,.24,17,2,'#b83232')}<animateTransform attributeName="transform" type="translate" values="0 0;${d[0]} ${d[1]};${d[0]} ${d[1]};0 0;0 0" keyTimes="0;.35;.5;.85;1" dur="10s" repeatCount="indefinite"/></g>`},
 harbour:(c,r)=>box(c+.05,r+.1,1.9,.85,0,5,'#a0703f')+[.3,.6,.9,1.2,1.5,1.8].map(a=>line3([c+a,r+.1,5.2],[c+a,r+.95,5.2],'#7a522c',1)).join('')
   +box(c+.2,r+.2,.45,.28,5,12,'#e24b4b')+box(c+.2,r+.52,.45,.28,5,12,'#2f7de1')+box(c+.22,r+.3,.45,.28,17,12,'#2bb673')
   +box(c+1.55,r+.45,.12,.12,5,72,'#ffd23f')+box(c+.95,r+.47,.85,.08,77,5,'#ffd23f')
   +`<g>${line3([c+1.05,r+.51,77],[c+1.05,r+.51,40],'#555',1)+box(c+.98,r+.45,.14,.12,34,6,'#e67e22')}<animateTransform attributeName="transform" type="translate" values="0 0;0 -22;0 0" dur="5s" repeatCount="indefinite"/></g>`,
 airport:(c,r)=>{const [tx,ty]=Pt(c+3.3,r+.5,104);return flat(c+.05,r+.05,3.9,1.9,0,'#b9c2c9')+flat(c+.1,r+1.15,3.8,.7,.5,'#4a4f55')+line3([c+.3,r+1.5,1],[c+3.7,r+1.5,1],'#fff',2,'stroke-dasharray="8 7"')
   +[.4,1.2,2,2.8,3.6].map((a,i)=>ball(c+a,r+1.85,1,2,'#ffd23f',`class="blink" style="animation-delay:-${i*.2}s"`)).join('')
   +box(c+.2,r+.15,2.4,.7,0,30,'#e8eef3')+faceL(c+.3,c+2.5,r+.85,8,24,'#7fc8e8')+gable(c+.15,r+.1,2.5,.8,30,10,'#9fb3c8','#e8eef3')+signL(c+.9,c+1.9,r+.85,24,7,'AIRPORT','#2f4858','#fff')
   +cyl(c+3.3,r+.5,.1,0,84,'#cfd8dc')+box(c+3.12,r+.32,.36,.36,84,14,'#7fc8e8')+box(c+3.1,r+.3,.4,.4,98,3,'#9aa5ad')
   +`<g transform="translate(${f1(tx)},${f1(ty)}) scale(1,.5)"><g class="rot0"><rect x="-1" y="-1" width="14" height="2" fill="#555"/></g></g>`},
 cinema:(c,r)=>shadow(c+.05,r+.1,1.9,.85)+box(c+.1,r+.15,1.8,.7,0,46,'#4a3b6b')+faceL(c+.75,c+.95,r+.85,0,18,'#c0392b')+faceL(c+1.05,c+1.25,r+.85,0,18,'#c0392b')
   +box(c+.2,r+.85,1.6,.05,26,13,'#ffd23f')+signL(c+.2,c+1.8,r+.9,26,13,'CINEMA','#ffd23f','#4a3b6b')+[.3,.5,.7,.9,1.1,1.3,1.5,1.7].map((a,i)=>ball(c+a,r+.92,40,1.8,'#fff6a8',`class="${i%2?'blink':'blink2'}"`)).join(''),
 aquarium:(c,r)=>{const d=vec(c,r,c+.8,r);return shadow(c+.05,r+.15,1.9,.75)+box(c+.1,r+.2,1.8,.6,0,24,'#bfe6f5')+dome(c+1,r+.5,.62,24,'#3fa7d6')+faceL(c+.9,c+1.1,r+.8,0,14,'#2f6f8f')
   +toFro(onL(c+.3,r+.8,12,'<path d="M0 0 q12 -10 24 0 q-12 10 -24 0Z M22 0 l8 -6 l0 12Z" fill="#ff8c42"/><circle cx="6" cy="-1" r="1.5" fill="#222"/>'),d[0],d[1],6)
   +at(c+1,r+.5,40,[0,1,2].map(i=>`<circle cx="${i*5-5}" r="${2+i*.6}" fill="none" stroke="#fff" class="smoke" style="animation-delay:-${i}s"/>`).join(''))},
 zoo:(c,r)=>{let s=flat(c+.05,r+.05,2.9,1.9,.5,'#a8d67a');const dE=vec(c,r,c+.6,r);const [px,py]=Pt(c+.6,r+1.08,52);
   s+=gEll(c+2.2,r+.6,.42,1,'#5ec4e8')+[[2.1,.55],[2.3,.65]].map(([a,b],i)=>{const [x,y]=Pt(c+a,r+b,1);return `<g transform="translate(${f1(x)},${f1(y)})"><g class="waddle" style="animation-delay:-${i*.3}s"><ellipse cy="-7" rx="3.5" ry="6" fill="#222"/><ellipse cy="-6" rx="2.2" ry="4" fill="#fff"/><path d="M-1 -12 l2 0 l-1 2Z" fill="#ff9800"/></g></g>`}).join('');
   s+=cyl(c+.6,r+.35,.04,0,14,'#8b5a2b')+`<g class="sway">${ball(c+.6,r+.35,12,13,'#2e9e4f')}</g>`;
   s+=[[.62,1.05],[.85,1.05],[.62,1.18],[.85,1.18]].map(([a,b])=>box(c+a,r+b,.04,.04,0,22,'#e8b84a')).join('')+box(c+.6,r+1.03,.3,.2,22,12,'#e8b84a')+box(c+.84,r+1.08,.06,.06,30,24,'#e8b84a')
     +`<g><animateTransform attributeName="transform" type="rotate" values="-8 ${f1(px)} ${f1(py)};8 ${f1(px)} ${f1(py)};-8 ${f1(px)} ${f1(py)}" dur="3s" repeatCount="indefinite"/>${box(c+.84,r+1.04,.16,.1,52,7,'#e8b84a')}</g>`
     +[[.7,1.1],[.78,1.16]].map(([a,b])=>ball(c+a,r+b,26,2,'#a0662a')).join('');
   s+=toFro(ball(c+1.45,r+1.05,6,15,'#9aa5ad')+ball(c+1.68,r+1.2,16,9,'#9aa5ad')+line3([c+1.75,r+1.28,18],[c+1.8,r+1.32,4],'#9aa5ad',4),dE[0],dE[1],9);
   s+=[[1.25,1.55],[1.45,1.55]].map(([a,b])=>ball(c+a,r+b,4,6,'#f4f4f4')).join('')+ball(c+1.35,r+1.55,6,7,'#f4f4f4')+[0,1,2,3].map(i=>{const [x,y]=Pt(c+1.2+i*.06,r+1.53,6);return `<rect x="${f1(x-1)}" y="${f1(y-12)}" width="2" height="12" fill="#222"/>`}).join('');
   for(let a=.1;a<=2.95;a+=.25)s+=line3([c+a,r+1.95,0],[c+a,r+1.95,12],'#8b5a2b',2);for(let b=.1;b<=1.95;b+=.25)s+=line3([c+2.95,r+b,0],[c+2.95,r+b,12],'#8b5a2b',2);
   s+=line3([c+.05,r+1.95,10],[c+2.95,r+1.95,10],'#8b5a2b',2)+line3([c+2.95,r+.05,10],[c+2.95,r+1.95,10],'#8b5a2b',2);
   return s+at(c+1.5,r+.4,70,'<g class="flutter"><path d="M-7 0 q3 -5 7 0 q4 -5 7 0" stroke="#333" stroke-width="1.6" fill="none"/></g>')+box(c+.9,r+1.9,.08,.08,0,34,'#6b8f71')+box(c+1.7,r+1.9,.08,.08,0,34,'#6b8f71')+box(c+.9,r+1.9,.88,.08,34,12,'#6b8f71')+signL(c+.9,c+1.78,r+1.98,34,12,'ZOO','#6b8f71','#fff')},
 wheel:(c,r)=>{const [x,y]=Pt(c+1,r+.5,72),R0=52;let sp='';for(let i=0;i<8;i++){const a=i*Math.PI/4;sp+=`<line x1="0" y1="0" x2="${f1(R0*Math.cos(a))}" y2="${f1(R0*Math.sin(a))}" stroke="#9aa5ad" stroke-width="2"/><circle cx="${f1(R0*Math.cos(a))}" cy="${f1(R0*Math.sin(a))}" r="6" fill="${['#e24b4b','#ffd23f','#2f7de1','#2bb673'][i%4]}"/>`}
   return flat(c+.2,r+.2,1.6,.6,0,'#cfd8dc')+line3([c+.55,r+.5,0],[c+1,r+.5,72],'#7d8fa3',5)+line3([c+1.45,r+.5,0],[c+1,r+.5,72],'#7d8fa3',5)
     +`<g transform="translate(${f1(x)},${f1(y)})"><g class="spin"><circle r="${R0}" fill="none" stroke="#c5d0d8" stroke-width="3"/>${sp}</g><circle r="5" fill="#555"/></g>`},
 stadium:(c,r)=>{const d=vec(c+.7,r+.7,c+1.3,r+1.3);return shadow(c+.05,r+.05,1.9,1.9)+cyl(c+1,r+1,.92,0,20,'#cfd5db')+gEll(c+1,r+1,.84,20,'#e24b4b')+gEll(c+1,r+1,.6,20,'#3cb85f')+gEll(c+1,r+1,.16,20.5,'none','stroke="#fff" stroke-width="1.5"')
   +line3([c+.58,r+1.42,20.5],[c+1.42,r+.58,20.5],'#fff',1.5)+[0,1,2,3,4,5,6,7,8,9].map(i=>{const a=i*.63;return ball(c+1+.72*Math.cos(a),r+1+.72*Math.sin(a),20,1.6,['#fff','#ffd23f','#2f7de1'][i%3],`class="blink" style="animation-delay:-${i*.13}s"`)}).join('')
   +toFro(ball(c+.75,r+.75,21,2.2,'#fff'),d[0],d[1],3)+[[.15,.15],[1.85,.15],[.15,1.85],[1.85,1.85]].map(([a,b])=>cyl(c+a,r+b,.03,0,70,'#555')+box(c+a-.08,r+b-.08,.16,.16,70,6,'#fff6a8')).join('')},
 themepark:(c,r)=>{let s=flat(c+.05,r+.05,2.9,1.9,.5,'#d8eecf');
   const dD=[0,-90];s+=box(c+.35,r+.3,.16,.16,0,112,'#9b59b6')+`<g>${box(c+.3,r+.25,.26,.26,14,8,'#ffd23f')}<animateTransform attributeName="transform" type="translate" values="0 0;0 -90;0 -90;0 0" keyTimes="0;.45;.55;1" dur="5s" repeatCount="indefinite"/></g>`;
   const tr=[[.3,1.6,8],[.8,1.65,40],[1.2,1.55,72],[1.55,1.2,40],[1.9,.7,62],[2.4,.45,30],[2.75,.8,46],[2.6,1.4,12],[1.4,1.75,6],[.3,1.6,8]];
   tr.forEach(p=>{s+=line3([c+p[0],r+p[1],0],[c+p[0],r+p[1],p[2]],'#9aa5ad',1.5)});
   const path='M'+tr.map(p=>Pt(c+p[0],r+p[1],p[2]).map(f1).join(' ')).join(' L');
   s+=`<path d="${path}" fill="none" stroke="#e24b4b" stroke-width="4" stroke-linejoin="round"/>`+`<g><rect x="-6" y="-5" width="12" height="6" rx="2" fill="#ffd23f"/><animateMotion path="${path}" dur="7s" repeatCount="indefinite" rotate="auto"/></g>`;
   const [kx,ky]=Pt(c+2.2,r+1.35,8),krx=f1(RX(.3)),kry=f1(RY(.3)),ring=`M${f1(kx-krx)} ${f1(ky)} a${krx} ${kry} 0 1 0 ${f1(2*krx)} 0 a${krx} ${kry} 0 1 0 ${f1(-2*krx)} 0`;
   s+=cyl(c+2.2,r+1.35,.34,0,16,'#ffffff')+[0,1,2,3].map(i=>`<g><line y1="-14" y2="4" stroke="#ffd23f" stroke-width="2"/><circle r="3.5" fill="${['#e24b4b','#2f7de1','#2bb673','#9b59b6'][i]}"/><animateMotion path="${ring}" dur="4s" begin="-${i}s" repeatCount="indefinite"/></g>`).join('')+cone(c+2.2,r+1.35,.42,16,26,'#ff6b6b');
   return s+box(c+.15,r+1.88,.08,.08,0,32,'#ff8c42')+box(c+1.0,r+1.88,.08,.08,0,32,'#ff8c42')+box(c+.15,r+1.88,.93,.08,32,12,'#ff8c42')+signL(c+.15,c+1.08,r+1.96,32,12,'FUN PARK','#ff8c42','#fff')},
 windmill:(c,r)=>{const [x,y]=Pt(c+.5,r+.72,54);return gEll(c+.5,r+.5,.3,0,'#000','opacity=".12"')+cyl(c+.5,r+.5,.22,0,58,'#f3efe4')+faceL(c+.44,c+.56,r+.7,0,12,'#6b3f1d')+cone(c+.5,r+.5,.26,58,18,'#b85c38')
   +`<g transform="translate(${f1(x)},${f1(y)})"><g class="spin">${[0,90,180,270].map(a=>`<rect x="-3" y="-42" width="6" height="40" fill="#8b5a2b" transform="rotate(${a})"/><rect x="-2" y="-40" width="10" height="30" fill="#fff" opacity=".85" transform="rotate(${a})"/>`).join('')}</g><circle r="4" fill="#555"/></g>`},
 lighthouse:(c,r)=>{const [x,y]=Pt(c+.5,r+.5,85);return gEll(c+.5,r+.5,.3,0,'#000','opacity=".12"')+cyl(c+.5,r+.5,.22,0,26,'#e24b4b')+cyl(c+.5,r+.5,.2,26,26,'#fff')+cyl(c+.5,r+.5,.18,52,26,'#e24b4b')+cyl(c+.5,r+.5,.15,78,14,'#ffe27a')+cone(c+.5,r+.5,.18,92,14,'#e24b4b')
   +`<g transform="translate(${f1(x)},${f1(y)}) scale(1,.5)"><g class="rot0"><path d="M6 0 L120 -22 L120 22Z" fill="#fff59d" opacity=".55"/></g></g>`},
 pagoda:(c,r)=>{let s=gEll(c+.5,r+.5,.36,0,'#000','opacity=".12"');let z=0;[.62,.52,.42,.32].forEach((w,i)=>{const o=(1-w)/2;s+=box(c+o,r+o,w,w,z,16,'#c0392b')+pyr(c+o-.09,r+o-.09,w+.18,w+.18,z+16,8,'#2e7d4f')+ball(c+o-.05,r+1-o+.05,z+12,2.6,'#ffd23f',`class="pulse" style="animation-delay:-${i*.5}s"`);z+=24});return s+line3([c+.5,r+.5,z-8],[c+.5,r+.5,z+12],'#d4a017',3)},
 skyscraper:(c,r)=>shadow(c+.2,r+.2,.6,.6)+box(c+.25,r+.25,.5,.5,0,196,'#5b7a95')+winL(c+.25,r+.25,.5,.5,4,188,3,26,'#bfe3f5',.18,5)+winR(c+.25,r+.25,.5,.5,4,188,3,26,'#bfe3f5',.18,6)
   +pyr(c+.29,r+.29,.42,.42,196,24,'#7d98ad')+line3([c+.5,r+.5,220],[c+.5,r+.5,244],'#9aa5ad',2)+ball(c+.5,r+.5,243,2.5,'#e24b4b','class="blink"'),
 lighttrees:(c,r)=>{const t=(a,b,h,col,dl)=>{const [x,y]=Pt(c+a,r+b,h),rx=RX(.3),ry=RY(.3);return cyl(c+a,r+b,.05,0,h,'#6b4f8a')+`<path d="M${f1(x-rx)} ${f1(y-18)} L${f1(x-3)} ${f1(y)} L${f1(x+3)} ${f1(y)} L${f1(x+rx)} ${f1(y-18)}Z" fill="${col}"><animate attributeName="fill" values="${col};#e27be8;#5dade2;#2bb673;${col}" dur="8s" begin="-${dl}s" repeatCount="indefinite"/></path><ellipse cx="${f1(x)}" cy="${f1(y-18)}" rx="${f1(rx)}" ry="${f1(ry)}" fill="#e27be8"><animate attributeName="fill" values="#e27be8;#5dade2;#ffd23f;#e27be8" dur="8s" begin="-${dl}s" repeatCount="indefinite"/></ellipse>`};
   return flat(c+.05,r+.05,1.9,.9,0,'#8fc77a')+t(.45,.35,66,'#9b59b6',0)+line3([c+.45,r+.35,52],[c+1.05,r+.5,58],'#ddd',2)+t(1.6,.35,58,'#8e44ad',3)+t(1.05,.6,88,'#a569bd',5)},
 domes:(c,r)=>flat(c+.05,r+.05,1.9,.9,0,'#d6e9c6')+ball(c+.5,r+.5,2,6,'#3cb85f')+ball(c+.65,r+.45,2,5,'#2e9e4f')+dome(c+.55,r+.5,.44,0,'#a8e0f0','opacity=".8" stroke="#fff" stroke-width="1.5"')
   +ball(c+1.45,r+.5,2,5,'#3cb85f')+dome(c+1.45,r+.5,.36,0,'#a8e0f0','opacity=".8" stroke="#fff" stroke-width="1.5"')+[[.4,.4,22],[.7,.6,14],[1.4,.45,16]].map(([a,b,z],i)=>ball(c+a,r+b,z,2,'#fff',`class="blink" style="animation-delay:-${i*.3}s"`)).join(''),
 pyramid:(c,r)=>{let s=shadow(c+.15,r+.05,1.75,.9)+pyr(c+.2,r+.05,1.6,.9,0,70,'#a8d8f0');const A=[c+1,r+.5,70];
   for(let i=1;i<4;i++){const t=i/4;s+=line3([c+.2+.8*t,r+.95-.45*t,70*t],[c+1.8-.8*t,r+.95-.45*t,70*t],'#fff',1)+line3([c+1.8-.8*t,r+.95-.45*t,70*t],[c+1.8-.8*t,r+.05+.45*t,70*t],'#e8f6fc',1)}
   return s+line3([c+1,r+.95,0],A,'#fff',1)+line3([c+1.8,r+.5,0],A,'#e8f6fc',1)+ball(c+1,r+.5,68,5,'#fff59d','class="pulse"')},
 castle:(c,r)=>{const tw=(a,b)=>cyl(c+a,r+b,.2,0,64,'#c5ccd4')+cone(c+a,r+b,.24,64,28,'#2f7de1')+flag(c+a,r+b,92,12,'#ffd23f');
   let s=shadow(c+.1,r+.1,1.8,1.8)+tw(.3,.3)+tw(1.7,.3)+tw(.3,1.7)+box(c+.3,r+.3,1.4,1.4,0,42,'#d8dde3');
   for(let i=0;i<5;i++)s+=box(c+.32+i*.28,r+1.62,.14,.08,42,8,'#d8dde3')+box(c+1.62,r+.32+i*.28,.08,.14,42,8,'#d8dde3');
   s+=onL(c+.82,r+1.7,0,'<path d="M0 0 L0 -18 Q8 -28 16 -18 L16 0Z" fill="#6b3f1d"/>')+flag(c+1,r+1,42,38,'#e24b4b');
   return s+tw(1.7,1.7)},
 skyhotel:(c,r)=>{let s=shadow(c+.1,r+.1,2.8,.8);[.2,1.2,2.2].forEach(a=>{s+=box(c+a,r+.22,.58,.56,0,130,'#d9e2ea')+winL(c+a,r+.22,.58,.56,6,118,3,16,'#8fc3df',.18,5)+winR(c+a,r+.22,.58,.56,6,118,3,16,'#8fc3df',.18,6)});
   s+=box(c-.1,r+.15,3.2,.7,130,7,'#cfd8dc')+flat(c+1.5,r+.3,1.2,.3,137.2,'#5ec4e8','class="glow"');return s+[.1,.5,.9,1.3].map(a=>`<g class="sway">${ball(c+a,r+.5,137,4,'#3cb85f')}</g>`).join('')},
 space:(c,r)=>{let s=flat(c+.05,r+.05,1.9,1.9,0,'#b9c2c9')+gEll(c+1.4,r+.8,.35,.5,'#9aa5ad');const L=c+1.05,R=r+.35;
   for(let z=0;z<160;z+=16)s+=line3([L,R+.25,z],[L+.25,R+.25,z+16],'#7d8fa3',1.2)+line3([L+.25,R+.25,z],[L,R+.25,z+16],'#7d8fa3',1.2);
   s+=line3([L,R+.25,0],[L,R+.25,160],'#7d8fa3',2)+line3([L+.25,R+.25,0],[L+.25,R+.25,160],'#7d8fa3',2)+line3([L+.25,R,0],[L+.25,R,160],'#7d8fa3',2);
   const [fx,fy]=Pt(c+1.45,r+.85,10);
   const rocket=cyl(c+1.45,r+.85,.15,12,118,'#ffffff')+cone(c+1.45,r+.85,.15,130,30,'#e24b4b')+onL(c+1.45,r+.99,100,'<circle cx="-2" r="5" fill="#7fc8e8" stroke="#555"/>')
     +poly([Pt(c+1.32,r+.98,12),Pt(c+1.2,r+1.1,0),Pt(c+1.4,r+1.0,30)],'#e24b4b')+poly([Pt(c+1.6,r+.98,12),Pt(c+1.72,r+1.1,0),Pt(c+1.58,r+1.0,30)],'#e24b4b')
     +`<path d="M${f1(fx-6)} ${f1(fy)} Q${f1(fx)} ${f1(fy+30)} ${f1(fx+6)} ${f1(fy)}Z" fill="#ff9800" class="flame"/>`;
   s+=`<g>${rocket}<animateTransform attributeName="transform" type="translate" values="0 0;0 0;0 -420;0 -420;0 0" keyTimes="0;.6;.85;.97;1" dur="16s" repeatCount="indefinite"/><animate attributeName="opacity" values="1;1;1;0;0;1" keyTimes="0;.6;.8;.86;.97;1" dur="16s" repeatCount="indefinite"/></g>`;
   return s+box(c+.12,r+1.1,.8,.8,0,24,'#e8eef3')+signL(c+.17,c+.87,r+1.9,8,10,'SPACE','#2f4858','#fff')}
};
function roadIso(c,r,set,rot){const k=(a,b)=>set.has((c+a)+','+(r+b));let s=flat(c+.02,r+.02,.96,.96,.2,'#cfd2d6');const A='#555a60';
  s+=flat(c+.25,r+.25,.5,.5,.4,A);const arms=[[1,0],[-1,0],[0,1],[0,-1]].filter(([a,b])=>k(a,b));
  (arms.length?arms:(rot?[[0,1],[0,-1]]:[[1,0],[-1,0]])).forEach(([a,b])=>{if(a)s+=flat(a>0?c+.5:c,r+.25,.5,.5,.4,A);else s+=flat(c+.25,b>0?r+.5:r,.5,.5,.4,A);
    s+=line3([c+.5+(a?a*.08:0),r+.5+(b?b*.08:0),.5],[c+.5+a*.5,r+.5+b*.5,.5],'#ffd23f',1.5,'stroke-dasharray="4 4"')});
  return s}

/* ---- moving things: sea life, boats, vehicles, people and planes (2D sprites facing right) ---- */
const wake='<ellipse cy="3" rx="16" ry="3" fill="#fff" opacity=".3"/>';
const SEA={
 fish:()=>[[0,0],[10,-5],[12,6],[-10,4],[-4,-7]].map(([x,y])=>`<g transform="translate(${x},${y})"><ellipse rx="5" ry="2.6" fill="#ff8c42"/><path d="M-5 0 l-4 -3 l0 6Z" fill="#ff8c42"/><circle cx="2.5" cy="-.6" r=".8" fill="#222"/></g>`).join(''),
 jelly:()=>`<g class="pulse"><path d="M-8 0 Q-8 -12 0 -12 Q8 -12 8 0Z" fill="#ff9ad5" opacity=".9"/>${[-6,-2,2,6].map(x=>`<path d="M${x} 0 q2 4 0 8 q-2 4 0 8" stroke="#ff9ad5" fill="none" stroke-width="1.3"/>`).join('')}</g>`,
 seaturtle:()=>`<g class="flapY"><ellipse cx="3" cy="-7" rx="4" ry="1.8" fill="#7cc576"/><ellipse cx="3" cy="7" rx="4" ry="1.8" fill="#7cc576"/></g><ellipse rx="9" ry="6" fill="#2e7d4f"/><ellipse rx="6" ry="4" fill="#4caf6d"/><ellipse cx="11" rx="3.5" ry="2.8" fill="#7cc576"/>`,
 octopus:()=>`<circle cy="-8" r="7" fill="#9b59b6"/>${[-6,-3,0,3,6].map(x=>`<path d="M${x} -3 q${x/2} 6 ${x} 10" stroke="#9b59b6" stroke-width="2.5" fill="none" stroke-linecap="round" class="wiggle"/>`).join('')}<circle cx="-2.5" cy="-9" r="1.4" fill="#fff"/><circle cx="2.5" cy="-9" r="1.4" fill="#fff"/>`,
 ray:()=>`<g class="flapY"><path d="M14 0 Q0 -16 -8 0 Q0 16 14 0Z" fill="#34495e"/></g><path d="M-8 0 L-24 1" stroke="#34495e" stroke-width="1.5"/><circle cx="9" cy="-2" r="1" fill="#fff"/>`,
 dolphin:()=>`<path d="M-16 0 C-10 -10 8 -12 16 -4 C10 -5 4 -4 -2 -2 C-8 0 -12 1 -16 0Z" fill="#5b8fb9"/><path d="M0 -8 l3 -7 l3 7Z" fill="#5b8fb9"/><path d="M-16 0 l-5 -5 M-16 0 l-5 4" stroke="#5b8fb9" stroke-width="3" stroke-linecap="round"/><circle cx="11" cy="-6" r="1" fill="#222"/>`,
 shark:()=>`<path d="M-20 0 Q0 -10 20 -2 Q8 2 -20 0Z" fill="#7d8b99"/><path d="M-2 -7 l4 -12 l5 10Z" fill="#6b7885"/><path d="M-20 0 l-7 -8 l2 8 l-2 6Z" fill="#6b7885"/><circle cx="14" cy="-4" r="1" fill="#222"/>`,
 orca:()=>`<path d="M-22 0 Q0 -14 22 -3 Q10 3 -22 0Z" fill="#1f2328"/><ellipse cx="6" cy="-1" rx="9" ry="2.5" fill="#fff"/><ellipse cx="14" cy="-6" rx="3" ry="1.5" fill="#fff"/><path d="M-4 -9 l2 -14 l6 12Z" fill="#1f2328"/><path d="M-22 0 l-8 -8 l2 8 l-2 6Z" fill="#1f2328"/>`,
 whale:()=>`<path d="M-30 0 Q-6 -20 30 -6 Q22 4 -30 0Z" fill="#3b5b8a"/><path d="M-30 0 l-10 -10 l3 10 l-3 8Z" fill="#3b5b8a"/><circle cx="20" cy="-8" r="1.5" fill="#222"/><g class="spout"><path d="M14 -16 q-4 -8 0 -12 q4 4 0 12" fill="#e3f6fc"/><circle cx="10" cy="-28" r="3" fill="#e3f6fc"/><circle cx="18" cy="-28" r="3" fill="#e3f6fc"/></g>`,
 boat:()=>wake+`<path d="M-20 -6 L20 -6 L14 4 L-14 4Z" fill="#b85c38"/><line x1="0" y1="-6" x2="0" y2="-42" stroke="#6b3f1d" stroke-width="2"/><path d="M2 -40 L18 -10 L2 -10Z" fill="#fff"/><path d="M-2 -34 L-14 -10 L-2 -10Z" fill="#ffd23f"/>`,
 ferry:()=>wake+`<path d="M-26 -6 L26 -6 L20 4 L-20 4Z" fill="#fff" stroke="#9aa5ad"/><rect x="-26" y="-3" width="52" height="2" fill="#e24b4b"/><rect x="-16" y="-17" width="28" height="11" fill="#f2f2f2" stroke="#9aa5ad"/>${[0,1,2,3,4].map(i=>`<rect x="${-14+i*5}" y="-14" width="3" height="3" fill="#5b8fb9"/>`).join('')}<rect x="5" y="-25" width="5" height="9" fill="#e24b4b"/><circle cx="8" cy="-30" r="3" fill="#ddd" class="smoke"/>`,
 ship:()=>wake+`<path d="M-34 -8 L34 -8 L28 4 L-28 4Z" fill="#2f4858"/><rect x="-34" y="-6" width="68" height="2" fill="#e24b4b"/>${[0,1,2,3].map(i=>`<rect x="${-28+i*13}" y="-18" width="11" height="10" fill="${['#e24b4b','#2f7de1','#2bb673','#ffd23f'][i]}"/>`).join('')}<rect x="20" y="-24" width="10" height="16" fill="#f2f2f2"/>`
};
const SEA_SPEED={fish:.16,jelly:.06,seaturtle:.08,octopus:.07,ray:.11,dolphin:.2,shark:.15,orca:.13,whale:.06,boat:.1,ferry:.08};
const person=(col)=>`<line class="legA" x1="-1" y1="-4" x2="-1" y2="0" stroke="#333" stroke-width="1.4"/><line class="legB" x1="1" y1="-4" x2="1" y2="0" stroke="#333" stroke-width="1.4"/><rect x="-2.2" y="-9" width="4.4" height="5.5" rx="1.5" fill="${col}"/><circle cy="-11" r="2.2" fill="#f1c27d"/>`;
const vehicle=(col,len,h,top,light)=>box(-len/2,-.1,len,.2,1,h,col)+box(-len/2+len*.15,-.08,len*.55,.16,h+1,top,'#cfe8f5')+(light?ball(-.02,0,h+top+1,2.2,'#e53935','class="blink"')+ball(.06,0,h+top+1,2.2,'#2979ff','class="blink2"'):'');
const PLANE=`<g><ellipse rx="18" ry="3.5" fill="#fff" stroke="#9aa5ad" stroke-width=".8"/><path d="M2 -2 L-6 -18 L-1 -18 L9 -2Z M2 2 L-6 18 L-1 18 L9 2Z" fill="#e8eef3" stroke="#9aa5ad" stroke-width=".8"/><path d="M-14 -2 L-19 -9 L-16 -9 L-10 -2Z" fill="#2f7de1"/><circle cx="12" r="1.5" fill="#5b8fb9"/></g>`;


/* ================= City Blaze on the 3D (isometric) map ================= */
const C = G.City;
const ZZ = (s) => s;
// Extra drawings for City Blaze buildings that Island Wonder does not have.
const shopFront = (c, r, wall, stripe, label, extra) => shadow(c + .1, r + .2, .8, .7) + box(c + .15, r + .25, .7, .55, 0, 24, wall) + faceL(c + .2, c + .42, r + .8, 6, 16, '#8fd3ff') + faceL(c + .52, c + .66, r + .8, 0, 15, '#8b5a2b')
  + [0, 1, 2, 3, 4, 5].map((i) => poly([Pt(c + .15 + i * .7 / 6, r + .8, 26), Pt(c + .15 + (i + 1) * .7 / 6, r + .8, 26), Pt(c + .15 + (i + 1) * .7 / 6, r + .97, 18), Pt(c + .15 + i * .7 / 6, r + .97, 18)], i % 2 ? '#fff' : stripe)).join('')
  + (label ? signL(c + .2, c + .8, r + .8, 27, 8, label, stripe, '#fff') : '') + (extra || '');
const MORE = {
  bungalow: (c, r) => shadow(c + .08, r + .15, .86, .78) + box(c + .1, r + .2, .8, .62, 0, 18, '#f4f0ff') + faceL(c + .44, c + .58, r + .82, 0, 12, '#6b3f1d') + faceL(c + .16, c + .32, r + .82, 7, 14, '#8fd3ff', 'class="twinkle"') + faceL(c + .68, c + .84, r + .82, 7, 14, '#8fd3ff') + pyr(c + .04, r + .14, .92, .74, 18, 20, '#6a4fc7') + flat(c + .1, r + .84, .8, .12, 0, '#9ed36a'),
  minimart: (c, r) => shopFront(c, r, '#ffffff', '#2fae5b', 'MART'),
  bakery: (c, r) => shopFront(c, r, '#fff3d6', '#d9688a', 'BAKERY', box(c + .62, r + .32, .1, .1, 24, 16, '#b04a3a') + smoke(c + .67, r + .37, 44)),
  icecream: (c, r) => shopFront(c, r, '#e6f9ff', '#ff7eb6', 'ICE CREAM', `<g class="bob">${cone(c + .5, r + .5, .12, 24, -0.01, '#e3a55a')}${line3([c + .5, r + .5, 26], [c + .5, r + .5, 40], '#e3a55a', 6)}${ball(c + .5, r + .5, 40, 7, '#ff9ccf')}</g>`),
  postoffice: (c, r) => shopFront(c, r, '#fff2cc', '#e8553d', 'POST', cyl(c + .9, r + .9, .06, 0, 14, '#e8253d')),
  supermarket: (c, r) => shadow(c + .1, r + .15, 1.8, .75) + box(c + .1, r + .2, 1.8, .6, 0, 30, '#ffffff') + flat(c + .1, r + .2, 1.8, .6, 30, '#ff8c42') + winL(c + .1, r + .2, 1.8, .6, 6, 18, 5, 1, '#8fd3ff', .12) + faceL(c + .85, c + 1.15, r + .8, 0, 18, '#bfe6ff') + signL(c + .4, c + 1.6, r + .8, 31, 9, 'SUPERMARKET', '#ff8c42', '#fff')
    + [0, 1].map((i) => toFro(box(c + .2 + i * .2, r + .9, .12, .08, 0, 6, '#9aa5ad'), ...vec(0, 0, .6, 0), 5 + i)).join(''),
  lamp: (c, r) => cyl(c + .5, r + .5, .03, 0, 34, '#3c4a63') + ball(c + .5, r + .5, 32, 5, '#fff6a8', 'class="glow"') + gEll(c + .5, r + .5, .3, .2, '#fff6a8', 'opacity=".25" class="glow"'),
  park: (c, r) => flat(c + .05, r + .05, 1.9, 1.9, .3, '#7cc95c') + flat(c + .2, r + .9, 1.6, .2, .6, '#e8d3a2') + flat(c + .9, r + .2, .2, 1.6, .6, '#e8d3a2') + gEll(c + 1.45, r + .5, .3, .6, '#3a9fc4') + gEll(c + 1.45, r + .5, .25, .7, '#5ec4e8')
    + `<g>${at(0, 0, 0, '')}</g>` + ISO.tree(c, r) + ISO.tree(c + .1, r + 1.1) + ISO.tree(c + 1.1, r + 1.15) + ISO.flowers(c + .05, r + .75 - .3)
    + (() => { const [x, y] = Pt(c + 1.45, r + .5, 1); return `<g transform="translate(${f1(x)},${f1(y)})"><g><ellipse rx="4" ry="2.6" fill="#fff"/><circle cx="3" cy="-3" r="2" fill="#fff"/><path d="M5 -3 l2 1 l-2 1z" fill="#ff9f1a"/><animateMotion dur="8s" repeatCount="indefinite" path="M12 0 A12 6 0 1 1 -12 0 A12 6 0 1 1 12 0"/></g></g>`; })()
    + box(c + .3, r + 1.55, .35, .08, 0, 5, '#8b5a2b'),
  fountain: (c, r) => { const [x, y] = Pt(c + .5, r + .5, 18); return cyl(c + .5, r + .5, .38, 0, 6, '#cfd6df') + gEll(c + .5, r + .5, .33, 6, '#5ec4e8') + gEll(c + .5, r + .5, .2, 6.5, 'none', 'stroke="#fff" stroke-width="1.5" class="ripple"') + cyl(c + .5, r + .5, .06, 6, 12, '#cfd6df')
    + Array.from({ length: 6 }, (_, i) => { const a = i * Math.PI / 3, dx = f1(Math.cos(a) * 16), dy = f1(Math.sin(a) * 8 + 12); return `<circle r="2" fill="#bfe9ff" cx="${f1(x)}" cy="${f1(y)}"><animate attributeName="cx" values="${f1(x)};${f1(x + dx)}" dur="1.2s" begin="-${(i * .2).toFixed(1)}s" repeatCount="indefinite"/><animate attributeName="cy" values="${f1(y)};${f1(y - 10)};${f1(y + dy)}" keyTimes="0;.35;1" dur="1.2s" begin="-${(i * .2).toFixed(1)}s" repeatCount="indefinite"/></circle>`; }).join('') + ball(c + .5, r + .5, 18, 3.5, '#bfe9ff', 'class="pulse"'); },
  pool: (c, r) => flat(c + .05, r + .05, 1.9, .9, .3, '#e9eef2') + flat(c + .15, r + .15, 1.7, .7, .6, '#4fc3f7') + [.35, .55, .75].map((b) => line3([c + .2, r + b - .1, .8], [c + 1.8, r + b - .1, .8], '#fff', 1, 'stroke-dasharray="4 3"')).join('')
    + [[.3, 7], [.5, 9], [.7, 6]].map(([b, d], i) => toFro(ball(c + .3, r + b - .05, .5, 2.6, '#ffcc80'), ...vec(0, 0, 1.3, 0), d)).join('') + box(c + 1.85, r + .1, .04, .04, 0, 20, '#9aa5ad'),
  carousel: (c, r) => { const [x, y] = Pt(c + .5, r + .5, 8); return cyl(c + .5, r + .5, .4, 0, 6, '#b57bff') + cyl(c + .5, r + .5, .05, 6, 30, '#c9a227')
    + `<g transform="translate(${f1(x)},${f1(y)})">${[0, 1, 2, 3].map((i) => `<g><g class="bob" style="animation-delay:-${i * .6}s"><line y1="-24" y2="0" stroke="#c9a227" stroke-width="1.5"/><ellipse cy="-8" rx="5" ry="3.5" fill="${['#fff', '#ffd23f', '#8fd3ff', '#ffb3c7'][i]}" stroke="#2c3e63" stroke-width=".7"/><circle cx="4" cy="-12" r="2.3" fill="${['#fff', '#ffd23f', '#8fd3ff', '#ffb3c7'][i]}"/></g><animateMotion dur="6s" begin="-${i * 1.5}s" repeatCount="indefinite" path="M${f1(RX(.3))} 0 A${f1(RX(.3))} ${f1(RY(.3))} 0 1 1 ${f1(-RX(.3))} 0 A${f1(RX(.3))} ${f1(RY(.3))} 0 1 1 ${f1(RX(.3))} 0"/></g>`).join('')}</g>`
    + cone(c + .5, r + .5, .46, 30, 22, '#ff6b9a') + flag(c + .5, r + .5, 52, 10, '#ffd23f'); },
  statue: (c, r) => box(c + .3, r + .3, .4, .4, 0, 14, '#cfc4ad') + cyl(c + .5, r + .5, .09, 14, 26, '#f2c230') + ball(c + .5, r + .5, 40, 6, '#f2c230') + ball(c + .62, r + .4, 52, 3.5, '#fff59d', 'class="pulse"'),
  balloon: (c, r) => `<g class="bob">${box(c + .42, r + .42, .16, .16, 40, 9, '#a0632b')}${line3([c + .42, r + .42, 49], [c + .4, r + .4, 62], '#555', 1)}${line3([c + .58, r + .58, 49], [c + .6, r + .6, 62], '#555', 1)}${ball(c + .5, r + .5, 60, 18, '#ff6b9a')}${(() => { const [x, y] = Pt(c + .5, r + .5, 78); return `<path d="M${f1(x)} ${f1(y - 18)} C${f1(x - 9)} ${f1(y - 8)} ${f1(x - 9)} ${f1(y + 10)} ${f1(x)} ${f1(y + 18)} C${f1(x + 9)} ${f1(y + 10)} ${f1(x + 9)} ${f1(y - 8)} ${f1(x)} ${f1(y - 18)}" fill="#ffd23f"/>`; })()}</g>` + gEll(c + .5, r + .5, .2, 0, '#000', 'opacity=".12"'),
  dragon: (c, r) => cyl(c + .5, r + .5, .42, 0, 6, '#9aa5ad') + gEll(c + .5, r + .5, .37, 6, '#5ec4e8') + gEll(c + .5, r + .5, .2, 6.5, 'none', 'stroke="#fff" stroke-width="1.5" class="ripple"')
    + (() => { const [x, y] = Pt(c + .45, r + .55, 6); return `<g transform="translate(${f1(x)},${f1(y)})"><path d="M-10 0 C-14 -20 4 -20 2 -32 C0 -42 14 -44 16 -36 L22 -38 L18 -32 C16 -24 6 -22 8 0z" fill="#2fae5b" stroke="#1f6d3a" stroke-width="1.5"/><circle cx="13" cy="-37" r="1.5" fill="#fff"/><path d="M22 -36 Q34 -30 30 -14" stroke="#bfe9ff" stroke-width="3" fill="none" stroke-dasharray="4 3"><animate attributeName="stroke-dashoffset" values="14;0" dur=".8s" repeatCount="indefinite"/></path></g>`; })(),
  space1: (c, r) => ISO.space(c - .5, r - .5),
};
Object.assign(ISO, MORE);

// Which drawing each City Blaze item uses, and its footprint (Island Wonder shapes).
const KEY = { ferris: 'wheel', coaster: 'themepark', gardens: 'domes', rocket: 'space', cottage: 'hut' };
const shp = (s) => { const out = []; s.split('/').forEach((row, y) => [...row].forEach((ch, x) => { if (ch === 'X') out.push([x, y]); })); return out; };
const FOOT = { fire: 'XX', police: 'XX', library: 'XX', hawker: 'XX', museum: 'XXX', hospital: 'XXX/X..', school: 'XXX/X.X', mall: 'XX/XX', airport: 'XXXX/XXXX', cinema: 'XX', zoo: 'XXX/XXX', ferris: 'XX', stadium: 'XX/XX', coaster: 'XXX/XXX', castle: 'XX/XX', rocket: 'XX/XX', gardens: 'XX', supermarket: 'XX', pool: 'XX', park: 'XX/XX', station: 'XX', aquarium: 'XX', lighttrees: 'XX', pyramid: 'XX', skyhotel: 'XXX' };
for (const k of Object.keys(C.SHAPES)) delete C.SHAPES[k];
for (const [k, s] of Object.entries(FOOT)) C.SHAPES[k] = shp(s);
const rename = { coaster: 'Theme park (roller coaster)', gardens: 'Botanic garden domes', rocket: 'Space centre (rocket launches!)', ferris: 'Ferris wheel', mall: 'Shopping centre', airport: 'Airport (planes fly!)' };
for (const [k, n] of Object.entries(rename)) if (C.BY[k]) C.BY[k].name = n;
C.CATS.splice(C.CATS.findIndex((c) => c[0] === 'special'), 0, ['vehicles', 'Vehicles'], ['landmarks', 'Landmarks']);
const add = (id, name, cat, cost, pop, fun) => { if (C.BY[id]) return; const it = { id, name, cat, cost, pop, fun }; C.ITEMS.push(it); C.BY[id] = it; };
add('airport', 'Airport (planes fly!)', 'services', 1200, 0, 10);
add('palm', 'Palm tree', 'roads', 12, 0, 1);
add('station', 'Train station', 'services', 500, 0, 3);
add('clock', 'Clock tower', 'landmarks', 400, 0, 6);
add('aquarium', 'Aquarium', 'fun', 700, 0, 9);
add('windmill', 'Windmill', 'landmarks', 300, 0, 5);
add('pagoda', 'Pagoda', 'landmarks', 550, 0, 8);
add('skyscraper', 'Skyscraper', 'landmarks', 800, 40, 4);
add('lighttrees', 'Light trees', 'landmarks', 900, 0, 12);
add('pyramid', 'Glass pyramid', 'landmarks', 1100, 0, 14);
add('skyhotel', 'Sky hotel', 'landmarks', 1600, 30, 18);
const VEH = [['car', 'Car', 80, 1.1, () => vehicle('#e24b4b', .36, 7, 5)], ['taxi', 'Taxi', 100, 1.2, () => vehicle('#ffd23f', .36, 7, 5)], ['bicycle', 'Bicycle', 40, .6, () => box(-.12, -.02, .24, .04, 2, 2, '#2f7de1') + at(0, 0, 4, person('#ff8c42'))],
  ['bus', 'Bus', 180, .9, () => vehicle('#2bb673', .62, 12, 5)], ['icevan', 'Ice cream van', 150, .8, () => vehicle('#ffb3d1', .42, 10, 4) + ball(0, 0, 16, 4, '#fff6e0')], ['police_car', 'Police car', 160, 1.3, () => vehicle('#ffffff', .42, 8, 5, true)],
  ['fire_engine', 'Fire engine', 200, 1.0, () => vehicle('#e24b4b', .6, 12, 5, true)], ['ambulance', 'Ambulance', 200, 1.2, () => vehicle('#ffffff', .5, 11, 5, true) + ball(.02, 0, 18, 2.4, '#e24b4b')]];
const VSPEED = {}, VDRAW = {};
for (const [id, name, cost, sp, fn] of VEH) { add(id, name, 'vehicles', cost, 0, 1); C.BY[id].vehicle = true; VSPEED[id] = sp; VDRAW[id] = fn; }

// Turning swaps a building's two directions, as on Island Wonder.
C.rotCells = (id, r) => { const c = C.shapeOf(id); return (r || 0) % 2 ? c.map(([x, y]) => [y, x]) : c.map((p) => p.slice()); };
const dims = (id, r) => { const c = C.rotCells(id, r); return [Math.max(...c.map((p) => p[0])) + 1, Math.max(...c.map((p) => p[1])) + 1]; };
const keyOf = (id) => KEY[id] || id;
function drawB(id, c, r, rot) { const k = keyOf(id); if (!ISO[k]) return ''; XF = rot % 2 ? { c0: c, r0: r } : null; try { return ISO[k](c, r); } finally { XF = null; } }

// Old cities: rebuild every building with the new shapes; anything that no longer fits is given back.
C.migrate = function (city) {
  if (city.v === 2) return [];
  const list = [];
  city.tiles.forEach((t, i) => { if (t && t[0] !== '@') list.push({ id: C.baseId(t), rot: C.rotOf(t) % 2, i }); });
  city.tiles = city.tiles.map(() => '');
  const lost = [];
  for (const b of list) { if (b.id === 'road' || C.fits(city, b.id, b.i, b.rot)) C.place(city, b.id, b.i, b.rot); else lost.push(b.id); }
  city.v = 2;
  return lost;
};
C.newCity = ((nc) => () => Object.assign(nc(), { v: 2 }))(C.newCity);
C.expand = ((ex) => (city) => Object.assign(ex(city), { v: 2 }))(C.expand);

// Simple shapes: drawings sit on the board without needing anything else.
const TALL = { condo: 150, skyscraper: 260, lighthouse: 120, clock: 130, ferris: 150, rocket: 230, castle: 110, pagoda: 120, skyhotel: 160, airport: 120, balloon: 110, windmill: 100, hospital: 90, school: 70, flat: 100, stadium: 80, coaster: 130, lighttrees: 100 };
function thumb(id, size) {
  size = size || 56;
  let inner, w = 1, h = 1;
  if (C.BY[id] && C.BY[id].vehicle) inner = flat(0, 0, 1, 1, 0, '#cdeab8') + flat(.2, .2, .6, .6, .3, '#555a60') + at(.5, .5, 0, VDRAW[id]());
  else if (id === 'road') inner = roadIso(0, 0, new Set(['0,0', '1,0', '-1,0']));
  else { [w, h] = dims(id, 0); inner = C.rotCells(id, 0).map(([a, d]) => flat(a, d, 1, 1, 0, '#cdeab8')).join('') + drawB(id, 0, 0, 0); }
  const x0 = Pt(0, h)[0] - 6, x1 = Pt(w, 0)[0] + 6, y1 = Pt(w, h)[1] + 6, y0 = -(TALL[id] || 60), vw = x1 - x0, vh = y1 - y0, side = Math.max(vw, vh);
  return `<svg class="isoc" viewBox="${f1(x0 - (side - vw) / 2)} ${f1(y0 - (side - vh) / 2)} ${f1(side)} ${f1(side)}" width="${size}" height="${size}" aria-hidden="true">${ISO_DEFS}${inner}</svg>`;
}
C.icon = thumb;

const diamond = (c, r, o) => `<polygon points="${[Pt(c, r), Pt(c + 1, r), Pt(c + 1, r + 1), Pt(c, r + 1)].map((p) => f1(p[0]) + ',' + f1(p[1])).join(' ')}" ${o || ''}/>`;
C.ghost = function (city, id, i, rot) {
  const ok = C.fits(city, id, i, rot), x0 = i % city.w, y0 = Math.floor(i / city.w);
  const cells = C.rotCells(id, rot).map(([a, d]) => [x0 + a, y0 + d]).filter(([x, y]) => x < city.w && y < city.h);
  const tiles = cells.map(([x, y]) => diamond(x, y, `fill="${ok ? 'rgba(43,182,115,.55)' : 'rgba(226,75,75,.5)'}" stroke="#fff" stroke-width="2"`)).join('');
  return tiles + (ok && !(C.BY[id] && C.BY[id].vehicle) ? `<g opacity=".75">${id === 'road' ? roadIso(x0, y0, new Set(), rot % 2) : drawB(id, x0, y0, rot)}</g>` : '');
};

let cidN = 0; const CID = new WeakMap(), REG = new Map();
C.citySvg = function (city, opts) {
  opts = opts || {};
  const { w, h, tiles } = city;
  let id = CID.get(city); if (!id) { id = ++cidN; CID.set(city, id); } REG.set(id, city);
  const at2 = (x, y) => (x < 0 || y < 0 || x >= w || y >= h ? '' : tiles[y * w + x]);
  let sides = '', land = '', ground = '', over = '';
  for (let c = 0; c < w; c++) sides += faceL(c, c + 1, h, -16, 0, '#b8865a') + faceL(c, c + 1, h, -16, -12, '#9c6f47');
  for (let r = 0; r < h; r++) sides += faceR(w, r, r + 1, -16, 0, '#9c6f47') + faceR(w, r, r + 1, -16, -12, '#86603d');
  for (let r = 0; r < h; r++) for (let c = 0; c < w; c++) land += flat(c, r, 1, 1, 0, (c + r) % 2 ? '#8fd16b' : '#86c962', 'stroke="#ffffff" stroke-opacity=".3" stroke-width="1"');
  const rset = new Set(); tiles.forEach((t, i) => { if (C.baseId(t) === 'road') rset.add((i % w) + ',' + Math.floor(i / w)); });
  rset.forEach((k) => { const [c, r] = k.split(',').map(Number); ground += roadIso(c, r, rset, C.rotOf(tiles[r * w + c]) % 2); });
  const objs = [];
  tiles.forEach((t, i) => {
    if (!t || t[0] === '@' || C.baseId(t) === 'road') return;
    const bid = C.baseId(t), rot = C.rotOf(t) % 2, c = i % w, r = Math.floor(i / w), [dw, dh] = dims(bid, rot);
    objs.push({ d: c + dw / 2 + r + dh / 2, s: `<g class="bld">${drawB(bid, c, r, rot)}</g>` });
  });
  objs.sort((a, b) => a.d - b.d);
  for (let i = 0; i < w * h; i++) over += diamond(i % w, Math.floor(i / w), `class="cell" data-i="${i}" fill="transparent" ${opts.grid ? 'stroke="rgba(255,255,255,.45)" stroke-width="1"' : ''}`);
  let waves = '';
  const x0 = Pt(0, h)[0] - 90, x1 = Pt(w, 0)[0] + 90, y0 = -210, y1 = Pt(w, h)[1] + 80;
  for (let k = 0; k < 14; k++) { const x = x0 + ((k * 137) % (x1 - x0)), y = y0 + 120 + ((k * 89) % (y1 - y0 - 120)); waves += `<path d="M${f1(x)} ${f1(y)} q8 -5 16 0 q8 5 16 0" stroke="#bfeaf5" stroke-width="2" fill="none" opacity=".6" class="drift" style="animation-delay:-${k}s"/>`; }
  return `<svg class="citysvg isoc" data-cid="${id}" viewBox="${f1(x0)} ${y0} ${f1(x1 - x0)} ${f1(y1 - y0)}" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Your city">${ISO_DEFS}<rect x="${f1(x0)}" y="${y0}" width="${f1(x1 - x0)}" height="${f1(y1 - y0)}" fill="url(#sea)"/>${waves}<g class="seaL"></g>${sides}${land}${ground}<g class="mov"></g>${objs.map((o) => o.s).join('')}<g class="sky"></g><g id="ghost" pointer-events="none"></g>${over}</svg>`;
};

/* ---- moving things ---- */
const STATE = new WeakMap(), PCOL = ['#e24b4b', '#2f7de1', '#2bb673', '#ffd23f', '#9b59b6', '#ff8c42'];
const OPEN = new Set(['', 'tree', 'flowers', 'lamp', 'busstop', 'road', 'palm']);
const rnd = (a, b) => a + Math.random() * (b - a), pick = (l) => l[Math.floor(Math.random() * l.length)];
function stateOf(city) {
  let st = STATE.get(city); if (!st) { st = { agents: [], key: '' }; STATE.set(city, st); }
  const roads = [], free = [];
  city.tiles.forEach((t, i) => { const p = [i % city.w, Math.floor(i / city.w)]; if (C.baseId(t) === 'road') roads.push(p); if (OPEN.has(C.baseId(t) || '')) free.push(p); });
  const rs = new Set(roads.map((p) => p.join(','))), fs = new Set(free.map((p) => p.join(',')));
  const st2 = C.stats(city), built = st2.built, nPeople = built ? Math.min(18, 3 + Math.floor(st2.pop / 6) + Math.floor(built / 3)) : 0;
  const air = city.tiles.findIndex((t) => C.baseId(t) === 'airport');
  const key = [city.w, city.h, roads.length, free.length, (city.vehicles || []).join('.'), nPeople, air].join('|');
  if (st.key !== key) {
    const old = st.agents; st.agents = []; st.key = key; st.rs = rs; st.fs = fs;
    const take = (k) => { const j = old.findIndex((a) => a.k === k); return j >= 0 ? old.splice(j, 1)[0] : null; };
    const spawn = C._spawn; C._spawn = null;
    (city.vehicles || []).forEach((v, i) => {
      const k = 'v' + i + v; let a = take(k);
      const useRoad = roads.length >= 2;
      if (!a || (useRoad && !rs.has(a.to.join(','))) || (!useRoad && a.road)) { const s = useRoad ? (spawn ? roads.reduce((b, p) => (Math.abs(p[0] - spawn[0]) + Math.abs(p[1] - spawn[1]) < Math.abs(b[0] - spawn[0]) + Math.abs(b[1] - spawn[1]) ? p : b), roads[0]) : pick(roads)) : spawn || pick(free.length ? free : [[0, 0]]); a = { k, t: 'car', id: v, from: s, to: s, prev: null, f: 1, speed: VSPEED[v] || 1, road: useRoad, side: .13 }; }
      a.set = useRoad ? rs : null; st.agents.push(a);
    });
    for (let i = 0; i < nPeople; i++) {
      const k = 'p' + i; let a = take(k);
      if (!a || !fs.has(a.to.join(','))) { if (!free.length) continue; const s = pick(free); a = { k, t: 'person', col: PCOL[i % PCOL.length], from: s, to: s, prev: null, f: 1, speed: rnd(.3, .45), side: (i % 2 ? 1 : -1) * .28 }; }
      a.set = fs; st.agents.push(a);
    }
    if (air >= 0) {
      const t = city.tiles[air], c0 = air % city.w, r0 = Math.floor(air / city.w), rot = C.rotOf(t) % 2, tw = (u, v) => (rot ? [c0 + v, r0 + u] : [c0 + u, r0 + v]);
      st.agents.push(take('plane') || { k: 'plane', t: 'plane', T: Math.random() * 20 }); st.agents[st.agents.length - 1].S = tw(.3, 1.5); st.agents[st.agents.length - 1].E = tw(3.7, 1.5);
      st.agents.push(take('jet') || { k: 'jet', t: 'jet', T: Math.random() * 30 });
    }
    ['boat', 'ferry', 'fish', 'dolphin'].forEach((s, i) => st.agents.push(take('sea' + s) || { k: 'sea' + s, t: 'sea', s, th: i * 1.6, w: [.1, .07, .16, .2][i] * (i % 2 ? 1 : -1), lane: i % 2 }));
  }
  return st;
}
function sprite(a) {
  if (a.t === 'car') return VDRAW[a.id] ? VDRAW[a.id]() : '';
  if (a.t === 'person') return person(a.col);
  if (a.t === 'plane') return PLANE;
  if (a.t === 'jet') return `<g transform="scale(.7)">${PLANE}</g>`;
  return SEA[a.s] ? SEA[a.s]() : '';
}
function stepAgent(a, dt, now, city) {
  if (a.t === 'sea') {
    a.th += a.w * dt; const R = (city.w + city.h) / 2, cx = city.w / 2, cy = city.h / 2, rc = city.w / 2 * 1.45 + .8 + a.lane * .8, rr = city.h / 2 * 1.45 + .8 + a.lane * .8;
    const P = Pt(cx + rc * Math.cos(a.th), cy + rr * Math.sin(a.th), 0), Q = Pt(cx + rc * Math.cos(a.th + a.w * .1), cy + rr * Math.sin(a.th + a.w * .1), 0);
    let y = P[1]; if (a.s === 'dolphin') y -= Math.max(0, Math.sin(now / 600)) * 14;
    return `translate(${f1(P[0])},${f1(y)}) scale(${Q[0] < P[0] ? -1 : 1},1)`;
  }
  if (a.t === 'plane') {
    a.T = (a.T + dt) % 20; const T = a.T; let u = 0, z = 0, show = 1;
    if (T < 4) u = 0; else if (T < 9) { const k = (T - 4) / 5; u = k * k; } else if (T < 14) { u = 1 + (T - 9) * .5; z = Math.pow(T - 9, 2) * 12; } else show = 0;
    const c = a.S[0] + (a.E[0] - a.S[0]) * u, r = a.S[1] + (a.E[1] - a.S[1]) * u, P = Pt(c, r, z), A = Pt(...a.S), B = Pt(...a.E), ang = Math.atan2(B[1] - A[1], B[0] - A[0]) * 180 / Math.PI;
    a.op = show; return `translate(${f1(P[0])},${f1(P[1])}) rotate(${f1(ang)}) scale(${f1(1 + z / 300)})`;
  }
  if (a.t === 'jet') { a.T = (a.T + dt) % 30; const k = a.T / 12, P0 = Pt(0, city.h), P1 = Pt(city.w, 0); a.op = k < 1 ? 1 : 0; return `translate(${f1(P0[0] - 200 + k * (P1[0] - P0[0] + 400))},${f1(-150 + k * 60)}) rotate(5)`; }
  if (a.t === 'car' && !a.road) {
    if (!a.tg || Math.hypot(a.tg[0] - a.p[0], a.tg[1] - a.p[1]) < .05) { a.p = a.p || [a.from[0] + .5, a.from[1] + .5]; a.tg = [rnd(.4, city.w - .4), rnd(.4, city.h - .4)]; }
    const d = Math.hypot(a.tg[0] - a.p[0], a.tg[1] - a.p[1]) || 1, s = Math.min(d, a.speed * dt); const dc = (a.tg[0] - a.p[0]) / d, dr = (a.tg[1] - a.p[1]) / d;
    a.p = [a.p[0] + dc * s, a.p[1] + dr * s]; const P = Pt(a.p[0], a.p[1], 0);
    return `translate(${f1(P[0])},${f1(P[1])})${Math.abs(dr) > Math.abs(dc) ? ' scale(-1,1)' : ''}`;
  }
  const nb = (p) => [[1, 0], [-1, 0], [0, 1], [0, -1]].map(([x, y]) => [p[0] + x, p[1] + y]).filter((q) => a.set.has(q.join(',')));
  a.f += a.speed * dt;
  if (a.f >= 1) {
    if (a.t === 'person' && Math.random() < .12) { a.f = 1 - rnd(.5, 2) * a.speed; }
    else { const opts = nb(a.to); let next = opts.filter((q) => !a.prev || q[0] !== a.prev[0] || q[1] !== a.prev[1]); if (!next.length) next = opts; a.prev = a.from; a.from = a.to; a.to = next.length ? pick(next) : a.to; a.f = next.length ? 0 : 1; }
  }
  const f = Math.max(0, Math.min(1, a.f)), dc = a.to[0] - a.from[0], dr = a.to[1] - a.from[1];
  let c = a.from[0] + dc * f + .5, r = a.from[1] + dr * f + .5;
  if (dc) r += a.side * (dc > 0 ? 1 : -1); else if (dr) c -= a.side * (dr > 0 ? 1 : -1);
  const P = Pt(c, r, 0);
  return `translate(${f1(P[0])},${f1(P[1])})${a.t === 'car' && dr ? ' scale(-1,1)' : ''}${a.t === 'person' && (dc < 0 || dr > 0) ? ' scale(-1,1)' : ''}`;
}
let running = false, last = 0;
function tick(now) {
  const svgs = document.querySelectorAll('svg.citysvg[data-cid]');
  if (!svgs.length) { running = false; return; }
  const dt = Math.min(.05, (now - (last || now)) / 1000); last = now;
  const done = new Map();
  svgs.forEach((svg) => {
    const city = REG.get(+svg.dataset.cid); if (!city) return;
    let tr = done.get(city);
    if (!tr) { const st = stateOf(city); tr = st.agents.map((a) => [a, stepAgent(a, dt, now, city)]); done.set(city, tr); }
    if (svg.__key !== STATE.get(city).key) {
      svg.__key = STATE.get(city).key;
      const lay = (a) => (a.t === 'sea' ? '.seaL' : a.t === 'plane' || a.t === 'jet' ? '.sky' : '.mov');
      ['.seaL', '.mov', '.sky'].forEach((s) => { const g = svg.querySelector(s); if (g) g.innerHTML = ''; });
      svg.__els = tr.map(([a]) => { const g = document.createElementNS('http://www.w3.org/2000/svg', 'g'); g.innerHTML = sprite(a); const L = svg.querySelector(lay(a)); if (L) L.appendChild(g); return g; });
    }
    tr.forEach(([a, t], j) => { const g = svg.__els[j]; if (!g) return; g.setAttribute('transform', t); if (a.op != null) g.setAttribute('opacity', a.op); });
  });
  requestAnimationFrame(tick);
}
C.liveAll = function () { if (!running && typeof requestAnimationFrame !== 'undefined') { running = true; last = 0; requestAnimationFrame(tick); } };

// Animation styles (from Island Wonder), kept to the city pictures only.
if (typeof document !== 'undefined' && !document.getElementById('iso-css')) {
  const st = document.createElement('style'); st.id = 'iso-css'; st.textContent = ISO_CSS; document.head.appendChild(st);
}

})(typeof window !== 'undefined' ? window : globalThis);
