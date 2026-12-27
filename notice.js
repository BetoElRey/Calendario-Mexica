/* El Calendario Mexica · Avisos en una losa: versión nueva, enlace con notas y problemas al guardar. */
(function(){
const K=window.KEEP, lang=()=>(window.__ctx&&window.__ctx.lang)||'es', two=()=>lang()==='en'?'en':'es';
/* El náhuatl (huasteco) de estos avisos es un borrador: falta revisión de un hablante. */
const W={
 es:{ready:'Hay una versión nueva',upd:'Actualizar',later:'Después',now:'Ya tienes la versión nueva',what:'Qué cambió',ver:'Versión',close:'Cerrar',safe:'Tus notas se quedan en este aparato.',
  link:'Este enlace trae notas o un lugar distintos a los tuyos.',mine:'Conservar lo Mío',theirs:'Usar los del Enlace',fail:'Este navegador no pudo guardar tus cambios. Haz un respaldo antes de cerrar.',
  restored:'Respaldo restaurado.',taken:'Ahora usas las notas del enlace.',undo:'Deshacer'},
 en:{ready:'A new version is ready',upd:'Update',later:'Later',now:'You have the new version',what:'What changed',ver:'Version',close:'Close',safe:'Your notes stay on this device.',
  link:'This link has notes or a place different from yours.',mine:'Keep Mine',theirs:'Use the Link\'s',fail:'This browser could not save your changes. Make a backup before closing.',
  restored:'Backup restored.',taken:'You are now using the notes from the link.',undo:'Undo'}};
W.nah=Object.assign({},W.es,{ready:'Onka se yankuik',upd:'Xikyankuili',now:'Yankuik ya'});
const box=document.createElement('aside'); box.id='notice'; box.hidden=true; box.setAttribute('role','status'); box.setAttribute('data-testid','notice'); document.body.appendChild(box);
let queue=[], shown=null, seenLang='';
function el(tag,text,cls){ const e=document.createElement(tag); if(text!=null) e.textContent=text; if(cls) e.className=cls; return e; }
function draw(){ box.textContent=''; if(!shown){ box.hidden=true; return; } const w=W[lang()]||W.es, n=shown; seenLang=lang();
  box.appendChild(el('b',w[n.title]+(n.info?` · ${w.ver} ${n.info.version}`:'')));
  if(n.info){ const list=n.info[two()]; if(Array.isArray(list)&&list.length){ const d=el('details'); d.appendChild(el('summary',w.what)); const ul=el('ul'); list.slice(0,8).forEach(t=>ul.appendChild(el('li',String(t).slice(0,200)))); d.appendChild(ul); if(n.kind==='ready') d.appendChild(el('p',w.safe)); box.appendChild(d); } }
  const r=el('div',null,'row'); n.buttons.forEach(([k,fn,main])=>{ const b=el('button',w[k],main?'primary':'pill'); b.type='button'; b.dataset.testid='notice-'+k; b.onclick=()=>{ if(fn&&fn()===false) return; next(); }; r.appendChild(b); }); box.appendChild(r); box.hidden=false; }
function next(){ shown=queue.shift()||null; draw(); }
function show(n){ if(n.kind&&((shown&&shown.kind===n.kind)||queue.some(x=>x.kind===n.kind))) return; queue.push(n); if(!shown) next(); }
setInterval(()=>{ if(shown&&seenLang!==lang()) draw(); },500);

const msg=K.get('msg'); if(msg==='restored'||msg==='taken'){ K.put('msg',null); show({title:msg,buttons:[['undo',()=>{ K.undo(); K.fresh(); }],['close',null,true]]}); }
if(K.pending) show({title:'link',buttons:[['theirs',()=>{ if(!K.takeLink()) return false; K.put('msg','taken'); K.fresh(); }],['mine',()=>K.dropLink(),true]]});
window.addEventListener('keepfail',()=>show({kind:'fail',title:'fail',buttons:[['close',null,true]]}));

/* Versión: compara la que está abierta con la publicada. */
let last=0, put=0;
async function check(){ if(Date.now()-last<9e5) return; last=Date.now();
  try{ const r=await fetch('version.json',{cache:'no-store'}); if(!r.ok) return; const v=await r.json(); if(!Number.isInteger(v.version)) return;
    if(v.version>K.version&&v.version!==put){ put=v.version; show({kind:'ready',title:'ready',info:v,buttons:[['later',null],['upd',()=>location.reload(),true]]}); }
    else if(v.version===K.version&&K.ok){ const seen=K.get('seen'); if(seen!==null&&seen<K.version) show({kind:'now',title:'now',info:v,buttons:[['close',null,true]]}); K.put('seen',K.version); }
  }catch(e){ last=0; } }
check(); document.addEventListener('visibilitychange',()=>{ if(!document.hidden) check(); }); setInterval(check,36e5);
})();
