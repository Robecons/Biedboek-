// De losse web-app toont het gedeelde biedboek: basis plus de keuzes uit keuzes.json. Zelf kiezen kan hier niet, zodat iedereen hetzelfde ziet.
{
const klaar=fetch('keuzes.json').then(r=>r.ok?r.json():{}).then(d=>d.docs||{}).catch(()=>({}));
const nee=async()=>{throw new Error('Alleen lezen')};
const db={doc:()=>({set:nee,delete:nee}),collection:c=>({onSnapshot:f=>klaar.then(a=>f({docs:Object.entries(a).filter(([k,d])=>d&&k.startsWith(c+'/')).map(([k,d])=>({id:k.slice(c.length+1),data:()=>d}))}))})};
window.BIEDWEB=true;
// Verversen: is er bij het openen of terugkomen een nieuwe versie of melding, dan laadt de app opnieuw op dezelfde plek.
const VERSIE='0691e6d6db',PL='biedboek-staat',KLAAR='biedboek-ververst';let staat=null,plek,gemeld=null;
try{plek=JSON.parse(sessionStorage.getItem(PL))||undefined;sessionStorage.removeItem(PL)}catch{}
window.claude={use:async n=>{await klaar;return n==='db'?db:null},hot:{snapshot:f=>{staat=f},data:plek}};
const haal=f=>fetch(f,{cache:'no-cache'}).then(r=>{if(!r.ok)throw 0;return r.text()});
const kijk=async()=>{try{const[w,m]=await Promise.all([haal('sw.js'),haal('meldingen.json')]),v=w.match(/biedboek-(\w+)/)[1],nieuw=v+'|'+m,anders=v!==VERSIE||gemeld!==null&&m!==gemeld;gemeld??=m;
 if(!anders||!staat||sessionStorage.getItem(KLAAR)===nieuw)return;sessionStorage.setItem(KLAAR,nieuw);sessionStorage.setItem(PL,JSON.stringify(staat()));location.reload()}catch{}};
addEventListener('load',()=>setTimeout(kijk,4000));
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')kijk()});
if('serviceWorker'in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
}
