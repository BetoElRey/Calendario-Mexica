/* El Calendario Mexica · Lo que guardas se queda en este aparato.
   Cada dato va en su propia clave (calmex:...). Nada se envía a un servidor.
   Si el navegador no deja guardar, la app usa el enlace de la página, como antes. */
(function(){
const VERSION=16, PRE='calmex:', PARTS=['d','loc','unit','lang','L','ton'];
let box=null; try{ const s=window.localStorage; s.setItem(PRE+'test','1'); s.removeItem(PRE+'test'); box=s; }catch(e){}
let failed=false;
function get(k){ if(!box) return null; try{ const v=box.getItem(PRE+k); return v==null?null:JSON.parse(v); }catch(e){ return null; } }
function put(k,v){ if(!box) return false; try{ if(v==null) box.removeItem(PRE+k); else box.setItem(PRE+k,JSON.stringify(v)); return true; }catch(e){ failed=true; window.dispatchEvent(new Event('keepfail')); return false; } }
function set(k,v){ const ok=put(k,v); if(ok){ put('changed',Date.now()); if(k==='d'&&navigator.storage&&navigator.storage.persist) navigator.storage.persist().catch(()=>{}); } return ok; }
const enc=o=>btoa(unescape(encodeURIComponent(JSON.stringify(o)))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
function dec(q){ q=String(q).replace(/\s+/g,'').replace(/-/g,'+').replace(/_/g,'/'); while(q.length%4) q+='='; return JSON.parse(decodeURIComponent(escape(atob(q)))); }
const isD=d=>!!(d&&typeof d==='object'&&d.p&&Array.isArray(d.b));
const NEUTRAL={w:'auto',s:'',sp:'bed',so:'auto',g:'food'};
const hasD=d=>isD(d)&&!!(d.b.length||(d.n||[]).length||Object.keys(d.o||{}).length||Object.keys(d.p).some(k=>String(d.p[k])!==(NEUTRAL[k]||'')));
function okLoc(l){ if(!l||typeof l!=='object') return null; const lat=+l.lat, lon=+l.lon; if(l.lat==null||l.lon==null||!isFinite(lat)||!isFinite(lon)||Math.abs(lat)>90||Math.abs(lon)>180) return null;
  return {name:String(l.name||'').slice(0,60),lat:+lat.toFixed(3),lon:+lon.toFixed(3),cc:String(l.cc||'').replace(/[^A-Za-z]/g,'').slice(0,2)}; }

/* Enlaces de versiones anteriores: traían las notas y el lugar en la dirección. */
const q=new URLSearchParams(location.search), link={d:null,loc:null,unit:null};
try{ if(q.get('d')){ const d=dec(q.get('d')); if(isD(d)) link.d=d; } }catch(e){}
if(q.get('lat')&&q.get('lon')) link.loc=okLoc({name:q.get('n'),lat:q.get('lat'),lon:q.get('lon'),cc:q.get('cc')});
if(q.has('u')) link.unit=q.get('u')==='f';
function strip(){ try{ const u=new URL(location.href); ['d','lat','lon','n','cc','u'].forEach(k=>u.searchParams.delete(k)); history.replaceState(null,'',u); }catch(e){} }
let pending=null;
if(box&&(link.d||link.loc||link.unit!==null)){
  const p={}; let stuck=false;
  if(hasD(link.d)){ const mine=get('d'); if(!hasD(mine)) stuck=!set('d',link.d)||stuck; else if(JSON.stringify(mine)!==JSON.stringify(link.d)) p.d=link.d; }
  if(link.loc){ const mine=okLoc(get('loc')); if(!mine) stuck=!set('loc',link.loc)||stuck; else if(mine.lat!==link.loc.lat||mine.lon!==link.loc.lon) p.loc=link.loc; }
  if(link.unit!==null&&get('unit')===null) set('unit',link.unit);
  if(p.d||p.loc) pending=p; else if(!stuck) strip();
}
/* Lee lo guardado; sin permiso para guardar, lee el enlace. */
function start(k){ if(box&&!failed) return k==='loc'?okLoc(get(k)):get(k); return link[k]===undefined?null:link[k]; }

/* Respaldo completo: camas, siembras, notas, lugar, unidades, idioma y tema. */
function pack(now){ const o={calmex:2,version:VERSION,at:new Date().toISOString()}; PARTS.forEach(k=>{ const v=get(k); if(v!=null) o[k]=v; }); Object.assign(o,now||{}); return enc(o); }
function read(text){ const o=dec(text); if(o&&o.calmex===2) { /* Todo respaldo trae notas: sin ellas está dañado y borraría las actuales. */ if(!isD(o.d)) throw new Error('bad'); return o; } if(isD(o)) return {calmex:1,d:o}; throw new Error('bad'); }
function current(){ const o={}; PARTS.forEach(k=>{ const v=get(k); if(v!=null) o[k]=v; }); return o; }
/* Un respaldo 1 solo trae notas: no toca lugar ni idioma. Lo anterior queda para "Deshacer". */
function write(o){ const before=current(), keys=o.calmex===1?['d']:PARTS;
  if(!put('undo',before)) return false;
  for(const k of keys){ if(!put(k,k==='loc'?okLoc(o.loc):o[k])){ put('undo',null); PARTS.forEach(j=>put(j,before[j])); return false; } }
  put('changed',Date.now()); return true; }
function undo(){ const b=get('undo'); if(!b) return false; PARTS.forEach(k=>put(k,b[k])); put('undo',null); put('changed',Date.now()); return true; }
function fresh(){ try{ const u=new URL(location.href); ['d','lat','lon','n','cc','u','L','tema'].forEach(k=>u.searchParams.delete(k)); history.replaceState(null,'',u); }catch(e){} location.reload(); }
window.KEEP={version:VERSION,get ok(){return !!box&&!failed},get pending(){return pending},get,set,put,start,pack,read,write,undo,strip,fresh,hasD,
  takeLink(){ const o=Object.assign({calmex:2},current(),pending); if(!write(o)) return false; pending=null; strip(); return true; }, dropLink(){ pending=null; strip(); }};
})();
