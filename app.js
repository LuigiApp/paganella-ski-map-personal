(()=>{
'use strict';
const $=s=>document.querySelector(s),notice=$('#notice'),sheet=$('#sheet');
function warn(t){notice.textContent=t;notice.hidden=false}
if(!window.maplibregl){warn('Mappa non disponibile: verifica la connessione Internet.');return}
const map=new maplibregl.Map({container:'map',style:'https://tiles.openfreemap.org/styles/liberty',center:[11.024,46.153],zoom:12.7,attributionControl:true});
window.paganellaMap=map;
map.addControl(new maplibregl.NavigationControl({showCompass:false}),'top-right');
let ready=false,geoMarker=null;
const show={pista:true,impianto:true,rifugio:true};
const colors=['match',['get','difficolta'],'novice','#28a55d','easy','#1678e6','intermediate','#e0443c','advanced','#1b2530','freeride','#8a45bd','#888c96'];
const named=category=>['all',['==',['get','categoria'],category],['has','nome'],['!=',['get','nome'],'']];
function details(p,feature){$('#detailTitle').textContent=p.nome||'Tracciato senza nome';let text=p.categoria==='pista'?'Difficoltà: '+(p.difficolta_it||p.difficolta||'non classificata'):p.categoria==='impianto'?'Tipologia: '+(p.tipologia||'non indicata'):'Punto di ristoro';if(p.codice)text+=' · Codice: '+p.codice;if(p.numero)text+=' · N. '+p.numero;$('#detailText').textContent=text;const old=document.getElementById('mapsLink');if(old)old.remove();if(p.categoria==='rifugio'&&feature?.geometry?.type==='Point'){const c=feature.geometry.coordinates;if(Array.isArray(c)&&Number.isFinite(c[0])&&Number.isFinite(c[1])){const a=document.createElement('a');a.id='mapsLink';a.className='weather-link';a.href='https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(c[1]+','+c[0]);a.target='_blank';a.rel='noopener noreferrer';a.textContent='🗺️ Apri in Google Maps ↗';sheet.append(a)}}sheet.hidden=false}
$('#close').addEventListener('click',()=>sheet.hidden=true);
async function init(){try{
const res=await fetch('./paganella-completo-v2.geojson');if(!res.ok)throw Error('HTTP '+res.status);const data=await res.json();if(data.type!=='FeatureCollection'||!Array.isArray(data.features))throw Error('GeoJSON non valido');
const tally={pista:0,impianto:0,rifugio:0};for(const f of data.features)if(tally[f.properties?.categoria]!==undefined)tally[f.properties.categoria]++;
$('#count').textContent=tally.pista+' tratti · '+tally.impianto+' impianti · '+tally.rifugio+' ristori';
map.addSource('ski',{type:'geojson',data});
map.addLayer({id:'pista',type:'line',source:'ski',filter:['==',['get','categoria'],'pista'],layout:{'line-join':'round','line-cap':'round'},paint:{'line-color':colors,'line-width':['interpolate',['linear'],['zoom'],10,2.5,14,5,17,9],'line-opacity':.95}});
map.addLayer({id:'impianto',type:'line',source:'ski',filter:['==',['get','categoria'],'impianto'],paint:{'line-color':'#7a2b96','line-width':['interpolate',['linear'],['zoom'],10,2,15,4],'line-dasharray':[2,1.4]}});
map.addLayer({id:'rifugio',type:'circle',source:'ski',filter:['==',['get','categoria'],'rifugio'],paint:{'circle-radius':['interpolate',['linear'],['zoom'],10,5,15,9],'circle-color':'#f2a21b','circle-stroke-width':2,'circle-stroke-color':'#fff'}});
map.addLayer({id:'pista-label',type:'symbol',source:'ski',filter:named('pista'),minzoom:12.5,layout:{'symbol-placement':'line','symbol-spacing':340,'text-field':['get','nome'],'text-font':['Noto Sans Regular'],'text-size':['interpolate',['linear'],['zoom'],12.5,10,15,13,17,15],'text-max-angle':35,'text-rotation-alignment':'map','text-keep-upright':true,'text-padding':8},paint:{'text-color':'#172b39','text-halo-color':'#ffffff','text-halo-width':2.2}});
map.addLayer({id:'impianto-label',type:'symbol',source:'ski',filter:named('impianto'),minzoom:12.3,layout:{'symbol-placement':'line','symbol-spacing':420,'text-field':['get','nome'],'text-font':['Noto Sans Regular'],'text-size':['interpolate',['linear'],['zoom'],12.3,10,15,12,17,14],'text-max-angle':40,'text-rotation-alignment':'map','text-keep-upright':true,'text-padding':8},paint:{'text-color':'#5d1779','text-halo-color':'#fff','text-halo-width':2.3}});
map.addLayer({id:'rifugio-label',type:'symbol',source:'ski',filter:named('rifugio'),minzoom:11.5,layout:{'text-field':['get','nome'],'text-font':['Noto Sans Regular'],'text-size':['interpolate',['linear'],['zoom'],11.5,11,15,13,17,15],'text-anchor':'left','text-offset':[1.1,0],'text-optional':true,'text-padding':3,'text-max-width':13},paint:{'text-color':'#57340a','text-halo-color':'#fff','text-halo-width':2.5}});
for(const id of ['pista','impianto','rifugio','pista-label','impianto-label','rifugio-label']){map.on('click',id,e=>{if(e.features?.length)details(e.features[0].properties||{},e.features[0])});map.on('mouseenter',id,()=>map.getCanvas().style.cursor='pointer');map.on('mouseleave',id,()=>map.getCanvas().style.cursor='')}
const bounds=new maplibregl.LngLatBounds();function visit(c){if(typeof c[0]==='number')bounds.extend(c);else for(const v of c)visit(v)}for(const f of data.features)if(f.geometry?.coordinates)visit(f.geometry.coordinates);if(!bounds.isEmpty())map.fitBounds(bounds,{padding:{top:110,bottom:135,left:30,right:30},maxZoom:14.3,duration:0});ready=true;
}catch(e){warn('Impossibile caricare i dati sciistici: '+e.message)}}
map.on('load',init);map.on('error',e=>{if(!ready&&e.error)warn('Cartografia non disponibile. Controlla la connessione Internet.')});
document.querySelectorAll('[data-layer]').forEach(b=>b.addEventListener('click',()=>{const id=b.dataset.layer;show[id]=!show[id];b.setAttribute('aria-pressed',String(show[id]));for(const layer of [id,id+'-label'])if(map.getLayer(layer))map.setLayoutProperty(layer,'visibility',show[id]?'visible':'none')}));
$('#reset').addEventListener('click',()=>map.flyTo({center:[11.024,46.153],zoom:12.7}));
$('#gps').addEventListener('click',()=>{if(!navigator.geolocation){warn('GPS non disponibile su questo dispositivo.');return}navigator.geolocation.getCurrentPosition(pos=>{const c=[pos.coords.longitude,pos.coords.latitude];if(geoMarker)geoMarker.remove();geoMarker=new maplibregl.Marker({color:'#1475c9'}).setLngLat(c).addTo(map);map.flyTo({center:c,zoom:15})},err=>warn('Impossibile ottenere la posizione: '+err.message),{enableHighAccuracy:true,timeout:12000,maximumAge:15000})});
if('serviceWorker'in navigator)window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}));
})();
