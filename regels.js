// Gemaakt door bron/regels.py uit de biedregels. Niet met de hand wijzigen.
window.REGELS=(()=>{
const waar=x=>Array.isArray(x)?x.length>0:!!x,lijst=x=>[...x],uniek=x=>[...new Set(x)],genummerd=x=>[...x].map((v,i)=>[i,v]),snij=(a,b)=>a.filter(x=>b.includes(x)),len=x=>x.length,een=l=>l.some(waar),alle=l=>l.every(waar),som=l=>l.reduce((a,b)=>a+Number(b),0),op=(l,i)=>l[i<0?l.length+i:i],haal=(d,k,s=null)=>k in d?d[k]:s;
const min=(...a)=>Math.min(...(a.length>1?a:a[0])),max=(...a)=>Math.max(...(a.length>1?a:a[0])),sorteer=(l,om)=>{const r=[...l].sort((a,b)=>a<b?-1:a>b?1:0);return om?r.reverse():r};
const plus=(a,b)=>Array.isArray(a)?[...a,...b]:a+b,gelijk=(a,b)=>Array.isArray(a)&&Array.isArray(b)?a.length===b.length&&a.every((x,i)=>gelijk(x,b[i])):a===b,zit=(x,l)=>typeof l==='string'?l.includes(x):Array.isArray(l)?l.some(y=>gelijk(x,y)):x in l,tel=(l,x)=>typeof l==='string'?l.split(x).length-1:l.filter(y=>gelijk(x,y)).length;
const KL='♠♥♦♣',RK='AHVBT98765432',HP={A:4,H:3,V:2,B:1};
class Hd{constructor(h){this.h=h;this.l=h.map(x=>x.length);[this.S,this.H,this.D,this.C]=this.l;let p=0;for(const x of h)for(const k of x)p+=HP[k]||0;this.p=p;const q=this.q=[...this.l].sort((a,b)=>b-a);this.bal=q[3]>=2&&q[2]>=3&&q[0]<=5;this.r20=p+q[0]+q[1]>=20}
n(x){return this.l[KL.indexOf(x)]}k(x){return this.h[KL.indexOf(x)]}st(x){const k=this.k(x);return k.includes('A')||k.includes('H')&&k.length>1||k.includes('V')&&k.length>2}nost(x){return!this.st(x)&&!(this.k(x).length>3&&this.k(x).includes('B'))}}
const f0=(h_)=>((h_.p<=21) && (som((()=>{const u=[];for(const x_ of h_.l)u.push((x_>=5));return u})())<=1) && (max(h_.l)<=7));
const f1=(h_)=>(gelijk(max(h_.S,h_.H),4));
const f2=(h_)=>(f1(h_) && (8<=h_.p && h_.p<=9));
const f3=(h_)=>(max(h_.S,h_.H)<4);
const f4=(h_)=>(f3(h_) && (gelijk(h_.p,9)) && (max(h_.D,h_.C)<6));
const f5=(h_)=>((gelijk(h_.C,1)) && (gelijk(h_.S,h_.H) && gelijk(h_.H,h_.D) && gelijk(h_.D,4)));
const f6=(h_)=>(f5(h_) && (h_.p<8));
const f7=(h_)=>((h_.H>=5) && (h_.S<4));
const f8=(h_)=>((h_.S>=5) && (h_.H<4));
const f9=(h_)=>((h_.C>=6) && (h_.p<=7) && f3(h_));
const f10=(h_)=>((h_.D>=6) && (h_.p<=7) && f3(h_));
const f11=(h_)=>(f1(h_) && (h_.p>=10) && (max(h_.l)<6));
const f12=(h_)=>((gelijk(h_.H,5)) && (gelijk(h_.S,4)) && (h_.p>=10));
const f13=(h_)=>((gelijk(h_.S,5)) && (gelijk(h_.H,4)) && (h_.p>=10));
const f14=(h_)=>((h_.p<=7) && (max(h_.S,h_.H)<5) && (max(h_.D,h_.C)<6) && !(gelijk(h_.q,[4,4,4,1])) && !(gelijk(h_.S,h_.H) && gelijk(h_.H,4)));
const f15=(h_)=>(gelijk(sorteer([h_.S,h_.H]),[4,5]));
const f16=(h_)=>(f15(h_) && (h_.p<=9));
const f17=(h_)=>(f3(h_) && (11<=h_.p && h_.p<=15) && (max(h_.l)<6));
const f18=(h_)=>(h_.bal && f3(h_));
const f19=(h_)=>(f18(h_) && (16<=h_.p && h_.p<=17));
const f20=(h_)=>(f18(h_) && (18<=h_.p && h_.p<=21));
const f21=(h_)=>((gelijk(som((()=>{const u=[];for(const x_ of h_.l)u.push((gelijk(x_,5)));return u})()),2)) && (gelijk(max(h_.S,h_.H),5)));
const f22=(h_,e_=[f0,[["2♣",f2,"Een vierkaart hoog en 8-9 pt.: Stayman. Vanaf 10 pt. zou je 3♣ bieden."],["2♣",f4,"Geen vierkaart hoog, wel 9 pt.: inviteren gaat via 2♣ en daarna 2SA."],["2♣",f6,"Zwakke 4-4-4-1: Garbage Stayman. Je past op elk antwoord op 2-niveau."],["2♦",f7,"Een 5+ krt. ♥: Jacoby. Je biedt de kleur eronder, met elke kracht."],["2♥",f8,"Een 5+ krt. ♠: Jacoby. Je biedt de kleur eronder, met elke kracht."],["2♠",f9,"Zwak met een 6 krt. ♣: transfer. Je speelt liever in ♣ dan in SA."],["2SA",f10,"Zwak met een 6 krt. ♦: 2SA is de transfer voor ♦."],["3♣",f11,"Een vierkaart hoog en 10+ pt.: altijd Niemeijer. 2♣ is hooguit 9 pt."],["3♦",f12,"5 krt. ♥ met 4 krt. ♠ en manchekracht: 3♦, daarna 3SA om de 5-4 te tonen."],["3♥",f13,"5 krt. ♠ met 4 krt. ♥ en manchekracht: 3♥, daarna 3SA om de 5-4 te tonen."],["pas",f14,"Te zwak om iets te vragen en geen lange kleur: passen."],["2♣",f16,"5-4 in ♥ en ♠ en hooguit 9 pt.: eerst 2♣. Vanaf 10 pt. bied je 3♦ of 3♥."],["3SA",f17,"11-15 pt. zonder vierkaart hoog: gewoon 3SA."],["4SA",f19,"Vlak met 16-17 pt.: 4SA nodigt uit voor 6SA. Het vraagt geen azen."],["6SA",f20,"Vlak met 18+ pt.: samen heb je minstens 32 pt., dus 6SA."]]])=>(op(e_,0)(h_) || (f21(h_) && (9<=h_.p && h_.p<=14)));
const f23=(h_,f_=f2)=>(!waar(f21(h_)) && f_(h_));
const f24=(h_,f_=f4)=>(!waar(f21(h_)) && f_(h_));
const f25=(h_,f_=f6)=>(!waar(f21(h_)) && f_(h_));
const f26=(h_,f_=f7)=>(!waar(f21(h_)) && f_(h_));
const f27=(h_,f_=f8)=>(!waar(f21(h_)) && f_(h_));
const f28=(h_,f_=f9)=>(!waar(f21(h_)) && f_(h_));
const f29=(h_,f_=f10)=>(!waar(f21(h_)) && f_(h_));
const f30=(h_,f_=f11)=>(!waar(f21(h_)) && f_(h_));
const f31=(h_,f_=f12)=>(!waar(f21(h_)) && f_(h_));
const f32=(h_,f_=f13)=>(!waar(f21(h_)) && f_(h_));
const f33=(h_,f_=f14)=>(!waar(f21(h_)) && f_(h_));
const f34=(h_,f_=f16)=>(!waar(f21(h_)) && f_(h_));
const f35=(h_,f_=f17)=>(!waar(f21(h_)) && f_(h_));
const f36=(h_,f_=f19)=>(!waar(f21(h_)) && f_(h_));
const f37=(h_,f_=f20)=>(!waar(f21(h_)) && f_(h_));
const f38=(h_)=>(f21(h_) && (h_.S<5) && (h_.p>=9));
const f39=(h_)=>(f21(h_) && (gelijk(h_.S,5)) && (h_.p>=9));
const f40=(h_)=>plus("5-5 met ♠ en 9+ pt.: 3♥. ",((gelijk(h_.H,5))?"Daarna laat je met 4♥ ook je ♥ zien.":"Je tweede kleur bied je daarna."));
const f41=(h_)=>{return ((14<=h_.p && h_.p<=17) && h_.bal && !((max(h_.S,h_.H)>=5) && (min(h_.S,h_.H)>=4)));};
const f42=(h_)=>((gelijk(h_.H,5)) && (h_.p<=15));
const f43=(h_)=>((gelijk(h_.H,5)) && (h_.p>=16));
const f44=(h_)=>((gelijk(h_.S,5)) && (h_.p<=15));
const f45=(h_)=>((gelijk(h_.S,5)) && (h_.p>=16));
const f46=(h_)=>(gelijk(h_.H,4));
const f47=(h_)=>((gelijk(h_.S,4)) && (h_.H<4));
const f48=(h_)=>f3(h_);
const f49=(h_)=>(op(op(P,"1SA"),0)(h_) && (gelijk((()=>{const u=[];for(const r_ of op(op(P,"1SA"),1))if(waar(op(r_,1)(h_)))u.push(op(r_,0));return u})(),["2♣"])));
const f50=(h_)=>((gelijk(h_.H,5)) && (gelijk(h_.S,4)) && (h_.p<=7));
const f51=(h_)=>((gelijk(h_.S,5)) && (gelijk(h_.H,4)) && (h_.p<=7));
const f52=(h_)=>((max(h_.S,h_.H)<5) && (h_.p>=8));
const f53=(h_,M_="♥")=>(f15(h_) && (gelijk(h_.n(M_),5)) && (8<=h_.p && h_.p<=9));
const f54=(h_,M_="♠")=>(f15(h_) && (gelijk(h_.n(M_),5)) && (8<=h_.p && h_.p<=9));
const f55=(h_)=>(h_.p<8);
const f56=(h_)=>((h_.H>=4) && (h_.p>=8));
const f57=(h_)=>((gelijk(h_.S,4)) && (h_.H<4) && (h_.p>=8));
const f58=(h_)=>(f3(h_) && (h_.p>=8));
const f59=(h_)=>((h_.S>=4) && (h_.p>=8));
const f60=(h_)=>((h_.S<4) && (h_.p>=8));
const f61=(h_,f_=f3)=>(f41(h_) && f_(h_));
const f62=(h_)=>(h_.p<=15);
const f63=(h_)=>(gelijk(h_.p,17));
const f64=(h_,f_=f46)=>(f41(h_) && f_(h_));
const f65=(h_,f_=f47)=>(f41(h_) && f_(h_));
const f66=(h_)=>(f41(h_) && (gelijk(h_.H,4)));
const f67=(h_)=>((gelijk(h_.S,4)) && f62(h_));
const f68=(h_)=>((gelijk(h_.S,4)) && f63(h_));
const f69=(h_)=>((h_.S<4) && f62(h_));
const f70=(h_)=>((h_.S<4) && f63(h_));
const f71=(h_,M_="♥")=>((gelijk(h_.n(M_),4)) && (gelijk(h_.p,17)));
const f72=(h_,M_="♥")=>!((gelijk(h_.n(M_),4)) && (gelijk(h_.p,17)));
const f73=(h_)=>((h_.p<=14) && (som((()=>{const u=[];for(const x_ of h_.l)u.push((x_>=5));return u})())<=1) && (max(h_.l)<=7));
const f74=(h_,M_="♥")=>(f73(h_) && (5<=h_.n(M_) && h_.n(M_)<=6) && (h_.n(op({"♥":"♠","♠":"♥"},M_))<4));
const f75=(h_)=>(h_.p<=7);
const f76=(h_,M_="♥")=>((gelijk(h_.n(M_),5)) && (8<=h_.p && h_.p<=9));
const f77=(h_,M_="♥")=>((gelijk(h_.n(M_),5)) && (h_.p>=10));
const f78=(h_,M_="♥")=>((gelijk(h_.n(M_),6)) && (8<=h_.p && h_.p<=9));
const f79=(h_,M_="♥")=>((gelijk(h_.n(M_),6)) && (h_.p>=10));
const f80=(h_,M_="♠")=>((gelijk(h_.n(M_),4)) && (gelijk(h_.p,17)));
const f81=(h_,M_="♠")=>!((gelijk(h_.n(M_),4)) && (gelijk(h_.p,17)));
const f82=(h_,M_="♠")=>(f73(h_) && (5<=h_.n(M_) && h_.n(M_)<=6) && (h_.n(op({"♥":"♠","♠":"♥"},M_))<4));
const f83=(h_,M_="♠")=>((gelijk(h_.n(M_),5)) && (8<=h_.p && h_.p<=9));
const f84=(h_,M_="♠")=>((gelijk(h_.n(M_),5)) && (h_.p>=10));
const f85=(h_,M_="♠")=>((gelijk(h_.n(M_),6)) && (8<=h_.p && h_.p<=9));
const f86=(h_,M_="♠")=>((gelijk(h_.n(M_),6)) && (h_.p>=10));
const f87=(h_,s_)=>((h_.n(s_)>=3) && waar(snij(uniek(h_.k(s_)),uniek("AHV"))));
const f88=(h_)=>f87(h_,"♣");
const f89=(h_)=>!waar(f87(h_,"♣"));
const f90=(h_)=>f87(h_,"♦");
const f91=(h_)=>!waar(f87(h_,"♦"));
const f92=(h_)=>(gelijk(h_.H,5));
const f93=(h_)=>(gelijk(h_.S,5));
const f94=(h_)=>f1(h_);
const f95=(h_)=>(f73(h_) && (h_.p>=10) && f1(h_) && (max(h_.l)<6));
const f96=(h_)=>((gelijk(h_.H,4)) && (h_.S<4));
const f97=(h_)=>(gelijk(h_.S,h_.H) && gelijk(h_.H,4));
const f98=(h_)=>((20<=h_.p && h_.p<=22) && h_.bal && !((max(h_.S,h_.H)>=5) && (min(h_.S,h_.H)>=4)));
const f99=(h_)=>((5<=h_.p && h_.p<=9) && (max(h_.S,h_.H)<5) && (max(h_.l)<((waar(true) && (h_.p<=7))?7:6)));
const f100=(h_)=>(waar(true) && (max(h_.l)>=6) && (h_.p>=8));
const f101=(h_)=>((h_.p<=11) && (som((()=>{const u=[];for(const x_ of h_.l)u.push((x_>=5));return u})())<=1) && ((h_.p<=9) || f100(h_)));
const f102=(h_)=>((h_.p<=4) && (max(h_.S,h_.H)<5) && (max(h_.D,h_.C)<6));
const f103=(h_)=>((h_.p>=5) && (max(h_.S,h_.H)<5) && (max(h_.D,h_.C)<((waar(true) && (h_.p<=7))?7:6)));
const f104=(h_)=>((h_.H>=5) && (h_.S<4) && !waar(f100(h_)));
const f105=(h_)=>((h_.S>=5) && (h_.H<4) && !waar(f100(h_)));
const f106=(h_)=>((h_.p<=4) && (max(h_.D,h_.C)>=6) && f3(h_));
const f107=(h_)=>((gelijk(h_.S,5)) && (gelijk(h_.H,4)) && (h_.p>=5));
const f108=(h_,s_="♦")=>((gelijk(h_.n(s_),6)) && (h_.p>=8) && alle((()=>{const u=[];for(const x_ of "♠♥")if((!gelijk(x_,s_)))u.push((h_.n(x_)<4));return u})()));
const f109=(h_,s_="♥")=>((gelijk(h_.n(s_),6)) && (h_.p>=8) && alle((()=>{const u=[];for(const x_ of "♠♥")if((!gelijk(x_,s_)))u.push((h_.n(x_)<4));return u})()));
const f110=(h_,s_="♠")=>((gelijk(h_.n(s_),6)) && (h_.p>=8) && alle((()=>{const u=[];for(const x_ of "♠♥")if((!gelijk(x_,s_)))u.push((h_.n(x_)<4));return u})()));
const f111=(h_)=>((gelijk(h_.C,6)) && f3(h_) && (h_.D<5));
const f112=(h_,e_=[f101,[["pas",f102,"0-4 pt. zonder lange kleur: passen."],["3♣",f103,"5-9 pt. zonder 5 krt. hoog: via 3♣. Direct 3SA zou 5 krt. ♠ en 4 krt. ♥ tonen."],["3♦",f104,"5+ krt. ♥: Jacoby op 3-niveau, met elke kracht."],["3♥",f105,"5+ krt. ♠: Jacoby op 3-niveau, met elke kracht."],["3♠",f106,"0-4 pt. met een 6 krt. ♣ of ♦: partner biedt 4♣, jij past of corrigeert naar 4♦."],["3SA",f107,"Precies 5 krt. ♠ en 4 krt. ♥ met 5-9 pt."],["4♣",f108,"6 krt. ♦ en 8+ pt.: sleminteresse. Met 4♣ laat je openaar ♦ zien."],["4♦",f109,"6 krt. ♥ en 8+ pt.: sleminteresse. Met 4♦ laat je openaar ♥ zien."],["4♥",f110,"6 krt. ♠ en 8+ pt.: sleminteresse. Met 4♥ laat je openaar ♠ zien."]]])=>(op(e_,0)(h_) || (f111(h_) && ((waar(true)?8:5)<=h_.p && h_.p<=9)));
const f113=(h_)=>(f111(h_) && ((waar(true)?8:5)<=h_.p && h_.p<=9));
const f114=(h_)=>plus("6 krt. ♣: via 3♠. ",((h_.p>=8)?"Na 4♣ laat je met 4♥ je sleminteresse zien.":"Na 4♣ van openaar pas je."));
const f115=(h_)=>(h_.C>=6);
const f116=(h_)=>(h_.D>=6);
const f117=(h_,e_=[f106,[["pas",f115,"♣ is je lange kleur: passen."],["4♦",f116,"♦ is je lange kleur: corrigeren."]]])=>(op(e_,0)(h_) || (f111(h_) && ((waar(true)?8:5)<=h_.p && h_.p<=9)));
const f118=(h_)=>((h_.C>=6) && (h_.p<=7));
const f119=(h_)=>(f111(h_) && (h_.p>=8));
const f120=(h_)=>((gelijk(h_.H,4)) && (gelijk(h_.p,22)));
const f121=(h_)=>!((gelijk(h_.H,4)) && (gelijk(h_.p,22)));
const f122=(h_)=>((h_.p<=18) && (max(h_.l)<=7));
const f123=(h_)=>(((4<=h_.H && h_.H<=5) || (waar(true) && (h_.H>=6) && (h_.p>=11))) && (h_.S<4) && (h_.p>=6) && !((h_.p>=12) && (h_.n("♦")>=5)));
const f124=(h_)=>plus("4+ krt. ♥ en 6+ pt.",((h_.H>=6)?" De sprong naar 2♥ is hooguit 10 pt.":(((gelijk("♣","♣")) && (h_.D>h_.H))?" Je ♦ zijn langer, maar onder 12 pt. gaat de hoge kleur voor (Walsh).":plus(plus(" Een hoge kleur gaat voor steun in ","♣")," of SA."))));
const f125=(h_)=>(((4<=h_.S && h_.S<=5) || (waar(true) && (h_.S>=6) && (h_.p>=11))) && (h_.H<4) && (h_.p>=6) && !((h_.p>=12) && (h_.n("♦")>=5)));
const f126=(h_)=>plus("4+ krt. ♠ en 6+ pt.",((h_.S>=6)?" De sprong naar 2♠ is hooguit 10 pt.":(((gelijk("♣","♣")) && (h_.D>h_.S))?" Je ♦ zijn langer, maar onder 12 pt. gaat de hoge kleur voor (Walsh).":plus(plus(" Een hoge kleur gaat voor steun in ","♣")," of SA."))));
const f127=(h_)=>((h_.H>=6) && (h_.S<4) && (6<=h_.p && h_.p<=(waar(true)?10:11)));
const f128=(h_)=>((h_.S>=6) && (h_.H<4) && (6<=h_.p && h_.p<=(waar(true)?10:11)));
const f129=(h_)=>(f3(h_) && (6<=h_.p && h_.p<=10) && (4<=h_.D && h_.D<=5) && (h_.C<4));
const f130=(h_)=>((h_.p>=12) && (h_.D>=5) && (gelijk(max(h_.S,h_.H),4)) && (min(h_.S,h_.H)<4));
const f131=(h_)=>((h_.p>=16) && f3(h_));
const f132=(h_)=>((h_.D>=6) && f3(h_) && (6<=h_.p && h_.p<=11));
const f133=(h_)=>(f3(h_) && (h_.C>=4) && (6<=h_.p && h_.p<=10));
const f134=(h_)=>(f3(h_) && (h_.D<4) && (h_.C>=5) && (11<=h_.p && h_.p<=12));
const f135=(h_)=>(f3(h_) && (h_.C>=5) && (h_.p<=5));
const f136=(h_)=>(f3(h_) && h_.bal && (h_.C<=4) && (h_.D<=4) && (gelijk(h_.p,12)));
const f137=(h_)=>(f3(h_) && h_.bal && (h_.C<=4) && (h_.D<=4) && (13<=h_.p && h_.p<=15));
const f138=(h_)=>(((4<=h_.H && h_.H<=5) || (waar(true) && (h_.H>=6) && (h_.p>=11))) && (h_.S<4) && (h_.p>=6) && !((h_.p>=12) && (h_.n("♣")>=5)));
const f139=(h_)=>plus("4+ krt. ♥ en 6+ pt.",((h_.H>=6)?" De sprong naar 2♥ is hooguit 10 pt.":(((gelijk("♦","♣")) && (h_.D>h_.H))?" Je ♦ zijn langer, maar onder 12 pt. gaat de hoge kleur voor (Walsh).":plus(plus(" Een hoge kleur gaat voor steun in ","♦")," of SA."))));
const f140=(h_)=>(((4<=h_.S && h_.S<=5) || (waar(true) && (h_.S>=6) && (h_.p>=11))) && (h_.H<4) && (h_.p>=6) && !((h_.p>=12) && (h_.n("♣")>=5)));
const f141=(h_)=>plus("4+ krt. ♠ en 6+ pt.",((h_.S>=6)?" De sprong naar 2♠ is hooguit 10 pt.":(((gelijk("♦","♣")) && (h_.D>h_.S))?" Je ♦ zijn langer, maar onder 12 pt. gaat de hoge kleur voor (Walsh).":plus(plus(" Een hoge kleur gaat voor steun in ","♦")," of SA."))));
const f142=(h_)=>((h_.C>=5) && f3(h_) && (h_.D<4) && (10<=h_.p && h_.p<=15));
const f143=(h_)=>((h_.C>=5) && (h_.p>=12) && (gelijk(max(h_.S,h_.H),4)) && (min(h_.S,h_.H)<4));
const f144=(h_)=>((h_.C>=6) && f3(h_) && (6<=h_.p && h_.p<=9));
const f145=(h_)=>(f3(h_) && (h_.C<=5) && (6<=h_.p && h_.p<=10));
const f146=(h_)=>(f3(h_) && (h_.D>=4) && (h_.C<5) && (11<=h_.p && h_.p<=12));
const f147=(h_)=>(f3(h_) && (h_.D>=4) && (h_.p<=5));
const f148=(h_)=>(f3(h_) && h_.bal && (h_.D<4) && (h_.C<=4) && (11<=h_.p && h_.p<=12));
const f149=(h_)=>(f3(h_) && h_.bal && (h_.C<=4) && (h_.D<4) && (13<=h_.p && h_.p<=15));
const f150=(h_)=>((h_.p>=12) && (max(h_.S,h_.H)<=4) && (h_.C>=4) && (h_.C>h_.D) && !waar(f41(h_)));
const f151=(h_)=>(f150(h_) && (h_.p<=15));
const f152=(h_)=>{return !((gelijk(h_.D,h_.C) && h_.C>=4) || ((gelijk(h_.p,19)) && h_.bal && (h_.D<4)));};
const f153=(h_,f_=f151)=>(f152(h_) && f_(h_));
const f154=(h_)=>(h_.bal && (h_.p<=13) && h_.st("♥") && h_.st("♠"));
const f155=(h_)=>(h_.st("♦") && (h_.nost("♥") || h_.nost("♠")) && (min(h_.l)>=2));
const f156=(h_)=>(h_.st("♥") && alle((()=>{const u=[];for(const y_ of "♦♠")u.push(h_.nost(y_));return u})()) && (min(h_.l)>=2) && (h_.p<=15));
const f157=(h_)=>(h_.st("♠") && alle((()=>{const u=[];for(const y_ of "♦♥")u.push(h_.nost(y_));return u})()) && (min(h_.l)>=2) && (h_.p<=15));
const f158=(h_,s_)=>((h_.n(s_)<=1) && (14<=h_.p && h_.p<=15));
const f159=(h_,s_="♦")=>f158(h_,s_);
const f160=(h_,s_="♥")=>f158(h_,s_);
const f161=(h_,s_="♠")=>f158(h_,s_);
const f162=(h_)=>((h_.p>=12) && (max(h_.S,h_.H)<=4) && (h_.D>=4) && ((h_.D>h_.C) || (waar(true) && (gelijk(h_.D,h_.C)))) && !waar(f41(h_)));
const f163=(h_)=>(f162(h_) && (h_.p<=15));
const f164=(h_)=>(h_.st("♥") && h_.nost("♠") && (min(h_.l)>=2) && (h_.C<4));
const f165=(h_)=>(h_.st("♠") && h_.nost("♥") && (min(h_.l)>=2) && (h_.C<4));
const f166=(h_,s_="♥")=>(f158(h_,s_) && (h_.C<4));
const f167=(h_,s_="♠")=>(f158(h_,s_) && (h_.C<4));
const f168=(h_)=>(max(h_.l)<=7);
const f169=(h_,M_="♥")=>((h_.n(M_)>=3) && (6<=h_.p && h_.p<=10));
const f170=(h_,M_="♥")=>((h_.n(M_)>=4) && (h_.p<=5));
const f171=(h_,M_="♥")=>((h_.n(M_)>=3) && (13<=h_.p && h_.p<=15));
const f172=(h_,M_="♥")=>((h_.n(M_)>=4) && (11<=h_.p && h_.p<=12));
const f173=(h_)=>((h_.n("♣")>=4) && (h_.n("♦")<4) && (((gelijk(h_.n("♠"),4)) && (h_.n("♥")<3) && ((waar(true)?10:11)<=h_.p && h_.p<=17)) || ((gelijk(h_.n("♥"),3)) && (11<=h_.p && h_.p<=12) && (h_.n("♠")<4)) || ((h_.n("♥")>=3) && (16<=h_.p && h_.p<=19) && (h_.n("♠")<4)) || ((h_.n("♣")>=6) && (12<=h_.p && h_.p<=17) && (h_.n("♥")<3) && (h_.n("♠")<4))));
const f174=(h_)=>{if((h_.n("♥")>=3)){return ["Fit in ","♥"," met ",((h_.p<=12)?plus(plus(plus("11-12 pt.: eerst 2","♣"),", later 3"),"♥"):plus(plus(plus("16-19 pt.: eerst 2","♣"),", later 4"),"♥")),"."].join('');}if((gelijk(h_.n("♠"),4))){return ["4 krt. ","♣"," en 4 krt. ","♠"," met 10+ pt.: relay, op zoek naar een fit in ","♠","."].join('');}return ["6+ krt. ","♣"," en 12+ pt.: eerst 2","♣",", later herhaal je de kleur."].join('');};
const f175=(h_)=>((h_.n("♦")>=4) && (h_.n("♣")<4) && (((gelijk(h_.n("♠"),4)) && (h_.n("♥")<3) && ((waar(true)?10:11)<=h_.p && h_.p<=17)) || ((gelijk(h_.n("♥"),3)) && (11<=h_.p && h_.p<=12) && (h_.n("♠")<4)) || ((h_.n("♥")>=3) && (16<=h_.p && h_.p<=19) && (h_.n("♠")<4)) || ((h_.n("♦")>=6) && (12<=h_.p && h_.p<=17) && (h_.n("♥")<3) && (h_.n("♠")<4))));
const f176=(h_)=>{if((h_.n("♥")>=3)){return ["Fit in ","♥"," met ",((h_.p<=12)?plus(plus(plus("11-12 pt.: eerst 2","♦"),", later 3"),"♥"):plus(plus(plus("16-19 pt.: eerst 2","♦"),", later 4"),"♥")),"."].join('');}if((gelijk(h_.n("♠"),4))){return ["4 krt. ","♦"," en 4 krt. ","♠"," met 10+ pt.: relay, op zoek naar een fit in ","♠","."].join('');}return ["6+ krt. ","♦"," en 12+ pt.: eerst 2","♦",", later herhaal je de kleur."].join('');};
const f177=(h_,M_="♥",o_="♠")=>((h_.n(M_)<3) && (h_.n(o_)<4) && (11<=h_.p && h_.p<=12) && h_.bal);
const f178=(h_,M_="♥",o_="♠")=>((h_.n(M_)<3) && (h_.n(o_)<4) && (13<=h_.p && h_.p<=15) && h_.bal);
const f179=(h_,M_="♥",o_="♠",m_="♣")=>((h_.n(M_)<3) && (h_.n(o_)<4) && (h_.n(m_)>=6) && (8<=h_.p && h_.p<=11));
const f180=(h_,M_="♥",o_="♠",m_="♦")=>((h_.n(M_)<3) && (h_.n(o_)<4) && (h_.n(m_)>=6) && (8<=h_.p && h_.p<=11));
const f181=(h_)=>((h_.H<3) && (h_.S>=4) && (6<=h_.p && h_.p<=9));
const f182=(h_)=>((h_.H<3) && (h_.S>=5) && ((waar(true)?10:11)<=h_.p && h_.p<=15) && (max(h_.D,h_.C)<5));
const f183=(h_)=>((h_.H<3) && (h_.S<4) && (max(h_.D,h_.C)<6) && (6<=h_.p && h_.p<=10));
const f184=(h_,M_="♠")=>((h_.n(M_)>=3) && (6<=h_.p && h_.p<=10));
const f185=(h_,M_="♠")=>((h_.n(M_)>=4) && (h_.p<=5));
const f186=(h_,M_="♠")=>((h_.n(M_)>=3) && (13<=h_.p && h_.p<=15));
const f187=(h_,M_="♠")=>((h_.n(M_)>=4) && (11<=h_.p && h_.p<=12));
const f188=(h_)=>((h_.n("♣")>=4) && (h_.n("♦")<4) && (((gelijk(h_.n("♥"),4)) && (h_.n("♠")<3) && ((waar(true)?10:11)<=h_.p && h_.p<=17)) || ((gelijk(h_.n("♠"),3)) && (11<=h_.p && h_.p<=12) && (h_.n("♥")<4)) || ((h_.n("♠")>=3) && (16<=h_.p && h_.p<=19) && (h_.n("♥")<4)) || ((h_.n("♣")>=6) && (12<=h_.p && h_.p<=17) && (h_.n("♠")<3) && (h_.n("♥")<4))));
const f189=(h_)=>{if((h_.n("♠")>=3)){return ["Fit in ","♠"," met ",((h_.p<=12)?plus(plus(plus("11-12 pt.: eerst 2","♣"),", later 3"),"♠"):plus(plus(plus("16-19 pt.: eerst 2","♣"),", later 4"),"♠")),"."].join('');}if((gelijk(h_.n("♥"),4))){return ["4 krt. ","♣"," en 4 krt. ","♥"," met 10+ pt.: relay, op zoek naar een fit in ","♥","."].join('');}return ["6+ krt. ","♣"," en 12+ pt.: eerst 2","♣",", later herhaal je de kleur."].join('');};
const f190=(h_)=>((h_.n("♦")>=4) && (h_.n("♣")<4) && (((gelijk(h_.n("♥"),4)) && (h_.n("♠")<3) && ((waar(true)?10:11)<=h_.p && h_.p<=17)) || ((gelijk(h_.n("♠"),3)) && (11<=h_.p && h_.p<=12) && (h_.n("♥")<4)) || ((h_.n("♠")>=3) && (16<=h_.p && h_.p<=19) && (h_.n("♥")<4)) || ((h_.n("♦")>=6) && (12<=h_.p && h_.p<=17) && (h_.n("♠")<3) && (h_.n("♥")<4))));
const f191=(h_)=>{if((h_.n("♠")>=3)){return ["Fit in ","♠"," met ",((h_.p<=12)?plus(plus(plus("11-12 pt.: eerst 2","♦"),", later 3"),"♠"):plus(plus(plus("16-19 pt.: eerst 2","♦"),", later 4"),"♠")),"."].join('');}if((gelijk(h_.n("♥"),4))){return ["4 krt. ","♦"," en 4 krt. ","♥"," met 10+ pt.: relay, op zoek naar een fit in ","♥","."].join('');}return ["6+ krt. ","♦"," en 12+ pt.: eerst 2","♦",", later herhaal je de kleur."].join('');};
const f192=(h_,M_="♠",o_="♥")=>((h_.n(M_)<3) && (h_.n(o_)<4) && (11<=h_.p && h_.p<=12) && h_.bal);
const f193=(h_,M_="♠",o_="♥")=>((h_.n(M_)<3) && (h_.n(o_)<4) && (13<=h_.p && h_.p<=15) && h_.bal);
const f194=(h_,M_="♠",o_="♥",m_="♣")=>((h_.n(M_)<3) && (h_.n(o_)<4) && (h_.n(m_)>=6) && (8<=h_.p && h_.p<=11));
const f195=(h_,M_="♠",o_="♥",m_="♦")=>((h_.n(M_)<3) && (h_.n(o_)<4) && (h_.n(m_)>=6) && (8<=h_.p && h_.p<=11));
const f196=(h_)=>((h_.S<3) && (h_.H>=5) && (10<=h_.p && h_.p<=15) && (max(h_.D,h_.C)<5));
const f197=(h_)=>((h_.S<3) && (h_.H<=5) && (max(h_.D,h_.C)<6) && (6<=h_.p && h_.p<=10) && !(waar(true) && (gelijk(h_.p,10)) && (gelijk(h_.H,4))));
const f198=(h_,M_="♥",o_="♠")=>((h_.n(M_)>=5) && (h_.n(o_)<5) && (h_.r20 || (h_.p>=12)) && (h_.p>=10) && !waar(f41(h_)) && !((h_.n(M_)>=6) && (h_.p<=11)));
const f199=(h_)=>plus(h_.p,som((()=>{const u=[];for(const x_ of h_.l)u.push(haal({[2]:1,[1]:2,[0]:3},x_,0));return u})()));
const f200=(h_,M_="♥")=>(waar(true)?f199(h_):plus(plus(h_.p,som((()=>{const u=[];for(const [i_,x_] of genummerd(h_.l))if((!gelijk(op("♠♥♦♣",i_),M_)))u.push(haal({[0]:3,[1]:2},x_,0));return u})())),max(0,(h_.n(M_)-5))));
const f201=(h_,hw_=f200)=>(11<=hw_(h_) && hw_(h_)<=(waar(true)?13:12));
const f202=(h_,w_)=>{var n_=(()=>{const u=[];for(const [k_,a_] of [[2,"een doubleton"],[1,"een singleton"],[0,"een renonce"]])u.push([som((()=>{const u=[];for(const x_ of h_.l)u.push((gelijk(x_,k_)));return u})()),a_]);return u})();var t_=lijst((()=>{const u=[];for(const [c_,a_] of n_)if(waar(c_))u.push(op({[1]:a_,[2]:plus(a_.replaceAll("een ","twee "),"s"),[3]:plus(a_.replaceAll("een ","drie "),"s")},c_));return u})()).join(" en ");return plus((waar(t_)?["Je telt ",h_.p," pt. plus ",(f199(h_)-h_.p)," voor ",t_,", dus ",f199(h_)," pt. "].join(''):["Je hebt geen doubleton, singleton of renonce, dus het blijft ",h_.p," pt. "].join('')),w_);};
const f203=(h_)=>f202(h_,["Met ",13," pt. is er geen manche in zicht: passen."].join(''));
const f204=(h_,hw_=f200)=>((waar(true)?plus(13,1):13)<=hw_(h_) && hw_(h_)<=14);
const f205=(h_,M_="♥")=>f202(h_,["Met 14 pt. bied je 3",M_,"."].join(''));
const f206=(k_)=>{var n_=min(3,len(k_));var t_=((len(k_)>=3)?uniek(k_.slice(undefined,3)):uniek(k_));if((n_>=3)){return (3-len(snij(t_,uniek("AHV"))));}if((gelijk(n_,2))){return (2-len(snij(t_,uniek("AH"))));}return ((zit(k_,["","A"]))?0:1);};
const f207=(h_,oth_=["♣","♦","♠"],M_="♥")=>(()=>{const u=[];for(const s_ of ((gelijk(M_,"♥"))?"♠♣♦":oth_))if(((h_.n(s_)>=3) && (f206(h_.k(s_))>=2)))u.push(s_);return u})();
const f208=(h_,l_)=>{var m_=max(plus((()=>{const u=[];for(const s_ of l_)u.push(h_.n(s_));return u})(),[0]));return (waar(true)?(()=>{const u=[];for(const s_ of l_)if((gelijk(h_.n(s_),m_)))u.push(s_);return u})().slice(undefined,1):l_);};
const f209=(h_,alle_=f207)=>f208(h_,alle_(h_));
const f210=(h_,hw_=f200,ts_=f209)=>((15<=hw_(h_) && hw_(h_)<=17) && !waar(ts_(h_)));
const f211=(h_)=>f202(h_,"Met 15-17 pt. en geen kleur waarin je hulp nodig hebt is het 2SA: de generieke trial.");
const f212=(h_,hw_=f200,ts_=f209,s_="♣")=>((15<=hw_(h_) && hw_(h_)<=17) && (gelijk(ts_(h_),[s_])));
const f213=(s_,M_="♠")=>((gelijk(s_,"♠"))?"2♠":plus("3",s_));
const f214=(h_,s_="♣",alle_=f207)=>f202(h_,((gelijk(len(alle_(h_)),1))?["Met 15-17 pt. en 2 of 3 verliezers in ",s_," vraag je daar om hulp."].join(''):plus(["Met 15-17 pt. vraag je om hulp. "].join(''),((gelijk(tel((()=>{const u=[];for(const x_ of alle_(h_))u.push(h_.n(x_));return u})(),h_.n(s_)),1))?["Dat kan in meer kleuren: neem je langste, ",s_,"."].join(''):["Dat kan in kleuren die even lang zijn: neem het laagste bod, ",f213(s_),"."].join('')))));
const f215=(h_,hw_=f200,ts_=f209,s_="♦")=>((15<=hw_(h_) && hw_(h_)<=17) && (gelijk(ts_(h_),[s_])));
const f216=(h_,s_="♦",alle_=f207)=>f202(h_,((gelijk(len(alle_(h_)),1))?["Met 15-17 pt. en 2 of 3 verliezers in ",s_," vraag je daar om hulp."].join(''):plus(["Met 15-17 pt. vraag je om hulp. "].join(''),((gelijk(tel((()=>{const u=[];for(const x_ of alle_(h_))u.push(h_.n(x_));return u})(),h_.n(s_)),1))?["Dat kan in meer kleuren: neem je langste, ",s_,"."].join(''):["Dat kan in kleuren die even lang zijn: neem het laagste bod, ",f213(s_),"."].join('')))));
const f217=(h_,hw_=f200,ts_=f209,s_="♠")=>((15<=hw_(h_) && hw_(h_)<=17) && (gelijk(ts_(h_),[s_])));
const f218=(h_,s_="♠",alle_=f207)=>f202(h_,((gelijk(len(alle_(h_)),1))?["Met 15-17 pt. en 2 of 3 verliezers in ",s_," vraag je daar om hulp."].join(''):plus(["Met 15-17 pt. vraag je om hulp. "].join(''),((gelijk(tel((()=>{const u=[];for(const x_ of alle_(h_))u.push(h_.n(x_));return u})(),h_.n(s_)),1))?["Dat kan in meer kleuren: neem je langste, ",s_,"."].join(''):["Dat kan in kleuren die even lang zijn: neem het laagste bod, ",f213(s_),"."].join('')))));
const f219=(h_)=>(f199(h_)>=18);
const f220=(h_,M_="♥")=>f202(h_,["Vanaf 18 pt. bied je meteen 4",M_,"."].join(''));
const f221=(h_)=>(waar(true)?f199(h_):h_.p);
const f222=(h_)=>(f221(h_)<=8);
const f223=(h_)=>f202(h_,"6-8 pt. is een minimum: afzwaaien.");
const f224=(h_)=>(f221(h_)>=9);
const f225=(h_)=>f202(h_,"Vanaf 9 pt. heb je een maximum: de manche.");
const f226=(h_,s_="♣")=>(f206(h_.k(s_))<=1);
const f227=(h_,s_="♣")=>((gelijk(f206(h_.k(s_)),2)) && (f221(h_)>=9));
const f228=(h_,s_="♣")=>f202(h_,["Twee verliezers in ",s_,", maar vanaf 9 pt. heb je een maximum: toch de manche."].join(''));
const f229=(h_,s_="♣")=>((gelijk(f206(h_.k(s_)),2)) && (f221(h_)<=8));
const f230=(h_,s_="♣")=>f202(h_,["Twee verliezers in ",s_," en 6-8 pt. is een minimum: niet verder."].join(''));
const f231=(h_,s_="♦")=>(f206(h_.k(s_))<=1);
const f232=(h_,s_="♦")=>((gelijk(f206(h_.k(s_)),2)) && (f221(h_)>=9));
const f233=(h_,s_="♦")=>f202(h_,["Twee verliezers in ",s_,", maar vanaf 9 pt. heb je een maximum: toch de manche."].join(''));
const f234=(h_,s_="♦")=>((gelijk(f206(h_.k(s_)),2)) && (f221(h_)<=8));
const f235=(h_,s_="♦")=>f202(h_,["Twee verliezers in ",s_," en 6-8 pt. is een minimum: niet verder."].join(''));
const f236=(h_,s_="♠")=>(f206(h_.k(s_))<=1);
const f237=(h_,s_="♠")=>((gelijk(f206(h_.k(s_)),2)) && (f221(h_)>=9));
const f238=(h_,s_="♠")=>f202(h_,["Twee verliezers in ",s_,", maar vanaf 9 pt. heb je een maximum: toch de manche."].join(''));
const f239=(h_,s_="♠")=>((gelijk(f206(h_.k(s_)),2)) && (f221(h_)<=8));
const f240=(h_,s_="♠")=>f202(h_,["Twee verliezers in ",s_," en 6-8 pt. is een minimum: niet verder."].join(''));
const f241=(h_,M_="♠",o_="♥")=>((h_.n(M_)>=5) && (h_.n(o_)<5) && (h_.r20 || (h_.p>=12)) && (h_.p>=10) && !waar(f41(h_)) && !((h_.n(M_)>=6) && (h_.p<=11)));
const f242=(h_,M_="♠")=>(waar(true)?f199(h_):plus(plus(h_.p,som((()=>{const u=[];for(const [i_,x_] of genummerd(h_.l))if((!gelijk(op("♠♥♦♣",i_),M_)))u.push(haal({[0]:3,[1]:2},x_,0));return u})())),max(0,(h_.n(M_)-5))));
const f243=(h_,hw_=f242)=>(11<=hw_(h_) && hw_(h_)<=(waar(true)?13:12));
const f244=(h_,hw_=f242)=>((waar(true)?plus(13,1):13)<=hw_(h_) && hw_(h_)<=14);
const f245=(h_,M_="♠")=>f202(h_,["Met 14 pt. bied je 3",M_,"."].join(''));
const f246=(h_,oth_=["♣","♦","♥"],M_="♠")=>(()=>{const u=[];for(const s_ of ((gelijk(M_,"♥"))?"♠♣♦":oth_))if(((h_.n(s_)>=3) && (f206(h_.k(s_))>=2)))u.push(s_);return u})();
const f247=(h_,alle_=f246)=>f208(h_,alle_(h_));
const f248=(h_,hw_=f242,ts_=f247)=>((15<=hw_(h_) && hw_(h_)<=17) && !waar(ts_(h_)));
const f249=(h_,hw_=f242,ts_=f247,s_="♣")=>((15<=hw_(h_) && hw_(h_)<=17) && (gelijk(ts_(h_),[s_])));
const f250=(h_,s_="♣",alle_=f246)=>f202(h_,((gelijk(len(alle_(h_)),1))?["Met 15-17 pt. en 2 of 3 verliezers in ",s_," vraag je daar om hulp."].join(''):plus(["Met 15-17 pt. vraag je om hulp. "].join(''),((gelijk(tel((()=>{const u=[];for(const x_ of alle_(h_))u.push(h_.n(x_));return u})(),h_.n(s_)),1))?["Dat kan in meer kleuren: neem je langste, ",s_,"."].join(''):["Dat kan in kleuren die even lang zijn: neem het laagste bod, ",f213(s_),"."].join('')))));
const f251=(h_,hw_=f242,ts_=f247,s_="♦")=>((15<=hw_(h_) && hw_(h_)<=17) && (gelijk(ts_(h_),[s_])));
const f252=(h_,s_="♦",alle_=f246)=>f202(h_,((gelijk(len(alle_(h_)),1))?["Met 15-17 pt. en 2 of 3 verliezers in ",s_," vraag je daar om hulp."].join(''):plus(["Met 15-17 pt. vraag je om hulp. "].join(''),((gelijk(tel((()=>{const u=[];for(const x_ of alle_(h_))u.push(h_.n(x_));return u})(),h_.n(s_)),1))?["Dat kan in meer kleuren: neem je langste, ",s_,"."].join(''):["Dat kan in kleuren die even lang zijn: neem het laagste bod, ",f213(s_),"."].join('')))));
const f253=(h_,hw_=f242,ts_=f247,s_="♥")=>((15<=hw_(h_) && hw_(h_)<=17) && (gelijk(ts_(h_),[s_])));
const f254=(h_,s_="♥",alle_=f246)=>f202(h_,((gelijk(len(alle_(h_)),1))?["Met 15-17 pt. en 2 of 3 verliezers in ",s_," vraag je daar om hulp."].join(''):plus(["Met 15-17 pt. vraag je om hulp. "].join(''),((gelijk(tel((()=>{const u=[];for(const x_ of alle_(h_))u.push(h_.n(x_));return u})(),h_.n(s_)),1))?["Dat kan in meer kleuren: neem je langste, ",s_,"."].join(''):["Dat kan in kleuren die even lang zijn: neem het laagste bod, ",f213(s_),"."].join('')))));
const f255=(h_,M_="♠")=>f202(h_,["Vanaf 18 pt. bied je meteen 4",M_,"."].join(''));
const f256=(h_,s_="♥")=>(f206(h_.k(s_))<=1);
const f257=(h_,s_="♥")=>((gelijk(f206(h_.k(s_)),2)) && (f221(h_)>=9));
const f258=(h_,s_="♥")=>f202(h_,["Twee verliezers in ",s_,", maar vanaf 9 pt. heb je een maximum: toch de manche."].join(''));
const f259=(h_,s_="♥")=>((gelijk(f206(h_.k(s_)),2)) && (f221(h_)<=8));
const f260=(h_,s_="♥")=>f202(h_,["Twee verliezers in ",s_," en 6-8 pt. is een minimum: niet verder."].join(''));
const f261=(h_)=>true;
const f262=(h_,M_="♥")=>((6<=h_.p && h_.p<=10) && !(waar(true) && (h_.n(M_)>=6)));
const f263=(h_,M_="♥",o_="♠")=>((h_.n(M_)>=5) && (h_.n(o_)<4) && (max(h_.D,h_.C)<=5) && (max(h_.l)<=6));
const f264=(h_,rp_=f263)=>rp_(h_);
const f265=(h_,f_=f262,pre_=f264)=>(pre_(h_) && f_(h_));
const f266=(h_)=>(11<=h_.p && h_.p<=12);
const f267=(h_,f_=f266,pre_=f264)=>(pre_(h_) && f_(h_));
const f268=(h_)=>(13<=h_.p && h_.p<=17);
const f269=(h_,f_=f268,pre_=f264)=>(pre_(h_) && f_(h_));
const f270=(h_,M_="♥",o_="♠")=>((gelijk(h_.n(M_),4)) && (h_.n(o_)<((gelijk(M_,"♥"))?5:4)) && (6<=h_.p && h_.p<=10) && (max(h_.D,h_.C)<6));
const f271=(h_,rp_=f263)=>(rp_(h_) && (11<=h_.p && h_.p<=12));
const f272=(h_,M_="♥")=>((h_.n(M_)>=6) && (h_.p>=11));
const f273=(h_,M_="♥")=>((gelijk(h_.n(M_),5)) && (h_.p>=11) && (max(h_.D,h_.C)<5));
const f274=(h_,M_="♥")=>((gelijk(h_.n(M_),5)) && (h_.C>=5));
const f275=(h_,M_="♥")=>((gelijk(h_.n(M_),5)) && (h_.D>=5));
const f276=(h_,m_="♣",M_="♥")=>(h_.bal && (12<=h_.p && h_.p<=13) && (max(h_.S,h_.H)<=4) && (h_.n(M_)<4) && !((gelijk(M_,"♥")) && (gelijk(h_.S,4))) && ((gelijk(m_,"♣"))?((h_.C>=3) && (h_.C>=h_.D)):((h_.D>=4) && (h_.D>=h_.C))));
const f277=(h_,f_=f276)=>(f152(h_) && f_(h_));
const f278=(h_,M_="♥")=>(gelijk(h_.n(M_),3));
const f279=(h_,M_="♥")=>(h_.n(M_)<3);
const f280=(h_,rp_=f263)=>(rp_(h_) && (13<=h_.p && h_.p<=17));
const f281=(h_,M_="♥")=>(h_.n(M_)>=6);
const f282=(h_,M_="♥")=>((gelijk(h_.n(M_),5)) && (max(h_.D,h_.C)<5));
const f283=(h_,m_="♣",M_="♥")=>(h_.bal && (18<=h_.p && h_.p<=19) && (max(h_.S,h_.H)<=4) && (h_.n(M_)<4) && !((gelijk(M_,"♥")) && (gelijk(h_.S,4))) && ((gelijk(m_,"♣"))?((h_.C>=3) && (h_.C>=h_.D)):((h_.D>=4) && (h_.D>=h_.C))));
const f284=(h_,f_=f283)=>(f152(h_) && f_(h_));
const f285=(h_)=>(gelijk(h_.H,3));
const f286=(h_)=>(h_.H<3);
const f287=(h_,M_="♠")=>((6<=h_.p && h_.p<=10) && !(waar(true) && (h_.n(M_)>=6)));
const f288=(h_,M_="♠",o_="♥")=>((h_.n(M_)>=5) && (h_.n(o_)<4) && (max(h_.D,h_.C)<=5) && (max(h_.l)<=6));
const f289=(h_,rp_=f288)=>rp_(h_);
const f290=(h_,f_=f287,pre_=f289)=>(pre_(h_) && f_(h_));
const f291=(h_,f_=f266,pre_=f289)=>(pre_(h_) && f_(h_));
const f292=(h_,f_=f268,pre_=f289)=>(pre_(h_) && f_(h_));
const f293=(h_,M_="♠",o_="♥")=>((gelijk(h_.n(M_),4)) && (h_.n(o_)<((gelijk(M_,"♥"))?5:4)) && (6<=h_.p && h_.p<=10) && (max(h_.D,h_.C)<6));
const f294=(h_,rp_=f288)=>(rp_(h_) && (11<=h_.p && h_.p<=12));
const f295=(h_,M_="♠")=>((h_.n(M_)>=6) && (h_.p>=11));
const f296=(h_,M_="♠")=>((gelijk(h_.n(M_),5)) && (h_.p>=11) && (max(h_.D,h_.C)<5));
const f297=(h_,M_="♠")=>((gelijk(h_.n(M_),5)) && (h_.C>=5));
const f298=(h_,M_="♠")=>((gelijk(h_.n(M_),5)) && (h_.D>=5));
const f299=(h_,m_="♣",M_="♠")=>(h_.bal && (12<=h_.p && h_.p<=13) && (max(h_.S,h_.H)<=4) && (h_.n(M_)<4) && !((gelijk(M_,"♥")) && (gelijk(h_.S,4))) && ((gelijk(m_,"♣"))?((h_.C>=3) && (h_.C>=h_.D)):((h_.D>=4) && (h_.D>=h_.C))));
const f300=(h_,f_=f299)=>(f152(h_) && f_(h_));
const f301=(h_,M_="♠")=>(gelijk(h_.n(M_),3));
const f302=(h_,M_="♠")=>(h_.n(M_)<3);
const f303=(h_,rp_=f288)=>(rp_(h_) && (13<=h_.p && h_.p<=17));
const f304=(h_,M_="♠")=>(h_.n(M_)>=6);
const f305=(h_,M_="♠")=>((gelijk(h_.n(M_),5)) && (max(h_.D,h_.C)<5));
const f306=(h_,m_="♣",M_="♠")=>(h_.bal && (18<=h_.p && h_.p<=19) && (max(h_.S,h_.H)<=4) && (h_.n(M_)<4) && !((gelijk(M_,"♥")) && (gelijk(h_.S,4))) && ((gelijk(m_,"♣"))?((h_.C>=3) && (h_.C>=h_.D)):((h_.D>=4) && (h_.D>=h_.C))));
const f307=(h_,f_=f306)=>(f152(h_) && f_(h_));
const f308=(h_)=>(gelijk(h_.S,3));
const f309=(h_)=>((h_.S<3) && (gelijk(h_.H,4)));
const f310=(h_)=>((h_.S<3) && (h_.H<4));
const f311=(h_,m_="♦",M_="♥")=>(h_.bal && (12<=h_.p && h_.p<=13) && (max(h_.S,h_.H)<=4) && (h_.n(M_)<4) && !((gelijk(M_,"♥")) && (gelijk(h_.S,4))) && ((gelijk(m_,"♣"))?((h_.C>=3) && (h_.C>=h_.D)):((h_.D>=4) && (h_.D>=h_.C))));
const f312=(h_,m_="♦",M_="♥")=>(h_.bal && (18<=h_.p && h_.p<=19) && (max(h_.S,h_.H)<=4) && (h_.n(M_)<4) && !((gelijk(M_,"♥")) && (gelijk(h_.S,4))) && ((gelijk(m_,"♣"))?((h_.C>=3) && (h_.C>=h_.D)):((h_.D>=4) && (h_.D>=h_.C))));
const f313=(h_,m_="♦",M_="♠")=>(h_.bal && (12<=h_.p && h_.p<=13) && (max(h_.S,h_.H)<=4) && (h_.n(M_)<4) && !((gelijk(M_,"♥")) && (gelijk(h_.S,4))) && ((gelijk(m_,"♣"))?((h_.C>=3) && (h_.C>=h_.D)):((h_.D>=4) && (h_.D>=h_.C))));
const f314=(h_,m_="♦",M_="♠")=>(h_.bal && (18<=h_.p && h_.p<=19) && (max(h_.S,h_.H)<=4) && (h_.n(M_)<4) && !((gelijk(M_,"♥")) && (gelijk(h_.S,4))) && ((gelijk(m_,"♣"))?((h_.C>=3) && (h_.C>=h_.D)):((h_.D>=4) && (h_.D>=h_.C))));
const f315=(h_)=>((som((()=>{const u=[];for(const x_ of h_.l)u.push((x_>=5));return u})())<=1) && (h_.p<=19));
const f316=(h_)=>(h_.p>=15);
const f317=(h_)=>((h_.p<=13) && (h_.H>=3) && (h_.H>h_.S));
const f318=(h_)=>((h_.p<=13) && (h_.S>=3) && (h_.S>h_.H));
const f319=(h_)=>((h_.p<=13) && (gelijk(h_.S,h_.H)) && (max(h_.D,h_.C)<6));
const f320=(h_)=>((h_.p<=13) && (h_.C>=6) && (max(h_.S,h_.H)<3));
const f321=(h_)=>((h_.p<=13) && (h_.D>=6) && (max(h_.S,h_.H)<3));
const f322=(h_)=>((6<=h_.p && h_.p<=10) && (h_.S>=4) && (h_.H>=4) && (plus(h_.S,h_.H)<=9));
const f323=(h_)=>((h_.p<=8) && (gelijk(plus(h_.S,h_.H),9)));
const f324=(h_)=>((h_.p<=8) && (gelijk(h_.S,h_.H)));
const f325=(h_)=>((h_.p>=9) && (gelijk(h_.S,5)));
const f326=(h_)=>((h_.p>=9) && (gelijk(h_.H,5)));
const f327=(h_)=>((h_.p>=9) && (gelijk(h_.S,h_.H)));
const f328=(h_)=>((max(h_.S,h_.H)<5) && (max(h_.l)<6));
const f329=(h_)=>(h_.p<=(waar(true)?11:9));
const f330=(h_)=>((10<=h_.p && h_.p<=13) && (h_.H<3));
const f331=(h_)=>(((waar(true)?12:11)<=h_.p && h_.p<=13) && (h_.H>=3) && (h_.S<3));
const f332=(h_)=>(15<=h_.p && h_.p<=19);
const f333=(h_)=>((gelijk(max(h_.S,h_.H),6)) && (min(h_.S,h_.H)<4) && (9<=h_.p && h_.p<=11) && (max(h_.D,h_.C)<5));
const f334=(h_)=>(gelijk(h_.H,6));
const f335=(h_)=>(gelijk(h_.S,6));
const f336=(h_)=>som((()=>{const u=[];for(const x_ of h_.l)u.push(haal((waar(false)?{[1]:2,[0]:3}:{[2]:1,[1]:2,[0]:3}),x_,0));return u})());
const f337=(h_)=>plus(h_.p,(waar(true)?f336(h_):0));
const f338=(h_)=>((gelijk(h_.H,6)) && (f337(h_)<=((waar(true) && !waar(false))?11:10)));
const f339=(h_)=>{var n_=plus(h_.p,f336(h_));var w_=[];if((zit(0,h_.l))){var w_=plus(w_,["3 voor je renonce"]);}if((zit(1,h_.l))){var w_=plus(w_,["2 voor je singleton"]);}if((gelijk(op(h_.q,2),op(h_.q,3)) && gelijk(op(h_.q,3),2))){var w_=plus(w_,["2 voor je twee doubletons"]);}else{if((zit(2,h_.l))){var w_=plus(w_,["1 voor je doubleton"]);}}var t_=["Je telt ",h_.p," pt. plus ",lijst(w_).join(" en "),", dus ",n_," pt."].join('');return plus(["♥ is je kleur. ",t_," "].join(''),((n_<=11)?"Met 11 pt. na herwaardering bied je 3♥.":"Vanaf 12 pt. na herwaardering bied je 4♥."));};
const f340=(h_)=>((gelijk(h_.H,6)) && (f337(h_)>((waar(true) && !waar(false))?11:10)));
const f341=(h_)=>((gelijk(h_.H,6)) && (h_.p<=10));
const f342=(h_)=>((gelijk(h_.S,6)) && (h_.p<=10));
const f343=(h_)=>((gelijk(h_.S,6)) && (gelijk(h_.p,11)));
const f344=(h_)=>((gelijk(h_.H,6)) && (gelijk(h_.p,11)));
const f345=(h_,M_="♥")=>(((16<=h_.p && h_.p<=20) && (max(h_.l)<6) && ((gelijk(M_,"♥")) || (h_.S>=2))) || (h_.p<=13));
const f346=(h_)=>(h_.p>=16);
const f347=(h_,m_="♣",M_="♥",o_="♠")=>((h_.n(m_)>=6) && (h_.n(M_)<=1) && (7<=h_.p && h_.p<=13) && (h_.n(o_)<4));
const f348=(h_,m_="♦",M_="♥",o_="♠")=>((h_.n(m_)>=6) && (h_.n(M_)<=1) && (7<=h_.p && h_.p<=13) && (h_.n(o_)<4));
const f349=(h_,M_="♥",o_="♠")=>((h_.n(o_)>=6) && (h_.n(M_)<=1) && (7<=h_.p && h_.p<=13));
const f350=(h_,M_="♥")=>((h_.n(M_)<=2) && (h_.p<=13) && (max((()=>{const u=[];for(const s_ of "♠♥♦♣")if((!gelijk(s_,M_)))u.push(h_.n(s_));return u})())<6));
const f351=(h_,M_="♥",o_="♠")=>((h_.n(o_)<4) && (max(h_.D,h_.C)<5) && (((gelijk(h_.n(M_),5)) && (6<=h_.p && h_.p<=11) && !((h_.p>=10) && h_.r20)) || ((gelijk(h_.n(M_),6)) && (6<=h_.p && h_.p<=8))));
const f352=(h_,M_="♥",o_="♠")=>((gelijk(h_.n(M_),5)) && (h_.p<=8) && (h_.n(o_)<3));
const f353=(h_,M_="♥",o_="♠")=>((gelijk(h_.n(M_),5)) && (h_.p<=8) && (gelijk(h_.n(o_),3)));
const f354=(h_,M_="♥")=>(gelijk(h_.n(M_),6));
const f355=(h_,M_="♥",o_="♠")=>((gelijk(h_.n(M_),5)) && (h_.p>=9) && (gelijk(h_.n(o_),3)));
const f356=(h_,M_="♥",o_="♠")=>((gelijk(h_.n(M_),5)) && (h_.p>=9) && (h_.n(o_)<3));
const f357=(h_,M_="♠")=>(((16<=h_.p && h_.p<=20) && (max(h_.l)<6) && ((gelijk(M_,"♥")) || (h_.S>=2))) || (h_.p<=13));
const f358=(h_,m_="♣",M_="♠",o_="♥")=>((h_.n(m_)>=6) && (h_.n(M_)<=1) && (7<=h_.p && h_.p<=13) && (h_.n(o_)<4));
const f359=(h_,m_="♦",M_="♠",o_="♥")=>((h_.n(m_)>=6) && (h_.n(M_)<=1) && (7<=h_.p && h_.p<=13) && (h_.n(o_)<4));
const f360=(h_,M_="♠",o_="♥")=>((h_.n(o_)>=6) && (h_.n(M_)<=1) && (7<=h_.p && h_.p<=13));
const f361=(h_,M_="♠")=>((h_.n(M_)<=2) && (h_.p<=13) && (max((()=>{const u=[];for(const s_ of "♠♥♦♣")if((!gelijk(s_,M_)))u.push(h_.n(s_));return u})())<6));
const f362=(h_,M_="♠",o_="♥")=>((h_.n(o_)<4) && (max(h_.D,h_.C)<5) && (((gelijk(h_.n(M_),5)) && (6<=h_.p && h_.p<=11) && !((h_.p>=10) && h_.r20)) || ((gelijk(h_.n(M_),6)) && (6<=h_.p && h_.p<=8))));
const f363=(h_,M_="♠",o_="♥")=>((gelijk(h_.n(M_),5)) && (h_.p<=8) && (h_.n(o_)<3));
const f364=(h_,M_="♠",o_="♥")=>((gelijk(h_.n(M_),5)) && (h_.p<=8) && (gelijk(h_.n(o_),3)));
const f365=(h_,M_="♠")=>(gelijk(h_.n(M_),6));
const f366=(h_,M_="♠",o_="♥")=>((gelijk(h_.n(M_),5)) && (h_.p>=9) && (gelijk(h_.n(o_),3)));
const f367=(h_,M_="♠",o_="♥")=>((gelijk(h_.n(M_),5)) && (h_.p>=9) && (h_.n(o_)<3));
const f368=(h_,M_="♥")=>((gelijk(h_.n(M_),5)) && (10<=h_.p && h_.p<=14));
const f369=(h_,o_="♠")=>(gelijk(h_.n(o_),4));
const f370=(h_,m_="♣")=>(gelijk(h_.n(m_),5));
const f371=(h_,m_="♦")=>(gelijk(h_.n(m_),5));
const f372=(h_,M_="♥",e_=[f368,[["3SA",f369,"5 krt. ♥ en 4 krt. ♠ met 10+ pt.: 3SA maakt je verdeling bekend."],["4♣",f370,"5 krt. ♥ en 5 krt. ♣: die tweede kleur bied je nu."],["4♦",f371,"5 krt. ♥ en 5 krt. ♦: die tweede kleur bied je nu."]]])=>(op(e_,0)(h_) || (f21(h_) && (gelijk(h_.n(M_),5)) && (gelijk(h_.p,9))));
const f373=(h_,M_="♠")=>((gelijk(h_.n(M_),5)) && (10<=h_.p && h_.p<=14));
const f374=(h_,o_="♥")=>(gelijk(h_.n(o_),4));
const f375=(h_,M_="♠",e_=[f373,[["3SA",f374,"5 krt. ♠ en 4 krt. ♥ met 10+ pt.: 3SA maakt je verdeling bekend."],["4♣",f370,"5 krt. ♠ en 5 krt. ♣: die tweede kleur bied je nu."],["4♦",f371,"5 krt. ♠ en 5 krt. ♦: die tweede kleur bied je nu."],["4♥",f92,"5-5 in ♥ en ♠: na 3♥ en 3♠ bied je 4♥."]]])=>(op(e_,0)(h_) || (f21(h_) && (gelijk(h_.n(M_),5)) && (gelijk(h_.p,9))));
const f376=(h_,kw_)=>{var [p_,S_,H_,D_,C_]=[h_.p,h_.S,h_.H,h_.D,h_.C];if((waar(true) && (max(S_,H_)>=7))){if(((gelijk(max(S_,H_),7)) && (min(S_,H_)<4) && (max(D_,C_)<5) && (9<=p_ && p_<=11))){if(waar(h_.r20)){return ((S_>H_)?"1♠":"1♥");}if(!waar(kw_)){return ((S_>H_)?"3♠":"3♥");}}return null;}if(((6<=p_ && p_<=10) && (S_>=4) && (H_>=4) && (plus(S_,H_)<=9))){return "2♣";}if(((max(S_,H_)>=6) && (min(S_,H_)<4) && (9<=p_ && p_<=11) && (max(D_,C_)<5))){return "2♦";}if(((max(h_.l)>=7) || (p_>22) || (zit(p_,[18,19])))){return null;}if(waar(f41(h_))){return "1SA";}if(waar(f98(h_))){return "2SA";}if((p_>=20)){return null;}if(((p_>=12) || ((p_>=10) && h_.r20))){if((max(S_,H_)>=5)){return ((gelijk(S_,H_))?null:((S_>H_)?"1♠":"1♥"));}if(((D_>=4) && ((D_>C_) || (waar(true) && (gelijk(D_,C_)))))){return "1♦";}if((C_>D_)){return "1♣";}return null;}if(((max(S_,H_)>=5) && (min(S_,H_)<4) && (max(D_,C_)<5))){var M_=((S_>H_)?"♠":"♥");if((gelijk(max(S_,H_),5))){return (waar((waar(kw_)?(10<=p_ && p_<=11):(6<=p_ && p_<=11)))?plus("2",M_):((p_<=9)?"pas":null));}if((p_<=8)){return ((!waar(kw_) && (p_>=6))?plus("2",M_):((waar(kw_) || (p_<=3))?"pas":null));}return null;}if(((p_<=9) && (max(h_.l)<=5) && (max(S_,H_)<5))){return "pas";}return null;};
const f377=(h_,kw_)=>{if(((zit(h_.p,[18,19])) && (max(h_.l)<7) && (op(h_.q,1)<6))){if((h_.bal && (gelijk(h_.p,19)) && (h_.D<4) && (max(h_.S,h_.H)<5))){return "2SA";}if((max(h_.S,h_.H)>=5)){return ((gelijk(h_.S,h_.H))?null:((h_.S>h_.H)?"1♠":"1♥"));}return (((h_.D>=4) && ((h_.D>h_.C) || (true && (gelijk(h_.D,h_.C)))))?"1♦":((h_.C>h_.D)?"1♣":null));}return f376(h_,kw_);};
const f378=(h_)=>((gelijk(f377(h_,0),"1♥")) && (h_.H<=6) && (h_.H>h_.S));
const f379=(h_)=>((3<=h_.S && h_.S<=4) && (12<=h_.p && h_.p<=14));
const f380=(h_)=>plus([h_.S," krt. ♠ en 12-14 pt.: 2♠."].join(''),((max(h_.D,h_.C)>=4)?" Steun gaat voor je tweede kleur.":""));
const f381=(h_)=>((gelijk(h_.H,6)) && (h_.S<3) && (max(h_.D,h_.C)<4));
const f382=(h_)=>(f381(h_) && (11<=h_.p && h_.p<=14));
const f383=(h_)=>(f381(h_) && (15<=h_.p && h_.p<=17));
const f384=(h_,m_)=>((h_.n(m_)>=4) && (h_.n(m_)>h_.n(((gelijk(m_,"♣"))?"♦":"♣"))) && (h_.S<=3) && !((gelijk(h_.S,3)) && ((h_.p<15) || (h_.p>17))));
const f385=(h_,m_="♣")=>(f384(h_,m_) && (12<=h_.p && h_.p<=17));
const f386=(h_,m_)=>plus(["5+ krt. ♥ en 4+ krt. ",m_," met 12-17 pt.: je tweede kleur."].join(''),((gelijk(h_.S,3))?" Met 3 krt. ♠ steun je alleen met 12-14 pt.":""));
const f387=(h_,m_="♣")=>f386(h_,m_);
const f388=(h_,m_="♦")=>(f384(h_,m_) && (12<=h_.p && h_.p<=17));
const f389=(h_,m_="♦")=>f386(h_,m_);
const f390=(h_)=>((gelijk(h_.H,5)) && h_.bal && (h_.S<=2) && (max(h_.D,h_.C)<4) && (h_.p<=13));
const f391=(h_)=>((gelijk(h_.S,4)) && (15<=h_.p && h_.p<=17));
const f392=(h_)=>((gelijk(h_.S,4)) && (18<=h_.p && h_.p<=19));
const f393=(h_,m_)=>((h_.n(m_)>=4) && (h_.n(m_)>h_.n(((gelijk(m_,"♣"))?"♦":"♣"))) && (h_.S<3));
const f394=(h_,m_="♣")=>(f393(h_,m_) && (18<=h_.p && h_.p<=19));
const f395=(h_,m_="♦")=>(f393(h_,m_) && (18<=h_.p && h_.p<=19));
const f396=(h_,m_="♣")=>(gelijk(f377(h_,0),plus("1",m_)));
const f397=(h_,f_=f396)=>(f152(h_) && f_(h_));
const f398=(h_)=>((gelijk(h_.D,h_.C) && gelijk(h_.C,3)) && (gelijk(max(h_.S,h_.H),4)) && (12<=h_.p && h_.p<=13));
const f399=(h_,f_=f397)=>(f398(h_) || f_(h_));
const f400=(h_,M_="♥")=>(gelijk(h_.n(M_),4));
const f401=(h_,a_=12,b_=14,fit_=f400)=>(fit_(h_) && (a_<=h_.p && h_.p<=b_));
const f402=(h_,a_=15,b_=17,fit_=f400)=>(fit_(h_) && (a_<=h_.p && h_.p<=b_));
const f403=(h_,a_=18,b_=19,fit_=f400)=>(fit_(h_) && (a_<=h_.p && h_.p<=b_));
const f404=(h_,M_="♥")=>((h_.n(M_)<4) && !((gelijk(M_,"♥")) && (h_.S>=4)));
const f405=(h_,geen_=f404)=>(geen_(h_) && h_.bal && (12<=h_.p && h_.p<=13));
const f406=(h_,geen_=f404)=>(geen_(h_) && h_.bal && (18<=h_.p && h_.p<=19));
const f407=(h_,m_="♣",geen_=f404)=>(geen_(h_) && (gelijk(h_.n(m_),6)) && (op(h_.q,1)<4));
const f408=(h_,a_=11,c_=14,lang_=f407)=>(lang_(h_) && (a_<=h_.p && h_.p<=c_));
const f409=(h_,a_=15,c_=17,lang_=f407)=>(lang_(h_) && (a_<=h_.p && h_.p<=c_));
const f410=(h_,a_=18,c_=19,lang_=f407)=>(lang_(h_) && (a_<=h_.p && h_.p<=c_));
const f411=(h_)=>((gelijk(h_.S,4)) && (h_.H<4) && (12<=h_.p && h_.p<=17));
const f412=(h_)=>((gelijk(h_.S,4)) && (h_.H<4) && (18<=h_.p && h_.p<=19));
const f413=(h_,geen_=f404)=>(geen_(h_) && (h_.C>=5) && (h_.D>=4) && (h_.C>h_.D) && (16<=h_.p && h_.p<=19));
const f414=(h_,M_="♥")=>((gelijk(h_.n(M_),3)) && (min(h_.l)<=1) && (12<=h_.p && h_.p<=14));
const f415=(h_,M_="♠")=>(gelijk(h_.n(M_),4));
const f416=(h_,a_=12,b_=14,fit_=f415)=>(fit_(h_) && (a_<=h_.p && h_.p<=b_));
const f417=(h_,a_=15,b_=17,fit_=f415)=>(fit_(h_) && (a_<=h_.p && h_.p<=b_));
const f418=(h_,a_=18,b_=19,fit_=f415)=>(fit_(h_) && (a_<=h_.p && h_.p<=b_));
const f419=(h_,M_="♠")=>((h_.n(M_)<4) && !((gelijk(M_,"♥")) && (h_.S>=4)));
const f420=(h_,geen_=f419)=>(geen_(h_) && h_.bal && (12<=h_.p && h_.p<=13));
const f421=(h_,geen_=f419)=>(geen_(h_) && h_.bal && (18<=h_.p && h_.p<=19));
const f422=(h_,m_="♣",geen_=f419)=>(geen_(h_) && (gelijk(h_.n(m_),6)) && (op(h_.q,1)<4));
const f423=(h_,a_=11,c_=14,lang_=f422)=>(lang_(h_) && (a_<=h_.p && h_.p<=c_));
const f424=(h_,a_=15,c_=17,lang_=f422)=>(lang_(h_) && (a_<=h_.p && h_.p<=c_));
const f425=(h_,a_=18,c_=19,lang_=f422)=>(lang_(h_) && (a_<=h_.p && h_.p<=c_));
const f426=(h_,geen_=f419)=>(geen_(h_) && (h_.C>=5) && (h_.D>=4) && (h_.C>h_.D) && (16<=h_.p && h_.p<=19));
const f427=(h_,m_="♣")=>((h_.S<4) && (gelijk(h_.H,4)) && (h_.n(m_)>=5) && (16<=h_.p && h_.p<=19));
const f428=(h_,M_="♠")=>((gelijk(h_.n(M_),3)) && (min(h_.l)<=1) && (12<=h_.p && h_.p<=14));
const f429=(h_,m_="♦")=>(gelijk(f377(h_,0),plus("1",m_)));
const f430=(h_,m_="♦",geen_=f404)=>(geen_(h_) && (gelijk(h_.n(m_),6)) && (op(h_.q,1)<4));
const f431=(h_,a_=11,c_=14,lang_=f430)=>(lang_(h_) && (a_<=h_.p && h_.p<=c_));
const f432=(h_,a_=15,c_=17,lang_=f430)=>(lang_(h_) && (a_<=h_.p && h_.p<=c_));
const f433=(h_,a_=18,c_=19,lang_=f430)=>(lang_(h_) && (a_<=h_.p && h_.p<=c_));
const f434=(h_,geen_=f404)=>(geen_(h_) && (h_.D>=5) && (h_.C>=4) && (12<=h_.p && h_.p<=17));
const f435=(h_,m_="♦",geen_=f419)=>(geen_(h_) && (gelijk(h_.n(m_),6)) && (op(h_.q,1)<4));
const f436=(h_,a_=11,c_=14,lang_=f435)=>(lang_(h_) && (a_<=h_.p && h_.p<=c_));
const f437=(h_,a_=15,c_=17,lang_=f435)=>(lang_(h_) && (a_<=h_.p && h_.p<=c_));
const f438=(h_,a_=18,c_=19,lang_=f435)=>(lang_(h_) && (a_<=h_.p && h_.p<=c_));
const f439=(h_,geen_=f419)=>(geen_(h_) && (h_.D>=5) && (h_.C>=4) && (12<=h_.p && h_.p<=17));
const f440=(h_,m_="♦")=>((h_.S<4) && (gelijk(h_.H,4)) && (h_.n(m_)>=5) && (16<=h_.p && h_.p<=19));
const f441=(h_)=>(gelijk(f377(h_,0),"1♣"));
const f442=(h_,f_=f441)=>(f152(h_) && f_(h_));
const f443=(h_,f_=f442)=>(f398(h_) || f_(h_));
const f444=(h_,M_="♥")=>((gelijk(h_.n(M_),4)) && (h_.C>=5) && (16<=h_.p && h_.p<=19));
const f445=(h_,M_="♠")=>((gelijk(h_.n(M_),4)) && (h_.C>=5) && (16<=h_.p && h_.p<=19));
const f446=(h_)=>(h_.bal && (12<=h_.p && h_.p<=13));
const f447=(h_)=>plus("Evenwichtig met 12-13 pt.: 1SA.",((gelijk(max(h_.S,h_.H),4))?" Je vierkaart hoog sla je over: partner heeft er meestal geen, en 1♥ of 1♠ is 16-19 pt.":""));
const f448=(h_)=>((gelijk(h_.C,5)) && (min(h_.l)<=1) && (h_.D<4) && (11<=h_.p && h_.p<=15));
const f449=(h_)=>((gelijk(h_.C,6)) && (11<=h_.p && h_.p<=15));
const f450=(h_)=>((gelijk(h_.C,6)) && (15<=h_.p && h_.p<=17));
const f451=(h_)=>((gelijk(h_.C,6)) && (18<=h_.p && h_.p<=19));
const f452=(h_)=>(gelijk(f377(h_,0),"1♦"));
const f453=(h_)=>((gelijk(h_.D,6)) && (11<=h_.p && h_.p<=14));
const f454=(h_,M_="♥")=>((gelijk(h_.n(M_),4)) && (h_.D>=5) && (16<=h_.p && h_.p<=19));
const f455=(h_,M_="♠")=>((gelijk(h_.n(M_),4)) && (h_.D>=5) && (16<=h_.p && h_.p<=19));
const f456=(h_)=>(h_.bal && (12<=h_.p && h_.p<=13) && (max(h_.S,h_.H)<4));
const f457=(h_)=>((gelijk(h_.D,6)) && (15<=h_.p && h_.p<=17));
const f458=(h_)=>((gelijk(h_.D,6)) && (18<=h_.p && h_.p<=19));
const f459=(h_)=>((gelijk(h_.D,6)) && (gelijk(h_.S,3)) && (15<=h_.p && h_.p<=19) && (som((()=>{const u=[];for(const k_ of "AHVB")u.push((zit(k_,h_.k("♠"))));return u})())>=2) && (h_.H<4));
const f460=(h_)=>(h_.H>=h_.S);
const f461=(h_)=>((gelijk(h_.S,h_.H))?"4-4 in de hoge kleuren: dan bied je altijd 2♥.":"♥ is je langste hoge kleur.");
const f462=(h_)=>(h_.S>h_.H);
const f463=(na_,h_)=>false;
const f464=(na_,h_)=>{var e_=op(P,na_);if((!waar(op(e_,0)(h_)) || f463(na_,h_))){return null;}var ok_=(()=>{const u=[];for(const r_ of op(e_,1))if(waar(op(r_,1)(h_)))u.push(op(r_,0));return u})();return ((gelijk(len(ok_),1))?ok_.pop():null);};
const f465=(h_,m_="♣",M_="♥")=>((h_.n(M_)>=4) && (f199(h_)<=16) && (gelijk(f464(plus("1",m_),h_),plus("1",M_))));
const f466=(h_)=>(f199(h_)<=10);
const f467=(h_)=>f202(h_,"T/m 10 pt. pas je.");
const f468=(h_)=>(11<=f199(h_) && f199(h_)<=12);
const f469=(h_,M_="♥")=>f202(h_,["Met 11-12 pt. nodig je uit met 3",M_,"."].join(''));
const f470=(h_)=>(f199(h_)>=13);
const f471=(h_,M_="♥")=>f202(h_,["Vanaf 13 pt. bied je 4",M_,"."].join(''));
const f472=(h_,m_="♣",M_="♥")=>((gelijk(h_.n(M_),4)) && (12<=h_.p && h_.p<=14) && ((gelijk(f376(h_,false),plus("1",m_))) || ((gelijk(m_,"♣")) && f398(h_))));
const f473=(h_,f_=f472)=>(f152(h_) && f_(h_));
const f474=(h_)=>(gelijk(f199(h_),12));
const f475=(h_)=>f202(h_,"Met 12 pt. heb je een minimum en pas je.");
const f476=(h_,M_="♥")=>f202(h_,["Vanaf 13 pt. neem je de uitnodiging aan met 4",M_,"."].join(''));
const f477=(h_,m_="♣",M_="♠")=>((h_.n(M_)>=4) && (f199(h_)<=16) && (gelijk(f464(plus("1",m_),h_),plus("1",M_))));
const f478=(h_,M_="♠")=>f202(h_,["Met 11-12 pt. nodig je uit met 3",M_,"."].join(''));
const f479=(h_,M_="♠")=>f202(h_,["Vanaf 13 pt. bied je 4",M_,"."].join(''));
const f480=(h_,m_="♣",M_="♠")=>((gelijk(h_.n(M_),4)) && (12<=h_.p && h_.p<=14) && ((gelijk(f376(h_,false),plus("1",m_))) || ((gelijk(m_,"♣")) && f398(h_))));
const f481=(h_,f_=f480)=>(f152(h_) && f_(h_));
const f482=(h_,M_="♠")=>f202(h_,["Vanaf 13 pt. neem je de uitnodiging aan met 4",M_,"."].join(''));
const f483=(h_,m_="♦",M_="♥")=>((h_.n(M_)>=4) && (f199(h_)<=16) && (gelijk(f464(plus("1",m_),h_),plus("1",M_))));
const f484=(h_,m_="♦",M_="♥")=>((gelijk(h_.n(M_),4)) && (12<=h_.p && h_.p<=14) && ((gelijk(f376(h_,false),plus("1",m_))) || ((gelijk(m_,"♣")) && f398(h_))));
const f485=(h_,m_="♦",M_="♠")=>((h_.n(M_)>=4) && (f199(h_)<=16) && (gelijk(f464(plus("1",m_),h_),plus("1",M_))));
const f486=(h_,m_="♦",M_="♠")=>((gelijk(h_.n(M_),4)) && (12<=h_.p && h_.p<=14) && ((gelijk(f376(h_,false),plus("1",m_))) || ((gelijk(m_,"♣")) && f398(h_))));
const f487=(h_,t_)=>{return plus(som((()=>{const u=[];for(const x_ of h_.h)u.push((zit("A",x_)));return u})()),(zit("H",h_.k(t_))));};
const f488=(h_)=>{var k_=f487(h_,"♣");var v_=(zit("V",h_.k("♣")));return ((k_<5) && (gelijk("5♣",op(["5♣","5♦",(waar(v_)?"5♠":"5♥"),"5♣","5♦"],k_))));};
const f489=(h_)=>{var k_=f487(h_,"♣");var a_=som((()=>{const u=[];for(const x_ of h_.h)u.push((zit("A",x_)));return u})());return plus(plus(plus(["RKC met ♣ als troef: ",a_," ",((gelijk(a_,1))?"aas":"azen")].join(''),((zit("H",h_.k("♣")))?" en ♣H":", geen ♣H")),[", dus ",k_," keycard",((gelijk(k_,1))?"":"s"),"."].join('')),((gelijk(k_,2))?[" Met twee keycards vertel je ook over ♣V: die heb je ",((zit("V",h_.k("♣")))?"wel":"niet"),"."].join(''):" 5♣ is 0 of 3, 5♦ is 1 of 4."));};
const f490=(h_)=>{var k_=f487(h_,"♣");var v_=(zit("V",h_.k("♣")));return ((k_<5) && (gelijk("5♦",op(["5♣","5♦",(waar(v_)?"5♠":"5♥"),"5♣","5♦"],k_))));};
const f491=(h_)=>{var k_=f487(h_,"♣");var v_=(zit("V",h_.k("♣")));return ((k_<5) && (gelijk("5♥",op(["5♣","5♦",(waar(v_)?"5♠":"5♥"),"5♣","5♦"],k_))));};
const f492=(h_)=>{var k_=f487(h_,"♣");var v_=(zit("V",h_.k("♣")));return ((k_<5) && (gelijk("5♠",op(["5♣","5♦",(waar(v_)?"5♠":"5♥"),"5♣","5♦"],k_))));};
const f493=(h_)=>((5<=h_.H && h_.H<=6) && (h_.S<4) && (max(h_.D,h_.C)<=4));
const f494=(h_)=>((6<=h_.p && h_.p<=10) && (gelijk(h_.H,5)));
const f495=(h_)=>(8<=h_.p && h_.p<=9);
const f496=(h_,M_="♥")=>(h_.n(M_)>=3);
const f497=(h_,M_="♠")=>(h_.n(M_)>=3);
const f498=(h_,M_="♠")=>(h_.n(M_)<4);
const f499=(h_,M_="♥")=>(h_.n(M_)<4);
const f500=(h_)=>((gelijk(h_.S,4)) && (gelijk(h_.p,22)));
const f501=(h_)=>!((gelijk(h_.S,4)) && (gelijk(h_.p,22)));
const f502=(h_)=>(h_.p<=9);
const f503=(h_,rest_=["♦","♥","♠"],s_="♣")=>((11<=h_.p && h_.p<=15) && alle((()=>{const u=[];for(const x_ of rest_)u.push((3<=h_.n(x_) && h_.n(x_)<=4));return u})()) && (h_.n(s_)<=2));
const f504=(h_,rest_=["♦","♥","♠"])=>((17<=h_.p && h_.p<=20) && (gelijk(som((()=>{const u=[];for(const x_ of rest_)u.push((h_.n(x_)>=5));return u})()),1)) && (max(h_.l)<=6));
const f505=(h_,un_=["♥","♠"],mn_=["♦"])=>((10<=h_.p && h_.p<=15) && een((()=>{const u=[];for(const M_ of un_)u.push((gelijk(h_.n(M_),4)));return u})()) && een((()=>{const u=[];for(const m_ of mn_)u.push((h_.n(m_)>=5));return u})()) && alle((()=>{const u=[];for(const M_ of un_)u.push((h_.n(M_)<5));return u})()));
const f506=(h_)=>((h_.S>=4) && (h_.H>=4) && (plus(h_.S,h_.H)<=9) && (6<=h_.p && h_.p<=10));
const f507=(h_)=>((h_.S>=5) && (h_.H>=5) && (8<=h_.p && h_.p<=11));
const f508=(h_,x_="♦",rest_=["♦","♥","♠"],un_=["♥","♠"])=>((11<=h_.p && h_.p<=15) && (h_.n(x_)>=5) && alle((()=>{const u=[];for(const y_ of rest_)if((!gelijk(y_,x_)))u.push((h_.n(y_)<4));return u})()));
const f509=(h_,x_="♥",rest_=["♦","♥","♠"],un_=["♥","♠"])=>((11<=h_.p && h_.p<=15) && (h_.n(x_)>=5) && alle((()=>{const u=[];for(const y_ of rest_)if((!gelijk(y_,x_)))u.push((h_.n(y_)<4));return u})()));
const f510=(h_,x_="♠",rest_=["♦","♥","♠"],un_=["♥","♠"])=>((11<=h_.p && h_.p<=15) && (h_.n(x_)>=5) && alle((()=>{const u=[];for(const y_ of rest_)if((!gelijk(y_,x_)))u.push((h_.n(y_)<4));return u})()));
const f511=(h_,rest_=["♣","♥","♠"],s_="♦")=>((11<=h_.p && h_.p<=15) && alle((()=>{const u=[];for(const x_ of rest_)u.push((3<=h_.n(x_) && h_.n(x_)<=4));return u})()) && (h_.n(s_)<=2));
const f512=(h_,rest_=["♣","♥","♠"])=>((17<=h_.p && h_.p<=20) && (gelijk(som((()=>{const u=[];for(const x_ of rest_)u.push((h_.n(x_)>=5));return u})()),1)) && (max(h_.l)<=6));
const f513=(h_,un_=["♥","♠"],mn_=["♣"])=>((10<=h_.p && h_.p<=15) && een((()=>{const u=[];for(const M_ of un_)u.push((gelijk(h_.n(M_),4)));return u})()) && een((()=>{const u=[];for(const m_ of mn_)u.push((h_.n(m_)>=5));return u})()) && alle((()=>{const u=[];for(const M_ of un_)u.push((h_.n(M_)<5));return u})()));
const f514=(h_,x_="♣",rest_=["♣","♥","♠"])=>((10<=h_.p && h_.p<=15) && (h_.n(x_)>=5) && alle((()=>{const u=[];for(const y_ of rest_)if((!gelijk(y_,x_)))u.push((h_.n(y_)<4));return u})()));
const f515=(h_,x_="♥",rest_=["♣","♥","♠"],un_=["♥","♠"])=>((11<=h_.p && h_.p<=15) && (h_.n(x_)>=5) && alle((()=>{const u=[];for(const y_ of rest_)if((!gelijk(y_,x_)))u.push((h_.n(y_)<4));return u})()));
const f516=(h_,x_="♠",rest_=["♣","♥","♠"],un_=["♥","♠"])=>((11<=h_.p && h_.p<=15) && (h_.n(x_)>=5) && alle((()=>{const u=[];for(const y_ of rest_)if((!gelijk(y_,x_)))u.push((h_.n(y_)<4));return u})()));
const f517=(h_,rest_=["♣","♦","♠"],s_="♥")=>((11<=h_.p && h_.p<=15) && alle((()=>{const u=[];for(const x_ of rest_)u.push((3<=h_.n(x_) && h_.n(x_)<=4));return u})()) && (h_.n(s_)<=2));
const f518=(h_,rest_=["♣","♦","♠"])=>((17<=h_.p && h_.p<=20) && (gelijk(som((()=>{const u=[];for(const x_ of rest_)u.push((h_.n(x_)>=5));return u})()),1)) && (max(h_.l)<=6));
const f519=(h_,un_=["♠"],mn_=["♣","♦"])=>((10<=h_.p && h_.p<=15) && een((()=>{const u=[];for(const M_ of un_)u.push((gelijk(h_.n(M_),4)));return u})()) && een((()=>{const u=[];for(const m_ of mn_)u.push((h_.n(m_)>=5));return u})()) && alle((()=>{const u=[];for(const M_ of un_)u.push((h_.n(M_)<5));return u})()));
const f520=(h_,o_="♠",r_=[6,10])=>((h_.n(o_)>=5) && (max(h_.C,h_.D)>=5) && (op(r_,0)<=h_.p && h_.p<=op(r_,1)));
const f521=(h_)=>((h_.C>=5) && (h_.D>=5) && (8<=h_.p && h_.p<=11));
const f522=(h_,x_="♣",rest_=["♣","♦","♠"])=>((10<=h_.p && h_.p<=15) && (h_.n(x_)>=5) && alle((()=>{const u=[];for(const y_ of rest_)if((!gelijk(y_,x_)))u.push((h_.n(y_)<4));return u})()));
const f523=(h_,x_="♦",rest_=["♣","♦","♠"])=>((10<=h_.p && h_.p<=15) && (h_.n(x_)>=5) && alle((()=>{const u=[];for(const y_ of rest_)if((!gelijk(y_,x_)))u.push((h_.n(y_)<4));return u})()));
const f524=(h_,x_="♠",rest_=["♣","♦","♠"],un_=["♠"])=>((11<=h_.p && h_.p<=15) && (h_.n(x_)>=5) && alle((()=>{const u=[];for(const y_ of rest_)if((!gelijk(y_,x_)))u.push((h_.n(y_)<4));return u})()));
const f525=(h_,rest_=["♣","♦","♥"],s_="♠")=>((11<=h_.p && h_.p<=15) && alle((()=>{const u=[];for(const x_ of rest_)u.push((3<=h_.n(x_) && h_.n(x_)<=4));return u})()) && (h_.n(s_)<=2));
const f526=(h_,rest_=["♣","♦","♥"])=>((17<=h_.p && h_.p<=20) && (gelijk(som((()=>{const u=[];for(const x_ of rest_)u.push((h_.n(x_)>=5));return u})()),1)) && (max(h_.l)<=6));
const f527=(h_,un_=["♥"],mn_=["♣","♦"])=>((10<=h_.p && h_.p<=15) && een((()=>{const u=[];for(const M_ of un_)u.push((gelijk(h_.n(M_),4)));return u})()) && een((()=>{const u=[];for(const m_ of mn_)u.push((h_.n(m_)>=5));return u})()) && alle((()=>{const u=[];for(const M_ of un_)u.push((h_.n(M_)<5));return u})()));
const f528=(h_,o_="♥",r_=[8,11])=>((h_.n(o_)>=5) && (max(h_.C,h_.D)>=5) && (op(r_,0)<=h_.p && h_.p<=op(r_,1)));
const f529=(h_,x_="♣",rest_=["♣","♦","♥"])=>((10<=h_.p && h_.p<=15) && (h_.n(x_)>=5) && alle((()=>{const u=[];for(const y_ of rest_)if((!gelijk(y_,x_)))u.push((h_.n(y_)<4));return u})()));
const f530=(h_,x_="♦",rest_=["♣","♦","♥"])=>((10<=h_.p && h_.p<=15) && (h_.n(x_)>=5) && alle((()=>{const u=[];for(const y_ of rest_)if((!gelijk(y_,x_)))u.push((h_.n(y_)<4));return u})()));
const f531=(h_,x_="♥",rest_=["♣","♦","♥"])=>((10<=h_.p && h_.p<=15) && (h_.n(x_)>=5) && alle((()=>{const u=[];for(const y_ of rest_)if((!gelijk(y_,x_)))u.push((h_.n(y_)<4));return u})()));
const f532=(h_)=>((h_.S>=4) && (h_.H>=4) && (plus(h_.S,h_.H)<=9) && (10<=h_.p && h_.p<=15));
const f533=(h_)=>((max(h_.S,h_.H)>=6) && (min(h_.S,h_.H)<4) && (max(h_.D,h_.C)<5) && (10<=h_.p && h_.p<=15));
const f534=(h_,M_="♥")=>((gelijk(h_.n(M_),5)) && (h_.n(op({"♥":"♠","♠":"♥"},M_))<4) && (max(h_.C,h_.D)>=4) && (10<=h_.p && h_.p<=15));
const f535=(h_,M_="♠")=>((gelijk(h_.n(M_),5)) && (h_.n(op({"♥":"♠","♠":"♥"},M_))<4) && (max(h_.C,h_.D)>=4) && (10<=h_.p && h_.p<=15));
const f536=(h_)=>((h_.C>=5) && (h_.D>=5) && (10<=h_.p && h_.p<=15));
const f537=(h_)=>((16<=h_.p && h_.p<=18) && h_.bal);
const f538=(h_)=>((11<=h_.p && h_.p<=15) && h_.bal && (max(h_.S,h_.H)<5) && !(gelijk(h_.S,h_.H) && gelijk(h_.H,4)));
const f539=(h_,rest_=["♣","♥","♠"],X_="♦")=>((13<=h_.p && h_.p<=15) && alle((()=>{const u=[];for(const x_ of rest_)u.push((3<=h_.n(x_) && h_.n(x_)<=4));return u})()) && (h_.n(X_)<=2));
const f540=(h_)=>((16<=h_.p && h_.p<=18) && h_.bal && (max(h_.S,h_.H)<5));
const f541=(h_,x_="♥",rest_=["♣","♥","♠"])=>((11<=h_.p && h_.p<=15) && (h_.n(x_)>=5) && alle((()=>{const u=[];for(const y_ of rest_)if((!gelijk(y_,x_)))u.push((h_.n(y_)<4));return u})()) && (len(snij(uniek(h_.k(x_)),uniek("AHV")))>=2));
const f542=(h_,x_="♠",rest_=["♣","♥","♠"])=>((11<=h_.p && h_.p<=15) && (h_.n(x_)>=5) && alle((()=>{const u=[];for(const y_ of rest_)if((!gelijk(y_,x_)))u.push((h_.n(y_)<4));return u})()) && (len(snij(uniek(h_.k(x_)),uniek("AHV")))>=2));
const f543=(h_,x_="♣",rest_=["♣","♥","♠"])=>((12<=h_.p && h_.p<=15) && (h_.n(x_)>=6) && alle((()=>{const u=[];for(const y_ of rest_)if((!gelijk(y_,x_)))u.push((h_.n(y_)<4));return u})()) && (len(snij(uniek(h_.k(x_)),uniek("AHV")))>=2));
const f544=(h_)=>som((()=>{const u=[];for(const k_ of h_.h)u.push(f206(k_));return u})());
const f545=(h_,a_=["♥","♠"])=>((14<=h_.p && h_.p<=18) && alle((()=>{const u=[];for(const x_ of a_)u.push((h_.n(x_)>=5));return u})()) && (!waar(true) || (f544(h_)<=5)));
const f546=(h_,rest_=["♣","♦","♠"],X_="♥")=>((13<=h_.p && h_.p<=15) && alle((()=>{const u=[];for(const x_ of rest_)u.push((3<=h_.n(x_) && h_.n(x_)<=4));return u})()) && (h_.n(X_)<=2));
const f547=(h_,x_="♠",rest_=["♣","♦","♠"])=>((11<=h_.p && h_.p<=15) && (h_.n(x_)>=5) && alle((()=>{const u=[];for(const y_ of rest_)if((!gelijk(y_,x_)))u.push((h_.n(y_)<4));return u})()) && (len(snij(uniek(h_.k(x_)),uniek("AHV")))>=2));
const f548=(h_,x_="♣",rest_=["♣","♦","♠"])=>((12<=h_.p && h_.p<=15) && (h_.n(x_)>=6) && alle((()=>{const u=[];for(const y_ of rest_)if((!gelijk(y_,x_)))u.push((h_.n(y_)<4));return u})()) && (len(snij(uniek(h_.k(x_)),uniek("AHV")))>=2));
const f549=(h_,x_="♦",rest_=["♣","♦","♠"])=>((12<=h_.p && h_.p<=15) && (h_.n(x_)>=6) && alle((()=>{const u=[];for(const y_ of rest_)if((!gelijk(y_,x_)))u.push((h_.n(y_)<4));return u})()) && (len(snij(uniek(h_.k(x_)),uniek("AHV")))>=2));
const f550=(h_,a_=["♣","♠"])=>((14<=h_.p && h_.p<=18) && alle((()=>{const u=[];for(const x_ of a_)u.push((h_.n(x_)>=5));return u})()) && (!waar(true) || (f544(h_)<=5)));
const f551=(h_,a_=["♦","♠"])=>((14<=h_.p && h_.p<=18) && alle((()=>{const u=[];for(const x_ of a_)u.push((h_.n(x_)>=5));return u})()) && (!waar(true) || (f544(h_)<=5)));
const f552=(h_,a_=["♣","♦"])=>((14<=h_.p && h_.p<=18) && alle((()=>{const u=[];for(const x_ of a_)u.push((h_.n(x_)>=5));return u})()) && (!waar(true) || (f544(h_)<=5)));
const f553=(h_,rest_=["♣","♦","♥"],X_="♠")=>((13<=h_.p && h_.p<=15) && alle((()=>{const u=[];for(const x_ of rest_)u.push((3<=h_.n(x_) && h_.n(x_)<=4));return u})()) && (h_.n(X_)<=2));
const f554=(h_,x_="♣",rest_=["♣","♦","♥"])=>((12<=h_.p && h_.p<=15) && (h_.n(x_)>=6) && alle((()=>{const u=[];for(const y_ of rest_)if((!gelijk(y_,x_)))u.push((h_.n(y_)<4));return u})()) && (len(snij(uniek(h_.k(x_)),uniek("AHV")))>=2));
const f555=(h_,x_="♦",rest_=["♣","♦","♥"])=>((12<=h_.p && h_.p<=15) && (h_.n(x_)>=6) && alle((()=>{const u=[];for(const y_ of rest_)if((!gelijk(y_,x_)))u.push((h_.n(y_)<4));return u})()) && (len(snij(uniek(h_.k(x_)),uniek("AHV")))>=2));
const f556=(h_,x_="♥",rest_=["♣","♦","♥"])=>((12<=h_.p && h_.p<=15) && (h_.n(x_)>=6) && alle((()=>{const u=[];for(const y_ of rest_)if((!gelijk(y_,x_)))u.push((h_.n(y_)<4));return u})()) && (len(snij(uniek(h_.k(x_)),uniek("AHV")))>=2));
const f557=(h_,a_=["♣","♥"])=>((14<=h_.p && h_.p<=18) && alle((()=>{const u=[];for(const x_ of a_)u.push((h_.n(x_)>=5));return u})()) && (!waar(true) || (f544(h_)<=5)));
const f558=(h_,a_=["♦","♥"])=>((14<=h_.p && h_.p<=18) && alle((()=>{const u=[];for(const x_ of a_)u.push((h_.n(x_)>=5));return u})()) && (!waar(true) || (f544(h_)<=5)));
const f559=(h_,s_="♣")=>((h_.n(s_)<5) && (max(h_.l)<=5));
const f560=(h_,x_,A_=["♦","♥","♠"])=>((h_.n(x_)>=4) && alle((()=>{const u=[];for(const y_ of A_)if((!gelijk(y_,x_)))u.push((h_.n(y_)<h_.n(x_)));return u})()));
const f561=(h_,x_="♦",lang_=f560)=>((h_.p<=7) && lang_(h_,x_));
const f562=(h_,x_="♥",lang_=f560)=>((h_.p<=7) && lang_(h_,x_));
const f563=(h_,x_="♠",lang_=f560)=>((h_.p<=7) && lang_(h_,x_));
const f564=(h_,s_="♦")=>((h_.n(s_)<5) && (max(h_.l)<=5));
const f565=(h_,x_,A_=["♣","♥","♠"])=>((h_.n(x_)>=4) && alle((()=>{const u=[];for(const y_ of A_)if((!gelijk(y_,x_)))u.push((h_.n(y_)<h_.n(x_)));return u})()));
const f566=(h_,x_="♣",lang_=f565)=>((h_.p<=7) && lang_(h_,x_));
const f567=(h_,x_="♥",lang_=f565)=>((h_.p<=7) && lang_(h_,x_));
const f568=(h_,x_="♠",lang_=f565)=>((h_.p<=7) && lang_(h_,x_));
const f569=(h_,s_="♥")=>((h_.n(s_)<5) && (max(h_.l)<=5));
const f570=(h_,x_,A_=["♣","♦","♠"])=>((h_.n(x_)>=4) && alle((()=>{const u=[];for(const y_ of A_)if((!gelijk(y_,x_)))u.push((h_.n(y_)<h_.n(x_)));return u})()));
const f571=(h_,x_="♣",lang_=f570)=>((h_.p<=7) && lang_(h_,x_));
const f572=(h_,x_="♦",lang_=f570)=>((h_.p<=7) && lang_(h_,x_));
const f573=(h_,x_="♠",lang_=f570)=>((h_.p<=7) && lang_(h_,x_));
const f574=(h_,s_="♠")=>((h_.n(s_)<5) && (max(h_.l)<=5));
const f575=(h_,x_,A_=["♣","♦","♥"])=>((h_.n(x_)>=4) && alle((()=>{const u=[];for(const y_ of A_)if((!gelijk(y_,x_)))u.push((h_.n(y_)<h_.n(x_)));return u})()));
const f576=(h_,x_="♣",lang_=f575)=>((h_.p<=7) && lang_(h_,x_));
const f577=(h_,x_="♦",lang_=f575)=>((h_.p<=7) && lang_(h_,x_));
const f578=(h_,x_="♥",lang_=f575)=>((h_.p<=7) && lang_(h_,x_));
const f579=(h_)=>(max(h_.l)<=6);
const f580=(h_,y_="♦")=>((h_.p<=7) && (h_.n(y_)<=3));
const f581=(h_,y_="♥")=>((h_.p<=7) && (h_.n(y_)<=3));
const f582=(h_,y_="♠")=>((h_.p<=7) && (h_.n(y_)<=3));
const f583=(h_,m_="♦")=>((h_.p<=7) && (h_.n(m_)>=3) && (max(h_.S,h_.H)<=3));
const f584=(h_,m_="♦")=>((h_.p<=7) && (h_.n(m_)<=2) && (min(h_.S,h_.H)>=4));
const f585=(h_,m_="♣")=>((h_.p<=7) && (h_.n(m_)>=3) && (max(h_.S,h_.H)<=3));
const f586=(h_,m_="♣")=>((h_.p<=7) && (h_.n(m_)<=2) && (min(h_.S,h_.H)>=4));
const f587=(h_)=>((h_.C>=5) && (h_.D<5));
const f588=(h_)=>((h_.D>=5) && (h_.C<5));
const f589=(h_,M_="♠")=>((h_.p<=7) && (h_.n(M_)>=4));
const f590=(h_,M_="♠")=>((h_.p<=7) && (h_.n(M_)<=2) && (min(h_.C,h_.D)>=3));
const f591=(h_,M_="♥")=>((h_.p<=7) && (h_.n(M_)>=4));
const f592=(h_,M_="♥")=>((h_.p<=7) && (h_.n(M_)<=2) && (min(h_.C,h_.D)>=3));
const f593=(h_)=>((h_.p<=7) && (h_.H>=3) && (h_.H>h_.S));
const f594=(h_)=>((h_.p<=7) && (h_.S>=3) && (h_.S>h_.H));
const f595=(h_)=>((h_.p<=7) && (gelijk(h_.S,h_.H)));
const f596=(h_)=>((8<=h_.p && h_.p<=11) && (h_.H>=4) && (h_.H>h_.S));
const f597=(h_)=>((8<=h_.p && h_.p<=11) && (h_.S>=4) && (h_.S>h_.H));
const f598=(h_)=>(h_.H>h_.S);
const f599=(h_)=>((h_.p<=7) || ((8<=h_.p && h_.p<=11) && (h_.H<=2)));
const f600=(h_)=>plus("2♥: partner past met ♥ of verbetert naar 2♠.",((h_.p>=8)?" Met 2♠ zou je kansen op de manche in ♥ beloven, en daar heb je geen steun.":""));
const f601=(h_)=>((8<=h_.p && h_.p<=11) && (h_.H>=3) && (h_.S<=2));
const f602=(h_)=>(12<=h_.p && h_.p<=15);
const f603=(h_)=>(h_.H>=6);
const f604=(h_)=>(h_.S>=6);
const f605=(h_,M_="♥")=>(((2<=h_.n(M_) && h_.n(M_)<4) && (h_.p<=9)) || ((h_.n(M_)>=4) && (h_.p<=5)));
const f606=(h_,M_="♥")=>(((gelijk(h_.n(M_),3)) && (h_.p>=6))?["Voor 3",M_," heb je een 4 krt. nodig: je speelt 2",M_,"."].join(''):["Te zwak om verder te gaan: je speelt 2",M_,"."].join(''));
const f607=(h_,M_="♥")=>((h_.n(M_)>=4) && (6<=h_.p && h_.p<=9));
const f608=(h_,M_="♥")=>((h_.n(M_)<=2) && (10<=h_.p && h_.p<=14));
const f609=(h_,M_="♥")=>((h_.n(M_)<=1) && (min(h_.C,h_.D)>=3) && (h_.p<=9));
const f610=(h_)=>((h_.C>=4) && (h_.D<4));
const f611=(h_)=>((h_.D>=4) && (h_.C<4));
const f612=(h_,M_="♠")=>(((2<=h_.n(M_) && h_.n(M_)<4) && (h_.p<=9)) || ((h_.n(M_)>=4) && (h_.p<=5)));
const f613=(h_,M_="♠")=>(((gelijk(h_.n(M_),3)) && (h_.p>=6))?["Voor 3",M_," heb je een 4 krt. nodig: je speelt 2",M_,"."].join(''):["Te zwak om verder te gaan: je speelt 2",M_,"."].join(''));
const f614=(h_,M_="♠")=>((h_.n(M_)>=4) && (6<=h_.p && h_.p<=9));
const f615=(h_,M_="♠")=>((h_.n(M_)<=2) && (10<=h_.p && h_.p<=14));
const f616=(h_,M_="♠")=>((h_.n(M_)<=1) && (min(h_.C,h_.D)>=3) && (h_.p<=9));
const f617=(h_)=>((max(h_.l)<=6) && (h_.p<=11));
const f618=(h_)=>(h_.C>h_.D);
const f619=(h_)=>(h_.D>h_.C);
const f620=(h_,X_="♦")=>((h_.n(X_)<=4) && (max(h_.l)<=6));
const f621=(h_,rest_=["♣","♥","♠"])=>(()=>{const u=[];for(const x_ of rest_)if((h_.n(x_)>=4))u.push(x_);return u})();
const f622=(h_,x_="♥",l4_=f621)=>((h_.p<=7) && (gelijk(l4_(h_),[x_])));
const f623=(h_,x_="♠",l4_=f621)=>((h_.p<=7) && (gelijk(l4_(h_),[x_])));
const f624=(h_,l4_=f621,X_="♦")=>((h_.p<=7) && (gelijk(len(l4_(h_)),1)) && ((x=>"♣♦♥♠".indexOf(x))(op(l4_(h_),0))<(x=>"♣♦♥♠".indexOf(x))(X_)));
const f625=(h_,x_="♣",l4_=f621)=>((8<=h_.p && h_.p<=11) && (gelijk(l4_(h_),[x_])));
const f626=(h_,x_="♥",l4_=f621)=>((8<=h_.p && h_.p<=11) && (gelijk(l4_(h_),[x_])));
const f627=(h_,x_="♠",l4_=f621)=>((8<=h_.p && h_.p<=11) && (gelijk(l4_(h_),[x_])));
const f628=(h_,X_="♦")=>((12<=h_.p && h_.p<=15) && h_.bal && h_.st(X_) && (max(h_.S,h_.H)<((!gelijk(X_,"♦"))?4:4)));
const f629=(h_,X_="♦")=>((12<=h_.p && h_.p<=15) && h_.bal && h_.nost(X_) && (max(h_.S,h_.H)<4));
const f630=(h_,x_,rest_=["♣","♥","♠"])=>(gelijk((()=>{const u=[];for(const y_ of rest_)if((h_.n(y_)>=4))u.push(y_);return u})(),[x_]));
const f631=(h_,een4_=f630)=>((h_.p<=7) && een4_(h_,"♣"));
const f632=(h_,X_="♦",y_="♥")=>((11<=h_.p && h_.p<=13) && h_.bal && h_.st(X_) && (h_.n(y_)<=2) && (max(h_.l)<5));
const f633=(h_,X_="♦",y_="♥")=>((14<=h_.p && h_.p<=15) && h_.bal && h_.st(X_) && (h_.n(y_)<=2) && (max(h_.l)<5));
const f634=(h_,X_="♦",y_="♠")=>((11<=h_.p && h_.p<=13) && h_.bal && h_.st(X_) && (h_.n(y_)<=2) && (max(h_.l)<5));
const f635=(h_,X_="♦",y_="♠")=>((14<=h_.p && h_.p<=15) && h_.bal && h_.st(X_) && (h_.n(y_)<=2) && (max(h_.l)<5));
const f636=(h_,X_="♥")=>((h_.n(X_)<=4) && (max(h_.l)<=6));
const f637=(h_,rest_=["♣","♦","♠"])=>(()=>{const u=[];for(const x_ of rest_)if((h_.n(x_)>=4))u.push(x_);return u})();
const f638=(h_,x_="♠",l4_=f637)=>((h_.p<=7) && (gelijk(l4_(h_),[x_])));
const f639=(h_,l4_=f637,X_="♥")=>((h_.p<=7) && (gelijk(len(l4_(h_)),1)) && ((x=>"♣♦♥♠".indexOf(x))(op(l4_(h_),0))<(x=>"♣♦♥♠".indexOf(x))(X_)));
const f640=(h_,x_="♣",l4_=f637)=>((8<=h_.p && h_.p<=11) && (gelijk(l4_(h_),[x_])));
const f641=(h_,x_="♦",l4_=f637)=>((8<=h_.p && h_.p<=11) && (gelijk(l4_(h_),[x_])));
const f642=(h_,x_="♠",l4_=f637)=>((8<=h_.p && h_.p<=11) && (gelijk(l4_(h_),[x_])));
const f643=(h_,X_="♥")=>((12<=h_.p && h_.p<=15) && h_.bal && h_.st(X_) && (max(h_.S,h_.H)<((!gelijk(X_,"♦"))?4:4)));
const f644=(h_,X_="♥")=>((12<=h_.p && h_.p<=15) && h_.bal && h_.nost(X_) && (max(h_.S,h_.H)<4));
const f645=(h_,x_,rest_=["♣","♦","♠"])=>(gelijk((()=>{const u=[];for(const y_ of rest_)if((h_.n(y_)>=4))u.push(y_);return u})(),[x_]));
const f646=(h_,een4_=f645)=>((h_.p<=7) && een4_(h_,"♣"));
const f647=(h_,x_="♦",een4_=f645)=>((h_.p<=7) && een4_(h_,x_));
const f648=(h_,X_="♥",y_="♠")=>((11<=h_.p && h_.p<=13) && h_.bal && h_.st(X_) && (h_.n(y_)<=2) && (max(h_.l)<5));
const f649=(h_,X_="♥",y_="♠")=>((14<=h_.p && h_.p<=15) && h_.bal && h_.st(X_) && (h_.n(y_)<=2) && (max(h_.l)<5));
const f650=(h_,X_="♠")=>((h_.n(X_)<=4) && (max(h_.l)<=6));
const f651=(h_,rest_=["♣","♦","♥"])=>(()=>{const u=[];for(const x_ of rest_)if((h_.n(x_)>=4))u.push(x_);return u})();
const f652=(h_,l4_=f651,X_="♠")=>((h_.p<=7) && (gelijk(len(l4_(h_)),1)) && ((x=>"♣♦♥♠".indexOf(x))(op(l4_(h_),0))<(x=>"♣♦♥♠".indexOf(x))(X_)));
const f653=(h_,x_="♣",l4_=f651)=>((8<=h_.p && h_.p<=11) && (gelijk(l4_(h_),[x_])));
const f654=(h_,x_="♦",l4_=f651)=>((8<=h_.p && h_.p<=11) && (gelijk(l4_(h_),[x_])));
const f655=(h_,x_="♥",l4_=f651)=>((8<=h_.p && h_.p<=11) && (gelijk(l4_(h_),[x_])));
const f656=(h_,X_="♠")=>((12<=h_.p && h_.p<=15) && h_.bal && h_.st(X_) && (max(h_.S,h_.H)<((!gelijk(X_,"♦"))?4:4)));
const f657=(h_,X_="♠")=>((12<=h_.p && h_.p<=15) && h_.bal && h_.nost(X_) && (max(h_.S,h_.H)<4));
const f658=(h_,x_,rest_=["♣","♦","♥"])=>(gelijk((()=>{const u=[];for(const y_ of rest_)if((h_.n(y_)>=4))u.push(y_);return u})(),[x_]));
const f659=(h_,een4_=f658)=>((h_.p<=7) && een4_(h_,"♣"));
const f660=(h_,x_="♦",een4_=f658)=>((h_.p<=7) && een4_(h_,x_));
const f661=(h_,x_="♥",een4_=f658)=>((h_.p<=7) && een4_(h_,x_));
const f662=(h_,kw_)=>(waar(f398(h_))?"1♣":f377(h_,kw_));
const f663=(b_,kw_)=>{var w_=(h_)=>{if((zit(b_,{"2♣":"6-10 pt. met 4/4 of 5/4 in de hoge kleuren: zwakke 2♣.","2♦":"6 krt. hoog en 9-11 pt.: Multi. Dat gaat voor de regel van 20.","1SA":"Evenwichtig met 14-17 pt.","2SA":"Evenwichtig met 20-22 pt.","1♠":"5+ krt. ♠ en genoeg om te openen (12 pt. of de regel van 20).","1♥":"5+ krt. ♥ en genoeg om te openen (12 pt. of de regel van 20).","1♦":"Geen 5 krt. hoog en niet geschikt voor 1SA: 1♦ met 4+ krt. ♦.","1♣":"Geen 5 krt. hoog en niet geschikt voor 1SA: 1♣."}))){return op({"2♣":"6-10 pt. met 4/4 of 5/4 in de hoge kleuren: zwakke 2♣.","2♦":"6 krt. hoog en 9-11 pt.: Multi. Dat gaat voor de regel van 20.","1SA":"Evenwichtig met 14-17 pt.","2SA":"Evenwichtig met 20-22 pt.","1♠":"5+ krt. ♠ en genoeg om te openen (12 pt. of de regel van 20).","1♥":"5+ krt. ♥ en genoeg om te openen (12 pt. of de regel van 20).","1♦":"Geen 5 krt. hoog en niet geschikt voor 1SA: 1♦ met 4+ krt. ♦.","1♣":"Geen 5 krt. hoog en niet geschikt voor 1SA: 1♣."},b_);}if((gelijk(b_,"pas"))){if((waar(kw_) && (max(h_.S,h_.H)>=5) && (h_.p>=6))){return "Kwetsbaar moet een 2♥/2♠-opening 10-11 pt. met een 5 krt. zijn. Hier pas je dus.";}return "Geen openingskracht en geen hand voor een zwakke opening: passen.";}var n_=max(h_.S,h_.H);return plus([n_," krt. ",op(b_,1)," en ",h_.p," pt.: Zwakke 2♥/2♠."].join(''),(waar(kw_)?" Kwetsbaar is dat 10-11 pt. met precies een 5 krt.":" Niet kwetsbaar mag dat met 6-11 pt. en een 5 krt., of 6-8 pt. en een 6 krt."));};return w_;};
const f664=(h_)=>((h_.p<=11) && !waar(h_.r20) && (max(h_.l)<=((h_.p>=6)?5:6)) && !((h_.p>=9) && (max(h_.S,h_.H)>=5)));
const f665=(h_,s_="♣",a_="♦")=>((12<=h_.p && h_.p<=14) && (max(h_.S,h_.H)<5) && (max(h_.l)<=5) && (h_.n(s_)>=((gelijk(s_,"♣"))?3:4)) && (h_.n(s_)>h_.n(a_)));
const f666=(h_,s_="♦",a_="♣")=>((12<=h_.p && h_.p<=14) && (max(h_.S,h_.H)<5) && (max(h_.l)<=5) && (h_.n(s_)>=((gelijk(s_,"♣"))?3:4)) && (h_.n(s_)>h_.n(a_)));
const f667=(h_,s_="♥")=>((12<=h_.p && h_.p<=15) && (gelijk(h_.n(s_),5)) && (max((()=>{const u=[];for(const x_ of "♠♥♦♣")if((!gelijk(x_,s_)))u.push(h_.n(x_));return u})())<=4));
const f668=(h_,s_="♠")=>((12<=h_.p && h_.p<=15) && (gelijk(h_.n(s_),5)) && (max((()=>{const u=[];for(const x_ of "♠♥♦♣")if((!gelijk(x_,s_)))u.push(h_.n(x_));return u})())<=4));
const f669=(h_)=>((15<=h_.p && h_.p<=17) && h_.bal && (max(h_.S,h_.H)<5));
const f670=(h_,s_="♦")=>((6<=h_.p && h_.p<=10) && (gelijk(h_.n(s_),6)) && alle((()=>{const u=[];for(const M_ of "♥♠")if((!gelijk(M_,s_)))u.push((h_.n(M_)<4));return u})()));
const f671=(h_,s_="♥")=>((6<=h_.p && h_.p<=10) && (gelijk(h_.n(s_),6)) && alle((()=>{const u=[];for(const M_ of "♥♠")if((!gelijk(M_,s_)))u.push((h_.n(M_)<4));return u})()));
const f672=(h_,s_="♠")=>((6<=h_.p && h_.p<=10) && (gelijk(h_.n(s_),6)) && alle((()=>{const u=[];for(const M_ of "♥♠")if((!gelijk(M_,s_)))u.push((h_.n(M_)<4));return u})()));
const f673=(h_,z_)=>((h_.p<=8) && (max(h_.l)<=5) && ((zit("SA",z_)) || (h_.n(op(z_,2))<=2)));
const openen=f662,owhy=f663,openhand=f463,stil=f664,OPENT={"(1♣)":f665,"(1♦)":f666,"(1♥)":f667,"(1♠)":f668,"(1SA sterk)":f669,"(2♦ zwak)":f670,"(2♥)":f671,"(2♠)":f672},zstil=f673,als={"(1♣) > dbl > 1♦": "(1♣) > dbl > zonder sprong", "(1♣) > dbl > 2♦": "(1♣) > dbl > met sprong", "(1♣) > dbl > 1♥": "(1♣) > dbl > zonder sprong", "(1♣) > dbl > 2♥": "(1♣) > dbl > met sprong", "(1♣) > dbl > 1♠": "(1♣) > dbl > zonder sprong", "(1♣) > dbl > 2♠": "(1♣) > dbl > met sprong", "(1♣) > dbl > 2♣": "(1♣) > dbl > cuebid", "(1♦) > dbl > 2♣": "(1♦) > dbl > zonder sprong", "(1♦) > dbl > 3♣": "(1♦) > dbl > met sprong", "(1♦) > dbl > 1♥": "(1♦) > dbl > zonder sprong", "(1♦) > dbl > 2♥": "(1♦) > dbl > met sprong", "(1♦) > dbl > 1♠": "(1♦) > dbl > zonder sprong", "(1♦) > dbl > 2♠": "(1♦) > dbl > met sprong", "(1♦) > dbl > 2♦": "(1♦) > dbl > cuebid", "(1♥) > dbl > 2♣": "(1♥) > dbl > zonder sprong", "(1♥) > dbl > 3♣": "(1♥) > dbl > met sprong", "(1♥) > dbl > 2♦": "(1♥) > dbl > zonder sprong", "(1♥) > dbl > 3♦": "(1♥) > dbl > met sprong", "(1♥) > dbl > 1♠": "(1♥) > dbl > zonder sprong", "(1♥) > dbl > 2♠": "(1♥) > dbl > met sprong", "(1♥) > dbl > 2♥": "(1♥) > dbl > cuebid", "(1♠) > dbl > 2♣": "(1♠) > dbl > zonder sprong", "(1♠) > dbl > 3♣": "(1♠) > dbl > met sprong", "(1♠) > dbl > 2♦": "(1♠) > dbl > zonder sprong", "(1♠) > dbl > 3♦": "(1♠) > dbl > met sprong", "(1♠) > dbl > 2♥": "(1♠) > dbl > zonder sprong", "(1♠) > dbl > 3♥": "(1♠) > dbl > met sprong", "(1♠) > dbl > 2♠": "(1♠) > dbl > cuebid", "(1♣) > 1♦ > 2♦": "(1♣) > 1♦ > steun", "(1♣) > 1♦ > 2♣": "(1♣) > 1♦ > cuebid", "(1♣) > 1♦ > 1♥": "(1♣) > 1♦ > nieuwe kleur", "(1♣) > 1♦ > 1♠": "(1♣) > 1♦ > nieuwe kleur", "(1♣) > 1♥ > 2♥": "(1♣) > 1♥ > steun", "(1♣) > 1♥ > 2♣": "(1♣) > 1♥ > cuebid", "(1♣) > 1♥ > 2♦": "(1♣) > 1♥ > nieuwe kleur", "(1♣) > 1♥ > 1♠": "(1♣) > 1♥ > nieuwe kleur", "(1♣) > 1♠ > 2♠": "(1♣) > 1♠ > steun", "(1♣) > 1♠ > 2♣": "(1♣) > 1♠ > cuebid", "(1♣) > 1♠ > 2♦": "(1♣) > 1♠ > nieuwe kleur", "(1♣) > 1♠ > 2♥": "(1♣) > 1♠ > nieuwe kleur", "(1♦) > 1♥ > 2♥": "(1♦) > 1♥ > steun", "(1♦) > 1♥ > 2♦": "(1♦) > 1♥ > cuebid", "(1♦) > 1♥ > 2♣": "(1♦) > 1♥ > nieuwe kleur", "(1♦) > 1♥ > 1♠": "(1♦) > 1♥ > nieuwe kleur", "(1♦) > 1♠ > 2♠": "(1♦) > 1♠ > steun", "(1♦) > 1♠ > 2♦": "(1♦) > 1♠ > cuebid", "(1♦) > 1♠ > 2♣": "(1♦) > 1♠ > nieuwe kleur", "(1♦) > 1♠ > 2♥": "(1♦) > 1♠ > nieuwe kleur", "(1♥) > 1♠ > 2♠": "(1♥) > 1♠ > steun", "(1♥) > 1♠ > 2♥": "(1♥) > 1♠ > cuebid", "(1♥) > 1♠ > 2♣": "(1♥) > 1♠ > nieuwe kleur", "(1♥) > 1♠ > 2♦": "(1♥) > 1♠ > nieuwe kleur", "(1♣) > 1SA > 2♦": "(1♣) > 1SA > bekende kleur", "(1♣) > 1SA > 2♥": "(1♣) > 1SA > onbekende kleur", "(1♣) > 1SA > 2♣": "(1♣) > 1SA > cuebid", "(1♦) > 1SA > 2♣": "(1♦) > 1SA > bekende kleur", "(1♦) > 1SA > 2♥": "(1♦) > 1SA > onbekende kleur", "(1♦) > 1SA > 2♦": "(1♦) > 1SA > cuebid", "(1♥) > 1SA > 2♠": "(1♥) > 1SA > bekende kleur", "(1♥) > 1SA > 2♣": "(1♥) > 1SA > onbekende kleur", "(1♥) > 1SA > 2♥": "(1♥) > 1SA > cuebid", "(1♠) > 1SA > 2♥": "(1♠) > 1SA > bekende kleur", "(1♠) > 1SA > 2♣": "(1♠) > 1SA > onbekende kleur", "(1♠) > 1SA > 2♠": "(1♠) > 1SA > cuebid", "(2♦ zwak) > 2♥ > 3♥": "(2♦ zwak) > 2♥ > steun", "(2♦ zwak) > 2♥ > 3♦": "(2♦ zwak) > 2♥ > cuebid", "(2♦ zwak) > 2♥ > 3♣": "(2♦ zwak) > 2♥ > nieuwe kleur", "(2♦ zwak) > 2♥ > 2♠": "(2♦ zwak) > 2♥ > nieuwe kleur", "(2♦ zwak) > 2♠ > 3♠": "(2♦ zwak) > 2♠ > steun", "(2♦ zwak) > 2♠ > 3♦": "(2♦ zwak) > 2♠ > cuebid", "(2♦ zwak) > 2♠ > 3♣": "(2♦ zwak) > 2♠ > nieuwe kleur", "(2♦ zwak) > 2♠ > 3♥": "(2♦ zwak) > 2♠ > nieuwe kleur", "(2♥) > dbl > 2SA > 3♣ > 3♦": "(2♥) > dbl > 2SA > 3♣ > beste kleur", "(2♥) > 2♠ > 3♠": "(2♥) > 2♠ > steun", "(2♥) > 2♠ > 3♥": "(2♥) > 2♠ > cuebid", "(2♥) > 2♠ > 3♣": "(2♥) > 2♠ > nieuwe kleur", "(2♥) > 2♠ > 3♦": "(2♥) > 2♠ > nieuwe kleur", "(2♠) > dbl > 2SA > 3♣ > 3♦": "(2♠) > dbl > 2SA > 3♣ > beste kleur", "(2♠) > dbl > 2SA > 3♣ > 3♥": "(2♠) > dbl > 2SA > 3♣ > beste kleur"};
const P={"1SA":[f22,[["2♣",f23,"Een vierkaart hoog en 8-9 pt.: Stayman. Vanaf 10 pt. zou je 3♣ bieden."],["2♣",f24,"Geen vierkaart hoog, wel 9 pt.: inviteren gaat via 2♣ en daarna 2SA."],["2♣",f25,"Zwakke 4-4-4-1: Garbage Stayman. Je past op elk antwoord op 2-niveau."],["2♦",f26,"Een 5+ krt. ♥: Jacoby. Je biedt de kleur eronder, met elke kracht."],["2♥",f27,"Een 5+ krt. ♠: Jacoby. Je biedt de kleur eronder, met elke kracht."],["2♠",f28,"Zwak met een 6 krt. ♣: transfer. Je speelt liever in ♣ dan in SA."],["2SA",f29,"Zwak met een 6 krt. ♦: 2SA is de transfer voor ♦."],["3♣",f30,"Een vierkaart hoog en 10+ pt.: altijd Niemeijer. 2♣ is hooguit 9 pt."],["3♦",f31,"5 krt. ♥ met 4 krt. ♠ en manchekracht: 3♦, daarna 3SA om de 5-4 te tonen."],["3♥",f32,"5 krt. ♠ met 4 krt. ♥ en manchekracht: 3♥, daarna 3SA om de 5-4 te tonen."],["pas",f33,"Te zwak om iets te vragen en geen lange kleur: passen."],["2♣",f34,"5-4 in ♥ en ♠ en hooguit 9 pt.: eerst 2♣. Vanaf 10 pt. bied je 3♦ of 3♥."],["3SA",f35,"11-15 pt. zonder vierkaart hoog: gewoon 3SA."],["4SA",f36,"Vlak met 16-17 pt.: 4SA nodigt uit voor 6SA. Het vraagt geen azen."],["6SA",f37,"Vlak met 18+ pt.: samen heb je minstens 32 pt., dus 6SA."],["3♦",f38,"5-5 met ♥ en 9+ pt.: 3♦. Je tweede kleur bied je daarna."],["3♥",f39,f40]]],
"1SA > 2♣":[f41,[["3♣",f42,"5 krt. ♥ met 14-15 pt.: 3♣."],["3♥",f43,"5 krt. ♥ met 16-17 pt.: 3♥."],["3♦",f44,"5 krt. ♠ met 14-15 pt.: 3♦."],["3♠",f45,"5 krt. ♠ met 16-17 pt.: 3♠."],["2♥",f46,"4 krt. ♥. Heb je er ook 4 krt. ♠ bij, dan bied je toch eerst 2♥."],["2♠",f47,"4 krt. ♠ en geen 4 krt. ♥."],["2♦",f48,"Geen vierkaart hoog: 2♦."]]],
"1SA > 2♣ > 2♦":[f49,[["pas",f6,"Zwakke 4-4-4-1: je was alleen op de vlucht uit 1SA, dus je past."],["2♥",f50,"Zwak met 5 krt. ♥: om te spelen."],["2♠",f51,"Zwak met 5 krt. ♠: om te spelen."],["2SA",f52,"8-9 pt. en geen fit gevonden: inviteren met 2SA."],["3♥",f53,"8-9 pt. met 5 krt. ♥ en 4 krt. in de andere hoge kleur: inviterend."],["3♠",f54,"8-9 pt. met 5 krt. ♠ en 4 krt. in de andere hoge kleur: inviterend."]]],
"1SA > 2♣ > 2♥":[f49,[["pas",f55,"Zwak: 2♥ is een prima eindstation."],["3♥",f56,"Fit in ♥ met 8-9 pt.: inviteren."],["2♠",f57,"Geen fit in ♥, wel 4 krt. ♠ met 8-9 pt.: 2♠ is inviterend."],["2SA",f58,"Geen fit in ♥ en geen 4 krt. ♠: inviteren met 2SA."]]],
"1SA > 2♣ > 2♠":[f49,[["pas",f55,"Zwak: 2♠ is een prima eindstation."],["3♠",f59,"Fit in ♠ met 8-9 pt.: inviteren."],["2SA",f60,"Geen fit in ♠: inviteren met 2SA."]]],
"1SA > 2♣ > 2♦ > 2SA":[f61,[["pas",f62,"Partner inviteert met 8-9 pt. Met 14-16 pt. neem je dat niet aan."],["3SA",f63,"Partner inviteert met 8-9 pt. Met 16 goede of 17 pt. bied je de manche."]]],
"1SA > 2♣ > 2♥ > 2SA":[f64,[["pas",f62,"Partner inviteert met 8-9 pt. Met 14-16 pt. neem je dat niet aan."],["3SA",f63,"Partner inviteert met 8-9 pt. Met 16 goede of 17 pt. bied je de manche."]]],
"1SA > 2♣ > 2♠ > 2SA":[f65,[["pas",f62,"Partner inviteert met 8-9 pt. Met 14-16 pt. neem je dat niet aan."],["3SA",f63,"Partner inviteert met 8-9 pt. Met 16 goede of 17 pt. bied je de manche."]]],
"1SA > 2♣ > 2♥ > 2♠":[f66,[["pas",f67,"4 krt. ♠ mee, maar minimum: passen op de fit."],["4♠",f68,"4 krt. ♠ mee en maximum: de manche in ♠."],["2SA",f69,"Geen 4 krt. ♠ en minimum: 2SA."],["3SA",f70,"Geen 4 krt. ♠ maar wel maximum: 3SA."]]],
"1SA > 2♦":[f41,[["3♥",f71,"4 krt. ♥ en 17 pt.: met een sprong laat je de mooie steun zien."],["2♥",f72,"Gewoon de transfer aannemen. Springen doe je alleen met 4 krt. ♥ én 17 pt."]]],
"1SA > 2♦ > 2♥":[f74,[["pas",f75,"0-7 pt.: de transfer was genoeg, je past."],["2SA",f76,"5 krt. ♥ en 8-9 pt.: inviteren."],["3SA",f77,"5 krt. ♥ en 10-14 pt.: 3SA."],["3♥",f78,"6 krt. ♥ en 8-9 pt.: inviteren in je eigen kleur."],["4♥",f79,"6 krt. ♥ en 10+ pt.: partner heeft minstens 2 kaarten mee, dus de manche."]]],
"1SA > 2♥":[f41,[["3♠",f80,"4 krt. ♠ en 17 pt.: met een sprong laat je de mooie steun zien."],["2♠",f81,"Gewoon de transfer aannemen. Springen doe je alleen met 4 krt. ♠ én 17 pt."]]],
"1SA > 2♥ > 2♠":[f82,[["pas",f75,"0-7 pt.: de transfer was genoeg, je past."],["2SA",f83,"5 krt. ♠ en 8-9 pt.: inviteren."],["3SA",f84,"5 krt. ♠ en 10-14 pt.: 3SA."],["3♠",f85,"6 krt. ♠ en 8-9 pt.: inviteren in je eigen kleur."],["4♠",f86,"6 krt. ♠ en 10+ pt.: partner heeft minstens 2 kaarten mee, dus de manche."]]],
"1SA > 2♠":[f41,[["2SA",f88,"3+ krt. ♣ met minstens de vrouw: je toont goede steun."],["3♣",f89,"Te weinig ♣, of geen vrouw of hoger in ♣: gewoon 3♣."]]],
"1SA > 2SA":[f41,[["3♣",f90,"3+ krt. ♦ met minstens de vrouw: met 3♣ toon je goede steun."],["3♦",f91,"Te weinig ♦, of geen vrouw of hoger in ♦: gewoon 3♦."]]],
"1SA > 3♣":[f41,[["3♥",f92,"5 krt. ♥: die toon je meteen."],["3♠",f93,"5 krt. ♠: die toon je meteen."],["3♦",f94,"Geen 5 krt. hoog, wel minstens één 4 krt. hoog."],["3SA",f3,"Geen 4 of 5 krt. hoog."]]],
"1SA > 3♣ > 3♦":[f95,[["3♥",f47,"Je hebt 4 krt. ♠. Je biedt de kleur die je níet hebt, dus 3♥."],["3♠",f96,"Je hebt 4 krt. ♥. Je biedt de kleur die je níet hebt, dus 3♠."],["4♦",f97,"Allebei de hoge kleuren: partner mag kiezen."],["3SA",f3,"Geen vierkaart hoog: 3SA."]]],
"2SA > 3♣":[f98,[["3♥",f92,"5 krt. ♥: die toon je meteen."],["3♠",f93,"5 krt. ♠: die toon je meteen."],["3♦",f94,"Geen 5 krt. hoog, wel minstens één 4 krt. hoog."],["3SA",f3,"Geen 4 of 5 krt. hoog."]]],
"2SA > 3♣ > 3♦":[f99,[["3♥",f47,"Je hebt 4 krt. ♠. Je biedt de kleur die je níet hebt, dus 3♥."],["3♠",f96,"Je hebt 4 krt. ♥. Je biedt de kleur die je níet hebt, dus 3♠."],["4♦",f97,"Allebei de hoge kleuren: partner mag kiezen."],["3SA",f3,"Geen vierkaart hoog: 3SA."]]],
"2SA":[f112,[["pas",f102,"0-4 pt. zonder lange kleur: passen."],["3♣",f103,"5-9 pt. zonder 5 krt. hoog: via 3♣. Direct 3SA zou 5 krt. ♠ en 4 krt. ♥ tonen."],["3♦",f104,"5+ krt. ♥: Jacoby op 3-niveau, met elke kracht."],["3♥",f105,"5+ krt. ♠: Jacoby op 3-niveau, met elke kracht."],["3♠",f106,"0-4 pt. met een 6 krt. ♣ of ♦: partner biedt 4♣, jij past of corrigeert naar 4♦."],["3SA",f107,"Precies 5 krt. ♠ en 4 krt. ♥ met 5-9 pt."],["4♣",f108,"6 krt. ♦ en 8+ pt.: sleminteresse. Met 4♣ laat je openaar ♦ zien."],["4♦",f109,"6 krt. ♥ en 8+ pt.: sleminteresse. Met 4♦ laat je openaar ♥ zien."],["4♥",f110,"6 krt. ♠ en 8+ pt.: sleminteresse. Met 4♥ laat je openaar ♠ zien."],["3♠",f113,f114]]],
"2SA > 3♠ > 4♣":[f117,[["pas",f118,"♣ is je lange kleur en je hebt een zwakke hand: passen."],["4♥",f119,"6 krt. ♣ en 8+ pt.: 4♥ toont sleminteresse in ♣. Het zegt niets over ♥."],["4♦",f116,"♦ is je lange kleur: corrigeren."]]],
"2SA > 3♦":[f98,[["4♥",f120,"4 krt. ♥ en 22 pt.: sprong."],["3♥",f121,"Gewoon de transfer aannemen."]]],
"1♣":[f122,[["1♥",f123,f124],["1♠",f125,f126],["2♥",f127,"6 krt. ♥ en 6-10 pt.: sprong."],["2♠",f128,"6 krt. ♠ en 6-10 pt.: sprong."],["1♦",f129,"Geen vierkaart hoog en minder dan 12 pt.: 1♦."],["1♦",f130,"12+ pt., 5+ krt. ♦ en een vierkaart hoog: mancheforcing beginnen met 1♦."],["1♦",f131,"16+ pt. zonder vierkaart hoog: 1♦, mancheforcing."],["2♦",f132,"6 krt. ♦ en 6-11 pt.: sprong."],["1SA",f133,"4+ krt. ♣, geen vierkaart hoog en 6-10 pt.: 1SA."],["2♣",f134,"5+ krt. ♣ en 11-12 pt.: de enkele verhoging is de sterke."],["3♣",f135,"5+ krt. ♣ en 0-5 pt.: de sprong is de zwakke."],["2SA",f136,"Evenwichtig, 11-12 pt. en geen vierkaart hoog."],["3SA",f137,"Evenwichtig, 13-15 pt. en geen vierkaart hoog."]]],
"1♦":[f122,[["1♥",f138,f139],["1♠",f140,f141],["2♥",f127,"6 krt. ♥ en 6-10 pt.: sprong."],["2♠",f128,"6 krt. ♠ en 6-10 pt.: sprong."],["2♣",f142,"5+ krt. ♣, 10+ pt. en geen andere vierkaart."],["2♣",f143,"12+ pt. met 5+ krt. ♣ en een vierkaart hoog: mancheforcing beginnen met 2♣."],["3♣",f144,"6 krt. ♣ en 6-11 pt.: sprong."],["1SA",f145,"6-10 pt. en geen vierkaart hoog. Ook met 4 krt. ♦ mee."],["2♦",f146,"4+ krt. ♦ en 11-12 pt.: de enkele verhoging is de sterke."],["3♦",f147,"4+ krt. ♦ en 0-5 pt.: de sprong is de zwakke."],["2SA",f148,"Evenwichtig, 11-12 pt., geen vierkaart hoog en geen ♦-steun."],["3SA",f149,"Evenwichtig, 13-15 pt. en geen vierkaart hoog."]]],
"1♣ > 2♣":[f153,[["2SA",f154,"Gebalanceerd minimum met ♥ en ♠ allebei gestopt."],["2♦",f155,"Je hebt een ♦-stop, maar niet allebei de hoge kleuren gestopt."],["2♥",f156,"Wel een ♥-stop, geen stop in ♦ en ♠."],["2♠",f157,"Wel een ♠-stop, geen stop in ♦ en ♥."],["3♦",f159,"14-15 pt. met een singleton of renonce ♦: splinter."],["3♥",f160,"14-15 pt. met een singleton of renonce ♥: splinter."],["3♠",f161,"14-15 pt. met een singleton of renonce ♠: splinter."]]],
"1♦ > 2♦":[f163,[["2SA",f154,"Gebalanceerd minimum met ♥ en ♠ allebei gestopt."],["2♥",f164,"Wel een ♥-stop, geen ♠-stop."],["2♠",f165,"Wel een ♠-stop, geen ♥-stop."],["3♥",f166,"14-15 pt. met een singleton of renonce ♥: splinter."],["3♠",f167,"14-15 pt. met een singleton of renonce ♠: splinter."]]],
"1♥":[f168,[["2♥",f169,"3+ krt. ♥ en 6-10 pt.: de enkele verhoging."],["3♥",f170,"4+ krt. ♥ en 0-5 pt.: preëmptief."],["4♥",f171,"3+ krt. ♥ en 13-15 pt.: direct de manche."],["4♥",f172,"4+ krt. ♥ en 11-12 pt.: direct de manche."],["2♣",f173,f174],["2♦",f175,f176],["2SA",f177,"Geen fit, evenwichtig en 11-12 pt."],["3SA",f178,"Geen fit, evenwichtig en 13-15 pt."],["3♣",f179,"6 krt. ♣ en geen fit: sprong. Kwetsbaar heb je 8-11 pt. nodig."],["3♦",f180,"6 krt. ♦ en geen fit: sprong. Kwetsbaar heb je 8-11 pt. nodig."],["1♠",f181,"4+ krt. ♠ en geen fit in ♥."],["2♠",f182,"5+ krt. ♠, 10+ pt. en geen fit: sprong naar 2♠."],["1SA",f183,"6-10 pt., geen fit en geen 4 krt. ♠."]]],
"1♠":[f168,[["2♠",f184,"3+ krt. ♠ en 6-10 pt.: de enkele verhoging."],["3♠",f185,"4+ krt. ♠ en 0-5 pt.: preëmptief."],["4♠",f186,"3+ krt. ♠ en 13-15 pt.: direct de manche."],["4♠",f187,"4+ krt. ♠ en 11-12 pt.: direct de manche."],["2♣",f188,f189],["2♦",f190,f191],["2SA",f192,"Geen fit, evenwichtig en 11-12 pt."],["3SA",f193,"Geen fit, evenwichtig en 13-15 pt."],["3♣",f194,"6 krt. ♣ en geen fit: sprong. Kwetsbaar heb je 8-11 pt. nodig."],["3♦",f195,"6 krt. ♦ en geen fit: sprong. Kwetsbaar heb je 8-11 pt. nodig."],["2♥",f196,"5 krt. ♥, 10+ pt. en geen fit in ♠."],["1SA",f197,"6-10 pt. en geen fit in ♠."]]],
"1♥ > 2♥":[f198,[["pas",f201,f203],["3♥",f204,f205],["2SA",f210,f211],["3♣",f212,f214],["3♦",f215,f216],["2♠",f217,f218],["4♥",f219,f220]]],
"1♥ > 2♥ > 2SA":[f169,[["3♥",f222,f223],["4♥",f224,f225]]],
"1♥ > 2♥ > 3♣":[f169,[["4♥",f226,"Hooguit één verliezer in ♣: precies de hulp die partner zoekt, dus de manche."],["4♥",f227,f228],["3♥",f229,f230]]],
"1♥ > 2♥ > 3♦":[f169,[["4♥",f231,"Hooguit één verliezer in ♦: precies de hulp die partner zoekt, dus de manche."],["4♥",f232,f233],["3♥",f234,f235]]],
"1♥ > 2♥ > 2♠":[f169,[["4♥",f236,"Hooguit één verliezer in ♠: precies de hulp die partner zoekt, dus de manche."],["4♥",f237,f238],["3♥",f239,f240]]],
"1♠ > 2♠":[f241,[["pas",f243,f203],["3♠",f244,f245],["2SA",f248,f211],["3♣",f249,f250],["3♦",f251,f252],["3♥",f253,f254],["4♠",f219,f255]]],
"1♠ > 2♠ > 2SA":[f184,[["3♠",f222,f223],["4♠",f224,f225]]],
"1♠ > 2♠ > 3♣":[f184,[["4♠",f226,"Hooguit één verliezer in ♣: precies de hulp die partner zoekt, dus de manche."],["4♠",f227,f228],["3♠",f229,f230]]],
"1♠ > 2♠ > 3♦":[f184,[["4♠",f231,"Hooguit één verliezer in ♦: precies de hulp die partner zoekt, dus de manche."],["4♠",f232,f233],["3♠",f234,f235]]],
"1♠ > 2♠ > 3♥":[f184,[["4♠",f256,"Hooguit één verliezer in ♥: precies de hulp die partner zoekt, dus de manche."],["4♠",f257,f258],["3♠",f259,f260]]],
"1♣ > 1♥ > 1SA":[f264,[["2♥",f262,"5 krt. ♥ en 6-10 pt.: gewoon 2♥, om te spelen."],["2♣",f266,"5+ krt. ♥ en 11-12 pt.: inviterend, dus via 2♣."],["2♦",f268,"5+ krt. ♥ en 13+ pt.: mancheforcing, dus 2♦."]]],
"1♣ > 1♥ > 1SA > 2♣ > 2♦":[f271,[["2♥",f272,"6+ krt. ♥ en 11-12 pt."],["2SA",f273,"Precies 5 krt. ♥ en 11-12 pt."],["3♣",f274,"5-5 in ♥ en ♣ met 11-12 pt.: inviterend."],["3♦",f275,"5-5 in ♥ en ♦ met 11-12 pt.: inviterend."]]],
"1♣ > 1♥ > 1SA > 2♦":[f277,[["2♥",f278,"3 krt. ♥: de 5-3 fit is gevonden."],["2SA",f279,"Geen 3 krt. ♥."]]],
"1♣ > 1♥ > 1SA > 2♦ > 2SA":[f280,[["3♥",f281,"6+ krt. ♥: nog steeds een mogelijke fit."],["3SA",f282,"Maar 5 krt. ♥ en geen tweede vijfkaart: 3SA."],["3♣",f274,"5-5 in ♥ en ♣."],["3♦",f275,"5-5 in ♥ en ♦."]]],
"1♣ > 1♥ > 2SA > 3♣":[f284,[["3♥",f285,"3 krt. ♥: laten zien."],["3♦",f286,"Geen 3 krt. ♥: 3♦."]]],
"1♣ > 1♠ > 1SA":[f289,[["2♠",f287,"5 krt. ♠ en 6-10 pt.: gewoon 2♠, om te spelen."],["2♣",f266,"5+ krt. ♠ en 11-12 pt.: inviterend, dus via 2♣."],["2♦",f268,"5+ krt. ♠ en 13+ pt.: mancheforcing, dus 2♦."]]],
"1♣ > 1♠ > 1SA > 2♣ > 2♦":[f294,[["2♠",f295,"6+ krt. ♠ en 11-12 pt."],["2SA",f296,"Precies 5 krt. ♠ en 11-12 pt."],["3♣",f297,"5-5 in ♠ en ♣ met 11-12 pt.: inviterend."],["3♦",f298,"5-5 in ♠ en ♦ met 11-12 pt.: inviterend."]]],
"1♣ > 1♠ > 1SA > 2♦":[f300,[["2♠",f301,"3 krt. ♠: de 5-3 fit is gevonden."],["2SA",f302,"Geen 3 krt. ♠."]]],
"1♣ > 1♠ > 1SA > 2♦ > 2SA":[f303,[["3♠",f304,"6+ krt. ♠: nog steeds een mogelijke fit."],["3SA",f305,"Maar 5 krt. ♠ en geen tweede vijfkaart: 3SA."],["3♣",f297,"5-5 in ♠ en ♣."],["3♦",f298,"5-5 in ♠ en ♦."]]],
"1♣ > 1♠ > 2SA > 3♣":[f307,[["3♠",f308,"3 krt. ♠: die toon je altijd eerst, ook met 4 krt. ♥ erbij."],["3♥",f309,"Geen 3 krt. ♠, wel 4 krt. ♥."],["3♦",f310,"Geen 3 krt. ♠ en geen 4 krt. ♥: 3♦."]]],
"1♦ > 1♥ > 1SA":[f264,[["2♥",f262,"5 krt. ♥ en 6-10 pt.: gewoon 2♥, om te spelen."],["2♣",f266,"5+ krt. ♥ en 11-12 pt.: inviterend, dus via 2♣."],["2♦",f268,"5+ krt. ♥ en 13+ pt.: mancheforcing, dus 2♦."]]],
"1♦ > 1♥ > 1SA > 2♣ > 2♦":[f271,[["2♥",f272,"6+ krt. ♥ en 11-12 pt."],["2SA",f273,"Precies 5 krt. ♥ en 11-12 pt."],["3♣",f274,"5-5 in ♥ en ♣ met 11-12 pt.: inviterend."],["3♦",f275,"5-5 in ♥ en ♦ met 11-12 pt.: inviterend."]]],
"1♦ > 1♥ > 1SA > 2♦":[f311,[["2♥",f278,"3 krt. ♥: de 5-3 fit is gevonden."],["2SA",f279,"Geen 3 krt. ♥."]]],
"1♦ > 1♥ > 1SA > 2♦ > 2SA":[f280,[["3♥",f281,"6+ krt. ♥: nog steeds een mogelijke fit."],["3SA",f282,"Maar 5 krt. ♥ en geen tweede vijfkaart: 3SA."],["3♣",f274,"5-5 in ♥ en ♣."],["3♦",f275,"5-5 in ♥ en ♦."]]],
"1♦ > 1♥ > 2SA > 3♣":[f312,[["3♥",f285,"3 krt. ♥: laten zien."],["3♦",f286,"Geen 3 krt. ♥: 3♦."]]],
"1♦ > 1♠ > 1SA":[f289,[["2♠",f287,"5 krt. ♠ en 6-10 pt.: gewoon 2♠, om te spelen."],["2♣",f266,"5+ krt. ♠ en 11-12 pt.: inviterend, dus via 2♣."],["2♦",f268,"5+ krt. ♠ en 13+ pt.: mancheforcing, dus 2♦."]]],
"1♦ > 1♠ > 1SA > 2♣ > 2♦":[f294,[["2♠",f295,"6+ krt. ♠ en 11-12 pt."],["2SA",f296,"Precies 5 krt. ♠ en 11-12 pt."],["3♣",f297,"5-5 in ♠ en ♣ met 11-12 pt.: inviterend."],["3♦",f298,"5-5 in ♠ en ♦ met 11-12 pt.: inviterend."]]],
"1♦ > 1♠ > 1SA > 2♦":[f313,[["2♠",f301,"3 krt. ♠: de 5-3 fit is gevonden."],["2SA",f302,"Geen 3 krt. ♠."]]],
"1♦ > 1♠ > 1SA > 2♦ > 2SA":[f303,[["3♠",f304,"6+ krt. ♠: nog steeds een mogelijke fit."],["3SA",f305,"Maar 5 krt. ♠ en geen tweede vijfkaart: 3SA."],["3♣",f297,"5-5 in ♠ en ♣."],["3♦",f298,"5-5 in ♠ en ♦."]]],
"1♦ > 1♠ > 2SA > 3♣":[f314,[["3♠",f308,"3 krt. ♠: die toon je altijd eerst, ook met 4 krt. ♥ erbij."],["3♥",f309,"Geen 3 krt. ♠, wel 4 krt. ♥."],["3♦",f310,"Geen 3 krt. ♠ en geen 4 krt. ♥: 3♦."]]],
"2♣":[f315,[["2SA",f316,"15+ pt.: vragen naar verdeling en kracht."],["2♥",f317,"Voorkeur voor ♥, met minstens 3 kaarten."],["2♠",f318,"Voorkeur voor ♠, met minstens 3 kaarten."],["2♦",f319,"Geen voorkeur tussen ♥ en ♠: laat openaar kiezen."],["3♣",f320,"6 krt. ♣ en geen steun: om te spelen."],["3♦",f321,"6 krt. ♦ en geen steun: om te spelen."]]],
"2♣ > 2SA":[f322,[["3♣",f323,"6-8 pt. met 5/4 hoog."],["3♦",f324,"6-8 pt. met 4/4 hoog."],["3♥",f325,"9-10 pt. met 5 krt. ♠ en 4 krt. ♥."],["3♠",f326,"9-10 pt. met 4 krt. ♠ en 5 krt. ♥."],["3SA",f327,"9-10 pt. met 4/4 hoog."]]],
"2♦":[f328,[["2♥",f329,"Te weinig voor de manche: vraag met 2♥ welke hoge kleur het is."],["2♥",f330,"Geen steun in ♥ en geen 15+ pt.: gewoon 2♥ als vraag."],["2♠",f331,"Steun in ♥ en 12-14 pt.: heeft partner ♥, dan is de manche kansrijk. Met ♠ mag hij passen."],["2SA",f332,"15+ pt.: vragen naar kleur en kracht."]]],
"2♦ > 2♥":[f333,[["pas",f334,"♥ is je kleur: passen."],["2♠",f335,"♠ is je kleur: corrigeren."]]],
"2♦ > 2♠":[f333,[["pas",f335,"♠ is je kleur: passen."],["3♥",f338,f339],["4♥",f340,f339]]],
"2♦ > 2SA":[f333,[["3♣",f341,"6 krt. ♥ met 9-10 pt."],["3♦",f342,"6 krt. ♠ met 9-10 pt."],["3♥",f343,"6 krt. ♠ met 11 pt. Je biedt de andere kleur, zodat partner leider wordt."],["3♠",f344,"6 krt. ♥ met 11 pt. Je biedt de andere kleur, zodat partner leider wordt."]]],
"2♥":[f345,[["2SA",f346,"15+ pt.: vragen naar kracht en verdeling."],["3♣",f347,"6+ krt. ♣ en hooguit 1 krt. ♥: om te spelen."],["3♦",f348,"6+ krt. ♦ en hooguit 1 krt. ♥: om te spelen."],["2♠",f349,"6+ krt. ♠ en hooguit 1 krt. ♥: om te spelen."]]],
"2♥ > 2SA":[f351,[["3♣",f352,"5 krt. ♥, 6-8 pt. en geen 3 krt. ♠."],["3♦",f353,"5 krt. ♥, 6-8 pt. en 3 krt. ♠."],["3♥",f354,"6 krt. ♥ en 6-8 pt."],["3♠",f355,"5 krt. ♥, 9-11 pt. en 3 krt. ♠."],["3SA",f356,"5 krt. ♥, 9-11 pt. en geen 3 krt. ♠."]]],
"2♠":[f357,[["2SA",f346,"15+ pt.: vragen naar kracht en verdeling."],["3♣",f358,"6+ krt. ♣ en hooguit 1 krt. ♠: om te spelen."],["3♦",f359,"6+ krt. ♦ en hooguit 1 krt. ♠: om te spelen."],["3♥",f360,"6+ krt. ♥ en hooguit 1 krt. ♠: om te spelen."]]],
"2♠ > 2SA":[f362,[["3♣",f363,"5 krt. ♠, 6-8 pt. en geen 3 krt. ♥."],["3♦",f364,"5 krt. ♠, 6-8 pt. en 3 krt. ♥."],["3♠",f365,"6 krt. ♠ en 6-8 pt."],["3♥",f366,"5 krt. ♠, 9-11 pt. en 3 krt. ♥."],["3SA",f367,"5 krt. ♠, 9-11 pt. en geen 3 krt. ♥."]]],
"1SA > 3♦":[f41,[["3♥",f261,"Verplicht: je biedt de volgende kleur."]]],
"1SA > 3♦ > 3♥":[f372,[["3SA",f369,"5 krt. ♥ en 4 krt. ♠ met 10+ pt.: 3SA maakt je verdeling bekend."],["4♣",f370,"5 krt. ♥ en 5 krt. ♣: die tweede kleur bied je nu."],["4♦",f371,"5 krt. ♥ en 5 krt. ♦: die tweede kleur bied je nu."]]],
"1SA > 3♥":[f41,[["3♠",f261,"Verplicht: je biedt de volgende kleur."]]],
"1SA > 3♥ > 3♠":[f375,[["3SA",f374,"5 krt. ♠ en 4 krt. ♥ met 10+ pt.: 3SA maakt je verdeling bekend."],["4♣",f370,"5 krt. ♠ en 5 krt. ♣: die tweede kleur bied je nu."],["4♦",f371,"5 krt. ♠ en 5 krt. ♦: die tweede kleur bied je nu."],["4♥",f92,"5-5 in ♥ en ♠: na 3♥ en 3♠ bied je 4♥."]]],
"1SA > 4SA":[f41,[["pas",f62,"14-15 pt. is een minimum: passen."],["6SA",f346,"16-17 pt. is een maximum: 6SA."]]],
"1♥ > 1♠":[f378,[["2♠",f379,f380],["2♥",f382,"6 krt. ♥, geen steun in ♠ en 11-14 pt.: 2♥."],["3♥",f383,"6 krt. ♥, geen steun in ♠ en 15-17 pt.: 3♥. Partner mag passen."],["2♣",f385,f387],["2♦",f388,f389],["1SA",f390,"12-13 pt., vlak, hooguit 2 krt. ♠ en geen tweede kleur: 1SA."],["3♠",f391,"4 krt. ♠ en 15-17 pt.: steunen met een sprong."],["4♠",f392,"4 krt. ♠ en 18-19 pt.: direct de manche."],["3♣",f394,"5+ krt. ♥ en 4+ krt. ♣ met 18-19 pt.: je tweede kleur met een sprong, mancheforcing."],["3♦",f395,"5+ krt. ♥ en 4+ krt. ♦ met 18-19 pt.: je tweede kleur met een sprong, mancheforcing."]]],
"1♣ > 1♥":[f397,[["2♥",f401,"4 krt. steun in ♥ en 12-14 pt."],["3♥",f402,"4 krt. steun in ♥ en 15-17 pt."],["4♥",f403,"4 krt. steun in ♥ en 18-19 pt."],["1SA",f405,"Evenwichtig met 12-13 pt. en geen passend ander bod: 1SA."],["2SA",f406,"Evenwichtig met 18-19 pt.: 2SA."],["2♣",f408,"6 krt. ♣ en 11-14 pt."],["3♣",f409,"6 krt. ♣ en 15-17 pt."],["3SA",f410,"6 krt. ♣ en 18-19 pt."],["1♠",f411,"4 krt. ♠ en geen 4 krt. ♥: 1♠."],["2♠",f412,"4 krt. ♠ en 18-19 pt.: sprong naar 2♠."],["2♦",f413,"Langere ♣ dan ♦ en 16-19 pt.: reverse."],["2♥",f414,"3 krt. ♥ met een singleton of renonce en 12-14 pt.: ook dan steun je."]]],
"1♣ > 1♠":[f397,[["2♠",f416,"4 krt. steun in ♠ en 12-14 pt."],["3♠",f417,"4 krt. steun in ♠ en 15-17 pt."],["4♠",f418,"4 krt. steun in ♠ en 18-19 pt."],["1SA",f420,"Evenwichtig met 12-13 pt. en geen passend ander bod: 1SA."],["2SA",f421,"Evenwichtig met 18-19 pt.: 2SA."],["2♣",f423,"6 krt. ♣ en 11-14 pt."],["3♣",f424,"6 krt. ♣ en 15-17 pt."],["3SA",f425,"6 krt. ♣ en 18-19 pt."],["2♦",f426,"Langere ♣ dan ♦ en 16-19 pt.: reverse."],["2♥",f427,"5 krt. ♣, 4 krt. ♥ en 16-19 pt.: reverse."],["2♠",f428,"3 krt. ♠ met een singleton of renonce en 12-14 pt.: ook dan steun je."]]],
"1♦ > 1♥":[f429,[["2♥",f401,"4 krt. steun in ♥ en 12-14 pt."],["3♥",f402,"4 krt. steun in ♥ en 15-17 pt."],["4♥",f403,"4 krt. steun in ♥ en 18-19 pt."],["1SA",f405,"Evenwichtig met 12-13 pt. en geen passend ander bod: 1SA."],["2SA",f406,"Evenwichtig met 18-19 pt.: 2SA."],["2♦",f431,"6 krt. ♦ en 11-14 pt."],["3♦",f432,"6 krt. ♦ en 15-17 pt."],["3SA",f433,"6 krt. ♦ en 18-19 pt."],["1♠",f411,"4 krt. ♠ en geen 4 krt. ♥: 1♠."],["2♠",f412,"4 krt. ♠ en 18-19 pt.: sprong naar 2♠."],["2♣",f434,"5 krt. ♦ en 4 krt. ♣: je tweede kleur."],["2♥",f414,"3 krt. ♥ met een singleton of renonce en 12-14 pt.: ook dan steun je."]]],
"1♦ > 1♠":[f429,[["2♠",f416,"4 krt. steun in ♠ en 12-14 pt."],["3♠",f417,"4 krt. steun in ♠ en 15-17 pt."],["4♠",f418,"4 krt. steun in ♠ en 18-19 pt."],["1SA",f420,"Evenwichtig met 12-13 pt. en geen passend ander bod: 1SA."],["2SA",f421,"Evenwichtig met 18-19 pt.: 2SA."],["2♦",f436,"6 krt. ♦ en 11-14 pt."],["3♦",f437,"6 krt. ♦ en 15-17 pt."],["3SA",f438,"6 krt. ♦ en 18-19 pt."],["2♣",f439,"5 krt. ♦ en 4 krt. ♣: je tweede kleur."],["2♥",f440,"5 krt. ♦, 4 krt. ♥ en 16-19 pt.: reverse."],["2♠",f428,"3 krt. ♠ met een singleton of renonce en 12-14 pt.: ook dan steun je."]]],
"1♣ > 1♦":[f442,[["1♥",f444,"4 krt. ♥, minstens 5 krt. ♣ en 16-19 pt.: forcing."],["1♠",f445,"4 krt. ♠, minstens 5 krt. ♣ en 16-19 pt.: forcing."],["1SA",f446,f447],["2♣",f448,"5 krt. ♣ met een singleton of renonce en 11-15 pt.: 2♣."],["2♣",f449,"6 krt. ♣ en 11-15 pt.: 2♣."],["3♣",f450,"6 krt. ♣ en 15-17 pt.: 3♣."],["3SA",f451,"6 krt. ♣ en 18-19 pt.: 3SA."]]],
"1♦ > 2♣":[f452,[["2♦",f453,"6 krt. ♦ en 11-14 pt.: 2♦."],["2♥",f454,"4 krt. ♥, langere ♦ en 16-19 pt.: reverse, rondeforcing."],["2♠",f455,"4 krt. ♠, langere ♦ en 16-19 pt.: reverse, rondeforcing."],["2SA",f456,"Evenwichtig met 12-13 pt.: 2SA. Partner mag passen."],["3♦",f457,"6 krt. ♦ en 15-17 pt.: 3♦, mancheforcing."],["3SA",f458,"6 krt. ♦ en 18-19 pt.: 3SA."],["2♠",f459,"6 krt. ♦, een sterke 3 krt. ♠ en minstens 15 pt.: 2♠, rondeforcing. Heeft partner dekking in ♥, dan kan het nog 3SA worden."]]],
"2♣ > 2♦":[f322,[["2♥",f460,f461],["2♠",f462,"♠ is je langste hoge kleur."]]],
"1♣ > 1♥ > 2♥":[f465,[["pas",f466,f467],["3♥",f468,f469],["4♥",f470,f471]]],
"1♣ > 1♥ > 2♥ > 3♥":[f473,[["pas",f474,f475],["4♥",f470,f476]]],
"1♣ > 1♠ > 2♠":[f477,[["pas",f466,f467],["3♠",f468,f478],["4♠",f470,f479]]],
"1♣ > 1♠ > 2♠ > 3♠":[f481,[["pas",f474,f475],["4♠",f470,f482]]],
"1♦ > 1♥ > 2♥":[f483,[["pas",f466,f467],["3♥",f468,f469],["4♥",f470,f471]]],
"1♦ > 1♥ > 2♥ > 3♥":[f484,[["pas",f474,f475],["4♥",f470,f476]]],
"1♦ > 1♠ > 2♠":[f485,[["pas",f466,f467],["3♠",f468,f478],["4♠",f470,f479]]],
"1♦ > 1♠ > 2♠ > 3♠":[f486,[["pas",f474,f475],["4♠",f470,f482]]],
"2SA > 3♠ > 4♣ > 4SA":[f98,[["5♣",f488,f489],["5♦",f490,f489],["5♥",f491,f489],["5♠",f492,f489]]]};
const Q={"1SA":[f22,[["2♣",f23,"Een vierkaart hoog en 8-9 pt.: Stayman. Vanaf 10 pt. zou je 3♣ bieden."],["2♣",f24,"Geen vierkaart hoog, wel 9 pt.: inviteren gaat via 2♣ en daarna 2SA."],["2♣",f25,"Zwakke 4-4-4-1: Garbage Stayman. Je past op elk antwoord op 2-niveau."],["2♦",f26,"Een 5+ krt. ♥: Jacoby. Je biedt de kleur eronder, met elke kracht."],["2♥",f27,"Een 5+ krt. ♠: Jacoby. Je biedt de kleur eronder, met elke kracht."],["2♠",f28,"Zwak met een 6 krt. ♣: transfer. Je speelt liever in ♣ dan in SA."],["2SA",f29,"Zwak met een 6 krt. ♦: 2SA is de transfer voor ♦."],["3♣",f30,"Een vierkaart hoog en 10+ pt.: altijd Niemeijer. 2♣ is hooguit 9 pt."],["3♦",f31,"5 krt. ♥ met 4 krt. ♠ en manchekracht: 3♦, daarna 3SA om de 5-4 te tonen."],["3♥",f32,"5 krt. ♠ met 4 krt. ♥ en manchekracht: 3♥, daarna 3SA om de 5-4 te tonen."],["pas",f33,"Te zwak om iets te vragen en geen lange kleur: passen."],["2♣",f34,"5-4 in ♥ en ♠ en hooguit 9 pt.: eerst 2♣. Vanaf 10 pt. bied je 3♦ of 3♥."],["3SA",f35,"11-15 pt. zonder vierkaart hoog: gewoon 3SA."],["4SA",f36,"Vlak met 16-17 pt.: 4SA nodigt uit voor 6SA. Het vraagt geen azen."],["6SA",f37,"Vlak met 18+ pt.: samen heb je minstens 32 pt., dus 6SA."],["3♦",f38,"5-5 met ♥ en 9+ pt.: 3♦. Je tweede kleur bied je daarna."],["3♥",f39,f40]],null],
"1SA > 2♣":[f41,[["3♣",f42,"5 krt. ♥ met 14-15 pt.: 3♣."],["3♥",f43,"5 krt. ♥ met 16-17 pt.: 3♥."],["3♦",f44,"5 krt. ♠ met 14-15 pt.: 3♦."],["3♠",f45,"5 krt. ♠ met 16-17 pt.: 3♠."],["2♥",f46,"4 krt. ♥. Heb je er ook 4 krt. ♠ bij, dan bied je toch eerst 2♥."],["2♠",f47,"4 krt. ♠ en geen 4 krt. ♥."],["2♦",f48,"Geen vierkaart hoog: 2♦."]],null],
"1SA > 2♣ > 2♦":[f49,[["pas",f6,"Zwakke 4-4-4-1: je was alleen op de vlucht uit 1SA, dus je past."],["2♥",f50,"Zwak met 5 krt. ♥: om te spelen."],["2♠",f51,"Zwak met 5 krt. ♠: om te spelen."],["2SA",f52,"8-9 pt. en geen fit gevonden: inviteren met 2SA."],["3♥",f53,"8-9 pt. met 5 krt. ♥ en 4 krt. in de andere hoge kleur: inviterend."],["3♠",f54,"8-9 pt. met 5 krt. ♠ en 4 krt. in de andere hoge kleur: inviterend."]],null],
"1SA > 2♣ > 2♥":[f49,[["pas",f55,"Zwak: 2♥ is een prima eindstation."],["3♥",f56,"Fit in ♥ met 8-9 pt.: inviteren."],["2♠",f57,"Geen fit in ♥, wel 4 krt. ♠ met 8-9 pt.: 2♠ is inviterend."],["2SA",f58,"Geen fit in ♥ en geen 4 krt. ♠: inviteren met 2SA."]],null],
"1SA > 2♣ > 2♠":[f49,[["pas",f55,"Zwak: 2♠ is een prima eindstation."],["3♠",f59,"Fit in ♠ met 8-9 pt.: inviteren."],["2SA",f60,"Geen fit in ♠: inviteren met 2SA."]],null],
"1SA > 2♣ > 2♦ > 2SA":[f61,[["pas",f62,"Partner inviteert met 8-9 pt. Met 14-16 pt. neem je dat niet aan."],["3SA",f63,"Partner inviteert met 8-9 pt. Met 16 goede of 17 pt. bied je de manche."]],null],
"1SA > 2♣ > 2♥ > 2SA":[f64,[["pas",f62,"Partner inviteert met 8-9 pt. Met 14-16 pt. neem je dat niet aan."],["3SA",f63,"Partner inviteert met 8-9 pt. Met 16 goede of 17 pt. bied je de manche."]],null],
"1SA > 2♣ > 2♠ > 2SA":[f65,[["pas",f62,"Partner inviteert met 8-9 pt. Met 14-16 pt. neem je dat niet aan."],["3SA",f63,"Partner inviteert met 8-9 pt. Met 16 goede of 17 pt. bied je de manche."]],null],
"1SA > 2♣ > 2♥ > 2♠":[f66,[["pas",f67,"4 krt. ♠ mee, maar minimum: passen op de fit."],["4♠",f68,"4 krt. ♠ mee en maximum: de manche in ♠."],["2SA",f69,"Geen 4 krt. ♠ en minimum: 2SA."],["3SA",f70,"Geen 4 krt. ♠ maar wel maximum: 3SA."]],null],
"1SA > 2♦":[f41,[["3♥",f71,"4 krt. ♥ en 17 pt.: met een sprong laat je de mooie steun zien."],["2♥",f72,"Gewoon de transfer aannemen. Springen doe je alleen met 4 krt. ♥ én 17 pt."]],null],
"1SA > 2♦ > 2♥":[f74,[["pas",f75,"0-7 pt.: de transfer was genoeg, je past."],["2SA",f76,"5 krt. ♥ en 8-9 pt.: inviteren."],["3SA",f77,"5 krt. ♥ en 10-14 pt.: 3SA."],["3♥",f78,"6 krt. ♥ en 8-9 pt.: inviteren in je eigen kleur."],["4♥",f79,"6 krt. ♥ en 10+ pt.: partner heeft minstens 2 kaarten mee, dus de manche."]],null],
"1SA > 2♥":[f41,[["3♠",f80,"4 krt. ♠ en 17 pt.: met een sprong laat je de mooie steun zien."],["2♠",f81,"Gewoon de transfer aannemen. Springen doe je alleen met 4 krt. ♠ én 17 pt."]],null],
"1SA > 2♥ > 2♠":[f82,[["pas",f75,"0-7 pt.: de transfer was genoeg, je past."],["2SA",f83,"5 krt. ♠ en 8-9 pt.: inviteren."],["3SA",f84,"5 krt. ♠ en 10-14 pt.: 3SA."],["3♠",f85,"6 krt. ♠ en 8-9 pt.: inviteren in je eigen kleur."],["4♠",f86,"6 krt. ♠ en 10+ pt.: partner heeft minstens 2 kaarten mee, dus de manche."]],null],
"1SA > 2♠":[f41,[["2SA",f88,"3+ krt. ♣ met minstens de vrouw: je toont goede steun."],["3♣",f89,"Te weinig ♣, of geen vrouw of hoger in ♣: gewoon 3♣."]],null],
"1SA > 2SA":[f41,[["3♣",f90,"3+ krt. ♦ met minstens de vrouw: met 3♣ toon je goede steun."],["3♦",f91,"Te weinig ♦, of geen vrouw of hoger in ♦: gewoon 3♦."]],null],
"1SA > 3♣":[f41,[["3♥",f92,"5 krt. ♥: die toon je meteen."],["3♠",f93,"5 krt. ♠: die toon je meteen."],["3♦",f94,"Geen 5 krt. hoog, wel minstens één 4 krt. hoog."],["3SA",f3,"Geen 4 of 5 krt. hoog."]],null],
"1SA > 3♣ > 3♦":[f95,[["3♥",f47,"Je hebt 4 krt. ♠. Je biedt de kleur die je níet hebt, dus 3♥."],["3♠",f96,"Je hebt 4 krt. ♥. Je biedt de kleur die je níet hebt, dus 3♠."],["4♦",f97,"Allebei de hoge kleuren: partner mag kiezen."],["3SA",f3,"Geen vierkaart hoog: 3SA."]],null],
"2SA > 3♣":[f98,[["3♥",f92,"5 krt. ♥: die toon je meteen."],["3♠",f93,"5 krt. ♠: die toon je meteen."],["3♦",f94,"Geen 5 krt. hoog, wel minstens één 4 krt. hoog."],["3SA",f3,"Geen 4 of 5 krt. hoog."]],null],
"2SA > 3♣ > 3♦":[f99,[["3♥",f47,"Je hebt 4 krt. ♠. Je biedt de kleur die je níet hebt, dus 3♥."],["3♠",f96,"Je hebt 4 krt. ♥. Je biedt de kleur die je níet hebt, dus 3♠."],["4♦",f97,"Allebei de hoge kleuren: partner mag kiezen."],["3SA",f3,"Geen vierkaart hoog: 3SA."]],null],
"2SA":[f112,[["pas",f102,"0-4 pt. zonder lange kleur: passen."],["3♣",f103,"5-9 pt. zonder 5 krt. hoog: via 3♣. Direct 3SA zou 5 krt. ♠ en 4 krt. ♥ tonen."],["3♦",f104,"5+ krt. ♥: Jacoby op 3-niveau, met elke kracht."],["3♥",f105,"5+ krt. ♠: Jacoby op 3-niveau, met elke kracht."],["3♠",f106,"0-4 pt. met een 6 krt. ♣ of ♦: partner biedt 4♣, jij past of corrigeert naar 4♦."],["3SA",f107,"Precies 5 krt. ♠ en 4 krt. ♥ met 5-9 pt."],["4♣",f108,"6 krt. ♦ en 8+ pt.: sleminteresse. Met 4♣ laat je openaar ♦ zien."],["4♦",f109,"6 krt. ♥ en 8+ pt.: sleminteresse. Met 4♦ laat je openaar ♥ zien."],["4♥",f110,"6 krt. ♠ en 8+ pt.: sleminteresse. Met 4♥ laat je openaar ♠ zien."],["3♠",f113,f114]],null],
"2SA > 3♠ > 4♣":[f117,[["pas",f118,"♣ is je lange kleur en je hebt een zwakke hand: passen."],["4♥",f119,"6 krt. ♣ en 8+ pt.: 4♥ toont sleminteresse in ♣. Het zegt niets over ♥."],["4♦",f116,"♦ is je lange kleur: corrigeren."]],null],
"2SA > 3♦":[f98,[["4♥",f120,"4 krt. ♥ en 22 pt.: sprong."],["3♥",f121,"Gewoon de transfer aannemen."]],null],
"1♣":[f122,[["1♥",f123,f124],["1♠",f125,f126],["2♥",f127,"6 krt. ♥ en 6-10 pt.: sprong."],["2♠",f128,"6 krt. ♠ en 6-10 pt.: sprong."],["1♦",f129,"Geen vierkaart hoog en minder dan 12 pt.: 1♦."],["1♦",f130,"12+ pt., 5+ krt. ♦ en een vierkaart hoog: mancheforcing beginnen met 1♦."],["1♦",f131,"16+ pt. zonder vierkaart hoog: 1♦, mancheforcing."],["2♦",f132,"6 krt. ♦ en 6-11 pt.: sprong."],["1SA",f133,"4+ krt. ♣, geen vierkaart hoog en 6-10 pt.: 1SA."],["2♣",f134,"5+ krt. ♣ en 11-12 pt.: de enkele verhoging is de sterke."],["3♣",f135,"5+ krt. ♣ en 0-5 pt.: de sprong is de zwakke."],["2SA",f136,"Evenwichtig, 11-12 pt. en geen vierkaart hoog."],["3SA",f137,"Evenwichtig, 13-15 pt. en geen vierkaart hoog."]],null],
"1♦":[f122,[["1♥",f138,f139],["1♠",f140,f141],["2♥",f127,"6 krt. ♥ en 6-10 pt.: sprong."],["2♠",f128,"6 krt. ♠ en 6-10 pt.: sprong."],["2♣",f142,"5+ krt. ♣, 10+ pt. en geen andere vierkaart."],["2♣",f143,"12+ pt. met 5+ krt. ♣ en een vierkaart hoog: mancheforcing beginnen met 2♣."],["3♣",f144,"6 krt. ♣ en 6-11 pt.: sprong."],["1SA",f145,"6-10 pt. en geen vierkaart hoog. Ook met 4 krt. ♦ mee."],["2♦",f146,"4+ krt. ♦ en 11-12 pt.: de enkele verhoging is de sterke."],["3♦",f147,"4+ krt. ♦ en 0-5 pt.: de sprong is de zwakke."],["2SA",f148,"Evenwichtig, 11-12 pt., geen vierkaart hoog en geen ♦-steun."],["3SA",f149,"Evenwichtig, 13-15 pt. en geen vierkaart hoog."]],null],
"1♣ > 2♣":[f153,[["2SA",f154,"Gebalanceerd minimum met ♥ en ♠ allebei gestopt."],["2♦",f155,"Je hebt een ♦-stop, maar niet allebei de hoge kleuren gestopt."],["2♥",f156,"Wel een ♥-stop, geen stop in ♦ en ♠."],["2♠",f157,"Wel een ♠-stop, geen stop in ♦ en ♥."],["3♦",f159,"14-15 pt. met een singleton of renonce ♦: splinter."],["3♥",f160,"14-15 pt. met een singleton of renonce ♥: splinter."],["3♠",f161,"14-15 pt. met een singleton of renonce ♠: splinter."]],null],
"1♦ > 2♦":[f163,[["2SA",f154,"Gebalanceerd minimum met ♥ en ♠ allebei gestopt."],["2♥",f164,"Wel een ♥-stop, geen ♠-stop."],["2♠",f165,"Wel een ♠-stop, geen ♥-stop."],["3♥",f166,"14-15 pt. met een singleton of renonce ♥: splinter."],["3♠",f167,"14-15 pt. met een singleton of renonce ♠: splinter."]],null],
"1♥":[f168,[["2♥",f169,"3+ krt. ♥ en 6-10 pt.: de enkele verhoging."],["3♥",f170,"4+ krt. ♥ en 0-5 pt.: preëmptief."],["4♥",f171,"3+ krt. ♥ en 13-15 pt.: direct de manche."],["4♥",f172,"4+ krt. ♥ en 11-12 pt.: direct de manche."],["2♣",f173,f174],["2♦",f175,f176],["2SA",f177,"Geen fit, evenwichtig en 11-12 pt."],["3SA",f178,"Geen fit, evenwichtig en 13-15 pt."],["3♣",f179,"6 krt. ♣ en geen fit: sprong. Kwetsbaar heb je 8-11 pt. nodig."],["3♦",f180,"6 krt. ♦ en geen fit: sprong. Kwetsbaar heb je 8-11 pt. nodig."],["1♠",f181,"4+ krt. ♠ en geen fit in ♥."],["2♠",f182,"5+ krt. ♠, 10+ pt. en geen fit: sprong naar 2♠."],["1SA",f183,"6-10 pt., geen fit en geen 4 krt. ♠."]],null],
"1♠":[f168,[["2♠",f184,"3+ krt. ♠ en 6-10 pt.: de enkele verhoging."],["3♠",f185,"4+ krt. ♠ en 0-5 pt.: preëmptief."],["4♠",f186,"3+ krt. ♠ en 13-15 pt.: direct de manche."],["4♠",f187,"4+ krt. ♠ en 11-12 pt.: direct de manche."],["2♣",f188,f189],["2♦",f190,f191],["2SA",f192,"Geen fit, evenwichtig en 11-12 pt."],["3SA",f193,"Geen fit, evenwichtig en 13-15 pt."],["3♣",f194,"6 krt. ♣ en geen fit: sprong. Kwetsbaar heb je 8-11 pt. nodig."],["3♦",f195,"6 krt. ♦ en geen fit: sprong. Kwetsbaar heb je 8-11 pt. nodig."],["2♥",f196,"5 krt. ♥, 10+ pt. en geen fit in ♠."],["1SA",f197,"6-10 pt. en geen fit in ♠."]],null],
"1♥ > 2♥":[f198,[["pas",f201,f203],["3♥",f204,f205],["2SA",f210,f211],["3♣",f212,f214],["3♦",f215,f216],["2♠",f217,f218],["4♥",f219,f220]],null],
"1♥ > 2♥ > 2SA":[f169,[["3♥",f222,f223],["4♥",f224,f225]],null],
"1♥ > 2♥ > 3♣":[f169,[["4♥",f226,"Hooguit één verliezer in ♣: precies de hulp die partner zoekt, dus de manche."],["4♥",f227,f228],["3♥",f229,f230]],null],
"1♥ > 2♥ > 3♦":[f169,[["4♥",f231,"Hooguit één verliezer in ♦: precies de hulp die partner zoekt, dus de manche."],["4♥",f232,f233],["3♥",f234,f235]],null],
"1♥ > 2♥ > 2♠":[f169,[["4♥",f236,"Hooguit één verliezer in ♠: precies de hulp die partner zoekt, dus de manche."],["4♥",f237,f238],["3♥",f239,f240]],null],
"1♠ > 2♠":[f241,[["pas",f243,f203],["3♠",f244,f245],["2SA",f248,f211],["3♣",f249,f250],["3♦",f251,f252],["3♥",f253,f254],["4♠",f219,f255]],null],
"1♠ > 2♠ > 2SA":[f184,[["3♠",f222,f223],["4♠",f224,f225]],null],
"1♠ > 2♠ > 3♣":[f184,[["4♠",f226,"Hooguit één verliezer in ♣: precies de hulp die partner zoekt, dus de manche."],["4♠",f227,f228],["3♠",f229,f230]],null],
"1♠ > 2♠ > 3♦":[f184,[["4♠",f231,"Hooguit één verliezer in ♦: precies de hulp die partner zoekt, dus de manche."],["4♠",f232,f233],["3♠",f234,f235]],null],
"1♠ > 2♠ > 3♥":[f184,[["4♠",f256,"Hooguit één verliezer in ♥: precies de hulp die partner zoekt, dus de manche."],["4♠",f257,f258],["3♠",f259,f260]],null],
"1♣ > 1♥ > 1SA":[f261,[["2♥",f265,"5 krt. ♥ en 6-10 pt.: gewoon 2♥, om te spelen."],["2♣",f267,"5+ krt. ♥ en 11-12 pt.: inviterend, dus via 2♣."],["2♦",f269,"5+ krt. ♥ en 13+ pt.: mancheforcing, dus 2♦."],["pas",f270,"6-10 pt. en maar 4 krt. ♥: je speelt 1SA."]],null],
"1♣ > 1♥ > 1SA > 2♣ > 2♦":[f271,[["2♥",f272,"6+ krt. ♥ en 11-12 pt."],["2SA",f273,"Precies 5 krt. ♥ en 11-12 pt."],["3♣",f274,"5-5 in ♥ en ♣ met 11-12 pt.: inviterend."],["3♦",f275,"5-5 in ♥ en ♦ met 11-12 pt.: inviterend."]],null],
"1♣ > 1♥ > 1SA > 2♦":[f277,[["2♥",f278,"3 krt. ♥: de 5-3 fit is gevonden."],["2SA",f279,"Geen 3 krt. ♥."]],null],
"1♣ > 1♥ > 1SA > 2♦ > 2SA":[f280,[["3♥",f281,"6+ krt. ♥: nog steeds een mogelijke fit."],["3SA",f282,"Maar 5 krt. ♥ en geen tweede vijfkaart: 3SA."],["3♣",f274,"5-5 in ♥ en ♣."],["3♦",f275,"5-5 in ♥ en ♦."]],null],
"1♣ > 1♥ > 2SA > 3♣":[f284,[["3♥",f285,"3 krt. ♥: laten zien."],["3♦",f286,"Geen 3 krt. ♥: 3♦."]],null],
"1♣ > 1♠ > 1SA":[f261,[["2♠",f290,"5 krt. ♠ en 6-10 pt.: gewoon 2♠, om te spelen."],["2♣",f291,"5+ krt. ♠ en 11-12 pt.: inviterend, dus via 2♣."],["2♦",f292,"5+ krt. ♠ en 13+ pt.: mancheforcing, dus 2♦."],["pas",f293,"6-10 pt. en maar 4 krt. ♠: je speelt 1SA."]],null],
"1♣ > 1♠ > 1SA > 2♣ > 2♦":[f294,[["2♠",f295,"6+ krt. ♠ en 11-12 pt."],["2SA",f296,"Precies 5 krt. ♠ en 11-12 pt."],["3♣",f297,"5-5 in ♠ en ♣ met 11-12 pt.: inviterend."],["3♦",f298,"5-5 in ♠ en ♦ met 11-12 pt.: inviterend."]],null],
"1♣ > 1♠ > 1SA > 2♦":[f300,[["2♠",f301,"3 krt. ♠: de 5-3 fit is gevonden."],["2SA",f302,"Geen 3 krt. ♠."]],null],
"1♣ > 1♠ > 1SA > 2♦ > 2SA":[f303,[["3♠",f304,"6+ krt. ♠: nog steeds een mogelijke fit."],["3SA",f305,"Maar 5 krt. ♠ en geen tweede vijfkaart: 3SA."],["3♣",f297,"5-5 in ♠ en ♣."],["3♦",f298,"5-5 in ♠ en ♦."]],null],
"1♣ > 1♠ > 2SA > 3♣":[f307,[["3♠",f308,"3 krt. ♠: die toon je altijd eerst, ook met 4 krt. ♥ erbij."],["3♥",f309,"Geen 3 krt. ♠, wel 4 krt. ♥."],["3♦",f310,"Geen 3 krt. ♠ en geen 4 krt. ♥: 3♦."]],null],
"1♦ > 1♥ > 1SA":[f261,[["2♥",f265,"5 krt. ♥ en 6-10 pt.: gewoon 2♥, om te spelen."],["2♣",f267,"5+ krt. ♥ en 11-12 pt.: inviterend, dus via 2♣."],["2♦",f269,"5+ krt. ♥ en 13+ pt.: mancheforcing, dus 2♦."],["pas",f270,"6-10 pt. en maar 4 krt. ♥: je speelt 1SA."]],null],
"1♦ > 1♥ > 1SA > 2♣ > 2♦":[f271,[["2♥",f272,"6+ krt. ♥ en 11-12 pt."],["2SA",f273,"Precies 5 krt. ♥ en 11-12 pt."],["3♣",f274,"5-5 in ♥ en ♣ met 11-12 pt.: inviterend."],["3♦",f275,"5-5 in ♥ en ♦ met 11-12 pt.: inviterend."]],null],
"1♦ > 1♥ > 1SA > 2♦":[f311,[["2♥",f278,"3 krt. ♥: de 5-3 fit is gevonden."],["2SA",f279,"Geen 3 krt. ♥."]],null],
"1♦ > 1♥ > 1SA > 2♦ > 2SA":[f280,[["3♥",f281,"6+ krt. ♥: nog steeds een mogelijke fit."],["3SA",f282,"Maar 5 krt. ♥ en geen tweede vijfkaart: 3SA."],["3♣",f274,"5-5 in ♥ en ♣."],["3♦",f275,"5-5 in ♥ en ♦."]],null],
"1♦ > 1♥ > 2SA > 3♣":[f312,[["3♥",f285,"3 krt. ♥: laten zien."],["3♦",f286,"Geen 3 krt. ♥: 3♦."]],null],
"1♦ > 1♠ > 1SA":[f261,[["2♠",f290,"5 krt. ♠ en 6-10 pt.: gewoon 2♠, om te spelen."],["2♣",f291,"5+ krt. ♠ en 11-12 pt.: inviterend, dus via 2♣."],["2♦",f292,"5+ krt. ♠ en 13+ pt.: mancheforcing, dus 2♦."],["pas",f293,"6-10 pt. en maar 4 krt. ♠: je speelt 1SA."]],null],
"1♦ > 1♠ > 1SA > 2♣ > 2♦":[f294,[["2♠",f295,"6+ krt. ♠ en 11-12 pt."],["2SA",f296,"Precies 5 krt. ♠ en 11-12 pt."],["3♣",f297,"5-5 in ♠ en ♣ met 11-12 pt.: inviterend."],["3♦",f298,"5-5 in ♠ en ♦ met 11-12 pt.: inviterend."]],null],
"1♦ > 1♠ > 1SA > 2♦":[f313,[["2♠",f301,"3 krt. ♠: de 5-3 fit is gevonden."],["2SA",f302,"Geen 3 krt. ♠."]],null],
"1♦ > 1♠ > 1SA > 2♦ > 2SA":[f303,[["3♠",f304,"6+ krt. ♠: nog steeds een mogelijke fit."],["3SA",f305,"Maar 5 krt. ♠ en geen tweede vijfkaart: 3SA."],["3♣",f297,"5-5 in ♠ en ♣."],["3♦",f298,"5-5 in ♠ en ♦."]],null],
"1♦ > 1♠ > 2SA > 3♣":[f314,[["3♠",f308,"3 krt. ♠: die toon je altijd eerst, ook met 4 krt. ♥ erbij."],["3♥",f309,"Geen 3 krt. ♠, wel 4 krt. ♥."],["3♦",f310,"Geen 3 krt. ♠ en geen 4 krt. ♥: 3♦."]],null],
"2♣":[f315,[["2SA",f316,"15+ pt.: vragen naar verdeling en kracht."],["2♥",f317,"Voorkeur voor ♥, met minstens 3 kaarten."],["2♠",f318,"Voorkeur voor ♠, met minstens 3 kaarten."],["2♦",f319,"Geen voorkeur tussen ♥ en ♠: laat openaar kiezen."],["3♣",f320,"6 krt. ♣ en geen steun: om te spelen."],["3♦",f321,"6 krt. ♦ en geen steun: om te spelen."]],null],
"2♣ > 2SA":[f322,[["3♣",f323,"6-8 pt. met 5/4 hoog."],["3♦",f324,"6-8 pt. met 4/4 hoog."],["3♥",f325,"9-10 pt. met 5 krt. ♠ en 4 krt. ♥."],["3♠",f326,"9-10 pt. met 4 krt. ♠ en 5 krt. ♥."],["3SA",f327,"9-10 pt. met 4/4 hoog."]],null],
"2♦":[f328,[["2♥",f329,"Te weinig voor de manche: vraag met 2♥ welke hoge kleur het is."],["2♥",f330,"Geen steun in ♥ en geen 15+ pt.: gewoon 2♥ als vraag."],["2♠",f331,"Steun in ♥ en 12-14 pt.: heeft partner ♥, dan is de manche kansrijk. Met ♠ mag hij passen."],["2SA",f332,"15+ pt.: vragen naar kleur en kracht."]],null],
"2♦ > 2♥":[f333,[["pas",f334,"♥ is je kleur: passen."],["2♠",f335,"♠ is je kleur: corrigeren."]],null],
"2♦ > 2♠":[f333,[["pas",f335,"♠ is je kleur: passen."],["3♥",f338,f339],["4♥",f340,f339]],null],
"2♦ > 2SA":[f333,[["3♣",f341,"6 krt. ♥ met 9-10 pt."],["3♦",f342,"6 krt. ♠ met 9-10 pt."],["3♥",f343,"6 krt. ♠ met 11 pt. Je biedt de andere kleur, zodat partner leider wordt."],["3♠",f344,"6 krt. ♥ met 11 pt. Je biedt de andere kleur, zodat partner leider wordt."]],null],
"2♥":[f345,[["2SA",f346,"15+ pt.: vragen naar kracht en verdeling."],["3♣",f347,"6+ krt. ♣ en hooguit 1 krt. ♥: om te spelen."],["3♦",f348,"6+ krt. ♦ en hooguit 1 krt. ♥: om te spelen."],["2♠",f349,"6+ krt. ♠ en hooguit 1 krt. ♥: om te spelen."],["pas",f350,"Hooguit 2 krt. ♥ en geen 15 pt.: geen geschikte verhoging, dus passen."]],null],
"2♥ > 2SA":[f351,[["3♣",f352,"5 krt. ♥, 6-8 pt. en geen 3 krt. ♠."],["3♦",f353,"5 krt. ♥, 6-8 pt. en 3 krt. ♠."],["3♥",f354,"6 krt. ♥ en 6-8 pt."],["3♠",f355,"5 krt. ♥, 9-11 pt. en 3 krt. ♠."],["3SA",f356,"5 krt. ♥, 9-11 pt. en geen 3 krt. ♠."]],null],
"2♠":[f357,[["2SA",f346,"15+ pt.: vragen naar kracht en verdeling."],["3♣",f358,"6+ krt. ♣ en hooguit 1 krt. ♠: om te spelen."],["3♦",f359,"6+ krt. ♦ en hooguit 1 krt. ♠: om te spelen."],["3♥",f360,"6+ krt. ♥ en hooguit 1 krt. ♠: om te spelen."],["pas",f361,"Hooguit 2 krt. ♠ en geen 15 pt.: geen geschikte verhoging, dus passen."]],null],
"2♠ > 2SA":[f362,[["3♣",f363,"5 krt. ♠, 6-8 pt. en geen 3 krt. ♥."],["3♦",f364,"5 krt. ♠, 6-8 pt. en 3 krt. ♥."],["3♠",f365,"6 krt. ♠ en 6-8 pt."],["3♥",f366,"5 krt. ♠, 9-11 pt. en 3 krt. ♥."],["3SA",f367,"5 krt. ♠, 9-11 pt. en geen 3 krt. ♥."]],null],
"1SA > 3♦":[f41,[["3♥",f261,"Verplicht: je biedt de volgende kleur."]],null],
"1SA > 3♦ > 3♥":[f372,[["3SA",f369,"5 krt. ♥ en 4 krt. ♠ met 10+ pt.: 3SA maakt je verdeling bekend."],["4♣",f370,"5 krt. ♥ en 5 krt. ♣: die tweede kleur bied je nu."],["4♦",f371,"5 krt. ♥ en 5 krt. ♦: die tweede kleur bied je nu."]],null],
"1SA > 3♥":[f41,[["3♠",f261,"Verplicht: je biedt de volgende kleur."]],null],
"1SA > 3♥ > 3♠":[f375,[["3SA",f374,"5 krt. ♠ en 4 krt. ♥ met 10+ pt.: 3SA maakt je verdeling bekend."],["4♣",f370,"5 krt. ♠ en 5 krt. ♣: die tweede kleur bied je nu."],["4♦",f371,"5 krt. ♠ en 5 krt. ♦: die tweede kleur bied je nu."],["4♥",f92,"5-5 in ♥ en ♠: na 3♥ en 3♠ bied je 4♥."]],null],
"1SA > 4SA":[f41,[["pas",f62,"14-15 pt. is een minimum: passen."],["6SA",f346,"16-17 pt. is een maximum: 6SA."]],null],
"1♥ > 1♠":[f378,[["2♠",f379,f380],["2♥",f382,"6 krt. ♥, geen steun in ♠ en 11-14 pt.: 2♥."],["3♥",f383,"6 krt. ♥, geen steun in ♠ en 15-17 pt.: 3♥. Partner mag passen."],["2♣",f385,f387],["2♦",f388,f389],["1SA",f390,"12-13 pt., vlak, hooguit 2 krt. ♠ en geen tweede kleur: 1SA."],["3♠",f391,"4 krt. ♠ en 15-17 pt.: steunen met een sprong."],["4♠",f392,"4 krt. ♠ en 18-19 pt.: direct de manche."],["3♣",f394,"5+ krt. ♥ en 4+ krt. ♣ met 18-19 pt.: je tweede kleur met een sprong, mancheforcing."],["3♦",f395,"5+ krt. ♥ en 4+ krt. ♦ met 18-19 pt.: je tweede kleur met een sprong, mancheforcing."]],null],
"1♣ > 1♥":[f399,[["2♥",f401,"4 krt. steun in ♥ en 12-14 pt."],["3♥",f402,"4 krt. steun in ♥ en 15-17 pt."],["4♥",f403,"4 krt. steun in ♥ en 18-19 pt."],["1SA",f405,"Evenwichtig met 12-13 pt. en geen passend ander bod: 1SA."],["2SA",f406,"Evenwichtig met 18-19 pt.: 2SA."],["2♣",f408,"6 krt. ♣ en 11-14 pt."],["3♣",f409,"6 krt. ♣ en 15-17 pt."],["3SA",f410,"6 krt. ♣ en 18-19 pt."],["1♠",f411,"4 krt. ♠ en geen 4 krt. ♥: 1♠."],["2♠",f412,"4 krt. ♠ en 18-19 pt.: sprong naar 2♠."],["2♦",f413,"Langere ♣ dan ♦ en 16-19 pt.: reverse."],["2♥",f414,"3 krt. ♥ met een singleton of renonce en 12-14 pt.: ook dan steun je."]],null],
"1♣ > 1♠":[f399,[["2♠",f416,"4 krt. steun in ♠ en 12-14 pt."],["3♠",f417,"4 krt. steun in ♠ en 15-17 pt."],["4♠",f418,"4 krt. steun in ♠ en 18-19 pt."],["1SA",f420,"Evenwichtig met 12-13 pt. en geen passend ander bod: 1SA."],["2SA",f421,"Evenwichtig met 18-19 pt.: 2SA."],["2♣",f423,"6 krt. ♣ en 11-14 pt."],["3♣",f424,"6 krt. ♣ en 15-17 pt."],["3SA",f425,"6 krt. ♣ en 18-19 pt."],["2♦",f426,"Langere ♣ dan ♦ en 16-19 pt.: reverse."],["2♥",f427,"5 krt. ♣, 4 krt. ♥ en 16-19 pt.: reverse."],["2♠",f428,"3 krt. ♠ met een singleton of renonce en 12-14 pt.: ook dan steun je."]],null],
"1♦ > 1♥":[f429,[["2♥",f401,"4 krt. steun in ♥ en 12-14 pt."],["3♥",f402,"4 krt. steun in ♥ en 15-17 pt."],["4♥",f403,"4 krt. steun in ♥ en 18-19 pt."],["1SA",f405,"Evenwichtig met 12-13 pt. en geen passend ander bod: 1SA."],["2SA",f406,"Evenwichtig met 18-19 pt.: 2SA."],["2♦",f431,"6 krt. ♦ en 11-14 pt."],["3♦",f432,"6 krt. ♦ en 15-17 pt."],["3SA",f433,"6 krt. ♦ en 18-19 pt."],["1♠",f411,"4 krt. ♠ en geen 4 krt. ♥: 1♠."],["2♠",f412,"4 krt. ♠ en 18-19 pt.: sprong naar 2♠."],["2♣",f434,"5 krt. ♦ en 4 krt. ♣: je tweede kleur."],["2♥",f414,"3 krt. ♥ met een singleton of renonce en 12-14 pt.: ook dan steun je."]],null],
"1♦ > 1♠":[f429,[["2♠",f416,"4 krt. steun in ♠ en 12-14 pt."],["3♠",f417,"4 krt. steun in ♠ en 15-17 pt."],["4♠",f418,"4 krt. steun in ♠ en 18-19 pt."],["1SA",f420,"Evenwichtig met 12-13 pt. en geen passend ander bod: 1SA."],["2SA",f421,"Evenwichtig met 18-19 pt.: 2SA."],["2♦",f436,"6 krt. ♦ en 11-14 pt."],["3♦",f437,"6 krt. ♦ en 15-17 pt."],["3SA",f438,"6 krt. ♦ en 18-19 pt."],["2♣",f439,"5 krt. ♦ en 4 krt. ♣: je tweede kleur."],["2♥",f440,"5 krt. ♦, 4 krt. ♥ en 16-19 pt.: reverse."],["2♠",f428,"3 krt. ♠ met een singleton of renonce en 12-14 pt.: ook dan steun je."]],null],
"1♣ > 1♦":[f443,[["1♥",f444,"4 krt. ♥, minstens 5 krt. ♣ en 16-19 pt.: forcing."],["1♠",f445,"4 krt. ♠, minstens 5 krt. ♣ en 16-19 pt.: forcing."],["1SA",f446,f447],["2♣",f448,"5 krt. ♣ met een singleton of renonce en 11-15 pt.: 2♣."],["2♣",f449,"6 krt. ♣ en 11-15 pt.: 2♣."],["3♣",f450,"6 krt. ♣ en 15-17 pt.: 3♣."],["3SA",f451,"6 krt. ♣ en 18-19 pt.: 3SA."]],null],
"1♦ > 2♣":[f452,[["2♦",f453,"6 krt. ♦ en 11-14 pt.: 2♦."],["2♥",f454,"4 krt. ♥, langere ♦ en 16-19 pt.: reverse, rondeforcing."],["2♠",f455,"4 krt. ♠, langere ♦ en 16-19 pt.: reverse, rondeforcing."],["2SA",f456,"Evenwichtig met 12-13 pt.: 2SA. Partner mag passen."],["3♦",f457,"6 krt. ♦ en 15-17 pt.: 3♦, mancheforcing."],["3SA",f458,"6 krt. ♦ en 18-19 pt.: 3SA."],["2♠",f459,"6 krt. ♦, een sterke 3 krt. ♠ en minstens 15 pt.: 2♠, rondeforcing. Heeft partner dekking in ♥, dan kan het nog 3SA worden."]],null],
"2♣ > 2♦":[f322,[["2♥",f460,f461],["2♠",f462,"♠ is je langste hoge kleur."]],null],
"1♣ > 1♥ > 2♥":[f465,[["pas",f466,f467],["3♥",f468,f469],["4♥",f470,f471]],null],
"1♣ > 1♥ > 2♥ > 3♥":[f473,[["pas",f474,f475],["4♥",f470,f476]],null],
"1♣ > 1♠ > 2♠":[f477,[["pas",f466,f467],["3♠",f468,f478],["4♠",f470,f479]],null],
"1♣ > 1♠ > 2♠ > 3♠":[f481,[["pas",f474,f475],["4♠",f470,f482]],null],
"1♦ > 1♥ > 2♥":[f483,[["pas",f466,f467],["3♥",f468,f469],["4♥",f470,f471]],null],
"1♦ > 1♥ > 2♥ > 3♥":[f484,[["pas",f474,f475],["4♥",f470,f476]],null],
"1♦ > 1♠ > 2♠":[f485,[["pas",f466,f467],["3♠",f468,f478],["4♠",f470,f479]],null],
"1♦ > 1♠ > 2♠ > 3♠":[f486,[["pas",f474,f475],["4♠",f470,f482]],null],
"2SA > 3♠ > 4♣ > 4SA":[f98,[["5♣",f488,f489],["5♦",f490,f489],["5♥",f491,f489],["5♠",f492,f489]],null],
"1♣ > 1♥ > 1SA > 2♣":[f261,[["2♦",f261,"Verplicht antwoord op 2♣."]],null],
"1♣ > 1♥ > 1SA > 2♦ > 2SA > 3SA":[f261,[["pas",f261,"Partner heeft maar 5 krt. ♥ en jij geen 3 krt. steun: 3SA is de manche."]],null],
"1♣ > 1♠ > 1SA > 2♣":[f261,[["2♦",f261,"Verplicht antwoord op 2♣."]],null],
"1♣ > 1♠ > 1SA > 2♦ > 2SA > 3SA":[f261,[["pas",f261,"Partner heeft maar 5 krt. ♠ en jij geen 3 krt. steun: 3SA is de manche."]],null],
"1♦ > 1♥ > 1SA > 2♣":[f261,[["2♦",f261,"Verplicht antwoord op 2♣."]],null],
"1♦ > 1♥ > 1SA > 2♦ > 2SA > 3SA":[f261,[["pas",f261,"Partner heeft maar 5 krt. ♥ en jij geen 3 krt. steun: 3SA is de manche."]],null],
"1♦ > 1♠ > 1SA > 2♣":[f261,[["2♦",f261,"Verplicht antwoord op 2♣."]],null],
"1♦ > 1♠ > 1SA > 2♦ > 2SA > 3SA":[f261,[["pas",f261,"Partner heeft maar 5 krt. ♠ en jij geen 3 krt. steun: 3SA is de manche."]],null],
"1♣ > 1♥ > 1♠":[f493,[["2♥",f494,"5 krt. ♥ en 6-10 pt.: 2♥, om te spelen."],["2♣",f266,"5+ krt. ♥ en 11-12 pt.: inviterend, dus via 2♣."],["2♦",f268,"5+ krt. ♥ en 13+ pt.: mancheforcing, dus 2♦."]],null],
"1♣ > 1♥ > 1♠ > 2♣":[f261,[["2♦",f261,"Verplicht antwoord op 2♣."]],null],
"1♣ > 1♥ > 1♠ > 2♦":[f261,[["2♥",f285,"3 krt. ♥: de 5-3 fit is gevonden."],["2SA",f286,"Geen 3 krt. ♥."]],null],
"1♣ > 1♥ > 1♠ > 2♦ > 2SA":[f280,[["3♥",f281,"6+ krt. ♥: nog steeds een mogelijke fit."],["3SA",f282,"Maar 5 krt. ♥ en geen tweede vijfkaart: 3SA."],["3♣",f274,"5-5 in ♥ en ♣."],["3♦",f275,"5-5 in ♥ en ♦."]],null],
"1♣ > 1♥ > 1♠ > 2♣ > 2♦":[f271,[["2♥",f272,"6+ krt. ♥ en 11-12 pt."],["2SA",f273,"Precies 5 krt. ♥ en 11-12 pt."],["3♣",f274,"5-5 in ♥ en ♣ met 11-12 pt.: inviterend."],["3♦",f275,"5-5 in ♥ en ♦ met 11-12 pt.: inviterend."]],null],
"1♣ > 1♥ > 1♠ > 2♦ > 2SA > 3SA":[f261,[["pas",f261,"Partner heeft maar 5 krt. ♥ en jij geen 3 krt. steun: 3SA is de manche."]],null],
"1♦ > 1♥ > 1♠":[f493,[["2♥",f494,"5 krt. ♥ en 6-10 pt.: 2♥, om te spelen."],["2♣",f266,"5+ krt. ♥ en 11-12 pt.: inviterend, dus via 2♣."],["2♦",f268,"5+ krt. ♥ en 13+ pt.: mancheforcing, dus 2♦."]],null],
"1♦ > 1♥ > 1♠ > 2♣":[f261,[["2♦",f261,"Verplicht antwoord op 2♣."]],null],
"1♦ > 1♥ > 1♠ > 2♦":[f261,[["2♥",f285,"3 krt. ♥: de 5-3 fit is gevonden."],["2SA",f286,"Geen 3 krt. ♥."]],null],
"1♦ > 1♥ > 1♠ > 2♦ > 2SA":[f280,[["3♥",f281,"6+ krt. ♥: nog steeds een mogelijke fit."],["3SA",f282,"Maar 5 krt. ♥ en geen tweede vijfkaart: 3SA."],["3♣",f274,"5-5 in ♥ en ♣."],["3♦",f275,"5-5 in ♥ en ♦."]],null],
"1♦ > 1♥ > 1♠ > 2♣ > 2♦":[f271,[["2♥",f272,"6+ krt. ♥ en 11-12 pt."],["2SA",f273,"Precies 5 krt. ♥ en 11-12 pt."],["3♣",f274,"5-5 in ♥ en ♣ met 11-12 pt.: inviterend."],["3♦",f275,"5-5 in ♥ en ♦ met 11-12 pt.: inviterend."]],null],
"1♦ > 1♥ > 1♠ > 2♦ > 2SA > 3SA":[f261,[["pas",f261,"Partner heeft maar 5 krt. ♥ en jij geen 3 krt. steun: 3SA is de manche."]],null],
"1♥ > 2♥ > 2♠ > 3♥":[f261,[["pas",f261,"Partner neemt je uitnodiging niet aan: passen."]],null],
"1♥ > 2♥ > 2SA > 3♥":[f261,[["pas",f261,"Partner neemt je uitnodiging niet aan: passen."]],null],
"1♥ > 2♥ > 3♣ > 3♥":[f261,[["pas",f261,"Partner neemt je uitnodiging niet aan: passen."]],null],
"1♥ > 2♥ > 3♦ > 3♥":[f261,[["pas",f261,"Partner neemt je uitnodiging niet aan: passen."]],null],
"1SA > 2♣ > 3♣":[f495,[["3SA",f279,"Geen 3 krt. ♥: 3SA."],["4♥",f496,"3+ krt. ♥ mee: de manche in ♥."]],null],
"1SA > 2♣ > 3♥":[f495,[["3SA",f279,"Geen 3 krt. ♥: 3SA."],["4♥",f496,"3+ krt. ♥ mee: de manche in ♥."]],null],
"1♠ > 2♠ > 2SA > 3♠":[f261,[["pas",f261,"Partner neemt je uitnodiging niet aan: passen."]],null],
"1♠ > 2♠ > 3♣ > 3♠":[f261,[["pas",f261,"Partner neemt je uitnodiging niet aan: passen."]],null],
"1♠ > 2♠ > 3♦ > 3♠":[f261,[["pas",f261,"Partner neemt je uitnodiging niet aan: passen."]],null],
"1♠ > 2♠ > 3♥ > 3♠":[f261,[["pas",f261,"Partner neemt je uitnodiging niet aan: passen."]],null],
"1SA > 2♣ > 3♦":[f495,[["3SA",f302,"Geen 3 krt. ♠: 3SA."],["4♠",f497,"3+ krt. ♠ mee: de manche in ♠."]],null],
"1SA > 2♣ > 3♠":[f495,[["3SA",f302,"Geen 3 krt. ♠: 3SA."],["4♠",f497,"3+ krt. ♠ mee: de manche in ♠."]],null],
"1SA > 2♣ > 2♥ > 2♠ > 2SA":[f261,[["pas",f261,"Partner heeft een minimum en geen fit in ♠: 2SA is hoog genoeg."]],null],
"1SA > 2♠ > 3♣":[f261,[["pas",f261,"Zwak met ♣: je bent waar je wilt zijn."]],null],
"1SA > 2SA > 3♦":[f261,[["pas",f261,"Zwak met ♦: je bent waar je wilt zijn."]],null],
"1SA > 3♣ > 3SA":[f261,[["pas",f261,"Partner heeft geen 4 of 5 krt. hoog: 3SA is de manche."]],null],
"1SA > 3♣ > 3♦ > 3♥":[f261,[["4♠",f415,"Partner toont met 3♥ juist 4 krt. ♠, en die heb jij ook: 4♠."],["3SA",f498,"Partner toont met 3♥ juist 4 krt. ♠, en die heb jij niet: 3SA."]],null],
"1SA > 3♣ > 3♦ > 3♥ > 4♠":[f261,[["pas",f261,"De fit is gevonden en de manche bereikt: passen."]],null],
"1SA > 3♣ > 3♦ > 3♥ > 3SA":[f261,[["pas",f261,"Geen fit in een hoge kleur, dus 3SA is de manche."]],null],
"1SA > 3♣ > 3♦ > 3♠":[f261,[["4♥",f400,"Partner toont met 3♠ juist 4 krt. ♥, en die heb jij ook: 4♥."],["3SA",f499,"Partner toont met 3♠ juist 4 krt. ♥, en die heb jij niet: 3SA."]],null],
"1SA > 3♣ > 3♦ > 3♠ > 4♥":[f261,[["pas",f261,"De fit is gevonden en de manche bereikt: passen."]],null],
"1SA > 3♣ > 3♦ > 3♠ > 3SA":[f261,[["pas",f261,"Geen fit in een hoge kleur, dus 3SA is de manche."]],null],
"1SA > 3♣ > 3♦ > 4♦":[f261,[["4♥",f400,"Partner heeft allebei de hoge kleuren en jij 4 krt. ♥: 4♥."],["4♠",f415,"Partner heeft allebei de hoge kleuren en jij 4 krt. ♠: 4♠."]],null],
"1SA > 3♣ > 3♦ > 4♦ > 4♥":[f261,[["pas",f261,"De fit is gevonden en de manche bereikt: passen."]],null],
"1SA > 3♣ > 3♦ > 4♦ > 4♠":[f261,[["pas",f261,"De fit is gevonden en de manche bereikt: passen."]],null],
"2SA > 3♣ > 3SA":[f261,[["pas",f261,"Partner heeft geen 4 of 5 krt. hoog: 3SA is de manche."]],null],
"2SA > 3♣ > 3♦ > 3♥":[f261,[["4♠",f415,"Partner toont met 3♥ juist 4 krt. ♠, en die heb jij ook: 4♠."],["3SA",f498,"Partner toont met 3♥ juist 4 krt. ♠, en die heb jij niet: 3SA."]],null],
"2SA > 3♣ > 3♦ > 3♥ > 4♠":[f261,[["pas",f261,"De fit is gevonden en de manche bereikt: passen."]],null],
"2SA > 3♣ > 3♦ > 3♥ > 3SA":[f261,[["pas",f261,"Geen fit in een hoge kleur, dus 3SA is de manche."]],null],
"2SA > 3♣ > 3♦ > 3♠":[f261,[["4♥",f400,"Partner toont met 3♠ juist 4 krt. ♥, en die heb jij ook: 4♥."],["3SA",f499,"Partner toont met 3♠ juist 4 krt. ♥, en die heb jij niet: 3SA."]],null],
"2SA > 3♣ > 3♦ > 3♠ > 4♥":[f261,[["pas",f261,"De fit is gevonden en de manche bereikt: passen."]],null],
"2SA > 3♣ > 3♦ > 3♠ > 3SA":[f261,[["pas",f261,"Geen fit in een hoge kleur, dus 3SA is de manche."]],null],
"2SA > 3♣ > 3♦ > 4♦":[f261,[["4♥",f400,"Partner heeft allebei de hoge kleuren en jij 4 krt. ♥: 4♥."],["4♠",f415,"Partner heeft allebei de hoge kleuren en jij 4 krt. ♠: 4♠."]],null],
"2SA > 3♣ > 3♦ > 4♦ > 4♥":[f261,[["pas",f261,"De fit is gevonden en de manche bereikt: passen."]],null],
"2SA > 3♣ > 3♦ > 4♦ > 4♠":[f261,[["pas",f261,"De fit is gevonden en de manche bereikt: passen."]],null],
"2SA > 3♥":[f98,[["4♠",f500,"4 krt. ♠ en 22 pt.: sprong."],["3♠",f501,"Gewoon de transfer aannemen."]],null],
"2SA > 3♠":[f261,[["4♣",f261,"Verplicht: met zijn volgende bod vertelt partner welke hand hij heeft."]],null],
"2♣ > 2♥":[f261,[["pas",f322,"Partner heeft voorkeur voor ♥ en jij bent zwak: passen."]],null],
"2♣ > 2♠":[f261,[["pas",f322,"Partner heeft voorkeur voor ♠ en jij bent zwak: passen."]],null],
"2♣ > 2♦ > 2♥":[f261,[["pas",f502,"Partner is zwak en jij hebt niet genoeg voor de manche: passen."]],null],
"2♣ > 2♦ > 2♠":[f261,[["pas",f502,"Partner is zwak en jij hebt niet genoeg voor de manche: passen."]],null],
"2♦ > 2♥ > 2♠":[f261,[["pas",f502,"Partner is zwak met 6 krt. ♠ en jij hebt niet genoeg voor de manche: passen."]],null],
"1♣ > 3SA":[f261,[["pas",f261,"Partners bod is een eindbod: passen."]],null],
"1♦ > 3SA":[f261,[["pas",f261,"Partners bod is een eindbod: passen."]],null],
"1♣ > 2♣ > 3♣":[f261,[["pas",f261,"Partners bod is een eindbod: passen."]],null],
"1♦ > 2♦ > 3♦":[f261,[["pas",f261,"Partners bod is een eindbod: passen."]],null],
"1♣ > 1♥ > 3SA":[f261,[["pas",f261,"Partners bod is een eindbod: passen."]],null],
"1♣ > 1♥ > 1SA > 2♥":[f261,[["pas",f261,"Partners bod is een eindbod: passen."]],null],
"1♣ > 1♥ > 1♠ > 2♥":[f261,[["pas",f261,"Partners bod is een eindbod: passen."]],null],
"1♣ > 1♠ > 3SA":[f261,[["pas",f261,"Partners bod is een eindbod: passen."]],null],
"1♣ > 1♠ > 1SA > 2♠":[f261,[["pas",f261,"Partners bod is een eindbod: passen."]],null],
"1♦ > 1♥ > 3SA":[f261,[["pas",f261,"Partners bod is een eindbod: passen."]],null],
"1♦ > 1♥ > 1SA > 2♥":[f261,[["pas",f261,"Partners bod is een eindbod: passen."]],null],
"1♦ > 1♥ > 1♠ > 2♥":[f261,[["pas",f261,"Partners bod is een eindbod: passen."]],null],
"1♦ > 1♠ > 3SA":[f261,[["pas",f261,"Partners bod is een eindbod: passen."]],null],
"1♦ > 1♠ > 1SA > 2♠":[f261,[["pas",f261,"Partners bod is een eindbod: passen."]],null],
"1♥ > 3SA":[f261,[["pas",f261,"Partners bod is een eindbod: passen."]],null],
"1♥ > 4♥":[f261,[["pas",f261,"Partners bod is een eindbod: passen."]],null],
"1♥ > 2♥ > 3♥":[f261,[["pas",f261,"Partners bod is een eindbod: passen."]],null],
"1♥ > 2♥ > 2SA > 4♥":[f261,[["pas",f261,"Partners bod is een eindbod: passen."]],null],
"1♥ > 2♥ > 2♠ > 4♥":[f261,[["pas",f261,"Partners bod is een eindbod: passen."]],null],
"1♥ > 2♥ > 3♣ > 4♥":[f261,[["pas",f261,"Partners bod is een eindbod: passen."]],null],
"1♥ > 2♥ > 3♦ > 4♥":[f261,[["pas",f261,"Partners bod is een eindbod: passen."]],null],
"1♠ > 3SA":[f261,[["pas",f261,"Partners bod is een eindbod: passen."]],null],
"1♠ > 4♠":[f261,[["pas",f261,"Partners bod is een eindbod: passen."]],null],
"1♠ > 2♠ > 3♠":[f261,[["pas",f261,"Partners bod is een eindbod: passen."]],null],
"1♠ > 2♠ > 2SA > 4♠":[f261,[["pas",f261,"Partners bod is een eindbod: passen."]],null],
"1♠ > 2♠ > 3♣ > 4♠":[f261,[["pas",f261,"Partners bod is een eindbod: passen."]],null],
"1♠ > 2♠ > 3♦ > 4♠":[f261,[["pas",f261,"Partners bod is een eindbod: passen."]],null],
"1♠ > 2♠ > 3♥ > 4♠":[f261,[["pas",f261,"Partners bod is een eindbod: passen."]],null],
"1♠ > 2♥ > 3SA":[f261,[["pas",f261,"Partners bod is een eindbod: passen."]],null],
"1SA > 3SA":[f261,[["pas",f261,"Partners bod is een eindbod: passen."]],null],
"1SA > 2♠ > 2SA > 3♣":[f261,[["pas",f261,"Partners bod is een eindbod: passen."]],null],
"1SA > 2♠ > 2SA > 3SA":[f261,[["pas",f261,"Partners bod is een eindbod: passen."]],null],
"1SA > 2SA > 3♣ > 3♦":[f261,[["pas",f261,"Partners bod is een eindbod: passen."]],null],
"1SA > 2SA > 3♣ > 3SA":[f261,[["pas",f261,"Partners bod is een eindbod: passen."]],null],
"1SA > 2♦ > 2♥ > 4♥":[f261,[["pas",f261,"Partners bod is een eindbod: passen."]],null],
"1SA > 2♥ > 2♠ > 4♠":[f261,[["pas",f261,"Partners bod is een eindbod: passen."]],null],
"2SA > 3SA":[f261,[["pas",f261,"Partners bod is een eindbod: passen."]],null],
"2SA > 3♠ > 4♣ > 4♦":[f261,[["pas",f261,"Partners bod is een eindbod: passen."]],null],
"2SA > 3♣ > 3♦ > 3SA":[f261,[["pas",f261,"Partners bod is een eindbod: passen."]],null],
"2♣ > 3♣":[f261,[["pas",f261,"Partners bod is een eindbod: passen."]],null],
"2♣ > 3♦":[f261,[["pas",f261,"Partners bod is een eindbod: passen."]],null],
"2♣ > 2♦ > 4♥":[f261,[["pas",f261,"Partners bod is een eindbod: passen."]],null],
"2♣ > 2♦ > 4♠":[f261,[["pas",f261,"Partners bod is een eindbod: passen."]],null],
"2♣ > 2♥ > 4♥":[f261,[["pas",f261,"Partners bod is een eindbod: passen."]],null],
"2♣ > 2♥ > 4♠":[f261,[["pas",f261,"Partners bod is een eindbod: passen."]],null],
"2♣ > 2♠ > 4♥":[f261,[["pas",f261,"Partners bod is een eindbod: passen."]],null],
"2♣ > 2♠ > 4♠":[f261,[["pas",f261,"Partners bod is een eindbod: passen."]],null],
"2♥ > 2♠":[f261,[["pas",f261,"Partners bod is een eindbod: passen."]],null],
"2♥ > 3♣":[f261,[["pas",f261,"Partners bod is een eindbod: passen."]],null],
"2♥ > 3♦":[f261,[["pas",f261,"Partners bod is een eindbod: passen."]],null],
"2♥ > 4♥":[f261,[["pas",f261,"Partners bod is een eindbod: passen."]],null],
"2♠ > 3♣":[f261,[["pas",f261,"Partners bod is een eindbod: passen."]],null],
"2♠ > 3♦":[f261,[["pas",f261,"Partners bod is een eindbod: passen."]],null],
"2♠ > 3♥":[f261,[["pas",f261,"Partners bod is een eindbod: passen."]],null],
"2♠ > 4♠":[f261,[["pas",f261,"Partners bod is een eindbod: passen."]],null],
"1♣ > 1♦ > 3SA":[f261,[["pas",f261,"Partners bod is een eindbod: passen."]],null],
"1♦ > 2♣ > 3SA":[f261,[["pas",f261,"Partners bod is een eindbod: passen."]],null],
"1SA > 2♣ > 2♦ > 2SA > 3SA":[f261,[["pas",f261,"Partners bod is een eindbod: passen."]],null],
"1SA > 2♣ > 2♥ > 2SA > 3SA":[f261,[["pas",f261,"Partners bod is een eindbod: passen."]],null],
"1SA > 2♣ > 2♠ > 2SA > 3SA":[f261,[["pas",f261,"Partners bod is een eindbod: passen."]],null],
"1SA > 2♣ > 2♥ > 2♠ > 3SA":[f261,[["pas",f261,"Partners bod is een eindbod: passen."]],null],
"1SA > 2♣ > 2♥ > 2♠ > 4♠":[f261,[["pas",f261,"Partners bod is een eindbod: passen."]],null],
"1SA > 6SA":[f261,[["pas",f261,"Partners bod is een eindbod: passen."]],null],
"1SA > 4SA > 6SA":[f261,[["pas",f261,"Partners bod is een eindbod: passen."]],null],
"1♥ > 1♠ > 4♠":[f261,[["pas",f261,"Partners bod is een eindbod: passen."]],null],
"1♣ > 1♥ > 4♥":[f261,[["pas",f261,"Partners bod is een eindbod: passen."]],null],
"1♣ > 1♥ > 2♥ > 4♥":[f261,[["pas",f261,"Partners bod is een eindbod: passen."]],null],
"1♣ > 1♥ > 2♥ > 3♥ > 4♥":[f261,[["pas",f261,"Partners bod is een eindbod: passen."]],null],
"1♣ > 1♠ > 4♠":[f261,[["pas",f261,"Partners bod is een eindbod: passen."]],null],
"1♣ > 1♠ > 2♠ > 4♠":[f261,[["pas",f261,"Partners bod is een eindbod: passen."]],null],
"1♣ > 1♠ > 2♠ > 3♠ > 4♠":[f261,[["pas",f261,"Partners bod is een eindbod: passen."]],null],
"1♦ > 1♥ > 4♥":[f261,[["pas",f261,"Partners bod is een eindbod: passen."]],null],
"1♦ > 1♥ > 2♥ > 4♥":[f261,[["pas",f261,"Partners bod is een eindbod: passen."]],null],
"1♦ > 1♥ > 2♥ > 3♥ > 4♥":[f261,[["pas",f261,"Partners bod is een eindbod: passen."]],null],
"1♦ > 1♠ > 4♠":[f261,[["pas",f261,"Partners bod is een eindbod: passen."]],null],
"1♦ > 1♠ > 2♠ > 4♠":[f261,[["pas",f261,"Partners bod is een eindbod: passen."]],null],
"1♦ > 1♠ > 2♠ > 3♠ > 4♠":[f261,[["pas",f261,"Partners bod is een eindbod: passen."]],null],
"1♥ > 2♥ > 4♥":[f261,[["pas",f261,"Partners bod is een eindbod: passen."]],null],
"1♠ > 2♠ > 4♠":[f261,[["pas",f261,"Partners bod is een eindbod: passen."]],null],
"2♦ > 2♠ > 4♥":[f261,[["pas",f261,"Partners bod is een eindbod: passen."]],null],
"1SA > 2♣ > 3♣ > 3♥":[f261,[["pas",f261,"Partners bod is een eindbod: passen."]],null],
"1SA > 2♣ > 3♣ > 3SA":[f261,[["pas",f261,"Partners bod is een eindbod: passen."]],null],
"1SA > 2♣ > 3♣ > 4♥":[f261,[["pas",f261,"Partners bod is een eindbod: passen."]],null],
"1SA > 2♣ > 3♦ > 3♠":[f261,[["pas",f261,"Partners bod is een eindbod: passen."]],null],
"1SA > 2♣ > 3♦ > 3SA":[f261,[["pas",f261,"Partners bod is een eindbod: passen."]],null],
"1SA > 2♣ > 3♦ > 4♠":[f261,[["pas",f261,"Partners bod is een eindbod: passen."]],null],
"1SA > 2♣ > 3♥ > 3SA":[f261,[["pas",f261,"Partners bod is een eindbod: passen."]],null],
"1SA > 2♣ > 3♥ > 4♥":[f261,[["pas",f261,"Partners bod is een eindbod: passen."]],null],
"1SA > 2♣ > 3♠ > 3SA":[f261,[["pas",f261,"Partners bod is een eindbod: passen."]],null],
"1SA > 2♣ > 3♠ > 4♠":[f261,[["pas",f261,"Partners bod is een eindbod: passen."]],null],
"2SA > 3♠ > 4♣ > 4♥ > 5♣":[f261,[["pas",f261,"Partners bod is een eindbod: passen."]],null],
"2SA > 3♠ > 4♣ > 4♥ > 6♣":[f261,[["pas",f261,"Partners bod is een eindbod: passen."]],null],
"(1♣)":[f168,[["dbl",f503,"11-15 pt. en minstens 3 kaarten in elke andere kleur: informatiedoublet."],["dbl",f504,"16+ pt. met een eigen kleur: te sterk voor een volgbod, dus eerst doublet."],["1SA",f505,"Raptor: een 4 krt. in een ongeboden hoge kleur met een langere lage kleur."],["2♣",f506,"4+/4+ in ♥ en ♠ met 6-10 pt.: hun kleur bieden."],["2SA",f507,"5/5 in ♥ en ♠ met 8-11 pt."],["1♦",f508,"5+ krt. ♦ en 11-15 pt.: een gewoon volgbod op 1-niveau."],["1♥",f509,"5+ krt. ♥ en 11-15 pt.: een gewoon volgbod op 1-niveau."],["1♠",f510,"5+ krt. ♠ en 11-15 pt.: een gewoon volgbod op 1-niveau."]],null],
"(1♦)":[f168,[["dbl",f511,"11-15 pt. en minstens 3 kaarten in elke andere kleur: informatiedoublet."],["dbl",f512,"16+ pt. met een eigen kleur: te sterk voor een volgbod, dus eerst doublet."],["1SA",f513,"Raptor: een 4 krt. in een ongeboden hoge kleur met een langere lage kleur."],["2♦",f506,"4+/4+ in ♥ en ♠ met 6-10 pt.: hun kleur bieden."],["2SA",f507,"5/5 in ♥ en ♠ met 8-11 pt."],["2♣",f514,"5+ krt. ♣ en 8-15 pt.: een volgbod op 2-niveau."],["1♥",f515,"5+ krt. ♥ en 11-15 pt.: een gewoon volgbod op 1-niveau."],["1♠",f516,"5+ krt. ♠ en 11-15 pt.: een gewoon volgbod op 1-niveau."]],null],
"(1♥)":[f168,[["dbl",f517,"11-15 pt. en minstens 3 kaarten in elke andere kleur: informatiedoublet."],["dbl",f518,"16+ pt. met een eigen kleur: te sterk voor een volgbod, dus eerst doublet."],["1SA",f519,"Raptor: een 4 krt. in een ongeboden hoge kleur met een langere lage kleur."],["2♥",f520,"5+ krt. ♠ en 5+ krt. in een lage kleur met 6-10 pt.: hun kleur bieden."],["2SA",f521,"5/5 in ♣ en ♦ met 8-11 pt."],["2♣",f522,"5+ krt. ♣ en 8-15 pt.: een volgbod op 2-niveau."],["2♦",f523,"5+ krt. ♦ en 8-15 pt.: een volgbod op 2-niveau."],["1♠",f524,"5+ krt. ♠ en 11-15 pt.: een gewoon volgbod op 1-niveau."]],null],
"(1♠)":[f168,[["dbl",f525,"11-15 pt. en minstens 3 kaarten in elke andere kleur: informatiedoublet."],["dbl",f526,"16+ pt. met een eigen kleur: te sterk voor een volgbod, dus eerst doublet."],["1SA",f527,"Raptor: een 4 krt. in een ongeboden hoge kleur met een langere lage kleur."],["2♠",f528,"5+ krt. ♥ en 5+ krt. in een lage kleur met 8-11 pt.: hun kleur bieden."],["2SA",f521,"5/5 in ♣ en ♦ met 8-11 pt."],["2♣",f529,"5+ krt. ♣ en 8-15 pt.: een volgbod op 2-niveau."],["2♦",f530,"5+ krt. ♦ en 8-15 pt.: een volgbod op 2-niveau."],["2♥",f531,"5+ krt. ♥ en 8-15 pt.: een volgbod op 2-niveau."]],null],
"(1SA sterk)":[f168,[["2♣",f532,"4+/4+ in ♥ en ♠."],["2♦",f533,"6+ krt. in één hoge kleur."],["2♥",f534,"Muiderberg: precies 5 krt. ♥ met minstens 4 krt. ♣ of ♦."],["2♠",f535,"Muiderberg: precies 5 krt. ♠ met minstens 4 krt. ♣ of ♦."],["2SA",f536,"5/5 in ♣ en ♦."],["dbl",f537,"16-18 pt. met een SA-verdeling."],["pas",f538,"11-15 pt. met een SA-verdeling: passen."]],null],
"(2♦ zwak)":[f168,[["dbl",f539,"13-15 pt., kort in hun kleur en steun voor de rest."],["2SA",f540,"16-18 pt. en evenwichtig."],["2♥",f541,"Goede 5+ krt. ♥ en 10-15 pt."],["2♠",f542,"Goede 5+ krt. ♠ en 10-15 pt."],["3♣",f543,"Goede 6+ krt. ♣ en 12-15 pt."],["4♦",f545,"Wereldconventie: sterke 5-5 in ♥ en ♠."]],null],
"(2♥)":[f168,[["dbl",f546,"13-15 pt., kort in hun kleur en steun voor de rest."],["2SA",f540,"16-18 pt. en evenwichtig."],["2♠",f547,"Goede 5+ krt. ♠ en 10-15 pt."],["3♣",f548,"Goede 6+ krt. ♣ en 12-15 pt."],["3♦",f549,"Goede 6+ krt. ♦ en 12-15 pt."],["4♣",f550,"Wereldconventie: sterke 5-5 in ♣ en ♠."],["4♦",f551,"Wereldconventie: sterke 5-5 in ♦ en ♠."],["4♥",f552,"Wereldconventie: sterke 5-5 in ♣ en ♦."]],null],
"(2♠)":[f168,[["dbl",f553,"13-15 pt., kort in hun kleur en steun voor de rest."],["2SA",f540,"16-18 pt. en evenwichtig."],["3♣",f554,"Goede 6+ krt. ♣ en 12-15 pt."],["3♦",f555,"Goede 6+ krt. ♦ en 12-15 pt."],["3♥",f556,"Goede 6+ krt. ♥ en 12-15 pt."],["4♣",f557,"Wereldconventie: sterke 5-5 in ♣ en ♥."],["4♦",f558,"Wereldconventie: sterke 5-5 in ♦ en ♥."],["4♠",f552,"Wereldconventie: sterke 5-5 in ♣ en ♦."]],null],
"(1♣) > dbl":[f559,[["1♦",f561,"0-7 pt. en ♦ is je langste kleur: je moet bieden, maar zonder sprong."],["1♥",f562,"0-7 pt. en ♥ is je langste kleur: je moet bieden, maar zonder sprong."],["1♠",f563,"0-7 pt. en ♠ is je langste kleur: je moet bieden, maar zonder sprong."]],null],
"(1♣) > dbl > 1♦":[f62,[["pas",f261,"Partner heeft hooguit 7 pt. en jij een gewoon doublet: passen."]],null],
"(1♣) > dbl > 1♥":[f62,[["pas",f261,"Partner heeft hooguit 7 pt. en jij een gewoon doublet: passen."]],null],
"(1♣) > dbl > 1♠":[f62,[["pas",f261,"Partner heeft hooguit 7 pt. en jij een gewoon doublet: passen."]],null],
"(1♦) > dbl":[f564,[["2♣",f566,"0-7 pt. en ♣ is je langste kleur: je moet bieden, maar zonder sprong."],["1♥",f567,"0-7 pt. en ♥ is je langste kleur: je moet bieden, maar zonder sprong."],["1♠",f568,"0-7 pt. en ♠ is je langste kleur: je moet bieden, maar zonder sprong."]],null],
"(1♦) > dbl > 2♣":[f62,[["pas",f261,"Partner heeft hooguit 7 pt. en jij een gewoon doublet: passen."]],null],
"(1♦) > dbl > 1♥":[f62,[["pas",f261,"Partner heeft hooguit 7 pt. en jij een gewoon doublet: passen."]],null],
"(1♦) > dbl > 1♠":[f62,[["pas",f261,"Partner heeft hooguit 7 pt. en jij een gewoon doublet: passen."]],null],
"(1♥) > dbl":[f569,[["2♣",f571,"0-7 pt. en ♣ is je langste kleur: je moet bieden, maar zonder sprong."],["2♦",f572,"0-7 pt. en ♦ is je langste kleur: je moet bieden, maar zonder sprong."],["1♠",f573,"0-7 pt. en ♠ is je langste kleur: je moet bieden, maar zonder sprong."]],null],
"(1♥) > dbl > 2♣":[f62,[["pas",f261,"Partner heeft hooguit 7 pt. en jij een gewoon doublet: passen."]],null],
"(1♥) > dbl > 2♦":[f62,[["pas",f261,"Partner heeft hooguit 7 pt. en jij een gewoon doublet: passen."]],null],
"(1♥) > dbl > 1♠":[f62,[["pas",f261,"Partner heeft hooguit 7 pt. en jij een gewoon doublet: passen."]],null],
"(1♠) > dbl":[f574,[["2♣",f576,"0-7 pt. en ♣ is je langste kleur: je moet bieden, maar zonder sprong."],["2♦",f577,"0-7 pt. en ♦ is je langste kleur: je moet bieden, maar zonder sprong."],["2♥",f578,"0-7 pt. en ♥ is je langste kleur: je moet bieden, maar zonder sprong."]],null],
"(1♠) > dbl > 2♣":[f62,[["pas",f261,"Partner heeft hooguit 7 pt. en jij een gewoon doublet: passen."]],null],
"(1♠) > dbl > 2♦":[f62,[["pas",f261,"Partner heeft hooguit 7 pt. en jij een gewoon doublet: passen."]],null],
"(1♠) > dbl > 2♥":[f62,[["pas",f261,"Partner heeft hooguit 7 pt. en jij een gewoon doublet: passen."]],null],
"(1♣) > 1♦":[f579,[["pas",f580,"0-7 pt.: alle antwoorden op een volgbod beginnen bij 8 pt., dus passen."]],null],
"(1♣) > 1♥":[f579,[["pas",f581,"0-7 pt.: alle antwoorden op een volgbod beginnen bij 8 pt., dus passen."]],null],
"(1♣) > 1♠":[f579,[["pas",f582,"0-7 pt.: alle antwoorden op een volgbod beginnen bij 8 pt., dus passen."]],null],
"(1♦) > 1♥":[f579,[["pas",f581,"0-7 pt.: alle antwoorden op een volgbod beginnen bij 8 pt., dus passen."]],null],
"(1♦) > 1♠":[f579,[["pas",f582,"0-7 pt.: alle antwoorden op een volgbod beginnen bij 8 pt., dus passen."]],null],
"(1♥) > 1♠":[f579,[["pas",f582,"0-7 pt.: alle antwoorden op een volgbod beginnen bij 8 pt., dus passen."]],null],
"(1♣) > 1SA > 2♦":[f261,[["pas",f261,"Partner kiest je bekende kleur om te spelen: passen."]],null],
"(1♣) > 1SA > 2♥":[f261,[["pas",f96,"♥ is je hoge kleur: passen."],["2♠",f47,"♥ is niet je kleur, ♠ wel: verbeteren naar 2♠."]],null],
"(1♣) > 1SA > 2♥ > 2♠":[f261,[["pas",f261,"Partner heeft nu zijn hoge kleur laten zien: passen."]],null],
"(1♣) > 1SA":[f579,[["2♦",f583,"Partner heeft 5+ krt. ♦ en jij steun: de bekende kleur bieden is om te spelen."],["2♥",f584,"Je speelt liever in partners hoge kleur, en die ken je nog niet. 2♥: partner past met ♥ of verbetert naar 2♠."]],null],
"(1♦) > 1SA > 2♣":[f261,[["pas",f261,"Partner kiest je bekende kleur om te spelen: passen."]],null],
"(1♦) > 1SA > 2♥":[f261,[["pas",f96,"♥ is je hoge kleur: passen."],["2♠",f47,"♥ is niet je kleur, ♠ wel: verbeteren naar 2♠."]],null],
"(1♦) > 1SA > 2♥ > 2♠":[f261,[["pas",f261,"Partner heeft nu zijn hoge kleur laten zien: passen."]],null],
"(1♦) > 1SA":[f579,[["2♣",f585,"Partner heeft 5+ krt. ♣ en jij steun: de bekende kleur bieden is om te spelen."],["2♥",f586,"Je speelt liever in partners hoge kleur, en die ken je nog niet. 2♥: partner past met ♥ of verbetert naar 2♠."]],null],
"(1♥) > 1SA > 2♠":[f261,[["pas",f261,"Partner kiest je bekende kleur om te spelen: passen."]],null],
"(1♥) > 1SA > 2♣":[f261,[["pas",f587,"♣ is je lage kleur: passen."],["2♦",f588,"♣ is niet je kleur, ♦ wel: verbeteren naar 2♦."]],null],
"(1♥) > 1SA > 2♣ > 2♦":[f261,[["pas",f261,"Partner heeft nu zijn lage kleur laten zien: passen."]],null],
"(1♥) > 1SA":[f579,[["2♠",f589,"Partner heeft 4 krt. ♠ en jij ook: de bekende kleur bieden is om te spelen."],["2♣",f590,"Geen steun in ♠, wel in allebei de lage kleuren. 2♣: partner past met ♣ of verbetert naar 2♦."]],null],
"(1♠) > 1SA > 2♥":[f261,[["pas",f261,"Partner kiest je bekende kleur om te spelen: passen."]],null],
"(1♠) > 1SA > 2♣":[f261,[["pas",f587,"♣ is je lage kleur: passen."],["2♦",f588,"♣ is niet je kleur, ♦ wel: verbeteren naar 2♦."]],null],
"(1♠) > 1SA > 2♣ > 2♦":[f261,[["pas",f261,"Partner heeft nu zijn lage kleur laten zien: passen."]],null],
"(1♠) > 1SA":[f579,[["2♥",f591,"Partner heeft 4 krt. ♥ en jij ook: de bekende kleur bieden is om te spelen."],["2♣",f592,"Geen steun in ♥, wel in allebei de lage kleuren. 2♣: partner past met ♣ of verbetert naar 2♦."]],null],
"(1SA sterk) > 2♣":[f579,[["2♥",f593,"0-11 pt. en meer ♥ dan ♠: je voorkeur geven."],["2♠",f594,"0-11 pt. en meer ♠ dan ♥: je voorkeur geven."],["2♦",f595,"Even lang in ♥ en ♠: met 2♦ vraag je partner naar zijn langste."],["3♥",f596,"8-11 pt. met steun in ♥: uitnodigen."],["3♠",f597,"8-11 pt. met steun in ♠: uitnodigen."]],null],
"(1SA sterk) > 2♣ > 2♦":[f261,[["2♥",f598,"Partner vraagt naar je langste hoge kleur: ♥."],["2♠",f462,"Partner vraagt naar je langste hoge kleur: ♠."]],null],
"(1SA sterk) > 2♣ > 2♥":[f261,[["pas",f261,"Partner kiest ♥ en nodigt niet uit: passen."]],null],
"(1SA sterk) > 2♣ > 2♦ > 2♥":[f261,[["pas",f261,"De langste hoge kleur is gevonden en jij bent zwak: passen."]],null],
"(1SA sterk) > 2♣ > 2♠":[f261,[["pas",f261,"Partner kiest ♠ en nodigt niet uit: passen."]],null],
"(1SA sterk) > 2♣ > 2♦ > 2♠":[f261,[["pas",f261,"De langste hoge kleur is gevonden en jij bent zwak: passen."]],null],
"(1SA sterk) > 2♦":[f579,[["2♥",f599,f600],["2♠",f601,"Steun in ♥ en 8-11 pt.: heeft partner ♥, dan is er kans op de manche. Met ♠ past hij."],["2SA",f602,"12+ pt.: vragen naar kleur en kracht."]],null],
"(1SA sterk) > 2♦ > 2♥":[f261,[["pas",f603,"♥ is je kleur: passen."],["2♠",f604,"♠ is je kleur: verbeteren naar 2♠."]],null],
"(1SA sterk) > 2♦ > 2♥ > 2♠":[f261,[["pas",f261,"Partner heeft ♠ en jij vroeg niet verder: passen."]],null],
"(1SA sterk) > 2♦ > 2♠":[f261,[["pas",f604,"♠ is je kleur: passen."]],null],
"(1SA sterk) > 2♥":[f579,[["pas",f605,f606],["3♥",f607,"4+ krt. ♥ en 6-9 pt.: verhogen."],["2SA",f608,"10+ pt.: vragen naar de lage kleur."],["3♣",f609,"Kort in ♥ en wel steun in de lage kleuren. 3♣: partner past met ♣ of verbetert naar 3♦."]],null],
"(1SA sterk) > 2♥ > 3♣":[f261,[["pas",f610,"♣ is je lage kleur: passen."],["3♦",f611,"♦ is je lage kleur: verbeteren naar 3♦."]],null],
"(1SA sterk) > 2♥ > 3♣ > 3♦":[f261,[["pas",f261,"Partner heeft nu zijn lage kleur laten zien: passen."]],null],
"(1SA sterk) > 2♠":[f579,[["pas",f612,f613],["3♠",f614,"4+ krt. ♠ en 6-9 pt.: verhogen."],["2SA",f615,"10+ pt.: vragen naar de lage kleur."],["3♣",f616,"Kort in ♠ en wel steun in de lage kleuren. 3♣: partner past met ♣ of verbetert naar 3♦."]],null],
"(1SA sterk) > 2♠ > 3♣":[f261,[["pas",f610,"♣ is je lage kleur: passen."],["3♦",f611,"♦ is je lage kleur: verbeteren naar 3♦."]],null],
"(1SA sterk) > 2♠ > 3♣ > 3♦":[f261,[["pas",f261,"Partner heeft nu zijn lage kleur laten zien: passen."]],null],
"(1SA sterk) > 2SA":[f617,[["3♣",f618,"Meer ♣ dan ♦: voorkeur voor ♣."],["3♦",f619,"Meer ♦ dan ♣: voorkeur voor ♦."]],null],
"(1SA sterk) > 2SA > 3♣":[f261,[["pas",f261,"Partner kiest ♣: passen."]],null],
"(1SA sterk) > 2SA > 3♦":[f261,[["pas",f261,"Partner kiest ♦: passen."]],null],
"(2♦ zwak) > dbl":[f620,[["2♥",f622,"0-7 pt. en ♥ kan nog op 2-niveau."],["2♠",f623,"0-7 pt. en ♠ kan nog op 2-niveau."],["2SA",f624,"0-7 pt. met een kleur die niet meer op 2-niveau kan: via 2SA (Lebensohl)."],["3♣",f625,"8-11 pt. met 4+ krt. ♣: direct op 3-niveau."],["3♥",f626,"8-11 pt. met 4+ krt. ♥: direct op 3-niveau."],["3♠",f627,"8-11 pt. met 4+ krt. ♠: direct op 3-niveau."],["3SA",f628,"12+ pt. mét dekking in hun kleur: direct 3SA."],["2SA",f629,"12+ pt. zónder dekking in hun kleur: eerst 2SA, daarna 3SA."]],null],
"(2♦ zwak) > dbl > 2♥":[f62,[["pas",f261,"Partner heeft hooguit 7 pt. en jij een gewoon doublet: passen."]],null],
"(2♦ zwak) > dbl > 2♠":[f62,[["pas",f261,"Partner heeft hooguit 7 pt. en jij een gewoon doublet: passen."]],null],
"(2♦ zwak) > dbl > 3SA":[f261,[["pas",f261,"Partner kiest de manche: passen."]],null],
"(2♦ zwak) > dbl > 2SA":[f261,[["3♣",f261,"Verplicht: met zijn volgende bod vertelt partner welke hand hij heeft."]],null],
"(2♦ zwak) > dbl > 2SA > 3♣":[f620,[["pas",f631,"0-7 pt. en ♣ is je kleur: passen."],["3SA",f629,"12+ pt. zónder dekking in ♦: via 2SA naar 3SA."]],null],
"(2♦ zwak) > dbl > 2SA > 3♣ > 3SA":[f261,[["pas",f261,"Partner kiest de manche: passen."]],null],
"(2♦ zwak) > 2♥":[f579,[["pas",f75,"0-7 pt.: passen."],["2SA",f632,"11-13 pt., evenwichtig en dekking in ♦: 2SA is een uitnodiging."],["3SA",f633,"14-15 pt., evenwichtig en dekking in ♦: 3SA."]],null],
"(2♦ zwak) > 2♥ > 3SA":[f261,[["pas",f261,"Partner kiest de manche: passen."]],null],
"(2♦ zwak) > 2♠":[f579,[["pas",f75,"0-7 pt.: passen."],["2SA",f634,"11-13 pt., evenwichtig en dekking in ♦: 2SA is een uitnodiging."],["3SA",f635,"14-15 pt., evenwichtig en dekking in ♦: 3SA."]],null],
"(2♦ zwak) > 2♠ > 3SA":[f261,[["pas",f261,"Partner kiest de manche: passen."]],null],
"(2♥) > dbl":[f636,[["2♠",f638,"0-7 pt. en ♠ kan nog op 2-niveau."],["2SA",f639,"0-7 pt. met een kleur die niet meer op 2-niveau kan: via 2SA (Lebensohl)."],["3♣",f640,"8-11 pt. met 4+ krt. ♣: direct op 3-niveau."],["3♦",f641,"8-11 pt. met 4+ krt. ♦: direct op 3-niveau."],["3♠",f642,"8-11 pt. met 4+ krt. ♠: direct op 3-niveau."],["3SA",f643,"12+ pt. mét dekking in hun kleur: direct 3SA."],["2SA",f644,"12+ pt. zónder dekking in hun kleur: eerst 2SA, daarna 3SA."]],null],
"(2♥) > dbl > 2♠":[f62,[["pas",f261,"Partner heeft hooguit 7 pt. en jij een gewoon doublet: passen."]],null],
"(2♥) > dbl > 3SA":[f261,[["pas",f261,"Partner kiest de manche: passen."]],null],
"(2♥) > dbl > 2SA":[f261,[["3♣",f261,"Verplicht: met zijn volgende bod vertelt partner welke hand hij heeft."]],null],
"(2♥) > dbl > 2SA > 3♣":[f636,[["pas",f646,"0-7 pt. en ♣ is je kleur: passen."],["3♦",f647,"0-7 pt. en ♦ is je kleur: die bied je om te spelen."],["3SA",f644,"12+ pt. zónder dekking in ♥: via 2SA naar 3SA."]],null],
"(2♥) > dbl > 2SA > 3♣ > 3♦":[f261,[["pas",f261,"Partner is zwak en kiest zijn kleur om te spelen: passen."]],null],
"(2♥) > dbl > 2SA > 3♣ > 3SA":[f261,[["pas",f261,"Partner kiest de manche: passen."]],null],
"(2♥) > 2♠":[f579,[["pas",f75,"0-7 pt.: passen."],["2SA",f648,"11-13 pt., evenwichtig en dekking in ♥: 2SA is een uitnodiging."],["3SA",f649,"14-15 pt., evenwichtig en dekking in ♥: 3SA."]],null],
"(2♥) > 2♠ > 3SA":[f261,[["pas",f261,"Partner kiest de manche: passen."]],null],
"(2♠) > dbl":[f650,[["2SA",f652,"0-7 pt. met een kleur die niet meer op 2-niveau kan: via 2SA (Lebensohl)."],["3♣",f653,"8-11 pt. met 4+ krt. ♣: direct op 3-niveau."],["3♦",f654,"8-11 pt. met 4+ krt. ♦: direct op 3-niveau."],["3♥",f655,"8-11 pt. met 4+ krt. ♥: direct op 3-niveau."],["3SA",f656,"12+ pt. mét dekking in hun kleur: direct 3SA."],["2SA",f657,"12+ pt. zónder dekking in hun kleur: eerst 2SA, daarna 3SA."]],null],
"(2♠) > dbl > 3SA":[f261,[["pas",f261,"Partner kiest de manche: passen."]],null],
"(2♠) > dbl > 2SA":[f261,[["3♣",f261,"Verplicht: met zijn volgende bod vertelt partner welke hand hij heeft."]],null],
"(2♠) > dbl > 2SA > 3♣":[f650,[["pas",f659,"0-7 pt. en ♣ is je kleur: passen."],["3♦",f660,"0-7 pt. en ♦ is je kleur: die bied je om te spelen."],["3♥",f661,"0-7 pt. en ♥ is je kleur: die bied je om te spelen."],["3SA",f657,"12+ pt. zónder dekking in ♠: via 2SA naar 3SA."]],null],
"(2♠) > dbl > 2SA > 3♣ > 3♦":[f261,[["pas",f261,"Partner is zwak en kiest zijn kleur om te spelen: passen."]],null],
"(2♠) > dbl > 2SA > 3♣ > 3♥":[f261,[["pas",f261,"Partner is zwak en kiest zijn kleur om te spelen: passen."]],null],
"(2♠) > dbl > 2SA > 3♣ > 3SA":[f261,[["pas",f261,"Partner kiest de manche: passen."]],null]};
const merk={"1♣": "CiC", "1♦": "qeH", "1♥": "wMb", "1♠": "cKw", "1SA": "QgH", "2♣": "KJg", "2♦": "-8O", "2♥": "zFY", "2♠": "OC3", "2SA": "b8c", "3♣": "Db-", "3♦": "_Es", "3♥": "bc2", "3♠": "Oum", "3SA": "beP", "4♣": "nCW", "4♦": "nkg", "4♥": "3yh", "4♠": "e-V", "5♣": "p6P", "5♦": "oCm", "1SA > 2♣": "yyw", "1SA > 2♦": "axr", "1SA > 2♥": "Z6c", "1SA > 2♠": "l8K", "1SA > 2SA": "TD8", "1SA > 3♣": "5QF", "1SA > 3♦": "UGc", "1SA > 3♥": "UfM", "1SA > pas": "0Xj", "1SA > 3SA": "2sQ", "1SA > 4SA": "VAX", "1SA > 6SA": "mN_", "1SA > 2♣ > 3♣": "0hx", "1SA > 2♣ > 3♥": "g7O", "1SA > 2♣ > 3♦": "-4z", "1SA > 2♣ > 3♠": "Xg3", "1SA > 2♣ > 2♥": "Ojr", "1SA > 2♣ > 2♠": "tDd", "1SA > 2♣ > 2♦": "VOl", "1SA > 2♣ > 2♦ > pas": "fHd", "1SA > 2♣ > 2♦ > 2♥": "7q5", "1SA > 2♣ > 2♦ > 2♠": "If7", "1SA > 2♣ > 2♦ > 2SA": "mLX", "1SA > 2♣ > 2♦ > 3♥": "Tmq", "1SA > 2♣ > 2♦ > 3♠": "Lvt", "1SA > 2♣ > 2♥ > pas": "RKU", "1SA > 2♣ > 2♥ > 3♥": "Jwr", "1SA > 2♣ > 2♥ > 2♠": "KTt", "1SA > 2♣ > 2♥ > 2SA": "vHQ", "1SA > 2♣ > 2♠ > pas": "YIM", "1SA > 2♣ > 2♠ > 3♠": "X_t", "1SA > 2♣ > 2♠ > 2SA": "A7o", "1SA > 2♣ > 2♦ > 2SA > pas": "cPj", "1SA > 2♣ > 2♦ > 2SA > 3SA": "0U6", "1SA > 2♣ > 2♥ > 2SA > pas": "cPj", "1SA > 2♣ > 2♥ > 2SA > 3SA": "0U6", "1SA > 2♣ > 2♠ > 2SA > pas": "cPj", "1SA > 2♣ > 2♠ > 2SA > 3SA": "0U6", "1SA > 2♣ > 2♥ > 2♠ > pas": "UYj", "1SA > 2♣ > 2♥ > 2♠ > 4♠": "A1Z", "1SA > 2♣ > 2♥ > 2♠ > 2SA": "hij", "1SA > 2♣ > 2♥ > 2♠ > 3SA": "L1L", "1SA > 2♦ > 3♥": "R2e", "1SA > 2♦ > 2♥": "H9K", "1SA > 2♦ > 2♥ > pas": "7dH", "1SA > 2♦ > 2♥ > 2SA": "V70", "1SA > 2♦ > 2♥ > 3SA": "II0", "1SA > 2♦ > 2♥ > 3♥": "Kgh", "1SA > 2♦ > 2♥ > 4♥": "s2k", "1SA > 2♥ > 3♠": "0p9", "1SA > 2♥ > 2♠": "H9K", "1SA > 2♥ > 2♠ > pas": "Vd5", "1SA > 2♥ > 2♠ > 2SA": "_nn", "1SA > 2♥ > 2♠ > 3SA": "B23", "1SA > 2♥ > 2♠ > 3♠": "fic", "1SA > 2♥ > 2♠ > 4♠": "51D", "1SA > 2♠ > 2SA": "3FJ", "1SA > 2♠ > 3♣": "NeX", "1SA > 2SA > 3♣": "gP8", "1SA > 2SA > 3♦": "3Ng", "1SA > 3♣ > 3♥": "iK3", "1SA > 3♣ > 3♠": "laZ", "1SA > 3♣ > 3♦": "R_Z", "1SA > 3♣ > 3SA": "VOl", "1SA > 3♣ > 3♦ > 3♥": "618", "1SA > 3♣ > 3♦ > 3♠": "yht", "1SA > 3♣ > 3♦ > 4♦": "DJR", "1SA > 3♣ > 3♦ > 3SA": "QwG", "2SA > 3♣ > 3♥": "XXx", "2SA > 3♣ > 3♠": "kyC", "2SA > 3♣ > 3♦": "JJ0", "2SA > 3♣ > 3SA": "QTp", "2SA > 3♣ > 3♦ > 3♥": "1JQ", "2SA > 3♣ > 3♦ > 3♠": "uNa", "2SA > 3♣ > 3♦ > 4♦": "Q3P", "2SA > 3♣ > 3♦ > 3SA": "aP9", "2SA > pas": "J9a", "2SA > 3♣": "GBf", "2SA > 3♦": "4rU", "2SA > 3♥": "sOA", "2SA > 3♠": "GWj", "2SA > 3SA": "V1I", "2SA > 4♣": "GCj", "2SA > 4♦": "HZK", "2SA > 4♥": "mGz", "2SA > 3♠ > 4♣ > pas": "sY4", "2SA > 3♠ > 4♣ > 4♥": "Sfv", "2SA > 3♠ > 4♣ > 4♦": "rqm", "2SA > 3♦ > 4♥": "kgq", "2SA > 3♦ > 3♥": "fIl", "1♣ > 1♥": "ApI", "1♣ > 1♠": "olk", "1♣ > 2♥": "FpV", "1♣ > 2♠": "wW2", "1♣ > 1♦": "57A", "1♣ > 2♦": "WxF", "1♣ > 1SA": "r7O", "1♣ > 2♣": "5dS", "1♣ > 3♣": "K5-", "1♣ > 2SA": "_hx", "1♣ > 3SA": "pIH", "1♦ > 1♥": "Ufb", "1♦ > 1♠": "qwp", "1♦ > 2♥": "FpV", "1♦ > 2♠": "wW2", "1♦ > 2♣": "Of_", "1♦ > 3♣": "9N6", "1♦ > 1SA": "KhS", "1♦ > 2♦": "T8S", "1♦ > 3♦": "Rkf", "1♦ > 2SA": "_hx", "1♦ > 3SA": "pIH", "1♣ > 2♣ > 2SA": "nsz", "1♣ > 2♣ > 2♦": "_WR", "1♣ > 2♣ > 2♥": "xRF", "1♣ > 2♣ > 2♠": "iIv", "1♣ > 2♣ > 3♦": "Qn0", "1♣ > 2♣ > 3♥": "Axz", "1♣ > 2♣ > 3♠": "f5b", "1♦ > 2♦ > 2SA": "nsz", "1♦ > 2♦ > 2♥": "LJD", "1♦ > 2♦ > 2♠": "Alq", "1♦ > 2♦ > 3♥": "Axz", "1♦ > 2♦ > 3♠": "f5b", "1♥ > 2♥": "9PO", "1♥ > 3♥": "RZW", "1♥ > 4♥": "O0u", "1♥ > 2♣": "ksG", "1♥ > 2♦": "ksG", "1♥ > 2SA": "H2h", "1♥ > 3SA": "Jz-", "1♥ > 3♣": "p4o", "1♥ > 3♦": "AQz", "1♥ > 1♠": "KGW", "1♥ > 2♠": "KHk", "1♥ > 1SA": "h_a", "1♠ > 2♠": "fLv", "1♠ > 3♠": "NNk", "1♠ > 4♠": "gxl", "1♠ > 2♣": "dlX", "1♠ > 2♦": "dlX", "1♠ > 2SA": "H2h", "1♠ > 3SA": "Jz-", "1♠ > 3♣": "p4o", "1♠ > 3♦": "AQz", "1♠ > 2♥": "FuO", "1♠ > 1SA": "h_a", "1♥ > 2♥ > pas": "pYI", "1♥ > 2♥ > 3♥": "8va", "1♥ > 2♥ > 2SA": "XXM", "1♥ > 2♥ > 3♣": "Nfr", "1♥ > 2♥ > 3♦": "HzB", "1♥ > 2♥ > 2♠": "U70", "1♥ > 2♥ > 4♥": "p0N", "1♥ > 2♥ > 2SA > 3♥": "mZx", "1♥ > 2♥ > 2SA > 4♥": "EPy", "1♥ > 2♥ > 3♣ > 4♥": "GiW", "1♥ > 2♥ > 3♣ > 3♥": "mZ-", "1♥ > 2♥ > 3♦ > 4♥": "eNS", "1♥ > 2♥ > 3♦ > 3♥": "nF3", "1♥ > 2♥ > 2♠ > 4♥": "suy", "1♥ > 2♥ > 2♠ > 3♥": "psc", "1♠ > 2♠ > pas": "lZC", "1♠ > 2♠ > 3♠": "8va", "1♠ > 2♠ > 2SA": "XXM", "1♠ > 2♠ > 3♣": "Nfr", "1♠ > 2♠ > 3♦": "HzB", "1♠ > 2♠ > 3♥": "psR", "1♠ > 2♠ > 4♠": "p0N", "1♠ > 2♠ > 2SA > 3♠": "mZx", "1♠ > 2♠ > 2SA > 4♠": "EPy", "1♠ > 2♠ > 3♣ > 4♠": "GiW", "1♠ > 2♠ > 3♣ > 3♠": "mZ-", "1♠ > 2♠ > 3♦ > 4♠": "eNS", "1♠ > 2♠ > 3♦ > 3♠": "nF3", "1♠ > 2♠ > 3♥ > 4♠": "8BM", "1♠ > 2♠ > 3♥ > 3♠": "24D", "1♣ > 1♥ > 1SA > 2♥": "j-N", "1♣ > 1♥ > 1SA > 2♣": "TPz", "1♣ > 1♥ > 1SA > 2♦": "xkY", "1♣ > 1♥ > 1SA > pas": "nGu", "1♣ > 1♥ > 1SA > 2♣ > 2♦ > 2♥": "kR3", "1♣ > 1♥ > 1SA > 2♣ > 2♦ > 2SA": "pkE", "1♣ > 1♥ > 1SA > 2♣ > 2♦ > 3♣": "Uhw", "1♣ > 1♥ > 1SA > 2♣ > 2♦ > 3♦": "Rqe", "1♣ > 1♥ > 1SA > 2♦ > 2♥": "keR", "1♣ > 1♥ > 1SA > 2♦ > 2SA": "OuR", "1♣ > 1♥ > 1SA > 2♦ > 2SA > 3♥": "tof", "1♣ > 1♥ > 1SA > 2♦ > 2SA > 3SA": "xyc", "1♣ > 1♥ > 1SA > 2♦ > 2SA > 3♣": "_lS", "1♣ > 1♥ > 1SA > 2♦ > 2SA > 3♦": "tKG", "1♣ > 1♥ > 2SA > 3♣ > 3♥": "bDi", "1♣ > 1♥ > 2SA > 3♣ > 3♦": "dU-", "1♣ > 1♠ > 1SA > 2♠": "jeI", "1♣ > 1♠ > 1SA > 2♣": "539", "1♣ > 1♠ > 1SA > 2♦": "MbW", "1♣ > 1♠ > 1SA > pas": "mCX", "1♣ > 1♠ > 1SA > 2♣ > 2♦ > 2♠": "crj", "1♣ > 1♠ > 1SA > 2♣ > 2♦ > 2SA": "ZD7", "1♣ > 1♠ > 1SA > 2♣ > 2♦ > 3♣": "ZN-", "1♣ > 1♠ > 1SA > 2♣ > 2♦ > 3♦": "VEv", "1♣ > 1♠ > 1SA > 2♦ > 2♠": "0KR", "1♣ > 1♠ > 1SA > 2♦ > 2SA": "sgS", "1♣ > 1♠ > 1SA > 2♦ > 2SA > 3♠": "u9T", "1♣ > 1♠ > 1SA > 2♦ > 2SA > 3SA": "tRd", "1♣ > 1♠ > 1SA > 2♦ > 2SA > 3♣": "Ric", "1♣ > 1♠ > 1SA > 2♦ > 2SA > 3♦": "C_d", "1♣ > 1♠ > 2SA > 3♣ > 3♠": "yjc", "1♣ > 1♠ > 2SA > 3♣ > 3♥": "f1h", "1♣ > 1♠ > 2SA > 3♣ > 3♦": "OqG", "1♦ > 1♥ > 1SA > 2♥": "j-N", "1♦ > 1♥ > 1SA > 2♣": "TPz", "1♦ > 1♥ > 1SA > 2♦": "xkY", "1♦ > 1♥ > 1SA > pas": "nGu", "1♦ > 1♥ > 1SA > 2♣ > 2♦ > 2♥": "kR3", "1♦ > 1♥ > 1SA > 2♣ > 2♦ > 2SA": "pkE", "1♦ > 1♥ > 1SA > 2♣ > 2♦ > 3♣": "Uhw", "1♦ > 1♥ > 1SA > 2♣ > 2♦ > 3♦": "Rqe", "1♦ > 1♥ > 1SA > 2♦ > 2♥": "keR", "1♦ > 1♥ > 1SA > 2♦ > 2SA": "OuR", "1♦ > 1♥ > 1SA > 2♦ > 2SA > 3♥": "tof", "1♦ > 1♥ > 1SA > 2♦ > 2SA > 3SA": "xyc", "1♦ > 1♥ > 1SA > 2♦ > 2SA > 3♣": "_lS", "1♦ > 1♥ > 1SA > 2♦ > 2SA > 3♦": "tKG", "1♦ > 1♥ > 2SA > 3♣ > 3♥": "bDi", "1♦ > 1♥ > 2SA > 3♣ > 3♦": "dU-", "1♦ > 1♠ > 1SA > 2♠": "jeI", "1♦ > 1♠ > 1SA > 2♣": "539", "1♦ > 1♠ > 1SA > 2♦": "MbW", "1♦ > 1♠ > 1SA > pas": "mCX", "1♦ > 1♠ > 1SA > 2♣ > 2♦ > 2♠": "crj", "1♦ > 1♠ > 1SA > 2♣ > 2♦ > 2SA": "ZD7", "1♦ > 1♠ > 1SA > 2♣ > 2♦ > 3♣": "ZN-", "1♦ > 1♠ > 1SA > 2♣ > 2♦ > 3♦": "VEv", "1♦ > 1♠ > 1SA > 2♦ > 2♠": "0KR", "1♦ > 1♠ > 1SA > 2♦ > 2SA": "sgS", "1♦ > 1♠ > 1SA > 2♦ > 2SA > 3♠": "u9T", "1♦ > 1♠ > 1SA > 2♦ > 2SA > 3SA": "tRd", "1♦ > 1♠ > 1SA > 2♦ > 2SA > 3♣": "Ric", "1♦ > 1♠ > 1SA > 2♦ > 2SA > 3♦": "C_d", "1♦ > 1♠ > 2SA > 3♣ > 3♠": "yjc", "1♦ > 1♠ > 2SA > 3♣ > 3♥": "f1h", "1♦ > 1♠ > 2SA > 3♣ > 3♦": "OqG", "2♣ > 2SA": "766", "2♣ > 2♥": "8zu", "2♣ > 2♠": "np9", "2♣ > 2♦": "2sm", "2♣ > 3♣": "xYp", "2♣ > 3♦": "0A3", "2♣ > 2SA > 3♣": "SHz", "2♣ > 2SA > 3♦": "e8X", "2♣ > 2SA > 3♥": "Q1R", "2♣ > 2SA > 3♠": "t7S", "2♣ > 2SA > 3SA": "yl-", "2♦ > 2♥": "npw", "2♦ > 2♠": "z-S", "2♦ > 2SA": "xwp", "2♦ > 2♥ > pas": "_AV", "2♦ > 2♥ > 2♠": "vll", "2♦ > 2♠ > pas": "vll", "2♦ > 2♠ > 3♥": "obj", "2♦ > 2♠ > 4♥": "Mo-", "2♦ > 2SA > 3♣": "tOR", "2♦ > 2SA > 3♦": "To5", "2♦ > 2SA > 3♥": "HUG", "2♦ > 2SA > 3♠": "cb0", "2♥ > 2SA": "iJZ", "2♥ > 3♣": "5C4", "2♥ > 3♦": "RDB", "2♥ > 2♠": "FTx", "2♥ > pas": "Gm5", "2♥ > 2SA > 3♣": "-HK", "2♥ > 2SA > 3♦": "Hpm", "2♥ > 2SA > 3♥": "7Ln", "2♥ > 2SA > 3♠": "9Fm", "2♥ > 2SA > 3SA": "5b-", "2♠ > 2SA": "2AY", "2♠ > 3♣": "X4Q", "2♠ > 3♦": "auN", "2♠ > 3♥": "cnZ", "2♠ > pas": "0Xj", "2♠ > 2SA > 3♣": "gI5", "2♠ > 2SA > 3♦": "k-S", "2♠ > 2SA > 3♠": "nIZ", "2♠ > 2SA > 3♥": "DFi", "2♠ > 2SA > 3SA": "u0k", "1SA > 3♦ > 3♥": "w6h", "1SA > 3♦ > 3♥ > 3SA": "Xg5", "1SA > 3♦ > 3♥ > 4♣": "FVi", "1SA > 3♦ > 3♥ > 4♦": "FjY", "1SA > 3♥ > 3♠": "w6h", "1SA > 3♥ > 3♠ > 3SA": "l_t", "1SA > 3♥ > 3♠ > 4♣": "9ll", "1SA > 3♥ > 3♠ > 4♦": "Zrl", "1SA > 3♥ > 3♠ > 4♥": "CUE", "1SA > 4SA > pas": "w84", "1SA > 4SA > 6SA": "zgf", "1♥ > 1♠ > 2♠": "Kv9", "1♥ > 1♠ > 2♥": "JFH", "1♥ > 1♠ > 3♥": "yjy", "1♥ > 1♠ > 2♣": "y7J", "1♥ > 1♠ > 2♦": "y7J", "1♥ > 1♠ > 1SA": "pvI", "1♥ > 1♠ > 3♠": "qal", "1♥ > 1♠ > 4♠": "ghA", "1♥ > 1♠ > 3♣": "xNA", "1♥ > 1♠ > 3♦": "xNA", "1♣ > 1♥ > 2♥": "mis", "1♣ > 1♥ > 3♥": "uRU", "1♣ > 1♥ > 4♥": "1aq", "1♣ > 1♥ > 1SA": "PiI", "1♣ > 1♥ > 2SA": "CRb", "1♣ > 1♥ > 2♣": "SqQ", "1♣ > 1♥ > 3♣": "vDs", "1♣ > 1♥ > 3SA": "C3e", "1♣ > 1♥ > 1♠": "v8V", "1♣ > 1♥ > 2♠": "EeL", "1♣ > 1♥ > 2♦": "66J", "1♣ > 1♠ > 2♠": "BJc", "1♣ > 1♠ > 3♠": "qal", "1♣ > 1♠ > 4♠": "ghA", "1♣ > 1♠ > 1SA": "PiI", "1♣ > 1♠ > 2SA": "CRb", "1♣ > 1♠ > 2♣": "SqQ", "1♣ > 1♠ > 3♣": "vDs", "1♣ > 1♠ > 3SA": "C3e", "1♣ > 1♠ > 2♦": "66J", "1♣ > 1♠ > 2♥": "66J", "1♦ > 1♥ > 2♥": "mis", "1♦ > 1♥ > 3♥": "uRU", "1♦ > 1♥ > 4♥": "1aq", "1♦ > 1♥ > 1SA": "PiI", "1♦ > 1♥ > 2SA": "CRb", "1♦ > 1♥ > 2♦": "oSM", "1♦ > 1♥ > 3♦": "7mK", "1♦ > 1♥ > 3SA": "lSI", "1♦ > 1♥ > 1♠": "v8V", "1♦ > 1♥ > 2♠": "EeL", "1♦ > 1♥ > 2♣": "zIJ", "1♦ > 1♠ > 2♠": "BJc", "1♦ > 1♠ > 3♠": "qal", "1♦ > 1♠ > 4♠": "ghA", "1♦ > 1♠ > 1SA": "PiI", "1♦ > 1♠ > 2SA": "CRb", "1♦ > 1♠ > 2♦": "oSM", "1♦ > 1♠ > 3♦": "7mK", "1♦ > 1♠ > 3SA": "lSI", "1♦ > 1♠ > 2♣": "zIJ", "1♦ > 1♠ > 2♥": "66J", "1♣ > 1♦ > 1♥": "qSa", "1♣ > 1♦ > 1♠": "Zv8", "1♣ > 1♦ > 1SA": "1cK", "1♣ > 1♦ > 2♣": "wRv", "1♣ > 1♦ > 3♣": "vDs", "1♣ > 1♦ > 3SA": "C3e", "1♦ > 2♣ > 2♦": "oSM", "1♦ > 2♣ > 2♥": "66J", "1♦ > 2♣ > 2♠": "h0E", "1♦ > 2♣ > 2SA": "RJu", "1♦ > 2♣ > 3♦": "7mK", "1♦ > 2♣ > 3SA": "lSI", "2♣ > 2♦ > 2♥": "1GS", "2♣ > 2♦ > 2♠": "wJ2", "1♣ > 1♥ > 2♥ > pas": "NhL", "1♣ > 1♥ > 2♥ > 3♥": "vXl", "1♣ > 1♥ > 2♥ > 4♥": "hsn", "1♣ > 1♥ > 2♥ > 3♥ > pas": "D5k", "1♣ > 1♥ > 2♥ > 3♥ > 4♥": "7q4", "1♣ > 1♠ > 2♠ > pas": "NhL", "1♣ > 1♠ > 2♠ > 3♠": "vXl", "1♣ > 1♠ > 2♠ > 4♠": "hsn", "1♣ > 1♠ > 2♠ > 3♠ > pas": "D5k", "1♣ > 1♠ > 2♠ > 3♠ > 4♠": "7q4", "1♦ > 1♥ > 2♥ > pas": "NhL", "1♦ > 1♥ > 2♥ > 3♥": "vXl", "1♦ > 1♥ > 2♥ > 4♥": "hsn", "1♦ > 1♥ > 2♥ > 3♥ > pas": "D5k", "1♦ > 1♥ > 2♥ > 3♥ > 4♥": "7q4", "1♦ > 1♠ > 2♠ > pas": "NhL", "1♦ > 1♠ > 2♠ > 3♠": "vXl", "1♦ > 1♠ > 2♠ > 4♠": "hsn", "1♦ > 1♠ > 2♠ > 3♠ > pas": "D5k", "1♦ > 1♠ > 2♠ > 3♠ > 4♠": "7q4", "2SA > 3♠ > 4♣ > 4SA > 5♣": "fod", "2SA > 3♠ > 4♣ > 4SA > 5♦": "Utw", "2SA > 3♠ > 4♣ > 4SA > 5♥": "Ufi", "2SA > 3♠ > 4♣ > 4SA > 5♠": "lK8", "1♣ > 1♥ > 1SA > 2♣ > 2♦": "hZE", "1♣ > 1♠ > 1SA > 2♣ > 2♦": "hZE", "1♦ > 1♥ > 1SA > 2♣ > 2♦": "hZE", "1♦ > 1♠ > 1SA > 2♣ > 2♦": "hZE", "1♣ > 1♥ > 1♠ > 2♥": "j-N", "1♣ > 1♥ > 1♠ > 2♣": "TPz", "1♣ > 1♥ > 1♠ > 2♦": "xkY", "1♣ > 1♥ > 1♠ > 2♣ > 2♦": "hZE", "1♣ > 1♥ > 1♠ > 2♦ > 2♥": "keR", "1♣ > 1♥ > 1♠ > 2♦ > 2SA": "OuR", "1♣ > 1♥ > 1♠ > 2♦ > 2SA > 3♥": "tof", "1♣ > 1♥ > 1♠ > 2♦ > 2SA > 3SA": "xyc", "1♣ > 1♥ > 1♠ > 2♦ > 2SA > 3♣": "_lS", "1♣ > 1♥ > 1♠ > 2♦ > 2SA > 3♦": "tKG", "1♣ > 1♥ > 1♠ > 2♣ > 2♦ > 2♥": "kR3", "1♣ > 1♥ > 1♠ > 2♣ > 2♦ > 2SA": "pkE", "1♣ > 1♥ > 1♠ > 2♣ > 2♦ > 3♣": "Uhw", "1♣ > 1♥ > 1♠ > 2♣ > 2♦ > 3♦": "Rqe", "1♦ > 1♥ > 1♠ > 2♥": "j-N", "1♦ > 1♥ > 1♠ > 2♣": "TPz", "1♦ > 1♥ > 1♠ > 2♦": "xkY", "1♦ > 1♥ > 1♠ > 2♣ > 2♦": "hZE", "1♦ > 1♥ > 1♠ > 2♦ > 2♥": "keR", "1♦ > 1♥ > 1♠ > 2♦ > 2SA": "OuR", "1♦ > 1♥ > 1♠ > 2♦ > 2SA > 3♥": "tof", "1♦ > 1♥ > 1♠ > 2♦ > 2SA > 3SA": "xyc", "1♦ > 1♥ > 1♠ > 2♦ > 2SA > 3♣": "_lS", "1♦ > 1♥ > 1♠ > 2♦ > 2SA > 3♦": "tKG", "1♦ > 1♥ > 1♠ > 2♣ > 2♦ > 2♥": "kR3", "1♦ > 1♥ > 1♠ > 2♣ > 2♦ > 2SA": "pkE", "1♦ > 1♥ > 1♠ > 2♣ > 2♦ > 3♣": "Uhw", "1♦ > 1♥ > 1♠ > 2♣ > 2♦ > 3♦": "Rqe", "1SA > 2♣ > 3♣ > 3SA": "Emd", "1SA > 2♣ > 3♣ > 4♥": "Zlk", "1SA > 2♣ > 3♥ > 3SA": "Emd", "1SA > 2♣ > 3♥ > 4♥": "Zlk", "1SA > 2♣ > 3♦ > 3SA": "U6q", "1SA > 2♣ > 3♦ > 4♠": "GAx", "1SA > 2♣ > 3♠ > 3SA": "U6q", "1SA > 2♣ > 3♠ > 4♠": "GAx", "2SA > 3♥ > 4♠": "yh-", "2SA > 3♥ > 3♠": "fIl", "2SA > 3♠ > 4♣": "I3l", "2♣ > 2♥ > pas": "Ny3", "2♣ > 2♠ > pas": "Ny3", "(1♣) > dbl": "grq", "(1♣) > 1SA": "uY6", "(1♣) > 2♣": "yJc", "(1♣) > 2SA": "Q7J", "(1♣) > 1♦": "l8h", "(1♣) > 1♥": "3an", "(1♣) > 1♠": "_sH", "(1♦) > dbl": "grq", "(1♦) > 1SA": "_Yb", "(1♦) > 2♦": "yJc", "(1♦) > 2SA": "Q7J", "(1♦) > 2♣": "qsg", "(1♦) > 1♥": "3an", "(1♦) > 1♠": "_sH", "(1♥) > dbl": "grq", "(1♥) > 1SA": "9pt", "(1♥) > 2♥": "y5y", "(1♥) > 2SA": "lBY", "(1♥) > 2♣": "qsg", "(1♥) > 2♦": "u1W", "(1♥) > 1♠": "_sH", "(1♠) > dbl": "grq", "(1♠) > 1SA": "LEJ", "(1♠) > 2♠": "YeQ", "(1♠) > 2SA": "lBY", "(1♠) > 2♣": "qsg", "(1♠) > 2♦": "u1W", "(1♠) > 2♥": "siA", "(1SA sterk) > 2♣": "87V", "(1SA sterk) > 2♦": "vCb", "(1SA sterk) > 2♥": "HGo", "(1SA sterk) > 2♠": "XHZ", "(1SA sterk) > 2SA": "AHG", "(1SA sterk) > dbl": "iDm", "(1SA sterk) > pas": "zEU", "(2♦ zwak) > dbl": "-ox", "(2♦ zwak) > 2SA": "n_Y", "(2♦ zwak) > 2♥": "tCV", "(2♦ zwak) > 2♠": "kCY", "(2♦ zwak) > 3♣": "VL9", "(2♦ zwak) > 4♦": "YTN", "(2♥) > dbl": "-ox", "(2♥) > 2SA": "n_Y", "(2♥) > 2♠": "kCY", "(2♥) > 3♣": "VL9", "(2♥) > 3♦": "a2W", "(2♥) > 4♣": "9tC", "(2♥) > 4♦": "sug", "(2♥) > 4♥": "f6m", "(2♠) > dbl": "-ox", "(2♠) > 2SA": "n_Y", "(2♠) > 3♣": "VL9", "(2♠) > 3♦": "a2W", "(2♠) > 3♥": "td_", "(2♠) > 4♣": "XBU", "(2♠) > 4♦": "DE_", "(2♠) > 4♠": "f6m", "(1♣) > dbl > 1♦": "BPz", "(1♣) > dbl > 1♥": "BPz", "(1♣) > dbl > 1♠": "BPz", "(1♦) > dbl > 2♣": "BPz", "(1♦) > dbl > 1♥": "BPz", "(1♦) > dbl > 1♠": "BPz", "(1♥) > dbl > 2♣": "BPz", "(1♥) > dbl > 2♦": "BPz", "(1♥) > dbl > 1♠": "BPz", "(1♠) > dbl > 2♣": "BPz", "(1♠) > dbl > 2♦": "BPz", "(1♠) > dbl > 2♥": "BPz", "(1♣) > 1SA > 2♦": "Bax", "(1♣) > 1SA > 2♥": "KYY", "(1♦) > 1SA > 2♣": "Bax", "(1♦) > 1SA > 2♥": "KYY", "(1♥) > 1SA > 2♠": "Bax", "(1♥) > 1SA > 2♣": "KYY", "(1♠) > 1SA > 2♥": "Bax", "(1♠) > 1SA > 2♣": "KYY", "(1SA sterk) > 2♣ > 2♥": "xMZ", "(1SA sterk) > 2♣ > 2♠": "N4c", "(1SA sterk) > 2♣ > 2♦": "egk", "(1SA sterk) > 2♣ > 3♥": "kv8", "(1SA sterk) > 2♣ > 3♠": "zrq", "(1SA sterk) > 2♦ > 2♥": "L8d", "(1SA sterk) > 2♦ > 2♠": "lOX", "(1SA sterk) > 2♦ > 2SA": "Dqo", "(1SA sterk) > 2♥ > pas": "swF", "(1SA sterk) > 2♥ > 3♥": "n49", "(1SA sterk) > 2♥ > 2SA": "dsx", "(1SA sterk) > 2♥ > 3♣": "EWR", "(1SA sterk) > 2♠ > pas": "Ptu", "(1SA sterk) > 2♠ > 3♠": "_Ce", "(1SA sterk) > 2♠ > 2SA": "dsx", "(1SA sterk) > 2♠ > 3♣": "7xn", "(1SA sterk) > 2SA > 3♣": "Uxb", "(1SA sterk) > 2SA > 3♦": "VFi", "(2♦ zwak) > dbl > 2♥": "TZ8", "(2♦ zwak) > dbl > 2♠": "6hX", "(2♦ zwak) > dbl > 2SA": "n-e", "(2♦ zwak) > dbl > 3♣": "vOf", "(2♦ zwak) > dbl > 3♥": "9Fs", "(2♦ zwak) > dbl > 3♠": "Bkq", "(2♦ zwak) > dbl > 3SA": "kba", "(2♦ zwak) > dbl > 2SA > 3♣": "JC-", "(2♦ zwak) > dbl > 2SA > 3♣ > pas": "-yN", "(2♦ zwak) > dbl > 2SA > 3♣ > 3SA": "Xrk", "(2♦ zwak) > 2♥ > pas": "iHf", "(2♦ zwak) > 2♥ > 2SA": "lO0", "(2♦ zwak) > 2♥ > 3SA": "4PX", "(2♦ zwak) > 2♠ > pas": "iHf", "(2♦ zwak) > 2♠ > 2SA": "lO0", "(2♦ zwak) > 2♠ > 3SA": "4PX", "(2♥) > dbl > 2♠": "6hX", "(2♥) > dbl > 2SA": "n-e", "(2♥) > dbl > 3♣": "vOf", "(2♥) > dbl > 3♦": "DMj", "(2♥) > dbl > 3♠": "Bkq", "(2♥) > dbl > 3SA": "V3C", "(2♥) > dbl > 2SA > 3♣": "JC-", "(2♥) > dbl > 2SA > 3♣ > pas": "-yN", "(2♥) > dbl > 2SA > 3♣ > 3♦": "BPz", "(2♥) > dbl > 2SA > 3♣ > 3SA": "VHM", "(2♥) > 2♠ > pas": "iHf", "(2♥) > 2♠ > 2SA": "lO0", "(2♥) > 2♠ > 3SA": "4PX", "(2♠) > dbl > 2SA": "n-e", "(2♠) > dbl > 3♣": "vOf", "(2♠) > dbl > 3♦": "DMj", "(2♠) > dbl > 3♥": "9Fs", "(2♠) > dbl > 3SA": "2Kv", "(2♠) > dbl > 2SA > 3♣": "JC-", "(2♠) > dbl > 2SA > 3♣ > pas": "-yN", "(2♠) > dbl > 2SA > 3♣ > 3♦": "BPz", "(2♠) > dbl > 2SA > 3♣ > 3♥": "BPz", "(2♠) > dbl > 2SA > 3♣ > 3SA": "noM", "3SA > 4♣": "fry", "1♣ > 2♣ > 3♣": "SoS", "1♦ > 2♦ > 3♣": "g9i", "1♦ > 2♦ > 3♦": "SoS", "1♣ > 1♥ > 2SA > 3♣": "3Pz", "1♣ > 1♠ > 2SA > 3♣": "Hgj", "1♦ > 1♥ > 2SA > 3♣": "3Pz", "1♦ > 1♠ > 2SA > 3♣": "Hgj", "1♠ > 3♥": "GpS", "1♠ > 2♥ > 2SA": "czm", "1♠ > 2♥ > 3SA": "F4G", "1SA > 2♠ > 2SA > 3♣": "GEe", "1SA > 2♠ > 2SA > 3SA": "7qy", "1SA > 2SA > 3♣ > 3♦": "Ko-", "1SA > 2SA > 3♣ > 3SA": "oVp", "2SA > 3♠ > 4♣ > 4SA": "AxH", "2♣ > 2♦ > 2SA": "nL0", "2♣ > 2♦ > 3♣": "Z3B", "2♣ > 2♦ > 3♦": "g44", "2♣ > 2♦ > 3♥": "Ran", "2♣ > 2♦ > 3♠": "vAW", "2♣ > 2♦ > 4♣": "v43", "2♣ > 2♦ > 4♦": "_FA", "2♣ > 2♦ > 4♥": "Z2n", "2♣ > 2♦ > 4♠": "5X7", "2♣ > 2♥ > 2SA": "nL0", "2♣ > 2♥ > 3♣": "Z3B", "2♣ > 2♥ > 3♦": "g44", "2♣ > 2♥ > 3♥": "Ran", "2♣ > 2♥ > 3♠": "vAW", "2♣ > 2♥ > 4♣": "v43", "2♣ > 2♥ > 4♦": "_FA", "2♣ > 2♥ > 4♥": "Z2n", "2♣ > 2♥ > 4♠": "5X7", "2♣ > 2♠ > 2SA": "nL0", "2♣ > 2♠ > 3♣": "Z3B", "2♣ > 2♠ > 3♦": "g44", "2♣ > 2♠ > 3♥": "Ran", "2♣ > 2♠ > 3♠": "vAW", "2♣ > 2♠ > 4♣": "v43", "2♣ > 2♠ > 4♦": "_FA", "2♣ > 2♠ > 4♥": "Z2n", "2♣ > 2♠ > 4♠": "5X7", "2♦ > 2♥ > 2SA": "8Mq", "2♦ > 2♥ > 3♣": "0Br", "2♦ > 2♥ > 3♦": "vg7", "2♦ > 2♥ > 3♥": "IIu", "2♦ > 2♥ > 3♠": "PaL", "2♦ > 2♥ > 3SA": "zyV", "2♦ > 2♥ > 4♣": "LA_", "2♦ > 2♥ > 4♦": "It2", "2♦ > 2SA > 3SA": "q3V", "2♦ > 2SA > 4♣": "0Br", "2♦ > 2SA > 4♦": "vg7", "2♦ > 2SA > 4♥": "9dW", "2♦ > 2SA > 4♠": "F-z", "2♥ > 3♥": "pQ0", "2♥ > 3♠": "U7i", "2♥ > 4♥": "Niu", "2♠ > 3♠": "VMm", "2♠ > 4♥": "grf", "2♠ > 4♠": "7xh", "1SA > 2♣ > 3♣ > 3♥": "beD", "1SA > 2♣ > 3♦ > 3♠": "sxK", "1SA > 2♣ > 3♥ > pas": "beD", "1SA > 2♣ > 3♠ > pas": "sxK", "2SA > 3♠ > 4♣ > 4♥ > 4SA": "iPZ", "2SA > 3♠ > 4♣ > 4♥ > 5♣": "epK", "2SA > 3♠ > 4♣ > 4♥ > 6♣": "L1L", "(1♣) > 2♦": "pDD", "(1♣) > 2♥": "U4I", "(1♣) > 2♠": "AWh", "(1♣) > 1SA > 2SA": "Spm", "(1♣) > 2♦ > 3♦": "f05", "(1♣) > 2♥ > 3♥": "f05", "(1♣) > 2♥ > 4♥": "mMS", "(1♣) > 2♠ > 3♠": "f05", "(1♣) > 2♠ > 4♠": "mMS", "(1♦) > 2♥": "U4I", "(1♦) > 2♠": "AWh", "(1♦) > 1SA > 2SA": "Eti", "(1♦) > 2♥ > 3♥": "f05", "(1♦) > 2♥ > 4♥": "mMS", "(1♦) > 2♠ > 3♠": "f05", "(1♦) > 2♠ > 4♠": "mMS", "(1♥) > 2♠": "ahr", "(1♥) > 1SA > 2SA": "QwF", "(1♠) > 1SA > 2SA": "qoX", "(1SA zwak) > pas": "Ns3", "(1SA zwak) > 2♣": "qsg", "(1SA zwak) > 2♦": "u1W", "(1SA zwak) > 2♥": "siA", "(1SA zwak) > 2♠": "eI6", "(2♦ zwak) > 3♦": "nC6", "(2♦ zwak) > 3♥": "td_", "(2♦ zwak) > 3♠": "ruw", "(2♦ zwak) > 4♣": "6Qt", "(2♦ zwak) > 4♥": "syy", "(2♦ zwak) > 4♠": "syy", "(2♦ zwak) > dbl > 3♦": "iQ5", "(2♥) > 3♥": "N3r", "(2♥) > 3♠": "ruw", "(2♥) > 4♠": "syy", "(2♥) > dbl > 3♥": "iQ5", "(2♠) > 3♠": "w6e", "(2♠) > 4♥": "syy", "(2♠) > dbl > 3♠": "iQ5", "(2♦ Multi) > pas": "_T7", "(2♦ Multi) > 2♥": "kOy", "(2♦ Multi) > 2♠": "jv8", "(2♦ Multi) > 2SA": "Iio", "(2♦ Multi) > 3♣": "SN0", "(2♦ Multi) > 3♦": "Zu1", "(2♦ Multi) > 3♥": "GT5", "(2♦ Multi) > 3♠": "o9F", "(3 in een kleur) > pas": "ZpP", "(3 in een kleur) > 3SA": "sNv", "(1♣) > dbl > 2♦": "7xd", "(1♣) > dbl > 2♥": "7xd", "(1♣) > dbl > 2♠": "7xd", "(1♣) > dbl > 2♣": "-Yz", "(1♦) > dbl > 3♣": "7xd", "(1♦) > dbl > 2♥": "7xd", "(1♦) > dbl > 2♠": "7xd", "(1♦) > dbl > 2♦": "-Yz", "(1♥) > dbl > 3♣": "7xd", "(1♥) > dbl > 3♦": "7xd", "(1♥) > dbl > 2♠": "7xd", "(1♥) > dbl > 2♥": "-Yz", "(1♠) > dbl > 3♣": "7xd", "(1♠) > dbl > 3♦": "7xd", "(1♠) > dbl > 3♥": "7xd", "(1♠) > dbl > 2♠": "-Yz", "(1♣) > 1♦ > 2♦": "rKw", "(1♣) > 1♦ > 2♣": "4nG", "(1♣) > 1♦ > 1♥": "cEn", "(1♣) > 1♦ > 1♠": "cEn", "(1♣) > 1♥ > 2♥": "rKw", "(1♣) > 1♥ > 2♣": "4nG", "(1♣) > 1♥ > 2♦": "cEn", "(1♣) > 1♥ > 1♠": "cEn", "(1♣) > 1♠ > 2♠": "rKw", "(1♣) > 1♠ > 2♣": "4nG", "(1♣) > 1♠ > 2♦": "cEn", "(1♣) > 1♠ > 2♥": "cEn", "(1♦) > 1♥ > 2♥": "rKw", "(1♦) > 1♥ > 2♦": "4nG", "(1♦) > 1♥ > 2♣": "cEn", "(1♦) > 1♥ > 1♠": "cEn", "(1♦) > 1♠ > 2♠": "rKw", "(1♦) > 1♠ > 2♦": "4nG", "(1♦) > 1♠ > 2♣": "cEn", "(1♦) > 1♠ > 2♥": "cEn", "(1♥) > 1♠ > 2♠": "rKw", "(1♥) > 1♠ > 2♥": "4nG", "(1♥) > 1♠ > 2♣": "cEn", "(1♥) > 1♠ > 2♦": "cEn", "(1♣) > 1SA > 2♣": "JUO", "(1♦) > 1SA > 2♦": "das", "(1♥) > 1SA > 2♥": "T7m", "(1♠) > 1SA > 2♠": "l6o", "(2♦ zwak) > 2♥ > 3♥": "gVR", "(2♦ zwak) > 2♥ > 3♦": "vY9", "(2♦ zwak) > 2♥ > 3♣": "cEb", "(2♦ zwak) > 2♥ > 2♠": "cEb", "(2♦ zwak) > 2♠ > 3♠": "-Su", "(2♦ zwak) > 2♠ > 3♦": "vY9", "(2♦ zwak) > 2♠ > 3♣": "meA", "(2♦ zwak) > 2♠ > 3♥": "meA", "(2♥) > 2♠ > 3♠": "-Su", "(2♥) > 2♠ > 3♥": "vY9", "(2♥) > 2♠ > 3♣": "meA", "(2♥) > 2♠ > 3♦": "meA"};
const plek={"1♥": [["twee", "gewoonopen", ""]], "1♠": [["twee", "gewoonopen", ""]], "2♣": [["twee", "tweeklaver", "tweeklaver"]], "2♦": [["twee", "multi", "multi"]], "2♥": [["twee", "strict", "strict"]], "2♠": [["twee", "strict", "strict"]], "3♥": [["twee", "gewoonopen", ""]], "3♠": [["twee", "gewoonopen", ""]], "1SA > 2♣": [["sa", "stayman", "stayman"]], "1SA > 2♦": [["sa", "jacoby", "jacoby"]], "1SA > 2♥": [["sa", "jacoby", "jacoby"]], "1SA > 2♠": [["sa", "minor", "minor"]], "1SA > 2SA": [["sa", "minor", "minor"]], "1SA > 3♣": [["sa", "niemeijer", "niemeijer"]], "1SA > 3♦": [["sa", "tweehoog", ""]], "1SA > 3♥": [["sa", "tweehoog", ""]], "1SA > pas": [["sa", "gewoon1sa", ""]], "1SA > 3SA": [["sa", "gewoon1sa", ""]], "1SA > 4SA": [["sa", "gewoon1sa", ""], ["sa", "kwant", "azen"]], "1SA > 6SA": [["sa", "gewoon1sa", ""], ["sa", "kwant", "azen"]], "1SA > 2♣ > 3♣": [["sa", "stayman", "stayman"]], "1SA > 2♣ > 3♥": [["sa", "stayman", "stayman"]], "1SA > 2♣ > 3♦": [["sa", "stayman", "stayman"]], "1SA > 2♣ > 3♠": [["sa", "stayman", "stayman"]], "1SA > 2♣ > 2♥": [["sa", "stayman", "stayman"]], "1SA > 2♣ > 2♠": [["sa", "stayman", "stayman"]], "1SA > 2♣ > 2♦": [["sa", "stayman", "stayman"]], "1SA > 2♣ > 2♦ > pas": [["sa", "stayman", "stayman"]], "1SA > 2♣ > 2♦ > 2♥": [["sa", "stayman", "stayman"]], "1SA > 2♣ > 2♦ > 2♠": [["sa", "stayman", "stayman"]], "1SA > 2♣ > 2♦ > 2SA": [["sa", "stayman", "stayman"]], "1SA > 2♣ > 2♦ > 3♥": [["sa", "stayman", "stayman"]], "1SA > 2♣ > 2♦ > 3♠": [["sa", "stayman", "stayman"]], "1SA > 2♣ > 2♥ > pas": [["sa", "stayman", "stayman"]], "1SA > 2♣ > 2♥ > 3♥": [["sa", "stayman", "stayman"]], "1SA > 2♣ > 2♥ > 2♠": [["sa", "stayman", "stayman"]], "1SA > 2♣ > 2♥ > 2SA": [["sa", "stayman", "stayman"]], "1SA > 2♣ > 2♠ > pas": [["sa", "stayman", "stayman"]], "1SA > 2♣ > 2♠ > 3♠": [["sa", "stayman", "stayman"]], "1SA > 2♣ > 2♠ > 2SA": [["sa", "stayman", "stayman"]], "1SA > 2♣ > 2♦ > 2SA > pas": [["sa", "stayman", "stayman"]], "1SA > 2♣ > 2♦ > 2SA > 3SA": [["sa", "stayman", "stayman"]], "1SA > 2♣ > 2♥ > 2SA > pas": [["sa", "stayman", "stayman"]], "1SA > 2♣ > 2♥ > 2SA > 3SA": [["sa", "stayman", "stayman"]], "1SA > 2♣ > 2♠ > 2SA > pas": [["sa", "stayman", "stayman"]], "1SA > 2♣ > 2♠ > 2SA > 3SA": [["sa", "stayman", "stayman"]], "1SA > 2♣ > 2♥ > 2♠ > pas": [["sa", "stayman", "stayman"]], "1SA > 2♣ > 2♥ > 2♠ > 4♠": [["sa", "stayman", "stayman"]], "1SA > 2♣ > 2♥ > 2♠ > 2SA": [["sa", "stayman", "stayman"]], "1SA > 2♣ > 2♥ > 2♠ > 3SA": [["sa", "stayman", "stayman"]], "1SA > 2♦ > 3♥": [["sa", "jacoby", "jacoby"]], "1SA > 2♦ > 2♥": [["sa", "jacoby", "jacoby"]], "1SA > 2♦ > 2♥ > pas": [["sa", "jacoby", "jacoby"]], "1SA > 2♦ > 2♥ > 2SA": [["sa", "jacoby", "jacoby"]], "1SA > 2♦ > 2♥ > 3SA": [["sa", "jacoby", "jacoby"]], "1SA > 2♦ > 2♥ > 3♥": [["sa", "jacoby", "jacoby"]], "1SA > 2♦ > 2♥ > 4♥": [["sa", "jacoby", "jacoby"]], "1SA > 2♥ > 3♠": [["sa", "jacoby", "jacoby"]], "1SA > 2♥ > 2♠": [["sa", "jacoby", "jacoby"]], "1SA > 2♥ > 2♠ > pas": [["sa", "jacoby", "jacoby"]], "1SA > 2♥ > 2♠ > 2SA": [["sa", "jacoby", "jacoby"]], "1SA > 2♥ > 2♠ > 3SA": [["sa", "jacoby", "jacoby"]], "1SA > 2♥ > 2♠ > 3♠": [["sa", "jacoby", "jacoby"]], "1SA > 2♥ > 2♠ > 4♠": [["sa", "jacoby", "jacoby"]], "1SA > 2♠ > 2SA": [["sa", "minor", "minor"]], "1SA > 2♠ > 3♣": [["sa", "minor", "minor"]], "1SA > 2SA > 3♣": [["sa", "minor", "minor"]], "1SA > 2SA > 3♦": [["sa", "minor", "minor"]], "1SA > 3♣ > 3♥": [["sa", "niemeijer", "niemeijer"]], "1SA > 3♣ > 3♠": [["sa", "niemeijer", "niemeijer"]], "1SA > 3♣ > 3♦": [["sa", "niemeijer", "niemeijer"]], "1SA > 3♣ > 3SA": [["sa", "niemeijer", "niemeijer"]], "1SA > 3♣ > 3♦ > 3♥": [["sa", "niemeijer", "niemeijer"]], "1SA > 3♣ > 3♦ > 3♠": [["sa", "niemeijer", "niemeijer"]], "1SA > 3♣ > 3♦ > 4♦": [["sa", "niemeijer", "niemeijer"]], "1SA > 3♣ > 3♦ > 3SA": [["sa", "niemeijer", "niemeijer"]], "2SA > 3♣ > 3♥": [["sa", "niemeijer", "niemeijer"], ["sa", "sa2", "sa2"]], "2SA > 3♣ > 3♠": [["sa", "niemeijer", "niemeijer"], ["sa", "sa2", "sa2"]], "2SA > 3♣ > 3♦": [["sa", "niemeijer", "niemeijer"], ["sa", "sa2", "sa2"]], "2SA > 3♣ > 3SA": [["sa", "niemeijer", "niemeijer"], ["sa", "sa2", "sa2"]], "2SA > 3♣ > 3♦ > 3♥": [["sa", "niemeijer", "niemeijer"], ["sa", "sa2", "sa2"]], "2SA > 3♣ > 3♦ > 3♠": [["sa", "niemeijer", "niemeijer"], ["sa", "sa2", "sa2"]], "2SA > 3♣ > 3♦ > 4♦": [["sa", "niemeijer", "niemeijer"], ["sa", "sa2", "sa2"]], "2SA > 3♣ > 3♦ > 3SA": [["sa", "niemeijer", "niemeijer"], ["sa", "sa2", "sa2"]], "2SA > pas": [["sa", "sa2", "sa2"]], "2SA > 3♣": [["sa", "niemeijer", "niemeijer"], ["sa", "sa2", "sa2"]], "2SA > 3♦": [["sa", "jacoby", "jacoby"], ["sa", "sa2", "sa2"]], "2SA > 3♥": [["sa", "jacoby", "jacoby"], ["sa", "sa2", "sa2"]], "2SA > 3♠": [["sa", "sa2", "sa2"]], "2SA > 3SA": [["sa", "sa2", "sa2"]], "2SA > 4♣": [["sa", "sa2", "sa2"]], "2SA > 4♦": [["sa", "sa2", "sa2"]], "2SA > 4♥": [["sa", "sa2", "sa2"]], "2SA > 3♠ > 4♣ > pas": [["sa", "sa2", "sa2"]], "2SA > 3♠ > 4♣ > 4♥": [["sa", "sa2", "sa2"]], "2SA > 3♠ > 4♣ > 4♦": [["sa", "sa2", "sa2"]], "2SA > 3♦ > 4♥": [["sa", "jacoby", "jacoby"], ["sa", "sa2", "sa2"]], "2SA > 3♦ > 3♥": [["sa", "jacoby", "jacoby"], ["sa", "sa2", "sa2"]], "1♣ > 1♥": [["laag", "walsh", "walsh"]], "1♣ > 1♠": [["laag", "walsh", "walsh"]], "1♣ > 2♥": [["laag", "gewoonlaag", ""]], "1♣ > 2♠": [["laag", "gewoonlaag", ""]], "1♣ > 1♦": [["laag", "walsh", "walsh"]], "1♣ > 2♦": [["laag", "gewoonlaag", ""]], "1♣ > 1SA": [["laag", "gewoonlaag", ""]], "1♣ > 2♣": [["laag", "inverted", "inverted"]], "1♣ > 3♣": [["laag", "inverted", "inverted"]], "1♣ > 2SA": [["laag", "gewoonlaag", ""]], "1♣ > 3SA": [["laag", "gewoonlaag", ""]], "1♦ > 1♥": [["laag", "gewoonlaag", ""]], "1♦ > 1♠": [["laag", "gewoonlaag", ""]], "1♦ > 2♥": [["laag", "gewoonlaag", ""]], "1♦ > 2♠": [["laag", "gewoonlaag", ""]], "1♦ > 2♣": [["laag", "gewoonlaag", ""]], "1♦ > 3♣": [["laag", "gewoonlaag", ""]], "1♦ > 1SA": [["laag", "gewoonlaag", ""]], "1♦ > 2♦": [["laag", "inverted", "inverted"]], "1♦ > 3♦": [["laag", "inverted", "inverted"]], "1♦ > 2SA": [["laag", "gewoonlaag", ""]], "1♦ > 3SA": [["laag", "gewoonlaag", ""]], "1♣ > 2♣ > 2SA": [["laag", "invertedna", "inverted"]], "1♣ > 2♣ > 2♦": [["laag", "invertedna", "inverted"]], "1♣ > 2♣ > 2♥": [["laag", "invertedna", "inverted"]], "1♣ > 2♣ > 2♠": [["laag", "invertedna", "inverted"]], "1♣ > 2♣ > 3♦": [["laag", "invertedna", "inverted"]], "1♣ > 2♣ > 3♥": [["laag", "invertedna", "inverted"]], "1♣ > 2♣ > 3♠": [["laag", "invertedna", "inverted"]], "1♦ > 2♦ > 2SA": [["laag", "invertedna", "inverted"]], "1♦ > 2♦ > 2♥": [["laag", "invertedna", "inverted"]], "1♦ > 2♦ > 2♠": [["laag", "invertedna", "inverted"]], "1♦ > 2♦ > 3♥": [["laag", "invertedna", "inverted"]], "1♦ > 2♦ > 3♠": [["laag", "invertedna", "inverted"]], "1♥ > 2♥": [["hoog", "major", "major"]], "1♥ > 3♥": [["hoog", "major", "major"]], "1♥ > 4♥": [["hoog", "major", "major"]], "1♥ > 2♣": [["hoog", "relay", "relay"]], "1♥ > 2♦": [["hoog", "relay", "relay"]], "1♥ > 2SA": [["hoog", "gewoonhoog", ""]], "1♥ > 3SA": [["hoog", "gewoonhoog", ""]], "1♥ > 3♣": [["hoog", "gewoonhoog", ""]], "1♥ > 3♦": [["hoog", "gewoonhoog", ""]], "1♥ > 1♠": [["hoog", "gewoonhoog", ""]], "1♥ > 2♠": [["hoog", "gewoonhoog", ""]], "1♥ > 1SA": [["hoog", "gewoonhoog", ""]], "1♠ > 2♠": [["hoog", "major", "major"]], "1♠ > 3♠": [["hoog", "major", "major"]], "1♠ > 4♠": [["hoog", "major", "major"]], "1♠ > 2♣": [["hoog", "relay", "relay"]], "1♠ > 2♦": [["hoog", "relay", "relay"]], "1♠ > 2SA": [["hoog", "gewoonhoog", ""]], "1♠ > 3SA": [["hoog", "gewoonhoog", ""]], "1♠ > 3♣": [["hoog", "gewoonhoog", ""]], "1♠ > 3♦": [["hoog", "gewoonhoog", ""]], "1♠ > 2♥": [["hoog", "gewoonhoog", ""]], "1♠ > 1SA": [["hoog", "gewoonhoog", ""]], "1♥ > 2♥ > pas": [["hoog", "trial", "major"]], "1♥ > 2♥ > 3♥": [["hoog", "trial", "major"]], "1♥ > 2♥ > 2SA": [["hoog", "trial", "major"]], "1♥ > 2♥ > 3♣": [["hoog", "trial", "major"]], "1♥ > 2♥ > 3♦": [["hoog", "trial", "major"]], "1♥ > 2♥ > 2♠": [["hoog", "trial", "major"]], "1♥ > 2♥ > 4♥": [["hoog", "trial", "major"]], "1♥ > 2♥ > 2SA > 3♥": [["hoog", "trial", "major"]], "1♥ > 2♥ > 2SA > 4♥": [["hoog", "trial", "major"]], "1♥ > 2♥ > 3♣ > 4♥": [["hoog", "trial", "major"]], "1♥ > 2♥ > 3♣ > 3♥": [["hoog", "trial", "major"]], "1♥ > 2♥ > 3♦ > 4♥": [["hoog", "trial", "major"]], "1♥ > 2♥ > 3♦ > 3♥": [["hoog", "trial", "major"]], "1♥ > 2♥ > 2♠ > 4♥": [["hoog", "trial", "major"]], "1♥ > 2♥ > 2♠ > 3♥": [["hoog", "trial", "major"]], "1♠ > 2♠ > pas": [["hoog", "trial", "major"]], "1♠ > 2♠ > 3♠": [["hoog", "trial", "major"]], "1♠ > 2♠ > 2SA": [["hoog", "trial", "major"]], "1♠ > 2♠ > 3♣": [["hoog", "trial", "major"]], "1♠ > 2♠ > 3♦": [["hoog", "trial", "major"]], "1♠ > 2♠ > 3♥": [["hoog", "trial", "major"]], "1♠ > 2♠ > 4♠": [["hoog", "trial", "major"]], "1♠ > 2♠ > 2SA > 3♠": [["hoog", "trial", "major"]], "1♠ > 2♠ > 2SA > 4♠": [["hoog", "trial", "major"]], "1♠ > 2♠ > 3♣ > 4♠": [["hoog", "trial", "major"]], "1♠ > 2♠ > 3♣ > 3♠": [["hoog", "trial", "major"]], "1♠ > 2♠ > 3♦ > 4♠": [["hoog", "trial", "major"]], "1♠ > 2♠ > 3♦ > 3♠": [["hoog", "trial", "major"]], "1♠ > 2♠ > 3♥ > 4♠": [["hoog", "trial", "major"]], "1♠ > 2♠ > 3♥ > 3♠": [["hoog", "trial", "major"]], "1♣ > 1♥ > 1SA > 2♥": [["zonderfit", "twoway", "twoway"]], "1♣ > 1♥ > 1SA > 2♣": [["zonderfit", "twoway", "twoway"]], "1♣ > 1♥ > 1SA > 2♦": [["zonderfit", "twoway", "twoway"]], "1♣ > 1♥ > 1SA > pas": [["zonderfit", "twoway", "twoway"]], "1♣ > 1♥ > 1SA > 2♣ > 2♦ > 2♥": [["zonderfit", "twoway", "twoway"]], "1♣ > 1♥ > 1SA > 2♣ > 2♦ > 2SA": [["zonderfit", "twoway", "twoway"]], "1♣ > 1♥ > 1SA > 2♣ > 2♦ > 3♣": [["zonderfit", "twoway", "twoway"]], "1♣ > 1♥ > 1SA > 2♣ > 2♦ > 3♦": [["zonderfit", "twoway", "twoway"]], "1♣ > 1♥ > 1SA > 2♦ > 2♥": [["zonderfit", "twoway", "twoway"]], "1♣ > 1♥ > 1SA > 2♦ > 2SA": [["zonderfit", "twoway", "twoway"]], "1♣ > 1♥ > 1SA > 2♦ > 2SA > 3♥": [["zonderfit", "twoway", "twoway"]], "1♣ > 1♥ > 1SA > 2♦ > 2SA > 3SA": [["zonderfit", "twoway", "twoway"]], "1♣ > 1♥ > 1SA > 2♦ > 2SA > 3♣": [["zonderfit", "twoway", "twoway"]], "1♣ > 1♥ > 1SA > 2♦ > 2SA > 3♦": [["zonderfit", "twoway", "twoway"]], "1♣ > 1♠ > 1SA > 2♠": [["zonderfit", "twoway", "twoway"]], "1♣ > 1♠ > 1SA > 2♣": [["zonderfit", "twoway", "twoway"]], "1♣ > 1♠ > 1SA > 2♦": [["zonderfit", "twoway", "twoway"]], "1♣ > 1♠ > 1SA > pas": [["zonderfit", "twoway", "twoway"]], "1♣ > 1♠ > 1SA > 2♣ > 2♦ > 2♠": [["zonderfit", "twoway", "twoway"]], "1♣ > 1♠ > 1SA > 2♣ > 2♦ > 2SA": [["zonderfit", "twoway", "twoway"]], "1♣ > 1♠ > 1SA > 2♣ > 2♦ > 3♣": [["zonderfit", "twoway", "twoway"]], "1♣ > 1♠ > 1SA > 2♣ > 2♦ > 3♦": [["zonderfit", "twoway", "twoway"]], "1♣ > 1♠ > 1SA > 2♦ > 2♠": [["zonderfit", "twoway", "twoway"]], "1♣ > 1♠ > 1SA > 2♦ > 2SA": [["zonderfit", "twoway", "twoway"]], "1♣ > 1♠ > 1SA > 2♦ > 2SA > 3♠": [["zonderfit", "twoway", "twoway"]], "1♣ > 1♠ > 1SA > 2♦ > 2SA > 3SA": [["zonderfit", "twoway", "twoway"]], "1♣ > 1♠ > 1SA > 2♦ > 2SA > 3♣": [["zonderfit", "twoway", "twoway"]], "1♣ > 1♠ > 1SA > 2♦ > 2SA > 3♦": [["zonderfit", "twoway", "twoway"]], "1♦ > 1♥ > 1SA > 2♥": [["zonderfit", "twoway", "twoway"]], "1♦ > 1♥ > 1SA > 2♣": [["zonderfit", "twoway", "twoway"]], "1♦ > 1♥ > 1SA > 2♦": [["zonderfit", "twoway", "twoway"]], "1♦ > 1♥ > 1SA > pas": [["zonderfit", "twoway", "twoway"]], "1♦ > 1♥ > 1SA > 2♣ > 2♦ > 2♥": [["zonderfit", "twoway", "twoway"]], "1♦ > 1♥ > 1SA > 2♣ > 2♦ > 2SA": [["zonderfit", "twoway", "twoway"]], "1♦ > 1♥ > 1SA > 2♣ > 2♦ > 3♣": [["zonderfit", "twoway", "twoway"]], "1♦ > 1♥ > 1SA > 2♣ > 2♦ > 3♦": [["zonderfit", "twoway", "twoway"]], "1♦ > 1♥ > 1SA > 2♦ > 2♥": [["zonderfit", "twoway", "twoway"]], "1♦ > 1♥ > 1SA > 2♦ > 2SA": [["zonderfit", "twoway", "twoway"]], "1♦ > 1♥ > 1SA > 2♦ > 2SA > 3♥": [["zonderfit", "twoway", "twoway"]], "1♦ > 1♥ > 1SA > 2♦ > 2SA > 3SA": [["zonderfit", "twoway", "twoway"]], "1♦ > 1♥ > 1SA > 2♦ > 2SA > 3♣": [["zonderfit", "twoway", "twoway"]], "1♦ > 1♥ > 1SA > 2♦ > 2SA > 3♦": [["zonderfit", "twoway", "twoway"]], "1♦ > 1♠ > 1SA > 2♠": [["zonderfit", "twoway", "twoway"]], "1♦ > 1♠ > 1SA > 2♣": [["zonderfit", "twoway", "twoway"]], "1♦ > 1♠ > 1SA > 2♦": [["zonderfit", "twoway", "twoway"]], "1♦ > 1♠ > 1SA > pas": [["zonderfit", "twoway", "twoway"]], "1♦ > 1♠ > 1SA > 2♣ > 2♦ > 2♠": [["zonderfit", "twoway", "twoway"]], "1♦ > 1♠ > 1SA > 2♣ > 2♦ > 2SA": [["zonderfit", "twoway", "twoway"]], "1♦ > 1♠ > 1SA > 2♣ > 2♦ > 3♣": [["zonderfit", "twoway", "twoway"]], "1♦ > 1♠ > 1SA > 2♣ > 2♦ > 3♦": [["zonderfit", "twoway", "twoway"]], "1♦ > 1♠ > 1SA > 2♦ > 2♠": [["zonderfit", "twoway", "twoway"]], "1♦ > 1♠ > 1SA > 2♦ > 2SA": [["zonderfit", "twoway", "twoway"]], "1♦ > 1♠ > 1SA > 2♦ > 2SA > 3♠": [["zonderfit", "twoway", "twoway"]], "1♦ > 1♠ > 1SA > 2♦ > 2SA > 3SA": [["zonderfit", "twoway", "twoway"]], "1♦ > 1♠ > 1SA > 2♦ > 2SA > 3♣": [["zonderfit", "twoway", "twoway"]], "1♦ > 1♠ > 1SA > 2♦ > 2SA > 3♦": [["zonderfit", "twoway", "twoway"]], "2♣ > 2SA": [["twee", "tweeklaver", "tweeklaver"]], "2♣ > 2♥": [["twee", "tweeklaver", "tweeklaver"]], "2♣ > 2♠": [["twee", "tweeklaver", "tweeklaver"]], "2♣ > 2♦": [["twee", "tweeklaver", "tweeklaver"]], "2♣ > 3♣": [["twee", "tweeklaver", "tweeklaver"]], "2♣ > 3♦": [["twee", "tweeklaver", "tweeklaver"]], "2♣ > 2SA > 3♣": [["twee", "tweeklaver", "tweeklaver"]], "2♣ > 2SA > 3♦": [["twee", "tweeklaver", "tweeklaver"]], "2♣ > 2SA > 3♥": [["twee", "tweeklaver", "tweeklaver"]], "2♣ > 2SA > 3♠": [["twee", "tweeklaver", "tweeklaver"]], "2♣ > 2SA > 3SA": [["twee", "tweeklaver", "tweeklaver"]], "2♦ > 2♥": [["twee", "multi", "multi"]], "2♦ > 2♠": [["twee", "multi", "multi"]], "2♦ > 2SA": [["twee", "multi", "multi"]], "2♦ > 2♥ > pas": [["twee", "multi", "multi"]], "2♦ > 2♥ > 2♠": [["twee", "multi", "multi"]], "2♦ > 2♠ > pas": [["twee", "multi", "multi"]], "2♦ > 2♠ > 3♥": [["twee", "multi", "multi"]], "2♦ > 2♠ > 4♥": [["twee", "multi", "multi"]], "2♦ > 2SA > 3♣": [["twee", "multi", "multi"]], "2♦ > 2SA > 3♦": [["twee", "multi", "multi"]], "2♦ > 2SA > 3♥": [["twee", "multi", "multi"]], "2♦ > 2SA > 3♠": [["twee", "multi", "multi"]], "2♥ > 2SA": [["twee", "strict", "strict"]], "2♥ > 3♣": [["twee", "strict", "strict"]], "2♥ > 3♦": [["twee", "strict", "strict"]], "2♥ > 2♠": [["twee", "strict", "strict"]], "2♥ > pas": [["twee", "strict", "strict"]], "2♥ > 2SA > 3♣": [["twee", "strict", "strict"]], "2♥ > 2SA > 3♦": [["twee", "strict", "strict"]], "2♥ > 2SA > 3♥": [["twee", "strict", "strict"]], "2♥ > 2SA > 3♠": [["twee", "strict", "strict"]], "2♥ > 2SA > 3SA": [["twee", "strict", "strict"]], "2♠ > 2SA": [["twee", "strict", "strict"]], "2♠ > 3♣": [["twee", "strict", "strict"]], "2♠ > 3♦": [["twee", "strict", "strict"]], "2♠ > 3♥": [["twee", "strict", "strict"]], "2♠ > pas": [["twee", "strict", "strict"]], "2♠ > 2SA > 3♣": [["twee", "strict", "strict"]], "2♠ > 2SA > 3♦": [["twee", "strict", "strict"]], "2♠ > 2SA > 3♠": [["twee", "strict", "strict"]], "2♠ > 2SA > 3♥": [["twee", "strict", "strict"]], "2♠ > 2SA > 3SA": [["twee", "strict", "strict"]], "1SA > 3♦ > 3♥": [["sa", "tweehoog", ""]], "1SA > 3♦ > 3♥ > 3SA": [["sa", "tweehoog", ""]], "1SA > 3♦ > 3♥ > 4♣": [["sa", "tweehoog", ""]], "1SA > 3♦ > 3♥ > 4♦": [["sa", "tweehoog", ""]], "1SA > 3♥ > 3♠": [["sa", "tweehoog", ""]], "1SA > 3♥ > 3♠ > 3SA": [["sa", "tweehoog", ""]], "1SA > 3♥ > 3♠ > 4♣": [["sa", "tweehoog", ""]], "1SA > 3♥ > 3♠ > 4♦": [["sa", "tweehoog", ""]], "1SA > 3♥ > 3♠ > 4♥": [["sa", "tweehoog", ""]], "1SA > 4SA > pas": [["sa", "gewoon1sa", ""], ["sa", "kwant", "azen"]], "1SA > 4SA > 6SA": [["sa", "gewoon1sa", ""], ["sa", "kwant", "azen"]], "1♥ > 1♠ > 2♠": [["hoog", "na1s", ""]], "1♥ > 1♠ > 2♥": [["hoog", "na1s", ""]], "1♥ > 1♠ > 3♥": [["hoog", "na1s", ""]], "1♥ > 1♠ > 2♣": [["hoog", "na1s", ""]], "1♥ > 1♠ > 2♦": [["hoog", "na1s", ""]], "1♥ > 1♠ > 1SA": [["hoog", "na1s", ""]], "1♥ > 1♠ > 3♠": [["hoog", "na1s", ""]], "1♥ > 1♠ > 4♠": [["hoog", "na1s", ""]], "1♥ > 1♠ > 3♣": [["hoog", "na1s", ""]], "1♥ > 1♠ > 3♦": [["hoog", "na1s", ""]], "1♣ > 1♥ > 2♥": [["laag", "naopen", ""]], "1♣ > 1♥ > 3♥": [["laag", "naopen", ""]], "1♣ > 1♥ > 4♥": [["laag", "naopen", ""]], "1♣ > 1♥ > 1SA": [["laag", "naopen", ""]], "1♣ > 1♥ > 2SA": [["laag", "naopen", ""]], "1♣ > 1♥ > 2♣": [["laag", "naopen", ""]], "1♣ > 1♥ > 3♣": [["laag", "naopen", ""]], "1♣ > 1♥ > 3SA": [["laag", "naopen", ""]], "1♣ > 1♥ > 1♠": [["laag", "naopen", ""]], "1♣ > 1♥ > 2♠": [["laag", "naopen", ""]], "1♣ > 1♥ > 2♦": [["laag", "naopen", ""]], "1♣ > 1♠ > 2♠": [["laag", "naopen", ""]], "1♣ > 1♠ > 3♠": [["laag", "naopen", ""]], "1♣ > 1♠ > 4♠": [["laag", "naopen", ""]], "1♣ > 1♠ > 1SA": [["laag", "naopen", ""]], "1♣ > 1♠ > 2SA": [["laag", "naopen", ""]], "1♣ > 1♠ > 2♣": [["laag", "naopen", ""]], "1♣ > 1♠ > 3♣": [["laag", "naopen", ""]], "1♣ > 1♠ > 3SA": [["laag", "naopen", ""]], "1♣ > 1♠ > 2♦": [["laag", "naopen", ""]], "1♣ > 1♠ > 2♥": [["laag", "naopen", ""]], "1♦ > 1♥ > 2♥": [["laag", "naopen", ""]], "1♦ > 1♥ > 3♥": [["laag", "naopen", ""]], "1♦ > 1♥ > 4♥": [["laag", "naopen", ""]], "1♦ > 1♥ > 1SA": [["laag", "naopen", ""]], "1♦ > 1♥ > 2SA": [["laag", "naopen", ""]], "1♦ > 1♥ > 2♦": [["laag", "naopen", ""]], "1♦ > 1♥ > 3♦": [["laag", "naopen", ""]], "1♦ > 1♥ > 3SA": [["laag", "naopen", ""]], "1♦ > 1♥ > 1♠": [["laag", "naopen", ""]], "1♦ > 1♥ > 2♠": [["laag", "naopen", ""]], "1♦ > 1♥ > 2♣": [["laag", "naopen", ""]], "1♦ > 1♠ > 2♠": [["laag", "naopen", ""]], "1♦ > 1♠ > 3♠": [["laag", "naopen", ""]], "1♦ > 1♠ > 4♠": [["laag", "naopen", ""]], "1♦ > 1♠ > 1SA": [["laag", "naopen", ""]], "1♦ > 1♠ > 2SA": [["laag", "naopen", ""]], "1♦ > 1♠ > 2♦": [["laag", "naopen", ""]], "1♦ > 1♠ > 3♦": [["laag", "naopen", ""]], "1♦ > 1♠ > 3SA": [["laag", "naopen", ""]], "1♦ > 1♠ > 2♣": [["laag", "naopen", ""]], "1♦ > 1♠ > 2♥": [["laag", "naopen", ""]], "1♣ > 1♦ > 1♥": [["laag", "naopen", ""]], "1♣ > 1♦ > 1♠": [["laag", "naopen", ""]], "1♣ > 1♦ > 1SA": [["laag", "naopen", ""]], "1♣ > 1♦ > 2♣": [["laag", "naopen", ""]], "1♣ > 1♦ > 3♣": [["laag", "naopen", ""]], "1♣ > 1♦ > 3SA": [["laag", "naopen", ""]], "1♦ > 2♣ > 2♦": [["laag", "naopen", ""]], "1♦ > 2♣ > 2♥": [["laag", "naopen", ""]], "1♦ > 2♣ > 2♠": [["laag", "naopen", ""]], "1♦ > 2♣ > 2SA": [["laag", "naopen", ""]], "1♦ > 2♣ > 3♦": [["laag", "naopen", ""]], "1♦ > 2♣ > 3SA": [["laag", "naopen", ""]], "2♣ > 2♦ > 2♥": [["twee", "tweeklaver", "tweeklaver"]], "2♣ > 2♦ > 2♠": [["twee", "tweeklaver", "tweeklaver"]], "1♣ > 1♥ > 2♥ > pas": [["laag", "nasteun", ""]], "1♣ > 1♥ > 2♥ > 3♥": [["laag", "nasteun", ""]], "1♣ > 1♥ > 2♥ > 4♥": [["laag", "nasteun", ""]], "1♣ > 1♥ > 2♥ > 3♥ > pas": [["laag", "nasteun", ""]], "1♣ > 1♥ > 2♥ > 3♥ > 4♥": [["laag", "nasteun", ""]], "1♣ > 1♠ > 2♠ > pas": [["laag", "nasteun", ""]], "1♣ > 1♠ > 2♠ > 3♠": [["laag", "nasteun", ""]], "1♣ > 1♠ > 2♠ > 4♠": [["laag", "nasteun", ""]], "1♣ > 1♠ > 2♠ > 3♠ > pas": [["laag", "nasteun", ""]], "1♣ > 1♠ > 2♠ > 3♠ > 4♠": [["laag", "nasteun", ""]], "1♦ > 1♥ > 2♥ > pas": [["laag", "nasteun", ""]], "1♦ > 1♥ > 2♥ > 3♥": [["laag", "nasteun", ""]], "1♦ > 1♥ > 2♥ > 4♥": [["laag", "nasteun", ""]], "1♦ > 1♥ > 2♥ > 3♥ > pas": [["laag", "nasteun", ""]], "1♦ > 1♥ > 2♥ > 3♥ > 4♥": [["laag", "nasteun", ""]], "1♦ > 1♠ > 2♠ > pas": [["laag", "nasteun", ""]], "1♦ > 1♠ > 2♠ > 3♠": [["laag", "nasteun", ""]], "1♦ > 1♠ > 2♠ > 4♠": [["laag", "nasteun", ""]], "1♦ > 1♠ > 2♠ > 3♠ > pas": [["laag", "nasteun", ""]], "1♦ > 1♠ > 2♠ > 3♠ > 4♠": [["laag", "nasteun", ""]], "2SA > 3♠ > 4♣ > 4SA > 5♣": [["sa", "sa2", "sa2"]], "2SA > 3♠ > 4♣ > 4SA > 5♦": [["sa", "sa2", "sa2"]], "2SA > 3♠ > 4♣ > 4SA > 5♥": [["sa", "sa2", "sa2"]], "2SA > 3♠ > 4♣ > 4SA > 5♠": [["sa", "sa2", "sa2"]], "1♣ > 1♥ > 1SA > 2♣ > 2♦": [["zonderfit", "twoway", "twoway"]], "1♣ > 1♥ > 1SA > 2♦ > 2SA > 3SA > pas": [["zonderfit", "twoway", "twoway"]], "1♣ > 1♠ > 1SA > 2♣ > 2♦": [["zonderfit", "twoway", "twoway"]], "1♣ > 1♠ > 1SA > 2♦ > 2SA > 3SA > pas": [["zonderfit", "twoway", "twoway"]], "1♦ > 1♥ > 1SA > 2♣ > 2♦": [["zonderfit", "twoway", "twoway"]], "1♦ > 1♥ > 1SA > 2♦ > 2SA > 3SA > pas": [["zonderfit", "twoway", "twoway"]], "1♦ > 1♠ > 1SA > 2♣ > 2♦": [["zonderfit", "twoway", "twoway"]], "1♦ > 1♠ > 1SA > 2♦ > 2SA > 3SA > pas": [["zonderfit", "twoway", "twoway"]], "1♥ > 2♥ > 2♠ > 3♥ > pas": [["hoog", "trial", "major"]], "1♥ > 2♥ > 2SA > 3♥ > pas": [["hoog", "trial", "major"]], "1♥ > 2♥ > 3♣ > 3♥ > pas": [["hoog", "trial", "major"]], "1♥ > 2♥ > 3♦ > 3♥ > pas": [["hoog", "trial", "major"]], "1SA > 2♣ > 3♣ > 3SA": [["sa", "stayman", "stayman"]], "1SA > 2♣ > 3♣ > 4♥": [["sa", "stayman", "stayman"]], "1SA > 2♣ > 3♥ > 3SA": [["sa", "stayman", "stayman"]], "1SA > 2♣ > 3♥ > 4♥": [["sa", "stayman", "stayman"]], "1♠ > 2♠ > 2SA > 3♠ > pas": [["hoog", "trial", "major"]], "1♠ > 2♠ > 3♣ > 3♠ > pas": [["hoog", "trial", "major"]], "1♠ > 2♠ > 3♦ > 3♠ > pas": [["hoog", "trial", "major"]], "1♠ > 2♠ > 3♥ > 3♠ > pas": [["hoog", "trial", "major"]], "1SA > 2♣ > 3♦ > 3SA": [["sa", "stayman", "stayman"]], "1SA > 2♣ > 3♦ > 4♠": [["sa", "stayman", "stayman"]], "1SA > 2♣ > 3♠ > 3SA": [["sa", "stayman", "stayman"]], "1SA > 2♣ > 3♠ > 4♠": [["sa", "stayman", "stayman"]], "1SA > 2♣ > 2♥ > 2♠ > 2SA > pas": [["sa", "stayman", "stayman"]], "1SA > 3♣ > 3SA > pas": [["sa", "niemeijer", "niemeijer"]], "1SA > 3♣ > 3♦ > 3♥ > 4♠": [["sa", "niemeijer", "niemeijer"]], "1SA > 3♣ > 3♦ > 3♥ > 3SA": [["sa", "niemeijer", "niemeijer"]], "1SA > 3♣ > 3♦ > 3♥ > 4♠ > pas": [["sa", "niemeijer", "niemeijer"]], "1SA > 3♣ > 3♦ > 3♥ > 3SA > pas": [["sa", "niemeijer", "niemeijer"]], "1SA > 3♣ > 3♦ > 3♠ > 4♥": [["sa", "niemeijer", "niemeijer"]], "1SA > 3♣ > 3♦ > 3♠ > 3SA": [["sa", "niemeijer", "niemeijer"]], "1SA > 3♣ > 3♦ > 3♠ > 4♥ > pas": [["sa", "niemeijer", "niemeijer"]], "1SA > 3♣ > 3♦ > 3♠ > 3SA > pas": [["sa", "niemeijer", "niemeijer"]], "1SA > 3♣ > 3♦ > 4♦ > 4♥": [["sa", "niemeijer", "niemeijer"]], "1SA > 3♣ > 3♦ > 4♦ > 4♠": [["sa", "niemeijer", "niemeijer"]], "1SA > 3♣ > 3♦ > 4♦ > 4♥ > pas": [["sa", "niemeijer", "niemeijer"]], "1SA > 3♣ > 3♦ > 4♦ > 4♠ > pas": [["sa", "niemeijer", "niemeijer"]], "2SA > 3♣ > 3SA > pas": [["sa", "niemeijer", "niemeijer"], ["sa", "sa2", "sa2"]], "2SA > 3♣ > 3♦ > 3♥ > 4♠": [["sa", "niemeijer", "niemeijer"], ["sa", "sa2", "sa2"]], "2SA > 3♣ > 3♦ > 3♥ > 3SA": [["sa", "niemeijer", "niemeijer"], ["sa", "sa2", "sa2"]], "2SA > 3♣ > 3♦ > 3♥ > 4♠ > pas": [["sa", "niemeijer", "niemeijer"], ["sa", "sa2", "sa2"]], "2SA > 3♣ > 3♦ > 3♥ > 3SA > pas": [["sa", "niemeijer", "niemeijer"], ["sa", "sa2", "sa2"]], "2SA > 3♣ > 3♦ > 3♠ > 4♥": [["sa", "niemeijer", "niemeijer"], ["sa", "sa2", "sa2"]], "2SA > 3♣ > 3♦ > 3♠ > 3SA": [["sa", "niemeijer", "niemeijer"], ["sa", "sa2", "sa2"]], "2SA > 3♣ > 3♦ > 3♠ > 4♥ > pas": [["sa", "niemeijer", "niemeijer"], ["sa", "sa2", "sa2"]], "2SA > 3♣ > 3♦ > 3♠ > 3SA > pas": [["sa", "niemeijer", "niemeijer"], ["sa", "sa2", "sa2"]], "2SA > 3♣ > 3♦ > 4♦ > 4♥": [["sa", "niemeijer", "niemeijer"], ["sa", "sa2", "sa2"]], "2SA > 3♣ > 3♦ > 4♦ > 4♠": [["sa", "niemeijer", "niemeijer"], ["sa", "sa2", "sa2"]], "2SA > 3♣ > 3♦ > 4♦ > 4♥ > pas": [["sa", "niemeijer", "niemeijer"], ["sa", "sa2", "sa2"]], "2SA > 3♣ > 3♦ > 4♦ > 4♠ > pas": [["sa", "niemeijer", "niemeijer"], ["sa", "sa2", "sa2"]], "2SA > 3♥ > 4♠": [["sa", "jacoby", "jacoby"], ["sa", "sa2", "sa2"]], "2SA > 3♥ > 3♠": [["sa", "jacoby", "jacoby"], ["sa", "sa2", "sa2"]], "2SA > 3♠ > 4♣": [["sa", "sa2", "sa2"]], "2♣ > 2♥ > pas": [["twee", "tweeklaver", "tweeklaver"]], "2♣ > 2♠ > pas": [["twee", "tweeklaver", "tweeklaver"]], "2♣ > 2♦ > 2♥ > pas": [["twee", "tweeklaver", "tweeklaver"]], "2♣ > 2♦ > 2♠ > pas": [["twee", "tweeklaver", "tweeklaver"]], "2♦ > 2♥ > 2♠ > pas": [["twee", "multi", "multi"]], "1♣ > 1♥ > 1SA > 2♥ > pas": [["zonderfit", "twoway", "twoway"]], "1♣ > 1♠ > 1SA > 2♠ > pas": [["zonderfit", "twoway", "twoway"]], "1♦ > 1♥ > 1SA > 2♥ > pas": [["zonderfit", "twoway", "twoway"]], "1♦ > 1♠ > 1SA > 2♠ > pas": [["zonderfit", "twoway", "twoway"]], "1♥ > 2♥ > 3♥ > pas": [["hoog", "trial", "major"]], "1♥ > 2♥ > 2SA > 4♥ > pas": [["hoog", "trial", "major"]], "1♥ > 2♥ > 2♠ > 4♥ > pas": [["hoog", "trial", "major"]], "1♥ > 2♥ > 3♣ > 4♥ > pas": [["hoog", "trial", "major"]], "1♥ > 2♥ > 3♦ > 4♥ > pas": [["hoog", "trial", "major"]], "1♠ > 2♠ > 3♠ > pas": [["hoog", "trial", "major"]], "1♠ > 2♠ > 2SA > 4♠ > pas": [["hoog", "trial", "major"]], "1♠ > 2♠ > 3♣ > 4♠ > pas": [["hoog", "trial", "major"]], "1♠ > 2♠ > 3♦ > 4♠ > pas": [["hoog", "trial", "major"]], "1♠ > 2♠ > 3♥ > 4♠ > pas": [["hoog", "trial", "major"]], "1SA > 2♦ > 2♥ > 4♥ > pas": [["sa", "jacoby", "jacoby"]], "1SA > 2♥ > 2♠ > 4♠ > pas": [["sa", "jacoby", "jacoby"]], "2SA > 3SA > pas": [["sa", "sa2", "sa2"]], "2SA > 3♠ > 4♣ > 4♦ > pas": [["sa", "sa2", "sa2"]], "2SA > 3♣ > 3♦ > 3SA > pas": [["sa", "niemeijer", "niemeijer"], ["sa", "sa2", "sa2"]], "2♣ > 3♣ > pas": [["twee", "tweeklaver", "tweeklaver"]], "2♣ > 3♦ > pas": [["twee", "tweeklaver", "tweeklaver"]], "2♣ > 2♦ > 4♥ > pas": [["twee", "tweeklaver", "tweeklaver"]], "2♣ > 2♦ > 4♠ > pas": [["twee", "tweeklaver", "tweeklaver"]], "2♣ > 2♥ > 4♥ > pas": [["twee", "tweeklaver", "tweeklaver"]], "2♣ > 2♥ > 4♠ > pas": [["twee", "tweeklaver", "tweeklaver"]], "2♣ > 2♠ > 4♥ > pas": [["twee", "tweeklaver", "tweeklaver"]], "2♣ > 2♠ > 4♠ > pas": [["twee", "tweeklaver", "tweeklaver"]], "2♥ > 2♠ > pas": [["twee", "strict", "strict"]], "2♥ > 3♣ > pas": [["twee", "strict", "strict"]], "2♥ > 3♦ > pas": [["twee", "strict", "strict"]], "2♥ > 4♥ > pas": [["twee", "strict", "strict"]], "2♠ > 3♣ > pas": [["twee", "strict", "strict"]], "2♠ > 3♦ > pas": [["twee", "strict", "strict"]], "2♠ > 3♥ > pas": [["twee", "strict", "strict"]], "2♠ > 4♠ > pas": [["twee", "strict", "strict"]], "1SA > 2♣ > 2♦ > 2SA > 3SA > pas": [["sa", "stayman", "stayman"]], "1SA > 2♣ > 2♥ > 2SA > 3SA > pas": [["sa", "stayman", "stayman"]], "1SA > 2♣ > 2♠ > 2SA > 3SA > pas": [["sa", "stayman", "stayman"]], "1SA > 2♣ > 2♥ > 2♠ > 3SA > pas": [["sa", "stayman", "stayman"]], "1SA > 2♣ > 2♥ > 2♠ > 4♠ > pas": [["sa", "stayman", "stayman"]], "1♣ > 1♥ > 2♥ > 4♥ > pas": [["laag", "nasteun", ""]], "1♣ > 1♥ > 2♥ > 3♥ > 4♥ > pas": [["laag", "nasteun", ""]], "1♣ > 1♠ > 2♠ > 4♠ > pas": [["laag", "nasteun", ""]], "1♣ > 1♠ > 2♠ > 3♠ > 4♠ > pas": [["laag", "nasteun", ""]], "1♦ > 1♥ > 2♥ > 4♥ > pas": [["laag", "nasteun", ""]], "1♦ > 1♥ > 2♥ > 3♥ > 4♥ > pas": [["laag", "nasteun", ""]], "1♦ > 1♠ > 2♠ > 4♠ > pas": [["laag", "nasteun", ""]], "1♦ > 1♠ > 2♠ > 3♠ > 4♠ > pas": [["laag", "nasteun", ""]], "1♥ > 2♥ > 4♥ > pas": [["hoog", "trial", "major"]], "1♠ > 2♠ > 4♠ > pas": [["hoog", "trial", "major"]], "2♦ > 2♠ > 4♥ > pas": [["twee", "multi", "multi"]], "1SA > 2♣ > 3♣ > 3♥ > pas": [["sa", "stayman", "stayman"]], "1SA > 2♣ > 3♣ > 3SA > pas": [["sa", "stayman", "stayman"]], "1SA > 2♣ > 3♣ > 4♥ > pas": [["sa", "stayman", "stayman"]], "1SA > 2♣ > 3♦ > 3♠ > pas": [["sa", "stayman", "stayman"]], "1SA > 2♣ > 3♦ > 3SA > pas": [["sa", "stayman", "stayman"]], "1SA > 2♣ > 3♦ > 4♠ > pas": [["sa", "stayman", "stayman"]], "1SA > 2♣ > 3♥ > 3SA > pas": [["sa", "stayman", "stayman"]], "1SA > 2♣ > 3♥ > 4♥ > pas": [["sa", "stayman", "stayman"]], "1SA > 2♣ > 3♠ > 3SA > pas": [["sa", "stayman", "stayman"]], "1SA > 2♣ > 3♠ > 4♠ > pas": [["sa", "stayman", "stayman"]], "2SA > 3♠ > 4♣ > 4♥ > 5♣ > pas": [["sa", "sa2", "sa2"]], "2SA > 3♠ > 4♣ > 4♥ > 6♣ > pas": [["sa", "sa2", "sa2"]], "(1♣) > dbl": [["tegen1", "infodbl", "infodbl"]], "(1♣) > 1SA": [["tegen1", "raptor", "raptor"]], "(1♣) > 1♦": [["tegen1", "gewoonvolg", ""]], "(1♣) > 1♥": [["tegen1", "gewoonvolg", ""]], "(1♣) > 1♠": [["tegen1", "gewoonvolg", ""]], "(1♦) > dbl": [["tegen1", "infodbl", "infodbl"]], "(1♦) > 1SA": [["tegen1", "raptor", "raptor"]], "(1♦) > 2♣": [["tegen1", "gewoonvolg", ""]], "(1♦) > 1♥": [["tegen1", "gewoonvolg", ""]], "(1♦) > 1♠": [["tegen1", "gewoonvolg", ""]], "(1♥) > dbl": [["tegen1", "infodbl", "infodbl"]], "(1♥) > 1SA": [["tegen1", "raptor", "raptor"]], "(1♥) > 2♣": [["tegen1", "gewoonvolg", ""]], "(1♥) > 2♦": [["tegen1", "gewoonvolg", ""]], "(1♥) > 1♠": [["tegen1", "gewoonvolg", ""]], "(1♠) > dbl": [["tegen1", "infodbl", "infodbl"]], "(1♠) > 1SA": [["tegen1", "raptor", "raptor"]], "(1♠) > 2♣": [["tegen1", "gewoonvolg", ""]], "(1♠) > 2♦": [["tegen1", "gewoonvolg", ""]], "(1♠) > 2♥": [["tegen1", "gewoonvolg", ""]], "(1SA sterk) > 2♣": [["tegenbijz", "landy", "landy"]], "(1SA sterk) > 2♦": [["tegenbijz", "landy", "landy"]], "(1SA sterk) > 2♥": [["tegenbijz", "landy", "landy"]], "(1SA sterk) > 2♠": [["tegenbijz", "landy", "landy"]], "(1SA sterk) > 2SA": [["tegenbijz", "landy", "landy"]], "(1SA sterk) > dbl": [["tegenbijz", "landy", "landy"]], "(1SA sterk) > pas": [["tegenbijz", "landy", "landy"]], "(2♦ zwak) > dbl": [["tegenbijz", "zwak2", "zwak2"]], "(2♦ zwak) > 2SA": [["tegenbijz", "zwak2", "zwak2"]], "(2♦ zwak) > 2♥": [["tegenbijz", "zwak2", "zwak2"]], "(2♦ zwak) > 2♠": [["tegenbijz", "zwak2", "zwak2"]], "(2♦ zwak) > 3♣": [["tegenbijz", "zwak2", "zwak2"]], "(2♦ zwak) > 4♦": [["tegenbijz", "zwak2", "zwak2"]], "(2♥) > dbl": [["tegenbijz", "zwak2", "zwak2"]], "(2♥) > 2SA": [["tegenbijz", "zwak2", "zwak2"]], "(2♥) > 2♠": [["tegenbijz", "zwak2", "zwak2"]], "(2♥) > 3♣": [["tegenbijz", "zwak2", "zwak2"]], "(2♥) > 3♦": [["tegenbijz", "zwak2", "zwak2"]], "(2♥) > 4♣": [["tegenbijz", "zwak2", "zwak2"]], "(2♥) > 4♦": [["tegenbijz", "zwak2", "zwak2"]], "(2♥) > 4♥": [["tegenbijz", "zwak2", "zwak2"]], "(2♠) > dbl": [["tegenbijz", "zwak2", "zwak2"]], "(2♠) > 2SA": [["tegenbijz", "zwak2", "zwak2"]], "(2♠) > 3♣": [["tegenbijz", "zwak2", "zwak2"]], "(2♠) > 3♦": [["tegenbijz", "zwak2", "zwak2"]], "(2♠) > 3♥": [["tegenbijz", "zwak2", "zwak2"]], "(2♠) > 4♣": [["tegenbijz", "zwak2", "zwak2"]], "(2♠) > 4♦": [["tegenbijz", "zwak2", "zwak2"]], "(2♠) > 4♠": [["tegenbijz", "zwak2", "zwak2"]], "(1♣) > dbl > 1♦": [["tegen1", "infodbl", "infodbl"]], "(1♣) > dbl > 1♥": [["tegen1", "infodbl", "infodbl"]], "(1♣) > dbl > 1♠": [["tegen1", "infodbl", "infodbl"]], "(1♣) > dbl > 1♦ > pas": [["tegen1", "infodbl", "infodbl"]], "(1♣) > dbl > 1♥ > pas": [["tegen1", "infodbl", "infodbl"]], "(1♣) > dbl > 1♠ > pas": [["tegen1", "infodbl", "infodbl"]], "(1♦) > dbl > 2♣": [["tegen1", "infodbl", "infodbl"]], "(1♦) > dbl > 1♥": [["tegen1", "infodbl", "infodbl"]], "(1♦) > dbl > 1♠": [["tegen1", "infodbl", "infodbl"]], "(1♦) > dbl > 2♣ > pas": [["tegen1", "infodbl", "infodbl"]], "(1♦) > dbl > 1♥ > pas": [["tegen1", "infodbl", "infodbl"]], "(1♦) > dbl > 1♠ > pas": [["tegen1", "infodbl", "infodbl"]], "(1♥) > dbl > 2♣": [["tegen1", "infodbl", "infodbl"]], "(1♥) > dbl > 2♦": [["tegen1", "infodbl", "infodbl"]], "(1♥) > dbl > 1♠": [["tegen1", "infodbl", "infodbl"]], "(1♥) > dbl > 2♣ > pas": [["tegen1", "infodbl", "infodbl"]], "(1♥) > dbl > 2♦ > pas": [["tegen1", "infodbl", "infodbl"]], "(1♥) > dbl > 1♠ > pas": [["tegen1", "infodbl", "infodbl"]], "(1♠) > dbl > 2♣": [["tegen1", "infodbl", "infodbl"]], "(1♠) > dbl > 2♦": [["tegen1", "infodbl", "infodbl"]], "(1♠) > dbl > 2♥": [["tegen1", "infodbl", "infodbl"]], "(1♠) > dbl > 2♣ > pas": [["tegen1", "infodbl", "infodbl"]], "(1♠) > dbl > 2♦ > pas": [["tegen1", "infodbl", "infodbl"]], "(1♠) > dbl > 2♥ > pas": [["tegen1", "infodbl", "infodbl"]], "(1♣) > 1♦ > pas": [["tegen1", "navolg", ""]], "(1♣) > 1♥ > pas": [["tegen1", "navolg", ""]], "(1♣) > 1♠ > pas": [["tegen1", "navolg", ""]], "(1♦) > 1♥ > pas": [["tegen1", "navolg", ""]], "(1♦) > 1♠ > pas": [["tegen1", "navolg", ""]], "(1♥) > 1♠ > pas": [["tegen1", "navolg", ""]], "(1♣) > 1SA > 2♦ > pas": [["tegen1", "raptor", "raptor"]], "(1♣) > 1SA > 2♥ > pas": [["tegen1", "raptor", "raptor"]], "(1♣) > 1SA > 2♥ > 2♠": [["tegen1", "raptor", "raptor"]], "(1♣) > 1SA > 2♥ > 2♠ > pas": [["tegen1", "raptor", "raptor"]], "(1♣) > 1SA > 2♦": [["tegen1", "raptor", "raptor"]], "(1♣) > 1SA > 2♥": [["tegen1", "raptor", "raptor"]], "(1♦) > 1SA > 2♣ > pas": [["tegen1", "raptor", "raptor"]], "(1♦) > 1SA > 2♥ > pas": [["tegen1", "raptor", "raptor"]], "(1♦) > 1SA > 2♥ > 2♠": [["tegen1", "raptor", "raptor"]], "(1♦) > 1SA > 2♥ > 2♠ > pas": [["tegen1", "raptor", "raptor"]], "(1♦) > 1SA > 2♣": [["tegen1", "raptor", "raptor"]], "(1♦) > 1SA > 2♥": [["tegen1", "raptor", "raptor"]], "(1♥) > 1SA > 2♠ > pas": [["tegen1", "raptor", "raptor"]], "(1♥) > 1SA > 2♣ > pas": [["tegen1", "raptor", "raptor"]], "(1♥) > 1SA > 2♣ > 2♦": [["tegen1", "raptor", "raptor"]], "(1♥) > 1SA > 2♣ > 2♦ > pas": [["tegen1", "raptor", "raptor"]], "(1♥) > 1SA > 2♠": [["tegen1", "raptor", "raptor"]], "(1♥) > 1SA > 2♣": [["tegen1", "raptor", "raptor"]], "(1♠) > 1SA > 2♥ > pas": [["tegen1", "raptor", "raptor"]], "(1♠) > 1SA > 2♣ > pas": [["tegen1", "raptor", "raptor"]], "(1♠) > 1SA > 2♣ > 2♦": [["tegen1", "raptor", "raptor"]], "(1♠) > 1SA > 2♣ > 2♦ > pas": [["tegen1", "raptor", "raptor"]], "(1♠) > 1SA > 2♥": [["tegen1", "raptor", "raptor"]], "(1♠) > 1SA > 2♣": [["tegen1", "raptor", "raptor"]], "(1SA sterk) > 2♣ > 2♥": [["tegenbijz", "landy", "landy"]], "(1SA sterk) > 2♣ > 2♠": [["tegenbijz", "landy", "landy"]], "(1SA sterk) > 2♣ > 2♦": [["tegenbijz", "landy", "landy"]], "(1SA sterk) > 2♣ > 3♥": [["tegenbijz", "landy", "landy"]], "(1SA sterk) > 2♣ > 3♠": [["tegenbijz", "landy", "landy"]], "(1SA sterk) > 2♣ > 2♦ > 2♥": [["tegenbijz", "landy", "landy"]], "(1SA sterk) > 2♣ > 2♦ > 2♠": [["tegenbijz", "landy", "landy"]], "(1SA sterk) > 2♣ > 2♥ > pas": [["tegenbijz", "landy", "landy"]], "(1SA sterk) > 2♣ > 2♦ > 2♥ > pas": [["tegenbijz", "landy", "landy"]], "(1SA sterk) > 2♣ > 2♠ > pas": [["tegenbijz", "landy", "landy"]], "(1SA sterk) > 2♣ > 2♦ > 2♠ > pas": [["tegenbijz", "landy", "landy"]], "(1SA sterk) > 2♦ > 2♥": [["tegenbijz", "landy", "landy"]], "(1SA sterk) > 2♦ > 2♠": [["tegenbijz", "landy", "landy"]], "(1SA sterk) > 2♦ > 2SA": [["tegenbijz", "landy", "landy"]], "(1SA sterk) > 2♦ > 2♥ > pas": [["tegenbijz", "landy", "landy"]], "(1SA sterk) > 2♦ > 2♥ > 2♠": [["tegenbijz", "landy", "landy"]], "(1SA sterk) > 2♦ > 2♥ > 2♠ > pas": [["tegenbijz", "landy", "landy"]], "(1SA sterk) > 2♦ > 2♠ > pas": [["tegenbijz", "landy", "landy"]], "(1SA sterk) > 2♥ > pas": [["tegenbijz", "landy", "landy"]], "(1SA sterk) > 2♥ > 3♥": [["tegenbijz", "landy", "landy"]], "(1SA sterk) > 2♥ > 2SA": [["tegenbijz", "landy", "landy"]], "(1SA sterk) > 2♥ > 3♣": [["tegenbijz", "landy", "landy"]], "(1SA sterk) > 2♥ > 3♣ > pas": [["tegenbijz", "landy", "landy"]], "(1SA sterk) > 2♥ > 3♣ > 3♦": [["tegenbijz", "landy", "landy"]], "(1SA sterk) > 2♥ > 3♣ > 3♦ > pas": [["tegenbijz", "landy", "landy"]], "(1SA sterk) > 2♠ > pas": [["tegenbijz", "landy", "landy"]], "(1SA sterk) > 2♠ > 3♠": [["tegenbijz", "landy", "landy"]], "(1SA sterk) > 2♠ > 2SA": [["tegenbijz", "landy", "landy"]], "(1SA sterk) > 2♠ > 3♣": [["tegenbijz", "landy", "landy"]], "(1SA sterk) > 2♠ > 3♣ > pas": [["tegenbijz", "landy", "landy"]], "(1SA sterk) > 2♠ > 3♣ > 3♦": [["tegenbijz", "landy", "landy"]], "(1SA sterk) > 2♠ > 3♣ > 3♦ > pas": [["tegenbijz", "landy", "landy"]], "(1SA sterk) > 2SA > 3♣": [["tegenbijz", "landy", "landy"]], "(1SA sterk) > 2SA > 3♦": [["tegenbijz", "landy", "landy"]], "(1SA sterk) > 2SA > 3♣ > pas": [["tegenbijz", "landy", "landy"]], "(1SA sterk) > 2SA > 3♦ > pas": [["tegenbijz", "landy", "landy"]], "(2♦ zwak) > dbl > 2♥": [["tegenbijz", "zwak2", "zwak2"]], "(2♦ zwak) > dbl > 2♠": [["tegenbijz", "zwak2", "zwak2"]], "(2♦ zwak) > dbl > 2SA": [["tegenbijz", "zwak2", "zwak2"]], "(2♦ zwak) > dbl > 3♣": [["tegenbijz", "zwak2", "zwak2"]], "(2♦ zwak) > dbl > 3♥": [["tegenbijz", "zwak2", "zwak2"]], "(2♦ zwak) > dbl > 3♠": [["tegenbijz", "zwak2", "zwak2"]], "(2♦ zwak) > dbl > 3SA": [["tegenbijz", "zwak2", "zwak2"]], "(2♦ zwak) > dbl > 2♥ > pas": [["tegenbijz", "zwak2", "zwak2"]], "(2♦ zwak) > dbl > 2♠ > pas": [["tegenbijz", "zwak2", "zwak2"]], "(2♦ zwak) > dbl > 3SA > pas": [["tegenbijz", "zwak2", "zwak2"]], "(2♦ zwak) > dbl > 2SA > 3♣": [["tegenbijz", "zwak2", "zwak2"]], "(2♦ zwak) > dbl > 2SA > 3♣ > pas": [["tegenbijz", "zwak2", "zwak2"]], "(2♦ zwak) > dbl > 2SA > 3♣ > 3SA": [["tegenbijz", "zwak2", "zwak2"]], "(2♦ zwak) > dbl > 2SA > 3♣ > 3SA > pas": [["tegenbijz", "zwak2", "zwak2"]], "(2♦ zwak) > 2♥ > pas": [["tegenbijz", "zwak2", "zwak2"]], "(2♦ zwak) > 2♥ > 2SA": [["tegenbijz", "zwak2", "zwak2"]], "(2♦ zwak) > 2♥ > 3SA": [["tegenbijz", "zwak2", "zwak2"]], "(2♦ zwak) > 2♥ > 3SA > pas": [["tegenbijz", "zwak2", "zwak2"]], "(2♦ zwak) > 2♠ > pas": [["tegenbijz", "zwak2", "zwak2"]], "(2♦ zwak) > 2♠ > 2SA": [["tegenbijz", "zwak2", "zwak2"]], "(2♦ zwak) > 2♠ > 3SA": [["tegenbijz", "zwak2", "zwak2"]], "(2♦ zwak) > 2♠ > 3SA > pas": [["tegenbijz", "zwak2", "zwak2"]], "(2♥) > dbl > 2♠": [["tegenbijz", "zwak2", "zwak2"]], "(2♥) > dbl > 2SA": [["tegenbijz", "zwak2", "zwak2"]], "(2♥) > dbl > 3♣": [["tegenbijz", "zwak2", "zwak2"]], "(2♥) > dbl > 3♦": [["tegenbijz", "zwak2", "zwak2"]], "(2♥) > dbl > 3♠": [["tegenbijz", "zwak2", "zwak2"]], "(2♥) > dbl > 3SA": [["tegenbijz", "zwak2", "zwak2"]], "(2♥) > dbl > 2♠ > pas": [["tegenbijz", "zwak2", "zwak2"]], "(2♥) > dbl > 3SA > pas": [["tegenbijz", "zwak2", "zwak2"]], "(2♥) > dbl > 2SA > 3♣": [["tegenbijz", "zwak2", "zwak2"]], "(2♥) > dbl > 2SA > 3♣ > pas": [["tegenbijz", "zwak2", "zwak2"]], "(2♥) > dbl > 2SA > 3♣ > 3♦": [["tegenbijz", "zwak2", "zwak2"]], "(2♥) > dbl > 2SA > 3♣ > 3SA": [["tegenbijz", "zwak2", "zwak2"]], "(2♥) > dbl > 2SA > 3♣ > 3♦ > pas": [["tegenbijz", "zwak2", "zwak2"]], "(2♥) > dbl > 2SA > 3♣ > 3SA > pas": [["tegenbijz", "zwak2", "zwak2"]], "(2♥) > 2♠ > pas": [["tegenbijz", "zwak2", "zwak2"]], "(2♥) > 2♠ > 2SA": [["tegenbijz", "zwak2", "zwak2"]], "(2♥) > 2♠ > 3SA": [["tegenbijz", "zwak2", "zwak2"]], "(2♥) > 2♠ > 3SA > pas": [["tegenbijz", "zwak2", "zwak2"]], "(2♠) > dbl > 2SA": [["tegenbijz", "zwak2", "zwak2"]], "(2♠) > dbl > 3♣": [["tegenbijz", "zwak2", "zwak2"]], "(2♠) > dbl > 3♦": [["tegenbijz", "zwak2", "zwak2"]], "(2♠) > dbl > 3♥": [["tegenbijz", "zwak2", "zwak2"]], "(2♠) > dbl > 3SA": [["tegenbijz", "zwak2", "zwak2"]], "(2♠) > dbl > 3SA > pas": [["tegenbijz", "zwak2", "zwak2"]], "(2♠) > dbl > 2SA > 3♣": [["tegenbijz", "zwak2", "zwak2"]], "(2♠) > dbl > 2SA > 3♣ > pas": [["tegenbijz", "zwak2", "zwak2"]], "(2♠) > dbl > 2SA > 3♣ > 3♦": [["tegenbijz", "zwak2", "zwak2"]], "(2♠) > dbl > 2SA > 3♣ > 3♥": [["tegenbijz", "zwak2", "zwak2"]], "(2♠) > dbl > 2SA > 3♣ > 3SA": [["tegenbijz", "zwak2", "zwak2"]], "(2♠) > dbl > 2SA > 3♣ > 3♦ > pas": [["tegenbijz", "zwak2", "zwak2"]], "(2♠) > dbl > 2SA > 3♣ > 3♥ > pas": [["tegenbijz", "zwak2", "zwak2"]], "(2♠) > dbl > 2SA > 3♣ > 3SA > pas": [["tegenbijz", "zwak2", "zwak2"]]},stop=["c:inverted", "c:relay", "t:hoog/na1s", "t:hoog/relay", "t:laag/inverted", "t:laag/invertedna", "t:sa/tweehoog"];
// Het bod van het biedboek met de uitleg, of null als er geen eenduidige afspraak is. Zelfde stappen als bod() in partij.py
const bod=(na,h,kw)=>{if(!na){const b=openen(h,kw);return b?[b,b==='2SA'&&h.p===19?'19 pt., evenwichtig, zonder 4 krt. ♦ en zonder 5 krt. hoog: 2SA.':owhy(b,kw)(h)]:null}
 const e=Q[na];if(!e||!waar(e[0](h))||waar(openhand(na,h)))return null;let g=null;
 for(const r of e[1])if(waar(r[1](h))){if(g&&g[0]!==r[0])return null;g=g||r}
 if(!g)return null;const w=typeof g[2]==='function'?g[2](h):g[2];return[g[0],e[2]?w+' '+e[2](h).replaceAll('Neem aan: na','Na'):w]};
const R=[];for(let s=0;s<4;s++)for(const k of RK)R.push([s,k]);
const schud=c=>{for(let i=c.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[c[i],c[j]]=[c[j],c[i]]}return c};
const hand=c=>{const h=[[],[],[],[]];for(const[s,k]of c)h[s].push(k);return new Hd(h.map(x=>x.sort((a,b)=>RK.indexOf(a)-RK.indexOf(b)).join('')))};
// start: de opening van de tegenpartij, of niets als wij openen. mag(na): zolang dit waar is, gaat het uitbieden door. Geeft het hele biedverloop, of null. Met half mag het ook stoppen waar geen afspraak meer is
const lijn=(H,kw,mag,half,start='')=>{let na=start;for(let i=0;i<14;i++){const r=bod(na,H[i%2],kw);if(!r)return half&&na!==start?na:null;if(na===start&&r[0]==='pas')return null;na=(na?na+' > ':'')+r[0];if(!mag(na))return null;if(r[0]==='pas')return na}return null};
// Deelt tot het biedboek een spel helemaal kan uitbieden en goed(biedverloop) klopt; na ms milliseconden null.
// Z: openingen van de tegenpartij om uit te kiezen ('' is: wij openen). Per keer staat er een vast, zodat zeldzame openingen ook aan bod komen
const deel=(mag,goed,half=false,ms=4000,Z=[''])=>{const t=Date.now();let n=0,z=schud([...Z])[0],tz=t;do{if(Date.now()-tz>700){z=schud([...Z])[0];tz=Date.now()}for(let j=0;j<200;j++){n++;const c=schud([...R]),H=[hand(c.slice(0,13)),hand(c.slice(13,26))],kw=Math.random()<.4?1:0,l=lijn(H,kw,mag,half,z);if(!l||!goed(l))continue;
 const r=c.slice(26);for(let i=0;i<(z?300:60);i++){const T=[hand(r.slice(0,13)),hand(r.slice(13))];if(z?waar(OPENT[z](T[0]))&&waar(zstil(T[1],z)):T.every(x=>waar(stil(x)))){const jij=Math.random()<.5?1:0;
   // hun openaar zit rechts van wie van ons als eerste biedt
   if(z&&!jij)T.reverse();return{kw,jij,l,z,h:[H[jij].h,T[0].h,H[1-jij].h,T[1].h],n}}schud(r)}}}while(Date.now()-t<ms);return null};
return{bod,deel,merk,plek,stop,als,Z:Object.keys(OPENT),hand:h=>new Hd(h)}})();
