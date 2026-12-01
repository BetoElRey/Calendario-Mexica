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

const CSS = `#credit{display:block!important;visibility:visible!important;opacity:1!important;position:relative;z-index:5;box-sizing:border-box;width:100%;text-align:center;text-wrap:balance;padding:24px 16px calc(28px + env(safe-area-inset-bottom));margin:0 auto;border-top:1px solid var(--line,#3a2c22);color:#d9c9a8;font:500 .95rem/1.4 "DM Sans",system-ui,sans-serif;letter-spacing:.02em}
#credit b{color:#d9a94f;font-weight:600}
#credit a{color:#9ff0e0}
#credit .cr-sub{display:block;margin:6px 0 0;font-size:.8rem;color:#a8946a}
body.wall #credit{position:fixed!important;left:50%;right:auto;width:max-content;max-width:calc(100% - 24px);transform:translateX(-50%);bottom:max(8px,env(safe-area-inset-bottom));padding:4px 12px;border:1px solid rgba(217,169,79,.55);border-radius:999px;background:rgba(10,14,20,.78);font-size:.62rem;line-height:1.3;white-space:nowrap;color:rgba(243,230,196,.95);text-shadow:none;pointer-events:none}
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
