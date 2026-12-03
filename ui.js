/* Menús desplegables propios: funcionan igual en cualquier teléfono o visor, con un solo toque. */
(function(){
const sheet=document.createElement('dialog'); sheet.id='selSheet'; sheet.innerHTML='<div class="selbox"><ul role="listbox"></ul></div>'; document.body.appendChild(sheet);
const ul=sheet.querySelector('ul'); let cur=null;
function close(){ if(sheet.open){ try{ sheet.close(); }catch(e){ sheet.removeAttribute('open'); } } document.documentElement.classList.remove('nosroll'); cur=null; }
sheet.addEventListener('close',()=>{ document.documentElement.classList.remove('nosroll'); cur=null; });
sheet.addEventListener('click',e=>{ if(e.target===sheet) close(); });
function label(s){ const o=s.options[s.selectedIndex]; return o?o.textContent:''; }
function open(s){ cur=s; ul.innerHTML='';
  Array.from(s.options).forEach((o,i)=>{ const li=document.createElement('li'); li.setAttribute('role','option'); li.textContent=o.textContent; if(i===s.selectedIndex) li.className='on';
    li.onclick=()=>{ s.selectedIndex=i; s.dispatchEvent(new Event('change',{bubbles:true})); close(); }; ul.appendChild(li); });
  if(sheet.open) try{ sheet.close(); }catch(e){}
  try{ sheet.showModal(); }catch(e){ sheet.setAttribute('open',''); }
  document.documentElement.classList.add('nosroll');
  const box=sheet.querySelector('.selbox'), on=ul.querySelector('.on'); if(on) box.scrollTop=Math.max(0,on.offsetTop-box.clientHeight/2+on.offsetHeight/2); else box.scrollTop=0; }
function enhance(s){ if(s.dataset.enh||s.closest('#selSheet')) return; s.dataset.enh='1';
  const b=document.createElement('button'); b.type='button'; b.className='selbtn'; b.textContent=label(s); b.setAttribute('aria-haspopup','listbox');
  b.id=s.id?'sb-'+s.id:''; b.onclick=e=>{ e.preventDefault(); e.stopPropagation(); open(s); };
  s.style.display='none'; s.insertAdjacentElement('afterend',b); s._b=b; }
function sync(){ document.querySelectorAll('select').forEach(s=>{ if(!s.dataset.enh) enhance(s); else if(s._b){ const t=label(s); if(s._b.textContent!==t) s._b.textContent=t; if(!s._b.isConnected) s.insertAdjacentElement('afterend',s._b); } }); }
new MutationObserver(sync).observe(document.body,{childList:true,subtree:true}); setInterval(sync,500); sync();
document.addEventListener('keydown',e=>{ if(e.key==='Escape') close(); });

const NOTES={es:['<b>Datos.</b> Clima y heladas: <a href="https://open-meteo.com/" target="_blank" rel="noopener">Weather data by Open-Meteo.com</a> (licencia CC BY 4.0). Suelo: ISRIC SoilGrids. Cada consulta sale de tu propio aparato, así que no hay un servidor central que sostener.','<b>Idiomas.</b> El náhuatl (huasteco), el maya y el español son aproximados y necesitan revisión de hablantes nativos. Si hablas una lengua, usa el botón del globo, corrige los textos y comparte el código de respaldo con quien te dio este enlace.','<b>Privacidad.</b> No hay cuentas ni anuncios, y no te seguimos. Solo contamos las visitas de forma anónima con <a href=\"https://www.goatcounter.com/\" target=\"_blank\" rel=\"noopener\">GoatCounter</a>, sin cookies ni datos personales, para saber si el calendario se usa. Es una prueba de seis meses: se revisará el 2 de junio de 2027 y se quitará si no hace falta. Tus camas, notas y lecturas viven solo en tu enlace.','<b>Límites.</b> Es una guía general, no un plan de finca. Las veintenas y los textos agrícolas describen el centro de México; en otros lugares manda lo que tú registres.','<b>Autoría y correcciones.</b> El Calendario Mexica es una creación de BetoElRey. Para reportar un error o proponer una corrección (idiomas, fechas, textos de la milpa), escribe a BetoElRey en <a href="https://github.com/BetoElRey/Calendario-Mexica/issues" target="_blank" rel="noopener">GitHub</a>.'],
 en:['<b>Data.</b> Weather and frost: <a href="https://open-meteo.com/" target="_blank" rel="noopener">Weather data by Open-Meteo.com</a> (CC BY 4.0). Soil: ISRIC SoilGrids. Every request comes from your own device, so there is no central server to keep running.','<b>Languages.</b> The Huasteca Nahuatl, Maya and Spanish texts are approximate and need review by native speakers. If you speak a language, use the globe button, correct the texts and share the backup code with whoever gave you this link.','<b>Privacy.</b> No accounts or ads, and we do not follow you. We only count visits anonymously with <a href=\"https://www.goatcounter.com/\" target=\"_blank\" rel=\"noopener\">GoatCounter</a>, with no cookies and no personal data, to know whether the calendar is used. This is a six-month trial: it will be reviewed on June 2, 2027 and removed if it is not needed. Your beds, notes and readings live only in your link.','<b>Limits.</b> This is general guidance, not a farm plan. The veintenas and farming texts describe central Mexico; elsewhere, what you record leads.','<b>Authorship and corrections.</b> El Calendario Mexica is a creation of BetoElRey. To report a mistake or suggest a correction (languages, dates, milpa texts), contact BetoElRey on <a href="https://github.com/BetoElRey/Calendario-Mexica/issues" target="_blank" rel="noopener">GitHub</a>.']};
let nl=''; function notes(){ const l=(window.__ctx&&window.__ctx.lang==='en')?'en':'es'; if(l===nl) return; nl=l; const b=document.getElementById('notesBody'); if(b) b.innerHTML=NOTES[l].map(p=>'<p>'+p+'</p>').join(''); const h=document.querySelector('#notes h2'); if(h) h.textContent=h.dataset[l]; }
setInterval(notes,500); notes();
})();
