/* Tierra contra tierra: granos de arena y polvo mientras giran los engranajes.
   Solo se dibuja durante el giro; no aparece en las imágenes guardadas ni con movimiento reducido. */
(function(){
const TAU=Math.PI*2, SAND=['#d9c08d','#b8935a','#8d6a3f','#6b5138','#efe0b8','#4a3a2b'], MAX=560;
let cv, x, parts=[], raf=0, t0=0, dur=0, last=0, geo=null, k=1, z=1, ox=0, oy=0, puff=null, amt=1;
const R=(a,b)=>a+Math.random()*(b-a);
function sprite(){ const c=document.createElement('canvas'); c.width=c.height=64; const g=c.getContext('2d'), r=g.createRadialGradient(32,32,2,32,32,31); r.addColorStop(0,'rgba(214,182,128,.85)'); r.addColorStop(.5,'rgba(178,146,98,.4)'); r.addColorStop(1,'rgba(140,112,76,0)'); g.fillStyle=r; g.fillRect(0,0,64,64); return c; }
function fit(){ const art=document.getElementById('art'), svg=document.getElementById('svgBig'); if(!cv){ cv=document.createElement('canvas'); cv.id='dust'; cv.setAttribute('aria-hidden','true'); art.appendChild(cv); x=cv.getContext('2d'); puff=sprite(); }
  const a=art.getBoundingClientRect(), b=svg.getBoundingClientRect(), d=Math.min(2,devicePixelRatio||1), w=Math.round(a.width*d), h=Math.round(a.height*d); if(!w||!b.width) return false;
  if(cv.width!==w||cv.height!==h){ cv.width=w; cv.height=h; } k=b.width/770*d; z=Math.max(1,Math.min(2.3,.95/(b.width/770))); ox=(b.left-a.left)*d; oy=(b.top-a.top)*d; return true; }
function grain(px,py,vx,vy,big){ if(parts.length>=MAX) return; parts.push({s:0,x:px,y:py,vx,vy,r:(big?R(3.4,5.6):R(1.5,3.1))*z,c:SAND[Math.random()*SAND.length|0],a:R(0,TAU),w:R(-9,9),l:R(.55,1.25),t:0}); }
function cloud(px,py,vx,vy,r){ if(parts.length>=MAX) return; parts.push({s:1,x:px,y:py,vx,vy,r:r*(.55+.45*z),a:R(0,TAU),l:R(.7,1.5),t:0}); }
function at(g,deg,r){ const a=(deg-90)*Math.PI/180; return [g.x+Math.cos(a)*(r||g.r),g.y+Math.sin(a)*(r||g.r),Math.cos(a),Math.sin(a)]; }
/* polvo asentado que se suelta al arrancar */
function burst(){ geo.gears.forEach(g=>{ const n=Math.round(g.r/4.2*amt); for(let i=0;i<n;i++){ const [px,py,cx,cy]=at(g,R(0,360),g.r-R(0,16)); grain(px,py,cx*R(10,70),cy*R(10,60)-R(0,40),Math.random()<.12); if(i%2===0) cloud(px,py,cx*R(6,26),cy*R(6,26)-8,R(14,30)); } }); }
/* molienda donde se tocan los dientes */
function grind(v,dt){ geo.mesh.forEach(m=>{ let n=v*amt*130*dt; while(n>0){ if(n<1&&Math.random()>n) break; n--; const s=Math.random()<.5?-1:1; grain(m.x+R(-9,9),m.y+R(-9,9),m.tx*s*R(20,150)+R(-40,40),m.ty*s*R(20,150)-R(10,110),Math.random()<.14); if(Math.random()<.34) cloud(m.x+R(-10,10),m.y+R(-10,10),R(-22,22),R(-34,-4),R(16,34)); } });
  geo.gears.forEach(g=>{ if(Math.random()<v*amt*24*dt){ const [px,py,cx,cy]=at(g,R(95,265)); grain(px,py,cx*R(0,40),R(0,30)); } }); }
function frame(now){ const dt=Math.min(.04,(now-last)/1000||.016); last=now; const p=(now-t0)/1000/dur;
  if(p<1&&!document.hidden) grind(Math.pow(1-p,1.4)*(p<.08?p/.08:1),dt);
  x.setTransform(1,0,0,1,0,0); x.clearRect(0,0,cv.width,cv.height); const keep=[];
  for(const q of parts){ q.t+=dt; if(q.t>=q.l) continue; const u=q.t/q.l; q.x+=q.vx*dt; q.y+=q.vy*dt;
    if(q.s){ q.vx*=1-1.6*dt; q.vy*=1-1.6*dt; const r=q.r*(1+1.5*u); x.setTransform(k,0,0,k,ox+q.x*k,oy+q.y*k); x.globalAlpha=(u<.15?u/.15:1-(u-.15)/.85)*.8; x.drawImage(puff,-r,-r,2*r,2*r); }
    else { q.vy+=430*dt; q.a+=q.w*dt; const c=Math.cos(q.a)*k, s=Math.sin(q.a)*k; x.setTransform(c,s,-s,c,ox+q.x*k,oy+q.y*k); x.globalAlpha=u>.7?(1-u)/.3:1; x.fillStyle=q.c; x.fillRect(-q.r/2,-q.r/2,q.r,q.r*.8); }
    keep.push(q); }
  parts=keep; x.globalAlpha=1; if(p<1||parts.length) raf=requestAnimationFrame(frame); else { raf=0; x.setTransform(1,0,0,1,0,0); x.clearRect(0,0,cv.width,cv.height); } }
/* geo: {gears:[{x,y,r}], mesh:[{x,y,tx,ty}]} en unidades del SVG */
window.gearDust=function(g,seconds,power){ if(document.hidden||matchMedia('(prefers-reduced-motion: reduce)').matches) return; geo=g; if(!fit()) return; dur=seconds; amt=power; t0=last=performance.now(); burst(); if(!raf) raf=requestAnimationFrame(frame);
  const s=document.getElementById('svgBig'); if(s.animate){ const kf=[]; for(let i=0;i<14;i++){ const f=1-i/14; kf.push({transform:`translate(${R(-1,1)*1.7*f}px,${R(-1,1)*1.7*f}px)`}); } kf.push({transform:'none'}); s.animate(kf,{duration:seconds*850,easing:'linear'}); } };
addEventListener('resize',()=>{ if(raf) fit(); });
})();
