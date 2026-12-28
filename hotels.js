(()=>{'use strict';
const map=window.paganellaMap;if(!map||!window.maplibregl)return;
// Punto di riferimento comune presso Hotel Diana; Bass è nelle immediate vicinanze.
const el=document.createElement('button');el.type='button';el.className='hotel-pin';el.textContent='🏨 Diana · Bass';el.title='Hotel Diana e Hotel Bass (zona indicativa)';el.setAttribute('aria-label','Hotel Diana e Hotel Bass, apri indicazioni');
el.addEventListener('click',()=>{const sheet=document.getElementById('sheet');document.getElementById('detailTitle').textContent='🏨 Hotel Diana e Hotel Bass';document.getElementById('detailText').textContent='Hotel Diana: Via Ponte Lambin 16. Hotel Bass: Via Le Val 2. Indicatore unico di zona, non ingresso esatto di entrambi.';document.getElementById('mapsLink')?.remove();const a=document.createElement('a');a.id='mapsLink';a.className='weather-link';a.href='https://www.google.com/maps/search/?api=1&query='+encodeURIComponent('5272+G8 Andalo, Provincia autonoma di Trento');a.target='_blank';a.rel='noopener noreferrer';a.textContent='🗺️ Indicazioni Google Maps ↗';sheet.append(a);sheet.hidden=false});
new maplibregl.Marker({element:el,anchor:'bottom'}).setLngLat([11.000869,46.163754]).addTo(map);
})();
