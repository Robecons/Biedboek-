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
const f57=(h_,M_="♥")=>(h_.n(M_)>=4);
const f58=(h_,fit_=f57)=>!waar(fit_(h_));
const f59=(h_,g_=f56)=>(f58(h_) && g_(h_));
const f60=(h_)=>((gelijk(h_.S,4)) && (h_.H<4) && (h_.p>=8));
const f61=(h_)=>(f3(h_) && (h_.p>=8));
const f62=(h_)=>plus(h_.p,som((()=>{const u=[];for(const x_ of h_.l)u.push(haal({[2]:1,[1]:2,[0]:3},x_,0));return u})()));
const f63=(h_,M_,n_)=>max(0,(plus(h_.n(M_),n_)-8));
const f64=(h_,M_,n_)=>plus(f62(h_),f63(h_,M_,n_));
const f65=(h_,M_="♥")=>f64(h_,M_,4);
const f66=(h_,T_=f65,fit_=f57)=>(fit_(h_) && (T_(h_)<=7));
const f67=(h_,w_,x_=0)=>{var n_=(()=>{const u=[];for(const [k_,a_] of [[2,"een doubleton"],[1,"een singleton"],[0,"een renonce"]])u.push([som((()=>{const u=[];for(const x_ of h_.l)u.push((gelijk(x_,k_)));return u})()),a_]);return u})();var t_=lijst((()=>{const u=[];for(const [c_,a_] of n_)if(waar(c_))u.push(op({[1]:a_,[2]:plus(a_.replaceAll("een ","twee "),"s"),[3]:plus(a_.replaceAll("een ","drie "),"s")},c_));return u})()).join(" en ");if(waar(x_)){var u_=plus([x_," voor "].join(''),((gelijk(x_,1))?"je extra troef":"je extra troeven"));return plus(plus(plus(plus(["Je telt ",h_.p," pt. plus "].join(''),(waar(t_)?[(f62(h_)-h_.p)," voor ",t_," en "].join(''):"")),u_),[", dus ",plus(f62(h_),x_)," pt. "].join('')),w_);}return plus((waar(t_)?["Je telt ",h_.p," pt. plus ",(f62(h_)-h_.p)," voor ",t_,", dus ",f62(h_)," pt. "].join(''):["Je hebt geen doubleton, singleton of renonce, dus het blijft ",h_.p," pt. "].join('')),w_);};
const f68=(h_)=>f67(h_,"t/m 7 pt.: je speelt 2♥.",f63(h_,"♥",4));
const f69=(h_,T_=f65,fit_=f57)=>(fit_(h_) && (8<=T_(h_) && T_(h_)<=9));
const f70=(h_)=>f67(h_,"Fit in ♥ met 8-9 pt.: inviteren.",f63(h_,"♥",4));
const f71=(h_,T_=f65,fit_=f57)=>(fit_(h_) && (T_(h_)>=10));
const f72=(h_)=>f67(h_,"Fit in ♥ en vanaf 10 pt.: de manche.",f63(h_,"♥",4));
const f73=(h_,M_="♠")=>(h_.n(M_)>=4);
const f74=(h_,fit_=f73)=>!waar(fit_(h_));
const f75=(h_,g_=f56)=>(f74(h_) && g_(h_));
const f76=(h_)=>((h_.S<4) && (h_.p>=8));
const f77=(h_,M_="♠")=>f64(h_,M_,4);
const f78=(h_,T_=f77,fit_=f73)=>(fit_(h_) && (T_(h_)<=7));
const f79=(h_)=>f67(h_,"t/m 7 pt.: je speelt 2♠.",f63(h_,"♠",4));
const f80=(h_,T_=f77,fit_=f73)=>(fit_(h_) && (8<=T_(h_) && T_(h_)<=9));
const f81=(h_)=>f67(h_,"Fit in ♠ met 8-9 pt.: inviteren.",f63(h_,"♠",4));
const f82=(h_,T_=f77,fit_=f73)=>(fit_(h_) && (T_(h_)>=10));
const f83=(h_)=>f67(h_,"Fit in ♠ en vanaf 10 pt.: de manche.",f63(h_,"♠",4));
const f84=(h_,f_=f3)=>(f42(h_) && f_(h_));
const f85=(h_)=>(h_.p<=15);
const f86=(h_)=>(gelijk(h_.p,17));
const f87=(h_,f_=f47)=>(f42(h_) && f_(h_));
const f88=(h_,f_=f48)=>(f42(h_) && f_(h_));
const f89=(h_)=>(f42(h_) && (gelijk(h_.H,4)));
const f90=(h_)=>((h_.S<4) && f85(h_));
const f91=(h_)=>((h_.S<4) && f86(h_));
const f92=(h_)=>f64(h_,"♠",4);
const f93=(h_,T_=f92)=>((gelijk(h_.S,4)) && (T_(h_)<=15));
const f94=(h_)=>f67(h_,"4 krt. ♠ mee en hooguit 15 pt.: passen op de fit.",f63(h_,"♠",4));
const f95=(h_,T_=f92)=>((gelijk(h_.S,4)) && (T_(h_)>=17));
const f96=(h_)=>f67(h_,"4 krt. ♠ mee en vanaf 16 pt.: de manche in ♠.",f63(h_,"♠",4));
const f97=(h_,M_="♥")=>((gelijk(h_.n(M_),4)) && (gelijk(h_.p,17)));
const f98=(h_,M_="♥")=>!((gelijk(h_.n(M_),4)) && (gelijk(h_.p,17)));
const f99=(h_)=>((h_.p<=14) && (som((()=>{const u=[];for(const x_ of h_.l)u.push((x_>=5));return u})())<=1) && (max(h_.l)<=7));
const f100=(h_,M_="♥")=>(f99(h_) && (5<=h_.n(M_) && h_.n(M_)<=6) && (h_.n(op({"♥":"♠","♠":"♥"},M_))<4));
const f101=(h_)=>(f100(h_) || ((gelijk(h_.p,15)) && (gelijk(h_.n("♥"),5)) && (h_.n(op({"♥":"♠","♠":"♥"},"♥"))<4) && (op(h_.q,1)<5)));
const f102=(h_)=>(h_.p<=7);
const f103=(h_,M_="♥")=>(gelijk(h_.n(M_),6));
const f104=(h_,zes_=f103)=>!waar(zes_(h_));
const f105=(h_,g_=f102)=>(f104(h_) && g_(h_));
const f106=(h_,M_="♥")=>((gelijk(h_.n(M_),5)) && (8<=h_.p && h_.p<=9));
const f107=(h_,M_="♥")=>((gelijk(h_.n(M_),5)) && (h_.p>=10));
const f108=(h_,M_="♥")=>f64(h_,M_,2);
const f109=(h_,T_=f108,zes_=f103)=>(zes_(h_) && (T_(h_)<=7));
const f110=(h_)=>f67(h_,"t/m 7 pt. was de transfer genoeg: je past.",f63(h_,"♥",2));
const f111=(h_,T_=f108,zes_=f103)=>(zes_(h_) && (8<=T_(h_) && T_(h_)<=9));
const f112=(h_)=>f67(h_,"6 krt. ♥ en 8-9 pt.: inviteren in je eigen kleur.",f63(h_,"♥",2));
const f113=(h_,T_=f108,zes_=f103)=>(zes_(h_) && (T_(h_)>=10));
const f114=(h_)=>f67(h_,"Met een 6 krt. en vanaf 10 pt. bied je de manche: partner heeft minstens 2 kaarten mee.",f63(h_,"♥",2));
const f115=(h_,M_="♠")=>((gelijk(h_.n(M_),4)) && (gelijk(h_.p,17)));
const f116=(h_,M_="♠")=>!((gelijk(h_.n(M_),4)) && (gelijk(h_.p,17)));
const f117=(h_,M_="♠")=>(f99(h_) && (5<=h_.n(M_) && h_.n(M_)<=6) && (h_.n(op({"♥":"♠","♠":"♥"},M_))<4));
const f118=(h_)=>(f117(h_) || ((gelijk(h_.p,15)) && (gelijk(h_.n("♠"),5)) && (h_.n(op({"♥":"♠","♠":"♥"},"♠"))<4) && (op(h_.q,1)<5)));
const f119=(h_,M_="♠")=>(gelijk(h_.n(M_),6));
const f120=(h_,zes_=f119)=>!waar(zes_(h_));
const f121=(h_,g_=f102)=>(f120(h_) && g_(h_));
const f122=(h_,M_="♠")=>((gelijk(h_.n(M_),5)) && (8<=h_.p && h_.p<=9));
const f123=(h_,M_="♠")=>((gelijk(h_.n(M_),5)) && (h_.p>=10));
const f124=(h_,M_="♠")=>f64(h_,M_,2);
const f125=(h_,T_=f124,zes_=f119)=>(zes_(h_) && (T_(h_)<=7));
const f126=(h_)=>f67(h_,"t/m 7 pt. was de transfer genoeg: je past.",f63(h_,"♠",2));
const f127=(h_,T_=f124,zes_=f119)=>(zes_(h_) && (8<=T_(h_) && T_(h_)<=9));
const f128=(h_)=>f67(h_,"6 krt. ♠ en 8-9 pt.: inviteren in je eigen kleur.",f63(h_,"♠",2));
const f129=(h_,T_=f124,zes_=f119)=>(zes_(h_) && (T_(h_)>=10));
const f130=(h_)=>f67(h_,"Met een 6 krt. en vanaf 10 pt. bied je de manche: partner heeft minstens 2 kaarten mee.",f63(h_,"♠",2));
const f131=(h_,s_)=>((h_.n(s_)>=3) && waar(snij(uniek(h_.k(s_)),uniek("AHV"))));
const f132=(h_)=>f131(h_,"♣");
const f133=(h_)=>!waar(f131(h_,"♣"));
const f134=(h_)=>f131(h_,"♦");
const f135=(h_)=>!waar(f131(h_,"♦"));
const f136=(h_)=>(gelijk(h_.H,5));
const f137=(h_)=>(gelijk(h_.S,5));
const f138=(h_)=>f1(h_);
const f139=(h_)=>(f99(h_) && (h_.p>=10) && f1(h_) && (max(h_.l)<6));
const f140=(h_)=>((gelijk(h_.H,4)) && (h_.S<4));
const f141=(h_)=>(gelijk(h_.S,h_.H) && gelijk(h_.H,4));
const f142=(h_)=>((20<=h_.p && h_.p<=22) && ((h_.bal && !((max(h_.S,h_.H)>=5) && (min(h_.S,h_.H)>=4))) || (waar(true) && f41(h_))));
const f143=(h_)=>((5<=h_.p && h_.p<=9) && (max(h_.S,h_.H)<5) && (max(h_.l)<((waar(true) && (h_.p<=7))?7:6)));
const f144=(h_)=>(waar(true) && (max(h_.l)>=6) && (h_.p>=8));
const f145=(h_)=>((h_.p<=11) && (som((()=>{const u=[];for(const x_ of h_.l)u.push((x_>=5));return u})())<=1) && ((h_.p<=9) || f144(h_)));
const f146=(h_)=>((h_.p<=4) && (max(h_.S,h_.H)<5) && (max(h_.D,h_.C)<6));
const f147=(h_)=>((h_.p>=5) && (max(h_.S,h_.H)<5) && (max(h_.D,h_.C)<((waar(true) && (h_.p<=7))?7:6)));
const f148=(h_)=>((h_.H>=5) && (h_.S<4) && !waar(f144(h_)));
const f149=(h_)=>((h_.S>=5) && (h_.H<4) && !waar(f144(h_)));
const f150=(h_)=>((h_.p<=4) && (max(h_.D,h_.C)>=6) && f3(h_));
const f151=(h_)=>((gelijk(h_.S,5)) && (gelijk(h_.H,4)) && (h_.p>=5));
const f152=(h_,s_="♦")=>((gelijk(h_.n(s_),6)) && (h_.p>=8) && alle((()=>{const u=[];for(const x_ of "♠♥")if((!gelijk(x_,s_)))u.push((h_.n(x_)<4));return u})()));
const f153=(h_,s_="♥")=>((gelijk(h_.n(s_),6)) && (h_.p>=8) && alle((()=>{const u=[];for(const x_ of "♠♥")if((!gelijk(x_,s_)))u.push((h_.n(x_)<4));return u})()));
const f154=(h_,s_="♠")=>((gelijk(h_.n(s_),6)) && (h_.p>=8) && alle((()=>{const u=[];for(const x_ of "♠♥")if((!gelijk(x_,s_)))u.push((h_.n(x_)<4));return u})()));
const f155=(h_)=>((gelijk(h_.C,6)) && f3(h_) && (h_.D<5));
const f156=(h_,e_=[f145,[["pas",f146,"0-4 pt. zonder lange kleur: passen."],["3♣",f147,"5-9 pt. zonder 5 krt. hoog: via 3♣. Direct 3SA zou 5 krt. ♠ en 4 krt. ♥ tonen."],["3♦",f148,"5+ krt. ♥: Jacoby op 3-niveau, met elke kracht."],["3♥",f149,"5+ krt. ♠: Jacoby op 3-niveau, met elke kracht."],["3♠",f150,"0-4 pt. met een 6 krt. ♣ of ♦: partner biedt 4♣, jij past of corrigeert naar 4♦."],["3SA",f151,"Precies 5 krt. ♠ en 4 krt. ♥ met 5-9 pt."],["4♣",f152,"6 krt. ♦ en 8+ pt.: sleminteresse. Met 4♣ laat je openaar ♦ zien."],["4♦",f153,"6 krt. ♥ en 8+ pt.: sleminteresse. Met 4♦ laat je openaar ♥ zien."],["4♥",f154,"6 krt. ♠ en 8+ pt.: sleminteresse. Met 4♥ laat je openaar ♠ zien."]]])=>(op(e_,0)(h_) || (f155(h_) && ((waar(true)?8:5)<=h_.p && h_.p<=9)));
const f157=(h_)=>(h_.bal && f3(h_) && (max(h_.D,h_.C)<=5));
const f158=(h_,f_=f156,vl_=f157)=>(f_(h_) || (vl_(h_) && (10<=h_.p && h_.p<=15)));
const f159=(h_,f_=f146,vl_=f157)=>(!(vl_(h_) && (h_.p>=10)) && f_(h_));
const f160=(h_,f_=f147,vl_=f157)=>(!(vl_(h_) && (h_.p>=10)) && f_(h_));
const f161=(h_,f_=f148,vl_=f157)=>(!(vl_(h_) && (h_.p>=10)) && f_(h_));
const f162=(h_,f_=f149,vl_=f157)=>(!(vl_(h_) && (h_.p>=10)) && f_(h_));
const f163=(h_,f_=f150,vl_=f157)=>(!(vl_(h_) && (h_.p>=10)) && f_(h_));
const f164=(h_,f_=f151,vl_=f157)=>(!(vl_(h_) && (h_.p>=10)) && f_(h_));
const f165=(h_,f_=f152,vl_=f157)=>(!(vl_(h_) && (h_.p>=10)) && f_(h_));
const f166=(h_,f_=f153,vl_=f157)=>(!(vl_(h_) && (h_.p>=10)) && f_(h_));
const f167=(h_,f_=f154,vl_=f157)=>(!(vl_(h_) && (h_.p>=10)) && f_(h_));
const f168=(h_)=>(f155(h_) && ((waar(true)?8:5)<=h_.p && h_.p<=9));
const f169=(h_,f_=f168,vl_=f157)=>(!(vl_(h_) && (h_.p>=10)) && f_(h_));
const f170=(h_)=>plus("6 krt. ♣: via 3♠. ",((h_.p>=8)?"Na 4♣ laat je met 4♥ je sleminteresse zien.":"Na 4♣ van openaar pas je."));
const f171=(h_,vl_=f157)=>(vl_(h_) && (10<=h_.p && h_.p<=11));
const f172=(h_,vl_=f157)=>(vl_(h_) && (h_.p>=12));
const f173=(h_)=>(h_.C>=6);
const f174=(h_)=>(h_.D>=6);
const f175=(h_,e_=[f150,[["pas",f173,"♣ is je lange kleur: passen."],["4♦",f174,"♦ is je lange kleur: corrigeren."]]])=>(op(e_,0)(h_) || (f155(h_) && ((waar(true)?8:5)<=h_.p && h_.p<=9)));
const f176=(h_)=>(f175(h_) || (f155(h_) && (8<=h_.p && h_.p<=15)));
const f177=(h_)=>((h_.C>=6) && (h_.p<=7));
const f178=(h_,k6_=f155)=>(k6_(h_) && (8<=h_.p && h_.p<=10));
const f179=(h_,k6_=f155)=>(k6_(h_) && (h_.p>=11));
const f180=(h_)=>((gelijk(h_.H,4)) && (gelijk(h_.p,22)));
const f181=(h_)=>!((gelijk(h_.H,4)) && (gelijk(h_.p,22)));
const f182=(h_)=>((h_.p<=18) && (max(h_.l)<=7));
const f183=(h_)=>(((4<=h_.H && h_.H<=5) || (waar(true) && (h_.H>=6) && (h_.p>=11))) && (h_.S<4) && (h_.p>=6) && !((h_.p>=12) && (h_.n("♦")>=5)));
const f184=(h_)=>plus("4+ krt. ♥ en 6+ pt.",((h_.H>=6)?" De sprong naar 2♥ is hooguit 10 pt.":(((gelijk("♣","♣")) && (h_.D>h_.H))?" Je ♦ zijn langer, maar onder 12 pt. gaat de hoge kleur voor (Walsh).":plus(plus(" Een hoge kleur gaat voor steun in ","♣")," of SA."))));
const f185=(h_)=>(((4<=h_.S && h_.S<=5) || (waar(true) && (h_.S>=6) && (h_.p>=11))) && (h_.H<4) && (h_.p>=6) && !((h_.p>=12) && (h_.n("♦")>=5)));
const f186=(h_)=>plus("4+ krt. ♠ en 6+ pt.",((h_.S>=6)?" De sprong naar 2♠ is hooguit 10 pt.":(((gelijk("♣","♣")) && (h_.D>h_.S))?" Je ♦ zijn langer, maar onder 12 pt. gaat de hoge kleur voor (Walsh).":plus(plus(" Een hoge kleur gaat voor steun in ","♣")," of SA."))));
const f187=(h_)=>((h_.H>=6) && (h_.S<4) && (6<=h_.p && h_.p<=(waar(true)?10:11)));
const f188=(h_)=>((h_.S>=6) && (h_.H<4) && (6<=h_.p && h_.p<=(waar(true)?10:11)));
const f189=(h_)=>((h_.p>=12) && (h_.D>=5) && (gelijk(max(h_.S,h_.H),4)) && (min(h_.S,h_.H)<4));
const f190=(h_)=>((h_.p>=16) && f3(h_));
const f191=(h_)=>((h_.D>=6) && f3(h_) && (6<=h_.p && h_.p<=11));
const f192=(h_)=>(f3(h_) && (h_.C>=4) && (6<=h_.p && h_.p<=10));
const f193=(h_)=>{var a_=f64(h_,"♣",((gelijk("♣","♣"))?2:4));var b_=((gelijk("♣","♣"))?f64(h_,"♣",3):a_);var vak_=((t_)=>((t_<=5)?0:((t_<=10)?1:((t_<=12)?2:3))));return ((gelijk(vak_(a_),vak_(b_)))?a_:(-1));};
const f194=(h_,m_="♣")=>(f3(h_) && (h_.n(m_)>=op({"♣":5,"♦":4},m_)));
const f195=(h_,T_=f193,st_=f194)=>(!waar(st_(h_)) || (6<=T_(h_) && T_(h_)<=10));
const f196=(h_,g_=f192)=>(f195(h_) && g_(h_));
const f197=(h_)=>(f3(h_) && h_.bal && (h_.C<=4) && (h_.D<=4) && (13<=h_.p && h_.p<=15));
const f198=(h_,o_="♦")=>((gelijk(h_.S,h_.H) && gelijk(h_.H,4)) && (h_.p>=6) && !((h_.p>=12) && (h_.n(o_)>=5)));
const f199=(h_)=>(f3(h_) && (6<=h_.p && h_.p<=10) && (4<=h_.D && h_.D<=5) && (h_.C<4));
const f200=(h_)=>(f3(h_) && h_.bal && (h_.C<=4) && (11<=h_.p && h_.p<=12));
const f201=(h_)=>((h_.p<=5) && (max(h_.l)<=5) && (op(h_.q,1)<5));
const f202=(h_)=>(f201(h_) && (h_.C<5) && f3(h_));
const f203=(h_)=>[h_.p," pt. is te weinig om te antwoorden: passen. Voor 1♦ heb je minstens 6 pt. nodig."].join('');
const f204=(h_,m_="♣")=>((h_.p<=5) && (gelijk(max(h_.S,h_.H),6)) && (op(h_.q,1)<5) && (h_.n(m_)<4));
const f205=(h_)=>[h_.p," pt. is te weinig om te antwoorden, ook met een 6 krt.: passen. De sprong naar 2♥ of 2♠ is 6-10 pt."].join('');
const f206=(h_)=>(h_.D<4);
const f207=(h_,T_=f193,st_=f194,ok_=f206)=>(st_(h_) && ok_(h_) && (11<=T_(h_) && T_(h_)<=12));
const f208=(h_)=>f67(h_,"5+ krt. ♣ en 11-12 pt.: de enkele verhoging is de sterke.",f63(h_,"♣",2));
const f209=(h_,T_=f193,st_=f194)=>(st_(h_) && (0<=T_(h_) && T_(h_)<=5));
const f210=(h_)=>f67(h_,"5+ krt. ♣ en 0-5 pt.: de sprong is de zwakke.",f63(h_,"♣",2));
const f211=(h_,x_="♦")=>((gelijk(h_.H,h_.n(x_)) && gelijk(h_.n(x_),5)) && (h_.p>=12));
const f212=(h_)=>(((4<=h_.H && h_.H<=5) || (waar(true) && (h_.H>=6) && (h_.p>=11))) && (h_.S<4) && (h_.p>=6) && !((h_.p>=12) && (h_.n("♣")>=5)));
const f213=(h_)=>plus("4+ krt. ♥ en 6+ pt.",((h_.H>=6)?" De sprong naar 2♥ is hooguit 10 pt.":(((gelijk("♦","♣")) && (h_.D>h_.H))?" Je ♦ zijn langer, maar onder 12 pt. gaat de hoge kleur voor (Walsh).":plus(plus(" Een hoge kleur gaat voor steun in ","♦")," of SA."))));
const f214=(h_)=>(((4<=h_.S && h_.S<=5) || (waar(true) && (h_.S>=6) && (h_.p>=11))) && (h_.H<4) && (h_.p>=6) && !((h_.p>=12) && (h_.n("♣")>=5)));
const f215=(h_)=>plus("4+ krt. ♠ en 6+ pt.",((h_.S>=6)?" De sprong naar 2♠ is hooguit 10 pt.":(((gelijk("♦","♣")) && (h_.D>h_.S))?" Je ♦ zijn langer, maar onder 12 pt. gaat de hoge kleur voor (Walsh).":plus(plus(" Een hoge kleur gaat voor steun in ","♦")," of SA."))));
const f216=(h_)=>((h_.C>=5) && f3(h_) && (h_.D<4) && (10<=h_.p && h_.p<=15));
const f217=(h_)=>((h_.C>=5) && (h_.p>=12) && (gelijk(max(h_.S,h_.H),4)) && (min(h_.S,h_.H)<4));
const f218=(h_)=>(f3(h_) && (h_.C<=5) && (6<=h_.p && h_.p<=10));
const f219=(h_)=>{var a_=f64(h_,"♦",((gelijk("♦","♣"))?2:4));var b_=((gelijk("♦","♣"))?f64(h_,"♦",3):a_);var vak_=((t_)=>((t_<=5)?0:((t_<=10)?1:((t_<=12)?2:3))));return ((gelijk(vak_(a_),vak_(b_)))?a_:(-1));};
const f220=(h_,m_="♦")=>(f3(h_) && (h_.n(m_)>=op({"♣":5,"♦":4},m_)));
const f221=(h_,T_=f219,st_=f220)=>(!waar(st_(h_)) || (6<=T_(h_) && T_(h_)<=10));
const f222=(h_,g_=f218)=>(f221(h_) && g_(h_));
const f223=(h_)=>(f3(h_) && h_.bal && (h_.D<4) && (h_.C<=4) && (11<=h_.p && h_.p<=12));
const f224=(h_)=>(f3(h_) && h_.bal && (h_.C<=4) && (h_.D<4) && (13<=h_.p && h_.p<=15));
const f225=(h_,o_="♣")=>((gelijk(h_.S,h_.H) && gelijk(h_.H,4)) && (h_.p>=6) && !((h_.p>=12) && (h_.n(o_)>=5)));
const f226=(h_)=>((h_.C>=6) && f3(h_) && (6<=h_.p && h_.p<=9));
const f227=(h_,m_="♦")=>((h_.p<=5) && (gelijk(max(h_.S,h_.H),6)) && (op(h_.q,1)<5) && (h_.n(m_)<4));
const f228=(h_)=>(h_.C<5);
const f229=(h_,T_=f219,st_=f220,ok_=f228)=>(st_(h_) && ok_(h_) && (11<=T_(h_) && T_(h_)<=12));
const f230=(h_)=>f67(h_,"4+ krt. ♦ en 11-12 pt.: de enkele verhoging is de sterke.",f63(h_,"♦",4));
const f231=(h_,T_=f219,st_=f220)=>(st_(h_) && (0<=T_(h_) && T_(h_)<=5));
const f232=(h_)=>f67(h_,"4+ krt. ♦ en 0-5 pt.: de sprong is de zwakke.",f63(h_,"♦",4));
const f233=(h_,x_="♣")=>((gelijk(h_.H,h_.n(x_)) && gelijk(h_.n(x_),5)) && (h_.p>=12));
const f234=(h_)=>((h_.p>=12) && (max(h_.S,h_.H)<=4) && (h_.C>=4) && (h_.C>h_.D) && !waar(f42(h_)));
const f235=(h_)=>(f234(h_) && (h_.p<=15));
const f236=(h_)=>{return !((gelijk(h_.D,h_.C) && h_.C>=4) || ((gelijk(h_.p,19)) && h_.bal && (h_.D<4)));};
const f237=(h_,f_=f235)=>(f236(h_) && f_(h_));
const f238=(k_)=>{var n_=min(3,len(k_));var t_=((len(k_)>=3)?uniek(k_.slice(undefined,3)):uniek(k_));if((n_>=3)){return (3-len(snij(t_,uniek("AHV"))));}if((gelijk(n_,2))){return (2-len(snij(t_,uniek("AH"))));}return ((zit(k_,["","A"]))?0:1);};
const f239=(h_,kw_)=>{var M_=((h_.S>h_.H)?"♠":"♥");var nodig_=(waar(kw_)?7:6);var zij_=(()=>{const u=[];for(const s_ of "♠♥♦♣")if((!gelijk(s_,M_)))u.push(h_.k(s_));return u})();var zeker_=plus((7-f238(h_.k(M_))),som((()=>{const u=[];for(const k_ of zij_)u.push(((zit("A",k_))?((zit("H",k_))?2:1):0));return u})()));var kans_=som((()=>{const u=[];for(const k_ of zij_)u.push(((len(k_)>1) && ((zit("H",k_)) || (zit("V",k_)))));return u})());return ((zeker_>=nodig_)?plus("3",M_):((plus(zeker_,kans_)<nodig_)?"pas":null));};
const f240=(h_,kw_)=>{var [p_,S_,H_,D_,C_]=[h_.p,h_.S,h_.H,h_.D,h_.C];if((waar(true) && (gelijk(max(S_,H_),7)) && (gelijk(h_.q,[7,2,2,2])) && (gelijk(p_,10)))){return f239(h_,kw_);}if((waar(true) && (gelijk(max(S_,H_),6)) && (gelijk(min(S_,H_),4)) && (gelijk(p_,9)))){return "2♦";}if((waar(true) && (gelijk(max(S_,H_),6)) && (gelijk(max(D_,C_),5)) && (gelijk(p_,9)))){return ((S_>H_)?"1♠":"1♥");}if((waar(true) && (gelijk(max(S_,H_),7)) && (min(S_,H_)<4) && (max(D_,C_)<5) && (5<=p_ && p_<=9) && !waar(h_.r20))){return f239(h_,kw_);}if((waar(true) && (max(S_,H_)>=7))){if(((gelijk(max(S_,H_),7)) && (min(S_,H_)<4) && (max(D_,C_)<5) && (9<=p_ && p_<=11))){if(waar(h_.r20)){return ((S_>H_)?"1♠":"1♥");}if((!waar(kw_) && !waar(true))){return ((S_>H_)?"3♠":"3♥");}}return null;}if(((6<=p_ && p_<=10) && (S_>=4) && (H_>=4) && (plus(S_,H_)<=9))){return "2♣";}if(((max(S_,H_)>=6) && (min(S_,H_)<4) && (9<=p_ && p_<=11) && (max(D_,C_)<5))){return "2♦";}if(((max(h_.l)>=7) || (p_>22) || (zit(p_,[18,19])))){return null;}if(waar(f42(h_))){return "1SA";}if(waar(f142(h_))){return "2SA";}if((p_>=20)){return null;}if(((p_>=12) || ((p_>=10) && h_.r20))){if((max(S_,H_)>=5)){return ((gelijk(S_,H_))?(waar(true)?"1♠":null):((S_>H_)?"1♠":"1♥"));}if(((D_>=4) && ((D_>C_) || (waar(true) && (gelijk(D_,C_)))))){return "1♦";}if((C_>D_)){return "1♣";}return null;}if(((max(S_,H_)>=5) && (min(S_,H_)<4) && (max(D_,C_)<5))){var M_=((S_>H_)?"♠":"♥");if((gelijk(max(S_,H_),5))){return (waar((waar(kw_)?(10<=p_ && p_<=11):(6<=p_ && p_<=11)))?plus("2",M_):((p_<=9)?"pas":null));}if((p_<=8)){return ((!waar(kw_) && (p_>=6))?plus("2",M_):((waar(kw_) || (p_<=3))?"pas":null));}return null;}if(((p_<=9) && (max(h_.l)<=5) && (max(S_,H_)<5))){return "pas";}return null;};
const f241=(h_,kw_)=>{if(((zit(h_.p,[18,19])) && (max(h_.l)<7) && (op(h_.q,1)<6))){if(((h_.bal && (gelijk(h_.p,19)) && (h_.D<4) && (max(h_.S,h_.H)<5)) || (true && (gelijk(h_.p,19)) && f41(h_) && (gelijk(h_.C,6))))){return "2SA";}if((max(h_.S,h_.H)>=5)){return ((gelijk(h_.S,h_.H))?(waar(true)?"1♠":null):((h_.S>h_.H)?"1♠":"1♥"));}return (((h_.D>=4) && ((h_.D>h_.C) || (true && (gelijk(h_.D,h_.C)))))?"1♦":((h_.C>h_.D)?"1♣":null));}return f240(h_,kw_);};
const f242=(h_,m_)=>{return ((!zit(f241(h_,0),["1SA","2SA"])) && !((gelijk(m_,"♣")) && (gelijk(h_.D,h_.C) && h_.C>=4)));};
const f243=(h_,f_=f237,m_="♣")=>(f242(h_,m_) && f_(h_));
const f244=(h_,f_=f243,m_="♣")=>(f_(h_) || ((10<=h_.p && h_.p<=11) && (min(h_.l)<=1) && (gelijk(f241(h_,0),plus("1",m_)))));
const f245=(h_)=>(h_.bal && (h_.p<=13) && h_.st("♥") && h_.st("♠"));
const f246=(h_)=>(h_.st("♦") && (h_.nost("♥") || h_.nost("♠")) && (min(h_.l)>=2));
const f247=(h_)=>(h_.st("♥") && alle((()=>{const u=[];for(const y_ of "♦♠")u.push(h_.nost(y_));return u})()) && (min(h_.l)>=2) && (h_.p<=15));
const f248=(h_)=>(h_.st("♠") && alle((()=>{const u=[];for(const y_ of "♦♥")u.push(h_.nost(y_));return u})()) && (min(h_.l)>=2) && (h_.p<=15));
const f249=(h_,m_="♣",n_=5)=>f64(h_,m_,n_);
const f250=(h_,s_="♦",T_=f249,m_="♣")=>((h_.n(s_)<=1) && (14<=T_(h_) && T_(h_)<=15) && (max(h_.S,h_.H)<=4) && ((gelijk(m_,"♣")) || (h_.C<4)));
const f251=(h_,s_="♦",m_="♣",n_=5)=>f67(h_,["Met 14-15 pt. en een singleton of renonce ",s_," is het 3",s_,": splinter."].join(''),f63(h_,m_,n_));
const f252=(h_,s_="♥",T_=f249,m_="♣")=>((h_.n(s_)<=1) && (14<=T_(h_) && T_(h_)<=15) && (max(h_.S,h_.H)<=4) && ((gelijk(m_,"♣")) || (h_.C<4)));
const f253=(h_,s_="♥",m_="♣",n_=5)=>f67(h_,["Met 14-15 pt. en een singleton of renonce ",s_," is het 3",s_,": splinter."].join(''),f63(h_,m_,n_));
const f254=(h_,s_="♠",T_=f249,m_="♣")=>((h_.n(s_)<=1) && (14<=T_(h_) && T_(h_)<=15) && (max(h_.S,h_.H)<=4) && ((gelijk(m_,"♣")) || (h_.C<4)));
const f255=(h_,s_="♠",m_="♣",n_=5)=>f67(h_,["Met 14-15 pt. en een singleton of renonce ",s_," is het 3",s_,": splinter."].join(''),f63(h_,m_,n_));
const f256=(h_)=>((h_.p>=12) && (max(h_.S,h_.H)<=4) && (h_.D>=4) && ((h_.D>h_.C) || (waar(true) && (gelijk(h_.D,h_.C)))) && !waar(f42(h_)));
const f257=(h_)=>(f256(h_) && (h_.p<=15));
const f258=(h_,f_=f257,m_="♦")=>(f242(h_,m_) && f_(h_));
const f259=(h_,f_=f258,m_="♦")=>(f_(h_) || ((10<=h_.p && h_.p<=11) && (min(h_.l)<=1) && (gelijk(f241(h_,0),plus("1",m_)))));
const f260=(h_)=>(h_.st("♥") && h_.nost("♠") && (min(h_.l)>=2) && (h_.C<4));
const f261=(h_)=>(h_.st("♠") && h_.nost("♥") && (min(h_.l)>=2) && (h_.C<4));
const f262=(h_,m_="♦",n_=4)=>f64(h_,m_,n_);
const f263=(h_,s_="♥",T_=f262,m_="♦")=>((h_.n(s_)<=1) && (14<=T_(h_) && T_(h_)<=15) && (max(h_.S,h_.H)<=4) && ((gelijk(m_,"♣")) || (h_.C<4)));
const f264=(h_,s_="♥",m_="♦",n_=4)=>f67(h_,["Met 14-15 pt. en een singleton of renonce ",s_," is het 3",s_,": splinter."].join(''),f63(h_,m_,n_));
const f265=(h_,s_="♠",T_=f262,m_="♦")=>((h_.n(s_)<=1) && (14<=T_(h_) && T_(h_)<=15) && (max(h_.S,h_.H)<=4) && ((gelijk(m_,"♣")) || (h_.C<4)));
const f266=(h_,s_="♠",m_="♦",n_=4)=>f67(h_,["Met 14-15 pt. en een singleton of renonce ",s_," is het 3",s_,": splinter."].join(''),f63(h_,m_,n_));
const f267=(h_)=>(max(h_.l)<=7);
const f268=(h_)=>((h_.n("♣")>=4) && (h_.n("♦")<4) && (((gelijk(h_.n("♠"),4)) && (h_.n("♥")<3) && ((waar(true)?10:11)<=h_.p && h_.p<=17)) || ((gelijk(h_.n("♥"),3)) && (11<=h_.p && h_.p<=12) && (h_.n("♠")<4)) || ((h_.n("♥")>=3) && (16<=h_.p && h_.p<=19) && (h_.n("♠")<4)) || ((h_.n("♣")>=6) && (12<=h_.p && h_.p<=17) && (h_.n("♥")<3) && (h_.n("♠")<4))));
const f269=(h_,f_=f268,M_="♥")=>((h_.n(M_)<3) && f_(h_));
const f270=(h_)=>{if((h_.n("♥")>=3)){return ["Fit in ","♥"," met ",((h_.p<=12)?plus(plus(plus("11-12 pt.: eerst 2","♣"),", later 3"),"♥"):plus(plus(plus("16-19 pt.: eerst 2","♣"),", later 4"),"♥")),"."].join('');}if((gelijk(h_.n("♠"),4))){return ["4 krt. ","♣"," en 4 krt. ","♠"," met 10+ pt.: relay, op zoek naar een fit in ","♠","."].join('');}return ["6+ krt. ","♣"," en 12+ pt.: eerst 2","♣",", later herhaal je de kleur."].join('');};
const f271=(h_)=>((h_.n("♦")>=4) && (h_.n("♣")<4) && (((gelijk(h_.n("♠"),4)) && (h_.n("♥")<3) && ((waar(true)?10:11)<=h_.p && h_.p<=17)) || ((gelijk(h_.n("♥"),3)) && (11<=h_.p && h_.p<=12) && (h_.n("♠")<4)) || ((h_.n("♥")>=3) && (16<=h_.p && h_.p<=19) && (h_.n("♠")<4)) || ((h_.n("♦")>=6) && (12<=h_.p && h_.p<=17) && (h_.n("♥")<3) && (h_.n("♠")<4))));
const f272=(h_,f_=f271,M_="♥")=>((h_.n(M_)<3) && f_(h_));
const f273=(h_)=>{if((h_.n("♥")>=3)){return ["Fit in ","♥"," met ",((h_.p<=12)?plus(plus(plus("11-12 pt.: eerst 2","♦"),", later 3"),"♥"):plus(plus(plus("16-19 pt.: eerst 2","♦"),", later 4"),"♥")),"."].join('');}if((gelijk(h_.n("♠"),4))){return ["4 krt. ","♦"," en 4 krt. ","♠"," met 10+ pt.: relay, op zoek naar een fit in ","♠","."].join('');}return ["6+ krt. ","♦"," en 12+ pt.: eerst 2","♦",", later herhaal je de kleur."].join('');};
const f274=(h_,M_="♥",o_="♠")=>((h_.n(M_)<3) && (h_.n(o_)<4) && (11<=h_.p && h_.p<=12) && h_.bal);
const f275=(h_,M_="♥",o_="♠")=>((h_.n(M_)<3) && (h_.n(o_)<4) && (13<=h_.p && h_.p<=15) && h_.bal);
const f276=(h_,M_="♥",o_="♠",m_="♣")=>((h_.n(M_)<3) && (h_.n(o_)<4) && (h_.n(m_)>=6) && (8<=h_.p && h_.p<=11));
const f277=(h_,M_="♥",o_="♠",m_="♦")=>((h_.n(M_)<3) && (h_.n(o_)<4) && (h_.n(m_)>=6) && (8<=h_.p && h_.p<=11));
const f278=(h_)=>((h_.H<3) && (h_.S>=4) && (6<=h_.p && h_.p<=9));
const f279=(h_)=>((h_.H<3) && (h_.S>=5) && ((waar(true)?10:11)<=h_.p && h_.p<=15) && (max(h_.D,h_.C)<5));
const f280=(h_)=>((h_.H<3) && (h_.S<4) && (max(h_.D,h_.C)<6) && (6<=h_.p && h_.p<=10));
const f281=(h_,M_="♥")=>f64(h_,M_,5);
const f282=(h_,M_="♥",T_=f281)=>((h_.n(M_)>=3) && (6<=T_(h_) && T_(h_)<=10));
const f283=(h_)=>f67(h_,"Steun in ♥ met 6-10 pt.: 2♥.",f63(h_,"♥",5));
const f284=(h_,M_="♥",T_=f281)=>((h_.n(M_)>=3) && (13<=T_(h_) && T_(h_)<=15));
const f285=(h_)=>f67(h_,"Met steun en 13-15 pt. bied je direct de manche.",f63(h_,"♥",5));
const f286=(h_,M_="♥",m_="♣",x_="♦",o_="♠",T_=f281)=>((h_.n(M_)>=3) && (h_.n(m_)>=4) && (h_.n(x_)<4) && (h_.n(o_)<4) && ((11<=T_(h_) && T_(h_)<=12) || (16<=T_(h_) && T_(h_)<=19)));
const f287=(h_,M_="♥",m_="♣",T_=f281)=>f67(h_,((T_(h_)<=12)?["Met steun en 11-12 pt. bied je eerst 2",m_," en daarna 3",M_,"."].join(''):["Met steun en 16-19 pt. bied je eerst 2",m_," en daarna 4",M_,"."].join('')),f63(h_,M_,5));
const f288=(h_,M_="♥",m_="♦",x_="♣",o_="♠",T_=f281)=>((h_.n(M_)>=3) && (h_.n(m_)>=4) && (h_.n(x_)<4) && (h_.n(o_)<4) && ((11<=T_(h_) && T_(h_)<=12) || (16<=T_(h_) && T_(h_)<=19)));
const f289=(h_,M_="♥",m_="♦",T_=f281)=>f67(h_,((T_(h_)<=12)?["Met steun en 11-12 pt. bied je eerst 2",m_," en daarna 3",M_,"."].join(''):["Met steun en 16-19 pt. bied je eerst 2",m_," en daarna 4",M_,"."].join('')),f63(h_,M_,5));
const f290=(h_,M_="♥",T_=f281)=>((h_.n(M_)>=4) && (T_(h_)<=5));
const f291=(h_)=>f67(h_,"4+ krt. ♥ en 0-5 pt.: preëmptief.",f63(h_,"♥",5));
const f292=(h_,M_="♥",m_="♣",x_="♦",o_="♠",T_=f281)=>((h_.n(M_)>=3) && (h_.n(m_)>=4) && (h_.n(x_)<4) && (h_.n(o_)<4) && (T_(h_)>=20));
const f293=(h_)=>f67(h_,"Met steun en 20+ pt. bied je eerst 2♣. Daarna vraag je azen met 4SA.",f63(h_,"♥",5));
const f294=(h_,M_="♥",m_="♦",x_="♣",o_="♠",T_=f281)=>((h_.n(M_)>=3) && (h_.n(m_)>=4) && (h_.n(x_)<4) && (h_.n(o_)<4) && (T_(h_)>=20));
const f295=(h_)=>f67(h_,"Met steun en 20+ pt. bied je eerst 2♦. Daarna vraag je azen met 4SA.",f63(h_,"♥",5));
const f296=(h_)=>((h_.n("♣")>=4) && (h_.n("♦")<4) && (((gelijk(h_.n("♥"),4)) && (h_.n("♠")<3) && ((waar(true)?10:11)<=h_.p && h_.p<=17)) || ((gelijk(h_.n("♠"),3)) && (11<=h_.p && h_.p<=12) && (h_.n("♥")<4)) || ((h_.n("♠")>=3) && (16<=h_.p && h_.p<=19) && (h_.n("♥")<4)) || ((h_.n("♣")>=6) && (12<=h_.p && h_.p<=17) && (h_.n("♠")<3) && (h_.n("♥")<4))));
const f297=(h_,f_=f296,M_="♠")=>((h_.n(M_)<3) && f_(h_));
const f298=(h_)=>{if((h_.n("♠")>=3)){return ["Fit in ","♠"," met ",((h_.p<=12)?plus(plus(plus("11-12 pt.: eerst 2","♣"),", later 3"),"♠"):plus(plus(plus("16-19 pt.: eerst 2","♣"),", later 4"),"♠")),"."].join('');}if((gelijk(h_.n("♥"),4))){return ["4 krt. ","♣"," en 4 krt. ","♥"," met 10+ pt.: relay, op zoek naar een fit in ","♥","."].join('');}return ["6+ krt. ","♣"," en 12+ pt.: eerst 2","♣",", later herhaal je de kleur."].join('');};
const f299=(h_)=>((h_.n("♦")>=4) && (h_.n("♣")<4) && (((gelijk(h_.n("♥"),4)) && (h_.n("♠")<3) && ((waar(true)?10:11)<=h_.p && h_.p<=17)) || ((gelijk(h_.n("♠"),3)) && (11<=h_.p && h_.p<=12) && (h_.n("♥")<4)) || ((h_.n("♠")>=3) && (16<=h_.p && h_.p<=19) && (h_.n("♥")<4)) || ((h_.n("♦")>=6) && (12<=h_.p && h_.p<=17) && (h_.n("♠")<3) && (h_.n("♥")<4))));
const f300=(h_,f_=f299,M_="♠")=>((h_.n(M_)<3) && f_(h_));
const f301=(h_)=>{if((h_.n("♠")>=3)){return ["Fit in ","♠"," met ",((h_.p<=12)?plus(plus(plus("11-12 pt.: eerst 2","♦"),", later 3"),"♠"):plus(plus(plus("16-19 pt.: eerst 2","♦"),", later 4"),"♠")),"."].join('');}if((gelijk(h_.n("♥"),4))){return ["4 krt. ","♦"," en 4 krt. ","♥"," met 10+ pt.: relay, op zoek naar een fit in ","♥","."].join('');}return ["6+ krt. ","♦"," en 12+ pt.: eerst 2","♦",", later herhaal je de kleur."].join('');};
const f302=(h_,M_="♠",o_="♥")=>((h_.n(M_)<3) && (h_.n(o_)<4) && (11<=h_.p && h_.p<=12) && h_.bal);
const f303=(h_,M_="♠",o_="♥")=>((h_.n(M_)<3) && (h_.n(o_)<4) && (13<=h_.p && h_.p<=15) && h_.bal);
const f304=(h_,M_="♠",o_="♥",m_="♣")=>((h_.n(M_)<3) && (h_.n(o_)<4) && (h_.n(m_)>=6) && (8<=h_.p && h_.p<=11));
const f305=(h_,M_="♠",o_="♥",m_="♦")=>((h_.n(M_)<3) && (h_.n(o_)<4) && (h_.n(m_)>=6) && (8<=h_.p && h_.p<=11));
const f306=(h_)=>((h_.S<3) && (h_.H<=5) && (max(h_.D,h_.C)<6) && (6<=h_.p && h_.p<=10) && !(waar(true) && (gelijk(h_.p,10)) && (gelijk(h_.H,4))));
const f307=(h_)=>((h_.S<3) && (gelijk(h_.H,6)) && (max(h_.D,h_.C)<5) && (8<=h_.p && h_.p<=9));
const f308=(h_)=>((h_.S<3) && (h_.H>=5) && (10<=h_.p && h_.p<=15) && (max(h_.D,h_.C)<5));
const f309=(h_)=>[h_.H," krt. ♥, 10+ pt. en geen fit in ♠."].join('');
const f310=(h_,M_="♠")=>f64(h_,M_,5);
const f311=(h_,M_="♠",T_=f310)=>((h_.n(M_)>=3) && (6<=T_(h_) && T_(h_)<=10));
const f312=(h_)=>f67(h_,"Steun in ♠ met 6-10 pt.: 2♠.",f63(h_,"♠",5));
const f313=(h_,M_="♠",T_=f310)=>((h_.n(M_)>=3) && (13<=T_(h_) && T_(h_)<=15));
const f314=(h_)=>f67(h_,"Met steun en 13-15 pt. bied je direct de manche.",f63(h_,"♠",5));
const f315=(h_,M_="♠",m_="♣",x_="♦",o_="♥",T_=f310)=>((h_.n(M_)>=3) && (h_.n(m_)>=4) && (h_.n(x_)<4) && (h_.n(o_)<4) && ((11<=T_(h_) && T_(h_)<=12) || (16<=T_(h_) && T_(h_)<=19)));
const f316=(h_,M_="♠",m_="♣",T_=f310)=>f67(h_,((T_(h_)<=12)?["Met steun en 11-12 pt. bied je eerst 2",m_," en daarna 3",M_,"."].join(''):["Met steun en 16-19 pt. bied je eerst 2",m_," en daarna 4",M_,"."].join('')),f63(h_,M_,5));
const f317=(h_,M_="♠",m_="♦",x_="♣",o_="♥",T_=f310)=>((h_.n(M_)>=3) && (h_.n(m_)>=4) && (h_.n(x_)<4) && (h_.n(o_)<4) && ((11<=T_(h_) && T_(h_)<=12) || (16<=T_(h_) && T_(h_)<=19)));
const f318=(h_,M_="♠",m_="♦",T_=f310)=>f67(h_,((T_(h_)<=12)?["Met steun en 11-12 pt. bied je eerst 2",m_," en daarna 3",M_,"."].join(''):["Met steun en 16-19 pt. bied je eerst 2",m_," en daarna 4",M_,"."].join('')),f63(h_,M_,5));
const f319=(h_,M_="♠",T_=f310)=>((h_.n(M_)>=4) && (T_(h_)<=5));
const f320=(h_)=>f67(h_,"4+ krt. ♠ en 0-5 pt.: preëmptief.",f63(h_,"♠",5));
const f321=(h_,M_="♠",m_="♣",x_="♦",o_="♥",T_=f310)=>((h_.n(M_)>=3) && (h_.n(m_)>=4) && (h_.n(x_)<4) && (h_.n(o_)<4) && (T_(h_)>=20));
const f322=(h_)=>f67(h_,"Met steun en 20+ pt. bied je eerst 2♣. Daarna vraag je azen met 4SA.",f63(h_,"♠",5));
const f323=(h_,M_="♠",m_="♦",x_="♣",o_="♥",T_=f310)=>((h_.n(M_)>=3) && (h_.n(m_)>=4) && (h_.n(x_)<4) && (h_.n(o_)<4) && (T_(h_)>=20));
const f324=(h_)=>f67(h_,"Met steun en 20+ pt. bied je eerst 2♦. Daarna vraag je azen met 4SA.",f63(h_,"♠",5));
const f325=(h_,M_="♥",o_="♠")=>((h_.n(M_)>=5) && (h_.n(o_)<5) && (h_.r20 || (h_.p>=12)) && (h_.p>=10) && !waar(f42(h_)) && !((h_.n(M_)>=6) && (h_.p<=11)));
const f326=(h_,M_="♥")=>f64(h_,M_,3);
const f327=(h_,T_=f326)=>(T_(h_)<=13);
const f328=(h_)=>f67(h_,"Met 13 pt. is er geen manche in zicht: passen.",f63(h_,"♥",3));
const f329=(h_,T_=f326)=>(gelijk(T_(h_),14));
const f330=(h_)=>f67(h_,"Met 14 pt. bied je 3♥.",f63(h_,"♥",3));
const f331=(h_,L_="♠♣♦")=>(()=>{const u=[];for(const s_ of L_)if(((h_.n(s_)>=3) && (f238(h_.k(s_))>=2)))u.push(s_);return u})();
const f332=(h_,alle_=f331)=>{var l_=alle_(h_);var m_=max(plus((()=>{const u=[];for(const s_ of l_)u.push(h_.n(s_));return u})(),[0]));return (()=>{const u=[];for(const s_ of l_)if((gelijk(h_.n(s_),m_)))u.push(s_);return u})().slice(undefined,1);};
const f333=(h_,T_=f326,ts_=f332)=>((15<=T_(h_) && T_(h_)<=17) && !waar(ts_(h_)));
const f334=(h_)=>f67(h_,"Met 15-17 pt. en geen kleur waarin je hulp nodig hebt is het 2SA: de generieke trial.",f63(h_,"♥",3));
const f335=(h_,T_=f326,ts_=f332,s_="♣")=>((15<=T_(h_) && T_(h_)<=17) && (gelijk(ts_(h_),[s_])));
const f336=(h_,s_="♣",alle_=f331,M_="♥")=>f67(h_,((gelijk(len(alle_(h_)),1))?["Met 15-17 pt. en 2 of 3 verliezers in ",s_," vraag je daar om hulp."].join(''):plus("Met 15-17 pt. vraag je om hulp. Dat kan in meer kleuren: neem je langste",((gelijk(len((()=>{const u=[];for(const x_ of alle_(h_))if((gelijk(h_.n(x_),h_.n(s_))))u.push(x_);return u})()),1))?[", dus ",s_,"."].join(''):[", en bij gelijke lengte het laagste bod, dus ",s_,"."].join('')))),f63(h_,M_,3));
const f337=(h_,T_=f326,ts_=f332,s_="♦")=>((15<=T_(h_) && T_(h_)<=17) && (gelijk(ts_(h_),[s_])));
const f338=(h_,s_="♦",alle_=f331,M_="♥")=>f67(h_,((gelijk(len(alle_(h_)),1))?["Met 15-17 pt. en 2 of 3 verliezers in ",s_," vraag je daar om hulp."].join(''):plus("Met 15-17 pt. vraag je om hulp. Dat kan in meer kleuren: neem je langste",((gelijk(len((()=>{const u=[];for(const x_ of alle_(h_))if((gelijk(h_.n(x_),h_.n(s_))))u.push(x_);return u})()),1))?[", dus ",s_,"."].join(''):[", en bij gelijke lengte het laagste bod, dus ",s_,"."].join('')))),f63(h_,M_,3));
const f339=(h_,T_=f326,ts_=f332,s_="♠")=>((15<=T_(h_) && T_(h_)<=17) && (gelijk(ts_(h_),[s_])));
const f340=(h_,s_="♠",alle_=f331,M_="♥")=>f67(h_,((gelijk(len(alle_(h_)),1))?["Met 15-17 pt. en 2 of 3 verliezers in ",s_," vraag je daar om hulp."].join(''):plus("Met 15-17 pt. vraag je om hulp. Dat kan in meer kleuren: neem je langste",((gelijk(len((()=>{const u=[];for(const x_ of alle_(h_))if((gelijk(h_.n(x_),h_.n(s_))))u.push(x_);return u})()),1))?[", dus ",s_,"."].join(''):[", en bij gelijke lengte het laagste bod, dus ",s_,"."].join('')))),f63(h_,M_,3));
const f341=(h_,T_=f326)=>(T_(h_)>=18);
const f342=(h_)=>f67(h_,"Vanaf 18 pt. bied je meteen 4♥.",f63(h_,"♥",3));
const f343=(h_,M_="♥",A_=f281)=>((h_.n(M_)>=3) && (6<=A_(h_) && A_(h_)<=10));
const f344=(h_,A_=f281)=>(A_(h_)<=8);
const f345=(h_)=>f67(h_,"6-8 pt. is een minimum: afzwaaien.",f63(h_,"♥",5));
const f346=(h_,A_=f281)=>(A_(h_)>=9);
const f347=(h_)=>f67(h_,"Vanaf 9 pt. heb je een maximum: de manche.",f63(h_,"♥",5));
const f348=(h_,s_="♣")=>(f238(h_.k(s_))<=1);
const f349=(h_,s_="♣",A_=f281)=>((gelijk(f238(h_.k(s_)),2)) && (A_(h_)>=9));
const f350=(h_)=>f67(h_,"Twee verliezers in ♣, maar vanaf 9 pt. heb je een maximum: toch de manche.",f63(h_,"♥",5));
const f351=(h_,s_="♣",A_=f281)=>((gelijk(f238(h_.k(s_)),2)) && (A_(h_)<=8));
const f352=(h_)=>f67(h_,"Twee verliezers in ♣ en 6-8 pt. is een minimum: niet verder.",f63(h_,"♥",5));
const f353=(h_,s_="♦")=>(f238(h_.k(s_))<=1);
const f354=(h_,s_="♦",A_=f281)=>((gelijk(f238(h_.k(s_)),2)) && (A_(h_)>=9));
const f355=(h_)=>f67(h_,"Twee verliezers in ♦, maar vanaf 9 pt. heb je een maximum: toch de manche.",f63(h_,"♥",5));
const f356=(h_,s_="♦",A_=f281)=>((gelijk(f238(h_.k(s_)),2)) && (A_(h_)<=8));
const f357=(h_)=>f67(h_,"Twee verliezers in ♦ en 6-8 pt. is een minimum: niet verder.",f63(h_,"♥",5));
const f358=(h_,s_="♠")=>(f238(h_.k(s_))<=1);
const f359=(h_,s_="♠",A_=f281)=>((gelijk(f238(h_.k(s_)),2)) && (A_(h_)>=9));
const f360=(h_)=>f67(h_,"Twee verliezers in ♠, maar vanaf 9 pt. heb je een maximum: toch de manche.",f63(h_,"♥",5));
const f361=(h_,s_="♠",A_=f281)=>((gelijk(f238(h_.k(s_)),2)) && (A_(h_)<=8));
const f362=(h_)=>f67(h_,"Twee verliezers in ♠ en 6-8 pt. is een minimum: niet verder.",f63(h_,"♥",5));
const f363=(h_,M_="♠",o_="♥")=>((h_.n(M_)>=5) && (h_.n(o_)<5) && (h_.r20 || (h_.p>=12)) && (h_.p>=10) && !waar(f42(h_)) && !((h_.n(M_)>=6) && (h_.p<=11)));
const f364=(h_,M_="♠")=>f64(h_,M_,3);
const f365=(h_,T_=f364)=>(T_(h_)<=13);
const f366=(h_)=>f67(h_,"Met 13 pt. is er geen manche in zicht: passen.",f63(h_,"♠",3));
const f367=(h_,T_=f364)=>(gelijk(T_(h_),14));
const f368=(h_)=>f67(h_,"Met 14 pt. bied je 3♠.",f63(h_,"♠",3));
const f369=(h_,L_="♣♦♥")=>(()=>{const u=[];for(const s_ of L_)if(((h_.n(s_)>=3) && (f238(h_.k(s_))>=2)))u.push(s_);return u})();
const f370=(h_,alle_=f369)=>{var l_=alle_(h_);var m_=max(plus((()=>{const u=[];for(const s_ of l_)u.push(h_.n(s_));return u})(),[0]));return (()=>{const u=[];for(const s_ of l_)if((gelijk(h_.n(s_),m_)))u.push(s_);return u})().slice(undefined,1);};
const f371=(h_,T_=f364,ts_=f370)=>((15<=T_(h_) && T_(h_)<=17) && !waar(ts_(h_)));
const f372=(h_)=>f67(h_,"Met 15-17 pt. en geen kleur waarin je hulp nodig hebt is het 2SA: de generieke trial.",f63(h_,"♠",3));
const f373=(h_,T_=f364,ts_=f370,s_="♣")=>((15<=T_(h_) && T_(h_)<=17) && (gelijk(ts_(h_),[s_])));
const f374=(h_,s_="♣",alle_=f369,M_="♠")=>f67(h_,((gelijk(len(alle_(h_)),1))?["Met 15-17 pt. en 2 of 3 verliezers in ",s_," vraag je daar om hulp."].join(''):plus("Met 15-17 pt. vraag je om hulp. Dat kan in meer kleuren: neem je langste",((gelijk(len((()=>{const u=[];for(const x_ of alle_(h_))if((gelijk(h_.n(x_),h_.n(s_))))u.push(x_);return u})()),1))?[", dus ",s_,"."].join(''):[", en bij gelijke lengte het laagste bod, dus ",s_,"."].join('')))),f63(h_,M_,3));
const f375=(h_,T_=f364,ts_=f370,s_="♦")=>((15<=T_(h_) && T_(h_)<=17) && (gelijk(ts_(h_),[s_])));
const f376=(h_,s_="♦",alle_=f369,M_="♠")=>f67(h_,((gelijk(len(alle_(h_)),1))?["Met 15-17 pt. en 2 of 3 verliezers in ",s_," vraag je daar om hulp."].join(''):plus("Met 15-17 pt. vraag je om hulp. Dat kan in meer kleuren: neem je langste",((gelijk(len((()=>{const u=[];for(const x_ of alle_(h_))if((gelijk(h_.n(x_),h_.n(s_))))u.push(x_);return u})()),1))?[", dus ",s_,"."].join(''):[", en bij gelijke lengte het laagste bod, dus ",s_,"."].join('')))),f63(h_,M_,3));
const f377=(h_,T_=f364,ts_=f370,s_="♥")=>((15<=T_(h_) && T_(h_)<=17) && (gelijk(ts_(h_),[s_])));
const f378=(h_,s_="♥",alle_=f369,M_="♠")=>f67(h_,((gelijk(len(alle_(h_)),1))?["Met 15-17 pt. en 2 of 3 verliezers in ",s_," vraag je daar om hulp."].join(''):plus("Met 15-17 pt. vraag je om hulp. Dat kan in meer kleuren: neem je langste",((gelijk(len((()=>{const u=[];for(const x_ of alle_(h_))if((gelijk(h_.n(x_),h_.n(s_))))u.push(x_);return u})()),1))?[", dus ",s_,"."].join(''):[", en bij gelijke lengte het laagste bod, dus ",s_,"."].join('')))),f63(h_,M_,3));
const f379=(h_,T_=f364)=>(T_(h_)>=18);
const f380=(h_)=>f67(h_,"Vanaf 18 pt. bied je meteen 4♠.",f63(h_,"♠",3));
const f381=(h_,M_="♠",A_=f310)=>((h_.n(M_)>=3) && (6<=A_(h_) && A_(h_)<=10));
const f382=(h_,A_=f310)=>(A_(h_)<=8);
const f383=(h_)=>f67(h_,"6-8 pt. is een minimum: afzwaaien.",f63(h_,"♠",5));
const f384=(h_,A_=f310)=>(A_(h_)>=9);
const f385=(h_)=>f67(h_,"Vanaf 9 pt. heb je een maximum: de manche.",f63(h_,"♠",5));
const f386=(h_,s_="♣",A_=f310)=>((gelijk(f238(h_.k(s_)),2)) && (A_(h_)>=9));
const f387=(h_)=>f67(h_,"Twee verliezers in ♣, maar vanaf 9 pt. heb je een maximum: toch de manche.",f63(h_,"♠",5));
const f388=(h_,s_="♣",A_=f310)=>((gelijk(f238(h_.k(s_)),2)) && (A_(h_)<=8));
const f389=(h_)=>f67(h_,"Twee verliezers in ♣ en 6-8 pt. is een minimum: niet verder.",f63(h_,"♠",5));
const f390=(h_,s_="♦",A_=f310)=>((gelijk(f238(h_.k(s_)),2)) && (A_(h_)>=9));
const f391=(h_)=>f67(h_,"Twee verliezers in ♦, maar vanaf 9 pt. heb je een maximum: toch de manche.",f63(h_,"♠",5));
const f392=(h_,s_="♦",A_=f310)=>((gelijk(f238(h_.k(s_)),2)) && (A_(h_)<=8));
const f393=(h_)=>f67(h_,"Twee verliezers in ♦ en 6-8 pt. is een minimum: niet verder.",f63(h_,"♠",5));
const f394=(h_,s_="♥")=>(f238(h_.k(s_))<=1);
const f395=(h_,s_="♥",A_=f310)=>((gelijk(f238(h_.k(s_)),2)) && (A_(h_)>=9));
const f396=(h_)=>f67(h_,"Twee verliezers in ♥, maar vanaf 9 pt. heb je een maximum: toch de manche.",f63(h_,"♠",5));
const f397=(h_,s_="♥",A_=f310)=>((gelijk(f238(h_.k(s_)),2)) && (A_(h_)<=8));
const f398=(h_)=>f67(h_,"Twee verliezers in ♥ en 6-8 pt. is een minimum: niet verder.",f63(h_,"♠",5));
const f399=(h_)=>true;
const f400=(h_,M_="♥")=>((6<=h_.p && h_.p<=10) && !(waar(true) && (h_.n(M_)>=6)));
const f401=(h_,M_="♥",o_="♠")=>((h_.n(M_)>=5) && (h_.n(o_)<4) && (max(h_.D,h_.C)<=5) && (max(h_.l)<=6));
const f402=(h_,rp_=f401)=>rp_(h_);
const f403=(h_,f_=f400,pre_=f402)=>(pre_(h_) && f_(h_));
const f404=(h_)=>(11<=h_.p && h_.p<=12);
const f405=(h_,f_=f404,pre_=f402)=>(pre_(h_) && f_(h_));
const f406=(h_)=>(13<=h_.p && h_.p<=17);
const f407=(h_,f_=f406,pre_=f402)=>(pre_(h_) && f_(h_));
const f408=(h_,M_="♥",o_="♠")=>((gelijk(h_.n(M_),4)) && (h_.n(o_)<((gelijk(M_,"♥"))?5:4)) && (6<=h_.p && h_.p<=10) && (max(h_.D,h_.C)<6));
const f409=(h_,rp_=f401)=>(rp_(h_) && (11<=h_.p && h_.p<=12));
const f410=(h_,M_="♥")=>((h_.n(M_)>=6) && (h_.p>=11));
const f411=(h_,M_="♥")=>((gelijk(h_.n(M_),5)) && (h_.p>=11) && (max(h_.D,h_.C)<5));
const f412=(h_,M_="♥")=>((gelijk(h_.n(M_),5)) && (h_.C>=5));
const f413=(h_,M_="♥")=>((gelijk(h_.n(M_),5)) && (h_.D>=5));
const f414=(h_,m_="♣",M_="♥")=>(h_.bal && (12<=h_.p && h_.p<=13) && (max(h_.S,h_.H)<=4) && (h_.n(M_)<4) && !((gelijk(M_,"♥")) && (gelijk(h_.S,4))) && ((gelijk(m_,"♣"))?((h_.C>=3) && (h_.C>=h_.D)):((h_.D>=4) && (h_.D>=h_.C))));
const f415=(h_,f_=f414)=>(f236(h_) && f_(h_));
const f416=(h_,f_=f415,m_="♣")=>(f242(h_,m_) && f_(h_));
const f417=(h_,M_="♥")=>(gelijk(h_.n(M_),3));
const f418=(h_,M_="♥")=>(h_.n(M_)<3);
const f419=(h_,rp_=f401)=>(rp_(h_) && (13<=h_.p && h_.p<=17));
const f420=(h_,M_="♥")=>(h_.n(M_)>=6);
const f421=(h_,M_="♥")=>((gelijk(h_.n(M_),5)) && (max(h_.D,h_.C)<5));
const f422=(h_,m_="♣",M_="♥")=>(h_.bal && (18<=h_.p && h_.p<=19) && (max(h_.S,h_.H)<=4) && (h_.n(M_)<4) && !((gelijk(M_,"♥")) && (gelijk(h_.S,4))) && ((gelijk(m_,"♣"))?((h_.C>=3) && (h_.C>=h_.D)):((h_.D>=4) && (h_.D>=h_.C))));
const f423=(h_,f_=f422)=>(f236(h_) && f_(h_));
const f424=(h_,f_=f423,m_="♣")=>(f242(h_,m_) && f_(h_));
const f425=(h_)=>(gelijk(h_.H,3));
const f426=(h_)=>(h_.H<3);
const f427=(h_,M_="♠")=>((6<=h_.p && h_.p<=10) && !(waar(true) && (h_.n(M_)>=6)));
const f428=(h_,M_="♠",o_="♥")=>((h_.n(M_)>=5) && (h_.n(o_)<4) && (max(h_.D,h_.C)<=5) && (max(h_.l)<=6));
const f429=(h_,rp_=f428)=>rp_(h_);
const f430=(h_,f_=f427,pre_=f429)=>(pre_(h_) && f_(h_));
const f431=(h_,f_=f404,pre_=f429)=>(pre_(h_) && f_(h_));
const f432=(h_,f_=f406,pre_=f429)=>(pre_(h_) && f_(h_));
const f433=(h_,M_="♠",o_="♥")=>((gelijk(h_.n(M_),4)) && (h_.n(o_)<((gelijk(M_,"♥"))?5:4)) && (6<=h_.p && h_.p<=10) && (max(h_.D,h_.C)<6));
const f434=(h_,rp_=f428)=>(rp_(h_) && (11<=h_.p && h_.p<=12));
const f435=(h_,M_="♠")=>((h_.n(M_)>=6) && (h_.p>=11));
const f436=(h_,M_="♠")=>((gelijk(h_.n(M_),5)) && (h_.p>=11) && (max(h_.D,h_.C)<5));
const f437=(h_,M_="♠")=>((gelijk(h_.n(M_),5)) && (h_.C>=5));
const f438=(h_,M_="♠")=>((gelijk(h_.n(M_),5)) && (h_.D>=5));
const f439=(h_,m_="♣",M_="♠")=>(h_.bal && (12<=h_.p && h_.p<=13) && (max(h_.S,h_.H)<=4) && (h_.n(M_)<4) && !((gelijk(M_,"♥")) && (gelijk(h_.S,4))) && ((gelijk(m_,"♣"))?((h_.C>=3) && (h_.C>=h_.D)):((h_.D>=4) && (h_.D>=h_.C))));
const f440=(h_,f_=f439)=>(f236(h_) && f_(h_));
const f441=(h_,f_=f440,m_="♣")=>(f242(h_,m_) && f_(h_));
const f442=(h_,M_="♠")=>(gelijk(h_.n(M_),3));
const f443=(h_,M_="♠")=>(h_.n(M_)<3);
const f444=(h_,rp_=f428)=>(rp_(h_) && (13<=h_.p && h_.p<=17));
const f445=(h_,M_="♠")=>(h_.n(M_)>=6);
const f446=(h_,M_="♠")=>((gelijk(h_.n(M_),5)) && (max(h_.D,h_.C)<5));
const f447=(h_,m_="♣",M_="♠")=>(h_.bal && (18<=h_.p && h_.p<=19) && (max(h_.S,h_.H)<=4) && (h_.n(M_)<4) && !((gelijk(M_,"♥")) && (gelijk(h_.S,4))) && ((gelijk(m_,"♣"))?((h_.C>=3) && (h_.C>=h_.D)):((h_.D>=4) && (h_.D>=h_.C))));
const f448=(h_,f_=f447)=>(f236(h_) && f_(h_));
const f449=(h_,f_=f448,m_="♣")=>(f242(h_,m_) && f_(h_));
const f450=(h_)=>(gelijk(h_.S,3));
const f451=(h_)=>((h_.S<3) && (gelijk(h_.H,4)));
const f452=(h_)=>((h_.S<3) && (h_.H<4));
const f453=(h_,m_="♦",M_="♥")=>(h_.bal && (12<=h_.p && h_.p<=13) && (max(h_.S,h_.H)<=4) && (h_.n(M_)<4) && !((gelijk(M_,"♥")) && (gelijk(h_.S,4))) && ((gelijk(m_,"♣"))?((h_.C>=3) && (h_.C>=h_.D)):((h_.D>=4) && (h_.D>=h_.C))));
const f454=(h_,f_=f453,m_="♦")=>(f242(h_,m_) && f_(h_));
const f455=(h_,m_="♦",M_="♥")=>(h_.bal && (18<=h_.p && h_.p<=19) && (max(h_.S,h_.H)<=4) && (h_.n(M_)<4) && !((gelijk(M_,"♥")) && (gelijk(h_.S,4))) && ((gelijk(m_,"♣"))?((h_.C>=3) && (h_.C>=h_.D)):((h_.D>=4) && (h_.D>=h_.C))));
const f456=(h_,f_=f455,m_="♦")=>(f242(h_,m_) && f_(h_));
const f457=(h_,m_="♦",M_="♠")=>(h_.bal && (12<=h_.p && h_.p<=13) && (max(h_.S,h_.H)<=4) && (h_.n(M_)<4) && !((gelijk(M_,"♥")) && (gelijk(h_.S,4))) && ((gelijk(m_,"♣"))?((h_.C>=3) && (h_.C>=h_.D)):((h_.D>=4) && (h_.D>=h_.C))));
const f458=(h_,f_=f457,m_="♦")=>(f242(h_,m_) && f_(h_));
const f459=(h_,m_="♦",M_="♠")=>(h_.bal && (18<=h_.p && h_.p<=19) && (max(h_.S,h_.H)<=4) && (h_.n(M_)<4) && !((gelijk(M_,"♥")) && (gelijk(h_.S,4))) && ((gelijk(m_,"♣"))?((h_.C>=3) && (h_.C>=h_.D)):((h_.D>=4) && (h_.D>=h_.C))));
const f460=(h_,f_=f459,m_="♦")=>(f242(h_,m_) && f_(h_));
const f461=(h_)=>((som((()=>{const u=[];for(const x_ of h_.l)u.push((x_>=5));return u})())<=1) && (h_.p<=19));
const f462=(h_)=>(h_.p>=15);
const f463=(h_)=>((h_.p<=13) && (h_.H>=3) && (h_.H>h_.S));
const f464=(h_)=>((h_.p<=13) && (h_.S>=3) && (h_.S>h_.H));
const f465=(h_)=>((h_.p<=13) && (gelijk(h_.S,h_.H)) && (max(h_.D,h_.C)<6));
const f466=(h_)=>((h_.p<=13) && (h_.C>=6) && (max(h_.S,h_.H)<3));
const f467=(h_)=>((h_.p<=13) && (h_.D>=6) && (max(h_.S,h_.H)<3));
const f468=(h_)=>((6<=h_.p && h_.p<=10) && (h_.S>=4) && (h_.H>=4) && (plus(h_.S,h_.H)<=9));
const f469=(h_)=>((h_.p<=8) && (gelijk(plus(h_.S,h_.H),9)));
const f470=(h_)=>((h_.p<=8) && (gelijk(h_.S,h_.H)));
const f471=(h_)=>((h_.p>=9) && (gelijk(h_.S,5)));
const f472=(h_)=>((h_.p>=9) && (gelijk(h_.H,5)));
const f473=(h_)=>((h_.p>=9) && (gelijk(h_.S,h_.H)));
const f474=(h_)=>((max(h_.S,h_.H)<5) && (max(h_.l)<6));
const f475=(h_)=>(h_.p<=(waar(true)?11:9));
const f476=(h_)=>((10<=h_.p && h_.p<=13) && (h_.H<3));
const f477=(h_)=>(((waar(true)?12:11)<=h_.p && h_.p<=13) && (h_.H>=3) && (h_.S<3));
const f478=(h_)=>(15<=h_.p && h_.p<=19);
const f479=(h_)=>((gelijk(max(h_.S,h_.H),6)) && (min(h_.S,h_.H)<4) && (9<=h_.p && h_.p<=11) && (max(h_.D,h_.C)<5));
const f480=(h_)=>(gelijk(h_.H,6));
const f481=(h_)=>(gelijk(h_.S,6));
const f482=(h_)=>plus("♥ is je kleur. ",f67(h_,"Vanaf 12 pt. bied je 4♥, en dat heb je hier altijd.",1));
const f483=(h_)=>((gelijk(h_.H,6)) && (h_.p<=10));
const f484=(h_)=>((gelijk(h_.S,6)) && (h_.p<=10));
const f485=(h_)=>((gelijk(h_.S,6)) && (gelijk(h_.p,11)));
const f486=(h_)=>((gelijk(h_.H,6)) && (gelijk(h_.p,11)));
const f487=(h_,M_="♥")=>(((16<=h_.p && h_.p<=20) && (max(h_.l)<6) && ((gelijk(M_,"♥")) || (h_.S>=2))) || (h_.p<=13));
const f488=(h_)=>(h_.p>=16);
const f489=(h_,m_="♣",M_="♥",o_="♠")=>((h_.n(m_)>=6) && (h_.n(M_)<=1) && (7<=h_.p && h_.p<=13) && (h_.n(o_)<4));
const f490=(h_,m_="♦",M_="♥",o_="♠")=>((h_.n(m_)>=6) && (h_.n(M_)<=1) && (7<=h_.p && h_.p<=13) && (h_.n(o_)<4));
const f491=(h_,M_="♥",o_="♠")=>((h_.n(o_)>=6) && (h_.n(M_)<=1) && (7<=h_.p && h_.p<=13));
const f492=(h_,M_="♥")=>((h_.n(M_)<=2) && (h_.p<=13) && (max((()=>{const u=[];for(const s_ of "♠♥♦♣")if((!gelijk(s_,M_)))u.push(h_.n(s_));return u})())<6));
const f493=(h_,M_="♥",o_="♠")=>((h_.n(o_)<4) && (max(h_.D,h_.C)<5) && (((gelijk(h_.n(M_),5)) && (6<=h_.p && h_.p<=11) && !((h_.p>=10) && h_.r20)) || ((gelijk(h_.n(M_),6)) && (6<=h_.p && h_.p<=8))));
const f494=(h_,M_="♥",o_="♠")=>((gelijk(h_.n(M_),5)) && (h_.p<=8) && (h_.n(o_)<3));
const f495=(h_,M_="♥",o_="♠")=>((gelijk(h_.n(M_),5)) && (h_.p<=8) && (gelijk(h_.n(o_),3)));
const f496=(h_,M_="♥",o_="♠")=>((gelijk(h_.n(M_),5)) && (h_.p>=9) && (gelijk(h_.n(o_),3)));
const f497=(h_,M_="♥",o_="♠")=>((gelijk(h_.n(M_),5)) && (h_.p>=9) && (h_.n(o_)<3));
const f498=(h_,M_="♠")=>(((16<=h_.p && h_.p<=20) && (max(h_.l)<6) && ((gelijk(M_,"♥")) || (h_.S>=2))) || (h_.p<=13));
const f499=(h_,m_="♣",M_="♠",o_="♥")=>((h_.n(m_)>=6) && (h_.n(M_)<=1) && (7<=h_.p && h_.p<=13) && (h_.n(o_)<4));
const f500=(h_,m_="♦",M_="♠",o_="♥")=>((h_.n(m_)>=6) && (h_.n(M_)<=1) && (7<=h_.p && h_.p<=13) && (h_.n(o_)<4));
const f501=(h_,M_="♠",o_="♥")=>((h_.n(o_)>=6) && (h_.n(M_)<=1) && (7<=h_.p && h_.p<=13));
const f502=(h_,M_="♠")=>((h_.n(M_)<=2) && (h_.p<=13) && (max((()=>{const u=[];for(const s_ of "♠♥♦♣")if((!gelijk(s_,M_)))u.push(h_.n(s_));return u})())<6));
const f503=(h_,M_="♠",o_="♥")=>((h_.n(o_)<4) && (max(h_.D,h_.C)<5) && (((gelijk(h_.n(M_),5)) && (6<=h_.p && h_.p<=11) && !((h_.p>=10) && h_.r20)) || ((gelijk(h_.n(M_),6)) && (6<=h_.p && h_.p<=8))));
const f504=(h_,M_="♠",o_="♥")=>((gelijk(h_.n(M_),5)) && (h_.p<=8) && (h_.n(o_)<3));
const f505=(h_,M_="♠",o_="♥")=>((gelijk(h_.n(M_),5)) && (h_.p<=8) && (gelijk(h_.n(o_),3)));
const f506=(h_,M_="♠",o_="♥")=>((gelijk(h_.n(M_),5)) && (h_.p>=9) && (gelijk(h_.n(o_),3)));
const f507=(h_,M_="♠",o_="♥")=>((gelijk(h_.n(M_),5)) && (h_.p>=9) && (h_.n(o_)<3));
const f508=(h_,M_="♥")=>((gelijk(h_.n(M_),5)) && (10<=h_.p && h_.p<=14));
const f509=(h_,o_="♠")=>(gelijk(h_.n(o_),4));
const f510=(h_,m_="♣")=>(gelijk(h_.n(m_),5));
const f511=(h_,m_="♦")=>(gelijk(h_.n(m_),5));
const f512=(h_,M_="♥",e_=[f508,[["3SA",f509,"5 krt. ♥ en 4 krt. ♠ met 10+ pt.: 3SA maakt je verdeling bekend."],["4♣",f510,"5 krt. ♥ en 5 krt. ♣: die tweede kleur bied je nu."],["4♦",f511,"5 krt. ♥ en 5 krt. ♦: die tweede kleur bied je nu."]]])=>(op(e_,0)(h_) || (f21(h_) && (gelijk(h_.n(M_),5)) && (gelijk(h_.p,9))));
const f513=(h_,M_="♠")=>((gelijk(h_.n(M_),5)) && (10<=h_.p && h_.p<=14));
const f514=(h_,o_="♥")=>(gelijk(h_.n(o_),4));
const f515=(h_,M_="♠",e_=[f513,[["3SA",f514,"5 krt. ♠ en 4 krt. ♥ met 10+ pt.: 3SA maakt je verdeling bekend."],["4♣",f510,"5 krt. ♠ en 5 krt. ♣: die tweede kleur bied je nu."],["4♦",f511,"5 krt. ♠ en 5 krt. ♦: die tweede kleur bied je nu."],["4♥",f136,"5-5 in ♥ en ♠: na 3♥ en 3♠ bied je 4♥."]]])=>(op(e_,0)(h_) || (f21(h_) && (gelijk(h_.n(M_),5)) && (gelijk(h_.p,9))));
const f516=(h_)=>((gelijk(f241(h_,0),"1♥")) && (h_.H<=6) && (h_.H>h_.S));
const f517=(h_)=>((3<=h_.S && h_.S<=4) && (12<=h_.p && h_.p<=14));
const f518=(h_,g_=f517)=>((!gelijk(h_.S,4)) && g_(h_));
const f519=(h_)=>plus([h_.S," krt. ♠ en 12-14 pt.: 2♠."].join(''),((max(h_.D,h_.C)>=4)?" Steun gaat voor je tweede kleur.":""));
const f520=(h_)=>((gelijk(h_.H,6)) && (h_.S<3) && (max(h_.D,h_.C)<4));
const f521=(h_)=>(f520(h_) && (11<=h_.p && h_.p<=14));
const f522=(h_)=>(f520(h_) && (15<=h_.p && h_.p<=17));
const f523=(h_,m_)=>((h_.n(m_)>=4) && (h_.n(m_)>h_.n(((gelijk(m_,"♣"))?"♦":"♣"))) && (h_.S<=3) && !((gelijk(h_.S,3)) && ((h_.p<15) || (h_.p>17))));
const f524=(h_,m_="♣")=>(f523(h_,m_) && (12<=h_.p && h_.p<=17));
const f525=(h_,m_)=>plus(["5+ krt. ♥ en 4+ krt. ",m_," met 12-17 pt.: je tweede kleur."].join(''),((gelijk(h_.S,3))?" Met 3 krt. ♠ steun je alleen met 12-14 pt.":""));
const f526=(h_,m_="♣")=>f525(h_,m_);
const f527=(h_,m_="♦")=>(f523(h_,m_) && (12<=h_.p && h_.p<=17));
const f528=(h_,m_="♦")=>f525(h_,m_);
const f529=(h_)=>((gelijk(h_.H,5)) && h_.bal && (h_.S<=2) && (max(h_.D,h_.C)<4) && (h_.p<=13));
const f530=(h_)=>((gelijk(h_.S,4)) && (15<=h_.p && h_.p<=17));
const f531=(h_,g_=f530)=>((!gelijk(h_.S,4)) && g_(h_));
const f532=(h_)=>((gelijk(h_.S,4)) && (18<=h_.p && h_.p<=19));
const f533=(h_,g_=f532)=>((!gelijk(h_.S,4)) && g_(h_));
const f534=(h_,m_)=>((h_.n(m_)>=4) && (h_.n(m_)>h_.n(((gelijk(m_,"♣"))?"♦":"♣"))) && (h_.S<3));
const f535=(h_,m_="♣")=>(f534(h_,m_) && (18<=h_.p && h_.p<=19));
const f536=(h_,m_="♦")=>(f534(h_,m_) && (18<=h_.p && h_.p<=19));
const f537=(h_,a_=12,c_=14)=>((gelijk(h_.S,4)) && (a_<=f62(h_) && f62(h_)<=c_));
const f538=(h_,t_="Met 4 krt. ♠ en 12-14 pt. steun je met 2♠.")=>f67(h_,t_);
const f539=(h_,a_=15,c_=17)=>((gelijk(h_.S,4)) && (a_<=f62(h_) && f62(h_)<=c_));
const f540=(h_,t_="Met 4 krt. ♠ en 15-17 pt. steun je met 3♠.")=>f67(h_,t_);
const f541=(h_,a_=18,c_=30)=>((gelijk(h_.S,4)) && (a_<=f62(h_) && f62(h_)<=c_));
const f542=(h_,t_="Met 4 krt. ♠ en vanaf 18 pt. steun je met 4♠.")=>f67(h_,t_);
const f543=(h_)=>((gelijk(h_.H,6)) && (gelijk(h_.S,3)) && (max(h_.D,h_.C)<4) && (15<=h_.p && h_.p<=17));
const f544=(h_,m_="♣")=>((gelijk(h_.S,3)) && (h_.n(m_)>=4) && (gelijk(h_.H,5)) && (18<=h_.p && h_.p<=19));
const f545=(h_,m_="♦")=>((gelijk(h_.S,3)) && (h_.n(m_)>=4) && (gelijk(h_.H,5)) && (18<=h_.p && h_.p<=19));
const f546=(h_,m_="♣")=>(gelijk(f241(h_,0),plus("1",m_)));
const f547=(h_,f_=f546)=>(f236(h_) && f_(h_));
const f548=(h_,f_=f547,m_="♣")=>(f242(h_,m_) && f_(h_));
const f549=(h_)=>((gelijk(h_.D,h_.C) && gelijk(h_.C,3)) && (gelijk(max(h_.S,h_.H),4)) && (12<=h_.p && h_.p<=13));
const f550=(h_,f_=f548)=>(f549(h_) || f_(h_));
const f551=(h_,M_="♥")=>(gelijk(h_.n(M_),4));
const f552=(h_,a_=12,b_=14,fit_=f551)=>(fit_(h_) && (a_<=h_.p && h_.p<=b_));
const f553=(h_,g_=f552,M_="♥")=>((!gelijk(h_.n(M_),4)) && g_(h_));
const f554=(h_,a_=15,b_=17,fit_=f551)=>(fit_(h_) && (a_<=h_.p && h_.p<=b_));
const f555=(h_,g_=f554,M_="♥")=>((!gelijk(h_.n(M_),4)) && g_(h_));
const f556=(h_,a_=18,b_=19,fit_=f551)=>(fit_(h_) && (a_<=h_.p && h_.p<=b_));
const f557=(h_,g_=f556,M_="♥")=>((!gelijk(h_.n(M_),4)) && g_(h_));
const f558=(h_,M_="♥")=>((h_.n(M_)<4) && !((gelijk(M_,"♥")) && (h_.S>=4)));
const f559=(h_,geen_=f558)=>(geen_(h_) && h_.bal && (12<=h_.p && h_.p<=13));
const f560=(h_,geen_=f558)=>(geen_(h_) && h_.bal && (18<=h_.p && h_.p<=19));
const f561=(h_,m_="♣",geen_=f558)=>(geen_(h_) && (gelijk(h_.n(m_),6)) && (op(h_.q,1)<4));
const f562=(h_,a_=11,c_=14,lang_=f561)=>(lang_(h_) && (a_<=h_.p && h_.p<=c_));
const f563=(h_,a_=15,c_=17,lang_=f561)=>(lang_(h_) && (a_<=h_.p && h_.p<=c_));
const f564=(h_,a_=18,c_=19,lang_=f561)=>(lang_(h_) && (a_<=h_.p && h_.p<=c_));
const f565=(h_)=>((gelijk(h_.S,4)) && (h_.H<4) && (12<=h_.p && h_.p<=17));
const f566=(h_)=>((gelijk(h_.S,4)) && (h_.H<4) && (18<=h_.p && h_.p<=19));
const f567=(h_,geen_=f558)=>(geen_(h_) && (h_.C>=5) && (h_.D>=4) && (h_.C>h_.D) && (16<=h_.p && h_.p<=19));
const f568=(h_,M_="♥")=>((gelijk(h_.n(M_),3)) && (min(h_.l)<=1) && (12<=h_.p && h_.p<=14));
const f569=(h_,g_=f568,M_="♥")=>((!gelijk(h_.n(M_),4)) && g_(h_));
const f570=(h_,M_="♥",a_=12,c_=14)=>((gelijk(h_.n(M_),4)) && (a_<=f62(h_) && f62(h_)<=c_));
const f571=(h_,t_="Met 4 krt. ♥ en 12-14 pt. steun je met 2♥.")=>f67(h_,t_);
const f572=(h_,M_="♥",a_=15,c_=17)=>((gelijk(h_.n(M_),4)) && (a_<=f62(h_) && f62(h_)<=c_));
const f573=(h_,t_="Met 4 krt. ♥ en 15-17 pt. steun je met 3♥.")=>f67(h_,t_);
const f574=(h_,M_="♥",a_=18,c_=30)=>((gelijk(h_.n(M_),4)) && (a_<=f62(h_) && f62(h_)<=c_));
const f575=(h_,t_="Met 4 krt. ♥ en vanaf 18 pt. steun je met 4♥.")=>f67(h_,t_);
const f576=(h_,M_="♠")=>(gelijk(h_.n(M_),4));
const f577=(h_,a_=12,b_=14,fit_=f576)=>(fit_(h_) && (a_<=h_.p && h_.p<=b_));
const f578=(h_,g_=f577,M_="♠")=>((!gelijk(h_.n(M_),4)) && g_(h_));
const f579=(h_,a_=15,b_=17,fit_=f576)=>(fit_(h_) && (a_<=h_.p && h_.p<=b_));
const f580=(h_,g_=f579,M_="♠")=>((!gelijk(h_.n(M_),4)) && g_(h_));
const f581=(h_,a_=18,b_=19,fit_=f576)=>(fit_(h_) && (a_<=h_.p && h_.p<=b_));
const f582=(h_,g_=f581,M_="♠")=>((!gelijk(h_.n(M_),4)) && g_(h_));
const f583=(h_,M_="♠")=>((h_.n(M_)<4) && !((gelijk(M_,"♥")) && (h_.S>=4)));
const f584=(h_,geen_=f583)=>(geen_(h_) && h_.bal && (12<=h_.p && h_.p<=13));
const f585=(h_,geen_=f583)=>(geen_(h_) && h_.bal && (18<=h_.p && h_.p<=19));
const f586=(h_,m_="♣",geen_=f583)=>(geen_(h_) && (gelijk(h_.n(m_),6)) && (op(h_.q,1)<4));
const f587=(h_,a_=11,c_=14,lang_=f586)=>(lang_(h_) && (a_<=h_.p && h_.p<=c_));
const f588=(h_,a_=15,c_=17,lang_=f586)=>(lang_(h_) && (a_<=h_.p && h_.p<=c_));
const f589=(h_,a_=18,c_=19,lang_=f586)=>(lang_(h_) && (a_<=h_.p && h_.p<=c_));
const f590=(h_,geen_=f583)=>(geen_(h_) && (h_.C>=5) && (h_.D>=4) && (h_.C>h_.D) && (16<=h_.p && h_.p<=19));
const f591=(h_,m_="♣")=>((h_.S<4) && (gelijk(h_.H,4)) && (h_.n(m_)>=5) && (16<=h_.p && h_.p<=19));
const f592=(h_,M_="♠")=>((gelijk(h_.n(M_),3)) && (min(h_.l)<=1) && (12<=h_.p && h_.p<=14));
const f593=(h_,g_=f592,M_="♠")=>((!gelijk(h_.n(M_),4)) && g_(h_));
const f594=(h_,M_="♠",a_=12,c_=14)=>((gelijk(h_.n(M_),4)) && (a_<=f62(h_) && f62(h_)<=c_));
const f595=(h_,M_="♠",a_=15,c_=17)=>((gelijk(h_.n(M_),4)) && (a_<=f62(h_) && f62(h_)<=c_));
const f596=(h_,M_="♠",a_=18,c_=30)=>((gelijk(h_.n(M_),4)) && (a_<=f62(h_) && f62(h_)<=c_));
const f597=(h_,m_="♦")=>(gelijk(f241(h_,0),plus("1",m_)));
const f598=(h_,f_=f597,m_="♦")=>(f242(h_,m_) && f_(h_));
const f599=(h_)=>((gelijk(h_.H,4)) || (h_.D<6));
const f600=(h_,g_=f553)=>(f599(h_) && g_(h_));
const f601=(h_,m_="♦",geen_=f558)=>(geen_(h_) && (gelijk(h_.n(m_),6)) && (op(h_.q,1)<4));
const f602=(h_,a_=11,c_=14,lang_=f601)=>(lang_(h_) && (a_<=h_.p && h_.p<=c_));
const f603=(h_,a_=15,c_=17,lang_=f601)=>(lang_(h_) && (a_<=h_.p && h_.p<=c_));
const f604=(h_,a_=18,c_=19,lang_=f601)=>(lang_(h_) && (a_<=h_.p && h_.p<=c_));
const f605=(h_,geen_=f558)=>(geen_(h_) && (h_.D>=5) && (h_.C>=4) && (12<=h_.p && h_.p<=17));
const f606=(h_)=>((gelijk(h_.H,3)) && (min(h_.l)<=1) && (12<=h_.p && h_.p<=14));
const f607=(h_,kort_=f606)=>!waar(kort_(h_));
const f608=(h_,g_=f605)=>(f607(h_) && g_(h_));
const f609=(h_,g_=f569)=>(f599(h_) && g_(h_));
const f610=(h_,g_=f570)=>(f599(h_) && g_(h_));
const f611=(h_,m_="♦",geen_=f583)=>(geen_(h_) && (gelijk(h_.n(m_),6)) && (op(h_.q,1)<4));
const f612=(h_,a_=11,c_=14,lang_=f611)=>(lang_(h_) && (a_<=h_.p && h_.p<=c_));
const f613=(h_,a_=15,c_=17,lang_=f611)=>(lang_(h_) && (a_<=h_.p && h_.p<=c_));
const f614=(h_,a_=18,c_=19,lang_=f611)=>(lang_(h_) && (a_<=h_.p && h_.p<=c_));
const f615=(h_,geen_=f583)=>(geen_(h_) && (h_.D>=5) && (h_.C>=4) && (12<=h_.p && h_.p<=17));
const f616=(h_,m_="♦")=>((h_.S<4) && (gelijk(h_.H,4)) && (h_.n(m_)>=5) && (16<=h_.p && h_.p<=19));
const f617=(h_)=>(gelijk(f241(h_,0),"1♣"));
const f618=(h_,f_=f617)=>(f236(h_) && f_(h_));
const f619=(h_,f_=f618,m_="♣")=>(f242(h_,m_) && f_(h_));
const f620=(h_,f_=f619)=>(f549(h_) || f_(h_));
const f621=(h_,M_="♥")=>((gelijk(h_.n(M_),4)) && (h_.C>=5) && (16<=h_.p && h_.p<=19));
const f622=(h_,M_="♠")=>((gelijk(h_.n(M_),4)) && (h_.C>=5) && (16<=h_.p && h_.p<=19));
const f623=(h_)=>(h_.bal && (12<=h_.p && h_.p<=13));
const f624=(h_)=>plus("Evenwichtig met 12-13 pt.: 1SA.",((gelijk(max(h_.S,h_.H),4))?" Je vierkaart hoog sla je over: partner heeft er meestal geen, en 1♥ of 1♠ is 16-19 pt.":""));
const f625=(h_)=>((gelijk(h_.C,5)) && (min(h_.l)<=1) && (h_.D<4) && (11<=h_.p && h_.p<=15));
const f626=(h_)=>((gelijk(h_.C,6)) && (15<=h_.p && h_.p<=17));
const f627=(h_)=>(f3(h_) || (h_.p<=15));
const f628=(h_,g_=f626)=>(f627(h_) && g_(h_));
const f629=(h_)=>((gelijk(h_.C,6)) && (18<=h_.p && h_.p<=19));
const f630=(h_,g_=f629)=>(f627(h_) && g_(h_));
const f631=(h_)=>((gelijk(h_.C,6)) && (11<=h_.p && h_.p<=14));
const f632=(h_)=>(h_.bal && (18<=h_.p && h_.p<=19));
const f633=(h_)=>(gelijk(f241(h_,0),"1♦"));
const f634=(h_,f_=f633,m_="♦")=>(f242(h_,m_) && f_(h_));
const f635=(h_)=>((gelijk(h_.D,6)) && (11<=h_.p && h_.p<=14));
const f636=(h_,M_="♥")=>((gelijk(h_.n(M_),4)) && (h_.D>=5) && (16<=h_.p && h_.p<=19));
const f637=(h_,M_="♠")=>((gelijk(h_.n(M_),4)) && (h_.D>=5) && (16<=h_.p && h_.p<=19));
const f638=(h_)=>(h_.bal && (12<=h_.p && h_.p<=13) && (max(h_.S,h_.H)<4));
const f639=(h_)=>((gelijk(h_.D,6)) && (15<=h_.p && h_.p<=17));
const f640=(h_)=>((gelijk(h_.D,6)) && (18<=h_.p && h_.p<=19));
const f641=(h_)=>((gelijk(h_.D,6)) && (gelijk(h_.S,3)) && (15<=h_.p && h_.p<=19) && (som((()=>{const u=[];for(const k_ of "AHVB")u.push((zit(k_,h_.k("♠"))));return u})())>=2) && (h_.H<4));
const f642=(h_)=>((gelijk(h_.C,4)) && (12<=h_.p && h_.p<=14) && (max(h_.S,h_.H)<4));
const f643=(h_)=>(h_.H>=h_.S);
const f644=(h_)=>((gelijk(h_.S,h_.H))?"4-4 in de hoge kleuren: dan bied je altijd 2♥.":"♥ is je langste hoge kleur.");
const f645=(h_)=>(h_.S>h_.H);
const f646=(na_,h_)=>false;
const f647=(na_,h_)=>{var e_=op(P,na_);if((!waar(op(e_,0)(h_)) || f646(na_,h_))){return null;}var ok_=(()=>{const u=[];for(const r_ of op(e_,1))if(waar(op(r_,1)(h_)))u.push(op(r_,0));return u})();return ((gelijk(len(ok_),1))?ok_.pop():null);};
const f648=(h_,m_="♣",M_="♥")=>((h_.n(M_)>=4) && (f62(h_)<=16) && (gelijk(f647(plus("1",m_),h_),plus("1",M_))));
const f649=(t_)=>((t_<=10)?0:((t_<=12)?1:2));
const f650=(h_,f_=f648,M_="♥",vak_=f649)=>(f_(h_) && (gelijk(vak_(f62(h_)),vak_((plus(f62(h_),h_.n(M_))-4)))));
const f651=(h_)=>(f62(h_)<=10);
const f652=(h_)=>f67(h_,"T/m 10 pt. pas je.");
const f653=(h_)=>(11<=f62(h_) && f62(h_)<=12);
const f654=(h_,M_="♥")=>f67(h_,["Met 11-12 pt. nodig je uit met 3",M_,"."].join(''));
const f655=(h_)=>(f62(h_)>=13);
const f656=(h_,M_="♥")=>f67(h_,["Vanaf 13 pt. bied je 4",M_,"."].join(''));
const f657=(h_,m_="♣",M_="♥")=>((gelijk(h_.n(M_),4)) && (12<=h_.p && h_.p<=14) && ((gelijk(f240(h_,false),plus("1",m_))) || ((gelijk(m_,"♣")) && f549(h_))));
const f658=(h_,f_=f657)=>(f236(h_) && f_(h_));
const f659=(h_,f_=f658,m_="♣")=>(f242(h_,m_) && f_(h_));
const f660=(h_,f_=f659)=>(f_(h_) && (f62(h_)<=14));
const f661=(h_)=>(gelijk(f62(h_),12));
const f662=(h_)=>f67(h_,"Met 12 pt. heb je een minimum en pas je.");
const f663=(h_,M_="♥")=>f67(h_,["Vanaf 13 pt. neem je de uitnodiging aan met 4",M_,"."].join(''));
const f664=(h_,m_="♣",M_="♠")=>((h_.n(M_)>=4) && (f62(h_)<=16) && (gelijk(f647(plus("1",m_),h_),plus("1",M_))));
const f665=(h_,f_=f664,M_="♠",vak_=f649)=>(f_(h_) && (gelijk(vak_(f62(h_)),vak_((plus(f62(h_),h_.n(M_))-4)))));
const f666=(h_,M_="♠")=>f67(h_,["Met 11-12 pt. nodig je uit met 3",M_,"."].join(''));
const f667=(h_,M_="♠")=>f67(h_,["Vanaf 13 pt. bied je 4",M_,"."].join(''));
const f668=(h_,m_="♣",M_="♠")=>((gelijk(h_.n(M_),4)) && (12<=h_.p && h_.p<=14) && ((gelijk(f240(h_,false),plus("1",m_))) || ((gelijk(m_,"♣")) && f549(h_))));
const f669=(h_,f_=f668)=>(f236(h_) && f_(h_));
const f670=(h_,f_=f669,m_="♣")=>(f242(h_,m_) && f_(h_));
const f671=(h_,f_=f670)=>(f_(h_) && (f62(h_)<=14));
const f672=(h_,M_="♠")=>f67(h_,["Vanaf 13 pt. neem je de uitnodiging aan met 4",M_,"."].join(''));
const f673=(h_,m_="♦",M_="♥")=>((h_.n(M_)>=4) && (f62(h_)<=16) && (gelijk(f647(plus("1",m_),h_),plus("1",M_))));
const f674=(h_,f_=f673,M_="♥",vak_=f649)=>(f_(h_) && (gelijk(vak_(f62(h_)),vak_((plus(f62(h_),h_.n(M_))-4)))));
const f675=(h_,m_="♦",M_="♥")=>((gelijk(h_.n(M_),4)) && (12<=h_.p && h_.p<=14) && ((gelijk(f240(h_,false),plus("1",m_))) || ((gelijk(m_,"♣")) && f549(h_))));
const f676=(h_,f_=f675,m_="♦")=>(f242(h_,m_) && f_(h_));
const f677=(h_,f_=f676)=>(f_(h_) && (f62(h_)<=14));
const f678=(h_,m_="♦",M_="♠")=>((h_.n(M_)>=4) && (f62(h_)<=16) && (gelijk(f647(plus("1",m_),h_),plus("1",M_))));
const f679=(h_,f_=f678,M_="♠",vak_=f649)=>(f_(h_) && (gelijk(vak_(f62(h_)),vak_((plus(f62(h_),h_.n(M_))-4)))));
const f680=(h_,m_="♦",M_="♠")=>((gelijk(h_.n(M_),4)) && (12<=h_.p && h_.p<=14) && ((gelijk(f240(h_,false),plus("1",m_))) || ((gelijk(m_,"♣")) && f549(h_))));
const f681=(h_,f_=f680,m_="♦")=>(f242(h_,m_) && f_(h_));
const f682=(h_,f_=f681)=>(f_(h_) && (f62(h_)<=14));
const f683=(h_,t_)=>{return plus(som((()=>{const u=[];for(const x_ of h_.h)u.push((zit("A",x_)));return u})()),(zit("H",h_.k(t_))));};
const f684=(h_)=>{var k_=f683(h_,"♣");var v_=(zit("V",h_.k("♣")));return ((k_<5) && (gelijk("5♣",op(["5♣","5♦",(waar(v_)?"5♠":"5♥"),"5♣","5♦"],k_))));};
const f685=(h_)=>{var k_=f683(h_,"♣");var a_=som((()=>{const u=[];for(const x_ of h_.h)u.push((zit("A",x_)));return u})());return plus(plus(plus(["RKC met ♣ als troef: ",a_," ",((gelijk(a_,1))?"aas":"azen")].join(''),((zit("H",h_.k("♣")))?" en ♣H":", geen ♣H")),[", dus ",k_," keycard",((gelijk(k_,1))?"":"s"),"."].join('')),((gelijk(k_,2))?[" Met twee keycards vertel je ook over ♣V: die heb je ",((zit("V",h_.k("♣")))?"wel":"niet"),"."].join(''):" 5♣ is 0 of 3, 5♦ is 1 of 4."));};
const f686=(h_)=>{var k_=f683(h_,"♣");var v_=(zit("V",h_.k("♣")));return ((k_<5) && (gelijk("5♦",op(["5♣","5♦",(waar(v_)?"5♠":"5♥"),"5♣","5♦"],k_))));};
const f687=(h_)=>{var k_=f683(h_,"♣");var v_=(zit("V",h_.k("♣")));return ((k_<5) && (gelijk("5♥",op(["5♣","5♦",(waar(v_)?"5♠":"5♥"),"5♣","5♦"],k_))));};
const f688=(h_)=>{var k_=f683(h_,"♣");var v_=(zit("V",h_.k("♣")));return ((k_<5) && (gelijk("5♠",op(["5♣","5♦",(waar(v_)?"5♠":"5♥"),"5♣","5♦"],k_))));};
const f689=(h_,M_="♥")=>((h_.p>=12) && (gelijk(f241(h_,0),plus("1",M_))) && (h_.n(M_)<=6) && (h_.n(op({"♥":"♠","♠":"♥"},M_))<=4) && (op(h_.q,1)<5));
const f690=(h_)=>(h_.bal && (h_.p<=13));
const f691=(h_,an_=["♣","♦"])=>(()=>{const u=[];for(const s_ of an_)if(((h_.n(s_)>=4) && (gelijk(h_.n(s_),max((()=>{const u=[];for(const x_ of an_)u.push(h_.n(x_));return u})())))))u.push(s_);return u})();
const f692=(h_,s_="♣",M_="♥",lang_=f691)=>((gelijk(h_.n(M_),5)) && (gelijk(lang_(h_),[s_])) && (h_.p<=17));
const f693=(h_,s_="♦",M_="♥",lang_=f691)=>((gelijk(h_.n(M_),5)) && (gelijk(lang_(h_),[s_])) && (h_.p<=17));
const f694=(h_,M_="♥",an_=["♣","♦"])=>((gelijk(h_.n(M_),6)) && alle((()=>{const u=[];for(const s_ of an_)u.push((h_.n(s_)<4));return u})()));
const f695=(h_,een6_=f694)=>(een6_(h_) && (h_.p<=14));
const f696=(h_,een6_=f694)=>(een6_(h_) && (15<=h_.p && h_.p<=17));
const f697=(h_,s_="♣",M_="♥",lang_=f691)=>((gelijk(h_.n(M_),5)) && (gelijk(lang_(h_),[s_])) && (18<=h_.p && h_.p<=19));
const f698=(h_,s_="♦",M_="♥",lang_=f691)=>((gelijk(h_.n(M_),5)) && (gelijk(lang_(h_),[s_])) && (18<=h_.p && h_.p<=19));
const f699=(h_,M_="♠")=>((h_.p>=12) && (gelijk(f241(h_,0),plus("1",M_))) && (h_.n(M_)<=6) && (h_.n(op({"♥":"♠","♠":"♥"},M_))<=4) && (op(h_.q,1)<5));
const f700=(h_,an_=["♣","♦","♥"])=>(()=>{const u=[];for(const s_ of an_)if(((h_.n(s_)>=4) && (gelijk(h_.n(s_),max((()=>{const u=[];for(const x_ of an_)u.push(h_.n(x_));return u})())))))u.push(s_);return u})();
const f701=(h_,s_="♣",M_="♠",lang_=f700)=>((gelijk(h_.n(M_),5)) && (gelijk(lang_(h_),[s_])) && (h_.p<=17));
const f702=(h_,s_="♦",M_="♠",lang_=f700)=>((gelijk(h_.n(M_),5)) && (gelijk(lang_(h_),[s_])) && (h_.p<=17));
const f703=(h_,s_="♥",M_="♠",lang_=f700)=>((gelijk(h_.n(M_),5)) && (gelijk(lang_(h_),[s_])) && (h_.p<=17));
const f704=(h_,M_="♠",an_=["♣","♦","♥"])=>((gelijk(h_.n(M_),6)) && alle((()=>{const u=[];for(const s_ of an_)u.push((h_.n(s_)<4));return u})()));
const f705=(h_,een6_=f704)=>(een6_(h_) && (h_.p<=14));
const f706=(h_,een6_=f704)=>(een6_(h_) && (15<=h_.p && h_.p<=17));
const f707=(h_,s_="♣",M_="♠",lang_=f700)=>((gelijk(h_.n(M_),5)) && (gelijk(lang_(h_),[s_])) && (18<=h_.p && h_.p<=19));
const f708=(h_,s_="♦",M_="♠",lang_=f700)=>((gelijk(h_.n(M_),5)) && (gelijk(lang_(h_),[s_])) && (18<=h_.p && h_.p<=19));
const f709=(h_,s_="♥",M_="♠",lang_=f700)=>((gelijk(h_.n(M_),5)) && (gelijk(lang_(h_),[s_])) && (18<=h_.p && h_.p<=19));
const f710=(h_,m_="♣")=>((gelijk(f647(plus("1",m_),h_),"1♥")) && (gelijk(h_.H,4)) && (h_.S<4) && (h_.p<=10) && (max(h_.D,h_.C)<6));
const f711=(h_,m_="♣")=>((gelijk(f647(plus("1",m_),h_),"1♥")) && (h_.S>=4));
const f712=(h_,f_=f710,S4_=f711)=>(f_(h_) || S4_(h_));
const f713=(h_)=>((5<=h_.H && h_.H<=6) && (h_.S<4) && (max(h_.D,h_.C)<=4));
const f714=(h_,f_=f712,rp_=f713)=>(rp_(h_) || f_(h_));
const f715=(h_,f_=f399)=>((h_.S<4) && f_(h_));
const f716=(h_)=>[h_.p," pt., 4 krt. ♥ en geen 4 krt. ♠: 1SA. Dat is 6-10 pt. Op 1♠ pas je niet."].join('');
const f717=(h_,T_=f92)=>((h_.S>=4) && (T_(h_)<=10));
const f718=(h_)=>f67(h_,"4 krt. ♠ en 6-10 pt.: 2♠.",f63(h_,"♠",4));
const f719=(h_,T_=f92)=>((h_.S>=4) && (11<=T_(h_) && T_(h_)<=12));
const f720=(h_)=>f67(h_,"4 krt. ♠ en 11-12 pt.: 3♠ nodigt uit.",f63(h_,"♠",4));
const f721=(h_,T_=f92)=>((h_.S>=4) && (13<=T_(h_) && T_(h_)<=17));
const f722=(h_)=>f67(h_,"4 krt. ♠ en 13+ pt.: 4♠.",f63(h_,"♠",4));
const f723=(h_,rp_=f713)=>(rp_(h_) && (6<=h_.p && h_.p<=10) && (gelijk(h_.H,5)));
const f724=(h_,rp_=f713)=>(rp_(h_) && (11<=h_.p && h_.p<=12));
const f725=(h_,rp_=f713)=>(rp_(h_) && (13<=h_.p && h_.p<=17));
const f726=(h_,m_="♦")=>((gelijk(f647(plus("1",m_),h_),"1♥")) && (gelijk(h_.H,4)) && (h_.S<4) && (h_.p<=10) && (max(h_.D,h_.C)<6));
const f727=(h_,m_="♦")=>((gelijk(f647(plus("1",m_),h_),"1♥")) && (h_.S>=4));
const f728=(h_,f_=f726,S4_=f727)=>(f_(h_) || S4_(h_));
const f729=(h_,f_=f728,rp_=f713)=>(rp_(h_) || f_(h_));
const f730=(h_,m_="♣",M_="♥")=>((h_.p>=12) && (gelijk(f241(h_,0),plus("1",m_))) && (h_.n(M_)>=3));
const f731=(h_,M_="♥")=>f64(h_,M_,6);
const f732=(h_,T_=f731)=>(T_(h_)<=14);
const f733=(h_)=>f67(h_,"T/m 14 pt. pas je.",f63(h_,"♥",6));
const f734=(h_,T_=f731)=>(15<=T_(h_) && T_(h_)<=17);
const f735=(h_)=>f67(h_,"Met 15-17 pt. nodig je uit met 3♥.",f63(h_,"♥",6));
const f736=(h_,T_=f731)=>(T_(h_)>=18);
const f737=(h_)=>f67(h_,"Vanaf 18 pt. bied je 4♥.",f63(h_,"♥",6));
const f738=(h_,m_="♣",M_="♥")=>((gelijk(f647(plus("1",m_),h_),plus("2",M_))) && ((h_.p>=9) || (f62(h_)<=8)));
const f739=(h_)=>(h_.p<=8);
const f740=(h_)=>(h_.p>=9);
const f741=(h_,m_="♣",M_="♠")=>((h_.p>=12) && (gelijk(f241(h_,0),plus("1",m_))) && (h_.n(M_)>=3));
const f742=(h_,M_="♠")=>f64(h_,M_,6);
const f743=(h_,T_=f742)=>(T_(h_)<=14);
const f744=(h_)=>f67(h_,"T/m 14 pt. pas je.",f63(h_,"♠",6));
const f745=(h_,T_=f742)=>(15<=T_(h_) && T_(h_)<=17);
const f746=(h_)=>f67(h_,"Met 15-17 pt. nodig je uit met 3♠.",f63(h_,"♠",6));
const f747=(h_,T_=f742)=>(T_(h_)>=18);
const f748=(h_)=>f67(h_,"Vanaf 18 pt. bied je 4♠.",f63(h_,"♠",6));
const f749=(h_,m_="♣",M_="♠")=>((gelijk(f647(plus("1",m_),h_),plus("2",M_))) && ((h_.p>=9) || (f62(h_)<=8)));
const f750=(h_,m_="♦",M_="♥")=>((h_.p>=12) && (gelijk(f241(h_,0),plus("1",m_))) && (h_.n(M_)>=3));
const f751=(h_,m_="♦",M_="♥")=>((gelijk(f647(plus("1",m_),h_),plus("2",M_))) && ((h_.p>=9) || (f62(h_)<=8)));
const f752=(h_,m_="♦",M_="♠")=>((h_.p>=12) && (gelijk(f241(h_,0),plus("1",m_))) && (h_.n(M_)>=3));
const f753=(h_,m_="♦",M_="♠")=>((gelijk(f647(plus("1",m_),h_),plus("2",M_))) && ((h_.p>=9) || (f62(h_)<=8)));
const f754=(h_,M_="♥")=>(gelijk(f647(plus("1",M_),h_),"1SA"));
const f755=(h_,s_="♣")=>((h_.n(s_)>=4) && (h_.p<=8));
const f756=(h_,s_="♣",M_="♥")=>((gelijk(h_.n(M_),2)) && (h_.n(s_)<=3) && (h_.p<=8));
const f757=(h_,s_="♣")=>((h_.n(s_)<=3) && (h_.p>=9));
const f758=(h_,s_="♣")=>((h_.n(s_)>=4) && (h_.p>=9));
const f759=(h_,s_="♦")=>((h_.n(s_)>=4) && (h_.p<=8));
const f760=(h_,s_="♦",M_="♥")=>((gelijk(h_.n(M_),2)) && (h_.n(s_)<=3) && (h_.p<=8));
const f761=(h_,s_="♦")=>((h_.n(s_)<=3) && (h_.p>=9));
const f762=(h_,s_="♦")=>((h_.n(s_)>=4) && (h_.p>=9));
const f763=(h_,M_="♠")=>(gelijk(f647(plus("1",M_),h_),"1SA"));
const f764=(h_,s_="♣",M_="♠")=>((gelijk(h_.n(M_),2)) && (h_.n(s_)<=3) && (h_.p<=8));
const f765=(h_,s_="♦",M_="♠")=>((gelijk(h_.n(M_),2)) && (h_.n(s_)<=3) && (h_.p<=8));
const f766=(h_,s_="♥")=>((h_.n(s_)>=4) && (h_.p<=8));
const f767=(h_,s_="♥",M_="♠")=>((gelijk(h_.n(M_),2)) && (h_.n(s_)<=3) && (h_.p<=8));
const f768=(h_,s_="♥")=>((h_.n(s_)<=3) && (h_.p>=9));
const f769=(h_,s_="♥")=>((h_.n(s_)>=4) && (h_.p>=9));
const f770=(h_,o_="♣")=>(gelijk(f647(plus("1",o_),h_),"1SA"));
const f771=(h_)=>(gelijk(h_.p,6));
const f772=(h_)=>(h_.p>=7);
const f773=(h_)=>[h_.p," pt. tegenover 18-19: 3SA. Passen doe je alleen met 6 pt."].join('');
const f774=(h_,o_="♦")=>(gelijk(f647(plus("1",o_),h_),"1SA"));
const f775=(h_,o_="♥")=>(gelijk(f647(plus("1",o_),h_),"1SA"));
const f776=(h_,o_="♠")=>(gelijk(f647(plus("1",o_),h_),"1SA"));
const f777=(h_,m_="♣")=>((h_.p>=12) && (gelijk(f241(h_,0),plus("1",m_))));
const f778=(h_,m_="♣")=>(()=>{const u=[];for(const s_ of "♣♦♥♠")if(((!gelijk(s_,m_)) && (h_.n(s_)>=4)))u.push(s_);return u})();
const f779=(h_,m_="♣",vier_=f778)=>((gelijk(h_.n(m_),6)) && !waar(vier_(h_)));
const f780=(h_,zes_=f779)=>(zes_(h_) && (h_.p<=14));
const f781=(h_,zes_=f779)=>(zes_(h_) && (15<=h_.p && h_.p<=17));
const f782=(h_,s_="♦",m_="♣",vier_=f778)=>((h_.n(m_)>=5) && (h_.n(m_)>h_.n(s_)) && (gelijk(vier_(h_),[s_])) && (16<=h_.p && h_.p<=19));
const f783=(h_,s_="♥",m_="♣",vier_=f778)=>((h_.n(m_)>=5) && (h_.n(m_)>h_.n(s_)) && (gelijk(vier_(h_),[s_])) && (16<=h_.p && h_.p<=19));
const f784=(h_,s_="♠",m_="♣",vier_=f778)=>((h_.n(m_)>=5) && (h_.n(m_)>h_.n(s_)) && (gelijk(vier_(h_),[s_])) && (16<=h_.p && h_.p<=19));
const f785=(h_,m_="♣")=>((12<=h_.p && h_.p<=17) && h_.bal && (gelijk(f241(h_,0),plus("1",m_))));
const f786=(h_)=>(h_.p<=12);
const f787=(h_)=>(h_.p>=13);
const f788=(h_,m_="♣",M_="♥")=>((gelijk(f647(plus("1",m_),h_),plus("1",M_))) && (h_.n(op({"♥":"♠","♠":"♥"},M_))<=4) && (h_.n(m_)<=3));
const f789=(h_,M_="♥")=>((h_.p<=10) && (h_.n(M_)<=5));
const f790=(h_)=>(h_.bal && (11<=h_.p && h_.p<=12));
const f791=(h_)=>(h_.bal && (13<=h_.p && h_.p<=15));
const f792=(h_,m_="♣",M_="♥")=>((h_.p>=12) && (gelijk(h_.n(m_),6)) && (gelijk(f647(["1",m_," > 1",M_].join(''),h_),plus("2",m_))));
const f793=(h_,m_="♣",M_="♠")=>((gelijk(f647(plus("1",m_),h_),plus("1",M_))) && (h_.n(op({"♥":"♠","♠":"♥"},M_))<=4) && (h_.n(m_)<=3));
const f794=(h_,M_="♠")=>((h_.p<=10) && (h_.n(M_)<=5));
const f795=(h_,m_="♣",M_="♠")=>((h_.p>=12) && (gelijk(h_.n(m_),6)) && (gelijk(f647(["1",m_," > 1",M_].join(''),h_),plus("2",m_))));
const f796=(h_,m_="♣")=>((h_.p>=12) && (gelijk(f647(["1",m_," > 1♥"].join(''),h_),"1♠")) && (h_.n(m_)<=5) && (op(h_.q,1)<5));
const f797=(h_)=>(f796(h_) || ((h_.p>=12) && (gelijk(h_.n("♣"),6)) && (gelijk(f647(["1","♣"," > 1♥"].join(''),h_),"1♠"))));
const f798=(h_,m_="♣")=>(h_.n(m_)<6);
const f799=(h_,g_=f85)=>(f798(h_) && g_(h_));
const f800=(h_)=>[h_.p," pt.: passen. Vanaf 16 pt. nodig je uit met 2SA."].join('');
const f801=(h_)=>(16<=h_.p && h_.p<=17);
const f802=(h_,g_=f801)=>(f798(h_) && g_(h_));
const f803=(h_,m_="♣")=>((gelijk(h_.n(m_),6)) && (h_.p<=14));
const f804=(h_,m_="♣")=>((gelijk(h_.n(m_),6)) && (15<=h_.p && h_.p<=17));
const f805=(h_,n_="1♣ > 1♥ > 1♠")=>(gelijk(f647(n_,h_),"1SA"));
const f806=(h_,m_="♦")=>((h_.p>=12) && (gelijk(f241(h_,0),plus("1",m_))));
const f807=(h_,m_="♦")=>(()=>{const u=[];for(const s_ of "♣♦♥♠")if(((!gelijk(s_,m_)) && (h_.n(s_)>=4)))u.push(s_);return u})();
const f808=(h_,m_="♦",vier_=f807)=>((gelijk(h_.n(m_),6)) && !waar(vier_(h_)));
const f809=(h_,zes_=f808)=>(zes_(h_) && (h_.p<=14));
const f810=(h_,zes_=f808)=>(zes_(h_) && (15<=h_.p && h_.p<=17));
const f811=(h_,s_="♥",m_="♦",vier_=f807)=>((h_.n(m_)>=5) && (h_.n(m_)>h_.n(s_)) && (gelijk(vier_(h_),[s_])) && (16<=h_.p && h_.p<=19));
const f812=(h_,s_="♠",m_="♦",vier_=f807)=>((h_.n(m_)>=5) && (h_.n(m_)>h_.n(s_)) && (gelijk(vier_(h_),[s_])) && (16<=h_.p && h_.p<=19));
const f813=(h_,m_="♦")=>((12<=h_.p && h_.p<=17) && h_.bal && (gelijk(f241(h_,0),plus("1",m_))));
const f814=(h_,m_="♦",M_="♥")=>((gelijk(f647(plus("1",m_),h_),plus("1",M_))) && (h_.n(op({"♥":"♠","♠":"♥"},M_))<=4) && (h_.n(m_)<=3));
const f815=(h_,m_="♦",M_="♥")=>((h_.p>=12) && (gelijk(h_.n(m_),6)) && (gelijk(f647(["1",m_," > 1",M_].join(''),h_),plus("2",m_))));
const f816=(h_,m_="♦",M_="♠")=>((gelijk(f647(plus("1",m_),h_),plus("1",M_))) && (h_.n(op({"♥":"♠","♠":"♥"},M_))<=4) && (h_.n(m_)<=3));
const f817=(h_,m_="♦",M_="♠")=>((h_.p>=12) && (gelijk(h_.n(m_),6)) && (gelijk(f647(["1",m_," > 1",M_].join(''),h_),plus("2",m_))));
const f818=(h_,m_="♦")=>((h_.p>=12) && (gelijk(f647(["1",m_," > 1♥"].join(''),h_),"1♠")) && (h_.n(m_)<=5) && (op(h_.q,1)<5));
const f819=(h_)=>(f818(h_) || ((h_.p>=12) && (gelijk(h_.n("♦"),6)) && (gelijk(f647(["1","♦"," > 1♥"].join(''),h_),"1♠"))));
const f820=(h_,m_="♦")=>(h_.n(m_)<6);
const f821=(h_,g_=f85)=>(f820(h_) && g_(h_));
const f822=(h_,g_=f801)=>(f820(h_) && g_(h_));
const f823=(h_,m_="♦")=>((gelijk(h_.n(m_),6)) && (h_.p<=14));
const f824=(h_,m_="♦")=>((gelijk(h_.n(m_),6)) && (15<=h_.p && h_.p<=17));
const f825=(h_,n_="1♦ > 1♥ > 1♠")=>(gelijk(f647(n_,h_),"1SA"));
const f826=(h_)=>(h_.p<=21);
const f827=(h_)=>(gelijk(h_.p,22));
const f828=(h_,a_="1♣",M_="♥")=>(gelijk(f647(a_,h_),plus("1",M_)));
const f829=(h_,T_=f65)=>(T_(h_)<=8);
const f830=(h_)=>f67(h_,"6-8 pt. is een minimum: passen.",f63(h_,"♥",4));
const f831=(h_,T_=f65)=>(T_(h_)>=9);
const f832=(h_)=>f67(h_,"Vanaf 9 pt. bied je de manche.",f63(h_,"♥",4));
const f833=(h_,a_="1♣",M_="♠")=>(gelijk(f647(a_,h_),plus("1",M_)));
const f834=(h_,T_=f77)=>(T_(h_)<=8);
const f835=(h_)=>f67(h_,"6-8 pt. is een minimum: passen.",f63(h_,"♠",4));
const f836=(h_,T_=f77)=>(T_(h_)>=9);
const f837=(h_)=>f67(h_,"Vanaf 9 pt. bied je de manche.",f63(h_,"♠",4));
const f838=(h_,a_="1♦",M_="♥")=>(gelijk(f647(a_,h_),plus("1",M_)));
const f839=(h_,a_="1♦",M_="♠")=>(gelijk(f647(a_,h_),plus("1",M_)));
const f840=(h_,a_="1♥",M_="♠")=>(gelijk(f647(a_,h_),plus("1",M_)));
const f841=(h_,n_="1♣ > 1♥")=>(gelijk(f647(n_,h_),"2SA"));
const f842=(h_)=>(gelijk(h_.p,18));
const f843=(h_)=>(gelijk(h_.p,19));
const f844=(h_,n_="1♣ > 1♠")=>(gelijk(f647(n_,h_),"2SA"));
const f845=(h_,n_="1♦ > 1♥")=>(gelijk(f647(n_,h_),"2SA"));
const f846=(h_,n_="1♦ > 1♠")=>(gelijk(f647(n_,h_),"2SA"));
const f847=(h_)=>(8<=h_.p && h_.p<=9);
const f848=(h_,M_="♥")=>(h_.n(M_)>=3);
const f849=(h_,M_="♠")=>(h_.n(M_)>=3);
const f850=(h_,M_="♠")=>(h_.n(M_)<4);
const f851=(h_,M_="♥")=>(h_.n(M_)<4);
const f852=(h_)=>((gelijk(h_.S,4)) && (gelijk(h_.p,22)));
const f853=(h_)=>!((gelijk(h_.S,4)) && (gelijk(h_.p,22)));
const f854=(h_)=>(h_.p<=9);
const f855=(h_,rest_=["♦","♥","♠"],s_="♣")=>((11<=h_.p && h_.p<=15) && alle((()=>{const u=[];for(const x_ of rest_)u.push((3<=h_.n(x_) && h_.n(x_)<=4));return u})()) && (h_.n(s_)<=2));
const f856=(h_,rest_=["♦","♥","♠"])=>((17<=h_.p && h_.p<=20) && (gelijk(som((()=>{const u=[];for(const x_ of rest_)u.push((h_.n(x_)>=5));return u})()),1)) && (max(h_.l)<=6));
const f857=(h_,un_=["♥","♠"],mn_=["♦"])=>((10<=h_.p && h_.p<=15) && een((()=>{const u=[];for(const M_ of un_)u.push((gelijk(h_.n(M_),4)));return u})()) && een((()=>{const u=[];for(const m_ of mn_)u.push((h_.n(m_)>=5));return u})()) && alle((()=>{const u=[];for(const M_ of un_)u.push((h_.n(M_)<5));return u})()));
const f858=(h_)=>((h_.S>=4) && (h_.H>=4) && (plus(h_.S,h_.H)<=9) && (6<=h_.p && h_.p<=10));
const f859=(h_)=>((h_.S>=5) && (h_.H>=5) && (8<=h_.p && h_.p<=11));
const f860=(h_,x_="♦",rest_=["♦","♥","♠"],un_=["♥","♠"])=>((11<=h_.p && h_.p<=15) && (h_.n(x_)>=5) && alle((()=>{const u=[];for(const y_ of rest_)if((!gelijk(y_,x_)))u.push((h_.n(y_)<4));return u})()));
const f861=(h_,x_="♥",rest_=["♦","♥","♠"],un_=["♥","♠"])=>((11<=h_.p && h_.p<=15) && (h_.n(x_)>=5) && alle((()=>{const u=[];for(const y_ of rest_)if((!gelijk(y_,x_)))u.push((h_.n(y_)<4));return u})()));
const f862=(h_,x_="♠",rest_=["♦","♥","♠"],un_=["♥","♠"])=>((11<=h_.p && h_.p<=15) && (h_.n(x_)>=5) && alle((()=>{const u=[];for(const y_ of rest_)if((!gelijk(y_,x_)))u.push((h_.n(y_)<4));return u})()));
const f863=(h_)=>((16<=h_.p && h_.p<=20) && h_.bal);
const f864=(h_,rest_=["♣","♥","♠"],s_="♦")=>((11<=h_.p && h_.p<=15) && alle((()=>{const u=[];for(const x_ of rest_)u.push((3<=h_.n(x_) && h_.n(x_)<=4));return u})()) && (h_.n(s_)<=2));
const f865=(h_,rest_=["♣","♥","♠"])=>((17<=h_.p && h_.p<=20) && (gelijk(som((()=>{const u=[];for(const x_ of rest_)u.push((h_.n(x_)>=5));return u})()),1)) && (max(h_.l)<=6));
const f866=(h_,un_=["♥","♠"],mn_=["♣"])=>((10<=h_.p && h_.p<=15) && een((()=>{const u=[];for(const M_ of un_)u.push((gelijk(h_.n(M_),4)));return u})()) && een((()=>{const u=[];for(const m_ of mn_)u.push((h_.n(m_)>=5));return u})()) && alle((()=>{const u=[];for(const M_ of un_)u.push((h_.n(M_)<5));return u})()));
const f867=(h_,x_="♣",rest_=["♣","♥","♠"])=>((10<=h_.p && h_.p<=15) && (h_.n(x_)>=5) && alle((()=>{const u=[];for(const y_ of rest_)if((!gelijk(y_,x_)))u.push((h_.n(y_)<4));return u})()));
const f868=(h_,x_="♥",rest_=["♣","♥","♠"],un_=["♥","♠"])=>((11<=h_.p && h_.p<=15) && (h_.n(x_)>=5) && alle((()=>{const u=[];for(const y_ of rest_)if((!gelijk(y_,x_)))u.push((h_.n(y_)<4));return u})()));
const f869=(h_,x_="♠",rest_=["♣","♥","♠"],un_=["♥","♠"])=>((11<=h_.p && h_.p<=15) && (h_.n(x_)>=5) && alle((()=>{const u=[];for(const y_ of rest_)if((!gelijk(y_,x_)))u.push((h_.n(y_)<4));return u})()));
const f870=(h_,rest_=["♣","♦","♠"],s_="♥")=>((11<=h_.p && h_.p<=15) && alle((()=>{const u=[];for(const x_ of rest_)u.push((3<=h_.n(x_) && h_.n(x_)<=4));return u})()) && (h_.n(s_)<=2));
const f871=(h_,rest_=["♣","♦","♠"])=>((17<=h_.p && h_.p<=20) && (gelijk(som((()=>{const u=[];for(const x_ of rest_)u.push((h_.n(x_)>=5));return u})()),1)) && (max(h_.l)<=6));
const f872=(h_,un_=["♠"],mn_=["♣","♦"])=>((10<=h_.p && h_.p<=15) && een((()=>{const u=[];for(const M_ of un_)u.push((gelijk(h_.n(M_),4)));return u})()) && een((()=>{const u=[];for(const m_ of mn_)u.push((h_.n(m_)>=5));return u})()) && alle((()=>{const u=[];for(const M_ of un_)u.push((h_.n(M_)<5));return u})()));
const f873=(h_,o_="♠",r_=[6,10])=>((h_.n(o_)>=5) && (max(h_.C,h_.D)>=5) && (op(r_,0)<=h_.p && h_.p<=op(r_,1)));
const f874=(h_)=>((h_.C>=5) && (h_.D>=5) && (8<=h_.p && h_.p<=11));
const f875=(h_,x_="♣",rest_=["♣","♦","♠"])=>((10<=h_.p && h_.p<=15) && (h_.n(x_)>=5) && alle((()=>{const u=[];for(const y_ of rest_)if((!gelijk(y_,x_)))u.push((h_.n(y_)<4));return u})()));
const f876=(h_,x_="♦",rest_=["♣","♦","♠"])=>((10<=h_.p && h_.p<=15) && (h_.n(x_)>=5) && alle((()=>{const u=[];for(const y_ of rest_)if((!gelijk(y_,x_)))u.push((h_.n(y_)<4));return u})()));
const f877=(h_,x_="♠",rest_=["♣","♦","♠"],un_=["♠"])=>((11<=h_.p && h_.p<=15) && (h_.n(x_)>=5) && alle((()=>{const u=[];for(const y_ of rest_)if((!gelijk(y_,x_)))u.push((h_.n(y_)<4));return u})()));
const f878=(h_,rest_=["♣","♦","♥"],s_="♠")=>((11<=h_.p && h_.p<=15) && alle((()=>{const u=[];for(const x_ of rest_)u.push((3<=h_.n(x_) && h_.n(x_)<=4));return u})()) && (h_.n(s_)<=2));
const f879=(h_,rest_=["♣","♦","♥"])=>((17<=h_.p && h_.p<=20) && (gelijk(som((()=>{const u=[];for(const x_ of rest_)u.push((h_.n(x_)>=5));return u})()),1)) && (max(h_.l)<=6));
const f880=(h_,un_=["♥"],mn_=["♣","♦"])=>((10<=h_.p && h_.p<=15) && een((()=>{const u=[];for(const M_ of un_)u.push((gelijk(h_.n(M_),4)));return u})()) && een((()=>{const u=[];for(const m_ of mn_)u.push((h_.n(m_)>=5));return u})()) && alle((()=>{const u=[];for(const M_ of un_)u.push((h_.n(M_)<5));return u})()));
const f881=(h_,o_="♥",r_=[8,11])=>((h_.n(o_)>=5) && (max(h_.C,h_.D)>=5) && (op(r_,0)<=h_.p && h_.p<=op(r_,1)));
const f882=(h_,x_="♣",rest_=["♣","♦","♥"])=>((10<=h_.p && h_.p<=15) && (h_.n(x_)>=5) && alle((()=>{const u=[];for(const y_ of rest_)if((!gelijk(y_,x_)))u.push((h_.n(y_)<4));return u})()));
const f883=(h_,x_="♦",rest_=["♣","♦","♥"])=>((10<=h_.p && h_.p<=15) && (h_.n(x_)>=5) && alle((()=>{const u=[];for(const y_ of rest_)if((!gelijk(y_,x_)))u.push((h_.n(y_)<4));return u})()));
const f884=(h_,x_="♥",rest_=["♣","♦","♥"])=>((10<=h_.p && h_.p<=15) && (h_.n(x_)>=5) && alle((()=>{const u=[];for(const y_ of rest_)if((!gelijk(y_,x_)))u.push((h_.n(y_)<4));return u})()));
const f885=(h_)=>((h_.S>=4) && (h_.H>=4) && (plus(h_.S,h_.H)<=9) && (10<=h_.p && h_.p<=15));
const f886=(h_)=>((max(h_.S,h_.H)>=6) && (min(h_.S,h_.H)<4) && (max(h_.D,h_.C)<5) && (10<=h_.p && h_.p<=15));
const f887=(h_,M_="♥")=>((gelijk(h_.n(M_),5)) && (h_.n(op({"♥":"♠","♠":"♥"},M_))<4) && (max(h_.C,h_.D)>=4) && (10<=h_.p && h_.p<=15));
const f888=(h_,M_="♠")=>((gelijk(h_.n(M_),5)) && (h_.n(op({"♥":"♠","♠":"♥"},M_))<4) && (max(h_.C,h_.D)>=4) && (10<=h_.p && h_.p<=15));
const f889=(h_)=>((h_.C>=5) && (h_.D>=5) && (10<=h_.p && h_.p<=15));
const f890=(h_)=>((16<=h_.p && h_.p<=18) && h_.bal);
const f891=(h_)=>((11<=h_.p && h_.p<=15) && h_.bal && (max(h_.S,h_.H)<5) && !(gelijk(h_.S,h_.H) && gelijk(h_.H,4)));
const f892=(h_,rest_=["♣","♥","♠"],X_="♦")=>((13<=h_.p && h_.p<=15) && alle((()=>{const u=[];for(const x_ of rest_)u.push((3<=h_.n(x_) && h_.n(x_)<=4));return u})()) && (h_.n(X_)<=2));
const f893=(h_)=>((16<=h_.p && h_.p<=18) && h_.bal && (max(h_.S,h_.H)<5));
const f894=(h_,x_="♣",rest_=["♣","♥","♠"])=>((12<=h_.p && h_.p<=15) && (h_.n(x_)>=6) && alle((()=>{const u=[];for(const y_ of rest_)if((!gelijk(y_,x_)))u.push((h_.n(y_)<4));return u})()) && (len(snij(uniek(h_.k(x_)),uniek("AHV")))>=2));
const f895=(h_)=>som((()=>{const u=[];for(const k_ of h_.h)u.push(f238(k_));return u})());
const f896=(h_,a_=["♥","♠"])=>((14<=h_.p && h_.p<=18) && alle((()=>{const u=[];for(const x_ of a_)u.push((h_.n(x_)>=5));return u})()) && (!waar(true) || (f895(h_)<=5)));
const f897=(h_,M_)=>(len(snij(uniek(h_.k(M_)),uniek("AHV")))>=2);
const f898=(h_,x_="♥",rest_=["♣","♥","♠"])=>(alle((()=>{const u=[];for(const y_ of rest_)if((!gelijk(y_,x_)))u.push((h_.n(y_)<4));return u})()) && f897(h_,x_));
const f899=(h_,x_="♥",kort_=f898)=>(kort_(h_) && (gelijk(h_.n(x_),5)) && (10<=h_.p && h_.p<=15));
const f900=(h_,x_="♥",kort_=f898)=>(kort_(h_) && (gelijk(h_.n(x_),6)) && (10<=h_.p && h_.p<=11));
const f901=(h_,x_="♥",kort_=f898)=>(kort_(h_) && (gelijk(h_.n(x_),6)) && (12<=h_.p && h_.p<=15));
const f902=(h_,x_="♠",rest_=["♣","♥","♠"])=>(alle((()=>{const u=[];for(const y_ of rest_)if((!gelijk(y_,x_)))u.push((h_.n(y_)<4));return u})()) && f897(h_,x_));
const f903=(h_,x_="♠",kort_=f902)=>(kort_(h_) && (gelijk(h_.n(x_),5)) && (10<=h_.p && h_.p<=15));
const f904=(h_,x_="♠",kort_=f902)=>(kort_(h_) && (gelijk(h_.n(x_),6)) && (10<=h_.p && h_.p<=11));
const f905=(h_,x_="♠",kort_=f902)=>(kort_(h_) && (gelijk(h_.n(x_),6)) && (12<=h_.p && h_.p<=15));
const f906=(h_,rest_=["♣","♦","♠"],X_="♥")=>((13<=h_.p && h_.p<=15) && alle((()=>{const u=[];for(const x_ of rest_)u.push((3<=h_.n(x_) && h_.n(x_)<=4));return u})()) && (h_.n(X_)<=2));
const f907=(h_,x_="♣",rest_=["♣","♦","♠"])=>((12<=h_.p && h_.p<=15) && (h_.n(x_)>=6) && alle((()=>{const u=[];for(const y_ of rest_)if((!gelijk(y_,x_)))u.push((h_.n(y_)<4));return u})()) && (len(snij(uniek(h_.k(x_)),uniek("AHV")))>=2));
const f908=(h_,x_="♦",rest_=["♣","♦","♠"])=>((12<=h_.p && h_.p<=15) && (h_.n(x_)>=6) && alle((()=>{const u=[];for(const y_ of rest_)if((!gelijk(y_,x_)))u.push((h_.n(y_)<4));return u})()) && (len(snij(uniek(h_.k(x_)),uniek("AHV")))>=2));
const f909=(h_,a_=["♣","♠"])=>((14<=h_.p && h_.p<=18) && alle((()=>{const u=[];for(const x_ of a_)u.push((h_.n(x_)>=5));return u})()) && (!waar(true) || (f895(h_)<=5)));
const f910=(h_,a_=["♦","♠"])=>((14<=h_.p && h_.p<=18) && alle((()=>{const u=[];for(const x_ of a_)u.push((h_.n(x_)>=5));return u})()) && (!waar(true) || (f895(h_)<=5)));
const f911=(h_,a_=["♣","♦"])=>((14<=h_.p && h_.p<=18) && alle((()=>{const u=[];for(const x_ of a_)u.push((h_.n(x_)>=5));return u})()) && (!waar(true) || (f895(h_)<=5)));
const f912=(h_,x_="♠",rest_=["♣","♦","♠"])=>(alle((()=>{const u=[];for(const y_ of rest_)if((!gelijk(y_,x_)))u.push((h_.n(y_)<4));return u})()) && f897(h_,x_));
const f913=(h_,x_="♠",kort_=f912)=>(kort_(h_) && (gelijk(h_.n(x_),5)) && (10<=h_.p && h_.p<=15));
const f914=(h_,x_="♠",kort_=f912)=>(kort_(h_) && (gelijk(h_.n(x_),6)) && (10<=h_.p && h_.p<=11));
const f915=(h_,x_="♠",kort_=f912)=>(kort_(h_) && (gelijk(h_.n(x_),6)) && (12<=h_.p && h_.p<=15));
const f916=(h_,rest_=["♣","♦","♥"],X_="♠")=>((13<=h_.p && h_.p<=15) && alle((()=>{const u=[];for(const x_ of rest_)u.push((3<=h_.n(x_) && h_.n(x_)<=4));return u})()) && (h_.n(X_)<=2));
const f917=(h_,x_="♣",rest_=["♣","♦","♥"])=>((12<=h_.p && h_.p<=15) && (h_.n(x_)>=6) && alle((()=>{const u=[];for(const y_ of rest_)if((!gelijk(y_,x_)))u.push((h_.n(y_)<4));return u})()) && (len(snij(uniek(h_.k(x_)),uniek("AHV")))>=2));
const f918=(h_,x_="♦",rest_=["♣","♦","♥"])=>((12<=h_.p && h_.p<=15) && (h_.n(x_)>=6) && alle((()=>{const u=[];for(const y_ of rest_)if((!gelijk(y_,x_)))u.push((h_.n(y_)<4));return u})()) && (len(snij(uniek(h_.k(x_)),uniek("AHV")))>=2));
const f919=(h_,x_="♥",rest_=["♣","♦","♥"])=>((12<=h_.p && h_.p<=15) && (h_.n(x_)>=6) && alle((()=>{const u=[];for(const y_ of rest_)if((!gelijk(y_,x_)))u.push((h_.n(y_)<4));return u})()) && (len(snij(uniek(h_.k(x_)),uniek("AHV")))>=2));
const f920=(h_,a_=["♣","♥"])=>((14<=h_.p && h_.p<=18) && alle((()=>{const u=[];for(const x_ of a_)u.push((h_.n(x_)>=5));return u})()) && (!waar(true) || (f895(h_)<=5)));
const f921=(h_,a_=["♦","♥"])=>((14<=h_.p && h_.p<=18) && alle((()=>{const u=[];for(const x_ of a_)u.push((h_.n(x_)>=5));return u})()) && (!waar(true) || (f895(h_)<=5)));
const f922=(h_,s_="♣")=>((h_.n(s_)<5) && (max(h_.l)<=5));
const f923=(h_,x_,A_=["♦","♥","♠"])=>((h_.n(x_)>=4) && alle((()=>{const u=[];for(const y_ of A_)if((!gelijk(y_,x_)))u.push((h_.n(y_)<h_.n(x_)));return u})()));
const f924=(h_,x_="♦",lang_=f923)=>((h_.p<=7) && lang_(h_,x_));
const f925=(h_,x_="♥",lang_=f923)=>((h_.p<=7) && lang_(h_,x_));
const f926=(h_,x_="♠",lang_=f923)=>((h_.p<=7) && lang_(h_,x_));
const f927=(h_,s_="♦")=>((h_.n(s_)<5) && (max(h_.l)<=5));
const f928=(h_,x_,A_=["♣","♥","♠"])=>((h_.n(x_)>=4) && alle((()=>{const u=[];for(const y_ of A_)if((!gelijk(y_,x_)))u.push((h_.n(y_)<h_.n(x_)));return u})()));
const f929=(h_,x_="♣",lang_=f928)=>((h_.p<=7) && lang_(h_,x_));
const f930=(h_,x_="♥",lang_=f928)=>((h_.p<=7) && lang_(h_,x_));
const f931=(h_,x_="♠",lang_=f928)=>((h_.p<=7) && lang_(h_,x_));
const f932=(h_,s_="♥")=>((h_.n(s_)<5) && (max(h_.l)<=5));
const f933=(h_,x_,A_=["♣","♦","♠"])=>((h_.n(x_)>=4) && alle((()=>{const u=[];for(const y_ of A_)if((!gelijk(y_,x_)))u.push((h_.n(y_)<h_.n(x_)));return u})()));
const f934=(h_,x_="♣",lang_=f933)=>((h_.p<=7) && lang_(h_,x_));
const f935=(h_,x_="♦",lang_=f933)=>((h_.p<=7) && lang_(h_,x_));
const f936=(h_,x_="♠",lang_=f933)=>((h_.p<=7) && lang_(h_,x_));
const f937=(h_,s_="♠")=>((h_.n(s_)<5) && (max(h_.l)<=5));
const f938=(h_,x_,A_=["♣","♦","♥"])=>((h_.n(x_)>=4) && alle((()=>{const u=[];for(const y_ of A_)if((!gelijk(y_,x_)))u.push((h_.n(y_)<h_.n(x_)));return u})()));
const f939=(h_,x_="♣",lang_=f938)=>((h_.p<=7) && lang_(h_,x_));
const f940=(h_,x_="♦",lang_=f938)=>((h_.p<=7) && lang_(h_,x_));
const f941=(h_,x_="♥",lang_=f938)=>((h_.p<=7) && lang_(h_,x_));
const f942=(h_)=>(max(h_.l)<=6);
const f943=(h_,y_="♦")=>((h_.p<=7) && (h_.n(y_)<=3));
const f944=(h_,y_="♥")=>((h_.p<=7) && (h_.n(y_)<=3));
const f945=(h_,y_="♠")=>((h_.p<=7) && (h_.n(y_)<=3));
const f946=(h_,m_="♦")=>((h_.p<=7) && (h_.n(m_)>=3) && (max(h_.S,h_.H)<=3));
const f947=(h_,m_="♦")=>((h_.p<=7) && (h_.n(m_)<=2) && (min(h_.S,h_.H)>=4));
const f948=(h_,m_="♣")=>((h_.p<=7) && (h_.n(m_)>=3) && (max(h_.S,h_.H)<=3));
const f949=(h_,m_="♣")=>((h_.p<=7) && (h_.n(m_)<=2) && (min(h_.S,h_.H)>=4));
const f950=(h_)=>((h_.C>=5) && (h_.D<5));
const f951=(h_)=>((h_.D>=5) && (h_.C<5));
const f952=(h_,M_="♠")=>((h_.p<=7) && (h_.n(M_)>=4));
const f953=(h_,M_="♠")=>((h_.p<=7) && (h_.n(M_)<=2) && (min(h_.C,h_.D)>=3));
const f954=(h_,M_="♥")=>((h_.p<=7) && (h_.n(M_)>=4));
const f955=(h_,M_="♥")=>((h_.p<=7) && (h_.n(M_)<=2) && (min(h_.C,h_.D)>=3));
const f956=(h_)=>((h_.p<=7) && (h_.H>=3) && (h_.H>h_.S));
const f957=(h_)=>((h_.p<=7) && (h_.S>=3) && (h_.S>h_.H));
const f958=(h_)=>((h_.p<=7) && (gelijk(h_.S,h_.H)));
const f959=(h_)=>((8<=h_.p && h_.p<=11) && (h_.H>=4) && (h_.H>h_.S));
const f960=(h_)=>((8<=h_.p && h_.p<=11) && (h_.S>=4) && (h_.S>h_.H));
const f961=(h_)=>(h_.H>h_.S);
const f962=(h_)=>((h_.p<=7) || ((8<=h_.p && h_.p<=11) && (h_.H<=2)));
const f963=(h_)=>plus("2♥: partner past met ♥ of verbetert naar 2♠.",((h_.p>=8)?" Met 2♠ zou je kansen op de manche in ♥ beloven, en daar heb je geen steun.":""));
const f964=(h_)=>((8<=h_.p && h_.p<=11) && (h_.H>=3) && (h_.S<=2));
const f965=(h_)=>(12<=h_.p && h_.p<=15);
const f966=(h_)=>(h_.H>=6);
const f967=(h_)=>(h_.S>=6);
const f968=(h_,M_="♥")=>(((2<=h_.n(M_) && h_.n(M_)<4) && (h_.p<=9)) || ((h_.n(M_)>=4) && (h_.p<=5)));
const f969=(h_,M_="♥")=>(((gelijk(h_.n(M_),3)) && (h_.p>=6))?["Voor 3",M_," heb je een 4 krt. nodig: je speelt 2",M_,"."].join(''):["Te zwak om verder te gaan: je speelt 2",M_,"."].join(''));
const f970=(h_,M_="♥")=>((h_.n(M_)>=4) && (6<=h_.p && h_.p<=9));
const f971=(h_,M_="♥")=>((h_.n(M_)<=2) && (10<=h_.p && h_.p<=14));
const f972=(h_,M_="♥")=>((h_.n(M_)<=1) && (min(h_.C,h_.D)>=3) && (h_.p<=9));
const f973=(h_)=>((h_.C>=4) && (h_.D<4));
const f974=(h_)=>((h_.D>=4) && (h_.C<4));
const f975=(h_,M_="♠")=>(((2<=h_.n(M_) && h_.n(M_)<4) && (h_.p<=9)) || ((h_.n(M_)>=4) && (h_.p<=5)));
const f976=(h_,M_="♠")=>(((gelijk(h_.n(M_),3)) && (h_.p>=6))?["Voor 3",M_," heb je een 4 krt. nodig: je speelt 2",M_,"."].join(''):["Te zwak om verder te gaan: je speelt 2",M_,"."].join(''));
const f977=(h_,M_="♠")=>((h_.n(M_)>=4) && (6<=h_.p && h_.p<=9));
const f978=(h_,M_="♠")=>((h_.n(M_)<=2) && (10<=h_.p && h_.p<=14));
const f979=(h_,M_="♠")=>((h_.n(M_)<=1) && (min(h_.C,h_.D)>=3) && (h_.p<=9));
const f980=(h_)=>((max(h_.l)<=6) && (h_.p<=11));
const f981=(h_)=>(h_.C>h_.D);
const f982=(h_)=>(h_.D>h_.C);
const f983=(h_,X_="♦")=>((h_.n(X_)<=4) && (max(h_.l)<=6));
const f984=(h_,rest_=["♣","♥","♠"])=>(()=>{const u=[];for(const x_ of rest_)if((h_.n(x_)>=4))u.push(x_);return u})();
const f985=(h_,x_="♥",l4_=f984)=>((h_.p<=7) && (gelijk(l4_(h_),[x_])));
const f986=(h_,x_="♠",l4_=f984)=>((h_.p<=7) && (gelijk(l4_(h_),[x_])));
const f987=(h_,l4_=f984,X_="♦")=>((h_.p<=7) && (gelijk(len(l4_(h_)),1)) && ((x=>"♣♦♥♠".indexOf(x))(op(l4_(h_),0))<(x=>"♣♦♥♠".indexOf(x))(X_)));
const f988=(h_,x_="♣",l4_=f984)=>((8<=h_.p && h_.p<=11) && (gelijk(l4_(h_),[x_])));
const f989=(h_,x_="♥",l4_=f984)=>((8<=h_.p && h_.p<=11) && (gelijk(l4_(h_),[x_])));
const f990=(h_,x_="♠",l4_=f984)=>((8<=h_.p && h_.p<=11) && (gelijk(l4_(h_),[x_])));
const f991=(h_,X_="♦")=>((12<=h_.p && h_.p<=15) && h_.bal && h_.st(X_) && (max(h_.S,h_.H)<((!gelijk(X_,"♦"))?4:4)));
const f992=(h_,X_="♦")=>((12<=h_.p && h_.p<=15) && h_.bal && h_.nost(X_) && (max(h_.S,h_.H)<4));
const f993=(h_,x_,rest_=["♣","♥","♠"])=>(gelijk((()=>{const u=[];for(const y_ of rest_)if((h_.n(y_)>=4))u.push(y_);return u})(),[x_]));
const f994=(h_,een4_=f993)=>((h_.p<=7) && een4_(h_,"♣"));
const f995=(h_,X_="♦",y_="♥")=>((11<=h_.p && h_.p<=13) && h_.bal && h_.st(X_) && (h_.n(y_)<=2) && (max(h_.l)<5));
const f996=(h_,X_="♦",y_="♥")=>((14<=h_.p && h_.p<=15) && h_.bal && h_.st(X_) && (h_.n(y_)<=2) && (max(h_.l)<5));
const f997=(h_,X_="♦",y_="♠")=>((11<=h_.p && h_.p<=13) && h_.bal && h_.st(X_) && (h_.n(y_)<=2) && (max(h_.l)<5));
const f998=(h_,X_="♦",y_="♠")=>((14<=h_.p && h_.p<=15) && h_.bal && h_.st(X_) && (h_.n(y_)<=2) && (max(h_.l)<5));
const f999=(h_,X_="♥")=>((h_.n(X_)<=4) && (max(h_.l)<=6));
const f1000=(h_,rest_=["♣","♦","♠"])=>(()=>{const u=[];for(const x_ of rest_)if((h_.n(x_)>=4))u.push(x_);return u})();
const f1001=(h_,x_="♠",l4_=f1000)=>((h_.p<=7) && (gelijk(l4_(h_),[x_])));
const f1002=(h_,l4_=f1000,X_="♥")=>((h_.p<=7) && (gelijk(len(l4_(h_)),1)) && ((x=>"♣♦♥♠".indexOf(x))(op(l4_(h_),0))<(x=>"♣♦♥♠".indexOf(x))(X_)));
const f1003=(h_,x_="♣",l4_=f1000)=>((8<=h_.p && h_.p<=11) && (gelijk(l4_(h_),[x_])));
const f1004=(h_,x_="♦",l4_=f1000)=>((8<=h_.p && h_.p<=11) && (gelijk(l4_(h_),[x_])));
const f1005=(h_,x_="♠",l4_=f1000)=>((8<=h_.p && h_.p<=11) && (gelijk(l4_(h_),[x_])));
const f1006=(h_,X_="♥")=>((12<=h_.p && h_.p<=15) && h_.bal && h_.st(X_) && (max(h_.S,h_.H)<((!gelijk(X_,"♦"))?4:4)));
const f1007=(h_,X_="♥")=>((12<=h_.p && h_.p<=15) && h_.bal && h_.nost(X_) && (max(h_.S,h_.H)<4));
const f1008=(h_,x_,rest_=["♣","♦","♠"])=>(gelijk((()=>{const u=[];for(const y_ of rest_)if((h_.n(y_)>=4))u.push(y_);return u})(),[x_]));
const f1009=(h_,een4_=f1008)=>((h_.p<=7) && een4_(h_,"♣"));
const f1010=(h_,x_="♦",een4_=f1008)=>((h_.p<=7) && een4_(h_,x_));
const f1011=(h_,X_="♥",y_="♠")=>((11<=h_.p && h_.p<=13) && h_.bal && h_.st(X_) && (h_.n(y_)<=2) && (max(h_.l)<5));
const f1012=(h_,X_="♥",y_="♠")=>((14<=h_.p && h_.p<=15) && h_.bal && h_.st(X_) && (h_.n(y_)<=2) && (max(h_.l)<5));
const f1013=(h_,X_="♠")=>((h_.n(X_)<=4) && (max(h_.l)<=6));
const f1014=(h_,rest_=["♣","♦","♥"])=>(()=>{const u=[];for(const x_ of rest_)if((h_.n(x_)>=4))u.push(x_);return u})();
const f1015=(h_,l4_=f1014,X_="♠")=>((h_.p<=7) && (gelijk(len(l4_(h_)),1)) && ((x=>"♣♦♥♠".indexOf(x))(op(l4_(h_),0))<(x=>"♣♦♥♠".indexOf(x))(X_)));
const f1016=(h_,x_="♣",l4_=f1014)=>((8<=h_.p && h_.p<=11) && (gelijk(l4_(h_),[x_])));
const f1017=(h_,x_="♦",l4_=f1014)=>((8<=h_.p && h_.p<=11) && (gelijk(l4_(h_),[x_])));
const f1018=(h_,x_="♥",l4_=f1014)=>((8<=h_.p && h_.p<=11) && (gelijk(l4_(h_),[x_])));
const f1019=(h_,X_="♠")=>((12<=h_.p && h_.p<=15) && h_.bal && h_.st(X_) && (max(h_.S,h_.H)<((!gelijk(X_,"♦"))?4:4)));
const f1020=(h_,X_="♠")=>((12<=h_.p && h_.p<=15) && h_.bal && h_.nost(X_) && (max(h_.S,h_.H)<4));
const f1021=(h_,x_,rest_=["♣","♦","♥"])=>(gelijk((()=>{const u=[];for(const y_ of rest_)if((h_.n(y_)>=4))u.push(y_);return u})(),[x_]));
const f1022=(h_,een4_=f1021)=>((h_.p<=7) && een4_(h_,"♣"));
const f1023=(h_,x_="♦",een4_=f1021)=>((h_.p<=7) && een4_(h_,x_));
const f1024=(h_,x_="♥",een4_=f1021)=>((h_.p<=7) && een4_(h_,x_));
const f1025=(h_,kw_)=>(waar(f549(h_))?"1♣":f241(h_,kw_));
const f1026=(b_,kw_)=>{var w_=(h_)=>{if((zit(b_,{"2♣":"6-10 pt. met 4/4 of 5/4 in de hoge kleuren: zwakke 2♣.","2♦":"6 krt. hoog en 9-11 pt.: Multi. Dat gaat voor de regel van 20.","1SA":"Evenwichtig met 14-17 pt.","2SA":"Evenwichtig met 20-22 pt.","1♠":"5+ krt. ♠ en genoeg om te openen (12 pt. of de regel van 20).","1♥":"5+ krt. ♥ en genoeg om te openen (12 pt. of de regel van 20).","1♦":"Geen 5 krt. hoog en niet geschikt voor 1SA: 1♦ met 4+ krt. ♦.","1♣":"Geen 5 krt. hoog en niet geschikt voor 1SA: 1♣."}))){return op({"2♣":"6-10 pt. met 4/4 of 5/4 in de hoge kleuren: zwakke 2♣.","2♦":"6 krt. hoog en 9-11 pt.: Multi. Dat gaat voor de regel van 20.","1SA":"Evenwichtig met 14-17 pt.","2SA":"Evenwichtig met 20-22 pt.","1♠":"5+ krt. ♠ en genoeg om te openen (12 pt. of de regel van 20).","1♥":"5+ krt. ♥ en genoeg om te openen (12 pt. of de regel van 20).","1♦":"Geen 5 krt. hoog en niet geschikt voor 1SA: 1♦ met 4+ krt. ♦.","1♣":"Geen 5 krt. hoog en niet geschikt voor 1SA: 1♣."},b_);}if((gelijk(b_,"pas"))){if((gelijk(max(h_.S,h_.H),7))){return ["7 krt., maar te weinig slagen: voor 3♥ of 3♠ heb je er ",(waar(kw_)?"kwetsbaar 7":"niet kwetsbaar 6")," nodig. Je past."].join('');}if((waar(kw_) && (max(h_.S,h_.H)>=5) && (h_.p>=6))){return "Kwetsbaar moet een 2♥/2♠-opening 10-11 pt. met een 5 krt. zijn. Hier pas je dus.";}return "Geen openingskracht en geen hand voor een zwakke opening: passen.";}if((gelijk(op(b_,0),"3"))){return ["7 krt. ",op(b_,1)," en ",h_.p," pt.: preventief ",b_,". Je hebt zelf ",(waar(kw_)?"7 slagen, en die heb je kwetsbaar ook nodig":"minstens 6 slagen, genoeg als je niet kwetsbaar bent"),"."].join('');}var n_=max(h_.S,h_.H);return plus([n_," krt. ",op(b_,1)," en ",h_.p," pt.: Zwakke 2♥/2♠."].join(''),(waar(kw_)?" Kwetsbaar is dat 10-11 pt. met precies een 5 krt.":" Niet kwetsbaar mag dat met 6-11 pt. en een 5 krt., of 6-8 pt. en een 6 krt."));};return w_;};
const f1027=(h_)=>((h_.p<=11) && !waar(h_.r20) && (max(h_.l)<=((h_.p>=6)?5:6)) && !((h_.p>=9) && (max(h_.S,h_.H)>=5)));
const f1028=(h_,s_="♣",a_="♦")=>((12<=h_.p && h_.p<=14) && (max(h_.S,h_.H)<5) && (max(h_.l)<=5) && (h_.n(s_)>=((gelijk(s_,"♣"))?3:4)) && (h_.n(s_)>h_.n(a_)));
const f1029=(h_,s_="♦",a_="♣")=>((12<=h_.p && h_.p<=14) && (max(h_.S,h_.H)<5) && (max(h_.l)<=5) && (h_.n(s_)>=((gelijk(s_,"♣"))?3:4)) && (h_.n(s_)>h_.n(a_)));
const f1030=(h_,s_="♥")=>((12<=h_.p && h_.p<=15) && (gelijk(h_.n(s_),5)) && (max((()=>{const u=[];for(const x_ of "♠♥♦♣")if((!gelijk(x_,s_)))u.push(h_.n(x_));return u})())<=4));
const f1031=(h_,s_="♠")=>((12<=h_.p && h_.p<=15) && (gelijk(h_.n(s_),5)) && (max((()=>{const u=[];for(const x_ of "♠♥♦♣")if((!gelijk(x_,s_)))u.push(h_.n(x_));return u})())<=4));
const f1032=(h_)=>((15<=h_.p && h_.p<=17) && h_.bal && (max(h_.S,h_.H)<5));
const f1033=(h_,s_="♦")=>((6<=h_.p && h_.p<=10) && (gelijk(h_.n(s_),6)) && alle((()=>{const u=[];for(const M_ of "♥♠")if((!gelijk(M_,s_)))u.push((h_.n(M_)<4));return u})()));
const f1034=(h_,s_="♥")=>((6<=h_.p && h_.p<=10) && (gelijk(h_.n(s_),6)) && alle((()=>{const u=[];for(const M_ of "♥♠")if((!gelijk(M_,s_)))u.push((h_.n(M_)<4));return u})()));
const f1035=(h_,s_="♠")=>((6<=h_.p && h_.p<=10) && (gelijk(h_.n(s_),6)) && alle((()=>{const u=[];for(const M_ of "♥♠")if((!gelijk(M_,s_)))u.push((h_.n(M_)<4));return u})()));
const f1036=(h_,z_)=>((h_.p<=8) && (max(h_.l)<=5) && ((zit("SA",z_)) || (h_.n(op(z_,2))<=2)));
const openen=f1025,owhy=f1026,openhand=f646,stil=f1027,OPENT={"(1♣)":f1028,"(1♦)":f1029,"(1♥)":f1030,"(1♠)":f1031,"(1SA sterk)":f1032,"(2♦ zwak)":f1033,"(2♥)":f1034,"(2♠)":f1035},zstil=f1036,als={"(1♣) > dbl > 1♦": "(1♣) > dbl > zonder sprong", "(1♣) > dbl > 2♦": "(1♣) > dbl > met sprong", "(1♣) > dbl > 1♥": "(1♣) > dbl > zonder sprong", "(1♣) > dbl > 2♥": "(1♣) > dbl > met sprong", "(1♣) > dbl > 1♠": "(1♣) > dbl > zonder sprong", "(1♣) > dbl > 2♠": "(1♣) > dbl > met sprong", "(1♣) > dbl > 2♣": "(1♣) > dbl > cuebid", "(1♦) > dbl > 2♣": "(1♦) > dbl > zonder sprong", "(1♦) > dbl > 3♣": "(1♦) > dbl > met sprong", "(1♦) > dbl > 1♥": "(1♦) > dbl > zonder sprong", "(1♦) > dbl > 2♥": "(1♦) > dbl > met sprong", "(1♦) > dbl > 1♠": "(1♦) > dbl > zonder sprong", "(1♦) > dbl > 2♠": "(1♦) > dbl > met sprong", "(1♦) > dbl > 2♦": "(1♦) > dbl > cuebid", "(1♥) > dbl > 2♣": "(1♥) > dbl > zonder sprong", "(1♥) > dbl > 3♣": "(1♥) > dbl > met sprong", "(1♥) > dbl > 2♦": "(1♥) > dbl > zonder sprong", "(1♥) > dbl > 3♦": "(1♥) > dbl > met sprong", "(1♥) > dbl > 1♠": "(1♥) > dbl > zonder sprong", "(1♥) > dbl > 2♠": "(1♥) > dbl > met sprong", "(1♥) > dbl > 2♥": "(1♥) > dbl > cuebid", "(1♠) > dbl > 2♣": "(1♠) > dbl > zonder sprong", "(1♠) > dbl > 3♣": "(1♠) > dbl > met sprong", "(1♠) > dbl > 2♦": "(1♠) > dbl > zonder sprong", "(1♠) > dbl > 3♦": "(1♠) > dbl > met sprong", "(1♠) > dbl > 2♥": "(1♠) > dbl > zonder sprong", "(1♠) > dbl > 3♥": "(1♠) > dbl > met sprong", "(1♠) > dbl > 2♠": "(1♠) > dbl > cuebid", "(1♣) > 1♦ > 2♦": "(1♣) > 1♦ > steun", "(1♣) > 1♦ > 2♣": "(1♣) > 1♦ > cuebid", "(1♣) > 1♦ > 1♥": "(1♣) > 1♦ > nieuwe kleur", "(1♣) > 1♦ > 1♠": "(1♣) > 1♦ > nieuwe kleur", "(1♣) > 1♥ > 2♥": "(1♣) > 1♥ > steun", "(1♣) > 1♥ > 2♣": "(1♣) > 1♥ > cuebid", "(1♣) > 1♥ > 2♦": "(1♣) > 1♥ > nieuwe kleur", "(1♣) > 1♥ > 1♠": "(1♣) > 1♥ > nieuwe kleur", "(1♣) > 1♠ > 2♠": "(1♣) > 1♠ > steun", "(1♣) > 1♠ > 2♣": "(1♣) > 1♠ > cuebid", "(1♣) > 1♠ > 2♦": "(1♣) > 1♠ > nieuwe kleur", "(1♣) > 1♠ > 2♥": "(1♣) > 1♠ > nieuwe kleur", "(1♦) > 1♥ > 2♥": "(1♦) > 1♥ > steun", "(1♦) > 1♥ > 2♦": "(1♦) > 1♥ > cuebid", "(1♦) > 1♥ > 2♣": "(1♦) > 1♥ > nieuwe kleur", "(1♦) > 1♥ > 1♠": "(1♦) > 1♥ > nieuwe kleur", "(1♦) > 1♠ > 2♠": "(1♦) > 1♠ > steun", "(1♦) > 1♠ > 2♦": "(1♦) > 1♠ > cuebid", "(1♦) > 1♠ > 2♣": "(1♦) > 1♠ > nieuwe kleur", "(1♦) > 1♠ > 2♥": "(1♦) > 1♠ > nieuwe kleur", "(1♥) > 1♠ > 2♠": "(1♥) > 1♠ > steun", "(1♥) > 1♠ > 2♥": "(1♥) > 1♠ > cuebid", "(1♥) > 1♠ > 2♣": "(1♥) > 1♠ > nieuwe kleur", "(1♥) > 1♠ > 2♦": "(1♥) > 1♠ > nieuwe kleur", "(1♣) > 1SA > 2♦": "(1♣) > 1SA > bekende kleur", "(1♣) > 1SA > 2♥": "(1♣) > 1SA > onbekende kleur", "(1♣) > 1SA > 2♣": "(1♣) > 1SA > cuebid", "(1♦) > 1SA > 2♣": "(1♦) > 1SA > bekende kleur", "(1♦) > 1SA > 2♥": "(1♦) > 1SA > onbekende kleur", "(1♦) > 1SA > 2♦": "(1♦) > 1SA > cuebid", "(1♥) > 1SA > 2♠": "(1♥) > 1SA > bekende kleur", "(1♥) > 1SA > 2♣": "(1♥) > 1SA > onbekende kleur", "(1♥) > 1SA > 2♥": "(1♥) > 1SA > cuebid", "(1♠) > 1SA > 2♥": "(1♠) > 1SA > bekende kleur", "(1♠) > 1SA > 2♣": "(1♠) > 1SA > onbekende kleur", "(1♠) > 1SA > 2♠": "(1♠) > 1SA > cuebid", "(2♦ zwak) > 2♥ > 3♥": "(2♦ zwak) > 2♥ > steun", "(2♦ zwak) > 2♥ > 3♦": "(2♦ zwak) > 2♥ > cuebid", "(2♦ zwak) > 2♥ > 3♣": "(2♦ zwak) > 2♥ > nieuwe kleur", "(2♦ zwak) > 2♥ > 2♠": "(2♦ zwak) > 2♥ > nieuwe kleur", "(2♦ zwak) > 2♠ > 3♠": "(2♦ zwak) > 2♠ > steun", "(2♦ zwak) > 2♠ > 3♦": "(2♦ zwak) > 2♠ > cuebid", "(2♦ zwak) > 2♠ > 3♣": "(2♦ zwak) > 2♠ > nieuwe kleur", "(2♦ zwak) > 2♠ > 3♥": "(2♦ zwak) > 2♠ > nieuwe kleur", "(2♥) > dbl > 2SA > 3♣ > 3♦": "(2♥) > dbl > 2SA > 3♣ > beste kleur", "(2♥) > 2♠ > 3♠": "(2♥) > 2♠ > steun", "(2♥) > 2♠ > 3♥": "(2♥) > 2♠ > cuebid", "(2♥) > 2♠ > 3♣": "(2♥) > 2♠ > nieuwe kleur", "(2♥) > 2♠ > 3♦": "(2♥) > 2♠ > nieuwe kleur", "(2♠) > dbl > 2SA > 3♣ > 3♦": "(2♠) > dbl > 2SA > 3♣ > beste kleur", "(2♠) > dbl > 2SA > 3♣ > 3♥": "(2♠) > dbl > 2SA > 3♣ > beste kleur"};
const P={"1SA":[f22,[["2♣",f23,"Een vierkaart hoog en 8-9 pt.: Stayman. Vanaf 10 pt. zou je 3♣ bieden."],["2♣",f24,"Geen vierkaart hoog, wel 9 pt.: inviteren gaat via 2♣ en daarna 2SA."],["2♣",f25,"Zwakke 4-4-4-1: Garbage Stayman. Je past op elk antwoord op 2-niveau."],["2♦",f26,"Een 5+ krt. ♥: Jacoby. Je biedt de kleur eronder, met elke kracht."],["2♥",f27,"Een 5+ krt. ♠: Jacoby. Je biedt de kleur eronder, met elke kracht."],["2♠",f28,"Zwak met een 6 krt. ♣: transfer. Je speelt liever in ♣ dan in SA."],["2SA",f29,"Zwak met een 6 krt. ♦: 2SA is de transfer voor ♦."],["3♣",f30,"Een vierkaart hoog en 10+ pt.: altijd Niemeijer. 2♣ is hooguit 9 pt."],["3♦",f31,"5 krt. ♥ met 4 krt. ♠ en manchekracht: 3♦, daarna 3SA om de 5-4 te tonen."],["3♥",f32,"5 krt. ♠ met 4 krt. ♥ en manchekracht: 3♥, daarna 3SA om de 5-4 te tonen."],["pas",f33,"Te zwak om iets te vragen en geen lange kleur: passen."],["2♣",f34,"5-4 in ♥ en ♠ en hooguit 9 pt.: eerst 2♣. Vanaf 10 pt. bied je 3♦ of 3♥."],["3SA",f35,"11-15 pt. zonder vierkaart hoog: gewoon 3SA."],["4SA",f36,"Vlak met 16-17 pt.: 4SA nodigt uit voor 6SA. Het vraagt geen azen."],["6SA",f37,"Vlak met 18+ pt.: samen heb je minstens 32 pt., dus 6SA."],["3♦",f38,"5-5 met ♥ en 9+ pt.: 3♦. Je tweede kleur bied je daarna."],["3♥",f39,f40]]],
"1SA > 2♣":[f42,[["3♣",f43,"5 krt. ♥ met 14-15 pt.: 3♣."],["3♥",f44,"5 krt. ♥ met 16-17 pt.: 3♥."],["3♦",f45,"5 krt. ♠ met 14-15 pt.: 3♦."],["3♠",f46,"5 krt. ♠ met 16-17 pt.: 3♠."],["2♥",f47,"4 krt. ♥. Heb je er ook 4 krt. ♠ bij, dan bied je toch eerst 2♥."],["2♠",f48,"4 krt. ♠ en geen 4 krt. ♥."],["2♦",f49,"Geen vierkaart hoog: 2♦."]]],
"1SA > 2♣ > 2♦":[f50,[["pas",f6,"Zwakke 4-4-4-1: je was alleen op de vlucht uit 1SA, dus je past."],["2♥",f51,"Zwak met 5 krt. ♥: om te spelen."],["2♠",f52,"Zwak met 5 krt. ♠: om te spelen."],["2SA",f53,"8-9 pt. en geen fit gevonden: inviteren met 2SA."],["3♥",f54,"8-9 pt. met 5 krt. ♥ en 4 krt. in de andere hoge kleur: inviterend."],["3♠",f55,"8-9 pt. met 5 krt. ♠ en 4 krt. in de andere hoge kleur: inviterend."]]],
"1SA > 2♣ > 2♥":[f50,[["pas",f59,"Zwak: 2♥ is een prima eindstation."],["2♠",f60,"Geen fit in ♥, wel 4 krt. ♠ met 8-9 pt.: 2♠ is inviterend."],["2SA",f61,"Geen fit in ♥ en geen 4 krt. ♠: inviteren met 2SA."],["pas",f66,f68],["3♥",f69,f70],["4♥",f71,f72]]],
"1SA > 2♣ > 2♠":[f50,[["pas",f75,"Zwak: 2♠ is een prima eindstation."],["2SA",f76,"Geen fit in ♠: inviteren met 2SA."],["pas",f78,f79],["3♠",f80,f81],["4♠",f82,f83]]],
"1SA > 2♣ > 2♦ > 2SA":[f84,[["pas",f85,"Partner inviteert met 8-9 pt. Met 14-16 pt. neem je dat niet aan."],["3SA",f86,"Partner inviteert met 8-9 pt. Met 16 goede of 17 pt. bied je de manche."]]],
"1SA > 2♣ > 2♥ > 2SA":[f87,[["pas",f85,"Partner inviteert met 8-9 pt. Met 14-16 pt. neem je dat niet aan."],["3SA",f86,"Partner inviteert met 8-9 pt. Met 16 goede of 17 pt. bied je de manche."]]],
"1SA > 2♣ > 2♠ > 2SA":[f88,[["pas",f85,"Partner inviteert met 8-9 pt. Met 14-16 pt. neem je dat niet aan."],["3SA",f86,"Partner inviteert met 8-9 pt. Met 16 goede of 17 pt. bied je de manche."]]],
"1SA > 2♣ > 2♥ > 2♠":[f89,[["2SA",f90,"Geen 4 krt. ♠ en minimum: 2SA."],["3SA",f91,"Geen 4 krt. ♠ maar wel maximum: 3SA."],["pas",f93,f94],["4♠",f95,f96]]],
"1SA > 2♦":[f42,[["3♥",f97,"4 krt. ♥ en 17 pt.: met een sprong laat je de mooie steun zien."],["2♥",f98,"Gewoon de transfer aannemen. Springen doe je alleen met 4 krt. ♥ én 17 pt."]]],
"1SA > 2♦ > 2♥":[f101,[["pas",f105,"0-7 pt.: de transfer was genoeg, je past."],["2SA",f106,"5 krt. ♥ en 8-9 pt.: inviteren."],["3SA",f107,"5 krt. ♥ en 10-15 pt.: 3SA."],["pas",f109,f110],["3♥",f111,f112],["4♥",f113,f114]]],
"1SA > 2♥":[f42,[["3♠",f115,"4 krt. ♠ en 17 pt.: met een sprong laat je de mooie steun zien."],["2♠",f116,"Gewoon de transfer aannemen. Springen doe je alleen met 4 krt. ♠ én 17 pt."]]],
"1SA > 2♥ > 2♠":[f118,[["pas",f121,"0-7 pt.: de transfer was genoeg, je past."],["2SA",f122,"5 krt. ♠ en 8-9 pt.: inviteren."],["3SA",f123,"5 krt. ♠ en 10-15 pt.: 3SA."],["pas",f125,f126],["3♠",f127,f128],["4♠",f129,f130]]],
"1SA > 2♠":[f42,[["2SA",f132,"3+ krt. ♣ met minstens de vrouw: je toont goede steun."],["3♣",f133,"Te weinig ♣, of geen vrouw of hoger in ♣: gewoon 3♣."]]],
"1SA > 2SA":[f42,[["3♣",f134,"3+ krt. ♦ met minstens de vrouw: met 3♣ toon je goede steun."],["3♦",f135,"Te weinig ♦, of geen vrouw of hoger in ♦: gewoon 3♦."]]],
"1SA > 3♣":[f42,[["3♥",f136,"5 krt. ♥: die toon je meteen."],["3♠",f137,"5 krt. ♠: die toon je meteen."],["3♦",f138,"Geen 5 krt. hoog, wel minstens één 4 krt. hoog."],["3SA",f3,"Geen 4 of 5 krt. hoog."]]],
"1SA > 3♣ > 3♦":[f139,[["3♥",f48,"Je hebt 4 krt. ♠. Je biedt de kleur die je níet hebt, dus 3♥."],["3♠",f140,"Je hebt 4 krt. ♥. Je biedt de kleur die je níet hebt, dus 3♠."],["4♦",f141,"Allebei de hoge kleuren: partner mag kiezen."],["3SA",f3,"Geen vierkaart hoog: 3SA."]]],
"2SA > 3♣":[f142,[["3♥",f136,"5 krt. ♥: die toon je meteen."],["3♠",f137,"5 krt. ♠: die toon je meteen."],["3♦",f138,"Geen 5 krt. hoog, wel minstens één 4 krt. hoog."],["3SA",f3,"Geen 4 of 5 krt. hoog."]]],
"2SA > 3♣ > 3♦":[f143,[["3♥",f48,"Je hebt 4 krt. ♠. Je biedt de kleur die je níet hebt, dus 3♥."],["3♠",f140,"Je hebt 4 krt. ♥. Je biedt de kleur die je níet hebt, dus 3♠."],["4♦",f141,"Allebei de hoge kleuren: partner mag kiezen."],["3SA",f3,"Geen vierkaart hoog: 3SA."]]],
"2SA":[f158,[["pas",f159,"0-4 pt. zonder lange kleur: passen."],["3♣",f160,"5-9 pt. zonder 5 krt. hoog: via 3♣. Direct 3SA zou 5 krt. ♠ en 4 krt. ♥ tonen."],["3♦",f161,"5+ krt. ♥: Jacoby op 3-niveau, met elke kracht."],["3♥",f162,"5+ krt. ♠: Jacoby op 3-niveau, met elke kracht."],["3♠",f163,"0-4 pt. met een 6 krt. ♣ of ♦: partner biedt 4♣, jij past of corrigeert naar 4♦."],["3SA",f164,"Precies 5 krt. ♠ en 4 krt. ♥ met 5-9 pt."],["4♣",f165,"6 krt. ♦ en 8+ pt.: sleminteresse. Met 4♣ laat je openaar ♦ zien."],["4♦",f166,"6 krt. ♥ en 8+ pt.: sleminteresse. Met 4♦ laat je openaar ♥ zien."],["4♥",f167,"6 krt. ♠ en 8+ pt.: sleminteresse. Met 4♥ laat je openaar ♠ zien."],["3♠",f169,f170],["5SA",f171,"Evenwichtig met 10-11 pt.: 5SA nodigt uit voor 6SA."],["4SA",f172,"Evenwichtig met 12+ pt.: eerst azen vragen met 4SA. Daarna bied je 6SA, tenzij er twee azen ontbreken."]]],
"2SA > 3♠ > 4♣":[f176,[["pas",f177,"♣ is je lange kleur en je hebt een zwakke hand: passen."],["4♦",f174,"♦ is je lange kleur: corrigeren."],["4♥",f178,"6 krt. ♣ en 8-10 pt.: 4♥ toont sleminteresse in ♣. Het zegt niets over ♥."],["4SA",f179,"6 krt. ♣ en 11+ pt.: je vraagt zelf azen met 4SA. ♣ is troef."]]],
"2SA > 3♦":[f142,[["4♥",f180,"4 krt. ♥ en 22 pt.: sprong."],["3♥",f181,"Gewoon de transfer aannemen."]]],
"1♣":[f182,[["1♥",f183,f184],["1♠",f185,f186],["2♥",f187,"6 krt. ♥ en 6-10 pt.: sprong."],["2♠",f188,"6 krt. ♠ en 6-10 pt.: sprong."],["1♦",f189,"12+ pt., 5+ krt. ♦ en een vierkaart hoog: mancheforcing beginnen met 1♦."],["1♦",f190,"16+ pt. zonder vierkaart hoog: 1♦, mancheforcing."],["2♦",f191,"6 krt. ♦ en 6-11 pt.: sprong."],["1SA",f196,"4+ krt. ♣, geen vierkaart hoog en 6-10 pt.: 1SA."],["3SA",f197,"Evenwichtig, 13-15 pt. en geen vierkaart hoog."],["1♥",f198,"4-4 in ♥ en ♠: dan bied je altijd eerst 1♥."],["1♦",f199,"Geen vierkaart hoog en 6-11 pt.: 1♦."],["2SA",f200,"Evenwichtig, 11-12 pt. en geen vierkaart hoog."],["pas",f202,f203],["pas",f204,f205],["2♣",f207,f208],["3♣",f209,f210],["1♥",f211,"5-5 in ♥ en ♦ met 12+ pt.: eerst 1♥. Daarna laat je ♦ zien."]]],
"1♦":[f182,[["1♥",f212,f213],["1♠",f214,f215],["2♥",f187,"6 krt. ♥ en 6-10 pt.: sprong."],["2♠",f188,"6 krt. ♠ en 6-10 pt.: sprong."],["2♣",f216,"5+ krt. ♣, 10+ pt. en geen andere vierkaart."],["2♣",f217,"12+ pt. met 5+ krt. ♣ en een vierkaart hoog: mancheforcing beginnen met 2♣."],["1SA",f222,"6-10 pt. en geen vierkaart hoog. Ook met 4 krt. ♦ mee."],["2SA",f223,"Evenwichtig, 11-12 pt., geen vierkaart hoog en geen ♦-steun."],["3SA",f224,"Evenwichtig, 13-15 pt. en geen vierkaart hoog."],["1♥",f225,"4-4 in ♥ en ♠: dan bied je altijd eerst 1♥."],["3♣",f226,"6 krt. ♣ en 6-9 pt.: sprong. Vanaf 10 pt. bied je 2♣."],["pas",f227,f205],["2♦",f229,f230],["3♦",f231,f232],["1♥",f233,"5-5 in ♥ en ♣ met 12+ pt.: eerst 1♥. Daarna laat je ♣ zien."]]],
"1♣ > 2♣":[f244,[["2SA",f245,"Gebalanceerd minimum met ♥ en ♠ allebei gestopt."],["2♦",f246,"Je hebt een ♦-stop, maar niet allebei de hoge kleuren gestopt."],["2♥",f247,"Wel een ♥-stop, geen stop in ♦ en ♠."],["2♠",f248,"Wel een ♠-stop, geen stop in ♦ en ♥."],["3♦",f250,f251],["3♥",f252,f253],["3♠",f254,f255]]],
"1♦ > 2♦":[f259,[["2SA",f245,"Gebalanceerd minimum met ♥ en ♠ allebei gestopt."],["2♥",f260,"Wel een ♥-stop, geen ♠-stop."],["2♠",f261,"Wel een ♠-stop, geen ♥-stop."],["3♥",f263,f264],["3♠",f265,f266]]],
"1♥":[f267,[["2♣",f269,f270],["2♦",f272,f273],["2SA",f274,"Geen fit, evenwichtig en 11-12 pt."],["3SA",f275,"Geen fit, evenwichtig en 13-15 pt."],["3♣",f276,"6 krt. ♣ en geen fit: sprong. Kwetsbaar heb je 8-11 pt. nodig."],["3♦",f277,"6 krt. ♦ en geen fit: sprong. Kwetsbaar heb je 8-11 pt. nodig."],["1♠",f278,"4+ krt. ♠ en geen fit in ♥."],["2♠",f279,"5+ krt. ♠, 10+ pt. en geen fit: sprong naar 2♠."],["1SA",f280,"6-10 pt., geen fit en geen 4 krt. ♠."],["2♥",f282,f283],["4♥",f284,f285],["2♣",f286,f287],["2♦",f288,f289],["3♥",f290,f291],["2♣",f292,f293],["2♦",f294,f295]]],
"1♠":[f267,[["2♣",f297,f298],["2♦",f300,f301],["2SA",f302,"Geen fit, evenwichtig en 11-12 pt."],["3SA",f303,"Geen fit, evenwichtig en 13-15 pt."],["3♣",f304,"6 krt. ♣ en geen fit: sprong. Kwetsbaar heb je 8-11 pt. nodig."],["3♦",f305,"6 krt. ♦ en geen fit: sprong. Kwetsbaar heb je 8-11 pt. nodig."],["1SA",f306,"6-10 pt. en geen fit in ♠."],["3♥",f307,"6 krt. ♥, geen steun in ♠ en 6-9 pt.: de sprong naar 3♥. Kwetsbaar is dat 8-9 pt. Vanaf 10 pt. bied je 2♥."],["2♥",f308,f309],["2♠",f311,f312],["4♠",f313,f314],["2♣",f315,f316],["2♦",f317,f318],["3♠",f319,f320],["2♣",f321,f322],["2♦",f323,f324]]],
"1♥ > 2♥":[f325,[["pas",f327,f328],["3♥",f329,f330],["2SA",f333,f334],["3♣",f335,f336],["3♦",f337,f338],["2♠",f339,f340],["4♥",f341,f342]]],
"1♥ > 2♥ > 2SA":[f343,[["3♥",f344,f345],["4♥",f346,f347]]],
"1♥ > 2♥ > 3♣":[f343,[["4♥",f348,"Hooguit één verliezer in ♣: precies de hulp die partner zoekt, dus de manche."],["4♥",f349,f350],["3♥",f351,f352]]],
"1♥ > 2♥ > 3♦":[f343,[["4♥",f353,"Hooguit één verliezer in ♦: precies de hulp die partner zoekt, dus de manche."],["4♥",f354,f355],["3♥",f356,f357]]],
"1♥ > 2♥ > 2♠":[f343,[["4♥",f358,"Hooguit één verliezer in ♠: precies de hulp die partner zoekt, dus de manche."],["4♥",f359,f360],["3♥",f361,f362]]],
"1♠ > 2♠":[f363,[["pas",f365,f366],["3♠",f367,f368],["2SA",f371,f372],["3♣",f373,f374],["3♦",f375,f376],["3♥",f377,f378],["4♠",f379,f380]]],
"1♠ > 2♠ > 2SA":[f381,[["3♠",f382,f383],["4♠",f384,f385]]],
"1♠ > 2♠ > 3♣":[f381,[["4♠",f348,"Hooguit één verliezer in ♣: precies de hulp die partner zoekt, dus de manche."],["4♠",f386,f387],["3♠",f388,f389]]],
"1♠ > 2♠ > 3♦":[f381,[["4♠",f353,"Hooguit één verliezer in ♦: precies de hulp die partner zoekt, dus de manche."],["4♠",f390,f391],["3♠",f392,f393]]],
"1♠ > 2♠ > 3♥":[f381,[["4♠",f394,"Hooguit één verliezer in ♥: precies de hulp die partner zoekt, dus de manche."],["4♠",f395,f396],["3♠",f397,f398]]],
"1♣ > 1♥ > 1SA":[f402,[["2♥",f400,"5 krt. ♥ en 6-10 pt.: gewoon 2♥, om te spelen."],["2♣",f404,"5+ krt. ♥ en 11-12 pt.: inviterend, dus via 2♣."],["2♦",f406,"5+ krt. ♥ en 13+ pt.: mancheforcing, dus 2♦."]]],
"1♣ > 1♥ > 1SA > 2♣ > 2♦":[f409,[["2♥",f410,"6+ krt. ♥ en 11-12 pt."],["2SA",f411,"Precies 5 krt. ♥ en 11-12 pt."],["3♣",f412,"5-5 in ♥ en ♣ met 11-12 pt.: inviterend."],["3♦",f413,"5-5 in ♥ en ♦ met 11-12 pt.: inviterend."]]],
"1♣ > 1♥ > 1SA > 2♦":[f416,[["2♥",f417,"3 krt. ♥: de 5-3 fit is gevonden."],["2SA",f418,"Geen 3 krt. ♥."]]],
"1♣ > 1♥ > 1SA > 2♦ > 2SA":[f419,[["3♥",f420,"6+ krt. ♥: nog steeds een mogelijke fit."],["3SA",f421,"Maar 5 krt. ♥ en geen tweede vijfkaart: 3SA."],["3♣",f412,"5-5 in ♥ en ♣."],["3♦",f413,"5-5 in ♥ en ♦."]]],
"1♣ > 1♥ > 2SA > 3♣":[f424,[["3♥",f425,"3 krt. ♥: laten zien."],["3♦",f426,"Geen 3 krt. ♥: 3♦."]]],
"1♣ > 1♠ > 1SA":[f429,[["2♠",f427,"5 krt. ♠ en 6-10 pt.: gewoon 2♠, om te spelen."],["2♣",f404,"5+ krt. ♠ en 11-12 pt.: inviterend, dus via 2♣."],["2♦",f406,"5+ krt. ♠ en 13+ pt.: mancheforcing, dus 2♦."]]],
"1♣ > 1♠ > 1SA > 2♣ > 2♦":[f434,[["2♠",f435,"6+ krt. ♠ en 11-12 pt."],["2SA",f436,"Precies 5 krt. ♠ en 11-12 pt."],["3♣",f437,"5-5 in ♠ en ♣ met 11-12 pt.: inviterend."],["3♦",f438,"5-5 in ♠ en ♦ met 11-12 pt.: inviterend."]]],
"1♣ > 1♠ > 1SA > 2♦":[f441,[["2♠",f442,"3 krt. ♠: de 5-3 fit is gevonden."],["2SA",f443,"Geen 3 krt. ♠."]]],
"1♣ > 1♠ > 1SA > 2♦ > 2SA":[f444,[["3♠",f445,"6+ krt. ♠: nog steeds een mogelijke fit."],["3SA",f446,"Maar 5 krt. ♠ en geen tweede vijfkaart: 3SA."],["3♣",f437,"5-5 in ♠ en ♣."],["3♦",f438,"5-5 in ♠ en ♦."]]],
"1♣ > 1♠ > 2SA > 3♣":[f449,[["3♠",f450,"3 krt. ♠: die toon je altijd eerst, ook met 4 krt. ♥ erbij."],["3♥",f451,"Geen 3 krt. ♠, wel 4 krt. ♥."],["3♦",f452,"Geen 3 krt. ♠ en geen 4 krt. ♥: 3♦."]]],
"1♦ > 1♥ > 1SA":[f402,[["2♥",f400,"5 krt. ♥ en 6-10 pt.: gewoon 2♥, om te spelen."],["2♣",f404,"5+ krt. ♥ en 11-12 pt.: inviterend, dus via 2♣."],["2♦",f406,"5+ krt. ♥ en 13+ pt.: mancheforcing, dus 2♦."]]],
"1♦ > 1♥ > 1SA > 2♣ > 2♦":[f409,[["2♥",f410,"6+ krt. ♥ en 11-12 pt."],["2SA",f411,"Precies 5 krt. ♥ en 11-12 pt."],["3♣",f412,"5-5 in ♥ en ♣ met 11-12 pt.: inviterend."],["3♦",f413,"5-5 in ♥ en ♦ met 11-12 pt.: inviterend."]]],
"1♦ > 1♥ > 1SA > 2♦":[f454,[["2♥",f417,"3 krt. ♥: de 5-3 fit is gevonden."],["2SA",f418,"Geen 3 krt. ♥."]]],
"1♦ > 1♥ > 1SA > 2♦ > 2SA":[f419,[["3♥",f420,"6+ krt. ♥: nog steeds een mogelijke fit."],["3SA",f421,"Maar 5 krt. ♥ en geen tweede vijfkaart: 3SA."],["3♣",f412,"5-5 in ♥ en ♣."],["3♦",f413,"5-5 in ♥ en ♦."]]],
"1♦ > 1♥ > 2SA > 3♣":[f456,[["3♥",f425,"3 krt. ♥: laten zien."],["3♦",f426,"Geen 3 krt. ♥: 3♦."]]],
"1♦ > 1♠ > 1SA":[f429,[["2♠",f427,"5 krt. ♠ en 6-10 pt.: gewoon 2♠, om te spelen."],["2♣",f404,"5+ krt. ♠ en 11-12 pt.: inviterend, dus via 2♣."],["2♦",f406,"5+ krt. ♠ en 13+ pt.: mancheforcing, dus 2♦."]]],
"1♦ > 1♠ > 1SA > 2♣ > 2♦":[f434,[["2♠",f435,"6+ krt. ♠ en 11-12 pt."],["2SA",f436,"Precies 5 krt. ♠ en 11-12 pt."],["3♣",f437,"5-5 in ♠ en ♣ met 11-12 pt.: inviterend."],["3♦",f438,"5-5 in ♠ en ♦ met 11-12 pt.: inviterend."]]],
"1♦ > 1♠ > 1SA > 2♦":[f458,[["2♠",f442,"3 krt. ♠: de 5-3 fit is gevonden."],["2SA",f443,"Geen 3 krt. ♠."]]],
"1♦ > 1♠ > 1SA > 2♦ > 2SA":[f444,[["3♠",f445,"6+ krt. ♠: nog steeds een mogelijke fit."],["3SA",f446,"Maar 5 krt. ♠ en geen tweede vijfkaart: 3SA."],["3♣",f437,"5-5 in ♠ en ♣."],["3♦",f438,"5-5 in ♠ en ♦."]]],
"1♦ > 1♠ > 2SA > 3♣":[f460,[["3♠",f450,"3 krt. ♠: die toon je altijd eerst, ook met 4 krt. ♥ erbij."],["3♥",f451,"Geen 3 krt. ♠, wel 4 krt. ♥."],["3♦",f452,"Geen 3 krt. ♠ en geen 4 krt. ♥: 3♦."]]],
"2♣":[f461,[["2SA",f462,"15+ pt.: vragen naar verdeling en kracht."],["2♥",f463,"Voorkeur voor ♥, met minstens 3 kaarten."],["2♠",f464,"Voorkeur voor ♠, met minstens 3 kaarten."],["2♦",f465,"Geen voorkeur tussen ♥ en ♠: laat openaar kiezen."],["3♣",f466,"6 krt. ♣ en geen steun: om te spelen."],["3♦",f467,"6 krt. ♦ en geen steun: om te spelen."]]],
"2♣ > 2SA":[f468,[["3♣",f469,"6-8 pt. met 5/4 hoog."],["3♦",f470,"6-8 pt. met 4/4 hoog."],["3♥",f471,"9-10 pt. met 5 krt. ♠ en 4 krt. ♥."],["3♠",f472,"9-10 pt. met 4 krt. ♠ en 5 krt. ♥."],["3SA",f473,"9-10 pt. met 4/4 hoog."]]],
"2♦":[f474,[["2♥",f475,"Te weinig voor de manche: vraag met 2♥ welke hoge kleur het is."],["2♥",f476,"Geen steun in ♥ en geen 15+ pt.: gewoon 2♥ als vraag."],["2♠",f477,"Steun in ♥ en 12-14 pt.: heeft partner ♥, dan is de manche kansrijk. Met ♠ mag hij passen."],["2SA",f478,"15+ pt.: vragen naar kleur en kracht."]]],
"2♦ > 2♥":[f479,[["pas",f480,"♥ is je kleur: passen."],["2♠",f481,"♠ is je kleur: corrigeren."]]],
"2♦ > 2♠":[f479,[["pas",f481,"♠ is je kleur: passen."],["4♥",f480,f482]]],
"2♦ > 2SA":[f479,[["3♣",f483,"6 krt. ♥ met 9-10 pt."],["3♦",f484,"6 krt. ♠ met 9-10 pt."],["3♥",f485,"6 krt. ♠ met 11 pt. Je biedt de andere kleur, zodat partner leider wordt."],["3♠",f486,"6 krt. ♥ met 11 pt. Je biedt de andere kleur, zodat partner leider wordt."]]],
"2♥":[f487,[["2SA",f488,"15+ pt.: vragen naar kracht en verdeling."],["3♣",f489,"6+ krt. ♣ en hooguit 1 krt. ♥: om te spelen."],["3♦",f490,"6+ krt. ♦ en hooguit 1 krt. ♥: om te spelen."],["2♠",f491,"6+ krt. ♠ en hooguit 1 krt. ♥: om te spelen."]]],
"2♥ > 2SA":[f493,[["3♣",f494,"5 krt. ♥, 6-8 pt. en geen 3 krt. ♠."],["3♦",f495,"5 krt. ♥, 6-8 pt. en 3 krt. ♠."],["3♥",f103,"6 krt. ♥ en 6-8 pt."],["3♠",f496,"5 krt. ♥, 9-11 pt. en 3 krt. ♠."],["3SA",f497,"5 krt. ♥, 9-11 pt. en geen 3 krt. ♠."]]],
"2♠":[f498,[["2SA",f488,"15+ pt.: vragen naar kracht en verdeling."],["3♣",f499,"6+ krt. ♣ en hooguit 1 krt. ♠: om te spelen."],["3♦",f500,"6+ krt. ♦ en hooguit 1 krt. ♠: om te spelen."],["3♥",f501,"6+ krt. ♥ en hooguit 1 krt. ♠: om te spelen."]]],
"2♠ > 2SA":[f503,[["3♣",f504,"5 krt. ♠, 6-8 pt. en geen 3 krt. ♥."],["3♦",f505,"5 krt. ♠, 6-8 pt. en 3 krt. ♥."],["3♠",f119,"6 krt. ♠ en 6-8 pt."],["3♥",f506,"5 krt. ♠, 9-11 pt. en 3 krt. ♥."],["3SA",f507,"5 krt. ♠, 9-11 pt. en geen 3 krt. ♥."]]],
"1SA > 3♦":[f42,[["3♥",f399,"Verplicht: je biedt de volgende kleur."]]],
"1SA > 3♦ > 3♥":[f512,[["3SA",f509,"5 krt. ♥ en 4 krt. ♠ met 10+ pt.: 3SA maakt je verdeling bekend."],["4♣",f510,"5 krt. ♥ en 5 krt. ♣: die tweede kleur bied je nu."],["4♦",f511,"5 krt. ♥ en 5 krt. ♦: die tweede kleur bied je nu."]]],
"1SA > 3♥":[f42,[["3♠",f399,"Verplicht: je biedt de volgende kleur."]]],
"1SA > 3♥ > 3♠":[f515,[["3SA",f514,"5 krt. ♠ en 4 krt. ♥ met 10+ pt.: 3SA maakt je verdeling bekend."],["4♣",f510,"5 krt. ♠ en 5 krt. ♣: die tweede kleur bied je nu."],["4♦",f511,"5 krt. ♠ en 5 krt. ♦: die tweede kleur bied je nu."],["4♥",f136,"5-5 in ♥ en ♠: na 3♥ en 3♠ bied je 4♥."]]],
"1SA > 4SA":[f42,[["pas",f85,"14-15 pt. is een minimum: passen."],["6SA",f488,"16-17 pt. is een maximum: 6SA."]]],
"1♥ > 1♠":[f516,[["2♠",f518,f519],["2♥",f521,"6 krt. ♥, geen steun in ♠ en 11-14 pt.: 2♥."],["3♥",f522,"6 krt. ♥, geen steun in ♠ en 15-17 pt.: 3♥. Partner mag passen."],["2♣",f524,f526],["2♦",f527,f528],["1SA",f529,"12-13 pt., vlak, hooguit 2 krt. ♠ en geen tweede kleur: 1SA."],["3♠",f531,"4 krt. ♠ en 15-17 pt.: steunen met een sprong."],["4♠",f533,"4 krt. ♠ en 18-19 pt.: direct de manche."],["3♣",f535,"5+ krt. ♥ en 4+ krt. ♣ met 18-19 pt.: je tweede kleur met een sprong, mancheforcing."],["3♦",f536,"5+ krt. ♥ en 4+ krt. ♦ met 18-19 pt.: je tweede kleur met een sprong, mancheforcing."],["2♠",f537,f538],["3♠",f539,f540],["4♠",f541,f542],["3♥",f543,"6 krt. ♥ en 15-17 pt.: 3♥. Met 3 krt. ♠ steun je later."],["3♣",f544,"5 krt. ♥ en 4+ krt. ♣ met 18-19 pt.: eerst je tweede kleur met een sprong. ♠ steun je later."],["3♦",f545,"5 krt. ♥ en 4+ krt. ♦ met 18-19 pt.: eerst je tweede kleur met een sprong. ♠ steun je later."]]],
"1♣ > 1♥":[f548,[["2♥",f553,"4 krt. steun in ♥ en 12-14 pt."],["3♥",f555,"4 krt. steun in ♥ en 15-17 pt."],["4♥",f557,"4 krt. steun in ♥ en 18-19 pt."],["1SA",f559,"Evenwichtig met 12-13 pt. en geen passend ander bod: 1SA."],["2SA",f560,"Evenwichtig met 18-19 pt.: 2SA."],["2♣",f562,"6 krt. ♣ en 11-14 pt."],["3♣",f563,"6 krt. ♣ en 15-17 pt."],["3SA",f564,"6 krt. ♣ en 18-19 pt."],["1♠",f565,"4 krt. ♠ en geen 4 krt. ♥: 1♠."],["2♠",f566,"4 krt. ♠ en 18-19 pt.: sprong naar 2♠."],["2♦",f567,"Langere ♣ dan ♦ en 16-19 pt.: reverse."],["2♥",f569,"3 krt. ♥ met een singleton of renonce en 12-14 pt.: ook dan steun je."],["2♥",f570,f571],["3♥",f572,f573],["4♥",f574,f575]]],
"1♣ > 1♠":[f548,[["2♠",f578,"4 krt. steun in ♠ en 12-14 pt."],["3♠",f580,"4 krt. steun in ♠ en 15-17 pt."],["4♠",f582,"4 krt. steun in ♠ en 18-19 pt."],["1SA",f584,"Evenwichtig met 12-13 pt. en geen passend ander bod: 1SA."],["2SA",f585,"Evenwichtig met 18-19 pt.: 2SA."],["2♣",f587,"6 krt. ♣ en 11-14 pt."],["3♣",f588,"6 krt. ♣ en 15-17 pt."],["3SA",f589,"6 krt. ♣ en 18-19 pt."],["2♦",f590,"Langere ♣ dan ♦ en 16-19 pt.: reverse."],["2♥",f591,"5 krt. ♣, 4 krt. ♥ en 16-19 pt.: reverse."],["2♠",f593,"3 krt. ♠ met een singleton of renonce en 12-14 pt.: ook dan steun je."],["2♠",f594,f538],["3♠",f595,f540],["4♠",f596,f542]]],
"1♦ > 1♥":[f598,[["2♥",f600,"4 krt. steun in ♥ en 12-14 pt."],["3♥",f555,"4 krt. steun in ♥ en 15-17 pt."],["4♥",f557,"4 krt. steun in ♥ en 18-19 pt."],["1SA",f559,"Evenwichtig met 12-13 pt. en geen passend ander bod: 1SA."],["2SA",f560,"Evenwichtig met 18-19 pt.: 2SA."],["2♦",f602,"6 krt. ♦ en 11-14 pt."],["3♦",f603,"6 krt. ♦ en 15-17 pt."],["3SA",f604,"6 krt. ♦ en 18-19 pt."],["1♠",f565,"4 krt. ♠ en geen 4 krt. ♥: 1♠."],["2♠",f566,"4 krt. ♠ en 18-19 pt.: sprong naar 2♠."],["2♣",f608,"5 krt. ♦ en 4 krt. ♣: je tweede kleur."],["2♥",f609,"3 krt. ♥ met een singleton of renonce en 12-14 pt.: ook dan steun je."],["2♥",f610,f571],["3♥",f572,f573],["4♥",f574,f575]]],
"1♦ > 1♠":[f598,[["2♠",f578,"4 krt. steun in ♠ en 12-14 pt."],["3♠",f580,"4 krt. steun in ♠ en 15-17 pt."],["4♠",f582,"4 krt. steun in ♠ en 18-19 pt."],["1SA",f584,"Evenwichtig met 12-13 pt. en geen passend ander bod: 1SA."],["2SA",f585,"Evenwichtig met 18-19 pt.: 2SA."],["2♦",f612,"6 krt. ♦ en 11-14 pt."],["3♦",f613,"6 krt. ♦ en 15-17 pt."],["3SA",f614,"6 krt. ♦ en 18-19 pt."],["2♣",f615,"5 krt. ♦ en 4 krt. ♣: je tweede kleur."],["2♥",f616,"5 krt. ♦, 4 krt. ♥ en 16-19 pt.: reverse."],["2♠",f593,"3 krt. ♠ met een singleton of renonce en 12-14 pt.: ook dan steun je."],["2♠",f594,f538],["3♠",f595,f540],["4♠",f596,f542]]],
"1♣ > 1♦":[f619,[["1♥",f621,"4 krt. ♥, minstens 5 krt. ♣ en 16-19 pt.: forcing."],["1♠",f622,"4 krt. ♠, minstens 5 krt. ♣ en 16-19 pt.: forcing."],["1SA",f623,f624],["2♣",f625,"5 krt. ♣ met een singleton of renonce en 11-15 pt.: 2♣."],["3♣",f628,"6 krt. ♣ en 15-17 pt.: 3♣."],["3SA",f630,"6 krt. ♣ en 18-19 pt.: 3SA."],["2♣",f631,"6 krt. ♣ en 11-14 pt.: 2♣. Met 15 pt. en een 6 krt. bied je 3♣."],["2SA",f632,"Evenwichtig met 18-19 pt.: 2SA, mancheforcing."]]],
"1♦ > 2♣":[f634,[["2♦",f635,"6 krt. ♦ en 11-14 pt.: 2♦."],["2♥",f636,"4 krt. ♥, langere ♦ en 16-19 pt.: reverse, rondeforcing."],["2♠",f637,"4 krt. ♠, langere ♦ en 16-19 pt.: reverse, rondeforcing."],["2SA",f638,"Evenwichtig met 12-13 pt.: 2SA. Partner mag passen."],["3♦",f639,"6 krt. ♦ en 15-17 pt.: 3♦, mancheforcing."],["3SA",f640,"6 krt. ♦ en 18-19 pt.: 3SA."],["2♠",f641,"6 krt. ♦, een sterke 3 krt. ♠ en minstens 15 pt.: 2♠, rondeforcing. Heeft partner dekking in ♥, dan kan het nog 3SA worden."],["3♣",f642,"4 krt. ♣ en 12-14 pt.: 3♣, steun met een minimum."]]],
"2♣ > 2♦":[f468,[["2♥",f643,f644],["2♠",f645,"♠ is je langste hoge kleur."]]],
"1♣ > 1♥ > 2♥":[f650,[["pas",f651,f652],["3♥",f653,f654],["4♥",f655,f656]]],
"1♣ > 1♥ > 2♥ > 3♥":[f660,[["pas",f661,f662],["4♥",f655,f663]]],
"1♣ > 1♠ > 2♠":[f665,[["pas",f651,f652],["3♠",f653,f666],["4♠",f655,f667]]],
"1♣ > 1♠ > 2♠ > 3♠":[f671,[["pas",f661,f662],["4♠",f655,f672]]],
"1♦ > 1♥ > 2♥":[f674,[["pas",f651,f652],["3♥",f653,f654],["4♥",f655,f656]]],
"1♦ > 1♥ > 2♥ > 3♥":[f677,[["pas",f661,f662],["4♥",f655,f663]]],
"1♦ > 1♠ > 2♠":[f679,[["pas",f651,f652],["3♠",f653,f666],["4♠",f655,f667]]],
"1♦ > 1♠ > 2♠ > 3♠":[f682,[["pas",f661,f662],["4♠",f655,f672]]],
"2SA > 3♠ > 4♣ > 4SA":[f142,[["5♣",f684,f685],["5♦",f686,f685],["5♥",f687,f685],["5♠",f688,f685]]],
"1♥ > 1SA":[f689,[["pas",f690,"Evenwichtig met 12-13 pt.: passen. Partner heeft hooguit 10 pt."],["2♣",f692,"5 krt. ♥ en 4 krt. ♣ met 12-17 pt.: je tweede kleur."],["2♦",f693,"5 krt. ♥ en 4 krt. ♦ met 12-17 pt.: je tweede kleur."],["2♥",f695,"6 krt. ♥ en 11-14 pt.: 2♥."],["3♥",f696,"6 krt. ♥ en 15-17 pt.: 3♥."],["2SA",f632,"Evenwichtig met 18-19 pt.: 2SA."],["3♣",f697,"5 krt. ♥ en 4 krt. ♣ met 18-19 pt.: je tweede kleur met een sprong, mancheforcing."],["3♦",f698,"5 krt. ♥ en 4 krt. ♦ met 18-19 pt.: je tweede kleur met een sprong, mancheforcing."]]],
"1♠ > 1SA":[f699,[["pas",f690,"Evenwichtig met 12-13 pt.: passen. Partner heeft hooguit 10 pt."],["2♣",f701,"5 krt. ♠ en 4 krt. ♣ met 12-17 pt.: je tweede kleur."],["2♦",f702,"5 krt. ♠ en 4 krt. ♦ met 12-17 pt.: je tweede kleur."],["2♥",f703,"5 krt. ♠ en 4 krt. ♥ met 12-17 pt.: je tweede kleur."],["2♠",f705,"6 krt. ♠ en 11-14 pt.: 2♠."],["3♠",f706,"6 krt. ♠ en 15-17 pt.: 3♠."],["2SA",f632,"Evenwichtig met 18-19 pt.: 2SA."],["3♣",f707,"5 krt. ♠ en 4 krt. ♣ met 18-19 pt.: je tweede kleur met een sprong, mancheforcing."],["3♦",f708,"5 krt. ♠ en 4 krt. ♦ met 18-19 pt.: je tweede kleur met een sprong, mancheforcing."],["3♥",f709,"5 krt. ♠ en 4 krt. ♥ met 18-19 pt.: je tweede kleur met een sprong, mancheforcing."]]],
"1♣ > 1♥ > 1♠":[f712,[["1SA",f715,f716],["2♠",f717,f718],["3♠",f719,f720],["4♠",f721,f722]]],
"1♦ > 1♥ > 1♠":[f728,[["1SA",f715,f716],["2♠",f717,f718],["3♠",f719,f720],["4♠",f721,f722]]],
"1♣ > 2♥":[f730,[["pas",f732,f733],["3♥",f734,f735],["4♥",f736,f737]]],
"1♣ > 2♥ > 3♥":[f738,[["pas",f739,"6-8 pt. is een minimum: passen."],["4♥",f740,"9-10 pt.: je neemt de uitnodiging aan."]]],
"1♣ > 2♠":[f741,[["pas",f743,f744],["3♠",f745,f746],["4♠",f747,f748]]],
"1♣ > 2♠ > 3♠":[f749,[["pas",f739,"6-8 pt. is een minimum: passen."],["4♠",f740,"9-10 pt.: je neemt de uitnodiging aan."]]],
"1♦ > 2♥":[f750,[["pas",f732,f733],["3♥",f734,f735],["4♥",f736,f737]]],
"1♦ > 2♥ > 3♥":[f751,[["pas",f739,"6-8 pt. is een minimum: passen."],["4♥",f740,"9-10 pt.: je neemt de uitnodiging aan."]]],
"1♦ > 2♠":[f752,[["pas",f743,f744],["3♠",f745,f746],["4♠",f747,f748]]],
"1♦ > 2♠ > 3♠":[f753,[["pas",f739,"6-8 pt. is een minimum: passen."],["4♠",f740,"9-10 pt.: je neemt de uitnodiging aan."]]],
"1♥ > 1SA > 2♣":[f754,[["pas",f755,"4 krt. ♣ en een minimum: passen."],["2♥",f756,"6-8 pt., 2 krt. ♥ en geen 4 krt. ♣: terug naar de lange kleur van partner."],["2SA",f757,"9-10 pt. en geen 4 krt. ♣: 2SA nodigt uit voor 3SA."],["3♣",f758,"9-10 pt. en 4 krt. ♣: je nodigt uit met 3♣."]]],
"1♥ > 1SA > 2♦":[f754,[["pas",f759,"4 krt. ♦ en een minimum: passen."],["2♥",f760,"6-8 pt., 2 krt. ♥ en geen 4 krt. ♦: terug naar de lange kleur van partner."],["2SA",f761,"9-10 pt. en geen 4 krt. ♦: 2SA nodigt uit voor 3SA."],["3♦",f762,"9-10 pt. en 4 krt. ♦: je nodigt uit met 3♦."]]],
"1♠ > 1SA > 2♣":[f763,[["pas",f755,"4 krt. ♣ en een minimum: passen."],["2♠",f764,"6-8 pt., 2 krt. ♠ en geen 4 krt. ♣: terug naar de lange kleur van partner."],["2SA",f757,"9-10 pt. en geen 4 krt. ♣: 2SA nodigt uit voor 3SA."],["3♣",f758,"9-10 pt. en 4 krt. ♣: je nodigt uit met 3♣."]]],
"1♠ > 1SA > 2♦":[f763,[["pas",f759,"4 krt. ♦ en een minimum: passen."],["2♠",f765,"6-8 pt., 2 krt. ♠ en geen 4 krt. ♦: terug naar de lange kleur van partner."],["2SA",f761,"9-10 pt. en geen 4 krt. ♦: 2SA nodigt uit voor 3SA."],["3♦",f762,"9-10 pt. en 4 krt. ♦: je nodigt uit met 3♦."]]],
"1♠ > 1SA > 2♥":[f763,[["pas",f766,"4 krt. ♥ en een minimum: passen."],["2♠",f767,"6-8 pt., 2 krt. ♠ en geen 4 krt. ♥: terug naar de lange kleur van partner."],["2SA",f768,"9-10 pt. en geen 4 krt. ♥: 2SA nodigt uit voor 3SA."],["3♥",f769,"9-10 pt. en 4 krt. ♥: je nodigt uit met 3♥."]]],
"1♣ > 1SA > 2SA":[f770,[["pas",f771,"6 pt. tegenover 18-19 is hooguit 25: passen."],["3SA",f772,f773]]],
"1♦ > 1SA > 2SA":[f774,[["pas",f771,"6 pt. tegenover 18-19 is hooguit 25: passen."],["3SA",f772,f773]]],
"1♥ > 1SA > 2SA":[f775,[["pas",f771,"6 pt. tegenover 18-19 is hooguit 25: passen."],["3SA",f772,f773]]],
"1♠ > 1SA > 2SA":[f776,[["pas",f771,"6 pt. tegenover 18-19 is hooguit 25: passen."],["3SA",f772,f773]]],
"1♣ > 1SA":[f777,[["pas",f690,"Evenwichtig met 12-13 pt.: passen. Partner heeft hooguit 10 pt."],["2♣",f780,"6 krt. ♣ en 11-14 pt.: 2♣."],["3♣",f781,"6 krt. ♣ en 15-17 pt.: 3♣."],["2SA",f632,"Evenwichtig met 18-19 pt.: 2SA."],["2♦",f782,"5+ krt. ♣, 4 krt. ♦ en 16-19 pt.: reverse. Partner moet nog een keer bieden."],["2♥",f783,"5+ krt. ♣, 4 krt. ♥ en 16-19 pt.: reverse. Partner moet nog een keer bieden."],["2♠",f784,"5+ krt. ♣, 4 krt. ♠ en 16-19 pt.: reverse. Partner moet nog een keer bieden."]]],
"1♣ > 2SA":[f785,[["pas",f786,"12 pt. tegenover 11-12: passen."],["3SA",f787,"Vanaf 13 pt. bied je 3SA."]]],
"1♣ > 1♥ > 2♣":[f788,[["pas",f789,"6-10 pt.: passen. Voor je eigen kleur heb je een 6 krt. nodig."],["2SA",f790,"11-12 pt.: 2SA nodigt uit voor 3SA."],["3SA",f791,"Vanaf 13 pt. bied je zelf 3SA."]]],
"1♣ > 1♥ > 2♣ > 2SA":[f792,[["pas",f786,"11-12 pt. is een minimum: passen."],["3SA",f787,"13-14 pt.: je neemt de uitnodiging aan."]]],
"1♣ > 1♠ > 2♣":[f793,[["pas",f794,"6-10 pt.: passen. Voor je eigen kleur heb je een 6 krt. nodig."],["2SA",f790,"11-12 pt.: 2SA nodigt uit voor 3SA."],["3SA",f791,"Vanaf 13 pt. bied je zelf 3SA."]]],
"1♣ > 1♠ > 2♣ > 2SA":[f795,[["pas",f786,"11-12 pt. is een minimum: passen."],["3SA",f787,"13-14 pt.: je neemt de uitnodiging aan."]]],
"1♣ > 1♥ > 1♠ > 1SA":[f797,[["pas",f799,f800],["2SA",f802,"16-17 pt.: 2SA nodigt uit voor 3SA."],["2♣",f803,"6 krt. ♣ en 11-14 pt.: 2♣."],["3♣",f804,"6 krt. ♣ en 15-17 pt.: 3♣ nodigt uit."]]],
"1♣ > 1♥ > 1♠ > 1SA > 2SA":[f805,[["pas",f739,"6-8 pt.: passen."],["3SA",f740,"9-10 pt.: je neemt de uitnodiging aan."]]],
"1♦ > 1SA":[f806,[["pas",f690,"Evenwichtig met 12-13 pt.: passen. Partner heeft hooguit 10 pt."],["2♦",f809,"6 krt. ♦ en 11-14 pt.: 2♦."],["3♦",f810,"6 krt. ♦ en 15-17 pt.: 3♦."],["2SA",f632,"Evenwichtig met 18-19 pt.: 2SA."],["2♥",f811,"5+ krt. ♦, 4 krt. ♥ en 16-19 pt.: reverse. Partner moet nog een keer bieden."],["2♠",f812,"5+ krt. ♦, 4 krt. ♠ en 16-19 pt.: reverse. Partner moet nog een keer bieden."]]],
"1♦ > 2SA":[f813,[["pas",f786,"12 pt. tegenover 11-12: passen."],["3SA",f787,"Vanaf 13 pt. bied je 3SA."]]],
"1♦ > 1♥ > 2♦":[f814,[["pas",f789,"6-10 pt.: passen. Voor je eigen kleur heb je een 6 krt. nodig."],["2SA",f790,"11-12 pt.: 2SA nodigt uit voor 3SA."],["3SA",f791,"Vanaf 13 pt. bied je zelf 3SA."]]],
"1♦ > 1♥ > 2♦ > 2SA":[f815,[["pas",f786,"11-12 pt. is een minimum: passen."],["3SA",f787,"13-14 pt.: je neemt de uitnodiging aan."]]],
"1♦ > 1♠ > 2♦":[f816,[["pas",f794,"6-10 pt.: passen. Voor je eigen kleur heb je een 6 krt. nodig."],["2SA",f790,"11-12 pt.: 2SA nodigt uit voor 3SA."],["3SA",f791,"Vanaf 13 pt. bied je zelf 3SA."]]],
"1♦ > 1♠ > 2♦ > 2SA":[f817,[["pas",f786,"11-12 pt. is een minimum: passen."],["3SA",f787,"13-14 pt.: je neemt de uitnodiging aan."]]],
"1♦ > 1♥ > 1♠ > 1SA":[f819,[["pas",f821,f800],["2SA",f822,"16-17 pt.: 2SA nodigt uit voor 3SA."],["2♦",f823,"6 krt. ♦ en 11-14 pt.: 2♦."],["3♦",f824,"6 krt. ♦ en 15-17 pt.: 3♦ nodigt uit."]]],
"1♦ > 1♥ > 1♠ > 1SA > 2SA":[f825,[["pas",f739,"6-8 pt.: passen."],["3SA",f740,"9-10 pt.: je neemt de uitnodiging aan."]]],
"2SA > 5SA":[f142,[["pas",f826,"Alleen met 22 pt. ga je naar 6SA: passen."],["6SA",f827,"22 pt. is een maximum: 6SA. Samen heb je minstens 32 pt."]]],
"1♣ > 1♥ > 3♥":[f828,[["pas",f829,f830],["4♥",f831,f832]]],
"1♣ > 1♠ > 3♠":[f833,[["pas",f834,f835],["4♠",f836,f837]]],
"1♦ > 1♥ > 3♥":[f838,[["pas",f829,f830],["4♥",f831,f832]]],
"1♦ > 1♠ > 3♠":[f839,[["pas",f834,f835],["4♠",f836,f837]]],
"1♥ > 1♠ > 3♠":[f840,[["pas",f834,f835],["4♠",f836,f837]]],
"1♣ > 1♥ > 2SA > 5SA":[f841,[["pas",f842,"18 pt. is een minimum: passen."],["6SA",f843,"19 pt. is een maximum: 6SA."]]],
"1♣ > 1♠ > 2SA > 5SA":[f844,[["pas",f842,"18 pt. is een minimum: passen."],["6SA",f843,"19 pt. is een maximum: 6SA."]]],
"1♦ > 1♥ > 2SA > 5SA":[f845,[["pas",f842,"18 pt. is een minimum: passen."],["6SA",f843,"19 pt. is een maximum: 6SA."]]],
"1♦ > 1♠ > 2SA > 5SA":[f846,[["pas",f842,"18 pt. is een minimum: passen."],["6SA",f843,"19 pt. is een maximum: 6SA."]]]};
const Q={"1SA":[f22,[["2♣",f23,"Een vierkaart hoog en 8-9 pt.: Stayman. Vanaf 10 pt. zou je 3♣ bieden."],["2♣",f24,"Geen vierkaart hoog, wel 9 pt.: inviteren gaat via 2♣ en daarna 2SA."],["2♣",f25,"Zwakke 4-4-4-1: Garbage Stayman. Je past op elk antwoord op 2-niveau."],["2♦",f26,"Een 5+ krt. ♥: Jacoby. Je biedt de kleur eronder, met elke kracht."],["2♥",f27,"Een 5+ krt. ♠: Jacoby. Je biedt de kleur eronder, met elke kracht."],["2♠",f28,"Zwak met een 6 krt. ♣: transfer. Je speelt liever in ♣ dan in SA."],["2SA",f29,"Zwak met een 6 krt. ♦: 2SA is de transfer voor ♦."],["3♣",f30,"Een vierkaart hoog en 10+ pt.: altijd Niemeijer. 2♣ is hooguit 9 pt."],["3♦",f31,"5 krt. ♥ met 4 krt. ♠ en manchekracht: 3♦, daarna 3SA om de 5-4 te tonen."],["3♥",f32,"5 krt. ♠ met 4 krt. ♥ en manchekracht: 3♥, daarna 3SA om de 5-4 te tonen."],["pas",f33,"Te zwak om iets te vragen en geen lange kleur: passen."],["2♣",f34,"5-4 in ♥ en ♠ en hooguit 9 pt.: eerst 2♣. Vanaf 10 pt. bied je 3♦ of 3♥."],["3SA",f35,"11-15 pt. zonder vierkaart hoog: gewoon 3SA."],["4SA",f36,"Vlak met 16-17 pt.: 4SA nodigt uit voor 6SA. Het vraagt geen azen."],["6SA",f37,"Vlak met 18+ pt.: samen heb je minstens 32 pt., dus 6SA."],["3♦",f38,"5-5 met ♥ en 9+ pt.: 3♦. Je tweede kleur bied je daarna."],["3♥",f39,f40]],null],
"1SA > 2♣":[f42,[["3♣",f43,"5 krt. ♥ met 14-15 pt.: 3♣."],["3♥",f44,"5 krt. ♥ met 16-17 pt.: 3♥."],["3♦",f45,"5 krt. ♠ met 14-15 pt.: 3♦."],["3♠",f46,"5 krt. ♠ met 16-17 pt.: 3♠."],["2♥",f47,"4 krt. ♥. Heb je er ook 4 krt. ♠ bij, dan bied je toch eerst 2♥."],["2♠",f48,"4 krt. ♠ en geen 4 krt. ♥."],["2♦",f49,"Geen vierkaart hoog: 2♦."]],null],
"1SA > 2♣ > 2♦":[f50,[["pas",f6,"Zwakke 4-4-4-1: je was alleen op de vlucht uit 1SA, dus je past."],["2♥",f51,"Zwak met 5 krt. ♥: om te spelen."],["2♠",f52,"Zwak met 5 krt. ♠: om te spelen."],["2SA",f53,"8-9 pt. en geen fit gevonden: inviteren met 2SA."],["3♥",f54,"8-9 pt. met 5 krt. ♥ en 4 krt. in de andere hoge kleur: inviterend."],["3♠",f55,"8-9 pt. met 5 krt. ♠ en 4 krt. in de andere hoge kleur: inviterend."]],null],
"1SA > 2♣ > 2♥":[f50,[["pas",f59,"Zwak: 2♥ is een prima eindstation."],["2♠",f60,"Geen fit in ♥, wel 4 krt. ♠ met 8-9 pt.: 2♠ is inviterend."],["2SA",f61,"Geen fit in ♥ en geen 4 krt. ♠: inviteren met 2SA."],["pas",f66,f68],["3♥",f69,f70],["4♥",f71,f72]],null],
"1SA > 2♣ > 2♠":[f50,[["pas",f75,"Zwak: 2♠ is een prima eindstation."],["2SA",f76,"Geen fit in ♠: inviteren met 2SA."],["pas",f78,f79],["3♠",f80,f81],["4♠",f82,f83]],null],
"1SA > 2♣ > 2♦ > 2SA":[f84,[["pas",f85,"Partner inviteert met 8-9 pt. Met 14-16 pt. neem je dat niet aan."],["3SA",f86,"Partner inviteert met 8-9 pt. Met 16 goede of 17 pt. bied je de manche."]],null],
"1SA > 2♣ > 2♥ > 2SA":[f87,[["pas",f85,"Partner inviteert met 8-9 pt. Met 14-16 pt. neem je dat niet aan."],["3SA",f86,"Partner inviteert met 8-9 pt. Met 16 goede of 17 pt. bied je de manche."]],null],
"1SA > 2♣ > 2♠ > 2SA":[f88,[["pas",f85,"Partner inviteert met 8-9 pt. Met 14-16 pt. neem je dat niet aan."],["3SA",f86,"Partner inviteert met 8-9 pt. Met 16 goede of 17 pt. bied je de manche."]],null],
"1SA > 2♣ > 2♥ > 2♠":[f89,[["2SA",f90,"Geen 4 krt. ♠ en minimum: 2SA."],["3SA",f91,"Geen 4 krt. ♠ maar wel maximum: 3SA."],["pas",f93,f94],["4♠",f95,f96]],null],
"1SA > 2♦":[f42,[["3♥",f97,"4 krt. ♥ en 17 pt.: met een sprong laat je de mooie steun zien."],["2♥",f98,"Gewoon de transfer aannemen. Springen doe je alleen met 4 krt. ♥ én 17 pt."]],null],
"1SA > 2♦ > 2♥":[f101,[["pas",f105,"0-7 pt.: de transfer was genoeg, je past."],["2SA",f106,"5 krt. ♥ en 8-9 pt.: inviteren."],["3SA",f107,"5 krt. ♥ en 10-15 pt.: 3SA."],["pas",f109,f110],["3♥",f111,f112],["4♥",f113,f114]],null],
"1SA > 2♥":[f42,[["3♠",f115,"4 krt. ♠ en 17 pt.: met een sprong laat je de mooie steun zien."],["2♠",f116,"Gewoon de transfer aannemen. Springen doe je alleen met 4 krt. ♠ én 17 pt."]],null],
"1SA > 2♥ > 2♠":[f118,[["pas",f121,"0-7 pt.: de transfer was genoeg, je past."],["2SA",f122,"5 krt. ♠ en 8-9 pt.: inviteren."],["3SA",f123,"5 krt. ♠ en 10-15 pt.: 3SA."],["pas",f125,f126],["3♠",f127,f128],["4♠",f129,f130]],null],
"1SA > 2♠":[f42,[["2SA",f132,"3+ krt. ♣ met minstens de vrouw: je toont goede steun."],["3♣",f133,"Te weinig ♣, of geen vrouw of hoger in ♣: gewoon 3♣."]],null],
"1SA > 2SA":[f42,[["3♣",f134,"3+ krt. ♦ met minstens de vrouw: met 3♣ toon je goede steun."],["3♦",f135,"Te weinig ♦, of geen vrouw of hoger in ♦: gewoon 3♦."]],null],
"1SA > 3♣":[f42,[["3♥",f136,"5 krt. ♥: die toon je meteen."],["3♠",f137,"5 krt. ♠: die toon je meteen."],["3♦",f138,"Geen 5 krt. hoog, wel minstens één 4 krt. hoog."],["3SA",f3,"Geen 4 of 5 krt. hoog."]],null],
"1SA > 3♣ > 3♦":[f139,[["3♥",f48,"Je hebt 4 krt. ♠. Je biedt de kleur die je níet hebt, dus 3♥."],["3♠",f140,"Je hebt 4 krt. ♥. Je biedt de kleur die je níet hebt, dus 3♠."],["4♦",f141,"Allebei de hoge kleuren: partner mag kiezen."],["3SA",f3,"Geen vierkaart hoog: 3SA."]],null],
"2SA > 3♣":[f142,[["3♥",f136,"5 krt. ♥: die toon je meteen."],["3♠",f137,"5 krt. ♠: die toon je meteen."],["3♦",f138,"Geen 5 krt. hoog, wel minstens één 4 krt. hoog."],["3SA",f3,"Geen 4 of 5 krt. hoog."]],null],
"2SA > 3♣ > 3♦":[f143,[["3♥",f48,"Je hebt 4 krt. ♠. Je biedt de kleur die je níet hebt, dus 3♥."],["3♠",f140,"Je hebt 4 krt. ♥. Je biedt de kleur die je níet hebt, dus 3♠."],["4♦",f141,"Allebei de hoge kleuren: partner mag kiezen."],["3SA",f3,"Geen vierkaart hoog: 3SA."]],null],
"2SA":[f158,[["pas",f159,"0-4 pt. zonder lange kleur: passen."],["3♣",f160,"5-9 pt. zonder 5 krt. hoog: via 3♣. Direct 3SA zou 5 krt. ♠ en 4 krt. ♥ tonen."],["3♦",f161,"5+ krt. ♥: Jacoby op 3-niveau, met elke kracht."],["3♥",f162,"5+ krt. ♠: Jacoby op 3-niveau, met elke kracht."],["3♠",f163,"0-4 pt. met een 6 krt. ♣ of ♦: partner biedt 4♣, jij past of corrigeert naar 4♦."],["3SA",f164,"Precies 5 krt. ♠ en 4 krt. ♥ met 5-9 pt."],["4♣",f165,"6 krt. ♦ en 8+ pt.: sleminteresse. Met 4♣ laat je openaar ♦ zien."],["4♦",f166,"6 krt. ♥ en 8+ pt.: sleminteresse. Met 4♦ laat je openaar ♥ zien."],["4♥",f167,"6 krt. ♠ en 8+ pt.: sleminteresse. Met 4♥ laat je openaar ♠ zien."],["3♠",f169,f170],["5SA",f171,"Evenwichtig met 10-11 pt.: 5SA nodigt uit voor 6SA."],["4SA",f172,"Evenwichtig met 12+ pt.: eerst azen vragen met 4SA. Daarna bied je 6SA, tenzij er twee azen ontbreken."]],null],
"2SA > 3♠ > 4♣":[f176,[["pas",f177,"♣ is je lange kleur en je hebt een zwakke hand: passen."],["4♦",f174,"♦ is je lange kleur: corrigeren."],["4♥",f178,"6 krt. ♣ en 8-10 pt.: 4♥ toont sleminteresse in ♣. Het zegt niets over ♥."],["4SA",f179,"6 krt. ♣ en 11+ pt.: je vraagt zelf azen met 4SA. ♣ is troef."]],null],
"2SA > 3♦":[f142,[["4♥",f180,"4 krt. ♥ en 22 pt.: sprong."],["3♥",f181,"Gewoon de transfer aannemen."]],null],
"1♣":[f182,[["1♥",f183,f184],["1♠",f185,f186],["2♥",f187,"6 krt. ♥ en 6-10 pt.: sprong."],["2♠",f188,"6 krt. ♠ en 6-10 pt.: sprong."],["1♦",f189,"12+ pt., 5+ krt. ♦ en een vierkaart hoog: mancheforcing beginnen met 1♦."],["1♦",f190,"16+ pt. zonder vierkaart hoog: 1♦, mancheforcing."],["2♦",f191,"6 krt. ♦ en 6-11 pt.: sprong."],["1SA",f196,"4+ krt. ♣, geen vierkaart hoog en 6-10 pt.: 1SA."],["3SA",f197,"Evenwichtig, 13-15 pt. en geen vierkaart hoog."],["1♥",f198,"4-4 in ♥ en ♠: dan bied je altijd eerst 1♥."],["1♦",f199,"Geen vierkaart hoog en 6-11 pt.: 1♦."],["2SA",f200,"Evenwichtig, 11-12 pt. en geen vierkaart hoog."],["pas",f202,f203],["pas",f204,f205],["2♣",f207,f208],["3♣",f209,f210],["1♥",f211,"5-5 in ♥ en ♦ met 12+ pt.: eerst 1♥. Daarna laat je ♦ zien."]],null],
"1♦":[f182,[["1♥",f212,f213],["1♠",f214,f215],["2♥",f187,"6 krt. ♥ en 6-10 pt.: sprong."],["2♠",f188,"6 krt. ♠ en 6-10 pt.: sprong."],["2♣",f216,"5+ krt. ♣, 10+ pt. en geen andere vierkaart."],["2♣",f217,"12+ pt. met 5+ krt. ♣ en een vierkaart hoog: mancheforcing beginnen met 2♣."],["1SA",f222,"6-10 pt. en geen vierkaart hoog. Ook met 4 krt. ♦ mee."],["2SA",f223,"Evenwichtig, 11-12 pt., geen vierkaart hoog en geen ♦-steun."],["3SA",f224,"Evenwichtig, 13-15 pt. en geen vierkaart hoog."],["1♥",f225,"4-4 in ♥ en ♠: dan bied je altijd eerst 1♥."],["3♣",f226,"6 krt. ♣ en 6-9 pt.: sprong. Vanaf 10 pt. bied je 2♣."],["pas",f227,f205],["2♦",f229,f230],["3♦",f231,f232],["1♥",f233,"5-5 in ♥ en ♣ met 12+ pt.: eerst 1♥. Daarna laat je ♣ zien."]],null],
"1♣ > 2♣":[f244,[["2SA",f245,"Gebalanceerd minimum met ♥ en ♠ allebei gestopt."],["2♦",f246,"Je hebt een ♦-stop, maar niet allebei de hoge kleuren gestopt."],["2♥",f247,"Wel een ♥-stop, geen stop in ♦ en ♠."],["2♠",f248,"Wel een ♠-stop, geen stop in ♦ en ♥."],["3♦",f250,f251],["3♥",f252,f253],["3♠",f254,f255]],null],
"1♦ > 2♦":[f259,[["2SA",f245,"Gebalanceerd minimum met ♥ en ♠ allebei gestopt."],["2♥",f260,"Wel een ♥-stop, geen ♠-stop."],["2♠",f261,"Wel een ♠-stop, geen ♥-stop."],["3♥",f263,f264],["3♠",f265,f266]],null],
"1♥":[f267,[["2♣",f269,f270],["2♦",f272,f273],["2SA",f274,"Geen fit, evenwichtig en 11-12 pt."],["3SA",f275,"Geen fit, evenwichtig en 13-15 pt."],["3♣",f276,"6 krt. ♣ en geen fit: sprong. Kwetsbaar heb je 8-11 pt. nodig."],["3♦",f277,"6 krt. ♦ en geen fit: sprong. Kwetsbaar heb je 8-11 pt. nodig."],["1♠",f278,"4+ krt. ♠ en geen fit in ♥."],["2♠",f279,"5+ krt. ♠, 10+ pt. en geen fit: sprong naar 2♠."],["1SA",f280,"6-10 pt., geen fit en geen 4 krt. ♠."],["2♥",f282,f283],["4♥",f284,f285],["2♣",f286,f287],["2♦",f288,f289],["3♥",f290,f291],["2♣",f292,f293],["2♦",f294,f295]],null],
"1♠":[f267,[["2♣",f297,f298],["2♦",f300,f301],["2SA",f302,"Geen fit, evenwichtig en 11-12 pt."],["3SA",f303,"Geen fit, evenwichtig en 13-15 pt."],["3♣",f304,"6 krt. ♣ en geen fit: sprong. Kwetsbaar heb je 8-11 pt. nodig."],["3♦",f305,"6 krt. ♦ en geen fit: sprong. Kwetsbaar heb je 8-11 pt. nodig."],["1SA",f306,"6-10 pt. en geen fit in ♠."],["3♥",f307,"6 krt. ♥, geen steun in ♠ en 6-9 pt.: de sprong naar 3♥. Kwetsbaar is dat 8-9 pt. Vanaf 10 pt. bied je 2♥."],["2♥",f308,f309],["2♠",f311,f312],["4♠",f313,f314],["2♣",f315,f316],["2♦",f317,f318],["3♠",f319,f320],["2♣",f321,f322],["2♦",f323,f324]],null],
"1♥ > 2♥":[f325,[["pas",f327,f328],["3♥",f329,f330],["2SA",f333,f334],["3♣",f335,f336],["3♦",f337,f338],["2♠",f339,f340],["4♥",f341,f342]],null],
"1♥ > 2♥ > 2SA":[f343,[["3♥",f344,f345],["4♥",f346,f347]],null],
"1♥ > 2♥ > 3♣":[f343,[["4♥",f348,"Hooguit één verliezer in ♣: precies de hulp die partner zoekt, dus de manche."],["4♥",f349,f350],["3♥",f351,f352]],null],
"1♥ > 2♥ > 3♦":[f343,[["4♥",f353,"Hooguit één verliezer in ♦: precies de hulp die partner zoekt, dus de manche."],["4♥",f354,f355],["3♥",f356,f357]],null],
"1♥ > 2♥ > 2♠":[f343,[["4♥",f358,"Hooguit één verliezer in ♠: precies de hulp die partner zoekt, dus de manche."],["4♥",f359,f360],["3♥",f361,f362]],null],
"1♠ > 2♠":[f363,[["pas",f365,f366],["3♠",f367,f368],["2SA",f371,f372],["3♣",f373,f374],["3♦",f375,f376],["3♥",f377,f378],["4♠",f379,f380]],null],
"1♠ > 2♠ > 2SA":[f381,[["3♠",f382,f383],["4♠",f384,f385]],null],
"1♠ > 2♠ > 3♣":[f381,[["4♠",f348,"Hooguit één verliezer in ♣: precies de hulp die partner zoekt, dus de manche."],["4♠",f386,f387],["3♠",f388,f389]],null],
"1♠ > 2♠ > 3♦":[f381,[["4♠",f353,"Hooguit één verliezer in ♦: precies de hulp die partner zoekt, dus de manche."],["4♠",f390,f391],["3♠",f392,f393]],null],
"1♠ > 2♠ > 3♥":[f381,[["4♠",f394,"Hooguit één verliezer in ♥: precies de hulp die partner zoekt, dus de manche."],["4♠",f395,f396],["3♠",f397,f398]],null],
"1♣ > 1♥ > 1SA":[f399,[["2♥",f403,"5 krt. ♥ en 6-10 pt.: gewoon 2♥, om te spelen."],["2♣",f405,"5+ krt. ♥ en 11-12 pt.: inviterend, dus via 2♣."],["2♦",f407,"5+ krt. ♥ en 13+ pt.: mancheforcing, dus 2♦."],["pas",f408,"6-10 pt. en maar 4 krt. ♥: je speelt 1SA."]],null],
"1♣ > 1♥ > 1SA > 2♣ > 2♦":[f409,[["2♥",f410,"6+ krt. ♥ en 11-12 pt."],["2SA",f411,"Precies 5 krt. ♥ en 11-12 pt."],["3♣",f412,"5-5 in ♥ en ♣ met 11-12 pt.: inviterend."],["3♦",f413,"5-5 in ♥ en ♦ met 11-12 pt.: inviterend."]],null],
"1♣ > 1♥ > 1SA > 2♦":[f416,[["2♥",f417,"3 krt. ♥: de 5-3 fit is gevonden."],["2SA",f418,"Geen 3 krt. ♥."]],null],
"1♣ > 1♥ > 1SA > 2♦ > 2SA":[f419,[["3♥",f420,"6+ krt. ♥: nog steeds een mogelijke fit."],["3SA",f421,"Maar 5 krt. ♥ en geen tweede vijfkaart: 3SA."],["3♣",f412,"5-5 in ♥ en ♣."],["3♦",f413,"5-5 in ♥ en ♦."]],null],
"1♣ > 1♥ > 2SA > 3♣":[f424,[["3♥",f425,"3 krt. ♥: laten zien."],["3♦",f426,"Geen 3 krt. ♥: 3♦."]],null],
"1♣ > 1♠ > 1SA":[f399,[["2♠",f430,"5 krt. ♠ en 6-10 pt.: gewoon 2♠, om te spelen."],["2♣",f431,"5+ krt. ♠ en 11-12 pt.: inviterend, dus via 2♣."],["2♦",f432,"5+ krt. ♠ en 13+ pt.: mancheforcing, dus 2♦."],["pas",f433,"6-10 pt. en maar 4 krt. ♠: je speelt 1SA."]],null],
"1♣ > 1♠ > 1SA > 2♣ > 2♦":[f434,[["2♠",f435,"6+ krt. ♠ en 11-12 pt."],["2SA",f436,"Precies 5 krt. ♠ en 11-12 pt."],["3♣",f437,"5-5 in ♠ en ♣ met 11-12 pt.: inviterend."],["3♦",f438,"5-5 in ♠ en ♦ met 11-12 pt.: inviterend."]],null],
"1♣ > 1♠ > 1SA > 2♦":[f441,[["2♠",f442,"3 krt. ♠: de 5-3 fit is gevonden."],["2SA",f443,"Geen 3 krt. ♠."]],null],
"1♣ > 1♠ > 1SA > 2♦ > 2SA":[f444,[["3♠",f445,"6+ krt. ♠: nog steeds een mogelijke fit."],["3SA",f446,"Maar 5 krt. ♠ en geen tweede vijfkaart: 3SA."],["3♣",f437,"5-5 in ♠ en ♣."],["3♦",f438,"5-5 in ♠ en ♦."]],null],
"1♣ > 1♠ > 2SA > 3♣":[f449,[["3♠",f450,"3 krt. ♠: die toon je altijd eerst, ook met 4 krt. ♥ erbij."],["3♥",f451,"Geen 3 krt. ♠, wel 4 krt. ♥."],["3♦",f452,"Geen 3 krt. ♠ en geen 4 krt. ♥: 3♦."]],null],
"1♦ > 1♥ > 1SA":[f399,[["2♥",f403,"5 krt. ♥ en 6-10 pt.: gewoon 2♥, om te spelen."],["2♣",f405,"5+ krt. ♥ en 11-12 pt.: inviterend, dus via 2♣."],["2♦",f407,"5+ krt. ♥ en 13+ pt.: mancheforcing, dus 2♦."],["pas",f408,"6-10 pt. en maar 4 krt. ♥: je speelt 1SA."]],null],
"1♦ > 1♥ > 1SA > 2♣ > 2♦":[f409,[["2♥",f410,"6+ krt. ♥ en 11-12 pt."],["2SA",f411,"Precies 5 krt. ♥ en 11-12 pt."],["3♣",f412,"5-5 in ♥ en ♣ met 11-12 pt.: inviterend."],["3♦",f413,"5-5 in ♥ en ♦ met 11-12 pt.: inviterend."]],null],
"1♦ > 1♥ > 1SA > 2♦":[f454,[["2♥",f417,"3 krt. ♥: de 5-3 fit is gevonden."],["2SA",f418,"Geen 3 krt. ♥."]],null],
"1♦ > 1♥ > 1SA > 2♦ > 2SA":[f419,[["3♥",f420,"6+ krt. ♥: nog steeds een mogelijke fit."],["3SA",f421,"Maar 5 krt. ♥ en geen tweede vijfkaart: 3SA."],["3♣",f412,"5-5 in ♥ en ♣."],["3♦",f413,"5-5 in ♥ en ♦."]],null],
"1♦ > 1♥ > 2SA > 3♣":[f456,[["3♥",f425,"3 krt. ♥: laten zien."],["3♦",f426,"Geen 3 krt. ♥: 3♦."]],null],
"1♦ > 1♠ > 1SA":[f399,[["2♠",f430,"5 krt. ♠ en 6-10 pt.: gewoon 2♠, om te spelen."],["2♣",f431,"5+ krt. ♠ en 11-12 pt.: inviterend, dus via 2♣."],["2♦",f432,"5+ krt. ♠ en 13+ pt.: mancheforcing, dus 2♦."],["pas",f433,"6-10 pt. en maar 4 krt. ♠: je speelt 1SA."]],null],
"1♦ > 1♠ > 1SA > 2♣ > 2♦":[f434,[["2♠",f435,"6+ krt. ♠ en 11-12 pt."],["2SA",f436,"Precies 5 krt. ♠ en 11-12 pt."],["3♣",f437,"5-5 in ♠ en ♣ met 11-12 pt.: inviterend."],["3♦",f438,"5-5 in ♠ en ♦ met 11-12 pt.: inviterend."]],null],
"1♦ > 1♠ > 1SA > 2♦":[f458,[["2♠",f442,"3 krt. ♠: de 5-3 fit is gevonden."],["2SA",f443,"Geen 3 krt. ♠."]],null],
"1♦ > 1♠ > 1SA > 2♦ > 2SA":[f444,[["3♠",f445,"6+ krt. ♠: nog steeds een mogelijke fit."],["3SA",f446,"Maar 5 krt. ♠ en geen tweede vijfkaart: 3SA."],["3♣",f437,"5-5 in ♠ en ♣."],["3♦",f438,"5-5 in ♠ en ♦."]],null],
"1♦ > 1♠ > 2SA > 3♣":[f460,[["3♠",f450,"3 krt. ♠: die toon je altijd eerst, ook met 4 krt. ♥ erbij."],["3♥",f451,"Geen 3 krt. ♠, wel 4 krt. ♥."],["3♦",f452,"Geen 3 krt. ♠ en geen 4 krt. ♥: 3♦."]],null],
"2♣":[f461,[["2SA",f462,"15+ pt.: vragen naar verdeling en kracht."],["2♥",f463,"Voorkeur voor ♥, met minstens 3 kaarten."],["2♠",f464,"Voorkeur voor ♠, met minstens 3 kaarten."],["2♦",f465,"Geen voorkeur tussen ♥ en ♠: laat openaar kiezen."],["3♣",f466,"6 krt. ♣ en geen steun: om te spelen."],["3♦",f467,"6 krt. ♦ en geen steun: om te spelen."]],null],
"2♣ > 2SA":[f468,[["3♣",f469,"6-8 pt. met 5/4 hoog."],["3♦",f470,"6-8 pt. met 4/4 hoog."],["3♥",f471,"9-10 pt. met 5 krt. ♠ en 4 krt. ♥."],["3♠",f472,"9-10 pt. met 4 krt. ♠ en 5 krt. ♥."],["3SA",f473,"9-10 pt. met 4/4 hoog."]],null],
"2♦":[f474,[["2♥",f475,"Te weinig voor de manche: vraag met 2♥ welke hoge kleur het is."],["2♥",f476,"Geen steun in ♥ en geen 15+ pt.: gewoon 2♥ als vraag."],["2♠",f477,"Steun in ♥ en 12-14 pt.: heeft partner ♥, dan is de manche kansrijk. Met ♠ mag hij passen."],["2SA",f478,"15+ pt.: vragen naar kleur en kracht."]],null],
"2♦ > 2♥":[f479,[["pas",f480,"♥ is je kleur: passen."],["2♠",f481,"♠ is je kleur: corrigeren."]],null],
"2♦ > 2♠":[f479,[["pas",f481,"♠ is je kleur: passen."],["4♥",f480,f482]],null],
"2♦ > 2SA":[f479,[["3♣",f483,"6 krt. ♥ met 9-10 pt."],["3♦",f484,"6 krt. ♠ met 9-10 pt."],["3♥",f485,"6 krt. ♠ met 11 pt. Je biedt de andere kleur, zodat partner leider wordt."],["3♠",f486,"6 krt. ♥ met 11 pt. Je biedt de andere kleur, zodat partner leider wordt."]],null],
"2♥":[f487,[["2SA",f488,"15+ pt.: vragen naar kracht en verdeling."],["3♣",f489,"6+ krt. ♣ en hooguit 1 krt. ♥: om te spelen."],["3♦",f490,"6+ krt. ♦ en hooguit 1 krt. ♥: om te spelen."],["2♠",f491,"6+ krt. ♠ en hooguit 1 krt. ♥: om te spelen."],["pas",f492,"Hooguit 2 krt. ♥ en geen 15 pt.: geen geschikte verhoging, dus passen."]],null],
"2♥ > 2SA":[f493,[["3♣",f494,"5 krt. ♥, 6-8 pt. en geen 3 krt. ♠."],["3♦",f495,"5 krt. ♥, 6-8 pt. en 3 krt. ♠."],["3♥",f103,"6 krt. ♥ en 6-8 pt."],["3♠",f496,"5 krt. ♥, 9-11 pt. en 3 krt. ♠."],["3SA",f497,"5 krt. ♥, 9-11 pt. en geen 3 krt. ♠."]],null],
"2♠":[f498,[["2SA",f488,"15+ pt.: vragen naar kracht en verdeling."],["3♣",f499,"6+ krt. ♣ en hooguit 1 krt. ♠: om te spelen."],["3♦",f500,"6+ krt. ♦ en hooguit 1 krt. ♠: om te spelen."],["3♥",f501,"6+ krt. ♥ en hooguit 1 krt. ♠: om te spelen."],["pas",f502,"Hooguit 2 krt. ♠ en geen 15 pt.: geen geschikte verhoging, dus passen."]],null],
"2♠ > 2SA":[f503,[["3♣",f504,"5 krt. ♠, 6-8 pt. en geen 3 krt. ♥."],["3♦",f505,"5 krt. ♠, 6-8 pt. en 3 krt. ♥."],["3♠",f119,"6 krt. ♠ en 6-8 pt."],["3♥",f506,"5 krt. ♠, 9-11 pt. en 3 krt. ♥."],["3SA",f507,"5 krt. ♠, 9-11 pt. en geen 3 krt. ♥."]],null],
"1SA > 3♦":[f42,[["3♥",f399,"Verplicht: je biedt de volgende kleur."]],null],
"1SA > 3♦ > 3♥":[f512,[["3SA",f509,"5 krt. ♥ en 4 krt. ♠ met 10+ pt.: 3SA maakt je verdeling bekend."],["4♣",f510,"5 krt. ♥ en 5 krt. ♣: die tweede kleur bied je nu."],["4♦",f511,"5 krt. ♥ en 5 krt. ♦: die tweede kleur bied je nu."]],null],
"1SA > 3♥":[f42,[["3♠",f399,"Verplicht: je biedt de volgende kleur."]],null],
"1SA > 3♥ > 3♠":[f515,[["3SA",f514,"5 krt. ♠ en 4 krt. ♥ met 10+ pt.: 3SA maakt je verdeling bekend."],["4♣",f510,"5 krt. ♠ en 5 krt. ♣: die tweede kleur bied je nu."],["4♦",f511,"5 krt. ♠ en 5 krt. ♦: die tweede kleur bied je nu."],["4♥",f136,"5-5 in ♥ en ♠: na 3♥ en 3♠ bied je 4♥."]],null],
"1SA > 4SA":[f42,[["pas",f85,"14-15 pt. is een minimum: passen."],["6SA",f488,"16-17 pt. is een maximum: 6SA."]],null],
"1♥ > 1♠":[f516,[["2♠",f518,f519],["2♥",f521,"6 krt. ♥, geen steun in ♠ en 11-14 pt.: 2♥."],["3♥",f522,"6 krt. ♥, geen steun in ♠ en 15-17 pt.: 3♥. Partner mag passen."],["2♣",f524,f526],["2♦",f527,f528],["1SA",f529,"12-13 pt., vlak, hooguit 2 krt. ♠ en geen tweede kleur: 1SA."],["3♠",f531,"4 krt. ♠ en 15-17 pt.: steunen met een sprong."],["4♠",f533,"4 krt. ♠ en 18-19 pt.: direct de manche."],["3♣",f535,"5+ krt. ♥ en 4+ krt. ♣ met 18-19 pt.: je tweede kleur met een sprong, mancheforcing."],["3♦",f536,"5+ krt. ♥ en 4+ krt. ♦ met 18-19 pt.: je tweede kleur met een sprong, mancheforcing."],["2♠",f537,f538],["3♠",f539,f540],["4♠",f541,f542],["3♥",f543,"6 krt. ♥ en 15-17 pt.: 3♥. Met 3 krt. ♠ steun je later."],["3♣",f544,"5 krt. ♥ en 4+ krt. ♣ met 18-19 pt.: eerst je tweede kleur met een sprong. ♠ steun je later."],["3♦",f545,"5 krt. ♥ en 4+ krt. ♦ met 18-19 pt.: eerst je tweede kleur met een sprong. ♠ steun je later."]],null],
"1♣ > 1♥":[f550,[["2♥",f553,"4 krt. steun in ♥ en 12-14 pt."],["3♥",f555,"4 krt. steun in ♥ en 15-17 pt."],["4♥",f557,"4 krt. steun in ♥ en 18-19 pt."],["1SA",f559,"Evenwichtig met 12-13 pt. en geen passend ander bod: 1SA."],["2SA",f560,"Evenwichtig met 18-19 pt.: 2SA."],["2♣",f562,"6 krt. ♣ en 11-14 pt."],["3♣",f563,"6 krt. ♣ en 15-17 pt."],["3SA",f564,"6 krt. ♣ en 18-19 pt."],["1♠",f565,"4 krt. ♠ en geen 4 krt. ♥: 1♠."],["2♠",f566,"4 krt. ♠ en 18-19 pt.: sprong naar 2♠."],["2♦",f567,"Langere ♣ dan ♦ en 16-19 pt.: reverse."],["2♥",f569,"3 krt. ♥ met een singleton of renonce en 12-14 pt.: ook dan steun je."],["2♥",f570,f571],["3♥",f572,f573],["4♥",f574,f575]],null],
"1♣ > 1♠":[f550,[["2♠",f578,"4 krt. steun in ♠ en 12-14 pt."],["3♠",f580,"4 krt. steun in ♠ en 15-17 pt."],["4♠",f582,"4 krt. steun in ♠ en 18-19 pt."],["1SA",f584,"Evenwichtig met 12-13 pt. en geen passend ander bod: 1SA."],["2SA",f585,"Evenwichtig met 18-19 pt.: 2SA."],["2♣",f587,"6 krt. ♣ en 11-14 pt."],["3♣",f588,"6 krt. ♣ en 15-17 pt."],["3SA",f589,"6 krt. ♣ en 18-19 pt."],["2♦",f590,"Langere ♣ dan ♦ en 16-19 pt.: reverse."],["2♥",f591,"5 krt. ♣, 4 krt. ♥ en 16-19 pt.: reverse."],["2♠",f593,"3 krt. ♠ met een singleton of renonce en 12-14 pt.: ook dan steun je."],["2♠",f594,f538],["3♠",f595,f540],["4♠",f596,f542]],null],
"1♦ > 1♥":[f598,[["2♥",f600,"4 krt. steun in ♥ en 12-14 pt."],["3♥",f555,"4 krt. steun in ♥ en 15-17 pt."],["4♥",f557,"4 krt. steun in ♥ en 18-19 pt."],["1SA",f559,"Evenwichtig met 12-13 pt. en geen passend ander bod: 1SA."],["2SA",f560,"Evenwichtig met 18-19 pt.: 2SA."],["2♦",f602,"6 krt. ♦ en 11-14 pt."],["3♦",f603,"6 krt. ♦ en 15-17 pt."],["3SA",f604,"6 krt. ♦ en 18-19 pt."],["1♠",f565,"4 krt. ♠ en geen 4 krt. ♥: 1♠."],["2♠",f566,"4 krt. ♠ en 18-19 pt.: sprong naar 2♠."],["2♣",f608,"5 krt. ♦ en 4 krt. ♣: je tweede kleur."],["2♥",f609,"3 krt. ♥ met een singleton of renonce en 12-14 pt.: ook dan steun je."],["2♥",f610,f571],["3♥",f572,f573],["4♥",f574,f575]],null],
"1♦ > 1♠":[f598,[["2♠",f578,"4 krt. steun in ♠ en 12-14 pt."],["3♠",f580,"4 krt. steun in ♠ en 15-17 pt."],["4♠",f582,"4 krt. steun in ♠ en 18-19 pt."],["1SA",f584,"Evenwichtig met 12-13 pt. en geen passend ander bod: 1SA."],["2SA",f585,"Evenwichtig met 18-19 pt.: 2SA."],["2♦",f612,"6 krt. ♦ en 11-14 pt."],["3♦",f613,"6 krt. ♦ en 15-17 pt."],["3SA",f614,"6 krt. ♦ en 18-19 pt."],["2♣",f615,"5 krt. ♦ en 4 krt. ♣: je tweede kleur."],["2♥",f616,"5 krt. ♦, 4 krt. ♥ en 16-19 pt.: reverse."],["2♠",f593,"3 krt. ♠ met een singleton of renonce en 12-14 pt.: ook dan steun je."],["2♠",f594,f538],["3♠",f595,f540],["4♠",f596,f542]],null],
"1♣ > 1♦":[f620,[["1♥",f621,"4 krt. ♥, minstens 5 krt. ♣ en 16-19 pt.: forcing."],["1♠",f622,"4 krt. ♠, minstens 5 krt. ♣ en 16-19 pt.: forcing."],["1SA",f623,f624],["2♣",f625,"5 krt. ♣ met een singleton of renonce en 11-15 pt.: 2♣."],["3♣",f628,"6 krt. ♣ en 15-17 pt.: 3♣."],["3SA",f630,"6 krt. ♣ en 18-19 pt.: 3SA."],["2♣",f631,"6 krt. ♣ en 11-14 pt.: 2♣. Met 15 pt. en een 6 krt. bied je 3♣."],["2SA",f632,"Evenwichtig met 18-19 pt.: 2SA, mancheforcing."]],null],
"1♦ > 2♣":[f634,[["2♦",f635,"6 krt. ♦ en 11-14 pt.: 2♦."],["2♥",f636,"4 krt. ♥, langere ♦ en 16-19 pt.: reverse, rondeforcing."],["2♠",f637,"4 krt. ♠, langere ♦ en 16-19 pt.: reverse, rondeforcing."],["2SA",f638,"Evenwichtig met 12-13 pt.: 2SA. Partner mag passen."],["3♦",f639,"6 krt. ♦ en 15-17 pt.: 3♦, mancheforcing."],["3SA",f640,"6 krt. ♦ en 18-19 pt.: 3SA."],["2♠",f641,"6 krt. ♦, een sterke 3 krt. ♠ en minstens 15 pt.: 2♠, rondeforcing. Heeft partner dekking in ♥, dan kan het nog 3SA worden."],["3♣",f642,"4 krt. ♣ en 12-14 pt.: 3♣, steun met een minimum."]],null],
"2♣ > 2♦":[f468,[["2♥",f643,f644],["2♠",f645,"♠ is je langste hoge kleur."]],null],
"1♣ > 1♥ > 2♥":[f650,[["pas",f651,f652],["3♥",f653,f654],["4♥",f655,f656]],null],
"1♣ > 1♥ > 2♥ > 3♥":[f660,[["pas",f661,f662],["4♥",f655,f663]],null],
"1♣ > 1♠ > 2♠":[f665,[["pas",f651,f652],["3♠",f653,f666],["4♠",f655,f667]],null],
"1♣ > 1♠ > 2♠ > 3♠":[f671,[["pas",f661,f662],["4♠",f655,f672]],null],
"1♦ > 1♥ > 2♥":[f674,[["pas",f651,f652],["3♥",f653,f654],["4♥",f655,f656]],null],
"1♦ > 1♥ > 2♥ > 3♥":[f677,[["pas",f661,f662],["4♥",f655,f663]],null],
"1♦ > 1♠ > 2♠":[f679,[["pas",f651,f652],["3♠",f653,f666],["4♠",f655,f667]],null],
"1♦ > 1♠ > 2♠ > 3♠":[f682,[["pas",f661,f662],["4♠",f655,f672]],null],
"2SA > 3♠ > 4♣ > 4SA":[f142,[["5♣",f684,f685],["5♦",f686,f685],["5♥",f687,f685],["5♠",f688,f685]],null],
"1♥ > 1SA":[f689,[["pas",f690,"Evenwichtig met 12-13 pt.: passen. Partner heeft hooguit 10 pt."],["2♣",f692,"5 krt. ♥ en 4 krt. ♣ met 12-17 pt.: je tweede kleur."],["2♦",f693,"5 krt. ♥ en 4 krt. ♦ met 12-17 pt.: je tweede kleur."],["2♥",f695,"6 krt. ♥ en 11-14 pt.: 2♥."],["3♥",f696,"6 krt. ♥ en 15-17 pt.: 3♥."],["2SA",f632,"Evenwichtig met 18-19 pt.: 2SA."],["3♣",f697,"5 krt. ♥ en 4 krt. ♣ met 18-19 pt.: je tweede kleur met een sprong, mancheforcing."],["3♦",f698,"5 krt. ♥ en 4 krt. ♦ met 18-19 pt.: je tweede kleur met een sprong, mancheforcing."]],null],
"1♠ > 1SA":[f699,[["pas",f690,"Evenwichtig met 12-13 pt.: passen. Partner heeft hooguit 10 pt."],["2♣",f701,"5 krt. ♠ en 4 krt. ♣ met 12-17 pt.: je tweede kleur."],["2♦",f702,"5 krt. ♠ en 4 krt. ♦ met 12-17 pt.: je tweede kleur."],["2♥",f703,"5 krt. ♠ en 4 krt. ♥ met 12-17 pt.: je tweede kleur."],["2♠",f705,"6 krt. ♠ en 11-14 pt.: 2♠."],["3♠",f706,"6 krt. ♠ en 15-17 pt.: 3♠."],["2SA",f632,"Evenwichtig met 18-19 pt.: 2SA."],["3♣",f707,"5 krt. ♠ en 4 krt. ♣ met 18-19 pt.: je tweede kleur met een sprong, mancheforcing."],["3♦",f708,"5 krt. ♠ en 4 krt. ♦ met 18-19 pt.: je tweede kleur met een sprong, mancheforcing."],["3♥",f709,"5 krt. ♠ en 4 krt. ♥ met 18-19 pt.: je tweede kleur met een sprong, mancheforcing."]],null],
"1♣ > 1♥ > 1♠":[f714,[["1SA",f715,f716],["2♠",f717,f718],["3♠",f719,f720],["4♠",f721,f722],["2♥",f723,"5 krt. ♥ en 6-10 pt.: 2♥, om te spelen."],["2♣",f724,"5+ krt. ♥ en 11-12 pt.: inviterend, dus via 2♣."],["2♦",f725,"5+ krt. ♥ en 13+ pt.: mancheforcing, dus 2♦."]],null],
"1♦ > 1♥ > 1♠":[f729,[["1SA",f715,f716],["2♠",f717,f718],["3♠",f719,f720],["4♠",f721,f722],["2♥",f723,"5 krt. ♥ en 6-10 pt.: 2♥, om te spelen."],["2♣",f724,"5+ krt. ♥ en 11-12 pt.: inviterend, dus via 2♣."],["2♦",f725,"5+ krt. ♥ en 13+ pt.: mancheforcing, dus 2♦."]],null],
"1♣ > 2♥":[f730,[["pas",f732,f733],["3♥",f734,f735],["4♥",f736,f737]],null],
"1♣ > 2♥ > 3♥":[f738,[["pas",f739,"6-8 pt. is een minimum: passen."],["4♥",f740,"9-10 pt.: je neemt de uitnodiging aan."]],null],
"1♣ > 2♠":[f741,[["pas",f743,f744],["3♠",f745,f746],["4♠",f747,f748]],null],
"1♣ > 2♠ > 3♠":[f749,[["pas",f739,"6-8 pt. is een minimum: passen."],["4♠",f740,"9-10 pt.: je neemt de uitnodiging aan."]],null],
"1♦ > 2♥":[f750,[["pas",f732,f733],["3♥",f734,f735],["4♥",f736,f737]],null],
"1♦ > 2♥ > 3♥":[f751,[["pas",f739,"6-8 pt. is een minimum: passen."],["4♥",f740,"9-10 pt.: je neemt de uitnodiging aan."]],null],
"1♦ > 2♠":[f752,[["pas",f743,f744],["3♠",f745,f746],["4♠",f747,f748]],null],
"1♦ > 2♠ > 3♠":[f753,[["pas",f739,"6-8 pt. is een minimum: passen."],["4♠",f740,"9-10 pt.: je neemt de uitnodiging aan."]],null],
"1♥ > 1SA > 2♣":[f754,[["pas",f755,"4 krt. ♣ en een minimum: passen."],["2♥",f756,"6-8 pt., 2 krt. ♥ en geen 4 krt. ♣: terug naar de lange kleur van partner."],["2SA",f757,"9-10 pt. en geen 4 krt. ♣: 2SA nodigt uit voor 3SA."],["3♣",f758,"9-10 pt. en 4 krt. ♣: je nodigt uit met 3♣."]],null],
"1♥ > 1SA > 2♦":[f754,[["pas",f759,"4 krt. ♦ en een minimum: passen."],["2♥",f760,"6-8 pt., 2 krt. ♥ en geen 4 krt. ♦: terug naar de lange kleur van partner."],["2SA",f761,"9-10 pt. en geen 4 krt. ♦: 2SA nodigt uit voor 3SA."],["3♦",f762,"9-10 pt. en 4 krt. ♦: je nodigt uit met 3♦."]],null],
"1♠ > 1SA > 2♣":[f763,[["pas",f755,"4 krt. ♣ en een minimum: passen."],["2♠",f764,"6-8 pt., 2 krt. ♠ en geen 4 krt. ♣: terug naar de lange kleur van partner."],["2SA",f757,"9-10 pt. en geen 4 krt. ♣: 2SA nodigt uit voor 3SA."],["3♣",f758,"9-10 pt. en 4 krt. ♣: je nodigt uit met 3♣."]],null],
"1♠ > 1SA > 2♦":[f763,[["pas",f759,"4 krt. ♦ en een minimum: passen."],["2♠",f765,"6-8 pt., 2 krt. ♠ en geen 4 krt. ♦: terug naar de lange kleur van partner."],["2SA",f761,"9-10 pt. en geen 4 krt. ♦: 2SA nodigt uit voor 3SA."],["3♦",f762,"9-10 pt. en 4 krt. ♦: je nodigt uit met 3♦."]],null],
"1♠ > 1SA > 2♥":[f763,[["pas",f766,"4 krt. ♥ en een minimum: passen."],["2♠",f767,"6-8 pt., 2 krt. ♠ en geen 4 krt. ♥: terug naar de lange kleur van partner."],["2SA",f768,"9-10 pt. en geen 4 krt. ♥: 2SA nodigt uit voor 3SA."],["3♥",f769,"9-10 pt. en 4 krt. ♥: je nodigt uit met 3♥."]],null],
"1♣ > 1SA > 2SA":[f770,[["pas",f771,"6 pt. tegenover 18-19 is hooguit 25: passen."],["3SA",f772,f773]],null],
"1♦ > 1SA > 2SA":[f774,[["pas",f771,"6 pt. tegenover 18-19 is hooguit 25: passen."],["3SA",f772,f773]],null],
"1♥ > 1SA > 2SA":[f775,[["pas",f771,"6 pt. tegenover 18-19 is hooguit 25: passen."],["3SA",f772,f773]],null],
"1♠ > 1SA > 2SA":[f776,[["pas",f771,"6 pt. tegenover 18-19 is hooguit 25: passen."],["3SA",f772,f773]],null],
"1♣ > 1SA":[f777,[["pas",f690,"Evenwichtig met 12-13 pt.: passen. Partner heeft hooguit 10 pt."],["2♣",f780,"6 krt. ♣ en 11-14 pt.: 2♣."],["3♣",f781,"6 krt. ♣ en 15-17 pt.: 3♣."],["2SA",f632,"Evenwichtig met 18-19 pt.: 2SA."],["2♦",f782,"5+ krt. ♣, 4 krt. ♦ en 16-19 pt.: reverse. Partner moet nog een keer bieden."],["2♥",f783,"5+ krt. ♣, 4 krt. ♥ en 16-19 pt.: reverse. Partner moet nog een keer bieden."],["2♠",f784,"5+ krt. ♣, 4 krt. ♠ en 16-19 pt.: reverse. Partner moet nog een keer bieden."]],null],
"1♣ > 2SA":[f785,[["pas",f786,"12 pt. tegenover 11-12: passen."],["3SA",f787,"Vanaf 13 pt. bied je 3SA."]],null],
"1♣ > 1♥ > 2♣":[f788,[["pas",f789,"6-10 pt.: passen. Voor je eigen kleur heb je een 6 krt. nodig."],["2SA",f790,"11-12 pt.: 2SA nodigt uit voor 3SA."],["3SA",f791,"Vanaf 13 pt. bied je zelf 3SA."]],null],
"1♣ > 1♥ > 2♣ > 2SA":[f792,[["pas",f786,"11-12 pt. is een minimum: passen."],["3SA",f787,"13-14 pt.: je neemt de uitnodiging aan."]],null],
"1♣ > 1♠ > 2♣":[f793,[["pas",f794,"6-10 pt.: passen. Voor je eigen kleur heb je een 6 krt. nodig."],["2SA",f790,"11-12 pt.: 2SA nodigt uit voor 3SA."],["3SA",f791,"Vanaf 13 pt. bied je zelf 3SA."]],null],
"1♣ > 1♠ > 2♣ > 2SA":[f795,[["pas",f786,"11-12 pt. is een minimum: passen."],["3SA",f787,"13-14 pt.: je neemt de uitnodiging aan."]],null],
"1♣ > 1♥ > 1♠ > 1SA":[f797,[["pas",f799,f800],["2SA",f802,"16-17 pt.: 2SA nodigt uit voor 3SA."],["2♣",f803,"6 krt. ♣ en 11-14 pt.: 2♣."],["3♣",f804,"6 krt. ♣ en 15-17 pt.: 3♣ nodigt uit."]],null],
"1♣ > 1♥ > 1♠ > 1SA > 2SA":[f805,[["pas",f739,"6-8 pt.: passen."],["3SA",f740,"9-10 pt.: je neemt de uitnodiging aan."]],null],
"1♦ > 1SA":[f806,[["pas",f690,"Evenwichtig met 12-13 pt.: passen. Partner heeft hooguit 10 pt."],["2♦",f809,"6 krt. ♦ en 11-14 pt.: 2♦."],["3♦",f810,"6 krt. ♦ en 15-17 pt.: 3♦."],["2SA",f632,"Evenwichtig met 18-19 pt.: 2SA."],["2♥",f811,"5+ krt. ♦, 4 krt. ♥ en 16-19 pt.: reverse. Partner moet nog een keer bieden."],["2♠",f812,"5+ krt. ♦, 4 krt. ♠ en 16-19 pt.: reverse. Partner moet nog een keer bieden."]],null],
"1♦ > 2SA":[f813,[["pas",f786,"12 pt. tegenover 11-12: passen."],["3SA",f787,"Vanaf 13 pt. bied je 3SA."]],null],
"1♦ > 1♥ > 2♦":[f814,[["pas",f789,"6-10 pt.: passen. Voor je eigen kleur heb je een 6 krt. nodig."],["2SA",f790,"11-12 pt.: 2SA nodigt uit voor 3SA."],["3SA",f791,"Vanaf 13 pt. bied je zelf 3SA."]],null],
"1♦ > 1♥ > 2♦ > 2SA":[f815,[["pas",f786,"11-12 pt. is een minimum: passen."],["3SA",f787,"13-14 pt.: je neemt de uitnodiging aan."]],null],
"1♦ > 1♠ > 2♦":[f816,[["pas",f794,"6-10 pt.: passen. Voor je eigen kleur heb je een 6 krt. nodig."],["2SA",f790,"11-12 pt.: 2SA nodigt uit voor 3SA."],["3SA",f791,"Vanaf 13 pt. bied je zelf 3SA."]],null],
"1♦ > 1♠ > 2♦ > 2SA":[f817,[["pas",f786,"11-12 pt. is een minimum: passen."],["3SA",f787,"13-14 pt.: je neemt de uitnodiging aan."]],null],
"1♦ > 1♥ > 1♠ > 1SA":[f819,[["pas",f821,f800],["2SA",f822,"16-17 pt.: 2SA nodigt uit voor 3SA."],["2♦",f823,"6 krt. ♦ en 11-14 pt.: 2♦."],["3♦",f824,"6 krt. ♦ en 15-17 pt.: 3♦ nodigt uit."]],null],
"1♦ > 1♥ > 1♠ > 1SA > 2SA":[f825,[["pas",f739,"6-8 pt.: passen."],["3SA",f740,"9-10 pt.: je neemt de uitnodiging aan."]],null],
"2SA > 5SA":[f142,[["pas",f826,"Alleen met 22 pt. ga je naar 6SA: passen."],["6SA",f827,"22 pt. is een maximum: 6SA. Samen heb je minstens 32 pt."]],null],
"1♣ > 1♥ > 3♥":[f828,[["pas",f829,f830],["4♥",f831,f832]],null],
"1♣ > 1♠ > 3♠":[f833,[["pas",f834,f835],["4♠",f836,f837]],null],
"1♦ > 1♥ > 3♥":[f838,[["pas",f829,f830],["4♥",f831,f832]],null],
"1♦ > 1♠ > 3♠":[f839,[["pas",f834,f835],["4♠",f836,f837]],null],
"1♥ > 1♠ > 3♠":[f840,[["pas",f834,f835],["4♠",f836,f837]],null],
"1♣ > 1♥ > 2SA > 5SA":[f841,[["pas",f842,"18 pt. is een minimum: passen."],["6SA",f843,"19 pt. is een maximum: 6SA."]],null],
"1♣ > 1♠ > 2SA > 5SA":[f844,[["pas",f842,"18 pt. is een minimum: passen."],["6SA",f843,"19 pt. is een maximum: 6SA."]],null],
"1♦ > 1♥ > 2SA > 5SA":[f845,[["pas",f842,"18 pt. is een minimum: passen."],["6SA",f843,"19 pt. is een maximum: 6SA."]],null],
"1♦ > 1♠ > 2SA > 5SA":[f846,[["pas",f842,"18 pt. is een minimum: passen."],["6SA",f843,"19 pt. is een maximum: 6SA."]],null],
"1♣ > 1♥ > 1SA > 2♣":[f399,[["2♦",f399,"Verplicht antwoord op 2♣."]],null],
"1♣ > 1♥ > 1SA > 2♦ > 2SA > 3SA":[f399,[["pas",f399,"Partner heeft maar 5 krt. ♥ en jij geen 3 krt. steun: 3SA is de manche."]],null],
"1♣ > 1♠ > 1SA > 2♣":[f399,[["2♦",f399,"Verplicht antwoord op 2♣."]],null],
"1♣ > 1♠ > 1SA > 2♦ > 2SA > 3SA":[f399,[["pas",f399,"Partner heeft maar 5 krt. ♠ en jij geen 3 krt. steun: 3SA is de manche."]],null],
"1♦ > 1♥ > 1SA > 2♣":[f399,[["2♦",f399,"Verplicht antwoord op 2♣."]],null],
"1♦ > 1♥ > 1SA > 2♦ > 2SA > 3SA":[f399,[["pas",f399,"Partner heeft maar 5 krt. ♥ en jij geen 3 krt. steun: 3SA is de manche."]],null],
"1♦ > 1♠ > 1SA > 2♣":[f399,[["2♦",f399,"Verplicht antwoord op 2♣."]],null],
"1♦ > 1♠ > 1SA > 2♦ > 2SA > 3SA":[f399,[["pas",f399,"Partner heeft maar 5 krt. ♠ en jij geen 3 krt. steun: 3SA is de manche."]],null],
"1♣ > 1♥ > 1♠ > 2♣":[f399,[["2♦",f399,"Verplicht antwoord op 2♣."]],null],
"1♣ > 1♥ > 1♠ > 2♦":[f399,[["2♥",f425,"3 krt. ♥: de 5-3 fit is gevonden."],["2SA",f426,"Geen 3 krt. ♥."]],null],
"1♣ > 1♥ > 1♠ > 2♦ > 2SA":[f419,[["3♥",f420,"6+ krt. ♥: nog steeds een mogelijke fit."],["3SA",f421,"Maar 5 krt. ♥ en geen tweede vijfkaart: 3SA."],["3♣",f412,"5-5 in ♥ en ♣."],["3♦",f413,"5-5 in ♥ en ♦."]],null],
"1♣ > 1♥ > 1♠ > 2♣ > 2♦":[f409,[["2♥",f410,"6+ krt. ♥ en 11-12 pt."],["2SA",f411,"Precies 5 krt. ♥ en 11-12 pt."],["3♣",f412,"5-5 in ♥ en ♣ met 11-12 pt.: inviterend."],["3♦",f413,"5-5 in ♥ en ♦ met 11-12 pt.: inviterend."]],null],
"1♣ > 1♥ > 1♠ > 2♦ > 2SA > 3SA":[f399,[["pas",f399,"Partner heeft maar 5 krt. ♥ en jij geen 3 krt. steun: 3SA is de manche."]],null],
"1♦ > 1♥ > 1♠ > 2♣":[f399,[["2♦",f399,"Verplicht antwoord op 2♣."]],null],
"1♦ > 1♥ > 1♠ > 2♦":[f399,[["2♥",f425,"3 krt. ♥: de 5-3 fit is gevonden."],["2SA",f426,"Geen 3 krt. ♥."]],null],
"1♦ > 1♥ > 1♠ > 2♦ > 2SA":[f419,[["3♥",f420,"6+ krt. ♥: nog steeds een mogelijke fit."],["3SA",f421,"Maar 5 krt. ♥ en geen tweede vijfkaart: 3SA."],["3♣",f412,"5-5 in ♥ en ♣."],["3♦",f413,"5-5 in ♥ en ♦."]],null],
"1♦ > 1♥ > 1♠ > 2♣ > 2♦":[f409,[["2♥",f410,"6+ krt. ♥ en 11-12 pt."],["2SA",f411,"Precies 5 krt. ♥ en 11-12 pt."],["3♣",f412,"5-5 in ♥ en ♣ met 11-12 pt.: inviterend."],["3♦",f413,"5-5 in ♥ en ♦ met 11-12 pt.: inviterend."]],null],
"1♦ > 1♥ > 1♠ > 2♦ > 2SA > 3SA":[f399,[["pas",f399,"Partner heeft maar 5 krt. ♥ en jij geen 3 krt. steun: 3SA is de manche."]],null],
"1♥ > 2♥ > 2♠ > 3♥":[f399,[["pas",f399,"Partner neemt je uitnodiging niet aan: passen."]],null],
"1♥ > 2♥ > 2SA > 3♥":[f399,[["pas",f399,"Partner neemt je uitnodiging niet aan: passen."]],null],
"1♥ > 2♥ > 3♣ > 3♥":[f399,[["pas",f399,"Partner neemt je uitnodiging niet aan: passen."]],null],
"1♥ > 2♥ > 3♦ > 3♥":[f399,[["pas",f399,"Partner neemt je uitnodiging niet aan: passen."]],null],
"1SA > 2♣ > 3♣":[f847,[["3SA",f418,"Geen 3 krt. ♥: 3SA."],["4♥",f848,"3+ krt. ♥ mee: de manche in ♥."]],null],
"1SA > 2♣ > 3♥":[f847,[["3SA",f418,"Geen 3 krt. ♥: 3SA."],["4♥",f848,"3+ krt. ♥ mee: de manche in ♥."]],null],
"1♠ > 2♠ > 2SA > 3♠":[f399,[["pas",f399,"Partner neemt je uitnodiging niet aan: passen."]],null],
"1♠ > 2♠ > 3♣ > 3♠":[f399,[["pas",f399,"Partner neemt je uitnodiging niet aan: passen."]],null],
"1♠ > 2♠ > 3♦ > 3♠":[f399,[["pas",f399,"Partner neemt je uitnodiging niet aan: passen."]],null],
"1♠ > 2♠ > 3♥ > 3♠":[f399,[["pas",f399,"Partner neemt je uitnodiging niet aan: passen."]],null],
"1SA > 2♣ > 3♦":[f847,[["3SA",f443,"Geen 3 krt. ♠: 3SA."],["4♠",f849,"3+ krt. ♠ mee: de manche in ♠."]],null],
"1SA > 2♣ > 3♠":[f847,[["3SA",f443,"Geen 3 krt. ♠: 3SA."],["4♠",f849,"3+ krt. ♠ mee: de manche in ♠."]],null],
"1SA > 2♣ > 2♥ > 2♠ > 2SA":[f399,[["pas",f399,"Partner heeft een minimum en geen fit in ♠: 2SA is hoog genoeg."]],null],
"1SA > 2♠ > 3♣":[f399,[["pas",f399,"Zwak met ♣: je bent waar je wilt zijn."]],null],
"1SA > 2SA > 3♦":[f399,[["pas",f399,"Zwak met ♦: je bent waar je wilt zijn."]],null],
"1SA > 3♣ > 3SA":[f399,[["pas",f399,"Partner heeft geen 4 of 5 krt. hoog: 3SA is de manche."]],null],
"1SA > 3♣ > 3♦ > 3♥":[f399,[["4♠",f576,"Partner toont met 3♥ juist 4 krt. ♠, en die heb jij ook: 4♠."],["3SA",f850,"Partner toont met 3♥ juist 4 krt. ♠, en die heb jij niet: 3SA."]],null],
"1SA > 3♣ > 3♦ > 3♥ > 4♠":[f399,[["pas",f399,"De fit is gevonden en de manche bereikt: passen."]],null],
"1SA > 3♣ > 3♦ > 3♥ > 3SA":[f399,[["pas",f399,"Geen fit in een hoge kleur, dus 3SA is de manche."]],null],
"1SA > 3♣ > 3♦ > 3♠":[f399,[["4♥",f551,"Partner toont met 3♠ juist 4 krt. ♥, en die heb jij ook: 4♥."],["3SA",f851,"Partner toont met 3♠ juist 4 krt. ♥, en die heb jij niet: 3SA."]],null],
"1SA > 3♣ > 3♦ > 3♠ > 4♥":[f399,[["pas",f399,"De fit is gevonden en de manche bereikt: passen."]],null],
"1SA > 3♣ > 3♦ > 3♠ > 3SA":[f399,[["pas",f399,"Geen fit in een hoge kleur, dus 3SA is de manche."]],null],
"1SA > 3♣ > 3♦ > 4♦":[f399,[["4♥",f551,"Partner heeft allebei de hoge kleuren en jij 4 krt. ♥: 4♥."],["4♠",f576,"Partner heeft allebei de hoge kleuren en jij 4 krt. ♠: 4♠."]],null],
"1SA > 3♣ > 3♦ > 4♦ > 4♥":[f399,[["pas",f399,"De fit is gevonden en de manche bereikt: passen."]],null],
"1SA > 3♣ > 3♦ > 4♦ > 4♠":[f399,[["pas",f399,"De fit is gevonden en de manche bereikt: passen."]],null],
"2SA > 3♣ > 3SA":[f399,[["pas",f399,"Partner heeft geen 4 of 5 krt. hoog: 3SA is de manche."]],null],
"2SA > 3♣ > 3♦ > 3♥":[f399,[["4♠",f576,"Partner toont met 3♥ juist 4 krt. ♠, en die heb jij ook: 4♠."],["3SA",f850,"Partner toont met 3♥ juist 4 krt. ♠, en die heb jij niet: 3SA."]],null],
"2SA > 3♣ > 3♦ > 3♥ > 4♠":[f399,[["pas",f399,"De fit is gevonden en de manche bereikt: passen."]],null],
"2SA > 3♣ > 3♦ > 3♥ > 3SA":[f399,[["pas",f399,"Geen fit in een hoge kleur, dus 3SA is de manche."]],null],
"2SA > 3♣ > 3♦ > 3♠":[f399,[["4♥",f551,"Partner toont met 3♠ juist 4 krt. ♥, en die heb jij ook: 4♥."],["3SA",f851,"Partner toont met 3♠ juist 4 krt. ♥, en die heb jij niet: 3SA."]],null],
"2SA > 3♣ > 3♦ > 3♠ > 4♥":[f399,[["pas",f399,"De fit is gevonden en de manche bereikt: passen."]],null],
"2SA > 3♣ > 3♦ > 3♠ > 3SA":[f399,[["pas",f399,"Geen fit in een hoge kleur, dus 3SA is de manche."]],null],
"2SA > 3♣ > 3♦ > 4♦":[f399,[["4♥",f551,"Partner heeft allebei de hoge kleuren en jij 4 krt. ♥: 4♥."],["4♠",f576,"Partner heeft allebei de hoge kleuren en jij 4 krt. ♠: 4♠."]],null],
"2SA > 3♣ > 3♦ > 4♦ > 4♥":[f399,[["pas",f399,"De fit is gevonden en de manche bereikt: passen."]],null],
"2SA > 3♣ > 3♦ > 4♦ > 4♠":[f399,[["pas",f399,"De fit is gevonden en de manche bereikt: passen."]],null],
"2SA > 3♥":[f142,[["4♠",f852,"4 krt. ♠ en 22 pt.: sprong."],["3♠",f853,"Gewoon de transfer aannemen."]],null],
"2SA > 3♠":[f399,[["4♣",f399,"Verplicht: met zijn volgende bod vertelt partner welke hand hij heeft."]],null],
"2♣ > 2♥":[f399,[["pas",f468,"Partner heeft voorkeur voor ♥ en jij bent zwak: passen."]],null],
"2♣ > 2♠":[f399,[["pas",f468,"Partner heeft voorkeur voor ♠ en jij bent zwak: passen."]],null],
"2♣ > 2♦ > 2♥":[f399,[["pas",f854,"Partner is zwak en jij hebt niet genoeg voor de manche: passen."]],null],
"2♣ > 2♦ > 2♠":[f399,[["pas",f854,"Partner is zwak en jij hebt niet genoeg voor de manche: passen."]],null],
"2♦ > 2♥ > 2♠":[f399,[["pas",f854,"Partner is zwak met 6 krt. ♠ en jij hebt niet genoeg voor de manche: passen."]],null],
"1♣ > 3SA":[f399,[["pas",f399,"Partners bod is een eindbod: passen."]],null],
"1♦ > 3SA":[f399,[["pas",f399,"Partners bod is een eindbod: passen."]],null],
"1♣ > 2♣ > 3♣":[f399,[["pas",f399,"Partners bod is een eindbod: passen."]],null],
"1♦ > 2♦ > 3♦":[f399,[["pas",f399,"Partners bod is een eindbod: passen."]],null],
"1♣ > 1♥ > 3SA":[f399,[["pas",f399,"Partners bod is een eindbod: passen."]],null],
"1♣ > 1♥ > 1SA > 2♥":[f399,[["pas",f399,"Partners bod is een eindbod: passen."]],null],
"1♣ > 1♥ > 1♠ > 2♥":[f399,[["pas",f399,"Partners bod is een eindbod: passen."]],null],
"1♣ > 1♠ > 3SA":[f399,[["pas",f399,"Partners bod is een eindbod: passen."]],null],
"1♣ > 1♠ > 1SA > 2♠":[f399,[["pas",f399,"Partners bod is een eindbod: passen."]],null],
"1♦ > 1♥ > 3SA":[f399,[["pas",f399,"Partners bod is een eindbod: passen."]],null],
"1♦ > 1♥ > 1SA > 2♥":[f399,[["pas",f399,"Partners bod is een eindbod: passen."]],null],
"1♦ > 1♥ > 1♠ > 2♥":[f399,[["pas",f399,"Partners bod is een eindbod: passen."]],null],
"1♦ > 1♠ > 3SA":[f399,[["pas",f399,"Partners bod is een eindbod: passen."]],null],
"1♦ > 1♠ > 1SA > 2♠":[f399,[["pas",f399,"Partners bod is een eindbod: passen."]],null],
"1♥ > 3SA":[f399,[["pas",f399,"Partners bod is een eindbod: passen."]],null],
"1♥ > 4♥":[f399,[["pas",f399,"Partners bod is een eindbod: passen."]],null],
"1♥ > 2♥ > 3♥":[f399,[["pas",f399,"Partners bod is een eindbod: passen."]],null],
"1♥ > 2♥ > 2SA > 4♥":[f399,[["pas",f399,"Partners bod is een eindbod: passen."]],null],
"1♥ > 2♥ > 2♠ > 4♥":[f399,[["pas",f399,"Partners bod is een eindbod: passen."]],null],
"1♥ > 2♥ > 3♣ > 4♥":[f399,[["pas",f399,"Partners bod is een eindbod: passen."]],null],
"1♥ > 2♥ > 3♦ > 4♥":[f399,[["pas",f399,"Partners bod is een eindbod: passen."]],null],
"1♠ > 3SA":[f399,[["pas",f399,"Partners bod is een eindbod: passen."]],null],
"1♠ > 4♠":[f399,[["pas",f399,"Partners bod is een eindbod: passen."]],null],
"1♠ > 2♠ > 3♠":[f399,[["pas",f399,"Partners bod is een eindbod: passen."]],null],
"1♠ > 2♠ > 2SA > 4♠":[f399,[["pas",f399,"Partners bod is een eindbod: passen."]],null],
"1♠ > 2♠ > 3♣ > 4♠":[f399,[["pas",f399,"Partners bod is een eindbod: passen."]],null],
"1♠ > 2♠ > 3♦ > 4♠":[f399,[["pas",f399,"Partners bod is een eindbod: passen."]],null],
"1♠ > 2♠ > 3♥ > 4♠":[f399,[["pas",f399,"Partners bod is een eindbod: passen."]],null],
"1♠ > 2♥ > 3SA":[f399,[["pas",f399,"Partners bod is een eindbod: passen."]],null],
"1SA > 3SA":[f399,[["pas",f399,"Partners bod is een eindbod: passen."]],null],
"1SA > 2♠ > 2SA > 3♣":[f399,[["pas",f399,"Partners bod is een eindbod: passen."]],null],
"1SA > 2♠ > 2SA > 3SA":[f399,[["pas",f399,"Partners bod is een eindbod: passen."]],null],
"1SA > 2SA > 3♣ > 3♦":[f399,[["pas",f399,"Partners bod is een eindbod: passen."]],null],
"1SA > 2SA > 3♣ > 3SA":[f399,[["pas",f399,"Partners bod is een eindbod: passen."]],null],
"1SA > 2♦ > 2♥ > 4♥":[f399,[["pas",f399,"Partners bod is een eindbod: passen."]],null],
"1SA > 2♥ > 2♠ > 4♠":[f399,[["pas",f399,"Partners bod is een eindbod: passen."]],null],
"2SA > 3SA":[f399,[["pas",f399,"Partners bod is een eindbod: passen."]],null],
"2SA > 3♠ > 4♣ > 4♦":[f399,[["pas",f399,"Partners bod is een eindbod: passen."]],null],
"2SA > 3♣ > 3♦ > 3SA":[f399,[["pas",f399,"Partners bod is een eindbod: passen."]],null],
"2♣ > 3♣":[f399,[["pas",f399,"Partners bod is een eindbod: passen."]],null],
"2♣ > 3♦":[f399,[["pas",f399,"Partners bod is een eindbod: passen."]],null],
"2♣ > 2♦ > 4♥":[f399,[["pas",f399,"Partners bod is een eindbod: passen."]],null],
"2♣ > 2♦ > 4♠":[f399,[["pas",f399,"Partners bod is een eindbod: passen."]],null],
"2♣ > 2♥ > 4♥":[f399,[["pas",f399,"Partners bod is een eindbod: passen."]],null],
"2♣ > 2♥ > 4♠":[f399,[["pas",f399,"Partners bod is een eindbod: passen."]],null],
"2♣ > 2♠ > 4♥":[f399,[["pas",f399,"Partners bod is een eindbod: passen."]],null],
"2♣ > 2♠ > 4♠":[f399,[["pas",f399,"Partners bod is een eindbod: passen."]],null],
"2♥ > 2♠":[f399,[["pas",f399,"Partners bod is een eindbod: passen."]],null],
"2♥ > 3♣":[f399,[["pas",f399,"Partners bod is een eindbod: passen."]],null],
"2♥ > 3♦":[f399,[["pas",f399,"Partners bod is een eindbod: passen."]],null],
"2♥ > 4♥":[f399,[["pas",f399,"Partners bod is een eindbod: passen."]],null],
"2♠ > 3♣":[f399,[["pas",f399,"Partners bod is een eindbod: passen."]],null],
"2♠ > 3♦":[f399,[["pas",f399,"Partners bod is een eindbod: passen."]],null],
"2♠ > 3♥":[f399,[["pas",f399,"Partners bod is een eindbod: passen."]],null],
"2♠ > 4♠":[f399,[["pas",f399,"Partners bod is een eindbod: passen."]],null],
"1♣ > 1♦ > 3SA":[f399,[["pas",f399,"Partners bod is een eindbod: passen."]],null],
"1♦ > 2♣ > 3SA":[f399,[["pas",f399,"Partners bod is een eindbod: passen."]],null],
"1SA > 2♣ > 2♦ > 2SA > 3SA":[f399,[["pas",f399,"Partners bod is een eindbod: passen."]],null],
"1SA > 2♣ > 2♥ > 2SA > 3SA":[f399,[["pas",f399,"Partners bod is een eindbod: passen."]],null],
"1SA > 2♣ > 2♠ > 2SA > 3SA":[f399,[["pas",f399,"Partners bod is een eindbod: passen."]],null],
"1SA > 2♣ > 2♥ > 2♠ > 3SA":[f399,[["pas",f399,"Partners bod is een eindbod: passen."]],null],
"1SA > 2♣ > 2♥ > 2♠ > 4♠":[f399,[["pas",f399,"Partners bod is een eindbod: passen."]],null],
"1SA > 6SA":[f399,[["pas",f399,"Partners bod is een eindbod: passen."]],null],
"1SA > 4SA > 6SA":[f399,[["pas",f399,"Partners bod is een eindbod: passen."]],null],
"1♥ > 1♠ > 4♠":[f399,[["pas",f399,"Partners bod is een eindbod: passen."]],null],
"1♣ > 1♥ > 2♥ > 4♥":[f399,[["pas",f399,"Partners bod is een eindbod: passen."]],null],
"1♣ > 1♥ > 2♥ > 3♥ > 4♥":[f399,[["pas",f399,"Partners bod is een eindbod: passen."]],null],
"1♣ > 1♠ > 2♠ > 4♠":[f399,[["pas",f399,"Partners bod is een eindbod: passen."]],null],
"1♣ > 1♠ > 2♠ > 3♠ > 4♠":[f399,[["pas",f399,"Partners bod is een eindbod: passen."]],null],
"1♦ > 1♥ > 2♥ > 4♥":[f399,[["pas",f399,"Partners bod is een eindbod: passen."]],null],
"1♦ > 1♥ > 2♥ > 3♥ > 4♥":[f399,[["pas",f399,"Partners bod is een eindbod: passen."]],null],
"1♦ > 1♠ > 2♠ > 4♠":[f399,[["pas",f399,"Partners bod is een eindbod: passen."]],null],
"1♦ > 1♠ > 2♠ > 3♠ > 4♠":[f399,[["pas",f399,"Partners bod is een eindbod: passen."]],null],
"1♥ > 2♥ > 4♥":[f399,[["pas",f399,"Partners bod is een eindbod: passen."]],null],
"1♠ > 2♠ > 4♠":[f399,[["pas",f399,"Partners bod is een eindbod: passen."]],null],
"2♦ > 2♠ > 4♥":[f399,[["pas",f399,"Partners bod is een eindbod: passen."]],null],
"1♣ > 2SA > 3SA":[f399,[["pas",f399,"Partners bod is een eindbod: passen."]],null],
"1♣ > 1SA > 2SA > 3SA":[f399,[["pas",f399,"Partners bod is een eindbod: passen."]],null],
"1♦ > 2SA > 3SA":[f399,[["pas",f399,"Partners bod is een eindbod: passen."]],null],
"1♦ > 1SA > 2SA > 3SA":[f399,[["pas",f399,"Partners bod is een eindbod: passen."]],null],
"1♥ > 1SA > 2SA > 3SA":[f399,[["pas",f399,"Partners bod is een eindbod: passen."]],null],
"1♠ > 1SA > 2SA > 3SA":[f399,[["pas",f399,"Partners bod is een eindbod: passen."]],null],
"1♣ > 1♥ > 2♣ > 2♥":[f399,[["pas",f399,"Partners bod is een eindbod: passen."]],null],
"1♣ > 1♥ > 2♣ > 3SA":[f399,[["pas",f399,"Partners bod is een eindbod: passen."]],null],
"1♣ > 1♥ > 2♣ > 2SA > 3SA":[f399,[["pas",f399,"Partners bod is een eindbod: passen."]],null],
"1♣ > 2♥ > 4♥":[f399,[["pas",f399,"Partners bod is een eindbod: passen."]],null],
"1♣ > 2♥ > 3♥ > 4♥":[f399,[["pas",f399,"Partners bod is een eindbod: passen."]],null],
"1♣ > 1♠ > 2♣ > 2♠":[f399,[["pas",f399,"Partners bod is een eindbod: passen."]],null],
"1♣ > 1♠ > 2♣ > 3SA":[f399,[["pas",f399,"Partners bod is een eindbod: passen."]],null],
"1♣ > 1♠ > 2♣ > 2SA > 3SA":[f399,[["pas",f399,"Partners bod is een eindbod: passen."]],null],
"1♣ > 2♠ > 4♠":[f399,[["pas",f399,"Partners bod is een eindbod: passen."]],null],
"1♣ > 2♠ > 3♠ > 4♠":[f399,[["pas",f399,"Partners bod is een eindbod: passen."]],null],
"1♣ > 1♥ > 1♠ > 4♠":[f399,[["pas",f399,"Partners bod is een eindbod: passen."]],null],
"1♣ > 1♥ > 1♠ > 1SA > 2SA > 3SA":[f399,[["pas",f399,"Partners bod is een eindbod: passen."]],null],
"1♦ > 1♥ > 2♦ > 2♥":[f399,[["pas",f399,"Partners bod is een eindbod: passen."]],null],
"1♦ > 1♥ > 2♦ > 3SA":[f399,[["pas",f399,"Partners bod is een eindbod: passen."]],null],
"1♦ > 1♥ > 2♦ > 2SA > 3SA":[f399,[["pas",f399,"Partners bod is een eindbod: passen."]],null],
"1♦ > 2♥ > 4♥":[f399,[["pas",f399,"Partners bod is een eindbod: passen."]],null],
"1♦ > 2♥ > 3♥ > 4♥":[f399,[["pas",f399,"Partners bod is een eindbod: passen."]],null],
"1♦ > 1♠ > 2♦ > 2♠":[f399,[["pas",f399,"Partners bod is een eindbod: passen."]],null],
"1♦ > 1♠ > 2♦ > 3SA":[f399,[["pas",f399,"Partners bod is een eindbod: passen."]],null],
"1♦ > 1♠ > 2♦ > 2SA > 3SA":[f399,[["pas",f399,"Partners bod is een eindbod: passen."]],null],
"1♦ > 2♠ > 4♠":[f399,[["pas",f399,"Partners bod is een eindbod: passen."]],null],
"1♦ > 2♠ > 3♠ > 4♠":[f399,[["pas",f399,"Partners bod is een eindbod: passen."]],null],
"1♦ > 1♥ > 1♠ > 4♠":[f399,[["pas",f399,"Partners bod is een eindbod: passen."]],null],
"1♦ > 1♥ > 1♠ > 1SA > 2SA > 3SA":[f399,[["pas",f399,"Partners bod is een eindbod: passen."]],null],
"1♣ > 1♥ > 3♥ > 4♥":[f399,[["pas",f399,"Partners bod is een eindbod: passen."]],null],
"1♣ > 1♥ > 2SA > 5SA > 6SA":[f399,[["pas",f399,"Partners bod is een eindbod: passen."]],null],
"1♣ > 1♠ > 3♠ > 4♠":[f399,[["pas",f399,"Partners bod is een eindbod: passen."]],null],
"1♣ > 1♠ > 2SA > 5SA > 6SA":[f399,[["pas",f399,"Partners bod is een eindbod: passen."]],null],
"1♦ > 1♥ > 3♥ > 4♥":[f399,[["pas",f399,"Partners bod is een eindbod: passen."]],null],
"1♦ > 1♥ > 2SA > 5SA > 6SA":[f399,[["pas",f399,"Partners bod is een eindbod: passen."]],null],
"1♦ > 1♠ > 3♠ > 4♠":[f399,[["pas",f399,"Partners bod is een eindbod: passen."]],null],
"1♦ > 1♠ > 2SA > 5SA > 6SA":[f399,[["pas",f399,"Partners bod is een eindbod: passen."]],null],
"1♥ > 1♠ > 3♠ > 4♠":[f399,[["pas",f399,"Partners bod is een eindbod: passen."]],null],
"1SA > 2♣ > 2♥ > 4♥":[f399,[["pas",f399,"Partners bod is een eindbod: passen."]],null],
"1SA > 2♣ > 2♠ > 4♠":[f399,[["pas",f399,"Partners bod is een eindbod: passen."]],null],
"1SA > 2♣ > 3♣ > 3♥":[f399,[["pas",f399,"Partners bod is een eindbod: passen."]],null],
"1SA > 2♣ > 3♣ > 3SA":[f399,[["pas",f399,"Partners bod is een eindbod: passen."]],null],
"1SA > 2♣ > 3♣ > 4♥":[f399,[["pas",f399,"Partners bod is een eindbod: passen."]],null],
"1SA > 2♣ > 3♦ > 3♠":[f399,[["pas",f399,"Partners bod is een eindbod: passen."]],null],
"1SA > 2♣ > 3♦ > 3SA":[f399,[["pas",f399,"Partners bod is een eindbod: passen."]],null],
"1SA > 2♣ > 3♦ > 4♠":[f399,[["pas",f399,"Partners bod is een eindbod: passen."]],null],
"1SA > 2♣ > 3♥ > 3SA":[f399,[["pas",f399,"Partners bod is een eindbod: passen."]],null],
"1SA > 2♣ > 3♥ > 4♥":[f399,[["pas",f399,"Partners bod is een eindbod: passen."]],null],
"1SA > 2♣ > 3♠ > 3SA":[f399,[["pas",f399,"Partners bod is een eindbod: passen."]],null],
"1SA > 2♣ > 3♠ > 4♠":[f399,[["pas",f399,"Partners bod is een eindbod: passen."]],null],
"2SA > 3♠ > 4♣ > 4♥ > 5♣":[f399,[["pas",f399,"Partners bod is een eindbod: passen."]],null],
"2SA > 3♠ > 4♣ > 4♥ > 6♣":[f399,[["pas",f399,"Partners bod is een eindbod: passen."]],null],
"(1♣)":[f267,[["dbl",f855,"11-15 pt. en minstens 3 kaarten in elke andere kleur: informatiedoublet."],["dbl",f856,"16+ pt. met een eigen kleur: te sterk voor een volgbod, dus eerst doublet."],["1SA",f857,"Raptor: een 4 krt. in een ongeboden hoge kleur met een langere lage kleur."],["2♣",f858,"4+/4+ in ♥ en ♠ met 6-10 pt.: hun kleur bieden."],["2SA",f859,"5/5 in ♥ en ♠ met 8-11 pt."],["1♦",f860,"5+ krt. ♦ en 11-15 pt.: een gewoon volgbod op 1-niveau."],["1♥",f861,"5+ krt. ♥ en 11-15 pt.: een gewoon volgbod op 1-niveau."],["1♠",f862,"5+ krt. ♠ en 11-15 pt.: een gewoon volgbod op 1-niveau."],["dbl",f863,"16+ pt. en evenwichtig: eerst doublet, daarna SA. 1SA is hier Raptor."]],null],
"(1♦)":[f267,[["dbl",f864,"11-15 pt. en minstens 3 kaarten in elke andere kleur: informatiedoublet."],["dbl",f865,"16+ pt. met een eigen kleur: te sterk voor een volgbod, dus eerst doublet."],["1SA",f866,"Raptor: een 4 krt. in een ongeboden hoge kleur met een langere lage kleur."],["2♦",f858,"4+/4+ in ♥ en ♠ met 6-10 pt.: hun kleur bieden."],["2SA",f859,"5/5 in ♥ en ♠ met 8-11 pt."],["2♣",f867,"5+ krt. ♣ en 8-15 pt.: een volgbod op 2-niveau."],["1♥",f868,"5+ krt. ♥ en 11-15 pt.: een gewoon volgbod op 1-niveau."],["1♠",f869,"5+ krt. ♠ en 11-15 pt.: een gewoon volgbod op 1-niveau."],["dbl",f863,"16+ pt. en evenwichtig: eerst doublet, daarna SA. 1SA is hier Raptor."]],null],
"(1♥)":[f267,[["dbl",f870,"11-15 pt. en minstens 3 kaarten in elke andere kleur: informatiedoublet."],["dbl",f871,"16+ pt. met een eigen kleur: te sterk voor een volgbod, dus eerst doublet."],["1SA",f872,"Raptor: een 4 krt. in een ongeboden hoge kleur met een langere lage kleur."],["2♥",f873,"5+ krt. ♠ en 5+ krt. in een lage kleur met 6-10 pt.: hun kleur bieden."],["2SA",f874,"5/5 in ♣ en ♦ met 8-11 pt."],["2♣",f875,"5+ krt. ♣ en 8-15 pt.: een volgbod op 2-niveau."],["2♦",f876,"5+ krt. ♦ en 8-15 pt.: een volgbod op 2-niveau."],["1♠",f877,"5+ krt. ♠ en 11-15 pt.: een gewoon volgbod op 1-niveau."],["dbl",f863,"16+ pt. en evenwichtig: eerst doublet, daarna SA. 1SA is hier Raptor."]],null],
"(1♠)":[f267,[["dbl",f878,"11-15 pt. en minstens 3 kaarten in elke andere kleur: informatiedoublet."],["dbl",f879,"16+ pt. met een eigen kleur: te sterk voor een volgbod, dus eerst doublet."],["1SA",f880,"Raptor: een 4 krt. in een ongeboden hoge kleur met een langere lage kleur."],["2♠",f881,"5+ krt. ♥ en 5+ krt. in een lage kleur met 8-11 pt.: hun kleur bieden."],["2SA",f874,"5/5 in ♣ en ♦ met 8-11 pt."],["2♣",f882,"5+ krt. ♣ en 8-15 pt.: een volgbod op 2-niveau."],["2♦",f883,"5+ krt. ♦ en 8-15 pt.: een volgbod op 2-niveau."],["2♥",f884,"5+ krt. ♥ en 8-15 pt.: een volgbod op 2-niveau."],["dbl",f863,"16+ pt. en evenwichtig: eerst doublet, daarna SA. 1SA is hier Raptor."]],null],
"(1SA sterk)":[f267,[["2♣",f885,"4+/4+ in ♥ en ♠."],["2♦",f886,"6+ krt. in één hoge kleur."],["2♥",f887,"Muiderberg: precies 5 krt. ♥ met minstens 4 krt. ♣ of ♦."],["2♠",f888,"Muiderberg: precies 5 krt. ♠ met minstens 4 krt. ♣ of ♦."],["2SA",f889,"5/5 in ♣ en ♦."],["dbl",f890,"16-18 pt. met een SA-verdeling."],["pas",f891,"11-15 pt. met een SA-verdeling: passen."]],null],
"(2♦ zwak)":[f267,[["dbl",f892,"13-15 pt., kort in hun kleur en steun voor de rest."],["2SA",f893,"16-18 pt. en evenwichtig."],["3♣",f894,"Goede 6+ krt. ♣ en 12-15 pt."],["4♦",f896,"Wereldconventie: sterke 5-5 in ♥ en ♠."],["2♥",f899,"Goede 5 krt. ♥ en 10-15 pt."],["2♥",f900,"Goede 6 krt. ♥ en 10-11 pt. Vanaf 12 pt. spring je naar 3♥."],["3♥",f901,"Goede 6 krt. ♥ en 12-15 pt.: een sprong naar 3♥."],["2♠",f903,"Goede 5 krt. ♠ en 10-15 pt."],["2♠",f904,"Goede 6 krt. ♠ en 10-11 pt. Vanaf 12 pt. spring je naar 3♠."],["3♠",f905,"Goede 6 krt. ♠ en 12-15 pt.: een sprong naar 3♠."]],null],
"(2♥)":[f267,[["dbl",f906,"13-15 pt., kort in hun kleur en steun voor de rest."],["2SA",f893,"16-18 pt. en evenwichtig."],["3♣",f907,"Goede 6+ krt. ♣ en 12-15 pt."],["3♦",f908,"Goede 6+ krt. ♦ en 12-15 pt."],["4♣",f909,"Wereldconventie: sterke 5-5 in ♣ en ♠."],["4♦",f910,"Wereldconventie: sterke 5-5 in ♦ en ♠."],["4♥",f911,"Wereldconventie: sterke 5-5 in ♣ en ♦."],["2♠",f913,"Goede 5 krt. ♠ en 10-15 pt."],["2♠",f914,"Goede 6 krt. ♠ en 10-11 pt. Vanaf 12 pt. spring je naar 3♠."],["3♠",f915,"Goede 6 krt. ♠ en 12-15 pt.: een sprong naar 3♠."]],null],
"(2♠)":[f267,[["dbl",f916,"13-15 pt., kort in hun kleur en steun voor de rest."],["2SA",f893,"16-18 pt. en evenwichtig."],["3♣",f917,"Goede 6+ krt. ♣ en 12-15 pt."],["3♦",f918,"Goede 6+ krt. ♦ en 12-15 pt."],["3♥",f919,"Goede 6+ krt. ♥ en 12-15 pt."],["4♣",f920,"Wereldconventie: sterke 5-5 in ♣ en ♥."],["4♦",f921,"Wereldconventie: sterke 5-5 in ♦ en ♥."],["4♠",f911,"Wereldconventie: sterke 5-5 in ♣ en ♦."]],null],
"(1♣) > dbl":[f922,[["1♦",f924,"0-7 pt. en ♦ is je langste kleur: je moet bieden, maar zonder sprong."],["1♥",f925,"0-7 pt. en ♥ is je langste kleur: je moet bieden, maar zonder sprong."],["1♠",f926,"0-7 pt. en ♠ is je langste kleur: je moet bieden, maar zonder sprong."]],null],
"(1♣) > dbl > 1♦":[f85,[["pas",f399,"Partner heeft hooguit 7 pt. en jij een gewoon doublet: passen."]],null],
"(1♣) > dbl > 1♥":[f85,[["pas",f399,"Partner heeft hooguit 7 pt. en jij een gewoon doublet: passen."]],null],
"(1♣) > dbl > 1♠":[f85,[["pas",f399,"Partner heeft hooguit 7 pt. en jij een gewoon doublet: passen."]],null],
"(1♦) > dbl":[f927,[["2♣",f929,"0-7 pt. en ♣ is je langste kleur: je moet bieden, maar zonder sprong."],["1♥",f930,"0-7 pt. en ♥ is je langste kleur: je moet bieden, maar zonder sprong."],["1♠",f931,"0-7 pt. en ♠ is je langste kleur: je moet bieden, maar zonder sprong."]],null],
"(1♦) > dbl > 2♣":[f85,[["pas",f399,"Partner heeft hooguit 7 pt. en jij een gewoon doublet: passen."]],null],
"(1♦) > dbl > 1♥":[f85,[["pas",f399,"Partner heeft hooguit 7 pt. en jij een gewoon doublet: passen."]],null],
"(1♦) > dbl > 1♠":[f85,[["pas",f399,"Partner heeft hooguit 7 pt. en jij een gewoon doublet: passen."]],null],
"(1♥) > dbl":[f932,[["2♣",f934,"0-7 pt. en ♣ is je langste kleur: je moet bieden, maar zonder sprong."],["2♦",f935,"0-7 pt. en ♦ is je langste kleur: je moet bieden, maar zonder sprong."],["1♠",f936,"0-7 pt. en ♠ is je langste kleur: je moet bieden, maar zonder sprong."]],null],
"(1♥) > dbl > 2♣":[f85,[["pas",f399,"Partner heeft hooguit 7 pt. en jij een gewoon doublet: passen."]],null],
"(1♥) > dbl > 2♦":[f85,[["pas",f399,"Partner heeft hooguit 7 pt. en jij een gewoon doublet: passen."]],null],
"(1♥) > dbl > 1♠":[f85,[["pas",f399,"Partner heeft hooguit 7 pt. en jij een gewoon doublet: passen."]],null],
"(1♠) > dbl":[f937,[["2♣",f939,"0-7 pt. en ♣ is je langste kleur: je moet bieden, maar zonder sprong."],["2♦",f940,"0-7 pt. en ♦ is je langste kleur: je moet bieden, maar zonder sprong."],["2♥",f941,"0-7 pt. en ♥ is je langste kleur: je moet bieden, maar zonder sprong."]],null],
"(1♠) > dbl > 2♣":[f85,[["pas",f399,"Partner heeft hooguit 7 pt. en jij een gewoon doublet: passen."]],null],
"(1♠) > dbl > 2♦":[f85,[["pas",f399,"Partner heeft hooguit 7 pt. en jij een gewoon doublet: passen."]],null],
"(1♠) > dbl > 2♥":[f85,[["pas",f399,"Partner heeft hooguit 7 pt. en jij een gewoon doublet: passen."]],null],
"(1♣) > 1♦":[f942,[["pas",f943,"0-7 pt.: alle antwoorden op een volgbod beginnen bij 8 pt., dus passen."]],null],
"(1♣) > 1♥":[f942,[["pas",f944,"0-7 pt.: alle antwoorden op een volgbod beginnen bij 8 pt., dus passen."]],null],
"(1♣) > 1♠":[f942,[["pas",f945,"0-7 pt.: alle antwoorden op een volgbod beginnen bij 8 pt., dus passen."]],null],
"(1♦) > 1♥":[f942,[["pas",f944,"0-7 pt.: alle antwoorden op een volgbod beginnen bij 8 pt., dus passen."]],null],
"(1♦) > 1♠":[f942,[["pas",f945,"0-7 pt.: alle antwoorden op een volgbod beginnen bij 8 pt., dus passen."]],null],
"(1♥) > 1♠":[f942,[["pas",f945,"0-7 pt.: alle antwoorden op een volgbod beginnen bij 8 pt., dus passen."]],null],
"(1♣) > 1SA > 2♦":[f399,[["pas",f399,"Partner kiest je bekende kleur om te spelen: passen."]],null],
"(1♣) > 1SA > 2♥":[f399,[["pas",f140,"♥ is je hoge kleur: passen."],["2♠",f48,"♥ is niet je kleur, ♠ wel: verbeteren naar 2♠."]],null],
"(1♣) > 1SA > 2♥ > 2♠":[f399,[["pas",f399,"Partner heeft nu zijn hoge kleur laten zien: passen."]],null],
"(1♣) > 1SA":[f942,[["2♦",f946,"Partner heeft 5+ krt. ♦ en jij steun: de bekende kleur bieden is om te spelen."],["2♥",f947,"Je speelt liever in partners hoge kleur, en die ken je nog niet. 2♥: partner past met ♥ of verbetert naar 2♠."]],null],
"(1♦) > 1SA > 2♣":[f399,[["pas",f399,"Partner kiest je bekende kleur om te spelen: passen."]],null],
"(1♦) > 1SA > 2♥":[f399,[["pas",f140,"♥ is je hoge kleur: passen."],["2♠",f48,"♥ is niet je kleur, ♠ wel: verbeteren naar 2♠."]],null],
"(1♦) > 1SA > 2♥ > 2♠":[f399,[["pas",f399,"Partner heeft nu zijn hoge kleur laten zien: passen."]],null],
"(1♦) > 1SA":[f942,[["2♣",f948,"Partner heeft 5+ krt. ♣ en jij steun: de bekende kleur bieden is om te spelen."],["2♥",f949,"Je speelt liever in partners hoge kleur, en die ken je nog niet. 2♥: partner past met ♥ of verbetert naar 2♠."]],null],
"(1♥) > 1SA > 2♠":[f399,[["pas",f399,"Partner kiest je bekende kleur om te spelen: passen."]],null],
"(1♥) > 1SA > 2♣":[f399,[["pas",f950,"♣ is je lage kleur: passen."],["2♦",f951,"♣ is niet je kleur, ♦ wel: verbeteren naar 2♦."]],null],
"(1♥) > 1SA > 2♣ > 2♦":[f399,[["pas",f399,"Partner heeft nu zijn lage kleur laten zien: passen."]],null],
"(1♥) > 1SA":[f942,[["2♠",f952,"Partner heeft 4 krt. ♠ en jij ook: de bekende kleur bieden is om te spelen."],["2♣",f953,"Geen steun in ♠, wel in allebei de lage kleuren. 2♣: partner past met ♣ of verbetert naar 2♦."]],null],
"(1♠) > 1SA > 2♥":[f399,[["pas",f399,"Partner kiest je bekende kleur om te spelen: passen."]],null],
"(1♠) > 1SA > 2♣":[f399,[["pas",f950,"♣ is je lage kleur: passen."],["2♦",f951,"♣ is niet je kleur, ♦ wel: verbeteren naar 2♦."]],null],
"(1♠) > 1SA > 2♣ > 2♦":[f399,[["pas",f399,"Partner heeft nu zijn lage kleur laten zien: passen."]],null],
"(1♠) > 1SA":[f942,[["2♥",f954,"Partner heeft 4 krt. ♥ en jij ook: de bekende kleur bieden is om te spelen."],["2♣",f955,"Geen steun in ♥, wel in allebei de lage kleuren. 2♣: partner past met ♣ of verbetert naar 2♦."]],null],
"(1SA sterk) > 2♣":[f942,[["2♥",f956,"0-11 pt. en meer ♥ dan ♠: je voorkeur geven."],["2♠",f957,"0-11 pt. en meer ♠ dan ♥: je voorkeur geven."],["2♦",f958,"Even lang in ♥ en ♠: met 2♦ vraag je partner naar zijn langste."],["3♥",f959,"8-11 pt. met steun in ♥: uitnodigen."],["3♠",f960,"8-11 pt. met steun in ♠: uitnodigen."]],null],
"(1SA sterk) > 2♣ > 2♦":[f399,[["2♥",f961,"Partner vraagt naar je langste hoge kleur: ♥."],["2♠",f645,"Partner vraagt naar je langste hoge kleur: ♠."]],null],
"(1SA sterk) > 2♣ > 2♥":[f399,[["pas",f399,"Partner kiest ♥ en nodigt niet uit: passen."]],null],
"(1SA sterk) > 2♣ > 2♦ > 2♥":[f399,[["pas",f399,"De langste hoge kleur is gevonden en jij bent zwak: passen."]],null],
"(1SA sterk) > 2♣ > 2♠":[f399,[["pas",f399,"Partner kiest ♠ en nodigt niet uit: passen."]],null],
"(1SA sterk) > 2♣ > 2♦ > 2♠":[f399,[["pas",f399,"De langste hoge kleur is gevonden en jij bent zwak: passen."]],null],
"(1SA sterk) > 2♦":[f942,[["2♥",f962,f963],["2♠",f964,"Steun in ♥ en 8-11 pt.: heeft partner ♥, dan is er kans op de manche. Met ♠ past hij."],["2SA",f965,"12+ pt.: vragen naar kleur en kracht."]],null],
"(1SA sterk) > 2♦ > 2♥":[f399,[["pas",f966,"♥ is je kleur: passen."],["2♠",f967,"♠ is je kleur: verbeteren naar 2♠."]],null],
"(1SA sterk) > 2♦ > 2♥ > 2♠":[f399,[["pas",f399,"Partner heeft ♠ en jij vroeg niet verder: passen."]],null],
"(1SA sterk) > 2♦ > 2♠":[f399,[["pas",f967,"♠ is je kleur: passen."]],null],
"(1SA sterk) > 2♥":[f942,[["pas",f968,f969],["3♥",f970,"4+ krt. ♥ en 6-9 pt.: verhogen."],["2SA",f971,"10+ pt.: vragen naar de lage kleur."],["3♣",f972,"Kort in ♥ en wel steun in de lage kleuren. 3♣: partner past met ♣ of verbetert naar 3♦."]],null],
"(1SA sterk) > 2♥ > 3♣":[f399,[["pas",f973,"♣ is je lage kleur: passen."],["3♦",f974,"♦ is je lage kleur: verbeteren naar 3♦."]],null],
"(1SA sterk) > 2♥ > 3♣ > 3♦":[f399,[["pas",f399,"Partner heeft nu zijn lage kleur laten zien: passen."]],null],
"(1SA sterk) > 2♠":[f942,[["pas",f975,f976],["3♠",f977,"4+ krt. ♠ en 6-9 pt.: verhogen."],["2SA",f978,"10+ pt.: vragen naar de lage kleur."],["3♣",f979,"Kort in ♠ en wel steun in de lage kleuren. 3♣: partner past met ♣ of verbetert naar 3♦."]],null],
"(1SA sterk) > 2♠ > 3♣":[f399,[["pas",f973,"♣ is je lage kleur: passen."],["3♦",f974,"♦ is je lage kleur: verbeteren naar 3♦."]],null],
"(1SA sterk) > 2♠ > 3♣ > 3♦":[f399,[["pas",f399,"Partner heeft nu zijn lage kleur laten zien: passen."]],null],
"(1SA sterk) > 2SA":[f980,[["3♣",f981,"Meer ♣ dan ♦: voorkeur voor ♣."],["3♦",f982,"Meer ♦ dan ♣: voorkeur voor ♦."]],null],
"(1SA sterk) > 2SA > 3♣":[f399,[["pas",f399,"Partner kiest ♣: passen."]],null],
"(1SA sterk) > 2SA > 3♦":[f399,[["pas",f399,"Partner kiest ♦: passen."]],null],
"(2♦ zwak) > dbl":[f983,[["2♥",f985,"0-7 pt. en ♥ kan nog op 2-niveau."],["2♠",f986,"0-7 pt. en ♠ kan nog op 2-niveau."],["2SA",f987,"0-7 pt. met een kleur die niet meer op 2-niveau kan: via 2SA (Lebensohl)."],["3♣",f988,"8-11 pt. met 4+ krt. ♣: direct op 3-niveau."],["3♥",f989,"8-11 pt. met 4+ krt. ♥: direct op 3-niveau."],["3♠",f990,"8-11 pt. met 4+ krt. ♠: direct op 3-niveau."],["3SA",f991,"12+ pt. mét dekking in hun kleur: direct 3SA."],["2SA",f992,"12+ pt. zónder dekking in hun kleur: eerst 2SA, daarna 3SA."]],null],
"(2♦ zwak) > dbl > 2♥":[f85,[["pas",f399,"Partner heeft hooguit 7 pt. en jij een gewoon doublet: passen."]],null],
"(2♦ zwak) > dbl > 2♠":[f85,[["pas",f399,"Partner heeft hooguit 7 pt. en jij een gewoon doublet: passen."]],null],
"(2♦ zwak) > dbl > 3SA":[f399,[["pas",f399,"Partner kiest de manche: passen."]],null],
"(2♦ zwak) > dbl > 2SA":[f399,[["3♣",f399,"Verplicht: met zijn volgende bod vertelt partner welke hand hij heeft."]],null],
"(2♦ zwak) > dbl > 2SA > 3♣":[f983,[["pas",f994,"0-7 pt. en ♣ is je kleur: passen."],["3SA",f992,"12+ pt. zónder dekking in ♦: via 2SA naar 3SA."]],null],
"(2♦ zwak) > dbl > 2SA > 3♣ > 3SA":[f399,[["pas",f399,"Partner kiest de manche: passen."]],null],
"(2♦ zwak) > 2♥":[f942,[["pas",f102,"0-7 pt.: passen."],["2SA",f995,"11-13 pt., evenwichtig en dekking in ♦: 2SA is een uitnodiging."],["3SA",f996,"14-15 pt., evenwichtig en dekking in ♦: 3SA."]],null],
"(2♦ zwak) > 2♥ > 3SA":[f399,[["pas",f399,"Partner kiest de manche: passen."]],null],
"(2♦ zwak) > 2♠":[f942,[["pas",f102,"0-7 pt.: passen."],["2SA",f997,"11-13 pt., evenwichtig en dekking in ♦: 2SA is een uitnodiging."],["3SA",f998,"14-15 pt., evenwichtig en dekking in ♦: 3SA."]],null],
"(2♦ zwak) > 2♠ > 3SA":[f399,[["pas",f399,"Partner kiest de manche: passen."]],null],
"(2♥) > dbl":[f999,[["2♠",f1001,"0-7 pt. en ♠ kan nog op 2-niveau."],["2SA",f1002,"0-7 pt. met een kleur die niet meer op 2-niveau kan: via 2SA (Lebensohl)."],["3♣",f1003,"8-11 pt. met 4+ krt. ♣: direct op 3-niveau."],["3♦",f1004,"8-11 pt. met 4+ krt. ♦: direct op 3-niveau."],["3♠",f1005,"8-11 pt. met 4+ krt. ♠: direct op 3-niveau."],["3SA",f1006,"12+ pt. mét dekking in hun kleur: direct 3SA."],["2SA",f1007,"12+ pt. zónder dekking in hun kleur: eerst 2SA, daarna 3SA."]],null],
"(2♥) > dbl > 2♠":[f85,[["pas",f399,"Partner heeft hooguit 7 pt. en jij een gewoon doublet: passen."]],null],
"(2♥) > dbl > 3SA":[f399,[["pas",f399,"Partner kiest de manche: passen."]],null],
"(2♥) > dbl > 2SA":[f399,[["3♣",f399,"Verplicht: met zijn volgende bod vertelt partner welke hand hij heeft."]],null],
"(2♥) > dbl > 2SA > 3♣":[f999,[["pas",f1009,"0-7 pt. en ♣ is je kleur: passen."],["3♦",f1010,"0-7 pt. en ♦ is je kleur: die bied je om te spelen."],["3SA",f1007,"12+ pt. zónder dekking in ♥: via 2SA naar 3SA."]],null],
"(2♥) > dbl > 2SA > 3♣ > 3♦":[f399,[["pas",f399,"Partner is zwak en kiest zijn kleur om te spelen: passen."]],null],
"(2♥) > dbl > 2SA > 3♣ > 3SA":[f399,[["pas",f399,"Partner kiest de manche: passen."]],null],
"(2♥) > 2♠":[f942,[["pas",f102,"0-7 pt.: passen."],["2SA",f1011,"11-13 pt., evenwichtig en dekking in ♥: 2SA is een uitnodiging."],["3SA",f1012,"14-15 pt., evenwichtig en dekking in ♥: 3SA."]],null],
"(2♥) > 2♠ > 3SA":[f399,[["pas",f399,"Partner kiest de manche: passen."]],null],
"(2♠) > dbl":[f1013,[["2SA",f1015,"0-7 pt. met een kleur die niet meer op 2-niveau kan: via 2SA (Lebensohl)."],["3♣",f1016,"8-11 pt. met 4+ krt. ♣: direct op 3-niveau."],["3♦",f1017,"8-11 pt. met 4+ krt. ♦: direct op 3-niveau."],["3♥",f1018,"8-11 pt. met 4+ krt. ♥: direct op 3-niveau."],["3SA",f1019,"12+ pt. mét dekking in hun kleur: direct 3SA."],["2SA",f1020,"12+ pt. zónder dekking in hun kleur: eerst 2SA, daarna 3SA."]],null],
"(2♠) > dbl > 3SA":[f399,[["pas",f399,"Partner kiest de manche: passen."]],null],
"(2♠) > dbl > 2SA":[f399,[["3♣",f399,"Verplicht: met zijn volgende bod vertelt partner welke hand hij heeft."]],null],
"(2♠) > dbl > 2SA > 3♣":[f1013,[["pas",f1022,"0-7 pt. en ♣ is je kleur: passen."],["3♦",f1023,"0-7 pt. en ♦ is je kleur: die bied je om te spelen."],["3♥",f1024,"0-7 pt. en ♥ is je kleur: die bied je om te spelen."],["3SA",f1020,"12+ pt. zónder dekking in ♠: via 2SA naar 3SA."]],null],
"(2♠) > dbl > 2SA > 3♣ > 3♦":[f399,[["pas",f399,"Partner is zwak en kiest zijn kleur om te spelen: passen."]],null],
"(2♠) > dbl > 2SA > 3♣ > 3♥":[f399,[["pas",f399,"Partner is zwak en kiest zijn kleur om te spelen: passen."]],null],
"(2♠) > dbl > 2SA > 3♣ > 3SA":[f399,[["pas",f399,"Partner kiest de manche: passen."]],null]};
const merk={"1♣": "k33", "1♦": "53I", "1♥": "wMb", "1♠": "cKw", "1SA": "aW9", "2♣": "KJg", "2♦": "-8O", "2♥": "tnT", "2♠": "u--", "2SA": "PDo", "3♣": "Hs1", "3♦": "bUh", "3♥": "mBd", "3♠": "oEi", "3SA": "beP", "4♣": "nCW", "4♦": "nkg", "4♥": "3yh", "4♠": "e-V", "5♣": "p6P", "5♦": "oCm", "1SA > 2♣": "yyw", "1SA > 2♦": "axr", "1SA > 2♥": "Z6c", "1SA > 2♠": "l8K", "1SA > 2SA": "TD8", "1SA > 3♣": "5QF", "1SA > 3♦": "UGc", "1SA > 3♥": "UfM", "1SA > pas": "0Xj", "1SA > 3SA": "2sQ", "1SA > 4SA": "VAX", "1SA > 6SA": "mN_", "1SA > 2♣ > 3♣": "0hx", "1SA > 2♣ > 3♥": "g7O", "1SA > 2♣ > 3♦": "-4z", "1SA > 2♣ > 3♠": "Xg3", "1SA > 2♣ > 2♥": "Ojr", "1SA > 2♣ > 2♠": "tDd", "1SA > 2♣ > 2♦": "VOl", "1SA > 2♣ > 2♦ > pas": "fHd", "1SA > 2♣ > 2♦ > 2♥": "7q5", "1SA > 2♣ > 2♦ > 2♠": "If7", "1SA > 2♣ > 2♦ > 2SA": "mLX", "1SA > 2♣ > 2♦ > 3♥": "Tmq", "1SA > 2♣ > 2♦ > 3♠": "Lvt", "1SA > 2♣ > 2♥ > pas": "rZB", "1SA > 2♣ > 2♥ > 2♠": "KTt", "1SA > 2♣ > 2♥ > 2SA": "vHQ", "1SA > 2♣ > 2♥ > 3♥": "i1d", "1SA > 2♣ > 2♥ > 4♥": "pV1", "1SA > 2♣ > 2♠ > pas": "D0H", "1SA > 2♣ > 2♠ > 2SA": "A7o", "1SA > 2♣ > 2♠ > 3♠": "-TD", "1SA > 2♣ > 2♠ > 4♠": "tW1", "1SA > 2♣ > 2♦ > 2SA > pas": "cPj", "1SA > 2♣ > 2♦ > 2SA > 3SA": "0U6", "1SA > 2♣ > 2♥ > 2SA > pas": "cPj", "1SA > 2♣ > 2♥ > 2SA > 3SA": "0U6", "1SA > 2♣ > 2♠ > 2SA > pas": "cPj", "1SA > 2♣ > 2♠ > 2SA > 3SA": "0U6", "1SA > 2♣ > 2♥ > 2♠ > 2SA": "hij", "1SA > 2♣ > 2♥ > 2♠ > 3SA": "L1L", "1SA > 2♣ > 2♥ > 2♠ > pas": "YnP", "1SA > 2♣ > 2♥ > 2♠ > 4♠": "zNo", "1SA > 2♦ > 3♥": "R2e", "1SA > 2♦ > 2♥": "H9K", "1SA > 2♦ > 2♥ > pas": "7dH", "1SA > 2♦ > 2♥ > 2SA": "V70", "1SA > 2♦ > 2♥ > 3SA": "Kyt", "1SA > 2♦ > 2♥ > 3♥": "jE7", "1SA > 2♦ > 2♥ > 4♥": "V67", "1SA > 2♥ > 3♠": "0p9", "1SA > 2♥ > 2♠": "H9K", "1SA > 2♥ > 2♠ > pas": "Vd5", "1SA > 2♥ > 2♠ > 2SA": "_nn", "1SA > 2♥ > 2♠ > 3SA": "j8y", "1SA > 2♥ > 2♠ > 3♠": "60o", "1SA > 2♥ > 2♠ > 4♠": "1Lq", "1SA > 2♠ > 2SA": "3FJ", "1SA > 2♠ > 3♣": "NeX", "1SA > 2SA > 3♣": "gP8", "1SA > 2SA > 3♦": "3Ng", "1SA > 3♣ > 3♥": "iK3", "1SA > 3♣ > 3♠": "laZ", "1SA > 3♣ > 3♦": "R_Z", "1SA > 3♣ > 3SA": "VOl", "1SA > 3♣ > 3♦ > 3♥": "618", "1SA > 3♣ > 3♦ > 3♠": "yht", "1SA > 3♣ > 3♦ > 4♦": "DJR", "1SA > 3♣ > 3♦ > 3SA": "QwG", "2SA > 3♣ > 3♥": "XXx", "2SA > 3♣ > 3♠": "kyC", "2SA > 3♣ > 3♦": "JJ0", "2SA > 3♣ > 3SA": "QTp", "2SA > 3♣ > 3♦ > 3♥": "1JQ", "2SA > 3♣ > 3♦ > 3♠": "uNa", "2SA > 3♣ > 3♦ > 4♦": "Q3P", "2SA > 3♣ > 3♦ > 3SA": "aP9", "2SA > pas": "J9a", "2SA > 3♣": "GBf", "2SA > 3♦": "4rU", "2SA > 3♥": "sOA", "2SA > 3♠": "GWj", "2SA > 3SA": "V1I", "2SA > 4♣": "GCj", "2SA > 4♦": "HZK", "2SA > 4♥": "mGz", "2SA > 5SA": "JvP", "2SA > 4SA": "qWQ", "2SA > 3♠ > 4♣ > pas": "sY4", "2SA > 3♠ > 4♣ > 4♦": "rqm", "2SA > 3♠ > 4♣ > 4♥": "Sfv", "2SA > 3♠ > 4♣ > 4SA": "AxH", "2SA > 3♦ > 4♥": "kgq", "2SA > 3♦ > 3♥": "fIl", "1♣ > 1♥": "Mto", "1♣ > 1♠": "tJG", "1♣ > 2♥": "QNw", "1♣ > 2♠": "o6v", "1♣ > 1♦": "aLj", "1♣ > 2♦": "WxF", "1♣ > 1SA": "r7O", "1♣ > 3SA": "pIH", "1♣ > 2SA": "eBa", "1♣ > pas": "CTT", "1♣ > 2♣": "MQt", "1♣ > 3♣": "9wB", "1♦ > 1♥": "gaF", "1♦ > 1♠": "EVk", "1♦ > 2♥": "QNw", "1♦ > 2♠": "o6v", "1♦ > 2♣": "Of_", "1♦ > 1SA": "KhS", "1♦ > 2SA": "_hx", "1♦ > 3SA": "pIH", "1♦ > 3♣": "txY", "1♦ > pas": "MYn", "1♦ > 2♦": "sP_", "1♦ > 3♦": "sjA", "1♣ > 2♣ > 2SA": "nsz", "1♣ > 2♣ > 2♦": "_WR", "1♣ > 2♣ > 2♥": "xRF", "1♣ > 2♣ > 2♠": "iIv", "1♣ > 2♣ > 3♦": "gh2", "1♣ > 2♣ > 3♥": "cEo", "1♣ > 2♣ > 3♠": "YSZ", "1♦ > 2♦ > 2SA": "nsz", "1♦ > 2♦ > 2♥": "LJD", "1♦ > 2♦ > 2♠": "Alq", "1♦ > 2♦ > 3♥": "cEo", "1♦ > 2♦ > 3♠": "YSZ", "1♥ > 2♣": "ksG", "1♥ > 2♦": "ksG", "1♥ > 2SA": "H2h", "1♥ > 3SA": "Jz-", "1♥ > 3♣": "p4o", "1♥ > 3♦": "AQz", "1♥ > 1♠": "KGW", "1♥ > 2♠": "KHk", "1♥ > 1SA": "h_a", "1♥ > 2♥": "0ST", "1♥ > 4♥": "4Xu", "1♥ > 3♥": "S4h", "1♠ > 2♣": "dlX", "1♠ > 2♦": "dlX", "1♠ > 2SA": "H2h", "1♠ > 3SA": "Jz-", "1♠ > 3♣": "p4o", "1♠ > 3♦": "AQz", "1♠ > 1SA": "h_a", "1♠ > 3♥": "E8m", "1♠ > 2♥": "ZQD", "1♠ > 2♠": "xPb", "1♠ > 4♠": "oEx", "1♠ > 3♠": "y30", "1♥ > 2♥ > pas": "t_d", "1♥ > 2♥ > 3♥": "Pj8", "1♥ > 2♥ > 2SA": "ymc", "1♥ > 2♥ > 3♣": "YwE", "1♥ > 2♥ > 3♦": "eoG", "1♥ > 2♥ > 2♠": "8ty", "1♥ > 2♥ > 4♥": "y4o", "1♥ > 2♥ > 2SA > 3♥": "tlv", "1♥ > 2♥ > 2SA > 4♥": "hMM", "1♥ > 2♥ > 3♣ > 4♥": "fxc", "1♥ > 2♥ > 3♣ > 3♥": "8gw", "1♥ > 2♥ > 3♦ > 4♥": "ynk", "1♥ > 2♥ > 3♦ > 3♥": "9l9", "1♥ > 2♥ > 2♠ > 4♥": "pmf", "1♥ > 2♥ > 2♠ > 3♥": "RNA", "1♠ > 2♠ > pas": "Mm3", "1♠ > 2♠ > 3♠": "Pj8", "1♠ > 2♠ > 2SA": "ymc", "1♠ > 2♠ > 3♣": "YwE", "1♠ > 2♠ > 3♦": "eoG", "1♠ > 2♠ > 3♥": "-Dg", "1♠ > 2♠ > 4♠": "y4o", "1♠ > 2♠ > 2SA > 3♠": "tlv", "1♠ > 2♠ > 2SA > 4♠": "hMM", "1♠ > 2♠ > 3♣ > 4♠": "fxc", "1♠ > 2♠ > 3♣ > 3♠": "8gw", "1♠ > 2♠ > 3♦ > 4♠": "ynk", "1♠ > 2♠ > 3♦ > 3♠": "9l9", "1♠ > 2♠ > 3♥ > 4♠": "EqP", "1♠ > 2♠ > 3♥ > 3♠": "c1H", "1♣ > 1♥ > 1SA > 2♥": "j-N", "1♣ > 1♥ > 1SA > 2♣": "TPz", "1♣ > 1♥ > 1SA > 2♦": "xkY", "1♣ > 1♥ > 1SA > pas": "nGu", "1♣ > 1♥ > 1SA > 2♣ > 2♦ > 2♥": "kR3", "1♣ > 1♥ > 1SA > 2♣ > 2♦ > 2SA": "pkE", "1♣ > 1♥ > 1SA > 2♣ > 2♦ > 3♣": "Uhw", "1♣ > 1♥ > 1SA > 2♣ > 2♦ > 3♦": "Rqe", "1♣ > 1♥ > 1SA > 2♦ > 2♥": "keR", "1♣ > 1♥ > 1SA > 2♦ > 2SA": "OuR", "1♣ > 1♥ > 1SA > 2♦ > 2SA > 3♥": "tof", "1♣ > 1♥ > 1SA > 2♦ > 2SA > 3SA": "xyc", "1♣ > 1♥ > 1SA > 2♦ > 2SA > 3♣": "_lS", "1♣ > 1♥ > 1SA > 2♦ > 2SA > 3♦": "tKG", "1♣ > 1♥ > 2SA > 3♣ > 3♥": "bDi", "1♣ > 1♥ > 2SA > 3♣ > 3♦": "dU-", "1♣ > 1♠ > 1SA > 2♠": "jeI", "1♣ > 1♠ > 1SA > 2♣": "539", "1♣ > 1♠ > 1SA > 2♦": "MbW", "1♣ > 1♠ > 1SA > pas": "mCX", "1♣ > 1♠ > 1SA > 2♣ > 2♦ > 2♠": "crj", "1♣ > 1♠ > 1SA > 2♣ > 2♦ > 2SA": "ZD7", "1♣ > 1♠ > 1SA > 2♣ > 2♦ > 3♣": "ZN-", "1♣ > 1♠ > 1SA > 2♣ > 2♦ > 3♦": "VEv", "1♣ > 1♠ > 1SA > 2♦ > 2♠": "0KR", "1♣ > 1♠ > 1SA > 2♦ > 2SA": "sgS", "1♣ > 1♠ > 1SA > 2♦ > 2SA > 3♠": "u9T", "1♣ > 1♠ > 1SA > 2♦ > 2SA > 3SA": "tRd", "1♣ > 1♠ > 1SA > 2♦ > 2SA > 3♣": "Ric", "1♣ > 1♠ > 1SA > 2♦ > 2SA > 3♦": "C_d", "1♣ > 1♠ > 2SA > 3♣ > 3♠": "yjc", "1♣ > 1♠ > 2SA > 3♣ > 3♥": "f1h", "1♣ > 1♠ > 2SA > 3♣ > 3♦": "OqG", "1♦ > 1♥ > 1SA > 2♥": "j-N", "1♦ > 1♥ > 1SA > 2♣": "TPz", "1♦ > 1♥ > 1SA > 2♦": "xkY", "1♦ > 1♥ > 1SA > pas": "nGu", "1♦ > 1♥ > 1SA > 2♣ > 2♦ > 2♥": "kR3", "1♦ > 1♥ > 1SA > 2♣ > 2♦ > 2SA": "pkE", "1♦ > 1♥ > 1SA > 2♣ > 2♦ > 3♣": "Uhw", "1♦ > 1♥ > 1SA > 2♣ > 2♦ > 3♦": "Rqe", "1♦ > 1♥ > 1SA > 2♦ > 2♥": "keR", "1♦ > 1♥ > 1SA > 2♦ > 2SA": "OuR", "1♦ > 1♥ > 1SA > 2♦ > 2SA > 3♥": "tof", "1♦ > 1♥ > 1SA > 2♦ > 2SA > 3SA": "xyc", "1♦ > 1♥ > 1SA > 2♦ > 2SA > 3♣": "_lS", "1♦ > 1♥ > 1SA > 2♦ > 2SA > 3♦": "tKG", "1♦ > 1♥ > 2SA > 3♣ > 3♥": "bDi", "1♦ > 1♥ > 2SA > 3♣ > 3♦": "dU-", "1♦ > 1♠ > 1SA > 2♠": "jeI", "1♦ > 1♠ > 1SA > 2♣": "539", "1♦ > 1♠ > 1SA > 2♦": "MbW", "1♦ > 1♠ > 1SA > pas": "mCX", "1♦ > 1♠ > 1SA > 2♣ > 2♦ > 2♠": "crj", "1♦ > 1♠ > 1SA > 2♣ > 2♦ > 2SA": "ZD7", "1♦ > 1♠ > 1SA > 2♣ > 2♦ > 3♣": "ZN-", "1♦ > 1♠ > 1SA > 2♣ > 2♦ > 3♦": "VEv", "1♦ > 1♠ > 1SA > 2♦ > 2♠": "0KR", "1♦ > 1♠ > 1SA > 2♦ > 2SA": "sgS", "1♦ > 1♠ > 1SA > 2♦ > 2SA > 3♠": "u9T", "1♦ > 1♠ > 1SA > 2♦ > 2SA > 3SA": "tRd", "1♦ > 1♠ > 1SA > 2♦ > 2SA > 3♣": "Ric", "1♦ > 1♠ > 1SA > 2♦ > 2SA > 3♦": "C_d", "1♦ > 1♠ > 2SA > 3♣ > 3♠": "yjc", "1♦ > 1♠ > 2SA > 3♣ > 3♥": "f1h", "1♦ > 1♠ > 2SA > 3♣ > 3♦": "OqG", "2♣ > 2SA": "766", "2♣ > 2♥": "8zu", "2♣ > 2♠": "np9", "2♣ > 2♦": "2sm", "2♣ > 3♣": "xYp", "2♣ > 3♦": "0A3", "2♣ > 2SA > 3♣": "SHz", "2♣ > 2SA > 3♦": "e8X", "2♣ > 2SA > 3♥": "Q1R", "2♣ > 2SA > 3♠": "t7S", "2♣ > 2SA > 3SA": "yl-", "2♦ > 2♥": "npw", "2♦ > 2♠": "z-S", "2♦ > 2SA": "xwp", "2♦ > 2♥ > pas": "_AV", "2♦ > 2♥ > 2♠": "vll", "2♦ > 2♠ > pas": "vll", "2♦ > 2♠ > 4♥": "Xy8", "2♦ > 2SA > 3♣": "tOR", "2♦ > 2SA > 3♦": "To5", "2♦ > 2SA > 3♥": "HUG", "2♦ > 2SA > 3♠": "cb0", "2♥ > 2SA": "iJZ", "2♥ > 3♣": "5C4", "2♥ > 3♦": "RDB", "2♥ > 2♠": "FTx", "2♥ > pas": "Gm5", "2♥ > 2SA > 3♣": "-HK", "2♥ > 2SA > 3♦": "Hpm", "2♥ > 2SA > 3♥": "7Ln", "2♥ > 2SA > 3♠": "9Fm", "2♥ > 2SA > 3SA": "5b-", "2♠ > 2SA": "2AY", "2♠ > 3♣": "X4Q", "2♠ > 3♦": "auN", "2♠ > 3♥": "cnZ", "2♠ > pas": "0Xj", "2♠ > 2SA > 3♣": "gI5", "2♠ > 2SA > 3♦": "k-S", "2♠ > 2SA > 3♠": "nIZ", "2♠ > 2SA > 3♥": "DFi", "2♠ > 2SA > 3SA": "u0k", "1SA > 3♦ > 3♥": "w6h", "1SA > 3♦ > 3♥ > 3SA": "Xg5", "1SA > 3♦ > 3♥ > 4♣": "FVi", "1SA > 3♦ > 3♥ > 4♦": "FjY", "1SA > 3♥ > 3♠": "w6h", "1SA > 3♥ > 3♠ > 3SA": "l_t", "1SA > 3♥ > 3♠ > 4♣": "9ll", "1SA > 3♥ > 3♠ > 4♦": "Zrl", "1SA > 3♥ > 3♠ > 4♥": "CUE", "1SA > 4SA > pas": "w84", "1SA > 4SA > 6SA": "zgf", "1♥ > 1♠ > 2♠": "DkU", "1♥ > 1♠ > 2♥": "JFH", "1♥ > 1♠ > 3♥": "jUy", "1♥ > 1♠ > 2♣": "lWU", "1♥ > 1♠ > 2♦": "lWU", "1♥ > 1♠ > 1SA": "pvI", "1♥ > 1♠ > 3♠": "Sna", "1♥ > 1♠ > 4♠": "BVo", "1♥ > 1♠ > 3♣": "PEp", "1♥ > 1♠ > 3♦": "PEp", "1♣ > 1♥ > 2♥": "mis", "1♣ > 1♥ > 3♥": "30h", "1♣ > 1♥ > 4♥": "Jh6", "1♣ > 1♥ > 1SA": "PiI", "1♣ > 1♥ > 2SA": "CRb", "1♣ > 1♥ > 2♣": "SqQ", "1♣ > 1♥ > 3♣": "vDs", "1♣ > 1♥ > 3SA": "C3e", "1♣ > 1♥ > 1♠": "BQL", "1♣ > 1♥ > 2♠": "EeL", "1♣ > 1♥ > 2♦": "66J", "1♣ > 1♠ > 2♠": "BJc", "1♣ > 1♠ > 3♠": "Sna", "1♣ > 1♠ > 4♠": "BVo", "1♣ > 1♠ > 1SA": "PiI", "1♣ > 1♠ > 2SA": "CRb", "1♣ > 1♠ > 2♣": "SqQ", "1♣ > 1♠ > 3♣": "vDs", "1♣ > 1♠ > 3SA": "C3e", "1♣ > 1♠ > 2♦": "66J", "1♣ > 1♠ > 2♥": "66J", "1♦ > 1♥ > 2♥": "mis", "1♦ > 1♥ > 3♥": "30h", "1♦ > 1♥ > 4♥": "Jh6", "1♦ > 1♥ > 1SA": "PiI", "1♦ > 1♥ > 2SA": "CRb", "1♦ > 1♥ > 2♦": "oSM", "1♦ > 1♥ > 3♦": "7mK", "1♦ > 1♥ > 3SA": "lSI", "1♦ > 1♥ > 1♠": "BQL", "1♦ > 1♥ > 2♠": "EeL", "1♦ > 1♥ > 2♣": "zIJ", "1♦ > 1♠ > 2♠": "BJc", "1♦ > 1♠ > 3♠": "Sna", "1♦ > 1♠ > 4♠": "BVo", "1♦ > 1♠ > 1SA": "PiI", "1♦ > 1♠ > 2SA": "CRb", "1♦ > 1♠ > 2♦": "oSM", "1♦ > 1♠ > 3♦": "7mK", "1♦ > 1♠ > 3SA": "lSI", "1♦ > 1♠ > 2♣": "zIJ", "1♦ > 1♠ > 2♥": "66J", "1♣ > 1♦ > 1♥": "qSa", "1♣ > 1♦ > 1♠": "Zv8", "1♣ > 1♦ > 1SA": "1cK", "1♣ > 1♦ > 2♣": "wRv", "1♣ > 1♦ > 3♣": "vDs", "1♣ > 1♦ > 3SA": "C3e", "1♣ > 1♦ > 2SA": "H5q", "1♦ > 2♣ > 2♦": "oSM", "1♦ > 2♣ > 2♥": "66J", "1♦ > 2♣ > 2♠": "h0E", "1♦ > 2♣ > 2SA": "RJu", "1♦ > 2♣ > 3♦": "7mK", "1♦ > 2♣ > 3SA": "lSI", "1♦ > 2♣ > 3♣": "M8x", "2♣ > 2♦ > 2♥": "1GS", "2♣ > 2♦ > 2♠": "wJ2", "1♣ > 1♥ > 2♥ > pas": "Ayl", "1♣ > 1♥ > 2♥ > 3♥": "N1s", "1♣ > 1♥ > 2♥ > 4♥": "jQm", "1♣ > 1♥ > 2♥ > 3♥ > pas": "jD_", "1♣ > 1♥ > 2♥ > 3♥ > 4♥": "ASy", "1♣ > 1♠ > 2♠ > pas": "Ayl", "1♣ > 1♠ > 2♠ > 3♠": "N1s", "1♣ > 1♠ > 2♠ > 4♠": "jQm", "1♣ > 1♠ > 2♠ > 3♠ > pas": "jD_", "1♣ > 1♠ > 2♠ > 3♠ > 4♠": "ASy", "1♦ > 1♥ > 2♥ > pas": "Ayl", "1♦ > 1♥ > 2♥ > 3♥": "N1s", "1♦ > 1♥ > 2♥ > 4♥": "jQm", "1♦ > 1♥ > 2♥ > 3♥ > pas": "jD_", "1♦ > 1♥ > 2♥ > 3♥ > 4♥": "ASy", "1♦ > 1♠ > 2♠ > pas": "Ayl", "1♦ > 1♠ > 2♠ > 3♠": "N1s", "1♦ > 1♠ > 2♠ > 4♠": "jQm", "1♦ > 1♠ > 2♠ > 3♠ > pas": "jD_", "1♦ > 1♠ > 2♠ > 3♠ > 4♠": "ASy", "2SA > 3♠ > 4♣ > 4SA > 5♣": "fod", "2SA > 3♠ > 4♣ > 4SA > 5♦": "Utw", "2SA > 3♠ > 4♣ > 4SA > 5♥": "Ufi", "2SA > 3♠ > 4♣ > 4SA > 5♠": "lK8", "1♥ > 1SA > pas": "Vp-", "1♥ > 1SA > 2♣": "AL1", "1♥ > 1SA > 2♦": "pz6", "1♥ > 1SA > 2♥": "BOo", "1♥ > 1SA > 3♥": "UAd", "1♥ > 1SA > 2SA": "luC", "1♥ > 1SA > 3♣": "pio", "1♥ > 1SA > 3♦": "bZf", "1♠ > 1SA > pas": "Vp-", "1♠ > 1SA > 2♣": "m04", "1♠ > 1SA > 2♦": "7XC", "1♠ > 1SA > 2♥": "VI1", "1♠ > 1SA > 2♠": "kNN", "1♠ > 1SA > 3♠": "iwr", "1♠ > 1SA > 2SA": "luC", "1♠ > 1SA > 3♣": "vXG", "1♠ > 1SA > 3♦": "lK-", "1♠ > 1SA > 3♥": "fzE", "1♣ > 1♥ > 1♠ > 1SA": "YnG", "1♣ > 1♥ > 1♠ > 2♠": "31Q", "1♣ > 1♥ > 1♠ > 3♠": "DxL", "1♣ > 1♥ > 1♠ > 4♠": "-Be", "1♣ > 1♥ > 1♠ > 2♥": "j-N", "1♣ > 1♥ > 1♠ > 2♣": "TPz", "1♣ > 1♥ > 1♠ > 2♦": "xkY", "1♦ > 1♥ > 1♠ > 1SA": "YnG", "1♦ > 1♥ > 1♠ > 2♠": "31Q", "1♦ > 1♥ > 1♠ > 3♠": "DxL", "1♦ > 1♥ > 1♠ > 4♠": "-Be", "1♦ > 1♥ > 1♠ > 2♥": "j-N", "1♦ > 1♥ > 1♠ > 2♣": "TPz", "1♦ > 1♥ > 1♠ > 2♦": "xkY", "1♣ > 2♥ > pas": "gCY", "1♣ > 2♥ > 3♥": "S0x", "1♣ > 2♥ > 4♥": "RDq", "1♣ > 2♥ > 3♥ > pas": "y2l", "1♣ > 2♥ > 3♥ > 4♥": "mIM", "1♣ > 2♠ > pas": "PJP", "1♣ > 2♠ > 3♠": "S0x", "1♣ > 2♠ > 4♠": "RDq", "1♣ > 2♠ > 3♠ > pas": "y2l", "1♣ > 2♠ > 3♠ > 4♠": "mIM", "1♦ > 2♥ > pas": "gCY", "1♦ > 2♥ > 3♥": "S0x", "1♦ > 2♥ > 4♥": "RDq", "1♦ > 2♥ > 3♥ > pas": "y2l", "1♦ > 2♥ > 3♥ > 4♥": "mIM", "1♦ > 2♠ > pas": "PJP", "1♦ > 2♠ > 3♠": "S0x", "1♦ > 2♠ > 4♠": "RDq", "1♦ > 2♠ > 3♠ > pas": "y2l", "1♦ > 2♠ > 3♠ > 4♠": "mIM", "1♥ > 1SA > 2♣ > pas": "NdF", "1♥ > 1SA > 2♣ > 2♥": "-jC", "1♥ > 1SA > 2♣ > 2SA": "7QC", "1♥ > 1SA > 2♣ > 3♣": "dm-", "1♥ > 1SA > 2♦ > pas": "xO-", "1♥ > 1SA > 2♦ > 2♥": "xSK", "1♥ > 1SA > 2♦ > 2SA": "1r1", "1♥ > 1SA > 2♦ > 3♦": "PBs", "1♠ > 1SA > 2♣ > pas": "NdF", "1♠ > 1SA > 2♣ > 2♠": "H1p", "1♠ > 1SA > 2♣ > 2SA": "7QC", "1♠ > 1SA > 2♣ > 3♣": "dm-", "1♠ > 1SA > 2♦ > pas": "xO-", "1♠ > 1SA > 2♦ > 2♠": "WCM", "1♠ > 1SA > 2♦ > 2SA": "1r1", "1♠ > 1SA > 2♦ > 3♦": "PBs", "1♠ > 1SA > 2♥ > pas": "a0f", "1♠ > 1SA > 2♥ > 2♠": "CdU", "1♠ > 1SA > 2♥ > 2SA": "UWB", "1♠ > 1SA > 2♥ > 3♥": "AW5", "1♣ > 1SA > 2SA > pas": "3b3", "1♣ > 1SA > 2SA > 3SA": "yLb", "1♦ > 1SA > 2SA > pas": "3b3", "1♦ > 1SA > 2SA > 3SA": "yLb", "1♥ > 1SA > 2SA > pas": "3b3", "1♥ > 1SA > 2SA > 3SA": "yLb", "1♠ > 1SA > 2SA > pas": "3b3", "1♠ > 1SA > 2SA > 3SA": "yLb", "1♣ > 1SA > pas": "Vp-", "1♣ > 1SA > 2♣": "zl3", "1♣ > 1SA > 3♣": "TKb", "1♣ > 1SA > 2SA": "luC", "1♣ > 1SA > 2♦": "CnX", "1♣ > 1SA > 2♥": "EH5", "1♣ > 1SA > 2♠": "4DF", "1♣ > 2SA > pas": "3I-", "1♣ > 2SA > 3SA": "tcT", "1♣ > 1♥ > 2♣ > pas": "xKX", "1♣ > 1♥ > 2♣ > 2SA": "2JF", "1♣ > 1♥ > 2♣ > 3SA": "z4i", "1♣ > 1♥ > 2♣ > 2SA > pas": "jgh", "1♣ > 1♥ > 2♣ > 2SA > 3SA": "Inm", "1♣ > 1♠ > 2♣ > pas": "4ZP", "1♣ > 1♠ > 2♣ > 2SA": "2JF", "1♣ > 1♠ > 2♣ > 3SA": "z4i", "1♣ > 1♠ > 2♣ > 2SA > pas": "jgh", "1♣ > 1♠ > 2♣ > 2SA > 3SA": "Inm", "1♣ > 1♥ > 1♠ > 1SA > pas": "PVj", "1♣ > 1♥ > 1♠ > 1SA > 2SA": "z8_", "1♣ > 1♥ > 1♠ > 1SA > 2♣": "zl3", "1♣ > 1♥ > 1♠ > 1SA > 3♣": "TKb", "1♣ > 1♥ > 1♠ > 1SA > 2SA > pas": "y2l", "1♣ > 1♥ > 1♠ > 1SA > 2SA > 3SA": "mIM", "1♦ > 1SA > pas": "Vp-", "1♦ > 1SA > 2♦": "D4R", "1♦ > 1SA > 3♦": "pd1", "1♦ > 1SA > 2SA": "luC", "1♦ > 1SA > 2♥": "2AD", "1♦ > 1SA > 2♠": "yjh", "1♦ > 2SA > pas": "3I-", "1♦ > 2SA > 3SA": "tcT", "1♦ > 1♥ > 2♦ > pas": "xKX", "1♦ > 1♥ > 2♦ > 2SA": "2JF", "1♦ > 1♥ > 2♦ > 3SA": "z4i", "1♦ > 1♥ > 2♦ > 2SA > pas": "jgh", "1♦ > 1♥ > 2♦ > 2SA > 3SA": "Inm", "1♦ > 1♠ > 2♦ > pas": "4ZP", "1♦ > 1♠ > 2♦ > 2SA": "2JF", "1♦ > 1♠ > 2♦ > 3SA": "z4i", "1♦ > 1♠ > 2♦ > 2SA > pas": "jgh", "1♦ > 1♠ > 2♦ > 2SA > 3SA": "Inm", "1♦ > 1♥ > 1♠ > 1SA > pas": "gJQ", "1♦ > 1♥ > 1♠ > 1SA > 2SA": "z8_", "1♦ > 1♥ > 1♠ > 1SA > 2♦": "D4R", "1♦ > 1♥ > 1♠ > 1SA > 3♦": "pd1", "1♦ > 1♥ > 1♠ > 1SA > 2SA > pas": "y2l", "1♦ > 1♥ > 1♠ > 1SA > 2SA > 3SA": "mIM", "2SA > 5SA > pas": "Ie1", "2SA > 5SA > 6SA": "At9", "1♣ > 1♥ > 3♥ > pas": "tlv", "1♣ > 1♥ > 3♥ > 4♥": "MWU", "1♣ > 1♠ > 3♠ > pas": "tlv", "1♣ > 1♠ > 3♠ > 4♠": "MWU", "1♦ > 1♥ > 3♥ > pas": "tlv", "1♦ > 1♥ > 3♥ > 4♥": "MWU", "1♦ > 1♠ > 3♠ > pas": "tlv", "1♦ > 1♠ > 3♠ > 4♠": "MWU", "1♥ > 1♠ > 3♠ > pas": "tlv", "1♥ > 1♠ > 3♠ > 4♠": "MWU", "1♣ > 1♥ > 2SA > 5SA > pas": "gTx", "1♣ > 1♥ > 2SA > 5SA > 6SA": "e7b", "1♣ > 1♠ > 2SA > 5SA > pas": "gTx", "1♣ > 1♠ > 2SA > 5SA > 6SA": "e7b", "1♦ > 1♥ > 2SA > 5SA > pas": "gTx", "1♦ > 1♥ > 2SA > 5SA > 6SA": "e7b", "1♦ > 1♠ > 2SA > 5SA > pas": "gTx", "1♦ > 1♠ > 2SA > 5SA > 6SA": "e7b", "1♣ > 1♥ > 1SA > 2♣ > 2♦": "hZE", "1♣ > 1♠ > 1SA > 2♣ > 2♦": "hZE", "1♦ > 1♥ > 1SA > 2♣ > 2♦": "hZE", "1♦ > 1♠ > 1SA > 2♣ > 2♦": "hZE", "1♣ > 1♥ > 1♠ > 2♣ > 2♦": "hZE", "1♣ > 1♥ > 1♠ > 2♦ > 2♥": "keR", "1♣ > 1♥ > 1♠ > 2♦ > 2SA": "OuR", "1♣ > 1♥ > 1♠ > 2♦ > 2SA > 3♥": "tof", "1♣ > 1♥ > 1♠ > 2♦ > 2SA > 3SA": "xyc", "1♣ > 1♥ > 1♠ > 2♦ > 2SA > 3♣": "_lS", "1♣ > 1♥ > 1♠ > 2♦ > 2SA > 3♦": "tKG", "1♣ > 1♥ > 1♠ > 2♣ > 2♦ > 2♥": "kR3", "1♣ > 1♥ > 1♠ > 2♣ > 2♦ > 2SA": "pkE", "1♣ > 1♥ > 1♠ > 2♣ > 2♦ > 3♣": "Uhw", "1♣ > 1♥ > 1♠ > 2♣ > 2♦ > 3♦": "Rqe", "1♦ > 1♥ > 1♠ > 2♣ > 2♦": "hZE", "1♦ > 1♥ > 1♠ > 2♦ > 2♥": "keR", "1♦ > 1♥ > 1♠ > 2♦ > 2SA": "OuR", "1♦ > 1♥ > 1♠ > 2♦ > 2SA > 3♥": "tof", "1♦ > 1♥ > 1♠ > 2♦ > 2SA > 3SA": "xyc", "1♦ > 1♥ > 1♠ > 2♦ > 2SA > 3♣": "_lS", "1♦ > 1♥ > 1♠ > 2♦ > 2SA > 3♦": "tKG", "1♦ > 1♥ > 1♠ > 2♣ > 2♦ > 2♥": "kR3", "1♦ > 1♥ > 1♠ > 2♣ > 2♦ > 2SA": "pkE", "1♦ > 1♥ > 1♠ > 2♣ > 2♦ > 3♣": "Uhw", "1♦ > 1♥ > 1♠ > 2♣ > 2♦ > 3♦": "Rqe", "1SA > 2♣ > 3♣ > 3SA": "Emd", "1SA > 2♣ > 3♣ > 4♥": "Zlk", "1SA > 2♣ > 3♥ > 3SA": "Emd", "1SA > 2♣ > 3♥ > 4♥": "Zlk", "1SA > 2♣ > 3♦ > 3SA": "U6q", "1SA > 2♣ > 3♦ > 4♠": "GAx", "1SA > 2♣ > 3♠ > 3SA": "U6q", "1SA > 2♣ > 3♠ > 4♠": "GAx", "2SA > 3♥ > 4♠": "yh-", "2SA > 3♥ > 3♠": "fIl", "2SA > 3♠ > 4♣": "I3l", "2♣ > 2♥ > pas": "Ny3", "2♣ > 2♠ > pas": "Ny3", "(1♣) > dbl": "Lui", "(1♣) > 1SA": "uY6", "(1♣) > 2♣": "yJc", "(1♣) > 2SA": "Q7J", "(1♣) > 1♦": "l8h", "(1♣) > 1♥": "3an", "(1♣) > 1♠": "_sH", "(1♦) > dbl": "Lui", "(1♦) > 1SA": "_Yb", "(1♦) > 2♦": "yJc", "(1♦) > 2SA": "Q7J", "(1♦) > 2♣": "qsg", "(1♦) > 1♥": "3an", "(1♦) > 1♠": "_sH", "(1♥) > dbl": "Lui", "(1♥) > 1SA": "9pt", "(1♥) > 2♥": "y5y", "(1♥) > 2SA": "lBY", "(1♥) > 2♣": "qsg", "(1♥) > 2♦": "u1W", "(1♥) > 1♠": "_sH", "(1♠) > dbl": "Lui", "(1♠) > 1SA": "LEJ", "(1♠) > 2♠": "YeQ", "(1♠) > 2SA": "lBY", "(1♠) > 2♣": "qsg", "(1♠) > 2♦": "u1W", "(1♠) > 2♥": "siA", "(1SA sterk) > 2♣": "87V", "(1SA sterk) > 2♦": "vCb", "(1SA sterk) > 2♥": "HGo", "(1SA sterk) > 2♠": "XHZ", "(1SA sterk) > 2SA": "AHG", "(1SA sterk) > dbl": "iDm", "(1SA sterk) > pas": "zEU", "(2♦ zwak) > dbl": "NC9", "(2♦ zwak) > 2SA": "n_Y", "(2♦ zwak) > 3♣": "VL9", "(2♦ zwak) > 4♦": "YTN", "(2♦ zwak) > 2♥": "Cnc", "(2♦ zwak) > 3♥": "7Qz", "(2♦ zwak) > 2♠": "ZA6", "(2♦ zwak) > 3♠": "hKh", "(2♥) > dbl": "NC9", "(2♥) > 2SA": "n_Y", "(2♥) > 3♣": "VL9", "(2♥) > 3♦": "a2W", "(2♥) > 4♣": "9tC", "(2♥) > 4♦": "sug", "(2♥) > 4♥": "f6m", "(2♥) > 2♠": "ZA6", "(2♥) > 3♠": "hKh", "(2♠) > dbl": "NC9", "(2♠) > 2SA": "n_Y", "(2♠) > 3♣": "VL9", "(2♠) > 3♦": "a2W", "(2♠) > 3♥": "td_", "(2♠) > 4♣": "XBU", "(2♠) > 4♦": "DE_", "(2♠) > 4♠": "f6m", "(1♣) > dbl > 1♦": "BPz", "(1♣) > dbl > 1♥": "BPz", "(1♣) > dbl > 1♠": "BPz", "(1♦) > dbl > 2♣": "BPz", "(1♦) > dbl > 1♥": "BPz", "(1♦) > dbl > 1♠": "BPz", "(1♥) > dbl > 2♣": "BPz", "(1♥) > dbl > 2♦": "BPz", "(1♥) > dbl > 1♠": "BPz", "(1♠) > dbl > 2♣": "BPz", "(1♠) > dbl > 2♦": "BPz", "(1♠) > dbl > 2♥": "BPz", "(1♣) > 1SA > 2♦": "Bax", "(1♣) > 1SA > 2♥": "KYY", "(1♦) > 1SA > 2♣": "Bax", "(1♦) > 1SA > 2♥": "KYY", "(1♥) > 1SA > 2♠": "Bax", "(1♥) > 1SA > 2♣": "KYY", "(1♠) > 1SA > 2♥": "Bax", "(1♠) > 1SA > 2♣": "KYY", "(1SA sterk) > 2♣ > 2♥": "xMZ", "(1SA sterk) > 2♣ > 2♠": "N4c", "(1SA sterk) > 2♣ > 2♦": "egk", "(1SA sterk) > 2♣ > 3♥": "kv8", "(1SA sterk) > 2♣ > 3♠": "zrq", "(1SA sterk) > 2♦ > 2♥": "L8d", "(1SA sterk) > 2♦ > 2♠": "lOX", "(1SA sterk) > 2♦ > 2SA": "Dqo", "(1SA sterk) > 2♥ > pas": "swF", "(1SA sterk) > 2♥ > 3♥": "n49", "(1SA sterk) > 2♥ > 2SA": "dsx", "(1SA sterk) > 2♥ > 3♣": "EWR", "(1SA sterk) > 2♠ > pas": "Ptu", "(1SA sterk) > 2♠ > 3♠": "_Ce", "(1SA sterk) > 2♠ > 2SA": "dsx", "(1SA sterk) > 2♠ > 3♣": "7xn", "(1SA sterk) > 2SA > 3♣": "Uxb", "(1SA sterk) > 2SA > 3♦": "VFi", "(2♦ zwak) > dbl > 2♥": "TZ8", "(2♦ zwak) > dbl > 2♠": "6hX", "(2♦ zwak) > dbl > 2SA": "n-e", "(2♦ zwak) > dbl > 3♣": "vOf", "(2♦ zwak) > dbl > 3♥": "9Fs", "(2♦ zwak) > dbl > 3♠": "Bkq", "(2♦ zwak) > dbl > 3SA": "kba", "(2♦ zwak) > dbl > 2SA > 3♣": "JC-", "(2♦ zwak) > dbl > 2SA > 3♣ > pas": "-yN", "(2♦ zwak) > dbl > 2SA > 3♣ > 3SA": "Xrk", "(2♦ zwak) > 2♥ > pas": "iHf", "(2♦ zwak) > 2♥ > 2SA": "lO0", "(2♦ zwak) > 2♥ > 3SA": "4PX", "(2♦ zwak) > 2♠ > pas": "iHf", "(2♦ zwak) > 2♠ > 2SA": "lO0", "(2♦ zwak) > 2♠ > 3SA": "4PX", "(2♥) > dbl > 2♠": "6hX", "(2♥) > dbl > 2SA": "n-e", "(2♥) > dbl > 3♣": "vOf", "(2♥) > dbl > 3♦": "DMj", "(2♥) > dbl > 3♠": "Bkq", "(2♥) > dbl > 3SA": "V3C", "(2♥) > dbl > 2SA > 3♣": "JC-", "(2♥) > dbl > 2SA > 3♣ > pas": "-yN", "(2♥) > dbl > 2SA > 3♣ > 3♦": "BPz", "(2♥) > dbl > 2SA > 3♣ > 3SA": "VHM", "(2♥) > 2♠ > pas": "iHf", "(2♥) > 2♠ > 2SA": "lO0", "(2♥) > 2♠ > 3SA": "4PX", "(2♠) > dbl > 2SA": "n-e", "(2♠) > dbl > 3♣": "vOf", "(2♠) > dbl > 3♦": "DMj", "(2♠) > dbl > 3♥": "9Fs", "(2♠) > dbl > 3SA": "2Kv", "(2♠) > dbl > 2SA > 3♣": "JC-", "(2♠) > dbl > 2SA > 3♣ > pas": "-yN", "(2♠) > dbl > 2SA > 3♣ > 3♦": "BPz", "(2♠) > dbl > 2SA > 3♣ > 3♥": "BPz", "(2♠) > dbl > 2SA > 3♣ > 3SA": "noM", "3SA > 4♣": "fry", "1♣ > 2♣ > 3♣": "SoS", "1♦ > 2♦ > 3♣": "g9i", "1♦ > 2♦ > 3♦": "SoS", "1♣ > 1♥ > 2SA > 3♣": "3Pz", "1♣ > 1♥ > 2SA > 5SA": "jyG", "1♣ > 1♠ > 2SA > 3♣": "Hgj", "1♣ > 1♠ > 2SA > 5SA": "jyG", "1♦ > 1♥ > 2SA > 3♣": "3Pz", "1♦ > 1♥ > 2SA > 5SA": "jyG", "1♦ > 1♠ > 2SA > 3♣": "Hgj", "1♦ > 1♠ > 2SA > 5SA": "jyG", "1♠ > 2♥ > 2SA": "czm", "1♠ > 2♥ > 3SA": "F4G", "1SA > 2♠ > 2SA > 3♣": "GEe", "1SA > 2♠ > 2SA > 3SA": "7qy", "1SA > 2SA > 3♣ > 3♦": "Ko-", "1SA > 2SA > 3♣ > 3SA": "oVp", "2♣ > 2♦ > 2SA": "nL0", "2♣ > 2♦ > 3♣": "Z3B", "2♣ > 2♦ > 3♦": "g44", "2♣ > 2♦ > 3♥": "Ran", "2♣ > 2♦ > 3♠": "vAW", "2♣ > 2♦ > 4♣": "v43", "2♣ > 2♦ > 4♦": "_FA", "2♣ > 2♦ > 4♥": "Z2n", "2♣ > 2♦ > 4♠": "5X7", "2♣ > 2♥ > 2SA": "nL0", "2♣ > 2♥ > 3♣": "Z3B", "2♣ > 2♥ > 3♦": "g44", "2♣ > 2♥ > 3♥": "Ran", "2♣ > 2♥ > 3♠": "vAW", "2♣ > 2♥ > 4♣": "v43", "2♣ > 2♥ > 4♦": "_FA", "2♣ > 2♥ > 4♥": "Z2n", "2♣ > 2♥ > 4♠": "5X7", "2♣ > 2♠ > 2SA": "nL0", "2♣ > 2♠ > 3♣": "Z3B", "2♣ > 2♠ > 3♦": "g44", "2♣ > 2♠ > 3♥": "Ran", "2♣ > 2♠ > 3♠": "vAW", "2♣ > 2♠ > 4♣": "v43", "2♣ > 2♠ > 4♦": "_FA", "2♣ > 2♠ > 4♥": "Z2n", "2♣ > 2♠ > 4♠": "5X7", "2♦ > 2♥ > 2SA": "8Mq", "2♦ > 2♥ > 3♣": "0Br", "2♦ > 2♥ > 3♦": "vg7", "2♦ > 2♥ > 3♥": "IIu", "2♦ > 2♥ > 3♠": "PaL", "2♦ > 2♥ > 3SA": "zyV", "2♦ > 2♥ > 4♣": "LA_", "2♦ > 2♥ > 4♦": "It2", "2♦ > 2SA > 3SA": "q3V", "2♦ > 2SA > 4♣": "0Br", "2♦ > 2SA > 4♦": "vg7", "2♦ > 2SA > 4♥": "9dW", "2♦ > 2SA > 4♠": "F-z", "2♥ > 3♥": "pQ0", "2♥ > 3♠": "U7i", "2♥ > 4♥": "Niu", "2♠ > 3♠": "VMm", "2♠ > 4♥": "grf", "2♠ > 4♠": "7xh", "1♣ > 1♥ > 2♣ > 2♥": "ejk", "1♣ > 1♠ > 2♣ > 2♠": "g68", "1♦ > 1♥ > 2♦ > 2♥": "ejk", "1♦ > 1♠ > 2♦ > 2♠": "g68", "2SA > 3♠ > 4♣ > 4♥ > 4SA": "iPZ", "2SA > 3♠ > 4♣ > 4♥ > 5♣": "epK", "2SA > 3♠ > 4♣ > 4♥ > 6♣": "L1L", "1SA > 2♣ > 3♣ > 3♥": "beD", "1SA > 2♣ > 3♦ > 3♠": "sxK", "1SA > 2♣ > 3♥ > pas": "beD", "1SA > 2♣ > 3♠ > pas": "sxK", "(1♣) > 2♦": "gg8", "(1♣) > 2♥": "OSv", "(1♣) > 2♠": "23t", "(1♣) > 1SA > 3SA": "szm", "(1♣) > 1SA > 2SA": "arc", "(1♣) > 2♦ > 3♦": "f05", "(1♣) > 2♥ > 3♥": "f05", "(1♣) > 2♥ > 4♥": "mMS", "(1♣) > 2♠ > 3♠": "f05", "(1♣) > 2♠ > 4♠": "mMS", "(1♦) > 2♥": "OSv", "(1♦) > 2♠": "23t", "(1♦) > 1SA > 3SA": "1mu", "(1♦) > 1SA > 2SA": "ayA", "(1♦) > 2♥ > 3♥": "f05", "(1♦) > 2♥ > 4♥": "mMS", "(1♦) > 2♠ > 3♠": "f05", "(1♦) > 2♠ > 4♠": "mMS", "(1♥) > 2♠": "Tui", "(1♥) > 1SA > 3SA": "sda", "(1♥) > 1SA > 2SA": "pmd", "(1♠) > 1SA > 3SA": "myz", "(1♠) > 1SA > 2SA": "dNl", "(1SA zwak) > pas": "Ns3", "(1SA zwak) > 2♣": "qsg", "(1SA zwak) > 2♦": "u1W", "(1SA zwak) > 2♥": "siA", "(1SA zwak) > 2♠": "eI6", "(2♦ zwak) > 3♦": "nC6", "(2♦ zwak) > 4♣": "6Qt", "(2♦ zwak) > 4♥": "syy", "(2♦ zwak) > 4♠": "syy", "(2♦ zwak) > dbl > 3♦": "iQ5", "(2♥) > 3♥": "N3r", "(2♥) > 4♠": "syy", "(2♥) > dbl > 3♥": "iQ5", "(2♠) > 3♠": "w6e", "(2♠) > 4♥": "syy", "(2♠) > dbl > 3♠": "iQ5", "(2♦ Multi) > pas": "_T7", "(2♦ Multi) > 2♥": "kOy", "(2♦ Multi) > 2♠": "jv8", "(2♦ Multi) > 2SA": "Iio", "(2♦ Multi) > 3♣": "SN0", "(2♦ Multi) > 3♦": "Zu1", "(2♦ Multi) > 3♥": "GT5", "(2♦ Multi) > 3♠": "o9F", "(3 in een kleur) > pas": "ZpP", "(3 in een kleur) > 3SA": "sNv", "(1♣) > 1SA > 2SA > pas": "NB7", "(1♣) > 1SA > 2SA > 3SA": "XcM", "(1♦) > 1SA > 2SA > pas": "NB7", "(1♦) > 1SA > 2SA > 3SA": "XcM", "(1♥) > 1SA > 2SA > pas": "NB7", "(1♥) > 1SA > 2SA > 3SA": "XcM", "(1♠) > 1SA > 2SA > pas": "NB7", "(1♠) > 1SA > 2SA > 3SA": "XcM", "(1♣) > dbl > (2♣) > 2♥": "pTY", "(1♣) > dbl > (2♣) > 2♠": "F2e", "(1♦) > dbl > (2♦) > 2♥": "pTY", "(1♦) > dbl > (2♦) > 2♠": "F2e", "(1♥) > dbl > (2♥) > 2♠": "yp5", "(1♠) > dbl > (2♠) > 3♥": "J-c", "(1♣) > dbl > 2♦": "7xd", "(1♣) > dbl > 2♥": "7xd", "(1♣) > dbl > 2♠": "7xd", "(1♣) > dbl > 2♣": "-Yz", "(1♦) > dbl > 3♣": "7xd", "(1♦) > dbl > 2♥": "7xd", "(1♦) > dbl > 2♠": "7xd", "(1♦) > dbl > 2♦": "-Yz", "(1♥) > dbl > 3♣": "7xd", "(1♥) > dbl > 3♦": "7xd", "(1♥) > dbl > 2♠": "7xd", "(1♥) > dbl > 2♥": "-Yz", "(1♠) > dbl > 3♣": "7xd", "(1♠) > dbl > 3♦": "7xd", "(1♠) > dbl > 3♥": "7xd", "(1♠) > dbl > 2♠": "-Yz", "(1♣) > 1♦ > 2♦": "1FT", "(1♣) > 1♦ > 2♣": "4nG", "(1♣) > 1♦ > 1♥": "cEn", "(1♣) > 1♦ > 1♠": "cEn", "(1♣) > 1♥ > 2♥": "1FT", "(1♣) > 1♥ > 2♣": "4nG", "(1♣) > 1♥ > 2♦": "cEn", "(1♣) > 1♥ > 1♠": "cEn", "(1♣) > 1♠ > 2♠": "1FT", "(1♣) > 1♠ > 2♣": "4nG", "(1♣) > 1♠ > 2♦": "cEn", "(1♣) > 1♠ > 2♥": "cEn", "(1♦) > 1♥ > 2♥": "1FT", "(1♦) > 1♥ > 2♦": "4nG", "(1♦) > 1♥ > 2♣": "cEn", "(1♦) > 1♥ > 1♠": "cEn", "(1♦) > 1♠ > 2♠": "1FT", "(1♦) > 1♠ > 2♦": "4nG", "(1♦) > 1♠ > 2♣": "cEn", "(1♦) > 1♠ > 2♥": "cEn", "(1♥) > 1♠ > 2♠": "1FT", "(1♥) > 1♠ > 2♥": "4nG", "(1♥) > 1♠ > 2♣": "cEn", "(1♥) > 1♠ > 2♦": "cEn", "(1♣) > 1SA > 2♣": "JUO", "(1♦) > 1SA > 2♦": "das", "(1♥) > 1SA > 2♥": "T7m", "(1♠) > 1SA > 2♠": "l6o", "(2♦ zwak) > 2♥ > 3♥": "tZD", "(2♦ zwak) > 2♥ > 3♦": "vY9", "(2♦ zwak) > 2♥ > 3♣": "cEb", "(2♦ zwak) > 2♥ > 2♠": "cEb", "(2♦ zwak) > 2♠ > 3♠": "W-M", "(2♦ zwak) > 2♠ > 3♦": "vY9", "(2♦ zwak) > 2♠ > 3♣": "meA", "(2♦ zwak) > 2♠ > 3♥": "meA", "(2♥) > 2♠ > 3♠": "W-M", "(2♥) > 2♠ > 3♥": "vY9", "(2♥) > 2♠ > 3♣": "meA", "(2♥) > 2♠ > 3♦": "meA"};
const plek={"1♥": [["twee", "gewoonopen", ""]], "1♠": [["twee", "gewoonopen", ""]], "2♣": [["twee", "tweeklaver", "tweeklaver"]], "2♦": [["twee", "multi", "multi"]], "2♥": [["twee", "strict", "strict"]], "2♠": [["twee", "strict", "strict"]], "3♥": [["twee", "gewoonopen", ""]], "3♠": [["twee", "gewoonopen", ""]], "1SA > 2♣": [["sa", "stayman", "stayman"]], "1SA > 2♦": [["sa", "jacoby", "jacoby"]], "1SA > 2♥": [["sa", "jacoby", "jacoby"]], "1SA > 2♠": [["sa", "minor", "minor"]], "1SA > 2SA": [["sa", "minor", "minor"]], "1SA > 3♣": [["sa", "niemeijer", "niemeijer"]], "1SA > 3♦": [["sa", "tweehoog", ""]], "1SA > 3♥": [["sa", "tweehoog", ""]], "1SA > pas": [["sa", "gewoon1sa", ""]], "1SA > 3SA": [["sa", "gewoon1sa", ""]], "1SA > 4SA": [["sa", "gewoon1sa", ""], ["sa", "kwant", "azen"]], "1SA > 6SA": [["sa", "gewoon1sa", ""], ["sa", "kwant", "azen"]], "1SA > 2♣ > 3♣": [["sa", "stayman", "stayman"]], "1SA > 2♣ > 3♥": [["sa", "stayman", "stayman"]], "1SA > 2♣ > 3♦": [["sa", "stayman", "stayman"]], "1SA > 2♣ > 3♠": [["sa", "stayman", "stayman"]], "1SA > 2♣ > 2♥": [["sa", "stayman", "stayman"]], "1SA > 2♣ > 2♠": [["sa", "stayman", "stayman"]], "1SA > 2♣ > 2♦": [["sa", "stayman", "stayman"]], "1SA > 2♣ > 2♦ > pas": [["sa", "stayman", "stayman"]], "1SA > 2♣ > 2♦ > 2♥": [["sa", "stayman", "stayman"]], "1SA > 2♣ > 2♦ > 2♠": [["sa", "stayman", "stayman"]], "1SA > 2♣ > 2♦ > 2SA": [["sa", "stayman", "stayman"]], "1SA > 2♣ > 2♦ > 3♥": [["sa", "stayman", "stayman"]], "1SA > 2♣ > 2♦ > 3♠": [["sa", "stayman", "stayman"]], "1SA > 2♣ > 2♥ > pas": [["sa", "stayman", "stayman"]], "1SA > 2♣ > 2♥ > 2♠": [["sa", "stayman", "stayman"]], "1SA > 2♣ > 2♥ > 2SA": [["sa", "stayman", "stayman"]], "1SA > 2♣ > 2♥ > 3♥": [["sa", "stayman", "stayman"]], "1SA > 2♣ > 2♥ > 4♥": [["sa", "stayman", "stayman"]], "1SA > 2♣ > 2♠ > pas": [["sa", "stayman", "stayman"]], "1SA > 2♣ > 2♠ > 2SA": [["sa", "stayman", "stayman"]], "1SA > 2♣ > 2♠ > 3♠": [["sa", "stayman", "stayman"]], "1SA > 2♣ > 2♠ > 4♠": [["sa", "stayman", "stayman"]], "1SA > 2♣ > 2♦ > 2SA > pas": [["sa", "stayman", "stayman"]], "1SA > 2♣ > 2♦ > 2SA > 3SA": [["sa", "stayman", "stayman"]], "1SA > 2♣ > 2♥ > 2SA > pas": [["sa", "stayman", "stayman"]], "1SA > 2♣ > 2♥ > 2SA > 3SA": [["sa", "stayman", "stayman"]], "1SA > 2♣ > 2♠ > 2SA > pas": [["sa", "stayman", "stayman"]], "1SA > 2♣ > 2♠ > 2SA > 3SA": [["sa", "stayman", "stayman"]], "1SA > 2♣ > 2♥ > 2♠ > 2SA": [["sa", "stayman", "stayman"]], "1SA > 2♣ > 2♥ > 2♠ > 3SA": [["sa", "stayman", "stayman"]], "1SA > 2♣ > 2♥ > 2♠ > pas": [["sa", "stayman", "stayman"]], "1SA > 2♣ > 2♥ > 2♠ > 4♠": [["sa", "stayman", "stayman"]], "1SA > 2♦ > 3♥": [["sa", "jacoby", "jacoby"]], "1SA > 2♦ > 2♥": [["sa", "jacoby", "jacoby"]], "1SA > 2♦ > 2♥ > pas": [["sa", "jacoby", "jacoby"]], "1SA > 2♦ > 2♥ > 2SA": [["sa", "jacoby", "jacoby"]], "1SA > 2♦ > 2♥ > 3SA": [["sa", "jacoby", "jacoby"]], "1SA > 2♦ > 2♥ > 3♥": [["sa", "jacoby", "jacoby"]], "1SA > 2♦ > 2♥ > 4♥": [["sa", "jacoby", "jacoby"]], "1SA > 2♥ > 3♠": [["sa", "jacoby", "jacoby"]], "1SA > 2♥ > 2♠": [["sa", "jacoby", "jacoby"]], "1SA > 2♥ > 2♠ > pas": [["sa", "jacoby", "jacoby"]], "1SA > 2♥ > 2♠ > 2SA": [["sa", "jacoby", "jacoby"]], "1SA > 2♥ > 2♠ > 3SA": [["sa", "jacoby", "jacoby"]], "1SA > 2♥ > 2♠ > 3♠": [["sa", "jacoby", "jacoby"]], "1SA > 2♥ > 2♠ > 4♠": [["sa", "jacoby", "jacoby"]], "1SA > 2♠ > 2SA": [["sa", "minor", "minor"]], "1SA > 2♠ > 3♣": [["sa", "minor", "minor"]], "1SA > 2SA > 3♣": [["sa", "minor", "minor"]], "1SA > 2SA > 3♦": [["sa", "minor", "minor"]], "1SA > 3♣ > 3♥": [["sa", "niemeijer", "niemeijer"]], "1SA > 3♣ > 3♠": [["sa", "niemeijer", "niemeijer"]], "1SA > 3♣ > 3♦": [["sa", "niemeijer", "niemeijer"]], "1SA > 3♣ > 3SA": [["sa", "niemeijer", "niemeijer"]], "1SA > 3♣ > 3♦ > 3♥": [["sa", "niemeijer", "niemeijer"]], "1SA > 3♣ > 3♦ > 3♠": [["sa", "niemeijer", "niemeijer"]], "1SA > 3♣ > 3♦ > 4♦": [["sa", "niemeijer", "niemeijer"]], "1SA > 3♣ > 3♦ > 3SA": [["sa", "niemeijer", "niemeijer"]], "2SA > 3♣ > 3♥": [["sa", "niemeijer", "niemeijer"], ["sa", "sa2", "sa2"]], "2SA > 3♣ > 3♠": [["sa", "niemeijer", "niemeijer"], ["sa", "sa2", "sa2"]], "2SA > 3♣ > 3♦": [["sa", "niemeijer", "niemeijer"], ["sa", "sa2", "sa2"]], "2SA > 3♣ > 3SA": [["sa", "niemeijer", "niemeijer"], ["sa", "sa2", "sa2"]], "2SA > 3♣ > 3♦ > 3♥": [["sa", "niemeijer", "niemeijer"], ["sa", "sa2", "sa2"]], "2SA > 3♣ > 3♦ > 3♠": [["sa", "niemeijer", "niemeijer"], ["sa", "sa2", "sa2"]], "2SA > 3♣ > 3♦ > 4♦": [["sa", "niemeijer", "niemeijer"], ["sa", "sa2", "sa2"]], "2SA > 3♣ > 3♦ > 3SA": [["sa", "niemeijer", "niemeijer"], ["sa", "sa2", "sa2"]], "2SA > pas": [["sa", "sa2", "sa2"]], "2SA > 3♣": [["sa", "niemeijer", "niemeijer"], ["sa", "sa2", "sa2"]], "2SA > 3♦": [["sa", "jacoby", "jacoby"], ["sa", "sa2", "sa2"]], "2SA > 3♥": [["sa", "jacoby", "jacoby"], ["sa", "sa2", "sa2"]], "2SA > 3♠": [["sa", "sa2", "sa2"]], "2SA > 3SA": [["sa", "sa2", "sa2"]], "2SA > 4♣": [["sa", "sa2", "sa2"]], "2SA > 4♦": [["sa", "sa2", "sa2"]], "2SA > 4♥": [["sa", "sa2", "sa2"]], "2SA > 5SA": [["sa", "sa2", "sa2"]], "2SA > 4SA": [["sa", "sa2", "sa2"]], "2SA > 3♠ > 4♣ > pas": [["sa", "sa2", "sa2"]], "2SA > 3♠ > 4♣ > 4♦": [["sa", "sa2", "sa2"]], "2SA > 3♠ > 4♣ > 4♥": [["sa", "sa2", "sa2"]], "2SA > 3♠ > 4♣ > 4SA": [["sa", "sa2", "sa2"]], "2SA > 3♦ > 4♥": [["sa", "jacoby", "jacoby"], ["sa", "sa2", "sa2"]], "2SA > 3♦ > 3♥": [["sa", "jacoby", "jacoby"], ["sa", "sa2", "sa2"]], "1♣ > 1♥": [["laag", "walsh", "walsh"]], "1♣ > 1♠": [["laag", "walsh", "walsh"]], "1♣ > 2♥": [["laag", "gewoonlaag", ""]], "1♣ > 2♠": [["laag", "gewoonlaag", ""]], "1♣ > 1♦": [["laag", "walsh", "walsh"]], "1♣ > 2♦": [["laag", "gewoonlaag", ""]], "1♣ > 1SA": [["laag", "gewoonlaag", ""]], "1♣ > 3SA": [["laag", "gewoonlaag", ""]], "1♣ > 2SA": [["laag", "gewoonlaag", ""]], "1♣ > 2♣": [["laag", "inverted", "inverted"]], "1♣ > 3♣": [["laag", "inverted", "inverted"]], "1♦ > 1♥": [["laag", "gewoonlaag", ""]], "1♦ > 1♠": [["laag", "gewoonlaag", ""]], "1♦ > 2♥": [["laag", "gewoonlaag", ""]], "1♦ > 2♠": [["laag", "gewoonlaag", ""]], "1♦ > 2♣": [["laag", "gewoonlaag", ""]], "1♦ > 1SA": [["laag", "gewoonlaag", ""]], "1♦ > 2SA": [["laag", "gewoonlaag", ""]], "1♦ > 3SA": [["laag", "gewoonlaag", ""]], "1♦ > 3♣": [["laag", "gewoonlaag", ""]], "1♦ > 2♦": [["laag", "inverted", "inverted"]], "1♦ > 3♦": [["laag", "inverted", "inverted"]], "1♣ > 2♣ > 2SA": [["laag", "invertedna", "inverted"]], "1♣ > 2♣ > 2♦": [["laag", "invertedna", "inverted"]], "1♣ > 2♣ > 2♥": [["laag", "invertedna", "inverted"]], "1♣ > 2♣ > 2♠": [["laag", "invertedna", "inverted"]], "1♣ > 2♣ > 3♦": [["laag", "invertedna", "inverted"]], "1♣ > 2♣ > 3♥": [["laag", "invertedna", "inverted"]], "1♣ > 2♣ > 3♠": [["laag", "invertedna", "inverted"]], "1♦ > 2♦ > 2SA": [["laag", "invertedna", "inverted"]], "1♦ > 2♦ > 2♥": [["laag", "invertedna", "inverted"]], "1♦ > 2♦ > 2♠": [["laag", "invertedna", "inverted"]], "1♦ > 2♦ > 3♥": [["laag", "invertedna", "inverted"]], "1♦ > 2♦ > 3♠": [["laag", "invertedna", "inverted"]], "1♥ > 2♣": [["hoog", "relay", "relay"]], "1♥ > 2♦": [["hoog", "relay", "relay"]], "1♥ > 2SA": [["hoog", "gewoonhoog", ""]], "1♥ > 3SA": [["hoog", "gewoonhoog", ""]], "1♥ > 3♣": [["hoog", "gewoonhoog", ""]], "1♥ > 3♦": [["hoog", "gewoonhoog", ""]], "1♥ > 1♠": [["hoog", "gewoonhoog", ""]], "1♥ > 2♠": [["hoog", "gewoonhoog", ""]], "1♥ > 1SA": [["hoog", "gewoonhoog", ""]], "1♥ > 2♥": [["hoog", "major", "major"]], "1♥ > 4♥": [["hoog", "major", "major"]], "1♥ > 3♥": [["hoog", "major", "major"]], "1♠ > 2♣": [["hoog", "relay", "relay"]], "1♠ > 2♦": [["hoog", "relay", "relay"]], "1♠ > 2SA": [["hoog", "gewoonhoog", ""]], "1♠ > 3SA": [["hoog", "gewoonhoog", ""]], "1♠ > 3♣": [["hoog", "gewoonhoog", ""]], "1♠ > 3♦": [["hoog", "gewoonhoog", ""]], "1♠ > 1SA": [["hoog", "gewoonhoog", ""]], "1♠ > 2♥": [["hoog", "gewoonhoog", ""]], "1♠ > 2♠": [["hoog", "major", "major"]], "1♠ > 4♠": [["hoog", "major", "major"]], "1♠ > 3♠": [["hoog", "major", "major"]], "1♥ > 2♥ > pas": [["hoog", "trial", "major"]], "1♥ > 2♥ > 3♥": [["hoog", "trial", "major"]], "1♥ > 2♥ > 2SA": [["hoog", "trial", "major"]], "1♥ > 2♥ > 3♣": [["hoog", "trial", "major"]], "1♥ > 2♥ > 3♦": [["hoog", "trial", "major"]], "1♥ > 2♥ > 2♠": [["hoog", "trial", "major"]], "1♥ > 2♥ > 4♥": [["hoog", "trial", "major"]], "1♥ > 2♥ > 2SA > 3♥": [["hoog", "trial", "major"]], "1♥ > 2♥ > 2SA > 4♥": [["hoog", "trial", "major"]], "1♥ > 2♥ > 3♣ > 4♥": [["hoog", "trial", "major"]], "1♥ > 2♥ > 3♣ > 3♥": [["hoog", "trial", "major"]], "1♥ > 2♥ > 3♦ > 4♥": [["hoog", "trial", "major"]], "1♥ > 2♥ > 3♦ > 3♥": [["hoog", "trial", "major"]], "1♥ > 2♥ > 2♠ > 4♥": [["hoog", "trial", "major"]], "1♥ > 2♥ > 2♠ > 3♥": [["hoog", "trial", "major"]], "1♠ > 2♠ > pas": [["hoog", "trial", "major"]], "1♠ > 2♠ > 3♠": [["hoog", "trial", "major"]], "1♠ > 2♠ > 2SA": [["hoog", "trial", "major"]], "1♠ > 2♠ > 3♣": [["hoog", "trial", "major"]], "1♠ > 2♠ > 3♦": [["hoog", "trial", "major"]], "1♠ > 2♠ > 3♥": [["hoog", "trial", "major"]], "1♠ > 2♠ > 4♠": [["hoog", "trial", "major"]], "1♠ > 2♠ > 2SA > 3♠": [["hoog", "trial", "major"]], "1♠ > 2♠ > 2SA > 4♠": [["hoog", "trial", "major"]], "1♠ > 2♠ > 3♣ > 4♠": [["hoog", "trial", "major"]], "1♠ > 2♠ > 3♣ > 3♠": [["hoog", "trial", "major"]], "1♠ > 2♠ > 3♦ > 4♠": [["hoog", "trial", "major"]], "1♠ > 2♠ > 3♦ > 3♠": [["hoog", "trial", "major"]], "1♠ > 2♠ > 3♥ > 4♠": [["hoog", "trial", "major"]], "1♠ > 2♠ > 3♥ > 3♠": [["hoog", "trial", "major"]], "1♣ > 1♥ > 1SA > 2♥": [["zonderfit", "twoway", "twoway"]], "1♣ > 1♥ > 1SA > 2♣": [["zonderfit", "twoway", "twoway"]], "1♣ > 1♥ > 1SA > 2♦": [["zonderfit", "twoway", "twoway"]], "1♣ > 1♥ > 1SA > pas": [["zonderfit", "twoway", "twoway"]], "1♣ > 1♥ > 1SA > 2♣ > 2♦ > 2♥": [["zonderfit", "twoway", "twoway"]], "1♣ > 1♥ > 1SA > 2♣ > 2♦ > 2SA": [["zonderfit", "twoway", "twoway"]], "1♣ > 1♥ > 1SA > 2♣ > 2♦ > 3♣": [["zonderfit", "twoway", "twoway"]], "1♣ > 1♥ > 1SA > 2♣ > 2♦ > 3♦": [["zonderfit", "twoway", "twoway"]], "1♣ > 1♥ > 1SA > 2♦ > 2♥": [["zonderfit", "twoway", "twoway"]], "1♣ > 1♥ > 1SA > 2♦ > 2SA": [["zonderfit", "twoway", "twoway"]], "1♣ > 1♥ > 1SA > 2♦ > 2SA > 3♥": [["zonderfit", "twoway", "twoway"]], "1♣ > 1♥ > 1SA > 2♦ > 2SA > 3SA": [["zonderfit", "twoway", "twoway"]], "1♣ > 1♥ > 1SA > 2♦ > 2SA > 3♣": [["zonderfit", "twoway", "twoway"]], "1♣ > 1♥ > 1SA > 2♦ > 2SA > 3♦": [["zonderfit", "twoway", "twoway"]], "1♣ > 1♠ > 1SA > 2♠": [["zonderfit", "twoway", "twoway"]], "1♣ > 1♠ > 1SA > 2♣": [["zonderfit", "twoway", "twoway"]], "1♣ > 1♠ > 1SA > 2♦": [["zonderfit", "twoway", "twoway"]], "1♣ > 1♠ > 1SA > pas": [["zonderfit", "twoway", "twoway"]], "1♣ > 1♠ > 1SA > 2♣ > 2♦ > 2♠": [["zonderfit", "twoway", "twoway"]], "1♣ > 1♠ > 1SA > 2♣ > 2♦ > 2SA": [["zonderfit", "twoway", "twoway"]], "1♣ > 1♠ > 1SA > 2♣ > 2♦ > 3♣": [["zonderfit", "twoway", "twoway"]], "1♣ > 1♠ > 1SA > 2♣ > 2♦ > 3♦": [["zonderfit", "twoway", "twoway"]], "1♣ > 1♠ > 1SA > 2♦ > 2♠": [["zonderfit", "twoway", "twoway"]], "1♣ > 1♠ > 1SA > 2♦ > 2SA": [["zonderfit", "twoway", "twoway"]], "1♣ > 1♠ > 1SA > 2♦ > 2SA > 3♠": [["zonderfit", "twoway", "twoway"]], "1♣ > 1♠ > 1SA > 2♦ > 2SA > 3SA": [["zonderfit", "twoway", "twoway"]], "1♣ > 1♠ > 1SA > 2♦ > 2SA > 3♣": [["zonderfit", "twoway", "twoway"]], "1♣ > 1♠ > 1SA > 2♦ > 2SA > 3♦": [["zonderfit", "twoway", "twoway"]], "1♦ > 1♥ > 1SA > 2♥": [["zonderfit", "twoway", "twoway"]], "1♦ > 1♥ > 1SA > 2♣": [["zonderfit", "twoway", "twoway"]], "1♦ > 1♥ > 1SA > 2♦": [["zonderfit", "twoway", "twoway"]], "1♦ > 1♥ > 1SA > pas": [["zonderfit", "twoway", "twoway"]], "1♦ > 1♥ > 1SA > 2♣ > 2♦ > 2♥": [["zonderfit", "twoway", "twoway"]], "1♦ > 1♥ > 1SA > 2♣ > 2♦ > 2SA": [["zonderfit", "twoway", "twoway"]], "1♦ > 1♥ > 1SA > 2♣ > 2♦ > 3♣": [["zonderfit", "twoway", "twoway"]], "1♦ > 1♥ > 1SA > 2♣ > 2♦ > 3♦": [["zonderfit", "twoway", "twoway"]], "1♦ > 1♥ > 1SA > 2♦ > 2♥": [["zonderfit", "twoway", "twoway"]], "1♦ > 1♥ > 1SA > 2♦ > 2SA": [["zonderfit", "twoway", "twoway"]], "1♦ > 1♥ > 1SA > 2♦ > 2SA > 3♥": [["zonderfit", "twoway", "twoway"]], "1♦ > 1♥ > 1SA > 2♦ > 2SA > 3SA": [["zonderfit", "twoway", "twoway"]], "1♦ > 1♥ > 1SA > 2♦ > 2SA > 3♣": [["zonderfit", "twoway", "twoway"]], "1♦ > 1♥ > 1SA > 2♦ > 2SA > 3♦": [["zonderfit", "twoway", "twoway"]], "1♦ > 1♠ > 1SA > 2♠": [["zonderfit", "twoway", "twoway"]], "1♦ > 1♠ > 1SA > 2♣": [["zonderfit", "twoway", "twoway"]], "1♦ > 1♠ > 1SA > 2♦": [["zonderfit", "twoway", "twoway"]], "1♦ > 1♠ > 1SA > pas": [["zonderfit", "twoway", "twoway"]], "1♦ > 1♠ > 1SA > 2♣ > 2♦ > 2♠": [["zonderfit", "twoway", "twoway"]], "1♦ > 1♠ > 1SA > 2♣ > 2♦ > 2SA": [["zonderfit", "twoway", "twoway"]], "1♦ > 1♠ > 1SA > 2♣ > 2♦ > 3♣": [["zonderfit", "twoway", "twoway"]], "1♦ > 1♠ > 1SA > 2♣ > 2♦ > 3♦": [["zonderfit", "twoway", "twoway"]], "1♦ > 1♠ > 1SA > 2♦ > 2♠": [["zonderfit", "twoway", "twoway"]], "1♦ > 1♠ > 1SA > 2♦ > 2SA": [["zonderfit", "twoway", "twoway"]], "1♦ > 1♠ > 1SA > 2♦ > 2SA > 3♠": [["zonderfit", "twoway", "twoway"]], "1♦ > 1♠ > 1SA > 2♦ > 2SA > 3SA": [["zonderfit", "twoway", "twoway"]], "1♦ > 1♠ > 1SA > 2♦ > 2SA > 3♣": [["zonderfit", "twoway", "twoway"]], "1♦ > 1♠ > 1SA > 2♦ > 2SA > 3♦": [["zonderfit", "twoway", "twoway"]], "2♣ > 2SA": [["twee", "tweeklaver", "tweeklaver"]], "2♣ > 2♥": [["twee", "tweeklaver", "tweeklaver"]], "2♣ > 2♠": [["twee", "tweeklaver", "tweeklaver"]], "2♣ > 2♦": [["twee", "tweeklaver", "tweeklaver"]], "2♣ > 3♣": [["twee", "tweeklaver", "tweeklaver"]], "2♣ > 3♦": [["twee", "tweeklaver", "tweeklaver"]], "2♣ > 2SA > 3♣": [["twee", "tweeklaver", "tweeklaver"]], "2♣ > 2SA > 3♦": [["twee", "tweeklaver", "tweeklaver"]], "2♣ > 2SA > 3♥": [["twee", "tweeklaver", "tweeklaver"]], "2♣ > 2SA > 3♠": [["twee", "tweeklaver", "tweeklaver"]], "2♣ > 2SA > 3SA": [["twee", "tweeklaver", "tweeklaver"]], "2♦ > 2♥": [["twee", "multi", "multi"]], "2♦ > 2♠": [["twee", "multi", "multi"]], "2♦ > 2SA": [["twee", "multi", "multi"]], "2♦ > 2♥ > pas": [["twee", "multi", "multi"]], "2♦ > 2♥ > 2♠": [["twee", "multi", "multi"]], "2♦ > 2♠ > pas": [["twee", "multi", "multi"]], "2♦ > 2♠ > 4♥": [["twee", "multi", "multi"]], "2♦ > 2SA > 3♣": [["twee", "multi", "multi"]], "2♦ > 2SA > 3♦": [["twee", "multi", "multi"]], "2♦ > 2SA > 3♥": [["twee", "multi", "multi"]], "2♦ > 2SA > 3♠": [["twee", "multi", "multi"]], "2♥ > 2SA": [["twee", "strict", "strict"]], "2♥ > 3♣": [["twee", "strict", "strict"]], "2♥ > 3♦": [["twee", "strict", "strict"]], "2♥ > 2♠": [["twee", "strict", "strict"]], "2♥ > pas": [["twee", "strict", "strict"]], "2♥ > 2SA > 3♣": [["twee", "strict", "strict"]], "2♥ > 2SA > 3♦": [["twee", "strict", "strict"]], "2♥ > 2SA > 3♥": [["twee", "strict", "strict"]], "2♥ > 2SA > 3♠": [["twee", "strict", "strict"]], "2♥ > 2SA > 3SA": [["twee", "strict", "strict"]], "2♠ > 2SA": [["twee", "strict", "strict"]], "2♠ > 3♣": [["twee", "strict", "strict"]], "2♠ > 3♦": [["twee", "strict", "strict"]], "2♠ > 3♥": [["twee", "strict", "strict"]], "2♠ > pas": [["twee", "strict", "strict"]], "2♠ > 2SA > 3♣": [["twee", "strict", "strict"]], "2♠ > 2SA > 3♦": [["twee", "strict", "strict"]], "2♠ > 2SA > 3♠": [["twee", "strict", "strict"]], "2♠ > 2SA > 3♥": [["twee", "strict", "strict"]], "2♠ > 2SA > 3SA": [["twee", "strict", "strict"]], "1SA > 3♦ > 3♥": [["sa", "tweehoog", ""]], "1SA > 3♦ > 3♥ > 3SA": [["sa", "tweehoog", ""]], "1SA > 3♦ > 3♥ > 4♣": [["sa", "tweehoog", ""]], "1SA > 3♦ > 3♥ > 4♦": [["sa", "tweehoog", ""]], "1SA > 3♥ > 3♠": [["sa", "tweehoog", ""]], "1SA > 3♥ > 3♠ > 3SA": [["sa", "tweehoog", ""]], "1SA > 3♥ > 3♠ > 4♣": [["sa", "tweehoog", ""]], "1SA > 3♥ > 3♠ > 4♦": [["sa", "tweehoog", ""]], "1SA > 3♥ > 3♠ > 4♥": [["sa", "tweehoog", ""]], "1SA > 4SA > pas": [["sa", "gewoon1sa", ""], ["sa", "kwant", "azen"]], "1SA > 4SA > 6SA": [["sa", "gewoon1sa", ""], ["sa", "kwant", "azen"]], "1♥ > 1♠ > 2♠": [["hoog", "na1s", ""]], "1♥ > 1♠ > 2♥": [["hoog", "na1s", ""]], "1♥ > 1♠ > 3♥": [["hoog", "na1s", ""]], "1♥ > 1♠ > 2♣": [["hoog", "na1s", ""]], "1♥ > 1♠ > 2♦": [["hoog", "na1s", ""]], "1♥ > 1♠ > 1SA": [["hoog", "na1s", ""]], "1♥ > 1♠ > 3♠": [["hoog", "na1s", ""]], "1♥ > 1♠ > 4♠": [["hoog", "na1s", ""]], "1♥ > 1♠ > 3♣": [["hoog", "na1s", ""]], "1♥ > 1♠ > 3♦": [["hoog", "na1s", ""]], "1♣ > 1♥ > 2♥": [["laag", "naopen", ""]], "1♣ > 1♥ > 3♥": [["laag", "naopen", ""]], "1♣ > 1♥ > 4♥": [["laag", "naopen", ""]], "1♣ > 1♥ > 1SA": [["laag", "naopen", ""]], "1♣ > 1♥ > 2SA": [["laag", "naopen", ""]], "1♣ > 1♥ > 2♣": [["laag", "naopen", ""]], "1♣ > 1♥ > 3♣": [["laag", "naopen", ""]], "1♣ > 1♥ > 3SA": [["laag", "naopen", ""]], "1♣ > 1♥ > 1♠": [["laag", "naopen", ""]], "1♣ > 1♥ > 2♠": [["laag", "naopen", ""]], "1♣ > 1♥ > 2♦": [["laag", "naopen", ""]], "1♣ > 1♠ > 2♠": [["laag", "naopen", ""]], "1♣ > 1♠ > 3♠": [["laag", "naopen", ""]], "1♣ > 1♠ > 4♠": [["laag", "naopen", ""]], "1♣ > 1♠ > 1SA": [["laag", "naopen", ""]], "1♣ > 1♠ > 2SA": [["laag", "naopen", ""]], "1♣ > 1♠ > 2♣": [["laag", "naopen", ""]], "1♣ > 1♠ > 3♣": [["laag", "naopen", ""]], "1♣ > 1♠ > 3SA": [["laag", "naopen", ""]], "1♣ > 1♠ > 2♦": [["laag", "naopen", ""]], "1♣ > 1♠ > 2♥": [["laag", "naopen", ""]], "1♦ > 1♥ > 2♥": [["laag", "naopen", ""]], "1♦ > 1♥ > 3♥": [["laag", "naopen", ""]], "1♦ > 1♥ > 4♥": [["laag", "naopen", ""]], "1♦ > 1♥ > 1SA": [["laag", "naopen", ""]], "1♦ > 1♥ > 2SA": [["laag", "naopen", ""]], "1♦ > 1♥ > 2♦": [["laag", "naopen", ""]], "1♦ > 1♥ > 3♦": [["laag", "naopen", ""]], "1♦ > 1♥ > 3SA": [["laag", "naopen", ""]], "1♦ > 1♥ > 1♠": [["laag", "naopen", ""]], "1♦ > 1♥ > 2♠": [["laag", "naopen", ""]], "1♦ > 1♥ > 2♣": [["laag", "naopen", ""]], "1♦ > 1♠ > 2♠": [["laag", "naopen", ""]], "1♦ > 1♠ > 3♠": [["laag", "naopen", ""]], "1♦ > 1♠ > 4♠": [["laag", "naopen", ""]], "1♦ > 1♠ > 1SA": [["laag", "naopen", ""]], "1♦ > 1♠ > 2SA": [["laag", "naopen", ""]], "1♦ > 1♠ > 2♦": [["laag", "naopen", ""]], "1♦ > 1♠ > 3♦": [["laag", "naopen", ""]], "1♦ > 1♠ > 3SA": [["laag", "naopen", ""]], "1♦ > 1♠ > 2♣": [["laag", "naopen", ""]], "1♦ > 1♠ > 2♥": [["laag", "naopen", ""]], "1♣ > 1♦ > 1♥": [["laag", "naopen", ""]], "1♣ > 1♦ > 1♠": [["laag", "naopen", ""]], "1♣ > 1♦ > 1SA": [["laag", "naopen", ""]], "1♣ > 1♦ > 2♣": [["laag", "naopen", ""]], "1♣ > 1♦ > 3♣": [["laag", "naopen", ""]], "1♣ > 1♦ > 3SA": [["laag", "naopen", ""]], "1♣ > 1♦ > 2SA": [["laag", "naopen", ""]], "1♦ > 2♣ > 2♦": [["laag", "naopen", ""]], "1♦ > 2♣ > 2♥": [["laag", "naopen", ""]], "1♦ > 2♣ > 2♠": [["laag", "naopen", ""]], "1♦ > 2♣ > 2SA": [["laag", "naopen", ""]], "1♦ > 2♣ > 3♦": [["laag", "naopen", ""]], "1♦ > 2♣ > 3SA": [["laag", "naopen", ""]], "1♦ > 2♣ > 3♣": [["laag", "naopen", ""]], "2♣ > 2♦ > 2♥": [["twee", "tweeklaver", "tweeklaver"]], "2♣ > 2♦ > 2♠": [["twee", "tweeklaver", "tweeklaver"]], "1♣ > 1♥ > 2♥ > pas": [["laag", "nasteun", ""]], "1♣ > 1♥ > 2♥ > 3♥": [["laag", "nasteun", ""]], "1♣ > 1♥ > 2♥ > 4♥": [["laag", "nasteun", ""]], "1♣ > 1♥ > 2♥ > 3♥ > pas": [["laag", "nasteun", ""]], "1♣ > 1♥ > 2♥ > 3♥ > 4♥": [["laag", "nasteun", ""]], "1♣ > 1♠ > 2♠ > pas": [["laag", "nasteun", ""]], "1♣ > 1♠ > 2♠ > 3♠": [["laag", "nasteun", ""]], "1♣ > 1♠ > 2♠ > 4♠": [["laag", "nasteun", ""]], "1♣ > 1♠ > 2♠ > 3♠ > pas": [["laag", "nasteun", ""]], "1♣ > 1♠ > 2♠ > 3♠ > 4♠": [["laag", "nasteun", ""]], "1♦ > 1♥ > 2♥ > pas": [["laag", "nasteun", ""]], "1♦ > 1♥ > 2♥ > 3♥": [["laag", "nasteun", ""]], "1♦ > 1♥ > 2♥ > 4♥": [["laag", "nasteun", ""]], "1♦ > 1♥ > 2♥ > 3♥ > pas": [["laag", "nasteun", ""]], "1♦ > 1♥ > 2♥ > 3♥ > 4♥": [["laag", "nasteun", ""]], "1♦ > 1♠ > 2♠ > pas": [["laag", "nasteun", ""]], "1♦ > 1♠ > 2♠ > 3♠": [["laag", "nasteun", ""]], "1♦ > 1♠ > 2♠ > 4♠": [["laag", "nasteun", ""]], "1♦ > 1♠ > 2♠ > 3♠ > pas": [["laag", "nasteun", ""]], "1♦ > 1♠ > 2♠ > 3♠ > 4♠": [["laag", "nasteun", ""]], "2SA > 3♠ > 4♣ > 4SA > 5♣": [["sa", "sa2", "sa2"]], "2SA > 3♠ > 4♣ > 4SA > 5♦": [["sa", "sa2", "sa2"]], "2SA > 3♠ > 4♣ > 4SA > 5♥": [["sa", "sa2", "sa2"]], "2SA > 3♠ > 4♣ > 4SA > 5♠": [["sa", "sa2", "sa2"]], "2SA > 5SA > pas": [["sa", "sa2", "sa2"]], "2SA > 5SA > 6SA": [["sa", "sa2", "sa2"]], "1♣ > 1♥ > 1SA > 2♣ > 2♦": [["zonderfit", "twoway", "twoway"]], "1♣ > 1♥ > 1SA > 2♦ > 2SA > 3SA > pas": [["zonderfit", "twoway", "twoway"]], "1♣ > 1♠ > 1SA > 2♣ > 2♦": [["zonderfit", "twoway", "twoway"]], "1♣ > 1♠ > 1SA > 2♦ > 2SA > 3SA > pas": [["zonderfit", "twoway", "twoway"]], "1♦ > 1♥ > 1SA > 2♣ > 2♦": [["zonderfit", "twoway", "twoway"]], "1♦ > 1♥ > 1SA > 2♦ > 2SA > 3SA > pas": [["zonderfit", "twoway", "twoway"]], "1♦ > 1♠ > 1SA > 2♣ > 2♦": [["zonderfit", "twoway", "twoway"]], "1♦ > 1♠ > 1SA > 2♦ > 2SA > 3SA > pas": [["zonderfit", "twoway", "twoway"]], "1♥ > 2♥ > 2♠ > 3♥ > pas": [["hoog", "trial", "major"]], "1♥ > 2♥ > 2SA > 3♥ > pas": [["hoog", "trial", "major"]], "1♥ > 2♥ > 3♣ > 3♥ > pas": [["hoog", "trial", "major"]], "1♥ > 2♥ > 3♦ > 3♥ > pas": [["hoog", "trial", "major"]], "1SA > 2♣ > 3♣ > 3SA": [["sa", "stayman", "stayman"]], "1SA > 2♣ > 3♣ > 4♥": [["sa", "stayman", "stayman"]], "1SA > 2♣ > 3♥ > 3SA": [["sa", "stayman", "stayman"]], "1SA > 2♣ > 3♥ > 4♥": [["sa", "stayman", "stayman"]], "1♠ > 2♠ > 2SA > 3♠ > pas": [["hoog", "trial", "major"]], "1♠ > 2♠ > 3♣ > 3♠ > pas": [["hoog", "trial", "major"]], "1♠ > 2♠ > 3♦ > 3♠ > pas": [["hoog", "trial", "major"]], "1♠ > 2♠ > 3♥ > 3♠ > pas": [["hoog", "trial", "major"]], "1SA > 2♣ > 3♦ > 3SA": [["sa", "stayman", "stayman"]], "1SA > 2♣ > 3♦ > 4♠": [["sa", "stayman", "stayman"]], "1SA > 2♣ > 3♠ > 3SA": [["sa", "stayman", "stayman"]], "1SA > 2♣ > 3♠ > 4♠": [["sa", "stayman", "stayman"]], "1SA > 2♣ > 2♥ > 2♠ > 2SA > pas": [["sa", "stayman", "stayman"]], "1SA > 3♣ > 3SA > pas": [["sa", "niemeijer", "niemeijer"]], "1SA > 3♣ > 3♦ > 3♥ > 4♠": [["sa", "niemeijer", "niemeijer"]], "1SA > 3♣ > 3♦ > 3♥ > 3SA": [["sa", "niemeijer", "niemeijer"]], "1SA > 3♣ > 3♦ > 3♥ > 4♠ > pas": [["sa", "niemeijer", "niemeijer"]], "1SA > 3♣ > 3♦ > 3♥ > 3SA > pas": [["sa", "niemeijer", "niemeijer"]], "1SA > 3♣ > 3♦ > 3♠ > 4♥": [["sa", "niemeijer", "niemeijer"]], "1SA > 3♣ > 3♦ > 3♠ > 3SA": [["sa", "niemeijer", "niemeijer"]], "1SA > 3♣ > 3♦ > 3♠ > 4♥ > pas": [["sa", "niemeijer", "niemeijer"]], "1SA > 3♣ > 3♦ > 3♠ > 3SA > pas": [["sa", "niemeijer", "niemeijer"]], "1SA > 3♣ > 3♦ > 4♦ > 4♥": [["sa", "niemeijer", "niemeijer"]], "1SA > 3♣ > 3♦ > 4♦ > 4♠": [["sa", "niemeijer", "niemeijer"]], "1SA > 3♣ > 3♦ > 4♦ > 4♥ > pas": [["sa", "niemeijer", "niemeijer"]], "1SA > 3♣ > 3♦ > 4♦ > 4♠ > pas": [["sa", "niemeijer", "niemeijer"]], "2SA > 3♣ > 3SA > pas": [["sa", "niemeijer", "niemeijer"], ["sa", "sa2", "sa2"]], "2SA > 3♣ > 3♦ > 3♥ > 4♠": [["sa", "niemeijer", "niemeijer"], ["sa", "sa2", "sa2"]], "2SA > 3♣ > 3♦ > 3♥ > 3SA": [["sa", "niemeijer", "niemeijer"], ["sa", "sa2", "sa2"]], "2SA > 3♣ > 3♦ > 3♥ > 4♠ > pas": [["sa", "niemeijer", "niemeijer"], ["sa", "sa2", "sa2"]], "2SA > 3♣ > 3♦ > 3♥ > 3SA > pas": [["sa", "niemeijer", "niemeijer"], ["sa", "sa2", "sa2"]], "2SA > 3♣ > 3♦ > 3♠ > 4♥": [["sa", "niemeijer", "niemeijer"], ["sa", "sa2", "sa2"]], "2SA > 3♣ > 3♦ > 3♠ > 3SA": [["sa", "niemeijer", "niemeijer"], ["sa", "sa2", "sa2"]], "2SA > 3♣ > 3♦ > 3♠ > 4♥ > pas": [["sa", "niemeijer", "niemeijer"], ["sa", "sa2", "sa2"]], "2SA > 3♣ > 3♦ > 3♠ > 3SA > pas": [["sa", "niemeijer", "niemeijer"], ["sa", "sa2", "sa2"]], "2SA > 3♣ > 3♦ > 4♦ > 4♥": [["sa", "niemeijer", "niemeijer"], ["sa", "sa2", "sa2"]], "2SA > 3♣ > 3♦ > 4♦ > 4♠": [["sa", "niemeijer", "niemeijer"], ["sa", "sa2", "sa2"]], "2SA > 3♣ > 3♦ > 4♦ > 4♥ > pas": [["sa", "niemeijer", "niemeijer"], ["sa", "sa2", "sa2"]], "2SA > 3♣ > 3♦ > 4♦ > 4♠ > pas": [["sa", "niemeijer", "niemeijer"], ["sa", "sa2", "sa2"]], "2SA > 3♥ > 4♠": [["sa", "jacoby", "jacoby"], ["sa", "sa2", "sa2"]], "2SA > 3♥ > 3♠": [["sa", "jacoby", "jacoby"], ["sa", "sa2", "sa2"]], "2SA > 3♠ > 4♣": [["sa", "sa2", "sa2"]], "2♣ > 2♥ > pas": [["twee", "tweeklaver", "tweeklaver"]], "2♣ > 2♠ > pas": [["twee", "tweeklaver", "tweeklaver"]], "2♣ > 2♦ > 2♥ > pas": [["twee", "tweeklaver", "tweeklaver"]], "2♣ > 2♦ > 2♠ > pas": [["twee", "tweeklaver", "tweeklaver"]], "2♦ > 2♥ > 2♠ > pas": [["twee", "multi", "multi"]], "1♣ > 1♥ > 1SA > 2♥ > pas": [["zonderfit", "twoway", "twoway"]], "1♣ > 1♠ > 1SA > 2♠ > pas": [["zonderfit", "twoway", "twoway"]], "1♦ > 1♥ > 1SA > 2♥ > pas": [["zonderfit", "twoway", "twoway"]], "1♦ > 1♠ > 1SA > 2♠ > pas": [["zonderfit", "twoway", "twoway"]], "1♥ > 2♥ > 3♥ > pas": [["hoog", "trial", "major"]], "1♥ > 2♥ > 2SA > 4♥ > pas": [["hoog", "trial", "major"]], "1♥ > 2♥ > 2♠ > 4♥ > pas": [["hoog", "trial", "major"]], "1♥ > 2♥ > 3♣ > 4♥ > pas": [["hoog", "trial", "major"]], "1♥ > 2♥ > 3♦ > 4♥ > pas": [["hoog", "trial", "major"]], "1♠ > 2♠ > 3♠ > pas": [["hoog", "trial", "major"]], "1♠ > 2♠ > 2SA > 4♠ > pas": [["hoog", "trial", "major"]], "1♠ > 2♠ > 3♣ > 4♠ > pas": [["hoog", "trial", "major"]], "1♠ > 2♠ > 3♦ > 4♠ > pas": [["hoog", "trial", "major"]], "1♠ > 2♠ > 3♥ > 4♠ > pas": [["hoog", "trial", "major"]], "1SA > 2♦ > 2♥ > 4♥ > pas": [["sa", "jacoby", "jacoby"]], "1SA > 2♥ > 2♠ > 4♠ > pas": [["sa", "jacoby", "jacoby"]], "2SA > 3SA > pas": [["sa", "sa2", "sa2"]], "2SA > 3♠ > 4♣ > 4♦ > pas": [["sa", "sa2", "sa2"]], "2SA > 3♣ > 3♦ > 3SA > pas": [["sa", "niemeijer", "niemeijer"], ["sa", "sa2", "sa2"]], "2♣ > 3♣ > pas": [["twee", "tweeklaver", "tweeklaver"]], "2♣ > 3♦ > pas": [["twee", "tweeklaver", "tweeklaver"]], "2♣ > 2♦ > 4♥ > pas": [["twee", "tweeklaver", "tweeklaver"]], "2♣ > 2♦ > 4♠ > pas": [["twee", "tweeklaver", "tweeklaver"]], "2♣ > 2♥ > 4♥ > pas": [["twee", "tweeklaver", "tweeklaver"]], "2♣ > 2♥ > 4♠ > pas": [["twee", "tweeklaver", "tweeklaver"]], "2♣ > 2♠ > 4♥ > pas": [["twee", "tweeklaver", "tweeklaver"]], "2♣ > 2♠ > 4♠ > pas": [["twee", "tweeklaver", "tweeklaver"]], "2♥ > 2♠ > pas": [["twee", "strict", "strict"]], "2♥ > 3♣ > pas": [["twee", "strict", "strict"]], "2♥ > 3♦ > pas": [["twee", "strict", "strict"]], "2♥ > 4♥ > pas": [["twee", "strict", "strict"]], "2♠ > 3♣ > pas": [["twee", "strict", "strict"]], "2♠ > 3♦ > pas": [["twee", "strict", "strict"]], "2♠ > 3♥ > pas": [["twee", "strict", "strict"]], "2♠ > 4♠ > pas": [["twee", "strict", "strict"]], "1SA > 2♣ > 2♦ > 2SA > 3SA > pas": [["sa", "stayman", "stayman"]], "1SA > 2♣ > 2♥ > 2SA > 3SA > pas": [["sa", "stayman", "stayman"]], "1SA > 2♣ > 2♠ > 2SA > 3SA > pas": [["sa", "stayman", "stayman"]], "1SA > 2♣ > 2♥ > 2♠ > 3SA > pas": [["sa", "stayman", "stayman"]], "1SA > 2♣ > 2♥ > 2♠ > 4♠ > pas": [["sa", "stayman", "stayman"]], "1♣ > 1♥ > 2♥ > 4♥ > pas": [["laag", "nasteun", ""]], "1♣ > 1♥ > 2♥ > 3♥ > 4♥ > pas": [["laag", "nasteun", ""]], "1♣ > 1♠ > 2♠ > 4♠ > pas": [["laag", "nasteun", ""]], "1♣ > 1♠ > 2♠ > 3♠ > 4♠ > pas": [["laag", "nasteun", ""]], "1♦ > 1♥ > 2♥ > 4♥ > pas": [["laag", "nasteun", ""]], "1♦ > 1♥ > 2♥ > 3♥ > 4♥ > pas": [["laag", "nasteun", ""]], "1♦ > 1♠ > 2♠ > 4♠ > pas": [["laag", "nasteun", ""]], "1♦ > 1♠ > 2♠ > 3♠ > 4♠ > pas": [["laag", "nasteun", ""]], "1♥ > 2♥ > 4♥ > pas": [["hoog", "trial", "major"]], "1♠ > 2♠ > 4♠ > pas": [["hoog", "trial", "major"]], "2♦ > 2♠ > 4♥ > pas": [["twee", "multi", "multi"]], "1SA > 2♣ > 2♥ > 4♥ > pas": [["sa", "stayman", "stayman"]], "1SA > 2♣ > 2♠ > 4♠ > pas": [["sa", "stayman", "stayman"]], "1SA > 2♣ > 3♣ > 3♥ > pas": [["sa", "stayman", "stayman"]], "1SA > 2♣ > 3♣ > 3SA > pas": [["sa", "stayman", "stayman"]], "1SA > 2♣ > 3♣ > 4♥ > pas": [["sa", "stayman", "stayman"]], "1SA > 2♣ > 3♦ > 3♠ > pas": [["sa", "stayman", "stayman"]], "1SA > 2♣ > 3♦ > 3SA > pas": [["sa", "stayman", "stayman"]], "1SA > 2♣ > 3♦ > 4♠ > pas": [["sa", "stayman", "stayman"]], "1SA > 2♣ > 3♥ > 3SA > pas": [["sa", "stayman", "stayman"]], "1SA > 2♣ > 3♥ > 4♥ > pas": [["sa", "stayman", "stayman"]], "1SA > 2♣ > 3♠ > 3SA > pas": [["sa", "stayman", "stayman"]], "1SA > 2♣ > 3♠ > 4♠ > pas": [["sa", "stayman", "stayman"]], "2SA > 3♠ > 4♣ > 4♥ > 5♣ > pas": [["sa", "sa2", "sa2"]], "2SA > 3♠ > 4♣ > 4♥ > 6♣ > pas": [["sa", "sa2", "sa2"]], "(1♣) > dbl": [["tegen1", "infodbl", "infodbl"]], "(1♣) > 1SA": [["tegen1", "raptor", "raptor"]], "(1♣) > 1♦": [["tegen1", "gewoonvolg", ""]], "(1♣) > 1♥": [["tegen1", "gewoonvolg", ""]], "(1♣) > 1♠": [["tegen1", "gewoonvolg", ""]], "(1♦) > dbl": [["tegen1", "infodbl", "infodbl"]], "(1♦) > 1SA": [["tegen1", "raptor", "raptor"]], "(1♦) > 2♣": [["tegen1", "gewoonvolg", ""]], "(1♦) > 1♥": [["tegen1", "gewoonvolg", ""]], "(1♦) > 1♠": [["tegen1", "gewoonvolg", ""]], "(1♥) > dbl": [["tegen1", "infodbl", "infodbl"]], "(1♥) > 1SA": [["tegen1", "raptor", "raptor"]], "(1♥) > 2♣": [["tegen1", "gewoonvolg", ""]], "(1♥) > 2♦": [["tegen1", "gewoonvolg", ""]], "(1♥) > 1♠": [["tegen1", "gewoonvolg", ""]], "(1♠) > dbl": [["tegen1", "infodbl", "infodbl"]], "(1♠) > 1SA": [["tegen1", "raptor", "raptor"]], "(1♠) > 2♣": [["tegen1", "gewoonvolg", ""]], "(1♠) > 2♦": [["tegen1", "gewoonvolg", ""]], "(1♠) > 2♥": [["tegen1", "gewoonvolg", ""]], "(1SA sterk) > 2♣": [["tegenbijz", "landy", "landy"]], "(1SA sterk) > 2♦": [["tegenbijz", "landy", "landy"]], "(1SA sterk) > 2♥": [["tegenbijz", "landy", "landy"]], "(1SA sterk) > 2♠": [["tegenbijz", "landy", "landy"]], "(1SA sterk) > 2SA": [["tegenbijz", "landy", "landy"]], "(1SA sterk) > dbl": [["tegenbijz", "landy", "landy"]], "(1SA sterk) > pas": [["tegenbijz", "landy", "landy"]], "(2♦ zwak) > dbl": [["tegenbijz", "zwak2", "zwak2"]], "(2♦ zwak) > 2SA": [["tegenbijz", "zwak2", "zwak2"]], "(2♦ zwak) > 3♣": [["tegenbijz", "zwak2", "zwak2"]], "(2♦ zwak) > 4♦": [["tegenbijz", "zwak2", "zwak2"]], "(2♦ zwak) > 2♥": [["tegenbijz", "zwak2", "zwak2"]], "(2♦ zwak) > 3♥": [["tegenbijz", "zwak2", "zwak2"]], "(2♦ zwak) > 2♠": [["tegenbijz", "zwak2", "zwak2"]], "(2♦ zwak) > 3♠": [["tegenbijz", "zwak2", "zwak2"]], "(2♥) > dbl": [["tegenbijz", "zwak2", "zwak2"]], "(2♥) > 2SA": [["tegenbijz", "zwak2", "zwak2"]], "(2♥) > 3♣": [["tegenbijz", "zwak2", "zwak2"]], "(2♥) > 3♦": [["tegenbijz", "zwak2", "zwak2"]], "(2♥) > 4♣": [["tegenbijz", "zwak2", "zwak2"]], "(2♥) > 4♦": [["tegenbijz", "zwak2", "zwak2"]], "(2♥) > 4♥": [["tegenbijz", "zwak2", "zwak2"]], "(2♥) > 2♠": [["tegenbijz", "zwak2", "zwak2"]], "(2♥) > 3♠": [["tegenbijz", "zwak2", "zwak2"]], "(2♠) > dbl": [["tegenbijz", "zwak2", "zwak2"]], "(2♠) > 2SA": [["tegenbijz", "zwak2", "zwak2"]], "(2♠) > 3♣": [["tegenbijz", "zwak2", "zwak2"]], "(2♠) > 3♦": [["tegenbijz", "zwak2", "zwak2"]], "(2♠) > 3♥": [["tegenbijz", "zwak2", "zwak2"]], "(2♠) > 4♣": [["tegenbijz", "zwak2", "zwak2"]], "(2♠) > 4♦": [["tegenbijz", "zwak2", "zwak2"]], "(2♠) > 4♠": [["tegenbijz", "zwak2", "zwak2"]], "(1♣) > dbl > 1♦": [["tegen1", "infodbl", "infodbl"]], "(1♣) > dbl > 1♥": [["tegen1", "infodbl", "infodbl"]], "(1♣) > dbl > 1♠": [["tegen1", "infodbl", "infodbl"]], "(1♣) > dbl > 1♦ > pas": [["tegen1", "infodbl", "infodbl"]], "(1♣) > dbl > 1♥ > pas": [["tegen1", "infodbl", "infodbl"]], "(1♣) > dbl > 1♠ > pas": [["tegen1", "infodbl", "infodbl"]], "(1♦) > dbl > 2♣": [["tegen1", "infodbl", "infodbl"]], "(1♦) > dbl > 1♥": [["tegen1", "infodbl", "infodbl"]], "(1♦) > dbl > 1♠": [["tegen1", "infodbl", "infodbl"]], "(1♦) > dbl > 2♣ > pas": [["tegen1", "infodbl", "infodbl"]], "(1♦) > dbl > 1♥ > pas": [["tegen1", "infodbl", "infodbl"]], "(1♦) > dbl > 1♠ > pas": [["tegen1", "infodbl", "infodbl"]], "(1♥) > dbl > 2♣": [["tegen1", "infodbl", "infodbl"]], "(1♥) > dbl > 2♦": [["tegen1", "infodbl", "infodbl"]], "(1♥) > dbl > 1♠": [["tegen1", "infodbl", "infodbl"]], "(1♥) > dbl > 2♣ > pas": [["tegen1", "infodbl", "infodbl"]], "(1♥) > dbl > 2♦ > pas": [["tegen1", "infodbl", "infodbl"]], "(1♥) > dbl > 1♠ > pas": [["tegen1", "infodbl", "infodbl"]], "(1♠) > dbl > 2♣": [["tegen1", "infodbl", "infodbl"]], "(1♠) > dbl > 2♦": [["tegen1", "infodbl", "infodbl"]], "(1♠) > dbl > 2♥": [["tegen1", "infodbl", "infodbl"]], "(1♠) > dbl > 2♣ > pas": [["tegen1", "infodbl", "infodbl"]], "(1♠) > dbl > 2♦ > pas": [["tegen1", "infodbl", "infodbl"]], "(1♠) > dbl > 2♥ > pas": [["tegen1", "infodbl", "infodbl"]], "(1♣) > 1♦ > pas": [["tegen1", "navolg", ""]], "(1♣) > 1♥ > pas": [["tegen1", "navolg", ""]], "(1♣) > 1♠ > pas": [["tegen1", "navolg", ""]], "(1♦) > 1♥ > pas": [["tegen1", "navolg", ""]], "(1♦) > 1♠ > pas": [["tegen1", "navolg", ""]], "(1♥) > 1♠ > pas": [["tegen1", "navolg", ""]], "(1♣) > 1SA > 2♦ > pas": [["tegen1", "raptor", "raptor"]], "(1♣) > 1SA > 2♥ > pas": [["tegen1", "raptor", "raptor"]], "(1♣) > 1SA > 2♥ > 2♠": [["tegen1", "raptor", "raptor"]], "(1♣) > 1SA > 2♥ > 2♠ > pas": [["tegen1", "raptor", "raptor"]], "(1♣) > 1SA > 2♦": [["tegen1", "raptor", "raptor"]], "(1♣) > 1SA > 2♥": [["tegen1", "raptor", "raptor"]], "(1♦) > 1SA > 2♣ > pas": [["tegen1", "raptor", "raptor"]], "(1♦) > 1SA > 2♥ > pas": [["tegen1", "raptor", "raptor"]], "(1♦) > 1SA > 2♥ > 2♠": [["tegen1", "raptor", "raptor"]], "(1♦) > 1SA > 2♥ > 2♠ > pas": [["tegen1", "raptor", "raptor"]], "(1♦) > 1SA > 2♣": [["tegen1", "raptor", "raptor"]], "(1♦) > 1SA > 2♥": [["tegen1", "raptor", "raptor"]], "(1♥) > 1SA > 2♠ > pas": [["tegen1", "raptor", "raptor"]], "(1♥) > 1SA > 2♣ > pas": [["tegen1", "raptor", "raptor"]], "(1♥) > 1SA > 2♣ > 2♦": [["tegen1", "raptor", "raptor"]], "(1♥) > 1SA > 2♣ > 2♦ > pas": [["tegen1", "raptor", "raptor"]], "(1♥) > 1SA > 2♠": [["tegen1", "raptor", "raptor"]], "(1♥) > 1SA > 2♣": [["tegen1", "raptor", "raptor"]], "(1♠) > 1SA > 2♥ > pas": [["tegen1", "raptor", "raptor"]], "(1♠) > 1SA > 2♣ > pas": [["tegen1", "raptor", "raptor"]], "(1♠) > 1SA > 2♣ > 2♦": [["tegen1", "raptor", "raptor"]], "(1♠) > 1SA > 2♣ > 2♦ > pas": [["tegen1", "raptor", "raptor"]], "(1♠) > 1SA > 2♥": [["tegen1", "raptor", "raptor"]], "(1♠) > 1SA > 2♣": [["tegen1", "raptor", "raptor"]], "(1SA sterk) > 2♣ > 2♥": [["tegenbijz", "landy", "landy"]], "(1SA sterk) > 2♣ > 2♠": [["tegenbijz", "landy", "landy"]], "(1SA sterk) > 2♣ > 2♦": [["tegenbijz", "landy", "landy"]], "(1SA sterk) > 2♣ > 3♥": [["tegenbijz", "landy", "landy"]], "(1SA sterk) > 2♣ > 3♠": [["tegenbijz", "landy", "landy"]], "(1SA sterk) > 2♣ > 2♦ > 2♥": [["tegenbijz", "landy", "landy"]], "(1SA sterk) > 2♣ > 2♦ > 2♠": [["tegenbijz", "landy", "landy"]], "(1SA sterk) > 2♣ > 2♥ > pas": [["tegenbijz", "landy", "landy"]], "(1SA sterk) > 2♣ > 2♦ > 2♥ > pas": [["tegenbijz", "landy", "landy"]], "(1SA sterk) > 2♣ > 2♠ > pas": [["tegenbijz", "landy", "landy"]], "(1SA sterk) > 2♣ > 2♦ > 2♠ > pas": [["tegenbijz", "landy", "landy"]], "(1SA sterk) > 2♦ > 2♥": [["tegenbijz", "landy", "landy"]], "(1SA sterk) > 2♦ > 2♠": [["tegenbijz", "landy", "landy"]], "(1SA sterk) > 2♦ > 2SA": [["tegenbijz", "landy", "landy"]], "(1SA sterk) > 2♦ > 2♥ > pas": [["tegenbijz", "landy", "landy"]], "(1SA sterk) > 2♦ > 2♥ > 2♠": [["tegenbijz", "landy", "landy"]], "(1SA sterk) > 2♦ > 2♥ > 2♠ > pas": [["tegenbijz", "landy", "landy"]], "(1SA sterk) > 2♦ > 2♠ > pas": [["tegenbijz", "landy", "landy"]], "(1SA sterk) > 2♥ > pas": [["tegenbijz", "landy", "landy"]], "(1SA sterk) > 2♥ > 3♥": [["tegenbijz", "landy", "landy"]], "(1SA sterk) > 2♥ > 2SA": [["tegenbijz", "landy", "landy"]], "(1SA sterk) > 2♥ > 3♣": [["tegenbijz", "landy", "landy"]], "(1SA sterk) > 2♥ > 3♣ > pas": [["tegenbijz", "landy", "landy"]], "(1SA sterk) > 2♥ > 3♣ > 3♦": [["tegenbijz", "landy", "landy"]], "(1SA sterk) > 2♥ > 3♣ > 3♦ > pas": [["tegenbijz", "landy", "landy"]], "(1SA sterk) > 2♠ > pas": [["tegenbijz", "landy", "landy"]], "(1SA sterk) > 2♠ > 3♠": [["tegenbijz", "landy", "landy"]], "(1SA sterk) > 2♠ > 2SA": [["tegenbijz", "landy", "landy"]], "(1SA sterk) > 2♠ > 3♣": [["tegenbijz", "landy", "landy"]], "(1SA sterk) > 2♠ > 3♣ > pas": [["tegenbijz", "landy", "landy"]], "(1SA sterk) > 2♠ > 3♣ > 3♦": [["tegenbijz", "landy", "landy"]], "(1SA sterk) > 2♠ > 3♣ > 3♦ > pas": [["tegenbijz", "landy", "landy"]], "(1SA sterk) > 2SA > 3♣": [["tegenbijz", "landy", "landy"]], "(1SA sterk) > 2SA > 3♦": [["tegenbijz", "landy", "landy"]], "(1SA sterk) > 2SA > 3♣ > pas": [["tegenbijz", "landy", "landy"]], "(1SA sterk) > 2SA > 3♦ > pas": [["tegenbijz", "landy", "landy"]], "(2♦ zwak) > dbl > 2♥": [["tegenbijz", "zwak2", "zwak2"]], "(2♦ zwak) > dbl > 2♠": [["tegenbijz", "zwak2", "zwak2"]], "(2♦ zwak) > dbl > 2SA": [["tegenbijz", "zwak2", "zwak2"]], "(2♦ zwak) > dbl > 3♣": [["tegenbijz", "zwak2", "zwak2"]], "(2♦ zwak) > dbl > 3♥": [["tegenbijz", "zwak2", "zwak2"]], "(2♦ zwak) > dbl > 3♠": [["tegenbijz", "zwak2", "zwak2"]], "(2♦ zwak) > dbl > 3SA": [["tegenbijz", "zwak2", "zwak2"]], "(2♦ zwak) > dbl > 2♥ > pas": [["tegenbijz", "zwak2", "zwak2"]], "(2♦ zwak) > dbl > 2♠ > pas": [["tegenbijz", "zwak2", "zwak2"]], "(2♦ zwak) > dbl > 3SA > pas": [["tegenbijz", "zwak2", "zwak2"]], "(2♦ zwak) > dbl > 2SA > 3♣": [["tegenbijz", "zwak2", "zwak2"]], "(2♦ zwak) > dbl > 2SA > 3♣ > pas": [["tegenbijz", "zwak2", "zwak2"]], "(2♦ zwak) > dbl > 2SA > 3♣ > 3SA": [["tegenbijz", "zwak2", "zwak2"]], "(2♦ zwak) > dbl > 2SA > 3♣ > 3SA > pas": [["tegenbijz", "zwak2", "zwak2"]], "(2♦ zwak) > 2♥ > pas": [["tegenbijz", "zwak2", "zwak2"]], "(2♦ zwak) > 2♥ > 2SA": [["tegenbijz", "zwak2", "zwak2"]], "(2♦ zwak) > 2♥ > 3SA": [["tegenbijz", "zwak2", "zwak2"]], "(2♦ zwak) > 2♥ > 3SA > pas": [["tegenbijz", "zwak2", "zwak2"]], "(2♦ zwak) > 2♠ > pas": [["tegenbijz", "zwak2", "zwak2"]], "(2♦ zwak) > 2♠ > 2SA": [["tegenbijz", "zwak2", "zwak2"]], "(2♦ zwak) > 2♠ > 3SA": [["tegenbijz", "zwak2", "zwak2"]], "(2♦ zwak) > 2♠ > 3SA > pas": [["tegenbijz", "zwak2", "zwak2"]], "(2♥) > dbl > 2♠": [["tegenbijz", "zwak2", "zwak2"]], "(2♥) > dbl > 2SA": [["tegenbijz", "zwak2", "zwak2"]], "(2♥) > dbl > 3♣": [["tegenbijz", "zwak2", "zwak2"]], "(2♥) > dbl > 3♦": [["tegenbijz", "zwak2", "zwak2"]], "(2♥) > dbl > 3♠": [["tegenbijz", "zwak2", "zwak2"]], "(2♥) > dbl > 3SA": [["tegenbijz", "zwak2", "zwak2"]], "(2♥) > dbl > 2♠ > pas": [["tegenbijz", "zwak2", "zwak2"]], "(2♥) > dbl > 3SA > pas": [["tegenbijz", "zwak2", "zwak2"]], "(2♥) > dbl > 2SA > 3♣": [["tegenbijz", "zwak2", "zwak2"]], "(2♥) > dbl > 2SA > 3♣ > pas": [["tegenbijz", "zwak2", "zwak2"]], "(2♥) > dbl > 2SA > 3♣ > 3♦": [["tegenbijz", "zwak2", "zwak2"]], "(2♥) > dbl > 2SA > 3♣ > 3SA": [["tegenbijz", "zwak2", "zwak2"]], "(2♥) > dbl > 2SA > 3♣ > 3♦ > pas": [["tegenbijz", "zwak2", "zwak2"]], "(2♥) > dbl > 2SA > 3♣ > 3SA > pas": [["tegenbijz", "zwak2", "zwak2"]], "(2♥) > 2♠ > pas": [["tegenbijz", "zwak2", "zwak2"]], "(2♥) > 2♠ > 2SA": [["tegenbijz", "zwak2", "zwak2"]], "(2♥) > 2♠ > 3SA": [["tegenbijz", "zwak2", "zwak2"]], "(2♥) > 2♠ > 3SA > pas": [["tegenbijz", "zwak2", "zwak2"]], "(2♠) > dbl > 2SA": [["tegenbijz", "zwak2", "zwak2"]], "(2♠) > dbl > 3♣": [["tegenbijz", "zwak2", "zwak2"]], "(2♠) > dbl > 3♦": [["tegenbijz", "zwak2", "zwak2"]], "(2♠) > dbl > 3♥": [["tegenbijz", "zwak2", "zwak2"]], "(2♠) > dbl > 3SA": [["tegenbijz", "zwak2", "zwak2"]], "(2♠) > dbl > 3SA > pas": [["tegenbijz", "zwak2", "zwak2"]], "(2♠) > dbl > 2SA > 3♣": [["tegenbijz", "zwak2", "zwak2"]], "(2♠) > dbl > 2SA > 3♣ > pas": [["tegenbijz", "zwak2", "zwak2"]], "(2♠) > dbl > 2SA > 3♣ > 3♦": [["tegenbijz", "zwak2", "zwak2"]], "(2♠) > dbl > 2SA > 3♣ > 3♥": [["tegenbijz", "zwak2", "zwak2"]], "(2♠) > dbl > 2SA > 3♣ > 3SA": [["tegenbijz", "zwak2", "zwak2"]], "(2♠) > dbl > 2SA > 3♣ > 3♦ > pas": [["tegenbijz", "zwak2", "zwak2"]], "(2♠) > dbl > 2SA > 3♣ > 3♥ > pas": [["tegenbijz", "zwak2", "zwak2"]], "(2♠) > dbl > 2SA > 3♣ > 3SA > pas": [["tegenbijz", "zwak2", "zwak2"]]},stop=["c:inverted", "c:relay", "t:hoog/relay", "t:laag/inverted", "t:laag/invertedna", "t:sa/tweehoog"];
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
