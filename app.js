(() => {
'use strict';
const $ = s => document.querySelector(s);
const mod = (a,n) => ((a%n)+n)%n;

/* ---------- Cálculo del calendario ---------- */
function jdn(y,m,d){ const a=Math.floor((14-m)/12), yy=y+4800-a, mm=m+12*a-3;
  return d+Math.floor((153*mm+2)/5)+365*yy+Math.floor(yy/4)-Math.floor(yy/100)+Math.floor(yy/400)-32045; }
const ANCHOR = jdn(1991,1,20);          // 6 Océlotl
function compute(y,m,d){
  const J = jdn(y,m,d), dd = J-ANCHOR;
  const num = mod(5+dd,13)+1, sign = mod(13+dd,20);
  const tStartSign = mod(sign-(num-1),20);
  const trecenaSigns = Array.from({length:13},(_,i)=>mod(tStartSign+i,20));
  const yStart = (m>2 || (m===2 && d>=12)) ? y : y-1;
  const pos = J - jdn(yStart,2,12);
  let vIdx, vDay, nemo=false, leap=false;
  if (pos<360){ vIdx=Math.floor(pos/20); vDay=pos%20+1; } else { nemo=true; vIdx=18; vDay=pos-359; leap = vDay===6; }
  const yNum = mod(yStart-1990+3,13)+1, yK = mod(yStart-1990,4), ySign = YEAR_SIGNS[yK];
  let cyc=0; for(let k=0;k<52;k++){ if(k%13===yNum-1 && k%4===yK){ cyc=k+1; break; } }
  return {y,m,d,num,sign,tStartSign,trecenaSigns,tDay:num,vIdx,vDay,nemo,leap,pos,yStart,yNum,ySign,cyc};
}
const addDays = (o,n) => { const t=new Date(Date.UTC(o.y,o.m-1,o.d+n)); return {y:t.getUTCFullYear(),m:t.getUTCMonth()+1,d:t.getUTCDate()}; };
const fromInput = v => { const p=v.split('-').map(Number); return p.length===3&&p.every(Number.isFinite)?{y:p[0],m:p[1],d:p[2]}:null; };
const toInput = o => `${String(o.y).padStart(4,'0')}-${String(o.m).padStart(2,'0')}-${String(o.d).padStart(2,'0')}`;
const todayObj = () => { const t=new Date(); return {y:t.getFullYear(),m:t.getMonth()+1,d:t.getDate()}; };
const same = (a,b)=>a.y===b.y&&a.m===b.m&&a.d===b.d;

/* ---------- Estado ---------- */
let lang=['es','en','nah'].includes(KEEP.start('lang'))?KEEP.start('lang'):'es', cur=todayObj(), follow=true, birthday=null;
let angBig=0, angTre=0, angVei=0;

/* ---------- Textos ---------- */
const MONTHS_NAH = ['','1','2','3','4','5','6','7','8','9','10','11','12'];
function fmtDate(o){
  const dt=new Date(Date.UTC(o.y,o.m-1,o.d)); if(o.y<100) dt.setUTCFullYear(o.y);
  if(lang==='nah') return `${o.d} · ${o.m} · ${o.y}`;
  const L=window.__L; let loc = L?L.c:(lang==='es'?'es-MX':'en-US'), s;
  try{ s = new Intl.DateTimeFormat(loc,{day:'numeric',month:'long',year:'numeric',timeZone:'UTC'}).format(dt); }catch(e){ s = new Intl.DateTimeFormat('en-US',{day:'numeric',month:'long',year:'numeric',timeZone:'UTC'}).format(dt); }
  return L?cap(s):tc(s);
}
const meanOf = S => (window.__L&&window.__L.m&&window.__L.m[S.id])||S.ten;
const cap = s => s.charAt(0).toUpperCase()+s.slice(1);
function names(c){
  const S=SIGNS[c.sign], n=c.num, ys=SIGNS[c.ySign], ts=SIGNS[c.tStartSign], v=c.nemo?NEMONTEMI:VEINTENAS[c.vIdx];
  const heading = lang==='nah' ? `${n} ${S.nah}` : `${n} ${S.es}`;
  const heading_es = `${n} ${S.es}`;
  const nahWord = `${NUM_NAH[n]} ${S.nah.toLowerCase()}`;
  let line2, line3;
  if(lang==='es'){ line2=`${NUM_ES[n]} ${cap(S.tes)}`; line3=`en náhuatl, ${nahWord}`; }
  else if(lang==='en'){ const L=window.__L; if(L){ line2=`${n} ${cap(meanOf(S))}`; line3=`${(L.u&&L.u.inNah)||'In Nahuatl,'} ${nahWord}`; } else { line2=`${NUM_EN[n]} ${cap(S.ten)}`; line3=`in Nahuatl, ${nahWord}`; } }
  else { line2=cap(nahWord); line3=`${NUM_ES[n]} ${cap(S.tes)} · ${NUM_EN[n]} ${cap(S.ten)}`; }
  const desc = lang==='es'?S.art_es:lang==='en'?S.art_en:`${S.nah}.`;
  const trecena = lang==='nah' ? `Se ${ts.nah}` : `1 ${ts.es}`;
  const yearName = lang==='nah' ? `${c.yNum} ${ys.nah}` : `${c.yNum} ${ys.es}`;
  const vName = v.n;
  const vGloss = lang==='es'?v.es:lang==='en'?v.en:'';
  let detail, meta, trLineT;
  const vday = c.leap ? (lang==='es'?'día bisiesto':lang==='en'?'leap day':'sa se tonali') : c.vDay;
  if(lang==='es'){
    detail = c.nemo ? `${c.leap?'día bisiesto de los':'día '+c.vDay+' de los'} ${vName} (${vGloss}) · año ${yearName}` :
      `día ${c.vDay} de la veintena ${vName} (${vGloss}) · año ${yearName}`;
    meta = `Trecena ${trecena}  ·  Año ${yearName}  ·  ${c.nemo?'Nemontemi':'Veintena de '+vName}`;
  } else if(lang==='en'){
    detail = c.nemo ? `${c.leap?'leap day of the':'day '+c.vDay+' of the'} ${vName} (${vGloss}) · year ${yearName}` :
      `day ${c.vDay} of the veintena ${vName} (${vGloss}) · year ${yearName}`;
    meta = `Trecena ${trecena}  ·  Year ${yearName}  ·  ${c.nemo?'Nemontemi':'Veintena of '+vName}`;
  } else {
    detail = c.nemo ? `${c.leap?'sa se tonali':'tonali '+c.vDay} · ${vName} · xiuitl ${yearName}` : `tonali ${c.vDay} · ${vName} · xiuitl ${yearName}`;
    meta = `Trec. ${trecena}  ·  Xiuitl ${yearName}  ·  ${vName}`;
  }
  const dir = DIRS[c.sign%4];
  const dirTxt = lang==='nah'?dir.nah:`${dir[lang]} (${dir.nah})`;
  const trLine = lang==='es' ? `la trecena ${trecena}, día ${c.num} de 13` : lang==='en' ? `the trecena ${trecena}, day ${c.num} of 13` : `${trecena} · ${c.num} / 13`;
  detail=tc(detail); trLineT=tc(trLine); line3=window.__L?line3:tc(line3); line2=tc(line2);
  return {heading,heading_es,line2,line3,desc,trecena,yearName,vName,vGloss,detail,meta,dirTxt,trLine:trLineT,god:S.god,vday:tc(String(vday)),yearSign:ys};
}

/* ---------- SVG helpers ---------- */
const NS='http://www.w3.org/2000/svg';
const el=(t,a={},p)=>{const e=document.createElementNS(NS,t);for(const k in a)e.setAttribute(k,a[k]);if(p)p.appendChild(e);return e;};
const polar=(cx,cy,r,deg)=>{const a=(deg-90)*Math.PI/180;return [cx+r*Math.cos(a),cy+r*Math.sin(a)];};
function sector(cx,cy,r0,r1,a0,a1){
  const [x0,y0]=polar(cx,cy,r1,a0),[x1,y1]=polar(cx,cy,r1,a1),[x2,y2]=polar(cx,cy,r0,a1),[x3,y3]=polar(cx,cy,r0,a0);
  const lg=(a1-a0)>180?1:0;
  return `M${x0},${y0}A${r1},${r1} 0 ${lg} 1 ${x1},${y1}L${x2},${y2}A${r0},${r0} 0 ${lg} 0 ${x3},${y3}Z`;
}
// Puntos y barras como imagen: el modo oscuro forzado de Samsung Internet vuelve rosas las formas rojas
// Dots and bars as images: Samsung Internet's forced dark mode turns red shapes pink
function dotsRow(parent,n,cx,cy,r,gap){
  // Sistema de barras y puntos: punto = 1, barra = 5. cy es el borde superior del bloque.
  const bars=Math.floor(n/5), dots=n%5, bw=gap*3+2*r, bh=r*1.7, bgap=r*.7;
  let y=cy;
  if(dots){ const w=(dots-1)*gap; for(let i=0;i<dots;i++) el('image',{href:'img/num-dot.png',x:cx-w/2+i*gap-r*1.1,y:y-r*.1,width:r*2.2,height:r*2.2},parent); y+=2*r+bgap; }
  for(let k=0;k<bars;k++){ el('image',{href:'img/num-bar.png',x:cx-bw/2-r*.1,y:y-r*.1,width:bw+r*.2,height:bh+r*.2,preserveAspectRatio:'none'},parent); y+=bh+bgap*.8; }
}
function numeralHTML(n){
  const bars=Math.floor(n/5), dots=n%5;
  return (dots?`<div class="nm-dots">${'<img src="img/card-dot.png" alt="">'.repeat(dots)}</div>`:'')+'<div class="nm-bars">'+'<img src="img/card-bar.png" alt="">'.repeat(bars)+'</div>';
}

/* ---------- Engranajes ---------- */
const BX=350, BY=470, RB=300, TIP=9, ROOT=14, PITCH=2*Math.PI*RB/40;
const gearR = N => N*PITCH/(2*Math.PI);
const R_TRE=gearR(13), R_VEI=gearR(19);
const PHI_TRE=324, PHI_VEI=144;           // direcciones (grados, en sentido horario desde arriba) del centro grande al pequeño
const gc = (R,phi)=>{ const a=phi*Math.PI/180; return [BX+(RB+R)*Math.sin(a), BY-(RB+R)*Math.cos(a)]; };
const [TX,TY]=gc(R_TRE,PHI_TRE), [VX,VY]=gc(R_VEI,PHI_VEI);
function gearD(cx,cy,N,R,delta){
  const step=360/N, rt=R-ROOT, tp=R+TIP; let d='';
  for(let i=0;i<N;i++){
    const a=delta+i*step, nx=delta+(i+1)*step;
    const p=(r,ang)=>polar(cx,cy,r,ang).map(v=>v.toFixed(2)).join(',');
    d+=(i?'L':'M')+p(rt,a-.31*step)+'L'+p(tp,a-.17*step)+'L'+p(tp,a+.17*step)+'L'+p(rt,a+.31*step)+`A${rt},${rt} 0 0 1 `+p(rt,nx-.31*step);
  }
  return d+'Z';
}
const big=$('#svgBig'); let bigRot, centerG;
function buildBig(){
  big.innerHTML='';
  const defs=el('defs',{},big);
  const g1=el('radialGradient',{id:'gdisc',cx:'50%',cy:'50%',r:'50%'},defs);
  el('stop',{offset:'0','stop-color':'#3a2c20'},g1); el('stop',{offset:'1','stop-color':'#1e1610'},g1);
  const g2=el('linearGradient',{id:'ggold',x1:'0',y1:'0',x2:'1',y2:'1'},defs);
  el('stop',{offset:'0','stop-color':'#ffe09a'},g2); el('stop',{offset:'.5','stop-color':'#dda63f'},g2); el('stop',{offset:'1','stop-color':'#b57d2b'},g2);
  const g3=el('radialGradient',{id:'gdisc2',cx:'50%',cy:'50%',r:'50%'},defs);
  el('stop',{offset:'0','stop-color':'#46331f'},g3); el('stop',{offset:'1','stop-color':'#221810'},g3);
  const pt=el('pattern',{id:'stone',patternUnits:'userSpaceOnUse',width:256,height:256},defs);
  el('image',{href:'img/stone.png',x:0,y:0,width:256,height:256},pt);
  // humo negro: separa los engranajes de la ilustración / black smoke buffer behind the gears
  el('image',{href:'img/gear-smoke.png',x:-90,y:-90,width:950,height:1190,class:'gear-smoke','pointer-events':'none'},big);
  const gs=el('radialGradient',{id:'gshade',cx:'50%',cy:'50%',r:'50%'},defs);
  el('stop',{offset:'.9','stop-color':'#000','stop-opacity':'.75'},gs); el('stop',{offset:'1','stop-color':'#000','stop-opacity':'0'},gs);
  // engranajes pequeños (detrás del grande)
  wTre=buildSmallGear(TX,TY,13,R_TRE,PHI_TRE,0,Array.from({length:13},(_,i)=>i+1),44,64);
  wVei=buildSmallGear(VX,VY,19,R_VEI,PHI_VEI,180,[...Array.from({length:18},(_,i)=>i+1),'N'],84,106);
  // engranaje grande
  el('circle',{cx:BX,cy:BY,r:RB+26,fill:'url(#gshade)','pointer-events':'none'},big);
  bigRot=el('g',{id:'bigRot',style:`transform-box:view-box;transform-origin:${BX}px ${BY}px`},big);
  el('path',{d:gearD(BX,BY,40,RB,0),fill:'url(#gdisc)',stroke:'url(#ggold)','stroke-width':4.5,'stroke-linejoin':'round'},bigRot);
  el('path',{d:gearD(BX,BY,40,RB,0),fill:'url(#stone)',class:'stone-ov','pointer-events':'none'},bigRot);
  el('circle',{cx:BX+.9,cy:BY+1.1,r:RB-ROOT-8,fill:'none',stroke:'rgba(255,236,200,.22)','stroke-width':1.5},bigRot);
  el('circle',{cx:BX,cy:BY,r:RB-ROOT-8,fill:'none',stroke:'#4a3114','stroke-width':1.8},bigRot);
  for(let i=0;i<120;i++){ const [x0,y0]=polar(BX,BY,i%6===0?262:267,i*3),[x1,y1]=polar(BX,BY,i%6===0?278:274,i*3); el('line',{x1:x0,y1:y0,x2:x1,y2:y1,stroke:'#8a6428','stroke-width':i%6===0?1.6:.8},bigRot); }
  SIGNS.forEach((S,i)=>{
    const a=i*18, [x,y]=polar(BX,BY,220,a);
    const g=el('g',{transform:`translate(${x},${y}) rotate(${a})`,class:'tile','data-sign':i,tabindex:0,role:'button','aria-label':`${S.es}`},bigRot);
    el('rect',{x:-31,y:-31,width:62,height:62,rx:6,fill:'#f0e1c4',opacity:0},g);
    el('image',{href:`img/${S.id}.png`,x:-29,y:-29,width:58,height:58},g);
    const t=el('title',{},g);t.textContent=S.es;
    g.addEventListener('click',()=>jumpToSign(i));
    g.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();jumpToSign(i);}});
  });
  el('circle',{cx:BX,cy:BY,r:140,fill:'#120c09',stroke:'url(#ggold)','stroke-width':2.5},big);
  // Centros oscuros como imagen: el modo oscuro forzado de Samsung Internet aclara las formas SVG, no las imágenes
  // Dark centers as an image: Samsung Internet's forced dark mode lightens SVG shapes, not images
  el('image',{href:'img/gear-hubs.png',x:-90,y:-90,width:950,height:1190,'pointer-events':'none'},big);
  big.append(wTre.mid,wVei.mid);
  el('circle',{cx:BX,cy:BY,r:132,fill:'none',stroke:'#6b4a21','stroke-width':1,'stroke-dasharray':'2 5'},big);
  el('rect',{x:BX-35,y:BY-220-35,width:70,height:70,rx:8,fill:'none',stroke:'#f2c76b','stroke-width':3,class:'pointer-frame'},big);
  el('path',{d:`M${BX-13},${BY-334} L${BX+13},${BY-334} L${BX},${BY-314} Z`,fill:'#f2c76b'},big);
  el('circle',{cx:BX,cy:BY,r:6,fill:'none'},big);
  centerG=el('g',{id:'center'},big);
}
function buildSmallGear(cx,cy,N,R,phi,beta,labels,rHub,rLab){
  const step=360/N;
  const delta=mod(phi+180-step/2-beta,step);
  const rot=el('g',{style:`transform-box:view-box;transform-origin:${cx}px ${cy}px`},big);
  el('path',{d:gearD(cx,cy,N,R,delta),fill:'url(#gdisc2)',stroke:'url(#ggold)','stroke-width':4,'stroke-linejoin':'round'},rot);
  el('path',{d:gearD(cx,cy,N,R,delta),fill:'url(#stone)',class:'stone-ov','pointer-events':'none'},rot);
  el('circle',{cx:cx+.8,cy:cy+1,r:R-ROOT-6,fill:'none',stroke:'rgba(255,236,200,.22)','stroke-width':1.2},rot);
  el('circle',{cx,cy,r:R-ROOT-6,fill:'none',stroke:'#4a3114','stroke-width':1.5},rot);
  for(let i=0;i<N;i++){ const [x0,y0]=polar(cx,cy,rHub+4,-i*step+step/2),[x1,y1]=polar(cx,cy,R-ROOT-6,-i*step+step/2); el('line',{x1:x0,y1:y0,x2:x1,y2:y1,stroke:'#6b4a21','stroke-width':.9},rot); }
  labels.forEach((lb,i)=>{ const [x,y]=polar(cx,cy,rLab,-i*step); const t=el('text',{x,y:y+5.5,'text-anchor':'middle',class:'stext rim',transform:`rotate(${-i*step-beta},${x},${y})`},rot); t.textContent=lb; });
  el('circle',{cx,cy,r:rHub,fill:'#120c09',stroke:'url(#ggold)','stroke-width':2},big);
  el('path',{d:sector(cx,cy,rHub+6,R-ROOT-8,beta-step/2+1,beta+step/2-1),fill:'rgba(242,199,107,.10)',stroke:'#f2c76b','stroke-width':1.6},big);
  const [px,py]=polar(cx,cy,R+TIP+3,beta),[ax,ay]=polar(cx,cy,R+TIP+22,beta-4.5),[bx,by]=polar(cx,cy,R+TIP+22,beta+4.5);
  el('path',{d:`M${ax},${ay} L${bx},${by} L${px},${py} Z`,fill:'#f2c76b'},big);
  const mid=el('g',{class:'smid'},big);
  return {rot,mid,cx,cy,step,beta};
}
function renderCenter(c,nm){
  centerG.innerHTML='';
  const S=SIGNS[c.sign];
  el('image',{href:`img/${S.id}.png`,x:BX-61,y:BY-116,width:122,height:122},centerG);
  numeral(centerG,c.num,BX,BY+58,9.5,23);
}
// Numeral centrado en (cx,cy): puntos = 1, barras = 5
function numeral(p,n,cx,cy,r,gap){ const bars=Math.floor(n/5), dots=n%5, bh=r*1.7, bg=r*.7; const h=(dots?2*r+(bars?bg:0):0)+(bars?bars*bh+(bars-1)*bg*.8:0); dotsRow(p,n,cx,cy-h/2,r,gap); }
let wTre, wVei;
function buildSmalls(){}
function rotateTo(prev,target){ return prev+mod(target-prev+180,360)-180; }


/* ---------- Cielo: sol, luna y Venus ---------- */
const SKYT={
 es:{title:'El cielo de este día',sub:'Los mexicas y los mayas observaban el Sol, la Luna y Venus para marcar el tiempo. Aquí se calculan para la fecha elegida (valores aproximados).',
  sun:'Sol',moon:'Luna',venus:'Venus',sunGod:'Tonatiuh · maya: K’inich Ajaw',moonGod:'Metztli · maya: Ix Chel',
  venGodM:'Estrella de la mañana: Quetzalcóatl · maya: Chak Ek’',venGodE:'Estrella de la tarde: Xólotl · maya: Chak Ek’',
  next:'Próximo',days:d=>d===0?'hoy':d===1?'en 1 día':`en ${d} días`,
  ev:{eq1:'equinoccio de primavera',zen1:'paso del Sol por el cenit en Tenochtitlan',sol1:'solsticio de verano',zen2:'paso del Sol por el cenit en Tenochtitlan',eq2:'equinoccio de otoño',sol2:'solsticio de invierno'},
  ph:['Luna nueva','Luna creciente','Cuarto creciente','Gibosa creciente','Luna llena','Gibosa menguante','Cuarto menguante','Menguante'],
  lit:p=>`${p}% iluminada`,
  vm:'Estrella de la mañana',ve:'Estrella de la tarde',vi:'Casi invisible (cerca del Sol)',vday:(d,t)=>`día ${d} de ${t}`},
 en:{title:'The sky today',sub:'The Mexica and the Maya watched the Sun, Moon and Venus to mark time. These are calculated for the chosen date (approximate values).',
  sun:'Sun',moon:'Moon',venus:'Venus',sunGod:'Tonatiuh · Maya: K’inich Ajaw',moonGod:'Metztli · Maya: Ix Chel',
  venGodM:'Morning star: Quetzalcoatl · Maya: Chak Ek’',venGodE:'Evening star: Xolotl · Maya: Chak Ek’',
  next:'Next',days:d=>d===0?'today':d===1?'in 1 day':`in ${d} days`,
  ev:{eq1:'spring equinox',zen1:'Sun overhead at Tenochtitlan',sol1:'summer solstice',zen2:'Sun overhead at Tenochtitlan',eq2:'autumn equinox',sol2:'winter solstice'},
  ph:['New Moon','Waxing crescent','First quarter','Waxing gibbous','Full Moon','Waning gibbous','Last quarter','Waning crescent'],
  lit:p=>`${p}% lit`,
  vm:'Morning star',ve:'Evening star',vi:'Nearly invisible (near the Sun)',vday:(d,t)=>`day ${d} of ${t}`},
 nah:{}
};
tcAll(SKYT.es,['sub']); tcAll(SKYT.en,['sub']);
SKYT.nah={...SKYT.es,title:'Ilhuikatl ohuan Tonati',sun:'Tonatiuh',moon:'Metztli',venus:'Citlalpol',
  sub:'Mexicas huan mayas quitaitayah tonatiuh, metztli huan citlalpol para quimatizqueh tonali. Nikan moixmati inon tonali (aproximado).'};
SKYT.nah.sub='Mexicah huan Mayah quitayah Tonatiuh, Metztli huan Citlalpol para quimatizqueh in tonali. Nikan tlamatilo in tonali (aproximado).';
function jdn(y,m,d){ return Math.floor(Date.UTC(y,m-1,d)/86400000)+2440588; }
function moonInfo(o){
  const SYN=29.530588853, jd=jdn(o.y,o.m,o.d)+0.5; // mediodía UTC
  let f=((jd-2451550.1)/SYN)%1; if(f<0)f+=1;
  const k=Math.cos(2*Math.PI*f), lit=Math.round((1-k)/2*100);
  return {f,k,lit,idx:Math.floor(((f*8)+0.5))%8};
}
function moonSVG(f,k){
  const R=34, rows=[]; let L=[],Rr=[];
  for(let i=0;i<=40;i++){ const y=-R+2*R*i/40, w=Math.sqrt(Math.max(0,R*R-y*y)); const xt=k*w;
    if(f<0.5){ L.push([xt,y]); Rr.push([w,y]); } else { L.push([-w,y]); Rr.push([-xt,y]); } }
  const pts=[...L,...Rr.reverse()].map(p=>p[0].toFixed(1)+','+p[1].toFixed(1)).join(' ');
  return `<circle r="${R}" fill="#16233f" stroke="#cfe3ee" stroke-width="2"/><polygon points="${pts}" fill="#eaf3f6"/><circle r="${R+7}" fill="none" stroke="#7fc8d0" stroke-width="1.5" stroke-dasharray="3 4"/>`;
}
function sunInfo(o){
  const doy=(Date.UTC(o.y,o.m-1,o.d)-Date.UTC(o.y,0,0))/86400000;
  const ev=[['eq1',3,20],['zen1',5,23],['sol1',6,21],['zen2',7,20],['eq2',9,22],['sol2',12,21]];
  const cand=[]; for(const yy of [o.y,o.y+1]) for(const [k,m,d] of ev) cand.push({k,t:Math.round((Date.UTC(yy,m-1,d)-Date.UTC(o.y,o.m-1,o.d))/86400000)});
  const nx=cand.filter(c=>c.t>=0).sort((a,b)=>a.t-b.t)[0];
  const j=(Date.UTC(o.y,o.m-1,o.d)-Date.UTC(o.y,5,21))/86400000, ang=((j/365.25)*360%360+360)%360;
  return {ang,nx};
}
function sunSVG(ang){
  let s='';
  for(let i=0;i<16;i++){ const a=i*22.5, long=i%2===0, r0=22, r1=long?40:33;
    const [x0,y0]=polar(0,0,r0,a-7),[x1,y1]=polar(0,0,r0,a+7),[x2,y2]=polar(0,0,r1,a);
    s+=`<polygon points="${x0},${y0} ${x2},${y2} ${x1},${y1}" fill="${long?'#f2c76b':'#e08a2e'}" stroke="#5a3410" stroke-width="1"/>`; }
  s+=`<circle r="21" fill="#f2c76b" stroke="#5a3410" stroke-width="1.5"/><circle r="13" fill="none" stroke="#5a3410" stroke-width="1.5"/><circle r="4" fill="#d63a2a"/>`;
  s+=`<circle r="50" fill="none" stroke="#6b4a21" stroke-width="1.2"/>`;
  for(const a of [0,93,180,270]){ const [x0,y0]=polar(0,0,46,a),[x1,y1]=polar(0,0,54,a); s+=`<line x1="${x0}" y1="${y0}" x2="${x1}" y2="${y1}" stroke="#f2c76b" stroke-width="2.2"/>`; }
  const [mx,my]=polar(0,0,50,ang); s+=`<circle cx="${mx}" cy="${my}" r="5.5" fill="#d63a2a" stroke="#fff3d6" stroke-width="1.5"/>`;
  return s;
}
function venusInfo(o){
  const SYN=583.92, t=((jdn(o.y,o.m,o.d)-jdn(2020,6,3))%SYN+SYN)%SYN; // 0 = conjunción inferior
  let st; if(t<8||t>SYN-0.5) st='i'; else if(t<271) st='m'; else if(t<321) st='i'; else st='e';
  return {t,st,day:Math.floor(t)+1};
}
function venusSVG(t,st){
  const SYN=583.92, segs=[[0,8,'#3a3f55'],[8,271,'#e8a23d'],[271,321,'#3a3f55'],[321,SYN,'#6f5bd0']];
  let s=''; for(const [a,b,c] of segs){ const A=a/SYN*360,B=b/SYN*360; s+=`<path d="${sector(0,0,41,50,A,B)}" fill="${c}" stroke="#120c09" stroke-width=".8"/>`; }
  const pts=[]; for(let i=0;i<16;i++){ const a=i*22.5, r=i%4===0?33:(i%2===0?17:11); pts.push(polar(0,0,r,a).join(',')); }
  s+=`<polygon points="${pts.join(' ')}" fill="${st==='e'?'#b9a8ff':st==='m'?'#ffd98a':'#8a90a8'}" stroke="#2a1a10" stroke-width="1.3" stroke-linejoin="round"/><circle r="6" fill="#d63a2a" stroke="#2a1a10" stroke-width="1"/>`;
  const [mx,my]=polar(0,0,45.5,t/SYN*360); s+=`<circle cx="${mx}" cy="${my}" r="5" fill="#fff3d6" stroke="#d63a2a" stroke-width="2"/>`;
  return s;
}
function renderSky(){
  const g=$('#skyGrid'); if(!g) return; const T=SKYT[lang]||SKYT.es, o=cur;
  $('#skyTitle').textContent=T.title; $('#skySub').textContent=T.sub;
  const m=moonInfo(o), su=sunInfo(o), v=venusInfo(o);
  const vTxt=v.st==='m'?T.vm:v.st==='e'?T.ve:T.vi, vGod=v.st==='e'?T.venGodE:v.st==='m'?T.venGodM:T.venGodM.split(':')[0]+'…';
  const card=(cls,tile,svg,title,god,l1,l2)=>`<article class="skycard ${cls}"><div class="skyicon"><svg viewBox="-60 -60 120 120" aria-hidden="true">${svg}</svg><img class="skytile" src="img/${tile}.png" alt=""></div><div class="skytxt"><h3>${title}</h3><p class="god">${god}</p><p class="l1">${l1}</p><p class="l2">${l2}</p></div></article>`;
  g.innerHTML=
    card('sun','ollin',sunSVG(su.ang),T.sun,T.sunGod,`${T.next}: ${T.ev[su.nx.k]}`,T.days(su.nx.t))+
    card('moon','tochtli',moonSVG(m.f,m.k),T.moon,T.moonGod,T.ph[m.idx],T.lit(m.lit))+
    card('venus','acatl',venusSVG(v.t,v.st),T.venus,vGod,vTxt,T.vday(v.day,584));
  // fila compacta para modo fondo
  const w=$('#wallSky'); if(w) w.innerHTML=
    `<svg viewBox="-60 -60 120 120">${sunSVG(su.ang)}</svg><svg viewBox="-60 -60 120 120">${moonSVG(m.f,m.k)}</svg><svg viewBox="-60 -60 120 120">${venusSVG(v.t,v.st)}</svg>`;
}

/* ---------- Render ---------- */
let first=true;
// Temas por signo del día (cae en default/Tonantzin si aún no hay imagen) / Per-day-sign themes, default (Tonantzin) fallback
const THEMES=new Set(['default','cipactli','ehecatl','calli','cuetzpalin','coatl','miquiztli','mazatl','tochtli','atl','itzcuintli','ozomahtli','malinalli','acatl','ocelotl','cuauhtli','cozcacuauhtli','ollin','tecpatl','quiahuitl','xochitl']);
let tonOn=new URLSearchParams(location.search).get('tema')==='tonantzin'||KEEP.start('ton')===true;
function themeUrl(id){ if(tonOn) id='default'; return 'img/theme/'+(THEMES.has(id)?id:'default')+'.jpg'; }
function syncTon(){ ['#themeTon','#wallTon'].forEach(q=>{ const b=$(q); if(b){ b.classList.toggle('active',tonOn); b.setAttribute('aria-pressed',String(tonOn)); } }); const w=$('#wallTon'); if(w) w.textContent=(tonOn?'✓ ':'')+'Tonantzin'; }
function toggleTon(){ tonOn=!tonOn; KEEP.set('ton',tonOn); try{ const u=new URL(location.href); tonOn?u.searchParams.set('tema','tonantzin'):u.searchParams.delete('tema'); history.replaceState(null,'',u); }catch(e){} syncTon(); render(); }
// Centro vertical del círculo en cada ilustración (fracción de la altura): ahí se acomoda la rueda grande / Circle centre per artwork
const ART_CY={default:.4778,acatl:.5009,atl:.4986,calli:.4984,cipactli:.4964,coatl:.4974,cozcacuauhtli:.5028,cuauhtli:.4948,cuetzpalin:.498,ehecatl:.4979,itzcuintli:.4969,malinalli:.5021,mazatl:.4982,miquiztli:.4972,ocelotl:.4982,ollin:.4821,ozomahtli:.5077,quiahuitl:.499,tecpatl:.5051,tochtli:.4987,xochitl:.4979};
const ART_AR=1670/941, GEAR_K=.288/(RB+TIP);   // el radio de la rueda grande cabe dentro del círculo (~0.30 del ancho)
function artCy(u){ return ART_CY[u.split('/').pop().replace('.jpg','')]||.4985; }
let themeNow='';
function applyTheme(id){ const u=themeUrl(id); if(u===themeNow) return; themeNow=u; const i=new Image(); i.onload=()=>{ if(themeNow!==u) return; const a=$('#artImg'); a.src=u; $('#art').style.setProperty('--gt',((artCy(u)-BY*GEAR_K/ART_AR)*100).toFixed(3)+'%'); }; i.src=u; }
const DUST={gears:[{x:BX,y:BY,r:RB},{x:TX,y:TY,r:R_TRE},{x:VX,y:VY,r:R_VEI}],mesh:[PHI_TRE,PHI_VEI].map(p=>{ const [mx,my]=polar(BX,BY,RB-2,p), a=p*Math.PI/180; return {x:mx,y:my,tx:Math.cos(a),ty:Math.sin(a)}; })};
function render(extraTurns=0){
  const c=compute(cur.y,cur.m,cur.d), nm=names(c), S=SIGNS[c.sign];
  applyTheme(S.id);
  document.documentElement.lang = window.__L?window.__L.c:(lang==='es'?'es-MX':lang==='en'?'en':'nah');
  // engranajes
  const tgtBig=-c.sign*18, tgtTre=wTre.beta+(c.num-1)*wTre.step, tgtVei=wVei.beta+c.vIdx*wVei.step;
  const was=[angBig,angTre,angVei];
  angBig=rotateTo(angBig,tgtBig)-extraTurns*360;
  angTre=rotateTo(angTre,tgtTre)+extraTurns*360*3;
  angVei=rotateTo(angVei,tgtVei)+extraTurns*360*2;
  const gears=[bigRot,wTre.rot,wVei.rot], turned=Math.abs(angBig-was[0])+Math.abs(angTre-was[1])+Math.abs(angVei-was[2])>.5;
  if(first){ gears.forEach(g=>g.style.transition='none'); }
  else { const d=extraTurns?'2.6s cubic-bezier(.2,.7,.1,1)':'0.9s cubic-bezier(.3,.7,.2,1)'; gears.forEach(g=>g.style.transition=`transform ${d}`); }
  bigRot.style.transform=`rotate(${angBig}deg)`; wTre.rot.style.transform=`rotate(${angTre}deg)`; wVei.rot.style.transform=`rotate(${angVei}deg)`;
  if(!first&&turned&&window.gearDust) gearDust(DUST,extraTurns?2.6:.95,extraTurns?1.25:.8);
  first=false;
  renderCenter(c,nm);
  wTre.mid.innerHTML=''; numeral(wTre.mid,c.num,TX,TY,5.6,14);
  wVei.mid.innerHTML=''; el('image',{href:`img/${SIGNS[c.ySign].id}.png`,x:VX-37,y:VY-70,width:74,height:74},wVei.mid);
  numeral(wVei.mid,c.yNum,VX,VY+38,6.4,16);
  // losa del modo fondo: trecena y veintena
  $('#wallFacts').innerHTML=wallFacts(c,nm).map(([k,v])=>`<span><b>${k}</b> ${v}</span>`).join('');
  // panel
  $('#bigName').textContent = nm.heading;
  $('#transName').textContent = lang==='nah' ? nm.line2 : (lang==='es'?`${c.num} ${S.tes}`:`${c.num} ${meanOf(S)}`);
  $('#detail').textContent = nm.detail;
  $('#gDate').textContent = fmtDate(cur);
  syncPick();
  const t=T[lang], f=t.facts;
  $('#facts').innerHTML = [
    [f.trecena, `${nm.trecena} · ${c.num}/13`],
    [f.veintena, c.nemo?`Nemontemi · ${c.leap?tc(lang==='es'?'día bisiesto':lang==='en'?'leap day':'sa se tonali'):c.vDay+'/5'}`:`${nm.vName} · ${c.vDay}/20`],
    [f.year, `${nm.yearName}`],
    [f.cycle, `${c.cyc} / 52`],
    [f.god, nm.god],
    [f.dir, nm.dirTxt]
  ].map(([k,v])=>`<div><dt>${k}</dt><dd>${v}</dd></div>`).join('');
  document.title = `${nm.heading} · ${fmtDate(cur)} · ${t.brand}`;
  // tile highlight
  big.querySelectorAll('.tile').forEach(g=>g.classList.toggle('on',+g.dataset.sign===c.sign));
  $('#today').classList.toggle('active', same(cur,todayObj()));
  drawPoster(c,nm); updateCard(c,nm);
  renderSky(); if(window.renderField) renderField();
}

/* ---------- UI textos ---------- */
function applyLang(){
  const t=T[lang];
  $('#brandName').textContent=t.brand; if(window.__navLang) __navLang(); $('#eyebrow').textContent=t.eyebrow;
  $('#h1').innerHTML=`${t.h1[0]}<em>${t.h1[1]}</em>`;
  $('#today').textContent=t.today; $('#bday').textContent=t.bday; $('#spin').textContent=t.spin;
  $('#followLbl').textContent=t.follow; $('#prev').setAttribute('aria-label',t.prev); $('#next').setAttribute('aria-label',t.next);
  $('#cardTitle').textContent=t.cardTitle; $('#wallMode').textContent=t.wallMode; $('#wallSave').textContent=t.wallSave; $('#themeTon').textContent=t.tonantzin||'Tonantzin'; syncTon(); $('#download').textContent=t.download;
  $('#bdTitle').textContent=t.bdTitle; $('#bdOk').textContent=t.bdOk; $('#bdCancel').textContent=t.bdCancel;
  const body = t.howBody || T.es.howBody;
  $('#howSum').textContent=t.how; { const ps=body.split('</p>'); const first=ps.shift()+'</p>'; const rest=ps.join('</p>').trim(); const more=(lang==='en')?'Read More':'Ver Más'; $('#howBody').innerHTML=first+(rest?`<details class="more"><summary>${more}</summary>${rest}</details>`:''); }
  document.querySelectorAll('#langSeg button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.lang==='x'?!!window.__L:(b.dataset.lang===lang&&!window.__L)));
  const xb=$('#langOther'); if(xb) xb.textContent=window.__L?window.__L.n:'🌐';
}

/* ---------- Acciones ---------- */
function setDate(o,turns=0){ cur=o; follow=same(o,todayObj())?follow:false; $('#follow').checked=follow; render(turns); }
function jumpToSign(i){ const c=compute(cur.y,cur.m,cur.d); const delta=mod(i-c.sign,20)||20; setDate(addDays(cur,delta)); }
$('#prev').onclick=()=>setDate(addDays(cur,-1));
$('#next').onclick=()=>setDate(addDays(cur,1));
$('#today').onclick=()=>{ follow=true; $('#follow').checked=true; cur=todayObj(); render(1); };
function monthList(){ if(window.__L){ try{ const f=new Intl.DateTimeFormat(window.__L.c,{month:'long',timeZone:'UTC'}); return Array.from({length:12},(_,i)=>cap(f.format(new Date(Date.UTC(2001,i,15))))); }catch(e){} } return MN[lang]||MN.es; }
const MN={es:['Enero','Febrero','Marzo','Abril','Mayo','Junio','Julio','Agosto','Septiembre','Octubre','Noviembre','Diciembre'],en:['January','February','March','April','May','June','July','August','September','October','November','December'],nah:['Enero','Febrero','Marzo','Abril','Mayo','Junio','Julio','Agosto','Septiembre','Octubre','Noviembre','Diciembre']};
function dim(y,m){ return new Date(Date.UTC(2001,m,0)).getUTCDate() + (m===2 && ((y%4===0&&y%100!==0)||y%400===0)?1:0); }
function syncPick(){
  const sd=$('#selD'), sm=$('#selM'), sy=$('#selY'); if(!sd) return;
  sm.innerHTML=monthList().map((n,i)=>`<option value="${i+1}">${n}</option>`).join(''); sm.value=cur.m;
  const n=dim(cur.y,cur.m); sd.innerHTML=Array.from({length:n},(_,i)=>`<option value="${i+1}">${i+1}</option>`).join(''); sd.value=cur.d;
  sy.value=cur.y;
}
function pickChange(){
  const y=parseInt($('#selY').value,10); const m=+$('#selM').value; if(!Number.isFinite(y)||y<1000||y>2999) return;
  const d=Math.min(+$('#selD').value, dim(y,m)); setDate({y,m,d});
}
['#selD','#selM'].forEach(s=>$(s).addEventListener('change',pickChange)); $('#selY').addEventListener('change',pickChange); $('#selY').addEventListener('keydown',e=>{ if(e.key==='Enter') pickChange(); });
$('#follow').addEventListener('change',e=>{ follow=e.target.checked; if(follow){ cur=todayObj(); render(); } });
$('#spin').onclick=()=>{ const r=Math.floor(Math.random()*3650)-1825; follow=false; $('#follow').checked=false; cur=addDays(todayObj(),r); render(2); };
const dlg=$('#bdDialog');
function fillBd(o){ const sm=$('#bdM'), sd=$('#bdD'); sm.innerHTML=monthList().map((n,i)=>`<option value="${i+1}">${n}</option>`).join(''); sm.value=o.m; const n=dim(+$('#bdY').value||o.y,o.m); sd.innerHTML=Array.from({length:n},(_,i)=>`<option value="${i+1}">${i+1}</option>`).join(''); sd.value=Math.min(o.d,n); $('#bdY').value=o.y; }
function bdRefresh(){ const y=parseInt($('#bdY').value,10)||1990, m=+$('#bdM').value, d=+$('#bdD').value; fillBd({y,m,d}); }
$('#bdM').addEventListener('change',bdRefresh); $('#bdY').addEventListener('change',bdRefresh);
$('#bday').onclick=()=>{ fillBd(birthday||{y:1990,m:1,d:1}); dlg.showModal ? dlg.showModal() : dlg.setAttribute('open',''); };
$('#bdForm').addEventListener('submit',e=>{ const v=e.submitter&&e.submitter.value; if(v==='ok'){ const y=parseInt($('#bdY').value,10); if(y>=1000&&y<=2999){ const m=+$('#bdM').value, o={y,m,d:Math.min(+$('#bdD').value,dim(y,m))}; birthday=o; setDate(o,1); } } });
document.querySelectorAll('#langSeg button').forEach(b=>b.onclick=()=>{ if(b.dataset.lang==='x'){ openLang(); return; } if(window.__L) clearOverlay(); lang=b.dataset.lang; KEEP.set('lang',lang); applyLang(); render(); });
document.addEventListener('keydown',e=>{ if(['INPUT','TEXTAREA'].includes(document.activeElement.tagName)||dlg.open) return; if(e.key==='ArrowLeft') setDate(addDays(cur,-1)); if(e.key==='ArrowRight') setDate(addDays(cur,1)); });
// Actualización automática a medianoche
let lastToday=todayObj();
setInterval(()=>{ const t=todayObj(); if(!same(t,lastToday)){ lastToday=t; if(follow){ cur=t; render(); } else render(); } },30000);

/* ---------- Ficha (canvas) ---------- */
const imgCache={};
function loadImg(id){ return imgCache[id]||(imgCache[id]=new Promise(res=>{const i=new Image();i.crossOrigin='anonymous';i.onload=()=>res(i);i.onerror=()=>res(null);i.src=`img/${id}.png`;})); }
let obsP; function loadObsidian(){ return obsP||(obsP=new Promise(res=>{const i=new Image();i.crossOrigin='anonymous';i.onload=()=>res(i);i.onerror=()=>res(null);i.src='img/obsidian-card.webp';})); }
let rockP; function loadRock(){ return rockP||(rockP=new Promise(res=>{const i=new Image();i.crossOrigin='anonymous';i.onload=()=>res(i);i.onerror=()=>res(null);i.src='img/stone-mosaic.jpg';})); }
const cv=$('#poster'), ctx=cv.getContext('2d');
function rng(seed){ let s=seed; return ()=>{ s=(s*1664525+1013904223)%4294967296; return s/4294967296; }; }
// las dos firmas: la llave de BetoElRey a la izquierda, los engranes de Perry a la derecha
const PM={gold:new Image(),key:new Image()}; PM.gold.crossOrigin='anonymous'; PM.key.crossOrigin='anonymous'; PM.gold.src='img/perry-mark-gold.svg'; PM.key.src='img/beto-key-gold.svg';
const KEY_AR=1007.5/521.75, KEY_H=.8;
function markOk(im){ return !!(window.CREDIT&&CREDIT.hasMark&&im.complete&&im.naturalWidth); }
function keyOk(){ return !!(window.CREDIT&&CREDIT.hasKey&&PM.key.complete&&PM.key.naturalWidth); }
function fitText(str,x,y,maxW,font,size,color,align='center',weight=''){
  let sz=size; ctx.fillStyle=color; ctx.textAlign=align;
  do { ctx.font=`${weight} ${sz}px ${font}`; sz-=2; } while(ctx.measureText(str).width>maxW && sz>10);
  ctx.fillText(str,x,y);
}
const MOSAIC='"Mexican Stone", "Mexican Stone Plain", "DM Sans", system-ui, sans-serif', PLAIN='"Mexican Stone Plain", "DM Sans", system-ui, sans-serif';
const STONE_FONTS=['700 60px "Mexican Stone"','400 30px "Mexican Stone Plain"','700 30px "Mexican Stone Plain"','italic 400 30px "Mexican Stone Plain"','600 20px "DM Sans"'];
let drawToken=0;
async function drawPoster(c,nm){
  const token=++drawToken;
  const ids=[SIGNS[c.sign].id,...c.trecenaSigns.map(i=>SIGNS[i].id)];
  const [obs,rock,...imgs]=await Promise.all([loadObsidian(),loadRock(),...[...new Set(ids)].map(loadImg)]);
  try{ await Promise.all(STONE_FONTS.map(f=>document.fonts.load(f,'Aāñ1'))); }catch(e){}
  try{ await Promise.all([PM.key,PM.gold].map(i=>i.decode())); }catch(e){}
  if(token!==drawToken) return;
  const W=1080,H=1350, map={}; [...new Set(ids)].forEach((id,i)=>map[id]=imgs[i]);
  // losa de obsidiana con filo tallado y el marco rojo de los signos, sobre piedra
  ctx.fillStyle='#29241f'; ctx.fillRect(0,0,W,H); if(rock){ ctx.fillStyle=ctx.createPattern(rock,'repeat'); ctx.fillRect(0,0,W,H); }
  if(obs) ctx.drawImage(obs,0,0,W,H);
  const serif=PLAIN, sans=PLAIN;
  ctx.textBaseline='alphabetic';
  fitText(T[lang].posterHead,W/2,150,700,sans,32,'#ff8a6c','center','700'); 
  // letter spacing hack: use canvas letterSpacing when available
  // tira de la trecena
  const sz=56, gap=8, total=13*sz+12*gap, x0=(W-total)/2, y0=188;
  ctx.fillStyle='#a3201a'; ctx.fillRect(x0-8,y0-14,total+16,3); ctx.fillRect(x0-8,y0+sz+10,total+16,3);
  c.trecenaSigns.forEach((si,i)=>{ const im=map[SIGNS[si].id]; const x=x0+i*(sz+gap);
    if(i===c.num-1){ ctx.strokeStyle='#f2c667'; ctx.lineWidth=3; ctx.strokeRect(x-4,y0-6,sz+8,sz+12); }
    if(im) ctx.drawImage(im,x,y0,sz,sz); });
  fitText(nm.trLine,W/2,y0+sz+54,800,serif,28,'#e6c48a','center','italic 400');
  // glifo principal
  const gs=c.num>10?300:344, gx=(W-gs)/2, gy=324; const im=map[SIGNS[c.sign].id];
  if(im){ ctx.shadowColor='rgba(0,0,0,.8)'; ctx.shadowBlur=24; ctx.shadowOffsetY=8; ctx.drawImage(im,gx,gy,gs,gs); ctx.shadowColor='transparent'; ctx.shadowBlur=0; ctx.shadowOffsetY=0; }
  // puntos
  const n=c.num, nb=Math.floor(n/5), nd=n%5, dg=52, dr=19, bwid=4*dg-24, bht=30; let dy=gy+gs+30;
  ctx.lineWidth=3; ctx.strokeStyle='#2a0d08'; let yy=dy;
  if(nd){ const w=(nd-1)*dg; for(let i=0;i<nd;i++){ const cx=W/2-w/2+i*dg, cyy=yy+dr; ctx.beginPath(); ctx.arc(cx,cyy,dr,0,7); ctx.fillStyle='#c0301f'; ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.arc(cx-5,cyy-5,4,0,7); ctx.fillStyle='rgba(255,255,255,.35)'; ctx.fill(); } yy+=2*dr+10; }
  for(let k=0;k<nb;k++){ ctx.beginPath(); ctx.roundRect(W/2-bwid/2,yy,bwid,bht,10); ctx.fillStyle='#c0301f'; ctx.fill(); ctx.stroke(); yy+=bht+10; }

  let ty=yy+88;
  ctx.shadowColor='rgba(0,0,0,.9)'; ctx.shadowBlur=10; ctx.shadowOffsetY=6; fitText(nm.heading,W/2,ty,820,MOSAIC,104,'#f6ecd6','center','700'); ctx.shadowColor='transparent'; ctx.shadowBlur=0; ctx.shadowOffsetY=0;
  fitText(nm.line2,W/2,ty+66,820,serif,46,'#ff8a6c','center','italic 400');
  fitText(nm.line3,W/2,ty+110,820,serif,28,'#e6c48a','center','italic 400');
  fitText(nm.desc,W/2,ty+158,820,serif,32,'#f6ecd6','center','400');
  fitText(nm.meta,W/2,ty+202,820,sans,24,'#f6ecd6','center','400');
  ctx.fillStyle='#a3201a'; ctx.fillRect(128,H-206,W-256,3);
  fitText(T[lang].brand,186,H-156,360,serif,30,'#f6ecd6','left','700');
  fitText(fmtDate(cur),W-128,H-156,400,sans,25,'#e6c48a','right','400');
  { const crl=window.CREDIT?CREDIT.line():'Creación de BetoElRey', mk=markOk(PM.gold), ky=keyOk(), mh=30, mw=mh*740/712, kh=mh*KEY_H, kw=kh*KEY_AR, gap=12, L=ky?kw+gap:0, R=mk?mw+gap:0, cx=W/2+(L-R)/2, cy=H-121;
    fitText(crl,cx,H-114,820-L-R,sans,21,'#e6c48a','center','400'); const tw=ctx.measureText(crl).width;
    if(ky) ctx.drawImage(PM.key,cx-tw/2-L,cy-kh/2,kw,kh);
    if(mk) ctx.drawImage(PM.gold,cx+tw/2+gap,cy-mh/2,mw,mh); }
  ctx.beginPath(); ctx.arc(150,H-166,20,0,7); ctx.strokeStyle='#e0b45c'; ctx.lineWidth=3; ctx.stroke(); ctx.beginPath(); ctx.arc(150,H-166,7,0,7); ctx.fillStyle='#e0b45c'; ctx.fill();
  cv.setAttribute('aria-label',`${nm.heading}. ${nm.line2}. ${nm.detail}`);
}
$('#download').onclick=()=>{ try{ cv.toBlob(b=>{ if(!b){ showMsg('No se pudo crear la imagen.'); return; } deliverPng(b,`calendario-mexica-${toInput(cur)}.png`); },'image/png'); }catch(e){ showMsg(String(e&&e.message||e)); } };


/* ---------- Ficha en pantalla ---------- */
function updateCard(c,nm){
  const S=SIGNS[c.sign], n=c.num;
  const dots=numeralHTML(n);
  const strip=c.trecenaSigns.map((si,i)=>`<img src="img/${SIGNS[si].id}.png" alt="" class="${i===n-1?'on':''}">`).join('');
  $('#daycard').innerHTML=`
   <div class="dc-head">${T[lang].posterHead}</div>
   <div class="dc-strip">${strip}</div>
   <div class="dc-tr">${nm.trLine}</div>
   <img class="dc-glyph" src="img/${S.id}.png" alt="${S.es}">
   <div class="dc-dots">${dots}</div>
   <div class="dc-name">${nm.heading}</div>
   <div class="dc-l2">${nm.line2}</div>
   <div class="dc-l3">${nm.line3}</div>
   <div class="dc-desc">${nm.desc}</div>
   <div class="dc-meta">${nm.meta}</div>
   <div class="dc-foot"><span>${T[lang].brand}</span><span>${fmtDate(cur)}</span></div>
   <div class="dc-credit">${window.CREDIT&&CREDIT.hasKey?'<img class="dc-mark dc-key" src="img/beto-key-gold.svg" alt="">':''}<span>${window.CREDIT?CREDIT.line():'Creación de BetoElRey'}</span>${window.CREDIT&&CREDIT.hasMark?'<img class="dc-mark" src="img/perry-mark-gold.svg" alt="">':''}</div>`;
  const pg=$('#panelGlyph'); pg.src=`img/${S.id}.png`; pg.alt=S.es;
}


/* ---------- Fondo de pantalla ---------- */
function wallFacts(c,nm){ const f=T[lang].facts, k=lang==='nah'?['Trecena','Veintena']:[f.trecena,f.veintena]; return [[k[0],nm.trecena],[k[1],c.nemo?'Nemontemi':nm.vName]]; }
function setWall(on){ document.body.classList.toggle('wall',on); document.body.classList.toggle('themed',on); $('#wallClose').hidden=!on; $('#wallTon').hidden=!on; if(on){ follow=true; $('#follow').checked=true; cur=todayObj(); render(); window.scrollTo(0,0); } }
$('#wallMode').onclick=()=>{ setWall(true); const u=new URL(location.href); u.searchParams.set('wallpaper','1'); history.replaceState(null,'',u); };
$('#wallClose').onclick=()=>{ setWall(false); const u=new URL(location.href); u.searchParams.delete('wallpaper'); history.replaceState(null,'',u); };
document.addEventListener('visibilitychange',()=>{ if(!document.hidden && follow){ cur=todayObj(); render(); } });
async function toDataUrl(src){ return new Promise((res,rej)=>{ const i=new Image(); i.crossOrigin='anonymous'; i.onload=()=>{ const c=document.createElement('canvas'); c.width=i.naturalWidth; c.height=i.naturalHeight; c.getContext('2d').drawImage(i,0,0); try{ res(c.toDataURL('image/png')); }catch(e){ rej(e); } }; i.onerror=()=>rej(new Error('img '+src)); i.src=src; }); }
// Tamaño del fondo guardado: teléfono 1170×2532; en tableta o computadora, el tamaño y la orientación de esa pantalla
function wallSize(){ const d=Math.min(3,window.devicePixelRatio||1); let w=Math.round(innerWidth*d), h=Math.round(innerHeight*d); if(innerWidth<600||innerHeight<480) return {W:1170,H:2532};
  const land=w>h; let a=Math.max(screen.width,screen.height)*d, b=Math.min(screen.width,screen.height)*d; const k=Math.min(2,Math.max(1,1100/b),3200/a); a=Math.round(a*k); b=Math.round(b*k); return land?{W:a,H:b}:{W:b,H:a}; }
async function saveWallpaper(){
  const {W,H}=wallSize(), c=compute(cur.y,cur.m,cur.d), nm=names(c);
  const svg=big.cloneNode(true); svg.setAttribute('xmlns',NS); svg.setAttribute('viewBox','-90 -90 950 1190'); svg.setAttribute('width',1900); svg.setAttribute('height',2380);
  svg.querySelectorAll('*').forEach(e=>{ if(e.style&&e.style.transition) e.style.transition='none'; });
  for(const im of svg.querySelectorAll('image')){ im.setAttribute('href',await toDataUrl(im.getAttribute('href'))); }
  svg.querySelectorAll('text').forEach(t=>{ const cl=t.getAttribute('class')||''; const f=cl==='ctext'?'500 34px Georgia,serif':cl==='csub'?'italic 18px Georgia,serif':'600 13px system-ui,sans-serif'; const m=f.match(/(italic )?(\d+ )?(\d+)px (.*)/); t.setAttribute('font-family',m[4]); t.setAttribute('font-size',cl.includes('rim')?16:t.style.fontSize?parseFloat(t.style.fontSize):m[3]); t.setAttribute('font-weight',cl==='ctext'?'500':cl==='csub'?'400':'600'); if(m[1]) t.setAttribute('font-style','italic'); t.setAttribute('fill',cl==='ctext'?'#f1e4cc':cl==='csub'?'#d9a94f':'#e8d5b0'); });
  try{ const f=new Uint8Array(await (await fetch('fonts/MexicanStonePlain-Bold.woff2')).arrayBuffer()); let q=''; f.forEach(v=>q+=String.fromCharCode(v)); const st=document.createElementNS(NS,'style'); st.textContent=`@font-face{font-family:MSP;src:url(data:font/woff2;base64,${btoa(q)})}`; svg.insertBefore(st,svg.firstChild); svg.querySelectorAll('text').forEach(t=>{ t.setAttribute('font-family','MSP,system-ui,sans-serif'); t.setAttribute('font-weight','400'); }); }catch(e){}
  const url='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(new XMLSerializer().serializeToString(svg));
  const img=await new Promise((res,rej)=>{const i=new Image(); i.crossOrigin='anonymous'; i.onload=()=>res(i); i.onerror=rej; i.src=url;});
  const cv2=document.createElement('canvas'); cv2.width=W; cv2.height=H; const x=cv2.getContext('2d');
  const load=src=>new Promise(res=>{ const q=new Image(); q.crossOrigin='anonymous'; q.onload=()=>res(q); q.onerror=()=>res(null); q.src=src; });
  const tu=themeUrl(SIGNS[c.sign].id), [bg,tile,slab,glyph]=await Promise.all([load(tu),load('img/stone-mosaic.jpg'),load('img/obsidian-slab.jpg'),load(`img/${SIGNS[c.sign].id}.png`)]);
  try{ await Promise.all(STONE_FONTS.map(f=>document.fonts.load(f,'Aāñ1'))); }catch(e){}
  try{ await Promise.all([PM.key,PM.gold].map(i=>i.decode())); }catch(e){}
  // fondo de piedra
  x.fillStyle='#29241f'; x.fillRect(0,0,W,H);
  if(tile){ const p=x.createPattern(tile,'repeat'), k=Math.min(W,H)/900; if(p.setTransform) p.setTransform(new DOMMatrix().scale(k)); x.fillStyle=p; x.fillRect(0,0,W,H); }
  // la ilustración va completa: nunca se recorta ni se estira
  const m=Math.min(W,H)/1170, side=W>H, foot=84*m; let aw,ah,ax,ay,sx,sy,sw,sh;
  if(side){ ah=Math.min(H-foot-30*m,(W*.56)*ART_AR); aw=ah/ART_AR; sw=Math.min(W*.36,640*m); sh=720*m; const gap=60*m; ax=(W-aw-gap-sw)/2; ay=(H-foot-ah)/2+15*m; sx=ax+aw+gap; sy=ay+(ah-sh)/2; }
  else { sh=345*m; const free=H-foot-sh-24*m-24*m; ah=Math.min(free,W*ART_AR); aw=ah/ART_AR; const top=(H-foot-sh-24*m-ah)/2; ax=(W-aw)/2; ay=Math.max(0,top); sw=Math.min(W*.92,1080*m); sx=(W-sw)/2; sy=ay+ah+24*m; }
  if(bg){ x.save(); x.shadowColor='rgba(0,0,0,.75)'; x.shadowBlur=50*m; x.fillRect(ax,ay,aw,ah); x.restore(); x.drawImage(bg,ax,ay,aw,ah); }
  const gk=GEAR_K*aw; x.save(); x.beginPath(); x.rect(ax,ay,aw,ah); x.clip(); x.drawImage(img,ax+aw*.5-(BX+90)*gk,ay+ah*artCy(tu)-(BY+90)*gk,950*gk,1190*gk); x.restore();
  // losa de obsidiana
  const rr=()=>{ x.beginPath(); if(x.roundRect) x.roundRect(sx,sy,sw,sh,34*m); else x.rect(sx,sy,sw,sh); };
  x.save(); x.shadowColor='rgba(0,0,0,.8)'; x.shadowBlur=40*m; x.shadowOffsetY=12*m; rr(); x.fillStyle='#08090b'; x.fill(); x.restore();
  if(slab){ x.save(); rr(); x.clip(); const k=Math.max(sw/slab.width,sh/slab.height); x.drawImage(slab,sx+(sw-slab.width*k)/2,sy+(sh-slab.height*k)/2,slab.width*k,slab.height*k); x.restore(); }
  rr(); x.lineWidth=3*m; { const e=x.createLinearGradient(0,sy,0,sy+sh); e.addColorStop(0,'rgba(205,222,230,.75)'); e.addColorStop(.4,'rgba(120,135,145,.28)'); e.addColorStop(1,'rgba(150,165,175,.4)'); x.strokeStyle=e; x.stroke(); }
  x.textAlign='center'; x.lineJoin='round'; const mid=sx+sw/2, maxT=sw-70*m;
  const fit=(font,px,txt)=>{ let f=px*m; do{ x.font=font(f); f-=2; }while(x.measureText(txt).width>maxT&&f>14); };
  let ty=sy; if(side&&glyph){ const q=250*m; x.drawImage(glyph,mid-q/2,sy+50*m,q,q); ty=sy+310*m; }
  fit(f=>`700 ${f}px ${MOSAIC}`,side?112:134,nm.heading); x.save(); x.shadowColor='rgba(0,0,0,.95)'; x.shadowBlur=10*m; x.shadowOffsetY=6*m; x.fillStyle='#e6d6b0'; x.fillText(nm.heading,mid,ty+124*m); x.restore();
  x.fillStyle='#e2d3b2'; fit(f=>`italic 400 ${f}px ${PLAIN}`,52,nm.line2); x.fillText(nm.line2,mid,ty+194*m);
  x.fillStyle='#e0b45c'; fit(f=>`700 ${f}px ${PLAIN}`,36,fmtDate(cur)); x.fillText(fmtDate(cur),mid,ty+252*m);
  { const wf=wallFacts(c,nm).map(([k,v])=>`${k} ${v}`).join('  ·  '); x.fillStyle='#cfc0a0'; fit(f=>`400 ${f}px ${PLAIN}`,33,wf); x.fillText(wf,mid,ty+308*m); }
  // crédito
  { const crl=window.CREDIT?(CREDIT.lineOne?CREDIT.lineOne():CREDIT.line()):'Creación de BetoElRey', mk=markOk(PM.gold), ky=keyOk(), mh=42*m, mw=mh*740/712, kh=mh*KEY_H, kw=kh*KEY_AR, gap=14*m, L=ky?kw+gap:0, R=mk?mw+gap:0, cy=H-34*m, my=cy-10*m; let fs=30*m; do{ x.font=`600 ${fs}px "DM Sans", system-ui, sans-serif`; fs-=2; }while(x.measureText(crl).width>W-90*m-L-R&&fs>14);
    const tw=x.measureText(crl).width, x0=(W-tw-L-R)/2+L; x.textAlign='left'; x.lineWidth=6*m; x.strokeStyle='rgba(0,0,0,.8)'; x.strokeText(crl,x0,cy); x.fillStyle='#f3e6c4'; x.fillText(crl,x0,cy); x.shadowColor='rgba(0,0,0,.9)'; x.shadowBlur=8; if(ky) x.drawImage(PM.key,x0-L,my-kh/2,kw,kh); if(mk) x.drawImage(PM.gold,x0+tw+gap,my-mh/2,mw,mh); x.shadowBlur=0; x.textAlign='center'; }
  cv2.toBlob(b=>{ if(!b) return; deliverPng(b,`fondo-mexica-${toInput(cur)}.png`); },'image/png');
}
$('#themeTon').onclick=toggleTon; $('#wallTon').onclick=toggleTon;
$('#wallSave').onclick=()=>saveWallpaper().catch(e=>showMsg(e&&e.message?e.message:String(e)));

/* ---------- Pruebas rápidas expuestas ---------- */
window.__mexica={compute,names};


/* ---------- Entrega de PNG (compartir / guardar / mantener presionado) ---------- */
function ovEl(){ let o=$('#pngOv'); if(!o){ o=document.createElement('div'); o.id='pngOv'; o.innerHTML='<div class="ovbox"><div id="ovBody"></div><div class="ovbtns"></div></div>'; document.body.appendChild(o); } return o; }
function showMsg(msg){ const o=ovEl(), es=!(lang==='en'); o.querySelector('#ovBody').innerHTML=`<p>${msg}</p>`; o.querySelector('.ovbtns').innerHTML=`<button class="pill" id="ovClose">${es?'Cerrar':'Close'}</button>`; o.hidden=false; o.style.display='flex'; $('#ovClose').onclick=()=>{ o.style.display='none'; }; }
async function deliverPng(blob,name){
  const o=ovEl(), es=lang!=='en', url=URL.createObjectURL(blob), file=new File([blob],name,{type:'image/png'});
  const dataUrl=await new Promise(res=>{ const r=new FileReader(); r.onload=()=>res(r.result); r.onerror=()=>res(url); r.readAsDataURL(blob); });
  const canShare=!!(navigator.canShare&&navigator.canShare({files:[file]}));
  o.querySelector('#ovBody').innerHTML=`<img src="${dataUrl}" alt="${name}"><p>${es?'Toca Guardar. Si no pasa nada, mantén presionada la imagen y elige Guardar Imagen.':'Tap Save. If nothing happens, press and hold the image and choose Save Image.'}</p>`;
  o.querySelector('.ovbtns').innerHTML=`<button class="primary" id="ovSave">${es?'Guardar':'Save'}</button>${canShare?`<button class="pill" id="ovShare">${es?'Compartir':'Share'}</button>`:''}<button class="pill" id="ovOpen">${es?'Abrir Imagen':'Open Image'}</button><button class="pill" id="ovClose">${es?'Cerrar':'Close'}</button>`;
  o.hidden=false; o.style.display='flex'; document.documentElement.classList.add('nosroll');
  const close=()=>{ o.style.display='none'; document.documentElement.classList.remove('nosroll'); setTimeout(()=>URL.revokeObjectURL(url),3000); };
  $('#ovClose').onclick=close;
  o.onclick=e=>{ if(e.target===o) close(); };
  const dl=()=>{ const a=document.createElement('a'); a.href=url; a.download=name; a.rel='noopener'; document.body.appendChild(a); a.click(); a.remove(); };
  $('#ovSave').onclick=async()=>{ if(canShare){ try{ await navigator.share({files:[file],title:name}); return; }catch(e){ if(e&&e.name==='AbortError') return; } } dl(); };
  if(canShare) $('#ovShare').onclick=async()=>{ try{ await navigator.share({files:[file],title:name}); }catch(e){} };
  $('#ovOpen').onclick=()=>{ const w=window.open(url,'_blank'); if(!w) location.href=dataUrl; };
}

/* ---------- Cualquier idioma ---------- */
const T0en=JSON.parse(JSON.stringify(T.en));
const ISO='aa ab af ak am ar as ay az ba be bg bh bi bn bo br bs ca ce ch co cs cy da de dv dz ee el en eo es et eu fa ff fi fj fo fr fy ga gd gl gn gu gv ha he hi hr ht hu hy ia id ig is it iu ja jv ka kk kl km kn ko ks ku kw ky la lb lg ln lo lt lv mg mh mi mk ml mn mr ms mt my na nb nd ne nl nn no nr nv ny oc om or os pa pl ps pt qu rm rn ro ru rw sa sc sd se sg si sk sl sm sn so sq sr ss st su sv sw ta te tg th ti tk tl tn to tr ts tt ug uk ur uz ve vi wo xh yi yo za zh zu fil haw yue nah'.split(' ');
const norm=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();
function resolveLang(q){
  q=q.trim(); if(!q) return null; let en,es; try{ en=new Intl.DisplayNames(['en'],{type:'language'}); es=new Intl.DisplayNames(['es'],{type:'language'}); }catch(e){ return null; }
  const nq=norm(q);
  for(const c of ISO){ let nat=''; try{ nat=new Intl.DisplayNames([c],{type:'language'}).of(c); }catch(e){} const names=[c,en.of(c),es.of(c),nat].filter(Boolean).map(norm);
    if(names.includes(nq)) return {c,n:(nat&&nat!==c?nat:en.of(c))}; }
  if(/^[a-z]{2,3}(-[a-z0-9]{2,8})*$/i.test(q)){ try{ const nm=en.of(q); if(nm&&nm!==q) return {c:q,n:nm}; }catch(e){} }
  return null;
}
function lgKeys(){ const e=T0en, f=e.facts; return [
 ['brand',e.brand],['h1','The Wheel of Days'],['eyebrow','The Two Calendar Systems'],['today',e.today],['bday','My Birthday Sign'],['spin','Spin the Wheel'],['follow','Always Show the Current Date'],['prev',e.prev],['next',e.next],
 ['wallMode',e.wallMode],['wallSave',e.wallSave],['tonantzin',e.tonantzin],['cardTitle',e.cardTitle],['download',e.download],['bdTitle',e.bdTitle],['bdOk',e.bdOk],['bdCancel',e.bdCancel],
 ['f.trecena',f.trecena],['f.veintena',f.veintena],['f.year',f.year],['f.cycle',f.cycle],['f.god',f.god],['f.dir',f.dir],['how',e.how],['inNah','In Nahuatl,']]; }
function clearOverlay(){ window.__L=null; T.en=JSON.parse(JSON.stringify(T0en)); document.documentElement.dir='ltr'; try{ const q=new URLSearchParams(location.search); q.delete('L'); history.replaceState(null,'','?'+q.toString()); }catch(e){} }
const safeTxt=v=>String(v==null?'':v).slice(0,160).replace(/[<>]/g,'').replace(/&/g,'＆').replace(/"/g,'”');
function safeOverlay(L){ const o={c:/^[a-z]{2,3}(-[a-z0-9]{2,8})*$/i.test(String(L&&L.c||''))?String(L.c):'en',n:safeTxt(L&&L.n).slice(0,40),u:{}}; const u=(L&&L.u&&typeof L.u==='object')?L.u:{}; Object.keys(u).slice(0,80).forEach(k=>{ if(/^[a-zA-Z0-9_.-]{1,24}$/.test(k)) o.u[k]=safeTxt(u[k]); }); const m=(L&&L.m&&typeof L.m==='object')?L.m:{}; o.m={}; SIGNS.forEach(S=>{ if(m[S.id]) o.m[S.id]=safeTxt(m[S.id]); }); return o; }
function applyOverlay(L,silent){
  L=safeOverlay(L);
  window.__L=L; const u=L.u||{}, e=JSON.parse(JSON.stringify(T0en)), g=(k,d)=>u[k]||d;
  e.brand=g('brand',e.brand); const hw=g('h1','The Wheel of Days').split(' '); const last=hw.pop(); e.h1=[hw.join(' ')+(hw.length?' ':''),last];
  e.eyebrow=tc(g('eyebrow','The Two Calendar Systems'))+' · 13 × 20 · 18 × 20 + 5';
  ['today','bday','spin','follow','prev','next','wallMode','wallSave','tonantzin','cardTitle','download','bdTitle','bdOk','bdCancel','how'].forEach(k=>{ e[k]=g(k,e[k]); });
  e.posterHead=e.brand; ['trecena','veintena','year','cycle','god','dir'].forEach(k=>{ e.facts[k]=g('f.'+k,e.facts[k]); });
  T.en=e; lang='en';
  let rtl=['ar','he','fa','ur','ps','sd','yi','dv','ug'].includes(L.c.split('-')[0]); try{ const td=new Intl.Locale(L.c); const d=(td.getTextInfo?td.getTextInfo():td.textInfo||{}).direction; if(d) rtl=d==='rtl'; }catch(e2){}
  document.documentElement.dir=rtl?'rtl':'ltr';
  try{ const q=new URLSearchParams(location.search); q.set('L',btoa(unescape(encodeURIComponent(JSON.stringify(L)))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')); history.replaceState(null,'','?'+q.toString()); }catch(e3){}
  if(!silent){ applyLang(); render(); }
}
try{ let q=new URLSearchParams(location.search).get('L'); if(q){ q=q.replace(/-/g,'+').replace(/_/g,'/'); while(q.length%4) q+='='; const L=JSON.parse(decodeURIComponent(escape(atob(q)))); if(L&&L.c){ applyOverlay(L,true); /* Una lengua que llega por enlace no se guarda sola: notice.js pregunta. */ if(KEEP.ok&&!KEEP.get('L')) window.__linkL=window.__L; } } else if(KEEP.start('lang')==='x'&&KEEP.start('L')) applyOverlay(KEEP.start('L'),true); }catch(e){}
async function mt(text,code){ const r=await fetch(`https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=en|${encodeURIComponent(code)}`); const j=await r.json(); const s=j&&j.responseData&&j.responseData.translatedText; if(!s||j.responseStatus!==200||/MYMEMORY WARNING|INVALID|PLEASE SELECT/i.test(s)) throw new Error('mt'); const ta=document.createElement('textarea'); ta.innerHTML=s; return ta.value; }
let LG={step:1,items:[],c:'',n:''};
function lgText(es){ return tcAll(lgText0(es),['ph','review','mach','wait','notfound','fail','note']); }
function lgText0(es){ return es?{title:'Otro idioma',name:'Nombre o código del idioma',ph:'Français, fr, 日本語, Kreyòl…',auto:'Traducir automáticamente',man:'Escribir a mano',close:'Cerrar',code:'Código para fechas (ej. fr)',disp:'Nombre del idioma',apply:'Aplicar',back:'Atrás',review:'Revisa y corrige cada texto. Lo que dejes vacío queda en inglés.',mach:'Traducción automática: puede tener errores.',wait:'Traduciendo…',sig:'Significados de los 20 signos',notfound:'No encontré ese idioma. Escribe su nombre y tu traducción a mano.',fail:n=>`${n} textos no se pudieron traducir. Escríbelos a mano.`,note:'Fechas y meses salen en tu idioma. Los textos largos siguen en inglés.'}:{title:'Other language',name:'Language name or code',ph:'Français, fr, 日本語, Kreyòl…',auto:'Translate automatically',man:'Type it myself',close:'Close',code:'Code for dates (e.g. fr)',disp:'Language name',apply:'Apply',back:'Back',review:'Review and correct each text. Anything left empty stays in English.',mach:'Machine translation: it may contain errors.',wait:'Translating…',sig:'Meanings of the 20 signs',notfound:'I could not find that language. Type its name and your own translation.',fail:n=>`${n} texts could not be translated. Type them by hand.`,note:'Dates and months appear in your language. Long texts stay in English.'}; }
function lgDlg(){ let d=$('#langDlg'); if(!d){ d=document.createElement('dialog'); d.id='langDlg'; document.body.appendChild(d); } return d; }
function openLang(){ LG={step:1,items:[],c:'',n:''}; drawLang(''); const d=lgDlg(); d.showModal?d.showModal():d.setAttribute('open',''); }
function drawLang(msg){
  const d=lgDlg(), es=(document.documentElement.lang||'es').startsWith('es')||lang==='es'||lang==='nah', x=lgText(es), N=window.__L;
  if(LG.step===1){ d.innerHTML=`<div class="lgbox"><h3>${x.title}</h3><label>${x.name}<input id="lgQ" type="text" placeholder="${x.ph}" value="${N?safeTxt(N.n):''}" autocomplete="off"></label><p class="fine" id="lgMsg">${msg||''}</p><div class="row end"><button class="pill" id="lgMan">${x.man}</button><button class="primary" id="lgAuto">${x.auto}</button><button class="pill" id="lgX">${x.close}</button></div></div>`;
    $('#lgX').onclick=()=>d.close(); const own=KEEP.get('L'); if(own&&own.c&&!N){ const o=safeOverlay(own), b=document.createElement('button'); b.className='primary'; b.dataset.testid='button-saved-language'; b.textContent=(es?'Usar ':'Use ')+o.n; b.onclick=()=>{ applyOverlay(o); KEEP.set('lang','x'); d.close(); }; $('#lgMsg').after(b); } $('#lgAuto').onclick=()=>startLang(true); $('#lgMan').onclick=()=>startLang(false); }
  else { d.innerHTML=`<div class="lgbox"><h3>${LG.n?safeTxt(LG.n):x.title}</h3><p class="fine">${msg||x.review}</p><div class="lgtop"><label>${x.disp}<input id="lgDisp" value="${safeTxt(LG.n)}"></label><label>${x.code}<input id="lgCode" value="${safeTxt(LG.c)}"></label></div>
    <div class="lgrows">${LG.items.filter(i=>i.k[0]!=='m').map((i,ix)=>`<label><small>${i.src}</small><input data-k="${i.k}" value="${(i.val||'').replace(/"/g,'&quot;')}"></label>`).join('')}</div>
    <details><summary>${x.sig}</summary><div class="lgrows">${LG.items.filter(i=>i.k[0]==='m').map(i=>`<label><small>${i.src}</small><input data-k="${i.k}" value="${(i.val||'').replace(/"/g,'&quot;')}"></label>`).join('')}</div></details>
    <p class="fine">${LG.mach} ${x.note}</p><div class="row end"><button class="pill" id="lgBack">${x.back}</button><button class="primary" id="lgApply">${x.apply}</button></div></div>`;
    $('#lgBack').onclick=()=>{ LG.step=1; drawLang(''); };
    $('#lgApply').onclick=()=>{ const u={},m={}; d.querySelectorAll('[data-k]').forEach(i=>{ const v=i.value.trim(); if(!v) return; if(i.dataset.k[0]==='m') m[i.dataset.k.slice(2)]=v; else u[i.dataset.k]=v; });
      const code=($('#lgCode').value.trim()||'en'); try{ new Intl.DateTimeFormat(code); }catch(e){ LG.c='en'; } const nm=$('#lgDisp').value.trim()||LG.n||code; let c2=code; try{ new Intl.DateTimeFormat(code); }catch(e){ c2='en'; }
      applyOverlay({c:c2,n:nm,u,m}); KEEP.set('L',window.__L); KEEP.set('lang','x'); d.close(); }; }
}
async function startLang(auto){
  const q=$('#lgQ').value, es=lang!=='en', x=lgText(es), r=resolveLang(q);
  const base=lgKeys().map(([k,src])=>({k,src,val:''})).concat(SIGNS.map(S=>({k:'m:'+S.id,src:S.ten,val:''})));
  LG.items=base;
  if(!r){ LG.c=''; LG.n=q.trim(); LG.step=2; drawLang(x.notfound); return; }
  LG.c=r.c; LG.n=r.n; { const own=KEEP.get('L'); if(!auto&&own&&own.c===r.c) base.forEach(it=>{ it.val=(it.k.startsWith('m:')?(own.m||{})[it.k.slice(2)]:(own.u||{})[it.k])||''; }); } if(!auto){ LG.step=2; drawLang(); return; }
  $('#lgMsg').textContent=x.wait; let fails=0, idx=0;
  const worker=async()=>{ while(idx<base.length){ const it=base[idx++]; try{ it.val=await mt(it.src,r.c); }catch(e){ fails++; } } };
  await Promise.all([worker(),worker(),worker(),worker()]);
  LG.step=2; drawLang(fails?x.fail(fails):'');
}

/* ---------- Inicio ---------- */
buildBig(); buildSmalls(); applyLang(); if(new URLSearchParams(location.search).has('wallpaper')) document.body.classList.add('wall','themed'),$('#wallClose').hidden=false,$('#wallTon').hidden=false; render();
if(document.fonts&&document.fonts.ready) document.fonts.ready.then(()=>render());
window.__ctx={get lang(){return lang},get cur(){return cur},compute,moonInfo};
})();
