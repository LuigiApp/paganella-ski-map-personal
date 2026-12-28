(()=>{
'use strict';
const cams=[
['Cima Paganella',[11.03744,46.14327],'https://www.visittrentino.info/it/webcams/cima-paganella_w_2390413'],
['Rifugio La Roda',[11.036930,46.142450],'https://www.visittrentino.info/it/webcams/rifugio-la-roda_w_4132'],
['Dosson',[11.015970,46.153503],'https://dosson.panomax.com/'],
['Meriz',[11.050633,46.163805],'https://meriz.panomax.com/'],
['Prati di Gaggia',[10.996324,46.150128],'https://paganella.panomax.com/teresat'],
['Arrivo Paganella 2',[11.014947,46.141717],'https://www.andalovacanze.com/en/webcams'],
['Rifugio Albi de Mez',[11.023949,46.146550],'https://www.visittrentino.info/it/webcams/rifugio-albi-de-mez_w_4136']];
const map=window.paganellaMap,btn=document.getElementById('webcamToggle');if(!map||!btn)return;
const markers=cams.map(([name,coords,url])=>{const el=document.createElement('button');el.type='button';el.className='webcam-pin';el.textContent='📷';el.title=name;el.setAttribute('aria-label','Apri webcam '+name);el.addEventListener('click',e=>{e.stopPropagation();window.open(url,'_blank','noopener,noreferrer')});return new maplibregl.Marker({element:el,anchor:'bottom',offset:[14,-7]}).setLngLat(coords).addTo(map)});
let visible=false;markers.forEach(m=>m.getElement().style.display='none');btn.setAttribute('aria-pressed','false');btn.removeAttribute('aria-expanded');btn.removeAttribute('aria-controls');
btn.addEventListener('click',()=>{visible=!visible;markers.forEach(m=>{m.getElement().style.display=visible?'':'none'});btn.setAttribute('aria-pressed',String(visible))});
})();
