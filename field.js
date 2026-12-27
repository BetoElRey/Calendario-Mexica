/* ---------- Campo y clima: milpa mexica, luna de siembra, clima y heladas ---------- */
(function(){
const FT={
 es:{title:'Campo y clima',sub:'El calendario también servía para sembrar y cosechar. Aquí se une la milpa mexica, la Luna de siembra de los almanaques y el clima de tu lugar.',
  useLoc:'Usar mi ubicación',search:'Buscar ciudad o región',go:'Buscar',none:'Elige un lugar para ver el clima y las heladas.',noRes:'Sin resultados',
  today:'Hoy',week:'Próximos 7 días',rain:'lluvia',frost:'Heladas típicas',lastF:'Última helada de primavera',firstF:'Primera helada de otoño',free:'días sin helada',
  noFrost:'En este lugar casi nunca hiela: se puede sembrar casi todo el año.',frostCalc:'Calculando heladas…',frostErr:'No se pudieron calcular las heladas ahora.',
  toFirst:n=>`Faltan unos ${n} días para la primera helada típica.`,afterFirst:'Ya pasó la primera helada típica: temporada de frío.',beforeLast:n=>`Faltan unos ${n} días para la última helada típica: protege lo tierno.`,safe:'Pasó la última helada típica: es seguro sembrar lo delicado.',
  milpa:'La milpa de hoy',stage:{prep:'Preparar la tierra',sow:'Sembrar',dry:'Esperar la lluvia',grow:'Crece la milpa',ripen:'Madura el fruto',harvest:'Cosecha',store:'Guardar el grano',rest:'Descanso'},
  moonT:'Luna de siembra',moonQ:['Luna creciente: hojas (lechuga, espinaca, hierbas).','Antes de luna llena: frutos sobre la tierra (maíz, frijol, calabaza, jitomate).','Luna menguante: raíces y bulbos (papa, zanahoria, cebolla).','Últimos días de la luna: descansar, deshierbar, podar y hacer composta.'],
  moonNote:'Tradición de almanaque; no está comprobado científicamente.',
  upd:'Clima actualizado a las',moved:'¿Estás en otro lugar? Toca «Usar mi ubicación»; si no, tu lugar guardado no cambia y no se usa el GPS en segundo plano.',
  units:'°C / °F',wx:{0:'Despejado',1:'Poco nublado',3:'Nublado',45:'Niebla',51:'Llovizna',61:'Lluvia',71:'Nieve',80:'Chubascos',95:'Tormenta'},
  note:'Pronóstico real de Open-Meteo. Las veintenas y los textos agrícolas describen el centro de México (síntesis aproximada de fuentes coloniales). En otros lugares, tus propios datos y registros (Mi parcela y Ajustes y aprendizaje) enseñan a la app qué funciona y qué no en tu zona.'},
 en:{title:'Field and weather',sub:'The calendar also guided sowing and harvest. This joins the Mexica milpa, the almanac planting Moon and the weather where you are.',
  useLoc:'Use my location',search:'Search city or region',go:'Search',none:'Choose a place to see the weather and frost dates.',noRes:'No results',
  today:'Today',week:'Next 7 days',rain:'rain',frost:'Typical frost dates',lastF:'Last spring frost',firstF:'First autumn frost',free:'frost-free days',
  noFrost:'Frost is rare here: you can plant almost all year.',frostCalc:'Calculating frost dates…',frostErr:'Could not calculate frost dates right now.',
  toFirst:n=>`About ${n} days until the typical first frost.`,afterFirst:'The typical first frost has passed: cold season.',beforeLast:n=>`About ${n} days until the typical last frost: protect tender plants.`,safe:'The typical last frost has passed: safe to plant tender crops.',
  milpa:'Today in the milpa',stage:{prep:'Prepare the soil',sow:'Sowing',dry:'Waiting for rain',grow:'The milpa grows',ripen:'Fruit ripens',harvest:'Harvest',store:'Store the grain',rest:'Rest'},
  moonT:'Planting Moon',moonQ:['Waxing Moon: leafy crops (lettuce, spinach, herbs).','Before the full Moon: fruiting crops above ground (maize, beans, squash, tomatoes).','Waning Moon: roots and bulbs (potato, carrot, onion).','Last days of the Moon: rest, weed, prune and compost.'],
  moonNote:'Almanac tradition; not scientifically proven.',
  upd:'Weather updated at',moved:'Somewhere else now? Tap “Use my location”; otherwise your saved place stays and GPS is never used in the background.',
  units:'°C / °F',wx:{0:'Clear',1:'Partly cloudy',3:'Cloudy',45:'Fog',51:'Drizzle',61:'Rain',71:'Snow',80:'Showers',95:'Storm'},
  note:'Live forecast from Open-Meteo. The veintena and farming texts describe central Mexico (an approximate summary of colonial sources). Anywhere else, your own data and records (My plot and Settings and learning) teach the app what works and what does not in your area.'}
};
['es','en'].forEach(l=>tcAll(FT[l],['sub','none','noFrost','frostCalc','frostErr','toFirst','afterFirst','beforeLast','safe','moonQ','moonNote','upd','moved','note','units']));
FT.nah={...FT.es,title:'Milpan huan Ehecatl'};
const FARM=[
 ['prep','Se piden las aguas a Tláloc y se preparan las milpas antes de sembrar.','Prayers for water to Tlaloc; the fields are prepared before sowing.'],
 ['prep','Renovación de la tierra en primavera: despiertan los campos.','Spring renewal of the earth: the fields wake up.'],
 ['sow','Primeras siembras y ofrendas de las primeras flores y semillas.','First sowing and offerings of the first flowers and seeds.'],
 ['sow','Se bendicen las semillas de maíz: tiempo pleno de siembra.','Maize seed is blessed: the main sowing season.'],
 ['dry','Pleno tiempo seco: lo sembrado espera la lluvia.','Deep dry season: what was sown waits for the rain.'],
 ['grow','Llegan las lluvias; se come etzalli, guiso de maíz y frijol.','The rains arrive; people eat etzalli, a stew of maize and beans.'],
 ['grow','Crece la milpa; fiesta de los señores y de la sal.','The milpa grows; feast of the lords and of salt.'],
 ['grow','Maíz tierno (xilotl) y la diosa Xilonen: primeros elotes.','Tender maize (xilotl) and the goddess Xilonen: the first green ears.'],
 ['grow','Ofrenda de flores mientras la milpa sigue creciendo.','Offering of flowers while the milpa keeps growing.'],
 ['ripen','Cae el fruto: madura la cosecha.','The fruit falls: the harvest ripens.'],
 ['harvest','Se barren caminos y tierra; empieza la cosecha del maíz (Toci, Chicomecóatl).','Roads and earth are swept; the maize harvest begins (Toci, Chicomecoatl).'],
 ['harvest','Llegada de los dioses; continúa la cosecha.','Arrival of the gods; the harvest continues.'],
 ['store','Fiesta de los cerros y del agua; se guardan los granos.','Feast of the hills and of water; the grain is stored.'],
 ['store','Tiempo de caza; el grano ya está almacenado.','Hunting season; the grain is already stored.'],
 ['store','Fiesta de Huitzilopochtli con lo cosechado: el almacén está lleno.','Feast of Huitzilopochtli with the harvest: the stores are full.'],
 ['rest','Se espera el descenso del agua; la tierra reposa.','The descent of the water is awaited; the land rests.'],
 ['rest','Tiempo de guardar y reparar durante el frío.','A time to store and mend during the cold.'],
 ['prep','Renacimiento: se prepara el nuevo ciclo de siembra.','Rebirth: the next sowing cycle is prepared.']
];
const NEMO=['rest','Cinco días baldíos: el campo descansa y no se empieza nada importante.','Five empty days: the field rests and nothing important is begun.'];
const STAGE_COL={prep:'#8a6a3a',sow:'#c9a23a',dry:'#b86a2a',grow:'#3aa86a',ripen:'#e0a02a',harvest:'#d63a2a',store:'#7a5ad0',rest:'#4a6a8a'};
const ctx=()=>window.__ctx; const $=s=>document.querySelector(s);
const escF=x=>String(x==null?'':x).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let loc=null, wx=null, frost=null, unitF=null, wxAt=0;
const Q=new URLSearchParams(location.search), MEM={};
if(Q.has('lat')&&Q.has('lon')) loc={name:(Q.get('n')||'').slice(0,60),lat:+Q.get('lat'),lon:+Q.get('lon'),cc:(Q.get('cc')||'').replace(/[^A-Za-z]/g,'').slice(0,2)};
if(loc&&!(isFinite(loc.lat)&&isFinite(loc.lon)&&Math.abs(loc.lat)<=90&&Math.abs(loc.lon)<=180)) loc=null;
if(Q.has('u')) unitF=Q.get('u')==='f';
function saveURL(){ try{ const q=new URLSearchParams(location.search); if(loc){ q.set('lat',loc.lat.toFixed(3)); q.set('lon',loc.lon.toFixed(3)); q.set('n',loc.name); q.set('cc',loc.cc||''); } if(unitF!==null) q.set('u',unitF?'f':'c'); history.replaceState(null,'','?'+q.toString()); }catch(e){} }
const FL=()=>FT[ctx().lang]||FT.es;
const loc2=()=>window.__L?window.__L.c:(ctx().lang==='en'?'en-US':'es-MX');
const tmp=c=>unitF?Math.round(c*9/5+32)+'°':Math.round(c)+'°';
function wxText(code){ const T=FL().wx; if(code===0)return T[0]; if(code<=2)return T[1]; if(code===3)return T[3]; if(code<=48)return T[45]; if(code<=57)return T[51]; if(code<=67)return T[61]; if(code<=77||code===85||code===86)return T[71]; if(code<=82)return T[80]; return T[95]; }
function wxIcon(code){
  const cloud='<path d="M7 18h10a4 4 0 0 0 .6-7.95A5.5 5.5 0 0 0 7 9.6 4.2 4.2 0 0 0 7 18z" fill="#cfe3ee" stroke="#5a7a8a" stroke-width="1"/>';
  if(code===0) return '<circle cx="12" cy="12" r="5" fill="#f2c76b" stroke="#8a5a14"/>'+[0,45,90,135,180,225,270,315].map(a=>{const r=a*Math.PI/180;return `<line x1="${12+8*Math.sin(r)}" y1="${12-8*Math.cos(r)}" x2="${12+10.5*Math.sin(r)}" y2="${12-10.5*Math.cos(r)}" stroke="#f2c76b" stroke-width="1.6"/>`}).join('');
  if(code<=2) return '<circle cx="9" cy="9" r="4" fill="#f2c76b"/>'+cloud;
  if(code===3||code<=48) return cloud;
  if(code<=67||(code>=80&&code<=82)) return cloud+'<path d="M9 20l-1 3M13 20l-1 3M17 20l-1 3" stroke="#3aa8c8" stroke-width="1.6"/>';
  if(code<=77||code===85||code===86) return cloud+'<circle cx="9" cy="21" r="1.2" fill="#fff"/><circle cx="13" cy="22" r="1.2" fill="#fff"/><circle cx="17" cy="21" r="1.2" fill="#fff"/>';
  return cloud+'<path d="M13 18l-3 4h3l-2 3" stroke="#f2c76b" stroke-width="1.6" fill="none"/>';
}
function dstr(doyS,south){ // doy de temporada -> fecha
  let d=Math.round(doyS)+(south?-181:0); d=((d%365)+365)%365; const dt=new Date(Date.UTC(2001,0,1+d)); return tc(dt.toLocaleDateString(loc2(),{day:'numeric',month:'short',timeZone:'UTC'}));
}
async function getFrost(){
  if(!loc) return; const key='mx_frost_'+loc.lat.toFixed(1)+'_'+loc.lon.toFixed(1);
  if(MEM[key]){ frost=MEM[key]; return; }
  frost='loading'; renderField();
  try{
    const y1=new Date().getFullYear()-1, y0=y1-4;
    const r=await fetch(`https://archive-api.open-meteo.com/v1/archive?latitude=${loc.lat}&longitude=${loc.lon}&start_date=${y0}-01-01&end_date=${y1}-12-31&daily=temperature_2m_min,precipitation_sum&timezone=auto`);
    if(!r.ok) throw 0; const j=await r.json(); const south=loc.lat<0, per={};
    j.daily.time.forEach((t,i)=>{ const v=j.daily.temperature_2m_min[i]; if(v==null||v>0) return; const [y,m,d]=t.split('-').map(Number);
      const doy=Math.round((Date.UTC(y,m-1,d)-Date.UTC(y,0,0))/86400000); const sd=south?(doy+181)%365:doy; const key2=south&&doy>184?y+1:y; (per[key2]=per[key2]||[]).push(sd); });
    const mid=south?181:181; const lasts=[],firsts=[];
    Object.values(per).forEach(a=>{ const sp=a.filter(x=>x<=mid), fa=a.filter(x=>x>mid); if(sp.length) lasts.push(Math.max(...sp)); if(fa.length) firsts.push(Math.min(...fa)); });
    const med=a=>a.sort((x,y)=>x-y)[Math.floor(a.length/2)]; const pr=j.daily.precipitation_sum||[]; const annual=pr.length?Math.round(pr.reduce((x,y)=>x+(y||0),0)/5):null; let mon=null; if(pr.length){ mon=Array(12).fill(0); j.daily.time.forEach((t,i)=>{ mon[+t.slice(5,7)-1]+=(pr[i]||0); }); mon=mon.map(x=>Math.round(x/5)); }
    frost = (lasts.length<3&&firsts.length<3)?{none:true,south,annual,mon}:{none:false,south,annual,mon,last:lasts.length?med(lasts):0,first:firsts.length?med(firsts):365};
    MEM[key]=frost;
  }catch(e){ frost='err'; }
}
async function getWx(){
  if(!loc) return; wx=null;
  try{ const r=await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${loc.lat}&longitude=${loc.lon}&current=temperature_2m,weather_code&hourly=soil_temperature_6cm,soil_moisture_3_to_9cm&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,precipitation_sum,sunshine_duration,daylight_duration&timezone=auto&forecast_days=7&past_days=30`);
    const j=await r.json(), d=j.daily, k=d.time.length-7, cut={}; for(const key of Object.keys(d)) cut[key]=d[key].slice(k);
    const hi=j.hourly.time.indexOf(j.current.time.slice(0,13)+':00');
    const sh=d.sunshine_duration.slice(0,k).filter(x=>x!=null), dh=d.daylight_duration.slice(0,k).filter(x=>x!=null); const avg=a=>a.length?a.reduce((x,y)=>x+y,0)/a.length/3600:null;
    wxAt=Date.now(); wx={elev:j.elevation,sunH:avg(sh),dayH:avg(dh),current:j.current,daily:cut,pastRain:d.precipitation_sum.slice(0,k).reduce((x,y)=>x+(y||0),0),pastDays:k,soilT:hi>=0?j.hourly.soil_temperature_6cm[hi]:null,soilM:hi>=0?j.hourly.soil_moisture_3_to_9cm[hi]:null}; }catch(e){ wx='err'; }
}
let soil=null;
async function getSoil(){
  if(!loc) return; const key='soil_'+loc.lat.toFixed(2)+'_'+loc.lon.toFixed(2); if(MEM[key]){ soil=MEM[key]; return; } soil=null;
  try{ const r=await fetch(`https://rest.isric.org/soilgrids/v2.0/properties/query?lon=${loc.lon}&lat=${loc.lat}&property=clay&property=sand&property=phh2o&property=soc&depth=5-15cm&value=mean`); if(!r.ok) throw 0; const j=await r.json(); const o={};
    j.properties.layers.forEach(L=>{ const v=L.depths[0].values.mean; if(v!=null) o[L.name]=v/L.unit_measure.d_factor; });
    soil=(o.clay==null&&o.sand==null&&o.phh2o==null)?'none':{clay:o.clay,sand:o.sand,ph:o.phh2o,soc:o.soc}; }catch(e){ soil='none'; }
  MEM[key]=soil;
}
let wxBusy=false;
/* Al volver a la página: solo refresca el clima si tiene más de 1 hora. No usa el GPS ni corre en segundo plano. */
document.addEventListener('visibilitychange',async()=>{
  if(document.visibilityState!=='visible'||!loc||wxBusy||!wxAt||Date.now()-wxAt<3600e3) return;
  wxBusy=true; const keep=wx, keepAt=wxAt;
  try{ await getWx(); if(wx==='err'||!wx){ wx=keep; wxAt=keepAt; } renderField(); }finally{ wxBusy=false; }
});
async function setLoc(l){ loc=l; if(unitF===null){ unitF=l.cc==='US'; } saveURL(); frost=null; renderField(); await Promise.all([getWx(),getFrost(),getSoil()]); renderField(); }
function renderField(){
  const root=$('#field'); if(!root) return; const T=FL(); const c=ctx().compute(ctx().cur.y,ctx().cur.m,ctx().cur.d);
  const [stage,es,en]=c.nemo?NEMO:FARM[c.vIdx]; const vn=c.nemo?'Nemontemi':VEINTENAS[c.vIdx].n;
  const m=ctx().moonInfo(ctx().cur), q=Math.min(3,Math.floor(m.f*4));
  const bar=FARM.map((f,i)=>`<i style="background:${STAGE_COL[f[0]]};${!c.nemo&&i===c.vIdx?'outline:2px solid #fff3d6;transform:scaleY(1.5)':''}" title="${VEINTENAS[i].n}"></i>`).join('')+`<i style="background:${STAGE_COL.rest};opacity:.5;${c.nemo?'outline:2px solid #fff3d6':''}" title="Nemontemi"></i>`;
  let wh='';
  if(!loc) wh=`<p class="fnone">${T.none}</p>`;
  else if(wx==null) wh='<p class="fnone">…</p>';
  else if(wx==='err') wh='<p class="fnone">No se pudo cargar el clima.</p>';
  else { const cu=wx.current, d=wx.daily;
    wh=`<div class="wnow"><svg viewBox="0 0 24 28" width="54" height="54">${wxIcon(cu.weather_code)}</svg><div><div class="wtemp">${tmp(cu.temperature_2m)}</div><div class="wdesc">${wxText(cu.weather_code)} · ${escF(loc.name)}</div></div></div>
    <div class="wweek">${d.time.map((t,i)=>{const dt=new Date(t+'T12:00:00');return `<div class="wday"><b>${i===0?T.today:tc(dt.toLocaleDateString(loc2(),{weekday:'short'}))}</b><svg viewBox="0 0 24 28" width="30" height="30">${wxIcon(d.weather_code[i])}</svg><span>${tmp(d.temperature_2m_max[i])}</span><small>${tmp(d.temperature_2m_min[i])}</small><em>${d.precipitation_probability_max[i]??0}%</em></div>`}).join('')}</div>`; }
  let fh='';
  if(loc){ if(frost==='loading'||frost==null) fh=`<p class="fnone">${T.frostCalc}</p>`; else if(frost==='err') fh=`<p class="fnone">${T.frostErr}</p>`;
    else if(frost.none) fh=`<p>${T.noFrost}</p>`;
    else { const now=new Date(), doy=Math.round((Date.UTC(now.getFullYear(),now.getMonth(),now.getDate())-Date.UTC(now.getFullYear(),0,0))/86400000), sd=frost.south?(doy+181)%365:doy;
      let msg; if(sd<frost.last) msg=T.beforeLast(frost.last-sd); else if(sd>=frost.first) msg=T.afterFirst; else if(frost.first-sd<=60) msg=T.toFirst(frost.first-sd); else msg=T.safe;
      fh=`<dl class="frostdl"><div><dt>${T.lastF}</dt><dd>${dstr(frost.last,frost.south)}</dd></div><div><dt>${T.firstF}</dt><dd>${dstr(frost.first,frost.south)}</dd></div><div><dt>${T.free}</dt><dd>~${frost.first-frost.last}</dd></div></dl><p>${msg}</p>`; } }
  root.innerHTML=`<h2>${T.title}</h2><p class="skysub">${T.sub}</p>
   <div class="locrow"><button class="pill" id="useLoc" data-testid="button-use-location">${T.useLoc}</button><form id="locForm" class="locform"><input id="locQ" type="search" placeholder="${T.search}" data-testid="input-location" autocomplete="off"><button class="pill" type="submit">${T.go}</button></form><button class="pill" id="unitBtn" data-testid="button-units">${unitF?'°F':'°C'}</button></div><ul id="locRes" class="locres"></ul>
   <div class="fgrid">
    <article class="fcard"><h3>${T.week}</h3>${wh}${loc?`<h4>${T.frost}</h4>${fh}`:''}</article>
    <article class="fcard"><h3>${T.milpa}</h3><div class="stagebadge" style="background:${STAGE_COL[stage]}">${T.stage[stage]}</div><p><b>${vn}</b></p><p>${ctx().lang==='en'?en:es}</p><div class="stagebar" aria-hidden="true">${bar}</div>
     <h4>${T.moonT}</h4><p>${T.moonQ[q]}</p><p class="fine">${T.moonNote}</p></article>
   </div><p class="fine">${T.note}</p>${wxAt?`<p class="fine">${T.upd} ${new Date(wxAt).toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'})}. ${T.moved}</p>`:''}`;
  $('#useLoc').onclick=()=>{ if(!navigator.geolocation){ alert('No geolocation'); return; }
    navigator.geolocation.getCurrentPosition(async p=>{ const lat=p.coords.latitude, lon=p.coords.longitude; let name='', cc='';
      try{ const r=await fetch(`https://api.bigdatacloud.net/data/reverse-client?latitude=${lat}&longitude=${lon}&localityLanguage=${ctx().lang==='en'?'en':'es'}`); const j=await r.json(); name=j.city||j.locality||j.principalSubdivision||''; cc=j.countryCode||''; }catch(e){}
      setLoc({name:name||`${lat.toFixed(2)}, ${lon.toFixed(2)}`,lat,lon,cc}); },()=>{ $('#locRes').innerHTML=`<li class="locempty">${ctx().lang==='en'?'Location denied. Search a place instead.':'Ubicación no permitida. Busca un lugar.'}</li>`; },{timeout:10000}); };
  $('#locForm').onsubmit=async e=>{ e.preventDefault(); const q=$('#locQ').value.trim(); if(!q) return;
    try{ const r=await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(q)}&count=6&language=${ctx().lang==='en'?'en':'es'}`); const j=await r.json(); const ul=$('#locRes');
      ul.innerHTML=(j.results||[]).map((x,i)=>`<li><button class="pill" data-i="${i}">${escF(x.name)}${x.admin1?', '+escF(x.admin1):''}, ${escF(x.country||'')}</button></li>`).join('')||`<li class="locempty">${T.noRes}</li>`;
      ul.querySelectorAll('button').forEach(b=>b.onclick=()=>{ const x=j.results[+b.dataset.i]; setLoc({name:x.name,lat:x.latitude,lon:x.longitude,cc:x.country_code||''}); }); }catch(e){} };
  const en2=ctx().lang==='en'; $('.locrow').insertAdjacentHTML('afterend',`<details class="plotbox"><summary>${en2?'Enter a Place by Hand':'Escribir un Lugar a Mano'}</summary><div class="plotgrid"><label>${en2?'Name':'Nombre'}<input id="mlN" type="text" maxlength="40"></label><label>${en2?'Latitude':'Latitud'}<input id="mlA" type="number" step="any" inputmode="decimal" placeholder="19.43"></label><label>${en2?'Longitude':'Longitud'}<input id="mlO" type="number" step="any" inputmode="decimal" placeholder="-99.13"></label></div><button class="pill" id="mlGo">${en2?'Use This Place':'Usar Este Lugar'}</button></details>`);
  $('#mlGo').onclick=()=>{ const la=parseFloat($('#mlA').value), lo=parseFloat($('#mlO').value); if(!(la>=-90&&la<=90&&lo>=-180&&lo<=180)){ alert(en2?'Latitude -90 to 90 and longitude -180 to 180.':'Latitud de -90 a 90 y longitud de -180 a 180.'); return; } setLoc({name:$('#mlN').value.trim()||`${la.toFixed(2)}, ${lo.toFixed(2)}`,lat:la,lon:lo,cc:''}); };
  $('#unitBtn').onclick=()=>{ unitF=!unitF; saveURL(); renderField(); };
  if(window.renderCrops) window.renderCrops();
}
window.renderField=renderField; window.__field={get loc(){return loc},get wx(){return wx},get frost(){return frost},get soil(){return soil}};
renderField(); if(loc){ if(unitF===null) unitF=loc.cc==='US'; Promise.all([getWx(),getFrost(),getSoil()]).then(renderField); }
})();
