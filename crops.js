/* ---------- Qué sembrar aquí: análisis de clima + rotación sin fin ---------- */
(function(){
const $=s=>document.querySelector(s), ctx=()=>window.__ctx, F=()=>window.__field;
// g: leg=fija nitrógeno, heavy=consume mucho, root=raíces/bulbos, light=hojas ligeras, rest=abono verde, peren=perenne
// soilMin/soilMax: temperatura del suelo para germinar (°C); tmin: temperatura mínima del aire que aguanta; tmax: media máxima tolerable; w: necesidad de agua 1 baja, 2 media, 3 alta
const CROPS=[
 {id:'frijol',es:'Frijol',en:'Beans',g:'leg',soilMin:15,tmin:2,tmax:32,days:70,w:2,why:['Fija nitrógeno del aire en la tierra: alimenta al siguiente cultivo.','Fixes nitrogen from the air into the soil: it feeds the next crop.']},
 {id:'haba',es:'Haba',en:'Fava bean',g:'leg',soilMin:5,soilMax:20,tmin:-6,tmax:24,days:120,w:2,why:['Legumbre de clima fresco: fija nitrógeno y aguanta el frío.','Cool-season legume: fixes nitrogen and tolerates cold.']},
 {id:'chicharo',es:'Chícharo',en:'Peas',g:'leg',soilMin:5,soilMax:22,tmin:-4,tmax:24,days:65,w:2,why:['Legumbre rápida de clima fresco que deja nitrógeno.','Fast cool-season legume that leaves nitrogen behind.']},
 {id:'maiz',sun:1,es:'Maíz',en:'Maize',g:'heavy',soilMin:12,tmin:2,tmax:34,days:100,w:2,why:['Consume mucho nitrógeno; va bien después de una legumbre. Su tallo sirve de tutor del frijol.','Uses a lot of nitrogen; good after a legume. Its stalk supports beans.']},
 {id:'calabaza',sun:1,es:'Calabaza',en:'Squash',g:'heavy',soilMin:15,tmin:2,tmax:34,days:90,w:2,why:['Sus hojas anchas cubren el suelo, guardan humedad y frenan la maleza.','Broad leaves cover the soil, hold moisture and suppress weeds.']},
 {id:'jitomate',sun:1,es:'Jitomate',en:'Tomato',g:'heavy',soilMin:15,tmin:2,tmax:32,days:90,w:2,why:['Gran consumidor de nutrientes: no repetir en la misma cama seguido.','Heavy feeder: do not repeat in the same bed back to back.']},
 {id:'chile',sun:1,es:'Chile',en:'Chili pepper',g:'heavy',soilMin:18,tmin:4,tmax:35,days:100,w:2,why:['Pide suelo cálido; consume bastantes nutrientes.','Needs warm soil; uses a good amount of nutrients.']},
 {id:'col',es:'Col rizada',en:'Kale',g:'heavy',soilMin:5,soilMax:25,tmin:-8,tmax:26,days:60,w:2,why:['Aguanta el frío y toma mucho nitrógeno; buena tras legumbres.','Cold-hardy and takes a lot of nitrogen; good after legumes.']},
 {id:'zanahoria',es:'Zanahoria',en:'Carrot',g:'root',soilMin:7,soilMax:28,tmin:-3,tmax:28,days:75,w:2,why:['Sus raíces aflojan la tierra y piden poco nitrógeno.','Its roots loosen the soil and need little nitrogen.']},
 {id:'cebolla',es:'Cebolla',en:'Onion',g:'root',soilMin:7,soilMax:28,tmin:-6,tmax:30,days:120,w:2,why:['Poco exigente en nitrógeno; ayuda a espantar plagas.','Low nitrogen demand; helps deter pests.']},
 {id:'ajo',es:'Ajo',en:'Garlic',g:'root',soilMin:4,soilMax:18,tmin:-15,tmax:28,days:240,w:1,why:['Se siembra al enfriar el suelo y pasa el invierno bajo tierra.','Planted as the soil cools; overwinters underground.']},
 {id:'papa',es:'Papa',en:'Potato',g:'root',soilMin:8,soilMax:22,tmin:-1,tmax:26,days:100,w:2,why:['Rompe el suelo compacto y limpia la cama para el siguiente cultivo.','Breaks up compacted soil and cleans the bed for the next crop.']},
 {id:'camote',sun:1,es:'Camote',en:'Sweet potato',g:'root',soilMin:18,tmin:6,tmax:38,days:120,w:1,why:['Ama el calor, tolera poca lluvia y cubre el suelo.','Loves heat, tolerates low rain and covers the soil.']},
 {id:'lechuga',es:'Lechuga y espinaca',en:'Lettuce and spinach',g:'light',soilMin:4,soilMax:24,tmin:-4,tmax:24,days:45,w:2,why:['Ciclo corto y poco exigente: llena huecos entre cultivos.','Short cycle and undemanding: fills gaps between crops.']},
 {id:'rabano',es:'Rábano',en:'Radish',g:'light',soilMin:5,soilMax:26,tmin:-3,tmax:26,days:30,w:2,why:['Muy rápido; sirve para marcar surcos y airear la tierra.','Very fast; marks rows and aerates the soil.']},
 {id:'amaranto',sun:1,es:'Amaranto',en:'Amaranth',g:'light',soilMin:16,tmin:2,tmax:40,days:100,w:1,why:['Grano mexica que aguanta sequía y calor con poca agua.','Aztec grain that handles drought and heat with little water.']},
 {id:'mijo',sun:1,es:'Mijo o sorgo',en:'Millet or sorghum',g:'light',soilMin:18,tmin:4,tmax:42,days:90,w:1,why:['Grano para tierras secas y calientes; raíces profundas.','Grain for dry, hot land; deep roots.']},
 {id:'veza',es:'Veza o trébol (abono verde)',en:'Vetch or clover (cover crop)',g:'rest',soilMin:5,tmin:-12,tmax:30,days:90,w:1,why:['Descanso activo: fija nitrógeno, tapa el suelo y se entierra como abono.','Active rest: fixes nitrogen, covers the soil and is dug in as fertilizer.']},
 {id:'centeno',es:'Centeno (abono verde)',en:'Rye (cover crop)',g:'rest',soilMin:3,soilMax:22,tmin:-25,tmax:28,days:120,w:1,why:['Descanso activo: sus raíces sujetan la tierra y suman materia orgánica.','Active rest: roots hold the soil and add organic matter.']},
 {id:'nopal',es:'Nopal',en:'Prickly pear',g:'peren',soilMin:10,tmin:-6,tmax:45,days:0,w:1,why:['Perenne del desierto: casi no necesita agua y protege el suelo de la erosión.','Desert perennial: needs almost no water and protects soil from erosion.']}
];
const G={leg:['Fija nitrógeno','Fixes nitrogen'],heavy:['Consume mucho','Heavy feeder'],root:['Raíces y bulbos','Roots and bulbs'],light:['Ligero','Light feeder'],rest:['Descanso activo','Active rest'],peren:['Perenne','Perennial']};
const TX={
 es:{title:'Qué sembrar aquí',sub:'El análisis usa el clima en vivo de tu lugar: temperatura del suelo, lluvia de los últimos 30 días, pronóstico y heladas típicas. Es una guía general, no un plan de finca.',
  pick:'Elige un lugar arriba para ver qué sembrar.',loading:'Analizando el lugar…',
  clim:{arid:'Árido',semi:'Semiárido',sub:'Templado Húmedo',wet:'Muy Húmedo'},
  sum:(c,a,st,sm)=>`${c?`Clima: ${c}${a!=null?` · ${a} mm de lluvia al año`:''} · `:''}Suelo a ${st}`+(sm!=null?` · Humedad ${sm}%`:''),
  stage:'Etapa local',stages:{rest:'Descanso: la tierra espera',sow:'Siembra',grow:'Crece el cultivo',harvest:'Cosecha',dry:'Tiempo seco',wet:'Tiempo de lluvias'},
  plant:'Sembrar ahora',irr:'Sembrar con riego',wait:'Esperar',no:'No ahora',
  r:{ok:'Suelo y aire adecuados.',cold:(t,m)=>`Suelo muy frío (${t}°C, pide al menos ${m}°C).`,warm:(t,m)=>`Suelo muy caliente (${t}°C, mejor menos de ${m}°C).`,frost:m=>`Riesgo de helada en el pronóstico (mínima ${m}°C).`,heat:m=>`Demasiado calor esta semana (media ${m}°C).`,late:d=>`No alcanza a madurar: faltan ${d} días para la primera helada.`,over:'La temporada sin helada ya terminó.',dry:(w,n)=>`Llueve poco (${w} mm por semana, pide ${n}): hace falta regar.`,ok2:'Llueve lo suficiente.',lowsun:h=>`Ojo: hay poco sol (${h} h al día).`,norain:(w,n)=>`Llueve poco (${w} mm por semana, pide ${n}) y marcaste que no hay riego: espera la lluvia.`,big:'Pide mucho espacio: no cabe en maceta.',repeat:'Ya estuvo en esa cama hace poco: mejor rota.'},
  f:{elev:'Altitud',sun:'Sol (promedio 30 días)',soil:'Suelo',dry:'Meses secos',nosoil:'sin dato público aquí',nodry:'ninguno',
   elevTip:e=>e>2000?'Alto y fresco: las noches frías pesan más.':e>800?'Altura media: clima templado.':'Bajo: más calor.',
   sunTip:(s,d)=>d?`${Math.round(s/d*100)}% de las horas de luz.`:'',
   tex:{sandy:'arenoso',clay:'arcilloso',loam:'franco'},texTip:{sandy:'Drena rápido: riega poco y seguido, añade composta.',clay:'Retiene agua: cuida el encharcamiento y afloja con raíces y composta.',loam:'Equilibrado: el mejor para casi todo.'},
   acid:'Suelo ácido: ayuda agregar cal o ceniza.',alk:'Suelo alcalino: ayuda la composta y la materia orgánica.',phok:'pH adecuado.',
   dryTip:n=>n?'Meses con menos de 30 mm de lluvia: planea riego.':'Llueve parejo todo el año.'},
  more:'Ver lo que no conviene ahora',
  pl:{title:'Mi parcela',sub:'Todo es opcional. Lo que no cambies se calcula con datos públicos.',w:'Agua',wo:{auto:'Automático (se asume riego donde hace falta)',rain:'Solo lluvia',irr:'Tengo riego, pozo o cubetas'},s:'Horas de sol directo',sph:'ej. 6',sp:'Espacio',spo:{pot:'Maceta',bed:'Cama elevada',yard:'Patio o huerto',field:'Campo'},so:'Suelo',soo:{auto:'Automático (mapa público)',sandy:'Arenoso y suelto',clay:'Arcilloso y duro',loam:'Oscuro y desmenuzable'},g:'Meta',go:{food:'Comida para la casa',sell:'Vender',soil:'Mejorar el suelo',mexica:'Cultivos mexicas'}},
  jr:{title:'Diario de mi cosecha',sub:'Anota lo que siembras y cosechas en cada cama. La rotación lo usa para decirte qué sigue.',add:'Agregar cama',name:'Nombre de la cama',def:'Cama',log:'Registrar siembra',crop:'Cultivo',empty:'Esta cama aún no tiene registros.',del:'Quitar cama',bed:'Cama',manual:'Elegir a mano',ago:d=>d<=0?'hoy':d===1?'hace 1 día':`hace ${d} días`,rest2:'Dos cultivos exigentes seguidos: toca raíces o descanso con abono verde.',max:'Máximo 40 camas.'},
  rot:'Rotación sin fin',rotSub:'Una cama que siempre da y siempre descansa. Elige lo último que sembraste en esa cama.',last:'Lo último que sembré',
  gnames:{leg:'Legumbres (fijan nitrógeno)',heavy:'Cultivos que consumen mucho',root:'Raíces y bulbos',light:'Hojas y granos ligeros',rest:'Descanso con abono verde'},
  next:'Lo que sigue',why:{leg:'Los cultivos que consumen mucho aprovechan el nitrógeno que dejó la legumbre.',heavy:'Después de un cultivo exigente, las raíces piden menos nitrógeno y aflojan la tierra.',root:'Tras las raíces conviene dejar descansar la cama con abono verde que repone la tierra.',light:'Un cultivo ligero deja la tierra lista: ahora una legumbre la vuelve a nutrir.',rest:'La tierra ya descansó y tiene materia orgánica: una legumbre arranca el ciclo otra vez.'},
  cycle:'Ciclo: legumbre, cultivo exigente, raíces, descanso con abono verde, y vuelta a empezar.',
  three:'Milpa: maíz, frijol y calabaza juntos se ayudan: el maíz sostiene al frijol, el frijol alimenta la tierra y la calabaza la cubre.',
  none:'Nada de este grupo conviene sembrarse ahora; mira el análisis de arriba.',
  note:'Los datos vienen de Open-Meteo y las reglas de cultivos son valores generales. Pregunta a un productor local o a tu extensión agrícola para suelo y microclima.'},
 en:{title:'What to plant here',sub:'The analysis uses live weather at your place: soil temperature, rain of the last 30 days, forecast and typical frost. It is general guidance, not a farm plan.',
  pick:'Choose a place above to see what to plant.',loading:'Analyzing the place…',
  clim:{arid:'Arid',semi:'Semi-Arid',sub:'Temperate Humid',wet:'Very Humid'},
  sum:(c,a,st,sm)=>`${c?`Climate: ${c}${a!=null?` · ${a} mm of rain per year`:''} · `:''}Soil at ${st}`+(sm!=null?` · Moisture ${sm}%`:''),
  stage:'Local stage',stages:{rest:'Rest: the land waits',sow:'Sowing',grow:'Crops are growing',harvest:'Harvest',dry:'Dry season',wet:'Rainy season'},
  plant:'Plant now',irr:'Plant with irrigation',wait:'Wait',no:'Not now',
  r:{ok:'Soil and air are right.',cold:(t,m)=>`Soil too cold (${t}°C, needs at least ${m}°C).`,warm:(t,m)=>`Soil too warm (${t}°C, better under ${m}°C).`,frost:m=>`Frost risk in the forecast (low ${m}°C).`,heat:m=>`Too hot this week (average ${m}°C).`,late:d=>`Will not mature in time: ${d} days to the first frost.`,over:'The frost-free season is already over.',dry:(w,n)=>`Little rain (${w} mm per week, needs ${n}): irrigation needed.`,ok2:'Enough rain.',lowsun:h=>`Note: little sunshine (${h} h per day).`,norain:(w,n)=>`Little rain (${w} mm per week, needs ${n}) and you marked no irrigation: wait for rain.`,big:'Needs a lot of space: will not fit in a pot.',repeat:'Was in that bed recently: better to rotate.'},
  f:{elev:'Altitude',sun:'Sun (30-day average)',soil:'Soil',dry:'Dry months',nosoil:'no public data here',nodry:'none',
   elevTip:e=>e>2000?'High and cool: cold nights matter more.':e>800?'Mid altitude: mild climate.':'Low: warmer.',
   sunTip:(s,d)=>d?`${Math.round(s/d*100)}% of daylight hours.`:'',
   tex:{sandy:'sandy',clay:'clay',loam:'loam'},texTip:{sandy:'Drains fast: water little and often, add compost.',clay:'Holds water: watch for waterlogging and loosen with roots and compost.',loam:'Balanced: the best for almost everything.'},
   acid:'Acidic soil: lime or ash helps.',alk:'Alkaline soil: compost and organic matter help.',phok:'pH is fine.',
   dryTip:n=>n?'Months under 30 mm of rain: plan irrigation.':'Rain is steady all year.'},
  more:'Show what does not suit now',
  pl:{title:'My plot',sub:'Everything is optional. Whatever you do not change is calculated from public data.',w:'Water',wo:{auto:'Automatic (irrigation assumed where needed)',rain:'Rain only',irr:'I have irrigation, a well or buckets'},s:'Hours of direct sun',sph:'e.g. 6',sp:'Space',spo:{pot:'Pot',bed:'Raised bed',yard:'Yard or garden',field:'Field'},so:'Soil',soo:{auto:'Automatic (public map)',sandy:'Sandy and loose',clay:'Clay and hard',loam:'Dark and crumbly'},g:'Goal',go:{food:'Food for home',sell:'To sell',soil:'Improve the soil',mexica:'Mexica crops'}},
  jr:{title:'Harvest journal',sub:'Log what you plant and harvest in each bed. The rotation uses it to tell you what comes next.',add:'Add bed',name:'Bed name',def:'Bed',log:'Log planting',crop:'Crop',empty:'This bed has no entries yet.',del:'Remove bed',bed:'Bed',manual:'Pick by hand',ago:d=>d<=0?'today':d===1?'1 day ago':`${d} days ago`,rest2:'Two heavy feeders in a row: time for roots or a rest with a cover crop.',max:'Maximum 40 beds.'},
  rot:'Endless rotation',rotSub:'A bed that always gives and always rests. Pick what you last grew in that bed.',last:'What I last grew',
  gnames:{leg:'Legumes (fix nitrogen)',heavy:'Heavy feeders',root:'Roots and bulbs',light:'Light leaves and grains',rest:'Rest with cover crops'},
  next:'Next up',why:{leg:'Heavy feeders use the nitrogen the legume left behind.',heavy:'After a demanding crop, roots need less nitrogen and loosen the soil.',root:'After roots, let the bed rest with a cover crop that restores the soil.',light:'A light crop leaves the soil ready: now a legume feeds it again.',rest:'The soil has rested and gained organic matter: a legume starts the cycle again.'},
  cycle:'Cycle: legume, heavy feeder, roots, rest with cover crop, then start again.',
  three:'Milpa: maize, beans and squash together help each other: maize holds the beans, beans feed the soil and squash covers it.',
  none:'Nothing in this group suits planting now; see the analysis above.',
  note:'Data comes from Open-Meteo and the crop rules are general values. Ask a local grower or agricultural extension about your soil and microclimate.'}
};
CROPS.forEach(c=>{ c.es=tc(c.es); c.en=tc(c.en); }); tcAll(G); ['es','en'].forEach(l=>tcAll(TX[l],['sub','pick','loading','sum','r','elevTip','sunTip','texTip','acid','alk','phok','dryTip','sph','empty','rest2','max','rotSub','why','cycle','three','none','note']));
const NEXT={leg:'heavy',heavy:'root',root:'rest',light:'leg',rest:'leg'};
let rotLast='leg', selBed=-1;
let onSave=()=>{}, D0=null; const MAX={beds:40,log:300,notes:300};
let D={p:{w:'auto',s:'',sp:'bed',so:'auto',g:'food',st:'',ln:'',r7:'',ar:'',fl:'',ff:''},b:[],o:{},n:[]};
D0=KEEP.start('d');
function saveD(){ if(KEEP.ok&&KEEP.set('d',D)){ onSave(); return; } window.dispatchEvent(new Event('keepfail')); try{ const q=new URLSearchParams(location.search); q.set('d',btoa(unescape(encodeURIComponent(JSON.stringify(D)))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')); history.replaceState(null,'','?'+q.toString()); }catch(e){} }
if(D.b.length) selBed=0;
const todayStr=()=>{ const n=new Date(); return n.getFullYear()+'-'+String(n.getMonth()+1).padStart(2,'0')+'-'+String(n.getDate()).padStart(2,'0'); };

const MAN={
 es:{h:'Mis propias lecturas (opcional)',sub:'Si no hay internet o conoces mejor tu lugar, escribe aquí lo que mides tú. Esto manda sobre los datos públicos.',st:'Temperatura de la tierra (°C)',ln:'Noche más fría esta semana (°C)',r7:'Lluvia en los últimos 7 días (mm)',ar:'Lluvia al año (mm)',fl:'Última helada de primavera (día/mes)',ff:'Primera helada de otoño (día/mes)',ph:'ej. 15/03',bad:'Usa el formato día/mes, por ejemplo 15/03.',used:'Usando tus lecturas'},
 en:{h:'My own readings (optional)',sub:'If there is no internet or you know your place better, enter what you measure. This overrides public data.',st:'Soil temperature (°C)',ln:'Coldest night this week (°C)',r7:'Rain in the last 7 days (mm)',ar:'Rain per year (mm)',fl:'Last spring frost (day/month)',ff:'First autumn frost (day/month)',ph:'e.g. 15/03',bad:'Use day/month, for example 15/03.',used:'Using your readings'}
};
['es','en'].forEach(l=>tcAll(MAN[l],['sub','ph','bad','used']));
const num=v=>v!==''&&v!=null&&!isNaN(+v);
function pdm(v,south){ const m=/^\s*(\d{1,2})[\/\-.](\d{1,2})\s*$/.exec(v||''); if(!m) return null; const d=+m[1], mo=+m[2]; if(mo<1||mo>12||d<1||d>31) return null; const doy=Math.round((Date.UTC(2001,mo-1,d)-Date.UTC(2001,0,0))/86400000); return south?(doy+181)%365:doy; }
const hasMan=()=>['st','ln','r7','ar','fl','ff'].some(k=>D.p[k]!=='');
const cropById=id=>CROPS.find(c=>c.id===id);
D=clean(D); if(D.b.length) selBed=0;
const MX=['maiz','frijol','calabaza','chile','amaranto','nopal','camote','jitomate'], BIG=['maiz','calabaza','camote','papa','mijo'];
const T=()=>TX[ctx().lang]||TX.es, idx=()=>ctx().lang==='en'?1:0;
function pri(r){ const g=D.p.g; let p=0; if(g==='mexica'&&MX.includes(r.c.id)) p-=2; if(g==='soil'&&(r.c.g==='rest'||r.c.g==='leg')) p-=2; return p; }
function analyze(){
  const f=F(); const south0=f.loc?f.loc.lat<0:false; let w=(f.loc&&f.wx&&f.wx!=='err')?f.wx:null, fr=(f.frost&&typeof f.frost==='object')?f.frost:null;
  const mst=num(D.p.st)?+D.p.st:null, mln=num(D.p.ln)?+D.p.ln:null, mr7=num(D.p.r7)?+D.p.r7:null, mar=num(D.p.ar)?+D.p.ar:null, mfl=pdm(D.p.fl,south0), mff=pdm(D.p.ff,south0);
  if(!w){ if(mst==null) return null; w={elev:null,sunH:null,dayH:null,current:{temperature_2m:mst},daily:{temperature_2m_min:Array(7).fill(mln!=null?mln:mst-4),temperature_2m_max:Array(7).fill(mst+6),precipitation_sum:Array(7).fill((mr7||0)/7)},pastRain:(mr7||0)*30/7,pastDays:30,soilT:mst,soilM:null}; }
  else if(mst!=null||mln!=null||mr7!=null){ w=Object.assign({},w); w.daily=Object.assign({},w.daily); if(mst!=null){ w.soilT=mst; } if(mln!=null) w.daily.temperature_2m_min=Array(7).fill(mln); if(mr7!=null){ w.daily.precipitation_sum=Array(7).fill(mr7/7); w.pastRain=mr7*30/7; } }
  if(mfl!=null||mff!=null||mar!=null){ fr=Object.assign({none:false,south:south0,mon:null,annual:null,last:0,first:365},fr||{}); if(mfl!=null){ fr.last=mfl; fr.none=false; } if(mff!=null){ fr.first=mff; fr.none=false; } if(mar!=null) fr.annual=mar; if(fr.none&&mfl==null&&mff==null){ /* sin heladas */ } }
  const d=w.daily, tmin7=Math.min(...d.temperature_2m_min), mean7=d.temperature_2m_max.reduce((a,b,i)=>a+(b+d.temperature_2m_min[i])/2,0)/7;
  const fcRain=d.precipitation_sum.reduce((a,b)=>a+(b||0),0), pastWeek=w.pastRain/(w.pastDays||30)*7, weekRain=(pastWeek+fcRain)/2;
  const soilT=w.soilT!=null?w.soilT:w.current.temperature_2m;
  const now=new Date(), doy=Math.round((Date.UTC(now.getFullYear(),now.getMonth(),now.getDate())-Date.UTC(now.getFullYear(),0,0))/86400000);
  const south=south0, sd=south?(doy+181)%365:doy;
  const annual=fr?fr.annual:null, noFrost=fr?fr.none:false;
  const clim=annual==null?null:annual<250?'arid':annual<500?'semi':annual<1200?'sub':'wet';
  let stage; if(fr&&!fr.none){ stage= sd<fr.last?'rest': sd<fr.last+30?'sow': sd<fr.first-60?'grow': sd<fr.first?'harvest':'rest'; } else stage= weekRain<8?'dry':'wet';
  const so=(f.soil&&typeof f.soil==='object')?f.soil:null;
  let tex=null; if(so&&so.sand!=null&&so.clay!=null) tex=so.sand>=70?'sandy':so.clay>=35?'clay':'loam'; if(D.p.so!=='auto') tex=D.p.so; let wf=tex==='sandy'?1.3:tex==='clay'?0.85:1; if(D.p.sp==='pot') wf*=1.3;
  const sunUse=D.p.s!==''&&!isNaN(+D.p.s)?+D.p.s:w.sunH;
  const A0={sunH:sunUse}; const t=T(), res=CROPS.map(c=>{
    const o=(D.o&&D.o[c.id])||{}; const sMin=c.soilMin+Math.min(5,1.5*(o.cold||0)), tMax=c.tmax-Math.min(5,1.5*(o.heat||0)), wmul=Math.min(2,Math.pow(1.25,o.dry||0));
    let st='plant', msg=t.r.ok;
    const tm=Math.round(soilT), need=Math.round([0,10,25,40][c.w]*wf*wmul);
    if(c.g==='peren'){ if(tmin7<c.tmin){st='wait';msg=t.r.frost(Math.round(tmin7));} }
    else {
      if(mean7>tMax){st='no';msg=t.r.heat(Math.round(mean7));}
      else if(c.soilMax&&soilT>c.soilMax){st='no';msg=t.r.warm(tm,c.soilMax);}
      else if(tmin7<c.tmin){st='wait';msg=t.r.frost(Math.round(tmin7));}
      else if(soilT<sMin){st='wait';msg=t.r.cold(tm,Math.round(sMin));}
      else if(fr&&!fr.none&&c.tmin>=0&&c.g!=='rest'){ if(sd>=fr.first){st='no';msg=t.r.over;} else if(c.days>(fr.first-sd)){st='no';msg=t.r.late(Math.max(0,fr.first-sd));} }
    }
    if(st==='plant'&&weekRain<need*0.5){ if(D.p.w==='rain'){ st='wait'; msg=t.r.norain(Math.round(weekRain),need); } else { st='irr'; msg=t.r.dry(Math.round(weekRain),need); } }
    else if(st==='plant'&&c.w===1&&annual!=null&&annual<250) msg=t.r.ok;
    if(D.p.sp==='pot'&&BIG.includes(c.id)){ st='no'; msg=t.r.big; }
    const bed=D.b[selBed]; if(bed&&bed.e.slice(-2).some(e=>e[0]===c.id)&&st!=='no') msg+=' '+t.r.repeat;
    if(c.sun&&A0.sunH!=null&&A0.sunH<4&&(st==='plant'||st==='irr')) msg+=' '+t.r.lowsun(A0.sunH.toFixed(1));
    if(o.ok||o.no){ const li=idx()?`Your record: worked ${o.ok||0}, did not work ${o.no||0}.`:`Tu registro: te funcionó ${o.ok||0}, no funcionó ${o.no||0}.`; msg+=' '+li; }
    return {c,st,msg};
  });
  const sunNote=[]; 
  res.sort((a,b)=>pri(a)-pri(b));
  return {res,clim,annual,soilT,soilM:w.soilM,stage,weekRain,elev:w.elev,sunH:w.sunH,dayH:w.dayH,so,tex,mon:fr?fr.mon:null};
}
function rowHTML(r){ const t=T(),i=idx(); return `<li class="crop ${r.st}"><div class="cname"><b>${r.c[i?'en':'es']}</b><span class="gchip">${G[r.c.g][i]}</span><span class="sbadge ${r.st}">${t[r.st]}</span></div><p>${r.c.why[i]}</p><p class="fine">${r.msg}</p></li>`; }
const MONS={es:['Ene','Feb','Mar','Abr','May','Jun','Jul','Ago','Sep','Oct','Nov','Dic'],en:['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec']};
function factsHTML(A,t){
  const L=ctx().lang==='en'?'en':'es', chips=[]; const MM=window.__L?Array.from({length:12},(_,i)=>{ try{ return new Intl.DateTimeFormat(window.__L.c,{month:'short',timeZone:'UTC'}).format(new Date(Date.UTC(2001,i,15))); }catch(e){ return MONS.en[i]; } }):MONS[L];
  if(A.elev!=null) chips.push([t.f.elev,Math.round(A.elev)+' m',t.f.elevTip(A.elev)]);
  if(A.sunH!=null) chips.push([t.f.sun,A.sunH.toFixed(1)+' h/'+(L==='en'?'Day':'Día'),t.f.sunTip(A.sunH,A.dayH)]);
  if(A.so){ const so=A.so, tx=A.tex?t.f.tex[A.tex]:null; chips.push([t.f.soil,(tx||'')+(so.ph!=null?` · pH ${so.ph.toFixed(1)}`:''),(A.tex?t.f.texTip[A.tex]:'')+(so.ph!=null?' '+(so.ph<5.5?t.f.acid:so.ph>7.8?t.f.alk:t.f.phok):'')]); }
  else chips.push([t.f.soil,t.f.nosoil,'']);
  if(A.mon){ const dry=A.mon.map((m,i)=>m<30?MM[i]:null).filter(Boolean); chips.push([t.f.dry,dry.length?dry.join(', '):t.f.nodry,t.f.dryTip(dry.length)]); }
  return `<div class="facts2">${chips.map(c=>`<div class="fact2"><small>${c[0]}</small><b>${c[1]}</b><span>${c[2]}</span></div>`).join('')}</div>`;
}
const sel=(id,opts,val)=>`<select id="${id}">${Object.keys(opts).map(k=>`<option value="${k}" ${k===val?'selected':''}>${opts[k]}</option>`).join('')}</select>`;
function manHTML(){ const M=MAN[idx()?'en':'es'], f=(id,k,pl)=>`<label>${M[k]}<input id="${id}" type="${pl?'text':'number'}" ${pl?'':'step="any" inputmode="decimal"'} placeholder="${pl?M.ph:''}" value="${esc(D.p[id.slice(1).toLowerCase()]||'')}"></label>`;
  return `<h3 class="mh">${M.h}</h3><p class="fine">${M.sub}</p><div class="plotgrid">${f('mST','st')}${f('mLN','ln')}${f('mR7','r7')}${f('mAR','ar')}${f('mFL','fl',1)}${f('mFF','ff',1)}</div>`; }
function plotHTML(t){ const p=t.pl; return `<details class="plotbox" ${D.p.w!=='auto'||D.p.s!==''||D.p.so!=='auto'||D.p.sp!=='bed'||D.p.g!=='food'||hasMan()?'open':''}><summary>${p.title}</summary><p class="fine">${p.sub}</p><div class="plotgrid">
  <label>${p.w}${sel('plW',p.wo,D.p.w)}</label><label>${p.s}<input id="plS" type="number" inputmode="decimal" min="0" max="16" step="0.5" placeholder="${p.sph}" value="${esc(D.p.s)}"></label>
  <label>${p.sp}${sel('plSp',p.spo,D.p.sp)}</label><label>${p.so}${sel('plSo',p.soo,D.p.so)}</label><label>${p.g}${sel('plG',p.go,D.p.g)}</label></div>${manHTML()}</details>`; }
/* Lista corta con el resto en "Ver todo". */
const fold=(li,n,en)=>`<ul class="bedlist">${li.slice(0,n).join('')}</ul>`+(li.length>n?`<details class="more"><summary>${en?'See All':'Ver Todo'} (${li.length})</summary><ul class="bedlist">${li.slice(n).join('')}</ul></details>`:'');
/* Borrar pide un segundo toque. */
function sure(b,fn){ if(b.dataset.sure){ fn(); return; } b.dataset.sure='1'; const t0=b.textContent; b.textContent=idx()?'Tap Again to Delete':'Toca Otra Vez para Borrar'; setTimeout(()=>{ if(b.isConnected){ delete b.dataset.sure; b.textContent=t0; } },4000); }
function journalHTML(t){ const j=t.jr, i=idx(); const copts=CROPS.filter(c=>c.g!=='peren').map(c=>`<option value="${c.id}">${c[i?'en':'es']}</option>`).join('');
  const beds=D.b.map((b,bi)=>{ const ents=b.e.slice().reverse().map(e=>{ const cr=cropById(e[0]); const days=Math.round((Date.now()-new Date(e[1]+'T12:00:00').getTime())/86400000); return `<li>${cr?cr[i?'en':'es']:esc(e[0])} <small>${esc(e[1])} · ${j.ago(days)}</small></li>`; }); const entsH=ents.length?fold(ents,6,i):`<ul class="bedlist"><li class="fine">${j.empty}</li></ul>`;
    return `<div class="bedcard ${bi===selBed?'sel':''}"><div class="bedhead"><b>${esc(b.n)}</b><button class="pill" data-act="del" data-bi="${bi}">${j.del}</button></div>${entsH}${b.s?`<p class="fine">${i?'Earlier (recap)':'Anteriores (resumen)'}: ${Object.keys(b.s).map(k=>(cropById(k)?cropById(k)[i?'en':'es']:esc(k))+' ×'+(+b.s[k]|0)).join(', ')}</p>`:''}<div class="bedlog"><select data-crop="${bi}">${copts}</select><button class="pill" data-act="log" data-bi="${bi}">${j.log}</button></div></div>`; }).join('');
  return `<div class="journal"><h3>${j.title}</h3><p class="fine">${j.sub}</p>${beds}<div class="bedadd"><input id="bedName" type="text" maxlength="24" placeholder="${j.name}"><button class="pill" id="bedAdd" data-testid="button-add-bed">${j.add}</button></div></div>`; }
function bind(){
  const t=T();
  const m={plW:'w',plS:'s',plSp:'sp',plSo:'so',plG:'g'}; Object.keys(m).forEach(id=>{ const e=$('#'+id); if(e) e.onchange=()=>{ D.p[m[id]]=e.value; saveD(); renderCrops(); }; });
  const mm={mST:'st',mLN:'ln',mR7:'r7',mAR:'ar',mFL:'fl',mFF:'ff'}; Object.keys(mm).forEach(id=>{ const e=$('#'+id); if(e) e.onchange=()=>{ const v=e.value.trim(); if((id==='mFL'||id==='mFF')&&v!==''&&pdm(v,false)==null){ alert(MAN[idx()?'en':'es'].bad); e.value=D.p[mm[id]]; return; } D.p[mm[id]]=v; saveD(); renderCrops(); }; });
  const ba=$('#bedAdd'); if(ba) ba.onclick=()=>{ if(D.b.length>=MAX.beds){ alert(t.jr.max); return; } const n=($('#bedName').value.trim()||`${t.jr.def} ${D.b.length+1}`); D.b.push({n,e:[]}); if(selBed<0) selBed=D.b.length-1; saveD(); renderCrops(); };
  document.querySelectorAll('[data-act]').forEach(b=>b.onclick=()=>{ const bi=+b.dataset.bi;
    if(b.dataset.act==='del') sure(b,()=>{ D.b.splice(bi,1); selBed=D.b.length?0:-1; saveD(); renderCrops(); });
    else { const cs=document.querySelector(`[data-crop="${bi}"]`).value; const bd=D.b[bi]; bd.e.push([cs,todayStr()]); if(bd.e.length>MAX.log){ const old=bd.e.shift(); bd.s=bd.s||{}; bd.s[old[0]]=(bd.s[old[0]]||0)+1; } selBed=bi; saveD(); renderCrops(); } });
  const bs=$('#bedSel'); if(bs) bs.onchange=()=>{ selBed=+bs.value; renderCrops(); };
}

const LS={
 es:{title:'Ajustes y aprendizaje',sub:'Aquí enseñas a la app lo que los datos públicos no saben. Lo que registres cambia las sugerencias de arriba, solo para ti.',
  how:'Cómo te fue',crop:'Cultivo',res:'Resultado',ok:'Funcionó',no:'No funcionó',why:'Motivo',add:'Guardar',
  rs:{cold:'Hizo demasiado frío',heat:'Hizo demasiado calor',dry:'Faltó agua',wet:'Sobró agua o se pudrió',pest:'Plagas o enfermedad',other:'Otro motivo'},
  learned:'Lo que he aprendido de ti',none:'Todavía no hay registros. Cada resultado que guardes ajusta las sugerencias.',
  adj:{cold:'ahora pido suelo más cálido',heat:'ahora tolero menos calor',dry:'ahora cuento con más riego'},del:'Borrar',
  q:'Mis preguntas',qsub:'Escribe una pregunta que los datos no responden y tu respuesta. Quedan guardadas como tu cuaderno.',qph:'Pregunta',aph:'Respuesta',qadd:'Guardar nota',
  sugg:['¿Hay sombra de pared o árbol?','¿Cuándo fue la última helada que vi?','¿Qué plantas crecen solas por aquí?','¿Qué pH marca mi tira de prueba?'],
  bk:'Respaldo',bksub:'Tus camas, siembras, notas, lugar e idioma se guardan solos en este navegador. El respaldo es tu copia: haz uno antes de borrar la app, limpiar los datos del navegador o cambiar de teléfono.',
  nosave:'Este navegador no está guardando tus datos. Tus notas y tu lugar van en el enlace de esta página: no lo compartas. Haz un respaldo antes de cerrarla.',never:'Todavía no has hecho un respaldo.',when:d=>`Último respaldo: ${d}.`,stale:'Has hecho cambios desde entonces.',nmax:'Máximo 300 notas. Borra alguna para agregar otra.',priv:'El respaldo incluye tu lugar y tus notas: compártelo solo con quien confíes.',
  save:'Guardar Respaldo',copy:'Copiar Código',copied:'Código copiado',shown:'Código listo: cópialo del cuadro',open:'Abrir Archivo',imp:'Restaurar Código',code:'Código del respaldo',repl:'Esto reemplaza lo que tienes ahora. Podrás deshacerlo.',go:'Reemplazar',no2:'Cancelar',bad:'Este respaldo no es válido o está dañado. Tus notas no cambiaron.',
  fine:'La app aprende solo de lo que tú registras, en este aparato. No hay servidor compartido, así que no mezcla datos de otras personas.'},
 en:{title:'Settings and learning',sub:'Teach the app what public data cannot know. What you record changes the suggestions above, for you only.',
  how:'How it went',crop:'Crop',res:'Result',ok:'It worked',no:'It did not work',why:'Reason',add:'Save',
  rs:{cold:'Too cold',heat:'Too hot',dry:'Not enough water',wet:'Too wet or rotted',pest:'Pests or disease',other:'Other reason'},
  learned:'What I have learned from you',none:'No records yet. Each result you save adjusts the suggestions.',
  adj:{cold:'now asking for warmer soil',heat:'now tolerating less heat',dry:'now counting on more watering'},del:'Delete',
  q:'My questions',qsub:'Write a question the data cannot answer, and your answer. They are kept as your notebook.',qph:'Question',aph:'Answer',qadd:'Save note',
  sugg:['Is there wall or tree shade?','When was the last frost I saw?','What plants grow wild here?','What pH does my test strip show?'],
  bk:'Backup',bksub:'Your beds, plantings, notes, place and language are saved in this browser by themselves. The backup is your copy: make one before removing the app, clearing browser data or changing phones.',
  nosave:'This browser is not saving your data. Your notes and place go into this page\'s link, so don\'t share it. Make a backup before closing the page.',never:'You have not made a backup yet.',when:d=>`Last backup: ${d}.`,stale:'You have made changes since then.',nmax:'Maximum 300 notes. Delete one to add another.',priv:'The backup includes your place and notes: share it only with people you trust.',
  save:'Save Backup',copy:'Copy Code',copied:'Code copied',shown:'Code ready: copy it from the box',open:'Open File',imp:'Restore Code',code:'Backup code',repl:'This replaces what you have now. You will be able to undo it.',go:'Replace',no2:'Cancel',bad:'This backup is not valid or is damaged. Your notes were not changed.',
  fine:'The app learns only from what you record, on this device. There is no shared server, so it never mixes in other people\'s data.'}
};
['es','en'].forEach(l=>tcAll(LS[l],['sub','none','adj','qsub','sugg','bksub','bad','fine','nosave','never','when','stale','nmax','priv','copied','shown','repl']));
const esc=x=>String(x).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function clean(o){ const r={p:Object.assign({w:'auto',s:'',sp:'bed',so:'auto',g:'food',st:'',ln:'',r7:'',ar:'',fl:'',ff:''},{}),b:[],o:{},n:[]}; const p=o.p||{}; Object.keys(r.p).forEach(k=>{ if(p[k]!=null) r.p[k]=String(p[k]).slice(0,24); });
  (o.b||[]).slice(0,MAX.beds).forEach(b=>{ if(!b||typeof b.n!=='string') return; const nb={n:b.n.slice(0,24),e:[]}; (b.e||[]).slice(-MAX.log).forEach(e=>{ if(Array.isArray(e)&&cropById(e[0])&&/^\d{4}-\d{2}-\d{2}$/.test(e[1])) nb.e.push([e[0],e[1]]); }); if(b.s&&typeof b.s==='object'){ nb.s={}; Object.keys(b.s).forEach(k=>{ if(cropById(k)&&+b.s[k]>0) nb.s[k]=Math.min(9999,+b.s[k]|0); }); } r.b.push(nb); });
  Object.keys(o.o||{}).forEach(id=>{ if(!cropById(id)) return; const v=o.o[id]; r.o[id]={}; ['ok','no','cold','heat','dry'].forEach(k=>{ if(+v[k]>0) r.o[id][k]=Math.min(k==='ok'||k==='no'?999:4,+v[k]|0); }); });
  (o.n||[]).slice(-MAX.notes).forEach(n=>{ if(Array.isArray(n)) r.n.push([String(n[0]).slice(0,90),String(n[1]).slice(0,140),String(n[2]||'').slice(0,10)]); }); return r; }
if(D0){ try{ D=clean(D0); }catch(e){} selBed=D.b.length?0:-1; D0=null; }
function renderLearn(){
  const root=$('#learn'); if(!root) return; const i=idx(), L=LS[i?'en':'es'];
  const copts=CROPS.filter(c=>c.g!=='peren').map(c=>`<option value="${c.id}">${c[i?'en':'es']}</option>`).join('');
  const ro=Object.keys(L.rs).map(k=>`<option value="${k}">${L.rs[k]}</option>`).join('');
  const lr=Object.keys(D.o).map(id=>{ const o=D.o[id], c=cropById(id); if(!c) return ''; const ad=['cold','heat','dry'].filter(k=>o[k]).map(k=>L.adj[k]).join(', ');
    return `<li><b>${c[i?'en':'es']}</b>: ${L.ok} ${o.ok||0}, ${L.no} ${o.no||0}${ad?` <small>(${ad})</small>`:''} <button class="pill" data-lrm="${id}">${L.del}</button></li>`; }).join('');
  const nl=D.n.map((n,k)=>`<li><b>${esc(n[0])}</b><br>${esc(n[1])} <small>${esc(n[2]||'')}</small> <button class="pill" data-nrm="${k}">${L.del}</button></li>`).reverse();
  root.innerHTML=`<h2>${L.title}</h2><p class="skysub">${L.sub}</p>
  <div class="journal"><h3>${L.how}</h3><div class="plotgrid"><label>${L.crop}<select id="lrC">${copts}</select></label><label>${L.res}<select id="lrR"><option value="ok">${L.ok}</option><option value="no">${L.no}</option></select></label><label id="lrWl" hidden>${L.why}<select id="lrW">${ro}</select></label></div><button class="pill" id="lrAdd" data-testid="button-learn-add">${L.add}</button>
  <h3 style="margin-top:14px">${L.learned}</h3><ul class="bedlist">${lr||`<li class="fine">${L.none}</li>`}</ul></div>
  <div class="journal"><h3>${L.q}</h3><p class="fine">${L.qsub}</p><div class="chiprow">${L.sugg.map(q=>`<button class="pill" data-sq="${esc(q)}">${esc(q)}</button>`).join('')}</div>
  <div class="plotgrid"><label>${L.qph}<input id="nQ" type="text" maxlength="90"></label><label>${L.aph}<input id="nA" type="text" maxlength="140"></label></div><button class="pill" id="nAdd" data-testid="button-note-add">${L.qadd}</button>${fold(nl,10,i)}</div>
  <div class="journal" id="backup"><h3>${L.bk}</h3><p class="fine">${L.bksub}</p><p class="bkstate" id="bkS" role="status"></p><div class="chiprow"><button class="primary" id="bkSave" data-testid="button-backup-save">${L.save}</button><button class="pill" id="bkE" data-testid="button-backup-copy">${L.copy}</button><button class="pill" id="bkO" data-testid="button-backup-open">${L.open}</button></div><input type="file" id="bkF" accept=".txt,text/plain" hidden>
  <label class="bklabel">${L.code}<textarea id="bkT" rows="3" autocomplete="off" spellcheck="false"></textarea></label><button class="pill" id="bkI" data-testid="button-backup-restore">${L.imp}</button><div id="bkAsk" hidden><p>${L.repl}</p><div class="chiprow"><button class="primary" id="bkGo" data-testid="button-backup-replace">${L.go}</button><button class="pill" id="bkNo">${L.no2}</button></div></div><p class="fine">${L.priv}</p></div><p class="fine">${L.fine}</p>`;
  const R=$('#lrR'); R.onchange=()=>{ $('#lrWl').hidden=R.value!=='no'; };
  $('#lrAdd').onclick=()=>{ const id=$('#lrC').value, r=R.value; const o=D.o[id]=D.o[id]||{}; o[r]=Math.min(999,(o[r]||0)+1); if(r==='no'){ const w=$('#lrW').value; if(['cold','heat','dry'].includes(w)) o[w]=Math.min(4,(o[w]||0)+1); } saveD(); renderCrops(); };
  root.querySelectorAll('[data-lrm]').forEach(b=>b.onclick=()=>{ delete D.o[b.dataset.lrm]; saveD(); renderCrops(); });
  root.querySelectorAll('[data-nrm]').forEach(b=>b.onclick=()=>sure(b,()=>{ D.n.splice(+b.dataset.nrm,1); saveD(); renderLearn(); }));
  root.querySelectorAll('[data-sq]').forEach(b=>b.onclick=()=>{ $('#nQ').value=b.dataset.sq; $('#nA').focus(); });
  $('#nAdd').onclick=()=>{ const q=$('#nQ').value.trim(), a=$('#nA').value.trim(); if(!q) return; if(D.n.length>=MAX.notes){ alert(LS[idx()?'en':'es'].nmax); return; } D.n.push([q.slice(0,90),a.slice(0,140),todayStr()]); saveD(); renderLearn(); };
  const state=extra=>{ const at=KEEP.get('backup'), ch=KEEP.get('changed'), day=at&&new Date(at).toLocaleDateString(window.__L?window.__L.c:i?'en-US':'es-MX',{day:'numeric',month:'long',year:'numeric'}); $('#bkS').textContent=(extra?extra+'. ':'')+(!KEEP.ok?L.nosave:at?L.when(day)+(ch>at?' '+L.stale:''):L.never); };
  const pack=()=>KEEP.pack({d:D,...(KEEP.ok?{}:{loc:F().loc})}), done=m=>{ KEEP.put('backup',Date.now()); state(m); };
  onSave=()=>{ if($('#bkS')) state(); }; state();
  $('#bkE').onclick=async()=>{ const t=$('#bkT'); t.value=pack(); let ok=false; try{ await navigator.clipboard.writeText(t.value); ok=true; }catch(e){ t.select(); try{ ok=document.execCommand('copy'); }catch(e2){} } if(ok) done(L.copied); else state(L.shown); };
  $('#bkSave').onclick=async()=>{ const text=pack(), file=new File([text],`calendario-mexica-${i?'backup':'respaldo'}-${todayStr()}.txt`,{type:'text/plain'});
    /* La app instalada en iPhone no descarga archivos: usa la hoja de compartir. */
    if(navigator.standalone&&navigator.canShare&&navigator.canShare({files:[file]})){ try{ await navigator.share({files:[file]}); done(); }catch(e){ if(e.name!=='AbortError'){ $('#bkT').value=text; state(L.shown); } } return; }
    const a=document.createElement('a'), u=URL.createObjectURL(file); a.href=u; a.download=file.name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(()=>URL.revokeObjectURL(u),20000); done(); };
  let ready=null; const ask=text=>{ try{ ready=KEEP.read(text); ready.d=clean(ready.d); }catch(e){ ready=null; $('#bkAsk').hidden=true; alert(L.bad); return; } if(KEEP.ok&&!KEEP.hasD(D)&&!KEEP.get('L')) restore(); else $('#bkAsk').hidden=false; };
  const restore=()=>{ if(!ready) return; if(KEEP.ok){ if(!KEEP.write(ready)) return; KEEP.put('msg','restored'); KEEP.fresh(); return; } if(ready.d){ D=ready.d; selBed=D.b.length?0:-1; saveD(); renderCrops(); } };
  $('#bkI').onclick=()=>ask($('#bkT').value); $('#bkGo').onclick=restore; $('#bkNo').onclick=()=>{ ready=null; $('#bkAsk').hidden=true; };
  $('#bkO').onclick=()=>$('#bkF').click(); $('#bkF').onchange=async e=>{ const f=e.target.files[0]; e.target.value=''; if(!f) return; if(f.size>5e6){ alert(L.bad); return; } $('#bkT').value=(await f.text()).trim(); ask($('#bkT').value); };
}
/* Si la app está abierta en otra pestaña, toma lo último que se guardó. */
window.addEventListener('storage',e=>{ if(e.key==='calmex:d'){ const d=KEEP.get('d'); D=clean(d&&d.p?d:{}); if(selBed>=D.b.length) selBed=D.b.length?0:-1; renderCrops(); } });
window.renderCrops=function(){
  const root=$('#crops'); if(!root) return; const t=T(), f=F(); const A=analyze();
  let body;
  if(!f.loc&&!hasMan()) body=`<p class="fnone">${t.pick}</p>`;
  else if(!A) body=`<p class="fnone">${t.loading}</p>`;
  else {
    const unitF=document.querySelector('#unitBtn')&&document.querySelector('#unitBtn').textContent==='°F';
    const st=unitF?Math.round(A.soilT*9/5+32)+'°F':Math.round(A.soilT)+'°C', sm=A.soilM!=null?Math.round(A.soilM*100):null;
    const ok=A.res.filter(r=>r.st==='plant'||r.st==='irr'), no=A.res.filter(r=>r.st!=='plant'&&r.st!=='irr');
    const bed=D.b[selBed]; if(bed&&bed.e.length){ const lc=cropById(bed.e[bed.e.length-1][0]); if(lc) rotLast=lc.g==='peren'?'rest':lc.g; }
    const grp=NEXT[rotLast]; const nxt=A.res.filter(r=>r.c.g===grp);
    const opts=Object.keys(t.gnames).map(k=>`<option value="${k}" ${k===rotLast?'selected':''}>${t.gnames[k]}</option>`).join('');
    body=`<p class="csum">${t.sum(A.clim?t.clim[A.clim]:null,A.annual,st,sm)}</p>${factsHTML(A,t)}<p class="csum"><b>${t.stage}:</b> ${t.stages[A.stage]}</p>
     <ul class="croplist">${ok.map(rowHTML).join('')||`<li class="fnone">${t.none}</li>`}</ul>
     <details><summary>${t.more}</summary><ul class="croplist">${no.map(rowHTML).join('')}</ul></details>
     <div class="rotbox"><h3>${t.rot}</h3><p>${t.rotSub}</p>${D.b.length?`<label class="rotlbl">${t.jr.bed}: <select id="bedSel"><option value="-1" ${selBed<0?'selected':''}>${t.jr.manual}</option>${D.b.map((b,bi)=>`<option value="${bi}" ${bi===selBed?'selected':''}>${esc(b.n)}</option>`).join('')}</select></label> `:''}<label class="rotlbl">${t.last}: <select id="rotSel" data-testid="select-rotation" ${bed&&bed.e.length?'disabled':''}>${opts}</select></label>
      <div class="rotarrow"><b>${t.next}: ${t.gnames[grp]}</b><p>${t.why[rotLast]}</p><ul class="croplist">${nxt.map(rowHTML).join('')}</ul></div>
      ${bed&&bed.e.length>=2&&['heavy'].includes((cropById(bed.e[bed.e.length-1][0])||{}).g)&&['heavy'].includes((cropById(bed.e[bed.e.length-2][0])||{}).g)?`<p class="fine"><b>${t.jr.rest2}</b></p>`:''}<p class="fine">${t.cycle}</p><p class="fine">${t.three}</p></div><p class="fine">${t.note}</p>`;
  }
  root.innerHTML=`<h2>${t.title}</h2><p class="skysub">${t.sub}</p>${plotHTML(t)}${body}${journalHTML(t)}`; bind(); renderLearn();
  const sel=$('#rotSel'); if(sel) sel.onchange=()=>{ rotLast=sel.value; renderCrops(); };
};
renderCrops();
})();
