/* El Calendario Mexica · Avisos en una losa: versión nueva, enlace con notas y problemas al guardar. */
(function(){
const K=window.KEEP, lang=()=>(window.__ctx&&window.__ctx.lang)||'es', two=()=>lang()==='en'?'en':'es';
/* El náhuatl (huasteco) de estos avisos es un borrador: falta revisión de un hablante. */
const W={
 es:{ready:'Hay una versión nueva',upd:'Actualizar',later:'Después',now:'Ya tienes la versión nueva',what:'Qué cambió',ver:'Versión',close:'Cerrar',safe:'Tus notas se quedan en este aparato.',
  link:'Este enlace trae notas o un lugar distintos a los tuyos.',mine:'Conservar lo Mío',theirs:'Usar los del Enlace',fail:'Este navegador no pudo guardar tus cambios.',failNote:'Tus notas y tu lugar quedaron en el enlace de esta página: no lo compartas. Haz un respaldo antes de cerrar.',
  lng:'Este enlace muestra el calendario en {n}. ¿Guardar esta lengua en tu aparato?',lngNote:'Guárdala solo si confías en quien te mandó el enlace.',once:'Solo Esta Vez',keep:'Guardar',
  restored:'Respaldo restaurado.',taken:'Ahora usas las notas del enlace.',undo:'Deshacer'},
 en:{ready:'A new version is ready',upd:'Update',later:'Later',now:'You have the new version',what:'What changed',ver:'Version',close:'Close',safe:'Your notes stay on this device.',
  link:'This link has notes or a place different from yours.',mine:'Keep Mine',theirs:'Use the Link\'s',fail:'This browser could not save your changes.',failNote:'Your notes and place are now in this page\'s link, so don\'t share it. Make a backup before closing.',
  lng:'This link shows the calendar in {n}. Save this language on your device?',lngNote:'Save it only if you trust the person who sent the link.',once:'Just This Time',keep:'Save',
  restored:'Backup restored.',taken:'You are now using the notes from the link.',undo:'Undo'}};
W.nah=Object.assign({},W.es,{ready:'Onka se yankuik',upd:'Xikyankuili',now:'Yankuik ya'});
const box=document.createElement('aside'); box.id='notice'; box.hidden=true; box.setAttribute('role','status'); box.setAttribute('data-testid','notice'); document.body.appendChild(box);
let queue=[], shown=null, seenLang='';
function el(tag,text,cls){ const e=document.createElement(tag); if(text!=null) e.textContent=text; if(cls) e.className=cls; return e; }
function draw(){ box.textContent=''; if(!shown){ box.hidden=true; return; } const w=W[lang()]||W.es, n=shown; seenLang=lang();
  box.appendChild(el('b',w[n.title].replace('{n}',()=>n.name||'?')+(n.info?` · ${w.ver} ${n.info.version}`:'')));
  if(n.info){ const list=n.info[two()]; if(Array.isArray(list)&&list.length){ const d=el('details'); d.appendChild(el('summary',w.what)); const ul=el('ul'); list.slice(0,8).forEach(t=>ul.appendChild(el('li',String(t).slice(0,200)))); d.appendChild(ul); if(n.kind==='ready') d.appendChild(el('p',w.safe)); box.appendChild(d); } }
  if(n.note) box.appendChild(el('p',w[n.note]));
  const r=el('div',null,'row'); n.buttons.forEach(([k,fn,main])=>{ const b=el('button',w[k],main?'primary':'pill'); b.type='button'; b.dataset.testid='notice-'+k; b.onclick=()=>{ if(fn&&fn()===false) return; next(); }; r.appendChild(b); }); box.appendChild(r); box.hidden=false; }
function next(){ shown=queue.shift()||null; draw(); }
function show(n){ if(n.kind&&((shown&&shown.kind===n.kind)||queue.some(x=>x.kind===n.kind))) return; queue.push(n); if(!shown) next(); }
setInterval(()=>{ if(shown&&seenLang!==lang()) draw(); },500);

const msg=K.get('msg'); if(msg==='restored'||msg==='taken'){ K.put('msg',null); show({title:msg,buttons:[['undo',()=>{ K.undo(); K.fresh(); }],['close',null,true]]}); }
if(K.pending) show({title:'link',buttons:[['theirs',()=>{ if(!K.takeLink()) return false; K.put('msg','taken'); K.fresh(); }],['mine',()=>K.dropLink(),true]]});
let warned=false; window.addEventListener('keepfail',()=>{ if(warned) return; warned=true; show({kind:'fail',title:'fail',note:'failNote',buttons:[['close',null,true]]}); });
/* Lengua de un enlace: se usa en esta visita y solo se guarda si la persona lo pide. */
const LL=window.__linkL, ses=(v)=>{ try{ if(v) sessionStorage.setItem('calmex:once',v); return sessionStorage.getItem('calmex:once'); }catch(e){ return null; } };
if(LL&&ses()!==JSON.stringify(LL)) show({kind:'lng',title:'lng',name:LL.n||LL.c,note:'lngNote',buttons:[['once',()=>{ ses(JSON.stringify(LL)); }],['keep',()=>{ if(K.get('L')) return; if(!K.set('L',LL)) return; if(window.__L) K.set('lang','x'); },true]]});

/* Versión: compara la que está abierta con la publicada. */
let last=0, put=0;
async function check(){ if(Date.now()-last<9e5) return; last=Date.now();
  try{ const r=await fetch('version.json',{cache:'no-store'}); if(!r.ok) return; const v=await r.json(); if(!Number.isInteger(v.version)) return;
    if(v.version>K.version&&v.version!==put){ put=v.version; show({kind:'ready',title:'ready',info:v,buttons:[['later',null],['upd',()=>location.reload(),true]]}); }
    else if(v.version===K.version&&K.ok){ const seen=K.get('seen'); if(seen!==null&&seen<K.version) show({kind:'now',title:'now',info:v,buttons:[['close',null,true]]}); K.put('seen',K.version); }
  }catch(e){ last=0; } }
check(); document.addEventListener('visibilitychange',()=>{ if(!document.hidden) check(); }); setInterval(check,36e5);
})();
