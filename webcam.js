(()=>{
'use strict';
const COMMON='https://www.andalovacanze.com/en/webcams';
const cams=[
 {name:'Cima Paganella',coords:[11.03744,46.14327],url:'https://www.visittrentino.info/it/webcams/cima-paganella_w_2390413'},
 {name:'Rifugio La Roda',coords:[11.036930,46.142450],url:'https://www.visittrentino.info/it/webcams/rifugio-la-roda_w_4132'},
 {name:'Dosson',coords:[11.015970,46.153503],url:'https://dosson.panomax.com/'},
 {name:'Meriz',coords:[11.050633,46.163805],url:'https://meriz.panomax.com/'},
 {name:'Prati di Gaggia (Teresat)',coords:[10.996324,46.150128],url:'https://paganella.panomax.com/teresat'},
 {name:'Arrivo Paganella 2',coords:[11.014947,46.141717],url:COMMON},
 {name:'Rifugio Albi de Mez',coords:[11.023949,46.146550],url:'https://www.visittrentino.info/it/webcams/rifugio-albi-de-mez_w_4136'}
];
const panel=document.getElementById('webcamPanel'),button=document.getElementById('webcamToggle'),close=document.getElementById('webcamClose'),list=document.getElementById('webcamList'),map=window.paganellaMap;
if(!panel||!button||!map)return;
function link(cam){const a=document.createElement('a');a.href=cam.url;a.target='_blank';a.rel='noopener noreferrer';a.textContent='Guarda webcam ufficiale ↗';return a}
function open(){panel.hidden=false;button.setAttribute('aria-expanded','true')}
function hide(){panel.hidden=true;button.setAttribute('aria-expanded','false');button.focus()}
button.addEventListener('click',()=>panel.hidden?open():hide());close.addEventListener('click',hide);
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!panel.hidden)hide()});
for(const cam of cams){
 const row=document.createElement('article');row.className='webcam-card';
 const h=document.createElement('strong');h.textContent='📷 '+cam.name;row.append(h);
 const p=document.createElement('p');p.textContent='Marker nella zona di riferimento; posizione esatta della telecamera non verificata.';row.append(p,link(cam));list.append(row);
 const el=document.createElement('button');el.type='button';el.className='webcam-pin';el.textContent='📷';el.title='Webcam '+cam.name;el.setAttribute('aria-label','Webcam '+cam.name);
 el.addEventListener('click',()=>{window.open(cam.url,'_blank','noopener,noreferrer')});
 markers.push(new maplibregl.Marker({element:el,anchor:'bottom',offset:[14,-7]}).setLngLat(cam.coords).addTo(map));
}
})();
