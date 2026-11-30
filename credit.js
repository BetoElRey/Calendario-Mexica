/* El Calendario Mexica · Créditos
   Creación de BetoElRey. Este aviso de autoría forma parte de la app:
   aparece en la página, en el modo fondo de pantalla y en cada imagen que se guarda.
   Si se borra u oculta, se vuelve a poner solo.
   Para agregar co-creadores más adelante, añade su nombre a "coCreators". */
(function(){
const CREDIT = Object.freeze({
  author: 'BetoElRey',
  coCreators: Object.freeze([]),          // p. ej. ['Perry'] cuando exista su firma
  year: 2026,
  repo: 'https://github.com/BetoElRey/Calendario-Mexica',
  corrections: 'https://github.com/BetoElRey/Calendario-Mexica/issues'
});
function lang(){ return (window.__ctx && window.__ctx.lang) || 'es'; }
function names(){ return [CREDIT.author, ...CREDIT.coCreators].join(' & '); }
function line(l){
  l = l || lang();
  const who = names();
  if(l==='es') return `Creación de ${who}`;
  if(l==='en') return `Created by ${who}`;
  return `Creación de ${who} · Created by ${who}`;
}
function fix(l){
  l = l || lang();
  if(l==='es') return 'Correcciones';
  if(l==='en') return 'Corrections';
  return 'Correcciones · Corrections';
}
Object.defineProperty(window,'CREDIT',{value:Object.freeze({...CREDIT,line,names,fixLabel:fix}),writable:false,configurable:false});

const CSS = `#credit{display:block!important;visibility:visible!important;opacity:1!important;position:relative;z-index:5;text-align:center;padding:22px 16px 30px;border-top:1px solid var(--line,#3a2c22);color:#d9c9a8;font:500 .95rem "DM Sans",system-ui,sans-serif;letter-spacing:.02em}
#credit b{color:#d9a94f;font-weight:600}
#credit a{color:#9ff0e0}
#credit .cr-sub{display:block;margin-top:4px;font-size:.8rem;color:#a8946a}
body.wall #credit{position:fixed!important;left:0;right:0;bottom:max(4px,env(safe-area-inset-bottom));padding:0;border:0;background:none;font-size:.68rem;color:rgba(243,230,196,.85);text-shadow:0 1px 2px #000;pointer-events:none}
body.wall #credit .cr-sub{display:none}`;

let el=null, st=null, last='', lastH='';
function html(){
  const l=lang();
  return `© ${CREDIT.year} · <b>${line(l)}</b><span class="cr-sub">${fix(l)}: <a href="${CREDIT.corrections}" target="_blank" rel="noopener">${CREDIT.author} · GitHub</a></span>`;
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
