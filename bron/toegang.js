// Eigen toegang voor twee partners, alleen in de web-app. De web-sleutel in STEL is openbaar en geen wachtwoord; zonder geheime link geeft Firestore niets vrij.
// Persoonlijke link: #ik=1.<1 of 2>.<geheim>.<bijnaam 1>.<bijnaam 2>.e. Het geheim gaat nooit naar de server.
// Per persoon staat er één versleuteld document online (Firestore, via REST): de voortgang per vraag. Zie LEESMIJ.md.
{
const STEL={project:'ons-biedboek',sleutel:'AIzaSyDcLzOnsfQwbA1Wewc2aD_tsbmy_IgyC0I'},SL='biedboek-toegang',RX=/#ik=1\.([12])\.([\w-]{43})\.([\w-]+)\.([\w-]+)\.e/;
const S=window.TOEGANG_STEL||STEL,enc=new TextEncoder(),dec=new TextDecoder();
if(S.project&&window.crypto?.subtle){
const naar64=b=>{let s='';for(const x of b)s+=String.fromCharCode(x);return btoa(s)},van64=t=>Uint8Array.from(atob(t.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0));
const leesl=()=>{try{const t=JSON.parse(localStorage.getItem(SL));return t&&[1,2].includes(t.ik)&&typeof t.geheim==='string'&&t.namen?.length===2?t:null}catch{return null}};
let T=leesl(),app=null,klok=0,bezig=null,ander={},andert={},anderso={},andertr=null,stand='',vers=0;
// Wie het eerst op dit toestel komt, houdt de voortgang die er al stond. De ander krijgt een eigen plek.
const eerste=()=>{try{return +localStorage.getItem(SL+'-eerste')||0}catch{return 0}};
const neem=t=>{const m=String(t).match(RX);if(!m)return false;
 try{const namen=[m[3],m[4]].map(x=>dec.decode(van64(x)).replace(/\s+/g,' ').trim().slice(0,20));if(namen.some(x=>!x))return false;
  if(!eerste())localStorage.setItem(SL+'-eerste',m[1]);localStorage.setItem(SL,JSON.stringify({ik:+m[1],geheim:m[2],namen,nieuw:1}));return true}catch{return false}};
const uitlink=()=>{if(!location.hash.startsWith('#ik='))return false;const ok=neem(location.hash);try{history.replaceState(null,'',location.pathname+location.search)}catch{}return ok};
if(uitlink())T=leesl();
addEventListener('hashchange',()=>{if(uitlink())location.reload()});
const hash=async t=>new Uint8Array(await crypto.subtle.digest('SHA-256',enc.encode(t)));
const sleutels=T&&(async()=>({id:[...await hash('biedboek-paar|'+T.geheim)].map(x=>x.toString(16).padStart(2,'0')).join(''),aes:await crypto.subtle.importKey('raw',await hash('biedboek-slot|'+T.geheim),'AES-GCM',false,['encrypt','decrypt'])}))();
// De systeemkaart met namen staat versleuteld naast de lege. Met een persoonlijke link geeft de app zelf het ontsleutelde bestand.
// Niet via het adres: Android haalt een download soms buiten sw.js om op en krijgt dan de lege kaart. De cache is er voor wie het adres toch rechtstreeks opent.
const KAART='kaart-eigen',SOORT={pdf:'application/pdf',docx:'application/vnd.openxmlformats-officedocument.wordprocessingml.document'};
let kaarten={},kstand=T?'bezig':'',kbezig=null;
const kzet=x=>{kstand=x;dispatchEvent(new Event('kaartstand'))},kweg=async()=>{try{await window.caches?.delete(KAART)}catch{}};
const kaart=async()=>{if(!T)return kweg();kzet('bezig');
 try{const aes=await crypto.subtle.importKey('raw',await hash('biedboek-kaart|'+T.geheim),'AES-GCM',false,['decrypt']),uit={};
  for(const x in SOORT){const r=await fetch(`systeemkaart.${x}.slot`);if(!r.ok)throw Error(r.status);const b=new Uint8Array(await r.arrayBuffer());
   uit[x]=new Blob([await crypto.subtle.decrypt({name:'AES-GCM',iv:b.slice(0,12),additionalData:enc.encode('kaart.'+x)},aes,b.slice(12))],{type:SOORT[x]})}
  kaarten=uit;kzet('klaar');
  try{const c=await caches.open(KAART);for(const x in uit)await c.put(new URL(`systeemkaart.${x}`,location.href).href,new Response(uit[x]))}catch{}}
 catch(e){if(e.name==='OperationError'){await kweg();kzet('geheim')}else kzet('fout')}};
const khaal=()=>kbezig??=kaart().finally(()=>{kbezig=null});khaal();
const kgeef=x=>{const a=document.createElement('a'),u=URL.createObjectURL(kaarten[x]);a.href=u;a.download='Systeemkaart met namen.'+x;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),6e4)};
document.addEventListener('click',async e=>{const m=T&&e.target.closest?.('a[href]')?.getAttribute('href').match(/^systeemkaart\.(pdf|docx)$/);if(!m)return;e.preventDefault();
 if(!kaarten[m[1]])await khaal();if(kaarten[m[1]])kgeef(m[1])});
const url=(id,wie)=>`${S.url||'https://firestore.googleapis.com'}/v1/projects/${S.project}/databases/(default)/documents/paren/${id}/deel/${wie}?key=${S.sleutel}`;
const haal=async wie=>{const{id,aes}=await sleutels,r=await fetch(url(id,wie),{cache:'no-store'});if(r.status===404)return{};if(!r.ok)throw Error(r.status);
 const b=van64((await r.json()).fields.d.stringValue);return JSON.parse(dec.decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:b.slice(0,12),additionalData:enc.encode('deel'+wie)},aes,b.slice(12))))};
const stuur=async d=>{const{id,aes}=await sleutels,iv=crypto.getRandomValues(new Uint8Array(12)),c=new Uint8Array(await crypto.subtle.encrypt({name:'AES-GCM',iv,additionalData:enc.encode('deel'+T.ik)},aes,enc.encode(JSON.stringify(d)))),b=new Uint8Array(12+c.length);b.set(iv);b.set(c,12);
 const r=await fetch(url(id,T.ik),{method:'PATCH',headers:{'Content-Type':'application/json'},body:JSON.stringify({fields:{d:{stringValue:naar64(b)}}})});if(!r.ok)throw Error(r.status)};
// Een antwoord is [goed, seconde]. Het nieuwste wint, zodat dezelfde persoon ook op een tweede toestel verder kan.
// w is het moment waarop iemand opnieuw begon: alles van daarvoor vervalt, ook op zijn andere toestellen.
const tk=()=>sleutel('biedboek-tijd'),tijden=()=>{try{return JSON.parse(localStorage.getItem(tk()))||{}}catch{return{}}},zettijd=o=>{try{localStorage.setItem(tk(),JSON.stringify(o))}catch{}};
const sleutel=k=>T&&eerste()&&T.ik!==eerste()?k+'-'+T.ik:k;
// Een persoonlijke link zet de naam uit de link op het toestel. Daarna mag je hem wijzigen, maar nooit in die van je partner.
const zelfdenaam=(a,b)=>String(a||'').trim().toLowerCase()===String(b||'').trim().toLowerCase();
if(T)try{const k=sleutel('biedboek-bijnaam'),n=localStorage.getItem(k),[ik,p]=[T.namen[T.ik-1],T.namen[2-T.ik]];if(T.nieuw||!n||zelfdenaam(n,p)&&!zelfdenaam(ik,p))localStorage.setItem(k,ik);if(T.nieuw){delete T.nieuw;localStorage.setItem(SL,JSON.stringify(T))}}catch{}
const tijd=()=>Math.floor(Date.now()/1e3);
const nieuwst=(a,b)=>!b||a&&a[1]>=b[1]?a:b;
const wk=()=>sleutel('biedboek-gewist'),gewist=()=>{try{return +localStorage.getItem(wk())||0}catch{return 0}};
// Trainer: het laatst gekozen niveau telt, en per onderwerp de nieuwste stand. Alleen opnieuw beginnen (w) laat standen vervallen.
const trainer=(a,b,w)=>{const l=[a,b].filter(x=>x&&x.o&&(!w||(x.st||0)>w));if(!l.length)return null;const st=Math.max(...l.map(x=>x.st||0)),o={};
 for(const x of l)for(const[k,y]of Object.entries(x.o))if((!w||(y.t||0)>w)&&(!o[k]||(y.t||0)>(o[k].t||0)))o[k]=y;
 // Het algemene niveau beweegt mee: de laatste wijziging (nt) telt, en daarvan de nieuwste reeks antwoorden (w, met tijd wt).
 const{s,nt,wt,w:reeks,van}=l.filter(x=>(x.st||0)===st).reduce((p,x)=>(x.nt||0)>(p.nt||0)||(x.nt||0)===(p.nt||0)&&(x.wt||0)>(p.wt||0)?x:p);
 return JSON.parse(JSON.stringify({s,o,st:st||undefined,nt,wt,w:reeks,van}))};
const zelfde=(a,b)=>{const f=x=>x&&JSON.stringify([x.s,x.st||0,x.nt||0,x.wt||0,x.van||0,Object.entries(x.o).sort(([p],[q])=>p<q?-1:1).map(([k,y])=>[k,y.n,y.r,y.b||0,y.t||0])]);return f(a)===f(b)};
async function gelijk(){
 try{const ver=await haal(T.ik),v=ver.v||{},w=Math.max(gewist(),ver.w||0),telt=x=>x&&(!w||x[1]>w),t=tijden(),hier=Object.fromEntries(Object.entries(app.lees()).map(([k,g])=>[k,[g,t[k]||0]])),uit={};
  for(const k of new Set([...Object.keys(v),...Object.keys(hier)])){const x=nieuwst(telt(hier[k])?hier[k]:null,telt(v[k])?v[k]:null);if(x)uit[k]=x}
  // Alleen aanpassen wat hier anders is: nieuwer op een ander toestel, of vervallen door opnieuw beginnen.
  const bij={};for(const k of new Set([...Object.keys(uit),...Object.keys(hier)]))if(uit[k]!==hier[k]){bij[k]=uit[k]?.[0]??null;if(uit[k])t[k]=uit[k][1];else delete t[k]}
  if(w>gewist())try{localStorage.setItem(wk(),w)}catch{}
  if(Object.keys(bij).length){zettijd(t);app.schrijf(bij)}
  const th=app.trlees(),tn=trainer(th,ver.tr,w);if(!zelfde(th,tn))app.trzet(tn);
  // Niveau per soort vraag. in en ip: wat persoon 1 koos voor zichzelf en voor persoon 2; die staan alleen in het document van persoon 1. so: de stand van ieder zelf.
  // Per soort wint het nieuwste. Opnieuw beginnen wist de stand, niet de keuzes.
  const sh=app.soort(),mt=x=>Array.isArray(x)?x[1]:x?.t||0,mix=(a={},b={},na=0)=>{const o={};for(const k of new Set([...Object.keys(a),...Object.keys(b)])){const x=mt(a[k])>=mt(b[k])?a[k]:b[k];if(x&&(!na||mt(x)>na))o[k]=x}return o};
  const gl=(a={},b={})=>{const k=Object.keys(a);return k.length===Object.keys(b).length&&k.every(x=>JSON.stringify(a[x])===JSON.stringify(b[x]))},sn={so:mix(sh.so,ver.so,w),...(T.ik===1?{in:mix(sh.in,ver.in),ip:mix(sh.ip,ver.ip)}:{})};
  if(!Object.keys(sn).every(k=>gl(sn[k],sh[k])))app.soortzet(sn);
  if(!Object.keys(sn).every(k=>gl(sn[k],ver[k]))||w!==(ver.w||0)||!zelfde(tn,ver.tr||null)||Object.keys(v).length!==Object.keys(uit).length||Object.entries(uit).some(([k,x])=>!v[k]||v[k][0]!==x[0]||v[k][1]!==x[1]))await stuur({w,v:uit,...(tn?{tr:tn}:{}),...Object.fromEntries(Object.entries(sn).filter(([,o])=>Object.keys(o).length))});
  const zij=await haal(3-T.ik);andertr=zij.tr&&zij.tr.o&&zij.tr.s?zij.tr:null;ander=Object.fromEntries(Object.entries(zij.v||{}).map(([k,x])=>[k,x[0]]));andert=Object.fromEntries(Object.entries(zij.v||{}).map(([k,x])=>[k,x[1]]));anderso=zij.so||{};if(T.ik===2)app.soortzet({in:zij.in||{},ip:zij.ip||{}});stand='goed';vers=Date.now()}
 catch(e){stand=e.name==='OperationError'?'geheim':'fout'}
 app.klaar()}
const nu=()=>{clearTimeout(klok);klok=0;return bezig??=gelijk().finally(()=>{bezig=null})};
const straks=ms=>{clearTimeout(klok);klok=setTimeout(()=>bezig?straks(2000):nu(),ms)};
window.TOEGANG={sleutel,vanpartner:n=>!!T&&zelfdenaam(n,T.namen[2-T.ik]),neem,ik:T?.ik||0,namen:T?.namen||[],tijd,straks:()=>{if(T&&app)straks(1000)},ander:()=>ander,andertijd:()=>andert,andersoort:()=>anderso,andertrainer:()=>andertr,stand:()=>stand,kaart:()=>kstand,
 start(a){if(!T)return;app=a;nu();document.addEventListener('visibilitychange',()=>{if(document.hidden?klok:Date.now()-vers>6e4)nu()});addEventListener('online',()=>nu())},
 antwoord(k){if(!T)return;const t=tijden();t[k]=tijd();zettijd(t);straks(4000)},
 ververs(){if(T&&app&&Date.now()-vers>1e4)nu()},
 wis(){if(!T)return;try{localStorage.setItem(wk(),tijd());localStorage.removeItem(tk())}catch{}straks(300)},
 stop(){localStorage.removeItem(SL);kweg().then(()=>location.reload())}};
}}
