import json,re,shutil,hashlib,os,glob
W='../'  # de app staat in de hoofdmap
src=open('app.js').read()
x="+BHTML()+HIST}";assert src.count(x)==1
src=src.replace(x,"+BHTML()+HIST;h=(window.BIEDWEB?.blok()||'')+h}")
src=src.replace('Opslaan is niet gelukt. Alleen wie dit biedboek mag bewerken, kan voorstellen overnemen.','Opslaan is niet gelukt. Misschien blokkeert je browser de opslag, bijvoorbeeld in een privévenster.').replace('Opslaan is niet gelukt. Controleer of je bewerkrechten en verbinding hebt.','Opslaan is niet gelukt. Misschien blokkeert je browser de opslag, bijvoorbeeld in een privévenster.').replace('Overnemen kan als je bent ingelogd en dit biedboek mag bewerken.','Overnemen kan zodra de pagina helemaal is geladen.').replace('De gedeelde wijzigingen konden niet laden.','De keuzes konden niet laden.')
src=src.replace("<button class=\"knop\" data-a=\"tab\" data-k=\"3\">Open punten</button>","<button class=\"knop\" data-a=\"tab\" data-k=\"3\">Open punten</button><button class=\"knop\" data-a=\"tab\" data-k=\"4\">Keuzes delen</button>",1)
src=src.replace('data-k="4">Wijzigingen</button></div>`','data-k="4">Wijzigingen en delen</button></div>`')
open(W+'app.js','w').write(src)
h=open('index.html').read()
h=re.sub(r'<meta name="claude:search".*?>\n','<meta name="description" content="Bridge-biedsysteem met uitleg, voorbeelden en oefenvragen."><meta name="robots" content="noindex">\n<meta name="theme-color" content="#123f7a"><meta name="mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-title" content="Biedboek">\n<link rel="manifest" href="manifest.webmanifest"><link rel="icon" href="icons/icon-192.png"><link rel="apple-touch-icon" href="icons/apple-touch-icon.png">\n',h,flags=re.S)
h=re.sub(r'<link rel="stylesheet" href="https://fonts[^>]*>\n','',h)
ff=''.join(f"@font-face{{font-family:{n};font-weight:{w};font-display:swap;src:url(fonts/{n.lower()}-latin-{w}-normal.woff2) format('woff2')}}\n" for n,l in(('Inter',(400,500,600)),('Outfit',(500,600,700))) for w in l)
h=h.replace('<style>\n','<style>\n'+ff,1).replace('<script src="app.js"></script>','<script src="web.js"></script>\n<script src="app.js"></script>')
assert 'googleapis' not in h and 'claude' not in h.lower()
open(W+'index.html','w').write(h)
for f in 'biedsysteem conventies besluiten open vragen bundels partijen'.split(): shutil.copy(f+'.json',W)
if os.environ.get('KEUZES'):  # export van de collectie bids uit de Claude-versie, een JSON-object per regel
  L=[json.loads(l) for l in open(os.environ['KEUZES']) if l.strip().startswith('{')];D=[x for x in L if 'data' in x]
  json.dump({'soort':'biedboek-keuzes','docs':{'bids/'+x['id']:x['data'] for x in D}},open(W+'keuzes.json','w'),ensure_ascii=False,indent=1);print(len(D),'keuzes')
json.dump({'name':'Interactief biedboek','short_name':'Biedboek','lang':'nl','start_url':'./','scope':'./','display':'standalone','background_color':'#ffffff','theme_color':'#123f7a','icons':[{'src':'icons/icon-192.png','sizes':'192x192','type':'image/png'},{'src':'icons/icon-512.png','sizes':'512x512','type':'image/png'},{'src':'icons/icon-maskable.png','sizes':'512x512','type':'image/png','purpose':'maskable'}]},open(W+'manifest.webmanifest','w'),ensure_ascii=False,indent=1)
open(W+'web.js','w').write('''// Opslag en delen voor de losse web-app. Gedeelde keuzes staan in keuzes.json; eigen keuzes blijven op dit toestel.
{
const SL='biedboek-keuzes';let basis={},eigen={};const L={};
try{eigen=JSON.parse(localStorage.getItem(SL))||{}}catch{}
const alles=()=>Object.fromEntries(Object.entries({...basis,...eigen}).filter(([,v])=>v));
const vuur=()=>{const a=Object.entries(alles());for(const[c,f]of Object.entries(L))f({docs:a.filter(([k])=>k.startsWith(c+'/')).map(([k,d])=>({id:k.slice(c.length+1),data:()=>d}))})};
const bewaar=n=>{localStorage.setItem(SL,JSON.stringify(n));eigen=n;vuur()};
const klaar=fetch('keuzes.json').then(r=>r.ok?r.json():{}).then(d=>{basis=d.docs||{}}).catch(()=>{});
const db={doc:p=>({set:async d=>bewaar({...eigen,[p]:JSON.parse(JSON.stringify(d))}),delete:async()=>{const n={...eigen};if(basis[p])n[p]=null;else delete n[p];bewaar(n)}}),collection:c=>({onSnapshot:f=>{L[c]=f;vuur()}})};
window.claude={use:async n=>{await klaar;return n==='db'?db:null}};
const zeg=t=>{const m=document.getElementById('meld');m.textContent=t;setTimeout(()=>{if(m.textContent===t)m.textContent=''},6000)};
const goed=d=>d&&d.soort==='biedboek-keuzes'&&d.docs&&typeof d.docs==='object'&&Object.entries(d.docs).every(([k,v])=>/^(bids|voorbeelden)\\/[\\w.-]+$/.test(k)&&v&&typeof v==='object'&&!Array.isArray(v));
window.BIEDWEB={blok:()=>`<h2>Keuzes delen</h2><p>Wat je hier kiest, staat alleen op dit toestel. Stuur je keuzes als bestand naar je partners, of zet het bestand als keuzes.json op de website. Dan ziet iedereen ze.</p><div class="act"><button class="knop vol" data-w="stuur">Stuur mijn keuzes</button><button class="knop" data-w="lees">Lees keuzes in</button>${Object.keys(eigen).length?'<button class="knop" data-w="wis">Terug naar de gedeelde keuzes</button>':''}</div><input type="file" id="wfile" accept=".json,application/json" hidden>`};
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
''')
fs=sorted(os.path.relpath(p,W) for p in glob.glob(W+'**/*',recursive=True) if os.path.isfile(p) and not p.endswith(('sw.js','README.md','.zip')) and not p.startswith(W+'bron'))
v=hashlib.sha1(b''.join(open(W+f,'rb').read() for f in fs)).hexdigest()[:10]
open(W+'sw.js','w').write(f"// Eerst het netwerk (max. 3 seconden), anders de bewaarde versie. Zo werkt het biedboek ook zonder internet.\nconst N='biedboek-{v}',F={json.dumps(['./']+fs)};\n"+'''self.addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('biedboek-')&&x!==N).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
 e.respondWith((async()=>{const c=await caches.open(N);const net=fetch(r,{cache:'no-cache'}).then(a=>{if(a.ok)c.put(r,a.clone());return a});net.catch(()=>{});
  try{return await Promise.race([net,new Promise((_,x)=>setTimeout(x,3000))])}catch{return await c.match(r,{ignoreSearch:true})||(r.mode==='navigate'&&await c.match('./'))||net}})())});
''')
