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
const f41=(h_)=>((gelijk(h_.q,[6,3,2,2])) && (max(h_.S,h_.H)<=3));
const f42=(h_)=>{return ((14<=h_.p && h_.p<=17) && ((h_.bal && !((max(h_.S,h_.H)>=5) && (min(h_.S,h_.H)>=4))) || (waar(true) && f41(h_))));};
const f43=(h_)=>((gelijk(h_.H,5)) && (h_.p<=15));
const f44=(h_)=>((gelijk(h_.H,5)) && (h_.p>=16));
const f45=(h_)=>((gelijk(h_.S,5)) && (h_.p<=15));
const f46=(h_)=>((gelijk(h_.S,5)) && (h_.p>=16));
const f47=(h_)=>(gelijk(h_.H,4));
const f48=(h_)=>((gelijk(h_.S,4)) && (h_.H<4));
const f49=(h_)=>f3(h_);
const f50=(h_)=>(op(op(P,"1SA"),0)(h_) && (gelijk((()=>{const u=[];for(const r_ of op(op(P,"1SA"),1))if(waar(op(r_,1)(h_)))u.push(op(r_,0));return u})(),["2♣"])));
const f51=(h_)=>((gelijk(h_.H,5)) && (gelijk(h_.S,4)) && (h_.p<=7));
const f52=(h_)=>((gelijk(h_.S,5)) && (gelijk(h_.H,4)) && (h_.p<=7));
const f53=(h_)=>((max(h_.S,h_.H)<5) && (h_.p>=8));
const f54=(h_,M_="♥")=>(f15(h_) && (gelijk(h_.n(M_),5)) && (8<=h_.p && h_.p<=9));
const f55=(h_,M_="♠")=>(f15(h_) && (gelijk(h_.n(M_),5)) && (8<=h_.p && h_.p<=9));
const f56=(h_)=>(h_.p<8);
const f57=(h_)=>((h_.H>=4) && (h_.p>=8));
const f58=(h_)=>((gelijk(h_.S,4)) && (h_.H<4) && (h_.p>=8));
const f59=(h_)=>(f3(h_) && (h_.p>=8));
const f60=(h_)=>((h_.S>=4) && (h_.p>=8));
const f61=(h_)=>((h_.S<4) && (h_.p>=8));
const f62=(h_,f_=f3)=>(f42(h_) && f_(h_));
const f63=(h_)=>(h_.p<=15);
const f64=(h_)=>(gelijk(h_.p,17));
const f65=(h_,f_=f47)=>(f42(h_) && f_(h_));
const f66=(h_,f_=f48)=>(f42(h_) && f_(h_));
const f67=(h_)=>(f42(h_) && (gelijk(h_.H,4)));
const f68=(h_)=>((gelijk(h_.S,4)) && f63(h_));
const f69=(h_)=>((gelijk(h_.S,4)) && f64(h_));
const f70=(h_)=>((h_.S<4) && f63(h_));
const f71=(h_)=>((h_.S<4) && f64(h_));
const f72=(h_,M_="♥")=>((gelijk(h_.n(M_),4)) && (gelijk(h_.p,17)));
const f73=(h_,M_="♥")=>!((gelijk(h_.n(M_),4)) && (gelijk(h_.p,17)));
const f74=(h_)=>((h_.p<=14) && (som((()=>{const u=[];for(const x_ of h_.l)u.push((x_>=5));return u})())<=1) && (max(h_.l)<=7));
const f75=(h_,M_="♥")=>(f74(h_) && (5<=h_.n(M_) && h_.n(M_)<=6) && (h_.n(op({"♥":"♠","♠":"♥"},M_))<4));
const f76=(h_)=>(h_.p<=7);
const f77=(h_,M_="♥")=>((gelijk(h_.n(M_),5)) && (8<=h_.p && h_.p<=9));
const f78=(h_,M_="♥")=>((gelijk(h_.n(M_),5)) && (h_.p>=10));
const f79=(h_,M_="♥")=>((gelijk(h_.n(M_),6)) && (8<=h_.p && h_.p<=9));
const f80=(h_,M_="♥")=>((gelijk(h_.n(M_),6)) && (h_.p>=10));
const f81=(h_,M_="♠")=>((gelijk(h_.n(M_),4)) && (gelijk(h_.p,17)));
const f82=(h_,M_="♠")=>!((gelijk(h_.n(M_),4)) && (gelijk(h_.p,17)));
const f83=(h_,M_="♠")=>(f74(h_) && (5<=h_.n(M_) && h_.n(M_)<=6) && (h_.n(op({"♥":"♠","♠":"♥"},M_))<4));
const f84=(h_,M_="♠")=>((gelijk(h_.n(M_),5)) && (8<=h_.p && h_.p<=9));
const f85=(h_,M_="♠")=>((gelijk(h_.n(M_),5)) && (h_.p>=10));
const f86=(h_,M_="♠")=>((gelijk(h_.n(M_),6)) && (8<=h_.p && h_.p<=9));
const f87=(h_,M_="♠")=>((gelijk(h_.n(M_),6)) && (h_.p>=10));
const f88=(h_,s_)=>((h_.n(s_)>=3) && waar(snij(uniek(h_.k(s_)),uniek("AHV"))));
const f89=(h_)=>f88(h_,"♣");
const f90=(h_)=>!waar(f88(h_,"♣"));
const f91=(h_)=>f88(h_,"♦");
const f92=(h_)=>!waar(f88(h_,"♦"));
const f93=(h_)=>(gelijk(h_.H,5));
const f94=(h_)=>(gelijk(h_.S,5));
const f95=(h_)=>f1(h_);
const f96=(h_)=>(f74(h_) && (h_.p>=10) && f1(h_) && (max(h_.l)<6));
const f97=(h_)=>((gelijk(h_.H,4)) && (h_.S<4));
const f98=(h_)=>(gelijk(h_.S,h_.H) && gelijk(h_.H,4));
const f99=(h_)=>((20<=h_.p && h_.p<=22) && ((h_.bal && !((max(h_.S,h_.H)>=5) && (min(h_.S,h_.H)>=4))) || (waar(true) && f41(h_))));
const f100=(h_)=>((5<=h_.p && h_.p<=9) && (max(h_.S,h_.H)<5) && (max(h_.l)<((waar(true) && (h_.p<=7))?7:6)));
const f101=(h_)=>(waar(true) && (max(h_.l)>=6) && (h_.p>=8));
const f102=(h_)=>((h_.p<=11) && (som((()=>{const u=[];for(const x_ of h_.l)u.push((x_>=5));return u})())<=1) && ((h_.p<=9) || f101(h_)));
const f103=(h_)=>((h_.p<=4) && (max(h_.S,h_.H)<5) && (max(h_.D,h_.C)<6));
const f104=(h_)=>((h_.p>=5) && (max(h_.S,h_.H)<5) && (max(h_.D,h_.C)<((waar(true) && (h_.p<=7))?7:6)));
const f105=(h_)=>((h_.H>=5) && (h_.S<4) && !waar(f101(h_)));
const f106=(h_)=>((h_.S>=5) && (h_.H<4) && !waar(f101(h_)));
const f107=(h_)=>((h_.p<=4) && (max(h_.D,h_.C)>=6) && f3(h_));
const f108=(h_)=>((gelijk(h_.S,5)) && (gelijk(h_.H,4)) && (h_.p>=5));
const f109=(h_,s_="♦")=>((gelijk(h_.n(s_),6)) && (h_.p>=8) && alle((()=>{const u=[];for(const x_ of "♠♥")if((!gelijk(x_,s_)))u.push((h_.n(x_)<4));return u})()));
const f110=(h_,s_="♥")=>((gelijk(h_.n(s_),6)) && (h_.p>=8) && alle((()=>{const u=[];for(const x_ of "♠♥")if((!gelijk(x_,s_)))u.push((h_.n(x_)<4));return u})()));
const f111=(h_,s_="♠")=>((gelijk(h_.n(s_),6)) && (h_.p>=8) && alle((()=>{const u=[];for(const x_ of "♠♥")if((!gelijk(x_,s_)))u.push((h_.n(x_)<4));return u})()));
const f112=(h_)=>((gelijk(h_.C,6)) && f3(h_) && (h_.D<5));
const f113=(h_,e_=[f102,[["pas",f103,"0-4 pt. zonder lange kleur: passen."],["3♣",f104,"5-9 pt. zonder 5 krt. hoog: via 3♣. Direct 3SA zou 5 krt. ♠ en 4 krt. ♥ tonen."],["3♦",f105,"5+ krt. ♥: Jacoby op 3-niveau, met elke kracht."],["3♥",f106,"5+ krt. ♠: Jacoby op 3-niveau, met elke kracht."],["3♠",f107,"0-4 pt. met een 6 krt. ♣ of ♦: partner biedt 4♣, jij past of corrigeert naar 4♦."],["3SA",f108,"Precies 5 krt. ♠ en 4 krt. ♥ met 5-9 pt."],["4♣",f109,"6 krt. ♦ en 8+ pt.: sleminteresse. Met 4♣ laat je openaar ♦ zien."],["4♦",f110,"6 krt. ♥ en 8+ pt.: sleminteresse. Met 4♦ laat je openaar ♥ zien."],["4♥",f111,"6 krt. ♠ en 8+ pt.: sleminteresse. Met 4♥ laat je openaar ♠ zien."]]])=>(op(e_,0)(h_) || (f112(h_) && ((waar(true)?8:5)<=h_.p && h_.p<=9)));
const f114=(h_)=>(h_.bal && f3(h_) && (max(h_.D,h_.C)<=5));
const f115=(h_,f_=f113,vl_=f114)=>(f_(h_) || (vl_(h_) && (10<=h_.p && h_.p<=15)));
const f116=(h_,f_=f103,vl_=f114)=>(!(vl_(h_) && (h_.p>=10)) && f_(h_));
const f117=(h_,f_=f104,vl_=f114)=>(!(vl_(h_) && (h_.p>=10)) && f_(h_));
const f118=(h_,f_=f105,vl_=f114)=>(!(vl_(h_) && (h_.p>=10)) && f_(h_));
const f119=(h_,f_=f106,vl_=f114)=>(!(vl_(h_) && (h_.p>=10)) && f_(h_));
const f120=(h_,f_=f107,vl_=f114)=>(!(vl_(h_) && (h_.p>=10)) && f_(h_));
const f121=(h_,f_=f108,vl_=f114)=>(!(vl_(h_) && (h_.p>=10)) && f_(h_));
const f122=(h_,f_=f109,vl_=f114)=>(!(vl_(h_) && (h_.p>=10)) && f_(h_));
const f123=(h_,f_=f110,vl_=f114)=>(!(vl_(h_) && (h_.p>=10)) && f_(h_));
const f124=(h_,f_=f111,vl_=f114)=>(!(vl_(h_) && (h_.p>=10)) && f_(h_));
const f125=(h_)=>(f112(h_) && ((waar(true)?8:5)<=h_.p && h_.p<=9));
const f126=(h_,f_=f125,vl_=f114)=>(!(vl_(h_) && (h_.p>=10)) && f_(h_));
const f127=(h_)=>plus("6 krt. ♣: via 3♠. ",((h_.p>=8)?"Na 4♣ laat je met 4♥ je sleminteresse zien.":"Na 4♣ van openaar pas je."));
const f128=(h_,vl_=f114)=>(vl_(h_) && (10<=h_.p && h_.p<=11));
const f129=(h_,vl_=f114)=>(vl_(h_) && (h_.p>=12));
const f130=(h_)=>(h_.C>=6);
const f131=(h_)=>(h_.D>=6);
const f132=(h_,e_=[f107,[["pas",f130,"♣ is je lange kleur: passen."],["4♦",f131,"♦ is je lange kleur: corrigeren."]]])=>(op(e_,0)(h_) || (f112(h_) && ((waar(true)?8:5)<=h_.p && h_.p<=9)));
const f133=(h_)=>((h_.C>=6) && (h_.p<=7));
const f134=(h_)=>(f112(h_) && (h_.p>=8));
const f135=(h_)=>((gelijk(h_.H,4)) && (gelijk(h_.p,22)));
const f136=(h_)=>!((gelijk(h_.H,4)) && (gelijk(h_.p,22)));
const f137=(h_)=>((h_.p<=18) && (max(h_.l)<=7));
const f138=(h_)=>(((4<=h_.H && h_.H<=5) || (waar(true) && (h_.H>=6) && (h_.p>=11))) && (h_.S<4) && (h_.p>=6) && !((h_.p>=12) && (h_.n("♦")>=5)));
const f139=(h_)=>plus("4+ krt. ♥ en 6+ pt.",((h_.H>=6)?" De sprong naar 2♥ is hooguit 10 pt.":(((gelijk("♣","♣")) && (h_.D>h_.H))?" Je ♦ zijn langer, maar onder 12 pt. gaat de hoge kleur voor (Walsh).":plus(plus(" Een hoge kleur gaat voor steun in ","♣")," of SA."))));
const f140=(h_)=>(((4<=h_.S && h_.S<=5) || (waar(true) && (h_.S>=6) && (h_.p>=11))) && (h_.H<4) && (h_.p>=6) && !((h_.p>=12) && (h_.n("♦")>=5)));
const f141=(h_)=>plus("4+ krt. ♠ en 6+ pt.",((h_.S>=6)?" De sprong naar 2♠ is hooguit 10 pt.":(((gelijk("♣","♣")) && (h_.D>h_.S))?" Je ♦ zijn langer, maar onder 12 pt. gaat de hoge kleur voor (Walsh).":plus(plus(" Een hoge kleur gaat voor steun in ","♣")," of SA."))));
const f142=(h_)=>((h_.H>=6) && (h_.S<4) && (6<=h_.p && h_.p<=(waar(true)?10:11)));
const f143=(h_)=>((h_.S>=6) && (h_.H<4) && (6<=h_.p && h_.p<=(waar(true)?10:11)));
const f144=(h_)=>((h_.p>=12) && (h_.D>=5) && (gelijk(max(h_.S,h_.H),4)) && (min(h_.S,h_.H)<4));
const f145=(h_)=>((h_.p>=16) && f3(h_));
const f146=(h_)=>((h_.D>=6) && f3(h_) && (6<=h_.p && h_.p<=11));
const f147=(h_)=>(f3(h_) && (h_.C>=4) && (6<=h_.p && h_.p<=10));
const f148=(h_)=>(f3(h_) && (h_.D<4) && (h_.C>=5) && (11<=h_.p && h_.p<=12));
const f149=(h_)=>(f3(h_) && (h_.C>=5) && (h_.p<=5));
const f150=(h_)=>(f3(h_) && h_.bal && (h_.C<=4) && (h_.D<=4) && (13<=h_.p && h_.p<=15));
const f151=(h_,o_="♦")=>((gelijk(h_.S,h_.H) && gelijk(h_.H,4)) && (h_.p>=6) && !((h_.p>=12) && (h_.n(o_)>=5)));
const f152=(h_)=>(f3(h_) && (6<=h_.p && h_.p<=10) && (4<=h_.D && h_.D<=5) && (h_.C<4));
const f153=(h_)=>(f3(h_) && h_.bal && (h_.C<=4) && (11<=h_.p && h_.p<=12));
const f154=(h_)=>((h_.p<=5) && (max(h_.l)<=5) && (op(h_.q,1)<5));
const f155=(h_)=>(f154(h_) && (h_.C<5) && f3(h_));
const f156=(h_)=>[h_.p," pt. is te weinig om te antwoorden: passen. Voor 1♦ heb je minstens 6 pt. nodig."].join('');
const f157=(h_,m_="♣")=>((h_.p<=5) && (gelijk(max(h_.S,h_.H),6)) && (op(h_.q,1)<5) && (h_.n(m_)<4));
const f158=(h_)=>[h_.p," pt. is te weinig om te antwoorden, ook met een 6 krt.: passen. De sprong naar 2♥ of 2♠ is 6-10 pt."].join('');
const f159=(h_)=>(((4<=h_.H && h_.H<=5) || (waar(true) && (h_.H>=6) && (h_.p>=11))) && (h_.S<4) && (h_.p>=6) && !((h_.p>=12) && (h_.n("♣")>=5)));
const f160=(h_)=>plus("4+ krt. ♥ en 6+ pt.",((h_.H>=6)?" De sprong naar 2♥ is hooguit 10 pt.":(((gelijk("♦","♣")) && (h_.D>h_.H))?" Je ♦ zijn langer, maar onder 12 pt. gaat de hoge kleur voor (Walsh).":plus(plus(" Een hoge kleur gaat voor steun in ","♦")," of SA."))));
const f161=(h_)=>(((4<=h_.S && h_.S<=5) || (waar(true) && (h_.S>=6) && (h_.p>=11))) && (h_.H<4) && (h_.p>=6) && !((h_.p>=12) && (h_.n("♣")>=5)));
const f162=(h_)=>plus("4+ krt. ♠ en 6+ pt.",((h_.S>=6)?" De sprong naar 2♠ is hooguit 10 pt.":(((gelijk("♦","♣")) && (h_.D>h_.S))?" Je ♦ zijn langer, maar onder 12 pt. gaat de hoge kleur voor (Walsh).":plus(plus(" Een hoge kleur gaat voor steun in ","♦")," of SA."))));
const f163=(h_)=>((h_.C>=5) && f3(h_) && (h_.D<4) && (10<=h_.p && h_.p<=15));
const f164=(h_)=>((h_.C>=5) && (h_.p>=12) && (gelijk(max(h_.S,h_.H),4)) && (min(h_.S,h_.H)<4));
const f165=(h_)=>(f3(h_) && (h_.C<=5) && (6<=h_.p && h_.p<=10));
const f166=(h_)=>(f3(h_) && (h_.D>=4) && (h_.C<5) && (11<=h_.p && h_.p<=12));
const f167=(h_)=>(f3(h_) && (h_.D>=4) && (h_.p<=5));
const f168=(h_)=>(f3(h_) && h_.bal && (h_.D<4) && (h_.C<=4) && (11<=h_.p && h_.p<=12));
const f169=(h_)=>(f3(h_) && h_.bal && (h_.C<=4) && (h_.D<4) && (13<=h_.p && h_.p<=15));
const f170=(h_,o_="♣")=>((gelijk(h_.S,h_.H) && gelijk(h_.H,4)) && (h_.p>=6) && !((h_.p>=12) && (h_.n(o_)>=5)));
const f171=(h_)=>((h_.C>=6) && f3(h_) && (6<=h_.p && h_.p<=9));
const f172=(h_,m_="♦")=>((h_.p<=5) && (gelijk(max(h_.S,h_.H),6)) && (op(h_.q,1)<5) && (h_.n(m_)<4));
const f173=(h_)=>((h_.p>=12) && (max(h_.S,h_.H)<=4) && (h_.C>=4) && (h_.C>h_.D) && !waar(f42(h_)));
const f174=(h_)=>(f173(h_) && (h_.p<=15));
const f175=(h_)=>{return !((gelijk(h_.D,h_.C) && h_.C>=4) || ((gelijk(h_.p,19)) && h_.bal && (h_.D<4)));};
const f176=(h_,f_=f174)=>(f175(h_) && f_(h_));
const f177=(k_)=>{var n_=min(3,len(k_));var t_=((len(k_)>=3)?uniek(k_.slice(undefined,3)):uniek(k_));if((n_>=3)){return (3-len(snij(t_,uniek("AHV"))));}if((gelijk(n_,2))){return (2-len(snij(t_,uniek("AH"))));}return ((zit(k_,["","A"]))?0:1);};
const f178=(h_,kw_)=>{var M_=((h_.S>h_.H)?"♠":"♥");var nodig_=(waar(kw_)?7:6);var zij_=(()=>{const u=[];for(const s_ of "♠♥♦♣")if((!gelijk(s_,M_)))u.push(h_.k(s_));return u})();var zeker_=plus((7-f177(h_.k(M_))),som((()=>{const u=[];for(const k_ of zij_)u.push(((zit("A",k_))?((zit("H",k_))?2:1):0));return u})()));var kans_=som((()=>{const u=[];for(const k_ of zij_)u.push(((len(k_)>1) && ((zit("H",k_)) || (zit("V",k_)))));return u})());return ((zeker_>=nodig_)?plus("3",M_):((plus(zeker_,kans_)<nodig_)?"pas":null));};
const f179=(h_,kw_)=>{var [p_,S_,H_,D_,C_]=[h_.p,h_.S,h_.H,h_.D,h_.C];if((waar(true) && (gelijk(max(S_,H_),7)) && (gelijk(h_.q,[7,2,2,2])) && (gelijk(p_,10)))){return f178(h_,kw_);}if((waar(true) && (gelijk(max(S_,H_),6)) && (gelijk(max(D_,C_),5)) && (gelijk(p_,9)))){return ((S_>H_)?"1♠":"1♥");}if((waar(true) && (gelijk(max(S_,H_),7)) && (min(S_,H_)<4) && (max(D_,C_)<5) && (5<=p_ && p_<=9) && !waar(h_.r20))){return f178(h_,kw_);}if((waar(true) && (max(S_,H_)>=7))){if(((gelijk(max(S_,H_),7)) && (min(S_,H_)<4) && (max(D_,C_)<5) && (9<=p_ && p_<=11))){if(waar(h_.r20)){return ((S_>H_)?"1♠":"1♥");}if((!waar(kw_) && !waar(true))){return ((S_>H_)?"3♠":"3♥");}}return null;}if(((6<=p_ && p_<=10) && (S_>=4) && (H_>=4) && (plus(S_,H_)<=9))){return "2♣";}if(((max(S_,H_)>=6) && (min(S_,H_)<4) && (9<=p_ && p_<=11) && (max(D_,C_)<5))){return "2♦";}if(((max(h_.l)>=7) || (p_>22) || (zit(p_,[18,19])))){return null;}if(waar(f42(h_))){return "1SA";}if(waar(f99(h_))){return "2SA";}if((p_>=20)){return null;}if(((p_>=12) || ((p_>=10) && h_.r20))){if((max(S_,H_)>=5)){return ((gelijk(S_,H_))?(waar(true)?"1♠":null):((S_>H_)?"1♠":"1♥"));}if(((D_>=4) && ((D_>C_) || (waar(true) && (gelijk(D_,C_)))))){return "1♦";}if((C_>D_)){return "1♣";}return null;}if(((max(S_,H_)>=5) && (min(S_,H_)<4) && (max(D_,C_)<5))){var M_=((S_>H_)?"♠":"♥");if((gelijk(max(S_,H_),5))){return (waar((waar(kw_)?(10<=p_ && p_<=11):(6<=p_ && p_<=11)))?plus("2",M_):((p_<=9)?"pas":null));}if((p_<=8)){return ((!waar(kw_) && (p_>=6))?plus("2",M_):((waar(kw_) || (p_<=3))?"pas":null));}return null;}if(((p_<=9) && (max(h_.l)<=5) && (max(S_,H_)<5))){return "pas";}return null;};
const f180=(h_,kw_)=>{if(((zit(h_.p,[18,19])) && (max(h_.l)<7) && (op(h_.q,1)<6))){if(((h_.bal && (gelijk(h_.p,19)) && (h_.D<4) && (max(h_.S,h_.H)<5)) || (true && (gelijk(h_.p,19)) && f41(h_) && (gelijk(h_.C,6))))){return "2SA";}if((max(h_.S,h_.H)>=5)){return ((gelijk(h_.S,h_.H))?(waar(true)?"1♠":null):((h_.S>h_.H)?"1♠":"1♥"));}return (((h_.D>=4) && ((h_.D>h_.C) || (true && (gelijk(h_.D,h_.C)))))?"1♦":((h_.C>h_.D)?"1♣":null));}return f179(h_,kw_);};
const f181=(h_,m_)=>{return ((!zit(f180(h_,0),["1SA","2SA"])) && !((gelijk(m_,"♣")) && (gelijk(h_.D,h_.C) && h_.C>=4)));};
const f182=(h_,f_=f176,m_="♣")=>(f181(h_,m_) && f_(h_));
const f183=(h_,f_=f182,m_="♣")=>(f_(h_) || ((10<=h_.p && h_.p<=11) && (min(h_.l)<=1) && (gelijk(f180(h_,0),plus("1",m_)))));
const f184=(h_)=>(h_.bal && (h_.p<=13) && h_.st("♥") && h_.st("♠"));
const f185=(h_)=>(h_.st("♦") && (h_.nost("♥") || h_.nost("♠")) && (min(h_.l)>=2));
const f186=(h_)=>(h_.st("♥") && alle((()=>{const u=[];for(const y_ of "♦♠")u.push(h_.nost(y_));return u})()) && (min(h_.l)>=2) && (h_.p<=15));
const f187=(h_)=>(h_.st("♠") && alle((()=>{const u=[];for(const y_ of "♦♥")u.push(h_.nost(y_));return u})()) && (min(h_.l)>=2) && (h_.p<=15));
const f188=(h_)=>plus(h_.p,som((()=>{const u=[];for(const x_ of h_.l)u.push(haal({[2]:1,[1]:2,[0]:3},x_,0));return u})()));
const f189=(h_,M_,n_)=>max(0,(plus(h_.n(M_),n_)-8));
const f190=(h_,M_,n_)=>plus(f188(h_),f189(h_,M_,n_));
const f191=(h_,m_="♣",n_=5)=>f190(h_,m_,n_);
const f192=(h_,s_="♦",T_=f191,m_="♣")=>((h_.n(s_)<=1) && (14<=T_(h_) && T_(h_)<=15) && (max(h_.S,h_.H)<=4) && ((gelijk(m_,"♣")) || (h_.C<4)));
const f193=(h_,w_,x_=0)=>{var n_=(()=>{const u=[];for(const [k_,a_] of [[2,"een doubleton"],[1,"een singleton"],[0,"een renonce"]])u.push([som((()=>{const u=[];for(const x_ of h_.l)u.push((gelijk(x_,k_)));return u})()),a_]);return u})();var t_=lijst((()=>{const u=[];for(const [c_,a_] of n_)if(waar(c_))u.push(op({[1]:a_,[2]:plus(a_.replaceAll("een ","twee "),"s"),[3]:plus(a_.replaceAll("een ","drie "),"s")},c_));return u})()).join(" en ");if(waar(x_)){var u_=plus([x_," voor "].join(''),((gelijk(x_,1))?"je extra troef":"je extra troeven"));return plus(plus(plus(plus(["Je telt ",h_.p," pt. plus "].join(''),(waar(t_)?[(f188(h_)-h_.p)," voor ",t_," en "].join(''):"")),u_),[", dus ",plus(f188(h_),x_)," pt. "].join('')),w_);}return plus((waar(t_)?["Je telt ",h_.p," pt. plus ",(f188(h_)-h_.p)," voor ",t_,", dus ",f188(h_)," pt. "].join(''):["Je hebt geen doubleton, singleton of renonce, dus het blijft ",h_.p," pt. "].join('')),w_);};
const f194=(h_,s_="♦",m_="♣",n_=5)=>f193(h_,["Met 14-15 pt. en een singleton of renonce ",s_," is het 3",s_,": splinter."].join(''),f189(h_,m_,n_));
const f195=(h_,s_="♥",T_=f191,m_="♣")=>((h_.n(s_)<=1) && (14<=T_(h_) && T_(h_)<=15) && (max(h_.S,h_.H)<=4) && ((gelijk(m_,"♣")) || (h_.C<4)));
const f196=(h_,s_="♥",m_="♣",n_=5)=>f193(h_,["Met 14-15 pt. en een singleton of renonce ",s_," is het 3",s_,": splinter."].join(''),f189(h_,m_,n_));
const f197=(h_,s_="♠",T_=f191,m_="♣")=>((h_.n(s_)<=1) && (14<=T_(h_) && T_(h_)<=15) && (max(h_.S,h_.H)<=4) && ((gelijk(m_,"♣")) || (h_.C<4)));
const f198=(h_,s_="♠",m_="♣",n_=5)=>f193(h_,["Met 14-15 pt. en een singleton of renonce ",s_," is het 3",s_,": splinter."].join(''),f189(h_,m_,n_));
const f199=(h_)=>((h_.p>=12) && (max(h_.S,h_.H)<=4) && (h_.D>=4) && ((h_.D>h_.C) || (waar(true) && (gelijk(h_.D,h_.C)))) && !waar(f42(h_)));
const f200=(h_)=>(f199(h_) && (h_.p<=15));
const f201=(h_,f_=f200,m_="♦")=>(f181(h_,m_) && f_(h_));
const f202=(h_,f_=f201,m_="♦")=>(f_(h_) || ((10<=h_.p && h_.p<=11) && (min(h_.l)<=1) && (gelijk(f180(h_,0),plus("1",m_)))));
const f203=(h_)=>(h_.st("♥") && h_.nost("♠") && (min(h_.l)>=2) && (h_.C<4));
const f204=(h_)=>(h_.st("♠") && h_.nost("♥") && (min(h_.l)>=2) && (h_.C<4));
const f205=(h_,m_="♦",n_=4)=>f190(h_,m_,n_);
const f206=(h_,s_="♥",T_=f205,m_="♦")=>((h_.n(s_)<=1) && (14<=T_(h_) && T_(h_)<=15) && (max(h_.S,h_.H)<=4) && ((gelijk(m_,"♣")) || (h_.C<4)));
const f207=(h_,s_="♥",m_="♦",n_=4)=>f193(h_,["Met 14-15 pt. en een singleton of renonce ",s_," is het 3",s_,": splinter."].join(''),f189(h_,m_,n_));
const f208=(h_,s_="♠",T_=f205,m_="♦")=>((h_.n(s_)<=1) && (14<=T_(h_) && T_(h_)<=15) && (max(h_.S,h_.H)<=4) && ((gelijk(m_,"♣")) || (h_.C<4)));
const f209=(h_,s_="♠",m_="♦",n_=4)=>f193(h_,["Met 14-15 pt. en een singleton of renonce ",s_," is het 3",s_,": splinter."].join(''),f189(h_,m_,n_));
const f210=(h_)=>(max(h_.l)<=7);
const f211=(h_)=>((h_.n("♣")>=4) && (h_.n("♦")<4) && (((gelijk(h_.n("♠"),4)) && (h_.n("♥")<3) && ((waar(true)?10:11)<=h_.p && h_.p<=17)) || ((gelijk(h_.n("♥"),3)) && (11<=h_.p && h_.p<=12) && (h_.n("♠")<4)) || ((h_.n("♥")>=3) && (16<=h_.p && h_.p<=19) && (h_.n("♠")<4)) || ((h_.n("♣")>=6) && (12<=h_.p && h_.p<=17) && (h_.n("♥")<3) && (h_.n("♠")<4))));
const f212=(h_,f_=f211,M_="♥")=>((h_.n(M_)<3) && f_(h_));
const f213=(h_)=>{if((h_.n("♥")>=3)){return ["Fit in ","♥"," met ",((h_.p<=12)?plus(plus(plus("11-12 pt.: eerst 2","♣"),", later 3"),"♥"):plus(plus(plus("16-19 pt.: eerst 2","♣"),", later 4"),"♥")),"."].join('');}if((gelijk(h_.n("♠"),4))){return ["4 krt. ","♣"," en 4 krt. ","♠"," met 10+ pt.: relay, op zoek naar een fit in ","♠","."].join('');}return ["6+ krt. ","♣"," en 12+ pt.: eerst 2","♣",", later herhaal je de kleur."].join('');};
const f214=(h_)=>((h_.n("♦")>=4) && (h_.n("♣")<4) && (((gelijk(h_.n("♠"),4)) && (h_.n("♥")<3) && ((waar(true)?10:11)<=h_.p && h_.p<=17)) || ((gelijk(h_.n("♥"),3)) && (11<=h_.p && h_.p<=12) && (h_.n("♠")<4)) || ((h_.n("♥")>=3) && (16<=h_.p && h_.p<=19) && (h_.n("♠")<4)) || ((h_.n("♦")>=6) && (12<=h_.p && h_.p<=17) && (h_.n("♥")<3) && (h_.n("♠")<4))));
const f215=(h_,f_=f214,M_="♥")=>((h_.n(M_)<3) && f_(h_));
const f216=(h_)=>{if((h_.n("♥")>=3)){return ["Fit in ","♥"," met ",((h_.p<=12)?plus(plus(plus("11-12 pt.: eerst 2","♦"),", later 3"),"♥"):plus(plus(plus("16-19 pt.: eerst 2","♦"),", later 4"),"♥")),"."].join('');}if((gelijk(h_.n("♠"),4))){return ["4 krt. ","♦"," en 4 krt. ","♠"," met 10+ pt.: relay, op zoek naar een fit in ","♠","."].join('');}return ["6+ krt. ","♦"," en 12+ pt.: eerst 2","♦",", later herhaal je de kleur."].join('');};
const f217=(h_,M_="♥",o_="♠")=>((h_.n(M_)<3) && (h_.n(o_)<4) && (11<=h_.p && h_.p<=12) && h_.bal);
const f218=(h_,M_="♥",o_="♠")=>((h_.n(M_)<3) && (h_.n(o_)<4) && (13<=h_.p && h_.p<=15) && h_.bal);
const f219=(h_,M_="♥",o_="♠",m_="♣")=>((h_.n(M_)<3) && (h_.n(o_)<4) && (h_.n(m_)>=6) && (8<=h_.p && h_.p<=11));
const f220=(h_,M_="♥",o_="♠",m_="♦")=>((h_.n(M_)<3) && (h_.n(o_)<4) && (h_.n(m_)>=6) && (8<=h_.p && h_.p<=11));
const f221=(h_)=>((h_.H<3) && (h_.S>=4) && (6<=h_.p && h_.p<=9));
const f222=(h_)=>((h_.H<3) && (h_.S>=5) && ((waar(true)?10:11)<=h_.p && h_.p<=15) && (max(h_.D,h_.C)<5));
const f223=(h_)=>((h_.H<3) && (h_.S<4) && (max(h_.D,h_.C)<6) && (6<=h_.p && h_.p<=10));
const f224=(h_,M_="♥")=>f190(h_,M_,5);
const f225=(h_,M_="♥",T_=f224)=>((h_.n(M_)>=3) && (6<=T_(h_) && T_(h_)<=10));
const f226=(h_)=>f193(h_,"Steun in ♥ met 6-10 pt.: 2♥.",f189(h_,"♥",5));
const f227=(h_,M_="♥")=>((h_.n(M_)>=4) && (h_.p<=5));
const f228=(h_,M_="♥",T_=f224)=>((h_.n(M_)>=3) && (13<=T_(h_) && T_(h_)<=15));
const f229=(h_)=>f193(h_,"Met steun en 13-15 pt. bied je direct de manche.",f189(h_,"♥",5));
const f230=(h_,M_="♥",m_="♣",x_="♦",o_="♠",T_=f224)=>((h_.n(M_)>=3) && (h_.n(m_)>=4) && (h_.n(x_)<4) && (h_.n(o_)<4) && ((11<=T_(h_) && T_(h_)<=12) || (16<=T_(h_) && T_(h_)<=19)));
const f231=(h_,M_="♥",m_="♣",T_=f224)=>f193(h_,((T_(h_)<=12)?["Met steun en 11-12 pt. bied je eerst 2",m_," en daarna 3",M_,"."].join(''):["Met steun en 16-19 pt. bied je eerst 2",m_," en daarna 4",M_,"."].join('')),f189(h_,M_,5));
const f232=(h_,M_="♥",m_="♦",x_="♣",o_="♠",T_=f224)=>((h_.n(M_)>=3) && (h_.n(m_)>=4) && (h_.n(x_)<4) && (h_.n(o_)<4) && ((11<=T_(h_) && T_(h_)<=12) || (16<=T_(h_) && T_(h_)<=19)));
const f233=(h_,M_="♥",m_="♦",T_=f224)=>f193(h_,((T_(h_)<=12)?["Met steun en 11-12 pt. bied je eerst 2",m_," en daarna 3",M_,"."].join(''):["Met steun en 16-19 pt. bied je eerst 2",m_," en daarna 4",M_,"."].join('')),f189(h_,M_,5));
const f234=(h_)=>((h_.n("♣")>=4) && (h_.n("♦")<4) && (((gelijk(h_.n("♥"),4)) && (h_.n("♠")<3) && ((waar(true)?10:11)<=h_.p && h_.p<=17)) || ((gelijk(h_.n("♠"),3)) && (11<=h_.p && h_.p<=12) && (h_.n("♥")<4)) || ((h_.n("♠")>=3) && (16<=h_.p && h_.p<=19) && (h_.n("♥")<4)) || ((h_.n("♣")>=6) && (12<=h_.p && h_.p<=17) && (h_.n("♠")<3) && (h_.n("♥")<4))));
const f235=(h_,f_=f234,M_="♠")=>((h_.n(M_)<3) && f_(h_));
const f236=(h_)=>{if((h_.n("♠")>=3)){return ["Fit in ","♠"," met ",((h_.p<=12)?plus(plus(plus("11-12 pt.: eerst 2","♣"),", later 3"),"♠"):plus(plus(plus("16-19 pt.: eerst 2","♣"),", later 4"),"♠")),"."].join('');}if((gelijk(h_.n("♥"),4))){return ["4 krt. ","♣"," en 4 krt. ","♥"," met 10+ pt.: relay, op zoek naar een fit in ","♥","."].join('');}return ["6+ krt. ","♣"," en 12+ pt.: eerst 2","♣",", later herhaal je de kleur."].join('');};
const f237=(h_)=>((h_.n("♦")>=4) && (h_.n("♣")<4) && (((gelijk(h_.n("♥"),4)) && (h_.n("♠")<3) && ((waar(true)?10:11)<=h_.p && h_.p<=17)) || ((gelijk(h_.n("♠"),3)) && (11<=h_.p && h_.p<=12) && (h_.n("♥")<4)) || ((h_.n("♠")>=3) && (16<=h_.p && h_.p<=19) && (h_.n("♥")<4)) || ((h_.n("♦")>=6) && (12<=h_.p && h_.p<=17) && (h_.n("♠")<3) && (h_.n("♥")<4))));
const f238=(h_,f_=f237,M_="♠")=>((h_.n(M_)<3) && f_(h_));
const f239=(h_)=>{if((h_.n("♠")>=3)){return ["Fit in ","♠"," met ",((h_.p<=12)?plus(plus(plus("11-12 pt.: eerst 2","♦"),", later 3"),"♠"):plus(plus(plus("16-19 pt.: eerst 2","♦"),", later 4"),"♠")),"."].join('');}if((gelijk(h_.n("♥"),4))){return ["4 krt. ","♦"," en 4 krt. ","♥"," met 10+ pt.: relay, op zoek naar een fit in ","♥","."].join('');}return ["6+ krt. ","♦"," en 12+ pt.: eerst 2","♦",", later herhaal je de kleur."].join('');};
const f240=(h_,M_="♠",o_="♥")=>((h_.n(M_)<3) && (h_.n(o_)<4) && (11<=h_.p && h_.p<=12) && h_.bal);
const f241=(h_,M_="♠",o_="♥")=>((h_.n(M_)<3) && (h_.n(o_)<4) && (13<=h_.p && h_.p<=15) && h_.bal);
const f242=(h_,M_="♠",o_="♥",m_="♣")=>((h_.n(M_)<3) && (h_.n(o_)<4) && (h_.n(m_)>=6) && (8<=h_.p && h_.p<=11));
const f243=(h_,M_="♠",o_="♥",m_="♦")=>((h_.n(M_)<3) && (h_.n(o_)<4) && (h_.n(m_)>=6) && (8<=h_.p && h_.p<=11));
const f244=(h_)=>((h_.S<3) && (h_.H<=5) && (max(h_.D,h_.C)<6) && (6<=h_.p && h_.p<=10) && !(waar(true) && (gelijk(h_.p,10)) && (gelijk(h_.H,4))));
const f245=(h_)=>((h_.S<3) && (gelijk(h_.H,6)) && (max(h_.D,h_.C)<5) && (8<=h_.p && h_.p<=9));
const f246=(h_)=>((h_.S<3) && (h_.H>=5) && (10<=h_.p && h_.p<=15) && (max(h_.D,h_.C)<5));
const f247=(h_)=>[h_.H," krt. ♥, 10+ pt. en geen fit in ♠."].join('');
const f248=(h_,M_="♠")=>f190(h_,M_,5);
const f249=(h_,M_="♠",T_=f248)=>((h_.n(M_)>=3) && (6<=T_(h_) && T_(h_)<=10));
const f250=(h_)=>f193(h_,"Steun in ♠ met 6-10 pt.: 2♠.",f189(h_,"♠",5));
const f251=(h_,M_="♠")=>((h_.n(M_)>=4) && (h_.p<=5));
const f252=(h_,M_="♠",T_=f248)=>((h_.n(M_)>=3) && (13<=T_(h_) && T_(h_)<=15));
const f253=(h_)=>f193(h_,"Met steun en 13-15 pt. bied je direct de manche.",f189(h_,"♠",5));
const f254=(h_,M_="♠",m_="♣",x_="♦",o_="♥",T_=f248)=>((h_.n(M_)>=3) && (h_.n(m_)>=4) && (h_.n(x_)<4) && (h_.n(o_)<4) && ((11<=T_(h_) && T_(h_)<=12) || (16<=T_(h_) && T_(h_)<=19)));
const f255=(h_,M_="♠",m_="♣",T_=f248)=>f193(h_,((T_(h_)<=12)?["Met steun en 11-12 pt. bied je eerst 2",m_," en daarna 3",M_,"."].join(''):["Met steun en 16-19 pt. bied je eerst 2",m_," en daarna 4",M_,"."].join('')),f189(h_,M_,5));
const f256=(h_,M_="♠",m_="♦",x_="♣",o_="♥",T_=f248)=>((h_.n(M_)>=3) && (h_.n(m_)>=4) && (h_.n(x_)<4) && (h_.n(o_)<4) && ((11<=T_(h_) && T_(h_)<=12) || (16<=T_(h_) && T_(h_)<=19)));
const f257=(h_,M_="♠",m_="♦",T_=f248)=>f193(h_,((T_(h_)<=12)?["Met steun en 11-12 pt. bied je eerst 2",m_," en daarna 3",M_,"."].join(''):["Met steun en 16-19 pt. bied je eerst 2",m_," en daarna 4",M_,"."].join('')),f189(h_,M_,5));
const f258=(h_,M_="♥",o_="♠")=>((h_.n(M_)>=5) && (h_.n(o_)<5) && (h_.r20 || (h_.p>=12)) && (h_.p>=10) && !waar(f42(h_)) && !((h_.n(M_)>=6) && (h_.p<=11)));
const f259=(h_,M_="♥")=>f190(h_,M_,3);
const f260=(h_,T_=f259)=>(T_(h_)<=13);
const f261=(h_)=>f193(h_,"Met 13 pt. is er geen manche in zicht: passen.",f189(h_,"♥",3));
const f262=(h_,T_=f259)=>(gelijk(T_(h_),14));
const f263=(h_)=>f193(h_,"Met 14 pt. bied je 3♥.",f189(h_,"♥",3));
const f264=(h_,L_="♠♣♦")=>(()=>{const u=[];for(const s_ of L_)if(((h_.n(s_)>=3) && (f177(h_.k(s_))>=2)))u.push(s_);return u})();
const f265=(h_,alle_=f264)=>{var l_=alle_(h_);var m_=max(plus((()=>{const u=[];for(const s_ of l_)u.push(h_.n(s_));return u})(),[0]));return (()=>{const u=[];for(const s_ of l_)if((gelijk(h_.n(s_),m_)))u.push(s_);return u})().slice(undefined,1);};
const f266=(h_,T_=f259,ts_=f265)=>((15<=T_(h_) && T_(h_)<=17) && !waar(ts_(h_)));
const f267=(h_)=>f193(h_,"Met 15-17 pt. en geen kleur waarin je hulp nodig hebt is het 2SA: de generieke trial.",f189(h_,"♥",3));
const f268=(h_,T_=f259,ts_=f265,s_="♣")=>((15<=T_(h_) && T_(h_)<=17) && (gelijk(ts_(h_),[s_])));
const f269=(h_,s_="♣",alle_=f264,M_="♥")=>f193(h_,((gelijk(len(alle_(h_)),1))?["Met 15-17 pt. en 2 of 3 verliezers in ",s_," vraag je daar om hulp."].join(''):plus("Met 15-17 pt. vraag je om hulp. Dat kan in meer kleuren: neem je langste",((gelijk(len((()=>{const u=[];for(const x_ of alle_(h_))if((gelijk(h_.n(x_),h_.n(s_))))u.push(x_);return u})()),1))?[", dus ",s_,"."].join(''):[", en bij gelijke lengte het laagste bod, dus ",s_,"."].join('')))),f189(h_,M_,3));
const f270=(h_,T_=f259,ts_=f265,s_="♦")=>((15<=T_(h_) && T_(h_)<=17) && (gelijk(ts_(h_),[s_])));
const f271=(h_,s_="♦",alle_=f264,M_="♥")=>f193(h_,((gelijk(len(alle_(h_)),1))?["Met 15-17 pt. en 2 of 3 verliezers in ",s_," vraag je daar om hulp."].join(''):plus("Met 15-17 pt. vraag je om hulp. Dat kan in meer kleuren: neem je langste",((gelijk(len((()=>{const u=[];for(const x_ of alle_(h_))if((gelijk(h_.n(x_),h_.n(s_))))u.push(x_);return u})()),1))?[", dus ",s_,"."].join(''):[", en bij gelijke lengte het laagste bod, dus ",s_,"."].join('')))),f189(h_,M_,3));
const f272=(h_,T_=f259,ts_=f265,s_="♠")=>((15<=T_(h_) && T_(h_)<=17) && (gelijk(ts_(h_),[s_])));
const f273=(h_,s_="♠",alle_=f264,M_="♥")=>f193(h_,((gelijk(len(alle_(h_)),1))?["Met 15-17 pt. en 2 of 3 verliezers in ",s_," vraag je daar om hulp."].join(''):plus("Met 15-17 pt. vraag je om hulp. Dat kan in meer kleuren: neem je langste",((gelijk(len((()=>{const u=[];for(const x_ of alle_(h_))if((gelijk(h_.n(x_),h_.n(s_))))u.push(x_);return u})()),1))?[", dus ",s_,"."].join(''):[", en bij gelijke lengte het laagste bod, dus ",s_,"."].join('')))),f189(h_,M_,3));
const f274=(h_,T_=f259)=>(T_(h_)>=18);
const f275=(h_)=>f193(h_,"Vanaf 18 pt. bied je meteen 4♥.",f189(h_,"♥",3));
const f276=(h_,M_="♥",A_=f224)=>((h_.n(M_)>=3) && (6<=A_(h_) && A_(h_)<=10));
const f277=(h_,A_=f224)=>(A_(h_)<=8);
const f278=(h_)=>f193(h_,"6-8 pt. is een minimum: afzwaaien.",f189(h_,"♥",5));
const f279=(h_,A_=f224)=>(A_(h_)>=9);
const f280=(h_)=>f193(h_,"Vanaf 9 pt. heb je een maximum: de manche.",f189(h_,"♥",5));
const f281=(h_,s_="♣")=>(f177(h_.k(s_))<=1);
const f282=(h_,s_="♣",A_=f224)=>((gelijk(f177(h_.k(s_)),2)) && (A_(h_)>=9));
const f283=(h_)=>f193(h_,"Twee verliezers in ♣, maar vanaf 9 pt. heb je een maximum: toch de manche.",f189(h_,"♥",5));
const f284=(h_,s_="♣",A_=f224)=>((gelijk(f177(h_.k(s_)),2)) && (A_(h_)<=8));
const f285=(h_)=>f193(h_,"Twee verliezers in ♣ en 6-8 pt. is een minimum: niet verder.",f189(h_,"♥",5));
const f286=(h_,s_="♦")=>(f177(h_.k(s_))<=1);
const f287=(h_,s_="♦",A_=f224)=>((gelijk(f177(h_.k(s_)),2)) && (A_(h_)>=9));
const f288=(h_)=>f193(h_,"Twee verliezers in ♦, maar vanaf 9 pt. heb je een maximum: toch de manche.",f189(h_,"♥",5));
const f289=(h_,s_="♦",A_=f224)=>((gelijk(f177(h_.k(s_)),2)) && (A_(h_)<=8));
const f290=(h_)=>f193(h_,"Twee verliezers in ♦ en 6-8 pt. is een minimum: niet verder.",f189(h_,"♥",5));
const f291=(h_,s_="♠")=>(f177(h_.k(s_))<=1);
const f292=(h_,s_="♠",A_=f224)=>((gelijk(f177(h_.k(s_)),2)) && (A_(h_)>=9));
const f293=(h_)=>f193(h_,"Twee verliezers in ♠, maar vanaf 9 pt. heb je een maximum: toch de manche.",f189(h_,"♥",5));
const f294=(h_,s_="♠",A_=f224)=>((gelijk(f177(h_.k(s_)),2)) && (A_(h_)<=8));
const f295=(h_)=>f193(h_,"Twee verliezers in ♠ en 6-8 pt. is een minimum: niet verder.",f189(h_,"♥",5));
const f296=(h_,M_="♠",o_="♥")=>((h_.n(M_)>=5) && (h_.n(o_)<5) && (h_.r20 || (h_.p>=12)) && (h_.p>=10) && !waar(f42(h_)) && !((h_.n(M_)>=6) && (h_.p<=11)));
const f297=(h_,M_="♠")=>f190(h_,M_,3);
const f298=(h_,T_=f297)=>(T_(h_)<=13);
const f299=(h_)=>f193(h_,"Met 13 pt. is er geen manche in zicht: passen.",f189(h_,"♠",3));
const f300=(h_,T_=f297)=>(gelijk(T_(h_),14));
const f301=(h_)=>f193(h_,"Met 14 pt. bied je 3♠.",f189(h_,"♠",3));
const f302=(h_,L_="♣♦♥")=>(()=>{const u=[];for(const s_ of L_)if(((h_.n(s_)>=3) && (f177(h_.k(s_))>=2)))u.push(s_);return u})();
const f303=(h_,alle_=f302)=>{var l_=alle_(h_);var m_=max(plus((()=>{const u=[];for(const s_ of l_)u.push(h_.n(s_));return u})(),[0]));return (()=>{const u=[];for(const s_ of l_)if((gelijk(h_.n(s_),m_)))u.push(s_);return u})().slice(undefined,1);};
const f304=(h_,T_=f297,ts_=f303)=>((15<=T_(h_) && T_(h_)<=17) && !waar(ts_(h_)));
const f305=(h_)=>f193(h_,"Met 15-17 pt. en geen kleur waarin je hulp nodig hebt is het 2SA: de generieke trial.",f189(h_,"♠",3));
const f306=(h_,T_=f297,ts_=f303,s_="♣")=>((15<=T_(h_) && T_(h_)<=17) && (gelijk(ts_(h_),[s_])));
const f307=(h_,s_="♣",alle_=f302,M_="♠")=>f193(h_,((gelijk(len(alle_(h_)),1))?["Met 15-17 pt. en 2 of 3 verliezers in ",s_," vraag je daar om hulp."].join(''):plus("Met 15-17 pt. vraag je om hulp. Dat kan in meer kleuren: neem je langste",((gelijk(len((()=>{const u=[];for(const x_ of alle_(h_))if((gelijk(h_.n(x_),h_.n(s_))))u.push(x_);return u})()),1))?[", dus ",s_,"."].join(''):[", en bij gelijke lengte het laagste bod, dus ",s_,"."].join('')))),f189(h_,M_,3));
const f308=(h_,T_=f297,ts_=f303,s_="♦")=>((15<=T_(h_) && T_(h_)<=17) && (gelijk(ts_(h_),[s_])));
const f309=(h_,s_="♦",alle_=f302,M_="♠")=>f193(h_,((gelijk(len(alle_(h_)),1))?["Met 15-17 pt. en 2 of 3 verliezers in ",s_," vraag je daar om hulp."].join(''):plus("Met 15-17 pt. vraag je om hulp. Dat kan in meer kleuren: neem je langste",((gelijk(len((()=>{const u=[];for(const x_ of alle_(h_))if((gelijk(h_.n(x_),h_.n(s_))))u.push(x_);return u})()),1))?[", dus ",s_,"."].join(''):[", en bij gelijke lengte het laagste bod, dus ",s_,"."].join('')))),f189(h_,M_,3));
const f310=(h_,T_=f297,ts_=f303,s_="♥")=>((15<=T_(h_) && T_(h_)<=17) && (gelijk(ts_(h_),[s_])));
const f311=(h_,s_="♥",alle_=f302,M_="♠")=>f193(h_,((gelijk(len(alle_(h_)),1))?["Met 15-17 pt. en 2 of 3 verliezers in ",s_," vraag je daar om hulp."].join(''):plus("Met 15-17 pt. vraag je om hulp. Dat kan in meer kleuren: neem je langste",((gelijk(len((()=>{const u=[];for(const x_ of alle_(h_))if((gelijk(h_.n(x_),h_.n(s_))))u.push(x_);return u})()),1))?[", dus ",s_,"."].join(''):[", en bij gelijke lengte het laagste bod, dus ",s_,"."].join('')))),f189(h_,M_,3));
const f312=(h_,T_=f297)=>(T_(h_)>=18);
const f313=(h_)=>f193(h_,"Vanaf 18 pt. bied je meteen 4♠.",f189(h_,"♠",3));
const f314=(h_,M_="♠",A_=f248)=>((h_.n(M_)>=3) && (6<=A_(h_) && A_(h_)<=10));
const f315=(h_,A_=f248)=>(A_(h_)<=8);
const f316=(h_)=>f193(h_,"6-8 pt. is een minimum: afzwaaien.",f189(h_,"♠",5));
const f317=(h_,A_=f248)=>(A_(h_)>=9);
const f318=(h_)=>f193(h_,"Vanaf 9 pt. heb je een maximum: de manche.",f189(h_,"♠",5));
const f319=(h_,s_="♣",A_=f248)=>((gelijk(f177(h_.k(s_)),2)) && (A_(h_)>=9));
const f320=(h_)=>f193(h_,"Twee verliezers in ♣, maar vanaf 9 pt. heb je een maximum: toch de manche.",f189(h_,"♠",5));
const f321=(h_,s_="♣",A_=f248)=>((gelijk(f177(h_.k(s_)),2)) && (A_(h_)<=8));
const f322=(h_)=>f193(h_,"Twee verliezers in ♣ en 6-8 pt. is een minimum: niet verder.",f189(h_,"♠",5));
const f323=(h_,s_="♦",A_=f248)=>((gelijk(f177(h_.k(s_)),2)) && (A_(h_)>=9));
const f324=(h_)=>f193(h_,"Twee verliezers in ♦, maar vanaf 9 pt. heb je een maximum: toch de manche.",f189(h_,"♠",5));
const f325=(h_,s_="♦",A_=f248)=>((gelijk(f177(h_.k(s_)),2)) && (A_(h_)<=8));
const f326=(h_)=>f193(h_,"Twee verliezers in ♦ en 6-8 pt. is een minimum: niet verder.",f189(h_,"♠",5));
const f327=(h_,s_="♥")=>(f177(h_.k(s_))<=1);
const f328=(h_,s_="♥",A_=f248)=>((gelijk(f177(h_.k(s_)),2)) && (A_(h_)>=9));
const f329=(h_)=>f193(h_,"Twee verliezers in ♥, maar vanaf 9 pt. heb je een maximum: toch de manche.",f189(h_,"♠",5));
const f330=(h_,s_="♥",A_=f248)=>((gelijk(f177(h_.k(s_)),2)) && (A_(h_)<=8));
const f331=(h_)=>f193(h_,"Twee verliezers in ♥ en 6-8 pt. is een minimum: niet verder.",f189(h_,"♠",5));
const f332=(h_)=>true;
const f333=(h_,M_="♥")=>((6<=h_.p && h_.p<=10) && !(waar(true) && (h_.n(M_)>=6)));
const f334=(h_,M_="♥",o_="♠")=>((h_.n(M_)>=5) && (h_.n(o_)<4) && (max(h_.D,h_.C)<=5) && (max(h_.l)<=6));
const f335=(h_,rp_=f334)=>rp_(h_);
const f336=(h_,f_=f333,pre_=f335)=>(pre_(h_) && f_(h_));
const f337=(h_)=>(11<=h_.p && h_.p<=12);
const f338=(h_,f_=f337,pre_=f335)=>(pre_(h_) && f_(h_));
const f339=(h_)=>(13<=h_.p && h_.p<=17);
const f340=(h_,f_=f339,pre_=f335)=>(pre_(h_) && f_(h_));
const f341=(h_,M_="♥",o_="♠")=>((gelijk(h_.n(M_),4)) && (h_.n(o_)<((gelijk(M_,"♥"))?5:4)) && (6<=h_.p && h_.p<=10) && (max(h_.D,h_.C)<6));
const f342=(h_,rp_=f334)=>(rp_(h_) && (11<=h_.p && h_.p<=12));
const f343=(h_,M_="♥")=>((h_.n(M_)>=6) && (h_.p>=11));
const f344=(h_,M_="♥")=>((gelijk(h_.n(M_),5)) && (h_.p>=11) && (max(h_.D,h_.C)<5));
const f345=(h_,M_="♥")=>((gelijk(h_.n(M_),5)) && (h_.C>=5));
const f346=(h_,M_="♥")=>((gelijk(h_.n(M_),5)) && (h_.D>=5));
const f347=(h_,m_="♣",M_="♥")=>(h_.bal && (12<=h_.p && h_.p<=13) && (max(h_.S,h_.H)<=4) && (h_.n(M_)<4) && !((gelijk(M_,"♥")) && (gelijk(h_.S,4))) && ((gelijk(m_,"♣"))?((h_.C>=3) && (h_.C>=h_.D)):((h_.D>=4) && (h_.D>=h_.C))));
const f348=(h_,f_=f347)=>(f175(h_) && f_(h_));
const f349=(h_,f_=f348,m_="♣")=>(f181(h_,m_) && f_(h_));
const f350=(h_,M_="♥")=>(gelijk(h_.n(M_),3));
const f351=(h_,M_="♥")=>(h_.n(M_)<3);
const f352=(h_,rp_=f334)=>(rp_(h_) && (13<=h_.p && h_.p<=17));
const f353=(h_,M_="♥")=>(h_.n(M_)>=6);
const f354=(h_,M_="♥")=>((gelijk(h_.n(M_),5)) && (max(h_.D,h_.C)<5));
const f355=(h_,m_="♣",M_="♥")=>(h_.bal && (18<=h_.p && h_.p<=19) && (max(h_.S,h_.H)<=4) && (h_.n(M_)<4) && !((gelijk(M_,"♥")) && (gelijk(h_.S,4))) && ((gelijk(m_,"♣"))?((h_.C>=3) && (h_.C>=h_.D)):((h_.D>=4) && (h_.D>=h_.C))));
const f356=(h_,f_=f355)=>(f175(h_) && f_(h_));
const f357=(h_,f_=f356,m_="♣")=>(f181(h_,m_) && f_(h_));
const f358=(h_)=>(gelijk(h_.H,3));
const f359=(h_)=>(h_.H<3);
const f360=(h_,M_="♠")=>((6<=h_.p && h_.p<=10) && !(waar(true) && (h_.n(M_)>=6)));
const f361=(h_,M_="♠",o_="♥")=>((h_.n(M_)>=5) && (h_.n(o_)<4) && (max(h_.D,h_.C)<=5) && (max(h_.l)<=6));
const f362=(h_,rp_=f361)=>rp_(h_);
const f363=(h_,f_=f360,pre_=f362)=>(pre_(h_) && f_(h_));
const f364=(h_,f_=f337,pre_=f362)=>(pre_(h_) && f_(h_));
const f365=(h_,f_=f339,pre_=f362)=>(pre_(h_) && f_(h_));
const f366=(h_,M_="♠",o_="♥")=>((gelijk(h_.n(M_),4)) && (h_.n(o_)<((gelijk(M_,"♥"))?5:4)) && (6<=h_.p && h_.p<=10) && (max(h_.D,h_.C)<6));
const f367=(h_,rp_=f361)=>(rp_(h_) && (11<=h_.p && h_.p<=12));
const f368=(h_,M_="♠")=>((h_.n(M_)>=6) && (h_.p>=11));
const f369=(h_,M_="♠")=>((gelijk(h_.n(M_),5)) && (h_.p>=11) && (max(h_.D,h_.C)<5));
const f370=(h_,M_="♠")=>((gelijk(h_.n(M_),5)) && (h_.C>=5));
const f371=(h_,M_="♠")=>((gelijk(h_.n(M_),5)) && (h_.D>=5));
const f372=(h_,m_="♣",M_="♠")=>(h_.bal && (12<=h_.p && h_.p<=13) && (max(h_.S,h_.H)<=4) && (h_.n(M_)<4) && !((gelijk(M_,"♥")) && (gelijk(h_.S,4))) && ((gelijk(m_,"♣"))?((h_.C>=3) && (h_.C>=h_.D)):((h_.D>=4) && (h_.D>=h_.C))));
const f373=(h_,f_=f372)=>(f175(h_) && f_(h_));
const f374=(h_,f_=f373,m_="♣")=>(f181(h_,m_) && f_(h_));
const f375=(h_,M_="♠")=>(gelijk(h_.n(M_),3));
const f376=(h_,M_="♠")=>(h_.n(M_)<3);
const f377=(h_,rp_=f361)=>(rp_(h_) && (13<=h_.p && h_.p<=17));
const f378=(h_,M_="♠")=>(h_.n(M_)>=6);
const f379=(h_,M_="♠")=>((gelijk(h_.n(M_),5)) && (max(h_.D,h_.C)<5));
const f380=(h_,m_="♣",M_="♠")=>(h_.bal && (18<=h_.p && h_.p<=19) && (max(h_.S,h_.H)<=4) && (h_.n(M_)<4) && !((gelijk(M_,"♥")) && (gelijk(h_.S,4))) && ((gelijk(m_,"♣"))?((h_.C>=3) && (h_.C>=h_.D)):((h_.D>=4) && (h_.D>=h_.C))));
const f381=(h_,f_=f380)=>(f175(h_) && f_(h_));
const f382=(h_,f_=f381,m_="♣")=>(f181(h_,m_) && f_(h_));
const f383=(h_)=>(gelijk(h_.S,3));
const f384=(h_)=>((h_.S<3) && (gelijk(h_.H,4)));
const f385=(h_)=>((h_.S<3) && (h_.H<4));
const f386=(h_,m_="♦",M_="♥")=>(h_.bal && (12<=h_.p && h_.p<=13) && (max(h_.S,h_.H)<=4) && (h_.n(M_)<4) && !((gelijk(M_,"♥")) && (gelijk(h_.S,4))) && ((gelijk(m_,"♣"))?((h_.C>=3) && (h_.C>=h_.D)):((h_.D>=4) && (h_.D>=h_.C))));
const f387=(h_,f_=f386,m_="♦")=>(f181(h_,m_) && f_(h_));
const f388=(h_,m_="♦",M_="♥")=>(h_.bal && (18<=h_.p && h_.p<=19) && (max(h_.S,h_.H)<=4) && (h_.n(M_)<4) && !((gelijk(M_,"♥")) && (gelijk(h_.S,4))) && ((gelijk(m_,"♣"))?((h_.C>=3) && (h_.C>=h_.D)):((h_.D>=4) && (h_.D>=h_.C))));
const f389=(h_,f_=f388,m_="♦")=>(f181(h_,m_) && f_(h_));
const f390=(h_,m_="♦",M_="♠")=>(h_.bal && (12<=h_.p && h_.p<=13) && (max(h_.S,h_.H)<=4) && (h_.n(M_)<4) && !((gelijk(M_,"♥")) && (gelijk(h_.S,4))) && ((gelijk(m_,"♣"))?((h_.C>=3) && (h_.C>=h_.D)):((h_.D>=4) && (h_.D>=h_.C))));
const f391=(h_,f_=f390,m_="♦")=>(f181(h_,m_) && f_(h_));
const f392=(h_,m_="♦",M_="♠")=>(h_.bal && (18<=h_.p && h_.p<=19) && (max(h_.S,h_.H)<=4) && (h_.n(M_)<4) && !((gelijk(M_,"♥")) && (gelijk(h_.S,4))) && ((gelijk(m_,"♣"))?((h_.C>=3) && (h_.C>=h_.D)):((h_.D>=4) && (h_.D>=h_.C))));
const f393=(h_,f_=f392,m_="♦")=>(f181(h_,m_) && f_(h_));
const f394=(h_)=>((som((()=>{const u=[];for(const x_ of h_.l)u.push((x_>=5));return u})())<=1) && (h_.p<=19));
const f395=(h_)=>(h_.p>=15);
const f396=(h_)=>((h_.p<=13) && (h_.H>=3) && (h_.H>h_.S));
const f397=(h_)=>((h_.p<=13) && (h_.S>=3) && (h_.S>h_.H));
const f398=(h_)=>((h_.p<=13) && (gelijk(h_.S,h_.H)) && (max(h_.D,h_.C)<6));
const f399=(h_)=>((h_.p<=13) && (h_.C>=6) && (max(h_.S,h_.H)<3));
const f400=(h_)=>((h_.p<=13) && (h_.D>=6) && (max(h_.S,h_.H)<3));
const f401=(h_)=>((6<=h_.p && h_.p<=10) && (h_.S>=4) && (h_.H>=4) && (plus(h_.S,h_.H)<=9));
const f402=(h_)=>((h_.p<=8) && (gelijk(plus(h_.S,h_.H),9)));
const f403=(h_)=>((h_.p<=8) && (gelijk(h_.S,h_.H)));
const f404=(h_)=>((h_.p>=9) && (gelijk(h_.S,5)));
const f405=(h_)=>((h_.p>=9) && (gelijk(h_.H,5)));
const f406=(h_)=>((h_.p>=9) && (gelijk(h_.S,h_.H)));
const f407=(h_)=>((max(h_.S,h_.H)<5) && (max(h_.l)<6));
const f408=(h_)=>(h_.p<=(waar(true)?11:9));
const f409=(h_)=>((10<=h_.p && h_.p<=13) && (h_.H<3));
const f410=(h_)=>(((waar(true)?12:11)<=h_.p && h_.p<=13) && (h_.H>=3) && (h_.S<3));
const f411=(h_)=>(15<=h_.p && h_.p<=19);
const f412=(h_)=>((gelijk(max(h_.S,h_.H),6)) && (min(h_.S,h_.H)<4) && (9<=h_.p && h_.p<=11) && (max(h_.D,h_.C)<5));
const f413=(h_)=>(gelijk(h_.H,6));
const f414=(h_)=>(gelijk(h_.S,6));
const f415=(h_)=>plus("♥ is je kleur. ",f193(h_,"Vanaf 12 pt. bied je 4♥, en dat heb je hier altijd.",1));
const f416=(h_)=>((gelijk(h_.H,6)) && (h_.p<=10));
const f417=(h_)=>((gelijk(h_.S,6)) && (h_.p<=10));
const f418=(h_)=>((gelijk(h_.S,6)) && (gelijk(h_.p,11)));
const f419=(h_)=>((gelijk(h_.H,6)) && (gelijk(h_.p,11)));
const f420=(h_,M_="♥")=>(((16<=h_.p && h_.p<=20) && (max(h_.l)<6) && ((gelijk(M_,"♥")) || (h_.S>=2))) || (h_.p<=13));
const f421=(h_)=>(h_.p>=16);
const f422=(h_,m_="♣",M_="♥",o_="♠")=>((h_.n(m_)>=6) && (h_.n(M_)<=1) && (7<=h_.p && h_.p<=13) && (h_.n(o_)<4));
const f423=(h_,m_="♦",M_="♥",o_="♠")=>((h_.n(m_)>=6) && (h_.n(M_)<=1) && (7<=h_.p && h_.p<=13) && (h_.n(o_)<4));
const f424=(h_,M_="♥",o_="♠")=>((h_.n(o_)>=6) && (h_.n(M_)<=1) && (7<=h_.p && h_.p<=13));
const f425=(h_,M_="♥")=>((h_.n(M_)<=2) && (h_.p<=13) && (max((()=>{const u=[];for(const s_ of "♠♥♦♣")if((!gelijk(s_,M_)))u.push(h_.n(s_));return u})())<6));
const f426=(h_,M_="♥",o_="♠")=>((h_.n(o_)<4) && (max(h_.D,h_.C)<5) && (((gelijk(h_.n(M_),5)) && (6<=h_.p && h_.p<=11) && !((h_.p>=10) && h_.r20)) || ((gelijk(h_.n(M_),6)) && (6<=h_.p && h_.p<=8))));
const f427=(h_,M_="♥",o_="♠")=>((gelijk(h_.n(M_),5)) && (h_.p<=8) && (h_.n(o_)<3));
const f428=(h_,M_="♥",o_="♠")=>((gelijk(h_.n(M_),5)) && (h_.p<=8) && (gelijk(h_.n(o_),3)));
const f429=(h_,M_="♥")=>(gelijk(h_.n(M_),6));
const f430=(h_,M_="♥",o_="♠")=>((gelijk(h_.n(M_),5)) && (h_.p>=9) && (gelijk(h_.n(o_),3)));
const f431=(h_,M_="♥",o_="♠")=>((gelijk(h_.n(M_),5)) && (h_.p>=9) && (h_.n(o_)<3));
const f432=(h_,M_="♠")=>(((16<=h_.p && h_.p<=20) && (max(h_.l)<6) && ((gelijk(M_,"♥")) || (h_.S>=2))) || (h_.p<=13));
const f433=(h_,m_="♣",M_="♠",o_="♥")=>((h_.n(m_)>=6) && (h_.n(M_)<=1) && (7<=h_.p && h_.p<=13) && (h_.n(o_)<4));
const f434=(h_,m_="♦",M_="♠",o_="♥")=>((h_.n(m_)>=6) && (h_.n(M_)<=1) && (7<=h_.p && h_.p<=13) && (h_.n(o_)<4));
const f435=(h_,M_="♠",o_="♥")=>((h_.n(o_)>=6) && (h_.n(M_)<=1) && (7<=h_.p && h_.p<=13));
const f436=(h_,M_="♠")=>((h_.n(M_)<=2) && (h_.p<=13) && (max((()=>{const u=[];for(const s_ of "♠♥♦♣")if((!gelijk(s_,M_)))u.push(h_.n(s_));return u})())<6));
const f437=(h_,M_="♠",o_="♥")=>((h_.n(o_)<4) && (max(h_.D,h_.C)<5) && (((gelijk(h_.n(M_),5)) && (6<=h_.p && h_.p<=11) && !((h_.p>=10) && h_.r20)) || ((gelijk(h_.n(M_),6)) && (6<=h_.p && h_.p<=8))));
const f438=(h_,M_="♠",o_="♥")=>((gelijk(h_.n(M_),5)) && (h_.p<=8) && (h_.n(o_)<3));
const f439=(h_,M_="♠",o_="♥")=>((gelijk(h_.n(M_),5)) && (h_.p<=8) && (gelijk(h_.n(o_),3)));
const f440=(h_,M_="♠")=>(gelijk(h_.n(M_),6));
const f441=(h_,M_="♠",o_="♥")=>((gelijk(h_.n(M_),5)) && (h_.p>=9) && (gelijk(h_.n(o_),3)));
const f442=(h_,M_="♠",o_="♥")=>((gelijk(h_.n(M_),5)) && (h_.p>=9) && (h_.n(o_)<3));
const f443=(h_,M_="♥")=>((gelijk(h_.n(M_),5)) && (10<=h_.p && h_.p<=14));
const f444=(h_,o_="♠")=>(gelijk(h_.n(o_),4));
const f445=(h_,m_="♣")=>(gelijk(h_.n(m_),5));
const f446=(h_,m_="♦")=>(gelijk(h_.n(m_),5));
const f447=(h_,M_="♥",e_=[f443,[["3SA",f444,"5 krt. ♥ en 4 krt. ♠ met 10+ pt.: 3SA maakt je verdeling bekend."],["4♣",f445,"5 krt. ♥ en 5 krt. ♣: die tweede kleur bied je nu."],["4♦",f446,"5 krt. ♥ en 5 krt. ♦: die tweede kleur bied je nu."]]])=>(op(e_,0)(h_) || (f21(h_) && (gelijk(h_.n(M_),5)) && (gelijk(h_.p,9))));
const f448=(h_,M_="♠")=>((gelijk(h_.n(M_),5)) && (10<=h_.p && h_.p<=14));
const f449=(h_,o_="♥")=>(gelijk(h_.n(o_),4));
const f450=(h_,M_="♠",e_=[f448,[["3SA",f449,"5 krt. ♠ en 4 krt. ♥ met 10+ pt.: 3SA maakt je verdeling bekend."],["4♣",f445,"5 krt. ♠ en 5 krt. ♣: die tweede kleur bied je nu."],["4♦",f446,"5 krt. ♠ en 5 krt. ♦: die tweede kleur bied je nu."],["4♥",f93,"5-5 in ♥ en ♠: na 3♥ en 3♠ bied je 4♥."]]])=>(op(e_,0)(h_) || (f21(h_) && (gelijk(h_.n(M_),5)) && (gelijk(h_.p,9))));
const f451=(h_)=>((gelijk(f180(h_,0),"1♥")) && (h_.H<=6) && (h_.H>h_.S));
const f452=(h_)=>((3<=h_.S && h_.S<=4) && (12<=h_.p && h_.p<=14));
const f453=(h_,g_=f452)=>((!gelijk(h_.S,4)) && g_(h_));
const f454=(h_)=>plus([h_.S," krt. ♠ en 12-14 pt.: 2♠."].join(''),((max(h_.D,h_.C)>=4)?" Steun gaat voor je tweede kleur.":""));
const f455=(h_)=>((gelijk(h_.H,6)) && (h_.S<3) && (max(h_.D,h_.C)<4));
const f456=(h_)=>(f455(h_) && (11<=h_.p && h_.p<=14));
const f457=(h_)=>(f455(h_) && (15<=h_.p && h_.p<=17));
const f458=(h_,m_)=>((h_.n(m_)>=4) && (h_.n(m_)>h_.n(((gelijk(m_,"♣"))?"♦":"♣"))) && (h_.S<=3) && !((gelijk(h_.S,3)) && ((h_.p<15) || (h_.p>17))));
const f459=(h_,m_="♣")=>(f458(h_,m_) && (12<=h_.p && h_.p<=17));
const f460=(h_,m_)=>plus(["5+ krt. ♥ en 4+ krt. ",m_," met 12-17 pt.: je tweede kleur."].join(''),((gelijk(h_.S,3))?" Met 3 krt. ♠ steun je alleen met 12-14 pt.":""));
const f461=(h_,m_="♣")=>f460(h_,m_);
const f462=(h_,m_="♦")=>(f458(h_,m_) && (12<=h_.p && h_.p<=17));
const f463=(h_,m_="♦")=>f460(h_,m_);
const f464=(h_)=>((gelijk(h_.H,5)) && h_.bal && (h_.S<=2) && (max(h_.D,h_.C)<4) && (h_.p<=13));
const f465=(h_)=>((gelijk(h_.S,4)) && (15<=h_.p && h_.p<=17));
const f466=(h_,g_=f465)=>((!gelijk(h_.S,4)) && g_(h_));
const f467=(h_)=>((gelijk(h_.S,4)) && (18<=h_.p && h_.p<=19));
const f468=(h_,g_=f467)=>((!gelijk(h_.S,4)) && g_(h_));
const f469=(h_,m_)=>((h_.n(m_)>=4) && (h_.n(m_)>h_.n(((gelijk(m_,"♣"))?"♦":"♣"))) && (h_.S<3));
const f470=(h_,m_="♣")=>(f469(h_,m_) && (18<=h_.p && h_.p<=19));
const f471=(h_,m_="♦")=>(f469(h_,m_) && (18<=h_.p && h_.p<=19));
const f472=(h_,a_=12,c_=14)=>((gelijk(h_.S,4)) && (a_<=f188(h_) && f188(h_)<=c_));
const f473=(h_,t_="Met 4 krt. ♠ en 12-14 pt. steun je met 2♠.")=>f193(h_,t_);
const f474=(h_,a_=15,c_=17)=>((gelijk(h_.S,4)) && (a_<=f188(h_) && f188(h_)<=c_));
const f475=(h_,t_="Met 4 krt. ♠ en 15-17 pt. steun je met 3♠.")=>f193(h_,t_);
const f476=(h_,a_=18,c_=30)=>((gelijk(h_.S,4)) && (a_<=f188(h_) && f188(h_)<=c_));
const f477=(h_,t_="Met 4 krt. ♠ en vanaf 18 pt. steun je met 4♠.")=>f193(h_,t_);
const f478=(h_,m_="♣")=>(gelijk(f180(h_,0),plus("1",m_)));
const f479=(h_,f_=f478)=>(f175(h_) && f_(h_));
const f480=(h_,f_=f479,m_="♣")=>(f181(h_,m_) && f_(h_));
const f481=(h_)=>((gelijk(h_.D,h_.C) && gelijk(h_.C,3)) && (gelijk(max(h_.S,h_.H),4)) && (12<=h_.p && h_.p<=13));
const f482=(h_,f_=f480)=>(f481(h_) || f_(h_));
const f483=(h_,M_="♥")=>(gelijk(h_.n(M_),4));
const f484=(h_,a_=12,b_=14,fit_=f483)=>(fit_(h_) && (a_<=h_.p && h_.p<=b_));
const f485=(h_,g_=f484,M_="♥")=>((!gelijk(h_.n(M_),4)) && g_(h_));
const f486=(h_,a_=15,b_=17,fit_=f483)=>(fit_(h_) && (a_<=h_.p && h_.p<=b_));
const f487=(h_,g_=f486,M_="♥")=>((!gelijk(h_.n(M_),4)) && g_(h_));
const f488=(h_,a_=18,b_=19,fit_=f483)=>(fit_(h_) && (a_<=h_.p && h_.p<=b_));
const f489=(h_,g_=f488,M_="♥")=>((!gelijk(h_.n(M_),4)) && g_(h_));
const f490=(h_,M_="♥")=>((h_.n(M_)<4) && !((gelijk(M_,"♥")) && (h_.S>=4)));
const f491=(h_,geen_=f490)=>(geen_(h_) && h_.bal && (12<=h_.p && h_.p<=13));
const f492=(h_,geen_=f490)=>(geen_(h_) && h_.bal && (18<=h_.p && h_.p<=19));
const f493=(h_,m_="♣",geen_=f490)=>(geen_(h_) && (gelijk(h_.n(m_),6)) && (op(h_.q,1)<4));
const f494=(h_,a_=11,c_=14,lang_=f493)=>(lang_(h_) && (a_<=h_.p && h_.p<=c_));
const f495=(h_,a_=15,c_=17,lang_=f493)=>(lang_(h_) && (a_<=h_.p && h_.p<=c_));
const f496=(h_,a_=18,c_=19,lang_=f493)=>(lang_(h_) && (a_<=h_.p && h_.p<=c_));
const f497=(h_)=>((gelijk(h_.S,4)) && (h_.H<4) && (12<=h_.p && h_.p<=17));
const f498=(h_)=>((gelijk(h_.S,4)) && (h_.H<4) && (18<=h_.p && h_.p<=19));
const f499=(h_,geen_=f490)=>(geen_(h_) && (h_.C>=5) && (h_.D>=4) && (h_.C>h_.D) && (16<=h_.p && h_.p<=19));
const f500=(h_,M_="♥")=>((gelijk(h_.n(M_),3)) && (min(h_.l)<=1) && (12<=h_.p && h_.p<=14));
const f501=(h_,g_=f500,M_="♥")=>((!gelijk(h_.n(M_),4)) && g_(h_));
const f502=(h_,M_="♥",a_=12,c_=14)=>((gelijk(h_.n(M_),4)) && (a_<=f188(h_) && f188(h_)<=c_));
const f503=(h_,t_="Met 4 krt. ♥ en 12-14 pt. steun je met 2♥.")=>f193(h_,t_);
const f504=(h_,M_="♥",a_=15,c_=17)=>((gelijk(h_.n(M_),4)) && (a_<=f188(h_) && f188(h_)<=c_));
const f505=(h_,t_="Met 4 krt. ♥ en 15-17 pt. steun je met 3♥.")=>f193(h_,t_);
const f506=(h_,M_="♥",a_=18,c_=30)=>((gelijk(h_.n(M_),4)) && (a_<=f188(h_) && f188(h_)<=c_));
const f507=(h_,t_="Met 4 krt. ♥ en vanaf 18 pt. steun je met 4♥.")=>f193(h_,t_);
const f508=(h_,M_="♠")=>(gelijk(h_.n(M_),4));
const f509=(h_,a_=12,b_=14,fit_=f508)=>(fit_(h_) && (a_<=h_.p && h_.p<=b_));
const f510=(h_,g_=f509,M_="♠")=>((!gelijk(h_.n(M_),4)) && g_(h_));
const f511=(h_,a_=15,b_=17,fit_=f508)=>(fit_(h_) && (a_<=h_.p && h_.p<=b_));
const f512=(h_,g_=f511,M_="♠")=>((!gelijk(h_.n(M_),4)) && g_(h_));
const f513=(h_,a_=18,b_=19,fit_=f508)=>(fit_(h_) && (a_<=h_.p && h_.p<=b_));
const f514=(h_,g_=f513,M_="♠")=>((!gelijk(h_.n(M_),4)) && g_(h_));
const f515=(h_,M_="♠")=>((h_.n(M_)<4) && !((gelijk(M_,"♥")) && (h_.S>=4)));
const f516=(h_,geen_=f515)=>(geen_(h_) && h_.bal && (12<=h_.p && h_.p<=13));
const f517=(h_,geen_=f515)=>(geen_(h_) && h_.bal && (18<=h_.p && h_.p<=19));
const f518=(h_,m_="♣",geen_=f515)=>(geen_(h_) && (gelijk(h_.n(m_),6)) && (op(h_.q,1)<4));
const f519=(h_,a_=11,c_=14,lang_=f518)=>(lang_(h_) && (a_<=h_.p && h_.p<=c_));
const f520=(h_,a_=15,c_=17,lang_=f518)=>(lang_(h_) && (a_<=h_.p && h_.p<=c_));
const f521=(h_,a_=18,c_=19,lang_=f518)=>(lang_(h_) && (a_<=h_.p && h_.p<=c_));
const f522=(h_,geen_=f515)=>(geen_(h_) && (h_.C>=5) && (h_.D>=4) && (h_.C>h_.D) && (16<=h_.p && h_.p<=19));
const f523=(h_,m_="♣")=>((h_.S<4) && (gelijk(h_.H,4)) && (h_.n(m_)>=5) && (16<=h_.p && h_.p<=19));
const f524=(h_,M_="♠")=>((gelijk(h_.n(M_),3)) && (min(h_.l)<=1) && (12<=h_.p && h_.p<=14));
const f525=(h_,g_=f524,M_="♠")=>((!gelijk(h_.n(M_),4)) && g_(h_));
const f526=(h_,M_="♠",a_=12,c_=14)=>((gelijk(h_.n(M_),4)) && (a_<=f188(h_) && f188(h_)<=c_));
const f527=(h_,M_="♠",a_=15,c_=17)=>((gelijk(h_.n(M_),4)) && (a_<=f188(h_) && f188(h_)<=c_));
const f528=(h_,M_="♠",a_=18,c_=30)=>((gelijk(h_.n(M_),4)) && (a_<=f188(h_) && f188(h_)<=c_));
const f529=(h_,m_="♦")=>(gelijk(f180(h_,0),plus("1",m_)));
const f530=(h_,f_=f529,m_="♦")=>(f181(h_,m_) && f_(h_));
const f531=(h_,m_="♦",geen_=f490)=>(geen_(h_) && (gelijk(h_.n(m_),6)) && (op(h_.q,1)<4));
const f532=(h_,a_=11,c_=14,lang_=f531)=>(lang_(h_) && (a_<=h_.p && h_.p<=c_));
const f533=(h_,a_=15,c_=17,lang_=f531)=>(lang_(h_) && (a_<=h_.p && h_.p<=c_));
const f534=(h_,a_=18,c_=19,lang_=f531)=>(lang_(h_) && (a_<=h_.p && h_.p<=c_));
const f535=(h_,geen_=f490)=>(geen_(h_) && (h_.D>=5) && (h_.C>=4) && (12<=h_.p && h_.p<=17));
const f536=(h_,m_="♦",geen_=f515)=>(geen_(h_) && (gelijk(h_.n(m_),6)) && (op(h_.q,1)<4));
const f537=(h_,a_=11,c_=14,lang_=f536)=>(lang_(h_) && (a_<=h_.p && h_.p<=c_));
const f538=(h_,a_=15,c_=17,lang_=f536)=>(lang_(h_) && (a_<=h_.p && h_.p<=c_));
const f539=(h_,a_=18,c_=19,lang_=f536)=>(lang_(h_) && (a_<=h_.p && h_.p<=c_));
const f540=(h_,geen_=f515)=>(geen_(h_) && (h_.D>=5) && (h_.C>=4) && (12<=h_.p && h_.p<=17));
const f541=(h_,m_="♦")=>((h_.S<4) && (gelijk(h_.H,4)) && (h_.n(m_)>=5) && (16<=h_.p && h_.p<=19));
const f542=(h_)=>(gelijk(f180(h_,0),"1♣"));
const f543=(h_,f_=f542)=>(f175(h_) && f_(h_));
const f544=(h_,f_=f543,m_="♣")=>(f181(h_,m_) && f_(h_));
const f545=(h_,f_=f544)=>(f481(h_) || f_(h_));
const f546=(h_,M_="♥")=>((gelijk(h_.n(M_),4)) && (h_.C>=5) && (16<=h_.p && h_.p<=19));
const f547=(h_,M_="♠")=>((gelijk(h_.n(M_),4)) && (h_.C>=5) && (16<=h_.p && h_.p<=19));
const f548=(h_)=>(h_.bal && (12<=h_.p && h_.p<=13));
const f549=(h_)=>plus("Evenwichtig met 12-13 pt.: 1SA.",((gelijk(max(h_.S,h_.H),4))?" Je vierkaart hoog sla je over: partner heeft er meestal geen, en 1♥ of 1♠ is 16-19 pt.":""));
const f550=(h_)=>((gelijk(h_.C,5)) && (min(h_.l)<=1) && (h_.D<4) && (11<=h_.p && h_.p<=15));
const f551=(h_)=>((gelijk(h_.C,6)) && (11<=h_.p && h_.p<=15));
const f552=(h_)=>((gelijk(h_.C,6)) && (15<=h_.p && h_.p<=17));
const f553=(h_)=>((gelijk(h_.C,6)) && (18<=h_.p && h_.p<=19));
const f554=(h_)=>(gelijk(f180(h_,0),"1♦"));
const f555=(h_,f_=f554,m_="♦")=>(f181(h_,m_) && f_(h_));
const f556=(h_)=>((gelijk(h_.D,6)) && (11<=h_.p && h_.p<=14));
const f557=(h_,M_="♥")=>((gelijk(h_.n(M_),4)) && (h_.D>=5) && (16<=h_.p && h_.p<=19));
const f558=(h_,M_="♠")=>((gelijk(h_.n(M_),4)) && (h_.D>=5) && (16<=h_.p && h_.p<=19));
const f559=(h_)=>(h_.bal && (12<=h_.p && h_.p<=13) && (max(h_.S,h_.H)<4));
const f560=(h_)=>((gelijk(h_.D,6)) && (15<=h_.p && h_.p<=17));
const f561=(h_)=>((gelijk(h_.D,6)) && (18<=h_.p && h_.p<=19));
const f562=(h_)=>((gelijk(h_.D,6)) && (gelijk(h_.S,3)) && (15<=h_.p && h_.p<=19) && (som((()=>{const u=[];for(const k_ of "AHVB")u.push((zit(k_,h_.k("♠"))));return u})())>=2) && (h_.H<4));
const f563=(h_)=>(h_.H>=h_.S);
const f564=(h_)=>((gelijk(h_.S,h_.H))?"4-4 in de hoge kleuren: dan bied je altijd 2♥.":"♥ is je langste hoge kleur.");
const f565=(h_)=>(h_.S>h_.H);
const f566=(na_,h_)=>false;
const f567=(na_,h_)=>{var e_=op(P,na_);if((!waar(op(e_,0)(h_)) || f566(na_,h_))){return null;}var ok_=(()=>{const u=[];for(const r_ of op(e_,1))if(waar(op(r_,1)(h_)))u.push(op(r_,0));return u})();return ((gelijk(len(ok_),1))?ok_.pop():null);};
const f568=(h_,m_="♣",M_="♥")=>((h_.n(M_)>=4) && (f188(h_)<=16) && (gelijk(f567(plus("1",m_),h_),plus("1",M_))));
const f569=(t_)=>((t_<=10)?0:((t_<=12)?1:2));
const f570=(h_,f_=f568,M_="♥",vak_=f569)=>(f_(h_) && (gelijk(vak_(f188(h_)),vak_((plus(f188(h_),h_.n(M_))-4)))));
const f571=(h_)=>(f188(h_)<=10);
const f572=(h_)=>f193(h_,"T/m 10 pt. pas je.");
const f573=(h_)=>(11<=f188(h_) && f188(h_)<=12);
const f574=(h_,M_="♥")=>f193(h_,["Met 11-12 pt. nodig je uit met 3",M_,"."].join(''));
const f575=(h_)=>(f188(h_)>=13);
const f576=(h_,M_="♥")=>f193(h_,["Vanaf 13 pt. bied je 4",M_,"."].join(''));
const f577=(h_,m_="♣",M_="♥")=>((gelijk(h_.n(M_),4)) && (12<=h_.p && h_.p<=14) && ((gelijk(f179(h_,false),plus("1",m_))) || ((gelijk(m_,"♣")) && f481(h_))));
const f578=(h_,f_=f577)=>(f175(h_) && f_(h_));
const f579=(h_,f_=f578,m_="♣")=>(f181(h_,m_) && f_(h_));
const f580=(h_,f_=f579)=>(f_(h_) && (f188(h_)<=14));
const f581=(h_)=>(gelijk(f188(h_),12));
const f582=(h_)=>f193(h_,"Met 12 pt. heb je een minimum en pas je.");
const f583=(h_,M_="♥")=>f193(h_,["Vanaf 13 pt. neem je de uitnodiging aan met 4",M_,"."].join(''));
const f584=(h_,m_="♣",M_="♠")=>((h_.n(M_)>=4) && (f188(h_)<=16) && (gelijk(f567(plus("1",m_),h_),plus("1",M_))));
const f585=(h_,f_=f584,M_="♠",vak_=f569)=>(f_(h_) && (gelijk(vak_(f188(h_)),vak_((plus(f188(h_),h_.n(M_))-4)))));
const f586=(h_,M_="♠")=>f193(h_,["Met 11-12 pt. nodig je uit met 3",M_,"."].join(''));
const f587=(h_,M_="♠")=>f193(h_,["Vanaf 13 pt. bied je 4",M_,"."].join(''));
const f588=(h_,m_="♣",M_="♠")=>((gelijk(h_.n(M_),4)) && (12<=h_.p && h_.p<=14) && ((gelijk(f179(h_,false),plus("1",m_))) || ((gelijk(m_,"♣")) && f481(h_))));
const f589=(h_,f_=f588)=>(f175(h_) && f_(h_));
const f590=(h_,f_=f589,m_="♣")=>(f181(h_,m_) && f_(h_));
const f591=(h_,f_=f590)=>(f_(h_) && (f188(h_)<=14));
const f592=(h_,M_="♠")=>f193(h_,["Vanaf 13 pt. neem je de uitnodiging aan met 4",M_,"."].join(''));
const f593=(h_,m_="♦",M_="♥")=>((h_.n(M_)>=4) && (f188(h_)<=16) && (gelijk(f567(plus("1",m_),h_),plus("1",M_))));
const f594=(h_,f_=f593,M_="♥",vak_=f569)=>(f_(h_) && (gelijk(vak_(f188(h_)),vak_((plus(f188(h_),h_.n(M_))-4)))));
const f595=(h_,m_="♦",M_="♥")=>((gelijk(h_.n(M_),4)) && (12<=h_.p && h_.p<=14) && ((gelijk(f179(h_,false),plus("1",m_))) || ((gelijk(m_,"♣")) && f481(h_))));
const f596=(h_,f_=f595,m_="♦")=>(f181(h_,m_) && f_(h_));
const f597=(h_,f_=f596)=>(f_(h_) && (f188(h_)<=14));
const f598=(h_,m_="♦",M_="♠")=>((h_.n(M_)>=4) && (f188(h_)<=16) && (gelijk(f567(plus("1",m_),h_),plus("1",M_))));
const f599=(h_,f_=f598,M_="♠",vak_=f569)=>(f_(h_) && (gelijk(vak_(f188(h_)),vak_((plus(f188(h_),h_.n(M_))-4)))));
const f600=(h_,m_="♦",M_="♠")=>((gelijk(h_.n(M_),4)) && (12<=h_.p && h_.p<=14) && ((gelijk(f179(h_,false),plus("1",m_))) || ((gelijk(m_,"♣")) && f481(h_))));
const f601=(h_,f_=f600,m_="♦")=>(f181(h_,m_) && f_(h_));
const f602=(h_,f_=f601)=>(f_(h_) && (f188(h_)<=14));
const f603=(h_,t_)=>{return plus(som((()=>{const u=[];for(const x_ of h_.h)u.push((zit("A",x_)));return u})()),(zit("H",h_.k(t_))));};
const f604=(h_)=>{var k_=f603(h_,"♣");var v_=(zit("V",h_.k("♣")));return ((k_<5) && (gelijk("5♣",op(["5♣","5♦",(waar(v_)?"5♠":"5♥"),"5♣","5♦"],k_))));};
const f605=(h_)=>{var k_=f603(h_,"♣");var a_=som((()=>{const u=[];for(const x_ of h_.h)u.push((zit("A",x_)));return u})());return plus(plus(plus(["RKC met ♣ als troef: ",a_," ",((gelijk(a_,1))?"aas":"azen")].join(''),((zit("H",h_.k("♣")))?" en ♣H":", geen ♣H")),[", dus ",k_," keycard",((gelijk(k_,1))?"":"s"),"."].join('')),((gelijk(k_,2))?[" Met twee keycards vertel je ook over ♣V: die heb je ",((zit("V",h_.k("♣")))?"wel":"niet"),"."].join(''):" 5♣ is 0 of 3, 5♦ is 1 of 4."));};
const f606=(h_)=>{var k_=f603(h_,"♣");var v_=(zit("V",h_.k("♣")));return ((k_<5) && (gelijk("5♦",op(["5♣","5♦",(waar(v_)?"5♠":"5♥"),"5♣","5♦"],k_))));};
const f607=(h_)=>{var k_=f603(h_,"♣");var v_=(zit("V",h_.k("♣")));return ((k_<5) && (gelijk("5♥",op(["5♣","5♦",(waar(v_)?"5♠":"5♥"),"5♣","5♦"],k_))));};
const f608=(h_)=>{var k_=f603(h_,"♣");var v_=(zit("V",h_.k("♣")));return ((k_<5) && (gelijk("5♠",op(["5♣","5♦",(waar(v_)?"5♠":"5♥"),"5♣","5♦"],k_))));};
const f609=(h_,M_="♥")=>((h_.p>=12) && (gelijk(f180(h_,0),plus("1",M_))) && (h_.n(M_)<=6) && (h_.n(op({"♥":"♠","♠":"♥"},M_))<=4) && (op(h_.q,1)<5));
const f610=(h_)=>(h_.bal && (h_.p<=13));
const f611=(h_,an_=["♣","♦"])=>(()=>{const u=[];for(const s_ of an_)if(((h_.n(s_)>=4) && (gelijk(h_.n(s_),max((()=>{const u=[];for(const x_ of an_)u.push(h_.n(x_));return u})())))))u.push(s_);return u})();
const f612=(h_,s_="♣",M_="♥",lang_=f611)=>((gelijk(h_.n(M_),5)) && (gelijk(lang_(h_),[s_])) && (h_.p<=17));
const f613=(h_,s_="♦",M_="♥",lang_=f611)=>((gelijk(h_.n(M_),5)) && (gelijk(lang_(h_),[s_])) && (h_.p<=17));
const f614=(h_,M_="♥",an_=["♣","♦"])=>((gelijk(h_.n(M_),6)) && alle((()=>{const u=[];for(const s_ of an_)u.push((h_.n(s_)<4));return u})()));
const f615=(h_,een6_=f614)=>(een6_(h_) && (h_.p<=14));
const f616=(h_,een6_=f614)=>(een6_(h_) && (15<=h_.p && h_.p<=17));
const f617=(h_)=>(h_.bal && (18<=h_.p && h_.p<=19));
const f618=(h_,s_="♣",M_="♥",lang_=f611)=>((gelijk(h_.n(M_),5)) && (gelijk(lang_(h_),[s_])) && (18<=h_.p && h_.p<=19));
const f619=(h_,s_="♦",M_="♥",lang_=f611)=>((gelijk(h_.n(M_),5)) && (gelijk(lang_(h_),[s_])) && (18<=h_.p && h_.p<=19));
const f620=(h_,M_="♠")=>((h_.p>=12) && (gelijk(f180(h_,0),plus("1",M_))) && (h_.n(M_)<=6) && (h_.n(op({"♥":"♠","♠":"♥"},M_))<=4) && (op(h_.q,1)<5));
const f621=(h_,an_=["♣","♦","♥"])=>(()=>{const u=[];for(const s_ of an_)if(((h_.n(s_)>=4) && (gelijk(h_.n(s_),max((()=>{const u=[];for(const x_ of an_)u.push(h_.n(x_));return u})())))))u.push(s_);return u})();
const f622=(h_,s_="♣",M_="♠",lang_=f621)=>((gelijk(h_.n(M_),5)) && (gelijk(lang_(h_),[s_])) && (h_.p<=17));
const f623=(h_,s_="♦",M_="♠",lang_=f621)=>((gelijk(h_.n(M_),5)) && (gelijk(lang_(h_),[s_])) && (h_.p<=17));
const f624=(h_,s_="♥",M_="♠",lang_=f621)=>((gelijk(h_.n(M_),5)) && (gelijk(lang_(h_),[s_])) && (h_.p<=17));
const f625=(h_,M_="♠",an_=["♣","♦","♥"])=>((gelijk(h_.n(M_),6)) && alle((()=>{const u=[];for(const s_ of an_)u.push((h_.n(s_)<4));return u})()));
const f626=(h_,een6_=f625)=>(een6_(h_) && (h_.p<=14));
const f627=(h_,een6_=f625)=>(een6_(h_) && (15<=h_.p && h_.p<=17));
const f628=(h_,s_="♣",M_="♠",lang_=f621)=>((gelijk(h_.n(M_),5)) && (gelijk(lang_(h_),[s_])) && (18<=h_.p && h_.p<=19));
const f629=(h_,s_="♦",M_="♠",lang_=f621)=>((gelijk(h_.n(M_),5)) && (gelijk(lang_(h_),[s_])) && (18<=h_.p && h_.p<=19));
const f630=(h_,s_="♥",M_="♠",lang_=f621)=>((gelijk(h_.n(M_),5)) && (gelijk(lang_(h_),[s_])) && (18<=h_.p && h_.p<=19));
const f631=(h_,m_="♣")=>((gelijk(f567(plus("1",m_),h_),"1♥")) && (gelijk(h_.H,4)) && (h_.S<4) && (h_.p<=10) && (max(h_.D,h_.C)<6));
const f632=(h_,m_="♣")=>((gelijk(f567(plus("1",m_),h_),"1♥")) && (h_.S>=4));
const f633=(h_,f_=f631,S4_=f632)=>(f_(h_) || S4_(h_));
const f634=(h_)=>((5<=h_.H && h_.H<=6) && (h_.S<4) && (max(h_.D,h_.C)<=4));
const f635=(h_,f_=f633,rp_=f634)=>(rp_(h_) || f_(h_));
const f636=(h_,f_=f332)=>((h_.S<4) && f_(h_));
const f637=(h_)=>[h_.p," pt., 4 krt. ♥ en geen 4 krt. ♠: 1SA. Dat is 6-10 pt. Op 1♠ pas je niet."].join('');
const f638=(h_)=>f190(h_,"♠",4);
const f639=(h_,T_=f638)=>((h_.S>=4) && (T_(h_)<=10));
const f640=(h_)=>f193(h_,"4 krt. ♠ en 6-10 pt.: 2♠.",f189(h_,"♠",4));
const f641=(h_,T_=f638)=>((h_.S>=4) && (11<=T_(h_) && T_(h_)<=12));
const f642=(h_)=>f193(h_,"4 krt. ♠ en 11-12 pt.: 3♠ nodigt uit.",f189(h_,"♠",4));
const f643=(h_,T_=f638)=>((h_.S>=4) && (13<=T_(h_) && T_(h_)<=17));
const f644=(h_)=>f193(h_,"4 krt. ♠ en 13+ pt.: 4♠.",f189(h_,"♠",4));
const f645=(h_,rp_=f634)=>(rp_(h_) && (6<=h_.p && h_.p<=10) && (gelijk(h_.H,5)));
const f646=(h_,rp_=f634)=>(rp_(h_) && (11<=h_.p && h_.p<=12));
const f647=(h_,rp_=f634)=>(rp_(h_) && (13<=h_.p && h_.p<=17));
const f648=(h_,m_="♦")=>((gelijk(f567(plus("1",m_),h_),"1♥")) && (gelijk(h_.H,4)) && (h_.S<4) && (h_.p<=10) && (max(h_.D,h_.C)<6));
const f649=(h_,m_="♦")=>((gelijk(f567(plus("1",m_),h_),"1♥")) && (h_.S>=4));
const f650=(h_,f_=f648,S4_=f649)=>(f_(h_) || S4_(h_));
const f651=(h_,f_=f650,rp_=f634)=>(rp_(h_) || f_(h_));
const f652=(h_,m_="♣",M_="♥")=>((h_.p>=12) && (gelijk(f180(h_,0),plus("1",m_))) && (h_.n(M_)>=3));
const f653=(h_,M_="♥")=>f190(h_,M_,6);
const f654=(h_,T_=f653)=>(T_(h_)<=14);
const f655=(h_)=>f193(h_,"T/m 14 pt. pas je.",f189(h_,"♥",6));
const f656=(h_,T_=f653)=>(15<=T_(h_) && T_(h_)<=17);
const f657=(h_)=>f193(h_,"Met 15-17 pt. nodig je uit met 3♥.",f189(h_,"♥",6));
const f658=(h_,T_=f653)=>(T_(h_)>=18);
const f659=(h_)=>f193(h_,"Vanaf 18 pt. bied je 4♥.",f189(h_,"♥",6));
const f660=(h_,m_="♣",M_="♥")=>((gelijk(f567(plus("1",m_),h_),plus("2",M_))) && ((h_.p>=9) || (f188(h_)<=8)));
const f661=(h_)=>(h_.p<=8);
const f662=(h_)=>(h_.p>=9);
const f663=(h_,m_="♣",M_="♠")=>((h_.p>=12) && (gelijk(f180(h_,0),plus("1",m_))) && (h_.n(M_)>=3));
const f664=(h_,M_="♠")=>f190(h_,M_,6);
const f665=(h_,T_=f664)=>(T_(h_)<=14);
const f666=(h_)=>f193(h_,"T/m 14 pt. pas je.",f189(h_,"♠",6));
const f667=(h_,T_=f664)=>(15<=T_(h_) && T_(h_)<=17);
const f668=(h_)=>f193(h_,"Met 15-17 pt. nodig je uit met 3♠.",f189(h_,"♠",6));
const f669=(h_,T_=f664)=>(T_(h_)>=18);
const f670=(h_)=>f193(h_,"Vanaf 18 pt. bied je 4♠.",f189(h_,"♠",6));
const f671=(h_,m_="♣",M_="♠")=>((gelijk(f567(plus("1",m_),h_),plus("2",M_))) && ((h_.p>=9) || (f188(h_)<=8)));
const f672=(h_,m_="♦",M_="♥")=>((h_.p>=12) && (gelijk(f180(h_,0),plus("1",m_))) && (h_.n(M_)>=3));
const f673=(h_,m_="♦",M_="♥")=>((gelijk(f567(plus("1",m_),h_),plus("2",M_))) && ((h_.p>=9) || (f188(h_)<=8)));
const f674=(h_,m_="♦",M_="♠")=>((h_.p>=12) && (gelijk(f180(h_,0),plus("1",m_))) && (h_.n(M_)>=3));
const f675=(h_,m_="♦",M_="♠")=>((gelijk(f567(plus("1",m_),h_),plus("2",M_))) && ((h_.p>=9) || (f188(h_)<=8)));
const f676=(h_,M_="♥")=>(gelijk(f567(plus("1",M_),h_),"1SA"));
const f677=(h_,s_="♣")=>((h_.n(s_)>=4) && (h_.p<=8));
const f678=(h_,s_="♣",M_="♥")=>((gelijk(h_.n(M_),2)) && (h_.n(s_)<=3) && (h_.p<=8));
const f679=(h_,s_="♣")=>((h_.n(s_)<=3) && (h_.p>=9));
const f680=(h_,s_="♦")=>((h_.n(s_)>=4) && (h_.p<=8));
const f681=(h_,s_="♦",M_="♥")=>((gelijk(h_.n(M_),2)) && (h_.n(s_)<=3) && (h_.p<=8));
const f682=(h_,s_="♦")=>((h_.n(s_)<=3) && (h_.p>=9));
const f683=(h_,M_="♠")=>(gelijk(f567(plus("1",M_),h_),"1SA"));
const f684=(h_,s_="♣",M_="♠")=>((gelijk(h_.n(M_),2)) && (h_.n(s_)<=3) && (h_.p<=8));
const f685=(h_,s_="♦",M_="♠")=>((gelijk(h_.n(M_),2)) && (h_.n(s_)<=3) && (h_.p<=8));
const f686=(h_,s_="♥")=>((h_.n(s_)>=4) && (h_.p<=8));
const f687=(h_,s_="♥",M_="♠")=>((gelijk(h_.n(M_),2)) && (h_.n(s_)<=3) && (h_.p<=8));
const f688=(h_,s_="♥")=>((h_.n(s_)<=3) && (h_.p>=9));
const f689=(h_,o_="♣")=>(gelijk(f567(plus("1",o_),h_),"1SA"));
const f690=(h_)=>(gelijk(h_.p,6));
const f691=(h_)=>(h_.p>=7);
const f692=(h_)=>[h_.p," pt. tegenover 18-19: 3SA. Passen doe je alleen met 6 pt."].join('');
const f693=(h_,o_="♦")=>(gelijk(f567(plus("1",o_),h_),"1SA"));
const f694=(h_,o_="♥")=>(gelijk(f567(plus("1",o_),h_),"1SA"));
const f695=(h_,o_="♠")=>(gelijk(f567(plus("1",o_),h_),"1SA"));
const f696=(h_,m_="♣")=>((h_.p>=12) && (gelijk(f180(h_,0),plus("1",m_))));
const f697=(h_,m_="♣")=>(()=>{const u=[];for(const s_ of "♣♦♥♠")if(((!gelijk(s_,m_)) && (h_.n(s_)>=4)))u.push(s_);return u})();
const f698=(h_,m_="♣",vier_=f697)=>((gelijk(h_.n(m_),6)) && !waar(vier_(h_)));
const f699=(h_,zes_=f698)=>(zes_(h_) && (h_.p<=14));
const f700=(h_,zes_=f698)=>(zes_(h_) && (15<=h_.p && h_.p<=17));
const f701=(h_,s_="♦",m_="♣",vier_=f697)=>((h_.n(m_)>=5) && (h_.n(m_)>h_.n(s_)) && (gelijk(vier_(h_),[s_])) && (16<=h_.p && h_.p<=19));
const f702=(h_,s_="♥",m_="♣",vier_=f697)=>((h_.n(m_)>=5) && (h_.n(m_)>h_.n(s_)) && (gelijk(vier_(h_),[s_])) && (16<=h_.p && h_.p<=19));
const f703=(h_,s_="♠",m_="♣",vier_=f697)=>((h_.n(m_)>=5) && (h_.n(m_)>h_.n(s_)) && (gelijk(vier_(h_),[s_])) && (16<=h_.p && h_.p<=19));
const f704=(h_,m_="♣")=>((12<=h_.p && h_.p<=17) && h_.bal && (gelijk(f180(h_,0),plus("1",m_))));
const f705=(h_)=>(h_.p<=12);
const f706=(h_)=>(h_.p>=13);
const f707=(h_,m_="♣",M_="♥")=>((gelijk(f567(plus("1",m_),h_),plus("1",M_))) && (h_.n(op({"♥":"♠","♠":"♥"},M_))<=4) && (h_.n(m_)<=3));
const f708=(h_,M_="♥")=>((h_.p<=10) && (h_.n(M_)<=5));
const f709=(h_)=>(h_.bal && (11<=h_.p && h_.p<=12));
const f710=(h_)=>(h_.bal && (13<=h_.p && h_.p<=15));
const f711=(h_,m_="♣",M_="♥")=>((h_.p>=12) && (gelijk(h_.n(m_),6)) && (gelijk(f567(["1",m_," > 1",M_].join(''),h_),plus("2",m_))));
const f712=(h_,m_="♣",M_="♠")=>((gelijk(f567(plus("1",m_),h_),plus("1",M_))) && (h_.n(op({"♥":"♠","♠":"♥"},M_))<=4) && (h_.n(m_)<=3));
const f713=(h_,M_="♠")=>((h_.p<=10) && (h_.n(M_)<=5));
const f714=(h_,m_="♣",M_="♠")=>((h_.p>=12) && (gelijk(h_.n(m_),6)) && (gelijk(f567(["1",m_," > 1",M_].join(''),h_),plus("2",m_))));
const f715=(h_,m_="♣")=>((h_.p>=12) && (gelijk(f567(["1",m_," > 1♥"].join(''),h_),"1♠")) && (h_.n(m_)<=5) && (op(h_.q,1)<5));
const f716=(h_)=>[h_.p," pt.: passen. Vanaf 16 pt. nodig je uit met 2SA."].join('');
const f717=(h_)=>(16<=h_.p && h_.p<=17);
const f718=(h_,n_="1♣ > 1♥ > 1♠")=>(gelijk(f567(n_,h_),"1SA"));
const f719=(h_,m_="♦")=>((h_.p>=12) && (gelijk(f180(h_,0),plus("1",m_))));
const f720=(h_,m_="♦")=>(()=>{const u=[];for(const s_ of "♣♦♥♠")if(((!gelijk(s_,m_)) && (h_.n(s_)>=4)))u.push(s_);return u})();
const f721=(h_,m_="♦",vier_=f720)=>((gelijk(h_.n(m_),6)) && !waar(vier_(h_)));
const f722=(h_,zes_=f721)=>(zes_(h_) && (h_.p<=14));
const f723=(h_,zes_=f721)=>(zes_(h_) && (15<=h_.p && h_.p<=17));
const f724=(h_,s_="♥",m_="♦",vier_=f720)=>((h_.n(m_)>=5) && (h_.n(m_)>h_.n(s_)) && (gelijk(vier_(h_),[s_])) && (16<=h_.p && h_.p<=19));
const f725=(h_,s_="♠",m_="♦",vier_=f720)=>((h_.n(m_)>=5) && (h_.n(m_)>h_.n(s_)) && (gelijk(vier_(h_),[s_])) && (16<=h_.p && h_.p<=19));
const f726=(h_,m_="♦")=>((12<=h_.p && h_.p<=17) && h_.bal && (gelijk(f180(h_,0),plus("1",m_))));
const f727=(h_,m_="♦",M_="♥")=>((gelijk(f567(plus("1",m_),h_),plus("1",M_))) && (h_.n(op({"♥":"♠","♠":"♥"},M_))<=4) && (h_.n(m_)<=3));
const f728=(h_,m_="♦",M_="♥")=>((h_.p>=12) && (gelijk(h_.n(m_),6)) && (gelijk(f567(["1",m_," > 1",M_].join(''),h_),plus("2",m_))));
const f729=(h_,m_="♦",M_="♠")=>((gelijk(f567(plus("1",m_),h_),plus("1",M_))) && (h_.n(op({"♥":"♠","♠":"♥"},M_))<=4) && (h_.n(m_)<=3));
const f730=(h_,m_="♦",M_="♠")=>((h_.p>=12) && (gelijk(h_.n(m_),6)) && (gelijk(f567(["1",m_," > 1",M_].join(''),h_),plus("2",m_))));
const f731=(h_,m_="♦")=>((h_.p>=12) && (gelijk(f567(["1",m_," > 1♥"].join(''),h_),"1♠")) && (h_.n(m_)<=5) && (op(h_.q,1)<5));
const f732=(h_,n_="1♦ > 1♥ > 1♠")=>(gelijk(f567(n_,h_),"1SA"));
const f733=(h_)=>(h_.p<=21);
const f734=(h_)=>(gelijk(h_.p,22));
const f735=(h_)=>(8<=h_.p && h_.p<=9);
const f736=(h_,M_="♥")=>(h_.n(M_)>=3);
const f737=(h_,M_="♠")=>(h_.n(M_)>=3);
const f738=(h_,M_="♠")=>(h_.n(M_)<4);
const f739=(h_,M_="♥")=>(h_.n(M_)<4);
const f740=(h_)=>((gelijk(h_.S,4)) && (gelijk(h_.p,22)));
const f741=(h_)=>!((gelijk(h_.S,4)) && (gelijk(h_.p,22)));
const f742=(h_)=>(h_.p<=9);
const f743=(h_,rest_=["♦","♥","♠"],s_="♣")=>((11<=h_.p && h_.p<=15) && alle((()=>{const u=[];for(const x_ of rest_)u.push((3<=h_.n(x_) && h_.n(x_)<=4));return u})()) && (h_.n(s_)<=2));
const f744=(h_,rest_=["♦","♥","♠"])=>((17<=h_.p && h_.p<=20) && (gelijk(som((()=>{const u=[];for(const x_ of rest_)u.push((h_.n(x_)>=5));return u})()),1)) && (max(h_.l)<=6));
const f745=(h_,un_=["♥","♠"],mn_=["♦"])=>((10<=h_.p && h_.p<=15) && een((()=>{const u=[];for(const M_ of un_)u.push((gelijk(h_.n(M_),4)));return u})()) && een((()=>{const u=[];for(const m_ of mn_)u.push((h_.n(m_)>=5));return u})()) && alle((()=>{const u=[];for(const M_ of un_)u.push((h_.n(M_)<5));return u})()));
const f746=(h_)=>((h_.S>=4) && (h_.H>=4) && (plus(h_.S,h_.H)<=9) && (6<=h_.p && h_.p<=10));
const f747=(h_)=>((h_.S>=5) && (h_.H>=5) && (8<=h_.p && h_.p<=11));
const f748=(h_,x_="♦",rest_=["♦","♥","♠"],un_=["♥","♠"])=>((11<=h_.p && h_.p<=15) && (h_.n(x_)>=5) && alle((()=>{const u=[];for(const y_ of rest_)if((!gelijk(y_,x_)))u.push((h_.n(y_)<4));return u})()));
const f749=(h_,x_="♥",rest_=["♦","♥","♠"],un_=["♥","♠"])=>((11<=h_.p && h_.p<=15) && (h_.n(x_)>=5) && alle((()=>{const u=[];for(const y_ of rest_)if((!gelijk(y_,x_)))u.push((h_.n(y_)<4));return u})()));
const f750=(h_,x_="♠",rest_=["♦","♥","♠"],un_=["♥","♠"])=>((11<=h_.p && h_.p<=15) && (h_.n(x_)>=5) && alle((()=>{const u=[];for(const y_ of rest_)if((!gelijk(y_,x_)))u.push((h_.n(y_)<4));return u})()));
const f751=(h_)=>((16<=h_.p && h_.p<=20) && h_.bal);
const f752=(h_,rest_=["♣","♥","♠"],s_="♦")=>((11<=h_.p && h_.p<=15) && alle((()=>{const u=[];for(const x_ of rest_)u.push((3<=h_.n(x_) && h_.n(x_)<=4));return u})()) && (h_.n(s_)<=2));
const f753=(h_,rest_=["♣","♥","♠"])=>((17<=h_.p && h_.p<=20) && (gelijk(som((()=>{const u=[];for(const x_ of rest_)u.push((h_.n(x_)>=5));return u})()),1)) && (max(h_.l)<=6));
const f754=(h_,un_=["♥","♠"],mn_=["♣"])=>((10<=h_.p && h_.p<=15) && een((()=>{const u=[];for(const M_ of un_)u.push((gelijk(h_.n(M_),4)));return u})()) && een((()=>{const u=[];for(const m_ of mn_)u.push((h_.n(m_)>=5));return u})()) && alle((()=>{const u=[];for(const M_ of un_)u.push((h_.n(M_)<5));return u})()));
const f755=(h_,x_="♣",rest_=["♣","♥","♠"])=>((10<=h_.p && h_.p<=15) && (h_.n(x_)>=5) && alle((()=>{const u=[];for(const y_ of rest_)if((!gelijk(y_,x_)))u.push((h_.n(y_)<4));return u})()));
const f756=(h_,x_="♥",rest_=["♣","♥","♠"],un_=["♥","♠"])=>((11<=h_.p && h_.p<=15) && (h_.n(x_)>=5) && alle((()=>{const u=[];for(const y_ of rest_)if((!gelijk(y_,x_)))u.push((h_.n(y_)<4));return u})()));
const f757=(h_,x_="♠",rest_=["♣","♥","♠"],un_=["♥","♠"])=>((11<=h_.p && h_.p<=15) && (h_.n(x_)>=5) && alle((()=>{const u=[];for(const y_ of rest_)if((!gelijk(y_,x_)))u.push((h_.n(y_)<4));return u})()));
const f758=(h_,rest_=["♣","♦","♠"],s_="♥")=>((11<=h_.p && h_.p<=15) && alle((()=>{const u=[];for(const x_ of rest_)u.push((3<=h_.n(x_) && h_.n(x_)<=4));return u})()) && (h_.n(s_)<=2));
const f759=(h_,rest_=["♣","♦","♠"])=>((17<=h_.p && h_.p<=20) && (gelijk(som((()=>{const u=[];for(const x_ of rest_)u.push((h_.n(x_)>=5));return u})()),1)) && (max(h_.l)<=6));
const f760=(h_,un_=["♠"],mn_=["♣","♦"])=>((10<=h_.p && h_.p<=15) && een((()=>{const u=[];for(const M_ of un_)u.push((gelijk(h_.n(M_),4)));return u})()) && een((()=>{const u=[];for(const m_ of mn_)u.push((h_.n(m_)>=5));return u})()) && alle((()=>{const u=[];for(const M_ of un_)u.push((h_.n(M_)<5));return u})()));
const f761=(h_,o_="♠",r_=[6,10])=>((h_.n(o_)>=5) && (max(h_.C,h_.D)>=5) && (op(r_,0)<=h_.p && h_.p<=op(r_,1)));
const f762=(h_)=>((h_.C>=5) && (h_.D>=5) && (8<=h_.p && h_.p<=11));
const f763=(h_,x_="♣",rest_=["♣","♦","♠"])=>((10<=h_.p && h_.p<=15) && (h_.n(x_)>=5) && alle((()=>{const u=[];for(const y_ of rest_)if((!gelijk(y_,x_)))u.push((h_.n(y_)<4));return u})()));
const f764=(h_,x_="♦",rest_=["♣","♦","♠"])=>((10<=h_.p && h_.p<=15) && (h_.n(x_)>=5) && alle((()=>{const u=[];for(const y_ of rest_)if((!gelijk(y_,x_)))u.push((h_.n(y_)<4));return u})()));
const f765=(h_,x_="♠",rest_=["♣","♦","♠"],un_=["♠"])=>((11<=h_.p && h_.p<=15) && (h_.n(x_)>=5) && alle((()=>{const u=[];for(const y_ of rest_)if((!gelijk(y_,x_)))u.push((h_.n(y_)<4));return u})()));
const f766=(h_,rest_=["♣","♦","♥"],s_="♠")=>((11<=h_.p && h_.p<=15) && alle((()=>{const u=[];for(const x_ of rest_)u.push((3<=h_.n(x_) && h_.n(x_)<=4));return u})()) && (h_.n(s_)<=2));
const f767=(h_,rest_=["♣","♦","♥"])=>((17<=h_.p && h_.p<=20) && (gelijk(som((()=>{const u=[];for(const x_ of rest_)u.push((h_.n(x_)>=5));return u})()),1)) && (max(h_.l)<=6));
const f768=(h_,un_=["♥"],mn_=["♣","♦"])=>((10<=h_.p && h_.p<=15) && een((()=>{const u=[];for(const M_ of un_)u.push((gelijk(h_.n(M_),4)));return u})()) && een((()=>{const u=[];for(const m_ of mn_)u.push((h_.n(m_)>=5));return u})()) && alle((()=>{const u=[];for(const M_ of un_)u.push((h_.n(M_)<5));return u})()));
const f769=(h_,o_="♥",r_=[8,11])=>((h_.n(o_)>=5) && (max(h_.C,h_.D)>=5) && (op(r_,0)<=h_.p && h_.p<=op(r_,1)));
const f770=(h_,x_="♣",rest_=["♣","♦","♥"])=>((10<=h_.p && h_.p<=15) && (h_.n(x_)>=5) && alle((()=>{const u=[];for(const y_ of rest_)if((!gelijk(y_,x_)))u.push((h_.n(y_)<4));return u})()));
const f771=(h_,x_="♦",rest_=["♣","♦","♥"])=>((10<=h_.p && h_.p<=15) && (h_.n(x_)>=5) && alle((()=>{const u=[];for(const y_ of rest_)if((!gelijk(y_,x_)))u.push((h_.n(y_)<4));return u})()));
const f772=(h_,x_="♥",rest_=["♣","♦","♥"])=>((10<=h_.p && h_.p<=15) && (h_.n(x_)>=5) && alle((()=>{const u=[];for(const y_ of rest_)if((!gelijk(y_,x_)))u.push((h_.n(y_)<4));return u})()));
const f773=(h_)=>((h_.S>=4) && (h_.H>=4) && (plus(h_.S,h_.H)<=9) && (10<=h_.p && h_.p<=15));
const f774=(h_)=>((max(h_.S,h_.H)>=6) && (min(h_.S,h_.H)<4) && (max(h_.D,h_.C)<5) && (10<=h_.p && h_.p<=15));
const f775=(h_,M_="♥")=>((gelijk(h_.n(M_),5)) && (h_.n(op({"♥":"♠","♠":"♥"},M_))<4) && (max(h_.C,h_.D)>=4) && (10<=h_.p && h_.p<=15));
const f776=(h_,M_="♠")=>((gelijk(h_.n(M_),5)) && (h_.n(op({"♥":"♠","♠":"♥"},M_))<4) && (max(h_.C,h_.D)>=4) && (10<=h_.p && h_.p<=15));
const f777=(h_)=>((h_.C>=5) && (h_.D>=5) && (10<=h_.p && h_.p<=15));
const f778=(h_)=>((16<=h_.p && h_.p<=18) && h_.bal);
const f779=(h_)=>((11<=h_.p && h_.p<=15) && h_.bal && (max(h_.S,h_.H)<5) && !(gelijk(h_.S,h_.H) && gelijk(h_.H,4)));
const f780=(h_,rest_=["♣","♥","♠"],X_="♦")=>((13<=h_.p && h_.p<=15) && alle((()=>{const u=[];for(const x_ of rest_)u.push((3<=h_.n(x_) && h_.n(x_)<=4));return u})()) && (h_.n(X_)<=2));
const f781=(h_)=>((16<=h_.p && h_.p<=18) && h_.bal && (max(h_.S,h_.H)<5));
const f782=(h_,x_="♣",rest_=["♣","♥","♠"])=>((12<=h_.p && h_.p<=15) && (h_.n(x_)>=6) && alle((()=>{const u=[];for(const y_ of rest_)if((!gelijk(y_,x_)))u.push((h_.n(y_)<4));return u})()) && (len(snij(uniek(h_.k(x_)),uniek("AHV")))>=2));
const f783=(h_)=>som((()=>{const u=[];for(const k_ of h_.h)u.push(f177(k_));return u})());
const f784=(h_,a_=["♥","♠"])=>((14<=h_.p && h_.p<=18) && alle((()=>{const u=[];for(const x_ of a_)u.push((h_.n(x_)>=5));return u})()) && (!waar(true) || (f783(h_)<=5)));
const f785=(h_,M_)=>(len(snij(uniek(h_.k(M_)),uniek("AHV")))>=2);
const f786=(h_,x_="♥",rest_=["♣","♥","♠"])=>(alle((()=>{const u=[];for(const y_ of rest_)if((!gelijk(y_,x_)))u.push((h_.n(y_)<4));return u})()) && f785(h_,x_));
const f787=(h_,x_="♥",kort_=f786)=>(kort_(h_) && (gelijk(h_.n(x_),5)) && (10<=h_.p && h_.p<=15));
const f788=(h_,x_="♥",kort_=f786)=>(kort_(h_) && (gelijk(h_.n(x_),6)) && (10<=h_.p && h_.p<=11));
const f789=(h_,x_="♥",kort_=f786)=>(kort_(h_) && (gelijk(h_.n(x_),6)) && (12<=h_.p && h_.p<=15));
const f790=(h_,x_="♠",rest_=["♣","♥","♠"])=>(alle((()=>{const u=[];for(const y_ of rest_)if((!gelijk(y_,x_)))u.push((h_.n(y_)<4));return u})()) && f785(h_,x_));
const f791=(h_,x_="♠",kort_=f790)=>(kort_(h_) && (gelijk(h_.n(x_),5)) && (10<=h_.p && h_.p<=15));
const f792=(h_,x_="♠",kort_=f790)=>(kort_(h_) && (gelijk(h_.n(x_),6)) && (10<=h_.p && h_.p<=11));
const f793=(h_,x_="♠",kort_=f790)=>(kort_(h_) && (gelijk(h_.n(x_),6)) && (12<=h_.p && h_.p<=15));
const f794=(h_,rest_=["♣","♦","♠"],X_="♥")=>((13<=h_.p && h_.p<=15) && alle((()=>{const u=[];for(const x_ of rest_)u.push((3<=h_.n(x_) && h_.n(x_)<=4));return u})()) && (h_.n(X_)<=2));
const f795=(h_,x_="♣",rest_=["♣","♦","♠"])=>((12<=h_.p && h_.p<=15) && (h_.n(x_)>=6) && alle((()=>{const u=[];for(const y_ of rest_)if((!gelijk(y_,x_)))u.push((h_.n(y_)<4));return u})()) && (len(snij(uniek(h_.k(x_)),uniek("AHV")))>=2));
const f796=(h_,x_="♦",rest_=["♣","♦","♠"])=>((12<=h_.p && h_.p<=15) && (h_.n(x_)>=6) && alle((()=>{const u=[];for(const y_ of rest_)if((!gelijk(y_,x_)))u.push((h_.n(y_)<4));return u})()) && (len(snij(uniek(h_.k(x_)),uniek("AHV")))>=2));
const f797=(h_,a_=["♣","♠"])=>((14<=h_.p && h_.p<=18) && alle((()=>{const u=[];for(const x_ of a_)u.push((h_.n(x_)>=5));return u})()) && (!waar(true) || (f783(h_)<=5)));
const f798=(h_,a_=["♦","♠"])=>((14<=h_.p && h_.p<=18) && alle((()=>{const u=[];for(const x_ of a_)u.push((h_.n(x_)>=5));return u})()) && (!waar(true) || (f783(h_)<=5)));
const f799=(h_,a_=["♣","♦"])=>((14<=h_.p && h_.p<=18) && alle((()=>{const u=[];for(const x_ of a_)u.push((h_.n(x_)>=5));return u})()) && (!waar(true) || (f783(h_)<=5)));
const f800=(h_,x_="♠",rest_=["♣","♦","♠"])=>(alle((()=>{const u=[];for(const y_ of rest_)if((!gelijk(y_,x_)))u.push((h_.n(y_)<4));return u})()) && f785(h_,x_));
const f801=(h_,x_="♠",kort_=f800)=>(kort_(h_) && (gelijk(h_.n(x_),5)) && (10<=h_.p && h_.p<=15));
const f802=(h_,x_="♠",kort_=f800)=>(kort_(h_) && (gelijk(h_.n(x_),6)) && (10<=h_.p && h_.p<=11));
const f803=(h_,x_="♠",kort_=f800)=>(kort_(h_) && (gelijk(h_.n(x_),6)) && (12<=h_.p && h_.p<=15));
const f804=(h_,rest_=["♣","♦","♥"],X_="♠")=>((13<=h_.p && h_.p<=15) && alle((()=>{const u=[];for(const x_ of rest_)u.push((3<=h_.n(x_) && h_.n(x_)<=4));return u})()) && (h_.n(X_)<=2));
const f805=(h_,x_="♣",rest_=["♣","♦","♥"])=>((12<=h_.p && h_.p<=15) && (h_.n(x_)>=6) && alle((()=>{const u=[];for(const y_ of rest_)if((!gelijk(y_,x_)))u.push((h_.n(y_)<4));return u})()) && (len(snij(uniek(h_.k(x_)),uniek("AHV")))>=2));
const f806=(h_,x_="♦",rest_=["♣","♦","♥"])=>((12<=h_.p && h_.p<=15) && (h_.n(x_)>=6) && alle((()=>{const u=[];for(const y_ of rest_)if((!gelijk(y_,x_)))u.push((h_.n(y_)<4));return u})()) && (len(snij(uniek(h_.k(x_)),uniek("AHV")))>=2));
const f807=(h_,x_="♥",rest_=["♣","♦","♥"])=>((12<=h_.p && h_.p<=15) && (h_.n(x_)>=6) && alle((()=>{const u=[];for(const y_ of rest_)if((!gelijk(y_,x_)))u.push((h_.n(y_)<4));return u})()) && (len(snij(uniek(h_.k(x_)),uniek("AHV")))>=2));
const f808=(h_,a_=["♣","♥"])=>((14<=h_.p && h_.p<=18) && alle((()=>{const u=[];for(const x_ of a_)u.push((h_.n(x_)>=5));return u})()) && (!waar(true) || (f783(h_)<=5)));
const f809=(h_,a_=["♦","♥"])=>((14<=h_.p && h_.p<=18) && alle((()=>{const u=[];for(const x_ of a_)u.push((h_.n(x_)>=5));return u})()) && (!waar(true) || (f783(h_)<=5)));
const f810=(h_,s_="♣")=>((h_.n(s_)<5) && (max(h_.l)<=5));
const f811=(h_,x_,A_=["♦","♥","♠"])=>((h_.n(x_)>=4) && alle((()=>{const u=[];for(const y_ of A_)if((!gelijk(y_,x_)))u.push((h_.n(y_)<h_.n(x_)));return u})()));
const f812=(h_,x_="♦",lang_=f811)=>((h_.p<=7) && lang_(h_,x_));
const f813=(h_,x_="♥",lang_=f811)=>((h_.p<=7) && lang_(h_,x_));
const f814=(h_,x_="♠",lang_=f811)=>((h_.p<=7) && lang_(h_,x_));
const f815=(h_,s_="♦")=>((h_.n(s_)<5) && (max(h_.l)<=5));
const f816=(h_,x_,A_=["♣","♥","♠"])=>((h_.n(x_)>=4) && alle((()=>{const u=[];for(const y_ of A_)if((!gelijk(y_,x_)))u.push((h_.n(y_)<h_.n(x_)));return u})()));
const f817=(h_,x_="♣",lang_=f816)=>((h_.p<=7) && lang_(h_,x_));
const f818=(h_,x_="♥",lang_=f816)=>((h_.p<=7) && lang_(h_,x_));
const f819=(h_,x_="♠",lang_=f816)=>((h_.p<=7) && lang_(h_,x_));
const f820=(h_,s_="♥")=>((h_.n(s_)<5) && (max(h_.l)<=5));
const f821=(h_,x_,A_=["♣","♦","♠"])=>((h_.n(x_)>=4) && alle((()=>{const u=[];for(const y_ of A_)if((!gelijk(y_,x_)))u.push((h_.n(y_)<h_.n(x_)));return u})()));
const f822=(h_,x_="♣",lang_=f821)=>((h_.p<=7) && lang_(h_,x_));
const f823=(h_,x_="♦",lang_=f821)=>((h_.p<=7) && lang_(h_,x_));
const f824=(h_,x_="♠",lang_=f821)=>((h_.p<=7) && lang_(h_,x_));
const f825=(h_,s_="♠")=>((h_.n(s_)<5) && (max(h_.l)<=5));
const f826=(h_,x_,A_=["♣","♦","♥"])=>((h_.n(x_)>=4) && alle((()=>{const u=[];for(const y_ of A_)if((!gelijk(y_,x_)))u.push((h_.n(y_)<h_.n(x_)));return u})()));
const f827=(h_,x_="♣",lang_=f826)=>((h_.p<=7) && lang_(h_,x_));
const f828=(h_,x_="♦",lang_=f826)=>((h_.p<=7) && lang_(h_,x_));
const f829=(h_,x_="♥",lang_=f826)=>((h_.p<=7) && lang_(h_,x_));
const f830=(h_)=>(max(h_.l)<=6);
const f831=(h_,y_="♦")=>((h_.p<=7) && (h_.n(y_)<=3));
const f832=(h_,y_="♥")=>((h_.p<=7) && (h_.n(y_)<=3));
const f833=(h_,y_="♠")=>((h_.p<=7) && (h_.n(y_)<=3));
const f834=(h_,m_="♦")=>((h_.p<=7) && (h_.n(m_)>=3) && (max(h_.S,h_.H)<=3));
const f835=(h_,m_="♦")=>((h_.p<=7) && (h_.n(m_)<=2) && (min(h_.S,h_.H)>=4));
const f836=(h_,m_="♣")=>((h_.p<=7) && (h_.n(m_)>=3) && (max(h_.S,h_.H)<=3));
const f837=(h_,m_="♣")=>((h_.p<=7) && (h_.n(m_)<=2) && (min(h_.S,h_.H)>=4));
const f838=(h_)=>((h_.C>=5) && (h_.D<5));
const f839=(h_)=>((h_.D>=5) && (h_.C<5));
const f840=(h_,M_="♠")=>((h_.p<=7) && (h_.n(M_)>=4));
const f841=(h_,M_="♠")=>((h_.p<=7) && (h_.n(M_)<=2) && (min(h_.C,h_.D)>=3));
const f842=(h_,M_="♥")=>((h_.p<=7) && (h_.n(M_)>=4));
const f843=(h_,M_="♥")=>((h_.p<=7) && (h_.n(M_)<=2) && (min(h_.C,h_.D)>=3));
const f844=(h_)=>((h_.p<=7) && (h_.H>=3) && (h_.H>h_.S));
const f845=(h_)=>((h_.p<=7) && (h_.S>=3) && (h_.S>h_.H));
const f846=(h_)=>((h_.p<=7) && (gelijk(h_.S,h_.H)));
const f847=(h_)=>((8<=h_.p && h_.p<=11) && (h_.H>=4) && (h_.H>h_.S));
const f848=(h_)=>((8<=h_.p && h_.p<=11) && (h_.S>=4) && (h_.S>h_.H));
const f849=(h_)=>(h_.H>h_.S);
const f850=(h_)=>((h_.p<=7) || ((8<=h_.p && h_.p<=11) && (h_.H<=2)));
const f851=(h_)=>plus("2♥: partner past met ♥ of verbetert naar 2♠.",((h_.p>=8)?" Met 2♠ zou je kansen op de manche in ♥ beloven, en daar heb je geen steun.":""));
const f852=(h_)=>((8<=h_.p && h_.p<=11) && (h_.H>=3) && (h_.S<=2));
const f853=(h_)=>(12<=h_.p && h_.p<=15);
const f854=(h_)=>(h_.H>=6);
const f855=(h_)=>(h_.S>=6);
const f856=(h_,M_="♥")=>(((2<=h_.n(M_) && h_.n(M_)<4) && (h_.p<=9)) || ((h_.n(M_)>=4) && (h_.p<=5)));
const f857=(h_,M_="♥")=>(((gelijk(h_.n(M_),3)) && (h_.p>=6))?["Voor 3",M_," heb je een 4 krt. nodig: je speelt 2",M_,"."].join(''):["Te zwak om verder te gaan: je speelt 2",M_,"."].join(''));
const f858=(h_,M_="♥")=>((h_.n(M_)>=4) && (6<=h_.p && h_.p<=9));
const f859=(h_,M_="♥")=>((h_.n(M_)<=2) && (10<=h_.p && h_.p<=14));
const f860=(h_,M_="♥")=>((h_.n(M_)<=1) && (min(h_.C,h_.D)>=3) && (h_.p<=9));
const f861=(h_)=>((h_.C>=4) && (h_.D<4));
const f862=(h_)=>((h_.D>=4) && (h_.C<4));
const f863=(h_,M_="♠")=>(((2<=h_.n(M_) && h_.n(M_)<4) && (h_.p<=9)) || ((h_.n(M_)>=4) && (h_.p<=5)));
const f864=(h_,M_="♠")=>(((gelijk(h_.n(M_),3)) && (h_.p>=6))?["Voor 3",M_," heb je een 4 krt. nodig: je speelt 2",M_,"."].join(''):["Te zwak om verder te gaan: je speelt 2",M_,"."].join(''));
const f865=(h_,M_="♠")=>((h_.n(M_)>=4) && (6<=h_.p && h_.p<=9));
const f866=(h_,M_="♠")=>((h_.n(M_)<=2) && (10<=h_.p && h_.p<=14));
const f867=(h_,M_="♠")=>((h_.n(M_)<=1) && (min(h_.C,h_.D)>=3) && (h_.p<=9));
const f868=(h_)=>((max(h_.l)<=6) && (h_.p<=11));
const f869=(h_)=>(h_.C>h_.D);
const f870=(h_)=>(h_.D>h_.C);
const f871=(h_,X_="♦")=>((h_.n(X_)<=4) && (max(h_.l)<=6));
const f872=(h_,rest_=["♣","♥","♠"])=>(()=>{const u=[];for(const x_ of rest_)if((h_.n(x_)>=4))u.push(x_);return u})();
const f873=(h_,x_="♥",l4_=f872)=>((h_.p<=7) && (gelijk(l4_(h_),[x_])));
const f874=(h_,x_="♠",l4_=f872)=>((h_.p<=7) && (gelijk(l4_(h_),[x_])));
const f875=(h_,l4_=f872,X_="♦")=>((h_.p<=7) && (gelijk(len(l4_(h_)),1)) && ((x=>"♣♦♥♠".indexOf(x))(op(l4_(h_),0))<(x=>"♣♦♥♠".indexOf(x))(X_)));
const f876=(h_,x_="♣",l4_=f872)=>((8<=h_.p && h_.p<=11) && (gelijk(l4_(h_),[x_])));
const f877=(h_,x_="♥",l4_=f872)=>((8<=h_.p && h_.p<=11) && (gelijk(l4_(h_),[x_])));
const f878=(h_,x_="♠",l4_=f872)=>((8<=h_.p && h_.p<=11) && (gelijk(l4_(h_),[x_])));
const f879=(h_,X_="♦")=>((12<=h_.p && h_.p<=15) && h_.bal && h_.st(X_) && (max(h_.S,h_.H)<((!gelijk(X_,"♦"))?4:4)));
const f880=(h_,X_="♦")=>((12<=h_.p && h_.p<=15) && h_.bal && h_.nost(X_) && (max(h_.S,h_.H)<4));
const f881=(h_,x_,rest_=["♣","♥","♠"])=>(gelijk((()=>{const u=[];for(const y_ of rest_)if((h_.n(y_)>=4))u.push(y_);return u})(),[x_]));
const f882=(h_,een4_=f881)=>((h_.p<=7) && een4_(h_,"♣"));
const f883=(h_,X_="♦",y_="♥")=>((11<=h_.p && h_.p<=13) && h_.bal && h_.st(X_) && (h_.n(y_)<=2) && (max(h_.l)<5));
const f884=(h_,X_="♦",y_="♥")=>((14<=h_.p && h_.p<=15) && h_.bal && h_.st(X_) && (h_.n(y_)<=2) && (max(h_.l)<5));
const f885=(h_,X_="♦",y_="♠")=>((11<=h_.p && h_.p<=13) && h_.bal && h_.st(X_) && (h_.n(y_)<=2) && (max(h_.l)<5));
const f886=(h_,X_="♦",y_="♠")=>((14<=h_.p && h_.p<=15) && h_.bal && h_.st(X_) && (h_.n(y_)<=2) && (max(h_.l)<5));
const f887=(h_,X_="♥")=>((h_.n(X_)<=4) && (max(h_.l)<=6));
const f888=(h_,rest_=["♣","♦","♠"])=>(()=>{const u=[];for(const x_ of rest_)if((h_.n(x_)>=4))u.push(x_);return u})();
const f889=(h_,x_="♠",l4_=f888)=>((h_.p<=7) && (gelijk(l4_(h_),[x_])));
const f890=(h_,l4_=f888,X_="♥")=>((h_.p<=7) && (gelijk(len(l4_(h_)),1)) && ((x=>"♣♦♥♠".indexOf(x))(op(l4_(h_),0))<(x=>"♣♦♥♠".indexOf(x))(X_)));
const f891=(h_,x_="♣",l4_=f888)=>((8<=h_.p && h_.p<=11) && (gelijk(l4_(h_),[x_])));
const f892=(h_,x_="♦",l4_=f888)=>((8<=h_.p && h_.p<=11) && (gelijk(l4_(h_),[x_])));
const f893=(h_,x_="♠",l4_=f888)=>((8<=h_.p && h_.p<=11) && (gelijk(l4_(h_),[x_])));
const f894=(h_,X_="♥")=>((12<=h_.p && h_.p<=15) && h_.bal && h_.st(X_) && (max(h_.S,h_.H)<((!gelijk(X_,"♦"))?4:4)));
const f895=(h_,X_="♥")=>((12<=h_.p && h_.p<=15) && h_.bal && h_.nost(X_) && (max(h_.S,h_.H)<4));
const f896=(h_,x_,rest_=["♣","♦","♠"])=>(gelijk((()=>{const u=[];for(const y_ of rest_)if((h_.n(y_)>=4))u.push(y_);return u})(),[x_]));
const f897=(h_,een4_=f896)=>((h_.p<=7) && een4_(h_,"♣"));
const f898=(h_,x_="♦",een4_=f896)=>((h_.p<=7) && een4_(h_,x_));
const f899=(h_,X_="♥",y_="♠")=>((11<=h_.p && h_.p<=13) && h_.bal && h_.st(X_) && (h_.n(y_)<=2) && (max(h_.l)<5));
const f900=(h_,X_="♥",y_="♠")=>((14<=h_.p && h_.p<=15) && h_.bal && h_.st(X_) && (h_.n(y_)<=2) && (max(h_.l)<5));
const f901=(h_,X_="♠")=>((h_.n(X_)<=4) && (max(h_.l)<=6));
const f902=(h_,rest_=["♣","♦","♥"])=>(()=>{const u=[];for(const x_ of rest_)if((h_.n(x_)>=4))u.push(x_);return u})();
const f903=(h_,l4_=f902,X_="♠")=>((h_.p<=7) && (gelijk(len(l4_(h_)),1)) && ((x=>"♣♦♥♠".indexOf(x))(op(l4_(h_),0))<(x=>"♣♦♥♠".indexOf(x))(X_)));
const f904=(h_,x_="♣",l4_=f902)=>((8<=h_.p && h_.p<=11) && (gelijk(l4_(h_),[x_])));
const f905=(h_,x_="♦",l4_=f902)=>((8<=h_.p && h_.p<=11) && (gelijk(l4_(h_),[x_])));
const f906=(h_,x_="♥",l4_=f902)=>((8<=h_.p && h_.p<=11) && (gelijk(l4_(h_),[x_])));
const f907=(h_,X_="♠")=>((12<=h_.p && h_.p<=15) && h_.bal && h_.st(X_) && (max(h_.S,h_.H)<((!gelijk(X_,"♦"))?4:4)));
const f908=(h_,X_="♠")=>((12<=h_.p && h_.p<=15) && h_.bal && h_.nost(X_) && (max(h_.S,h_.H)<4));
const f909=(h_,x_,rest_=["♣","♦","♥"])=>(gelijk((()=>{const u=[];for(const y_ of rest_)if((h_.n(y_)>=4))u.push(y_);return u})(),[x_]));
const f910=(h_,een4_=f909)=>((h_.p<=7) && een4_(h_,"♣"));
const f911=(h_,x_="♦",een4_=f909)=>((h_.p<=7) && een4_(h_,x_));
const f912=(h_,x_="♥",een4_=f909)=>((h_.p<=7) && een4_(h_,x_));
const f913=(h_,kw_)=>(waar(f481(h_))?"1♣":f180(h_,kw_));
const f914=(b_,kw_)=>{var w_=(h_)=>{if((zit(b_,{"2♣":"6-10 pt. met 4/4 of 5/4 in de hoge kleuren: zwakke 2♣.","2♦":"6 krt. hoog en 9-11 pt.: Multi. Dat gaat voor de regel van 20.","1SA":"Evenwichtig met 14-17 pt.","2SA":"Evenwichtig met 20-22 pt.","1♠":"5+ krt. ♠ en genoeg om te openen (12 pt. of de regel van 20).","1♥":"5+ krt. ♥ en genoeg om te openen (12 pt. of de regel van 20).","1♦":"Geen 5 krt. hoog en niet geschikt voor 1SA: 1♦ met 4+ krt. ♦.","1♣":"Geen 5 krt. hoog en niet geschikt voor 1SA: 1♣."}))){return op({"2♣":"6-10 pt. met 4/4 of 5/4 in de hoge kleuren: zwakke 2♣.","2♦":"6 krt. hoog en 9-11 pt.: Multi. Dat gaat voor de regel van 20.","1SA":"Evenwichtig met 14-17 pt.","2SA":"Evenwichtig met 20-22 pt.","1♠":"5+ krt. ♠ en genoeg om te openen (12 pt. of de regel van 20).","1♥":"5+ krt. ♥ en genoeg om te openen (12 pt. of de regel van 20).","1♦":"Geen 5 krt. hoog en niet geschikt voor 1SA: 1♦ met 4+ krt. ♦.","1♣":"Geen 5 krt. hoog en niet geschikt voor 1SA: 1♣."},b_);}if((gelijk(b_,"pas"))){if((gelijk(max(h_.S,h_.H),7))){return ["7 krt., maar te weinig slagen: voor 3♥ of 3♠ heb je er ",(waar(kw_)?"kwetsbaar 7":"niet kwetsbaar 6")," nodig. Je past."].join('');}if((waar(kw_) && (max(h_.S,h_.H)>=5) && (h_.p>=6))){return "Kwetsbaar moet een 2♥/2♠-opening 10-11 pt. met een 5 krt. zijn. Hier pas je dus.";}return "Geen openingskracht en geen hand voor een zwakke opening: passen.";}if((gelijk(op(b_,0),"3"))){return ["7 krt. ",op(b_,1)," en ",h_.p," pt.: preventief ",b_,". Je hebt zelf ",(waar(kw_)?"7 slagen, en die heb je kwetsbaar ook nodig":"minstens 6 slagen, genoeg als je niet kwetsbaar bent"),"."].join('');}var n_=max(h_.S,h_.H);return plus([n_," krt. ",op(b_,1)," en ",h_.p," pt.: Zwakke 2♥/2♠."].join(''),(waar(kw_)?" Kwetsbaar is dat 10-11 pt. met precies een 5 krt.":" Niet kwetsbaar mag dat met 6-11 pt. en een 5 krt., of 6-8 pt. en een 6 krt."));};return w_;};
const f915=(h_)=>((h_.p<=11) && !waar(h_.r20) && (max(h_.l)<=((h_.p>=6)?5:6)) && !((h_.p>=9) && (max(h_.S,h_.H)>=5)));
const f916=(h_,s_="♣",a_="♦")=>((12<=h_.p && h_.p<=14) && (max(h_.S,h_.H)<5) && (max(h_.l)<=5) && (h_.n(s_)>=((gelijk(s_,"♣"))?3:4)) && (h_.n(s_)>h_.n(a_)));
const f917=(h_,s_="♦",a_="♣")=>((12<=h_.p && h_.p<=14) && (max(h_.S,h_.H)<5) && (max(h_.l)<=5) && (h_.n(s_)>=((gelijk(s_,"♣"))?3:4)) && (h_.n(s_)>h_.n(a_)));
const f918=(h_,s_="♥")=>((12<=h_.p && h_.p<=15) && (gelijk(h_.n(s_),5)) && (max((()=>{const u=[];for(const x_ of "♠♥♦♣")if((!gelijk(x_,s_)))u.push(h_.n(x_));return u})())<=4));
const f919=(h_,s_="♠")=>((12<=h_.p && h_.p<=15) && (gelijk(h_.n(s_),5)) && (max((()=>{const u=[];for(const x_ of "♠♥♦♣")if((!gelijk(x_,s_)))u.push(h_.n(x_));return u})())<=4));
const f920=(h_)=>((15<=h_.p && h_.p<=17) && h_.bal && (max(h_.S,h_.H)<5));
const f921=(h_,s_="♦")=>((6<=h_.p && h_.p<=10) && (gelijk(h_.n(s_),6)) && alle((()=>{const u=[];for(const M_ of "♥♠")if((!gelijk(M_,s_)))u.push((h_.n(M_)<4));return u})()));
const f922=(h_,s_="♥")=>((6<=h_.p && h_.p<=10) && (gelijk(h_.n(s_),6)) && alle((()=>{const u=[];for(const M_ of "♥♠")if((!gelijk(M_,s_)))u.push((h_.n(M_)<4));return u})()));
const f923=(h_,s_="♠")=>((6<=h_.p && h_.p<=10) && (gelijk(h_.n(s_),6)) && alle((()=>{const u=[];for(const M_ of "♥♠")if((!gelijk(M_,s_)))u.push((h_.n(M_)<4));return u})()));
const f924=(h_,z_)=>((h_.p<=8) && (max(h_.l)<=5) && ((zit("SA",z_)) || (h_.n(op(z_,2))<=2)));
const openen=f913,owhy=f914,openhand=f566,stil=f915,OPENT={"(1♣)":f916,"(1♦)":f917,"(1♥)":f918,"(1♠)":f919,"(1SA sterk)":f920,"(2♦ zwak)":f921,"(2♥)":f922,"(2♠)":f923},zstil=f924,als={"(1♣) > dbl > 1♦": "(1♣) > dbl > zonder sprong", "(1♣) > dbl > 2♦": "(1♣) > dbl > met sprong", "(1♣) > dbl > 1♥": "(1♣) > dbl > zonder sprong", "(1♣) > dbl > 2♥": "(1♣) > dbl > met sprong", "(1♣) > dbl > 1♠": "(1♣) > dbl > zonder sprong", "(1♣) > dbl > 2♠": "(1♣) > dbl > met sprong", "(1♣) > dbl > 2♣": "(1♣) > dbl > cuebid", "(1♦) > dbl > 2♣": "(1♦) > dbl > zonder sprong", "(1♦) > dbl > 3♣": "(1♦) > dbl > met sprong", "(1♦) > dbl > 1♥": "(1♦) > dbl > zonder sprong", "(1♦) > dbl > 2♥": "(1♦) > dbl > met sprong", "(1♦) > dbl > 1♠": "(1♦) > dbl > zonder sprong", "(1♦) > dbl > 2♠": "(1♦) > dbl > met sprong", "(1♦) > dbl > 2♦": "(1♦) > dbl > cuebid", "(1♥) > dbl > 2♣": "(1♥) > dbl > zonder sprong", "(1♥) > dbl > 3♣": "(1♥) > dbl > met sprong", "(1♥) > dbl > 2♦": "(1♥) > dbl > zonder sprong", "(1♥) > dbl > 3♦": "(1♥) > dbl > met sprong", "(1♥) > dbl > 1♠": "(1♥) > dbl > zonder sprong", "(1♥) > dbl > 2♠": "(1♥) > dbl > met sprong", "(1♥) > dbl > 2♥": "(1♥) > dbl > cuebid", "(1♠) > dbl > 2♣": "(1♠) > dbl > zonder sprong", "(1♠) > dbl > 3♣": "(1♠) > dbl > met sprong", "(1♠) > dbl > 2♦": "(1♠) > dbl > zonder sprong", "(1♠) > dbl > 3♦": "(1♠) > dbl > met sprong", "(1♠) > dbl > 2♥": "(1♠) > dbl > zonder sprong", "(1♠) > dbl > 3♥": "(1♠) > dbl > met sprong", "(1♠) > dbl > 2♠": "(1♠) > dbl > cuebid", "(1♣) > 1♦ > 2♦": "(1♣) > 1♦ > steun", "(1♣) > 1♦ > 2♣": "(1♣) > 1♦ > cuebid", "(1♣) > 1♦ > 1♥": "(1♣) > 1♦ > nieuwe kleur", "(1♣) > 1♦ > 1♠": "(1♣) > 1♦ > nieuwe kleur", "(1♣) > 1♥ > 2♥": "(1♣) > 1♥ > steun", "(1♣) > 1♥ > 2♣": "(1♣) > 1♥ > cuebid", "(1♣) > 1♥ > 2♦": "(1♣) > 1♥ > nieuwe kleur", "(1♣) > 1♥ > 1♠": "(1♣) > 1♥ > nieuwe kleur", "(1♣) > 1♠ > 2♠": "(1♣) > 1♠ > steun", "(1♣) > 1♠ > 2♣": "(1♣) > 1♠ > cuebid", "(1♣) > 1♠ > 2♦": "(1♣) > 1♠ > nieuwe kleur", "(1♣) > 1♠ > 2♥": "(1♣) > 1♠ > nieuwe kleur", "(1♦) > 1♥ > 2♥": "(1♦) > 1♥ > steun", "(1♦) > 1♥ > 2♦": "(1♦) > 1♥ > cuebid", "(1♦) > 1♥ > 2♣": "(1♦) > 1♥ > nieuwe kleur", "(1♦) > 1♥ > 1♠": "(1♦) > 1♥ > nieuwe kleur", "(1♦) > 1♠ > 2♠": "(1♦) > 1♠ > steun", "(1♦) > 1♠ > 2♦": "(1♦) > 1♠ > cuebid", "(1♦) > 1♠ > 2♣": "(1♦) > 1♠ > nieuwe kleur", "(1♦) > 1♠ > 2♥": "(1♦) > 1♠ > nieuwe kleur", "(1♥) > 1♠ > 2♠": "(1♥) > 1♠ > steun", "(1♥) > 1♠ > 2♥": "(1♥) > 1♠ > cuebid", "(1♥) > 1♠ > 2♣": "(1♥) > 1♠ > nieuwe kleur", "(1♥) > 1♠ > 2♦": "(1♥) > 1♠ > nieuwe kleur", "(1♣) > 1SA > 2♦": "(1♣) > 1SA > bekende kleur", "(1♣) > 1SA > 2♥": "(1♣) > 1SA > onbekende kleur", "(1♣) > 1SA > 2♣": "(1♣) > 1SA > cuebid", "(1♦) > 1SA > 2♣": "(1♦) > 1SA > bekende kleur", "(1♦) > 1SA > 2♥": "(1♦) > 1SA > onbekende kleur", "(1♦) > 1SA > 2♦": "(1♦) > 1SA > cuebid", "(1♥) > 1SA > 2♠": "(1♥) > 1SA > bekende kleur", "(1♥) > 1SA > 2♣": "(1♥) > 1SA > onbekende kleur", "(1♥) > 1SA > 2♥": "(1♥) > 1SA > cuebid", "(1♠) > 1SA > 2♥": "(1♠) > 1SA > bekende kleur", "(1♠) > 1SA > 2♣": "(1♠) > 1SA > onbekende kleur", "(1♠) > 1SA > 2♠": "(1♠) > 1SA > cuebid", "(2♦ zwak) > 2♥ > 3♥": "(2♦ zwak) > 2♥ > steun", "(2♦ zwak) > 2♥ > 3♦": "(2♦ zwak) > 2♥ > cuebid", "(2♦ zwak) > 2♥ > 3♣": "(2♦ zwak) > 2♥ > nieuwe kleur", "(2♦ zwak) > 2♥ > 2♠": "(2♦ zwak) > 2♥ > nieuwe kleur", "(2♦ zwak) > 2♠ > 3♠": "(2♦ zwak) > 2♠ > steun", "(2♦ zwak) > 2♠ > 3♦": "(2♦ zwak) > 2♠ > cuebid", "(2♦ zwak) > 2♠ > 3♣": "(2♦ zwak) > 2♠ > nieuwe kleur", "(2♦ zwak) > 2♠ > 3♥": "(2♦ zwak) > 2♠ > nieuwe kleur", "(2♥) > dbl > 2SA > 3♣ > 3♦": "(2♥) > dbl > 2SA > 3♣ > beste kleur", "(2♥) > 2♠ > 3♠": "(2♥) > 2♠ > steun", "(2♥) > 2♠ > 3♥": "(2♥) > 2♠ > cuebid", "(2♥) > 2♠ > 3♣": "(2♥) > 2♠ > nieuwe kleur", "(2♥) > 2♠ > 3♦": "(2♥) > 2♠ > nieuwe kleur", "(2♠) > dbl > 2SA > 3♣ > 3♦": "(2♠) > dbl > 2SA > 3♣ > beste kleur", "(2♠) > dbl > 2SA > 3♣ > 3♥": "(2♠) > dbl > 2SA > 3♣ > beste kleur"};
const P={"1SA":[f22,[["2♣",f23,"Een vierkaart hoog en 8-9 pt.: Stayman. Vanaf 10 pt. zou je 3♣ bieden."],["2♣",f24,"Geen vierkaart hoog, wel 9 pt.: inviteren gaat via 2♣ en daarna 2SA."],["2♣",f25,"Zwakke 4-4-4-1: Garbage Stayman. Je past op elk antwoord op 2-niveau."],["2♦",f26,"Een 5+ krt. ♥: Jacoby. Je biedt de kleur eronder, met elke kracht."],["2♥",f27,"Een 5+ krt. ♠: Jacoby. Je biedt de kleur eronder, met elke kracht."],["2♠",f28,"Zwak met een 6 krt. ♣: transfer. Je speelt liever in ♣ dan in SA."],["2SA",f29,"Zwak met een 6 krt. ♦: 2SA is de transfer voor ♦."],["3♣",f30,"Een vierkaart hoog en 10+ pt.: altijd Niemeijer. 2♣ is hooguit 9 pt."],["3♦",f31,"5 krt. ♥ met 4 krt. ♠ en manchekracht: 3♦, daarna 3SA om de 5-4 te tonen."],["3♥",f32,"5 krt. ♠ met 4 krt. ♥ en manchekracht: 3♥, daarna 3SA om de 5-4 te tonen."],["pas",f33,"Te zwak om iets te vragen en geen lange kleur: passen."],["2♣",f34,"5-4 in ♥ en ♠ en hooguit 9 pt.: eerst 2♣. Vanaf 10 pt. bied je 3♦ of 3♥."],["3SA",f35,"11-15 pt. zonder vierkaart hoog: gewoon 3SA."],["4SA",f36,"Vlak met 16-17 pt.: 4SA nodigt uit voor 6SA. Het vraagt geen azen."],["6SA",f37,"Vlak met 18+ pt.: samen heb je minstens 32 pt., dus 6SA."],["3♦",f38,"5-5 met ♥ en 9+ pt.: 3♦. Je tweede kleur bied je daarna."],["3♥",f39,f40]]],
"1SA > 2♣":[f42,[["3♣",f43,"5 krt. ♥ met 14-15 pt.: 3♣."],["3♥",f44,"5 krt. ♥ met 16-17 pt.: 3♥."],["3♦",f45,"5 krt. ♠ met 14-15 pt.: 3♦."],["3♠",f46,"5 krt. ♠ met 16-17 pt.: 3♠."],["2♥",f47,"4 krt. ♥. Heb je er ook 4 krt. ♠ bij, dan bied je toch eerst 2♥."],["2♠",f48,"4 krt. ♠ en geen 4 krt. ♥."],["2♦",f49,"Geen vierkaart hoog: 2♦."]]],
"1SA > 2♣ > 2♦":[f50,[["pas",f6,"Zwakke 4-4-4-1: je was alleen op de vlucht uit 1SA, dus je past."],["2♥",f51,"Zwak met 5 krt. ♥: om te spelen."],["2♠",f52,"Zwak met 5 krt. ♠: om te spelen."],["2SA",f53,"8-9 pt. en geen fit gevonden: inviteren met 2SA."],["3♥",f54,"8-9 pt. met 5 krt. ♥ en 4 krt. in de andere hoge kleur: inviterend."],["3♠",f55,"8-9 pt. met 5 krt. ♠ en 4 krt. in de andere hoge kleur: inviterend."]]],
"1SA > 2♣ > 2♥":[f50,[["pas",f56,"Zwak: 2♥ is een prima eindstation."],["3♥",f57,"Fit in ♥ met 8-9 pt.: inviteren."],["2♠",f58,"Geen fit in ♥, wel 4 krt. ♠ met 8-9 pt.: 2♠ is inviterend."],["2SA",f59,"Geen fit in ♥ en geen 4 krt. ♠: inviteren met 2SA."]]],
"1SA > 2♣ > 2♠":[f50,[["pas",f56,"Zwak: 2♠ is een prima eindstation."],["3♠",f60,"Fit in ♠ met 8-9 pt.: inviteren."],["2SA",f61,"Geen fit in ♠: inviteren met 2SA."]]],
"1SA > 2♣ > 2♦ > 2SA":[f62,[["pas",f63,"Partner inviteert met 8-9 pt. Met 14-16 pt. neem je dat niet aan."],["3SA",f64,"Partner inviteert met 8-9 pt. Met 16 goede of 17 pt. bied je de manche."]]],
"1SA > 2♣ > 2♥ > 2SA":[f65,[["pas",f63,"Partner inviteert met 8-9 pt. Met 14-16 pt. neem je dat niet aan."],["3SA",f64,"Partner inviteert met 8-9 pt. Met 16 goede of 17 pt. bied je de manche."]]],
"1SA > 2♣ > 2♠ > 2SA":[f66,[["pas",f63,"Partner inviteert met 8-9 pt. Met 14-16 pt. neem je dat niet aan."],["3SA",f64,"Partner inviteert met 8-9 pt. Met 16 goede of 17 pt. bied je de manche."]]],
"1SA > 2♣ > 2♥ > 2♠":[f67,[["pas",f68,"4 krt. ♠ mee, maar minimum: passen op de fit."],["4♠",f69,"4 krt. ♠ mee en maximum: de manche in ♠."],["2SA",f70,"Geen 4 krt. ♠ en minimum: 2SA."],["3SA",f71,"Geen 4 krt. ♠ maar wel maximum: 3SA."]]],
"1SA > 2♦":[f42,[["3♥",f72,"4 krt. ♥ en 17 pt.: met een sprong laat je de mooie steun zien."],["2♥",f73,"Gewoon de transfer aannemen. Springen doe je alleen met 4 krt. ♥ én 17 pt."]]],
"1SA > 2♦ > 2♥":[f75,[["pas",f76,"0-7 pt.: de transfer was genoeg, je past."],["2SA",f77,"5 krt. ♥ en 8-9 pt.: inviteren."],["3SA",f78,"5 krt. ♥ en 10-14 pt.: 3SA."],["3♥",f79,"6 krt. ♥ en 8-9 pt.: inviteren in je eigen kleur."],["4♥",f80,"6 krt. ♥ en 10+ pt.: partner heeft minstens 2 kaarten mee, dus de manche."]]],
"1SA > 2♥":[f42,[["3♠",f81,"4 krt. ♠ en 17 pt.: met een sprong laat je de mooie steun zien."],["2♠",f82,"Gewoon de transfer aannemen. Springen doe je alleen met 4 krt. ♠ én 17 pt."]]],
"1SA > 2♥ > 2♠":[f83,[["pas",f76,"0-7 pt.: de transfer was genoeg, je past."],["2SA",f84,"5 krt. ♠ en 8-9 pt.: inviteren."],["3SA",f85,"5 krt. ♠ en 10-14 pt.: 3SA."],["3♠",f86,"6 krt. ♠ en 8-9 pt.: inviteren in je eigen kleur."],["4♠",f87,"6 krt. ♠ en 10+ pt.: partner heeft minstens 2 kaarten mee, dus de manche."]]],
"1SA > 2♠":[f42,[["2SA",f89,"3+ krt. ♣ met minstens de vrouw: je toont goede steun."],["3♣",f90,"Te weinig ♣, of geen vrouw of hoger in ♣: gewoon 3♣."]]],
"1SA > 2SA":[f42,[["3♣",f91,"3+ krt. ♦ met minstens de vrouw: met 3♣ toon je goede steun."],["3♦",f92,"Te weinig ♦, of geen vrouw of hoger in ♦: gewoon 3♦."]]],
"1SA > 3♣":[f42,[["3♥",f93,"5 krt. ♥: die toon je meteen."],["3♠",f94,"5 krt. ♠: die toon je meteen."],["3♦",f95,"Geen 5 krt. hoog, wel minstens één 4 krt. hoog."],["3SA",f3,"Geen 4 of 5 krt. hoog."]]],
"1SA > 3♣ > 3♦":[f96,[["3♥",f48,"Je hebt 4 krt. ♠. Je biedt de kleur die je níet hebt, dus 3♥."],["3♠",f97,"Je hebt 4 krt. ♥. Je biedt de kleur die je níet hebt, dus 3♠."],["4♦",f98,"Allebei de hoge kleuren: partner mag kiezen."],["3SA",f3,"Geen vierkaart hoog: 3SA."]]],
"2SA > 3♣":[f99,[["3♥",f93,"5 krt. ♥: die toon je meteen."],["3♠",f94,"5 krt. ♠: die toon je meteen."],["3♦",f95,"Geen 5 krt. hoog, wel minstens één 4 krt. hoog."],["3SA",f3,"Geen 4 of 5 krt. hoog."]]],
"2SA > 3♣ > 3♦":[f100,[["3♥",f48,"Je hebt 4 krt. ♠. Je biedt de kleur die je níet hebt, dus 3♥."],["3♠",f97,"Je hebt 4 krt. ♥. Je biedt de kleur die je níet hebt, dus 3♠."],["4♦",f98,"Allebei de hoge kleuren: partner mag kiezen."],["3SA",f3,"Geen vierkaart hoog: 3SA."]]],
"2SA":[f115,[["pas",f116,"0-4 pt. zonder lange kleur: passen."],["3♣",f117,"5-9 pt. zonder 5 krt. hoog: via 3♣. Direct 3SA zou 5 krt. ♠ en 4 krt. ♥ tonen."],["3♦",f118,"5+ krt. ♥: Jacoby op 3-niveau, met elke kracht."],["3♥",f119,"5+ krt. ♠: Jacoby op 3-niveau, met elke kracht."],["3♠",f120,"0-4 pt. met een 6 krt. ♣ of ♦: partner biedt 4♣, jij past of corrigeert naar 4♦."],["3SA",f121,"Precies 5 krt. ♠ en 4 krt. ♥ met 5-9 pt."],["4♣",f122,"6 krt. ♦ en 8+ pt.: sleminteresse. Met 4♣ laat je openaar ♦ zien."],["4♦",f123,"6 krt. ♥ en 8+ pt.: sleminteresse. Met 4♦ laat je openaar ♥ zien."],["4♥",f124,"6 krt. ♠ en 8+ pt.: sleminteresse. Met 4♥ laat je openaar ♠ zien."],["3♠",f126,f127],["5SA",f128,"Evenwichtig met 10-11 pt.: 5SA nodigt uit voor 6SA."],["4SA",f129,"Evenwichtig met 12+ pt.: eerst azen vragen met 4SA. Daarna bied je 6SA, tenzij er twee azen ontbreken."]]],
"2SA > 3♠ > 4♣":[f132,[["pas",f133,"♣ is je lange kleur en je hebt een zwakke hand: passen."],["4♥",f134,"6 krt. ♣ en 8+ pt.: 4♥ toont sleminteresse in ♣. Het zegt niets over ♥."],["4♦",f131,"♦ is je lange kleur: corrigeren."]]],
"2SA > 3♦":[f99,[["4♥",f135,"4 krt. ♥ en 22 pt.: sprong."],["3♥",f136,"Gewoon de transfer aannemen."]]],
"1♣":[f137,[["1♥",f138,f139],["1♠",f140,f141],["2♥",f142,"6 krt. ♥ en 6-10 pt.: sprong."],["2♠",f143,"6 krt. ♠ en 6-10 pt.: sprong."],["1♦",f144,"12+ pt., 5+ krt. ♦ en een vierkaart hoog: mancheforcing beginnen met 1♦."],["1♦",f145,"16+ pt. zonder vierkaart hoog: 1♦, mancheforcing."],["2♦",f146,"6 krt. ♦ en 6-11 pt.: sprong."],["1SA",f147,"4+ krt. ♣, geen vierkaart hoog en 6-10 pt.: 1SA."],["2♣",f148,"5+ krt. ♣ en 11-12 pt.: de enkele verhoging is de sterke."],["3♣",f149,"5+ krt. ♣ en 0-5 pt.: de sprong is de zwakke."],["3SA",f150,"Evenwichtig, 13-15 pt. en geen vierkaart hoog."],["1♥",f151,"4-4 in ♥ en ♠: dan bied je altijd eerst 1♥."],["1♦",f152,"Geen vierkaart hoog en 6-11 pt.: 1♦."],["2SA",f153,"Evenwichtig, 11-12 pt. en geen vierkaart hoog."],["pas",f155,f156],["pas",f157,f158]]],
"1♦":[f137,[["1♥",f159,f160],["1♠",f161,f162],["2♥",f142,"6 krt. ♥ en 6-10 pt.: sprong."],["2♠",f143,"6 krt. ♠ en 6-10 pt.: sprong."],["2♣",f163,"5+ krt. ♣, 10+ pt. en geen andere vierkaart."],["2♣",f164,"12+ pt. met 5+ krt. ♣ en een vierkaart hoog: mancheforcing beginnen met 2♣."],["1SA",f165,"6-10 pt. en geen vierkaart hoog. Ook met 4 krt. ♦ mee."],["2♦",f166,"4+ krt. ♦ en 11-12 pt.: de enkele verhoging is de sterke."],["3♦",f167,"4+ krt. ♦ en 0-5 pt.: de sprong is de zwakke."],["2SA",f168,"Evenwichtig, 11-12 pt., geen vierkaart hoog en geen ♦-steun."],["3SA",f169,"Evenwichtig, 13-15 pt. en geen vierkaart hoog."],["1♥",f170,"4-4 in ♥ en ♠: dan bied je altijd eerst 1♥."],["3♣",f171,"6 krt. ♣ en 6-9 pt.: sprong. Vanaf 10 pt. bied je 2♣."],["pas",f172,f158]]],
"1♣ > 2♣":[f183,[["2SA",f184,"Gebalanceerd minimum met ♥ en ♠ allebei gestopt."],["2♦",f185,"Je hebt een ♦-stop, maar niet allebei de hoge kleuren gestopt."],["2♥",f186,"Wel een ♥-stop, geen stop in ♦ en ♠."],["2♠",f187,"Wel een ♠-stop, geen stop in ♦ en ♥."],["3♦",f192,f194],["3♥",f195,f196],["3♠",f197,f198]]],
"1♦ > 2♦":[f202,[["2SA",f184,"Gebalanceerd minimum met ♥ en ♠ allebei gestopt."],["2♥",f203,"Wel een ♥-stop, geen ♠-stop."],["2♠",f204,"Wel een ♠-stop, geen ♥-stop."],["3♥",f206,f207],["3♠",f208,f209]]],
"1♥":[f210,[["2♣",f212,f213],["2♦",f215,f216],["2SA",f217,"Geen fit, evenwichtig en 11-12 pt."],["3SA",f218,"Geen fit, evenwichtig en 13-15 pt."],["3♣",f219,"6 krt. ♣ en geen fit: sprong. Kwetsbaar heb je 8-11 pt. nodig."],["3♦",f220,"6 krt. ♦ en geen fit: sprong. Kwetsbaar heb je 8-11 pt. nodig."],["1♠",f221,"4+ krt. ♠ en geen fit in ♥."],["2♠",f222,"5+ krt. ♠, 10+ pt. en geen fit: sprong naar 2♠."],["1SA",f223,"6-10 pt., geen fit en geen 4 krt. ♠."],["2♥",f225,f226],["3♥",f227,"4+ krt. ♥ en 0-5 pt.: preëmptief."],["4♥",f228,f229],["2♣",f230,f231],["2♦",f232,f233]]],
"1♠":[f210,[["2♣",f235,f236],["2♦",f238,f239],["2SA",f240,"Geen fit, evenwichtig en 11-12 pt."],["3SA",f241,"Geen fit, evenwichtig en 13-15 pt."],["3♣",f242,"6 krt. ♣ en geen fit: sprong. Kwetsbaar heb je 8-11 pt. nodig."],["3♦",f243,"6 krt. ♦ en geen fit: sprong. Kwetsbaar heb je 8-11 pt. nodig."],["1SA",f244,"6-10 pt. en geen fit in ♠."],["3♥",f245,"6 krt. ♥, geen steun in ♠ en 6-9 pt.: de sprong naar 3♥. Kwetsbaar is dat 8-9 pt. Vanaf 10 pt. bied je 2♥."],["2♥",f246,f247],["2♠",f249,f250],["3♠",f251,"4+ krt. ♠ en 0-5 pt.: preëmptief."],["4♠",f252,f253],["2♣",f254,f255],["2♦",f256,f257]]],
"1♥ > 2♥":[f258,[["pas",f260,f261],["3♥",f262,f263],["2SA",f266,f267],["3♣",f268,f269],["3♦",f270,f271],["2♠",f272,f273],["4♥",f274,f275]]],
"1♥ > 2♥ > 2SA":[f276,[["3♥",f277,f278],["4♥",f279,f280]]],
"1♥ > 2♥ > 3♣":[f276,[["4♥",f281,"Hooguit één verliezer in ♣: precies de hulp die partner zoekt, dus de manche."],["4♥",f282,f283],["3♥",f284,f285]]],
"1♥ > 2♥ > 3♦":[f276,[["4♥",f286,"Hooguit één verliezer in ♦: precies de hulp die partner zoekt, dus de manche."],["4♥",f287,f288],["3♥",f289,f290]]],
"1♥ > 2♥ > 2♠":[f276,[["4♥",f291,"Hooguit één verliezer in ♠: precies de hulp die partner zoekt, dus de manche."],["4♥",f292,f293],["3♥",f294,f295]]],
"1♠ > 2♠":[f296,[["pas",f298,f299],["3♠",f300,f301],["2SA",f304,f305],["3♣",f306,f307],["3♦",f308,f309],["3♥",f310,f311],["4♠",f312,f313]]],
"1♠ > 2♠ > 2SA":[f314,[["3♠",f315,f316],["4♠",f317,f318]]],
"1♠ > 2♠ > 3♣":[f314,[["4♠",f281,"Hooguit één verliezer in ♣: precies de hulp die partner zoekt, dus de manche."],["4♠",f319,f320],["3♠",f321,f322]]],
"1♠ > 2♠ > 3♦":[f314,[["4♠",f286,"Hooguit één verliezer in ♦: precies de hulp die partner zoekt, dus de manche."],["4♠",f323,f324],["3♠",f325,f326]]],
"1♠ > 2♠ > 3♥":[f314,[["4♠",f327,"Hooguit één verliezer in ♥: precies de hulp die partner zoekt, dus de manche."],["4♠",f328,f329],["3♠",f330,f331]]],
"1♣ > 1♥ > 1SA":[f335,[["2♥",f333,"5 krt. ♥ en 6-10 pt.: gewoon 2♥, om te spelen."],["2♣",f337,"5+ krt. ♥ en 11-12 pt.: inviterend, dus via 2♣."],["2♦",f339,"5+ krt. ♥ en 13+ pt.: mancheforcing, dus 2♦."]]],
"1♣ > 1♥ > 1SA > 2♣ > 2♦":[f342,[["2♥",f343,"6+ krt. ♥ en 11-12 pt."],["2SA",f344,"Precies 5 krt. ♥ en 11-12 pt."],["3♣",f345,"5-5 in ♥ en ♣ met 11-12 pt.: inviterend."],["3♦",f346,"5-5 in ♥ en ♦ met 11-12 pt.: inviterend."]]],
"1♣ > 1♥ > 1SA > 2♦":[f349,[["2♥",f350,"3 krt. ♥: de 5-3 fit is gevonden."],["2SA",f351,"Geen 3 krt. ♥."]]],
"1♣ > 1♥ > 1SA > 2♦ > 2SA":[f352,[["3♥",f353,"6+ krt. ♥: nog steeds een mogelijke fit."],["3SA",f354,"Maar 5 krt. ♥ en geen tweede vijfkaart: 3SA."],["3♣",f345,"5-5 in ♥ en ♣."],["3♦",f346,"5-5 in ♥ en ♦."]]],
"1♣ > 1♥ > 2SA > 3♣":[f357,[["3♥",f358,"3 krt. ♥: laten zien."],["3♦",f359,"Geen 3 krt. ♥: 3♦."]]],
"1♣ > 1♠ > 1SA":[f362,[["2♠",f360,"5 krt. ♠ en 6-10 pt.: gewoon 2♠, om te spelen."],["2♣",f337,"5+ krt. ♠ en 11-12 pt.: inviterend, dus via 2♣."],["2♦",f339,"5+ krt. ♠ en 13+ pt.: mancheforcing, dus 2♦."]]],
"1♣ > 1♠ > 1SA > 2♣ > 2♦":[f367,[["2♠",f368,"6+ krt. ♠ en 11-12 pt."],["2SA",f369,"Precies 5 krt. ♠ en 11-12 pt."],["3♣",f370,"5-5 in ♠ en ♣ met 11-12 pt.: inviterend."],["3♦",f371,"5-5 in ♠ en ♦ met 11-12 pt.: inviterend."]]],
"1♣ > 1♠ > 1SA > 2♦":[f374,[["2♠",f375,"3 krt. ♠: de 5-3 fit is gevonden."],["2SA",f376,"Geen 3 krt. ♠."]]],
"1♣ > 1♠ > 1SA > 2♦ > 2SA":[f377,[["3♠",f378,"6+ krt. ♠: nog steeds een mogelijke fit."],["3SA",f379,"Maar 5 krt. ♠ en geen tweede vijfkaart: 3SA."],["3♣",f370,"5-5 in ♠ en ♣."],["3♦",f371,"5-5 in ♠ en ♦."]]],
"1♣ > 1♠ > 2SA > 3♣":[f382,[["3♠",f383,"3 krt. ♠: die toon je altijd eerst, ook met 4 krt. ♥ erbij."],["3♥",f384,"Geen 3 krt. ♠, wel 4 krt. ♥."],["3♦",f385,"Geen 3 krt. ♠ en geen 4 krt. ♥: 3♦."]]],
"1♦ > 1♥ > 1SA":[f335,[["2♥",f333,"5 krt. ♥ en 6-10 pt.: gewoon 2♥, om te spelen."],["2♣",f337,"5+ krt. ♥ en 11-12 pt.: inviterend, dus via 2♣."],["2♦",f339,"5+ krt. ♥ en 13+ pt.: mancheforcing, dus 2♦."]]],
"1♦ > 1♥ > 1SA > 2♣ > 2♦":[f342,[["2♥",f343,"6+ krt. ♥ en 11-12 pt."],["2SA",f344,"Precies 5 krt. ♥ en 11-12 pt."],["3♣",f345,"5-5 in ♥ en ♣ met 11-12 pt.: inviterend."],["3♦",f346,"5-5 in ♥ en ♦ met 11-12 pt.: inviterend."]]],
"1♦ > 1♥ > 1SA > 2♦":[f387,[["2♥",f350,"3 krt. ♥: de 5-3 fit is gevonden."],["2SA",f351,"Geen 3 krt. ♥."]]],
"1♦ > 1♥ > 1SA > 2♦ > 2SA":[f352,[["3♥",f353,"6+ krt. ♥: nog steeds een mogelijke fit."],["3SA",f354,"Maar 5 krt. ♥ en geen tweede vijfkaart: 3SA."],["3♣",f345,"5-5 in ♥ en ♣."],["3♦",f346,"5-5 in ♥ en ♦."]]],
"1♦ > 1♥ > 2SA > 3♣":[f389,[["3♥",f358,"3 krt. ♥: laten zien."],["3♦",f359,"Geen 3 krt. ♥: 3♦."]]],
"1♦ > 1♠ > 1SA":[f362,[["2♠",f360,"5 krt. ♠ en 6-10 pt.: gewoon 2♠, om te spelen."],["2♣",f337,"5+ krt. ♠ en 11-12 pt.: inviterend, dus via 2♣."],["2♦",f339,"5+ krt. ♠ en 13+ pt.: mancheforcing, dus 2♦."]]],
"1♦ > 1♠ > 1SA > 2♣ > 2♦":[f367,[["2♠",f368,"6+ krt. ♠ en 11-12 pt."],["2SA",f369,"Precies 5 krt. ♠ en 11-12 pt."],["3♣",f370,"5-5 in ♠ en ♣ met 11-12 pt.: inviterend."],["3♦",f371,"5-5 in ♠ en ♦ met 11-12 pt.: inviterend."]]],
"1♦ > 1♠ > 1SA > 2♦":[f391,[["2♠",f375,"3 krt. ♠: de 5-3 fit is gevonden."],["2SA",f376,"Geen 3 krt. ♠."]]],
"1♦ > 1♠ > 1SA > 2♦ > 2SA":[f377,[["3♠",f378,"6+ krt. ♠: nog steeds een mogelijke fit."],["3SA",f379,"Maar 5 krt. ♠ en geen tweede vijfkaart: 3SA."],["3♣",f370,"5-5 in ♠ en ♣."],["3♦",f371,"5-5 in ♠ en ♦."]]],
"1♦ > 1♠ > 2SA > 3♣":[f393,[["3♠",f383,"3 krt. ♠: die toon je altijd eerst, ook met 4 krt. ♥ erbij."],["3♥",f384,"Geen 3 krt. ♠, wel 4 krt. ♥."],["3♦",f385,"Geen 3 krt. ♠ en geen 4 krt. ♥: 3♦."]]],
"2♣":[f394,[["2SA",f395,"15+ pt.: vragen naar verdeling en kracht."],["2♥",f396,"Voorkeur voor ♥, met minstens 3 kaarten."],["2♠",f397,"Voorkeur voor ♠, met minstens 3 kaarten."],["2♦",f398,"Geen voorkeur tussen ♥ en ♠: laat openaar kiezen."],["3♣",f399,"6 krt. ♣ en geen steun: om te spelen."],["3♦",f400,"6 krt. ♦ en geen steun: om te spelen."]]],
"2♣ > 2SA":[f401,[["3♣",f402,"6-8 pt. met 5/4 hoog."],["3♦",f403,"6-8 pt. met 4/4 hoog."],["3♥",f404,"9-10 pt. met 5 krt. ♠ en 4 krt. ♥."],["3♠",f405,"9-10 pt. met 4 krt. ♠ en 5 krt. ♥."],["3SA",f406,"9-10 pt. met 4/4 hoog."]]],
"2♦":[f407,[["2♥",f408,"Te weinig voor de manche: vraag met 2♥ welke hoge kleur het is."],["2♥",f409,"Geen steun in ♥ en geen 15+ pt.: gewoon 2♥ als vraag."],["2♠",f410,"Steun in ♥ en 12-14 pt.: heeft partner ♥, dan is de manche kansrijk. Met ♠ mag hij passen."],["2SA",f411,"15+ pt.: vragen naar kleur en kracht."]]],
"2♦ > 2♥":[f412,[["pas",f413,"♥ is je kleur: passen."],["2♠",f414,"♠ is je kleur: corrigeren."]]],
"2♦ > 2♠":[f412,[["pas",f414,"♠ is je kleur: passen."],["4♥",f413,f415]]],
"2♦ > 2SA":[f412,[["3♣",f416,"6 krt. ♥ met 9-10 pt."],["3♦",f417,"6 krt. ♠ met 9-10 pt."],["3♥",f418,"6 krt. ♠ met 11 pt. Je biedt de andere kleur, zodat partner leider wordt."],["3♠",f419,"6 krt. ♥ met 11 pt. Je biedt de andere kleur, zodat partner leider wordt."]]],
"2♥":[f420,[["2SA",f421,"15+ pt.: vragen naar kracht en verdeling."],["3♣",f422,"6+ krt. ♣ en hooguit 1 krt. ♥: om te spelen."],["3♦",f423,"6+ krt. ♦ en hooguit 1 krt. ♥: om te spelen."],["2♠",f424,"6+ krt. ♠ en hooguit 1 krt. ♥: om te spelen."]]],
"2♥ > 2SA":[f426,[["3♣",f427,"5 krt. ♥, 6-8 pt. en geen 3 krt. ♠."],["3♦",f428,"5 krt. ♥, 6-8 pt. en 3 krt. ♠."],["3♥",f429,"6 krt. ♥ en 6-8 pt."],["3♠",f430,"5 krt. ♥, 9-11 pt. en 3 krt. ♠."],["3SA",f431,"5 krt. ♥, 9-11 pt. en geen 3 krt. ♠."]]],
"2♠":[f432,[["2SA",f421,"15+ pt.: vragen naar kracht en verdeling."],["3♣",f433,"6+ krt. ♣ en hooguit 1 krt. ♠: om te spelen."],["3♦",f434,"6+ krt. ♦ en hooguit 1 krt. ♠: om te spelen."],["3♥",f435,"6+ krt. ♥ en hooguit 1 krt. ♠: om te spelen."]]],
"2♠ > 2SA":[f437,[["3♣",f438,"5 krt. ♠, 6-8 pt. en geen 3 krt. ♥."],["3♦",f439,"5 krt. ♠, 6-8 pt. en 3 krt. ♥."],["3♠",f440,"6 krt. ♠ en 6-8 pt."],["3♥",f441,"5 krt. ♠, 9-11 pt. en 3 krt. ♥."],["3SA",f442,"5 krt. ♠, 9-11 pt. en geen 3 krt. ♥."]]],
"1SA > 3♦":[f42,[["3♥",f332,"Verplicht: je biedt de volgende kleur."]]],
"1SA > 3♦ > 3♥":[f447,[["3SA",f444,"5 krt. ♥ en 4 krt. ♠ met 10+ pt.: 3SA maakt je verdeling bekend."],["4♣",f445,"5 krt. ♥ en 5 krt. ♣: die tweede kleur bied je nu."],["4♦",f446,"5 krt. ♥ en 5 krt. ♦: die tweede kleur bied je nu."]]],
"1SA > 3♥":[f42,[["3♠",f332,"Verplicht: je biedt de volgende kleur."]]],
"1SA > 3♥ > 3♠":[f450,[["3SA",f449,"5 krt. ♠ en 4 krt. ♥ met 10+ pt.: 3SA maakt je verdeling bekend."],["4♣",f445,"5 krt. ♠ en 5 krt. ♣: die tweede kleur bied je nu."],["4♦",f446,"5 krt. ♠ en 5 krt. ♦: die tweede kleur bied je nu."],["4♥",f93,"5-5 in ♥ en ♠: na 3♥ en 3♠ bied je 4♥."]]],
"1SA > 4SA":[f42,[["pas",f63,"14-15 pt. is een minimum: passen."],["6SA",f421,"16-17 pt. is een maximum: 6SA."]]],
"1♥ > 1♠":[f451,[["2♠",f453,f454],["2♥",f456,"6 krt. ♥, geen steun in ♠ en 11-14 pt.: 2♥."],["3♥",f457,"6 krt. ♥, geen steun in ♠ en 15-17 pt.: 3♥. Partner mag passen."],["2♣",f459,f461],["2♦",f462,f463],["1SA",f464,"12-13 pt., vlak, hooguit 2 krt. ♠ en geen tweede kleur: 1SA."],["3♠",f466,"4 krt. ♠ en 15-17 pt.: steunen met een sprong."],["4♠",f468,"4 krt. ♠ en 18-19 pt.: direct de manche."],["3♣",f470,"5+ krt. ♥ en 4+ krt. ♣ met 18-19 pt.: je tweede kleur met een sprong, mancheforcing."],["3♦",f471,"5+ krt. ♥ en 4+ krt. ♦ met 18-19 pt.: je tweede kleur met een sprong, mancheforcing."],["2♠",f472,f473],["3♠",f474,f475],["4♠",f476,f477]]],
"1♣ > 1♥":[f480,[["2♥",f485,"4 krt. steun in ♥ en 12-14 pt."],["3♥",f487,"4 krt. steun in ♥ en 15-17 pt."],["4♥",f489,"4 krt. steun in ♥ en 18-19 pt."],["1SA",f491,"Evenwichtig met 12-13 pt. en geen passend ander bod: 1SA."],["2SA",f492,"Evenwichtig met 18-19 pt.: 2SA."],["2♣",f494,"6 krt. ♣ en 11-14 pt."],["3♣",f495,"6 krt. ♣ en 15-17 pt."],["3SA",f496,"6 krt. ♣ en 18-19 pt."],["1♠",f497,"4 krt. ♠ en geen 4 krt. ♥: 1♠."],["2♠",f498,"4 krt. ♠ en 18-19 pt.: sprong naar 2♠."],["2♦",f499,"Langere ♣ dan ♦ en 16-19 pt.: reverse."],["2♥",f501,"3 krt. ♥ met een singleton of renonce en 12-14 pt.: ook dan steun je."],["2♥",f502,f503],["3♥",f504,f505],["4♥",f506,f507]]],
"1♣ > 1♠":[f480,[["2♠",f510,"4 krt. steun in ♠ en 12-14 pt."],["3♠",f512,"4 krt. steun in ♠ en 15-17 pt."],["4♠",f514,"4 krt. steun in ♠ en 18-19 pt."],["1SA",f516,"Evenwichtig met 12-13 pt. en geen passend ander bod: 1SA."],["2SA",f517,"Evenwichtig met 18-19 pt.: 2SA."],["2♣",f519,"6 krt. ♣ en 11-14 pt."],["3♣",f520,"6 krt. ♣ en 15-17 pt."],["3SA",f521,"6 krt. ♣ en 18-19 pt."],["2♦",f522,"Langere ♣ dan ♦ en 16-19 pt.: reverse."],["2♥",f523,"5 krt. ♣, 4 krt. ♥ en 16-19 pt.: reverse."],["2♠",f525,"3 krt. ♠ met een singleton of renonce en 12-14 pt.: ook dan steun je."],["2♠",f526,f473],["3♠",f527,f475],["4♠",f528,f477]]],
"1♦ > 1♥":[f530,[["2♥",f485,"4 krt. steun in ♥ en 12-14 pt."],["3♥",f487,"4 krt. steun in ♥ en 15-17 pt."],["4♥",f489,"4 krt. steun in ♥ en 18-19 pt."],["1SA",f491,"Evenwichtig met 12-13 pt. en geen passend ander bod: 1SA."],["2SA",f492,"Evenwichtig met 18-19 pt.: 2SA."],["2♦",f532,"6 krt. ♦ en 11-14 pt."],["3♦",f533,"6 krt. ♦ en 15-17 pt."],["3SA",f534,"6 krt. ♦ en 18-19 pt."],["1♠",f497,"4 krt. ♠ en geen 4 krt. ♥: 1♠."],["2♠",f498,"4 krt. ♠ en 18-19 pt.: sprong naar 2♠."],["2♣",f535,"5 krt. ♦ en 4 krt. ♣: je tweede kleur."],["2♥",f501,"3 krt. ♥ met een singleton of renonce en 12-14 pt.: ook dan steun je."],["2♥",f502,f503],["3♥",f504,f505],["4♥",f506,f507]]],
"1♦ > 1♠":[f530,[["2♠",f510,"4 krt. steun in ♠ en 12-14 pt."],["3♠",f512,"4 krt. steun in ♠ en 15-17 pt."],["4♠",f514,"4 krt. steun in ♠ en 18-19 pt."],["1SA",f516,"Evenwichtig met 12-13 pt. en geen passend ander bod: 1SA."],["2SA",f517,"Evenwichtig met 18-19 pt.: 2SA."],["2♦",f537,"6 krt. ♦ en 11-14 pt."],["3♦",f538,"6 krt. ♦ en 15-17 pt."],["3SA",f539,"6 krt. ♦ en 18-19 pt."],["2♣",f540,"5 krt. ♦ en 4 krt. ♣: je tweede kleur."],["2♥",f541,"5 krt. ♦, 4 krt. ♥ en 16-19 pt.: reverse."],["2♠",f525,"3 krt. ♠ met een singleton of renonce en 12-14 pt.: ook dan steun je."],["2♠",f526,f473],["3♠",f527,f475],["4♠",f528,f477]]],
"1♣ > 1♦":[f544,[["1♥",f546,"4 krt. ♥, minstens 5 krt. ♣ en 16-19 pt.: forcing."],["1♠",f547,"4 krt. ♠, minstens 5 krt. ♣ en 16-19 pt.: forcing."],["1SA",f548,f549],["2♣",f550,"5 krt. ♣ met een singleton of renonce en 11-15 pt.: 2♣."],["2♣",f551,"6 krt. ♣ en 11-15 pt.: 2♣."],["3♣",f552,"6 krt. ♣ en 15-17 pt.: 3♣."],["3SA",f553,"6 krt. ♣ en 18-19 pt.: 3SA."]]],
"1♦ > 2♣":[f555,[["2♦",f556,"6 krt. ♦ en 11-14 pt.: 2♦."],["2♥",f557,"4 krt. ♥, langere ♦ en 16-19 pt.: reverse, rondeforcing."],["2♠",f558,"4 krt. ♠, langere ♦ en 16-19 pt.: reverse, rondeforcing."],["2SA",f559,"Evenwichtig met 12-13 pt.: 2SA. Partner mag passen."],["3♦",f560,"6 krt. ♦ en 15-17 pt.: 3♦, mancheforcing."],["3SA",f561,"6 krt. ♦ en 18-19 pt.: 3SA."],["2♠",f562,"6 krt. ♦, een sterke 3 krt. ♠ en minstens 15 pt.: 2♠, rondeforcing. Heeft partner dekking in ♥, dan kan het nog 3SA worden."]]],
"2♣ > 2♦":[f401,[["2♥",f563,f564],["2♠",f565,"♠ is je langste hoge kleur."]]],
"1♣ > 1♥ > 2♥":[f570,[["pas",f571,f572],["3♥",f573,f574],["4♥",f575,f576]]],
"1♣ > 1♥ > 2♥ > 3♥":[f580,[["pas",f581,f582],["4♥",f575,f583]]],
"1♣ > 1♠ > 2♠":[f585,[["pas",f571,f572],["3♠",f573,f586],["4♠",f575,f587]]],
"1♣ > 1♠ > 2♠ > 3♠":[f591,[["pas",f581,f582],["4♠",f575,f592]]],
"1♦ > 1♥ > 2♥":[f594,[["pas",f571,f572],["3♥",f573,f574],["4♥",f575,f576]]],
"1♦ > 1♥ > 2♥ > 3♥":[f597,[["pas",f581,f582],["4♥",f575,f583]]],
"1♦ > 1♠ > 2♠":[f599,[["pas",f571,f572],["3♠",f573,f586],["4♠",f575,f587]]],
"1♦ > 1♠ > 2♠ > 3♠":[f602,[["pas",f581,f582],["4♠",f575,f592]]],
"2SA > 3♠ > 4♣ > 4SA":[f99,[["5♣",f604,f605],["5♦",f606,f605],["5♥",f607,f605],["5♠",f608,f605]]],
"1♥ > 1SA":[f609,[["pas",f610,"Evenwichtig met 12-13 pt.: passen. Partner heeft hooguit 10 pt."],["2♣",f612,"5 krt. ♥ en 4 krt. ♣ met 12-17 pt.: je tweede kleur."],["2♦",f613,"5 krt. ♥ en 4 krt. ♦ met 12-17 pt.: je tweede kleur."],["2♥",f615,"6 krt. ♥ en 11-14 pt.: 2♥."],["3♥",f616,"6 krt. ♥ en 15-17 pt.: 3♥."],["2SA",f617,"Evenwichtig met 18-19 pt.: 2SA."],["3♣",f618,"5 krt. ♥ en 4 krt. ♣ met 18-19 pt.: je tweede kleur met een sprong, mancheforcing."],["3♦",f619,"5 krt. ♥ en 4 krt. ♦ met 18-19 pt.: je tweede kleur met een sprong, mancheforcing."]]],
"1♠ > 1SA":[f620,[["pas",f610,"Evenwichtig met 12-13 pt.: passen. Partner heeft hooguit 10 pt."],["2♣",f622,"5 krt. ♠ en 4 krt. ♣ met 12-17 pt.: je tweede kleur."],["2♦",f623,"5 krt. ♠ en 4 krt. ♦ met 12-17 pt.: je tweede kleur."],["2♥",f624,"5 krt. ♠ en 4 krt. ♥ met 12-17 pt.: je tweede kleur."],["2♠",f626,"6 krt. ♠ en 11-14 pt.: 2♠."],["3♠",f627,"6 krt. ♠ en 15-17 pt.: 3♠."],["2SA",f617,"Evenwichtig met 18-19 pt.: 2SA."],["3♣",f628,"5 krt. ♠ en 4 krt. ♣ met 18-19 pt.: je tweede kleur met een sprong, mancheforcing."],["3♦",f629,"5 krt. ♠ en 4 krt. ♦ met 18-19 pt.: je tweede kleur met een sprong, mancheforcing."],["3♥",f630,"5 krt. ♠ en 4 krt. ♥ met 18-19 pt.: je tweede kleur met een sprong, mancheforcing."]]],
"1♣ > 1♥ > 1♠":[f633,[["1SA",f636,f637],["2♠",f639,f640],["3♠",f641,f642],["4♠",f643,f644]]],
"1♦ > 1♥ > 1♠":[f650,[["1SA",f636,f637],["2♠",f639,f640],["3♠",f641,f642],["4♠",f643,f644]]],
"1♣ > 2♥":[f652,[["pas",f654,f655],["3♥",f656,f657],["4♥",f658,f659]]],
"1♣ > 2♥ > 3♥":[f660,[["pas",f661,"6-8 pt. is een minimum: passen."],["4♥",f662,"9-10 pt.: je neemt de uitnodiging aan."]]],
"1♣ > 2♠":[f663,[["pas",f665,f666],["3♠",f667,f668],["4♠",f669,f670]]],
"1♣ > 2♠ > 3♠":[f671,[["pas",f661,"6-8 pt. is een minimum: passen."],["4♠",f662,"9-10 pt.: je neemt de uitnodiging aan."]]],
"1♦ > 2♥":[f672,[["pas",f654,f655],["3♥",f656,f657],["4♥",f658,f659]]],
"1♦ > 2♥ > 3♥":[f673,[["pas",f661,"6-8 pt. is een minimum: passen."],["4♥",f662,"9-10 pt.: je neemt de uitnodiging aan."]]],
"1♦ > 2♠":[f674,[["pas",f665,f666],["3♠",f667,f668],["4♠",f669,f670]]],
"1♦ > 2♠ > 3♠":[f675,[["pas",f661,"6-8 pt. is een minimum: passen."],["4♠",f662,"9-10 pt.: je neemt de uitnodiging aan."]]],
"1♥ > 1SA > 2♣":[f676,[["pas",f677,"4 krt. ♣ en een minimum: passen."],["2♥",f678,"6-8 pt., 2 krt. ♥ en geen 4 krt. ♣: terug naar de lange kleur van partner."],["2SA",f679,"9-10 pt. en geen 4 krt. ♣: 2SA nodigt uit voor 3SA."]]],
"1♥ > 1SA > 2♦":[f676,[["pas",f680,"4 krt. ♦ en een minimum: passen."],["2♥",f681,"6-8 pt., 2 krt. ♥ en geen 4 krt. ♦: terug naar de lange kleur van partner."],["2SA",f682,"9-10 pt. en geen 4 krt. ♦: 2SA nodigt uit voor 3SA."]]],
"1♠ > 1SA > 2♣":[f683,[["pas",f677,"4 krt. ♣ en een minimum: passen."],["2♠",f684,"6-8 pt., 2 krt. ♠ en geen 4 krt. ♣: terug naar de lange kleur van partner."],["2SA",f679,"9-10 pt. en geen 4 krt. ♣: 2SA nodigt uit voor 3SA."]]],
"1♠ > 1SA > 2♦":[f683,[["pas",f680,"4 krt. ♦ en een minimum: passen."],["2♠",f685,"6-8 pt., 2 krt. ♠ en geen 4 krt. ♦: terug naar de lange kleur van partner."],["2SA",f682,"9-10 pt. en geen 4 krt. ♦: 2SA nodigt uit voor 3SA."]]],
"1♠ > 1SA > 2♥":[f683,[["pas",f686,"4 krt. ♥ en een minimum: passen."],["2♠",f687,"6-8 pt., 2 krt. ♠ en geen 4 krt. ♥: terug naar de lange kleur van partner."],["2SA",f688,"9-10 pt. en geen 4 krt. ♥: 2SA nodigt uit voor 3SA."]]],
"1♣ > 1SA > 2SA":[f689,[["pas",f690,"6 pt. tegenover 18-19 is hooguit 25: passen."],["3SA",f691,f692]]],
"1♦ > 1SA > 2SA":[f693,[["pas",f690,"6 pt. tegenover 18-19 is hooguit 25: passen."],["3SA",f691,f692]]],
"1♥ > 1SA > 2SA":[f694,[["pas",f690,"6 pt. tegenover 18-19 is hooguit 25: passen."],["3SA",f691,f692]]],
"1♠ > 1SA > 2SA":[f695,[["pas",f690,"6 pt. tegenover 18-19 is hooguit 25: passen."],["3SA",f691,f692]]],
"1♣ > 1SA":[f696,[["pas",f610,"Evenwichtig met 12-13 pt.: passen. Partner heeft hooguit 10 pt."],["2♣",f699,"6 krt. ♣ en 11-14 pt.: 2♣."],["3♣",f700,"6 krt. ♣ en 15-17 pt.: 3♣."],["2SA",f617,"Evenwichtig met 18-19 pt.: 2SA."],["2♦",f701,"5+ krt. ♣, 4 krt. ♦ en 16-19 pt.: reverse. Partner moet nog een keer bieden."],["2♥",f702,"5+ krt. ♣, 4 krt. ♥ en 16-19 pt.: reverse. Partner moet nog een keer bieden."],["2♠",f703,"5+ krt. ♣, 4 krt. ♠ en 16-19 pt.: reverse. Partner moet nog een keer bieden."]]],
"1♣ > 2SA":[f704,[["pas",f705,"12 pt. tegenover 11-12: passen."],["3SA",f706,"Vanaf 13 pt. bied je 3SA."]]],
"1♣ > 1♥ > 2♣":[f707,[["pas",f708,"6-10 pt.: passen. Voor je eigen kleur heb je een 6 krt. nodig."],["2SA",f709,"11-12 pt.: 2SA nodigt uit voor 3SA."],["3SA",f710,"Vanaf 13 pt. bied je zelf 3SA."]]],
"1♣ > 1♥ > 2♣ > 2SA":[f711,[["pas",f705,"11-12 pt. is een minimum: passen."],["3SA",f706,"13-14 pt.: je neemt de uitnodiging aan."]]],
"1♣ > 1♠ > 2♣":[f712,[["pas",f713,"6-10 pt.: passen. Voor je eigen kleur heb je een 6 krt. nodig."],["2SA",f709,"11-12 pt.: 2SA nodigt uit voor 3SA."],["3SA",f710,"Vanaf 13 pt. bied je zelf 3SA."]]],
"1♣ > 1♠ > 2♣ > 2SA":[f714,[["pas",f705,"11-12 pt. is een minimum: passen."],["3SA",f706,"13-14 pt.: je neemt de uitnodiging aan."]]],
"1♣ > 1♥ > 1♠ > 1SA":[f715,[["pas",f63,f716],["2SA",f717,"16-17 pt.: 2SA nodigt uit voor 3SA."]]],
"1♣ > 1♥ > 1♠ > 1SA > 2SA":[f718,[["pas",f661,"6-8 pt.: passen."],["3SA",f662,"9-10 pt.: je neemt de uitnodiging aan."]]],
"1♦ > 1SA":[f719,[["pas",f610,"Evenwichtig met 12-13 pt.: passen. Partner heeft hooguit 10 pt."],["2♦",f722,"6 krt. ♦ en 11-14 pt.: 2♦."],["3♦",f723,"6 krt. ♦ en 15-17 pt.: 3♦."],["2SA",f617,"Evenwichtig met 18-19 pt.: 2SA."],["2♥",f724,"5+ krt. ♦, 4 krt. ♥ en 16-19 pt.: reverse. Partner moet nog een keer bieden."],["2♠",f725,"5+ krt. ♦, 4 krt. ♠ en 16-19 pt.: reverse. Partner moet nog een keer bieden."]]],
"1♦ > 2SA":[f726,[["pas",f705,"12 pt. tegenover 11-12: passen."],["3SA",f706,"Vanaf 13 pt. bied je 3SA."]]],
"1♦ > 1♥ > 2♦":[f727,[["pas",f708,"6-10 pt.: passen. Voor je eigen kleur heb je een 6 krt. nodig."],["2SA",f709,"11-12 pt.: 2SA nodigt uit voor 3SA."],["3SA",f710,"Vanaf 13 pt. bied je zelf 3SA."]]],
"1♦ > 1♥ > 2♦ > 2SA":[f728,[["pas",f705,"11-12 pt. is een minimum: passen."],["3SA",f706,"13-14 pt.: je neemt de uitnodiging aan."]]],
"1♦ > 1♠ > 2♦":[f729,[["pas",f713,"6-10 pt.: passen. Voor je eigen kleur heb je een 6 krt. nodig."],["2SA",f709,"11-12 pt.: 2SA nodigt uit voor 3SA."],["3SA",f710,"Vanaf 13 pt. bied je zelf 3SA."]]],
"1♦ > 1♠ > 2♦ > 2SA":[f730,[["pas",f705,"11-12 pt. is een minimum: passen."],["3SA",f706,"13-14 pt.: je neemt de uitnodiging aan."]]],
"1♦ > 1♥ > 1♠ > 1SA":[f731,[["pas",f63,f716],["2SA",f717,"16-17 pt.: 2SA nodigt uit voor 3SA."]]],
"1♦ > 1♥ > 1♠ > 1SA > 2SA":[f732,[["pas",f661,"6-8 pt.: passen."],["3SA",f662,"9-10 pt.: je neemt de uitnodiging aan."]]],
"2SA > 5SA":[f99,[["pas",f733,"Alleen met 22 pt. ga je naar 6SA: passen."],["6SA",f734,"22 pt. is een maximum: 6SA. Samen heb je minstens 32 pt."]]]};
const Q={"1SA":[f22,[["2♣",f23,"Een vierkaart hoog en 8-9 pt.: Stayman. Vanaf 10 pt. zou je 3♣ bieden."],["2♣",f24,"Geen vierkaart hoog, wel 9 pt.: inviteren gaat via 2♣ en daarna 2SA."],["2♣",f25,"Zwakke 4-4-4-1: Garbage Stayman. Je past op elk antwoord op 2-niveau."],["2♦",f26,"Een 5+ krt. ♥: Jacoby. Je biedt de kleur eronder, met elke kracht."],["2♥",f27,"Een 5+ krt. ♠: Jacoby. Je biedt de kleur eronder, met elke kracht."],["2♠",f28,"Zwak met een 6 krt. ♣: transfer. Je speelt liever in ♣ dan in SA."],["2SA",f29,"Zwak met een 6 krt. ♦: 2SA is de transfer voor ♦."],["3♣",f30,"Een vierkaart hoog en 10+ pt.: altijd Niemeijer. 2♣ is hooguit 9 pt."],["3♦",f31,"5 krt. ♥ met 4 krt. ♠ en manchekracht: 3♦, daarna 3SA om de 5-4 te tonen."],["3♥",f32,"5 krt. ♠ met 4 krt. ♥ en manchekracht: 3♥, daarna 3SA om de 5-4 te tonen."],["pas",f33,"Te zwak om iets te vragen en geen lange kleur: passen."],["2♣",f34,"5-4 in ♥ en ♠ en hooguit 9 pt.: eerst 2♣. Vanaf 10 pt. bied je 3♦ of 3♥."],["3SA",f35,"11-15 pt. zonder vierkaart hoog: gewoon 3SA."],["4SA",f36,"Vlak met 16-17 pt.: 4SA nodigt uit voor 6SA. Het vraagt geen azen."],["6SA",f37,"Vlak met 18+ pt.: samen heb je minstens 32 pt., dus 6SA."],["3♦",f38,"5-5 met ♥ en 9+ pt.: 3♦. Je tweede kleur bied je daarna."],["3♥",f39,f40]],null],
"1SA > 2♣":[f42,[["3♣",f43,"5 krt. ♥ met 14-15 pt.: 3♣."],["3♥",f44,"5 krt. ♥ met 16-17 pt.: 3♥."],["3♦",f45,"5 krt. ♠ met 14-15 pt.: 3♦."],["3♠",f46,"5 krt. ♠ met 16-17 pt.: 3♠."],["2♥",f47,"4 krt. ♥. Heb je er ook 4 krt. ♠ bij, dan bied je toch eerst 2♥."],["2♠",f48,"4 krt. ♠ en geen 4 krt. ♥."],["2♦",f49,"Geen vierkaart hoog: 2♦."]],null],
"1SA > 2♣ > 2♦":[f50,[["pas",f6,"Zwakke 4-4-4-1: je was alleen op de vlucht uit 1SA, dus je past."],["2♥",f51,"Zwak met 5 krt. ♥: om te spelen."],["2♠",f52,"Zwak met 5 krt. ♠: om te spelen."],["2SA",f53,"8-9 pt. en geen fit gevonden: inviteren met 2SA."],["3♥",f54,"8-9 pt. met 5 krt. ♥ en 4 krt. in de andere hoge kleur: inviterend."],["3♠",f55,"8-9 pt. met 5 krt. ♠ en 4 krt. in de andere hoge kleur: inviterend."]],null],
"1SA > 2♣ > 2♥":[f50,[["pas",f56,"Zwak: 2♥ is een prima eindstation."],["3♥",f57,"Fit in ♥ met 8-9 pt.: inviteren."],["2♠",f58,"Geen fit in ♥, wel 4 krt. ♠ met 8-9 pt.: 2♠ is inviterend."],["2SA",f59,"Geen fit in ♥ en geen 4 krt. ♠: inviteren met 2SA."]],null],
"1SA > 2♣ > 2♠":[f50,[["pas",f56,"Zwak: 2♠ is een prima eindstation."],["3♠",f60,"Fit in ♠ met 8-9 pt.: inviteren."],["2SA",f61,"Geen fit in ♠: inviteren met 2SA."]],null],
"1SA > 2♣ > 2♦ > 2SA":[f62,[["pas",f63,"Partner inviteert met 8-9 pt. Met 14-16 pt. neem je dat niet aan."],["3SA",f64,"Partner inviteert met 8-9 pt. Met 16 goede of 17 pt. bied je de manche."]],null],
"1SA > 2♣ > 2♥ > 2SA":[f65,[["pas",f63,"Partner inviteert met 8-9 pt. Met 14-16 pt. neem je dat niet aan."],["3SA",f64,"Partner inviteert met 8-9 pt. Met 16 goede of 17 pt. bied je de manche."]],null],
"1SA > 2♣ > 2♠ > 2SA":[f66,[["pas",f63,"Partner inviteert met 8-9 pt. Met 14-16 pt. neem je dat niet aan."],["3SA",f64,"Partner inviteert met 8-9 pt. Met 16 goede of 17 pt. bied je de manche."]],null],
"1SA > 2♣ > 2♥ > 2♠":[f67,[["pas",f68,"4 krt. ♠ mee, maar minimum: passen op de fit."],["4♠",f69,"4 krt. ♠ mee en maximum: de manche in ♠."],["2SA",f70,"Geen 4 krt. ♠ en minimum: 2SA."],["3SA",f71,"Geen 4 krt. ♠ maar wel maximum: 3SA."]],null],
"1SA > 2♦":[f42,[["3♥",f72,"4 krt. ♥ en 17 pt.: met een sprong laat je de mooie steun zien."],["2♥",f73,"Gewoon de transfer aannemen. Springen doe je alleen met 4 krt. ♥ én 17 pt."]],null],
"1SA > 2♦ > 2♥":[f75,[["pas",f76,"0-7 pt.: de transfer was genoeg, je past."],["2SA",f77,"5 krt. ♥ en 8-9 pt.: inviteren."],["3SA",f78,"5 krt. ♥ en 10-14 pt.: 3SA."],["3♥",f79,"6 krt. ♥ en 8-9 pt.: inviteren in je eigen kleur."],["4♥",f80,"6 krt. ♥ en 10+ pt.: partner heeft minstens 2 kaarten mee, dus de manche."]],null],
"1SA > 2♥":[f42,[["3♠",f81,"4 krt. ♠ en 17 pt.: met een sprong laat je de mooie steun zien."],["2♠",f82,"Gewoon de transfer aannemen. Springen doe je alleen met 4 krt. ♠ én 17 pt."]],null],
"1SA > 2♥ > 2♠":[f83,[["pas",f76,"0-7 pt.: de transfer was genoeg, je past."],["2SA",f84,"5 krt. ♠ en 8-9 pt.: inviteren."],["3SA",f85,"5 krt. ♠ en 10-14 pt.: 3SA."],["3♠",f86,"6 krt. ♠ en 8-9 pt.: inviteren in je eigen kleur."],["4♠",f87,"6 krt. ♠ en 10+ pt.: partner heeft minstens 2 kaarten mee, dus de manche."]],null],
"1SA > 2♠":[f42,[["2SA",f89,"3+ krt. ♣ met minstens de vrouw: je toont goede steun."],["3♣",f90,"Te weinig ♣, of geen vrouw of hoger in ♣: gewoon 3♣."]],null],
"1SA > 2SA":[f42,[["3♣",f91,"3+ krt. ♦ met minstens de vrouw: met 3♣ toon je goede steun."],["3♦",f92,"Te weinig ♦, of geen vrouw of hoger in ♦: gewoon 3♦."]],null],
"1SA > 3♣":[f42,[["3♥",f93,"5 krt. ♥: die toon je meteen."],["3♠",f94,"5 krt. ♠: die toon je meteen."],["3♦",f95,"Geen 5 krt. hoog, wel minstens één 4 krt. hoog."],["3SA",f3,"Geen 4 of 5 krt. hoog."]],null],
"1SA > 3♣ > 3♦":[f96,[["3♥",f48,"Je hebt 4 krt. ♠. Je biedt de kleur die je níet hebt, dus 3♥."],["3♠",f97,"Je hebt 4 krt. ♥. Je biedt de kleur die je níet hebt, dus 3♠."],["4♦",f98,"Allebei de hoge kleuren: partner mag kiezen."],["3SA",f3,"Geen vierkaart hoog: 3SA."]],null],
"2SA > 3♣":[f99,[["3♥",f93,"5 krt. ♥: die toon je meteen."],["3♠",f94,"5 krt. ♠: die toon je meteen."],["3♦",f95,"Geen 5 krt. hoog, wel minstens één 4 krt. hoog."],["3SA",f3,"Geen 4 of 5 krt. hoog."]],null],
"2SA > 3♣ > 3♦":[f100,[["3♥",f48,"Je hebt 4 krt. ♠. Je biedt de kleur die je níet hebt, dus 3♥."],["3♠",f97,"Je hebt 4 krt. ♥. Je biedt de kleur die je níet hebt, dus 3♠."],["4♦",f98,"Allebei de hoge kleuren: partner mag kiezen."],["3SA",f3,"Geen vierkaart hoog: 3SA."]],null],
"2SA":[f115,[["pas",f116,"0-4 pt. zonder lange kleur: passen."],["3♣",f117,"5-9 pt. zonder 5 krt. hoog: via 3♣. Direct 3SA zou 5 krt. ♠ en 4 krt. ♥ tonen."],["3♦",f118,"5+ krt. ♥: Jacoby op 3-niveau, met elke kracht."],["3♥",f119,"5+ krt. ♠: Jacoby op 3-niveau, met elke kracht."],["3♠",f120,"0-4 pt. met een 6 krt. ♣ of ♦: partner biedt 4♣, jij past of corrigeert naar 4♦."],["3SA",f121,"Precies 5 krt. ♠ en 4 krt. ♥ met 5-9 pt."],["4♣",f122,"6 krt. ♦ en 8+ pt.: sleminteresse. Met 4♣ laat je openaar ♦ zien."],["4♦",f123,"6 krt. ♥ en 8+ pt.: sleminteresse. Met 4♦ laat je openaar ♥ zien."],["4♥",f124,"6 krt. ♠ en 8+ pt.: sleminteresse. Met 4♥ laat je openaar ♠ zien."],["3♠",f126,f127],["5SA",f128,"Evenwichtig met 10-11 pt.: 5SA nodigt uit voor 6SA."],["4SA",f129,"Evenwichtig met 12+ pt.: eerst azen vragen met 4SA. Daarna bied je 6SA, tenzij er twee azen ontbreken."]],null],
"2SA > 3♠ > 4♣":[f132,[["pas",f133,"♣ is je lange kleur en je hebt een zwakke hand: passen."],["4♥",f134,"6 krt. ♣ en 8+ pt.: 4♥ toont sleminteresse in ♣. Het zegt niets over ♥."],["4♦",f131,"♦ is je lange kleur: corrigeren."]],null],
"2SA > 3♦":[f99,[["4♥",f135,"4 krt. ♥ en 22 pt.: sprong."],["3♥",f136,"Gewoon de transfer aannemen."]],null],
"1♣":[f137,[["1♥",f138,f139],["1♠",f140,f141],["2♥",f142,"6 krt. ♥ en 6-10 pt.: sprong."],["2♠",f143,"6 krt. ♠ en 6-10 pt.: sprong."],["1♦",f144,"12+ pt., 5+ krt. ♦ en een vierkaart hoog: mancheforcing beginnen met 1♦."],["1♦",f145,"16+ pt. zonder vierkaart hoog: 1♦, mancheforcing."],["2♦",f146,"6 krt. ♦ en 6-11 pt.: sprong."],["1SA",f147,"4+ krt. ♣, geen vierkaart hoog en 6-10 pt.: 1SA."],["2♣",f148,"5+ krt. ♣ en 11-12 pt.: de enkele verhoging is de sterke."],["3♣",f149,"5+ krt. ♣ en 0-5 pt.: de sprong is de zwakke."],["3SA",f150,"Evenwichtig, 13-15 pt. en geen vierkaart hoog."],["1♥",f151,"4-4 in ♥ en ♠: dan bied je altijd eerst 1♥."],["1♦",f152,"Geen vierkaart hoog en 6-11 pt.: 1♦."],["2SA",f153,"Evenwichtig, 11-12 pt. en geen vierkaart hoog."],["pas",f155,f156],["pas",f157,f158]],null],
"1♦":[f137,[["1♥",f159,f160],["1♠",f161,f162],["2♥",f142,"6 krt. ♥ en 6-10 pt.: sprong."],["2♠",f143,"6 krt. ♠ en 6-10 pt.: sprong."],["2♣",f163,"5+ krt. ♣, 10+ pt. en geen andere vierkaart."],["2♣",f164,"12+ pt. met 5+ krt. ♣ en een vierkaart hoog: mancheforcing beginnen met 2♣."],["1SA",f165,"6-10 pt. en geen vierkaart hoog. Ook met 4 krt. ♦ mee."],["2♦",f166,"4+ krt. ♦ en 11-12 pt.: de enkele verhoging is de sterke."],["3♦",f167,"4+ krt. ♦ en 0-5 pt.: de sprong is de zwakke."],["2SA",f168,"Evenwichtig, 11-12 pt., geen vierkaart hoog en geen ♦-steun."],["3SA",f169,"Evenwichtig, 13-15 pt. en geen vierkaart hoog."],["1♥",f170,"4-4 in ♥ en ♠: dan bied je altijd eerst 1♥."],["3♣",f171,"6 krt. ♣ en 6-9 pt.: sprong. Vanaf 10 pt. bied je 2♣."],["pas",f172,f158]],null],
"1♣ > 2♣":[f183,[["2SA",f184,"Gebalanceerd minimum met ♥ en ♠ allebei gestopt."],["2♦",f185,"Je hebt een ♦-stop, maar niet allebei de hoge kleuren gestopt."],["2♥",f186,"Wel een ♥-stop, geen stop in ♦ en ♠."],["2♠",f187,"Wel een ♠-stop, geen stop in ♦ en ♥."],["3♦",f192,f194],["3♥",f195,f196],["3♠",f197,f198]],null],
"1♦ > 2♦":[f202,[["2SA",f184,"Gebalanceerd minimum met ♥ en ♠ allebei gestopt."],["2♥",f203,"Wel een ♥-stop, geen ♠-stop."],["2♠",f204,"Wel een ♠-stop, geen ♥-stop."],["3♥",f206,f207],["3♠",f208,f209]],null],
"1♥":[f210,[["2♣",f212,f213],["2♦",f215,f216],["2SA",f217,"Geen fit, evenwichtig en 11-12 pt."],["3SA",f218,"Geen fit, evenwichtig en 13-15 pt."],["3♣",f219,"6 krt. ♣ en geen fit: sprong. Kwetsbaar heb je 8-11 pt. nodig."],["3♦",f220,"6 krt. ♦ en geen fit: sprong. Kwetsbaar heb je 8-11 pt. nodig."],["1♠",f221,"4+ krt. ♠ en geen fit in ♥."],["2♠",f222,"5+ krt. ♠, 10+ pt. en geen fit: sprong naar 2♠."],["1SA",f223,"6-10 pt., geen fit en geen 4 krt. ♠."],["2♥",f225,f226],["3♥",f227,"4+ krt. ♥ en 0-5 pt.: preëmptief."],["4♥",f228,f229],["2♣",f230,f231],["2♦",f232,f233]],null],
"1♠":[f210,[["2♣",f235,f236],["2♦",f238,f239],["2SA",f240,"Geen fit, evenwichtig en 11-12 pt."],["3SA",f241,"Geen fit, evenwichtig en 13-15 pt."],["3♣",f242,"6 krt. ♣ en geen fit: sprong. Kwetsbaar heb je 8-11 pt. nodig."],["3♦",f243,"6 krt. ♦ en geen fit: sprong. Kwetsbaar heb je 8-11 pt. nodig."],["1SA",f244,"6-10 pt. en geen fit in ♠."],["3♥",f245,"6 krt. ♥, geen steun in ♠ en 6-9 pt.: de sprong naar 3♥. Kwetsbaar is dat 8-9 pt. Vanaf 10 pt. bied je 2♥."],["2♥",f246,f247],["2♠",f249,f250],["3♠",f251,"4+ krt. ♠ en 0-5 pt.: preëmptief."],["4♠",f252,f253],["2♣",f254,f255],["2♦",f256,f257]],null],
"1♥ > 2♥":[f258,[["pas",f260,f261],["3♥",f262,f263],["2SA",f266,f267],["3♣",f268,f269],["3♦",f270,f271],["2♠",f272,f273],["4♥",f274,f275]],null],
"1♥ > 2♥ > 2SA":[f276,[["3♥",f277,f278],["4♥",f279,f280]],null],
"1♥ > 2♥ > 3♣":[f276,[["4♥",f281,"Hooguit één verliezer in ♣: precies de hulp die partner zoekt, dus de manche."],["4♥",f282,f283],["3♥",f284,f285]],null],
"1♥ > 2♥ > 3♦":[f276,[["4♥",f286,"Hooguit één verliezer in ♦: precies de hulp die partner zoekt, dus de manche."],["4♥",f287,f288],["3♥",f289,f290]],null],
"1♥ > 2♥ > 2♠":[f276,[["4♥",f291,"Hooguit één verliezer in ♠: precies de hulp die partner zoekt, dus de manche."],["4♥",f292,f293],["3♥",f294,f295]],null],
"1♠ > 2♠":[f296,[["pas",f298,f299],["3♠",f300,f301],["2SA",f304,f305],["3♣",f306,f307],["3♦",f308,f309],["3♥",f310,f311],["4♠",f312,f313]],null],
"1♠ > 2♠ > 2SA":[f314,[["3♠",f315,f316],["4♠",f317,f318]],null],
"1♠ > 2♠ > 3♣":[f314,[["4♠",f281,"Hooguit één verliezer in ♣: precies de hulp die partner zoekt, dus de manche."],["4♠",f319,f320],["3♠",f321,f322]],null],
"1♠ > 2♠ > 3♦":[f314,[["4♠",f286,"Hooguit één verliezer in ♦: precies de hulp die partner zoekt, dus de manche."],["4♠",f323,f324],["3♠",f325,f326]],null],
"1♠ > 2♠ > 3♥":[f314,[["4♠",f327,"Hooguit één verliezer in ♥: precies de hulp die partner zoekt, dus de manche."],["4♠",f328,f329],["3♠",f330,f331]],null],
"1♣ > 1♥ > 1SA":[f332,[["2♥",f336,"5 krt. ♥ en 6-10 pt.: gewoon 2♥, om te spelen."],["2♣",f338,"5+ krt. ♥ en 11-12 pt.: inviterend, dus via 2♣."],["2♦",f340,"5+ krt. ♥ en 13+ pt.: mancheforcing, dus 2♦."],["pas",f341,"6-10 pt. en maar 4 krt. ♥: je speelt 1SA."]],null],
"1♣ > 1♥ > 1SA > 2♣ > 2♦":[f342,[["2♥",f343,"6+ krt. ♥ en 11-12 pt."],["2SA",f344,"Precies 5 krt. ♥ en 11-12 pt."],["3♣",f345,"5-5 in ♥ en ♣ met 11-12 pt.: inviterend."],["3♦",f346,"5-5 in ♥ en ♦ met 11-12 pt.: inviterend."]],null],
"1♣ > 1♥ > 1SA > 2♦":[f349,[["2♥",f350,"3 krt. ♥: de 5-3 fit is gevonden."],["2SA",f351,"Geen 3 krt. ♥."]],null],
"1♣ > 1♥ > 1SA > 2♦ > 2SA":[f352,[["3♥",f353,"6+ krt. ♥: nog steeds een mogelijke fit."],["3SA",f354,"Maar 5 krt. ♥ en geen tweede vijfkaart: 3SA."],["3♣",f345,"5-5 in ♥ en ♣."],["3♦",f346,"5-5 in ♥ en ♦."]],null],
"1♣ > 1♥ > 2SA > 3♣":[f357,[["3♥",f358,"3 krt. ♥: laten zien."],["3♦",f359,"Geen 3 krt. ♥: 3♦."]],null],
"1♣ > 1♠ > 1SA":[f332,[["2♠",f363,"5 krt. ♠ en 6-10 pt.: gewoon 2♠, om te spelen."],["2♣",f364,"5+ krt. ♠ en 11-12 pt.: inviterend, dus via 2♣."],["2♦",f365,"5+ krt. ♠ en 13+ pt.: mancheforcing, dus 2♦."],["pas",f366,"6-10 pt. en maar 4 krt. ♠: je speelt 1SA."]],null],
"1♣ > 1♠ > 1SA > 2♣ > 2♦":[f367,[["2♠",f368,"6+ krt. ♠ en 11-12 pt."],["2SA",f369,"Precies 5 krt. ♠ en 11-12 pt."],["3♣",f370,"5-5 in ♠ en ♣ met 11-12 pt.: inviterend."],["3♦",f371,"5-5 in ♠ en ♦ met 11-12 pt.: inviterend."]],null],
"1♣ > 1♠ > 1SA > 2♦":[f374,[["2♠",f375,"3 krt. ♠: de 5-3 fit is gevonden."],["2SA",f376,"Geen 3 krt. ♠."]],null],
"1♣ > 1♠ > 1SA > 2♦ > 2SA":[f377,[["3♠",f378,"6+ krt. ♠: nog steeds een mogelijke fit."],["3SA",f379,"Maar 5 krt. ♠ en geen tweede vijfkaart: 3SA."],["3♣",f370,"5-5 in ♠ en ♣."],["3♦",f371,"5-5 in ♠ en ♦."]],null],
"1♣ > 1♠ > 2SA > 3♣":[f382,[["3♠",f383,"3 krt. ♠: die toon je altijd eerst, ook met 4 krt. ♥ erbij."],["3♥",f384,"Geen 3 krt. ♠, wel 4 krt. ♥."],["3♦",f385,"Geen 3 krt. ♠ en geen 4 krt. ♥: 3♦."]],null],
"1♦ > 1♥ > 1SA":[f332,[["2♥",f336,"5 krt. ♥ en 6-10 pt.: gewoon 2♥, om te spelen."],["2♣",f338,"5+ krt. ♥ en 11-12 pt.: inviterend, dus via 2♣."],["2♦",f340,"5+ krt. ♥ en 13+ pt.: mancheforcing, dus 2♦."],["pas",f341,"6-10 pt. en maar 4 krt. ♥: je speelt 1SA."]],null],
"1♦ > 1♥ > 1SA > 2♣ > 2♦":[f342,[["2♥",f343,"6+ krt. ♥ en 11-12 pt."],["2SA",f344,"Precies 5 krt. ♥ en 11-12 pt."],["3♣",f345,"5-5 in ♥ en ♣ met 11-12 pt.: inviterend."],["3♦",f346,"5-5 in ♥ en ♦ met 11-12 pt.: inviterend."]],null],
"1♦ > 1♥ > 1SA > 2♦":[f387,[["2♥",f350,"3 krt. ♥: de 5-3 fit is gevonden."],["2SA",f351,"Geen 3 krt. ♥."]],null],
"1♦ > 1♥ > 1SA > 2♦ > 2SA":[f352,[["3♥",f353,"6+ krt. ♥: nog steeds een mogelijke fit."],["3SA",f354,"Maar 5 krt. ♥ en geen tweede vijfkaart: 3SA."],["3♣",f345,"5-5 in ♥ en ♣."],["3♦",f346,"5-5 in ♥ en ♦."]],null],
"1♦ > 1♥ > 2SA > 3♣":[f389,[["3♥",f358,"3 krt. ♥: laten zien."],["3♦",f359,"Geen 3 krt. ♥: 3♦."]],null],
"1♦ > 1♠ > 1SA":[f332,[["2♠",f363,"5 krt. ♠ en 6-10 pt.: gewoon 2♠, om te spelen."],["2♣",f364,"5+ krt. ♠ en 11-12 pt.: inviterend, dus via 2♣."],["2♦",f365,"5+ krt. ♠ en 13+ pt.: mancheforcing, dus 2♦."],["pas",f366,"6-10 pt. en maar 4 krt. ♠: je speelt 1SA."]],null],
"1♦ > 1♠ > 1SA > 2♣ > 2♦":[f367,[["2♠",f368,"6+ krt. ♠ en 11-12 pt."],["2SA",f369,"Precies 5 krt. ♠ en 11-12 pt."],["3♣",f370,"5-5 in ♠ en ♣ met 11-12 pt.: inviterend."],["3♦",f371,"5-5 in ♠ en ♦ met 11-12 pt.: inviterend."]],null],
"1♦ > 1♠ > 1SA > 2♦":[f391,[["2♠",f375,"3 krt. ♠: de 5-3 fit is gevonden."],["2SA",f376,"Geen 3 krt. ♠."]],null],
"1♦ > 1♠ > 1SA > 2♦ > 2SA":[f377,[["3♠",f378,"6+ krt. ♠: nog steeds een mogelijke fit."],["3SA",f379,"Maar 5 krt. ♠ en geen tweede vijfkaart: 3SA."],["3♣",f370,"5-5 in ♠ en ♣."],["3♦",f371,"5-5 in ♠ en ♦."]],null],
"1♦ > 1♠ > 2SA > 3♣":[f393,[["3♠",f383,"3 krt. ♠: die toon je altijd eerst, ook met 4 krt. ♥ erbij."],["3♥",f384,"Geen 3 krt. ♠, wel 4 krt. ♥."],["3♦",f385,"Geen 3 krt. ♠ en geen 4 krt. ♥: 3♦."]],null],
"2♣":[f394,[["2SA",f395,"15+ pt.: vragen naar verdeling en kracht."],["2♥",f396,"Voorkeur voor ♥, met minstens 3 kaarten."],["2♠",f397,"Voorkeur voor ♠, met minstens 3 kaarten."],["2♦",f398,"Geen voorkeur tussen ♥ en ♠: laat openaar kiezen."],["3♣",f399,"6 krt. ♣ en geen steun: om te spelen."],["3♦",f400,"6 krt. ♦ en geen steun: om te spelen."]],null],
"2♣ > 2SA":[f401,[["3♣",f402,"6-8 pt. met 5/4 hoog."],["3♦",f403,"6-8 pt. met 4/4 hoog."],["3♥",f404,"9-10 pt. met 5 krt. ♠ en 4 krt. ♥."],["3♠",f405,"9-10 pt. met 4 krt. ♠ en 5 krt. ♥."],["3SA",f406,"9-10 pt. met 4/4 hoog."]],null],
"2♦":[f407,[["2♥",f408,"Te weinig voor de manche: vraag met 2♥ welke hoge kleur het is."],["2♥",f409,"Geen steun in ♥ en geen 15+ pt.: gewoon 2♥ als vraag."],["2♠",f410,"Steun in ♥ en 12-14 pt.: heeft partner ♥, dan is de manche kansrijk. Met ♠ mag hij passen."],["2SA",f411,"15+ pt.: vragen naar kleur en kracht."]],null],
"2♦ > 2♥":[f412,[["pas",f413,"♥ is je kleur: passen."],["2♠",f414,"♠ is je kleur: corrigeren."]],null],
"2♦ > 2♠":[f412,[["pas",f414,"♠ is je kleur: passen."],["4♥",f413,f415]],null],
"2♦ > 2SA":[f412,[["3♣",f416,"6 krt. ♥ met 9-10 pt."],["3♦",f417,"6 krt. ♠ met 9-10 pt."],["3♥",f418,"6 krt. ♠ met 11 pt. Je biedt de andere kleur, zodat partner leider wordt."],["3♠",f419,"6 krt. ♥ met 11 pt. Je biedt de andere kleur, zodat partner leider wordt."]],null],
"2♥":[f420,[["2SA",f421,"15+ pt.: vragen naar kracht en verdeling."],["3♣",f422,"6+ krt. ♣ en hooguit 1 krt. ♥: om te spelen."],["3♦",f423,"6+ krt. ♦ en hooguit 1 krt. ♥: om te spelen."],["2♠",f424,"6+ krt. ♠ en hooguit 1 krt. ♥: om te spelen."],["pas",f425,"Hooguit 2 krt. ♥ en geen 15 pt.: geen geschikte verhoging, dus passen."]],null],
"2♥ > 2SA":[f426,[["3♣",f427,"5 krt. ♥, 6-8 pt. en geen 3 krt. ♠."],["3♦",f428,"5 krt. ♥, 6-8 pt. en 3 krt. ♠."],["3♥",f429,"6 krt. ♥ en 6-8 pt."],["3♠",f430,"5 krt. ♥, 9-11 pt. en 3 krt. ♠."],["3SA",f431,"5 krt. ♥, 9-11 pt. en geen 3 krt. ♠."]],null],
"2♠":[f432,[["2SA",f421,"15+ pt.: vragen naar kracht en verdeling."],["3♣",f433,"6+ krt. ♣ en hooguit 1 krt. ♠: om te spelen."],["3♦",f434,"6+ krt. ♦ en hooguit 1 krt. ♠: om te spelen."],["3♥",f435,"6+ krt. ♥ en hooguit 1 krt. ♠: om te spelen."],["pas",f436,"Hooguit 2 krt. ♠ en geen 15 pt.: geen geschikte verhoging, dus passen."]],null],
"2♠ > 2SA":[f437,[["3♣",f438,"5 krt. ♠, 6-8 pt. en geen 3 krt. ♥."],["3♦",f439,"5 krt. ♠, 6-8 pt. en 3 krt. ♥."],["3♠",f440,"6 krt. ♠ en 6-8 pt."],["3♥",f441,"5 krt. ♠, 9-11 pt. en 3 krt. ♥."],["3SA",f442,"5 krt. ♠, 9-11 pt. en geen 3 krt. ♥."]],null],
"1SA > 3♦":[f42,[["3♥",f332,"Verplicht: je biedt de volgende kleur."]],null],
"1SA > 3♦ > 3♥":[f447,[["3SA",f444,"5 krt. ♥ en 4 krt. ♠ met 10+ pt.: 3SA maakt je verdeling bekend."],["4♣",f445,"5 krt. ♥ en 5 krt. ♣: die tweede kleur bied je nu."],["4♦",f446,"5 krt. ♥ en 5 krt. ♦: die tweede kleur bied je nu."]],null],
"1SA > 3♥":[f42,[["3♠",f332,"Verplicht: je biedt de volgende kleur."]],null],
"1SA > 3♥ > 3♠":[f450,[["3SA",f449,"5 krt. ♠ en 4 krt. ♥ met 10+ pt.: 3SA maakt je verdeling bekend."],["4♣",f445,"5 krt. ♠ en 5 krt. ♣: die tweede kleur bied je nu."],["4♦",f446,"5 krt. ♠ en 5 krt. ♦: die tweede kleur bied je nu."],["4♥",f93,"5-5 in ♥ en ♠: na 3♥ en 3♠ bied je 4♥."]],null],
"1SA > 4SA":[f42,[["pas",f63,"14-15 pt. is een minimum: passen."],["6SA",f421,"16-17 pt. is een maximum: 6SA."]],null],
"1♥ > 1♠":[f451,[["2♠",f453,f454],["2♥",f456,"6 krt. ♥, geen steun in ♠ en 11-14 pt.: 2♥."],["3♥",f457,"6 krt. ♥, geen steun in ♠ en 15-17 pt.: 3♥. Partner mag passen."],["2♣",f459,f461],["2♦",f462,f463],["1SA",f464,"12-13 pt., vlak, hooguit 2 krt. ♠ en geen tweede kleur: 1SA."],["3♠",f466,"4 krt. ♠ en 15-17 pt.: steunen met een sprong."],["4♠",f468,"4 krt. ♠ en 18-19 pt.: direct de manche."],["3♣",f470,"5+ krt. ♥ en 4+ krt. ♣ met 18-19 pt.: je tweede kleur met een sprong, mancheforcing."],["3♦",f471,"5+ krt. ♥ en 4+ krt. ♦ met 18-19 pt.: je tweede kleur met een sprong, mancheforcing."],["2♠",f472,f473],["3♠",f474,f475],["4♠",f476,f477]],null],
"1♣ > 1♥":[f482,[["2♥",f485,"4 krt. steun in ♥ en 12-14 pt."],["3♥",f487,"4 krt. steun in ♥ en 15-17 pt."],["4♥",f489,"4 krt. steun in ♥ en 18-19 pt."],["1SA",f491,"Evenwichtig met 12-13 pt. en geen passend ander bod: 1SA."],["2SA",f492,"Evenwichtig met 18-19 pt.: 2SA."],["2♣",f494,"6 krt. ♣ en 11-14 pt."],["3♣",f495,"6 krt. ♣ en 15-17 pt."],["3SA",f496,"6 krt. ♣ en 18-19 pt."],["1♠",f497,"4 krt. ♠ en geen 4 krt. ♥: 1♠."],["2♠",f498,"4 krt. ♠ en 18-19 pt.: sprong naar 2♠."],["2♦",f499,"Langere ♣ dan ♦ en 16-19 pt.: reverse."],["2♥",f501,"3 krt. ♥ met een singleton of renonce en 12-14 pt.: ook dan steun je."],["2♥",f502,f503],["3♥",f504,f505],["4♥",f506,f507]],null],
"1♣ > 1♠":[f482,[["2♠",f510,"4 krt. steun in ♠ en 12-14 pt."],["3♠",f512,"4 krt. steun in ♠ en 15-17 pt."],["4♠",f514,"4 krt. steun in ♠ en 18-19 pt."],["1SA",f516,"Evenwichtig met 12-13 pt. en geen passend ander bod: 1SA."],["2SA",f517,"Evenwichtig met 18-19 pt.: 2SA."],["2♣",f519,"6 krt. ♣ en 11-14 pt."],["3♣",f520,"6 krt. ♣ en 15-17 pt."],["3SA",f521,"6 krt. ♣ en 18-19 pt."],["2♦",f522,"Langere ♣ dan ♦ en 16-19 pt.: reverse."],["2♥",f523,"5 krt. ♣, 4 krt. ♥ en 16-19 pt.: reverse."],["2♠",f525,"3 krt. ♠ met een singleton of renonce en 12-14 pt.: ook dan steun je."],["2♠",f526,f473],["3♠",f527,f475],["4♠",f528,f477]],null],
"1♦ > 1♥":[f530,[["2♥",f485,"4 krt. steun in ♥ en 12-14 pt."],["3♥",f487,"4 krt. steun in ♥ en 15-17 pt."],["4♥",f489,"4 krt. steun in ♥ en 18-19 pt."],["1SA",f491,"Evenwichtig met 12-13 pt. en geen passend ander bod: 1SA."],["2SA",f492,"Evenwichtig met 18-19 pt.: 2SA."],["2♦",f532,"6 krt. ♦ en 11-14 pt."],["3♦",f533,"6 krt. ♦ en 15-17 pt."],["3SA",f534,"6 krt. ♦ en 18-19 pt."],["1♠",f497,"4 krt. ♠ en geen 4 krt. ♥: 1♠."],["2♠",f498,"4 krt. ♠ en 18-19 pt.: sprong naar 2♠."],["2♣",f535,"5 krt. ♦ en 4 krt. ♣: je tweede kleur."],["2♥",f501,"3 krt. ♥ met een singleton of renonce en 12-14 pt.: ook dan steun je."],["2♥",f502,f503],["3♥",f504,f505],["4♥",f506,f507]],null],
"1♦ > 1♠":[f530,[["2♠",f510,"4 krt. steun in ♠ en 12-14 pt."],["3♠",f512,"4 krt. steun in ♠ en 15-17 pt."],["4♠",f514,"4 krt. steun in ♠ en 18-19 pt."],["1SA",f516,"Evenwichtig met 12-13 pt. en geen passend ander bod: 1SA."],["2SA",f517,"Evenwichtig met 18-19 pt.: 2SA."],["2♦",f537,"6 krt. ♦ en 11-14 pt."],["3♦",f538,"6 krt. ♦ en 15-17 pt."],["3SA",f539,"6 krt. ♦ en 18-19 pt."],["2♣",f540,"5 krt. ♦ en 4 krt. ♣: je tweede kleur."],["2♥",f541,"5 krt. ♦, 4 krt. ♥ en 16-19 pt.: reverse."],["2♠",f525,"3 krt. ♠ met een singleton of renonce en 12-14 pt.: ook dan steun je."],["2♠",f526,f473],["3♠",f527,f475],["4♠",f528,f477]],null],
"1♣ > 1♦":[f545,[["1♥",f546,"4 krt. ♥, minstens 5 krt. ♣ en 16-19 pt.: forcing."],["1♠",f547,"4 krt. ♠, minstens 5 krt. ♣ en 16-19 pt.: forcing."],["1SA",f548,f549],["2♣",f550,"5 krt. ♣ met een singleton of renonce en 11-15 pt.: 2♣."],["2♣",f551,"6 krt. ♣ en 11-15 pt.: 2♣."],["3♣",f552,"6 krt. ♣ en 15-17 pt.: 3♣."],["3SA",f553,"6 krt. ♣ en 18-19 pt.: 3SA."]],null],
"1♦ > 2♣":[f555,[["2♦",f556,"6 krt. ♦ en 11-14 pt.: 2♦."],["2♥",f557,"4 krt. ♥, langere ♦ en 16-19 pt.: reverse, rondeforcing."],["2♠",f558,"4 krt. ♠, langere ♦ en 16-19 pt.: reverse, rondeforcing."],["2SA",f559,"Evenwichtig met 12-13 pt.: 2SA. Partner mag passen."],["3♦",f560,"6 krt. ♦ en 15-17 pt.: 3♦, mancheforcing."],["3SA",f561,"6 krt. ♦ en 18-19 pt.: 3SA."],["2♠",f562,"6 krt. ♦, een sterke 3 krt. ♠ en minstens 15 pt.: 2♠, rondeforcing. Heeft partner dekking in ♥, dan kan het nog 3SA worden."]],null],
"2♣ > 2♦":[f401,[["2♥",f563,f564],["2♠",f565,"♠ is je langste hoge kleur."]],null],
"1♣ > 1♥ > 2♥":[f570,[["pas",f571,f572],["3♥",f573,f574],["4♥",f575,f576]],null],
"1♣ > 1♥ > 2♥ > 3♥":[f580,[["pas",f581,f582],["4♥",f575,f583]],null],
"1♣ > 1♠ > 2♠":[f585,[["pas",f571,f572],["3♠",f573,f586],["4♠",f575,f587]],null],
"1♣ > 1♠ > 2♠ > 3♠":[f591,[["pas",f581,f582],["4♠",f575,f592]],null],
"1♦ > 1♥ > 2♥":[f594,[["pas",f571,f572],["3♥",f573,f574],["4♥",f575,f576]],null],
"1♦ > 1♥ > 2♥ > 3♥":[f597,[["pas",f581,f582],["4♥",f575,f583]],null],
"1♦ > 1♠ > 2♠":[f599,[["pas",f571,f572],["3♠",f573,f586],["4♠",f575,f587]],null],
"1♦ > 1♠ > 2♠ > 3♠":[f602,[["pas",f581,f582],["4♠",f575,f592]],null],
"2SA > 3♠ > 4♣ > 4SA":[f99,[["5♣",f604,f605],["5♦",f606,f605],["5♥",f607,f605],["5♠",f608,f605]],null],
"1♥ > 1SA":[f609,[["pas",f610,"Evenwichtig met 12-13 pt.: passen. Partner heeft hooguit 10 pt."],["2♣",f612,"5 krt. ♥ en 4 krt. ♣ met 12-17 pt.: je tweede kleur."],["2♦",f613,"5 krt. ♥ en 4 krt. ♦ met 12-17 pt.: je tweede kleur."],["2♥",f615,"6 krt. ♥ en 11-14 pt.: 2♥."],["3♥",f616,"6 krt. ♥ en 15-17 pt.: 3♥."],["2SA",f617,"Evenwichtig met 18-19 pt.: 2SA."],["3♣",f618,"5 krt. ♥ en 4 krt. ♣ met 18-19 pt.: je tweede kleur met een sprong, mancheforcing."],["3♦",f619,"5 krt. ♥ en 4 krt. ♦ met 18-19 pt.: je tweede kleur met een sprong, mancheforcing."]],null],
"1♠ > 1SA":[f620,[["pas",f610,"Evenwichtig met 12-13 pt.: passen. Partner heeft hooguit 10 pt."],["2♣",f622,"5 krt. ♠ en 4 krt. ♣ met 12-17 pt.: je tweede kleur."],["2♦",f623,"5 krt. ♠ en 4 krt. ♦ met 12-17 pt.: je tweede kleur."],["2♥",f624,"5 krt. ♠ en 4 krt. ♥ met 12-17 pt.: je tweede kleur."],["2♠",f626,"6 krt. ♠ en 11-14 pt.: 2♠."],["3♠",f627,"6 krt. ♠ en 15-17 pt.: 3♠."],["2SA",f617,"Evenwichtig met 18-19 pt.: 2SA."],["3♣",f628,"5 krt. ♠ en 4 krt. ♣ met 18-19 pt.: je tweede kleur met een sprong, mancheforcing."],["3♦",f629,"5 krt. ♠ en 4 krt. ♦ met 18-19 pt.: je tweede kleur met een sprong, mancheforcing."],["3♥",f630,"5 krt. ♠ en 4 krt. ♥ met 18-19 pt.: je tweede kleur met een sprong, mancheforcing."]],null],
"1♣ > 1♥ > 1♠":[f635,[["1SA",f636,f637],["2♠",f639,f640],["3♠",f641,f642],["4♠",f643,f644],["2♥",f645,"5 krt. ♥ en 6-10 pt.: 2♥, om te spelen."],["2♣",f646,"5+ krt. ♥ en 11-12 pt.: inviterend, dus via 2♣."],["2♦",f647,"5+ krt. ♥ en 13+ pt.: mancheforcing, dus 2♦."]],null],
"1♦ > 1♥ > 1♠":[f651,[["1SA",f636,f637],["2♠",f639,f640],["3♠",f641,f642],["4♠",f643,f644],["2♥",f645,"5 krt. ♥ en 6-10 pt.: 2♥, om te spelen."],["2♣",f646,"5+ krt. ♥ en 11-12 pt.: inviterend, dus via 2♣."],["2♦",f647,"5+ krt. ♥ en 13+ pt.: mancheforcing, dus 2♦."]],null],
"1♣ > 2♥":[f652,[["pas",f654,f655],["3♥",f656,f657],["4♥",f658,f659]],null],
"1♣ > 2♥ > 3♥":[f660,[["pas",f661,"6-8 pt. is een minimum: passen."],["4♥",f662,"9-10 pt.: je neemt de uitnodiging aan."]],null],
"1♣ > 2♠":[f663,[["pas",f665,f666],["3♠",f667,f668],["4♠",f669,f670]],null],
"1♣ > 2♠ > 3♠":[f671,[["pas",f661,"6-8 pt. is een minimum: passen."],["4♠",f662,"9-10 pt.: je neemt de uitnodiging aan."]],null],
"1♦ > 2♥":[f672,[["pas",f654,f655],["3♥",f656,f657],["4♥",f658,f659]],null],
"1♦ > 2♥ > 3♥":[f673,[["pas",f661,"6-8 pt. is een minimum: passen."],["4♥",f662,"9-10 pt.: je neemt de uitnodiging aan."]],null],
"1♦ > 2♠":[f674,[["pas",f665,f666],["3♠",f667,f668],["4♠",f669,f670]],null],
"1♦ > 2♠ > 3♠":[f675,[["pas",f661,"6-8 pt. is een minimum: passen."],["4♠",f662,"9-10 pt.: je neemt de uitnodiging aan."]],null],
"1♥ > 1SA > 2♣":[f676,[["pas",f677,"4 krt. ♣ en een minimum: passen."],["2♥",f678,"6-8 pt., 2 krt. ♥ en geen 4 krt. ♣: terug naar de lange kleur van partner."],["2SA",f679,"9-10 pt. en geen 4 krt. ♣: 2SA nodigt uit voor 3SA."]],null],
"1♥ > 1SA > 2♦":[f676,[["pas",f680,"4 krt. ♦ en een minimum: passen."],["2♥",f681,"6-8 pt., 2 krt. ♥ en geen 4 krt. ♦: terug naar de lange kleur van partner."],["2SA",f682,"9-10 pt. en geen 4 krt. ♦: 2SA nodigt uit voor 3SA."]],null],
"1♠ > 1SA > 2♣":[f683,[["pas",f677,"4 krt. ♣ en een minimum: passen."],["2♠",f684,"6-8 pt., 2 krt. ♠ en geen 4 krt. ♣: terug naar de lange kleur van partner."],["2SA",f679,"9-10 pt. en geen 4 krt. ♣: 2SA nodigt uit voor 3SA."]],null],
"1♠ > 1SA > 2♦":[f683,[["pas",f680,"4 krt. ♦ en een minimum: passen."],["2♠",f685,"6-8 pt., 2 krt. ♠ en geen 4 krt. ♦: terug naar de lange kleur van partner."],["2SA",f682,"9-10 pt. en geen 4 krt. ♦: 2SA nodigt uit voor 3SA."]],null],
"1♠ > 1SA > 2♥":[f683,[["pas",f686,"4 krt. ♥ en een minimum: passen."],["2♠",f687,"6-8 pt., 2 krt. ♠ en geen 4 krt. ♥: terug naar de lange kleur van partner."],["2SA",f688,"9-10 pt. en geen 4 krt. ♥: 2SA nodigt uit voor 3SA."]],null],
"1♣ > 1SA > 2SA":[f689,[["pas",f690,"6 pt. tegenover 18-19 is hooguit 25: passen."],["3SA",f691,f692]],null],
"1♦ > 1SA > 2SA":[f693,[["pas",f690,"6 pt. tegenover 18-19 is hooguit 25: passen."],["3SA",f691,f692]],null],
"1♥ > 1SA > 2SA":[f694,[["pas",f690,"6 pt. tegenover 18-19 is hooguit 25: passen."],["3SA",f691,f692]],null],
"1♠ > 1SA > 2SA":[f695,[["pas",f690,"6 pt. tegenover 18-19 is hooguit 25: passen."],["3SA",f691,f692]],null],
"1♣ > 1SA":[f696,[["pas",f610,"Evenwichtig met 12-13 pt.: passen. Partner heeft hooguit 10 pt."],["2♣",f699,"6 krt. ♣ en 11-14 pt.: 2♣."],["3♣",f700,"6 krt. ♣ en 15-17 pt.: 3♣."],["2SA",f617,"Evenwichtig met 18-19 pt.: 2SA."],["2♦",f701,"5+ krt. ♣, 4 krt. ♦ en 16-19 pt.: reverse. Partner moet nog een keer bieden."],["2♥",f702,"5+ krt. ♣, 4 krt. ♥ en 16-19 pt.: reverse. Partner moet nog een keer bieden."],["2♠",f703,"5+ krt. ♣, 4 krt. ♠ en 16-19 pt.: reverse. Partner moet nog een keer bieden."]],null],
"1♣ > 2SA":[f704,[["pas",f705,"12 pt. tegenover 11-12: passen."],["3SA",f706,"Vanaf 13 pt. bied je 3SA."]],null],
"1♣ > 1♥ > 2♣":[f707,[["pas",f708,"6-10 pt.: passen. Voor je eigen kleur heb je een 6 krt. nodig."],["2SA",f709,"11-12 pt.: 2SA nodigt uit voor 3SA."],["3SA",f710,"Vanaf 13 pt. bied je zelf 3SA."]],null],
"1♣ > 1♥ > 2♣ > 2SA":[f711,[["pas",f705,"11-12 pt. is een minimum: passen."],["3SA",f706,"13-14 pt.: je neemt de uitnodiging aan."]],null],
"1♣ > 1♠ > 2♣":[f712,[["pas",f713,"6-10 pt.: passen. Voor je eigen kleur heb je een 6 krt. nodig."],["2SA",f709,"11-12 pt.: 2SA nodigt uit voor 3SA."],["3SA",f710,"Vanaf 13 pt. bied je zelf 3SA."]],null],
"1♣ > 1♠ > 2♣ > 2SA":[f714,[["pas",f705,"11-12 pt. is een minimum: passen."],["3SA",f706,"13-14 pt.: je neemt de uitnodiging aan."]],null],
"1♣ > 1♥ > 1♠ > 1SA":[f715,[["pas",f63,f716],["2SA",f717,"16-17 pt.: 2SA nodigt uit voor 3SA."]],null],
"1♣ > 1♥ > 1♠ > 1SA > 2SA":[f718,[["pas",f661,"6-8 pt.: passen."],["3SA",f662,"9-10 pt.: je neemt de uitnodiging aan."]],null],
"1♦ > 1SA":[f719,[["pas",f610,"Evenwichtig met 12-13 pt.: passen. Partner heeft hooguit 10 pt."],["2♦",f722,"6 krt. ♦ en 11-14 pt.: 2♦."],["3♦",f723,"6 krt. ♦ en 15-17 pt.: 3♦."],["2SA",f617,"Evenwichtig met 18-19 pt.: 2SA."],["2♥",f724,"5+ krt. ♦, 4 krt. ♥ en 16-19 pt.: reverse. Partner moet nog een keer bieden."],["2♠",f725,"5+ krt. ♦, 4 krt. ♠ en 16-19 pt.: reverse. Partner moet nog een keer bieden."]],null],
"1♦ > 2SA":[f726,[["pas",f705,"12 pt. tegenover 11-12: passen."],["3SA",f706,"Vanaf 13 pt. bied je 3SA."]],null],
"1♦ > 1♥ > 2♦":[f727,[["pas",f708,"6-10 pt.: passen. Voor je eigen kleur heb je een 6 krt. nodig."],["2SA",f709,"11-12 pt.: 2SA nodigt uit voor 3SA."],["3SA",f710,"Vanaf 13 pt. bied je zelf 3SA."]],null],
"1♦ > 1♥ > 2♦ > 2SA":[f728,[["pas",f705,"11-12 pt. is een minimum: passen."],["3SA",f706,"13-14 pt.: je neemt de uitnodiging aan."]],null],
"1♦ > 1♠ > 2♦":[f729,[["pas",f713,"6-10 pt.: passen. Voor je eigen kleur heb je een 6 krt. nodig."],["2SA",f709,"11-12 pt.: 2SA nodigt uit voor 3SA."],["3SA",f710,"Vanaf 13 pt. bied je zelf 3SA."]],null],
"1♦ > 1♠ > 2♦ > 2SA":[f730,[["pas",f705,"11-12 pt. is een minimum: passen."],["3SA",f706,"13-14 pt.: je neemt de uitnodiging aan."]],null],
"1♦ > 1♥ > 1♠ > 1SA":[f731,[["pas",f63,f716],["2SA",f717,"16-17 pt.: 2SA nodigt uit voor 3SA."]],null],
"1♦ > 1♥ > 1♠ > 1SA > 2SA":[f732,[["pas",f661,"6-8 pt.: passen."],["3SA",f662,"9-10 pt.: je neemt de uitnodiging aan."]],null],
"2SA > 5SA":[f99,[["pas",f733,"Alleen met 22 pt. ga je naar 6SA: passen."],["6SA",f734,"22 pt. is een maximum: 6SA. Samen heb je minstens 32 pt."]],null],
"1♣ > 1♥ > 1SA > 2♣":[f332,[["2♦",f332,"Verplicht antwoord op 2♣."]],null],
"1♣ > 1♥ > 1SA > 2♦ > 2SA > 3SA":[f332,[["pas",f332,"Partner heeft maar 5 krt. ♥ en jij geen 3 krt. steun: 3SA is de manche."]],null],
"1♣ > 1♠ > 1SA > 2♣":[f332,[["2♦",f332,"Verplicht antwoord op 2♣."]],null],
"1♣ > 1♠ > 1SA > 2♦ > 2SA > 3SA":[f332,[["pas",f332,"Partner heeft maar 5 krt. ♠ en jij geen 3 krt. steun: 3SA is de manche."]],null],
"1♦ > 1♥ > 1SA > 2♣":[f332,[["2♦",f332,"Verplicht antwoord op 2♣."]],null],
"1♦ > 1♥ > 1SA > 2♦ > 2SA > 3SA":[f332,[["pas",f332,"Partner heeft maar 5 krt. ♥ en jij geen 3 krt. steun: 3SA is de manche."]],null],
"1♦ > 1♠ > 1SA > 2♣":[f332,[["2♦",f332,"Verplicht antwoord op 2♣."]],null],
"1♦ > 1♠ > 1SA > 2♦ > 2SA > 3SA":[f332,[["pas",f332,"Partner heeft maar 5 krt. ♠ en jij geen 3 krt. steun: 3SA is de manche."]],null],
"1♣ > 1♥ > 1♠ > 2♣":[f332,[["2♦",f332,"Verplicht antwoord op 2♣."]],null],
"1♣ > 1♥ > 1♠ > 2♦":[f332,[["2♥",f358,"3 krt. ♥: de 5-3 fit is gevonden."],["2SA",f359,"Geen 3 krt. ♥."]],null],
"1♣ > 1♥ > 1♠ > 2♦ > 2SA":[f352,[["3♥",f353,"6+ krt. ♥: nog steeds een mogelijke fit."],["3SA",f354,"Maar 5 krt. ♥ en geen tweede vijfkaart: 3SA."],["3♣",f345,"5-5 in ♥ en ♣."],["3♦",f346,"5-5 in ♥ en ♦."]],null],
"1♣ > 1♥ > 1♠ > 2♣ > 2♦":[f342,[["2♥",f343,"6+ krt. ♥ en 11-12 pt."],["2SA",f344,"Precies 5 krt. ♥ en 11-12 pt."],["3♣",f345,"5-5 in ♥ en ♣ met 11-12 pt.: inviterend."],["3♦",f346,"5-5 in ♥ en ♦ met 11-12 pt.: inviterend."]],null],
"1♣ > 1♥ > 1♠ > 2♦ > 2SA > 3SA":[f332,[["pas",f332,"Partner heeft maar 5 krt. ♥ en jij geen 3 krt. steun: 3SA is de manche."]],null],
"1♦ > 1♥ > 1♠ > 2♣":[f332,[["2♦",f332,"Verplicht antwoord op 2♣."]],null],
"1♦ > 1♥ > 1♠ > 2♦":[f332,[["2♥",f358,"3 krt. ♥: de 5-3 fit is gevonden."],["2SA",f359,"Geen 3 krt. ♥."]],null],
"1♦ > 1♥ > 1♠ > 2♦ > 2SA":[f352,[["3♥",f353,"6+ krt. ♥: nog steeds een mogelijke fit."],["3SA",f354,"Maar 5 krt. ♥ en geen tweede vijfkaart: 3SA."],["3♣",f345,"5-5 in ♥ en ♣."],["3♦",f346,"5-5 in ♥ en ♦."]],null],
"1♦ > 1♥ > 1♠ > 2♣ > 2♦":[f342,[["2♥",f343,"6+ krt. ♥ en 11-12 pt."],["2SA",f344,"Precies 5 krt. ♥ en 11-12 pt."],["3♣",f345,"5-5 in ♥ en ♣ met 11-12 pt.: inviterend."],["3♦",f346,"5-5 in ♥ en ♦ met 11-12 pt.: inviterend."]],null],
"1♦ > 1♥ > 1♠ > 2♦ > 2SA > 3SA":[f332,[["pas",f332,"Partner heeft maar 5 krt. ♥ en jij geen 3 krt. steun: 3SA is de manche."]],null],
"1♥ > 2♥ > 2♠ > 3♥":[f332,[["pas",f332,"Partner neemt je uitnodiging niet aan: passen."]],null],
"1♥ > 2♥ > 2SA > 3♥":[f332,[["pas",f332,"Partner neemt je uitnodiging niet aan: passen."]],null],
"1♥ > 2♥ > 3♣ > 3♥":[f332,[["pas",f332,"Partner neemt je uitnodiging niet aan: passen."]],null],
"1♥ > 2♥ > 3♦ > 3♥":[f332,[["pas",f332,"Partner neemt je uitnodiging niet aan: passen."]],null],
"1SA > 2♣ > 3♣":[f735,[["3SA",f351,"Geen 3 krt. ♥: 3SA."],["4♥",f736,"3+ krt. ♥ mee: de manche in ♥."]],null],
"1SA > 2♣ > 3♥":[f735,[["3SA",f351,"Geen 3 krt. ♥: 3SA."],["4♥",f736,"3+ krt. ♥ mee: de manche in ♥."]],null],
"1♠ > 2♠ > 2SA > 3♠":[f332,[["pas",f332,"Partner neemt je uitnodiging niet aan: passen."]],null],
"1♠ > 2♠ > 3♣ > 3♠":[f332,[["pas",f332,"Partner neemt je uitnodiging niet aan: passen."]],null],
"1♠ > 2♠ > 3♦ > 3♠":[f332,[["pas",f332,"Partner neemt je uitnodiging niet aan: passen."]],null],
"1♠ > 2♠ > 3♥ > 3♠":[f332,[["pas",f332,"Partner neemt je uitnodiging niet aan: passen."]],null],
"1SA > 2♣ > 3♦":[f735,[["3SA",f376,"Geen 3 krt. ♠: 3SA."],["4♠",f737,"3+ krt. ♠ mee: de manche in ♠."]],null],
"1SA > 2♣ > 3♠":[f735,[["3SA",f376,"Geen 3 krt. ♠: 3SA."],["4♠",f737,"3+ krt. ♠ mee: de manche in ♠."]],null],
"1SA > 2♣ > 2♥ > 2♠ > 2SA":[f332,[["pas",f332,"Partner heeft een minimum en geen fit in ♠: 2SA is hoog genoeg."]],null],
"1SA > 2♠ > 3♣":[f332,[["pas",f332,"Zwak met ♣: je bent waar je wilt zijn."]],null],
"1SA > 2SA > 3♦":[f332,[["pas",f332,"Zwak met ♦: je bent waar je wilt zijn."]],null],
"1SA > 3♣ > 3SA":[f332,[["pas",f332,"Partner heeft geen 4 of 5 krt. hoog: 3SA is de manche."]],null],
"1SA > 3♣ > 3♦ > 3♥":[f332,[["4♠",f508,"Partner toont met 3♥ juist 4 krt. ♠, en die heb jij ook: 4♠."],["3SA",f738,"Partner toont met 3♥ juist 4 krt. ♠, en die heb jij niet: 3SA."]],null],
"1SA > 3♣ > 3♦ > 3♥ > 4♠":[f332,[["pas",f332,"De fit is gevonden en de manche bereikt: passen."]],null],
"1SA > 3♣ > 3♦ > 3♥ > 3SA":[f332,[["pas",f332,"Geen fit in een hoge kleur, dus 3SA is de manche."]],null],
"1SA > 3♣ > 3♦ > 3♠":[f332,[["4♥",f483,"Partner toont met 3♠ juist 4 krt. ♥, en die heb jij ook: 4♥."],["3SA",f739,"Partner toont met 3♠ juist 4 krt. ♥, en die heb jij niet: 3SA."]],null],
"1SA > 3♣ > 3♦ > 3♠ > 4♥":[f332,[["pas",f332,"De fit is gevonden en de manche bereikt: passen."]],null],
"1SA > 3♣ > 3♦ > 3♠ > 3SA":[f332,[["pas",f332,"Geen fit in een hoge kleur, dus 3SA is de manche."]],null],
"1SA > 3♣ > 3♦ > 4♦":[f332,[["4♥",f483,"Partner heeft allebei de hoge kleuren en jij 4 krt. ♥: 4♥."],["4♠",f508,"Partner heeft allebei de hoge kleuren en jij 4 krt. ♠: 4♠."]],null],
"1SA > 3♣ > 3♦ > 4♦ > 4♥":[f332,[["pas",f332,"De fit is gevonden en de manche bereikt: passen."]],null],
"1SA > 3♣ > 3♦ > 4♦ > 4♠":[f332,[["pas",f332,"De fit is gevonden en de manche bereikt: passen."]],null],
"2SA > 3♣ > 3SA":[f332,[["pas",f332,"Partner heeft geen 4 of 5 krt. hoog: 3SA is de manche."]],null],
"2SA > 3♣ > 3♦ > 3♥":[f332,[["4♠",f508,"Partner toont met 3♥ juist 4 krt. ♠, en die heb jij ook: 4♠."],["3SA",f738,"Partner toont met 3♥ juist 4 krt. ♠, en die heb jij niet: 3SA."]],null],
"2SA > 3♣ > 3♦ > 3♥ > 4♠":[f332,[["pas",f332,"De fit is gevonden en de manche bereikt: passen."]],null],
"2SA > 3♣ > 3♦ > 3♥ > 3SA":[f332,[["pas",f332,"Geen fit in een hoge kleur, dus 3SA is de manche."]],null],
"2SA > 3♣ > 3♦ > 3♠":[f332,[["4♥",f483,"Partner toont met 3♠ juist 4 krt. ♥, en die heb jij ook: 4♥."],["3SA",f739,"Partner toont met 3♠ juist 4 krt. ♥, en die heb jij niet: 3SA."]],null],
"2SA > 3♣ > 3♦ > 3♠ > 4♥":[f332,[["pas",f332,"De fit is gevonden en de manche bereikt: passen."]],null],
"2SA > 3♣ > 3♦ > 3♠ > 3SA":[f332,[["pas",f332,"Geen fit in een hoge kleur, dus 3SA is de manche."]],null],
"2SA > 3♣ > 3♦ > 4♦":[f332,[["4♥",f483,"Partner heeft allebei de hoge kleuren en jij 4 krt. ♥: 4♥."],["4♠",f508,"Partner heeft allebei de hoge kleuren en jij 4 krt. ♠: 4♠."]],null],
"2SA > 3♣ > 3♦ > 4♦ > 4♥":[f332,[["pas",f332,"De fit is gevonden en de manche bereikt: passen."]],null],
"2SA > 3♣ > 3♦ > 4♦ > 4♠":[f332,[["pas",f332,"De fit is gevonden en de manche bereikt: passen."]],null],
"2SA > 3♥":[f99,[["4♠",f740,"4 krt. ♠ en 22 pt.: sprong."],["3♠",f741,"Gewoon de transfer aannemen."]],null],
"2SA > 3♠":[f332,[["4♣",f332,"Verplicht: met zijn volgende bod vertelt partner welke hand hij heeft."]],null],
"2♣ > 2♥":[f332,[["pas",f401,"Partner heeft voorkeur voor ♥ en jij bent zwak: passen."]],null],
"2♣ > 2♠":[f332,[["pas",f401,"Partner heeft voorkeur voor ♠ en jij bent zwak: passen."]],null],
"2♣ > 2♦ > 2♥":[f332,[["pas",f742,"Partner is zwak en jij hebt niet genoeg voor de manche: passen."]],null],
"2♣ > 2♦ > 2♠":[f332,[["pas",f742,"Partner is zwak en jij hebt niet genoeg voor de manche: passen."]],null],
"2♦ > 2♥ > 2♠":[f332,[["pas",f742,"Partner is zwak met 6 krt. ♠ en jij hebt niet genoeg voor de manche: passen."]],null],
"1♣ > 3SA":[f332,[["pas",f332,"Partners bod is een eindbod: passen."]],null],
"1♦ > 3SA":[f332,[["pas",f332,"Partners bod is een eindbod: passen."]],null],
"1♣ > 2♣ > 3♣":[f332,[["pas",f332,"Partners bod is een eindbod: passen."]],null],
"1♦ > 2♦ > 3♦":[f332,[["pas",f332,"Partners bod is een eindbod: passen."]],null],
"1♣ > 1♥ > 3SA":[f332,[["pas",f332,"Partners bod is een eindbod: passen."]],null],
"1♣ > 1♥ > 1SA > 2♥":[f332,[["pas",f332,"Partners bod is een eindbod: passen."]],null],
"1♣ > 1♥ > 1♠ > 2♥":[f332,[["pas",f332,"Partners bod is een eindbod: passen."]],null],
"1♣ > 1♠ > 3SA":[f332,[["pas",f332,"Partners bod is een eindbod: passen."]],null],
"1♣ > 1♠ > 1SA > 2♠":[f332,[["pas",f332,"Partners bod is een eindbod: passen."]],null],
"1♦ > 1♥ > 3SA":[f332,[["pas",f332,"Partners bod is een eindbod: passen."]],null],
"1♦ > 1♥ > 1SA > 2♥":[f332,[["pas",f332,"Partners bod is een eindbod: passen."]],null],
"1♦ > 1♥ > 1♠ > 2♥":[f332,[["pas",f332,"Partners bod is een eindbod: passen."]],null],
"1♦ > 1♠ > 3SA":[f332,[["pas",f332,"Partners bod is een eindbod: passen."]],null],
"1♦ > 1♠ > 1SA > 2♠":[f332,[["pas",f332,"Partners bod is een eindbod: passen."]],null],
"1♥ > 3SA":[f332,[["pas",f332,"Partners bod is een eindbod: passen."]],null],
"1♥ > 4♥":[f332,[["pas",f332,"Partners bod is een eindbod: passen."]],null],
"1♥ > 2♥ > 3♥":[f332,[["pas",f332,"Partners bod is een eindbod: passen."]],null],
"1♥ > 2♥ > 2SA > 4♥":[f332,[["pas",f332,"Partners bod is een eindbod: passen."]],null],
"1♥ > 2♥ > 2♠ > 4♥":[f332,[["pas",f332,"Partners bod is een eindbod: passen."]],null],
"1♥ > 2♥ > 3♣ > 4♥":[f332,[["pas",f332,"Partners bod is een eindbod: passen."]],null],
"1♥ > 2♥ > 3♦ > 4♥":[f332,[["pas",f332,"Partners bod is een eindbod: passen."]],null],
"1♠ > 3SA":[f332,[["pas",f332,"Partners bod is een eindbod: passen."]],null],
"1♠ > 4♠":[f332,[["pas",f332,"Partners bod is een eindbod: passen."]],null],
"1♠ > 2♠ > 3♠":[f332,[["pas",f332,"Partners bod is een eindbod: passen."]],null],
"1♠ > 2♠ > 2SA > 4♠":[f332,[["pas",f332,"Partners bod is een eindbod: passen."]],null],
"1♠ > 2♠ > 3♣ > 4♠":[f332,[["pas",f332,"Partners bod is een eindbod: passen."]],null],
"1♠ > 2♠ > 3♦ > 4♠":[f332,[["pas",f332,"Partners bod is een eindbod: passen."]],null],
"1♠ > 2♠ > 3♥ > 4♠":[f332,[["pas",f332,"Partners bod is een eindbod: passen."]],null],
"1♠ > 2♥ > 3SA":[f332,[["pas",f332,"Partners bod is een eindbod: passen."]],null],
"1SA > 3SA":[f332,[["pas",f332,"Partners bod is een eindbod: passen."]],null],
"1SA > 2♠ > 2SA > 3♣":[f332,[["pas",f332,"Partners bod is een eindbod: passen."]],null],
"1SA > 2♠ > 2SA > 3SA":[f332,[["pas",f332,"Partners bod is een eindbod: passen."]],null],
"1SA > 2SA > 3♣ > 3♦":[f332,[["pas",f332,"Partners bod is een eindbod: passen."]],null],
"1SA > 2SA > 3♣ > 3SA":[f332,[["pas",f332,"Partners bod is een eindbod: passen."]],null],
"1SA > 2♦ > 2♥ > 4♥":[f332,[["pas",f332,"Partners bod is een eindbod: passen."]],null],
"1SA > 2♥ > 2♠ > 4♠":[f332,[["pas",f332,"Partners bod is een eindbod: passen."]],null],
"2SA > 3SA":[f332,[["pas",f332,"Partners bod is een eindbod: passen."]],null],
"2SA > 3♠ > 4♣ > 4♦":[f332,[["pas",f332,"Partners bod is een eindbod: passen."]],null],
"2SA > 3♣ > 3♦ > 3SA":[f332,[["pas",f332,"Partners bod is een eindbod: passen."]],null],
"2♣ > 3♣":[f332,[["pas",f332,"Partners bod is een eindbod: passen."]],null],
"2♣ > 3♦":[f332,[["pas",f332,"Partners bod is een eindbod: passen."]],null],
"2♣ > 2♦ > 4♥":[f332,[["pas",f332,"Partners bod is een eindbod: passen."]],null],
"2♣ > 2♦ > 4♠":[f332,[["pas",f332,"Partners bod is een eindbod: passen."]],null],
"2♣ > 2♥ > 4♥":[f332,[["pas",f332,"Partners bod is een eindbod: passen."]],null],
"2♣ > 2♥ > 4♠":[f332,[["pas",f332,"Partners bod is een eindbod: passen."]],null],
"2♣ > 2♠ > 4♥":[f332,[["pas",f332,"Partners bod is een eindbod: passen."]],null],
"2♣ > 2♠ > 4♠":[f332,[["pas",f332,"Partners bod is een eindbod: passen."]],null],
"2♥ > 2♠":[f332,[["pas",f332,"Partners bod is een eindbod: passen."]],null],
"2♥ > 3♣":[f332,[["pas",f332,"Partners bod is een eindbod: passen."]],null],
"2♥ > 3♦":[f332,[["pas",f332,"Partners bod is een eindbod: passen."]],null],
"2♥ > 4♥":[f332,[["pas",f332,"Partners bod is een eindbod: passen."]],null],
"2♠ > 3♣":[f332,[["pas",f332,"Partners bod is een eindbod: passen."]],null],
"2♠ > 3♦":[f332,[["pas",f332,"Partners bod is een eindbod: passen."]],null],
"2♠ > 3♥":[f332,[["pas",f332,"Partners bod is een eindbod: passen."]],null],
"2♠ > 4♠":[f332,[["pas",f332,"Partners bod is een eindbod: passen."]],null],
"1♣ > 1♦ > 3SA":[f332,[["pas",f332,"Partners bod is een eindbod: passen."]],null],
"1♦ > 2♣ > 3SA":[f332,[["pas",f332,"Partners bod is een eindbod: passen."]],null],
"1SA > 2♣ > 2♦ > 2SA > 3SA":[f332,[["pas",f332,"Partners bod is een eindbod: passen."]],null],
"1SA > 2♣ > 2♥ > 2SA > 3SA":[f332,[["pas",f332,"Partners bod is een eindbod: passen."]],null],
"1SA > 2♣ > 2♠ > 2SA > 3SA":[f332,[["pas",f332,"Partners bod is een eindbod: passen."]],null],
"1SA > 2♣ > 2♥ > 2♠ > 3SA":[f332,[["pas",f332,"Partners bod is een eindbod: passen."]],null],
"1SA > 2♣ > 2♥ > 2♠ > 4♠":[f332,[["pas",f332,"Partners bod is een eindbod: passen."]],null],
"1SA > 6SA":[f332,[["pas",f332,"Partners bod is een eindbod: passen."]],null],
"1SA > 4SA > 6SA":[f332,[["pas",f332,"Partners bod is een eindbod: passen."]],null],
"1♥ > 1♠ > 4♠":[f332,[["pas",f332,"Partners bod is een eindbod: passen."]],null],
"1♣ > 1♥ > 2♥ > 4♥":[f332,[["pas",f332,"Partners bod is een eindbod: passen."]],null],
"1♣ > 1♥ > 2♥ > 3♥ > 4♥":[f332,[["pas",f332,"Partners bod is een eindbod: passen."]],null],
"1♣ > 1♠ > 2♠ > 4♠":[f332,[["pas",f332,"Partners bod is een eindbod: passen."]],null],
"1♣ > 1♠ > 2♠ > 3♠ > 4♠":[f332,[["pas",f332,"Partners bod is een eindbod: passen."]],null],
"1♦ > 1♥ > 2♥ > 4♥":[f332,[["pas",f332,"Partners bod is een eindbod: passen."]],null],
"1♦ > 1♥ > 2♥ > 3♥ > 4♥":[f332,[["pas",f332,"Partners bod is een eindbod: passen."]],null],
"1♦ > 1♠ > 2♠ > 4♠":[f332,[["pas",f332,"Partners bod is een eindbod: passen."]],null],
"1♦ > 1♠ > 2♠ > 3♠ > 4♠":[f332,[["pas",f332,"Partners bod is een eindbod: passen."]],null],
"1♥ > 2♥ > 4♥":[f332,[["pas",f332,"Partners bod is een eindbod: passen."]],null],
"1♠ > 2♠ > 4♠":[f332,[["pas",f332,"Partners bod is een eindbod: passen."]],null],
"2♦ > 2♠ > 4♥":[f332,[["pas",f332,"Partners bod is een eindbod: passen."]],null],
"1♣ > 2SA > 3SA":[f332,[["pas",f332,"Partners bod is een eindbod: passen."]],null],
"1♣ > 1SA > 2SA > 3SA":[f332,[["pas",f332,"Partners bod is een eindbod: passen."]],null],
"1♦ > 2SA > 3SA":[f332,[["pas",f332,"Partners bod is een eindbod: passen."]],null],
"1♦ > 1SA > 2SA > 3SA":[f332,[["pas",f332,"Partners bod is een eindbod: passen."]],null],
"1♥ > 1SA > 2SA > 3SA":[f332,[["pas",f332,"Partners bod is een eindbod: passen."]],null],
"1♠ > 1SA > 2SA > 3SA":[f332,[["pas",f332,"Partners bod is een eindbod: passen."]],null],
"1♣ > 1♥ > 2♣ > 2♥":[f332,[["pas",f332,"Partners bod is een eindbod: passen."]],null],
"1♣ > 1♥ > 2♣ > 3SA":[f332,[["pas",f332,"Partners bod is een eindbod: passen."]],null],
"1♣ > 1♥ > 2♣ > 2SA > 3SA":[f332,[["pas",f332,"Partners bod is een eindbod: passen."]],null],
"1♣ > 2♥ > 4♥":[f332,[["pas",f332,"Partners bod is een eindbod: passen."]],null],
"1♣ > 2♥ > 3♥ > 4♥":[f332,[["pas",f332,"Partners bod is een eindbod: passen."]],null],
"1♣ > 1♠ > 2♣ > 2♠":[f332,[["pas",f332,"Partners bod is een eindbod: passen."]],null],
"1♣ > 1♠ > 2♣ > 3SA":[f332,[["pas",f332,"Partners bod is een eindbod: passen."]],null],
"1♣ > 1♠ > 2♣ > 2SA > 3SA":[f332,[["pas",f332,"Partners bod is een eindbod: passen."]],null],
"1♣ > 2♠ > 4♠":[f332,[["pas",f332,"Partners bod is een eindbod: passen."]],null],
"1♣ > 2♠ > 3♠ > 4♠":[f332,[["pas",f332,"Partners bod is een eindbod: passen."]],null],
"1♣ > 1♥ > 1♠ > 4♠":[f332,[["pas",f332,"Partners bod is een eindbod: passen."]],null],
"1♣ > 1♥ > 1♠ > 1SA > 2SA > 3SA":[f332,[["pas",f332,"Partners bod is een eindbod: passen."]],null],
"1♦ > 1♥ > 2♦ > 2♥":[f332,[["pas",f332,"Partners bod is een eindbod: passen."]],null],
"1♦ > 1♥ > 2♦ > 3SA":[f332,[["pas",f332,"Partners bod is een eindbod: passen."]],null],
"1♦ > 1♥ > 2♦ > 2SA > 3SA":[f332,[["pas",f332,"Partners bod is een eindbod: passen."]],null],
"1♦ > 2♥ > 4♥":[f332,[["pas",f332,"Partners bod is een eindbod: passen."]],null],
"1♦ > 2♥ > 3♥ > 4♥":[f332,[["pas",f332,"Partners bod is een eindbod: passen."]],null],
"1♦ > 1♠ > 2♦ > 2♠":[f332,[["pas",f332,"Partners bod is een eindbod: passen."]],null],
"1♦ > 1♠ > 2♦ > 3SA":[f332,[["pas",f332,"Partners bod is een eindbod: passen."]],null],
"1♦ > 1♠ > 2♦ > 2SA > 3SA":[f332,[["pas",f332,"Partners bod is een eindbod: passen."]],null],
"1♦ > 2♠ > 4♠":[f332,[["pas",f332,"Partners bod is een eindbod: passen."]],null],
"1♦ > 2♠ > 3♠ > 4♠":[f332,[["pas",f332,"Partners bod is een eindbod: passen."]],null],
"1♦ > 1♥ > 1♠ > 4♠":[f332,[["pas",f332,"Partners bod is een eindbod: passen."]],null],
"1♦ > 1♥ > 1♠ > 1SA > 2SA > 3SA":[f332,[["pas",f332,"Partners bod is een eindbod: passen."]],null],
"1SA > 2♣ > 3♣ > 3♥":[f332,[["pas",f332,"Partners bod is een eindbod: passen."]],null],
"1SA > 2♣ > 3♣ > 3SA":[f332,[["pas",f332,"Partners bod is een eindbod: passen."]],null],
"1SA > 2♣ > 3♣ > 4♥":[f332,[["pas",f332,"Partners bod is een eindbod: passen."]],null],
"1SA > 2♣ > 3♦ > 3♠":[f332,[["pas",f332,"Partners bod is een eindbod: passen."]],null],
"1SA > 2♣ > 3♦ > 3SA":[f332,[["pas",f332,"Partners bod is een eindbod: passen."]],null],
"1SA > 2♣ > 3♦ > 4♠":[f332,[["pas",f332,"Partners bod is een eindbod: passen."]],null],
"1SA > 2♣ > 3♥ > 3SA":[f332,[["pas",f332,"Partners bod is een eindbod: passen."]],null],
"1SA > 2♣ > 3♥ > 4♥":[f332,[["pas",f332,"Partners bod is een eindbod: passen."]],null],
"1SA > 2♣ > 3♠ > 3SA":[f332,[["pas",f332,"Partners bod is een eindbod: passen."]],null],
"1SA > 2♣ > 3♠ > 4♠":[f332,[["pas",f332,"Partners bod is een eindbod: passen."]],null],
"2SA > 3♠ > 4♣ > 4♥ > 5♣":[f332,[["pas",f332,"Partners bod is een eindbod: passen."]],null],
"2SA > 3♠ > 4♣ > 4♥ > 6♣":[f332,[["pas",f332,"Partners bod is een eindbod: passen."]],null],
"(1♣)":[f210,[["dbl",f743,"11-15 pt. en minstens 3 kaarten in elke andere kleur: informatiedoublet."],["dbl",f744,"16+ pt. met een eigen kleur: te sterk voor een volgbod, dus eerst doublet."],["1SA",f745,"Raptor: een 4 krt. in een ongeboden hoge kleur met een langere lage kleur."],["2♣",f746,"4+/4+ in ♥ en ♠ met 6-10 pt.: hun kleur bieden."],["2SA",f747,"5/5 in ♥ en ♠ met 8-11 pt."],["1♦",f748,"5+ krt. ♦ en 11-15 pt.: een gewoon volgbod op 1-niveau."],["1♥",f749,"5+ krt. ♥ en 11-15 pt.: een gewoon volgbod op 1-niveau."],["1♠",f750,"5+ krt. ♠ en 11-15 pt.: een gewoon volgbod op 1-niveau."],["dbl",f751,"16+ pt. en evenwichtig: eerst doublet, daarna SA. 1SA is hier Raptor."]],null],
"(1♦)":[f210,[["dbl",f752,"11-15 pt. en minstens 3 kaarten in elke andere kleur: informatiedoublet."],["dbl",f753,"16+ pt. met een eigen kleur: te sterk voor een volgbod, dus eerst doublet."],["1SA",f754,"Raptor: een 4 krt. in een ongeboden hoge kleur met een langere lage kleur."],["2♦",f746,"4+/4+ in ♥ en ♠ met 6-10 pt.: hun kleur bieden."],["2SA",f747,"5/5 in ♥ en ♠ met 8-11 pt."],["2♣",f755,"5+ krt. ♣ en 8-15 pt.: een volgbod op 2-niveau."],["1♥",f756,"5+ krt. ♥ en 11-15 pt.: een gewoon volgbod op 1-niveau."],["1♠",f757,"5+ krt. ♠ en 11-15 pt.: een gewoon volgbod op 1-niveau."],["dbl",f751,"16+ pt. en evenwichtig: eerst doublet, daarna SA. 1SA is hier Raptor."]],null],
"(1♥)":[f210,[["dbl",f758,"11-15 pt. en minstens 3 kaarten in elke andere kleur: informatiedoublet."],["dbl",f759,"16+ pt. met een eigen kleur: te sterk voor een volgbod, dus eerst doublet."],["1SA",f760,"Raptor: een 4 krt. in een ongeboden hoge kleur met een langere lage kleur."],["2♥",f761,"5+ krt. ♠ en 5+ krt. in een lage kleur met 6-10 pt.: hun kleur bieden."],["2SA",f762,"5/5 in ♣ en ♦ met 8-11 pt."],["2♣",f763,"5+ krt. ♣ en 8-15 pt.: een volgbod op 2-niveau."],["2♦",f764,"5+ krt. ♦ en 8-15 pt.: een volgbod op 2-niveau."],["1♠",f765,"5+ krt. ♠ en 11-15 pt.: een gewoon volgbod op 1-niveau."],["dbl",f751,"16+ pt. en evenwichtig: eerst doublet, daarna SA. 1SA is hier Raptor."]],null],
"(1♠)":[f210,[["dbl",f766,"11-15 pt. en minstens 3 kaarten in elke andere kleur: informatiedoublet."],["dbl",f767,"16+ pt. met een eigen kleur: te sterk voor een volgbod, dus eerst doublet."],["1SA",f768,"Raptor: een 4 krt. in een ongeboden hoge kleur met een langere lage kleur."],["2♠",f769,"5+ krt. ♥ en 5+ krt. in een lage kleur met 8-11 pt.: hun kleur bieden."],["2SA",f762,"5/5 in ♣ en ♦ met 8-11 pt."],["2♣",f770,"5+ krt. ♣ en 8-15 pt.: een volgbod op 2-niveau."],["2♦",f771,"5+ krt. ♦ en 8-15 pt.: een volgbod op 2-niveau."],["2♥",f772,"5+ krt. ♥ en 8-15 pt.: een volgbod op 2-niveau."],["dbl",f751,"16+ pt. en evenwichtig: eerst doublet, daarna SA. 1SA is hier Raptor."]],null],
"(1SA sterk)":[f210,[["2♣",f773,"4+/4+ in ♥ en ♠."],["2♦",f774,"6+ krt. in één hoge kleur."],["2♥",f775,"Muiderberg: precies 5 krt. ♥ met minstens 4 krt. ♣ of ♦."],["2♠",f776,"Muiderberg: precies 5 krt. ♠ met minstens 4 krt. ♣ of ♦."],["2SA",f777,"5/5 in ♣ en ♦."],["dbl",f778,"16-18 pt. met een SA-verdeling."],["pas",f779,"11-15 pt. met een SA-verdeling: passen."]],null],
"(2♦ zwak)":[f210,[["dbl",f780,"13-15 pt., kort in hun kleur en steun voor de rest."],["2SA",f781,"16-18 pt. en evenwichtig."],["3♣",f782,"Goede 6+ krt. ♣ en 12-15 pt."],["4♦",f784,"Wereldconventie: sterke 5-5 in ♥ en ♠."],["2♥",f787,"Goede 5 krt. ♥ en 10-15 pt."],["2♥",f788,"Goede 6 krt. ♥ en 10-11 pt. Vanaf 12 pt. spring je naar 3♥."],["3♥",f789,"Goede 6 krt. ♥ en 12-15 pt.: een sprong naar 3♥."],["2♠",f791,"Goede 5 krt. ♠ en 10-15 pt."],["2♠",f792,"Goede 6 krt. ♠ en 10-11 pt. Vanaf 12 pt. spring je naar 3♠."],["3♠",f793,"Goede 6 krt. ♠ en 12-15 pt.: een sprong naar 3♠."]],null],
"(2♥)":[f210,[["dbl",f794,"13-15 pt., kort in hun kleur en steun voor de rest."],["2SA",f781,"16-18 pt. en evenwichtig."],["3♣",f795,"Goede 6+ krt. ♣ en 12-15 pt."],["3♦",f796,"Goede 6+ krt. ♦ en 12-15 pt."],["4♣",f797,"Wereldconventie: sterke 5-5 in ♣ en ♠."],["4♦",f798,"Wereldconventie: sterke 5-5 in ♦ en ♠."],["4♥",f799,"Wereldconventie: sterke 5-5 in ♣ en ♦."],["2♠",f801,"Goede 5 krt. ♠ en 10-15 pt."],["2♠",f802,"Goede 6 krt. ♠ en 10-11 pt. Vanaf 12 pt. spring je naar 3♠."],["3♠",f803,"Goede 6 krt. ♠ en 12-15 pt.: een sprong naar 3♠."]],null],
"(2♠)":[f210,[["dbl",f804,"13-15 pt., kort in hun kleur en steun voor de rest."],["2SA",f781,"16-18 pt. en evenwichtig."],["3♣",f805,"Goede 6+ krt. ♣ en 12-15 pt."],["3♦",f806,"Goede 6+ krt. ♦ en 12-15 pt."],["3♥",f807,"Goede 6+ krt. ♥ en 12-15 pt."],["4♣",f808,"Wereldconventie: sterke 5-5 in ♣ en ♥."],["4♦",f809,"Wereldconventie: sterke 5-5 in ♦ en ♥."],["4♠",f799,"Wereldconventie: sterke 5-5 in ♣ en ♦."]],null],
"(1♣) > dbl":[f810,[["1♦",f812,"0-7 pt. en ♦ is je langste kleur: je moet bieden, maar zonder sprong."],["1♥",f813,"0-7 pt. en ♥ is je langste kleur: je moet bieden, maar zonder sprong."],["1♠",f814,"0-7 pt. en ♠ is je langste kleur: je moet bieden, maar zonder sprong."]],null],
"(1♣) > dbl > 1♦":[f63,[["pas",f332,"Partner heeft hooguit 7 pt. en jij een gewoon doublet: passen."]],null],
"(1♣) > dbl > 1♥":[f63,[["pas",f332,"Partner heeft hooguit 7 pt. en jij een gewoon doublet: passen."]],null],
"(1♣) > dbl > 1♠":[f63,[["pas",f332,"Partner heeft hooguit 7 pt. en jij een gewoon doublet: passen."]],null],
"(1♦) > dbl":[f815,[["2♣",f817,"0-7 pt. en ♣ is je langste kleur: je moet bieden, maar zonder sprong."],["1♥",f818,"0-7 pt. en ♥ is je langste kleur: je moet bieden, maar zonder sprong."],["1♠",f819,"0-7 pt. en ♠ is je langste kleur: je moet bieden, maar zonder sprong."]],null],
"(1♦) > dbl > 2♣":[f63,[["pas",f332,"Partner heeft hooguit 7 pt. en jij een gewoon doublet: passen."]],null],
"(1♦) > dbl > 1♥":[f63,[["pas",f332,"Partner heeft hooguit 7 pt. en jij een gewoon doublet: passen."]],null],
"(1♦) > dbl > 1♠":[f63,[["pas",f332,"Partner heeft hooguit 7 pt. en jij een gewoon doublet: passen."]],null],
"(1♥) > dbl":[f820,[["2♣",f822,"0-7 pt. en ♣ is je langste kleur: je moet bieden, maar zonder sprong."],["2♦",f823,"0-7 pt. en ♦ is je langste kleur: je moet bieden, maar zonder sprong."],["1♠",f824,"0-7 pt. en ♠ is je langste kleur: je moet bieden, maar zonder sprong."]],null],
"(1♥) > dbl > 2♣":[f63,[["pas",f332,"Partner heeft hooguit 7 pt. en jij een gewoon doublet: passen."]],null],
"(1♥) > dbl > 2♦":[f63,[["pas",f332,"Partner heeft hooguit 7 pt. en jij een gewoon doublet: passen."]],null],
"(1♥) > dbl > 1♠":[f63,[["pas",f332,"Partner heeft hooguit 7 pt. en jij een gewoon doublet: passen."]],null],
"(1♠) > dbl":[f825,[["2♣",f827,"0-7 pt. en ♣ is je langste kleur: je moet bieden, maar zonder sprong."],["2♦",f828,"0-7 pt. en ♦ is je langste kleur: je moet bieden, maar zonder sprong."],["2♥",f829,"0-7 pt. en ♥ is je langste kleur: je moet bieden, maar zonder sprong."]],null],
"(1♠) > dbl > 2♣":[f63,[["pas",f332,"Partner heeft hooguit 7 pt. en jij een gewoon doublet: passen."]],null],
"(1♠) > dbl > 2♦":[f63,[["pas",f332,"Partner heeft hooguit 7 pt. en jij een gewoon doublet: passen."]],null],
"(1♠) > dbl > 2♥":[f63,[["pas",f332,"Partner heeft hooguit 7 pt. en jij een gewoon doublet: passen."]],null],
"(1♣) > 1♦":[f830,[["pas",f831,"0-7 pt.: alle antwoorden op een volgbod beginnen bij 8 pt., dus passen."]],null],
"(1♣) > 1♥":[f830,[["pas",f832,"0-7 pt.: alle antwoorden op een volgbod beginnen bij 8 pt., dus passen."]],null],
"(1♣) > 1♠":[f830,[["pas",f833,"0-7 pt.: alle antwoorden op een volgbod beginnen bij 8 pt., dus passen."]],null],
"(1♦) > 1♥":[f830,[["pas",f832,"0-7 pt.: alle antwoorden op een volgbod beginnen bij 8 pt., dus passen."]],null],
"(1♦) > 1♠":[f830,[["pas",f833,"0-7 pt.: alle antwoorden op een volgbod beginnen bij 8 pt., dus passen."]],null],
"(1♥) > 1♠":[f830,[["pas",f833,"0-7 pt.: alle antwoorden op een volgbod beginnen bij 8 pt., dus passen."]],null],
"(1♣) > 1SA > 2♦":[f332,[["pas",f332,"Partner kiest je bekende kleur om te spelen: passen."]],null],
"(1♣) > 1SA > 2♥":[f332,[["pas",f97,"♥ is je hoge kleur: passen."],["2♠",f48,"♥ is niet je kleur, ♠ wel: verbeteren naar 2♠."]],null],
"(1♣) > 1SA > 2♥ > 2♠":[f332,[["pas",f332,"Partner heeft nu zijn hoge kleur laten zien: passen."]],null],
"(1♣) > 1SA":[f830,[["2♦",f834,"Partner heeft 5+ krt. ♦ en jij steun: de bekende kleur bieden is om te spelen."],["2♥",f835,"Je speelt liever in partners hoge kleur, en die ken je nog niet. 2♥: partner past met ♥ of verbetert naar 2♠."]],null],
"(1♦) > 1SA > 2♣":[f332,[["pas",f332,"Partner kiest je bekende kleur om te spelen: passen."]],null],
"(1♦) > 1SA > 2♥":[f332,[["pas",f97,"♥ is je hoge kleur: passen."],["2♠",f48,"♥ is niet je kleur, ♠ wel: verbeteren naar 2♠."]],null],
"(1♦) > 1SA > 2♥ > 2♠":[f332,[["pas",f332,"Partner heeft nu zijn hoge kleur laten zien: passen."]],null],
"(1♦) > 1SA":[f830,[["2♣",f836,"Partner heeft 5+ krt. ♣ en jij steun: de bekende kleur bieden is om te spelen."],["2♥",f837,"Je speelt liever in partners hoge kleur, en die ken je nog niet. 2♥: partner past met ♥ of verbetert naar 2♠."]],null],
"(1♥) > 1SA > 2♠":[f332,[["pas",f332,"Partner kiest je bekende kleur om te spelen: passen."]],null],
"(1♥) > 1SA > 2♣":[f332,[["pas",f838,"♣ is je lage kleur: passen."],["2♦",f839,"♣ is niet je kleur, ♦ wel: verbeteren naar 2♦."]],null],
"(1♥) > 1SA > 2♣ > 2♦":[f332,[["pas",f332,"Partner heeft nu zijn lage kleur laten zien: passen."]],null],
"(1♥) > 1SA":[f830,[["2♠",f840,"Partner heeft 4 krt. ♠ en jij ook: de bekende kleur bieden is om te spelen."],["2♣",f841,"Geen steun in ♠, wel in allebei de lage kleuren. 2♣: partner past met ♣ of verbetert naar 2♦."]],null],
"(1♠) > 1SA > 2♥":[f332,[["pas",f332,"Partner kiest je bekende kleur om te spelen: passen."]],null],
"(1♠) > 1SA > 2♣":[f332,[["pas",f838,"♣ is je lage kleur: passen."],["2♦",f839,"♣ is niet je kleur, ♦ wel: verbeteren naar 2♦."]],null],
"(1♠) > 1SA > 2♣ > 2♦":[f332,[["pas",f332,"Partner heeft nu zijn lage kleur laten zien: passen."]],null],
"(1♠) > 1SA":[f830,[["2♥",f842,"Partner heeft 4 krt. ♥ en jij ook: de bekende kleur bieden is om te spelen."],["2♣",f843,"Geen steun in ♥, wel in allebei de lage kleuren. 2♣: partner past met ♣ of verbetert naar 2♦."]],null],
"(1SA sterk) > 2♣":[f830,[["2♥",f844,"0-11 pt. en meer ♥ dan ♠: je voorkeur geven."],["2♠",f845,"0-11 pt. en meer ♠ dan ♥: je voorkeur geven."],["2♦",f846,"Even lang in ♥ en ♠: met 2♦ vraag je partner naar zijn langste."],["3♥",f847,"8-11 pt. met steun in ♥: uitnodigen."],["3♠",f848,"8-11 pt. met steun in ♠: uitnodigen."]],null],
"(1SA sterk) > 2♣ > 2♦":[f332,[["2♥",f849,"Partner vraagt naar je langste hoge kleur: ♥."],["2♠",f565,"Partner vraagt naar je langste hoge kleur: ♠."]],null],
"(1SA sterk) > 2♣ > 2♥":[f332,[["pas",f332,"Partner kiest ♥ en nodigt niet uit: passen."]],null],
"(1SA sterk) > 2♣ > 2♦ > 2♥":[f332,[["pas",f332,"De langste hoge kleur is gevonden en jij bent zwak: passen."]],null],
"(1SA sterk) > 2♣ > 2♠":[f332,[["pas",f332,"Partner kiest ♠ en nodigt niet uit: passen."]],null],
"(1SA sterk) > 2♣ > 2♦ > 2♠":[f332,[["pas",f332,"De langste hoge kleur is gevonden en jij bent zwak: passen."]],null],
"(1SA sterk) > 2♦":[f830,[["2♥",f850,f851],["2♠",f852,"Steun in ♥ en 8-11 pt.: heeft partner ♥, dan is er kans op de manche. Met ♠ past hij."],["2SA",f853,"12+ pt.: vragen naar kleur en kracht."]],null],
"(1SA sterk) > 2♦ > 2♥":[f332,[["pas",f854,"♥ is je kleur: passen."],["2♠",f855,"♠ is je kleur: verbeteren naar 2♠."]],null],
"(1SA sterk) > 2♦ > 2♥ > 2♠":[f332,[["pas",f332,"Partner heeft ♠ en jij vroeg niet verder: passen."]],null],
"(1SA sterk) > 2♦ > 2♠":[f332,[["pas",f855,"♠ is je kleur: passen."]],null],
"(1SA sterk) > 2♥":[f830,[["pas",f856,f857],["3♥",f858,"4+ krt. ♥ en 6-9 pt.: verhogen."],["2SA",f859,"10+ pt.: vragen naar de lage kleur."],["3♣",f860,"Kort in ♥ en wel steun in de lage kleuren. 3♣: partner past met ♣ of verbetert naar 3♦."]],null],
"(1SA sterk) > 2♥ > 3♣":[f332,[["pas",f861,"♣ is je lage kleur: passen."],["3♦",f862,"♦ is je lage kleur: verbeteren naar 3♦."]],null],
"(1SA sterk) > 2♥ > 3♣ > 3♦":[f332,[["pas",f332,"Partner heeft nu zijn lage kleur laten zien: passen."]],null],
"(1SA sterk) > 2♠":[f830,[["pas",f863,f864],["3♠",f865,"4+ krt. ♠ en 6-9 pt.: verhogen."],["2SA",f866,"10+ pt.: vragen naar de lage kleur."],["3♣",f867,"Kort in ♠ en wel steun in de lage kleuren. 3♣: partner past met ♣ of verbetert naar 3♦."]],null],
"(1SA sterk) > 2♠ > 3♣":[f332,[["pas",f861,"♣ is je lage kleur: passen."],["3♦",f862,"♦ is je lage kleur: verbeteren naar 3♦."]],null],
"(1SA sterk) > 2♠ > 3♣ > 3♦":[f332,[["pas",f332,"Partner heeft nu zijn lage kleur laten zien: passen."]],null],
"(1SA sterk) > 2SA":[f868,[["3♣",f869,"Meer ♣ dan ♦: voorkeur voor ♣."],["3♦",f870,"Meer ♦ dan ♣: voorkeur voor ♦."]],null],
"(1SA sterk) > 2SA > 3♣":[f332,[["pas",f332,"Partner kiest ♣: passen."]],null],
"(1SA sterk) > 2SA > 3♦":[f332,[["pas",f332,"Partner kiest ♦: passen."]],null],
"(2♦ zwak) > dbl":[f871,[["2♥",f873,"0-7 pt. en ♥ kan nog op 2-niveau."],["2♠",f874,"0-7 pt. en ♠ kan nog op 2-niveau."],["2SA",f875,"0-7 pt. met een kleur die niet meer op 2-niveau kan: via 2SA (Lebensohl)."],["3♣",f876,"8-11 pt. met 4+ krt. ♣: direct op 3-niveau."],["3♥",f877,"8-11 pt. met 4+ krt. ♥: direct op 3-niveau."],["3♠",f878,"8-11 pt. met 4+ krt. ♠: direct op 3-niveau."],["3SA",f879,"12+ pt. mét dekking in hun kleur: direct 3SA."],["2SA",f880,"12+ pt. zónder dekking in hun kleur: eerst 2SA, daarna 3SA."]],null],
"(2♦ zwak) > dbl > 2♥":[f63,[["pas",f332,"Partner heeft hooguit 7 pt. en jij een gewoon doublet: passen."]],null],
"(2♦ zwak) > dbl > 2♠":[f63,[["pas",f332,"Partner heeft hooguit 7 pt. en jij een gewoon doublet: passen."]],null],
"(2♦ zwak) > dbl > 3SA":[f332,[["pas",f332,"Partner kiest de manche: passen."]],null],
"(2♦ zwak) > dbl > 2SA":[f332,[["3♣",f332,"Verplicht: met zijn volgende bod vertelt partner welke hand hij heeft."]],null],
"(2♦ zwak) > dbl > 2SA > 3♣":[f871,[["pas",f882,"0-7 pt. en ♣ is je kleur: passen."],["3SA",f880,"12+ pt. zónder dekking in ♦: via 2SA naar 3SA."]],null],
"(2♦ zwak) > dbl > 2SA > 3♣ > 3SA":[f332,[["pas",f332,"Partner kiest de manche: passen."]],null],
"(2♦ zwak) > 2♥":[f830,[["pas",f76,"0-7 pt.: passen."],["2SA",f883,"11-13 pt., evenwichtig en dekking in ♦: 2SA is een uitnodiging."],["3SA",f884,"14-15 pt., evenwichtig en dekking in ♦: 3SA."]],null],
"(2♦ zwak) > 2♥ > 3SA":[f332,[["pas",f332,"Partner kiest de manche: passen."]],null],
"(2♦ zwak) > 2♠":[f830,[["pas",f76,"0-7 pt.: passen."],["2SA",f885,"11-13 pt., evenwichtig en dekking in ♦: 2SA is een uitnodiging."],["3SA",f886,"14-15 pt., evenwichtig en dekking in ♦: 3SA."]],null],
"(2♦ zwak) > 2♠ > 3SA":[f332,[["pas",f332,"Partner kiest de manche: passen."]],null],
"(2♥) > dbl":[f887,[["2♠",f889,"0-7 pt. en ♠ kan nog op 2-niveau."],["2SA",f890,"0-7 pt. met een kleur die niet meer op 2-niveau kan: via 2SA (Lebensohl)."],["3♣",f891,"8-11 pt. met 4+ krt. ♣: direct op 3-niveau."],["3♦",f892,"8-11 pt. met 4+ krt. ♦: direct op 3-niveau."],["3♠",f893,"8-11 pt. met 4+ krt. ♠: direct op 3-niveau."],["3SA",f894,"12+ pt. mét dekking in hun kleur: direct 3SA."],["2SA",f895,"12+ pt. zónder dekking in hun kleur: eerst 2SA, daarna 3SA."]],null],
"(2♥) > dbl > 2♠":[f63,[["pas",f332,"Partner heeft hooguit 7 pt. en jij een gewoon doublet: passen."]],null],
"(2♥) > dbl > 3SA":[f332,[["pas",f332,"Partner kiest de manche: passen."]],null],
"(2♥) > dbl > 2SA":[f332,[["3♣",f332,"Verplicht: met zijn volgende bod vertelt partner welke hand hij heeft."]],null],
"(2♥) > dbl > 2SA > 3♣":[f887,[["pas",f897,"0-7 pt. en ♣ is je kleur: passen."],["3♦",f898,"0-7 pt. en ♦ is je kleur: die bied je om te spelen."],["3SA",f895,"12+ pt. zónder dekking in ♥: via 2SA naar 3SA."]],null],
"(2♥) > dbl > 2SA > 3♣ > 3♦":[f332,[["pas",f332,"Partner is zwak en kiest zijn kleur om te spelen: passen."]],null],
"(2♥) > dbl > 2SA > 3♣ > 3SA":[f332,[["pas",f332,"Partner kiest de manche: passen."]],null],
"(2♥) > 2♠":[f830,[["pas",f76,"0-7 pt.: passen."],["2SA",f899,"11-13 pt., evenwichtig en dekking in ♥: 2SA is een uitnodiging."],["3SA",f900,"14-15 pt., evenwichtig en dekking in ♥: 3SA."]],null],
"(2♥) > 2♠ > 3SA":[f332,[["pas",f332,"Partner kiest de manche: passen."]],null],
"(2♠) > dbl":[f901,[["2SA",f903,"0-7 pt. met een kleur die niet meer op 2-niveau kan: via 2SA (Lebensohl)."],["3♣",f904,"8-11 pt. met 4+ krt. ♣: direct op 3-niveau."],["3♦",f905,"8-11 pt. met 4+ krt. ♦: direct op 3-niveau."],["3♥",f906,"8-11 pt. met 4+ krt. ♥: direct op 3-niveau."],["3SA",f907,"12+ pt. mét dekking in hun kleur: direct 3SA."],["2SA",f908,"12+ pt. zónder dekking in hun kleur: eerst 2SA, daarna 3SA."]],null],
"(2♠) > dbl > 3SA":[f332,[["pas",f332,"Partner kiest de manche: passen."]],null],
"(2♠) > dbl > 2SA":[f332,[["3♣",f332,"Verplicht: met zijn volgende bod vertelt partner welke hand hij heeft."]],null],
"(2♠) > dbl > 2SA > 3♣":[f901,[["pas",f910,"0-7 pt. en ♣ is je kleur: passen."],["3♦",f911,"0-7 pt. en ♦ is je kleur: die bied je om te spelen."],["3♥",f912,"0-7 pt. en ♥ is je kleur: die bied je om te spelen."],["3SA",f908,"12+ pt. zónder dekking in ♠: via 2SA naar 3SA."]],null],
"(2♠) > dbl > 2SA > 3♣ > 3♦":[f332,[["pas",f332,"Partner is zwak en kiest zijn kleur om te spelen: passen."]],null],
"(2♠) > dbl > 2SA > 3♣ > 3♥":[f332,[["pas",f332,"Partner is zwak en kiest zijn kleur om te spelen: passen."]],null],
"(2♠) > dbl > 2SA > 3♣ > 3SA":[f332,[["pas",f332,"Partner kiest de manche: passen."]],null]};
const merk={"1♣": "k33", "1♦": "53I", "1♥": "wMb", "1♠": "cKw", "1SA": "aW9", "2♣": "KJg", "2♦": "-8O", "2♥": "uQy", "2♠": "84S", "2SA": "PDo", "3♣": "Hs1", "3♦": "bUh", "3♥": "mBd", "3♠": "oEi", "3SA": "beP", "4♣": "nCW", "4♦": "nkg", "4♥": "3yh", "4♠": "e-V", "5♣": "p6P", "5♦": "oCm", "1SA > 2♣": "yyw", "1SA > 2♦": "axr", "1SA > 2♥": "Z6c", "1SA > 2♠": "l8K", "1SA > 2SA": "TD8", "1SA > 3♣": "5QF", "1SA > 3♦": "UGc", "1SA > 3♥": "UfM", "1SA > pas": "0Xj", "1SA > 3SA": "2sQ", "1SA > 4SA": "VAX", "1SA > 6SA": "mN_", "1SA > 2♣ > 3♣": "0hx", "1SA > 2♣ > 3♥": "g7O", "1SA > 2♣ > 3♦": "-4z", "1SA > 2♣ > 3♠": "Xg3", "1SA > 2♣ > 2♥": "Ojr", "1SA > 2♣ > 2♠": "tDd", "1SA > 2♣ > 2♦": "VOl", "1SA > 2♣ > 2♦ > pas": "fHd", "1SA > 2♣ > 2♦ > 2♥": "7q5", "1SA > 2♣ > 2♦ > 2♠": "If7", "1SA > 2♣ > 2♦ > 2SA": "mLX", "1SA > 2♣ > 2♦ > 3♥": "Tmq", "1SA > 2♣ > 2♦ > 3♠": "Lvt", "1SA > 2♣ > 2♥ > pas": "RKU", "1SA > 2♣ > 2♥ > 3♥": "Jwr", "1SA > 2♣ > 2♥ > 2♠": "KTt", "1SA > 2♣ > 2♥ > 2SA": "vHQ", "1SA > 2♣ > 2♠ > pas": "YIM", "1SA > 2♣ > 2♠ > 3♠": "X_t", "1SA > 2♣ > 2♠ > 2SA": "A7o", "1SA > 2♣ > 2♦ > 2SA > pas": "cPj", "1SA > 2♣ > 2♦ > 2SA > 3SA": "0U6", "1SA > 2♣ > 2♥ > 2SA > pas": "cPj", "1SA > 2♣ > 2♥ > 2SA > 3SA": "0U6", "1SA > 2♣ > 2♠ > 2SA > pas": "cPj", "1SA > 2♣ > 2♠ > 2SA > 3SA": "0U6", "1SA > 2♣ > 2♥ > 2♠ > pas": "UYj", "1SA > 2♣ > 2♥ > 2♠ > 4♠": "A1Z", "1SA > 2♣ > 2♥ > 2♠ > 2SA": "hij", "1SA > 2♣ > 2♥ > 2♠ > 3SA": "L1L", "1SA > 2♦ > 3♥": "R2e", "1SA > 2♦ > 2♥": "H9K", "1SA > 2♦ > 2♥ > pas": "7dH", "1SA > 2♦ > 2♥ > 2SA": "V70", "1SA > 2♦ > 2♥ > 3SA": "II0", "1SA > 2♦ > 2♥ > 3♥": "Kgh", "1SA > 2♦ > 2♥ > 4♥": "s2k", "1SA > 2♥ > 3♠": "0p9", "1SA > 2♥ > 2♠": "H9K", "1SA > 2♥ > 2♠ > pas": "Vd5", "1SA > 2♥ > 2♠ > 2SA": "_nn", "1SA > 2♥ > 2♠ > 3SA": "B23", "1SA > 2♥ > 2♠ > 3♠": "fic", "1SA > 2♥ > 2♠ > 4♠": "51D", "1SA > 2♠ > 2SA": "3FJ", "1SA > 2♠ > 3♣": "NeX", "1SA > 2SA > 3♣": "gP8", "1SA > 2SA > 3♦": "3Ng", "1SA > 3♣ > 3♥": "iK3", "1SA > 3♣ > 3♠": "laZ", "1SA > 3♣ > 3♦": "R_Z", "1SA > 3♣ > 3SA": "VOl", "1SA > 3♣ > 3♦ > 3♥": "618", "1SA > 3♣ > 3♦ > 3♠": "yht", "1SA > 3♣ > 3♦ > 4♦": "DJR", "1SA > 3♣ > 3♦ > 3SA": "QwG", "2SA > 3♣ > 3♥": "XXx", "2SA > 3♣ > 3♠": "kyC", "2SA > 3♣ > 3♦": "JJ0", "2SA > 3♣ > 3SA": "QTp", "2SA > 3♣ > 3♦ > 3♥": "1JQ", "2SA > 3♣ > 3♦ > 3♠": "uNa", "2SA > 3♣ > 3♦ > 4♦": "Q3P", "2SA > 3♣ > 3♦ > 3SA": "aP9", "2SA > pas": "J9a", "2SA > 3♣": "GBf", "2SA > 3♦": "4rU", "2SA > 3♥": "sOA", "2SA > 3♠": "GWj", "2SA > 3SA": "V1I", "2SA > 4♣": "GCj", "2SA > 4♦": "HZK", "2SA > 4♥": "mGz", "2SA > 5SA": "JvP", "2SA > 4SA": "qWQ", "2SA > 3♠ > 4♣ > pas": "sY4", "2SA > 3♠ > 4♣ > 4♥": "Sfv", "2SA > 3♠ > 4♣ > 4♦": "rqm", "2SA > 3♦ > 4♥": "kgq", "2SA > 3♦ > 3♥": "fIl", "1♣ > 1♥": "9qG", "1♣ > 1♠": "tJG", "1♣ > 2♥": "FpV", "1♣ > 2♠": "wW2", "1♣ > 1♦": "aLj", "1♣ > 2♦": "WxF", "1♣ > 1SA": "r7O", "1♣ > 2♣": "5dS", "1♣ > 3♣": "K5-", "1♣ > 3SA": "pIH", "1♣ > 2SA": "eBa", "1♣ > pas": "CTT", "1♦ > 1♥": "sbT", "1♦ > 1♠": "EVk", "1♦ > 2♥": "FpV", "1♦ > 2♠": "wW2", "1♦ > 2♣": "Of_", "1♦ > 1SA": "KhS", "1♦ > 2♦": "T8S", "1♦ > 3♦": "Rkf", "1♦ > 2SA": "_hx", "1♦ > 3SA": "pIH", "1♦ > 3♣": "txY", "1♦ > pas": "MYn", "1♣ > 2♣ > 2SA": "nsz", "1♣ > 2♣ > 2♦": "_WR", "1♣ > 2♣ > 2♥": "xRF", "1♣ > 2♣ > 2♠": "iIv", "1♣ > 2♣ > 3♦": "gh2", "1♣ > 2♣ > 3♥": "cEo", "1♣ > 2♣ > 3♠": "YSZ", "1♦ > 2♦ > 2SA": "nsz", "1♦ > 2♦ > 2♥": "LJD", "1♦ > 2♦ > 2♠": "Alq", "1♦ > 2♦ > 3♥": "cEo", "1♦ > 2♦ > 3♠": "YSZ", "1♥ > 2♣": "ksG", "1♥ > 2♦": "ksG", "1♥ > 2SA": "H2h", "1♥ > 3SA": "Jz-", "1♥ > 3♣": "p4o", "1♥ > 3♦": "AQz", "1♥ > 1♠": "KGW", "1♥ > 2♠": "KHk", "1♥ > 1SA": "h_a", "1♥ > 2♥": "0ST", "1♥ > 3♥": "vcy", "1♥ > 4♥": "4Xu", "1♠ > 2♣": "dlX", "1♠ > 2♦": "dlX", "1♠ > 2SA": "H2h", "1♠ > 3SA": "Jz-", "1♠ > 3♣": "p4o", "1♠ > 3♦": "AQz", "1♠ > 1SA": "h_a", "1♠ > 3♥": "E8m", "1♠ > 2♥": "ZQD", "1♠ > 2♠": "xPb", "1♠ > 3♠": "vxe", "1♠ > 4♠": "oEx", "1♥ > 2♥ > pas": "t_d", "1♥ > 2♥ > 3♥": "Pj8", "1♥ > 2♥ > 2SA": "ymc", "1♥ > 2♥ > 3♣": "YwE", "1♥ > 2♥ > 3♦": "eoG", "1♥ > 2♥ > 2♠": "8ty", "1♥ > 2♥ > 4♥": "y4o", "1♥ > 2♥ > 2SA > 3♥": "tlv", "1♥ > 2♥ > 2SA > 4♥": "hMM", "1♥ > 2♥ > 3♣ > 4♥": "fxc", "1♥ > 2♥ > 3♣ > 3♥": "8gw", "1♥ > 2♥ > 3♦ > 4♥": "ynk", "1♥ > 2♥ > 3♦ > 3♥": "9l9", "1♥ > 2♥ > 2♠ > 4♥": "pmf", "1♥ > 2♥ > 2♠ > 3♥": "RNA", "1♠ > 2♠ > pas": "Mm3", "1♠ > 2♠ > 3♠": "Pj8", "1♠ > 2♠ > 2SA": "ymc", "1♠ > 2♠ > 3♣": "YwE", "1♠ > 2♠ > 3♦": "eoG", "1♠ > 2♠ > 3♥": "-Dg", "1♠ > 2♠ > 4♠": "y4o", "1♠ > 2♠ > 2SA > 3♠": "tlv", "1♠ > 2♠ > 2SA > 4♠": "hMM", "1♠ > 2♠ > 3♣ > 4♠": "fxc", "1♠ > 2♠ > 3♣ > 3♠": "8gw", "1♠ > 2♠ > 3♦ > 4♠": "ynk", "1♠ > 2♠ > 3♦ > 3♠": "9l9", "1♠ > 2♠ > 3♥ > 4♠": "EqP", "1♠ > 2♠ > 3♥ > 3♠": "c1H", "1♣ > 1♥ > 1SA > 2♥": "j-N", "1♣ > 1♥ > 1SA > 2♣": "TPz", "1♣ > 1♥ > 1SA > 2♦": "xkY", "1♣ > 1♥ > 1SA > pas": "nGu", "1♣ > 1♥ > 1SA > 2♣ > 2♦ > 2♥": "kR3", "1♣ > 1♥ > 1SA > 2♣ > 2♦ > 2SA": "pkE", "1♣ > 1♥ > 1SA > 2♣ > 2♦ > 3♣": "Uhw", "1♣ > 1♥ > 1SA > 2♣ > 2♦ > 3♦": "Rqe", "1♣ > 1♥ > 1SA > 2♦ > 2♥": "keR", "1♣ > 1♥ > 1SA > 2♦ > 2SA": "OuR", "1♣ > 1♥ > 1SA > 2♦ > 2SA > 3♥": "tof", "1♣ > 1♥ > 1SA > 2♦ > 2SA > 3SA": "xyc", "1♣ > 1♥ > 1SA > 2♦ > 2SA > 3♣": "_lS", "1♣ > 1♥ > 1SA > 2♦ > 2SA > 3♦": "tKG", "1♣ > 1♥ > 2SA > 3♣ > 3♥": "bDi", "1♣ > 1♥ > 2SA > 3♣ > 3♦": "dU-", "1♣ > 1♠ > 1SA > 2♠": "jeI", "1♣ > 1♠ > 1SA > 2♣": "539", "1♣ > 1♠ > 1SA > 2♦": "MbW", "1♣ > 1♠ > 1SA > pas": "mCX", "1♣ > 1♠ > 1SA > 2♣ > 2♦ > 2♠": "crj", "1♣ > 1♠ > 1SA > 2♣ > 2♦ > 2SA": "ZD7", "1♣ > 1♠ > 1SA > 2♣ > 2♦ > 3♣": "ZN-", "1♣ > 1♠ > 1SA > 2♣ > 2♦ > 3♦": "VEv", "1♣ > 1♠ > 1SA > 2♦ > 2♠": "0KR", "1♣ > 1♠ > 1SA > 2♦ > 2SA": "sgS", "1♣ > 1♠ > 1SA > 2♦ > 2SA > 3♠": "u9T", "1♣ > 1♠ > 1SA > 2♦ > 2SA > 3SA": "tRd", "1♣ > 1♠ > 1SA > 2♦ > 2SA > 3♣": "Ric", "1♣ > 1♠ > 1SA > 2♦ > 2SA > 3♦": "C_d", "1♣ > 1♠ > 2SA > 3♣ > 3♠": "yjc", "1♣ > 1♠ > 2SA > 3♣ > 3♥": "f1h", "1♣ > 1♠ > 2SA > 3♣ > 3♦": "OqG", "1♦ > 1♥ > 1SA > 2♥": "j-N", "1♦ > 1♥ > 1SA > 2♣": "TPz", "1♦ > 1♥ > 1SA > 2♦": "xkY", "1♦ > 1♥ > 1SA > pas": "nGu", "1♦ > 1♥ > 1SA > 2♣ > 2♦ > 2♥": "kR3", "1♦ > 1♥ > 1SA > 2♣ > 2♦ > 2SA": "pkE", "1♦ > 1♥ > 1SA > 2♣ > 2♦ > 3♣": "Uhw", "1♦ > 1♥ > 1SA > 2♣ > 2♦ > 3♦": "Rqe", "1♦ > 1♥ > 1SA > 2♦ > 2♥": "keR", "1♦ > 1♥ > 1SA > 2♦ > 2SA": "OuR", "1♦ > 1♥ > 1SA > 2♦ > 2SA > 3♥": "tof", "1♦ > 1♥ > 1SA > 2♦ > 2SA > 3SA": "xyc", "1♦ > 1♥ > 1SA > 2♦ > 2SA > 3♣": "_lS", "1♦ > 1♥ > 1SA > 2♦ > 2SA > 3♦": "tKG", "1♦ > 1♥ > 2SA > 3♣ > 3♥": "bDi", "1♦ > 1♥ > 2SA > 3♣ > 3♦": "dU-", "1♦ > 1♠ > 1SA > 2♠": "jeI", "1♦ > 1♠ > 1SA > 2♣": "539", "1♦ > 1♠ > 1SA > 2♦": "MbW", "1♦ > 1♠ > 1SA > pas": "mCX", "1♦ > 1♠ > 1SA > 2♣ > 2♦ > 2♠": "crj", "1♦ > 1♠ > 1SA > 2♣ > 2♦ > 2SA": "ZD7", "1♦ > 1♠ > 1SA > 2♣ > 2♦ > 3♣": "ZN-", "1♦ > 1♠ > 1SA > 2♣ > 2♦ > 3♦": "VEv", "1♦ > 1♠ > 1SA > 2♦ > 2♠": "0KR", "1♦ > 1♠ > 1SA > 2♦ > 2SA": "sgS", "1♦ > 1♠ > 1SA > 2♦ > 2SA > 3♠": "u9T", "1♦ > 1♠ > 1SA > 2♦ > 2SA > 3SA": "tRd", "1♦ > 1♠ > 1SA > 2♦ > 2SA > 3♣": "Ric", "1♦ > 1♠ > 1SA > 2♦ > 2SA > 3♦": "C_d", "1♦ > 1♠ > 2SA > 3♣ > 3♠": "yjc", "1♦ > 1♠ > 2SA > 3♣ > 3♥": "f1h", "1♦ > 1♠ > 2SA > 3♣ > 3♦": "OqG", "2♣ > 2SA": "766", "2♣ > 2♥": "8zu", "2♣ > 2♠": "np9", "2♣ > 2♦": "2sm", "2♣ > 3♣": "xYp", "2♣ > 3♦": "0A3", "2♣ > 2SA > 3♣": "SHz", "2♣ > 2SA > 3♦": "e8X", "2♣ > 2SA > 3♥": "Q1R", "2♣ > 2SA > 3♠": "t7S", "2♣ > 2SA > 3SA": "yl-", "2♦ > 2♥": "npw", "2♦ > 2♠": "z-S", "2♦ > 2SA": "xwp", "2♦ > 2♥ > pas": "_AV", "2♦ > 2♥ > 2♠": "vll", "2♦ > 2♠ > pas": "vll", "2♦ > 2♠ > 4♥": "Xy8", "2♦ > 2SA > 3♣": "tOR", "2♦ > 2SA > 3♦": "To5", "2♦ > 2SA > 3♥": "HUG", "2♦ > 2SA > 3♠": "cb0", "2♥ > 2SA": "iJZ", "2♥ > 3♣": "5C4", "2♥ > 3♦": "RDB", "2♥ > 2♠": "FTx", "2♥ > pas": "Gm5", "2♥ > 2SA > 3♣": "-HK", "2♥ > 2SA > 3♦": "Hpm", "2♥ > 2SA > 3♥": "7Ln", "2♥ > 2SA > 3♠": "9Fm", "2♥ > 2SA > 3SA": "5b-", "2♠ > 2SA": "2AY", "2♠ > 3♣": "X4Q", "2♠ > 3♦": "auN", "2♠ > 3♥": "cnZ", "2♠ > pas": "0Xj", "2♠ > 2SA > 3♣": "gI5", "2♠ > 2SA > 3♦": "k-S", "2♠ > 2SA > 3♠": "nIZ", "2♠ > 2SA > 3♥": "DFi", "2♠ > 2SA > 3SA": "u0k", "1SA > 3♦ > 3♥": "w6h", "1SA > 3♦ > 3♥ > 3SA": "Xg5", "1SA > 3♦ > 3♥ > 4♣": "FVi", "1SA > 3♦ > 3♥ > 4♦": "FjY", "1SA > 3♥ > 3♠": "w6h", "1SA > 3♥ > 3♠ > 3SA": "l_t", "1SA > 3♥ > 3♠ > 4♣": "9ll", "1SA > 3♥ > 3♠ > 4♦": "Zrl", "1SA > 3♥ > 3♠ > 4♥": "CUE", "1SA > 4SA > pas": "w84", "1SA > 4SA > 6SA": "zgf", "1♥ > 1♠ > 2♠": "DkU", "1♥ > 1♠ > 2♥": "JFH", "1♥ > 1♠ > 3♥": "yjy", "1♥ > 1♠ > 2♣": "y7J", "1♥ > 1♠ > 2♦": "y7J", "1♥ > 1♠ > 1SA": "pvI", "1♥ > 1♠ > 3♠": "Sna", "1♥ > 1♠ > 4♠": "BVo", "1♥ > 1♠ > 3♣": "xNA", "1♥ > 1♠ > 3♦": "xNA", "1♣ > 1♥ > 2♥": "mis", "1♣ > 1♥ > 3♥": "30h", "1♣ > 1♥ > 4♥": "Jh6", "1♣ > 1♥ > 1SA": "PiI", "1♣ > 1♥ > 2SA": "CRb", "1♣ > 1♥ > 2♣": "SqQ", "1♣ > 1♥ > 3♣": "vDs", "1♣ > 1♥ > 3SA": "C3e", "1♣ > 1♥ > 1♠": "v8V", "1♣ > 1♥ > 2♠": "EeL", "1♣ > 1♥ > 2♦": "66J", "1♣ > 1♠ > 2♠": "BJc", "1♣ > 1♠ > 3♠": "Sna", "1♣ > 1♠ > 4♠": "BVo", "1♣ > 1♠ > 1SA": "PiI", "1♣ > 1♠ > 2SA": "CRb", "1♣ > 1♠ > 2♣": "SqQ", "1♣ > 1♠ > 3♣": "vDs", "1♣ > 1♠ > 3SA": "C3e", "1♣ > 1♠ > 2♦": "66J", "1♣ > 1♠ > 2♥": "66J", "1♦ > 1♥ > 2♥": "mis", "1♦ > 1♥ > 3♥": "30h", "1♦ > 1♥ > 4♥": "Jh6", "1♦ > 1♥ > 1SA": "PiI", "1♦ > 1♥ > 2SA": "CRb", "1♦ > 1♥ > 2♦": "oSM", "1♦ > 1♥ > 3♦": "7mK", "1♦ > 1♥ > 3SA": "lSI", "1♦ > 1♥ > 1♠": "v8V", "1♦ > 1♥ > 2♠": "EeL", "1♦ > 1♥ > 2♣": "zIJ", "1♦ > 1♠ > 2♠": "BJc", "1♦ > 1♠ > 3♠": "Sna", "1♦ > 1♠ > 4♠": "BVo", "1♦ > 1♠ > 1SA": "PiI", "1♦ > 1♠ > 2SA": "CRb", "1♦ > 1♠ > 2♦": "oSM", "1♦ > 1♠ > 3♦": "7mK", "1♦ > 1♠ > 3SA": "lSI", "1♦ > 1♠ > 2♣": "zIJ", "1♦ > 1♠ > 2♥": "66J", "1♣ > 1♦ > 1♥": "qSa", "1♣ > 1♦ > 1♠": "Zv8", "1♣ > 1♦ > 1SA": "1cK", "1♣ > 1♦ > 2♣": "wRv", "1♣ > 1♦ > 3♣": "vDs", "1♣ > 1♦ > 3SA": "C3e", "1♦ > 2♣ > 2♦": "oSM", "1♦ > 2♣ > 2♥": "66J", "1♦ > 2♣ > 2♠": "h0E", "1♦ > 2♣ > 2SA": "RJu", "1♦ > 2♣ > 3♦": "7mK", "1♦ > 2♣ > 3SA": "lSI", "2♣ > 2♦ > 2♥": "1GS", "2♣ > 2♦ > 2♠": "wJ2", "1♣ > 1♥ > 2♥ > pas": "Ayl", "1♣ > 1♥ > 2♥ > 3♥": "N1s", "1♣ > 1♥ > 2♥ > 4♥": "jQm", "1♣ > 1♥ > 2♥ > 3♥ > pas": "jD_", "1♣ > 1♥ > 2♥ > 3♥ > 4♥": "ASy", "1♣ > 1♠ > 2♠ > pas": "Ayl", "1♣ > 1♠ > 2♠ > 3♠": "N1s", "1♣ > 1♠ > 2♠ > 4♠": "jQm", "1♣ > 1♠ > 2♠ > 3♠ > pas": "jD_", "1♣ > 1♠ > 2♠ > 3♠ > 4♠": "ASy", "1♦ > 1♥ > 2♥ > pas": "Ayl", "1♦ > 1♥ > 2♥ > 3♥": "N1s", "1♦ > 1♥ > 2♥ > 4♥": "jQm", "1♦ > 1♥ > 2♥ > 3♥ > pas": "jD_", "1♦ > 1♥ > 2♥ > 3♥ > 4♥": "ASy", "1♦ > 1♠ > 2♠ > pas": "Ayl", "1♦ > 1♠ > 2♠ > 3♠": "N1s", "1♦ > 1♠ > 2♠ > 4♠": "jQm", "1♦ > 1♠ > 2♠ > 3♠ > pas": "jD_", "1♦ > 1♠ > 2♠ > 3♠ > 4♠": "ASy", "2SA > 3♠ > 4♣ > 4SA > 5♣": "fod", "2SA > 3♠ > 4♣ > 4SA > 5♦": "Utw", "2SA > 3♠ > 4♣ > 4SA > 5♥": "Ufi", "2SA > 3♠ > 4♣ > 4SA > 5♠": "lK8", "1♥ > 1SA > pas": "Vp-", "1♥ > 1SA > 2♣": "AL1", "1♥ > 1SA > 2♦": "pz6", "1♥ > 1SA > 2♥": "BOo", "1♥ > 1SA > 3♥": "UAd", "1♥ > 1SA > 2SA": "luC", "1♥ > 1SA > 3♣": "pio", "1♥ > 1SA > 3♦": "bZf", "1♠ > 1SA > pas": "Vp-", "1♠ > 1SA > 2♣": "m04", "1♠ > 1SA > 2♦": "7XC", "1♠ > 1SA > 2♥": "VI1", "1♠ > 1SA > 2♠": "kNN", "1♠ > 1SA > 3♠": "iwr", "1♠ > 1SA > 2SA": "luC", "1♠ > 1SA > 3♣": "vXG", "1♠ > 1SA > 3♦": "lK-", "1♠ > 1SA > 3♥": "fzE", "1♣ > 1♥ > 1♠ > 1SA": "YnG", "1♣ > 1♥ > 1♠ > 2♠": "31Q", "1♣ > 1♥ > 1♠ > 3♠": "DxL", "1♣ > 1♥ > 1♠ > 4♠": "-Be", "1♣ > 1♥ > 1♠ > 2♥": "j-N", "1♣ > 1♥ > 1♠ > 2♣": "TPz", "1♣ > 1♥ > 1♠ > 2♦": "xkY", "1♦ > 1♥ > 1♠ > 1SA": "YnG", "1♦ > 1♥ > 1♠ > 2♠": "31Q", "1♦ > 1♥ > 1♠ > 3♠": "DxL", "1♦ > 1♥ > 1♠ > 4♠": "-Be", "1♦ > 1♥ > 1♠ > 2♥": "j-N", "1♦ > 1♥ > 1♠ > 2♣": "TPz", "1♦ > 1♥ > 1♠ > 2♦": "xkY", "1♣ > 2♥ > pas": "gCY", "1♣ > 2♥ > 3♥": "S0x", "1♣ > 2♥ > 4♥": "RDq", "1♣ > 2♥ > 3♥ > pas": "y2l", "1♣ > 2♥ > 3♥ > 4♥": "mIM", "1♣ > 2♠ > pas": "PJP", "1♣ > 2♠ > 3♠": "S0x", "1♣ > 2♠ > 4♠": "RDq", "1♣ > 2♠ > 3♠ > pas": "y2l", "1♣ > 2♠ > 3♠ > 4♠": "mIM", "1♦ > 2♥ > pas": "gCY", "1♦ > 2♥ > 3♥": "S0x", "1♦ > 2♥ > 4♥": "RDq", "1♦ > 2♥ > 3♥ > pas": "y2l", "1♦ > 2♥ > 3♥ > 4♥": "mIM", "1♦ > 2♠ > pas": "PJP", "1♦ > 2♠ > 3♠": "S0x", "1♦ > 2♠ > 4♠": "RDq", "1♦ > 2♠ > 3♠ > pas": "y2l", "1♦ > 2♠ > 3♠ > 4♠": "mIM", "1♥ > 1SA > 2♣ > pas": "NdF", "1♥ > 1SA > 2♣ > 2♥": "-jC", "1♥ > 1SA > 2♣ > 2SA": "7QC", "1♥ > 1SA > 2♦ > pas": "xO-", "1♥ > 1SA > 2♦ > 2♥": "xSK", "1♥ > 1SA > 2♦ > 2SA": "1r1", "1♠ > 1SA > 2♣ > pas": "NdF", "1♠ > 1SA > 2♣ > 2♠": "H1p", "1♠ > 1SA > 2♣ > 2SA": "7QC", "1♠ > 1SA > 2♦ > pas": "xO-", "1♠ > 1SA > 2♦ > 2♠": "WCM", "1♠ > 1SA > 2♦ > 2SA": "1r1", "1♠ > 1SA > 2♥ > pas": "a0f", "1♠ > 1SA > 2♥ > 2♠": "CdU", "1♠ > 1SA > 2♥ > 2SA": "UWB", "1♣ > 1SA > 2SA > pas": "3b3", "1♣ > 1SA > 2SA > 3SA": "yLb", "1♦ > 1SA > 2SA > pas": "3b3", "1♦ > 1SA > 2SA > 3SA": "yLb", "1♥ > 1SA > 2SA > pas": "3b3", "1♥ > 1SA > 2SA > 3SA": "yLb", "1♠ > 1SA > 2SA > pas": "3b3", "1♠ > 1SA > 2SA > 3SA": "yLb", "1♣ > 1SA > pas": "Vp-", "1♣ > 1SA > 2♣": "zl3", "1♣ > 1SA > 3♣": "TKb", "1♣ > 1SA > 2SA": "luC", "1♣ > 1SA > 2♦": "CnX", "1♣ > 1SA > 2♥": "EH5", "1♣ > 1SA > 2♠": "4DF", "1♣ > 2SA > pas": "3I-", "1♣ > 2SA > 3SA": "tcT", "1♣ > 1♥ > 2♣ > pas": "xKX", "1♣ > 1♥ > 2♣ > 2SA": "2JF", "1♣ > 1♥ > 2♣ > 3SA": "z4i", "1♣ > 1♥ > 2♣ > 2SA > pas": "jgh", "1♣ > 1♥ > 2♣ > 2SA > 3SA": "Inm", "1♣ > 1♠ > 2♣ > pas": "4ZP", "1♣ > 1♠ > 2♣ > 2SA": "2JF", "1♣ > 1♠ > 2♣ > 3SA": "z4i", "1♣ > 1♠ > 2♣ > 2SA > pas": "jgh", "1♣ > 1♠ > 2♣ > 2SA > 3SA": "Inm", "1♣ > 1♥ > 1♠ > 1SA > pas": "PVj", "1♣ > 1♥ > 1♠ > 1SA > 2SA": "z8_", "1♣ > 1♥ > 1♠ > 1SA > 2SA > pas": "y2l", "1♣ > 1♥ > 1♠ > 1SA > 2SA > 3SA": "mIM", "1♦ > 1SA > pas": "Vp-", "1♦ > 1SA > 2♦": "D4R", "1♦ > 1SA > 3♦": "pd1", "1♦ > 1SA > 2SA": "luC", "1♦ > 1SA > 2♥": "2AD", "1♦ > 1SA > 2♠": "yjh", "1♦ > 2SA > pas": "3I-", "1♦ > 2SA > 3SA": "tcT", "1♦ > 1♥ > 2♦ > pas": "xKX", "1♦ > 1♥ > 2♦ > 2SA": "2JF", "1♦ > 1♥ > 2♦ > 3SA": "z4i", "1♦ > 1♥ > 2♦ > 2SA > pas": "jgh", "1♦ > 1♥ > 2♦ > 2SA > 3SA": "Inm", "1♦ > 1♠ > 2♦ > pas": "4ZP", "1♦ > 1♠ > 2♦ > 2SA": "2JF", "1♦ > 1♠ > 2♦ > 3SA": "z4i", "1♦ > 1♠ > 2♦ > 2SA > pas": "jgh", "1♦ > 1♠ > 2♦ > 2SA > 3SA": "Inm", "1♦ > 1♥ > 1♠ > 1SA > pas": "gJQ", "1♦ > 1♥ > 1♠ > 1SA > 2SA": "z8_", "1♦ > 1♥ > 1♠ > 1SA > 2SA > pas": "y2l", "1♦ > 1♥ > 1♠ > 1SA > 2SA > 3SA": "mIM", "2SA > 5SA > pas": "Ie1", "2SA > 5SA > 6SA": "At9", "1♣ > 1♥ > 1SA > 2♣ > 2♦": "hZE", "1♣ > 1♠ > 1SA > 2♣ > 2♦": "hZE", "1♦ > 1♥ > 1SA > 2♣ > 2♦": "hZE", "1♦ > 1♠ > 1SA > 2♣ > 2♦": "hZE", "1♣ > 1♥ > 1♠ > 2♣ > 2♦": "hZE", "1♣ > 1♥ > 1♠ > 2♦ > 2♥": "keR", "1♣ > 1♥ > 1♠ > 2♦ > 2SA": "OuR", "1♣ > 1♥ > 1♠ > 2♦ > 2SA > 3♥": "tof", "1♣ > 1♥ > 1♠ > 2♦ > 2SA > 3SA": "xyc", "1♣ > 1♥ > 1♠ > 2♦ > 2SA > 3♣": "_lS", "1♣ > 1♥ > 1♠ > 2♦ > 2SA > 3♦": "tKG", "1♣ > 1♥ > 1♠ > 2♣ > 2♦ > 2♥": "kR3", "1♣ > 1♥ > 1♠ > 2♣ > 2♦ > 2SA": "pkE", "1♣ > 1♥ > 1♠ > 2♣ > 2♦ > 3♣": "Uhw", "1♣ > 1♥ > 1♠ > 2♣ > 2♦ > 3♦": "Rqe", "1♦ > 1♥ > 1♠ > 2♣ > 2♦": "hZE", "1♦ > 1♥ > 1♠ > 2♦ > 2♥": "keR", "1♦ > 1♥ > 1♠ > 2♦ > 2SA": "OuR", "1♦ > 1♥ > 1♠ > 2♦ > 2SA > 3♥": "tof", "1♦ > 1♥ > 1♠ > 2♦ > 2SA > 3SA": "xyc", "1♦ > 1♥ > 1♠ > 2♦ > 2SA > 3♣": "_lS", "1♦ > 1♥ > 1♠ > 2♦ > 2SA > 3♦": "tKG", "1♦ > 1♥ > 1♠ > 2♣ > 2♦ > 2♥": "kR3", "1♦ > 1♥ > 1♠ > 2♣ > 2♦ > 2SA": "pkE", "1♦ > 1♥ > 1♠ > 2♣ > 2♦ > 3♣": "Uhw", "1♦ > 1♥ > 1♠ > 2♣ > 2♦ > 3♦": "Rqe", "1SA > 2♣ > 3♣ > 3SA": "Emd", "1SA > 2♣ > 3♣ > 4♥": "Zlk", "1SA > 2♣ > 3♥ > 3SA": "Emd", "1SA > 2♣ > 3♥ > 4♥": "Zlk", "1SA > 2♣ > 3♦ > 3SA": "U6q", "1SA > 2♣ > 3♦ > 4♠": "GAx", "1SA > 2♣ > 3♠ > 3SA": "U6q", "1SA > 2♣ > 3♠ > 4♠": "GAx", "2SA > 3♥ > 4♠": "yh-", "2SA > 3♥ > 3♠": "fIl", "2SA > 3♠ > 4♣": "I3l", "2♣ > 2♥ > pas": "Ny3", "2♣ > 2♠ > pas": "Ny3", "(1♣) > dbl": "Lui", "(1♣) > 1SA": "uY6", "(1♣) > 2♣": "yJc", "(1♣) > 2SA": "Q7J", "(1♣) > 1♦": "l8h", "(1♣) > 1♥": "3an", "(1♣) > 1♠": "_sH", "(1♦) > dbl": "Lui", "(1♦) > 1SA": "_Yb", "(1♦) > 2♦": "yJc", "(1♦) > 2SA": "Q7J", "(1♦) > 2♣": "qsg", "(1♦) > 1♥": "3an", "(1♦) > 1♠": "_sH", "(1♥) > dbl": "Lui", "(1♥) > 1SA": "9pt", "(1♥) > 2♥": "y5y", "(1♥) > 2SA": "lBY", "(1♥) > 2♣": "qsg", "(1♥) > 2♦": "u1W", "(1♥) > 1♠": "_sH", "(1♠) > dbl": "Lui", "(1♠) > 1SA": "LEJ", "(1♠) > 2♠": "YeQ", "(1♠) > 2SA": "lBY", "(1♠) > 2♣": "qsg", "(1♠) > 2♦": "u1W", "(1♠) > 2♥": "siA", "(1SA sterk) > 2♣": "87V", "(1SA sterk) > 2♦": "vCb", "(1SA sterk) > 2♥": "HGo", "(1SA sterk) > 2♠": "XHZ", "(1SA sterk) > 2SA": "AHG", "(1SA sterk) > dbl": "iDm", "(1SA sterk) > pas": "zEU", "(2♦ zwak) > dbl": "-ox", "(2♦ zwak) > 2SA": "n_Y", "(2♦ zwak) > 3♣": "VL9", "(2♦ zwak) > 4♦": "YTN", "(2♦ zwak) > 2♥": "Cnc", "(2♦ zwak) > 3♥": "7Qz", "(2♦ zwak) > 2♠": "ZA6", "(2♦ zwak) > 3♠": "hKh", "(2♥) > dbl": "-ox", "(2♥) > 2SA": "n_Y", "(2♥) > 3♣": "VL9", "(2♥) > 3♦": "a2W", "(2♥) > 4♣": "9tC", "(2♥) > 4♦": "sug", "(2♥) > 4♥": "f6m", "(2♥) > 2♠": "ZA6", "(2♥) > 3♠": "hKh", "(2♠) > dbl": "-ox", "(2♠) > 2SA": "n_Y", "(2♠) > 3♣": "VL9", "(2♠) > 3♦": "a2W", "(2♠) > 3♥": "td_", "(2♠) > 4♣": "XBU", "(2♠) > 4♦": "DE_", "(2♠) > 4♠": "f6m", "(1♣) > dbl > 1♦": "BPz", "(1♣) > dbl > 1♥": "BPz", "(1♣) > dbl > 1♠": "BPz", "(1♦) > dbl > 2♣": "BPz", "(1♦) > dbl > 1♥": "BPz", "(1♦) > dbl > 1♠": "BPz", "(1♥) > dbl > 2♣": "BPz", "(1♥) > dbl > 2♦": "BPz", "(1♥) > dbl > 1♠": "BPz", "(1♠) > dbl > 2♣": "BPz", "(1♠) > dbl > 2♦": "BPz", "(1♠) > dbl > 2♥": "BPz", "(1♣) > 1SA > 2♦": "Bax", "(1♣) > 1SA > 2♥": "KYY", "(1♦) > 1SA > 2♣": "Bax", "(1♦) > 1SA > 2♥": "KYY", "(1♥) > 1SA > 2♠": "Bax", "(1♥) > 1SA > 2♣": "KYY", "(1♠) > 1SA > 2♥": "Bax", "(1♠) > 1SA > 2♣": "KYY", "(1SA sterk) > 2♣ > 2♥": "xMZ", "(1SA sterk) > 2♣ > 2♠": "N4c", "(1SA sterk) > 2♣ > 2♦": "egk", "(1SA sterk) > 2♣ > 3♥": "kv8", "(1SA sterk) > 2♣ > 3♠": "zrq", "(1SA sterk) > 2♦ > 2♥": "L8d", "(1SA sterk) > 2♦ > 2♠": "lOX", "(1SA sterk) > 2♦ > 2SA": "Dqo", "(1SA sterk) > 2♥ > pas": "swF", "(1SA sterk) > 2♥ > 3♥": "n49", "(1SA sterk) > 2♥ > 2SA": "dsx", "(1SA sterk) > 2♥ > 3♣": "EWR", "(1SA sterk) > 2♠ > pas": "Ptu", "(1SA sterk) > 2♠ > 3♠": "_Ce", "(1SA sterk) > 2♠ > 2SA": "dsx", "(1SA sterk) > 2♠ > 3♣": "7xn", "(1SA sterk) > 2SA > 3♣": "Uxb", "(1SA sterk) > 2SA > 3♦": "VFi", "(2♦ zwak) > dbl > 2♥": "TZ8", "(2♦ zwak) > dbl > 2♠": "6hX", "(2♦ zwak) > dbl > 2SA": "n-e", "(2♦ zwak) > dbl > 3♣": "vOf", "(2♦ zwak) > dbl > 3♥": "9Fs", "(2♦ zwak) > dbl > 3♠": "Bkq", "(2♦ zwak) > dbl > 3SA": "kba", "(2♦ zwak) > dbl > 2SA > 3♣": "JC-", "(2♦ zwak) > dbl > 2SA > 3♣ > pas": "-yN", "(2♦ zwak) > dbl > 2SA > 3♣ > 3SA": "Xrk", "(2♦ zwak) > 2♥ > pas": "iHf", "(2♦ zwak) > 2♥ > 2SA": "lO0", "(2♦ zwak) > 2♥ > 3SA": "4PX", "(2♦ zwak) > 2♠ > pas": "iHf", "(2♦ zwak) > 2♠ > 2SA": "lO0", "(2♦ zwak) > 2♠ > 3SA": "4PX", "(2♥) > dbl > 2♠": "6hX", "(2♥) > dbl > 2SA": "n-e", "(2♥) > dbl > 3♣": "vOf", "(2♥) > dbl > 3♦": "DMj", "(2♥) > dbl > 3♠": "Bkq", "(2♥) > dbl > 3SA": "V3C", "(2♥) > dbl > 2SA > 3♣": "JC-", "(2♥) > dbl > 2SA > 3♣ > pas": "-yN", "(2♥) > dbl > 2SA > 3♣ > 3♦": "BPz", "(2♥) > dbl > 2SA > 3♣ > 3SA": "VHM", "(2♥) > 2♠ > pas": "iHf", "(2♥) > 2♠ > 2SA": "lO0", "(2♥) > 2♠ > 3SA": "4PX", "(2♠) > dbl > 2SA": "n-e", "(2♠) > dbl > 3♣": "vOf", "(2♠) > dbl > 3♦": "DMj", "(2♠) > dbl > 3♥": "9Fs", "(2♠) > dbl > 3SA": "2Kv", "(2♠) > dbl > 2SA > 3♣": "JC-", "(2♠) > dbl > 2SA > 3♣ > pas": "-yN", "(2♠) > dbl > 2SA > 3♣ > 3♦": "BPz", "(2♠) > dbl > 2SA > 3♣ > 3♥": "BPz", "(2♠) > dbl > 2SA > 3♣ > 3SA": "noM", "3SA > 4♣": "fry", "1♣ > 2♣ > 3♣": "SoS", "1♦ > 2♦ > 3♣": "g9i", "1♦ > 2♦ > 3♦": "SoS", "1♣ > 1♥ > 2SA > 3♣": "3Pz", "1♣ > 1♠ > 2SA > 3♣": "Hgj", "1♦ > 1♥ > 2SA > 3♣": "3Pz", "1♦ > 1♠ > 2SA > 3♣": "Hgj", "1♠ > 2♥ > 2SA": "czm", "1♠ > 2♥ > 3SA": "F4G", "1SA > 2♠ > 2SA > 3♣": "GEe", "1SA > 2♠ > 2SA > 3SA": "7qy", "1SA > 2SA > 3♣ > 3♦": "Ko-", "1SA > 2SA > 3♣ > 3SA": "oVp", "2SA > 3♠ > 4♣ > 4SA": "AxH", "2♣ > 2♦ > 2SA": "nL0", "2♣ > 2♦ > 3♣": "Z3B", "2♣ > 2♦ > 3♦": "g44", "2♣ > 2♦ > 3♥": "Ran", "2♣ > 2♦ > 3♠": "vAW", "2♣ > 2♦ > 4♣": "v43", "2♣ > 2♦ > 4♦": "_FA", "2♣ > 2♦ > 4♥": "Z2n", "2♣ > 2♦ > 4♠": "5X7", "2♣ > 2♥ > 2SA": "nL0", "2♣ > 2♥ > 3♣": "Z3B", "2♣ > 2♥ > 3♦": "g44", "2♣ > 2♥ > 3♥": "Ran", "2♣ > 2♥ > 3♠": "vAW", "2♣ > 2♥ > 4♣": "v43", "2♣ > 2♥ > 4♦": "_FA", "2♣ > 2♥ > 4♥": "Z2n", "2♣ > 2♥ > 4♠": "5X7", "2♣ > 2♠ > 2SA": "nL0", "2♣ > 2♠ > 3♣": "Z3B", "2♣ > 2♠ > 3♦": "g44", "2♣ > 2♠ > 3♥": "Ran", "2♣ > 2♠ > 3♠": "vAW", "2♣ > 2♠ > 4♣": "v43", "2♣ > 2♠ > 4♦": "_FA", "2♣ > 2♠ > 4♥": "Z2n", "2♣ > 2♠ > 4♠": "5X7", "2♦ > 2♥ > 2SA": "8Mq", "2♦ > 2♥ > 3♣": "0Br", "2♦ > 2♥ > 3♦": "vg7", "2♦ > 2♥ > 3♥": "IIu", "2♦ > 2♥ > 3♠": "PaL", "2♦ > 2♥ > 3SA": "zyV", "2♦ > 2♥ > 4♣": "LA_", "2♦ > 2♥ > 4♦": "It2", "2♦ > 2SA > 3SA": "q3V", "2♦ > 2SA > 4♣": "0Br", "2♦ > 2SA > 4♦": "vg7", "2♦ > 2SA > 4♥": "9dW", "2♦ > 2SA > 4♠": "F-z", "2♥ > 3♥": "pQ0", "2♥ > 3♠": "U7i", "2♥ > 4♥": "Niu", "2♠ > 3♠": "VMm", "2♠ > 4♥": "grf", "2♠ > 4♠": "7xh", "1♣ > 1♥ > 2♣ > 2♥": "Cth", "1♣ > 1♠ > 2♣ > 2♠": "7O2", "1♦ > 1♥ > 2♦ > 2♥": "Cth", "1♦ > 1♠ > 2♦ > 2♠": "7O2", "1SA > 2♣ > 3♣ > 3♥": "beD", "1SA > 2♣ > 3♦ > 3♠": "sxK", "1SA > 2♣ > 3♥ > pas": "beD", "1SA > 2♣ > 3♠ > pas": "sxK", "2SA > 3♠ > 4♣ > 4♥ > 4SA": "iPZ", "2SA > 3♠ > 4♣ > 4♥ > 5♣": "epK", "2SA > 3♠ > 4♣ > 4♥ > 6♣": "L1L", "(1♣) > 2♦": "gg8", "(1♣) > 2♥": "OSv", "(1♣) > 2♠": "23t", "(1♣) > 1SA > 2SA": "Spm", "(1♣) > 2♦ > 3♦": "f05", "(1♣) > 2♥ > 3♥": "f05", "(1♣) > 2♥ > 4♥": "mMS", "(1♣) > 2♠ > 3♠": "f05", "(1♣) > 2♠ > 4♠": "mMS", "(1♦) > 2♥": "OSv", "(1♦) > 2♠": "23t", "(1♦) > 1SA > 2SA": "Eti", "(1♦) > 2♥ > 3♥": "f05", "(1♦) > 2♥ > 4♥": "mMS", "(1♦) > 2♠ > 3♠": "f05", "(1♦) > 2♠ > 4♠": "mMS", "(1♥) > 2♠": "Tui", "(1♥) > 1SA > 2SA": "QwF", "(1♠) > 1SA > 2SA": "qoX", "(1SA zwak) > pas": "Ns3", "(1SA zwak) > 2♣": "qsg", "(1SA zwak) > 2♦": "u1W", "(1SA zwak) > 2♥": "siA", "(1SA zwak) > 2♠": "eI6", "(2♦ zwak) > 3♦": "nC6", "(2♦ zwak) > 4♣": "6Qt", "(2♦ zwak) > 4♥": "syy", "(2♦ zwak) > 4♠": "syy", "(2♦ zwak) > dbl > 3♦": "iQ5", "(2♥) > 3♥": "N3r", "(2♥) > 4♠": "syy", "(2♥) > dbl > 3♥": "iQ5", "(2♠) > 3♠": "w6e", "(2♠) > 4♥": "syy", "(2♠) > dbl > 3♠": "iQ5", "(2♦ Multi) > pas": "_T7", "(2♦ Multi) > 2♥": "kOy", "(2♦ Multi) > 2♠": "jv8", "(2♦ Multi) > 2SA": "Iio", "(2♦ Multi) > 3♣": "SN0", "(2♦ Multi) > 3♦": "Zu1", "(2♦ Multi) > 3♥": "GT5", "(2♦ Multi) > 3♠": "o9F", "(3 in een kleur) > pas": "ZpP", "(3 in een kleur) > 3SA": "sNv", "(1♣) > dbl > 2♦": "7xd", "(1♣) > dbl > 2♥": "7xd", "(1♣) > dbl > 2♠": "7xd", "(1♣) > dbl > 2♣": "-Yz", "(1♦) > dbl > 3♣": "7xd", "(1♦) > dbl > 2♥": "7xd", "(1♦) > dbl > 2♠": "7xd", "(1♦) > dbl > 2♦": "-Yz", "(1♥) > dbl > 3♣": "7xd", "(1♥) > dbl > 3♦": "7xd", "(1♥) > dbl > 2♠": "7xd", "(1♥) > dbl > 2♥": "-Yz", "(1♠) > dbl > 3♣": "7xd", "(1♠) > dbl > 3♦": "7xd", "(1♠) > dbl > 3♥": "7xd", "(1♠) > dbl > 2♠": "-Yz", "(1♣) > 1♦ > 2♦": "rKw", "(1♣) > 1♦ > 2♣": "4nG", "(1♣) > 1♦ > 1♥": "cEn", "(1♣) > 1♦ > 1♠": "cEn", "(1♣) > 1♥ > 2♥": "rKw", "(1♣) > 1♥ > 2♣": "4nG", "(1♣) > 1♥ > 2♦": "cEn", "(1♣) > 1♥ > 1♠": "cEn", "(1♣) > 1♠ > 2♠": "rKw", "(1♣) > 1♠ > 2♣": "4nG", "(1♣) > 1♠ > 2♦": "cEn", "(1♣) > 1♠ > 2♥": "cEn", "(1♦) > 1♥ > 2♥": "rKw", "(1♦) > 1♥ > 2♦": "4nG", "(1♦) > 1♥ > 2♣": "cEn", "(1♦) > 1♥ > 1♠": "cEn", "(1♦) > 1♠ > 2♠": "rKw", "(1♦) > 1♠ > 2♦": "4nG", "(1♦) > 1♠ > 2♣": "cEn", "(1♦) > 1♠ > 2♥": "cEn", "(1♥) > 1♠ > 2♠": "rKw", "(1♥) > 1♠ > 2♥": "4nG", "(1♥) > 1♠ > 2♣": "cEn", "(1♥) > 1♠ > 2♦": "cEn", "(1♣) > 1SA > 2♣": "JUO", "(1♦) > 1SA > 2♦": "das", "(1♥) > 1SA > 2♥": "T7m", "(1♠) > 1SA > 2♠": "l6o", "(2♦ zwak) > 2♥ > 3♥": "gVR", "(2♦ zwak) > 2♥ > 3♦": "vY9", "(2♦ zwak) > 2♥ > 3♣": "cEb", "(2♦ zwak) > 2♥ > 2♠": "cEb", "(2♦ zwak) > 2♠ > 3♠": "-Su", "(2♦ zwak) > 2♠ > 3♦": "vY9", "(2♦ zwak) > 2♠ > 3♣": "meA", "(2♦ zwak) > 2♠ > 3♥": "meA", "(2♥) > 2♠ > 3♠": "-Su", "(2♥) > 2♠ > 3♥": "vY9", "(2♥) > 2♠ > 3♣": "meA", "(2♥) > 2♠ > 3♦": "meA"};
const plek={"1♥": [["twee", "gewoonopen", ""]], "1♠": [["twee", "gewoonopen", ""]], "2♣": [["twee", "tweeklaver", "tweeklaver"]], "2♦": [["twee", "multi", "multi"]], "2♥": [["twee", "strict", "strict"]], "2♠": [["twee", "strict", "strict"]], "3♥": [["twee", "gewoonopen", ""]], "3♠": [["twee", "gewoonopen", ""]], "1SA > 2♣": [["sa", "stayman", "stayman"]], "1SA > 2♦": [["sa", "jacoby", "jacoby"]], "1SA > 2♥": [["sa", "jacoby", "jacoby"]], "1SA > 2♠": [["sa", "minor", "minor"]], "1SA > 2SA": [["sa", "minor", "minor"]], "1SA > 3♣": [["sa", "niemeijer", "niemeijer"]], "1SA > 3♦": [["sa", "tweehoog", ""]], "1SA > 3♥": [["sa", "tweehoog", ""]], "1SA > pas": [["sa", "gewoon1sa", ""]], "1SA > 3SA": [["sa", "gewoon1sa", ""]], "1SA > 4SA": [["sa", "gewoon1sa", ""], ["sa", "kwant", "azen"]], "1SA > 6SA": [["sa", "gewoon1sa", ""], ["sa", "kwant", "azen"]], "1SA > 2♣ > 3♣": [["sa", "stayman", "stayman"]], "1SA > 2♣ > 3♥": [["sa", "stayman", "stayman"]], "1SA > 2♣ > 3♦": [["sa", "stayman", "stayman"]], "1SA > 2♣ > 3♠": [["sa", "stayman", "stayman"]], "1SA > 2♣ > 2♥": [["sa", "stayman", "stayman"]], "1SA > 2♣ > 2♠": [["sa", "stayman", "stayman"]], "1SA > 2♣ > 2♦": [["sa", "stayman", "stayman"]], "1SA > 2♣ > 2♦ > pas": [["sa", "stayman", "stayman"]], "1SA > 2♣ > 2♦ > 2♥": [["sa", "stayman", "stayman"]], "1SA > 2♣ > 2♦ > 2♠": [["sa", "stayman", "stayman"]], "1SA > 2♣ > 2♦ > 2SA": [["sa", "stayman", "stayman"]], "1SA > 2♣ > 2♦ > 3♥": [["sa", "stayman", "stayman"]], "1SA > 2♣ > 2♦ > 3♠": [["sa", "stayman", "stayman"]], "1SA > 2♣ > 2♥ > pas": [["sa", "stayman", "stayman"]], "1SA > 2♣ > 2♥ > 3♥": [["sa", "stayman", "stayman"]], "1SA > 2♣ > 2♥ > 2♠": [["sa", "stayman", "stayman"]], "1SA > 2♣ > 2♥ > 2SA": [["sa", "stayman", "stayman"]], "1SA > 2♣ > 2♠ > pas": [["sa", "stayman", "stayman"]], "1SA > 2♣ > 2♠ > 3♠": [["sa", "stayman", "stayman"]], "1SA > 2♣ > 2♠ > 2SA": [["sa", "stayman", "stayman"]], "1SA > 2♣ > 2♦ > 2SA > pas": [["sa", "stayman", "stayman"]], "1SA > 2♣ > 2♦ > 2SA > 3SA": [["sa", "stayman", "stayman"]], "1SA > 2♣ > 2♥ > 2SA > pas": [["sa", "stayman", "stayman"]], "1SA > 2♣ > 2♥ > 2SA > 3SA": [["sa", "stayman", "stayman"]], "1SA > 2♣ > 2♠ > 2SA > pas": [["sa", "stayman", "stayman"]], "1SA > 2♣ > 2♠ > 2SA > 3SA": [["sa", "stayman", "stayman"]], "1SA > 2♣ > 2♥ > 2♠ > pas": [["sa", "stayman", "stayman"]], "1SA > 2♣ > 2♥ > 2♠ > 4♠": [["sa", "stayman", "stayman"]], "1SA > 2♣ > 2♥ > 2♠ > 2SA": [["sa", "stayman", "stayman"]], "1SA > 2♣ > 2♥ > 2♠ > 3SA": [["sa", "stayman", "stayman"]], "1SA > 2♦ > 3♥": [["sa", "jacoby", "jacoby"]], "1SA > 2♦ > 2♥": [["sa", "jacoby", "jacoby"]], "1SA > 2♦ > 2♥ > pas": [["sa", "jacoby", "jacoby"]], "1SA > 2♦ > 2♥ > 2SA": [["sa", "jacoby", "jacoby"]], "1SA > 2♦ > 2♥ > 3SA": [["sa", "jacoby", "jacoby"]], "1SA > 2♦ > 2♥ > 3♥": [["sa", "jacoby", "jacoby"]], "1SA > 2♦ > 2♥ > 4♥": [["sa", "jacoby", "jacoby"]], "1SA > 2♥ > 3♠": [["sa", "jacoby", "jacoby"]], "1SA > 2♥ > 2♠": [["sa", "jacoby", "jacoby"]], "1SA > 2♥ > 2♠ > pas": [["sa", "jacoby", "jacoby"]], "1SA > 2♥ > 2♠ > 2SA": [["sa", "jacoby", "jacoby"]], "1SA > 2♥ > 2♠ > 3SA": [["sa", "jacoby", "jacoby"]], "1SA > 2♥ > 2♠ > 3♠": [["sa", "jacoby", "jacoby"]], "1SA > 2♥ > 2♠ > 4♠": [["sa", "jacoby", "jacoby"]], "1SA > 2♠ > 2SA": [["sa", "minor", "minor"]], "1SA > 2♠ > 3♣": [["sa", "minor", "minor"]], "1SA > 2SA > 3♣": [["sa", "minor", "minor"]], "1SA > 2SA > 3♦": [["sa", "minor", "minor"]], "1SA > 3♣ > 3♥": [["sa", "niemeijer", "niemeijer"]], "1SA > 3♣ > 3♠": [["sa", "niemeijer", "niemeijer"]], "1SA > 3♣ > 3♦": [["sa", "niemeijer", "niemeijer"]], "1SA > 3♣ > 3SA": [["sa", "niemeijer", "niemeijer"]], "1SA > 3♣ > 3♦ > 3♥": [["sa", "niemeijer", "niemeijer"]], "1SA > 3♣ > 3♦ > 3♠": [["sa", "niemeijer", "niemeijer"]], "1SA > 3♣ > 3♦ > 4♦": [["sa", "niemeijer", "niemeijer"]], "1SA > 3♣ > 3♦ > 3SA": [["sa", "niemeijer", "niemeijer"]], "2SA > 3♣ > 3♥": [["sa", "niemeijer", "niemeijer"], ["sa", "sa2", "sa2"]], "2SA > 3♣ > 3♠": [["sa", "niemeijer", "niemeijer"], ["sa", "sa2", "sa2"]], "2SA > 3♣ > 3♦": [["sa", "niemeijer", "niemeijer"], ["sa", "sa2", "sa2"]], "2SA > 3♣ > 3SA": [["sa", "niemeijer", "niemeijer"], ["sa", "sa2", "sa2"]], "2SA > 3♣ > 3♦ > 3♥": [["sa", "niemeijer", "niemeijer"], ["sa", "sa2", "sa2"]], "2SA > 3♣ > 3♦ > 3♠": [["sa", "niemeijer", "niemeijer"], ["sa", "sa2", "sa2"]], "2SA > 3♣ > 3♦ > 4♦": [["sa", "niemeijer", "niemeijer"], ["sa", "sa2", "sa2"]], "2SA > 3♣ > 3♦ > 3SA": [["sa", "niemeijer", "niemeijer"], ["sa", "sa2", "sa2"]], "2SA > pas": [["sa", "sa2", "sa2"]], "2SA > 3♣": [["sa", "niemeijer", "niemeijer"], ["sa", "sa2", "sa2"]], "2SA > 3♦": [["sa", "jacoby", "jacoby"], ["sa", "sa2", "sa2"]], "2SA > 3♥": [["sa", "jacoby", "jacoby"], ["sa", "sa2", "sa2"]], "2SA > 3♠": [["sa", "sa2", "sa2"]], "2SA > 3SA": [["sa", "sa2", "sa2"]], "2SA > 4♣": [["sa", "sa2", "sa2"]], "2SA > 4♦": [["sa", "sa2", "sa2"]], "2SA > 4♥": [["sa", "sa2", "sa2"]], "2SA > 5SA": [["sa", "sa2", "sa2"]], "2SA > 4SA": [["sa", "sa2", "sa2"]], "2SA > 3♠ > 4♣ > pas": [["sa", "sa2", "sa2"]], "2SA > 3♠ > 4♣ > 4♥": [["sa", "sa2", "sa2"]], "2SA > 3♠ > 4♣ > 4♦": [["sa", "sa2", "sa2"]], "2SA > 3♦ > 4♥": [["sa", "jacoby", "jacoby"], ["sa", "sa2", "sa2"]], "2SA > 3♦ > 3♥": [["sa", "jacoby", "jacoby"], ["sa", "sa2", "sa2"]], "1♣ > 1♥": [["laag", "walsh", "walsh"]], "1♣ > 1♠": [["laag", "walsh", "walsh"]], "1♣ > 2♥": [["laag", "gewoonlaag", ""]], "1♣ > 2♠": [["laag", "gewoonlaag", ""]], "1♣ > 1♦": [["laag", "walsh", "walsh"]], "1♣ > 2♦": [["laag", "gewoonlaag", ""]], "1♣ > 1SA": [["laag", "gewoonlaag", ""]], "1♣ > 2♣": [["laag", "inverted", "inverted"]], "1♣ > 3♣": [["laag", "inverted", "inverted"]], "1♣ > 3SA": [["laag", "gewoonlaag", ""]], "1♣ > 2SA": [["laag", "gewoonlaag", ""]], "1♦ > 1♥": [["laag", "gewoonlaag", ""]], "1♦ > 1♠": [["laag", "gewoonlaag", ""]], "1♦ > 2♥": [["laag", "gewoonlaag", ""]], "1♦ > 2♠": [["laag", "gewoonlaag", ""]], "1♦ > 2♣": [["laag", "gewoonlaag", ""]], "1♦ > 1SA": [["laag", "gewoonlaag", ""]], "1♦ > 2♦": [["laag", "inverted", "inverted"]], "1♦ > 3♦": [["laag", "inverted", "inverted"]], "1♦ > 2SA": [["laag", "gewoonlaag", ""]], "1♦ > 3SA": [["laag", "gewoonlaag", ""]], "1♦ > 3♣": [["laag", "gewoonlaag", ""]], "1♣ > 2♣ > 2SA": [["laag", "invertedna", "inverted"]], "1♣ > 2♣ > 2♦": [["laag", "invertedna", "inverted"]], "1♣ > 2♣ > 2♥": [["laag", "invertedna", "inverted"]], "1♣ > 2♣ > 2♠": [["laag", "invertedna", "inverted"]], "1♣ > 2♣ > 3♦": [["laag", "invertedna", "inverted"]], "1♣ > 2♣ > 3♥": [["laag", "invertedna", "inverted"]], "1♣ > 2♣ > 3♠": [["laag", "invertedna", "inverted"]], "1♦ > 2♦ > 2SA": [["laag", "invertedna", "inverted"]], "1♦ > 2♦ > 2♥": [["laag", "invertedna", "inverted"]], "1♦ > 2♦ > 2♠": [["laag", "invertedna", "inverted"]], "1♦ > 2♦ > 3♥": [["laag", "invertedna", "inverted"]], "1♦ > 2♦ > 3♠": [["laag", "invertedna", "inverted"]], "1♥ > 2♣": [["hoog", "relay", "relay"]], "1♥ > 2♦": [["hoog", "relay", "relay"]], "1♥ > 2SA": [["hoog", "gewoonhoog", ""]], "1♥ > 3SA": [["hoog", "gewoonhoog", ""]], "1♥ > 3♣": [["hoog", "gewoonhoog", ""]], "1♥ > 3♦": [["hoog", "gewoonhoog", ""]], "1♥ > 1♠": [["hoog", "gewoonhoog", ""]], "1♥ > 2♠": [["hoog", "gewoonhoog", ""]], "1♥ > 1SA": [["hoog", "gewoonhoog", ""]], "1♥ > 2♥": [["hoog", "major", "major"]], "1♥ > 3♥": [["hoog", "major", "major"]], "1♥ > 4♥": [["hoog", "major", "major"]], "1♠ > 2♣": [["hoog", "relay", "relay"]], "1♠ > 2♦": [["hoog", "relay", "relay"]], "1♠ > 2SA": [["hoog", "gewoonhoog", ""]], "1♠ > 3SA": [["hoog", "gewoonhoog", ""]], "1♠ > 3♣": [["hoog", "gewoonhoog", ""]], "1♠ > 3♦": [["hoog", "gewoonhoog", ""]], "1♠ > 1SA": [["hoog", "gewoonhoog", ""]], "1♠ > 2♥": [["hoog", "gewoonhoog", ""]], "1♠ > 2♠": [["hoog", "major", "major"]], "1♠ > 3♠": [["hoog", "major", "major"]], "1♠ > 4♠": [["hoog", "major", "major"]], "1♥ > 2♥ > pas": [["hoog", "trial", "major"]], "1♥ > 2♥ > 3♥": [["hoog", "trial", "major"]], "1♥ > 2♥ > 2SA": [["hoog", "trial", "major"]], "1♥ > 2♥ > 3♣": [["hoog", "trial", "major"]], "1♥ > 2♥ > 3♦": [["hoog", "trial", "major"]], "1♥ > 2♥ > 2♠": [["hoog", "trial", "major"]], "1♥ > 2♥ > 4♥": [["hoog", "trial", "major"]], "1♥ > 2♥ > 2SA > 3♥": [["hoog", "trial", "major"]], "1♥ > 2♥ > 2SA > 4♥": [["hoog", "trial", "major"]], "1♥ > 2♥ > 3♣ > 4♥": [["hoog", "trial", "major"]], "1♥ > 2♥ > 3♣ > 3♥": [["hoog", "trial", "major"]], "1♥ > 2♥ > 3♦ > 4♥": [["hoog", "trial", "major"]], "1♥ > 2♥ > 3♦ > 3♥": [["hoog", "trial", "major"]], "1♥ > 2♥ > 2♠ > 4♥": [["hoog", "trial", "major"]], "1♥ > 2♥ > 2♠ > 3♥": [["hoog", "trial", "major"]], "1♠ > 2♠ > pas": [["hoog", "trial", "major"]], "1♠ > 2♠ > 3♠": [["hoog", "trial", "major"]], "1♠ > 2♠ > 2SA": [["hoog", "trial", "major"]], "1♠ > 2♠ > 3♣": [["hoog", "trial", "major"]], "1♠ > 2♠ > 3♦": [["hoog", "trial", "major"]], "1♠ > 2♠ > 3♥": [["hoog", "trial", "major"]], "1♠ > 2♠ > 4♠": [["hoog", "trial", "major"]], "1♠ > 2♠ > 2SA > 3♠": [["hoog", "trial", "major"]], "1♠ > 2♠ > 2SA > 4♠": [["hoog", "trial", "major"]], "1♠ > 2♠ > 3♣ > 4♠": [["hoog", "trial", "major"]], "1♠ > 2♠ > 3♣ > 3♠": [["hoog", "trial", "major"]], "1♠ > 2♠ > 3♦ > 4♠": [["hoog", "trial", "major"]], "1♠ > 2♠ > 3♦ > 3♠": [["hoog", "trial", "major"]], "1♠ > 2♠ > 3♥ > 4♠": [["hoog", "trial", "major"]], "1♠ > 2♠ > 3♥ > 3♠": [["hoog", "trial", "major"]], "1♣ > 1♥ > 1SA > 2♥": [["zonderfit", "twoway", "twoway"]], "1♣ > 1♥ > 1SA > 2♣": [["zonderfit", "twoway", "twoway"]], "1♣ > 1♥ > 1SA > 2♦": [["zonderfit", "twoway", "twoway"]], "1♣ > 1♥ > 1SA > pas": [["zonderfit", "twoway", "twoway"]], "1♣ > 1♥ > 1SA > 2♣ > 2♦ > 2♥": [["zonderfit", "twoway", "twoway"]], "1♣ > 1♥ > 1SA > 2♣ > 2♦ > 2SA": [["zonderfit", "twoway", "twoway"]], "1♣ > 1♥ > 1SA > 2♣ > 2♦ > 3♣": [["zonderfit", "twoway", "twoway"]], "1♣ > 1♥ > 1SA > 2♣ > 2♦ > 3♦": [["zonderfit", "twoway", "twoway"]], "1♣ > 1♥ > 1SA > 2♦ > 2♥": [["zonderfit", "twoway", "twoway"]], "1♣ > 1♥ > 1SA > 2♦ > 2SA": [["zonderfit", "twoway", "twoway"]], "1♣ > 1♥ > 1SA > 2♦ > 2SA > 3♥": [["zonderfit", "twoway", "twoway"]], "1♣ > 1♥ > 1SA > 2♦ > 2SA > 3SA": [["zonderfit", "twoway", "twoway"]], "1♣ > 1♥ > 1SA > 2♦ > 2SA > 3♣": [["zonderfit", "twoway", "twoway"]], "1♣ > 1♥ > 1SA > 2♦ > 2SA > 3♦": [["zonderfit", "twoway", "twoway"]], "1♣ > 1♠ > 1SA > 2♠": [["zonderfit", "twoway", "twoway"]], "1♣ > 1♠ > 1SA > 2♣": [["zonderfit", "twoway", "twoway"]], "1♣ > 1♠ > 1SA > 2♦": [["zonderfit", "twoway", "twoway"]], "1♣ > 1♠ > 1SA > pas": [["zonderfit", "twoway", "twoway"]], "1♣ > 1♠ > 1SA > 2♣ > 2♦ > 2♠": [["zonderfit", "twoway", "twoway"]], "1♣ > 1♠ > 1SA > 2♣ > 2♦ > 2SA": [["zonderfit", "twoway", "twoway"]], "1♣ > 1♠ > 1SA > 2♣ > 2♦ > 3♣": [["zonderfit", "twoway", "twoway"]], "1♣ > 1♠ > 1SA > 2♣ > 2♦ > 3♦": [["zonderfit", "twoway", "twoway"]], "1♣ > 1♠ > 1SA > 2♦ > 2♠": [["zonderfit", "twoway", "twoway"]], "1♣ > 1♠ > 1SA > 2♦ > 2SA": [["zonderfit", "twoway", "twoway"]], "1♣ > 1♠ > 1SA > 2♦ > 2SA > 3♠": [["zonderfit", "twoway", "twoway"]], "1♣ > 1♠ > 1SA > 2♦ > 2SA > 3SA": [["zonderfit", "twoway", "twoway"]], "1♣ > 1♠ > 1SA > 2♦ > 2SA > 3♣": [["zonderfit", "twoway", "twoway"]], "1♣ > 1♠ > 1SA > 2♦ > 2SA > 3♦": [["zonderfit", "twoway", "twoway"]], "1♦ > 1♥ > 1SA > 2♥": [["zonderfit", "twoway", "twoway"]], "1♦ > 1♥ > 1SA > 2♣": [["zonderfit", "twoway", "twoway"]], "1♦ > 1♥ > 1SA > 2♦": [["zonderfit", "twoway", "twoway"]], "1♦ > 1♥ > 1SA > pas": [["zonderfit", "twoway", "twoway"]], "1♦ > 1♥ > 1SA > 2♣ > 2♦ > 2♥": [["zonderfit", "twoway", "twoway"]], "1♦ > 1♥ > 1SA > 2♣ > 2♦ > 2SA": [["zonderfit", "twoway", "twoway"]], "1♦ > 1♥ > 1SA > 2♣ > 2♦ > 3♣": [["zonderfit", "twoway", "twoway"]], "1♦ > 1♥ > 1SA > 2♣ > 2♦ > 3♦": [["zonderfit", "twoway", "twoway"]], "1♦ > 1♥ > 1SA > 2♦ > 2♥": [["zonderfit", "twoway", "twoway"]], "1♦ > 1♥ > 1SA > 2♦ > 2SA": [["zonderfit", "twoway", "twoway"]], "1♦ > 1♥ > 1SA > 2♦ > 2SA > 3♥": [["zonderfit", "twoway", "twoway"]], "1♦ > 1♥ > 1SA > 2♦ > 2SA > 3SA": [["zonderfit", "twoway", "twoway"]], "1♦ > 1♥ > 1SA > 2♦ > 2SA > 3♣": [["zonderfit", "twoway", "twoway"]], "1♦ > 1♥ > 1SA > 2♦ > 2SA > 3♦": [["zonderfit", "twoway", "twoway"]], "1♦ > 1♠ > 1SA > 2♠": [["zonderfit", "twoway", "twoway"]], "1♦ > 1♠ > 1SA > 2♣": [["zonderfit", "twoway", "twoway"]], "1♦ > 1♠ > 1SA > 2♦": [["zonderfit", "twoway", "twoway"]], "1♦ > 1♠ > 1SA > pas": [["zonderfit", "twoway", "twoway"]], "1♦ > 1♠ > 1SA > 2♣ > 2♦ > 2♠": [["zonderfit", "twoway", "twoway"]], "1♦ > 1♠ > 1SA > 2♣ > 2♦ > 2SA": [["zonderfit", "twoway", "twoway"]], "1♦ > 1♠ > 1SA > 2♣ > 2♦ > 3♣": [["zonderfit", "twoway", "twoway"]], "1♦ > 1♠ > 1SA > 2♣ > 2♦ > 3♦": [["zonderfit", "twoway", "twoway"]], "1♦ > 1♠ > 1SA > 2♦ > 2♠": [["zonderfit", "twoway", "twoway"]], "1♦ > 1♠ > 1SA > 2♦ > 2SA": [["zonderfit", "twoway", "twoway"]], "1♦ > 1♠ > 1SA > 2♦ > 2SA > 3♠": [["zonderfit", "twoway", "twoway"]], "1♦ > 1♠ > 1SA > 2♦ > 2SA > 3SA": [["zonderfit", "twoway", "twoway"]], "1♦ > 1♠ > 1SA > 2♦ > 2SA > 3♣": [["zonderfit", "twoway", "twoway"]], "1♦ > 1♠ > 1SA > 2♦ > 2SA > 3♦": [["zonderfit", "twoway", "twoway"]], "2♣ > 2SA": [["twee", "tweeklaver", "tweeklaver"]], "2♣ > 2♥": [["twee", "tweeklaver", "tweeklaver"]], "2♣ > 2♠": [["twee", "tweeklaver", "tweeklaver"]], "2♣ > 2♦": [["twee", "tweeklaver", "tweeklaver"]], "2♣ > 3♣": [["twee", "tweeklaver", "tweeklaver"]], "2♣ > 3♦": [["twee", "tweeklaver", "tweeklaver"]], "2♣ > 2SA > 3♣": [["twee", "tweeklaver", "tweeklaver"]], "2♣ > 2SA > 3♦": [["twee", "tweeklaver", "tweeklaver"]], "2♣ > 2SA > 3♥": [["twee", "tweeklaver", "tweeklaver"]], "2♣ > 2SA > 3♠": [["twee", "tweeklaver", "tweeklaver"]], "2♣ > 2SA > 3SA": [["twee", "tweeklaver", "tweeklaver"]], "2♦ > 2♥": [["twee", "multi", "multi"]], "2♦ > 2♠": [["twee", "multi", "multi"]], "2♦ > 2SA": [["twee", "multi", "multi"]], "2♦ > 2♥ > pas": [["twee", "multi", "multi"]], "2♦ > 2♥ > 2♠": [["twee", "multi", "multi"]], "2♦ > 2♠ > pas": [["twee", "multi", "multi"]], "2♦ > 2♠ > 4♥": [["twee", "multi", "multi"]], "2♦ > 2SA > 3♣": [["twee", "multi", "multi"]], "2♦ > 2SA > 3♦": [["twee", "multi", "multi"]], "2♦ > 2SA > 3♥": [["twee", "multi", "multi"]], "2♦ > 2SA > 3♠": [["twee", "multi", "multi"]], "2♥ > 2SA": [["twee", "strict", "strict"]], "2♥ > 3♣": [["twee", "strict", "strict"]], "2♥ > 3♦": [["twee", "strict", "strict"]], "2♥ > 2♠": [["twee", "strict", "strict"]], "2♥ > pas": [["twee", "strict", "strict"]], "2♥ > 2SA > 3♣": [["twee", "strict", "strict"]], "2♥ > 2SA > 3♦": [["twee", "strict", "strict"]], "2♥ > 2SA > 3♥": [["twee", "strict", "strict"]], "2♥ > 2SA > 3♠": [["twee", "strict", "strict"]], "2♥ > 2SA > 3SA": [["twee", "strict", "strict"]], "2♠ > 2SA": [["twee", "strict", "strict"]], "2♠ > 3♣": [["twee", "strict", "strict"]], "2♠ > 3♦": [["twee", "strict", "strict"]], "2♠ > 3♥": [["twee", "strict", "strict"]], "2♠ > pas": [["twee", "strict", "strict"]], "2♠ > 2SA > 3♣": [["twee", "strict", "strict"]], "2♠ > 2SA > 3♦": [["twee", "strict", "strict"]], "2♠ > 2SA > 3♠": [["twee", "strict", "strict"]], "2♠ > 2SA > 3♥": [["twee", "strict", "strict"]], "2♠ > 2SA > 3SA": [["twee", "strict", "strict"]], "1SA > 3♦ > 3♥": [["sa", "tweehoog", ""]], "1SA > 3♦ > 3♥ > 3SA": [["sa", "tweehoog", ""]], "1SA > 3♦ > 3♥ > 4♣": [["sa", "tweehoog", ""]], "1SA > 3♦ > 3♥ > 4♦": [["sa", "tweehoog", ""]], "1SA > 3♥ > 3♠": [["sa", "tweehoog", ""]], "1SA > 3♥ > 3♠ > 3SA": [["sa", "tweehoog", ""]], "1SA > 3♥ > 3♠ > 4♣": [["sa", "tweehoog", ""]], "1SA > 3♥ > 3♠ > 4♦": [["sa", "tweehoog", ""]], "1SA > 3♥ > 3♠ > 4♥": [["sa", "tweehoog", ""]], "1SA > 4SA > pas": [["sa", "gewoon1sa", ""], ["sa", "kwant", "azen"]], "1SA > 4SA > 6SA": [["sa", "gewoon1sa", ""], ["sa", "kwant", "azen"]], "1♥ > 1♠ > 2♠": [["hoog", "na1s", ""]], "1♥ > 1♠ > 2♥": [["hoog", "na1s", ""]], "1♥ > 1♠ > 3♥": [["hoog", "na1s", ""]], "1♥ > 1♠ > 2♣": [["hoog", "na1s", ""]], "1♥ > 1♠ > 2♦": [["hoog", "na1s", ""]], "1♥ > 1♠ > 1SA": [["hoog", "na1s", ""]], "1♥ > 1♠ > 3♠": [["hoog", "na1s", ""]], "1♥ > 1♠ > 4♠": [["hoog", "na1s", ""]], "1♥ > 1♠ > 3♣": [["hoog", "na1s", ""]], "1♥ > 1♠ > 3♦": [["hoog", "na1s", ""]], "1♣ > 1♥ > 2♥": [["laag", "naopen", ""]], "1♣ > 1♥ > 3♥": [["laag", "naopen", ""]], "1♣ > 1♥ > 4♥": [["laag", "naopen", ""]], "1♣ > 1♥ > 1SA": [["laag", "naopen", ""]], "1♣ > 1♥ > 2SA": [["laag", "naopen", ""]], "1♣ > 1♥ > 2♣": [["laag", "naopen", ""]], "1♣ > 1♥ > 3♣": [["laag", "naopen", ""]], "1♣ > 1♥ > 3SA": [["laag", "naopen", ""]], "1♣ > 1♥ > 1♠": [["laag", "naopen", ""]], "1♣ > 1♥ > 2♠": [["laag", "naopen", ""]], "1♣ > 1♥ > 2♦": [["laag", "naopen", ""]], "1♣ > 1♠ > 2♠": [["laag", "naopen", ""]], "1♣ > 1♠ > 3♠": [["laag", "naopen", ""]], "1♣ > 1♠ > 4♠": [["laag", "naopen", ""]], "1♣ > 1♠ > 1SA": [["laag", "naopen", ""]], "1♣ > 1♠ > 2SA": [["laag", "naopen", ""]], "1♣ > 1♠ > 2♣": [["laag", "naopen", ""]], "1♣ > 1♠ > 3♣": [["laag", "naopen", ""]], "1♣ > 1♠ > 3SA": [["laag", "naopen", ""]], "1♣ > 1♠ > 2♦": [["laag", "naopen", ""]], "1♣ > 1♠ > 2♥": [["laag", "naopen", ""]], "1♦ > 1♥ > 2♥": [["laag", "naopen", ""]], "1♦ > 1♥ > 3♥": [["laag", "naopen", ""]], "1♦ > 1♥ > 4♥": [["laag", "naopen", ""]], "1♦ > 1♥ > 1SA": [["laag", "naopen", ""]], "1♦ > 1♥ > 2SA": [["laag", "naopen", ""]], "1♦ > 1♥ > 2♦": [["laag", "naopen", ""]], "1♦ > 1♥ > 3♦": [["laag", "naopen", ""]], "1♦ > 1♥ > 3SA": [["laag", "naopen", ""]], "1♦ > 1♥ > 1♠": [["laag", "naopen", ""]], "1♦ > 1♥ > 2♠": [["laag", "naopen", ""]], "1♦ > 1♥ > 2♣": [["laag", "naopen", ""]], "1♦ > 1♠ > 2♠": [["laag", "naopen", ""]], "1♦ > 1♠ > 3♠": [["laag", "naopen", ""]], "1♦ > 1♠ > 4♠": [["laag", "naopen", ""]], "1♦ > 1♠ > 1SA": [["laag", "naopen", ""]], "1♦ > 1♠ > 2SA": [["laag", "naopen", ""]], "1♦ > 1♠ > 2♦": [["laag", "naopen", ""]], "1♦ > 1♠ > 3♦": [["laag", "naopen", ""]], "1♦ > 1♠ > 3SA": [["laag", "naopen", ""]], "1♦ > 1♠ > 2♣": [["laag", "naopen", ""]], "1♦ > 1♠ > 2♥": [["laag", "naopen", ""]], "1♣ > 1♦ > 1♥": [["laag", "naopen", ""]], "1♣ > 1♦ > 1♠": [["laag", "naopen", ""]], "1♣ > 1♦ > 1SA": [["laag", "naopen", ""]], "1♣ > 1♦ > 2♣": [["laag", "naopen", ""]], "1♣ > 1♦ > 3♣": [["laag", "naopen", ""]], "1♣ > 1♦ > 3SA": [["laag", "naopen", ""]], "1♦ > 2♣ > 2♦": [["laag", "naopen", ""]], "1♦ > 2♣ > 2♥": [["laag", "naopen", ""]], "1♦ > 2♣ > 2♠": [["laag", "naopen", ""]], "1♦ > 2♣ > 2SA": [["laag", "naopen", ""]], "1♦ > 2♣ > 3♦": [["laag", "naopen", ""]], "1♦ > 2♣ > 3SA": [["laag", "naopen", ""]], "2♣ > 2♦ > 2♥": [["twee", "tweeklaver", "tweeklaver"]], "2♣ > 2♦ > 2♠": [["twee", "tweeklaver", "tweeklaver"]], "1♣ > 1♥ > 2♥ > pas": [["laag", "nasteun", ""]], "1♣ > 1♥ > 2♥ > 3♥": [["laag", "nasteun", ""]], "1♣ > 1♥ > 2♥ > 4♥": [["laag", "nasteun", ""]], "1♣ > 1♥ > 2♥ > 3♥ > pas": [["laag", "nasteun", ""]], "1♣ > 1♥ > 2♥ > 3♥ > 4♥": [["laag", "nasteun", ""]], "1♣ > 1♠ > 2♠ > pas": [["laag", "nasteun", ""]], "1♣ > 1♠ > 2♠ > 3♠": [["laag", "nasteun", ""]], "1♣ > 1♠ > 2♠ > 4♠": [["laag", "nasteun", ""]], "1♣ > 1♠ > 2♠ > 3♠ > pas": [["laag", "nasteun", ""]], "1♣ > 1♠ > 2♠ > 3♠ > 4♠": [["laag", "nasteun", ""]], "1♦ > 1♥ > 2♥ > pas": [["laag", "nasteun", ""]], "1♦ > 1♥ > 2♥ > 3♥": [["laag", "nasteun", ""]], "1♦ > 1♥ > 2♥ > 4♥": [["laag", "nasteun", ""]], "1♦ > 1♥ > 2♥ > 3♥ > pas": [["laag", "nasteun", ""]], "1♦ > 1♥ > 2♥ > 3♥ > 4♥": [["laag", "nasteun", ""]], "1♦ > 1♠ > 2♠ > pas": [["laag", "nasteun", ""]], "1♦ > 1♠ > 2♠ > 3♠": [["laag", "nasteun", ""]], "1♦ > 1♠ > 2♠ > 4♠": [["laag", "nasteun", ""]], "1♦ > 1♠ > 2♠ > 3♠ > pas": [["laag", "nasteun", ""]], "1♦ > 1♠ > 2♠ > 3♠ > 4♠": [["laag", "nasteun", ""]], "2SA > 3♠ > 4♣ > 4SA > 5♣": [["sa", "sa2", "sa2"]], "2SA > 3♠ > 4♣ > 4SA > 5♦": [["sa", "sa2", "sa2"]], "2SA > 3♠ > 4♣ > 4SA > 5♥": [["sa", "sa2", "sa2"]], "2SA > 3♠ > 4♣ > 4SA > 5♠": [["sa", "sa2", "sa2"]], "2SA > 5SA > pas": [["sa", "sa2", "sa2"]], "2SA > 5SA > 6SA": [["sa", "sa2", "sa2"]], "1♣ > 1♥ > 1SA > 2♣ > 2♦": [["zonderfit", "twoway", "twoway"]], "1♣ > 1♥ > 1SA > 2♦ > 2SA > 3SA > pas": [["zonderfit", "twoway", "twoway"]], "1♣ > 1♠ > 1SA > 2♣ > 2♦": [["zonderfit", "twoway", "twoway"]], "1♣ > 1♠ > 1SA > 2♦ > 2SA > 3SA > pas": [["zonderfit", "twoway", "twoway"]], "1♦ > 1♥ > 1SA > 2♣ > 2♦": [["zonderfit", "twoway", "twoway"]], "1♦ > 1♥ > 1SA > 2♦ > 2SA > 3SA > pas": [["zonderfit", "twoway", "twoway"]], "1♦ > 1♠ > 1SA > 2♣ > 2♦": [["zonderfit", "twoway", "twoway"]], "1♦ > 1♠ > 1SA > 2♦ > 2SA > 3SA > pas": [["zonderfit", "twoway", "twoway"]], "1♥ > 2♥ > 2♠ > 3♥ > pas": [["hoog", "trial", "major"]], "1♥ > 2♥ > 2SA > 3♥ > pas": [["hoog", "trial", "major"]], "1♥ > 2♥ > 3♣ > 3♥ > pas": [["hoog", "trial", "major"]], "1♥ > 2♥ > 3♦ > 3♥ > pas": [["hoog", "trial", "major"]], "1SA > 2♣ > 3♣ > 3SA": [["sa", "stayman", "stayman"]], "1SA > 2♣ > 3♣ > 4♥": [["sa", "stayman", "stayman"]], "1SA > 2♣ > 3♥ > 3SA": [["sa", "stayman", "stayman"]], "1SA > 2♣ > 3♥ > 4♥": [["sa", "stayman", "stayman"]], "1♠ > 2♠ > 2SA > 3♠ > pas": [["hoog", "trial", "major"]], "1♠ > 2♠ > 3♣ > 3♠ > pas": [["hoog", "trial", "major"]], "1♠ > 2♠ > 3♦ > 3♠ > pas": [["hoog", "trial", "major"]], "1♠ > 2♠ > 3♥ > 3♠ > pas": [["hoog", "trial", "major"]], "1SA > 2♣ > 3♦ > 3SA": [["sa", "stayman", "stayman"]], "1SA > 2♣ > 3♦ > 4♠": [["sa", "stayman", "stayman"]], "1SA > 2♣ > 3♠ > 3SA": [["sa", "stayman", "stayman"]], "1SA > 2♣ > 3♠ > 4♠": [["sa", "stayman", "stayman"]], "1SA > 2♣ > 2♥ > 2♠ > 2SA > pas": [["sa", "stayman", "stayman"]], "1SA > 3♣ > 3SA > pas": [["sa", "niemeijer", "niemeijer"]], "1SA > 3♣ > 3♦ > 3♥ > 4♠": [["sa", "niemeijer", "niemeijer"]], "1SA > 3♣ > 3♦ > 3♥ > 3SA": [["sa", "niemeijer", "niemeijer"]], "1SA > 3♣ > 3♦ > 3♥ > 4♠ > pas": [["sa", "niemeijer", "niemeijer"]], "1SA > 3♣ > 3♦ > 3♥ > 3SA > pas": [["sa", "niemeijer", "niemeijer"]], "1SA > 3♣ > 3♦ > 3♠ > 4♥": [["sa", "niemeijer", "niemeijer"]], "1SA > 3♣ > 3♦ > 3♠ > 3SA": [["sa", "niemeijer", "niemeijer"]], "1SA > 3♣ > 3♦ > 3♠ > 4♥ > pas": [["sa", "niemeijer", "niemeijer"]], "1SA > 3♣ > 3♦ > 3♠ > 3SA > pas": [["sa", "niemeijer", "niemeijer"]], "1SA > 3♣ > 3♦ > 4♦ > 4♥": [["sa", "niemeijer", "niemeijer"]], "1SA > 3♣ > 3♦ > 4♦ > 4♠": [["sa", "niemeijer", "niemeijer"]], "1SA > 3♣ > 3♦ > 4♦ > 4♥ > pas": [["sa", "niemeijer", "niemeijer"]], "1SA > 3♣ > 3♦ > 4♦ > 4♠ > pas": [["sa", "niemeijer", "niemeijer"]], "2SA > 3♣ > 3SA > pas": [["sa", "niemeijer", "niemeijer"], ["sa", "sa2", "sa2"]], "2SA > 3♣ > 3♦ > 3♥ > 4♠": [["sa", "niemeijer", "niemeijer"], ["sa", "sa2", "sa2"]], "2SA > 3♣ > 3♦ > 3♥ > 3SA": [["sa", "niemeijer", "niemeijer"], ["sa", "sa2", "sa2"]], "2SA > 3♣ > 3♦ > 3♥ > 4♠ > pas": [["sa", "niemeijer", "niemeijer"], ["sa", "sa2", "sa2"]], "2SA > 3♣ > 3♦ > 3♥ > 3SA > pas": [["sa", "niemeijer", "niemeijer"], ["sa", "sa2", "sa2"]], "2SA > 3♣ > 3♦ > 3♠ > 4♥": [["sa", "niemeijer", "niemeijer"], ["sa", "sa2", "sa2"]], "2SA > 3♣ > 3♦ > 3♠ > 3SA": [["sa", "niemeijer", "niemeijer"], ["sa", "sa2", "sa2"]], "2SA > 3♣ > 3♦ > 3♠ > 4♥ > pas": [["sa", "niemeijer", "niemeijer"], ["sa", "sa2", "sa2"]], "2SA > 3♣ > 3♦ > 3♠ > 3SA > pas": [["sa", "niemeijer", "niemeijer"], ["sa", "sa2", "sa2"]], "2SA > 3♣ > 3♦ > 4♦ > 4♥": [["sa", "niemeijer", "niemeijer"], ["sa", "sa2", "sa2"]], "2SA > 3♣ > 3♦ > 4♦ > 4♠": [["sa", "niemeijer", "niemeijer"], ["sa", "sa2", "sa2"]], "2SA > 3♣ > 3♦ > 4♦ > 4♥ > pas": [["sa", "niemeijer", "niemeijer"], ["sa", "sa2", "sa2"]], "2SA > 3♣ > 3♦ > 4♦ > 4♠ > pas": [["sa", "niemeijer", "niemeijer"], ["sa", "sa2", "sa2"]], "2SA > 3♥ > 4♠": [["sa", "jacoby", "jacoby"], ["sa", "sa2", "sa2"]], "2SA > 3♥ > 3♠": [["sa", "jacoby", "jacoby"], ["sa", "sa2", "sa2"]], "2SA > 3♠ > 4♣": [["sa", "sa2", "sa2"]], "2♣ > 2♥ > pas": [["twee", "tweeklaver", "tweeklaver"]], "2♣ > 2♠ > pas": [["twee", "tweeklaver", "tweeklaver"]], "2♣ > 2♦ > 2♥ > pas": [["twee", "tweeklaver", "tweeklaver"]], "2♣ > 2♦ > 2♠ > pas": [["twee", "tweeklaver", "tweeklaver"]], "2♦ > 2♥ > 2♠ > pas": [["twee", "multi", "multi"]], "1♣ > 1♥ > 1SA > 2♥ > pas": [["zonderfit", "twoway", "twoway"]], "1♣ > 1♠ > 1SA > 2♠ > pas": [["zonderfit", "twoway", "twoway"]], "1♦ > 1♥ > 1SA > 2♥ > pas": [["zonderfit", "twoway", "twoway"]], "1♦ > 1♠ > 1SA > 2♠ > pas": [["zonderfit", "twoway", "twoway"]], "1♥ > 2♥ > 3♥ > pas": [["hoog", "trial", "major"]], "1♥ > 2♥ > 2SA > 4♥ > pas": [["hoog", "trial", "major"]], "1♥ > 2♥ > 2♠ > 4♥ > pas": [["hoog", "trial", "major"]], "1♥ > 2♥ > 3♣ > 4♥ > pas": [["hoog", "trial", "major"]], "1♥ > 2♥ > 3♦ > 4♥ > pas": [["hoog", "trial", "major"]], "1♠ > 2♠ > 3♠ > pas": [["hoog", "trial", "major"]], "1♠ > 2♠ > 2SA > 4♠ > pas": [["hoog", "trial", "major"]], "1♠ > 2♠ > 3♣ > 4♠ > pas": [["hoog", "trial", "major"]], "1♠ > 2♠ > 3♦ > 4♠ > pas": [["hoog", "trial", "major"]], "1♠ > 2♠ > 3♥ > 4♠ > pas": [["hoog", "trial", "major"]], "1SA > 2♦ > 2♥ > 4♥ > pas": [["sa", "jacoby", "jacoby"]], "1SA > 2♥ > 2♠ > 4♠ > pas": [["sa", "jacoby", "jacoby"]], "2SA > 3SA > pas": [["sa", "sa2", "sa2"]], "2SA > 3♠ > 4♣ > 4♦ > pas": [["sa", "sa2", "sa2"]], "2SA > 3♣ > 3♦ > 3SA > pas": [["sa", "niemeijer", "niemeijer"], ["sa", "sa2", "sa2"]], "2♣ > 3♣ > pas": [["twee", "tweeklaver", "tweeklaver"]], "2♣ > 3♦ > pas": [["twee", "tweeklaver", "tweeklaver"]], "2♣ > 2♦ > 4♥ > pas": [["twee", "tweeklaver", "tweeklaver"]], "2♣ > 2♦ > 4♠ > pas": [["twee", "tweeklaver", "tweeklaver"]], "2♣ > 2♥ > 4♥ > pas": [["twee", "tweeklaver", "tweeklaver"]], "2♣ > 2♥ > 4♠ > pas": [["twee", "tweeklaver", "tweeklaver"]], "2♣ > 2♠ > 4♥ > pas": [["twee", "tweeklaver", "tweeklaver"]], "2♣ > 2♠ > 4♠ > pas": [["twee", "tweeklaver", "tweeklaver"]], "2♥ > 2♠ > pas": [["twee", "strict", "strict"]], "2♥ > 3♣ > pas": [["twee", "strict", "strict"]], "2♥ > 3♦ > pas": [["twee", "strict", "strict"]], "2♥ > 4♥ > pas": [["twee", "strict", "strict"]], "2♠ > 3♣ > pas": [["twee", "strict", "strict"]], "2♠ > 3♦ > pas": [["twee", "strict", "strict"]], "2♠ > 3♥ > pas": [["twee", "strict", "strict"]], "2♠ > 4♠ > pas": [["twee", "strict", "strict"]], "1SA > 2♣ > 2♦ > 2SA > 3SA > pas": [["sa", "stayman", "stayman"]], "1SA > 2♣ > 2♥ > 2SA > 3SA > pas": [["sa", "stayman", "stayman"]], "1SA > 2♣ > 2♠ > 2SA > 3SA > pas": [["sa", "stayman", "stayman"]], "1SA > 2♣ > 2♥ > 2♠ > 3SA > pas": [["sa", "stayman", "stayman"]], "1SA > 2♣ > 2♥ > 2♠ > 4♠ > pas": [["sa", "stayman", "stayman"]], "1♣ > 1♥ > 2♥ > 4♥ > pas": [["laag", "nasteun", ""]], "1♣ > 1♥ > 2♥ > 3♥ > 4♥ > pas": [["laag", "nasteun", ""]], "1♣ > 1♠ > 2♠ > 4♠ > pas": [["laag", "nasteun", ""]], "1♣ > 1♠ > 2♠ > 3♠ > 4♠ > pas": [["laag", "nasteun", ""]], "1♦ > 1♥ > 2♥ > 4♥ > pas": [["laag", "nasteun", ""]], "1♦ > 1♥ > 2♥ > 3♥ > 4♥ > pas": [["laag", "nasteun", ""]], "1♦ > 1♠ > 2♠ > 4♠ > pas": [["laag", "nasteun", ""]], "1♦ > 1♠ > 2♠ > 3♠ > 4♠ > pas": [["laag", "nasteun", ""]], "1♥ > 2♥ > 4♥ > pas": [["hoog", "trial", "major"]], "1♠ > 2♠ > 4♠ > pas": [["hoog", "trial", "major"]], "2♦ > 2♠ > 4♥ > pas": [["twee", "multi", "multi"]], "1SA > 2♣ > 3♣ > 3♥ > pas": [["sa", "stayman", "stayman"]], "1SA > 2♣ > 3♣ > 3SA > pas": [["sa", "stayman", "stayman"]], "1SA > 2♣ > 3♣ > 4♥ > pas": [["sa", "stayman", "stayman"]], "1SA > 2♣ > 3♦ > 3♠ > pas": [["sa", "stayman", "stayman"]], "1SA > 2♣ > 3♦ > 3SA > pas": [["sa", "stayman", "stayman"]], "1SA > 2♣ > 3♦ > 4♠ > pas": [["sa", "stayman", "stayman"]], "1SA > 2♣ > 3♥ > 3SA > pas": [["sa", "stayman", "stayman"]], "1SA > 2♣ > 3♥ > 4♥ > pas": [["sa", "stayman", "stayman"]], "1SA > 2♣ > 3♠ > 3SA > pas": [["sa", "stayman", "stayman"]], "1SA > 2♣ > 3♠ > 4♠ > pas": [["sa", "stayman", "stayman"]], "2SA > 3♠ > 4♣ > 4♥ > 5♣ > pas": [["sa", "sa2", "sa2"]], "2SA > 3♠ > 4♣ > 4♥ > 6♣ > pas": [["sa", "sa2", "sa2"]], "(1♣) > dbl": [["tegen1", "infodbl", "infodbl"]], "(1♣) > 1SA": [["tegen1", "raptor", "raptor"]], "(1♣) > 1♦": [["tegen1", "gewoonvolg", ""]], "(1♣) > 1♥": [["tegen1", "gewoonvolg", ""]], "(1♣) > 1♠": [["tegen1", "gewoonvolg", ""]], "(1♦) > dbl": [["tegen1", "infodbl", "infodbl"]], "(1♦) > 1SA": [["tegen1", "raptor", "raptor"]], "(1♦) > 2♣": [["tegen1", "gewoonvolg", ""]], "(1♦) > 1♥": [["tegen1", "gewoonvolg", ""]], "(1♦) > 1♠": [["tegen1", "gewoonvolg", ""]], "(1♥) > dbl": [["tegen1", "infodbl", "infodbl"]], "(1♥) > 1SA": [["tegen1", "raptor", "raptor"]], "(1♥) > 2♣": [["tegen1", "gewoonvolg", ""]], "(1♥) > 2♦": [["tegen1", "gewoonvolg", ""]], "(1♥) > 1♠": [["tegen1", "gewoonvolg", ""]], "(1♠) > dbl": [["tegen1", "infodbl", "infodbl"]], "(1♠) > 1SA": [["tegen1", "raptor", "raptor"]], "(1♠) > 2♣": [["tegen1", "gewoonvolg", ""]], "(1♠) > 2♦": [["tegen1", "gewoonvolg", ""]], "(1♠) > 2♥": [["tegen1", "gewoonvolg", ""]], "(1SA sterk) > 2♣": [["tegenbijz", "landy", "landy"]], "(1SA sterk) > 2♦": [["tegenbijz", "landy", "landy"]], "(1SA sterk) > 2♥": [["tegenbijz", "landy", "landy"]], "(1SA sterk) > 2♠": [["tegenbijz", "landy", "landy"]], "(1SA sterk) > 2SA": [["tegenbijz", "landy", "landy"]], "(1SA sterk) > dbl": [["tegenbijz", "landy", "landy"]], "(1SA sterk) > pas": [["tegenbijz", "landy", "landy"]], "(2♦ zwak) > dbl": [["tegenbijz", "zwak2", "zwak2"]], "(2♦ zwak) > 2SA": [["tegenbijz", "zwak2", "zwak2"]], "(2♦ zwak) > 3♣": [["tegenbijz", "zwak2", "zwak2"]], "(2♦ zwak) > 4♦": [["tegenbijz", "zwak2", "zwak2"]], "(2♦ zwak) > 2♥": [["tegenbijz", "zwak2", "zwak2"]], "(2♦ zwak) > 3♥": [["tegenbijz", "zwak2", "zwak2"]], "(2♦ zwak) > 2♠": [["tegenbijz", "zwak2", "zwak2"]], "(2♦ zwak) > 3♠": [["tegenbijz", "zwak2", "zwak2"]], "(2♥) > dbl": [["tegenbijz", "zwak2", "zwak2"]], "(2♥) > 2SA": [["tegenbijz", "zwak2", "zwak2"]], "(2♥) > 3♣": [["tegenbijz", "zwak2", "zwak2"]], "(2♥) > 3♦": [["tegenbijz", "zwak2", "zwak2"]], "(2♥) > 4♣": [["tegenbijz", "zwak2", "zwak2"]], "(2♥) > 4♦": [["tegenbijz", "zwak2", "zwak2"]], "(2♥) > 4♥": [["tegenbijz", "zwak2", "zwak2"]], "(2♥) > 2♠": [["tegenbijz", "zwak2", "zwak2"]], "(2♥) > 3♠": [["tegenbijz", "zwak2", "zwak2"]], "(2♠) > dbl": [["tegenbijz", "zwak2", "zwak2"]], "(2♠) > 2SA": [["tegenbijz", "zwak2", "zwak2"]], "(2♠) > 3♣": [["tegenbijz", "zwak2", "zwak2"]], "(2♠) > 3♦": [["tegenbijz", "zwak2", "zwak2"]], "(2♠) > 3♥": [["tegenbijz", "zwak2", "zwak2"]], "(2♠) > 4♣": [["tegenbijz", "zwak2", "zwak2"]], "(2♠) > 4♦": [["tegenbijz", "zwak2", "zwak2"]], "(2♠) > 4♠": [["tegenbijz", "zwak2", "zwak2"]], "(1♣) > dbl > 1♦": [["tegen1", "infodbl", "infodbl"]], "(1♣) > dbl > 1♥": [["tegen1", "infodbl", "infodbl"]], "(1♣) > dbl > 1♠": [["tegen1", "infodbl", "infodbl"]], "(1♣) > dbl > 1♦ > pas": [["tegen1", "infodbl", "infodbl"]], "(1♣) > dbl > 1♥ > pas": [["tegen1", "infodbl", "infodbl"]], "(1♣) > dbl > 1♠ > pas": [["tegen1", "infodbl", "infodbl"]], "(1♦) > dbl > 2♣": [["tegen1", "infodbl", "infodbl"]], "(1♦) > dbl > 1♥": [["tegen1", "infodbl", "infodbl"]], "(1♦) > dbl > 1♠": [["tegen1", "infodbl", "infodbl"]], "(1♦) > dbl > 2♣ > pas": [["tegen1", "infodbl", "infodbl"]], "(1♦) > dbl > 1♥ > pas": [["tegen1", "infodbl", "infodbl"]], "(1♦) > dbl > 1♠ > pas": [["tegen1", "infodbl", "infodbl"]], "(1♥) > dbl > 2♣": [["tegen1", "infodbl", "infodbl"]], "(1♥) > dbl > 2♦": [["tegen1", "infodbl", "infodbl"]], "(1♥) > dbl > 1♠": [["tegen1", "infodbl", "infodbl"]], "(1♥) > dbl > 2♣ > pas": [["tegen1", "infodbl", "infodbl"]], "(1♥) > dbl > 2♦ > pas": [["tegen1", "infodbl", "infodbl"]], "(1♥) > dbl > 1♠ > pas": [["tegen1", "infodbl", "infodbl"]], "(1♠) > dbl > 2♣": [["tegen1", "infodbl", "infodbl"]], "(1♠) > dbl > 2♦": [["tegen1", "infodbl", "infodbl"]], "(1♠) > dbl > 2♥": [["tegen1", "infodbl", "infodbl"]], "(1♠) > dbl > 2♣ > pas": [["tegen1", "infodbl", "infodbl"]], "(1♠) > dbl > 2♦ > pas": [["tegen1", "infodbl", "infodbl"]], "(1♠) > dbl > 2♥ > pas": [["tegen1", "infodbl", "infodbl"]], "(1♣) > 1♦ > pas": [["tegen1", "navolg", ""]], "(1♣) > 1♥ > pas": [["tegen1", "navolg", ""]], "(1♣) > 1♠ > pas": [["tegen1", "navolg", ""]], "(1♦) > 1♥ > pas": [["tegen1", "navolg", ""]], "(1♦) > 1♠ > pas": [["tegen1", "navolg", ""]], "(1♥) > 1♠ > pas": [["tegen1", "navolg", ""]], "(1♣) > 1SA > 2♦ > pas": [["tegen1", "raptor", "raptor"]], "(1♣) > 1SA > 2♥ > pas": [["tegen1", "raptor", "raptor"]], "(1♣) > 1SA > 2♥ > 2♠": [["tegen1", "raptor", "raptor"]], "(1♣) > 1SA > 2♥ > 2♠ > pas": [["tegen1", "raptor", "raptor"]], "(1♣) > 1SA > 2♦": [["tegen1", "raptor", "raptor"]], "(1♣) > 1SA > 2♥": [["tegen1", "raptor", "raptor"]], "(1♦) > 1SA > 2♣ > pas": [["tegen1", "raptor", "raptor"]], "(1♦) > 1SA > 2♥ > pas": [["tegen1", "raptor", "raptor"]], "(1♦) > 1SA > 2♥ > 2♠": [["tegen1", "raptor", "raptor"]], "(1♦) > 1SA > 2♥ > 2♠ > pas": [["tegen1", "raptor", "raptor"]], "(1♦) > 1SA > 2♣": [["tegen1", "raptor", "raptor"]], "(1♦) > 1SA > 2♥": [["tegen1", "raptor", "raptor"]], "(1♥) > 1SA > 2♠ > pas": [["tegen1", "raptor", "raptor"]], "(1♥) > 1SA > 2♣ > pas": [["tegen1", "raptor", "raptor"]], "(1♥) > 1SA > 2♣ > 2♦": [["tegen1", "raptor", "raptor"]], "(1♥) > 1SA > 2♣ > 2♦ > pas": [["tegen1", "raptor", "raptor"]], "(1♥) > 1SA > 2♠": [["tegen1", "raptor", "raptor"]], "(1♥) > 1SA > 2♣": [["tegen1", "raptor", "raptor"]], "(1♠) > 1SA > 2♥ > pas": [["tegen1", "raptor", "raptor"]], "(1♠) > 1SA > 2♣ > pas": [["tegen1", "raptor", "raptor"]], "(1♠) > 1SA > 2♣ > 2♦": [["tegen1", "raptor", "raptor"]], "(1♠) > 1SA > 2♣ > 2♦ > pas": [["tegen1", "raptor", "raptor"]], "(1♠) > 1SA > 2♥": [["tegen1", "raptor", "raptor"]], "(1♠) > 1SA > 2♣": [["tegen1", "raptor", "raptor"]], "(1SA sterk) > 2♣ > 2♥": [["tegenbijz", "landy", "landy"]], "(1SA sterk) > 2♣ > 2♠": [["tegenbijz", "landy", "landy"]], "(1SA sterk) > 2♣ > 2♦": [["tegenbijz", "landy", "landy"]], "(1SA sterk) > 2♣ > 3♥": [["tegenbijz", "landy", "landy"]], "(1SA sterk) > 2♣ > 3♠": [["tegenbijz", "landy", "landy"]], "(1SA sterk) > 2♣ > 2♦ > 2♥": [["tegenbijz", "landy", "landy"]], "(1SA sterk) > 2♣ > 2♦ > 2♠": [["tegenbijz", "landy", "landy"]], "(1SA sterk) > 2♣ > 2♥ > pas": [["tegenbijz", "landy", "landy"]], "(1SA sterk) > 2♣ > 2♦ > 2♥ > pas": [["tegenbijz", "landy", "landy"]], "(1SA sterk) > 2♣ > 2♠ > pas": [["tegenbijz", "landy", "landy"]], "(1SA sterk) > 2♣ > 2♦ > 2♠ > pas": [["tegenbijz", "landy", "landy"]], "(1SA sterk) > 2♦ > 2♥": [["tegenbijz", "landy", "landy"]], "(1SA sterk) > 2♦ > 2♠": [["tegenbijz", "landy", "landy"]], "(1SA sterk) > 2♦ > 2SA": [["tegenbijz", "landy", "landy"]], "(1SA sterk) > 2♦ > 2♥ > pas": [["tegenbijz", "landy", "landy"]], "(1SA sterk) > 2♦ > 2♥ > 2♠": [["tegenbijz", "landy", "landy"]], "(1SA sterk) > 2♦ > 2♥ > 2♠ > pas": [["tegenbijz", "landy", "landy"]], "(1SA sterk) > 2♦ > 2♠ > pas": [["tegenbijz", "landy", "landy"]], "(1SA sterk) > 2♥ > pas": [["tegenbijz", "landy", "landy"]], "(1SA sterk) > 2♥ > 3♥": [["tegenbijz", "landy", "landy"]], "(1SA sterk) > 2♥ > 2SA": [["tegenbijz", "landy", "landy"]], "(1SA sterk) > 2♥ > 3♣": [["tegenbijz", "landy", "landy"]], "(1SA sterk) > 2♥ > 3♣ > pas": [["tegenbijz", "landy", "landy"]], "(1SA sterk) > 2♥ > 3♣ > 3♦": [["tegenbijz", "landy", "landy"]], "(1SA sterk) > 2♥ > 3♣ > 3♦ > pas": [["tegenbijz", "landy", "landy"]], "(1SA sterk) > 2♠ > pas": [["tegenbijz", "landy", "landy"]], "(1SA sterk) > 2♠ > 3♠": [["tegenbijz", "landy", "landy"]], "(1SA sterk) > 2♠ > 2SA": [["tegenbijz", "landy", "landy"]], "(1SA sterk) > 2♠ > 3♣": [["tegenbijz", "landy", "landy"]], "(1SA sterk) > 2♠ > 3♣ > pas": [["tegenbijz", "landy", "landy"]], "(1SA sterk) > 2♠ > 3♣ > 3♦": [["tegenbijz", "landy", "landy"]], "(1SA sterk) > 2♠ > 3♣ > 3♦ > pas": [["tegenbijz", "landy", "landy"]], "(1SA sterk) > 2SA > 3♣": [["tegenbijz", "landy", "landy"]], "(1SA sterk) > 2SA > 3♦": [["tegenbijz", "landy", "landy"]], "(1SA sterk) > 2SA > 3♣ > pas": [["tegenbijz", "landy", "landy"]], "(1SA sterk) > 2SA > 3♦ > pas": [["tegenbijz", "landy", "landy"]], "(2♦ zwak) > dbl > 2♥": [["tegenbijz", "zwak2", "zwak2"]], "(2♦ zwak) > dbl > 2♠": [["tegenbijz", "zwak2", "zwak2"]], "(2♦ zwak) > dbl > 2SA": [["tegenbijz", "zwak2", "zwak2"]], "(2♦ zwak) > dbl > 3♣": [["tegenbijz", "zwak2", "zwak2"]], "(2♦ zwak) > dbl > 3♥": [["tegenbijz", "zwak2", "zwak2"]], "(2♦ zwak) > dbl > 3♠": [["tegenbijz", "zwak2", "zwak2"]], "(2♦ zwak) > dbl > 3SA": [["tegenbijz", "zwak2", "zwak2"]], "(2♦ zwak) > dbl > 2♥ > pas": [["tegenbijz", "zwak2", "zwak2"]], "(2♦ zwak) > dbl > 2♠ > pas": [["tegenbijz", "zwak2", "zwak2"]], "(2♦ zwak) > dbl > 3SA > pas": [["tegenbijz", "zwak2", "zwak2"]], "(2♦ zwak) > dbl > 2SA > 3♣": [["tegenbijz", "zwak2", "zwak2"]], "(2♦ zwak) > dbl > 2SA > 3♣ > pas": [["tegenbijz", "zwak2", "zwak2"]], "(2♦ zwak) > dbl > 2SA > 3♣ > 3SA": [["tegenbijz", "zwak2", "zwak2"]], "(2♦ zwak) > dbl > 2SA > 3♣ > 3SA > pas": [["tegenbijz", "zwak2", "zwak2"]], "(2♦ zwak) > 2♥ > pas": [["tegenbijz", "zwak2", "zwak2"]], "(2♦ zwak) > 2♥ > 2SA": [["tegenbijz", "zwak2", "zwak2"]], "(2♦ zwak) > 2♥ > 3SA": [["tegenbijz", "zwak2", "zwak2"]], "(2♦ zwak) > 2♥ > 3SA > pas": [["tegenbijz", "zwak2", "zwak2"]], "(2♦ zwak) > 2♠ > pas": [["tegenbijz", "zwak2", "zwak2"]], "(2♦ zwak) > 2♠ > 2SA": [["tegenbijz", "zwak2", "zwak2"]], "(2♦ zwak) > 2♠ > 3SA": [["tegenbijz", "zwak2", "zwak2"]], "(2♦ zwak) > 2♠ > 3SA > pas": [["tegenbijz", "zwak2", "zwak2"]], "(2♥) > dbl > 2♠": [["tegenbijz", "zwak2", "zwak2"]], "(2♥) > dbl > 2SA": [["tegenbijz", "zwak2", "zwak2"]], "(2♥) > dbl > 3♣": [["tegenbijz", "zwak2", "zwak2"]], "(2♥) > dbl > 3♦": [["tegenbijz", "zwak2", "zwak2"]], "(2♥) > dbl > 3♠": [["tegenbijz", "zwak2", "zwak2"]], "(2♥) > dbl > 3SA": [["tegenbijz", "zwak2", "zwak2"]], "(2♥) > dbl > 2♠ > pas": [["tegenbijz", "zwak2", "zwak2"]], "(2♥) > dbl > 3SA > pas": [["tegenbijz", "zwak2", "zwak2"]], "(2♥) > dbl > 2SA > 3♣": [["tegenbijz", "zwak2", "zwak2"]], "(2♥) > dbl > 2SA > 3♣ > pas": [["tegenbijz", "zwak2", "zwak2"]], "(2♥) > dbl > 2SA > 3♣ > 3♦": [["tegenbijz", "zwak2", "zwak2"]], "(2♥) > dbl > 2SA > 3♣ > 3SA": [["tegenbijz", "zwak2", "zwak2"]], "(2♥) > dbl > 2SA > 3♣ > 3♦ > pas": [["tegenbijz", "zwak2", "zwak2"]], "(2♥) > dbl > 2SA > 3♣ > 3SA > pas": [["tegenbijz", "zwak2", "zwak2"]], "(2♥) > 2♠ > pas": [["tegenbijz", "zwak2", "zwak2"]], "(2♥) > 2♠ > 2SA": [["tegenbijz", "zwak2", "zwak2"]], "(2♥) > 2♠ > 3SA": [["tegenbijz", "zwak2", "zwak2"]], "(2♥) > 2♠ > 3SA > pas": [["tegenbijz", "zwak2", "zwak2"]], "(2♠) > dbl > 2SA": [["tegenbijz", "zwak2", "zwak2"]], "(2♠) > dbl > 3♣": [["tegenbijz", "zwak2", "zwak2"]], "(2♠) > dbl > 3♦": [["tegenbijz", "zwak2", "zwak2"]], "(2♠) > dbl > 3♥": [["tegenbijz", "zwak2", "zwak2"]], "(2♠) > dbl > 3SA": [["tegenbijz", "zwak2", "zwak2"]], "(2♠) > dbl > 3SA > pas": [["tegenbijz", "zwak2", "zwak2"]], "(2♠) > dbl > 2SA > 3♣": [["tegenbijz", "zwak2", "zwak2"]], "(2♠) > dbl > 2SA > 3♣ > pas": [["tegenbijz", "zwak2", "zwak2"]], "(2♠) > dbl > 2SA > 3♣ > 3♦": [["tegenbijz", "zwak2", "zwak2"]], "(2♠) > dbl > 2SA > 3♣ > 3♥": [["tegenbijz", "zwak2", "zwak2"]], "(2♠) > dbl > 2SA > 3♣ > 3SA": [["tegenbijz", "zwak2", "zwak2"]], "(2♠) > dbl > 2SA > 3♣ > 3♦ > pas": [["tegenbijz", "zwak2", "zwak2"]], "(2♠) > dbl > 2SA > 3♣ > 3♥ > pas": [["tegenbijz", "zwak2", "zwak2"]], "(2♠) > dbl > 2SA > 3♣ > 3SA > pas": [["tegenbijz", "zwak2", "zwak2"]]},stop=["c:inverted", "c:relay", "t:hoog/na1s", "t:hoog/relay", "t:laag/inverted", "t:laag/invertedna", "t:sa/tweehoog"];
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
