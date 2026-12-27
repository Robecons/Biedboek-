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
const f205=(h_,oth_=["♣","♦","♠"])=>(()=>{const u=[];for(const s_ of oth_)if(((h_.n(s_)>=3) && (f204(h_.k(s_))>=2)))u.push(s_);return u})();
const f206=(h_,hw_=f198,ts_=f205)=>((15<=hw_(h_) && hw_(h_)<=17) && !waar(ts_(h_)));
const f207=(h_)=>f200(h_,"Met 15-17 pt. en geen kleur waarin je hulp nodig hebt is het 2SA: de generieke trial.");
const f208=(h_,hw_=f198,ts_=f205,s_="♣")=>((15<=hw_(h_) && hw_(h_)<=17) && (gelijk(ts_(h_),[s_])));
const f209=(h_,s_="♣")=>f200(h_,["Met 15-17 pt. en 2 of 3 verliezers in ",s_," vraag je daar om hulp."].join(''));
const f210=(h_,hw_=f198,ts_=f205,s_="♦")=>((15<=hw_(h_) && hw_(h_)<=17) && (gelijk(ts_(h_),[s_])));
const f211=(h_,s_="♦")=>f200(h_,["Met 15-17 pt. en 2 of 3 verliezers in ",s_," vraag je daar om hulp."].join(''));
const f212=(h_,hw_=f198,ts_=f205,s_="♠")=>((15<=hw_(h_) && hw_(h_)<=17) && (gelijk(ts_(h_),[s_])));
const f213=(h_,s_="♠")=>f200(h_,["Met 15-17 pt. en 2 of 3 verliezers in ",s_," vraag je daar om hulp."].join(''));
const f214=(h_)=>(f197(h_)>=18);
const f215=(h_,M_="♥")=>f200(h_,["Vanaf 18 pt. bied je meteen 4",M_,"."].join(''));
const f216=(h_)=>(waar(true)?f197(h_):h_.p);
const f217=(h_)=>(f216(h_)<=8);
const f218=(h_)=>f200(h_,"6-8 pt. is een minimum: afzwaaien.");
const f219=(h_)=>(f216(h_)>=9);
const f220=(h_)=>f200(h_,"Vanaf 9 pt. heb je een maximum: de manche.");
const f221=(h_,s_="♣")=>(f204(h_.k(s_))<=1);
const f222=(h_,s_="♣")=>((gelijk(f204(h_.k(s_)),2)) && (f216(h_)>=9));
const f223=(h_,s_="♣")=>f200(h_,["Twee verliezers in ",s_,", maar vanaf 9 pt. heb je een maximum: toch de manche."].join(''));
const f224=(h_,s_="♣")=>((gelijk(f204(h_.k(s_)),2)) && (f216(h_)<=8));
const f225=(h_,s_="♣")=>f200(h_,["Twee verliezers in ",s_," en 6-8 pt. is een minimum: niet verder."].join(''));
const f226=(h_,s_="♦")=>(f204(h_.k(s_))<=1);
const f227=(h_,s_="♦")=>((gelijk(f204(h_.k(s_)),2)) && (f216(h_)>=9));
const f228=(h_,s_="♦")=>f200(h_,["Twee verliezers in ",s_,", maar vanaf 9 pt. heb je een maximum: toch de manche."].join(''));
const f229=(h_,s_="♦")=>((gelijk(f204(h_.k(s_)),2)) && (f216(h_)<=8));
const f230=(h_,s_="♦")=>f200(h_,["Twee verliezers in ",s_," en 6-8 pt. is een minimum: niet verder."].join(''));
const f231=(h_,s_="♠")=>(f204(h_.k(s_))<=1);
const f232=(h_,s_="♠")=>((gelijk(f204(h_.k(s_)),2)) && (f216(h_)>=9));
const f233=(h_,s_="♠")=>f200(h_,["Twee verliezers in ",s_,", maar vanaf 9 pt. heb je een maximum: toch de manche."].join(''));
const f234=(h_,s_="♠")=>((gelijk(f204(h_.k(s_)),2)) && (f216(h_)<=8));
const f235=(h_,s_="♠")=>f200(h_,["Twee verliezers in ",s_," en 6-8 pt. is een minimum: niet verder."].join(''));
const f236=(h_,M_="♠",o_="♥")=>((h_.n(M_)>=5) && (h_.n(o_)<5) && (h_.r20 || (h_.p>=12)) && (h_.p>=10) && !waar(f41(h_)) && !((h_.n(M_)>=6) && (h_.p<=11)));
const f237=(h_,M_="♠")=>(waar(true)?f197(h_):plus(plus(h_.p,som((()=>{const u=[];for(const [i_,x_] of genummerd(h_.l))if((!gelijk(op("♠♥♦♣",i_),M_)))u.push(haal({[0]:3,[1]:2},x_,0));return u})())),max(0,(h_.n(M_)-5))));
const f238=(h_,hw_=f237)=>(11<=hw_(h_) && hw_(h_)<=(waar(true)?13:12));
const f239=(h_,hw_=f237)=>((waar(true)?plus(13,1):13)<=hw_(h_) && hw_(h_)<=14);
const f240=(h_,M_="♠")=>f200(h_,["Met 14 pt. bied je 3",M_,"."].join(''));
const f241=(h_,oth_=["♣","♦","♥"])=>(()=>{const u=[];for(const s_ of oth_)if(((h_.n(s_)>=3) && (f204(h_.k(s_))>=2)))u.push(s_);return u})();
const f242=(h_,hw_=f237,ts_=f241)=>((15<=hw_(h_) && hw_(h_)<=17) && !waar(ts_(h_)));
const f243=(h_,hw_=f237,ts_=f241,s_="♣")=>((15<=hw_(h_) && hw_(h_)<=17) && (gelijk(ts_(h_),[s_])));
const f244=(h_,hw_=f237,ts_=f241,s_="♦")=>((15<=hw_(h_) && hw_(h_)<=17) && (gelijk(ts_(h_),[s_])));
const f245=(h_,hw_=f237,ts_=f241,s_="♥")=>((15<=hw_(h_) && hw_(h_)<=17) && (gelijk(ts_(h_),[s_])));
const f246=(h_,s_="♥")=>f200(h_,["Met 15-17 pt. en 2 of 3 verliezers in ",s_," vraag je daar om hulp."].join(''));
const f247=(h_,M_="♠")=>f200(h_,["Vanaf 18 pt. bied je meteen 4",M_,"."].join(''));
const f248=(h_,s_="♥")=>(f204(h_.k(s_))<=1);
const f249=(h_,s_="♥")=>((gelijk(f204(h_.k(s_)),2)) && (f216(h_)>=9));
const f250=(h_,s_="♥")=>f200(h_,["Twee verliezers in ",s_,", maar vanaf 9 pt. heb je een maximum: toch de manche."].join(''));
const f251=(h_,s_="♥")=>((gelijk(f204(h_.k(s_)),2)) && (f216(h_)<=8));
const f252=(h_,s_="♥")=>f200(h_,["Twee verliezers in ",s_," en 6-8 pt. is een minimum: niet verder."].join(''));
const f253=(h_)=>true;
const f254=(h_)=>(6<=h_.p && h_.p<=10);
const f255=(h_,M_="♥",o_="♠")=>((h_.n(M_)>=5) && (h_.n(o_)<4) && (max(h_.D,h_.C)<=5) && (max(h_.l)<=6));
const f256=(h_,rp_=f255)=>rp_(h_);
const f257=(h_,f_=f254,pre_=f256)=>(pre_(h_) && f_(h_));
const f258=(h_)=>(11<=h_.p && h_.p<=12);
const f259=(h_,f_=f258,pre_=f256)=>(pre_(h_) && f_(h_));
const f260=(h_)=>(13<=h_.p && h_.p<=17);
const f261=(h_,f_=f260,pre_=f256)=>(pre_(h_) && f_(h_));
const f262=(h_,M_="♥",o_="♠")=>((gelijk(h_.n(M_),4)) && (h_.n(o_)<((gelijk(M_,"♥"))?5:4)) && (6<=h_.p && h_.p<=10) && (max(h_.D,h_.C)<6));
const f263=(h_,rp_=f255)=>(rp_(h_) && (11<=h_.p && h_.p<=12));
const f264=(h_,M_="♥")=>((h_.n(M_)>=6) && (h_.p>=11));
const f265=(h_,M_="♥")=>((gelijk(h_.n(M_),5)) && (h_.p>=11) && (max(h_.D,h_.C)<5));
const f266=(h_,M_="♥")=>((gelijk(h_.n(M_),5)) && (h_.C>=5));
const f267=(h_,M_="♥")=>((gelijk(h_.n(M_),5)) && (h_.D>=5));
const f268=(h_,m_="♣",M_="♥")=>(h_.bal && (12<=h_.p && h_.p<=13) && (max(h_.S,h_.H)<=4) && (h_.n(M_)<4) && !((gelijk(M_,"♥")) && (gelijk(h_.S,4))) && ((gelijk(m_,"♣"))?((h_.C>=3) && (h_.C>=h_.D)):((h_.D>=4) && (h_.D>=h_.C))));
const f269=(h_,M_="♥")=>(gelijk(h_.n(M_),3));
const f270=(h_,M_="♥")=>(h_.n(M_)<3);
const f271=(h_,rp_=f255)=>(rp_(h_) && (13<=h_.p && h_.p<=17));
const f272=(h_,M_="♥")=>(h_.n(M_)>=6);
const f273=(h_,M_="♥")=>((gelijk(h_.n(M_),5)) && (max(h_.D,h_.C)<5));
const f274=(h_,m_="♣",M_="♥")=>(h_.bal && (18<=h_.p && h_.p<=19) && (max(h_.S,h_.H)<=4) && (h_.n(M_)<4) && !((gelijk(M_,"♥")) && (gelijk(h_.S,4))) && ((gelijk(m_,"♣"))?((h_.C>=3) && (h_.C>=h_.D)):((h_.D>=4) && (h_.D>=h_.C))));
const f275=(h_)=>(gelijk(h_.H,3));
const f276=(h_)=>(h_.H<3);
const f277=(h_,M_="♠",o_="♥")=>((h_.n(M_)>=5) && (h_.n(o_)<4) && (max(h_.D,h_.C)<=5) && (max(h_.l)<=6));
const f278=(h_,rp_=f277)=>rp_(h_);
const f279=(h_,f_=f254,pre_=f278)=>(pre_(h_) && f_(h_));
const f280=(h_,f_=f258,pre_=f278)=>(pre_(h_) && f_(h_));
const f281=(h_,f_=f260,pre_=f278)=>(pre_(h_) && f_(h_));
const f282=(h_,M_="♠",o_="♥")=>((gelijk(h_.n(M_),4)) && (h_.n(o_)<((gelijk(M_,"♥"))?5:4)) && (6<=h_.p && h_.p<=10) && (max(h_.D,h_.C)<6));
const f283=(h_,rp_=f277)=>(rp_(h_) && (11<=h_.p && h_.p<=12));
const f284=(h_,M_="♠")=>((h_.n(M_)>=6) && (h_.p>=11));
const f285=(h_,M_="♠")=>((gelijk(h_.n(M_),5)) && (h_.p>=11) && (max(h_.D,h_.C)<5));
const f286=(h_,M_="♠")=>((gelijk(h_.n(M_),5)) && (h_.C>=5));
const f287=(h_,M_="♠")=>((gelijk(h_.n(M_),5)) && (h_.D>=5));
const f288=(h_,m_="♣",M_="♠")=>(h_.bal && (12<=h_.p && h_.p<=13) && (max(h_.S,h_.H)<=4) && (h_.n(M_)<4) && !((gelijk(M_,"♥")) && (gelijk(h_.S,4))) && ((gelijk(m_,"♣"))?((h_.C>=3) && (h_.C>=h_.D)):((h_.D>=4) && (h_.D>=h_.C))));
const f289=(h_,M_="♠")=>(gelijk(h_.n(M_),3));
const f290=(h_,M_="♠")=>(h_.n(M_)<3);
const f291=(h_,rp_=f277)=>(rp_(h_) && (13<=h_.p && h_.p<=17));
const f292=(h_,M_="♠")=>(h_.n(M_)>=6);
const f293=(h_,M_="♠")=>((gelijk(h_.n(M_),5)) && (max(h_.D,h_.C)<5));
const f294=(h_,m_="♣",M_="♠")=>(h_.bal && (18<=h_.p && h_.p<=19) && (max(h_.S,h_.H)<=4) && (h_.n(M_)<4) && !((gelijk(M_,"♥")) && (gelijk(h_.S,4))) && ((gelijk(m_,"♣"))?((h_.C>=3) && (h_.C>=h_.D)):((h_.D>=4) && (h_.D>=h_.C))));
const f295=(h_)=>(gelijk(h_.S,3));
const f296=(h_)=>((h_.S<3) && (gelijk(h_.H,4)));
const f297=(h_)=>((h_.S<3) && (h_.H<4));
const f298=(h_,m_="♦",M_="♥")=>(h_.bal && (12<=h_.p && h_.p<=13) && (max(h_.S,h_.H)<=4) && (h_.n(M_)<4) && !((gelijk(M_,"♥")) && (gelijk(h_.S,4))) && ((gelijk(m_,"♣"))?((h_.C>=3) && (h_.C>=h_.D)):((h_.D>=4) && (h_.D>=h_.C))));
const f299=(h_,m_="♦",M_="♥")=>(h_.bal && (18<=h_.p && h_.p<=19) && (max(h_.S,h_.H)<=4) && (h_.n(M_)<4) && !((gelijk(M_,"♥")) && (gelijk(h_.S,4))) && ((gelijk(m_,"♣"))?((h_.C>=3) && (h_.C>=h_.D)):((h_.D>=4) && (h_.D>=h_.C))));
const f300=(h_,m_="♦",M_="♠")=>(h_.bal && (12<=h_.p && h_.p<=13) && (max(h_.S,h_.H)<=4) && (h_.n(M_)<4) && !((gelijk(M_,"♥")) && (gelijk(h_.S,4))) && ((gelijk(m_,"♣"))?((h_.C>=3) && (h_.C>=h_.D)):((h_.D>=4) && (h_.D>=h_.C))));
const f301=(h_,m_="♦",M_="♠")=>(h_.bal && (18<=h_.p && h_.p<=19) && (max(h_.S,h_.H)<=4) && (h_.n(M_)<4) && !((gelijk(M_,"♥")) && (gelijk(h_.S,4))) && ((gelijk(m_,"♣"))?((h_.C>=3) && (h_.C>=h_.D)):((h_.D>=4) && (h_.D>=h_.C))));
const f302=(h_)=>((som((()=>{const u=[];for(const x_ of h_.l)u.push((x_>=5));return u})())<=1) && (h_.p<=19));
const f303=(h_)=>(h_.p>=15);
const f304=(h_)=>((h_.p<=13) && (h_.H>=3) && (h_.H>h_.S));
const f305=(h_)=>((h_.p<=13) && (h_.S>=3) && (h_.S>h_.H));
const f306=(h_)=>((h_.p<=13) && (gelijk(h_.S,h_.H)) && (max(h_.D,h_.C)<6));
const f307=(h_)=>((h_.p<=13) && (h_.C>=6) && (max(h_.S,h_.H)<3));
const f308=(h_)=>((h_.p<=13) && (h_.D>=6) && (max(h_.S,h_.H)<3));
const f309=(h_)=>((6<=h_.p && h_.p<=10) && (h_.S>=4) && (h_.H>=4) && (plus(h_.S,h_.H)<=9));
const f310=(h_)=>((h_.p<=8) && (gelijk(plus(h_.S,h_.H),9)));
const f311=(h_)=>((h_.p<=8) && (gelijk(h_.S,h_.H)));
const f312=(h_)=>((h_.p>=9) && (gelijk(h_.S,5)));
const f313=(h_)=>((h_.p>=9) && (gelijk(h_.H,5)));
const f314=(h_)=>((h_.p>=9) && (gelijk(h_.S,h_.H)));
const f315=(h_)=>((max(h_.S,h_.H)<5) && (max(h_.l)<6));
const f316=(h_)=>(h_.p<=(waar(true)?11:9));
const f317=(h_)=>((10<=h_.p && h_.p<=13) && (h_.H<3));
const f318=(h_)=>(((waar(true)?12:11)<=h_.p && h_.p<=13) && (h_.H>=3) && (h_.S<3));
const f319=(h_)=>(15<=h_.p && h_.p<=19);
const f320=(h_)=>((gelijk(max(h_.S,h_.H),6)) && (min(h_.S,h_.H)<4) && (9<=h_.p && h_.p<=11) && (max(h_.D,h_.C)<5));
const f321=(h_)=>(gelijk(h_.H,6));
const f322=(h_)=>(gelijk(h_.S,6));
const f323=(h_)=>som((()=>{const u=[];for(const x_ of h_.l)u.push(haal((waar(false)?{[1]:2,[0]:3}:{[2]:1,[1]:2,[0]:3}),x_,0));return u})());
const f324=(h_)=>plus(h_.p,(waar(true)?f323(h_):0));
const f325=(h_)=>((gelijk(h_.H,6)) && (f324(h_)<=((waar(true) && !waar(false))?11:10)));
const f326=(h_)=>{var n_=plus(h_.p,f323(h_));var w_=[];if((zit(0,h_.l))){var w_=plus(w_,["3 voor je renonce"]);}if((zit(1,h_.l))){var w_=plus(w_,["2 voor je singleton"]);}if((gelijk(op(h_.q,2),op(h_.q,3)) && gelijk(op(h_.q,3),2))){var w_=plus(w_,["2 voor je twee doubletons"]);}else{if((zit(2,h_.l))){var w_=plus(w_,["1 voor je doubleton"]);}}var t_=["Je telt ",h_.p," pt. plus ",lijst(w_).join(" en "),", dus ",n_," pt."].join('');return plus(["♥ is je kleur. ",t_," "].join(''),((n_<=11)?"Met 11 pt. na herwaardering bied je 3♥.":"Vanaf 12 pt. na herwaardering bied je 4♥."));};
const f327=(h_)=>((gelijk(h_.H,6)) && (f324(h_)>((waar(true) && !waar(false))?11:10)));
const f328=(h_)=>((gelijk(h_.H,6)) && (h_.p<=10));
const f329=(h_)=>((gelijk(h_.S,6)) && (h_.p<=10));
const f330=(h_)=>((gelijk(h_.S,6)) && (gelijk(h_.p,11)));
const f331=(h_)=>((gelijk(h_.H,6)) && (gelijk(h_.p,11)));
const f332=(h_,M_="♥")=>(((16<=h_.p && h_.p<=20) && (max(h_.l)<6) && ((gelijk(M_,"♥")) || (h_.S>=2))) || (h_.p<=13));
const f333=(h_)=>(h_.p>=16);
const f334=(h_,m_="♣",M_="♥",o_="♠")=>((h_.n(m_)>=6) && (h_.n(M_)<=1) && (7<=h_.p && h_.p<=13) && (h_.n(o_)<4));
const f335=(h_,m_="♦",M_="♥",o_="♠")=>((h_.n(m_)>=6) && (h_.n(M_)<=1) && (7<=h_.p && h_.p<=13) && (h_.n(o_)<4));
const f336=(h_,M_="♥",o_="♠")=>((h_.n(o_)>=6) && (h_.n(M_)<=1) && (7<=h_.p && h_.p<=13));
const f337=(h_,M_="♥")=>((h_.n(M_)<=2) && (h_.p<=13) && (max((()=>{const u=[];for(const s_ of "♠♥♦♣")if((!gelijk(s_,M_)))u.push(h_.n(s_));return u})())<6));
const f338=(h_,M_="♥",o_="♠")=>((h_.n(o_)<4) && (max(h_.D,h_.C)<5) && (((gelijk(h_.n(M_),5)) && (6<=h_.p && h_.p<=11) && !((h_.p>=10) && h_.r20)) || ((gelijk(h_.n(M_),6)) && (6<=h_.p && h_.p<=8))));
const f339=(h_,M_="♥",o_="♠")=>((gelijk(h_.n(M_),5)) && (h_.p<=8) && (h_.n(o_)<3));
const f340=(h_,M_="♥",o_="♠")=>((gelijk(h_.n(M_),5)) && (h_.p<=8) && (gelijk(h_.n(o_),3)));
const f341=(h_,M_="♥")=>(gelijk(h_.n(M_),6));
const f342=(h_,M_="♥",o_="♠")=>((gelijk(h_.n(M_),5)) && (h_.p>=9) && (gelijk(h_.n(o_),3)));
const f343=(h_,M_="♥",o_="♠")=>((gelijk(h_.n(M_),5)) && (h_.p>=9) && (h_.n(o_)<3));
const f344=(h_,M_="♠")=>(((16<=h_.p && h_.p<=20) && (max(h_.l)<6) && ((gelijk(M_,"♥")) || (h_.S>=2))) || (h_.p<=13));
const f345=(h_,m_="♣",M_="♠",o_="♥")=>((h_.n(m_)>=6) && (h_.n(M_)<=1) && (7<=h_.p && h_.p<=13) && (h_.n(o_)<4));
const f346=(h_,m_="♦",M_="♠",o_="♥")=>((h_.n(m_)>=6) && (h_.n(M_)<=1) && (7<=h_.p && h_.p<=13) && (h_.n(o_)<4));
const f347=(h_,M_="♠",o_="♥")=>((h_.n(o_)>=6) && (h_.n(M_)<=1) && (7<=h_.p && h_.p<=13));
const f348=(h_,M_="♠")=>((h_.n(M_)<=2) && (h_.p<=13) && (max((()=>{const u=[];for(const s_ of "♠♥♦♣")if((!gelijk(s_,M_)))u.push(h_.n(s_));return u})())<6));
const f349=(h_,M_="♠",o_="♥")=>((h_.n(o_)<4) && (max(h_.D,h_.C)<5) && (((gelijk(h_.n(M_),5)) && (6<=h_.p && h_.p<=11) && !((h_.p>=10) && h_.r20)) || ((gelijk(h_.n(M_),6)) && (6<=h_.p && h_.p<=8))));
const f350=(h_,M_="♠",o_="♥")=>((gelijk(h_.n(M_),5)) && (h_.p<=8) && (h_.n(o_)<3));
const f351=(h_,M_="♠",o_="♥")=>((gelijk(h_.n(M_),5)) && (h_.p<=8) && (gelijk(h_.n(o_),3)));
const f352=(h_,M_="♠")=>(gelijk(h_.n(M_),6));
const f353=(h_,M_="♠",o_="♥")=>((gelijk(h_.n(M_),5)) && (h_.p>=9) && (gelijk(h_.n(o_),3)));
const f354=(h_,M_="♠",o_="♥")=>((gelijk(h_.n(M_),5)) && (h_.p>=9) && (h_.n(o_)<3));
const f355=(h_,M_="♥")=>((gelijk(h_.n(M_),5)) && (10<=h_.p && h_.p<=14));
const f356=(h_,o_="♠")=>(gelijk(h_.n(o_),4));
const f357=(h_,m_="♣")=>(gelijk(h_.n(m_),5));
const f358=(h_,m_="♦")=>(gelijk(h_.n(m_),5));
const f359=(h_,M_="♥",e_=[f355,[["3SA",f356,"5 krt. ♥ en 4 krt. ♠ met 10+ pt.: 3SA maakt je verdeling bekend."],["4♣",f357,"5 krt. ♥ en 5 krt. ♣: die tweede kleur bied je nu."],["4♦",f358,"5 krt. ♥ en 5 krt. ♦: die tweede kleur bied je nu."]]])=>(op(e_,0)(h_) || (f21(h_) && (gelijk(h_.n(M_),5)) && (gelijk(h_.p,9))));
const f360=(h_,M_="♠")=>((gelijk(h_.n(M_),5)) && (10<=h_.p && h_.p<=14));
const f361=(h_,o_="♥")=>(gelijk(h_.n(o_),4));
const f362=(h_,M_="♠",e_=[f360,[["3SA",f361,"5 krt. ♠ en 4 krt. ♥ met 10+ pt.: 3SA maakt je verdeling bekend."],["4♣",f357,"5 krt. ♠ en 5 krt. ♣: die tweede kleur bied je nu."],["4♦",f358,"5 krt. ♠ en 5 krt. ♦: die tweede kleur bied je nu."],["4♥",f92,"5-5 in ♥ en ♠: na 3♥ en 3♠ bied je 4♥."]]])=>(op(e_,0)(h_) || (f21(h_) && (gelijk(h_.n(M_),5)) && (gelijk(h_.p,9))));
const f363=(h_,kw_)=>{var [p_,S_,H_,D_,C_]=[h_.p,h_.S,h_.H,h_.D,h_.C];if((waar(true) && (max(S_,H_)>=7))){if(((gelijk(max(S_,H_),7)) && (min(S_,H_)<4) && (max(D_,C_)<5) && (9<=p_ && p_<=11))){if(waar(h_.r20)){return ((S_>H_)?"1♠":"1♥");}if(!waar(kw_)){return ((S_>H_)?"3♠":"3♥");}}return null;}if(((6<=p_ && p_<=10) && (S_>=4) && (H_>=4) && (plus(S_,H_)<=9))){return "2♣";}if(((max(S_,H_)>=6) && (min(S_,H_)<4) && (9<=p_ && p_<=11) && (max(D_,C_)<5))){return "2♦";}if(((max(h_.l)>=7) || (p_>22) || (zit(p_,[18,19])))){return null;}if(waar(f41(h_))){return "1SA";}if(waar(f98(h_))){return "2SA";}if((p_>=20)){return null;}if(((p_>=12) || ((p_>=10) && h_.r20))){if((max(S_,H_)>=5)){return ((gelijk(S_,H_))?null:((S_>H_)?"1♠":"1♥"));}if(((D_>C_) && (D_>=4))){return "1♦";}if((C_>D_)){return "1♣";}return null;}if(((max(S_,H_)>=5) && (min(S_,H_)<4) && (max(D_,C_)<5))){var M_=((S_>H_)?"♠":"♥");if((gelijk(max(S_,H_),5))){return (waar((waar(kw_)?(10<=p_ && p_<=11):(6<=p_ && p_<=11)))?plus("2",M_):((p_<=9)?"pas":null));}if((p_<=8)){return ((!waar(kw_) && (p_>=6))?plus("2",M_):((waar(kw_) || (p_<=3))?"pas":null));}return null;}if(((p_<=9) && (max(h_.l)<=5) && (max(S_,H_)<5))){return "pas";}return null;};
const f364=(h_,kw_)=>{if(((zit(h_.p,[18,19])) && (max(h_.l)<7) && (op(h_.q,1)<6))){if((h_.bal && (gelijk(h_.p,19)) && (h_.D<4) && (max(h_.S,h_.H)<5))){return "2SA";}if((max(h_.S,h_.H)>=5)){return ((gelijk(h_.S,h_.H))?null:((h_.S>h_.H)?"1♠":"1♥"));}return (((h_.D>h_.C) && (h_.D>=4))?"1♦":((h_.C>h_.D)?"1♣":null));}return f363(h_,kw_);};
const f365=(h_)=>((gelijk(f364(h_,0),"1♥")) && (h_.H<=6) && (h_.H>h_.S));
const f366=(h_)=>((3<=h_.S && h_.S<=4) && (12<=h_.p && h_.p<=14));
const f367=(h_)=>plus([h_.S," krt. ♠ en 12-14 pt.: 2♠."].join(''),((max(h_.D,h_.C)>=4)?" Steun gaat voor je tweede kleur.":""));
const f368=(h_)=>((gelijk(h_.H,6)) && (h_.S<3) && (max(h_.D,h_.C)<4));
const f369=(h_)=>(f368(h_) && (11<=h_.p && h_.p<=14));
const f370=(h_)=>(f368(h_) && (15<=h_.p && h_.p<=17));
const f371=(h_,m_)=>((h_.n(m_)>=4) && (h_.n(m_)>h_.n(((gelijk(m_,"♣"))?"♦":"♣"))) && (h_.S<=3) && !((gelijk(h_.S,3)) && ((h_.p<15) || (h_.p>17))));
const f372=(h_,m_="♣")=>(f371(h_,m_) && (12<=h_.p && h_.p<=17));
const f373=(h_,m_)=>plus(["5+ krt. ♥ en 4+ krt. ",m_," met 12-17 pt.: je tweede kleur."].join(''),((gelijk(h_.S,3))?" Met 3 krt. ♠ steun je alleen met 12-14 pt.":""));
const f374=(h_,m_="♣")=>f373(h_,m_);
const f375=(h_,m_="♦")=>(f371(h_,m_) && (12<=h_.p && h_.p<=17));
const f376=(h_,m_="♦")=>f373(h_,m_);
const f377=(h_)=>((gelijk(h_.H,5)) && h_.bal && (h_.S<=2) && (max(h_.D,h_.C)<4) && (h_.p<=13));
const f378=(h_)=>((gelijk(h_.S,4)) && (15<=h_.p && h_.p<=17));
const f379=(h_)=>((gelijk(h_.S,4)) && (18<=h_.p && h_.p<=19));
const f380=(h_,m_)=>((h_.n(m_)>=4) && (h_.n(m_)>h_.n(((gelijk(m_,"♣"))?"♦":"♣"))) && (h_.S<3));
const f381=(h_,m_="♣")=>(f380(h_,m_) && (18<=h_.p && h_.p<=19));
const f382=(h_,m_="♦")=>(f380(h_,m_) && (18<=h_.p && h_.p<=19));
const f383=(h_,m_="♣")=>(gelijk(f364(h_,0),plus("1",m_)));
const f384=(h_)=>((gelijk(h_.D,h_.C) && gelijk(h_.C,3)) && (gelijk(max(h_.S,h_.H),4)) && (12<=h_.p && h_.p<=13));
const f385=(h_,f_=f383)=>(f384(h_) || f_(h_));
const f386=(h_,M_="♥")=>(gelijk(h_.n(M_),4));
const f387=(h_,a_=12,b_=14,fit_=f386)=>(fit_(h_) && (a_<=h_.p && h_.p<=b_));
const f388=(h_,a_=15,b_=17,fit_=f386)=>(fit_(h_) && (a_<=h_.p && h_.p<=b_));
const f389=(h_,a_=18,b_=19,fit_=f386)=>(fit_(h_) && (a_<=h_.p && h_.p<=b_));
const f390=(h_,M_="♥")=>((h_.n(M_)<4) && !((gelijk(M_,"♥")) && (h_.S>=4)));
const f391=(h_,geen_=f390)=>(geen_(h_) && h_.bal && (12<=h_.p && h_.p<=13));
const f392=(h_,geen_=f390)=>(geen_(h_) && h_.bal && (18<=h_.p && h_.p<=19));
const f393=(h_,m_="♣",geen_=f390)=>(geen_(h_) && (gelijk(h_.n(m_),6)) && (op(h_.q,1)<4));
const f394=(h_,a_=11,c_=14,lang_=f393)=>(lang_(h_) && (a_<=h_.p && h_.p<=c_));
const f395=(h_,a_=15,c_=17,lang_=f393)=>(lang_(h_) && (a_<=h_.p && h_.p<=c_));
const f396=(h_,a_=18,c_=19,lang_=f393)=>(lang_(h_) && (a_<=h_.p && h_.p<=c_));
const f397=(h_)=>((gelijk(h_.S,4)) && (h_.H<4) && (12<=h_.p && h_.p<=17));
const f398=(h_)=>((gelijk(h_.S,4)) && (h_.H<4) && (18<=h_.p && h_.p<=19));
const f399=(h_,geen_=f390)=>(geen_(h_) && (h_.C>=5) && (h_.D>=4) && (h_.C>h_.D) && (16<=h_.p && h_.p<=19));
const f400=(h_,M_="♥")=>((gelijk(h_.n(M_),3)) && (min(h_.l)<=1) && (12<=h_.p && h_.p<=14));
const f401=(h_,M_="♠")=>(gelijk(h_.n(M_),4));
const f402=(h_,a_=12,b_=14,fit_=f401)=>(fit_(h_) && (a_<=h_.p && h_.p<=b_));
const f403=(h_,a_=15,b_=17,fit_=f401)=>(fit_(h_) && (a_<=h_.p && h_.p<=b_));
const f404=(h_,a_=18,b_=19,fit_=f401)=>(fit_(h_) && (a_<=h_.p && h_.p<=b_));
const f405=(h_,M_="♠")=>((h_.n(M_)<4) && !((gelijk(M_,"♥")) && (h_.S>=4)));
const f406=(h_,geen_=f405)=>(geen_(h_) && h_.bal && (12<=h_.p && h_.p<=13));
const f407=(h_,geen_=f405)=>(geen_(h_) && h_.bal && (18<=h_.p && h_.p<=19));
const f408=(h_,m_="♣",geen_=f405)=>(geen_(h_) && (gelijk(h_.n(m_),6)) && (op(h_.q,1)<4));
const f409=(h_,a_=11,c_=14,lang_=f408)=>(lang_(h_) && (a_<=h_.p && h_.p<=c_));
const f410=(h_,a_=15,c_=17,lang_=f408)=>(lang_(h_) && (a_<=h_.p && h_.p<=c_));
const f411=(h_,a_=18,c_=19,lang_=f408)=>(lang_(h_) && (a_<=h_.p && h_.p<=c_));
const f412=(h_,geen_=f405)=>(geen_(h_) && (h_.C>=5) && (h_.D>=4) && (h_.C>h_.D) && (16<=h_.p && h_.p<=19));
const f413=(h_,m_="♣")=>((h_.S<4) && (gelijk(h_.H,4)) && (h_.n(m_)>=5) && (16<=h_.p && h_.p<=19));
const f414=(h_,M_="♠")=>((gelijk(h_.n(M_),3)) && (min(h_.l)<=1) && (12<=h_.p && h_.p<=14));
const f415=(h_,m_="♦")=>(gelijk(f364(h_,0),plus("1",m_)));
const f416=(h_,m_="♦",geen_=f390)=>(geen_(h_) && (gelijk(h_.n(m_),6)) && (op(h_.q,1)<4));
const f417=(h_,a_=11,c_=14,lang_=f416)=>(lang_(h_) && (a_<=h_.p && h_.p<=c_));
const f418=(h_,a_=15,c_=17,lang_=f416)=>(lang_(h_) && (a_<=h_.p && h_.p<=c_));
const f419=(h_,a_=18,c_=19,lang_=f416)=>(lang_(h_) && (a_<=h_.p && h_.p<=c_));
const f420=(h_,geen_=f390)=>(geen_(h_) && (h_.D>=5) && (h_.C>=4) && (12<=h_.p && h_.p<=17));
const f421=(h_,m_="♦",geen_=f405)=>(geen_(h_) && (gelijk(h_.n(m_),6)) && (op(h_.q,1)<4));
const f422=(h_,a_=11,c_=14,lang_=f421)=>(lang_(h_) && (a_<=h_.p && h_.p<=c_));
const f423=(h_,a_=15,c_=17,lang_=f421)=>(lang_(h_) && (a_<=h_.p && h_.p<=c_));
const f424=(h_,a_=18,c_=19,lang_=f421)=>(lang_(h_) && (a_<=h_.p && h_.p<=c_));
const f425=(h_,geen_=f405)=>(geen_(h_) && (h_.D>=5) && (h_.C>=4) && (12<=h_.p && h_.p<=17));
const f426=(h_,m_="♦")=>((h_.S<4) && (gelijk(h_.H,4)) && (h_.n(m_)>=5) && (16<=h_.p && h_.p<=19));
const f427=(h_)=>(gelijk(f364(h_,0),"1♣"));
const f428=(h_,f_=f427)=>(f384(h_) || f_(h_));
const f429=(h_,M_="♥")=>((gelijk(h_.n(M_),4)) && (h_.C>=5) && (16<=h_.p && h_.p<=19));
const f430=(h_,M_="♠")=>((gelijk(h_.n(M_),4)) && (h_.C>=5) && (16<=h_.p && h_.p<=19));
const f431=(h_)=>(h_.bal && (12<=h_.p && h_.p<=13));
const f432=(h_)=>plus("Evenwichtig met 12-13 pt.: 1SA.",((gelijk(max(h_.S,h_.H),4))?" Je vierkaart hoog sla je over: partner heeft er meestal geen, en 1♥ of 1♠ is 16-19 pt.":""));
const f433=(h_)=>((gelijk(h_.C,5)) && (min(h_.l)<=1) && (h_.D<4) && (11<=h_.p && h_.p<=15));
const f434=(h_)=>((gelijk(h_.C,6)) && (11<=h_.p && h_.p<=15));
const f435=(h_)=>((gelijk(h_.C,6)) && (15<=h_.p && h_.p<=17));
const f436=(h_)=>((gelijk(h_.C,6)) && (18<=h_.p && h_.p<=19));
const f437=(h_)=>(gelijk(f364(h_,0),"1♦"));
const f438=(h_)=>((gelijk(h_.D,6)) && (11<=h_.p && h_.p<=14));
const f439=(h_,M_="♥")=>((gelijk(h_.n(M_),4)) && (h_.D>=5) && (16<=h_.p && h_.p<=19));
const f440=(h_,M_="♠")=>((gelijk(h_.n(M_),4)) && (h_.D>=5) && (16<=h_.p && h_.p<=19));
const f441=(h_)=>(h_.bal && (12<=h_.p && h_.p<=13) && (max(h_.S,h_.H)<4));
const f442=(h_)=>((gelijk(h_.D,6)) && (15<=h_.p && h_.p<=17));
const f443=(h_)=>((gelijk(h_.D,6)) && (18<=h_.p && h_.p<=19));
const f444=(h_)=>(h_.H>=h_.S);
const f445=(h_)=>((gelijk(h_.S,h_.H))?"4-4 in de hoge kleuren: dan bied je altijd 2♥.":"♥ is je langste hoge kleur.");
const f446=(h_)=>(h_.S>h_.H);
const f447=(na_,h_)=>false;
const f448=(na_,h_)=>{var e_=op(P,na_);if((!waar(op(e_,0)(h_)) || f447(na_,h_))){return null;}var ok_=(()=>{const u=[];for(const r_ of op(e_,1))if(waar(op(r_,1)(h_)))u.push(op(r_,0));return u})();return ((gelijk(len(ok_),1))?ok_.pop():null);};
const f449=(h_,m_="♣",M_="♥")=>((h_.n(M_)>=4) && (f197(h_)<=16) && (gelijk(f448(plus("1",m_),h_),plus("1",M_))));
const f450=(h_)=>(f197(h_)<=10);
const f451=(h_)=>f200(h_,"T/m 10 pt. pas je.");
const f452=(h_)=>(11<=f197(h_) && f197(h_)<=12);
const f453=(h_,M_="♥")=>f200(h_,["Met 11-12 pt. nodig je uit met 3",M_,"."].join(''));
const f454=(h_)=>(f197(h_)>=13);
const f455=(h_,M_="♥")=>f200(h_,["Vanaf 13 pt. bied je 4",M_,"."].join(''));
const f456=(h_,m_="♣",M_="♥")=>((gelijk(h_.n(M_),4)) && (12<=h_.p && h_.p<=14) && ((gelijk(f363(h_,false),plus("1",m_))) || ((gelijk(m_,"♣")) && f384(h_))));
const f457=(h_)=>(gelijk(f197(h_),12));
const f458=(h_)=>f200(h_,"Met 12 pt. heb je een minimum en pas je.");
const f459=(h_,M_="♥")=>f200(h_,["Vanaf 13 pt. neem je de uitnodiging aan met 4",M_,"."].join(''));
const f460=(h_,m_="♣",M_="♠")=>((h_.n(M_)>=4) && (f197(h_)<=16) && (gelijk(f448(plus("1",m_),h_),plus("1",M_))));
const f461=(h_,M_="♠")=>f200(h_,["Met 11-12 pt. nodig je uit met 3",M_,"."].join(''));
const f462=(h_,M_="♠")=>f200(h_,["Vanaf 13 pt. bied je 4",M_,"."].join(''));
const f463=(h_,m_="♣",M_="♠")=>((gelijk(h_.n(M_),4)) && (12<=h_.p && h_.p<=14) && ((gelijk(f363(h_,false),plus("1",m_))) || ((gelijk(m_,"♣")) && f384(h_))));
const f464=(h_,M_="♠")=>f200(h_,["Vanaf 13 pt. neem je de uitnodiging aan met 4",M_,"."].join(''));
const f465=(h_,m_="♦",M_="♥")=>((h_.n(M_)>=4) && (f197(h_)<=16) && (gelijk(f448(plus("1",m_),h_),plus("1",M_))));
const f466=(h_,m_="♦",M_="♥")=>((gelijk(h_.n(M_),4)) && (12<=h_.p && h_.p<=14) && ((gelijk(f363(h_,false),plus("1",m_))) || ((gelijk(m_,"♣")) && f384(h_))));
const f467=(h_,m_="♦",M_="♠")=>((h_.n(M_)>=4) && (f197(h_)<=16) && (gelijk(f448(plus("1",m_),h_),plus("1",M_))));
const f468=(h_,m_="♦",M_="♠")=>((gelijk(h_.n(M_),4)) && (12<=h_.p && h_.p<=14) && ((gelijk(f363(h_,false),plus("1",m_))) || ((gelijk(m_,"♣")) && f384(h_))));
const f469=(h_,t_)=>{return plus(som((()=>{const u=[];for(const x_ of h_.h)u.push((zit("A",x_)));return u})()),(zit("H",h_.k(t_))));};
const f470=(h_)=>{var k_=f469(h_,"♣");var v_=(zit("V",h_.k("♣")));return ((k_<5) && (gelijk("5♣",op(["5♣","5♦",(waar(v_)?"5♠":"5♥"),"5♣","5♦"],k_))));};
const f471=(h_)=>{var k_=f469(h_,"♣");var a_=som((()=>{const u=[];for(const x_ of h_.h)u.push((zit("A",x_)));return u})());return plus(plus(plus(["RKC met ♣ als troef: ",a_," ",((gelijk(a_,1))?"aas":"azen")].join(''),((zit("H",h_.k("♣")))?" en ♣H":", geen ♣H")),[", dus ",k_," keycard",((gelijk(k_,1))?"":"s"),"."].join('')),((gelijk(k_,2))?[" Met twee keycards vertel je ook over ♣V: die heb je ",((zit("V",h_.k("♣")))?"wel":"niet"),"."].join(''):" 5♣ is 0 of 3, 5♦ is 1 of 4."));};
const f472=(h_)=>{var k_=f469(h_,"♣");var v_=(zit("V",h_.k("♣")));return ((k_<5) && (gelijk("5♦",op(["5♣","5♦",(waar(v_)?"5♠":"5♥"),"5♣","5♦"],k_))));};
const f473=(h_)=>{var k_=f469(h_,"♣");var v_=(zit("V",h_.k("♣")));return ((k_<5) && (gelijk("5♥",op(["5♣","5♦",(waar(v_)?"5♠":"5♥"),"5♣","5♦"],k_))));};
const f474=(h_)=>{var k_=f469(h_,"♣");var v_=(zit("V",h_.k("♣")));return ((k_<5) && (gelijk("5♠",op(["5♣","5♦",(waar(v_)?"5♠":"5♥"),"5♣","5♦"],k_))));};
const f475=(h_)=>((5<=h_.H && h_.H<=6) && (h_.S<4) && (max(h_.D,h_.C)<=4));
const f476=(h_)=>(8<=h_.p && h_.p<=9);
const f477=(h_,M_="♥")=>(h_.n(M_)>=3);
const f478=(h_,M_="♠")=>(h_.n(M_)>=3);
const f479=(h_,M_="♠")=>(h_.n(M_)<4);
const f480=(h_,M_="♥")=>(h_.n(M_)<4);
const f481=(h_)=>((gelijk(h_.S,4)) && (gelijk(h_.p,22)));
const f482=(h_)=>!((gelijk(h_.S,4)) && (gelijk(h_.p,22)));
const f483=(h_)=>(h_.p<=9);
const f484=(h_,rest_=["♦","♥","♠"],s_="♣")=>((11<=h_.p && h_.p<=15) && alle((()=>{const u=[];for(const x_ of rest_)u.push((3<=h_.n(x_) && h_.n(x_)<=4));return u})()) && (h_.n(s_)<=2));
const f485=(h_,rest_=["♦","♥","♠"])=>((17<=h_.p && h_.p<=20) && (gelijk(som((()=>{const u=[];for(const x_ of rest_)u.push((h_.n(x_)>=5));return u})()),1)) && (max(h_.l)<=6));
const f486=(h_,un_=["♥","♠"],mn_=["♦"])=>((10<=h_.p && h_.p<=15) && een((()=>{const u=[];for(const M_ of un_)u.push((gelijk(h_.n(M_),4)));return u})()) && een((()=>{const u=[];for(const m_ of mn_)u.push((h_.n(m_)>=5));return u})()) && alle((()=>{const u=[];for(const M_ of un_)u.push((h_.n(M_)<5));return u})()));
const f487=(h_)=>((h_.S>=4) && (h_.H>=4) && (plus(h_.S,h_.H)<=9) && (6<=h_.p && h_.p<=10));
const f488=(h_)=>((h_.S>=5) && (h_.H>=5) && (8<=h_.p && h_.p<=11));
const f489=(h_,x_="♦",rest_=["♦","♥","♠"],un_=["♥","♠"])=>((11<=h_.p && h_.p<=15) && (h_.n(x_)>=5) && alle((()=>{const u=[];for(const y_ of rest_)if((!gelijk(y_,x_)))u.push((h_.n(y_)<4));return u})()));
const f490=(h_,x_="♥",rest_=["♦","♥","♠"],un_=["♥","♠"])=>((11<=h_.p && h_.p<=15) && (h_.n(x_)>=5) && alle((()=>{const u=[];for(const y_ of rest_)if((!gelijk(y_,x_)))u.push((h_.n(y_)<4));return u})()));
const f491=(h_,x_="♠",rest_=["♦","♥","♠"],un_=["♥","♠"])=>((11<=h_.p && h_.p<=15) && (h_.n(x_)>=5) && alle((()=>{const u=[];for(const y_ of rest_)if((!gelijk(y_,x_)))u.push((h_.n(y_)<4));return u})()));
const f492=(h_,rest_=["♣","♥","♠"],s_="♦")=>((11<=h_.p && h_.p<=15) && alle((()=>{const u=[];for(const x_ of rest_)u.push((3<=h_.n(x_) && h_.n(x_)<=4));return u})()) && (h_.n(s_)<=2));
const f493=(h_,rest_=["♣","♥","♠"])=>((17<=h_.p && h_.p<=20) && (gelijk(som((()=>{const u=[];for(const x_ of rest_)u.push((h_.n(x_)>=5));return u})()),1)) && (max(h_.l)<=6));
const f494=(h_,un_=["♥","♠"],mn_=["♣"])=>((10<=h_.p && h_.p<=15) && een((()=>{const u=[];for(const M_ of un_)u.push((gelijk(h_.n(M_),4)));return u})()) && een((()=>{const u=[];for(const m_ of mn_)u.push((h_.n(m_)>=5));return u})()) && alle((()=>{const u=[];for(const M_ of un_)u.push((h_.n(M_)<5));return u})()));
const f495=(h_,x_="♣",rest_=["♣","♥","♠"])=>((10<=h_.p && h_.p<=15) && (h_.n(x_)>=5) && alle((()=>{const u=[];for(const y_ of rest_)if((!gelijk(y_,x_)))u.push((h_.n(y_)<4));return u})()));
const f496=(h_,x_="♥",rest_=["♣","♥","♠"],un_=["♥","♠"])=>((11<=h_.p && h_.p<=15) && (h_.n(x_)>=5) && alle((()=>{const u=[];for(const y_ of rest_)if((!gelijk(y_,x_)))u.push((h_.n(y_)<4));return u})()));
const f497=(h_,x_="♠",rest_=["♣","♥","♠"],un_=["♥","♠"])=>((11<=h_.p && h_.p<=15) && (h_.n(x_)>=5) && alle((()=>{const u=[];for(const y_ of rest_)if((!gelijk(y_,x_)))u.push((h_.n(y_)<4));return u})()));
const f498=(h_,rest_=["♣","♦","♠"],s_="♥")=>((11<=h_.p && h_.p<=15) && alle((()=>{const u=[];for(const x_ of rest_)u.push((3<=h_.n(x_) && h_.n(x_)<=4));return u})()) && (h_.n(s_)<=2));
const f499=(h_,rest_=["♣","♦","♠"])=>((17<=h_.p && h_.p<=20) && (gelijk(som((()=>{const u=[];for(const x_ of rest_)u.push((h_.n(x_)>=5));return u})()),1)) && (max(h_.l)<=6));
const f500=(h_,un_=["♠"],mn_=["♣","♦"])=>((10<=h_.p && h_.p<=15) && een((()=>{const u=[];for(const M_ of un_)u.push((gelijk(h_.n(M_),4)));return u})()) && een((()=>{const u=[];for(const m_ of mn_)u.push((h_.n(m_)>=5));return u})()) && alle((()=>{const u=[];for(const M_ of un_)u.push((h_.n(M_)<5));return u})()));
const f501=(h_,o_="♠",r_=[6,10])=>((h_.n(o_)>=5) && (max(h_.C,h_.D)>=5) && (op(r_,0)<=h_.p && h_.p<=op(r_,1)));
const f502=(h_)=>((h_.C>=5) && (h_.D>=5) && (8<=h_.p && h_.p<=11));
const f503=(h_,x_="♣",rest_=["♣","♦","♠"])=>((10<=h_.p && h_.p<=15) && (h_.n(x_)>=5) && alle((()=>{const u=[];for(const y_ of rest_)if((!gelijk(y_,x_)))u.push((h_.n(y_)<4));return u})()));
const f504=(h_,x_="♦",rest_=["♣","♦","♠"])=>((10<=h_.p && h_.p<=15) && (h_.n(x_)>=5) && alle((()=>{const u=[];for(const y_ of rest_)if((!gelijk(y_,x_)))u.push((h_.n(y_)<4));return u})()));
const f505=(h_,x_="♠",rest_=["♣","♦","♠"],un_=["♠"])=>((11<=h_.p && h_.p<=15) && (h_.n(x_)>=5) && alle((()=>{const u=[];for(const y_ of rest_)if((!gelijk(y_,x_)))u.push((h_.n(y_)<4));return u})()));
const f506=(h_,rest_=["♣","♦","♥"],s_="♠")=>((11<=h_.p && h_.p<=15) && alle((()=>{const u=[];for(const x_ of rest_)u.push((3<=h_.n(x_) && h_.n(x_)<=4));return u})()) && (h_.n(s_)<=2));
const f507=(h_,rest_=["♣","♦","♥"])=>((17<=h_.p && h_.p<=20) && (gelijk(som((()=>{const u=[];for(const x_ of rest_)u.push((h_.n(x_)>=5));return u})()),1)) && (max(h_.l)<=6));
const f508=(h_,un_=["♥"],mn_=["♣","♦"])=>((10<=h_.p && h_.p<=15) && een((()=>{const u=[];for(const M_ of un_)u.push((gelijk(h_.n(M_),4)));return u})()) && een((()=>{const u=[];for(const m_ of mn_)u.push((h_.n(m_)>=5));return u})()) && alle((()=>{const u=[];for(const M_ of un_)u.push((h_.n(M_)<5));return u})()));
const f509=(h_,o_="♥",r_=[8,11])=>((h_.n(o_)>=5) && (max(h_.C,h_.D)>=5) && (op(r_,0)<=h_.p && h_.p<=op(r_,1)));
const f510=(h_,x_="♣",rest_=["♣","♦","♥"])=>((10<=h_.p && h_.p<=15) && (h_.n(x_)>=5) && alle((()=>{const u=[];for(const y_ of rest_)if((!gelijk(y_,x_)))u.push((h_.n(y_)<4));return u})()));
const f511=(h_,x_="♦",rest_=["♣","♦","♥"])=>((10<=h_.p && h_.p<=15) && (h_.n(x_)>=5) && alle((()=>{const u=[];for(const y_ of rest_)if((!gelijk(y_,x_)))u.push((h_.n(y_)<4));return u})()));
const f512=(h_,x_="♥",rest_=["♣","♦","♥"])=>((10<=h_.p && h_.p<=15) && (h_.n(x_)>=5) && alle((()=>{const u=[];for(const y_ of rest_)if((!gelijk(y_,x_)))u.push((h_.n(y_)<4));return u})()));
const f513=(h_)=>((h_.S>=4) && (h_.H>=4) && (plus(h_.S,h_.H)<=9) && (10<=h_.p && h_.p<=15));
const f514=(h_)=>((max(h_.S,h_.H)>=6) && (min(h_.S,h_.H)<4) && (max(h_.D,h_.C)<5) && (10<=h_.p && h_.p<=15));
const f515=(h_,M_="♥")=>((gelijk(h_.n(M_),5)) && (h_.n(op({"♥":"♠","♠":"♥"},M_))<4) && (max(h_.C,h_.D)>=4) && (10<=h_.p && h_.p<=15));
const f516=(h_,M_="♠")=>((gelijk(h_.n(M_),5)) && (h_.n(op({"♥":"♠","♠":"♥"},M_))<4) && (max(h_.C,h_.D)>=4) && (10<=h_.p && h_.p<=15));
const f517=(h_)=>((h_.C>=5) && (h_.D>=5) && (10<=h_.p && h_.p<=15));
const f518=(h_)=>((16<=h_.p && h_.p<=18) && h_.bal);
const f519=(h_)=>((11<=h_.p && h_.p<=15) && h_.bal && (max(h_.S,h_.H)<5) && !(gelijk(h_.S,h_.H) && gelijk(h_.H,4)));
const f520=(h_,rest_=["♣","♥","♠"],X_="♦")=>((13<=h_.p && h_.p<=15) && alle((()=>{const u=[];for(const x_ of rest_)u.push((3<=h_.n(x_) && h_.n(x_)<=4));return u})()) && (h_.n(X_)<=2));
const f521=(h_)=>((16<=h_.p && h_.p<=18) && h_.bal && (max(h_.S,h_.H)<5));
const f522=(h_,x_="♥",rest_=["♣","♥","♠"])=>((11<=h_.p && h_.p<=15) && (h_.n(x_)>=5) && alle((()=>{const u=[];for(const y_ of rest_)if((!gelijk(y_,x_)))u.push((h_.n(y_)<4));return u})()) && (len(snij(uniek(h_.k(x_)),uniek("AHV")))>=2));
const f523=(h_,x_="♠",rest_=["♣","♥","♠"])=>((11<=h_.p && h_.p<=15) && (h_.n(x_)>=5) && alle((()=>{const u=[];for(const y_ of rest_)if((!gelijk(y_,x_)))u.push((h_.n(y_)<4));return u})()) && (len(snij(uniek(h_.k(x_)),uniek("AHV")))>=2));
const f524=(h_,x_="♣",rest_=["♣","♥","♠"])=>((12<=h_.p && h_.p<=15) && (h_.n(x_)>=6) && alle((()=>{const u=[];for(const y_ of rest_)if((!gelijk(y_,x_)))u.push((h_.n(y_)<4));return u})()) && (len(snij(uniek(h_.k(x_)),uniek("AHV")))>=2));
const f525=(h_,a_=["♥","♠"])=>((14<=h_.p && h_.p<=18) && alle((()=>{const u=[];for(const x_ of a_)u.push((h_.n(x_)>=5));return u})()));
const f526=(h_,rest_=["♣","♦","♠"],X_="♥")=>((13<=h_.p && h_.p<=15) && alle((()=>{const u=[];for(const x_ of rest_)u.push((3<=h_.n(x_) && h_.n(x_)<=4));return u})()) && (h_.n(X_)<=2));
const f527=(h_,x_="♠",rest_=["♣","♦","♠"])=>((11<=h_.p && h_.p<=15) && (h_.n(x_)>=5) && alle((()=>{const u=[];for(const y_ of rest_)if((!gelijk(y_,x_)))u.push((h_.n(y_)<4));return u})()) && (len(snij(uniek(h_.k(x_)),uniek("AHV")))>=2));
const f528=(h_,x_="♣",rest_=["♣","♦","♠"])=>((12<=h_.p && h_.p<=15) && (h_.n(x_)>=6) && alle((()=>{const u=[];for(const y_ of rest_)if((!gelijk(y_,x_)))u.push((h_.n(y_)<4));return u})()) && (len(snij(uniek(h_.k(x_)),uniek("AHV")))>=2));
const f529=(h_,x_="♦",rest_=["♣","♦","♠"])=>((12<=h_.p && h_.p<=15) && (h_.n(x_)>=6) && alle((()=>{const u=[];for(const y_ of rest_)if((!gelijk(y_,x_)))u.push((h_.n(y_)<4));return u})()) && (len(snij(uniek(h_.k(x_)),uniek("AHV")))>=2));
const f530=(h_,a_=["♣","♠"])=>((14<=h_.p && h_.p<=18) && alle((()=>{const u=[];for(const x_ of a_)u.push((h_.n(x_)>=5));return u})()));
const f531=(h_,a_=["♦","♠"])=>((14<=h_.p && h_.p<=18) && alle((()=>{const u=[];for(const x_ of a_)u.push((h_.n(x_)>=5));return u})()));
const f532=(h_,a_=["♣","♦"])=>((14<=h_.p && h_.p<=18) && alle((()=>{const u=[];for(const x_ of a_)u.push((h_.n(x_)>=5));return u})()));
const f533=(h_,rest_=["♣","♦","♥"],X_="♠")=>((13<=h_.p && h_.p<=15) && alle((()=>{const u=[];for(const x_ of rest_)u.push((3<=h_.n(x_) && h_.n(x_)<=4));return u})()) && (h_.n(X_)<=2));
const f534=(h_,x_="♣",rest_=["♣","♦","♥"])=>((12<=h_.p && h_.p<=15) && (h_.n(x_)>=6) && alle((()=>{const u=[];for(const y_ of rest_)if((!gelijk(y_,x_)))u.push((h_.n(y_)<4));return u})()) && (len(snij(uniek(h_.k(x_)),uniek("AHV")))>=2));
const f535=(h_,x_="♦",rest_=["♣","♦","♥"])=>((12<=h_.p && h_.p<=15) && (h_.n(x_)>=6) && alle((()=>{const u=[];for(const y_ of rest_)if((!gelijk(y_,x_)))u.push((h_.n(y_)<4));return u})()) && (len(snij(uniek(h_.k(x_)),uniek("AHV")))>=2));
const f536=(h_,x_="♥",rest_=["♣","♦","♥"])=>((12<=h_.p && h_.p<=15) && (h_.n(x_)>=6) && alle((()=>{const u=[];for(const y_ of rest_)if((!gelijk(y_,x_)))u.push((h_.n(y_)<4));return u})()) && (len(snij(uniek(h_.k(x_)),uniek("AHV")))>=2));
const f537=(h_,a_=["♣","♥"])=>((14<=h_.p && h_.p<=18) && alle((()=>{const u=[];for(const x_ of a_)u.push((h_.n(x_)>=5));return u})()));
const f538=(h_,a_=["♦","♥"])=>((14<=h_.p && h_.p<=18) && alle((()=>{const u=[];for(const x_ of a_)u.push((h_.n(x_)>=5));return u})()));
const f539=(h_,s_="♣")=>((h_.n(s_)<5) && (max(h_.l)<=5));
const f540=(h_,x_,A_=["♦","♥","♠"])=>((h_.n(x_)>=4) && alle((()=>{const u=[];for(const y_ of A_)if((!gelijk(y_,x_)))u.push((h_.n(y_)<h_.n(x_)));return u})()));
const f541=(h_,x_="♦",lang_=f540)=>((h_.p<=7) && lang_(h_,x_));
const f542=(h_,x_="♥",lang_=f540)=>((h_.p<=7) && lang_(h_,x_));
const f543=(h_,x_="♠",lang_=f540)=>((h_.p<=7) && lang_(h_,x_));
const f544=(h_,s_="♦")=>((h_.n(s_)<5) && (max(h_.l)<=5));
const f545=(h_,x_,A_=["♣","♥","♠"])=>((h_.n(x_)>=4) && alle((()=>{const u=[];for(const y_ of A_)if((!gelijk(y_,x_)))u.push((h_.n(y_)<h_.n(x_)));return u})()));
const f546=(h_,x_="♣",lang_=f545)=>((h_.p<=7) && lang_(h_,x_));
const f547=(h_,x_="♥",lang_=f545)=>((h_.p<=7) && lang_(h_,x_));
const f548=(h_,x_="♠",lang_=f545)=>((h_.p<=7) && lang_(h_,x_));
const f549=(h_,s_="♥")=>((h_.n(s_)<5) && (max(h_.l)<=5));
const f550=(h_,x_,A_=["♣","♦","♠"])=>((h_.n(x_)>=4) && alle((()=>{const u=[];for(const y_ of A_)if((!gelijk(y_,x_)))u.push((h_.n(y_)<h_.n(x_)));return u})()));
const f551=(h_,x_="♣",lang_=f550)=>((h_.p<=7) && lang_(h_,x_));
const f552=(h_,x_="♦",lang_=f550)=>((h_.p<=7) && lang_(h_,x_));
const f553=(h_,x_="♠",lang_=f550)=>((h_.p<=7) && lang_(h_,x_));
const f554=(h_,s_="♠")=>((h_.n(s_)<5) && (max(h_.l)<=5));
const f555=(h_,x_,A_=["♣","♦","♥"])=>((h_.n(x_)>=4) && alle((()=>{const u=[];for(const y_ of A_)if((!gelijk(y_,x_)))u.push((h_.n(y_)<h_.n(x_)));return u})()));
const f556=(h_,x_="♣",lang_=f555)=>((h_.p<=7) && lang_(h_,x_));
const f557=(h_,x_="♦",lang_=f555)=>((h_.p<=7) && lang_(h_,x_));
const f558=(h_,x_="♥",lang_=f555)=>((h_.p<=7) && lang_(h_,x_));
const f559=(h_)=>(max(h_.l)<=6);
const f560=(h_,y_="♦")=>((h_.p<=7) && (h_.n(y_)<=3));
const f561=(h_,y_="♥")=>((h_.p<=7) && (h_.n(y_)<=3));
const f562=(h_,y_="♠")=>((h_.p<=7) && (h_.n(y_)<=3));
const f563=(h_,m_="♦")=>((h_.p<=7) && (h_.n(m_)>=3) && (max(h_.S,h_.H)<=3));
const f564=(h_,m_="♦")=>((h_.p<=7) && (h_.n(m_)<=2) && (min(h_.S,h_.H)>=4));
const f565=(h_,m_="♣")=>((h_.p<=7) && (h_.n(m_)>=3) && (max(h_.S,h_.H)<=3));
const f566=(h_,m_="♣")=>((h_.p<=7) && (h_.n(m_)<=2) && (min(h_.S,h_.H)>=4));
const f567=(h_)=>((h_.C>=5) && (h_.D<5));
const f568=(h_)=>((h_.D>=5) && (h_.C<5));
const f569=(h_,M_="♠")=>((h_.p<=7) && (h_.n(M_)>=4));
const f570=(h_,M_="♠")=>((h_.p<=7) && (h_.n(M_)<=2) && (min(h_.C,h_.D)>=3));
const f571=(h_,M_="♥")=>((h_.p<=7) && (h_.n(M_)>=4));
const f572=(h_,M_="♥")=>((h_.p<=7) && (h_.n(M_)<=2) && (min(h_.C,h_.D)>=3));
const f573=(h_)=>((h_.p<=7) && (h_.H>=3) && (h_.H>h_.S));
const f574=(h_)=>((h_.p<=7) && (h_.S>=3) && (h_.S>h_.H));
const f575=(h_)=>((h_.p<=7) && (gelijk(h_.S,h_.H)));
const f576=(h_)=>((8<=h_.p && h_.p<=11) && (h_.H>=4) && (h_.H>h_.S));
const f577=(h_)=>((8<=h_.p && h_.p<=11) && (h_.S>=4) && (h_.S>h_.H));
const f578=(h_)=>(h_.H>h_.S);
const f579=(h_)=>((h_.p<=7) || ((8<=h_.p && h_.p<=11) && (h_.H<=2)));
const f580=(h_)=>plus("2♥: partner past met ♥ of verbetert naar 2♠.",((h_.p>=8)?" Met 2♠ zou je kansen op de manche in ♥ beloven, en daar heb je geen steun.":""));
const f581=(h_)=>((8<=h_.p && h_.p<=11) && (h_.H>=3) && (h_.S<=2));
const f582=(h_)=>(12<=h_.p && h_.p<=15);
const f583=(h_)=>(h_.H>=6);
const f584=(h_)=>(h_.S>=6);
const f585=(h_,M_="♥")=>(((gelijk(h_.n(M_),2)) && (h_.p<=9)) || ((h_.n(M_)>=3) && (h_.p<=5)));
const f586=(h_,M_="♥")=>((h_.n(M_)>=3) && (6<=h_.p && h_.p<=9));
const f587=(h_,M_="♥")=>((h_.n(M_)<=2) && (10<=h_.p && h_.p<=14));
const f588=(h_,M_="♥")=>((h_.n(M_)<=1) && (min(h_.C,h_.D)>=3) && (h_.p<=9));
const f589=(h_)=>((h_.C>=4) && (h_.D<4));
const f590=(h_)=>((h_.D>=4) && (h_.C<4));
const f591=(h_,M_="♠")=>(((gelijk(h_.n(M_),2)) && (h_.p<=9)) || ((h_.n(M_)>=3) && (h_.p<=5)));
const f592=(h_,M_="♠")=>((h_.n(M_)>=3) && (6<=h_.p && h_.p<=9));
const f593=(h_,M_="♠")=>((h_.n(M_)<=2) && (10<=h_.p && h_.p<=14));
const f594=(h_,M_="♠")=>((h_.n(M_)<=1) && (min(h_.C,h_.D)>=3) && (h_.p<=9));
const f595=(h_)=>((max(h_.l)<=6) && (h_.p<=11));
const f596=(h_)=>(h_.C>h_.D);
const f597=(h_)=>(h_.D>h_.C);
const f598=(h_,X_="♦")=>((h_.n(X_)<=4) && (max(h_.l)<=6));
const f599=(h_,rest_=["♣","♥","♠"])=>(()=>{const u=[];for(const x_ of rest_)if((h_.n(x_)>=4))u.push(x_);return u})();
const f600=(h_,x_="♥",l4_=f599)=>((h_.p<=7) && (gelijk(l4_(h_),[x_])));
const f601=(h_,x_="♠",l4_=f599)=>((h_.p<=7) && (gelijk(l4_(h_),[x_])));
const f602=(h_,l4_=f599,X_="♦")=>((h_.p<=7) && (gelijk(len(l4_(h_)),1)) && ((x=>"♣♦♥♠".indexOf(x))(op(l4_(h_),0))<(x=>"♣♦♥♠".indexOf(x))(X_)));
const f603=(h_,x_="♣",l4_=f599)=>((8<=h_.p && h_.p<=11) && (gelijk(l4_(h_),[x_])));
const f604=(h_,x_="♥",l4_=f599)=>((8<=h_.p && h_.p<=11) && (gelijk(l4_(h_),[x_])));
const f605=(h_,x_="♠",l4_=f599)=>((8<=h_.p && h_.p<=11) && (gelijk(l4_(h_),[x_])));
const f606=(h_,X_="♦")=>((12<=h_.p && h_.p<=15) && h_.bal && h_.st(X_) && (max(h_.S,h_.H)<((!gelijk(X_,"♦"))?4:4)));
const f607=(h_,X_="♦")=>((12<=h_.p && h_.p<=15) && h_.bal && h_.nost(X_) && (max(h_.S,h_.H)<4));
const f608=(h_,x_,rest_=["♣","♥","♠"])=>(gelijk((()=>{const u=[];for(const y_ of rest_)if((h_.n(y_)>=4))u.push(y_);return u})(),[x_]));
const f609=(h_,een4_=f608)=>((h_.p<=7) && een4_(h_,"♣"));
const f610=(h_,X_="♦",y_="♥")=>((11<=h_.p && h_.p<=13) && h_.bal && h_.st(X_) && (h_.n(y_)<=2) && (max(h_.l)<5));
const f611=(h_,X_="♦",y_="♥")=>((14<=h_.p && h_.p<=15) && h_.bal && h_.st(X_) && (h_.n(y_)<=2) && (max(h_.l)<5));
const f612=(h_,X_="♦",y_="♠")=>((11<=h_.p && h_.p<=13) && h_.bal && h_.st(X_) && (h_.n(y_)<=2) && (max(h_.l)<5));
const f613=(h_,X_="♦",y_="♠")=>((14<=h_.p && h_.p<=15) && h_.bal && h_.st(X_) && (h_.n(y_)<=2) && (max(h_.l)<5));
const f614=(h_,X_="♥")=>((h_.n(X_)<=4) && (max(h_.l)<=6));
const f615=(h_,rest_=["♣","♦","♠"])=>(()=>{const u=[];for(const x_ of rest_)if((h_.n(x_)>=4))u.push(x_);return u})();
const f616=(h_,x_="♠",l4_=f615)=>((h_.p<=7) && (gelijk(l4_(h_),[x_])));
const f617=(h_,l4_=f615,X_="♥")=>((h_.p<=7) && (gelijk(len(l4_(h_)),1)) && ((x=>"♣♦♥♠".indexOf(x))(op(l4_(h_),0))<(x=>"♣♦♥♠".indexOf(x))(X_)));
const f618=(h_,x_="♣",l4_=f615)=>((8<=h_.p && h_.p<=11) && (gelijk(l4_(h_),[x_])));
const f619=(h_,x_="♦",l4_=f615)=>((8<=h_.p && h_.p<=11) && (gelijk(l4_(h_),[x_])));
const f620=(h_,x_="♠",l4_=f615)=>((8<=h_.p && h_.p<=11) && (gelijk(l4_(h_),[x_])));
const f621=(h_,X_="♥")=>((12<=h_.p && h_.p<=15) && h_.bal && h_.st(X_) && (max(h_.S,h_.H)<((!gelijk(X_,"♦"))?4:4)));
const f622=(h_,X_="♥")=>((12<=h_.p && h_.p<=15) && h_.bal && h_.nost(X_) && (max(h_.S,h_.H)<4));
const f623=(h_,x_,rest_=["♣","♦","♠"])=>(gelijk((()=>{const u=[];for(const y_ of rest_)if((h_.n(y_)>=4))u.push(y_);return u})(),[x_]));
const f624=(h_,een4_=f623)=>((h_.p<=7) && een4_(h_,"♣"));
const f625=(h_,x_="♦",een4_=f623)=>((h_.p<=7) && een4_(h_,x_));
const f626=(h_,X_="♥",y_="♠")=>((11<=h_.p && h_.p<=13) && h_.bal && h_.st(X_) && (h_.n(y_)<=2) && (max(h_.l)<5));
const f627=(h_,X_="♥",y_="♠")=>((14<=h_.p && h_.p<=15) && h_.bal && h_.st(X_) && (h_.n(y_)<=2) && (max(h_.l)<5));
const f628=(h_,X_="♠")=>((h_.n(X_)<=4) && (max(h_.l)<=6));
const f629=(h_,rest_=["♣","♦","♥"])=>(()=>{const u=[];for(const x_ of rest_)if((h_.n(x_)>=4))u.push(x_);return u})();
const f630=(h_,l4_=f629,X_="♠")=>((h_.p<=7) && (gelijk(len(l4_(h_)),1)) && ((x=>"♣♦♥♠".indexOf(x))(op(l4_(h_),0))<(x=>"♣♦♥♠".indexOf(x))(X_)));
const f631=(h_,x_="♣",l4_=f629)=>((8<=h_.p && h_.p<=11) && (gelijk(l4_(h_),[x_])));
const f632=(h_,x_="♦",l4_=f629)=>((8<=h_.p && h_.p<=11) && (gelijk(l4_(h_),[x_])));
const f633=(h_,x_="♥",l4_=f629)=>((8<=h_.p && h_.p<=11) && (gelijk(l4_(h_),[x_])));
const f634=(h_,X_="♠")=>((12<=h_.p && h_.p<=15) && h_.bal && h_.st(X_) && (max(h_.S,h_.H)<((!gelijk(X_,"♦"))?4:4)));
const f635=(h_,X_="♠")=>((12<=h_.p && h_.p<=15) && h_.bal && h_.nost(X_) && (max(h_.S,h_.H)<4));
const f636=(h_,x_,rest_=["♣","♦","♥"])=>(gelijk((()=>{const u=[];for(const y_ of rest_)if((h_.n(y_)>=4))u.push(y_);return u})(),[x_]));
const f637=(h_,een4_=f636)=>((h_.p<=7) && een4_(h_,"♣"));
const f638=(h_,x_="♦",een4_=f636)=>((h_.p<=7) && een4_(h_,x_));
const f639=(h_,x_="♥",een4_=f636)=>((h_.p<=7) && een4_(h_,x_));
const f640=(h_,kw_)=>(waar(f384(h_))?"1♣":f364(h_,kw_));
const f641=(b_,kw_)=>{var w_=(h_)=>{if((zit(b_,{"2♣":"6-10 pt. met 4/4 of 5/4 in de hoge kleuren: zwakke 2♣.","2♦":"6 krt. hoog en 9-11 pt.: Multi. Dat gaat voor de regel van 20.","1SA":"Evenwichtig met 14-17 pt.","2SA":"Evenwichtig met 20-22 pt.","1♠":"5+ krt. ♠ en genoeg om te openen (12 pt. of de regel van 20).","1♥":"5+ krt. ♥ en genoeg om te openen (12 pt. of de regel van 20).","1♦":"Geen 5 krt. hoog en niet geschikt voor 1SA: 1♦ met 4+ krt. ♦.","1♣":"Geen 5 krt. hoog en niet geschikt voor 1SA: 1♣."}))){return op({"2♣":"6-10 pt. met 4/4 of 5/4 in de hoge kleuren: zwakke 2♣.","2♦":"6 krt. hoog en 9-11 pt.: Multi. Dat gaat voor de regel van 20.","1SA":"Evenwichtig met 14-17 pt.","2SA":"Evenwichtig met 20-22 pt.","1♠":"5+ krt. ♠ en genoeg om te openen (12 pt. of de regel van 20).","1♥":"5+ krt. ♥ en genoeg om te openen (12 pt. of de regel van 20).","1♦":"Geen 5 krt. hoog en niet geschikt voor 1SA: 1♦ met 4+ krt. ♦.","1♣":"Geen 5 krt. hoog en niet geschikt voor 1SA: 1♣."},b_);}if((gelijk(b_,"pas"))){if((waar(kw_) && (max(h_.S,h_.H)>=5) && (h_.p>=6))){return "Kwetsbaar moet een 2♥/2♠-opening 10-11 pt. met een 5 krt. zijn. Hier pas je dus.";}return "Geen openingskracht en geen hand voor een zwakke opening: passen.";}var n_=max(h_.S,h_.H);return plus([n_," krt. ",op(b_,1)," en ",h_.p," pt.: Zwakke 2♥/2♠."].join(''),(waar(kw_)?" Kwetsbaar is dat 10-11 pt. met precies een 5 krt.":" Niet kwetsbaar mag dat met 6-11 pt. en een 5 krt., of 6-8 pt. en een 6 krt."));};return w_;};
const f642=(h_)=>((h_.p<=11) && !waar(h_.r20) && (max(h_.l)<=((h_.p>=6)?5:6)) && !((h_.p>=9) && (max(h_.S,h_.H)>=5)));
const f643=(h_,s_="♣",a_="♦")=>((12<=h_.p && h_.p<=14) && (max(h_.S,h_.H)<5) && (max(h_.l)<=5) && (h_.n(s_)>=((gelijk(s_,"♣"))?3:4)) && (h_.n(s_)>h_.n(a_)));
const f644=(h_,s_="♦",a_="♣")=>((12<=h_.p && h_.p<=14) && (max(h_.S,h_.H)<5) && (max(h_.l)<=5) && (h_.n(s_)>=((gelijk(s_,"♣"))?3:4)) && (h_.n(s_)>h_.n(a_)));
const f645=(h_,s_="♥")=>((12<=h_.p && h_.p<=15) && (gelijk(h_.n(s_),5)) && (max((()=>{const u=[];for(const x_ of "♠♥♦♣")if((!gelijk(x_,s_)))u.push(h_.n(x_));return u})())<=4));
const f646=(h_,s_="♠")=>((12<=h_.p && h_.p<=15) && (gelijk(h_.n(s_),5)) && (max((()=>{const u=[];for(const x_ of "♠♥♦♣")if((!gelijk(x_,s_)))u.push(h_.n(x_));return u})())<=4));
const f647=(h_)=>((15<=h_.p && h_.p<=17) && h_.bal && (max(h_.S,h_.H)<5));
const f648=(h_,s_="♦")=>((6<=h_.p && h_.p<=10) && (gelijk(h_.n(s_),6)) && alle((()=>{const u=[];for(const M_ of "♥♠")if((!gelijk(M_,s_)))u.push((h_.n(M_)<4));return u})()));
const f649=(h_,s_="♥")=>((6<=h_.p && h_.p<=10) && (gelijk(h_.n(s_),6)) && alle((()=>{const u=[];for(const M_ of "♥♠")if((!gelijk(M_,s_)))u.push((h_.n(M_)<4));return u})()));
const f650=(h_,s_="♠")=>((6<=h_.p && h_.p<=10) && (gelijk(h_.n(s_),6)) && alle((()=>{const u=[];for(const M_ of "♥♠")if((!gelijk(M_,s_)))u.push((h_.n(M_)<4));return u})()));
const f651=(h_,z_)=>((h_.p<=8) && (max(h_.l)<=5) && ((zit("SA",z_)) || (h_.n(op(z_,2))<=2)));
const openen=f640,owhy=f641,openhand=f447,stil=f642,OPENT={"(1♣)":f643,"(1♦)":f644,"(1♥)":f645,"(1♠)":f646,"(1SA sterk)":f647,"(2♦ zwak)":f648,"(2♥)":f649,"(2♠)":f650},zstil=f651,als={"(1♣) > dbl > 1♦": "(1♣) > dbl > zonder sprong", "(1♣) > dbl > 2♦": "(1♣) > dbl > met sprong", "(1♣) > dbl > 1♥": "(1♣) > dbl > zonder sprong", "(1♣) > dbl > 2♥": "(1♣) > dbl > met sprong", "(1♣) > dbl > 1♠": "(1♣) > dbl > zonder sprong", "(1♣) > dbl > 2♠": "(1♣) > dbl > met sprong", "(1♣) > dbl > 2♣": "(1♣) > dbl > cuebid", "(1♦) > dbl > 2♣": "(1♦) > dbl > zonder sprong", "(1♦) > dbl > 3♣": "(1♦) > dbl > met sprong", "(1♦) > dbl > 1♥": "(1♦) > dbl > zonder sprong", "(1♦) > dbl > 2♥": "(1♦) > dbl > met sprong", "(1♦) > dbl > 1♠": "(1♦) > dbl > zonder sprong", "(1♦) > dbl > 2♠": "(1♦) > dbl > met sprong", "(1♦) > dbl > 2♦": "(1♦) > dbl > cuebid", "(1♥) > dbl > 2♣": "(1♥) > dbl > zonder sprong", "(1♥) > dbl > 3♣": "(1♥) > dbl > met sprong", "(1♥) > dbl > 2♦": "(1♥) > dbl > zonder sprong", "(1♥) > dbl > 3♦": "(1♥) > dbl > met sprong", "(1♥) > dbl > 1♠": "(1♥) > dbl > zonder sprong", "(1♥) > dbl > 2♠": "(1♥) > dbl > met sprong", "(1♥) > dbl > 2♥": "(1♥) > dbl > cuebid", "(1♠) > dbl > 2♣": "(1♠) > dbl > zonder sprong", "(1♠) > dbl > 3♣": "(1♠) > dbl > met sprong", "(1♠) > dbl > 2♦": "(1♠) > dbl > zonder sprong", "(1♠) > dbl > 3♦": "(1♠) > dbl > met sprong", "(1♠) > dbl > 2♥": "(1♠) > dbl > zonder sprong", "(1♠) > dbl > 3♥": "(1♠) > dbl > met sprong", "(1♠) > dbl > 2♠": "(1♠) > dbl > cuebid", "(1♣) > 1♦ > 2♦": "(1♣) > 1♦ > steun", "(1♣) > 1♦ > 2♣": "(1♣) > 1♦ > cuebid", "(1♣) > 1♦ > 1♥": "(1♣) > 1♦ > nieuwe kleur", "(1♣) > 1♦ > 1♠": "(1♣) > 1♦ > nieuwe kleur", "(1♣) > 1♥ > 2♥": "(1♣) > 1♥ > steun", "(1♣) > 1♥ > 2♣": "(1♣) > 1♥ > cuebid", "(1♣) > 1♥ > 2♦": "(1♣) > 1♥ > nieuwe kleur", "(1♣) > 1♥ > 1♠": "(1♣) > 1♥ > nieuwe kleur", "(1♣) > 1♠ > 2♠": "(1♣) > 1♠ > steun", "(1♣) > 1♠ > 2♣": "(1♣) > 1♠ > cuebid", "(1♣) > 1♠ > 2♦": "(1♣) > 1♠ > nieuwe kleur", "(1♣) > 1♠ > 2♥": "(1♣) > 1♠ > nieuwe kleur", "(1♦) > 1♥ > 2♥": "(1♦) > 1♥ > steun", "(1♦) > 1♥ > 2♦": "(1♦) > 1♥ > cuebid", "(1♦) > 1♥ > 2♣": "(1♦) > 1♥ > nieuwe kleur", "(1♦) > 1♥ > 1♠": "(1♦) > 1♥ > nieuwe kleur", "(1♦) > 1♠ > 2♠": "(1♦) > 1♠ > steun", "(1♦) > 1♠ > 2♦": "(1♦) > 1♠ > cuebid", "(1♦) > 1♠ > 2♣": "(1♦) > 1♠ > nieuwe kleur", "(1♦) > 1♠ > 2♥": "(1♦) > 1♠ > nieuwe kleur", "(1♥) > 1♠ > 2♠": "(1♥) > 1♠ > steun", "(1♥) > 1♠ > 2♥": "(1♥) > 1♠ > cuebid", "(1♥) > 1♠ > 2♣": "(1♥) > 1♠ > nieuwe kleur", "(1♥) > 1♠ > 2♦": "(1♥) > 1♠ > nieuwe kleur", "(1♣) > 1SA > 2♦": "(1♣) > 1SA > bekende kleur", "(1♣) > 1SA > 2♥": "(1♣) > 1SA > onbekende kleur", "(1♣) > 1SA > 2♣": "(1♣) > 1SA > cuebid", "(1♦) > 1SA > 2♣": "(1♦) > 1SA > bekende kleur", "(1♦) > 1SA > 2♥": "(1♦) > 1SA > onbekende kleur", "(1♦) > 1SA > 2♦": "(1♦) > 1SA > cuebid", "(1♥) > 1SA > 2♠": "(1♥) > 1SA > bekende kleur", "(1♥) > 1SA > 2♣": "(1♥) > 1SA > onbekende kleur", "(1♥) > 1SA > 2♥": "(1♥) > 1SA > cuebid", "(1♠) > 1SA > 2♥": "(1♠) > 1SA > bekende kleur", "(1♠) > 1SA > 2♣": "(1♠) > 1SA > onbekende kleur", "(1♠) > 1SA > 2♠": "(1♠) > 1SA > cuebid", "(2♦ zwak) > 2♥ > 3♥": "(2♦ zwak) > 2♥ > steun", "(2♦ zwak) > 2♥ > 3♦": "(2♦ zwak) > 2♥ > cuebid", "(2♦ zwak) > 2♥ > 3♣": "(2♦ zwak) > 2♥ > nieuwe kleur", "(2♦ zwak) > 2♥ > 2♠": "(2♦ zwak) > 2♥ > nieuwe kleur", "(2♦ zwak) > 2♠ > 3♠": "(2♦ zwak) > 2♠ > steun", "(2♦ zwak) > 2♠ > 3♦": "(2♦ zwak) > 2♠ > cuebid", "(2♦ zwak) > 2♠ > 3♣": "(2♦ zwak) > 2♠ > nieuwe kleur", "(2♦ zwak) > 2♠ > 3♥": "(2♦ zwak) > 2♠ > nieuwe kleur", "(2♥) > dbl > 2SA > 3♣ > 3♦": "(2♥) > dbl > 2SA > 3♣ > beste kleur", "(2♥) > 2♠ > 3♠": "(2♥) > 2♠ > steun", "(2♥) > 2♠ > 3♥": "(2♥) > 2♠ > cuebid", "(2♥) > 2♠ > 3♣": "(2♥) > 2♠ > nieuwe kleur", "(2♥) > 2♠ > 3♦": "(2♥) > 2♠ > nieuwe kleur", "(2♠) > dbl > 2SA > 3♣ > 3♦": "(2♠) > dbl > 2SA > 3♣ > beste kleur", "(2♠) > dbl > 2SA > 3♣ > 3♥": "(2♠) > dbl > 2SA > 3♣ > beste kleur"};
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
"1♥ > 2♥":[f196,[["pas",f199,f201],["3♥",f202,f203],["2SA",f206,f207],["3♣",f208,f209],["3♦",f210,f211],["2♠",f212,f213],["4♥",f214,f215]]],
"1♥ > 2♥ > 2SA":[f167,[["3♥",f217,f218],["4♥",f219,f220]]],
"1♥ > 2♥ > 3♣":[f167,[["4♥",f221,"Hooguit één verliezer in ♣: precies de hulp die partner zoekt, dus de manche."],["4♥",f222,f223],["3♥",f224,f225]]],
"1♥ > 2♥ > 3♦":[f167,[["4♥",f226,"Hooguit één verliezer in ♦: precies de hulp die partner zoekt, dus de manche."],["4♥",f227,f228],["3♥",f229,f230]]],
"1♥ > 2♥ > 2♠":[f167,[["4♥",f231,"Hooguit één verliezer in ♠: precies de hulp die partner zoekt, dus de manche."],["4♥",f232,f233],["3♥",f234,f235]]],
"1♠ > 2♠":[f236,[["pas",f238,f201],["3♠",f239,f240],["2SA",f242,f207],["3♣",f243,f209],["3♦",f244,f211],["3♥",f245,f246],["4♠",f214,f247]]],
"1♠ > 2♠ > 2SA":[f182,[["3♠",f217,f218],["4♠",f219,f220]]],
"1♠ > 2♠ > 3♣":[f182,[["4♠",f221,"Hooguit één verliezer in ♣: precies de hulp die partner zoekt, dus de manche."],["4♠",f222,f223],["3♠",f224,f225]]],
"1♠ > 2♠ > 3♦":[f182,[["4♠",f226,"Hooguit één verliezer in ♦: precies de hulp die partner zoekt, dus de manche."],["4♠",f227,f228],["3♠",f229,f230]]],
"1♠ > 2♠ > 3♥":[f182,[["4♠",f248,"Hooguit één verliezer in ♥: precies de hulp die partner zoekt, dus de manche."],["4♠",f249,f250],["3♠",f251,f252]]],
"1♣ > 1♥ > 1SA":[f256,[["2♥",f254,"5+ krt. ♥ en 6-10 pt.: gewoon 2♥, om te spelen."],["2♣",f258,"5+ krt. ♥ en 11-12 pt.: inviterend, dus via 2♣."],["2♦",f260,"5+ krt. ♥ en 13+ pt.: mancheforcing, dus 2♦."]]],
"1♣ > 1♥ > 1SA > 2♣ > 2♦":[f263,[["2♥",f264,"6+ krt. ♥ en 11-12 pt."],["2SA",f265,"Precies 5 krt. ♥ en 11-12 pt."],["3♣",f266,"5-5 in ♥ en ♣ met 11-12 pt.: inviterend."],["3♦",f267,"5-5 in ♥ en ♦ met 11-12 pt.: inviterend."]]],
"1♣ > 1♥ > 1SA > 2♦":[f268,[["2♥",f269,"3 krt. ♥: de 5-3 fit is gevonden."],["2SA",f270,"Geen 3 krt. ♥."]]],
"1♣ > 1♥ > 1SA > 2♦ > 2SA":[f271,[["3♥",f272,"6+ krt. ♥: nog steeds een mogelijke fit."],["3SA",f273,"Maar 5 krt. ♥ en geen tweede vijfkaart: 3SA."],["3♣",f266,"5-5 in ♥ en ♣."],["3♦",f267,"5-5 in ♥ en ♦."]]],
"1♣ > 1♥ > 2SA > 3♣":[f274,[["3♥",f275,"3 krt. ♥: laten zien."],["3♦",f276,"Geen 3 krt. ♥: 3♦."]]],
"1♣ > 1♠ > 1SA":[f278,[["2♠",f254,"5+ krt. ♠ en 6-10 pt.: gewoon 2♠, om te spelen."],["2♣",f258,"5+ krt. ♠ en 11-12 pt.: inviterend, dus via 2♣."],["2♦",f260,"5+ krt. ♠ en 13+ pt.: mancheforcing, dus 2♦."]]],
"1♣ > 1♠ > 1SA > 2♣ > 2♦":[f283,[["2♠",f284,"6+ krt. ♠ en 11-12 pt."],["2SA",f285,"Precies 5 krt. ♠ en 11-12 pt."],["3♣",f286,"5-5 in ♠ en ♣ met 11-12 pt.: inviterend."],["3♦",f287,"5-5 in ♠ en ♦ met 11-12 pt.: inviterend."]]],
"1♣ > 1♠ > 1SA > 2♦":[f288,[["2♠",f289,"3 krt. ♠: de 5-3 fit is gevonden."],["2SA",f290,"Geen 3 krt. ♠."]]],
"1♣ > 1♠ > 1SA > 2♦ > 2SA":[f291,[["3♠",f292,"6+ krt. ♠: nog steeds een mogelijke fit."],["3SA",f293,"Maar 5 krt. ♠ en geen tweede vijfkaart: 3SA."],["3♣",f286,"5-5 in ♠ en ♣."],["3♦",f287,"5-5 in ♠ en ♦."]]],
"1♣ > 1♠ > 2SA > 3♣":[f294,[["3♠",f295,"3 krt. ♠: die toon je altijd eerst, ook met 4 krt. ♥ erbij."],["3♥",f296,"Geen 3 krt. ♠, wel 4 krt. ♥."],["3♦",f297,"Geen 3 krt. ♠ en geen 4 krt. ♥: 3♦."]]],
"1♦ > 1♥ > 1SA":[f256,[["2♥",f254,"5+ krt. ♥ en 6-10 pt.: gewoon 2♥, om te spelen."],["2♣",f258,"5+ krt. ♥ en 11-12 pt.: inviterend, dus via 2♣."],["2♦",f260,"5+ krt. ♥ en 13+ pt.: mancheforcing, dus 2♦."]]],
"1♦ > 1♥ > 1SA > 2♣ > 2♦":[f263,[["2♥",f264,"6+ krt. ♥ en 11-12 pt."],["2SA",f265,"Precies 5 krt. ♥ en 11-12 pt."],["3♣",f266,"5-5 in ♥ en ♣ met 11-12 pt.: inviterend."],["3♦",f267,"5-5 in ♥ en ♦ met 11-12 pt.: inviterend."]]],
"1♦ > 1♥ > 1SA > 2♦":[f298,[["2♥",f269,"3 krt. ♥: de 5-3 fit is gevonden."],["2SA",f270,"Geen 3 krt. ♥."]]],
"1♦ > 1♥ > 1SA > 2♦ > 2SA":[f271,[["3♥",f272,"6+ krt. ♥: nog steeds een mogelijke fit."],["3SA",f273,"Maar 5 krt. ♥ en geen tweede vijfkaart: 3SA."],["3♣",f266,"5-5 in ♥ en ♣."],["3♦",f267,"5-5 in ♥ en ♦."]]],
"1♦ > 1♥ > 2SA > 3♣":[f299,[["3♥",f275,"3 krt. ♥: laten zien."],["3♦",f276,"Geen 3 krt. ♥: 3♦."]]],
"1♦ > 1♠ > 1SA":[f278,[["2♠",f254,"5+ krt. ♠ en 6-10 pt.: gewoon 2♠, om te spelen."],["2♣",f258,"5+ krt. ♠ en 11-12 pt.: inviterend, dus via 2♣."],["2♦",f260,"5+ krt. ♠ en 13+ pt.: mancheforcing, dus 2♦."]]],
"1♦ > 1♠ > 1SA > 2♣ > 2♦":[f283,[["2♠",f284,"6+ krt. ♠ en 11-12 pt."],["2SA",f285,"Precies 5 krt. ♠ en 11-12 pt."],["3♣",f286,"5-5 in ♠ en ♣ met 11-12 pt.: inviterend."],["3♦",f287,"5-5 in ♠ en ♦ met 11-12 pt.: inviterend."]]],
"1♦ > 1♠ > 1SA > 2♦":[f300,[["2♠",f289,"3 krt. ♠: de 5-3 fit is gevonden."],["2SA",f290,"Geen 3 krt. ♠."]]],
"1♦ > 1♠ > 1SA > 2♦ > 2SA":[f291,[["3♠",f292,"6+ krt. ♠: nog steeds een mogelijke fit."],["3SA",f293,"Maar 5 krt. ♠ en geen tweede vijfkaart: 3SA."],["3♣",f286,"5-5 in ♠ en ♣."],["3♦",f287,"5-5 in ♠ en ♦."]]],
"1♦ > 1♠ > 2SA > 3♣":[f301,[["3♠",f295,"3 krt. ♠: die toon je altijd eerst, ook met 4 krt. ♥ erbij."],["3♥",f296,"Geen 3 krt. ♠, wel 4 krt. ♥."],["3♦",f297,"Geen 3 krt. ♠ en geen 4 krt. ♥: 3♦."]]],
"2♣":[f302,[["2SA",f303,"15+ pt.: vragen naar verdeling en kracht."],["2♥",f304,"Voorkeur voor ♥, met minstens 3 kaarten."],["2♠",f305,"Voorkeur voor ♠, met minstens 3 kaarten."],["2♦",f306,"Geen voorkeur tussen ♥ en ♠: laat openaar kiezen."],["3♣",f307,"6 krt. ♣ en geen steun: om te spelen."],["3♦",f308,"6 krt. ♦ en geen steun: om te spelen."]]],
"2♣ > 2SA":[f309,[["3♣",f310,"6-8 pt. met 5/4 hoog."],["3♦",f311,"6-8 pt. met 4/4 hoog."],["3♥",f312,"9-10 pt. met 5 krt. ♠ en 4 krt. ♥."],["3♠",f313,"9-10 pt. met 4 krt. ♠ en 5 krt. ♥."],["3SA",f314,"9-10 pt. met 4/4 hoog."]]],
"2♦":[f315,[["2♥",f316,"Te weinig voor de manche: vraag met 2♥ welke hoge kleur het is."],["2♥",f317,"Geen steun in ♥ en geen 15+ pt.: gewoon 2♥ als vraag."],["2♠",f318,"Steun in ♥ en 12-14 pt.: heeft partner ♥, dan is de manche kansrijk. Met ♠ mag hij passen."],["2SA",f319,"15+ pt.: vragen naar kleur en kracht."]]],
"2♦ > 2♥":[f320,[["pas",f321,"♥ is je kleur: passen."],["2♠",f322,"♠ is je kleur: corrigeren."]]],
"2♦ > 2♠":[f320,[["pas",f322,"♠ is je kleur: passen."],["3♥",f325,f326],["4♥",f327,f326]]],
"2♦ > 2SA":[f320,[["3♣",f328,"6 krt. ♥ met 9-10 pt."],["3♦",f329,"6 krt. ♠ met 9-10 pt."],["3♥",f330,"6 krt. ♠ met 11 pt. Je biedt de andere kleur, zodat partner leider wordt."],["3♠",f331,"6 krt. ♥ met 11 pt. Je biedt de andere kleur, zodat partner leider wordt."]]],
"2♥":[f332,[["2SA",f333,"15+ pt.: vragen naar kracht en verdeling."],["3♣",f334,"6+ krt. ♣ en hooguit 1 krt. ♥: om te spelen."],["3♦",f335,"6+ krt. ♦ en hooguit 1 krt. ♥: om te spelen."],["2♠",f336,"6+ krt. ♠ en hooguit 1 krt. ♥: om te spelen."]]],
"2♥ > 2SA":[f338,[["3♣",f339,"5 krt. ♥, 6-8 pt. en geen 3 krt. ♠."],["3♦",f340,"5 krt. ♥, 6-8 pt. en 3 krt. ♠."],["3♥",f341,"6 krt. ♥ en 6-8 pt."],["3♠",f342,"5 krt. ♥, 9-11 pt. en 3 krt. ♠."],["3SA",f343,"5 krt. ♥, 9-11 pt. en geen 3 krt. ♠."]]],
"2♠":[f344,[["2SA",f333,"15+ pt.: vragen naar kracht en verdeling."],["3♣",f345,"6+ krt. ♣ en hooguit 1 krt. ♠: om te spelen."],["3♦",f346,"6+ krt. ♦ en hooguit 1 krt. ♠: om te spelen."],["3♥",f347,"6+ krt. ♥ en hooguit 1 krt. ♠: om te spelen."]]],
"2♠ > 2SA":[f349,[["3♣",f350,"5 krt. ♠, 6-8 pt. en geen 3 krt. ♥."],["3♦",f351,"5 krt. ♠, 6-8 pt. en 3 krt. ♥."],["3♠",f352,"6 krt. ♠ en 6-8 pt."],["3♥",f353,"5 krt. ♠, 9-11 pt. en 3 krt. ♥."],["3SA",f354,"5 krt. ♠, 9-11 pt. en geen 3 krt. ♥."]]],
"1SA > 3♦":[f41,[["3♥",f253,"Verplicht: je biedt de volgende kleur."]]],
"1SA > 3♦ > 3♥":[f359,[["3SA",f356,"5 krt. ♥ en 4 krt. ♠ met 10+ pt.: 3SA maakt je verdeling bekend."],["4♣",f357,"5 krt. ♥ en 5 krt. ♣: die tweede kleur bied je nu."],["4♦",f358,"5 krt. ♥ en 5 krt. ♦: die tweede kleur bied je nu."]]],
"1SA > 3♥":[f41,[["3♠",f253,"Verplicht: je biedt de volgende kleur."]]],
"1SA > 3♥ > 3♠":[f362,[["3SA",f361,"5 krt. ♠ en 4 krt. ♥ met 10+ pt.: 3SA maakt je verdeling bekend."],["4♣",f357,"5 krt. ♠ en 5 krt. ♣: die tweede kleur bied je nu."],["4♦",f358,"5 krt. ♠ en 5 krt. ♦: die tweede kleur bied je nu."],["4♥",f92,"5-5 in ♥ en ♠: na 3♥ en 3♠ bied je 4♥."]]],
"1SA > 4SA":[f41,[["pas",f62,"14-15 pt. is een minimum: passen."],["6SA",f333,"16-17 pt. is een maximum: 6SA."]]],
"1♥ > 1♠":[f365,[["2♠",f366,f367],["2♥",f369,"6 krt. ♥, geen steun in ♠ en 11-14 pt.: 2♥."],["3♥",f370,"6 krt. ♥, geen steun in ♠ en 15-17 pt.: 3♥. Partner mag passen."],["2♣",f372,f374],["2♦",f375,f376],["1SA",f377,"12-13 pt., vlak, hooguit 2 krt. ♠ en geen tweede kleur: 1SA."],["3♠",f378,"4 krt. ♠ en 15-17 pt.: steunen met een sprong."],["4♠",f379,"4 krt. ♠ en 18-19 pt.: direct de manche."],["3♣",f381,"5+ krt. ♥ en 4+ krt. ♣ met 18-19 pt.: je tweede kleur met een sprong, mancheforcing."],["3♦",f382,"5+ krt. ♥ en 4+ krt. ♦ met 18-19 pt.: je tweede kleur met een sprong, mancheforcing."]]],
"1♣ > 1♥":[f383,[["2♥",f387,"4 krt. steun in ♥ en 12-14 pt."],["3♥",f388,"4 krt. steun in ♥ en 15-17 pt."],["4♥",f389,"4 krt. steun in ♥ en 18-19 pt."],["1SA",f391,"Evenwichtig met 12-13 pt. en geen passend ander bod: 1SA."],["2SA",f392,"Evenwichtig met 18-19 pt.: 2SA."],["2♣",f394,"6 krt. ♣ en 11-14 pt."],["3♣",f395,"6 krt. ♣ en 15-17 pt."],["3SA",f396,"6 krt. ♣ en 18-19 pt."],["1♠",f397,"4 krt. ♠ en geen 4 krt. ♥: 1♠."],["2♠",f398,"4 krt. ♠ en 18-19 pt.: sprong naar 2♠."],["2♦",f399,"Langere ♣ dan ♦ en 16-19 pt.: reverse."],["2♥",f400,"3 krt. ♥ met een singleton of renonce en 12-14 pt.: ook dan steun je."]]],
"1♣ > 1♠":[f383,[["2♠",f402,"4 krt. steun in ♠ en 12-14 pt."],["3♠",f403,"4 krt. steun in ♠ en 15-17 pt."],["4♠",f404,"4 krt. steun in ♠ en 18-19 pt."],["1SA",f406,"Evenwichtig met 12-13 pt. en geen passend ander bod: 1SA."],["2SA",f407,"Evenwichtig met 18-19 pt.: 2SA."],["2♣",f409,"6 krt. ♣ en 11-14 pt."],["3♣",f410,"6 krt. ♣ en 15-17 pt."],["3SA",f411,"6 krt. ♣ en 18-19 pt."],["2♦",f412,"Langere ♣ dan ♦ en 16-19 pt.: reverse."],["2♥",f413,"5 krt. ♣, 4 krt. ♥ en 16-19 pt.: reverse."],["2♠",f414,"3 krt. ♠ met een singleton of renonce en 12-14 pt.: ook dan steun je."]]],
"1♦ > 1♥":[f415,[["2♥",f387,"4 krt. steun in ♥ en 12-14 pt."],["3♥",f388,"4 krt. steun in ♥ en 15-17 pt."],["4♥",f389,"4 krt. steun in ♥ en 18-19 pt."],["1SA",f391,"Evenwichtig met 12-13 pt. en geen passend ander bod: 1SA."],["2SA",f392,"Evenwichtig met 18-19 pt.: 2SA."],["2♦",f417,"6 krt. ♦ en 11-14 pt."],["3♦",f418,"6 krt. ♦ en 15-17 pt."],["3SA",f419,"6 krt. ♦ en 18-19 pt."],["1♠",f397,"4 krt. ♠ en geen 4 krt. ♥: 1♠."],["2♠",f398,"4 krt. ♠ en 18-19 pt.: sprong naar 2♠."],["2♣",f420,"5 krt. ♦ en 4 krt. ♣: je tweede kleur."],["2♥",f400,"3 krt. ♥ met een singleton of renonce en 12-14 pt.: ook dan steun je."]]],
"1♦ > 1♠":[f415,[["2♠",f402,"4 krt. steun in ♠ en 12-14 pt."],["3♠",f403,"4 krt. steun in ♠ en 15-17 pt."],["4♠",f404,"4 krt. steun in ♠ en 18-19 pt."],["1SA",f406,"Evenwichtig met 12-13 pt. en geen passend ander bod: 1SA."],["2SA",f407,"Evenwichtig met 18-19 pt.: 2SA."],["2♦",f422,"6 krt. ♦ en 11-14 pt."],["3♦",f423,"6 krt. ♦ en 15-17 pt."],["3SA",f424,"6 krt. ♦ en 18-19 pt."],["2♣",f425,"5 krt. ♦ en 4 krt. ♣: je tweede kleur."],["2♥",f426,"5 krt. ♦, 4 krt. ♥ en 16-19 pt.: reverse."],["2♠",f414,"3 krt. ♠ met een singleton of renonce en 12-14 pt.: ook dan steun je."]]],
"1♣ > 1♦":[f427,[["1♥",f429,"4 krt. ♥, minstens 5 krt. ♣ en 16-19 pt.: forcing."],["1♠",f430,"4 krt. ♠, minstens 5 krt. ♣ en 16-19 pt.: forcing."],["1SA",f431,f432],["2♣",f433,"5 krt. ♣ met een singleton of renonce en 11-15 pt.: 2♣."],["2♣",f434,"6 krt. ♣ en 11-15 pt.: 2♣."],["3♣",f435,"6 krt. ♣ en 15-17 pt.: 3♣."],["3SA",f436,"6 krt. ♣ en 18-19 pt.: 3SA."]]],
"1♦ > 2♣":[f437,[["2♦",f438,"6 krt. ♦ en 11-14 pt.: 2♦."],["2♥",f439,"4 krt. ♥, langere ♦ en 16-19 pt.: reverse, rondeforcing."],["2♠",f440,"4 krt. ♠, langere ♦ en 16-19 pt.: reverse, rondeforcing."],["2SA",f441,"Evenwichtig met 12-13 pt.: 2SA. Partner mag passen."],["3♦",f442,"6 krt. ♦ en 15-17 pt.: 3♦, mancheforcing."],["3SA",f443,"6 krt. ♦ en 18-19 pt.: 3SA."]]],
"2♣ > 2♦":[f309,[["2♥",f444,f445],["2♠",f446,"♠ is je langste hoge kleur."]]],
"1♣ > 1♥ > 2♥":[f449,[["pas",f450,f451],["3♥",f452,f453],["4♥",f454,f455]]],
"1♣ > 1♥ > 2♥ > 3♥":[f456,[["pas",f457,f458],["4♥",f454,f459]]],
"1♣ > 1♠ > 2♠":[f460,[["pas",f450,f451],["3♠",f452,f461],["4♠",f454,f462]]],
"1♣ > 1♠ > 2♠ > 3♠":[f463,[["pas",f457,f458],["4♠",f454,f464]]],
"1♦ > 1♥ > 2♥":[f465,[["pas",f450,f451],["3♥",f452,f453],["4♥",f454,f455]]],
"1♦ > 1♥ > 2♥ > 3♥":[f466,[["pas",f457,f458],["4♥",f454,f459]]],
"1♦ > 1♠ > 2♠":[f467,[["pas",f450,f451],["3♠",f452,f461],["4♠",f454,f462]]],
"1♦ > 1♠ > 2♠ > 3♠":[f468,[["pas",f457,f458],["4♠",f454,f464]]],
"2SA > 3♠ > 4♣ > 4SA":[f98,[["5♣",f470,f471],["5♦",f472,f471],["5♥",f473,f471],["5♠",f474,f471]]]};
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
"1♥ > 2♥":[f196,[["pas",f199,f201],["3♥",f202,f203],["2SA",f206,f207],["3♣",f208,f209],["3♦",f210,f211],["2♠",f212,f213],["4♥",f214,f215]],null],
"1♥ > 2♥ > 2SA":[f167,[["3♥",f217,f218],["4♥",f219,f220]],null],
"1♥ > 2♥ > 3♣":[f167,[["4♥",f221,"Hooguit één verliezer in ♣: precies de hulp die partner zoekt, dus de manche."],["4♥",f222,f223],["3♥",f224,f225]],null],
"1♥ > 2♥ > 3♦":[f167,[["4♥",f226,"Hooguit één verliezer in ♦: precies de hulp die partner zoekt, dus de manche."],["4♥",f227,f228],["3♥",f229,f230]],null],
"1♥ > 2♥ > 2♠":[f167,[["4♥",f231,"Hooguit één verliezer in ♠: precies de hulp die partner zoekt, dus de manche."],["4♥",f232,f233],["3♥",f234,f235]],null],
"1♠ > 2♠":[f236,[["pas",f238,f201],["3♠",f239,f240],["2SA",f242,f207],["3♣",f243,f209],["3♦",f244,f211],["3♥",f245,f246],["4♠",f214,f247]],null],
"1♠ > 2♠ > 2SA":[f182,[["3♠",f217,f218],["4♠",f219,f220]],null],
"1♠ > 2♠ > 3♣":[f182,[["4♠",f221,"Hooguit één verliezer in ♣: precies de hulp die partner zoekt, dus de manche."],["4♠",f222,f223],["3♠",f224,f225]],null],
"1♠ > 2♠ > 3♦":[f182,[["4♠",f226,"Hooguit één verliezer in ♦: precies de hulp die partner zoekt, dus de manche."],["4♠",f227,f228],["3♠",f229,f230]],null],
"1♠ > 2♠ > 3♥":[f182,[["4♠",f248,"Hooguit één verliezer in ♥: precies de hulp die partner zoekt, dus de manche."],["4♠",f249,f250],["3♠",f251,f252]],null],
"1♣ > 1♥ > 1SA":[f253,[["2♥",f257,"5+ krt. ♥ en 6-10 pt.: gewoon 2♥, om te spelen."],["2♣",f259,"5+ krt. ♥ en 11-12 pt.: inviterend, dus via 2♣."],["2♦",f261,"5+ krt. ♥ en 13+ pt.: mancheforcing, dus 2♦."],["pas",f262,"6-10 pt. en maar 4 krt. ♥: je speelt 1SA."]],null],
"1♣ > 1♥ > 1SA > 2♣ > 2♦":[f263,[["2♥",f264,"6+ krt. ♥ en 11-12 pt."],["2SA",f265,"Precies 5 krt. ♥ en 11-12 pt."],["3♣",f266,"5-5 in ♥ en ♣ met 11-12 pt.: inviterend."],["3♦",f267,"5-5 in ♥ en ♦ met 11-12 pt.: inviterend."]],null],
"1♣ > 1♥ > 1SA > 2♦":[f268,[["2♥",f269,"3 krt. ♥: de 5-3 fit is gevonden."],["2SA",f270,"Geen 3 krt. ♥."]],null],
"1♣ > 1♥ > 1SA > 2♦ > 2SA":[f271,[["3♥",f272,"6+ krt. ♥: nog steeds een mogelijke fit."],["3SA",f273,"Maar 5 krt. ♥ en geen tweede vijfkaart: 3SA."],["3♣",f266,"5-5 in ♥ en ♣."],["3♦",f267,"5-5 in ♥ en ♦."]],null],
"1♣ > 1♥ > 2SA > 3♣":[f274,[["3♥",f275,"3 krt. ♥: laten zien."],["3♦",f276,"Geen 3 krt. ♥: 3♦."]],null],
"1♣ > 1♠ > 1SA":[f253,[["2♠",f279,"5+ krt. ♠ en 6-10 pt.: gewoon 2♠, om te spelen."],["2♣",f280,"5+ krt. ♠ en 11-12 pt.: inviterend, dus via 2♣."],["2♦",f281,"5+ krt. ♠ en 13+ pt.: mancheforcing, dus 2♦."],["pas",f282,"6-10 pt. en maar 4 krt. ♠: je speelt 1SA."]],null],
"1♣ > 1♠ > 1SA > 2♣ > 2♦":[f283,[["2♠",f284,"6+ krt. ♠ en 11-12 pt."],["2SA",f285,"Precies 5 krt. ♠ en 11-12 pt."],["3♣",f286,"5-5 in ♠ en ♣ met 11-12 pt.: inviterend."],["3♦",f287,"5-5 in ♠ en ♦ met 11-12 pt.: inviterend."]],null],
"1♣ > 1♠ > 1SA > 2♦":[f288,[["2♠",f289,"3 krt. ♠: de 5-3 fit is gevonden."],["2SA",f290,"Geen 3 krt. ♠."]],null],
"1♣ > 1♠ > 1SA > 2♦ > 2SA":[f291,[["3♠",f292,"6+ krt. ♠: nog steeds een mogelijke fit."],["3SA",f293,"Maar 5 krt. ♠ en geen tweede vijfkaart: 3SA."],["3♣",f286,"5-5 in ♠ en ♣."],["3♦",f287,"5-5 in ♠ en ♦."]],null],
"1♣ > 1♠ > 2SA > 3♣":[f294,[["3♠",f295,"3 krt. ♠: die toon je altijd eerst, ook met 4 krt. ♥ erbij."],["3♥",f296,"Geen 3 krt. ♠, wel 4 krt. ♥."],["3♦",f297,"Geen 3 krt. ♠ en geen 4 krt. ♥: 3♦."]],null],
"1♦ > 1♥ > 1SA":[f253,[["2♥",f257,"5+ krt. ♥ en 6-10 pt.: gewoon 2♥, om te spelen."],["2♣",f259,"5+ krt. ♥ en 11-12 pt.: inviterend, dus via 2♣."],["2♦",f261,"5+ krt. ♥ en 13+ pt.: mancheforcing, dus 2♦."],["pas",f262,"6-10 pt. en maar 4 krt. ♥: je speelt 1SA."]],null],
"1♦ > 1♥ > 1SA > 2♣ > 2♦":[f263,[["2♥",f264,"6+ krt. ♥ en 11-12 pt."],["2SA",f265,"Precies 5 krt. ♥ en 11-12 pt."],["3♣",f266,"5-5 in ♥ en ♣ met 11-12 pt.: inviterend."],["3♦",f267,"5-5 in ♥ en ♦ met 11-12 pt.: inviterend."]],null],
"1♦ > 1♥ > 1SA > 2♦":[f298,[["2♥",f269,"3 krt. ♥: de 5-3 fit is gevonden."],["2SA",f270,"Geen 3 krt. ♥."]],null],
"1♦ > 1♥ > 1SA > 2♦ > 2SA":[f271,[["3♥",f272,"6+ krt. ♥: nog steeds een mogelijke fit."],["3SA",f273,"Maar 5 krt. ♥ en geen tweede vijfkaart: 3SA."],["3♣",f266,"5-5 in ♥ en ♣."],["3♦",f267,"5-5 in ♥ en ♦."]],null],
"1♦ > 1♥ > 2SA > 3♣":[f299,[["3♥",f275,"3 krt. ♥: laten zien."],["3♦",f276,"Geen 3 krt. ♥: 3♦."]],null],
"1♦ > 1♠ > 1SA":[f253,[["2♠",f279,"5+ krt. ♠ en 6-10 pt.: gewoon 2♠, om te spelen."],["2♣",f280,"5+ krt. ♠ en 11-12 pt.: inviterend, dus via 2♣."],["2♦",f281,"5+ krt. ♠ en 13+ pt.: mancheforcing, dus 2♦."],["pas",f282,"6-10 pt. en maar 4 krt. ♠: je speelt 1SA."]],null],
"1♦ > 1♠ > 1SA > 2♣ > 2♦":[f283,[["2♠",f284,"6+ krt. ♠ en 11-12 pt."],["2SA",f285,"Precies 5 krt. ♠ en 11-12 pt."],["3♣",f286,"5-5 in ♠ en ♣ met 11-12 pt.: inviterend."],["3♦",f287,"5-5 in ♠ en ♦ met 11-12 pt.: inviterend."]],null],
"1♦ > 1♠ > 1SA > 2♦":[f300,[["2♠",f289,"3 krt. ♠: de 5-3 fit is gevonden."],["2SA",f290,"Geen 3 krt. ♠."]],null],
"1♦ > 1♠ > 1SA > 2♦ > 2SA":[f291,[["3♠",f292,"6+ krt. ♠: nog steeds een mogelijke fit."],["3SA",f293,"Maar 5 krt. ♠ en geen tweede vijfkaart: 3SA."],["3♣",f286,"5-5 in ♠ en ♣."],["3♦",f287,"5-5 in ♠ en ♦."]],null],
"1♦ > 1♠ > 2SA > 3♣":[f301,[["3♠",f295,"3 krt. ♠: die toon je altijd eerst, ook met 4 krt. ♥ erbij."],["3♥",f296,"Geen 3 krt. ♠, wel 4 krt. ♥."],["3♦",f297,"Geen 3 krt. ♠ en geen 4 krt. ♥: 3♦."]],null],
"2♣":[f302,[["2SA",f303,"15+ pt.: vragen naar verdeling en kracht."],["2♥",f304,"Voorkeur voor ♥, met minstens 3 kaarten."],["2♠",f305,"Voorkeur voor ♠, met minstens 3 kaarten."],["2♦",f306,"Geen voorkeur tussen ♥ en ♠: laat openaar kiezen."],["3♣",f307,"6 krt. ♣ en geen steun: om te spelen."],["3♦",f308,"6 krt. ♦ en geen steun: om te spelen."]],null],
"2♣ > 2SA":[f309,[["3♣",f310,"6-8 pt. met 5/4 hoog."],["3♦",f311,"6-8 pt. met 4/4 hoog."],["3♥",f312,"9-10 pt. met 5 krt. ♠ en 4 krt. ♥."],["3♠",f313,"9-10 pt. met 4 krt. ♠ en 5 krt. ♥."],["3SA",f314,"9-10 pt. met 4/4 hoog."]],null],
"2♦":[f315,[["2♥",f316,"Te weinig voor de manche: vraag met 2♥ welke hoge kleur het is."],["2♥",f317,"Geen steun in ♥ en geen 15+ pt.: gewoon 2♥ als vraag."],["2♠",f318,"Steun in ♥ en 12-14 pt.: heeft partner ♥, dan is de manche kansrijk. Met ♠ mag hij passen."],["2SA",f319,"15+ pt.: vragen naar kleur en kracht."]],null],
"2♦ > 2♥":[f320,[["pas",f321,"♥ is je kleur: passen."],["2♠",f322,"♠ is je kleur: corrigeren."]],null],
"2♦ > 2♠":[f320,[["pas",f322,"♠ is je kleur: passen."],["3♥",f325,f326],["4♥",f327,f326]],null],
"2♦ > 2SA":[f320,[["3♣",f328,"6 krt. ♥ met 9-10 pt."],["3♦",f329,"6 krt. ♠ met 9-10 pt."],["3♥",f330,"6 krt. ♠ met 11 pt. Je biedt de andere kleur, zodat partner leider wordt."],["3♠",f331,"6 krt. ♥ met 11 pt. Je biedt de andere kleur, zodat partner leider wordt."]],null],
"2♥":[f332,[["2SA",f333,"15+ pt.: vragen naar kracht en verdeling."],["3♣",f334,"6+ krt. ♣ en hooguit 1 krt. ♥: om te spelen."],["3♦",f335,"6+ krt. ♦ en hooguit 1 krt. ♥: om te spelen."],["2♠",f336,"6+ krt. ♠ en hooguit 1 krt. ♥: om te spelen."],["pas",f337,"Hooguit 2 krt. ♥ en geen 15 pt.: geen geschikte verhoging, dus passen."]],null],
"2♥ > 2SA":[f338,[["3♣",f339,"5 krt. ♥, 6-8 pt. en geen 3 krt. ♠."],["3♦",f340,"5 krt. ♥, 6-8 pt. en 3 krt. ♠."],["3♥",f341,"6 krt. ♥ en 6-8 pt."],["3♠",f342,"5 krt. ♥, 9-11 pt. en 3 krt. ♠."],["3SA",f343,"5 krt. ♥, 9-11 pt. en geen 3 krt. ♠."]],null],
"2♠":[f344,[["2SA",f333,"15+ pt.: vragen naar kracht en verdeling."],["3♣",f345,"6+ krt. ♣ en hooguit 1 krt. ♠: om te spelen."],["3♦",f346,"6+ krt. ♦ en hooguit 1 krt. ♠: om te spelen."],["3♥",f347,"6+ krt. ♥ en hooguit 1 krt. ♠: om te spelen."],["pas",f348,"Hooguit 2 krt. ♠ en geen 15 pt.: geen geschikte verhoging, dus passen."]],null],
"2♠ > 2SA":[f349,[["3♣",f350,"5 krt. ♠, 6-8 pt. en geen 3 krt. ♥."],["3♦",f351,"5 krt. ♠, 6-8 pt. en 3 krt. ♥."],["3♠",f352,"6 krt. ♠ en 6-8 pt."],["3♥",f353,"5 krt. ♠, 9-11 pt. en 3 krt. ♥."],["3SA",f354,"5 krt. ♠, 9-11 pt. en geen 3 krt. ♥."]],null],
"1SA > 3♦":[f41,[["3♥",f253,"Verplicht: je biedt de volgende kleur."]],null],
"1SA > 3♦ > 3♥":[f359,[["3SA",f356,"5 krt. ♥ en 4 krt. ♠ met 10+ pt.: 3SA maakt je verdeling bekend."],["4♣",f357,"5 krt. ♥ en 5 krt. ♣: die tweede kleur bied je nu."],["4♦",f358,"5 krt. ♥ en 5 krt. ♦: die tweede kleur bied je nu."]],null],
"1SA > 3♥":[f41,[["3♠",f253,"Verplicht: je biedt de volgende kleur."]],null],
"1SA > 3♥ > 3♠":[f362,[["3SA",f361,"5 krt. ♠ en 4 krt. ♥ met 10+ pt.: 3SA maakt je verdeling bekend."],["4♣",f357,"5 krt. ♠ en 5 krt. ♣: die tweede kleur bied je nu."],["4♦",f358,"5 krt. ♠ en 5 krt. ♦: die tweede kleur bied je nu."],["4♥",f92,"5-5 in ♥ en ♠: na 3♥ en 3♠ bied je 4♥."]],null],
"1SA > 4SA":[f41,[["pas",f62,"14-15 pt. is een minimum: passen."],["6SA",f333,"16-17 pt. is een maximum: 6SA."]],null],
"1♥ > 1♠":[f365,[["2♠",f366,f367],["2♥",f369,"6 krt. ♥, geen steun in ♠ en 11-14 pt.: 2♥."],["3♥",f370,"6 krt. ♥, geen steun in ♠ en 15-17 pt.: 3♥. Partner mag passen."],["2♣",f372,f374],["2♦",f375,f376],["1SA",f377,"12-13 pt., vlak, hooguit 2 krt. ♠ en geen tweede kleur: 1SA."],["3♠",f378,"4 krt. ♠ en 15-17 pt.: steunen met een sprong."],["4♠",f379,"4 krt. ♠ en 18-19 pt.: direct de manche."],["3♣",f381,"5+ krt. ♥ en 4+ krt. ♣ met 18-19 pt.: je tweede kleur met een sprong, mancheforcing."],["3♦",f382,"5+ krt. ♥ en 4+ krt. ♦ met 18-19 pt.: je tweede kleur met een sprong, mancheforcing."]],null],
"1♣ > 1♥":[f385,[["2♥",f387,"4 krt. steun in ♥ en 12-14 pt."],["3♥",f388,"4 krt. steun in ♥ en 15-17 pt."],["4♥",f389,"4 krt. steun in ♥ en 18-19 pt."],["1SA",f391,"Evenwichtig met 12-13 pt. en geen passend ander bod: 1SA."],["2SA",f392,"Evenwichtig met 18-19 pt.: 2SA."],["2♣",f394,"6 krt. ♣ en 11-14 pt."],["3♣",f395,"6 krt. ♣ en 15-17 pt."],["3SA",f396,"6 krt. ♣ en 18-19 pt."],["1♠",f397,"4 krt. ♠ en geen 4 krt. ♥: 1♠."],["2♠",f398,"4 krt. ♠ en 18-19 pt.: sprong naar 2♠."],["2♦",f399,"Langere ♣ dan ♦ en 16-19 pt.: reverse."],["2♥",f400,"3 krt. ♥ met een singleton of renonce en 12-14 pt.: ook dan steun je."]],null],
"1♣ > 1♠":[f385,[["2♠",f402,"4 krt. steun in ♠ en 12-14 pt."],["3♠",f403,"4 krt. steun in ♠ en 15-17 pt."],["4♠",f404,"4 krt. steun in ♠ en 18-19 pt."],["1SA",f406,"Evenwichtig met 12-13 pt. en geen passend ander bod: 1SA."],["2SA",f407,"Evenwichtig met 18-19 pt.: 2SA."],["2♣",f409,"6 krt. ♣ en 11-14 pt."],["3♣",f410,"6 krt. ♣ en 15-17 pt."],["3SA",f411,"6 krt. ♣ en 18-19 pt."],["2♦",f412,"Langere ♣ dan ♦ en 16-19 pt.: reverse."],["2♥",f413,"5 krt. ♣, 4 krt. ♥ en 16-19 pt.: reverse."],["2♠",f414,"3 krt. ♠ met een singleton of renonce en 12-14 pt.: ook dan steun je."]],null],
"1♦ > 1♥":[f415,[["2♥",f387,"4 krt. steun in ♥ en 12-14 pt."],["3♥",f388,"4 krt. steun in ♥ en 15-17 pt."],["4♥",f389,"4 krt. steun in ♥ en 18-19 pt."],["1SA",f391,"Evenwichtig met 12-13 pt. en geen passend ander bod: 1SA."],["2SA",f392,"Evenwichtig met 18-19 pt.: 2SA."],["2♦",f417,"6 krt. ♦ en 11-14 pt."],["3♦",f418,"6 krt. ♦ en 15-17 pt."],["3SA",f419,"6 krt. ♦ en 18-19 pt."],["1♠",f397,"4 krt. ♠ en geen 4 krt. ♥: 1♠."],["2♠",f398,"4 krt. ♠ en 18-19 pt.: sprong naar 2♠."],["2♣",f420,"5 krt. ♦ en 4 krt. ♣: je tweede kleur."],["2♥",f400,"3 krt. ♥ met een singleton of renonce en 12-14 pt.: ook dan steun je."]],null],
"1♦ > 1♠":[f415,[["2♠",f402,"4 krt. steun in ♠ en 12-14 pt."],["3♠",f403,"4 krt. steun in ♠ en 15-17 pt."],["4♠",f404,"4 krt. steun in ♠ en 18-19 pt."],["1SA",f406,"Evenwichtig met 12-13 pt. en geen passend ander bod: 1SA."],["2SA",f407,"Evenwichtig met 18-19 pt.: 2SA."],["2♦",f422,"6 krt. ♦ en 11-14 pt."],["3♦",f423,"6 krt. ♦ en 15-17 pt."],["3SA",f424,"6 krt. ♦ en 18-19 pt."],["2♣",f425,"5 krt. ♦ en 4 krt. ♣: je tweede kleur."],["2♥",f426,"5 krt. ♦, 4 krt. ♥ en 16-19 pt.: reverse."],["2♠",f414,"3 krt. ♠ met een singleton of renonce en 12-14 pt.: ook dan steun je."]],null],
"1♣ > 1♦":[f428,[["1♥",f429,"4 krt. ♥, minstens 5 krt. ♣ en 16-19 pt.: forcing."],["1♠",f430,"4 krt. ♠, minstens 5 krt. ♣ en 16-19 pt.: forcing."],["1SA",f431,f432],["2♣",f433,"5 krt. ♣ met een singleton of renonce en 11-15 pt.: 2♣."],["2♣",f434,"6 krt. ♣ en 11-15 pt.: 2♣."],["3♣",f435,"6 krt. ♣ en 15-17 pt.: 3♣."],["3SA",f436,"6 krt. ♣ en 18-19 pt.: 3SA."]],null],
"1♦ > 2♣":[f437,[["2♦",f438,"6 krt. ♦ en 11-14 pt.: 2♦."],["2♥",f439,"4 krt. ♥, langere ♦ en 16-19 pt.: reverse, rondeforcing."],["2♠",f440,"4 krt. ♠, langere ♦ en 16-19 pt.: reverse, rondeforcing."],["2SA",f441,"Evenwichtig met 12-13 pt.: 2SA. Partner mag passen."],["3♦",f442,"6 krt. ♦ en 15-17 pt.: 3♦, mancheforcing."],["3SA",f443,"6 krt. ♦ en 18-19 pt.: 3SA."]],null],
"2♣ > 2♦":[f309,[["2♥",f444,f445],["2♠",f446,"♠ is je langste hoge kleur."]],null],
"1♣ > 1♥ > 2♥":[f449,[["pas",f450,f451],["3♥",f452,f453],["4♥",f454,f455]],null],
"1♣ > 1♥ > 2♥ > 3♥":[f456,[["pas",f457,f458],["4♥",f454,f459]],null],
"1♣ > 1♠ > 2♠":[f460,[["pas",f450,f451],["3♠",f452,f461],["4♠",f454,f462]],null],
"1♣ > 1♠ > 2♠ > 3♠":[f463,[["pas",f457,f458],["4♠",f454,f464]],null],
"1♦ > 1♥ > 2♥":[f465,[["pas",f450,f451],["3♥",f452,f453],["4♥",f454,f455]],null],
"1♦ > 1♥ > 2♥ > 3♥":[f466,[["pas",f457,f458],["4♥",f454,f459]],null],
"1♦ > 1♠ > 2♠":[f467,[["pas",f450,f451],["3♠",f452,f461],["4♠",f454,f462]],null],
"1♦ > 1♠ > 2♠ > 3♠":[f468,[["pas",f457,f458],["4♠",f454,f464]],null],
"2SA > 3♠ > 4♣ > 4SA":[f98,[["5♣",f470,f471],["5♦",f472,f471],["5♥",f473,f471],["5♠",f474,f471]],null],
"1♣ > 1♥ > 1SA > 2♣":[f253,[["2♦",f253,"Verplicht antwoord op 2♣."]],null],
"1♣ > 1♥ > 1SA > 2♦ > 2SA > 3SA":[f253,[["pas",f253,"Partner heeft maar 5 krt. ♥ en jij geen 3 krt. steun: 3SA is de manche."]],null],
"1♣ > 1♠ > 1SA > 2♣":[f253,[["2♦",f253,"Verplicht antwoord op 2♣."]],null],
"1♣ > 1♠ > 1SA > 2♦ > 2SA > 3SA":[f253,[["pas",f253,"Partner heeft maar 5 krt. ♠ en jij geen 3 krt. steun: 3SA is de manche."]],null],
"1♦ > 1♥ > 1SA > 2♣":[f253,[["2♦",f253,"Verplicht antwoord op 2♣."]],null],
"1♦ > 1♥ > 1SA > 2♦ > 2SA > 3SA":[f253,[["pas",f253,"Partner heeft maar 5 krt. ♥ en jij geen 3 krt. steun: 3SA is de manche."]],null],
"1♦ > 1♠ > 1SA > 2♣":[f253,[["2♦",f253,"Verplicht antwoord op 2♣."]],null],
"1♦ > 1♠ > 1SA > 2♦ > 2SA > 3SA":[f253,[["pas",f253,"Partner heeft maar 5 krt. ♠ en jij geen 3 krt. steun: 3SA is de manche."]],null],
"1♣ > 1♥ > 1♠":[f475,[["2♥",f254,"5+ krt. ♥ en 6-10 pt.: 2♥, om te spelen."],["2♣",f258,"5+ krt. ♥ en 11-12 pt.: inviterend, dus via 2♣."],["2♦",f260,"5+ krt. ♥ en 13+ pt.: mancheforcing, dus 2♦."]],null],
"1♣ > 1♥ > 1♠ > 2♣":[f253,[["2♦",f253,"Verplicht antwoord op 2♣."]],null],
"1♣ > 1♥ > 1♠ > 2♦":[f253,[["2♥",f275,"3 krt. ♥: de 5-3 fit is gevonden."],["2SA",f276,"Geen 3 krt. ♥."]],null],
"1♣ > 1♥ > 1♠ > 2♦ > 2SA":[f271,[["3♥",f272,"6+ krt. ♥: nog steeds een mogelijke fit."],["3SA",f273,"Maar 5 krt. ♥ en geen tweede vijfkaart: 3SA."],["3♣",f266,"5-5 in ♥ en ♣."],["3♦",f267,"5-5 in ♥ en ♦."]],null],
"1♣ > 1♥ > 1♠ > 2♣ > 2♦":[f263,[["2♥",f264,"6+ krt. ♥ en 11-12 pt."],["2SA",f265,"Precies 5 krt. ♥ en 11-12 pt."],["3♣",f266,"5-5 in ♥ en ♣ met 11-12 pt.: inviterend."],["3♦",f267,"5-5 in ♥ en ♦ met 11-12 pt.: inviterend."]],null],
"1♣ > 1♥ > 1♠ > 2♦ > 2SA > 3SA":[f253,[["pas",f253,"Partner heeft maar 5 krt. ♥ en jij geen 3 krt. steun: 3SA is de manche."]],null],
"1♦ > 1♥ > 1♠":[f475,[["2♥",f254,"5+ krt. ♥ en 6-10 pt.: 2♥, om te spelen."],["2♣",f258,"5+ krt. ♥ en 11-12 pt.: inviterend, dus via 2♣."],["2♦",f260,"5+ krt. ♥ en 13+ pt.: mancheforcing, dus 2♦."]],null],
"1♦ > 1♥ > 1♠ > 2♣":[f253,[["2♦",f253,"Verplicht antwoord op 2♣."]],null],
"1♦ > 1♥ > 1♠ > 2♦":[f253,[["2♥",f275,"3 krt. ♥: de 5-3 fit is gevonden."],["2SA",f276,"Geen 3 krt. ♥."]],null],
"1♦ > 1♥ > 1♠ > 2♦ > 2SA":[f271,[["3♥",f272,"6+ krt. ♥: nog steeds een mogelijke fit."],["3SA",f273,"Maar 5 krt. ♥ en geen tweede vijfkaart: 3SA."],["3♣",f266,"5-5 in ♥ en ♣."],["3♦",f267,"5-5 in ♥ en ♦."]],null],
"1♦ > 1♥ > 1♠ > 2♣ > 2♦":[f263,[["2♥",f264,"6+ krt. ♥ en 11-12 pt."],["2SA",f265,"Precies 5 krt. ♥ en 11-12 pt."],["3♣",f266,"5-5 in ♥ en ♣ met 11-12 pt.: inviterend."],["3♦",f267,"5-5 in ♥ en ♦ met 11-12 pt.: inviterend."]],null],
"1♦ > 1♥ > 1♠ > 2♦ > 2SA > 3SA":[f253,[["pas",f253,"Partner heeft maar 5 krt. ♥ en jij geen 3 krt. steun: 3SA is de manche."]],null],
"1♥ > 2♥ > 2♠ > 3♥":[f253,[["pas",f253,"Partner neemt je uitnodiging niet aan: passen."]],null],
"1♥ > 2♥ > 2SA > 3♥":[f253,[["pas",f253,"Partner neemt je uitnodiging niet aan: passen."]],null],
"1♥ > 2♥ > 3♣ > 3♥":[f253,[["pas",f253,"Partner neemt je uitnodiging niet aan: passen."]],null],
"1♥ > 2♥ > 3♦ > 3♥":[f253,[["pas",f253,"Partner neemt je uitnodiging niet aan: passen."]],null],
"1SA > 2♣ > 3♣":[f476,[["3SA",f270,"Geen 3 krt. ♥: 3SA."],["4♥",f477,"3+ krt. ♥ mee: de manche in ♥."]],null],
"1SA > 2♣ > 3♥":[f476,[["3SA",f270,"Geen 3 krt. ♥: 3SA."],["4♥",f477,"3+ krt. ♥ mee: de manche in ♥."]],null],
"1♠ > 2♠ > 2SA > 3♠":[f253,[["pas",f253,"Partner neemt je uitnodiging niet aan: passen."]],null],
"1♠ > 2♠ > 3♣ > 3♠":[f253,[["pas",f253,"Partner neemt je uitnodiging niet aan: passen."]],null],
"1♠ > 2♠ > 3♦ > 3♠":[f253,[["pas",f253,"Partner neemt je uitnodiging niet aan: passen."]],null],
"1♠ > 2♠ > 3♥ > 3♠":[f253,[["pas",f253,"Partner neemt je uitnodiging niet aan: passen."]],null],
"1SA > 2♣ > 3♦":[f476,[["3SA",f290,"Geen 3 krt. ♠: 3SA."],["4♠",f478,"3+ krt. ♠ mee: de manche in ♠."]],null],
"1SA > 2♣ > 3♠":[f476,[["3SA",f290,"Geen 3 krt. ♠: 3SA."],["4♠",f478,"3+ krt. ♠ mee: de manche in ♠."]],null],
"1SA > 2♣ > 2♥ > 2♠ > 2SA":[f253,[["pas",f253,"Partner heeft een minimum en geen fit in ♠: 2SA is hoog genoeg."]],null],
"1SA > 2♠ > 3♣":[f253,[["pas",f253,"Zwak met ♣: je bent waar je wilt zijn."]],null],
"1SA > 2SA > 3♦":[f253,[["pas",f253,"Zwak met ♦: je bent waar je wilt zijn."]],null],
"1SA > 3♣ > 3SA":[f253,[["pas",f253,"Partner heeft geen 4 of 5 krt. hoog: 3SA is de manche."]],null],
"1SA > 3♣ > 3♦ > 3♥":[f253,[["4♠",f401,"Partner toont met 3♥ juist 4 krt. ♠, en die heb jij ook: 4♠."],["3SA",f479,"Partner toont met 3♥ juist 4 krt. ♠, en die heb jij niet: 3SA."]],null],
"1SA > 3♣ > 3♦ > 3♥ > 4♠":[f253,[["pas",f253,"De fit is gevonden en de manche bereikt: passen."]],null],
"1SA > 3♣ > 3♦ > 3♥ > 3SA":[f253,[["pas",f253,"Geen fit in een hoge kleur, dus 3SA is de manche."]],null],
"1SA > 3♣ > 3♦ > 3♠":[f253,[["4♥",f386,"Partner toont met 3♠ juist 4 krt. ♥, en die heb jij ook: 4♥."],["3SA",f480,"Partner toont met 3♠ juist 4 krt. ♥, en die heb jij niet: 3SA."]],null],
"1SA > 3♣ > 3♦ > 3♠ > 4♥":[f253,[["pas",f253,"De fit is gevonden en de manche bereikt: passen."]],null],
"1SA > 3♣ > 3♦ > 3♠ > 3SA":[f253,[["pas",f253,"Geen fit in een hoge kleur, dus 3SA is de manche."]],null],
"1SA > 3♣ > 3♦ > 4♦":[f253,[["4♥",f386,"Partner heeft allebei de hoge kleuren en jij 4 krt. ♥: 4♥."],["4♠",f401,"Partner heeft allebei de hoge kleuren en jij 4 krt. ♠: 4♠."]],null],
"1SA > 3♣ > 3♦ > 4♦ > 4♥":[f253,[["pas",f253,"De fit is gevonden en de manche bereikt: passen."]],null],
"1SA > 3♣ > 3♦ > 4♦ > 4♠":[f253,[["pas",f253,"De fit is gevonden en de manche bereikt: passen."]],null],
"2SA > 3♣ > 3SA":[f253,[["pas",f253,"Partner heeft geen 4 of 5 krt. hoog: 3SA is de manche."]],null],
"2SA > 3♣ > 3♦ > 3♥":[f253,[["4♠",f401,"Partner toont met 3♥ juist 4 krt. ♠, en die heb jij ook: 4♠."],["3SA",f479,"Partner toont met 3♥ juist 4 krt. ♠, en die heb jij niet: 3SA."]],null],
"2SA > 3♣ > 3♦ > 3♥ > 4♠":[f253,[["pas",f253,"De fit is gevonden en de manche bereikt: passen."]],null],
"2SA > 3♣ > 3♦ > 3♥ > 3SA":[f253,[["pas",f253,"Geen fit in een hoge kleur, dus 3SA is de manche."]],null],
"2SA > 3♣ > 3♦ > 3♠":[f253,[["4♥",f386,"Partner toont met 3♠ juist 4 krt. ♥, en die heb jij ook: 4♥."],["3SA",f480,"Partner toont met 3♠ juist 4 krt. ♥, en die heb jij niet: 3SA."]],null],
"2SA > 3♣ > 3♦ > 3♠ > 4♥":[f253,[["pas",f253,"De fit is gevonden en de manche bereikt: passen."]],null],
"2SA > 3♣ > 3♦ > 3♠ > 3SA":[f253,[["pas",f253,"Geen fit in een hoge kleur, dus 3SA is de manche."]],null],
"2SA > 3♣ > 3♦ > 4♦":[f253,[["4♥",f386,"Partner heeft allebei de hoge kleuren en jij 4 krt. ♥: 4♥."],["4♠",f401,"Partner heeft allebei de hoge kleuren en jij 4 krt. ♠: 4♠."]],null],
"2SA > 3♣ > 3♦ > 4♦ > 4♥":[f253,[["pas",f253,"De fit is gevonden en de manche bereikt: passen."]],null],
"2SA > 3♣ > 3♦ > 4♦ > 4♠":[f253,[["pas",f253,"De fit is gevonden en de manche bereikt: passen."]],null],
"2SA > 3♥":[f98,[["4♠",f481,"4 krt. ♠ en 22 pt.: sprong."],["3♠",f482,"Gewoon de transfer aannemen."]],null],
"2SA > 3♠":[f253,[["4♣",f253,"Verplicht: met zijn volgende bod vertelt partner welke hand hij heeft."]],null],
"2♣ > 2♥":[f253,[["pas",f309,"Partner heeft voorkeur voor ♥ en jij bent zwak: passen."]],null],
"2♣ > 2♠":[f253,[["pas",f309,"Partner heeft voorkeur voor ♠ en jij bent zwak: passen."]],null],
"2♣ > 2♦ > 2♥":[f253,[["pas",f483,"Partner is zwak en jij hebt niet genoeg voor de manche: passen."]],null],
"2♣ > 2♦ > 2♠":[f253,[["pas",f483,"Partner is zwak en jij hebt niet genoeg voor de manche: passen."]],null],
"2♦ > 2♥ > 2♠":[f253,[["pas",f483,"Partner is zwak met 6 krt. ♠ en jij hebt niet genoeg voor de manche: passen."]],null],
"1♣ > 3SA":[f253,[["pas",f253,"Partners bod is een eindbod: passen."]],null],
"1♦ > 3SA":[f253,[["pas",f253,"Partners bod is een eindbod: passen."]],null],
"1♣ > 2♣ > 3♣":[f253,[["pas",f253,"Partners bod is een eindbod: passen."]],null],
"1♦ > 2♦ > 3♦":[f253,[["pas",f253,"Partners bod is een eindbod: passen."]],null],
"1♣ > 1♥ > 3SA":[f253,[["pas",f253,"Partners bod is een eindbod: passen."]],null],
"1♣ > 1♥ > 1SA > 2♥":[f253,[["pas",f253,"Partners bod is een eindbod: passen."]],null],
"1♣ > 1♥ > 1♠ > 2♥":[f253,[["pas",f253,"Partners bod is een eindbod: passen."]],null],
"1♣ > 1♠ > 3SA":[f253,[["pas",f253,"Partners bod is een eindbod: passen."]],null],
"1♣ > 1♠ > 1SA > 2♠":[f253,[["pas",f253,"Partners bod is een eindbod: passen."]],null],
"1♦ > 1♥ > 3SA":[f253,[["pas",f253,"Partners bod is een eindbod: passen."]],null],
"1♦ > 1♥ > 1SA > 2♥":[f253,[["pas",f253,"Partners bod is een eindbod: passen."]],null],
"1♦ > 1♥ > 1♠ > 2♥":[f253,[["pas",f253,"Partners bod is een eindbod: passen."]],null],
"1♦ > 1♠ > 3SA":[f253,[["pas",f253,"Partners bod is een eindbod: passen."]],null],
"1♦ > 1♠ > 1SA > 2♠":[f253,[["pas",f253,"Partners bod is een eindbod: passen."]],null],
"1♥ > 3SA":[f253,[["pas",f253,"Partners bod is een eindbod: passen."]],null],
"1♥ > 4♥":[f253,[["pas",f253,"Partners bod is een eindbod: passen."]],null],
"1♥ > 2♥ > 3♥":[f253,[["pas",f253,"Partners bod is een eindbod: passen."]],null],
"1♥ > 2♥ > 2SA > 4♥":[f253,[["pas",f253,"Partners bod is een eindbod: passen."]],null],
"1♥ > 2♥ > 2♠ > 4♥":[f253,[["pas",f253,"Partners bod is een eindbod: passen."]],null],
"1♥ > 2♥ > 3♣ > 4♥":[f253,[["pas",f253,"Partners bod is een eindbod: passen."]],null],
"1♥ > 2♥ > 3♦ > 4♥":[f253,[["pas",f253,"Partners bod is een eindbod: passen."]],null],
"1♠ > 3SA":[f253,[["pas",f253,"Partners bod is een eindbod: passen."]],null],
"1♠ > 4♠":[f253,[["pas",f253,"Partners bod is een eindbod: passen."]],null],
"1♠ > 2♠ > 3♠":[f253,[["pas",f253,"Partners bod is een eindbod: passen."]],null],
"1♠ > 2♠ > 2SA > 4♠":[f253,[["pas",f253,"Partners bod is een eindbod: passen."]],null],
"1♠ > 2♠ > 3♣ > 4♠":[f253,[["pas",f253,"Partners bod is een eindbod: passen."]],null],
"1♠ > 2♠ > 3♦ > 4♠":[f253,[["pas",f253,"Partners bod is een eindbod: passen."]],null],
"1♠ > 2♠ > 3♥ > 4♠":[f253,[["pas",f253,"Partners bod is een eindbod: passen."]],null],
"1♠ > 2♥ > 3SA":[f253,[["pas",f253,"Partners bod is een eindbod: passen."]],null],
"1SA > 3SA":[f253,[["pas",f253,"Partners bod is een eindbod: passen."]],null],
"1SA > 2♠ > 2SA > 3♣":[f253,[["pas",f253,"Partners bod is een eindbod: passen."]],null],
"1SA > 2♠ > 2SA > 3SA":[f253,[["pas",f253,"Partners bod is een eindbod: passen."]],null],
"1SA > 2SA > 3♣ > 3♦":[f253,[["pas",f253,"Partners bod is een eindbod: passen."]],null],
"1SA > 2SA > 3♣ > 3SA":[f253,[["pas",f253,"Partners bod is een eindbod: passen."]],null],
"1SA > 2♦ > 2♥ > 4♥":[f253,[["pas",f253,"Partners bod is een eindbod: passen."]],null],
"1SA > 2♥ > 2♠ > 4♠":[f253,[["pas",f253,"Partners bod is een eindbod: passen."]],null],
"2SA > 3SA":[f253,[["pas",f253,"Partners bod is een eindbod: passen."]],null],
"2SA > 3♠ > 4♣ > 4♦":[f253,[["pas",f253,"Partners bod is een eindbod: passen."]],null],
"2SA > 3♣ > 3♦ > 3SA":[f253,[["pas",f253,"Partners bod is een eindbod: passen."]],null],
"2♣ > 3♣":[f253,[["pas",f253,"Partners bod is een eindbod: passen."]],null],
"2♣ > 3♦":[f253,[["pas",f253,"Partners bod is een eindbod: passen."]],null],
"2♣ > 2♦ > 4♥":[f253,[["pas",f253,"Partners bod is een eindbod: passen."]],null],
"2♣ > 2♦ > 4♠":[f253,[["pas",f253,"Partners bod is een eindbod: passen."]],null],
"2♣ > 2♥ > 4♥":[f253,[["pas",f253,"Partners bod is een eindbod: passen."]],null],
"2♣ > 2♥ > 4♠":[f253,[["pas",f253,"Partners bod is een eindbod: passen."]],null],
"2♣ > 2♠ > 4♥":[f253,[["pas",f253,"Partners bod is een eindbod: passen."]],null],
"2♣ > 2♠ > 4♠":[f253,[["pas",f253,"Partners bod is een eindbod: passen."]],null],
"2♥ > 2♠":[f253,[["pas",f253,"Partners bod is een eindbod: passen."]],null],
"2♥ > 3♣":[f253,[["pas",f253,"Partners bod is een eindbod: passen."]],null],
"2♥ > 3♦":[f253,[["pas",f253,"Partners bod is een eindbod: passen."]],null],
"2♥ > 4♥":[f253,[["pas",f253,"Partners bod is een eindbod: passen."]],null],
"2♠ > 3♣":[f253,[["pas",f253,"Partners bod is een eindbod: passen."]],null],
"2♠ > 3♦":[f253,[["pas",f253,"Partners bod is een eindbod: passen."]],null],
"2♠ > 3♥":[f253,[["pas",f253,"Partners bod is een eindbod: passen."]],null],
"2♠ > 4♠":[f253,[["pas",f253,"Partners bod is een eindbod: passen."]],null],
"1♣ > 1♦ > 3SA":[f253,[["pas",f253,"Partners bod is een eindbod: passen."]],null],
"1♦ > 2♣ > 3SA":[f253,[["pas",f253,"Partners bod is een eindbod: passen."]],null],
"1SA > 2♣ > 2♦ > 2SA > 3SA":[f253,[["pas",f253,"Partners bod is een eindbod: passen."]],null],
"1SA > 2♣ > 2♥ > 2SA > 3SA":[f253,[["pas",f253,"Partners bod is een eindbod: passen."]],null],
"1SA > 2♣ > 2♠ > 2SA > 3SA":[f253,[["pas",f253,"Partners bod is een eindbod: passen."]],null],
"1SA > 2♣ > 2♥ > 2♠ > 3SA":[f253,[["pas",f253,"Partners bod is een eindbod: passen."]],null],
"1SA > 2♣ > 2♥ > 2♠ > 4♠":[f253,[["pas",f253,"Partners bod is een eindbod: passen."]],null],
"1SA > 6SA":[f253,[["pas",f253,"Partners bod is een eindbod: passen."]],null],
"1SA > 4SA > 6SA":[f253,[["pas",f253,"Partners bod is een eindbod: passen."]],null],
"1♥ > 1♠ > 4♠":[f253,[["pas",f253,"Partners bod is een eindbod: passen."]],null],
"1♣ > 1♥ > 4♥":[f253,[["pas",f253,"Partners bod is een eindbod: passen."]],null],
"1♣ > 1♥ > 2♥ > 4♥":[f253,[["pas",f253,"Partners bod is een eindbod: passen."]],null],
"1♣ > 1♥ > 2♥ > 3♥ > 4♥":[f253,[["pas",f253,"Partners bod is een eindbod: passen."]],null],
"1♣ > 1♠ > 4♠":[f253,[["pas",f253,"Partners bod is een eindbod: passen."]],null],
"1♣ > 1♠ > 2♠ > 4♠":[f253,[["pas",f253,"Partners bod is een eindbod: passen."]],null],
"1♣ > 1♠ > 2♠ > 3♠ > 4♠":[f253,[["pas",f253,"Partners bod is een eindbod: passen."]],null],
"1♦ > 1♥ > 4♥":[f253,[["pas",f253,"Partners bod is een eindbod: passen."]],null],
"1♦ > 1♥ > 2♥ > 4♥":[f253,[["pas",f253,"Partners bod is een eindbod: passen."]],null],
"1♦ > 1♥ > 2♥ > 3♥ > 4♥":[f253,[["pas",f253,"Partners bod is een eindbod: passen."]],null],
"1♦ > 1♠ > 4♠":[f253,[["pas",f253,"Partners bod is een eindbod: passen."]],null],
"1♦ > 1♠ > 2♠ > 4♠":[f253,[["pas",f253,"Partners bod is een eindbod: passen."]],null],
"1♦ > 1♠ > 2♠ > 3♠ > 4♠":[f253,[["pas",f253,"Partners bod is een eindbod: passen."]],null],
"1♥ > 2♥ > 4♥":[f253,[["pas",f253,"Partners bod is een eindbod: passen."]],null],
"1♠ > 2♠ > 4♠":[f253,[["pas",f253,"Partners bod is een eindbod: passen."]],null],
"2♦ > 2♠ > 4♥":[f253,[["pas",f253,"Partners bod is een eindbod: passen."]],null],
"1SA > 2♣ > 3♣ > 3♥":[f253,[["pas",f253,"Partners bod is een eindbod: passen."]],null],
"1SA > 2♣ > 3♣ > 3SA":[f253,[["pas",f253,"Partners bod is een eindbod: passen."]],null],
"1SA > 2♣ > 3♣ > 4♥":[f253,[["pas",f253,"Partners bod is een eindbod: passen."]],null],
"1SA > 2♣ > 3♦ > 3♠":[f253,[["pas",f253,"Partners bod is een eindbod: passen."]],null],
"1SA > 2♣ > 3♦ > 3SA":[f253,[["pas",f253,"Partners bod is een eindbod: passen."]],null],
"1SA > 2♣ > 3♦ > 4♠":[f253,[["pas",f253,"Partners bod is een eindbod: passen."]],null],
"1SA > 2♣ > 3♥ > 3SA":[f253,[["pas",f253,"Partners bod is een eindbod: passen."]],null],
"1SA > 2♣ > 3♥ > 4♥":[f253,[["pas",f253,"Partners bod is een eindbod: passen."]],null],
"1SA > 2♣ > 3♠ > 3SA":[f253,[["pas",f253,"Partners bod is een eindbod: passen."]],null],
"1SA > 2♣ > 3♠ > 4♠":[f253,[["pas",f253,"Partners bod is een eindbod: passen."]],null],
"2SA > 3♠ > 4♣ > 4♥ > 5♣":[f253,[["pas",f253,"Partners bod is een eindbod: passen."]],null],
"2SA > 3♠ > 4♣ > 4♥ > 6♣":[f253,[["pas",f253,"Partners bod is een eindbod: passen."]],null],
"(1♣)":[f166,[["dbl",f484,"11-15 pt. en minstens 3 kaarten in elke andere kleur: informatiedoublet."],["dbl",f485,"16+ pt. met een eigen kleur: te sterk voor een volgbod, dus eerst doublet."],["1SA",f486,"Raptor: een 4 krt. in een ongeboden hoge kleur met een langere lage kleur."],["2♣",f487,"4+/4+ in ♥ en ♠ met 6-10 pt.: hun kleur bieden."],["2SA",f488,"5/5 in ♥ en ♠ met 8-11 pt."],["1♦",f489,"5+ krt. ♦ en 11-15 pt.: een gewoon volgbod op 1-niveau."],["1♥",f490,"5+ krt. ♥ en 11-15 pt.: een gewoon volgbod op 1-niveau."],["1♠",f491,"5+ krt. ♠ en 11-15 pt.: een gewoon volgbod op 1-niveau."]],null],
"(1♦)":[f166,[["dbl",f492,"11-15 pt. en minstens 3 kaarten in elke andere kleur: informatiedoublet."],["dbl",f493,"16+ pt. met een eigen kleur: te sterk voor een volgbod, dus eerst doublet."],["1SA",f494,"Raptor: een 4 krt. in een ongeboden hoge kleur met een langere lage kleur."],["2♦",f487,"4+/4+ in ♥ en ♠ met 6-10 pt.: hun kleur bieden."],["2SA",f488,"5/5 in ♥ en ♠ met 8-11 pt."],["2♣",f495,"5+ krt. ♣ en 8-15 pt.: een volgbod op 2-niveau."],["1♥",f496,"5+ krt. ♥ en 11-15 pt.: een gewoon volgbod op 1-niveau."],["1♠",f497,"5+ krt. ♠ en 11-15 pt.: een gewoon volgbod op 1-niveau."]],null],
"(1♥)":[f166,[["dbl",f498,"11-15 pt. en minstens 3 kaarten in elke andere kleur: informatiedoublet."],["dbl",f499,"16+ pt. met een eigen kleur: te sterk voor een volgbod, dus eerst doublet."],["1SA",f500,"Raptor: een 4 krt. in een ongeboden hoge kleur met een langere lage kleur."],["2♥",f501,"5+ krt. ♠ en 5+ krt. in een lage kleur met 6-10 pt.: hun kleur bieden."],["2SA",f502,"5/5 in ♣ en ♦ met 8-11 pt."],["2♣",f503,"5+ krt. ♣ en 8-15 pt.: een volgbod op 2-niveau."],["2♦",f504,"5+ krt. ♦ en 8-15 pt.: een volgbod op 2-niveau."],["1♠",f505,"5+ krt. ♠ en 11-15 pt.: een gewoon volgbod op 1-niveau."]],null],
"(1♠)":[f166,[["dbl",f506,"11-15 pt. en minstens 3 kaarten in elke andere kleur: informatiedoublet."],["dbl",f507,"16+ pt. met een eigen kleur: te sterk voor een volgbod, dus eerst doublet."],["1SA",f508,"Raptor: een 4 krt. in een ongeboden hoge kleur met een langere lage kleur."],["2♠",f509,"5+ krt. ♥ en 5+ krt. in een lage kleur met 8-11 pt.: hun kleur bieden."],["2SA",f502,"5/5 in ♣ en ♦ met 8-11 pt."],["2♣",f510,"5+ krt. ♣ en 8-15 pt.: een volgbod op 2-niveau."],["2♦",f511,"5+ krt. ♦ en 8-15 pt.: een volgbod op 2-niveau."],["2♥",f512,"5+ krt. ♥ en 8-15 pt.: een volgbod op 2-niveau."]],null],
"(1SA sterk)":[f166,[["2♣",f513,"4+/4+ in ♥ en ♠."],["2♦",f514,"6+ krt. in één hoge kleur."],["2♥",f515,"Muiderberg: precies 5 krt. ♥ met minstens 4 krt. ♣ of ♦."],["2♠",f516,"Muiderberg: precies 5 krt. ♠ met minstens 4 krt. ♣ of ♦."],["2SA",f517,"5/5 in ♣ en ♦."],["dbl",f518,"16-18 pt. met een SA-verdeling."],["pas",f519,"11-15 pt. met een SA-verdeling: passen."]],null],
"(2♦ zwak)":[f166,[["dbl",f520,"13-15 pt., kort in hun kleur en steun voor de rest."],["2SA",f521,"16-18 pt. en evenwichtig."],["2♥",f522,"Goede 5+ krt. ♥ en 10-15 pt."],["2♠",f523,"Goede 5+ krt. ♠ en 10-15 pt."],["3♣",f524,"Goede 6+ krt. ♣ en 12-15 pt."],["4♦",f525,"Wereldconventie: sterke 5-5 in ♥ en ♠."]],null],
"(2♥)":[f166,[["dbl",f526,"13-15 pt., kort in hun kleur en steun voor de rest."],["2SA",f521,"16-18 pt. en evenwichtig."],["2♠",f527,"Goede 5+ krt. ♠ en 10-15 pt."],["3♣",f528,"Goede 6+ krt. ♣ en 12-15 pt."],["3♦",f529,"Goede 6+ krt. ♦ en 12-15 pt."],["4♣",f530,"Wereldconventie: sterke 5-5 in ♣ en ♠."],["4♦",f531,"Wereldconventie: sterke 5-5 in ♦ en ♠."],["4♥",f532,"Wereldconventie: sterke 5-5 in ♣ en ♦."]],null],
"(2♠)":[f166,[["dbl",f533,"13-15 pt., kort in hun kleur en steun voor de rest."],["2SA",f521,"16-18 pt. en evenwichtig."],["3♣",f534,"Goede 6+ krt. ♣ en 12-15 pt."],["3♦",f535,"Goede 6+ krt. ♦ en 12-15 pt."],["3♥",f536,"Goede 6+ krt. ♥ en 12-15 pt."],["4♣",f537,"Wereldconventie: sterke 5-5 in ♣ en ♥."],["4♦",f538,"Wereldconventie: sterke 5-5 in ♦ en ♥."],["4♠",f532,"Wereldconventie: sterke 5-5 in ♣ en ♦."]],null],
"(1♣) > dbl":[f539,[["1♦",f541,"0-7 pt. en ♦ is je langste kleur: je moet bieden, maar zonder sprong."],["1♥",f542,"0-7 pt. en ♥ is je langste kleur: je moet bieden, maar zonder sprong."],["1♠",f543,"0-7 pt. en ♠ is je langste kleur: je moet bieden, maar zonder sprong."]],null],
"(1♣) > dbl > 1♦":[f62,[["pas",f253,"Partner heeft hooguit 7 pt. en jij een gewoon doublet: passen."]],null],
"(1♣) > dbl > 1♥":[f62,[["pas",f253,"Partner heeft hooguit 7 pt. en jij een gewoon doublet: passen."]],null],
"(1♣) > dbl > 1♠":[f62,[["pas",f253,"Partner heeft hooguit 7 pt. en jij een gewoon doublet: passen."]],null],
"(1♦) > dbl":[f544,[["2♣",f546,"0-7 pt. en ♣ is je langste kleur: je moet bieden, maar zonder sprong."],["1♥",f547,"0-7 pt. en ♥ is je langste kleur: je moet bieden, maar zonder sprong."],["1♠",f548,"0-7 pt. en ♠ is je langste kleur: je moet bieden, maar zonder sprong."]],null],
"(1♦) > dbl > 2♣":[f62,[["pas",f253,"Partner heeft hooguit 7 pt. en jij een gewoon doublet: passen."]],null],
"(1♦) > dbl > 1♥":[f62,[["pas",f253,"Partner heeft hooguit 7 pt. en jij een gewoon doublet: passen."]],null],
"(1♦) > dbl > 1♠":[f62,[["pas",f253,"Partner heeft hooguit 7 pt. en jij een gewoon doublet: passen."]],null],
"(1♥) > dbl":[f549,[["2♣",f551,"0-7 pt. en ♣ is je langste kleur: je moet bieden, maar zonder sprong."],["2♦",f552,"0-7 pt. en ♦ is je langste kleur: je moet bieden, maar zonder sprong."],["1♠",f553,"0-7 pt. en ♠ is je langste kleur: je moet bieden, maar zonder sprong."]],null],
"(1♥) > dbl > 2♣":[f62,[["pas",f253,"Partner heeft hooguit 7 pt. en jij een gewoon doublet: passen."]],null],
"(1♥) > dbl > 2♦":[f62,[["pas",f253,"Partner heeft hooguit 7 pt. en jij een gewoon doublet: passen."]],null],
"(1♥) > dbl > 1♠":[f62,[["pas",f253,"Partner heeft hooguit 7 pt. en jij een gewoon doublet: passen."]],null],
"(1♠) > dbl":[f554,[["2♣",f556,"0-7 pt. en ♣ is je langste kleur: je moet bieden, maar zonder sprong."],["2♦",f557,"0-7 pt. en ♦ is je langste kleur: je moet bieden, maar zonder sprong."],["2♥",f558,"0-7 pt. en ♥ is je langste kleur: je moet bieden, maar zonder sprong."]],null],
"(1♠) > dbl > 2♣":[f62,[["pas",f253,"Partner heeft hooguit 7 pt. en jij een gewoon doublet: passen."]],null],
"(1♠) > dbl > 2♦":[f62,[["pas",f253,"Partner heeft hooguit 7 pt. en jij een gewoon doublet: passen."]],null],
"(1♠) > dbl > 2♥":[f62,[["pas",f253,"Partner heeft hooguit 7 pt. en jij een gewoon doublet: passen."]],null],
"(1♣) > 1♦":[f559,[["pas",f560,"0-7 pt.: alle antwoorden op een volgbod beginnen bij 8 pt., dus passen."]],null],
"(1♣) > 1♥":[f559,[["pas",f561,"0-7 pt.: alle antwoorden op een volgbod beginnen bij 8 pt., dus passen."]],null],
"(1♣) > 1♠":[f559,[["pas",f562,"0-7 pt.: alle antwoorden op een volgbod beginnen bij 8 pt., dus passen."]],null],
"(1♦) > 1♥":[f559,[["pas",f561,"0-7 pt.: alle antwoorden op een volgbod beginnen bij 8 pt., dus passen."]],null],
"(1♦) > 1♠":[f559,[["pas",f562,"0-7 pt.: alle antwoorden op een volgbod beginnen bij 8 pt., dus passen."]],null],
"(1♥) > 1♠":[f559,[["pas",f562,"0-7 pt.: alle antwoorden op een volgbod beginnen bij 8 pt., dus passen."]],null],
"(1♣) > 1SA > 2♦":[f253,[["pas",f253,"Partner kiest je bekende kleur om te spelen: passen."]],null],
"(1♣) > 1SA > 2♥":[f253,[["pas",f96,"♥ is je hoge kleur: passen."],["2♠",f47,"♥ is niet je kleur, ♠ wel: verbeteren naar 2♠."]],null],
"(1♣) > 1SA > 2♥ > 2♠":[f253,[["pas",f253,"Partner heeft nu zijn hoge kleur laten zien: passen."]],null],
"(1♣) > 1SA":[f559,[["2♦",f563,"Partner heeft 5+ krt. ♦ en jij steun: de bekende kleur bieden is om te spelen."],["2♥",f564,"Je speelt liever in partners hoge kleur, en die ken je nog niet. 2♥: partner past met ♥ of verbetert naar 2♠."]],null],
"(1♦) > 1SA > 2♣":[f253,[["pas",f253,"Partner kiest je bekende kleur om te spelen: passen."]],null],
"(1♦) > 1SA > 2♥":[f253,[["pas",f96,"♥ is je hoge kleur: passen."],["2♠",f47,"♥ is niet je kleur, ♠ wel: verbeteren naar 2♠."]],null],
"(1♦) > 1SA > 2♥ > 2♠":[f253,[["pas",f253,"Partner heeft nu zijn hoge kleur laten zien: passen."]],null],
"(1♦) > 1SA":[f559,[["2♣",f565,"Partner heeft 5+ krt. ♣ en jij steun: de bekende kleur bieden is om te spelen."],["2♥",f566,"Je speelt liever in partners hoge kleur, en die ken je nog niet. 2♥: partner past met ♥ of verbetert naar 2♠."]],null],
"(1♥) > 1SA > 2♠":[f253,[["pas",f253,"Partner kiest je bekende kleur om te spelen: passen."]],null],
"(1♥) > 1SA > 2♣":[f253,[["pas",f567,"♣ is je lage kleur: passen."],["2♦",f568,"♣ is niet je kleur, ♦ wel: verbeteren naar 2♦."]],null],
"(1♥) > 1SA > 2♣ > 2♦":[f253,[["pas",f253,"Partner heeft nu zijn lage kleur laten zien: passen."]],null],
"(1♥) > 1SA":[f559,[["2♠",f569,"Partner heeft 4 krt. ♠ en jij ook: de bekende kleur bieden is om te spelen."],["2♣",f570,"Geen steun in ♠, wel in allebei de lage kleuren. 2♣: partner past met ♣ of verbetert naar 2♦."]],null],
"(1♠) > 1SA > 2♥":[f253,[["pas",f253,"Partner kiest je bekende kleur om te spelen: passen."]],null],
"(1♠) > 1SA > 2♣":[f253,[["pas",f567,"♣ is je lage kleur: passen."],["2♦",f568,"♣ is niet je kleur, ♦ wel: verbeteren naar 2♦."]],null],
"(1♠) > 1SA > 2♣ > 2♦":[f253,[["pas",f253,"Partner heeft nu zijn lage kleur laten zien: passen."]],null],
"(1♠) > 1SA":[f559,[["2♥",f571,"Partner heeft 4 krt. ♥ en jij ook: de bekende kleur bieden is om te spelen."],["2♣",f572,"Geen steun in ♥, wel in allebei de lage kleuren. 2♣: partner past met ♣ of verbetert naar 2♦."]],null],
"(1SA sterk) > 2♣":[f559,[["2♥",f573,"0-11 pt. en meer ♥ dan ♠: je voorkeur geven."],["2♠",f574,"0-11 pt. en meer ♠ dan ♥: je voorkeur geven."],["2♦",f575,"Even lang in ♥ en ♠: met 2♦ vraag je partner naar zijn langste."],["3♥",f576,"8-11 pt. met steun in ♥: uitnodigen."],["3♠",f577,"8-11 pt. met steun in ♠: uitnodigen."]],null],
"(1SA sterk) > 2♣ > 2♦":[f253,[["2♥",f578,"Partner vraagt naar je langste hoge kleur: ♥."],["2♠",f446,"Partner vraagt naar je langste hoge kleur: ♠."]],null],
"(1SA sterk) > 2♣ > 2♥":[f253,[["pas",f253,"Partner kiest ♥ en nodigt niet uit: passen."]],null],
"(1SA sterk) > 2♣ > 2♦ > 2♥":[f253,[["pas",f253,"De langste hoge kleur is gevonden en jij bent zwak: passen."]],null],
"(1SA sterk) > 2♣ > 2♠":[f253,[["pas",f253,"Partner kiest ♠ en nodigt niet uit: passen."]],null],
"(1SA sterk) > 2♣ > 2♦ > 2♠":[f253,[["pas",f253,"De langste hoge kleur is gevonden en jij bent zwak: passen."]],null],
"(1SA sterk) > 2♦":[f559,[["2♥",f579,f580],["2♠",f581,"Steun in ♥ en 8-11 pt.: heeft partner ♥, dan is er kans op de manche. Met ♠ past hij."],["2SA",f582,"12+ pt.: vragen naar kleur en kracht."]],null],
"(1SA sterk) > 2♦ > 2♥":[f253,[["pas",f583,"♥ is je kleur: passen."],["2♠",f584,"♠ is je kleur: verbeteren naar 2♠."]],null],
"(1SA sterk) > 2♦ > 2♥ > 2♠":[f253,[["pas",f253,"Partner heeft ♠ en jij vroeg niet verder: passen."]],null],
"(1SA sterk) > 2♦ > 2♠":[f253,[["pas",f584,"♠ is je kleur: passen."]],null],
"(1SA sterk) > 2♥":[f559,[["pas",f585,"Te zwak om verder te gaan: je speelt 2♥."],["3♥",f586,"3+ krt. ♥ en 6-9 pt.: verhogen."],["2SA",f587,"10+ pt.: vragen naar de lage kleur."],["3♣",f588,"Kort in ♥ en wel steun in de lage kleuren. 3♣: partner past met ♣ of verbetert naar 3♦."]],null],
"(1SA sterk) > 2♥ > 3♣":[f253,[["pas",f589,"♣ is je lage kleur: passen."],["3♦",f590,"♦ is je lage kleur: verbeteren naar 3♦."]],null],
"(1SA sterk) > 2♥ > 3♣ > 3♦":[f253,[["pas",f253,"Partner heeft nu zijn lage kleur laten zien: passen."]],null],
"(1SA sterk) > 2♠":[f559,[["pas",f591,"Te zwak om verder te gaan: je speelt 2♠."],["3♠",f592,"3+ krt. ♠ en 6-9 pt.: verhogen."],["2SA",f593,"10+ pt.: vragen naar de lage kleur."],["3♣",f594,"Kort in ♠ en wel steun in de lage kleuren. 3♣: partner past met ♣ of verbetert naar 3♦."]],null],
"(1SA sterk) > 2♠ > 3♣":[f253,[["pas",f589,"♣ is je lage kleur: passen."],["3♦",f590,"♦ is je lage kleur: verbeteren naar 3♦."]],null],
"(1SA sterk) > 2♠ > 3♣ > 3♦":[f253,[["pas",f253,"Partner heeft nu zijn lage kleur laten zien: passen."]],null],
"(1SA sterk) > 2SA":[f595,[["3♣",f596,"Meer ♣ dan ♦: voorkeur voor ♣."],["3♦",f597,"Meer ♦ dan ♣: voorkeur voor ♦."]],null],
"(1SA sterk) > 2SA > 3♣":[f253,[["pas",f253,"Partner kiest ♣: passen."]],null],
"(1SA sterk) > 2SA > 3♦":[f253,[["pas",f253,"Partner kiest ♦: passen."]],null],
"(2♦ zwak) > dbl":[f598,[["2♥",f600,"0-7 pt. en ♥ kan nog op 2-niveau."],["2♠",f601,"0-7 pt. en ♠ kan nog op 2-niveau."],["2SA",f602,"0-7 pt. met een kleur die niet meer op 2-niveau kan: via 2SA (Lebensohl)."],["3♣",f603,"8-11 pt. met 4+ krt. ♣: direct op 3-niveau."],["3♥",f604,"8-11 pt. met 4+ krt. ♥: direct op 3-niveau."],["3♠",f605,"8-11 pt. met 4+ krt. ♠: direct op 3-niveau."],["3SA",f606,"12+ pt. mét dekking in hun kleur: direct 3SA."],["2SA",f607,"12+ pt. zónder dekking in hun kleur: eerst 2SA, daarna 3SA."]],null],
"(2♦ zwak) > dbl > 2♥":[f62,[["pas",f253,"Partner heeft hooguit 7 pt. en jij een gewoon doublet: passen."]],null],
"(2♦ zwak) > dbl > 2♠":[f62,[["pas",f253,"Partner heeft hooguit 7 pt. en jij een gewoon doublet: passen."]],null],
"(2♦ zwak) > dbl > 3SA":[f253,[["pas",f253,"Partner kiest de manche: passen."]],null],
"(2♦ zwak) > dbl > 2SA":[f253,[["3♣",f253,"Verplicht: met zijn volgende bod vertelt partner welke hand hij heeft."]],null],
"(2♦ zwak) > dbl > 2SA > 3♣":[f598,[["pas",f609,"0-7 pt. en ♣ is je kleur: passen."],["3SA",f607,"12+ pt. zónder dekking in ♦: via 2SA naar 3SA."]],null],
"(2♦ zwak) > dbl > 2SA > 3♣ > 3SA":[f253,[["pas",f253,"Partner kiest de manche: passen."]],null],
"(2♦ zwak) > 2♥":[f559,[["pas",f75,"0-7 pt.: passen."],["2SA",f610,"11-13 pt., evenwichtig en dekking in ♦: 2SA is een uitnodiging."],["3SA",f611,"14-15 pt., evenwichtig en dekking in ♦: 3SA."]],null],
"(2♦ zwak) > 2♥ > 3SA":[f253,[["pas",f253,"Partner kiest de manche: passen."]],null],
"(2♦ zwak) > 2♠":[f559,[["pas",f75,"0-7 pt.: passen."],["2SA",f612,"11-13 pt., evenwichtig en dekking in ♦: 2SA is een uitnodiging."],["3SA",f613,"14-15 pt., evenwichtig en dekking in ♦: 3SA."]],null],
"(2♦ zwak) > 2♠ > 3SA":[f253,[["pas",f253,"Partner kiest de manche: passen."]],null],
"(2♥) > dbl":[f614,[["2♠",f616,"0-7 pt. en ♠ kan nog op 2-niveau."],["2SA",f617,"0-7 pt. met een kleur die niet meer op 2-niveau kan: via 2SA (Lebensohl)."],["3♣",f618,"8-11 pt. met 4+ krt. ♣: direct op 3-niveau."],["3♦",f619,"8-11 pt. met 4+ krt. ♦: direct op 3-niveau."],["3♠",f620,"8-11 pt. met 4+ krt. ♠: direct op 3-niveau."],["3SA",f621,"12+ pt. mét dekking in hun kleur: direct 3SA."],["2SA",f622,"12+ pt. zónder dekking in hun kleur: eerst 2SA, daarna 3SA."]],null],
"(2♥) > dbl > 2♠":[f62,[["pas",f253,"Partner heeft hooguit 7 pt. en jij een gewoon doublet: passen."]],null],
"(2♥) > dbl > 3SA":[f253,[["pas",f253,"Partner kiest de manche: passen."]],null],
"(2♥) > dbl > 2SA":[f253,[["3♣",f253,"Verplicht: met zijn volgende bod vertelt partner welke hand hij heeft."]],null],
"(2♥) > dbl > 2SA > 3♣":[f614,[["pas",f624,"0-7 pt. en ♣ is je kleur: passen."],["3♦",f625,"0-7 pt. en ♦ is je kleur: die bied je om te spelen."],["3SA",f622,"12+ pt. zónder dekking in ♥: via 2SA naar 3SA."]],null],
"(2♥) > dbl > 2SA > 3♣ > 3♦":[f253,[["pas",f253,"Partner is zwak en kiest zijn kleur om te spelen: passen."]],null],
"(2♥) > dbl > 2SA > 3♣ > 3SA":[f253,[["pas",f253,"Partner kiest de manche: passen."]],null],
"(2♥) > 2♠":[f559,[["pas",f75,"0-7 pt.: passen."],["2SA",f626,"11-13 pt., evenwichtig en dekking in ♥: 2SA is een uitnodiging."],["3SA",f627,"14-15 pt., evenwichtig en dekking in ♥: 3SA."]],null],
"(2♥) > 2♠ > 3SA":[f253,[["pas",f253,"Partner kiest de manche: passen."]],null],
"(2♠) > dbl":[f628,[["2SA",f630,"0-7 pt. met een kleur die niet meer op 2-niveau kan: via 2SA (Lebensohl)."],["3♣",f631,"8-11 pt. met 4+ krt. ♣: direct op 3-niveau."],["3♦",f632,"8-11 pt. met 4+ krt. ♦: direct op 3-niveau."],["3♥",f633,"8-11 pt. met 4+ krt. ♥: direct op 3-niveau."],["3SA",f634,"12+ pt. mét dekking in hun kleur: direct 3SA."],["2SA",f635,"12+ pt. zónder dekking in hun kleur: eerst 2SA, daarna 3SA."]],null],
"(2♠) > dbl > 3SA":[f253,[["pas",f253,"Partner kiest de manche: passen."]],null],
"(2♠) > dbl > 2SA":[f253,[["3♣",f253,"Verplicht: met zijn volgende bod vertelt partner welke hand hij heeft."]],null],
"(2♠) > dbl > 2SA > 3♣":[f628,[["pas",f637,"0-7 pt. en ♣ is je kleur: passen."],["3♦",f638,"0-7 pt. en ♦ is je kleur: die bied je om te spelen."],["3♥",f639,"0-7 pt. en ♥ is je kleur: die bied je om te spelen."],["3SA",f635,"12+ pt. zónder dekking in ♠: via 2SA naar 3SA."]],null],
"(2♠) > dbl > 2SA > 3♣ > 3♦":[f253,[["pas",f253,"Partner is zwak en kiest zijn kleur om te spelen: passen."]],null],
"(2♠) > dbl > 2SA > 3♣ > 3♥":[f253,[["pas",f253,"Partner is zwak en kiest zijn kleur om te spelen: passen."]],null],
"(2♠) > dbl > 2SA > 3♣ > 3SA":[f253,[["pas",f253,"Partner kiest de manche: passen."]],null]};
const merk={"1♣": "A6f", "1♦": "GO3", "1♥": "wMb", "1♠": "cKw", "1SA": "QgH", "2♣": "KJg", "2♦": "-8O", "2♥": "zFY", "2♠": "OC3", "2SA": "b8c", "3♣": "Db-", "3♦": "_Es", "3♥": "bc2", "3♠": "Oum", "3SA": "beP", "4♣": "nCW", "4♦": "nkg", "4♥": "3yh", "4♠": "e-V", "5♣": "p6P", "5♦": "oCm", "1SA > 2♣": "yyw", "1SA > 2♦": "axr", "1SA > 2♥": "Z6c", "1SA > 2♠": "l8K", "1SA > 2SA": "TD8", "1SA > 3♣": "5QF", "1SA > 3♦": "UGc", "1SA > 3♥": "UfM", "1SA > 3SA": "2sQ", "1SA > 4SA": "VAX", "1SA > 6SA": "mN_", "1SA > 2♣ > 3♣": "0hx", "1SA > 2♣ > 3♥": "g7O", "1SA > 2♣ > 3♦": "-4z", "1SA > 2♣ > 3♠": "Xg3", "1SA > 2♣ > 2♥": "Ojr", "1SA > 2♣ > 2♠": "tDd", "1SA > 2♣ > 2♦": "VOl", "1SA > 2♣ > 2♦ > pas": "fHd", "1SA > 2♣ > 2♦ > 2♥": "7q5", "1SA > 2♣ > 2♦ > 2♠": "If7", "1SA > 2♣ > 2♦ > 2SA": "mLX", "1SA > 2♣ > 2♦ > 3♥": "Tmq", "1SA > 2♣ > 2♦ > 3♠": "Lvt", "1SA > 2♣ > 2♥ > pas": "RKU", "1SA > 2♣ > 2♥ > 3♥": "Jwr", "1SA > 2♣ > 2♥ > 2♠": "KTt", "1SA > 2♣ > 2♥ > 2SA": "vHQ", "1SA > 2♣ > 2♠ > pas": "YIM", "1SA > 2♣ > 2♠ > 3♠": "X_t", "1SA > 2♣ > 2♠ > 2SA": "A7o", "1SA > 2♣ > 2♦ > 2SA > pas": "cPj", "1SA > 2♣ > 2♦ > 2SA > 3SA": "0U6", "1SA > 2♣ > 2♥ > 2SA > pas": "cPj", "1SA > 2♣ > 2♥ > 2SA > 3SA": "0U6", "1SA > 2♣ > 2♠ > 2SA > pas": "cPj", "1SA > 2♣ > 2♠ > 2SA > 3SA": "0U6", "1SA > 2♣ > 2♥ > 2♠ > pas": "UYj", "1SA > 2♣ > 2♥ > 2♠ > 4♠": "A1Z", "1SA > 2♣ > 2♥ > 2♠ > 2SA": "hij", "1SA > 2♣ > 2♥ > 2♠ > 3SA": "L1L", "1SA > 2♦ > 3♥": "R2e", "1SA > 2♦ > 2♥": "H9K", "1SA > 2♦ > 2♥ > pas": "7dH", "1SA > 2♦ > 2♥ > 2SA": "V70", "1SA > 2♦ > 2♥ > 3SA": "II0", "1SA > 2♦ > 2♥ > 3♥": "Kgh", "1SA > 2♦ > 2♥ > 4♥": "s2k", "1SA > 2♥ > 3♠": "0p9", "1SA > 2♥ > 2♠": "H9K", "1SA > 2♥ > 2♠ > pas": "Vd5", "1SA > 2♥ > 2♠ > 2SA": "_nn", "1SA > 2♥ > 2♠ > 3SA": "B23", "1SA > 2♥ > 2♠ > 3♠": "fic", "1SA > 2♥ > 2♠ > 4♠": "51D", "1SA > 2♠ > 2SA": "3FJ", "1SA > 2♠ > 3♣": "NeX", "1SA > 2SA > 3♣": "gP8", "1SA > 2SA > 3♦": "3Ng", "1SA > 3♣ > 3♥": "iK3", "1SA > 3♣ > 3♠": "laZ", "1SA > 3♣ > 3♦": "R_Z", "1SA > 3♣ > 3SA": "VOl", "1SA > 3♣ > 3♦ > 3♥": "618", "1SA > 3♣ > 3♦ > 3♠": "yht", "1SA > 3♣ > 3♦ > 4♦": "DJR", "1SA > 3♣ > 3♦ > 3SA": "QwG", "2SA > 3♣ > 3♥": "XXx", "2SA > 3♣ > 3♠": "kyC", "2SA > 3♣ > 3♦": "JJ0", "2SA > 3♣ > 3SA": "QTp", "2SA > 3♣ > 3♦ > 3♥": "1JQ", "2SA > 3♣ > 3♦ > 3♠": "uNa", "2SA > 3♣ > 3♦ > 4♦": "Q3P", "2SA > 3♣ > 3♦ > 3SA": "aP9", "2SA > pas": "vuJ", "2SA > 3♣": "vey", "2SA > 3♦": "4rU", "2SA > 3♥": "sOA", "2SA > 3♠": "SjC", "2SA > 3SA": "V1I", "2SA > 4♣": "GCj", "2SA > 4♦": "HZK", "2SA > 4♥": "mGz", "2SA > 3♠ > 4♣ > pas": "-yN", "2SA > 3♠ > 4♣ > 4♥": "Sfv", "2SA > 3♠ > 4♣ > 4♦": "oHt", "2SA > 3♦ > 4♥": "kgq", "2SA > 3♦ > 3♥": "fIl", "1♣ > 1♥": "ApI", "1♣ > 1♠": "olk", "1♣ > 2♥": "HWn", "1♣ > 2♠": "JoB", "1♣ > 1♦": "57A", "1♣ > 2♦": "WxF", "1♣ > 1SA": "r7O", "1♣ > 2♣": "5dS", "1♣ > 3♣": "K5-", "1♣ > 2SA": "_hx", "1♣ > 3SA": "pIH", "1♦ > 1♥": "Ufb", "1♦ > 1♠": "qwp", "1♦ > 2♥": "HWn", "1♦ > 2♠": "JoB", "1♦ > 2♣": "Of_", "1♦ > 3♣": "9N6", "1♦ > 1SA": "KhS", "1♦ > 2♦": "T8S", "1♦ > 3♦": "Rkf", "1♦ > 2SA": "_hx", "1♦ > 3SA": "pIH", "1♣ > 2♣ > 2SA": "nsz", "1♣ > 2♣ > 2♦": "_WR", "1♣ > 2♣ > 2♥": "xRF", "1♣ > 2♣ > 2♠": "iIv", "1♣ > 2♣ > 3♦": "Qn0", "1♣ > 2♣ > 3♥": "Axz", "1♣ > 2♣ > 3♠": "f5b", "1♦ > 2♦ > 2SA": "nsz", "1♦ > 2♦ > 2♥": "LJD", "1♦ > 2♦ > 2♠": "Alq", "1♦ > 2♦ > 3♥": "Axz", "1♦ > 2♦ > 3♠": "f5b", "1♥ > 2♥": "9PO", "1♥ > 3♥": "RZW", "1♥ > 4♥": "O0u", "1♥ > 2♣": "ksG", "1♥ > 2♦": "ksG", "1♥ > 2SA": "H2h", "1♥ > 3SA": "Jz-", "1♥ > 3♣": "p4o", "1♥ > 3♦": "AQz", "1♥ > 1♠": "KGW", "1♥ > 2♠": "KHk", "1♥ > 1SA": "h_a", "1♠ > 2♠": "fLv", "1♠ > 3♠": "NNk", "1♠ > 4♠": "gxl", "1♠ > 2♣": "dlX", "1♠ > 2♦": "dlX", "1♠ > 2SA": "H2h", "1♠ > 3SA": "Jz-", "1♠ > 3♣": "p4o", "1♠ > 3♦": "AQz", "1♠ > 2♥": "FuO", "1♠ > 1SA": "h_a", "1♥ > 2♥ > pas": "pYI", "1♥ > 2♥ > 3♥": "8va", "1♥ > 2♥ > 2SA": "XXM", "1♥ > 2♥ > 3♣": "7Yt", "1♥ > 2♥ > 3♦": "Ucr", "1♥ > 2♥ > 2♠": "lss", "1♥ > 2♥ > 4♥": "p0N", "1♥ > 2♥ > 2SA > 3♥": "mZx", "1♥ > 2♥ > 2SA > 4♥": "EPy", "1♥ > 2♥ > 3♣ > 4♥": "GiW", "1♥ > 2♥ > 3♣ > 3♥": "mZ-", "1♥ > 2♥ > 3♦ > 4♥": "eNS", "1♥ > 2♥ > 3♦ > 3♥": "nF3", "1♥ > 2♥ > 2♠ > 4♥": "suy", "1♥ > 2♥ > 2♠ > 3♥": "psc", "1♠ > 2♠ > pas": "lZC", "1♠ > 2♠ > 3♠": "8va", "1♠ > 2♠ > 2SA": "XXM", "1♠ > 2♠ > 3♣": "7Yt", "1♠ > 2♠ > 3♦": "Ucr", "1♠ > 2♠ > 3♥": "Uig", "1♠ > 2♠ > 4♠": "p0N", "1♠ > 2♠ > 2SA > 3♠": "mZx", "1♠ > 2♠ > 2SA > 4♠": "EPy", "1♠ > 2♠ > 3♣ > 4♠": "GiW", "1♠ > 2♠ > 3♣ > 3♠": "mZ-", "1♠ > 2♠ > 3♦ > 4♠": "eNS", "1♠ > 2♠ > 3♦ > 3♠": "nF3", "1♠ > 2♠ > 3♥ > 4♠": "8BM", "1♠ > 2♠ > 3♥ > 3♠": "24D", "1♣ > 1♥ > 1SA > 2♥": "j-N", "1♣ > 1♥ > 1SA > 2♣": "TPz", "1♣ > 1♥ > 1SA > 2♦": "xkY", "1♣ > 1♥ > 1SA > pas": "nGu", "1♣ > 1♥ > 1SA > 2♣ > 2♦ > 2♥": "kR3", "1♣ > 1♥ > 1SA > 2♣ > 2♦ > 2SA": "pkE", "1♣ > 1♥ > 1SA > 2♣ > 2♦ > 3♣": "Uhw", "1♣ > 1♥ > 1SA > 2♣ > 2♦ > 3♦": "Rqe", "1♣ > 1♥ > 1SA > 2♦ > 2♥": "keR", "1♣ > 1♥ > 1SA > 2♦ > 2SA": "OuR", "1♣ > 1♥ > 1SA > 2♦ > 2SA > 3♥": "tof", "1♣ > 1♥ > 1SA > 2♦ > 2SA > 3SA": "xyc", "1♣ > 1♥ > 1SA > 2♦ > 2SA > 3♣": "_lS", "1♣ > 1♥ > 1SA > 2♦ > 2SA > 3♦": "tKG", "1♣ > 1♥ > 2SA > 3♣ > 3♥": "bDi", "1♣ > 1♥ > 2SA > 3♣ > 3♦": "dU-", "1♣ > 1♠ > 1SA > 2♠": "jeI", "1♣ > 1♠ > 1SA > 2♣": "539", "1♣ > 1♠ > 1SA > 2♦": "MbW", "1♣ > 1♠ > 1SA > pas": "mCX", "1♣ > 1♠ > 1SA > 2♣ > 2♦ > 2♠": "crj", "1♣ > 1♠ > 1SA > 2♣ > 2♦ > 2SA": "ZD7", "1♣ > 1♠ > 1SA > 2♣ > 2♦ > 3♣": "ZN-", "1♣ > 1♠ > 1SA > 2♣ > 2♦ > 3♦": "VEv", "1♣ > 1♠ > 1SA > 2♦ > 2♠": "0KR", "1♣ > 1♠ > 1SA > 2♦ > 2SA": "sgS", "1♣ > 1♠ > 1SA > 2♦ > 2SA > 3♠": "u9T", "1♣ > 1♠ > 1SA > 2♦ > 2SA > 3SA": "tRd", "1♣ > 1♠ > 1SA > 2♦ > 2SA > 3♣": "Ric", "1♣ > 1♠ > 1SA > 2♦ > 2SA > 3♦": "C_d", "1♣ > 1♠ > 2SA > 3♣ > 3♠": "yjc", "1♣ > 1♠ > 2SA > 3♣ > 3♥": "f1h", "1♣ > 1♠ > 2SA > 3♣ > 3♦": "OqG", "1♦ > 1♥ > 1SA > 2♥": "j-N", "1♦ > 1♥ > 1SA > 2♣": "TPz", "1♦ > 1♥ > 1SA > 2♦": "xkY", "1♦ > 1♥ > 1SA > pas": "nGu", "1♦ > 1♥ > 1SA > 2♣ > 2♦ > 2♥": "kR3", "1♦ > 1♥ > 1SA > 2♣ > 2♦ > 2SA": "pkE", "1♦ > 1♥ > 1SA > 2♣ > 2♦ > 3♣": "Uhw", "1♦ > 1♥ > 1SA > 2♣ > 2♦ > 3♦": "Rqe", "1♦ > 1♥ > 1SA > 2♦ > 2♥": "keR", "1♦ > 1♥ > 1SA > 2♦ > 2SA": "OuR", "1♦ > 1♥ > 1SA > 2♦ > 2SA > 3♥": "tof", "1♦ > 1♥ > 1SA > 2♦ > 2SA > 3SA": "xyc", "1♦ > 1♥ > 1SA > 2♦ > 2SA > 3♣": "_lS", "1♦ > 1♥ > 1SA > 2♦ > 2SA > 3♦": "tKG", "1♦ > 1♥ > 2SA > 3♣ > 3♥": "bDi", "1♦ > 1♥ > 2SA > 3♣ > 3♦": "dU-", "1♦ > 1♠ > 1SA > 2♠": "jeI", "1♦ > 1♠ > 1SA > 2♣": "539", "1♦ > 1♠ > 1SA > 2♦": "MbW", "1♦ > 1♠ > 1SA > pas": "mCX", "1♦ > 1♠ > 1SA > 2♣ > 2♦ > 2♠": "crj", "1♦ > 1♠ > 1SA > 2♣ > 2♦ > 2SA": "ZD7", "1♦ > 1♠ > 1SA > 2♣ > 2♦ > 3♣": "ZN-", "1♦ > 1♠ > 1SA > 2♣ > 2♦ > 3♦": "VEv", "1♦ > 1♠ > 1SA > 2♦ > 2♠": "0KR", "1♦ > 1♠ > 1SA > 2♦ > 2SA": "sgS", "1♦ > 1♠ > 1SA > 2♦ > 2SA > 3♠": "u9T", "1♦ > 1♠ > 1SA > 2♦ > 2SA > 3SA": "tRd", "1♦ > 1♠ > 1SA > 2♦ > 2SA > 3♣": "Ric", "1♦ > 1♠ > 1SA > 2♦ > 2SA > 3♦": "C_d", "1♦ > 1♠ > 2SA > 3♣ > 3♠": "yjc", "1♦ > 1♠ > 2SA > 3♣ > 3♥": "f1h", "1♦ > 1♠ > 2SA > 3♣ > 3♦": "OqG", "2♣ > 2SA": "766", "2♣ > 2♥": "8zu", "2♣ > 2♠": "np9", "2♣ > 2♦": "2sm", "2♣ > 3♣": "xYp", "2♣ > 3♦": "0A3", "2♣ > 2SA > 3♣": "SHz", "2♣ > 2SA > 3♦": "e8X", "2♣ > 2SA > 3♥": "Q1R", "2♣ > 2SA > 3♠": "t7S", "2♣ > 2SA > 3SA": "yl-", "2♦ > 2♥": "npw", "2♦ > 2♠": "z-S", "2♦ > 2SA": "xwp", "2♦ > 2♥ > pas": "_AV", "2♦ > 2♥ > 2♠": "vll", "2♦ > 2♠ > pas": "vll", "2♦ > 2♠ > 3♥": "obj", "2♦ > 2♠ > 4♥": "Mo-", "2♦ > 2SA > 3♣": "tOR", "2♦ > 2SA > 3♦": "To5", "2♦ > 2SA > 3♥": "HUG", "2♦ > 2SA > 3♠": "cb0", "2♥ > 2SA": "iJZ", "2♥ > 3♣": "5C4", "2♥ > 3♦": "RDB", "2♥ > 2♠": "FTx", "2♥ > pas": "Gm5", "2♥ > 2SA > 3♣": "-HK", "2♥ > 2SA > 3♦": "Hpm", "2♥ > 2SA > 3♥": "7Ln", "2♥ > 2SA > 3♠": "9Fm", "2♥ > 2SA > 3SA": "5b-", "2♠ > 2SA": "2AY", "2♠ > 3♣": "X4Q", "2♠ > 3♦": "auN", "2♠ > 3♥": "cnZ", "2♠ > pas": "0Xj", "2♠ > 2SA > 3♣": "gI5", "2♠ > 2SA > 3♦": "k-S", "2♠ > 2SA > 3♠": "nIZ", "2♠ > 2SA > 3♥": "DFi", "2♠ > 2SA > 3SA": "u0k", "1SA > 3♦ > 3♥": "w6h", "1SA > 3♦ > 3♥ > 3SA": "Xg5", "1SA > 3♦ > 3♥ > 4♣": "FVi", "1SA > 3♦ > 3♥ > 4♦": "FjY", "1SA > 3♥ > 3♠": "w6h", "1SA > 3♥ > 3♠ > 3SA": "l_t", "1SA > 3♥ > 3♠ > 4♣": "9ll", "1SA > 3♥ > 3♠ > 4♦": "Zrl", "1SA > 3♥ > 3♠ > 4♥": "CUE", "1SA > 4SA > pas": "w84", "1SA > 4SA > 6SA": "zgf", "1♥ > 1♠ > 2♠": "Kv9", "1♥ > 1♠ > 2♥": "JFH", "1♥ > 1♠ > 3♥": "yjy", "1♥ > 1♠ > 2♣": "y7J", "1♥ > 1♠ > 2♦": "y7J", "1♥ > 1♠ > 1SA": "pvI", "1♥ > 1♠ > 3♠": "qal", "1♥ > 1♠ > 4♠": "ghA", "1♥ > 1♠ > 3♣": "xNA", "1♥ > 1♠ > 3♦": "xNA", "1♣ > 1♥ > 2♥": "mis", "1♣ > 1♥ > 3♥": "uRU", "1♣ > 1♥ > 4♥": "1aq", "1♣ > 1♥ > 1SA": "PiI", "1♣ > 1♥ > 2SA": "CRb", "1♣ > 1♥ > 2♣": "SqQ", "1♣ > 1♥ > 3♣": "vDs", "1♣ > 1♥ > 3SA": "C3e", "1♣ > 1♥ > 1♠": "v8V", "1♣ > 1♥ > 2♠": "EeL", "1♣ > 1♥ > 2♦": "66J", "1♣ > 1♠ > 2♠": "BJc", "1♣ > 1♠ > 3♠": "qal", "1♣ > 1♠ > 4♠": "ghA", "1♣ > 1♠ > 1SA": "PiI", "1♣ > 1♠ > 2SA": "CRb", "1♣ > 1♠ > 2♣": "SqQ", "1♣ > 1♠ > 3♣": "vDs", "1♣ > 1♠ > 3SA": "C3e", "1♣ > 1♠ > 2♦": "66J", "1♣ > 1♠ > 2♥": "66J", "1♦ > 1♥ > 2♥": "mis", "1♦ > 1♥ > 3♥": "uRU", "1♦ > 1♥ > 4♥": "1aq", "1♦ > 1♥ > 1SA": "PiI", "1♦ > 1♥ > 2SA": "CRb", "1♦ > 1♥ > 2♦": "oSM", "1♦ > 1♥ > 3♦": "7mK", "1♦ > 1♥ > 3SA": "lSI", "1♦ > 1♥ > 1♠": "v8V", "1♦ > 1♥ > 2♠": "EeL", "1♦ > 1♥ > 2♣": "zIJ", "1♦ > 1♠ > 2♠": "BJc", "1♦ > 1♠ > 3♠": "qal", "1♦ > 1♠ > 4♠": "ghA", "1♦ > 1♠ > 1SA": "PiI", "1♦ > 1♠ > 2SA": "CRb", "1♦ > 1♠ > 2♦": "oSM", "1♦ > 1♠ > 3♦": "7mK", "1♦ > 1♠ > 3SA": "lSI", "1♦ > 1♠ > 2♣": "zIJ", "1♦ > 1♠ > 2♥": "66J", "1♣ > 1♦ > 1♥": "qSa", "1♣ > 1♦ > 1♠": "Zv8", "1♣ > 1♦ > 1SA": "1cK", "1♣ > 1♦ > 2♣": "wRv", "1♣ > 1♦ > 3♣": "vDs", "1♣ > 1♦ > 3SA": "C3e", "1♦ > 2♣ > 2♦": "oSM", "1♦ > 2♣ > 2♥": "66J", "1♦ > 2♣ > 2♠": "66J", "1♦ > 2♣ > 2SA": "RJu", "1♦ > 2♣ > 3♦": "7mK", "1♦ > 2♣ > 3SA": "lSI", "2♣ > 2♦ > 2♥": "1GS", "2♣ > 2♦ > 2♠": "wJ2", "1♣ > 1♥ > 2♥ > pas": "NhL", "1♣ > 1♥ > 2♥ > 3♥": "vXl", "1♣ > 1♥ > 2♥ > 4♥": "hsn", "1♣ > 1♥ > 2♥ > 3♥ > pas": "D5k", "1♣ > 1♥ > 2♥ > 3♥ > 4♥": "7q4", "1♣ > 1♠ > 2♠ > pas": "NhL", "1♣ > 1♠ > 2♠ > 3♠": "vXl", "1♣ > 1♠ > 2♠ > 4♠": "hsn", "1♣ > 1♠ > 2♠ > 3♠ > pas": "D5k", "1♣ > 1♠ > 2♠ > 3♠ > 4♠": "7q4", "1♦ > 1♥ > 2♥ > pas": "NhL", "1♦ > 1♥ > 2♥ > 3♥": "vXl", "1♦ > 1♥ > 2♥ > 4♥": "hsn", "1♦ > 1♥ > 2♥ > 3♥ > pas": "D5k", "1♦ > 1♥ > 2♥ > 3♥ > 4♥": "7q4", "1♦ > 1♠ > 2♠ > pas": "NhL", "1♦ > 1♠ > 2♠ > 3♠": "vXl", "1♦ > 1♠ > 2♠ > 4♠": "hsn", "1♦ > 1♠ > 2♠ > 3♠ > pas": "D5k", "1♦ > 1♠ > 2♠ > 3♠ > 4♠": "7q4", "2SA > 3♠ > 4♣ > 4SA > 5♣": "fod", "2SA > 3♠ > 4♣ > 4SA > 5♦": "Utw", "2SA > 3♠ > 4♣ > 4SA > 5♥": "Ufi", "2SA > 3♠ > 4♣ > 4SA > 5♠": "lK8", "1♣ > 1♥ > 1SA > 2♣ > 2♦": "hZE", "1♣ > 1♠ > 1SA > 2♣ > 2♦": "hZE", "1♦ > 1♥ > 1SA > 2♣ > 2♦": "hZE", "1♦ > 1♠ > 1SA > 2♣ > 2♦": "hZE", "1♣ > 1♥ > 1♠ > 2♥": "j-N", "1♣ > 1♥ > 1♠ > 2♣": "TPz", "1♣ > 1♥ > 1♠ > 2♦": "xkY", "1♣ > 1♥ > 1♠ > 2♣ > 2♦": "hZE", "1♣ > 1♥ > 1♠ > 2♦ > 2♥": "keR", "1♣ > 1♥ > 1♠ > 2♦ > 2SA": "OuR", "1♣ > 1♥ > 1♠ > 2♦ > 2SA > 3♥": "tof", "1♣ > 1♥ > 1♠ > 2♦ > 2SA > 3SA": "xyc", "1♣ > 1♥ > 1♠ > 2♦ > 2SA > 3♣": "_lS", "1♣ > 1♥ > 1♠ > 2♦ > 2SA > 3♦": "tKG", "1♣ > 1♥ > 1♠ > 2♣ > 2♦ > 2♥": "kR3", "1♣ > 1♥ > 1♠ > 2♣ > 2♦ > 2SA": "pkE", "1♣ > 1♥ > 1♠ > 2♣ > 2♦ > 3♣": "Uhw", "1♣ > 1♥ > 1♠ > 2♣ > 2♦ > 3♦": "Rqe", "1♦ > 1♥ > 1♠ > 2♥": "j-N", "1♦ > 1♥ > 1♠ > 2♣": "TPz", "1♦ > 1♥ > 1♠ > 2♦": "xkY", "1♦ > 1♥ > 1♠ > 2♣ > 2♦": "hZE", "1♦ > 1♥ > 1♠ > 2♦ > 2♥": "keR", "1♦ > 1♥ > 1♠ > 2♦ > 2SA": "OuR", "1♦ > 1♥ > 1♠ > 2♦ > 2SA > 3♥": "tof", "1♦ > 1♥ > 1♠ > 2♦ > 2SA > 3SA": "xyc", "1♦ > 1♥ > 1♠ > 2♦ > 2SA > 3♣": "_lS", "1♦ > 1♥ > 1♠ > 2♦ > 2SA > 3♦": "tKG", "1♦ > 1♥ > 1♠ > 2♣ > 2♦ > 2♥": "kR3", "1♦ > 1♥ > 1♠ > 2♣ > 2♦ > 2SA": "pkE", "1♦ > 1♥ > 1♠ > 2♣ > 2♦ > 3♣": "Uhw", "1♦ > 1♥ > 1♠ > 2♣ > 2♦ > 3♦": "Rqe", "1SA > 2♣ > 3♣ > 3SA": "Emd", "1SA > 2♣ > 3♣ > 4♥": "Zlk", "1SA > 2♣ > 3♥ > 3SA": "Emd", "1SA > 2♣ > 3♥ > 4♥": "Zlk", "1SA > 2♣ > 3♦ > 3SA": "U6q", "1SA > 2♣ > 3♦ > 4♠": "GAx", "1SA > 2♣ > 3♠ > 3SA": "U6q", "1SA > 2♣ > 3♠ > 4♠": "GAx", "2SA > 3♥ > 4♠": "yh-", "2SA > 3♥ > 3♠": "fIl", "2SA > 3♠ > 4♣": "I3l", "2♣ > 2♥ > pas": "Ny3", "2♣ > 2♠ > pas": "Ny3", "(1♣) > dbl": "grq", "(1♣) > 1SA": "uY6", "(1♣) > 2♣": "yJc", "(1♣) > 2SA": "Q7J", "(1♣) > 1♦": "l8h", "(1♣) > 1♥": "3an", "(1♣) > 1♠": "_sH", "(1♦) > dbl": "grq", "(1♦) > 1SA": "_Yb", "(1♦) > 2♦": "yJc", "(1♦) > 2SA": "Q7J", "(1♦) > 2♣": "qsg", "(1♦) > 1♥": "3an", "(1♦) > 1♠": "_sH", "(1♥) > dbl": "grq", "(1♥) > 1SA": "9pt", "(1♥) > 2♥": "y5y", "(1♥) > 2SA": "lBY", "(1♥) > 2♣": "qsg", "(1♥) > 2♦": "u1W", "(1♥) > 1♠": "_sH", "(1♠) > dbl": "grq", "(1♠) > 1SA": "LEJ", "(1♠) > 2♠": "YeQ", "(1♠) > 2SA": "lBY", "(1♠) > 2♣": "qsg", "(1♠) > 2♦": "u1W", "(1♠) > 2♥": "siA", "(1SA sterk) > 2♣": "87V", "(1SA sterk) > 2♦": "vCb", "(1SA sterk) > 2♥": "HGo", "(1SA sterk) > 2♠": "XHZ", "(1SA sterk) > 2SA": "AHG", "(1SA sterk) > dbl": "iDm", "(1SA sterk) > pas": "zEU", "(2♦ zwak) > dbl": "-ox", "(2♦ zwak) > 2SA": "n_Y", "(2♦ zwak) > 2♥": "tCV", "(2♦ zwak) > 2♠": "kCY", "(2♦ zwak) > 3♣": "VL9", "(2♦ zwak) > 4♦": "YTN", "(2♥) > dbl": "-ox", "(2♥) > 2SA": "n_Y", "(2♥) > 2♠": "kCY", "(2♥) > 3♣": "VL9", "(2♥) > 3♦": "a2W", "(2♥) > 4♣": "9tC", "(2♥) > 4♦": "sug", "(2♥) > 4♥": "f6m", "(2♠) > dbl": "-ox", "(2♠) > 2SA": "n_Y", "(2♠) > 3♣": "VL9", "(2♠) > 3♦": "a2W", "(2♠) > 3♥": "td_", "(2♠) > 4♣": "XBU", "(2♠) > 4♦": "DE_", "(2♠) > 4♠": "f6m", "(1♣) > dbl > 1♦": "BPz", "(1♣) > dbl > 1♥": "BPz", "(1♣) > dbl > 1♠": "BPz", "(1♦) > dbl > 2♣": "BPz", "(1♦) > dbl > 1♥": "BPz", "(1♦) > dbl > 1♠": "BPz", "(1♥) > dbl > 2♣": "BPz", "(1♥) > dbl > 2♦": "BPz", "(1♥) > dbl > 1♠": "BPz", "(1♠) > dbl > 2♣": "BPz", "(1♠) > dbl > 2♦": "BPz", "(1♠) > dbl > 2♥": "BPz", "(1♣) > 1SA > 2♦": "Bax", "(1♣) > 1SA > 2♥": "KYY", "(1♦) > 1SA > 2♣": "Bax", "(1♦) > 1SA > 2♥": "KYY", "(1♥) > 1SA > 2♠": "Bax", "(1♥) > 1SA > 2♣": "KYY", "(1♠) > 1SA > 2♥": "Bax", "(1♠) > 1SA > 2♣": "KYY", "(1SA sterk) > 2♣ > 2♥": "xMZ", "(1SA sterk) > 2♣ > 2♠": "N4c", "(1SA sterk) > 2♣ > 2♦": "egk", "(1SA sterk) > 2♣ > 3♥": "kv8", "(1SA sterk) > 2♣ > 3♠": "zrq", "(1SA sterk) > 2♦ > 2♥": "L8d", "(1SA sterk) > 2♦ > 2♠": "lOX", "(1SA sterk) > 2♦ > 2SA": "Dqo", "(1SA sterk) > 2♥ > pas": "swF", "(1SA sterk) > 2♥ > 3♥": "n49", "(1SA sterk) > 2♥ > 2SA": "dsx", "(1SA sterk) > 2♥ > 3♣": "EWR", "(1SA sterk) > 2♠ > pas": "Ptu", "(1SA sterk) > 2♠ > 3♠": "_Ce", "(1SA sterk) > 2♠ > 2SA": "dsx", "(1SA sterk) > 2♠ > 3♣": "7xn", "(1SA sterk) > 2SA > 3♣": "Uxb", "(1SA sterk) > 2SA > 3♦": "VFi", "(2♦ zwak) > dbl > 2♥": "TZ8", "(2♦ zwak) > dbl > 2♠": "6hX", "(2♦ zwak) > dbl > 2SA": "n-e", "(2♦ zwak) > dbl > 3♣": "vOf", "(2♦ zwak) > dbl > 3♥": "9Fs", "(2♦ zwak) > dbl > 3♠": "Bkq", "(2♦ zwak) > dbl > 3SA": "kba", "(2♦ zwak) > dbl > 2SA > 3♣": "JC-", "(2♦ zwak) > dbl > 2SA > 3♣ > pas": "-yN", "(2♦ zwak) > dbl > 2SA > 3♣ > 3SA": "Xrk", "(2♦ zwak) > 2♥ > pas": "iHf", "(2♦ zwak) > 2♥ > 2SA": "lO0", "(2♦ zwak) > 2♥ > 3SA": "4PX", "(2♦ zwak) > 2♠ > pas": "iHf", "(2♦ zwak) > 2♠ > 2SA": "lO0", "(2♦ zwak) > 2♠ > 3SA": "4PX", "(2♥) > dbl > 2♠": "6hX", "(2♥) > dbl > 2SA": "n-e", "(2♥) > dbl > 3♣": "vOf", "(2♥) > dbl > 3♦": "DMj", "(2♥) > dbl > 3♠": "Bkq", "(2♥) > dbl > 3SA": "V3C", "(2♥) > dbl > 2SA > 3♣": "JC-", "(2♥) > dbl > 2SA > 3♣ > pas": "-yN", "(2♥) > dbl > 2SA > 3♣ > 3♦": "BPz", "(2♥) > dbl > 2SA > 3♣ > 3SA": "VHM", "(2♥) > 2♠ > pas": "iHf", "(2♥) > 2♠ > 2SA": "lO0", "(2♥) > 2♠ > 3SA": "4PX", "(2♠) > dbl > 2SA": "n-e", "(2♠) > dbl > 3♣": "vOf", "(2♠) > dbl > 3♦": "DMj", "(2♠) > dbl > 3♥": "9Fs", "(2♠) > dbl > 3SA": "2Kv", "(2♠) > dbl > 2SA > 3♣": "JC-", "(2♠) > dbl > 2SA > 3♣ > pas": "-yN", "(2♠) > dbl > 2SA > 3♣ > 3♦": "BPz", "(2♠) > dbl > 2SA > 3♣ > 3♥": "BPz", "(2♠) > dbl > 2SA > 3♣ > 3SA": "noM", "3SA > 4♣": "fry", "1♣ > 2♣ > 3♣": "SoS", "1♦ > 2♦ > 3♣": "g9i", "1♦ > 2♦ > 3♦": "SoS", "1♣ > 1♥ > 2SA > 3♣": "3Pz", "1♣ > 1♠ > 2SA > 3♣": "Hgj", "1♦ > 1♥ > 2SA > 3♣": "3Pz", "1♦ > 1♠ > 2SA > 3♣": "Hgj", "1♠ > 3♥": "GpS", "1♠ > 2♥ > 2SA": "czm", "1♠ > 2♥ > 3SA": "F4G", "1SA > 2♠ > 2SA > 3♣": "GEe", "1SA > 2♠ > 2SA > 3SA": "7qy", "1SA > 2SA > 3♣ > 3♦": "Ko-", "1SA > 2SA > 3♣ > 3SA": "oVp", "2SA > 3♠ > 4♣ > 4SA": "AxH", "2♣ > 2♦ > 2SA": "nL0", "2♣ > 2♦ > 3♣": "Z3B", "2♣ > 2♦ > 3♦": "g44", "2♣ > 2♦ > 3♥": "Ran", "2♣ > 2♦ > 3♠": "vAW", "2♣ > 2♦ > 4♣": "v43", "2♣ > 2♦ > 4♦": "_FA", "2♣ > 2♦ > 4♥": "Z2n", "2♣ > 2♦ > 4♠": "5X7", "2♣ > 2♥ > 2SA": "nL0", "2♣ > 2♥ > 3♣": "Z3B", "2♣ > 2♥ > 3♦": "g44", "2♣ > 2♥ > 3♥": "Ran", "2♣ > 2♥ > 3♠": "vAW", "2♣ > 2♥ > 4♣": "v43", "2♣ > 2♥ > 4♦": "_FA", "2♣ > 2♥ > 4♥": "Z2n", "2♣ > 2♥ > 4♠": "5X7", "2♣ > 2♠ > 2SA": "nL0", "2♣ > 2♠ > 3♣": "Z3B", "2♣ > 2♠ > 3♦": "g44", "2♣ > 2♠ > 3♥": "Ran", "2♣ > 2♠ > 3♠": "vAW", "2♣ > 2♠ > 4♣": "v43", "2♣ > 2♠ > 4♦": "_FA", "2♣ > 2♠ > 4♥": "Z2n", "2♣ > 2♠ > 4♠": "5X7", "2♦ > 2♥ > 2SA": "8Mq", "2♦ > 2♥ > 3♣": "0Br", "2♦ > 2♥ > 3♦": "vg7", "2♦ > 2♥ > 3♥": "IIu", "2♦ > 2♥ > 3♠": "PaL", "2♦ > 2♥ > 3SA": "zyV", "2♦ > 2♥ > 4♣": "LA_", "2♦ > 2♥ > 4♦": "It2", "2♦ > 2SA > 3SA": "q3V", "2♦ > 2SA > 4♣": "0Br", "2♦ > 2SA > 4♦": "vg7", "2♦ > 2SA > 4♥": "9dW", "2♦ > 2SA > 4♠": "F-z", "2♥ > 3♥": "pQ0", "2♥ > 3♠": "U7i", "2♥ > 4♥": "Niu", "2♠ > 3♠": "VMm", "2♠ > 4♥": "grf", "2♠ > 4♠": "7xh", "1SA > 2♣ > 3♣ > 3♥": "beD", "1SA > 2♣ > 3♦ > 3♠": "sxK", "1SA > 2♣ > 3♥ > pas": "beD", "1SA > 2♣ > 3♠ > pas": "sxK", "2SA > 3♠ > 4♣ > 4♥ > 4SA": "iPZ", "2SA > 3♠ > 4♣ > 4♥ > 5♣": "epK", "2SA > 3♠ > 4♣ > 4♥ > 6♣": "L1L", "(1♣) > 2♦": "pDD", "(1♣) > 2♥": "U4I", "(1♣) > 2♠": "AWh", "(1♣) > 1SA > 2SA": "Spm", "(1♣) > 2♦ > 3♦": "f05", "(1♣) > 2♥ > 3♥": "f05", "(1♣) > 2♥ > 4♥": "mMS", "(1♣) > 2♠ > 3♠": "f05", "(1♣) > 2♠ > 4♠": "mMS", "(1♦) > 2♥": "U4I", "(1♦) > 2♠": "AWh", "(1♦) > 1SA > 2SA": "Eti", "(1♦) > 2♥ > 3♥": "f05", "(1♦) > 2♥ > 4♥": "mMS", "(1♦) > 2♠ > 3♠": "f05", "(1♦) > 2♠ > 4♠": "mMS", "(1♥) > 2♠": "ahr", "(1♥) > 1SA > 2SA": "QwF", "(1♠) > 1SA > 2SA": "qoX", "(1SA zwak) > pas": "Ns3", "(1SA zwak) > 2♣": "qsg", "(1SA zwak) > 2♦": "u1W", "(1SA zwak) > 2♥": "siA", "(1SA zwak) > 2♠": "eI6", "(2♦ zwak) > 3♦": "nC6", "(2♦ zwak) > 3♥": "td_", "(2♦ zwak) > 3♠": "ruw", "(2♦ zwak) > 4♣": "6Qt", "(2♦ zwak) > 4♥": "syy", "(2♦ zwak) > 4♠": "syy", "(2♦ zwak) > dbl > 3♦": "iQ5", "(2♥) > 3♥": "N3r", "(2♥) > 3♠": "ruw", "(2♥) > 4♠": "syy", "(2♥) > dbl > 3♥": "iQ5", "(2♠) > 3♠": "w6e", "(2♠) > 4♥": "syy", "(2♠) > dbl > 3♠": "iQ5", "(2♦ Multi) > pas": "_T7", "(2♦ Multi) > 2♥": "kOy", "(2♦ Multi) > 2♠": "jv8", "(2♦ Multi) > 2SA": "Iio", "(2♦ Multi) > 3♣": "SN0", "(2♦ Multi) > 3♦": "Zu1", "(2♦ Multi) > 3♥": "GT5", "(2♦ Multi) > 3♠": "o9F", "(3 in een kleur) > pas": "ZpP", "(3 in een kleur) > 3SA": "sNv", "(1♣) > dbl > 2♦": "7xd", "(1♣) > dbl > 2♥": "7xd", "(1♣) > dbl > 2♠": "7xd", "(1♣) > dbl > 2♣": "-Yz", "(1♦) > dbl > 3♣": "7xd", "(1♦) > dbl > 2♥": "7xd", "(1♦) > dbl > 2♠": "7xd", "(1♦) > dbl > 2♦": "-Yz", "(1♥) > dbl > 3♣": "7xd", "(1♥) > dbl > 3♦": "7xd", "(1♥) > dbl > 2♠": "7xd", "(1♥) > dbl > 2♥": "-Yz", "(1♠) > dbl > 3♣": "7xd", "(1♠) > dbl > 3♦": "7xd", "(1♠) > dbl > 3♥": "7xd", "(1♠) > dbl > 2♠": "-Yz", "(1♣) > 1♦ > 2♦": "rKw", "(1♣) > 1♦ > 2♣": "4nG", "(1♣) > 1♦ > 1♥": "cEn", "(1♣) > 1♦ > 1♠": "cEn", "(1♣) > 1♥ > 2♥": "rKw", "(1♣) > 1♥ > 2♣": "4nG", "(1♣) > 1♥ > 2♦": "cEn", "(1♣) > 1♥ > 1♠": "cEn", "(1♣) > 1♠ > 2♠": "rKw", "(1♣) > 1♠ > 2♣": "4nG", "(1♣) > 1♠ > 2♦": "cEn", "(1♣) > 1♠ > 2♥": "cEn", "(1♦) > 1♥ > 2♥": "rKw", "(1♦) > 1♥ > 2♦": "4nG", "(1♦) > 1♥ > 2♣": "cEn", "(1♦) > 1♥ > 1♠": "cEn", "(1♦) > 1♠ > 2♠": "rKw", "(1♦) > 1♠ > 2♦": "4nG", "(1♦) > 1♠ > 2♣": "cEn", "(1♦) > 1♠ > 2♥": "cEn", "(1♥) > 1♠ > 2♠": "rKw", "(1♥) > 1♠ > 2♥": "4nG", "(1♥) > 1♠ > 2♣": "cEn", "(1♥) > 1♠ > 2♦": "cEn", "(1♣) > 1SA > 2♣": "JUO", "(1♦) > 1SA > 2♦": "das", "(1♥) > 1SA > 2♥": "T7m", "(1♠) > 1SA > 2♠": "l6o", "(2♦ zwak) > 2♥ > 3♥": "gVR", "(2♦ zwak) > 2♥ > 3♦": "vY9", "(2♦ zwak) > 2♥ > 3♣": "cEb", "(2♦ zwak) > 2♥ > 2♠": "cEb", "(2♦ zwak) > 2♠ > 3♠": "-Su", "(2♦ zwak) > 2♠ > 3♦": "vY9", "(2♦ zwak) > 2♠ > 3♣": "meA", "(2♦ zwak) > 2♠ > 3♥": "meA", "(2♥) > 2♠ > 3♠": "-Su", "(2♥) > 2♠ > 3♥": "vY9", "(2♥) > 2♠ > 3♣": "meA", "(2♥) > 2♠ > 3♦": "meA"};
const plek={"1♥": [["twee", "gewoonopen", ""]], "1♠": [["twee", "gewoonopen", ""]], "2♣": [["twee", "tweeklaver", "tweeklaver"]], "2♦": [["twee", "multi", "multi"]], "2♥": [["twee", "strict", "strict"]], "2♠": [["twee", "strict", "strict"]], "3♥": [["twee", "gewoonopen", ""]], "3♠": [["twee", "gewoonopen", ""]], "1SA > 2♣": [["sa", "stayman", "stayman"]], "1SA > 2♦": [["sa", "jacoby", "jacoby"]], "1SA > 2♥": [["sa", "jacoby", "jacoby"]], "1SA > 2♠": [["sa", "minor", "minor"]], "1SA > 2SA": [["sa", "minor", "minor"]], "1SA > 3♣": [["sa", "niemeijer", "niemeijer"]], "1SA > 3♦": [["sa", "tweehoog", ""]], "1SA > 3♥": [["sa", "tweehoog", ""]], "1SA > pas": [["sa", "gewoon1sa", ""]], "1SA > 3SA": [["sa", "gewoon1sa", ""]], "1SA > 4SA": [["sa", "gewoon1sa", ""]], "1SA > 6SA": [["sa", "gewoon1sa", ""]], "1SA > 2♣ > 3♣": [["sa", "stayman", "stayman"]], "1SA > 2♣ > 3♥": [["sa", "stayman", "stayman"]], "1SA > 2♣ > 3♦": [["sa", "stayman", "stayman"]], "1SA > 2♣ > 3♠": [["sa", "stayman", "stayman"]], "1SA > 2♣ > 2♥": [["sa", "stayman", "stayman"]], "1SA > 2♣ > 2♠": [["sa", "stayman", "stayman"]], "1SA > 2♣ > 2♦": [["sa", "stayman", "stayman"]], "1SA > 2♣ > 2♦ > pas": [["sa", "stayman", "stayman"]], "1SA > 2♣ > 2♦ > 2♥": [["sa", "stayman", "stayman"]], "1SA > 2♣ > 2♦ > 2♠": [["sa", "stayman", "stayman"]], "1SA > 2♣ > 2♦ > 2SA": [["sa", "stayman", "stayman"]], "1SA > 2♣ > 2♦ > 3♥": [["sa", "stayman", "stayman"]], "1SA > 2♣ > 2♦ > 3♠": [["sa", "stayman", "stayman"]], "1SA > 2♣ > 2♥ > pas": [["sa", "stayman", "stayman"]], "1SA > 2♣ > 2♥ > 3♥": [["sa", "stayman", "stayman"]], "1SA > 2♣ > 2♥ > 2♠": [["sa", "stayman", "stayman"]], "1SA > 2♣ > 2♥ > 2SA": [["sa", "stayman", "stayman"]], "1SA > 2♣ > 2♠ > pas": [["sa", "stayman", "stayman"]], "1SA > 2♣ > 2♠ > 3♠": [["sa", "stayman", "stayman"]], "1SA > 2♣ > 2♠ > 2SA": [["sa", "stayman", "stayman"]], "1SA > 2♣ > 2♦ > 2SA > pas": [["sa", "stayman", "stayman"]], "1SA > 2♣ > 2♦ > 2SA > 3SA": [["sa", "stayman", "stayman"]], "1SA > 2♣ > 2♥ > 2SA > pas": [["sa", "stayman", "stayman"]], "1SA > 2♣ > 2♥ > 2SA > 3SA": [["sa", "stayman", "stayman"]], "1SA > 2♣ > 2♠ > 2SA > pas": [["sa", "stayman", "stayman"]], "1SA > 2♣ > 2♠ > 2SA > 3SA": [["sa", "stayman", "stayman"]], "1SA > 2♣ > 2♥ > 2♠ > pas": [["sa", "stayman", "stayman"]], "1SA > 2♣ > 2♥ > 2♠ > 4♠": [["sa", "stayman", "stayman"]], "1SA > 2♣ > 2♥ > 2♠ > 2SA": [["sa", "stayman", "stayman"]], "1SA > 2♣ > 2♥ > 2♠ > 3SA": [["sa", "stayman", "stayman"]], "1SA > 2♦ > 3♥": [["sa", "jacoby", "jacoby"]], "1SA > 2♦ > 2♥": [["sa", "jacoby", "jacoby"]], "1SA > 2♦ > 2♥ > pas": [["sa", "jacoby", "jacoby"]], "1SA > 2♦ > 2♥ > 2SA": [["sa", "jacoby", "jacoby"]], "1SA > 2♦ > 2♥ > 3SA": [["sa", "jacoby", "jacoby"]], "1SA > 2♦ > 2♥ > 3♥": [["sa", "jacoby", "jacoby"]], "1SA > 2♦ > 2♥ > 4♥": [["sa", "jacoby", "jacoby"]], "1SA > 2♥ > 3♠": [["sa", "jacoby", "jacoby"]], "1SA > 2♥ > 2♠": [["sa", "jacoby", "jacoby"]], "1SA > 2♥ > 2♠ > pas": [["sa", "jacoby", "jacoby"]], "1SA > 2♥ > 2♠ > 2SA": [["sa", "jacoby", "jacoby"]], "1SA > 2♥ > 2♠ > 3SA": [["sa", "jacoby", "jacoby"]], "1SA > 2♥ > 2♠ > 3♠": [["sa", "jacoby", "jacoby"]], "1SA > 2♥ > 2♠ > 4♠": [["sa", "jacoby", "jacoby"]], "1SA > 2♠ > 2SA": [["sa", "minor", "minor"]], "1SA > 2♠ > 3♣": [["sa", "minor", "minor"]], "1SA > 2SA > 3♣": [["sa", "minor", "minor"]], "1SA > 2SA > 3♦": [["sa", "minor", "minor"]], "1SA > 3♣ > 3♥": [["sa", "niemeijer", "niemeijer"]], "1SA > 3♣ > 3♠": [["sa", "niemeijer", "niemeijer"]], "1SA > 3♣ > 3♦": [["sa", "niemeijer", "niemeijer"]], "1SA > 3♣ > 3SA": [["sa", "niemeijer", "niemeijer"]], "1SA > 3♣ > 3♦ > 3♥": [["sa", "niemeijer", "niemeijer"]], "1SA > 3♣ > 3♦ > 3♠": [["sa", "niemeijer", "niemeijer"]], "1SA > 3♣ > 3♦ > 4♦": [["sa", "niemeijer", "niemeijer"]], "1SA > 3♣ > 3♦ > 3SA": [["sa", "niemeijer", "niemeijer"]], "2SA > 3♣ > 3♥": [["sa", "niemeijer", "niemeijer"], ["sa", "sa2", "sa2"]], "2SA > 3♣ > 3♠": [["sa", "niemeijer", "niemeijer"], ["sa", "sa2", "sa2"]], "2SA > 3♣ > 3♦": [["sa", "niemeijer", "niemeijer"], ["sa", "sa2", "sa2"]], "2SA > 3♣ > 3SA": [["sa", "niemeijer", "niemeijer"], ["sa", "sa2", "sa2"]], "2SA > 3♣ > 3♦ > 3♥": [["sa", "niemeijer", "niemeijer"], ["sa", "sa2", "sa2"]], "2SA > 3♣ > 3♦ > 3♠": [["sa", "niemeijer", "niemeijer"], ["sa", "sa2", "sa2"]], "2SA > 3♣ > 3♦ > 4♦": [["sa", "niemeijer", "niemeijer"], ["sa", "sa2", "sa2"]], "2SA > 3♣ > 3♦ > 3SA": [["sa", "niemeijer", "niemeijer"], ["sa", "sa2", "sa2"]], "2SA > pas": [["sa", "sa2", "sa2"]], "2SA > 3♣": [["sa", "niemeijer", "niemeijer"], ["sa", "sa2", "sa2"]], "2SA > 3♦": [["sa", "jacoby", "jacoby"], ["sa", "sa2", "sa2"]], "2SA > 3♥": [["sa", "jacoby", "jacoby"], ["sa", "sa2", "sa2"]], "2SA > 3♠": [["sa", "sa2", "sa2"]], "2SA > 3SA": [["sa", "sa2", "sa2"]], "2SA > 4♣": [["sa", "sa2", "sa2"]], "2SA > 4♦": [["sa", "sa2", "sa2"]], "2SA > 4♥": [["sa", "sa2", "sa2"]], "2SA > 3♠ > 4♣ > pas": [["sa", "sa2", "sa2"]], "2SA > 3♠ > 4♣ > 4♥": [["sa", "sa2", "sa2"]], "2SA > 3♠ > 4♣ > 4♦": [["sa", "sa2", "sa2"]], "2SA > 3♦ > 4♥": [["sa", "jacoby", "jacoby"], ["sa", "sa2", "sa2"]], "2SA > 3♦ > 3♥": [["sa", "jacoby", "jacoby"], ["sa", "sa2", "sa2"]], "1♣ > 1♥": [["laag", "walsh", "walsh"]], "1♣ > 1♠": [["laag", "walsh", "walsh"]], "1♣ > 2♥": [["laag", "gewoonlaag", ""]], "1♣ > 2♠": [["laag", "gewoonlaag", ""]], "1♣ > 1♦": [["laag", "walsh", "walsh"]], "1♣ > 2♦": [["laag", "gewoonlaag", ""]], "1♣ > 1SA": [["laag", "gewoonlaag", ""]], "1♣ > 2♣": [["laag", "inverted", "inverted"]], "1♣ > 3♣": [["laag", "inverted", "inverted"]], "1♣ > 2SA": [["laag", "gewoonlaag", ""]], "1♣ > 3SA": [["laag", "gewoonlaag", ""]], "1♦ > 1♥": [["laag", "gewoonlaag", ""]], "1♦ > 1♠": [["laag", "gewoonlaag", ""]], "1♦ > 2♥": [["laag", "gewoonlaag", ""]], "1♦ > 2♠": [["laag", "gewoonlaag", ""]], "1♦ > 2♣": [["laag", "gewoonlaag", ""]], "1♦ > 3♣": [["laag", "gewoonlaag", ""]], "1♦ > 1SA": [["laag", "gewoonlaag", ""]], "1♦ > 2♦": [["laag", "inverted", "inverted"]], "1♦ > 3♦": [["laag", "inverted", "inverted"]], "1♦ > 2SA": [["laag", "gewoonlaag", ""]], "1♦ > 3SA": [["laag", "gewoonlaag", ""]], "1♣ > 2♣ > 2SA": [["laag", "invertedna", "inverted"]], "1♣ > 2♣ > 2♦": [["laag", "invertedna", "inverted"]], "1♣ > 2♣ > 2♥": [["laag", "invertedna", "inverted"]], "1♣ > 2♣ > 2♠": [["laag", "invertedna", "inverted"]], "1♣ > 2♣ > 3♦": [["laag", "invertedna", "inverted"]], "1♣ > 2♣ > 3♥": [["laag", "invertedna", "inverted"]], "1♣ > 2♣ > 3♠": [["laag", "invertedna", "inverted"]], "1♦ > 2♦ > 2SA": [["laag", "invertedna", "inverted"]], "1♦ > 2♦ > 2♥": [["laag", "invertedna", "inverted"]], "1♦ > 2♦ > 2♠": [["laag", "invertedna", "inverted"]], "1♦ > 2♦ > 3♥": [["laag", "invertedna", "inverted"]], "1♦ > 2♦ > 3♠": [["laag", "invertedna", "inverted"]], "1♥ > 2♥": [["hoog", "major", "major"]], "1♥ > 3♥": [["hoog", "major", "major"]], "1♥ > 4♥": [["hoog", "major", "major"]], "1♥ > 2♣": [["hoog", "relay", "relay"]], "1♥ > 2♦": [["hoog", "relay", "relay"]], "1♥ > 2SA": [["hoog", "gewoonhoog", ""]], "1♥ > 3SA": [["hoog", "gewoonhoog", ""]], "1♥ > 3♣": [["hoog", "gewoonhoog", ""]], "1♥ > 3♦": [["hoog", "gewoonhoog", ""]], "1♥ > 1♠": [["hoog", "gewoonhoog", ""]], "1♥ > 2♠": [["hoog", "gewoonhoog", ""]], "1♥ > 1SA": [["hoog", "gewoonhoog", ""]], "1♠ > 2♠": [["hoog", "major", "major"]], "1♠ > 3♠": [["hoog", "major", "major"]], "1♠ > 4♠": [["hoog", "major", "major"]], "1♠ > 2♣": [["hoog", "relay", "relay"]], "1♠ > 2♦": [["hoog", "relay", "relay"]], "1♠ > 2SA": [["hoog", "gewoonhoog", ""]], "1♠ > 3SA": [["hoog", "gewoonhoog", ""]], "1♠ > 3♣": [["hoog", "gewoonhoog", ""]], "1♠ > 3♦": [["hoog", "gewoonhoog", ""]], "1♠ > 2♥": [["hoog", "gewoonhoog", ""]], "1♠ > 1SA": [["hoog", "gewoonhoog", ""]], "1♥ > 2♥ > pas": [["hoog", "trial", "major"]], "1♥ > 2♥ > 3♥": [["hoog", "trial", "major"]], "1♥ > 2♥ > 2SA": [["hoog", "trial", "major"]], "1♥ > 2♥ > 3♣": [["hoog", "trial", "major"]], "1♥ > 2♥ > 3♦": [["hoog", "trial", "major"]], "1♥ > 2♥ > 2♠": [["hoog", "trial", "major"]], "1♥ > 2♥ > 4♥": [["hoog", "trial", "major"]], "1♥ > 2♥ > 2SA > 3♥": [["hoog", "trial", "major"]], "1♥ > 2♥ > 2SA > 4♥": [["hoog", "trial", "major"]], "1♥ > 2♥ > 3♣ > 4♥": [["hoog", "trial", "major"]], "1♥ > 2♥ > 3♣ > 3♥": [["hoog", "trial", "major"]], "1♥ > 2♥ > 3♦ > 4♥": [["hoog", "trial", "major"]], "1♥ > 2♥ > 3♦ > 3♥": [["hoog", "trial", "major"]], "1♥ > 2♥ > 2♠ > 4♥": [["hoog", "trial", "major"]], "1♥ > 2♥ > 2♠ > 3♥": [["hoog", "trial", "major"]], "1♠ > 2♠ > pas": [["hoog", "trial", "major"]], "1♠ > 2♠ > 3♠": [["hoog", "trial", "major"]], "1♠ > 2♠ > 2SA": [["hoog", "trial", "major"]], "1♠ > 2♠ > 3♣": [["hoog", "trial", "major"]], "1♠ > 2♠ > 3♦": [["hoog", "trial", "major"]], "1♠ > 2♠ > 3♥": [["hoog", "trial", "major"]], "1♠ > 2♠ > 4♠": [["hoog", "trial", "major"]], "1♠ > 2♠ > 2SA > 3♠": [["hoog", "trial", "major"]], "1♠ > 2♠ > 2SA > 4♠": [["hoog", "trial", "major"]], "1♠ > 2♠ > 3♣ > 4♠": [["hoog", "trial", "major"]], "1♠ > 2♠ > 3♣ > 3♠": [["hoog", "trial", "major"]], "1♠ > 2♠ > 3♦ > 4♠": [["hoog", "trial", "major"]], "1♠ > 2♠ > 3♦ > 3♠": [["hoog", "trial", "major"]], "1♠ > 2♠ > 3♥ > 4♠": [["hoog", "trial", "major"]], "1♠ > 2♠ > 3♥ > 3♠": [["hoog", "trial", "major"]], "1♣ > 1♥ > 1SA > 2♥": [["zonderfit", "twoway", "twoway"]], "1♣ > 1♥ > 1SA > 2♣": [["zonderfit", "twoway", "twoway"]], "1♣ > 1♥ > 1SA > 2♦": [["zonderfit", "twoway", "twoway"]], "1♣ > 1♥ > 1SA > pas": [["zonderfit", "twoway", "twoway"]], "1♣ > 1♥ > 1SA > 2♣ > 2♦ > 2♥": [["zonderfit", "twoway", "twoway"]], "1♣ > 1♥ > 1SA > 2♣ > 2♦ > 2SA": [["zonderfit", "twoway", "twoway"]], "1♣ > 1♥ > 1SA > 2♣ > 2♦ > 3♣": [["zonderfit", "twoway", "twoway"]], "1♣ > 1♥ > 1SA > 2♣ > 2♦ > 3♦": [["zonderfit", "twoway", "twoway"]], "1♣ > 1♥ > 1SA > 2♦ > 2♥": [["zonderfit", "twoway", "twoway"]], "1♣ > 1♥ > 1SA > 2♦ > 2SA": [["zonderfit", "twoway", "twoway"]], "1♣ > 1♥ > 1SA > 2♦ > 2SA > 3♥": [["zonderfit", "twoway", "twoway"]], "1♣ > 1♥ > 1SA > 2♦ > 2SA > 3SA": [["zonderfit", "twoway", "twoway"]], "1♣ > 1♥ > 1SA > 2♦ > 2SA > 3♣": [["zonderfit", "twoway", "twoway"]], "1♣ > 1♥ > 1SA > 2♦ > 2SA > 3♦": [["zonderfit", "twoway", "twoway"]], "1♣ > 1♠ > 1SA > 2♠": [["zonderfit", "twoway", "twoway"]], "1♣ > 1♠ > 1SA > 2♣": [["zonderfit", "twoway", "twoway"]], "1♣ > 1♠ > 1SA > 2♦": [["zonderfit", "twoway", "twoway"]], "1♣ > 1♠ > 1SA > pas": [["zonderfit", "twoway", "twoway"]], "1♣ > 1♠ > 1SA > 2♣ > 2♦ > 2♠": [["zonderfit", "twoway", "twoway"]], "1♣ > 1♠ > 1SA > 2♣ > 2♦ > 2SA": [["zonderfit", "twoway", "twoway"]], "1♣ > 1♠ > 1SA > 2♣ > 2♦ > 3♣": [["zonderfit", "twoway", "twoway"]], "1♣ > 1♠ > 1SA > 2♣ > 2♦ > 3♦": [["zonderfit", "twoway", "twoway"]], "1♣ > 1♠ > 1SA > 2♦ > 2♠": [["zonderfit", "twoway", "twoway"]], "1♣ > 1♠ > 1SA > 2♦ > 2SA": [["zonderfit", "twoway", "twoway"]], "1♣ > 1♠ > 1SA > 2♦ > 2SA > 3♠": [["zonderfit", "twoway", "twoway"]], "1♣ > 1♠ > 1SA > 2♦ > 2SA > 3SA": [["zonderfit", "twoway", "twoway"]], "1♣ > 1♠ > 1SA > 2♦ > 2SA > 3♣": [["zonderfit", "twoway", "twoway"]], "1♣ > 1♠ > 1SA > 2♦ > 2SA > 3♦": [["zonderfit", "twoway", "twoway"]], "1♦ > 1♥ > 1SA > 2♥": [["zonderfit", "twoway", "twoway"]], "1♦ > 1♥ > 1SA > 2♣": [["zonderfit", "twoway", "twoway"]], "1♦ > 1♥ > 1SA > 2♦": [["zonderfit", "twoway", "twoway"]], "1♦ > 1♥ > 1SA > pas": [["zonderfit", "twoway", "twoway"]], "1♦ > 1♥ > 1SA > 2♣ > 2♦ > 2♥": [["zonderfit", "twoway", "twoway"]], "1♦ > 1♥ > 1SA > 2♣ > 2♦ > 2SA": [["zonderfit", "twoway", "twoway"]], "1♦ > 1♥ > 1SA > 2♣ > 2♦ > 3♣": [["zonderfit", "twoway", "twoway"]], "1♦ > 1♥ > 1SA > 2♣ > 2♦ > 3♦": [["zonderfit", "twoway", "twoway"]], "1♦ > 1♥ > 1SA > 2♦ > 2♥": [["zonderfit", "twoway", "twoway"]], "1♦ > 1♥ > 1SA > 2♦ > 2SA": [["zonderfit", "twoway", "twoway"]], "1♦ > 1♥ > 1SA > 2♦ > 2SA > 3♥": [["zonderfit", "twoway", "twoway"]], "1♦ > 1♥ > 1SA > 2♦ > 2SA > 3SA": [["zonderfit", "twoway", "twoway"]], "1♦ > 1♥ > 1SA > 2♦ > 2SA > 3♣": [["zonderfit", "twoway", "twoway"]], "1♦ > 1♥ > 1SA > 2♦ > 2SA > 3♦": [["zonderfit", "twoway", "twoway"]], "1♦ > 1♠ > 1SA > 2♠": [["zonderfit", "twoway", "twoway"]], "1♦ > 1♠ > 1SA > 2♣": [["zonderfit", "twoway", "twoway"]], "1♦ > 1♠ > 1SA > 2♦": [["zonderfit", "twoway", "twoway"]], "1♦ > 1♠ > 1SA > pas": [["zonderfit", "twoway", "twoway"]], "1♦ > 1♠ > 1SA > 2♣ > 2♦ > 2♠": [["zonderfit", "twoway", "twoway"]], "1♦ > 1♠ > 1SA > 2♣ > 2♦ > 2SA": [["zonderfit", "twoway", "twoway"]], "1♦ > 1♠ > 1SA > 2♣ > 2♦ > 3♣": [["zonderfit", "twoway", "twoway"]], "1♦ > 1♠ > 1SA > 2♣ > 2♦ > 3♦": [["zonderfit", "twoway", "twoway"]], "1♦ > 1♠ > 1SA > 2♦ > 2♠": [["zonderfit", "twoway", "twoway"]], "1♦ > 1♠ > 1SA > 2♦ > 2SA": [["zonderfit", "twoway", "twoway"]], "1♦ > 1♠ > 1SA > 2♦ > 2SA > 3♠": [["zonderfit", "twoway", "twoway"]], "1♦ > 1♠ > 1SA > 2♦ > 2SA > 3SA": [["zonderfit", "twoway", "twoway"]], "1♦ > 1♠ > 1SA > 2♦ > 2SA > 3♣": [["zonderfit", "twoway", "twoway"]], "1♦ > 1♠ > 1SA > 2♦ > 2SA > 3♦": [["zonderfit", "twoway", "twoway"]], "2♣ > 2SA": [["twee", "tweeklaver", "tweeklaver"]], "2♣ > 2♥": [["twee", "tweeklaver", "tweeklaver"]], "2♣ > 2♠": [["twee", "tweeklaver", "tweeklaver"]], "2♣ > 2♦": [["twee", "tweeklaver", "tweeklaver"]], "2♣ > 3♣": [["twee", "tweeklaver", "tweeklaver"]], "2♣ > 3♦": [["twee", "tweeklaver", "tweeklaver"]], "2♣ > 2SA > 3♣": [["twee", "tweeklaver", "tweeklaver"]], "2♣ > 2SA > 3♦": [["twee", "tweeklaver", "tweeklaver"]], "2♣ > 2SA > 3♥": [["twee", "tweeklaver", "tweeklaver"]], "2♣ > 2SA > 3♠": [["twee", "tweeklaver", "tweeklaver"]], "2♣ > 2SA > 3SA": [["twee", "tweeklaver", "tweeklaver"]], "2♦ > 2♥": [["twee", "multi", "multi"]], "2♦ > 2♠": [["twee", "multi", "multi"]], "2♦ > 2SA": [["twee", "multi", "multi"]], "2♦ > 2♥ > pas": [["twee", "multi", "multi"]], "2♦ > 2♥ > 2♠": [["twee", "multi", "multi"]], "2♦ > 2♠ > pas": [["twee", "multi", "multi"]], "2♦ > 2♠ > 3♥": [["twee", "multi", "multi"]], "2♦ > 2♠ > 4♥": [["twee", "multi", "multi"]], "2♦ > 2SA > 3♣": [["twee", "multi", "multi"]], "2♦ > 2SA > 3♦": [["twee", "multi", "multi"]], "2♦ > 2SA > 3♥": [["twee", "multi", "multi"]], "2♦ > 2SA > 3♠": [["twee", "multi", "multi"]], "2♥ > 2SA": [["twee", "strict", "strict"]], "2♥ > 3♣": [["twee", "strict", "strict"]], "2♥ > 3♦": [["twee", "strict", "strict"]], "2♥ > 2♠": [["twee", "strict", "strict"]], "2♥ > pas": [["twee", "strict", "strict"]], "2♥ > 2SA > 3♣": [["twee", "strict", "strict"]], "2♥ > 2SA > 3♦": [["twee", "strict", "strict"]], "2♥ > 2SA > 3♥": [["twee", "strict", "strict"]], "2♥ > 2SA > 3♠": [["twee", "strict", "strict"]], "2♥ > 2SA > 3SA": [["twee", "strict", "strict"]], "2♠ > 2SA": [["twee", "strict", "strict"]], "2♠ > 3♣": [["twee", "strict", "strict"]], "2♠ > 3♦": [["twee", "strict", "strict"]], "2♠ > 3♥": [["twee", "strict", "strict"]], "2♠ > pas": [["twee", "strict", "strict"]], "2♠ > 2SA > 3♣": [["twee", "strict", "strict"]], "2♠ > 2SA > 3♦": [["twee", "strict", "strict"]], "2♠ > 2SA > 3♠": [["twee", "strict", "strict"]], "2♠ > 2SA > 3♥": [["twee", "strict", "strict"]], "2♠ > 2SA > 3SA": [["twee", "strict", "strict"]], "1SA > 3♦ > 3♥": [["sa", "tweehoog", ""]], "1SA > 3♦ > 3♥ > 3SA": [["sa", "tweehoog", ""]], "1SA > 3♦ > 3♥ > 4♣": [["sa", "tweehoog", ""]], "1SA > 3♦ > 3♥ > 4♦": [["sa", "tweehoog", ""]], "1SA > 3♥ > 3♠": [["sa", "tweehoog", ""]], "1SA > 3♥ > 3♠ > 3SA": [["sa", "tweehoog", ""]], "1SA > 3♥ > 3♠ > 4♣": [["sa", "tweehoog", ""]], "1SA > 3♥ > 3♠ > 4♦": [["sa", "tweehoog", ""]], "1SA > 3♥ > 3♠ > 4♥": [["sa", "tweehoog", ""]], "1SA > 4SA > pas": [["sa", "gewoon1sa", ""]], "1SA > 4SA > 6SA": [["sa", "gewoon1sa", ""]], "1♥ > 1♠ > 2♠": [["hoog", "na1s", ""]], "1♥ > 1♠ > 2♥": [["hoog", "na1s", ""]], "1♥ > 1♠ > 3♥": [["hoog", "na1s", ""]], "1♥ > 1♠ > 2♣": [["hoog", "na1s", ""]], "1♥ > 1♠ > 2♦": [["hoog", "na1s", ""]], "1♥ > 1♠ > 1SA": [["hoog", "na1s", ""]], "1♥ > 1♠ > 3♠": [["hoog", "na1s", ""]], "1♥ > 1♠ > 4♠": [["hoog", "na1s", ""]], "1♥ > 1♠ > 3♣": [["hoog", "na1s", ""]], "1♥ > 1♠ > 3♦": [["hoog", "na1s", ""]], "1♣ > 1♥ > 2♥": [["laag", "naopen", ""]], "1♣ > 1♥ > 3♥": [["laag", "naopen", ""]], "1♣ > 1♥ > 4♥": [["laag", "naopen", ""]], "1♣ > 1♥ > 1SA": [["laag", "naopen", ""]], "1♣ > 1♥ > 2SA": [["laag", "naopen", ""]], "1♣ > 1♥ > 2♣": [["laag", "naopen", ""]], "1♣ > 1♥ > 3♣": [["laag", "naopen", ""]], "1♣ > 1♥ > 3SA": [["laag", "naopen", ""]], "1♣ > 1♥ > 1♠": [["laag", "naopen", ""]], "1♣ > 1♥ > 2♠": [["laag", "naopen", ""]], "1♣ > 1♥ > 2♦": [["laag", "naopen", ""]], "1♣ > 1♠ > 2♠": [["laag", "naopen", ""]], "1♣ > 1♠ > 3♠": [["laag", "naopen", ""]], "1♣ > 1♠ > 4♠": [["laag", "naopen", ""]], "1♣ > 1♠ > 1SA": [["laag", "naopen", ""]], "1♣ > 1♠ > 2SA": [["laag", "naopen", ""]], "1♣ > 1♠ > 2♣": [["laag", "naopen", ""]], "1♣ > 1♠ > 3♣": [["laag", "naopen", ""]], "1♣ > 1♠ > 3SA": [["laag", "naopen", ""]], "1♣ > 1♠ > 2♦": [["laag", "naopen", ""]], "1♣ > 1♠ > 2♥": [["laag", "naopen", ""]], "1♦ > 1♥ > 2♥": [["laag", "naopen", ""]], "1♦ > 1♥ > 3♥": [["laag", "naopen", ""]], "1♦ > 1♥ > 4♥": [["laag", "naopen", ""]], "1♦ > 1♥ > 1SA": [["laag", "naopen", ""]], "1♦ > 1♥ > 2SA": [["laag", "naopen", ""]], "1♦ > 1♥ > 2♦": [["laag", "naopen", ""]], "1♦ > 1♥ > 3♦": [["laag", "naopen", ""]], "1♦ > 1♥ > 3SA": [["laag", "naopen", ""]], "1♦ > 1♥ > 1♠": [["laag", "naopen", ""]], "1♦ > 1♥ > 2♠": [["laag", "naopen", ""]], "1♦ > 1♥ > 2♣": [["laag", "naopen", ""]], "1♦ > 1♠ > 2♠": [["laag", "naopen", ""]], "1♦ > 1♠ > 3♠": [["laag", "naopen", ""]], "1♦ > 1♠ > 4♠": [["laag", "naopen", ""]], "1♦ > 1♠ > 1SA": [["laag", "naopen", ""]], "1♦ > 1♠ > 2SA": [["laag", "naopen", ""]], "1♦ > 1♠ > 2♦": [["laag", "naopen", ""]], "1♦ > 1♠ > 3♦": [["laag", "naopen", ""]], "1♦ > 1♠ > 3SA": [["laag", "naopen", ""]], "1♦ > 1♠ > 2♣": [["laag", "naopen", ""]], "1♦ > 1♠ > 2♥": [["laag", "naopen", ""]], "1♣ > 1♦ > 1♥": [["laag", "naopen", ""]], "1♣ > 1♦ > 1♠": [["laag", "naopen", ""]], "1♣ > 1♦ > 1SA": [["laag", "naopen", ""]], "1♣ > 1♦ > 2♣": [["laag", "naopen", ""]], "1♣ > 1♦ > 3♣": [["laag", "naopen", ""]], "1♣ > 1♦ > 3SA": [["laag", "naopen", ""]], "1♦ > 2♣ > 2♦": [["laag", "naopen", ""]], "1♦ > 2♣ > 2♥": [["laag", "naopen", ""]], "1♦ > 2♣ > 2♠": [["laag", "naopen", ""]], "1♦ > 2♣ > 2SA": [["laag", "naopen", ""]], "1♦ > 2♣ > 3♦": [["laag", "naopen", ""]], "1♦ > 2♣ > 3SA": [["laag", "naopen", ""]], "2♣ > 2♦ > 2♥": [["twee", "tweeklaver", "tweeklaver"]], "2♣ > 2♦ > 2♠": [["twee", "tweeklaver", "tweeklaver"]], "1♣ > 1♥ > 2♥ > pas": [["laag", "nasteun", ""]], "1♣ > 1♥ > 2♥ > 3♥": [["laag", "nasteun", ""]], "1♣ > 1♥ > 2♥ > 4♥": [["laag", "nasteun", ""]], "1♣ > 1♥ > 2♥ > 3♥ > pas": [["laag", "nasteun", ""]], "1♣ > 1♥ > 2♥ > 3♥ > 4♥": [["laag", "nasteun", ""]], "1♣ > 1♠ > 2♠ > pas": [["laag", "nasteun", ""]], "1♣ > 1♠ > 2♠ > 3♠": [["laag", "nasteun", ""]], "1♣ > 1♠ > 2♠ > 4♠": [["laag", "nasteun", ""]], "1♣ > 1♠ > 2♠ > 3♠ > pas": [["laag", "nasteun", ""]], "1♣ > 1♠ > 2♠ > 3♠ > 4♠": [["laag", "nasteun", ""]], "1♦ > 1♥ > 2♥ > pas": [["laag", "nasteun", ""]], "1♦ > 1♥ > 2♥ > 3♥": [["laag", "nasteun", ""]], "1♦ > 1♥ > 2♥ > 4♥": [["laag", "nasteun", ""]], "1♦ > 1♥ > 2♥ > 3♥ > pas": [["laag", "nasteun", ""]], "1♦ > 1♥ > 2♥ > 3♥ > 4♥": [["laag", "nasteun", ""]], "1♦ > 1♠ > 2♠ > pas": [["laag", "nasteun", ""]], "1♦ > 1♠ > 2♠ > 3♠": [["laag", "nasteun", ""]], "1♦ > 1♠ > 2♠ > 4♠": [["laag", "nasteun", ""]], "1♦ > 1♠ > 2♠ > 3♠ > pas": [["laag", "nasteun", ""]], "1♦ > 1♠ > 2♠ > 3♠ > 4♠": [["laag", "nasteun", ""]], "2SA > 3♠ > 4♣ > 4SA > 5♣": [["sa", "sa2", "sa2"]], "2SA > 3♠ > 4♣ > 4SA > 5♦": [["sa", "sa2", "sa2"]], "2SA > 3♠ > 4♣ > 4SA > 5♥": [["sa", "sa2", "sa2"]], "2SA > 3♠ > 4♣ > 4SA > 5♠": [["sa", "sa2", "sa2"]], "1♣ > 1♥ > 1SA > 2♣ > 2♦": [["zonderfit", "twoway", "twoway"]], "1♣ > 1♥ > 1SA > 2♦ > 2SA > 3SA > pas": [["zonderfit", "twoway", "twoway"]], "1♣ > 1♠ > 1SA > 2♣ > 2♦": [["zonderfit", "twoway", "twoway"]], "1♣ > 1♠ > 1SA > 2♦ > 2SA > 3SA > pas": [["zonderfit", "twoway", "twoway"]], "1♦ > 1♥ > 1SA > 2♣ > 2♦": [["zonderfit", "twoway", "twoway"]], "1♦ > 1♥ > 1SA > 2♦ > 2SA > 3SA > pas": [["zonderfit", "twoway", "twoway"]], "1♦ > 1♠ > 1SA > 2♣ > 2♦": [["zonderfit", "twoway", "twoway"]], "1♦ > 1♠ > 1SA > 2♦ > 2SA > 3SA > pas": [["zonderfit", "twoway", "twoway"]], "1♥ > 2♥ > 2♠ > 3♥ > pas": [["hoog", "trial", "major"]], "1♥ > 2♥ > 2SA > 3♥ > pas": [["hoog", "trial", "major"]], "1♥ > 2♥ > 3♣ > 3♥ > pas": [["hoog", "trial", "major"]], "1♥ > 2♥ > 3♦ > 3♥ > pas": [["hoog", "trial", "major"]], "1SA > 2♣ > 3♣ > 3SA": [["sa", "stayman", "stayman"]], "1SA > 2♣ > 3♣ > 4♥": [["sa", "stayman", "stayman"]], "1SA > 2♣ > 3♥ > 3SA": [["sa", "stayman", "stayman"]], "1SA > 2♣ > 3♥ > 4♥": [["sa", "stayman", "stayman"]], "1♠ > 2♠ > 2SA > 3♠ > pas": [["hoog", "trial", "major"]], "1♠ > 2♠ > 3♣ > 3♠ > pas": [["hoog", "trial", "major"]], "1♠ > 2♠ > 3♦ > 3♠ > pas": [["hoog", "trial", "major"]], "1♠ > 2♠ > 3♥ > 3♠ > pas": [["hoog", "trial", "major"]], "1SA > 2♣ > 3♦ > 3SA": [["sa", "stayman", "stayman"]], "1SA > 2♣ > 3♦ > 4♠": [["sa", "stayman", "stayman"]], "1SA > 2♣ > 3♠ > 3SA": [["sa", "stayman", "stayman"]], "1SA > 2♣ > 3♠ > 4♠": [["sa", "stayman", "stayman"]], "1SA > 2♣ > 2♥ > 2♠ > 2SA > pas": [["sa", "stayman", "stayman"]], "1SA > 3♣ > 3SA > pas": [["sa", "niemeijer", "niemeijer"]], "1SA > 3♣ > 3♦ > 3♥ > 4♠": [["sa", "niemeijer", "niemeijer"]], "1SA > 3♣ > 3♦ > 3♥ > 3SA": [["sa", "niemeijer", "niemeijer"]], "1SA > 3♣ > 3♦ > 3♥ > 4♠ > pas": [["sa", "niemeijer", "niemeijer"]], "1SA > 3♣ > 3♦ > 3♥ > 3SA > pas": [["sa", "niemeijer", "niemeijer"]], "1SA > 3♣ > 3♦ > 3♠ > 4♥": [["sa", "niemeijer", "niemeijer"]], "1SA > 3♣ > 3♦ > 3♠ > 3SA": [["sa", "niemeijer", "niemeijer"]], "1SA > 3♣ > 3♦ > 3♠ > 4♥ > pas": [["sa", "niemeijer", "niemeijer"]], "1SA > 3♣ > 3♦ > 3♠ > 3SA > pas": [["sa", "niemeijer", "niemeijer"]], "1SA > 3♣ > 3♦ > 4♦ > 4♥": [["sa", "niemeijer", "niemeijer"]], "1SA > 3♣ > 3♦ > 4♦ > 4♠": [["sa", "niemeijer", "niemeijer"]], "1SA > 3♣ > 3♦ > 4♦ > 4♥ > pas": [["sa", "niemeijer", "niemeijer"]], "1SA > 3♣ > 3♦ > 4♦ > 4♠ > pas": [["sa", "niemeijer", "niemeijer"]], "2SA > 3♣ > 3SA > pas": [["sa", "niemeijer", "niemeijer"], ["sa", "sa2", "sa2"]], "2SA > 3♣ > 3♦ > 3♥ > 4♠": [["sa", "niemeijer", "niemeijer"], ["sa", "sa2", "sa2"]], "2SA > 3♣ > 3♦ > 3♥ > 3SA": [["sa", "niemeijer", "niemeijer"], ["sa", "sa2", "sa2"]], "2SA > 3♣ > 3♦ > 3♥ > 4♠ > pas": [["sa", "niemeijer", "niemeijer"], ["sa", "sa2", "sa2"]], "2SA > 3♣ > 3♦ > 3♥ > 3SA > pas": [["sa", "niemeijer", "niemeijer"], ["sa", "sa2", "sa2"]], "2SA > 3♣ > 3♦ > 3♠ > 4♥": [["sa", "niemeijer", "niemeijer"], ["sa", "sa2", "sa2"]], "2SA > 3♣ > 3♦ > 3♠ > 3SA": [["sa", "niemeijer", "niemeijer"], ["sa", "sa2", "sa2"]], "2SA > 3♣ > 3♦ > 3♠ > 4♥ > pas": [["sa", "niemeijer", "niemeijer"], ["sa", "sa2", "sa2"]], "2SA > 3♣ > 3♦ > 3♠ > 3SA > pas": [["sa", "niemeijer", "niemeijer"], ["sa", "sa2", "sa2"]], "2SA > 3♣ > 3♦ > 4♦ > 4♥": [["sa", "niemeijer", "niemeijer"], ["sa", "sa2", "sa2"]], "2SA > 3♣ > 3♦ > 4♦ > 4♠": [["sa", "niemeijer", "niemeijer"], ["sa", "sa2", "sa2"]], "2SA > 3♣ > 3♦ > 4♦ > 4♥ > pas": [["sa", "niemeijer", "niemeijer"], ["sa", "sa2", "sa2"]], "2SA > 3♣ > 3♦ > 4♦ > 4♠ > pas": [["sa", "niemeijer", "niemeijer"], ["sa", "sa2", "sa2"]], "2SA > 3♥ > 4♠": [["sa", "jacoby", "jacoby"], ["sa", "sa2", "sa2"]], "2SA > 3♥ > 3♠": [["sa", "jacoby", "jacoby"], ["sa", "sa2", "sa2"]], "2SA > 3♠ > 4♣": [["sa", "sa2", "sa2"]], "2♣ > 2♥ > pas": [["twee", "tweeklaver", "tweeklaver"]], "2♣ > 2♠ > pas": [["twee", "tweeklaver", "tweeklaver"]], "2♣ > 2♦ > 2♥ > pas": [["twee", "tweeklaver", "tweeklaver"]], "2♣ > 2♦ > 2♠ > pas": [["twee", "tweeklaver", "tweeklaver"]], "2♦ > 2♥ > 2♠ > pas": [["twee", "multi", "multi"]], "1♣ > 1♥ > 1SA > 2♥ > pas": [["zonderfit", "twoway", "twoway"]], "1♣ > 1♠ > 1SA > 2♠ > pas": [["zonderfit", "twoway", "twoway"]], "1♦ > 1♥ > 1SA > 2♥ > pas": [["zonderfit", "twoway", "twoway"]], "1♦ > 1♠ > 1SA > 2♠ > pas": [["zonderfit", "twoway", "twoway"]], "1♥ > 2♥ > 3♥ > pas": [["hoog", "trial", "major"]], "1♥ > 2♥ > 2SA > 4♥ > pas": [["hoog", "trial", "major"]], "1♥ > 2♥ > 2♠ > 4♥ > pas": [["hoog", "trial", "major"]], "1♥ > 2♥ > 3♣ > 4♥ > pas": [["hoog", "trial", "major"]], "1♥ > 2♥ > 3♦ > 4♥ > pas": [["hoog", "trial", "major"]], "1♠ > 2♠ > 3♠ > pas": [["hoog", "trial", "major"]], "1♠ > 2♠ > 2SA > 4♠ > pas": [["hoog", "trial", "major"]], "1♠ > 2♠ > 3♣ > 4♠ > pas": [["hoog", "trial", "major"]], "1♠ > 2♠ > 3♦ > 4♠ > pas": [["hoog", "trial", "major"]], "1♠ > 2♠ > 3♥ > 4♠ > pas": [["hoog", "trial", "major"]], "1SA > 2♦ > 2♥ > 4♥ > pas": [["sa", "jacoby", "jacoby"]], "1SA > 2♥ > 2♠ > 4♠ > pas": [["sa", "jacoby", "jacoby"]], "2SA > 3SA > pas": [["sa", "sa2", "sa2"]], "2SA > 3♠ > 4♣ > 4♦ > pas": [["sa", "sa2", "sa2"]], "2SA > 3♣ > 3♦ > 3SA > pas": [["sa", "niemeijer", "niemeijer"], ["sa", "sa2", "sa2"]], "2♣ > 3♣ > pas": [["twee", "tweeklaver", "tweeklaver"]], "2♣ > 3♦ > pas": [["twee", "tweeklaver", "tweeklaver"]], "2♣ > 2♦ > 4♥ > pas": [["twee", "tweeklaver", "tweeklaver"]], "2♣ > 2♦ > 4♠ > pas": [["twee", "tweeklaver", "tweeklaver"]], "2♣ > 2♥ > 4♥ > pas": [["twee", "tweeklaver", "tweeklaver"]], "2♣ > 2♥ > 4♠ > pas": [["twee", "tweeklaver", "tweeklaver"]], "2♣ > 2♠ > 4♥ > pas": [["twee", "tweeklaver", "tweeklaver"]], "2♣ > 2♠ > 4♠ > pas": [["twee", "tweeklaver", "tweeklaver"]], "2♥ > 2♠ > pas": [["twee", "strict", "strict"]], "2♥ > 3♣ > pas": [["twee", "strict", "strict"]], "2♥ > 3♦ > pas": [["twee", "strict", "strict"]], "2♥ > 4♥ > pas": [["twee", "strict", "strict"]], "2♠ > 3♣ > pas": [["twee", "strict", "strict"]], "2♠ > 3♦ > pas": [["twee", "strict", "strict"]], "2♠ > 3♥ > pas": [["twee", "strict", "strict"]], "2♠ > 4♠ > pas": [["twee", "strict", "strict"]], "1SA > 2♣ > 2♦ > 2SA > 3SA > pas": [["sa", "stayman", "stayman"]], "1SA > 2♣ > 2♥ > 2SA > 3SA > pas": [["sa", "stayman", "stayman"]], "1SA > 2♣ > 2♠ > 2SA > 3SA > pas": [["sa", "stayman", "stayman"]], "1SA > 2♣ > 2♥ > 2♠ > 3SA > pas": [["sa", "stayman", "stayman"]], "1SA > 2♣ > 2♥ > 2♠ > 4♠ > pas": [["sa", "stayman", "stayman"]], "1♣ > 1♥ > 2♥ > 4♥ > pas": [["laag", "nasteun", ""]], "1♣ > 1♥ > 2♥ > 3♥ > 4♥ > pas": [["laag", "nasteun", ""]], "1♣ > 1♠ > 2♠ > 4♠ > pas": [["laag", "nasteun", ""]], "1♣ > 1♠ > 2♠ > 3♠ > 4♠ > pas": [["laag", "nasteun", ""]], "1♦ > 1♥ > 2♥ > 4♥ > pas": [["laag", "nasteun", ""]], "1♦ > 1♥ > 2♥ > 3♥ > 4♥ > pas": [["laag", "nasteun", ""]], "1♦ > 1♠ > 2♠ > 4♠ > pas": [["laag", "nasteun", ""]], "1♦ > 1♠ > 2♠ > 3♠ > 4♠ > pas": [["laag", "nasteun", ""]], "1♥ > 2♥ > 4♥ > pas": [["hoog", "trial", "major"]], "1♠ > 2♠ > 4♠ > pas": [["hoog", "trial", "major"]], "2♦ > 2♠ > 4♥ > pas": [["twee", "multi", "multi"]], "1SA > 2♣ > 3♣ > 3♥ > pas": [["sa", "stayman", "stayman"]], "1SA > 2♣ > 3♣ > 3SA > pas": [["sa", "stayman", "stayman"]], "1SA > 2♣ > 3♣ > 4♥ > pas": [["sa", "stayman", "stayman"]], "1SA > 2♣ > 3♦ > 3♠ > pas": [["sa", "stayman", "stayman"]], "1SA > 2♣ > 3♦ > 3SA > pas": [["sa", "stayman", "stayman"]], "1SA > 2♣ > 3♦ > 4♠ > pas": [["sa", "stayman", "stayman"]], "1SA > 2♣ > 3♥ > 3SA > pas": [["sa", "stayman", "stayman"]], "1SA > 2♣ > 3♥ > 4♥ > pas": [["sa", "stayman", "stayman"]], "1SA > 2♣ > 3♠ > 3SA > pas": [["sa", "stayman", "stayman"]], "1SA > 2♣ > 3♠ > 4♠ > pas": [["sa", "stayman", "stayman"]], "2SA > 3♠ > 4♣ > 4♥ > 5♣ > pas": [["sa", "sa2", "sa2"]], "2SA > 3♠ > 4♣ > 4♥ > 6♣ > pas": [["sa", "sa2", "sa2"]], "(1♣) > dbl": [["tegen1", "infodbl", "infodbl"]], "(1♣) > 1SA": [["tegen1", "raptor", "raptor"]], "(1♣) > 1♦": [["tegen1", "gewoonvolg", ""]], "(1♣) > 1♥": [["tegen1", "gewoonvolg", ""]], "(1♣) > 1♠": [["tegen1", "gewoonvolg", ""]], "(1♦) > dbl": [["tegen1", "infodbl", "infodbl"]], "(1♦) > 1SA": [["tegen1", "raptor", "raptor"]], "(1♦) > 2♣": [["tegen1", "gewoonvolg", ""]], "(1♦) > 1♥": [["tegen1", "gewoonvolg", ""]], "(1♦) > 1♠": [["tegen1", "gewoonvolg", ""]], "(1♥) > dbl": [["tegen1", "infodbl", "infodbl"]], "(1♥) > 1SA": [["tegen1", "raptor", "raptor"]], "(1♥) > 2♣": [["tegen1", "gewoonvolg", ""]], "(1♥) > 2♦": [["tegen1", "gewoonvolg", ""]], "(1♥) > 1♠": [["tegen1", "gewoonvolg", ""]], "(1♠) > dbl": [["tegen1", "infodbl", "infodbl"]], "(1♠) > 1SA": [["tegen1", "raptor", "raptor"]], "(1♠) > 2♣": [["tegen1", "gewoonvolg", ""]], "(1♠) > 2♦": [["tegen1", "gewoonvolg", ""]], "(1♠) > 2♥": [["tegen1", "gewoonvolg", ""]], "(1SA sterk) > 2♣": [["tegenbijz", "landy", "landy"]], "(1SA sterk) > 2♦": [["tegenbijz", "landy", "landy"]], "(1SA sterk) > 2♥": [["tegenbijz", "landy", "landy"]], "(1SA sterk) > 2♠": [["tegenbijz", "landy", "landy"]], "(1SA sterk) > 2SA": [["tegenbijz", "landy", "landy"]], "(1SA sterk) > dbl": [["tegenbijz", "landy", "landy"]], "(1SA sterk) > pas": [["tegenbijz", "landy", "landy"]], "(2♦ zwak) > dbl": [["tegenbijz", "zwak2", "zwak2"]], "(2♦ zwak) > 2SA": [["tegenbijz", "zwak2", "zwak2"]], "(2♦ zwak) > 2♥": [["tegenbijz", "zwak2", "zwak2"]], "(2♦ zwak) > 2♠": [["tegenbijz", "zwak2", "zwak2"]], "(2♦ zwak) > 3♣": [["tegenbijz", "zwak2", "zwak2"]], "(2♦ zwak) > 4♦": [["tegenbijz", "zwak2", "zwak2"]], "(2♥) > dbl": [["tegenbijz", "zwak2", "zwak2"]], "(2♥) > 2SA": [["tegenbijz", "zwak2", "zwak2"]], "(2♥) > 2♠": [["tegenbijz", "zwak2", "zwak2"]], "(2♥) > 3♣": [["tegenbijz", "zwak2", "zwak2"]], "(2♥) > 3♦": [["tegenbijz", "zwak2", "zwak2"]], "(2♥) > 4♣": [["tegenbijz", "zwak2", "zwak2"]], "(2♥) > 4♦": [["tegenbijz", "zwak2", "zwak2"]], "(2♥) > 4♥": [["tegenbijz", "zwak2", "zwak2"]], "(2♠) > dbl": [["tegenbijz", "zwak2", "zwak2"]], "(2♠) > 2SA": [["tegenbijz", "zwak2", "zwak2"]], "(2♠) > 3♣": [["tegenbijz", "zwak2", "zwak2"]], "(2♠) > 3♦": [["tegenbijz", "zwak2", "zwak2"]], "(2♠) > 3♥": [["tegenbijz", "zwak2", "zwak2"]], "(2♠) > 4♣": [["tegenbijz", "zwak2", "zwak2"]], "(2♠) > 4♦": [["tegenbijz", "zwak2", "zwak2"]], "(2♠) > 4♠": [["tegenbijz", "zwak2", "zwak2"]], "(1♣) > dbl > 1♦": [["tegen1", "infodbl", "infodbl"]], "(1♣) > dbl > 1♥": [["tegen1", "infodbl", "infodbl"]], "(1♣) > dbl > 1♠": [["tegen1", "infodbl", "infodbl"]], "(1♣) > dbl > 1♦ > pas": [["tegen1", "infodbl", "infodbl"]], "(1♣) > dbl > 1♥ > pas": [["tegen1", "infodbl", "infodbl"]], "(1♣) > dbl > 1♠ > pas": [["tegen1", "infodbl", "infodbl"]], "(1♦) > dbl > 2♣": [["tegen1", "infodbl", "infodbl"]], "(1♦) > dbl > 1♥": [["tegen1", "infodbl", "infodbl"]], "(1♦) > dbl > 1♠": [["tegen1", "infodbl", "infodbl"]], "(1♦) > dbl > 2♣ > pas": [["tegen1", "infodbl", "infodbl"]], "(1♦) > dbl > 1♥ > pas": [["tegen1", "infodbl", "infodbl"]], "(1♦) > dbl > 1♠ > pas": [["tegen1", "infodbl", "infodbl"]], "(1♥) > dbl > 2♣": [["tegen1", "infodbl", "infodbl"]], "(1♥) > dbl > 2♦": [["tegen1", "infodbl", "infodbl"]], "(1♥) > dbl > 1♠": [["tegen1", "infodbl", "infodbl"]], "(1♥) > dbl > 2♣ > pas": [["tegen1", "infodbl", "infodbl"]], "(1♥) > dbl > 2♦ > pas": [["tegen1", "infodbl", "infodbl"]], "(1♥) > dbl > 1♠ > pas": [["tegen1", "infodbl", "infodbl"]], "(1♠) > dbl > 2♣": [["tegen1", "infodbl", "infodbl"]], "(1♠) > dbl > 2♦": [["tegen1", "infodbl", "infodbl"]], "(1♠) > dbl > 2♥": [["tegen1", "infodbl", "infodbl"]], "(1♠) > dbl > 2♣ > pas": [["tegen1", "infodbl", "infodbl"]], "(1♠) > dbl > 2♦ > pas": [["tegen1", "infodbl", "infodbl"]], "(1♠) > dbl > 2♥ > pas": [["tegen1", "infodbl", "infodbl"]], "(1♣) > 1♦ > pas": [["tegen1", "navolg", ""]], "(1♣) > 1♥ > pas": [["tegen1", "navolg", ""]], "(1♣) > 1♠ > pas": [["tegen1", "navolg", ""]], "(1♦) > 1♥ > pas": [["tegen1", "navolg", ""]], "(1♦) > 1♠ > pas": [["tegen1", "navolg", ""]], "(1♥) > 1♠ > pas": [["tegen1", "navolg", ""]], "(1♣) > 1SA > 2♦ > pas": [["tegen1", "raptor", "raptor"]], "(1♣) > 1SA > 2♥ > pas": [["tegen1", "raptor", "raptor"]], "(1♣) > 1SA > 2♥ > 2♠": [["tegen1", "raptor", "raptor"]], "(1♣) > 1SA > 2♥ > 2♠ > pas": [["tegen1", "raptor", "raptor"]], "(1♣) > 1SA > 2♦": [["tegen1", "raptor", "raptor"]], "(1♣) > 1SA > 2♥": [["tegen1", "raptor", "raptor"]], "(1♦) > 1SA > 2♣ > pas": [["tegen1", "raptor", "raptor"]], "(1♦) > 1SA > 2♥ > pas": [["tegen1", "raptor", "raptor"]], "(1♦) > 1SA > 2♥ > 2♠": [["tegen1", "raptor", "raptor"]], "(1♦) > 1SA > 2♥ > 2♠ > pas": [["tegen1", "raptor", "raptor"]], "(1♦) > 1SA > 2♣": [["tegen1", "raptor", "raptor"]], "(1♦) > 1SA > 2♥": [["tegen1", "raptor", "raptor"]], "(1♥) > 1SA > 2♠ > pas": [["tegen1", "raptor", "raptor"]], "(1♥) > 1SA > 2♣ > pas": [["tegen1", "raptor", "raptor"]], "(1♥) > 1SA > 2♣ > 2♦": [["tegen1", "raptor", "raptor"]], "(1♥) > 1SA > 2♣ > 2♦ > pas": [["tegen1", "raptor", "raptor"]], "(1♥) > 1SA > 2♠": [["tegen1", "raptor", "raptor"]], "(1♥) > 1SA > 2♣": [["tegen1", "raptor", "raptor"]], "(1♠) > 1SA > 2♥ > pas": [["tegen1", "raptor", "raptor"]], "(1♠) > 1SA > 2♣ > pas": [["tegen1", "raptor", "raptor"]], "(1♠) > 1SA > 2♣ > 2♦": [["tegen1", "raptor", "raptor"]], "(1♠) > 1SA > 2♣ > 2♦ > pas": [["tegen1", "raptor", "raptor"]], "(1♠) > 1SA > 2♥": [["tegen1", "raptor", "raptor"]], "(1♠) > 1SA > 2♣": [["tegen1", "raptor", "raptor"]], "(1SA sterk) > 2♣ > 2♥": [["tegenbijz", "landy", "landy"]], "(1SA sterk) > 2♣ > 2♠": [["tegenbijz", "landy", "landy"]], "(1SA sterk) > 2♣ > 2♦": [["tegenbijz", "landy", "landy"]], "(1SA sterk) > 2♣ > 3♥": [["tegenbijz", "landy", "landy"]], "(1SA sterk) > 2♣ > 3♠": [["tegenbijz", "landy", "landy"]], "(1SA sterk) > 2♣ > 2♦ > 2♥": [["tegenbijz", "landy", "landy"]], "(1SA sterk) > 2♣ > 2♦ > 2♠": [["tegenbijz", "landy", "landy"]], "(1SA sterk) > 2♣ > 2♥ > pas": [["tegenbijz", "landy", "landy"]], "(1SA sterk) > 2♣ > 2♦ > 2♥ > pas": [["tegenbijz", "landy", "landy"]], "(1SA sterk) > 2♣ > 2♠ > pas": [["tegenbijz", "landy", "landy"]], "(1SA sterk) > 2♣ > 2♦ > 2♠ > pas": [["tegenbijz", "landy", "landy"]], "(1SA sterk) > 2♦ > 2♥": [["tegenbijz", "landy", "landy"]], "(1SA sterk) > 2♦ > 2♠": [["tegenbijz", "landy", "landy"]], "(1SA sterk) > 2♦ > 2SA": [["tegenbijz", "landy", "landy"]], "(1SA sterk) > 2♦ > 2♥ > pas": [["tegenbijz", "landy", "landy"]], "(1SA sterk) > 2♦ > 2♥ > 2♠": [["tegenbijz", "landy", "landy"]], "(1SA sterk) > 2♦ > 2♥ > 2♠ > pas": [["tegenbijz", "landy", "landy"]], "(1SA sterk) > 2♦ > 2♠ > pas": [["tegenbijz", "landy", "landy"]], "(1SA sterk) > 2♥ > pas": [["tegenbijz", "landy", "landy"]], "(1SA sterk) > 2♥ > 3♥": [["tegenbijz", "landy", "landy"]], "(1SA sterk) > 2♥ > 2SA": [["tegenbijz", "landy", "landy"]], "(1SA sterk) > 2♥ > 3♣": [["tegenbijz", "landy", "landy"]], "(1SA sterk) > 2♥ > 3♣ > pas": [["tegenbijz", "landy", "landy"]], "(1SA sterk) > 2♥ > 3♣ > 3♦": [["tegenbijz", "landy", "landy"]], "(1SA sterk) > 2♥ > 3♣ > 3♦ > pas": [["tegenbijz", "landy", "landy"]], "(1SA sterk) > 2♠ > pas": [["tegenbijz", "landy", "landy"]], "(1SA sterk) > 2♠ > 3♠": [["tegenbijz", "landy", "landy"]], "(1SA sterk) > 2♠ > 2SA": [["tegenbijz", "landy", "landy"]], "(1SA sterk) > 2♠ > 3♣": [["tegenbijz", "landy", "landy"]], "(1SA sterk) > 2♠ > 3♣ > pas": [["tegenbijz", "landy", "landy"]], "(1SA sterk) > 2♠ > 3♣ > 3♦": [["tegenbijz", "landy", "landy"]], "(1SA sterk) > 2♠ > 3♣ > 3♦ > pas": [["tegenbijz", "landy", "landy"]], "(1SA sterk) > 2SA > 3♣": [["tegenbijz", "landy", "landy"]], "(1SA sterk) > 2SA > 3♦": [["tegenbijz", "landy", "landy"]], "(1SA sterk) > 2SA > 3♣ > pas": [["tegenbijz", "landy", "landy"]], "(1SA sterk) > 2SA > 3♦ > pas": [["tegenbijz", "landy", "landy"]], "(2♦ zwak) > dbl > 2♥": [["tegenbijz", "zwak2", "zwak2"]], "(2♦ zwak) > dbl > 2♠": [["tegenbijz", "zwak2", "zwak2"]], "(2♦ zwak) > dbl > 2SA": [["tegenbijz", "zwak2", "zwak2"]], "(2♦ zwak) > dbl > 3♣": [["tegenbijz", "zwak2", "zwak2"]], "(2♦ zwak) > dbl > 3♥": [["tegenbijz", "zwak2", "zwak2"]], "(2♦ zwak) > dbl > 3♠": [["tegenbijz", "zwak2", "zwak2"]], "(2♦ zwak) > dbl > 3SA": [["tegenbijz", "zwak2", "zwak2"]], "(2♦ zwak) > dbl > 2♥ > pas": [["tegenbijz", "zwak2", "zwak2"]], "(2♦ zwak) > dbl > 2♠ > pas": [["tegenbijz", "zwak2", "zwak2"]], "(2♦ zwak) > dbl > 3SA > pas": [["tegenbijz", "zwak2", "zwak2"]], "(2♦ zwak) > dbl > 2SA > 3♣": [["tegenbijz", "zwak2", "zwak2"]], "(2♦ zwak) > dbl > 2SA > 3♣ > pas": [["tegenbijz", "zwak2", "zwak2"]], "(2♦ zwak) > dbl > 2SA > 3♣ > 3SA": [["tegenbijz", "zwak2", "zwak2"]], "(2♦ zwak) > dbl > 2SA > 3♣ > 3SA > pas": [["tegenbijz", "zwak2", "zwak2"]], "(2♦ zwak) > 2♥ > pas": [["tegenbijz", "zwak2", "zwak2"]], "(2♦ zwak) > 2♥ > 2SA": [["tegenbijz", "zwak2", "zwak2"]], "(2♦ zwak) > 2♥ > 3SA": [["tegenbijz", "zwak2", "zwak2"]], "(2♦ zwak) > 2♥ > 3SA > pas": [["tegenbijz", "zwak2", "zwak2"]], "(2♦ zwak) > 2♠ > pas": [["tegenbijz", "zwak2", "zwak2"]], "(2♦ zwak) > 2♠ > 2SA": [["tegenbijz", "zwak2", "zwak2"]], "(2♦ zwak) > 2♠ > 3SA": [["tegenbijz", "zwak2", "zwak2"]], "(2♦ zwak) > 2♠ > 3SA > pas": [["tegenbijz", "zwak2", "zwak2"]], "(2♥) > dbl > 2♠": [["tegenbijz", "zwak2", "zwak2"]], "(2♥) > dbl > 2SA": [["tegenbijz", "zwak2", "zwak2"]], "(2♥) > dbl > 3♣": [["tegenbijz", "zwak2", "zwak2"]], "(2♥) > dbl > 3♦": [["tegenbijz", "zwak2", "zwak2"]], "(2♥) > dbl > 3♠": [["tegenbijz", "zwak2", "zwak2"]], "(2♥) > dbl > 3SA": [["tegenbijz", "zwak2", "zwak2"]], "(2♥) > dbl > 2♠ > pas": [["tegenbijz", "zwak2", "zwak2"]], "(2♥) > dbl > 3SA > pas": [["tegenbijz", "zwak2", "zwak2"]], "(2♥) > dbl > 2SA > 3♣": [["tegenbijz", "zwak2", "zwak2"]], "(2♥) > dbl > 2SA > 3♣ > pas": [["tegenbijz", "zwak2", "zwak2"]], "(2♥) > dbl > 2SA > 3♣ > 3♦": [["tegenbijz", "zwak2", "zwak2"]], "(2♥) > dbl > 2SA > 3♣ > 3SA": [["tegenbijz", "zwak2", "zwak2"]], "(2♥) > dbl > 2SA > 3♣ > 3♦ > pas": [["tegenbijz", "zwak2", "zwak2"]], "(2♥) > dbl > 2SA > 3♣ > 3SA > pas": [["tegenbijz", "zwak2", "zwak2"]], "(2♥) > 2♠ > pas": [["tegenbijz", "zwak2", "zwak2"]], "(2♥) > 2♠ > 2SA": [["tegenbijz", "zwak2", "zwak2"]], "(2♥) > 2♠ > 3SA": [["tegenbijz", "zwak2", "zwak2"]], "(2♥) > 2♠ > 3SA > pas": [["tegenbijz", "zwak2", "zwak2"]], "(2♠) > dbl > 2SA": [["tegenbijz", "zwak2", "zwak2"]], "(2♠) > dbl > 3♣": [["tegenbijz", "zwak2", "zwak2"]], "(2♠) > dbl > 3♦": [["tegenbijz", "zwak2", "zwak2"]], "(2♠) > dbl > 3♥": [["tegenbijz", "zwak2", "zwak2"]], "(2♠) > dbl > 3SA": [["tegenbijz", "zwak2", "zwak2"]], "(2♠) > dbl > 3SA > pas": [["tegenbijz", "zwak2", "zwak2"]], "(2♠) > dbl > 2SA > 3♣": [["tegenbijz", "zwak2", "zwak2"]], "(2♠) > dbl > 2SA > 3♣ > pas": [["tegenbijz", "zwak2", "zwak2"]], "(2♠) > dbl > 2SA > 3♣ > 3♦": [["tegenbijz", "zwak2", "zwak2"]], "(2♠) > dbl > 2SA > 3♣ > 3♥": [["tegenbijz", "zwak2", "zwak2"]], "(2♠) > dbl > 2SA > 3♣ > 3SA": [["tegenbijz", "zwak2", "zwak2"]], "(2♠) > dbl > 2SA > 3♣ > 3♦ > pas": [["tegenbijz", "zwak2", "zwak2"]], "(2♠) > dbl > 2SA > 3♣ > 3♥ > pas": [["tegenbijz", "zwak2", "zwak2"]], "(2♠) > dbl > 2SA > 3♣ > 3SA > pas": [["tegenbijz", "zwak2", "zwak2"]]},stop=["c:inverted", "c:relay", "t:hoog/na1s", "t:hoog/relay", "t:laag/inverted", "t:laag/invertedna", "t:sa/tweehoog"];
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
