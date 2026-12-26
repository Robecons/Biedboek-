// Opslag voor de losse web-app. Gedeelde keuzes staan in keuzes.json. Nieuwe eigen keuzes maken kan hier niet meer; die van vroeger blijven op het toestel tot iemand ze terugdraait.
{
const SL='biedboek-keuzes';let basis={},eigen={};const L={};
try{eigen=JSON.parse(localStorage.getItem(SL))||{}}catch{}
const alles=()=>Object.fromEntries(Object.entries({...basis,...eigen}).filter(([,v])=>v));
const vuur=()=>{const a=Object.entries(alles());for(const[c,f]of Object.entries(L))f({docs:a.filter(([k])=>k.startsWith(c+'/')).map(([k,d])=>({id:k.slice(c.length+1),data:()=>d}))})};
const bewaar=n=>{localStorage.setItem(SL,JSON.stringify(n));eigen=n;vuur()};
const klaar=fetch('keuzes.json').then(r=>r.ok?r.json():{}).then(d=>{basis=d.docs||{}}).catch(()=>{});
const db={doc:p=>({set:async d=>bewaar({...eigen,[p]:JSON.parse(JSON.stringify(d))}),delete:async()=>{const n={...eigen};delete n[p];bewaar(n)}}),collection:c=>({onSnapshot:f=>{L[c]=f;vuur()}})};
window.claude={use:async n=>{await klaar;return n==='db'?db:null}};
const zeg=t=>{const m=document.getElementById('meld');m.textContent=t;setTimeout(()=>{if(m.textContent===t)m.textContent=''},6000)};
const goed=d=>d&&d.soort==='biedboek-keuzes'&&d.docs&&typeof d.docs==='object'&&Object.entries(d.docs).every(([k,v])=>/^(bids|voorbeelden)\/[\w.-]+$/.test(k)&&v&&typeof v==='object'&&!Array.isArray(v));
window.BIEDWEB={eigen:p=>p?!!eigen[p]:Object.keys(eigen).length>0,blok:()=>!Object.keys(eigen).length?'':`<h2>Eigen keuzes op dit toestel</h2><p>Op dit toestel staan nog keuzes die je zelf hebt gemaakt. Alleen jij ziet ze. Je kunt ze hieronder een voor een terugdraaien, of in één keer teruggaan naar het gedeelde biedboek.</p><div class="act"><button class="knop vol" data-w="stuur">Stuur mijn keuzes</button><button class="knop" data-w="lees">Lees keuzes in</button><button class="knop" data-w="wis">Terug naar de gedeelde keuzes</button></div><input type="file" id="wfile" accept=".json,application/json" hidden>`};
document.addEventListener('click',async e=>{const b=e.target.closest('[data-w]');if(!b)return;const w=b.dataset.w;
 if(w==='stuur'){const f=new File([JSON.stringify({soort:'biedboek-keuzes',docs:alles()},null,1)],'keuzes.json',{type:'application/json'});
  if(navigator.canShare?.({files:[f]})&&matchMedia('(pointer:coarse)').matches){try{await navigator.share({files:[f],title:'Keuzes biedboek'});return}catch(x){if(x.name==='AbortError')return}}
  const a=document.createElement('a');a.href=URL.createObjectURL(f);a.download='keuzes.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),9e3);zeg('Het bestand keuzes.json is gedownload.')}
 else if(w==='lees')document.getElementById('wfile').click();
 else if(w==='wis'){if(!b.dataset.zeker){b.dataset.zeker=1;b.textContent='Zeker? Je eigen keuzes verdwijnen';return}try{bewaar({});zeg('Je ziet weer de gedeelde keuzes.')}catch{zeg('Dit is niet gelukt.')}}});
document.addEventListener('change',async e=>{if(e.target.id!=='wfile'||!e.target.files[0])return;let d;try{d=JSON.parse(await e.target.files[0].text())}catch{}
 e.target.value='';if(!goed(d))return zeg('Dit is geen bestand met keuzes uit het biedboek.');
 if(Object.keys(eigen).length&&!confirm('De keuzes uit het bestand vervangen je eigen keuzes op dit toestel. Doorgaan?'))return;
 const n={...d.docs};for(const k in basis)if(!(k in n))n[k]=null;
 for(const k in n)if(n[k]&&JSON.stringify(n[k])===JSON.stringify(basis[k]))delete n[k];
 try{bewaar(n);zeg('De keuzes zijn ingelezen.')}catch{zeg('Opslaan is niet gelukt.')}});
if('serviceWorker'in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
}
