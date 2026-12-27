// Verdeelt het biedboek over de bladzijden (alleen voor de pdf; word.py leest de html zonder dit script).
// Een blok (kop met zijn biedingen) blijft heel als dat kan. Moet het toch in tweeën, dan liefst op het minst diepe punt,
// en de volgende kolom begint met het biedverloop en "vervolg". De laatste bladzijde van een hoofdstuk krijgt even lange kolommen.
document.fonts.ready.then(()=>{
const maak=(k,h='')=>{const e=document.createElement('div');e.className=k;e.innerHTML=h;return e};
const arts=[...document.querySelectorAll('article')],voor=document.querySelector('.voor'),balk=document.querySelector('.balk');
document.body.append(voor);const meet=maak('blad meet');meet.append(maak('inh',''));document.body.append(meet);
const mm=meet.offsetWidth/210,HOOG=meet.firstChild.clientHeight-1,GAT=4*mm,bladen=[];

// Van html naar losse eenheden: rij, noot, kop of alinea, elk met diepte en biedverloop
function blokken(art){const B=[];let los=[],eerst=true;
 const eenheid=(e,d,pad,ids)=>{let w=e;for(let i=0;i<d;i++){const s=maak('sub');s.append(w);w=s}const u=maak('u');for(const i of ids){const a=document.createElement('span');a.id=i;u.append(a)}u.append(w);return{u,d,pad,kop:/^H\d$/.test(e.tagName)}};
 const blok=(l,t,nieuw)=>{const x={l:[...los,...l],voor:los.length,t,nieuw:nieuw||los.some(u=>u.nieuw)};los=[];if(x.l.length)B.push(x)};
 const rijen=(ouder,d,pad,uit,ids=[])=>{for(const c of [...ouder.children]){if(c.classList.contains('sub')){rijen(c,d+1,c.dataset.t,uit,[c.id])}else{uit.push(eenheid(c,d,pad,ids));ids=[]}}return uit};
 const loop=(ouder,deel)=>{let r=[];const klaar=()=>{if(r.length){blok(r,art.dataset.t);r=[]}};
  for(const c of [...ouder.children]){
   if(c.tagName==='SECTION'){klaar();blok(rijen(c,0,c.dataset.t,[]),c.dataset.t)}
   else if(c.classList.contains('deel')){klaar();if(los.length)blok([],'');loop(c,true);if(los.length)blok([],'')}
   else if(c.classList.contains('rij'))r.push(eenheid(c,0,art.dataset.t,[]));
   else{klaar();if(c.tagName==='H2'&&los.length&&!los.every(u=>u.kop))blok([],'');const u=eenheid(c,0,'',[]);if(c.tagName==='H2'){u.nieuw=true;u.kop=true}los.push(u)}}
  klaar()};
 loop(art);if(los.length)blok([],'');return B}
const vervolg=t=>{const u=maak('u');u.append(maak('verv',t+' <small>vervolg</small>'));return{u,d:0,kop:true,verv:true}};
function meten(B,krap){const k=maak('kol'+(krap?' krap':''));meet.firstChild.replaceChildren(k);for(const b of B)for(const u of b.l)k.append(u.u);const v=vervolg('1♣ – 1♥');k.append(v.u);
 for(const b of B)for(const u of b.l)u.h=u.u.getBoundingClientRect().height;meten.v=v.u.getBoundingClientRect().height}
// Vult kolommen; H(i) is de hoogte van kolom i
function vul(B,H,max=99){const K=[{l:[],h:0}];let i=0;const nu=()=>K[K.length-1],nieuw=()=>{K.push({l:[],h:0});i++};
 for(const b of B){let l=b.l,voor=b.voor+1;for(;;){if(K.length>max)return K;
  const k=nu(),gat=k.h?(b.nieuw&&l===b.l?1.6:1)*GAT:0,som=l.reduce((s,u)=>s+u.h,0),ruim=H(i)-k.h-gat;
  if(som<=ruim){k.l.push([gat,l]);k.h+=gat+som;break}
  let best=0,punt=-1,op=0,vol=HOOG*.3;
  if(!k.h&&som<=vol){k.l.push([gat,l]);k.h+=gat+som;break}
  if(som>vol)for(let j=1;j<l.length;j++){op+=l[j-1].h;if(op>ruim)break;
   if(l[j-1].kop||l[j].d>l[j-1].d||j<voor+2||l.length-j<3)continue;
   if(k.h&&op<H(i)*.12)continue;
   const s=op-l[j].d*H(i)*.07;if(s>punt){punt=s;best=j}}
  if(!best){if(k.h){nieuw();continue}let o=0;while(best<l.length&&o+l[best].h<=ruim)o+=l[best++].h;best=Math.max(l[0].verv?2:1,best);if(best>=l.length){k.l.push([gat,l]);k.h+=gat+som;break}}
  const h=l.slice(0,best).reduce((s,u)=>s+u.h,0);k.l.push([gat,l.slice(0,best)]);k.h+=gat+h;
  const r=l.slice(best),v=vervolg(r[0].pad||b.t);v.h=meten.v;l=[v,...r];voor=1;nieuw()}}
 return K}
function verdeel(B,kop,begin=0){const H=i=>HOOG-(i<2?kop+begin:0),P=Math.ceil(vul(B,H).length/2);
 for(let f=.06;f<=1;f+=.01){const h=i=>i>=2*(P-1)?H(i)*f:H(i),K=vul(B,h,2*P);if(K.length<=2*P&&K.every((k,i)=>k.h<=H(i)+.5))return{P,K,f,hoog:Math.max(...K.slice(2*(P-1)).map(k=>k.h))}}
 return{P,K:vul(B,H),f:1,hoog:HOOG}}
let vorig=null;   // {blad, y}: waar het vorige hoofdstuk ophield
function nieuwblad(id){const b=maak('blad'),i=maak('inh');const s=balk.cloneNode(true);s.querySelectorAll('a').forEach(a=>{if(a.getAttribute('href')==='#'+id)a.classList.add('hier')});b.append(s,i,maak('voet',`<span>${document.body.dataset.voet}</span><b>${bladen.length+2}</b>`));document.body.append(b);bladen.push(b);return b}
for(const art of arts){const h1=art.querySelector('h1'),id=h1.id;h1.remove();
 const weg=art.querySelector('.weg'),kop=maak('kop');kop.append(h1);if(weg)kop.append(weg);
 meet.firstChild.replaceChildren(kop);const kh=kop.getBoundingClientRect().height,B=blokken(art);let krap=false;
 meten(B,false);let V=verdeel(B,kh);
 if(V.P>1&&V.f<.3){meten(B,true);const W=verdeel(B,kh);if(W.P<V.P){V=W;krap=true}else{meten(B,false);V=verdeel(B,kh)}}
 let y=0,b=null;
 if(art.classList.contains('door')&&V.P===1&&vorig&&vorig.y+9*mm+kh+V.hoog<=HOOG){b=vorig.b;y=vorig.y+9*mm;kop.style.marginTop='9mm';b.querySelector(`.balk a[href="#${id}"]`)?.classList.add('hier')}
 for(let p=0;p<V.P;p++){if(!b||p)b=nieuwblad(id);const inh=b.querySelector('.inh');if(!p)inh.append(kop);
  const r=maak('kols'+(krap?' krap':''));for(const c of [0,1]){const k=maak('kol'),x=V.K[2*p+c];for(const[g,l]of x?.l||[]){const s=maak('stuk');s.style.paddingTop=g+'px';s.append(...l.map(u=>u.u));k.append(s)}r.append(k)}inh.append(r)}
 vorig={b,y:(V.P>1?0:y+kh)+V.hoog};
 art.remove()}
meet.remove();balk.remove();document.body.dataset.klaar=bladen.length})
