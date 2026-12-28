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
const f99=(h_)=>((5<=h_.p && h_.p<=9) && (max(h_.S,h_.H)<5) && (max(h_.l)<6));
const f100=(h_)=>(waar(true) && (max(h_.l)>=6) && (h_.p>=8));
const f101=(h_)=>((h_.p<=11) && (som((()=>{const u=[];for(const x_ of h_.l)u.push((x_>=5));return u})())<=1) && ((h_.p<=9) || f100(h_)));
const f102=(h_)=>((h_.p<=4) && (max(h_.S,h_.H)<5) && (max(h_.D,h_.C)<6));
const f103=(h_)=>((h_.p>=5) && (max(h_.S,h_.H)<5) && (max(h_.D,h_.C)<6));
const f104=(h_)=>((h_.H>=5) && (h_.S<4) && !waar(f100(h_)));
const f105=(h_)=>((h_.S>=5) && (h_.H<4) && !waar(f100(h_)));
const f106=(h_)=>((h_.p<=4) && (max(h_.D,h_.C)>=6) && f3(h_));
const f107=(h_)=>((gelijk(h_.S,5)) && (gelijk(h_.H,4)) && (h_.p>=5));
const f108=(h_,s_="♦")=>((gelijk(h_.n(s_),6)) && (h_.p>=8) && alle((()=>{const u=[];for(const x_ of "♠♥")if((!gelijk(x_,s_)))u.push((h_.n(x_)<4));return u})()));
const f109=(h_,s_="♥")=>((gelijk(h_.n(s_),6)) && (h_.p>=8) && alle((()=>{const u=[];for(const x_ of "♠♥")if((!gelijk(x_,s_)))u.push((h_.n(x_)<4));return u})()));
const f110=(h_,s_="♠")=>((gelijk(h_.n(s_),6)) && (h_.p>=8) && alle((()=>{const u=[];for(const x_ of "♠♥")if((!gelijk(x_,s_)))u.push((h_.n(x_)<4));return u})()));
const f111=(h_)=>((gelijk(h_.C,6)) && f3(h_) && (h_.D<5));
const f112=(h_,e_=[f101,[["pas",f102,"0-4 pt. zonder lange kleur: passen."],["3♣",f103,"5-9 pt. zonder 5 krt. hoog: via 3♣. Direct 3SA zou 5 krt. ♠ en 4 krt. ♥ tonen."],["3♦",f104,"5+ krt. ♥: Jacoby op 3-niveau, met elke kracht."],["3♥",f105,"5+ krt. ♠: Jacoby op 3-niveau, met elke kracht."],["3♠",f106,"Zwak met een lange lage kleur: partner biedt 4♣, jij past of corrigeert naar 4♦."],["3SA",f107,"Precies 5 krt. ♠ en 4 krt. ♥ met 5-9 pt."],["4♣",f108,"6 krt. ♦ en 8+ pt.: sleminteresse. Met 4♣ laat je openaar ♦ zien."],["4♦",f109,"6 krt. ♥ en 8+ pt.: sleminteresse. Met 4♦ laat je openaar ♥ zien."],["4♥",f110,"6 krt. ♠ en 8+ pt.: sleminteresse. Met 4♥ laat je openaar ♠ zien."]]])=>(op(e_,0)(h_) || (f111(h_) && (5<=h_.p && h_.p<=9)));
const f113=(h_)=>(f111(h_) && (5<=h_.p && h_.p<=9));
const f114=(h_)=>plus("6 krt. ♣: via 3♠. ",((h_.p>=8)?"Na 4♣ laat je met 4♥ je sleminteresse zien.":"Na 4♣ van openaar pas je."));
const f115=(h_)=>(h_.C>=6);
const f116=(h_)=>(h_.D>=6);
const f117=(h_,e_=[f106,[["pas",f115,"♣ is je lange kleur: passen."],["4♦",f116,"♦ is je lange kleur: corrigeren."]]])=>(op(e_,0)(h_) || (f111(h_) && (5<=h_.p && h_.p<=9)));
const f118=(h_)=>((h_.C>=6) && (h_.p<=7));
const f119=(h_)=>(f111(h_) && (h_.p>=8));
const f120=(h_)=>((gelijk(h_.H,4)) && (gelijk(h_.p,22)));
const f121=(h_)=>!((gelijk(h_.H,4)) && (gelijk(h_.p,22)));
const f122=(h_)=>((h_.p<=18) && (max(h_.l)<=7));
const f123=(h_)=>((4<=h_.H && h_.H<=5) && (h_.S<4) && (h_.p>=6) && !((h_.p>=12) && (h_.n("♦")>=5)));
const f124=(h_)=>plus("4+ krt. ♥ en 6+ pt.",(((gelijk("♣","♣")) && (h_.D>h_.H))?" Je ♦ zijn langer, maar onder 12 pt. gaat de hoge kleur voor (Walsh).":plus(plus(" Een hoge kleur gaat voor steun in ","♣")," of SA.")));
const f125=(h_)=>((4<=h_.S && h_.S<=5) && (h_.H<4) && (h_.p>=6) && !((h_.p>=12) && (h_.n("♦")>=5)));
const f126=(h_)=>plus("4+ krt. ♠ en 6+ pt.",(((gelijk("♣","♣")) && (h_.D>h_.S))?" Je ♦ zijn langer, maar onder 12 pt. gaat de hoge kleur voor (Walsh).":plus(plus(" Een hoge kleur gaat voor steun in ","♣")," of SA.")));
const f127=(h_)=>((h_.H>=6) && (h_.S<4) && (6<=h_.p && h_.p<=11));
const f128=(h_)=>((h_.S>=6) && (h_.H<4) && (6<=h_.p && h_.p<=11));
const f129=(h_)=>(f3(h_) && (6<=h_.p && h_.p<=10) && (4<=h_.D && h_.D<=5) && (h_.C<4));
const f130=(h_)=>((h_.p>=12) && (h_.D>=5) && (gelijk(max(h_.S,h_.H),4)) && (min(h_.S,h_.H)<4));
const f131=(h_)=>((h_.p>=16) && f3(h_));
const f132=(h_)=>((h_.D>=6) && f3(h_) && (6<=h_.p && h_.p<=11));
const f133=(h_)=>(f3(h_) && (h_.C>=4) && (6<=h_.p && h_.p<=10));
const f134=(h_)=>(f3(h_) && (h_.D<4) && (h_.C>=5) && (11<=h_.p && h_.p<=12));
const f135=(h_)=>(f3(h_) && (h_.C>=5) && (h_.p<=5));
const f136=(h_)=>(f3(h_) && h_.bal && (h_.C<=4) && (h_.D<=4) && (gelijk(h_.p,12)));
const f137=(h_)=>(f3(h_) && h_.bal && (h_.C<=4) && (h_.D<=4) && (13<=h_.p && h_.p<=15));
const f138=(h_)=>((4<=h_.H && h_.H<=5) && (h_.S<4) && (h_.p>=6) && !((h_.p>=12) && (h_.n("♣")>=5)));
const f139=(h_)=>plus("4+ krt. ♥ en 6+ pt.",(((gelijk("♦","♣")) && (h_.D>h_.H))?" Je ♦ zijn langer, maar onder 12 pt. gaat de hoge kleur voor (Walsh).":plus(plus(" Een hoge kleur gaat voor steun in ","♦")," of SA.")));
const f140=(h_)=>((4<=h_.S && h_.S<=5) && (h_.H<4) && (h_.p>=6) && !((h_.p>=12) && (h_.n("♣")>=5)));
const f141=(h_)=>plus("4+ krt. ♠ en 6+ pt.",(((gelijk("♦","♣")) && (h_.D>h_.S))?" Je ♦ zijn langer, maar onder 12 pt. gaat de hoge kleur voor (Walsh).":plus(plus(" Een hoge kleur gaat voor steun in ","♦")," of SA.")));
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
const f152=(h_)=>(h_.bal && (h_.p<=13) && h_.st("♥") && h_.st("♠"));
const f153=(h_)=>(h_.st("♦") && (h_.nost("♥") || h_.nost("♠")) && (min(h_.l)>=2));
const f154=(h_)=>(h_.st("♥") && alle((()=>{const u=[];for(const y_ of "♦♠")u.push(h_.nost(y_));return u})()) && (min(h_.l)>=2) && (h_.p<=15));
const f155=(h_)=>(h_.st("♠") && alle((()=>{const u=[];for(const y_ of "♦♥")u.push(h_.nost(y_));return u})()) && (min(h_.l)>=2) && (h_.p<=15));
const f156=(h_,s_)=>((h_.n(s_)<=1) && (14<=h_.p && h_.p<=15));
const f157=(h_,s_="♦")=>f156(h_,s_);
const f158=(h_,s_="♥")=>f156(h_,s_);
const f159=(h_,s_="♠")=>f156(h_,s_);
const f160=(h_)=>((h_.p>=12) && (max(h_.S,h_.H)<=4) && (h_.D>=4) && (h_.D>h_.C) && !waar(f41(h_)));
const f161=(h_)=>(f160(h_) && (h_.p<=15));
const f162=(h_)=>(h_.st("♥") && h_.nost("♠") && (min(h_.l)>=2) && (h_.C<4));
const f163=(h_)=>(h_.st("♠") && h_.nost("♥") && (min(h_.l)>=2) && (h_.C<4));
const f164=(h_,s_="♥")=>(f156(h_,s_) && (h_.C<4));
const f165=(h_,s_="♠")=>(f156(h_,s_) && (h_.C<4));
const f166=(h_)=>(max(h_.l)<=7);
const f167=(h_,M_="♥")=>((h_.n(M_)>=3) && (6<=h_.p && h_.p<=10));
const f168=(h_,M_="♥")=>((h_.n(M_)>=4) && (h_.p<=5));
const f169=(h_,M_="♥")=>((h_.n(M_)>=3) && (13<=h_.p && h_.p<=15));
const f170=(h_,M_="♥")=>((h_.n(M_)>=4) && (11<=h_.p && h_.p<=12));
const f171=(h_)=>((h_.n("♣")>=4) && (h_.n("♦")<4) && (((gelijk(h_.n("♠"),4)) && (h_.n("♥")<3) && (11<=h_.p && h_.p<=17)) || ((gelijk(h_.n("♥"),3)) && (11<=h_.p && h_.p<=12) && (h_.n("♠")<4)) || ((h_.n("♥")>=3) && (16<=h_.p && h_.p<=19) && (h_.n("♠")<4)) || ((h_.n("♣")>=6) && (12<=h_.p && h_.p<=17) && (h_.n("♥")<3) && (h_.n("♠")<4))));
const f172=(h_)=>{if((h_.n("♥")>=3)){return ["Fit in ","♥"," met ",((h_.p<=12)?plus(plus(plus("11-12 pt.: eerst 2","♣"),", later 3"),"♥"):plus(plus(plus("16-19 pt.: eerst 2","♣"),", later 4"),"♥")),"."].join('');}if((gelijk(h_.n("♠"),4))){return ["4 krt. ","♣"," en 4 krt. ","♠"," met 11+ pt.: relay, op zoek naar een fit in ","♠","."].join('');}return ["6+ krt. ","♣"," en 12+ pt.: eerst 2","♣",", later herhaal je de kleur."].join('');};
const f173=(h_)=>((h_.n("♦")>=4) && (h_.n("♣")<4) && (((gelijk(h_.n("♠"),4)) && (h_.n("♥")<3) && (11<=h_.p && h_.p<=17)) || ((gelijk(h_.n("♥"),3)) && (11<=h_.p && h_.p<=12) && (h_.n("♠")<4)) || ((h_.n("♥")>=3) && (16<=h_.p && h_.p<=19) && (h_.n("♠")<4)) || ((h_.n("♦")>=6) && (12<=h_.p && h_.p<=17) && (h_.n("♥")<3) && (h_.n("♠")<4))));
const f174=(h_)=>{if((h_.n("♥")>=3)){return ["Fit in ","♥"," met ",((h_.p<=12)?plus(plus(plus("11-12 pt.: eerst 2","♦"),", later 3"),"♥"):plus(plus(plus("16-19 pt.: eerst 2","♦"),", later 4"),"♥")),"."].join('');}if((gelijk(h_.n("♠"),4))){return ["4 krt. ","♦"," en 4 krt. ","♠"," met 11+ pt.: relay, op zoek naar een fit in ","♠","."].join('');}return ["6+ krt. ","♦"," en 12+ pt.: eerst 2","♦",", later herhaal je de kleur."].join('');};
const f175=(h_,M_="♥",o_="♠")=>((h_.n(M_)<3) && (h_.n(o_)<4) && (11<=h_.p && h_.p<=12) && h_.bal);
const f176=(h_,M_="♥",o_="♠")=>((h_.n(M_)<3) && (h_.n(o_)<4) && (13<=h_.p && h_.p<=15) && h_.bal);
const f177=(h_,M_="♥",o_="♠",m_="♣")=>((h_.n(M_)<3) && (h_.n(o_)<4) && (h_.n(m_)>=6) && (8<=h_.p && h_.p<=11));
const f178=(h_,M_="♥",o_="♠",m_="♦")=>((h_.n(M_)<3) && (h_.n(o_)<4) && (h_.n(m_)>=6) && (8<=h_.p && h_.p<=11));
const f179=(h_)=>((h_.H<3) && (h_.S>=4) && (6<=h_.p && h_.p<=9));
const f180=(h_)=>((h_.H<3) && (h_.S>=5) && ((waar(true)?10:11)<=h_.p && h_.p<=15) && (max(h_.D,h_.C)<5));
const f181=(h_)=>((h_.H<3) && (h_.S<4) && (max(h_.D,h_.C)<6) && (6<=h_.p && h_.p<=10));
const f182=(h_,M_="♠")=>((h_.n(M_)>=3) && (6<=h_.p && h_.p<=10));
const f183=(h_,M_="♠")=>((h_.n(M_)>=4) && (h_.p<=5));
const f184=(h_,M_="♠")=>((h_.n(M_)>=3) && (13<=h_.p && h_.p<=15));
const f185=(h_,M_="♠")=>((h_.n(M_)>=4) && (11<=h_.p && h_.p<=12));
const f186=(h_)=>((h_.n("♣")>=4) && (h_.n("♦")<4) && (((gelijk(h_.n("♥"),4)) && (h_.n("♠")<3) && (11<=h_.p && h_.p<=17)) || ((gelijk(h_.n("♠"),3)) && (11<=h_.p && h_.p<=12) && (h_.n("♥")<4)) || ((h_.n("♠")>=3) && (16<=h_.p && h_.p<=19) && (h_.n("♥")<4)) || ((h_.n("♣")>=6) && (12<=h_.p && h_.p<=17) && (h_.n("♠")<3) && (h_.n("♥")<4))));
const f187=(h_)=>{if((h_.n("♠")>=3)){return ["Fit in ","♠"," met ",((h_.p<=12)?plus(plus(plus("11-12 pt.: eerst 2","♣"),", later 3"),"♠"):plus(plus(plus("16-19 pt.: eerst 2","♣"),", later 4"),"♠")),"."].join('');}if((gelijk(h_.n("♥"),4))){return ["4 krt. ","♣"," en 4 krt. ","♥"," met 11+ pt.: relay, op zoek naar een fit in ","♥","."].join('');}return ["6+ krt. ","♣"," en 12+ pt.: eerst 2","♣",", later herhaal je de kleur."].join('');};
const f188=(h_)=>((h_.n("♦")>=4) && (h_.n("♣")<4) && (((gelijk(h_.n("♥"),4)) && (h_.n("♠")<3) && (11<=h_.p && h_.p<=17)) || ((gelijk(h_.n("♠"),3)) && (11<=h_.p && h_.p<=12) && (h_.n("♥")<4)) || ((h_.n("♠")>=3) && (16<=h_.p && h_.p<=19) && (h_.n("♥")<4)) || ((h_.n("♦")>=6) && (12<=h_.p && h_.p<=17) && (h_.n("♠")<3) && (h_.n("♥")<4))));
const f189=(h_)=>{if((h_.n("♠")>=3)){return ["Fit in ","♠"," met ",((h_.p<=12)?plus(plus(plus("11-12 pt.: eerst 2","♦"),", later 3"),"♠"):plus(plus(plus("16-19 pt.: eerst 2","♦"),", later 4"),"♠")),"."].join('');}if((gelijk(h_.n("♥"),4))){return ["4 krt. ","♦"," en 4 krt. ","♥"," met 11+ pt.: relay, op zoek naar een fit in ","♥","."].join('');}return ["6+ krt. ","♦"," en 12+ pt.: eerst 2","♦",", later herhaal je de kleur."].join('');};
const f190=(h_,M_="♠",o_="♥")=>((h_.n(M_)<3) && (h_.n(o_)<4) && (11<=h_.p && h_.p<=12) && h_.bal);
const f191=(h_,M_="♠",o_="♥")=>((h_.n(M_)<3) && (h_.n(o_)<4) && (13<=h_.p && h_.p<=15) && h_.bal);
const f192=(h_,M_="♠",o_="♥",m_="♣")=>((h_.n(M_)<3) && (h_.n(o_)<4) && (h_.n(m_)>=6) && (8<=h_.p && h_.p<=11));
const f193=(h_,M_="♠",o_="♥",m_="♦")=>((h_.n(M_)<3) && (h_.n(o_)<4) && (h_.n(m_)>=6) && (8<=h_.p && h_.p<=11));
const f194=(h_)=>((h_.S<3) && (h_.H>=5) && (10<=h_.p && h_.p<=15) && (max(h_.D,h_.C)<5));
const f195=(h_)=>((h_.S<3) && (h_.H<=5) && (max(h_.D,h_.C)<6) && (6<=h_.p && h_.p<=10));
const f196=(h_,M_="♥",o_="♠")=>((h_.n(M_)>=5) && (h_.n(o_)<5) && (h_.r20 || (h_.p>=12)) && (h_.p>=10) && !waar(f41(h_)) && !((h_.n(M_)>=6) && (h_.p<=11)));
const f197=(h_)=>plus(h_.p,som((()=>{const u=[];for(const x_ of h_.l)u.push(haal({[2]:1,[1]:2,[0]:3},x_,0));return u})()));
const f198=(h_,M_="♥")=>(waar(true)?f197(h_):plus(plus(h_.p,som((()=>{const u=[];for(const [i_,x_] of genummerd(h_.l))if((!gelijk(op("♠♥♦♣",i_),M_)))u.push(haal({[0]:3,[1]:2},x_,0));return u})())),max(0,(h_.n(M_)-5))));
const f199=(h_,hw_=f198)=>(11<=hw_(h_) && hw_(h_)<=(waar(true)?13:12));
const f200=(h_,w_)=>{var n_=(()=>{const u=[];for(const [k_,a_] of [[2,"een doubleton"],[1,"een singleton"],[0,"een renonce"]])u.push([som((()=>{const u=[];for(const x_ of h_.l)u.push((gelijk(x_,k_)));return u})()),a_]);return u})();var t_=lijst((()=>{const u=[];for(const [c_,a_] of n_)if(waar(c_))u.push(op({[1]:a_,[2]:plus(a_.replaceAll("een ","twee "),"s"),[3]:plus(a_.replaceAll("een ","drie "),"s")},c_));return u})()).join(" en ");return plus((waar(t_)?["Je telt ",h_.p," pt. plus ",(f197(h_)-h_.p)," voor ",t_,", dus ",f197(h_)," pt. "].join(''):["Je hebt geen doubleton, singleton of renonce, dus het blijft ",h_.p," pt. "].join('')),w_);};
const f201=(h_)=>f200(h_,["Met ",13," pt. is er geen manche in zicht: passen."].join(''));
const f202=(h_,hw_=f198)=>((waar(true)?plus(13,1):13)<=hw_(h_) && hw_(h_)<=14);
const f203=(h_,M_="♥")=>f200(h_,["Met 14 pt. bied je 3",M_,"."].join(''));
const f204=(k_)=>{var n_=min(3,len(k_));var t_=((len(k_)>=3)?uniek(k_.slice(undefined,3)):uniek(k_));if((n_>=3)){return (3-len(snij(t_,uniek("AHV"))));}if((gelijk(n_,2))){return (2-len(snij(t_,uniek("AH"))));}return ((zit(k_,["","A"]))?0:1);};
const f205=(h_,oth_=["♣","♦","♠"],M_="♥")=>(()=>{const u=[];for(const s_ of ((gelijk(M_,"♥"))?"♠♣♦":oth_))if(((h_.n(s_)>=3) && (f204(h_.k(s_))>=2)))u.push(s_);return u})();
const f206=(h_,l_)=>{var m_=max(plus((()=>{const u=[];for(const s_ of l_)u.push(h_.n(s_));return u})(),[0]));return (waar(true)?(()=>{const u=[];for(const s_ of l_)if((gelijk(h_.n(s_),m_)))u.push(s_);return u})().slice(undefined,1):l_);};
const f207=(h_,alle_=f205)=>f206(h_,alle_(h_));
const f208=(h_,hw_=f198,ts_=f207)=>((15<=hw_(h_) && hw_(h_)<=17) && !waar(ts_(h_)));
const f209=(h_)=>f200(h_,"Met 15-17 pt. en geen kleur waarin je hulp nodig hebt is het 2SA: de generieke trial.");
const f210=(h_,hw_=f198,ts_=f207,s_="♣")=>((15<=hw_(h_) && hw_(h_)<=17) && (gelijk(ts_(h_),[s_])));
const f211=(s_,M_="♠")=>((gelijk(s_,"♠"))?"2♠":plus("3",s_));
const f212=(h_,s_="♣",alle_=f205)=>f200(h_,((gelijk(len(alle_(h_)),1))?["Met 15-17 pt. en 2 of 3 verliezers in ",s_," vraag je daar om hulp."].join(''):plus(["Met 15-17 pt. vraag je om hulp. "].join(''),((gelijk(tel((()=>{const u=[];for(const x_ of alle_(h_))u.push(h_.n(x_));return u})(),h_.n(s_)),1))?["Dat kan in meer kleuren: neem je langste, ",s_,"."].join(''):["Dat kan in kleuren die even lang zijn: neem het laagste bod, ",f211(s_),"."].join('')))));
const f213=(h_,hw_=f198,ts_=f207,s_="♦")=>((15<=hw_(h_) && hw_(h_)<=17) && (gelijk(ts_(h_),[s_])));
const f214=(h_,s_="♦",alle_=f205)=>f200(h_,((gelijk(len(alle_(h_)),1))?["Met 15-17 pt. en 2 of 3 verliezers in ",s_," vraag je daar om hulp."].join(''):plus(["Met 15-17 pt. vraag je om hulp. "].join(''),((gelijk(tel((()=>{const u=[];for(const x_ of alle_(h_))u.push(h_.n(x_));return u})(),h_.n(s_)),1))?["Dat kan in meer kleuren: neem je langste, ",s_,"."].join(''):["Dat kan in kleuren die even lang zijn: neem het laagste bod, ",f211(s_),"."].join('')))));
const f215=(h_,hw_=f198,ts_=f207,s_="♠")=>((15<=hw_(h_) && hw_(h_)<=17) && (gelijk(ts_(h_),[s_])));
const f216=(h_,s_="♠",alle_=f205)=>f200(h_,((gelijk(len(alle_(h_)),1))?["Met 15-17 pt. en 2 of 3 verliezers in ",s_," vraag je daar om hulp."].join(''):plus(["Met 15-17 pt. vraag je om hulp. "].join(''),((gelijk(tel((()=>{const u=[];for(const x_ of alle_(h_))u.push(h_.n(x_));return u})(),h_.n(s_)),1))?["Dat kan in meer kleuren: neem je langste, ",s_,"."].join(''):["Dat kan in kleuren die even lang zijn: neem het laagste bod, ",f211(s_),"."].join('')))));
const f217=(h_)=>(f197(h_)>=18);
const f218=(h_,M_="♥")=>f200(h_,["Vanaf 18 pt. bied je meteen 4",M_,"."].join(''));
const f219=(h_)=>(waar(true)?f197(h_):h_.p);
const f220=(h_)=>(f219(h_)<=8);
const f221=(h_)=>f200(h_,"6-8 pt. is een minimum: afzwaaien.");
const f222=(h_)=>(f219(h_)>=9);
const f223=(h_)=>f200(h_,"Vanaf 9 pt. heb je een maximum: de manche.");
const f224=(h_,s_="♣")=>(f204(h_.k(s_))<=1);
const f225=(h_,s_="♣")=>((gelijk(f204(h_.k(s_)),2)) && (f219(h_)>=9));
const f226=(h_,s_="♣")=>f200(h_,["Twee verliezers in ",s_,", maar vanaf 9 pt. heb je een maximum: toch de manche."].join(''));
const f227=(h_,s_="♣")=>((gelijk(f204(h_.k(s_)),2)) && (f219(h_)<=8));
const f228=(h_,s_="♣")=>f200(h_,["Twee verliezers in ",s_," en 6-8 pt. is een minimum: niet verder."].join(''));
const f229=(h_,s_="♦")=>(f204(h_.k(s_))<=1);
const f230=(h_,s_="♦")=>((gelijk(f204(h_.k(s_)),2)) && (f219(h_)>=9));
const f231=(h_,s_="♦")=>f200(h_,["Twee verliezers in ",s_,", maar vanaf 9 pt. heb je een maximum: toch de manche."].join(''));
const f232=(h_,s_="♦")=>((gelijk(f204(h_.k(s_)),2)) && (f219(h_)<=8));
const f233=(h_,s_="♦")=>f200(h_,["Twee verliezers in ",s_," en 6-8 pt. is een minimum: niet verder."].join(''));
const f234=(h_,s_="♠")=>(f204(h_.k(s_))<=1);
const f235=(h_,s_="♠")=>((gelijk(f204(h_.k(s_)),2)) && (f219(h_)>=9));
const f236=(h_,s_="♠")=>f200(h_,["Twee verliezers in ",s_,", maar vanaf 9 pt. heb je een maximum: toch de manche."].join(''));
const f237=(h_,s_="♠")=>((gelijk(f204(h_.k(s_)),2)) && (f219(h_)<=8));
const f238=(h_,s_="♠")=>f200(h_,["Twee verliezers in ",s_," en 6-8 pt. is een minimum: niet verder."].join(''));
const f239=(h_,M_="♠",o_="♥")=>((h_.n(M_)>=5) && (h_.n(o_)<5) && (h_.r20 || (h_.p>=12)) && (h_.p>=10) && !waar(f41(h_)) && !((h_.n(M_)>=6) && (h_.p<=11)));
const f240=(h_,M_="♠")=>(waar(true)?f197(h_):plus(plus(h_.p,som((()=>{const u=[];for(const [i_,x_] of genummerd(h_.l))if((!gelijk(op("♠♥♦♣",i_),M_)))u.push(haal({[0]:3,[1]:2},x_,0));return u})())),max(0,(h_.n(M_)-5))));
const f241=(h_,hw_=f240)=>(11<=hw_(h_) && hw_(h_)<=(waar(true)?13:12));
const f242=(h_,hw_=f240)=>((waar(true)?plus(13,1):13)<=hw_(h_) && hw_(h_)<=14);
const f243=(h_,M_="♠")=>f200(h_,["Met 14 pt. bied je 3",M_,"."].join(''));
const f244=(h_,oth_=["♣","♦","♥"],M_="♠")=>(()=>{const u=[];for(const s_ of ((gelijk(M_,"♥"))?"♠♣♦":oth_))if(((h_.n(s_)>=3) && (f204(h_.k(s_))>=2)))u.push(s_);return u})();
const f245=(h_,alle_=f244)=>f206(h_,alle_(h_));
const f246=(h_,hw_=f240,ts_=f245)=>((15<=hw_(h_) && hw_(h_)<=17) && !waar(ts_(h_)));
const f247=(h_,hw_=f240,ts_=f245,s_="♣")=>((15<=hw_(h_) && hw_(h_)<=17) && (gelijk(ts_(h_),[s_])));
const f248=(h_,s_="♣",alle_=f244)=>f200(h_,((gelijk(len(alle_(h_)),1))?["Met 15-17 pt. en 2 of 3 verliezers in ",s_," vraag je daar om hulp."].join(''):plus(["Met 15-17 pt. vraag je om hulp. "].join(''),((gelijk(tel((()=>{const u=[];for(const x_ of alle_(h_))u.push(h_.n(x_));return u})(),h_.n(s_)),1))?["Dat kan in meer kleuren: neem je langste, ",s_,"."].join(''):["Dat kan in kleuren die even lang zijn: neem het laagste bod, ",f211(s_),"."].join('')))));
const f249=(h_,hw_=f240,ts_=f245,s_="♦")=>((15<=hw_(h_) && hw_(h_)<=17) && (gelijk(ts_(h_),[s_])));
const f250=(h_,s_="♦",alle_=f244)=>f200(h_,((gelijk(len(alle_(h_)),1))?["Met 15-17 pt. en 2 of 3 verliezers in ",s_," vraag je daar om hulp."].join(''):plus(["Met 15-17 pt. vraag je om hulp. "].join(''),((gelijk(tel((()=>{const u=[];for(const x_ of alle_(h_))u.push(h_.n(x_));return u})(),h_.n(s_)),1))?["Dat kan in meer kleuren: neem je langste, ",s_,"."].join(''):["Dat kan in kleuren die even lang zijn: neem het laagste bod, ",f211(s_),"."].join('')))));
const f251=(h_,hw_=f240,ts_=f245,s_="♥")=>((15<=hw_(h_) && hw_(h_)<=17) && (gelijk(ts_(h_),[s_])));
const f252=(h_,s_="♥",alle_=f244)=>f200(h_,((gelijk(len(alle_(h_)),1))?["Met 15-17 pt. en 2 of 3 verliezers in ",s_," vraag je daar om hulp."].join(''):plus(["Met 15-17 pt. vraag je om hulp. "].join(''),((gelijk(tel((()=>{const u=[];for(const x_ of alle_(h_))u.push(h_.n(x_));return u})(),h_.n(s_)),1))?["Dat kan in meer kleuren: neem je langste, ",s_,"."].join(''):["Dat kan in kleuren die even lang zijn: neem het laagste bod, ",f211(s_),"."].join('')))));
const f253=(h_,M_="♠")=>f200(h_,["Vanaf 18 pt. bied je meteen 4",M_,"."].join(''));
const f254=(h_,s_="♥")=>(f204(h_.k(s_))<=1);
const f255=(h_,s_="♥")=>((gelijk(f204(h_.k(s_)),2)) && (f219(h_)>=9));
const f256=(h_,s_="♥")=>f200(h_,["Twee verliezers in ",s_,", maar vanaf 9 pt. heb je een maximum: toch de manche."].join(''));
const f257=(h_,s_="♥")=>((gelijk(f204(h_.k(s_)),2)) && (f219(h_)<=8));
const f258=(h_,s_="♥")=>f200(h_,["Twee verliezers in ",s_," en 6-8 pt. is een minimum: niet verder."].join(''));
const f259=(h_)=>true;
const f260=(h_)=>(6<=h_.p && h_.p<=10);
const f261=(h_,M_="♥",o_="♠")=>((h_.n(M_)>=5) && (h_.n(o_)<4) && (max(h_.D,h_.C)<=5) && (max(h_.l)<=6));
const f262=(h_,rp_=f261)=>rp_(h_);
const f263=(h_,f_=f260,pre_=f262)=>(pre_(h_) && f_(h_));
const f264=(h_)=>(11<=h_.p && h_.p<=12);
const f265=(h_,f_=f264,pre_=f262)=>(pre_(h_) && f_(h_));
const f266=(h_)=>(13<=h_.p && h_.p<=17);
const f267=(h_,f_=f266,pre_=f262)=>(pre_(h_) && f_(h_));
const f268=(h_,M_="♥",o_="♠")=>((gelijk(h_.n(M_),4)) && (h_.n(o_)<((gelijk(M_,"♥"))?5:4)) && (6<=h_.p && h_.p<=10) && (max(h_.D,h_.C)<6));
const f269=(h_,rp_=f261)=>(rp_(h_) && (11<=h_.p && h_.p<=12));
const f270=(h_,M_="♥")=>((h_.n(M_)>=6) && (h_.p>=11));
const f271=(h_,M_="♥")=>((gelijk(h_.n(M_),5)) && (h_.p>=11) && (max(h_.D,h_.C)<5));
const f272=(h_,M_="♥")=>((gelijk(h_.n(M_),5)) && (h_.C>=5));
const f273=(h_,M_="♥")=>((gelijk(h_.n(M_),5)) && (h_.D>=5));
const f274=(h_,m_="♣",M_="♥")=>(h_.bal && (12<=h_.p && h_.p<=13) && (max(h_.S,h_.H)<=4) && (h_.n(M_)<4) && !((gelijk(M_,"♥")) && (gelijk(h_.S,4))) && ((gelijk(m_,"♣"))?((h_.C>=3) && (h_.C>=h_.D)):((h_.D>=4) && (h_.D>=h_.C))));
const f275=(h_,M_="♥")=>(gelijk(h_.n(M_),3));
const f276=(h_,M_="♥")=>(h_.n(M_)<3);
const f277=(h_,rp_=f261)=>(rp_(h_) && (13<=h_.p && h_.p<=17));
const f278=(h_,M_="♥")=>(h_.n(M_)>=6);
const f279=(h_,M_="♥")=>((gelijk(h_.n(M_),5)) && (max(h_.D,h_.C)<5));
const f280=(h_,m_="♣",M_="♥")=>(h_.bal && (18<=h_.p && h_.p<=19) && (max(h_.S,h_.H)<=4) && (h_.n(M_)<4) && !((gelijk(M_,"♥")) && (gelijk(h_.S,4))) && ((gelijk(m_,"♣"))?((h_.C>=3) && (h_.C>=h_.D)):((h_.D>=4) && (h_.D>=h_.C))));
const f281=(h_)=>(gelijk(h_.H,3));
const f282=(h_)=>(h_.H<3);
const f283=(h_,M_="♠",o_="♥")=>((h_.n(M_)>=5) && (h_.n(o_)<4) && (max(h_.D,h_.C)<=5) && (max(h_.l)<=6));
const f284=(h_,rp_=f283)=>rp_(h_);
const f285=(h_,f_=f260,pre_=f284)=>(pre_(h_) && f_(h_));
const f286=(h_,f_=f264,pre_=f284)=>(pre_(h_) && f_(h_));
const f287=(h_,f_=f266,pre_=f284)=>(pre_(h_) && f_(h_));
const f288=(h_,M_="♠",o_="♥")=>((gelijk(h_.n(M_),4)) && (h_.n(o_)<((gelijk(M_,"♥"))?5:4)) && (6<=h_.p && h_.p<=10) && (max(h_.D,h_.C)<6));
const f289=(h_,rp_=f283)=>(rp_(h_) && (11<=h_.p && h_.p<=12));
const f290=(h_,M_="♠")=>((h_.n(M_)>=6) && (h_.p>=11));
const f291=(h_,M_="♠")=>((gelijk(h_.n(M_),5)) && (h_.p>=11) && (max(h_.D,h_.C)<5));
const f292=(h_,M_="♠")=>((gelijk(h_.n(M_),5)) && (h_.C>=5));
const f293=(h_,M_="♠")=>((gelijk(h_.n(M_),5)) && (h_.D>=5));
const f294=(h_,m_="♣",M_="♠")=>(h_.bal && (12<=h_.p && h_.p<=13) && (max(h_.S,h_.H)<=4) && (h_.n(M_)<4) && !((gelijk(M_,"♥")) && (gelijk(h_.S,4))) && ((gelijk(m_,"♣"))?((h_.C>=3) && (h_.C>=h_.D)):((h_.D>=4) && (h_.D>=h_.C))));
const f295=(h_,M_="♠")=>(gelijk(h_.n(M_),3));
const f296=(h_,M_="♠")=>(h_.n(M_)<3);
const f297=(h_,rp_=f283)=>(rp_(h_) && (13<=h_.p && h_.p<=17));
const f298=(h_,M_="♠")=>(h_.n(M_)>=6);
const f299=(h_,M_="♠")=>((gelijk(h_.n(M_),5)) && (max(h_.D,h_.C)<5));
const f300=(h_,m_="♣",M_="♠")=>(h_.bal && (18<=h_.p && h_.p<=19) && (max(h_.S,h_.H)<=4) && (h_.n(M_)<4) && !((gelijk(M_,"♥")) && (gelijk(h_.S,4))) && ((gelijk(m_,"♣"))?((h_.C>=3) && (h_.C>=h_.D)):((h_.D>=4) && (h_.D>=h_.C))));
const f301=(h_)=>(gelijk(h_.S,3));
const f302=(h_)=>((h_.S<3) && (gelijk(h_.H,4)));
const f303=(h_)=>((h_.S<3) && (h_.H<4));
const f304=(h_,m_="♦",M_="♥")=>(h_.bal && (12<=h_.p && h_.p<=13) && (max(h_.S,h_.H)<=4) && (h_.n(M_)<4) && !((gelijk(M_,"♥")) && (gelijk(h_.S,4))) && ((gelijk(m_,"♣"))?((h_.C>=3) && (h_.C>=h_.D)):((h_.D>=4) && (h_.D>=h_.C))));
const f305=(h_,m_="♦",M_="♥")=>(h_.bal && (18<=h_.p && h_.p<=19) && (max(h_.S,h_.H)<=4) && (h_.n(M_)<4) && !((gelijk(M_,"♥")) && (gelijk(h_.S,4))) && ((gelijk(m_,"♣"))?((h_.C>=3) && (h_.C>=h_.D)):((h_.D>=4) && (h_.D>=h_.C))));
const f306=(h_,m_="♦",M_="♠")=>(h_.bal && (12<=h_.p && h_.p<=13) && (max(h_.S,h_.H)<=4) && (h_.n(M_)<4) && !((gelijk(M_,"♥")) && (gelijk(h_.S,4))) && ((gelijk(m_,"♣"))?((h_.C>=3) && (h_.C>=h_.D)):((h_.D>=4) && (h_.D>=h_.C))));
const f307=(h_,m_="♦",M_="♠")=>(h_.bal && (18<=h_.p && h_.p<=19) && (max(h_.S,h_.H)<=4) && (h_.n(M_)<4) && !((gelijk(M_,"♥")) && (gelijk(h_.S,4))) && ((gelijk(m_,"♣"))?((h_.C>=3) && (h_.C>=h_.D)):((h_.D>=4) && (h_.D>=h_.C))));
const f308=(h_)=>((som((()=>{const u=[];for(const x_ of h_.l)u.push((x_>=5));return u})())<=1) && (h_.p<=19));
const f309=(h_)=>(h_.p>=15);
const f310=(h_)=>((h_.p<=13) && (h_.H>=3) && (h_.H>h_.S));
const f311=(h_)=>((h_.p<=13) && (h_.S>=3) && (h_.S>h_.H));
const f312=(h_)=>((h_.p<=13) && (gelijk(h_.S,h_.H)) && (max(h_.D,h_.C)<6));
const f313=(h_)=>((h_.p<=13) && (h_.C>=6) && (max(h_.S,h_.H)<3));
const f314=(h_)=>((h_.p<=13) && (h_.D>=6) && (max(h_.S,h_.H)<3));
const f315=(h_)=>((6<=h_.p && h_.p<=10) && (h_.S>=4) && (h_.H>=4) && (plus(h_.S,h_.H)<=9));
const f316=(h_)=>((h_.p<=8) && (gelijk(plus(h_.S,h_.H),9)));
const f317=(h_)=>((h_.p<=8) && (gelijk(h_.S,h_.H)));
const f318=(h_)=>((h_.p>=9) && (gelijk(h_.S,5)));
const f319=(h_)=>((h_.p>=9) && (gelijk(h_.H,5)));
const f320=(h_)=>((h_.p>=9) && (gelijk(h_.S,h_.H)));
const f321=(h_)=>((max(h_.S,h_.H)<5) && (max(h_.l)<6));
const f322=(h_)=>(h_.p<=(waar(true)?11:9));
const f323=(h_)=>((10<=h_.p && h_.p<=13) && (h_.H<3));
const f324=(h_)=>(((waar(true)?12:11)<=h_.p && h_.p<=13) && (h_.H>=3) && (h_.S<3));
const f325=(h_)=>(15<=h_.p && h_.p<=19);
const f326=(h_)=>((gelijk(max(h_.S,h_.H),6)) && (min(h_.S,h_.H)<4) && (9<=h_.p && h_.p<=11) && (max(h_.D,h_.C)<5));
const f327=(h_)=>(gelijk(h_.H,6));
const f328=(h_)=>(gelijk(h_.S,6));
const f329=(h_)=>som((()=>{const u=[];for(const x_ of h_.l)u.push(haal((waar(false)?{[1]:2,[0]:3}:{[2]:1,[1]:2,[0]:3}),x_,0));return u})());
const f330=(h_)=>plus(h_.p,(waar(true)?f329(h_):0));
const f331=(h_)=>((gelijk(h_.H,6)) && (f330(h_)<=((waar(true) && !waar(false))?11:10)));
const f332=(h_)=>{var n_=plus(h_.p,f329(h_));var w_=[];if((zit(0,h_.l))){var w_=plus(w_,["3 voor je renonce"]);}if((zit(1,h_.l))){var w_=plus(w_,["2 voor je singleton"]);}if((gelijk(op(h_.q,2),op(h_.q,3)) && gelijk(op(h_.q,3),2))){var w_=plus(w_,["2 voor je twee doubletons"]);}else{if((zit(2,h_.l))){var w_=plus(w_,["1 voor je doubleton"]);}}var t_=["Je telt ",h_.p," pt. plus ",lijst(w_).join(" en "),", dus ",n_," pt."].join('');return plus(["♥ is je kleur. ",t_," "].join(''),((n_<=11)?"Met 11 pt. na herwaardering bied je 3♥.":"Vanaf 12 pt. na herwaardering bied je 4♥."));};
const f333=(h_)=>((gelijk(h_.H,6)) && (f330(h_)>((waar(true) && !waar(false))?11:10)));
const f334=(h_)=>((gelijk(h_.H,6)) && (h_.p<=10));
const f335=(h_)=>((gelijk(h_.S,6)) && (h_.p<=10));
const f336=(h_)=>((gelijk(h_.S,6)) && (gelijk(h_.p,11)));
const f337=(h_)=>((gelijk(h_.H,6)) && (gelijk(h_.p,11)));
const f338=(h_,M_="♥")=>(((16<=h_.p && h_.p<=20) && (max(h_.l)<6) && ((gelijk(M_,"♥")) || (h_.S>=2))) || (h_.p<=13));
const f339=(h_)=>(h_.p>=16);
const f340=(h_,m_="♣",M_="♥",o_="♠")=>((h_.n(m_)>=6) && (h_.n(M_)<=1) && (7<=h_.p && h_.p<=13) && (h_.n(o_)<4));
const f341=(h_,m_="♦",M_="♥",o_="♠")=>((h_.n(m_)>=6) && (h_.n(M_)<=1) && (7<=h_.p && h_.p<=13) && (h_.n(o_)<4));
const f342=(h_,M_="♥",o_="♠")=>((h_.n(o_)>=6) && (h_.n(M_)<=1) && (7<=h_.p && h_.p<=13));
const f343=(h_,M_="♥")=>((h_.n(M_)<=2) && (h_.p<=13) && (max((()=>{const u=[];for(const s_ of "♠♥♦♣")if((!gelijk(s_,M_)))u.push(h_.n(s_));return u})())<6));
const f344=(h_,M_="♥",o_="♠")=>((h_.n(o_)<4) && (max(h_.D,h_.C)<5) && (((gelijk(h_.n(M_),5)) && (6<=h_.p && h_.p<=11) && !((h_.p>=10) && h_.r20)) || ((gelijk(h_.n(M_),6)) && (6<=h_.p && h_.p<=8))));
const f345=(h_,M_="♥",o_="♠")=>((gelijk(h_.n(M_),5)) && (h_.p<=8) && (h_.n(o_)<3));
const f346=(h_,M_="♥",o_="♠")=>((gelijk(h_.n(M_),5)) && (h_.p<=8) && (gelijk(h_.n(o_),3)));
const f347=(h_,M_="♥")=>(gelijk(h_.n(M_),6));
const f348=(h_,M_="♥",o_="♠")=>((gelijk(h_.n(M_),5)) && (h_.p>=9) && (gelijk(h_.n(o_),3)));
const f349=(h_,M_="♥",o_="♠")=>((gelijk(h_.n(M_),5)) && (h_.p>=9) && (h_.n(o_)<3));
const f350=(h_,M_="♠")=>(((16<=h_.p && h_.p<=20) && (max(h_.l)<6) && ((gelijk(M_,"♥")) || (h_.S>=2))) || (h_.p<=13));
const f351=(h_,m_="♣",M_="♠",o_="♥")=>((h_.n(m_)>=6) && (h_.n(M_)<=1) && (7<=h_.p && h_.p<=13) && (h_.n(o_)<4));
const f352=(h_,m_="♦",M_="♠",o_="♥")=>((h_.n(m_)>=6) && (h_.n(M_)<=1) && (7<=h_.p && h_.p<=13) && (h_.n(o_)<4));
const f353=(h_,M_="♠",o_="♥")=>((h_.n(o_)>=6) && (h_.n(M_)<=1) && (7<=h_.p && h_.p<=13));
const f354=(h_,M_="♠")=>((h_.n(M_)<=2) && (h_.p<=13) && (max((()=>{const u=[];for(const s_ of "♠♥♦♣")if((!gelijk(s_,M_)))u.push(h_.n(s_));return u})())<6));
const f355=(h_,M_="♠",o_="♥")=>((h_.n(o_)<4) && (max(h_.D,h_.C)<5) && (((gelijk(h_.n(M_),5)) && (6<=h_.p && h_.p<=11) && !((h_.p>=10) && h_.r20)) || ((gelijk(h_.n(M_),6)) && (6<=h_.p && h_.p<=8))));
const f356=(h_,M_="♠",o_="♥")=>((gelijk(h_.n(M_),5)) && (h_.p<=8) && (h_.n(o_)<3));
const f357=(h_,M_="♠",o_="♥")=>((gelijk(h_.n(M_),5)) && (h_.p<=8) && (gelijk(h_.n(o_),3)));
const f358=(h_,M_="♠")=>(gelijk(h_.n(M_),6));
const f359=(h_,M_="♠",o_="♥")=>((gelijk(h_.n(M_),5)) && (h_.p>=9) && (gelijk(h_.n(o_),3)));
const f360=(h_,M_="♠",o_="♥")=>((gelijk(h_.n(M_),5)) && (h_.p>=9) && (h_.n(o_)<3));
const f361=(h_,M_="♥")=>((gelijk(h_.n(M_),5)) && (10<=h_.p && h_.p<=14));
const f362=(h_,o_="♠")=>(gelijk(h_.n(o_),4));
const f363=(h_,m_="♣")=>(gelijk(h_.n(m_),5));
const f364=(h_,m_="♦")=>(gelijk(h_.n(m_),5));
const f365=(h_,M_="♥",e_=[f361,[["3SA",f362,"5 krt. ♥ en 4 krt. ♠ met 10+ pt.: 3SA maakt je verdeling bekend."],["4♣",f363,"5 krt. ♥ en 5 krt. ♣: die tweede kleur bied je nu."],["4♦",f364,"5 krt. ♥ en 5 krt. ♦: die tweede kleur bied je nu."]]])=>(op(e_,0)(h_) || (f21(h_) && (gelijk(h_.n(M_),5)) && (gelijk(h_.p,9))));
const f366=(h_,M_="♠")=>((gelijk(h_.n(M_),5)) && (10<=h_.p && h_.p<=14));
const f367=(h_,o_="♥")=>(gelijk(h_.n(o_),4));
const f368=(h_,M_="♠",e_=[f366,[["3SA",f367,"5 krt. ♠ en 4 krt. ♥ met 10+ pt.: 3SA maakt je verdeling bekend."],["4♣",f363,"5 krt. ♠ en 5 krt. ♣: die tweede kleur bied je nu."],["4♦",f364,"5 krt. ♠ en 5 krt. ♦: die tweede kleur bied je nu."],["4♥",f92,"5-5 in ♥ en ♠: na 3♥ en 3♠ bied je 4♥."]]])=>(op(e_,0)(h_) || (f21(h_) && (gelijk(h_.n(M_),5)) && (gelijk(h_.p,9))));
const f369=(h_,kw_)=>{var [p_,S_,H_,D_,C_]=[h_.p,h_.S,h_.H,h_.D,h_.C];if((waar(true) && (max(S_,H_)>=7))){if(((gelijk(max(S_,H_),7)) && (min(S_,H_)<4) && (max(D_,C_)<5) && (9<=p_ && p_<=11))){if(waar(h_.r20)){return ((S_>H_)?"1♠":"1♥");}if(!waar(kw_)){return ((S_>H_)?"3♠":"3♥");}}return null;}if(((6<=p_ && p_<=10) && (S_>=4) && (H_>=4) && (plus(S_,H_)<=9))){return "2♣";}if(((max(S_,H_)>=6) && (min(S_,H_)<4) && (9<=p_ && p_<=11) && (max(D_,C_)<5))){return "2♦";}if(((max(h_.l)>=7) || (p_>22) || (zit(p_,[18,19])))){return null;}if(waar(f41(h_))){return "1SA";}if(waar(f98(h_))){return "2SA";}if((p_>=20)){return null;}if(((p_>=12) || ((p_>=10) && h_.r20))){if((max(S_,H_)>=5)){return ((gelijk(S_,H_))?null:((S_>H_)?"1♠":"1♥"));}if(((D_>C_) && (D_>=4))){return "1♦";}if((C_>D_)){return "1♣";}return null;}if(((max(S_,H_)>=5) && (min(S_,H_)<4) && (max(D_,C_)<5))){var M_=((S_>H_)?"♠":"♥");if((gelijk(max(S_,H_),5))){return (waar((waar(kw_)?(10<=p_ && p_<=11):(6<=p_ && p_<=11)))?plus("2",M_):((p_<=9)?"pas":null));}if((p_<=8)){return ((!waar(kw_) && (p_>=6))?plus("2",M_):((waar(kw_) || (p_<=3))?"pas":null));}return null;}if(((p_<=9) && (max(h_.l)<=5) && (max(S_,H_)<5))){return "pas";}return null;};
const f370=(h_,kw_)=>{if(((zit(h_.p,[18,19])) && (max(h_.l)<7) && (op(h_.q,1)<6))){if((h_.bal && (gelijk(h_.p,19)) && (h_.D<4) && (max(h_.S,h_.H)<5))){return "2SA";}if((max(h_.S,h_.H)>=5)){return ((gelijk(h_.S,h_.H))?null:((h_.S>h_.H)?"1♠":"1♥"));}return (((h_.D>h_.C) && (h_.D>=4))?"1♦":((h_.C>h_.D)?"1♣":null));}return f369(h_,kw_);};
const f371=(h_)=>((gelijk(f370(h_,0),"1♥")) && (h_.H<=6) && (h_.H>h_.S));
const f372=(h_)=>((3<=h_.S && h_.S<=4) && (12<=h_.p && h_.p<=14));
const f373=(h_)=>plus([h_.S," krt. ♠ en 12-14 pt.: 2♠."].join(''),((max(h_.D,h_.C)>=4)?" Steun gaat voor je tweede kleur.":""));
const f374=(h_)=>((gelijk(h_.H,6)) && (h_.S<3) && (max(h_.D,h_.C)<4));
const f375=(h_)=>(f374(h_) && (11<=h_.p && h_.p<=14));
const f376=(h_)=>(f374(h_) && (15<=h_.p && h_.p<=17));
const f377=(h_,m_)=>((h_.n(m_)>=4) && (h_.n(m_)>h_.n(((gelijk(m_,"♣"))?"♦":"♣"))) && (h_.S<=3) && !((gelijk(h_.S,3)) && ((h_.p<15) || (h_.p>17))));
const f378=(h_,m_="♣")=>(f377(h_,m_) && (12<=h_.p && h_.p<=17));
const f379=(h_,m_)=>plus(["5+ krt. ♥ en 4+ krt. ",m_," met 12-17 pt.: je tweede kleur."].join(''),((gelijk(h_.S,3))?" Met 3 krt. ♠ steun je alleen met 12-14 pt.":""));
const f380=(h_,m_="♣")=>f379(h_,m_);
const f381=(h_,m_="♦")=>(f377(h_,m_) && (12<=h_.p && h_.p<=17));
const f382=(h_,m_="♦")=>f379(h_,m_);
const f383=(h_)=>((gelijk(h_.H,5)) && h_.bal && (h_.S<=2) && (max(h_.D,h_.C)<4) && (h_.p<=13));
const f384=(h_)=>((gelijk(h_.S,4)) && (15<=h_.p && h_.p<=17));
const f385=(h_)=>((gelijk(h_.S,4)) && (18<=h_.p && h_.p<=19));
const f386=(h_,m_)=>((h_.n(m_)>=4) && (h_.n(m_)>h_.n(((gelijk(m_,"♣"))?"♦":"♣"))) && (h_.S<3));
const f387=(h_,m_="♣")=>(f386(h_,m_) && (18<=h_.p && h_.p<=19));
const f388=(h_,m_="♦")=>(f386(h_,m_) && (18<=h_.p && h_.p<=19));
const f389=(h_,m_="♣")=>(gelijk(f370(h_,0),plus("1",m_)));
const f390=(h_)=>((gelijk(h_.D,h_.C) && gelijk(h_.C,3)) && (gelijk(max(h_.S,h_.H),4)) && (12<=h_.p && h_.p<=13));
const f391=(h_,f_=f389)=>(f390(h_) || f_(h_));
const f392=(h_,M_="♥")=>(gelijk(h_.n(M_),4));
const f393=(h_,a_=12,b_=14,fit_=f392)=>(fit_(h_) && (a_<=h_.p && h_.p<=b_));
const f394=(h_,a_=15,b_=17,fit_=f392)=>(fit_(h_) && (a_<=h_.p && h_.p<=b_));
const f395=(h_,a_=18,b_=19,fit_=f392)=>(fit_(h_) && (a_<=h_.p && h_.p<=b_));
const f396=(h_,M_="♥")=>((h_.n(M_)<4) && !((gelijk(M_,"♥")) && (h_.S>=4)));
const f397=(h_,geen_=f396)=>(geen_(h_) && h_.bal && (12<=h_.p && h_.p<=13));
const f398=(h_,geen_=f396)=>(geen_(h_) && h_.bal && (18<=h_.p && h_.p<=19));
const f399=(h_,m_="♣",geen_=f396)=>(geen_(h_) && (gelijk(h_.n(m_),6)) && (op(h_.q,1)<4));
const f400=(h_,a_=11,c_=14,lang_=f399)=>(lang_(h_) && (a_<=h_.p && h_.p<=c_));
const f401=(h_,a_=15,c_=17,lang_=f399)=>(lang_(h_) && (a_<=h_.p && h_.p<=c_));
const f402=(h_,a_=18,c_=19,lang_=f399)=>(lang_(h_) && (a_<=h_.p && h_.p<=c_));
const f403=(h_)=>((gelijk(h_.S,4)) && (h_.H<4) && (12<=h_.p && h_.p<=17));
const f404=(h_)=>((gelijk(h_.S,4)) && (h_.H<4) && (18<=h_.p && h_.p<=19));
const f405=(h_,geen_=f396)=>(geen_(h_) && (h_.C>=5) && (h_.D>=4) && (h_.C>h_.D) && (16<=h_.p && h_.p<=19));
const f406=(h_,M_="♥")=>((gelijk(h_.n(M_),3)) && (min(h_.l)<=1) && (12<=h_.p && h_.p<=14));
const f407=(h_,M_="♠")=>(gelijk(h_.n(M_),4));
const f408=(h_,a_=12,b_=14,fit_=f407)=>(fit_(h_) && (a_<=h_.p && h_.p<=b_));
const f409=(h_,a_=15,b_=17,fit_=f407)=>(fit_(h_) && (a_<=h_.p && h_.p<=b_));
const f410=(h_,a_=18,b_=19,fit_=f407)=>(fit_(h_) && (a_<=h_.p && h_.p<=b_));
const f411=(h_,M_="♠")=>((h_.n(M_)<4) && !((gelijk(M_,"♥")) && (h_.S>=4)));
const f412=(h_,geen_=f411)=>(geen_(h_) && h_.bal && (12<=h_.p && h_.p<=13));
const f413=(h_,geen_=f411)=>(geen_(h_) && h_.bal && (18<=h_.p && h_.p<=19));
const f414=(h_,m_="♣",geen_=f411)=>(geen_(h_) && (gelijk(h_.n(m_),6)) && (op(h_.q,1)<4));
const f415=(h_,a_=11,c_=14,lang_=f414)=>(lang_(h_) && (a_<=h_.p && h_.p<=c_));
const f416=(h_,a_=15,c_=17,lang_=f414)=>(lang_(h_) && (a_<=h_.p && h_.p<=c_));
const f417=(h_,a_=18,c_=19,lang_=f414)=>(lang_(h_) && (a_<=h_.p && h_.p<=c_));
const f418=(h_,geen_=f411)=>(geen_(h_) && (h_.C>=5) && (h_.D>=4) && (h_.C>h_.D) && (16<=h_.p && h_.p<=19));
const f419=(h_,m_="♣")=>((h_.S<4) && (gelijk(h_.H,4)) && (h_.n(m_)>=5) && (16<=h_.p && h_.p<=19));
const f420=(h_,M_="♠")=>((gelijk(h_.n(M_),3)) && (min(h_.l)<=1) && (12<=h_.p && h_.p<=14));
const f421=(h_,m_="♦")=>(gelijk(f370(h_,0),plus("1",m_)));
const f422=(h_,m_="♦",geen_=f396)=>(geen_(h_) && (gelijk(h_.n(m_),6)) && (op(h_.q,1)<4));
const f423=(h_,a_=11,c_=14,lang_=f422)=>(lang_(h_) && (a_<=h_.p && h_.p<=c_));
const f424=(h_,a_=15,c_=17,lang_=f422)=>(lang_(h_) && (a_<=h_.p && h_.p<=c_));
const f425=(h_,a_=18,c_=19,lang_=f422)=>(lang_(h_) && (a_<=h_.p && h_.p<=c_));
const f426=(h_,geen_=f396)=>(geen_(h_) && (h_.D>=5) && (h_.C>=4) && (12<=h_.p && h_.p<=17));
const f427=(h_,m_="♦",geen_=f411)=>(geen_(h_) && (gelijk(h_.n(m_),6)) && (op(h_.q,1)<4));
const f428=(h_,a_=11,c_=14,lang_=f427)=>(lang_(h_) && (a_<=h_.p && h_.p<=c_));
const f429=(h_,a_=15,c_=17,lang_=f427)=>(lang_(h_) && (a_<=h_.p && h_.p<=c_));
const f430=(h_,a_=18,c_=19,lang_=f427)=>(lang_(h_) && (a_<=h_.p && h_.p<=c_));
const f431=(h_,geen_=f411)=>(geen_(h_) && (h_.D>=5) && (h_.C>=4) && (12<=h_.p && h_.p<=17));
const f432=(h_,m_="♦")=>((h_.S<4) && (gelijk(h_.H,4)) && (h_.n(m_)>=5) && (16<=h_.p && h_.p<=19));
const f433=(h_)=>(gelijk(f370(h_,0),"1♣"));
const f434=(h_,f_=f433)=>(f390(h_) || f_(h_));
const f435=(h_,M_="♥")=>((gelijk(h_.n(M_),4)) && (h_.C>=5) && (16<=h_.p && h_.p<=19));
const f436=(h_,M_="♠")=>((gelijk(h_.n(M_),4)) && (h_.C>=5) && (16<=h_.p && h_.p<=19));
const f437=(h_)=>(h_.bal && (12<=h_.p && h_.p<=13));
const f438=(h_)=>plus("Evenwichtig met 12-13 pt.: 1SA.",((gelijk(max(h_.S,h_.H),4))?" Je vierkaart hoog sla je over: partner heeft er meestal geen, en 1♥ of 1♠ is 16-19 pt.":""));
const f439=(h_)=>((gelijk(h_.C,5)) && (min(h_.l)<=1) && (h_.D<4) && (11<=h_.p && h_.p<=15));
const f440=(h_)=>((gelijk(h_.C,6)) && (11<=h_.p && h_.p<=15));
const f441=(h_)=>((gelijk(h_.C,6)) && (15<=h_.p && h_.p<=17));
const f442=(h_)=>((gelijk(h_.C,6)) && (18<=h_.p && h_.p<=19));
const f443=(h_)=>(gelijk(f370(h_,0),"1♦"));
const f444=(h_)=>((gelijk(h_.D,6)) && (11<=h_.p && h_.p<=14));
const f445=(h_,M_="♥")=>((gelijk(h_.n(M_),4)) && (h_.D>=5) && (16<=h_.p && h_.p<=19));
const f446=(h_,M_="♠")=>((gelijk(h_.n(M_),4)) && (h_.D>=5) && (16<=h_.p && h_.p<=19));
const f447=(h_)=>(h_.bal && (12<=h_.p && h_.p<=13) && (max(h_.S,h_.H)<4));
const f448=(h_)=>((gelijk(h_.D,6)) && (15<=h_.p && h_.p<=17));
const f449=(h_)=>((gelijk(h_.D,6)) && (18<=h_.p && h_.p<=19));
const f450=(h_)=>((gelijk(h_.D,6)) && (gelijk(h_.S,3)) && (15<=h_.p && h_.p<=19) && (som((()=>{const u=[];for(const k_ of "AHVB")u.push((zit(k_,h_.k("♠"))));return u})())>=2) && (h_.H<4));
const f451=(h_)=>(h_.H>=h_.S);
const f452=(h_)=>((gelijk(h_.S,h_.H))?"4-4 in de hoge kleuren: dan bied je altijd 2♥.":"♥ is je langste hoge kleur.");
const f453=(h_)=>(h_.S>h_.H);
const f454=(na_,h_)=>false;
const f455=(na_,h_)=>{var e_=op(P,na_);if((!waar(op(e_,0)(h_)) || f454(na_,h_))){return null;}var ok_=(()=>{const u=[];for(const r_ of op(e_,1))if(waar(op(r_,1)(h_)))u.push(op(r_,0));return u})();return ((gelijk(len(ok_),1))?ok_.pop():null);};
const f456=(h_,m_="♣",M_="♥")=>((h_.n(M_)>=4) && (f197(h_)<=16) && (gelijk(f455(plus("1",m_),h_),plus("1",M_))));
const f457=(h_)=>(f197(h_)<=10);
const f458=(h_)=>f200(h_,"T/m 10 pt. pas je.");
const f459=(h_)=>(11<=f197(h_) && f197(h_)<=12);
const f460=(h_,M_="♥")=>f200(h_,["Met 11-12 pt. nodig je uit met 3",M_,"."].join(''));
const f461=(h_)=>(f197(h_)>=13);
const f462=(h_,M_="♥")=>f200(h_,["Vanaf 13 pt. bied je 4",M_,"."].join(''));
const f463=(h_,m_="♣",M_="♥")=>((gelijk(h_.n(M_),4)) && (12<=h_.p && h_.p<=14) && ((gelijk(f369(h_,false),plus("1",m_))) || ((gelijk(m_,"♣")) && f390(h_))));
const f464=(h_)=>(gelijk(f197(h_),12));
const f465=(h_)=>f200(h_,"Met 12 pt. heb je een minimum en pas je.");
const f466=(h_,M_="♥")=>f200(h_,["Vanaf 13 pt. neem je de uitnodiging aan met 4",M_,"."].join(''));
const f467=(h_,m_="♣",M_="♠")=>((h_.n(M_)>=4) && (f197(h_)<=16) && (gelijk(f455(plus("1",m_),h_),plus("1",M_))));
const f468=(h_,M_="♠")=>f200(h_,["Met 11-12 pt. nodig je uit met 3",M_,"."].join(''));
const f469=(h_,M_="♠")=>f200(h_,["Vanaf 13 pt. bied je 4",M_,"."].join(''));
const f470=(h_,m_="♣",M_="♠")=>((gelijk(h_.n(M_),4)) && (12<=h_.p && h_.p<=14) && ((gelijk(f369(h_,false),plus("1",m_))) || ((gelijk(m_,"♣")) && f390(h_))));
const f471=(h_,M_="♠")=>f200(h_,["Vanaf 13 pt. neem je de uitnodiging aan met 4",M_,"."].join(''));
const f472=(h_,m_="♦",M_="♥")=>((h_.n(M_)>=4) && (f197(h_)<=16) && (gelijk(f455(plus("1",m_),h_),plus("1",M_))));
const f473=(h_,m_="♦",M_="♥")=>((gelijk(h_.n(M_),4)) && (12<=h_.p && h_.p<=14) && ((gelijk(f369(h_,false),plus("1",m_))) || ((gelijk(m_,"♣")) && f390(h_))));
const f474=(h_,m_="♦",M_="♠")=>((h_.n(M_)>=4) && (f197(h_)<=16) && (gelijk(f455(plus("1",m_),h_),plus("1",M_))));
const f475=(h_,m_="♦",M_="♠")=>((gelijk(h_.n(M_),4)) && (12<=h_.p && h_.p<=14) && ((gelijk(f369(h_,false),plus("1",m_))) || ((gelijk(m_,"♣")) && f390(h_))));
const f476=(h_,t_)=>{return plus(som((()=>{const u=[];for(const x_ of h_.h)u.push((zit("A",x_)));return u})()),(zit("H",h_.k(t_))));};
const f477=(h_)=>{var k_=f476(h_,"♣");var v_=(zit("V",h_.k("♣")));return ((k_<5) && (gelijk("5♣",op(["5♣","5♦",(waar(v_)?"5♠":"5♥"),"5♣","5♦"],k_))));};
const f478=(h_)=>{var k_=f476(h_,"♣");var a_=som((()=>{const u=[];for(const x_ of h_.h)u.push((zit("A",x_)));return u})());return plus(plus(plus(["RKC met ♣ als troef: ",a_," ",((gelijk(a_,1))?"aas":"azen")].join(''),((zit("H",h_.k("♣")))?" en ♣H":", geen ♣H")),[", dus ",k_," keycard",((gelijk(k_,1))?"":"s"),"."].join('')),((gelijk(k_,2))?[" Met twee keycards vertel je ook over ♣V: die heb je ",((zit("V",h_.k("♣")))?"wel":"niet"),"."].join(''):" 5♣ is 0 of 3, 5♦ is 1 of 4."));};
const f479=(h_)=>{var k_=f476(h_,"♣");var v_=(zit("V",h_.k("♣")));return ((k_<5) && (gelijk("5♦",op(["5♣","5♦",(waar(v_)?"5♠":"5♥"),"5♣","5♦"],k_))));};
const f480=(h_)=>{var k_=f476(h_,"♣");var v_=(zit("V",h_.k("♣")));return ((k_<5) && (gelijk("5♥",op(["5♣","5♦",(waar(v_)?"5♠":"5♥"),"5♣","5♦"],k_))));};
const f481=(h_)=>{var k_=f476(h_,"♣");var v_=(zit("V",h_.k("♣")));return ((k_<5) && (gelijk("5♠",op(["5♣","5♦",(waar(v_)?"5♠":"5♥"),"5♣","5♦"],k_))));};
const f482=(h_)=>((5<=h_.H && h_.H<=6) && (h_.S<4) && (max(h_.D,h_.C)<=4));
const f483=(h_)=>(8<=h_.p && h_.p<=9);
const f484=(h_,M_="♥")=>(h_.n(M_)>=3);
const f485=(h_,M_="♠")=>(h_.n(M_)>=3);
const f486=(h_,M_="♠")=>(h_.n(M_)<4);
const f487=(h_,M_="♥")=>(h_.n(M_)<4);
const f488=(h_)=>((gelijk(h_.S,4)) && (gelijk(h_.p,22)));
const f489=(h_)=>!((gelijk(h_.S,4)) && (gelijk(h_.p,22)));
const f490=(h_)=>(h_.p<=9);
const f491=(h_,rest_=["♦","♥","♠"],s_="♣")=>((11<=h_.p && h_.p<=15) && alle((()=>{const u=[];for(const x_ of rest_)u.push((3<=h_.n(x_) && h_.n(x_)<=4));return u})()) && (h_.n(s_)<=2));
const f492=(h_,rest_=["♦","♥","♠"])=>((17<=h_.p && h_.p<=20) && (gelijk(som((()=>{const u=[];for(const x_ of rest_)u.push((h_.n(x_)>=5));return u})()),1)) && (max(h_.l)<=6));
const f493=(h_,un_=["♥","♠"],mn_=["♦"])=>((10<=h_.p && h_.p<=15) && een((()=>{const u=[];for(const M_ of un_)u.push((gelijk(h_.n(M_),4)));return u})()) && een((()=>{const u=[];for(const m_ of mn_)u.push((h_.n(m_)>=5));return u})()) && alle((()=>{const u=[];for(const M_ of un_)u.push((h_.n(M_)<5));return u})()));
const f494=(h_)=>((h_.S>=4) && (h_.H>=4) && (plus(h_.S,h_.H)<=9) && (6<=h_.p && h_.p<=10));
const f495=(h_)=>((h_.S>=5) && (h_.H>=5) && (8<=h_.p && h_.p<=11));
const f496=(h_,x_="♦",rest_=["♦","♥","♠"],un_=["♥","♠"])=>((11<=h_.p && h_.p<=15) && (h_.n(x_)>=5) && alle((()=>{const u=[];for(const y_ of rest_)if((!gelijk(y_,x_)))u.push((h_.n(y_)<4));return u})()));
const f497=(h_,x_="♥",rest_=["♦","♥","♠"],un_=["♥","♠"])=>((11<=h_.p && h_.p<=15) && (h_.n(x_)>=5) && alle((()=>{const u=[];for(const y_ of rest_)if((!gelijk(y_,x_)))u.push((h_.n(y_)<4));return u})()));
const f498=(h_,x_="♠",rest_=["♦","♥","♠"],un_=["♥","♠"])=>((11<=h_.p && h_.p<=15) && (h_.n(x_)>=5) && alle((()=>{const u=[];for(const y_ of rest_)if((!gelijk(y_,x_)))u.push((h_.n(y_)<4));return u})()));
const f499=(h_,rest_=["♣","♥","♠"],s_="♦")=>((11<=h_.p && h_.p<=15) && alle((()=>{const u=[];for(const x_ of rest_)u.push((3<=h_.n(x_) && h_.n(x_)<=4));return u})()) && (h_.n(s_)<=2));
const f500=(h_,rest_=["♣","♥","♠"])=>((17<=h_.p && h_.p<=20) && (gelijk(som((()=>{const u=[];for(const x_ of rest_)u.push((h_.n(x_)>=5));return u})()),1)) && (max(h_.l)<=6));
const f501=(h_,un_=["♥","♠"],mn_=["♣"])=>((10<=h_.p && h_.p<=15) && een((()=>{const u=[];for(const M_ of un_)u.push((gelijk(h_.n(M_),4)));return u})()) && een((()=>{const u=[];for(const m_ of mn_)u.push((h_.n(m_)>=5));return u})()) && alle((()=>{const u=[];for(const M_ of un_)u.push((h_.n(M_)<5));return u})()));
const f502=(h_,x_="♣",rest_=["♣","♥","♠"])=>((10<=h_.p && h_.p<=15) && (h_.n(x_)>=5) && alle((()=>{const u=[];for(const y_ of rest_)if((!gelijk(y_,x_)))u.push((h_.n(y_)<4));return u})()));
const f503=(h_,x_="♥",rest_=["♣","♥","♠"],un_=["♥","♠"])=>((11<=h_.p && h_.p<=15) && (h_.n(x_)>=5) && alle((()=>{const u=[];for(const y_ of rest_)if((!gelijk(y_,x_)))u.push((h_.n(y_)<4));return u})()));
const f504=(h_,x_="♠",rest_=["♣","♥","♠"],un_=["♥","♠"])=>((11<=h_.p && h_.p<=15) && (h_.n(x_)>=5) && alle((()=>{const u=[];for(const y_ of rest_)if((!gelijk(y_,x_)))u.push((h_.n(y_)<4));return u})()));
const f505=(h_,rest_=["♣","♦","♠"],s_="♥")=>((11<=h_.p && h_.p<=15) && alle((()=>{const u=[];for(const x_ of rest_)u.push((3<=h_.n(x_) && h_.n(x_)<=4));return u})()) && (h_.n(s_)<=2));
const f506=(h_,rest_=["♣","♦","♠"])=>((17<=h_.p && h_.p<=20) && (gelijk(som((()=>{const u=[];for(const x_ of rest_)u.push((h_.n(x_)>=5));return u})()),1)) && (max(h_.l)<=6));
const f507=(h_,un_=["♠"],mn_=["♣","♦"])=>((10<=h_.p && h_.p<=15) && een((()=>{const u=[];for(const M_ of un_)u.push((gelijk(h_.n(M_),4)));return u})()) && een((()=>{const u=[];for(const m_ of mn_)u.push((h_.n(m_)>=5));return u})()) && alle((()=>{const u=[];for(const M_ of un_)u.push((h_.n(M_)<5));return u})()));
const f508=(h_,o_="♠",r_=[6,10])=>((h_.n(o_)>=5) && (max(h_.C,h_.D)>=5) && (op(r_,0)<=h_.p && h_.p<=op(r_,1)));
const f509=(h_)=>((h_.C>=5) && (h_.D>=5) && (8<=h_.p && h_.p<=11));
const f510=(h_,x_="♣",rest_=["♣","♦","♠"])=>((10<=h_.p && h_.p<=15) && (h_.n(x_)>=5) && alle((()=>{const u=[];for(const y_ of rest_)if((!gelijk(y_,x_)))u.push((h_.n(y_)<4));return u})()));
const f511=(h_,x_="♦",rest_=["♣","♦","♠"])=>((10<=h_.p && h_.p<=15) && (h_.n(x_)>=5) && alle((()=>{const u=[];for(const y_ of rest_)if((!gelijk(y_,x_)))u.push((h_.n(y_)<4));return u})()));
const f512=(h_,x_="♠",rest_=["♣","♦","♠"],un_=["♠"])=>((11<=h_.p && h_.p<=15) && (h_.n(x_)>=5) && alle((()=>{const u=[];for(const y_ of rest_)if((!gelijk(y_,x_)))u.push((h_.n(y_)<4));return u})()));
const f513=(h_,rest_=["♣","♦","♥"],s_="♠")=>((11<=h_.p && h_.p<=15) && alle((()=>{const u=[];for(const x_ of rest_)u.push((3<=h_.n(x_) && h_.n(x_)<=4));return u})()) && (h_.n(s_)<=2));
const f514=(h_,rest_=["♣","♦","♥"])=>((17<=h_.p && h_.p<=20) && (gelijk(som((()=>{const u=[];for(const x_ of rest_)u.push((h_.n(x_)>=5));return u})()),1)) && (max(h_.l)<=6));
const f515=(h_,un_=["♥"],mn_=["♣","♦"])=>((10<=h_.p && h_.p<=15) && een((()=>{const u=[];for(const M_ of un_)u.push((gelijk(h_.n(M_),4)));return u})()) && een((()=>{const u=[];for(const m_ of mn_)u.push((h_.n(m_)>=5));return u})()) && alle((()=>{const u=[];for(const M_ of un_)u.push((h_.n(M_)<5));return u})()));
const f516=(h_,o_="♥",r_=[8,11])=>((h_.n(o_)>=5) && (max(h_.C,h_.D)>=5) && (op(r_,0)<=h_.p && h_.p<=op(r_,1)));
const f517=(h_,x_="♣",rest_=["♣","♦","♥"])=>((10<=h_.p && h_.p<=15) && (h_.n(x_)>=5) && alle((()=>{const u=[];for(const y_ of rest_)if((!gelijk(y_,x_)))u.push((h_.n(y_)<4));return u})()));
const f518=(h_,x_="♦",rest_=["♣","♦","♥"])=>((10<=h_.p && h_.p<=15) && (h_.n(x_)>=5) && alle((()=>{const u=[];for(const y_ of rest_)if((!gelijk(y_,x_)))u.push((h_.n(y_)<4));return u})()));
const f519=(h_,x_="♥",rest_=["♣","♦","♥"])=>((10<=h_.p && h_.p<=15) && (h_.n(x_)>=5) && alle((()=>{const u=[];for(const y_ of rest_)if((!gelijk(y_,x_)))u.push((h_.n(y_)<4));return u})()));
const f520=(h_)=>((h_.S>=4) && (h_.H>=4) && (plus(h_.S,h_.H)<=9) && (10<=h_.p && h_.p<=15));
const f521=(h_)=>((max(h_.S,h_.H)>=6) && (min(h_.S,h_.H)<4) && (max(h_.D,h_.C)<5) && (10<=h_.p && h_.p<=15));
const f522=(h_,M_="♥")=>((gelijk(h_.n(M_),5)) && (h_.n(op({"♥":"♠","♠":"♥"},M_))<4) && (max(h_.C,h_.D)>=4) && (10<=h_.p && h_.p<=15));
const f523=(h_,M_="♠")=>((gelijk(h_.n(M_),5)) && (h_.n(op({"♥":"♠","♠":"♥"},M_))<4) && (max(h_.C,h_.D)>=4) && (10<=h_.p && h_.p<=15));
const f524=(h_)=>((h_.C>=5) && (h_.D>=5) && (10<=h_.p && h_.p<=15));
const f525=(h_)=>((16<=h_.p && h_.p<=18) && h_.bal);
const f526=(h_)=>((11<=h_.p && h_.p<=15) && h_.bal && (max(h_.S,h_.H)<5) && !(gelijk(h_.S,h_.H) && gelijk(h_.H,4)));
const f527=(h_,rest_=["♣","♥","♠"],X_="♦")=>((13<=h_.p && h_.p<=15) && alle((()=>{const u=[];for(const x_ of rest_)u.push((3<=h_.n(x_) && h_.n(x_)<=4));return u})()) && (h_.n(X_)<=2));
const f528=(h_)=>((16<=h_.p && h_.p<=18) && h_.bal && (max(h_.S,h_.H)<5));
const f529=(h_,x_="♥",rest_=["♣","♥","♠"])=>((11<=h_.p && h_.p<=15) && (h_.n(x_)>=5) && alle((()=>{const u=[];for(const y_ of rest_)if((!gelijk(y_,x_)))u.push((h_.n(y_)<4));return u})()) && (len(snij(uniek(h_.k(x_)),uniek("AHV")))>=2));
const f530=(h_,x_="♠",rest_=["♣","♥","♠"])=>((11<=h_.p && h_.p<=15) && (h_.n(x_)>=5) && alle((()=>{const u=[];for(const y_ of rest_)if((!gelijk(y_,x_)))u.push((h_.n(y_)<4));return u})()) && (len(snij(uniek(h_.k(x_)),uniek("AHV")))>=2));
const f531=(h_,x_="♣",rest_=["♣","♥","♠"])=>((12<=h_.p && h_.p<=15) && (h_.n(x_)>=6) && alle((()=>{const u=[];for(const y_ of rest_)if((!gelijk(y_,x_)))u.push((h_.n(y_)<4));return u})()) && (len(snij(uniek(h_.k(x_)),uniek("AHV")))>=2));
const f532=(h_)=>som((()=>{const u=[];for(const k_ of h_.h)u.push(f204(k_));return u})());
const f533=(h_,a_=["♥","♠"])=>((14<=h_.p && h_.p<=18) && alle((()=>{const u=[];for(const x_ of a_)u.push((h_.n(x_)>=5));return u})()) && (!waar(true) || (f532(h_)<=5)));
const f534=(h_,rest_=["♣","♦","♠"],X_="♥")=>((13<=h_.p && h_.p<=15) && alle((()=>{const u=[];for(const x_ of rest_)u.push((3<=h_.n(x_) && h_.n(x_)<=4));return u})()) && (h_.n(X_)<=2));
const f535=(h_,x_="♠",rest_=["♣","♦","♠"])=>((11<=h_.p && h_.p<=15) && (h_.n(x_)>=5) && alle((()=>{const u=[];for(const y_ of rest_)if((!gelijk(y_,x_)))u.push((h_.n(y_)<4));return u})()) && (len(snij(uniek(h_.k(x_)),uniek("AHV")))>=2));
const f536=(h_,x_="♣",rest_=["♣","♦","♠"])=>((12<=h_.p && h_.p<=15) && (h_.n(x_)>=6) && alle((()=>{const u=[];for(const y_ of rest_)if((!gelijk(y_,x_)))u.push((h_.n(y_)<4));return u})()) && (len(snij(uniek(h_.k(x_)),uniek("AHV")))>=2));
const f537=(h_,x_="♦",rest_=["♣","♦","♠"])=>((12<=h_.p && h_.p<=15) && (h_.n(x_)>=6) && alle((()=>{const u=[];for(const y_ of rest_)if((!gelijk(y_,x_)))u.push((h_.n(y_)<4));return u})()) && (len(snij(uniek(h_.k(x_)),uniek("AHV")))>=2));
const f538=(h_,a_=["♣","♠"])=>((14<=h_.p && h_.p<=18) && alle((()=>{const u=[];for(const x_ of a_)u.push((h_.n(x_)>=5));return u})()) && (!waar(true) || (f532(h_)<=5)));
const f539=(h_,a_=["♦","♠"])=>((14<=h_.p && h_.p<=18) && alle((()=>{const u=[];for(const x_ of a_)u.push((h_.n(x_)>=5));return u})()) && (!waar(true) || (f532(h_)<=5)));
const f540=(h_,a_=["♣","♦"])=>((14<=h_.p && h_.p<=18) && alle((()=>{const u=[];for(const x_ of a_)u.push((h_.n(x_)>=5));return u})()) && (!waar(true) || (f532(h_)<=5)));
const f541=(h_,rest_=["♣","♦","♥"],X_="♠")=>((13<=h_.p && h_.p<=15) && alle((()=>{const u=[];for(const x_ of rest_)u.push((3<=h_.n(x_) && h_.n(x_)<=4));return u})()) && (h_.n(X_)<=2));
const f542=(h_,x_="♣",rest_=["♣","♦","♥"])=>((12<=h_.p && h_.p<=15) && (h_.n(x_)>=6) && alle((()=>{const u=[];for(const y_ of rest_)if((!gelijk(y_,x_)))u.push((h_.n(y_)<4));return u})()) && (len(snij(uniek(h_.k(x_)),uniek("AHV")))>=2));
const f543=(h_,x_="♦",rest_=["♣","♦","♥"])=>((12<=h_.p && h_.p<=15) && (h_.n(x_)>=6) && alle((()=>{const u=[];for(const y_ of rest_)if((!gelijk(y_,x_)))u.push((h_.n(y_)<4));return u})()) && (len(snij(uniek(h_.k(x_)),uniek("AHV")))>=2));
const f544=(h_,x_="♥",rest_=["♣","♦","♥"])=>((12<=h_.p && h_.p<=15) && (h_.n(x_)>=6) && alle((()=>{const u=[];for(const y_ of rest_)if((!gelijk(y_,x_)))u.push((h_.n(y_)<4));return u})()) && (len(snij(uniek(h_.k(x_)),uniek("AHV")))>=2));
const f545=(h_,a_=["♣","♥"])=>((14<=h_.p && h_.p<=18) && alle((()=>{const u=[];for(const x_ of a_)u.push((h_.n(x_)>=5));return u})()) && (!waar(true) || (f532(h_)<=5)));
const f546=(h_,a_=["♦","♥"])=>((14<=h_.p && h_.p<=18) && alle((()=>{const u=[];for(const x_ of a_)u.push((h_.n(x_)>=5));return u})()) && (!waar(true) || (f532(h_)<=5)));
const f547=(h_,s_="♣")=>((h_.n(s_)<5) && (max(h_.l)<=5));
const f548=(h_,x_,A_=["♦","♥","♠"])=>((h_.n(x_)>=4) && alle((()=>{const u=[];for(const y_ of A_)if((!gelijk(y_,x_)))u.push((h_.n(y_)<h_.n(x_)));return u})()));
const f549=(h_,x_="♦",lang_=f548)=>((h_.p<=7) && lang_(h_,x_));
const f550=(h_,x_="♥",lang_=f548)=>((h_.p<=7) && lang_(h_,x_));
const f551=(h_,x_="♠",lang_=f548)=>((h_.p<=7) && lang_(h_,x_));
const f552=(h_,s_="♦")=>((h_.n(s_)<5) && (max(h_.l)<=5));
const f553=(h_,x_,A_=["♣","♥","♠"])=>((h_.n(x_)>=4) && alle((()=>{const u=[];for(const y_ of A_)if((!gelijk(y_,x_)))u.push((h_.n(y_)<h_.n(x_)));return u})()));
const f554=(h_,x_="♣",lang_=f553)=>((h_.p<=7) && lang_(h_,x_));
const f555=(h_,x_="♥",lang_=f553)=>((h_.p<=7) && lang_(h_,x_));
const f556=(h_,x_="♠",lang_=f553)=>((h_.p<=7) && lang_(h_,x_));
const f557=(h_,s_="♥")=>((h_.n(s_)<5) && (max(h_.l)<=5));
const f558=(h_,x_,A_=["♣","♦","♠"])=>((h_.n(x_)>=4) && alle((()=>{const u=[];for(const y_ of A_)if((!gelijk(y_,x_)))u.push((h_.n(y_)<h_.n(x_)));return u})()));
const f559=(h_,x_="♣",lang_=f558)=>((h_.p<=7) && lang_(h_,x_));
const f560=(h_,x_="♦",lang_=f558)=>((h_.p<=7) && lang_(h_,x_));
const f561=(h_,x_="♠",lang_=f558)=>((h_.p<=7) && lang_(h_,x_));
const f562=(h_,s_="♠")=>((h_.n(s_)<5) && (max(h_.l)<=5));
const f563=(h_,x_,A_=["♣","♦","♥"])=>((h_.n(x_)>=4) && alle((()=>{const u=[];for(const y_ of A_)if((!gelijk(y_,x_)))u.push((h_.n(y_)<h_.n(x_)));return u})()));
const f564=(h_,x_="♣",lang_=f563)=>((h_.p<=7) && lang_(h_,x_));
const f565=(h_,x_="♦",lang_=f563)=>((h_.p<=7) && lang_(h_,x_));
const f566=(h_,x_="♥",lang_=f563)=>((h_.p<=7) && lang_(h_,x_));
const f567=(h_)=>(max(h_.l)<=6);
const f568=(h_,y_="♦")=>((h_.p<=7) && (h_.n(y_)<=3));
const f569=(h_,y_="♥")=>((h_.p<=7) && (h_.n(y_)<=3));
const f570=(h_,y_="♠")=>((h_.p<=7) && (h_.n(y_)<=3));
const f571=(h_,m_="♦")=>((h_.p<=7) && (h_.n(m_)>=3) && (max(h_.S,h_.H)<=3));
const f572=(h_,m_="♦")=>((h_.p<=7) && (h_.n(m_)<=2) && (min(h_.S,h_.H)>=4));
const f573=(h_,m_="♣")=>((h_.p<=7) && (h_.n(m_)>=3) && (max(h_.S,h_.H)<=3));
const f574=(h_,m_="♣")=>((h_.p<=7) && (h_.n(m_)<=2) && (min(h_.S,h_.H)>=4));
const f575=(h_)=>((h_.C>=5) && (h_.D<5));
const f576=(h_)=>((h_.D>=5) && (h_.C<5));
const f577=(h_,M_="♠")=>((h_.p<=7) && (h_.n(M_)>=4));
const f578=(h_,M_="♠")=>((h_.p<=7) && (h_.n(M_)<=2) && (min(h_.C,h_.D)>=3));
const f579=(h_,M_="♥")=>((h_.p<=7) && (h_.n(M_)>=4));
const f580=(h_,M_="♥")=>((h_.p<=7) && (h_.n(M_)<=2) && (min(h_.C,h_.D)>=3));
const f581=(h_)=>((h_.p<=7) && (h_.H>=3) && (h_.H>h_.S));
const f582=(h_)=>((h_.p<=7) && (h_.S>=3) && (h_.S>h_.H));
const f583=(h_)=>((h_.p<=7) && (gelijk(h_.S,h_.H)));
const f584=(h_)=>((8<=h_.p && h_.p<=11) && (h_.H>=4) && (h_.H>h_.S));
const f585=(h_)=>((8<=h_.p && h_.p<=11) && (h_.S>=4) && (h_.S>h_.H));
const f586=(h_)=>(h_.H>h_.S);
const f587=(h_)=>((h_.p<=7) || ((8<=h_.p && h_.p<=11) && (h_.H<=2)));
const f588=(h_)=>plus("2♥: partner past met ♥ of verbetert naar 2♠.",((h_.p>=8)?" Met 2♠ zou je kansen op de manche in ♥ beloven, en daar heb je geen steun.":""));
const f589=(h_)=>((8<=h_.p && h_.p<=11) && (h_.H>=3) && (h_.S<=2));
const f590=(h_)=>(12<=h_.p && h_.p<=15);
const f591=(h_)=>(h_.H>=6);
const f592=(h_)=>(h_.S>=6);
const f593=(h_,M_="♥")=>(((2<=h_.n(M_) && h_.n(M_)<4) && (h_.p<=9)) || ((h_.n(M_)>=4) && (h_.p<=5)));
const f594=(h_,M_="♥")=>(((gelijk(h_.n(M_),3)) && (h_.p>=6))?["Voor 3",M_," heb je een 4 krt. nodig: je speelt 2",M_,"."].join(''):["Te zwak om verder te gaan: je speelt 2",M_,"."].join(''));
const f595=(h_,M_="♥")=>((h_.n(M_)>=4) && (6<=h_.p && h_.p<=9));
const f596=(h_,M_="♥")=>((h_.n(M_)<=2) && (10<=h_.p && h_.p<=14));
const f597=(h_,M_="♥")=>((h_.n(M_)<=1) && (min(h_.C,h_.D)>=3) && (h_.p<=9));
const f598=(h_)=>((h_.C>=4) && (h_.D<4));
const f599=(h_)=>((h_.D>=4) && (h_.C<4));
const f600=(h_,M_="♠")=>(((2<=h_.n(M_) && h_.n(M_)<4) && (h_.p<=9)) || ((h_.n(M_)>=4) && (h_.p<=5)));
const f601=(h_,M_="♠")=>(((gelijk(h_.n(M_),3)) && (h_.p>=6))?["Voor 3",M_," heb je een 4 krt. nodig: je speelt 2",M_,"."].join(''):["Te zwak om verder te gaan: je speelt 2",M_,"."].join(''));
const f602=(h_,M_="♠")=>((h_.n(M_)>=4) && (6<=h_.p && h_.p<=9));
const f603=(h_,M_="♠")=>((h_.n(M_)<=2) && (10<=h_.p && h_.p<=14));
const f604=(h_,M_="♠")=>((h_.n(M_)<=1) && (min(h_.C,h_.D)>=3) && (h_.p<=9));
const f605=(h_)=>((max(h_.l)<=6) && (h_.p<=11));
const f606=(h_)=>(h_.C>h_.D);
const f607=(h_)=>(h_.D>h_.C);
const f608=(h_,X_="♦")=>((h_.n(X_)<=4) && (max(h_.l)<=6));
const f609=(h_,rest_=["♣","♥","♠"])=>(()=>{const u=[];for(const x_ of rest_)if((h_.n(x_)>=4))u.push(x_);return u})();
const f610=(h_,x_="♥",l4_=f609)=>((h_.p<=7) && (gelijk(l4_(h_),[x_])));
const f611=(h_,x_="♠",l4_=f609)=>((h_.p<=7) && (gelijk(l4_(h_),[x_])));
const f612=(h_,l4_=f609,X_="♦")=>((h_.p<=7) && (gelijk(len(l4_(h_)),1)) && ((x=>"♣♦♥♠".indexOf(x))(op(l4_(h_),0))<(x=>"♣♦♥♠".indexOf(x))(X_)));
const f613=(h_,x_="♣",l4_=f609)=>((8<=h_.p && h_.p<=11) && (gelijk(l4_(h_),[x_])));
const f614=(h_,x_="♥",l4_=f609)=>((8<=h_.p && h_.p<=11) && (gelijk(l4_(h_),[x_])));
const f615=(h_,x_="♠",l4_=f609)=>((8<=h_.p && h_.p<=11) && (gelijk(l4_(h_),[x_])));
const f616=(h_,X_="♦")=>((12<=h_.p && h_.p<=15) && h_.bal && h_.st(X_) && (max(h_.S,h_.H)<((!gelijk(X_,"♦"))?4:4)));
const f617=(h_,X_="♦")=>((12<=h_.p && h_.p<=15) && h_.bal && h_.nost(X_) && (max(h_.S,h_.H)<4));
const f618=(h_,x_,rest_=["♣","♥","♠"])=>(gelijk((()=>{const u=[];for(const y_ of rest_)if((h_.n(y_)>=4))u.push(y_);return u})(),[x_]));
const f619=(h_,een4_=f618)=>((h_.p<=7) && een4_(h_,"♣"));
const f620=(h_,X_="♦",y_="♥")=>((11<=h_.p && h_.p<=13) && h_.bal && h_.st(X_) && (h_.n(y_)<=2) && (max(h_.l)<5));
const f621=(h_,X_="♦",y_="♥")=>((14<=h_.p && h_.p<=15) && h_.bal && h_.st(X_) && (h_.n(y_)<=2) && (max(h_.l)<5));
const f622=(h_,X_="♦",y_="♠")=>((11<=h_.p && h_.p<=13) && h_.bal && h_.st(X_) && (h_.n(y_)<=2) && (max(h_.l)<5));
const f623=(h_,X_="♦",y_="♠")=>((14<=h_.p && h_.p<=15) && h_.bal && h_.st(X_) && (h_.n(y_)<=2) && (max(h_.l)<5));
const f624=(h_,X_="♥")=>((h_.n(X_)<=4) && (max(h_.l)<=6));
const f625=(h_,rest_=["♣","♦","♠"])=>(()=>{const u=[];for(const x_ of rest_)if((h_.n(x_)>=4))u.push(x_);return u})();
const f626=(h_,x_="♠",l4_=f625)=>((h_.p<=7) && (gelijk(l4_(h_),[x_])));
const f627=(h_,l4_=f625,X_="♥")=>((h_.p<=7) && (gelijk(len(l4_(h_)),1)) && ((x=>"♣♦♥♠".indexOf(x))(op(l4_(h_),0))<(x=>"♣♦♥♠".indexOf(x))(X_)));
const f628=(h_,x_="♣",l4_=f625)=>((8<=h_.p && h_.p<=11) && (gelijk(l4_(h_),[x_])));
const f629=(h_,x_="♦",l4_=f625)=>((8<=h_.p && h_.p<=11) && (gelijk(l4_(h_),[x_])));
const f630=(h_,x_="♠",l4_=f625)=>((8<=h_.p && h_.p<=11) && (gelijk(l4_(h_),[x_])));
const f631=(h_,X_="♥")=>((12<=h_.p && h_.p<=15) && h_.bal && h_.st(X_) && (max(h_.S,h_.H)<((!gelijk(X_,"♦"))?4:4)));
const f632=(h_,X_="♥")=>((12<=h_.p && h_.p<=15) && h_.bal && h_.nost(X_) && (max(h_.S,h_.H)<4));
const f633=(h_,x_,rest_=["♣","♦","♠"])=>(gelijk((()=>{const u=[];for(const y_ of rest_)if((h_.n(y_)>=4))u.push(y_);return u})(),[x_]));
const f634=(h_,een4_=f633)=>((h_.p<=7) && een4_(h_,"♣"));
const f635=(h_,x_="♦",een4_=f633)=>((h_.p<=7) && een4_(h_,x_));
const f636=(h_,X_="♥",y_="♠")=>((11<=h_.p && h_.p<=13) && h_.bal && h_.st(X_) && (h_.n(y_)<=2) && (max(h_.l)<5));
const f637=(h_,X_="♥",y_="♠")=>((14<=h_.p && h_.p<=15) && h_.bal && h_.st(X_) && (h_.n(y_)<=2) && (max(h_.l)<5));
const f638=(h_,X_="♠")=>((h_.n(X_)<=4) && (max(h_.l)<=6));
const f639=(h_,rest_=["♣","♦","♥"])=>(()=>{const u=[];for(const x_ of rest_)if((h_.n(x_)>=4))u.push(x_);return u})();
const f640=(h_,l4_=f639,X_="♠")=>((h_.p<=7) && (gelijk(len(l4_(h_)),1)) && ((x=>"♣♦♥♠".indexOf(x))(op(l4_(h_),0))<(x=>"♣♦♥♠".indexOf(x))(X_)));
const f641=(h_,x_="♣",l4_=f639)=>((8<=h_.p && h_.p<=11) && (gelijk(l4_(h_),[x_])));
const f642=(h_,x_="♦",l4_=f639)=>((8<=h_.p && h_.p<=11) && (gelijk(l4_(h_),[x_])));
const f643=(h_,x_="♥",l4_=f639)=>((8<=h_.p && h_.p<=11) && (gelijk(l4_(h_),[x_])));
const f644=(h_,X_="♠")=>((12<=h_.p && h_.p<=15) && h_.bal && h_.st(X_) && (max(h_.S,h_.H)<((!gelijk(X_,"♦"))?4:4)));
const f645=(h_,X_="♠")=>((12<=h_.p && h_.p<=15) && h_.bal && h_.nost(X_) && (max(h_.S,h_.H)<4));
const f646=(h_,x_,rest_=["♣","♦","♥"])=>(gelijk((()=>{const u=[];for(const y_ of rest_)if((h_.n(y_)>=4))u.push(y_);return u})(),[x_]));
const f647=(h_,een4_=f646)=>((h_.p<=7) && een4_(h_,"♣"));
const f648=(h_,x_="♦",een4_=f646)=>((h_.p<=7) && een4_(h_,x_));
const f649=(h_,x_="♥",een4_=f646)=>((h_.p<=7) && een4_(h_,x_));
const f650=(h_,kw_)=>(waar(f390(h_))?"1♣":f370(h_,kw_));
const f651=(b_,kw_)=>{var w_=(h_)=>{if((zit(b_,{"2♣":"6-10 pt. met 4/4 of 5/4 in de hoge kleuren: zwakke 2♣.","2♦":"6 krt. hoog en 9-11 pt.: Multi. Dat gaat voor de regel van 20.","1SA":"Evenwichtig met 14-17 pt.","2SA":"Evenwichtig met 20-22 pt.","1♠":"5+ krt. ♠ en genoeg om te openen (12 pt. of de regel van 20).","1♥":"5+ krt. ♥ en genoeg om te openen (12 pt. of de regel van 20).","1♦":"Geen 5 krt. hoog en niet geschikt voor 1SA: 1♦ met 4+ krt. ♦.","1♣":"Geen 5 krt. hoog en niet geschikt voor 1SA: 1♣."}))){return op({"2♣":"6-10 pt. met 4/4 of 5/4 in de hoge kleuren: zwakke 2♣.","2♦":"6 krt. hoog en 9-11 pt.: Multi. Dat gaat voor de regel van 20.","1SA":"Evenwichtig met 14-17 pt.","2SA":"Evenwichtig met 20-22 pt.","1♠":"5+ krt. ♠ en genoeg om te openen (12 pt. of de regel van 20).","1♥":"5+ krt. ♥ en genoeg om te openen (12 pt. of de regel van 20).","1♦":"Geen 5 krt. hoog en niet geschikt voor 1SA: 1♦ met 4+ krt. ♦.","1♣":"Geen 5 krt. hoog en niet geschikt voor 1SA: 1♣."},b_);}if((gelijk(b_,"pas"))){if((waar(kw_) && (max(h_.S,h_.H)>=5) && (h_.p>=6))){return "Kwetsbaar moet een 2♥/2♠-opening 10-11 pt. met een 5 krt. zijn. Hier pas je dus.";}return "Geen openingskracht en geen hand voor een zwakke opening: passen.";}var n_=max(h_.S,h_.H);return plus([n_," krt. ",op(b_,1)," en ",h_.p," pt.: Zwakke 2♥/2♠."].join(''),(waar(kw_)?" Kwetsbaar is dat 10-11 pt. met precies een 5 krt.":" Niet kwetsbaar mag dat met 6-11 pt. en een 5 krt., of 6-8 pt. en een 6 krt."));};return w_;};
const f652=(h_)=>((h_.p<=11) && !waar(h_.r20) && (max(h_.l)<=((h_.p>=6)?5:6)) && !((h_.p>=9) && (max(h_.S,h_.H)>=5)));
const f653=(h_,s_="♣",a_="♦")=>((12<=h_.p && h_.p<=14) && (max(h_.S,h_.H)<5) && (max(h_.l)<=5) && (h_.n(s_)>=((gelijk(s_,"♣"))?3:4)) && (h_.n(s_)>h_.n(a_)));
const f654=(h_,s_="♦",a_="♣")=>((12<=h_.p && h_.p<=14) && (max(h_.S,h_.H)<5) && (max(h_.l)<=5) && (h_.n(s_)>=((gelijk(s_,"♣"))?3:4)) && (h_.n(s_)>h_.n(a_)));
const f655=(h_,s_="♥")=>((12<=h_.p && h_.p<=15) && (gelijk(h_.n(s_),5)) && (max((()=>{const u=[];for(const x_ of "♠♥♦♣")if((!gelijk(x_,s_)))u.push(h_.n(x_));return u})())<=4));
const f656=(h_,s_="♠")=>((12<=h_.p && h_.p<=15) && (gelijk(h_.n(s_),5)) && (max((()=>{const u=[];for(const x_ of "♠♥♦♣")if((!gelijk(x_,s_)))u.push(h_.n(x_));return u})())<=4));
const f657=(h_)=>((15<=h_.p && h_.p<=17) && h_.bal && (max(h_.S,h_.H)<5));
const f658=(h_,s_="♦")=>((6<=h_.p && h_.p<=10) && (gelijk(h_.n(s_),6)) && alle((()=>{const u=[];for(const M_ of "♥♠")if((!gelijk(M_,s_)))u.push((h_.n(M_)<4));return u})()));
const f659=(h_,s_="♥")=>((6<=h_.p && h_.p<=10) && (gelijk(h_.n(s_),6)) && alle((()=>{const u=[];for(const M_ of "♥♠")if((!gelijk(M_,s_)))u.push((h_.n(M_)<4));return u})()));
const f660=(h_,s_="♠")=>((6<=h_.p && h_.p<=10) && (gelijk(h_.n(s_),6)) && alle((()=>{const u=[];for(const M_ of "♥♠")if((!gelijk(M_,s_)))u.push((h_.n(M_)<4));return u})()));
const f661=(h_,z_)=>((h_.p<=8) && (max(h_.l)<=5) && ((zit("SA",z_)) || (h_.n(op(z_,2))<=2)));
const openen=f650,owhy=f651,openhand=f454,stil=f652,OPENT={"(1♣)":f653,"(1♦)":f654,"(1♥)":f655,"(1♠)":f656,"(1SA sterk)":f657,"(2♦ zwak)":f658,"(2♥)":f659,"(2♠)":f660},zstil=f661,als={"(1♣) > dbl > 1♦": "(1♣) > dbl > zonder sprong", "(1♣) > dbl > 2♦": "(1♣) > dbl > met sprong", "(1♣) > dbl > 1♥": "(1♣) > dbl > zonder sprong", "(1♣) > dbl > 2♥": "(1♣) > dbl > met sprong", "(1♣) > dbl > 1♠": "(1♣) > dbl > zonder sprong", "(1♣) > dbl > 2♠": "(1♣) > dbl > met sprong", "(1♣) > dbl > 2♣": "(1♣) > dbl > cuebid", "(1♦) > dbl > 2♣": "(1♦) > dbl > zonder sprong", "(1♦) > dbl > 3♣": "(1♦) > dbl > met sprong", "(1♦) > dbl > 1♥": "(1♦) > dbl > zonder sprong", "(1♦) > dbl > 2♥": "(1♦) > dbl > met sprong", "(1♦) > dbl > 1♠": "(1♦) > dbl > zonder sprong", "(1♦) > dbl > 2♠": "(1♦) > dbl > met sprong", "(1♦) > dbl > 2♦": "(1♦) > dbl > cuebid", "(1♥) > dbl > 2♣": "(1♥) > dbl > zonder sprong", "(1♥) > dbl > 3♣": "(1♥) > dbl > met sprong", "(1♥) > dbl > 2♦": "(1♥) > dbl > zonder sprong", "(1♥) > dbl > 3♦": "(1♥) > dbl > met sprong", "(1♥) > dbl > 1♠": "(1♥) > dbl > zonder sprong", "(1♥) > dbl > 2♠": "(1♥) > dbl > met sprong", "(1♥) > dbl > 2♥": "(1♥) > dbl > cuebid", "(1♠) > dbl > 2♣": "(1♠) > dbl > zonder sprong", "(1♠) > dbl > 3♣": "(1♠) > dbl > met sprong", "(1♠) > dbl > 2♦": "(1♠) > dbl > zonder sprong", "(1♠) > dbl > 3♦": "(1♠) > dbl > met sprong", "(1♠) > dbl > 2♥": "(1♠) > dbl > zonder sprong", "(1♠) > dbl > 3♥": "(1♠) > dbl > met sprong", "(1♠) > dbl > 2♠": "(1♠) > dbl > cuebid", "(1♣) > 1♦ > 2♦": "(1♣) > 1♦ > steun", "(1♣) > 1♦ > 2♣": "(1♣) > 1♦ > cuebid", "(1♣) > 1♦ > 1♥": "(1♣) > 1♦ > nieuwe kleur", "(1♣) > 1♦ > 1♠": "(1♣) > 1♦ > nieuwe kleur", "(1♣) > 1♥ > 2♥": "(1♣) > 1♥ > steun", "(1♣) > 1♥ > 2♣": "(1♣) > 1♥ > cuebid", "(1♣) > 1♥ > 2♦": "(1♣) > 1♥ > nieuwe kleur", "(1♣) > 1♥ > 1♠": "(1♣) > 1♥ > nieuwe kleur", "(1♣) > 1♠ > 2♠": "(1♣) > 1♠ > steun", "(1♣) > 1♠ > 2♣": "(1♣) > 1♠ > cuebid", "(1♣) > 1♠ > 2♦": "(1♣) > 1♠ > nieuwe kleur", "(1♣) > 1♠ > 2♥": "(1♣) > 1♠ > nieuwe kleur", "(1♦) > 1♥ > 2♥": "(1♦) > 1♥ > steun", "(1♦) > 1♥ > 2♦": "(1♦) > 1♥ > cuebid", "(1♦) > 1♥ > 2♣": "(1♦) > 1♥ > nieuwe kleur", "(1♦) > 1♥ > 1♠": "(1♦) > 1♥ > nieuwe kleur", "(1♦) > 1♠ > 2♠": "(1♦) > 1♠ > steun", "(1♦) > 1♠ > 2♦": "(1♦) > 1♠ > cuebid", "(1♦) > 1♠ > 2♣": "(1♦) > 1♠ > nieuwe kleur", "(1♦) > 1♠ > 2♥": "(1♦) > 1♠ > nieuwe kleur", "(1♥) > 1♠ > 2♠": "(1♥) > 1♠ > steun", "(1♥) > 1♠ > 2♥": "(1♥) > 1♠ > cuebid", "(1♥) > 1♠ > 2♣": "(1♥) > 1♠ > nieuwe kleur", "(1♥) > 1♠ > 2♦": "(1♥) > 1♠ > nieuwe kleur", "(1♣) > 1SA > 2♦": "(1♣) > 1SA > bekende kleur", "(1♣) > 1SA > 2♥": "(1♣) > 1SA > onbekende kleur", "(1♣) > 1SA > 2♣": "(1♣) > 1SA > cuebid", "(1♦) > 1SA > 2♣": "(1♦) > 1SA > bekende kleur", "(1♦) > 1SA > 2♥": "(1♦) > 1SA > onbekende kleur", "(1♦) > 1SA > 2♦": "(1♦) > 1SA > cuebid", "(1♥) > 1SA > 2♠": "(1♥) > 1SA > bekende kleur", "(1♥) > 1SA > 2♣": "(1♥) > 1SA > onbekende kleur", "(1♥) > 1SA > 2♥": "(1♥) > 1SA > cuebid", "(1♠) > 1SA > 2♥": "(1♠) > 1SA > bekende kleur", "(1♠) > 1SA > 2♣": "(1♠) > 1SA > onbekende kleur", "(1♠) > 1SA > 2♠": "(1♠) > 1SA > cuebid", "(2♦ zwak) > 2♥ > 3♥": "(2♦ zwak) > 2♥ > steun", "(2♦ zwak) > 2♥ > 3♦": "(2♦ zwak) > 2♥ > cuebid", "(2♦ zwak) > 2♥ > 3♣": "(2♦ zwak) > 2♥ > nieuwe kleur", "(2♦ zwak) > 2♥ > 2♠": "(2♦ zwak) > 2♥ > nieuwe kleur", "(2♦ zwak) > 2♠ > 3♠": "(2♦ zwak) > 2♠ > steun", "(2♦ zwak) > 2♠ > 3♦": "(2♦ zwak) > 2♠ > cuebid", "(2♦ zwak) > 2♠ > 3♣": "(2♦ zwak) > 2♠ > nieuwe kleur", "(2♦ zwak) > 2♠ > 3♥": "(2♦ zwak) > 2♠ > nieuwe kleur", "(2♥) > dbl > 2SA > 3♣ > 3♦": "(2♥) > dbl > 2SA > 3♣ > beste kleur", "(2♥) > 2♠ > 3♠": "(2♥) > 2♠ > steun", "(2♥) > 2♠ > 3♥": "(2♥) > 2♠ > cuebid", "(2♥) > 2♠ > 3♣": "(2♥) > 2♠ > nieuwe kleur", "(2♥) > 2♠ > 3♦": "(2♥) > 2♠ > nieuwe kleur", "(2♠) > dbl > 2SA > 3♣ > 3♦": "(2♠) > dbl > 2SA > 3♣ > beste kleur", "(2♠) > dbl > 2SA > 3♣ > 3♥": "(2♠) > dbl > 2SA > 3♣ > beste kleur"};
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
"2SA":[f112,[["pas",f102,"0-4 pt. zonder lange kleur: passen."],["3♣",f103,"5-9 pt. zonder 5 krt. hoog: via 3♣. Direct 3SA zou 5 krt. ♠ en 4 krt. ♥ tonen."],["3♦",f104,"5+ krt. ♥: Jacoby op 3-niveau, met elke kracht."],["3♥",f105,"5+ krt. ♠: Jacoby op 3-niveau, met elke kracht."],["3♠",f106,"Zwak met een lange lage kleur: partner biedt 4♣, jij past of corrigeert naar 4♦."],["3SA",f107,"Precies 5 krt. ♠ en 4 krt. ♥ met 5-9 pt."],["4♣",f108,"6 krt. ♦ en 8+ pt.: sleminteresse. Met 4♣ laat je openaar ♦ zien."],["4♦",f109,"6 krt. ♥ en 8+ pt.: sleminteresse. Met 4♦ laat je openaar ♥ zien."],["4♥",f110,"6 krt. ♠ en 8+ pt.: sleminteresse. Met 4♥ laat je openaar ♠ zien."],["3♠",f113,f114]]],
"2SA > 3♠ > 4♣":[f117,[["pas",f118,"♣ is je lange kleur en je hebt geen 8 pt.: passen."],["4♥",f119,"6 krt. ♣ en 8+ pt.: 4♥ toont sleminteresse in ♣. Het zegt niets over ♥."],["4♦",f116,"♦ is je lange kleur: corrigeren."]]],
"2SA > 3♦":[f98,[["4♥",f120,"4 krt. ♥ en 22 pt.: sprong."],["3♥",f121,"Gewoon de transfer aannemen."]]],
"1♣":[f122,[["1♥",f123,f124],["1♠",f125,f126],["2♥",f127,"6 krt. ♥ en 6-11 pt.: sprong."],["2♠",f128,"6 krt. ♠ en 6-11 pt.: sprong."],["1♦",f129,"Geen vierkaart hoog en minder dan 12 pt.: 1♦."],["1♦",f130,"12+ pt., 5+ krt. ♦ en een vierkaart hoog: mancheforcing beginnen met 1♦."],["1♦",f131,"16+ pt. zonder vierkaart hoog: 1♦, mancheforcing."],["2♦",f132,"6 krt. ♦ en 6-11 pt.: sprong."],["1SA",f133,"4+ krt. ♣, geen vierkaart hoog en 6-10 pt.: 1SA."],["2♣",f134,"5+ krt. ♣ en 11-12 pt.: de enkele verhoging is de sterke."],["3♣",f135,"5+ krt. ♣ en 0-5 pt.: de sprong is de zwakke."],["2SA",f136,"Evenwichtig, 11-12 pt. en geen vierkaart hoog."],["3SA",f137,"Evenwichtig, 13-15 pt. en geen vierkaart hoog."]]],
"1♦":[f122,[["1♥",f138,f139],["1♠",f140,f141],["2♥",f127,"6 krt. ♥ en 6-11 pt.: sprong."],["2♠",f128,"6 krt. ♠ en 6-11 pt.: sprong."],["2♣",f142,"5+ krt. ♣, 10+ pt. en geen andere vierkaart."],["2♣",f143,"12+ pt. met 5+ krt. ♣ en een vierkaart hoog: mancheforcing beginnen met 2♣."],["3♣",f144,"6 krt. ♣ en 6-11 pt.: sprong."],["1SA",f145,"6-10 pt. en geen vierkaart hoog. Ook met 4 krt. ♦ mee."],["2♦",f146,"4+ krt. ♦ en 11-12 pt.: de enkele verhoging is de sterke."],["3♦",f147,"4+ krt. ♦ en 0-5 pt.: de sprong is de zwakke."],["2SA",f148,"Evenwichtig, 11-12 pt., geen vierkaart hoog en geen ♦-steun."],["3SA",f149,"Evenwichtig, 13-15 pt. en geen vierkaart hoog."]]],
"1♣ > 2♣":[f151,[["2SA",f152,"Gebalanceerd minimum met ♥ en ♠ allebei gestopt."],["2♦",f153,"Je hebt een ♦-stop, maar niet allebei de hoge kleuren gestopt."],["2♥",f154,"Wel een ♥-stop, geen stop in ♦ en ♠."],["2♠",f155,"Wel een ♠-stop, geen stop in ♦ en ♥."],["3♦",f157,"14-15 pt. met een singleton of renonce ♦: splinter."],["3♥",f158,"14-15 pt. met een singleton of renonce ♥: splinter."],["3♠",f159,"14-15 pt. met een singleton of renonce ♠: splinter."]]],
"1♦ > 2♦":[f161,[["2SA",f152,"Gebalanceerd minimum met ♥ en ♠ allebei gestopt."],["2♥",f162,"Wel een ♥-stop, geen ♠-stop."],["2♠",f163,"Wel een ♠-stop, geen ♥-stop."],["3♥",f164,"14-15 pt. met een singleton of renonce ♥: splinter."],["3♠",f165,"14-15 pt. met een singleton of renonce ♠: splinter."]]],
"1♥":[f166,[["2♥",f167,"3+ krt. ♥ en 6-10 pt.: de enkele verhoging."],["3♥",f168,"4+ krt. ♥ en 0-5 pt.: preëmptief."],["4♥",f169,"3+ krt. ♥ en 13-15 pt.: direct de manche."],["4♥",f170,"4+ krt. ♥ en 11-12 pt.: direct de manche."],["2♣",f171,f172],["2♦",f173,f174],["2SA",f175,"Geen fit, evenwichtig en 11-12 pt."],["3SA",f176,"Geen fit, evenwichtig en 13-15 pt."],["3♣",f177,"6 krt. ♣ en geen fit: sprong. Kwetsbaar heb je 8-11 pt. nodig."],["3♦",f178,"6 krt. ♦ en geen fit: sprong. Kwetsbaar heb je 8-11 pt. nodig."],["1♠",f179,"4+ krt. ♠ en geen fit in ♥."],["2♠",f180,"5+ krt. ♠, 10+ pt. en geen fit: sprong naar 2♠."],["1SA",f181,"6-10 pt., geen fit en geen 4 krt. ♠."]]],
"1♠":[f166,[["2♠",f182,"3+ krt. ♠ en 6-10 pt.: de enkele verhoging."],["3♠",f183,"4+ krt. ♠ en 0-5 pt.: preëmptief."],["4♠",f184,"3+ krt. ♠ en 13-15 pt.: direct de manche."],["4♠",f185,"4+ krt. ♠ en 11-12 pt.: direct de manche."],["2♣",f186,f187],["2♦",f188,f189],["2SA",f190,"Geen fit, evenwichtig en 11-12 pt."],["3SA",f191,"Geen fit, evenwichtig en 13-15 pt."],["3♣",f192,"6 krt. ♣ en geen fit: sprong. Kwetsbaar heb je 8-11 pt. nodig."],["3♦",f193,"6 krt. ♦ en geen fit: sprong. Kwetsbaar heb je 8-11 pt. nodig."],["2♥",f194,"5 krt. ♥, 10+ pt. en geen fit in ♠."],["1SA",f195,"6-10 pt. en geen fit in ♠."]]],
"1♥ > 2♥":[f196,[["pas",f199,f201],["3♥",f202,f203],["2SA",f208,f209],["3♣",f210,f212],["3♦",f213,f214],["2♠",f215,f216],["4♥",f217,f218]]],
"1♥ > 2♥ > 2SA":[f167,[["3♥",f220,f221],["4♥",f222,f223]]],
"1♥ > 2♥ > 3♣":[f167,[["4♥",f224,"Hooguit één verliezer in ♣: precies de hulp die partner zoekt, dus de manche."],["4♥",f225,f226],["3♥",f227,f228]]],
"1♥ > 2♥ > 3♦":[f167,[["4♥",f229,"Hooguit één verliezer in ♦: precies de hulp die partner zoekt, dus de manche."],["4♥",f230,f231],["3♥",f232,f233]]],
"1♥ > 2♥ > 2♠":[f167,[["4♥",f234,"Hooguit één verliezer in ♠: precies de hulp die partner zoekt, dus de manche."],["4♥",f235,f236],["3♥",f237,f238]]],
"1♠ > 2♠":[f239,[["pas",f241,f201],["3♠",f242,f243],["2SA",f246,f209],["3♣",f247,f248],["3♦",f249,f250],["3♥",f251,f252],["4♠",f217,f253]]],
"1♠ > 2♠ > 2SA":[f182,[["3♠",f220,f221],["4♠",f222,f223]]],
"1♠ > 2♠ > 3♣":[f182,[["4♠",f224,"Hooguit één verliezer in ♣: precies de hulp die partner zoekt, dus de manche."],["4♠",f225,f226],["3♠",f227,f228]]],
"1♠ > 2♠ > 3♦":[f182,[["4♠",f229,"Hooguit één verliezer in ♦: precies de hulp die partner zoekt, dus de manche."],["4♠",f230,f231],["3♠",f232,f233]]],
"1♠ > 2♠ > 3♥":[f182,[["4♠",f254,"Hooguit één verliezer in ♥: precies de hulp die partner zoekt, dus de manche."],["4♠",f255,f256],["3♠",f257,f258]]],
"1♣ > 1♥ > 1SA":[f262,[["2♥",f260,"5+ krt. ♥ en 6-10 pt.: gewoon 2♥, om te spelen."],["2♣",f264,"5+ krt. ♥ en 11-12 pt.: inviterend, dus via 2♣."],["2♦",f266,"5+ krt. ♥ en 13+ pt.: mancheforcing, dus 2♦."]]],
"1♣ > 1♥ > 1SA > 2♣ > 2♦":[f269,[["2♥",f270,"6+ krt. ♥ en 11-12 pt."],["2SA",f271,"Precies 5 krt. ♥ en 11-12 pt."],["3♣",f272,"5-5 in ♥ en ♣ met 11-12 pt.: inviterend."],["3♦",f273,"5-5 in ♥ en ♦ met 11-12 pt.: inviterend."]]],
"1♣ > 1♥ > 1SA > 2♦":[f274,[["2♥",f275,"3 krt. ♥: de 5-3 fit is gevonden."],["2SA",f276,"Geen 3 krt. ♥."]]],
"1♣ > 1♥ > 1SA > 2♦ > 2SA":[f277,[["3♥",f278,"6+ krt. ♥: nog steeds een mogelijke fit."],["3SA",f279,"Maar 5 krt. ♥ en geen tweede vijfkaart: 3SA."],["3♣",f272,"5-5 in ♥ en ♣."],["3♦",f273,"5-5 in ♥ en ♦."]]],
"1♣ > 1♥ > 2SA > 3♣":[f280,[["3♥",f281,"3 krt. ♥: laten zien."],["3♦",f282,"Geen 3 krt. ♥: 3♦."]]],
"1♣ > 1♠ > 1SA":[f284,[["2♠",f260,"5+ krt. ♠ en 6-10 pt.: gewoon 2♠, om te spelen."],["2♣",f264,"5+ krt. ♠ en 11-12 pt.: inviterend, dus via 2♣."],["2♦",f266,"5+ krt. ♠ en 13+ pt.: mancheforcing, dus 2♦."]]],
"1♣ > 1♠ > 1SA > 2♣ > 2♦":[f289,[["2♠",f290,"6+ krt. ♠ en 11-12 pt."],["2SA",f291,"Precies 5 krt. ♠ en 11-12 pt."],["3♣",f292,"5-5 in ♠ en ♣ met 11-12 pt.: inviterend."],["3♦",f293,"5-5 in ♠ en ♦ met 11-12 pt.: inviterend."]]],
"1♣ > 1♠ > 1SA > 2♦":[f294,[["2♠",f295,"3 krt. ♠: de 5-3 fit is gevonden."],["2SA",f296,"Geen 3 krt. ♠."]]],
"1♣ > 1♠ > 1SA > 2♦ > 2SA":[f297,[["3♠",f298,"6+ krt. ♠: nog steeds een mogelijke fit."],["3SA",f299,"Maar 5 krt. ♠ en geen tweede vijfkaart: 3SA."],["3♣",f292,"5-5 in ♠ en ♣."],["3♦",f293,"5-5 in ♠ en ♦."]]],
"1♣ > 1♠ > 2SA > 3♣":[f300,[["3♠",f301,"3 krt. ♠: die toon je altijd eerst, ook met 4 krt. ♥ erbij."],["3♥",f302,"Geen 3 krt. ♠, wel 4 krt. ♥."],["3♦",f303,"Geen 3 krt. ♠ en geen 4 krt. ♥: 3♦."]]],
"1♦ > 1♥ > 1SA":[f262,[["2♥",f260,"5+ krt. ♥ en 6-10 pt.: gewoon 2♥, om te spelen."],["2♣",f264,"5+ krt. ♥ en 11-12 pt.: inviterend, dus via 2♣."],["2♦",f266,"5+ krt. ♥ en 13+ pt.: mancheforcing, dus 2♦."]]],
"1♦ > 1♥ > 1SA > 2♣ > 2♦":[f269,[["2♥",f270,"6+ krt. ♥ en 11-12 pt."],["2SA",f271,"Precies 5 krt. ♥ en 11-12 pt."],["3♣",f272,"5-5 in ♥ en ♣ met 11-12 pt.: inviterend."],["3♦",f273,"5-5 in ♥ en ♦ met 11-12 pt.: inviterend."]]],
"1♦ > 1♥ > 1SA > 2♦":[f304,[["2♥",f275,"3 krt. ♥: de 5-3 fit is gevonden."],["2SA",f276,"Geen 3 krt. ♥."]]],
"1♦ > 1♥ > 1SA > 2♦ > 2SA":[f277,[["3♥",f278,"6+ krt. ♥: nog steeds een mogelijke fit."],["3SA",f279,"Maar 5 krt. ♥ en geen tweede vijfkaart: 3SA."],["3♣",f272,"5-5 in ♥ en ♣."],["3♦",f273,"5-5 in ♥ en ♦."]]],
"1♦ > 1♥ > 2SA > 3♣":[f305,[["3♥",f281,"3 krt. ♥: laten zien."],["3♦",f282,"Geen 3 krt. ♥: 3♦."]]],
"1♦ > 1♠ > 1SA":[f284,[["2♠",f260,"5+ krt. ♠ en 6-10 pt.: gewoon 2♠, om te spelen."],["2♣",f264,"5+ krt. ♠ en 11-12 pt.: inviterend, dus via 2♣."],["2♦",f266,"5+ krt. ♠ en 13+ pt.: mancheforcing, dus 2♦."]]],
"1♦ > 1♠ > 1SA > 2♣ > 2♦":[f289,[["2♠",f290,"6+ krt. ♠ en 11-12 pt."],["2SA",f291,"Precies 5 krt. ♠ en 11-12 pt."],["3♣",f292,"5-5 in ♠ en ♣ met 11-12 pt.: inviterend."],["3♦",f293,"5-5 in ♠ en ♦ met 11-12 pt.: inviterend."]]],
"1♦ > 1♠ > 1SA > 2♦":[f306,[["2♠",f295,"3 krt. ♠: de 5-3 fit is gevonden."],["2SA",f296,"Geen 3 krt. ♠."]]],
"1♦ > 1♠ > 1SA > 2♦ > 2SA":[f297,[["3♠",f298,"6+ krt. ♠: nog steeds een mogelijke fit."],["3SA",f299,"Maar 5 krt. ♠ en geen tweede vijfkaart: 3SA."],["3♣",f292,"5-5 in ♠ en ♣."],["3♦",f293,"5-5 in ♠ en ♦."]]],
"1♦ > 1♠ > 2SA > 3♣":[f307,[["3♠",f301,"3 krt. ♠: die toon je altijd eerst, ook met 4 krt. ♥ erbij."],["3♥",f302,"Geen 3 krt. ♠, wel 4 krt. ♥."],["3♦",f303,"Geen 3 krt. ♠ en geen 4 krt. ♥: 3♦."]]],
"2♣":[f308,[["2SA",f309,"15+ pt.: vragen naar verdeling en kracht."],["2♥",f310,"Voorkeur voor ♥, met minstens 3 kaarten."],["2♠",f311,"Voorkeur voor ♠, met minstens 3 kaarten."],["2♦",f312,"Geen voorkeur tussen ♥ en ♠: laat openaar kiezen."],["3♣",f313,"6 krt. ♣ en geen steun: om te spelen."],["3♦",f314,"6 krt. ♦ en geen steun: om te spelen."]]],
"2♣ > 2SA":[f315,[["3♣",f316,"6-8 pt. met 5/4 hoog."],["3♦",f317,"6-8 pt. met 4/4 hoog."],["3♥",f318,"9-10 pt. met 5 krt. ♠ en 4 krt. ♥."],["3♠",f319,"9-10 pt. met 4 krt. ♠ en 5 krt. ♥."],["3SA",f320,"9-10 pt. met 4/4 hoog."]]],
"2♦":[f321,[["2♥",f322,"Te weinig voor de manche: vraag met 2♥ welke hoge kleur het is."],["2♥",f323,"Geen steun in ♥ en geen 15+ pt.: gewoon 2♥ als vraag."],["2♠",f324,"Steun in ♥ en 12-14 pt.: heeft partner ♥, dan is de manche kansrijk. Met ♠ mag hij passen."],["2SA",f325,"15+ pt.: vragen naar kleur en kracht."]]],
"2♦ > 2♥":[f326,[["pas",f327,"♥ is je kleur: passen."],["2♠",f328,"♠ is je kleur: corrigeren."]]],
"2♦ > 2♠":[f326,[["pas",f328,"♠ is je kleur: passen."],["3♥",f331,f332],["4♥",f333,f332]]],
"2♦ > 2SA":[f326,[["3♣",f334,"6 krt. ♥ met 9-10 pt."],["3♦",f335,"6 krt. ♠ met 9-10 pt."],["3♥",f336,"6 krt. ♠ met 11 pt. Je biedt de andere kleur, zodat partner leider wordt."],["3♠",f337,"6 krt. ♥ met 11 pt. Je biedt de andere kleur, zodat partner leider wordt."]]],
"2♥":[f338,[["2SA",f339,"15+ pt.: vragen naar kracht en verdeling."],["3♣",f340,"6+ krt. ♣ en hooguit 1 krt. ♥: om te spelen."],["3♦",f341,"6+ krt. ♦ en hooguit 1 krt. ♥: om te spelen."],["2♠",f342,"6+ krt. ♠ en hooguit 1 krt. ♥: om te spelen."]]],
"2♥ > 2SA":[f344,[["3♣",f345,"5 krt. ♥, 6-8 pt. en geen 3 krt. ♠."],["3♦",f346,"5 krt. ♥, 6-8 pt. en 3 krt. ♠."],["3♥",f347,"6 krt. ♥ en 6-8 pt."],["3♠",f348,"5 krt. ♥, 9-11 pt. en 3 krt. ♠."],["3SA",f349,"5 krt. ♥, 9-11 pt. en geen 3 krt. ♠."]]],
"2♠":[f350,[["2SA",f339,"15+ pt.: vragen naar kracht en verdeling."],["3♣",f351,"6+ krt. ♣ en hooguit 1 krt. ♠: om te spelen."],["3♦",f352,"6+ krt. ♦ en hooguit 1 krt. ♠: om te spelen."],["3♥",f353,"6+ krt. ♥ en hooguit 1 krt. ♠: om te spelen."]]],
"2♠ > 2SA":[f355,[["3♣",f356,"5 krt. ♠, 6-8 pt. en geen 3 krt. ♥."],["3♦",f357,"5 krt. ♠, 6-8 pt. en 3 krt. ♥."],["3♠",f358,"6 krt. ♠ en 6-8 pt."],["3♥",f359,"5 krt. ♠, 9-11 pt. en 3 krt. ♥."],["3SA",f360,"5 krt. ♠, 9-11 pt. en geen 3 krt. ♥."]]],
"1SA > 3♦":[f41,[["3♥",f259,"Verplicht: je biedt de volgende kleur."]]],
"1SA > 3♦ > 3♥":[f365,[["3SA",f362,"5 krt. ♥ en 4 krt. ♠ met 10+ pt.: 3SA maakt je verdeling bekend."],["4♣",f363,"5 krt. ♥ en 5 krt. ♣: die tweede kleur bied je nu."],["4♦",f364,"5 krt. ♥ en 5 krt. ♦: die tweede kleur bied je nu."]]],
"1SA > 3♥":[f41,[["3♠",f259,"Verplicht: je biedt de volgende kleur."]]],
"1SA > 3♥ > 3♠":[f368,[["3SA",f367,"5 krt. ♠ en 4 krt. ♥ met 10+ pt.: 3SA maakt je verdeling bekend."],["4♣",f363,"5 krt. ♠ en 5 krt. ♣: die tweede kleur bied je nu."],["4♦",f364,"5 krt. ♠ en 5 krt. ♦: die tweede kleur bied je nu."],["4♥",f92,"5-5 in ♥ en ♠: na 3♥ en 3♠ bied je 4♥."]]],
"1SA > 4SA":[f41,[["pas",f62,"14-15 pt. is een minimum: passen."],["6SA",f339,"16-17 pt. is een maximum: 6SA."]]],
"1♥ > 1♠":[f371,[["2♠",f372,f373],["2♥",f375,"6 krt. ♥, geen steun in ♠ en 11-14 pt.: 2♥."],["3♥",f376,"6 krt. ♥, geen steun in ♠ en 15-17 pt.: 3♥. Partner mag passen."],["2♣",f378,f380],["2♦",f381,f382],["1SA",f383,"12-13 pt., vlak, hooguit 2 krt. ♠ en geen tweede kleur: 1SA."],["3♠",f384,"4 krt. ♠ en 15-17 pt.: steunen met een sprong."],["4♠",f385,"4 krt. ♠ en 18-19 pt.: direct de manche."],["3♣",f387,"5+ krt. ♥ en 4+ krt. ♣ met 18-19 pt.: je tweede kleur met een sprong, mancheforcing."],["3♦",f388,"5+ krt. ♥ en 4+ krt. ♦ met 18-19 pt.: je tweede kleur met een sprong, mancheforcing."]]],
"1♣ > 1♥":[f389,[["2♥",f393,"4 krt. steun in ♥ en 12-14 pt."],["3♥",f394,"4 krt. steun in ♥ en 15-17 pt."],["4♥",f395,"4 krt. steun in ♥ en 18-19 pt."],["1SA",f397,"Evenwichtig met 12-13 pt. en geen passend ander bod: 1SA."],["2SA",f398,"Evenwichtig met 18-19 pt.: 2SA."],["2♣",f400,"6 krt. ♣ en 11-14 pt."],["3♣",f401,"6 krt. ♣ en 15-17 pt."],["3SA",f402,"6 krt. ♣ en 18-19 pt."],["1♠",f403,"4 krt. ♠ en geen 4 krt. ♥: 1♠."],["2♠",f404,"4 krt. ♠ en 18-19 pt.: sprong naar 2♠."],["2♦",f405,"Langere ♣ dan ♦ en 16-19 pt.: reverse."],["2♥",f406,"3 krt. ♥ met een singleton of renonce en 12-14 pt.: ook dan steun je."]]],
"1♣ > 1♠":[f389,[["2♠",f408,"4 krt. steun in ♠ en 12-14 pt."],["3♠",f409,"4 krt. steun in ♠ en 15-17 pt."],["4♠",f410,"4 krt. steun in ♠ en 18-19 pt."],["1SA",f412,"Evenwichtig met 12-13 pt. en geen passend ander bod: 1SA."],["2SA",f413,"Evenwichtig met 18-19 pt.: 2SA."],["2♣",f415,"6 krt. ♣ en 11-14 pt."],["3♣",f416,"6 krt. ♣ en 15-17 pt."],["3SA",f417,"6 krt. ♣ en 18-19 pt."],["2♦",f418,"Langere ♣ dan ♦ en 16-19 pt.: reverse."],["2♥",f419,"5 krt. ♣, 4 krt. ♥ en 16-19 pt.: reverse."],["2♠",f420,"3 krt. ♠ met een singleton of renonce en 12-14 pt.: ook dan steun je."]]],
"1♦ > 1♥":[f421,[["2♥",f393,"4 krt. steun in ♥ en 12-14 pt."],["3♥",f394,"4 krt. steun in ♥ en 15-17 pt."],["4♥",f395,"4 krt. steun in ♥ en 18-19 pt."],["1SA",f397,"Evenwichtig met 12-13 pt. en geen passend ander bod: 1SA."],["2SA",f398,"Evenwichtig met 18-19 pt.: 2SA."],["2♦",f423,"6 krt. ♦ en 11-14 pt."],["3♦",f424,"6 krt. ♦ en 15-17 pt."],["3SA",f425,"6 krt. ♦ en 18-19 pt."],["1♠",f403,"4 krt. ♠ en geen 4 krt. ♥: 1♠."],["2♠",f404,"4 krt. ♠ en 18-19 pt.: sprong naar 2♠."],["2♣",f426,"5 krt. ♦ en 4 krt. ♣: je tweede kleur."],["2♥",f406,"3 krt. ♥ met een singleton of renonce en 12-14 pt.: ook dan steun je."]]],
"1♦ > 1♠":[f421,[["2♠",f408,"4 krt. steun in ♠ en 12-14 pt."],["3♠",f409,"4 krt. steun in ♠ en 15-17 pt."],["4♠",f410,"4 krt. steun in ♠ en 18-19 pt."],["1SA",f412,"Evenwichtig met 12-13 pt. en geen passend ander bod: 1SA."],["2SA",f413,"Evenwichtig met 18-19 pt.: 2SA."],["2♦",f428,"6 krt. ♦ en 11-14 pt."],["3♦",f429,"6 krt. ♦ en 15-17 pt."],["3SA",f430,"6 krt. ♦ en 18-19 pt."],["2♣",f431,"5 krt. ♦ en 4 krt. ♣: je tweede kleur."],["2♥",f432,"5 krt. ♦, 4 krt. ♥ en 16-19 pt.: reverse."],["2♠",f420,"3 krt. ♠ met een singleton of renonce en 12-14 pt.: ook dan steun je."]]],
"1♣ > 1♦":[f433,[["1♥",f435,"4 krt. ♥, minstens 5 krt. ♣ en 16-19 pt.: forcing."],["1♠",f436,"4 krt. ♠, minstens 5 krt. ♣ en 16-19 pt.: forcing."],["1SA",f437,f438],["2♣",f439,"5 krt. ♣ met een singleton of renonce en 11-15 pt.: 2♣."],["2♣",f440,"6 krt. ♣ en 11-15 pt.: 2♣."],["3♣",f441,"6 krt. ♣ en 15-17 pt.: 3♣."],["3SA",f442,"6 krt. ♣ en 18-19 pt.: 3SA."]]],
"1♦ > 2♣":[f443,[["2♦",f444,"6 krt. ♦ en 11-14 pt.: 2♦."],["2♥",f445,"4 krt. ♥, langere ♦ en 16-19 pt.: reverse, rondeforcing."],["2♠",f446,"4 krt. ♠, langere ♦ en 16-19 pt.: reverse, rondeforcing."],["2SA",f447,"Evenwichtig met 12-13 pt.: 2SA. Partner mag passen."],["3♦",f448,"6 krt. ♦ en 15-17 pt.: 3♦, mancheforcing."],["3SA",f449,"6 krt. ♦ en 18-19 pt.: 3SA."],["2♠",f450,"6 krt. ♦, een sterke 3 krt. ♠ en minstens 15 pt.: 2♠, rondeforcing. Heeft partner dekking in ♥, dan kan het nog 3SA worden."]]],
"2♣ > 2♦":[f315,[["2♥",f451,f452],["2♠",f453,"♠ is je langste hoge kleur."]]],
"1♣ > 1♥ > 2♥":[f456,[["pas",f457,f458],["3♥",f459,f460],["4♥",f461,f462]]],
"1♣ > 1♥ > 2♥ > 3♥":[f463,[["pas",f464,f465],["4♥",f461,f466]]],
"1♣ > 1♠ > 2♠":[f467,[["pas",f457,f458],["3♠",f459,f468],["4♠",f461,f469]]],
"1♣ > 1♠ > 2♠ > 3♠":[f470,[["pas",f464,f465],["4♠",f461,f471]]],
"1♦ > 1♥ > 2♥":[f472,[["pas",f457,f458],["3♥",f459,f460],["4♥",f461,f462]]],
"1♦ > 1♥ > 2♥ > 3♥":[f473,[["pas",f464,f465],["4♥",f461,f466]]],
"1♦ > 1♠ > 2♠":[f474,[["pas",f457,f458],["3♠",f459,f468],["4♠",f461,f469]]],
"1♦ > 1♠ > 2♠ > 3♠":[f475,[["pas",f464,f465],["4♠",f461,f471]]],
"2SA > 3♠ > 4♣ > 4SA":[f98,[["5♣",f477,f478],["5♦",f479,f478],["5♥",f480,f478],["5♠",f481,f478]]]};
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
"2SA":[f112,[["pas",f102,"0-4 pt. zonder lange kleur: passen."],["3♣",f103,"5-9 pt. zonder 5 krt. hoog: via 3♣. Direct 3SA zou 5 krt. ♠ en 4 krt. ♥ tonen."],["3♦",f104,"5+ krt. ♥: Jacoby op 3-niveau, met elke kracht."],["3♥",f105,"5+ krt. ♠: Jacoby op 3-niveau, met elke kracht."],["3♠",f106,"Zwak met een lange lage kleur: partner biedt 4♣, jij past of corrigeert naar 4♦."],["3SA",f107,"Precies 5 krt. ♠ en 4 krt. ♥ met 5-9 pt."],["4♣",f108,"6 krt. ♦ en 8+ pt.: sleminteresse. Met 4♣ laat je openaar ♦ zien."],["4♦",f109,"6 krt. ♥ en 8+ pt.: sleminteresse. Met 4♦ laat je openaar ♥ zien."],["4♥",f110,"6 krt. ♠ en 8+ pt.: sleminteresse. Met 4♥ laat je openaar ♠ zien."],["3♠",f113,f114]],null],
"2SA > 3♠ > 4♣":[f117,[["pas",f118,"♣ is je lange kleur en je hebt geen 8 pt.: passen."],["4♥",f119,"6 krt. ♣ en 8+ pt.: 4♥ toont sleminteresse in ♣. Het zegt niets over ♥."],["4♦",f116,"♦ is je lange kleur: corrigeren."]],null],
"2SA > 3♦":[f98,[["4♥",f120,"4 krt. ♥ en 22 pt.: sprong."],["3♥",f121,"Gewoon de transfer aannemen."]],null],
"1♣":[f122,[["1♥",f123,f124],["1♠",f125,f126],["2♥",f127,"6 krt. ♥ en 6-11 pt.: sprong."],["2♠",f128,"6 krt. ♠ en 6-11 pt.: sprong."],["1♦",f129,"Geen vierkaart hoog en minder dan 12 pt.: 1♦."],["1♦",f130,"12+ pt., 5+ krt. ♦ en een vierkaart hoog: mancheforcing beginnen met 1♦."],["1♦",f131,"16+ pt. zonder vierkaart hoog: 1♦, mancheforcing."],["2♦",f132,"6 krt. ♦ en 6-11 pt.: sprong."],["1SA",f133,"4+ krt. ♣, geen vierkaart hoog en 6-10 pt.: 1SA."],["2♣",f134,"5+ krt. ♣ en 11-12 pt.: de enkele verhoging is de sterke."],["3♣",f135,"5+ krt. ♣ en 0-5 pt.: de sprong is de zwakke."],["2SA",f136,"Evenwichtig, 11-12 pt. en geen vierkaart hoog."],["3SA",f137,"Evenwichtig, 13-15 pt. en geen vierkaart hoog."]],null],
"1♦":[f122,[["1♥",f138,f139],["1♠",f140,f141],["2♥",f127,"6 krt. ♥ en 6-11 pt.: sprong."],["2♠",f128,"6 krt. ♠ en 6-11 pt.: sprong."],["2♣",f142,"5+ krt. ♣, 10+ pt. en geen andere vierkaart."],["2♣",f143,"12+ pt. met 5+ krt. ♣ en een vierkaart hoog: mancheforcing beginnen met 2♣."],["3♣",f144,"6 krt. ♣ en 6-11 pt.: sprong."],["1SA",f145,"6-10 pt. en geen vierkaart hoog. Ook met 4 krt. ♦ mee."],["2♦",f146,"4+ krt. ♦ en 11-12 pt.: de enkele verhoging is de sterke."],["3♦",f147,"4+ krt. ♦ en 0-5 pt.: de sprong is de zwakke."],["2SA",f148,"Evenwichtig, 11-12 pt., geen vierkaart hoog en geen ♦-steun."],["3SA",f149,"Evenwichtig, 13-15 pt. en geen vierkaart hoog."]],null],
"1♣ > 2♣":[f151,[["2SA",f152,"Gebalanceerd minimum met ♥ en ♠ allebei gestopt."],["2♦",f153,"Je hebt een ♦-stop, maar niet allebei de hoge kleuren gestopt."],["2♥",f154,"Wel een ♥-stop, geen stop in ♦ en ♠."],["2♠",f155,"Wel een ♠-stop, geen stop in ♦ en ♥."],["3♦",f157,"14-15 pt. met een singleton of renonce ♦: splinter."],["3♥",f158,"14-15 pt. met een singleton of renonce ♥: splinter."],["3♠",f159,"14-15 pt. met een singleton of renonce ♠: splinter."]],null],
"1♦ > 2♦":[f161,[["2SA",f152,"Gebalanceerd minimum met ♥ en ♠ allebei gestopt."],["2♥",f162,"Wel een ♥-stop, geen ♠-stop."],["2♠",f163,"Wel een ♠-stop, geen ♥-stop."],["3♥",f164,"14-15 pt. met een singleton of renonce ♥: splinter."],["3♠",f165,"14-15 pt. met een singleton of renonce ♠: splinter."]],null],
"1♥":[f166,[["2♥",f167,"3+ krt. ♥ en 6-10 pt.: de enkele verhoging."],["3♥",f168,"4+ krt. ♥ en 0-5 pt.: preëmptief."],["4♥",f169,"3+ krt. ♥ en 13-15 pt.: direct de manche."],["4♥",f170,"4+ krt. ♥ en 11-12 pt.: direct de manche."],["2♣",f171,f172],["2♦",f173,f174],["2SA",f175,"Geen fit, evenwichtig en 11-12 pt."],["3SA",f176,"Geen fit, evenwichtig en 13-15 pt."],["3♣",f177,"6 krt. ♣ en geen fit: sprong. Kwetsbaar heb je 8-11 pt. nodig."],["3♦",f178,"6 krt. ♦ en geen fit: sprong. Kwetsbaar heb je 8-11 pt. nodig."],["1♠",f179,"4+ krt. ♠ en geen fit in ♥."],["2♠",f180,"5+ krt. ♠, 10+ pt. en geen fit: sprong naar 2♠."],["1SA",f181,"6-10 pt., geen fit en geen 4 krt. ♠."]],null],
"1♠":[f166,[["2♠",f182,"3+ krt. ♠ en 6-10 pt.: de enkele verhoging."],["3♠",f183,"4+ krt. ♠ en 0-5 pt.: preëmptief."],["4♠",f184,"3+ krt. ♠ en 13-15 pt.: direct de manche."],["4♠",f185,"4+ krt. ♠ en 11-12 pt.: direct de manche."],["2♣",f186,f187],["2♦",f188,f189],["2SA",f190,"Geen fit, evenwichtig en 11-12 pt."],["3SA",f191,"Geen fit, evenwichtig en 13-15 pt."],["3♣",f192,"6 krt. ♣ en geen fit: sprong. Kwetsbaar heb je 8-11 pt. nodig."],["3♦",f193,"6 krt. ♦ en geen fit: sprong. Kwetsbaar heb je 8-11 pt. nodig."],["2♥",f194,"5 krt. ♥, 10+ pt. en geen fit in ♠."],["1SA",f195,"6-10 pt. en geen fit in ♠."]],null],
"1♥ > 2♥":[f196,[["pas",f199,f201],["3♥",f202,f203],["2SA",f208,f209],["3♣",f210,f212],["3♦",f213,f214],["2♠",f215,f216],["4♥",f217,f218]],null],
"1♥ > 2♥ > 2SA":[f167,[["3♥",f220,f221],["4♥",f222,f223]],null],
"1♥ > 2♥ > 3♣":[f167,[["4♥",f224,"Hooguit één verliezer in ♣: precies de hulp die partner zoekt, dus de manche."],["4♥",f225,f226],["3♥",f227,f228]],null],
"1♥ > 2♥ > 3♦":[f167,[["4♥",f229,"Hooguit één verliezer in ♦: precies de hulp die partner zoekt, dus de manche."],["4♥",f230,f231],["3♥",f232,f233]],null],
"1♥ > 2♥ > 2♠":[f167,[["4♥",f234,"Hooguit één verliezer in ♠: precies de hulp die partner zoekt, dus de manche."],["4♥",f235,f236],["3♥",f237,f238]],null],
"1♠ > 2♠":[f239,[["pas",f241,f201],["3♠",f242,f243],["2SA",f246,f209],["3♣",f247,f248],["3♦",f249,f250],["3♥",f251,f252],["4♠",f217,f253]],null],
"1♠ > 2♠ > 2SA":[f182,[["3♠",f220,f221],["4♠",f222,f223]],null],
"1♠ > 2♠ > 3♣":[f182,[["4♠",f224,"Hooguit één verliezer in ♣: precies de hulp die partner zoekt, dus de manche."],["4♠",f225,f226],["3♠",f227,f228]],null],
"1♠ > 2♠ > 3♦":[f182,[["4♠",f229,"Hooguit één verliezer in ♦: precies de hulp die partner zoekt, dus de manche."],["4♠",f230,f231],["3♠",f232,f233]],null],
"1♠ > 2♠ > 3♥":[f182,[["4♠",f254,"Hooguit één verliezer in ♥: precies de hulp die partner zoekt, dus de manche."],["4♠",f255,f256],["3♠",f257,f258]],null],
"1♣ > 1♥ > 1SA":[f259,[["2♥",f263,"5+ krt. ♥ en 6-10 pt.: gewoon 2♥, om te spelen."],["2♣",f265,"5+ krt. ♥ en 11-12 pt.: inviterend, dus via 2♣."],["2♦",f267,"5+ krt. ♥ en 13+ pt.: mancheforcing, dus 2♦."],["pas",f268,"6-10 pt. en maar 4 krt. ♥: je speelt 1SA."]],null],
"1♣ > 1♥ > 1SA > 2♣ > 2♦":[f269,[["2♥",f270,"6+ krt. ♥ en 11-12 pt."],["2SA",f271,"Precies 5 krt. ♥ en 11-12 pt."],["3♣",f272,"5-5 in ♥ en ♣ met 11-12 pt.: inviterend."],["3♦",f273,"5-5 in ♥ en ♦ met 11-12 pt.: inviterend."]],null],
"1♣ > 1♥ > 1SA > 2♦":[f274,[["2♥",f275,"3 krt. ♥: de 5-3 fit is gevonden."],["2SA",f276,"Geen 3 krt. ♥."]],null],
"1♣ > 1♥ > 1SA > 2♦ > 2SA":[f277,[["3♥",f278,"6+ krt. ♥: nog steeds een mogelijke fit."],["3SA",f279,"Maar 5 krt. ♥ en geen tweede vijfkaart: 3SA."],["3♣",f272,"5-5 in ♥ en ♣."],["3♦",f273,"5-5 in ♥ en ♦."]],null],
"1♣ > 1♥ > 2SA > 3♣":[f280,[["3♥",f281,"3 krt. ♥: laten zien."],["3♦",f282,"Geen 3 krt. ♥: 3♦."]],null],
"1♣ > 1♠ > 1SA":[f259,[["2♠",f285,"5+ krt. ♠ en 6-10 pt.: gewoon 2♠, om te spelen."],["2♣",f286,"5+ krt. ♠ en 11-12 pt.: inviterend, dus via 2♣."],["2♦",f287,"5+ krt. ♠ en 13+ pt.: mancheforcing, dus 2♦."],["pas",f288,"6-10 pt. en maar 4 krt. ♠: je speelt 1SA."]],null],
"1♣ > 1♠ > 1SA > 2♣ > 2♦":[f289,[["2♠",f290,"6+ krt. ♠ en 11-12 pt."],["2SA",f291,"Precies 5 krt. ♠ en 11-12 pt."],["3♣",f292,"5-5 in ♠ en ♣ met 11-12 pt.: inviterend."],["3♦",f293,"5-5 in ♠ en ♦ met 11-12 pt.: inviterend."]],null],
"1♣ > 1♠ > 1SA > 2♦":[f294,[["2♠",f295,"3 krt. ♠: de 5-3 fit is gevonden."],["2SA",f296,"Geen 3 krt. ♠."]],null],
"1♣ > 1♠ > 1SA > 2♦ > 2SA":[f297,[["3♠",f298,"6+ krt. ♠: nog steeds een mogelijke fit."],["3SA",f299,"Maar 5 krt. ♠ en geen tweede vijfkaart: 3SA."],["3♣",f292,"5-5 in ♠ en ♣."],["3♦",f293,"5-5 in ♠ en ♦."]],null],
"1♣ > 1♠ > 2SA > 3♣":[f300,[["3♠",f301,"3 krt. ♠: die toon je altijd eerst, ook met 4 krt. ♥ erbij."],["3♥",f302,"Geen 3 krt. ♠, wel 4 krt. ♥."],["3♦",f303,"Geen 3 krt. ♠ en geen 4 krt. ♥: 3♦."]],null],
"1♦ > 1♥ > 1SA":[f259,[["2♥",f263,"5+ krt. ♥ en 6-10 pt.: gewoon 2♥, om te spelen."],["2♣",f265,"5+ krt. ♥ en 11-12 pt.: inviterend, dus via 2♣."],["2♦",f267,"5+ krt. ♥ en 13+ pt.: mancheforcing, dus 2♦."],["pas",f268,"6-10 pt. en maar 4 krt. ♥: je speelt 1SA."]],null],
"1♦ > 1♥ > 1SA > 2♣ > 2♦":[f269,[["2♥",f270,"6+ krt. ♥ en 11-12 pt."],["2SA",f271,"Precies 5 krt. ♥ en 11-12 pt."],["3♣",f272,"5-5 in ♥ en ♣ met 11-12 pt.: inviterend."],["3♦",f273,"5-5 in ♥ en ♦ met 11-12 pt.: inviterend."]],null],
"1♦ > 1♥ > 1SA > 2♦":[f304,[["2♥",f275,"3 krt. ♥: de 5-3 fit is gevonden."],["2SA",f276,"Geen 3 krt. ♥."]],null],
"1♦ > 1♥ > 1SA > 2♦ > 2SA":[f277,[["3♥",f278,"6+ krt. ♥: nog steeds een mogelijke fit."],["3SA",f279,"Maar 5 krt. ♥ en geen tweede vijfkaart: 3SA."],["3♣",f272,"5-5 in ♥ en ♣."],["3♦",f273,"5-5 in ♥ en ♦."]],null],
"1♦ > 1♥ > 2SA > 3♣":[f305,[["3♥",f281,"3 krt. ♥: laten zien."],["3♦",f282,"Geen 3 krt. ♥: 3♦."]],null],
"1♦ > 1♠ > 1SA":[f259,[["2♠",f285,"5+ krt. ♠ en 6-10 pt.: gewoon 2♠, om te spelen."],["2♣",f286,"5+ krt. ♠ en 11-12 pt.: inviterend, dus via 2♣."],["2♦",f287,"5+ krt. ♠ en 13+ pt.: mancheforcing, dus 2♦."],["pas",f288,"6-10 pt. en maar 4 krt. ♠: je speelt 1SA."]],null],
"1♦ > 1♠ > 1SA > 2♣ > 2♦":[f289,[["2♠",f290,"6+ krt. ♠ en 11-12 pt."],["2SA",f291,"Precies 5 krt. ♠ en 11-12 pt."],["3♣",f292,"5-5 in ♠ en ♣ met 11-12 pt.: inviterend."],["3♦",f293,"5-5 in ♠ en ♦ met 11-12 pt.: inviterend."]],null],
"1♦ > 1♠ > 1SA > 2♦":[f306,[["2♠",f295,"3 krt. ♠: de 5-3 fit is gevonden."],["2SA",f296,"Geen 3 krt. ♠."]],null],
"1♦ > 1♠ > 1SA > 2♦ > 2SA":[f297,[["3♠",f298,"6+ krt. ♠: nog steeds een mogelijke fit."],["3SA",f299,"Maar 5 krt. ♠ en geen tweede vijfkaart: 3SA."],["3♣",f292,"5-5 in ♠ en ♣."],["3♦",f293,"5-5 in ♠ en ♦."]],null],
"1♦ > 1♠ > 2SA > 3♣":[f307,[["3♠",f301,"3 krt. ♠: die toon je altijd eerst, ook met 4 krt. ♥ erbij."],["3♥",f302,"Geen 3 krt. ♠, wel 4 krt. ♥."],["3♦",f303,"Geen 3 krt. ♠ en geen 4 krt. ♥: 3♦."]],null],
"2♣":[f308,[["2SA",f309,"15+ pt.: vragen naar verdeling en kracht."],["2♥",f310,"Voorkeur voor ♥, met minstens 3 kaarten."],["2♠",f311,"Voorkeur voor ♠, met minstens 3 kaarten."],["2♦",f312,"Geen voorkeur tussen ♥ en ♠: laat openaar kiezen."],["3♣",f313,"6 krt. ♣ en geen steun: om te spelen."],["3♦",f314,"6 krt. ♦ en geen steun: om te spelen."]],null],
"2♣ > 2SA":[f315,[["3♣",f316,"6-8 pt. met 5/4 hoog."],["3♦",f317,"6-8 pt. met 4/4 hoog."],["3♥",f318,"9-10 pt. met 5 krt. ♠ en 4 krt. ♥."],["3♠",f319,"9-10 pt. met 4 krt. ♠ en 5 krt. ♥."],["3SA",f320,"9-10 pt. met 4/4 hoog."]],null],
"2♦":[f321,[["2♥",f322,"Te weinig voor de manche: vraag met 2♥ welke hoge kleur het is."],["2♥",f323,"Geen steun in ♥ en geen 15+ pt.: gewoon 2♥ als vraag."],["2♠",f324,"Steun in ♥ en 12-14 pt.: heeft partner ♥, dan is de manche kansrijk. Met ♠ mag hij passen."],["2SA",f325,"15+ pt.: vragen naar kleur en kracht."]],null],
"2♦ > 2♥":[f326,[["pas",f327,"♥ is je kleur: passen."],["2♠",f328,"♠ is je kleur: corrigeren."]],null],
"2♦ > 2♠":[f326,[["pas",f328,"♠ is je kleur: passen."],["3♥",f331,f332],["4♥",f333,f332]],null],
"2♦ > 2SA":[f326,[["3♣",f334,"6 krt. ♥ met 9-10 pt."],["3♦",f335,"6 krt. ♠ met 9-10 pt."],["3♥",f336,"6 krt. ♠ met 11 pt. Je biedt de andere kleur, zodat partner leider wordt."],["3♠",f337,"6 krt. ♥ met 11 pt. Je biedt de andere kleur, zodat partner leider wordt."]],null],
"2♥":[f338,[["2SA",f339,"15+ pt.: vragen naar kracht en verdeling."],["3♣",f340,"6+ krt. ♣ en hooguit 1 krt. ♥: om te spelen."],["3♦",f341,"6+ krt. ♦ en hooguit 1 krt. ♥: om te spelen."],["2♠",f342,"6+ krt. ♠ en hooguit 1 krt. ♥: om te spelen."],["pas",f343,"Hooguit 2 krt. ♥ en geen 15 pt.: geen geschikte verhoging, dus passen."]],null],
"2♥ > 2SA":[f344,[["3♣",f345,"5 krt. ♥, 6-8 pt. en geen 3 krt. ♠."],["3♦",f346,"5 krt. ♥, 6-8 pt. en 3 krt. ♠."],["3♥",f347,"6 krt. ♥ en 6-8 pt."],["3♠",f348,"5 krt. ♥, 9-11 pt. en 3 krt. ♠."],["3SA",f349,"5 krt. ♥, 9-11 pt. en geen 3 krt. ♠."]],null],
"2♠":[f350,[["2SA",f339,"15+ pt.: vragen naar kracht en verdeling."],["3♣",f351,"6+ krt. ♣ en hooguit 1 krt. ♠: om te spelen."],["3♦",f352,"6+ krt. ♦ en hooguit 1 krt. ♠: om te spelen."],["3♥",f353,"6+ krt. ♥ en hooguit 1 krt. ♠: om te spelen."],["pas",f354,"Hooguit 2 krt. ♠ en geen 15 pt.: geen geschikte verhoging, dus passen."]],null],
"2♠ > 2SA":[f355,[["3♣",f356,"5 krt. ♠, 6-8 pt. en geen 3 krt. ♥."],["3♦",f357,"5 krt. ♠, 6-8 pt. en 3 krt. ♥."],["3♠",f358,"6 krt. ♠ en 6-8 pt."],["3♥",f359,"5 krt. ♠, 9-11 pt. en 3 krt. ♥."],["3SA",f360,"5 krt. ♠, 9-11 pt. en geen 3 krt. ♥."]],null],
"1SA > 3♦":[f41,[["3♥",f259,"Verplicht: je biedt de volgende kleur."]],null],
"1SA > 3♦ > 3♥":[f365,[["3SA",f362,"5 krt. ♥ en 4 krt. ♠ met 10+ pt.: 3SA maakt je verdeling bekend."],["4♣",f363,"5 krt. ♥ en 5 krt. ♣: die tweede kleur bied je nu."],["4♦",f364,"5 krt. ♥ en 5 krt. ♦: die tweede kleur bied je nu."]],null],
"1SA > 3♥":[f41,[["3♠",f259,"Verplicht: je biedt de volgende kleur."]],null],
"1SA > 3♥ > 3♠":[f368,[["3SA",f367,"5 krt. ♠ en 4 krt. ♥ met 10+ pt.: 3SA maakt je verdeling bekend."],["4♣",f363,"5 krt. ♠ en 5 krt. ♣: die tweede kleur bied je nu."],["4♦",f364,"5 krt. ♠ en 5 krt. ♦: die tweede kleur bied je nu."],["4♥",f92,"5-5 in ♥ en ♠: na 3♥ en 3♠ bied je 4♥."]],null],
"1SA > 4SA":[f41,[["pas",f62,"14-15 pt. is een minimum: passen."],["6SA",f339,"16-17 pt. is een maximum: 6SA."]],null],
"1♥ > 1♠":[f371,[["2♠",f372,f373],["2♥",f375,"6 krt. ♥, geen steun in ♠ en 11-14 pt.: 2♥."],["3♥",f376,"6 krt. ♥, geen steun in ♠ en 15-17 pt.: 3♥. Partner mag passen."],["2♣",f378,f380],["2♦",f381,f382],["1SA",f383,"12-13 pt., vlak, hooguit 2 krt. ♠ en geen tweede kleur: 1SA."],["3♠",f384,"4 krt. ♠ en 15-17 pt.: steunen met een sprong."],["4♠",f385,"4 krt. ♠ en 18-19 pt.: direct de manche."],["3♣",f387,"5+ krt. ♥ en 4+ krt. ♣ met 18-19 pt.: je tweede kleur met een sprong, mancheforcing."],["3♦",f388,"5+ krt. ♥ en 4+ krt. ♦ met 18-19 pt.: je tweede kleur met een sprong, mancheforcing."]],null],
"1♣ > 1♥":[f391,[["2♥",f393,"4 krt. steun in ♥ en 12-14 pt."],["3♥",f394,"4 krt. steun in ♥ en 15-17 pt."],["4♥",f395,"4 krt. steun in ♥ en 18-19 pt."],["1SA",f397,"Evenwichtig met 12-13 pt. en geen passend ander bod: 1SA."],["2SA",f398,"Evenwichtig met 18-19 pt.: 2SA."],["2♣",f400,"6 krt. ♣ en 11-14 pt."],["3♣",f401,"6 krt. ♣ en 15-17 pt."],["3SA",f402,"6 krt. ♣ en 18-19 pt."],["1♠",f403,"4 krt. ♠ en geen 4 krt. ♥: 1♠."],["2♠",f404,"4 krt. ♠ en 18-19 pt.: sprong naar 2♠."],["2♦",f405,"Langere ♣ dan ♦ en 16-19 pt.: reverse."],["2♥",f406,"3 krt. ♥ met een singleton of renonce en 12-14 pt.: ook dan steun je."]],null],
"1♣ > 1♠":[f391,[["2♠",f408,"4 krt. steun in ♠ en 12-14 pt."],["3♠",f409,"4 krt. steun in ♠ en 15-17 pt."],["4♠",f410,"4 krt. steun in ♠ en 18-19 pt."],["1SA",f412,"Evenwichtig met 12-13 pt. en geen passend ander bod: 1SA."],["2SA",f413,"Evenwichtig met 18-19 pt.: 2SA."],["2♣",f415,"6 krt. ♣ en 11-14 pt."],["3♣",f416,"6 krt. ♣ en 15-17 pt."],["3SA",f417,"6 krt. ♣ en 18-19 pt."],["2♦",f418,"Langere ♣ dan ♦ en 16-19 pt.: reverse."],["2♥",f419,"5 krt. ♣, 4 krt. ♥ en 16-19 pt.: reverse."],["2♠",f420,"3 krt. ♠ met een singleton of renonce en 12-14 pt.: ook dan steun je."]],null],
"1♦ > 1♥":[f421,[["2♥",f393,"4 krt. steun in ♥ en 12-14 pt."],["3♥",f394,"4 krt. steun in ♥ en 15-17 pt."],["4♥",f395,"4 krt. steun in ♥ en 18-19 pt."],["1SA",f397,"Evenwichtig met 12-13 pt. en geen passend ander bod: 1SA."],["2SA",f398,"Evenwichtig met 18-19 pt.: 2SA."],["2♦",f423,"6 krt. ♦ en 11-14 pt."],["3♦",f424,"6 krt. ♦ en 15-17 pt."],["3SA",f425,"6 krt. ♦ en 18-19 pt."],["1♠",f403,"4 krt. ♠ en geen 4 krt. ♥: 1♠."],["2♠",f404,"4 krt. ♠ en 18-19 pt.: sprong naar 2♠."],["2♣",f426,"5 krt. ♦ en 4 krt. ♣: je tweede kleur."],["2♥",f406,"3 krt. ♥ met een singleton of renonce en 12-14 pt.: ook dan steun je."]],null],
"1♦ > 1♠":[f421,[["2♠",f408,"4 krt. steun in ♠ en 12-14 pt."],["3♠",f409,"4 krt. steun in ♠ en 15-17 pt."],["4♠",f410,"4 krt. steun in ♠ en 18-19 pt."],["1SA",f412,"Evenwichtig met 12-13 pt. en geen passend ander bod: 1SA."],["2SA",f413,"Evenwichtig met 18-19 pt.: 2SA."],["2♦",f428,"6 krt. ♦ en 11-14 pt."],["3♦",f429,"6 krt. ♦ en 15-17 pt."],["3SA",f430,"6 krt. ♦ en 18-19 pt."],["2♣",f431,"5 krt. ♦ en 4 krt. ♣: je tweede kleur."],["2♥",f432,"5 krt. ♦, 4 krt. ♥ en 16-19 pt.: reverse."],["2♠",f420,"3 krt. ♠ met een singleton of renonce en 12-14 pt.: ook dan steun je."]],null],
"1♣ > 1♦":[f434,[["1♥",f435,"4 krt. ♥, minstens 5 krt. ♣ en 16-19 pt.: forcing."],["1♠",f436,"4 krt. ♠, minstens 5 krt. ♣ en 16-19 pt.: forcing."],["1SA",f437,f438],["2♣",f439,"5 krt. ♣ met een singleton of renonce en 11-15 pt.: 2♣."],["2♣",f440,"6 krt. ♣ en 11-15 pt.: 2♣."],["3♣",f441,"6 krt. ♣ en 15-17 pt.: 3♣."],["3SA",f442,"6 krt. ♣ en 18-19 pt.: 3SA."]],null],
"1♦ > 2♣":[f443,[["2♦",f444,"6 krt. ♦ en 11-14 pt.: 2♦."],["2♥",f445,"4 krt. ♥, langere ♦ en 16-19 pt.: reverse, rondeforcing."],["2♠",f446,"4 krt. ♠, langere ♦ en 16-19 pt.: reverse, rondeforcing."],["2SA",f447,"Evenwichtig met 12-13 pt.: 2SA. Partner mag passen."],["3♦",f448,"6 krt. ♦ en 15-17 pt.: 3♦, mancheforcing."],["3SA",f449,"6 krt. ♦ en 18-19 pt.: 3SA."],["2♠",f450,"6 krt. ♦, een sterke 3 krt. ♠ en minstens 15 pt.: 2♠, rondeforcing. Heeft partner dekking in ♥, dan kan het nog 3SA worden."]],null],
"2♣ > 2♦":[f315,[["2♥",f451,f452],["2♠",f453,"♠ is je langste hoge kleur."]],null],
"1♣ > 1♥ > 2♥":[f456,[["pas",f457,f458],["3♥",f459,f460],["4♥",f461,f462]],null],
"1♣ > 1♥ > 2♥ > 3♥":[f463,[["pas",f464,f465],["4♥",f461,f466]],null],
"1♣ > 1♠ > 2♠":[f467,[["pas",f457,f458],["3♠",f459,f468],["4♠",f461,f469]],null],
"1♣ > 1♠ > 2♠ > 3♠":[f470,[["pas",f464,f465],["4♠",f461,f471]],null],
"1♦ > 1♥ > 2♥":[f472,[["pas",f457,f458],["3♥",f459,f460],["4♥",f461,f462]],null],
"1♦ > 1♥ > 2♥ > 3♥":[f473,[["pas",f464,f465],["4♥",f461,f466]],null],
"1♦ > 1♠ > 2♠":[f474,[["pas",f457,f458],["3♠",f459,f468],["4♠",f461,f469]],null],
"1♦ > 1♠ > 2♠ > 3♠":[f475,[["pas",f464,f465],["4♠",f461,f471]],null],
"2SA > 3♠ > 4♣ > 4SA":[f98,[["5♣",f477,f478],["5♦",f479,f478],["5♥",f480,f478],["5♠",f481,f478]],null],
"1♣ > 1♥ > 1SA > 2♣":[f259,[["2♦",f259,"Verplicht antwoord op 2♣."]],null],
"1♣ > 1♥ > 1SA > 2♦ > 2SA > 3SA":[f259,[["pas",f259,"Partner heeft maar 5 krt. ♥ en jij geen 3 krt. steun: 3SA is de manche."]],null],
"1♣ > 1♠ > 1SA > 2♣":[f259,[["2♦",f259,"Verplicht antwoord op 2♣."]],null],
"1♣ > 1♠ > 1SA > 2♦ > 2SA > 3SA":[f259,[["pas",f259,"Partner heeft maar 5 krt. ♠ en jij geen 3 krt. steun: 3SA is de manche."]],null],
"1♦ > 1♥ > 1SA > 2♣":[f259,[["2♦",f259,"Verplicht antwoord op 2♣."]],null],
"1♦ > 1♥ > 1SA > 2♦ > 2SA > 3SA":[f259,[["pas",f259,"Partner heeft maar 5 krt. ♥ en jij geen 3 krt. steun: 3SA is de manche."]],null],
"1♦ > 1♠ > 1SA > 2♣":[f259,[["2♦",f259,"Verplicht antwoord op 2♣."]],null],
"1♦ > 1♠ > 1SA > 2♦ > 2SA > 3SA":[f259,[["pas",f259,"Partner heeft maar 5 krt. ♠ en jij geen 3 krt. steun: 3SA is de manche."]],null],
"1♣ > 1♥ > 1♠":[f482,[["2♥",f260,"5+ krt. ♥ en 6-10 pt.: 2♥, om te spelen."],["2♣",f264,"5+ krt. ♥ en 11-12 pt.: inviterend, dus via 2♣."],["2♦",f266,"5+ krt. ♥ en 13+ pt.: mancheforcing, dus 2♦."]],null],
"1♣ > 1♥ > 1♠ > 2♣":[f259,[["2♦",f259,"Verplicht antwoord op 2♣."]],null],
"1♣ > 1♥ > 1♠ > 2♦":[f259,[["2♥",f281,"3 krt. ♥: de 5-3 fit is gevonden."],["2SA",f282,"Geen 3 krt. ♥."]],null],
"1♣ > 1♥ > 1♠ > 2♦ > 2SA":[f277,[["3♥",f278,"6+ krt. ♥: nog steeds een mogelijke fit."],["3SA",f279,"Maar 5 krt. ♥ en geen tweede vijfkaart: 3SA."],["3♣",f272,"5-5 in ♥ en ♣."],["3♦",f273,"5-5 in ♥ en ♦."]],null],
"1♣ > 1♥ > 1♠ > 2♣ > 2♦":[f269,[["2♥",f270,"6+ krt. ♥ en 11-12 pt."],["2SA",f271,"Precies 5 krt. ♥ en 11-12 pt."],["3♣",f272,"5-5 in ♥ en ♣ met 11-12 pt.: inviterend."],["3♦",f273,"5-5 in ♥ en ♦ met 11-12 pt.: inviterend."]],null],
"1♣ > 1♥ > 1♠ > 2♦ > 2SA > 3SA":[f259,[["pas",f259,"Partner heeft maar 5 krt. ♥ en jij geen 3 krt. steun: 3SA is de manche."]],null],
"1♦ > 1♥ > 1♠":[f482,[["2♥",f260,"5+ krt. ♥ en 6-10 pt.: 2♥, om te spelen."],["2♣",f264,"5+ krt. ♥ en 11-12 pt.: inviterend, dus via 2♣."],["2♦",f266,"5+ krt. ♥ en 13+ pt.: mancheforcing, dus 2♦."]],null],
"1♦ > 1♥ > 1♠ > 2♣":[f259,[["2♦",f259,"Verplicht antwoord op 2♣."]],null],
"1♦ > 1♥ > 1♠ > 2♦":[f259,[["2♥",f281,"3 krt. ♥: de 5-3 fit is gevonden."],["2SA",f282,"Geen 3 krt. ♥."]],null],
"1♦ > 1♥ > 1♠ > 2♦ > 2SA":[f277,[["3♥",f278,"6+ krt. ♥: nog steeds een mogelijke fit."],["3SA",f279,"Maar 5 krt. ♥ en geen tweede vijfkaart: 3SA."],["3♣",f272,"5-5 in ♥ en ♣."],["3♦",f273,"5-5 in ♥ en ♦."]],null],
"1♦ > 1♥ > 1♠ > 2♣ > 2♦":[f269,[["2♥",f270,"6+ krt. ♥ en 11-12 pt."],["2SA",f271,"Precies 5 krt. ♥ en 11-12 pt."],["3♣",f272,"5-5 in ♥ en ♣ met 11-12 pt.: inviterend."],["3♦",f273,"5-5 in ♥ en ♦ met 11-12 pt.: inviterend."]],null],
"1♦ > 1♥ > 1♠ > 2♦ > 2SA > 3SA":[f259,[["pas",f259,"Partner heeft maar 5 krt. ♥ en jij geen 3 krt. steun: 3SA is de manche."]],null],
"1♥ > 2♥ > 2♠ > 3♥":[f259,[["pas",f259,"Partner neemt je uitnodiging niet aan: passen."]],null],
"1♥ > 2♥ > 2SA > 3♥":[f259,[["pas",f259,"Partner neemt je uitnodiging niet aan: passen."]],null],
"1♥ > 2♥ > 3♣ > 3♥":[f259,[["pas",f259,"Partner neemt je uitnodiging niet aan: passen."]],null],
"1♥ > 2♥ > 3♦ > 3♥":[f259,[["pas",f259,"Partner neemt je uitnodiging niet aan: passen."]],null],
"1SA > 2♣ > 3♣":[f483,[["3SA",f276,"Geen 3 krt. ♥: 3SA."],["4♥",f484,"3+ krt. ♥ mee: de manche in ♥."]],null],
"1SA > 2♣ > 3♥":[f483,[["3SA",f276,"Geen 3 krt. ♥: 3SA."],["4♥",f484,"3+ krt. ♥ mee: de manche in ♥."]],null],
"1♠ > 2♠ > 2SA > 3♠":[f259,[["pas",f259,"Partner neemt je uitnodiging niet aan: passen."]],null],
"1♠ > 2♠ > 3♣ > 3♠":[f259,[["pas",f259,"Partner neemt je uitnodiging niet aan: passen."]],null],
"1♠ > 2♠ > 3♦ > 3♠":[f259,[["pas",f259,"Partner neemt je uitnodiging niet aan: passen."]],null],
"1♠ > 2♠ > 3♥ > 3♠":[f259,[["pas",f259,"Partner neemt je uitnodiging niet aan: passen."]],null],
"1SA > 2♣ > 3♦":[f483,[["3SA",f296,"Geen 3 krt. ♠: 3SA."],["4♠",f485,"3+ krt. ♠ mee: de manche in ♠."]],null],
"1SA > 2♣ > 3♠":[f483,[["3SA",f296,"Geen 3 krt. ♠: 3SA."],["4♠",f485,"3+ krt. ♠ mee: de manche in ♠."]],null],
"1SA > 2♣ > 2♥ > 2♠ > 2SA":[f259,[["pas",f259,"Partner heeft een minimum en geen fit in ♠: 2SA is hoog genoeg."]],null],
"1SA > 2♠ > 3♣":[f259,[["pas",f259,"Zwak met ♣: je bent waar je wilt zijn."]],null],
"1SA > 2SA > 3♦":[f259,[["pas",f259,"Zwak met ♦: je bent waar je wilt zijn."]],null],
"1SA > 3♣ > 3SA":[f259,[["pas",f259,"Partner heeft geen 4 of 5 krt. hoog: 3SA is de manche."]],null],
"1SA > 3♣ > 3♦ > 3♥":[f259,[["4♠",f407,"Partner toont met 3♥ juist 4 krt. ♠, en die heb jij ook: 4♠."],["3SA",f486,"Partner toont met 3♥ juist 4 krt. ♠, en die heb jij niet: 3SA."]],null],
"1SA > 3♣ > 3♦ > 3♥ > 4♠":[f259,[["pas",f259,"De fit is gevonden en de manche bereikt: passen."]],null],
"1SA > 3♣ > 3♦ > 3♥ > 3SA":[f259,[["pas",f259,"Geen fit in een hoge kleur, dus 3SA is de manche."]],null],
"1SA > 3♣ > 3♦ > 3♠":[f259,[["4♥",f392,"Partner toont met 3♠ juist 4 krt. ♥, en die heb jij ook: 4♥."],["3SA",f487,"Partner toont met 3♠ juist 4 krt. ♥, en die heb jij niet: 3SA."]],null],
"1SA > 3♣ > 3♦ > 3♠ > 4♥":[f259,[["pas",f259,"De fit is gevonden en de manche bereikt: passen."]],null],
"1SA > 3♣ > 3♦ > 3♠ > 3SA":[f259,[["pas",f259,"Geen fit in een hoge kleur, dus 3SA is de manche."]],null],
"1SA > 3♣ > 3♦ > 4♦":[f259,[["4♥",f392,"Partner heeft allebei de hoge kleuren en jij 4 krt. ♥: 4♥."],["4♠",f407,"Partner heeft allebei de hoge kleuren en jij 4 krt. ♠: 4♠."]],null],
"1SA > 3♣ > 3♦ > 4♦ > 4♥":[f259,[["pas",f259,"De fit is gevonden en de manche bereikt: passen."]],null],
"1SA > 3♣ > 3♦ > 4♦ > 4♠":[f259,[["pas",f259,"De fit is gevonden en de manche bereikt: passen."]],null],
"2SA > 3♣ > 3SA":[f259,[["pas",f259,"Partner heeft geen 4 of 5 krt. hoog: 3SA is de manche."]],null],
"2SA > 3♣ > 3♦ > 3♥":[f259,[["4♠",f407,"Partner toont met 3♥ juist 4 krt. ♠, en die heb jij ook: 4♠."],["3SA",f486,"Partner toont met 3♥ juist 4 krt. ♠, en die heb jij niet: 3SA."]],null],
"2SA > 3♣ > 3♦ > 3♥ > 4♠":[f259,[["pas",f259,"De fit is gevonden en de manche bereikt: passen."]],null],
"2SA > 3♣ > 3♦ > 3♥ > 3SA":[f259,[["pas",f259,"Geen fit in een hoge kleur, dus 3SA is de manche."]],null],
"2SA > 3♣ > 3♦ > 3♠":[f259,[["4♥",f392,"Partner toont met 3♠ juist 4 krt. ♥, en die heb jij ook: 4♥."],["3SA",f487,"Partner toont met 3♠ juist 4 krt. ♥, en die heb jij niet: 3SA."]],null],
"2SA > 3♣ > 3♦ > 3♠ > 4♥":[f259,[["pas",f259,"De fit is gevonden en de manche bereikt: passen."]],null],
"2SA > 3♣ > 3♦ > 3♠ > 3SA":[f259,[["pas",f259,"Geen fit in een hoge kleur, dus 3SA is de manche."]],null],
"2SA > 3♣ > 3♦ > 4♦":[f259,[["4♥",f392,"Partner heeft allebei de hoge kleuren en jij 4 krt. ♥: 4♥."],["4♠",f407,"Partner heeft allebei de hoge kleuren en jij 4 krt. ♠: 4♠."]],null],
"2SA > 3♣ > 3♦ > 4♦ > 4♥":[f259,[["pas",f259,"De fit is gevonden en de manche bereikt: passen."]],null],
"2SA > 3♣ > 3♦ > 4♦ > 4♠":[f259,[["pas",f259,"De fit is gevonden en de manche bereikt: passen."]],null],
"2SA > 3♥":[f98,[["4♠",f488,"4 krt. ♠ en 22 pt.: sprong."],["3♠",f489,"Gewoon de transfer aannemen."]],null],
"2SA > 3♠":[f259,[["4♣",f259,"Verplicht: met zijn volgende bod vertelt partner welke hand hij heeft."]],null],
"2♣ > 2♥":[f259,[["pas",f315,"Partner heeft voorkeur voor ♥ en jij bent zwak: passen."]],null],
"2♣ > 2♠":[f259,[["pas",f315,"Partner heeft voorkeur voor ♠ en jij bent zwak: passen."]],null],
"2♣ > 2♦ > 2♥":[f259,[["pas",f490,"Partner is zwak en jij hebt niet genoeg voor de manche: passen."]],null],
"2♣ > 2♦ > 2♠":[f259,[["pas",f490,"Partner is zwak en jij hebt niet genoeg voor de manche: passen."]],null],
"2♦ > 2♥ > 2♠":[f259,[["pas",f490,"Partner is zwak met 6 krt. ♠ en jij hebt niet genoeg voor de manche: passen."]],null],
"1♣ > 3SA":[f259,[["pas",f259,"Partners bod is een eindbod: passen."]],null],
"1♦ > 3SA":[f259,[["pas",f259,"Partners bod is een eindbod: passen."]],null],
"1♣ > 2♣ > 3♣":[f259,[["pas",f259,"Partners bod is een eindbod: passen."]],null],
"1♦ > 2♦ > 3♦":[f259,[["pas",f259,"Partners bod is een eindbod: passen."]],null],
"1♣ > 1♥ > 3SA":[f259,[["pas",f259,"Partners bod is een eindbod: passen."]],null],
"1♣ > 1♥ > 1SA > 2♥":[f259,[["pas",f259,"Partners bod is een eindbod: passen."]],null],
"1♣ > 1♥ > 1♠ > 2♥":[f259,[["pas",f259,"Partners bod is een eindbod: passen."]],null],
"1♣ > 1♠ > 3SA":[f259,[["pas",f259,"Partners bod is een eindbod: passen."]],null],
"1♣ > 1♠ > 1SA > 2♠":[f259,[["pas",f259,"Partners bod is een eindbod: passen."]],null],
"1♦ > 1♥ > 3SA":[f259,[["pas",f259,"Partners bod is een eindbod: passen."]],null],
"1♦ > 1♥ > 1SA > 2♥":[f259,[["pas",f259,"Partners bod is een eindbod: passen."]],null],
"1♦ > 1♥ > 1♠ > 2♥":[f259,[["pas",f259,"Partners bod is een eindbod: passen."]],null],
"1♦ > 1♠ > 3SA":[f259,[["pas",f259,"Partners bod is een eindbod: passen."]],null],
"1♦ > 1♠ > 1SA > 2♠":[f259,[["pas",f259,"Partners bod is een eindbod: passen."]],null],
"1♥ > 3SA":[f259,[["pas",f259,"Partners bod is een eindbod: passen."]],null],
"1♥ > 4♥":[f259,[["pas",f259,"Partners bod is een eindbod: passen."]],null],
"1♥ > 2♥ > 3♥":[f259,[["pas",f259,"Partners bod is een eindbod: passen."]],null],
"1♥ > 2♥ > 2SA > 4♥":[f259,[["pas",f259,"Partners bod is een eindbod: passen."]],null],
"1♥ > 2♥ > 2♠ > 4♥":[f259,[["pas",f259,"Partners bod is een eindbod: passen."]],null],
"1♥ > 2♥ > 3♣ > 4♥":[f259,[["pas",f259,"Partners bod is een eindbod: passen."]],null],
"1♥ > 2♥ > 3♦ > 4♥":[f259,[["pas",f259,"Partners bod is een eindbod: passen."]],null],
"1♠ > 3SA":[f259,[["pas",f259,"Partners bod is een eindbod: passen."]],null],
"1♠ > 4♠":[f259,[["pas",f259,"Partners bod is een eindbod: passen."]],null],
"1♠ > 2♠ > 3♠":[f259,[["pas",f259,"Partners bod is een eindbod: passen."]],null],
"1♠ > 2♠ > 2SA > 4♠":[f259,[["pas",f259,"Partners bod is een eindbod: passen."]],null],
"1♠ > 2♠ > 3♣ > 4♠":[f259,[["pas",f259,"Partners bod is een eindbod: passen."]],null],
"1♠ > 2♠ > 3♦ > 4♠":[f259,[["pas",f259,"Partners bod is een eindbod: passen."]],null],
"1♠ > 2♠ > 3♥ > 4♠":[f259,[["pas",f259,"Partners bod is een eindbod: passen."]],null],
"1♠ > 2♥ > 3SA":[f259,[["pas",f259,"Partners bod is een eindbod: passen."]],null],
"1SA > 3SA":[f259,[["pas",f259,"Partners bod is een eindbod: passen."]],null],
"1SA > 2♠ > 2SA > 3♣":[f259,[["pas",f259,"Partners bod is een eindbod: passen."]],null],
"1SA > 2♠ > 2SA > 3SA":[f259,[["pas",f259,"Partners bod is een eindbod: passen."]],null],
"1SA > 2SA > 3♣ > 3♦":[f259,[["pas",f259,"Partners bod is een eindbod: passen."]],null],
"1SA > 2SA > 3♣ > 3SA":[f259,[["pas",f259,"Partners bod is een eindbod: passen."]],null],
"1SA > 2♦ > 2♥ > 4♥":[f259,[["pas",f259,"Partners bod is een eindbod: passen."]],null],
"1SA > 2♥ > 2♠ > 4♠":[f259,[["pas",f259,"Partners bod is een eindbod: passen."]],null],
"2SA > 3SA":[f259,[["pas",f259,"Partners bod is een eindbod: passen."]],null],
"2SA > 3♠ > 4♣ > 4♦":[f259,[["pas",f259,"Partners bod is een eindbod: passen."]],null],
"2SA > 3♣ > 3♦ > 3SA":[f259,[["pas",f259,"Partners bod is een eindbod: passen."]],null],
"2♣ > 3♣":[f259,[["pas",f259,"Partners bod is een eindbod: passen."]],null],
"2♣ > 3♦":[f259,[["pas",f259,"Partners bod is een eindbod: passen."]],null],
"2♣ > 2♦ > 4♥":[f259,[["pas",f259,"Partners bod is een eindbod: passen."]],null],
"2♣ > 2♦ > 4♠":[f259,[["pas",f259,"Partners bod is een eindbod: passen."]],null],
"2♣ > 2♥ > 4♥":[f259,[["pas",f259,"Partners bod is een eindbod: passen."]],null],
"2♣ > 2♥ > 4♠":[f259,[["pas",f259,"Partners bod is een eindbod: passen."]],null],
"2♣ > 2♠ > 4♥":[f259,[["pas",f259,"Partners bod is een eindbod: passen."]],null],
"2♣ > 2♠ > 4♠":[f259,[["pas",f259,"Partners bod is een eindbod: passen."]],null],
"2♥ > 2♠":[f259,[["pas",f259,"Partners bod is een eindbod: passen."]],null],
"2♥ > 3♣":[f259,[["pas",f259,"Partners bod is een eindbod: passen."]],null],
"2♥ > 3♦":[f259,[["pas",f259,"Partners bod is een eindbod: passen."]],null],
"2♥ > 4♥":[f259,[["pas",f259,"Partners bod is een eindbod: passen."]],null],
"2♠ > 3♣":[f259,[["pas",f259,"Partners bod is een eindbod: passen."]],null],
"2♠ > 3♦":[f259,[["pas",f259,"Partners bod is een eindbod: passen."]],null],
"2♠ > 3♥":[f259,[["pas",f259,"Partners bod is een eindbod: passen."]],null],
"2♠ > 4♠":[f259,[["pas",f259,"Partners bod is een eindbod: passen."]],null],
"1♣ > 1♦ > 3SA":[f259,[["pas",f259,"Partners bod is een eindbod: passen."]],null],
"1♦ > 2♣ > 3SA":[f259,[["pas",f259,"Partners bod is een eindbod: passen."]],null],
"1SA > 2♣ > 2♦ > 2SA > 3SA":[f259,[["pas",f259,"Partners bod is een eindbod: passen."]],null],
"1SA > 2♣ > 2♥ > 2SA > 3SA":[f259,[["pas",f259,"Partners bod is een eindbod: passen."]],null],
"1SA > 2♣ > 2♠ > 2SA > 3SA":[f259,[["pas",f259,"Partners bod is een eindbod: passen."]],null],
"1SA > 2♣ > 2♥ > 2♠ > 3SA":[f259,[["pas",f259,"Partners bod is een eindbod: passen."]],null],
"1SA > 2♣ > 2♥ > 2♠ > 4♠":[f259,[["pas",f259,"Partners bod is een eindbod: passen."]],null],
"1SA > 6SA":[f259,[["pas",f259,"Partners bod is een eindbod: passen."]],null],
"1SA > 4SA > 6SA":[f259,[["pas",f259,"Partners bod is een eindbod: passen."]],null],
"1♥ > 1♠ > 4♠":[f259,[["pas",f259,"Partners bod is een eindbod: passen."]],null],
"1♣ > 1♥ > 4♥":[f259,[["pas",f259,"Partners bod is een eindbod: passen."]],null],
"1♣ > 1♥ > 2♥ > 4♥":[f259,[["pas",f259,"Partners bod is een eindbod: passen."]],null],
"1♣ > 1♥ > 2♥ > 3♥ > 4♥":[f259,[["pas",f259,"Partners bod is een eindbod: passen."]],null],
"1♣ > 1♠ > 4♠":[f259,[["pas",f259,"Partners bod is een eindbod: passen."]],null],
"1♣ > 1♠ > 2♠ > 4♠":[f259,[["pas",f259,"Partners bod is een eindbod: passen."]],null],
"1♣ > 1♠ > 2♠ > 3♠ > 4♠":[f259,[["pas",f259,"Partners bod is een eindbod: passen."]],null],
"1♦ > 1♥ > 4♥":[f259,[["pas",f259,"Partners bod is een eindbod: passen."]],null],
"1♦ > 1♥ > 2♥ > 4♥":[f259,[["pas",f259,"Partners bod is een eindbod: passen."]],null],
"1♦ > 1♥ > 2♥ > 3♥ > 4♥":[f259,[["pas",f259,"Partners bod is een eindbod: passen."]],null],
"1♦ > 1♠ > 4♠":[f259,[["pas",f259,"Partners bod is een eindbod: passen."]],null],
"1♦ > 1♠ > 2♠ > 4♠":[f259,[["pas",f259,"Partners bod is een eindbod: passen."]],null],
"1♦ > 1♠ > 2♠ > 3♠ > 4♠":[f259,[["pas",f259,"Partners bod is een eindbod: passen."]],null],
"1♥ > 2♥ > 4♥":[f259,[["pas",f259,"Partners bod is een eindbod: passen."]],null],
"1♠ > 2♠ > 4♠":[f259,[["pas",f259,"Partners bod is een eindbod: passen."]],null],
"2♦ > 2♠ > 4♥":[f259,[["pas",f259,"Partners bod is een eindbod: passen."]],null],
"1SA > 2♣ > 3♣ > 3♥":[f259,[["pas",f259,"Partners bod is een eindbod: passen."]],null],
"1SA > 2♣ > 3♣ > 3SA":[f259,[["pas",f259,"Partners bod is een eindbod: passen."]],null],
"1SA > 2♣ > 3♣ > 4♥":[f259,[["pas",f259,"Partners bod is een eindbod: passen."]],null],
"1SA > 2♣ > 3♦ > 3♠":[f259,[["pas",f259,"Partners bod is een eindbod: passen."]],null],
"1SA > 2♣ > 3♦ > 3SA":[f259,[["pas",f259,"Partners bod is een eindbod: passen."]],null],
"1SA > 2♣ > 3♦ > 4♠":[f259,[["pas",f259,"Partners bod is een eindbod: passen."]],null],
"1SA > 2♣ > 3♥ > 3SA":[f259,[["pas",f259,"Partners bod is een eindbod: passen."]],null],
"1SA > 2♣ > 3♥ > 4♥":[f259,[["pas",f259,"Partners bod is een eindbod: passen."]],null],
"1SA > 2♣ > 3♠ > 3SA":[f259,[["pas",f259,"Partners bod is een eindbod: passen."]],null],
"1SA > 2♣ > 3♠ > 4♠":[f259,[["pas",f259,"Partners bod is een eindbod: passen."]],null],
"2SA > 3♠ > 4♣ > 4♥ > 5♣":[f259,[["pas",f259,"Partners bod is een eindbod: passen."]],null],
"2SA > 3♠ > 4♣ > 4♥ > 6♣":[f259,[["pas",f259,"Partners bod is een eindbod: passen."]],null],
"(1♣)":[f166,[["dbl",f491,"11-15 pt. en minstens 3 kaarten in elke andere kleur: informatiedoublet."],["dbl",f492,"16+ pt. met een eigen kleur: te sterk voor een volgbod, dus eerst doublet."],["1SA",f493,"Raptor: een 4 krt. in een ongeboden hoge kleur met een langere lage kleur."],["2♣",f494,"4+/4+ in ♥ en ♠ met 6-10 pt.: hun kleur bieden."],["2SA",f495,"5/5 in ♥ en ♠ met 8-11 pt."],["1♦",f496,"5+ krt. ♦ en 11-15 pt.: een gewoon volgbod op 1-niveau."],["1♥",f497,"5+ krt. ♥ en 11-15 pt.: een gewoon volgbod op 1-niveau."],["1♠",f498,"5+ krt. ♠ en 11-15 pt.: een gewoon volgbod op 1-niveau."]],null],
"(1♦)":[f166,[["dbl",f499,"11-15 pt. en minstens 3 kaarten in elke andere kleur: informatiedoublet."],["dbl",f500,"16+ pt. met een eigen kleur: te sterk voor een volgbod, dus eerst doublet."],["1SA",f501,"Raptor: een 4 krt. in een ongeboden hoge kleur met een langere lage kleur."],["2♦",f494,"4+/4+ in ♥ en ♠ met 6-10 pt.: hun kleur bieden."],["2SA",f495,"5/5 in ♥ en ♠ met 8-11 pt."],["2♣",f502,"5+ krt. ♣ en 8-15 pt.: een volgbod op 2-niveau."],["1♥",f503,"5+ krt. ♥ en 11-15 pt.: een gewoon volgbod op 1-niveau."],["1♠",f504,"5+ krt. ♠ en 11-15 pt.: een gewoon volgbod op 1-niveau."]],null],
"(1♥)":[f166,[["dbl",f505,"11-15 pt. en minstens 3 kaarten in elke andere kleur: informatiedoublet."],["dbl",f506,"16+ pt. met een eigen kleur: te sterk voor een volgbod, dus eerst doublet."],["1SA",f507,"Raptor: een 4 krt. in een ongeboden hoge kleur met een langere lage kleur."],["2♥",f508,"5+ krt. ♠ en 5+ krt. in een lage kleur met 6-10 pt.: hun kleur bieden."],["2SA",f509,"5/5 in ♣ en ♦ met 8-11 pt."],["2♣",f510,"5+ krt. ♣ en 8-15 pt.: een volgbod op 2-niveau."],["2♦",f511,"5+ krt. ♦ en 8-15 pt.: een volgbod op 2-niveau."],["1♠",f512,"5+ krt. ♠ en 11-15 pt.: een gewoon volgbod op 1-niveau."]],null],
"(1♠)":[f166,[["dbl",f513,"11-15 pt. en minstens 3 kaarten in elke andere kleur: informatiedoublet."],["dbl",f514,"16+ pt. met een eigen kleur: te sterk voor een volgbod, dus eerst doublet."],["1SA",f515,"Raptor: een 4 krt. in een ongeboden hoge kleur met een langere lage kleur."],["2♠",f516,"5+ krt. ♥ en 5+ krt. in een lage kleur met 8-11 pt.: hun kleur bieden."],["2SA",f509,"5/5 in ♣ en ♦ met 8-11 pt."],["2♣",f517,"5+ krt. ♣ en 8-15 pt.: een volgbod op 2-niveau."],["2♦",f518,"5+ krt. ♦ en 8-15 pt.: een volgbod op 2-niveau."],["2♥",f519,"5+ krt. ♥ en 8-15 pt.: een volgbod op 2-niveau."]],null],
"(1SA sterk)":[f166,[["2♣",f520,"4+/4+ in ♥ en ♠."],["2♦",f521,"6+ krt. in één hoge kleur."],["2♥",f522,"Muiderberg: precies 5 krt. ♥ met minstens 4 krt. ♣ of ♦."],["2♠",f523,"Muiderberg: precies 5 krt. ♠ met minstens 4 krt. ♣ of ♦."],["2SA",f524,"5/5 in ♣ en ♦."],["dbl",f525,"16-18 pt. met een SA-verdeling."],["pas",f526,"11-15 pt. met een SA-verdeling: passen."]],null],
"(2♦ zwak)":[f166,[["dbl",f527,"13-15 pt., kort in hun kleur en steun voor de rest."],["2SA",f528,"16-18 pt. en evenwichtig."],["2♥",f529,"Goede 5+ krt. ♥ en 10-15 pt."],["2♠",f530,"Goede 5+ krt. ♠ en 10-15 pt."],["3♣",f531,"Goede 6+ krt. ♣ en 12-15 pt."],["4♦",f533,"Wereldconventie: sterke 5-5 in ♥ en ♠."]],null],
"(2♥)":[f166,[["dbl",f534,"13-15 pt., kort in hun kleur en steun voor de rest."],["2SA",f528,"16-18 pt. en evenwichtig."],["2♠",f535,"Goede 5+ krt. ♠ en 10-15 pt."],["3♣",f536,"Goede 6+ krt. ♣ en 12-15 pt."],["3♦",f537,"Goede 6+ krt. ♦ en 12-15 pt."],["4♣",f538,"Wereldconventie: sterke 5-5 in ♣ en ♠."],["4♦",f539,"Wereldconventie: sterke 5-5 in ♦ en ♠."],["4♥",f540,"Wereldconventie: sterke 5-5 in ♣ en ♦."]],null],
"(2♠)":[f166,[["dbl",f541,"13-15 pt., kort in hun kleur en steun voor de rest."],["2SA",f528,"16-18 pt. en evenwichtig."],["3♣",f542,"Goede 6+ krt. ♣ en 12-15 pt."],["3♦",f543,"Goede 6+ krt. ♦ en 12-15 pt."],["3♥",f544,"Goede 6+ krt. ♥ en 12-15 pt."],["4♣",f545,"Wereldconventie: sterke 5-5 in ♣ en ♥."],["4♦",f546,"Wereldconventie: sterke 5-5 in ♦ en ♥."],["4♠",f540,"Wereldconventie: sterke 5-5 in ♣ en ♦."]],null],
"(1♣) > dbl":[f547,[["1♦",f549,"0-7 pt. en ♦ is je langste kleur: je moet bieden, maar zonder sprong."],["1♥",f550,"0-7 pt. en ♥ is je langste kleur: je moet bieden, maar zonder sprong."],["1♠",f551,"0-7 pt. en ♠ is je langste kleur: je moet bieden, maar zonder sprong."]],null],
"(1♣) > dbl > 1♦":[f62,[["pas",f259,"Partner heeft hooguit 7 pt. en jij een gewoon doublet: passen."]],null],
"(1♣) > dbl > 1♥":[f62,[["pas",f259,"Partner heeft hooguit 7 pt. en jij een gewoon doublet: passen."]],null],
"(1♣) > dbl > 1♠":[f62,[["pas",f259,"Partner heeft hooguit 7 pt. en jij een gewoon doublet: passen."]],null],
"(1♦) > dbl":[f552,[["2♣",f554,"0-7 pt. en ♣ is je langste kleur: je moet bieden, maar zonder sprong."],["1♥",f555,"0-7 pt. en ♥ is je langste kleur: je moet bieden, maar zonder sprong."],["1♠",f556,"0-7 pt. en ♠ is je langste kleur: je moet bieden, maar zonder sprong."]],null],
"(1♦) > dbl > 2♣":[f62,[["pas",f259,"Partner heeft hooguit 7 pt. en jij een gewoon doublet: passen."]],null],
"(1♦) > dbl > 1♥":[f62,[["pas",f259,"Partner heeft hooguit 7 pt. en jij een gewoon doublet: passen."]],null],
"(1♦) > dbl > 1♠":[f62,[["pas",f259,"Partner heeft hooguit 7 pt. en jij een gewoon doublet: passen."]],null],
"(1♥) > dbl":[f557,[["2♣",f559,"0-7 pt. en ♣ is je langste kleur: je moet bieden, maar zonder sprong."],["2♦",f560,"0-7 pt. en ♦ is je langste kleur: je moet bieden, maar zonder sprong."],["1♠",f561,"0-7 pt. en ♠ is je langste kleur: je moet bieden, maar zonder sprong."]],null],
"(1♥) > dbl > 2♣":[f62,[["pas",f259,"Partner heeft hooguit 7 pt. en jij een gewoon doublet: passen."]],null],
"(1♥) > dbl > 2♦":[f62,[["pas",f259,"Partner heeft hooguit 7 pt. en jij een gewoon doublet: passen."]],null],
"(1♥) > dbl > 1♠":[f62,[["pas",f259,"Partner heeft hooguit 7 pt. en jij een gewoon doublet: passen."]],null],
"(1♠) > dbl":[f562,[["2♣",f564,"0-7 pt. en ♣ is je langste kleur: je moet bieden, maar zonder sprong."],["2♦",f565,"0-7 pt. en ♦ is je langste kleur: je moet bieden, maar zonder sprong."],["2♥",f566,"0-7 pt. en ♥ is je langste kleur: je moet bieden, maar zonder sprong."]],null],
"(1♠) > dbl > 2♣":[f62,[["pas",f259,"Partner heeft hooguit 7 pt. en jij een gewoon doublet: passen."]],null],
"(1♠) > dbl > 2♦":[f62,[["pas",f259,"Partner heeft hooguit 7 pt. en jij een gewoon doublet: passen."]],null],
"(1♠) > dbl > 2♥":[f62,[["pas",f259,"Partner heeft hooguit 7 pt. en jij een gewoon doublet: passen."]],null],
"(1♣) > 1♦":[f567,[["pas",f568,"0-7 pt.: alle antwoorden op een volgbod beginnen bij 8 pt., dus passen."]],null],
"(1♣) > 1♥":[f567,[["pas",f569,"0-7 pt.: alle antwoorden op een volgbod beginnen bij 8 pt., dus passen."]],null],
"(1♣) > 1♠":[f567,[["pas",f570,"0-7 pt.: alle antwoorden op een volgbod beginnen bij 8 pt., dus passen."]],null],
"(1♦) > 1♥":[f567,[["pas",f569,"0-7 pt.: alle antwoorden op een volgbod beginnen bij 8 pt., dus passen."]],null],
"(1♦) > 1♠":[f567,[["pas",f570,"0-7 pt.: alle antwoorden op een volgbod beginnen bij 8 pt., dus passen."]],null],
"(1♥) > 1♠":[f567,[["pas",f570,"0-7 pt.: alle antwoorden op een volgbod beginnen bij 8 pt., dus passen."]],null],
"(1♣) > 1SA > 2♦":[f259,[["pas",f259,"Partner kiest je bekende kleur om te spelen: passen."]],null],
"(1♣) > 1SA > 2♥":[f259,[["pas",f96,"♥ is je hoge kleur: passen."],["2♠",f47,"♥ is niet je kleur, ♠ wel: verbeteren naar 2♠."]],null],
"(1♣) > 1SA > 2♥ > 2♠":[f259,[["pas",f259,"Partner heeft nu zijn hoge kleur laten zien: passen."]],null],
"(1♣) > 1SA":[f567,[["2♦",f571,"Partner heeft 5+ krt. ♦ en jij steun: de bekende kleur bieden is om te spelen."],["2♥",f572,"Je speelt liever in partners hoge kleur, en die ken je nog niet. 2♥: partner past met ♥ of verbetert naar 2♠."]],null],
"(1♦) > 1SA > 2♣":[f259,[["pas",f259,"Partner kiest je bekende kleur om te spelen: passen."]],null],
"(1♦) > 1SA > 2♥":[f259,[["pas",f96,"♥ is je hoge kleur: passen."],["2♠",f47,"♥ is niet je kleur, ♠ wel: verbeteren naar 2♠."]],null],
"(1♦) > 1SA > 2♥ > 2♠":[f259,[["pas",f259,"Partner heeft nu zijn hoge kleur laten zien: passen."]],null],
"(1♦) > 1SA":[f567,[["2♣",f573,"Partner heeft 5+ krt. ♣ en jij steun: de bekende kleur bieden is om te spelen."],["2♥",f574,"Je speelt liever in partners hoge kleur, en die ken je nog niet. 2♥: partner past met ♥ of verbetert naar 2♠."]],null],
"(1♥) > 1SA > 2♠":[f259,[["pas",f259,"Partner kiest je bekende kleur om te spelen: passen."]],null],
"(1♥) > 1SA > 2♣":[f259,[["pas",f575,"♣ is je lage kleur: passen."],["2♦",f576,"♣ is niet je kleur, ♦ wel: verbeteren naar 2♦."]],null],
"(1♥) > 1SA > 2♣ > 2♦":[f259,[["pas",f259,"Partner heeft nu zijn lage kleur laten zien: passen."]],null],
"(1♥) > 1SA":[f567,[["2♠",f577,"Partner heeft 4 krt. ♠ en jij ook: de bekende kleur bieden is om te spelen."],["2♣",f578,"Geen steun in ♠, wel in allebei de lage kleuren. 2♣: partner past met ♣ of verbetert naar 2♦."]],null],
"(1♠) > 1SA > 2♥":[f259,[["pas",f259,"Partner kiest je bekende kleur om te spelen: passen."]],null],
"(1♠) > 1SA > 2♣":[f259,[["pas",f575,"♣ is je lage kleur: passen."],["2♦",f576,"♣ is niet je kleur, ♦ wel: verbeteren naar 2♦."]],null],
"(1♠) > 1SA > 2♣ > 2♦":[f259,[["pas",f259,"Partner heeft nu zijn lage kleur laten zien: passen."]],null],
"(1♠) > 1SA":[f567,[["2♥",f579,"Partner heeft 4 krt. ♥ en jij ook: de bekende kleur bieden is om te spelen."],["2♣",f580,"Geen steun in ♥, wel in allebei de lage kleuren. 2♣: partner past met ♣ of verbetert naar 2♦."]],null],
"(1SA sterk) > 2♣":[f567,[["2♥",f581,"0-11 pt. en meer ♥ dan ♠: je voorkeur geven."],["2♠",f582,"0-11 pt. en meer ♠ dan ♥: je voorkeur geven."],["2♦",f583,"Even lang in ♥ en ♠: met 2♦ vraag je partner naar zijn langste."],["3♥",f584,"8-11 pt. met steun in ♥: uitnodigen."],["3♠",f585,"8-11 pt. met steun in ♠: uitnodigen."]],null],
"(1SA sterk) > 2♣ > 2♦":[f259,[["2♥",f586,"Partner vraagt naar je langste hoge kleur: ♥."],["2♠",f453,"Partner vraagt naar je langste hoge kleur: ♠."]],null],
"(1SA sterk) > 2♣ > 2♥":[f259,[["pas",f259,"Partner kiest ♥ en nodigt niet uit: passen."]],null],
"(1SA sterk) > 2♣ > 2♦ > 2♥":[f259,[["pas",f259,"De langste hoge kleur is gevonden en jij bent zwak: passen."]],null],
"(1SA sterk) > 2♣ > 2♠":[f259,[["pas",f259,"Partner kiest ♠ en nodigt niet uit: passen."]],null],
"(1SA sterk) > 2♣ > 2♦ > 2♠":[f259,[["pas",f259,"De langste hoge kleur is gevonden en jij bent zwak: passen."]],null],
"(1SA sterk) > 2♦":[f567,[["2♥",f587,f588],["2♠",f589,"Steun in ♥ en 8-11 pt.: heeft partner ♥, dan is er kans op de manche. Met ♠ past hij."],["2SA",f590,"12+ pt.: vragen naar kleur en kracht."]],null],
"(1SA sterk) > 2♦ > 2♥":[f259,[["pas",f591,"♥ is je kleur: passen."],["2♠",f592,"♠ is je kleur: verbeteren naar 2♠."]],null],
"(1SA sterk) > 2♦ > 2♥ > 2♠":[f259,[["pas",f259,"Partner heeft ♠ en jij vroeg niet verder: passen."]],null],
"(1SA sterk) > 2♦ > 2♠":[f259,[["pas",f592,"♠ is je kleur: passen."]],null],
"(1SA sterk) > 2♥":[f567,[["pas",f593,f594],["3♥",f595,"4+ krt. ♥ en 6-9 pt.: verhogen."],["2SA",f596,"10+ pt.: vragen naar de lage kleur."],["3♣",f597,"Kort in ♥ en wel steun in de lage kleuren. 3♣: partner past met ♣ of verbetert naar 3♦."]],null],
"(1SA sterk) > 2♥ > 3♣":[f259,[["pas",f598,"♣ is je lage kleur: passen."],["3♦",f599,"♦ is je lage kleur: verbeteren naar 3♦."]],null],
"(1SA sterk) > 2♥ > 3♣ > 3♦":[f259,[["pas",f259,"Partner heeft nu zijn lage kleur laten zien: passen."]],null],
"(1SA sterk) > 2♠":[f567,[["pas",f600,f601],["3♠",f602,"4+ krt. ♠ en 6-9 pt.: verhogen."],["2SA",f603,"10+ pt.: vragen naar de lage kleur."],["3♣",f604,"Kort in ♠ en wel steun in de lage kleuren. 3♣: partner past met ♣ of verbetert naar 3♦."]],null],
"(1SA sterk) > 2♠ > 3♣":[f259,[["pas",f598,"♣ is je lage kleur: passen."],["3♦",f599,"♦ is je lage kleur: verbeteren naar 3♦."]],null],
"(1SA sterk) > 2♠ > 3♣ > 3♦":[f259,[["pas",f259,"Partner heeft nu zijn lage kleur laten zien: passen."]],null],
"(1SA sterk) > 2SA":[f605,[["3♣",f606,"Meer ♣ dan ♦: voorkeur voor ♣."],["3♦",f607,"Meer ♦ dan ♣: voorkeur voor ♦."]],null],
"(1SA sterk) > 2SA > 3♣":[f259,[["pas",f259,"Partner kiest ♣: passen."]],null],
"(1SA sterk) > 2SA > 3♦":[f259,[["pas",f259,"Partner kiest ♦: passen."]],null],
"(2♦ zwak) > dbl":[f608,[["2♥",f610,"0-7 pt. en ♥ kan nog op 2-niveau."],["2♠",f611,"0-7 pt. en ♠ kan nog op 2-niveau."],["2SA",f612,"0-7 pt. met een kleur die niet meer op 2-niveau kan: via 2SA (Lebensohl)."],["3♣",f613,"8-11 pt. met 4+ krt. ♣: direct op 3-niveau."],["3♥",f614,"8-11 pt. met 4+ krt. ♥: direct op 3-niveau."],["3♠",f615,"8-11 pt. met 4+ krt. ♠: direct op 3-niveau."],["3SA",f616,"12+ pt. mét dekking in hun kleur: direct 3SA."],["2SA",f617,"12+ pt. zónder dekking in hun kleur: eerst 2SA, daarna 3SA."]],null],
"(2♦ zwak) > dbl > 2♥":[f62,[["pas",f259,"Partner heeft hooguit 7 pt. en jij een gewoon doublet: passen."]],null],
"(2♦ zwak) > dbl > 2♠":[f62,[["pas",f259,"Partner heeft hooguit 7 pt. en jij een gewoon doublet: passen."]],null],
"(2♦ zwak) > dbl > 3SA":[f259,[["pas",f259,"Partner kiest de manche: passen."]],null],
"(2♦ zwak) > dbl > 2SA":[f259,[["3♣",f259,"Verplicht: met zijn volgende bod vertelt partner welke hand hij heeft."]],null],
"(2♦ zwak) > dbl > 2SA > 3♣":[f608,[["pas",f619,"0-7 pt. en ♣ is je kleur: passen."],["3SA",f617,"12+ pt. zónder dekking in ♦: via 2SA naar 3SA."]],null],
"(2♦ zwak) > dbl > 2SA > 3♣ > 3SA":[f259,[["pas",f259,"Partner kiest de manche: passen."]],null],
"(2♦ zwak) > 2♥":[f567,[["pas",f75,"0-7 pt.: passen."],["2SA",f620,"11-13 pt., evenwichtig en dekking in ♦: 2SA is een uitnodiging."],["3SA",f621,"14-15 pt., evenwichtig en dekking in ♦: 3SA."]],null],
"(2♦ zwak) > 2♥ > 3SA":[f259,[["pas",f259,"Partner kiest de manche: passen."]],null],
"(2♦ zwak) > 2♠":[f567,[["pas",f75,"0-7 pt.: passen."],["2SA",f622,"11-13 pt., evenwichtig en dekking in ♦: 2SA is een uitnodiging."],["3SA",f623,"14-15 pt., evenwichtig en dekking in ♦: 3SA."]],null],
"(2♦ zwak) > 2♠ > 3SA":[f259,[["pas",f259,"Partner kiest de manche: passen."]],null],
"(2♥) > dbl":[f624,[["2♠",f626,"0-7 pt. en ♠ kan nog op 2-niveau."],["2SA",f627,"0-7 pt. met een kleur die niet meer op 2-niveau kan: via 2SA (Lebensohl)."],["3♣",f628,"8-11 pt. met 4+ krt. ♣: direct op 3-niveau."],["3♦",f629,"8-11 pt. met 4+ krt. ♦: direct op 3-niveau."],["3♠",f630,"8-11 pt. met 4+ krt. ♠: direct op 3-niveau."],["3SA",f631,"12+ pt. mét dekking in hun kleur: direct 3SA."],["2SA",f632,"12+ pt. zónder dekking in hun kleur: eerst 2SA, daarna 3SA."]],null],
"(2♥) > dbl > 2♠":[f62,[["pas",f259,"Partner heeft hooguit 7 pt. en jij een gewoon doublet: passen."]],null],
"(2♥) > dbl > 3SA":[f259,[["pas",f259,"Partner kiest de manche: passen."]],null],
"(2♥) > dbl > 2SA":[f259,[["3♣",f259,"Verplicht: met zijn volgende bod vertelt partner welke hand hij heeft."]],null],
"(2♥) > dbl > 2SA > 3♣":[f624,[["pas",f634,"0-7 pt. en ♣ is je kleur: passen."],["3♦",f635,"0-7 pt. en ♦ is je kleur: die bied je om te spelen."],["3SA",f632,"12+ pt. zónder dekking in ♥: via 2SA naar 3SA."]],null],
"(2♥) > dbl > 2SA > 3♣ > 3♦":[f259,[["pas",f259,"Partner is zwak en kiest zijn kleur om te spelen: passen."]],null],
"(2♥) > dbl > 2SA > 3♣ > 3SA":[f259,[["pas",f259,"Partner kiest de manche: passen."]],null],
"(2♥) > 2♠":[f567,[["pas",f75,"0-7 pt.: passen."],["2SA",f636,"11-13 pt., evenwichtig en dekking in ♥: 2SA is een uitnodiging."],["3SA",f637,"14-15 pt., evenwichtig en dekking in ♥: 3SA."]],null],
"(2♥) > 2♠ > 3SA":[f259,[["pas",f259,"Partner kiest de manche: passen."]],null],
"(2♠) > dbl":[f638,[["2SA",f640,"0-7 pt. met een kleur die niet meer op 2-niveau kan: via 2SA (Lebensohl)."],["3♣",f641,"8-11 pt. met 4+ krt. ♣: direct op 3-niveau."],["3♦",f642,"8-11 pt. met 4+ krt. ♦: direct op 3-niveau."],["3♥",f643,"8-11 pt. met 4+ krt. ♥: direct op 3-niveau."],["3SA",f644,"12+ pt. mét dekking in hun kleur: direct 3SA."],["2SA",f645,"12+ pt. zónder dekking in hun kleur: eerst 2SA, daarna 3SA."]],null],
"(2♠) > dbl > 3SA":[f259,[["pas",f259,"Partner kiest de manche: passen."]],null],
"(2♠) > dbl > 2SA":[f259,[["3♣",f259,"Verplicht: met zijn volgende bod vertelt partner welke hand hij heeft."]],null],
"(2♠) > dbl > 2SA > 3♣":[f638,[["pas",f647,"0-7 pt. en ♣ is je kleur: passen."],["3♦",f648,"0-7 pt. en ♦ is je kleur: die bied je om te spelen."],["3♥",f649,"0-7 pt. en ♥ is je kleur: die bied je om te spelen."],["3SA",f645,"12+ pt. zónder dekking in ♠: via 2SA naar 3SA."]],null],
"(2♠) > dbl > 2SA > 3♣ > 3♦":[f259,[["pas",f259,"Partner is zwak en kiest zijn kleur om te spelen: passen."]],null],
"(2♠) > dbl > 2SA > 3♣ > 3♥":[f259,[["pas",f259,"Partner is zwak en kiest zijn kleur om te spelen: passen."]],null],
"(2♠) > dbl > 2SA > 3♣ > 3SA":[f259,[["pas",f259,"Partner kiest de manche: passen."]],null]};
const merk={"1♣": "A6f", "1♦": "GO3", "1♥": "wMb", "1♠": "cKw", "1SA": "QgH", "2♣": "KJg", "2♦": "-8O", "2♥": "zFY", "2♠": "OC3", "2SA": "b8c", "3♣": "Db-", "3♦": "_Es", "3♥": "bc2", "3♠": "Oum", "3SA": "beP", "4♣": "nCW", "4♦": "nkg", "4♥": "3yh", "4♠": "e-V", "5♣": "p6P", "5♦": "oCm", "1SA > 2♣": "yyw", "1SA > 2♦": "axr", "1SA > 2♥": "Z6c", "1SA > 2♠": "l8K", "1SA > 2SA": "TD8", "1SA > 3♣": "5QF", "1SA > 3♦": "UGc", "1SA > 3♥": "UfM", "1SA > 3SA": "2sQ", "1SA > 4SA": "VAX", "1SA > 6SA": "mN_", "1SA > 2♣ > 3♣": "0hx", "1SA > 2♣ > 3♥": "g7O", "1SA > 2♣ > 3♦": "-4z", "1SA > 2♣ > 3♠": "Xg3", "1SA > 2♣ > 2♥": "Ojr", "1SA > 2♣ > 2♠": "tDd", "1SA > 2♣ > 2♦": "VOl", "1SA > 2♣ > 2♦ > pas": "fHd", "1SA > 2♣ > 2♦ > 2♥": "7q5", "1SA > 2♣ > 2♦ > 2♠": "If7", "1SA > 2♣ > 2♦ > 2SA": "mLX", "1SA > 2♣ > 2♦ > 3♥": "Tmq", "1SA > 2♣ > 2♦ > 3♠": "Lvt", "1SA > 2♣ > 2♥ > pas": "RKU", "1SA > 2♣ > 2♥ > 3♥": "Jwr", "1SA > 2♣ > 2♥ > 2♠": "KTt", "1SA > 2♣ > 2♥ > 2SA": "vHQ", "1SA > 2♣ > 2♠ > pas": "YIM", "1SA > 2♣ > 2♠ > 3♠": "X_t", "1SA > 2♣ > 2♠ > 2SA": "A7o", "1SA > 2♣ > 2♦ > 2SA > pas": "cPj", "1SA > 2♣ > 2♦ > 2SA > 3SA": "0U6", "1SA > 2♣ > 2♥ > 2SA > pas": "cPj", "1SA > 2♣ > 2♥ > 2SA > 3SA": "0U6", "1SA > 2♣ > 2♠ > 2SA > pas": "cPj", "1SA > 2♣ > 2♠ > 2SA > 3SA": "0U6", "1SA > 2♣ > 2♥ > 2♠ > pas": "UYj", "1SA > 2♣ > 2♥ > 2♠ > 4♠": "A1Z", "1SA > 2♣ > 2♥ > 2♠ > 2SA": "hij", "1SA > 2♣ > 2♥ > 2♠ > 3SA": "L1L", "1SA > 2♦ > 3♥": "R2e", "1SA > 2♦ > 2♥": "H9K", "1SA > 2♦ > 2♥ > pas": "7dH", "1SA > 2♦ > 2♥ > 2SA": "V70", "1SA > 2♦ > 2♥ > 3SA": "II0", "1SA > 2♦ > 2♥ > 3♥": "Kgh", "1SA > 2♦ > 2♥ > 4♥": "s2k", "1SA > 2♥ > 3♠": "0p9", "1SA > 2♥ > 2♠": "H9K", "1SA > 2♥ > 2♠ > pas": "Vd5", "1SA > 2♥ > 2♠ > 2SA": "_nn", "1SA > 2♥ > 2♠ > 3SA": "B23", "1SA > 2♥ > 2♠ > 3♠": "fic", "1SA > 2♥ > 2♠ > 4♠": "51D", "1SA > 2♠ > 2SA": "3FJ", "1SA > 2♠ > 3♣": "NeX", "1SA > 2SA > 3♣": "gP8", "1SA > 2SA > 3♦": "3Ng", "1SA > 3♣ > 3♥": "iK3", "1SA > 3♣ > 3♠": "laZ", "1SA > 3♣ > 3♦": "R_Z", "1SA > 3♣ > 3SA": "VOl", "1SA > 3♣ > 3♦ > 3♥": "618", "1SA > 3♣ > 3♦ > 3♠": "yht", "1SA > 3♣ > 3♦ > 4♦": "DJR", "1SA > 3♣ > 3♦ > 3SA": "QwG", "2SA > 3♣ > 3♥": "XXx", "2SA > 3♣ > 3♠": "kyC", "2SA > 3♣ > 3♦": "JJ0", "2SA > 3♣ > 3SA": "QTp", "2SA > 3♣ > 3♦ > 3♥": "1JQ", "2SA > 3♣ > 3♦ > 3♠": "uNa", "2SA > 3♣ > 3♦ > 4♦": "Q3P", "2SA > 3♣ > 3♦ > 3SA": "aP9", "2SA > pas": "vuJ", "2SA > 3♣": "vey", "2SA > 3♦": "4rU", "2SA > 3♥": "sOA", "2SA > 3♠": "SjC", "2SA > 3SA": "V1I", "2SA > 4♣": "GCj", "2SA > 4♦": "HZK", "2SA > 4♥": "mGz", "2SA > 3♠ > 4♣ > pas": "-yN", "2SA > 3♠ > 4♣ > 4♥": "Sfv", "2SA > 3♠ > 4♣ > 4♦": "oHt", "2SA > 3♦ > 4♥": "kgq", "2SA > 3♦ > 3♥": "fIl", "1♣ > 1♥": "ApI", "1♣ > 1♠": "olk", "1♣ > 2♥": "HWn", "1♣ > 2♠": "JoB", "1♣ > 1♦": "57A", "1♣ > 2♦": "WxF", "1♣ > 1SA": "r7O", "1♣ > 2♣": "5dS", "1♣ > 3♣": "K5-", "1♣ > 2SA": "_hx", "1♣ > 3SA": "pIH", "1♦ > 1♥": "Ufb", "1♦ > 1♠": "qwp", "1♦ > 2♥": "HWn", "1♦ > 2♠": "JoB", "1♦ > 2♣": "Of_", "1♦ > 3♣": "9N6", "1♦ > 1SA": "KhS", "1♦ > 2♦": "T8S", "1♦ > 3♦": "Rkf", "1♦ > 2SA": "_hx", "1♦ > 3SA": "pIH", "1♣ > 2♣ > 2SA": "nsz", "1♣ > 2♣ > 2♦": "_WR", "1♣ > 2♣ > 2♥": "xRF", "1♣ > 2♣ > 2♠": "iIv", "1♣ > 2♣ > 3♦": "Qn0", "1♣ > 2♣ > 3♥": "Axz", "1♣ > 2♣ > 3♠": "f5b", "1♦ > 2♦ > 2SA": "nsz", "1♦ > 2♦ > 2♥": "LJD", "1♦ > 2♦ > 2♠": "Alq", "1♦ > 2♦ > 3♥": "Axz", "1♦ > 2♦ > 3♠": "f5b", "1♥ > 2♥": "9PO", "1♥ > 3♥": "RZW", "1♥ > 4♥": "O0u", "1♥ > 2♣": "ksG", "1♥ > 2♦": "ksG", "1♥ > 2SA": "H2h", "1♥ > 3SA": "Jz-", "1♥ > 3♣": "p4o", "1♥ > 3♦": "AQz", "1♥ > 1♠": "KGW", "1♥ > 2♠": "KHk", "1♥ > 1SA": "h_a", "1♠ > 2♠": "fLv", "1♠ > 3♠": "NNk", "1♠ > 4♠": "gxl", "1♠ > 2♣": "dlX", "1♠ > 2♦": "dlX", "1♠ > 2SA": "H2h", "1♠ > 3SA": "Jz-", "1♠ > 3♣": "p4o", "1♠ > 3♦": "AQz", "1♠ > 2♥": "FuO", "1♠ > 1SA": "h_a", "1♥ > 2♥ > pas": "pYI", "1♥ > 2♥ > 3♥": "8va", "1♥ > 2♥ > 2SA": "XXM", "1♥ > 2♥ > 3♣": "Nfr", "1♥ > 2♥ > 3♦": "HzB", "1♥ > 2♥ > 2♠": "U70", "1♥ > 2♥ > 4♥": "p0N", "1♥ > 2♥ > 2SA > 3♥": "mZx", "1♥ > 2♥ > 2SA > 4♥": "EPy", "1♥ > 2♥ > 3♣ > 4♥": "GiW", "1♥ > 2♥ > 3♣ > 3♥": "mZ-", "1♥ > 2♥ > 3♦ > 4♥": "eNS", "1♥ > 2♥ > 3♦ > 3♥": "nF3", "1♥ > 2♥ > 2♠ > 4♥": "suy", "1♥ > 2♥ > 2♠ > 3♥": "psc", "1♠ > 2♠ > pas": "lZC", "1♠ > 2♠ > 3♠": "8va", "1♠ > 2♠ > 2SA": "XXM", "1♠ > 2♠ > 3♣": "Nfr", "1♠ > 2♠ > 3♦": "HzB", "1♠ > 2♠ > 3♥": "psR", "1♠ > 2♠ > 4♠": "p0N", "1♠ > 2♠ > 2SA > 3♠": "mZx", "1♠ > 2♠ > 2SA > 4♠": "EPy", "1♠ > 2♠ > 3♣ > 4♠": "GiW", "1♠ > 2♠ > 3♣ > 3♠": "mZ-", "1♠ > 2♠ > 3♦ > 4♠": "eNS", "1♠ > 2♠ > 3♦ > 3♠": "nF3", "1♠ > 2♠ > 3♥ > 4♠": "8BM", "1♠ > 2♠ > 3♥ > 3♠": "24D", "1♣ > 1♥ > 1SA > 2♥": "j-N", "1♣ > 1♥ > 1SA > 2♣": "TPz", "1♣ > 1♥ > 1SA > 2♦": "xkY", "1♣ > 1♥ > 1SA > pas": "nGu", "1♣ > 1♥ > 1SA > 2♣ > 2♦ > 2♥": "kR3", "1♣ > 1♥ > 1SA > 2♣ > 2♦ > 2SA": "pkE", "1♣ > 1♥ > 1SA > 2♣ > 2♦ > 3♣": "Uhw", "1♣ > 1♥ > 1SA > 2♣ > 2♦ > 3♦": "Rqe", "1♣ > 1♥ > 1SA > 2♦ > 2♥": "keR", "1♣ > 1♥ > 1SA > 2♦ > 2SA": "OuR", "1♣ > 1♥ > 1SA > 2♦ > 2SA > 3♥": "tof", "1♣ > 1♥ > 1SA > 2♦ > 2SA > 3SA": "xyc", "1♣ > 1♥ > 1SA > 2♦ > 2SA > 3♣": "_lS", "1♣ > 1♥ > 1SA > 2♦ > 2SA > 3♦": "tKG", "1♣ > 1♥ > 2SA > 3♣ > 3♥": "bDi", "1♣ > 1♥ > 2SA > 3♣ > 3♦": "dU-", "1♣ > 1♠ > 1SA > 2♠": "jeI", "1♣ > 1♠ > 1SA > 2♣": "539", "1♣ > 1♠ > 1SA > 2♦": "MbW", "1♣ > 1♠ > 1SA > pas": "mCX", "1♣ > 1♠ > 1SA > 2♣ > 2♦ > 2♠": "crj", "1♣ > 1♠ > 1SA > 2♣ > 2♦ > 2SA": "ZD7", "1♣ > 1♠ > 1SA > 2♣ > 2♦ > 3♣": "ZN-", "1♣ > 1♠ > 1SA > 2♣ > 2♦ > 3♦": "VEv", "1♣ > 1♠ > 1SA > 2♦ > 2♠": "0KR", "1♣ > 1♠ > 1SA > 2♦ > 2SA": "sgS", "1♣ > 1♠ > 1SA > 2♦ > 2SA > 3♠": "u9T", "1♣ > 1♠ > 1SA > 2♦ > 2SA > 3SA": "tRd", "1♣ > 1♠ > 1SA > 2♦ > 2SA > 3♣": "Ric", "1♣ > 1♠ > 1SA > 2♦ > 2SA > 3♦": "C_d", "1♣ > 1♠ > 2SA > 3♣ > 3♠": "yjc", "1♣ > 1♠ > 2SA > 3♣ > 3♥": "f1h", "1♣ > 1♠ > 2SA > 3♣ > 3♦": "OqG", "1♦ > 1♥ > 1SA > 2♥": "j-N", "1♦ > 1♥ > 1SA > 2♣": "TPz", "1♦ > 1♥ > 1SA > 2♦": "xkY", "1♦ > 1♥ > 1SA > pas": "nGu", "1♦ > 1♥ > 1SA > 2♣ > 2♦ > 2♥": "kR3", "1♦ > 1♥ > 1SA > 2♣ > 2♦ > 2SA": "pkE", "1♦ > 1♥ > 1SA > 2♣ > 2♦ > 3♣": "Uhw", "1♦ > 1♥ > 1SA > 2♣ > 2♦ > 3♦": "Rqe", "1♦ > 1♥ > 1SA > 2♦ > 2♥": "keR", "1♦ > 1♥ > 1SA > 2♦ > 2SA": "OuR", "1♦ > 1♥ > 1SA > 2♦ > 2SA > 3♥": "tof", "1♦ > 1♥ > 1SA > 2♦ > 2SA > 3SA": "xyc", "1♦ > 1♥ > 1SA > 2♦ > 2SA > 3♣": "_lS", "1♦ > 1♥ > 1SA > 2♦ > 2SA > 3♦": "tKG", "1♦ > 1♥ > 2SA > 3♣ > 3♥": "bDi", "1♦ > 1♥ > 2SA > 3♣ > 3♦": "dU-", "1♦ > 1♠ > 1SA > 2♠": "jeI", "1♦ > 1♠ > 1SA > 2♣": "539", "1♦ > 1♠ > 1SA > 2♦": "MbW", "1♦ > 1♠ > 1SA > pas": "mCX", "1♦ > 1♠ > 1SA > 2♣ > 2♦ > 2♠": "crj", "1♦ > 1♠ > 1SA > 2♣ > 2♦ > 2SA": "ZD7", "1♦ > 1♠ > 1SA > 2♣ > 2♦ > 3♣": "ZN-", "1♦ > 1♠ > 1SA > 2♣ > 2♦ > 3♦": "VEv", "1♦ > 1♠ > 1SA > 2♦ > 2♠": "0KR", "1♦ > 1♠ > 1SA > 2♦ > 2SA": "sgS", "1♦ > 1♠ > 1SA > 2♦ > 2SA > 3♠": "u9T", "1♦ > 1♠ > 1SA > 2♦ > 2SA > 3SA": "tRd", "1♦ > 1♠ > 1SA > 2♦ > 2SA > 3♣": "Ric", "1♦ > 1♠ > 1SA > 2♦ > 2SA > 3♦": "C_d", "1♦ > 1♠ > 2SA > 3♣ > 3♠": "yjc", "1♦ > 1♠ > 2SA > 3♣ > 3♥": "f1h", "1♦ > 1♠ > 2SA > 3♣ > 3♦": "OqG", "2♣ > 2SA": "766", "2♣ > 2♥": "8zu", "2♣ > 2♠": "np9", "2♣ > 2♦": "2sm", "2♣ > 3♣": "xYp", "2♣ > 3♦": "0A3", "2♣ > 2SA > 3♣": "SHz", "2♣ > 2SA > 3♦": "e8X", "2♣ > 2SA > 3♥": "Q1R", "2♣ > 2SA > 3♠": "t7S", "2♣ > 2SA > 3SA": "yl-", "2♦ > 2♥": "npw", "2♦ > 2♠": "z-S", "2♦ > 2SA": "xwp", "2♦ > 2♥ > pas": "_AV", "2♦ > 2♥ > 2♠": "vll", "2♦ > 2♠ > pas": "vll", "2♦ > 2♠ > 3♥": "obj", "2♦ > 2♠ > 4♥": "Mo-", "2♦ > 2SA > 3♣": "tOR", "2♦ > 2SA > 3♦": "To5", "2♦ > 2SA > 3♥": "HUG", "2♦ > 2SA > 3♠": "cb0", "2♥ > 2SA": "iJZ", "2♥ > 3♣": "5C4", "2♥ > 3♦": "RDB", "2♥ > 2♠": "FTx", "2♥ > pas": "Gm5", "2♥ > 2SA > 3♣": "-HK", "2♥ > 2SA > 3♦": "Hpm", "2♥ > 2SA > 3♥": "7Ln", "2♥ > 2SA > 3♠": "9Fm", "2♥ > 2SA > 3SA": "5b-", "2♠ > 2SA": "2AY", "2♠ > 3♣": "X4Q", "2♠ > 3♦": "auN", "2♠ > 3♥": "cnZ", "2♠ > pas": "0Xj", "2♠ > 2SA > 3♣": "gI5", "2♠ > 2SA > 3♦": "k-S", "2♠ > 2SA > 3♠": "nIZ", "2♠ > 2SA > 3♥": "DFi", "2♠ > 2SA > 3SA": "u0k", "1SA > 3♦ > 3♥": "w6h", "1SA > 3♦ > 3♥ > 3SA": "Xg5", "1SA > 3♦ > 3♥ > 4♣": "FVi", "1SA > 3♦ > 3♥ > 4♦": "FjY", "1SA > 3♥ > 3♠": "w6h", "1SA > 3♥ > 3♠ > 3SA": "l_t", "1SA > 3♥ > 3♠ > 4♣": "9ll", "1SA > 3♥ > 3♠ > 4♦": "Zrl", "1SA > 3♥ > 3♠ > 4♥": "CUE", "1SA > 4SA > pas": "w84", "1SA > 4SA > 6SA": "zgf", "1♥ > 1♠ > 2♠": "Kv9", "1♥ > 1♠ > 2♥": "JFH", "1♥ > 1♠ > 3♥": "yjy", "1♥ > 1♠ > 2♣": "y7J", "1♥ > 1♠ > 2♦": "y7J", "1♥ > 1♠ > 1SA": "pvI", "1♥ > 1♠ > 3♠": "qal", "1♥ > 1♠ > 4♠": "ghA", "1♥ > 1♠ > 3♣": "xNA", "1♥ > 1♠ > 3♦": "xNA", "1♣ > 1♥ > 2♥": "mis", "1♣ > 1♥ > 3♥": "uRU", "1♣ > 1♥ > 4♥": "1aq", "1♣ > 1♥ > 1SA": "PiI", "1♣ > 1♥ > 2SA": "CRb", "1♣ > 1♥ > 2♣": "SqQ", "1♣ > 1♥ > 3♣": "vDs", "1♣ > 1♥ > 3SA": "C3e", "1♣ > 1♥ > 1♠": "v8V", "1♣ > 1♥ > 2♠": "EeL", "1♣ > 1♥ > 2♦": "66J", "1♣ > 1♠ > 2♠": "BJc", "1♣ > 1♠ > 3♠": "qal", "1♣ > 1♠ > 4♠": "ghA", "1♣ > 1♠ > 1SA": "PiI", "1♣ > 1♠ > 2SA": "CRb", "1♣ > 1♠ > 2♣": "SqQ", "1♣ > 1♠ > 3♣": "vDs", "1♣ > 1♠ > 3SA": "C3e", "1♣ > 1♠ > 2♦": "66J", "1♣ > 1♠ > 2♥": "66J", "1♦ > 1♥ > 2♥": "mis", "1♦ > 1♥ > 3♥": "uRU", "1♦ > 1♥ > 4♥": "1aq", "1♦ > 1♥ > 1SA": "PiI", "1♦ > 1♥ > 2SA": "CRb", "1♦ > 1♥ > 2♦": "oSM", "1♦ > 1♥ > 3♦": "7mK", "1♦ > 1♥ > 3SA": "lSI", "1♦ > 1♥ > 1♠": "v8V", "1♦ > 1♥ > 2♠": "EeL", "1♦ > 1♥ > 2♣": "zIJ", "1♦ > 1♠ > 2♠": "BJc", "1♦ > 1♠ > 3♠": "qal", "1♦ > 1♠ > 4♠": "ghA", "1♦ > 1♠ > 1SA": "PiI", "1♦ > 1♠ > 2SA": "CRb", "1♦ > 1♠ > 2♦": "oSM", "1♦ > 1♠ > 3♦": "7mK", "1♦ > 1♠ > 3SA": "lSI", "1♦ > 1♠ > 2♣": "zIJ", "1♦ > 1♠ > 2♥": "66J", "1♣ > 1♦ > 1♥": "qSa", "1♣ > 1♦ > 1♠": "Zv8", "1♣ > 1♦ > 1SA": "1cK", "1♣ > 1♦ > 2♣": "wRv", "1♣ > 1♦ > 3♣": "vDs", "1♣ > 1♦ > 3SA": "C3e", "1♦ > 2♣ > 2♦": "oSM", "1♦ > 2♣ > 2♥": "66J", "1♦ > 2♣ > 2♠": "h0E", "1♦ > 2♣ > 2SA": "RJu", "1♦ > 2♣ > 3♦": "7mK", "1♦ > 2♣ > 3SA": "lSI", "2♣ > 2♦ > 2♥": "1GS", "2♣ > 2♦ > 2♠": "wJ2", "1♣ > 1♥ > 2♥ > pas": "NhL", "1♣ > 1♥ > 2♥ > 3♥": "vXl", "1♣ > 1♥ > 2♥ > 4♥": "hsn", "1♣ > 1♥ > 2♥ > 3♥ > pas": "D5k", "1♣ > 1♥ > 2♥ > 3♥ > 4♥": "7q4", "1♣ > 1♠ > 2♠ > pas": "NhL", "1♣ > 1♠ > 2♠ > 3♠": "vXl", "1♣ > 1♠ > 2♠ > 4♠": "hsn", "1♣ > 1♠ > 2♠ > 3♠ > pas": "D5k", "1♣ > 1♠ > 2♠ > 3♠ > 4♠": "7q4", "1♦ > 1♥ > 2♥ > pas": "NhL", "1♦ > 1♥ > 2♥ > 3♥": "vXl", "1♦ > 1♥ > 2♥ > 4♥": "hsn", "1♦ > 1♥ > 2♥ > 3♥ > pas": "D5k", "1♦ > 1♥ > 2♥ > 3♥ > 4♥": "7q4", "1♦ > 1♠ > 2♠ > pas": "NhL", "1♦ > 1♠ > 2♠ > 3♠": "vXl", "1♦ > 1♠ > 2♠ > 4♠": "hsn", "1♦ > 1♠ > 2♠ > 3♠ > pas": "D5k", "1♦ > 1♠ > 2♠ > 3♠ > 4♠": "7q4", "2SA > 3♠ > 4♣ > 4SA > 5♣": "fod", "2SA > 3♠ > 4♣ > 4SA > 5♦": "Utw", "2SA > 3♠ > 4♣ > 4SA > 5♥": "Ufi", "2SA > 3♠ > 4♣ > 4SA > 5♠": "lK8", "1♣ > 1♥ > 1SA > 2♣ > 2♦": "hZE", "1♣ > 1♠ > 1SA > 2♣ > 2♦": "hZE", "1♦ > 1♥ > 1SA > 2♣ > 2♦": "hZE", "1♦ > 1♠ > 1SA > 2♣ > 2♦": "hZE", "1♣ > 1♥ > 1♠ > 2♥": "j-N", "1♣ > 1♥ > 1♠ > 2♣": "TPz", "1♣ > 1♥ > 1♠ > 2♦": "xkY", "1♣ > 1♥ > 1♠ > 2♣ > 2♦": "hZE", "1♣ > 1♥ > 1♠ > 2♦ > 2♥": "keR", "1♣ > 1♥ > 1♠ > 2♦ > 2SA": "OuR", "1♣ > 1♥ > 1♠ > 2♦ > 2SA > 3♥": "tof", "1♣ > 1♥ > 1♠ > 2♦ > 2SA > 3SA": "xyc", "1♣ > 1♥ > 1♠ > 2♦ > 2SA > 3♣": "_lS", "1♣ > 1♥ > 1♠ > 2♦ > 2SA > 3♦": "tKG", "1♣ > 1♥ > 1♠ > 2♣ > 2♦ > 2♥": "kR3", "1♣ > 1♥ > 1♠ > 2♣ > 2♦ > 2SA": "pkE", "1♣ > 1♥ > 1♠ > 2♣ > 2♦ > 3♣": "Uhw", "1♣ > 1♥ > 1♠ > 2♣ > 2♦ > 3♦": "Rqe", "1♦ > 1♥ > 1♠ > 2♥": "j-N", "1♦ > 1♥ > 1♠ > 2♣": "TPz", "1♦ > 1♥ > 1♠ > 2♦": "xkY", "1♦ > 1♥ > 1♠ > 2♣ > 2♦": "hZE", "1♦ > 1♥ > 1♠ > 2♦ > 2♥": "keR", "1♦ > 1♥ > 1♠ > 2♦ > 2SA": "OuR", "1♦ > 1♥ > 1♠ > 2♦ > 2SA > 3♥": "tof", "1♦ > 1♥ > 1♠ > 2♦ > 2SA > 3SA": "xyc", "1♦ > 1♥ > 1♠ > 2♦ > 2SA > 3♣": "_lS", "1♦ > 1♥ > 1♠ > 2♦ > 2SA > 3♦": "tKG", "1♦ > 1♥ > 1♠ > 2♣ > 2♦ > 2♥": "kR3", "1♦ > 1♥ > 1♠ > 2♣ > 2♦ > 2SA": "pkE", "1♦ > 1♥ > 1♠ > 2♣ > 2♦ > 3♣": "Uhw", "1♦ > 1♥ > 1♠ > 2♣ > 2♦ > 3♦": "Rqe", "1SA > 2♣ > 3♣ > 3SA": "Emd", "1SA > 2♣ > 3♣ > 4♥": "Zlk", "1SA > 2♣ > 3♥ > 3SA": "Emd", "1SA > 2♣ > 3♥ > 4♥": "Zlk", "1SA > 2♣ > 3♦ > 3SA": "U6q", "1SA > 2♣ > 3♦ > 4♠": "GAx", "1SA > 2♣ > 3♠ > 3SA": "U6q", "1SA > 2♣ > 3♠ > 4♠": "GAx", "2SA > 3♥ > 4♠": "yh-", "2SA > 3♥ > 3♠": "fIl", "2SA > 3♠ > 4♣": "I3l", "2♣ > 2♥ > pas": "Ny3", "2♣ > 2♠ > pas": "Ny3", "(1♣) > dbl": "grq", "(1♣) > 1SA": "uY6", "(1♣) > 2♣": "yJc", "(1♣) > 2SA": "Q7J", "(1♣) > 1♦": "l8h", "(1♣) > 1♥": "3an", "(1♣) > 1♠": "_sH", "(1♦) > dbl": "grq", "(1♦) > 1SA": "_Yb", "(1♦) > 2♦": "yJc", "(1♦) > 2SA": "Q7J", "(1♦) > 2♣": "qsg", "(1♦) > 1♥": "3an", "(1♦) > 1♠": "_sH", "(1♥) > dbl": "grq", "(1♥) > 1SA": "9pt", "(1♥) > 2♥": "y5y", "(1♥) > 2SA": "lBY", "(1♥) > 2♣": "qsg", "(1♥) > 2♦": "u1W", "(1♥) > 1♠": "_sH", "(1♠) > dbl": "grq", "(1♠) > 1SA": "LEJ", "(1♠) > 2♠": "YeQ", "(1♠) > 2SA": "lBY", "(1♠) > 2♣": "qsg", "(1♠) > 2♦": "u1W", "(1♠) > 2♥": "siA", "(1SA sterk) > 2♣": "87V", "(1SA sterk) > 2♦": "vCb", "(1SA sterk) > 2♥": "HGo", "(1SA sterk) > 2♠": "XHZ", "(1SA sterk) > 2SA": "AHG", "(1SA sterk) > dbl": "iDm", "(1SA sterk) > pas": "zEU", "(2♦ zwak) > dbl": "-ox", "(2♦ zwak) > 2SA": "n_Y", "(2♦ zwak) > 2♥": "tCV", "(2♦ zwak) > 2♠": "kCY", "(2♦ zwak) > 3♣": "VL9", "(2♦ zwak) > 4♦": "YTN", "(2♥) > dbl": "-ox", "(2♥) > 2SA": "n_Y", "(2♥) > 2♠": "kCY", "(2♥) > 3♣": "VL9", "(2♥) > 3♦": "a2W", "(2♥) > 4♣": "9tC", "(2♥) > 4♦": "sug", "(2♥) > 4♥": "f6m", "(2♠) > dbl": "-ox", "(2♠) > 2SA": "n_Y", "(2♠) > 3♣": "VL9", "(2♠) > 3♦": "a2W", "(2♠) > 3♥": "td_", "(2♠) > 4♣": "XBU", "(2♠) > 4♦": "DE_", "(2♠) > 4♠": "f6m", "(1♣) > dbl > 1♦": "BPz", "(1♣) > dbl > 1♥": "BPz", "(1♣) > dbl > 1♠": "BPz", "(1♦) > dbl > 2♣": "BPz", "(1♦) > dbl > 1♥": "BPz", "(1♦) > dbl > 1♠": "BPz", "(1♥) > dbl > 2♣": "BPz", "(1♥) > dbl > 2♦": "BPz", "(1♥) > dbl > 1♠": "BPz", "(1♠) > dbl > 2♣": "BPz", "(1♠) > dbl > 2♦": "BPz", "(1♠) > dbl > 2♥": "BPz", "(1♣) > 1SA > 2♦": "Bax", "(1♣) > 1SA > 2♥": "KYY", "(1♦) > 1SA > 2♣": "Bax", "(1♦) > 1SA > 2♥": "KYY", "(1♥) > 1SA > 2♠": "Bax", "(1♥) > 1SA > 2♣": "KYY", "(1♠) > 1SA > 2♥": "Bax", "(1♠) > 1SA > 2♣": "KYY", "(1SA sterk) > 2♣ > 2♥": "xMZ", "(1SA sterk) > 2♣ > 2♠": "N4c", "(1SA sterk) > 2♣ > 2♦": "egk", "(1SA sterk) > 2♣ > 3♥": "kv8", "(1SA sterk) > 2♣ > 3♠": "zrq", "(1SA sterk) > 2♦ > 2♥": "L8d", "(1SA sterk) > 2♦ > 2♠": "lOX", "(1SA sterk) > 2♦ > 2SA": "Dqo", "(1SA sterk) > 2♥ > pas": "swF", "(1SA sterk) > 2♥ > 3♥": "n49", "(1SA sterk) > 2♥ > 2SA": "dsx", "(1SA sterk) > 2♥ > 3♣": "EWR", "(1SA sterk) > 2♠ > pas": "Ptu", "(1SA sterk) > 2♠ > 3♠": "_Ce", "(1SA sterk) > 2♠ > 2SA": "dsx", "(1SA sterk) > 2♠ > 3♣": "7xn", "(1SA sterk) > 2SA > 3♣": "Uxb", "(1SA sterk) > 2SA > 3♦": "VFi", "(2♦ zwak) > dbl > 2♥": "TZ8", "(2♦ zwak) > dbl > 2♠": "6hX", "(2♦ zwak) > dbl > 2SA": "n-e", "(2♦ zwak) > dbl > 3♣": "vOf", "(2♦ zwak) > dbl > 3♥": "9Fs", "(2♦ zwak) > dbl > 3♠": "Bkq", "(2♦ zwak) > dbl > 3SA": "kba", "(2♦ zwak) > dbl > 2SA > 3♣": "JC-", "(2♦ zwak) > dbl > 2SA > 3♣ > pas": "-yN", "(2♦ zwak) > dbl > 2SA > 3♣ > 3SA": "Xrk", "(2♦ zwak) > 2♥ > pas": "iHf", "(2♦ zwak) > 2♥ > 2SA": "lO0", "(2♦ zwak) > 2♥ > 3SA": "4PX", "(2♦ zwak) > 2♠ > pas": "iHf", "(2♦ zwak) > 2♠ > 2SA": "lO0", "(2♦ zwak) > 2♠ > 3SA": "4PX", "(2♥) > dbl > 2♠": "6hX", "(2♥) > dbl > 2SA": "n-e", "(2♥) > dbl > 3♣": "vOf", "(2♥) > dbl > 3♦": "DMj", "(2♥) > dbl > 3♠": "Bkq", "(2♥) > dbl > 3SA": "V3C", "(2♥) > dbl > 2SA > 3♣": "JC-", "(2♥) > dbl > 2SA > 3♣ > pas": "-yN", "(2♥) > dbl > 2SA > 3♣ > 3♦": "BPz", "(2♥) > dbl > 2SA > 3♣ > 3SA": "VHM", "(2♥) > 2♠ > pas": "iHf", "(2♥) > 2♠ > 2SA": "lO0", "(2♥) > 2♠ > 3SA": "4PX", "(2♠) > dbl > 2SA": "n-e", "(2♠) > dbl > 3♣": "vOf", "(2♠) > dbl > 3♦": "DMj", "(2♠) > dbl > 3♥": "9Fs", "(2♠) > dbl > 3SA": "2Kv", "(2♠) > dbl > 2SA > 3♣": "JC-", "(2♠) > dbl > 2SA > 3♣ > pas": "-yN", "(2♠) > dbl > 2SA > 3♣ > 3♦": "BPz", "(2♠) > dbl > 2SA > 3♣ > 3♥": "BPz", "(2♠) > dbl > 2SA > 3♣ > 3SA": "noM", "3SA > 4♣": "fry", "1♣ > 2♣ > 3♣": "SoS", "1♦ > 2♦ > 3♣": "g9i", "1♦ > 2♦ > 3♦": "SoS", "1♣ > 1♥ > 2SA > 3♣": "3Pz", "1♣ > 1♠ > 2SA > 3♣": "Hgj", "1♦ > 1♥ > 2SA > 3♣": "3Pz", "1♦ > 1♠ > 2SA > 3♣": "Hgj", "1♠ > 3♥": "GpS", "1♠ > 2♥ > 2SA": "czm", "1♠ > 2♥ > 3SA": "F4G", "1SA > 2♠ > 2SA > 3♣": "GEe", "1SA > 2♠ > 2SA > 3SA": "7qy", "1SA > 2SA > 3♣ > 3♦": "Ko-", "1SA > 2SA > 3♣ > 3SA": "oVp", "2SA > 3♠ > 4♣ > 4SA": "AxH", "2♣ > 2♦ > 2SA": "nL0", "2♣ > 2♦ > 3♣": "Z3B", "2♣ > 2♦ > 3♦": "g44", "2♣ > 2♦ > 3♥": "Ran", "2♣ > 2♦ > 3♠": "vAW", "2♣ > 2♦ > 4♣": "v43", "2♣ > 2♦ > 4♦": "_FA", "2♣ > 2♦ > 4♥": "Z2n", "2♣ > 2♦ > 4♠": "5X7", "2♣ > 2♥ > 2SA": "nL0", "2♣ > 2♥ > 3♣": "Z3B", "2♣ > 2♥ > 3♦": "g44", "2♣ > 2♥ > 3♥": "Ran", "2♣ > 2♥ > 3♠": "vAW", "2♣ > 2♥ > 4♣": "v43", "2♣ > 2♥ > 4♦": "_FA", "2♣ > 2♥ > 4♥": "Z2n", "2♣ > 2♥ > 4♠": "5X7", "2♣ > 2♠ > 2SA": "nL0", "2♣ > 2♠ > 3♣": "Z3B", "2♣ > 2♠ > 3♦": "g44", "2♣ > 2♠ > 3♥": "Ran", "2♣ > 2♠ > 3♠": "vAW", "2♣ > 2♠ > 4♣": "v43", "2♣ > 2♠ > 4♦": "_FA", "2♣ > 2♠ > 4♥": "Z2n", "2♣ > 2♠ > 4♠": "5X7", "2♦ > 2♥ > 2SA": "8Mq", "2♦ > 2♥ > 3♣": "0Br", "2♦ > 2♥ > 3♦": "vg7", "2♦ > 2♥ > 3♥": "IIu", "2♦ > 2♥ > 3♠": "PaL", "2♦ > 2♥ > 3SA": "zyV", "2♦ > 2♥ > 4♣": "LA_", "2♦ > 2♥ > 4♦": "It2", "2♦ > 2SA > 3SA": "q3V", "2♦ > 2SA > 4♣": "0Br", "2♦ > 2SA > 4♦": "vg7", "2♦ > 2SA > 4♥": "9dW", "2♦ > 2SA > 4♠": "F-z", "2♥ > 3♥": "pQ0", "2♥ > 3♠": "U7i", "2♥ > 4♥": "Niu", "2♠ > 3♠": "VMm", "2♠ > 4♥": "grf", "2♠ > 4♠": "7xh", "1SA > 2♣ > 3♣ > 3♥": "beD", "1SA > 2♣ > 3♦ > 3♠": "sxK", "1SA > 2♣ > 3♥ > pas": "beD", "1SA > 2♣ > 3♠ > pas": "sxK", "2SA > 3♠ > 4♣ > 4♥ > 4SA": "iPZ", "2SA > 3♠ > 4♣ > 4♥ > 5♣": "epK", "2SA > 3♠ > 4♣ > 4♥ > 6♣": "L1L", "(1♣) > 2♦": "pDD", "(1♣) > 2♥": "U4I", "(1♣) > 2♠": "AWh", "(1♣) > 1SA > 2SA": "Spm", "(1♣) > 2♦ > 3♦": "f05", "(1♣) > 2♥ > 3♥": "f05", "(1♣) > 2♥ > 4♥": "mMS", "(1♣) > 2♠ > 3♠": "f05", "(1♣) > 2♠ > 4♠": "mMS", "(1♦) > 2♥": "U4I", "(1♦) > 2♠": "AWh", "(1♦) > 1SA > 2SA": "Eti", "(1♦) > 2♥ > 3♥": "f05", "(1♦) > 2♥ > 4♥": "mMS", "(1♦) > 2♠ > 3♠": "f05", "(1♦) > 2♠ > 4♠": "mMS", "(1♥) > 2♠": "ahr", "(1♥) > 1SA > 2SA": "QwF", "(1♠) > 1SA > 2SA": "qoX", "(1SA zwak) > pas": "Ns3", "(1SA zwak) > 2♣": "qsg", "(1SA zwak) > 2♦": "u1W", "(1SA zwak) > 2♥": "siA", "(1SA zwak) > 2♠": "eI6", "(2♦ zwak) > 3♦": "nC6", "(2♦ zwak) > 3♥": "td_", "(2♦ zwak) > 3♠": "ruw", "(2♦ zwak) > 4♣": "6Qt", "(2♦ zwak) > 4♥": "syy", "(2♦ zwak) > 4♠": "syy", "(2♦ zwak) > dbl > 3♦": "iQ5", "(2♥) > 3♥": "N3r", "(2♥) > 3♠": "ruw", "(2♥) > 4♠": "syy", "(2♥) > dbl > 3♥": "iQ5", "(2♠) > 3♠": "w6e", "(2♠) > 4♥": "syy", "(2♠) > dbl > 3♠": "iQ5", "(2♦ Multi) > pas": "_T7", "(2♦ Multi) > 2♥": "kOy", "(2♦ Multi) > 2♠": "jv8", "(2♦ Multi) > 2SA": "Iio", "(2♦ Multi) > 3♣": "SN0", "(2♦ Multi) > 3♦": "Zu1", "(2♦ Multi) > 3♥": "GT5", "(2♦ Multi) > 3♠": "o9F", "(3 in een kleur) > pas": "ZpP", "(3 in een kleur) > 3SA": "sNv", "(1♣) > dbl > 2♦": "7xd", "(1♣) > dbl > 2♥": "7xd", "(1♣) > dbl > 2♠": "7xd", "(1♣) > dbl > 2♣": "-Yz", "(1♦) > dbl > 3♣": "7xd", "(1♦) > dbl > 2♥": "7xd", "(1♦) > dbl > 2♠": "7xd", "(1♦) > dbl > 2♦": "-Yz", "(1♥) > dbl > 3♣": "7xd", "(1♥) > dbl > 3♦": "7xd", "(1♥) > dbl > 2♠": "7xd", "(1♥) > dbl > 2♥": "-Yz", "(1♠) > dbl > 3♣": "7xd", "(1♠) > dbl > 3♦": "7xd", "(1♠) > dbl > 3♥": "7xd", "(1♠) > dbl > 2♠": "-Yz", "(1♣) > 1♦ > 2♦": "rKw", "(1♣) > 1♦ > 2♣": "4nG", "(1♣) > 1♦ > 1♥": "cEn", "(1♣) > 1♦ > 1♠": "cEn", "(1♣) > 1♥ > 2♥": "rKw", "(1♣) > 1♥ > 2♣": "4nG", "(1♣) > 1♥ > 2♦": "cEn", "(1♣) > 1♥ > 1♠": "cEn", "(1♣) > 1♠ > 2♠": "rKw", "(1♣) > 1♠ > 2♣": "4nG", "(1♣) > 1♠ > 2♦": "cEn", "(1♣) > 1♠ > 2♥": "cEn", "(1♦) > 1♥ > 2♥": "rKw", "(1♦) > 1♥ > 2♦": "4nG", "(1♦) > 1♥ > 2♣": "cEn", "(1♦) > 1♥ > 1♠": "cEn", "(1♦) > 1♠ > 2♠": "rKw", "(1♦) > 1♠ > 2♦": "4nG", "(1♦) > 1♠ > 2♣": "cEn", "(1♦) > 1♠ > 2♥": "cEn", "(1♥) > 1♠ > 2♠": "rKw", "(1♥) > 1♠ > 2♥": "4nG", "(1♥) > 1♠ > 2♣": "cEn", "(1♥) > 1♠ > 2♦": "cEn", "(1♣) > 1SA > 2♣": "JUO", "(1♦) > 1SA > 2♦": "das", "(1♥) > 1SA > 2♥": "T7m", "(1♠) > 1SA > 2♠": "l6o", "(2♦ zwak) > 2♥ > 3♥": "gVR", "(2♦ zwak) > 2♥ > 3♦": "vY9", "(2♦ zwak) > 2♥ > 3♣": "cEb", "(2♦ zwak) > 2♥ > 2♠": "cEb", "(2♦ zwak) > 2♠ > 3♠": "-Su", "(2♦ zwak) > 2♠ > 3♦": "vY9", "(2♦ zwak) > 2♠ > 3♣": "meA", "(2♦ zwak) > 2♠ > 3♥": "meA", "(2♥) > 2♠ > 3♠": "-Su", "(2♥) > 2♠ > 3♥": "vY9", "(2♥) > 2♠ > 3♣": "meA", "(2♥) > 2♠ > 3♦": "meA"};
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
