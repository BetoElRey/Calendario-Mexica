// Datos del calendario mexica
/* Mayúscula inicial en títulos, botones, nombres de días, meses y años. Las palabras de enlace (de, la, of, the) quedan en minúscula. */
const TC_SMALL=new Set('a al con de del e el en la las lo los o para por que sin su u un una y an and as at by for from in of on or the to with huan ohuan ihuan mm cm km h m d ej'.split(' '));
function tc(s){ let start=true; return String(s).replace(/<[^>]*>|[\p{L}\p{N}][\p{L}\p{M}\p{N}’']*|[^\p{L}\p{N}<]+|</gu,w=>{
  if(w[0]==='<') return w; if(!/^[\p{L}\p{N}]/u.test(w)){ if(/[·:.(¿¡?!“"\n]/.test(w)) start=true; return w; }
  const first=start; start=false; if(/^\p{N}/u.test(w)) return w; if(!first&&TC_SMALL.has(w)) return w; if(/^(mm|cm|km|pH)$/.test(w)) return w;
  return w[0].toUpperCase()+w.slice(1); }); }
function tcAll(o,skip=[]){ for(const k in o){ if(skip.includes(k)) continue; const v=o[k]; if(typeof v==='string') o[k]=tc(v); else if(typeof v==='function') o[k]=(...a)=>tc(v(...a)); else if(v&&typeof v==='object') tcAll(v,skip); } return o; }
const SIGNS = [
 {id:'cipactli', es:'Cipactli', nah:'Sipactli', tes:'lagarto', ten:'caiman', art_es:'El lagarto (cocodrilo).', art_en:'The caiman.', god:'Tōnacatēuctli'},
 {id:'ehecatl', es:'Ehécatl', nah:'Ejecatl', tes:'viento', ten:'wind', art_es:'El viento.', art_en:'The wind.', god:'Quetzalcōātl'},
 {id:'calli', es:'Calli', nah:'Calli', tes:'casa', ten:'house', art_es:'La casa.', art_en:'The house.', god:'Tepēyōllōtl'},
 {id:'cuetzpalin', es:'Cuetzpalin', nah:'Cuetspalin', tes:'lagartija', ten:'lizard', art_es:'La lagartija.', art_en:'The lizard.', god:'Huēhuecoyōtl'},
 {id:'coatl', es:'Cóatl', nah:'Coatl', tes:'serpiente', ten:'serpent', art_es:'La serpiente.', art_en:'The serpent.', god:'Chalchiuhtlicue'},
 {id:'miquiztli', es:'Miquiztli', nah:'Miquistli', tes:'muerte', ten:'death', art_es:'La muerte.', art_en:'Death.', god:'Tecciztēcatl'},
 {id:'mazatl', es:'Mázatl', nah:'Masatl', tes:'venado', ten:'deer', art_es:'El venado.', art_en:'The deer.', god:'Tlāloc'},
 {id:'tochtli', es:'Tochtli', nah:'Tochtli', tes:'conejo', ten:'rabbit', art_es:'El conejo.', art_en:'The rabbit.', god:'Mayahuel'},
 {id:'atl', es:'Atl', nah:'Atl', tes:'agua', ten:'water', art_es:'El agua.', art_en:'Water.', god:'Xiuhtēuctli'},
 {id:'itzcuintli', es:'Itzcuintli', nah:'Itscuintli', tes:'perro', ten:'dog', art_es:'El perro.', art_en:'The dog.', god:'Mictlāntēuctli'},
 {id:'ozomahtli', es:'Ozomatli', nah:'Osomatli', tes:'mono', ten:'monkey', art_es:'El mono.', art_en:'The monkey.', god:'Xōchipilli'},
 {id:'malinalli', es:'Malinalli', nah:'Malinalli', tes:'hierba', ten:'grass', art_es:'La hierba torcida.', art_en:'The twisted grass.', god:'Patēcatl'},
 {id:'acatl', es:'Ácatl', nah:'Acatl', tes:'caña', ten:'reed', art_es:'La caña.', art_en:'The reed.', god:'Tezcatlipōca'},
 {id:'ocelotl', es:'Océlotl', nah:'Ocelotl', tes:'jaguar', ten:'jaguar', art_es:'El jaguar.', art_en:'The jaguar.', god:'Tlazōlteōtl'},
 {id:'cuauhtli', es:'Cuauhtli', nah:'Cuautli', tes:'águila', ten:'eagle', art_es:'El águila.', art_en:'The eagle.', god:'Xīpe Totēc'},
 {id:'cozcacuauhtli', es:'Cozcacuauhtli', nah:'Coscacuautli', tes:'zopilote', ten:'vulture', art_es:'El zopilote.', art_en:'The vulture.', god:'Itzpāpālōtl'},
 {id:'ollin', es:'Ollin', nah:'Ollin', tes:'movimiento', ten:'movement', art_es:'El movimiento.', art_en:'Movement.', god:'Xolotl'},
 {id:'tecpatl', es:'Técpatl', nah:'Tecpatl', tes:'pedernal', ten:'flint', art_es:'El pedernal.', art_en:'The flint knife.', god:'Chalchiuhtotolin'},
 {id:'quiahuitl', es:'Quiáhuitl', nah:'Quiahuitl', tes:'lluvia', ten:'rain', art_es:'La lluvia.', art_en:'Rain.', god:'Tōnatiuh'},
 {id:'xochitl', es:'Xóchitl', nah:'Xochitl', tes:'flor', ten:'flower', art_es:'La flor.', art_en:'The flower.', god:'Xōchiquetzal'}
];
// Rumbo cardinal por posición (0..3)
const DIRS = [
 {nah:'Tlapcopa', es:'oriente', en:'east'},
 {nah:'Mictlampa', es:'norte', en:'north'},
 {nah:'Cihuatlampa', es:'poniente', en:'west'},
 {nah:'Huitztlampa', es:'sur', en:'south'}
];
const NUM_NAH_OLD = ['','cē','ōme','ēyi','nāhui','mācuīlli','chicuace','chicōme','chicuēyi','chicnāhui','mahtlāctli','mahtlāctli once','mahtlāctli omōme','mahtlāctli omēyi'];
const NUM_NAH = ['','se','ome','eyi','nahui','macuili','chicuase','chicome','chicueyi','chicnahui','majtlactli','majtlactli huan se','majtlactli huan ome','majtlactli huan eyi'];
const NUM_ES = ['','Uno','Dos','Tres','Cuatro','Cinco','Seis','Siete','Ocho','Nueve','Diez','Once','Doce','Trece'];
const NUM_EN = ['','One','Two','Three','Four','Five','Six','Seven','Eight','Nine','Ten','Eleven','Twelve','Thirteen'];

const VEINTENAS = [
 {n:'Atlcahualo', es:'cesan las aguas', en:'the waters cease'},
 {n:'Tlacaxipehualiztli', es:'desollamiento de hombres', en:'flaying of men'},
 {n:'Tozoztontli', es:'pequeña vigilia', en:'little vigil'},
 {n:'Huey Tozoztli', es:'gran vigilia', en:'great vigil'},
 {n:'Toxcatl', es:'sequedad', en:'drought'},
 {n:'Etzalcualiztli', es:'comida de etzalli', en:'eating of etzalli'},
 {n:'Tecuilhuitontli', es:'pequeña fiesta de los señores', en:'little feast of the lords'},
 {n:'Huey Tecuilhuitl', es:'gran fiesta de los señores', en:'great feast of the lords'},
 {n:'Tlaxochimaco', es:'ofrenda de flores', en:'offering of flowers'},
 {n:'Xocotlhuetzi', es:'cae el fruto', en:'the fruit falls'},
 {n:'Ochpaniztli', es:'barrido de caminos', en:'sweeping of the roads'},
 {n:'Teotleco', es:'llegada de los dioses', en:'arrival of the gods'},
 {n:'Tepeilhuitl', es:'fiesta de los cerros', en:'feast of the hills'},
 {n:'Quecholli', es:'ave de plumaje precioso', en:'bird of precious plumage'},
 {n:'Panquetzaliztli', es:'levantamiento de banderas', en:'raising of banners'},
 {n:'Atemoztli', es:'descenso del agua', en:'descent of the water'},
 {n:'Tititl', es:'estiramiento', en:'stretching'},
 {n:'Izcalli', es:'renacimiento', en:'rebirth'}
];
const NEMONTEMI = {n:'Nemontemi', es:'días baldíos', en:'empty days'};
const YEAR_SIGNS = [7,12,17,2]; // Tochtli, Ácatl, Técpatl, Calli

const T = {
 es: {
  brand:'Calendario Mexica', eyebrow:'Las Dos Cuentas · 13 × 20 y 18 × 20 + 5', h1:['La rueda ','de los días'],
  today:'Hoy', bday:'Mi cumpleaños', spin:'Girar', follow:'Seguir la fecha actual',
  prev:'Día anterior', next:'Día siguiente',
  wallMode:'Modo fondo de pantalla', wallSave:'Guardar fondo (PNG)', tonantzin:'Tema Tonantzin',
  cardTitle:'Ficha del día', download:'Descargar imagen',
  bdTitle:'¿Cuándo naciste?', bdOk:'Ver mi signo', bdCancel:'Cancelar',
  posterHead:'Calendario Mexica',
  facts:{trecena:'Trecena', veintena:'Veintena', year:'Año', cycle:'Ciclo de 52 años', god:'Regente', dir:'Rumbo'},
  how:'Cómo se calcula',
  howBody:`<p>Los mexicas llevaban dos cuentas que giraban juntas. El <b>tōnalpōhualli</b> (260 días) combina 13 números con 20 signos de día. El <b>xiuhpōhualli</b> (365 días) reúne 18 veintenas de 20 días y 5 días baldíos, los <i>nemontemi</i>. Cada año recibe el nombre de uno de cuatro signos portadores (Tochtli, Ácatl, Técpatl y Calli) con un número del 1 al 13, y la combinación de ambas cuentas vuelve a coincidir cada 52 años.</p>
  <p>Este calendario usa la correlación de Alfonso Caso: el año comienza el 12 de febrero gregoriano (2 de febrero juliano de 1521) y el 20 de enero de 1991 es 6 Océlotl. Los días del año que caen después del 12 de febrero de un año pertenecen a ese año mexica. En años con 29 de febrero, el sexto día baldío se muestra como «día bisiesto». Las fechas anteriores a 1582 se calculan en calendario gregoriano proléptico. Existen otras correlaciones; esta es la más usada hoy.</p>`
 },
 en: {
  brand:'Mexica Calendar', eyebrow:'The Two Counts · 13 × 20 and 18 × 20 + 5', h1:['The wheel ','of days'],
  today:'Today', bday:'My birthday', spin:'Spin', follow:'Follow the current date',
  prev:'Previous day', next:'Next day',
  wallMode:'Wallpaper mode', wallSave:'Save wallpaper (PNG)', tonantzin:'Tonantzin theme',
  cardTitle:'Day card', download:'Download image',
  bdTitle:'When were you born?', bdOk:'See my sign', bdCancel:'Cancel',
  posterHead:'Mexica Calendar',
  facts:{trecena:'Trecena', veintena:'Veintena', year:'Year', cycle:'52-year cycle', god:'Patron', dir:'Direction'},
  how:'How it is calculated',
  howBody:`<p>The Mexica kept two counts that turned together. The <b>tōnalpōhualli</b> (260 days) pairs 13 numbers with 20 day signs. The <b>xiuhpōhualli</b> (365 days) holds 18 veintenas of 20 days plus 5 empty days, the <i>nemontemi</i>. Each year takes the name of one of four year-bearer signs (Tochtli, Ácatl, Técpatl, Calli) with a number from 1 to 13, and both counts realign every 52 years.</p>
  <p>This calendar uses the Alfonso Caso correlation: the year begins on 12 February (Gregorian; 2 February Julian in 1521), and 20 January 1991 is 6 Océlotl. Days after 12 February belong to that Mexica year. In years containing 29 February, the sixth empty day is shown as the "leap day". Dates before 1582 use the proleptic Gregorian calendar. Other correlations exist; this is the most widely used today.</p>`
 },
 nah: {
  brand:'Mexicatl Tonalpoali', eyebrow:'Náhuatl de la Huasteca · 13 × 20 · 18 × 20 + 5', h1:['Tonalpoali ','huan xiuhpoali'],
  today:'Nama', bday:'Notlacatilis', spin:'Olinia', follow:'Nama tonali',
  prev:'Yalua', next:'Mostla',
  wallMode:'Modo fondo de pantalla', wallSave:'Guardar fondo (PNG)', tonantzin:'Tonantzin',
  cardTitle:'Tonali ixamatl', download:'Tlajcuiloli ↓',
  bdTitle:'¿Keman otitlacat?', bdOk:'Xiquita', bdCancel:'Amo',
  posterHead:'Mexicatl Tonalpoali',
  facts:{trecena:'Majtlactli huan eyi tonali', veintena:'Sempoali', year:'Xiuitl', cycle:'Xiuhmolpili', god:'Teotl', dir:'Nauhcampa'},
  how:'Cómo se calcula · Quen motlapoa',
  howBody:null
 }
};
SIGNS.forEach(S=>{ ['tes','ten','art_es','art_en'].forEach(k=>{ S[k]=tc(S[k]).replace(/\.$/,''); }); });
DIRS.forEach(d=>tcAll(d)); VEINTENAS.concat(NEMONTEMI).forEach(v=>tcAll(v));
['es','en','nah'].forEach(l=>tcAll(T[l],['howBody','h1'])); T.es.h1=['La Rueda ','de los Días']; T.en.h1=['The Wheel ','of Days']; T.nah.h1=['Tonalpoali ','huan Xiuhpoali'];
