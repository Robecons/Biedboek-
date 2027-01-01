{
const $=i=>document.getElementById(i),app=$('app');
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const kl=s=>esc(s).replace(/\n*^• (.*)$\n?/gm,'<span class="bul">$1</span>').replace(/[♣♦♥♠]/g,c=>`<span class="${c}">${c}</span>`);
const zij=b=>/^\(.*\)$/.test(b);
const kaart=(b,x='')=>{const t=zij(b)?b.slice(1,-1):b;return `<span class="bid${zij(b)?' zij':''}${t.length>4?' lang':''} ${x}">${kl(t)}</span>`};
const sl=r=>(r.na?r.na+' > ':'')+r.bod,toon=p=>p.split(' > ').join(' – ');
const T=['Afspraken','Biedverloop','Oefenen','Open punten','Wijzigingen','Beheersing','Indeling per niveau'],G=['Wij openen','Zij openen','Slem en overig','Niet spelen'],TB='Wij openen, zij bieden tussen',ZT='Zij openen, wij bieden tussen',gnaam=g=>g===G[1]?ZT:g;   // op het scherm heet de groep 'Zij openen' overal ZT
const HIST='<details class="wdag"><summary>Eerdere versies van het biedboek</summary>'+[['Oktober 2025','Basissysteem.'],['20 mei 2026','Uitbreiding met zwakke SA in de 3e en 4e hand (vooralsnog niet spelen), Niemeijer 3♣ en Jacoby 3♦/♥ na 1SA, transfer 2♠ en 2SA na 1SA, aangepaste slemconventies.'],['25 augustus 2026','Two-way checkback Stayman, 2SA - 3SA als bijbod met 5-4 ♠/♥, Zwakke 2♥/2♠ (heette toen Strict 5 M+) inclusief 6 krt. zwak, inverted minors vervallen na een bod maar niet na doublet, 2♣ met 8 of 10 slagen en 2♦ met 9 slagen, verder bieden na een reële zwakke 2-opening en na een Multi 2♦ van de tegenstanders.'],['25 september 2026','Checkback Stayman na 2SA-herbieding, vervolg na een obstructief 2♦/♥/♠-volgbod na voorpas van partner. Nog te bespreken: doublet na 1♣ - (1♦).']].map(([d,t])=>`<div class="uit"><b>${d}</b>\n${kl(t)}</div>`).join('')+'</details>';
let BES=null;
// Scherm Wijzigingen: gewijzigde afspraken per dag, uit wijzigingen.py. Wat na het bouwen in de Claude-versie is gekozen, staat er los boven.
let WZ={dagen:[],keuzes:[]};
const WSIT=[['wij','Alleen wij bieden'],['tussen',TB],['zij','Zij openen']],dag1=d=>new Date(d+'T12:00').toLocaleDateString('nl-NL',{day:'numeric',month:'long'});
const wregel=w=>`<article class="wzg"><h4>${kl(w.t)}</h4><dl><dt>Was</dt><dd class="was">${w.was?kl(w.was):'Hier stond nog niets over in het biedboek.'}</dd><dt>Nu</dt><dd>${kl(w.nu)}</dd></dl>${w.later?`<p class="dim">Op ${dag1(w.later)} opnieuw gewijzigd. Kijk daar voor de laatste afspraak.</p>`:''}${w.k&&op.has(w.k)?`<button class="link" data-a="ga" data-k="${esc(w.k)}" aria-label="Bekijk dit bod: ${esc(toon(w.k))}">Bekijk dit bod</button>`:''}</article>`;
const wdag=(d,i)=>`<details class="wdag"${i?'':' open'}><summary>${dag2(d.d+'T12:00')} <span class="dim">${d.l.length} ${d.l.length===1?'afspraak':'afspraken'}</span></summary>${WSIT.map(([s,t])=>[t,d.l.filter(w=>w.s===s)]).filter(x=>x[1].length).map(([t,l])=>`<h3>${t}</h3>${l.map(wregel).join('')}`).join('')}</details>`;
let menu=false,basis=[],wijz={},R=[],kind=new Map(),op=new Map(),tab=T[0],groep=G[0],kies='',form=null,q='',db=null,mag=false,wacht=false,sessie=null,VR=null,OP=[],BSL=[],eff={},cd=0,C=[],conv='',eigen=[],vf=null,BU=null,EX=null,od=3,terug=null;

// Basis uit biedsysteem.json, met daaroverheen de wijzigingen uit de database
// Bewerkknoppen (mag) zijn er alleen in de Claude-versie, voor wie daar mag bewerken. In de web-app ziet iedereen hetzelfde.
const docId=k=>[...k].map(c=>/[a-z0-9]/i.test(c)?c:'-'+c.charCodeAt(0).toString(16)+'-').join('');
const rang=b=>{const m=b.match(/^\(?([1-7])(♣|♦|♥|♠|SA)/);return m?m[1]*5+['♣','♦','♥','♠','SA'].indexOf(m[2]):/^(pas|r?dbl)/.test(b)?0:99};
// Overgenomen voorstellen (BSL) komen als kleine aanvullingen bovenop de basis en de eigen wijzigingen
let bm=new Map();
function samen(){eff={...wijz};if(bm.size!==basis.length)bm=new Map(basis.map(r=>[sl(r)+(r.bod?'':'#'),r]));
 for(const b of[...BSL].sort((x,y)=>x.op-y.op))for(const s of b.sets||[]){const w=wijz[s.k];if(w&&(w.op||0)>b.op)continue;
  const p=s.k.split(' > '),bod=p.pop(),c=eff[s.k]||bm.get(s.k);if(!c&&!s.set)continue;
  const n={...(c||{na:p.join(' > '),bod,pt:'',tekst:'',hfst:'Eigen toevoeging',nieuw:true}),...(s.set||{}),bev:b.op};
  if(n.aan)n.aan=n.aan.filter(v=>!(s.set&&v in s.set));
  if(s.ver)n.verd=s.ver.reduce((t,[x,y])=>t.replace(x,y),n.verd||'');
  if(s.bij)for(const[v,t]of Object.entries(s.bij))if(!(n[v]||'').includes(t))n[v]=(n[v]?n[v]+'\n':'')+t;
  if(n.vs){n.vs={...n.vs};for(const v of Object.keys(s.set||{})){delete n.vs[v];if(v==='forcing'){delete n.vs.pas;delete n.vs.doel}}if(!Object.keys(n.vs).length)delete n.vs}
  eff[s.k]=n}}
const gewijz=k=>{const e=eff[k],b=bm.get(k);return !!e&&(!b||e.weg||e.oefuit||!e.blijf&&(e.tekst!==b.tekst||(e.pt!==b.pt&&!!b.pt)))};
const dag2=t=>new Date(t).toLocaleDateString('nl-NL',{day:'numeric',month:'long',year:'numeric'});
const open1=r=>r.bod&&(r.vs||r.voorstel)&&gr(sl(r))!==G[3];
const OPo=()=>OP.filter(o=>!BSL.some(b=>b.punt===o.id));
async function neem(titel,sets,x={}){const t=Date.now();try{for(let i=0;i<sets.length;i+=120){const op=t+i/120;await db.doc('bids/besluit-'+op).set({k:'besluit:'+op,na:'',bod:'',titel,sets:sets.slice(i,i+120),op,...x})}
 meld('Overgenomen. Terugdraaien kan bij Meer, Wijzigingen.');return true}catch(e){meld('Opslaan is niet gelukt. Misschien blokkeert je browser de opslag, bijvoorbeeld in een privévenster.');return false}}
function bouw(){
 samen();const wijz=eff;
 R=basis.map(r=>wijz[sl(r)+(r.bod?'':'#')]||r).filter(r=>!r.weg);
 const heeft=new Set(basis.map(r=>sl(r)+(r.bod?'':'#')));
 for(const[k,r]of Object.entries(wijz))if(!heeft.has(k)&&!r.weg){let i=R.findIndex(x=>x.na===r.na&&x.bod&&!zij(x.bod)===!zij(r.bod)&&(r.na||x.groep===r.groep)&&rang(x.bod)>rang(r.bod));i<0?R.push(r):R.splice(i,0,r)}
 kind=new Map();op=new Map();R.forEach(r=>{(kind.get(r.na)||kind.set(r.na,[]).get(r.na)).push(r);if(r.bod)op.set(sl(r),r)});
 const bereik=new Set(),loop=k=>(kind.get(k)||[]).forEach(r=>{bereik.add(r);if(r.bod)loop(sl(r))});loop('');R=R.filter(r=>bereik.has(r))}
const gr=k=>op.get(k.split(' > ')[0])?.groep||G[0];
const vragen=()=>{const m=new Map();R.filter(r=>r.vraag).forEach(r=>{const s=r.vraag.replace(/[♣♦♥♠]/g,'');m.has(s)?m.get(s).n++:m.set(s,{r,n:1})});return[...m.values()]};
const vr=r=>(gr(sl(r))===G[3]?'<span class="lb">Spelen wij niet</span>':'')+(open1(r)?' <span class="lb open">Open vraag</span>':'')+(r.vraag?`<span class="vraag"><b>Open vraag.</b> ${kl(r.vraag)}</span>`:'');
const inh=r=>(r.pt?`<span class="pt">${kl(r.pt)}${/[\d+]$/.test(r.pt)&&r.groep!==G[2]?' pt.':''}</span> `:'')+`<span class="tx">${kl(r.tekst)}</span>`+vr(r);

const besl=k=>BES?.biedingen.find(b=>b.k===k&&b.nu);
const pnten=k=>OPo().filter(o=>o.raakt.includes(k)||(o.na===k&&o.raakt.some(x=>x.startsWith(k))));
const status=r=>{const k=sl(r),w=gewijz(k);return gr(k)===G[3]?['Spelen wij niet','grijs']:r.vraag?['Open vraag','open']:r.voorstel?['Voorstel','open']:w?[bm.has(k)?'Aangepast in dit biedboek':'Toegevoegd in dit biedboek','']:['Afgesproken','']};
const isTB=k=>gr(k)===G[0]&&k.split(' > ').some(b=>zij(b)||b.startsWith('pas-pas'));
const sit=k=>gr(k)===G[0]&&isTB(k)?TB:gr(k);
const onb='<span class="onb">Nog niet vastgesteld</span>';
const ptt=r=>r.pt?kl(r.pt)+(/[\d+]$/.test(r.pt)?' punten':''):'';
function feiten(r){const slem=gr(sl(r))===G[2],m=v=>r.aan?.includes(v)?' <span class="dim">(aangevuld)</span>':'';if(slem||zij(r.bod)||r.bod.startsWith('pas-pas')||gr(sl(r))===G[3])return'';
 const s=r.vs||{},g=t=>`<span class="vst">${esc(t)}</span>`,pp=t=>g(t+(/^[<\d][^a-z]*$/.test(t)?' punten':''));
 const f=[['Kracht',s.pt?pp(s.pt):ptt(r)||(r.vol?'<span class="dim">Voegt niets toe</span>':r.bod==='pas'?'':'<span class="dim">Niet genoemd in het Word-biedboek</span>')],['Verdeling',r.verd?kl(r.verd):''],['Soort bod',s.aard?g(s.aard):r.aard?esc(r.aard)+m('aard'):r.bod==='pas'?'':onb],['Bedoeling',s.doel?g(s.doel):r.doel?esc(r.doel)+m('doel'):''],['Forcing',s.forcing?g(s.forcing):r.forcing?esc(r.forcing)+m('forcing'):onb],['Mag partner passen?',s.pas?g(s.pas):r.pas?esc(r.pas):onb],['Voorwaarden',r.vw?kl(r.vw):''],['Voorrang en uitzondering',r.uitz?kl(r.uitz):'']].filter(x=>x[1]);
 return `<dl class="feiten">${f.map(([t,v])=>`<div><dt>${t}</dt><dd>${v}</dd></div>`).join('')}</dl>${voorst(r)}`}
const groepvan=k=>OPo().find(o=>o.groep&&o.raakt.includes(k));
function voorst(r){const k=sl(r),o=open1(r)&&groepvan(k);if(!o)return'';const n=o.raakt.length,z=o.keuzes[o.advies];
 return `<div class="punten"><b>${kl(o.onduidelijk)}</b><p>Voorstel: ${kl(z.t)}${n>1?` Dit geldt voor ${n} vergelijkbare biedingen.`:''}</p><div class="act" style="padding:0">${mag?`<button class="knop vol" data-a="kies" data-k="${o.id}" data-n="${o.advies}">Neem over</button>`:''}<button class="knop" data-a="punt" data-k="${o.id}">Bekijk de keuze</button></div></div>`}
const wijzig=r=>{const k=esc(sl(r));return `<h3>Gegevens wijzigen</h3><div class="act" style="padding:0">${['Niet forcing','Eén ronde forcing','Mancheforcing'].filter(x=>x!==r.forcing).map(x=>`<button class="knop" data-a="kf" data-k="${k}" data-v="${x}">${x}</button>`).join('')}${r.bod==='pas'?'':['Natuurlijk','Kunstmatig'].filter(x=>x!==r.aard).map(x=>`<button class="knop" data-a="ka" data-k="${k}" data-v="${x}">${x}</button>`).join('')}</div>`};
const puntblok=k=>{const g=op.get(k)&&open1(op.get(k))&&groepvan(k),l=pnten(k).filter(o=>o!==g&&(!o.groep||o.raakt.includes(k)));return l.length?`<div class="punten"><b>${l.length===1?'Hier is nog een open punt':'Hier zijn nog '+l.length+' open punten'}</b>${l.map(o=>`<button data-a="punt" data-k="${o.id}">${kl(o.titel)} ›</button>`).join('')}</div>`:''};
function herkomst(r){const k=sl(r),b=besl(k);return `<details class="bron"><summary>Bron en geschiedenis</summary><p>Bron: biedboek van 25 september 2026, hoofdstuk "${esc(r.hfst)}".</p>${r.aan?.length?`<p>Aangevuld, stond niet in het Word-biedboek: ${r.aan.map(x=>({forcing:'forcing',aard:'soort bod',doel:'bedoeling',pt:'kracht'}[x])).join(', ')}.${r.aan.includes('forcing')&&r.vsw?' '+kl(r.vsw):''}</p>`:''}<p>${r.bev?'Gekozen op '+dag2(r.bev)+'.':wijz[k]?'Daarna aangepast in dit biedboek.':b?'Gekozen of gecorrigeerd op 25 december 2026.':'Bevestigingsdatum: niet bekend.'}</p>${b?`<p class="dim">Vorige tekst: ${b.was?kl(b.was):'dit bod stond er nog niet in.'}</p>`:''}${mag&&!r.vs&&!zij(r.bod)&&!r.bod.startsWith('pas-pas')&&![G[2],G[3]].includes(gr(k))?wijzig(r):''}</details>`}
function formulier(){const f=form,r=f.r;return `<form class="uit" id="f"><b>${f.nieuw?(r.na?'Nieuw vervolg na '+kl(toon(r.na)):'Nieuwe opening'):'Bewerk '+(r.bod?kl(toon(sl(r))):'toelichting na '+kl(toon(r.na)))}</b>
${f.nieuw?`<label for="fb">Bod (2K, 2R, 2H, 2S, 2SA, pas, dbl; van de tegenpartij tussen haakjes)</label><input id="fb" autocomplete="off" value="${esc(f.v?.fb??'')}">`:''}
<label for="fp">Punten</label><input id="fp" autocomplete="off" value="${esc(f.v?.fp??r.pt)}"><label for="ft">Betekenis</label><textarea id="ft">${esc(f.v?.ft??r.tekst)}</textarea>
<label for="fv">Open vraag (leeg maken als jullie besloten hebben)</label><input id="fv" autocomplete="off" value="${esc(f.v?.fv??r.vraag??'')}">
<div class="act"><button class="knop vol">Opslaan</button><button type="button" class="knop" data-a="stop">Annuleer</button>${f.nieuw?'':'<button type="button" class="knop" data-a="weg">Verwijder dit bod</button>'}</div></form>`}
const rolvan=(p,i)=>{const b=p[i];if(zij(b)||/^\(/.test(b)||b.startsWith('pas-pas'))return'tegenpartij';const k=p.join(' > ');if(gr(k)===G[2])return'';const n=p.slice(0,i).filter(x=>!zij(x)&&!/^\(/.test(x)&&!x.startsWith('pas-pas')).length;return gr(k)===G[1]?(n%2?'partner':'jij'):n%2?'bijbieder':'openaar'};
const beurt=k=>{if(gr(k)===G[2])return'';const p=k.split(' > ');return /pas-pas-/.test(k)?'openaar':rolvan([...p,'x'],p.length)||''};
const strook=k=>{const p=k.split(' > ');return `<div class="strook"><div class="kaarten">${p.map((b,i)=>`<button data-a="ga" data-k="${esc(p.slice(0,i+1).join(' > '))}" aria-label="Ga naar ${esc(b)}"><small>${rolvan(p,i)}</small>${kaart(b,i===p.length-1?'nu':'')}</button>`).join('')}</div><div class="act"><button class="knop" data-a="ga" data-k="${esc(p.slice(0,-1).join(' > '))}">‹ Eén bod terug</button><button class="knop" data-a="opnieuw" data-k="">Nieuwe biedserie</button></div></div>`};
const bodrij=r=>`<button class="rij" data-a="ga" data-k="${esc(sl(r))}">${kaart(r.bod)}<span>${inh(r)}</span><span class="pijl" aria-hidden="true">${kind.has(sl(r))?'›':''}</span></button>`;
const toelicht=r=>form&&!form.nieuw&&form.r===r?formulier():`<div class="uit">${kl(r.tekst)}${vr(r)}${mag?`<div class="act" style="padding-bottom:0"><button class="knop" data-a="bewerk" data-k="${esc((r.na?r.na:'')+' > #')}">Bewerk toelichting</button></div>`:''}</div>`;
const situatievragen=k=>{const g=new Set();return Object.entries(VR||{}).flatMap(([c,l])=>l.map(v=>({...v,c:c[0]==='_'?'':c}))).filter(v=>!v.kop&&v.na===k&&!vfout(v)&&!hoort(v)?.vs?.pt&&!hoort(v)?.voorstel&&!g.has(vkey(v))&&g.add(vkey(v)))};
// Oefenen kan op twee momenten: de keuze waar dit bod uit komt, en het vervolg erna. Altijd met verschillende antwoorden.
const gevarieerd=k=>{const l=situatievragen(k);return new Set(l.map(v=>v.bod)).size>1?l.length:0};
const spreid=l=>{const g=new Map();schud(l).forEach(v=>(g.get(v.bod)||g.set(v.bod,[]).get(v.bod)).push(v));const r=[],b=[...g.values()];for(let i=0;r.length<l.length;i++)b.forEach(x=>x[i]&&r.push(x[i]));return r};
// Wie vanuit Afspraken of Biedverloop een onderdeel oefent, wil daar meer over weten (wens van de gebruiker, 29 december 2026): dan telt geen enkele instelling van de pagina Oefenen, ook niet wie opent, tussenbod of aantal. Alle niveaus komen om en om, en daarbinnen zonder tussenbod, met tussenbod en hun opening; ook wat Beheerst is. data-h op de knop en S.heel zeggen dat.
const omenom=l=>{const f=(l,g)=>{const t={};return l.map((v,i)=>{const n=g(v);return[v,t[n]=(t[n]||0)+1,i]}).sort((a,b)=>a[1]-b[1]||a[2]-b[2]).map(x=>x[0])};return f(f(l,tbsoort),v=>soortniveau(vkey(v))||1)};
function oefknop(k){const p=k.split(' > '),o=p.slice(0,-1).join(' > '),eigen=!zij(p.at(-1))&&!p.at(-1).startsWith('pas-pas'),a=gevarieerd(k),b=eigen?gevarieerd(o):0,kn=(d,t,n,v)=>`<button class="knop${v?' vol':''}" data-a="oefsit" data-h="1" data-k="${esc(d)}">${t}${n>10?'':` (${n})`}</button>${n>10?`<button class="knop" data-a="oefsit" data-h="1" data-n="99" data-k="${esc(d)}">Alle ${n} ${d?'na '+kl(toon(d)):'openingen'}</button>`:''}`;
 return(a?kn(k,'Oefen: wat bied je na '+kl(toon(k))+'?',a,true):'')+(b?kn(o,o?'Oefen: wat bied je na '+kl(toon(o))+'?':'Oefen: wat open je?',b,!a):'')}
function stand(k){const l=kind.get(k)||[],r=op.get(k),slem=gr(k)===G[2],st=status(r);
 const n=l.filter(x=>!x.bod),wij=l.filter(x=>x.bod&&!(zij(x.bod)||x.bod.startsWith('pas-pas'))),ov=l.filter(x=>x.bod&&(zij(x.bod)||x.bod.startsWith('pas-pas')));
 const cv=C.filter(c=>c.stap.some(s=>s.bod?s.bod.some(b=>(s.na?s.na+' > ':'')+b===k):s.na===k));
 return strook(k)+(form&&!form.nieuw&&form.r===r?formulier():`<section class="kern"><div class="kernkop">${kaart(r.bod)}<div>${rolvan(k.split(' > '),k.split(' > ').length-1)?`<small class="dim">${rolvan(k.split(' > '),k.split(' > ').length-1)} biedt</small>`:''}<p>${kl(r.tekst||'Geen nadere omschrijving.')}</p></div></div><span class="lb ${st[1]}">${st[0]}</span>${r.vraag?`<p>${kl(r.vraag)}</p>`:''}${feiten(r)}</section>`)
 +puntblok(k)+meldhier(k)+n.filter(x=>x.tekst||x.vraag).map(toelicht).join('')+(form?.nieuw&&form.r.na===k?formulier():'')
 +(wij.length?`<h3>${slem?'Antwoorden':`${beurt(k)[0].toUpperCase()+beurt(k).slice(1)} kan nu bieden`}</h3>`+wij.map(bodrij).join(''):ov.length?'':`<p class="dim">${r.doel==='Eindbod'||r.bod==='pas'?'Hier eindigt het bieden.':'Het vervolg is nog niet vastgesteld.'}</p>`)
 +(ov.length?`<h3>${slem?'Bij een tussenbod':'Als de tegenpartij ertussen komt'}</h3>`+ov.map(bodrij).join(''):'')
 +`<h3>Leren en oefenen</h3><div class="act">${oefknop(k)}${cv.map(c=>`<button class="knop" data-a="uitleg" data-n="0" data-k="${c.id}">Uitleg ${kl(c.naam)}</button><button class="knop" data-a="uitleg" data-n="1" data-k="${c.id}">Voorbeelden</button>`).join('')}${!slem&&/[Ff]it|[Ss]teun|slem/.test(r.tekst)&&!zij(r.bod)?`<button class="knop" data-a="slem" data-k="">Slemafspraken</button>`:''}</div>`
 +`<div class="act">${meldknop('a:'+k)}</div>`+herkomst(r)+(mag?`<div class="act"><button class="knop" data-a="bewerk" data-k="${esc(k)}">Bewerk dit bod</button><button class="knop" data-a="nieuw" data-k="${esc(k)}">Vervolg toevoegen</button></div>`:'')}
// Wie vanuit het oefenen iets opzoekt, gaat met één tik terug naar dezelfde vraag of uitslag. De sessie zelf blijft ongemoeid.
const kanterug=()=>tab!==T[2]&&!!sessie&&terug?.s===sessie;
const oefbalk=()=>kanterug()?`<div class="oefbalk"><button class="knop vol terug" data-a="terugoef" data-k="">‹ Terug naar ${sessie.soort==='verg'?'de vergelijking':sessie.soort==='uitn'?'de uitnodiging':sessie.soort==='partij'?'de bieding':sessie.i>=sessie.l.length?'de uitslag':'de oefenvraag'}</button></div>`:'';
const terugoef=()=>{for(let n=hier-1;n>=0;n--)if(PAD[n].tab===T[2]&&PAD[n].sessie===sessie)return naar(n);terug=null;tab=T[2];teken();scrollTo(0,0)};

// Terug naar het vorige scherm. teken() merkt zelf dat het scherm is veranderd (gelijk) en onthoudt dan het vorige, met scrollplek en open uitklapvakken.
// PAD: alle schermen tot nu toe, hier: waar we zijn. De browser krijgt per scherm een eigen stap, zodat ook de terugknop van browser en telefoon werkt.
// br: waar de browser is, bezig: wacht nog op de browser. Lukt het daar niet, dan werkt de knop in de app gewoon door.
let PAD=[],hier=0,br=0,bezig=0,hist=true,loop=Math.random().toString(36).slice(2);
const plaats=()=>({tab,groep,kies,conv,cd,q,od,wie,sessie,terug,i:sessie?.i||0,nr:sessie?.nr||0,eind:!!sessie?.eind,naam:naamvraag,y:0,open:[]});
const gelijk=(a,b)=>a.tab===b.tab&&a.naam===b.naam&&(a.tab===T[0]?a.conv===b.conv&&a.cd===b.cd:a.tab===T[1]?a.groep===b.groep&&a.kies===b.kies:a.tab===T[2]?(a.sessie===b.sessie||a.sessie?.soort==='trainer'&&b.sessie?.soort==='trainer')&&a.i===b.i&&a.nr===b.nr&&a.eind===b.eind:a.tab!==T[5]||a.wie===b.wie);
const bewaar=()=>{const w=PAD[hier];if(w){w.y=scrollY;w.open=[...app.querySelectorAll('details')].map(d=>+d.open)}};
function onthoud(){if(sessie?.soort==='trainer'&&!trlees())sessie=null;const n=plaats(),w=PAD[hier];if(!w||gelijk(w,n)){PAD[hier]={...n,y:w?.y||0,open:w?.open||[]};return}
 bewaar();PAD.length=++hier;PAD.push(n);schuif()}
const merk=n=>({biedboek:loop,n});
// Zet de browser op dezelfde stap als de app
function schuif(){if(!hist||bezig||br===hier)return;try{if(br<hier)while(br<hier){history.pushState(merk(br+1),'');br++}else{bezig=setTimeout(()=>{bezig=0},700);history.go(hier-br)}}catch{hist=false}}
function naar(n){const p=PAD[n];bewaar();hier=n;
 ({tab,groep,kies,conv,cd,q,od,wie,sessie,terug}=p);naamvraag=p.naam;form=vf=null;menu=wisvraag=false;
 if(sessie?.soort==='partij')spelnaar(sessie,p);else if(sessie&&sessie.i!==p.i){sessie.i=p.i;sessie.keus=sessie.a?.[p.i]||'';sessie.nu=[]}
 if(tab===T[5])TG?.ververs();
 teken();herstel(p);schuif()}
const herstel=p=>{const d=app.querySelectorAll('details');if(d.length===p.open.length)d.forEach((x,i)=>x.open=!!p.open[i]);scrollTo(0,p.y)};
// De knop "Terug naar" blijft binnen het onderdeel waar je bent, en ontbreekt op het beginscherm daarvan. Kwam je hier vanuit een ander onderdeel, dan gaat hij naar dat beginscherm (-1).
// Liep je tussendoor even naar een ander onderdeel en kwam je op hetzelfde scherm terug, dan telt het bezoek ervoor gewoon mee.
const beginscherm=()=>tab===T[0]?!conv:tab===T[1]?!(kies&&op.has(kies))&&[G[0],TB,G[1]].includes(groep):tab===T[2]?!sessie:true;
const zelfdeniveau=(a,b)=>gelijk(a,b)||a.tab===T[0]&&b.tab===T[0]&&a.conv===b.conv;
const terugplek=()=>{let a=hier;for(let n=hier-1;n>=0;n--){if(PAD[n].tab!==tab)continue;if(n<a-1&&!zelfdeniveau(PAD[n],PAD[a]))break;if(!zelfdeniveau(PAD[n],PAD[hier]))return n;a=n}return -1};
const stap=()=>{if(form||vf)return meld('Sla eerst je wijziging op of annuleer.');if(beginscherm())return;const n=terugplek();if(n>=0)return naar(n);
 if(tab===T[0]){conv='';cd=0;q=''}else if(tab===T[1]){kies='';groep=[G[0],TB,G[1]].includes(groep)?groep:G[0]}else sessie=null;teken();scrollTo(0,0)};
addEventListener('popstate',e=>{const n=e.state?.biedboek===loop?e.state.n:null;
 if(bezig){clearTimeout(bezig);bezig=0;if(n!==null)br=n;return schuif()}
 if(n===null){if(e.state?.biedboek)history.back();else{br=hier+1;try{history.replaceState(merk(br),'')}catch{}}return}   // een stap van vóór het herladen, of een link met een hekje
 br=n;if(n===hier)return;if(form||vf||!PAD[n]){if(PAD[n])meld('Sla eerst je wijziging op of annuleer.');return schuif()}
 naar(n)});
// Het scherm waar een ronde is begonnen. Een ronde uit een link van je partner hoort bij Oefenen.
const oorsprong=S=>{let n=PAD.findIndex(p=>p.sessie===S)-1;while(n>=0&&PAD[n].tab===T[2]&&PAD[n].sessie)n--;return n>=0&&(PAD[n].tab===T[2]||!S.p&&!S.tegen)?n:-1};
const klaar=S=>{const n=oorsprong(S);if(n>=0)return naar(n);sessie=null;conv='';tab=T[2];teken();scrollTo(0,0)};
// Nog een ronde: de vorige ronde is dan geen stap meer, anders moet je er later helemaal doorheen terug
const opnieuw=(S,f)=>{const n=oorsprong(S);f();if(sessie===S||n<0)return;PAD[n+1]=PAD[hier];hier=n+1;PAD.length=hier+1;schuif()};
const naamvan=p=>p.tab===T[0]?p.conv?kl(C.find(c=>c.id===p.conv)?.naam||T[0]):p.q.trim()?'de zoekresultaten':T[0]:p.tab===T[1]?p.kies?kl(toon(p.kies)):T[1]:p.tab===T[5]?'je overzicht':p.tab!==T[2]||!p.sessie?p.tab
 :(S=>S.soort==='verg'?'de vergelijking':S.soort==='uitn'?'de uitnodiging':S.soort==='trainer'?'je niveaus':p.eind||['vb','exp'].includes(S.soort)&&p.i>=(S.k==='t:'?S.n:S.l.length)?'de uitslag':S.soort==='partij'?'spel '+p.nr:'vraag '+(p.i+1))(p.sessie);
const klaarnaam=S=>{const n=oorsprong(S);return n<0?T[2]:naamvan(PAD[n])},stopnaam=S=>{const n=oorsprong(S);return n<0||PAD[n].tab===T[2]?'Stoppen':'Stoppen en terug'};
const terugbalk=()=>{if(beginscherm())return oefbalk();const n=terugplek();return oefbalk()+`<div class="terugbalk"><button class="knop terug" data-a="stap" data-k="">‹ Terug naar ${n<0?tab:naamvan(PAD[n])}</button></div>`};
function begin0(){const l=(kind.get('')||[]).filter(r=>r.groep===groep),n=l.filter(r=>!r.bod),b=l.filter(r=>r.bod);
 const blok=(t,f)=>{const x=b.filter(f);return x.length?`<h3>${t}</h3>`+x.map(bodrij).join(''):''};
 const tb=()=>{const m=new Map();R.forEach(r=>{if(r.bod&&(zij(r.bod)||r.bod.startsWith('pas-pas'))&&r.na&&gr(r.na)===G[0]){const o=r.na.split(' > ')[0];(m.get(o)||m.set(o,[]).get(o)).push(r)}});return[...m].map(([o,x])=>`<h3>Na onze opening ${kl(o)}</h3><div class="act" style="padding-top:0">${x.map(r=>`<button class="knop" data-a="ga" data-k="${esc(sl(r))}">${kl(toon(sl(r)).replace('pas-pas-(dbl)','pas – pas – (dbl)'))}</button>`).join('')}</div>`).join('')};
 const lijst=groep===TB?'<p class="dim">Kies de serie. Biedingen van de tegenpartij staan tussen haakjes.</p>'+tb():groep===G[1]?blok('Zij openen 1 in een kleur',r=>/^\(1[♣♦♥♠]\)/.test(r.bod))+blok('Zij openen 1SA: hoe sterk is die?',r=>r.bod.startsWith('(1SA'))+blok('Zij openen 2♦: wat betekent dat?',r=>r.bod.startsWith('(2♦'))+blok('Zij openen zwak, hoger',r=>/^\((2[♥♠]|3)/.test(r.bod)):b.map(bodrij).join('');
 return `<p class="dim">Volg het bieden stap voor stap en zie wat elk bod betekent.</p><div class="drie">${[G[0],TB,G[1]].map(g=>`<button class="groot" data-a="groep" data-k="${g}" aria-pressed="${groep===g}">${gnaam(g)}</button>`).join('')}</div>${groep===G[3]?'<p class="dim">Dit hebben jullie bewust buiten het systeem gelaten.</p>':''}${n.map(toelicht).join('')}${lijst}
 ${mag&&groep!==TB?(form?.nieuw&&!form.r.na?formulier():'<div class="act"><button class="knop" data-a="nieuw" data-k="">Opening toevoegen</button></div>'):''}
 <h3>Overig</h3><div class="act"><button class="knop" data-a="groep" data-k="${G[2]}">Slem en overig</button><button class="knop" data-a="groep" data-k="${G[3]}">Spelen wij niet</button><button class="knop" data-a="tab" data-k="3">Open punten</button></div>`}
const punt=o=>`<article class="uit punt" id="p-${o.id}"><span class="lb open">${esc(o.soort)}</span><h3 style="margin-top:8px">${kl(o.titel)}</h3>${o.na?gangvast(o.na).replace(/<p class="nubod">.*?<\/p>/,''):''}<p><b>Wat al vaststaat.</b> ${kl(o.vast)}</p><p><b>Wat onduidelijk is.</b> ${kl(o.onduidelijk)}</p>${o.raakt.length>1&&o.groep?`<details${o.toonbod?' open':''}><summary>Geldt voor ${o.raakt.length} biedingen</summary>${o.raakt.filter(k=>op.has(k)).map(k=>`<button class="link rl" data-a="ga" data-k="${esc(k)}"><b>${kl(toon(k))}</b>${o.toonbod?`: ${op.get(k).pt?kl(op.get(k).pt)+' pt. ':''}${kl(op.get(k).tekst)}`:''}</button>`).join('')}</details>`:''}${o.hand?`<p><b>Voorbeeldhand</b></p>${handje(o.hand,'klein')}`:''}${o.keuzes.map((z,i)=>`<div class="kz${i===o.advies?' adv':''}">${i===o.advies?'<b>Voorstel</b>':'<b>Andere keuze</b>'}<p>${kl(z.t)}</p>${i===o.advies&&o.reden?`<p class="dim">${kl(o.reden)}</p>`:''}${mag?`<button class="knop${i===o.advies?' vol':''}" data-a="kies" data-k="${o.id}" data-n="${i}">Neem over</button>`:''}</div>`).join('')}<div class="act"><button class="knop" data-a="ga" data-k="${esc(o.raakt[0])}">Naar het biedverloop</button></div></article>`;
const SO=[['Keuzes in het systeem',o=>!['Forcing','Kracht','Nog bevestigen'].includes(o.soort)],['Hoe forcing is dit?',o=>o.soort==='Forcing'],['Hoeveel punten?',o=>o.soort==='Kracht'],['Nog bevestigen',o=>o.soort==='Nog bevestigen']];
function openpunten(){const V=vragen().map(x=>x.r),P=OPo(),B=OP.filter(o=>!P.includes(o)),L=SO.map(([t,f])=>[t,P.filter(f)]).filter(x=>x[1].length),MO=meldopen(),MB=MEL.filter(m=>m.besluit);
 return `<h2>Open punten</h2><div class="tel">${[...L.map(([t,l])=>[t,l.length]),...(MO.length?[['Gemeld',MO.length]]:[]),...(V.length?[['Eigen vragen',V.length]]:[]),['Besloten',B.length]].map(([t,n])=>`<div><b>${n}</b>${t}</div>`).join('')}</div>
 <p class="dim">${mag?'Tik op Neem over en het biedboek is meteen aangepast. Terugdraaien kan bij Wijzigingen.':'Klopt er iets niet? Meld het bij het bod of de oefenvraag. Je melding komt na controle hier te staan. Alleen de beheerder past het biedboek aan.'}</p>
 ${MO.length?`<h2 class="ruim">Gemeld door gebruikers</h2>${MO.map(meldkaart).join('')}`:''}
 ${L.map(([t,l])=>`<h2 class="ruim">${t}</h2>${l.map(punt).join('')}`).join('')||(MO.length?'':'<p>Alles is besloten.</p>')}
 ${V.length?'<h2 class="ruim">Eigen vragen</h2>'+V.map(r=>vlak(r)).join(''):''}
 ${MB.length?`<h2 class="ruim">Afgehandelde meldingen</h2>${MB.map(meldkaart).join('')}`:''}
 ${B.length?`<h2 class="ruim">Besloten</h2>${B.map(o=>{const b=BSL.find(b=>b.punt===o.id);return `<div class="uit"><b>${kl(o.titel)}</b>\n${kl(o.keuzes[b.keuze]?.t||'')}</div>`}).join('')}`:''}`}

// Conventies: uitleg uit conventies.json, betekenissen altijd live uit het systeem
const G3=G[3],stapr=s=>(kind.get(s.na)||[]).filter(r=>r.bod&&(s.bod?s.bod.includes(r.bod):s.na.startsWith('(')||!zij(r.bod))&&r.groep!==G3);
const vbs=c=>[...c.vb.map(v=>({...v,c:c.id})),...eigen.filter(v=>v.c===c.id)].filter(v=>op.has((v.na?v.na+' > ':'')+v.bod));
const vast=l=>l.filter(v=>{if(v.open)return false;const h=hoort(v);return h&&!h.vs?.pt&&!h.vraag&&!h.voorstel});
// Waar de afspraak bij een vraag staat. Na een tussenbod kan dat het biedverloop zonder tussenbod zijn (v.als): system on, of steun met fit.
// v.afs: de afspraak staat bij een algemene regel, zoals het supportdoublet, en niet bij dit biedverloop zelf.
const vplek=(v,b=v.bod)=>{if(v.afs&&b===v.bod)return v.afs;const k=(v.na?v.na+' > ':'')+b;return v.als&&!op.has(k)&&!bm.has(k)?v.als+' > '+b:k};
const hoort=v=>op.get(vplek(v));
// Wie opent en wie biedt tussen: geldt voor alle oefenvragen, bewaard op dit toestel
const TK=[['','Alles'],['zonder','Wij openen, zonder tussenbod'],['met','Wij openen, zij bieden tussen'],['zij',ZT]],watvragen=()=>[tkeus&&TN[tkeus],opniveau()].filter(Boolean).join(', '),TN={zonder:'zonder tussenbod',met:'met een tussenbod van de tegenpartij',zij:'waarbij zij openen'};let tkeus='';try{tkeus=localStorage.getItem('biedboek-tussenbod')||''}catch{}if(!TK.some(x=>x[0]===tkeus))tkeus='';
// Hoeveel vragen per ronde: voor de trainer en voor wat iemand zelf kiest
const AK=[5,10,20,30];let aantal=10;try{const n=+localStorage.getItem('biedboek-aantal');if(AK.includes(n))aantal=n}catch{}
const mettb=v=>!!v.tb||!!v.na&&!zij(v.na.split(' > ')[0])&&!v.na.startsWith('(')&&v.na.split(' > ').some(b=>zij(b)||b.startsWith('pas-pas'));
const zijopen=k=>/^\(/.test(k),tbsoort=v=>zijopen(v.na||'')?'zij':mettb(v)?'met':'zonder',tbpast=v=>!tkeus||tbsoort(v)===tkeus;
// m: de afspraak is pas door een keuze ontstaan. Dan telt of de tekst nog die van het bouwen is (merk() in partij.py)
const vfout=v=>v.m?(r=>!r||code(`${r.pt}|${r.tekst}|${r.verd||''}`,3)!==v.m)(hoort(v)):gewijz(vplek(v))||!!v.als&&gewijz(v.na+' > #');
const pnt=h=>h.reduce((t,s)=>t+[...s].reduce((x,k)=>x+({A:4,H:3,V:2,B:1}[k]||0),0),0);
// Onder elke hand staan de gewone punten (A 4, H 3, V 2, B 1), zonder herwaardering. tel=false: ze staan er al bij.
const handje=(h,x='',tel=true)=>`<div class="hand ${x}" aria-label="Hand">${['♠','♥','♦','♣'].map((s,i)=>`<div><span class="${s}">${s}</span> ${h[i]?[...h[i]].map(k=>k==='T'?'10':esc(k)).join(' '):'–'}</div>`).join('')}</div>${tel?`<p class="hpt">${pnt(h)} ${pnt(h)===1?'punt':'punten'}</p>`:''}`;
const reeks=(na,nu)=>na?`<div class="reeks">${na.split(' > ').map(b=>`<span class="wz"><small>${zij(b)||/^\(/.test(b)?'zij':gr(na)===G[2]?'':'wij'}</small>${kaart(b)}</span>`).join('')}<span class="dim">${nu}</span></div>`:'';
// Biedschema: wie bood wat, met de passen erbij. jij = de speler die nu aan bod is
function gang(na,slot='?'){
 const t=na.split(' > ').flatMap(b=>b==='pas-pas-(dbl)'?['(pas)','pas','(dbl)']:[b]),opp=b=>/^\(/.test(b),l=[];let wij=!opp(t[0]);const wijopen=wij;
 for(const b of t){if(opp(b)===wij)l.push(wij?'pas':'(pas)'),wij=!wij;l.push(b);wij=!wij}
 if(slot==='?'){if(!wij)l.push('(pas)');l.push('?')}
 if(slot==='partner')l.push('(pas)','');
 const n=l.length-1,plek=i=>(3-(n-i)%4+4)%4,tussen=wijopen&&l.some(b=>opp(b)&&b!=='(pas)');
 const eerst=plek(0),wie=['Links','Partner','Rechts','Jij'];let nu=l.length-1;if(slot==='partner')nu=l.length-3;
 const cel=(b,i)=>b===''?'<span></span>':b==='?'?'<span class="bid beurt" aria-label="Jij bent aan bod">?</span>':/^\(?pas\)?$/.test(b)?`<span class="gepast${i===nu?' nu':''}">pas</span>`:kaart(b,i===nu&&slot!=='?'?'nu':'');
 return `<div class="labels" style="margin:4px 0 8px"><span class="lb vast">${wijopen?'Wij openen':'Zij openen'}</span>${wijopen?`<span class="lb${tussen?' open':''}">${tussen?'Met tussenbod':'Geen tussenbod'}</span>`:''}<span class="lb">${eerst===3?'Jij opende':wie[eerst]+' opende'}</span></div>
 <div class="schema" role="group" aria-label="Biedverloop: ${esc(l.map((b,i)=>b&&b!=='?'?wie[plek(i)]+' '+b.replace(/^\((.*)\)$/,'$1'):'').filter(Boolean).join(', '))}">${wie.map((w,k)=>`<b class="${k%2?'':'zijk'}">${w}<small>${k===eerst?'openaar':wijopen&&k===(eerst+2)%4?'bijbieder':k%2?'wij':'tegenpartij'}</small></b>`).join('')}${'<span></span>'.repeat(eerst)}${l.map(cel).join('')}</div>`}
// Schema voor de uitleg: vaste kolommen, met de opener vooraan
function gangvast(na){const t=na.split(' > ').flatMap(b=>b==='pas-pas-(dbl)'?['(pas)','pas','(dbl)']:[b]),opp=b=>/^\(/.test(b),l=[],wo=!opp(t[0]);let wij=wo;
 for(const b of t){if(opp(b)===wij)l.push(wij?'pas':'(pas)'),wij=!wij;l.push(b);wij=!wij}
 if(!wij)l.push('(pas)');const w=wo?['Openaar','Zij','Bijbieder','Zij']:['Zij','Jij','Zij','Partner'],i=l.length%4;
 return `<div class="schema" role="group" aria-label="Biedverloop">${w.map((x,k)=>`<b class="${x==='Zij'?'zijk':''}">${x}</b>`).join('')}${l.map(b=>/^\(?pas\)?$/.test(b)?'<span class="gepast">pas</span>':kaart(b)).join('')}<span class="bid beurt" aria-label="nu aan bod">?</span></div><p class="nubod">${w[i]==='Jij'?'Jij kunt':w[i]+' kan'} nu bieden:</p>`}
const zonderrol=t=>(t||'').replace(/Jij bent de (openaar|partner van de openaar|partner)\. ?|Jij komt na hun opening aan bod\. ?/g,'').trim();
const situatie=v=>{const m=(v.tekst||'').match(/^Het bieden ging ([^.]+)\. ?(.*)$/s);
 if(m)return gang(m[1].split(' – ').join(' > '),/Hoeveel/.test(v.kop)?'jij':'?')+(zonderrol(m[2])&&!/Jij bent nu/.test(m[2])?`<p>${kl(zonderrol(m[2]))}</p>`:'');
 if(v.tekst)return `<p>${kl(v.tekst)}</p>`;
 const b=zonderrol(v.bij);
 return (v.na?gr(v.na)===G[2]?'':gang(v.na):'<p>Er is nog niet geboden. Jij mag openen.</p>')+(b?`<p>${kl(b)}</p>`:'')};
const ZOEK={stayman:'vierkaart hoog zoeken fit',jacoby:'vijfkaart hoog transfer',minor:'lange lage kleur transfer klaveren ruiten',niemeijer:'vijfkaart vierkaart hoog sterk manche',negatief:'tussenbod sputnik',leb1sa:'lebenshol tussenbod stop dekking',leb1k:'lebenshol tussenbod stop dekking',infodbl:'take-out informatief teruggekaatst',tweekleuren:'michaels ghestem vijfvijf',landy:'muiderberg verdediging tegen sterke sans',zwak2:'preemptief wereldconventie',rkc:'azen vragen blackwood keycard slem dopi ropi',controles:'cuebid slem',azen:'slem sans',uitkomst:'voorspelen seinen signaal',strict:'zwakke twee 2 harten schoppen 2h 2s strict',multi:'zwakke twee zeskaart',twoway:'herbieding 5-3 fit',vierde:'dekking vragen',inverted:'steun klaveren ruiten',major:'trial steun fit'};
const nrm=t=>t.toLowerCase().replace(/klaveren?|♣/g,'k').replace(/ruitens?|♦/g,'r').replace(/hartens?|♥/g,'h').replace(/schoppens?|♠/g,'s').replace(/sans|sa\b|nt\b/g,'sa');
const volg=t=>{const m=nrm(t).match(/[1-7]\s*(?:sa|k|r|h|s)\b/g);return m?m.map(x=>x.replace(/\s/g,'')).join(' '):''};
// De zwakke 2♥/2♠ heette tot 27 december 2026 "Strict 5 M+". Zoeken op die naam vindt hetzelfde als de nieuwe.
function convzoek(z){z=z.replace(/\bstrict(\s*5)?(\s*m(ajor)?\b)?(\s*(\+|plus\b))?/i,'zwakke 2♥/2♠');const w=z.toLowerCase().split(/\s+/).filter(Boolean),v=volg(z),zuiver=v&&!nrm(z).replace(/[1-7]\s*(?:sa|k|r|h|s)\b/g,'').replace(/[^a-z]/g,'');
 if(zuiver){const past=k=>(volg(k)+' ').startsWith(v+' ');return{c:C.filter(c=>c.stap.some(s=>s.bod?s.bod.some(b=>volg(s.na+' '+b)===v):volg(s.na)===v)),r:R.filter(r=>r.bod&&past(sl(r))).sort((a,b)=>sl(a).split(' > ').length-sl(b).split(' > ').length)}}
 const zit=t=>w.every(x=>t.includes(x));
 return{c:C.filter(c=>zit((c.naam+' '+c.kort+' '+c.uitleg+' '+(ZOEK[c.id]||'')).toLowerCase())).sort((a,b)=>zit(b.naam.toLowerCase())-zit(a.naam.toLowerCase())),r:R.filter(r=>r.bod&&zit((r.bod+' '+r.na+' '+r.tekst+' '+r.hfst+' '+r.pt+' '+(r.verd||'')+' '+(r.vw||'')).toLowerCase()))}}
// Vragenbank: 50 per onderdeel (vragen.json), met voortgang per apparaat
// Met een persoonlijke link (toegang.js, alleen web-app) heeft ieder een eigen plek voor de voortgang en zien beiden elkaars overzicht.
const TG=window.TOEGANG,ls=k=>TG?TG.sleutel(k):k;
// De namen onder de titel komen uit de persoonlijke link; zonder link staan ze er niet.
if(TG?.ik){$('paar').textContent=TG.namen.join(' en ');$('paar').hidden=false}
const vkey=v=>v.na+(v.tekst||'')+v.bod+(v.h||[]).join('.');
const vlees=()=>{try{return JSON.parse(localStorage.getItem(ls('biedboek-vragen'))||'{}')}catch{return{}}},vzet=(v,g,mix)=>{const k=vkey(v),o=vlees();o[k]=g?1:0;try{localStorage.setItem(ls('biedboek-vragen'),JSON.stringify(o))}catch{}TG?.antwoord(code(k,5));const m=glees();const t=mix===1?0:mix?2:4;if(!(k in m&&m[k]>>1<t>>1)){m[k]=t+(g?1:0);try{localStorage.setItem(ls('biedboek-gemengd'),JSON.stringify(m))}catch{}TG?.antwoord('g'+code(k,5))}};
// biedboek-vragen: het laatste antwoord per vraag, uit elke oefenvorm. biedboek-gemengd: hetzelfde, maar met de manier van oefenen: 0 of 1 (goed) bij door elkaar, 2 of 3 bij een thema of biedverloop, 4 of 5 bij gericht. Staat een vraag er niet in, dan is het antwoord van voor deze telling. Lichter oefenen verandert een zwaarder antwoord niet.
const glees=()=>{try{return JSON.parse(localStorage.getItem(ls('biedboek-gemengd'))||'{}')}catch{return{}}};
// biedboek-biedingen: per afspraak het laatste bod in een hele bieding met partner. Goed is oneven; erbij 0 willekeurige spellen, 2 een thema, 4 een conventie. Een lichter bod verandert een zwaarder niet.
const plees=()=>{try{return JSON.parse(localStorage.getItem(ls('biedboek-biedingen'))||'{}')}catch{return{}}};
function pzet(S){if(S.wat in SPW||S.wat[0]==='t')for(const x of S.log)if(x.w)niveaubij(afspraakniveau().get(plus(x.na,x.w.bod)),x.w.bod===x.b&&!S.mis.some(m=>m.na===x.na));
 const o=plees(),t=S.wat in SPW?0:S.wat[0]==='t'?2:4;for(const x of S.log)if(x.w){const e=plus(x.na,x.w.bod),k=RG.plek[e]?e:RG.als[e];if(!RG.plek[k]||k in o&&o[k]>>1<t>>1)continue;o[k]=t+(x.w.bod===x.b&&!S.mis.some(m=>m.na===x.na));TG?.antwoord('p'+code(k,5))}try{localStorage.setItem(ls('biedboek-biedingen'),JSON.stringify(o))}catch{}}
// Per onderwerp de afspraken die in een hele bieding kunnen voorkomen
let PL=null;const plekken=id=>{if(!PL){PL=new Map();for(const[k,l]of Object.entries(RG?.plek||{}))for(const[t,o]of l){const i=t+'/'+o;PL.set(i,(PL.get(i)||new Set()).add(k))}}return PL.get(id)||[]};
// Voor de keuze van vragen bij door elkaar (max 1) of per thema (max 3): wat alleen bij lichter tellend oefenen goed ging, komt hier gewoon weer terug
const vmix=(max=1)=>{const o=vlees(),g=glees();for(const k in o)if(g[k]<=max)o[k]&=g[k]&1;else if(o[k]===1)delete o[k];return o};
// Hoe zwaar een antwoord telt: 1 door elkaar (ook de trainer), HALF bij een heel thema of een biedverloop, 0 is gericht. Kwam dezelfde afspraak eerder in de serie al langs, dan is het gericht.
const HALF=.5,zwaarte=S=>{const f=v=>(v.na||v.kop)+'|'+v.bod,v=S.l[S.i];if(S.l.slice(0,S.i).some(x=>f(x)===f(v)))return 0;
 if(S.tegen)return new Set(S.l.flatMap(x=>Object.keys(tvan().v.get(vkey(x))||{}).slice(0,1))).size>=Math.min(5,S.l.length)?1:0;
 return S.k===''||S.k==='t:'?1:S.k.startsWith('s:')||S.k.startsWith('b:')&&!S.k.includes('/')?HALF:0};
// Uitkomen en signaleren staan bij Afspraken, maar worden niet geoefend (keuze van 27 december 2026). De vragen blijven in vragen.json voor oude deellinks.
const NIETOEF=new Set(['uitkomst']);
const poel=(id,heel)=>{if(NIETOEF.has(id))return[];const b=[...(VR?.[id]||[]),...[...(VR?._tb||[]),...(VR?._bes||[]),...(VR?._zij||[]),...(VR?._slem||[])].filter(v=>v.cv===id)].filter(v=>v.kop||!vfout(v)).map(v=>({...v,c:id}));return[...b,...vast(vbs(C.find(c=>c.id===id)).filter(v=>v.eigen||!VR))].filter(v=>heel||tbpast(v))};
const stand50=(id,heel)=>{const o=vlees(),p=heel?poel(id,true):opniv(poel(id));return{n:p.length,goed:p.filter(v=>o[vkey(v)]===1).length,fout:p.filter(v=>o[vkey(v)]===0).length}};
const tegel=c=>`<button class="tegel" data-a="conv" data-k="${c.id}"><b>${kl(c.naam)}</b><span>${kl(c.kort)}</span></button>`;
// De Claude-versie linkt voor de systeemkaart naar #kaart in de web-app, want alleen die kan de kaart met namen geven.
const kaarttekst=()=>({bezig:'De systeemkaart met jullie namen wordt klaargezet.',klaar:'Op dit toestel krijg je de systeemkaart met jullie namen en lidnummers.',geheim:'De systeemkaart met namen gaat niet open. Open je persoonlijke link opnieuw.',fout:'De systeemkaart met namen kon niet laden. Controleer je verbinding en tik opnieuw.'})[TG?.kaart()]||'Op de systeemkaart zijn naam en lidnummer leeg. Heb je een persoonlijke link, open die dan eerst op dit toestel.';
addEventListener('kaartstand',()=>{const e=$('kaartst');if(e)e.textContent=kaarttekst();if(['geheim','fout'].includes(TG?.kaart()))meld(kaarttekst())});
function convlijst(){const z=q.trim(),g=[...new Set(C.map(c=>c.groep))],f=z?convzoek(z):null;
 return `<p class="dim">Zoek een afspraak op naam, in gewone taal of op biedverloop.</p><input id="zoek" type="search" autocomplete="off" placeholder="Zoek naam, onderwerp of 1SA 2K" aria-label="Zoek een conventie, onderwerp of biedverloop" value="${esc(q)}">${q.trim()?'':`<p class="pdf"><a class="knop" href="${PDF}" target="_blank" rel="noopener">Biedboek als pdf</a> <a class="knop" href="${WORD}" target="_blank" rel="noopener">Biedboek in Word</a> <a class="knop" href="${KAARTPDF}" target="_blank" rel="noopener">Systeemkaart als pdf</a> <a class="knop" href="${KAARTWORD}" target="_blank" rel="noopener">Systeemkaart in Word</a></p>${window.BIEDWEB?`<p class="dim" id="kaartst">${kaarttekst()}</p>`:''}`}`
 +(f?(f.c.length?`<h3>Onderwerpen</h3><div class="tegels">${f.c.map(tegel).join('')}</div>`:'')+[G[0],TB,G[1],G[2],G[3]].map(g=>{const x=f.r.filter(r=>sit(sl(r))===g);return x.length?`<h3>${g===G[3]?'Spelen wij niet':gnaam(g)} <span class="dim">${x.length}</span></h3>`+x.slice(0,15).map(r=>vlak(r)).join('')+(x.length>15?`<p class="dim">Nog ${x.length-15} andere. Zoek specifieker om ze te zien.</p>`:''):''}).join('')+(f.c.length||f.r.length?'':'<p>Niets gevonden. Probeer een ander woord, of een biedverloop zoals 1SA 2K.</p>')
 :g.map(x=>`<h3>${x}</h3><div class="tegels">${C.filter(c=>c.groep===x).map(tegel).join('')}</div>`).join(''))}
function convpagina(c){const l=vbs(c),O=['Afspraak','Voorbeelden','Oefenen'];
 if(NIETOEF.has(c.id)){O.pop();if(cd===2)cd=0}
 const deel=cd===1?`${l.length?'':'<p>Voor dit onderwerp zijn er nog geen voorbeeldhanden.</p>'}<div class="vbs">${l.map(v=>{const h=hoort(v);return `<div class="uit vb">${OPo().some(o=>o.id===v.open)||h.vraag||h.voorstel?'<span class="vraag"><b>Bespreekhand.</b> Hier is nog een open punt; dit telt niet mee als goed of fout.</span>':''}${situatie(v)}${handje(v.h,'klein')}<details><summary>Toon het bod</summary>${kaart(v.bod)} ${kl(v.waarom)}<div class="act">${meldknop('h:'+vkey(v))}</div></details>${v.eigen&&mag?`<button class="knop" data-a="vbweg" data-k="${esc(v.id)}">Verwijder</button>`:''}</div>`}).join('')}</div>${mag?(vf?vbform(c):'<div class="act"><button class="knop" data-a="vbnieuw">Eigen voorbeeld toevoegen</button></div>'):''}`
 :cd===2?`${(s=>s.n?`<h3>Oefenvragen met uitleg</h3><p class="dim">Alle varianten van deze afspraak, van elk niveau. Wat je bij Oefenen hebt ingesteld, telt hier niet mee.</p><div class="balk" role="img" aria-label="${s.goed} van ${s.n} goed"><i style="width:${s.goed/s.n*100}%"></i><i class="f" style="width:${s.fout/s.n*100}%"></i></div><p class="dim">${s.goed} van de ${s.n} goed${s.fout?`, ${s.fout} nog fout`:''}. Nieuwe vragen komen het eerst aan de beurt. Een foute vraag komt terug na minstens ${WACHT} andere vragen, of zo laat als hier kan.</p><div class="act"><button class="knop vol" data-a="vb" data-h="1" data-k="${c.id}">${s.n>10?'10 vragen':'Start'}</button>${s.n>10?`<button class="knop" data-a="vb" data-h="1" data-n="99" data-k="${c.id}">Alle ${s.n}</button>`:''}${s.fout?`<button class="knop" data-a="vb" data-h="1" data-n="-1" data-k="${c.id}">Alleen mijn fouten (${s.fout})</button>`:''}</div>`:'')(stand50(c.id,true))}`
 :`<h3 style="margin-top:0">Waarom we dit spelen</h3><p class="lees">${kl(c.uitleg)}</p>${(l=>l.length?`<div class="punten"><b>Nog open</b>${l.map(o=>`<button data-a="punt" data-k="${o.id}">${kl(o.titel)} ›</button>`).join('')}</div>`:'')(OPo().filter(o=>c.stap.some(s=>(s.bod||(kind.get(s.na)||[]).map(x=>x.bod)).some(b=>o.raakt.includes((s.na?s.na+' > ':'')+b)))))}<h3>Onze afspraken</h3>${c.stap.map(s=>{const r=stapr(s);return r.length?`<div class="stap">${s.titel?`<h3>${kl(s.titel)}</h3>`:''}${s.na&&op.has(s.na)&&gr(s.na)!==G[2]?gangvast(s.na):s.na&&op.has(s.na)&&!/^[A-Z4][a-z ]/.test(s.na)?reeks(s.na,'en dan'):!s.na?`<p class="nubod">${/^\(/.test(r[0].bod)?'Zij openen:':'Als opening:'}</p>`:''}${(kind.get(s.na)||[]).filter(x=>!x.bod&&x.vraag&&s.na).map(vr).join('')}${r.map(bodrij).join('')}</div>`:''}).join('')}`;
 return `<div class="act" style="padding-top:0"><button class="knop" data-a="conv" data-k="">Alle onderwerpen</button></div><h2 style="margin:14px 0 10px;font-size:26px">${kl(c.naam)}</h2><nav class="deel" aria-label="Onderdelen">${O.map((o,i)=>`<button data-a="cd" data-k="${i}" aria-pressed="${cd===i}">${o}</button>`).join('')}</nav>${deel}<div class="act ruim">${meldknop('c:'+c.id)}</div>`}
function vbform(c){const o=c.stap.flatMap(s=>stapr(s).map(r=>sl(r)));const w=vf.w||{};
 return `<form class="uit" id="vf"><b>Eigen voorbeeld</b><label for="vk">Welk bod is goed?</label><select id="vk">${[...new Set(o)].map(k=>`<option value="${esc(k)}" ${w.vk===k?'selected':''}>${esc(toon(k))}</option>`).join('')}</select>
 ${['Schoppen','Harten','Ruiten','Klaveren'].map((n,i)=>`<label for="v${i}">${n}</label><input id="v${i}" autocomplete="off" placeholder="${i?'':'bijvoorbeeld HV74, of leeg bij renonce'}" value="${esc(w['v'+i]||'')}">`).join('')}
 <label for="vw">Waarom?</label><textarea id="vw">${esc(w.vw||'')}</textarea><div class="act"><button class="knop vol">Opslaan</button><button type="button" class="knop" data-a="vbstop">Annuleer</button></div></form>`}
// Alles door elkaar met tussenbod, of met hun opening: om en om uit elke biedsituatie, anders overheersen de grootste onderwerpen
const salles=()=>{const g=new Map(),had=new Set();for(const[c,l]of Object.entries(VR||{}))for(const v of l)if(tbpast(v)&&!had.has(vkey(v))&&(v.kop||!vfout(v)&&!hoort(v)?.vs?.pt&&!hoort(v)?.voorstel)){had.add(vkey(v));const k=v.na||v.kop||v.vl;(g.get(k)||g.set(k,[]).get(k)).push({...v,c:c[0]==='_'?v.cv||'':c})}return[...g.values()].flatMap(l=>schud(l).slice(0,3))};
// Vergelijkbaar: hetzelfde biedverloop, waarbij ♣ en ♦ en ook ♥ en ♠ als gelijk tellen. soort neemt het antwoord mee.
const vouw=t=>t.replace(/[♣♦]/g,'L').replace(/[♥♠]/g,'M'),verloop=v=>vouw(v.na||v.vl||v.kop||'open'),soort=v=>verloop(v)+'|'+vouw(v.bod);
// Alles door elkaar: elk soort biedverloop één keer, en wat al goed ging pas als de rest op is
const gemengd=l=>{const o=vmix(),had=new Set(),a=[],b=[],c=[];for(const v of l){const k=verloop(v);if(o[vkey(v)]===1)c.push(v);else if(had.has(k))b.push(v);else{had.add(k);a.push(v)}}return[...a,...b,...c]};
// Wie een conventie oefent, moet hem vooral echt gebruiken. NIET: de eerste keuzes waarbij je de conventie juist niet gebruikt; passen telt daar ook als niet gebruiken.
const NIET={stayman:/^1SA > (?!2♣|\()/,jacoby:/^1SA > (?!2[♦♥]|\()|^2SA > (?!3[♦♥])/,minor:/^1SA > (?!2♠|2SA|\()/,niemeijer:/^[12]SA > (?!3♣|\()/,relay:/^1[♥♠] > (?!2[♣♦]|\()/,twoway:/ > 1SA > (?!2[♣♦])/,tweeklaver:/^(?!2♣)/,multi:/^(?!2♦)/,strict:/^(?!2[♥♠])/,raptor:/^\(1.\) > (?!1SA)/,infodbl:/^\(1.\) > (?!dbl)/,tweekleuren:/^\(1(.)\) > (?!2\1|2SA)/};
const gebruikt=(c,k)=>!/(^|> )pas$/.test(k)&&!NIET[c]?.test(k);
// Een ronde van n over één conventie: vier op de vijf gebruiken hem echt, de lastigste eerst. De rest is er om te herkennen wanneer je hem niet gebruikt. Binnen elk deel eerst fouten, dan nieuwe vragen, dan wat al goed ging.
const conventieronde=(id,p,o,n,heel)=>{const zwaar=v=>heel?0:Math.max(1,...Object.values(tvan().v.get(vkey(v))||{})),st=v=>[0,2,1][o[vkey(v)]===undefined?2:o[vkey(v)]],R=fouten(),rf=v=>st(v)?0:R.indexOf(vkey(v))+1||99,orde=l=>[...l].sort((a,b)=>st(a)-st(b)||rf(a)-rf(b)||zwaar(b)-zwaar(a)),
 wel=v=>!simpel(v)&&(v.kop||gebruikt(id,plus(v.na,v.bod))),W=orde(p.filter(wel)),N=orde(p.filter(v=>!wel(v))),nog=v=>st(v)<2,m=N.filter(nog).slice(0,Math.floor(n/5)),l=W.filter(nog).slice(0,n-m.length);
 return[...new Set([...l,...m,...W,...N])].slice(0,n)};
// Wat je fout had, komt pas terug na minstens WACHT andere vragen, dus nooit in dezelfde ronde. De lijst (nieuwste achteraan) onthoudt welke vragen dat zijn; goed beantwoord gaat een vraag eraf.
const lijst_=(k,n)=>{try{const l=JSON.parse(localStorage.getItem(ls(k)));return Array.isArray(l)?l.slice(-n):[]}catch{return[]}},lijstzet=(k,l)=>{try{localStorage.setItem(ls(k),JSON.stringify(l))}catch{}};
const fouten=()=>lijst_('biedboek-fout',60).reverse(),foutbij=(v,goed)=>{const k=vkey(v),l=lijst_('biedboek-fout',60).filter(x=>x!==k);if(!goed)l.push(k);lijstzet('biedboek-fout',l);wachtbij(k,goed)};
// Wachten (wens van de gebruiker, 29 december 2026): anders zit het antwoord nog in je geheugen. n telt elke beantwoorde vraag, ook over rondes heen; k zegt bij welke stand iets fout ging. Wat lang genoeg wacht, gaat uit k.
// Een Expert-vraag heet hier e:..., een hele bieding p:... Bij een hele bieding telt elk eigen bod als een vraag.
const WACHT=20,wachtlees=()=>{try{const w=JSON.parse(localStorage.getItem(ls('biedboek-wacht')));if(w?.k)return w}catch{}return{n:0,k:{}}};
const wachtbij=(k,goed)=>{const w=wachtlees();w.n++;for(const x in w.k)if(w.n-w.k[x]>=WACHT)delete w.k[x];if(k){delete w.k[k];if(!goed)w.k[k]=w.n}lijstzet('biedboek-wacht',w)};
// Wat nu nog wacht, wat het langst wacht voorop
const wachtend=()=>{const k=wachtlees().k;return new Map(Object.keys(k).sort((a,b)=>k[a]-k[b]).map((x,i)=>[x,i]))};
// Laat weg wat nog wacht. Blijven er minder dan n over, dan vult aan wat het langst wacht; achteraan zet dat achter in de ronde.
const spaar=(l,n=0,K=vkey)=>{const W=wachtend(),a=l.filter(v=>!W.has(K(v)));return a.length>=n?a:[...a,...l.filter(v=>W.has(K(v))).sort((x,y)=>W.get(K(x))-W.get(K(y))).slice(0,n-a.length)]};
const achteraan=(l,K=vkey)=>{const W=wachtend(),i=v=>W.get(K(v))??-1;return[...l].sort((a,b)=>i(a)-i(b))};
const foutmax=n=>Math.max(1,Math.round(n*.4));
// Slem (wens van de gebruiker, 28 december 2026): gewone antwoorden op een azenvraag komen weinig, de vervolgvragen, DOPI/ROPI en 4SA na 1SA juist vaak
const simpel=v=>/^4SA \((troef|in SA)\)$/.test(v.na||''),slemplus=v=>!!v.vl,WEINIG=new Set(['slem/rkc','slem/azen']),VAAK=new Set(['slem/vrouw','slem/heren','slem/dopi','sa/kwant']);
// Door elkaar: bij elke tien vragen een van die slemvragen, en een gewone azenvraag maar in een op de vier rondes
// Door elkaar begint met wat onlangs fout ging, hooguit foutmax vragen. Geen vraag staat er dubbel in.
const mixronde=(p,n)=>{const alle=new Map([...fris(spaar(opniv(C.flatMap(c=>poel(c.id))))),...p].map(v=>[vkey(v),v])),f=fouten().filter(k=>alle.has(k)).slice(0,foutmax(n)).map(k=>alle.get(k));return[...new Map([...f,...slemmix(p,n),...p].map(v=>[vkey(v),v])).values()]};
const slemmix=(p,n)=>{const o=vmix(),q=schud(fris(spaar(opniv(poel('rkc').concat(poel('azen')).filter(slemplus))),.1).filter(v=>!vbeheerst(v)||Math.random()<.1)),l=[...q.filter(v=>o[vkey(v)]!==1),...q],soorten=new Set(),x=[];for(const v of l)if(x.length<Math.max(1,Math.round(n/10))&&!soorten.has(v.vl)){soorten.add(v.vl);x.push(v)}
 return[...x,...Math.random()<.25?p.filter(simpel).slice(0,1):[],...p.filter(v=>!simpel(v))]};
// Eerst hooguit foutmax eerdere fouten, dan nieuwe vragen, dan de rest
const sitronde=(p,o,n)=>{const R=fouten(),z=x=>p.filter(v=>o[vkey(v)]===x),f=z(0).sort((a,b)=>(R.indexOf(vkey(a))+1||99)-(R.indexOf(vkey(b))+1||99)),m=foutmax(n);return[...f.slice(0,m),...z(undefined),...f.slice(m),...z(1)]};
// n: aantal vragen, 99 = alle, -1 = alleen mijn fouten
function startvb(id,n,heel=false){n??=heel?10:aantal;if(id==='t:')return starttrain(n);if(id.startsWith('b:'))return startbundel(id.slice(2),n);const o=id.startsWith('s:')?vmix(3):vlees(),p=id?(q=>heel?omenom(spreid(q)):spreid((l=>{const f=n>0&&n<99?fris(l):l;return f.length<n?l:f})(q)))((q=>n>0?spaar(q,n===99?1/0:n):q)((q=>heel?q:opniv(q))(id.startsWith('s:')?situatievragen(id.slice(2)):poel(id,heel)))):gemengd(schud(tkeus==='met'||tkeus==='zij'?fris(spaar(opniv(salles()))):C.flatMap(c=>{const o=vmix(),l=schud(fris(spaar(opniv(poel(c.id))),.02));return[...l.filter(v=>o[vkey(v)]!==1),...l.filter(v=>o[vkey(v)]===1)].slice(0,5)}))),z=f=>p.filter(f);
 let l=n<0?z(v=>o[vkey(v)]===0):id&&n<99&&!id.startsWith('s:')&&BU?conventieronde(id,p,o,n,heel):id?sitronde(p,o,n):mixronde(p,n);if(!id&&l.length<n){const s=new Set(l.map(vkey));l=[...l,...spaar(opniv(C.flatMap(c=>poel(c.id))).filter(v=>!s.has(vkey(v))&&s.add(vkey(v))),n-l.length)]}l=achteraan(schud(n<0||n===99?l:l.slice(0,n)));if(!l.length)return meld(heel?'Hier zijn nu geen vragen voor.':geenvragen());
 sessie={soort:'vb',k:id,i:0,goed:0,keus:'',n,l:l.map(metkeus),...(heel?{heel}:{})};tab=T[2];teken();scrollTo(0,0)}
function metkeus(v){if(v.o)return v;const g=(kind.get(v.na)||[]).filter(r=>r.bod!==v.bod&&(v.na?!zij(r.bod):r.groep===gr(v.bod))&&/^([1-7](♣|♦|♥|♠|SA)|pas|r?dbl)$/.test(r.bod)).map(r=>r.bod);if(!g.includes('pas')&&v.bod!=='pas'&&!v.na.includes('4SA'))g.push('pas');return{...v,o:[v.bod,...schud(g).slice(0,5)].sort((a,b)=>(a==='pas'?-1:rang(a))-(b==='pas'?-1:rang(b)))}}
// Oefenbundels (bundels.json): per onderwerp een lijst sleutels van bestaande vragen. De vragen zelf staan alleen in vragen.json.
let VI=null;const vindex=()=>VI||=new Map(Object.entries(VR||{}).flatMap(([c,l])=>l.map(v=>[vkey(v),v])));
const isopen=r=>!!(r.vs?.pt||r.vraag||r.voorstel);
// Alleen vaste afspraken: niet gewijzigd, niet open. Een pas zonder eigen regel telt als de andere biedingen vaststaan.
const vaststaand=v=>{if(v.kop)return true;const h=hoort(v),p=v.na?v.na.split(' > '):[];if(v.afs)p.pop();
 if(vfout(v)||!p.every((_,i)=>op.has(p.slice(0,i+1).join(' > '))))return false;
 return h?!isopen(h)&&h.groep!==G3:v.bod==='pas'&&!(kind.get(v.als||v.na)||[]).some(isopen)};
// 'sa' is het hele thema, 'sa/stayman' alleen dat onderwerp eruit (vanuit het overzicht; volgt de instelling voor tussenbiedingen niet)
const bundel=id=>{const[t,w]=id.split('/'),b=BU?.bundels.find(b=>b.id===t),o=w&&b?.ow.find(x=>x.id===w);return w?o&&{...b,id,titel:o.naam,ow:[o],los:true}:b};
const bundelpoel=b=>{const m=vindex(),e=eigen.filter(v=>v.h&&hoort(v));return b.ow.map(w=>{const l=w.v.map(x=>m.get(x)).filter(Boolean),z=new Set(e.length?l.map(v=>v.na+'|'+v.bod):[]);return{w,l:[...l,...e.filter(v=>z.has(v.na+'|'+v.bod))].filter(v=>vaststaand(v)&&(b.los||tbpast(v)))}}).filter(x=>x.l.length)};
const bundelstand=b=>{const o=vlees(),s=new Set(bundelpoel(b).flatMap(x=>opniv(x.l).map(vkey)));return{n:s.size,goed:[...s].filter(k=>o[k]===1).length}};
// Vraag waarbij je vooraf niet ziet om welk onderwerp het gaat; ow zijn de namen voor na het antwoord
const verborgen=(w,v,ow)=>{const N=BU.neutraal;return{...metkeus(v),c:w.conv||'',ow,...(N.kop[v.kop]?{kop:N.kop[v.kop]}:{}),...(N.bij[v.bij]?{bij:N.bij[v.bij]}:{})}};
// Een ronde, om en om uit elk onderwerp. Eerst hooguit vier op de tien eerdere fouten, dan nieuwe vragen, en binnen een onderwerp steeds een ander bod.
function kiesbundel(b,aantal=10){const o=b.los?vlees():vmix(3),al=bundelpoel(b).map(x=>({...x,l:opniv(x.l)})),mag_=new Set(spaar([...new Map(al.flatMap(x=>x.l.map(v=>[vkey(v),v]))).values()],aantal).map(vkey)),ruim=al.map(x=>({...x,l:x.l.filter(v=>mag_.has(vkey(v)))})).filter(x=>x.l.length),heel=b.los?ruim:ruim.map(x=>({...x,l:fris(x.l,.05)}));let P=heel;const in_=new Map(),uit=[],had=new Set(),bod={};let fout=0;
 P.forEach(x=>x.l.forEach(v=>{const k=vkey(v);(in_.get(k)||in_.set(k,[]).get(k)).push(x.w.naam)}));
 const R=new Set(fouten().filter(k=>in_.has(k)).slice(0,foutmax(aantal))),vers=x=>fout<foutmax(aantal)&&x.l.some(v=>R.has(vkey(v))&&!had.has(vkey(v))),vol=v=>v.na+(v.tekst||'')+'|'+v.bod,rg=v=>{const s=o[vkey(v)];return s===0?(fout<foutmax(aantal)?R.has(vkey(v))?-1:0:2):s===1?3:1};
 while(uit.length<aantal){let ronde=0,gewoon=0;const vorig=uit.at(-1)?.w,L=schud([...P]).filter((x,_,l)=>l.length<3||!WEINIG.has(b.id+'/'+x.w.id)||vers(x)||!gewoon++&&!uit.some(y=>WEINIG.has(b.id+'/'+y.w.id))).sort((x,y)=>vers(y)-vers(x));if(L.length>1&&L[0].w===vorig)L.push(L.shift());
  for(const{w,l}of L){if(uit.length>=aantal)break;const c=schud(l.filter(v=>!had.has(vkey(v))));if(!c.length)continue;
   const sc=v=>rg(v)*1e4+(bod[vol(v)]||0)*100+(bod[w.id+v.bod]||0)*10+(bod[w.id+'@'+v.na]||0),v=c.reduce((x,y)=>sc(y)<sc(x)?y:x);
   if(o[vkey(v)]===0)fout++;had.add(vkey(v));for(const k of[vol(v),w.id+v.bod,w.id+'@'+v.na])bod[k]=(bod[k]||0)+1;uit.push({w,v});ronde++}
  if(!ronde){if(P===ruim)break;P=ruim}}
 return achteraan(uit,x=>vkey(x.v)).map(({w,v})=>verborgen(w,v,in_.get(vkey(v))))}
function startbundel(id,n=aantal){const b=bundel(id),l=b?kiesbundel(b,n):[];if(!l.length)return meld(geenvragen());
 sessie={soort:'vb',k:'b:'+id,i:0,goed:0,keus:'',n,l};tab=T[2];teken();scrollTo(0,0)}
// Overzicht per onderwerp uit de bestaande voortgang. Een antwoord bij door elkaar oefenen telt voor 1, bij een thema of biedverloop voor HALF, bij gericht oefenen voor GERICHT. Onder de 10 punten volgt geen oordeel, vanaf 4 antwoorden wel een voorlopige indicatie (voor).
const GERICHT=.25,DUBBEL=2,GENOEG=10,VOORLOPIG=4,GOEDDEEL=.8,OORDEEL=[['let','Vraagt aandacht'],['goed','Gaat goed'],['weinig','Nog te weinig geoefend']];
const vafspraak=v=>v.kop?v.kop:v.na?toon(v.na+' > '+v.bod):'opening '+v.bod;
const oordeel=(o=vlees(),m=glees(),p=plees())=>{return(BU?.bundels||[]).flatMap(b=>b.ow.map(w=>{const s=new Set((bundelpoel(bundel(b.id+'/'+w.id))[0]?.l||[]).map(vkey)),st=[...[1,HALF,GERICHT].map(x=>[0,0,DUBBEL*x,'in hele biedingen']),[0,0,1,'door elkaar'],[0,0,HALF,'per thema of biedverloop'],[0,0,GERICHT,'gericht'],[0,0,GERICHT,'in eerdere antwoorden']],fm=new Map(),mis=t=>fm.set(t,(fm.get(t)||0)+1);for(const k of s)if(k in m||k in o){const x=st[3+(k in m?m[k]>>1:3)];x[1]++;if((k in m?m[k]:o[k])&1)x[0]++;else mis(vafspraak(vindex().get(k)))}
 for(const k of plekken(b.id+'/'+w.id))if(k in p){const x=st[p[k]>>1];x[1]++;if(p[k]&1)x[0]++;else mis(toon(k))}
 const som=i=>st.reduce((t,x)=>t+x[i]*x[2],0),telt=som(1),deel=telt?som(0)/telt:0,gedaan=st.reduce((t,x)=>t+x[1],0);
 const ruw=deel>=GOEDDEEL?'goed':'let',weinig=telt<Math.min(GENOEG,s.size);return{id:b.id+'/'+w.id,naam:w.naam,thema:b.titel,n:s.size,gedaan,deel,st,tid:b.id,conv:w.conv||'',mis:[...fm].sort((x,y)=>y[1]-x[1]),soort:weinig?'weinig':ruw,voor:weinig&&gedaan>=VOORLOPIG?ruw:''}})).filter(x=>x.n)};
const zwakst=(a,b)=>a.deel-b.deel,voort=x=>x.voor?`Voorlopig: ${x.voor==='goed'?'gaat goed':'vraagt aandacht'}`:'';
// Opnieuw beginnen: wist alle oefenvoortgang op dit toestel. Afspraken, eigen keuzes en instellingen blijven staan.
const VOORTGANG=['biedboek-vragen','biedboek-gemengd','biedboek-biedingen','biedboek-trainer','biedboek-recent','biedboek-fout','biedboek-foutspel','biedboek-wacht','biedboek-kaarten','biedboek-gespeeld','biedboek-partijen','biedboek-expert'];
const heeftvoortgang=()=>{try{return VOORTGANG.some(k=>!['{}',null].includes(localStorage.getItem(ls(k))))}catch{return false}};
const wisblok=()=>wisvraag?`<div class="punten" id="wis" role="group" aria-label="Opnieuw beginnen"><b>Weet je het zeker?</b><p>Al je antwoorden en gespeelde biedingen${TG?.ik?'':' op dit apparaat'} verdwijnen, en dus ook alle oordelen.${TG?.ik?' Ook op je andere toestellen, en in wat '+esc(TG.namen[2-TG.ik])+' van je ziet.':''} Terughalen kan niet. De afspraken in het biedboek blijven staan.</p><div class="act"><button class="vol" data-a="wisja">Ja, wis mijn voortgang</button><button data-a="wisnee">Nee, bewaar alles</button></div></div>`:heeftvoortgang()?'<div class="act"><button class="knop" data-a="wis">Opnieuw beginnen</button></div>':'';
let wisvraag=false;
// Voortgang van de partner komt binnen per code; hier weer per vraagsleutel
const vancode=(m,voor='')=>{const o={};for(const k of voor==='p'?Object.keys(RG?.plek||{}):vindex().keys()){const c=voor+code(k,5);if(c in m)o[k]=m[c]}return o};
const standen=x=>[...x.st.reduce((m,[g,n,,t])=>{const y=m.get(t)||[0,0];return m.set(t,[y[0]+g,y[1]+n])},new Map())].filter(([,[,n]])=>n).map(([t,[g,n]])=>`${g} van ${n} goed ${t}`);
const vanander=f=>{const a=TG.ander();return f(vancode(a),vancode(a,'g'),vancode(a,'p'))};
// Ingeschat niveau uit de antwoorden zelf: per moeilijkheid (n in bundels.json) hoeveel er goed is, met dezelfde weging als bij de onderwerpen.
// Het niveau is het hoogste waarop minstens 80% klopt; een niveau telt pas mee vanaf GENOEG punten. n = 0: nog niet in te schatten. Is er al een niveau bij de trainer (t.s), dan tonen Oefenen en Beheersing allebei dat; de inschatting is er dan alleen nog voor de balken.
let AL=null;const afspraakniveau=()=>{if(AL)return AL;const g=new Map();for(const[k,q]of tvan().v){const v=vindex().get(k);if(!v?.na)continue;const a=v.na+' > '+v.bod;(g.get(a)||g.set(a,[]).get(a)).push(Math.max(...Object.values(q)))}return AL=new Map([...g].map(([a,l])=>[a,Math.round(l.reduce((x,y)=>x+y,0)/l.length)]))};
const inschatting=(o=vlees(),m=glees(),p=plees())=>{const L=[1,2,3].map(n=>({n,naam:TNIV[n],pt:0,gpt:0,goed:0,gedaan:0})),bij=(n,g,w)=>{const x=L[n-1];x.pt+=w;x.gedaan++;if(g){x.gpt+=w;x.goed++}};
 for(const[k,q]of tvan().v)if((k in m||k in o)&&vindex().has(k)&&vaststaand(vindex().get(k)))bij(Math.max(...Object.values(q)),(k in m?m[k]:o[k])&1,k in m?[1,HALF,GERICHT][m[k]>>1]:GERICHT);
 for(const k in p){const n=afspraakniveau().get(k);if(n)bij(n,p[k]&1,DUBBEL*[1,HALF,GERICHT][p[k]>>1])}
 let n=0,stuk=null;for(const x of L){x.deel=x.pt?x.gpt/x.pt:0;x.genoeg=x.pt>=GENOEG;if(stuk||!x.genoeg)continue;if(x.deel>=GOEDDEEL)n=x.n;else{stuk=x;n=n||Math.max(1,x.n-1)}}
 return{n,naam:TNIV[n],L,stuk,gedaan:L.reduce((t,x)=>t+x.gedaan,0)}};
const proc=x=>Math.floor(x.deel*100+1e-9)+'%';
// Waar je een onderwerp bij Oefenen vindt: bij zijn conventie als die er staat en minstens tien van zijn vragen heeft, anders bij het thema. Het overzicht start zelf geen vragen.
const WC=new Map(),plek=x=>{if(!WC.has(x.id)){const c=x.conv&&!NIETOEF.has(x.conv)&&C.find(c=>c.id===x.conv),w=bundel(x.id).ow[0].v,in_=c&&new Set([...(VR[c.id]||[]),...['_tb','_bes','_zij','_slem'].flatMap(l=>VR[l]||[]).filter(v=>v.cv===c.id)].map(vkey));WC.set(x.id,c&&w.filter(k=>in_.has(k)).length>=GENOEG?[1,c.id,c.naam]:[0,x.tid,x.thema])}return WC.get(x.id)};
const waarlink=([i,id,naam])=>`<button class="link waar" data-a="waar" data-n="${i}" data-k="${esc(id)}">Oefenen › ${i?'Per conventie':'Per thema'} › ${kl(naam)}</button>`;
function naarplek(i,id){const zoek=()=>app.querySelector(`[data-a=vb][data-k="${i?id:'b:'+id}"]:not(:disabled)`);TG?.ververs();sessie=null;terug=null;tab=T[2];od=i;teken();
 if(!zoek()&&tkeus){tkeus='';try{localStorage.setItem('biedboek-tussenbod','')}catch{}teken();meld(`Dit viel buiten je keuze bij “Welke biedingen?”. Die staat nu op ${TK[0][1]}.`)}
 const b=zoek();if(b){(b.closest('.bdl')||b).classList.add('hier');b.scrollIntoView({block:'center'});b.focus({preventScroll:true})}else scrollTo(0,0)}
function niveaublok(s,klaar,totaal,ik,naam){const t=ik?trlees():TG.andertrainer(),h=s.stuk,v=s.L.find(x=>x.n>s.n&&!x.genoeg);
 const stand=n=>{const x=venster(t,n);return x.n?`${x.goed} van de laatste ${x.n} goed`:'nog geen antwoorden sinds de laatste wijziging'};
 const waarom=t?`${t.s<3?`Omhoog naar ${TNIV[t.s+1]}: vanaf ${NOP} goed van de laatste ${NVENSTER} antwoorden op dat niveau. Nu: ${stand(t.s+1)}. `:'Dit is het hoogste niveau. '}${t.s>1?`Terug naar ${TNIV[t.s-1]}: bij minder dan ${NNEER} goed van de laatste ${NVENSTER} op niveau ${TNIV[t.s]} of lager. Nu op ${TNIV[t.s]}: ${stand(t.s)}. `:''}Het tellen begint opnieuw na elke wijziging. Gericht oefenen op één conventie telt hierbij niet mee.`:!s.n?`Daarvoor ${ik?'heb je':`heeft ${naam}`} nog te weinig vragen beantwoord. Met tien vragen door elkaar kan de app een eerste inschatting maken.`:h?h.n===1?`De makkelijkste vragen gaan nu voor ${proc(h)} goed. Vanaf 80% is de basis op orde.`:`Vragen op niveau ${h.naam} gaan nu voor ${proc(h)} goed. Vanaf 80% ${ik?'kom je':`komt ${naam}`} op dat niveau.`:s.n===3?'Ook de moeilijkste vragen gaan voor minstens 80% goed.':`Over niveau ${v.naam} is nog te weinig bekend.`;
 return `<section class="kern" id="niveau"><h3>${t?`${ik?"Jouw niveau":"Niveau"}: ${TNIV[t.s]}`:s.n?`Ingeschat niveau: ${s.naam}${h?.n===1?', nog in opbouw':''}`:'Nog geen niveau in te schatten'}</h3><p>${waarom}</p>${t&&s.gedaan?'<p><b>Al je antwoorden, per moeilijkheid</b></p>'.replace('je',ik?'je':'de'):''}${s.gedaan?s.L.map(x=>`<div class="niv"><b>${x.naam}</b><span class="balk" aria-hidden="true"><i style="width:${x.gedaan?x.deel*100:0}%"></i></span><small>${x.gedaan?`${proc(x)} goed, uit ${x.gedaan} ${x.gedaan===1?'antwoord':'antwoorden'}${x.genoeg?'':'. Nog te weinig om te beoordelen'}`:'Nog geen antwoorden'}</small></div>`).join(''):''}
 ${!t&&s.n&&klaar*2<totaal?`<p class="dim" style="margin:12px 0 0">Dit is een voorlopige inschatting. Over ${klaar} van de ${totaal} onderwerpen is genoeg bekend voor een oordeel.</p>`:''}</section>`}
// Hiaten per thema: wat aandacht vraagt, en wat er voorlopig op lijkt. Gaan er in een thema meer onderwerpen fout, dan is het advies het hele thema.
function hiaatblok(l,ik,rij){const g=new Map();for(const x of l)(g.get(x.tid)||g.set(x.tid,[]).get(x.tid)).push(x);const zeker=z=>z.filter(x=>x.soort==='let').length;
 return [...g.values()].sort((a,b)=>zeker(b)-zeker(a)||b.length-a.length).map(z=>`<section class="hiaat"><h4>${kl(z[0].thema)}</h4>${ik?`<p class="dim">${z.length>1?`Hier gaan ${z.length} onderwerpen nog niet goed. Ons advies: oefen het hele thema. Dat telt ook zwaarder dan één conventie.<br>${waarlink([0,z[0].tid,z[0].thema])}`:plek(z[0])[0]?'Ons advies: oefen deze conventie.':'Ons advies: oefen dit thema.'}</p>`:''}<div class="bdls">${z.map(x=>rij(x,true)).join('')}</div></section>`).join('')}
// Thema's waarvan minstens de helft van de onderwerpen nog niet in beeld is
function onbekendblok(l,rest,ik){const t=[...new Set(l.map(x=>x.tid))].map(id=>({id,naam:l.find(x=>x.tid===id).thema,n:l.filter(x=>x.tid===id).length,r:rest.filter(x=>x.tid===id).length})).filter(x=>x.r*2>=x.n).sort((a,b)=>b.r/b.n-a.r/a.n||b.r-a.r).slice(0,3);
 return t.length&&ik?`<div class="bdls">${t.map(x=>`<section class="bdl"><h3>${kl(x.naam)}</h3><p>${x.r} van de ${x.n} onderwerpen nog niet in beeld</p>${waarlink([0,x.id,x.naam])}</section>`).join('')}</div>`:''}
let wie='ik';
const toegangkop=()=>{if(!TG?.ik)return'';const t=TG.stand(),p=esc(TG.namen[2-TG.ik]);return `<nav class="deel twee" aria-label="Wiens overzicht">${[['ik',esc(bijnaam)],['ander',p]].map(([k,n])=>`<button data-a="wie" data-k="${k}" aria-pressed="${wie===k}">${n}</button>`).join('')}</nav>${t==='fout'?'<p class="dim">Er is nu geen verbinding. Je antwoorden blijven op dit toestel staan en worden later bijgewerkt.</p>':t==='geheim'?'<p class="dim">Je persoonlijke link klopt niet meer. Open de link opnieuw.</p>':t?'':'<p class="dim">Bezig met bijwerken…</p>'}`};
const toegangvoet=()=>!TG?'':TG.ik?`<details><summary>Jouw toegang</summary><p>Je oefent als ${esc(bijnaam)}. Alleen jij en ${esc(TG.namen[2-TG.ik])} kunnen deze resultaten zien. Deel je persoonlijke link dus met niemand.</p><button class="knop" data-a="toegangstop">Stop op dit toestel</button></details>`:`<details><summary>Ik heb een persoonlijke link</summary><form id="toegangf"><label for="tlink">Plak je link</label><input id="tlink" class="veld" autocomplete="off"><div class="act"><button class="knop">Open mijn toegang</button></div></form></details>`;
function oordeelscherm(){const ik=!TG?.ik||wie==='ik';
 const l=ik?oordeel():vanander(oordeel),van_=s=>l.filter(x=>x.soort===s),let_=van_('let').sort(zwakst),goed=van_('goed'),rg=x=>x.voor==='let'?0:x.voor?1:x.gedaan?2:3,weinig=van_('weinig').sort((a,b)=>rg(a)-rg(b)),voorl=weinig.filter(x=>x.voor==='goed'),hiaat=[...let_,...weinig.filter(x=>x.voor==='let').sort(zwakst)],naam=ik?'':esc(TG.namen[2-TG.ik]),rest=weinig.filter(x=>!x.voor),klaar=let_.length+goed.length,pn=ik?uitslag():{n:0};
 const rij=(x,h)=>`<section class="bdl"><h3>${kl(x.naam)}</h3>${h?'':`<p>${kl(x.thema)}</p>`}<small>${x.gedaan?`${[...standen(x),voort(x)].filter(Boolean).join('<br>')}`:'Nog niet geoefend'}${hiaat.includes(x)&&x.mis.length?`<br>Fout bij: ${x.mis.slice(0,3).map(([t,n])=>kl(t)+(n>1?` (${n} keer)`:'')).join('; ')}`:''}</small>${ik?waarlink(plek(x)):''}</section>`,lijst=x=>`<div class="bdls">${x.map(x=>rij(x)).join('')}</div>`;
 return `<h2>${ik?'Hoe goed beheers je het systeem?':`Hoe goed beheerst ${esc(TG.namen[2-TG.ik])} het systeem?`}</h2>${toegangkop()}${niveaublok(ik?inschatting():vanander(inschatting),klaar,l.length,ik,naam)}<h3>Per onderwerp</h3><p>${klaar?`Over ${klaar} van de ${l.length} onderwerpen is iets te zeggen. ${goed.length===klaar?klaar===1?'Dat gaat goed.':'Die gaan allemaal goed.':`Daarvan ${goed.length===1?'gaat er 1':`gaan er ${goed.length}`} goed.`}`:`${ik?'Je hebt':esc(TG.namen[2-TG.ik])+' heeft'} nog te weinig geoefend voor een oordeel. Na tien vragen over een onderwerp, door elkaar gevraagd, zie je hier hoe het gaat.`}</p>
 <div class="tel">${OORDEEL.map(([s,t])=>`<div><b>${van_(s).length}</b>${t}</div>`).join('')}</div>
 ${hiaat.length?`<h3>Hiaten: hier extra op oefenen</h3>${hiaatblok(hiaat,ik,rij)}`:klaar+voorl.length?`<h3>Hiaten</h3><p>In wat ${ik?'je':naam} tot nu toe oefende, zijn geen hiaten gevonden.</p>`:''}${goed.length?`<h3>Gaat goed</h3>${lijst(goed)}`:''}${voorl.length?`<h3>Voorlopig beeld</h3><p class="dim">${ik?'Hier heb je':'Hier heeft '+esc(TG.namen[2-TG.ik])} al vragen beantwoord, maar nog niet genoeg door elkaar voor een oordeel.</p>${lijst(voorl)}`:''}${rest.length?`<h3>Nog niet in beeld</h3><p class="dim">Hier kunnen nog hiaten zitten. Er zijn te weinig antwoorden om dat te weten.</p>${onbekendblok(l,rest,ik)}<details class="weinig"${klaar+voorl.length+hiaat.length?'':' open'}><summary>Nog niets over te zeggen (${rest.length})</summary>${lijst(rest)}</details>`:''}
 ${pn.n?`<h3>Hele biedingen met partner</h3><p>${pn.goed} van ${pn.n} ${pn.n===1?'spel':'spellen'} helemaal volgens het biedboek.</p>`:''}
 <details class="zo"><summary>Zo wordt je niveau bepaald</summary><p><b>Niveau.</b> Elke vraag hoort bij Basis, Gevorderd of Expert. Je kiest zelf waar je begint. Daarna kijkt de app aan het einde van elke ronde naar je laatste ${NVENSTER} antwoorden per niveau. Zijn er op het niveau erboven minstens ${NOP} goed, dan ga je omhoog. Zijn er op je eigen niveau of lager minder dan ${NNEER} goed, dan ga je terug. Je krijgt daar altijd een melding van en je kunt het terugzetten. Daarna begint het tellen opnieuw. Heb je bij Oefenen nog geen niveau gekozen, dan staat hier een inschatting: het hoogste niveau waarop minstens 80% klopt, vanaf tien punten.</p><p><b>Onderwerpen en hiaten.</b> Een onderwerp gaat goed als minstens 80% klopt. Anders is het een hiaat. Vanaf vier antwoorden staat er een voorlopig beeld.</p><p><b>Hoe zwaar een antwoord telt.</b> Bij door elkaar en in de trainer telt een antwoord helemaal mee. Per thema en per biedverloop telt het voor de helft. Per conventie, gericht op één onderwerp, of als dezelfde afspraak in die serie al langskwam, telt het voor een kwart. Jouw biedingen in een hele bieding met partner tellen dubbel. Een oordeel volgt bij tien punten: tien vragen door elkaar, of vijf verschillende biedingen in willekeurige hele spellen. Per vraag en per afspraak telt het antwoord dat het zwaarst weegt, en daarvan het laatste. Bij eerdere antwoorden, van vóór deze telling, is niet bewaard hoe je oefende. Die tellen ook voor een kwart.${TG?.ik?'':' Dit gaat alleen over wat je op dit apparaat hebt geoefend.'}</p></details>${toegangvoet()}${ik?wisblok():''}`}
const oordeelopen=()=>{TG?.ververs();wisvraag=false;sessie=null;tab=T[5];teken();scrollTo(0,0)};

// Trainer: per onderwerp een eigen niveau, dat na elk antwoord meebeweegt. bundels.json geeft per onderwerp de trap (volgorde) en per soort vraag de moeilijkheid (s, met eigen keuzes erbij).
// Opslag: s = algemeen niveau (gekozen, daarna bijgesteld door niveaucheck), o = per onderwerp n (niveau), r (reeks: goed telt op, fout telt af) en b (beheerst).
const TNIV=['','Basis','Gevorderd','Expert','Beheerst'],TKLAAR=5,TOP=3,TNEER=-2,TSTART=[['Ik leer het systeem nog','Je begint met de basis van elk onderwerp.'],['Ik ken de basis','Je slaat de makkelijkste vragen over.'],['Ik ken het systeem goed','Je begint met de moeilijkste vragen uit alle onderwerpen.']];
const trlees=()=>{try{const t=JSON.parse(localStorage.getItem(ls('biedboek-trainer')));return t&&t.o?t:null}catch{return null}},trzet=t=>{try{localStorage.setItem(ls('biedboek-trainer'),JSON.stringify(t))}catch{}};
// Per onderwerp L: de niveaus die er zijn. Niet elk onderwerp heeft ze alle drie, en ze hoeven niet bij Basis te beginnen. Een bewaarde stand op een niveau dat er niet is, telt als het dichtstbijzijnde eronder; de opslag blijft zoals hij was.
const past=(id,n)=>{const L=tvan().ow.get(id).L;return L.filter(x=>x<=n).pop()||L[0]},hoger=(id,n)=>tvan().ow.get(id).L.find(x=>x>n),lager=(id,n)=>past(id,n-1),gepast=(id,x)=>x&&past(id,x.n)!==x.n?{...x,n:past(id,x.n)}:x;
let TV=null;const tvan=()=>{if(TV)return TV;TV={ow:new Map(),v:new Map()};for(const b of BU?.bundels||[])for(const w of b.ow){const id=b.id+'/'+w.id;TV.ow.set(id,{w,thema:b.titel,L:[...new Set(w.v.map((k,i)=>{const n=soortniveau(k)||+(w.n?.[i]||1);(TV.v.get(k)||TV.v.set(k,{}).get(k))[id]=n;return n}))].sort()})}return TV};
// Heeft een onderwerp geen trainerstand, dan komt het niveau uit de bewaarde antwoorden, van makkelijk naar moeilijk: bij minstens TOP antwoorden op een niveau en 80% goed een niveau hoger, anders blijft het daar.
// Twee antwoorden die allebei fout zijn, houden ook tegen. Alles goed op het hoogste niveau, minstens TKLAAR keer, is beheerst. Zeggen de antwoorden te weinig, dan geeft dit null. Er wordt niets opgeslagen.
const uitantwoorden=id=>{const{w,L}=tvan().ow.get(id),o=vlees(),c=[0,1,2,3].map(()=>[0,0]);w.v.forEach(k=>{if(k in o){const x=c[tvan().v.get(k)[id]];x[1]++;if(o[k]===1)x[0]++}});
 let u=null;for(const q of L){const[g,n]=c[q],h=hoger(id,q);if(n>=TOP&&g/n>=GOEDDEEL)u={n:h||q,r:0,...(!h&&n>=TKLAAR&&g===n?{b:1}:{})};else if(n>=TOP){u={n:q,r:0};break}else if(n===2&&!g){u??={n:lager(id,q),r:0};break}}return u};
const tbekend=(t,id)=>gepast(id,t.o[id])||uitantwoorden(id);
// Weten we nog niets van een onderwerp, dan begint het op het algemene niveau
const tstand=(t,id)=>tbekend(t,id)||{n:past(id,t.s),r:0};
// Wel antwoorden, maar te weinig voor een niveau. Hele biedingen tellen hier ook als geoefend.
const geoefend=()=>{const o=vlees(),s=new Set(Object.keys(plees()).flatMap(k=>(RG?.plek[k]||[]).map(x=>x[0]+'/'+x[1])));for(const[id,{w}]of tvan().ow)if(w.v.some(k=>k in o))s.add(id);return s};
const tcode=x=>x.b?4:x.n;
// Elk antwoord telt, ook uit andere oefenvormen: goed op je niveau of hoger telt op, fout op je niveau of lager telt af
function trainbij(S,v,goed){const t=trlees(),in_=tvan().v.get(vkey(v)),tr=S.k==='t:';if(tr)S.nu=[];if(!t||!in_)return;
 for(const[id,q]of Object.entries(in_)){const x={...tstand(t,id)},{w}=tvan().ow.get(id),was=tcode(x),h=hoger(id,x.n);if(!(tr&&v.tid===id)&&(goed?q<x.n:q>x.n))continue;
  x.r=goed?Math.max(x.r,0)+1:Math.min(x.r,0)-1;
  if(goed&&x.b)x.r=0;else if(x.r>=(h?TOP:TKLAAR)){if(h)x.n=h;else x.b=1;x.r=0}else if(x.r<=TNEER){if(x.b)delete x.b;else x.n=lager(id,x.n);x.r=0}
  if(TG?.ik)x.t=TG.tijd();t.o[id]=x;const nu=tcode(x);if(tr&&nu!==was){S.nu.push([w.naam,was,nu]);S.op[id]=[w.naam,S.op[id]?.[1]??was,nu]}}
 if(tr){if(!goed)(S.mis??=[]).push(soort(v));recentbij(v)}
 trzet(t)}
const tpoel=()=>BU.bundels.flatMap(b=>bundelpoel(b).map(x=>({id:b.id+'/'+x.w.id,w:x.w,l:opniv(x.l.filter(v=>!v.eigen))}))).filter(x=>x.l.length);
// De laatste zestig trainervragen: onderwerp en soort, nieuwste achteraan. Alleen voor de afwisseling.
const recent=()=>{try{const l=JSON.parse(localStorage.getItem(ls('biedboek-recent')));return Array.isArray(l)?l:[]}catch{return[]}},recentbij=v=>{try{localStorage.setItem(ls('biedboek-recent'),JSON.stringify([...recent(),[v.tid,soort(v)]].slice(-60)))}catch{}};
// Een ronde: steeds verschillende onderwerpen, en niet die van de vorige ronde. Eerst wat fout ging, dan van makkelijk naar moeilijk; hoe langer niet gehad, hoe eerder.
function starttrain(n=aantal){const t=trlees();if(!t)return niveauopen();
 // Gaat het eigen niveau goed (NOP van de laatste NVENSTER), dan komen onderwerpen op het niveau erboven eerder aan de beurt. Anders zou iemand nooit aan een hoger niveau toekomen: veel onderwerpen hebben er maar één.
 const rijp=t.s<3&&venster(t,t.s).goed>=NOP;
 const L=recent().map(x=>x[0]).reverse(),orde=(id,w,s)=>{const i=L.indexOf(id),fout=s.r<0;return(s.b?8:Math.max(w.trap||1,t.s)+s.n+(3-tvan().ow.get(id).L.at(-1))*(t.s-1)/2-(rijp&&s.n===t.s+1?3:0))+(WEINIG.has(id)?Math.random()<.15&&i<0?-1:100:VAAK.has(id)&&t.s>1?-1.5:0)-(t.o[id]?i<0?3:i/20:1)-(fout?3:0)+(i>=0&&i<10&&!fout?100:0)};
 const P=schud(tpoel().map(x=>{const s=tstand(t,x.id);return{id:x.id,o:orde(x.id,x.w,s),f:s.r<0}})).sort((a,b)=>a.o-b.o);
 const S={soort:'vb',k:'t:',i:0,goed:0,keus:'',n,l:[],plan:P,mis:[],op:{},nu:[]};
 if(!P.length||!volgtrain(S))return meld(geenvragen());sessie=S;tab=T[2];teken();scrollTo(0,0)}
// De volgende vraag wordt pas gekozen als hij aan de beurt is, zodat je laatste antwoorden meetellen.
// Een goed beantwoorde vraag komt pas terug als de rest op is. Wat fout ging, wacht op WACHT andere vragen; ook een andere hand met dezelfde afspraak komt dan liever niet. Wat in eerdere rondes fout ging, staat om en om tussen de andere vragen. Verder in een ronde liefst elk onderwerp en elk biedverloop één keer, en een thema twee keer.
function volgtrain(S){const t=trlees()||{s:1,o:{}},o=vmix(),had=new Set(S.l.map(vkey)),in4=new Set(fouten()),alle=(m=>{const f=new Map([...m].map(([id,l])=>[id,l.filter(v=>!vbeheerst(v)||in4.has(vkey(v)))]).filter(x=>x[1].length));return f.size&&Math.random()>.03?f:m})(new Map((T_=>{const W=wachtend(),f=g=>T_.map(x=>[x[0],x[1].filter(g)]).filter(x=>x[1].length),a=f(v=>!W.has(vkey(v)));if(a.length)return a;const k=[...W.keys()].find(k=>T_.some(x=>x[1].some(v=>vkey(v)===k)));return f(v=>vkey(v)===k)})(tpoel().map(x=>[x.id,x.l.filter(v=>!had.has(vkey(v)))])))),i=S.l.length;
 const P=alle;
 const W=S.l.slice(-9),vl=new Set(W.map(verloop)),so=new Set(W.map(soort)),rec=new Set(recent().map(x=>x[1])),mis=new Set([...(Array.isArray(S.mis)?S.mis:[]),...[...wachtend().keys()].map(k=>vindex().get(k)).filter(Boolean).map(soort)]),tel=id=>S.l.filter(y=>y.tid===id).length,thema=id=>id.split('/')[0];
 const beste=id=>{const s=tstand(t,id),l=P.get(id),niv=vinkniveau,sc=v=>{const d=niv(v)-s.n,g=o[vkey(v)];return Math.abs(d)*1e4+(d>0?1:0)+(g===1?25e3:g===0&&s.r>=0?100:0)+(mis.has(soort(v))?5e4:0)+(so.has(soort(v))?6e3:vl.has(verloop(v))?5e3:0)+(s.r>=0&&rec.has(soort(v))?2e3:0)};
  const m=new Map(l.map(v=>[v,sc(v)])),v=schud([...l]).reduce((a,b)=>m.get(b)<m.get(a)?b:a);return{id,v,niv:niv(v)}};
 let x=null;
 if(i%2&&(S.oud||0)<foutmax(S.n)){const in_=new Map([...alle].flatMap(([id,l])=>l.map(v=>[vkey(v),[id,v]])));for(const k of fouten()){const y=in_.get(k);if(y&&y[0]!==S.l[i-1].tid&&!mis.has(soort(y[1]))){x={id:y[0],v:y[1],niv:vinkniveau(y[1])};S.oud=(S.oud||0)+1;break}}}
 if(!x){const mag=S.plan.filter(p=>P.has(p.id)&&(!i||p.id!==S.l[i-1].tid)),min=Math.min(...mag.map(p=>tel(p.id))),vrij=mag.filter(p=>tel(p.id)===min),dicht=vrij.filter(p=>p.o<=vrij[0].o+1.5),vorig=i?thema(S.l[i-1].tid):'',nt=id=>W.filter(y=>thema(y.tid)===thema(id)).length,nf=W.filter(y=>S.plan.find(p=>p.id===y.tid)?.f).length,b=new Map(),B=id=>b.get(id)||b.set(id,beste(id)).get(id);
  const kan=[p=>nt(p.id)<2&&thema(p.id)!==vorig&&!vl.has(verloop(B(p.id).v)),p=>nt(p.id)<3&&!vl.has(verloop(B(p.id).v)),p=>!so.has(soort(B(p.id).v)),()=>true].map(f=>p=>!(p.f&&nf>=4)&&f(p)&&o[vkey(B(p.id).v)]!==1);
  const p=dicht.find(kan[0])||vrij.find(p=>p.o<50&&kan[0](p))||dicht.find(kan[1])||vrij.find(kan[1])||vrij.find(kan[2])||vrij.find(kan[3])||vrij[0];x=p?B(p.id):P.size?beste([...P.keys()][0]):null}
 if(!x){S.n=i;return false}
 const{id,v,niv}=x,w=tvan().ow.get(id).w,k=vkey(v);S.l.push({...verborgen(w,v,Object.keys(tvan().v.get(k)||{}).map(id=>tvan().ow.get(id).w.naam)),tid:id,niv});return true}
const tstap=([naam,was,nu])=>`${kl(naam)}: ${nu>was?nu===4?'dit beheers je nu':'omhoog naar '+TNIV[nu]:'terug naar '+TNIV[nu]}`;
// Het algemene niveau (t.s) beweegt zelf mee. t.w: per moeilijkheid de laatste NVENSTER antwoorden sinds de vorige wijziging (1 goed, 0 fout). Gericht oefenen op een conventie of onderwerp telt hier niet.
// Omhoog: NOP goed op het niveau erboven. Terug: minder dan NNEER goed op het eigen niveau of lager. Na elke wijziging, ook zelf kiezen of terugzetten, begint het tellen opnieuw. t.van: waar het vandaan kwam, zolang terugzetten kan.
// Tijden voor een tweede toestel: t.nt van de laatste wijziging, t.wt van het laatste antwoord. De niveaus per onderwerp blijven hierbij altijd staan.
const NVENSTER=20,NOP=16,NNEER=12;
const niveaubij=(n,goed)=>{const t=trlees();if(!t||!n)return;t.w={...t.w,[n]:((t.w?.[n]||'')+(goed?1:0)).slice(-NVENSTER)};if(TG?.ik)t.wt=TG.tijd();trzet(t)};
const venster=(t,n)=>{const w=t.w?.[n]||'';return{n:w.length,goed:[...w].filter(x=>x==='1').length}};
const niveaunaar=(t,k,van)=>{const{w,van:_,...u}=t;trzet({...u,s:k,...(van?{van}:{}),...(TG?.ik?{nt:TG.tijd(),wt:TG.tijd()}:{})});TG?.straks()};
function niveaucheck(S){const t=trlees();if(!t||S.niv)return;const vol=n=>venster(t,n).n===NVENSTER,laag=[1,2,3].find(n=>n<=t.s&&vol(n)&&venster(t,n).goed<NNEER),hoog=t.s<3&&vol(t.s+1)&&venster(t,t.s+1).goed>=NOP;
 const naar=laag?t.s-1:hoog?t.s+1:0;if(!naar)return;const op=laag||t.s+1;S.niv={van:t.s,naar,op,goed:venster(t,op).goed};niveaunaar(t,naar,t.s)}
const terugknop=t=>`<button class="knop" data-a="nivterug" data-k="${t.van}">Zet terug naar ${TNIV[t.van]}</button>`;
const niveaumelding=S=>{const x=S.niv,t=trlees();if(!x)return'';if(x.terug)return`<div class="punten" id="nivmeld" role="status"><b>Je niveau is weer ${TNIV[x.van]}.</b><p>Het blijft zo tot je ${NVENSTER} nieuwe antwoorden daar duidelijk aanleiding voor geven.</p></div>`;
 return`<div class="punten" id="nivmeld" role="status"><b>Je niveau gaat van ${TNIV[x.van]} naar ${TNIV[x.naar]}.</b><p>Van je laatste ${NVENSTER} antwoorden op niveau ${TNIV[x.op]} waren er ${x.goed} goed. Je antwoorden en je niveaus per onderwerp blijven staan.</p>${t?.van===x.van&&t.s===x.naar?`<div class="act">${terugknop(t)}</div>`:''}</div>`};
const trainuit=S=>{const l=Object.values(S.op).filter(x=>x[1]!==x[2]),b=(h,x)=>x.length?`<h3>${h}</h3><ul>${x.map(y=>`<li>${tstap(y)}</li>`).join('')}</ul>`:'';return b('Omhoog',l.filter(x=>x[2]>x[1]))+b('Even terug',l.filter(x=>x[2]<x[1]))};
function trainscherm(){const t=trlees(),terug='<button class="knop" data-a="klaar">Terug naar Oefenen</button>';
 if(!t){sessie=null;return oefen()}
 const G=geoefend(),l=nivlijst(t).map(x=>({...x,c:x.c||(G.has(x.id)?-1:0)})),v=c=>l.filter(x=>x.c===c&&!x.b),beh=l.filter(x=>x.b),lijst=x=>`<ul>${x.map(y=>`<li>${kl(y.naam)} <span class="dim">${kl(y.thema)}${y.b?', tot en met '+TNIV[y.c]:''}</span></li>`).join('')}</ul>`;
 return `<h2>Jouw niveau per onderwerp</h2><div class="tel">${[1,2,3].map(c=>`<div><b>${v(c).length}</b>${TNIV[c]}</div>`).join('')}</div>${beh.length?`<h3>Beheerst: ${beh.length}</h3><p>Dit is geen niveau, maar jouw voortgang: hier ging het hoogste niveau van het onderwerp vijf keer achter elkaar goed.</p>${lijst(beh)}`:''}<p>Je algemene niveau is ${TNIV[t.s]}. Daarmee beginnen onderwerpen waar nog geen niveau van bekend is. ${v(0).length===l.length?'Zodra je oefent, zie je hier per onderwerp waar je staat.':'Per onderwerp beweegt je niveau mee met je antwoorden.'}</p>
 ${[3,2,1].map(c=>v(c).length?`<h3>${TNIV[c]}</h3>${lijst(v(c))}`:'').join('')}${v(-1).length?`<details><summary>Wel geoefend, nog te weinig voor een niveau (${v(-1).length})</summary>${lijst(v(-1))}</details>`:''}${v(0).length?`<details><summary>Nog niet aan de beurt geweest (${v(0).length})</summary>${lijst(v(0))}</details>`:''}
 <p class="dim" style="margin-top:20px">Drie keer achter elkaar goed: een niveau omhoog. Twee keer achter elkaar fout: een niveau terug. Vijf keer achter elkaar goed op het hoogste niveau: je beheerst het onderwerp, en het komt alleen nog als herhaling terug. Niet elk onderwerp heeft drie niveaus, en niet elk onderwerp begint bij Basis. Heeft de trainer een onderwerp nog niet gevolgd, dan haalt de app het niveau uit je bewaarde antwoorden: vanaf drie antwoorden op een niveau, en omhoog bij minstens 80% goed. Ook antwoorden uit andere oefeningen tellen mee.</p><div class="act">${terug.replace('knop','knop vol')}<button class="knop" data-a="tkies">Pas je niveau aan</button></div>`}
const trainopen=()=>{sessie={soort:'trainer',k:'',i:0,l:[]};tab=T[2];teken();scrollTo(0,0)};
// De keuzes op Oefenen zijn gewone keuzelijsten. Wat en hoeveel gelden voor trainen en voor zelf oefenen; het niveau alleen voor de trainer.
const snaam=n=>TNIV[n]+': '+TSTART[n-1][0].toLowerCase();
const lijstkeuze=(id,naam,opt,nu)=>`<div><label for="${id}">${naam}</label><select class="veld" id="${id}">${opt.map(([k,t])=>`<option value="${k}"${String(nu)===String(k)?' selected':''}>${t}</option>`).join('')}</select></div>`;
// Welk niveau (wens van de gebruiker, 28 december 2026): vinkjes in elke combinatie, en dan alleen vragen van die niveaus. Per persoon bewaard als cijfers, bijvoorbeeld 23; alles en hoog zijn van de oudere keuzelijst.
// Wie nog niets koos, krijgt alle niveaus, behalve de eerste persoon van de persoonlijke links: die vroeg om Gevorderd en Expert.
const nivs=()=>{let k=null;try{k=localStorage.getItem(ls('biedboek-moeilijk'))}catch{}k={alles:'123',hoog:'23'}[k]||k;return[...(/^1?2?3?$/.test(k||'')&&k?k:TG?.ik===1?'23':'123')].map(Number)},beperkt=()=>!!BU&&nivs().length<3,opniveau=()=>beperkt()?'op niveau '+nivs().map(n=>TNIV[n]).join(' en '):'';
// Het niveau per soort vraag van wie nu oefent, dus met eigen keuzes. Beheerst is geen niveau en verandert hier niets aan. Hoort een vraag nergens bij, dan is het Basis.
const vinkniveau=v=>soortniveau(vkey(v))||1,opniv=l=>{if(!beperkt())return l;const N=nivs();return l.filter(v=>N.includes(vinkniveau(v)))};
const geenvragen=()=>beperkt()?`Hier zijn nu geen vragen ${opniveau()}. Vink bij Oefenen een ander niveau aan.`:'Hier zijn nu geen vragen voor.';
const nivvink=()=>`<fieldset class="vinken"><legend>Welk niveau?</legend>${[1,2,3].map(n=>`<label><input type="checkbox" id="nivv${n}"${nivs().includes(n)?' checked':''}>${TNIV[n]}</label>`).join('')}</fieldset>`;
const keuzeblok=()=>`<h2>Wat ga je oefenen?</h2><p class="dim">Dit geldt voor trainen op jouw niveau en voor zelf oefenen op deze pagina.</p><div class="spelkeus">${lijstkeuze('kiestb','Welke biedingen?',TK,tkeus)}${lijstkeuze('kiesn','Hoeveel vragen?',AK.map(n=>[n,n]),aantal)}${BU?nivvink():''}</div>`;
// Het niveau kiezen legt het alleen vast; vragen starten met de knop eronder. De niveaus per onderwerp blijven staan: het gekozen niveau geldt voor onderwerpen waar nog niets van bekend is.
const niveauopen=()=>{sessie=null;tab=T[2];teken();$('kiesniv')?.scrollIntoView({block:'center'});$('kiesniv')?.focus({preventScroll:true})};
const niveauzet=k=>{const t=trlees();if(t)niveaunaar(t,k);else trzet({s:k,o:{},...(TG?.ik?{st:TG.tijd()}:{})});TG?.straks();teken();$('kiesniv')?.focus({preventScroll:true});meld(`Je niveau is ${TNIV[k]}.${t&&nivlijst(t).some(x=>x.c)?' Je niveaus per onderwerp blijven staan.':''}`)};
const nivlijst=t=>[...tvan().ow].map(([id,x])=>{const y=tbekend(t,id);return{id,naam:x.w.naam,thema:x.thema,c:y?y.n:0,b:!!y?.b}});
const trainblok=()=>{const t=trlees(),st=t?nivlijst(t):[],nu=[1,2,3,4].map(c=>[st.filter(x=>c===4?x.b:x.c===c&&!x.b).length,TNIV[c]]).filter(x=>x[0]);
 return `<h2 class="ruim">Trainen op jouw niveau</h2><section class="kern"><p><b>De trainer kiest voor je.</b> Je eerdere antwoorden bepalen welke onderwerpen je krijgt en hoe moeilijk de vragen zijn. Gaat het goed, dan wordt het moeilijker. Gaat het fout, dan wordt het makkelijker.${beperkt()?` Dat blijft binnen wat je hierboven hebt aangevinkt: alleen vragen ${opniveau()}.`:''}</p>
 <div class="spelkeus">${lijstkeuze('kiesniv','Jouw niveau',[...(t?[]:[['','Kies eerst je niveau']]),...TSTART.map((x,i)=>[i+1,snaam(i+1)])],t?.s||'')}</div>
 ${`<p class="dim">${t?TSTART[t.s-1][1]+(nu.length?` Inmiddels, per onderwerp: ${nu.map(([n,x])=>n+' '+x.toLowerCase()).join(', ')}.`:''):'Dit is alleen het begin. Daarna past de app je niveau aan als je antwoorden daar aanleiding voor geven.'}</p>`}
 ${t?.van?`<p class="dim">De app heeft je niveau aangepast: eerst was het ${TNIV[t.van]}.</p><div class="act" style="padding-top:0">${terugknop(t)}</div>`:''}
 ${t?`<p>De app past je niveau aan als je antwoorden daar aanleiding voor geven. <button class="link" data-a="tab" data-k="5">Bekijk hoe dat zit</button></p>`:(s=>s.n?`<p><b>Ingeschat niveau: ${s.naam}.</b> Dat blijkt uit je antwoorden. <button class="link" data-a="tab" data-k="5">Bekijk hoe dat zit</button></p>`:'')(inschatting())}
 <div class="act"><button class="knop vol" data-a="vb" data-k="t:"${t?'':' disabled'}>Start ${aantal} vragen op jouw niveau</button>${t?'<button class="knop" data-a="trainer">Bekijk je niveaus</button>':''}</div></section>`};

const schud=a=>{for(let i=a.length;i>1;){const j=Math.floor(Math.random()*i--);[a[i],a[j]]=[a[j],a[i]]}return a};
// Biedverlopen waar je bij Zelf oefenen meteen op kunt tikken: na de opening, en na een tussenbod op onze opening. Verder in de bieding kan via Biedverloop.
const sitlijst=()=>{const G_=[['zonder','Wij openen'],['met','Wij openen, zij bieden tussen'],['zij',ZT]],al=[...new Set(Object.values(VR||{}).flatMap(l=>opniv(l.filter(v=>!v.kop)).map(v=>v.na)))],plaats=k=>zijopen(k)?'zij':k.includes(' > ')?'met':'zonder',nr=k=>k.split(' > ').map(b=>{return b?rang(b.replace(/[()]/g,'').split(' ')[0]):-1});
 return G_.filter(x=>!tkeus||x[0]===tkeus).map(([w,t])=>[w,t,al.filter(k=>{const p=k.split(' > ');return plaats(k)===w&&p.length===(w==='met'?2:1)&&(w!=='met'||zij(p[1])||p[1].startsWith('pas-pas'))&&gevarieerd(k)>=10}).sort((a,b)=>{const x=nr(a),y=nr(b);return x[0]-y[0]||(x[1]??0)-(y[1]??0)})]).filter(x=>x[2].length)};
function oefen(){
 if(!sessie){
  const pg=[...new Set(C.map(c=>c.groep))];
  // od: welk rijtje bij Zelf oefenen openstaat: 0 thema, 1 conventie, 2 biedverloop, 4 hele bieding, 3 geen
  const O=[[0,'Per thema','Onderwerpen die bij elkaar horen'],[1,'Per conventie','Bijvoorbeeld Stayman of transfers'],[2,'Per biedverloop','Bijvoorbeeld na 1SA'],[4,'Hele bieding met partner','Een heel spel bieden, van opening tot eind'],[5,'Expert','Kies en verklaar, en Mag je passen?']].filter(x=>x[0]===5?EX&&nivs().includes(3):x[0]===4?RG:VR&&(x[0]||BU));
  const thema=()=>`<p class="dim">Tik op Start en je begint meteen. Je ziet pas na je antwoord om welke afspraak het gaat.</p><div class="bdls">${BU.bundels.map(b=>{const t=bundelstand(b);return `<section class="bdl"><h3>${kl(b.titel)}</h3><p>${kl(b.kort)}</p><small>${!t.n&&watvragen()?'Geen vragen '+watvragen():t.n<10?`Nu ${t.n} ${t.n===1?'vraag':'vragen'} beschikbaar`:`${t.goed} van ${t.n} goed`}</small><button class="knop vol" data-a="vb" data-k="b:${b.id}" aria-label="Start ${esc(b.titel)}"${t.n?'':' disabled'}>Start</button></section>`}).join('')}</div>`;
  const conventie=()=>`<p class="dim">${watvragen()?`Je ziet alleen conventies met vragen ${watvragen()}. Erachter staat hoeveel van die vragen je al goed had.`:'Tik op een conventie en je begint meteen. Erachter staat hoeveel vragen je al goed had.'}</p>${pg.map(g=>[g,C.filter(c=>c.groep===g&&!NIETOEF.has(c.id)&&opniv(poel(c.id)).length)]).filter(x=>x[1].length).map(([g,l])=>`<h3>${g}</h3><div class="act" style="padding-top:0">${l.map(c=>`<button class="knop" data-a="vb" data-k="${c.id}">${kl(c.naam)} ${(s=>`<span class="dim">${s.goed}/${s.n}</span>`)(stand50(c.id))}</button>`).join('')}</div>`).join('')}`;
  const biedsit=()=>`<p class="dim">Tik op een biedverloop en je begint meteen.${beperkt()?` Je ziet alleen biedverlopen met vragen ${opniveau()}.`:''}</p>${sitlijst().map(([w,t,l],i)=>`<details class="keuze"${i?'':' open'}><summary>${t}</summary><div class="act" style="padding-top:0">${l.map(k=>`<button class="knop" data-a="oefsit" data-k="${esc(k)}">${k?kl(toon(k)):'Wat open je?'}</button>`).join('')}</div></details>`).join('')}<h3>Verder in de bieding</h3><p class="dim">Zoek de plek op bij Biedverloop en tik daar op Oefen.</p><div class="act" style="padding-top:0"><button class="knop" data-a="tab" data-k="1">Naar Biedverloop</button></div>`;
  return `${VR?keuzeblok():''}${VR&&BU?trainblok():''}
  <h2 class="ruim" id="zkop">Zelf oefenen</h2><p class="dim"><b>Jij kiest waarover.</b> Je krijgt ${beperkt()?'alleen vragen '+opniveau():'vragen van elk niveau, makkelijk en moeilijk door elkaar'}.${VR&&BU?' Je antwoorden tellen wel mee voor je niveau in de trainer.':''}</p>
  <div class="zelf">${VR?`<button data-a="vb" data-k=""><span><b>Door elkaar</b><small>Willekeurige vragen uit alle onderwerpen</small></span><i aria-hidden="true">›</i></button>`:''}${O.map(([i,o,u])=>`<button data-a="od" data-k="${i}" aria-expanded="${od===i}"><span><b>${o}</b><small>${u}</small></span><i aria-hidden="true">${od===i?'−':'+'}</i></button>${od===i?`<div class="zelfin">${[thema,conventie,biedsit,,partijblok,expblok][i]()}</div>`:''}`).join('')}</div>
  ${VR?`<div class="ruim">${plakblok()}</div>`:''}
  <p class="dim" style="margin-top:20px">Alleen vaste afspraken doen mee. Open vragen en voorstellen worden niet goed of fout gerekend. Je voortgang wordt op dit apparaat bewaard. Stop je eerder, dan tellen je antwoorden gewoon mee. Hele biedingen tellen mee voor je algemene niveau en zwaar bij Beheersing, maar niet voor je niveaus per onderwerp.</p>`}
 const S=sessie,tr=S.k==='t:',n=tr?S.n:S.l.length;
 if(S.soort==='uitn'||S.soort==='verg')return deelscherm(S);
 if(S.soort==='partij')return partijscherm(S);
 if(S.soort==='trainer')return trainscherm();
 if(S.soort==='exp')return expscherm(S);
 if(S.i>=n)return `<h2>${S.goed} van de ${n} goed</h2><p>${S.goed===n?'Deze zitten er goed in.':`Wat fout ging, komt later een keer terug, na minstens ${WACHT} andere vragen.`}</p>${niveaumelding(S)}${tr?trainuit(S):''}<div class="act"><button class="knop vol" data-a="weer">Nog een ronde</button>${tr?'<button class="knop" data-a="trainer">Bekijk je niveaus</button>':''}<button class="knop" data-a="klaar">Terug naar ${klaarnaam(S)}</button></div>${S.soort==='vb'?(S.tegen?vergelijk(S.l,[S.tegen,{naam:'Jij',a:S.a}]):'')+deelblok(S)+plakblok():''}`;
 const bu=S.k?.startsWith?.('b:')?bundel(S.k.slice(2)):null,kop=`<p class="dim">${bu?kl(bu.titel)+' · ':tr?'Niveau '+TNIV[S.l[S.i].niv]+' · ':''}${S.i+1} van ${n} · ${S.l.slice(0,S.i+1).filter((v,j)=>[].concat(v.bod).includes(S.a?.[j])).length} goed</p>${(bu||beperkt())&&n<S.n&&S.n<99&&!S.i?`<p class="dim">Hier ${n===1?'is':'zijn'} nu ${n} geschikte ${n===1?'vraag':'vragen'}${beperkt()&&!S.heel?' '+opniveau():''}. Deze ronde is dus korter dan ${S.n}.</p>`:''}`,stop=`<button class="knop" data-a="klaar">${stopnaam(S)}</button>`;
 const v=S.l[S.i],o=S.keus,b=v.kop?null:hoort(v);
  const lang=v.o.some(x=>x.length>4);return kop+`<h2>${kl(v.kop||'Wat bied je?')}</h2>${situatie(v)}${v.h?handje(v.h):''}<div class="keus${lang?' breed':''}">${v.o.map(x=>`<button class="bid ${o?(x===v.bod?'goed':x===o?'fout':''):''}" data-a="keus" data-k="${esc(x)}" ${o?'disabled':''}>${kl(x)}</button>`).join('')}</div>
  ${o&&tr&&S.nu.length?`<p class="nubod">${S.nu.map(tstap).join('<br>')}</p>`:''}${o?`<div class="uit">${v.ow?`<span class="lb vast onderw">${v.ow.map(kl).join(' · ')}</span>\n`:''}<b>${o===v.bod?'Goed.':'Anders dan het biedboek. Daar staat:'} ${kl(v.bod)}</b>${v.h?` met ${pnt(v.h)} pt.`:''} ${kl(v.waarom)}${b?`\n\n<b>Onze afspraak.</b> ${kl(toon(sl(b)))}: ${kl((b.pt?b.pt+(/[\d+]$/.test(b.pt)?' pt. ':'. '):'')+b.tekst)}`:''}${v.anders?(z=>`${z?`\n\n<b>Waarom niet ${kl(v.anders.bod)}?</b> Dat toont ${kl(z.pt?z.pt+' pt.: ':'')}${kl(z.tekst)}`:''}\n\n<b>Wanneer zou je ${v.anders.bod==='pas'?'passen':kl(v.anders.bod)+' bieden'}?</b> ${kl(v.anders.t)}`)(op.get(vplek(v,v.anders.bod))):''}</div>`:''}<div class="act">${o?`<button class="knop vol" data-a="volg">${S.i+1<n?'Volgende vraag':'Bekijk je score'}</button>${v.c?`<button class="knop" data-a="conv" data-k="${v.c}">Naar de uitleg</button>`:v.ow&&b?`<button class="knop" data-a="ga" data-k="${esc(sl(b))}">Naar de afspraak</button>`:v.ow&&v.na?`<button class="knop" data-a="ga" data-k="${esc(v.na)}">Naar de afspraak</button>`:''}${meldknop('v:'+vkey(v))}`:''}${stop}</div>`}

// Expert: twee eigen vormen (expert.json, gemaakt door expert.py). Kies en verklaar: eerst het bod, dan waarom het verleidelijke andere bod niet klopt. Mag je passen?: vier biedverlopen die op elkaar lijken.
// Alleen te zien met het vinkje Expert. Het antwoord per vraag staat in biedboek-expert (1 helemaal goed, 0 niet), alleen op dit toestel; het telt niet mee voor trainer en Beheersing.
// Is een afspraak sinds het bouwen veranderd, of mag je er nu wel of juist niet passen, dan valt de vraag weg.
const EXN={kies:'Kies en verklaar',pas:'Mag je passen?'},elees=()=>{try{return JSON.parse(localStorage.getItem(ls('biedboek-expert'))||'{}')}catch{return{}}};
const eklopt=(k,m,ja)=>{const r=op.get(k);return!!r&&!r.vraag&&!r.voorstel&&!r.vs&&code(`${r.pt}|${r.tekst}|${r.verd||''}`,3)===m&&(ja===undefined||r.pas===(ja?'Ja':'Nee'))};
const expoel=f=>(EX?.[f]||[]).filter(v=>f==='kies'?eklopt(v.pb,v.mb)&&eklopt(v.pv,v.mv)&&tbpast(v):v.r.every(x=>eklopt(x.p,x.m,x.ja)&&tbpast({na:x.k})));
// Een reeks van vier biedverlopen is één vraag. Nieuwe vragen en wat fout ging gaan voor; per soort (het tweede deel van de code) zo weinig mogelijk herhaling.
function startexp(f){const o=elees(),n=f==='pas'?Math.ceil(aantal/4):aantal,gez=new Set(),K=v=>'e:'+v.id,W=wachtend(),l=achteraan(schud(expoel(f)).sort((a,b)=>(o[a.id]??-1)-(o[b.id]??-1)),K),eerst=l.filter(v=>{if(W.has(K(v)))return false;const s=v.id.split(':')[1],nw=!gez.has(s);gez.add(s);return nw&&o[v.id]!==1}),k=[...eerst,...l.filter(v=>!eerst.includes(v))].slice(0,n);
 if(!k.length)return meld('Hier zijn nu geen vragen voor.');
 sessie={soort:'exp',k:'e:'+f,vorm:f,i:0,goed:0,keus:'',n,a:[],l:achteraan(schud(k),K).map(v=>f==='kies'?{...v,rs:schud([v.goed,...v.fout])}:v)};tab=T[2];teken();scrollTo(0,0)}
const ebewaar=(v,g)=>{const o=elees();o[v.id]=g?1:0;try{localStorage.setItem(ls('biedboek-expert'),JSON.stringify(o))}catch{};wachtbij('e:'+v.id,g)};
function expkies(S,a,n){const v=S.l[S.i],x=S.a[S.i]??={};if(a==='expbod'){if(x.bod)return;x.bod=v.o[n]}else{if(!x.bod||x.rede)return;x.rede=v.rs[n];const g=x.bod===v.bod&&x.rede===v.goed;if(g)S.goed++;ebewaar(v,g)}
 teken();$(a==='expbod'?'exprede':'expuit')?.scrollIntoView({block:'nearest'})}
function expja(S,i,n){const x=S.a[S.i]??={r:[]};if(x.klaar)return;x.r[i]=n;teken()}
function expkijk(S){const v=S.l[S.i],x=S.a[S.i];if(!x||x.klaar||v.r.some((_,i)=>x.r[i]==null))return;x.klaar=1;const g=v.r.every((y,i)=>y.ja===x.r[i]);if(g)S.goed++;ebewaar(v,g);teken();scrollTo(0,0)}
const afspr=(k,kort)=>{const r=op.get(k);return r?`${kort?'':`<b>${kl(toon(k))}</b>: `}${kl((r.pt?r.pt+(/[\d+]$/.test(r.pt)?' pt. ':'. '):'')+r.tekst)}`:''};
function expblok(){const o=elees(),blok=(f,t)=>{const l=expoel(f),g=l.filter(v=>o[v.id]===1).length;return `<section class="bdl"><h3>${EXN[f]}</h3><p>${t}</p><small>${l.length?`${g} van ${l.length} goed`:`Geen vragen ${tkeus?TN[tkeus]:''}`}</small><button class="knop vol" data-a="exp" data-k="${f}" aria-label="Start ${EXN[f]}"${l.length?'':' disabled'}>Start</button></section>`};
 return `<div class="bdls">${blok('kies','Kies je bod. Zeg daarna waarom het andere bod niet klopt.')}${blok('pas','Vier biedverlopen die op elkaar lijken. Bij welke mag je passen?')}</div><p class="dim">Deze antwoorden tellen niet mee voor je niveau of bij Beheersing. Ze staan alleen op dit apparaat.</p>`}
function expscherm(S){const n=S.l.length,v=S.l[S.i],x=S.a[S.i]||{},stop=`<button class="knop" data-a="klaar">${stopnaam(S)}</button>`,kies=S.vorm==='kies';
 if(!v){const bod=S.l.filter((v,j)=>S.a[j]?.bod===v.bod).length,rede=S.l.filter((v,j)=>S.a[j]?.rede===v.goed).length,rij=S.l.reduce((t,v,j)=>t+v.r?.filter((y,i)=>S.a[j]?.r[i]===y.ja).length,0);
  return `<h2>${kies?`${S.goed} van de ${n} helemaal goed`:`${rij} van de ${n*4} goed`}</h2><p>${kies?`Het bod had je ${bod} keer goed, de reden ${rede} keer.`:`${S.goed} van de ${n} vragen had je helemaal goed.`}</p><p>${S.goed===n?'Deze zitten er goed in.':`Wat fout ging, komt later een keer terug, na minstens ${WACHT} andere vragen.`}</p><div class="act"><button class="knop vol" data-a="weer">Nog een ronde</button><button class="knop" data-a="klaar">Terug naar ${klaarnaam(S)}</button></div>`}
 const kop=`<p class="dim">${EXN[S.vorm]} · ${S.i+1} van ${n}</p>`,volg=`<button class="knop vol" data-a="volg">${S.i+1<n?'Volgende vraag':'Bekijk je score'}</button>`;
 if(!kies){const goed=v.r.filter((y,i)=>x.r?.[i]===y.ja).length;
  return kop+`<h2>Mag je passen?</h2>${x.klaar?`<p><b>${goed} van de 4 goed.</b> ${kl(v.t)}.</p>`:'<p>Partner deed het laatste bod en rechts past. Je hebt een minimum.</p>'}
  ${v.r.map((y,i)=>{const g=x.r?.[i],kn=(w,t)=>`<button class="knop${x.klaar?(y.ja===w?' ok':g===w?' mis':''):g===w?' vol':''}" data-a="expja" data-k="${i}" data-n="${w}" aria-pressed="${g===w}"${x.klaar?' disabled':''}>${t}</button>`;
   return `<section class="kern magpas" aria-label="${esc(toon(y.k))}">${reeks(y.k,'')}<div class="janee">${kn(1,'Ja')}${kn(0,'Nee')}</div>${x.klaar?`<p><b>${g===y.ja?'✓ Goed.':'✗ Niet goed.'} ${y.ja?'Je mag passen.':'Je mag niet passen.'}</b> ${afspr(y.p,1)}</p><div><button class="link" data-a="ga" data-k="${esc(y.p)}">Naar de afspraak</button></div>`:''}</section>`}).join('')}
  <div class="act">${x.klaar?volg+meldknop('e:'+v.id):`<button class="knop vol" data-a="expkijk"${v.r.some((_,i)=>x.r?.[i]==null)?' disabled':''}>Kijk na</button>`}${stop}</div>`}
 return kop+`<h2>Wat bied je?</h2>${situatie(v)}${handje(v.h)}<div class="keus">${v.o.map((b,i)=>`<button class="bid ${x.bod?(b===v.bod?'goed':b===x.bod?'fout':''):''}" data-a="expbod" data-k="${i}"${x.bod?' disabled':''}>${kl(b)}</button>`).join('')}</div>
 ${x.bod?`<h3 id="exprede">${x.bod===v.bod?'✓ Goed':'✗ Het biedboek biedt'}: ${kl(v.bod)}. Waarom ${v.v==='pas'?'pas je niet':'bied je geen '+kl(v.v)}?</h3><div class="redenen">${v.rs.map((r,i)=>`<button class="knop${x.rede?(r===v.goed?' ok':r===x.rede?' mis':''):''}" data-a="exprede" data-k="${i}"${x.rede?' disabled':''}>${x.rede?(r===v.goed?'✓ ':r===x.rede?'✗ ':''):''}${kl(r)}</button>`).join('')}</div>`:''}
 ${x.rede?`<div class="uit" id="expuit"><b>${x.rede===v.goed?'De reden klopt.':'De reden is een andere.'}</b> ${kl(v.goed)}\n\n<b>Waarom wel ${kl(v.bod)}?</b> ${kl(v.waarom)}\n\n<b>Onze afspraken.</b>\n${afspr(v.pb)}\n${afspr(v.pv)}</div>`:''}<div class="act">${x.rede?volg+`<button class="knop" data-a="ga" data-k="${esc(v.pb)}">Naar de afspraak</button>`+meldknop('e:'+v.id):''}${stop}</div>`}
const expmeld=S=>{const v=S.l[S.i],x=S.a[S.i]||{};return S.vorm==='kies'?['Expert, Kies en verklaar','Biedverloop: '+(v.na?toon(v.na):'nog niet geboden'),'Hand: '+handtekst(v.h),'Mijn antwoord: '+x.bod+', want: '+x.rede,'Volgens het biedboek: '+v.bod+', want: '+v.goed,'Code: '+v.id]:['Expert, Mag je passen?',...v.r.map((y,i)=>`${toon(y.k)}: ${y.ja?'ja':'nee'}, mijn antwoord ${x.r?.[i]?'ja':'nee'}`),'Code: '+v.id]};

// Melden dat iets niet klopt, via een formulier bij Jotform. De knop opent het formulier, met de plek al ingevuld. De melding zelf typt en verstuurt de gebruiker daar.
// Nagekeken meldingen staan in meldingen.json en zijn voor iedereen te zien bij Open punten. Alleen de beheerder past ze aan.
// Sleutel: a:biedverloop, c:onderwerp, h:voorbeeldhand, v:oefenvraag, p:hele bieding.
const handtekst=h=>h.map((s,i)=>'♠♥♦♣'[i]+' '+(s?s.replace(/T/g,'10'):'–')).join('  ');
const regels=r=>r?`Er staat: ${(r.pt?r.pt+(/[\d+]$/.test(r.pt)&&gr(sl(r))!==G[2]?' pt. ':' '):'')+(r.tekst||'geen omschrijving')}`:'';
const vraagtekst=(v,a)=>[v.kop?'Vraag: '+v.kop:'',v.tekst||(v.na?'Biedverloop: '+toon(v.na):v.kop?'':'Biedverloop: nog niet geboden'),v.h?'Hand: '+handtekst(v.h):'',a?'Mijn antwoord: '+a:'','Volgens het biedboek: '+[].concat(v.bod).join(' of '),v.waarom?'Uitleg: '+v.waarom:'','Code: '+code(vkey(v),5)];
function meldplek(m){const s=m[0],k=m.slice(2),S=sessie;
 if(s==='a')return['Afspraak: '+toon(k),regels(op.get(k))];
 if(s==='c'){const c=C.find(c=>c.id===k);return['Onderwerp: '+c?.naam,'Onderdeel: '+['Afspraak','Voorbeelden','Oefenen'][cd]]}
 if(s==='h'){const c=C.find(c=>c.id===conv),v=c&&vbs(c).find(v=>vkey(v)===k);return v?['Voorbeeldhand bij: '+c.naam,...vraagtekst(v)]:[]}
 if(s==='e')return expmeld(S);
 if(s==='v')return['Oefenvraag',...vraagtekst(S.l[S.i],S.keus)];
 const d=S.d,t=S.na?S.na.split(' > '):[];
 return['Hele bieding met partner','Geboden: '+(toon(S.na)||'niets')+(t.length?` (${d.jij?'partner':'ik'} begon)`:''),'Volgens het biedboek: '+toon(d.l),...['Ik','Links','Partner','Rechts'].map((n,i)=>n+': '+handtekst(d.h[i])),d.kw?'Wij zijn kwetsbaar.':'Wij zijn niet kwetsbaar.','Code: '+pcode(d)]}
const meldwaar=k=>['Naam: '+bijnaam,...meldplek(k),'Gemeld vanuit: '+(window.BIEDWEB?'web-app':'Claude-versie')].filter(Boolean).join('\n');
const FORM='https://form.jotform.com/263601322679054',meldlink=k=>FORM+'?q4_textarea2='+encodeURIComponent(meldwaar(k));
const meldknop=k=>`<a class="knop" data-a="fout" data-k="${esc(k)}" href="${esc(meldlink(k))}" target="_blank" rel="noopener">Klopt er iets niet?</a>`;
let MEL=[];
const meldopen=()=>MEL.filter(m=>!m.besluit);
const meldkaart=m=>`<article class="uit punt"><span class="lb open">Gemeld op ${dag2(m.datum)}</span><h3 style="margin-top:8px">${kl(m.waar)}</h3><p>${kl(m.tekst)}</p>${m.bij?`<details><summary>Meer gegevens</summary><p class="lees">${kl(m.bij)}</p></details>`:''}${m.besluit?`<p><b>Besluit.</b> ${kl(m.besluit)}</p>`:''}${op.has(m.k)?`<div class="act"><button class="knop" data-a="ga" data-k="${esc(m.k)}">Naar het biedverloop</button></div>`:C.some(c=>c.id===m.c)?`<div class="act"><button class="knop" data-a="conv" data-k="${esc(m.c)}">Naar het onderwerp</button></div>`:''}</article>`;
const meldhier=k=>(l=>l.length?`<div class="punten"><b>${l.length===1?'Hierover is een melding':'Hierover zijn '+l.length+' meldingen'}</b>${l.map(m=>`<p>${kl(m.tekst)}</p>`).join('')}<button data-a="tab" data-k="3">Bekijk bij Open punten ›</button></div>`:'')(meldopen().filter(m=>m.k===k));

// Vergelijken via een link: versie.bijnaam.vragen.antwoorden[.bijnaam.antwoorden].e, alles achter het hekje, dus niets gaat naar een server.
// Een vraag is een code van 5 tekens uit vkey, een antwoord een code van 2 tekens uit de tekst van de keuze.
const WEBAPP='https://robecons.github.io/Biedboek-/',PDF='biedsysteem.pdf',WORD='biedsysteem.docx',ORIGINEEL='biedsysteem-origineel.docx',KAARTPDF='systeemkaart.pdf',KAARTWORD='systeemkaart.docx',B64='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_',MAXDEEL=60;
const code=(t,n)=>{let x=2166136261;for(let i=0;i<t.length;i++)x=Math.imul(x^t.charCodeAt(i),16777619)>>>0;x=(x^x>>>15)>>>0;let u='';for(;n--;x=Math.floor(x/64))u+=B64[x%64];return u};
const tekst64=t=>btoa(String.fromCharCode(...new TextEncoder().encode(t))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=/g,''),van64=t=>new TextDecoder().decode(Uint8Array.from(atob(t.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0)));
const naamnet=t=>String(t||'').replace(/\s+/g,' ').trim().slice(0,20);
let bijnaam='',plak='',linkin='';try{bijnaam=naamnet(localStorage.getItem(ls('biedboek-bijnaam')))}catch{}
// Eén naam per toestel, gevraagd bij het eerste gebruik. Hij gaat mee met een melding en een gedeelde link en staat verder alleen op het toestel.
let naamvraag=false;
const naamscherm=()=>`<form class="uit" id="naamf"><h2 style="margin-top:0">${bijnaam?'Wijzig je naam':'Hoe heet je?'}</h2><label for="naam">Je naam</label><input id="naam" maxlength="20" autocomplete="given-name" value="${esc(bijnaam)}"><p class="dim">Je naam blijft op dit apparaat. Hij gaat alleen mee als je zelf een melding verstuurt of een link met oefeningen deelt.</p><div class="act"><button class="knop vol">${bijnaam?'Bewaar':'Verder'}</button>${bijnaam?'<button type="button" class="knop" data-a="naamstop">Annuleer</button>':''}</div></form>`;
function naambewaar(){const n=naamnet($('naam').value);if(!n){meld('Vul eerst je naam in.');$('naam').focus();return}
 if(TG?.vanpartner(n)){meld('Zo heet je partner al. Kies een andere naam.');$('naam').focus();return}
 bijnaam=n;naamvraag=false;if(sessie)sessie.link='';try{localStorage.setItem(ls('biedboek-bijnaam'),n)}catch{}naamklaar()}
const naamklaar=()=>{if(PAD[hier]?.naam&&hier)return naar(hier-1);naamvraag=false;teken();scrollTo(0,0)};
const maaklink=(l,p)=>(window.BIEDWEB&&/^http/.test(location.protocol)?location.origin+location.pathname.replace(/index\.html$/,''):WEBAPP)+'#v='+['1',tekst64(p[0].naam),l.map(v=>code(vkey(v),5)).join(''),p[0].a.map(x=>code(x,2)).join(''),...p.slice(1).flatMap(x=>[tekst64(x.naam),x.a.map(y=>code(y,2)).join('')]),'e'].join('.');
function leeslink(t){const m=String(t).match(/#v=1\.([\w-]*)\.((?:[\w-]{5})+)\.((?:[\w-]{2})+)(?:\.([\w-]*)\.((?:[\w-]{2})+))?\.e/);if(!m||!VR)return null;
 try{const ids=m[2].match(/.{5}/g),p=[[m[1],m[3]],...(m[5]?[[m[4],m[5]]]:[])].map(([n,a],i)=>({naam:naamnet(van64(n))||'Speler '+(i+1),a:a.match(/../g)}));
  if(ids.length>MAXDEEL||p.some(x=>x.a.length!==ids.length))return null;
  const N=BU?.neutraal,bank=new Map();for(const[c,l]of Object.entries(VR))for(const v of l){const k=code(vkey(v),5);if(!bank.has(k))bank.set(k,{...v,c:c[0]==='_'?'':c,...(N?.kop[v.kop]?{kop:N.kop[v.kop]}:{}),...(N?.bij[v.bij]?{bij:N.bij[v.bij]}:{})})}
  const l=[],q=p.map(x=>({naam:x.naam,a:[]}));let mis=0;
  ids.forEach((d,i)=>{const v=bank.get(d),a=v&&p.map(x=>v.o.find(o=>code(o,2)===x.a[i]));if(!v||a.some(x=>!x)||!v.kop&&vfout(v)){mis++;return}l.push(v);a.forEach((x,j)=>q[j].a.push(x))});
  return{l,p:q,mis}}catch{return null}}
function openlink(t){const d=leeslink(t);if(!d)return meld('Deze link is niet compleet. Vraag om een nieuwe.');if(!d.l.length)return meld('De handen uit deze link staan niet meer in jouw biedboek.');
 sessie={soort:d.p.length>1?'verg':'uitn',k:'',i:0,goed:0,keus:'',n:10,l:d.l,p:d.p,mis:d.mis};conv='';form=null;vf=null;plak='';tab=T[2];teken();scrollTo(0,0)}
function uithash(){if(location.hash.startsWith('#v=')){linkin=location.hash;try{history.replaceState(history.state,'',location.pathname+location.search)}catch{}}}
// Een knop in de Claude-versie opent de web-app met #boek, #kaart of #origineel erachter: die geeft dan meteen het bestand
const uitkaart=()=>{const m=location.hash.match(/^#(boek|kaart|origineel)(?:=(pdf|word))?/);if(!m)return;try{history.replaceState(history.state,'',location.pathname+location.search)}catch{}tab=T[0];conv='';q='';form=null;vf=null;teken();scrollTo(0,0);
 if(window.BIEDWEB&&m[2]){const a=document.createElement('a');a.href={boek:'biedsysteem.',kaart:'systeemkaart.',origineel:'biedsysteem-origineel.'}[m[1]]+(m[2]==='pdf'?'pdf':'docx');document.body.append(a);a.click();a.remove()}};
const linkopen=()=>{if(linkin&&VR){const t=linkin;linkin='';openlink(t)}};
const goedbod=(v,x)=>[].concat(v.bod).includes(x);
const mistekst=n=>n?`<p class="dim">${n===1?'Eén hand is':n+' handen zijn'} weggelaten, omdat de afspraak in jouw biedboek anders is of de vraag niet meer bestaat.</p>`:'';
function vergelijk(l,p){const kaartje=(v,i)=>`<div class="uit vb">${v.kop?`<b>${kl(v.kop)}</b>`:''}${situatie(v)}${v.h?handje(v.h,'klein'):''}<dl class="feiten">${p.map(x=>`<div><dt>${esc(x.naam)}</dt><dd><b>${kl(x.a[i])}</b> ${goedbod(v,x.a[i])?'✓ goed':'✗ anders dan het biedboek'}</dd></div>`).join('')}<div><dt>Biedboek</dt><dd><b>${kl([].concat(v.bod).join(' of '))}</b>. ${kl(v.waarom)}</dd></div></dl>${v.c?`<button class="knop" data-a="conv" data-k="${v.c}">Naar de uitleg</button>`:''}</div>`;
 const eens=l.map((v,i)=>p.every(x=>x.a[i]===p[0].a[i])),A=l.map((v,i)=>eens[i]?'':kaartje(v,i)).filter(Boolean),E=l.map((v,i)=>eens[i]?kaartje(v,i):'').filter(Boolean);
 return `<div class="tel">${p.map(x=>`<div><b>${x.a.filter((a,i)=>goedbod(l[i],a)).length} van ${l.length}</b>${esc(x.naam)} goed</div>`).join('')}<div><b>${E.length} van ${l.length}</b>hetzelfde geboden</div></div>
 ${A.length?`<h3>Hier boden jullie verschillend (${A.length})</h3><div class="vbs">${A.join('')}</div>`:'<p>Jullie boden overal hetzelfde.</p>'}${E.length?`<details><summary>Hier boden jullie hetzelfde (${E.length})</summary><div class="vbs">${E.join('')}</div></details>`:''}`}
const deelbaar=S=>S.l.map((v,i)=>[v,S.a?.[i]]).filter(([v,a])=>a&&!v.eigen);
function deelblok(S){const n=deelbaar(S).length;if(!VR||!n||n>MAXDEEL)return'';
 return `<div class="punten"><b>${S.tegen?'Stuur de vergelijking terug':'Deel deze ronde met je partner'}</b><p>${S.tegen?`Dan ziet ${esc(S.tegen.naam)} ook wat jij bood.`:`Je partner krijgt ${n===1?'dezelfde hand':`dezelfde ${n} handen`} en ziet pas na afloop wat jij bood. Zo kun je vergelijken.`}${n<S.l.length?' Je eigen voorbeeldhanden gaan niet mee.':''}</p><p>In de link staat jouw naam: <b>${esc(bijnaam)}</b>. <button class="link" data-a="naam">Wijzig</button></p><div class="act"><button class="vol" data-a="deel">${S.tegen?'Stuur terug':'Deel deze handen'}</button></div>${S.link?`<label for="deellink">Of kopieer de link zelf</label><input id="deellink" readonly value="${esc(S.link)}">`:''}</div>`}
async function deel(S){const n=bijnaam,d=deelbaar(S),l=d.map(x=>x[0]),ik={naam:n,a:d.map(x=>x[1])};S.link=maaklink(l,S.tegen?[S.tegen,ik]:[ik]);teken();
 const t=S.tegen?'Zo hebben wij geboden:':`Wat bied jij met deze ${l.length===1?'hand':l.length+' handen'}?`;
 if(window.BIEDWEB&&navigator.share)try{await navigator.share({text:t+'\n'+S.link});return}catch(e){if(e.name==='AbortError')return}
 try{await navigator.clipboard.writeText(t+'\n'+S.link);meld('De link is gekopieerd. Plak hem in een bericht aan je partner.')}catch{$('deellink')?.select();meld('Kopieer de link hieronder en stuur hem naar je partner.')}}
const plakblok=()=>`<details class="keuze"><summary>Link van je partner gekregen?</summary><p class="dim">Tik op de link in het bericht, of plak hem hier.</p><form id="plakf"><label for="plak">Link van je partner</label><input id="plak" class="veld" autocomplete="off" value="${esc(plak)}"><div class="act"><button class="knop">Open de link</button></div></form></details>`;
function deelscherm(S){const terug=`<button class="knop" data-a="klaar">Terug naar ${klaarnaam(S)}</button>`;
 return S.soort==='uitn'?`<h2>${esc(S.p[0].naam)} wil met je vergelijken</h2><p>Je krijgt ${S.l.length===1?'dezelfde hand':`dezelfde ${S.l.length} handen`}. Na afloop zie je per hand wat jullie allebei boden.</p>${mistekst(S.mis)}<div class="act"><button class="knop vol" data-a="speelmee">Start</button>${terug}</div>`
 :`<h2>${esc(S.p[0].naam)} en ${esc(S.p[1].naam)}</h2>${mistekst(S.mis)}${vergelijk(S.l,S.p)}<div class="act">${terug}</div>`}

// Hele bieding met partner. De app deelt zelf (regels.js, gemaakt door regels.py) en houdt alleen spellen die het biedboek kan uitbieden.
// Is een afspraak sinds het bouwen veranderd, dan klopt de code in merk niet meer en komt die afspraak niet in de spellen voor.
const RG=window.REGELS;
// Bij hun opening staat een afspraak soms bij een omschrijving, zoals "zonder sprong"; RG.als wijst per echt bod naar de goede plek
const afs=k=>op.get(RG.als[k]||k);
const klopt=k=>{const r=afs(k),m=RG.merk[k];return m?!!r&&!r.vraag&&!r.voorstel&&code(`${r.pt}|${r.tekst}|${r.verd||''}`,3)===m:!r||r.bod==='pas'};
const pcode=d=>code(d.jij+'|'+d.kw+'|'+d.h.map(x=>x.join('.')).join('|'),6);
const stappen=k=>{const p=k.split(' > ');return p.map((_,i)=>p.slice(0,i+1).join(' > '))};
const uitslag=()=>{try{const u=JSON.parse(localStorage.getItem(ls('biedboek-gespeeld')));if(u)return u;const o=Object.values(JSON.parse(localStorage.getItem(ls('biedboek-partijen'))||'{}'));return{n:o.length,goed:o.filter(x=>x===1).length}}catch{return{n:0,goed:0}}};
let spel={wat:'',n:10};try{spel={...spel,...JSON.parse(localStorage.getItem('biedboek-spel')||'{}')}}catch{}
// Onderwerpen bij een keuze: '' is willekeurig, 't:sa' een thema, 'c:stayman' een conventie. Per onderwerp de biedingen die erbij horen
const SPW={'':'Helemaal willekeurig',w:'Wij openen',z:ZT};
const spelsoort=w=>{const g={};for(const[k,l]of Object.entries(RG.plek))for(const[t,o,c]of l){const id=w==='t:'+t?`t:${t}/${o}`:c&&w==='c:'+c?w:'';if(id)(g[id]??=[]).push(k)}return g};
const spelnaam=w=>SPW[w]||(w[0]==='t'?BU?.bundels.find(b=>'t:'+b.id===w)?.titel:C.find(c=>'c:'+c.id===w)?.naam)||'';
// Deelt per afspraak in het onderwerp. Vier op de vijf spellen: een bieding waarin die afspraak echt gebruikt wordt. Verder in de bieding heeft voorrang, en wat deze serie al langskwam niet.
// Houdt het biedboek daar op, dan stopt het spel daar. lastig onthoudt wat niet te delen is, zodat de app daar niet steeds op wacht.
const lastig=new Map(),mislukt=k=>lastig.set(k,(lastig.get(k)||0)+1);
function deelspel(w,al){const m=new Map(),ok=k=>{if(!m.has(k))m.set(k,klopt(k));return m.get(k)};if(w in SPW)return RG.deel(ok,()=>true,false,4000,w==='w'||!w&&Math.random()<.67?['']:RG.Z);
 const rest=[];
 for(const[id,ks]of schud(Object.entries(spelsoort(w)))){const s=new Set(ks),voor=new Set(ks.flatMap(stappen)),raak=l=>stappen(l).some(k=>s.has(k)),start_=k=>zijopen(k)?k.split(' > ')[0]:'',Z=[...new Set(ks.map(start_))].filter(z=>!z||RG.Z.includes(z));
  const vrij=()=>{let d=null;if(lastig.has(id))return d;for(let i=0;i<4;i++){const x=RG.deel(k=>ok(k)&&(voor.has(k)||raak(k)),raak,RG.stop.includes(id),1500,Z);if(!x)break;d=x;if(!al.includes(x.l))break}if(!d)mislukt(id);return d};
  // Biedt alleen partner volgens de afspraak, dan draait de tafel een halve slag en ben jij aan zet
  const eigen_=l=>stappen(l).slice(zijopen(l)?1:0),aanzet=d=>eigen_(d.l).some((k,i)=>i%2===d.jij&&s.has(k)&&!/pas$/.test(k))?d:{...d,jij:1-d.jij,h:[d.h[2],d.h[3],d.h[0],d.h[1]]};
  const echt=alles=>{const conv=k=>RG.plek[k].find(x=>w[0]==='c'?x[2]===w.slice(2):`t:${x[0]}/${x[1]}`===id)?.[2],diep=k=>stappen(k).filter(x=>s.has(x)).length;
   const doel=ks.filter(k=>Z.includes(start_(k))&&gebruikt(conv(k),k)&&(alles||!(lastig.get(k)>1)&&!al.slice(-9).some(l=>stappen(l).includes(k)))).map(k=>[k,Math.random()**(1/diep(k)**2)]).sort((a,b)=>b[1]-a[1]);
   for(const[k]of doel.slice(0,6)){const x=RG.deel(l=>ok(l)&&(l===k||k.startsWith(l+' > ')||l.startsWith(k+' > ')),l=>stappen(l).includes(k)&&eigen_(l).length>1,true,alles?500:200,[start_(k)]);if(x)return aanzet(x);mislukt(k)}return null};
  const d=Math.random()<.8?echt()||vrij():vrij()||echt();if(d)return d;rest.push(echt)}
 for(const f of rest){const d=f(true);if(d)return d}
 return null}
function partijblok(){if(!RG)return'';const u=uitslag(),opt=(k,n)=>`<option value="${k}"${spel.wat===k?' selected':''}>${esc(n)}</option>`,kan=w=>Object.keys(spelsoort(w)).length;
 return `<p class="dim">De app deelt steeds nieuwe spellen. Je ziet alleen je eigen hand. Jij biedt, partner biedt terug, tot de bieding klaar is. Daarna zie je alle handen.${beperkt()?` De app zoekt spellen waarin de moeilijkste afspraak op een aangevinkt niveau ligt. Vindt hij er geen, dan krijg je een ander spel.`:''}</p>
 ${nivs().join('')==='3'?'<p>Op niveau Expert zijn er bijna geen hele spellen. Is er geen te vinden, dan krijg je een spel van een ander niveau.</p>':''}<form class="spelkeus" id="spelform"><div><label for="spelwat">Welke spellen?</label><select class="veld" id="spelwat">${Object.entries(SPW).map(x=>opt(...x)).join('')}<optgroup label="Per thema">${(BU?.bundels||[]).filter(b=>kan('t:'+b.id)).map(b=>opt('t:'+b.id,b.titel)).join('')}</optgroup><optgroup label="Per conventie">${C.filter(c=>kan('c:'+c.id)).map(c=>opt('c:'+c.id,c.naam)).join('')}</optgroup></select></div>
 <div><label for="spelaantal">Hoeveel spellen?</label><input class="veld" id="spelaantal" type="number" inputmode="numeric" min="1" max="100" required value="${spel.n}"></div><button class="knop vol">Start</button></form>
 <p class="dim">De tegenstanders passen, of zij openen en passen daarna. Onderwerpen waarbij wij openen en zij tussenbieden, staan er niet bij. Je krijgt alleen spellen waarvoor het biedboek afspraken heeft.</p>${u.n?`<p class="dim">${u.n} ${u.n===1?'spel':'spellen'} gespeeld, ${u.goed} helemaal volgens het biedboek.</p>`:''}`}
function startspel(){const w=document.getElementById('spelwat').value,n=Math.min(100,Math.max(1,Math.round(+document.getElementById('spelaantal').value)||10));spel={wat:w,n};try{localStorage.setItem('biedboek-spel',JSON.stringify(spel))}catch{}serie(w,n)}
function serie(w,n){const S={soort:'partij',k:'',i:0,l:[0],wat:w,n,nr:0,uit:[]};if(!volgend(S))return;sessie=S;tab=T[2];teken();scrollTo(0,0)}
// Elk spel van een serie blijft bewaard, zodat je met Terug ook een vorig spel kunt bekijken
const berg=S=>{if(S.nr)(S.sp??=[])[S.nr]={d:S.d,na:S.na,log:S.log,mis:S.mis,af:S.af}},spelnaar=(S,{nr,eind})=>{berg(S);S.eind=eind;if(nr!==S.nr)Object.assign(S,S.sp[nr],{nr})};
// Een spel dat niet volgens het biedboek ging, komt na het wachten in een volgende serie van dezelfde soort terug, met dezelfde handen. Hooguit foutmax per serie, en alleen als de afspraken nog vaststaan.
function foutspel(S){if(!S.nr){const l=lijst_('biedboek-foutspel',20),W=wachtend(),x=l.filter(y=>y?.w===S.wat&&y.d?.h?.length===4&&stappen(y.d.l).every(k=>k===y.d.z||klopt(k))&&spelpast(y.d)&&!W.has('p:'+pcode(y.d))).slice(-Math.floor(S.n*.4+Math.random())||99);S.fout=x.map(y=>y.d);lijstzet('biedboek-foutspel',l.filter(y=>!x.includes(y)));S.plek=schud([...Array(S.n).keys()]).slice(0,x.length)}
 return S.plek?.includes(S.nr)?S.fout.pop():null}
// Bij hele biedingen telt de moeilijkste afspraak in het spel. Lukt het na een paar keer delen niet, dan is het een spel van een ander niveau; dat staat erbij.
const spelpast=d=>!beperkt()||nivs().includes(Math.max(1,...stappen(d.l).map(k=>afspraakniveau().get(k)||1)));
const nivspel=(w,al)=>{let d=deelspel(w,al);for(let i=0;d&&i<10&&!spelpast(d);i++)d=deelspel(w,al)||d;return d};
function volgend(S){berg(S);if(S.sp?.[S.nr+1]){spelnaar(S,{nr:S.nr+1,eind:false});return true}if(S.nr>=S.n){S.eind=true;niveaucheck(S);return true}const d=foutspel(S)||nivspel(S.wat,S.uit.map(x=>x.l));if(!d){meld('Hier zijn nu geen spellen voor te maken.');return false}
 Object.assign(S,{d,nr:S.nr+1,na:d.jij?plus(d.z,RG.bod(d.z,RG.hand(d.h[2]),d.kw)[0]):d.z,log:[],mis:[],af:''});return true}
const plus=(na,b)=>(na?na+' > ':'')+b;
const boekbod=(S,na,i)=>{const w=RG.bod(na,RG.hand(S.d.h[i]),S.d.kw);return w&&klopt(plus(na,w[0]))?{bod:w[0],waarom:w[1]}:null};
function bied(S,b){if(S.af)return;const d=S.d,k=plus(S.na,b),w=boekbod(S,S.na,0);
 if(b!=='pas'&&!afs(k)&&w?.bod!==b){if(!S.mis.some(m=>m.na===S.na&&m.b===b))S.mis.push({na:S.na,b});meld(`Voor ${b} staat hier geen afspraak in het biedboek. Kies een ander bod.`);return}
 S.log.push({na:S.na,b,w});S.na=k;
 if(b==='pas')S.af=d.z&&S.log.length===1&&S.log[0].na===d.z?'stil':'klaar';else{const p=boekbod(S,k,2)?.bod;if(!p)S.af='stil';else{S.na=plus(k,p);if(p==='pas')S.af='klaar';else if(S.na===d.l)S.af='stil'}}
 if(S.af){const g=S.log.every(x=>x.w?.bod===x.b)&&!S.mis.length,u=uitslag();S.uit.push({l:d.l,na:S.na,g});S.log.forEach((x,i)=>i===S.log.length-1?wachtbij('p:'+pcode(d),g):x.w&&wachtbij());if(!g)lijstzet('biedboek-foutspel',[...lijst_('biedboek-foutspel',19),{w:S.wat,d}]);pzet(S);try{localStorage.setItem(ls('biedboek-gespeeld'),JSON.stringify({n:u.n+1,goed:u.goed+g}))}catch{}}
 teken();if(S.af)scrollTo(0,0)}
function biedbak(na){const h=Math.max(0,...na.split(' > ').map(b=>/^\(?[1-7]/.test(b)?rang(b):0)),rij=n=>['♣','♦','♥','♠','SA'].map(s=>n+s).map(b=>rang(b)>h?`<button class="bid" data-a="bied" data-k="${b}">${kl(b)}</button>`:'<span></span>').join('');
 const v=[1,2,3,4,5,6,7].filter(n=>n*5+4>h),laag=v.filter(n=>n<5),hoog=v.filter(n=>n>4);
 return `<div class="bak">${laag.map(rij).join('')}</div>${laag.length?`<details class="hoger"><summary>Hoger bieden</summary><div class="bak">${hoog.map(rij).join('')}</div></details>`:`<div class="bak">${hoog.map(rij).join('')}</div>`}<div class="pasrij">${zijopen(na)&&!na.includes(' > ')?'<button class="bid pasbod" data-a="bied" data-k="dbl">doublet</button>':''}<button class="bid pasbod" data-a="bied" data-k="pas">pas</button></div>`}
function serieklaar(S){const g=S.uit.filter(x=>x.g).length;return `<h2>${g} van de ${S.n} ${S.n===1?'spel':'spellen'} volgens het biedboek</h2><p class="dim">${esc(spelnaam(S.wat))}</p>${niveaumelding(S)}<div class="act"><button class="knop vol" data-a="nogeens">Nog ${S.n} ${S.n===1?'spel':'spellen'}</button><button class="knop" data-a="klaar">Terug naar ${klaarnaam(S)}</button></div>
 ${S.uit.map((x,i)=>`<div class="uit stapje"><p><b>${x.g?'✓':'✗'} Spel ${i+1}</b><br>${kl(toon(x.na))}</p>${x.g||x.na===x.l?'':`<p class="dim">Volgens het biedboek: ${kl(toon(x.l))}</p>`}</div>`).join('')}`}
function partijscherm(S){if(S.eind)return serieklaar(S);const d=S.d,tel_=S.n>1?`<p class="dim">Spel ${S.nr} van ${S.n}</p>`:'',stop=`<button class="knop" data-a="klaar">${stopnaam(S)}</button>`,kw=`Jullie zijn ${d.kw?'':'niet '}kwetsbaar.`;
 if(!S.af)return `${tel_}<h2>Wat bied je?</h2><p class="dim">${kw}</p>${S.na?gang(S.na):'<p>Er is nog niet geboden. Jij mag openen.</p>'}${handje(d.h[0])}${biedbak(S.na)}<div class="act">${stop}</div>`;
 const t=S.na.split(' > '),oz=d.z?1:0,wie=i=>i<oz?'zij':(i-oz)%2===d.jij?'jij':'partner',e=t.slice(oz).filter(b=>!/^(pas|dbl)$/.test(b)).at(-1),goed=S.log.filter(x=>x.w?.bod===x.b).length,tel=S.log.filter(x=>x.w).length,recht=S.na===d.l;
 const soort=e?.slice(1),zelf=t.findIndex((b,i)=>i>=oz&&b.slice(1)===soort),P=d.h.map(pnt);
 const eind=e?`Het contract is ${kl(e)}, gespeeld door ${wie(zelf)==='jij'?'jou':'partner'}`:oz?`Het contract is ${kl(d.z.slice(1,-1).split(' ')[0])}${t.includes('dbl')?' gedoubleerd':''}, gespeeld door de tegenpartij`:'Er is niet geboden';
 const nm=[...new Set(stappen(S.na).flatMap(k=>(RG.plek[k]||[]).map(x=>x[2])))].map(i=>i&&C.find(c=>c.id===i)?.naam).filter(Boolean);
 const rijen=t.map((b,i)=>{const k=t.slice(0,i+1).join(' > '),r=afs(k),uit=r?(r.pt?r.pt+(/[\d+]$/.test(r.pt)?' pt. ':'. '):'')+r.tekst:b==='pas'&&S.af==='klaar'?'Einde van de bieding.':'',x=S.log.find(x=>x.na===t.slice(0,i).join(' > ')&&wie(i)==='jij');
  return `<div class="uit stapje"><div class="kernkop">${kaart(b)}<div><small class="dim">${wie(i)}</small>${x?(x.w?x.w.bod===b?`<p><b>✓ Volgens het biedboek.</b> ${kl(x.w.waarom)}</p>`:`<p><b>✗ Het biedboek biedt ${kl(x.w.bod)}.</b> ${kl(x.w.waarom)}</p>${uit?`<p class="dim">Jouw bod betekent: ${kl(uit)}</p>`:''}`:`<p><b>Geen vaste afspraak</b> voor jouw hand op dit moment. Dit bod telt niet mee.</p>${uit?`<p class="dim">Jouw bod betekent: ${kl(uit)}</p>`:''}`):`<p>${kl(uit)}</p>`}${x?S.mis.filter(m=>m.na===x.na).map(m=>`<p class="dim">Je probeerde ook ${kl(m.b)}. Daar is hier geen afspraak voor.</p>`).join(''):''}${r?`<button class="link" data-a="ga" data-k="${esc(sl(r))}">Naar de afspraak</button>`:''}</div></div></div>`}).join('');
 const vak=(n,i)=>`<div class="plek"><b>${n}</b> <span class="dim">${P[i]} pt.</span>${handje(d.h[i],'klein',false)}</div>`;
 return `${tel_}<h2>${S.af==='stil'?'Hier stopt het biedboek':eind}</h2><p>${S.af==='stil'?`Na ${kl(toon(S.na))} is er geen vaste afspraak meer voor de volgende hand. ${recht&&S.log.every(x=>x.w?.bod===x.b)&&!S.mis.length?'Tot hier ging alles volgens het biedboek.':''}`:recht&&goed===S.log.length&&!S.mis.length?'De hele bieding ging volgens het biedboek.':`${goed} van je ${tel} ${tel===1?'bod':'biedingen'} volgens het biedboek.`}</p>
 ${t[0]?gang(S.na,wie(t.length-1)==='partner'?'partner':'jij'):''}${recht?'':`<div class="punten"><b>Zo gaat het volgens het biedboek</b><p>${kl(toon(d.l))}</p></div>`}<div class="act"><button class="knop vol" data-a="partij">${S.nr<S.n?'Volgend spel':'Naar de uitslag'}</button>${meldknop('p:'+pcode(d))}${stop}</div>
 <h3>Alle handen</h3><p class="dim">${kw} Samen hebben jullie ${P[0]+P[2]} punten.</p>${nm.length?`<p class="dim">Conventie in dit spel: ${kl(nm.join(', '))}.</p>`:''}<div class="tafel">${vak('Partner',2)}${vak('Links',1)}${vak('Rechts',3)}${vak('Jij',0)}</div>
 <h3>Bod voor bod</h3>${rijen}`}

// Niveau per soort vraag (s in bundels.json): 1 Basis, 2 Gevorderd, 3 Expert. Eén indeling voor beide partners. Alleen persoon 1 past aan; de app verschuift niets zelf (wens van de gebruiker, 28 december 2026).
// biedboek-indeling: de keuzes van persoon 1, per soort [niveau, seconde]; niveau 0 is teruggezet naar de indeling uit soorten.py.
// Beheerst is geen moeilijkheid maar iemands eigen voortgang. biedboek-beheerst: per soort [1 of 0, seconde], voor ieder apart. Een 4 in de indeling is van vóór deze scheiding en telt als Beheerst van persoon 1.
const INDK='biedboek-indeling',BEHK='biedboek-beheerst';
const ruw=k=>{try{return localStorage.getItem(ls(k))||'{}'}catch{return'{}'}},ruwo=k=>{try{return JSON.parse(ruw(k))||{}}catch{return{}}};
let SI=null;const sindex=()=>{if(SI)return SI;SI={l:[],id:new Map(),v:new Map()};for(const b of BU?.bundels||[])for(const o of b.ow)if(o.s){const L=o.s.map(([id,naam,n,nu,vb])=>({id,naam,n,nu,vb,o,tid:b.id,k:[]}));for(const x of L){SI.l.push(x);SI.id.set(x.id,x)}o.v.forEach((k,i)=>{const x=L[parseInt(o.sv[i],36)];if(x){x.k.push(k);(SI.v.get(k)||SI.v.set(k,[]).get(k)).push(x)}})}return SI};
let SM=null,BM=null;const indnieuw=()=>{SM=BM=TV=AL=null},indkeus=x=>{const c=(SM??=ruwo(INDK))[x.id]?.[0]||0;return c===4?0:c},indniv=x=>indkeus(x)||x.nu;
const beheerst=x=>!!((BM??=ruwo(BEHK))[x.id]?.[0]??(TG?.ik===1&&(SM??=ruwo(INDK))[x.id]?.[0]===4));
// Het niveau van een vraag (sleutel k) is dat van zijn soort. Hoort een vraag bij twee soorten, dan telt de moeilijkste; Beheerst alleen als ze dat allebei zijn. 0: hoort nergens bij.
function soortniveau(k){return Math.max(0,...(sindex().v.get(k)||[]).map(indniv))}
function vbeheerst(v){const l=sindex().v.get(vkey(v));return!!l&&l.every(beheerst)}
// Wat iemand zelf op Beheerst heeft gezet, komt bijna niet meer: alleen wat onlangs fout ging, en af en toe één vraag om te zien of het nog klopt
const fris=(l,af=.3)=>{const F=new Set(fouten()),b=[],a=l.filter(v=>!vbeheerst(v)||F.has(vkey(v))||!b.push(v));if(b.length&&Math.random()<af)a.push(b[Math.floor(Math.random()*b.length)]);return a.length?a:l};

// Indeling per niveau: alleen in de web-app met een persoonlijke link. Persoon 1 past aan (beheer), persoon 2 kan alleen kijken.
const indzien=()=>!!TG?.ik&&!!BU?.bundels[0].ow[0].s,beheer=()=>TG?.ik===1;
let indtab=1,indthema='',indheel='',indvast=null,indgelijk=null;
const INDUIT=()=>[beheer()?'Lichtblauw is de afgesproken indeling. Donkerblauw heb je zelf gekozen.':'','Afspraken die vaak voorkomen en die je bijna automatisch moet kunnen toepassen.','Je weegt meer kenmerken van je hand, legt een vervolgbod uit of kiest bewust tussen biedingen.','Uitzonderingen, bijzondere verdelingen, ingewikkeld slemonderzoek en afspraken die samenkomen.'];
const indseg=(a,nu,zelf)=>`<div class="seg" role="group" aria-label="Niveau">${[1,2,3].map(n=>`<button data-a="${a[0]}" data-k="${a[1]}" data-n="${n}" aria-pressed="${n===nu}"${n===nu?` class="${zelf?'sz':'sn'}"`:''}>${TNIV[n]}</button>`).join('')}</div>`;
const indbed=x=>{const k=indkeus(x),was=k&&k!==x.nu?`, was ${TNIV[x.nu]}`:'';return(beheer()?indseg(['ind',x.id],indniv(x),!!k)+(k?`<p class="dim">Zelf gekozen${was}. <button class="link" data-a="ind" data-k="${x.id}" data-n="0">Wis mijn keuze</button></p>`:''):`<p style="margin-top:8px">Niveau: <b>${TNIV[indniv(x)]}</b>${was?` <span class="dim">(aangepast${was})</span>`:''}</p>`)+`<button class="knop bhk" data-a="beh" data-k="${x.id}" aria-pressed="${beheerst(x)}">${beheerst(x)?'✓ Dit beheers ik':'Dit beheers ik'}</button>`};
const indhl=o=>{const l=sindex().l.filter(x=>x.o===o),n=indniv(l[0]);return indheel!==o.id?'':`<div class="uit" style="white-space:normal"><p style="margin:0 0 8px">Zet alle ${l.length} soorten van dit onderwerp op:</p>${indseg(['indo',o.id],l.every(x=>indniv(x)===n)?n:0,l.every(indkeus))}</div>`};
const indkop=()=>{const l=sindex().l,c=[l.length,0,0,0],z=l.filter(indkeus).length,t=TG.stand();for(const x of l)c[indniv(x)]++;
 return `<div class="indtabs" role="group" aria-label="Toon niveau">${['Alles',...TNIV.slice(1,4)].map((n,i)=>`<button data-a="indtab" data-k="${i}" aria-pressed="${i===indtab}"><b>${c[i]}</b>${n}</button>`).join('')}</div><p role="status">${!beheer()?t==='fout'||t==='geheim'?'Geen verbinding. Dit is de laatst opgehaalde indeling.':t?`${z} aangepast door ${esc(TG.namen[0])}.`:'Indeling ophalen…':t==='geheim'?'Je persoonlijke link klopt niet meer. Je keuzes staan alleen op dit toestel.':t==='fout'?'Geen verbinding. Je keuzes staan op dit toestel en gaan later mee.':!t||indgelijk!==ruw(INDK)?'Bewaard op dit toestel, online bijwerken…':`${z} zelf gekozen. Alles is bewaard.`}</p>`};
// Een voorbeeld staat meteen in beeld, kort: het bieden, de hand op één regel, en het goede antwoord met de uitleg
const indvb=(v,kop='Voorbeeld')=>`<div class="svb"><p><b>${kop}.</b> ${v.kop?'':v.na?`<span class="nw">${kl(toon(v.na)).replace(/ – /g,' –</span> <span class="nw">')}</span>. `:'Jij mag openen. '}${kl(v.kop&&v.tekst||'')}${v.bij?(v.kop&&v.tekst?' ':'')+kl(v.bij):''}</p>${v.h?.length?`<p class="hr" aria-label="Hand">${['♠','♥','♦','♣'].map((s,i)=>`<span><span class="${s}">${s}</span> ${esc(v.h[i]||'–').replace('T','10')}</span>`).join('')}</p>`:''}<p>Goed: <b>${kl([].concat(v.bod)[0])}</b>${v.waarom?`<br><span class="dim">${kl(v.waarom)}</span>`:''}</p></div>`;
const indeen=(x,i,kop)=>{const v=x.vb[i]!=null&&vindex().get(x.o.v[x.vb[i]]);return v?indvb(v,kop):''};
function indeling(){const al=sindex().l,p=esc(TG.namen[beheer()?1:0]);indvast??=new Set(al.filter(x=>indthema==='*'?indkeus(x):indthema==='+'?beheerst(x):!indtab||indniv(x)===indtab).map(x=>x.id));
 const rij=x=>{const n=x.k.length;return `<div class="soort" id="s-${x.id}"><h5>${kl(x.naam)}</h5>${indeen(x,0)}<div class="bd">${indbed(x)}</div><details><summary>${x.vb.length>1?'Nog een voorbeeld':'Aantal vragen'}</summary>${indeen(x,1,'Tweede voorbeeld')}<p class="dim">${n} ${n===1?'vraag':'vragen'} van deze soort.</p></details></div>`};
 const lijst=BU.bundels.filter(b=>!indthema||'*+'.includes(indthema)||b.id===indthema).map(b=>{const w=b.ow.map(o=>{const a=al.filter(x=>x.o===o),l=a.filter(x=>indvast.has(x.id)),r=a.length-l.length;return l.length?`<section class="indow"><div class="indk"><h4>${kl(o.naam)}</h4>${a.length>1&&beheer()?`<button class="link" data-a="indheel" data-k="${o.id}" aria-expanded="${indheel===o.id}">Heel onderwerp</button>`:''}</div>${o.wat?`<p class="owat">${kl(o.wat)}</p>`:''}<div class="hl" data-o="${o.id}">${indhl(o)}</div>${r&&!'*+'.includes(indthema||0)?`<p class="dim" style="margin:0">Nog ${r} ${r===1?'soort':'soorten'} op een ander niveau</p>`:''}${l.map(rij).join('')}</section>`:''}).join('');return w&&`<h3>${kl(b.titel)}</h3>${w}`}).join('');
 return `<h2>${T[6]}</h2><p>Dit zijn alle soorten vragen uit de trainer, elk met een voorbeeld. ${beheer()?`Tik eronder op het niveau dat jij vindt passen. De app verandert daar zelf niets aan. Je keuzes gelden ook voor ${p}.`:`De niveaus gelden voor jullie allebei. Alleen ${p} kan ze aanpassen.`}</p><p><b>Beheerst</b> is geen niveau, maar je eigen voortgang. Tik op “Dit beheers ik” als een soort vraag bij jou goed zit. Die komt dan bijna niet meer terug, en alleen bij jou.</p>
 <p><button class="knop" data-a="indpdf">Download als pdf</button></p>
 <div class="indbalk" id="indkop">${indkop()}</div><p>${indthema==='*'?'Alles wat is aangepast, van elk niveau.':indthema==='+'?'Alles wat jij beheerst, van elk niveau.':INDUIT()[indtab]}</p><select class="veld" id="indthema" aria-label="Wat wil je zien?"><option value="">Alle thema’s</option><option value="*"${indthema==='*'?' selected':''}>${beheer()?'Zelf gekozen':'Aangepast'}</option><option value="+"${indthema==='+'?' selected':''}>Beheerst door jou</option>${BU.bundels.map(b=>`<option value="${b.id}"${b.id===indthema?' selected':''}>${esc(b.titel)}</option>`).join('')}</select>
 ${lijst||`<p>${indthema==='*'?'Er is nog niets aangepast.':indthema==='+'?'Je hebt nog niets op Beheerst gezet.':'Hier staat niets op dit niveau.'}</p>`}`}
// Pdf van de indeling zoals die nu is, op het toestel gemaakt door indeling.js. Er staan geen namen in.
function indpdf(){const al=sindex().l,nu=new Date(),dag=nu.toLocaleDateString('nl-NL',{day:'numeric',month:'long',year:'numeric'}),n0=[1,2,3].map(n=>al.filter(x=>indniv(x)===n)),nb=al.filter(beheerst).length,g=[];
 g.push([['titel',T[6]],['p',`Stand van ${dag}: ${n0.map((l,i)=>`${l.length} ${TNIV[i+1]}`).join(', ')}.${nb?` Daarvan beheers jij er ${nb}.`:''} Per soort vraag zie je een voorbeeld met het goede antwoord.`]]);
 n0.forEach((l,i)=>{if(!l.length)return;let kop=[['niveau',TNIV[i+1]]];for(const b of BU.bundels){const lb=l.filter(x=>x.tid===b.id);if(!lb.length)continue;kop.push(['thema',b.titel]);
  for(const o of b.ow){const lo=lb.filter(x=>x.o===o);if(!lo.length)continue;kop.push(['onderwerp',o.naam],...(o.wat?[['p',o.wat]]:[]));
   for(const x of lo){const v=vindex().get(o.v[x.vb[0]]),k=indkeus(x);g.push([...kop,['soort',x.naam+(k&&k!==x.nu?` (aangepast, was ${TNIV[x.nu]})`:'')+(beheerst(x)?' (beheers je)':'')],
     ['vb',[v.kop?v.tekst:v.na?toon(v.na)+'.':'Jij mag openen.',v.bij].filter(Boolean).join(' ')],...(v.h?.length?[['vb',['♠','♥','♦','♣'].map((s,j)=>s+' '+(v.h[j]||'–').replace('T','10')).join('   ')]]:[]),['vb',`Goed: **${[].concat(v.bod)[0]}**. ${v.waarom||''}`]]);kop=[]}}}});
 const a=document.createElement('a'),u=URL.createObjectURL(INDPDF(g,`${T[6]}, ${dag}`));a.href=u;a.download=`${T[6]} ${dag} ${nu.toLocaleTimeString('nl-NL',{hour:'2-digit',minute:'2-digit'}).replace(':','.')}.pdf`;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),6e4)}
// Na een tik of een nieuwe stand van een ander toestel blijft alles op zijn plek staan: alleen de knoppen en aantallen veranderen
function indbij(){if(tab!==T[6]||!$('indkop'))return;const f=document.activeElement,[a,k,n]=[f?.dataset?.a,f?.dataset?.k,f?.dataset?.n];$('indkop').innerHTML=indkop();
 for(const x of sindex().l){const e=$('s-'+x.id)?.querySelector('.bd');if(e)e.innerHTML=indbed(x)}
 for(const b of BU.bundels)for(const o of b.ow){const e=app.querySelector(`.hl[data-o="${o.id}"]`);if(e)e.innerHTML=indhl(o)}
 if(a?.startsWith('ind'))app.querySelector(`[data-a="${a}"][data-k="${k}"]${n?`[data-n="${n}"]`:''}`)?.focus({preventScroll:true})}
function indzet(l){if(!beheer())return;const K=ruwo(INDK),nu=TG.tijd();for(const[id,n]of l)K[id]=[n,Math.max(nu,(K[id]?.[1]||0)+1)];
 try{localStorage.setItem(ls(INDK),JSON.stringify(K))}catch{return meld('Opslaan is niet gelukt. Misschien blokkeert je browser de opslag.')}indnieuw();TG.straks();indbij()}
function behzet(id){const x=sindex().id.get(id);if(!TG?.ik||!x)return;const K=ruwo(BEHK);K[id]=[beheerst(x)?0:1,Math.max(TG.tijd(),(K[id]?.[1]||0)+1)];
 try{localStorage.setItem(ls(BEHK),JSON.stringify(K))}catch{return meld('Opslaan is niet gelukt. Misschien blokkeert je browser de opslag.')}indnieuw();TG.straks();indbij()}

const vlak=(r,x='',s=status(r))=>`<button class="rij" style="grid-template-columns:minmax(0,1fr)" data-a="ga" data-k="${esc(r.bod?sl(r):r.na)}"><span><b>${kl(toon(r.bod?sl(r):r.na))}</b>${x} ${s[0]!=='Afgesproken'?`<span class="lb ${s[1]}">${s[0]}</span>`:r.vs?'<span class="lb open">Open vraag</span>':''}<br>${r.pt?`<span class="pt">${kl(r.pt)}${/[\d+]$/.test(r.pt)&&gr(sl(r))!==G[2]?' pt.':''}</span> `:''}${kl(r.tekst)}</span></button>`;
function teken(){
 if(tab===T[6]&&!indzien())tab=T[0];
 const f=document.activeElement,fk=f?.dataset?.k,fa=f?.dataset?.a,fid=f?.id,sel=fid==='zoek'?f.selectionStart:0,V=vragen();
 onthoud();
 if(!bijnaam||naamvraag){if(!$('naamf')){$('tabs').innerHTML=$('menu').innerHTML=$('gebruiker').innerHTML='';app.innerHTML=naamscherm()}return}
 $('tabs').innerHTML=[0,1,2,5].map(i=>[T[i],i]).map(([t,i])=>`<button class="chip" id="tab${i}" data-a="tab" data-k="${i}" aria-pressed="${t===tab}">${t}</button>`).join('');
 $('gebruiker').innerHTML=`<button data-a="naam" aria-label="${esc(bijnaam)}, wijzig je naam"><svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="12" cy="7.5" r="4.5"/><path d="M3 21c0-5 4-7.5 9-7.5s9 2.5 9 7.5z"/></svg><span>${esc(bijnaam)}</span></button>`;
 const nop=OPo().length+V.length+meldopen().length;$('menu').innerHTML=`<button class="chip" id="meer" data-a="menu" data-k="" aria-expanded="${menu}">Meer${nop?` (${nop})`:''}</button>${menu?`<div class="lijstje">${indzien()?`<button id="tab6" data-a="tab" data-k="6"><span>${T[6]}<small>${beheer()?'Zelf kiezen welke vragen je makkelijk of moeilijk vindt':'Bekijken welke vragen makkelijk of moeilijk zijn'}</small></span></button>`:''}<button id="tab3" data-a="tab" data-k="3">Open punten (${nop})</button><button id="tab4" data-a="tab" data-k="4"><span>Wijzigingen${WZ.dagen[0]?`<small>Gewijzigde afspraken, laatste op ${dag1(WZ.dagen[0].d)}</small>`:''}</span></button><a href="${PDF}" target="_blank" rel="noopener">Biedboek als pdf</a><a href="${WORD}" target="_blank" rel="noopener">Biedboek in Word</a><a href="${ORIGINEEL}" target="_blank" rel="noopener">Biedsysteem, originele indeling (Word)</a><a href="${KAARTPDF}" target="_blank" rel="noopener">Systeemkaart als pdf</a><a href="${KAARTWORD}" target="_blank" rel="noopener">Systeemkaart in Word</a><button data-a="naam">Naam: ${esc(bijnaam)}</button></div>`:''}`;
 let h='';
 if(tab===T[0])h=conv?convpagina(C.find(c=>c.id===conv)):convlijst();
 else if(tab===T[1])h=kies&&op.has(kies)?stand(kies):begin0();
 else if(tab===T[2])h=oefen();
 else if(tab===T[5])h=VR&&BU?oordeelscherm():'<p>De oefenvragen konden niet laden. Ververs de pagina.</p>';
 else if(tab===T[6])h=indeling();
 else if(tab===T[3])h=openpunten();
 else{const e=Object.entries(wijz).sort((a,b)=>(b[1].op||0)-(a[1].op||0)),B=[...BSL].sort((x,y)=>y.op-x.op),nb=B.filter(b=>!WZ.keuzes.includes(b.id)),oud=B.filter(b=>!nb.includes(b));
  const keus=l=>l.map(b=>`<div class="uit"><b>${kl(b.titel)}</b> <span class="dim">${dag2(b.op)}</span>\n${b.punt?kl(OP.find(o=>o.id===b.punt)?.keuzes[b.keuze]?.t||''):b.sets.length===1?Object.entries(b.sets[0].set||{}).filter(([v])=>['forcing','aard','pt','doel'].includes(v)).map(([,t])=>esc(t)).join(', ')||'Bevestigd.':b.sets.length+' voorstellen overgenomen.'}${mag?`<div class="act" style="padding-bottom:0"><button class="knop" data-a="terugb" data-k="${esc(b.id)}">Draai terug</button></div>`:''}</div>`).join(''),los=keus(nb)+e.map(([k,r])=>`<div class="uit"><b>${kl(toon(k.replace('#','')))}</b> <span class="dim">${r.op?new Date(r.op).toLocaleDateString('nl-NL',{day:'numeric',month:'long'}):''}</span>\n${r.weg?'Verwijderd.':inh(r)}${(o=>o&&(o.tekst||o.pt)?`\n<span class="dim">Was: ${kl((o.pt?o.pt+' pt. ':'')+o.tekst)}</span>`:o?'':'\n<span class="dim">Nieuw toegevoegd.</span>')(basis.find(b=>sl(b)+(b.bod?'':'#')===k))}${mag?`<div class="act" style="padding-bottom:0"><button class="knop" data-a="terug" data-k="${esc(k)}">Draai terug</button></div>`:''}</div>`).join('');
  h='<h2>Wijzigingen</h2><p class="dim">Alle gewijzigde afspraken, de nieuwste bovenaan. Per afspraak zie je wat het was en wat het nu is.</p>'+(los?`<h3>Net gekozen, nog niet in de pdf en het Word-bestand</h3>${los}`:'')+(WZ.dagen.map(wdag).join('')||'<p>De lijst kon niet laden. Ververs de pagina.</p>')+(mag&&oud.length?`<details class="wdag"><summary>Eerdere keuzes terugdraaien</summary>${keus(oud)}</details>`:'')+HIST}
 app.innerHTML=terugbalk()+h;
 if(fid==='zoek'&&$(fid)){$(fid).focus();$(fid).setSelectionRange(sel,sel)}else if(fa)[...document.querySelectorAll('[data-a]')].find(x=>x.dataset.a===fa&&x.dataset.k===fk)?.focus({preventScroll:true})}
let mt;const meld=t=>{$('meld').textContent=t;clearTimeout(mt);mt=setTimeout(()=>$('meld').textContent='',5000)};
const sluit=()=>{form=null;if(wacht){wacht=false;bouw()}teken()};
async function zet(k,r){try{r?await db.doc('bids/'+docId(k)).set({k,...r,op:Date.now()}):await db.doc('bids/'+docId(k)).delete();return true}catch(e){meld('Opslaan is niet gelukt. Misschien blokkeert je browser de opslag, bijvoorbeeld in een privévenster.');return false}}
const ga=k=>{form=null;kies=k;if(k)groep=sit(k);tab=T[1];teken();scrollTo(0,0)};
const vind=k=>k.endsWith(' > #')?R.find(r=>!r.bod&&r.na===k.slice(0,-4)):op.get(k);
document.addEventListener('click',async e=>{const b=e.target.closest('[data-a]');if(!b)return;const k=b.dataset.k,a=b.dataset.a,S=sessie;
 if(a!=='menu')menu=false;
 if(tab===T[2]&&S&&(a==='conv'||a==='ga'||a==='tab'&&['vb','partij','exp'].includes(S.soort)&&S.i<S.l.length))terug={s:S};
 if(a==='menu'){menu=!menu;teken()}
 else if(a==='terugoef'||a==='tab'&&k==='2'&&kanterug()){if(form||vf)return meld('Sla eerst je wijziging op of annuleer.');if(kanterug())terugoef()}
 else if(a==='tab'){const zelfde=tab===T[k];if(T[k]===T[1]&&zelfde){kies='';if(groep!==TB)groep=G[0]}tab=T[k];if(tab===T[6]){indvast=null;indheel='';TG?.ververs()}if(tab===T[5]){wie='ik';wisvraag=false;TG?.ververs()}else if(sessie&&zelfde)sessie=null;conv='';cd=0;vf=null;form=null;q='';teken();scrollTo(0,0)}
 else if(a==='opnieuw'){kies='';groep=G[0];form=null;teken();scrollTo(0,0)}
 else if(a==='stap')stap();
 else if(a==='uitleg'){conv=k;cd=+b.dataset.n;tab=T[0];teken();scrollTo(0,0)}
 else if(a==='slem'){groep=G[2];kies='';teken();scrollTo(0,0)}
 else if(a==='oefsit')startvb('s:'+k,+b.dataset.n||undefined,!!b.dataset.h);
 else if(a==='kf'||a==='ka'){const f=b.dataset.v;b.disabled=true;if(!await neem(toon(k),[{k,set:a==='kf'?{forcing:f,pas:f==='Niet forcing'?'Ja':'Nee'}:{aard:f}}]))b.disabled=false}
 else if(a==='kies'){const o=OP.find(o=>o.id===k),n=+b.dataset.n;b.disabled=true;if(!await neem(o.titel,o.keuzes[n].sets,{punt:k,keuze:n}))b.disabled=false}
 else if(a==='terugb'){try{await db.doc('bids/'+k).delete();meld('Teruggedraaid.')}catch{meld('Terugdraaien is niet gelukt.')}}
 else if(a==='punt'){tab=T[3];teken();document.getElementById('p-'+k)?.scrollIntoView()}
 else if(a==='cd'){cd=+k;vf=null;teken()}
 else if(a==='waar')naarplek(+b.dataset.n,k);
 else if(a==='od'){od=od===+k?3:+k;teken()}
 else if(a==='groep'){groep=k;kies='';form=null;teken();scrollTo(0,0)}
 else if(a==='ga'){if(form)return meld('Sla eerst je wijziging op of annuleer.');ga(k)}
 else if(a==='bewerk'){form={r:vind(k)};teken();$('ft').focus()}
 else if(a==='nieuw'){form={nieuw:true,r:{na:k,bod:'',pt:'',tekst:'',hfst:op.get(k)?.hfst||'Eigen toevoeging',...(k?{}:{groep})}};teken();$('fb').focus()}
 else if(a==='stop')sluit();
 else if(a==='weg'){const r=form.r;if(b.dataset.zeker){if(await zet(sl(r)+(r.bod?'':'#'),{...r,weg:true})){if(r.bod)kies=r.na;sluit();meld('Verwijderd. Terugdraaien kan bij Wijzigingen.')}}else{b.dataset.zeker=1;b.textContent=kind.has(sl(r))&&r.bod?'Zeker? Het vervolg verdwijnt ook':'Zeker weten?'}}
 else if(a==='terug'){if(await zet(k,null))meld('Teruggedraaid.')}
 else if(a==='exp')startexp(k);
 else if(a==='expbod'||a==='exprede')expkies(S,a,+k);
 else if(a==='expja')expja(S,+k,+b.dataset.n);
 else if(a==='expkijk')expkijk(S);
 else if(a==='weer'&&S.soort==='exp')opnieuw(S,()=>startexp(S.vorm));
 else if(a==='weer')opnieuw(S,()=>startvb(S.k,S.tegen||S.k==='t:'||S.n<0&&!S.l.some(v=>vlees()[vkey(v)]===0)?undefined:S.n,S.heel));
 else if(a==='wie'){wie=k;teken()}
 else if(a==='indpdf')indpdf();
 else if(a==='indtab'){if('*+'.includes(indthema))indthema='';indtab=+k;indvast=null;indheel='';teken();const b=$('indkop');b.style.position='static';const y=b.offsetTop-parseFloat(getComputedStyle(b).top);b.style.position='';if(scrollY>y)scrollTo(0,y)}
 else if(a==='indheel'){indheel=indheel===k?'':k;app.querySelectorAll('[data-a=indheel]').forEach(x=>x.setAttribute('aria-expanded',x.dataset.k===indheel));indbij()}
 else if(a==='beh')behzet(k);
 else if(a==='ind')indzet([[k,+b.dataset.n]]);
 else if(a==='indo')indzet(sindex().l.filter(x=>x.o.id===k).map(x=>[x.id,+b.dataset.n]));
 else if(a==='toegangstop'){if(b.dataset.zeker)TG.stop();else{b.dataset.zeker=1;b.textContent='Zeker? Je voortgang blijft bewaard'}}
 else if(a==='trainer')trainopen();
 else if(a==='nivterug'){const t=trlees();if(t?.van===+k){niveaunaar(t,+k);if(S?.niv)S.niv.terug=1;else meld(`Je niveau is weer ${TNIV[k]}.`);teken()}}
 else if(a==='tkies')niveauopen();
 else if(a==='wis'||a==='wisnee'){wisvraag=a==='wis';teken();if(wisvraag)$('wis').scrollIntoView({block:'nearest'})}
 else if(a==='wisja'){try{VOORTGANG.forEach(x=>localStorage.removeItem(ls(x)));TG?.wis();indnieuw();oordeelopen();meld('Je begint weer helemaal opnieuw.')}catch{meld('Wissen is niet gelukt.')}}
 else if(a==='klaar')klaar(S);
 else if(a==='conv'){conv=k;cd=0;vf=null;tab=T[0];teken();scrollTo(0,0)}
 else if(a==='vb')startvb(k,+b.dataset.n||undefined,!!b.dataset.h);
 else if(a==='vbnieuw'){vf={};teken();$('vk').focus()}
 else if(a==='vbstop'){vf=null;teken()}
 else if(a==='vbweg'){if(b.dataset.zeker){try{await db.doc('voorbeelden/'+k).delete();meld('Voorbeeld verwijderd.')}catch{meld('Verwijderen is niet gelukt.')}}else{b.dataset.zeker=1;b.textContent='Zeker weten?'}}
 else if(a==='keus'){S.keus=k;(S.a??=[])[S.i]=k;const g=[].concat(S.l[S.i].bod).includes(k);if(g)S.goed++;if(S.soort==='vb'){foutbij(S.l[S.i],g);trainbij(S,S.l[S.i],g);const z=zwaarte(S),nv=vinkniveau(S.l[S.i]);vzet(S.l[S.i],g,z);if(z)niveaubij(nv,g)}teken()}
 else if(a==='deel')deel(S);
 else if(a==='naam'){naamvraag=true;teken();scrollTo(0,0);$('naam').focus()}
 else if(a==='naamstop')naamklaar();
 else if(a==='partij'){if(volgend(S)){teken();scrollTo(0,0)}}
 else if(a==='nogeens')opnieuw(S,()=>serie(S.wat,S.n));
 else if(a==='bied')bied(S,k);
 else if(a==='speelmee'){sessie={soort:'vb',k:'',i:0,goed:0,keus:'',n:10,l:S.l,a:[],tegen:S.p[0]};teken();scrollTo(0,0)}
 else if(a==='volg'){S.i++;S.keus=S.a?.[S.i]||'';S.nu=[];if(S.k==='t:'&&S.i<S.n&&!S.l[S.i])volgtrain(S);if(S.soort==='vb'&&S.i>=(S.k==='t:'?S.n:S.l.length))niveaucheck(S);teken();if(S.soort==='exp')scrollTo(0,0)}});
document.addEventListener('input',e=>{if(e.target.id==='plak')plak=e.target.value;else if(e.target.id==='zoek'){q=e.target.value;teken()}else if(vf&&e.target.closest('#vf')){(vf.w??={})[e.target.id]=e.target.value}else if(form){(form.v??={})[e.target.id]=e.target.value}});
document.addEventListener('change',e=>{const id=e.target.id,w=e.target.value,zet_=k=>{try{localStorage.setItem(k,w)}catch{}teken();$(id)?.focus({preventScroll:true})};
 if(id==='kiestb'){tkeus=w;return zet_('biedboek-tussenbod')}
 if(id==='indthema'){indthema=w;indvast=null;indheel='';teken();return $(id)?.focus({preventScroll:true})}
 if(id.startsWith('nivv')){const k=[1,2,3].filter(n=>$('nivv'+n).checked).join('');if(k)try{localStorage.setItem(ls('biedboek-moeilijk'),k)}catch{}else meld('Er blijft altijd minstens één niveau aangevinkt.');teken();return $(id)?.focus({preventScroll:true})}
 if(id==='kiesn'){aantal=+w;return zet_('biedboek-aantal')}
 if(id==='kiesniv'){const t=trlees(),k=+w;if(!k)return;if(k!==t?.s)niveauzet(k);return}
 if(e.target.id==='spelwat')spel.wat=e.target.value;else if(e.target.id==='spelaantal'&&+e.target.value)spel.n=+e.target.value});
document.addEventListener('submit',async e=>{e.preventDefault();if(e.target.id==='naamf')return naambewaar();if(e.target.id==='spelform')return startspel();
 if(e.target.id==='toegangf'){if(TG.neem($('tlink').value))location.reload();else meld('Deze link is niet compleet. Kopieer hem opnieuw.');return}
 if(e.target.id==='plakf')return openlink(plak);
 if(e.target.id==='vf'){const h=[0,1,2,3].map(i=>$('v'+i).value.toUpperCase().replace(/10/g,'T').replace(/K/g,'H').replace(/Q/g,'V').replace(/J/g,'B').replace(/[\s,-]/g,'')),n=h.join('').length;
  if(h.some(s=>/[^AHVBT2-9]/.test(s)||new Set(s).size!==s.length))return meld('Gebruik A, H, V, B, 10 en 9 t/m 2, elke kaart één keer per kleur.');
  if(n!==13)return meld(`Je hebt ${n} kaarten ingevuld; het moeten er 13 zijn.`);
  const k=$('vk').value.split(' > '),bod=k.pop(),d={c:conv,na:k.join(' > '),bod,h:h.map(s=>[...s].sort((a,b)=>'AHVBT98765432'.indexOf(a)-'AHVBT98765432'.indexOf(b)).join('')),waarom:$('vw').value.trim(),op:Date.now()};
  try{await db.doc('voorbeelden/v'+Date.now()+Math.floor(Math.random()*1e4)).set(d);vf=null;teken();meld('Voorbeeld opgeslagen.')}catch{meld('Opslaan is niet gelukt. Misschien blokkeert je browser de opslag, bijvoorbeeld in een privévenster.')}return}
 const r={...form.r},w=i=>$(i).value.trim();
 const s=t=>t.replace(/!K/g,'♣').replace(/!R/g,'♦').replace(/!H/g,'♥').replace(/!S/g,'♠');
 if(form.nieuw){let b=w('fb').replace(/\s+/g,'');b=b.replace(/^(\(?[1-7])(SA|K|R|H|S)(\)?)$/i,(_,n,c,h)=>n+({K:'♣',R:'♦',H:'♥',S:'♠'}[c.toUpperCase()]||'SA')+h);
  if(!/^\(?([1-7](♣|♦|♥|♠|SA)|pas|dbl|rdbl)\)?$/.test(b)||(b[0]==='(')!==b.endsWith(')'))return meld('Vul een bod in zoals 2H, 3SA, pas, dbl of (2S).');
  const hoogst=Math.max(0,...r.na.split(' > ').map(rang).filter(x=>x<99));if(rang(b)&&rang(b)<=hoogst)return meld('Dit bod is niet hoger dan het vorige bod.');
  if(op.has((r.na?r.na+' > ':'')+b))return meld('Dit bod staat er al. Tik het aan om het te bewerken.');r.bod=b}
 r.pt=w('fp');r.tekst=s(w('ft'));for(const v of['verd','aard','forcing','pas','vw','uitz','doel','basis','vol','vs','vsw'])if(!form.nieuw&&r.tekst!==form.r.tekst)delete r[v];delete r.vraag;delete r.voorstel;if(w('fv'))r.vraag=s(w('fv'));delete r.op;delete r.k;delete r.bev;delete r.blijf;delete r.oefuit;
 if(!r.tekst&&!r.pt&&!r.vraag)return meld('Vul de betekenis in.');
 const knop=e.target.querySelector('.vol');knop.disabled=true;
 if(await zet(sl(r)+(r.bod?'':'#'),r)){if(r.bod)kies=r.na||sl(r);sluit();meld('Opgeslagen.')}else knop.disabled=false});
// Bij het herladen op dezelfde plek gaan ook de vorige schermen mee. Elke ronde staat er één keer in (R_); van heel lang geleden blijft alleen het onderdeel over.
const staat=()=>{bewaar();const R_=[],nr=x=>x?(R_.includes(x)||R_.push(x),R_.indexOf(x)):-1;return{v:4,form,vf,loop,hier,R_,PAD:PAD.map((p,i)=>i<hier-60?{...p,sessie:-1,terug:-1,i:0,nr:0,eind:false}:{...p,sessie:nr(p.sessie),terug:nr(p.terug?.s)})}};
window.claude?.hot?.snapshot?.(staat);
const begin=async d=>{try{const r=await fetch('biedsysteem.json');if(!r.ok)throw 0;basis=await r.json();const v=await fetch('conventies.json');if(!v.ok)throw 0;C=await v.json();try{BES=await(await fetch('besluiten.json')).json()}catch{}try{OP=await(await fetch('open.json')).json()}catch{}try{const w=await(await fetch('wijzigingen.json')).json();if(Array.isArray(w.dagen))WZ=w}catch{}try{VR=await(await fetch('vragen.json')).json()}catch{}try{BU=await(await fetch('bundels.json')).json()}catch{}try{const x=await fetch('expert.json');if(x.ok)EX=await x.json()}catch{}try{const m=await(await fetch('meldingen.json')).json();if(Array.isArray(m))MEL=m.sort((x,y)=>x.datum<y.datum?1:-1)}catch{}}catch{app.innerHTML='<p>De biedafspraken konden niet laden. Ververs de pagina.</p>';return}
 bouw();if(d?.v===3){({tab,groep,kies,q,sessie}=d);conv=d.conv||'';cd=d.cd||0;od=d.od??3}   // van vóór de algemene terugknop
 if(d?.v===4){const R_=d.R_;PAD=d.PAD.map(p=>({...p,sessie:R_[p.sessie]||null,terug:R_[p.terug]?{s:R_[p.terug]}:null}));({hier,loop}=d);({tab,groep,kies,conv,cd,q,od,wie,sessie,terug}=PAD[hier]);naamvraag=PAD[hier].naam;vf=d.vf||null;if(d.form){form=d.form;if(!form.nieuw)form.r=R.find(r=>r.na===form.r.na&&r.bod===form.r.bod)||null;if(!form.r)form=null}}
 try{history.scrollRestoration='manual';if(history.state?.biedboek===loop)br=history.state.n;else history.replaceState(merk(0),'')}catch{hist=false}
 teken();if(d?.v===4)herstel(PAD[hier]);schuif();
 uithash();uitkaart();if(linkin)setTimeout(linkopen,3000);addEventListener('hashchange',()=>{uithash();uitkaart();linkopen()});
 if(VR)TG?.start({lees:()=>Object.fromEntries([[vlees(),''],[glees(),'g'],[plees(),'p']].flatMap(([o,p])=>Object.entries(o).map(([k,g])=>[p+code(k,5),g]))),trlees,trzet:t=>{if(t)trzet(t);else try{localStorage.removeItem(ls('biedboek-trainer'))}catch{}},schrijf:m=>{for(const[l,s,p]of[[vlees,'biedboek-vragen',''],[glees,'biedboek-gemengd','g'],[plees,'biedboek-biedingen','p']]){const o={...l(),...vancode(m,p)};for(const k in o)if(o[k]===null||m[p+code(k,5)]===null)delete o[k];try{localStorage.setItem(ls(s),JSON.stringify(o))}catch{}}},indeling:()=>{indgelijk=ruw(INDK);return ruwo(INDK)},beheerst:()=>ruwo(BEHK),beheerstzet:o=>{try{localStorage.setItem(ls(BEHK),JSON.stringify(o))}catch{}indnieuw()},indelingzet:o=>{try{localStorage.setItem(ls(INDK),JSON.stringify(o))}catch{}indnieuw();indgelijk=ruw(INDK)},klaar:()=>{indnieuw();if(tab===T[6])indbij();if((tab===T[5]||tab===T[2]&&(sessie?.soort==='trainer'||!sessie&&!app.querySelector('details[open]')&&document.activeElement?.tagName!=='SELECT'))&&document.activeElement?.id!=='tlink')teken()}});
 // Zegt de pagina niets over de rechten, dan blijven de knoppen staan: de database weigert toch wie niet mag schrijven.
 if(!window.BIEDWEB)(async()=>{let m=true;try{m=await(await window.claude.use('user')).canEdit()}catch{}mag=m!==false&&!!await window.claude?.use?.('db');if(mag&&!form&&!vf)teken()})().catch(()=>{});
 try{const x=await window.claude?.use?.('db');if(!x)return linkopen();
  x.collection('voorbeelden').onSnapshot(s=>{eigen=s.docs.map(v=>({id:v.id,...v.data(),eigen:true})).filter(v=>Array.isArray(v.h)&&v.h.length===4&&v.h.every(s=>typeof s==='string')&&typeof v.na==='string'&&typeof v.bod==='string');if(!vf&&!form)teken()},()=>{});
  x.collection('bids').onSnapshot(s=>{db=x;wijz={};BSL=[];s.docs.forEach(v=>{const r=v.data();if(typeof r?.k==='string'&&r.k.startsWith('besluit:')){if(Array.isArray(r.sets))BSL.push({...r,id:v.id,titel:r.titel||'',op:+r.op||0})}else if(r&&typeof r.k==='string'&&typeof r.na==='string'&&typeof r.bod==='string')wijz[r.k]={...r,pt:r.pt||'',tekst:r.tekst||'',hfst:r.hfst||''}});if(form||vf){wacht=true;bouw();return}bouw();teken();linkopen()},()=>meld('De keuzes konden niet laden.'))}catch{}};
// De blauwe balk blijft bovenaan staan; index.html heeft daarvoor de hoogte nodig, en het deel boven de knoppen
{const b=document.querySelector('header'),z=(n,v)=>document.documentElement.style.setProperty(n,v+'px'),m=()=>{z('--kh',b.offsetHeight);z('--kt',Math.max(0,$('tabs').offsetTop-6))};m();new ResizeObserver(m).observe(b)}
window.claude?.hot?.ready?window.claude.hot.ready(begin):begin(window.claude?.hot?.data);
}
