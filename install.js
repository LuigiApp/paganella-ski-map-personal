(()=>{
'use strict';
const box=document.getElementById('installPrompt'),start=document.getElementById('installStart'),later=document.getElementById('installLater'),help=document.getElementById('installHelp');
if(!box||!start||!later||!help)return;
const standalone=()=>matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
if(standalone())return;
const ua=navigator.userAgent;
const ios=/iPhone|iPad|iPod/.test(ua)||(/Macintosh/.test(ua)&&navigator.maxTouchPoints>1);
const android=/Android/.test(ua);
let deferred=null;
function show(){if(!standalone()&&!sessionStorage.getItem('paganella-install-dismissed'))box.hidden=false}
function instructions(){
 help.hidden=false;
 if(ios){help.innerHTML='<strong>Su iPhone o iPad</strong><ol><li>Apri questa pagina in Safari.</li><li>Tocca Condividi (quadrato con freccia) oppure il menu Condividi.</li><li>Seleziona Aggiungi alla schermata Home.</li><li>Se disponibile, attiva Apri come app web e premi Aggiungi.</li></ol>';}
 else if(android){help.innerHTML='<strong>Su Android</strong><ol><li>Apri questa pagina con Chrome.</li><li>Tocca il menu ⋮.</li><li>Scegli Installa app o Aggiungi a schermata Home.</li><li>Conferma.</li></ol>';}
 else {help.innerHTML='<strong>Installazione</strong><p>Nel menu del browser cerca Installa app oppure Aggiungi alla schermata Home. Se non è disponibile, continua a usare la mappa dal link.</p>';}
}
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();deferred=e;show()});
start.addEventListener('click',async()=>{if(deferred){const p=deferred;deferred=null;try{await p.prompt();const choice=await p.userChoice;if(choice?.outcome==='accepted')box.hidden=true;else instructions()}catch(e){instructions()}}else instructions()});
later.addEventListener('click',()=>{box.hidden=true;sessionStorage.setItem('paganella-install-dismissed','1')});
window.addEventListener('appinstalled',()=>{box.hidden=true;deferred=null});
// iOS does not dispatch beforeinstallprompt; Android may not either.
if(ios||android)show();
})();
