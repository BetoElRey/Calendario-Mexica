/* El Calendario Mexica · Créditos
   Creación de BetoElRey. Este aviso de autoría forma parte de la app:
   aparece en la página, en el modo fondo de pantalla y en cada imagen que se guarda.
   Si se borra u oculta, se vuelve a poner solo.
   Para agregar co-creadores más adelante, añade su nombre a "coCreators". */
(function(){
const CREDIT = Object.freeze({
  author: 'BetoElRey',
  coCreators: Object.freeze([Object.freeze({name:'Perry', es:'asistente de IA', en:'AI assistant'})]),  // Perry firma siempre como asistente de IA, nunca como persona
  year: 2026,
  repo: 'https://github.com/BetoElRey/Calendario-Mexica',
  corrections: 'https://github.com/BetoElRey/Calendario-Mexica/issues'
});
function lang(){ return (window.__ctx && window.__ctx.lang) || 'es'; }
function who(l){
  const a=CREDIT.author, c=CREDIT.coCreators;
  if(!c.length) return a;
  const role=(x)=>`${x.name}, ${l==='en'?x.en:x.es}`;
  return `${a}${l==='en'?' and ':' y '}${c.map(role).join(l==='en'?' and ':' y ')}`;
}
function names(){ return [CREDIT.author, ...CREDIT.coCreators.map(x=>x.name)].join(' & '); }
function lineOne(l){ l = l || lang(); return l==='en' ? `Created by ${who('en')}` : `Creación de ${who('es')}`; }
function line(l){
  l = l || lang();
  if(l==='es' || l==='en') return lineOne(l);
  return `${lineOne('es')} · ${lineOne('en')}`;
}
const hasKey = CREDIT.author==='BetoElRey';
const hasMark = CREDIT.coCreators.some(x=>x.name==='Perry');
function fix(l){
  l = l || lang();
  if(l==='es') return 'Correcciones';
  if(l==='en') return 'Corrections';
  return 'Correcciones · Corrections';
}
Object.defineProperty(window,'CREDIT',{value:Object.freeze({...CREDIT,line,lineOne,names,hasKey,hasMark,fixLabel:fix}),writable:false,configurable:false});

const CSS = `#credit{display:block!important;visibility:visible!important;opacity:1!important;position:relative;z-index:5;box-sizing:border-box;width:100%;text-align:center;text-wrap:balance;padding:24px 16px calc(28px + env(safe-area-inset-bottom));margin:0 auto;border-top:1px solid var(--line,#3a2c22);color:#d9c9a8;font:500 .95rem/1.4 "DM Sans",system-ui,sans-serif;letter-spacing:.02em}
#credit b{color:#d9a94f;font-weight:600}
#credit .cr-line{display:inline-flex;align-items:center;justify-content:center;gap:.8em;max-width:100%}
#credit .cr-txt{min-width:0;text-wrap:balance}
#credit .cr-mark{height:2.4em;width:auto;flex:none;display:inline-block!important;opacity:1!important}
#credit .cr-key{height:1.9em}
#credit .cr-alt{display:block;margin-top:2px}
#credit a{color:#9ff0e0}
#credit .cr-sub{display:block;margin:6px 0 0;font-size:.8rem;color:#a8946a}
body.wall #credit{position:fixed!important;left:50%;right:auto;width:max-content;max-width:calc(100% - 24px);transform:translateX(-50%);bottom:max(8px,env(safe-area-inset-bottom));padding:4px 12px;border:1px solid rgba(217,169,79,.55);border-radius:999px;background:rgba(10,14,20,.78);font-size:.62rem;line-height:1.3;white-space:nowrap;color:rgba(243,230,196,.95);text-shadow:none;pointer-events:none}
body.wall #credit .cr-sub{display:none}
body.wall #credit .cr-line{flex-wrap:nowrap;white-space:nowrap}
body.wall #credit .cr-mark{height:1.7em}
body.wall #credit .cr-key{height:1.35em}
body.wall #credit .cr-alt{display:none}`;

let el=null, st=null, last='', lastH='';
function html(){
  const l=lang();
  const key=hasKey?'<img class="cr-mark cr-key" src="img/beto-key-gold.svg" alt="" width="54" height="28">':'';
  const mark=hasMark?'<img class="cr-mark" src="img/perry-mark-gold.svg" alt="" width="26" height="25">':'';
  const text = l==='es'||l==='en' ? `<b>${lineOne(l)}</b>` : `<b>${lineOne('es')}</b>`;
  const alt = l==='es'||l==='en' ? '' : `<span class="cr-alt"><b>${lineOne('en')}</b></span>`;
  return `<span class="cr-line">${key}<span class="cr-txt">© ${CREDIT.year} · ${text}${alt}</span>${mark}</span><span class="cr-sub">${fix(l)}: <a href="${CREDIT.corrections}" target="_blank" rel="noopener">${CREDIT.author} · GitHub</a></span>`;
}
function ensure(){
  if(!document.body) return;
  if(!st || !st.isConnected){ st=document.createElement('style'); st.id='credit-css'; st.textContent=CSS; document.head.appendChild(st); }
  else if(st.textContent!==CSS) st.textContent=CSS;
  if(!el || !el.isConnected){ el=document.createElement('footer'); el.id='credit'; el.setAttribute('data-testid','text-credit'); last=''; lastH=''; document.body.appendChild(el); }
  const h=html(); if(h!==lastH || el.innerHTML!==last){ el.innerHTML=h; last=el.innerHTML; lastH=h; }
  if(el.hidden) el.hidden=false;
  if(el.getAttribute('style')) el.removeAttribute('style');
}
function start(){ ensure(); new MutationObserver(ensure).observe(document.documentElement,{childList:true,subtree:true,attributes:true,attributeFilter:['style','hidden','class']}); setInterval(ensure,1000); }
if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',start); else start();
})();
