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
const f63=(h_)=>(waar(true)?som((()=>{const u=[];for(const k_ of h_.h)u.push((zit(k_,["HV","HB","VB"])));return u})()):0);
const f64=(h_)=>((plus(h_.p,som((()=>{const u=[];for(const x_ of h_.l)u.push(haal({[2]:1,[1]:2,[0]:3},x_,0));return u})()))-f62(h_))-f63(h_));
const f65=(h_,M_,n_)=>max(0,(plus(h_.n(M_),n_)-8));
const f66=(h_,M_,n_)=>plus(f64(h_),f65(h_,M_,n_));
const f67=(h_,M_="♥")=>f66(h_,M_,4);
const f68=(h_,T_=f67,fit_=f57)=>(fit_(h_) && (T_(h_)<=7));
const f69=(h_,w_,x_=0)=>{var k2_=(waar(true)?som((()=>{const u=[];for(const k_ of h_.h)u.push((zit(k_,["H","V"])));return u})()):0);var n_=(()=>{const u=[];for(const [k_,a_] of [[2,"een doubleton"],[1,"een singleton"],[0,"een renonce"]])u.push([(som((()=>{const u=[];for(const x_ of h_.l)u.push((gelijk(x_,k_)));return u})())-((gelijk(k_,1))?k2_:((gelijk(k_,2))?f63(h_):0))),a_]);return u})();var t_=lijst((()=>{const u=[];for(const [c_,a_] of n_)if(waar(c_))u.push(op({[1]:a_,[2]:plus(a_.replaceAll("een ","twee "),"s"),[3]:plus(a_.replaceAll("een ","drie "),"s")},c_));return u})()).join(" en ");if(waar(f63(h_))){var w_=plus(plus(lijst((()=>{const u=[];for(const [k_,a_,b_] of [["HV","heer-vrouw",5],["HB","heer-boer",4],["VB","vrouw-boer",3]])if((zit(k_,h_.h)))u.push(["Je doubleton ",a_," telt al ",b_," pt. en krijgt er niets bij."].join(''));return u})()).join(" ")," "),w_);}if(waar(f62(h_))){var w_=plus(plus(lijst((()=>{const u=[];for(const [k_,a_,b_,c_] of [["H","heer",3,"niet extra"],["V","vrouw",2,"niet extra"],["B","boer",1,"maar 1 pt. extra"]])if((zit(k_,h_.h)))u.push(["Je kale ",a_," telt al ",b_," pt., dus de singleton telt ",c_,"."].join(''));return u})()).join(" ")," "),w_);}if(waar(x_)){var u_=plus([x_," voor "].join(''),((gelijk(x_,1))?"je extra troef":"je extra troeven"));return plus(plus(plus(plus(["Je telt ",h_.p," pt. plus "].join(''),(waar(t_)?[(f64(h_)-h_.p)," voor ",t_," en "].join(''):"")),u_),[", dus ",plus(f64(h_),x_)," pt. "].join('')),w_);}return plus((waar(t_)?["Je telt ",h_.p," pt. plus ",(f64(h_)-h_.p)," voor ",t_,", dus ",f64(h_)," pt. "].join(''):((f62(h_) || f63(h_))?["Je telt ",h_.p," pt. "].join(''):["Je hebt geen doubleton, singleton of renonce, dus het blijft ",h_.p," pt. "].join(''))),w_);};
const f70=(h_)=>f69(h_,"t/m 7 pt.: je speelt 2♥.",f65(h_,"♥",4));
const f71=(h_,T_=f67,fit_=f57)=>(fit_(h_) && (8<=T_(h_) && T_(h_)<=9));
const f72=(h_)=>f69(h_,"Fit in ♥ met 8-9 pt.: inviteren.",f65(h_,"♥",4));
const f73=(h_,T_=f67,fit_=f57)=>(fit_(h_) && (T_(h_)>=10));
const f74=(h_)=>f69(h_,"Fit in ♥ en vanaf 10 pt.: de manche.",f65(h_,"♥",4));
const f75=(h_,M_="♠")=>(h_.n(M_)>=4);
const f76=(h_,fit_=f75)=>!waar(fit_(h_));
const f77=(h_,g_=f56)=>(f76(h_) && g_(h_));
const f78=(h_)=>((h_.S<4) && (h_.p>=8));
const f79=(h_,M_="♠")=>f66(h_,M_,4);
const f80=(h_,T_=f79,fit_=f75)=>(fit_(h_) && (T_(h_)<=7));
const f81=(h_)=>f69(h_,"t/m 7 pt.: je speelt 2♠.",f65(h_,"♠",4));
const f82=(h_,T_=f79,fit_=f75)=>(fit_(h_) && (8<=T_(h_) && T_(h_)<=9));
const f83=(h_)=>f69(h_,"Fit in ♠ met 8-9 pt.: inviteren.",f65(h_,"♠",4));
const f84=(h_,T_=f79,fit_=f75)=>(fit_(h_) && (T_(h_)>=10));
const f85=(h_)=>f69(h_,"Fit in ♠ en vanaf 10 pt.: de manche.",f65(h_,"♠",4));
const f86=(h_,f_=f3)=>(f42(h_) && f_(h_));
const f87=(h_)=>(h_.p<=15);
const f88=(h_)=>(gelijk(h_.p,17));
const f89=(h_,f_=f47)=>(f42(h_) && f_(h_));
const f90=(h_,f_=f48)=>(f42(h_) && f_(h_));
const f91=(h_)=>(f42(h_) && (gelijk(h_.H,4)));
const f92=(h_)=>((h_.S<4) && f87(h_));
const f93=(h_)=>((h_.S<4) && f88(h_));
const f94=(h_)=>f66(h_,"♠",4);
const f95=(h_,T_=f94)=>((gelijk(h_.S,4)) && (T_(h_)<=15));
const f96=(h_)=>f69(h_,"4 krt. ♠ mee en hooguit 15 pt.: passen op de fit.",f65(h_,"♠",4));
const f97=(h_,T_=f94)=>((gelijk(h_.S,4)) && (T_(h_)>=17));
const f98=(h_)=>f69(h_,"4 krt. ♠ mee en vanaf 16 pt.: de manche in ♠.",f65(h_,"♠",4));
const f99=(h_,M_="♥")=>((gelijk(h_.n(M_),4)) && (gelijk(h_.p,17)));
const f100=(h_,M_="♥")=>!((gelijk(h_.n(M_),4)) && (gelijk(h_.p,17)));
const f101=(h_)=>((h_.p<=14) && (som((()=>{const u=[];for(const x_ of h_.l)u.push((x_>=5));return u})())<=1) && (max(h_.l)<=7));
const f102=(h_,M_="♥")=>(f101(h_) && (5<=h_.n(M_) && h_.n(M_)<=6) && (h_.n(op({"♥":"♠","♠":"♥"},M_))<4));
const f103=(h_)=>(f102(h_) || ((gelijk(h_.p,15)) && (gelijk(h_.n("♥"),5)) && (h_.n(op({"♥":"♠","♠":"♥"},"♥"))<4) && (op(h_.q,1)<5)));
const f104=(h_)=>(h_.p<=7);
const f105=(h_,M_="♥")=>(gelijk(h_.n(M_),6));
const f106=(h_,zes_=f105)=>!waar(zes_(h_));
const f107=(h_,g_=f104)=>(f106(h_) && g_(h_));
const f108=(h_,M_="♥")=>((gelijk(h_.n(M_),5)) && (8<=h_.p && h_.p<=9));
const f109=(h_,M_="♥")=>((gelijk(h_.n(M_),5)) && (h_.p>=10));
const f110=(h_,M_="♥")=>f66(h_,M_,2);
const f111=(h_,T_=f110,zes_=f105)=>(zes_(h_) && (T_(h_)<=7));
const f112=(h_)=>f69(h_,"t/m 7 pt. was de transfer genoeg: je past.",f65(h_,"♥",2));
const f113=(h_,T_=f110,zes_=f105)=>(zes_(h_) && (8<=T_(h_) && T_(h_)<=9));
const f114=(h_)=>f69(h_,"6 krt. ♥ en 8-9 pt.: inviteren in je eigen kleur.",f65(h_,"♥",2));
const f115=(h_,T_=f110,zes_=f105)=>(zes_(h_) && (T_(h_)>=10));
const f116=(h_)=>f69(h_,"Met een 6 krt. en vanaf 10 pt. bied je de manche: partner heeft minstens 2 kaarten mee.",f65(h_,"♥",2));
const f117=(h_,M_="♠")=>((gelijk(h_.n(M_),4)) && (gelijk(h_.p,17)));
const f118=(h_,M_="♠")=>!((gelijk(h_.n(M_),4)) && (gelijk(h_.p,17)));
const f119=(h_,M_="♠")=>(f101(h_) && (5<=h_.n(M_) && h_.n(M_)<=6) && (h_.n(op({"♥":"♠","♠":"♥"},M_))<4));
const f120=(h_)=>(f119(h_) || ((gelijk(h_.p,15)) && (gelijk(h_.n("♠"),5)) && (h_.n(op({"♥":"♠","♠":"♥"},"♠"))<4) && (op(h_.q,1)<5)));
const f121=(h_,M_="♠")=>(gelijk(h_.n(M_),6));
const f122=(h_,zes_=f121)=>!waar(zes_(h_));
const f123=(h_,g_=f104)=>(f122(h_) && g_(h_));
const f124=(h_,M_="♠")=>((gelijk(h_.n(M_),5)) && (8<=h_.p && h_.p<=9));
const f125=(h_,M_="♠")=>((gelijk(h_.n(M_),5)) && (h_.p>=10));
const f126=(h_,M_="♠")=>f66(h_,M_,2);
const f127=(h_,T_=f126,zes_=f121)=>(zes_(h_) && (T_(h_)<=7));
const f128=(h_)=>f69(h_,"t/m 7 pt. was de transfer genoeg: je past.",f65(h_,"♠",2));
const f129=(h_,T_=f126,zes_=f121)=>(zes_(h_) && (8<=T_(h_) && T_(h_)<=9));
const f130=(h_)=>f69(h_,"6 krt. ♠ en 8-9 pt.: inviteren in je eigen kleur.",f65(h_,"♠",2));
const f131=(h_,T_=f126,zes_=f121)=>(zes_(h_) && (T_(h_)>=10));
const f132=(h_)=>f69(h_,"Met een 6 krt. en vanaf 10 pt. bied je de manche: partner heeft minstens 2 kaarten mee.",f65(h_,"♠",2));
const f133=(h_,s_)=>((h_.n(s_)>=3) && waar(snij(uniek(h_.k(s_)),uniek("AHV"))));
const f134=(h_)=>f133(h_,"♣");
const f135=(h_)=>!waar(f133(h_,"♣"));
const f136=(h_)=>f133(h_,"♦");
const f137=(h_)=>!waar(f133(h_,"♦"));
const f138=(h_)=>(gelijk(h_.H,5));
const f139=(h_)=>(gelijk(h_.S,5));
const f140=(h_)=>f1(h_);
const f141=(h_)=>(f101(h_) && (h_.p>=10) && f1(h_) && (max(h_.l)<6));
const f142=(h_)=>((gelijk(h_.H,4)) && (h_.S<4));
const f143=(h_)=>(gelijk(h_.S,h_.H) && gelijk(h_.H,4));
const f144=(h_)=>((20<=h_.p && h_.p<=22) && ((h_.bal && !((max(h_.S,h_.H)>=5) && (min(h_.S,h_.H)>=4))) || (waar(true) && f41(h_))));
const f145=(h_)=>((5<=h_.p && h_.p<=9) && (max(h_.S,h_.H)<5) && (max(h_.l)<((waar(true) && (h_.p<=7))?7:6)));
const f146=(h_)=>(waar(true) && (max(h_.l)>=6) && (h_.p>=8));
const f147=(h_)=>((h_.p<=11) && (som((()=>{const u=[];for(const x_ of h_.l)u.push((x_>=5));return u})())<=1) && ((h_.p<=9) || f146(h_)));
const f148=(h_)=>((h_.p<=4) && (max(h_.S,h_.H)<5) && (max(h_.D,h_.C)<6));
const f149=(h_)=>((h_.p>=5) && (max(h_.S,h_.H)<5) && (max(h_.D,h_.C)<((waar(true) && (h_.p<=7))?7:6)));
const f150=(h_)=>((h_.H>=5) && (h_.S<4) && !waar(f146(h_)));
const f151=(h_)=>((h_.S>=5) && (h_.H<4) && !waar(f146(h_)));
const f152=(h_)=>((h_.p<=4) && (max(h_.D,h_.C)>=6) && f3(h_));
const f153=(h_)=>((gelijk(h_.S,5)) && (gelijk(h_.H,4)) && (h_.p>=5));
const f154=(h_,s_="♦")=>((gelijk(h_.n(s_),6)) && (h_.p>=8) && alle((()=>{const u=[];for(const x_ of "♠♥")if((!gelijk(x_,s_)))u.push((h_.n(x_)<4));return u})()));
const f155=(h_,s_="♥")=>((gelijk(h_.n(s_),6)) && (h_.p>=8) && alle((()=>{const u=[];for(const x_ of "♠♥")if((!gelijk(x_,s_)))u.push((h_.n(x_)<4));return u})()));
const f156=(h_,s_="♠")=>((gelijk(h_.n(s_),6)) && (h_.p>=8) && alle((()=>{const u=[];for(const x_ of "♠♥")if((!gelijk(x_,s_)))u.push((h_.n(x_)<4));return u})()));
const f157=(h_)=>((gelijk(h_.C,6)) && f3(h_) && (h_.D<5));
const f158=(h_,e_=[f147,[["pas",f148,"0-4 pt. zonder lange kleur: passen."],["3♣",f149,"5-9 pt. zonder 5 krt. hoog: via 3♣. Direct 3SA zou 5 krt. ♠ en 4 krt. ♥ tonen."],["3♦",f150,"5+ krt. ♥: Jacoby op 3-niveau, met elke kracht."],["3♥",f151,"5+ krt. ♠: Jacoby op 3-niveau, met elke kracht."],["3♠",f152,"0-4 pt. met een 6 krt. ♣ of ♦: partner biedt 4♣, jij past of corrigeert naar 4♦."],["3SA",f153,"Precies 5 krt. ♠ en 4 krt. ♥ met 5-9 pt."],["4♣",f154,"6 krt. ♦ en 8+ pt.: sleminteresse. Met 4♣ laat je openaar ♦ zien."],["4♦",f155,"6 krt. ♥ en 8+ pt.: sleminteresse. Met 4♦ laat je openaar ♥ zien."],["4♥",f156,"6 krt. ♠ en 8+ pt.: sleminteresse. Met 4♥ laat je openaar ♠ zien."]]])=>(op(e_,0)(h_) || (f157(h_) && ((waar(true)?8:5)<=h_.p && h_.p<=9)));
const f159=(h_)=>(h_.bal && f3(h_) && (max(h_.D,h_.C)<=5));
const f160=(h_,f_=f158,vl_=f159)=>(f_(h_) || (vl_(h_) && (10<=h_.p && h_.p<=15)));
const f161=(h_,f_=f148,vl_=f159)=>(!(vl_(h_) && (h_.p>=10)) && f_(h_));
const f162=(h_,f_=f149,vl_=f159)=>(!(vl_(h_) && (h_.p>=10)) && f_(h_));
const f163=(h_,f_=f150,vl_=f159)=>(!(vl_(h_) && (h_.p>=10)) && f_(h_));
const f164=(h_,f_=f151,vl_=f159)=>(!(vl_(h_) && (h_.p>=10)) && f_(h_));
const f165=(h_,f_=f152,vl_=f159)=>(!(vl_(h_) && (h_.p>=10)) && f_(h_));
const f166=(h_,f_=f153,vl_=f159)=>(!(vl_(h_) && (h_.p>=10)) && f_(h_));
const f167=(h_,f_=f154,vl_=f159)=>(!(vl_(h_) && (h_.p>=10)) && f_(h_));
const f168=(h_,f_=f155,vl_=f159)=>(!(vl_(h_) && (h_.p>=10)) && f_(h_));
const f169=(h_,f_=f156,vl_=f159)=>(!(vl_(h_) && (h_.p>=10)) && f_(h_));
const f170=(h_)=>(f157(h_) && ((waar(true)?8:5)<=h_.p && h_.p<=9));
const f171=(h_,f_=f170,vl_=f159)=>(!(vl_(h_) && (h_.p>=10)) && f_(h_));
const f172=(h_)=>plus("6 krt. ♣: via 3♠. ",((h_.p>=8)?"Na 4♣ laat je met 4♥ je sleminteresse zien.":"Na 4♣ van openaar pas je."));
const f173=(h_,vl_=f159)=>(vl_(h_) && (10<=h_.p && h_.p<=11));
const f174=(h_,vl_=f159)=>(vl_(h_) && (h_.p>=12));
const f175=(h_)=>(h_.C>=6);
const f176=(h_)=>(h_.D>=6);
const f177=(h_,e_=[f152,[["pas",f175,"♣ is je lange kleur: passen."],["4♦",f176,"♦ is je lange kleur: corrigeren."]]])=>(op(e_,0)(h_) || (f157(h_) && ((waar(true)?8:5)<=h_.p && h_.p<=9)));
const f178=(h_)=>(f177(h_) || (f157(h_) && (8<=h_.p && h_.p<=15)));
const f179=(h_)=>((h_.C>=6) && (h_.p<=7));
const f180=(h_,k6_=f157)=>(k6_(h_) && (8<=h_.p && h_.p<=10));
const f181=(h_,k6_=f157)=>(k6_(h_) && (h_.p>=11));
const f182=(h_)=>((gelijk(h_.H,4)) && (gelijk(h_.p,22)));
const f183=(h_)=>!((gelijk(h_.H,4)) && (gelijk(h_.p,22)));
const f184=(h_)=>((h_.p<=18) && (max(h_.l)<=7));
const f185=(h_)=>(((4<=h_.H && h_.H<=5) || (waar(true) && (h_.H>=6) && (h_.p>=11))) && (h_.S<4) && (h_.p>=6) && !((h_.p>=12) && (h_.n("♦")>=5)));
const f186=(h_)=>plus("4+ krt. ♥ en 6+ pt.",((h_.H>=6)?" De sprong naar 2♥ is hooguit 10 pt.":(((gelijk("♣","♣")) && (h_.D>h_.H))?" Je ♦ zijn langer, maar onder 12 pt. gaat de hoge kleur voor (Walsh).":plus(plus(" Een hoge kleur gaat voor steun in ","♣")," of SA."))));
const f187=(h_)=>(((4<=h_.S && h_.S<=5) || (waar(true) && (h_.S>=6) && (h_.p>=11))) && (h_.H<4) && (h_.p>=6) && !((h_.p>=12) && (h_.n("♦")>=5)));
const f188=(h_)=>plus("4+ krt. ♠ en 6+ pt.",((h_.S>=6)?" De sprong naar 2♠ is hooguit 10 pt.":(((gelijk("♣","♣")) && (h_.D>h_.S))?" Je ♦ zijn langer, maar onder 12 pt. gaat de hoge kleur voor (Walsh).":plus(plus(" Een hoge kleur gaat voor steun in ","♣")," of SA."))));
const f189=(h_)=>((h_.H>=6) && (h_.S<4) && (6<=h_.p && h_.p<=(waar(true)?10:11)));
const f190=(h_)=>((h_.S>=6) && (h_.H<4) && (6<=h_.p && h_.p<=(waar(true)?10:11)));
const f191=(h_)=>((h_.p>=12) && (h_.D>=5) && (gelijk(max(h_.S,h_.H),4)) && (min(h_.S,h_.H)<4));
const f192=(h_)=>((h_.p>=16) && f3(h_));
const f193=(h_)=>((h_.D>=6) && f3(h_) && (6<=h_.p && h_.p<=11));
const f194=(h_)=>(f3(h_) && (h_.C>=4) && (6<=h_.p && h_.p<=10));
const f195=(h_)=>{var a_=f66(h_,"♣",((gelijk("♣","♣"))?2:4));var b_=((gelijk("♣","♣"))?f66(h_,"♣",3):a_);var vak_=((t_)=>((t_<=5)?0:((t_<=10)?1:((t_<=12)?2:3))));return ((gelijk(vak_(a_),vak_(b_)))?a_:(-1));};
const f196=(h_,m_="♣")=>(f3(h_) && (h_.n(m_)>=op({"♣":5,"♦":4},m_)));
const f197=(h_,T_=f195,st_=f196)=>(!waar(st_(h_)) || (6<=T_(h_) && T_(h_)<=10));
const f198=(h_,g_=f194)=>(f197(h_) && g_(h_));
const f199=(h_)=>(f3(h_) && h_.bal && (h_.C<=4) && (h_.D<=4) && (13<=h_.p && h_.p<=15));
const f200=(h_,o_="♦")=>((gelijk(h_.S,h_.H) && gelijk(h_.H,4)) && (h_.p>=6) && !((h_.p>=12) && (h_.n(o_)>=5)));
const f201=(h_)=>(f3(h_) && (6<=h_.p && h_.p<=10) && (4<=h_.D && h_.D<=5) && (h_.C<4));
const f202=(h_)=>(f3(h_) && h_.bal && (h_.C<=4) && (11<=h_.p && h_.p<=12));
const f203=(h_)=>((h_.p<=5) && (max(h_.l)<=5) && (op(h_.q,1)<5));
const f204=(h_)=>(f203(h_) && (h_.C<5) && f3(h_));
const f205=(h_)=>[h_.p," pt. is te weinig om te antwoorden: passen. Voor 1♦ heb je minstens 6 pt. nodig."].join('');
const f206=(h_,m_="♣")=>((h_.p<=5) && (gelijk(max(h_.S,h_.H),6)) && (op(h_.q,1)<5) && (h_.n(m_)<4));
const f207=(h_)=>[h_.p," pt. is te weinig om te antwoorden, ook met een 6 krt.: passen. De sprong naar 2♥ of 2♠ is 6-10 pt."].join('');
const f208=(h_)=>(h_.D<4);
const f209=(h_,T_=f195,st_=f196,ok_=f208)=>(st_(h_) && ok_(h_) && (11<=T_(h_) && T_(h_)<=12));
const f210=(h_)=>f69(h_,"5+ krt. ♣ en 11-12 pt.: de enkele verhoging is de sterke.",f65(h_,"♣",2));
const f211=(h_,T_=f195,st_=f196)=>(st_(h_) && (0<=T_(h_) && T_(h_)<=5));
const f212=(h_)=>f69(h_,"5+ krt. ♣ en 0-5 pt.: de sprong is de zwakke.",f65(h_,"♣",2));
const f213=(h_,x_="♦")=>((gelijk(h_.H,h_.n(x_)) && gelijk(h_.n(x_),5)) && (h_.p>=12));
const f214=(h_)=>(((4<=h_.H && h_.H<=5) || (waar(true) && (h_.H>=6) && (h_.p>=11))) && (h_.S<4) && (h_.p>=6) && !((h_.p>=12) && (h_.n("♣")>=5)));
const f215=(h_)=>plus("4+ krt. ♥ en 6+ pt.",((h_.H>=6)?" De sprong naar 2♥ is hooguit 10 pt.":(((gelijk("♦","♣")) && (h_.D>h_.H))?" Je ♦ zijn langer, maar onder 12 pt. gaat de hoge kleur voor (Walsh).":plus(plus(" Een hoge kleur gaat voor steun in ","♦")," of SA."))));
const f216=(h_)=>(((4<=h_.S && h_.S<=5) || (waar(true) && (h_.S>=6) && (h_.p>=11))) && (h_.H<4) && (h_.p>=6) && !((h_.p>=12) && (h_.n("♣")>=5)));
const f217=(h_)=>plus("4+ krt. ♠ en 6+ pt.",((h_.S>=6)?" De sprong naar 2♠ is hooguit 10 pt.":(((gelijk("♦","♣")) && (h_.D>h_.S))?" Je ♦ zijn langer, maar onder 12 pt. gaat de hoge kleur voor (Walsh).":plus(plus(" Een hoge kleur gaat voor steun in ","♦")," of SA."))));
const f218=(h_)=>((h_.C>=5) && f3(h_) && (h_.D<4) && (10<=h_.p && h_.p<=15));
const f219=(h_)=>((h_.C>=5) && (h_.p>=12) && (gelijk(max(h_.S,h_.H),4)) && (min(h_.S,h_.H)<4));
const f220=(h_)=>(f3(h_) && (h_.C<=5) && (6<=h_.p && h_.p<=10));
const f221=(h_)=>{var a_=f66(h_,"♦",((gelijk("♦","♣"))?2:4));var b_=((gelijk("♦","♣"))?f66(h_,"♦",3):a_);var vak_=((t_)=>((t_<=5)?0:((t_<=10)?1:((t_<=12)?2:3))));return ((gelijk(vak_(a_),vak_(b_)))?a_:(-1));};
const f222=(h_,m_="♦")=>(f3(h_) && (h_.n(m_)>=op({"♣":5,"♦":4},m_)));
const f223=(h_,T_=f221,st_=f222)=>(!waar(st_(h_)) || (6<=T_(h_) && T_(h_)<=10));
const f224=(h_,g_=f220)=>(f223(h_) && g_(h_));
const f225=(h_)=>(f3(h_) && h_.bal && (h_.D<4) && (h_.C<=4) && (11<=h_.p && h_.p<=12));
const f226=(h_)=>(f3(h_) && h_.bal && (h_.C<=4) && (h_.D<4) && (13<=h_.p && h_.p<=15));
const f227=(h_,o_="♣")=>((gelijk(h_.S,h_.H) && gelijk(h_.H,4)) && (h_.p>=6) && !((h_.p>=12) && (h_.n(o_)>=5)));
const f228=(h_)=>((h_.C>=6) && f3(h_) && (6<=h_.p && h_.p<=9));
const f229=(h_,m_="♦")=>((h_.p<=5) && (gelijk(max(h_.S,h_.H),6)) && (op(h_.q,1)<5) && (h_.n(m_)<4));
const f230=(h_)=>(h_.C<5);
const f231=(h_,T_=f221,st_=f222,ok_=f230)=>(st_(h_) && ok_(h_) && (11<=T_(h_) && T_(h_)<=12));
const f232=(h_)=>f69(h_,"4+ krt. ♦ en 11-12 pt.: de enkele verhoging is de sterke.",f65(h_,"♦",4));
const f233=(h_,T_=f221,st_=f222)=>(st_(h_) && (0<=T_(h_) && T_(h_)<=5));
const f234=(h_)=>f69(h_,"4+ krt. ♦ en 0-5 pt.: de sprong is de zwakke.",f65(h_,"♦",4));
const f235=(h_,x_="♣")=>((gelijk(h_.H,h_.n(x_)) && gelijk(h_.n(x_),5)) && (h_.p>=12));
const f236=(h_)=>((h_.p>=12) && (max(h_.S,h_.H)<=4) && (h_.C>=4) && (h_.C>h_.D) && !waar(f42(h_)));
const f237=(h_)=>(f236(h_) && (h_.p<=15));
const f238=(h_)=>{return !((gelijk(h_.D,h_.C) && h_.C>=4) || ((gelijk(h_.p,19)) && h_.bal && (h_.D<4)));};
const f239=(h_,f_=f237)=>(f238(h_) && f_(h_));
const f240=(k_)=>{var n_=min(3,len(k_));var t_=((len(k_)>=3)?uniek(k_.slice(undefined,3)):uniek(k_));if((n_>=3)){return (3-len(snij(t_,uniek("AHV"))));}if((gelijk(n_,2))){return (2-len(snij(t_,uniek("AH"))));}return ((zit(k_,["","A"]))?0:1);};
const f241=(h_,kw_)=>{var M_=((h_.S>h_.H)?"♠":"♥");var nodig_=(waar(kw_)?7:6);var zij_=(()=>{const u=[];for(const s_ of "♠♥♦♣")if((!gelijk(s_,M_)))u.push(h_.k(s_));return u})();var zeker_=plus((7-f240(h_.k(M_))),som((()=>{const u=[];for(const k_ of zij_)u.push(((zit("A",k_))?((zit("H",k_))?2:1):0));return u})()));var kans_=som((()=>{const u=[];for(const k_ of zij_)u.push(((len(k_)>1) && ((zit("H",k_)) || (zit("V",k_)))));return u})());return ((zeker_>=nodig_)?plus("3",M_):((plus(zeker_,kans_)<nodig_)?"pas":null));};
const f242=(h_,kw_)=>{var [p_,S_,H_,D_,C_]=[h_.p,h_.S,h_.H,h_.D,h_.C];if((waar(true) && (gelijk(max(S_,H_),6)) && ((min(S_,H_)>=4) || (gelijk(max(D_,C_),5))) && (p_<=11) && (plus(plus(p_,op(h_.q,0)),op(h_.q,1))>=20) && !waar(h_.r20))){return null;}if((waar(true) && (gelijk(max(S_,H_),7)) && (gelijk(h_.q,[7,2,2,2])) && (gelijk(p_,10)))){return f241(h_,kw_);}if((waar(true) && (gelijk(max(S_,H_),6)) && (gelijk(min(S_,H_),4)) && (gelijk(p_,9)))){return "2♦";}if((waar(true) && (gelijk(max(S_,H_),6)) && (gelijk(max(D_,C_),5)) && (gelijk(p_,9)))){return ((S_>H_)?"1♠":"1♥");}if((waar(true) && (gelijk(max(S_,H_),7)) && (min(S_,H_)<4) && (max(D_,C_)<5) && (5<=p_ && p_<=9) && !waar(h_.r20))){return f241(h_,kw_);}if((waar(true) && (max(S_,H_)>=7))){if(((gelijk(max(S_,H_),7)) && (min(S_,H_)<4) && (max(D_,C_)<5) && (9<=p_ && p_<=11))){if(waar(h_.r20)){return ((S_>H_)?"1♠":"1♥");}if((!waar(kw_) && !waar(true))){return ((S_>H_)?"3♠":"3♥");}}return null;}if(((6<=p_ && p_<=10) && (S_>=4) && (H_>=4) && (plus(S_,H_)<=9))){return "2♣";}if(((max(S_,H_)>=6) && (min(S_,H_)<4) && (9<=p_ && p_<=11) && (max(D_,C_)<5))){return "2♦";}if(((max(h_.l)>=7) || (p_>22) || (zit(p_,[18,19])))){return null;}if(waar(f42(h_))){return "1SA";}if(waar(f144(h_))){return "2SA";}if((p_>=20)){return null;}if(((p_>=12) || ((p_>=10) && h_.r20))){if((max(S_,H_)>=5)){return ((gelijk(S_,H_))?(waar(true)?"1♠":null):((S_>H_)?"1♠":"1♥"));}if(((D_>=4) && ((D_>C_) || (waar(true) && (gelijk(D_,C_)))))){return "1♦";}if((C_>D_)){return "1♣";}return null;}if(((max(S_,H_)>=5) && (min(S_,H_)<4) && (max(D_,C_)<5))){var M_=((S_>H_)?"♠":"♥");if((gelijk(max(S_,H_),5))){return (waar((waar(kw_)?(10<=p_ && p_<=11):(6<=p_ && p_<=11)))?plus("2",M_):((p_<=9)?"pas":null));}if((p_<=8)){return ((!waar(kw_) && (p_>=6))?plus("2",M_):((waar(kw_) || (p_<=3))?"pas":null));}return null;}if(((p_<=9) && (max(h_.l)<=5) && (max(S_,H_)<5))){return "pas";}return null;};
const f243=(h_,kw_)=>{if(((zit(h_.p,[18,19])) && (max(h_.l)<7) && (op(h_.q,1)<6))){if(((h_.bal && (gelijk(h_.p,19)) && (h_.D<4) && (max(h_.S,h_.H)<5)) || (true && (gelijk(h_.p,19)) && f41(h_) && (gelijk(h_.C,6))))){return "2SA";}if((max(h_.S,h_.H)>=5)){return ((gelijk(h_.S,h_.H))?(waar(true)?"1♠":null):((h_.S>h_.H)?"1♠":"1♥"));}return (((h_.D>=4) && ((h_.D>h_.C) || (true && (gelijk(h_.D,h_.C)))))?"1♦":((h_.C>h_.D)?"1♣":null));}return f242(h_,kw_);};
const f244=(h_,m_)=>{return ((!zit(f243(h_,0),["1SA","2SA"])) && !((gelijk(m_,"♣")) && (gelijk(h_.D,h_.C) && h_.C>=4)));};
const f245=(h_,f_=f239,m_="♣")=>(f244(h_,m_) && f_(h_));
const f246=(h_,f_=f245,m_="♣")=>(f_(h_) || ((10<=h_.p && h_.p<=11) && (min(h_.l)<=1) && (gelijk(f243(h_,0),plus("1",m_)))));
const f247=(h_)=>som((()=>{const u=[];for(const k_ of h_.h)u.push((zit(k_,["H","V","B"])));return u})());
const f248=(h_)=>{return ((h_.p>=12) || !waar(f247(h_)) || h_.r20 || (plus(plus(h_.p,op(h_.q,0)),op(h_.q,1))<20));};
const f249=(h_,f_=f246)=>(f248(h_) && f_(h_));
const f250=(h_)=>(h_.bal && (h_.p<=13) && h_.st("♥") && h_.st("♠"));
const f251=(h_)=>(h_.st("♦") && (h_.nost("♥") || h_.nost("♠")) && (min(h_.l)>=2));
const f252=(h_)=>(h_.st("♥") && alle((()=>{const u=[];for(const y_ of "♦♠")u.push(h_.nost(y_));return u})()) && (min(h_.l)>=2) && (h_.p<=15));
const f253=(h_)=>(h_.st("♠") && alle((()=>{const u=[];for(const y_ of "♦♥")u.push(h_.nost(y_));return u})()) && (min(h_.l)>=2) && (h_.p<=15));
const f254=(h_,m_="♣",n_=5)=>f66(h_,m_,n_);
const f255=(h_,s_="♦",T_=f254,m_="♣")=>((h_.n(s_)<=1) && (14<=T_(h_) && T_(h_)<=15) && (max(h_.S,h_.H)<=4) && ((gelijk(m_,"♣")) || (h_.C<4)));
const f256=(h_,s_="♦",m_="♣",n_=5)=>f69(h_,["Met 14-15 pt. en een singleton of renonce ",s_," is het 3",s_,": splinter."].join(''),f65(h_,m_,n_));
const f257=(h_,s_="♥",T_=f254,m_="♣")=>((h_.n(s_)<=1) && (14<=T_(h_) && T_(h_)<=15) && (max(h_.S,h_.H)<=4) && ((gelijk(m_,"♣")) || (h_.C<4)));
const f258=(h_,s_="♥",m_="♣",n_=5)=>f69(h_,["Met 14-15 pt. en een singleton of renonce ",s_," is het 3",s_,": splinter."].join(''),f65(h_,m_,n_));
const f259=(h_,s_="♠",T_=f254,m_="♣")=>((h_.n(s_)<=1) && (14<=T_(h_) && T_(h_)<=15) && (max(h_.S,h_.H)<=4) && ((gelijk(m_,"♣")) || (h_.C<4)));
const f260=(h_,s_="♠",m_="♣",n_=5)=>f69(h_,["Met 14-15 pt. en een singleton of renonce ",s_," is het 3",s_,": splinter."].join(''),f65(h_,m_,n_));
const f261=(h_)=>((h_.p>=12) && (max(h_.S,h_.H)<=4) && (h_.D>=4) && ((h_.D>h_.C) || (waar(true) && (gelijk(h_.D,h_.C)))) && !waar(f42(h_)));
const f262=(h_)=>(f261(h_) && (h_.p<=15));
const f263=(h_,f_=f262,m_="♦")=>(f244(h_,m_) && f_(h_));
const f264=(h_,f_=f263,m_="♦")=>(f_(h_) || ((10<=h_.p && h_.p<=11) && (min(h_.l)<=1) && (gelijk(f243(h_,0),plus("1",m_)))));
const f265=(h_,f_=f264)=>(f248(h_) && f_(h_));
const f266=(h_)=>(h_.st("♥") && h_.nost("♠") && (min(h_.l)>=2) && (h_.C<4));
const f267=(h_)=>(h_.st("♠") && h_.nost("♥") && (min(h_.l)>=2) && (h_.C<4));
const f268=(h_,m_="♦",n_=4)=>f66(h_,m_,n_);
const f269=(h_,s_="♥",T_=f268,m_="♦")=>((h_.n(s_)<=1) && (14<=T_(h_) && T_(h_)<=15) && (max(h_.S,h_.H)<=4) && ((gelijk(m_,"♣")) || (h_.C<4)));
const f270=(h_,s_="♥",m_="♦",n_=4)=>f69(h_,["Met 14-15 pt. en een singleton of renonce ",s_," is het 3",s_,": splinter."].join(''),f65(h_,m_,n_));
const f271=(h_,s_="♠",T_=f268,m_="♦")=>((h_.n(s_)<=1) && (14<=T_(h_) && T_(h_)<=15) && (max(h_.S,h_.H)<=4) && ((gelijk(m_,"♣")) || (h_.C<4)));
const f272=(h_,s_="♠",m_="♦",n_=4)=>f69(h_,["Met 14-15 pt. en een singleton of renonce ",s_," is het 3",s_,": splinter."].join(''),f65(h_,m_,n_));
const f273=(h_)=>(max(h_.l)<=7);
const f274=(h_)=>((h_.n("♣")>=4) && (h_.n("♦")<4) && (((gelijk(h_.n("♠"),4)) && (h_.n("♥")<3) && ((waar(true)?10:11)<=h_.p && h_.p<=17)) || ((gelijk(h_.n("♥"),3)) && (11<=h_.p && h_.p<=12) && (h_.n("♠")<4)) || ((h_.n("♥")>=3) && (16<=h_.p && h_.p<=19) && (h_.n("♠")<4)) || ((h_.n("♣")>=6) && (12<=h_.p && h_.p<=17) && (h_.n("♥")<3) && (h_.n("♠")<4))));
const f275=(h_,f_=f274,M_="♥")=>((h_.n(M_)<3) && f_(h_));
const f276=(h_)=>{if((h_.n("♥")>=3)){return ["Fit in ","♥"," met ",((h_.p<=12)?plus(plus(plus("11-12 pt.: eerst 2","♣"),", later 3"),"♥"):plus(plus(plus("16-19 pt.: eerst 2","♣"),", later 4"),"♥")),"."].join('');}if((gelijk(h_.n("♠"),4))){return ["4 krt. ","♣"," en 4 krt. ","♠"," met 10+ pt.: relay, op zoek naar een fit in ","♠","."].join('');}return ["6+ krt. ","♣"," en 12+ pt.: eerst 2","♣",", later herhaal je de kleur."].join('');};
const f277=(h_)=>((h_.n("♦")>=4) && (h_.n("♣")<4) && (((gelijk(h_.n("♠"),4)) && (h_.n("♥")<3) && ((waar(true)?10:11)<=h_.p && h_.p<=17)) || ((gelijk(h_.n("♥"),3)) && (11<=h_.p && h_.p<=12) && (h_.n("♠")<4)) || ((h_.n("♥")>=3) && (16<=h_.p && h_.p<=19) && (h_.n("♠")<4)) || ((h_.n("♦")>=6) && (12<=h_.p && h_.p<=17) && (h_.n("♥")<3) && (h_.n("♠")<4))));
const f278=(h_,f_=f277,M_="♥")=>((h_.n(M_)<3) && f_(h_));
const f279=(h_)=>{if((h_.n("♥")>=3)){return ["Fit in ","♥"," met ",((h_.p<=12)?plus(plus(plus("11-12 pt.: eerst 2","♦"),", later 3"),"♥"):plus(plus(plus("16-19 pt.: eerst 2","♦"),", later 4"),"♥")),"."].join('');}if((gelijk(h_.n("♠"),4))){return ["4 krt. ","♦"," en 4 krt. ","♠"," met 10+ pt.: relay, op zoek naar een fit in ","♠","."].join('');}return ["6+ krt. ","♦"," en 12+ pt.: eerst 2","♦",", later herhaal je de kleur."].join('');};
const f280=(h_,M_="♥",o_="♠")=>((h_.n(M_)<3) && (h_.n(o_)<4) && (11<=h_.p && h_.p<=12) && h_.bal);
const f281=(h_,M_="♥",o_="♠")=>((h_.n(M_)<3) && (h_.n(o_)<4) && (13<=h_.p && h_.p<=15) && h_.bal);
const f282=(h_,M_="♥",o_="♠",m_="♣")=>((h_.n(M_)<3) && (h_.n(o_)<4) && (h_.n(m_)>=6) && (8<=h_.p && h_.p<=11));
const f283=(h_,M_="♥",o_="♠",m_="♦")=>((h_.n(M_)<3) && (h_.n(o_)<4) && (h_.n(m_)>=6) && (8<=h_.p && h_.p<=11));
const f284=(h_)=>((h_.H<3) && (h_.S>=4) && (6<=h_.p && h_.p<=9));
const f285=(h_)=>((h_.H<3) && (h_.S>=5) && ((waar(true)?10:11)<=h_.p && h_.p<=15) && (max(h_.D,h_.C)<5));
const f286=(h_)=>((h_.H<3) && (h_.S<4) && (max(h_.D,h_.C)<6) && (6<=h_.p && h_.p<=10));
const f287=(h_,M_="♥")=>f66(h_,M_,5);
const f288=(h_,M_="♥",T_=f287)=>((h_.n(M_)>=3) && (6<=T_(h_) && T_(h_)<=10));
const f289=(h_)=>f69(h_,"Steun in ♥ met 6-10 pt.: 2♥.",f65(h_,"♥",5));
const f290=(h_,M_="♥",T_=f287)=>((h_.n(M_)>=3) && (13<=T_(h_) && T_(h_)<=15));
const f291=(h_)=>f69(h_,"Met steun en 13-15 pt. bied je direct de manche.",f65(h_,"♥",5));
const f292=(h_,M_="♥",m_="♣",x_="♦",o_="♠",T_=f287)=>((h_.n(M_)>=3) && (h_.n(m_)>=4) && (h_.n(x_)<4) && (h_.n(o_)<4) && ((11<=T_(h_) && T_(h_)<=12) || (16<=T_(h_) && T_(h_)<=19)));
const f293=(h_,M_="♥",m_="♣",T_=f287)=>f69(h_,((T_(h_)<=12)?["Met steun en 11-12 pt. bied je eerst 2",m_," en daarna 3",M_,"."].join(''):["Met steun en 16-19 pt. bied je eerst 2",m_," en daarna 4",M_,"."].join('')),f65(h_,M_,5));
const f294=(h_,M_="♥",m_="♦",x_="♣",o_="♠",T_=f287)=>((h_.n(M_)>=3) && (h_.n(m_)>=4) && (h_.n(x_)<4) && (h_.n(o_)<4) && ((11<=T_(h_) && T_(h_)<=12) || (16<=T_(h_) && T_(h_)<=19)));
const f295=(h_,M_="♥",m_="♦",T_=f287)=>f69(h_,((T_(h_)<=12)?["Met steun en 11-12 pt. bied je eerst 2",m_," en daarna 3",M_,"."].join(''):["Met steun en 16-19 pt. bied je eerst 2",m_," en daarna 4",M_,"."].join('')),f65(h_,M_,5));
const f296=(h_,M_="♥",T_=f287)=>((h_.n(M_)>=4) && (T_(h_)<=5));
const f297=(h_)=>f69(h_,"4+ krt. ♥ en 0-5 pt.: preëmptief.",f65(h_,"♥",5));
const f298=(h_,M_="♥",m_="♣",x_="♦",o_="♠",T_=f287)=>((h_.n(M_)>=3) && (h_.n(m_)>=4) && (h_.n(x_)<4) && (h_.n(o_)<4) && (T_(h_)>=20));
const f299=(h_)=>f69(h_,"Met steun en 20+ pt. bied je eerst 2♣. Daarna vraag je azen met 4SA.",f65(h_,"♥",5));
const f300=(h_,M_="♥",m_="♦",x_="♣",o_="♠",T_=f287)=>((h_.n(M_)>=3) && (h_.n(m_)>=4) && (h_.n(x_)<4) && (h_.n(o_)<4) && (T_(h_)>=20));
const f301=(h_)=>f69(h_,"Met steun en 20+ pt. bied je eerst 2♦. Daarna vraag je azen met 4SA.",f65(h_,"♥",5));
const f302=(h_)=>((h_.n("♣")>=4) && (h_.n("♦")<4) && (((gelijk(h_.n("♥"),4)) && (h_.n("♠")<3) && ((waar(true)?10:11)<=h_.p && h_.p<=17)) || ((gelijk(h_.n("♠"),3)) && (11<=h_.p && h_.p<=12) && (h_.n("♥")<4)) || ((h_.n("♠")>=3) && (16<=h_.p && h_.p<=19) && (h_.n("♥")<4)) || ((h_.n("♣")>=6) && (12<=h_.p && h_.p<=17) && (h_.n("♠")<3) && (h_.n("♥")<4))));
const f303=(h_,f_=f302,M_="♠")=>((h_.n(M_)<3) && f_(h_));
const f304=(h_)=>{if((h_.n("♠")>=3)){return ["Fit in ","♠"," met ",((h_.p<=12)?plus(plus(plus("11-12 pt.: eerst 2","♣"),", later 3"),"♠"):plus(plus(plus("16-19 pt.: eerst 2","♣"),", later 4"),"♠")),"."].join('');}if((gelijk(h_.n("♥"),4))){return ["4 krt. ","♣"," en 4 krt. ","♥"," met 10+ pt.: relay, op zoek naar een fit in ","♥","."].join('');}return ["6+ krt. ","♣"," en 12+ pt.: eerst 2","♣",", later herhaal je de kleur."].join('');};
const f305=(h_)=>((h_.n("♦")>=4) && (h_.n("♣")<4) && (((gelijk(h_.n("♥"),4)) && (h_.n("♠")<3) && ((waar(true)?10:11)<=h_.p && h_.p<=17)) || ((gelijk(h_.n("♠"),3)) && (11<=h_.p && h_.p<=12) && (h_.n("♥")<4)) || ((h_.n("♠")>=3) && (16<=h_.p && h_.p<=19) && (h_.n("♥")<4)) || ((h_.n("♦")>=6) && (12<=h_.p && h_.p<=17) && (h_.n("♠")<3) && (h_.n("♥")<4))));
const f306=(h_,f_=f305,M_="♠")=>((h_.n(M_)<3) && f_(h_));
const f307=(h_)=>{if((h_.n("♠")>=3)){return ["Fit in ","♠"," met ",((h_.p<=12)?plus(plus(plus("11-12 pt.: eerst 2","♦"),", later 3"),"♠"):plus(plus(plus("16-19 pt.: eerst 2","♦"),", later 4"),"♠")),"."].join('');}if((gelijk(h_.n("♥"),4))){return ["4 krt. ","♦"," en 4 krt. ","♥"," met 10+ pt.: relay, op zoek naar een fit in ","♥","."].join('');}return ["6+ krt. ","♦"," en 12+ pt.: eerst 2","♦",", later herhaal je de kleur."].join('');};
const f308=(h_,M_="♠",o_="♥")=>((h_.n(M_)<3) && (h_.n(o_)<4) && (11<=h_.p && h_.p<=12) && h_.bal);
const f309=(h_,M_="♠",o_="♥")=>((h_.n(M_)<3) && (h_.n(o_)<4) && (13<=h_.p && h_.p<=15) && h_.bal);
const f310=(h_,M_="♠",o_="♥",m_="♣")=>((h_.n(M_)<3) && (h_.n(o_)<4) && (h_.n(m_)>=6) && (8<=h_.p && h_.p<=11));
const f311=(h_,M_="♠",o_="♥",m_="♦")=>((h_.n(M_)<3) && (h_.n(o_)<4) && (h_.n(m_)>=6) && (8<=h_.p && h_.p<=11));
const f312=(h_)=>((h_.S<3) && (h_.H<=5) && (max(h_.D,h_.C)<6) && (6<=h_.p && h_.p<=10) && !(waar(true) && (gelijk(h_.p,10)) && (gelijk(h_.H,4))));
const f313=(h_)=>((h_.S<3) && (gelijk(h_.H,6)) && (max(h_.D,h_.C)<5) && (8<=h_.p && h_.p<=9));
const f314=(h_)=>((h_.S<3) && (h_.H>=5) && (10<=h_.p && h_.p<=15) && (max(h_.D,h_.C)<5));
const f315=(h_)=>[h_.H," krt. ♥, 10+ pt. en geen fit in ♠."].join('');
const f316=(h_,M_="♠")=>f66(h_,M_,5);
const f317=(h_,M_="♠",T_=f316)=>((h_.n(M_)>=3) && (6<=T_(h_) && T_(h_)<=10));
const f318=(h_)=>f69(h_,"Steun in ♠ met 6-10 pt.: 2♠.",f65(h_,"♠",5));
const f319=(h_,M_="♠",T_=f316)=>((h_.n(M_)>=3) && (13<=T_(h_) && T_(h_)<=15));
const f320=(h_)=>f69(h_,"Met steun en 13-15 pt. bied je direct de manche.",f65(h_,"♠",5));
const f321=(h_,M_="♠",m_="♣",x_="♦",o_="♥",T_=f316)=>((h_.n(M_)>=3) && (h_.n(m_)>=4) && (h_.n(x_)<4) && (h_.n(o_)<4) && ((11<=T_(h_) && T_(h_)<=12) || (16<=T_(h_) && T_(h_)<=19)));
const f322=(h_,M_="♠",m_="♣",T_=f316)=>f69(h_,((T_(h_)<=12)?["Met steun en 11-12 pt. bied je eerst 2",m_," en daarna 3",M_,"."].join(''):["Met steun en 16-19 pt. bied je eerst 2",m_," en daarna 4",M_,"."].join('')),f65(h_,M_,5));
const f323=(h_,M_="♠",m_="♦",x_="♣",o_="♥",T_=f316)=>((h_.n(M_)>=3) && (h_.n(m_)>=4) && (h_.n(x_)<4) && (h_.n(o_)<4) && ((11<=T_(h_) && T_(h_)<=12) || (16<=T_(h_) && T_(h_)<=19)));
const f324=(h_,M_="♠",m_="♦",T_=f316)=>f69(h_,((T_(h_)<=12)?["Met steun en 11-12 pt. bied je eerst 2",m_," en daarna 3",M_,"."].join(''):["Met steun en 16-19 pt. bied je eerst 2",m_," en daarna 4",M_,"."].join('')),f65(h_,M_,5));
const f325=(h_,M_="♠",T_=f316)=>((h_.n(M_)>=4) && (T_(h_)<=5));
const f326=(h_)=>f69(h_,"4+ krt. ♠ en 0-5 pt.: preëmptief.",f65(h_,"♠",5));
const f327=(h_,M_="♠",m_="♣",x_="♦",o_="♥",T_=f316)=>((h_.n(M_)>=3) && (h_.n(m_)>=4) && (h_.n(x_)<4) && (h_.n(o_)<4) && (T_(h_)>=20));
const f328=(h_)=>f69(h_,"Met steun en 20+ pt. bied je eerst 2♣. Daarna vraag je azen met 4SA.",f65(h_,"♠",5));
const f329=(h_,M_="♠",m_="♦",x_="♣",o_="♥",T_=f316)=>((h_.n(M_)>=3) && (h_.n(m_)>=4) && (h_.n(x_)<4) && (h_.n(o_)<4) && (T_(h_)>=20));
const f330=(h_)=>f69(h_,"Met steun en 20+ pt. bied je eerst 2♦. Daarna vraag je azen met 4SA.",f65(h_,"♠",5));
const f331=(h_,M_="♥",o_="♠")=>((h_.n(M_)>=5) && (h_.n(o_)<5) && (h_.r20 || (h_.p>=12)) && (h_.p>=10) && !waar(f42(h_)) && !((h_.n(M_)>=6) && (h_.p<=11)));
const f332=(h_,f_=f331)=>(f248(h_) && f_(h_));
const f333=(h_,M_="♥")=>f66(h_,M_,3);
const f334=(h_,T_=f333)=>(T_(h_)<=13);
const f335=(h_)=>f69(h_,"T/m 13 pt. is er geen manche in zicht: passen.",f65(h_,"♥",3));
const f336=(h_,T_=f333)=>(gelijk(T_(h_),14));
const f337=(h_)=>f69(h_,"Met 14 pt. bied je 3♥.",f65(h_,"♥",3));
const f338=(h_,L_="♠♣♦")=>(()=>{const u=[];for(const s_ of L_)if(((h_.n(s_)>=3) && (f240(h_.k(s_))>=2)))u.push(s_);return u})();
const f339=(h_,alle_=f338)=>{var l_=alle_(h_);var m_=max(plus((()=>{const u=[];for(const s_ of l_)u.push(h_.n(s_));return u})(),[0]));return (()=>{const u=[];for(const s_ of l_)if((gelijk(h_.n(s_),m_)))u.push(s_);return u})().slice(undefined,1);};
const f340=(h_,T_=f333,ts_=f339)=>((15<=T_(h_) && T_(h_)<=17) && !waar(ts_(h_)));
const f341=(h_)=>f69(h_,"Met 15-17 pt. en geen kleur waarin je hulp nodig hebt is het 2SA: de generieke trial.",f65(h_,"♥",3));
const f342=(h_,T_=f333,ts_=f339,s_="♣")=>((15<=T_(h_) && T_(h_)<=17) && (gelijk(ts_(h_),[s_])));
const f343=(h_,s_="♣",alle_=f338,M_="♥")=>f69(h_,((gelijk(len(alle_(h_)),1))?["Met 15-17 pt. en 2 of 3 verliezers in ",s_," vraag je daar om hulp."].join(''):plus("Met 15-17 pt. vraag je om hulp. Dat kan in meer kleuren: neem je langste",((gelijk(len((()=>{const u=[];for(const x_ of alle_(h_))if((gelijk(h_.n(x_),h_.n(s_))))u.push(x_);return u})()),1))?[", dus ",s_,"."].join(''):[", en bij gelijke lengte het laagste bod, dus ",s_,"."].join('')))),f65(h_,M_,3));
const f344=(h_,T_=f333,ts_=f339,s_="♦")=>((15<=T_(h_) && T_(h_)<=17) && (gelijk(ts_(h_),[s_])));
const f345=(h_,s_="♦",alle_=f338,M_="♥")=>f69(h_,((gelijk(len(alle_(h_)),1))?["Met 15-17 pt. en 2 of 3 verliezers in ",s_," vraag je daar om hulp."].join(''):plus("Met 15-17 pt. vraag je om hulp. Dat kan in meer kleuren: neem je langste",((gelijk(len((()=>{const u=[];for(const x_ of alle_(h_))if((gelijk(h_.n(x_),h_.n(s_))))u.push(x_);return u})()),1))?[", dus ",s_,"."].join(''):[", en bij gelijke lengte het laagste bod, dus ",s_,"."].join('')))),f65(h_,M_,3));
const f346=(h_,T_=f333,ts_=f339,s_="♠")=>((15<=T_(h_) && T_(h_)<=17) && (gelijk(ts_(h_),[s_])));
const f347=(h_,s_="♠",alle_=f338,M_="♥")=>f69(h_,((gelijk(len(alle_(h_)),1))?["Met 15-17 pt. en 2 of 3 verliezers in ",s_," vraag je daar om hulp."].join(''):plus("Met 15-17 pt. vraag je om hulp. Dat kan in meer kleuren: neem je langste",((gelijk(len((()=>{const u=[];for(const x_ of alle_(h_))if((gelijk(h_.n(x_),h_.n(s_))))u.push(x_);return u})()),1))?[", dus ",s_,"."].join(''):[", en bij gelijke lengte het laagste bod, dus ",s_,"."].join('')))),f65(h_,M_,3));
const f348=(h_,T_=f333)=>(T_(h_)>=18);
const f349=(h_)=>f69(h_,"Vanaf 18 pt. bied je meteen 4♥.",f65(h_,"♥",3));
const f350=(h_,M_="♥",A_=f287)=>((h_.n(M_)>=3) && (6<=A_(h_) && A_(h_)<=10));
const f351=(h_,A_=f287)=>(A_(h_)<=8);
const f352=(h_)=>f69(h_,"6-8 pt. is een minimum: afzwaaien.",f65(h_,"♥",5));
const f353=(h_,A_=f287)=>(A_(h_)>=9);
const f354=(h_)=>f69(h_,"Vanaf 9 pt. heb je een maximum: de manche.",f65(h_,"♥",5));
const f355=(h_,s_="♣")=>(f240(h_.k(s_))<=1);
const f356=(h_,s_="♣",A_=f287)=>((gelijk(f240(h_.k(s_)),2)) && (A_(h_)>=9));
const f357=(h_)=>f69(h_,"Twee verliezers in ♣, maar vanaf 9 pt. heb je een maximum: toch de manche.",f65(h_,"♥",5));
const f358=(h_,s_="♣",A_=f287)=>((gelijk(f240(h_.k(s_)),2)) && (A_(h_)<=8));
const f359=(h_)=>f69(h_,"Twee verliezers in ♣ en 6-8 pt. is een minimum: niet verder.",f65(h_,"♥",5));
const f360=(h_,s_="♦")=>(f240(h_.k(s_))<=1);
const f361=(h_,s_="♦",A_=f287)=>((gelijk(f240(h_.k(s_)),2)) && (A_(h_)>=9));
const f362=(h_)=>f69(h_,"Twee verliezers in ♦, maar vanaf 9 pt. heb je een maximum: toch de manche.",f65(h_,"♥",5));
const f363=(h_,s_="♦",A_=f287)=>((gelijk(f240(h_.k(s_)),2)) && (A_(h_)<=8));
const f364=(h_)=>f69(h_,"Twee verliezers in ♦ en 6-8 pt. is een minimum: niet verder.",f65(h_,"♥",5));
const f365=(h_,s_="♠")=>(f240(h_.k(s_))<=1);
const f366=(h_,s_="♠",A_=f287)=>((gelijk(f240(h_.k(s_)),2)) && (A_(h_)>=9));
const f367=(h_)=>f69(h_,"Twee verliezers in ♠, maar vanaf 9 pt. heb je een maximum: toch de manche.",f65(h_,"♥",5));
const f368=(h_,s_="♠",A_=f287)=>((gelijk(f240(h_.k(s_)),2)) && (A_(h_)<=8));
const f369=(h_)=>f69(h_,"Twee verliezers in ♠ en 6-8 pt. is een minimum: niet verder.",f65(h_,"♥",5));
const f370=(h_,M_="♠",o_="♥")=>((h_.n(M_)>=5) && (h_.n(o_)<5) && (h_.r20 || (h_.p>=12)) && (h_.p>=10) && !waar(f42(h_)) && !((h_.n(M_)>=6) && (h_.p<=11)));
const f371=(h_,f_=f370)=>(f248(h_) && f_(h_));
const f372=(h_,M_="♠")=>f66(h_,M_,3);
const f373=(h_,T_=f372)=>(T_(h_)<=13);
const f374=(h_)=>f69(h_,"T/m 13 pt. is er geen manche in zicht: passen.",f65(h_,"♠",3));
const f375=(h_,T_=f372)=>(gelijk(T_(h_),14));
const f376=(h_)=>f69(h_,"Met 14 pt. bied je 3♠.",f65(h_,"♠",3));
const f377=(h_,L_="♣♦♥")=>(()=>{const u=[];for(const s_ of L_)if(((h_.n(s_)>=3) && (f240(h_.k(s_))>=2)))u.push(s_);return u})();
const f378=(h_,alle_=f377)=>{var l_=alle_(h_);var m_=max(plus((()=>{const u=[];for(const s_ of l_)u.push(h_.n(s_));return u})(),[0]));return (()=>{const u=[];for(const s_ of l_)if((gelijk(h_.n(s_),m_)))u.push(s_);return u})().slice(undefined,1);};
const f379=(h_,T_=f372,ts_=f378)=>((15<=T_(h_) && T_(h_)<=17) && !waar(ts_(h_)));
const f380=(h_)=>f69(h_,"Met 15-17 pt. en geen kleur waarin je hulp nodig hebt is het 2SA: de generieke trial.",f65(h_,"♠",3));
const f381=(h_,T_=f372,ts_=f378,s_="♣")=>((15<=T_(h_) && T_(h_)<=17) && (gelijk(ts_(h_),[s_])));
const f382=(h_,s_="♣",alle_=f377,M_="♠")=>f69(h_,((gelijk(len(alle_(h_)),1))?["Met 15-17 pt. en 2 of 3 verliezers in ",s_," vraag je daar om hulp."].join(''):plus("Met 15-17 pt. vraag je om hulp. Dat kan in meer kleuren: neem je langste",((gelijk(len((()=>{const u=[];for(const x_ of alle_(h_))if((gelijk(h_.n(x_),h_.n(s_))))u.push(x_);return u})()),1))?[", dus ",s_,"."].join(''):[", en bij gelijke lengte het laagste bod, dus ",s_,"."].join('')))),f65(h_,M_,3));
const f383=(h_,T_=f372,ts_=f378,s_="♦")=>((15<=T_(h_) && T_(h_)<=17) && (gelijk(ts_(h_),[s_])));
const f384=(h_,s_="♦",alle_=f377,M_="♠")=>f69(h_,((gelijk(len(alle_(h_)),1))?["Met 15-17 pt. en 2 of 3 verliezers in ",s_," vraag je daar om hulp."].join(''):plus("Met 15-17 pt. vraag je om hulp. Dat kan in meer kleuren: neem je langste",((gelijk(len((()=>{const u=[];for(const x_ of alle_(h_))if((gelijk(h_.n(x_),h_.n(s_))))u.push(x_);return u})()),1))?[", dus ",s_,"."].join(''):[", en bij gelijke lengte het laagste bod, dus ",s_,"."].join('')))),f65(h_,M_,3));
const f385=(h_,T_=f372,ts_=f378,s_="♥")=>((15<=T_(h_) && T_(h_)<=17) && (gelijk(ts_(h_),[s_])));
const f386=(h_,s_="♥",alle_=f377,M_="♠")=>f69(h_,((gelijk(len(alle_(h_)),1))?["Met 15-17 pt. en 2 of 3 verliezers in ",s_," vraag je daar om hulp."].join(''):plus("Met 15-17 pt. vraag je om hulp. Dat kan in meer kleuren: neem je langste",((gelijk(len((()=>{const u=[];for(const x_ of alle_(h_))if((gelijk(h_.n(x_),h_.n(s_))))u.push(x_);return u})()),1))?[", dus ",s_,"."].join(''):[", en bij gelijke lengte het laagste bod, dus ",s_,"."].join('')))),f65(h_,M_,3));
const f387=(h_,T_=f372)=>(T_(h_)>=18);
const f388=(h_)=>f69(h_,"Vanaf 18 pt. bied je meteen 4♠.",f65(h_,"♠",3));
const f389=(h_,M_="♠",A_=f316)=>((h_.n(M_)>=3) && (6<=A_(h_) && A_(h_)<=10));
const f390=(h_,A_=f316)=>(A_(h_)<=8);
const f391=(h_)=>f69(h_,"6-8 pt. is een minimum: afzwaaien.",f65(h_,"♠",5));
const f392=(h_,A_=f316)=>(A_(h_)>=9);
const f393=(h_)=>f69(h_,"Vanaf 9 pt. heb je een maximum: de manche.",f65(h_,"♠",5));
const f394=(h_,s_="♣",A_=f316)=>((gelijk(f240(h_.k(s_)),2)) && (A_(h_)>=9));
const f395=(h_)=>f69(h_,"Twee verliezers in ♣, maar vanaf 9 pt. heb je een maximum: toch de manche.",f65(h_,"♠",5));
const f396=(h_,s_="♣",A_=f316)=>((gelijk(f240(h_.k(s_)),2)) && (A_(h_)<=8));
const f397=(h_)=>f69(h_,"Twee verliezers in ♣ en 6-8 pt. is een minimum: niet verder.",f65(h_,"♠",5));
const f398=(h_,s_="♦",A_=f316)=>((gelijk(f240(h_.k(s_)),2)) && (A_(h_)>=9));
const f399=(h_)=>f69(h_,"Twee verliezers in ♦, maar vanaf 9 pt. heb je een maximum: toch de manche.",f65(h_,"♠",5));
const f400=(h_,s_="♦",A_=f316)=>((gelijk(f240(h_.k(s_)),2)) && (A_(h_)<=8));
const f401=(h_)=>f69(h_,"Twee verliezers in ♦ en 6-8 pt. is een minimum: niet verder.",f65(h_,"♠",5));
const f402=(h_,s_="♥")=>(f240(h_.k(s_))<=1);
const f403=(h_,s_="♥",A_=f316)=>((gelijk(f240(h_.k(s_)),2)) && (A_(h_)>=9));
const f404=(h_)=>f69(h_,"Twee verliezers in ♥, maar vanaf 9 pt. heb je een maximum: toch de manche.",f65(h_,"♠",5));
const f405=(h_,s_="♥",A_=f316)=>((gelijk(f240(h_.k(s_)),2)) && (A_(h_)<=8));
const f406=(h_)=>f69(h_,"Twee verliezers in ♥ en 6-8 pt. is een minimum: niet verder.",f65(h_,"♠",5));
const f407=(h_)=>true;
const f408=(h_,M_="♥")=>((6<=h_.p && h_.p<=10) && !(waar(true) && (h_.n(M_)>=6)));
const f409=(h_,M_="♥",o_="♠")=>((h_.n(M_)>=5) && (h_.n(o_)<4) && (max(h_.D,h_.C)<=5) && (max(h_.l)<=6));
const f410=(h_,rp_=f409)=>rp_(h_);
const f411=(h_,f_=f408,pre_=f410)=>(pre_(h_) && f_(h_));
const f412=(h_)=>(11<=h_.p && h_.p<=12);
const f413=(h_,f_=f412,pre_=f410)=>(pre_(h_) && f_(h_));
const f414=(h_)=>(13<=h_.p && h_.p<=17);
const f415=(h_,f_=f414,pre_=f410)=>(pre_(h_) && f_(h_));
const f416=(h_,M_="♥",o_="♠")=>((gelijk(h_.n(M_),4)) && (h_.n(o_)<((gelijk(M_,"♥"))?5:4)) && (6<=h_.p && h_.p<=10) && (max(h_.D,h_.C)<6));
const f417=(h_,rp_=f409)=>(rp_(h_) && (11<=h_.p && h_.p<=12));
const f418=(h_,M_="♥")=>((h_.n(M_)>=6) && (h_.p>=11));
const f419=(h_,M_="♥")=>((gelijk(h_.n(M_),5)) && (h_.p>=11) && (max(h_.D,h_.C)<5));
const f420=(h_,M_="♥")=>((gelijk(h_.n(M_),5)) && (h_.C>=5));
const f421=(h_,M_="♥")=>((gelijk(h_.n(M_),5)) && (h_.D>=5));
const f422=(h_,m_="♣",M_="♥")=>(h_.bal && (12<=h_.p && h_.p<=13) && (max(h_.S,h_.H)<=4) && (h_.n(M_)<4) && !((gelijk(M_,"♥")) && (gelijk(h_.S,4))) && ((gelijk(m_,"♣"))?((h_.C>=3) && (h_.C>=h_.D)):((h_.D>=4) && (h_.D>=h_.C))));
const f423=(h_,f_=f422)=>(f238(h_) && f_(h_));
const f424=(h_,f_=f423,m_="♣")=>(f244(h_,m_) && f_(h_));
const f425=(h_,f_=f424)=>(f248(h_) && f_(h_));
const f426=(h_,M_="♥")=>(gelijk(h_.n(M_),3));
const f427=(h_,M_="♥")=>(h_.n(M_)<3);
const f428=(h_,rp_=f409)=>(rp_(h_) && (13<=h_.p && h_.p<=17));
const f429=(h_,M_="♥")=>(h_.n(M_)>=6);
const f430=(h_,M_="♥")=>((gelijk(h_.n(M_),5)) && (max(h_.D,h_.C)<5));
const f431=(h_,m_="♣",M_="♥")=>(h_.bal && (18<=h_.p && h_.p<=19) && (max(h_.S,h_.H)<=4) && (h_.n(M_)<4) && !((gelijk(M_,"♥")) && (gelijk(h_.S,4))) && ((gelijk(m_,"♣"))?((h_.C>=3) && (h_.C>=h_.D)):((h_.D>=4) && (h_.D>=h_.C))));
const f432=(h_,f_=f431)=>(f238(h_) && f_(h_));
const f433=(h_,f_=f432,m_="♣")=>(f244(h_,m_) && f_(h_));
const f434=(h_,f_=f433)=>(f248(h_) && f_(h_));
const f435=(h_)=>(gelijk(h_.H,3));
const f436=(h_)=>(h_.H<3);
const f437=(h_,M_="♠")=>((6<=h_.p && h_.p<=10) && !(waar(true) && (h_.n(M_)>=6)));
const f438=(h_,M_="♠",o_="♥")=>((h_.n(M_)>=5) && (h_.n(o_)<4) && (max(h_.D,h_.C)<=5) && (max(h_.l)<=6));
const f439=(h_,rp_=f438)=>rp_(h_);
const f440=(h_,f_=f437,pre_=f439)=>(pre_(h_) && f_(h_));
const f441=(h_,f_=f412,pre_=f439)=>(pre_(h_) && f_(h_));
const f442=(h_,f_=f414,pre_=f439)=>(pre_(h_) && f_(h_));
const f443=(h_,M_="♠",o_="♥")=>((gelijk(h_.n(M_),4)) && (h_.n(o_)<((gelijk(M_,"♥"))?5:4)) && (6<=h_.p && h_.p<=10) && (max(h_.D,h_.C)<6));
const f444=(h_,rp_=f438)=>(rp_(h_) && (11<=h_.p && h_.p<=12));
const f445=(h_,M_="♠")=>((h_.n(M_)>=6) && (h_.p>=11));
const f446=(h_,M_="♠")=>((gelijk(h_.n(M_),5)) && (h_.p>=11) && (max(h_.D,h_.C)<5));
const f447=(h_,M_="♠")=>((gelijk(h_.n(M_),5)) && (h_.C>=5));
const f448=(h_,M_="♠")=>((gelijk(h_.n(M_),5)) && (h_.D>=5));
const f449=(h_,m_="♣",M_="♠")=>(h_.bal && (12<=h_.p && h_.p<=13) && (max(h_.S,h_.H)<=4) && (h_.n(M_)<4) && !((gelijk(M_,"♥")) && (gelijk(h_.S,4))) && ((gelijk(m_,"♣"))?((h_.C>=3) && (h_.C>=h_.D)):((h_.D>=4) && (h_.D>=h_.C))));
const f450=(h_,f_=f449)=>(f238(h_) && f_(h_));
const f451=(h_,f_=f450,m_="♣")=>(f244(h_,m_) && f_(h_));
const f452=(h_,f_=f451)=>(f248(h_) && f_(h_));
const f453=(h_,M_="♠")=>(gelijk(h_.n(M_),3));
const f454=(h_,M_="♠")=>(h_.n(M_)<3);
const f455=(h_,rp_=f438)=>(rp_(h_) && (13<=h_.p && h_.p<=17));
const f456=(h_,M_="♠")=>(h_.n(M_)>=6);
const f457=(h_,M_="♠")=>((gelijk(h_.n(M_),5)) && (max(h_.D,h_.C)<5));
const f458=(h_,m_="♣",M_="♠")=>(h_.bal && (18<=h_.p && h_.p<=19) && (max(h_.S,h_.H)<=4) && (h_.n(M_)<4) && !((gelijk(M_,"♥")) && (gelijk(h_.S,4))) && ((gelijk(m_,"♣"))?((h_.C>=3) && (h_.C>=h_.D)):((h_.D>=4) && (h_.D>=h_.C))));
const f459=(h_,f_=f458)=>(f238(h_) && f_(h_));
const f460=(h_,f_=f459,m_="♣")=>(f244(h_,m_) && f_(h_));
const f461=(h_,f_=f460)=>(f248(h_) && f_(h_));
const f462=(h_)=>(gelijk(h_.S,3));
const f463=(h_)=>((h_.S<3) && (gelijk(h_.H,4)));
const f464=(h_)=>((h_.S<3) && (h_.H<4));
const f465=(h_,m_="♦",M_="♥")=>(h_.bal && (12<=h_.p && h_.p<=13) && (max(h_.S,h_.H)<=4) && (h_.n(M_)<4) && !((gelijk(M_,"♥")) && (gelijk(h_.S,4))) && ((gelijk(m_,"♣"))?((h_.C>=3) && (h_.C>=h_.D)):((h_.D>=4) && (h_.D>=h_.C))));
const f466=(h_,f_=f465,m_="♦")=>(f244(h_,m_) && f_(h_));
const f467=(h_,f_=f466)=>(f248(h_) && f_(h_));
const f468=(h_,m_="♦",M_="♥")=>(h_.bal && (18<=h_.p && h_.p<=19) && (max(h_.S,h_.H)<=4) && (h_.n(M_)<4) && !((gelijk(M_,"♥")) && (gelijk(h_.S,4))) && ((gelijk(m_,"♣"))?((h_.C>=3) && (h_.C>=h_.D)):((h_.D>=4) && (h_.D>=h_.C))));
const f469=(h_,f_=f468,m_="♦")=>(f244(h_,m_) && f_(h_));
const f470=(h_,f_=f469)=>(f248(h_) && f_(h_));
const f471=(h_,m_="♦",M_="♠")=>(h_.bal && (12<=h_.p && h_.p<=13) && (max(h_.S,h_.H)<=4) && (h_.n(M_)<4) && !((gelijk(M_,"♥")) && (gelijk(h_.S,4))) && ((gelijk(m_,"♣"))?((h_.C>=3) && (h_.C>=h_.D)):((h_.D>=4) && (h_.D>=h_.C))));
const f472=(h_,f_=f471,m_="♦")=>(f244(h_,m_) && f_(h_));
const f473=(h_,f_=f472)=>(f248(h_) && f_(h_));
const f474=(h_,m_="♦",M_="♠")=>(h_.bal && (18<=h_.p && h_.p<=19) && (max(h_.S,h_.H)<=4) && (h_.n(M_)<4) && !((gelijk(M_,"♥")) && (gelijk(h_.S,4))) && ((gelijk(m_,"♣"))?((h_.C>=3) && (h_.C>=h_.D)):((h_.D>=4) && (h_.D>=h_.C))));
const f475=(h_,f_=f474,m_="♦")=>(f244(h_,m_) && f_(h_));
const f476=(h_,f_=f475)=>(f248(h_) && f_(h_));
const f477=(h_)=>((som((()=>{const u=[];for(const x_ of h_.l)u.push((x_>=5));return u})())<=1) && (h_.p<=19));
const f478=(h_)=>(h_.p>=15);
const f479=(h_)=>((h_.p<=13) && (h_.H>=3) && (h_.H>h_.S));
const f480=(h_)=>((h_.p<=13) && (h_.S>=3) && (h_.S>h_.H));
const f481=(h_)=>((h_.p<=13) && (gelijk(h_.S,h_.H)) && (max(h_.D,h_.C)<6));
const f482=(h_)=>((h_.p<=13) && (h_.C>=6) && (max(h_.S,h_.H)<3));
const f483=(h_)=>((h_.p<=13) && (h_.D>=6) && (max(h_.S,h_.H)<3));
const f484=(h_)=>((6<=h_.p && h_.p<=10) && (h_.S>=4) && (h_.H>=4) && (plus(h_.S,h_.H)<=9));
const f485=(h_)=>((h_.p<=8) && (gelijk(plus(h_.S,h_.H),9)));
const f486=(h_)=>((h_.p<=8) && (gelijk(h_.S,h_.H)));
const f487=(h_)=>((h_.p>=9) && (gelijk(h_.S,5)));
const f488=(h_)=>((h_.p>=9) && (gelijk(h_.H,5)));
const f489=(h_)=>((h_.p>=9) && (gelijk(h_.S,h_.H)));
const f490=(h_)=>((max(h_.S,h_.H)<5) && (max(h_.l)<6));
const f491=(h_)=>(h_.p<=(waar(true)?11:9));
const f492=(h_)=>((10<=h_.p && h_.p<=13) && (h_.H<3));
const f493=(h_)=>(((waar(true)?12:11)<=h_.p && h_.p<=13) && (h_.H>=3) && (h_.S<3));
const f494=(h_)=>(15<=h_.p && h_.p<=19);
const f495=(h_)=>((gelijk(max(h_.S,h_.H),6)) && (min(h_.S,h_.H)<4) && (9<=h_.p && h_.p<=11) && (max(h_.D,h_.C)<5));
const f496=(h_)=>(gelijk(h_.H,6));
const f497=(h_)=>(gelijk(h_.S,6));
const f498=(h_)=>plus("♥ is je kleur. ",f69(h_,"Met ♥ bied je hier altijd 4♥.",1));
const f499=(h_)=>((gelijk(h_.H,6)) && (h_.p<=10));
const f500=(h_)=>((gelijk(h_.S,6)) && (h_.p<=10));
const f501=(h_)=>((gelijk(h_.S,6)) && (gelijk(h_.p,11)));
const f502=(h_)=>((gelijk(h_.H,6)) && (gelijk(h_.p,11)));
const f503=(h_,M_="♥")=>(((16<=h_.p && h_.p<=20) && (max(h_.l)<6) && ((gelijk(M_,"♥")) || (h_.S>=2))) || (h_.p<=13));
const f504=(h_)=>(h_.p>=16);
const f505=(h_,m_="♣",M_="♥",o_="♠")=>((h_.n(m_)>=6) && (h_.n(M_)<=1) && (7<=h_.p && h_.p<=13) && (h_.n(o_)<4));
const f506=(h_,m_="♦",M_="♥",o_="♠")=>((h_.n(m_)>=6) && (h_.n(M_)<=1) && (7<=h_.p && h_.p<=13) && (h_.n(o_)<4));
const f507=(h_,M_="♥",o_="♠")=>((h_.n(o_)>=6) && (h_.n(M_)<=1) && (7<=h_.p && h_.p<=13));
const f508=(h_,M_="♥")=>((h_.n(M_)<=2) && (h_.p<=13) && (max((()=>{const u=[];for(const s_ of "♠♥♦♣")if((!gelijk(s_,M_)))u.push(h_.n(s_));return u})())<6));
const f509=(h_,M_="♥",o_="♠")=>((h_.n(o_)<4) && (max(h_.D,h_.C)<5) && (((gelijk(h_.n(M_),5)) && (6<=h_.p && h_.p<=11) && !((h_.p>=10) && h_.r20)) || ((gelijk(h_.n(M_),6)) && (6<=h_.p && h_.p<=8))));
const f510=(h_,M_="♥",o_="♠")=>((gelijk(h_.n(M_),5)) && (h_.p<=8) && (h_.n(o_)<3));
const f511=(h_,M_="♥",o_="♠")=>((gelijk(h_.n(M_),5)) && (h_.p<=8) && (gelijk(h_.n(o_),3)));
const f512=(h_,M_="♥",o_="♠")=>((gelijk(h_.n(M_),5)) && (h_.p>=9) && (gelijk(h_.n(o_),3)));
const f513=(h_,M_="♥",o_="♠")=>((gelijk(h_.n(M_),5)) && (h_.p>=9) && (h_.n(o_)<3));
const f514=(h_,M_="♠")=>(((16<=h_.p && h_.p<=20) && (max(h_.l)<6) && ((gelijk(M_,"♥")) || (h_.S>=2))) || (h_.p<=13));
const f515=(h_,m_="♣",M_="♠",o_="♥")=>((h_.n(m_)>=6) && (h_.n(M_)<=1) && (7<=h_.p && h_.p<=13) && (h_.n(o_)<4));
const f516=(h_,m_="♦",M_="♠",o_="♥")=>((h_.n(m_)>=6) && (h_.n(M_)<=1) && (7<=h_.p && h_.p<=13) && (h_.n(o_)<4));
const f517=(h_,M_="♠",o_="♥")=>((h_.n(o_)>=6) && (h_.n(M_)<=1) && (7<=h_.p && h_.p<=13));
const f518=(h_,M_="♠")=>((h_.n(M_)<=2) && (h_.p<=13) && (max((()=>{const u=[];for(const s_ of "♠♥♦♣")if((!gelijk(s_,M_)))u.push(h_.n(s_));return u})())<6));
const f519=(h_,M_="♠",o_="♥")=>((h_.n(o_)<4) && (max(h_.D,h_.C)<5) && (((gelijk(h_.n(M_),5)) && (6<=h_.p && h_.p<=11) && !((h_.p>=10) && h_.r20)) || ((gelijk(h_.n(M_),6)) && (6<=h_.p && h_.p<=8))));
const f520=(h_,M_="♠",o_="♥")=>((gelijk(h_.n(M_),5)) && (h_.p<=8) && (h_.n(o_)<3));
const f521=(h_,M_="♠",o_="♥")=>((gelijk(h_.n(M_),5)) && (h_.p<=8) && (gelijk(h_.n(o_),3)));
const f522=(h_,M_="♠",o_="♥")=>((gelijk(h_.n(M_),5)) && (h_.p>=9) && (gelijk(h_.n(o_),3)));
const f523=(h_,M_="♠",o_="♥")=>((gelijk(h_.n(M_),5)) && (h_.p>=9) && (h_.n(o_)<3));
const f524=(h_,M_="♥")=>((gelijk(h_.n(M_),5)) && (10<=h_.p && h_.p<=14));
const f525=(h_,o_="♠")=>(gelijk(h_.n(o_),4));
const f526=(h_,m_="♣")=>(gelijk(h_.n(m_),5));
const f527=(h_,m_="♦")=>(gelijk(h_.n(m_),5));
const f528=(h_,M_="♥",e_=[f524,[["3SA",f525,"5 krt. ♥ en 4 krt. ♠ met 10+ pt.: 3SA maakt je verdeling bekend."],["4♣",f526,"5 krt. ♥ en 5 krt. ♣: die tweede kleur bied je nu."],["4♦",f527,"5 krt. ♥ en 5 krt. ♦: die tweede kleur bied je nu."]]])=>(op(e_,0)(h_) || (f21(h_) && (gelijk(h_.n(M_),5)) && (gelijk(h_.p,9))));
const f529=(h_,M_="♠")=>((gelijk(h_.n(M_),5)) && (10<=h_.p && h_.p<=14));
const f530=(h_,o_="♥")=>(gelijk(h_.n(o_),4));
const f531=(h_,M_="♠",e_=[f529,[["3SA",f530,"5 krt. ♠ en 4 krt. ♥ met 10+ pt.: 3SA maakt je verdeling bekend."],["4♣",f526,"5 krt. ♠ en 5 krt. ♣: die tweede kleur bied je nu."],["4♦",f527,"5 krt. ♠ en 5 krt. ♦: die tweede kleur bied je nu."],["4♥",f138,"5-5 in ♥ en ♠: na 3♥ en 3♠ bied je 4♥."]]])=>(op(e_,0)(h_) || (f21(h_) && (gelijk(h_.n(M_),5)) && (gelijk(h_.p,9))));
const f532=(h_)=>((gelijk(f243(h_,0),"1♥")) && (h_.H<=6) && (h_.H>h_.S));
const f533=(h_,f_=f532)=>(f248(h_) && f_(h_));
const f534=(h_)=>((3<=h_.S && h_.S<=4) && (12<=h_.p && h_.p<=14));
const f535=(h_,g_=f534)=>((!gelijk(h_.S,4)) && g_(h_));
const f536=(h_)=>plus([h_.S," krt. ♠ en 12-14 pt.: 2♠."].join(''),((max(h_.D,h_.C)>=4)?" Steun gaat voor je tweede kleur.":""));
const f537=(h_)=>((gelijk(h_.H,6)) && (h_.S<3) && (max(h_.D,h_.C)<4));
const f538=(h_)=>(f537(h_) && (11<=h_.p && h_.p<=14));
const f539=(h_)=>(f537(h_) && (15<=h_.p && h_.p<=17));
const f540=(h_,m_)=>((h_.n(m_)>=4) && (h_.n(m_)>h_.n(((gelijk(m_,"♣"))?"♦":"♣"))) && (h_.S<=3) && !((gelijk(h_.S,3)) && ((h_.p<15) || (h_.p>17))));
const f541=(h_,m_="♣")=>(f540(h_,m_) && (12<=h_.p && h_.p<=17));
const f542=(h_,m_)=>plus(["5+ krt. ♥ en 4+ krt. ",m_," met 12-17 pt.: je tweede kleur."].join(''),((gelijk(h_.S,3))?" Met 3 krt. ♠ steun je alleen met 12-14 pt.":""));
const f543=(h_,m_="♣")=>f542(h_,m_);
const f544=(h_,m_="♦")=>(f540(h_,m_) && (12<=h_.p && h_.p<=17));
const f545=(h_,m_="♦")=>f542(h_,m_);
const f546=(h_)=>((gelijk(h_.H,5)) && h_.bal && (h_.S<=2) && (max(h_.D,h_.C)<4) && (h_.p<=13));
const f547=(h_)=>((gelijk(h_.S,4)) && (15<=h_.p && h_.p<=17));
const f548=(h_,g_=f547)=>((!gelijk(h_.S,4)) && g_(h_));
const f549=(h_)=>((gelijk(h_.S,4)) && (18<=h_.p && h_.p<=19));
const f550=(h_,g_=f549)=>((!gelijk(h_.S,4)) && g_(h_));
const f551=(h_,m_)=>((h_.n(m_)>=4) && (h_.n(m_)>h_.n(((gelijk(m_,"♣"))?"♦":"♣"))) && (h_.S<3));
const f552=(h_,m_="♣")=>(f551(h_,m_) && (18<=h_.p && h_.p<=19));
const f553=(h_,m_="♦")=>(f551(h_,m_) && (18<=h_.p && h_.p<=19));
const f554=(h_,a_=12,c_=14)=>((gelijk(h_.S,4)) && (a_<=f64(h_) && f64(h_)<=c_));
const f555=(h_,t_="Met 4 krt. ♠ en 12-14 pt. steun je met 2♠.")=>f69(h_,t_);
const f556=(h_,a_=15,c_=17)=>((gelijk(h_.S,4)) && (a_<=f64(h_) && f64(h_)<=c_));
const f557=(h_,t_="Met 4 krt. ♠ en 15-17 pt. steun je met 3♠.")=>f69(h_,t_);
const f558=(h_,a_=18,c_=30)=>((gelijk(h_.S,4)) && (a_<=f64(h_) && f64(h_)<=c_));
const f559=(h_,t_="Met 4 krt. ♠ en vanaf 18 pt. steun je met 4♠.")=>f69(h_,t_);
const f560=(h_)=>((gelijk(h_.H,6)) && (gelijk(h_.S,3)) && (max(h_.D,h_.C)<4) && (15<=h_.p && h_.p<=17));
const f561=(h_,m_="♣")=>((gelijk(h_.S,3)) && (h_.n(m_)>=4) && (gelijk(h_.H,5)) && (18<=h_.p && h_.p<=19));
const f562=(h_,m_="♦")=>((gelijk(h_.S,3)) && (h_.n(m_)>=4) && (gelijk(h_.H,5)) && (18<=h_.p && h_.p<=19));
const f563=(h_,M_="♠")=>((gelijk(h_.n(M_),4)) && (gelijk(f64(h_),11)));
const f564=(h_,t_="Met 4 krt. ♠ en een minimum steun je met 2♠, ook als het maar 11 pt. is.")=>f69(h_,t_);
const f565=(h_,m_="♣")=>(gelijk(f243(h_,0),plus("1",m_)));
const f566=(h_,f_=f565)=>(f238(h_) && f_(h_));
const f567=(h_,f_=f566,m_="♣")=>(f244(h_,m_) && f_(h_));
const f568=(h_,f_=f567)=>(f248(h_) && f_(h_));
const f569=(h_)=>((gelijk(h_.D,h_.C) && gelijk(h_.C,3)) && (gelijk(max(h_.S,h_.H),4)) && (12<=h_.p && h_.p<=13));
const f570=(h_,f_=f568)=>(f569(h_) || f_(h_));
const f571=(h_,M_="♥")=>(gelijk(h_.n(M_),4));
const f572=(h_,a_=12,b_=14,fit_=f571)=>(fit_(h_) && (a_<=h_.p && h_.p<=b_));
const f573=(h_,g_=f572,M_="♥")=>((!gelijk(h_.n(M_),4)) && g_(h_));
const f574=(h_,a_=15,b_=17,fit_=f571)=>(fit_(h_) && (a_<=h_.p && h_.p<=b_));
const f575=(h_,g_=f574,M_="♥")=>((!gelijk(h_.n(M_),4)) && g_(h_));
const f576=(h_,a_=18,b_=19,fit_=f571)=>(fit_(h_) && (a_<=h_.p && h_.p<=b_));
const f577=(h_,g_=f576,M_="♥")=>((!gelijk(h_.n(M_),4)) && g_(h_));
const f578=(h_,M_="♥")=>((h_.n(M_)<4) && !((gelijk(M_,"♥")) && (h_.S>=4)));
const f579=(h_,geen_=f578)=>(geen_(h_) && h_.bal && (12<=h_.p && h_.p<=13));
const f580=(h_,geen_=f578)=>(geen_(h_) && h_.bal && (18<=h_.p && h_.p<=19));
const f581=(h_,m_="♣",geen_=f578)=>(geen_(h_) && (gelijk(h_.n(m_),6)) && (op(h_.q,1)<4));
const f582=(h_,a_=11,c_=14,lang_=f581)=>(lang_(h_) && (a_<=h_.p && h_.p<=c_));
const f583=(h_,a_=15,c_=17,lang_=f581)=>(lang_(h_) && (a_<=h_.p && h_.p<=c_));
const f584=(h_,a_=18,c_=19,lang_=f581)=>(lang_(h_) && (a_<=h_.p && h_.p<=c_));
const f585=(h_)=>((gelijk(h_.S,4)) && (h_.H<4) && (12<=h_.p && h_.p<=17));
const f586=(h_)=>((gelijk(h_.S,4)) && (h_.H<4) && (18<=h_.p && h_.p<=19));
const f587=(h_,geen_=f578)=>(geen_(h_) && (h_.C>=5) && (h_.D>=4) && (h_.C>h_.D) && (16<=h_.p && h_.p<=19));
const f588=(h_,M_="♥")=>((gelijk(h_.n(M_),3)) && (min(h_.l)<=1) && (12<=h_.p && h_.p<=14));
const f589=(h_,g_=f588,M_="♥")=>((!gelijk(h_.n(M_),4)) && g_(h_));
const f590=(h_,M_="♥",a_=12,c_=14)=>((gelijk(h_.n(M_),4)) && (a_<=f64(h_) && f64(h_)<=c_));
const f591=(h_,t_="Met 4 krt. ♥ en 12-14 pt. steun je met 2♥.")=>f69(h_,t_);
const f592=(h_,M_="♥",a_=15,c_=17)=>((gelijk(h_.n(M_),4)) && (a_<=f64(h_) && f64(h_)<=c_));
const f593=(h_,t_="Met 4 krt. ♥ en 15-17 pt. steun je met 3♥.")=>f69(h_,t_);
const f594=(h_,M_="♥",a_=18,c_=30)=>((gelijk(h_.n(M_),4)) && (a_<=f64(h_) && f64(h_)<=c_));
const f595=(h_,t_="Met 4 krt. ♥ en vanaf 18 pt. steun je met 4♥.")=>f69(h_,t_);
const f596=(h_,M_="♥")=>((gelijk(h_.n(M_),4)) && (gelijk(f64(h_),11)));
const f597=(h_,t_="Met 4 krt. ♥ en een minimum steun je met 2♥, ook als het maar 11 pt. is.")=>f69(h_,t_);
const f598=(h_,M_="♠")=>(gelijk(h_.n(M_),4));
const f599=(h_,a_=12,b_=14,fit_=f598)=>(fit_(h_) && (a_<=h_.p && h_.p<=b_));
const f600=(h_,g_=f599,M_="♠")=>((!gelijk(h_.n(M_),4)) && g_(h_));
const f601=(h_,a_=15,b_=17,fit_=f598)=>(fit_(h_) && (a_<=h_.p && h_.p<=b_));
const f602=(h_,g_=f601,M_="♠")=>((!gelijk(h_.n(M_),4)) && g_(h_));
const f603=(h_,a_=18,b_=19,fit_=f598)=>(fit_(h_) && (a_<=h_.p && h_.p<=b_));
const f604=(h_,g_=f603,M_="♠")=>((!gelijk(h_.n(M_),4)) && g_(h_));
const f605=(h_,M_="♠")=>((h_.n(M_)<4) && !((gelijk(M_,"♥")) && (h_.S>=4)));
const f606=(h_,geen_=f605)=>(geen_(h_) && h_.bal && (12<=h_.p && h_.p<=13));
const f607=(h_,geen_=f605)=>(geen_(h_) && h_.bal && (18<=h_.p && h_.p<=19));
const f608=(h_,m_="♣",geen_=f605)=>(geen_(h_) && (gelijk(h_.n(m_),6)) && (op(h_.q,1)<4));
const f609=(h_,a_=11,c_=14,lang_=f608)=>(lang_(h_) && (a_<=h_.p && h_.p<=c_));
const f610=(h_,a_=15,c_=17,lang_=f608)=>(lang_(h_) && (a_<=h_.p && h_.p<=c_));
const f611=(h_,a_=18,c_=19,lang_=f608)=>(lang_(h_) && (a_<=h_.p && h_.p<=c_));
const f612=(h_,geen_=f605)=>(geen_(h_) && (h_.C>=5) && (h_.D>=4) && (h_.C>h_.D) && (16<=h_.p && h_.p<=19));
const f613=(h_,m_="♣")=>((h_.S<4) && (gelijk(h_.H,4)) && (h_.n(m_)>=5) && (16<=h_.p && h_.p<=19));
const f614=(h_,M_="♠")=>((gelijk(h_.n(M_),3)) && (min(h_.l)<=1) && (12<=h_.p && h_.p<=14));
const f615=(h_,g_=f614,M_="♠")=>((!gelijk(h_.n(M_),4)) && g_(h_));
const f616=(h_,M_="♠",a_=12,c_=14)=>((gelijk(h_.n(M_),4)) && (a_<=f64(h_) && f64(h_)<=c_));
const f617=(h_,M_="♠",a_=15,c_=17)=>((gelijk(h_.n(M_),4)) && (a_<=f64(h_) && f64(h_)<=c_));
const f618=(h_,M_="♠",a_=18,c_=30)=>((gelijk(h_.n(M_),4)) && (a_<=f64(h_) && f64(h_)<=c_));
const f619=(h_,m_="♦")=>(gelijk(f243(h_,0),plus("1",m_)));
const f620=(h_,f_=f619,m_="♦")=>(f244(h_,m_) && f_(h_));
const f621=(h_,f_=f620)=>(f248(h_) && f_(h_));
const f622=(h_)=>((gelijk(h_.H,4)) || (h_.D<6));
const f623=(h_,g_=f573)=>(f622(h_) && g_(h_));
const f624=(h_,m_="♦",geen_=f578)=>(geen_(h_) && (gelijk(h_.n(m_),6)) && (op(h_.q,1)<4));
const f625=(h_,a_=11,c_=14,lang_=f624)=>(lang_(h_) && (a_<=h_.p && h_.p<=c_));
const f626=(h_,a_=15,c_=17,lang_=f624)=>(lang_(h_) && (a_<=h_.p && h_.p<=c_));
const f627=(h_,a_=18,c_=19,lang_=f624)=>(lang_(h_) && (a_<=h_.p && h_.p<=c_));
const f628=(h_,geen_=f578)=>(geen_(h_) && (h_.D>=5) && (h_.C>=4) && (12<=h_.p && h_.p<=17));
const f629=(h_)=>((gelijk(h_.H,3)) && (min(h_.l)<=1) && (12<=h_.p && h_.p<=14));
const f630=(h_,kort_=f629)=>!waar(kort_(h_));
const f631=(h_,g_=f628)=>(f630(h_) && g_(h_));
const f632=(h_,g_=f589)=>(f622(h_) && g_(h_));
const f633=(h_,g_=f590)=>(f622(h_) && g_(h_));
const f634=(h_,m_="♦",geen_=f605)=>(geen_(h_) && (gelijk(h_.n(m_),6)) && (op(h_.q,1)<4));
const f635=(h_,a_=11,c_=14,lang_=f634)=>(lang_(h_) && (a_<=h_.p && h_.p<=c_));
const f636=(h_,a_=15,c_=17,lang_=f634)=>(lang_(h_) && (a_<=h_.p && h_.p<=c_));
const f637=(h_,a_=18,c_=19,lang_=f634)=>(lang_(h_) && (a_<=h_.p && h_.p<=c_));
const f638=(h_,geen_=f605)=>(geen_(h_) && (h_.D>=5) && (h_.C>=4) && (12<=h_.p && h_.p<=17));
const f639=(h_,m_="♦")=>((h_.S<4) && (gelijk(h_.H,4)) && (h_.n(m_)>=5) && (16<=h_.p && h_.p<=19));
const f640=(h_)=>(gelijk(f243(h_,0),"1♣"));
const f641=(h_,f_=f640)=>(f238(h_) && f_(h_));
const f642=(h_,f_=f641,m_="♣")=>(f244(h_,m_) && f_(h_));
const f643=(h_,f_=f642)=>(f248(h_) && f_(h_));
const f644=(h_,f_=f643)=>(f569(h_) || f_(h_));
const f645=(h_,M_="♥")=>((gelijk(h_.n(M_),4)) && (h_.C>=5) && (16<=h_.p && h_.p<=19));
const f646=(h_,M_="♠")=>((gelijk(h_.n(M_),4)) && (h_.C>=5) && (16<=h_.p && h_.p<=19));
const f647=(h_)=>(h_.bal && (12<=h_.p && h_.p<=13));
const f648=(h_)=>plus("Evenwichtig met 12-13 pt.: 1SA.",((gelijk(max(h_.S,h_.H),4))?" Je vierkaart hoog sla je over: partner heeft er meestal geen, en 1♥ of 1♠ is 16-19 pt.":""));
const f649=(h_)=>((gelijk(h_.C,5)) && (min(h_.l)<=1) && (h_.D<4) && (11<=h_.p && h_.p<=15));
const f650=(h_)=>((gelijk(h_.C,6)) && (15<=h_.p && h_.p<=17));
const f651=(h_)=>(f3(h_) || (h_.p<=15));
const f652=(h_,g_=f650)=>(f651(h_) && g_(h_));
const f653=(h_)=>((gelijk(h_.C,6)) && (18<=h_.p && h_.p<=19));
const f654=(h_,g_=f653)=>(f651(h_) && g_(h_));
const f655=(h_)=>((gelijk(h_.C,6)) && (11<=h_.p && h_.p<=14));
const f656=(h_)=>(h_.bal && (18<=h_.p && h_.p<=19));
const f657=(h_)=>(gelijk(f243(h_,0),"1♦"));
const f658=(h_,f_=f657,m_="♦")=>(f244(h_,m_) && f_(h_));
const f659=(h_,f_=f658)=>(f248(h_) && f_(h_));
const f660=(h_)=>((gelijk(h_.D,6)) && (11<=h_.p && h_.p<=14));
const f661=(h_,M_="♥")=>((gelijk(h_.n(M_),4)) && (h_.D>=5) && (16<=h_.p && h_.p<=19));
const f662=(h_,M_="♠")=>((gelijk(h_.n(M_),4)) && (h_.D>=5) && (16<=h_.p && h_.p<=19));
const f663=(h_)=>(h_.bal && (12<=h_.p && h_.p<=13) && (max(h_.S,h_.H)<4));
const f664=(h_)=>((gelijk(h_.D,6)) && (15<=h_.p && h_.p<=17));
const f665=(h_)=>((gelijk(h_.D,6)) && (18<=h_.p && h_.p<=19));
const f666=(h_)=>((gelijk(h_.D,6)) && (gelijk(h_.S,3)) && (15<=h_.p && h_.p<=19) && (som((()=>{const u=[];for(const k_ of "AHVB")u.push((zit(k_,h_.k("♠"))));return u})())>=2) && (h_.H<4));
const f667=(h_)=>((gelijk(h_.C,4)) && (12<=h_.p && h_.p<=14) && (max(h_.S,h_.H)<4));
const f668=(h_)=>(h_.H>=h_.S);
const f669=(h_)=>((gelijk(h_.S,h_.H))?"4-4 in de hoge kleuren: dan bied je altijd 2♥.":"♥ is je langste hoge kleur.");
const f670=(h_)=>(h_.S>h_.H);
const f671=(na_,h_)=>false;
const f672=(na_,h_)=>{var e_=op(P,na_);if((!waar(op(e_,0)(h_)) || f671(na_,h_))){return null;}var ok_=(()=>{const u=[];for(const r_ of op(e_,1))if(waar(op(r_,1)(h_)))u.push(op(r_,0));return u})();return ((gelijk(len(ok_),1))?ok_.pop():null);};
const f673=(h_,m_="♣",M_="♥")=>((h_.n(M_)>=4) && (f64(h_)<=16) && (gelijk(f672(plus("1",m_),h_),plus("1",M_))));
const f674=(t_)=>((t_<=10)?0:((t_<=12)?1:2));
const f675=(h_,f_=f673,M_="♥",vak_=f674)=>(f_(h_) && (gelijk(vak_(f64(h_)),vak_((plus(f64(h_),h_.n(M_))-4)))));
const f676=(h_)=>(f64(h_)<=10);
const f677=(h_)=>f69(h_,"T/m 10 pt. pas je.");
const f678=(h_)=>(11<=f64(h_) && f64(h_)<=12);
const f679=(h_,M_="♥")=>f69(h_,["Met 11-12 pt. nodig je uit met 3",M_,"."].join(''));
const f680=(h_)=>(f64(h_)>=13);
const f681=(h_,M_="♥")=>f69(h_,["Vanaf 13 pt. bied je 4",M_,"."].join(''));
const f682=(h_,m_="♣",M_="♥")=>((gelijk(h_.n(M_),4)) && (12<=h_.p && h_.p<=14) && ((gelijk(f242(h_,false),plus("1",m_))) || ((gelijk(m_,"♣")) && f569(h_))));
const f683=(h_,f_=f682)=>(f238(h_) && f_(h_));
const f684=(h_,f_=f683,m_="♣")=>(f244(h_,m_) && f_(h_));
const f685=(h_,f_=f684)=>(f_(h_) && (f64(h_)<=14));
const f686=(h_,f_=f685)=>(f248(h_) && f_(h_));
const f687=(h_)=>(gelijk(f64(h_),12));
const f688=(h_)=>f69(h_,"Met 12 pt. heb je een minimum en pas je.");
const f689=(h_,M_="♥")=>f69(h_,["Vanaf 13 pt. neem je de uitnodiging aan met 4",M_,"."].join(''));
const f690=(h_,m_="♣",M_="♠")=>((h_.n(M_)>=4) && (f64(h_)<=16) && (gelijk(f672(plus("1",m_),h_),plus("1",M_))));
const f691=(h_,f_=f690,M_="♠",vak_=f674)=>(f_(h_) && (gelijk(vak_(f64(h_)),vak_((plus(f64(h_),h_.n(M_))-4)))));
const f692=(h_,M_="♠")=>f69(h_,["Met 11-12 pt. nodig je uit met 3",M_,"."].join(''));
const f693=(h_,M_="♠")=>f69(h_,["Vanaf 13 pt. bied je 4",M_,"."].join(''));
const f694=(h_,m_="♣",M_="♠")=>((gelijk(h_.n(M_),4)) && (12<=h_.p && h_.p<=14) && ((gelijk(f242(h_,false),plus("1",m_))) || ((gelijk(m_,"♣")) && f569(h_))));
const f695=(h_,f_=f694)=>(f238(h_) && f_(h_));
const f696=(h_,f_=f695,m_="♣")=>(f244(h_,m_) && f_(h_));
const f697=(h_,f_=f696)=>(f_(h_) && (f64(h_)<=14));
const f698=(h_,f_=f697)=>(f248(h_) && f_(h_));
const f699=(h_,M_="♠")=>f69(h_,["Vanaf 13 pt. neem je de uitnodiging aan met 4",M_,"."].join(''));
const f700=(h_,m_="♦",M_="♥")=>((h_.n(M_)>=4) && (f64(h_)<=16) && (gelijk(f672(plus("1",m_),h_),plus("1",M_))));
const f701=(h_,f_=f700,M_="♥",vak_=f674)=>(f_(h_) && (gelijk(vak_(f64(h_)),vak_((plus(f64(h_),h_.n(M_))-4)))));
const f702=(h_,m_="♦",M_="♥")=>((gelijk(h_.n(M_),4)) && (12<=h_.p && h_.p<=14) && ((gelijk(f242(h_,false),plus("1",m_))) || ((gelijk(m_,"♣")) && f569(h_))));
const f703=(h_,f_=f702,m_="♦")=>(f244(h_,m_) && f_(h_));
const f704=(h_,f_=f703)=>(f_(h_) && (f64(h_)<=14));
const f705=(h_,f_=f704)=>(f248(h_) && f_(h_));
const f706=(h_,m_="♦",M_="♠")=>((h_.n(M_)>=4) && (f64(h_)<=16) && (gelijk(f672(plus("1",m_),h_),plus("1",M_))));
const f707=(h_,f_=f706,M_="♠",vak_=f674)=>(f_(h_) && (gelijk(vak_(f64(h_)),vak_((plus(f64(h_),h_.n(M_))-4)))));
const f708=(h_,m_="♦",M_="♠")=>((gelijk(h_.n(M_),4)) && (12<=h_.p && h_.p<=14) && ((gelijk(f242(h_,false),plus("1",m_))) || ((gelijk(m_,"♣")) && f569(h_))));
const f709=(h_,f_=f708,m_="♦")=>(f244(h_,m_) && f_(h_));
const f710=(h_,f_=f709)=>(f_(h_) && (f64(h_)<=14));
const f711=(h_,f_=f710)=>(f248(h_) && f_(h_));
const f712=(h_,t_)=>{return plus(som((()=>{const u=[];for(const x_ of h_.h)u.push((zit("A",x_)));return u})()),(zit("H",h_.k(t_))));};
const f713=(h_)=>{var k_=f712(h_,"♣");var v_=(zit("V",h_.k("♣")));return ((k_<5) && (gelijk("5♣",op(["5♣","5♦",(waar(v_)?"5♠":"5♥"),"5♣","5♦"],k_))));};
const f714=(h_)=>{var k_=f712(h_,"♣");var a_=som((()=>{const u=[];for(const x_ of h_.h)u.push((zit("A",x_)));return u})());return plus(plus(plus(["RKC met ♣ als troef: ",a_," ",((gelijk(a_,1))?"aas":"azen")].join(''),((zit("H",h_.k("♣")))?" en ♣H":", geen ♣H")),[", dus ",k_," keycard",((gelijk(k_,1))?"":"s"),"."].join('')),((gelijk(k_,2))?[" Met twee keycards vertel je ook over ♣V: die heb je ",((zit("V",h_.k("♣")))?"wel":"niet"),"."].join(''):" 5♣ is 0 of 3, 5♦ is 1 of 4."));};
const f715=(h_)=>{var k_=f712(h_,"♣");var v_=(zit("V",h_.k("♣")));return ((k_<5) && (gelijk("5♦",op(["5♣","5♦",(waar(v_)?"5♠":"5♥"),"5♣","5♦"],k_))));};
const f716=(h_)=>{var k_=f712(h_,"♣");var v_=(zit("V",h_.k("♣")));return ((k_<5) && (gelijk("5♥",op(["5♣","5♦",(waar(v_)?"5♠":"5♥"),"5♣","5♦"],k_))));};
const f717=(h_)=>{var k_=f712(h_,"♣");var v_=(zit("V",h_.k("♣")));return ((k_<5) && (gelijk("5♠",op(["5♣","5♦",(waar(v_)?"5♠":"5♥"),"5♣","5♦"],k_))));};
const f718=(h_,M_="♥")=>((h_.p>=12) && (gelijk(f243(h_,0),plus("1",M_))) && (h_.n(M_)<=6) && (h_.n(op({"♥":"♠","♠":"♥"},M_))<=4) && (op(h_.q,1)<5));
const f719=(h_,f_=f718)=>(f248(h_) && f_(h_));
const f720=(h_)=>(h_.bal && (h_.p<=13));
const f721=(h_,an_=["♣","♦"])=>(()=>{const u=[];for(const s_ of an_)if(((h_.n(s_)>=4) && (gelijk(h_.n(s_),max((()=>{const u=[];for(const x_ of an_)u.push(h_.n(x_));return u})())))))u.push(s_);return u})();
const f722=(h_,s_="♣",M_="♥",lang_=f721)=>((gelijk(h_.n(M_),5)) && (gelijk(lang_(h_),[s_])) && (h_.p<=17));
const f723=(h_,s_="♦",M_="♥",lang_=f721)=>((gelijk(h_.n(M_),5)) && (gelijk(lang_(h_),[s_])) && (h_.p<=17));
const f724=(h_,M_="♥",an_=["♣","♦"])=>((gelijk(h_.n(M_),6)) && alle((()=>{const u=[];for(const s_ of an_)u.push((h_.n(s_)<4));return u})()));
const f725=(h_,een6_=f724)=>(een6_(h_) && (h_.p<=14));
const f726=(h_,een6_=f724)=>(een6_(h_) && (15<=h_.p && h_.p<=17));
const f727=(h_,s_="♣",M_="♥",lang_=f721)=>((gelijk(h_.n(M_),5)) && (gelijk(lang_(h_),[s_])) && (18<=h_.p && h_.p<=19));
const f728=(h_,s_="♦",M_="♥",lang_=f721)=>((gelijk(h_.n(M_),5)) && (gelijk(lang_(h_),[s_])) && (18<=h_.p && h_.p<=19));
const f729=(h_,M_="♠")=>((h_.p>=12) && (gelijk(f243(h_,0),plus("1",M_))) && (h_.n(M_)<=6) && (h_.n(op({"♥":"♠","♠":"♥"},M_))<=4) && (op(h_.q,1)<5));
const f730=(h_,f_=f729)=>(f248(h_) && f_(h_));
const f731=(h_,an_=["♣","♦","♥"])=>(()=>{const u=[];for(const s_ of an_)if(((h_.n(s_)>=4) && (gelijk(h_.n(s_),max((()=>{const u=[];for(const x_ of an_)u.push(h_.n(x_));return u})())))))u.push(s_);return u})();
const f732=(h_,s_="♣",M_="♠",lang_=f731)=>((gelijk(h_.n(M_),5)) && (gelijk(lang_(h_),[s_])) && (h_.p<=17));
const f733=(h_,s_="♦",M_="♠",lang_=f731)=>((gelijk(h_.n(M_),5)) && (gelijk(lang_(h_),[s_])) && (h_.p<=17));
const f734=(h_,s_="♥",M_="♠",lang_=f731)=>((gelijk(h_.n(M_),5)) && (gelijk(lang_(h_),[s_])) && (h_.p<=17));
const f735=(h_,M_="♠",an_=["♣","♦","♥"])=>((gelijk(h_.n(M_),6)) && alle((()=>{const u=[];for(const s_ of an_)u.push((h_.n(s_)<4));return u})()));
const f736=(h_,een6_=f735)=>(een6_(h_) && (h_.p<=14));
const f737=(h_,een6_=f735)=>(een6_(h_) && (15<=h_.p && h_.p<=17));
const f738=(h_,s_="♣",M_="♠",lang_=f731)=>((gelijk(h_.n(M_),5)) && (gelijk(lang_(h_),[s_])) && (18<=h_.p && h_.p<=19));
const f739=(h_,s_="♦",M_="♠",lang_=f731)=>((gelijk(h_.n(M_),5)) && (gelijk(lang_(h_),[s_])) && (18<=h_.p && h_.p<=19));
const f740=(h_,s_="♥",M_="♠",lang_=f731)=>((gelijk(h_.n(M_),5)) && (gelijk(lang_(h_),[s_])) && (18<=h_.p && h_.p<=19));
const f741=(h_,m_="♣")=>((gelijk(f672(plus("1",m_),h_),"1♥")) && (gelijk(h_.H,4)) && (h_.S<4) && (h_.p<=10) && (max(h_.D,h_.C)<6));
const f742=(h_,m_="♣")=>((gelijk(f672(plus("1",m_),h_),"1♥")) && (h_.S>=4));
const f743=(h_,f_=f741,S4_=f742)=>(f_(h_) || S4_(h_));
const f744=(h_)=>((5<=h_.H && h_.H<=6) && (h_.S<4) && (max(h_.D,h_.C)<=4));
const f745=(h_,f_=f743,rp_=f744)=>(rp_(h_) || f_(h_));
const f746=(h_,f_=f407)=>((h_.S<4) && f_(h_));
const f747=(h_)=>[h_.p," pt., 4 krt. ♥ en geen 4 krt. ♠: 1SA. Dat is 6-10 pt. Op 1♠ pas je niet."].join('');
const f748=(h_,T_=f94)=>((h_.S>=4) && (T_(h_)<=10));
const f749=(h_)=>f69(h_,"4 krt. ♠ en 6-10 pt.: 2♠.",f65(h_,"♠",4));
const f750=(h_,T_=f94)=>((h_.S>=4) && (11<=T_(h_) && T_(h_)<=12));
const f751=(h_)=>f69(h_,"4 krt. ♠ en 11-12 pt.: 3♠ nodigt uit.",f65(h_,"♠",4));
const f752=(h_,T_=f94)=>((h_.S>=4) && (13<=T_(h_) && T_(h_)<=17));
const f753=(h_)=>f69(h_,"4 krt. ♠ en 13+ pt.: 4♠.",f65(h_,"♠",4));
const f754=(h_,rp_=f744)=>(rp_(h_) && (6<=h_.p && h_.p<=10) && (gelijk(h_.H,5)));
const f755=(h_,rp_=f744)=>(rp_(h_) && (11<=h_.p && h_.p<=12));
const f756=(h_,rp_=f744)=>(rp_(h_) && (13<=h_.p && h_.p<=17));
const f757=(h_,m_="♦")=>((gelijk(f672(plus("1",m_),h_),"1♥")) && (gelijk(h_.H,4)) && (h_.S<4) && (h_.p<=10) && (max(h_.D,h_.C)<6));
const f758=(h_,m_="♦")=>((gelijk(f672(plus("1",m_),h_),"1♥")) && (h_.S>=4));
const f759=(h_,f_=f757,S4_=f758)=>(f_(h_) || S4_(h_));
const f760=(h_,f_=f759,rp_=f744)=>(rp_(h_) || f_(h_));
const f761=(h_,m_="♣",M_="♥")=>((h_.p>=12) && (gelijk(f243(h_,0),plus("1",m_))) && (h_.n(M_)>=3));
const f762=(h_,f_=f761)=>(f248(h_) && f_(h_));
const f763=(h_,M_="♥")=>f66(h_,M_,6);
const f764=(h_,T_=f763)=>(T_(h_)<=14);
const f765=(h_)=>f69(h_,"T/m 14 pt. pas je.",f65(h_,"♥",6));
const f766=(h_,T_=f763)=>(15<=T_(h_) && T_(h_)<=17);
const f767=(h_)=>f69(h_,"Met 15-17 pt. nodig je uit met 3♥.",f65(h_,"♥",6));
const f768=(h_,T_=f763)=>(T_(h_)>=18);
const f769=(h_)=>f69(h_,"Vanaf 18 pt. bied je 4♥.",f65(h_,"♥",6));
const f770=(h_,m_="♣",M_="♥")=>((gelijk(f672(plus("1",m_),h_),plus("2",M_))) && ((h_.p>=9) || (f64(h_)<=8)));
const f771=(h_)=>(h_.p<=8);
const f772=(h_)=>(h_.p>=9);
const f773=(h_,m_="♣",M_="♠")=>((h_.p>=12) && (gelijk(f243(h_,0),plus("1",m_))) && (h_.n(M_)>=3));
const f774=(h_,f_=f773)=>(f248(h_) && f_(h_));
const f775=(h_,M_="♠")=>f66(h_,M_,6);
const f776=(h_,T_=f775)=>(T_(h_)<=14);
const f777=(h_)=>f69(h_,"T/m 14 pt. pas je.",f65(h_,"♠",6));
const f778=(h_,T_=f775)=>(15<=T_(h_) && T_(h_)<=17);
const f779=(h_)=>f69(h_,"Met 15-17 pt. nodig je uit met 3♠.",f65(h_,"♠",6));
const f780=(h_,T_=f775)=>(T_(h_)>=18);
const f781=(h_)=>f69(h_,"Vanaf 18 pt. bied je 4♠.",f65(h_,"♠",6));
const f782=(h_,m_="♣",M_="♠")=>((gelijk(f672(plus("1",m_),h_),plus("2",M_))) && ((h_.p>=9) || (f64(h_)<=8)));
const f783=(h_,m_="♦",M_="♥")=>((h_.p>=12) && (gelijk(f243(h_,0),plus("1",m_))) && (h_.n(M_)>=3));
const f784=(h_,f_=f783)=>(f248(h_) && f_(h_));
const f785=(h_,m_="♦",M_="♥")=>((gelijk(f672(plus("1",m_),h_),plus("2",M_))) && ((h_.p>=9) || (f64(h_)<=8)));
const f786=(h_,m_="♦",M_="♠")=>((h_.p>=12) && (gelijk(f243(h_,0),plus("1",m_))) && (h_.n(M_)>=3));
const f787=(h_,f_=f786)=>(f248(h_) && f_(h_));
const f788=(h_,m_="♦",M_="♠")=>((gelijk(f672(plus("1",m_),h_),plus("2",M_))) && ((h_.p>=9) || (f64(h_)<=8)));
const f789=(h_,M_="♥")=>(gelijk(f672(plus("1",M_),h_),"1SA"));
const f790=(h_,s_="♣")=>((h_.n(s_)>=4) && (h_.p<=8));
const f791=(h_,s_="♣",M_="♥")=>((gelijk(h_.n(M_),2)) && (h_.n(s_)<=3) && (h_.p<=8));
const f792=(h_,s_="♣")=>((h_.n(s_)<=3) && (h_.p>=9));
const f793=(h_,s_="♣")=>((h_.n(s_)>=4) && (h_.p>=9));
const f794=(h_,s_="♦")=>((h_.n(s_)>=4) && (h_.p<=8));
const f795=(h_,s_="♦",M_="♥")=>((gelijk(h_.n(M_),2)) && (h_.n(s_)<=3) && (h_.p<=8));
const f796=(h_,s_="♦")=>((h_.n(s_)<=3) && (h_.p>=9));
const f797=(h_,s_="♦")=>((h_.n(s_)>=4) && (h_.p>=9));
const f798=(h_,M_="♠")=>(gelijk(f672(plus("1",M_),h_),"1SA"));
const f799=(h_,s_="♣",M_="♠")=>((gelijk(h_.n(M_),2)) && (h_.n(s_)<=3) && (h_.p<=8));
const f800=(h_,s_="♦",M_="♠")=>((gelijk(h_.n(M_),2)) && (h_.n(s_)<=3) && (h_.p<=8));
const f801=(h_,s_="♥")=>((h_.n(s_)>=4) && (h_.p<=8));
const f802=(h_,s_="♥",M_="♠")=>((gelijk(h_.n(M_),2)) && (h_.n(s_)<=3) && (h_.p<=8));
const f803=(h_,s_="♥")=>((h_.n(s_)<=3) && (h_.p>=9));
const f804=(h_,s_="♥")=>((h_.n(s_)>=4) && (h_.p>=9));
const f805=(h_,o_="♣")=>(gelijk(f672(plus("1",o_),h_),"1SA"));
const f806=(h_)=>(gelijk(h_.p,6));
const f807=(h_)=>(h_.p>=7);
const f808=(h_)=>[h_.p," pt. tegenover 18-19: 3SA. Passen doe je alleen met 6 pt."].join('');
const f809=(h_,o_="♦")=>(gelijk(f672(plus("1",o_),h_),"1SA"));
const f810=(h_,o_="♥")=>(gelijk(f672(plus("1",o_),h_),"1SA"));
const f811=(h_,o_="♠")=>(gelijk(f672(plus("1",o_),h_),"1SA"));
const f812=(h_,m_="♣")=>((h_.p>=12) && (gelijk(f243(h_,0),plus("1",m_))));
const f813=(h_,f_=f812)=>(f248(h_) && f_(h_));
const f814=(h_,m_="♣")=>(()=>{const u=[];for(const s_ of "♣♦♥♠")if(((!gelijk(s_,m_)) && (h_.n(s_)>=4)))u.push(s_);return u})();
const f815=(h_,m_="♣",vier_=f814)=>((gelijk(h_.n(m_),6)) && !waar(vier_(h_)));
const f816=(h_,zes_=f815)=>(zes_(h_) && (h_.p<=14));
const f817=(h_,zes_=f815)=>(zes_(h_) && (15<=h_.p && h_.p<=17));
const f818=(h_,s_="♦",m_="♣",vier_=f814)=>((h_.n(m_)>=5) && (h_.n(m_)>h_.n(s_)) && (gelijk(vier_(h_),[s_])) && (16<=h_.p && h_.p<=19));
const f819=(h_,s_="♥",m_="♣",vier_=f814)=>((h_.n(m_)>=5) && (h_.n(m_)>h_.n(s_)) && (gelijk(vier_(h_),[s_])) && (16<=h_.p && h_.p<=19));
const f820=(h_,s_="♠",m_="♣",vier_=f814)=>((h_.n(m_)>=5) && (h_.n(m_)>h_.n(s_)) && (gelijk(vier_(h_),[s_])) && (16<=h_.p && h_.p<=19));
const f821=(h_,m_="♣")=>((12<=h_.p && h_.p<=17) && h_.bal && (gelijk(f243(h_,0),plus("1",m_))));
const f822=(h_,f_=f821)=>(f248(h_) && f_(h_));
const f823=(h_)=>(h_.p<=12);
const f824=(h_)=>(h_.p>=13);
const f825=(h_,m_="♣",M_="♥")=>((gelijk(f672(plus("1",m_),h_),plus("1",M_))) && (h_.n(op({"♥":"♠","♠":"♥"},M_))<=4) && (h_.n(m_)<=3));
const f826=(h_,M_="♥")=>((h_.p<=10) && (h_.n(M_)<=5));
const f827=(h_)=>(h_.bal && (11<=h_.p && h_.p<=12));
const f828=(h_)=>(h_.bal && (13<=h_.p && h_.p<=15));
const f829=(h_,m_="♣",M_="♥")=>((h_.p>=12) && (gelijk(h_.n(m_),6)) && (gelijk(f672(["1",m_," > 1",M_].join(''),h_),plus("2",m_))));
const f830=(h_,f_=f829)=>(f248(h_) && f_(h_));
const f831=(h_,m_="♣",M_="♠")=>((gelijk(f672(plus("1",m_),h_),plus("1",M_))) && (h_.n(op({"♥":"♠","♠":"♥"},M_))<=4) && (h_.n(m_)<=3));
const f832=(h_,M_="♠")=>((h_.p<=10) && (h_.n(M_)<=5));
const f833=(h_,m_="♣",M_="♠")=>((h_.p>=12) && (gelijk(h_.n(m_),6)) && (gelijk(f672(["1",m_," > 1",M_].join(''),h_),plus("2",m_))));
const f834=(h_,f_=f833)=>(f248(h_) && f_(h_));
const f835=(h_,m_="♣")=>((h_.p>=12) && (gelijk(f672(["1",m_," > 1♥"].join(''),h_),"1♠")) && (h_.n(m_)<=5) && (op(h_.q,1)<5));
const f836=(h_)=>(f835(h_) || ((h_.p>=12) && (gelijk(h_.n("♣"),6)) && (gelijk(f672(["1","♣"," > 1♥"].join(''),h_),"1♠"))));
const f837=(h_,f_=f836)=>(f248(h_) && f_(h_));
const f838=(h_,m_="♣")=>(h_.n(m_)<6);
const f839=(h_,g_=f87)=>(f838(h_) && g_(h_));
const f840=(h_)=>[h_.p," pt.: passen. Vanaf 16 pt. nodig je uit met 2SA."].join('');
const f841=(h_)=>(16<=h_.p && h_.p<=17);
const f842=(h_,g_=f841)=>(f838(h_) && g_(h_));
const f843=(h_,m_="♣")=>((gelijk(h_.n(m_),6)) && (h_.p<=14));
const f844=(h_,m_="♣")=>((gelijk(h_.n(m_),6)) && (15<=h_.p && h_.p<=17));
const f845=(h_,n_="1♣ > 1♥ > 1♠")=>(gelijk(f672(n_,h_),"1SA"));
const f846=(h_,m_="♦")=>((h_.p>=12) && (gelijk(f243(h_,0),plus("1",m_))));
const f847=(h_,f_=f846)=>(f248(h_) && f_(h_));
const f848=(h_,m_="♦")=>(()=>{const u=[];for(const s_ of "♣♦♥♠")if(((!gelijk(s_,m_)) && (h_.n(s_)>=4)))u.push(s_);return u})();
const f849=(h_,m_="♦",vier_=f848)=>((gelijk(h_.n(m_),6)) && !waar(vier_(h_)));
const f850=(h_,zes_=f849)=>(zes_(h_) && (h_.p<=14));
const f851=(h_,zes_=f849)=>(zes_(h_) && (15<=h_.p && h_.p<=17));
const f852=(h_,s_="♥",m_="♦",vier_=f848)=>((h_.n(m_)>=5) && (h_.n(m_)>h_.n(s_)) && (gelijk(vier_(h_),[s_])) && (16<=h_.p && h_.p<=19));
const f853=(h_,s_="♠",m_="♦",vier_=f848)=>((h_.n(m_)>=5) && (h_.n(m_)>h_.n(s_)) && (gelijk(vier_(h_),[s_])) && (16<=h_.p && h_.p<=19));
const f854=(h_,m_="♦")=>((12<=h_.p && h_.p<=17) && h_.bal && (gelijk(f243(h_,0),plus("1",m_))));
const f855=(h_,f_=f854)=>(f248(h_) && f_(h_));
const f856=(h_,m_="♦",M_="♥")=>((gelijk(f672(plus("1",m_),h_),plus("1",M_))) && (h_.n(op({"♥":"♠","♠":"♥"},M_))<=4) && (h_.n(m_)<=3));
const f857=(h_,m_="♦",M_="♥")=>((h_.p>=12) && (gelijk(h_.n(m_),6)) && (gelijk(f672(["1",m_," > 1",M_].join(''),h_),plus("2",m_))));
const f858=(h_,f_=f857)=>(f248(h_) && f_(h_));
const f859=(h_,m_="♦",M_="♠")=>((gelijk(f672(plus("1",m_),h_),plus("1",M_))) && (h_.n(op({"♥":"♠","♠":"♥"},M_))<=4) && (h_.n(m_)<=3));
const f860=(h_,m_="♦",M_="♠")=>((h_.p>=12) && (gelijk(h_.n(m_),6)) && (gelijk(f672(["1",m_," > 1",M_].join(''),h_),plus("2",m_))));
const f861=(h_,f_=f860)=>(f248(h_) && f_(h_));
const f862=(h_,m_="♦")=>((h_.p>=12) && (gelijk(f672(["1",m_," > 1♥"].join(''),h_),"1♠")) && (h_.n(m_)<=5) && (op(h_.q,1)<5));
const f863=(h_)=>(f862(h_) || ((h_.p>=12) && (gelijk(h_.n("♦"),6)) && (gelijk(f672(["1","♦"," > 1♥"].join(''),h_),"1♠"))));
const f864=(h_,f_=f863)=>(f248(h_) && f_(h_));
const f865=(h_,m_="♦")=>(h_.n(m_)<6);
const f866=(h_,g_=f87)=>(f865(h_) && g_(h_));
const f867=(h_,g_=f841)=>(f865(h_) && g_(h_));
const f868=(h_,m_="♦")=>((gelijk(h_.n(m_),6)) && (h_.p<=14));
const f869=(h_,m_="♦")=>((gelijk(h_.n(m_),6)) && (15<=h_.p && h_.p<=17));
const f870=(h_,n_="1♦ > 1♥ > 1♠")=>(gelijk(f672(n_,h_),"1SA"));
const f871=(h_)=>(h_.p<=21);
const f872=(h_)=>(gelijk(h_.p,22));
const f873=(h_,a_="1♣",M_="♥")=>(gelijk(f672(a_,h_),plus("1",M_)));
const f874=(h_,T_=f67)=>(T_(h_)<=8);
const f875=(h_)=>f69(h_,"6-8 pt. is een minimum: passen.",f65(h_,"♥",4));
const f876=(h_,T_=f67)=>(T_(h_)>=9);
const f877=(h_)=>f69(h_,"Vanaf 9 pt. bied je de manche.",f65(h_,"♥",4));
const f878=(h_,a_="1♣",M_="♠")=>(gelijk(f672(a_,h_),plus("1",M_)));
const f879=(h_,T_=f79)=>(T_(h_)<=8);
const f880=(h_)=>f69(h_,"6-8 pt. is een minimum: passen.",f65(h_,"♠",4));
const f881=(h_,T_=f79)=>(T_(h_)>=9);
const f882=(h_)=>f69(h_,"Vanaf 9 pt. bied je de manche.",f65(h_,"♠",4));
const f883=(h_,a_="1♦",M_="♥")=>(gelijk(f672(a_,h_),plus("1",M_)));
const f884=(h_,a_="1♦",M_="♠")=>(gelijk(f672(a_,h_),plus("1",M_)));
const f885=(h_,a_="1♥",M_="♠")=>(gelijk(f672(a_,h_),plus("1",M_)));
const f886=(h_,n_="1♣ > 1♥")=>(gelijk(f672(n_,h_),"2SA"));
const f887=(h_,f_=f886)=>(f248(h_) && f_(h_));
const f888=(h_)=>(gelijk(h_.p,18));
const f889=(h_)=>(gelijk(h_.p,19));
const f890=(h_,n_="1♣ > 1♠")=>(gelijk(f672(n_,h_),"2SA"));
const f891=(h_,f_=f890)=>(f248(h_) && f_(h_));
const f892=(h_,n_="1♦ > 1♥")=>(gelijk(f672(n_,h_),"2SA"));
const f893=(h_,f_=f892)=>(f248(h_) && f_(h_));
const f894=(h_,n_="1♦ > 1♠")=>(gelijk(f672(n_,h_),"2SA"));
const f895=(h_,f_=f894)=>(f248(h_) && f_(h_));
const f896=(h_)=>(8<=h_.p && h_.p<=9);
const f897=(h_,M_="♥")=>(h_.n(M_)>=3);
const f898=(h_,M_="♠")=>(h_.n(M_)>=3);
const f899=(h_,M_="♠")=>(h_.n(M_)<4);
const f900=(h_,M_="♥")=>(h_.n(M_)<4);
const f901=(h_)=>((gelijk(h_.S,4)) && (gelijk(h_.p,22)));
const f902=(h_)=>!((gelijk(h_.S,4)) && (gelijk(h_.p,22)));
const f903=(h_)=>(h_.p<=9);
const f904=(h_,rest_=["♦","♥","♠"],s_="♣")=>((11<=h_.p && h_.p<=15) && alle((()=>{const u=[];for(const x_ of rest_)u.push((3<=h_.n(x_) && h_.n(x_)<=4));return u})()) && (h_.n(s_)<=2));
const f905=(h_,rest_=["♦","♥","♠"])=>((17<=h_.p && h_.p<=20) && (gelijk(som((()=>{const u=[];for(const x_ of rest_)u.push((h_.n(x_)>=5));return u})()),1)) && (max(h_.l)<=6));
const f906=(h_,un_=["♥","♠"],mn_=["♦"])=>((10<=h_.p && h_.p<=15) && een((()=>{const u=[];for(const M_ of un_)u.push((gelijk(h_.n(M_),4)));return u})()) && een((()=>{const u=[];for(const m_ of mn_)u.push((h_.n(m_)>=5));return u})()) && alle((()=>{const u=[];for(const M_ of un_)u.push((h_.n(M_)<5));return u})()));
const f907=(h_)=>((h_.S>=4) && (h_.H>=4) && (plus(h_.S,h_.H)<=9) && (6<=h_.p && h_.p<=10));
const f908=(h_)=>((h_.S>=5) && (h_.H>=5) && (8<=h_.p && h_.p<=11));
const f909=(h_,x_="♦",rest_=["♦","♥","♠"],un_=["♥","♠"])=>((11<=h_.p && h_.p<=15) && (h_.n(x_)>=5) && alle((()=>{const u=[];for(const y_ of rest_)if((!gelijk(y_,x_)))u.push((h_.n(y_)<4));return u})()));
const f910=(h_,x_="♥",rest_=["♦","♥","♠"],un_=["♥","♠"])=>((11<=h_.p && h_.p<=15) && (h_.n(x_)>=5) && alle((()=>{const u=[];for(const y_ of rest_)if((!gelijk(y_,x_)))u.push((h_.n(y_)<4));return u})()));
const f911=(h_,x_="♠",rest_=["♦","♥","♠"],un_=["♥","♠"])=>((11<=h_.p && h_.p<=15) && (h_.n(x_)>=5) && alle((()=>{const u=[];for(const y_ of rest_)if((!gelijk(y_,x_)))u.push((h_.n(y_)<4));return u})()));
const f912=(h_)=>((16<=h_.p && h_.p<=20) && h_.bal);
const f913=(h_,rest_=["♣","♥","♠"],s_="♦")=>((11<=h_.p && h_.p<=15) && alle((()=>{const u=[];for(const x_ of rest_)u.push((3<=h_.n(x_) && h_.n(x_)<=4));return u})()) && (h_.n(s_)<=2));
const f914=(h_,rest_=["♣","♥","♠"])=>((17<=h_.p && h_.p<=20) && (gelijk(som((()=>{const u=[];for(const x_ of rest_)u.push((h_.n(x_)>=5));return u})()),1)) && (max(h_.l)<=6));
const f915=(h_,un_=["♥","♠"],mn_=["♣"])=>((10<=h_.p && h_.p<=15) && een((()=>{const u=[];for(const M_ of un_)u.push((gelijk(h_.n(M_),4)));return u})()) && een((()=>{const u=[];for(const m_ of mn_)u.push((h_.n(m_)>=5));return u})()) && alle((()=>{const u=[];for(const M_ of un_)u.push((h_.n(M_)<5));return u})()));
const f916=(h_,x_="♣",rest_=["♣","♥","♠"])=>((10<=h_.p && h_.p<=15) && (h_.n(x_)>=5) && alle((()=>{const u=[];for(const y_ of rest_)if((!gelijk(y_,x_)))u.push((h_.n(y_)<4));return u})()));
const f917=(h_,x_="♥",rest_=["♣","♥","♠"],un_=["♥","♠"])=>((11<=h_.p && h_.p<=15) && (h_.n(x_)>=5) && alle((()=>{const u=[];for(const y_ of rest_)if((!gelijk(y_,x_)))u.push((h_.n(y_)<4));return u})()));
const f918=(h_,x_="♠",rest_=["♣","♥","♠"],un_=["♥","♠"])=>((11<=h_.p && h_.p<=15) && (h_.n(x_)>=5) && alle((()=>{const u=[];for(const y_ of rest_)if((!gelijk(y_,x_)))u.push((h_.n(y_)<4));return u})()));
const f919=(h_,rest_=["♣","♦","♠"],s_="♥")=>((11<=h_.p && h_.p<=15) && alle((()=>{const u=[];for(const x_ of rest_)u.push((3<=h_.n(x_) && h_.n(x_)<=4));return u})()) && (h_.n(s_)<=2));
const f920=(h_,rest_=["♣","♦","♠"])=>((17<=h_.p && h_.p<=20) && (gelijk(som((()=>{const u=[];for(const x_ of rest_)u.push((h_.n(x_)>=5));return u})()),1)) && (max(h_.l)<=6));
const f921=(h_,un_=["♠"],mn_=["♣","♦"])=>((10<=h_.p && h_.p<=15) && een((()=>{const u=[];for(const M_ of un_)u.push((gelijk(h_.n(M_),4)));return u})()) && een((()=>{const u=[];for(const m_ of mn_)u.push((h_.n(m_)>=5));return u})()) && alle((()=>{const u=[];for(const M_ of un_)u.push((h_.n(M_)<5));return u})()));
const f922=(h_,o_="♠",r_=[6,10])=>((h_.n(o_)>=5) && (max(h_.C,h_.D)>=5) && (op(r_,0)<=h_.p && h_.p<=op(r_,1)));
const f923=(h_)=>((h_.C>=5) && (h_.D>=5) && (8<=h_.p && h_.p<=11));
const f924=(h_,x_="♣",rest_=["♣","♦","♠"])=>((10<=h_.p && h_.p<=15) && (h_.n(x_)>=5) && alle((()=>{const u=[];for(const y_ of rest_)if((!gelijk(y_,x_)))u.push((h_.n(y_)<4));return u})()));
const f925=(h_,x_="♦",rest_=["♣","♦","♠"])=>((10<=h_.p && h_.p<=15) && (h_.n(x_)>=5) && alle((()=>{const u=[];for(const y_ of rest_)if((!gelijk(y_,x_)))u.push((h_.n(y_)<4));return u})()));
const f926=(h_,x_="♠",rest_=["♣","♦","♠"],un_=["♠"])=>((11<=h_.p && h_.p<=15) && (h_.n(x_)>=5) && alle((()=>{const u=[];for(const y_ of rest_)if((!gelijk(y_,x_)))u.push((h_.n(y_)<4));return u})()));
const f927=(h_,rest_=["♣","♦","♥"],s_="♠")=>((11<=h_.p && h_.p<=15) && alle((()=>{const u=[];for(const x_ of rest_)u.push((3<=h_.n(x_) && h_.n(x_)<=4));return u})()) && (h_.n(s_)<=2));
const f928=(h_,rest_=["♣","♦","♥"])=>((17<=h_.p && h_.p<=20) && (gelijk(som((()=>{const u=[];for(const x_ of rest_)u.push((h_.n(x_)>=5));return u})()),1)) && (max(h_.l)<=6));
const f929=(h_,un_=["♥"],mn_=["♣","♦"])=>((10<=h_.p && h_.p<=15) && een((()=>{const u=[];for(const M_ of un_)u.push((gelijk(h_.n(M_),4)));return u})()) && een((()=>{const u=[];for(const m_ of mn_)u.push((h_.n(m_)>=5));return u})()) && alle((()=>{const u=[];for(const M_ of un_)u.push((h_.n(M_)<5));return u})()));
const f930=(h_,o_="♥",r_=[8,11])=>((h_.n(o_)>=5) && (max(h_.C,h_.D)>=5) && (op(r_,0)<=h_.p && h_.p<=op(r_,1)));
const f931=(h_,x_="♣",rest_=["♣","♦","♥"])=>((10<=h_.p && h_.p<=15) && (h_.n(x_)>=5) && alle((()=>{const u=[];for(const y_ of rest_)if((!gelijk(y_,x_)))u.push((h_.n(y_)<4));return u})()));
const f932=(h_,x_="♦",rest_=["♣","♦","♥"])=>((10<=h_.p && h_.p<=15) && (h_.n(x_)>=5) && alle((()=>{const u=[];for(const y_ of rest_)if((!gelijk(y_,x_)))u.push((h_.n(y_)<4));return u})()));
const f933=(h_,x_="♥",rest_=["♣","♦","♥"])=>((10<=h_.p && h_.p<=15) && (h_.n(x_)>=5) && alle((()=>{const u=[];for(const y_ of rest_)if((!gelijk(y_,x_)))u.push((h_.n(y_)<4));return u})()));
const f934=(h_)=>((h_.S>=4) && (h_.H>=4) && (plus(h_.S,h_.H)<=9) && (10<=h_.p && h_.p<=15));
const f935=(h_)=>((max(h_.S,h_.H)>=6) && (min(h_.S,h_.H)<4) && (max(h_.D,h_.C)<5) && (10<=h_.p && h_.p<=15));
const f936=(h_,M_="♥")=>((gelijk(h_.n(M_),5)) && (h_.n(op({"♥":"♠","♠":"♥"},M_))<4) && (max(h_.C,h_.D)>=4) && (10<=h_.p && h_.p<=15));
const f937=(h_,M_="♠")=>((gelijk(h_.n(M_),5)) && (h_.n(op({"♥":"♠","♠":"♥"},M_))<4) && (max(h_.C,h_.D)>=4) && (10<=h_.p && h_.p<=15));
const f938=(h_)=>((h_.C>=5) && (h_.D>=5) && (10<=h_.p && h_.p<=15));
const f939=(h_)=>((16<=h_.p && h_.p<=18) && h_.bal);
const f940=(h_)=>((11<=h_.p && h_.p<=15) && h_.bal && (max(h_.S,h_.H)<5) && !(gelijk(h_.S,h_.H) && gelijk(h_.H,4)));
const f941=(h_,rest_=["♣","♥","♠"],X_="♦")=>((13<=h_.p && h_.p<=15) && alle((()=>{const u=[];for(const x_ of rest_)u.push((3<=h_.n(x_) && h_.n(x_)<=4));return u})()) && (h_.n(X_)<=2));
const f942=(h_)=>((16<=h_.p && h_.p<=18) && h_.bal && (max(h_.S,h_.H)<5));
const f943=(h_,x_="♣",rest_=["♣","♥","♠"])=>((12<=h_.p && h_.p<=15) && (h_.n(x_)>=6) && alle((()=>{const u=[];for(const y_ of rest_)if((!gelijk(y_,x_)))u.push((h_.n(y_)<4));return u})()) && (len(snij(uniek(h_.k(x_)),uniek("AHV")))>=2));
const f944=(h_)=>som((()=>{const u=[];for(const k_ of h_.h)u.push(f240(k_));return u})());
const f945=(h_,a_=["♥","♠"])=>((14<=h_.p && h_.p<=18) && alle((()=>{const u=[];for(const x_ of a_)u.push((h_.n(x_)>=5));return u})()) && (!waar(true) || (f944(h_)<=5)));
const f946=(h_,M_)=>(len(snij(uniek(h_.k(M_)),uniek("AHV")))>=2);
const f947=(h_,x_="♥",rest_=["♣","♥","♠"])=>(alle((()=>{const u=[];for(const y_ of rest_)if((!gelijk(y_,x_)))u.push((h_.n(y_)<4));return u})()) && f946(h_,x_));
const f948=(h_,x_="♥",kort_=f947)=>(kort_(h_) && (gelijk(h_.n(x_),5)) && (10<=h_.p && h_.p<=15));
const f949=(h_,x_="♥",kort_=f947)=>(kort_(h_) && (gelijk(h_.n(x_),6)) && (10<=h_.p && h_.p<=11));
const f950=(h_,x_="♥",kort_=f947)=>(kort_(h_) && (gelijk(h_.n(x_),6)) && (12<=h_.p && h_.p<=15));
const f951=(h_,x_="♠",rest_=["♣","♥","♠"])=>(alle((()=>{const u=[];for(const y_ of rest_)if((!gelijk(y_,x_)))u.push((h_.n(y_)<4));return u})()) && f946(h_,x_));
const f952=(h_,x_="♠",kort_=f951)=>(kort_(h_) && (gelijk(h_.n(x_),5)) && (10<=h_.p && h_.p<=15));
const f953=(h_,x_="♠",kort_=f951)=>(kort_(h_) && (gelijk(h_.n(x_),6)) && (10<=h_.p && h_.p<=11));
const f954=(h_,x_="♠",kort_=f951)=>(kort_(h_) && (gelijk(h_.n(x_),6)) && (12<=h_.p && h_.p<=15));
const f955=(h_,rest_=["♣","♦","♠"],X_="♥")=>((13<=h_.p && h_.p<=15) && alle((()=>{const u=[];for(const x_ of rest_)u.push((3<=h_.n(x_) && h_.n(x_)<=4));return u})()) && (h_.n(X_)<=2));
const f956=(h_,x_="♣",rest_=["♣","♦","♠"])=>((12<=h_.p && h_.p<=15) && (h_.n(x_)>=6) && alle((()=>{const u=[];for(const y_ of rest_)if((!gelijk(y_,x_)))u.push((h_.n(y_)<4));return u})()) && (len(snij(uniek(h_.k(x_)),uniek("AHV")))>=2));
const f957=(h_,x_="♦",rest_=["♣","♦","♠"])=>((12<=h_.p && h_.p<=15) && (h_.n(x_)>=6) && alle((()=>{const u=[];for(const y_ of rest_)if((!gelijk(y_,x_)))u.push((h_.n(y_)<4));return u})()) && (len(snij(uniek(h_.k(x_)),uniek("AHV")))>=2));
const f958=(h_,a_=["♣","♠"])=>((14<=h_.p && h_.p<=18) && alle((()=>{const u=[];for(const x_ of a_)u.push((h_.n(x_)>=5));return u})()) && (!waar(true) || (f944(h_)<=5)));
const f959=(h_,a_=["♦","♠"])=>((14<=h_.p && h_.p<=18) && alle((()=>{const u=[];for(const x_ of a_)u.push((h_.n(x_)>=5));return u})()) && (!waar(true) || (f944(h_)<=5)));
const f960=(h_,a_=["♣","♦"])=>((14<=h_.p && h_.p<=18) && alle((()=>{const u=[];for(const x_ of a_)u.push((h_.n(x_)>=5));return u})()) && (!waar(true) || (f944(h_)<=5)));
const f961=(h_,x_="♠",rest_=["♣","♦","♠"])=>(alle((()=>{const u=[];for(const y_ of rest_)if((!gelijk(y_,x_)))u.push((h_.n(y_)<4));return u})()) && f946(h_,x_));
const f962=(h_,x_="♠",kort_=f961)=>(kort_(h_) && (gelijk(h_.n(x_),5)) && (10<=h_.p && h_.p<=15));
const f963=(h_,x_="♠",kort_=f961)=>(kort_(h_) && (gelijk(h_.n(x_),6)) && (10<=h_.p && h_.p<=11));
const f964=(h_,x_="♠",kort_=f961)=>(kort_(h_) && (gelijk(h_.n(x_),6)) && (12<=h_.p && h_.p<=15));
const f965=(h_,rest_=["♣","♦","♥"],X_="♠")=>((13<=h_.p && h_.p<=15) && alle((()=>{const u=[];for(const x_ of rest_)u.push((3<=h_.n(x_) && h_.n(x_)<=4));return u})()) && (h_.n(X_)<=2));
const f966=(h_,x_="♣",rest_=["♣","♦","♥"])=>((12<=h_.p && h_.p<=15) && (h_.n(x_)>=6) && alle((()=>{const u=[];for(const y_ of rest_)if((!gelijk(y_,x_)))u.push((h_.n(y_)<4));return u})()) && (len(snij(uniek(h_.k(x_)),uniek("AHV")))>=2));
const f967=(h_,x_="♦",rest_=["♣","♦","♥"])=>((12<=h_.p && h_.p<=15) && (h_.n(x_)>=6) && alle((()=>{const u=[];for(const y_ of rest_)if((!gelijk(y_,x_)))u.push((h_.n(y_)<4));return u})()) && (len(snij(uniek(h_.k(x_)),uniek("AHV")))>=2));
const f968=(h_,x_="♥",rest_=["♣","♦","♥"])=>((12<=h_.p && h_.p<=15) && (h_.n(x_)>=6) && alle((()=>{const u=[];for(const y_ of rest_)if((!gelijk(y_,x_)))u.push((h_.n(y_)<4));return u})()) && (len(snij(uniek(h_.k(x_)),uniek("AHV")))>=2));
const f969=(h_,a_=["♣","♥"])=>((14<=h_.p && h_.p<=18) && alle((()=>{const u=[];for(const x_ of a_)u.push((h_.n(x_)>=5));return u})()) && (!waar(true) || (f944(h_)<=5)));
const f970=(h_,a_=["♦","♥"])=>((14<=h_.p && h_.p<=18) && alle((()=>{const u=[];for(const x_ of a_)u.push((h_.n(x_)>=5));return u})()) && (!waar(true) || (f944(h_)<=5)));
const f971=(h_,s_="♣")=>((h_.n(s_)<5) && (max(h_.l)<=5));
const f972=(h_,x_,A_=["♦","♥","♠"])=>((h_.n(x_)>=4) && alle((()=>{const u=[];for(const y_ of A_)if((!gelijk(y_,x_)))u.push((h_.n(y_)<h_.n(x_)));return u})()));
const f973=(h_,x_="♦",lang_=f972)=>((h_.p<=7) && lang_(h_,x_));
const f974=(h_,x_="♥",lang_=f972)=>((h_.p<=7) && lang_(h_,x_));
const f975=(h_,x_="♠",lang_=f972)=>((h_.p<=7) && lang_(h_,x_));
const f976=(h_,s_="♦")=>((h_.n(s_)<5) && (max(h_.l)<=5));
const f977=(h_,x_,A_=["♣","♥","♠"])=>((h_.n(x_)>=4) && alle((()=>{const u=[];for(const y_ of A_)if((!gelijk(y_,x_)))u.push((h_.n(y_)<h_.n(x_)));return u})()));
const f978=(h_,x_="♣",lang_=f977)=>((h_.p<=7) && lang_(h_,x_));
const f979=(h_,x_="♥",lang_=f977)=>((h_.p<=7) && lang_(h_,x_));
const f980=(h_,x_="♠",lang_=f977)=>((h_.p<=7) && lang_(h_,x_));
const f981=(h_,s_="♥")=>((h_.n(s_)<5) && (max(h_.l)<=5));
const f982=(h_,x_,A_=["♣","♦","♠"])=>((h_.n(x_)>=4) && alle((()=>{const u=[];for(const y_ of A_)if((!gelijk(y_,x_)))u.push((h_.n(y_)<h_.n(x_)));return u})()));
const f983=(h_,x_="♣",lang_=f982)=>((h_.p<=7) && lang_(h_,x_));
const f984=(h_,x_="♦",lang_=f982)=>((h_.p<=7) && lang_(h_,x_));
const f985=(h_,x_="♠",lang_=f982)=>((h_.p<=7) && lang_(h_,x_));
const f986=(h_,s_="♠")=>((h_.n(s_)<5) && (max(h_.l)<=5));
const f987=(h_,x_,A_=["♣","♦","♥"])=>((h_.n(x_)>=4) && alle((()=>{const u=[];for(const y_ of A_)if((!gelijk(y_,x_)))u.push((h_.n(y_)<h_.n(x_)));return u})()));
const f988=(h_,x_="♣",lang_=f987)=>((h_.p<=7) && lang_(h_,x_));
const f989=(h_,x_="♦",lang_=f987)=>((h_.p<=7) && lang_(h_,x_));
const f990=(h_,x_="♥",lang_=f987)=>((h_.p<=7) && lang_(h_,x_));
const f991=(h_)=>(max(h_.l)<=6);
const f992=(h_,y_="♦")=>((h_.p<=7) && (h_.n(y_)<=3));
const f993=(h_,y_="♥")=>((h_.p<=7) && (h_.n(y_)<=3));
const f994=(h_,y_="♠")=>((h_.p<=7) && (h_.n(y_)<=3));
const f995=(h_,m_="♦")=>((h_.p<=7) && (h_.n(m_)>=3) && (max(h_.S,h_.H)<=3));
const f996=(h_,m_="♦")=>((h_.p<=7) && (h_.n(m_)<=2) && (min(h_.S,h_.H)>=4));
const f997=(h_,m_="♣")=>((h_.p<=7) && (h_.n(m_)>=3) && (max(h_.S,h_.H)<=3));
const f998=(h_,m_="♣")=>((h_.p<=7) && (h_.n(m_)<=2) && (min(h_.S,h_.H)>=4));
const f999=(h_)=>((h_.C>=5) && (h_.D<5));
const f1000=(h_)=>((h_.D>=5) && (h_.C<5));
const f1001=(h_,M_="♠")=>((h_.p<=7) && (h_.n(M_)>=4));
const f1002=(h_,M_="♠")=>((h_.p<=7) && (h_.n(M_)<=2) && (min(h_.C,h_.D)>=3));
const f1003=(h_,M_="♥")=>((h_.p<=7) && (h_.n(M_)>=4));
const f1004=(h_,M_="♥")=>((h_.p<=7) && (h_.n(M_)<=2) && (min(h_.C,h_.D)>=3));
const f1005=(h_)=>((h_.p<=7) && (h_.H>=3) && (h_.H>h_.S));
const f1006=(h_)=>((h_.p<=7) && (h_.S>=3) && (h_.S>h_.H));
const f1007=(h_)=>((h_.p<=7) && (gelijk(h_.S,h_.H)));
const f1008=(h_)=>((8<=h_.p && h_.p<=11) && (h_.H>=4) && (h_.H>h_.S));
const f1009=(h_)=>((8<=h_.p && h_.p<=11) && (h_.S>=4) && (h_.S>h_.H));
const f1010=(h_)=>(h_.H>h_.S);
const f1011=(h_)=>((h_.p<=7) || ((8<=h_.p && h_.p<=11) && (h_.H<=2)));
const f1012=(h_)=>plus("2♥: partner past met ♥ of verbetert naar 2♠.",((h_.p>=8)?" Met 2♠ zou je kansen op de manche in ♥ beloven, en daar heb je geen steun.":""));
const f1013=(h_)=>((8<=h_.p && h_.p<=11) && (h_.H>=3) && (h_.S<=2));
const f1014=(h_)=>(12<=h_.p && h_.p<=15);
const f1015=(h_)=>(h_.H>=6);
const f1016=(h_)=>(h_.S>=6);
const f1017=(h_,M_="♥")=>(((2<=h_.n(M_) && h_.n(M_)<4) && (h_.p<=9)) || ((h_.n(M_)>=4) && (h_.p<=5)));
const f1018=(h_,M_="♥")=>(((gelijk(h_.n(M_),3)) && (h_.p>=6))?["Voor 3",M_," heb je een 4 krt. nodig: je speelt 2",M_,"."].join(''):["Te zwak om verder te gaan: je speelt 2",M_,"."].join(''));
const f1019=(h_,M_="♥")=>((h_.n(M_)>=4) && (6<=h_.p && h_.p<=9));
const f1020=(h_,M_="♥")=>((h_.n(M_)<=2) && (10<=h_.p && h_.p<=14));
const f1021=(h_,M_="♥")=>((h_.n(M_)<=1) && (min(h_.C,h_.D)>=3) && (h_.p<=9));
const f1022=(h_)=>((h_.C>=4) && (h_.D<4));
const f1023=(h_)=>((h_.D>=4) && (h_.C<4));
const f1024=(h_,M_="♠")=>(((2<=h_.n(M_) && h_.n(M_)<4) && (h_.p<=9)) || ((h_.n(M_)>=4) && (h_.p<=5)));
const f1025=(h_,M_="♠")=>(((gelijk(h_.n(M_),3)) && (h_.p>=6))?["Voor 3",M_," heb je een 4 krt. nodig: je speelt 2",M_,"."].join(''):["Te zwak om verder te gaan: je speelt 2",M_,"."].join(''));
const f1026=(h_,M_="♠")=>((h_.n(M_)>=4) && (6<=h_.p && h_.p<=9));
const f1027=(h_,M_="♠")=>((h_.n(M_)<=2) && (10<=h_.p && h_.p<=14));
const f1028=(h_,M_="♠")=>((h_.n(M_)<=1) && (min(h_.C,h_.D)>=3) && (h_.p<=9));
const f1029=(h_)=>((max(h_.l)<=6) && (h_.p<=11));
const f1030=(h_)=>(h_.C>h_.D);
const f1031=(h_)=>(h_.D>h_.C);
const f1032=(h_,X_="♦")=>((h_.n(X_)<=4) && (max(h_.l)<=6));
const f1033=(h_,rest_=["♣","♥","♠"])=>(()=>{const u=[];for(const x_ of rest_)if((h_.n(x_)>=4))u.push(x_);return u})();
const f1034=(h_,x_="♥",l4_=f1033)=>((h_.p<=7) && (gelijk(l4_(h_),[x_])));
const f1035=(h_,x_="♠",l4_=f1033)=>((h_.p<=7) && (gelijk(l4_(h_),[x_])));
const f1036=(h_,l4_=f1033,X_="♦")=>((h_.p<=7) && (gelijk(len(l4_(h_)),1)) && ((x=>"♣♦♥♠".indexOf(x))(op(l4_(h_),0))<(x=>"♣♦♥♠".indexOf(x))(X_)));
const f1037=(h_,x_="♣",l4_=f1033)=>((8<=h_.p && h_.p<=11) && (gelijk(l4_(h_),[x_])));
const f1038=(h_,x_="♥",l4_=f1033)=>((8<=h_.p && h_.p<=11) && (gelijk(l4_(h_),[x_])));
const f1039=(h_,x_="♠",l4_=f1033)=>((8<=h_.p && h_.p<=11) && (gelijk(l4_(h_),[x_])));
const f1040=(h_,X_="♦")=>((12<=h_.p && h_.p<=15) && h_.bal && h_.st(X_) && (max(h_.S,h_.H)<((!gelijk(X_,"♦"))?4:4)));
const f1041=(h_,X_="♦")=>((12<=h_.p && h_.p<=15) && h_.bal && h_.nost(X_) && (max(h_.S,h_.H)<4));
const f1042=(h_,x_,rest_=["♣","♥","♠"])=>(gelijk((()=>{const u=[];for(const y_ of rest_)if((h_.n(y_)>=4))u.push(y_);return u})(),[x_]));
const f1043=(h_,een4_=f1042)=>((h_.p<=7) && een4_(h_,"♣"));
const f1044=(h_,X_="♦",y_="♥")=>((11<=h_.p && h_.p<=13) && h_.bal && h_.st(X_) && (h_.n(y_)<=2) && (max(h_.l)<5));
const f1045=(h_,X_="♦",y_="♥")=>((14<=h_.p && h_.p<=15) && h_.bal && h_.st(X_) && (h_.n(y_)<=2) && (max(h_.l)<5));
const f1046=(h_,X_="♦",y_="♠")=>((11<=h_.p && h_.p<=13) && h_.bal && h_.st(X_) && (h_.n(y_)<=2) && (max(h_.l)<5));
const f1047=(h_,X_="♦",y_="♠")=>((14<=h_.p && h_.p<=15) && h_.bal && h_.st(X_) && (h_.n(y_)<=2) && (max(h_.l)<5));
const f1048=(h_,X_="♥")=>((h_.n(X_)<=4) && (max(h_.l)<=6));
const f1049=(h_,rest_=["♣","♦","♠"])=>(()=>{const u=[];for(const x_ of rest_)if((h_.n(x_)>=4))u.push(x_);return u})();
const f1050=(h_,x_="♠",l4_=f1049)=>((h_.p<=7) && (gelijk(l4_(h_),[x_])));
const f1051=(h_,l4_=f1049,X_="♥")=>((h_.p<=7) && (gelijk(len(l4_(h_)),1)) && ((x=>"♣♦♥♠".indexOf(x))(op(l4_(h_),0))<(x=>"♣♦♥♠".indexOf(x))(X_)));
const f1052=(h_,x_="♣",l4_=f1049)=>((8<=h_.p && h_.p<=11) && (gelijk(l4_(h_),[x_])));
const f1053=(h_,x_="♦",l4_=f1049)=>((8<=h_.p && h_.p<=11) && (gelijk(l4_(h_),[x_])));
const f1054=(h_,x_="♠",l4_=f1049)=>((8<=h_.p && h_.p<=11) && (gelijk(l4_(h_),[x_])));
const f1055=(h_,X_="♥")=>((12<=h_.p && h_.p<=15) && h_.bal && h_.st(X_) && (max(h_.S,h_.H)<((!gelijk(X_,"♦"))?4:4)));
const f1056=(h_,X_="♥")=>((12<=h_.p && h_.p<=15) && h_.bal && h_.nost(X_) && (max(h_.S,h_.H)<4));
const f1057=(h_,x_,rest_=["♣","♦","♠"])=>(gelijk((()=>{const u=[];for(const y_ of rest_)if((h_.n(y_)>=4))u.push(y_);return u})(),[x_]));
const f1058=(h_,een4_=f1057)=>((h_.p<=7) && een4_(h_,"♣"));
const f1059=(h_,x_="♦",een4_=f1057)=>((h_.p<=7) && een4_(h_,x_));
const f1060=(h_,X_="♥",y_="♠")=>((11<=h_.p && h_.p<=13) && h_.bal && h_.st(X_) && (h_.n(y_)<=2) && (max(h_.l)<5));
const f1061=(h_,X_="♥",y_="♠")=>((14<=h_.p && h_.p<=15) && h_.bal && h_.st(X_) && (h_.n(y_)<=2) && (max(h_.l)<5));
const f1062=(h_,X_="♠")=>((h_.n(X_)<=4) && (max(h_.l)<=6));
const f1063=(h_,rest_=["♣","♦","♥"])=>(()=>{const u=[];for(const x_ of rest_)if((h_.n(x_)>=4))u.push(x_);return u})();
const f1064=(h_,l4_=f1063,X_="♠")=>((h_.p<=7) && (gelijk(len(l4_(h_)),1)) && ((x=>"♣♦♥♠".indexOf(x))(op(l4_(h_),0))<(x=>"♣♦♥♠".indexOf(x))(X_)));
const f1065=(h_,x_="♣",l4_=f1063)=>((8<=h_.p && h_.p<=11) && (gelijk(l4_(h_),[x_])));
const f1066=(h_,x_="♦",l4_=f1063)=>((8<=h_.p && h_.p<=11) && (gelijk(l4_(h_),[x_])));
const f1067=(h_,x_="♥",l4_=f1063)=>((8<=h_.p && h_.p<=11) && (gelijk(l4_(h_),[x_])));
const f1068=(h_,X_="♠")=>((12<=h_.p && h_.p<=15) && h_.bal && h_.st(X_) && (max(h_.S,h_.H)<((!gelijk(X_,"♦"))?4:4)));
const f1069=(h_,X_="♠")=>((12<=h_.p && h_.p<=15) && h_.bal && h_.nost(X_) && (max(h_.S,h_.H)<4));
const f1070=(h_,x_,rest_=["♣","♦","♥"])=>(gelijk((()=>{const u=[];for(const y_ of rest_)if((h_.n(y_)>=4))u.push(y_);return u})(),[x_]));
const f1071=(h_,een4_=f1070)=>((h_.p<=7) && een4_(h_,"♣"));
const f1072=(h_,x_="♦",een4_=f1070)=>((h_.p<=7) && een4_(h_,x_));
const f1073=(h_,x_="♥",een4_=f1070)=>((h_.p<=7) && een4_(h_,x_));
const f1074=(h_,kw_)=>(waar(f569(h_))?"1♣":f243(h_,kw_));
const f1075=(b_,kw_)=>{var w_=(h_)=>{if((zit(b_,{"2♣":"6-10 pt. met 4/4 of 5/4 in de hoge kleuren: zwakke 2♣.","2♦":"6 krt. hoog en 9-11 pt.: Multi. Dat gaat voor de regel van 20.","1SA":"Evenwichtig met 14-17 pt.","2SA":"Evenwichtig met 20-22 pt.","1♠":"5+ krt. ♠ en genoeg om te openen (12 pt. of de regel van 20).","1♥":"5+ krt. ♥ en genoeg om te openen (12 pt. of de regel van 20).","1♦":"Geen 5 krt. hoog en niet geschikt voor 1SA: 1♦ met 4+ krt. ♦.","1♣":"Geen 5 krt. hoog en niet geschikt voor 1SA: 1♣."}))){return op({"2♣":"6-10 pt. met 4/4 of 5/4 in de hoge kleuren: zwakke 2♣.","2♦":"6 krt. hoog en 9-11 pt.: Multi. Dat gaat voor de regel van 20.","1SA":"Evenwichtig met 14-17 pt.","2SA":"Evenwichtig met 20-22 pt.","1♠":"5+ krt. ♠ en genoeg om te openen (12 pt. of de regel van 20).","1♥":"5+ krt. ♥ en genoeg om te openen (12 pt. of de regel van 20).","1♦":"Geen 5 krt. hoog en niet geschikt voor 1SA: 1♦ met 4+ krt. ♦.","1♣":"Geen 5 krt. hoog en niet geschikt voor 1SA: 1♣."},b_);}if((gelijk(b_,"pas"))){if((gelijk(max(h_.S,h_.H),7))){return ["7 krt., maar te weinig slagen: voor 3♥ of 3♠ heb je er ",(waar(kw_)?"kwetsbaar 7":"niet kwetsbaar 6")," nodig. Je past."].join('');}if((waar(kw_) && (max(h_.S,h_.H)>=5) && (h_.p>=6))){return "Kwetsbaar moet een 2♥/2♠-opening 10-11 pt. met een 5 krt. zijn. Hier pas je dus.";}return "Geen openingskracht en geen hand voor een zwakke opening: passen.";}if((gelijk(op(b_,0),"3"))){return ["7 krt. ",op(b_,1)," en ",h_.p," pt.: preventief ",b_,". Je hebt zelf ",(waar(kw_)?"7 slagen, en die heb je kwetsbaar ook nodig":"minstens 6 slagen, genoeg als je niet kwetsbaar bent"),"."].join('');}var n_=max(h_.S,h_.H);return plus(plus([n_," krt. ",op(b_,1)," en ",h_.p," pt.: Zwakke 2♥/2♠."].join(''),(waar(kw_)?" Kwetsbaar is dat 10-11 pt. met precies een 5 krt.":" Niet kwetsbaar mag dat met 6-11 pt. en een 5 krt., of 6-8 pt. en een 6 krt.")),((waar(true) && (gelijk(n_,5)) && (h_.p>=10) && (plus(plus(h_.p,op(h_.q,0)),op(h_.q,1))>=20))?" De regel van 20 klopt niet, want een kale heer, vrouw of boer telt daarbij één punt minder.":""));};return w_;};
const f1076=(h_)=>((h_.p<=11) && !waar(h_.r20) && (max(h_.l)<=((h_.p>=6)?5:6)) && !((h_.p>=9) && (max(h_.S,h_.H)>=5)));
const f1077=(h_,s_="♣",a_="♦")=>((12<=h_.p && h_.p<=14) && (max(h_.S,h_.H)<5) && (max(h_.l)<=5) && (h_.n(s_)>=((gelijk(s_,"♣"))?3:4)) && (h_.n(s_)>h_.n(a_)));
const f1078=(h_,s_="♦",a_="♣")=>((12<=h_.p && h_.p<=14) && (max(h_.S,h_.H)<5) && (max(h_.l)<=5) && (h_.n(s_)>=((gelijk(s_,"♣"))?3:4)) && (h_.n(s_)>h_.n(a_)));
const f1079=(h_,s_="♥")=>((12<=h_.p && h_.p<=15) && (gelijk(h_.n(s_),5)) && (max((()=>{const u=[];for(const x_ of "♠♥♦♣")if((!gelijk(x_,s_)))u.push(h_.n(x_));return u})())<=4));
const f1080=(h_,s_="♠")=>((12<=h_.p && h_.p<=15) && (gelijk(h_.n(s_),5)) && (max((()=>{const u=[];for(const x_ of "♠♥♦♣")if((!gelijk(x_,s_)))u.push(h_.n(x_));return u})())<=4));
const f1081=(h_)=>((15<=h_.p && h_.p<=17) && h_.bal && (max(h_.S,h_.H)<5));
const f1082=(h_,s_="♦")=>((6<=h_.p && h_.p<=10) && (gelijk(h_.n(s_),6)) && alle((()=>{const u=[];for(const M_ of "♥♠")if((!gelijk(M_,s_)))u.push((h_.n(M_)<4));return u})()));
const f1083=(h_,s_="♥")=>((6<=h_.p && h_.p<=10) && (gelijk(h_.n(s_),6)) && alle((()=>{const u=[];for(const M_ of "♥♠")if((!gelijk(M_,s_)))u.push((h_.n(M_)<4));return u})()));
const f1084=(h_,s_="♠")=>((6<=h_.p && h_.p<=10) && (gelijk(h_.n(s_),6)) && alle((()=>{const u=[];for(const M_ of "♥♠")if((!gelijk(M_,s_)))u.push((h_.n(M_)<4));return u})()));
const f1085=(h_,z_)=>((h_.p<=8) && (max(h_.l)<=5) && ((zit("SA",z_)) || (h_.n(op(z_,2))<=2)));
const openen=f1074,owhy=f1075,openhand=f671,stil=f1076,OPENT={"(1♣)":f1077,"(1♦)":f1078,"(1♥)":f1079,"(1♠)":f1080,"(1SA sterk)":f1081,"(2♦ zwak)":f1082,"(2♥)":f1083,"(2♠)":f1084},zstil=f1085,als={"(1♣) > dbl > 1♦": "(1♣) > dbl > zonder sprong", "(1♣) > dbl > 2♦": "(1♣) > dbl > met sprong", "(1♣) > dbl > 1♥": "(1♣) > dbl > zonder sprong", "(1♣) > dbl > 2♥": "(1♣) > dbl > met sprong", "(1♣) > dbl > 1♠": "(1♣) > dbl > zonder sprong", "(1♣) > dbl > 2♠": "(1♣) > dbl > met sprong", "(1♣) > dbl > 2♣": "(1♣) > dbl > cuebid", "(1♦) > dbl > 2♣": "(1♦) > dbl > zonder sprong", "(1♦) > dbl > 3♣": "(1♦) > dbl > met sprong", "(1♦) > dbl > 1♥": "(1♦) > dbl > zonder sprong", "(1♦) > dbl > 2♥": "(1♦) > dbl > met sprong", "(1♦) > dbl > 1♠": "(1♦) > dbl > zonder sprong", "(1♦) > dbl > 2♠": "(1♦) > dbl > met sprong", "(1♦) > dbl > 2♦": "(1♦) > dbl > cuebid", "(1♥) > dbl > 2♣": "(1♥) > dbl > zonder sprong", "(1♥) > dbl > 3♣": "(1♥) > dbl > met sprong", "(1♥) > dbl > 2♦": "(1♥) > dbl > zonder sprong", "(1♥) > dbl > 3♦": "(1♥) > dbl > met sprong", "(1♥) > dbl > 1♠": "(1♥) > dbl > zonder sprong", "(1♥) > dbl > 2♠": "(1♥) > dbl > met sprong", "(1♥) > dbl > 2♥": "(1♥) > dbl > cuebid", "(1♠) > dbl > 2♣": "(1♠) > dbl > zonder sprong", "(1♠) > dbl > 3♣": "(1♠) > dbl > met sprong", "(1♠) > dbl > 2♦": "(1♠) > dbl > zonder sprong", "(1♠) > dbl > 3♦": "(1♠) > dbl > met sprong", "(1♠) > dbl > 2♥": "(1♠) > dbl > zonder sprong", "(1♠) > dbl > 3♥": "(1♠) > dbl > met sprong", "(1♠) > dbl > 2♠": "(1♠) > dbl > cuebid", "(1♣) > 1♦ > 2♦": "(1♣) > 1♦ > steun", "(1♣) > 1♦ > 2♣": "(1♣) > 1♦ > cuebid", "(1♣) > 1♦ > 1♥": "(1♣) > 1♦ > nieuwe kleur", "(1♣) > 1♦ > 1♠": "(1♣) > 1♦ > nieuwe kleur", "(1♣) > 1♥ > 2♥": "(1♣) > 1♥ > steun", "(1♣) > 1♥ > 2♣": "(1♣) > 1♥ > cuebid", "(1♣) > 1♥ > 2♦": "(1♣) > 1♥ > nieuwe kleur", "(1♣) > 1♥ > 1♠": "(1♣) > 1♥ > nieuwe kleur", "(1♣) > 1♠ > 2♠": "(1♣) > 1♠ > steun", "(1♣) > 1♠ > 2♣": "(1♣) > 1♠ > cuebid", "(1♣) > 1♠ > 2♦": "(1♣) > 1♠ > nieuwe kleur", "(1♣) > 1♠ > 2♥": "(1♣) > 1♠ > nieuwe kleur", "(1♦) > 1♥ > 2♥": "(1♦) > 1♥ > steun", "(1♦) > 1♥ > 2♦": "(1♦) > 1♥ > cuebid", "(1♦) > 1♥ > 2♣": "(1♦) > 1♥ > nieuwe kleur", "(1♦) > 1♥ > 1♠": "(1♦) > 1♥ > nieuwe kleur", "(1♦) > 1♠ > 2♠": "(1♦) > 1♠ > steun", "(1♦) > 1♠ > 2♦": "(1♦) > 1♠ > cuebid", "(1♦) > 1♠ > 2♣": "(1♦) > 1♠ > nieuwe kleur", "(1♦) > 1♠ > 2♥": "(1♦) > 1♠ > nieuwe kleur", "(1♥) > 1♠ > 2♠": "(1♥) > 1♠ > steun", "(1♥) > 1♠ > 2♥": "(1♥) > 1♠ > cuebid", "(1♥) > 1♠ > 2♣": "(1♥) > 1♠ > nieuwe kleur", "(1♥) > 1♠ > 2♦": "(1♥) > 1♠ > nieuwe kleur", "(1♣) > 1SA > 2♦": "(1♣) > 1SA > bekende kleur", "(1♣) > 1SA > 2♥": "(1♣) > 1SA > onbekende kleur", "(1♣) > 1SA > 2♣": "(1♣) > 1SA > cuebid", "(1♦) > 1SA > 2♣": "(1♦) > 1SA > bekende kleur", "(1♦) > 1SA > 2♥": "(1♦) > 1SA > onbekende kleur", "(1♦) > 1SA > 2♦": "(1♦) > 1SA > cuebid", "(1♥) > 1SA > 2♠": "(1♥) > 1SA > bekende kleur", "(1♥) > 1SA > 2♣": "(1♥) > 1SA > onbekende kleur", "(1♥) > 1SA > 2♥": "(1♥) > 1SA > cuebid", "(1♠) > 1SA > 2♥": "(1♠) > 1SA > bekende kleur", "(1♠) > 1SA > 2♣": "(1♠) > 1SA > onbekende kleur", "(1♠) > 1SA > 2♠": "(1♠) > 1SA > cuebid", "(2♦ zwak) > 2♥ > 3♥": "(2♦ zwak) > 2♥ > steun", "(2♦ zwak) > 2♥ > 3♦": "(2♦ zwak) > 2♥ > cuebid", "(2♦ zwak) > 2♥ > 3♣": "(2♦ zwak) > 2♥ > nieuwe kleur", "(2♦ zwak) > 2♥ > 2♠": "(2♦ zwak) > 2♥ > nieuwe kleur", "(2♦ zwak) > 2♠ > 3♠": "(2♦ zwak) > 2♠ > steun", "(2♦ zwak) > 2♠ > 3♦": "(2♦ zwak) > 2♠ > cuebid", "(2♦ zwak) > 2♠ > 3♣": "(2♦ zwak) > 2♠ > nieuwe kleur", "(2♦ zwak) > 2♠ > 3♥": "(2♦ zwak) > 2♠ > nieuwe kleur", "(2♥) > dbl > 2SA > 3♣ > 3♦": "(2♥) > dbl > 2SA > 3♣ > beste kleur", "(2♥) > 2♠ > 3♠": "(2♥) > 2♠ > steun", "(2♥) > 2♠ > 3♥": "(2♥) > 2♠ > cuebid", "(2♥) > 2♠ > 3♣": "(2♥) > 2♠ > nieuwe kleur", "(2♥) > 2♠ > 3♦": "(2♥) > 2♠ > nieuwe kleur", "(2♠) > dbl > 2SA > 3♣ > 3♦": "(2♠) > dbl > 2SA > 3♣ > beste kleur", "(2♠) > dbl > 2SA > 3♣ > 3♥": "(2♠) > dbl > 2SA > 3♣ > beste kleur"};
const P={"1SA":[f22,[["2♣",f23,"Een vierkaart hoog en 8-9 pt.: Stayman. Vanaf 10 pt. zou je 3♣ bieden."],["2♣",f24,"Geen vierkaart hoog, wel 9 pt.: inviteren gaat via 2♣ en daarna 2SA."],["2♣",f25,"Zwakke 4-4-4-1: Garbage Stayman. Je past op elk antwoord op 2-niveau."],["2♦",f26,"Een 5+ krt. ♥: Jacoby. Je biedt de kleur eronder, met elke kracht."],["2♥",f27,"Een 5+ krt. ♠: Jacoby. Je biedt de kleur eronder, met elke kracht."],["2♠",f28,"Zwak met een 6 krt. ♣: transfer. Je speelt liever in ♣ dan in SA."],["2SA",f29,"Zwak met een 6 krt. ♦: 2SA is de transfer voor ♦."],["3♣",f30,"Een vierkaart hoog en 10+ pt.: altijd Niemeijer. 2♣ is hooguit 9 pt."],["3♦",f31,"5 krt. ♥ met 4 krt. ♠ en manchekracht: 3♦, daarna 3SA om de 5-4 te tonen."],["3♥",f32,"5 krt. ♠ met 4 krt. ♥ en manchekracht: 3♥, daarna 3SA om de 5-4 te tonen."],["pas",f33,"Te zwak om iets te vragen en geen lange kleur: passen."],["2♣",f34,"5-4 in ♥ en ♠ en hooguit 9 pt.: eerst 2♣. Vanaf 10 pt. bied je 3♦ of 3♥."],["3SA",f35,"11-15 pt. zonder vierkaart hoog: gewoon 3SA."],["4SA",f36,"Vlak met 16-17 pt.: 4SA nodigt uit voor 6SA. Het vraagt geen azen."],["6SA",f37,"Vlak met 18+ pt.: samen heb je minstens 32 pt., dus 6SA."],["3♦",f38,"5-5 met ♥ en 9+ pt.: 3♦. Je tweede kleur bied je daarna."],["3♥",f39,f40]]],
"1SA > 2♣":[f42,[["3♣",f43,"5 krt. ♥ met 14-15 pt.: 3♣."],["3♥",f44,"5 krt. ♥ met 16-17 pt.: 3♥."],["3♦",f45,"5 krt. ♠ met 14-15 pt.: 3♦."],["3♠",f46,"5 krt. ♠ met 16-17 pt.: 3♠."],["2♥",f47,"4 krt. ♥. Heb je er ook 4 krt. ♠ bij, dan bied je toch eerst 2♥."],["2♠",f48,"4 krt. ♠ en geen 4 krt. ♥."],["2♦",f49,"Geen vierkaart hoog: 2♦."]]],
"1SA > 2♣ > 2♦":[f50,[["pas",f6,"Zwakke 4-4-4-1: je was alleen op de vlucht uit 1SA, dus je past."],["2♥",f51,"Zwak met 5 krt. ♥: om te spelen."],["2♠",f52,"Zwak met 5 krt. ♠: om te spelen."],["2SA",f53,"8-9 pt. en geen fit gevonden: inviteren met 2SA."],["3♥",f54,"8-9 pt. met 5 krt. ♥ en 4 krt. in de andere hoge kleur: inviterend."],["3♠",f55,"8-9 pt. met 5 krt. ♠ en 4 krt. in de andere hoge kleur: inviterend."]]],
"1SA > 2♣ > 2♥":[f50,[["pas",f59,"Zwak: 2♥ is een prima eindstation."],["2♠",f60,"Geen fit in ♥, wel 4 krt. ♠ met 8-9 pt.: 2♠ is inviterend."],["2SA",f61,"Geen fit in ♥ en geen 4 krt. ♠: inviteren met 2SA."],["pas",f68,f70],["3♥",f71,f72],["4♥",f73,f74]]],
"1SA > 2♣ > 2♠":[f50,[["pas",f77,"Zwak: 2♠ is een prima eindstation."],["2SA",f78,"Geen fit in ♠: inviteren met 2SA."],["pas",f80,f81],["3♠",f82,f83],["4♠",f84,f85]]],
"1SA > 2♣ > 2♦ > 2SA":[f86,[["pas",f87,"Partner inviteert met 8-9 pt. Met 14-16 pt. neem je dat niet aan."],["3SA",f88,"Partner inviteert met 8-9 pt. Met 16 goede of 17 pt. bied je de manche."]]],
"1SA > 2♣ > 2♥ > 2SA":[f89,[["pas",f87,"Partner inviteert met 8-9 pt. Met 14-16 pt. neem je dat niet aan."],["3SA",f88,"Partner inviteert met 8-9 pt. Met 16 goede of 17 pt. bied je de manche."]]],
"1SA > 2♣ > 2♠ > 2SA":[f90,[["pas",f87,"Partner inviteert met 8-9 pt. Met 14-16 pt. neem je dat niet aan."],["3SA",f88,"Partner inviteert met 8-9 pt. Met 16 goede of 17 pt. bied je de manche."]]],
"1SA > 2♣ > 2♥ > 2♠":[f91,[["2SA",f92,"Geen 4 krt. ♠ en minimum: 2SA."],["3SA",f93,"Geen 4 krt. ♠ maar wel maximum: 3SA."],["pas",f95,f96],["4♠",f97,f98]]],
"1SA > 2♦":[f42,[["3♥",f99,"4 krt. ♥ en 17 pt.: met een sprong laat je de mooie steun zien."],["2♥",f100,"Gewoon de transfer aannemen. Springen doe je alleen met 4 krt. ♥ én 17 pt."]]],
"1SA > 2♦ > 2♥":[f103,[["pas",f107,"0-7 pt.: de transfer was genoeg, je past."],["2SA",f108,"5 krt. ♥ en 8-9 pt.: inviteren."],["3SA",f109,"5 krt. ♥ en 10-15 pt.: 3SA."],["pas",f111,f112],["3♥",f113,f114],["4♥",f115,f116]]],
"1SA > 2♥":[f42,[["3♠",f117,"4 krt. ♠ en 17 pt.: met een sprong laat je de mooie steun zien."],["2♠",f118,"Gewoon de transfer aannemen. Springen doe je alleen met 4 krt. ♠ én 17 pt."]]],
"1SA > 2♥ > 2♠":[f120,[["pas",f123,"0-7 pt.: de transfer was genoeg, je past."],["2SA",f124,"5 krt. ♠ en 8-9 pt.: inviteren."],["3SA",f125,"5 krt. ♠ en 10-15 pt.: 3SA."],["pas",f127,f128],["3♠",f129,f130],["4♠",f131,f132]]],
"1SA > 2♠":[f42,[["2SA",f134,"3+ krt. ♣ met minstens de vrouw: je toont goede steun."],["3♣",f135,"Te weinig ♣, of geen vrouw of hoger in ♣: gewoon 3♣."]]],
"1SA > 2SA":[f42,[["3♣",f136,"3+ krt. ♦ met minstens de vrouw: met 3♣ toon je goede steun."],["3♦",f137,"Te weinig ♦, of geen vrouw of hoger in ♦: gewoon 3♦."]]],
"1SA > 3♣":[f42,[["3♥",f138,"5 krt. ♥: die toon je meteen."],["3♠",f139,"5 krt. ♠: die toon je meteen."],["3♦",f140,"Geen 5 krt. hoog, wel minstens één 4 krt. hoog."],["3SA",f3,"Geen 4 of 5 krt. hoog."]]],
"1SA > 3♣ > 3♦":[f141,[["3♥",f48,"Je hebt 4 krt. ♠. Je biedt de kleur die je níet hebt, dus 3♥."],["3♠",f142,"Je hebt 4 krt. ♥. Je biedt de kleur die je níet hebt, dus 3♠."],["4♦",f143,"Allebei de hoge kleuren: partner mag kiezen."],["3SA",f3,"Geen vierkaart hoog: 3SA."]]],
"2SA > 3♣":[f144,[["3♥",f138,"5 krt. ♥: die toon je meteen."],["3♠",f139,"5 krt. ♠: die toon je meteen."],["3♦",f140,"Geen 5 krt. hoog, wel minstens één 4 krt. hoog."],["3SA",f3,"Geen 4 of 5 krt. hoog."]]],
"2SA > 3♣ > 3♦":[f145,[["3♥",f48,"Je hebt 4 krt. ♠. Je biedt de kleur die je níet hebt, dus 3♥."],["3♠",f142,"Je hebt 4 krt. ♥. Je biedt de kleur die je níet hebt, dus 3♠."],["4♦",f143,"Allebei de hoge kleuren: partner mag kiezen."],["3SA",f3,"Geen vierkaart hoog: 3SA."]]],
"2SA":[f160,[["pas",f161,"0-4 pt. zonder lange kleur: passen."],["3♣",f162,"5-9 pt. zonder 5 krt. hoog: via 3♣. Direct 3SA zou 5 krt. ♠ en 4 krt. ♥ tonen."],["3♦",f163,"5+ krt. ♥: Jacoby op 3-niveau, met elke kracht."],["3♥",f164,"5+ krt. ♠: Jacoby op 3-niveau, met elke kracht."],["3♠",f165,"0-4 pt. met een 6 krt. ♣ of ♦: partner biedt 4♣, jij past of corrigeert naar 4♦."],["3SA",f166,"Precies 5 krt. ♠ en 4 krt. ♥ met 5-9 pt."],["4♣",f167,"6 krt. ♦ en 8+ pt.: sleminteresse. Met 4♣ laat je openaar ♦ zien."],["4♦",f168,"6 krt. ♥ en 8+ pt.: sleminteresse. Met 4♦ laat je openaar ♥ zien."],["4♥",f169,"6 krt. ♠ en 8+ pt.: sleminteresse. Met 4♥ laat je openaar ♠ zien."],["3♠",f171,f172],["5SA",f173,"Evenwichtig met 10-11 pt.: 5SA nodigt uit voor 6SA."],["4SA",f174,"Evenwichtig met 12+ pt.: eerst azen vragen met 4SA. Daarna bied je 6SA, tenzij er twee azen ontbreken."]]],
"2SA > 3♠ > 4♣":[f178,[["pas",f179,"♣ is je lange kleur en je hebt een zwakke hand: passen."],["4♦",f176,"♦ is je lange kleur: corrigeren."],["4♥",f180,"6 krt. ♣ en 8-10 pt.: 4♥ toont sleminteresse in ♣. Het zegt niets over ♥."],["4SA",f181,"6 krt. ♣ en 11+ pt.: je vraagt zelf azen met 4SA. ♣ is troef."]]],
"2SA > 3♦":[f144,[["4♥",f182,"4 krt. ♥ en 22 pt.: sprong."],["3♥",f183,"Gewoon de transfer aannemen."]]],
"1♣":[f184,[["1♥",f185,f186],["1♠",f187,f188],["2♥",f189,"6 krt. ♥ en 6-10 pt.: sprong."],["2♠",f190,"6 krt. ♠ en 6-10 pt.: sprong."],["1♦",f191,"12+ pt., 5+ krt. ♦ en een vierkaart hoog: mancheforcing beginnen met 1♦."],["1♦",f192,"16+ pt. zonder vierkaart hoog: 1♦, mancheforcing."],["2♦",f193,"6 krt. ♦ en 6-11 pt.: sprong."],["1SA",f198,"4+ krt. ♣, geen vierkaart hoog en 6-10 pt.: 1SA."],["3SA",f199,"Evenwichtig, 13-15 pt. en geen vierkaart hoog."],["1♥",f200,"4-4 in ♥ en ♠: dan bied je altijd eerst 1♥."],["1♦",f201,"Geen vierkaart hoog en 6-11 pt.: 1♦."],["2SA",f202,"Evenwichtig, 11-12 pt. en geen vierkaart hoog."],["pas",f204,f205],["pas",f206,f207],["2♣",f209,f210],["3♣",f211,f212],["1♥",f213,"5-5 in ♥ en ♦ met 12+ pt.: eerst 1♥. Daarna laat je ♦ zien."]]],
"1♦":[f184,[["1♥",f214,f215],["1♠",f216,f217],["2♥",f189,"6 krt. ♥ en 6-10 pt.: sprong."],["2♠",f190,"6 krt. ♠ en 6-10 pt.: sprong."],["2♣",f218,"5+ krt. ♣, 10+ pt. en geen andere vierkaart."],["2♣",f219,"12+ pt. met 5+ krt. ♣ en een vierkaart hoog: mancheforcing beginnen met 2♣."],["1SA",f224,"6-10 pt. en geen vierkaart hoog. Ook met 4 krt. ♦ mee."],["2SA",f225,"Evenwichtig, 11-12 pt., geen vierkaart hoog en geen ♦-steun."],["3SA",f226,"Evenwichtig, 13-15 pt. en geen vierkaart hoog."],["1♥",f227,"4-4 in ♥ en ♠: dan bied je altijd eerst 1♥."],["3♣",f228,"6 krt. ♣ en 6-9 pt.: sprong. Vanaf 10 pt. bied je 2♣."],["pas",f229,f207],["2♦",f231,f232],["3♦",f233,f234],["1♥",f235,"5-5 in ♥ en ♣ met 12+ pt.: eerst 1♥. Daarna laat je ♣ zien."]]],
"1♣ > 2♣":[f249,[["2SA",f250,"Gebalanceerd minimum met ♥ en ♠ allebei gestopt."],["2♦",f251,"Je hebt een ♦-stop, maar niet allebei de hoge kleuren gestopt."],["2♥",f252,"Wel een ♥-stop, geen stop in ♦ en ♠."],["2♠",f253,"Wel een ♠-stop, geen stop in ♦ en ♥."],["3♦",f255,f256],["3♥",f257,f258],["3♠",f259,f260]]],
"1♦ > 2♦":[f265,[["2SA",f250,"Gebalanceerd minimum met ♥ en ♠ allebei gestopt."],["2♥",f266,"Wel een ♥-stop, geen ♠-stop."],["2♠",f267,"Wel een ♠-stop, geen ♥-stop."],["3♥",f269,f270],["3♠",f271,f272]]],
"1♥":[f273,[["2♣",f275,f276],["2♦",f278,f279],["2SA",f280,"Geen fit, evenwichtig en 11-12 pt."],["3SA",f281,"Geen fit, evenwichtig en 13-15 pt."],["3♣",f282,"6 krt. ♣ en geen fit: sprong. Kwetsbaar heb je 8-11 pt. nodig."],["3♦",f283,"6 krt. ♦ en geen fit: sprong. Kwetsbaar heb je 8-11 pt. nodig."],["1♠",f284,"4+ krt. ♠ en geen fit in ♥."],["2♠",f285,"5+ krt. ♠, 10+ pt. en geen fit: sprong naar 2♠."],["1SA",f286,"6-10 pt., geen fit en geen 4 krt. ♠."],["2♥",f288,f289],["4♥",f290,f291],["2♣",f292,f293],["2♦",f294,f295],["3♥",f296,f297],["2♣",f298,f299],["2♦",f300,f301]]],
"1♠":[f273,[["2♣",f303,f304],["2♦",f306,f307],["2SA",f308,"Geen fit, evenwichtig en 11-12 pt."],["3SA",f309,"Geen fit, evenwichtig en 13-15 pt."],["3♣",f310,"6 krt. ♣ en geen fit: sprong. Kwetsbaar heb je 8-11 pt. nodig."],["3♦",f311,"6 krt. ♦ en geen fit: sprong. Kwetsbaar heb je 8-11 pt. nodig."],["1SA",f312,"6-10 pt. en geen fit in ♠."],["3♥",f313,"6 krt. ♥, geen steun in ♠ en 6-9 pt.: de sprong naar 3♥. Kwetsbaar is dat 8-9 pt. Vanaf 10 pt. bied je 2♥."],["2♥",f314,f315],["2♠",f317,f318],["4♠",f319,f320],["2♣",f321,f322],["2♦",f323,f324],["3♠",f325,f326],["2♣",f327,f328],["2♦",f329,f330]]],
"1♥ > 2♥":[f332,[["pas",f334,f335],["3♥",f336,f337],["2SA",f340,f341],["3♣",f342,f343],["3♦",f344,f345],["2♠",f346,f347],["4♥",f348,f349]]],
"1♥ > 2♥ > 2SA":[f350,[["3♥",f351,f352],["4♥",f353,f354]]],
"1♥ > 2♥ > 3♣":[f350,[["4♥",f355,"Hooguit één verliezer in ♣: precies de hulp die partner zoekt, dus de manche."],["4♥",f356,f357],["3♥",f358,f359]]],
"1♥ > 2♥ > 3♦":[f350,[["4♥",f360,"Hooguit één verliezer in ♦: precies de hulp die partner zoekt, dus de manche."],["4♥",f361,f362],["3♥",f363,f364]]],
"1♥ > 2♥ > 2♠":[f350,[["4♥",f365,"Hooguit één verliezer in ♠: precies de hulp die partner zoekt, dus de manche."],["4♥",f366,f367],["3♥",f368,f369]]],
"1♠ > 2♠":[f371,[["pas",f373,f374],["3♠",f375,f376],["2SA",f379,f380],["3♣",f381,f382],["3♦",f383,f384],["3♥",f385,f386],["4♠",f387,f388]]],
"1♠ > 2♠ > 2SA":[f389,[["3♠",f390,f391],["4♠",f392,f393]]],
"1♠ > 2♠ > 3♣":[f389,[["4♠",f355,"Hooguit één verliezer in ♣: precies de hulp die partner zoekt, dus de manche."],["4♠",f394,f395],["3♠",f396,f397]]],
"1♠ > 2♠ > 3♦":[f389,[["4♠",f360,"Hooguit één verliezer in ♦: precies de hulp die partner zoekt, dus de manche."],["4♠",f398,f399],["3♠",f400,f401]]],
"1♠ > 2♠ > 3♥":[f389,[["4♠",f402,"Hooguit één verliezer in ♥: precies de hulp die partner zoekt, dus de manche."],["4♠",f403,f404],["3♠",f405,f406]]],
"1♣ > 1♥ > 1SA":[f410,[["2♥",f408,"5 krt. ♥ en 6-10 pt.: gewoon 2♥, om te spelen."],["2♣",f412,"5+ krt. ♥ en 11-12 pt.: inviterend, dus via 2♣."],["2♦",f414,"5+ krt. ♥ en 13+ pt.: mancheforcing, dus 2♦."]]],
"1♣ > 1♥ > 1SA > 2♣ > 2♦":[f417,[["2♥",f418,"6+ krt. ♥ en 11-12 pt."],["2SA",f419,"Precies 5 krt. ♥ en 11-12 pt."],["3♣",f420,"5-5 in ♥ en ♣ met 11-12 pt.: inviterend."],["3♦",f421,"5-5 in ♥ en ♦ met 11-12 pt.: inviterend."]]],
"1♣ > 1♥ > 1SA > 2♦":[f425,[["2♥",f426,"3 krt. ♥: de 5-3 fit is gevonden."],["2SA",f427,"Geen 3 krt. ♥."]]],
"1♣ > 1♥ > 1SA > 2♦ > 2SA":[f428,[["3♥",f429,"6+ krt. ♥: nog steeds een mogelijke fit."],["3SA",f430,"Maar 5 krt. ♥ en geen tweede vijfkaart: 3SA."],["3♣",f420,"5-5 in ♥ en ♣."],["3♦",f421,"5-5 in ♥ en ♦."]]],
"1♣ > 1♥ > 2SA > 3♣":[f434,[["3♥",f435,"3 krt. ♥: laten zien."],["3♦",f436,"Geen 3 krt. ♥: 3♦."]]],
"1♣ > 1♠ > 1SA":[f439,[["2♠",f437,"5 krt. ♠ en 6-10 pt.: gewoon 2♠, om te spelen."],["2♣",f412,"5+ krt. ♠ en 11-12 pt.: inviterend, dus via 2♣."],["2♦",f414,"5+ krt. ♠ en 13+ pt.: mancheforcing, dus 2♦."]]],
"1♣ > 1♠ > 1SA > 2♣ > 2♦":[f444,[["2♠",f445,"6+ krt. ♠ en 11-12 pt."],["2SA",f446,"Precies 5 krt. ♠ en 11-12 pt."],["3♣",f447,"5-5 in ♠ en ♣ met 11-12 pt.: inviterend."],["3♦",f448,"5-5 in ♠ en ♦ met 11-12 pt.: inviterend."]]],
"1♣ > 1♠ > 1SA > 2♦":[f452,[["2♠",f453,"3 krt. ♠: de 5-3 fit is gevonden."],["2SA",f454,"Geen 3 krt. ♠."]]],
"1♣ > 1♠ > 1SA > 2♦ > 2SA":[f455,[["3♠",f456,"6+ krt. ♠: nog steeds een mogelijke fit."],["3SA",f457,"Maar 5 krt. ♠ en geen tweede vijfkaart: 3SA."],["3♣",f447,"5-5 in ♠ en ♣."],["3♦",f448,"5-5 in ♠ en ♦."]]],
"1♣ > 1♠ > 2SA > 3♣":[f461,[["3♠",f462,"3 krt. ♠: die toon je altijd eerst, ook met 4 krt. ♥ erbij."],["3♥",f463,"Geen 3 krt. ♠, wel 4 krt. ♥."],["3♦",f464,"Geen 3 krt. ♠ en geen 4 krt. ♥: 3♦."]]],
"1♦ > 1♥ > 1SA":[f410,[["2♥",f408,"5 krt. ♥ en 6-10 pt.: gewoon 2♥, om te spelen."],["2♣",f412,"5+ krt. ♥ en 11-12 pt.: inviterend, dus via 2♣."],["2♦",f414,"5+ krt. ♥ en 13+ pt.: mancheforcing, dus 2♦."]]],
"1♦ > 1♥ > 1SA > 2♣ > 2♦":[f417,[["2♥",f418,"6+ krt. ♥ en 11-12 pt."],["2SA",f419,"Precies 5 krt. ♥ en 11-12 pt."],["3♣",f420,"5-5 in ♥ en ♣ met 11-12 pt.: inviterend."],["3♦",f421,"5-5 in ♥ en ♦ met 11-12 pt.: inviterend."]]],
"1♦ > 1♥ > 1SA > 2♦":[f467,[["2♥",f426,"3 krt. ♥: de 5-3 fit is gevonden."],["2SA",f427,"Geen 3 krt. ♥."]]],
"1♦ > 1♥ > 1SA > 2♦ > 2SA":[f428,[["3♥",f429,"6+ krt. ♥: nog steeds een mogelijke fit."],["3SA",f430,"Maar 5 krt. ♥ en geen tweede vijfkaart: 3SA."],["3♣",f420,"5-5 in ♥ en ♣."],["3♦",f421,"5-5 in ♥ en ♦."]]],
"1♦ > 1♥ > 2SA > 3♣":[f470,[["3♥",f435,"3 krt. ♥: laten zien."],["3♦",f436,"Geen 3 krt. ♥: 3♦."]]],
"1♦ > 1♠ > 1SA":[f439,[["2♠",f437,"5 krt. ♠ en 6-10 pt.: gewoon 2♠, om te spelen."],["2♣",f412,"5+ krt. ♠ en 11-12 pt.: inviterend, dus via 2♣."],["2♦",f414,"5+ krt. ♠ en 13+ pt.: mancheforcing, dus 2♦."]]],
"1♦ > 1♠ > 1SA > 2♣ > 2♦":[f444,[["2♠",f445,"6+ krt. ♠ en 11-12 pt."],["2SA",f446,"Precies 5 krt. ♠ en 11-12 pt."],["3♣",f447,"5-5 in ♠ en ♣ met 11-12 pt.: inviterend."],["3♦",f448,"5-5 in ♠ en ♦ met 11-12 pt.: inviterend."]]],
"1♦ > 1♠ > 1SA > 2♦":[f473,[["2♠",f453,"3 krt. ♠: de 5-3 fit is gevonden."],["2SA",f454,"Geen 3 krt. ♠."]]],
"1♦ > 1♠ > 1SA > 2♦ > 2SA":[f455,[["3♠",f456,"6+ krt. ♠: nog steeds een mogelijke fit."],["3SA",f457,"Maar 5 krt. ♠ en geen tweede vijfkaart: 3SA."],["3♣",f447,"5-5 in ♠ en ♣."],["3♦",f448,"5-5 in ♠ en ♦."]]],
"1♦ > 1♠ > 2SA > 3♣":[f476,[["3♠",f462,"3 krt. ♠: die toon je altijd eerst, ook met 4 krt. ♥ erbij."],["3♥",f463,"Geen 3 krt. ♠, wel 4 krt. ♥."],["3♦",f464,"Geen 3 krt. ♠ en geen 4 krt. ♥: 3♦."]]],
"2♣":[f477,[["2SA",f478,"15+ pt.: vragen naar verdeling en kracht."],["2♥",f479,"Voorkeur voor ♥, met minstens 3 kaarten."],["2♠",f480,"Voorkeur voor ♠, met minstens 3 kaarten."],["2♦",f481,"Geen voorkeur tussen ♥ en ♠: laat openaar kiezen."],["3♣",f482,"6 krt. ♣ en geen steun: om te spelen."],["3♦",f483,"6 krt. ♦ en geen steun: om te spelen."]]],
"2♣ > 2SA":[f484,[["3♣",f485,"6-8 pt. met 5/4 hoog."],["3♦",f486,"6-8 pt. met 4/4 hoog."],["3♥",f487,"9-10 pt. met 5 krt. ♠ en 4 krt. ♥."],["3♠",f488,"9-10 pt. met 4 krt. ♠ en 5 krt. ♥."],["3SA",f489,"9-10 pt. met 4/4 hoog."]]],
"2♦":[f490,[["2♥",f491,"Te weinig voor de manche: vraag met 2♥ welke hoge kleur het is."],["2♥",f492,"Geen steun in ♥ en geen 15+ pt.: gewoon 2♥ als vraag."],["2♠",f493,"Steun in ♥ en 12-14 pt.: heeft partner ♥, dan is de manche kansrijk. Met ♠ mag hij passen."],["2SA",f494,"15+ pt.: vragen naar kleur en kracht."]]],
"2♦ > 2♥":[f495,[["pas",f496,"♥ is je kleur: passen."],["2♠",f497,"♠ is je kleur: corrigeren."]]],
"2♦ > 2♠":[f495,[["pas",f497,"♠ is je kleur: passen."],["4♥",f496,f498]]],
"2♦ > 2SA":[f495,[["3♣",f499,"6 krt. ♥ met 9-10 pt."],["3♦",f500,"6 krt. ♠ met 9-10 pt."],["3♥",f501,"6 krt. ♠ met 11 pt. Je biedt de andere kleur, zodat partner leider wordt."],["3♠",f502,"6 krt. ♥ met 11 pt. Je biedt de andere kleur, zodat partner leider wordt."]]],
"2♥":[f503,[["2SA",f504,"15+ pt.: vragen naar kracht en verdeling."],["3♣",f505,"6+ krt. ♣ en hooguit 1 krt. ♥: om te spelen."],["3♦",f506,"6+ krt. ♦ en hooguit 1 krt. ♥: om te spelen."],["2♠",f507,"6+ krt. ♠ en hooguit 1 krt. ♥: om te spelen."]]],
"2♥ > 2SA":[f509,[["3♣",f510,"5 krt. ♥, 6-8 pt. en geen 3 krt. ♠."],["3♦",f511,"5 krt. ♥, 6-8 pt. en 3 krt. ♠."],["3♥",f105,"6 krt. ♥ en 6-8 pt."],["3♠",f512,"5 krt. ♥, 9-11 pt. en 3 krt. ♠."],["3SA",f513,"5 krt. ♥, 9-11 pt. en geen 3 krt. ♠."]]],
"2♠":[f514,[["2SA",f504,"15+ pt.: vragen naar kracht en verdeling."],["3♣",f515,"6+ krt. ♣ en hooguit 1 krt. ♠: om te spelen."],["3♦",f516,"6+ krt. ♦ en hooguit 1 krt. ♠: om te spelen."],["3♥",f517,"6+ krt. ♥ en hooguit 1 krt. ♠: om te spelen."]]],
"2♠ > 2SA":[f519,[["3♣",f520,"5 krt. ♠, 6-8 pt. en geen 3 krt. ♥."],["3♦",f521,"5 krt. ♠, 6-8 pt. en 3 krt. ♥."],["3♠",f121,"6 krt. ♠ en 6-8 pt."],["3♥",f522,"5 krt. ♠, 9-11 pt. en 3 krt. ♥."],["3SA",f523,"5 krt. ♠, 9-11 pt. en geen 3 krt. ♥."]]],
"1SA > 3♦":[f42,[["3♥",f407,"Verplicht: je biedt de volgende kleur."]]],
"1SA > 3♦ > 3♥":[f528,[["3SA",f525,"5 krt. ♥ en 4 krt. ♠ met 10+ pt.: 3SA maakt je verdeling bekend."],["4♣",f526,"5 krt. ♥ en 5 krt. ♣: die tweede kleur bied je nu."],["4♦",f527,"5 krt. ♥ en 5 krt. ♦: die tweede kleur bied je nu."]]],
"1SA > 3♥":[f42,[["3♠",f407,"Verplicht: je biedt de volgende kleur."]]],
"1SA > 3♥ > 3♠":[f531,[["3SA",f530,"5 krt. ♠ en 4 krt. ♥ met 10+ pt.: 3SA maakt je verdeling bekend."],["4♣",f526,"5 krt. ♠ en 5 krt. ♣: die tweede kleur bied je nu."],["4♦",f527,"5 krt. ♠ en 5 krt. ♦: die tweede kleur bied je nu."],["4♥",f138,"5-5 in ♥ en ♠: na 3♥ en 3♠ bied je 4♥."]]],
"1SA > 4SA":[f42,[["pas",f87,"14-15 pt. is een minimum: passen."],["6SA",f504,"16-17 pt. is een maximum: 6SA."]]],
"1♥ > 1♠":[f533,[["2♠",f535,f536],["2♥",f538,"6 krt. ♥, geen steun in ♠ en 11-14 pt.: 2♥."],["3♥",f539,"6 krt. ♥, geen steun in ♠ en 15-17 pt.: 3♥. Partner mag passen."],["2♣",f541,f543],["2♦",f544,f545],["1SA",f546,"12-13 pt., vlak, hooguit 2 krt. ♠ en geen tweede kleur: 1SA."],["3♠",f548,"4 krt. ♠ en 15-17 pt.: steunen met een sprong."],["4♠",f550,"4 krt. ♠ en 18-19 pt.: direct de manche."],["3♣",f552,"5+ krt. ♥ en 4+ krt. ♣ met 18-19 pt.: je tweede kleur met een sprong, mancheforcing."],["3♦",f553,"5+ krt. ♥ en 4+ krt. ♦ met 18-19 pt.: je tweede kleur met een sprong, mancheforcing."],["2♠",f554,f555],["3♠",f556,f557],["4♠",f558,f559],["3♥",f560,"6 krt. ♥ en 15-17 pt.: 3♥. Met 3 krt. ♠ steun je later."],["3♣",f561,"5 krt. ♥ en 4+ krt. ♣ met 18-19 pt.: eerst je tweede kleur met een sprong. ♠ steun je later."],["3♦",f562,"5 krt. ♥ en 4+ krt. ♦ met 18-19 pt.: eerst je tweede kleur met een sprong. ♠ steun je later."],["2♠",f563,f564]]],
"1♣ > 1♥":[f568,[["2♥",f573,"4 krt. steun in ♥ en 12-14 pt."],["3♥",f575,"4 krt. steun in ♥ en 15-17 pt."],["4♥",f577,"4 krt. steun in ♥ en 18-19 pt."],["1SA",f579,"Evenwichtig met 12-13 pt. en geen passend ander bod: 1SA."],["2SA",f580,"Evenwichtig met 18-19 pt.: 2SA."],["2♣",f582,"6 krt. ♣ en 11-14 pt."],["3♣",f583,"6 krt. ♣ en 15-17 pt."],["3SA",f584,"6 krt. ♣ en 18-19 pt."],["1♠",f585,"4 krt. ♠ en geen 4 krt. ♥: 1♠."],["2♠",f586,"4 krt. ♠ en 18-19 pt.: sprong naar 2♠."],["2♦",f587,"Langere ♣ dan ♦ en 16-19 pt.: reverse."],["2♥",f589,"3 krt. ♥ met een singleton of renonce en 12-14 pt.: ook dan steun je."],["2♥",f590,f591],["3♥",f592,f593],["4♥",f594,f595],["2♥",f596,f597]]],
"1♣ > 1♠":[f568,[["2♠",f600,"4 krt. steun in ♠ en 12-14 pt."],["3♠",f602,"4 krt. steun in ♠ en 15-17 pt."],["4♠",f604,"4 krt. steun in ♠ en 18-19 pt."],["1SA",f606,"Evenwichtig met 12-13 pt. en geen passend ander bod: 1SA."],["2SA",f607,"Evenwichtig met 18-19 pt.: 2SA."],["2♣",f609,"6 krt. ♣ en 11-14 pt."],["3♣",f610,"6 krt. ♣ en 15-17 pt."],["3SA",f611,"6 krt. ♣ en 18-19 pt."],["2♦",f612,"Langere ♣ dan ♦ en 16-19 pt.: reverse."],["2♥",f613,"5 krt. ♣, 4 krt. ♥ en 16-19 pt.: reverse."],["2♠",f615,"3 krt. ♠ met een singleton of renonce en 12-14 pt.: ook dan steun je."],["2♠",f616,f555],["3♠",f617,f557],["4♠",f618,f559],["2♠",f563,f564]]],
"1♦ > 1♥":[f621,[["2♥",f623,"4 krt. steun in ♥ en 12-14 pt."],["3♥",f575,"4 krt. steun in ♥ en 15-17 pt."],["4♥",f577,"4 krt. steun in ♥ en 18-19 pt."],["1SA",f579,"Evenwichtig met 12-13 pt. en geen passend ander bod: 1SA."],["2SA",f580,"Evenwichtig met 18-19 pt.: 2SA."],["2♦",f625,"6 krt. ♦ en 11-14 pt."],["3♦",f626,"6 krt. ♦ en 15-17 pt."],["3SA",f627,"6 krt. ♦ en 18-19 pt."],["1♠",f585,"4 krt. ♠ en geen 4 krt. ♥: 1♠."],["2♠",f586,"4 krt. ♠ en 18-19 pt.: sprong naar 2♠."],["2♣",f631,"5 krt. ♦ en 4 krt. ♣: je tweede kleur."],["2♥",f632,"3 krt. ♥ met een singleton of renonce en 12-14 pt.: ook dan steun je."],["2♥",f633,f591],["3♥",f592,f593],["4♥",f594,f595],["2♥",f596,f597]]],
"1♦ > 1♠":[f621,[["2♠",f600,"4 krt. steun in ♠ en 12-14 pt."],["3♠",f602,"4 krt. steun in ♠ en 15-17 pt."],["4♠",f604,"4 krt. steun in ♠ en 18-19 pt."],["1SA",f606,"Evenwichtig met 12-13 pt. en geen passend ander bod: 1SA."],["2SA",f607,"Evenwichtig met 18-19 pt.: 2SA."],["2♦",f635,"6 krt. ♦ en 11-14 pt."],["3♦",f636,"6 krt. ♦ en 15-17 pt."],["3SA",f637,"6 krt. ♦ en 18-19 pt."],["2♣",f638,"5 krt. ♦ en 4 krt. ♣: je tweede kleur."],["2♥",f639,"5 krt. ♦, 4 krt. ♥ en 16-19 pt.: reverse."],["2♠",f615,"3 krt. ♠ met een singleton of renonce en 12-14 pt.: ook dan steun je."],["2♠",f616,f555],["3♠",f617,f557],["4♠",f618,f559],["2♠",f563,f564]]],
"1♣ > 1♦":[f643,[["1♥",f645,"4 krt. ♥, minstens 5 krt. ♣ en 16-19 pt.: forcing."],["1♠",f646,"4 krt. ♠, minstens 5 krt. ♣ en 16-19 pt.: forcing."],["1SA",f647,f648],["2♣",f649,"5 krt. ♣ met een singleton of renonce en 11-15 pt.: 2♣."],["3♣",f652,"6 krt. ♣ en 15-17 pt.: 3♣."],["3SA",f654,"6 krt. ♣ en 18-19 pt.: 3SA."],["2♣",f655,"6 krt. ♣ en 11-14 pt.: 2♣. Met 15 pt. en een 6 krt. bied je 3♣."],["2SA",f656,"Evenwichtig met 18-19 pt.: 2SA, mancheforcing."]]],
"1♦ > 2♣":[f659,[["2♦",f660,"6 krt. ♦ en 11-14 pt.: 2♦."],["2♥",f661,"4 krt. ♥, langere ♦ en 16-19 pt.: reverse, rondeforcing."],["2♠",f662,"4 krt. ♠, langere ♦ en 16-19 pt.: reverse, rondeforcing."],["2SA",f663,"Evenwichtig met 12-13 pt.: 2SA. Partner mag passen."],["3♦",f664,"6 krt. ♦ en 15-17 pt.: 3♦, mancheforcing."],["3SA",f665,"6 krt. ♦ en 18-19 pt.: 3SA."],["2♠",f666,"6 krt. ♦, een sterke 3 krt. ♠ en minstens 15 pt.: 2♠, rondeforcing. Heeft partner dekking in ♥, dan kan het nog 3SA worden."],["3♣",f667,"4 krt. ♣ en 12-14 pt.: 3♣, steun met een minimum."]]],
"2♣ > 2♦":[f484,[["2♥",f668,f669],["2♠",f670,"♠ is je langste hoge kleur."]]],
"1♣ > 1♥ > 2♥":[f675,[["pas",f676,f677],["3♥",f678,f679],["4♥",f680,f681]]],
"1♣ > 1♥ > 2♥ > 3♥":[f686,[["pas",f687,f688],["4♥",f680,f689]]],
"1♣ > 1♠ > 2♠":[f691,[["pas",f676,f677],["3♠",f678,f692],["4♠",f680,f693]]],
"1♣ > 1♠ > 2♠ > 3♠":[f698,[["pas",f687,f688],["4♠",f680,f699]]],
"1♦ > 1♥ > 2♥":[f701,[["pas",f676,f677],["3♥",f678,f679],["4♥",f680,f681]]],
"1♦ > 1♥ > 2♥ > 3♥":[f705,[["pas",f687,f688],["4♥",f680,f689]]],
"1♦ > 1♠ > 2♠":[f707,[["pas",f676,f677],["3♠",f678,f692],["4♠",f680,f693]]],
"1♦ > 1♠ > 2♠ > 3♠":[f711,[["pas",f687,f688],["4♠",f680,f699]]],
"2SA > 3♠ > 4♣ > 4SA":[f144,[["5♣",f713,f714],["5♦",f715,f714],["5♥",f716,f714],["5♠",f717,f714]]],
"1♥ > 1SA":[f719,[["pas",f720,"Evenwichtig met 12-13 pt.: passen. Partner heeft hooguit 10 pt."],["2♣",f722,"5 krt. ♥ en 4 krt. ♣ met 12-17 pt.: je tweede kleur."],["2♦",f723,"5 krt. ♥ en 4 krt. ♦ met 12-17 pt.: je tweede kleur."],["2♥",f725,"6 krt. ♥ en 11-14 pt.: 2♥."],["3♥",f726,"6 krt. ♥ en 15-17 pt.: 3♥."],["2SA",f656,"Evenwichtig met 18-19 pt.: 2SA."],["3♣",f727,"5 krt. ♥ en 4 krt. ♣ met 18-19 pt.: je tweede kleur met een sprong, mancheforcing."],["3♦",f728,"5 krt. ♥ en 4 krt. ♦ met 18-19 pt.: je tweede kleur met een sprong, mancheforcing."]]],
"1♠ > 1SA":[f730,[["pas",f720,"Evenwichtig met 12-13 pt.: passen. Partner heeft hooguit 10 pt."],["2♣",f732,"5 krt. ♠ en 4 krt. ♣ met 12-17 pt.: je tweede kleur."],["2♦",f733,"5 krt. ♠ en 4 krt. ♦ met 12-17 pt.: je tweede kleur."],["2♥",f734,"5 krt. ♠ en 4 krt. ♥ met 12-17 pt.: je tweede kleur."],["2♠",f736,"6 krt. ♠ en 11-14 pt.: 2♠."],["3♠",f737,"6 krt. ♠ en 15-17 pt.: 3♠."],["2SA",f656,"Evenwichtig met 18-19 pt.: 2SA."],["3♣",f738,"5 krt. ♠ en 4 krt. ♣ met 18-19 pt.: je tweede kleur met een sprong, mancheforcing."],["3♦",f739,"5 krt. ♠ en 4 krt. ♦ met 18-19 pt.: je tweede kleur met een sprong, mancheforcing."],["3♥",f740,"5 krt. ♠ en 4 krt. ♥ met 18-19 pt.: je tweede kleur met een sprong, mancheforcing."]]],
"1♣ > 1♥ > 1♠":[f743,[["1SA",f746,f747],["2♠",f748,f749],["3♠",f750,f751],["4♠",f752,f753]]],
"1♦ > 1♥ > 1♠":[f759,[["1SA",f746,f747],["2♠",f748,f749],["3♠",f750,f751],["4♠",f752,f753]]],
"1♣ > 2♥":[f762,[["pas",f764,f765],["3♥",f766,f767],["4♥",f768,f769]]],
"1♣ > 2♥ > 3♥":[f770,[["pas",f771,"6-8 pt. is een minimum: passen."],["4♥",f772,"9-10 pt.: je neemt de uitnodiging aan."]]],
"1♣ > 2♠":[f774,[["pas",f776,f777],["3♠",f778,f779],["4♠",f780,f781]]],
"1♣ > 2♠ > 3♠":[f782,[["pas",f771,"6-8 pt. is een minimum: passen."],["4♠",f772,"9-10 pt.: je neemt de uitnodiging aan."]]],
"1♦ > 2♥":[f784,[["pas",f764,f765],["3♥",f766,f767],["4♥",f768,f769]]],
"1♦ > 2♥ > 3♥":[f785,[["pas",f771,"6-8 pt. is een minimum: passen."],["4♥",f772,"9-10 pt.: je neemt de uitnodiging aan."]]],
"1♦ > 2♠":[f787,[["pas",f776,f777],["3♠",f778,f779],["4♠",f780,f781]]],
"1♦ > 2♠ > 3♠":[f788,[["pas",f771,"6-8 pt. is een minimum: passen."],["4♠",f772,"9-10 pt.: je neemt de uitnodiging aan."]]],
"1♥ > 1SA > 2♣":[f789,[["pas",f790,"4 krt. ♣ en een minimum: passen."],["2♥",f791,"6-8 pt., 2 krt. ♥ en geen 4 krt. ♣: terug naar de lange kleur van partner."],["2SA",f792,"9-10 pt. en geen 4 krt. ♣: 2SA nodigt uit voor 3SA."],["3♣",f793,"9-10 pt. en 4 krt. ♣: je nodigt uit met 3♣."]]],
"1♥ > 1SA > 2♦":[f789,[["pas",f794,"4 krt. ♦ en een minimum: passen."],["2♥",f795,"6-8 pt., 2 krt. ♥ en geen 4 krt. ♦: terug naar de lange kleur van partner."],["2SA",f796,"9-10 pt. en geen 4 krt. ♦: 2SA nodigt uit voor 3SA."],["3♦",f797,"9-10 pt. en 4 krt. ♦: je nodigt uit met 3♦."]]],
"1♠ > 1SA > 2♣":[f798,[["pas",f790,"4 krt. ♣ en een minimum: passen."],["2♠",f799,"6-8 pt., 2 krt. ♠ en geen 4 krt. ♣: terug naar de lange kleur van partner."],["2SA",f792,"9-10 pt. en geen 4 krt. ♣: 2SA nodigt uit voor 3SA."],["3♣",f793,"9-10 pt. en 4 krt. ♣: je nodigt uit met 3♣."]]],
"1♠ > 1SA > 2♦":[f798,[["pas",f794,"4 krt. ♦ en een minimum: passen."],["2♠",f800,"6-8 pt., 2 krt. ♠ en geen 4 krt. ♦: terug naar de lange kleur van partner."],["2SA",f796,"9-10 pt. en geen 4 krt. ♦: 2SA nodigt uit voor 3SA."],["3♦",f797,"9-10 pt. en 4 krt. ♦: je nodigt uit met 3♦."]]],
"1♠ > 1SA > 2♥":[f798,[["pas",f801,"4 krt. ♥ en een minimum: passen."],["2♠",f802,"6-8 pt., 2 krt. ♠ en geen 4 krt. ♥: terug naar de lange kleur van partner."],["2SA",f803,"9-10 pt. en geen 4 krt. ♥: 2SA nodigt uit voor 3SA."],["3♥",f804,"9-10 pt. en 4 krt. ♥: je nodigt uit met 3♥."]]],
"1♣ > 1SA > 2SA":[f805,[["pas",f806,"6 pt. tegenover 18-19 is hooguit 25: passen."],["3SA",f807,f808]]],
"1♦ > 1SA > 2SA":[f809,[["pas",f806,"6 pt. tegenover 18-19 is hooguit 25: passen."],["3SA",f807,f808]]],
"1♥ > 1SA > 2SA":[f810,[["pas",f806,"6 pt. tegenover 18-19 is hooguit 25: passen."],["3SA",f807,f808]]],
"1♠ > 1SA > 2SA":[f811,[["pas",f806,"6 pt. tegenover 18-19 is hooguit 25: passen."],["3SA",f807,f808]]],
"1♣ > 1SA":[f813,[["pas",f720,"Evenwichtig met 12-13 pt.: passen. Partner heeft hooguit 10 pt."],["2♣",f816,"6 krt. ♣ en 11-14 pt.: 2♣."],["3♣",f817,"6 krt. ♣ en 15-17 pt.: 3♣."],["2SA",f656,"Evenwichtig met 18-19 pt.: 2SA."],["2♦",f818,"5+ krt. ♣, 4 krt. ♦ en 16-19 pt.: reverse. Partner moet nog een keer bieden."],["2♥",f819,"5+ krt. ♣, 4 krt. ♥ en 16-19 pt.: reverse. Partner moet nog een keer bieden."],["2♠",f820,"5+ krt. ♣, 4 krt. ♠ en 16-19 pt.: reverse. Partner moet nog een keer bieden."]]],
"1♣ > 2SA":[f822,[["pas",f823,"12 pt. tegenover 11-12: passen."],["3SA",f824,"Vanaf 13 pt. bied je 3SA."]]],
"1♣ > 1♥ > 2♣":[f825,[["pas",f826,"6-10 pt.: passen. Voor je eigen kleur heb je een 6 krt. nodig."],["2SA",f827,"11-12 pt.: 2SA nodigt uit voor 3SA."],["3SA",f828,"Vanaf 13 pt. bied je zelf 3SA."]]],
"1♣ > 1♥ > 2♣ > 2SA":[f830,[["pas",f823,"11-12 pt. is een minimum: passen."],["3SA",f824,"13-14 pt.: je neemt de uitnodiging aan."]]],
"1♣ > 1♠ > 2♣":[f831,[["pas",f832,"6-10 pt.: passen. Voor je eigen kleur heb je een 6 krt. nodig."],["2SA",f827,"11-12 pt.: 2SA nodigt uit voor 3SA."],["3SA",f828,"Vanaf 13 pt. bied je zelf 3SA."]]],
"1♣ > 1♠ > 2♣ > 2SA":[f834,[["pas",f823,"11-12 pt. is een minimum: passen."],["3SA",f824,"13-14 pt.: je neemt de uitnodiging aan."]]],
"1♣ > 1♥ > 1♠ > 1SA":[f837,[["pas",f839,f840],["2SA",f842,"16-17 pt.: 2SA nodigt uit voor 3SA."],["2♣",f843,"6 krt. ♣ en 11-14 pt.: 2♣."],["3♣",f844,"6 krt. ♣ en 15-17 pt.: 3♣ nodigt uit."]]],
"1♣ > 1♥ > 1♠ > 1SA > 2SA":[f845,[["pas",f771,"6-8 pt.: passen."],["3SA",f772,"9-10 pt.: je neemt de uitnodiging aan."]]],
"1♦ > 1SA":[f847,[["pas",f720,"Evenwichtig met 12-13 pt.: passen. Partner heeft hooguit 10 pt."],["2♦",f850,"6 krt. ♦ en 11-14 pt.: 2♦."],["3♦",f851,"6 krt. ♦ en 15-17 pt.: 3♦."],["2SA",f656,"Evenwichtig met 18-19 pt.: 2SA."],["2♥",f852,"5+ krt. ♦, 4 krt. ♥ en 16-19 pt.: reverse. Partner moet nog een keer bieden."],["2♠",f853,"5+ krt. ♦, 4 krt. ♠ en 16-19 pt.: reverse. Partner moet nog een keer bieden."]]],
"1♦ > 2SA":[f855,[["pas",f823,"12 pt. tegenover 11-12: passen."],["3SA",f824,"Vanaf 13 pt. bied je 3SA."]]],
"1♦ > 1♥ > 2♦":[f856,[["pas",f826,"6-10 pt.: passen. Voor je eigen kleur heb je een 6 krt. nodig."],["2SA",f827,"11-12 pt.: 2SA nodigt uit voor 3SA."],["3SA",f828,"Vanaf 13 pt. bied je zelf 3SA."]]],
"1♦ > 1♥ > 2♦ > 2SA":[f858,[["pas",f823,"11-12 pt. is een minimum: passen."],["3SA",f824,"13-14 pt.: je neemt de uitnodiging aan."]]],
"1♦ > 1♠ > 2♦":[f859,[["pas",f832,"6-10 pt.: passen. Voor je eigen kleur heb je een 6 krt. nodig."],["2SA",f827,"11-12 pt.: 2SA nodigt uit voor 3SA."],["3SA",f828,"Vanaf 13 pt. bied je zelf 3SA."]]],
"1♦ > 1♠ > 2♦ > 2SA":[f861,[["pas",f823,"11-12 pt. is een minimum: passen."],["3SA",f824,"13-14 pt.: je neemt de uitnodiging aan."]]],
"1♦ > 1♥ > 1♠ > 1SA":[f864,[["pas",f866,f840],["2SA",f867,"16-17 pt.: 2SA nodigt uit voor 3SA."],["2♦",f868,"6 krt. ♦ en 11-14 pt.: 2♦."],["3♦",f869,"6 krt. ♦ en 15-17 pt.: 3♦ nodigt uit."]]],
"1♦ > 1♥ > 1♠ > 1SA > 2SA":[f870,[["pas",f771,"6-8 pt.: passen."],["3SA",f772,"9-10 pt.: je neemt de uitnodiging aan."]]],
"2SA > 5SA":[f144,[["pas",f871,"Alleen met 22 pt. ga je naar 6SA: passen."],["6SA",f872,"22 pt. is een maximum: 6SA. Samen heb je minstens 32 pt."]]],
"1♣ > 1♥ > 3♥":[f873,[["pas",f874,f875],["4♥",f876,f877]]],
"1♣ > 1♠ > 3♠":[f878,[["pas",f879,f880],["4♠",f881,f882]]],
"1♦ > 1♥ > 3♥":[f883,[["pas",f874,f875],["4♥",f876,f877]]],
"1♦ > 1♠ > 3♠":[f884,[["pas",f879,f880],["4♠",f881,f882]]],
"1♥ > 1♠ > 3♠":[f885,[["pas",f879,f880],["4♠",f881,f882]]],
"1♣ > 1♥ > 2SA > 5SA":[f887,[["pas",f888,"18 pt. is een minimum: passen."],["6SA",f889,"19 pt. is een maximum: 6SA."]]],
"1♣ > 1♠ > 2SA > 5SA":[f891,[["pas",f888,"18 pt. is een minimum: passen."],["6SA",f889,"19 pt. is een maximum: 6SA."]]],
"1♦ > 1♥ > 2SA > 5SA":[f893,[["pas",f888,"18 pt. is een minimum: passen."],["6SA",f889,"19 pt. is een maximum: 6SA."]]],
"1♦ > 1♠ > 2SA > 5SA":[f895,[["pas",f888,"18 pt. is een minimum: passen."],["6SA",f889,"19 pt. is een maximum: 6SA."]]]};
const Q={"1SA":[f22,[["2♣",f23,"Een vierkaart hoog en 8-9 pt.: Stayman. Vanaf 10 pt. zou je 3♣ bieden."],["2♣",f24,"Geen vierkaart hoog, wel 9 pt.: inviteren gaat via 2♣ en daarna 2SA."],["2♣",f25,"Zwakke 4-4-4-1: Garbage Stayman. Je past op elk antwoord op 2-niveau."],["2♦",f26,"Een 5+ krt. ♥: Jacoby. Je biedt de kleur eronder, met elke kracht."],["2♥",f27,"Een 5+ krt. ♠: Jacoby. Je biedt de kleur eronder, met elke kracht."],["2♠",f28,"Zwak met een 6 krt. ♣: transfer. Je speelt liever in ♣ dan in SA."],["2SA",f29,"Zwak met een 6 krt. ♦: 2SA is de transfer voor ♦."],["3♣",f30,"Een vierkaart hoog en 10+ pt.: altijd Niemeijer. 2♣ is hooguit 9 pt."],["3♦",f31,"5 krt. ♥ met 4 krt. ♠ en manchekracht: 3♦, daarna 3SA om de 5-4 te tonen."],["3♥",f32,"5 krt. ♠ met 4 krt. ♥ en manchekracht: 3♥, daarna 3SA om de 5-4 te tonen."],["pas",f33,"Te zwak om iets te vragen en geen lange kleur: passen."],["2♣",f34,"5-4 in ♥ en ♠ en hooguit 9 pt.: eerst 2♣. Vanaf 10 pt. bied je 3♦ of 3♥."],["3SA",f35,"11-15 pt. zonder vierkaart hoog: gewoon 3SA."],["4SA",f36,"Vlak met 16-17 pt.: 4SA nodigt uit voor 6SA. Het vraagt geen azen."],["6SA",f37,"Vlak met 18+ pt.: samen heb je minstens 32 pt., dus 6SA."],["3♦",f38,"5-5 met ♥ en 9+ pt.: 3♦. Je tweede kleur bied je daarna."],["3♥",f39,f40]],null],
"1SA > 2♣":[f42,[["3♣",f43,"5 krt. ♥ met 14-15 pt.: 3♣."],["3♥",f44,"5 krt. ♥ met 16-17 pt.: 3♥."],["3♦",f45,"5 krt. ♠ met 14-15 pt.: 3♦."],["3♠",f46,"5 krt. ♠ met 16-17 pt.: 3♠."],["2♥",f47,"4 krt. ♥. Heb je er ook 4 krt. ♠ bij, dan bied je toch eerst 2♥."],["2♠",f48,"4 krt. ♠ en geen 4 krt. ♥."],["2♦",f49,"Geen vierkaart hoog: 2♦."]],null],
"1SA > 2♣ > 2♦":[f50,[["pas",f6,"Zwakke 4-4-4-1: je was alleen op de vlucht uit 1SA, dus je past."],["2♥",f51,"Zwak met 5 krt. ♥: om te spelen."],["2♠",f52,"Zwak met 5 krt. ♠: om te spelen."],["2SA",f53,"8-9 pt. en geen fit gevonden: inviteren met 2SA."],["3♥",f54,"8-9 pt. met 5 krt. ♥ en 4 krt. in de andere hoge kleur: inviterend."],["3♠",f55,"8-9 pt. met 5 krt. ♠ en 4 krt. in de andere hoge kleur: inviterend."]],null],
"1SA > 2♣ > 2♥":[f50,[["pas",f59,"Zwak: 2♥ is een prima eindstation."],["2♠",f60,"Geen fit in ♥, wel 4 krt. ♠ met 8-9 pt.: 2♠ is inviterend."],["2SA",f61,"Geen fit in ♥ en geen 4 krt. ♠: inviteren met 2SA."],["pas",f68,f70],["3♥",f71,f72],["4♥",f73,f74]],null],
"1SA > 2♣ > 2♠":[f50,[["pas",f77,"Zwak: 2♠ is een prima eindstation."],["2SA",f78,"Geen fit in ♠: inviteren met 2SA."],["pas",f80,f81],["3♠",f82,f83],["4♠",f84,f85]],null],
"1SA > 2♣ > 2♦ > 2SA":[f86,[["pas",f87,"Partner inviteert met 8-9 pt. Met 14-16 pt. neem je dat niet aan."],["3SA",f88,"Partner inviteert met 8-9 pt. Met 16 goede of 17 pt. bied je de manche."]],null],
"1SA > 2♣ > 2♥ > 2SA":[f89,[["pas",f87,"Partner inviteert met 8-9 pt. Met 14-16 pt. neem je dat niet aan."],["3SA",f88,"Partner inviteert met 8-9 pt. Met 16 goede of 17 pt. bied je de manche."]],null],
"1SA > 2♣ > 2♠ > 2SA":[f90,[["pas",f87,"Partner inviteert met 8-9 pt. Met 14-16 pt. neem je dat niet aan."],["3SA",f88,"Partner inviteert met 8-9 pt. Met 16 goede of 17 pt. bied je de manche."]],null],
"1SA > 2♣ > 2♥ > 2♠":[f91,[["2SA",f92,"Geen 4 krt. ♠ en minimum: 2SA."],["3SA",f93,"Geen 4 krt. ♠ maar wel maximum: 3SA."],["pas",f95,f96],["4♠",f97,f98]],null],
"1SA > 2♦":[f42,[["3♥",f99,"4 krt. ♥ en 17 pt.: met een sprong laat je de mooie steun zien."],["2♥",f100,"Gewoon de transfer aannemen. Springen doe je alleen met 4 krt. ♥ én 17 pt."]],null],
"1SA > 2♦ > 2♥":[f103,[["pas",f107,"0-7 pt.: de transfer was genoeg, je past."],["2SA",f108,"5 krt. ♥ en 8-9 pt.: inviteren."],["3SA",f109,"5 krt. ♥ en 10-15 pt.: 3SA."],["pas",f111,f112],["3♥",f113,f114],["4♥",f115,f116]],null],
"1SA > 2♥":[f42,[["3♠",f117,"4 krt. ♠ en 17 pt.: met een sprong laat je de mooie steun zien."],["2♠",f118,"Gewoon de transfer aannemen. Springen doe je alleen met 4 krt. ♠ én 17 pt."]],null],
"1SA > 2♥ > 2♠":[f120,[["pas",f123,"0-7 pt.: de transfer was genoeg, je past."],["2SA",f124,"5 krt. ♠ en 8-9 pt.: inviteren."],["3SA",f125,"5 krt. ♠ en 10-15 pt.: 3SA."],["pas",f127,f128],["3♠",f129,f130],["4♠",f131,f132]],null],
"1SA > 2♠":[f42,[["2SA",f134,"3+ krt. ♣ met minstens de vrouw: je toont goede steun."],["3♣",f135,"Te weinig ♣, of geen vrouw of hoger in ♣: gewoon 3♣."]],null],
"1SA > 2SA":[f42,[["3♣",f136,"3+ krt. ♦ met minstens de vrouw: met 3♣ toon je goede steun."],["3♦",f137,"Te weinig ♦, of geen vrouw of hoger in ♦: gewoon 3♦."]],null],
"1SA > 3♣":[f42,[["3♥",f138,"5 krt. ♥: die toon je meteen."],["3♠",f139,"5 krt. ♠: die toon je meteen."],["3♦",f140,"Geen 5 krt. hoog, wel minstens één 4 krt. hoog."],["3SA",f3,"Geen 4 of 5 krt. hoog."]],null],
"1SA > 3♣ > 3♦":[f141,[["3♥",f48,"Je hebt 4 krt. ♠. Je biedt de kleur die je níet hebt, dus 3♥."],["3♠",f142,"Je hebt 4 krt. ♥. Je biedt de kleur die je níet hebt, dus 3♠."],["4♦",f143,"Allebei de hoge kleuren: partner mag kiezen."],["3SA",f3,"Geen vierkaart hoog: 3SA."]],null],
"2SA > 3♣":[f144,[["3♥",f138,"5 krt. ♥: die toon je meteen."],["3♠",f139,"5 krt. ♠: die toon je meteen."],["3♦",f140,"Geen 5 krt. hoog, wel minstens één 4 krt. hoog."],["3SA",f3,"Geen 4 of 5 krt. hoog."]],null],
"2SA > 3♣ > 3♦":[f145,[["3♥",f48,"Je hebt 4 krt. ♠. Je biedt de kleur die je níet hebt, dus 3♥."],["3♠",f142,"Je hebt 4 krt. ♥. Je biedt de kleur die je níet hebt, dus 3♠."],["4♦",f143,"Allebei de hoge kleuren: partner mag kiezen."],["3SA",f3,"Geen vierkaart hoog: 3SA."]],null],
"2SA":[f160,[["pas",f161,"0-4 pt. zonder lange kleur: passen."],["3♣",f162,"5-9 pt. zonder 5 krt. hoog: via 3♣. Direct 3SA zou 5 krt. ♠ en 4 krt. ♥ tonen."],["3♦",f163,"5+ krt. ♥: Jacoby op 3-niveau, met elke kracht."],["3♥",f164,"5+ krt. ♠: Jacoby op 3-niveau, met elke kracht."],["3♠",f165,"0-4 pt. met een 6 krt. ♣ of ♦: partner biedt 4♣, jij past of corrigeert naar 4♦."],["3SA",f166,"Precies 5 krt. ♠ en 4 krt. ♥ met 5-9 pt."],["4♣",f167,"6 krt. ♦ en 8+ pt.: sleminteresse. Met 4♣ laat je openaar ♦ zien."],["4♦",f168,"6 krt. ♥ en 8+ pt.: sleminteresse. Met 4♦ laat je openaar ♥ zien."],["4♥",f169,"6 krt. ♠ en 8+ pt.: sleminteresse. Met 4♥ laat je openaar ♠ zien."],["3♠",f171,f172],["5SA",f173,"Evenwichtig met 10-11 pt.: 5SA nodigt uit voor 6SA."],["4SA",f174,"Evenwichtig met 12+ pt.: eerst azen vragen met 4SA. Daarna bied je 6SA, tenzij er twee azen ontbreken."]],null],
"2SA > 3♠ > 4♣":[f178,[["pas",f179,"♣ is je lange kleur en je hebt een zwakke hand: passen."],["4♦",f176,"♦ is je lange kleur: corrigeren."],["4♥",f180,"6 krt. ♣ en 8-10 pt.: 4♥ toont sleminteresse in ♣. Het zegt niets over ♥."],["4SA",f181,"6 krt. ♣ en 11+ pt.: je vraagt zelf azen met 4SA. ♣ is troef."]],null],
"2SA > 3♦":[f144,[["4♥",f182,"4 krt. ♥ en 22 pt.: sprong."],["3♥",f183,"Gewoon de transfer aannemen."]],null],
"1♣":[f184,[["1♥",f185,f186],["1♠",f187,f188],["2♥",f189,"6 krt. ♥ en 6-10 pt.: sprong."],["2♠",f190,"6 krt. ♠ en 6-10 pt.: sprong."],["1♦",f191,"12+ pt., 5+ krt. ♦ en een vierkaart hoog: mancheforcing beginnen met 1♦."],["1♦",f192,"16+ pt. zonder vierkaart hoog: 1♦, mancheforcing."],["2♦",f193,"6 krt. ♦ en 6-11 pt.: sprong."],["1SA",f198,"4+ krt. ♣, geen vierkaart hoog en 6-10 pt.: 1SA."],["3SA",f199,"Evenwichtig, 13-15 pt. en geen vierkaart hoog."],["1♥",f200,"4-4 in ♥ en ♠: dan bied je altijd eerst 1♥."],["1♦",f201,"Geen vierkaart hoog en 6-11 pt.: 1♦."],["2SA",f202,"Evenwichtig, 11-12 pt. en geen vierkaart hoog."],["pas",f204,f205],["pas",f206,f207],["2♣",f209,f210],["3♣",f211,f212],["1♥",f213,"5-5 in ♥ en ♦ met 12+ pt.: eerst 1♥. Daarna laat je ♦ zien."]],null],
"1♦":[f184,[["1♥",f214,f215],["1♠",f216,f217],["2♥",f189,"6 krt. ♥ en 6-10 pt.: sprong."],["2♠",f190,"6 krt. ♠ en 6-10 pt.: sprong."],["2♣",f218,"5+ krt. ♣, 10+ pt. en geen andere vierkaart."],["2♣",f219,"12+ pt. met 5+ krt. ♣ en een vierkaart hoog: mancheforcing beginnen met 2♣."],["1SA",f224,"6-10 pt. en geen vierkaart hoog. Ook met 4 krt. ♦ mee."],["2SA",f225,"Evenwichtig, 11-12 pt., geen vierkaart hoog en geen ♦-steun."],["3SA",f226,"Evenwichtig, 13-15 pt. en geen vierkaart hoog."],["1♥",f227,"4-4 in ♥ en ♠: dan bied je altijd eerst 1♥."],["3♣",f228,"6 krt. ♣ en 6-9 pt.: sprong. Vanaf 10 pt. bied je 2♣."],["pas",f229,f207],["2♦",f231,f232],["3♦",f233,f234],["1♥",f235,"5-5 in ♥ en ♣ met 12+ pt.: eerst 1♥. Daarna laat je ♣ zien."]],null],
"1♣ > 2♣":[f249,[["2SA",f250,"Gebalanceerd minimum met ♥ en ♠ allebei gestopt."],["2♦",f251,"Je hebt een ♦-stop, maar niet allebei de hoge kleuren gestopt."],["2♥",f252,"Wel een ♥-stop, geen stop in ♦ en ♠."],["2♠",f253,"Wel een ♠-stop, geen stop in ♦ en ♥."],["3♦",f255,f256],["3♥",f257,f258],["3♠",f259,f260]],null],
"1♦ > 2♦":[f265,[["2SA",f250,"Gebalanceerd minimum met ♥ en ♠ allebei gestopt."],["2♥",f266,"Wel een ♥-stop, geen ♠-stop."],["2♠",f267,"Wel een ♠-stop, geen ♥-stop."],["3♥",f269,f270],["3♠",f271,f272]],null],
"1♥":[f273,[["2♣",f275,f276],["2♦",f278,f279],["2SA",f280,"Geen fit, evenwichtig en 11-12 pt."],["3SA",f281,"Geen fit, evenwichtig en 13-15 pt."],["3♣",f282,"6 krt. ♣ en geen fit: sprong. Kwetsbaar heb je 8-11 pt. nodig."],["3♦",f283,"6 krt. ♦ en geen fit: sprong. Kwetsbaar heb je 8-11 pt. nodig."],["1♠",f284,"4+ krt. ♠ en geen fit in ♥."],["2♠",f285,"5+ krt. ♠, 10+ pt. en geen fit: sprong naar 2♠."],["1SA",f286,"6-10 pt., geen fit en geen 4 krt. ♠."],["2♥",f288,f289],["4♥",f290,f291],["2♣",f292,f293],["2♦",f294,f295],["3♥",f296,f297],["2♣",f298,f299],["2♦",f300,f301]],null],
"1♠":[f273,[["2♣",f303,f304],["2♦",f306,f307],["2SA",f308,"Geen fit, evenwichtig en 11-12 pt."],["3SA",f309,"Geen fit, evenwichtig en 13-15 pt."],["3♣",f310,"6 krt. ♣ en geen fit: sprong. Kwetsbaar heb je 8-11 pt. nodig."],["3♦",f311,"6 krt. ♦ en geen fit: sprong. Kwetsbaar heb je 8-11 pt. nodig."],["1SA",f312,"6-10 pt. en geen fit in ♠."],["3♥",f313,"6 krt. ♥, geen steun in ♠ en 6-9 pt.: de sprong naar 3♥. Kwetsbaar is dat 8-9 pt. Vanaf 10 pt. bied je 2♥."],["2♥",f314,f315],["2♠",f317,f318],["4♠",f319,f320],["2♣",f321,f322],["2♦",f323,f324],["3♠",f325,f326],["2♣",f327,f328],["2♦",f329,f330]],null],
"1♥ > 2♥":[f332,[["pas",f334,f335],["3♥",f336,f337],["2SA",f340,f341],["3♣",f342,f343],["3♦",f344,f345],["2♠",f346,f347],["4♥",f348,f349]],null],
"1♥ > 2♥ > 2SA":[f350,[["3♥",f351,f352],["4♥",f353,f354]],null],
"1♥ > 2♥ > 3♣":[f350,[["4♥",f355,"Hooguit één verliezer in ♣: precies de hulp die partner zoekt, dus de manche."],["4♥",f356,f357],["3♥",f358,f359]],null],
"1♥ > 2♥ > 3♦":[f350,[["4♥",f360,"Hooguit één verliezer in ♦: precies de hulp die partner zoekt, dus de manche."],["4♥",f361,f362],["3♥",f363,f364]],null],
"1♥ > 2♥ > 2♠":[f350,[["4♥",f365,"Hooguit één verliezer in ♠: precies de hulp die partner zoekt, dus de manche."],["4♥",f366,f367],["3♥",f368,f369]],null],
"1♠ > 2♠":[f371,[["pas",f373,f374],["3♠",f375,f376],["2SA",f379,f380],["3♣",f381,f382],["3♦",f383,f384],["3♥",f385,f386],["4♠",f387,f388]],null],
"1♠ > 2♠ > 2SA":[f389,[["3♠",f390,f391],["4♠",f392,f393]],null],
"1♠ > 2♠ > 3♣":[f389,[["4♠",f355,"Hooguit één verliezer in ♣: precies de hulp die partner zoekt, dus de manche."],["4♠",f394,f395],["3♠",f396,f397]],null],
"1♠ > 2♠ > 3♦":[f389,[["4♠",f360,"Hooguit één verliezer in ♦: precies de hulp die partner zoekt, dus de manche."],["4♠",f398,f399],["3♠",f400,f401]],null],
"1♠ > 2♠ > 3♥":[f389,[["4♠",f402,"Hooguit één verliezer in ♥: precies de hulp die partner zoekt, dus de manche."],["4♠",f403,f404],["3♠",f405,f406]],null],
"1♣ > 1♥ > 1SA":[f407,[["2♥",f411,"5 krt. ♥ en 6-10 pt.: gewoon 2♥, om te spelen."],["2♣",f413,"5+ krt. ♥ en 11-12 pt.: inviterend, dus via 2♣."],["2♦",f415,"5+ krt. ♥ en 13+ pt.: mancheforcing, dus 2♦."],["pas",f416,"6-10 pt. en maar 4 krt. ♥: je speelt 1SA."]],null],
"1♣ > 1♥ > 1SA > 2♣ > 2♦":[f417,[["2♥",f418,"6+ krt. ♥ en 11-12 pt."],["2SA",f419,"Precies 5 krt. ♥ en 11-12 pt."],["3♣",f420,"5-5 in ♥ en ♣ met 11-12 pt.: inviterend."],["3♦",f421,"5-5 in ♥ en ♦ met 11-12 pt.: inviterend."]],null],
"1♣ > 1♥ > 1SA > 2♦":[f425,[["2♥",f426,"3 krt. ♥: de 5-3 fit is gevonden."],["2SA",f427,"Geen 3 krt. ♥."]],null],
"1♣ > 1♥ > 1SA > 2♦ > 2SA":[f428,[["3♥",f429,"6+ krt. ♥: nog steeds een mogelijke fit."],["3SA",f430,"Maar 5 krt. ♥ en geen tweede vijfkaart: 3SA."],["3♣",f420,"5-5 in ♥ en ♣."],["3♦",f421,"5-5 in ♥ en ♦."]],null],
"1♣ > 1♥ > 2SA > 3♣":[f434,[["3♥",f435,"3 krt. ♥: laten zien."],["3♦",f436,"Geen 3 krt. ♥: 3♦."]],null],
"1♣ > 1♠ > 1SA":[f407,[["2♠",f440,"5 krt. ♠ en 6-10 pt.: gewoon 2♠, om te spelen."],["2♣",f441,"5+ krt. ♠ en 11-12 pt.: inviterend, dus via 2♣."],["2♦",f442,"5+ krt. ♠ en 13+ pt.: mancheforcing, dus 2♦."],["pas",f443,"6-10 pt. en maar 4 krt. ♠: je speelt 1SA."]],null],
"1♣ > 1♠ > 1SA > 2♣ > 2♦":[f444,[["2♠",f445,"6+ krt. ♠ en 11-12 pt."],["2SA",f446,"Precies 5 krt. ♠ en 11-12 pt."],["3♣",f447,"5-5 in ♠ en ♣ met 11-12 pt.: inviterend."],["3♦",f448,"5-5 in ♠ en ♦ met 11-12 pt.: inviterend."]],null],
"1♣ > 1♠ > 1SA > 2♦":[f452,[["2♠",f453,"3 krt. ♠: de 5-3 fit is gevonden."],["2SA",f454,"Geen 3 krt. ♠."]],null],
"1♣ > 1♠ > 1SA > 2♦ > 2SA":[f455,[["3♠",f456,"6+ krt. ♠: nog steeds een mogelijke fit."],["3SA",f457,"Maar 5 krt. ♠ en geen tweede vijfkaart: 3SA."],["3♣",f447,"5-5 in ♠ en ♣."],["3♦",f448,"5-5 in ♠ en ♦."]],null],
"1♣ > 1♠ > 2SA > 3♣":[f461,[["3♠",f462,"3 krt. ♠: die toon je altijd eerst, ook met 4 krt. ♥ erbij."],["3♥",f463,"Geen 3 krt. ♠, wel 4 krt. ♥."],["3♦",f464,"Geen 3 krt. ♠ en geen 4 krt. ♥: 3♦."]],null],
"1♦ > 1♥ > 1SA":[f407,[["2♥",f411,"5 krt. ♥ en 6-10 pt.: gewoon 2♥, om te spelen."],["2♣",f413,"5+ krt. ♥ en 11-12 pt.: inviterend, dus via 2♣."],["2♦",f415,"5+ krt. ♥ en 13+ pt.: mancheforcing, dus 2♦."],["pas",f416,"6-10 pt. en maar 4 krt. ♥: je speelt 1SA."]],null],
"1♦ > 1♥ > 1SA > 2♣ > 2♦":[f417,[["2♥",f418,"6+ krt. ♥ en 11-12 pt."],["2SA",f419,"Precies 5 krt. ♥ en 11-12 pt."],["3♣",f420,"5-5 in ♥ en ♣ met 11-12 pt.: inviterend."],["3♦",f421,"5-5 in ♥ en ♦ met 11-12 pt.: inviterend."]],null],
"1♦ > 1♥ > 1SA > 2♦":[f467,[["2♥",f426,"3 krt. ♥: de 5-3 fit is gevonden."],["2SA",f427,"Geen 3 krt. ♥."]],null],
"1♦ > 1♥ > 1SA > 2♦ > 2SA":[f428,[["3♥",f429,"6+ krt. ♥: nog steeds een mogelijke fit."],["3SA",f430,"Maar 5 krt. ♥ en geen tweede vijfkaart: 3SA."],["3♣",f420,"5-5 in ♥ en ♣."],["3♦",f421,"5-5 in ♥ en ♦."]],null],
"1♦ > 1♥ > 2SA > 3♣":[f470,[["3♥",f435,"3 krt. ♥: laten zien."],["3♦",f436,"Geen 3 krt. ♥: 3♦."]],null],
"1♦ > 1♠ > 1SA":[f407,[["2♠",f440,"5 krt. ♠ en 6-10 pt.: gewoon 2♠, om te spelen."],["2♣",f441,"5+ krt. ♠ en 11-12 pt.: inviterend, dus via 2♣."],["2♦",f442,"5+ krt. ♠ en 13+ pt.: mancheforcing, dus 2♦."],["pas",f443,"6-10 pt. en maar 4 krt. ♠: je speelt 1SA."]],null],
"1♦ > 1♠ > 1SA > 2♣ > 2♦":[f444,[["2♠",f445,"6+ krt. ♠ en 11-12 pt."],["2SA",f446,"Precies 5 krt. ♠ en 11-12 pt."],["3♣",f447,"5-5 in ♠ en ♣ met 11-12 pt.: inviterend."],["3♦",f448,"5-5 in ♠ en ♦ met 11-12 pt.: inviterend."]],null],
"1♦ > 1♠ > 1SA > 2♦":[f473,[["2♠",f453,"3 krt. ♠: de 5-3 fit is gevonden."],["2SA",f454,"Geen 3 krt. ♠."]],null],
"1♦ > 1♠ > 1SA > 2♦ > 2SA":[f455,[["3♠",f456,"6+ krt. ♠: nog steeds een mogelijke fit."],["3SA",f457,"Maar 5 krt. ♠ en geen tweede vijfkaart: 3SA."],["3♣",f447,"5-5 in ♠ en ♣."],["3♦",f448,"5-5 in ♠ en ♦."]],null],
"1♦ > 1♠ > 2SA > 3♣":[f476,[["3♠",f462,"3 krt. ♠: die toon je altijd eerst, ook met 4 krt. ♥ erbij."],["3♥",f463,"Geen 3 krt. ♠, wel 4 krt. ♥."],["3♦",f464,"Geen 3 krt. ♠ en geen 4 krt. ♥: 3♦."]],null],
"2♣":[f477,[["2SA",f478,"15+ pt.: vragen naar verdeling en kracht."],["2♥",f479,"Voorkeur voor ♥, met minstens 3 kaarten."],["2♠",f480,"Voorkeur voor ♠, met minstens 3 kaarten."],["2♦",f481,"Geen voorkeur tussen ♥ en ♠: laat openaar kiezen."],["3♣",f482,"6 krt. ♣ en geen steun: om te spelen."],["3♦",f483,"6 krt. ♦ en geen steun: om te spelen."]],null],
"2♣ > 2SA":[f484,[["3♣",f485,"6-8 pt. met 5/4 hoog."],["3♦",f486,"6-8 pt. met 4/4 hoog."],["3♥",f487,"9-10 pt. met 5 krt. ♠ en 4 krt. ♥."],["3♠",f488,"9-10 pt. met 4 krt. ♠ en 5 krt. ♥."],["3SA",f489,"9-10 pt. met 4/4 hoog."]],null],
"2♦":[f490,[["2♥",f491,"Te weinig voor de manche: vraag met 2♥ welke hoge kleur het is."],["2♥",f492,"Geen steun in ♥ en geen 15+ pt.: gewoon 2♥ als vraag."],["2♠",f493,"Steun in ♥ en 12-14 pt.: heeft partner ♥, dan is de manche kansrijk. Met ♠ mag hij passen."],["2SA",f494,"15+ pt.: vragen naar kleur en kracht."]],null],
"2♦ > 2♥":[f495,[["pas",f496,"♥ is je kleur: passen."],["2♠",f497,"♠ is je kleur: corrigeren."]],null],
"2♦ > 2♠":[f495,[["pas",f497,"♠ is je kleur: passen."],["4♥",f496,f498]],null],
"2♦ > 2SA":[f495,[["3♣",f499,"6 krt. ♥ met 9-10 pt."],["3♦",f500,"6 krt. ♠ met 9-10 pt."],["3♥",f501,"6 krt. ♠ met 11 pt. Je biedt de andere kleur, zodat partner leider wordt."],["3♠",f502,"6 krt. ♥ met 11 pt. Je biedt de andere kleur, zodat partner leider wordt."]],null],
"2♥":[f503,[["2SA",f504,"15+ pt.: vragen naar kracht en verdeling."],["3♣",f505,"6+ krt. ♣ en hooguit 1 krt. ♥: om te spelen."],["3♦",f506,"6+ krt. ♦ en hooguit 1 krt. ♥: om te spelen."],["2♠",f507,"6+ krt. ♠ en hooguit 1 krt. ♥: om te spelen."],["pas",f508,"Hooguit 2 krt. ♥ en geen 15 pt.: geen geschikte verhoging, dus passen."]],null],
"2♥ > 2SA":[f509,[["3♣",f510,"5 krt. ♥, 6-8 pt. en geen 3 krt. ♠."],["3♦",f511,"5 krt. ♥, 6-8 pt. en 3 krt. ♠."],["3♥",f105,"6 krt. ♥ en 6-8 pt."],["3♠",f512,"5 krt. ♥, 9-11 pt. en 3 krt. ♠."],["3SA",f513,"5 krt. ♥, 9-11 pt. en geen 3 krt. ♠."]],null],
"2♠":[f514,[["2SA",f504,"15+ pt.: vragen naar kracht en verdeling."],["3♣",f515,"6+ krt. ♣ en hooguit 1 krt. ♠: om te spelen."],["3♦",f516,"6+ krt. ♦ en hooguit 1 krt. ♠: om te spelen."],["3♥",f517,"6+ krt. ♥ en hooguit 1 krt. ♠: om te spelen."],["pas",f518,"Hooguit 2 krt. ♠ en geen 15 pt.: geen geschikte verhoging, dus passen."]],null],
"2♠ > 2SA":[f519,[["3♣",f520,"5 krt. ♠, 6-8 pt. en geen 3 krt. ♥."],["3♦",f521,"5 krt. ♠, 6-8 pt. en 3 krt. ♥."],["3♠",f121,"6 krt. ♠ en 6-8 pt."],["3♥",f522,"5 krt. ♠, 9-11 pt. en 3 krt. ♥."],["3SA",f523,"5 krt. ♠, 9-11 pt. en geen 3 krt. ♥."]],null],
"1SA > 3♦":[f42,[["3♥",f407,"Verplicht: je biedt de volgende kleur."]],null],
"1SA > 3♦ > 3♥":[f528,[["3SA",f525,"5 krt. ♥ en 4 krt. ♠ met 10+ pt.: 3SA maakt je verdeling bekend."],["4♣",f526,"5 krt. ♥ en 5 krt. ♣: die tweede kleur bied je nu."],["4♦",f527,"5 krt. ♥ en 5 krt. ♦: die tweede kleur bied je nu."]],null],
"1SA > 3♥":[f42,[["3♠",f407,"Verplicht: je biedt de volgende kleur."]],null],
"1SA > 3♥ > 3♠":[f531,[["3SA",f530,"5 krt. ♠ en 4 krt. ♥ met 10+ pt.: 3SA maakt je verdeling bekend."],["4♣",f526,"5 krt. ♠ en 5 krt. ♣: die tweede kleur bied je nu."],["4♦",f527,"5 krt. ♠ en 5 krt. ♦: die tweede kleur bied je nu."],["4♥",f138,"5-5 in ♥ en ♠: na 3♥ en 3♠ bied je 4♥."]],null],
"1SA > 4SA":[f42,[["pas",f87,"14-15 pt. is een minimum: passen."],["6SA",f504,"16-17 pt. is een maximum: 6SA."]],null],
"1♥ > 1♠":[f533,[["2♠",f535,f536],["2♥",f538,"6 krt. ♥, geen steun in ♠ en 11-14 pt.: 2♥."],["3♥",f539,"6 krt. ♥, geen steun in ♠ en 15-17 pt.: 3♥. Partner mag passen."],["2♣",f541,f543],["2♦",f544,f545],["1SA",f546,"12-13 pt., vlak, hooguit 2 krt. ♠ en geen tweede kleur: 1SA."],["3♠",f548,"4 krt. ♠ en 15-17 pt.: steunen met een sprong."],["4♠",f550,"4 krt. ♠ en 18-19 pt.: direct de manche."],["3♣",f552,"5+ krt. ♥ en 4+ krt. ♣ met 18-19 pt.: je tweede kleur met een sprong, mancheforcing."],["3♦",f553,"5+ krt. ♥ en 4+ krt. ♦ met 18-19 pt.: je tweede kleur met een sprong, mancheforcing."],["2♠",f554,f555],["3♠",f556,f557],["4♠",f558,f559],["3♥",f560,"6 krt. ♥ en 15-17 pt.: 3♥. Met 3 krt. ♠ steun je later."],["3♣",f561,"5 krt. ♥ en 4+ krt. ♣ met 18-19 pt.: eerst je tweede kleur met een sprong. ♠ steun je later."],["3♦",f562,"5 krt. ♥ en 4+ krt. ♦ met 18-19 pt.: eerst je tweede kleur met een sprong. ♠ steun je later."],["2♠",f563,f564]],null],
"1♣ > 1♥":[f570,[["2♥",f573,"4 krt. steun in ♥ en 12-14 pt."],["3♥",f575,"4 krt. steun in ♥ en 15-17 pt."],["4♥",f577,"4 krt. steun in ♥ en 18-19 pt."],["1SA",f579,"Evenwichtig met 12-13 pt. en geen passend ander bod: 1SA."],["2SA",f580,"Evenwichtig met 18-19 pt.: 2SA."],["2♣",f582,"6 krt. ♣ en 11-14 pt."],["3♣",f583,"6 krt. ♣ en 15-17 pt."],["3SA",f584,"6 krt. ♣ en 18-19 pt."],["1♠",f585,"4 krt. ♠ en geen 4 krt. ♥: 1♠."],["2♠",f586,"4 krt. ♠ en 18-19 pt.: sprong naar 2♠."],["2♦",f587,"Langere ♣ dan ♦ en 16-19 pt.: reverse."],["2♥",f589,"3 krt. ♥ met een singleton of renonce en 12-14 pt.: ook dan steun je."],["2♥",f590,f591],["3♥",f592,f593],["4♥",f594,f595],["2♥",f596,f597]],null],
"1♣ > 1♠":[f570,[["2♠",f600,"4 krt. steun in ♠ en 12-14 pt."],["3♠",f602,"4 krt. steun in ♠ en 15-17 pt."],["4♠",f604,"4 krt. steun in ♠ en 18-19 pt."],["1SA",f606,"Evenwichtig met 12-13 pt. en geen passend ander bod: 1SA."],["2SA",f607,"Evenwichtig met 18-19 pt.: 2SA."],["2♣",f609,"6 krt. ♣ en 11-14 pt."],["3♣",f610,"6 krt. ♣ en 15-17 pt."],["3SA",f611,"6 krt. ♣ en 18-19 pt."],["2♦",f612,"Langere ♣ dan ♦ en 16-19 pt.: reverse."],["2♥",f613,"5 krt. ♣, 4 krt. ♥ en 16-19 pt.: reverse."],["2♠",f615,"3 krt. ♠ met een singleton of renonce en 12-14 pt.: ook dan steun je."],["2♠",f616,f555],["3♠",f617,f557],["4♠",f618,f559],["2♠",f563,f564]],null],
"1♦ > 1♥":[f621,[["2♥",f623,"4 krt. steun in ♥ en 12-14 pt."],["3♥",f575,"4 krt. steun in ♥ en 15-17 pt."],["4♥",f577,"4 krt. steun in ♥ en 18-19 pt."],["1SA",f579,"Evenwichtig met 12-13 pt. en geen passend ander bod: 1SA."],["2SA",f580,"Evenwichtig met 18-19 pt.: 2SA."],["2♦",f625,"6 krt. ♦ en 11-14 pt."],["3♦",f626,"6 krt. ♦ en 15-17 pt."],["3SA",f627,"6 krt. ♦ en 18-19 pt."],["1♠",f585,"4 krt. ♠ en geen 4 krt. ♥: 1♠."],["2♠",f586,"4 krt. ♠ en 18-19 pt.: sprong naar 2♠."],["2♣",f631,"5 krt. ♦ en 4 krt. ♣: je tweede kleur."],["2♥",f632,"3 krt. ♥ met een singleton of renonce en 12-14 pt.: ook dan steun je."],["2♥",f633,f591],["3♥",f592,f593],["4♥",f594,f595],["2♥",f596,f597]],null],
"1♦ > 1♠":[f621,[["2♠",f600,"4 krt. steun in ♠ en 12-14 pt."],["3♠",f602,"4 krt. steun in ♠ en 15-17 pt."],["4♠",f604,"4 krt. steun in ♠ en 18-19 pt."],["1SA",f606,"Evenwichtig met 12-13 pt. en geen passend ander bod: 1SA."],["2SA",f607,"Evenwichtig met 18-19 pt.: 2SA."],["2♦",f635,"6 krt. ♦ en 11-14 pt."],["3♦",f636,"6 krt. ♦ en 15-17 pt."],["3SA",f637,"6 krt. ♦ en 18-19 pt."],["2♣",f638,"5 krt. ♦ en 4 krt. ♣: je tweede kleur."],["2♥",f639,"5 krt. ♦, 4 krt. ♥ en 16-19 pt.: reverse."],["2♠",f615,"3 krt. ♠ met een singleton of renonce en 12-14 pt.: ook dan steun je."],["2♠",f616,f555],["3♠",f617,f557],["4♠",f618,f559],["2♠",f563,f564]],null],
"1♣ > 1♦":[f644,[["1♥",f645,"4 krt. ♥, minstens 5 krt. ♣ en 16-19 pt.: forcing."],["1♠",f646,"4 krt. ♠, minstens 5 krt. ♣ en 16-19 pt.: forcing."],["1SA",f647,f648],["2♣",f649,"5 krt. ♣ met een singleton of renonce en 11-15 pt.: 2♣."],["3♣",f652,"6 krt. ♣ en 15-17 pt.: 3♣."],["3SA",f654,"6 krt. ♣ en 18-19 pt.: 3SA."],["2♣",f655,"6 krt. ♣ en 11-14 pt.: 2♣. Met 15 pt. en een 6 krt. bied je 3♣."],["2SA",f656,"Evenwichtig met 18-19 pt.: 2SA, mancheforcing."]],null],
"1♦ > 2♣":[f659,[["2♦",f660,"6 krt. ♦ en 11-14 pt.: 2♦."],["2♥",f661,"4 krt. ♥, langere ♦ en 16-19 pt.: reverse, rondeforcing."],["2♠",f662,"4 krt. ♠, langere ♦ en 16-19 pt.: reverse, rondeforcing."],["2SA",f663,"Evenwichtig met 12-13 pt.: 2SA. Partner mag passen."],["3♦",f664,"6 krt. ♦ en 15-17 pt.: 3♦, mancheforcing."],["3SA",f665,"6 krt. ♦ en 18-19 pt.: 3SA."],["2♠",f666,"6 krt. ♦, een sterke 3 krt. ♠ en minstens 15 pt.: 2♠, rondeforcing. Heeft partner dekking in ♥, dan kan het nog 3SA worden."],["3♣",f667,"4 krt. ♣ en 12-14 pt.: 3♣, steun met een minimum."]],null],
"2♣ > 2♦":[f484,[["2♥",f668,f669],["2♠",f670,"♠ is je langste hoge kleur."]],null],
"1♣ > 1♥ > 2♥":[f675,[["pas",f676,f677],["3♥",f678,f679],["4♥",f680,f681]],null],
"1♣ > 1♥ > 2♥ > 3♥":[f686,[["pas",f687,f688],["4♥",f680,f689]],null],
"1♣ > 1♠ > 2♠":[f691,[["pas",f676,f677],["3♠",f678,f692],["4♠",f680,f693]],null],
"1♣ > 1♠ > 2♠ > 3♠":[f698,[["pas",f687,f688],["4♠",f680,f699]],null],
"1♦ > 1♥ > 2♥":[f701,[["pas",f676,f677],["3♥",f678,f679],["4♥",f680,f681]],null],
"1♦ > 1♥ > 2♥ > 3♥":[f705,[["pas",f687,f688],["4♥",f680,f689]],null],
"1♦ > 1♠ > 2♠":[f707,[["pas",f676,f677],["3♠",f678,f692],["4♠",f680,f693]],null],
"1♦ > 1♠ > 2♠ > 3♠":[f711,[["pas",f687,f688],["4♠",f680,f699]],null],
"2SA > 3♠ > 4♣ > 4SA":[f144,[["5♣",f713,f714],["5♦",f715,f714],["5♥",f716,f714],["5♠",f717,f714]],null],
"1♥ > 1SA":[f719,[["pas",f720,"Evenwichtig met 12-13 pt.: passen. Partner heeft hooguit 10 pt."],["2♣",f722,"5 krt. ♥ en 4 krt. ♣ met 12-17 pt.: je tweede kleur."],["2♦",f723,"5 krt. ♥ en 4 krt. ♦ met 12-17 pt.: je tweede kleur."],["2♥",f725,"6 krt. ♥ en 11-14 pt.: 2♥."],["3♥",f726,"6 krt. ♥ en 15-17 pt.: 3♥."],["2SA",f656,"Evenwichtig met 18-19 pt.: 2SA."],["3♣",f727,"5 krt. ♥ en 4 krt. ♣ met 18-19 pt.: je tweede kleur met een sprong, mancheforcing."],["3♦",f728,"5 krt. ♥ en 4 krt. ♦ met 18-19 pt.: je tweede kleur met een sprong, mancheforcing."]],null],
"1♠ > 1SA":[f730,[["pas",f720,"Evenwichtig met 12-13 pt.: passen. Partner heeft hooguit 10 pt."],["2♣",f732,"5 krt. ♠ en 4 krt. ♣ met 12-17 pt.: je tweede kleur."],["2♦",f733,"5 krt. ♠ en 4 krt. ♦ met 12-17 pt.: je tweede kleur."],["2♥",f734,"5 krt. ♠ en 4 krt. ♥ met 12-17 pt.: je tweede kleur."],["2♠",f736,"6 krt. ♠ en 11-14 pt.: 2♠."],["3♠",f737,"6 krt. ♠ en 15-17 pt.: 3♠."],["2SA",f656,"Evenwichtig met 18-19 pt.: 2SA."],["3♣",f738,"5 krt. ♠ en 4 krt. ♣ met 18-19 pt.: je tweede kleur met een sprong, mancheforcing."],["3♦",f739,"5 krt. ♠ en 4 krt. ♦ met 18-19 pt.: je tweede kleur met een sprong, mancheforcing."],["3♥",f740,"5 krt. ♠ en 4 krt. ♥ met 18-19 pt.: je tweede kleur met een sprong, mancheforcing."]],null],
"1♣ > 1♥ > 1♠":[f745,[["1SA",f746,f747],["2♠",f748,f749],["3♠",f750,f751],["4♠",f752,f753],["2♥",f754,"5 krt. ♥ en 6-10 pt.: 2♥, om te spelen."],["2♣",f755,"5+ krt. ♥ en 11-12 pt.: inviterend, dus via 2♣."],["2♦",f756,"5+ krt. ♥ en 13+ pt.: mancheforcing, dus 2♦."]],null],
"1♦ > 1♥ > 1♠":[f760,[["1SA",f746,f747],["2♠",f748,f749],["3♠",f750,f751],["4♠",f752,f753],["2♥",f754,"5 krt. ♥ en 6-10 pt.: 2♥, om te spelen."],["2♣",f755,"5+ krt. ♥ en 11-12 pt.: inviterend, dus via 2♣."],["2♦",f756,"5+ krt. ♥ en 13+ pt.: mancheforcing, dus 2♦."]],null],
"1♣ > 2♥":[f762,[["pas",f764,f765],["3♥",f766,f767],["4♥",f768,f769]],null],
"1♣ > 2♥ > 3♥":[f770,[["pas",f771,"6-8 pt. is een minimum: passen."],["4♥",f772,"9-10 pt.: je neemt de uitnodiging aan."]],null],
"1♣ > 2♠":[f774,[["pas",f776,f777],["3♠",f778,f779],["4♠",f780,f781]],null],
"1♣ > 2♠ > 3♠":[f782,[["pas",f771,"6-8 pt. is een minimum: passen."],["4♠",f772,"9-10 pt.: je neemt de uitnodiging aan."]],null],
"1♦ > 2♥":[f784,[["pas",f764,f765],["3♥",f766,f767],["4♥",f768,f769]],null],
"1♦ > 2♥ > 3♥":[f785,[["pas",f771,"6-8 pt. is een minimum: passen."],["4♥",f772,"9-10 pt.: je neemt de uitnodiging aan."]],null],
"1♦ > 2♠":[f787,[["pas",f776,f777],["3♠",f778,f779],["4♠",f780,f781]],null],
"1♦ > 2♠ > 3♠":[f788,[["pas",f771,"6-8 pt. is een minimum: passen."],["4♠",f772,"9-10 pt.: je neemt de uitnodiging aan."]],null],
"1♥ > 1SA > 2♣":[f789,[["pas",f790,"4 krt. ♣ en een minimum: passen."],["2♥",f791,"6-8 pt., 2 krt. ♥ en geen 4 krt. ♣: terug naar de lange kleur van partner."],["2SA",f792,"9-10 pt. en geen 4 krt. ♣: 2SA nodigt uit voor 3SA."],["3♣",f793,"9-10 pt. en 4 krt. ♣: je nodigt uit met 3♣."]],null],
"1♥ > 1SA > 2♦":[f789,[["pas",f794,"4 krt. ♦ en een minimum: passen."],["2♥",f795,"6-8 pt., 2 krt. ♥ en geen 4 krt. ♦: terug naar de lange kleur van partner."],["2SA",f796,"9-10 pt. en geen 4 krt. ♦: 2SA nodigt uit voor 3SA."],["3♦",f797,"9-10 pt. en 4 krt. ♦: je nodigt uit met 3♦."]],null],
"1♠ > 1SA > 2♣":[f798,[["pas",f790,"4 krt. ♣ en een minimum: passen."],["2♠",f799,"6-8 pt., 2 krt. ♠ en geen 4 krt. ♣: terug naar de lange kleur van partner."],["2SA",f792,"9-10 pt. en geen 4 krt. ♣: 2SA nodigt uit voor 3SA."],["3♣",f793,"9-10 pt. en 4 krt. ♣: je nodigt uit met 3♣."]],null],
"1♠ > 1SA > 2♦":[f798,[["pas",f794,"4 krt. ♦ en een minimum: passen."],["2♠",f800,"6-8 pt., 2 krt. ♠ en geen 4 krt. ♦: terug naar de lange kleur van partner."],["2SA",f796,"9-10 pt. en geen 4 krt. ♦: 2SA nodigt uit voor 3SA."],["3♦",f797,"9-10 pt. en 4 krt. ♦: je nodigt uit met 3♦."]],null],
"1♠ > 1SA > 2♥":[f798,[["pas",f801,"4 krt. ♥ en een minimum: passen."],["2♠",f802,"6-8 pt., 2 krt. ♠ en geen 4 krt. ♥: terug naar de lange kleur van partner."],["2SA",f803,"9-10 pt. en geen 4 krt. ♥: 2SA nodigt uit voor 3SA."],["3♥",f804,"9-10 pt. en 4 krt. ♥: je nodigt uit met 3♥."]],null],
"1♣ > 1SA > 2SA":[f805,[["pas",f806,"6 pt. tegenover 18-19 is hooguit 25: passen."],["3SA",f807,f808]],null],
"1♦ > 1SA > 2SA":[f809,[["pas",f806,"6 pt. tegenover 18-19 is hooguit 25: passen."],["3SA",f807,f808]],null],
"1♥ > 1SA > 2SA":[f810,[["pas",f806,"6 pt. tegenover 18-19 is hooguit 25: passen."],["3SA",f807,f808]],null],
"1♠ > 1SA > 2SA":[f811,[["pas",f806,"6 pt. tegenover 18-19 is hooguit 25: passen."],["3SA",f807,f808]],null],
"1♣ > 1SA":[f813,[["pas",f720,"Evenwichtig met 12-13 pt.: passen. Partner heeft hooguit 10 pt."],["2♣",f816,"6 krt. ♣ en 11-14 pt.: 2♣."],["3♣",f817,"6 krt. ♣ en 15-17 pt.: 3♣."],["2SA",f656,"Evenwichtig met 18-19 pt.: 2SA."],["2♦",f818,"5+ krt. ♣, 4 krt. ♦ en 16-19 pt.: reverse. Partner moet nog een keer bieden."],["2♥",f819,"5+ krt. ♣, 4 krt. ♥ en 16-19 pt.: reverse. Partner moet nog een keer bieden."],["2♠",f820,"5+ krt. ♣, 4 krt. ♠ en 16-19 pt.: reverse. Partner moet nog een keer bieden."]],null],
"1♣ > 2SA":[f822,[["pas",f823,"12 pt. tegenover 11-12: passen."],["3SA",f824,"Vanaf 13 pt. bied je 3SA."]],null],
"1♣ > 1♥ > 2♣":[f825,[["pas",f826,"6-10 pt.: passen. Voor je eigen kleur heb je een 6 krt. nodig."],["2SA",f827,"11-12 pt.: 2SA nodigt uit voor 3SA."],["3SA",f828,"Vanaf 13 pt. bied je zelf 3SA."]],null],
"1♣ > 1♥ > 2♣ > 2SA":[f830,[["pas",f823,"11-12 pt. is een minimum: passen."],["3SA",f824,"13-14 pt.: je neemt de uitnodiging aan."]],null],
"1♣ > 1♠ > 2♣":[f831,[["pas",f832,"6-10 pt.: passen. Voor je eigen kleur heb je een 6 krt. nodig."],["2SA",f827,"11-12 pt.: 2SA nodigt uit voor 3SA."],["3SA",f828,"Vanaf 13 pt. bied je zelf 3SA."]],null],
"1♣ > 1♠ > 2♣ > 2SA":[f834,[["pas",f823,"11-12 pt. is een minimum: passen."],["3SA",f824,"13-14 pt.: je neemt de uitnodiging aan."]],null],
"1♣ > 1♥ > 1♠ > 1SA":[f837,[["pas",f839,f840],["2SA",f842,"16-17 pt.: 2SA nodigt uit voor 3SA."],["2♣",f843,"6 krt. ♣ en 11-14 pt.: 2♣."],["3♣",f844,"6 krt. ♣ en 15-17 pt.: 3♣ nodigt uit."]],null],
"1♣ > 1♥ > 1♠ > 1SA > 2SA":[f845,[["pas",f771,"6-8 pt.: passen."],["3SA",f772,"9-10 pt.: je neemt de uitnodiging aan."]],null],
"1♦ > 1SA":[f847,[["pas",f720,"Evenwichtig met 12-13 pt.: passen. Partner heeft hooguit 10 pt."],["2♦",f850,"6 krt. ♦ en 11-14 pt.: 2♦."],["3♦",f851,"6 krt. ♦ en 15-17 pt.: 3♦."],["2SA",f656,"Evenwichtig met 18-19 pt.: 2SA."],["2♥",f852,"5+ krt. ♦, 4 krt. ♥ en 16-19 pt.: reverse. Partner moet nog een keer bieden."],["2♠",f853,"5+ krt. ♦, 4 krt. ♠ en 16-19 pt.: reverse. Partner moet nog een keer bieden."]],null],
"1♦ > 2SA":[f855,[["pas",f823,"12 pt. tegenover 11-12: passen."],["3SA",f824,"Vanaf 13 pt. bied je 3SA."]],null],
"1♦ > 1♥ > 2♦":[f856,[["pas",f826,"6-10 pt.: passen. Voor je eigen kleur heb je een 6 krt. nodig."],["2SA",f827,"11-12 pt.: 2SA nodigt uit voor 3SA."],["3SA",f828,"Vanaf 13 pt. bied je zelf 3SA."]],null],
"1♦ > 1♥ > 2♦ > 2SA":[f858,[["pas",f823,"11-12 pt. is een minimum: passen."],["3SA",f824,"13-14 pt.: je neemt de uitnodiging aan."]],null],
"1♦ > 1♠ > 2♦":[f859,[["pas",f832,"6-10 pt.: passen. Voor je eigen kleur heb je een 6 krt. nodig."],["2SA",f827,"11-12 pt.: 2SA nodigt uit voor 3SA."],["3SA",f828,"Vanaf 13 pt. bied je zelf 3SA."]],null],
"1♦ > 1♠ > 2♦ > 2SA":[f861,[["pas",f823,"11-12 pt. is een minimum: passen."],["3SA",f824,"13-14 pt.: je neemt de uitnodiging aan."]],null],
"1♦ > 1♥ > 1♠ > 1SA":[f864,[["pas",f866,f840],["2SA",f867,"16-17 pt.: 2SA nodigt uit voor 3SA."],["2♦",f868,"6 krt. ♦ en 11-14 pt.: 2♦."],["3♦",f869,"6 krt. ♦ en 15-17 pt.: 3♦ nodigt uit."]],null],
"1♦ > 1♥ > 1♠ > 1SA > 2SA":[f870,[["pas",f771,"6-8 pt.: passen."],["3SA",f772,"9-10 pt.: je neemt de uitnodiging aan."]],null],
"2SA > 5SA":[f144,[["pas",f871,"Alleen met 22 pt. ga je naar 6SA: passen."],["6SA",f872,"22 pt. is een maximum: 6SA. Samen heb je minstens 32 pt."]],null],
"1♣ > 1♥ > 3♥":[f873,[["pas",f874,f875],["4♥",f876,f877]],null],
"1♣ > 1♠ > 3♠":[f878,[["pas",f879,f880],["4♠",f881,f882]],null],
"1♦ > 1♥ > 3♥":[f883,[["pas",f874,f875],["4♥",f876,f877]],null],
"1♦ > 1♠ > 3♠":[f884,[["pas",f879,f880],["4♠",f881,f882]],null],
"1♥ > 1♠ > 3♠":[f885,[["pas",f879,f880],["4♠",f881,f882]],null],
"1♣ > 1♥ > 2SA > 5SA":[f887,[["pas",f888,"18 pt. is een minimum: passen."],["6SA",f889,"19 pt. is een maximum: 6SA."]],null],
"1♣ > 1♠ > 2SA > 5SA":[f891,[["pas",f888,"18 pt. is een minimum: passen."],["6SA",f889,"19 pt. is een maximum: 6SA."]],null],
"1♦ > 1♥ > 2SA > 5SA":[f893,[["pas",f888,"18 pt. is een minimum: passen."],["6SA",f889,"19 pt. is een maximum: 6SA."]],null],
"1♦ > 1♠ > 2SA > 5SA":[f895,[["pas",f888,"18 pt. is een minimum: passen."],["6SA",f889,"19 pt. is een maximum: 6SA."]],null],
"1♣ > 1♥ > 1SA > 2♣":[f407,[["2♦",f407,"Verplicht antwoord op 2♣."]],null],
"1♣ > 1♥ > 1SA > 2♦ > 2SA > 3SA":[f407,[["pas",f407,"Partner heeft maar 5 krt. ♥ en jij geen 3 krt. steun: 3SA is de manche."]],null],
"1♣ > 1♠ > 1SA > 2♣":[f407,[["2♦",f407,"Verplicht antwoord op 2♣."]],null],
"1♣ > 1♠ > 1SA > 2♦ > 2SA > 3SA":[f407,[["pas",f407,"Partner heeft maar 5 krt. ♠ en jij geen 3 krt. steun: 3SA is de manche."]],null],
"1♦ > 1♥ > 1SA > 2♣":[f407,[["2♦",f407,"Verplicht antwoord op 2♣."]],null],
"1♦ > 1♥ > 1SA > 2♦ > 2SA > 3SA":[f407,[["pas",f407,"Partner heeft maar 5 krt. ♥ en jij geen 3 krt. steun: 3SA is de manche."]],null],
"1♦ > 1♠ > 1SA > 2♣":[f407,[["2♦",f407,"Verplicht antwoord op 2♣."]],null],
"1♦ > 1♠ > 1SA > 2♦ > 2SA > 3SA":[f407,[["pas",f407,"Partner heeft maar 5 krt. ♠ en jij geen 3 krt. steun: 3SA is de manche."]],null],
"1♣ > 1♥ > 1♠ > 2♣":[f407,[["2♦",f407,"Verplicht antwoord op 2♣."]],null],
"1♣ > 1♥ > 1♠ > 2♦":[f407,[["2♥",f435,"3 krt. ♥: de 5-3 fit is gevonden."],["2SA",f436,"Geen 3 krt. ♥."]],null],
"1♣ > 1♥ > 1♠ > 2♦ > 2SA":[f428,[["3♥",f429,"6+ krt. ♥: nog steeds een mogelijke fit."],["3SA",f430,"Maar 5 krt. ♥ en geen tweede vijfkaart: 3SA."],["3♣",f420,"5-5 in ♥ en ♣."],["3♦",f421,"5-5 in ♥ en ♦."]],null],
"1♣ > 1♥ > 1♠ > 2♣ > 2♦":[f417,[["2♥",f418,"6+ krt. ♥ en 11-12 pt."],["2SA",f419,"Precies 5 krt. ♥ en 11-12 pt."],["3♣",f420,"5-5 in ♥ en ♣ met 11-12 pt.: inviterend."],["3♦",f421,"5-5 in ♥ en ♦ met 11-12 pt.: inviterend."]],null],
"1♣ > 1♥ > 1♠ > 2♦ > 2SA > 3SA":[f407,[["pas",f407,"Partner heeft maar 5 krt. ♥ en jij geen 3 krt. steun: 3SA is de manche."]],null],
"1♦ > 1♥ > 1♠ > 2♣":[f407,[["2♦",f407,"Verplicht antwoord op 2♣."]],null],
"1♦ > 1♥ > 1♠ > 2♦":[f407,[["2♥",f435,"3 krt. ♥: de 5-3 fit is gevonden."],["2SA",f436,"Geen 3 krt. ♥."]],null],
"1♦ > 1♥ > 1♠ > 2♦ > 2SA":[f428,[["3♥",f429,"6+ krt. ♥: nog steeds een mogelijke fit."],["3SA",f430,"Maar 5 krt. ♥ en geen tweede vijfkaart: 3SA."],["3♣",f420,"5-5 in ♥ en ♣."],["3♦",f421,"5-5 in ♥ en ♦."]],null],
"1♦ > 1♥ > 1♠ > 2♣ > 2♦":[f417,[["2♥",f418,"6+ krt. ♥ en 11-12 pt."],["2SA",f419,"Precies 5 krt. ♥ en 11-12 pt."],["3♣",f420,"5-5 in ♥ en ♣ met 11-12 pt.: inviterend."],["3♦",f421,"5-5 in ♥ en ♦ met 11-12 pt.: inviterend."]],null],
"1♦ > 1♥ > 1♠ > 2♦ > 2SA > 3SA":[f407,[["pas",f407,"Partner heeft maar 5 krt. ♥ en jij geen 3 krt. steun: 3SA is de manche."]],null],
"1♥ > 2♥ > 2♠ > 3♥":[f407,[["pas",f407,"Partner neemt je uitnodiging niet aan: passen."]],null],
"1♥ > 2♥ > 2SA > 3♥":[f407,[["pas",f407,"Partner neemt je uitnodiging niet aan: passen."]],null],
"1♥ > 2♥ > 3♣ > 3♥":[f407,[["pas",f407,"Partner neemt je uitnodiging niet aan: passen."]],null],
"1♥ > 2♥ > 3♦ > 3♥":[f407,[["pas",f407,"Partner neemt je uitnodiging niet aan: passen."]],null],
"1SA > 2♣ > 3♣":[f896,[["3SA",f427,"Geen 3 krt. ♥: 3SA."],["4♥",f897,"3+ krt. ♥ mee: de manche in ♥."]],null],
"1SA > 2♣ > 3♥":[f896,[["3SA",f427,"Geen 3 krt. ♥: 3SA."],["4♥",f897,"3+ krt. ♥ mee: de manche in ♥."]],null],
"1♠ > 2♠ > 2SA > 3♠":[f407,[["pas",f407,"Partner neemt je uitnodiging niet aan: passen."]],null],
"1♠ > 2♠ > 3♣ > 3♠":[f407,[["pas",f407,"Partner neemt je uitnodiging niet aan: passen."]],null],
"1♠ > 2♠ > 3♦ > 3♠":[f407,[["pas",f407,"Partner neemt je uitnodiging niet aan: passen."]],null],
"1♠ > 2♠ > 3♥ > 3♠":[f407,[["pas",f407,"Partner neemt je uitnodiging niet aan: passen."]],null],
"1SA > 2♣ > 3♦":[f896,[["3SA",f454,"Geen 3 krt. ♠: 3SA."],["4♠",f898,"3+ krt. ♠ mee: de manche in ♠."]],null],
"1SA > 2♣ > 3♠":[f896,[["3SA",f454,"Geen 3 krt. ♠: 3SA."],["4♠",f898,"3+ krt. ♠ mee: de manche in ♠."]],null],
"1SA > 2♣ > 2♥ > 2♠ > 2SA":[f407,[["pas",f407,"Partner heeft een minimum en geen fit in ♠: 2SA is hoog genoeg."]],null],
"1SA > 2♠ > 3♣":[f407,[["pas",f407,"Zwak met ♣: je bent waar je wilt zijn."]],null],
"1SA > 2SA > 3♦":[f407,[["pas",f407,"Zwak met ♦: je bent waar je wilt zijn."]],null],
"1SA > 3♣ > 3SA":[f407,[["pas",f407,"Partner heeft geen 4 of 5 krt. hoog: 3SA is de manche."]],null],
"1SA > 3♣ > 3♦ > 3♥":[f407,[["4♠",f598,"Partner toont met 3♥ juist 4 krt. ♠, en die heb jij ook: 4♠."],["3SA",f899,"Partner toont met 3♥ juist 4 krt. ♠, en die heb jij niet: 3SA."]],null],
"1SA > 3♣ > 3♦ > 3♥ > 4♠":[f407,[["pas",f407,"De fit is gevonden en de manche bereikt: passen."]],null],
"1SA > 3♣ > 3♦ > 3♥ > 3SA":[f407,[["pas",f407,"Geen fit in een hoge kleur, dus 3SA is de manche."]],null],
"1SA > 3♣ > 3♦ > 3♠":[f407,[["4♥",f571,"Partner toont met 3♠ juist 4 krt. ♥, en die heb jij ook: 4♥."],["3SA",f900,"Partner toont met 3♠ juist 4 krt. ♥, en die heb jij niet: 3SA."]],null],
"1SA > 3♣ > 3♦ > 3♠ > 4♥":[f407,[["pas",f407,"De fit is gevonden en de manche bereikt: passen."]],null],
"1SA > 3♣ > 3♦ > 3♠ > 3SA":[f407,[["pas",f407,"Geen fit in een hoge kleur, dus 3SA is de manche."]],null],
"1SA > 3♣ > 3♦ > 4♦":[f407,[["4♥",f571,"Partner heeft allebei de hoge kleuren en jij 4 krt. ♥: 4♥."],["4♠",f598,"Partner heeft allebei de hoge kleuren en jij 4 krt. ♠: 4♠."]],null],
"1SA > 3♣ > 3♦ > 4♦ > 4♥":[f407,[["pas",f407,"De fit is gevonden en de manche bereikt: passen."]],null],
"1SA > 3♣ > 3♦ > 4♦ > 4♠":[f407,[["pas",f407,"De fit is gevonden en de manche bereikt: passen."]],null],
"2SA > 3♣ > 3SA":[f407,[["pas",f407,"Partner heeft geen 4 of 5 krt. hoog: 3SA is de manche."]],null],
"2SA > 3♣ > 3♦ > 3♥":[f407,[["4♠",f598,"Partner toont met 3♥ juist 4 krt. ♠, en die heb jij ook: 4♠."],["3SA",f899,"Partner toont met 3♥ juist 4 krt. ♠, en die heb jij niet: 3SA."]],null],
"2SA > 3♣ > 3♦ > 3♥ > 4♠":[f407,[["pas",f407,"De fit is gevonden en de manche bereikt: passen."]],null],
"2SA > 3♣ > 3♦ > 3♥ > 3SA":[f407,[["pas",f407,"Geen fit in een hoge kleur, dus 3SA is de manche."]],null],
"2SA > 3♣ > 3♦ > 3♠":[f407,[["4♥",f571,"Partner toont met 3♠ juist 4 krt. ♥, en die heb jij ook: 4♥."],["3SA",f900,"Partner toont met 3♠ juist 4 krt. ♥, en die heb jij niet: 3SA."]],null],
"2SA > 3♣ > 3♦ > 3♠ > 4♥":[f407,[["pas",f407,"De fit is gevonden en de manche bereikt: passen."]],null],
"2SA > 3♣ > 3♦ > 3♠ > 3SA":[f407,[["pas",f407,"Geen fit in een hoge kleur, dus 3SA is de manche."]],null],
"2SA > 3♣ > 3♦ > 4♦":[f407,[["4♥",f571,"Partner heeft allebei de hoge kleuren en jij 4 krt. ♥: 4♥."],["4♠",f598,"Partner heeft allebei de hoge kleuren en jij 4 krt. ♠: 4♠."]],null],
"2SA > 3♣ > 3♦ > 4♦ > 4♥":[f407,[["pas",f407,"De fit is gevonden en de manche bereikt: passen."]],null],
"2SA > 3♣ > 3♦ > 4♦ > 4♠":[f407,[["pas",f407,"De fit is gevonden en de manche bereikt: passen."]],null],
"2SA > 3♥":[f144,[["4♠",f901,"4 krt. ♠ en 22 pt.: sprong."],["3♠",f902,"Gewoon de transfer aannemen."]],null],
"2SA > 3♠":[f407,[["4♣",f407,"Verplicht: met zijn volgende bod vertelt partner welke hand hij heeft."]],null],
"2♣ > 2♥":[f407,[["pas",f484,"Partner heeft voorkeur voor ♥ en jij bent zwak: passen."]],null],
"2♣ > 2♠":[f407,[["pas",f484,"Partner heeft voorkeur voor ♠ en jij bent zwak: passen."]],null],
"2♣ > 2♦ > 2♥":[f407,[["pas",f903,"Partner is zwak en jij hebt niet genoeg voor de manche: passen."]],null],
"2♣ > 2♦ > 2♠":[f407,[["pas",f903,"Partner is zwak en jij hebt niet genoeg voor de manche: passen."]],null],
"2♦ > 2♥ > 2♠":[f407,[["pas",f903,"Partner is zwak met 6 krt. ♠ en jij hebt niet genoeg voor de manche: passen."]],null],
"1♣ > 3SA":[f407,[["pas",f407,"Partners bod is een eindbod: passen."]],null],
"1♦ > 3SA":[f407,[["pas",f407,"Partners bod is een eindbod: passen."]],null],
"1♣ > 2♣ > 3♣":[f407,[["pas",f407,"Partners bod is een eindbod: passen."]],null],
"1♦ > 2♦ > 3♦":[f407,[["pas",f407,"Partners bod is een eindbod: passen."]],null],
"1♣ > 1♥ > 3SA":[f407,[["pas",f407,"Partners bod is een eindbod: passen."]],null],
"1♣ > 1♥ > 1SA > 2♥":[f407,[["pas",f407,"Partners bod is een eindbod: passen."]],null],
"1♣ > 1♥ > 1♠ > 2♥":[f407,[["pas",f407,"Partners bod is een eindbod: passen."]],null],
"1♣ > 1♠ > 3SA":[f407,[["pas",f407,"Partners bod is een eindbod: passen."]],null],
"1♣ > 1♠ > 1SA > 2♠":[f407,[["pas",f407,"Partners bod is een eindbod: passen."]],null],
"1♦ > 1♥ > 3SA":[f407,[["pas",f407,"Partners bod is een eindbod: passen."]],null],
"1♦ > 1♥ > 1SA > 2♥":[f407,[["pas",f407,"Partners bod is een eindbod: passen."]],null],
"1♦ > 1♥ > 1♠ > 2♥":[f407,[["pas",f407,"Partners bod is een eindbod: passen."]],null],
"1♦ > 1♠ > 3SA":[f407,[["pas",f407,"Partners bod is een eindbod: passen."]],null],
"1♦ > 1♠ > 1SA > 2♠":[f407,[["pas",f407,"Partners bod is een eindbod: passen."]],null],
"1♥ > 3SA":[f407,[["pas",f407,"Partners bod is een eindbod: passen."]],null],
"1♥ > 4♥":[f407,[["pas",f407,"Partners bod is een eindbod: passen."]],null],
"1♥ > 2♥ > 3♥":[f407,[["pas",f407,"Partners bod is een eindbod: passen."]],null],
"1♥ > 2♥ > 2SA > 4♥":[f407,[["pas",f407,"Partners bod is een eindbod: passen."]],null],
"1♥ > 2♥ > 2♠ > 4♥":[f407,[["pas",f407,"Partners bod is een eindbod: passen."]],null],
"1♥ > 2♥ > 3♣ > 4♥":[f407,[["pas",f407,"Partners bod is een eindbod: passen."]],null],
"1♥ > 2♥ > 3♦ > 4♥":[f407,[["pas",f407,"Partners bod is een eindbod: passen."]],null],
"1♠ > 3SA":[f407,[["pas",f407,"Partners bod is een eindbod: passen."]],null],
"1♠ > 4♠":[f407,[["pas",f407,"Partners bod is een eindbod: passen."]],null],
"1♠ > 2♠ > 3♠":[f407,[["pas",f407,"Partners bod is een eindbod: passen."]],null],
"1♠ > 2♠ > 2SA > 4♠":[f407,[["pas",f407,"Partners bod is een eindbod: passen."]],null],
"1♠ > 2♠ > 3♣ > 4♠":[f407,[["pas",f407,"Partners bod is een eindbod: passen."]],null],
"1♠ > 2♠ > 3♦ > 4♠":[f407,[["pas",f407,"Partners bod is een eindbod: passen."]],null],
"1♠ > 2♠ > 3♥ > 4♠":[f407,[["pas",f407,"Partners bod is een eindbod: passen."]],null],
"1♠ > 2♥ > 3SA":[f407,[["pas",f407,"Partners bod is een eindbod: passen."]],null],
"1SA > 3SA":[f407,[["pas",f407,"Partners bod is een eindbod: passen."]],null],
"1SA > 2♠ > 2SA > 3♣":[f407,[["pas",f407,"Partners bod is een eindbod: passen."]],null],
"1SA > 2♠ > 2SA > 3SA":[f407,[["pas",f407,"Partners bod is een eindbod: passen."]],null],
"1SA > 2SA > 3♣ > 3♦":[f407,[["pas",f407,"Partners bod is een eindbod: passen."]],null],
"1SA > 2SA > 3♣ > 3SA":[f407,[["pas",f407,"Partners bod is een eindbod: passen."]],null],
"1SA > 2♦ > 2♥ > 4♥":[f407,[["pas",f407,"Partners bod is een eindbod: passen."]],null],
"1SA > 2♥ > 2♠ > 4♠":[f407,[["pas",f407,"Partners bod is een eindbod: passen."]],null],
"2SA > 3SA":[f407,[["pas",f407,"Partners bod is een eindbod: passen."]],null],
"2SA > 3♠ > 4♣ > 4♦":[f407,[["pas",f407,"Partners bod is een eindbod: passen."]],null],
"2SA > 3♣ > 3♦ > 3SA":[f407,[["pas",f407,"Partners bod is een eindbod: passen."]],null],
"2♣ > 3♣":[f407,[["pas",f407,"Partners bod is een eindbod: passen."]],null],
"2♣ > 3♦":[f407,[["pas",f407,"Partners bod is een eindbod: passen."]],null],
"2♣ > 2♦ > 4♥":[f407,[["pas",f407,"Partners bod is een eindbod: passen."]],null],
"2♣ > 2♦ > 4♠":[f407,[["pas",f407,"Partners bod is een eindbod: passen."]],null],
"2♣ > 2♥ > 4♥":[f407,[["pas",f407,"Partners bod is een eindbod: passen."]],null],
"2♣ > 2♥ > 4♠":[f407,[["pas",f407,"Partners bod is een eindbod: passen."]],null],
"2♣ > 2♠ > 4♥":[f407,[["pas",f407,"Partners bod is een eindbod: passen."]],null],
"2♣ > 2♠ > 4♠":[f407,[["pas",f407,"Partners bod is een eindbod: passen."]],null],
"2♥ > 2♠":[f407,[["pas",f407,"Partners bod is een eindbod: passen."]],null],
"2♥ > 3♣":[f407,[["pas",f407,"Partners bod is een eindbod: passen."]],null],
"2♥ > 3♦":[f407,[["pas",f407,"Partners bod is een eindbod: passen."]],null],
"2♥ > 4♥":[f407,[["pas",f407,"Partners bod is een eindbod: passen."]],null],
"2♠ > 3♣":[f407,[["pas",f407,"Partners bod is een eindbod: passen."]],null],
"2♠ > 3♦":[f407,[["pas",f407,"Partners bod is een eindbod: passen."]],null],
"2♠ > 3♥":[f407,[["pas",f407,"Partners bod is een eindbod: passen."]],null],
"2♠ > 4♠":[f407,[["pas",f407,"Partners bod is een eindbod: passen."]],null],
"1♣ > 1♦ > 3SA":[f407,[["pas",f407,"Partners bod is een eindbod: passen."]],null],
"1♦ > 2♣ > 3SA":[f407,[["pas",f407,"Partners bod is een eindbod: passen."]],null],
"1SA > 2♣ > 2♦ > 2SA > 3SA":[f407,[["pas",f407,"Partners bod is een eindbod: passen."]],null],
"1SA > 2♣ > 2♥ > 2SA > 3SA":[f407,[["pas",f407,"Partners bod is een eindbod: passen."]],null],
"1SA > 2♣ > 2♠ > 2SA > 3SA":[f407,[["pas",f407,"Partners bod is een eindbod: passen."]],null],
"1SA > 2♣ > 2♥ > 2♠ > 3SA":[f407,[["pas",f407,"Partners bod is een eindbod: passen."]],null],
"1SA > 2♣ > 2♥ > 2♠ > 4♠":[f407,[["pas",f407,"Partners bod is een eindbod: passen."]],null],
"1SA > 6SA":[f407,[["pas",f407,"Partners bod is een eindbod: passen."]],null],
"1SA > 4SA > 6SA":[f407,[["pas",f407,"Partners bod is een eindbod: passen."]],null],
"1♥ > 1♠ > 4♠":[f407,[["pas",f407,"Partners bod is een eindbod: passen."]],null],
"1♣ > 1♥ > 2♥ > 4♥":[f407,[["pas",f407,"Partners bod is een eindbod: passen."]],null],
"1♣ > 1♥ > 2♥ > 3♥ > 4♥":[f407,[["pas",f407,"Partners bod is een eindbod: passen."]],null],
"1♣ > 1♠ > 2♠ > 4♠":[f407,[["pas",f407,"Partners bod is een eindbod: passen."]],null],
"1♣ > 1♠ > 2♠ > 3♠ > 4♠":[f407,[["pas",f407,"Partners bod is een eindbod: passen."]],null],
"1♦ > 1♥ > 2♥ > 4♥":[f407,[["pas",f407,"Partners bod is een eindbod: passen."]],null],
"1♦ > 1♥ > 2♥ > 3♥ > 4♥":[f407,[["pas",f407,"Partners bod is een eindbod: passen."]],null],
"1♦ > 1♠ > 2♠ > 4♠":[f407,[["pas",f407,"Partners bod is een eindbod: passen."]],null],
"1♦ > 1♠ > 2♠ > 3♠ > 4♠":[f407,[["pas",f407,"Partners bod is een eindbod: passen."]],null],
"1♥ > 2♥ > 4♥":[f407,[["pas",f407,"Partners bod is een eindbod: passen."]],null],
"1♠ > 2♠ > 4♠":[f407,[["pas",f407,"Partners bod is een eindbod: passen."]],null],
"2♦ > 2♠ > 4♥":[f407,[["pas",f407,"Partners bod is een eindbod: passen."]],null],
"1♣ > 2SA > 3SA":[f407,[["pas",f407,"Partners bod is een eindbod: passen."]],null],
"1♣ > 1SA > 2SA > 3SA":[f407,[["pas",f407,"Partners bod is een eindbod: passen."]],null],
"1♦ > 2SA > 3SA":[f407,[["pas",f407,"Partners bod is een eindbod: passen."]],null],
"1♦ > 1SA > 2SA > 3SA":[f407,[["pas",f407,"Partners bod is een eindbod: passen."]],null],
"1♥ > 1SA > 2SA > 3SA":[f407,[["pas",f407,"Partners bod is een eindbod: passen."]],null],
"1♠ > 1SA > 2SA > 3SA":[f407,[["pas",f407,"Partners bod is een eindbod: passen."]],null],
"1♣ > 1♥ > 2♣ > 2♥":[f407,[["pas",f407,"Partners bod is een eindbod: passen."]],null],
"1♣ > 1♥ > 2♣ > 3SA":[f407,[["pas",f407,"Partners bod is een eindbod: passen."]],null],
"1♣ > 1♥ > 2♣ > 2SA > 3SA":[f407,[["pas",f407,"Partners bod is een eindbod: passen."]],null],
"1♣ > 2♥ > 4♥":[f407,[["pas",f407,"Partners bod is een eindbod: passen."]],null],
"1♣ > 2♥ > 3♥ > 4♥":[f407,[["pas",f407,"Partners bod is een eindbod: passen."]],null],
"1♣ > 1♠ > 2♣ > 2♠":[f407,[["pas",f407,"Partners bod is een eindbod: passen."]],null],
"1♣ > 1♠ > 2♣ > 3SA":[f407,[["pas",f407,"Partners bod is een eindbod: passen."]],null],
"1♣ > 1♠ > 2♣ > 2SA > 3SA":[f407,[["pas",f407,"Partners bod is een eindbod: passen."]],null],
"1♣ > 2♠ > 4♠":[f407,[["pas",f407,"Partners bod is een eindbod: passen."]],null],
"1♣ > 2♠ > 3♠ > 4♠":[f407,[["pas",f407,"Partners bod is een eindbod: passen."]],null],
"1♣ > 1♥ > 1♠ > 4♠":[f407,[["pas",f407,"Partners bod is een eindbod: passen."]],null],
"1♣ > 1♥ > 1♠ > 1SA > 2SA > 3SA":[f407,[["pas",f407,"Partners bod is een eindbod: passen."]],null],
"1♦ > 1♥ > 2♦ > 2♥":[f407,[["pas",f407,"Partners bod is een eindbod: passen."]],null],
"1♦ > 1♥ > 2♦ > 3SA":[f407,[["pas",f407,"Partners bod is een eindbod: passen."]],null],
"1♦ > 1♥ > 2♦ > 2SA > 3SA":[f407,[["pas",f407,"Partners bod is een eindbod: passen."]],null],
"1♦ > 2♥ > 4♥":[f407,[["pas",f407,"Partners bod is een eindbod: passen."]],null],
"1♦ > 2♥ > 3♥ > 4♥":[f407,[["pas",f407,"Partners bod is een eindbod: passen."]],null],
"1♦ > 1♠ > 2♦ > 2♠":[f407,[["pas",f407,"Partners bod is een eindbod: passen."]],null],
"1♦ > 1♠ > 2♦ > 3SA":[f407,[["pas",f407,"Partners bod is een eindbod: passen."]],null],
"1♦ > 1♠ > 2♦ > 2SA > 3SA":[f407,[["pas",f407,"Partners bod is een eindbod: passen."]],null],
"1♦ > 2♠ > 4♠":[f407,[["pas",f407,"Partners bod is een eindbod: passen."]],null],
"1♦ > 2♠ > 3♠ > 4♠":[f407,[["pas",f407,"Partners bod is een eindbod: passen."]],null],
"1♦ > 1♥ > 1♠ > 4♠":[f407,[["pas",f407,"Partners bod is een eindbod: passen."]],null],
"1♦ > 1♥ > 1♠ > 1SA > 2SA > 3SA":[f407,[["pas",f407,"Partners bod is een eindbod: passen."]],null],
"1♣ > 1♥ > 3♥ > 4♥":[f407,[["pas",f407,"Partners bod is een eindbod: passen."]],null],
"1♣ > 1♥ > 2SA > 5SA > 6SA":[f407,[["pas",f407,"Partners bod is een eindbod: passen."]],null],
"1♣ > 1♠ > 3♠ > 4♠":[f407,[["pas",f407,"Partners bod is een eindbod: passen."]],null],
"1♣ > 1♠ > 2SA > 5SA > 6SA":[f407,[["pas",f407,"Partners bod is een eindbod: passen."]],null],
"1♦ > 1♥ > 3♥ > 4♥":[f407,[["pas",f407,"Partners bod is een eindbod: passen."]],null],
"1♦ > 1♥ > 2SA > 5SA > 6SA":[f407,[["pas",f407,"Partners bod is een eindbod: passen."]],null],
"1♦ > 1♠ > 3♠ > 4♠":[f407,[["pas",f407,"Partners bod is een eindbod: passen."]],null],
"1♦ > 1♠ > 2SA > 5SA > 6SA":[f407,[["pas",f407,"Partners bod is een eindbod: passen."]],null],
"1♥ > 1♠ > 3♠ > 4♠":[f407,[["pas",f407,"Partners bod is een eindbod: passen."]],null],
"1SA > 2♣ > 2♥ > 4♥":[f407,[["pas",f407,"Partners bod is een eindbod: passen."]],null],
"1SA > 2♣ > 2♠ > 4♠":[f407,[["pas",f407,"Partners bod is een eindbod: passen."]],null],
"1SA > 2♣ > 3♣ > 3♥":[f407,[["pas",f407,"Partners bod is een eindbod: passen."]],null],
"1SA > 2♣ > 3♣ > 3SA":[f407,[["pas",f407,"Partners bod is een eindbod: passen."]],null],
"1SA > 2♣ > 3♣ > 4♥":[f407,[["pas",f407,"Partners bod is een eindbod: passen."]],null],
"1SA > 2♣ > 3♦ > 3♠":[f407,[["pas",f407,"Partners bod is een eindbod: passen."]],null],
"1SA > 2♣ > 3♦ > 3SA":[f407,[["pas",f407,"Partners bod is een eindbod: passen."]],null],
"1SA > 2♣ > 3♦ > 4♠":[f407,[["pas",f407,"Partners bod is een eindbod: passen."]],null],
"1SA > 2♣ > 3♥ > 3SA":[f407,[["pas",f407,"Partners bod is een eindbod: passen."]],null],
"1SA > 2♣ > 3♥ > 4♥":[f407,[["pas",f407,"Partners bod is een eindbod: passen."]],null],
"1SA > 2♣ > 3♠ > 3SA":[f407,[["pas",f407,"Partners bod is een eindbod: passen."]],null],
"1SA > 2♣ > 3♠ > 4♠":[f407,[["pas",f407,"Partners bod is een eindbod: passen."]],null],
"2SA > 3♠ > 4♣ > 4♥ > 5♣":[f407,[["pas",f407,"Partners bod is een eindbod: passen."]],null],
"2SA > 3♠ > 4♣ > 4♥ > 6♣":[f407,[["pas",f407,"Partners bod is een eindbod: passen."]],null],
"(1♣)":[f273,[["dbl",f904,"11-15 pt. en minstens 3 kaarten in elke andere kleur: informatiedoublet."],["dbl",f905,"16+ pt. met een eigen kleur: te sterk voor een volgbod, dus eerst doublet."],["1SA",f906,"Raptor: een 4 krt. in een ongeboden hoge kleur met een langere lage kleur."],["2♣",f907,"4+/4+ in ♥ en ♠ met 6-10 pt.: hun kleur bieden."],["2SA",f908,"5/5 in ♥ en ♠ met 8-11 pt."],["1♦",f909,"5+ krt. ♦ en 11-15 pt.: een gewoon volgbod op 1-niveau."],["1♥",f910,"5+ krt. ♥ en 11-15 pt.: een gewoon volgbod op 1-niveau."],["1♠",f911,"5+ krt. ♠ en 11-15 pt.: een gewoon volgbod op 1-niveau."],["dbl",f912,"16+ pt. en evenwichtig: eerst doublet, daarna SA. 1SA is hier Raptor."]],null],
"(1♦)":[f273,[["dbl",f913,"11-15 pt. en minstens 3 kaarten in elke andere kleur: informatiedoublet."],["dbl",f914,"16+ pt. met een eigen kleur: te sterk voor een volgbod, dus eerst doublet."],["1SA",f915,"Raptor: een 4 krt. in een ongeboden hoge kleur met een langere lage kleur."],["2♦",f907,"4+/4+ in ♥ en ♠ met 6-10 pt.: hun kleur bieden."],["2SA",f908,"5/5 in ♥ en ♠ met 8-11 pt."],["2♣",f916,"5+ krt. ♣ en 8-15 pt.: een volgbod op 2-niveau."],["1♥",f917,"5+ krt. ♥ en 11-15 pt.: een gewoon volgbod op 1-niveau."],["1♠",f918,"5+ krt. ♠ en 11-15 pt.: een gewoon volgbod op 1-niveau."],["dbl",f912,"16+ pt. en evenwichtig: eerst doublet, daarna SA. 1SA is hier Raptor."]],null],
"(1♥)":[f273,[["dbl",f919,"11-15 pt. en minstens 3 kaarten in elke andere kleur: informatiedoublet."],["dbl",f920,"16+ pt. met een eigen kleur: te sterk voor een volgbod, dus eerst doublet."],["1SA",f921,"Raptor: een 4 krt. in een ongeboden hoge kleur met een langere lage kleur."],["2♥",f922,"5+ krt. ♠ en 5+ krt. in een lage kleur met 6-10 pt.: hun kleur bieden."],["2SA",f923,"5/5 in ♣ en ♦ met 8-11 pt."],["2♣",f924,"5+ krt. ♣ en 8-15 pt.: een volgbod op 2-niveau."],["2♦",f925,"5+ krt. ♦ en 8-15 pt.: een volgbod op 2-niveau."],["1♠",f926,"5+ krt. ♠ en 11-15 pt.: een gewoon volgbod op 1-niveau."],["dbl",f912,"16+ pt. en evenwichtig: eerst doublet, daarna SA. 1SA is hier Raptor."]],null],
"(1♠)":[f273,[["dbl",f927,"11-15 pt. en minstens 3 kaarten in elke andere kleur: informatiedoublet."],["dbl",f928,"16+ pt. met een eigen kleur: te sterk voor een volgbod, dus eerst doublet."],["1SA",f929,"Raptor: een 4 krt. in een ongeboden hoge kleur met een langere lage kleur."],["2♠",f930,"5+ krt. ♥ en 5+ krt. in een lage kleur met 8-11 pt.: hun kleur bieden."],["2SA",f923,"5/5 in ♣ en ♦ met 8-11 pt."],["2♣",f931,"5+ krt. ♣ en 8-15 pt.: een volgbod op 2-niveau."],["2♦",f932,"5+ krt. ♦ en 8-15 pt.: een volgbod op 2-niveau."],["2♥",f933,"5+ krt. ♥ en 8-15 pt.: een volgbod op 2-niveau."],["dbl",f912,"16+ pt. en evenwichtig: eerst doublet, daarna SA. 1SA is hier Raptor."]],null],
"(1SA sterk)":[f273,[["2♣",f934,"4+/4+ in ♥ en ♠."],["2♦",f935,"6+ krt. in één hoge kleur."],["2♥",f936,"Muiderberg: precies 5 krt. ♥ met minstens 4 krt. ♣ of ♦."],["2♠",f937,"Muiderberg: precies 5 krt. ♠ met minstens 4 krt. ♣ of ♦."],["2SA",f938,"5/5 in ♣ en ♦."],["dbl",f939,"16-18 pt. met een SA-verdeling."],["pas",f940,"11-15 pt. met een SA-verdeling: passen."]],null],
"(2♦ zwak)":[f273,[["dbl",f941,"13-15 pt., kort in hun kleur en steun voor de rest."],["2SA",f942,"16-18 pt. en evenwichtig."],["3♣",f943,"Goede 6+ krt. ♣ en 12-15 pt."],["4♦",f945,"Wereldconventie: sterke 5-5 in ♥ en ♠."],["2♥",f948,"Goede 5 krt. ♥ en 10-15 pt."],["2♥",f949,"Goede 6 krt. ♥ en 10-11 pt. Vanaf 12 pt. spring je naar 3♥."],["3♥",f950,"Goede 6 krt. ♥ en 12-15 pt.: een sprong naar 3♥."],["2♠",f952,"Goede 5 krt. ♠ en 10-15 pt."],["2♠",f953,"Goede 6 krt. ♠ en 10-11 pt. Vanaf 12 pt. spring je naar 3♠."],["3♠",f954,"Goede 6 krt. ♠ en 12-15 pt.: een sprong naar 3♠."]],null],
"(2♥)":[f273,[["dbl",f955,"13-15 pt., kort in hun kleur en steun voor de rest."],["2SA",f942,"16-18 pt. en evenwichtig."],["3♣",f956,"Goede 6+ krt. ♣ en 12-15 pt."],["3♦",f957,"Goede 6+ krt. ♦ en 12-15 pt."],["4♣",f958,"Wereldconventie: sterke 5-5 in ♣ en ♠."],["4♦",f959,"Wereldconventie: sterke 5-5 in ♦ en ♠."],["4♥",f960,"Wereldconventie: sterke 5-5 in ♣ en ♦."],["2♠",f962,"Goede 5 krt. ♠ en 10-15 pt."],["2♠",f963,"Goede 6 krt. ♠ en 10-11 pt. Vanaf 12 pt. spring je naar 3♠."],["3♠",f964,"Goede 6 krt. ♠ en 12-15 pt.: een sprong naar 3♠."]],null],
"(2♠)":[f273,[["dbl",f965,"13-15 pt., kort in hun kleur en steun voor de rest."],["2SA",f942,"16-18 pt. en evenwichtig."],["3♣",f966,"Goede 6+ krt. ♣ en 12-15 pt."],["3♦",f967,"Goede 6+ krt. ♦ en 12-15 pt."],["3♥",f968,"Goede 6+ krt. ♥ en 12-15 pt."],["4♣",f969,"Wereldconventie: sterke 5-5 in ♣ en ♥."],["4♦",f970,"Wereldconventie: sterke 5-5 in ♦ en ♥."],["4♠",f960,"Wereldconventie: sterke 5-5 in ♣ en ♦."]],null],
"(1♣) > dbl":[f971,[["1♦",f973,"0-7 pt. en ♦ is je langste kleur: je moet bieden, maar zonder sprong."],["1♥",f974,"0-7 pt. en ♥ is je langste kleur: je moet bieden, maar zonder sprong."],["1♠",f975,"0-7 pt. en ♠ is je langste kleur: je moet bieden, maar zonder sprong."]],null],
"(1♣) > dbl > 1♦":[f87,[["pas",f407,"Partner heeft hooguit 7 pt. en jij een gewoon doublet: passen."]],null],
"(1♣) > dbl > 1♥":[f87,[["pas",f407,"Partner heeft hooguit 7 pt. en jij een gewoon doublet: passen."]],null],
"(1♣) > dbl > 1♠":[f87,[["pas",f407,"Partner heeft hooguit 7 pt. en jij een gewoon doublet: passen."]],null],
"(1♦) > dbl":[f976,[["2♣",f978,"0-7 pt. en ♣ is je langste kleur: je moet bieden, maar zonder sprong."],["1♥",f979,"0-7 pt. en ♥ is je langste kleur: je moet bieden, maar zonder sprong."],["1♠",f980,"0-7 pt. en ♠ is je langste kleur: je moet bieden, maar zonder sprong."]],null],
"(1♦) > dbl > 2♣":[f87,[["pas",f407,"Partner heeft hooguit 7 pt. en jij een gewoon doublet: passen."]],null],
"(1♦) > dbl > 1♥":[f87,[["pas",f407,"Partner heeft hooguit 7 pt. en jij een gewoon doublet: passen."]],null],
"(1♦) > dbl > 1♠":[f87,[["pas",f407,"Partner heeft hooguit 7 pt. en jij een gewoon doublet: passen."]],null],
"(1♥) > dbl":[f981,[["2♣",f983,"0-7 pt. en ♣ is je langste kleur: je moet bieden, maar zonder sprong."],["2♦",f984,"0-7 pt. en ♦ is je langste kleur: je moet bieden, maar zonder sprong."],["1♠",f985,"0-7 pt. en ♠ is je langste kleur: je moet bieden, maar zonder sprong."]],null],
"(1♥) > dbl > 2♣":[f87,[["pas",f407,"Partner heeft hooguit 7 pt. en jij een gewoon doublet: passen."]],null],
"(1♥) > dbl > 2♦":[f87,[["pas",f407,"Partner heeft hooguit 7 pt. en jij een gewoon doublet: passen."]],null],
"(1♥) > dbl > 1♠":[f87,[["pas",f407,"Partner heeft hooguit 7 pt. en jij een gewoon doublet: passen."]],null],
"(1♠) > dbl":[f986,[["2♣",f988,"0-7 pt. en ♣ is je langste kleur: je moet bieden, maar zonder sprong."],["2♦",f989,"0-7 pt. en ♦ is je langste kleur: je moet bieden, maar zonder sprong."],["2♥",f990,"0-7 pt. en ♥ is je langste kleur: je moet bieden, maar zonder sprong."]],null],
"(1♠) > dbl > 2♣":[f87,[["pas",f407,"Partner heeft hooguit 7 pt. en jij een gewoon doublet: passen."]],null],
"(1♠) > dbl > 2♦":[f87,[["pas",f407,"Partner heeft hooguit 7 pt. en jij een gewoon doublet: passen."]],null],
"(1♠) > dbl > 2♥":[f87,[["pas",f407,"Partner heeft hooguit 7 pt. en jij een gewoon doublet: passen."]],null],
"(1♣) > 1♦":[f991,[["pas",f992,"0-7 pt.: alle antwoorden op een volgbod beginnen bij 8 pt., dus passen."]],null],
"(1♣) > 1♥":[f991,[["pas",f993,"0-7 pt.: alle antwoorden op een volgbod beginnen bij 8 pt., dus passen."]],null],
"(1♣) > 1♠":[f991,[["pas",f994,"0-7 pt.: alle antwoorden op een volgbod beginnen bij 8 pt., dus passen."]],null],
"(1♦) > 1♥":[f991,[["pas",f993,"0-7 pt.: alle antwoorden op een volgbod beginnen bij 8 pt., dus passen."]],null],
"(1♦) > 1♠":[f991,[["pas",f994,"0-7 pt.: alle antwoorden op een volgbod beginnen bij 8 pt., dus passen."]],null],
"(1♥) > 1♠":[f991,[["pas",f994,"0-7 pt.: alle antwoorden op een volgbod beginnen bij 8 pt., dus passen."]],null],
"(1♣) > 1SA > 2♦":[f407,[["pas",f407,"Partner kiest je bekende kleur om te spelen: passen."]],null],
"(1♣) > 1SA > 2♥":[f407,[["pas",f142,"♥ is je hoge kleur: passen."],["2♠",f48,"♥ is niet je kleur, ♠ wel: verbeteren naar 2♠."]],null],
"(1♣) > 1SA > 2♥ > 2♠":[f407,[["pas",f407,"Partner heeft nu zijn hoge kleur laten zien: passen."]],null],
"(1♣) > 1SA":[f991,[["2♦",f995,"Partner heeft 5+ krt. ♦ en jij steun: de bekende kleur bieden is om te spelen."],["2♥",f996,"Je speelt liever in partners hoge kleur, en die ken je nog niet. 2♥: partner past met ♥ of verbetert naar 2♠."]],null],
"(1♦) > 1SA > 2♣":[f407,[["pas",f407,"Partner kiest je bekende kleur om te spelen: passen."]],null],
"(1♦) > 1SA > 2♥":[f407,[["pas",f142,"♥ is je hoge kleur: passen."],["2♠",f48,"♥ is niet je kleur, ♠ wel: verbeteren naar 2♠."]],null],
"(1♦) > 1SA > 2♥ > 2♠":[f407,[["pas",f407,"Partner heeft nu zijn hoge kleur laten zien: passen."]],null],
"(1♦) > 1SA":[f991,[["2♣",f997,"Partner heeft 5+ krt. ♣ en jij steun: de bekende kleur bieden is om te spelen."],["2♥",f998,"Je speelt liever in partners hoge kleur, en die ken je nog niet. 2♥: partner past met ♥ of verbetert naar 2♠."]],null],
"(1♥) > 1SA > 2♠":[f407,[["pas",f407,"Partner kiest je bekende kleur om te spelen: passen."]],null],
"(1♥) > 1SA > 2♣":[f407,[["pas",f999,"♣ is je lage kleur: passen."],["2♦",f1000,"♣ is niet je kleur, ♦ wel: verbeteren naar 2♦."]],null],
"(1♥) > 1SA > 2♣ > 2♦":[f407,[["pas",f407,"Partner heeft nu zijn lage kleur laten zien: passen."]],null],
"(1♥) > 1SA":[f991,[["2♠",f1001,"Partner heeft 4 krt. ♠ en jij ook: de bekende kleur bieden is om te spelen."],["2♣",f1002,"Geen steun in ♠, wel in allebei de lage kleuren. 2♣: partner past met ♣ of verbetert naar 2♦."]],null],
"(1♠) > 1SA > 2♥":[f407,[["pas",f407,"Partner kiest je bekende kleur om te spelen: passen."]],null],
"(1♠) > 1SA > 2♣":[f407,[["pas",f999,"♣ is je lage kleur: passen."],["2♦",f1000,"♣ is niet je kleur, ♦ wel: verbeteren naar 2♦."]],null],
"(1♠) > 1SA > 2♣ > 2♦":[f407,[["pas",f407,"Partner heeft nu zijn lage kleur laten zien: passen."]],null],
"(1♠) > 1SA":[f991,[["2♥",f1003,"Partner heeft 4 krt. ♥ en jij ook: de bekende kleur bieden is om te spelen."],["2♣",f1004,"Geen steun in ♥, wel in allebei de lage kleuren. 2♣: partner past met ♣ of verbetert naar 2♦."]],null],
"(1SA sterk) > 2♣":[f991,[["2♥",f1005,"0-11 pt. en meer ♥ dan ♠: je voorkeur geven."],["2♠",f1006,"0-11 pt. en meer ♠ dan ♥: je voorkeur geven."],["2♦",f1007,"Even lang in ♥ en ♠: met 2♦ vraag je partner naar zijn langste."],["3♥",f1008,"8-11 pt. met steun in ♥: uitnodigen."],["3♠",f1009,"8-11 pt. met steun in ♠: uitnodigen."]],null],
"(1SA sterk) > 2♣ > 2♦":[f407,[["2♥",f1010,"Partner vraagt naar je langste hoge kleur: ♥."],["2♠",f670,"Partner vraagt naar je langste hoge kleur: ♠."]],null],
"(1SA sterk) > 2♣ > 2♥":[f407,[["pas",f407,"Partner kiest ♥ en nodigt niet uit: passen."]],null],
"(1SA sterk) > 2♣ > 2♦ > 2♥":[f407,[["pas",f407,"De langste hoge kleur is gevonden en jij bent zwak: passen."]],null],
"(1SA sterk) > 2♣ > 2♠":[f407,[["pas",f407,"Partner kiest ♠ en nodigt niet uit: passen."]],null],
"(1SA sterk) > 2♣ > 2♦ > 2♠":[f407,[["pas",f407,"De langste hoge kleur is gevonden en jij bent zwak: passen."]],null],
"(1SA sterk) > 2♦":[f991,[["2♥",f1011,f1012],["2♠",f1013,"Steun in ♥ en 8-11 pt.: heeft partner ♥, dan is er kans op de manche. Met ♠ past hij."],["2SA",f1014,"12+ pt.: vragen naar kleur en kracht."]],null],
"(1SA sterk) > 2♦ > 2♥":[f407,[["pas",f1015,"♥ is je kleur: passen."],["2♠",f1016,"♠ is je kleur: verbeteren naar 2♠."]],null],
"(1SA sterk) > 2♦ > 2♥ > 2♠":[f407,[["pas",f407,"Partner heeft ♠ en jij vroeg niet verder: passen."]],null],
"(1SA sterk) > 2♦ > 2♠":[f407,[["pas",f1016,"♠ is je kleur: passen."]],null],
"(1SA sterk) > 2♥":[f991,[["pas",f1017,f1018],["3♥",f1019,"4+ krt. ♥ en 6-9 pt.: verhogen."],["2SA",f1020,"10+ pt.: vragen naar de lage kleur."],["3♣",f1021,"Kort in ♥ en wel steun in de lage kleuren. 3♣: partner past met ♣ of verbetert naar 3♦."]],null],
"(1SA sterk) > 2♥ > 3♣":[f407,[["pas",f1022,"♣ is je lage kleur: passen."],["3♦",f1023,"♦ is je lage kleur: verbeteren naar 3♦."]],null],
"(1SA sterk) > 2♥ > 3♣ > 3♦":[f407,[["pas",f407,"Partner heeft nu zijn lage kleur laten zien: passen."]],null],
"(1SA sterk) > 2♠":[f991,[["pas",f1024,f1025],["3♠",f1026,"4+ krt. ♠ en 6-9 pt.: verhogen."],["2SA",f1027,"10+ pt.: vragen naar de lage kleur."],["3♣",f1028,"Kort in ♠ en wel steun in de lage kleuren. 3♣: partner past met ♣ of verbetert naar 3♦."]],null],
"(1SA sterk) > 2♠ > 3♣":[f407,[["pas",f1022,"♣ is je lage kleur: passen."],["3♦",f1023,"♦ is je lage kleur: verbeteren naar 3♦."]],null],
"(1SA sterk) > 2♠ > 3♣ > 3♦":[f407,[["pas",f407,"Partner heeft nu zijn lage kleur laten zien: passen."]],null],
"(1SA sterk) > 2SA":[f1029,[["3♣",f1030,"Meer ♣ dan ♦: voorkeur voor ♣."],["3♦",f1031,"Meer ♦ dan ♣: voorkeur voor ♦."]],null],
"(1SA sterk) > 2SA > 3♣":[f407,[["pas",f407,"Partner kiest ♣: passen."]],null],
"(1SA sterk) > 2SA > 3♦":[f407,[["pas",f407,"Partner kiest ♦: passen."]],null],
"(2♦ zwak) > dbl":[f1032,[["2♥",f1034,"0-7 pt. en ♥ kan nog op 2-niveau."],["2♠",f1035,"0-7 pt. en ♠ kan nog op 2-niveau."],["2SA",f1036,"0-7 pt. met een kleur die niet meer op 2-niveau kan: via 2SA (Lebensohl)."],["3♣",f1037,"8-11 pt. met 4+ krt. ♣: direct op 3-niveau."],["3♥",f1038,"8-11 pt. met 4+ krt. ♥: direct op 3-niveau."],["3♠",f1039,"8-11 pt. met 4+ krt. ♠: direct op 3-niveau."],["3SA",f1040,"12+ pt. mét dekking in hun kleur: direct 3SA."],["2SA",f1041,"12+ pt. zónder dekking in hun kleur: eerst 2SA, daarna 3SA."]],null],
"(2♦ zwak) > dbl > 2♥":[f87,[["pas",f407,"Partner heeft hooguit 7 pt. en jij een gewoon doublet: passen."]],null],
"(2♦ zwak) > dbl > 2♠":[f87,[["pas",f407,"Partner heeft hooguit 7 pt. en jij een gewoon doublet: passen."]],null],
"(2♦ zwak) > dbl > 3SA":[f407,[["pas",f407,"Partner kiest de manche: passen."]],null],
"(2♦ zwak) > dbl > 2SA":[f407,[["3♣",f407,"Verplicht: met zijn volgende bod vertelt partner welke hand hij heeft."]],null],
"(2♦ zwak) > dbl > 2SA > 3♣":[f1032,[["pas",f1043,"0-7 pt. en ♣ is je kleur: passen."],["3SA",f1041,"12+ pt. zónder dekking in ♦: via 2SA naar 3SA."]],null],
"(2♦ zwak) > dbl > 2SA > 3♣ > 3SA":[f407,[["pas",f407,"Partner kiest de manche: passen."]],null],
"(2♦ zwak) > 2♥":[f991,[["pas",f104,"0-7 pt.: passen."],["2SA",f1044,"11-13 pt., evenwichtig en dekking in ♦: 2SA is een uitnodiging."],["3SA",f1045,"14-15 pt., evenwichtig en dekking in ♦: 3SA."]],null],
"(2♦ zwak) > 2♥ > 3SA":[f407,[["pas",f407,"Partner kiest de manche: passen."]],null],
"(2♦ zwak) > 2♠":[f991,[["pas",f104,"0-7 pt.: passen."],["2SA",f1046,"11-13 pt., evenwichtig en dekking in ♦: 2SA is een uitnodiging."],["3SA",f1047,"14-15 pt., evenwichtig en dekking in ♦: 3SA."]],null],
"(2♦ zwak) > 2♠ > 3SA":[f407,[["pas",f407,"Partner kiest de manche: passen."]],null],
"(2♥) > dbl":[f1048,[["2♠",f1050,"0-7 pt. en ♠ kan nog op 2-niveau."],["2SA",f1051,"0-7 pt. met een kleur die niet meer op 2-niveau kan: via 2SA (Lebensohl)."],["3♣",f1052,"8-11 pt. met 4+ krt. ♣: direct op 3-niveau."],["3♦",f1053,"8-11 pt. met 4+ krt. ♦: direct op 3-niveau."],["3♠",f1054,"8-11 pt. met 4+ krt. ♠: direct op 3-niveau."],["3SA",f1055,"12+ pt. mét dekking in hun kleur: direct 3SA."],["2SA",f1056,"12+ pt. zónder dekking in hun kleur: eerst 2SA, daarna 3SA."]],null],
"(2♥) > dbl > 2♠":[f87,[["pas",f407,"Partner heeft hooguit 7 pt. en jij een gewoon doublet: passen."]],null],
"(2♥) > dbl > 3SA":[f407,[["pas",f407,"Partner kiest de manche: passen."]],null],
"(2♥) > dbl > 2SA":[f407,[["3♣",f407,"Verplicht: met zijn volgende bod vertelt partner welke hand hij heeft."]],null],
"(2♥) > dbl > 2SA > 3♣":[f1048,[["pas",f1058,"0-7 pt. en ♣ is je kleur: passen."],["3♦",f1059,"0-7 pt. en ♦ is je kleur: die bied je om te spelen."],["3SA",f1056,"12+ pt. zónder dekking in ♥: via 2SA naar 3SA."]],null],
"(2♥) > dbl > 2SA > 3♣ > 3♦":[f407,[["pas",f407,"Partner is zwak en kiest zijn kleur om te spelen: passen."]],null],
"(2♥) > dbl > 2SA > 3♣ > 3SA":[f407,[["pas",f407,"Partner kiest de manche: passen."]],null],
"(2♥) > 2♠":[f991,[["pas",f104,"0-7 pt.: passen."],["2SA",f1060,"11-13 pt., evenwichtig en dekking in ♥: 2SA is een uitnodiging."],["3SA",f1061,"14-15 pt., evenwichtig en dekking in ♥: 3SA."]],null],
"(2♥) > 2♠ > 3SA":[f407,[["pas",f407,"Partner kiest de manche: passen."]],null],
"(2♠) > dbl":[f1062,[["2SA",f1064,"0-7 pt. met een kleur die niet meer op 2-niveau kan: via 2SA (Lebensohl)."],["3♣",f1065,"8-11 pt. met 4+ krt. ♣: direct op 3-niveau."],["3♦",f1066,"8-11 pt. met 4+ krt. ♦: direct op 3-niveau."],["3♥",f1067,"8-11 pt. met 4+ krt. ♥: direct op 3-niveau."],["3SA",f1068,"12+ pt. mét dekking in hun kleur: direct 3SA."],["2SA",f1069,"12+ pt. zónder dekking in hun kleur: eerst 2SA, daarna 3SA."]],null],
"(2♠) > dbl > 3SA":[f407,[["pas",f407,"Partner kiest de manche: passen."]],null],
"(2♠) > dbl > 2SA":[f407,[["3♣",f407,"Verplicht: met zijn volgende bod vertelt partner welke hand hij heeft."]],null],
"(2♠) > dbl > 2SA > 3♣":[f1062,[["pas",f1071,"0-7 pt. en ♣ is je kleur: passen."],["3♦",f1072,"0-7 pt. en ♦ is je kleur: die bied je om te spelen."],["3♥",f1073,"0-7 pt. en ♥ is je kleur: die bied je om te spelen."],["3SA",f1069,"12+ pt. zónder dekking in ♠: via 2SA naar 3SA."]],null],
"(2♠) > dbl > 2SA > 3♣ > 3♦":[f407,[["pas",f407,"Partner is zwak en kiest zijn kleur om te spelen: passen."]],null],
"(2♠) > dbl > 2SA > 3♣ > 3♥":[f407,[["pas",f407,"Partner is zwak en kiest zijn kleur om te spelen: passen."]],null],
"(2♠) > dbl > 2SA > 3♣ > 3SA":[f407,[["pas",f407,"Partner kiest de manche: passen."]],null]};
const merk={"1♣": "k33", "1♦": "53I", "1♥": "wMb", "1♠": "cKw", "1SA": "aW9", "2♣": "KJg", "2♦": "-8O", "2♥": "tnT", "2♠": "u--", "2SA": "PDo", "3♣": "Hs1", "3♦": "bUh", "3♥": "mBd", "3♠": "oEi", "3SA": "beP", "4♣": "nCW", "4♦": "nkg", "4♥": "3yh", "4♠": "e-V", "5♣": "p6P", "5♦": "oCm", "1SA > 2♣": "yyw", "1SA > 2♦": "axr", "1SA > 2♥": "Z6c", "1SA > 2♠": "l8K", "1SA > 2SA": "TD8", "1SA > 3♣": "5QF", "1SA > 3♦": "UGc", "1SA > 3♥": "UfM", "1SA > pas": "0Xj", "1SA > 3SA": "2sQ", "1SA > 4SA": "VAX", "1SA > 6SA": "mN_", "1SA > 2♣ > 3♣": "0hx", "1SA > 2♣ > 3♥": "g7O", "1SA > 2♣ > 3♦": "-4z", "1SA > 2♣ > 3♠": "Xg3", "1SA > 2♣ > 2♥": "Ojr", "1SA > 2♣ > 2♠": "tDd", "1SA > 2♣ > 2♦": "VOl", "1SA > 2♣ > 2♦ > pas": "fHd", "1SA > 2♣ > 2♦ > 2♥": "7q5", "1SA > 2♣ > 2♦ > 2♠": "If7", "1SA > 2♣ > 2♦ > 2SA": "mLX", "1SA > 2♣ > 2♦ > 3♥": "Tmq", "1SA > 2♣ > 2♦ > 3♠": "Lvt", "1SA > 2♣ > 2♥ > pas": "rZB", "1SA > 2♣ > 2♥ > 2♠": "KTt", "1SA > 2♣ > 2♥ > 2SA": "vHQ", "1SA > 2♣ > 2♥ > 3♥": "sIK", "1SA > 2♣ > 2♥ > 4♥": "Q5F", "1SA > 2♣ > 2♠ > pas": "D0H", "1SA > 2♣ > 2♠ > 2SA": "A7o", "1SA > 2♣ > 2♠ > 3♠": "Ai2", "1SA > 2♣ > 2♠ > 4♠": "Ghz", "1SA > 2♣ > 2♦ > 2SA > pas": "cPj", "1SA > 2♣ > 2♦ > 2SA > 3SA": "0U6", "1SA > 2♣ > 2♥ > 2SA > pas": "cPj", "1SA > 2♣ > 2♥ > 2SA > 3SA": "0U6", "1SA > 2♣ > 2♠ > 2SA > pas": "cPj", "1SA > 2♣ > 2♠ > 2SA > 3SA": "0U6", "1SA > 2♣ > 2♥ > 2♠ > 2SA": "hij", "1SA > 2♣ > 2♥ > 2♠ > 3SA": "L1L", "1SA > 2♣ > 2♥ > 2♠ > pas": "HAU", "1SA > 2♣ > 2♥ > 2♠ > 4♠": "04-", "1SA > 2♦ > 3♥": "R2e", "1SA > 2♦ > 2♥": "H9K", "1SA > 2♦ > 2♥ > pas": "7dH", "1SA > 2♦ > 2♥ > 2SA": "V70", "1SA > 2♦ > 2♥ > 3SA": "Kyt", "1SA > 2♦ > 2♥ > 3♥": "hD6", "1SA > 2♦ > 2♥ > 4♥": "Pvj", "1SA > 2♥ > 3♠": "0p9", "1SA > 2♥ > 2♠": "H9K", "1SA > 2♥ > 2♠ > pas": "Vd5", "1SA > 2♥ > 2♠ > 2SA": "_nn", "1SA > 2♥ > 2♠ > 3SA": "j8y", "1SA > 2♥ > 2♠ > 3♠": "G8a", "1SA > 2♥ > 2♠ > 4♠": "DbN", "1SA > 2♠ > 2SA": "3FJ", "1SA > 2♠ > 3♣": "NeX", "1SA > 2SA > 3♣": "gP8", "1SA > 2SA > 3♦": "3Ng", "1SA > 3♣ > 3♥": "iK3", "1SA > 3♣ > 3♠": "laZ", "1SA > 3♣ > 3♦": "R_Z", "1SA > 3♣ > 3SA": "VOl", "1SA > 3♣ > 3♦ > 3♥": "618", "1SA > 3♣ > 3♦ > 3♠": "yht", "1SA > 3♣ > 3♦ > 4♦": "DJR", "1SA > 3♣ > 3♦ > 3SA": "QwG", "2SA > 3♣ > 3♥": "XXx", "2SA > 3♣ > 3♠": "kyC", "2SA > 3♣ > 3♦": "JJ0", "2SA > 3♣ > 3SA": "QTp", "2SA > 3♣ > 3♦ > 3♥": "1JQ", "2SA > 3♣ > 3♦ > 3♠": "uNa", "2SA > 3♣ > 3♦ > 4♦": "Q3P", "2SA > 3♣ > 3♦ > 3SA": "aP9", "2SA > pas": "J9a", "2SA > 3♣": "GBf", "2SA > 3♦": "4rU", "2SA > 3♥": "sOA", "2SA > 3♠": "GWj", "2SA > 3SA": "V1I", "2SA > 4♣": "GCj", "2SA > 4♦": "HZK", "2SA > 4♥": "mGz", "2SA > 5SA": "JvP", "2SA > 4SA": "qWQ", "2SA > 3♠ > 4♣ > pas": "sY4", "2SA > 3♠ > 4♣ > 4♦": "rqm", "2SA > 3♠ > 4♣ > 4♥": "Sfv", "2SA > 3♠ > 4♣ > 4SA": "AxH", "2SA > 3♦ > 4♥": "kgq", "2SA > 3♦ > 3♥": "fIl", "1♣ > 1♥": "Mto", "1♣ > 1♠": "tJG", "1♣ > 2♥": "QNw", "1♣ > 2♠": "o6v", "1♣ > 1♦": "aLj", "1♣ > 2♦": "WxF", "1♣ > 1SA": "r7O", "1♣ > 3SA": "pIH", "1♣ > 2SA": "eBa", "1♣ > pas": "CTT", "1♣ > 2♣": "UTO", "1♣ > 3♣": "xKJ", "1♦ > 1♥": "gaF", "1♦ > 1♠": "EVk", "1♦ > 2♥": "QNw", "1♦ > 2♠": "o6v", "1♦ > 2♣": "Of_", "1♦ > 1SA": "KhS", "1♦ > 2SA": "_hx", "1♦ > 3SA": "pIH", "1♦ > 3♣": "txY", "1♦ > pas": "MYn", "1♦ > 2♦": "x2m", "1♦ > 3♦": "ekl", "1♣ > 2♣ > 2SA": "nsz", "1♣ > 2♣ > 2♦": "_WR", "1♣ > 2♣ > 2♥": "xRF", "1♣ > 2♣ > 2♠": "iIv", "1♣ > 2♣ > 3♦": "0jC", "1♣ > 2♣ > 3♥": "Rno", "1♣ > 2♣ > 3♠": "Cvx", "1♦ > 2♦ > 2SA": "nsz", "1♦ > 2♦ > 2♥": "LJD", "1♦ > 2♦ > 2♠": "Alq", "1♦ > 2♦ > 3♥": "Rno", "1♦ > 2♦ > 3♠": "Cvx", "1♥ > 2♣": "ksG", "1♥ > 2♦": "ksG", "1♥ > 2SA": "H2h", "1♥ > 3SA": "Jz-", "1♥ > 3♣": "p4o", "1♥ > 3♦": "AQz", "1♥ > 1♠": "KGW", "1♥ > 2♠": "KHk", "1♥ > 1SA": "h_a", "1♥ > 2♥": "-Zn", "1♥ > 4♥": "ML4", "1♥ > 3♥": "l3j", "1♠ > 2♣": "dlX", "1♠ > 2♦": "dlX", "1♠ > 2SA": "H2h", "1♠ > 3SA": "Jz-", "1♠ > 3♣": "p4o", "1♠ > 3♦": "AQz", "1♠ > 1SA": "h_a", "1♠ > 3♥": "E8m", "1♠ > 2♥": "ZQD", "1♠ > 2♠": "KbZ", "1♠ > 4♠": "kel", "1♠ > 3♠": "X8l", "1♥ > 2♥ > pas": "fQs", "1♥ > 2♥ > 3♥": "-IZ", "1♥ > 2♥ > 2SA": "pzi", "1♥ > 2♥ > 3♣": "w7Y", "1♥ > 2♥ > 3♦": "8nl", "1♥ > 2♥ > 2♠": "mXU", "1♥ > 2♥ > 4♥": "-Ae", "1♥ > 2♥ > 2SA > 3♥": "whW", "1♥ > 2♥ > 2SA > 4♥": "qrp", "1♥ > 2♥ > 3♣ > 4♥": "cj5", "1♥ > 2♥ > 3♣ > 3♥": "MYT", "1♥ > 2♥ > 3♦ > 4♥": "IVB", "1♥ > 2♥ > 3♦ > 3♥": "SU2", "1♥ > 2♥ > 2♠ > 4♥": "9AV", "1♥ > 2♥ > 2♠ > 3♥": "CdJ", "1♠ > 2♠ > pas": "8vO", "1♠ > 2♠ > 3♠": "-IZ", "1♠ > 2♠ > 2SA": "pzi", "1♠ > 2♠ > 3♣": "w7Y", "1♠ > 2♠ > 3♦": "8nl", "1♠ > 2♠ > 3♥": "PlS", "1♠ > 2♠ > 4♠": "-Ae", "1♠ > 2♠ > 2SA > 3♠": "whW", "1♠ > 2♠ > 2SA > 4♠": "qrp", "1♠ > 2♠ > 3♣ > 4♠": "cj5", "1♠ > 2♠ > 3♣ > 3♠": "MYT", "1♠ > 2♠ > 3♦ > 4♠": "IVB", "1♠ > 2♠ > 3♦ > 3♠": "SU2", "1♠ > 2♠ > 3♥ > 4♠": "dMH", "1♠ > 2♠ > 3♥ > 3♠": "cv9", "1♣ > 1♥ > 1SA > 2♥": "j-N", "1♣ > 1♥ > 1SA > 2♣": "TPz", "1♣ > 1♥ > 1SA > 2♦": "xkY", "1♣ > 1♥ > 1SA > pas": "nGu", "1♣ > 1♥ > 1SA > 2♣ > 2♦ > 2♥": "kR3", "1♣ > 1♥ > 1SA > 2♣ > 2♦ > 2SA": "pkE", "1♣ > 1♥ > 1SA > 2♣ > 2♦ > 3♣": "Uhw", "1♣ > 1♥ > 1SA > 2♣ > 2♦ > 3♦": "Rqe", "1♣ > 1♥ > 1SA > 2♦ > 2♥": "keR", "1♣ > 1♥ > 1SA > 2♦ > 2SA": "OuR", "1♣ > 1♥ > 1SA > 2♦ > 2SA > 3♥": "tof", "1♣ > 1♥ > 1SA > 2♦ > 2SA > 3SA": "xyc", "1♣ > 1♥ > 1SA > 2♦ > 2SA > 3♣": "_lS", "1♣ > 1♥ > 1SA > 2♦ > 2SA > 3♦": "tKG", "1♣ > 1♥ > 2SA > 3♣ > 3♥": "bDi", "1♣ > 1♥ > 2SA > 3♣ > 3♦": "dU-", "1♣ > 1♠ > 1SA > 2♠": "jeI", "1♣ > 1♠ > 1SA > 2♣": "539", "1♣ > 1♠ > 1SA > 2♦": "MbW", "1♣ > 1♠ > 1SA > pas": "mCX", "1♣ > 1♠ > 1SA > 2♣ > 2♦ > 2♠": "crj", "1♣ > 1♠ > 1SA > 2♣ > 2♦ > 2SA": "ZD7", "1♣ > 1♠ > 1SA > 2♣ > 2♦ > 3♣": "ZN-", "1♣ > 1♠ > 1SA > 2♣ > 2♦ > 3♦": "VEv", "1♣ > 1♠ > 1SA > 2♦ > 2♠": "0KR", "1♣ > 1♠ > 1SA > 2♦ > 2SA": "sgS", "1♣ > 1♠ > 1SA > 2♦ > 2SA > 3♠": "u9T", "1♣ > 1♠ > 1SA > 2♦ > 2SA > 3SA": "tRd", "1♣ > 1♠ > 1SA > 2♦ > 2SA > 3♣": "Ric", "1♣ > 1♠ > 1SA > 2♦ > 2SA > 3♦": "C_d", "1♣ > 1♠ > 2SA > 3♣ > 3♠": "yjc", "1♣ > 1♠ > 2SA > 3♣ > 3♥": "f1h", "1♣ > 1♠ > 2SA > 3♣ > 3♦": "OqG", "1♦ > 1♥ > 1SA > 2♥": "j-N", "1♦ > 1♥ > 1SA > 2♣": "TPz", "1♦ > 1♥ > 1SA > 2♦": "xkY", "1♦ > 1♥ > 1SA > pas": "nGu", "1♦ > 1♥ > 1SA > 2♣ > 2♦ > 2♥": "kR3", "1♦ > 1♥ > 1SA > 2♣ > 2♦ > 2SA": "pkE", "1♦ > 1♥ > 1SA > 2♣ > 2♦ > 3♣": "Uhw", "1♦ > 1♥ > 1SA > 2♣ > 2♦ > 3♦": "Rqe", "1♦ > 1♥ > 1SA > 2♦ > 2♥": "keR", "1♦ > 1♥ > 1SA > 2♦ > 2SA": "OuR", "1♦ > 1♥ > 1SA > 2♦ > 2SA > 3♥": "tof", "1♦ > 1♥ > 1SA > 2♦ > 2SA > 3SA": "xyc", "1♦ > 1♥ > 1SA > 2♦ > 2SA > 3♣": "_lS", "1♦ > 1♥ > 1SA > 2♦ > 2SA > 3♦": "tKG", "1♦ > 1♥ > 2SA > 3♣ > 3♥": "bDi", "1♦ > 1♥ > 2SA > 3♣ > 3♦": "dU-", "1♦ > 1♠ > 1SA > 2♠": "jeI", "1♦ > 1♠ > 1SA > 2♣": "539", "1♦ > 1♠ > 1SA > 2♦": "MbW", "1♦ > 1♠ > 1SA > pas": "mCX", "1♦ > 1♠ > 1SA > 2♣ > 2♦ > 2♠": "crj", "1♦ > 1♠ > 1SA > 2♣ > 2♦ > 2SA": "ZD7", "1♦ > 1♠ > 1SA > 2♣ > 2♦ > 3♣": "ZN-", "1♦ > 1♠ > 1SA > 2♣ > 2♦ > 3♦": "VEv", "1♦ > 1♠ > 1SA > 2♦ > 2♠": "0KR", "1♦ > 1♠ > 1SA > 2♦ > 2SA": "sgS", "1♦ > 1♠ > 1SA > 2♦ > 2SA > 3♠": "u9T", "1♦ > 1♠ > 1SA > 2♦ > 2SA > 3SA": "tRd", "1♦ > 1♠ > 1SA > 2♦ > 2SA > 3♣": "Ric", "1♦ > 1♠ > 1SA > 2♦ > 2SA > 3♦": "C_d", "1♦ > 1♠ > 2SA > 3♣ > 3♠": "yjc", "1♦ > 1♠ > 2SA > 3♣ > 3♥": "f1h", "1♦ > 1♠ > 2SA > 3♣ > 3♦": "OqG", "2♣ > 2SA": "766", "2♣ > 2♥": "8zu", "2♣ > 2♠": "np9", "2♣ > 2♦": "2sm", "2♣ > 3♣": "xYp", "2♣ > 3♦": "0A3", "2♣ > 2SA > 3♣": "SHz", "2♣ > 2SA > 3♦": "e8X", "2♣ > 2SA > 3♥": "Q1R", "2♣ > 2SA > 3♠": "t7S", "2♣ > 2SA > 3SA": "yl-", "2♦ > 2♥": "npw", "2♦ > 2♠": "z-S", "2♦ > 2SA": "xwp", "2♦ > 2♥ > pas": "_AV", "2♦ > 2♥ > 2♠": "vll", "2♦ > 2♠ > pas": "vll", "2♦ > 2♠ > 4♥": "aZ4", "2♦ > 2SA > 3♣": "tOR", "2♦ > 2SA > 3♦": "To5", "2♦ > 2SA > 3♥": "HUG", "2♦ > 2SA > 3♠": "cb0", "2♥ > 2SA": "iJZ", "2♥ > 3♣": "5C4", "2♥ > 3♦": "RDB", "2♥ > 2♠": "FTx", "2♥ > pas": "Gm5", "2♥ > 2SA > 3♣": "-HK", "2♥ > 2SA > 3♦": "Hpm", "2♥ > 2SA > 3♥": "7Ln", "2♥ > 2SA > 3♠": "9Fm", "2♥ > 2SA > 3SA": "5b-", "2♠ > 2SA": "2AY", "2♠ > 3♣": "X4Q", "2♠ > 3♦": "auN", "2♠ > 3♥": "cnZ", "2♠ > pas": "0Xj", "2♠ > 2SA > 3♣": "gI5", "2♠ > 2SA > 3♦": "k-S", "2♠ > 2SA > 3♠": "nIZ", "2♠ > 2SA > 3♥": "DFi", "2♠ > 2SA > 3SA": "u0k", "1SA > 3♦ > 3♥": "w6h", "1SA > 3♦ > 3♥ > 3SA": "Xg5", "1SA > 3♦ > 3♥ > 4♣": "FVi", "1SA > 3♦ > 3♥ > 4♦": "FjY", "1SA > 3♥ > 3♠": "w6h", "1SA > 3♥ > 3♠ > 3SA": "l_t", "1SA > 3♥ > 3♠ > 4♣": "9ll", "1SA > 3♥ > 3♠ > 4♦": "Zrl", "1SA > 3♥ > 3♠ > 4♥": "CUE", "1SA > 4SA > pas": "w84", "1SA > 4SA > 6SA": "zgf", "1♥ > 1♠ > 2♠": "dqZ", "1♥ > 1♠ > 2♥": "JFH", "1♥ > 1♠ > 3♥": "jUy", "1♥ > 1♠ > 2♣": "lWU", "1♥ > 1♠ > 2♦": "lWU", "1♥ > 1♠ > 1SA": "pvI", "1♥ > 1♠ > 3♠": "8AL", "1♥ > 1♠ > 4♠": "xEM", "1♥ > 1♠ > 3♣": "PEp", "1♥ > 1♠ > 3♦": "PEp", "1♣ > 1♥ > 2♥": "mis", "1♣ > 1♥ > 3♥": "4r8", "1♣ > 1♥ > 4♥": "tr2", "1♣ > 1♥ > 1SA": "PiI", "1♣ > 1♥ > 2SA": "CRb", "1♣ > 1♥ > 2♣": "SqQ", "1♣ > 1♥ > 3♣": "vDs", "1♣ > 1♥ > 3SA": "C3e", "1♣ > 1♥ > 1♠": "BQL", "1♣ > 1♥ > 2♠": "EeL", "1♣ > 1♥ > 2♦": "66J", "1♣ > 1♠ > 2♠": "BJc", "1♣ > 1♠ > 3♠": "8AL", "1♣ > 1♠ > 4♠": "xEM", "1♣ > 1♠ > 1SA": "PiI", "1♣ > 1♠ > 2SA": "CRb", "1♣ > 1♠ > 2♣": "SqQ", "1♣ > 1♠ > 3♣": "vDs", "1♣ > 1♠ > 3SA": "C3e", "1♣ > 1♠ > 2♦": "66J", "1♣ > 1♠ > 2♥": "66J", "1♦ > 1♥ > 2♥": "mis", "1♦ > 1♥ > 3♥": "4r8", "1♦ > 1♥ > 4♥": "tr2", "1♦ > 1♥ > 1SA": "PiI", "1♦ > 1♥ > 2SA": "CRb", "1♦ > 1♥ > 2♦": "oSM", "1♦ > 1♥ > 3♦": "7mK", "1♦ > 1♥ > 3SA": "lSI", "1♦ > 1♥ > 1♠": "BQL", "1♦ > 1♥ > 2♠": "EeL", "1♦ > 1♥ > 2♣": "zIJ", "1♦ > 1♠ > 2♠": "BJc", "1♦ > 1♠ > 3♠": "8AL", "1♦ > 1♠ > 4♠": "xEM", "1♦ > 1♠ > 1SA": "PiI", "1♦ > 1♠ > 2SA": "CRb", "1♦ > 1♠ > 2♦": "oSM", "1♦ > 1♠ > 3♦": "7mK", "1♦ > 1♠ > 3SA": "lSI", "1♦ > 1♠ > 2♣": "zIJ", "1♦ > 1♠ > 2♥": "66J", "1♣ > 1♦ > 1♥": "qSa", "1♣ > 1♦ > 1♠": "Zv8", "1♣ > 1♦ > 1SA": "1cK", "1♣ > 1♦ > 2♣": "wRv", "1♣ > 1♦ > 3♣": "vDs", "1♣ > 1♦ > 3SA": "C3e", "1♣ > 1♦ > 2SA": "H5q", "1♦ > 2♣ > 2♦": "oSM", "1♦ > 2♣ > 2♥": "66J", "1♦ > 2♣ > 2♠": "h0E", "1♦ > 2♣ > 2SA": "RJu", "1♦ > 2♣ > 3♦": "7mK", "1♦ > 2♣ > 3SA": "lSI", "1♦ > 2♣ > 3♣": "M8x", "2♣ > 2♦ > 2♥": "1GS", "2♣ > 2♦ > 2♠": "wJ2", "1♣ > 1♥ > 2♥ > pas": "gRK", "1♣ > 1♥ > 2♥ > 3♥": "Z9Z", "1♣ > 1♥ > 2♥ > 4♥": "VGj", "1♣ > 1♥ > 2♥ > 3♥ > pas": "3z5", "1♣ > 1♥ > 2♥ > 3♥ > 4♥": "oZM", "1♣ > 1♠ > 2♠ > pas": "gRK", "1♣ > 1♠ > 2♠ > 3♠": "Z9Z", "1♣ > 1♠ > 2♠ > 4♠": "VGj", "1♣ > 1♠ > 2♠ > 3♠ > pas": "3z5", "1♣ > 1♠ > 2♠ > 3♠ > 4♠": "oZM", "1♦ > 1♥ > 2♥ > pas": "gRK", "1♦ > 1♥ > 2♥ > 3♥": "Z9Z", "1♦ > 1♥ > 2♥ > 4♥": "VGj", "1♦ > 1♥ > 2♥ > 3♥ > pas": "3z5", "1♦ > 1♥ > 2♥ > 3♥ > 4♥": "oZM", "1♦ > 1♠ > 2♠ > pas": "gRK", "1♦ > 1♠ > 2♠ > 3♠": "Z9Z", "1♦ > 1♠ > 2♠ > 4♠": "VGj", "1♦ > 1♠ > 2♠ > 3♠ > pas": "3z5", "1♦ > 1♠ > 2♠ > 3♠ > 4♠": "oZM", "2SA > 3♠ > 4♣ > 4SA > 5♣": "fod", "2SA > 3♠ > 4♣ > 4SA > 5♦": "Utw", "2SA > 3♠ > 4♣ > 4SA > 5♥": "Ufi", "2SA > 3♠ > 4♣ > 4SA > 5♠": "lK8", "1♥ > 1SA > pas": "Vp-", "1♥ > 1SA > 2♣": "AL1", "1♥ > 1SA > 2♦": "pz6", "1♥ > 1SA > 2♥": "BOo", "1♥ > 1SA > 3♥": "UAd", "1♥ > 1SA > 2SA": "luC", "1♥ > 1SA > 3♣": "pio", "1♥ > 1SA > 3♦": "bZf", "1♠ > 1SA > pas": "Vp-", "1♠ > 1SA > 2♣": "m04", "1♠ > 1SA > 2♦": "7XC", "1♠ > 1SA > 2♥": "VI1", "1♠ > 1SA > 2♠": "kNN", "1♠ > 1SA > 3♠": "iwr", "1♠ > 1SA > 2SA": "luC", "1♠ > 1SA > 3♣": "vXG", "1♠ > 1SA > 3♦": "lK-", "1♠ > 1SA > 3♥": "fzE", "1♣ > 1♥ > 1♠ > 1SA": "YnG", "1♣ > 1♥ > 1♠ > 2♠": "Sge", "1♣ > 1♥ > 1♠ > 3♠": "Mke", "1♣ > 1♥ > 1♠ > 4♠": "vjk", "1♣ > 1♥ > 1♠ > 2♥": "j-N", "1♣ > 1♥ > 1♠ > 2♣": "TPz", "1♣ > 1♥ > 1♠ > 2♦": "xkY", "1♦ > 1♥ > 1♠ > 1SA": "YnG", "1♦ > 1♥ > 1♠ > 2♠": "Sge", "1♦ > 1♥ > 1♠ > 3♠": "Mke", "1♦ > 1♥ > 1♠ > 4♠": "vjk", "1♦ > 1♥ > 1♠ > 2♥": "j-N", "1♦ > 1♥ > 1♠ > 2♣": "TPz", "1♦ > 1♥ > 1♠ > 2♦": "xkY", "1♣ > 2♥ > pas": "J22", "1♣ > 2♥ > 3♥": "w9_", "1♣ > 2♥ > 4♥": "DNf", "1♣ > 2♥ > 3♥ > pas": "y2l", "1♣ > 2♥ > 3♥ > 4♥": "mIM", "1♣ > 2♠ > pas": "7zQ", "1♣ > 2♠ > 3♠": "w9_", "1♣ > 2♠ > 4♠": "DNf", "1♣ > 2♠ > 3♠ > pas": "y2l", "1♣ > 2♠ > 3♠ > 4♠": "mIM", "1♦ > 2♥ > pas": "J22", "1♦ > 2♥ > 3♥": "w9_", "1♦ > 2♥ > 4♥": "DNf", "1♦ > 2♥ > 3♥ > pas": "y2l", "1♦ > 2♥ > 3♥ > 4♥": "mIM", "1♦ > 2♠ > pas": "7zQ", "1♦ > 2♠ > 3♠": "w9_", "1♦ > 2♠ > 4♠": "DNf", "1♦ > 2♠ > 3♠ > pas": "y2l", "1♦ > 2♠ > 3♠ > 4♠": "mIM", "1♥ > 1SA > 2♣ > pas": "NdF", "1♥ > 1SA > 2♣ > 2♥": "-jC", "1♥ > 1SA > 2♣ > 2SA": "7QC", "1♥ > 1SA > 2♣ > 3♣": "dm-", "1♥ > 1SA > 2♦ > pas": "xO-", "1♥ > 1SA > 2♦ > 2♥": "xSK", "1♥ > 1SA > 2♦ > 2SA": "1r1", "1♥ > 1SA > 2♦ > 3♦": "PBs", "1♠ > 1SA > 2♣ > pas": "NdF", "1♠ > 1SA > 2♣ > 2♠": "H1p", "1♠ > 1SA > 2♣ > 2SA": "7QC", "1♠ > 1SA > 2♣ > 3♣": "dm-", "1♠ > 1SA > 2♦ > pas": "xO-", "1♠ > 1SA > 2♦ > 2♠": "WCM", "1♠ > 1SA > 2♦ > 2SA": "1r1", "1♠ > 1SA > 2♦ > 3♦": "PBs", "1♠ > 1SA > 2♥ > pas": "a0f", "1♠ > 1SA > 2♥ > 2♠": "CdU", "1♠ > 1SA > 2♥ > 2SA": "UWB", "1♠ > 1SA > 2♥ > 3♥": "AW5", "1♣ > 1SA > 2SA > pas": "3b3", "1♣ > 1SA > 2SA > 3SA": "yLb", "1♦ > 1SA > 2SA > pas": "3b3", "1♦ > 1SA > 2SA > 3SA": "yLb", "1♥ > 1SA > 2SA > pas": "3b3", "1♥ > 1SA > 2SA > 3SA": "yLb", "1♠ > 1SA > 2SA > pas": "3b3", "1♠ > 1SA > 2SA > 3SA": "yLb", "1♣ > 1SA > pas": "Vp-", "1♣ > 1SA > 2♣": "zl3", "1♣ > 1SA > 3♣": "TKb", "1♣ > 1SA > 2SA": "luC", "1♣ > 1SA > 2♦": "CnX", "1♣ > 1SA > 2♥": "EH5", "1♣ > 1SA > 2♠": "4DF", "1♣ > 2SA > pas": "3I-", "1♣ > 2SA > 3SA": "tcT", "1♣ > 1♥ > 2♣ > pas": "xKX", "1♣ > 1♥ > 2♣ > 2SA": "2JF", "1♣ > 1♥ > 2♣ > 3SA": "z4i", "1♣ > 1♥ > 2♣ > 2SA > pas": "jgh", "1♣ > 1♥ > 2♣ > 2SA > 3SA": "Inm", "1♣ > 1♠ > 2♣ > pas": "4ZP", "1♣ > 1♠ > 2♣ > 2SA": "2JF", "1♣ > 1♠ > 2♣ > 3SA": "z4i", "1♣ > 1♠ > 2♣ > 2SA > pas": "jgh", "1♣ > 1♠ > 2♣ > 2SA > 3SA": "Inm", "1♣ > 1♥ > 1♠ > 1SA > pas": "PVj", "1♣ > 1♥ > 1♠ > 1SA > 2SA": "z8_", "1♣ > 1♥ > 1♠ > 1SA > 2♣": "zl3", "1♣ > 1♥ > 1♠ > 1SA > 3♣": "TKb", "1♣ > 1♥ > 1♠ > 1SA > 2SA > pas": "y2l", "1♣ > 1♥ > 1♠ > 1SA > 2SA > 3SA": "mIM", "1♦ > 1SA > pas": "Vp-", "1♦ > 1SA > 2♦": "D4R", "1♦ > 1SA > 3♦": "pd1", "1♦ > 1SA > 2SA": "luC", "1♦ > 1SA > 2♥": "2AD", "1♦ > 1SA > 2♠": "yjh", "1♦ > 2SA > pas": "3I-", "1♦ > 2SA > 3SA": "tcT", "1♦ > 1♥ > 2♦ > pas": "xKX", "1♦ > 1♥ > 2♦ > 2SA": "2JF", "1♦ > 1♥ > 2♦ > 3SA": "z4i", "1♦ > 1♥ > 2♦ > 2SA > pas": "jgh", "1♦ > 1♥ > 2♦ > 2SA > 3SA": "Inm", "1♦ > 1♠ > 2♦ > pas": "4ZP", "1♦ > 1♠ > 2♦ > 2SA": "2JF", "1♦ > 1♠ > 2♦ > 3SA": "z4i", "1♦ > 1♠ > 2♦ > 2SA > pas": "jgh", "1♦ > 1♠ > 2♦ > 2SA > 3SA": "Inm", "1♦ > 1♥ > 1♠ > 1SA > pas": "gJQ", "1♦ > 1♥ > 1♠ > 1SA > 2SA": "z8_", "1♦ > 1♥ > 1♠ > 1SA > 2♦": "D4R", "1♦ > 1♥ > 1♠ > 1SA > 3♦": "pd1", "1♦ > 1♥ > 1♠ > 1SA > 2SA > pas": "y2l", "1♦ > 1♥ > 1♠ > 1SA > 2SA > 3SA": "mIM", "2SA > 5SA > pas": "Ie1", "2SA > 5SA > 6SA": "At9", "1♣ > 1♥ > 3♥ > pas": "whW", "1♣ > 1♥ > 3♥ > 4♥": "sqk", "1♣ > 1♠ > 3♠ > pas": "whW", "1♣ > 1♠ > 3♠ > 4♠": "sqk", "1♦ > 1♥ > 3♥ > pas": "whW", "1♦ > 1♥ > 3♥ > 4♥": "sqk", "1♦ > 1♠ > 3♠ > pas": "whW", "1♦ > 1♠ > 3♠ > 4♠": "sqk", "1♥ > 1♠ > 3♠ > pas": "whW", "1♥ > 1♠ > 3♠ > 4♠": "sqk", "1♣ > 1♥ > 2SA > 5SA > pas": "gTx", "1♣ > 1♥ > 2SA > 5SA > 6SA": "e7b", "1♣ > 1♠ > 2SA > 5SA > pas": "gTx", "1♣ > 1♠ > 2SA > 5SA > 6SA": "e7b", "1♦ > 1♥ > 2SA > 5SA > pas": "gTx", "1♦ > 1♥ > 2SA > 5SA > 6SA": "e7b", "1♦ > 1♠ > 2SA > 5SA > pas": "gTx", "1♦ > 1♠ > 2SA > 5SA > 6SA": "e7b", "1♣ > 1♥ > 1SA > 2♣ > 2♦": "hZE", "1♣ > 1♠ > 1SA > 2♣ > 2♦": "hZE", "1♦ > 1♥ > 1SA > 2♣ > 2♦": "hZE", "1♦ > 1♠ > 1SA > 2♣ > 2♦": "hZE", "1♣ > 1♥ > 1♠ > 2♣ > 2♦": "hZE", "1♣ > 1♥ > 1♠ > 2♦ > 2♥": "keR", "1♣ > 1♥ > 1♠ > 2♦ > 2SA": "OuR", "1♣ > 1♥ > 1♠ > 2♦ > 2SA > 3♥": "tof", "1♣ > 1♥ > 1♠ > 2♦ > 2SA > 3SA": "xyc", "1♣ > 1♥ > 1♠ > 2♦ > 2SA > 3♣": "_lS", "1♣ > 1♥ > 1♠ > 2♦ > 2SA > 3♦": "tKG", "1♣ > 1♥ > 1♠ > 2♣ > 2♦ > 2♥": "kR3", "1♣ > 1♥ > 1♠ > 2♣ > 2♦ > 2SA": "pkE", "1♣ > 1♥ > 1♠ > 2♣ > 2♦ > 3♣": "Uhw", "1♣ > 1♥ > 1♠ > 2♣ > 2♦ > 3♦": "Rqe", "1♦ > 1♥ > 1♠ > 2♣ > 2♦": "hZE", "1♦ > 1♥ > 1♠ > 2♦ > 2♥": "keR", "1♦ > 1♥ > 1♠ > 2♦ > 2SA": "OuR", "1♦ > 1♥ > 1♠ > 2♦ > 2SA > 3♥": "tof", "1♦ > 1♥ > 1♠ > 2♦ > 2SA > 3SA": "xyc", "1♦ > 1♥ > 1♠ > 2♦ > 2SA > 3♣": "_lS", "1♦ > 1♥ > 1♠ > 2♦ > 2SA > 3♦": "tKG", "1♦ > 1♥ > 1♠ > 2♣ > 2♦ > 2♥": "kR3", "1♦ > 1♥ > 1♠ > 2♣ > 2♦ > 2SA": "pkE", "1♦ > 1♥ > 1♠ > 2♣ > 2♦ > 3♣": "Uhw", "1♦ > 1♥ > 1♠ > 2♣ > 2♦ > 3♦": "Rqe", "1SA > 2♣ > 3♣ > 3SA": "Emd", "1SA > 2♣ > 3♣ > 4♥": "Zlk", "1SA > 2♣ > 3♥ > 3SA": "Emd", "1SA > 2♣ > 3♥ > 4♥": "Zlk", "1SA > 2♣ > 3♦ > 3SA": "U6q", "1SA > 2♣ > 3♦ > 4♠": "GAx", "1SA > 2♣ > 3♠ > 3SA": "U6q", "1SA > 2♣ > 3♠ > 4♠": "GAx", "2SA > 3♥ > 4♠": "yh-", "2SA > 3♥ > 3♠": "fIl", "2SA > 3♠ > 4♣": "I3l", "2♣ > 2♥ > pas": "Ny3", "2♣ > 2♠ > pas": "Ny3", "(1♣) > dbl": "Lui", "(1♣) > 1SA": "uY6", "(1♣) > 2♣": "yJc", "(1♣) > 2SA": "Q7J", "(1♣) > 1♦": "l8h", "(1♣) > 1♥": "3an", "(1♣) > 1♠": "_sH", "(1♦) > dbl": "Lui", "(1♦) > 1SA": "_Yb", "(1♦) > 2♦": "yJc", "(1♦) > 2SA": "Q7J", "(1♦) > 2♣": "qsg", "(1♦) > 1♥": "3an", "(1♦) > 1♠": "_sH", "(1♥) > dbl": "Lui", "(1♥) > 1SA": "9pt", "(1♥) > 2♥": "y5y", "(1♥) > 2SA": "lBY", "(1♥) > 2♣": "qsg", "(1♥) > 2♦": "u1W", "(1♥) > 1♠": "_sH", "(1♠) > dbl": "Lui", "(1♠) > 1SA": "LEJ", "(1♠) > 2♠": "YeQ", "(1♠) > 2SA": "lBY", "(1♠) > 2♣": "qsg", "(1♠) > 2♦": "u1W", "(1♠) > 2♥": "siA", "(1SA sterk) > 2♣": "87V", "(1SA sterk) > 2♦": "vCb", "(1SA sterk) > 2♥": "HGo", "(1SA sterk) > 2♠": "XHZ", "(1SA sterk) > 2SA": "AHG", "(1SA sterk) > dbl": "iDm", "(1SA sterk) > pas": "zEU", "(2♦ zwak) > dbl": "NC9", "(2♦ zwak) > 2SA": "n_Y", "(2♦ zwak) > 3♣": "VL9", "(2♦ zwak) > 4♦": "YTN", "(2♦ zwak) > 2♥": "Cnc", "(2♦ zwak) > 3♥": "7Qz", "(2♦ zwak) > 2♠": "ZA6", "(2♦ zwak) > 3♠": "hKh", "(2♥) > dbl": "NC9", "(2♥) > 2SA": "n_Y", "(2♥) > 3♣": "VL9", "(2♥) > 3♦": "a2W", "(2♥) > 4♣": "9tC", "(2♥) > 4♦": "sug", "(2♥) > 4♥": "f6m", "(2♥) > 2♠": "ZA6", "(2♥) > 3♠": "hKh", "(2♠) > dbl": "NC9", "(2♠) > 2SA": "n_Y", "(2♠) > 3♣": "VL9", "(2♠) > 3♦": "a2W", "(2♠) > 3♥": "td_", "(2♠) > 4♣": "XBU", "(2♠) > 4♦": "DE_", "(2♠) > 4♠": "f6m", "(1♣) > dbl > 1♦": "BPz", "(1♣) > dbl > 1♥": "BPz", "(1♣) > dbl > 1♠": "BPz", "(1♦) > dbl > 2♣": "BPz", "(1♦) > dbl > 1♥": "BPz", "(1♦) > dbl > 1♠": "BPz", "(1♥) > dbl > 2♣": "BPz", "(1♥) > dbl > 2♦": "BPz", "(1♥) > dbl > 1♠": "BPz", "(1♠) > dbl > 2♣": "BPz", "(1♠) > dbl > 2♦": "BPz", "(1♠) > dbl > 2♥": "BPz", "(1♣) > 1SA > 2♦": "Bax", "(1♣) > 1SA > 2♥": "KYY", "(1♦) > 1SA > 2♣": "Bax", "(1♦) > 1SA > 2♥": "KYY", "(1♥) > 1SA > 2♠": "Bax", "(1♥) > 1SA > 2♣": "KYY", "(1♠) > 1SA > 2♥": "Bax", "(1♠) > 1SA > 2♣": "KYY", "(1SA sterk) > 2♣ > 2♥": "xMZ", "(1SA sterk) > 2♣ > 2♠": "N4c", "(1SA sterk) > 2♣ > 2♦": "egk", "(1SA sterk) > 2♣ > 3♥": "kv8", "(1SA sterk) > 2♣ > 3♠": "zrq", "(1SA sterk) > 2♦ > 2♥": "L8d", "(1SA sterk) > 2♦ > 2♠": "lOX", "(1SA sterk) > 2♦ > 2SA": "Dqo", "(1SA sterk) > 2♥ > pas": "swF", "(1SA sterk) > 2♥ > 3♥": "n49", "(1SA sterk) > 2♥ > 2SA": "dsx", "(1SA sterk) > 2♥ > 3♣": "EWR", "(1SA sterk) > 2♠ > pas": "Ptu", "(1SA sterk) > 2♠ > 3♠": "_Ce", "(1SA sterk) > 2♠ > 2SA": "dsx", "(1SA sterk) > 2♠ > 3♣": "7xn", "(1SA sterk) > 2SA > 3♣": "Uxb", "(1SA sterk) > 2SA > 3♦": "VFi", "(2♦ zwak) > dbl > 2♥": "TZ8", "(2♦ zwak) > dbl > 2♠": "6hX", "(2♦ zwak) > dbl > 2SA": "n-e", "(2♦ zwak) > dbl > 3♣": "vOf", "(2♦ zwak) > dbl > 3♥": "9Fs", "(2♦ zwak) > dbl > 3♠": "Bkq", "(2♦ zwak) > dbl > 3SA": "kba", "(2♦ zwak) > dbl > 2SA > 3♣": "JC-", "(2♦ zwak) > dbl > 2SA > 3♣ > pas": "-yN", "(2♦ zwak) > dbl > 2SA > 3♣ > 3SA": "Xrk", "(2♦ zwak) > 2♥ > pas": "iHf", "(2♦ zwak) > 2♥ > 2SA": "lO0", "(2♦ zwak) > 2♥ > 3SA": "4PX", "(2♦ zwak) > 2♠ > pas": "iHf", "(2♦ zwak) > 2♠ > 2SA": "lO0", "(2♦ zwak) > 2♠ > 3SA": "4PX", "(2♥) > dbl > 2♠": "6hX", "(2♥) > dbl > 2SA": "n-e", "(2♥) > dbl > 3♣": "vOf", "(2♥) > dbl > 3♦": "DMj", "(2♥) > dbl > 3♠": "Bkq", "(2♥) > dbl > 3SA": "V3C", "(2♥) > dbl > 2SA > 3♣": "JC-", "(2♥) > dbl > 2SA > 3♣ > pas": "-yN", "(2♥) > dbl > 2SA > 3♣ > 3♦": "BPz", "(2♥) > dbl > 2SA > 3♣ > 3SA": "VHM", "(2♥) > 2♠ > pas": "iHf", "(2♥) > 2♠ > 2SA": "lO0", "(2♥) > 2♠ > 3SA": "4PX", "(2♠) > dbl > 2SA": "n-e", "(2♠) > dbl > 3♣": "vOf", "(2♠) > dbl > 3♦": "DMj", "(2♠) > dbl > 3♥": "9Fs", "(2♠) > dbl > 3SA": "2Kv", "(2♠) > dbl > 2SA > 3♣": "JC-", "(2♠) > dbl > 2SA > 3♣ > pas": "-yN", "(2♠) > dbl > 2SA > 3♣ > 3♦": "BPz", "(2♠) > dbl > 2SA > 3♣ > 3♥": "BPz", "(2♠) > dbl > 2SA > 3♣ > 3SA": "noM", "3SA > 4♣": "fry", "1♣ > 2♣ > 3♣": "SoS", "1♦ > 2♦ > 3♣": "g9i", "1♦ > 2♦ > 3♦": "SoS", "1♣ > 1♥ > 2SA > 3♣": "3Pz", "1♣ > 1♥ > 2SA > 5SA": "jyG", "1♣ > 1♠ > 2SA > 3♣": "Hgj", "1♣ > 1♠ > 2SA > 5SA": "jyG", "1♦ > 1♥ > 2SA > 3♣": "3Pz", "1♦ > 1♥ > 2SA > 5SA": "jyG", "1♦ > 1♠ > 2SA > 3♣": "Hgj", "1♦ > 1♠ > 2SA > 5SA": "jyG", "1♠ > 2♥ > 2SA": "czm", "1♠ > 2♥ > 3SA": "F4G", "1SA > 2♠ > 2SA > 3♣": "GEe", "1SA > 2♠ > 2SA > 3SA": "7qy", "1SA > 2SA > 3♣ > 3♦": "Ko-", "1SA > 2SA > 3♣ > 3SA": "oVp", "2♣ > 2♦ > 2SA": "nL0", "2♣ > 2♦ > 3♣": "Z3B", "2♣ > 2♦ > 3♦": "g44", "2♣ > 2♦ > 3♥": "Ran", "2♣ > 2♦ > 3♠": "vAW", "2♣ > 2♦ > 4♣": "v43", "2♣ > 2♦ > 4♦": "_FA", "2♣ > 2♦ > 4♥": "Z2n", "2♣ > 2♦ > 4♠": "5X7", "2♣ > 2♥ > 2SA": "nL0", "2♣ > 2♥ > 3♣": "Z3B", "2♣ > 2♥ > 3♦": "g44", "2♣ > 2♥ > 3♥": "Ran", "2♣ > 2♥ > 3♠": "vAW", "2♣ > 2♥ > 4♣": "v43", "2♣ > 2♥ > 4♦": "_FA", "2♣ > 2♥ > 4♥": "Z2n", "2♣ > 2♥ > 4♠": "5X7", "2♣ > 2♠ > 2SA": "nL0", "2♣ > 2♠ > 3♣": "Z3B", "2♣ > 2♠ > 3♦": "g44", "2♣ > 2♠ > 3♥": "Ran", "2♣ > 2♠ > 3♠": "vAW", "2♣ > 2♠ > 4♣": "v43", "2♣ > 2♠ > 4♦": "_FA", "2♣ > 2♠ > 4♥": "Z2n", "2♣ > 2♠ > 4♠": "5X7", "2♦ > 2♥ > 2SA": "8Mq", "2♦ > 2♥ > 3♣": "0Br", "2♦ > 2♥ > 3♦": "vg7", "2♦ > 2♥ > 3♥": "IIu", "2♦ > 2♥ > 3♠": "PaL", "2♦ > 2♥ > 3SA": "zyV", "2♦ > 2♥ > 4♣": "LA_", "2♦ > 2♥ > 4♦": "It2", "2♦ > 2SA > 3SA": "q3V", "2♦ > 2SA > 4♣": "0Br", "2♦ > 2SA > 4♦": "vg7", "2♦ > 2SA > 4♥": "9dW", "2♦ > 2SA > 4♠": "F-z", "2♥ > 3♥": "pQ0", "2♥ > 3♠": "U7i", "2♥ > 4♥": "Niu", "2♠ > 3♠": "VMm", "2♠ > 4♥": "grf", "2♠ > 4♠": "7xh", "1♣ > 1♥ > 2♣ > 2♥": "ejk", "1♣ > 1♠ > 2♣ > 2♠": "g68", "1♦ > 1♥ > 2♦ > 2♥": "ejk", "1♦ > 1♠ > 2♦ > 2♠": "g68", "2SA > 3♠ > 4♣ > 4♥ > 4SA": "iPZ", "2SA > 3♠ > 4♣ > 4♥ > 5♣": "epK", "2SA > 3♠ > 4♣ > 4♥ > 6♣": "L1L", "1SA > 2♣ > 3♣ > 3♥": "beD", "1SA > 2♣ > 3♦ > 3♠": "sxK", "1SA > 2♣ > 3♥ > pas": "beD", "1SA > 2♣ > 3♠ > pas": "sxK", "(1♣) > 2♦": "gg8", "(1♣) > 2♥": "OSv", "(1♣) > 2♠": "23t", "(1♣) > 1SA > 3SA": "szm", "(1♣) > 1SA > 2SA": "arc", "(1♣) > 2♦ > 3♦": "f05", "(1♣) > 2♥ > 3♥": "f05", "(1♣) > 2♥ > 4♥": "mMS", "(1♣) > 2♠ > 3♠": "f05", "(1♣) > 2♠ > 4♠": "mMS", "(1♦) > 2♥": "OSv", "(1♦) > 2♠": "23t", "(1♦) > 1SA > 3SA": "1mu", "(1♦) > 1SA > 2SA": "ayA", "(1♦) > 2♥ > 3♥": "f05", "(1♦) > 2♥ > 4♥": "mMS", "(1♦) > 2♠ > 3♠": "f05", "(1♦) > 2♠ > 4♠": "mMS", "(1♥) > 2♠": "Tui", "(1♥) > 1SA > 3SA": "sda", "(1♥) > 1SA > 2SA": "pmd", "(1♠) > 1SA > 3SA": "myz", "(1♠) > 1SA > 2SA": "dNl", "(1SA zwak) > pas": "Ns3", "(1SA zwak) > 2♣": "R6z", "(1SA zwak) > 2♦": "zwj", "(1SA zwak) > 2♥": "IJJ", "(1SA zwak) > 2♠": "NuS", "(2♦ zwak) > 3♦": "nC6", "(2♦ zwak) > 4♣": "6Qt", "(2♦ zwak) > 4♥": "syy", "(2♦ zwak) > 4♠": "syy", "(2♦ zwak) > dbl > 3♦": "iQ5", "(2♥) > 3♥": "N3r", "(2♥) > 4♠": "syy", "(2♥) > dbl > 3♥": "iQ5", "(2♠) > 3♠": "w6e", "(2♠) > 4♥": "syy", "(2♠) > dbl > 3♠": "iQ5", "(2♦ Multi) > pas": "_T7", "(2♦ Multi) > 2♥": "kOy", "(2♦ Multi) > 2♠": "jv8", "(2♦ Multi) > 2SA": "Iio", "(2♦ Multi) > 3♣": "SN0", "(2♦ Multi) > 3♦": "Zu1", "(2♦ Multi) > 3♥": "GT5", "(2♦ Multi) > 3♠": "o9F", "(3 in een kleur) > pas": "ZpP", "(3 in een kleur) > 3SA": "sNv", "(1♣) > 1SA > 2SA > pas": "NB7", "(1♣) > 1SA > 2SA > 3SA": "XcM", "(1♦) > 1SA > 2SA > pas": "NB7", "(1♦) > 1SA > 2SA > 3SA": "XcM", "(1♥) > 1SA > 2SA > pas": "NB7", "(1♥) > 1SA > 2SA > 3SA": "XcM", "(1♠) > 1SA > 2SA > pas": "NB7", "(1♠) > 1SA > 2SA > 3SA": "XcM", "(1♣) > dbl > (2♣) > 2♥": "pTY", "(1♣) > dbl > (2♣) > 2♠": "F2e", "(1♦) > dbl > (2♦) > 2♥": "pTY", "(1♦) > dbl > (2♦) > 2♠": "F2e", "(1♥) > dbl > (2♥) > 2♠": "yp5", "(1♠) > dbl > (2♠) > 3♥": "J-c", "(1♣) > dbl > 2♦": "7xd", "(1♣) > dbl > 2♥": "7xd", "(1♣) > dbl > 2♠": "7xd", "(1♣) > dbl > 2♣": "-Yz", "(1♦) > dbl > 3♣": "7xd", "(1♦) > dbl > 2♥": "7xd", "(1♦) > dbl > 2♠": "7xd", "(1♦) > dbl > 2♦": "-Yz", "(1♥) > dbl > 3♣": "7xd", "(1♥) > dbl > 3♦": "7xd", "(1♥) > dbl > 2♠": "7xd", "(1♥) > dbl > 2♥": "-Yz", "(1♠) > dbl > 3♣": "7xd", "(1♠) > dbl > 3♦": "7xd", "(1♠) > dbl > 3♥": "7xd", "(1♠) > dbl > 2♠": "-Yz", "(1♣) > 1♦ > 2♦": "d2L", "(1♣) > 1♦ > 2♣": "4nG", "(1♣) > 1♦ > 1♥": "cEn", "(1♣) > 1♦ > 1♠": "cEn", "(1♣) > 1♥ > 2♥": "d2L", "(1♣) > 1♥ > 2♣": "4nG", "(1♣) > 1♥ > 2♦": "cEn", "(1♣) > 1♥ > 1♠": "cEn", "(1♣) > 1♠ > 2♠": "d2L", "(1♣) > 1♠ > 2♣": "4nG", "(1♣) > 1♠ > 2♦": "cEn", "(1♣) > 1♠ > 2♥": "cEn", "(1♦) > 1♥ > 2♥": "d2L", "(1♦) > 1♥ > 2♦": "4nG", "(1♦) > 1♥ > 2♣": "cEn", "(1♦) > 1♥ > 1♠": "cEn", "(1♦) > 1♠ > 2♠": "d2L", "(1♦) > 1♠ > 2♦": "4nG", "(1♦) > 1♠ > 2♣": "cEn", "(1♦) > 1♠ > 2♥": "cEn", "(1♥) > 1♠ > 2♠": "d2L", "(1♥) > 1♠ > 2♥": "4nG", "(1♥) > 1♠ > 2♣": "cEn", "(1♥) > 1♠ > 2♦": "cEn", "(1♣) > 1SA > 2♣": "JUO", "(1♦) > 1SA > 2♦": "das", "(1♥) > 1SA > 2♥": "T7m", "(1♠) > 1SA > 2♠": "l6o", "(2♦ zwak) > 2♥ > 3♥": "opO", "(2♦ zwak) > 2♥ > 3♦": "vY9", "(2♦ zwak) > 2♥ > 3♣": "cEb", "(2♦ zwak) > 2♥ > 2♠": "cEb", "(2♦ zwak) > 2♠ > 3♠": "r5B", "(2♦ zwak) > 2♠ > 3♦": "vY9", "(2♦ zwak) > 2♠ > 3♣": "meA", "(2♦ zwak) > 2♠ > 3♥": "meA", "(2♥) > 2♠ > 3♠": "r5B", "(2♥) > 2♠ > 3♥": "vY9", "(2♥) > 2♠ > 3♣": "meA", "(2♥) > 2♠ > 3♦": "meA"};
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
