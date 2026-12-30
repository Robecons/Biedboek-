import json,re,shutil,hashlib,os,glob
W='../'  # de app staat in de hoofdmap
src=open('app.js').read()
src=src.replace('Opslaan is niet gelukt. Alleen wie dit biedboek mag bewerken, kan voorstellen overnemen.','Opslaan is niet gelukt. Misschien blokkeert je browser de opslag, bijvoorbeeld in een privévenster.').replace('Opslaan is niet gelukt. Controleer of je bewerkrechten en verbinding hebt.','Opslaan is niet gelukt. Misschien blokkeert je browser de opslag, bijvoorbeeld in een privévenster.').replace('De gedeelde wijzigingen konden niet laden.','De keuzes konden niet laden.')
for x in(",PDF=WEBAPP+'#boek=pdf'","WORD=WEBAPP+'#boek=word'","ORIGINEEL=WEBAPP+'#origineel=word'","KAARTPDF=WEBAPP+'#kaart=pdf'","KAARTWORD=WEBAPP+'#kaart=word'"):
  assert src.count(x)==1;src=src.replace(x,x.replace('WEBAPP+','').replace('#boek=pdf','biedsysteem.pdf').replace('#boek=word','biedsysteem.docx').replace('#origineel=word','biedsysteem-origineel.docx').replace('#kaart=pdf','systeemkaart.pdf').replace('#kaart=word','systeemkaart.docx'))
open(W+'app.js','w').write(src)
h=open('index.html').read()
h=re.sub(r'<meta name="claude:search".*?>\n','<meta name="description" content="Onze Bridgetrainer. Ons biedsysteem: vijfkaart hoog met Multi. Bridge-biedsysteem met uitleg, voorbeelden en oefenvragen."><meta name="robots" content="noindex">\n<meta name="theme-color" content="#123f7a"><meta name="mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-title" content="Bridgetrainer">\n<link rel="manifest" href="manifest.webmanifest"><link rel="icon" href="icons/icon-192.png"><link rel="apple-touch-icon" href="icons/apple-touch-icon.png">\n',h,flags=re.S)
h=re.sub(r'<link rel="stylesheet" href="https://fonts[^>]*>\n','',h)
ff=''.join(f"@font-face{{font-family:{n};font-weight:{w};font-display:swap;src:url(fonts/{n.lower()}-latin-{w}-normal.woff2) format('woff2')}}\n" for n,l in(('Inter',(400,500,600)),('Outfit',(500,600,700))) for w in l)
h=h.replace('<style>\n','<style>\n'+ff,1).replace('<script src="app.js"></script>','<script src="web.js"></script>\n<script src="toegang.js"></script>\n<script src="indeling.js"></script>\n<script src="app.js"></script>')
assert 'googleapis' not in h and 'claude' not in h.lower()
open(W+'index.html','w').write(h)
shutil.copy('toegang.js',W);shutil.copy('indeling.js',W)
for f in 'biedsysteem conventies besluiten wijzigingen open vragen bundels expert'.split(): shutil.copy(f+'.json',W)
shutil.copy('regels.js',W)
shutil.copy(W+'meldingen.json','.')  # staat in de hoofdmap, net als keuzes.json; de kopie is voor de Claude-versie
json.dump({'name':'Onze Bridgetrainer','short_name':'Bridgetrainer','description':'Ons biedsysteem: vijfkaart hoog met Multi','lang':'nl','start_url':'./','scope':'./','display':'standalone','background_color':'#ffffff','theme_color':'#123f7a','icons':[{'src':'icons/icon-192.png','sizes':'192x192','type':'image/png'},{'src':'icons/icon-512.png','sizes':'512x512','type':'image/png'},{'src':'icons/icon-maskable.png','sizes':'512x512','type':'image/png','purpose':'maskable'}]},open(W+'manifest.webmanifest','w'),ensure_ascii=False,indent=1)
open(W+'web.js','w').write('''// De losse web-app toont het gedeelde biedboek: basis plus de keuzes uit keuzes.json. Zelf kiezen kan hier niet, zodat iedereen hetzelfde ziet.
{
const klaar=fetch('keuzes.json').then(r=>r.ok?r.json():{}).then(d=>d.docs||{}).catch(()=>({}));
const nee=async()=>{throw new Error('Alleen lezen')};
const db={doc:()=>({set:nee,delete:nee}),collection:c=>({onSnapshot:f=>klaar.then(a=>f({docs:Object.entries(a).filter(([k,d])=>d&&k.startsWith(c+'/')).map(([k,d])=>({id:k.slice(c.length+1),data:()=>d}))}))})};
window.BIEDWEB=true;
// Verversen: is er bij het openen of terugkomen een nieuwe versie of melding, dan laadt de app opnieuw op dezelfde plek.
const VERSIE='@VERSIE@',PL='biedboek-staat',KLAAR='biedboek-ververst';let staat=null,plek,gemeld=null;
try{plek=JSON.parse(sessionStorage.getItem(PL))||undefined;sessionStorage.removeItem(PL)}catch{}
window.claude={use:async n=>{await klaar;return n==='db'?db:null},hot:{snapshot:f=>{staat=f},data:plek}};
const haal=f=>fetch(f,{cache:'no-cache'}).then(r=>{if(!r.ok)throw 0;return r.text()});
const kijk=async()=>{try{const[w,m]=await Promise.all([haal('sw.js'),haal('meldingen.json')]),v=w.match(/biedboek-(\\w+)/)[1],nieuw=v+'|'+m,anders=v!==VERSIE||gemeld!==null&&m!==gemeld;gemeld??=m;
 if(!anders||!staat||sessionStorage.getItem(KLAAR)===nieuw)return;sessionStorage.setItem(KLAAR,nieuw);sessionStorage.setItem(PL,JSON.stringify(staat()));location.reload()}catch{}};
addEventListener('load',()=>setTimeout(kijk,4000));
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')kijk()});
// Pdf en Word: de app haalt altijd zelf het nieuwste bestand op en geeft het als download, met datum en tijd in de naam. Niet via het adres: dan opent de telefoon het, soms een oude versie.
// De systeemkaart met namen geeft toegang.js.
let halen=false;
document.addEventListener('click',async e=>{const l=e.target.closest?.('a[href]'),m=l?.getAttribute('href').match(/^(biedsysteem|biedsysteem-origineel|systeemkaart)\\.(pdf|docx)$/);if(!m||m[1]==='systeemkaart'&&window.TOEGANG?.ik)return;
 e.preventDefault();if(halen)return;halen=true;const t=l.textContent;l.textContent='Bezig met ophalen';
 try{const[r,w]=await Promise.all([fetch(`${m[0]}?v=${Date.now()}`,{cache:'no-store'}),haal('sw.js').catch(()=>'')]);if(!r.ok)throw 0;
  const u=URL.createObjectURL(await r.blob()),a=document.createElement('a');a.href=u;a.download=(m[1]==='systeemkaart'?'Systeemkaart':m[1]==='biedsysteem-origineel'?'Biedsysteem originele indeling':w.match(/NAAM='([^']+)'/)?.[1]||'Ons Biedboek')+'.'+m[2];document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),6e4);l.textContent=t}
 catch{l.textContent='Ophalen lukt niet, probeer opnieuw';setTimeout(()=>{l.textContent=t},4000)}
 halen=false});
if('serviceWorker'in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
}
''')
fs=sorted(os.path.relpath(p,W) for p in glob.glob(W+'**/*',recursive=True) if os.path.isfile(p) and not p.endswith(('sw.js','README.md','.zip')) and not p.startswith(W+'bron'))
v=hashlib.sha1(b''.join(open(W+f,'rb').read() for f in fs)).hexdigest()[:10]
from pypdf import PdfReader
tijd=PdfReader(W+'biedsysteem.pdf').metadata['/Tijd']
w=open(W+'web.js').read();assert w.count('@VERSIE@')==1;open(W+'web.js','w').write(w.replace('@VERSIE@',v))
open(W+'sw.js','w').write(f"// Eerst het netwerk (max. 3 seconden, bij pdf en Word 20, zodat je daar niet ongemerkt een oude krijgt), anders de bewaarde versie. Zo werkt het biedboek ook zonder internet.\nconst N='biedboek-{v}',F={json.dumps(['./']+fs)},NAAM='Ons Biedboek {tijd}';  // naam van het biedboek als pdf of in Word, gebruikt door web.js\n"+'''self.addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('biedboek-')&&x!==N).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
 e.respondWith((async()=>{if(/\\/systeemkaart\\.(pdf|docx)$/.test(new URL(r.url).pathname)){const k=await caches.match(r.url,{cacheName:'kaart-eigen',ignoreSearch:true});if(k)return k}const c=await caches.open(N),p=new URL(r.url).pathname,groot=/\\.(pdf|docx)$/.test(p);const net=fetch(r,{cache:'no-cache'}).then(a=>{if(a.ok)c.put(groot?p:r,a.clone());return a});net.catch(()=>{});
  try{return await Promise.race([net,new Promise((_,x)=>setTimeout(x,groot?20000:3000))])}catch{return await c.match(r,{ignoreSearch:true})||(r.mode==='navigate'&&await c.match('./'))||net}})())});
''')
