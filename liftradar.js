(()=>{'use strict';
// Solo stati espliciti per singola pista/impianto; aggregati NON sono associabili a linee.
const url='https://liftradar.eu/json/it/paganella.details.json';
const output=document.getElementById('liftStatus');
const norm=v=>String(v??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]/g,'');
function state(v){if(typeof v==='boolean')return v?'open':'closed';if(typeof v==='number')return v===1?'open':v===0?'closed':null;const s=String(v??'').toLowerCase();if(['open','opened','aperto','aperta','operating'].includes(s))return 'open';if(['closed','chiuso','chiusa','not_operating'].includes(s))return 'closed';return null}
function entries(root,keys){for(const key of keys){const a=root?.[key];if(Array.isArray(a))return a}return []}
function process(payload){const data=window.paganellaGeojson,map=window.paganellaMap;if(!data||!map?.getSource('ski'))return;
 const lists={pista:Array.isArray(payload.slopes)?payload.slopes:[],impianto:Array.isArray(payload.lifts)?payload.lifts:[]};
 const dict={pista:new Map(),impianto:new Map()};
 for(const k of Object.keys(lists))for(const item of lists[k]){if(!item||typeof item!=='object')continue;const st=state(item.status);const name=norm(item.name);if(st&&name)dict[k].set(name,st)}
 const timestamp=Date.parse(payload.fetched_at||'');if(!Number.isFinite(timestamp)||Date.now()-timestamp>6*60*60*1000||timestamp>Date.now()+5*60*1000){output.textContent='Dati LiftRadar non recenti: stati non verificati';return}
 let matched=0,closed=0;const copy=structuredClone(data);
 for(const f of copy.features){const k=f.properties?.categoria;if(!dict[k])continue;const key=norm(f.properties.nome);const st=key&&dict[k].get(key);if(st){f.properties.stato_live=st;matched++;if(st==='closed')closed++}else delete f.properties.stato_live}
 if(matched){map.getSource('ski').setData(copy);output.textContent=`${matched} tracciati verificati · ${closed} chiusi · rilevazione ${new Date(timestamp).toLocaleTimeString('it-IT',{hour:'2-digit',minute:'2-digit'})}`}else output.textContent='Stati singoli non disponibili su LiftRadar';
}
async function update(){try{const r=await fetch(url,{cache:'no-store'});if(!r.ok)throw Error('HTTP '+r.status);const payload=await r.json();process(payload)}catch(e){output.textContent='Stati non disponibili (LiftRadar)';console.warn('LiftRadar:',e.message)}}
window.addEventListener('paganella-data-ready',update);setInterval(()=>{if(window.paganellaGeojson)update()},30*60*1000);
})();
