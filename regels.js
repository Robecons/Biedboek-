// Gemaakt door bron/regels.py uit de biedregels. Niet met de hand wijzigen.
window.REGELS=(()=>{
const waar=x=>Array.isArray(x)?x.length>0:!!x,lijst=x=>[...x],uniek=x=>[...new Set(x)],genummerd=x=>[...x].map((v,i)=>[i,v]),snij=(a,b)=>a.filter(x=>b.includes(x)),len=x=>x.length,een=l=>l.some(waar),alle=l=>l.every(waar),som=l=>l.reduce((a,b)=>a+Number(b),0),op=(l,i)=>l[i<0?l.length+i:i],haal=(d,k,s=null)=>k in d?d[k]:s;
const min=(...a)=>Math.min(...(a.length>1?a:a[0])),max=(...a)=>Math.max(...(a.length>1?a:a[0])),sorteer=(l,om)=>{const r=[...l].sort((a,b)=>a<b?-1:a>b?1:0);return om?r.reverse():r};
const plus=(a,b)=>Array.isArray(a)?[...a,...b]:a+b,gelijk=(a,b)=>Array.isArray(a)&&Array.isArray(b)?a.length===b.length&&a.every((x,i)=>gelijk(x,b[i])):a===b,zit=(x,l)=>typeof l==='string'?l.includes(x):Array.isArray(l)?l.some(y=>gelijk(x,y)):x in l,tel=(l,x)=>typeof l==='string'?l.split(x).length-1:l.filter(y=>gelijk(x,y)).length;
const KL='♠♥♦♣',RK='AHVBT98765432',HP={A:4,H:3,V:2,B:1};
class Hd{constructor(h){this.h=h;this.l=h.map(x=>x.length);[this.S,this.H,this.D,this.C]=this.l;let p=0;for(const x of h)for(const k of x)p+=HP[k]||0;this.p=p;const q=this.q=[...this.l].sort((a,b)=>b-a);this.bal=q[3]>=2&&q[2]>=3&&q[0]<=5;this.r20=p+q[0]+q[1]-h.filter(x=>x==='H'||x==='V'||x==='B').length>=20}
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
const f62=(h_)=>(waar(true)?som((()=>{const u=[];for(const k_ of h_.h)u.push(haal({["H"]:2,["V"]:2,["B"]:1},k_,0));return u})()):0);
const f63=(h_)=>(plus(h_.p,som((()=>{const u=[];for(const x_ of h_.l)u.push(haal({[2]:1,[1]:2,[0]:3},x_,0));return u})()))-f62(h_));
const f64=(h_,M_,n_)=>max(0,(plus(h_.n(M_),n_)-8));
const f65=(h_,M_,n_)=>plus(f63(h_),f64(h_,M_,n_));
const f66=(h_,M_="♥")=>f65(h_,M_,4);
const f67=(h_,T_=f66,fit_=f57)=>(fit_(h_) && (T_(h_)<=7));
const f68=(h_,w_,x_=0)=>{var k2_=(waar(true)?som((()=>{const u=[];for(const k_ of h_.h)u.push((zit(k_,["H","V"])));return u})()):0);var n_=(()=>{const u=[];for(const [k_,a_] of [[2,"een doubleton"],[1,"een singleton"],[0,"een renonce"]])u.push([(som((()=>{const u=[];for(const x_ of h_.l)u.push((gelijk(x_,k_)));return u})())-((gelijk(k_,1))?k2_:0)),a_]);return u})();var t_=lijst((()=>{const u=[];for(const [c_,a_] of n_)if(waar(c_))u.push(op({[1]:a_,[2]:plus(a_.replaceAll("een ","twee "),"s"),[3]:plus(a_.replaceAll("een ","drie "),"s")},c_));return u})()).join(" en ");if(waar(f62(h_))){var w_=plus(plus(lijst((()=>{const u=[];for(const [k_,a_,b_,c_] of [["H","heer",3,"niet extra"],["V","vrouw",2,"niet extra"],["B","boer",1,"maar 1 pt. extra"]])if((zit(k_,h_.h)))u.push(["Je kale ",a_," telt al ",b_," pt., dus de singleton telt ",c_,"."].join(''));return u})()).join(" ")," "),w_);}if(waar(x_)){var u_=plus([x_," voor "].join(''),((gelijk(x_,1))?"je extra troef":"je extra troeven"));return plus(plus(plus(plus(["Je telt ",h_.p," pt. plus "].join(''),(waar(t_)?[(f63(h_)-h_.p)," voor ",t_," en "].join(''):"")),u_),[", dus ",plus(f63(h_),x_)," pt. "].join('')),w_);}return plus((waar(t_)?["Je telt ",h_.p," pt. plus ",(f63(h_)-h_.p)," voor ",t_,", dus ",f63(h_)," pt. "].join(''):(waar(f62(h_))?["Je telt ",h_.p," pt. "].join(''):["Je hebt geen doubleton, singleton of renonce, dus het blijft ",h_.p," pt. "].join(''))),w_);};
const f69=(h_)=>f68(h_,"t/m 7 pt.: je speelt 2♥.",f64(h_,"♥",4));
const f70=(h_,T_=f66,fit_=f57)=>(fit_(h_) && (8<=T_(h_) && T_(h_)<=9));
const f71=(h_)=>f68(h_,"Fit in ♥ met 8-9 pt.: inviteren.",f64(h_,"♥",4));
const f72=(h_,T_=f66,fit_=f57)=>(fit_(h_) && (T_(h_)>=10));
const f73=(h_)=>f68(h_,"Fit in ♥ en vanaf 10 pt.: de manche.",f64(h_,"♥",4));
const f74=(h_,M_="♠")=>(h_.n(M_)>=4);
const f75=(h_,fit_=f74)=>!waar(fit_(h_));
const f76=(h_,g_=f56)=>(f75(h_) && g_(h_));
const f77=(h_)=>((h_.S<4) && (h_.p>=8));
const f78=(h_,M_="♠")=>f65(h_,M_,4);
const f79=(h_,T_=f78,fit_=f74)=>(fit_(h_) && (T_(h_)<=7));
const f80=(h_)=>f68(h_,"t/m 7 pt.: je speelt 2♠.",f64(h_,"♠",4));
const f81=(h_,T_=f78,fit_=f74)=>(fit_(h_) && (8<=T_(h_) && T_(h_)<=9));
const f82=(h_)=>f68(h_,"Fit in ♠ met 8-9 pt.: inviteren.",f64(h_,"♠",4));
const f83=(h_,T_=f78,fit_=f74)=>(fit_(h_) && (T_(h_)>=10));
const f84=(h_)=>f68(h_,"Fit in ♠ en vanaf 10 pt.: de manche.",f64(h_,"♠",4));
const f85=(h_,f_=f3)=>(f42(h_) && f_(h_));
const f86=(h_)=>(h_.p<=15);
const f87=(h_)=>(gelijk(h_.p,17));
const f88=(h_,f_=f47)=>(f42(h_) && f_(h_));
const f89=(h_,f_=f48)=>(f42(h_) && f_(h_));
const f90=(h_)=>(f42(h_) && (gelijk(h_.H,4)));
const f91=(h_)=>((h_.S<4) && f86(h_));
const f92=(h_)=>((h_.S<4) && f87(h_));
const f93=(h_)=>f65(h_,"♠",4);
const f94=(h_,T_=f93)=>((gelijk(h_.S,4)) && (T_(h_)<=15));
const f95=(h_)=>f68(h_,"4 krt. ♠ mee en hooguit 15 pt.: passen op de fit.",f64(h_,"♠",4));
const f96=(h_,T_=f93)=>((gelijk(h_.S,4)) && (T_(h_)>=17));
const f97=(h_)=>f68(h_,"4 krt. ♠ mee en vanaf 16 pt.: de manche in ♠.",f64(h_,"♠",4));
const f98=(h_,M_="♥")=>((gelijk(h_.n(M_),4)) && (gelijk(h_.p,17)));
const f99=(h_,M_="♥")=>!((gelijk(h_.n(M_),4)) && (gelijk(h_.p,17)));
const f100=(h_)=>((h_.p<=14) && (som((()=>{const u=[];for(const x_ of h_.l)u.push((x_>=5));return u})())<=1) && (max(h_.l)<=7));
const f101=(h_,M_="♥")=>(f100(h_) && (5<=h_.n(M_) && h_.n(M_)<=6) && (h_.n(op({"♥":"♠","♠":"♥"},M_))<4));
const f102=(h_)=>(f101(h_) || ((gelijk(h_.p,15)) && (gelijk(h_.n("♥"),5)) && (h_.n(op({"♥":"♠","♠":"♥"},"♥"))<4) && (op(h_.q,1)<5)));
const f103=(h_)=>(h_.p<=7);
const f104=(h_,M_="♥")=>(gelijk(h_.n(M_),6));
const f105=(h_,zes_=f104)=>!waar(zes_(h_));
const f106=(h_,g_=f103)=>(f105(h_) && g_(h_));
const f107=(h_,M_="♥")=>((gelijk(h_.n(M_),5)) && (8<=h_.p && h_.p<=9));
const f108=(h_,M_="♥")=>((gelijk(h_.n(M_),5)) && (h_.p>=10));
const f109=(h_,M_="♥")=>f65(h_,M_,2);
const f110=(h_,T_=f109,zes_=f104)=>(zes_(h_) && (T_(h_)<=7));
const f111=(h_)=>f68(h_,"t/m 7 pt. was de transfer genoeg: je past.",f64(h_,"♥",2));
const f112=(h_,T_=f109,zes_=f104)=>(zes_(h_) && (8<=T_(h_) && T_(h_)<=9));
const f113=(h_)=>f68(h_,"6 krt. ♥ en 8-9 pt.: inviteren in je eigen kleur.",f64(h_,"♥",2));
const f114=(h_,T_=f109,zes_=f104)=>(zes_(h_) && (T_(h_)>=10));
const f115=(h_)=>f68(h_,"Met een 6 krt. en vanaf 10 pt. bied je de manche: partner heeft minstens 2 kaarten mee.",f64(h_,"♥",2));
const f116=(h_,M_="♠")=>((gelijk(h_.n(M_),4)) && (gelijk(h_.p,17)));
const f117=(h_,M_="♠")=>!((gelijk(h_.n(M_),4)) && (gelijk(h_.p,17)));
const f118=(h_,M_="♠")=>(f100(h_) && (5<=h_.n(M_) && h_.n(M_)<=6) && (h_.n(op({"♥":"♠","♠":"♥"},M_))<4));
const f119=(h_)=>(f118(h_) || ((gelijk(h_.p,15)) && (gelijk(h_.n("♠"),5)) && (h_.n(op({"♥":"♠","♠":"♥"},"♠"))<4) && (op(h_.q,1)<5)));
const f120=(h_,M_="♠")=>(gelijk(h_.n(M_),6));
const f121=(h_,zes_=f120)=>!waar(zes_(h_));
const f122=(h_,g_=f103)=>(f121(h_) && g_(h_));
const f123=(h_,M_="♠")=>((gelijk(h_.n(M_),5)) && (8<=h_.p && h_.p<=9));
const f124=(h_,M_="♠")=>((gelijk(h_.n(M_),5)) && (h_.p>=10));
const f125=(h_,M_="♠")=>f65(h_,M_,2);
const f126=(h_,T_=f125,zes_=f120)=>(zes_(h_) && (T_(h_)<=7));
const f127=(h_)=>f68(h_,"t/m 7 pt. was de transfer genoeg: je past.",f64(h_,"♠",2));
const f128=(h_,T_=f125,zes_=f120)=>(zes_(h_) && (8<=T_(h_) && T_(h_)<=9));
const f129=(h_)=>f68(h_,"6 krt. ♠ en 8-9 pt.: inviteren in je eigen kleur.",f64(h_,"♠",2));
const f130=(h_,T_=f125,zes_=f120)=>(zes_(h_) && (T_(h_)>=10));
const f131=(h_)=>f68(h_,"Met een 6 krt. en vanaf 10 pt. bied je de manche: partner heeft minstens 2 kaarten mee.",f64(h_,"♠",2));
const f132=(h_,s_)=>((h_.n(s_)>=3) && waar(snij(uniek(h_.k(s_)),uniek("AHV"))));
const f133=(h_)=>f132(h_,"♣");
const f134=(h_)=>!waar(f132(h_,"♣"));
const f135=(h_)=>f132(h_,"♦");
const f136=(h_)=>!waar(f132(h_,"♦"));
const f137=(h_)=>(gelijk(h_.H,5));
const f138=(h_)=>(gelijk(h_.S,5));
const f139=(h_)=>f1(h_);
const f140=(h_)=>(f100(h_) && (h_.p>=10) && f1(h_) && (max(h_.l)<6));
const f141=(h_)=>((gelijk(h_.H,4)) && (h_.S<4));
const f142=(h_)=>(gelijk(h_.S,h_.H) && gelijk(h_.H,4));
const f143=(h_)=>((20<=h_.p && h_.p<=22) && ((h_.bal && !((max(h_.S,h_.H)>=5) && (min(h_.S,h_.H)>=4))) || (waar(true) && f41(h_))));
const f144=(h_)=>((5<=h_.p && h_.p<=9) && (max(h_.S,h_.H)<5) && (max(h_.l)<((waar(true) && (h_.p<=7))?7:6)));
const f145=(h_)=>(waar(true) && (max(h_.l)>=6) && (h_.p>=8));
const f146=(h_)=>((h_.p<=11) && (som((()=>{const u=[];for(const x_ of h_.l)u.push((x_>=5));return u})())<=1) && ((h_.p<=9) || f145(h_)));
const f147=(h_)=>((h_.p<=4) && (max(h_.S,h_.H)<5) && (max(h_.D,h_.C)<6));
const f148=(h_)=>((h_.p>=5) && (max(h_.S,h_.H)<5) && (max(h_.D,h_.C)<((waar(true) && (h_.p<=7))?7:6)));
const f149=(h_)=>((h_.H>=5) && (h_.S<4) && !waar(f145(h_)));
const f150=(h_)=>((h_.S>=5) && (h_.H<4) && !waar(f145(h_)));
const f151=(h_)=>((h_.p<=4) && (max(h_.D,h_.C)>=6) && f3(h_));
const f152=(h_)=>((gelijk(h_.S,5)) && (gelijk(h_.H,4)) && (h_.p>=5));
const f153=(h_,s_="♦")=>((gelijk(h_.n(s_),6)) && (h_.p>=8) && alle((()=>{const u=[];for(const x_ of "♠♥")if((!gelijk(x_,s_)))u.push((h_.n(x_)<4));return u})()));
const f154=(h_,s_="♥")=>((gelijk(h_.n(s_),6)) && (h_.p>=8) && alle((()=>{const u=[];for(const x_ of "♠♥")if((!gelijk(x_,s_)))u.push((h_.n(x_)<4));return u})()));
const f155=(h_,s_="♠")=>((gelijk(h_.n(s_),6)) && (h_.p>=8) && alle((()=>{const u=[];for(const x_ of "♠♥")if((!gelijk(x_,s_)))u.push((h_.n(x_)<4));return u})()));
const f156=(h_)=>((gelijk(h_.C,6)) && f3(h_) && (h_.D<5));
const f157=(h_,e_=[f146,[["pas",f147,"0-4 pt. zonder lange kleur: passen."],["3♣",f148,"5-9 pt. zonder 5 krt. hoog: via 3♣. Direct 3SA zou 5 krt. ♠ en 4 krt. ♥ tonen."],["3♦",f149,"5+ krt. ♥: Jacoby op 3-niveau, met elke kracht."],["3♥",f150,"5+ krt. ♠: Jacoby op 3-niveau, met elke kracht."],["3♠",f151,"0-4 pt. met een 6 krt. ♣ of ♦: partner biedt 4♣, jij past of corrigeert naar 4♦."],["3SA",f152,"Precies 5 krt. ♠ en 4 krt. ♥ met 5-9 pt."],["4♣",f153,"6 krt. ♦ en 8+ pt.: sleminteresse. Met 4♣ laat je openaar ♦ zien."],["4♦",f154,"6 krt. ♥ en 8+ pt.: sleminteresse. Met 4♦ laat je openaar ♥ zien."],["4♥",f155,"6 krt. ♠ en 8+ pt.: sleminteresse. Met 4♥ laat je openaar ♠ zien."]]])=>(op(e_,0)(h_) || (f156(h_) && ((waar(true)?8:5)<=h_.p && h_.p<=9)));
const f158=(h_)=>(h_.bal && f3(h_) && (max(h_.D,h_.C)<=5));
const f159=(h_,f_=f157,vl_=f158)=>(f_(h_) || (vl_(h_) && (10<=h_.p && h_.p<=15)));
const f160=(h_,f_=f147,vl_=f158)=>(!(vl_(h_) && (h_.p>=10)) && f_(h_));
const f161=(h_,f_=f148,vl_=f158)=>(!(vl_(h_) && (h_.p>=10)) && f_(h_));
const f162=(h_,f_=f149,vl_=f158)=>(!(vl_(h_) && (h_.p>=10)) && f_(h_));
const f163=(h_,f_=f150,vl_=f158)=>(!(vl_(h_) && (h_.p>=10)) && f_(h_));
const f164=(h_,f_=f151,vl_=f158)=>(!(vl_(h_) && (h_.p>=10)) && f_(h_));
const f165=(h_,f_=f152,vl_=f158)=>(!(vl_(h_) && (h_.p>=10)) && f_(h_));
const f166=(h_,f_=f153,vl_=f158)=>(!(vl_(h_) && (h_.p>=10)) && f_(h_));
const f167=(h_,f_=f154,vl_=f158)=>(!(vl_(h_) && (h_.p>=10)) && f_(h_));
const f168=(h_,f_=f155,vl_=f158)=>(!(vl_(h_) && (h_.p>=10)) && f_(h_));
const f169=(h_)=>(f156(h_) && ((waar(true)?8:5)<=h_.p && h_.p<=9));
const f170=(h_,f_=f169,vl_=f158)=>(!(vl_(h_) && (h_.p>=10)) && f_(h_));
const f171=(h_)=>plus("6 krt. ♣: via 3♠. ",((h_.p>=8)?"Na 4♣ laat je met 4♥ je sleminteresse zien.":"Na 4♣ van openaar pas je."));
const f172=(h_,vl_=f158)=>(vl_(h_) && (10<=h_.p && h_.p<=11));
const f173=(h_,vl_=f158)=>(vl_(h_) && (h_.p>=12));
const f174=(h_)=>(h_.C>=6);
const f175=(h_)=>(h_.D>=6);
const f176=(h_,e_=[f151,[["pas",f174,"♣ is je lange kleur: passen."],["4♦",f175,"♦ is je lange kleur: corrigeren."]]])=>(op(e_,0)(h_) || (f156(h_) && ((waar(true)?8:5)<=h_.p && h_.p<=9)));
const f177=(h_)=>(f176(h_) || (f156(h_) && (8<=h_.p && h_.p<=15)));
const f178=(h_)=>((h_.C>=6) && (h_.p<=7));
const f179=(h_,k6_=f156)=>(k6_(h_) && (8<=h_.p && h_.p<=10));
const f180=(h_,k6_=f156)=>(k6_(h_) && (h_.p>=11));
const f181=(h_)=>((gelijk(h_.H,4)) && (gelijk(h_.p,22)));
const f182=(h_)=>!((gelijk(h_.H,4)) && (gelijk(h_.p,22)));
const f183=(h_)=>((h_.p<=18) && (max(h_.l)<=7));
const f184=(h_)=>(((4<=h_.H && h_.H<=5) || (waar(true) && (h_.H>=6) && (h_.p>=11))) && (h_.S<4) && (h_.p>=6) && !((h_.p>=12) && (h_.n("♦")>=5)));
const f185=(h_)=>plus("4+ krt. ♥ en 6+ pt.",((h_.H>=6)?" De sprong naar 2♥ is hooguit 10 pt.":(((gelijk("♣","♣")) && (h_.D>h_.H))?" Je ♦ zijn langer, maar onder 12 pt. gaat de hoge kleur voor (Walsh).":plus(plus(" Een hoge kleur gaat voor steun in ","♣")," of SA."))));
const f186=(h_)=>(((4<=h_.S && h_.S<=5) || (waar(true) && (h_.S>=6) && (h_.p>=11))) && (h_.H<4) && (h_.p>=6) && !((h_.p>=12) && (h_.n("♦")>=5)));
const f187=(h_)=>plus("4+ krt. ♠ en 6+ pt.",((h_.S>=6)?" De sprong naar 2♠ is hooguit 10 pt.":(((gelijk("♣","♣")) && (h_.D>h_.S))?" Je ♦ zijn langer, maar onder 12 pt. gaat de hoge kleur voor (Walsh).":plus(plus(" Een hoge kleur gaat voor steun in ","♣")," of SA."))));
const f188=(h_)=>((h_.H>=6) && (h_.S<4) && (6<=h_.p && h_.p<=(waar(true)?10:11)));
const f189=(h_)=>((h_.S>=6) && (h_.H<4) && (6<=h_.p && h_.p<=(waar(true)?10:11)));
const f190=(h_)=>((h_.p>=12) && (h_.D>=5) && (gelijk(max(h_.S,h_.H),4)) && (min(h_.S,h_.H)<4));
const f191=(h_)=>((h_.p>=16) && f3(h_));
const f192=(h_)=>((h_.D>=6) && f3(h_) && (6<=h_.p && h_.p<=11));
const f193=(h_)=>(f3(h_) && (h_.C>=4) && (6<=h_.p && h_.p<=10));
const f194=(h_)=>{var a_=f65(h_,"♣",((gelijk("♣","♣"))?2:4));var b_=((gelijk("♣","♣"))?f65(h_,"♣",3):a_);var vak_=((t_)=>((t_<=5)?0:((t_<=10)?1:((t_<=12)?2:3))));return ((gelijk(vak_(a_),vak_(b_)))?a_:(-1));};
const f195=(h_,m_="♣")=>(f3(h_) && (h_.n(m_)>=op({"♣":5,"♦":4},m_)));
const f196=(h_,T_=f194,st_=f195)=>(!waar(st_(h_)) || (6<=T_(h_) && T_(h_)<=10));
const f197=(h_,g_=f193)=>(f196(h_) && g_(h_));
const f198=(h_)=>(f3(h_) && h_.bal && (h_.C<=4) && (h_.D<=4) && (13<=h_.p && h_.p<=15));
const f199=(h_,o_="♦")=>((gelijk(h_.S,h_.H) && gelijk(h_.H,4)) && (h_.p>=6) && !((h_.p>=12) && (h_.n(o_)>=5)));
const f200=(h_)=>(f3(h_) && (6<=h_.p && h_.p<=10) && (4<=h_.D && h_.D<=5) && (h_.C<4));
const f201=(h_)=>(f3(h_) && h_.bal && (h_.C<=4) && (11<=h_.p && h_.p<=12));
const f202=(h_)=>((h_.p<=5) && (max(h_.l)<=5) && (op(h_.q,1)<5));
const f203=(h_)=>(f202(h_) && (h_.C<5) && f3(h_));
const f204=(h_)=>[h_.p," pt. is te weinig om te antwoorden: passen. Voor 1♦ heb je minstens 6 pt. nodig."].join('');
const f205=(h_,m_="♣")=>((h_.p<=5) && (gelijk(max(h_.S,h_.H),6)) && (op(h_.q,1)<5) && (h_.n(m_)<4));
const f206=(h_)=>[h_.p," pt. is te weinig om te antwoorden, ook met een 6 krt.: passen. De sprong naar 2♥ of 2♠ is 6-10 pt."].join('');
const f207=(h_)=>(h_.D<4);
const f208=(h_,T_=f194,st_=f195,ok_=f207)=>(st_(h_) && ok_(h_) && (11<=T_(h_) && T_(h_)<=12));
const f209=(h_)=>f68(h_,"5+ krt. ♣ en 11-12 pt.: de enkele verhoging is de sterke.",f64(h_,"♣",2));
const f210=(h_,T_=f194,st_=f195)=>(st_(h_) && (0<=T_(h_) && T_(h_)<=5));
const f211=(h_)=>f68(h_,"5+ krt. ♣ en 0-5 pt.: de sprong is de zwakke.",f64(h_,"♣",2));
const f212=(h_,x_="♦")=>((gelijk(h_.H,h_.n(x_)) && gelijk(h_.n(x_),5)) && (h_.p>=12));
const f213=(h_)=>(((4<=h_.H && h_.H<=5) || (waar(true) && (h_.H>=6) && (h_.p>=11))) && (h_.S<4) && (h_.p>=6) && !((h_.p>=12) && (h_.n("♣")>=5)));
const f214=(h_)=>plus("4+ krt. ♥ en 6+ pt.",((h_.H>=6)?" De sprong naar 2♥ is hooguit 10 pt.":(((gelijk("♦","♣")) && (h_.D>h_.H))?" Je ♦ zijn langer, maar onder 12 pt. gaat de hoge kleur voor (Walsh).":plus(plus(" Een hoge kleur gaat voor steun in ","♦")," of SA."))));
const f215=(h_)=>(((4<=h_.S && h_.S<=5) || (waar(true) && (h_.S>=6) && (h_.p>=11))) && (h_.H<4) && (h_.p>=6) && !((h_.p>=12) && (h_.n("♣")>=5)));
const f216=(h_)=>plus("4+ krt. ♠ en 6+ pt.",((h_.S>=6)?" De sprong naar 2♠ is hooguit 10 pt.":(((gelijk("♦","♣")) && (h_.D>h_.S))?" Je ♦ zijn langer, maar onder 12 pt. gaat de hoge kleur voor (Walsh).":plus(plus(" Een hoge kleur gaat voor steun in ","♦")," of SA."))));
const f217=(h_)=>((h_.C>=5) && f3(h_) && (h_.D<4) && (10<=h_.p && h_.p<=15));
const f218=(h_)=>((h_.C>=5) && (h_.p>=12) && (gelijk(max(h_.S,h_.H),4)) && (min(h_.S,h_.H)<4));
const f219=(h_)=>(f3(h_) && (h_.C<=5) && (6<=h_.p && h_.p<=10));
const f220=(h_)=>{var a_=f65(h_,"♦",((gelijk("♦","♣"))?2:4));var b_=((gelijk("♦","♣"))?f65(h_,"♦",3):a_);var vak_=((t_)=>((t_<=5)?0:((t_<=10)?1:((t_<=12)?2:3))));return ((gelijk(vak_(a_),vak_(b_)))?a_:(-1));};
const f221=(h_,m_="♦")=>(f3(h_) && (h_.n(m_)>=op({"♣":5,"♦":4},m_)));
const f222=(h_,T_=f220,st_=f221)=>(!waar(st_(h_)) || (6<=T_(h_) && T_(h_)<=10));
const f223=(h_,g_=f219)=>(f222(h_) && g_(h_));
const f224=(h_)=>(f3(h_) && h_.bal && (h_.D<4) && (h_.C<=4) && (11<=h_.p && h_.p<=12));
const f225=(h_)=>(f3(h_) && h_.bal && (h_.C<=4) && (h_.D<4) && (13<=h_.p && h_.p<=15));
const f226=(h_,o_="♣")=>((gelijk(h_.S,h_.H) && gelijk(h_.H,4)) && (h_.p>=6) && !((h_.p>=12) && (h_.n(o_)>=5)));
const f227=(h_)=>((h_.C>=6) && f3(h_) && (6<=h_.p && h_.p<=9));
const f228=(h_,m_="♦")=>((h_.p<=5) && (gelijk(max(h_.S,h_.H),6)) && (op(h_.q,1)<5) && (h_.n(m_)<4));
const f229=(h_)=>(h_.C<5);
const f230=(h_,T_=f220,st_=f221,ok_=f229)=>(st_(h_) && ok_(h_) && (11<=T_(h_) && T_(h_)<=12));
const f231=(h_)=>f68(h_,"4+ krt. ♦ en 11-12 pt.: de enkele verhoging is de sterke.",f64(h_,"♦",4));
const f232=(h_,T_=f220,st_=f221)=>(st_(h_) && (0<=T_(h_) && T_(h_)<=5));
const f233=(h_)=>f68(h_,"4+ krt. ♦ en 0-5 pt.: de sprong is de zwakke.",f64(h_,"♦",4));
const f234=(h_,x_="♣")=>((gelijk(h_.H,h_.n(x_)) && gelijk(h_.n(x_),5)) && (h_.p>=12));
const f235=(h_)=>((h_.p>=12) && (max(h_.S,h_.H)<=4) && (h_.C>=4) && (h_.C>h_.D) && !waar(f42(h_)));
const f236=(h_)=>(f235(h_) && (h_.p<=15));
const f237=(h_)=>{return !((gelijk(h_.D,h_.C) && h_.C>=4) || ((gelijk(h_.p,19)) && h_.bal && (h_.D<4)));};
const f238=(h_,f_=f236)=>(f237(h_) && f_(h_));
const f239=(k_)=>{var n_=min(3,len(k_));var t_=((len(k_)>=3)?uniek(k_.slice(undefined,3)):uniek(k_));if((n_>=3)){return (3-len(snij(t_,uniek("AHV"))));}if((gelijk(n_,2))){return (2-len(snij(t_,uniek("AH"))));}return ((zit(k_,["","A"]))?0:1);};
const f240=(h_,kw_)=>{var M_=((h_.S>h_.H)?"♠":"♥");var nodig_=(waar(kw_)?7:6);var zij_=(()=>{const u=[];for(const s_ of "♠♥♦♣")if((!gelijk(s_,M_)))u.push(h_.k(s_));return u})();var zeker_=plus((7-f239(h_.k(M_))),som((()=>{const u=[];for(const k_ of zij_)u.push(((zit("A",k_))?((zit("H",k_))?2:1):0));return u})()));var kans_=som((()=>{const u=[];for(const k_ of zij_)u.push(((len(k_)>1) && ((zit("H",k_)) || (zit("V",k_)))));return u})());return ((zeker_>=nodig_)?plus("3",M_):((plus(zeker_,kans_)<nodig_)?"pas":null));};
const f241=(h_,kw_)=>{var [p_,S_,H_,D_,C_]=[h_.p,h_.S,h_.H,h_.D,h_.C];if((waar(true) && (gelijk(max(S_,H_),6)) && ((min(S_,H_)>=4) || (gelijk(max(D_,C_),5))) && (p_<=11) && (plus(plus(p_,op(h_.q,0)),op(h_.q,1))>=20) && !waar(h_.r20))){return null;}if((waar(true) && (gelijk(max(S_,H_),7)) && (gelijk(h_.q,[7,2,2,2])) && (gelijk(p_,10)))){return f240(h_,kw_);}if((waar(true) && (gelijk(max(S_,H_),6)) && (gelijk(min(S_,H_),4)) && (gelijk(p_,9)))){return "2♦";}if((waar(true) && (gelijk(max(S_,H_),6)) && (gelijk(max(D_,C_),5)) && (gelijk(p_,9)))){return ((S_>H_)?"1♠":"1♥");}if((waar(true) && (gelijk(max(S_,H_),7)) && (min(S_,H_)<4) && (max(D_,C_)<5) && (5<=p_ && p_<=9) && !waar(h_.r20))){return f240(h_,kw_);}if((waar(true) && (max(S_,H_)>=7))){if(((gelijk(max(S_,H_),7)) && (min(S_,H_)<4) && (max(D_,C_)<5) && (9<=p_ && p_<=11))){if(waar(h_.r20)){return ((S_>H_)?"1♠":"1♥");}if((!waar(kw_) && !waar(true))){return ((S_>H_)?"3♠":"3♥");}}return null;}if(((6<=p_ && p_<=10) && (S_>=4) && (H_>=4) && (plus(S_,H_)<=9))){return "2♣";}if(((max(S_,H_)>=6) && (min(S_,H_)<4) && (9<=p_ && p_<=11) && (max(D_,C_)<5))){return "2♦";}if(((max(h_.l)>=7) || (p_>22) || (zit(p_,[18,19])))){return null;}if(waar(f42(h_))){return "1SA";}if(waar(f143(h_))){return "2SA";}if((p_>=20)){return null;}if(((p_>=12) || ((p_>=10) && h_.r20))){if((max(S_,H_)>=5)){return ((gelijk(S_,H_))?(waar(true)?"1♠":null):((S_>H_)?"1♠":"1♥"));}if(((D_>=4) && ((D_>C_) || (waar(true) && (gelijk(D_,C_)))))){return "1♦";}if((C_>D_)){return "1♣";}return null;}if(((max(S_,H_)>=5) && (min(S_,H_)<4) && (max(D_,C_)<5))){var M_=((S_>H_)?"♠":"♥");if((gelijk(max(S_,H_),5))){return (waar((waar(kw_)?(10<=p_ && p_<=11):(6<=p_ && p_<=11)))?plus("2",M_):((p_<=9)?"pas":null));}if((p_<=8)){return ((!waar(kw_) && (p_>=6))?plus("2",M_):((waar(kw_) || (p_<=3))?"pas":null));}return null;}if(((p_<=9) && (max(h_.l)<=5) && (max(S_,H_)<5))){return "pas";}return null;};
const f242=(h_,kw_)=>{if(((zit(h_.p,[18,19])) && (max(h_.l)<7) && (op(h_.q,1)<6))){if(((h_.bal && (gelijk(h_.p,19)) && (h_.D<4) && (max(h_.S,h_.H)<5)) || (true && (gelijk(h_.p,19)) && f41(h_) && (gelijk(h_.C,6))))){return "2SA";}if((max(h_.S,h_.H)>=5)){return ((gelijk(h_.S,h_.H))?(waar(true)?"1♠":null):((h_.S>h_.H)?"1♠":"1♥"));}return (((h_.D>=4) && ((h_.D>h_.C) || (true && (gelijk(h_.D,h_.C)))))?"1♦":((h_.C>h_.D)?"1♣":null));}return f241(h_,kw_);};
const f243=(h_,m_)=>{return ((!zit(f242(h_,0),["1SA","2SA"])) && !((gelijk(m_,"♣")) && (gelijk(h_.D,h_.C) && h_.C>=4)));};
const f244=(h_,f_=f238,m_="♣")=>(f243(h_,m_) && f_(h_));
const f245=(h_,f_=f244,m_="♣")=>(f_(h_) || ((10<=h_.p && h_.p<=11) && (min(h_.l)<=1) && (gelijk(f242(h_,0),plus("1",m_)))));
const f246=(h_)=>som((()=>{const u=[];for(const k_ of h_.h)u.push((zit(k_,["H","V","B"])));return u})());
const f247=(h_)=>{return ((h_.p>=12) || !waar(f246(h_)) || h_.r20 || (plus(plus(h_.p,op(h_.q,0)),op(h_.q,1))<20));};
const f248=(h_,f_=f245)=>(f247(h_) && f_(h_));
const f249=(h_)=>(h_.bal && (h_.p<=13) && h_.st("♥") && h_.st("♠"));
const f250=(h_)=>(h_.st("♦") && (h_.nost("♥") || h_.nost("♠")) && (min(h_.l)>=2));
const f251=(h_)=>(h_.st("♥") && alle((()=>{const u=[];for(const y_ of "♦♠")u.push(h_.nost(y_));return u})()) && (min(h_.l)>=2) && (h_.p<=15));
const f252=(h_)=>(h_.st("♠") && alle((()=>{const u=[];for(const y_ of "♦♥")u.push(h_.nost(y_));return u})()) && (min(h_.l)>=2) && (h_.p<=15));
const f253=(h_,m_="♣",n_=5)=>f65(h_,m_,n_);
const f254=(h_,s_="♦",T_=f253,m_="♣")=>((h_.n(s_)<=1) && (14<=T_(h_) && T_(h_)<=15) && (max(h_.S,h_.H)<=4) && ((gelijk(m_,"♣")) || (h_.C<4)));
const f255=(h_,s_="♦",m_="♣",n_=5)=>f68(h_,["Met 14-15 pt. en een singleton of renonce ",s_," is het 3",s_,": splinter."].join(''),f64(h_,m_,n_));
const f256=(h_,s_="♥",T_=f253,m_="♣")=>((h_.n(s_)<=1) && (14<=T_(h_) && T_(h_)<=15) && (max(h_.S,h_.H)<=4) && ((gelijk(m_,"♣")) || (h_.C<4)));
const f257=(h_,s_="♥",m_="♣",n_=5)=>f68(h_,["Met 14-15 pt. en een singleton of renonce ",s_," is het 3",s_,": splinter."].join(''),f64(h_,m_,n_));
const f258=(h_,s_="♠",T_=f253,m_="♣")=>((h_.n(s_)<=1) && (14<=T_(h_) && T_(h_)<=15) && (max(h_.S,h_.H)<=4) && ((gelijk(m_,"♣")) || (h_.C<4)));
const f259=(h_,s_="♠",m_="♣",n_=5)=>f68(h_,["Met 14-15 pt. en een singleton of renonce ",s_," is het 3",s_,": splinter."].join(''),f64(h_,m_,n_));
const f260=(h_)=>((h_.p>=12) && (max(h_.S,h_.H)<=4) && (h_.D>=4) && ((h_.D>h_.C) || (waar(true) && (gelijk(h_.D,h_.C)))) && !waar(f42(h_)));
const f261=(h_)=>(f260(h_) && (h_.p<=15));
const f262=(h_,f_=f261,m_="♦")=>(f243(h_,m_) && f_(h_));
const f263=(h_,f_=f262,m_="♦")=>(f_(h_) || ((10<=h_.p && h_.p<=11) && (min(h_.l)<=1) && (gelijk(f242(h_,0),plus("1",m_)))));
const f264=(h_,f_=f263)=>(f247(h_) && f_(h_));
const f265=(h_)=>(h_.st("♥") && h_.nost("♠") && (min(h_.l)>=2) && (h_.C<4));
const f266=(h_)=>(h_.st("♠") && h_.nost("♥") && (min(h_.l)>=2) && (h_.C<4));
const f267=(h_,m_="♦",n_=4)=>f65(h_,m_,n_);
const f268=(h_,s_="♥",T_=f267,m_="♦")=>((h_.n(s_)<=1) && (14<=T_(h_) && T_(h_)<=15) && (max(h_.S,h_.H)<=4) && ((gelijk(m_,"♣")) || (h_.C<4)));
const f269=(h_,s_="♥",m_="♦",n_=4)=>f68(h_,["Met 14-15 pt. en een singleton of renonce ",s_," is het 3",s_,": splinter."].join(''),f64(h_,m_,n_));
const f270=(h_,s_="♠",T_=f267,m_="♦")=>((h_.n(s_)<=1) && (14<=T_(h_) && T_(h_)<=15) && (max(h_.S,h_.H)<=4) && ((gelijk(m_,"♣")) || (h_.C<4)));
const f271=(h_,s_="♠",m_="♦",n_=4)=>f68(h_,["Met 14-15 pt. en een singleton of renonce ",s_," is het 3",s_,": splinter."].join(''),f64(h_,m_,n_));
const f272=(h_)=>(max(h_.l)<=7);
const f273=(h_)=>((h_.n("♣")>=4) && (h_.n("♦")<4) && (((gelijk(h_.n("♠"),4)) && (h_.n("♥")<3) && ((waar(true)?10:11)<=h_.p && h_.p<=17)) || ((gelijk(h_.n("♥"),3)) && (11<=h_.p && h_.p<=12) && (h_.n("♠")<4)) || ((h_.n("♥")>=3) && (16<=h_.p && h_.p<=19) && (h_.n("♠")<4)) || ((h_.n("♣")>=6) && (12<=h_.p && h_.p<=17) && (h_.n("♥")<3) && (h_.n("♠")<4))));
const f274=(h_,f_=f273,M_="♥")=>((h_.n(M_)<3) && f_(h_));
const f275=(h_)=>{if((h_.n("♥")>=3)){return ["Fit in ","♥"," met ",((h_.p<=12)?plus(plus(plus("11-12 pt.: eerst 2","♣"),", later 3"),"♥"):plus(plus(plus("16-19 pt.: eerst 2","♣"),", later 4"),"♥")),"."].join('');}if((gelijk(h_.n("♠"),4))){return ["4 krt. ","♣"," en 4 krt. ","♠"," met 10+ pt.: relay, op zoek naar een fit in ","♠","."].join('');}return ["6+ krt. ","♣"," en 12+ pt.: eerst 2","♣",", later herhaal je de kleur."].join('');};
const f276=(h_)=>((h_.n("♦")>=4) && (h_.n("♣")<4) && (((gelijk(h_.n("♠"),4)) && (h_.n("♥")<3) && ((waar(true)?10:11)<=h_.p && h_.p<=17)) || ((gelijk(h_.n("♥"),3)) && (11<=h_.p && h_.p<=12) && (h_.n("♠")<4)) || ((h_.n("♥")>=3) && (16<=h_.p && h_.p<=19) && (h_.n("♠")<4)) || ((h_.n("♦")>=6) && (12<=h_.p && h_.p<=17) && (h_.n("♥")<3) && (h_.n("♠")<4))));
const f277=(h_,f_=f276,M_="♥")=>((h_.n(M_)<3) && f_(h_));
const f278=(h_)=>{if((h_.n("♥")>=3)){return ["Fit in ","♥"," met ",((h_.p<=12)?plus(plus(plus("11-12 pt.: eerst 2","♦"),", later 3"),"♥"):plus(plus(plus("16-19 pt.: eerst 2","♦"),", later 4"),"♥")),"."].join('');}if((gelijk(h_.n("♠"),4))){return ["4 krt. ","♦"," en 4 krt. ","♠"," met 10+ pt.: relay, op zoek naar een fit in ","♠","."].join('');}return ["6+ krt. ","♦"," en 12+ pt.: eerst 2","♦",", later herhaal je de kleur."].join('');};
const f279=(h_,M_="♥",o_="♠")=>((h_.n(M_)<3) && (h_.n(o_)<4) && (11<=h_.p && h_.p<=12) && h_.bal);
const f280=(h_,M_="♥",o_="♠")=>((h_.n(M_)<3) && (h_.n(o_)<4) && (13<=h_.p && h_.p<=15) && h_.bal);
const f281=(h_,M_="♥",o_="♠",m_="♣")=>((h_.n(M_)<3) && (h_.n(o_)<4) && (h_.n(m_)>=6) && (8<=h_.p && h_.p<=11));
const f282=(h_,M_="♥",o_="♠",m_="♦")=>((h_.n(M_)<3) && (h_.n(o_)<4) && (h_.n(m_)>=6) && (8<=h_.p && h_.p<=11));
const f283=(h_)=>((h_.H<3) && (h_.S>=4) && (6<=h_.p && h_.p<=9));
const f284=(h_)=>((h_.H<3) && (h_.S>=5) && ((waar(true)?10:11)<=h_.p && h_.p<=15) && (max(h_.D,h_.C)<5));
const f285=(h_)=>((h_.H<3) && (h_.S<4) && (max(h_.D,h_.C)<6) && (6<=h_.p && h_.p<=10));
const f286=(h_,M_="♥")=>f65(h_,M_,5);
const f287=(h_,M_="♥",T_=f286)=>((h_.n(M_)>=3) && (6<=T_(h_) && T_(h_)<=10));
const f288=(h_)=>f68(h_,"Steun in ♥ met 6-10 pt.: 2♥.",f64(h_,"♥",5));
const f289=(h_,M_="♥",T_=f286)=>((h_.n(M_)>=3) && (13<=T_(h_) && T_(h_)<=15));
const f290=(h_)=>f68(h_,"Met steun en 13-15 pt. bied je direct de manche.",f64(h_,"♥",5));
const f291=(h_,M_="♥",m_="♣",x_="♦",o_="♠",T_=f286)=>((h_.n(M_)>=3) && (h_.n(m_)>=4) && (h_.n(x_)<4) && (h_.n(o_)<4) && ((11<=T_(h_) && T_(h_)<=12) || (16<=T_(h_) && T_(h_)<=19)));
const f292=(h_,M_="♥",m_="♣",T_=f286)=>f68(h_,((T_(h_)<=12)?["Met steun en 11-12 pt. bied je eerst 2",m_," en daarna 3",M_,"."].join(''):["Met steun en 16-19 pt. bied je eerst 2",m_," en daarna 4",M_,"."].join('')),f64(h_,M_,5));
const f293=(h_,M_="♥",m_="♦",x_="♣",o_="♠",T_=f286)=>((h_.n(M_)>=3) && (h_.n(m_)>=4) && (h_.n(x_)<4) && (h_.n(o_)<4) && ((11<=T_(h_) && T_(h_)<=12) || (16<=T_(h_) && T_(h_)<=19)));
const f294=(h_,M_="♥",m_="♦",T_=f286)=>f68(h_,((T_(h_)<=12)?["Met steun en 11-12 pt. bied je eerst 2",m_," en daarna 3",M_,"."].join(''):["Met steun en 16-19 pt. bied je eerst 2",m_," en daarna 4",M_,"."].join('')),f64(h_,M_,5));
const f295=(h_,M_="♥",T_=f286)=>((h_.n(M_)>=4) && (T_(h_)<=5));
const f296=(h_)=>f68(h_,"4+ krt. ♥ en 0-5 pt.: preëmptief.",f64(h_,"♥",5));
const f297=(h_,M_="♥",m_="♣",x_="♦",o_="♠",T_=f286)=>((h_.n(M_)>=3) && (h_.n(m_)>=4) && (h_.n(x_)<4) && (h_.n(o_)<4) && (T_(h_)>=20));
const f298=(h_)=>f68(h_,"Met steun en 20+ pt. bied je eerst 2♣. Daarna vraag je azen met 4SA.",f64(h_,"♥",5));
const f299=(h_,M_="♥",m_="♦",x_="♣",o_="♠",T_=f286)=>((h_.n(M_)>=3) && (h_.n(m_)>=4) && (h_.n(x_)<4) && (h_.n(o_)<4) && (T_(h_)>=20));
const f300=(h_)=>f68(h_,"Met steun en 20+ pt. bied je eerst 2♦. Daarna vraag je azen met 4SA.",f64(h_,"♥",5));
const f301=(h_)=>((h_.n("♣")>=4) && (h_.n("♦")<4) && (((gelijk(h_.n("♥"),4)) && (h_.n("♠")<3) && ((waar(true)?10:11)<=h_.p && h_.p<=17)) || ((gelijk(h_.n("♠"),3)) && (11<=h_.p && h_.p<=12) && (h_.n("♥")<4)) || ((h_.n("♠")>=3) && (16<=h_.p && h_.p<=19) && (h_.n("♥")<4)) || ((h_.n("♣")>=6) && (12<=h_.p && h_.p<=17) && (h_.n("♠")<3) && (h_.n("♥")<4))));
const f302=(h_,f_=f301,M_="♠")=>((h_.n(M_)<3) && f_(h_));
const f303=(h_)=>{if((h_.n("♠")>=3)){return ["Fit in ","♠"," met ",((h_.p<=12)?plus(plus(plus("11-12 pt.: eerst 2","♣"),", later 3"),"♠"):plus(plus(plus("16-19 pt.: eerst 2","♣"),", later 4"),"♠")),"."].join('');}if((gelijk(h_.n("♥"),4))){return ["4 krt. ","♣"," en 4 krt. ","♥"," met 10+ pt.: relay, op zoek naar een fit in ","♥","."].join('');}return ["6+ krt. ","♣"," en 12+ pt.: eerst 2","♣",", later herhaal je de kleur."].join('');};
const f304=(h_)=>((h_.n("♦")>=4) && (h_.n("♣")<4) && (((gelijk(h_.n("♥"),4)) && (h_.n("♠")<3) && ((waar(true)?10:11)<=h_.p && h_.p<=17)) || ((gelijk(h_.n("♠"),3)) && (11<=h_.p && h_.p<=12) && (h_.n("♥")<4)) || ((h_.n("♠")>=3) && (16<=h_.p && h_.p<=19) && (h_.n("♥")<4)) || ((h_.n("♦")>=6) && (12<=h_.p && h_.p<=17) && (h_.n("♠")<3) && (h_.n("♥")<4))));
const f305=(h_,f_=f304,M_="♠")=>((h_.n(M_)<3) && f_(h_));
const f306=(h_)=>{if((h_.n("♠")>=3)){return ["Fit in ","♠"," met ",((h_.p<=12)?plus(plus(plus("11-12 pt.: eerst 2","♦"),", later 3"),"♠"):plus(plus(plus("16-19 pt.: eerst 2","♦"),", later 4"),"♠")),"."].join('');}if((gelijk(h_.n("♥"),4))){return ["4 krt. ","♦"," en 4 krt. ","♥"," met 10+ pt.: relay, op zoek naar een fit in ","♥","."].join('');}return ["6+ krt. ","♦"," en 12+ pt.: eerst 2","♦",", later herhaal je de kleur."].join('');};
const f307=(h_,M_="♠",o_="♥")=>((h_.n(M_)<3) && (h_.n(o_)<4) && (11<=h_.p && h_.p<=12) && h_.bal);
const f308=(h_,M_="♠",o_="♥")=>((h_.n(M_)<3) && (h_.n(o_)<4) && (13<=h_.p && h_.p<=15) && h_.bal);
const f309=(h_,M_="♠",o_="♥",m_="♣")=>((h_.n(M_)<3) && (h_.n(o_)<4) && (h_.n(m_)>=6) && (8<=h_.p && h_.p<=11));
const f310=(h_,M_="♠",o_="♥",m_="♦")=>((h_.n(M_)<3) && (h_.n(o_)<4) && (h_.n(m_)>=6) && (8<=h_.p && h_.p<=11));
const f311=(h_)=>((h_.S<3) && (h_.H<=5) && (max(h_.D,h_.C)<6) && (6<=h_.p && h_.p<=10) && !(waar(true) && (gelijk(h_.p,10)) && (gelijk(h_.H,4))));
const f312=(h_)=>((h_.S<3) && (gelijk(h_.H,6)) && (max(h_.D,h_.C)<5) && (8<=h_.p && h_.p<=9));
const f313=(h_)=>((h_.S<3) && (h_.H>=5) && (10<=h_.p && h_.p<=15) && (max(h_.D,h_.C)<5));
const f314=(h_)=>[h_.H," krt. ♥, 10+ pt. en geen fit in ♠."].join('');
const f315=(h_,M_="♠")=>f65(h_,M_,5);
const f316=(h_,M_="♠",T_=f315)=>((h_.n(M_)>=3) && (6<=T_(h_) && T_(h_)<=10));
const f317=(h_)=>f68(h_,"Steun in ♠ met 6-10 pt.: 2♠.",f64(h_,"♠",5));
const f318=(h_,M_="♠",T_=f315)=>((h_.n(M_)>=3) && (13<=T_(h_) && T_(h_)<=15));
const f319=(h_)=>f68(h_,"Met steun en 13-15 pt. bied je direct de manche.",f64(h_,"♠",5));
const f320=(h_,M_="♠",m_="♣",x_="♦",o_="♥",T_=f315)=>((h_.n(M_)>=3) && (h_.n(m_)>=4) && (h_.n(x_)<4) && (h_.n(o_)<4) && ((11<=T_(h_) && T_(h_)<=12) || (16<=T_(h_) && T_(h_)<=19)));
const f321=(h_,M_="♠",m_="♣",T_=f315)=>f68(h_,((T_(h_)<=12)?["Met steun en 11-12 pt. bied je eerst 2",m_," en daarna 3",M_,"."].join(''):["Met steun en 16-19 pt. bied je eerst 2",m_," en daarna 4",M_,"."].join('')),f64(h_,M_,5));
const f322=(h_,M_="♠",m_="♦",x_="♣",o_="♥",T_=f315)=>((h_.n(M_)>=3) && (h_.n(m_)>=4) && (h_.n(x_)<4) && (h_.n(o_)<4) && ((11<=T_(h_) && T_(h_)<=12) || (16<=T_(h_) && T_(h_)<=19)));
const f323=(h_,M_="♠",m_="♦",T_=f315)=>f68(h_,((T_(h_)<=12)?["Met steun en 11-12 pt. bied je eerst 2",m_," en daarna 3",M_,"."].join(''):["Met steun en 16-19 pt. bied je eerst 2",m_," en daarna 4",M_,"."].join('')),f64(h_,M_,5));
const f324=(h_,M_="♠",T_=f315)=>((h_.n(M_)>=4) && (T_(h_)<=5));
const f325=(h_)=>f68(h_,"4+ krt. ♠ en 0-5 pt.: preëmptief.",f64(h_,"♠",5));
const f326=(h_,M_="♠",m_="♣",x_="♦",o_="♥",T_=f315)=>((h_.n(M_)>=3) && (h_.n(m_)>=4) && (h_.n(x_)<4) && (h_.n(o_)<4) && (T_(h_)>=20));
const f327=(h_)=>f68(h_,"Met steun en 20+ pt. bied je eerst 2♣. Daarna vraag je azen met 4SA.",f64(h_,"♠",5));
const f328=(h_,M_="♠",m_="♦",x_="♣",o_="♥",T_=f315)=>((h_.n(M_)>=3) && (h_.n(m_)>=4) && (h_.n(x_)<4) && (h_.n(o_)<4) && (T_(h_)>=20));
const f329=(h_)=>f68(h_,"Met steun en 20+ pt. bied je eerst 2♦. Daarna vraag je azen met 4SA.",f64(h_,"♠",5));
const f330=(h_,M_="♥",o_="♠")=>((h_.n(M_)>=5) && (h_.n(o_)<5) && (h_.r20 || (h_.p>=12)) && (h_.p>=10) && !waar(f42(h_)) && !((h_.n(M_)>=6) && (h_.p<=11)));
const f331=(h_,f_=f330)=>(f247(h_) && f_(h_));
const f332=(h_,M_="♥")=>f65(h_,M_,3);
const f333=(h_,T_=f332)=>(T_(h_)<=13);
const f334=(h_)=>f68(h_,"T/m 13 pt. is er geen manche in zicht: passen.",f64(h_,"♥",3));
const f335=(h_,T_=f332)=>(gelijk(T_(h_),14));
const f336=(h_)=>f68(h_,"Met 14 pt. bied je 3♥.",f64(h_,"♥",3));
const f337=(h_,L_="♠♣♦")=>(()=>{const u=[];for(const s_ of L_)if(((h_.n(s_)>=3) && (f239(h_.k(s_))>=2)))u.push(s_);return u})();
const f338=(h_,alle_=f337)=>{var l_=alle_(h_);var m_=max(plus((()=>{const u=[];for(const s_ of l_)u.push(h_.n(s_));return u})(),[0]));return (()=>{const u=[];for(const s_ of l_)if((gelijk(h_.n(s_),m_)))u.push(s_);return u})().slice(undefined,1);};
const f339=(h_,T_=f332,ts_=f338)=>((15<=T_(h_) && T_(h_)<=17) && !waar(ts_(h_)));
const f340=(h_)=>f68(h_,"Met 15-17 pt. en geen kleur waarin je hulp nodig hebt is het 2SA: de generieke trial.",f64(h_,"♥",3));
const f341=(h_,T_=f332,ts_=f338,s_="♣")=>((15<=T_(h_) && T_(h_)<=17) && (gelijk(ts_(h_),[s_])));
const f342=(h_,s_="♣",alle_=f337,M_="♥")=>f68(h_,((gelijk(len(alle_(h_)),1))?["Met 15-17 pt. en 2 of 3 verliezers in ",s_," vraag je daar om hulp."].join(''):plus("Met 15-17 pt. vraag je om hulp. Dat kan in meer kleuren: neem je langste",((gelijk(len((()=>{const u=[];for(const x_ of alle_(h_))if((gelijk(h_.n(x_),h_.n(s_))))u.push(x_);return u})()),1))?[", dus ",s_,"."].join(''):[", en bij gelijke lengte het laagste bod, dus ",s_,"."].join('')))),f64(h_,M_,3));
const f343=(h_,T_=f332,ts_=f338,s_="♦")=>((15<=T_(h_) && T_(h_)<=17) && (gelijk(ts_(h_),[s_])));
const f344=(h_,s_="♦",alle_=f337,M_="♥")=>f68(h_,((gelijk(len(alle_(h_)),1))?["Met 15-17 pt. en 2 of 3 verliezers in ",s_," vraag je daar om hulp."].join(''):plus("Met 15-17 pt. vraag je om hulp. Dat kan in meer kleuren: neem je langste",((gelijk(len((()=>{const u=[];for(const x_ of alle_(h_))if((gelijk(h_.n(x_),h_.n(s_))))u.push(x_);return u})()),1))?[", dus ",s_,"."].join(''):[", en bij gelijke lengte het laagste bod, dus ",s_,"."].join('')))),f64(h_,M_,3));
const f345=(h_,T_=f332,ts_=f338,s_="♠")=>((15<=T_(h_) && T_(h_)<=17) && (gelijk(ts_(h_),[s_])));
const f346=(h_,s_="♠",alle_=f337,M_="♥")=>f68(h_,((gelijk(len(alle_(h_)),1))?["Met 15-17 pt. en 2 of 3 verliezers in ",s_," vraag je daar om hulp."].join(''):plus("Met 15-17 pt. vraag je om hulp. Dat kan in meer kleuren: neem je langste",((gelijk(len((()=>{const u=[];for(const x_ of alle_(h_))if((gelijk(h_.n(x_),h_.n(s_))))u.push(x_);return u})()),1))?[", dus ",s_,"."].join(''):[", en bij gelijke lengte het laagste bod, dus ",s_,"."].join('')))),f64(h_,M_,3));
const f347=(h_,T_=f332)=>(T_(h_)>=18);
const f348=(h_)=>f68(h_,"Vanaf 18 pt. bied je meteen 4♥.",f64(h_,"♥",3));
const f349=(h_,M_="♥",A_=f286)=>((h_.n(M_)>=3) && (6<=A_(h_) && A_(h_)<=10));
const f350=(h_,A_=f286)=>(A_(h_)<=8);
const f351=(h_)=>f68(h_,"6-8 pt. is een minimum: afzwaaien.",f64(h_,"♥",5));
const f352=(h_,A_=f286)=>(A_(h_)>=9);
const f353=(h_)=>f68(h_,"Vanaf 9 pt. heb je een maximum: de manche.",f64(h_,"♥",5));
const f354=(h_,s_="♣")=>(f239(h_.k(s_))<=1);
const f355=(h_,s_="♣",A_=f286)=>((gelijk(f239(h_.k(s_)),2)) && (A_(h_)>=9));
const f356=(h_)=>f68(h_,"Twee verliezers in ♣, maar vanaf 9 pt. heb je een maximum: toch de manche.",f64(h_,"♥",5));
const f357=(h_,s_="♣",A_=f286)=>((gelijk(f239(h_.k(s_)),2)) && (A_(h_)<=8));
const f358=(h_)=>f68(h_,"Twee verliezers in ♣ en 6-8 pt. is een minimum: niet verder.",f64(h_,"♥",5));
const f359=(h_,s_="♦")=>(f239(h_.k(s_))<=1);
const f360=(h_,s_="♦",A_=f286)=>((gelijk(f239(h_.k(s_)),2)) && (A_(h_)>=9));
const f361=(h_)=>f68(h_,"Twee verliezers in ♦, maar vanaf 9 pt. heb je een maximum: toch de manche.",f64(h_,"♥",5));
const f362=(h_,s_="♦",A_=f286)=>((gelijk(f239(h_.k(s_)),2)) && (A_(h_)<=8));
const f363=(h_)=>f68(h_,"Twee verliezers in ♦ en 6-8 pt. is een minimum: niet verder.",f64(h_,"♥",5));
const f364=(h_,s_="♠")=>(f239(h_.k(s_))<=1);
const f365=(h_,s_="♠",A_=f286)=>((gelijk(f239(h_.k(s_)),2)) && (A_(h_)>=9));
const f366=(h_)=>f68(h_,"Twee verliezers in ♠, maar vanaf 9 pt. heb je een maximum: toch de manche.",f64(h_,"♥",5));
const f367=(h_,s_="♠",A_=f286)=>((gelijk(f239(h_.k(s_)),2)) && (A_(h_)<=8));
const f368=(h_)=>f68(h_,"Twee verliezers in ♠ en 6-8 pt. is een minimum: niet verder.",f64(h_,"♥",5));
const f369=(h_,M_="♠",o_="♥")=>((h_.n(M_)>=5) && (h_.n(o_)<5) && (h_.r20 || (h_.p>=12)) && (h_.p>=10) && !waar(f42(h_)) && !((h_.n(M_)>=6) && (h_.p<=11)));
const f370=(h_,f_=f369)=>(f247(h_) && f_(h_));
const f371=(h_,M_="♠")=>f65(h_,M_,3);
const f372=(h_,T_=f371)=>(T_(h_)<=13);
const f373=(h_)=>f68(h_,"T/m 13 pt. is er geen manche in zicht: passen.",f64(h_,"♠",3));
const f374=(h_,T_=f371)=>(gelijk(T_(h_),14));
const f375=(h_)=>f68(h_,"Met 14 pt. bied je 3♠.",f64(h_,"♠",3));
const f376=(h_,L_="♣♦♥")=>(()=>{const u=[];for(const s_ of L_)if(((h_.n(s_)>=3) && (f239(h_.k(s_))>=2)))u.push(s_);return u})();
const f377=(h_,alle_=f376)=>{var l_=alle_(h_);var m_=max(plus((()=>{const u=[];for(const s_ of l_)u.push(h_.n(s_));return u})(),[0]));return (()=>{const u=[];for(const s_ of l_)if((gelijk(h_.n(s_),m_)))u.push(s_);return u})().slice(undefined,1);};
const f378=(h_,T_=f371,ts_=f377)=>((15<=T_(h_) && T_(h_)<=17) && !waar(ts_(h_)));
const f379=(h_)=>f68(h_,"Met 15-17 pt. en geen kleur waarin je hulp nodig hebt is het 2SA: de generieke trial.",f64(h_,"♠",3));
const f380=(h_,T_=f371,ts_=f377,s_="♣")=>((15<=T_(h_) && T_(h_)<=17) && (gelijk(ts_(h_),[s_])));
const f381=(h_,s_="♣",alle_=f376,M_="♠")=>f68(h_,((gelijk(len(alle_(h_)),1))?["Met 15-17 pt. en 2 of 3 verliezers in ",s_," vraag je daar om hulp."].join(''):plus("Met 15-17 pt. vraag je om hulp. Dat kan in meer kleuren: neem je langste",((gelijk(len((()=>{const u=[];for(const x_ of alle_(h_))if((gelijk(h_.n(x_),h_.n(s_))))u.push(x_);return u})()),1))?[", dus ",s_,"."].join(''):[", en bij gelijke lengte het laagste bod, dus ",s_,"."].join('')))),f64(h_,M_,3));
const f382=(h_,T_=f371,ts_=f377,s_="♦")=>((15<=T_(h_) && T_(h_)<=17) && (gelijk(ts_(h_),[s_])));
const f383=(h_,s_="♦",alle_=f376,M_="♠")=>f68(h_,((gelijk(len(alle_(h_)),1))?["Met 15-17 pt. en 2 of 3 verliezers in ",s_," vraag je daar om hulp."].join(''):plus("Met 15-17 pt. vraag je om hulp. Dat kan in meer kleuren: neem je langste",((gelijk(len((()=>{const u=[];for(const x_ of alle_(h_))if((gelijk(h_.n(x_),h_.n(s_))))u.push(x_);return u})()),1))?[", dus ",s_,"."].join(''):[", en bij gelijke lengte het laagste bod, dus ",s_,"."].join('')))),f64(h_,M_,3));
const f384=(h_,T_=f371,ts_=f377,s_="♥")=>((15<=T_(h_) && T_(h_)<=17) && (gelijk(ts_(h_),[s_])));
const f385=(h_,s_="♥",alle_=f376,M_="♠")=>f68(h_,((gelijk(len(alle_(h_)),1))?["Met 15-17 pt. en 2 of 3 verliezers in ",s_," vraag je daar om hulp."].join(''):plus("Met 15-17 pt. vraag je om hulp. Dat kan in meer kleuren: neem je langste",((gelijk(len((()=>{const u=[];for(const x_ of alle_(h_))if((gelijk(h_.n(x_),h_.n(s_))))u.push(x_);return u})()),1))?[", dus ",s_,"."].join(''):[", en bij gelijke lengte het laagste bod, dus ",s_,"."].join('')))),f64(h_,M_,3));
const f386=(h_,T_=f371)=>(T_(h_)>=18);
const f387=(h_)=>f68(h_,"Vanaf 18 pt. bied je meteen 4♠.",f64(h_,"♠",3));
const f388=(h_,M_="♠",A_=f315)=>((h_.n(M_)>=3) && (6<=A_(h_) && A_(h_)<=10));
const f389=(h_,A_=f315)=>(A_(h_)<=8);
const f390=(h_)=>f68(h_,"6-8 pt. is een minimum: afzwaaien.",f64(h_,"♠",5));
const f391=(h_,A_=f315)=>(A_(h_)>=9);
const f392=(h_)=>f68(h_,"Vanaf 9 pt. heb je een maximum: de manche.",f64(h_,"♠",5));
const f393=(h_,s_="♣",A_=f315)=>((gelijk(f239(h_.k(s_)),2)) && (A_(h_)>=9));
const f394=(h_)=>f68(h_,"Twee verliezers in ♣, maar vanaf 9 pt. heb je een maximum: toch de manche.",f64(h_,"♠",5));
const f395=(h_,s_="♣",A_=f315)=>((gelijk(f239(h_.k(s_)),2)) && (A_(h_)<=8));
const f396=(h_)=>f68(h_,"Twee verliezers in ♣ en 6-8 pt. is een minimum: niet verder.",f64(h_,"♠",5));
const f397=(h_,s_="♦",A_=f315)=>((gelijk(f239(h_.k(s_)),2)) && (A_(h_)>=9));
const f398=(h_)=>f68(h_,"Twee verliezers in ♦, maar vanaf 9 pt. heb je een maximum: toch de manche.",f64(h_,"♠",5));
const f399=(h_,s_="♦",A_=f315)=>((gelijk(f239(h_.k(s_)),2)) && (A_(h_)<=8));
const f400=(h_)=>f68(h_,"Twee verliezers in ♦ en 6-8 pt. is een minimum: niet verder.",f64(h_,"♠",5));
const f401=(h_,s_="♥")=>(f239(h_.k(s_))<=1);
const f402=(h_,s_="♥",A_=f315)=>((gelijk(f239(h_.k(s_)),2)) && (A_(h_)>=9));
const f403=(h_)=>f68(h_,"Twee verliezers in ♥, maar vanaf 9 pt. heb je een maximum: toch de manche.",f64(h_,"♠",5));
const f404=(h_,s_="♥",A_=f315)=>((gelijk(f239(h_.k(s_)),2)) && (A_(h_)<=8));
const f405=(h_)=>f68(h_,"Twee verliezers in ♥ en 6-8 pt. is een minimum: niet verder.",f64(h_,"♠",5));
const f406=(h_)=>true;
const f407=(h_,M_="♥")=>((6<=h_.p && h_.p<=10) && !(waar(true) && (h_.n(M_)>=6)));
const f408=(h_,M_="♥",o_="♠")=>((h_.n(M_)>=5) && (h_.n(o_)<4) && (max(h_.D,h_.C)<=5) && (max(h_.l)<=6));
const f409=(h_,rp_=f408)=>rp_(h_);
const f410=(h_,f_=f407,pre_=f409)=>(pre_(h_) && f_(h_));
const f411=(h_)=>(11<=h_.p && h_.p<=12);
const f412=(h_,f_=f411,pre_=f409)=>(pre_(h_) && f_(h_));
const f413=(h_)=>(13<=h_.p && h_.p<=17);
const f414=(h_,f_=f413,pre_=f409)=>(pre_(h_) && f_(h_));
const f415=(h_,M_="♥",o_="♠")=>((gelijk(h_.n(M_),4)) && (h_.n(o_)<((gelijk(M_,"♥"))?5:4)) && (6<=h_.p && h_.p<=10) && (max(h_.D,h_.C)<6));
const f416=(h_,rp_=f408)=>(rp_(h_) && (11<=h_.p && h_.p<=12));
const f417=(h_,M_="♥")=>((h_.n(M_)>=6) && (h_.p>=11));
const f418=(h_,M_="♥")=>((gelijk(h_.n(M_),5)) && (h_.p>=11) && (max(h_.D,h_.C)<5));
const f419=(h_,M_="♥")=>((gelijk(h_.n(M_),5)) && (h_.C>=5));
const f420=(h_,M_="♥")=>((gelijk(h_.n(M_),5)) && (h_.D>=5));
const f421=(h_,m_="♣",M_="♥")=>(h_.bal && (12<=h_.p && h_.p<=13) && (max(h_.S,h_.H)<=4) && (h_.n(M_)<4) && !((gelijk(M_,"♥")) && (gelijk(h_.S,4))) && ((gelijk(m_,"♣"))?((h_.C>=3) && (h_.C>=h_.D)):((h_.D>=4) && (h_.D>=h_.C))));
const f422=(h_,f_=f421)=>(f237(h_) && f_(h_));
const f423=(h_,f_=f422,m_="♣")=>(f243(h_,m_) && f_(h_));
const f424=(h_,f_=f423)=>(f247(h_) && f_(h_));
const f425=(h_,M_="♥")=>(gelijk(h_.n(M_),3));
const f426=(h_,M_="♥")=>(h_.n(M_)<3);
const f427=(h_,rp_=f408)=>(rp_(h_) && (13<=h_.p && h_.p<=17));
const f428=(h_,M_="♥")=>(h_.n(M_)>=6);
const f429=(h_,M_="♥")=>((gelijk(h_.n(M_),5)) && (max(h_.D,h_.C)<5));
const f430=(h_,m_="♣",M_="♥")=>(h_.bal && (18<=h_.p && h_.p<=19) && (max(h_.S,h_.H)<=4) && (h_.n(M_)<4) && !((gelijk(M_,"♥")) && (gelijk(h_.S,4))) && ((gelijk(m_,"♣"))?((h_.C>=3) && (h_.C>=h_.D)):((h_.D>=4) && (h_.D>=h_.C))));
const f431=(h_,f_=f430)=>(f237(h_) && f_(h_));
const f432=(h_,f_=f431,m_="♣")=>(f243(h_,m_) && f_(h_));
const f433=(h_,f_=f432)=>(f247(h_) && f_(h_));
const f434=(h_)=>(gelijk(h_.H,3));
const f435=(h_)=>(h_.H<3);
const f436=(h_,M_="♠")=>((6<=h_.p && h_.p<=10) && !(waar(true) && (h_.n(M_)>=6)));
const f437=(h_,M_="♠",o_="♥")=>((h_.n(M_)>=5) && (h_.n(o_)<4) && (max(h_.D,h_.C)<=5) && (max(h_.l)<=6));
const f438=(h_,rp_=f437)=>rp_(h_);
const f439=(h_,f_=f436,pre_=f438)=>(pre_(h_) && f_(h_));
const f440=(h_,f_=f411,pre_=f438)=>(pre_(h_) && f_(h_));
const f441=(h_,f_=f413,pre_=f438)=>(pre_(h_) && f_(h_));
const f442=(h_,M_="♠",o_="♥")=>((gelijk(h_.n(M_),4)) && (h_.n(o_)<((gelijk(M_,"♥"))?5:4)) && (6<=h_.p && h_.p<=10) && (max(h_.D,h_.C)<6));
const f443=(h_,rp_=f437)=>(rp_(h_) && (11<=h_.p && h_.p<=12));
const f444=(h_,M_="♠")=>((h_.n(M_)>=6) && (h_.p>=11));
const f445=(h_,M_="♠")=>((gelijk(h_.n(M_),5)) && (h_.p>=11) && (max(h_.D,h_.C)<5));
const f446=(h_,M_="♠")=>((gelijk(h_.n(M_),5)) && (h_.C>=5));
const f447=(h_,M_="♠")=>((gelijk(h_.n(M_),5)) && (h_.D>=5));
const f448=(h_,m_="♣",M_="♠")=>(h_.bal && (12<=h_.p && h_.p<=13) && (max(h_.S,h_.H)<=4) && (h_.n(M_)<4) && !((gelijk(M_,"♥")) && (gelijk(h_.S,4))) && ((gelijk(m_,"♣"))?((h_.C>=3) && (h_.C>=h_.D)):((h_.D>=4) && (h_.D>=h_.C))));
const f449=(h_,f_=f448)=>(f237(h_) && f_(h_));
const f450=(h_,f_=f449,m_="♣")=>(f243(h_,m_) && f_(h_));
const f451=(h_,f_=f450)=>(f247(h_) && f_(h_));
const f452=(h_,M_="♠")=>(gelijk(h_.n(M_),3));
const f453=(h_,M_="♠")=>(h_.n(M_)<3);
const f454=(h_,rp_=f437)=>(rp_(h_) && (13<=h_.p && h_.p<=17));
const f455=(h_,M_="♠")=>(h_.n(M_)>=6);
const f456=(h_,M_="♠")=>((gelijk(h_.n(M_),5)) && (max(h_.D,h_.C)<5));
const f457=(h_,m_="♣",M_="♠")=>(h_.bal && (18<=h_.p && h_.p<=19) && (max(h_.S,h_.H)<=4) && (h_.n(M_)<4) && !((gelijk(M_,"♥")) && (gelijk(h_.S,4))) && ((gelijk(m_,"♣"))?((h_.C>=3) && (h_.C>=h_.D)):((h_.D>=4) && (h_.D>=h_.C))));
const f458=(h_,f_=f457)=>(f237(h_) && f_(h_));
const f459=(h_,f_=f458,m_="♣")=>(f243(h_,m_) && f_(h_));
const f460=(h_,f_=f459)=>(f247(h_) && f_(h_));
const f461=(h_)=>(gelijk(h_.S,3));
const f462=(h_)=>((h_.S<3) && (gelijk(h_.H,4)));
const f463=(h_)=>((h_.S<3) && (h_.H<4));
const f464=(h_,m_="♦",M_="♥")=>(h_.bal && (12<=h_.p && h_.p<=13) && (max(h_.S,h_.H)<=4) && (h_.n(M_)<4) && !((gelijk(M_,"♥")) && (gelijk(h_.S,4))) && ((gelijk(m_,"♣"))?((h_.C>=3) && (h_.C>=h_.D)):((h_.D>=4) && (h_.D>=h_.C))));
const f465=(h_,f_=f464,m_="♦")=>(f243(h_,m_) && f_(h_));
const f466=(h_,f_=f465)=>(f247(h_) && f_(h_));
const f467=(h_,m_="♦",M_="♥")=>(h_.bal && (18<=h_.p && h_.p<=19) && (max(h_.S,h_.H)<=4) && (h_.n(M_)<4) && !((gelijk(M_,"♥")) && (gelijk(h_.S,4))) && ((gelijk(m_,"♣"))?((h_.C>=3) && (h_.C>=h_.D)):((h_.D>=4) && (h_.D>=h_.C))));
const f468=(h_,f_=f467,m_="♦")=>(f243(h_,m_) && f_(h_));
const f469=(h_,f_=f468)=>(f247(h_) && f_(h_));
const f470=(h_,m_="♦",M_="♠")=>(h_.bal && (12<=h_.p && h_.p<=13) && (max(h_.S,h_.H)<=4) && (h_.n(M_)<4) && !((gelijk(M_,"♥")) && (gelijk(h_.S,4))) && ((gelijk(m_,"♣"))?((h_.C>=3) && (h_.C>=h_.D)):((h_.D>=4) && (h_.D>=h_.C))));
const f471=(h_,f_=f470,m_="♦")=>(f243(h_,m_) && f_(h_));
const f472=(h_,f_=f471)=>(f247(h_) && f_(h_));
const f473=(h_,m_="♦",M_="♠")=>(h_.bal && (18<=h_.p && h_.p<=19) && (max(h_.S,h_.H)<=4) && (h_.n(M_)<4) && !((gelijk(M_,"♥")) && (gelijk(h_.S,4))) && ((gelijk(m_,"♣"))?((h_.C>=3) && (h_.C>=h_.D)):((h_.D>=4) && (h_.D>=h_.C))));
const f474=(h_,f_=f473,m_="♦")=>(f243(h_,m_) && f_(h_));
const f475=(h_,f_=f474)=>(f247(h_) && f_(h_));
const f476=(h_)=>((som((()=>{const u=[];for(const x_ of h_.l)u.push((x_>=5));return u})())<=1) && (h_.p<=19));
const f477=(h_)=>(h_.p>=15);
const f478=(h_)=>((h_.p<=13) && (h_.H>=3) && (h_.H>h_.S));
const f479=(h_)=>((h_.p<=13) && (h_.S>=3) && (h_.S>h_.H));
const f480=(h_)=>((h_.p<=13) && (gelijk(h_.S,h_.H)) && (max(h_.D,h_.C)<6));
const f481=(h_)=>((h_.p<=13) && (h_.C>=6) && (max(h_.S,h_.H)<3));
const f482=(h_)=>((h_.p<=13) && (h_.D>=6) && (max(h_.S,h_.H)<3));
const f483=(h_)=>((6<=h_.p && h_.p<=10) && (h_.S>=4) && (h_.H>=4) && (plus(h_.S,h_.H)<=9));
const f484=(h_)=>((h_.p<=8) && (gelijk(plus(h_.S,h_.H),9)));
const f485=(h_)=>((h_.p<=8) && (gelijk(h_.S,h_.H)));
const f486=(h_)=>((h_.p>=9) && (gelijk(h_.S,5)));
const f487=(h_)=>((h_.p>=9) && (gelijk(h_.H,5)));
const f488=(h_)=>((h_.p>=9) && (gelijk(h_.S,h_.H)));
const f489=(h_)=>((max(h_.S,h_.H)<5) && (max(h_.l)<6));
const f490=(h_)=>(h_.p<=(waar(true)?11:9));
const f491=(h_)=>((10<=h_.p && h_.p<=13) && (h_.H<3));
const f492=(h_)=>(((waar(true)?12:11)<=h_.p && h_.p<=13) && (h_.H>=3) && (h_.S<3));
const f493=(h_)=>(15<=h_.p && h_.p<=19);
const f494=(h_)=>((gelijk(max(h_.S,h_.H),6)) && (min(h_.S,h_.H)<4) && (9<=h_.p && h_.p<=11) && (max(h_.D,h_.C)<5));
const f495=(h_)=>(gelijk(h_.H,6));
const f496=(h_)=>(gelijk(h_.S,6));
const f497=(h_)=>plus("♥ is je kleur. ",f68(h_,"Met ♥ bied je hier altijd 4♥.",1));
const f498=(h_)=>((gelijk(h_.H,6)) && (h_.p<=10));
const f499=(h_)=>((gelijk(h_.S,6)) && (h_.p<=10));
const f500=(h_)=>((gelijk(h_.S,6)) && (gelijk(h_.p,11)));
const f501=(h_)=>((gelijk(h_.H,6)) && (gelijk(h_.p,11)));
const f502=(h_,M_="♥")=>(((16<=h_.p && h_.p<=20) && (max(h_.l)<6) && ((gelijk(M_,"♥")) || (h_.S>=2))) || (h_.p<=13));
const f503=(h_)=>(h_.p>=16);
const f504=(h_,m_="♣",M_="♥",o_="♠")=>((h_.n(m_)>=6) && (h_.n(M_)<=1) && (7<=h_.p && h_.p<=13) && (h_.n(o_)<4));
const f505=(h_,m_="♦",M_="♥",o_="♠")=>((h_.n(m_)>=6) && (h_.n(M_)<=1) && (7<=h_.p && h_.p<=13) && (h_.n(o_)<4));
const f506=(h_,M_="♥",o_="♠")=>((h_.n(o_)>=6) && (h_.n(M_)<=1) && (7<=h_.p && h_.p<=13));
const f507=(h_,M_="♥")=>((h_.n(M_)<=2) && (h_.p<=13) && (max((()=>{const u=[];for(const s_ of "♠♥♦♣")if((!gelijk(s_,M_)))u.push(h_.n(s_));return u})())<6));
const f508=(h_,M_="♥",o_="♠")=>((h_.n(o_)<4) && (max(h_.D,h_.C)<5) && (((gelijk(h_.n(M_),5)) && (6<=h_.p && h_.p<=11) && !((h_.p>=10) && h_.r20)) || ((gelijk(h_.n(M_),6)) && (6<=h_.p && h_.p<=8))));
const f509=(h_,M_="♥",o_="♠")=>((gelijk(h_.n(M_),5)) && (h_.p<=8) && (h_.n(o_)<3));
const f510=(h_,M_="♥",o_="♠")=>((gelijk(h_.n(M_),5)) && (h_.p<=8) && (gelijk(h_.n(o_),3)));
const f511=(h_,M_="♥",o_="♠")=>((gelijk(h_.n(M_),5)) && (h_.p>=9) && (gelijk(h_.n(o_),3)));
const f512=(h_,M_="♥",o_="♠")=>((gelijk(h_.n(M_),5)) && (h_.p>=9) && (h_.n(o_)<3));
const f513=(h_,M_="♠")=>(((16<=h_.p && h_.p<=20) && (max(h_.l)<6) && ((gelijk(M_,"♥")) || (h_.S>=2))) || (h_.p<=13));
const f514=(h_,m_="♣",M_="♠",o_="♥")=>((h_.n(m_)>=6) && (h_.n(M_)<=1) && (7<=h_.p && h_.p<=13) && (h_.n(o_)<4));
const f515=(h_,m_="♦",M_="♠",o_="♥")=>((h_.n(m_)>=6) && (h_.n(M_)<=1) && (7<=h_.p && h_.p<=13) && (h_.n(o_)<4));
const f516=(h_,M_="♠",o_="♥")=>((h_.n(o_)>=6) && (h_.n(M_)<=1) && (7<=h_.p && h_.p<=13));
const f517=(h_,M_="♠")=>((h_.n(M_)<=2) && (h_.p<=13) && (max((()=>{const u=[];for(const s_ of "♠♥♦♣")if((!gelijk(s_,M_)))u.push(h_.n(s_));return u})())<6));
const f518=(h_,M_="♠",o_="♥")=>((h_.n(o_)<4) && (max(h_.D,h_.C)<5) && (((gelijk(h_.n(M_),5)) && (6<=h_.p && h_.p<=11) && !((h_.p>=10) && h_.r20)) || ((gelijk(h_.n(M_),6)) && (6<=h_.p && h_.p<=8))));
const f519=(h_,M_="♠",o_="♥")=>((gelijk(h_.n(M_),5)) && (h_.p<=8) && (h_.n(o_)<3));
const f520=(h_,M_="♠",o_="♥")=>((gelijk(h_.n(M_),5)) && (h_.p<=8) && (gelijk(h_.n(o_),3)));
const f521=(h_,M_="♠",o_="♥")=>((gelijk(h_.n(M_),5)) && (h_.p>=9) && (gelijk(h_.n(o_),3)));
const f522=(h_,M_="♠",o_="♥")=>((gelijk(h_.n(M_),5)) && (h_.p>=9) && (h_.n(o_)<3));
const f523=(h_,M_="♥")=>((gelijk(h_.n(M_),5)) && (10<=h_.p && h_.p<=14));
const f524=(h_,o_="♠")=>(gelijk(h_.n(o_),4));
const f525=(h_,m_="♣")=>(gelijk(h_.n(m_),5));
const f526=(h_,m_="♦")=>(gelijk(h_.n(m_),5));
const f527=(h_,M_="♥",e_=[f523,[["3SA",f524,"5 krt. ♥ en 4 krt. ♠ met 10+ pt.: 3SA maakt je verdeling bekend."],["4♣",f525,"5 krt. ♥ en 5 krt. ♣: die tweede kleur bied je nu."],["4♦",f526,"5 krt. ♥ en 5 krt. ♦: die tweede kleur bied je nu."]]])=>(op(e_,0)(h_) || (f21(h_) && (gelijk(h_.n(M_),5)) && (gelijk(h_.p,9))));
const f528=(h_,M_="♠")=>((gelijk(h_.n(M_),5)) && (10<=h_.p && h_.p<=14));
const f529=(h_,o_="♥")=>(gelijk(h_.n(o_),4));
const f530=(h_,M_="♠",e_=[f528,[["3SA",f529,"5 krt. ♠ en 4 krt. ♥ met 10+ pt.: 3SA maakt je verdeling bekend."],["4♣",f525,"5 krt. ♠ en 5 krt. ♣: die tweede kleur bied je nu."],["4♦",f526,"5 krt. ♠ en 5 krt. ♦: die tweede kleur bied je nu."],["4♥",f137,"5-5 in ♥ en ♠: na 3♥ en 3♠ bied je 4♥."]]])=>(op(e_,0)(h_) || (f21(h_) && (gelijk(h_.n(M_),5)) && (gelijk(h_.p,9))));
const f531=(h_)=>((gelijk(f242(h_,0),"1♥")) && (h_.H<=6) && (h_.H>h_.S));
const f532=(h_,f_=f531)=>(f247(h_) && f_(h_));
const f533=(h_)=>((3<=h_.S && h_.S<=4) && (12<=h_.p && h_.p<=14));
const f534=(h_,g_=f533)=>((!gelijk(h_.S,4)) && g_(h_));
const f535=(h_)=>plus([h_.S," krt. ♠ en 12-14 pt.: 2♠."].join(''),((max(h_.D,h_.C)>=4)?" Steun gaat voor je tweede kleur.":""));
const f536=(h_)=>((gelijk(h_.H,6)) && (h_.S<3) && (max(h_.D,h_.C)<4));
const f537=(h_)=>(f536(h_) && (11<=h_.p && h_.p<=14));
const f538=(h_)=>(f536(h_) && (15<=h_.p && h_.p<=17));
const f539=(h_,m_)=>((h_.n(m_)>=4) && (h_.n(m_)>h_.n(((gelijk(m_,"♣"))?"♦":"♣"))) && (h_.S<=3) && !((gelijk(h_.S,3)) && ((h_.p<15) || (h_.p>17))));
const f540=(h_,m_="♣")=>(f539(h_,m_) && (12<=h_.p && h_.p<=17));
const f541=(h_,m_)=>plus(["5+ krt. ♥ en 4+ krt. ",m_," met 12-17 pt.: je tweede kleur."].join(''),((gelijk(h_.S,3))?" Met 3 krt. ♠ steun je alleen met 12-14 pt.":""));
const f542=(h_,m_="♣")=>f541(h_,m_);
const f543=(h_,m_="♦")=>(f539(h_,m_) && (12<=h_.p && h_.p<=17));
const f544=(h_,m_="♦")=>f541(h_,m_);
const f545=(h_)=>((gelijk(h_.H,5)) && h_.bal && (h_.S<=2) && (max(h_.D,h_.C)<4) && (h_.p<=13));
const f546=(h_)=>((gelijk(h_.S,4)) && (15<=h_.p && h_.p<=17));
const f547=(h_,g_=f546)=>((!gelijk(h_.S,4)) && g_(h_));
const f548=(h_)=>((gelijk(h_.S,4)) && (18<=h_.p && h_.p<=19));
const f549=(h_,g_=f548)=>((!gelijk(h_.S,4)) && g_(h_));
const f550=(h_,m_)=>((h_.n(m_)>=4) && (h_.n(m_)>h_.n(((gelijk(m_,"♣"))?"♦":"♣"))) && (h_.S<3));
const f551=(h_,m_="♣")=>(f550(h_,m_) && (18<=h_.p && h_.p<=19));
const f552=(h_,m_="♦")=>(f550(h_,m_) && (18<=h_.p && h_.p<=19));
const f553=(h_,a_=12,c_=14)=>((gelijk(h_.S,4)) && (a_<=f63(h_) && f63(h_)<=c_));
const f554=(h_,t_="Met 4 krt. ♠ en 12-14 pt. steun je met 2♠.")=>f68(h_,t_);
const f555=(h_,a_=15,c_=17)=>((gelijk(h_.S,4)) && (a_<=f63(h_) && f63(h_)<=c_));
const f556=(h_,t_="Met 4 krt. ♠ en 15-17 pt. steun je met 3♠.")=>f68(h_,t_);
const f557=(h_,a_=18,c_=30)=>((gelijk(h_.S,4)) && (a_<=f63(h_) && f63(h_)<=c_));
const f558=(h_,t_="Met 4 krt. ♠ en vanaf 18 pt. steun je met 4♠.")=>f68(h_,t_);
const f559=(h_)=>((gelijk(h_.H,6)) && (gelijk(h_.S,3)) && (max(h_.D,h_.C)<4) && (15<=h_.p && h_.p<=17));
const f560=(h_,m_="♣")=>((gelijk(h_.S,3)) && (h_.n(m_)>=4) && (gelijk(h_.H,5)) && (18<=h_.p && h_.p<=19));
const f561=(h_,m_="♦")=>((gelijk(h_.S,3)) && (h_.n(m_)>=4) && (gelijk(h_.H,5)) && (18<=h_.p && h_.p<=19));
const f562=(h_,m_="♣")=>(gelijk(f242(h_,0),plus("1",m_)));
const f563=(h_,f_=f562)=>(f237(h_) && f_(h_));
const f564=(h_,f_=f563,m_="♣")=>(f243(h_,m_) && f_(h_));
const f565=(h_,f_=f564)=>(f247(h_) && f_(h_));
const f566=(h_)=>((gelijk(h_.D,h_.C) && gelijk(h_.C,3)) && (gelijk(max(h_.S,h_.H),4)) && (12<=h_.p && h_.p<=13));
const f567=(h_,f_=f565)=>(f566(h_) || f_(h_));
const f568=(h_,M_="♥")=>(gelijk(h_.n(M_),4));
const f569=(h_,a_=12,b_=14,fit_=f568)=>(fit_(h_) && (a_<=h_.p && h_.p<=b_));
const f570=(h_,g_=f569,M_="♥")=>((!gelijk(h_.n(M_),4)) && g_(h_));
const f571=(h_,a_=15,b_=17,fit_=f568)=>(fit_(h_) && (a_<=h_.p && h_.p<=b_));
const f572=(h_,g_=f571,M_="♥")=>((!gelijk(h_.n(M_),4)) && g_(h_));
const f573=(h_,a_=18,b_=19,fit_=f568)=>(fit_(h_) && (a_<=h_.p && h_.p<=b_));
const f574=(h_,g_=f573,M_="♥")=>((!gelijk(h_.n(M_),4)) && g_(h_));
const f575=(h_,M_="♥")=>((h_.n(M_)<4) && !((gelijk(M_,"♥")) && (h_.S>=4)));
const f576=(h_,geen_=f575)=>(geen_(h_) && h_.bal && (12<=h_.p && h_.p<=13));
const f577=(h_,geen_=f575)=>(geen_(h_) && h_.bal && (18<=h_.p && h_.p<=19));
const f578=(h_,m_="♣",geen_=f575)=>(geen_(h_) && (gelijk(h_.n(m_),6)) && (op(h_.q,1)<4));
const f579=(h_,a_=11,c_=14,lang_=f578)=>(lang_(h_) && (a_<=h_.p && h_.p<=c_));
const f580=(h_,a_=15,c_=17,lang_=f578)=>(lang_(h_) && (a_<=h_.p && h_.p<=c_));
const f581=(h_,a_=18,c_=19,lang_=f578)=>(lang_(h_) && (a_<=h_.p && h_.p<=c_));
const f582=(h_)=>((gelijk(h_.S,4)) && (h_.H<4) && (12<=h_.p && h_.p<=17));
const f583=(h_)=>((gelijk(h_.S,4)) && (h_.H<4) && (18<=h_.p && h_.p<=19));
const f584=(h_,geen_=f575)=>(geen_(h_) && (h_.C>=5) && (h_.D>=4) && (h_.C>h_.D) && (16<=h_.p && h_.p<=19));
const f585=(h_,M_="♥")=>((gelijk(h_.n(M_),3)) && (min(h_.l)<=1) && (12<=h_.p && h_.p<=14));
const f586=(h_,g_=f585,M_="♥")=>((!gelijk(h_.n(M_),4)) && g_(h_));
const f587=(h_,M_="♥",a_=12,c_=14)=>((gelijk(h_.n(M_),4)) && (a_<=f63(h_) && f63(h_)<=c_));
const f588=(h_,t_="Met 4 krt. ♥ en 12-14 pt. steun je met 2♥.")=>f68(h_,t_);
const f589=(h_,M_="♥",a_=15,c_=17)=>((gelijk(h_.n(M_),4)) && (a_<=f63(h_) && f63(h_)<=c_));
const f590=(h_,t_="Met 4 krt. ♥ en 15-17 pt. steun je met 3♥.")=>f68(h_,t_);
const f591=(h_,M_="♥",a_=18,c_=30)=>((gelijk(h_.n(M_),4)) && (a_<=f63(h_) && f63(h_)<=c_));
const f592=(h_,t_="Met 4 krt. ♥ en vanaf 18 pt. steun je met 4♥.")=>f68(h_,t_);
const f593=(h_,M_="♠")=>(gelijk(h_.n(M_),4));
const f594=(h_,a_=12,b_=14,fit_=f593)=>(fit_(h_) && (a_<=h_.p && h_.p<=b_));
const f595=(h_,g_=f594,M_="♠")=>((!gelijk(h_.n(M_),4)) && g_(h_));
const f596=(h_,a_=15,b_=17,fit_=f593)=>(fit_(h_) && (a_<=h_.p && h_.p<=b_));
const f597=(h_,g_=f596,M_="♠")=>((!gelijk(h_.n(M_),4)) && g_(h_));
const f598=(h_,a_=18,b_=19,fit_=f593)=>(fit_(h_) && (a_<=h_.p && h_.p<=b_));
const f599=(h_,g_=f598,M_="♠")=>((!gelijk(h_.n(M_),4)) && g_(h_));
const f600=(h_,M_="♠")=>((h_.n(M_)<4) && !((gelijk(M_,"♥")) && (h_.S>=4)));
const f601=(h_,geen_=f600)=>(geen_(h_) && h_.bal && (12<=h_.p && h_.p<=13));
const f602=(h_,geen_=f600)=>(geen_(h_) && h_.bal && (18<=h_.p && h_.p<=19));
const f603=(h_,m_="♣",geen_=f600)=>(geen_(h_) && (gelijk(h_.n(m_),6)) && (op(h_.q,1)<4));
const f604=(h_,a_=11,c_=14,lang_=f603)=>(lang_(h_) && (a_<=h_.p && h_.p<=c_));
const f605=(h_,a_=15,c_=17,lang_=f603)=>(lang_(h_) && (a_<=h_.p && h_.p<=c_));
const f606=(h_,a_=18,c_=19,lang_=f603)=>(lang_(h_) && (a_<=h_.p && h_.p<=c_));
const f607=(h_,geen_=f600)=>(geen_(h_) && (h_.C>=5) && (h_.D>=4) && (h_.C>h_.D) && (16<=h_.p && h_.p<=19));
const f608=(h_,m_="♣")=>((h_.S<4) && (gelijk(h_.H,4)) && (h_.n(m_)>=5) && (16<=h_.p && h_.p<=19));
const f609=(h_,M_="♠")=>((gelijk(h_.n(M_),3)) && (min(h_.l)<=1) && (12<=h_.p && h_.p<=14));
const f610=(h_,g_=f609,M_="♠")=>((!gelijk(h_.n(M_),4)) && g_(h_));
const f611=(h_,M_="♠",a_=12,c_=14)=>((gelijk(h_.n(M_),4)) && (a_<=f63(h_) && f63(h_)<=c_));
const f612=(h_,M_="♠",a_=15,c_=17)=>((gelijk(h_.n(M_),4)) && (a_<=f63(h_) && f63(h_)<=c_));
const f613=(h_,M_="♠",a_=18,c_=30)=>((gelijk(h_.n(M_),4)) && (a_<=f63(h_) && f63(h_)<=c_));
const f614=(h_,m_="♦")=>(gelijk(f242(h_,0),plus("1",m_)));
const f615=(h_,f_=f614,m_="♦")=>(f243(h_,m_) && f_(h_));
const f616=(h_,f_=f615)=>(f247(h_) && f_(h_));
const f617=(h_)=>((gelijk(h_.H,4)) || (h_.D<6));
const f618=(h_,g_=f570)=>(f617(h_) && g_(h_));
const f619=(h_,m_="♦",geen_=f575)=>(geen_(h_) && (gelijk(h_.n(m_),6)) && (op(h_.q,1)<4));
const f620=(h_,a_=11,c_=14,lang_=f619)=>(lang_(h_) && (a_<=h_.p && h_.p<=c_));
const f621=(h_,a_=15,c_=17,lang_=f619)=>(lang_(h_) && (a_<=h_.p && h_.p<=c_));
const f622=(h_,a_=18,c_=19,lang_=f619)=>(lang_(h_) && (a_<=h_.p && h_.p<=c_));
const f623=(h_,geen_=f575)=>(geen_(h_) && (h_.D>=5) && (h_.C>=4) && (12<=h_.p && h_.p<=17));
const f624=(h_)=>((gelijk(h_.H,3)) && (min(h_.l)<=1) && (12<=h_.p && h_.p<=14));
const f625=(h_,kort_=f624)=>!waar(kort_(h_));
const f626=(h_,g_=f623)=>(f625(h_) && g_(h_));
const f627=(h_,g_=f586)=>(f617(h_) && g_(h_));
const f628=(h_,g_=f587)=>(f617(h_) && g_(h_));
const f629=(h_,m_="♦",geen_=f600)=>(geen_(h_) && (gelijk(h_.n(m_),6)) && (op(h_.q,1)<4));
const f630=(h_,a_=11,c_=14,lang_=f629)=>(lang_(h_) && (a_<=h_.p && h_.p<=c_));
const f631=(h_,a_=15,c_=17,lang_=f629)=>(lang_(h_) && (a_<=h_.p && h_.p<=c_));
const f632=(h_,a_=18,c_=19,lang_=f629)=>(lang_(h_) && (a_<=h_.p && h_.p<=c_));
const f633=(h_,geen_=f600)=>(geen_(h_) && (h_.D>=5) && (h_.C>=4) && (12<=h_.p && h_.p<=17));
const f634=(h_,m_="♦")=>((h_.S<4) && (gelijk(h_.H,4)) && (h_.n(m_)>=5) && (16<=h_.p && h_.p<=19));
const f635=(h_)=>(gelijk(f242(h_,0),"1♣"));
const f636=(h_,f_=f635)=>(f237(h_) && f_(h_));
const f637=(h_,f_=f636,m_="♣")=>(f243(h_,m_) && f_(h_));
const f638=(h_,f_=f637)=>(f247(h_) && f_(h_));
const f639=(h_,f_=f638)=>(f566(h_) || f_(h_));
const f640=(h_,M_="♥")=>((gelijk(h_.n(M_),4)) && (h_.C>=5) && (16<=h_.p && h_.p<=19));
const f641=(h_,M_="♠")=>((gelijk(h_.n(M_),4)) && (h_.C>=5) && (16<=h_.p && h_.p<=19));
const f642=(h_)=>(h_.bal && (12<=h_.p && h_.p<=13));
const f643=(h_)=>plus("Evenwichtig met 12-13 pt.: 1SA.",((gelijk(max(h_.S,h_.H),4))?" Je vierkaart hoog sla je over: partner heeft er meestal geen, en 1♥ of 1♠ is 16-19 pt.":""));
const f644=(h_)=>((gelijk(h_.C,5)) && (min(h_.l)<=1) && (h_.D<4) && (11<=h_.p && h_.p<=15));
const f645=(h_)=>((gelijk(h_.C,6)) && (15<=h_.p && h_.p<=17));
const f646=(h_)=>(f3(h_) || (h_.p<=15));
const f647=(h_,g_=f645)=>(f646(h_) && g_(h_));
const f648=(h_)=>((gelijk(h_.C,6)) && (18<=h_.p && h_.p<=19));
const f649=(h_,g_=f648)=>(f646(h_) && g_(h_));
const f650=(h_)=>((gelijk(h_.C,6)) && (11<=h_.p && h_.p<=14));
const f651=(h_)=>(h_.bal && (18<=h_.p && h_.p<=19));
const f652=(h_)=>(gelijk(f242(h_,0),"1♦"));
const f653=(h_,f_=f652,m_="♦")=>(f243(h_,m_) && f_(h_));
const f654=(h_,f_=f653)=>(f247(h_) && f_(h_));
const f655=(h_)=>((gelijk(h_.D,6)) && (11<=h_.p && h_.p<=14));
const f656=(h_,M_="♥")=>((gelijk(h_.n(M_),4)) && (h_.D>=5) && (16<=h_.p && h_.p<=19));
const f657=(h_,M_="♠")=>((gelijk(h_.n(M_),4)) && (h_.D>=5) && (16<=h_.p && h_.p<=19));
const f658=(h_)=>(h_.bal && (12<=h_.p && h_.p<=13) && (max(h_.S,h_.H)<4));
const f659=(h_)=>((gelijk(h_.D,6)) && (15<=h_.p && h_.p<=17));
const f660=(h_)=>((gelijk(h_.D,6)) && (18<=h_.p && h_.p<=19));
const f661=(h_)=>((gelijk(h_.D,6)) && (gelijk(h_.S,3)) && (15<=h_.p && h_.p<=19) && (som((()=>{const u=[];for(const k_ of "AHVB")u.push((zit(k_,h_.k("♠"))));return u})())>=2) && (h_.H<4));
const f662=(h_)=>((gelijk(h_.C,4)) && (12<=h_.p && h_.p<=14) && (max(h_.S,h_.H)<4));
const f663=(h_)=>(h_.H>=h_.S);
const f664=(h_)=>((gelijk(h_.S,h_.H))?"4-4 in de hoge kleuren: dan bied je altijd 2♥.":"♥ is je langste hoge kleur.");
const f665=(h_)=>(h_.S>h_.H);
const f666=(na_,h_)=>false;
const f667=(na_,h_)=>{var e_=op(P,na_);if((!waar(op(e_,0)(h_)) || f666(na_,h_))){return null;}var ok_=(()=>{const u=[];for(const r_ of op(e_,1))if(waar(op(r_,1)(h_)))u.push(op(r_,0));return u})();return ((gelijk(len(ok_),1))?ok_.pop():null);};
const f668=(h_,m_="♣",M_="♥")=>((h_.n(M_)>=4) && (f63(h_)<=16) && (gelijk(f667(plus("1",m_),h_),plus("1",M_))));
const f669=(t_)=>((t_<=10)?0:((t_<=12)?1:2));
const f670=(h_,f_=f668,M_="♥",vak_=f669)=>(f_(h_) && (gelijk(vak_(f63(h_)),vak_((plus(f63(h_),h_.n(M_))-4)))));
const f671=(h_)=>(f63(h_)<=10);
const f672=(h_)=>f68(h_,"T/m 10 pt. pas je.");
const f673=(h_)=>(11<=f63(h_) && f63(h_)<=12);
const f674=(h_,M_="♥")=>f68(h_,["Met 11-12 pt. nodig je uit met 3",M_,"."].join(''));
const f675=(h_)=>(f63(h_)>=13);
const f676=(h_,M_="♥")=>f68(h_,["Vanaf 13 pt. bied je 4",M_,"."].join(''));
const f677=(h_,m_="♣",M_="♥")=>((gelijk(h_.n(M_),4)) && (12<=h_.p && h_.p<=14) && ((gelijk(f241(h_,false),plus("1",m_))) || ((gelijk(m_,"♣")) && f566(h_))));
const f678=(h_,f_=f677)=>(f237(h_) && f_(h_));
const f679=(h_,f_=f678,m_="♣")=>(f243(h_,m_) && f_(h_));
const f680=(h_,f_=f679)=>(f_(h_) && (f63(h_)<=14));
const f681=(h_,f_=f680)=>(f247(h_) && f_(h_));
const f682=(h_)=>(gelijk(f63(h_),12));
const f683=(h_)=>f68(h_,"Met 12 pt. heb je een minimum en pas je.");
const f684=(h_,M_="♥")=>f68(h_,["Vanaf 13 pt. neem je de uitnodiging aan met 4",M_,"."].join(''));
const f685=(h_,m_="♣",M_="♠")=>((h_.n(M_)>=4) && (f63(h_)<=16) && (gelijk(f667(plus("1",m_),h_),plus("1",M_))));
const f686=(h_,f_=f685,M_="♠",vak_=f669)=>(f_(h_) && (gelijk(vak_(f63(h_)),vak_((plus(f63(h_),h_.n(M_))-4)))));
const f687=(h_,M_="♠")=>f68(h_,["Met 11-12 pt. nodig je uit met 3",M_,"."].join(''));
const f688=(h_,M_="♠")=>f68(h_,["Vanaf 13 pt. bied je 4",M_,"."].join(''));
const f689=(h_,m_="♣",M_="♠")=>((gelijk(h_.n(M_),4)) && (12<=h_.p && h_.p<=14) && ((gelijk(f241(h_,false),plus("1",m_))) || ((gelijk(m_,"♣")) && f566(h_))));
const f690=(h_,f_=f689)=>(f237(h_) && f_(h_));
const f691=(h_,f_=f690,m_="♣")=>(f243(h_,m_) && f_(h_));
const f692=(h_,f_=f691)=>(f_(h_) && (f63(h_)<=14));
const f693=(h_,f_=f692)=>(f247(h_) && f_(h_));
const f694=(h_,M_="♠")=>f68(h_,["Vanaf 13 pt. neem je de uitnodiging aan met 4",M_,"."].join(''));
const f695=(h_,m_="♦",M_="♥")=>((h_.n(M_)>=4) && (f63(h_)<=16) && (gelijk(f667(plus("1",m_),h_),plus("1",M_))));
const f696=(h_,f_=f695,M_="♥",vak_=f669)=>(f_(h_) && (gelijk(vak_(f63(h_)),vak_((plus(f63(h_),h_.n(M_))-4)))));
const f697=(h_,m_="♦",M_="♥")=>((gelijk(h_.n(M_),4)) && (12<=h_.p && h_.p<=14) && ((gelijk(f241(h_,false),plus("1",m_))) || ((gelijk(m_,"♣")) && f566(h_))));
const f698=(h_,f_=f697,m_="♦")=>(f243(h_,m_) && f_(h_));
const f699=(h_,f_=f698)=>(f_(h_) && (f63(h_)<=14));
const f700=(h_,f_=f699)=>(f247(h_) && f_(h_));
const f701=(h_,m_="♦",M_="♠")=>((h_.n(M_)>=4) && (f63(h_)<=16) && (gelijk(f667(plus("1",m_),h_),plus("1",M_))));
const f702=(h_,f_=f701,M_="♠",vak_=f669)=>(f_(h_) && (gelijk(vak_(f63(h_)),vak_((plus(f63(h_),h_.n(M_))-4)))));
const f703=(h_,m_="♦",M_="♠")=>((gelijk(h_.n(M_),4)) && (12<=h_.p && h_.p<=14) && ((gelijk(f241(h_,false),plus("1",m_))) || ((gelijk(m_,"♣")) && f566(h_))));
const f704=(h_,f_=f703,m_="♦")=>(f243(h_,m_) && f_(h_));
const f705=(h_,f_=f704)=>(f_(h_) && (f63(h_)<=14));
const f706=(h_,f_=f705)=>(f247(h_) && f_(h_));
const f707=(h_,t_)=>{return plus(som((()=>{const u=[];for(const x_ of h_.h)u.push((zit("A",x_)));return u})()),(zit("H",h_.k(t_))));};
const f708=(h_)=>{var k_=f707(h_,"♣");var v_=(zit("V",h_.k("♣")));return ((k_<5) && (gelijk("5♣",op(["5♣","5♦",(waar(v_)?"5♠":"5♥"),"5♣","5♦"],k_))));};
const f709=(h_)=>{var k_=f707(h_,"♣");var a_=som((()=>{const u=[];for(const x_ of h_.h)u.push((zit("A",x_)));return u})());return plus(plus(plus(["RKC met ♣ als troef: ",a_," ",((gelijk(a_,1))?"aas":"azen")].join(''),((zit("H",h_.k("♣")))?" en ♣H":", geen ♣H")),[", dus ",k_," keycard",((gelijk(k_,1))?"":"s"),"."].join('')),((gelijk(k_,2))?[" Met twee keycards vertel je ook over ♣V: die heb je ",((zit("V",h_.k("♣")))?"wel":"niet"),"."].join(''):" 5♣ is 0 of 3, 5♦ is 1 of 4."));};
const f710=(h_)=>{var k_=f707(h_,"♣");var v_=(zit("V",h_.k("♣")));return ((k_<5) && (gelijk("5♦",op(["5♣","5♦",(waar(v_)?"5♠":"5♥"),"5♣","5♦"],k_))));};
const f711=(h_)=>{var k_=f707(h_,"♣");var v_=(zit("V",h_.k("♣")));return ((k_<5) && (gelijk("5♥",op(["5♣","5♦",(waar(v_)?"5♠":"5♥"),"5♣","5♦"],k_))));};
const f712=(h_)=>{var k_=f707(h_,"♣");var v_=(zit("V",h_.k("♣")));return ((k_<5) && (gelijk("5♠",op(["5♣","5♦",(waar(v_)?"5♠":"5♥"),"5♣","5♦"],k_))));};
const f713=(h_,M_="♥")=>((h_.p>=12) && (gelijk(f242(h_,0),plus("1",M_))) && (h_.n(M_)<=6) && (h_.n(op({"♥":"♠","♠":"♥"},M_))<=4) && (op(h_.q,1)<5));
const f714=(h_,f_=f713)=>(f247(h_) && f_(h_));
const f715=(h_)=>(h_.bal && (h_.p<=13));
const f716=(h_,an_=["♣","♦"])=>(()=>{const u=[];for(const s_ of an_)if(((h_.n(s_)>=4) && (gelijk(h_.n(s_),max((()=>{const u=[];for(const x_ of an_)u.push(h_.n(x_));return u})())))))u.push(s_);return u})();
const f717=(h_,s_="♣",M_="♥",lang_=f716)=>((gelijk(h_.n(M_),5)) && (gelijk(lang_(h_),[s_])) && (h_.p<=17));
const f718=(h_,s_="♦",M_="♥",lang_=f716)=>((gelijk(h_.n(M_),5)) && (gelijk(lang_(h_),[s_])) && (h_.p<=17));
const f719=(h_,M_="♥",an_=["♣","♦"])=>((gelijk(h_.n(M_),6)) && alle((()=>{const u=[];for(const s_ of an_)u.push((h_.n(s_)<4));return u})()));
const f720=(h_,een6_=f719)=>(een6_(h_) && (h_.p<=14));
const f721=(h_,een6_=f719)=>(een6_(h_) && (15<=h_.p && h_.p<=17));
const f722=(h_,s_="♣",M_="♥",lang_=f716)=>((gelijk(h_.n(M_),5)) && (gelijk(lang_(h_),[s_])) && (18<=h_.p && h_.p<=19));
const f723=(h_,s_="♦",M_="♥",lang_=f716)=>((gelijk(h_.n(M_),5)) && (gelijk(lang_(h_),[s_])) && (18<=h_.p && h_.p<=19));
const f724=(h_,M_="♠")=>((h_.p>=12) && (gelijk(f242(h_,0),plus("1",M_))) && (h_.n(M_)<=6) && (h_.n(op({"♥":"♠","♠":"♥"},M_))<=4) && (op(h_.q,1)<5));
const f725=(h_,f_=f724)=>(f247(h_) && f_(h_));
const f726=(h_,an_=["♣","♦","♥"])=>(()=>{const u=[];for(const s_ of an_)if(((h_.n(s_)>=4) && (gelijk(h_.n(s_),max((()=>{const u=[];for(const x_ of an_)u.push(h_.n(x_));return u})())))))u.push(s_);return u})();
const f727=(h_,s_="♣",M_="♠",lang_=f726)=>((gelijk(h_.n(M_),5)) && (gelijk(lang_(h_),[s_])) && (h_.p<=17));
const f728=(h_,s_="♦",M_="♠",lang_=f726)=>((gelijk(h_.n(M_),5)) && (gelijk(lang_(h_),[s_])) && (h_.p<=17));
const f729=(h_,s_="♥",M_="♠",lang_=f726)=>((gelijk(h_.n(M_),5)) && (gelijk(lang_(h_),[s_])) && (h_.p<=17));
const f730=(h_,M_="♠",an_=["♣","♦","♥"])=>((gelijk(h_.n(M_),6)) && alle((()=>{const u=[];for(const s_ of an_)u.push((h_.n(s_)<4));return u})()));
const f731=(h_,een6_=f730)=>(een6_(h_) && (h_.p<=14));
const f732=(h_,een6_=f730)=>(een6_(h_) && (15<=h_.p && h_.p<=17));
const f733=(h_,s_="♣",M_="♠",lang_=f726)=>((gelijk(h_.n(M_),5)) && (gelijk(lang_(h_),[s_])) && (18<=h_.p && h_.p<=19));
const f734=(h_,s_="♦",M_="♠",lang_=f726)=>((gelijk(h_.n(M_),5)) && (gelijk(lang_(h_),[s_])) && (18<=h_.p && h_.p<=19));
const f735=(h_,s_="♥",M_="♠",lang_=f726)=>((gelijk(h_.n(M_),5)) && (gelijk(lang_(h_),[s_])) && (18<=h_.p && h_.p<=19));
const f736=(h_,m_="♣")=>((gelijk(f667(plus("1",m_),h_),"1♥")) && (gelijk(h_.H,4)) && (h_.S<4) && (h_.p<=10) && (max(h_.D,h_.C)<6));
const f737=(h_,m_="♣")=>((gelijk(f667(plus("1",m_),h_),"1♥")) && (h_.S>=4));
const f738=(h_,f_=f736,S4_=f737)=>(f_(h_) || S4_(h_));
const f739=(h_)=>((5<=h_.H && h_.H<=6) && (h_.S<4) && (max(h_.D,h_.C)<=4));
const f740=(h_,f_=f738,rp_=f739)=>(rp_(h_) || f_(h_));
const f741=(h_,f_=f406)=>((h_.S<4) && f_(h_));
const f742=(h_)=>[h_.p," pt., 4 krt. ♥ en geen 4 krt. ♠: 1SA. Dat is 6-10 pt. Op 1♠ pas je niet."].join('');
const f743=(h_,T_=f93)=>((h_.S>=4) && (T_(h_)<=10));
const f744=(h_)=>f68(h_,"4 krt. ♠ en 6-10 pt.: 2♠.",f64(h_,"♠",4));
const f745=(h_,T_=f93)=>((h_.S>=4) && (11<=T_(h_) && T_(h_)<=12));
const f746=(h_)=>f68(h_,"4 krt. ♠ en 11-12 pt.: 3♠ nodigt uit.",f64(h_,"♠",4));
const f747=(h_,T_=f93)=>((h_.S>=4) && (13<=T_(h_) && T_(h_)<=17));
const f748=(h_)=>f68(h_,"4 krt. ♠ en 13+ pt.: 4♠.",f64(h_,"♠",4));
const f749=(h_,rp_=f739)=>(rp_(h_) && (6<=h_.p && h_.p<=10) && (gelijk(h_.H,5)));
const f750=(h_,rp_=f739)=>(rp_(h_) && (11<=h_.p && h_.p<=12));
const f751=(h_,rp_=f739)=>(rp_(h_) && (13<=h_.p && h_.p<=17));
const f752=(h_,m_="♦")=>((gelijk(f667(plus("1",m_),h_),"1♥")) && (gelijk(h_.H,4)) && (h_.S<4) && (h_.p<=10) && (max(h_.D,h_.C)<6));
const f753=(h_,m_="♦")=>((gelijk(f667(plus("1",m_),h_),"1♥")) && (h_.S>=4));
const f754=(h_,f_=f752,S4_=f753)=>(f_(h_) || S4_(h_));
const f755=(h_,f_=f754,rp_=f739)=>(rp_(h_) || f_(h_));
const f756=(h_,m_="♣",M_="♥")=>((h_.p>=12) && (gelijk(f242(h_,0),plus("1",m_))) && (h_.n(M_)>=3));
const f757=(h_,f_=f756)=>(f247(h_) && f_(h_));
const f758=(h_,M_="♥")=>f65(h_,M_,6);
const f759=(h_,T_=f758)=>(T_(h_)<=14);
const f760=(h_)=>f68(h_,"T/m 14 pt. pas je.",f64(h_,"♥",6));
const f761=(h_,T_=f758)=>(15<=T_(h_) && T_(h_)<=17);
const f762=(h_)=>f68(h_,"Met 15-17 pt. nodig je uit met 3♥.",f64(h_,"♥",6));
const f763=(h_,T_=f758)=>(T_(h_)>=18);
const f764=(h_)=>f68(h_,"Vanaf 18 pt. bied je 4♥.",f64(h_,"♥",6));
const f765=(h_,m_="♣",M_="♥")=>((gelijk(f667(plus("1",m_),h_),plus("2",M_))) && ((h_.p>=9) || (f63(h_)<=8)));
const f766=(h_)=>(h_.p<=8);
const f767=(h_)=>(h_.p>=9);
const f768=(h_,m_="♣",M_="♠")=>((h_.p>=12) && (gelijk(f242(h_,0),plus("1",m_))) && (h_.n(M_)>=3));
const f769=(h_,f_=f768)=>(f247(h_) && f_(h_));
const f770=(h_,M_="♠")=>f65(h_,M_,6);
const f771=(h_,T_=f770)=>(T_(h_)<=14);
const f772=(h_)=>f68(h_,"T/m 14 pt. pas je.",f64(h_,"♠",6));
const f773=(h_,T_=f770)=>(15<=T_(h_) && T_(h_)<=17);
const f774=(h_)=>f68(h_,"Met 15-17 pt. nodig je uit met 3♠.",f64(h_,"♠",6));
const f775=(h_,T_=f770)=>(T_(h_)>=18);
const f776=(h_)=>f68(h_,"Vanaf 18 pt. bied je 4♠.",f64(h_,"♠",6));
const f777=(h_,m_="♣",M_="♠")=>((gelijk(f667(plus("1",m_),h_),plus("2",M_))) && ((h_.p>=9) || (f63(h_)<=8)));
const f778=(h_,m_="♦",M_="♥")=>((h_.p>=12) && (gelijk(f242(h_,0),plus("1",m_))) && (h_.n(M_)>=3));
const f779=(h_,f_=f778)=>(f247(h_) && f_(h_));
const f780=(h_,m_="♦",M_="♥")=>((gelijk(f667(plus("1",m_),h_),plus("2",M_))) && ((h_.p>=9) || (f63(h_)<=8)));
const f781=(h_,m_="♦",M_="♠")=>((h_.p>=12) && (gelijk(f242(h_,0),plus("1",m_))) && (h_.n(M_)>=3));
const f782=(h_,f_=f781)=>(f247(h_) && f_(h_));
const f783=(h_,m_="♦",M_="♠")=>((gelijk(f667(plus("1",m_),h_),plus("2",M_))) && ((h_.p>=9) || (f63(h_)<=8)));
const f784=(h_,M_="♥")=>(gelijk(f667(plus("1",M_),h_),"1SA"));
const f785=(h_,s_="♣")=>((h_.n(s_)>=4) && (h_.p<=8));
const f786=(h_,s_="♣",M_="♥")=>((gelijk(h_.n(M_),2)) && (h_.n(s_)<=3) && (h_.p<=8));
const f787=(h_,s_="♣")=>((h_.n(s_)<=3) && (h_.p>=9));
const f788=(h_,s_="♣")=>((h_.n(s_)>=4) && (h_.p>=9));
const f789=(h_,s_="♦")=>((h_.n(s_)>=4) && (h_.p<=8));
const f790=(h_,s_="♦",M_="♥")=>((gelijk(h_.n(M_),2)) && (h_.n(s_)<=3) && (h_.p<=8));
const f791=(h_,s_="♦")=>((h_.n(s_)<=3) && (h_.p>=9));
const f792=(h_,s_="♦")=>((h_.n(s_)>=4) && (h_.p>=9));
const f793=(h_,M_="♠")=>(gelijk(f667(plus("1",M_),h_),"1SA"));
const f794=(h_,s_="♣",M_="♠")=>((gelijk(h_.n(M_),2)) && (h_.n(s_)<=3) && (h_.p<=8));
const f795=(h_,s_="♦",M_="♠")=>((gelijk(h_.n(M_),2)) && (h_.n(s_)<=3) && (h_.p<=8));
const f796=(h_,s_="♥")=>((h_.n(s_)>=4) && (h_.p<=8));
const f797=(h_,s_="♥",M_="♠")=>((gelijk(h_.n(M_),2)) && (h_.n(s_)<=3) && (h_.p<=8));
const f798=(h_,s_="♥")=>((h_.n(s_)<=3) && (h_.p>=9));
const f799=(h_,s_="♥")=>((h_.n(s_)>=4) && (h_.p>=9));
const f800=(h_,o_="♣")=>(gelijk(f667(plus("1",o_),h_),"1SA"));
const f801=(h_)=>(gelijk(h_.p,6));
const f802=(h_)=>(h_.p>=7);
const f803=(h_)=>[h_.p," pt. tegenover 18-19: 3SA. Passen doe je alleen met 6 pt."].join('');
const f804=(h_,o_="♦")=>(gelijk(f667(plus("1",o_),h_),"1SA"));
const f805=(h_,o_="♥")=>(gelijk(f667(plus("1",o_),h_),"1SA"));
const f806=(h_,o_="♠")=>(gelijk(f667(plus("1",o_),h_),"1SA"));
const f807=(h_,m_="♣")=>((h_.p>=12) && (gelijk(f242(h_,0),plus("1",m_))));
const f808=(h_,f_=f807)=>(f247(h_) && f_(h_));
const f809=(h_,m_="♣")=>(()=>{const u=[];for(const s_ of "♣♦♥♠")if(((!gelijk(s_,m_)) && (h_.n(s_)>=4)))u.push(s_);return u})();
const f810=(h_,m_="♣",vier_=f809)=>((gelijk(h_.n(m_),6)) && !waar(vier_(h_)));
const f811=(h_,zes_=f810)=>(zes_(h_) && (h_.p<=14));
const f812=(h_,zes_=f810)=>(zes_(h_) && (15<=h_.p && h_.p<=17));
const f813=(h_,s_="♦",m_="♣",vier_=f809)=>((h_.n(m_)>=5) && (h_.n(m_)>h_.n(s_)) && (gelijk(vier_(h_),[s_])) && (16<=h_.p && h_.p<=19));
const f814=(h_,s_="♥",m_="♣",vier_=f809)=>((h_.n(m_)>=5) && (h_.n(m_)>h_.n(s_)) && (gelijk(vier_(h_),[s_])) && (16<=h_.p && h_.p<=19));
const f815=(h_,s_="♠",m_="♣",vier_=f809)=>((h_.n(m_)>=5) && (h_.n(m_)>h_.n(s_)) && (gelijk(vier_(h_),[s_])) && (16<=h_.p && h_.p<=19));
const f816=(h_,m_="♣")=>((12<=h_.p && h_.p<=17) && h_.bal && (gelijk(f242(h_,0),plus("1",m_))));
const f817=(h_,f_=f816)=>(f247(h_) && f_(h_));
const f818=(h_)=>(h_.p<=12);
const f819=(h_)=>(h_.p>=13);
const f820=(h_,m_="♣",M_="♥")=>((gelijk(f667(plus("1",m_),h_),plus("1",M_))) && (h_.n(op({"♥":"♠","♠":"♥"},M_))<=4) && (h_.n(m_)<=3));
const f821=(h_,M_="♥")=>((h_.p<=10) && (h_.n(M_)<=5));
const f822=(h_)=>(h_.bal && (11<=h_.p && h_.p<=12));
const f823=(h_)=>(h_.bal && (13<=h_.p && h_.p<=15));
const f824=(h_,m_="♣",M_="♥")=>((h_.p>=12) && (gelijk(h_.n(m_),6)) && (gelijk(f667(["1",m_," > 1",M_].join(''),h_),plus("2",m_))));
const f825=(h_,f_=f824)=>(f247(h_) && f_(h_));
const f826=(h_,m_="♣",M_="♠")=>((gelijk(f667(plus("1",m_),h_),plus("1",M_))) && (h_.n(op({"♥":"♠","♠":"♥"},M_))<=4) && (h_.n(m_)<=3));
const f827=(h_,M_="♠")=>((h_.p<=10) && (h_.n(M_)<=5));
const f828=(h_,m_="♣",M_="♠")=>((h_.p>=12) && (gelijk(h_.n(m_),6)) && (gelijk(f667(["1",m_," > 1",M_].join(''),h_),plus("2",m_))));
const f829=(h_,f_=f828)=>(f247(h_) && f_(h_));
const f830=(h_,m_="♣")=>((h_.p>=12) && (gelijk(f667(["1",m_," > 1♥"].join(''),h_),"1♠")) && (h_.n(m_)<=5) && (op(h_.q,1)<5));
const f831=(h_)=>(f830(h_) || ((h_.p>=12) && (gelijk(h_.n("♣"),6)) && (gelijk(f667(["1","♣"," > 1♥"].join(''),h_),"1♠"))));
const f832=(h_,f_=f831)=>(f247(h_) && f_(h_));
const f833=(h_,m_="♣")=>(h_.n(m_)<6);
const f834=(h_,g_=f86)=>(f833(h_) && g_(h_));
const f835=(h_)=>[h_.p," pt.: passen. Vanaf 16 pt. nodig je uit met 2SA."].join('');
const f836=(h_)=>(16<=h_.p && h_.p<=17);
const f837=(h_,g_=f836)=>(f833(h_) && g_(h_));
const f838=(h_,m_="♣")=>((gelijk(h_.n(m_),6)) && (h_.p<=14));
const f839=(h_,m_="♣")=>((gelijk(h_.n(m_),6)) && (15<=h_.p && h_.p<=17));
const f840=(h_,n_="1♣ > 1♥ > 1♠")=>(gelijk(f667(n_,h_),"1SA"));
const f841=(h_,m_="♦")=>((h_.p>=12) && (gelijk(f242(h_,0),plus("1",m_))));
const f842=(h_,f_=f841)=>(f247(h_) && f_(h_));
const f843=(h_,m_="♦")=>(()=>{const u=[];for(const s_ of "♣♦♥♠")if(((!gelijk(s_,m_)) && (h_.n(s_)>=4)))u.push(s_);return u})();
const f844=(h_,m_="♦",vier_=f843)=>((gelijk(h_.n(m_),6)) && !waar(vier_(h_)));
const f845=(h_,zes_=f844)=>(zes_(h_) && (h_.p<=14));
const f846=(h_,zes_=f844)=>(zes_(h_) && (15<=h_.p && h_.p<=17));
const f847=(h_,s_="♥",m_="♦",vier_=f843)=>((h_.n(m_)>=5) && (h_.n(m_)>h_.n(s_)) && (gelijk(vier_(h_),[s_])) && (16<=h_.p && h_.p<=19));
const f848=(h_,s_="♠",m_="♦",vier_=f843)=>((h_.n(m_)>=5) && (h_.n(m_)>h_.n(s_)) && (gelijk(vier_(h_),[s_])) && (16<=h_.p && h_.p<=19));
const f849=(h_,m_="♦")=>((12<=h_.p && h_.p<=17) && h_.bal && (gelijk(f242(h_,0),plus("1",m_))));
const f850=(h_,f_=f849)=>(f247(h_) && f_(h_));
const f851=(h_,m_="♦",M_="♥")=>((gelijk(f667(plus("1",m_),h_),plus("1",M_))) && (h_.n(op({"♥":"♠","♠":"♥"},M_))<=4) && (h_.n(m_)<=3));
const f852=(h_,m_="♦",M_="♥")=>((h_.p>=12) && (gelijk(h_.n(m_),6)) && (gelijk(f667(["1",m_," > 1",M_].join(''),h_),plus("2",m_))));
const f853=(h_,f_=f852)=>(f247(h_) && f_(h_));
const f854=(h_,m_="♦",M_="♠")=>((gelijk(f667(plus("1",m_),h_),plus("1",M_))) && (h_.n(op({"♥":"♠","♠":"♥"},M_))<=4) && (h_.n(m_)<=3));
const f855=(h_,m_="♦",M_="♠")=>((h_.p>=12) && (gelijk(h_.n(m_),6)) && (gelijk(f667(["1",m_," > 1",M_].join(''),h_),plus("2",m_))));
const f856=(h_,f_=f855)=>(f247(h_) && f_(h_));
const f857=(h_,m_="♦")=>((h_.p>=12) && (gelijk(f667(["1",m_," > 1♥"].join(''),h_),"1♠")) && (h_.n(m_)<=5) && (op(h_.q,1)<5));
const f858=(h_)=>(f857(h_) || ((h_.p>=12) && (gelijk(h_.n("♦"),6)) && (gelijk(f667(["1","♦"," > 1♥"].join(''),h_),"1♠"))));
const f859=(h_,f_=f858)=>(f247(h_) && f_(h_));
const f860=(h_,m_="♦")=>(h_.n(m_)<6);
const f861=(h_,g_=f86)=>(f860(h_) && g_(h_));
const f862=(h_,g_=f836)=>(f860(h_) && g_(h_));
const f863=(h_,m_="♦")=>((gelijk(h_.n(m_),6)) && (h_.p<=14));
const f864=(h_,m_="♦")=>((gelijk(h_.n(m_),6)) && (15<=h_.p && h_.p<=17));
const f865=(h_,n_="1♦ > 1♥ > 1♠")=>(gelijk(f667(n_,h_),"1SA"));
const f866=(h_)=>(h_.p<=21);
const f867=(h_)=>(gelijk(h_.p,22));
const f868=(h_,a_="1♣",M_="♥")=>(gelijk(f667(a_,h_),plus("1",M_)));
const f869=(h_,T_=f66)=>(T_(h_)<=8);
const f870=(h_)=>f68(h_,"6-8 pt. is een minimum: passen.",f64(h_,"♥",4));
const f871=(h_,T_=f66)=>(T_(h_)>=9);
const f872=(h_)=>f68(h_,"Vanaf 9 pt. bied je de manche.",f64(h_,"♥",4));
const f873=(h_,a_="1♣",M_="♠")=>(gelijk(f667(a_,h_),plus("1",M_)));
const f874=(h_,T_=f78)=>(T_(h_)<=8);
const f875=(h_)=>f68(h_,"6-8 pt. is een minimum: passen.",f64(h_,"♠",4));
const f876=(h_,T_=f78)=>(T_(h_)>=9);
const f877=(h_)=>f68(h_,"Vanaf 9 pt. bied je de manche.",f64(h_,"♠",4));
const f878=(h_,a_="1♦",M_="♥")=>(gelijk(f667(a_,h_),plus("1",M_)));
const f879=(h_,a_="1♦",M_="♠")=>(gelijk(f667(a_,h_),plus("1",M_)));
const f880=(h_,a_="1♥",M_="♠")=>(gelijk(f667(a_,h_),plus("1",M_)));
const f881=(h_,n_="1♣ > 1♥")=>(gelijk(f667(n_,h_),"2SA"));
const f882=(h_,f_=f881)=>(f247(h_) && f_(h_));
const f883=(h_)=>(gelijk(h_.p,18));
const f884=(h_)=>(gelijk(h_.p,19));
const f885=(h_,n_="1♣ > 1♠")=>(gelijk(f667(n_,h_),"2SA"));
const f886=(h_,f_=f885)=>(f247(h_) && f_(h_));
const f887=(h_,n_="1♦ > 1♥")=>(gelijk(f667(n_,h_),"2SA"));
const f888=(h_,f_=f887)=>(f247(h_) && f_(h_));
const f889=(h_,n_="1♦ > 1♠")=>(gelijk(f667(n_,h_),"2SA"));
const f890=(h_,f_=f889)=>(f247(h_) && f_(h_));
const f891=(h_)=>(8<=h_.p && h_.p<=9);
const f892=(h_,M_="♥")=>(h_.n(M_)>=3);
const f893=(h_,M_="♠")=>(h_.n(M_)>=3);
const f894=(h_,M_="♠")=>(h_.n(M_)<4);
const f895=(h_,M_="♥")=>(h_.n(M_)<4);
const f896=(h_)=>((gelijk(h_.S,4)) && (gelijk(h_.p,22)));
const f897=(h_)=>!((gelijk(h_.S,4)) && (gelijk(h_.p,22)));
const f898=(h_)=>(h_.p<=9);
const f899=(h_,rest_=["♦","♥","♠"],s_="♣")=>((11<=h_.p && h_.p<=15) && alle((()=>{const u=[];for(const x_ of rest_)u.push((3<=h_.n(x_) && h_.n(x_)<=4));return u})()) && (h_.n(s_)<=2));
const f900=(h_,rest_=["♦","♥","♠"])=>((17<=h_.p && h_.p<=20) && (gelijk(som((()=>{const u=[];for(const x_ of rest_)u.push((h_.n(x_)>=5));return u})()),1)) && (max(h_.l)<=6));
const f901=(h_,un_=["♥","♠"],mn_=["♦"])=>((10<=h_.p && h_.p<=15) && een((()=>{const u=[];for(const M_ of un_)u.push((gelijk(h_.n(M_),4)));return u})()) && een((()=>{const u=[];for(const m_ of mn_)u.push((h_.n(m_)>=5));return u})()) && alle((()=>{const u=[];for(const M_ of un_)u.push((h_.n(M_)<5));return u})()));
const f902=(h_)=>((h_.S>=4) && (h_.H>=4) && (plus(h_.S,h_.H)<=9) && (6<=h_.p && h_.p<=10));
const f903=(h_)=>((h_.S>=5) && (h_.H>=5) && (8<=h_.p && h_.p<=11));
const f904=(h_,x_="♦",rest_=["♦","♥","♠"],un_=["♥","♠"])=>((11<=h_.p && h_.p<=15) && (h_.n(x_)>=5) && alle((()=>{const u=[];for(const y_ of rest_)if((!gelijk(y_,x_)))u.push((h_.n(y_)<4));return u})()));
const f905=(h_,x_="♥",rest_=["♦","♥","♠"],un_=["♥","♠"])=>((11<=h_.p && h_.p<=15) && (h_.n(x_)>=5) && alle((()=>{const u=[];for(const y_ of rest_)if((!gelijk(y_,x_)))u.push((h_.n(y_)<4));return u})()));
const f906=(h_,x_="♠",rest_=["♦","♥","♠"],un_=["♥","♠"])=>((11<=h_.p && h_.p<=15) && (h_.n(x_)>=5) && alle((()=>{const u=[];for(const y_ of rest_)if((!gelijk(y_,x_)))u.push((h_.n(y_)<4));return u})()));
const f907=(h_)=>((16<=h_.p && h_.p<=20) && h_.bal);
const f908=(h_,rest_=["♣","♥","♠"],s_="♦")=>((11<=h_.p && h_.p<=15) && alle((()=>{const u=[];for(const x_ of rest_)u.push((3<=h_.n(x_) && h_.n(x_)<=4));return u})()) && (h_.n(s_)<=2));
const f909=(h_,rest_=["♣","♥","♠"])=>((17<=h_.p && h_.p<=20) && (gelijk(som((()=>{const u=[];for(const x_ of rest_)u.push((h_.n(x_)>=5));return u})()),1)) && (max(h_.l)<=6));
const f910=(h_,un_=["♥","♠"],mn_=["♣"])=>((10<=h_.p && h_.p<=15) && een((()=>{const u=[];for(const M_ of un_)u.push((gelijk(h_.n(M_),4)));return u})()) && een((()=>{const u=[];for(const m_ of mn_)u.push((h_.n(m_)>=5));return u})()) && alle((()=>{const u=[];for(const M_ of un_)u.push((h_.n(M_)<5));return u})()));
const f911=(h_,x_="♣",rest_=["♣","♥","♠"])=>((10<=h_.p && h_.p<=15) && (h_.n(x_)>=5) && alle((()=>{const u=[];for(const y_ of rest_)if((!gelijk(y_,x_)))u.push((h_.n(y_)<4));return u})()));
const f912=(h_,x_="♥",rest_=["♣","♥","♠"],un_=["♥","♠"])=>((11<=h_.p && h_.p<=15) && (h_.n(x_)>=5) && alle((()=>{const u=[];for(const y_ of rest_)if((!gelijk(y_,x_)))u.push((h_.n(y_)<4));return u})()));
const f913=(h_,x_="♠",rest_=["♣","♥","♠"],un_=["♥","♠"])=>((11<=h_.p && h_.p<=15) && (h_.n(x_)>=5) && alle((()=>{const u=[];for(const y_ of rest_)if((!gelijk(y_,x_)))u.push((h_.n(y_)<4));return u})()));
const f914=(h_,rest_=["♣","♦","♠"],s_="♥")=>((11<=h_.p && h_.p<=15) && alle((()=>{const u=[];for(const x_ of rest_)u.push((3<=h_.n(x_) && h_.n(x_)<=4));return u})()) && (h_.n(s_)<=2));
const f915=(h_,rest_=["♣","♦","♠"])=>((17<=h_.p && h_.p<=20) && (gelijk(som((()=>{const u=[];for(const x_ of rest_)u.push((h_.n(x_)>=5));return u})()),1)) && (max(h_.l)<=6));
const f916=(h_,un_=["♠"],mn_=["♣","♦"])=>((10<=h_.p && h_.p<=15) && een((()=>{const u=[];for(const M_ of un_)u.push((gelijk(h_.n(M_),4)));return u})()) && een((()=>{const u=[];for(const m_ of mn_)u.push((h_.n(m_)>=5));return u})()) && alle((()=>{const u=[];for(const M_ of un_)u.push((h_.n(M_)<5));return u})()));
const f917=(h_,o_="♠",r_=[6,10])=>((h_.n(o_)>=5) && (max(h_.C,h_.D)>=5) && (op(r_,0)<=h_.p && h_.p<=op(r_,1)));
const f918=(h_)=>((h_.C>=5) && (h_.D>=5) && (8<=h_.p && h_.p<=11));
const f919=(h_,x_="♣",rest_=["♣","♦","♠"])=>((10<=h_.p && h_.p<=15) && (h_.n(x_)>=5) && alle((()=>{const u=[];for(const y_ of rest_)if((!gelijk(y_,x_)))u.push((h_.n(y_)<4));return u})()));
const f920=(h_,x_="♦",rest_=["♣","♦","♠"])=>((10<=h_.p && h_.p<=15) && (h_.n(x_)>=5) && alle((()=>{const u=[];for(const y_ of rest_)if((!gelijk(y_,x_)))u.push((h_.n(y_)<4));return u})()));
const f921=(h_,x_="♠",rest_=["♣","♦","♠"],un_=["♠"])=>((11<=h_.p && h_.p<=15) && (h_.n(x_)>=5) && alle((()=>{const u=[];for(const y_ of rest_)if((!gelijk(y_,x_)))u.push((h_.n(y_)<4));return u})()));
const f922=(h_,rest_=["♣","♦","♥"],s_="♠")=>((11<=h_.p && h_.p<=15) && alle((()=>{const u=[];for(const x_ of rest_)u.push((3<=h_.n(x_) && h_.n(x_)<=4));return u})()) && (h_.n(s_)<=2));
const f923=(h_,rest_=["♣","♦","♥"])=>((17<=h_.p && h_.p<=20) && (gelijk(som((()=>{const u=[];for(const x_ of rest_)u.push((h_.n(x_)>=5));return u})()),1)) && (max(h_.l)<=6));
const f924=(h_,un_=["♥"],mn_=["♣","♦"])=>((10<=h_.p && h_.p<=15) && een((()=>{const u=[];for(const M_ of un_)u.push((gelijk(h_.n(M_),4)));return u})()) && een((()=>{const u=[];for(const m_ of mn_)u.push((h_.n(m_)>=5));return u})()) && alle((()=>{const u=[];for(const M_ of un_)u.push((h_.n(M_)<5));return u})()));
const f925=(h_,o_="♥",r_=[8,11])=>((h_.n(o_)>=5) && (max(h_.C,h_.D)>=5) && (op(r_,0)<=h_.p && h_.p<=op(r_,1)));
const f926=(h_,x_="♣",rest_=["♣","♦","♥"])=>((10<=h_.p && h_.p<=15) && (h_.n(x_)>=5) && alle((()=>{const u=[];for(const y_ of rest_)if((!gelijk(y_,x_)))u.push((h_.n(y_)<4));return u})()));
const f927=(h_,x_="♦",rest_=["♣","♦","♥"])=>((10<=h_.p && h_.p<=15) && (h_.n(x_)>=5) && alle((()=>{const u=[];for(const y_ of rest_)if((!gelijk(y_,x_)))u.push((h_.n(y_)<4));return u})()));
const f928=(h_,x_="♥",rest_=["♣","♦","♥"])=>((10<=h_.p && h_.p<=15) && (h_.n(x_)>=5) && alle((()=>{const u=[];for(const y_ of rest_)if((!gelijk(y_,x_)))u.push((h_.n(y_)<4));return u})()));
const f929=(h_)=>((h_.S>=4) && (h_.H>=4) && (plus(h_.S,h_.H)<=9) && (10<=h_.p && h_.p<=15));
const f930=(h_)=>((max(h_.S,h_.H)>=6) && (min(h_.S,h_.H)<4) && (max(h_.D,h_.C)<5) && (10<=h_.p && h_.p<=15));
const f931=(h_,M_="♥")=>((gelijk(h_.n(M_),5)) && (h_.n(op({"♥":"♠","♠":"♥"},M_))<4) && (max(h_.C,h_.D)>=4) && (10<=h_.p && h_.p<=15));
const f932=(h_,M_="♠")=>((gelijk(h_.n(M_),5)) && (h_.n(op({"♥":"♠","♠":"♥"},M_))<4) && (max(h_.C,h_.D)>=4) && (10<=h_.p && h_.p<=15));
const f933=(h_)=>((h_.C>=5) && (h_.D>=5) && (10<=h_.p && h_.p<=15));
const f934=(h_)=>((16<=h_.p && h_.p<=18) && h_.bal);
const f935=(h_)=>((11<=h_.p && h_.p<=15) && h_.bal && (max(h_.S,h_.H)<5) && !(gelijk(h_.S,h_.H) && gelijk(h_.H,4)));
const f936=(h_,rest_=["♣","♥","♠"],X_="♦")=>((13<=h_.p && h_.p<=15) && alle((()=>{const u=[];for(const x_ of rest_)u.push((3<=h_.n(x_) && h_.n(x_)<=4));return u})()) && (h_.n(X_)<=2));
const f937=(h_)=>((16<=h_.p && h_.p<=18) && h_.bal && (max(h_.S,h_.H)<5));
const f938=(h_,x_="♣",rest_=["♣","♥","♠"])=>((12<=h_.p && h_.p<=15) && (h_.n(x_)>=6) && alle((()=>{const u=[];for(const y_ of rest_)if((!gelijk(y_,x_)))u.push((h_.n(y_)<4));return u})()) && (len(snij(uniek(h_.k(x_)),uniek("AHV")))>=2));
const f939=(h_)=>som((()=>{const u=[];for(const k_ of h_.h)u.push(f239(k_));return u})());
const f940=(h_,a_=["♥","♠"])=>((14<=h_.p && h_.p<=18) && alle((()=>{const u=[];for(const x_ of a_)u.push((h_.n(x_)>=5));return u})()) && (!waar(true) || (f939(h_)<=5)));
const f941=(h_,M_)=>(len(snij(uniek(h_.k(M_)),uniek("AHV")))>=2);
const f942=(h_,x_="♥",rest_=["♣","♥","♠"])=>(alle((()=>{const u=[];for(const y_ of rest_)if((!gelijk(y_,x_)))u.push((h_.n(y_)<4));return u})()) && f941(h_,x_));
const f943=(h_,x_="♥",kort_=f942)=>(kort_(h_) && (gelijk(h_.n(x_),5)) && (10<=h_.p && h_.p<=15));
const f944=(h_,x_="♥",kort_=f942)=>(kort_(h_) && (gelijk(h_.n(x_),6)) && (10<=h_.p && h_.p<=11));
const f945=(h_,x_="♥",kort_=f942)=>(kort_(h_) && (gelijk(h_.n(x_),6)) && (12<=h_.p && h_.p<=15));
const f946=(h_,x_="♠",rest_=["♣","♥","♠"])=>(alle((()=>{const u=[];for(const y_ of rest_)if((!gelijk(y_,x_)))u.push((h_.n(y_)<4));return u})()) && f941(h_,x_));
const f947=(h_,x_="♠",kort_=f946)=>(kort_(h_) && (gelijk(h_.n(x_),5)) && (10<=h_.p && h_.p<=15));
const f948=(h_,x_="♠",kort_=f946)=>(kort_(h_) && (gelijk(h_.n(x_),6)) && (10<=h_.p && h_.p<=11));
const f949=(h_,x_="♠",kort_=f946)=>(kort_(h_) && (gelijk(h_.n(x_),6)) && (12<=h_.p && h_.p<=15));
const f950=(h_,rest_=["♣","♦","♠"],X_="♥")=>((13<=h_.p && h_.p<=15) && alle((()=>{const u=[];for(const x_ of rest_)u.push((3<=h_.n(x_) && h_.n(x_)<=4));return u})()) && (h_.n(X_)<=2));
const f951=(h_,x_="♣",rest_=["♣","♦","♠"])=>((12<=h_.p && h_.p<=15) && (h_.n(x_)>=6) && alle((()=>{const u=[];for(const y_ of rest_)if((!gelijk(y_,x_)))u.push((h_.n(y_)<4));return u})()) && (len(snij(uniek(h_.k(x_)),uniek("AHV")))>=2));
const f952=(h_,x_="♦",rest_=["♣","♦","♠"])=>((12<=h_.p && h_.p<=15) && (h_.n(x_)>=6) && alle((()=>{const u=[];for(const y_ of rest_)if((!gelijk(y_,x_)))u.push((h_.n(y_)<4));return u})()) && (len(snij(uniek(h_.k(x_)),uniek("AHV")))>=2));
const f953=(h_,a_=["♣","♠"])=>((14<=h_.p && h_.p<=18) && alle((()=>{const u=[];for(const x_ of a_)u.push((h_.n(x_)>=5));return u})()) && (!waar(true) || (f939(h_)<=5)));
const f954=(h_,a_=["♦","♠"])=>((14<=h_.p && h_.p<=18) && alle((()=>{const u=[];for(const x_ of a_)u.push((h_.n(x_)>=5));return u})()) && (!waar(true) || (f939(h_)<=5)));
const f955=(h_,a_=["♣","♦"])=>((14<=h_.p && h_.p<=18) && alle((()=>{const u=[];for(const x_ of a_)u.push((h_.n(x_)>=5));return u})()) && (!waar(true) || (f939(h_)<=5)));
const f956=(h_,x_="♠",rest_=["♣","♦","♠"])=>(alle((()=>{const u=[];for(const y_ of rest_)if((!gelijk(y_,x_)))u.push((h_.n(y_)<4));return u})()) && f941(h_,x_));
const f957=(h_,x_="♠",kort_=f956)=>(kort_(h_) && (gelijk(h_.n(x_),5)) && (10<=h_.p && h_.p<=15));
const f958=(h_,x_="♠",kort_=f956)=>(kort_(h_) && (gelijk(h_.n(x_),6)) && (10<=h_.p && h_.p<=11));
const f959=(h_,x_="♠",kort_=f956)=>(kort_(h_) && (gelijk(h_.n(x_),6)) && (12<=h_.p && h_.p<=15));
const f960=(h_,rest_=["♣","♦","♥"],X_="♠")=>((13<=h_.p && h_.p<=15) && alle((()=>{const u=[];for(const x_ of rest_)u.push((3<=h_.n(x_) && h_.n(x_)<=4));return u})()) && (h_.n(X_)<=2));
const f961=(h_,x_="♣",rest_=["♣","♦","♥"])=>((12<=h_.p && h_.p<=15) && (h_.n(x_)>=6) && alle((()=>{const u=[];for(const y_ of rest_)if((!gelijk(y_,x_)))u.push((h_.n(y_)<4));return u})()) && (len(snij(uniek(h_.k(x_)),uniek("AHV")))>=2));
const f962=(h_,x_="♦",rest_=["♣","♦","♥"])=>((12<=h_.p && h_.p<=15) && (h_.n(x_)>=6) && alle((()=>{const u=[];for(const y_ of rest_)if((!gelijk(y_,x_)))u.push((h_.n(y_)<4));return u})()) && (len(snij(uniek(h_.k(x_)),uniek("AHV")))>=2));
const f963=(h_,x_="♥",rest_=["♣","♦","♥"])=>((12<=h_.p && h_.p<=15) && (h_.n(x_)>=6) && alle((()=>{const u=[];for(const y_ of rest_)if((!gelijk(y_,x_)))u.push((h_.n(y_)<4));return u})()) && (len(snij(uniek(h_.k(x_)),uniek("AHV")))>=2));
const f964=(h_,a_=["♣","♥"])=>((14<=h_.p && h_.p<=18) && alle((()=>{const u=[];for(const x_ of a_)u.push((h_.n(x_)>=5));return u})()) && (!waar(true) || (f939(h_)<=5)));
const f965=(h_,a_=["♦","♥"])=>((14<=h_.p && h_.p<=18) && alle((()=>{const u=[];for(const x_ of a_)u.push((h_.n(x_)>=5));return u})()) && (!waar(true) || (f939(h_)<=5)));
const f966=(h_,s_="♣")=>((h_.n(s_)<5) && (max(h_.l)<=5));
const f967=(h_,x_,A_=["♦","♥","♠"])=>((h_.n(x_)>=4) && alle((()=>{const u=[];for(const y_ of A_)if((!gelijk(y_,x_)))u.push((h_.n(y_)<h_.n(x_)));return u})()));
const f968=(h_,x_="♦",lang_=f967)=>((h_.p<=7) && lang_(h_,x_));
const f969=(h_,x_="♥",lang_=f967)=>((h_.p<=7) && lang_(h_,x_));
const f970=(h_,x_="♠",lang_=f967)=>((h_.p<=7) && lang_(h_,x_));
const f971=(h_,s_="♦")=>((h_.n(s_)<5) && (max(h_.l)<=5));
const f972=(h_,x_,A_=["♣","♥","♠"])=>((h_.n(x_)>=4) && alle((()=>{const u=[];for(const y_ of A_)if((!gelijk(y_,x_)))u.push((h_.n(y_)<h_.n(x_)));return u})()));
const f973=(h_,x_="♣",lang_=f972)=>((h_.p<=7) && lang_(h_,x_));
const f974=(h_,x_="♥",lang_=f972)=>((h_.p<=7) && lang_(h_,x_));
const f975=(h_,x_="♠",lang_=f972)=>((h_.p<=7) && lang_(h_,x_));
const f976=(h_,s_="♥")=>((h_.n(s_)<5) && (max(h_.l)<=5));
const f977=(h_,x_,A_=["♣","♦","♠"])=>((h_.n(x_)>=4) && alle((()=>{const u=[];for(const y_ of A_)if((!gelijk(y_,x_)))u.push((h_.n(y_)<h_.n(x_)));return u})()));
const f978=(h_,x_="♣",lang_=f977)=>((h_.p<=7) && lang_(h_,x_));
const f979=(h_,x_="♦",lang_=f977)=>((h_.p<=7) && lang_(h_,x_));
const f980=(h_,x_="♠",lang_=f977)=>((h_.p<=7) && lang_(h_,x_));
const f981=(h_,s_="♠")=>((h_.n(s_)<5) && (max(h_.l)<=5));
const f982=(h_,x_,A_=["♣","♦","♥"])=>((h_.n(x_)>=4) && alle((()=>{const u=[];for(const y_ of A_)if((!gelijk(y_,x_)))u.push((h_.n(y_)<h_.n(x_)));return u})()));
const f983=(h_,x_="♣",lang_=f982)=>((h_.p<=7) && lang_(h_,x_));
const f984=(h_,x_="♦",lang_=f982)=>((h_.p<=7) && lang_(h_,x_));
const f985=(h_,x_="♥",lang_=f982)=>((h_.p<=7) && lang_(h_,x_));
const f986=(h_)=>(max(h_.l)<=6);
const f987=(h_,y_="♦")=>((h_.p<=7) && (h_.n(y_)<=3));
const f988=(h_,y_="♥")=>((h_.p<=7) && (h_.n(y_)<=3));
const f989=(h_,y_="♠")=>((h_.p<=7) && (h_.n(y_)<=3));
const f990=(h_,m_="♦")=>((h_.p<=7) && (h_.n(m_)>=3) && (max(h_.S,h_.H)<=3));
const f991=(h_,m_="♦")=>((h_.p<=7) && (h_.n(m_)<=2) && (min(h_.S,h_.H)>=4));
const f992=(h_,m_="♣")=>((h_.p<=7) && (h_.n(m_)>=3) && (max(h_.S,h_.H)<=3));
const f993=(h_,m_="♣")=>((h_.p<=7) && (h_.n(m_)<=2) && (min(h_.S,h_.H)>=4));
const f994=(h_)=>((h_.C>=5) && (h_.D<5));
const f995=(h_)=>((h_.D>=5) && (h_.C<5));
const f996=(h_,M_="♠")=>((h_.p<=7) && (h_.n(M_)>=4));
const f997=(h_,M_="♠")=>((h_.p<=7) && (h_.n(M_)<=2) && (min(h_.C,h_.D)>=3));
const f998=(h_,M_="♥")=>((h_.p<=7) && (h_.n(M_)>=4));
const f999=(h_,M_="♥")=>((h_.p<=7) && (h_.n(M_)<=2) && (min(h_.C,h_.D)>=3));
const f1000=(h_)=>((h_.p<=7) && (h_.H>=3) && (h_.H>h_.S));
const f1001=(h_)=>((h_.p<=7) && (h_.S>=3) && (h_.S>h_.H));
const f1002=(h_)=>((h_.p<=7) && (gelijk(h_.S,h_.H)));
const f1003=(h_)=>((8<=h_.p && h_.p<=11) && (h_.H>=4) && (h_.H>h_.S));
const f1004=(h_)=>((8<=h_.p && h_.p<=11) && (h_.S>=4) && (h_.S>h_.H));
const f1005=(h_)=>(h_.H>h_.S);
const f1006=(h_)=>((h_.p<=7) || ((8<=h_.p && h_.p<=11) && (h_.H<=2)));
const f1007=(h_)=>plus("2♥: partner past met ♥ of verbetert naar 2♠.",((h_.p>=8)?" Met 2♠ zou je kansen op de manche in ♥ beloven, en daar heb je geen steun.":""));
const f1008=(h_)=>((8<=h_.p && h_.p<=11) && (h_.H>=3) && (h_.S<=2));
const f1009=(h_)=>(12<=h_.p && h_.p<=15);
const f1010=(h_)=>(h_.H>=6);
const f1011=(h_)=>(h_.S>=6);
const f1012=(h_,M_="♥")=>(((2<=h_.n(M_) && h_.n(M_)<4) && (h_.p<=9)) || ((h_.n(M_)>=4) && (h_.p<=5)));
const f1013=(h_,M_="♥")=>(((gelijk(h_.n(M_),3)) && (h_.p>=6))?["Voor 3",M_," heb je een 4 krt. nodig: je speelt 2",M_,"."].join(''):["Te zwak om verder te gaan: je speelt 2",M_,"."].join(''));
const f1014=(h_,M_="♥")=>((h_.n(M_)>=4) && (6<=h_.p && h_.p<=9));
const f1015=(h_,M_="♥")=>((h_.n(M_)<=2) && (10<=h_.p && h_.p<=14));
const f1016=(h_,M_="♥")=>((h_.n(M_)<=1) && (min(h_.C,h_.D)>=3) && (h_.p<=9));
const f1017=(h_)=>((h_.C>=4) && (h_.D<4));
const f1018=(h_)=>((h_.D>=4) && (h_.C<4));
const f1019=(h_,M_="♠")=>(((2<=h_.n(M_) && h_.n(M_)<4) && (h_.p<=9)) || ((h_.n(M_)>=4) && (h_.p<=5)));
const f1020=(h_,M_="♠")=>(((gelijk(h_.n(M_),3)) && (h_.p>=6))?["Voor 3",M_," heb je een 4 krt. nodig: je speelt 2",M_,"."].join(''):["Te zwak om verder te gaan: je speelt 2",M_,"."].join(''));
const f1021=(h_,M_="♠")=>((h_.n(M_)>=4) && (6<=h_.p && h_.p<=9));
const f1022=(h_,M_="♠")=>((h_.n(M_)<=2) && (10<=h_.p && h_.p<=14));
const f1023=(h_,M_="♠")=>((h_.n(M_)<=1) && (min(h_.C,h_.D)>=3) && (h_.p<=9));
const f1024=(h_)=>((max(h_.l)<=6) && (h_.p<=11));
const f1025=(h_)=>(h_.C>h_.D);
const f1026=(h_)=>(h_.D>h_.C);
const f1027=(h_,X_="♦")=>((h_.n(X_)<=4) && (max(h_.l)<=6));
const f1028=(h_,rest_=["♣","♥","♠"])=>(()=>{const u=[];for(const x_ of rest_)if((h_.n(x_)>=4))u.push(x_);return u})();
const f1029=(h_,x_="♥",l4_=f1028)=>((h_.p<=7) && (gelijk(l4_(h_),[x_])));
const f1030=(h_,x_="♠",l4_=f1028)=>((h_.p<=7) && (gelijk(l4_(h_),[x_])));
const f1031=(h_,l4_=f1028,X_="♦")=>((h_.p<=7) && (gelijk(len(l4_(h_)),1)) && ((x=>"♣♦♥♠".indexOf(x))(op(l4_(h_),0))<(x=>"♣♦♥♠".indexOf(x))(X_)));
const f1032=(h_,x_="♣",l4_=f1028)=>((8<=h_.p && h_.p<=11) && (gelijk(l4_(h_),[x_])));
const f1033=(h_,x_="♥",l4_=f1028)=>((8<=h_.p && h_.p<=11) && (gelijk(l4_(h_),[x_])));
const f1034=(h_,x_="♠",l4_=f1028)=>((8<=h_.p && h_.p<=11) && (gelijk(l4_(h_),[x_])));
const f1035=(h_,X_="♦")=>((12<=h_.p && h_.p<=15) && h_.bal && h_.st(X_) && (max(h_.S,h_.H)<((!gelijk(X_,"♦"))?4:4)));
const f1036=(h_,X_="♦")=>((12<=h_.p && h_.p<=15) && h_.bal && h_.nost(X_) && (max(h_.S,h_.H)<4));
const f1037=(h_,x_,rest_=["♣","♥","♠"])=>(gelijk((()=>{const u=[];for(const y_ of rest_)if((h_.n(y_)>=4))u.push(y_);return u})(),[x_]));
const f1038=(h_,een4_=f1037)=>((h_.p<=7) && een4_(h_,"♣"));
const f1039=(h_,X_="♦",y_="♥")=>((11<=h_.p && h_.p<=13) && h_.bal && h_.st(X_) && (h_.n(y_)<=2) && (max(h_.l)<5));
const f1040=(h_,X_="♦",y_="♥")=>((14<=h_.p && h_.p<=15) && h_.bal && h_.st(X_) && (h_.n(y_)<=2) && (max(h_.l)<5));
const f1041=(h_,X_="♦",y_="♠")=>((11<=h_.p && h_.p<=13) && h_.bal && h_.st(X_) && (h_.n(y_)<=2) && (max(h_.l)<5));
const f1042=(h_,X_="♦",y_="♠")=>((14<=h_.p && h_.p<=15) && h_.bal && h_.st(X_) && (h_.n(y_)<=2) && (max(h_.l)<5));
const f1043=(h_,X_="♥")=>((h_.n(X_)<=4) && (max(h_.l)<=6));
const f1044=(h_,rest_=["♣","♦","♠"])=>(()=>{const u=[];for(const x_ of rest_)if((h_.n(x_)>=4))u.push(x_);return u})();
const f1045=(h_,x_="♠",l4_=f1044)=>((h_.p<=7) && (gelijk(l4_(h_),[x_])));
const f1046=(h_,l4_=f1044,X_="♥")=>((h_.p<=7) && (gelijk(len(l4_(h_)),1)) && ((x=>"♣♦♥♠".indexOf(x))(op(l4_(h_),0))<(x=>"♣♦♥♠".indexOf(x))(X_)));
const f1047=(h_,x_="♣",l4_=f1044)=>((8<=h_.p && h_.p<=11) && (gelijk(l4_(h_),[x_])));
const f1048=(h_,x_="♦",l4_=f1044)=>((8<=h_.p && h_.p<=11) && (gelijk(l4_(h_),[x_])));
const f1049=(h_,x_="♠",l4_=f1044)=>((8<=h_.p && h_.p<=11) && (gelijk(l4_(h_),[x_])));
const f1050=(h_,X_="♥")=>((12<=h_.p && h_.p<=15) && h_.bal && h_.st(X_) && (max(h_.S,h_.H)<((!gelijk(X_,"♦"))?4:4)));
const f1051=(h_,X_="♥")=>((12<=h_.p && h_.p<=15) && h_.bal && h_.nost(X_) && (max(h_.S,h_.H)<4));
const f1052=(h_,x_,rest_=["♣","♦","♠"])=>(gelijk((()=>{const u=[];for(const y_ of rest_)if((h_.n(y_)>=4))u.push(y_);return u})(),[x_]));
const f1053=(h_,een4_=f1052)=>((h_.p<=7) && een4_(h_,"♣"));
const f1054=(h_,x_="♦",een4_=f1052)=>((h_.p<=7) && een4_(h_,x_));
const f1055=(h_,X_="♥",y_="♠")=>((11<=h_.p && h_.p<=13) && h_.bal && h_.st(X_) && (h_.n(y_)<=2) && (max(h_.l)<5));
const f1056=(h_,X_="♥",y_="♠")=>((14<=h_.p && h_.p<=15) && h_.bal && h_.st(X_) && (h_.n(y_)<=2) && (max(h_.l)<5));
const f1057=(h_,X_="♠")=>((h_.n(X_)<=4) && (max(h_.l)<=6));
const f1058=(h_,rest_=["♣","♦","♥"])=>(()=>{const u=[];for(const x_ of rest_)if((h_.n(x_)>=4))u.push(x_);return u})();
const f1059=(h_,l4_=f1058,X_="♠")=>((h_.p<=7) && (gelijk(len(l4_(h_)),1)) && ((x=>"♣♦♥♠".indexOf(x))(op(l4_(h_),0))<(x=>"♣♦♥♠".indexOf(x))(X_)));
const f1060=(h_,x_="♣",l4_=f1058)=>((8<=h_.p && h_.p<=11) && (gelijk(l4_(h_),[x_])));
const f1061=(h_,x_="♦",l4_=f1058)=>((8<=h_.p && h_.p<=11) && (gelijk(l4_(h_),[x_])));
const f1062=(h_,x_="♥",l4_=f1058)=>((8<=h_.p && h_.p<=11) && (gelijk(l4_(h_),[x_])));
const f1063=(h_,X_="♠")=>((12<=h_.p && h_.p<=15) && h_.bal && h_.st(X_) && (max(h_.S,h_.H)<((!gelijk(X_,"♦"))?4:4)));
const f1064=(h_,X_="♠")=>((12<=h_.p && h_.p<=15) && h_.bal && h_.nost(X_) && (max(h_.S,h_.H)<4));
const f1065=(h_,x_,rest_=["♣","♦","♥"])=>(gelijk((()=>{const u=[];for(const y_ of rest_)if((h_.n(y_)>=4))u.push(y_);return u})(),[x_]));
const f1066=(h_,een4_=f1065)=>((h_.p<=7) && een4_(h_,"♣"));
const f1067=(h_,x_="♦",een4_=f1065)=>((h_.p<=7) && een4_(h_,x_));
const f1068=(h_,x_="♥",een4_=f1065)=>((h_.p<=7) && een4_(h_,x_));
const f1069=(h_,kw_)=>(waar(f566(h_))?"1♣":f242(h_,kw_));
const f1070=(b_,kw_)=>{var w_=(h_)=>{if((zit(b_,{"2♣":"6-10 pt. met 4/4 of 5/4 in de hoge kleuren: zwakke 2♣.","2♦":"6 krt. hoog en 9-11 pt.: Multi. Dat gaat voor de regel van 20.","1SA":"Evenwichtig met 14-17 pt.","2SA":"Evenwichtig met 20-22 pt.","1♠":"5+ krt. ♠ en genoeg om te openen (12 pt. of de regel van 20).","1♥":"5+ krt. ♥ en genoeg om te openen (12 pt. of de regel van 20).","1♦":"Geen 5 krt. hoog en niet geschikt voor 1SA: 1♦ met 4+ krt. ♦.","1♣":"Geen 5 krt. hoog en niet geschikt voor 1SA: 1♣."}))){return op({"2♣":"6-10 pt. met 4/4 of 5/4 in de hoge kleuren: zwakke 2♣.","2♦":"6 krt. hoog en 9-11 pt.: Multi. Dat gaat voor de regel van 20.","1SA":"Evenwichtig met 14-17 pt.","2SA":"Evenwichtig met 20-22 pt.","1♠":"5+ krt. ♠ en genoeg om te openen (12 pt. of de regel van 20).","1♥":"5+ krt. ♥ en genoeg om te openen (12 pt. of de regel van 20).","1♦":"Geen 5 krt. hoog en niet geschikt voor 1SA: 1♦ met 4+ krt. ♦.","1♣":"Geen 5 krt. hoog en niet geschikt voor 1SA: 1♣."},b_);}if((gelijk(b_,"pas"))){if((gelijk(max(h_.S,h_.H),7))){return ["7 krt., maar te weinig slagen: voor 3♥ of 3♠ heb je er ",(waar(kw_)?"kwetsbaar 7":"niet kwetsbaar 6")," nodig. Je past."].join('');}if((waar(kw_) && (max(h_.S,h_.H)>=5) && (h_.p>=6))){return "Kwetsbaar moet een 2♥/2♠-opening 10-11 pt. met een 5 krt. zijn. Hier pas je dus.";}return "Geen openingskracht en geen hand voor een zwakke opening: passen.";}if((gelijk(op(b_,0),"3"))){return ["7 krt. ",op(b_,1)," en ",h_.p," pt.: preventief ",b_,". Je hebt zelf ",(waar(kw_)?"7 slagen, en die heb je kwetsbaar ook nodig":"minstens 6 slagen, genoeg als je niet kwetsbaar bent"),"."].join('');}var n_=max(h_.S,h_.H);return plus(plus([n_," krt. ",op(b_,1)," en ",h_.p," pt.: Zwakke 2♥/2♠."].join(''),(waar(kw_)?" Kwetsbaar is dat 10-11 pt. met precies een 5 krt.":" Niet kwetsbaar mag dat met 6-11 pt. en een 5 krt., of 6-8 pt. en een 6 krt.")),((waar(true) && (gelijk(n_,5)) && (h_.p>=10) && (plus(plus(h_.p,op(h_.q,0)),op(h_.q,1))>=20))?" De regel van 20 klopt niet, want een kale heer, vrouw of boer telt daarbij één punt minder.":""));};return w_;};
const f1071=(h_)=>((h_.p<=11) && !waar(h_.r20) && (max(h_.l)<=((h_.p>=6)?5:6)) && !((h_.p>=9) && (max(h_.S,h_.H)>=5)));
const f1072=(h_,s_="♣",a_="♦")=>((12<=h_.p && h_.p<=14) && (max(h_.S,h_.H)<5) && (max(h_.l)<=5) && (h_.n(s_)>=((gelijk(s_,"♣"))?3:4)) && (h_.n(s_)>h_.n(a_)));
const f1073=(h_,s_="♦",a_="♣")=>((12<=h_.p && h_.p<=14) && (max(h_.S,h_.H)<5) && (max(h_.l)<=5) && (h_.n(s_)>=((gelijk(s_,"♣"))?3:4)) && (h_.n(s_)>h_.n(a_)));
const f1074=(h_,s_="♥")=>((12<=h_.p && h_.p<=15) && (gelijk(h_.n(s_),5)) && (max((()=>{const u=[];for(const x_ of "♠♥♦♣")if((!gelijk(x_,s_)))u.push(h_.n(x_));return u})())<=4));
const f1075=(h_,s_="♠")=>((12<=h_.p && h_.p<=15) && (gelijk(h_.n(s_),5)) && (max((()=>{const u=[];for(const x_ of "♠♥♦♣")if((!gelijk(x_,s_)))u.push(h_.n(x_));return u})())<=4));
const f1076=(h_)=>((15<=h_.p && h_.p<=17) && h_.bal && (max(h_.S,h_.H)<5));
const f1077=(h_,s_="♦")=>((6<=h_.p && h_.p<=10) && (gelijk(h_.n(s_),6)) && alle((()=>{const u=[];for(const M_ of "♥♠")if((!gelijk(M_,s_)))u.push((h_.n(M_)<4));return u})()));
const f1078=(h_,s_="♥")=>((6<=h_.p && h_.p<=10) && (gelijk(h_.n(s_),6)) && alle((()=>{const u=[];for(const M_ of "♥♠")if((!gelijk(M_,s_)))u.push((h_.n(M_)<4));return u})()));
const f1079=(h_,s_="♠")=>((6<=h_.p && h_.p<=10) && (gelijk(h_.n(s_),6)) && alle((()=>{const u=[];for(const M_ of "♥♠")if((!gelijk(M_,s_)))u.push((h_.n(M_)<4));return u})()));
const f1080=(h_,z_)=>((h_.p<=8) && (max(h_.l)<=5) && ((zit("SA",z_)) || (h_.n(op(z_,2))<=2)));
const openen=f1069,owhy=f1070,openhand=f666,stil=f1071,OPENT={"(1♣)":f1072,"(1♦)":f1073,"(1♥)":f1074,"(1♠)":f1075,"(1SA sterk)":f1076,"(2♦ zwak)":f1077,"(2♥)":f1078,"(2♠)":f1079},zstil=f1080,als={"(1♣) > dbl > 1♦": "(1♣) > dbl > zonder sprong", "(1♣) > dbl > 2♦": "(1♣) > dbl > met sprong", "(1♣) > dbl > 1♥": "(1♣) > dbl > zonder sprong", "(1♣) > dbl > 2♥": "(1♣) > dbl > met sprong", "(1♣) > dbl > 1♠": "(1♣) > dbl > zonder sprong", "(1♣) > dbl > 2♠": "(1♣) > dbl > met sprong", "(1♣) > dbl > 2♣": "(1♣) > dbl > cuebid", "(1♦) > dbl > 2♣": "(1♦) > dbl > zonder sprong", "(1♦) > dbl > 3♣": "(1♦) > dbl > met sprong", "(1♦) > dbl > 1♥": "(1♦) > dbl > zonder sprong", "(1♦) > dbl > 2♥": "(1♦) > dbl > met sprong", "(1♦) > dbl > 1♠": "(1♦) > dbl > zonder sprong", "(1♦) > dbl > 2♠": "(1♦) > dbl > met sprong", "(1♦) > dbl > 2♦": "(1♦) > dbl > cuebid", "(1♥) > dbl > 2♣": "(1♥) > dbl > zonder sprong", "(1♥) > dbl > 3♣": "(1♥) > dbl > met sprong", "(1♥) > dbl > 2♦": "(1♥) > dbl > zonder sprong", "(1♥) > dbl > 3♦": "(1♥) > dbl > met sprong", "(1♥) > dbl > 1♠": "(1♥) > dbl > zonder sprong", "(1♥) > dbl > 2♠": "(1♥) > dbl > met sprong", "(1♥) > dbl > 2♥": "(1♥) > dbl > cuebid", "(1♠) > dbl > 2♣": "(1♠) > dbl > zonder sprong", "(1♠) > dbl > 3♣": "(1♠) > dbl > met sprong", "(1♠) > dbl > 2♦": "(1♠) > dbl > zonder sprong", "(1♠) > dbl > 3♦": "(1♠) > dbl > met sprong", "(1♠) > dbl > 2♥": "(1♠) > dbl > zonder sprong", "(1♠) > dbl > 3♥": "(1♠) > dbl > met sprong", "(1♠) > dbl > 2♠": "(1♠) > dbl > cuebid", "(1♣) > 1♦ > 2♦": "(1♣) > 1♦ > steun", "(1♣) > 1♦ > 2♣": "(1♣) > 1♦ > cuebid", "(1♣) > 1♦ > 1♥": "(1♣) > 1♦ > nieuwe kleur", "(1♣) > 1♦ > 1♠": "(1♣) > 1♦ > nieuwe kleur", "(1♣) > 1♥ > 2♥": "(1♣) > 1♥ > steun", "(1♣) > 1♥ > 2♣": "(1♣) > 1♥ > cuebid", "(1♣) > 1♥ > 2♦": "(1♣) > 1♥ > nieuwe kleur", "(1♣) > 1♥ > 1♠": "(1♣) > 1♥ > nieuwe kleur", "(1♣) > 1♠ > 2♠": "(1♣) > 1♠ > steun", "(1♣) > 1♠ > 2♣": "(1♣) > 1♠ > cuebid", "(1♣) > 1♠ > 2♦": "(1♣) > 1♠ > nieuwe kleur", "(1♣) > 1♠ > 2♥": "(1♣) > 1♠ > nieuwe kleur", "(1♦) > 1♥ > 2♥": "(1♦) > 1♥ > steun", "(1♦) > 1♥ > 2♦": "(1♦) > 1♥ > cuebid", "(1♦) > 1♥ > 2♣": "(1♦) > 1♥ > nieuwe kleur", "(1♦) > 1♥ > 1♠": "(1♦) > 1♥ > nieuwe kleur", "(1♦) > 1♠ > 2♠": "(1♦) > 1♠ > steun", "(1♦) > 1♠ > 2♦": "(1♦) > 1♠ > cuebid", "(1♦) > 1♠ > 2♣": "(1♦) > 1♠ > nieuwe kleur", "(1♦) > 1♠ > 2♥": "(1♦) > 1♠ > nieuwe kleur", "(1♥) > 1♠ > 2♠": "(1♥) > 1♠ > steun", "(1♥) > 1♠ > 2♥": "(1♥) > 1♠ > cuebid", "(1♥) > 1♠ > 2♣": "(1♥) > 1♠ > nieuwe kleur", "(1♥) > 1♠ > 2♦": "(1♥) > 1♠ > nieuwe kleur", "(1♣) > 1SA > 2♦": "(1♣) > 1SA > bekende kleur", "(1♣) > 1SA > 2♥": "(1♣) > 1SA > onbekende kleur", "(1♣) > 1SA > 2♣": "(1♣) > 1SA > cuebid", "(1♦) > 1SA > 2♣": "(1♦) > 1SA > bekende kleur", "(1♦) > 1SA > 2♥": "(1♦) > 1SA > onbekende kleur", "(1♦) > 1SA > 2♦": "(1♦) > 1SA > cuebid", "(1♥) > 1SA > 2♠": "(1♥) > 1SA > bekende kleur", "(1♥) > 1SA > 2♣": "(1♥) > 1SA > onbekende kleur", "(1♥) > 1SA > 2♥": "(1♥) > 1SA > cuebid", "(1♠) > 1SA > 2♥": "(1♠) > 1SA > bekende kleur", "(1♠) > 1SA > 2♣": "(1♠) > 1SA > onbekende kleur", "(1♠) > 1SA > 2♠": "(1♠) > 1SA > cuebid", "(2♦ zwak) > 2♥ > 3♥": "(2♦ zwak) > 2♥ > steun", "(2♦ zwak) > 2♥ > 3♦": "(2♦ zwak) > 2♥ > cuebid", "(2♦ zwak) > 2♥ > 3♣": "(2♦ zwak) > 2♥ > nieuwe kleur", "(2♦ zwak) > 2♥ > 2♠": "(2♦ zwak) > 2♥ > nieuwe kleur", "(2♦ zwak) > 2♠ > 3♠": "(2♦ zwak) > 2♠ > steun", "(2♦ zwak) > 2♠ > 3♦": "(2♦ zwak) > 2♠ > cuebid", "(2♦ zwak) > 2♠ > 3♣": "(2♦ zwak) > 2♠ > nieuwe kleur", "(2♦ zwak) > 2♠ > 3♥": "(2♦ zwak) > 2♠ > nieuwe kleur", "(2♥) > dbl > 2SA > 3♣ > 3♦": "(2♥) > dbl > 2SA > 3♣ > beste kleur", "(2♥) > 2♠ > 3♠": "(2♥) > 2♠ > steun", "(2♥) > 2♠ > 3♥": "(2♥) > 2♠ > cuebid", "(2♥) > 2♠ > 3♣": "(2♥) > 2♠ > nieuwe kleur", "(2♥) > 2♠ > 3♦": "(2♥) > 2♠ > nieuwe kleur", "(2♠) > dbl > 2SA > 3♣ > 3♦": "(2♠) > dbl > 2SA > 3♣ > beste kleur", "(2♠) > dbl > 2SA > 3♣ > 3♥": "(2♠) > dbl > 2SA > 3♣ > beste kleur"};
const P={"1SA":[f22,[["2♣",f23,"Een vierkaart hoog en 8-9 pt.: Stayman. Vanaf 10 pt. zou je 3♣ bieden."],["2♣",f24,"Geen vierkaart hoog, wel 9 pt.: inviteren gaat via 2♣ en daarna 2SA."],["2♣",f25,"Zwakke 4-4-4-1: Garbage Stayman. Je past op elk antwoord op 2-niveau."],["2♦",f26,"Een 5+ krt. ♥: Jacoby. Je biedt de kleur eronder, met elke kracht."],["2♥",f27,"Een 5+ krt. ♠: Jacoby. Je biedt de kleur eronder, met elke kracht."],["2♠",f28,"Zwak met een 6 krt. ♣: transfer. Je speelt liever in ♣ dan in SA."],["2SA",f29,"Zwak met een 6 krt. ♦: 2SA is de transfer voor ♦."],["3♣",f30,"Een vierkaart hoog en 10+ pt.: altijd Niemeijer. 2♣ is hooguit 9 pt."],["3♦",f31,"5 krt. ♥ met 4 krt. ♠ en manchekracht: 3♦, daarna 3SA om de 5-4 te tonen."],["3♥",f32,"5 krt. ♠ met 4 krt. ♥ en manchekracht: 3♥, daarna 3SA om de 5-4 te tonen."],["pas",f33,"Te zwak om iets te vragen en geen lange kleur: passen."],["2♣",f34,"5-4 in ♥ en ♠ en hooguit 9 pt.: eerst 2♣. Vanaf 10 pt. bied je 3♦ of 3♥."],["3SA",f35,"11-15 pt. zonder vierkaart hoog: gewoon 3SA."],["4SA",f36,"Vlak met 16-17 pt.: 4SA nodigt uit voor 6SA. Het vraagt geen azen."],["6SA",f37,"Vlak met 18+ pt.: samen heb je minstens 32 pt., dus 6SA."],["3♦",f38,"5-5 met ♥ en 9+ pt.: 3♦. Je tweede kleur bied je daarna."],["3♥",f39,f40]]],
"1SA > 2♣":[f42,[["3♣",f43,"5 krt. ♥ met 14-15 pt.: 3♣."],["3♥",f44,"5 krt. ♥ met 16-17 pt.: 3♥."],["3♦",f45,"5 krt. ♠ met 14-15 pt.: 3♦."],["3♠",f46,"5 krt. ♠ met 16-17 pt.: 3♠."],["2♥",f47,"4 krt. ♥. Heb je er ook 4 krt. ♠ bij, dan bied je toch eerst 2♥."],["2♠",f48,"4 krt. ♠ en geen 4 krt. ♥."],["2♦",f49,"Geen vierkaart hoog: 2♦."]]],
"1SA > 2♣ > 2♦":[f50,[["pas",f6,"Zwakke 4-4-4-1: je was alleen op de vlucht uit 1SA, dus je past."],["2♥",f51,"Zwak met 5 krt. ♥: om te spelen."],["2♠",f52,"Zwak met 5 krt. ♠: om te spelen."],["2SA",f53,"8-9 pt. en geen fit gevonden: inviteren met 2SA."],["3♥",f54,"8-9 pt. met 5 krt. ♥ en 4 krt. in de andere hoge kleur: inviterend."],["3♠",f55,"8-9 pt. met 5 krt. ♠ en 4 krt. in de andere hoge kleur: inviterend."]]],
"1SA > 2♣ > 2♥":[f50,[["pas",f59,"Zwak: 2♥ is een prima eindstation."],["2♠",f60,"Geen fit in ♥, wel 4 krt. ♠ met 8-9 pt.: 2♠ is inviterend."],["2SA",f61,"Geen fit in ♥ en geen 4 krt. ♠: inviteren met 2SA."],["pas",f67,f69],["3♥",f70,f71],["4♥",f72,f73]]],
"1SA > 2♣ > 2♠":[f50,[["pas",f76,"Zwak: 2♠ is een prima eindstation."],["2SA",f77,"Geen fit in ♠: inviteren met 2SA."],["pas",f79,f80],["3♠",f81,f82],["4♠",f83,f84]]],
"1SA > 2♣ > 2♦ > 2SA":[f85,[["pas",f86,"Partner inviteert met 8-9 pt. Met 14-16 pt. neem je dat niet aan."],["3SA",f87,"Partner inviteert met 8-9 pt. Met 16 goede of 17 pt. bied je de manche."]]],
"1SA > 2♣ > 2♥ > 2SA":[f88,[["pas",f86,"Partner inviteert met 8-9 pt. Met 14-16 pt. neem je dat niet aan."],["3SA",f87,"Partner inviteert met 8-9 pt. Met 16 goede of 17 pt. bied je de manche."]]],
"1SA > 2♣ > 2♠ > 2SA":[f89,[["pas",f86,"Partner inviteert met 8-9 pt. Met 14-16 pt. neem je dat niet aan."],["3SA",f87,"Partner inviteert met 8-9 pt. Met 16 goede of 17 pt. bied je de manche."]]],
"1SA > 2♣ > 2♥ > 2♠":[f90,[["2SA",f91,"Geen 4 krt. ♠ en minimum: 2SA."],["3SA",f92,"Geen 4 krt. ♠ maar wel maximum: 3SA."],["pas",f94,f95],["4♠",f96,f97]]],
"1SA > 2♦":[f42,[["3♥",f98,"4 krt. ♥ en 17 pt.: met een sprong laat je de mooie steun zien."],["2♥",f99,"Gewoon de transfer aannemen. Springen doe je alleen met 4 krt. ♥ én 17 pt."]]],
"1SA > 2♦ > 2♥":[f102,[["pas",f106,"0-7 pt.: de transfer was genoeg, je past."],["2SA",f107,"5 krt. ♥ en 8-9 pt.: inviteren."],["3SA",f108,"5 krt. ♥ en 10-15 pt.: 3SA."],["pas",f110,f111],["3♥",f112,f113],["4♥",f114,f115]]],
"1SA > 2♥":[f42,[["3♠",f116,"4 krt. ♠ en 17 pt.: met een sprong laat je de mooie steun zien."],["2♠",f117,"Gewoon de transfer aannemen. Springen doe je alleen met 4 krt. ♠ én 17 pt."]]],
"1SA > 2♥ > 2♠":[f119,[["pas",f122,"0-7 pt.: de transfer was genoeg, je past."],["2SA",f123,"5 krt. ♠ en 8-9 pt.: inviteren."],["3SA",f124,"5 krt. ♠ en 10-15 pt.: 3SA."],["pas",f126,f127],["3♠",f128,f129],["4♠",f130,f131]]],
"1SA > 2♠":[f42,[["2SA",f133,"3+ krt. ♣ met minstens de vrouw: je toont goede steun."],["3♣",f134,"Te weinig ♣, of geen vrouw of hoger in ♣: gewoon 3♣."]]],
"1SA > 2SA":[f42,[["3♣",f135,"3+ krt. ♦ met minstens de vrouw: met 3♣ toon je goede steun."],["3♦",f136,"Te weinig ♦, of geen vrouw of hoger in ♦: gewoon 3♦."]]],
"1SA > 3♣":[f42,[["3♥",f137,"5 krt. ♥: die toon je meteen."],["3♠",f138,"5 krt. ♠: die toon je meteen."],["3♦",f139,"Geen 5 krt. hoog, wel minstens één 4 krt. hoog."],["3SA",f3,"Geen 4 of 5 krt. hoog."]]],
"1SA > 3♣ > 3♦":[f140,[["3♥",f48,"Je hebt 4 krt. ♠. Je biedt de kleur die je níet hebt, dus 3♥."],["3♠",f141,"Je hebt 4 krt. ♥. Je biedt de kleur die je níet hebt, dus 3♠."],["4♦",f142,"Allebei de hoge kleuren: partner mag kiezen."],["3SA",f3,"Geen vierkaart hoog: 3SA."]]],
"2SA > 3♣":[f143,[["3♥",f137,"5 krt. ♥: die toon je meteen."],["3♠",f138,"5 krt. ♠: die toon je meteen."],["3♦",f139,"Geen 5 krt. hoog, wel minstens één 4 krt. hoog."],["3SA",f3,"Geen 4 of 5 krt. hoog."]]],
"2SA > 3♣ > 3♦":[f144,[["3♥",f48,"Je hebt 4 krt. ♠. Je biedt de kleur die je níet hebt, dus 3♥."],["3♠",f141,"Je hebt 4 krt. ♥. Je biedt de kleur die je níet hebt, dus 3♠."],["4♦",f142,"Allebei de hoge kleuren: partner mag kiezen."],["3SA",f3,"Geen vierkaart hoog: 3SA."]]],
"2SA":[f159,[["pas",f160,"0-4 pt. zonder lange kleur: passen."],["3♣",f161,"5-9 pt. zonder 5 krt. hoog: via 3♣. Direct 3SA zou 5 krt. ♠ en 4 krt. ♥ tonen."],["3♦",f162,"5+ krt. ♥: Jacoby op 3-niveau, met elke kracht."],["3♥",f163,"5+ krt. ♠: Jacoby op 3-niveau, met elke kracht."],["3♠",f164,"0-4 pt. met een 6 krt. ♣ of ♦: partner biedt 4♣, jij past of corrigeert naar 4♦."],["3SA",f165,"Precies 5 krt. ♠ en 4 krt. ♥ met 5-9 pt."],["4♣",f166,"6 krt. ♦ en 8+ pt.: sleminteresse. Met 4♣ laat je openaar ♦ zien."],["4♦",f167,"6 krt. ♥ en 8+ pt.: sleminteresse. Met 4♦ laat je openaar ♥ zien."],["4♥",f168,"6 krt. ♠ en 8+ pt.: sleminteresse. Met 4♥ laat je openaar ♠ zien."],["3♠",f170,f171],["5SA",f172,"Evenwichtig met 10-11 pt.: 5SA nodigt uit voor 6SA."],["4SA",f173,"Evenwichtig met 12+ pt.: eerst azen vragen met 4SA. Daarna bied je 6SA, tenzij er twee azen ontbreken."]]],
"2SA > 3♠ > 4♣":[f177,[["pas",f178,"♣ is je lange kleur en je hebt een zwakke hand: passen."],["4♦",f175,"♦ is je lange kleur: corrigeren."],["4♥",f179,"6 krt. ♣ en 8-10 pt.: 4♥ toont sleminteresse in ♣. Het zegt niets over ♥."],["4SA",f180,"6 krt. ♣ en 11+ pt.: je vraagt zelf azen met 4SA. ♣ is troef."]]],
"2SA > 3♦":[f143,[["4♥",f181,"4 krt. ♥ en 22 pt.: sprong."],["3♥",f182,"Gewoon de transfer aannemen."]]],
"1♣":[f183,[["1♥",f184,f185],["1♠",f186,f187],["2♥",f188,"6 krt. ♥ en 6-10 pt.: sprong."],["2♠",f189,"6 krt. ♠ en 6-10 pt.: sprong."],["1♦",f190,"12+ pt., 5+ krt. ♦ en een vierkaart hoog: mancheforcing beginnen met 1♦."],["1♦",f191,"16+ pt. zonder vierkaart hoog: 1♦, mancheforcing."],["2♦",f192,"6 krt. ♦ en 6-11 pt.: sprong."],["1SA",f197,"4+ krt. ♣, geen vierkaart hoog en 6-10 pt.: 1SA."],["3SA",f198,"Evenwichtig, 13-15 pt. en geen vierkaart hoog."],["1♥",f199,"4-4 in ♥ en ♠: dan bied je altijd eerst 1♥."],["1♦",f200,"Geen vierkaart hoog en 6-11 pt.: 1♦."],["2SA",f201,"Evenwichtig, 11-12 pt. en geen vierkaart hoog."],["pas",f203,f204],["pas",f205,f206],["2♣",f208,f209],["3♣",f210,f211],["1♥",f212,"5-5 in ♥ en ♦ met 12+ pt.: eerst 1♥. Daarna laat je ♦ zien."]]],
"1♦":[f183,[["1♥",f213,f214],["1♠",f215,f216],["2♥",f188,"6 krt. ♥ en 6-10 pt.: sprong."],["2♠",f189,"6 krt. ♠ en 6-10 pt.: sprong."],["2♣",f217,"5+ krt. ♣, 10+ pt. en geen andere vierkaart."],["2♣",f218,"12+ pt. met 5+ krt. ♣ en een vierkaart hoog: mancheforcing beginnen met 2♣."],["1SA",f223,"6-10 pt. en geen vierkaart hoog. Ook met 4 krt. ♦ mee."],["2SA",f224,"Evenwichtig, 11-12 pt., geen vierkaart hoog en geen ♦-steun."],["3SA",f225,"Evenwichtig, 13-15 pt. en geen vierkaart hoog."],["1♥",f226,"4-4 in ♥ en ♠: dan bied je altijd eerst 1♥."],["3♣",f227,"6 krt. ♣ en 6-9 pt.: sprong. Vanaf 10 pt. bied je 2♣."],["pas",f228,f206],["2♦",f230,f231],["3♦",f232,f233],["1♥",f234,"5-5 in ♥ en ♣ met 12+ pt.: eerst 1♥. Daarna laat je ♣ zien."]]],
"1♣ > 2♣":[f248,[["2SA",f249,"Gebalanceerd minimum met ♥ en ♠ allebei gestopt."],["2♦",f250,"Je hebt een ♦-stop, maar niet allebei de hoge kleuren gestopt."],["2♥",f251,"Wel een ♥-stop, geen stop in ♦ en ♠."],["2♠",f252,"Wel een ♠-stop, geen stop in ♦ en ♥."],["3♦",f254,f255],["3♥",f256,f257],["3♠",f258,f259]]],
"1♦ > 2♦":[f264,[["2SA",f249,"Gebalanceerd minimum met ♥ en ♠ allebei gestopt."],["2♥",f265,"Wel een ♥-stop, geen ♠-stop."],["2♠",f266,"Wel een ♠-stop, geen ♥-stop."],["3♥",f268,f269],["3♠",f270,f271]]],
"1♥":[f272,[["2♣",f274,f275],["2♦",f277,f278],["2SA",f279,"Geen fit, evenwichtig en 11-12 pt."],["3SA",f280,"Geen fit, evenwichtig en 13-15 pt."],["3♣",f281,"6 krt. ♣ en geen fit: sprong. Kwetsbaar heb je 8-11 pt. nodig."],["3♦",f282,"6 krt. ♦ en geen fit: sprong. Kwetsbaar heb je 8-11 pt. nodig."],["1♠",f283,"4+ krt. ♠ en geen fit in ♥."],["2♠",f284,"5+ krt. ♠, 10+ pt. en geen fit: sprong naar 2♠."],["1SA",f285,"6-10 pt., geen fit en geen 4 krt. ♠."],["2♥",f287,f288],["4♥",f289,f290],["2♣",f291,f292],["2♦",f293,f294],["3♥",f295,f296],["2♣",f297,f298],["2♦",f299,f300]]],
"1♠":[f272,[["2♣",f302,f303],["2♦",f305,f306],["2SA",f307,"Geen fit, evenwichtig en 11-12 pt."],["3SA",f308,"Geen fit, evenwichtig en 13-15 pt."],["3♣",f309,"6 krt. ♣ en geen fit: sprong. Kwetsbaar heb je 8-11 pt. nodig."],["3♦",f310,"6 krt. ♦ en geen fit: sprong. Kwetsbaar heb je 8-11 pt. nodig."],["1SA",f311,"6-10 pt. en geen fit in ♠."],["3♥",f312,"6 krt. ♥, geen steun in ♠ en 6-9 pt.: de sprong naar 3♥. Kwetsbaar is dat 8-9 pt. Vanaf 10 pt. bied je 2♥."],["2♥",f313,f314],["2♠",f316,f317],["4♠",f318,f319],["2♣",f320,f321],["2♦",f322,f323],["3♠",f324,f325],["2♣",f326,f327],["2♦",f328,f329]]],
"1♥ > 2♥":[f331,[["pas",f333,f334],["3♥",f335,f336],["2SA",f339,f340],["3♣",f341,f342],["3♦",f343,f344],["2♠",f345,f346],["4♥",f347,f348]]],
"1♥ > 2♥ > 2SA":[f349,[["3♥",f350,f351],["4♥",f352,f353]]],
"1♥ > 2♥ > 3♣":[f349,[["4♥",f354,"Hooguit één verliezer in ♣: precies de hulp die partner zoekt, dus de manche."],["4♥",f355,f356],["3♥",f357,f358]]],
"1♥ > 2♥ > 3♦":[f349,[["4♥",f359,"Hooguit één verliezer in ♦: precies de hulp die partner zoekt, dus de manche."],["4♥",f360,f361],["3♥",f362,f363]]],
"1♥ > 2♥ > 2♠":[f349,[["4♥",f364,"Hooguit één verliezer in ♠: precies de hulp die partner zoekt, dus de manche."],["4♥",f365,f366],["3♥",f367,f368]]],
"1♠ > 2♠":[f370,[["pas",f372,f373],["3♠",f374,f375],["2SA",f378,f379],["3♣",f380,f381],["3♦",f382,f383],["3♥",f384,f385],["4♠",f386,f387]]],
"1♠ > 2♠ > 2SA":[f388,[["3♠",f389,f390],["4♠",f391,f392]]],
"1♠ > 2♠ > 3♣":[f388,[["4♠",f354,"Hooguit één verliezer in ♣: precies de hulp die partner zoekt, dus de manche."],["4♠",f393,f394],["3♠",f395,f396]]],
"1♠ > 2♠ > 3♦":[f388,[["4♠",f359,"Hooguit één verliezer in ♦: precies de hulp die partner zoekt, dus de manche."],["4♠",f397,f398],["3♠",f399,f400]]],
"1♠ > 2♠ > 3♥":[f388,[["4♠",f401,"Hooguit één verliezer in ♥: precies de hulp die partner zoekt, dus de manche."],["4♠",f402,f403],["3♠",f404,f405]]],
"1♣ > 1♥ > 1SA":[f409,[["2♥",f407,"5 krt. ♥ en 6-10 pt.: gewoon 2♥, om te spelen."],["2♣",f411,"5+ krt. ♥ en 11-12 pt.: inviterend, dus via 2♣."],["2♦",f413,"5+ krt. ♥ en 13+ pt.: mancheforcing, dus 2♦."]]],
"1♣ > 1♥ > 1SA > 2♣ > 2♦":[f416,[["2♥",f417,"6+ krt. ♥ en 11-12 pt."],["2SA",f418,"Precies 5 krt. ♥ en 11-12 pt."],["3♣",f419,"5-5 in ♥ en ♣ met 11-12 pt.: inviterend."],["3♦",f420,"5-5 in ♥ en ♦ met 11-12 pt.: inviterend."]]],
"1♣ > 1♥ > 1SA > 2♦":[f424,[["2♥",f425,"3 krt. ♥: de 5-3 fit is gevonden."],["2SA",f426,"Geen 3 krt. ♥."]]],
"1♣ > 1♥ > 1SA > 2♦ > 2SA":[f427,[["3♥",f428,"6+ krt. ♥: nog steeds een mogelijke fit."],["3SA",f429,"Maar 5 krt. ♥ en geen tweede vijfkaart: 3SA."],["3♣",f419,"5-5 in ♥ en ♣."],["3♦",f420,"5-5 in ♥ en ♦."]]],
"1♣ > 1♥ > 2SA > 3♣":[f433,[["3♥",f434,"3 krt. ♥: laten zien."],["3♦",f435,"Geen 3 krt. ♥: 3♦."]]],
"1♣ > 1♠ > 1SA":[f438,[["2♠",f436,"5 krt. ♠ en 6-10 pt.: gewoon 2♠, om te spelen."],["2♣",f411,"5+ krt. ♠ en 11-12 pt.: inviterend, dus via 2♣."],["2♦",f413,"5+ krt. ♠ en 13+ pt.: mancheforcing, dus 2♦."]]],
"1♣ > 1♠ > 1SA > 2♣ > 2♦":[f443,[["2♠",f444,"6+ krt. ♠ en 11-12 pt."],["2SA",f445,"Precies 5 krt. ♠ en 11-12 pt."],["3♣",f446,"5-5 in ♠ en ♣ met 11-12 pt.: inviterend."],["3♦",f447,"5-5 in ♠ en ♦ met 11-12 pt.: inviterend."]]],
"1♣ > 1♠ > 1SA > 2♦":[f451,[["2♠",f452,"3 krt. ♠: de 5-3 fit is gevonden."],["2SA",f453,"Geen 3 krt. ♠."]]],
"1♣ > 1♠ > 1SA > 2♦ > 2SA":[f454,[["3♠",f455,"6+ krt. ♠: nog steeds een mogelijke fit."],["3SA",f456,"Maar 5 krt. ♠ en geen tweede vijfkaart: 3SA."],["3♣",f446,"5-5 in ♠ en ♣."],["3♦",f447,"5-5 in ♠ en ♦."]]],
"1♣ > 1♠ > 2SA > 3♣":[f460,[["3♠",f461,"3 krt. ♠: die toon je altijd eerst, ook met 4 krt. ♥ erbij."],["3♥",f462,"Geen 3 krt. ♠, wel 4 krt. ♥."],["3♦",f463,"Geen 3 krt. ♠ en geen 4 krt. ♥: 3♦."]]],
"1♦ > 1♥ > 1SA":[f409,[["2♥",f407,"5 krt. ♥ en 6-10 pt.: gewoon 2♥, om te spelen."],["2♣",f411,"5+ krt. ♥ en 11-12 pt.: inviterend, dus via 2♣."],["2♦",f413,"5+ krt. ♥ en 13+ pt.: mancheforcing, dus 2♦."]]],
"1♦ > 1♥ > 1SA > 2♣ > 2♦":[f416,[["2♥",f417,"6+ krt. ♥ en 11-12 pt."],["2SA",f418,"Precies 5 krt. ♥ en 11-12 pt."],["3♣",f419,"5-5 in ♥ en ♣ met 11-12 pt.: inviterend."],["3♦",f420,"5-5 in ♥ en ♦ met 11-12 pt.: inviterend."]]],
"1♦ > 1♥ > 1SA > 2♦":[f466,[["2♥",f425,"3 krt. ♥: de 5-3 fit is gevonden."],["2SA",f426,"Geen 3 krt. ♥."]]],
"1♦ > 1♥ > 1SA > 2♦ > 2SA":[f427,[["3♥",f428,"6+ krt. ♥: nog steeds een mogelijke fit."],["3SA",f429,"Maar 5 krt. ♥ en geen tweede vijfkaart: 3SA."],["3♣",f419,"5-5 in ♥ en ♣."],["3♦",f420,"5-5 in ♥ en ♦."]]],
"1♦ > 1♥ > 2SA > 3♣":[f469,[["3♥",f434,"3 krt. ♥: laten zien."],["3♦",f435,"Geen 3 krt. ♥: 3♦."]]],
"1♦ > 1♠ > 1SA":[f438,[["2♠",f436,"5 krt. ♠ en 6-10 pt.: gewoon 2♠, om te spelen."],["2♣",f411,"5+ krt. ♠ en 11-12 pt.: inviterend, dus via 2♣."],["2♦",f413,"5+ krt. ♠ en 13+ pt.: mancheforcing, dus 2♦."]]],
"1♦ > 1♠ > 1SA > 2♣ > 2♦":[f443,[["2♠",f444,"6+ krt. ♠ en 11-12 pt."],["2SA",f445,"Precies 5 krt. ♠ en 11-12 pt."],["3♣",f446,"5-5 in ♠ en ♣ met 11-12 pt.: inviterend."],["3♦",f447,"5-5 in ♠ en ♦ met 11-12 pt.: inviterend."]]],
"1♦ > 1♠ > 1SA > 2♦":[f472,[["2♠",f452,"3 krt. ♠: de 5-3 fit is gevonden."],["2SA",f453,"Geen 3 krt. ♠."]]],
"1♦ > 1♠ > 1SA > 2♦ > 2SA":[f454,[["3♠",f455,"6+ krt. ♠: nog steeds een mogelijke fit."],["3SA",f456,"Maar 5 krt. ♠ en geen tweede vijfkaart: 3SA."],["3♣",f446,"5-5 in ♠ en ♣."],["3♦",f447,"5-5 in ♠ en ♦."]]],
"1♦ > 1♠ > 2SA > 3♣":[f475,[["3♠",f461,"3 krt. ♠: die toon je altijd eerst, ook met 4 krt. ♥ erbij."],["3♥",f462,"Geen 3 krt. ♠, wel 4 krt. ♥."],["3♦",f463,"Geen 3 krt. ♠ en geen 4 krt. ♥: 3♦."]]],
"2♣":[f476,[["2SA",f477,"15+ pt.: vragen naar verdeling en kracht."],["2♥",f478,"Voorkeur voor ♥, met minstens 3 kaarten."],["2♠",f479,"Voorkeur voor ♠, met minstens 3 kaarten."],["2♦",f480,"Geen voorkeur tussen ♥ en ♠: laat openaar kiezen."],["3♣",f481,"6 krt. ♣ en geen steun: om te spelen."],["3♦",f482,"6 krt. ♦ en geen steun: om te spelen."]]],
"2♣ > 2SA":[f483,[["3♣",f484,"6-8 pt. met 5/4 hoog."],["3♦",f485,"6-8 pt. met 4/4 hoog."],["3♥",f486,"9-10 pt. met 5 krt. ♠ en 4 krt. ♥."],["3♠",f487,"9-10 pt. met 4 krt. ♠ en 5 krt. ♥."],["3SA",f488,"9-10 pt. met 4/4 hoog."]]],
"2♦":[f489,[["2♥",f490,"Te weinig voor de manche: vraag met 2♥ welke hoge kleur het is."],["2♥",f491,"Geen steun in ♥ en geen 15+ pt.: gewoon 2♥ als vraag."],["2♠",f492,"Steun in ♥ en 12-14 pt.: heeft partner ♥, dan is de manche kansrijk. Met ♠ mag hij passen."],["2SA",f493,"15+ pt.: vragen naar kleur en kracht."]]],
"2♦ > 2♥":[f494,[["pas",f495,"♥ is je kleur: passen."],["2♠",f496,"♠ is je kleur: corrigeren."]]],
"2♦ > 2♠":[f494,[["pas",f496,"♠ is je kleur: passen."],["4♥",f495,f497]]],
"2♦ > 2SA":[f494,[["3♣",f498,"6 krt. ♥ met 9-10 pt."],["3♦",f499,"6 krt. ♠ met 9-10 pt."],["3♥",f500,"6 krt. ♠ met 11 pt. Je biedt de andere kleur, zodat partner leider wordt."],["3♠",f501,"6 krt. ♥ met 11 pt. Je biedt de andere kleur, zodat partner leider wordt."]]],
"2♥":[f502,[["2SA",f503,"15+ pt.: vragen naar kracht en verdeling."],["3♣",f504,"6+ krt. ♣ en hooguit 1 krt. ♥: om te spelen."],["3♦",f505,"6+ krt. ♦ en hooguit 1 krt. ♥: om te spelen."],["2♠",f506,"6+ krt. ♠ en hooguit 1 krt. ♥: om te spelen."]]],
"2♥ > 2SA":[f508,[["3♣",f509,"5 krt. ♥, 6-8 pt. en geen 3 krt. ♠."],["3♦",f510,"5 krt. ♥, 6-8 pt. en 3 krt. ♠."],["3♥",f104,"6 krt. ♥ en 6-8 pt."],["3♠",f511,"5 krt. ♥, 9-11 pt. en 3 krt. ♠."],["3SA",f512,"5 krt. ♥, 9-11 pt. en geen 3 krt. ♠."]]],
"2♠":[f513,[["2SA",f503,"15+ pt.: vragen naar kracht en verdeling."],["3♣",f514,"6+ krt. ♣ en hooguit 1 krt. ♠: om te spelen."],["3♦",f515,"6+ krt. ♦ en hooguit 1 krt. ♠: om te spelen."],["3♥",f516,"6+ krt. ♥ en hooguit 1 krt. ♠: om te spelen."]]],
"2♠ > 2SA":[f518,[["3♣",f519,"5 krt. ♠, 6-8 pt. en geen 3 krt. ♥."],["3♦",f520,"5 krt. ♠, 6-8 pt. en 3 krt. ♥."],["3♠",f120,"6 krt. ♠ en 6-8 pt."],["3♥",f521,"5 krt. ♠, 9-11 pt. en 3 krt. ♥."],["3SA",f522,"5 krt. ♠, 9-11 pt. en geen 3 krt. ♥."]]],
"1SA > 3♦":[f42,[["3♥",f406,"Verplicht: je biedt de volgende kleur."]]],
"1SA > 3♦ > 3♥":[f527,[["3SA",f524,"5 krt. ♥ en 4 krt. ♠ met 10+ pt.: 3SA maakt je verdeling bekend."],["4♣",f525,"5 krt. ♥ en 5 krt. ♣: die tweede kleur bied je nu."],["4♦",f526,"5 krt. ♥ en 5 krt. ♦: die tweede kleur bied je nu."]]],
"1SA > 3♥":[f42,[["3♠",f406,"Verplicht: je biedt de volgende kleur."]]],
"1SA > 3♥ > 3♠":[f530,[["3SA",f529,"5 krt. ♠ en 4 krt. ♥ met 10+ pt.: 3SA maakt je verdeling bekend."],["4♣",f525,"5 krt. ♠ en 5 krt. ♣: die tweede kleur bied je nu."],["4♦",f526,"5 krt. ♠ en 5 krt. ♦: die tweede kleur bied je nu."],["4♥",f137,"5-5 in ♥ en ♠: na 3♥ en 3♠ bied je 4♥."]]],
"1SA > 4SA":[f42,[["pas",f86,"14-15 pt. is een minimum: passen."],["6SA",f503,"16-17 pt. is een maximum: 6SA."]]],
"1♥ > 1♠":[f532,[["2♠",f534,f535],["2♥",f537,"6 krt. ♥, geen steun in ♠ en 11-14 pt.: 2♥."],["3♥",f538,"6 krt. ♥, geen steun in ♠ en 15-17 pt.: 3♥. Partner mag passen."],["2♣",f540,f542],["2♦",f543,f544],["1SA",f545,"12-13 pt., vlak, hooguit 2 krt. ♠ en geen tweede kleur: 1SA."],["3♠",f547,"4 krt. ♠ en 15-17 pt.: steunen met een sprong."],["4♠",f549,"4 krt. ♠ en 18-19 pt.: direct de manche."],["3♣",f551,"5+ krt. ♥ en 4+ krt. ♣ met 18-19 pt.: je tweede kleur met een sprong, mancheforcing."],["3♦",f552,"5+ krt. ♥ en 4+ krt. ♦ met 18-19 pt.: je tweede kleur met een sprong, mancheforcing."],["2♠",f553,f554],["3♠",f555,f556],["4♠",f557,f558],["3♥",f559,"6 krt. ♥ en 15-17 pt.: 3♥. Met 3 krt. ♠ steun je later."],["3♣",f560,"5 krt. ♥ en 4+ krt. ♣ met 18-19 pt.: eerst je tweede kleur met een sprong. ♠ steun je later."],["3♦",f561,"5 krt. ♥ en 4+ krt. ♦ met 18-19 pt.: eerst je tweede kleur met een sprong. ♠ steun je later."]]],
"1♣ > 1♥":[f565,[["2♥",f570,"4 krt. steun in ♥ en 12-14 pt."],["3♥",f572,"4 krt. steun in ♥ en 15-17 pt."],["4♥",f574,"4 krt. steun in ♥ en 18-19 pt."],["1SA",f576,"Evenwichtig met 12-13 pt. en geen passend ander bod: 1SA."],["2SA",f577,"Evenwichtig met 18-19 pt.: 2SA."],["2♣",f579,"6 krt. ♣ en 11-14 pt."],["3♣",f580,"6 krt. ♣ en 15-17 pt."],["3SA",f581,"6 krt. ♣ en 18-19 pt."],["1♠",f582,"4 krt. ♠ en geen 4 krt. ♥: 1♠."],["2♠",f583,"4 krt. ♠ en 18-19 pt.: sprong naar 2♠."],["2♦",f584,"Langere ♣ dan ♦ en 16-19 pt.: reverse."],["2♥",f586,"3 krt. ♥ met een singleton of renonce en 12-14 pt.: ook dan steun je."],["2♥",f587,f588],["3♥",f589,f590],["4♥",f591,f592]]],
"1♣ > 1♠":[f565,[["2♠",f595,"4 krt. steun in ♠ en 12-14 pt."],["3♠",f597,"4 krt. steun in ♠ en 15-17 pt."],["4♠",f599,"4 krt. steun in ♠ en 18-19 pt."],["1SA",f601,"Evenwichtig met 12-13 pt. en geen passend ander bod: 1SA."],["2SA",f602,"Evenwichtig met 18-19 pt.: 2SA."],["2♣",f604,"6 krt. ♣ en 11-14 pt."],["3♣",f605,"6 krt. ♣ en 15-17 pt."],["3SA",f606,"6 krt. ♣ en 18-19 pt."],["2♦",f607,"Langere ♣ dan ♦ en 16-19 pt.: reverse."],["2♥",f608,"5 krt. ♣, 4 krt. ♥ en 16-19 pt.: reverse."],["2♠",f610,"3 krt. ♠ met een singleton of renonce en 12-14 pt.: ook dan steun je."],["2♠",f611,f554],["3♠",f612,f556],["4♠",f613,f558]]],
"1♦ > 1♥":[f616,[["2♥",f618,"4 krt. steun in ♥ en 12-14 pt."],["3♥",f572,"4 krt. steun in ♥ en 15-17 pt."],["4♥",f574,"4 krt. steun in ♥ en 18-19 pt."],["1SA",f576,"Evenwichtig met 12-13 pt. en geen passend ander bod: 1SA."],["2SA",f577,"Evenwichtig met 18-19 pt.: 2SA."],["2♦",f620,"6 krt. ♦ en 11-14 pt."],["3♦",f621,"6 krt. ♦ en 15-17 pt."],["3SA",f622,"6 krt. ♦ en 18-19 pt."],["1♠",f582,"4 krt. ♠ en geen 4 krt. ♥: 1♠."],["2♠",f583,"4 krt. ♠ en 18-19 pt.: sprong naar 2♠."],["2♣",f626,"5 krt. ♦ en 4 krt. ♣: je tweede kleur."],["2♥",f627,"3 krt. ♥ met een singleton of renonce en 12-14 pt.: ook dan steun je."],["2♥",f628,f588],["3♥",f589,f590],["4♥",f591,f592]]],
"1♦ > 1♠":[f616,[["2♠",f595,"4 krt. steun in ♠ en 12-14 pt."],["3♠",f597,"4 krt. steun in ♠ en 15-17 pt."],["4♠",f599,"4 krt. steun in ♠ en 18-19 pt."],["1SA",f601,"Evenwichtig met 12-13 pt. en geen passend ander bod: 1SA."],["2SA",f602,"Evenwichtig met 18-19 pt.: 2SA."],["2♦",f630,"6 krt. ♦ en 11-14 pt."],["3♦",f631,"6 krt. ♦ en 15-17 pt."],["3SA",f632,"6 krt. ♦ en 18-19 pt."],["2♣",f633,"5 krt. ♦ en 4 krt. ♣: je tweede kleur."],["2♥",f634,"5 krt. ♦, 4 krt. ♥ en 16-19 pt.: reverse."],["2♠",f610,"3 krt. ♠ met een singleton of renonce en 12-14 pt.: ook dan steun je."],["2♠",f611,f554],["3♠",f612,f556],["4♠",f613,f558]]],
"1♣ > 1♦":[f638,[["1♥",f640,"4 krt. ♥, minstens 5 krt. ♣ en 16-19 pt.: forcing."],["1♠",f641,"4 krt. ♠, minstens 5 krt. ♣ en 16-19 pt.: forcing."],["1SA",f642,f643],["2♣",f644,"5 krt. ♣ met een singleton of renonce en 11-15 pt.: 2♣."],["3♣",f647,"6 krt. ♣ en 15-17 pt.: 3♣."],["3SA",f649,"6 krt. ♣ en 18-19 pt.: 3SA."],["2♣",f650,"6 krt. ♣ en 11-14 pt.: 2♣. Met 15 pt. en een 6 krt. bied je 3♣."],["2SA",f651,"Evenwichtig met 18-19 pt.: 2SA, mancheforcing."]]],
"1♦ > 2♣":[f654,[["2♦",f655,"6 krt. ♦ en 11-14 pt.: 2♦."],["2♥",f656,"4 krt. ♥, langere ♦ en 16-19 pt.: reverse, rondeforcing."],["2♠",f657,"4 krt. ♠, langere ♦ en 16-19 pt.: reverse, rondeforcing."],["2SA",f658,"Evenwichtig met 12-13 pt.: 2SA. Partner mag passen."],["3♦",f659,"6 krt. ♦ en 15-17 pt.: 3♦, mancheforcing."],["3SA",f660,"6 krt. ♦ en 18-19 pt.: 3SA."],["2♠",f661,"6 krt. ♦, een sterke 3 krt. ♠ en minstens 15 pt.: 2♠, rondeforcing. Heeft partner dekking in ♥, dan kan het nog 3SA worden."],["3♣",f662,"4 krt. ♣ en 12-14 pt.: 3♣, steun met een minimum."]]],
"2♣ > 2♦":[f483,[["2♥",f663,f664],["2♠",f665,"♠ is je langste hoge kleur."]]],
"1♣ > 1♥ > 2♥":[f670,[["pas",f671,f672],["3♥",f673,f674],["4♥",f675,f676]]],
"1♣ > 1♥ > 2♥ > 3♥":[f681,[["pas",f682,f683],["4♥",f675,f684]]],
"1♣ > 1♠ > 2♠":[f686,[["pas",f671,f672],["3♠",f673,f687],["4♠",f675,f688]]],
"1♣ > 1♠ > 2♠ > 3♠":[f693,[["pas",f682,f683],["4♠",f675,f694]]],
"1♦ > 1♥ > 2♥":[f696,[["pas",f671,f672],["3♥",f673,f674],["4♥",f675,f676]]],
"1♦ > 1♥ > 2♥ > 3♥":[f700,[["pas",f682,f683],["4♥",f675,f684]]],
"1♦ > 1♠ > 2♠":[f702,[["pas",f671,f672],["3♠",f673,f687],["4♠",f675,f688]]],
"1♦ > 1♠ > 2♠ > 3♠":[f706,[["pas",f682,f683],["4♠",f675,f694]]],
"2SA > 3♠ > 4♣ > 4SA":[f143,[["5♣",f708,f709],["5♦",f710,f709],["5♥",f711,f709],["5♠",f712,f709]]],
"1♥ > 1SA":[f714,[["pas",f715,"Evenwichtig met 12-13 pt.: passen. Partner heeft hooguit 10 pt."],["2♣",f717,"5 krt. ♥ en 4 krt. ♣ met 12-17 pt.: je tweede kleur."],["2♦",f718,"5 krt. ♥ en 4 krt. ♦ met 12-17 pt.: je tweede kleur."],["2♥",f720,"6 krt. ♥ en 11-14 pt.: 2♥."],["3♥",f721,"6 krt. ♥ en 15-17 pt.: 3♥."],["2SA",f651,"Evenwichtig met 18-19 pt.: 2SA."],["3♣",f722,"5 krt. ♥ en 4 krt. ♣ met 18-19 pt.: je tweede kleur met een sprong, mancheforcing."],["3♦",f723,"5 krt. ♥ en 4 krt. ♦ met 18-19 pt.: je tweede kleur met een sprong, mancheforcing."]]],
"1♠ > 1SA":[f725,[["pas",f715,"Evenwichtig met 12-13 pt.: passen. Partner heeft hooguit 10 pt."],["2♣",f727,"5 krt. ♠ en 4 krt. ♣ met 12-17 pt.: je tweede kleur."],["2♦",f728,"5 krt. ♠ en 4 krt. ♦ met 12-17 pt.: je tweede kleur."],["2♥",f729,"5 krt. ♠ en 4 krt. ♥ met 12-17 pt.: je tweede kleur."],["2♠",f731,"6 krt. ♠ en 11-14 pt.: 2♠."],["3♠",f732,"6 krt. ♠ en 15-17 pt.: 3♠."],["2SA",f651,"Evenwichtig met 18-19 pt.: 2SA."],["3♣",f733,"5 krt. ♠ en 4 krt. ♣ met 18-19 pt.: je tweede kleur met een sprong, mancheforcing."],["3♦",f734,"5 krt. ♠ en 4 krt. ♦ met 18-19 pt.: je tweede kleur met een sprong, mancheforcing."],["3♥",f735,"5 krt. ♠ en 4 krt. ♥ met 18-19 pt.: je tweede kleur met een sprong, mancheforcing."]]],
"1♣ > 1♥ > 1♠":[f738,[["1SA",f741,f742],["2♠",f743,f744],["3♠",f745,f746],["4♠",f747,f748]]],
"1♦ > 1♥ > 1♠":[f754,[["1SA",f741,f742],["2♠",f743,f744],["3♠",f745,f746],["4♠",f747,f748]]],
"1♣ > 2♥":[f757,[["pas",f759,f760],["3♥",f761,f762],["4♥",f763,f764]]],
"1♣ > 2♥ > 3♥":[f765,[["pas",f766,"6-8 pt. is een minimum: passen."],["4♥",f767,"9-10 pt.: je neemt de uitnodiging aan."]]],
"1♣ > 2♠":[f769,[["pas",f771,f772],["3♠",f773,f774],["4♠",f775,f776]]],
"1♣ > 2♠ > 3♠":[f777,[["pas",f766,"6-8 pt. is een minimum: passen."],["4♠",f767,"9-10 pt.: je neemt de uitnodiging aan."]]],
"1♦ > 2♥":[f779,[["pas",f759,f760],["3♥",f761,f762],["4♥",f763,f764]]],
"1♦ > 2♥ > 3♥":[f780,[["pas",f766,"6-8 pt. is een minimum: passen."],["4♥",f767,"9-10 pt.: je neemt de uitnodiging aan."]]],
"1♦ > 2♠":[f782,[["pas",f771,f772],["3♠",f773,f774],["4♠",f775,f776]]],
"1♦ > 2♠ > 3♠":[f783,[["pas",f766,"6-8 pt. is een minimum: passen."],["4♠",f767,"9-10 pt.: je neemt de uitnodiging aan."]]],
"1♥ > 1SA > 2♣":[f784,[["pas",f785,"4 krt. ♣ en een minimum: passen."],["2♥",f786,"6-8 pt., 2 krt. ♥ en geen 4 krt. ♣: terug naar de lange kleur van partner."],["2SA",f787,"9-10 pt. en geen 4 krt. ♣: 2SA nodigt uit voor 3SA."],["3♣",f788,"9-10 pt. en 4 krt. ♣: je nodigt uit met 3♣."]]],
"1♥ > 1SA > 2♦":[f784,[["pas",f789,"4 krt. ♦ en een minimum: passen."],["2♥",f790,"6-8 pt., 2 krt. ♥ en geen 4 krt. ♦: terug naar de lange kleur van partner."],["2SA",f791,"9-10 pt. en geen 4 krt. ♦: 2SA nodigt uit voor 3SA."],["3♦",f792,"9-10 pt. en 4 krt. ♦: je nodigt uit met 3♦."]]],
"1♠ > 1SA > 2♣":[f793,[["pas",f785,"4 krt. ♣ en een minimum: passen."],["2♠",f794,"6-8 pt., 2 krt. ♠ en geen 4 krt. ♣: terug naar de lange kleur van partner."],["2SA",f787,"9-10 pt. en geen 4 krt. ♣: 2SA nodigt uit voor 3SA."],["3♣",f788,"9-10 pt. en 4 krt. ♣: je nodigt uit met 3♣."]]],
"1♠ > 1SA > 2♦":[f793,[["pas",f789,"4 krt. ♦ en een minimum: passen."],["2♠",f795,"6-8 pt., 2 krt. ♠ en geen 4 krt. ♦: terug naar de lange kleur van partner."],["2SA",f791,"9-10 pt. en geen 4 krt. ♦: 2SA nodigt uit voor 3SA."],["3♦",f792,"9-10 pt. en 4 krt. ♦: je nodigt uit met 3♦."]]],
"1♠ > 1SA > 2♥":[f793,[["pas",f796,"4 krt. ♥ en een minimum: passen."],["2♠",f797,"6-8 pt., 2 krt. ♠ en geen 4 krt. ♥: terug naar de lange kleur van partner."],["2SA",f798,"9-10 pt. en geen 4 krt. ♥: 2SA nodigt uit voor 3SA."],["3♥",f799,"9-10 pt. en 4 krt. ♥: je nodigt uit met 3♥."]]],
"1♣ > 1SA > 2SA":[f800,[["pas",f801,"6 pt. tegenover 18-19 is hooguit 25: passen."],["3SA",f802,f803]]],
"1♦ > 1SA > 2SA":[f804,[["pas",f801,"6 pt. tegenover 18-19 is hooguit 25: passen."],["3SA",f802,f803]]],
"1♥ > 1SA > 2SA":[f805,[["pas",f801,"6 pt. tegenover 18-19 is hooguit 25: passen."],["3SA",f802,f803]]],
"1♠ > 1SA > 2SA":[f806,[["pas",f801,"6 pt. tegenover 18-19 is hooguit 25: passen."],["3SA",f802,f803]]],
"1♣ > 1SA":[f808,[["pas",f715,"Evenwichtig met 12-13 pt.: passen. Partner heeft hooguit 10 pt."],["2♣",f811,"6 krt. ♣ en 11-14 pt.: 2♣."],["3♣",f812,"6 krt. ♣ en 15-17 pt.: 3♣."],["2SA",f651,"Evenwichtig met 18-19 pt.: 2SA."],["2♦",f813,"5+ krt. ♣, 4 krt. ♦ en 16-19 pt.: reverse. Partner moet nog een keer bieden."],["2♥",f814,"5+ krt. ♣, 4 krt. ♥ en 16-19 pt.: reverse. Partner moet nog een keer bieden."],["2♠",f815,"5+ krt. ♣, 4 krt. ♠ en 16-19 pt.: reverse. Partner moet nog een keer bieden."]]],
"1♣ > 2SA":[f817,[["pas",f818,"12 pt. tegenover 11-12: passen."],["3SA",f819,"Vanaf 13 pt. bied je 3SA."]]],
"1♣ > 1♥ > 2♣":[f820,[["pas",f821,"6-10 pt.: passen. Voor je eigen kleur heb je een 6 krt. nodig."],["2SA",f822,"11-12 pt.: 2SA nodigt uit voor 3SA."],["3SA",f823,"Vanaf 13 pt. bied je zelf 3SA."]]],
"1♣ > 1♥ > 2♣ > 2SA":[f825,[["pas",f818,"11-12 pt. is een minimum: passen."],["3SA",f819,"13-14 pt.: je neemt de uitnodiging aan."]]],
"1♣ > 1♠ > 2♣":[f826,[["pas",f827,"6-10 pt.: passen. Voor je eigen kleur heb je een 6 krt. nodig."],["2SA",f822,"11-12 pt.: 2SA nodigt uit voor 3SA."],["3SA",f823,"Vanaf 13 pt. bied je zelf 3SA."]]],
"1♣ > 1♠ > 2♣ > 2SA":[f829,[["pas",f818,"11-12 pt. is een minimum: passen."],["3SA",f819,"13-14 pt.: je neemt de uitnodiging aan."]]],
"1♣ > 1♥ > 1♠ > 1SA":[f832,[["pas",f834,f835],["2SA",f837,"16-17 pt.: 2SA nodigt uit voor 3SA."],["2♣",f838,"6 krt. ♣ en 11-14 pt.: 2♣."],["3♣",f839,"6 krt. ♣ en 15-17 pt.: 3♣ nodigt uit."]]],
"1♣ > 1♥ > 1♠ > 1SA > 2SA":[f840,[["pas",f766,"6-8 pt.: passen."],["3SA",f767,"9-10 pt.: je neemt de uitnodiging aan."]]],
"1♦ > 1SA":[f842,[["pas",f715,"Evenwichtig met 12-13 pt.: passen. Partner heeft hooguit 10 pt."],["2♦",f845,"6 krt. ♦ en 11-14 pt.: 2♦."],["3♦",f846,"6 krt. ♦ en 15-17 pt.: 3♦."],["2SA",f651,"Evenwichtig met 18-19 pt.: 2SA."],["2♥",f847,"5+ krt. ♦, 4 krt. ♥ en 16-19 pt.: reverse. Partner moet nog een keer bieden."],["2♠",f848,"5+ krt. ♦, 4 krt. ♠ en 16-19 pt.: reverse. Partner moet nog een keer bieden."]]],
"1♦ > 2SA":[f850,[["pas",f818,"12 pt. tegenover 11-12: passen."],["3SA",f819,"Vanaf 13 pt. bied je 3SA."]]],
"1♦ > 1♥ > 2♦":[f851,[["pas",f821,"6-10 pt.: passen. Voor je eigen kleur heb je een 6 krt. nodig."],["2SA",f822,"11-12 pt.: 2SA nodigt uit voor 3SA."],["3SA",f823,"Vanaf 13 pt. bied je zelf 3SA."]]],
"1♦ > 1♥ > 2♦ > 2SA":[f853,[["pas",f818,"11-12 pt. is een minimum: passen."],["3SA",f819,"13-14 pt.: je neemt de uitnodiging aan."]]],
"1♦ > 1♠ > 2♦":[f854,[["pas",f827,"6-10 pt.: passen. Voor je eigen kleur heb je een 6 krt. nodig."],["2SA",f822,"11-12 pt.: 2SA nodigt uit voor 3SA."],["3SA",f823,"Vanaf 13 pt. bied je zelf 3SA."]]],
"1♦ > 1♠ > 2♦ > 2SA":[f856,[["pas",f818,"11-12 pt. is een minimum: passen."],["3SA",f819,"13-14 pt.: je neemt de uitnodiging aan."]]],
"1♦ > 1♥ > 1♠ > 1SA":[f859,[["pas",f861,f835],["2SA",f862,"16-17 pt.: 2SA nodigt uit voor 3SA."],["2♦",f863,"6 krt. ♦ en 11-14 pt.: 2♦."],["3♦",f864,"6 krt. ♦ en 15-17 pt.: 3♦ nodigt uit."]]],
"1♦ > 1♥ > 1♠ > 1SA > 2SA":[f865,[["pas",f766,"6-8 pt.: passen."],["3SA",f767,"9-10 pt.: je neemt de uitnodiging aan."]]],
"2SA > 5SA":[f143,[["pas",f866,"Alleen met 22 pt. ga je naar 6SA: passen."],["6SA",f867,"22 pt. is een maximum: 6SA. Samen heb je minstens 32 pt."]]],
"1♣ > 1♥ > 3♥":[f868,[["pas",f869,f870],["4♥",f871,f872]]],
"1♣ > 1♠ > 3♠":[f873,[["pas",f874,f875],["4♠",f876,f877]]],
"1♦ > 1♥ > 3♥":[f878,[["pas",f869,f870],["4♥",f871,f872]]],
"1♦ > 1♠ > 3♠":[f879,[["pas",f874,f875],["4♠",f876,f877]]],
"1♥ > 1♠ > 3♠":[f880,[["pas",f874,f875],["4♠",f876,f877]]],
"1♣ > 1♥ > 2SA > 5SA":[f882,[["pas",f883,"18 pt. is een minimum: passen."],["6SA",f884,"19 pt. is een maximum: 6SA."]]],
"1♣ > 1♠ > 2SA > 5SA":[f886,[["pas",f883,"18 pt. is een minimum: passen."],["6SA",f884,"19 pt. is een maximum: 6SA."]]],
"1♦ > 1♥ > 2SA > 5SA":[f888,[["pas",f883,"18 pt. is een minimum: passen."],["6SA",f884,"19 pt. is een maximum: 6SA."]]],
"1♦ > 1♠ > 2SA > 5SA":[f890,[["pas",f883,"18 pt. is een minimum: passen."],["6SA",f884,"19 pt. is een maximum: 6SA."]]]};
const Q={"1SA":[f22,[["2♣",f23,"Een vierkaart hoog en 8-9 pt.: Stayman. Vanaf 10 pt. zou je 3♣ bieden."],["2♣",f24,"Geen vierkaart hoog, wel 9 pt.: inviteren gaat via 2♣ en daarna 2SA."],["2♣",f25,"Zwakke 4-4-4-1: Garbage Stayman. Je past op elk antwoord op 2-niveau."],["2♦",f26,"Een 5+ krt. ♥: Jacoby. Je biedt de kleur eronder, met elke kracht."],["2♥",f27,"Een 5+ krt. ♠: Jacoby. Je biedt de kleur eronder, met elke kracht."],["2♠",f28,"Zwak met een 6 krt. ♣: transfer. Je speelt liever in ♣ dan in SA."],["2SA",f29,"Zwak met een 6 krt. ♦: 2SA is de transfer voor ♦."],["3♣",f30,"Een vierkaart hoog en 10+ pt.: altijd Niemeijer. 2♣ is hooguit 9 pt."],["3♦",f31,"5 krt. ♥ met 4 krt. ♠ en manchekracht: 3♦, daarna 3SA om de 5-4 te tonen."],["3♥",f32,"5 krt. ♠ met 4 krt. ♥ en manchekracht: 3♥, daarna 3SA om de 5-4 te tonen."],["pas",f33,"Te zwak om iets te vragen en geen lange kleur: passen."],["2♣",f34,"5-4 in ♥ en ♠ en hooguit 9 pt.: eerst 2♣. Vanaf 10 pt. bied je 3♦ of 3♥."],["3SA",f35,"11-15 pt. zonder vierkaart hoog: gewoon 3SA."],["4SA",f36,"Vlak met 16-17 pt.: 4SA nodigt uit voor 6SA. Het vraagt geen azen."],["6SA",f37,"Vlak met 18+ pt.: samen heb je minstens 32 pt., dus 6SA."],["3♦",f38,"5-5 met ♥ en 9+ pt.: 3♦. Je tweede kleur bied je daarna."],["3♥",f39,f40]],null],
"1SA > 2♣":[f42,[["3♣",f43,"5 krt. ♥ met 14-15 pt.: 3♣."],["3♥",f44,"5 krt. ♥ met 16-17 pt.: 3♥."],["3♦",f45,"5 krt. ♠ met 14-15 pt.: 3♦."],["3♠",f46,"5 krt. ♠ met 16-17 pt.: 3♠."],["2♥",f47,"4 krt. ♥. Heb je er ook 4 krt. ♠ bij, dan bied je toch eerst 2♥."],["2♠",f48,"4 krt. ♠ en geen 4 krt. ♥."],["2♦",f49,"Geen vierkaart hoog: 2♦."]],null],
"1SA > 2♣ > 2♦":[f50,[["pas",f6,"Zwakke 4-4-4-1: je was alleen op de vlucht uit 1SA, dus je past."],["2♥",f51,"Zwak met 5 krt. ♥: om te spelen."],["2♠",f52,"Zwak met 5 krt. ♠: om te spelen."],["2SA",f53,"8-9 pt. en geen fit gevonden: inviteren met 2SA."],["3♥",f54,"8-9 pt. met 5 krt. ♥ en 4 krt. in de andere hoge kleur: inviterend."],["3♠",f55,"8-9 pt. met 5 krt. ♠ en 4 krt. in de andere hoge kleur: inviterend."]],null],
"1SA > 2♣ > 2♥":[f50,[["pas",f59,"Zwak: 2♥ is een prima eindstation."],["2♠",f60,"Geen fit in ♥, wel 4 krt. ♠ met 8-9 pt.: 2♠ is inviterend."],["2SA",f61,"Geen fit in ♥ en geen 4 krt. ♠: inviteren met 2SA."],["pas",f67,f69],["3♥",f70,f71],["4♥",f72,f73]],null],
"1SA > 2♣ > 2♠":[f50,[["pas",f76,"Zwak: 2♠ is een prima eindstation."],["2SA",f77,"Geen fit in ♠: inviteren met 2SA."],["pas",f79,f80],["3♠",f81,f82],["4♠",f83,f84]],null],
"1SA > 2♣ > 2♦ > 2SA":[f85,[["pas",f86,"Partner inviteert met 8-9 pt. Met 14-16 pt. neem je dat niet aan."],["3SA",f87,"Partner inviteert met 8-9 pt. Met 16 goede of 17 pt. bied je de manche."]],null],
"1SA > 2♣ > 2♥ > 2SA":[f88,[["pas",f86,"Partner inviteert met 8-9 pt. Met 14-16 pt. neem je dat niet aan."],["3SA",f87,"Partner inviteert met 8-9 pt. Met 16 goede of 17 pt. bied je de manche."]],null],
"1SA > 2♣ > 2♠ > 2SA":[f89,[["pas",f86,"Partner inviteert met 8-9 pt. Met 14-16 pt. neem je dat niet aan."],["3SA",f87,"Partner inviteert met 8-9 pt. Met 16 goede of 17 pt. bied je de manche."]],null],
"1SA > 2♣ > 2♥ > 2♠":[f90,[["2SA",f91,"Geen 4 krt. ♠ en minimum: 2SA."],["3SA",f92,"Geen 4 krt. ♠ maar wel maximum: 3SA."],["pas",f94,f95],["4♠",f96,f97]],null],
"1SA > 2♦":[f42,[["3♥",f98,"4 krt. ♥ en 17 pt.: met een sprong laat je de mooie steun zien."],["2♥",f99,"Gewoon de transfer aannemen. Springen doe je alleen met 4 krt. ♥ én 17 pt."]],null],
"1SA > 2♦ > 2♥":[f102,[["pas",f106,"0-7 pt.: de transfer was genoeg, je past."],["2SA",f107,"5 krt. ♥ en 8-9 pt.: inviteren."],["3SA",f108,"5 krt. ♥ en 10-15 pt.: 3SA."],["pas",f110,f111],["3♥",f112,f113],["4♥",f114,f115]],null],
"1SA > 2♥":[f42,[["3♠",f116,"4 krt. ♠ en 17 pt.: met een sprong laat je de mooie steun zien."],["2♠",f117,"Gewoon de transfer aannemen. Springen doe je alleen met 4 krt. ♠ én 17 pt."]],null],
"1SA > 2♥ > 2♠":[f119,[["pas",f122,"0-7 pt.: de transfer was genoeg, je past."],["2SA",f123,"5 krt. ♠ en 8-9 pt.: inviteren."],["3SA",f124,"5 krt. ♠ en 10-15 pt.: 3SA."],["pas",f126,f127],["3♠",f128,f129],["4♠",f130,f131]],null],
"1SA > 2♠":[f42,[["2SA",f133,"3+ krt. ♣ met minstens de vrouw: je toont goede steun."],["3♣",f134,"Te weinig ♣, of geen vrouw of hoger in ♣: gewoon 3♣."]],null],
"1SA > 2SA":[f42,[["3♣",f135,"3+ krt. ♦ met minstens de vrouw: met 3♣ toon je goede steun."],["3♦",f136,"Te weinig ♦, of geen vrouw of hoger in ♦: gewoon 3♦."]],null],
"1SA > 3♣":[f42,[["3♥",f137,"5 krt. ♥: die toon je meteen."],["3♠",f138,"5 krt. ♠: die toon je meteen."],["3♦",f139,"Geen 5 krt. hoog, wel minstens één 4 krt. hoog."],["3SA",f3,"Geen 4 of 5 krt. hoog."]],null],
"1SA > 3♣ > 3♦":[f140,[["3♥",f48,"Je hebt 4 krt. ♠. Je biedt de kleur die je níet hebt, dus 3♥."],["3♠",f141,"Je hebt 4 krt. ♥. Je biedt de kleur die je níet hebt, dus 3♠."],["4♦",f142,"Allebei de hoge kleuren: partner mag kiezen."],["3SA",f3,"Geen vierkaart hoog: 3SA."]],null],
"2SA > 3♣":[f143,[["3♥",f137,"5 krt. ♥: die toon je meteen."],["3♠",f138,"5 krt. ♠: die toon je meteen."],["3♦",f139,"Geen 5 krt. hoog, wel minstens één 4 krt. hoog."],["3SA",f3,"Geen 4 of 5 krt. hoog."]],null],
"2SA > 3♣ > 3♦":[f144,[["3♥",f48,"Je hebt 4 krt. ♠. Je biedt de kleur die je níet hebt, dus 3♥."],["3♠",f141,"Je hebt 4 krt. ♥. Je biedt de kleur die je níet hebt, dus 3♠."],["4♦",f142,"Allebei de hoge kleuren: partner mag kiezen."],["3SA",f3,"Geen vierkaart hoog: 3SA."]],null],
"2SA":[f159,[["pas",f160,"0-4 pt. zonder lange kleur: passen."],["3♣",f161,"5-9 pt. zonder 5 krt. hoog: via 3♣. Direct 3SA zou 5 krt. ♠ en 4 krt. ♥ tonen."],["3♦",f162,"5+ krt. ♥: Jacoby op 3-niveau, met elke kracht."],["3♥",f163,"5+ krt. ♠: Jacoby op 3-niveau, met elke kracht."],["3♠",f164,"0-4 pt. met een 6 krt. ♣ of ♦: partner biedt 4♣, jij past of corrigeert naar 4♦."],["3SA",f165,"Precies 5 krt. ♠ en 4 krt. ♥ met 5-9 pt."],["4♣",f166,"6 krt. ♦ en 8+ pt.: sleminteresse. Met 4♣ laat je openaar ♦ zien."],["4♦",f167,"6 krt. ♥ en 8+ pt.: sleminteresse. Met 4♦ laat je openaar ♥ zien."],["4♥",f168,"6 krt. ♠ en 8+ pt.: sleminteresse. Met 4♥ laat je openaar ♠ zien."],["3♠",f170,f171],["5SA",f172,"Evenwichtig met 10-11 pt.: 5SA nodigt uit voor 6SA."],["4SA",f173,"Evenwichtig met 12+ pt.: eerst azen vragen met 4SA. Daarna bied je 6SA, tenzij er twee azen ontbreken."]],null],
"2SA > 3♠ > 4♣":[f177,[["pas",f178,"♣ is je lange kleur en je hebt een zwakke hand: passen."],["4♦",f175,"♦ is je lange kleur: corrigeren."],["4♥",f179,"6 krt. ♣ en 8-10 pt.: 4♥ toont sleminteresse in ♣. Het zegt niets over ♥."],["4SA",f180,"6 krt. ♣ en 11+ pt.: je vraagt zelf azen met 4SA. ♣ is troef."]],null],
"2SA > 3♦":[f143,[["4♥",f181,"4 krt. ♥ en 22 pt.: sprong."],["3♥",f182,"Gewoon de transfer aannemen."]],null],
"1♣":[f183,[["1♥",f184,f185],["1♠",f186,f187],["2♥",f188,"6 krt. ♥ en 6-10 pt.: sprong."],["2♠",f189,"6 krt. ♠ en 6-10 pt.: sprong."],["1♦",f190,"12+ pt., 5+ krt. ♦ en een vierkaart hoog: mancheforcing beginnen met 1♦."],["1♦",f191,"16+ pt. zonder vierkaart hoog: 1♦, mancheforcing."],["2♦",f192,"6 krt. ♦ en 6-11 pt.: sprong."],["1SA",f197,"4+ krt. ♣, geen vierkaart hoog en 6-10 pt.: 1SA."],["3SA",f198,"Evenwichtig, 13-15 pt. en geen vierkaart hoog."],["1♥",f199,"4-4 in ♥ en ♠: dan bied je altijd eerst 1♥."],["1♦",f200,"Geen vierkaart hoog en 6-11 pt.: 1♦."],["2SA",f201,"Evenwichtig, 11-12 pt. en geen vierkaart hoog."],["pas",f203,f204],["pas",f205,f206],["2♣",f208,f209],["3♣",f210,f211],["1♥",f212,"5-5 in ♥ en ♦ met 12+ pt.: eerst 1♥. Daarna laat je ♦ zien."]],null],
"1♦":[f183,[["1♥",f213,f214],["1♠",f215,f216],["2♥",f188,"6 krt. ♥ en 6-10 pt.: sprong."],["2♠",f189,"6 krt. ♠ en 6-10 pt.: sprong."],["2♣",f217,"5+ krt. ♣, 10+ pt. en geen andere vierkaart."],["2♣",f218,"12+ pt. met 5+ krt. ♣ en een vierkaart hoog: mancheforcing beginnen met 2♣."],["1SA",f223,"6-10 pt. en geen vierkaart hoog. Ook met 4 krt. ♦ mee."],["2SA",f224,"Evenwichtig, 11-12 pt., geen vierkaart hoog en geen ♦-steun."],["3SA",f225,"Evenwichtig, 13-15 pt. en geen vierkaart hoog."],["1♥",f226,"4-4 in ♥ en ♠: dan bied je altijd eerst 1♥."],["3♣",f227,"6 krt. ♣ en 6-9 pt.: sprong. Vanaf 10 pt. bied je 2♣."],["pas",f228,f206],["2♦",f230,f231],["3♦",f232,f233],["1♥",f234,"5-5 in ♥ en ♣ met 12+ pt.: eerst 1♥. Daarna laat je ♣ zien."]],null],
"1♣ > 2♣":[f248,[["2SA",f249,"Gebalanceerd minimum met ♥ en ♠ allebei gestopt."],["2♦",f250,"Je hebt een ♦-stop, maar niet allebei de hoge kleuren gestopt."],["2♥",f251,"Wel een ♥-stop, geen stop in ♦ en ♠."],["2♠",f252,"Wel een ♠-stop, geen stop in ♦ en ♥."],["3♦",f254,f255],["3♥",f256,f257],["3♠",f258,f259]],null],
"1♦ > 2♦":[f264,[["2SA",f249,"Gebalanceerd minimum met ♥ en ♠ allebei gestopt."],["2♥",f265,"Wel een ♥-stop, geen ♠-stop."],["2♠",f266,"Wel een ♠-stop, geen ♥-stop."],["3♥",f268,f269],["3♠",f270,f271]],null],
"1♥":[f272,[["2♣",f274,f275],["2♦",f277,f278],["2SA",f279,"Geen fit, evenwichtig en 11-12 pt."],["3SA",f280,"Geen fit, evenwichtig en 13-15 pt."],["3♣",f281,"6 krt. ♣ en geen fit: sprong. Kwetsbaar heb je 8-11 pt. nodig."],["3♦",f282,"6 krt. ♦ en geen fit: sprong. Kwetsbaar heb je 8-11 pt. nodig."],["1♠",f283,"4+ krt. ♠ en geen fit in ♥."],["2♠",f284,"5+ krt. ♠, 10+ pt. en geen fit: sprong naar 2♠."],["1SA",f285,"6-10 pt., geen fit en geen 4 krt. ♠."],["2♥",f287,f288],["4♥",f289,f290],["2♣",f291,f292],["2♦",f293,f294],["3♥",f295,f296],["2♣",f297,f298],["2♦",f299,f300]],null],
"1♠":[f272,[["2♣",f302,f303],["2♦",f305,f306],["2SA",f307,"Geen fit, evenwichtig en 11-12 pt."],["3SA",f308,"Geen fit, evenwichtig en 13-15 pt."],["3♣",f309,"6 krt. ♣ en geen fit: sprong. Kwetsbaar heb je 8-11 pt. nodig."],["3♦",f310,"6 krt. ♦ en geen fit: sprong. Kwetsbaar heb je 8-11 pt. nodig."],["1SA",f311,"6-10 pt. en geen fit in ♠."],["3♥",f312,"6 krt. ♥, geen steun in ♠ en 6-9 pt.: de sprong naar 3♥. Kwetsbaar is dat 8-9 pt. Vanaf 10 pt. bied je 2♥."],["2♥",f313,f314],["2♠",f316,f317],["4♠",f318,f319],["2♣",f320,f321],["2♦",f322,f323],["3♠",f324,f325],["2♣",f326,f327],["2♦",f328,f329]],null],
"1♥ > 2♥":[f331,[["pas",f333,f334],["3♥",f335,f336],["2SA",f339,f340],["3♣",f341,f342],["3♦",f343,f344],["2♠",f345,f346],["4♥",f347,f348]],null],
"1♥ > 2♥ > 2SA":[f349,[["3♥",f350,f351],["4♥",f352,f353]],null],
"1♥ > 2♥ > 3♣":[f349,[["4♥",f354,"Hooguit één verliezer in ♣: precies de hulp die partner zoekt, dus de manche."],["4♥",f355,f356],["3♥",f357,f358]],null],
"1♥ > 2♥ > 3♦":[f349,[["4♥",f359,"Hooguit één verliezer in ♦: precies de hulp die partner zoekt, dus de manche."],["4♥",f360,f361],["3♥",f362,f363]],null],
"1♥ > 2♥ > 2♠":[f349,[["4♥",f364,"Hooguit één verliezer in ♠: precies de hulp die partner zoekt, dus de manche."],["4♥",f365,f366],["3♥",f367,f368]],null],
"1♠ > 2♠":[f370,[["pas",f372,f373],["3♠",f374,f375],["2SA",f378,f379],["3♣",f380,f381],["3♦",f382,f383],["3♥",f384,f385],["4♠",f386,f387]],null],
"1♠ > 2♠ > 2SA":[f388,[["3♠",f389,f390],["4♠",f391,f392]],null],
"1♠ > 2♠ > 3♣":[f388,[["4♠",f354,"Hooguit één verliezer in ♣: precies de hulp die partner zoekt, dus de manche."],["4♠",f393,f394],["3♠",f395,f396]],null],
"1♠ > 2♠ > 3♦":[f388,[["4♠",f359,"Hooguit één verliezer in ♦: precies de hulp die partner zoekt, dus de manche."],["4♠",f397,f398],["3♠",f399,f400]],null],
"1♠ > 2♠ > 3♥":[f388,[["4♠",f401,"Hooguit één verliezer in ♥: precies de hulp die partner zoekt, dus de manche."],["4♠",f402,f403],["3♠",f404,f405]],null],
"1♣ > 1♥ > 1SA":[f406,[["2♥",f410,"5 krt. ♥ en 6-10 pt.: gewoon 2♥, om te spelen."],["2♣",f412,"5+ krt. ♥ en 11-12 pt.: inviterend, dus via 2♣."],["2♦",f414,"5+ krt. ♥ en 13+ pt.: mancheforcing, dus 2♦."],["pas",f415,"6-10 pt. en maar 4 krt. ♥: je speelt 1SA."]],null],
"1♣ > 1♥ > 1SA > 2♣ > 2♦":[f416,[["2♥",f417,"6+ krt. ♥ en 11-12 pt."],["2SA",f418,"Precies 5 krt. ♥ en 11-12 pt."],["3♣",f419,"5-5 in ♥ en ♣ met 11-12 pt.: inviterend."],["3♦",f420,"5-5 in ♥ en ♦ met 11-12 pt.: inviterend."]],null],
"1♣ > 1♥ > 1SA > 2♦":[f424,[["2♥",f425,"3 krt. ♥: de 5-3 fit is gevonden."],["2SA",f426,"Geen 3 krt. ♥."]],null],
"1♣ > 1♥ > 1SA > 2♦ > 2SA":[f427,[["3♥",f428,"6+ krt. ♥: nog steeds een mogelijke fit."],["3SA",f429,"Maar 5 krt. ♥ en geen tweede vijfkaart: 3SA."],["3♣",f419,"5-5 in ♥ en ♣."],["3♦",f420,"5-5 in ♥ en ♦."]],null],
"1♣ > 1♥ > 2SA > 3♣":[f433,[["3♥",f434,"3 krt. ♥: laten zien."],["3♦",f435,"Geen 3 krt. ♥: 3♦."]],null],
"1♣ > 1♠ > 1SA":[f406,[["2♠",f439,"5 krt. ♠ en 6-10 pt.: gewoon 2♠, om te spelen."],["2♣",f440,"5+ krt. ♠ en 11-12 pt.: inviterend, dus via 2♣."],["2♦",f441,"5+ krt. ♠ en 13+ pt.: mancheforcing, dus 2♦."],["pas",f442,"6-10 pt. en maar 4 krt. ♠: je speelt 1SA."]],null],
"1♣ > 1♠ > 1SA > 2♣ > 2♦":[f443,[["2♠",f444,"6+ krt. ♠ en 11-12 pt."],["2SA",f445,"Precies 5 krt. ♠ en 11-12 pt."],["3♣",f446,"5-5 in ♠ en ♣ met 11-12 pt.: inviterend."],["3♦",f447,"5-5 in ♠ en ♦ met 11-12 pt.: inviterend."]],null],
"1♣ > 1♠ > 1SA > 2♦":[f451,[["2♠",f452,"3 krt. ♠: de 5-3 fit is gevonden."],["2SA",f453,"Geen 3 krt. ♠."]],null],
"1♣ > 1♠ > 1SA > 2♦ > 2SA":[f454,[["3♠",f455,"6+ krt. ♠: nog steeds een mogelijke fit."],["3SA",f456,"Maar 5 krt. ♠ en geen tweede vijfkaart: 3SA."],["3♣",f446,"5-5 in ♠ en ♣."],["3♦",f447,"5-5 in ♠ en ♦."]],null],
"1♣ > 1♠ > 2SA > 3♣":[f460,[["3♠",f461,"3 krt. ♠: die toon je altijd eerst, ook met 4 krt. ♥ erbij."],["3♥",f462,"Geen 3 krt. ♠, wel 4 krt. ♥."],["3♦",f463,"Geen 3 krt. ♠ en geen 4 krt. ♥: 3♦."]],null],
"1♦ > 1♥ > 1SA":[f406,[["2♥",f410,"5 krt. ♥ en 6-10 pt.: gewoon 2♥, om te spelen."],["2♣",f412,"5+ krt. ♥ en 11-12 pt.: inviterend, dus via 2♣."],["2♦",f414,"5+ krt. ♥ en 13+ pt.: mancheforcing, dus 2♦."],["pas",f415,"6-10 pt. en maar 4 krt. ♥: je speelt 1SA."]],null],
"1♦ > 1♥ > 1SA > 2♣ > 2♦":[f416,[["2♥",f417,"6+ krt. ♥ en 11-12 pt."],["2SA",f418,"Precies 5 krt. ♥ en 11-12 pt."],["3♣",f419,"5-5 in ♥ en ♣ met 11-12 pt.: inviterend."],["3♦",f420,"5-5 in ♥ en ♦ met 11-12 pt.: inviterend."]],null],
"1♦ > 1♥ > 1SA > 2♦":[f466,[["2♥",f425,"3 krt. ♥: de 5-3 fit is gevonden."],["2SA",f426,"Geen 3 krt. ♥."]],null],
"1♦ > 1♥ > 1SA > 2♦ > 2SA":[f427,[["3♥",f428,"6+ krt. ♥: nog steeds een mogelijke fit."],["3SA",f429,"Maar 5 krt. ♥ en geen tweede vijfkaart: 3SA."],["3♣",f419,"5-5 in ♥ en ♣."],["3♦",f420,"5-5 in ♥ en ♦."]],null],
"1♦ > 1♥ > 2SA > 3♣":[f469,[["3♥",f434,"3 krt. ♥: laten zien."],["3♦",f435,"Geen 3 krt. ♥: 3♦."]],null],
"1♦ > 1♠ > 1SA":[f406,[["2♠",f439,"5 krt. ♠ en 6-10 pt.: gewoon 2♠, om te spelen."],["2♣",f440,"5+ krt. ♠ en 11-12 pt.: inviterend, dus via 2♣."],["2♦",f441,"5+ krt. ♠ en 13+ pt.: mancheforcing, dus 2♦."],["pas",f442,"6-10 pt. en maar 4 krt. ♠: je speelt 1SA."]],null],
"1♦ > 1♠ > 1SA > 2♣ > 2♦":[f443,[["2♠",f444,"6+ krt. ♠ en 11-12 pt."],["2SA",f445,"Precies 5 krt. ♠ en 11-12 pt."],["3♣",f446,"5-5 in ♠ en ♣ met 11-12 pt.: inviterend."],["3♦",f447,"5-5 in ♠ en ♦ met 11-12 pt.: inviterend."]],null],
"1♦ > 1♠ > 1SA > 2♦":[f472,[["2♠",f452,"3 krt. ♠: de 5-3 fit is gevonden."],["2SA",f453,"Geen 3 krt. ♠."]],null],
"1♦ > 1♠ > 1SA > 2♦ > 2SA":[f454,[["3♠",f455,"6+ krt. ♠: nog steeds een mogelijke fit."],["3SA",f456,"Maar 5 krt. ♠ en geen tweede vijfkaart: 3SA."],["3♣",f446,"5-5 in ♠ en ♣."],["3♦",f447,"5-5 in ♠ en ♦."]],null],
"1♦ > 1♠ > 2SA > 3♣":[f475,[["3♠",f461,"3 krt. ♠: die toon je altijd eerst, ook met 4 krt. ♥ erbij."],["3♥",f462,"Geen 3 krt. ♠, wel 4 krt. ♥."],["3♦",f463,"Geen 3 krt. ♠ en geen 4 krt. ♥: 3♦."]],null],
"2♣":[f476,[["2SA",f477,"15+ pt.: vragen naar verdeling en kracht."],["2♥",f478,"Voorkeur voor ♥, met minstens 3 kaarten."],["2♠",f479,"Voorkeur voor ♠, met minstens 3 kaarten."],["2♦",f480,"Geen voorkeur tussen ♥ en ♠: laat openaar kiezen."],["3♣",f481,"6 krt. ♣ en geen steun: om te spelen."],["3♦",f482,"6 krt. ♦ en geen steun: om te spelen."]],null],
"2♣ > 2SA":[f483,[["3♣",f484,"6-8 pt. met 5/4 hoog."],["3♦",f485,"6-8 pt. met 4/4 hoog."],["3♥",f486,"9-10 pt. met 5 krt. ♠ en 4 krt. ♥."],["3♠",f487,"9-10 pt. met 4 krt. ♠ en 5 krt. ♥."],["3SA",f488,"9-10 pt. met 4/4 hoog."]],null],
"2♦":[f489,[["2♥",f490,"Te weinig voor de manche: vraag met 2♥ welke hoge kleur het is."],["2♥",f491,"Geen steun in ♥ en geen 15+ pt.: gewoon 2♥ als vraag."],["2♠",f492,"Steun in ♥ en 12-14 pt.: heeft partner ♥, dan is de manche kansrijk. Met ♠ mag hij passen."],["2SA",f493,"15+ pt.: vragen naar kleur en kracht."]],null],
"2♦ > 2♥":[f494,[["pas",f495,"♥ is je kleur: passen."],["2♠",f496,"♠ is je kleur: corrigeren."]],null],
"2♦ > 2♠":[f494,[["pas",f496,"♠ is je kleur: passen."],["4♥",f495,f497]],null],
"2♦ > 2SA":[f494,[["3♣",f498,"6 krt. ♥ met 9-10 pt."],["3♦",f499,"6 krt. ♠ met 9-10 pt."],["3♥",f500,"6 krt. ♠ met 11 pt. Je biedt de andere kleur, zodat partner leider wordt."],["3♠",f501,"6 krt. ♥ met 11 pt. Je biedt de andere kleur, zodat partner leider wordt."]],null],
"2♥":[f502,[["2SA",f503,"15+ pt.: vragen naar kracht en verdeling."],["3♣",f504,"6+ krt. ♣ en hooguit 1 krt. ♥: om te spelen."],["3♦",f505,"6+ krt. ♦ en hooguit 1 krt. ♥: om te spelen."],["2♠",f506,"6+ krt. ♠ en hooguit 1 krt. ♥: om te spelen."],["pas",f507,"Hooguit 2 krt. ♥ en geen 15 pt.: geen geschikte verhoging, dus passen."]],null],
"2♥ > 2SA":[f508,[["3♣",f509,"5 krt. ♥, 6-8 pt. en geen 3 krt. ♠."],["3♦",f510,"5 krt. ♥, 6-8 pt. en 3 krt. ♠."],["3♥",f104,"6 krt. ♥ en 6-8 pt."],["3♠",f511,"5 krt. ♥, 9-11 pt. en 3 krt. ♠."],["3SA",f512,"5 krt. ♥, 9-11 pt. en geen 3 krt. ♠."]],null],
"2♠":[f513,[["2SA",f503,"15+ pt.: vragen naar kracht en verdeling."],["3♣",f514,"6+ krt. ♣ en hooguit 1 krt. ♠: om te spelen."],["3♦",f515,"6+ krt. ♦ en hooguit 1 krt. ♠: om te spelen."],["3♥",f516,"6+ krt. ♥ en hooguit 1 krt. ♠: om te spelen."],["pas",f517,"Hooguit 2 krt. ♠ en geen 15 pt.: geen geschikte verhoging, dus passen."]],null],
"2♠ > 2SA":[f518,[["3♣",f519,"5 krt. ♠, 6-8 pt. en geen 3 krt. ♥."],["3♦",f520,"5 krt. ♠, 6-8 pt. en 3 krt. ♥."],["3♠",f120,"6 krt. ♠ en 6-8 pt."],["3♥",f521,"5 krt. ♠, 9-11 pt. en 3 krt. ♥."],["3SA",f522,"5 krt. ♠, 9-11 pt. en geen 3 krt. ♥."]],null],
"1SA > 3♦":[f42,[["3♥",f406,"Verplicht: je biedt de volgende kleur."]],null],
"1SA > 3♦ > 3♥":[f527,[["3SA",f524,"5 krt. ♥ en 4 krt. ♠ met 10+ pt.: 3SA maakt je verdeling bekend."],["4♣",f525,"5 krt. ♥ en 5 krt. ♣: die tweede kleur bied je nu."],["4♦",f526,"5 krt. ♥ en 5 krt. ♦: die tweede kleur bied je nu."]],null],
"1SA > 3♥":[f42,[["3♠",f406,"Verplicht: je biedt de volgende kleur."]],null],
"1SA > 3♥ > 3♠":[f530,[["3SA",f529,"5 krt. ♠ en 4 krt. ♥ met 10+ pt.: 3SA maakt je verdeling bekend."],["4♣",f525,"5 krt. ♠ en 5 krt. ♣: die tweede kleur bied je nu."],["4♦",f526,"5 krt. ♠ en 5 krt. ♦: die tweede kleur bied je nu."],["4♥",f137,"5-5 in ♥ en ♠: na 3♥ en 3♠ bied je 4♥."]],null],
"1SA > 4SA":[f42,[["pas",f86,"14-15 pt. is een minimum: passen."],["6SA",f503,"16-17 pt. is een maximum: 6SA."]],null],
"1♥ > 1♠":[f532,[["2♠",f534,f535],["2♥",f537,"6 krt. ♥, geen steun in ♠ en 11-14 pt.: 2♥."],["3♥",f538,"6 krt. ♥, geen steun in ♠ en 15-17 pt.: 3♥. Partner mag passen."],["2♣",f540,f542],["2♦",f543,f544],["1SA",f545,"12-13 pt., vlak, hooguit 2 krt. ♠ en geen tweede kleur: 1SA."],["3♠",f547,"4 krt. ♠ en 15-17 pt.: steunen met een sprong."],["4♠",f549,"4 krt. ♠ en 18-19 pt.: direct de manche."],["3♣",f551,"5+ krt. ♥ en 4+ krt. ♣ met 18-19 pt.: je tweede kleur met een sprong, mancheforcing."],["3♦",f552,"5+ krt. ♥ en 4+ krt. ♦ met 18-19 pt.: je tweede kleur met een sprong, mancheforcing."],["2♠",f553,f554],["3♠",f555,f556],["4♠",f557,f558],["3♥",f559,"6 krt. ♥ en 15-17 pt.: 3♥. Met 3 krt. ♠ steun je later."],["3♣",f560,"5 krt. ♥ en 4+ krt. ♣ met 18-19 pt.: eerst je tweede kleur met een sprong. ♠ steun je later."],["3♦",f561,"5 krt. ♥ en 4+ krt. ♦ met 18-19 pt.: eerst je tweede kleur met een sprong. ♠ steun je later."]],null],
"1♣ > 1♥":[f567,[["2♥",f570,"4 krt. steun in ♥ en 12-14 pt."],["3♥",f572,"4 krt. steun in ♥ en 15-17 pt."],["4♥",f574,"4 krt. steun in ♥ en 18-19 pt."],["1SA",f576,"Evenwichtig met 12-13 pt. en geen passend ander bod: 1SA."],["2SA",f577,"Evenwichtig met 18-19 pt.: 2SA."],["2♣",f579,"6 krt. ♣ en 11-14 pt."],["3♣",f580,"6 krt. ♣ en 15-17 pt."],["3SA",f581,"6 krt. ♣ en 18-19 pt."],["1♠",f582,"4 krt. ♠ en geen 4 krt. ♥: 1♠."],["2♠",f583,"4 krt. ♠ en 18-19 pt.: sprong naar 2♠."],["2♦",f584,"Langere ♣ dan ♦ en 16-19 pt.: reverse."],["2♥",f586,"3 krt. ♥ met een singleton of renonce en 12-14 pt.: ook dan steun je."],["2♥",f587,f588],["3♥",f589,f590],["4♥",f591,f592]],null],
"1♣ > 1♠":[f567,[["2♠",f595,"4 krt. steun in ♠ en 12-14 pt."],["3♠",f597,"4 krt. steun in ♠ en 15-17 pt."],["4♠",f599,"4 krt. steun in ♠ en 18-19 pt."],["1SA",f601,"Evenwichtig met 12-13 pt. en geen passend ander bod: 1SA."],["2SA",f602,"Evenwichtig met 18-19 pt.: 2SA."],["2♣",f604,"6 krt. ♣ en 11-14 pt."],["3♣",f605,"6 krt. ♣ en 15-17 pt."],["3SA",f606,"6 krt. ♣ en 18-19 pt."],["2♦",f607,"Langere ♣ dan ♦ en 16-19 pt.: reverse."],["2♥",f608,"5 krt. ♣, 4 krt. ♥ en 16-19 pt.: reverse."],["2♠",f610,"3 krt. ♠ met een singleton of renonce en 12-14 pt.: ook dan steun je."],["2♠",f611,f554],["3♠",f612,f556],["4♠",f613,f558]],null],
"1♦ > 1♥":[f616,[["2♥",f618,"4 krt. steun in ♥ en 12-14 pt."],["3♥",f572,"4 krt. steun in ♥ en 15-17 pt."],["4♥",f574,"4 krt. steun in ♥ en 18-19 pt."],["1SA",f576,"Evenwichtig met 12-13 pt. en geen passend ander bod: 1SA."],["2SA",f577,"Evenwichtig met 18-19 pt.: 2SA."],["2♦",f620,"6 krt. ♦ en 11-14 pt."],["3♦",f621,"6 krt. ♦ en 15-17 pt."],["3SA",f622,"6 krt. ♦ en 18-19 pt."],["1♠",f582,"4 krt. ♠ en geen 4 krt. ♥: 1♠."],["2♠",f583,"4 krt. ♠ en 18-19 pt.: sprong naar 2♠."],["2♣",f626,"5 krt. ♦ en 4 krt. ♣: je tweede kleur."],["2♥",f627,"3 krt. ♥ met een singleton of renonce en 12-14 pt.: ook dan steun je."],["2♥",f628,f588],["3♥",f589,f590],["4♥",f591,f592]],null],
"1♦ > 1♠":[f616,[["2♠",f595,"4 krt. steun in ♠ en 12-14 pt."],["3♠",f597,"4 krt. steun in ♠ en 15-17 pt."],["4♠",f599,"4 krt. steun in ♠ en 18-19 pt."],["1SA",f601,"Evenwichtig met 12-13 pt. en geen passend ander bod: 1SA."],["2SA",f602,"Evenwichtig met 18-19 pt.: 2SA."],["2♦",f630,"6 krt. ♦ en 11-14 pt."],["3♦",f631,"6 krt. ♦ en 15-17 pt."],["3SA",f632,"6 krt. ♦ en 18-19 pt."],["2♣",f633,"5 krt. ♦ en 4 krt. ♣: je tweede kleur."],["2♥",f634,"5 krt. ♦, 4 krt. ♥ en 16-19 pt.: reverse."],["2♠",f610,"3 krt. ♠ met een singleton of renonce en 12-14 pt.: ook dan steun je."],["2♠",f611,f554],["3♠",f612,f556],["4♠",f613,f558]],null],
"1♣ > 1♦":[f639,[["1♥",f640,"4 krt. ♥, minstens 5 krt. ♣ en 16-19 pt.: forcing."],["1♠",f641,"4 krt. ♠, minstens 5 krt. ♣ en 16-19 pt.: forcing."],["1SA",f642,f643],["2♣",f644,"5 krt. ♣ met een singleton of renonce en 11-15 pt.: 2♣."],["3♣",f647,"6 krt. ♣ en 15-17 pt.: 3♣."],["3SA",f649,"6 krt. ♣ en 18-19 pt.: 3SA."],["2♣",f650,"6 krt. ♣ en 11-14 pt.: 2♣. Met 15 pt. en een 6 krt. bied je 3♣."],["2SA",f651,"Evenwichtig met 18-19 pt.: 2SA, mancheforcing."]],null],
"1♦ > 2♣":[f654,[["2♦",f655,"6 krt. ♦ en 11-14 pt.: 2♦."],["2♥",f656,"4 krt. ♥, langere ♦ en 16-19 pt.: reverse, rondeforcing."],["2♠",f657,"4 krt. ♠, langere ♦ en 16-19 pt.: reverse, rondeforcing."],["2SA",f658,"Evenwichtig met 12-13 pt.: 2SA. Partner mag passen."],["3♦",f659,"6 krt. ♦ en 15-17 pt.: 3♦, mancheforcing."],["3SA",f660,"6 krt. ♦ en 18-19 pt.: 3SA."],["2♠",f661,"6 krt. ♦, een sterke 3 krt. ♠ en minstens 15 pt.: 2♠, rondeforcing. Heeft partner dekking in ♥, dan kan het nog 3SA worden."],["3♣",f662,"4 krt. ♣ en 12-14 pt.: 3♣, steun met een minimum."]],null],
"2♣ > 2♦":[f483,[["2♥",f663,f664],["2♠",f665,"♠ is je langste hoge kleur."]],null],
"1♣ > 1♥ > 2♥":[f670,[["pas",f671,f672],["3♥",f673,f674],["4♥",f675,f676]],null],
"1♣ > 1♥ > 2♥ > 3♥":[f681,[["pas",f682,f683],["4♥",f675,f684]],null],
"1♣ > 1♠ > 2♠":[f686,[["pas",f671,f672],["3♠",f673,f687],["4♠",f675,f688]],null],
"1♣ > 1♠ > 2♠ > 3♠":[f693,[["pas",f682,f683],["4♠",f675,f694]],null],
"1♦ > 1♥ > 2♥":[f696,[["pas",f671,f672],["3♥",f673,f674],["4♥",f675,f676]],null],
"1♦ > 1♥ > 2♥ > 3♥":[f700,[["pas",f682,f683],["4♥",f675,f684]],null],
"1♦ > 1♠ > 2♠":[f702,[["pas",f671,f672],["3♠",f673,f687],["4♠",f675,f688]],null],
"1♦ > 1♠ > 2♠ > 3♠":[f706,[["pas",f682,f683],["4♠",f675,f694]],null],
"2SA > 3♠ > 4♣ > 4SA":[f143,[["5♣",f708,f709],["5♦",f710,f709],["5♥",f711,f709],["5♠",f712,f709]],null],
"1♥ > 1SA":[f714,[["pas",f715,"Evenwichtig met 12-13 pt.: passen. Partner heeft hooguit 10 pt."],["2♣",f717,"5 krt. ♥ en 4 krt. ♣ met 12-17 pt.: je tweede kleur."],["2♦",f718,"5 krt. ♥ en 4 krt. ♦ met 12-17 pt.: je tweede kleur."],["2♥",f720,"6 krt. ♥ en 11-14 pt.: 2♥."],["3♥",f721,"6 krt. ♥ en 15-17 pt.: 3♥."],["2SA",f651,"Evenwichtig met 18-19 pt.: 2SA."],["3♣",f722,"5 krt. ♥ en 4 krt. ♣ met 18-19 pt.: je tweede kleur met een sprong, mancheforcing."],["3♦",f723,"5 krt. ♥ en 4 krt. ♦ met 18-19 pt.: je tweede kleur met een sprong, mancheforcing."]],null],
"1♠ > 1SA":[f725,[["pas",f715,"Evenwichtig met 12-13 pt.: passen. Partner heeft hooguit 10 pt."],["2♣",f727,"5 krt. ♠ en 4 krt. ♣ met 12-17 pt.: je tweede kleur."],["2♦",f728,"5 krt. ♠ en 4 krt. ♦ met 12-17 pt.: je tweede kleur."],["2♥",f729,"5 krt. ♠ en 4 krt. ♥ met 12-17 pt.: je tweede kleur."],["2♠",f731,"6 krt. ♠ en 11-14 pt.: 2♠."],["3♠",f732,"6 krt. ♠ en 15-17 pt.: 3♠."],["2SA",f651,"Evenwichtig met 18-19 pt.: 2SA."],["3♣",f733,"5 krt. ♠ en 4 krt. ♣ met 18-19 pt.: je tweede kleur met een sprong, mancheforcing."],["3♦",f734,"5 krt. ♠ en 4 krt. ♦ met 18-19 pt.: je tweede kleur met een sprong, mancheforcing."],["3♥",f735,"5 krt. ♠ en 4 krt. ♥ met 18-19 pt.: je tweede kleur met een sprong, mancheforcing."]],null],
"1♣ > 1♥ > 1♠":[f740,[["1SA",f741,f742],["2♠",f743,f744],["3♠",f745,f746],["4♠",f747,f748],["2♥",f749,"5 krt. ♥ en 6-10 pt.: 2♥, om te spelen."],["2♣",f750,"5+ krt. ♥ en 11-12 pt.: inviterend, dus via 2♣."],["2♦",f751,"5+ krt. ♥ en 13+ pt.: mancheforcing, dus 2♦."]],null],
"1♦ > 1♥ > 1♠":[f755,[["1SA",f741,f742],["2♠",f743,f744],["3♠",f745,f746],["4♠",f747,f748],["2♥",f749,"5 krt. ♥ en 6-10 pt.: 2♥, om te spelen."],["2♣",f750,"5+ krt. ♥ en 11-12 pt.: inviterend, dus via 2♣."],["2♦",f751,"5+ krt. ♥ en 13+ pt.: mancheforcing, dus 2♦."]],null],
"1♣ > 2♥":[f757,[["pas",f759,f760],["3♥",f761,f762],["4♥",f763,f764]],null],
"1♣ > 2♥ > 3♥":[f765,[["pas",f766,"6-8 pt. is een minimum: passen."],["4♥",f767,"9-10 pt.: je neemt de uitnodiging aan."]],null],
"1♣ > 2♠":[f769,[["pas",f771,f772],["3♠",f773,f774],["4♠",f775,f776]],null],
"1♣ > 2♠ > 3♠":[f777,[["pas",f766,"6-8 pt. is een minimum: passen."],["4♠",f767,"9-10 pt.: je neemt de uitnodiging aan."]],null],
"1♦ > 2♥":[f779,[["pas",f759,f760],["3♥",f761,f762],["4♥",f763,f764]],null],
"1♦ > 2♥ > 3♥":[f780,[["pas",f766,"6-8 pt. is een minimum: passen."],["4♥",f767,"9-10 pt.: je neemt de uitnodiging aan."]],null],
"1♦ > 2♠":[f782,[["pas",f771,f772],["3♠",f773,f774],["4♠",f775,f776]],null],
"1♦ > 2♠ > 3♠":[f783,[["pas",f766,"6-8 pt. is een minimum: passen."],["4♠",f767,"9-10 pt.: je neemt de uitnodiging aan."]],null],
"1♥ > 1SA > 2♣":[f784,[["pas",f785,"4 krt. ♣ en een minimum: passen."],["2♥",f786,"6-8 pt., 2 krt. ♥ en geen 4 krt. ♣: terug naar de lange kleur van partner."],["2SA",f787,"9-10 pt. en geen 4 krt. ♣: 2SA nodigt uit voor 3SA."],["3♣",f788,"9-10 pt. en 4 krt. ♣: je nodigt uit met 3♣."]],null],
"1♥ > 1SA > 2♦":[f784,[["pas",f789,"4 krt. ♦ en een minimum: passen."],["2♥",f790,"6-8 pt., 2 krt. ♥ en geen 4 krt. ♦: terug naar de lange kleur van partner."],["2SA",f791,"9-10 pt. en geen 4 krt. ♦: 2SA nodigt uit voor 3SA."],["3♦",f792,"9-10 pt. en 4 krt. ♦: je nodigt uit met 3♦."]],null],
"1♠ > 1SA > 2♣":[f793,[["pas",f785,"4 krt. ♣ en een minimum: passen."],["2♠",f794,"6-8 pt., 2 krt. ♠ en geen 4 krt. ♣: terug naar de lange kleur van partner."],["2SA",f787,"9-10 pt. en geen 4 krt. ♣: 2SA nodigt uit voor 3SA."],["3♣",f788,"9-10 pt. en 4 krt. ♣: je nodigt uit met 3♣."]],null],
"1♠ > 1SA > 2♦":[f793,[["pas",f789,"4 krt. ♦ en een minimum: passen."],["2♠",f795,"6-8 pt., 2 krt. ♠ en geen 4 krt. ♦: terug naar de lange kleur van partner."],["2SA",f791,"9-10 pt. en geen 4 krt. ♦: 2SA nodigt uit voor 3SA."],["3♦",f792,"9-10 pt. en 4 krt. ♦: je nodigt uit met 3♦."]],null],
"1♠ > 1SA > 2♥":[f793,[["pas",f796,"4 krt. ♥ en een minimum: passen."],["2♠",f797,"6-8 pt., 2 krt. ♠ en geen 4 krt. ♥: terug naar de lange kleur van partner."],["2SA",f798,"9-10 pt. en geen 4 krt. ♥: 2SA nodigt uit voor 3SA."],["3♥",f799,"9-10 pt. en 4 krt. ♥: je nodigt uit met 3♥."]],null],
"1♣ > 1SA > 2SA":[f800,[["pas",f801,"6 pt. tegenover 18-19 is hooguit 25: passen."],["3SA",f802,f803]],null],
"1♦ > 1SA > 2SA":[f804,[["pas",f801,"6 pt. tegenover 18-19 is hooguit 25: passen."],["3SA",f802,f803]],null],
"1♥ > 1SA > 2SA":[f805,[["pas",f801,"6 pt. tegenover 18-19 is hooguit 25: passen."],["3SA",f802,f803]],null],
"1♠ > 1SA > 2SA":[f806,[["pas",f801,"6 pt. tegenover 18-19 is hooguit 25: passen."],["3SA",f802,f803]],null],
"1♣ > 1SA":[f808,[["pas",f715,"Evenwichtig met 12-13 pt.: passen. Partner heeft hooguit 10 pt."],["2♣",f811,"6 krt. ♣ en 11-14 pt.: 2♣."],["3♣",f812,"6 krt. ♣ en 15-17 pt.: 3♣."],["2SA",f651,"Evenwichtig met 18-19 pt.: 2SA."],["2♦",f813,"5+ krt. ♣, 4 krt. ♦ en 16-19 pt.: reverse. Partner moet nog een keer bieden."],["2♥",f814,"5+ krt. ♣, 4 krt. ♥ en 16-19 pt.: reverse. Partner moet nog een keer bieden."],["2♠",f815,"5+ krt. ♣, 4 krt. ♠ en 16-19 pt.: reverse. Partner moet nog een keer bieden."]],null],
"1♣ > 2SA":[f817,[["pas",f818,"12 pt. tegenover 11-12: passen."],["3SA",f819,"Vanaf 13 pt. bied je 3SA."]],null],
"1♣ > 1♥ > 2♣":[f820,[["pas",f821,"6-10 pt.: passen. Voor je eigen kleur heb je een 6 krt. nodig."],["2SA",f822,"11-12 pt.: 2SA nodigt uit voor 3SA."],["3SA",f823,"Vanaf 13 pt. bied je zelf 3SA."]],null],
"1♣ > 1♥ > 2♣ > 2SA":[f825,[["pas",f818,"11-12 pt. is een minimum: passen."],["3SA",f819,"13-14 pt.: je neemt de uitnodiging aan."]],null],
"1♣ > 1♠ > 2♣":[f826,[["pas",f827,"6-10 pt.: passen. Voor je eigen kleur heb je een 6 krt. nodig."],["2SA",f822,"11-12 pt.: 2SA nodigt uit voor 3SA."],["3SA",f823,"Vanaf 13 pt. bied je zelf 3SA."]],null],
"1♣ > 1♠ > 2♣ > 2SA":[f829,[["pas",f818,"11-12 pt. is een minimum: passen."],["3SA",f819,"13-14 pt.: je neemt de uitnodiging aan."]],null],
"1♣ > 1♥ > 1♠ > 1SA":[f832,[["pas",f834,f835],["2SA",f837,"16-17 pt.: 2SA nodigt uit voor 3SA."],["2♣",f838,"6 krt. ♣ en 11-14 pt.: 2♣."],["3♣",f839,"6 krt. ♣ en 15-17 pt.: 3♣ nodigt uit."]],null],
"1♣ > 1♥ > 1♠ > 1SA > 2SA":[f840,[["pas",f766,"6-8 pt.: passen."],["3SA",f767,"9-10 pt.: je neemt de uitnodiging aan."]],null],
"1♦ > 1SA":[f842,[["pas",f715,"Evenwichtig met 12-13 pt.: passen. Partner heeft hooguit 10 pt."],["2♦",f845,"6 krt. ♦ en 11-14 pt.: 2♦."],["3♦",f846,"6 krt. ♦ en 15-17 pt.: 3♦."],["2SA",f651,"Evenwichtig met 18-19 pt.: 2SA."],["2♥",f847,"5+ krt. ♦, 4 krt. ♥ en 16-19 pt.: reverse. Partner moet nog een keer bieden."],["2♠",f848,"5+ krt. ♦, 4 krt. ♠ en 16-19 pt.: reverse. Partner moet nog een keer bieden."]],null],
"1♦ > 2SA":[f850,[["pas",f818,"12 pt. tegenover 11-12: passen."],["3SA",f819,"Vanaf 13 pt. bied je 3SA."]],null],
"1♦ > 1♥ > 2♦":[f851,[["pas",f821,"6-10 pt.: passen. Voor je eigen kleur heb je een 6 krt. nodig."],["2SA",f822,"11-12 pt.: 2SA nodigt uit voor 3SA."],["3SA",f823,"Vanaf 13 pt. bied je zelf 3SA."]],null],
"1♦ > 1♥ > 2♦ > 2SA":[f853,[["pas",f818,"11-12 pt. is een minimum: passen."],["3SA",f819,"13-14 pt.: je neemt de uitnodiging aan."]],null],
"1♦ > 1♠ > 2♦":[f854,[["pas",f827,"6-10 pt.: passen. Voor je eigen kleur heb je een 6 krt. nodig."],["2SA",f822,"11-12 pt.: 2SA nodigt uit voor 3SA."],["3SA",f823,"Vanaf 13 pt. bied je zelf 3SA."]],null],
"1♦ > 1♠ > 2♦ > 2SA":[f856,[["pas",f818,"11-12 pt. is een minimum: passen."],["3SA",f819,"13-14 pt.: je neemt de uitnodiging aan."]],null],
"1♦ > 1♥ > 1♠ > 1SA":[f859,[["pas",f861,f835],["2SA",f862,"16-17 pt.: 2SA nodigt uit voor 3SA."],["2♦",f863,"6 krt. ♦ en 11-14 pt.: 2♦."],["3♦",f864,"6 krt. ♦ en 15-17 pt.: 3♦ nodigt uit."]],null],
"1♦ > 1♥ > 1♠ > 1SA > 2SA":[f865,[["pas",f766,"6-8 pt.: passen."],["3SA",f767,"9-10 pt.: je neemt de uitnodiging aan."]],null],
"2SA > 5SA":[f143,[["pas",f866,"Alleen met 22 pt. ga je naar 6SA: passen."],["6SA",f867,"22 pt. is een maximum: 6SA. Samen heb je minstens 32 pt."]],null],
"1♣ > 1♥ > 3♥":[f868,[["pas",f869,f870],["4♥",f871,f872]],null],
"1♣ > 1♠ > 3♠":[f873,[["pas",f874,f875],["4♠",f876,f877]],null],
"1♦ > 1♥ > 3♥":[f878,[["pas",f869,f870],["4♥",f871,f872]],null],
"1♦ > 1♠ > 3♠":[f879,[["pas",f874,f875],["4♠",f876,f877]],null],
"1♥ > 1♠ > 3♠":[f880,[["pas",f874,f875],["4♠",f876,f877]],null],
"1♣ > 1♥ > 2SA > 5SA":[f882,[["pas",f883,"18 pt. is een minimum: passen."],["6SA",f884,"19 pt. is een maximum: 6SA."]],null],
"1♣ > 1♠ > 2SA > 5SA":[f886,[["pas",f883,"18 pt. is een minimum: passen."],["6SA",f884,"19 pt. is een maximum: 6SA."]],null],
"1♦ > 1♥ > 2SA > 5SA":[f888,[["pas",f883,"18 pt. is een minimum: passen."],["6SA",f884,"19 pt. is een maximum: 6SA."]],null],
"1♦ > 1♠ > 2SA > 5SA":[f890,[["pas",f883,"18 pt. is een minimum: passen."],["6SA",f884,"19 pt. is een maximum: 6SA."]],null],
"1♣ > 1♥ > 1SA > 2♣":[f406,[["2♦",f406,"Verplicht antwoord op 2♣."]],null],
"1♣ > 1♥ > 1SA > 2♦ > 2SA > 3SA":[f406,[["pas",f406,"Partner heeft maar 5 krt. ♥ en jij geen 3 krt. steun: 3SA is de manche."]],null],
"1♣ > 1♠ > 1SA > 2♣":[f406,[["2♦",f406,"Verplicht antwoord op 2♣."]],null],
"1♣ > 1♠ > 1SA > 2♦ > 2SA > 3SA":[f406,[["pas",f406,"Partner heeft maar 5 krt. ♠ en jij geen 3 krt. steun: 3SA is de manche."]],null],
"1♦ > 1♥ > 1SA > 2♣":[f406,[["2♦",f406,"Verplicht antwoord op 2♣."]],null],
"1♦ > 1♥ > 1SA > 2♦ > 2SA > 3SA":[f406,[["pas",f406,"Partner heeft maar 5 krt. ♥ en jij geen 3 krt. steun: 3SA is de manche."]],null],
"1♦ > 1♠ > 1SA > 2♣":[f406,[["2♦",f406,"Verplicht antwoord op 2♣."]],null],
"1♦ > 1♠ > 1SA > 2♦ > 2SA > 3SA":[f406,[["pas",f406,"Partner heeft maar 5 krt. ♠ en jij geen 3 krt. steun: 3SA is de manche."]],null],
"1♣ > 1♥ > 1♠ > 2♣":[f406,[["2♦",f406,"Verplicht antwoord op 2♣."]],null],
"1♣ > 1♥ > 1♠ > 2♦":[f406,[["2♥",f434,"3 krt. ♥: de 5-3 fit is gevonden."],["2SA",f435,"Geen 3 krt. ♥."]],null],
"1♣ > 1♥ > 1♠ > 2♦ > 2SA":[f427,[["3♥",f428,"6+ krt. ♥: nog steeds een mogelijke fit."],["3SA",f429,"Maar 5 krt. ♥ en geen tweede vijfkaart: 3SA."],["3♣",f419,"5-5 in ♥ en ♣."],["3♦",f420,"5-5 in ♥ en ♦."]],null],
"1♣ > 1♥ > 1♠ > 2♣ > 2♦":[f416,[["2♥",f417,"6+ krt. ♥ en 11-12 pt."],["2SA",f418,"Precies 5 krt. ♥ en 11-12 pt."],["3♣",f419,"5-5 in ♥ en ♣ met 11-12 pt.: inviterend."],["3♦",f420,"5-5 in ♥ en ♦ met 11-12 pt.: inviterend."]],null],
"1♣ > 1♥ > 1♠ > 2♦ > 2SA > 3SA":[f406,[["pas",f406,"Partner heeft maar 5 krt. ♥ en jij geen 3 krt. steun: 3SA is de manche."]],null],
"1♦ > 1♥ > 1♠ > 2♣":[f406,[["2♦",f406,"Verplicht antwoord op 2♣."]],null],
"1♦ > 1♥ > 1♠ > 2♦":[f406,[["2♥",f434,"3 krt. ♥: de 5-3 fit is gevonden."],["2SA",f435,"Geen 3 krt. ♥."]],null],
"1♦ > 1♥ > 1♠ > 2♦ > 2SA":[f427,[["3♥",f428,"6+ krt. ♥: nog steeds een mogelijke fit."],["3SA",f429,"Maar 5 krt. ♥ en geen tweede vijfkaart: 3SA."],["3♣",f419,"5-5 in ♥ en ♣."],["3♦",f420,"5-5 in ♥ en ♦."]],null],
"1♦ > 1♥ > 1♠ > 2♣ > 2♦":[f416,[["2♥",f417,"6+ krt. ♥ en 11-12 pt."],["2SA",f418,"Precies 5 krt. ♥ en 11-12 pt."],["3♣",f419,"5-5 in ♥ en ♣ met 11-12 pt.: inviterend."],["3♦",f420,"5-5 in ♥ en ♦ met 11-12 pt.: inviterend."]],null],
"1♦ > 1♥ > 1♠ > 2♦ > 2SA > 3SA":[f406,[["pas",f406,"Partner heeft maar 5 krt. ♥ en jij geen 3 krt. steun: 3SA is de manche."]],null],
"1♥ > 2♥ > 2♠ > 3♥":[f406,[["pas",f406,"Partner neemt je uitnodiging niet aan: passen."]],null],
"1♥ > 2♥ > 2SA > 3♥":[f406,[["pas",f406,"Partner neemt je uitnodiging niet aan: passen."]],null],
"1♥ > 2♥ > 3♣ > 3♥":[f406,[["pas",f406,"Partner neemt je uitnodiging niet aan: passen."]],null],
"1♥ > 2♥ > 3♦ > 3♥":[f406,[["pas",f406,"Partner neemt je uitnodiging niet aan: passen."]],null],
"1SA > 2♣ > 3♣":[f891,[["3SA",f426,"Geen 3 krt. ♥: 3SA."],["4♥",f892,"3+ krt. ♥ mee: de manche in ♥."]],null],
"1SA > 2♣ > 3♥":[f891,[["3SA",f426,"Geen 3 krt. ♥: 3SA."],["4♥",f892,"3+ krt. ♥ mee: de manche in ♥."]],null],
"1♠ > 2♠ > 2SA > 3♠":[f406,[["pas",f406,"Partner neemt je uitnodiging niet aan: passen."]],null],
"1♠ > 2♠ > 3♣ > 3♠":[f406,[["pas",f406,"Partner neemt je uitnodiging niet aan: passen."]],null],
"1♠ > 2♠ > 3♦ > 3♠":[f406,[["pas",f406,"Partner neemt je uitnodiging niet aan: passen."]],null],
"1♠ > 2♠ > 3♥ > 3♠":[f406,[["pas",f406,"Partner neemt je uitnodiging niet aan: passen."]],null],
"1SA > 2♣ > 3♦":[f891,[["3SA",f453,"Geen 3 krt. ♠: 3SA."],["4♠",f893,"3+ krt. ♠ mee: de manche in ♠."]],null],
"1SA > 2♣ > 3♠":[f891,[["3SA",f453,"Geen 3 krt. ♠: 3SA."],["4♠",f893,"3+ krt. ♠ mee: de manche in ♠."]],null],
"1SA > 2♣ > 2♥ > 2♠ > 2SA":[f406,[["pas",f406,"Partner heeft een minimum en geen fit in ♠: 2SA is hoog genoeg."]],null],
"1SA > 2♠ > 3♣":[f406,[["pas",f406,"Zwak met ♣: je bent waar je wilt zijn."]],null],
"1SA > 2SA > 3♦":[f406,[["pas",f406,"Zwak met ♦: je bent waar je wilt zijn."]],null],
"1SA > 3♣ > 3SA":[f406,[["pas",f406,"Partner heeft geen 4 of 5 krt. hoog: 3SA is de manche."]],null],
"1SA > 3♣ > 3♦ > 3♥":[f406,[["4♠",f593,"Partner toont met 3♥ juist 4 krt. ♠, en die heb jij ook: 4♠."],["3SA",f894,"Partner toont met 3♥ juist 4 krt. ♠, en die heb jij niet: 3SA."]],null],
"1SA > 3♣ > 3♦ > 3♥ > 4♠":[f406,[["pas",f406,"De fit is gevonden en de manche bereikt: passen."]],null],
"1SA > 3♣ > 3♦ > 3♥ > 3SA":[f406,[["pas",f406,"Geen fit in een hoge kleur, dus 3SA is de manche."]],null],
"1SA > 3♣ > 3♦ > 3♠":[f406,[["4♥",f568,"Partner toont met 3♠ juist 4 krt. ♥, en die heb jij ook: 4♥."],["3SA",f895,"Partner toont met 3♠ juist 4 krt. ♥, en die heb jij niet: 3SA."]],null],
"1SA > 3♣ > 3♦ > 3♠ > 4♥":[f406,[["pas",f406,"De fit is gevonden en de manche bereikt: passen."]],null],
"1SA > 3♣ > 3♦ > 3♠ > 3SA":[f406,[["pas",f406,"Geen fit in een hoge kleur, dus 3SA is de manche."]],null],
"1SA > 3♣ > 3♦ > 4♦":[f406,[["4♥",f568,"Partner heeft allebei de hoge kleuren en jij 4 krt. ♥: 4♥."],["4♠",f593,"Partner heeft allebei de hoge kleuren en jij 4 krt. ♠: 4♠."]],null],
"1SA > 3♣ > 3♦ > 4♦ > 4♥":[f406,[["pas",f406,"De fit is gevonden en de manche bereikt: passen."]],null],
"1SA > 3♣ > 3♦ > 4♦ > 4♠":[f406,[["pas",f406,"De fit is gevonden en de manche bereikt: passen."]],null],
"2SA > 3♣ > 3SA":[f406,[["pas",f406,"Partner heeft geen 4 of 5 krt. hoog: 3SA is de manche."]],null],
"2SA > 3♣ > 3♦ > 3♥":[f406,[["4♠",f593,"Partner toont met 3♥ juist 4 krt. ♠, en die heb jij ook: 4♠."],["3SA",f894,"Partner toont met 3♥ juist 4 krt. ♠, en die heb jij niet: 3SA."]],null],
"2SA > 3♣ > 3♦ > 3♥ > 4♠":[f406,[["pas",f406,"De fit is gevonden en de manche bereikt: passen."]],null],
"2SA > 3♣ > 3♦ > 3♥ > 3SA":[f406,[["pas",f406,"Geen fit in een hoge kleur, dus 3SA is de manche."]],null],
"2SA > 3♣ > 3♦ > 3♠":[f406,[["4♥",f568,"Partner toont met 3♠ juist 4 krt. ♥, en die heb jij ook: 4♥."],["3SA",f895,"Partner toont met 3♠ juist 4 krt. ♥, en die heb jij niet: 3SA."]],null],
"2SA > 3♣ > 3♦ > 3♠ > 4♥":[f406,[["pas",f406,"De fit is gevonden en de manche bereikt: passen."]],null],
"2SA > 3♣ > 3♦ > 3♠ > 3SA":[f406,[["pas",f406,"Geen fit in een hoge kleur, dus 3SA is de manche."]],null],
"2SA > 3♣ > 3♦ > 4♦":[f406,[["4♥",f568,"Partner heeft allebei de hoge kleuren en jij 4 krt. ♥: 4♥."],["4♠",f593,"Partner heeft allebei de hoge kleuren en jij 4 krt. ♠: 4♠."]],null],
"2SA > 3♣ > 3♦ > 4♦ > 4♥":[f406,[["pas",f406,"De fit is gevonden en de manche bereikt: passen."]],null],
"2SA > 3♣ > 3♦ > 4♦ > 4♠":[f406,[["pas",f406,"De fit is gevonden en de manche bereikt: passen."]],null],
"2SA > 3♥":[f143,[["4♠",f896,"4 krt. ♠ en 22 pt.: sprong."],["3♠",f897,"Gewoon de transfer aannemen."]],null],
"2SA > 3♠":[f406,[["4♣",f406,"Verplicht: met zijn volgende bod vertelt partner welke hand hij heeft."]],null],
"2♣ > 2♥":[f406,[["pas",f483,"Partner heeft voorkeur voor ♥ en jij bent zwak: passen."]],null],
"2♣ > 2♠":[f406,[["pas",f483,"Partner heeft voorkeur voor ♠ en jij bent zwak: passen."]],null],
"2♣ > 2♦ > 2♥":[f406,[["pas",f898,"Partner is zwak en jij hebt niet genoeg voor de manche: passen."]],null],
"2♣ > 2♦ > 2♠":[f406,[["pas",f898,"Partner is zwak en jij hebt niet genoeg voor de manche: passen."]],null],
"2♦ > 2♥ > 2♠":[f406,[["pas",f898,"Partner is zwak met 6 krt. ♠ en jij hebt niet genoeg voor de manche: passen."]],null],
"1♣ > 3SA":[f406,[["pas",f406,"Partners bod is een eindbod: passen."]],null],
"1♦ > 3SA":[f406,[["pas",f406,"Partners bod is een eindbod: passen."]],null],
"1♣ > 2♣ > 3♣":[f406,[["pas",f406,"Partners bod is een eindbod: passen."]],null],
"1♦ > 2♦ > 3♦":[f406,[["pas",f406,"Partners bod is een eindbod: passen."]],null],
"1♣ > 1♥ > 3SA":[f406,[["pas",f406,"Partners bod is een eindbod: passen."]],null],
"1♣ > 1♥ > 1SA > 2♥":[f406,[["pas",f406,"Partners bod is een eindbod: passen."]],null],
"1♣ > 1♥ > 1♠ > 2♥":[f406,[["pas",f406,"Partners bod is een eindbod: passen."]],null],
"1♣ > 1♠ > 3SA":[f406,[["pas",f406,"Partners bod is een eindbod: passen."]],null],
"1♣ > 1♠ > 1SA > 2♠":[f406,[["pas",f406,"Partners bod is een eindbod: passen."]],null],
"1♦ > 1♥ > 3SA":[f406,[["pas",f406,"Partners bod is een eindbod: passen."]],null],
"1♦ > 1♥ > 1SA > 2♥":[f406,[["pas",f406,"Partners bod is een eindbod: passen."]],null],
"1♦ > 1♥ > 1♠ > 2♥":[f406,[["pas",f406,"Partners bod is een eindbod: passen."]],null],
"1♦ > 1♠ > 3SA":[f406,[["pas",f406,"Partners bod is een eindbod: passen."]],null],
"1♦ > 1♠ > 1SA > 2♠":[f406,[["pas",f406,"Partners bod is een eindbod: passen."]],null],
"1♥ > 3SA":[f406,[["pas",f406,"Partners bod is een eindbod: passen."]],null],
"1♥ > 4♥":[f406,[["pas",f406,"Partners bod is een eindbod: passen."]],null],
"1♥ > 2♥ > 3♥":[f406,[["pas",f406,"Partners bod is een eindbod: passen."]],null],
"1♥ > 2♥ > 2SA > 4♥":[f406,[["pas",f406,"Partners bod is een eindbod: passen."]],null],
"1♥ > 2♥ > 2♠ > 4♥":[f406,[["pas",f406,"Partners bod is een eindbod: passen."]],null],
"1♥ > 2♥ > 3♣ > 4♥":[f406,[["pas",f406,"Partners bod is een eindbod: passen."]],null],
"1♥ > 2♥ > 3♦ > 4♥":[f406,[["pas",f406,"Partners bod is een eindbod: passen."]],null],
"1♠ > 3SA":[f406,[["pas",f406,"Partners bod is een eindbod: passen."]],null],
"1♠ > 4♠":[f406,[["pas",f406,"Partners bod is een eindbod: passen."]],null],
"1♠ > 2♠ > 3♠":[f406,[["pas",f406,"Partners bod is een eindbod: passen."]],null],
"1♠ > 2♠ > 2SA > 4♠":[f406,[["pas",f406,"Partners bod is een eindbod: passen."]],null],
"1♠ > 2♠ > 3♣ > 4♠":[f406,[["pas",f406,"Partners bod is een eindbod: passen."]],null],
"1♠ > 2♠ > 3♦ > 4♠":[f406,[["pas",f406,"Partners bod is een eindbod: passen."]],null],
"1♠ > 2♠ > 3♥ > 4♠":[f406,[["pas",f406,"Partners bod is een eindbod: passen."]],null],
"1♠ > 2♥ > 3SA":[f406,[["pas",f406,"Partners bod is een eindbod: passen."]],null],
"1SA > 3SA":[f406,[["pas",f406,"Partners bod is een eindbod: passen."]],null],
"1SA > 2♠ > 2SA > 3♣":[f406,[["pas",f406,"Partners bod is een eindbod: passen."]],null],
"1SA > 2♠ > 2SA > 3SA":[f406,[["pas",f406,"Partners bod is een eindbod: passen."]],null],
"1SA > 2SA > 3♣ > 3♦":[f406,[["pas",f406,"Partners bod is een eindbod: passen."]],null],
"1SA > 2SA > 3♣ > 3SA":[f406,[["pas",f406,"Partners bod is een eindbod: passen."]],null],
"1SA > 2♦ > 2♥ > 4♥":[f406,[["pas",f406,"Partners bod is een eindbod: passen."]],null],
"1SA > 2♥ > 2♠ > 4♠":[f406,[["pas",f406,"Partners bod is een eindbod: passen."]],null],
"2SA > 3SA":[f406,[["pas",f406,"Partners bod is een eindbod: passen."]],null],
"2SA > 3♠ > 4♣ > 4♦":[f406,[["pas",f406,"Partners bod is een eindbod: passen."]],null],
"2SA > 3♣ > 3♦ > 3SA":[f406,[["pas",f406,"Partners bod is een eindbod: passen."]],null],
"2♣ > 3♣":[f406,[["pas",f406,"Partners bod is een eindbod: passen."]],null],
"2♣ > 3♦":[f406,[["pas",f406,"Partners bod is een eindbod: passen."]],null],
"2♣ > 2♦ > 4♥":[f406,[["pas",f406,"Partners bod is een eindbod: passen."]],null],
"2♣ > 2♦ > 4♠":[f406,[["pas",f406,"Partners bod is een eindbod: passen."]],null],
"2♣ > 2♥ > 4♥":[f406,[["pas",f406,"Partners bod is een eindbod: passen."]],null],
"2♣ > 2♥ > 4♠":[f406,[["pas",f406,"Partners bod is een eindbod: passen."]],null],
"2♣ > 2♠ > 4♥":[f406,[["pas",f406,"Partners bod is een eindbod: passen."]],null],
"2♣ > 2♠ > 4♠":[f406,[["pas",f406,"Partners bod is een eindbod: passen."]],null],
"2♥ > 2♠":[f406,[["pas",f406,"Partners bod is een eindbod: passen."]],null],
"2♥ > 3♣":[f406,[["pas",f406,"Partners bod is een eindbod: passen."]],null],
"2♥ > 3♦":[f406,[["pas",f406,"Partners bod is een eindbod: passen."]],null],
"2♥ > 4♥":[f406,[["pas",f406,"Partners bod is een eindbod: passen."]],null],
"2♠ > 3♣":[f406,[["pas",f406,"Partners bod is een eindbod: passen."]],null],
"2♠ > 3♦":[f406,[["pas",f406,"Partners bod is een eindbod: passen."]],null],
"2♠ > 3♥":[f406,[["pas",f406,"Partners bod is een eindbod: passen."]],null],
"2♠ > 4♠":[f406,[["pas",f406,"Partners bod is een eindbod: passen."]],null],
"1♣ > 1♦ > 3SA":[f406,[["pas",f406,"Partners bod is een eindbod: passen."]],null],
"1♦ > 2♣ > 3SA":[f406,[["pas",f406,"Partners bod is een eindbod: passen."]],null],
"1SA > 2♣ > 2♦ > 2SA > 3SA":[f406,[["pas",f406,"Partners bod is een eindbod: passen."]],null],
"1SA > 2♣ > 2♥ > 2SA > 3SA":[f406,[["pas",f406,"Partners bod is een eindbod: passen."]],null],
"1SA > 2♣ > 2♠ > 2SA > 3SA":[f406,[["pas",f406,"Partners bod is een eindbod: passen."]],null],
"1SA > 2♣ > 2♥ > 2♠ > 3SA":[f406,[["pas",f406,"Partners bod is een eindbod: passen."]],null],
"1SA > 2♣ > 2♥ > 2♠ > 4♠":[f406,[["pas",f406,"Partners bod is een eindbod: passen."]],null],
"1SA > 6SA":[f406,[["pas",f406,"Partners bod is een eindbod: passen."]],null],
"1SA > 4SA > 6SA":[f406,[["pas",f406,"Partners bod is een eindbod: passen."]],null],
"1♥ > 1♠ > 4♠":[f406,[["pas",f406,"Partners bod is een eindbod: passen."]],null],
"1♣ > 1♥ > 2♥ > 4♥":[f406,[["pas",f406,"Partners bod is een eindbod: passen."]],null],
"1♣ > 1♥ > 2♥ > 3♥ > 4♥":[f406,[["pas",f406,"Partners bod is een eindbod: passen."]],null],
"1♣ > 1♠ > 2♠ > 4♠":[f406,[["pas",f406,"Partners bod is een eindbod: passen."]],null],
"1♣ > 1♠ > 2♠ > 3♠ > 4♠":[f406,[["pas",f406,"Partners bod is een eindbod: passen."]],null],
"1♦ > 1♥ > 2♥ > 4♥":[f406,[["pas",f406,"Partners bod is een eindbod: passen."]],null],
"1♦ > 1♥ > 2♥ > 3♥ > 4♥":[f406,[["pas",f406,"Partners bod is een eindbod: passen."]],null],
"1♦ > 1♠ > 2♠ > 4♠":[f406,[["pas",f406,"Partners bod is een eindbod: passen."]],null],
"1♦ > 1♠ > 2♠ > 3♠ > 4♠":[f406,[["pas",f406,"Partners bod is een eindbod: passen."]],null],
"1♥ > 2♥ > 4♥":[f406,[["pas",f406,"Partners bod is een eindbod: passen."]],null],
"1♠ > 2♠ > 4♠":[f406,[["pas",f406,"Partners bod is een eindbod: passen."]],null],
"2♦ > 2♠ > 4♥":[f406,[["pas",f406,"Partners bod is een eindbod: passen."]],null],
"1♣ > 2SA > 3SA":[f406,[["pas",f406,"Partners bod is een eindbod: passen."]],null],
"1♣ > 1SA > 2SA > 3SA":[f406,[["pas",f406,"Partners bod is een eindbod: passen."]],null],
"1♦ > 2SA > 3SA":[f406,[["pas",f406,"Partners bod is een eindbod: passen."]],null],
"1♦ > 1SA > 2SA > 3SA":[f406,[["pas",f406,"Partners bod is een eindbod: passen."]],null],
"1♥ > 1SA > 2SA > 3SA":[f406,[["pas",f406,"Partners bod is een eindbod: passen."]],null],
"1♠ > 1SA > 2SA > 3SA":[f406,[["pas",f406,"Partners bod is een eindbod: passen."]],null],
"1♣ > 1♥ > 2♣ > 2♥":[f406,[["pas",f406,"Partners bod is een eindbod: passen."]],null],
"1♣ > 1♥ > 2♣ > 3SA":[f406,[["pas",f406,"Partners bod is een eindbod: passen."]],null],
"1♣ > 1♥ > 2♣ > 2SA > 3SA":[f406,[["pas",f406,"Partners bod is een eindbod: passen."]],null],
"1♣ > 2♥ > 4♥":[f406,[["pas",f406,"Partners bod is een eindbod: passen."]],null],
"1♣ > 2♥ > 3♥ > 4♥":[f406,[["pas",f406,"Partners bod is een eindbod: passen."]],null],
"1♣ > 1♠ > 2♣ > 2♠":[f406,[["pas",f406,"Partners bod is een eindbod: passen."]],null],
"1♣ > 1♠ > 2♣ > 3SA":[f406,[["pas",f406,"Partners bod is een eindbod: passen."]],null],
"1♣ > 1♠ > 2♣ > 2SA > 3SA":[f406,[["pas",f406,"Partners bod is een eindbod: passen."]],null],
"1♣ > 2♠ > 4♠":[f406,[["pas",f406,"Partners bod is een eindbod: passen."]],null],
"1♣ > 2♠ > 3♠ > 4♠":[f406,[["pas",f406,"Partners bod is een eindbod: passen."]],null],
"1♣ > 1♥ > 1♠ > 4♠":[f406,[["pas",f406,"Partners bod is een eindbod: passen."]],null],
"1♣ > 1♥ > 1♠ > 1SA > 2SA > 3SA":[f406,[["pas",f406,"Partners bod is een eindbod: passen."]],null],
"1♦ > 1♥ > 2♦ > 2♥":[f406,[["pas",f406,"Partners bod is een eindbod: passen."]],null],
"1♦ > 1♥ > 2♦ > 3SA":[f406,[["pas",f406,"Partners bod is een eindbod: passen."]],null],
"1♦ > 1♥ > 2♦ > 2SA > 3SA":[f406,[["pas",f406,"Partners bod is een eindbod: passen."]],null],
"1♦ > 2♥ > 4♥":[f406,[["pas",f406,"Partners bod is een eindbod: passen."]],null],
"1♦ > 2♥ > 3♥ > 4♥":[f406,[["pas",f406,"Partners bod is een eindbod: passen."]],null],
"1♦ > 1♠ > 2♦ > 2♠":[f406,[["pas",f406,"Partners bod is een eindbod: passen."]],null],
"1♦ > 1♠ > 2♦ > 3SA":[f406,[["pas",f406,"Partners bod is een eindbod: passen."]],null],
"1♦ > 1♠ > 2♦ > 2SA > 3SA":[f406,[["pas",f406,"Partners bod is een eindbod: passen."]],null],
"1♦ > 2♠ > 4♠":[f406,[["pas",f406,"Partners bod is een eindbod: passen."]],null],
"1♦ > 2♠ > 3♠ > 4♠":[f406,[["pas",f406,"Partners bod is een eindbod: passen."]],null],
"1♦ > 1♥ > 1♠ > 4♠":[f406,[["pas",f406,"Partners bod is een eindbod: passen."]],null],
"1♦ > 1♥ > 1♠ > 1SA > 2SA > 3SA":[f406,[["pas",f406,"Partners bod is een eindbod: passen."]],null],
"1♣ > 1♥ > 3♥ > 4♥":[f406,[["pas",f406,"Partners bod is een eindbod: passen."]],null],
"1♣ > 1♥ > 2SA > 5SA > 6SA":[f406,[["pas",f406,"Partners bod is een eindbod: passen."]],null],
"1♣ > 1♠ > 3♠ > 4♠":[f406,[["pas",f406,"Partners bod is een eindbod: passen."]],null],
"1♣ > 1♠ > 2SA > 5SA > 6SA":[f406,[["pas",f406,"Partners bod is een eindbod: passen."]],null],
"1♦ > 1♥ > 3♥ > 4♥":[f406,[["pas",f406,"Partners bod is een eindbod: passen."]],null],
"1♦ > 1♥ > 2SA > 5SA > 6SA":[f406,[["pas",f406,"Partners bod is een eindbod: passen."]],null],
"1♦ > 1♠ > 3♠ > 4♠":[f406,[["pas",f406,"Partners bod is een eindbod: passen."]],null],
"1♦ > 1♠ > 2SA > 5SA > 6SA":[f406,[["pas",f406,"Partners bod is een eindbod: passen."]],null],
"1♥ > 1♠ > 3♠ > 4♠":[f406,[["pas",f406,"Partners bod is een eindbod: passen."]],null],
"1SA > 2♣ > 2♥ > 4♥":[f406,[["pas",f406,"Partners bod is een eindbod: passen."]],null],
"1SA > 2♣ > 2♠ > 4♠":[f406,[["pas",f406,"Partners bod is een eindbod: passen."]],null],
"1SA > 2♣ > 3♣ > 3♥":[f406,[["pas",f406,"Partners bod is een eindbod: passen."]],null],
"1SA > 2♣ > 3♣ > 3SA":[f406,[["pas",f406,"Partners bod is een eindbod: passen."]],null],
"1SA > 2♣ > 3♣ > 4♥":[f406,[["pas",f406,"Partners bod is een eindbod: passen."]],null],
"1SA > 2♣ > 3♦ > 3♠":[f406,[["pas",f406,"Partners bod is een eindbod: passen."]],null],
"1SA > 2♣ > 3♦ > 3SA":[f406,[["pas",f406,"Partners bod is een eindbod: passen."]],null],
"1SA > 2♣ > 3♦ > 4♠":[f406,[["pas",f406,"Partners bod is een eindbod: passen."]],null],
"1SA > 2♣ > 3♥ > 3SA":[f406,[["pas",f406,"Partners bod is een eindbod: passen."]],null],
"1SA > 2♣ > 3♥ > 4♥":[f406,[["pas",f406,"Partners bod is een eindbod: passen."]],null],
"1SA > 2♣ > 3♠ > 3SA":[f406,[["pas",f406,"Partners bod is een eindbod: passen."]],null],
"1SA > 2♣ > 3♠ > 4♠":[f406,[["pas",f406,"Partners bod is een eindbod: passen."]],null],
"2SA > 3♠ > 4♣ > 4♥ > 5♣":[f406,[["pas",f406,"Partners bod is een eindbod: passen."]],null],
"2SA > 3♠ > 4♣ > 4♥ > 6♣":[f406,[["pas",f406,"Partners bod is een eindbod: passen."]],null],
"(1♣)":[f272,[["dbl",f899,"11-15 pt. en minstens 3 kaarten in elke andere kleur: informatiedoublet."],["dbl",f900,"16+ pt. met een eigen kleur: te sterk voor een volgbod, dus eerst doublet."],["1SA",f901,"Raptor: een 4 krt. in een ongeboden hoge kleur met een langere lage kleur."],["2♣",f902,"4+/4+ in ♥ en ♠ met 6-10 pt.: hun kleur bieden."],["2SA",f903,"5/5 in ♥ en ♠ met 8-11 pt."],["1♦",f904,"5+ krt. ♦ en 11-15 pt.: een gewoon volgbod op 1-niveau."],["1♥",f905,"5+ krt. ♥ en 11-15 pt.: een gewoon volgbod op 1-niveau."],["1♠",f906,"5+ krt. ♠ en 11-15 pt.: een gewoon volgbod op 1-niveau."],["dbl",f907,"16+ pt. en evenwichtig: eerst doublet, daarna SA. 1SA is hier Raptor."]],null],
"(1♦)":[f272,[["dbl",f908,"11-15 pt. en minstens 3 kaarten in elke andere kleur: informatiedoublet."],["dbl",f909,"16+ pt. met een eigen kleur: te sterk voor een volgbod, dus eerst doublet."],["1SA",f910,"Raptor: een 4 krt. in een ongeboden hoge kleur met een langere lage kleur."],["2♦",f902,"4+/4+ in ♥ en ♠ met 6-10 pt.: hun kleur bieden."],["2SA",f903,"5/5 in ♥ en ♠ met 8-11 pt."],["2♣",f911,"5+ krt. ♣ en 8-15 pt.: een volgbod op 2-niveau."],["1♥",f912,"5+ krt. ♥ en 11-15 pt.: een gewoon volgbod op 1-niveau."],["1♠",f913,"5+ krt. ♠ en 11-15 pt.: een gewoon volgbod op 1-niveau."],["dbl",f907,"16+ pt. en evenwichtig: eerst doublet, daarna SA. 1SA is hier Raptor."]],null],
"(1♥)":[f272,[["dbl",f914,"11-15 pt. en minstens 3 kaarten in elke andere kleur: informatiedoublet."],["dbl",f915,"16+ pt. met een eigen kleur: te sterk voor een volgbod, dus eerst doublet."],["1SA",f916,"Raptor: een 4 krt. in een ongeboden hoge kleur met een langere lage kleur."],["2♥",f917,"5+ krt. ♠ en 5+ krt. in een lage kleur met 6-10 pt.: hun kleur bieden."],["2SA",f918,"5/5 in ♣ en ♦ met 8-11 pt."],["2♣",f919,"5+ krt. ♣ en 8-15 pt.: een volgbod op 2-niveau."],["2♦",f920,"5+ krt. ♦ en 8-15 pt.: een volgbod op 2-niveau."],["1♠",f921,"5+ krt. ♠ en 11-15 pt.: een gewoon volgbod op 1-niveau."],["dbl",f907,"16+ pt. en evenwichtig: eerst doublet, daarna SA. 1SA is hier Raptor."]],null],
"(1♠)":[f272,[["dbl",f922,"11-15 pt. en minstens 3 kaarten in elke andere kleur: informatiedoublet."],["dbl",f923,"16+ pt. met een eigen kleur: te sterk voor een volgbod, dus eerst doublet."],["1SA",f924,"Raptor: een 4 krt. in een ongeboden hoge kleur met een langere lage kleur."],["2♠",f925,"5+ krt. ♥ en 5+ krt. in een lage kleur met 8-11 pt.: hun kleur bieden."],["2SA",f918,"5/5 in ♣ en ♦ met 8-11 pt."],["2♣",f926,"5+ krt. ♣ en 8-15 pt.: een volgbod op 2-niveau."],["2♦",f927,"5+ krt. ♦ en 8-15 pt.: een volgbod op 2-niveau."],["2♥",f928,"5+ krt. ♥ en 8-15 pt.: een volgbod op 2-niveau."],["dbl",f907,"16+ pt. en evenwichtig: eerst doublet, daarna SA. 1SA is hier Raptor."]],null],
"(1SA sterk)":[f272,[["2♣",f929,"4+/4+ in ♥ en ♠."],["2♦",f930,"6+ krt. in één hoge kleur."],["2♥",f931,"Muiderberg: precies 5 krt. ♥ met minstens 4 krt. ♣ of ♦."],["2♠",f932,"Muiderberg: precies 5 krt. ♠ met minstens 4 krt. ♣ of ♦."],["2SA",f933,"5/5 in ♣ en ♦."],["dbl",f934,"16-18 pt. met een SA-verdeling."],["pas",f935,"11-15 pt. met een SA-verdeling: passen."]],null],
"(2♦ zwak)":[f272,[["dbl",f936,"13-15 pt., kort in hun kleur en steun voor de rest."],["2SA",f937,"16-18 pt. en evenwichtig."],["3♣",f938,"Goede 6+ krt. ♣ en 12-15 pt."],["4♦",f940,"Wereldconventie: sterke 5-5 in ♥ en ♠."],["2♥",f943,"Goede 5 krt. ♥ en 10-15 pt."],["2♥",f944,"Goede 6 krt. ♥ en 10-11 pt. Vanaf 12 pt. spring je naar 3♥."],["3♥",f945,"Goede 6 krt. ♥ en 12-15 pt.: een sprong naar 3♥."],["2♠",f947,"Goede 5 krt. ♠ en 10-15 pt."],["2♠",f948,"Goede 6 krt. ♠ en 10-11 pt. Vanaf 12 pt. spring je naar 3♠."],["3♠",f949,"Goede 6 krt. ♠ en 12-15 pt.: een sprong naar 3♠."]],null],
"(2♥)":[f272,[["dbl",f950,"13-15 pt., kort in hun kleur en steun voor de rest."],["2SA",f937,"16-18 pt. en evenwichtig."],["3♣",f951,"Goede 6+ krt. ♣ en 12-15 pt."],["3♦",f952,"Goede 6+ krt. ♦ en 12-15 pt."],["4♣",f953,"Wereldconventie: sterke 5-5 in ♣ en ♠."],["4♦",f954,"Wereldconventie: sterke 5-5 in ♦ en ♠."],["4♥",f955,"Wereldconventie: sterke 5-5 in ♣ en ♦."],["2♠",f957,"Goede 5 krt. ♠ en 10-15 pt."],["2♠",f958,"Goede 6 krt. ♠ en 10-11 pt. Vanaf 12 pt. spring je naar 3♠."],["3♠",f959,"Goede 6 krt. ♠ en 12-15 pt.: een sprong naar 3♠."]],null],
"(2♠)":[f272,[["dbl",f960,"13-15 pt., kort in hun kleur en steun voor de rest."],["2SA",f937,"16-18 pt. en evenwichtig."],["3♣",f961,"Goede 6+ krt. ♣ en 12-15 pt."],["3♦",f962,"Goede 6+ krt. ♦ en 12-15 pt."],["3♥",f963,"Goede 6+ krt. ♥ en 12-15 pt."],["4♣",f964,"Wereldconventie: sterke 5-5 in ♣ en ♥."],["4♦",f965,"Wereldconventie: sterke 5-5 in ♦ en ♥."],["4♠",f955,"Wereldconventie: sterke 5-5 in ♣ en ♦."]],null],
"(1♣) > dbl":[f966,[["1♦",f968,"0-7 pt. en ♦ is je langste kleur: je moet bieden, maar zonder sprong."],["1♥",f969,"0-7 pt. en ♥ is je langste kleur: je moet bieden, maar zonder sprong."],["1♠",f970,"0-7 pt. en ♠ is je langste kleur: je moet bieden, maar zonder sprong."]],null],
"(1♣) > dbl > 1♦":[f86,[["pas",f406,"Partner heeft hooguit 7 pt. en jij een gewoon doublet: passen."]],null],
"(1♣) > dbl > 1♥":[f86,[["pas",f406,"Partner heeft hooguit 7 pt. en jij een gewoon doublet: passen."]],null],
"(1♣) > dbl > 1♠":[f86,[["pas",f406,"Partner heeft hooguit 7 pt. en jij een gewoon doublet: passen."]],null],
"(1♦) > dbl":[f971,[["2♣",f973,"0-7 pt. en ♣ is je langste kleur: je moet bieden, maar zonder sprong."],["1♥",f974,"0-7 pt. en ♥ is je langste kleur: je moet bieden, maar zonder sprong."],["1♠",f975,"0-7 pt. en ♠ is je langste kleur: je moet bieden, maar zonder sprong."]],null],
"(1♦) > dbl > 2♣":[f86,[["pas",f406,"Partner heeft hooguit 7 pt. en jij een gewoon doublet: passen."]],null],
"(1♦) > dbl > 1♥":[f86,[["pas",f406,"Partner heeft hooguit 7 pt. en jij een gewoon doublet: passen."]],null],
"(1♦) > dbl > 1♠":[f86,[["pas",f406,"Partner heeft hooguit 7 pt. en jij een gewoon doublet: passen."]],null],
"(1♥) > dbl":[f976,[["2♣",f978,"0-7 pt. en ♣ is je langste kleur: je moet bieden, maar zonder sprong."],["2♦",f979,"0-7 pt. en ♦ is je langste kleur: je moet bieden, maar zonder sprong."],["1♠",f980,"0-7 pt. en ♠ is je langste kleur: je moet bieden, maar zonder sprong."]],null],
"(1♥) > dbl > 2♣":[f86,[["pas",f406,"Partner heeft hooguit 7 pt. en jij een gewoon doublet: passen."]],null],
"(1♥) > dbl > 2♦":[f86,[["pas",f406,"Partner heeft hooguit 7 pt. en jij een gewoon doublet: passen."]],null],
"(1♥) > dbl > 1♠":[f86,[["pas",f406,"Partner heeft hooguit 7 pt. en jij een gewoon doublet: passen."]],null],
"(1♠) > dbl":[f981,[["2♣",f983,"0-7 pt. en ♣ is je langste kleur: je moet bieden, maar zonder sprong."],["2♦",f984,"0-7 pt. en ♦ is je langste kleur: je moet bieden, maar zonder sprong."],["2♥",f985,"0-7 pt. en ♥ is je langste kleur: je moet bieden, maar zonder sprong."]],null],
"(1♠) > dbl > 2♣":[f86,[["pas",f406,"Partner heeft hooguit 7 pt. en jij een gewoon doublet: passen."]],null],
"(1♠) > dbl > 2♦":[f86,[["pas",f406,"Partner heeft hooguit 7 pt. en jij een gewoon doublet: passen."]],null],
"(1♠) > dbl > 2♥":[f86,[["pas",f406,"Partner heeft hooguit 7 pt. en jij een gewoon doublet: passen."]],null],
"(1♣) > 1♦":[f986,[["pas",f987,"0-7 pt.: alle antwoorden op een volgbod beginnen bij 8 pt., dus passen."]],null],
"(1♣) > 1♥":[f986,[["pas",f988,"0-7 pt.: alle antwoorden op een volgbod beginnen bij 8 pt., dus passen."]],null],
"(1♣) > 1♠":[f986,[["pas",f989,"0-7 pt.: alle antwoorden op een volgbod beginnen bij 8 pt., dus passen."]],null],
"(1♦) > 1♥":[f986,[["pas",f988,"0-7 pt.: alle antwoorden op een volgbod beginnen bij 8 pt., dus passen."]],null],
"(1♦) > 1♠":[f986,[["pas",f989,"0-7 pt.: alle antwoorden op een volgbod beginnen bij 8 pt., dus passen."]],null],
"(1♥) > 1♠":[f986,[["pas",f989,"0-7 pt.: alle antwoorden op een volgbod beginnen bij 8 pt., dus passen."]],null],
"(1♣) > 1SA > 2♦":[f406,[["pas",f406,"Partner kiest je bekende kleur om te spelen: passen."]],null],
"(1♣) > 1SA > 2♥":[f406,[["pas",f141,"♥ is je hoge kleur: passen."],["2♠",f48,"♥ is niet je kleur, ♠ wel: verbeteren naar 2♠."]],null],
"(1♣) > 1SA > 2♥ > 2♠":[f406,[["pas",f406,"Partner heeft nu zijn hoge kleur laten zien: passen."]],null],
"(1♣) > 1SA":[f986,[["2♦",f990,"Partner heeft 5+ krt. ♦ en jij steun: de bekende kleur bieden is om te spelen."],["2♥",f991,"Je speelt liever in partners hoge kleur, en die ken je nog niet. 2♥: partner past met ♥ of verbetert naar 2♠."]],null],
"(1♦) > 1SA > 2♣":[f406,[["pas",f406,"Partner kiest je bekende kleur om te spelen: passen."]],null],
"(1♦) > 1SA > 2♥":[f406,[["pas",f141,"♥ is je hoge kleur: passen."],["2♠",f48,"♥ is niet je kleur, ♠ wel: verbeteren naar 2♠."]],null],
"(1♦) > 1SA > 2♥ > 2♠":[f406,[["pas",f406,"Partner heeft nu zijn hoge kleur laten zien: passen."]],null],
"(1♦) > 1SA":[f986,[["2♣",f992,"Partner heeft 5+ krt. ♣ en jij steun: de bekende kleur bieden is om te spelen."],["2♥",f993,"Je speelt liever in partners hoge kleur, en die ken je nog niet. 2♥: partner past met ♥ of verbetert naar 2♠."]],null],
"(1♥) > 1SA > 2♠":[f406,[["pas",f406,"Partner kiest je bekende kleur om te spelen: passen."]],null],
"(1♥) > 1SA > 2♣":[f406,[["pas",f994,"♣ is je lage kleur: passen."],["2♦",f995,"♣ is niet je kleur, ♦ wel: verbeteren naar 2♦."]],null],
"(1♥) > 1SA > 2♣ > 2♦":[f406,[["pas",f406,"Partner heeft nu zijn lage kleur laten zien: passen."]],null],
"(1♥) > 1SA":[f986,[["2♠",f996,"Partner heeft 4 krt. ♠ en jij ook: de bekende kleur bieden is om te spelen."],["2♣",f997,"Geen steun in ♠, wel in allebei de lage kleuren. 2♣: partner past met ♣ of verbetert naar 2♦."]],null],
"(1♠) > 1SA > 2♥":[f406,[["pas",f406,"Partner kiest je bekende kleur om te spelen: passen."]],null],
"(1♠) > 1SA > 2♣":[f406,[["pas",f994,"♣ is je lage kleur: passen."],["2♦",f995,"♣ is niet je kleur, ♦ wel: verbeteren naar 2♦."]],null],
"(1♠) > 1SA > 2♣ > 2♦":[f406,[["pas",f406,"Partner heeft nu zijn lage kleur laten zien: passen."]],null],
"(1♠) > 1SA":[f986,[["2♥",f998,"Partner heeft 4 krt. ♥ en jij ook: de bekende kleur bieden is om te spelen."],["2♣",f999,"Geen steun in ♥, wel in allebei de lage kleuren. 2♣: partner past met ♣ of verbetert naar 2♦."]],null],
"(1SA sterk) > 2♣":[f986,[["2♥",f1000,"0-11 pt. en meer ♥ dan ♠: je voorkeur geven."],["2♠",f1001,"0-11 pt. en meer ♠ dan ♥: je voorkeur geven."],["2♦",f1002,"Even lang in ♥ en ♠: met 2♦ vraag je partner naar zijn langste."],["3♥",f1003,"8-11 pt. met steun in ♥: uitnodigen."],["3♠",f1004,"8-11 pt. met steun in ♠: uitnodigen."]],null],
"(1SA sterk) > 2♣ > 2♦":[f406,[["2♥",f1005,"Partner vraagt naar je langste hoge kleur: ♥."],["2♠",f665,"Partner vraagt naar je langste hoge kleur: ♠."]],null],
"(1SA sterk) > 2♣ > 2♥":[f406,[["pas",f406,"Partner kiest ♥ en nodigt niet uit: passen."]],null],
"(1SA sterk) > 2♣ > 2♦ > 2♥":[f406,[["pas",f406,"De langste hoge kleur is gevonden en jij bent zwak: passen."]],null],
"(1SA sterk) > 2♣ > 2♠":[f406,[["pas",f406,"Partner kiest ♠ en nodigt niet uit: passen."]],null],
"(1SA sterk) > 2♣ > 2♦ > 2♠":[f406,[["pas",f406,"De langste hoge kleur is gevonden en jij bent zwak: passen."]],null],
"(1SA sterk) > 2♦":[f986,[["2♥",f1006,f1007],["2♠",f1008,"Steun in ♥ en 8-11 pt.: heeft partner ♥, dan is er kans op de manche. Met ♠ past hij."],["2SA",f1009,"12+ pt.: vragen naar kleur en kracht."]],null],
"(1SA sterk) > 2♦ > 2♥":[f406,[["pas",f1010,"♥ is je kleur: passen."],["2♠",f1011,"♠ is je kleur: verbeteren naar 2♠."]],null],
"(1SA sterk) > 2♦ > 2♥ > 2♠":[f406,[["pas",f406,"Partner heeft ♠ en jij vroeg niet verder: passen."]],null],
"(1SA sterk) > 2♦ > 2♠":[f406,[["pas",f1011,"♠ is je kleur: passen."]],null],
"(1SA sterk) > 2♥":[f986,[["pas",f1012,f1013],["3♥",f1014,"4+ krt. ♥ en 6-9 pt.: verhogen."],["2SA",f1015,"10+ pt.: vragen naar de lage kleur."],["3♣",f1016,"Kort in ♥ en wel steun in de lage kleuren. 3♣: partner past met ♣ of verbetert naar 3♦."]],null],
"(1SA sterk) > 2♥ > 3♣":[f406,[["pas",f1017,"♣ is je lage kleur: passen."],["3♦",f1018,"♦ is je lage kleur: verbeteren naar 3♦."]],null],
"(1SA sterk) > 2♥ > 3♣ > 3♦":[f406,[["pas",f406,"Partner heeft nu zijn lage kleur laten zien: passen."]],null],
"(1SA sterk) > 2♠":[f986,[["pas",f1019,f1020],["3♠",f1021,"4+ krt. ♠ en 6-9 pt.: verhogen."],["2SA",f1022,"10+ pt.: vragen naar de lage kleur."],["3♣",f1023,"Kort in ♠ en wel steun in de lage kleuren. 3♣: partner past met ♣ of verbetert naar 3♦."]],null],
"(1SA sterk) > 2♠ > 3♣":[f406,[["pas",f1017,"♣ is je lage kleur: passen."],["3♦",f1018,"♦ is je lage kleur: verbeteren naar 3♦."]],null],
"(1SA sterk) > 2♠ > 3♣ > 3♦":[f406,[["pas",f406,"Partner heeft nu zijn lage kleur laten zien: passen."]],null],
"(1SA sterk) > 2SA":[f1024,[["3♣",f1025,"Meer ♣ dan ♦: voorkeur voor ♣."],["3♦",f1026,"Meer ♦ dan ♣: voorkeur voor ♦."]],null],
"(1SA sterk) > 2SA > 3♣":[f406,[["pas",f406,"Partner kiest ♣: passen."]],null],
"(1SA sterk) > 2SA > 3♦":[f406,[["pas",f406,"Partner kiest ♦: passen."]],null],
"(2♦ zwak) > dbl":[f1027,[["2♥",f1029,"0-7 pt. en ♥ kan nog op 2-niveau."],["2♠",f1030,"0-7 pt. en ♠ kan nog op 2-niveau."],["2SA",f1031,"0-7 pt. met een kleur die niet meer op 2-niveau kan: via 2SA (Lebensohl)."],["3♣",f1032,"8-11 pt. met 4+ krt. ♣: direct op 3-niveau."],["3♥",f1033,"8-11 pt. met 4+ krt. ♥: direct op 3-niveau."],["3♠",f1034,"8-11 pt. met 4+ krt. ♠: direct op 3-niveau."],["3SA",f1035,"12+ pt. mét dekking in hun kleur: direct 3SA."],["2SA",f1036,"12+ pt. zónder dekking in hun kleur: eerst 2SA, daarna 3SA."]],null],
"(2♦ zwak) > dbl > 2♥":[f86,[["pas",f406,"Partner heeft hooguit 7 pt. en jij een gewoon doublet: passen."]],null],
"(2♦ zwak) > dbl > 2♠":[f86,[["pas",f406,"Partner heeft hooguit 7 pt. en jij een gewoon doublet: passen."]],null],
"(2♦ zwak) > dbl > 3SA":[f406,[["pas",f406,"Partner kiest de manche: passen."]],null],
"(2♦ zwak) > dbl > 2SA":[f406,[["3♣",f406,"Verplicht: met zijn volgende bod vertelt partner welke hand hij heeft."]],null],
"(2♦ zwak) > dbl > 2SA > 3♣":[f1027,[["pas",f1038,"0-7 pt. en ♣ is je kleur: passen."],["3SA",f1036,"12+ pt. zónder dekking in ♦: via 2SA naar 3SA."]],null],
"(2♦ zwak) > dbl > 2SA > 3♣ > 3SA":[f406,[["pas",f406,"Partner kiest de manche: passen."]],null],
"(2♦ zwak) > 2♥":[f986,[["pas",f103,"0-7 pt.: passen."],["2SA",f1039,"11-13 pt., evenwichtig en dekking in ♦: 2SA is een uitnodiging."],["3SA",f1040,"14-15 pt., evenwichtig en dekking in ♦: 3SA."]],null],
"(2♦ zwak) > 2♥ > 3SA":[f406,[["pas",f406,"Partner kiest de manche: passen."]],null],
"(2♦ zwak) > 2♠":[f986,[["pas",f103,"0-7 pt.: passen."],["2SA",f1041,"11-13 pt., evenwichtig en dekking in ♦: 2SA is een uitnodiging."],["3SA",f1042,"14-15 pt., evenwichtig en dekking in ♦: 3SA."]],null],
"(2♦ zwak) > 2♠ > 3SA":[f406,[["pas",f406,"Partner kiest de manche: passen."]],null],
"(2♥) > dbl":[f1043,[["2♠",f1045,"0-7 pt. en ♠ kan nog op 2-niveau."],["2SA",f1046,"0-7 pt. met een kleur die niet meer op 2-niveau kan: via 2SA (Lebensohl)."],["3♣",f1047,"8-11 pt. met 4+ krt. ♣: direct op 3-niveau."],["3♦",f1048,"8-11 pt. met 4+ krt. ♦: direct op 3-niveau."],["3♠",f1049,"8-11 pt. met 4+ krt. ♠: direct op 3-niveau."],["3SA",f1050,"12+ pt. mét dekking in hun kleur: direct 3SA."],["2SA",f1051,"12+ pt. zónder dekking in hun kleur: eerst 2SA, daarna 3SA."]],null],
"(2♥) > dbl > 2♠":[f86,[["pas",f406,"Partner heeft hooguit 7 pt. en jij een gewoon doublet: passen."]],null],
"(2♥) > dbl > 3SA":[f406,[["pas",f406,"Partner kiest de manche: passen."]],null],
"(2♥) > dbl > 2SA":[f406,[["3♣",f406,"Verplicht: met zijn volgende bod vertelt partner welke hand hij heeft."]],null],
"(2♥) > dbl > 2SA > 3♣":[f1043,[["pas",f1053,"0-7 pt. en ♣ is je kleur: passen."],["3♦",f1054,"0-7 pt. en ♦ is je kleur: die bied je om te spelen."],["3SA",f1051,"12+ pt. zónder dekking in ♥: via 2SA naar 3SA."]],null],
"(2♥) > dbl > 2SA > 3♣ > 3♦":[f406,[["pas",f406,"Partner is zwak en kiest zijn kleur om te spelen: passen."]],null],
"(2♥) > dbl > 2SA > 3♣ > 3SA":[f406,[["pas",f406,"Partner kiest de manche: passen."]],null],
"(2♥) > 2♠":[f986,[["pas",f103,"0-7 pt.: passen."],["2SA",f1055,"11-13 pt., evenwichtig en dekking in ♥: 2SA is een uitnodiging."],["3SA",f1056,"14-15 pt., evenwichtig en dekking in ♥: 3SA."]],null],
"(2♥) > 2♠ > 3SA":[f406,[["pas",f406,"Partner kiest de manche: passen."]],null],
"(2♠) > dbl":[f1057,[["2SA",f1059,"0-7 pt. met een kleur die niet meer op 2-niveau kan: via 2SA (Lebensohl)."],["3♣",f1060,"8-11 pt. met 4+ krt. ♣: direct op 3-niveau."],["3♦",f1061,"8-11 pt. met 4+ krt. ♦: direct op 3-niveau."],["3♥",f1062,"8-11 pt. met 4+ krt. ♥: direct op 3-niveau."],["3SA",f1063,"12+ pt. mét dekking in hun kleur: direct 3SA."],["2SA",f1064,"12+ pt. zónder dekking in hun kleur: eerst 2SA, daarna 3SA."]],null],
"(2♠) > dbl > 3SA":[f406,[["pas",f406,"Partner kiest de manche: passen."]],null],
"(2♠) > dbl > 2SA":[f406,[["3♣",f406,"Verplicht: met zijn volgende bod vertelt partner welke hand hij heeft."]],null],
"(2♠) > dbl > 2SA > 3♣":[f1057,[["pas",f1066,"0-7 pt. en ♣ is je kleur: passen."],["3♦",f1067,"0-7 pt. en ♦ is je kleur: die bied je om te spelen."],["3♥",f1068,"0-7 pt. en ♥ is je kleur: die bied je om te spelen."],["3SA",f1064,"12+ pt. zónder dekking in ♠: via 2SA naar 3SA."]],null],
"(2♠) > dbl > 2SA > 3♣ > 3♦":[f406,[["pas",f406,"Partner is zwak en kiest zijn kleur om te spelen: passen."]],null],
"(2♠) > dbl > 2SA > 3♣ > 3♥":[f406,[["pas",f406,"Partner is zwak en kiest zijn kleur om te spelen: passen."]],null],
"(2♠) > dbl > 2SA > 3♣ > 3SA":[f406,[["pas",f406,"Partner kiest de manche: passen."]],null]};
const merk={"1♣": "k33", "1♦": "53I", "1♥": "wMb", "1♠": "cKw", "1SA": "aW9", "2♣": "KJg", "2♦": "-8O", "2♥": "tnT", "2♠": "u--", "2SA": "PDo", "3♣": "Hs1", "3♦": "bUh", "3♥": "mBd", "3♠": "oEi", "3SA": "beP", "4♣": "nCW", "4♦": "nkg", "4♥": "3yh", "4♠": "e-V", "5♣": "p6P", "5♦": "oCm", "1SA > 2♣": "yyw", "1SA > 2♦": "axr", "1SA > 2♥": "Z6c", "1SA > 2♠": "l8K", "1SA > 2SA": "TD8", "1SA > 3♣": "5QF", "1SA > 3♦": "UGc", "1SA > 3♥": "UfM", "1SA > pas": "0Xj", "1SA > 3SA": "2sQ", "1SA > 4SA": "VAX", "1SA > 6SA": "mN_", "1SA > 2♣ > 3♣": "0hx", "1SA > 2♣ > 3♥": "g7O", "1SA > 2♣ > 3♦": "-4z", "1SA > 2♣ > 3♠": "Xg3", "1SA > 2♣ > 2♥": "Ojr", "1SA > 2♣ > 2♠": "tDd", "1SA > 2♣ > 2♦": "VOl", "1SA > 2♣ > 2♦ > pas": "fHd", "1SA > 2♣ > 2♦ > 2♥": "7q5", "1SA > 2♣ > 2♦ > 2♠": "If7", "1SA > 2♣ > 2♦ > 2SA": "mLX", "1SA > 2♣ > 2♦ > 3♥": "Tmq", "1SA > 2♣ > 2♦ > 3♠": "Lvt", "1SA > 2♣ > 2♥ > pas": "rZB", "1SA > 2♣ > 2♥ > 2♠": "KTt", "1SA > 2♣ > 2♥ > 2SA": "vHQ", "1SA > 2♣ > 2♥ > 3♥": "qQx", "1SA > 2♣ > 2♥ > 4♥": "Ut0", "1SA > 2♣ > 2♠ > pas": "D0H", "1SA > 2♣ > 2♠ > 2SA": "A7o", "1SA > 2♣ > 2♠ > 3♠": "bX0", "1SA > 2♣ > 2♠ > 4♠": "hZ3", "1SA > 2♣ > 2♦ > 2SA > pas": "cPj", "1SA > 2♣ > 2♦ > 2SA > 3SA": "0U6", "1SA > 2♣ > 2♥ > 2SA > pas": "cPj", "1SA > 2♣ > 2♥ > 2SA > 3SA": "0U6", "1SA > 2♣ > 2♠ > 2SA > pas": "cPj", "1SA > 2♣ > 2♠ > 2SA > 3SA": "0U6", "1SA > 2♣ > 2♥ > 2♠ > 2SA": "hij", "1SA > 2♣ > 2♥ > 2♠ > 3SA": "L1L", "1SA > 2♣ > 2♥ > 2♠ > pas": "Ct0", "1SA > 2♣ > 2♥ > 2♠ > 4♠": "tpl", "1SA > 2♦ > 3♥": "R2e", "1SA > 2♦ > 2♥": "H9K", "1SA > 2♦ > 2♥ > pas": "7dH", "1SA > 2♦ > 2♥ > 2SA": "V70", "1SA > 2♦ > 2♥ > 3SA": "Kyt", "1SA > 2♦ > 2♥ > 3♥": "XVe", "1SA > 2♦ > 2♥ > 4♥": "sY3", "1SA > 2♥ > 3♠": "0p9", "1SA > 2♥ > 2♠": "H9K", "1SA > 2♥ > 2♠ > pas": "Vd5", "1SA > 2♥ > 2♠ > 2SA": "_nn", "1SA > 2♥ > 2♠ > 3SA": "j8y", "1SA > 2♥ > 2♠ > 3♠": "rR8", "1SA > 2♥ > 2♠ > 4♠": "2kO", "1SA > 2♠ > 2SA": "3FJ", "1SA > 2♠ > 3♣": "NeX", "1SA > 2SA > 3♣": "gP8", "1SA > 2SA > 3♦": "3Ng", "1SA > 3♣ > 3♥": "iK3", "1SA > 3♣ > 3♠": "laZ", "1SA > 3♣ > 3♦": "R_Z", "1SA > 3♣ > 3SA": "VOl", "1SA > 3♣ > 3♦ > 3♥": "618", "1SA > 3♣ > 3♦ > 3♠": "yht", "1SA > 3♣ > 3♦ > 4♦": "DJR", "1SA > 3♣ > 3♦ > 3SA": "QwG", "2SA > 3♣ > 3♥": "XXx", "2SA > 3♣ > 3♠": "kyC", "2SA > 3♣ > 3♦": "JJ0", "2SA > 3♣ > 3SA": "QTp", "2SA > 3♣ > 3♦ > 3♥": "1JQ", "2SA > 3♣ > 3♦ > 3♠": "uNa", "2SA > 3♣ > 3♦ > 4♦": "Q3P", "2SA > 3♣ > 3♦ > 3SA": "aP9", "2SA > pas": "J9a", "2SA > 3♣": "GBf", "2SA > 3♦": "4rU", "2SA > 3♥": "sOA", "2SA > 3♠": "GWj", "2SA > 3SA": "V1I", "2SA > 4♣": "GCj", "2SA > 4♦": "HZK", "2SA > 4♥": "mGz", "2SA > 5SA": "JvP", "2SA > 4SA": "qWQ", "2SA > 3♠ > 4♣ > pas": "sY4", "2SA > 3♠ > 4♣ > 4♦": "rqm", "2SA > 3♠ > 4♣ > 4♥": "Sfv", "2SA > 3♠ > 4♣ > 4SA": "AxH", "2SA > 3♦ > 4♥": "kgq", "2SA > 3♦ > 3♥": "fIl", "1♣ > 1♥": "Mto", "1♣ > 1♠": "tJG", "1♣ > 2♥": "QNw", "1♣ > 2♠": "o6v", "1♣ > 1♦": "aLj", "1♣ > 2♦": "WxF", "1♣ > 1SA": "r7O", "1♣ > 3SA": "pIH", "1♣ > 2SA": "eBa", "1♣ > pas": "CTT", "1♣ > 2♣": "S7D", "1♣ > 3♣": "MWJ", "1♦ > 1♥": "gaF", "1♦ > 1♠": "EVk", "1♦ > 2♥": "QNw", "1♦ > 2♠": "o6v", "1♦ > 2♣": "Of_", "1♦ > 1SA": "KhS", "1♦ > 2SA": "_hx", "1♦ > 3SA": "pIH", "1♦ > 3♣": "txY", "1♦ > pas": "MYn", "1♦ > 2♦": "rDN", "1♦ > 3♦": "x90", "1♣ > 2♣ > 2SA": "nsz", "1♣ > 2♣ > 2♦": "_WR", "1♣ > 2♣ > 2♥": "xRF", "1♣ > 2♣ > 2♠": "iIv", "1♣ > 2♣ > 3♦": "uPl", "1♣ > 2♣ > 3♥": "Ryw", "1♣ > 2♣ > 3♠": "mE-", "1♦ > 2♦ > 2SA": "nsz", "1♦ > 2♦ > 2♥": "LJD", "1♦ > 2♦ > 2♠": "Alq", "1♦ > 2♦ > 3♥": "Ryw", "1♦ > 2♦ > 3♠": "mE-", "1♥ > 2♣": "ksG", "1♥ > 2♦": "ksG", "1♥ > 2SA": "H2h", "1♥ > 3SA": "Jz-", "1♥ > 3♣": "p4o", "1♥ > 3♦": "AQz", "1♥ > 1♠": "KGW", "1♥ > 2♠": "KHk", "1♥ > 1SA": "h_a", "1♥ > 2♥": "a-0", "1♥ > 4♥": "dqL", "1♥ > 3♥": "kAN", "1♠ > 2♣": "dlX", "1♠ > 2♦": "dlX", "1♠ > 2SA": "H2h", "1♠ > 3SA": "Jz-", "1♠ > 3♣": "p4o", "1♠ > 3♦": "AQz", "1♠ > 1SA": "h_a", "1♠ > 3♥": "E8m", "1♠ > 2♥": "ZQD", "1♠ > 2♠": "dwe", "1♠ > 4♠": "5es", "1♠ > 3♠": "-0z", "1♥ > 2♥ > pas": "OjK", "1♥ > 2♥ > 3♥": "Z11", "1♥ > 2♥ > 2SA": "szj", "1♥ > 2♥ > 3♣": "Bv1", "1♥ > 2♥ > 3♦": "AGl", "1♥ > 2♥ > 2♠": "daC", "1♥ > 2♥ > 4♥": "ZIy", "1♥ > 2♥ > 2SA > 3♥": "W_F", "1♥ > 2♥ > 2SA > 4♥": "1qy", "1♥ > 2♥ > 3♣ > 4♥": "m3f", "1♥ > 2♥ > 3♣ > 3♥": "KNk", "1♥ > 2♥ > 3♦ > 4♥": "opb", "1♥ > 2♥ > 3♦ > 3♥": "yJW", "1♥ > 2♥ > 2♠ > 4♥": "0Xt", "1♥ > 2♥ > 2♠ > 3♥": "nCN", "1♠ > 2♠ > pas": "smp", "1♠ > 2♠ > 3♠": "Z11", "1♠ > 2♠ > 2SA": "szj", "1♠ > 2♠ > 3♣": "Bv1", "1♠ > 2♠ > 3♦": "AGl", "1♠ > 2♠ > 3♥": "ZDD", "1♠ > 2♠ > 4♠": "ZIy", "1♠ > 2♠ > 2SA > 3♠": "W_F", "1♠ > 2♠ > 2SA > 4♠": "1qy", "1♠ > 2♠ > 3♣ > 4♠": "m3f", "1♠ > 2♠ > 3♣ > 3♠": "KNk", "1♠ > 2♠ > 3♦ > 4♠": "opb", "1♠ > 2♠ > 3♦ > 3♠": "yJW", "1♠ > 2♠ > 3♥ > 4♠": "o5L", "1♠ > 2♠ > 3♥ > 3♠": "9mY", "1♣ > 1♥ > 1SA > 2♥": "j-N", "1♣ > 1♥ > 1SA > 2♣": "TPz", "1♣ > 1♥ > 1SA > 2♦": "xkY", "1♣ > 1♥ > 1SA > pas": "nGu", "1♣ > 1♥ > 1SA > 2♣ > 2♦ > 2♥": "kR3", "1♣ > 1♥ > 1SA > 2♣ > 2♦ > 2SA": "pkE", "1♣ > 1♥ > 1SA > 2♣ > 2♦ > 3♣": "Uhw", "1♣ > 1♥ > 1SA > 2♣ > 2♦ > 3♦": "Rqe", "1♣ > 1♥ > 1SA > 2♦ > 2♥": "keR", "1♣ > 1♥ > 1SA > 2♦ > 2SA": "OuR", "1♣ > 1♥ > 1SA > 2♦ > 2SA > 3♥": "tof", "1♣ > 1♥ > 1SA > 2♦ > 2SA > 3SA": "xyc", "1♣ > 1♥ > 1SA > 2♦ > 2SA > 3♣": "_lS", "1♣ > 1♥ > 1SA > 2♦ > 2SA > 3♦": "tKG", "1♣ > 1♥ > 2SA > 3♣ > 3♥": "bDi", "1♣ > 1♥ > 2SA > 3♣ > 3♦": "dU-", "1♣ > 1♠ > 1SA > 2♠": "jeI", "1♣ > 1♠ > 1SA > 2♣": "539", "1♣ > 1♠ > 1SA > 2♦": "MbW", "1♣ > 1♠ > 1SA > pas": "mCX", "1♣ > 1♠ > 1SA > 2♣ > 2♦ > 2♠": "crj", "1♣ > 1♠ > 1SA > 2♣ > 2♦ > 2SA": "ZD7", "1♣ > 1♠ > 1SA > 2♣ > 2♦ > 3♣": "ZN-", "1♣ > 1♠ > 1SA > 2♣ > 2♦ > 3♦": "VEv", "1♣ > 1♠ > 1SA > 2♦ > 2♠": "0KR", "1♣ > 1♠ > 1SA > 2♦ > 2SA": "sgS", "1♣ > 1♠ > 1SA > 2♦ > 2SA > 3♠": "u9T", "1♣ > 1♠ > 1SA > 2♦ > 2SA > 3SA": "tRd", "1♣ > 1♠ > 1SA > 2♦ > 2SA > 3♣": "Ric", "1♣ > 1♠ > 1SA > 2♦ > 2SA > 3♦": "C_d", "1♣ > 1♠ > 2SA > 3♣ > 3♠": "yjc", "1♣ > 1♠ > 2SA > 3♣ > 3♥": "f1h", "1♣ > 1♠ > 2SA > 3♣ > 3♦": "OqG", "1♦ > 1♥ > 1SA > 2♥": "j-N", "1♦ > 1♥ > 1SA > 2♣": "TPz", "1♦ > 1♥ > 1SA > 2♦": "xkY", "1♦ > 1♥ > 1SA > pas": "nGu", "1♦ > 1♥ > 1SA > 2♣ > 2♦ > 2♥": "kR3", "1♦ > 1♥ > 1SA > 2♣ > 2♦ > 2SA": "pkE", "1♦ > 1♥ > 1SA > 2♣ > 2♦ > 3♣": "Uhw", "1♦ > 1♥ > 1SA > 2♣ > 2♦ > 3♦": "Rqe", "1♦ > 1♥ > 1SA > 2♦ > 2♥": "keR", "1♦ > 1♥ > 1SA > 2♦ > 2SA": "OuR", "1♦ > 1♥ > 1SA > 2♦ > 2SA > 3♥": "tof", "1♦ > 1♥ > 1SA > 2♦ > 2SA > 3SA": "xyc", "1♦ > 1♥ > 1SA > 2♦ > 2SA > 3♣": "_lS", "1♦ > 1♥ > 1SA > 2♦ > 2SA > 3♦": "tKG", "1♦ > 1♥ > 2SA > 3♣ > 3♥": "bDi", "1♦ > 1♥ > 2SA > 3♣ > 3♦": "dU-", "1♦ > 1♠ > 1SA > 2♠": "jeI", "1♦ > 1♠ > 1SA > 2♣": "539", "1♦ > 1♠ > 1SA > 2♦": "MbW", "1♦ > 1♠ > 1SA > pas": "mCX", "1♦ > 1♠ > 1SA > 2♣ > 2♦ > 2♠": "crj", "1♦ > 1♠ > 1SA > 2♣ > 2♦ > 2SA": "ZD7", "1♦ > 1♠ > 1SA > 2♣ > 2♦ > 3♣": "ZN-", "1♦ > 1♠ > 1SA > 2♣ > 2♦ > 3♦": "VEv", "1♦ > 1♠ > 1SA > 2♦ > 2♠": "0KR", "1♦ > 1♠ > 1SA > 2♦ > 2SA": "sgS", "1♦ > 1♠ > 1SA > 2♦ > 2SA > 3♠": "u9T", "1♦ > 1♠ > 1SA > 2♦ > 2SA > 3SA": "tRd", "1♦ > 1♠ > 1SA > 2♦ > 2SA > 3♣": "Ric", "1♦ > 1♠ > 1SA > 2♦ > 2SA > 3♦": "C_d", "1♦ > 1♠ > 2SA > 3♣ > 3♠": "yjc", "1♦ > 1♠ > 2SA > 3♣ > 3♥": "f1h", "1♦ > 1♠ > 2SA > 3♣ > 3♦": "OqG", "2♣ > 2SA": "766", "2♣ > 2♥": "8zu", "2♣ > 2♠": "np9", "2♣ > 2♦": "2sm", "2♣ > 3♣": "xYp", "2♣ > 3♦": "0A3", "2♣ > 2SA > 3♣": "SHz", "2♣ > 2SA > 3♦": "e8X", "2♣ > 2SA > 3♥": "Q1R", "2♣ > 2SA > 3♠": "t7S", "2♣ > 2SA > 3SA": "yl-", "2♦ > 2♥": "npw", "2♦ > 2♠": "z-S", "2♦ > 2SA": "xwp", "2♦ > 2♥ > pas": "_AV", "2♦ > 2♥ > 2♠": "vll", "2♦ > 2♠ > pas": "vll", "2♦ > 2♠ > 4♥": "nok", "2♦ > 2SA > 3♣": "tOR", "2♦ > 2SA > 3♦": "To5", "2♦ > 2SA > 3♥": "HUG", "2♦ > 2SA > 3♠": "cb0", "2♥ > 2SA": "iJZ", "2♥ > 3♣": "5C4", "2♥ > 3♦": "RDB", "2♥ > 2♠": "FTx", "2♥ > pas": "Gm5", "2♥ > 2SA > 3♣": "-HK", "2♥ > 2SA > 3♦": "Hpm", "2♥ > 2SA > 3♥": "7Ln", "2♥ > 2SA > 3♠": "9Fm", "2♥ > 2SA > 3SA": "5b-", "2♠ > 2SA": "2AY", "2♠ > 3♣": "X4Q", "2♠ > 3♦": "auN", "2♠ > 3♥": "cnZ", "2♠ > pas": "0Xj", "2♠ > 2SA > 3♣": "gI5", "2♠ > 2SA > 3♦": "k-S", "2♠ > 2SA > 3♠": "nIZ", "2♠ > 2SA > 3♥": "DFi", "2♠ > 2SA > 3SA": "u0k", "1SA > 3♦ > 3♥": "w6h", "1SA > 3♦ > 3♥ > 3SA": "Xg5", "1SA > 3♦ > 3♥ > 4♣": "FVi", "1SA > 3♦ > 3♥ > 4♦": "FjY", "1SA > 3♥ > 3♠": "w6h", "1SA > 3♥ > 3♠ > 3SA": "l_t", "1SA > 3♥ > 3♠ > 4♣": "9ll", "1SA > 3♥ > 3♠ > 4♦": "Zrl", "1SA > 3♥ > 3♠ > 4♥": "CUE", "1SA > 4SA > pas": "w84", "1SA > 4SA > 6SA": "zgf", "1♥ > 1♠ > 2♠": "YOE", "1♥ > 1♠ > 2♥": "JFH", "1♥ > 1♠ > 3♥": "jUy", "1♥ > 1♠ > 2♣": "lWU", "1♥ > 1♠ > 2♦": "lWU", "1♥ > 1♠ > 1SA": "pvI", "1♥ > 1♠ > 3♠": "sa8", "1♥ > 1♠ > 4♠": "4pF", "1♥ > 1♠ > 3♣": "PEp", "1♥ > 1♠ > 3♦": "PEp", "1♣ > 1♥ > 2♥": "mis", "1♣ > 1♥ > 3♥": "fYD", "1♣ > 1♥ > 4♥": "W8C", "1♣ > 1♥ > 1SA": "PiI", "1♣ > 1♥ > 2SA": "CRb", "1♣ > 1♥ > 2♣": "SqQ", "1♣ > 1♥ > 3♣": "vDs", "1♣ > 1♥ > 3SA": "C3e", "1♣ > 1♥ > 1♠": "BQL", "1♣ > 1♥ > 2♠": "EeL", "1♣ > 1♥ > 2♦": "66J", "1♣ > 1♠ > 2♠": "BJc", "1♣ > 1♠ > 3♠": "sa8", "1♣ > 1♠ > 4♠": "4pF", "1♣ > 1♠ > 1SA": "PiI", "1♣ > 1♠ > 2SA": "CRb", "1♣ > 1♠ > 2♣": "SqQ", "1♣ > 1♠ > 3♣": "vDs", "1♣ > 1♠ > 3SA": "C3e", "1♣ > 1♠ > 2♦": "66J", "1♣ > 1♠ > 2♥": "66J", "1♦ > 1♥ > 2♥": "mis", "1♦ > 1♥ > 3♥": "fYD", "1♦ > 1♥ > 4♥": "W8C", "1♦ > 1♥ > 1SA": "PiI", "1♦ > 1♥ > 2SA": "CRb", "1♦ > 1♥ > 2♦": "oSM", "1♦ > 1♥ > 3♦": "7mK", "1♦ > 1♥ > 3SA": "lSI", "1♦ > 1♥ > 1♠": "BQL", "1♦ > 1♥ > 2♠": "EeL", "1♦ > 1♥ > 2♣": "zIJ", "1♦ > 1♠ > 2♠": "BJc", "1♦ > 1♠ > 3♠": "sa8", "1♦ > 1♠ > 4♠": "4pF", "1♦ > 1♠ > 1SA": "PiI", "1♦ > 1♠ > 2SA": "CRb", "1♦ > 1♠ > 2♦": "oSM", "1♦ > 1♠ > 3♦": "7mK", "1♦ > 1♠ > 3SA": "lSI", "1♦ > 1♠ > 2♣": "zIJ", "1♦ > 1♠ > 2♥": "66J", "1♣ > 1♦ > 1♥": "qSa", "1♣ > 1♦ > 1♠": "Zv8", "1♣ > 1♦ > 1SA": "1cK", "1♣ > 1♦ > 2♣": "wRv", "1♣ > 1♦ > 3♣": "vDs", "1♣ > 1♦ > 3SA": "C3e", "1♣ > 1♦ > 2SA": "H5q", "1♦ > 2♣ > 2♦": "oSM", "1♦ > 2♣ > 2♥": "66J", "1♦ > 2♣ > 2♠": "h0E", "1♦ > 2♣ > 2SA": "RJu", "1♦ > 2♣ > 3♦": "7mK", "1♦ > 2♣ > 3SA": "lSI", "1♦ > 2♣ > 3♣": "M8x", "2♣ > 2♦ > 2♥": "1GS", "2♣ > 2♦ > 2♠": "wJ2", "1♣ > 1♥ > 2♥ > pas": "Hud", "1♣ > 1♥ > 2♥ > 3♥": "AN3", "1♣ > 1♥ > 2♥ > 4♥": "6Up", "1♣ > 1♥ > 2♥ > 3♥ > pas": "BJr", "1♣ > 1♥ > 2♥ > 3♥ > 4♥": "xZJ", "1♣ > 1♠ > 2♠ > pas": "Hud", "1♣ > 1♠ > 2♠ > 3♠": "AN3", "1♣ > 1♠ > 2♠ > 4♠": "6Up", "1♣ > 1♠ > 2♠ > 3♠ > pas": "BJr", "1♣ > 1♠ > 2♠ > 3♠ > 4♠": "xZJ", "1♦ > 1♥ > 2♥ > pas": "Hud", "1♦ > 1♥ > 2♥ > 3♥": "AN3", "1♦ > 1♥ > 2♥ > 4♥": "6Up", "1♦ > 1♥ > 2♥ > 3♥ > pas": "BJr", "1♦ > 1♥ > 2♥ > 3♥ > 4♥": "xZJ", "1♦ > 1♠ > 2♠ > pas": "Hud", "1♦ > 1♠ > 2♠ > 3♠": "AN3", "1♦ > 1♠ > 2♠ > 4♠": "6Up", "1♦ > 1♠ > 2♠ > 3♠ > pas": "BJr", "1♦ > 1♠ > 2♠ > 3♠ > 4♠": "xZJ", "2SA > 3♠ > 4♣ > 4SA > 5♣": "fod", "2SA > 3♠ > 4♣ > 4SA > 5♦": "Utw", "2SA > 3♠ > 4♣ > 4SA > 5♥": "Ufi", "2SA > 3♠ > 4♣ > 4SA > 5♠": "lK8", "1♥ > 1SA > pas": "Vp-", "1♥ > 1SA > 2♣": "AL1", "1♥ > 1SA > 2♦": "pz6", "1♥ > 1SA > 2♥": "BOo", "1♥ > 1SA > 3♥": "UAd", "1♥ > 1SA > 2SA": "luC", "1♥ > 1SA > 3♣": "pio", "1♥ > 1SA > 3♦": "bZf", "1♠ > 1SA > pas": "Vp-", "1♠ > 1SA > 2♣": "m04", "1♠ > 1SA > 2♦": "7XC", "1♠ > 1SA > 2♥": "VI1", "1♠ > 1SA > 2♠": "kNN", "1♠ > 1SA > 3♠": "iwr", "1♠ > 1SA > 2SA": "luC", "1♠ > 1SA > 3♣": "vXG", "1♠ > 1SA > 3♦": "lK-", "1♠ > 1SA > 3♥": "fzE", "1♣ > 1♥ > 1♠ > 1SA": "YnG", "1♣ > 1♥ > 1♠ > 2♠": "J1I", "1♣ > 1♥ > 1♠ > 3♠": "NM3", "1♣ > 1♥ > 1♠ > 4♠": "1uf", "1♣ > 1♥ > 1♠ > 2♥": "j-N", "1♣ > 1♥ > 1♠ > 2♣": "TPz", "1♣ > 1♥ > 1♠ > 2♦": "xkY", "1♦ > 1♥ > 1♠ > 1SA": "YnG", "1♦ > 1♥ > 1♠ > 2♠": "J1I", "1♦ > 1♥ > 1♠ > 3♠": "NM3", "1♦ > 1♥ > 1♠ > 4♠": "1uf", "1♦ > 1♥ > 1♠ > 2♥": "j-N", "1♦ > 1♥ > 1♠ > 2♣": "TPz", "1♦ > 1♥ > 1♠ > 2♦": "xkY", "1♣ > 2♥ > pas": "ebA", "1♣ > 2♥ > 3♥": "j9C", "1♣ > 2♥ > 4♥": "9mp", "1♣ > 2♥ > 3♥ > pas": "y2l", "1♣ > 2♥ > 3♥ > 4♥": "mIM", "1♣ > 2♠ > pas": "C5h", "1♣ > 2♠ > 3♠": "j9C", "1♣ > 2♠ > 4♠": "9mp", "1♣ > 2♠ > 3♠ > pas": "y2l", "1♣ > 2♠ > 3♠ > 4♠": "mIM", "1♦ > 2♥ > pas": "ebA", "1♦ > 2♥ > 3♥": "j9C", "1♦ > 2♥ > 4♥": "9mp", "1♦ > 2♥ > 3♥ > pas": "y2l", "1♦ > 2♥ > 3♥ > 4♥": "mIM", "1♦ > 2♠ > pas": "C5h", "1♦ > 2♠ > 3♠": "j9C", "1♦ > 2♠ > 4♠": "9mp", "1♦ > 2♠ > 3♠ > pas": "y2l", "1♦ > 2♠ > 3♠ > 4♠": "mIM", "1♥ > 1SA > 2♣ > pas": "NdF", "1♥ > 1SA > 2♣ > 2♥": "-jC", "1♥ > 1SA > 2♣ > 2SA": "7QC", "1♥ > 1SA > 2♣ > 3♣": "dm-", "1♥ > 1SA > 2♦ > pas": "xO-", "1♥ > 1SA > 2♦ > 2♥": "xSK", "1♥ > 1SA > 2♦ > 2SA": "1r1", "1♥ > 1SA > 2♦ > 3♦": "PBs", "1♠ > 1SA > 2♣ > pas": "NdF", "1♠ > 1SA > 2♣ > 2♠": "H1p", "1♠ > 1SA > 2♣ > 2SA": "7QC", "1♠ > 1SA > 2♣ > 3♣": "dm-", "1♠ > 1SA > 2♦ > pas": "xO-", "1♠ > 1SA > 2♦ > 2♠": "WCM", "1♠ > 1SA > 2♦ > 2SA": "1r1", "1♠ > 1SA > 2♦ > 3♦": "PBs", "1♠ > 1SA > 2♥ > pas": "a0f", "1♠ > 1SA > 2♥ > 2♠": "CdU", "1♠ > 1SA > 2♥ > 2SA": "UWB", "1♠ > 1SA > 2♥ > 3♥": "AW5", "1♣ > 1SA > 2SA > pas": "3b3", "1♣ > 1SA > 2SA > 3SA": "yLb", "1♦ > 1SA > 2SA > pas": "3b3", "1♦ > 1SA > 2SA > 3SA": "yLb", "1♥ > 1SA > 2SA > pas": "3b3", "1♥ > 1SA > 2SA > 3SA": "yLb", "1♠ > 1SA > 2SA > pas": "3b3", "1♠ > 1SA > 2SA > 3SA": "yLb", "1♣ > 1SA > pas": "Vp-", "1♣ > 1SA > 2♣": "zl3", "1♣ > 1SA > 3♣": "TKb", "1♣ > 1SA > 2SA": "luC", "1♣ > 1SA > 2♦": "CnX", "1♣ > 1SA > 2♥": "EH5", "1♣ > 1SA > 2♠": "4DF", "1♣ > 2SA > pas": "3I-", "1♣ > 2SA > 3SA": "tcT", "1♣ > 1♥ > 2♣ > pas": "xKX", "1♣ > 1♥ > 2♣ > 2SA": "2JF", "1♣ > 1♥ > 2♣ > 3SA": "z4i", "1♣ > 1♥ > 2♣ > 2SA > pas": "jgh", "1♣ > 1♥ > 2♣ > 2SA > 3SA": "Inm", "1♣ > 1♠ > 2♣ > pas": "4ZP", "1♣ > 1♠ > 2♣ > 2SA": "2JF", "1♣ > 1♠ > 2♣ > 3SA": "z4i", "1♣ > 1♠ > 2♣ > 2SA > pas": "jgh", "1♣ > 1♠ > 2♣ > 2SA > 3SA": "Inm", "1♣ > 1♥ > 1♠ > 1SA > pas": "PVj", "1♣ > 1♥ > 1♠ > 1SA > 2SA": "z8_", "1♣ > 1♥ > 1♠ > 1SA > 2♣": "zl3", "1♣ > 1♥ > 1♠ > 1SA > 3♣": "TKb", "1♣ > 1♥ > 1♠ > 1SA > 2SA > pas": "y2l", "1♣ > 1♥ > 1♠ > 1SA > 2SA > 3SA": "mIM", "1♦ > 1SA > pas": "Vp-", "1♦ > 1SA > 2♦": "D4R", "1♦ > 1SA > 3♦": "pd1", "1♦ > 1SA > 2SA": "luC", "1♦ > 1SA > 2♥": "2AD", "1♦ > 1SA > 2♠": "yjh", "1♦ > 2SA > pas": "3I-", "1♦ > 2SA > 3SA": "tcT", "1♦ > 1♥ > 2♦ > pas": "xKX", "1♦ > 1♥ > 2♦ > 2SA": "2JF", "1♦ > 1♥ > 2♦ > 3SA": "z4i", "1♦ > 1♥ > 2♦ > 2SA > pas": "jgh", "1♦ > 1♥ > 2♦ > 2SA > 3SA": "Inm", "1♦ > 1♠ > 2♦ > pas": "4ZP", "1♦ > 1♠ > 2♦ > 2SA": "2JF", "1♦ > 1♠ > 2♦ > 3SA": "z4i", "1♦ > 1♠ > 2♦ > 2SA > pas": "jgh", "1♦ > 1♠ > 2♦ > 2SA > 3SA": "Inm", "1♦ > 1♥ > 1♠ > 1SA > pas": "gJQ", "1♦ > 1♥ > 1♠ > 1SA > 2SA": "z8_", "1♦ > 1♥ > 1♠ > 1SA > 2♦": "D4R", "1♦ > 1♥ > 1♠ > 1SA > 3♦": "pd1", "1♦ > 1♥ > 1♠ > 1SA > 2SA > pas": "y2l", "1♦ > 1♥ > 1♠ > 1SA > 2SA > 3SA": "mIM", "2SA > 5SA > pas": "Ie1", "2SA > 5SA > 6SA": "At9", "1♣ > 1♥ > 3♥ > pas": "W_F", "1♣ > 1♥ > 3♥ > 4♥": "5As", "1♣ > 1♠ > 3♠ > pas": "W_F", "1♣ > 1♠ > 3♠ > 4♠": "5As", "1♦ > 1♥ > 3♥ > pas": "W_F", "1♦ > 1♥ > 3♥ > 4♥": "5As", "1♦ > 1♠ > 3♠ > pas": "W_F", "1♦ > 1♠ > 3♠ > 4♠": "5As", "1♥ > 1♠ > 3♠ > pas": "W_F", "1♥ > 1♠ > 3♠ > 4♠": "5As", "1♣ > 1♥ > 2SA > 5SA > pas": "gTx", "1♣ > 1♥ > 2SA > 5SA > 6SA": "e7b", "1♣ > 1♠ > 2SA > 5SA > pas": "gTx", "1♣ > 1♠ > 2SA > 5SA > 6SA": "e7b", "1♦ > 1♥ > 2SA > 5SA > pas": "gTx", "1♦ > 1♥ > 2SA > 5SA > 6SA": "e7b", "1♦ > 1♠ > 2SA > 5SA > pas": "gTx", "1♦ > 1♠ > 2SA > 5SA > 6SA": "e7b", "1♣ > 1♥ > 1SA > 2♣ > 2♦": "hZE", "1♣ > 1♠ > 1SA > 2♣ > 2♦": "hZE", "1♦ > 1♥ > 1SA > 2♣ > 2♦": "hZE", "1♦ > 1♠ > 1SA > 2♣ > 2♦": "hZE", "1♣ > 1♥ > 1♠ > 2♣ > 2♦": "hZE", "1♣ > 1♥ > 1♠ > 2♦ > 2♥": "keR", "1♣ > 1♥ > 1♠ > 2♦ > 2SA": "OuR", "1♣ > 1♥ > 1♠ > 2♦ > 2SA > 3♥": "tof", "1♣ > 1♥ > 1♠ > 2♦ > 2SA > 3SA": "xyc", "1♣ > 1♥ > 1♠ > 2♦ > 2SA > 3♣": "_lS", "1♣ > 1♥ > 1♠ > 2♦ > 2SA > 3♦": "tKG", "1♣ > 1♥ > 1♠ > 2♣ > 2♦ > 2♥": "kR3", "1♣ > 1♥ > 1♠ > 2♣ > 2♦ > 2SA": "pkE", "1♣ > 1♥ > 1♠ > 2♣ > 2♦ > 3♣": "Uhw", "1♣ > 1♥ > 1♠ > 2♣ > 2♦ > 3♦": "Rqe", "1♦ > 1♥ > 1♠ > 2♣ > 2♦": "hZE", "1♦ > 1♥ > 1♠ > 2♦ > 2♥": "keR", "1♦ > 1♥ > 1♠ > 2♦ > 2SA": "OuR", "1♦ > 1♥ > 1♠ > 2♦ > 2SA > 3♥": "tof", "1♦ > 1♥ > 1♠ > 2♦ > 2SA > 3SA": "xyc", "1♦ > 1♥ > 1♠ > 2♦ > 2SA > 3♣": "_lS", "1♦ > 1♥ > 1♠ > 2♦ > 2SA > 3♦": "tKG", "1♦ > 1♥ > 1♠ > 2♣ > 2♦ > 2♥": "kR3", "1♦ > 1♥ > 1♠ > 2♣ > 2♦ > 2SA": "pkE", "1♦ > 1♥ > 1♠ > 2♣ > 2♦ > 3♣": "Uhw", "1♦ > 1♥ > 1♠ > 2♣ > 2♦ > 3♦": "Rqe", "1SA > 2♣ > 3♣ > 3SA": "Emd", "1SA > 2♣ > 3♣ > 4♥": "Zlk", "1SA > 2♣ > 3♥ > 3SA": "Emd", "1SA > 2♣ > 3♥ > 4♥": "Zlk", "1SA > 2♣ > 3♦ > 3SA": "U6q", "1SA > 2♣ > 3♦ > 4♠": "GAx", "1SA > 2♣ > 3♠ > 3SA": "U6q", "1SA > 2♣ > 3♠ > 4♠": "GAx", "2SA > 3♥ > 4♠": "yh-", "2SA > 3♥ > 3♠": "fIl", "2SA > 3♠ > 4♣": "I3l", "2♣ > 2♥ > pas": "Ny3", "2♣ > 2♠ > pas": "Ny3", "(1♣) > dbl": "Lui", "(1♣) > 1SA": "uY6", "(1♣) > 2♣": "yJc", "(1♣) > 2SA": "Q7J", "(1♣) > 1♦": "l8h", "(1♣) > 1♥": "3an", "(1♣) > 1♠": "_sH", "(1♦) > dbl": "Lui", "(1♦) > 1SA": "_Yb", "(1♦) > 2♦": "yJc", "(1♦) > 2SA": "Q7J", "(1♦) > 2♣": "qsg", "(1♦) > 1♥": "3an", "(1♦) > 1♠": "_sH", "(1♥) > dbl": "Lui", "(1♥) > 1SA": "9pt", "(1♥) > 2♥": "y5y", "(1♥) > 2SA": "lBY", "(1♥) > 2♣": "qsg", "(1♥) > 2♦": "u1W", "(1♥) > 1♠": "_sH", "(1♠) > dbl": "Lui", "(1♠) > 1SA": "LEJ", "(1♠) > 2♠": "YeQ", "(1♠) > 2SA": "lBY", "(1♠) > 2♣": "qsg", "(1♠) > 2♦": "u1W", "(1♠) > 2♥": "siA", "(1SA sterk) > 2♣": "87V", "(1SA sterk) > 2♦": "vCb", "(1SA sterk) > 2♥": "HGo", "(1SA sterk) > 2♠": "XHZ", "(1SA sterk) > 2SA": "AHG", "(1SA sterk) > dbl": "iDm", "(1SA sterk) > pas": "zEU", "(2♦ zwak) > dbl": "NC9", "(2♦ zwak) > 2SA": "n_Y", "(2♦ zwak) > 3♣": "VL9", "(2♦ zwak) > 4♦": "YTN", "(2♦ zwak) > 2♥": "Cnc", "(2♦ zwak) > 3♥": "7Qz", "(2♦ zwak) > 2♠": "ZA6", "(2♦ zwak) > 3♠": "hKh", "(2♥) > dbl": "NC9", "(2♥) > 2SA": "n_Y", "(2♥) > 3♣": "VL9", "(2♥) > 3♦": "a2W", "(2♥) > 4♣": "9tC", "(2♥) > 4♦": "sug", "(2♥) > 4♥": "f6m", "(2♥) > 2♠": "ZA6", "(2♥) > 3♠": "hKh", "(2♠) > dbl": "NC9", "(2♠) > 2SA": "n_Y", "(2♠) > 3♣": "VL9", "(2♠) > 3♦": "a2W", "(2♠) > 3♥": "td_", "(2♠) > 4♣": "XBU", "(2♠) > 4♦": "DE_", "(2♠) > 4♠": "f6m", "(1♣) > dbl > 1♦": "BPz", "(1♣) > dbl > 1♥": "BPz", "(1♣) > dbl > 1♠": "BPz", "(1♦) > dbl > 2♣": "BPz", "(1♦) > dbl > 1♥": "BPz", "(1♦) > dbl > 1♠": "BPz", "(1♥) > dbl > 2♣": "BPz", "(1♥) > dbl > 2♦": "BPz", "(1♥) > dbl > 1♠": "BPz", "(1♠) > dbl > 2♣": "BPz", "(1♠) > dbl > 2♦": "BPz", "(1♠) > dbl > 2♥": "BPz", "(1♣) > 1SA > 2♦": "Bax", "(1♣) > 1SA > 2♥": "KYY", "(1♦) > 1SA > 2♣": "Bax", "(1♦) > 1SA > 2♥": "KYY", "(1♥) > 1SA > 2♠": "Bax", "(1♥) > 1SA > 2♣": "KYY", "(1♠) > 1SA > 2♥": "Bax", "(1♠) > 1SA > 2♣": "KYY", "(1SA sterk) > 2♣ > 2♥": "xMZ", "(1SA sterk) > 2♣ > 2♠": "N4c", "(1SA sterk) > 2♣ > 2♦": "egk", "(1SA sterk) > 2♣ > 3♥": "kv8", "(1SA sterk) > 2♣ > 3♠": "zrq", "(1SA sterk) > 2♦ > 2♥": "L8d", "(1SA sterk) > 2♦ > 2♠": "lOX", "(1SA sterk) > 2♦ > 2SA": "Dqo", "(1SA sterk) > 2♥ > pas": "swF", "(1SA sterk) > 2♥ > 3♥": "n49", "(1SA sterk) > 2♥ > 2SA": "dsx", "(1SA sterk) > 2♥ > 3♣": "EWR", "(1SA sterk) > 2♠ > pas": "Ptu", "(1SA sterk) > 2♠ > 3♠": "_Ce", "(1SA sterk) > 2♠ > 2SA": "dsx", "(1SA sterk) > 2♠ > 3♣": "7xn", "(1SA sterk) > 2SA > 3♣": "Uxb", "(1SA sterk) > 2SA > 3♦": "VFi", "(2♦ zwak) > dbl > 2♥": "TZ8", "(2♦ zwak) > dbl > 2♠": "6hX", "(2♦ zwak) > dbl > 2SA": "n-e", "(2♦ zwak) > dbl > 3♣": "vOf", "(2♦ zwak) > dbl > 3♥": "9Fs", "(2♦ zwak) > dbl > 3♠": "Bkq", "(2♦ zwak) > dbl > 3SA": "kba", "(2♦ zwak) > dbl > 2SA > 3♣": "JC-", "(2♦ zwak) > dbl > 2SA > 3♣ > pas": "-yN", "(2♦ zwak) > dbl > 2SA > 3♣ > 3SA": "Xrk", "(2♦ zwak) > 2♥ > pas": "iHf", "(2♦ zwak) > 2♥ > 2SA": "lO0", "(2♦ zwak) > 2♥ > 3SA": "4PX", "(2♦ zwak) > 2♠ > pas": "iHf", "(2♦ zwak) > 2♠ > 2SA": "lO0", "(2♦ zwak) > 2♠ > 3SA": "4PX", "(2♥) > dbl > 2♠": "6hX", "(2♥) > dbl > 2SA": "n-e", "(2♥) > dbl > 3♣": "vOf", "(2♥) > dbl > 3♦": "DMj", "(2♥) > dbl > 3♠": "Bkq", "(2♥) > dbl > 3SA": "V3C", "(2♥) > dbl > 2SA > 3♣": "JC-", "(2♥) > dbl > 2SA > 3♣ > pas": "-yN", "(2♥) > dbl > 2SA > 3♣ > 3♦": "BPz", "(2♥) > dbl > 2SA > 3♣ > 3SA": "VHM", "(2♥) > 2♠ > pas": "iHf", "(2♥) > 2♠ > 2SA": "lO0", "(2♥) > 2♠ > 3SA": "4PX", "(2♠) > dbl > 2SA": "n-e", "(2♠) > dbl > 3♣": "vOf", "(2♠) > dbl > 3♦": "DMj", "(2♠) > dbl > 3♥": "9Fs", "(2♠) > dbl > 3SA": "2Kv", "(2♠) > dbl > 2SA > 3♣": "JC-", "(2♠) > dbl > 2SA > 3♣ > pas": "-yN", "(2♠) > dbl > 2SA > 3♣ > 3♦": "BPz", "(2♠) > dbl > 2SA > 3♣ > 3♥": "BPz", "(2♠) > dbl > 2SA > 3♣ > 3SA": "noM", "3SA > 4♣": "fry", "1♣ > 2♣ > 3♣": "SoS", "1♦ > 2♦ > 3♣": "g9i", "1♦ > 2♦ > 3♦": "SoS", "1♣ > 1♥ > 2SA > 3♣": "3Pz", "1♣ > 1♥ > 2SA > 5SA": "jyG", "1♣ > 1♠ > 2SA > 3♣": "Hgj", "1♣ > 1♠ > 2SA > 5SA": "jyG", "1♦ > 1♥ > 2SA > 3♣": "3Pz", "1♦ > 1♥ > 2SA > 5SA": "jyG", "1♦ > 1♠ > 2SA > 3♣": "Hgj", "1♦ > 1♠ > 2SA > 5SA": "jyG", "1♠ > 2♥ > 2SA": "czm", "1♠ > 2♥ > 3SA": "F4G", "1SA > 2♠ > 2SA > 3♣": "GEe", "1SA > 2♠ > 2SA > 3SA": "7qy", "1SA > 2SA > 3♣ > 3♦": "Ko-", "1SA > 2SA > 3♣ > 3SA": "oVp", "2♣ > 2♦ > 2SA": "nL0", "2♣ > 2♦ > 3♣": "Z3B", "2♣ > 2♦ > 3♦": "g44", "2♣ > 2♦ > 3♥": "Ran", "2♣ > 2♦ > 3♠": "vAW", "2♣ > 2♦ > 4♣": "v43", "2♣ > 2♦ > 4♦": "_FA", "2♣ > 2♦ > 4♥": "Z2n", "2♣ > 2♦ > 4♠": "5X7", "2♣ > 2♥ > 2SA": "nL0", "2♣ > 2♥ > 3♣": "Z3B", "2♣ > 2♥ > 3♦": "g44", "2♣ > 2♥ > 3♥": "Ran", "2♣ > 2♥ > 3♠": "vAW", "2♣ > 2♥ > 4♣": "v43", "2♣ > 2♥ > 4♦": "_FA", "2♣ > 2♥ > 4♥": "Z2n", "2♣ > 2♥ > 4♠": "5X7", "2♣ > 2♠ > 2SA": "nL0", "2♣ > 2♠ > 3♣": "Z3B", "2♣ > 2♠ > 3♦": "g44", "2♣ > 2♠ > 3♥": "Ran", "2♣ > 2♠ > 3♠": "vAW", "2♣ > 2♠ > 4♣": "v43", "2♣ > 2♠ > 4♦": "_FA", "2♣ > 2♠ > 4♥": "Z2n", "2♣ > 2♠ > 4♠": "5X7", "2♦ > 2♥ > 2SA": "8Mq", "2♦ > 2♥ > 3♣": "0Br", "2♦ > 2♥ > 3♦": "vg7", "2♦ > 2♥ > 3♥": "IIu", "2♦ > 2♥ > 3♠": "PaL", "2♦ > 2♥ > 3SA": "zyV", "2♦ > 2♥ > 4♣": "LA_", "2♦ > 2♥ > 4♦": "It2", "2♦ > 2SA > 3SA": "q3V", "2♦ > 2SA > 4♣": "0Br", "2♦ > 2SA > 4♦": "vg7", "2♦ > 2SA > 4♥": "9dW", "2♦ > 2SA > 4♠": "F-z", "2♥ > 3♥": "pQ0", "2♥ > 3♠": "U7i", "2♥ > 4♥": "Niu", "2♠ > 3♠": "VMm", "2♠ > 4♥": "grf", "2♠ > 4♠": "7xh", "1♣ > 1♥ > 2♣ > 2♥": "ejk", "1♣ > 1♠ > 2♣ > 2♠": "g68", "1♦ > 1♥ > 2♦ > 2♥": "ejk", "1♦ > 1♠ > 2♦ > 2♠": "g68", "2SA > 3♠ > 4♣ > 4♥ > 4SA": "iPZ", "2SA > 3♠ > 4♣ > 4♥ > 5♣": "epK", "2SA > 3♠ > 4♣ > 4♥ > 6♣": "L1L", "1SA > 2♣ > 3♣ > 3♥": "beD", "1SA > 2♣ > 3♦ > 3♠": "sxK", "1SA > 2♣ > 3♥ > pas": "beD", "1SA > 2♣ > 3♠ > pas": "sxK", "(1♣) > 2♦": "gg8", "(1♣) > 2♥": "OSv", "(1♣) > 2♠": "23t", "(1♣) > 1SA > 3SA": "szm", "(1♣) > 1SA > 2SA": "arc", "(1♣) > 2♦ > 3♦": "f05", "(1♣) > 2♥ > 3♥": "f05", "(1♣) > 2♥ > 4♥": "mMS", "(1♣) > 2♠ > 3♠": "f05", "(1♣) > 2♠ > 4♠": "mMS", "(1♦) > 2♥": "OSv", "(1♦) > 2♠": "23t", "(1♦) > 1SA > 3SA": "1mu", "(1♦) > 1SA > 2SA": "ayA", "(1♦) > 2♥ > 3♥": "f05", "(1♦) > 2♥ > 4♥": "mMS", "(1♦) > 2♠ > 3♠": "f05", "(1♦) > 2♠ > 4♠": "mMS", "(1♥) > 2♠": "Tui", "(1♥) > 1SA > 3SA": "sda", "(1♥) > 1SA > 2SA": "pmd", "(1♠) > 1SA > 3SA": "myz", "(1♠) > 1SA > 2SA": "dNl", "(1SA zwak) > pas": "Ns3", "(1SA zwak) > 2♣": "qsg", "(1SA zwak) > 2♦": "u1W", "(1SA zwak) > 2♥": "siA", "(1SA zwak) > 2♠": "eI6", "(2♦ zwak) > 3♦": "nC6", "(2♦ zwak) > 4♣": "6Qt", "(2♦ zwak) > 4♥": "syy", "(2♦ zwak) > 4♠": "syy", "(2♦ zwak) > dbl > 3♦": "iQ5", "(2♥) > 3♥": "N3r", "(2♥) > 4♠": "syy", "(2♥) > dbl > 3♥": "iQ5", "(2♠) > 3♠": "w6e", "(2♠) > 4♥": "syy", "(2♠) > dbl > 3♠": "iQ5", "(2♦ Multi) > pas": "_T7", "(2♦ Multi) > 2♥": "kOy", "(2♦ Multi) > 2♠": "jv8", "(2♦ Multi) > 2SA": "Iio", "(2♦ Multi) > 3♣": "SN0", "(2♦ Multi) > 3♦": "Zu1", "(2♦ Multi) > 3♥": "GT5", "(2♦ Multi) > 3♠": "o9F", "(3 in een kleur) > pas": "ZpP", "(3 in een kleur) > 3SA": "sNv", "(1♣) > 1SA > 2SA > pas": "NB7", "(1♣) > 1SA > 2SA > 3SA": "XcM", "(1♦) > 1SA > 2SA > pas": "NB7", "(1♦) > 1SA > 2SA > 3SA": "XcM", "(1♥) > 1SA > 2SA > pas": "NB7", "(1♥) > 1SA > 2SA > 3SA": "XcM", "(1♠) > 1SA > 2SA > pas": "NB7", "(1♠) > 1SA > 2SA > 3SA": "XcM", "(1♣) > dbl > (2♣) > 2♥": "pTY", "(1♣) > dbl > (2♣) > 2♠": "F2e", "(1♦) > dbl > (2♦) > 2♥": "pTY", "(1♦) > dbl > (2♦) > 2♠": "F2e", "(1♥) > dbl > (2♥) > 2♠": "yp5", "(1♠) > dbl > (2♠) > 3♥": "J-c", "(1♣) > dbl > 2♦": "7xd", "(1♣) > dbl > 2♥": "7xd", "(1♣) > dbl > 2♠": "7xd", "(1♣) > dbl > 2♣": "-Yz", "(1♦) > dbl > 3♣": "7xd", "(1♦) > dbl > 2♥": "7xd", "(1♦) > dbl > 2♠": "7xd", "(1♦) > dbl > 2♦": "-Yz", "(1♥) > dbl > 3♣": "7xd", "(1♥) > dbl > 3♦": "7xd", "(1♥) > dbl > 2♠": "7xd", "(1♥) > dbl > 2♥": "-Yz", "(1♠) > dbl > 3♣": "7xd", "(1♠) > dbl > 3♦": "7xd", "(1♠) > dbl > 3♥": "7xd", "(1♠) > dbl > 2♠": "-Yz", "(1♣) > 1♦ > 2♦": "FAp", "(1♣) > 1♦ > 2♣": "4nG", "(1♣) > 1♦ > 1♥": "cEn", "(1♣) > 1♦ > 1♠": "cEn", "(1♣) > 1♥ > 2♥": "FAp", "(1♣) > 1♥ > 2♣": "4nG", "(1♣) > 1♥ > 2♦": "cEn", "(1♣) > 1♥ > 1♠": "cEn", "(1♣) > 1♠ > 2♠": "FAp", "(1♣) > 1♠ > 2♣": "4nG", "(1♣) > 1♠ > 2♦": "cEn", "(1♣) > 1♠ > 2♥": "cEn", "(1♦) > 1♥ > 2♥": "FAp", "(1♦) > 1♥ > 2♦": "4nG", "(1♦) > 1♥ > 2♣": "cEn", "(1♦) > 1♥ > 1♠": "cEn", "(1♦) > 1♠ > 2♠": "FAp", "(1♦) > 1♠ > 2♦": "4nG", "(1♦) > 1♠ > 2♣": "cEn", "(1♦) > 1♠ > 2♥": "cEn", "(1♥) > 1♠ > 2♠": "FAp", "(1♥) > 1♠ > 2♥": "4nG", "(1♥) > 1♠ > 2♣": "cEn", "(1♥) > 1♠ > 2♦": "cEn", "(1♣) > 1SA > 2♣": "JUO", "(1♦) > 1SA > 2♦": "das", "(1♥) > 1SA > 2♥": "T7m", "(1♠) > 1SA > 2♠": "l6o", "(2♦ zwak) > 2♥ > 3♥": "esN", "(2♦ zwak) > 2♥ > 3♦": "vY9", "(2♦ zwak) > 2♥ > 3♣": "cEb", "(2♦ zwak) > 2♥ > 2♠": "cEb", "(2♦ zwak) > 2♠ > 3♠": "7Ca", "(2♦ zwak) > 2♠ > 3♦": "vY9", "(2♦ zwak) > 2♠ > 3♣": "meA", "(2♦ zwak) > 2♠ > 3♥": "meA", "(2♥) > 2♠ > 3♠": "7Ca", "(2♥) > 2♠ > 3♥": "vY9", "(2♥) > 2♠ > 3♣": "meA", "(2♥) > 2♠ > 3♦": "meA"};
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
