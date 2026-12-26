(()=>{
'use strict';
const panel=document.getElementById('weatherPanel'),toggle=document.getElementById('weatherToggle'),close=document.getElementById('weatherClose'),status=document.getElementById('weatherStatus'),locations=document.getElementById('weatherLocations');
const POINTS=[{name:'Andalo',lat:46.166,lon:11.004,elevation:1040},{name:'Cima Paganella',lat:46.14327,lon:11.03744,elevation:2125}];
const REFRESH_MS=30*60*1000;
let lastSuccess=0,loading=false;
const codeLabel=c=>{if(c===0)return 'Sereno';if([1,2,3].includes(c))return 'Nuvolosità variabile';if([45,48].includes(c))return 'Nebbia';if([51,53,55,56,57].includes(c))return 'Pioviggine';if([61,63,65,66,67,80,81,82].includes(c))return 'Pioggia';if([71,73,75,77,85,86].includes(c))return 'Neve';if([95,96,99].includes(c))return 'Temporale';return 'Condizioni non classificate'};
const value=(v,unit='')=>typeof v==='number'&&Number.isFinite(v)?`${Math.round(v)}${unit}`:'n.d.';
const stamp=s=>s?String(s).replace('T',' '):'n.d.';
const hour=s=>String(s).slice(11,16);
function element(tag,className,text){const e=document.createElement(tag);if(className)e.className=className;if(text!==undefined)e.textContent=text;return e}
function render(place,data){
 if(!data||!data.current||!data.hourly||!Array.isArray(data.hourly.time))throw Error('Risposta meteo incompleta');
 const c=data.current,h=data.hourly,card=element('article','weather-card');
 card.append(element('h3','',place.name));
 card.append(element('div','weather-current',value(c.temperature_2m,'°C')+' · '+codeLabel(c.weather_code)));
 card.append(element('div','',`Vento ${value(c.wind_speed_10m,' km/h')} · Raffiche ${value(c.wind_gusts_10m,' km/h')}`));
 card.append(element('div','',`Precipitazioni ${typeof c.precipitation==='number'?c.precipitation.toFixed(1)+' mm':'n.d.'} · Neve ${typeof c.snowfall==='number'?c.snowfall.toFixed(1)+' cm':'n.d.'}`));
 card.append(element('div','weather-meta',`Modello meteo, non stazione · quota modello ${value(data.elevation,' m')} · dati riferiti alle ${stamp(c.time)}`));
 card.append(element('div','weather-meta','Prossime ore (previsioni)'));
 const strip=element('div','weather-hours');
 const now=c.time||'';let start=h.time.findIndex(t=>t>=now.slice(0,13));if(start<0)start=0;
 for(let i=start;i<Math.min(start+6,h.time.length);i++){
  const cell=element('div','weather-hour');
  cell.append(element('strong','',hour(h.time[i])));
  cell.append(element('div','',value(h.temperature_2m?.[i],'°C')));
  cell.append(element('div','',`Neve ${value(h.snowfall?.[i],' cm')}`));
  cell.append(element('div','',`Pioggia/neve ${value(h.precipitation_probability?.[i],'%')}`));
  strip.append(cell);
 }
 card.append(strip);return card;
}
async function fetchPoint(place){
 const q=new URLSearchParams({latitude:String(place.lat),longitude:String(place.lon),elevation:String(place.elevation),timezone:'Europe/Rome',forecast_days:'2',current:'temperature_2m,weather_code,wind_speed_10m,wind_gusts_10m,precipitation,snowfall',hourly:'temperature_2m,precipitation_probability,snowfall'});
 const ctrl=new AbortController(),timer=setTimeout(()=>ctrl.abort(),12000);
 try{const res=await fetch('https://api.open-meteo.com/v1/forecast?'+q,{signal:ctrl.signal,cache:'no-store'});if(!res.ok)throw Error('HTTP '+res.status);return await res.json()}finally{clearTimeout(timer)}
}
async function load(){
 if(loading||Date.now()-lastSuccess<REFRESH_MS)return;
 loading=true;status.textContent='Caricamento dati meteo reali…';locations.replaceChildren();
 const results=await Promise.allSettled(POINTS.map(fetchPoint));let ok=0;
 results.forEach((r,i)=>{if(r.status==='fulfilled')try{locations.append(render(POINTS[i],r.value));ok++}catch(e){locations.append(element('p','',POINTS[i].name+': dati non disponibili'))}else locations.append(element('p','',POINTS[i].name+': meteo non disponibile'))});
 status.textContent=ok?`Dati disponibili per ${ok} località su 2 · aggiornamento richiesto ${new Date().toLocaleTimeString('it-IT',{hour:'2-digit',minute:'2-digit'})}`:'Meteo non disponibile. Controlla la connessione e riprova.';
 if(ok===POINTS.length)lastSuccess=Date.now();loading=false;
}
function open(){panel.hidden=false;toggle.setAttribute('aria-expanded','true');load()}
function hide(){panel.hidden=true;toggle.setAttribute('aria-expanded','false');toggle.focus()}
toggle.addEventListener('click',()=>panel.hidden?open():hide());close.addEventListener('click',hide);
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!panel.hidden)hide()});
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&!panel.hidden)load()});
setInterval(()=>{if(!document.hidden&&!panel.hidden)load()},60000);
})();
