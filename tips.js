/* El Calendario Mexica · Consejos: una losa siempre a la vista con seis pasos cortos.
   Un consejo a la vez; "Muéstrame" lleva al lugar correcto de la página. */
(function(){
const $=s=>document.querySelector(s), K=window.KEEP;
/* El nombre en náhuatl es un borrador. Los textos salen en español hasta que los revise un hablante. */
const T={
 es:{tips:'Consejos',show:'Muéstrame',next:'Siguiente',prev:'Anterior',close:'Cerrar',of:(a,b)=>`Consejo ${a} de ${b}`,list:[
  ['Empieza aquí','El calendario abre en el día de hoy. Toca «Mi Cumpleaños» para conocer tu signo, o mueve la fecha y mira girar los engranes.','Bienvenido, bienvenida. Entra despacio. La tierra no tiene prisa.'],
  ['Tu tierra','Elige tu lugar para ver el clima, las heladas y qué conviene sembrar ahora.'],
  ['Tus camas','Ponle nombre a cada cama y anota lo que siembras. Con esa historia, la app te dice qué sembrar después para cuidar el suelo.'],
  ['Cuida tus notas','Todo se guarda solo en este navegador. Haz un respaldo de vez en cuando, y siempre antes de borrar la app o cambiar de teléfono.'],
  ['Tu lengua','Toca el globo para agregar otra lengua. Corrige las palabras a tu manera y comparte el enlace de la página con tu comunidad.'],
  ['En tu teléfono','Agrega la app a tu pantalla de inicio desde el menú del navegador (en iPhone, desde Compartir). El modo fondo de pantalla muestra solo el día.']]},
 en:{tips:'Tips',show:'Show Me',next:'Next',prev:'Previous',close:'Close',of:(a,b)=>`Tip ${a} of ${b}`,list:[
  ['Start here','The calendar opens on today. Tap “My Birthday” to find your sign, or change the date and watch the gears turn.','Welcome. Come in slowly. The land is in no hurry.'],
  ['Your land','Choose your place to see the weather, the frosts and what is good to plant now.'],
  ['Your beds','Name each bed and record what you plant. From that history, the app tells you what to plant next to care for the soil.'],
  ['Keep your notes safe','Everything is saved only in this browser. Make a backup now and then, and always before removing the app or changing phones.'],
  ['Your language','Tap the globe to add another language. Correct the words your way and share the page link with your community.'],
  ['On your phone','Add the app to your home screen from the browser menu (on iPhone, from Share). Wallpaper mode shows only the day.']]}};
const NAH='Tlanonotsali', GO=['#bday','#field .locrow','#crops .bedadd','#backup','#langOther','#wallMode'];
['es','en'].forEach(l=>T[l].list.forEach(x=>{ x[0]=tc(x[0]); }));
const btn=$('#tipsBtn'), word=$('#tipsWord'), box=document.createElement('section'); box.id='tips'; box.hidden=true; box.tabIndex=-1; box.setAttribute('role','dialog'); box.setAttribute('aria-labelledby','tipTitle'); box.setAttribute('data-testid','panel-tips'); btn.closest('header').after(box);
let at=0; const ctx=()=>(window.__ctx&&window.__ctx.lang)||'es', L=()=>T[ctx()==='en'?'en':'es'];
/* Número con barras y puntos: punto = 1, barra = 5. */
function count(n){ const dots=n%5, bar=n>=5; let s=''; for(let i=0;i<dots;i++) s+=`<circle cx="${20+(i-(dots-1)/2)*9}" cy="${bar?8:13}" r="3.2"/>`; if(bar) s+=`<rect x="5" y="${dots?15:10}" width="30" height="6" rx="2"/>`; return `<svg viewBox="0 0 40 26" width="34" height="22" fill="currentColor" aria-hidden="true">${s}</svg>`; }
function draw(){ const t=L(), n=t.list.length, x=t.list[at]; word.textContent=ctx()==='nah'?NAH:t.tips; btn.classList.toggle('long',ctx()==='nah');
  box.innerHTML=`<div class="tiphead"><small>${t.of(at+1,n)}</small><button class="icon" id="tipX" aria-label="${t.close}" data-testid="button-tips-close">✕</button></div>${x[2]?`<p class="welcome" data-testid="text-welcome">${x[2]}</p>`:''}<h3 id="tipTitle">${x[0]}</h3><p>${x[1]}</p>
  <div class="tipnav" role="group" aria-label="${t.tips}">${t.list.map((y,i)=>`<button data-tip="${i}" aria-label="${i+1}. ${y[0]}" ${i===at?'aria-current="step"':''}>${count(i+1)}</button>`).join('')}</div>
  <div class="row"><button class="pill" id="tipGo" data-testid="button-tips-show">${t.show}</button><button class="primary" id="tipN" data-testid="button-tips-next">${at<n-1?t.next:t.close}</button></div>`;
  $('#tipX').onclick=()=>close(true); $('#tipGo').onclick=go; $('#tipN').onclick=()=>{ if(at<n-1) to(at+1,'#tipN'); else { at=0; close(true); draw(); } };
  box.querySelectorAll('[data-tip]').forEach(b=>b.onclick=()=>to(+b.dataset.tip,`[data-tip="${b.dataset.tip}"]`)); }
function to(i,focus){ at=i; draw(); const f=box.querySelector(focus); if(f) f.focus({preventScroll:true}); }
function place(){ const b=btn.getBoundingClientRect(), w=Math.min(420,innerWidth-24); box.style.top=(b.bottom+8)+'px'; box.style.width=w+'px'; box.style.left=Math.max(12,Math.min(b.left,innerWidth-w-12))+'px'; }
function open(){ draw(); box.hidden=false; place(); btn.setAttribute('aria-expanded','true'); btn.classList.remove('new'); K.put('tips',1); box.focus({preventScroll:true}); }
function close(focus){ if(box.hidden) return; box.hidden=true; btn.setAttribute('aria-expanded','false'); if(focus) btn.focus({preventScroll:true}); }
function go(){ const e=$(GO[at]); close(); if(!e) return; const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(!e.closest('header')) e.scrollIntoView({behavior:calm?'auto':'smooth',block:'center'});
  e.classList.remove('lit'); void e.offsetWidth; e.classList.add('lit'); setTimeout(()=>e.classList.remove('lit'),4200);
  const f=e.matches('button')?e:e.querySelector('button,input'); if(f&&f.tagName==='BUTTON') f.focus({preventScroll:true}); }
btn.onclick=()=>box.hidden?open():close();
document.addEventListener('pointerdown',e=>{ if(!e.target.closest('#tips,#tipsBtn,#langSeg')) close(); });
document.addEventListener('keydown',e=>{ if(e.key==='Escape'&&!box.hidden) close(true); });
addEventListener('resize',()=>{ if(!box.hidden) place(); });
new MutationObserver(()=>{ draw(); if(!box.hidden) place(); }).observe($('#langSeg'),{attributes:true,subtree:true,attributeFilter:['aria-pressed']});
/* Quien llega por primera vez ve un brillo suave en la losa; nada se abre solo. */
if(!K.get('tips')) btn.classList.add('new');
draw();
})();
