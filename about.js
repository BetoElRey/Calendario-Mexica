/* ---------- Barra de navegación y paneles: Acerca de, Dioses, Visión, Potencial, Creador ----------
   Textos en español e inglés. En náhuatl se muestra el español hasta que una persona hablante revise la traducción. */
(function(){
const $=s=>document.querySelector(s);
const X={
 es:{nav:'Secciones',cal:'Calendario',about:'Qué es',gods:'Dioses · Tēteoh',vision:'Visión',potential:'Potencial',creator:'Creador',
  aboutT:'Acerca de este calendario',
  aboutB:'<p>Este es un calendario mexica vivo. Muestra la fecha de hoy en las dos cuentas que los mexicas llevaban juntas, el tōnalpōhualli de 260 días y el xiuhpōhualli de 365, y te deja moverte a cualquier fecha para ver su signo, su número y su trecena.</p><p>Está en náhuatl, español de México e inglés. No pide cuenta, no vende nada y no sigue a nadie.</p>',
  godsT:'Dioses · Tēteoh',
  godsB:'<p>La palabra náhuatl <b lang="nah">teōtl</b>, en plural <b lang="nah">tēteoh</b>, suele traducirse como «dios», y también nombra lo sagrado.</p><p class="fine">Este espacio queda reservado para contar en quiénes creían los mexicas. Próximamente. Mientras tanto, el calendario ya muestra al dios que rige cada signo: búscalo como «Regente» en los datos del día.</p>',
  visionT:'Visión',
  visionB:'<div class="elder" data-testid="text-elder"><img src="img/elder-milpa.webp" width="1360" height="1020" loading="lazy" decoding="async" alt="Una abuela de trenzas plateadas, en la entrada de piedra de una milpa, da la bienvenida a dos personas jóvenes al amanecer. En una mano lleva unos granos de maíz." data-testid="img-elder"><p>Imagina a una persona mayor en la entrada de la milpa. No te entrega todo de una vez. Te muestra el día de hoy, luego el cielo, luego la tierra bajo tus pies.</p><p>Siembras, anotas lo que la tierra te enseñó, y un día eres tú quien está en la entrada, dando la bienvenida a alguien más. Así sigue vivo un ciclo.</p><p class="fine">Una imagen nuestra para este calendario, no un dicho antiguo.</p></div><p>Que cualquier persona pueda usar este calendario y que, entre todas, ayudemos a que la tierra se regenere y se reproduzca en ciclos sin fin, para las generaciones que vienen.</p><p>Los mexicas veían el tiempo como un ciclo que vuelve, ligado a la siembra, la lluvia y la cosecha. Este proyecto quiere recordar esa mirada con respeto y ponerla al servicio del cuidado de la tierra.</p>',
  potT:'Potencial',
  potB:'<ul><li>Fondo de pantalla vivo para el teléfono que cambie cada día.</li><li>Más idiomas y revisión de los textos por personas hablantes.</li><li>Material para escuelas y comunidades.</li><li>Una sección con tu signo de día, contada como la veían los mexicas.</li><li>Un lugar sencillo para enviar correcciones e ideas.</li></ul>',
  creT:'Creador',
  creB:'<p>Soy BetoElRey. Nací en México y crecí en Estados Unidos. Durante toda mi infancia llevé mi lugar de nacimiento cerca del corazón. Algunos veranos pude regresar, y fueron una ventana a dos mundos. De los dos tomé lo que me ayudó a ser quien soy. El destino, mis abuelos y mi familia me han enseñado humildad, y algo que mi padre me decía es: “No olvides de dónde eres y siéntete orgulloso”.</p><p>Hubo presión para que olvidara mi identidad y mi idioma. Mi rebeldía nunca se rindió. Sigo aprendiendo, mejorando mi español y conociendo la historia de México con familia, amistades y toda persona que tiene la bondad de compartir sus historias sin juzgar. La gastronomía de México tiene mucha diversidad. ¿A quién no le gusta la comida mexicana?</p><p>En 2026 encontré a personas que comparten en sus redes la lengua, la historia y las tradiciones de México con quien quiera aprender. Ahí se encendió la chispa: aprender náhuatl. Este calendario nació de esa chispa, con intención pura y con respeto, para que cualquiera pueda usarlo.</p><p>Si ves algo que corregir, te lo agradezco.</p><p class="fine">Creación de BetoElRey y Perry, asistente de IA.</p>',
  nahNote:'Texto en náhuatl: pendiente de revisión por una persona hablante.'},
 en:{nav:'Sections',cal:'Calendar',about:'About',gods:'Gods · Tēteoh',vision:'Vision',potential:'Potential',creator:'Creator',
  aboutT:'About this calendar',
  aboutB:'<p>This is a living Mexica calendar. It shows today\'s date in the two counts the Mexica kept together, the 260-day tōnalpōhualli and the 365-day xiuhpōhualli, and lets you move to any date to see its sign, number and trecena.</p><p>It is in Náhuatl, Mexican Spanish and English. It asks for no account, sells nothing and follows no one.</p>',
  godsT:'Gods · Tēteoh',
  godsB:'<p>The Náhuatl word <b lang="nah">teōtl</b>, plural <b lang="nah">tēteoh</b>, is usually translated as “god”, and it also names what is sacred.</p><p class="fine">This space is reserved to tell who the Mexica (Aztecs) believed in. Coming soon. Meanwhile, the calendar already shows the god who rules each sign: look for “Patron” in the day\'s details.</p>',
  visionT:'Vision',
  visionB:'<div class="elder" data-testid="text-elder"><img src="img/elder-milpa.webp" width="1360" height="1020" loading="lazy" decoding="async" alt="A grandmother with silver braids, at the stone entrance to a milpa, welcomes two young people at sunrise. In one hand she holds a few maize seeds." data-testid="img-elder"><p>Imagine an elder at the entrance to the milpa. They don\'t hand you everything at once. They show you today, then the sky, then the soil under your feet.</p><p>You plant, you write down what the land taught you, and one day you are the one at the entrance, welcoming someone new. That is how a cycle stays alive.</p><p class="fine">Our own image for this calendar, not an old saying.</p></div><p>That anyone can use this calendar, and that together we help the land regenerate and reproduce in endless cycles, for the generations to come.</p><p>The Mexica saw time as a cycle that returns, tied to planting, rain and harvest. This project aims to remember that outlook with respect and put it to the service of caring for the land.</p>',
  potT:'Potential',
  potB:'<ul><li>A live phone wallpaper that changes every day.</li><li>More languages, with the texts reviewed by speakers.</li><li>Material for schools and communities.</li><li>A section with your day sign, told the way the Mexica saw it.</li><li>A simple place to send corrections and ideas.</li></ul>',
  creT:'Creator',
  creB:'<p>I\'m BetoElRey. I was born in Mexico and grew up in the United States. Throughout my childhood I always kept my birthplace close to my heart. Some summers I was able to go back, and they were a window into two worlds. From both I took what helped me become who I am. I am humbled by fate, my grandparents and my family, and something that my father would tell me is: “Don’t forget where you’re from and be proud.”</p><p>There was pressure to forget my identity and my language. My rebellious nature never gave up. I’m still learning, improving my Spanish and discovering the history of Mexico through family, friends and anyone kind enough to share their stories without judging. Mexico’s cuisine has so much diversity. Who doesn’t love Mexican food?</p><p>In 2026 I came across people who use their social pages to share the language, history and traditions of Mexico with anyone who wants to learn. That lit the spark: to learn Náhuatl. This calendar was born from it, with pure intentions and respect, so that anyone can use it.</p><p>If you see something to correct, I\'d be grateful.</p><p class="fine">Created by BetoElRey and Perry, AI assistant.</p>',
  nahNote:''}
};
['es','en'].forEach(l=>tcAll(X[l],['aboutB','godsB','visionB','potB','creB','nahNote']));
const KEYS=[['about','aboutT','aboutB'],['gods','godsT','godsB'],['vision','visionT','visionB'],['potential','potT','potB'],['creator','creT','creB']];
const nav=document.createElement('nav'); nav.id='siteNav'; nav.className='sitenav';
document.body.appendChild(nav);
const wrap=document.createElement('section'); wrap.id='siteInfo'; wrap.className='field siteinfo';
const main=document.querySelector('main'), cs=document.querySelector('.cardsec');
if(main) main.insertBefore(wrap,cs||null);
function L(){ const l=(window.__ctx&&window.__ctx.lang)||'es'; return l==='en'?'en':'es'; }
function render(){
  const l=L(), t=X[l], nah=(window.__ctx&&window.__ctx.lang)==='nah';
  nav.setAttribute('aria-label',t.nav);
  const items=[['cal','top']].concat(KEYS.map(k=>[k[0],'info-'+k[0]])), sw=[-13,9,-7,12,-10,8];
  nav.innerHTML=items.map(([k,id],i)=>`<a href="#${id}" data-k="${k}" style="--i:${i};--r:${items.length-1-i};--v:${i%3};--sw:${sw[i%6]}deg"><i class="chain l"></i><i class="chain r"></i><span>${t[k]}</span></a>`).join('');
  $('#menuWord').textContent=l==='en'?'Menu':'Menú'; $('#menuBtn').title=t.nav;
  wrap.innerHTML=KEYS.map(k=>`<article class="infoblock" id="info-${k[0]}"><h2>${t[k[1]]}</h2>${t[k[2]]}</article>`).join('')+(nah&&t.nahNote?`<p class="fine">${t.nahNote}</p>`:'');
}
/* Menú de losas: caen una por una al abrir y se desprenden al cerrar */
const btn=$('#menuBtn'); let timer=0; nav.dataset.state='closed';
const isOpen=()=>nav.dataset.state==='open';
function place(){ const b=btn.getBoundingClientRect(); nav.style.top=(b.bottom-4)+'px'; nav.style.setProperty('--x',Math.max(10,b.left)+'px'); nav.style.setProperty('--bw',Math.min(238,b.width)+'px'); }
function openMenu(){ clearTimeout(timer); place(); nav.dataset.state='open'; btn.setAttribute('aria-expanded','true'); }
function closeMenu(focus){ if(!isOpen()) return; nav.dataset.state='closing'; btn.setAttribute('aria-expanded','false'); if(focus) btn.focus();
  timer=setTimeout(()=>{ nav.dataset.state='closed'; },matchMedia('(prefers-reduced-motion: reduce)').matches?0:900); }
btn.addEventListener('click',()=>isOpen()?closeMenu():openMenu());
document.addEventListener('pointerdown',e=>{ if(isOpen()&&!e.target.closest('#siteNav a,#menuBtn')) closeMenu(); });
document.addEventListener('keydown',e=>{ if(e.key==='Escape') closeMenu(true); });
nav.addEventListener('focusout',e=>{ if(isOpen()&&e.relatedTarget&&!e.relatedTarget.closest('#siteNav,#menuBtn')) closeMenu(); });
btn.addEventListener('keydown',e=>{ if((e.key==='ArrowDown'||(e.key==='Tab'&&!e.shiftKey))&&isOpen()){ e.preventDefault(); nav.querySelector('a').focus(); } });
addEventListener('resize',()=>{ if(isOpen()) place(); });
nav.addEventListener('click',e=>{ const a=e.target.closest('a'); if(!a) return; e.preventDefault(); if(!isOpen()) return; closeMenu();
  const id=a.getAttribute('href').slice(1); const el=id==='top'?document.body:document.getElementById(id);
  if(el) el.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'start'}); });
const seg=$('#langSeg'); if(seg) new MutationObserver(render).observe(seg,{attributes:true,subtree:true,attributeFilter:['aria-pressed']});
render();
})();
