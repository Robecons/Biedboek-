// De losse web-app toont het gedeelde biedboek: basis plus de keuzes uit keuzes.json. Zelf kiezen kan hier niet, zodat iedereen hetzelfde ziet.
{
const klaar=fetch('keuzes.json').then(r=>r.ok?r.json():{}).then(d=>d.docs||{}).catch(()=>({}));
const nee=async()=>{throw new Error('Alleen lezen')};
const db={doc:()=>({set:nee,delete:nee}),collection:c=>({onSnapshot:f=>klaar.then(a=>f({docs:Object.entries(a).filter(([k,d])=>d&&k.startsWith(c+'/')).map(([k,d])=>({id:k.slice(c.length+1),data:()=>d}))}))})};
window.BIEDWEB=true;
// Verversen: is er bij het openen of terugkomen een nieuwe versie of melding, dan laadt de app opnieuw op dezelfde plek.
const VERSIE='2e43871f65',PL='biedboek-staat',KLAAR='biedboek-ververst';let staat=null,plek,gemeld=null;
try{plek=JSON.parse(sessionStorage.getItem(PL))||undefined;sessionStorage.removeItem(PL)}catch{}
window.claude={use:async n=>{await klaar;return n==='db'?db:null},hot:{snapshot:f=>{staat=f},data:plek}};
const haal=f=>fetch(f,{cache:'no-cache'}).then(r=>{if(!r.ok)throw 0;return r.text()});
const kijk=async()=>{try{const[w,m]=await Promise.all([haal('sw.js'),haal('meldingen.json')]),v=w.match(/biedboek-(\w+)/)[1],nieuw=v+'|'+m,anders=v!==VERSIE||gemeld!==null&&m!==gemeld;gemeld??=m;
 if(!anders||!staat||sessionStorage.getItem(KLAAR)===nieuw)return;sessionStorage.setItem(KLAAR,nieuw);sessionStorage.setItem(PL,JSON.stringify(staat()));location.reload()}catch{}};
addEventListener('load',()=>setTimeout(kijk,4000));
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')kijk()});
// Pdf en Word: de app haalt altijd zelf het nieuwste bestand op en geeft het als download, met datum en tijd in de naam. Niet via het adres: dan opent de telefoon het, soms een oude versie.
// De systeemkaart met namen geeft toegang.js.
let halen=false;
document.addEventListener('click',async e=>{const l=e.target.closest?.('a[href]'),m=l?.getAttribute('href').match(/^(biedsysteem|biedsysteem-origineel|systeemkaart)\.(pdf|docx)$/);if(!m||m[1]==='systeemkaart'&&window.TOEGANG?.ik)return;
 e.preventDefault();if(halen)return;halen=true;const t=l.textContent;l.textContent='Bezig met ophalen';
 try{const[r,w]=await Promise.all([fetch(`${m[0]}?v=${Date.now()}`,{cache:'no-store'}),haal('sw.js').catch(()=>'')]);if(!r.ok)throw 0;
  const u=URL.createObjectURL(await r.blob()),a=document.createElement('a');a.href=u;a.download=(m[1]==='systeemkaart'?'Systeemkaart':m[1]==='biedsysteem-origineel'?'Biedsysteem originele indeling':w.match(/NAAM='([^']+)'/)?.[1]||'Ons Biedboek')+'.'+m[2];document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),6e4);l.textContent=t}
 catch{l.textContent='Ophalen lukt niet, probeer opnieuw';setTimeout(()=>{l.textContent=t},4000)}
 halen=false});
if('serviceWorker'in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
}
