# Expert-vragen (expert.json), op verzoek van de gebruiker (29 december 2026). Twee vormen:
#   kies: "Kies en verklaar". Je kiest een bod en daarna waarom het meest verleidelijke andere bod niet klopt. Bod en reden tellen apart.
#   pas:  "Mag je passen?". Vier biedverlopen die op elkaar lijken; per verloop zeg je of je mag passen.
# Alleen vaste afspraken. Elke hand volgt uit de regels van bank.py, zodat er precies één bod past; de reden staat bij de afspraak van het andere bod.
# mb, mv en m zijn codes van de tekst van een afspraak (merk() in partij.py): verandert die, dan laat de app de vraag weg tot er opnieuw is gebouwd en nagekeken.
# Een reden is tekst van ons, geen berekening. Verandert een afspraak, lees dan de tekst hieronder na: LETOP onderaan stopt het bouwen als de afspraak niet meer die van NAGEKEKEN is.
import json,random,sys,re
import bank,besloten,ronde3,ronde4
from bank import Hd,los,hwd
ronde4.toepassen()
import partij,keuzes
SYS=keuzes.stelsel()
R=random.Random(20270201)
no4=lambda h:max(h.S,h.H)<4
r20=lambda h:h.p+h.q[0]+h.q[1]
def deal():
  c=R.sample(range(52),13);return Hd([''.join('AHVBT98765432'[x%13] for x in sorted(c) if x//13==s) for s in range(4)])
KIES=[]
def k(id,na,b,v,o,f,waarom,goed,fout,n=3,kw=None,plek=None,plekv=None):
  """b juist, v verleidelijk, goed: waarom v niet klopt, fout: twee denkfouten die hier niet waar zijn"""
  KIES.append(dict(id=id,na=na,b=b,v=v,o=o,f=f,w=waarom,g=goed,x=fout,n=n,kw=kw,pb=plek,pv=plekv))
O={'♥':'♠','♠':'♥'}
# ---- openen
for M in '♥♠':
  k('multi'+M,'','2♦','1'+M,['1'+M,'2♦','2'+M,'3'+M],lambda h,M=M:h.n(M)==6 and 10<=h.p<=11 and r20(h)>=20 and h.q[1]==4 and h.n(O[M])<4,
    f'6-kaart {M} met 9-11 pt.: 2♦ Multi.',f'Met een 6-kaart {M} en 9-11 pt. gaat 2♦ voor, ook als de regel van 20 klopt. Alleen met een 4-kaart {O[M]} ernaast is het anders.',['De regel van 20 klopt niet met deze hand.',f'1{M} mag je alleen openen vanaf 12 pt.'],2,0)
  k('zwak'+M,'','2'+M,'2♦',['pas','2♦','2'+M,'3'+M],lambda h,M=M:h.n(M)==6 and 6<=h.p<=8 and h.q[1]<4,
    f'Niet kwetsbaar met een 6-kaart {M} en 6-8 pt.: een zwakke 2{M}.','2♦ is met een 6-kaart hoog 9-11 pt. Daar kom je niet aan.',['2♦ belooft een 4-kaart in ♥ én in ♠.','2♦ is altijd een sterke hand.'],2,0)
  k('r20'+M,'','1'+M,'2'+M,['pas','1'+M,'2♦','2'+M],lambda h,M=M:h.n(M)==5 and 10<=h.p<=11 and r20(h)>=20 and h.n(O[M])<4,
    'De regel van 20 klopt.',f'De regel van 20 klopt, en die gaat voor de zwakke 2{M}.',[f'2{M} belooft altijd een 6-kaart.',f'2{M} is hooguit 8 pt., en jij hebt er meer.'],2,0)
  k('sahoog'+M,'','1SA','1'+M,['1'+M,'1SA','2SA','1♣'],lambda h,M=M:h.bal and h.n(M)==5 and h.n(O[M])<4 and 14<=h.p<=17,
    f'Evenwichtig met 14-17 pt.: 1SA.','Evenwichtig met 14-17 pt. is 1SA, ook met een 5-kaart hoog.',[f'1{M} belooft een 6-kaart.',f'1{M} is hooguit 13 pt.'],2)
  k('zeshoog'+M,'','1'+M,'1SA',['1'+M,'1SA','2♦','2'+M],lambda h,M=M:h.q==[6,3,2,2] and h.n(M)==6 and 14<=h.p<=17,
    f'6-kaart {M} en genoeg voor een opening van 1.','1SA mag niet met een 6-kaart hoog.',['1SA mag nooit met een 6-kaart, ook niet in ♣ of ♦.','Je punten passen niet bij 1SA.'],2)
k('vijfvijf','','1♠','1♥',['1♥','1♠','2♣','2♠'],lambda h:h.S==h.H==5 and 12<=h.p<=16,'5-5 in ♥ en ♠: je opent 1♠.','Met 5-5 in ♥ en ♠ open je de hoogste van de twee.',['1♥ belooft een 6-kaart ♥.','1♥ ontkent een 4-kaart ♠.'],3)
k('zwak54','','2♣','2♠',['pas','2♣','2♦','2♠'],lambda h:h.S==5 and h.H==4 and 6<=h.p<=9 and r20(h)<20,'6-10 pt. met 5-4 in ♠ en ♥: een zwakke 2♣.','2♠ ontkent een 4-kaart ♥ naast je 5-kaart ♠.',['2♠ belooft een 6-kaart.','2♠ is alleen voor 10 of 11 pt.'],3,0)
for m in '♣♦':
  k('salaag'+m,'','1SA','1'+m,['1'+m,'1SA','2SA','3'+m],lambda h,m=m:h.q==[6,3,2,2] and h.n(m)==6 and 14<=h.p<=17,f'6-3-2-2 met een 6-kaart {m} en 14-17 pt.: 1SA.',f'Met 6-3-2-2, een 6-kaart {m} en 14-17 pt. gaat 1SA altijd voor.',['1SA mag niet met een 6-kaart, dus je punten geven de doorslag.',f'1{m} ontkent een 6-kaart.'],2)
# ---- na 1SA en 2SA
k('stay54','1SA','2♣','2♥',['2♣','2♥','3♣','3♥'],lambda h:h.S==5 and h.H==4 and h.p<=8,'5-4 in ♠ en ♥ met hooguit 9 pt.: 2♣.','Met 5-4 in ♥ en ♠ en hooguit 9 pt. begin je met 2♣.',['De transfer 2♥ belooft een 6-kaart ♠.','De transfer 2♥ is vanaf 10 pt.'])
k('sterk54','1SA','3♥','2♣',['2♣','2♥','3♣','3♥'],lambda h:h.S==5 and h.H==4 and h.p>=10,'5-4 in ♠ en ♥ met manchekracht: 3♥.','2♣ is hooguit 9 pt.',['2♣ ontkent een 4-kaart hoog.','2♣ belooft in elke hoge kleur precies een 4-kaart.'])
k('niem','1SA','3♣','2♣',['2♣','2♥','3♣','3SA'],lambda h:max(h.S,h.H)==4 and h.p>=10,'10+ pt. met een 4-kaart hoog: 3♣ Niemeijer.','2♣ is hooguit 9 pt.; met manchekracht vraag je met 3♣.',['2♣ belooft een 4-kaart in ♥ én in ♠.','2♣ mag alleen als je zelf geen 4-kaart hoog hebt.'])
for m in '♣♦':
  k('twee'+m,'1SA','3♥','2♥',['2♣','2♥','3♦','3♥'],lambda h,m=m:h.S==5 and h.n(m)==5 and h.p>=9,f'5-kaart ♠ met een tweede 5-kaart en minstens 9 pt.: 3♥. Na 3♠ bied je 4{m}.',f'Na 2♥ is er geen bod afgesproken om je ♠ en je {m} allebei te tonen.',['2♥ belooft een 6-kaart ♠.','2♥ is hooguit 7 pt.'],2)
k('zes2sa♠','2SA','4♥','3♥',['3♥','3♠','4♦','4♥'],lambda h:h.S==6 and 8<=h.p<=11 and h.q[1]<5,'6-kaart ♠ met 8+ pt.: transfer op 4-niveau.','Met een 6-kaart ♠ en 8+ pt. bied je altijd 4♥, zodat partner je sleminteresse kent.',['3♥ toont een 5-kaart ♥.','3♥ is hooguit 3 pt.'],2)
k('zes2sa♥','2SA','4♦','3♦',['3♦','3♥','4♦','4♥'],lambda h:h.H==6 and 8<=h.p<=11 and h.q[1]<5,'6-kaart ♥ met 8+ pt.: transfer op 4-niveau.','Met een 6-kaart ♥ en 8+ pt. bied je altijd 4♦, zodat partner je sleminteresse kent.',['3♦ toont lange ♦.','3♦ is hooguit 3 pt.'],2)
k('vlak2sa','2SA','3♣','3SA',['pas','3♣','3♦','3SA'],lambda h:no4(h) and h.bal and max(h.l)<5 and 5<=h.p<=9,'Vlakke hand met 5-9 pt.: via 3♣ naar 3SA.','3SA toont een 5-kaart ♠ met een 4-kaart ♥.',['3SA is vanaf 10 pt.','3SA vraagt partner om naar slem te gaan.'])
# ---- partner opent 1 in een kleur
for M in '♥♠':
  k('walsh'+M,'1♣','1'+M,'1♦',['1♦','1'+M,'2♦','1SA'],lambda h,M=M:h.n(M)==4 and h.n(O[M])<4 and h.D==5 and 7<=h.p<=11 and h.C<5,f'Onder 12 pt. gaat de 4-kaart {M} voor je langere ♦.','1♦ ontkent onder 12 pt. een 4-kaart hoog.',['1♦ belooft een 6-kaart ♦.','1♦ is hooguit 5 pt.'],2)
  k('walshgf'+M,'1♣','1♦','1'+M,['1♦','1'+M,'2♦','3SA'],lambda h,M=M:h.n(M)==4 and h.n(O[M])<4 and h.D==5 and 12<=h.p<=15 and h.C<5,f'12+ pt. met 5+ krt. ♦ en een 4-kaart {M}: 1♦, mancheforcing.',f'Vanaf 12 pt. bied je eerst je langere ♦ en pas daarna je {M}.',[f'1{M} ontkent een 4-kaart ♦.',f'1{M} belooft een 5-kaart {M}.'],2)
  T=lambda h,M=M:ronde3.tel(h,M,5)
  for m in '♣♦':
    k(f'herw{M}{m}','1'+M,'2'+m,'2'+M,['2♣','2♦','2'+M,'3'+M],lambda h,M=M,T=T:h.n(M)>=3 and h.p<=10 and 11<=T(h)<=12,lambda h,M=M,m=m,T=T:f'Na herwaardering heb je {T(h)} pt.: eerst 2{m} en daarna 3{M}.',lambda h,M=M,T=T:f'Je hebt steun, dus je herwaardeert meteen. Met {T(h)} pt. ben je te sterk voor 2{M}.',[f'2{M} belooft een 4-kaart {M}.',f'2{M} is hooguit 5 pt.'],1)
    k(f'invit{M}{m}','1'+M,'2'+m,'3'+M,['2♣','2♦','2'+M,'3'+M],lambda h,M=M,T=T:h.n(M)==4 and 11<=T(h)<=12 and h.p>=9,lambda h,M=M,m=m,T=T:f'Na herwaardering heb je {T(h)} pt.: eerst 2{m} en daarna 3{M}.',f'3{M} meteen is zwak, 0-5 pt.',[f'3{M} meteen is mancheforcing.',f'3{M} belooft een 5-kaart {M}.'],1)
k('eensa','1♠','1SA','2♥',['pas','1SA','2♥','3♥'],lambda h:h.H==5 and h.S<3 and 6<=h.p<=9,'6-10 pt. zonder steun in ♠: 1SA.','2♥ is vanaf 10 pt.',['2♥ belooft een 6-kaart ♥.','2♥ toont steun in ♠.'])
# ---- openaar
k('reverse','1♦ > 1♠','2♥','3♦',['2♣','2♦','2♥','3♦'],lambda h:h.D==5 and h.H==4 and 16<=h.p<=17 and h.S<3,'16-19 pt. met een langere ♦ en een 4-kaart ♥: reverse.','3♦ belooft een 6-kaart ♦.',['3♦ is hooguit 14 pt.','3♦ is mancheforcing.'])
k('reversez','1♦ > 1♠','2♥','2♣',['2♣','2♦','2♥','2SA'],lambda h:h.D==5 and h.H==4 and h.C==3 and 16<=h.p<=19,'16-19 pt. met een langere ♦ en een 4-kaart ♥: reverse.','2♣ belooft een 4-kaart ♣.',['2♣ is vanaf 18 pt.','2♣ ontkent een 5-kaart ♦.'])
for M in '♥♠':
  U=lambda h,M=M:ronde3.tel(h,M,3)
  for m in '♣♦':
    k(f'trialp{M}{m}',f'1{M} > 2{M}','3'+m,'pas',['pas','3'+m,'3'+M,'4'+M],lambda h,U=U,M=M:12<=h.p<=13 and 15<=U(h)<=17,lambda h,U=U,m=m:f'Na herwaardering heb je {U(h)} pt.: een trial bid in ♣ of ♦ waar je hulp nodig hebt, dus 3{m}.'.replace(' in ♣ of ♦ waar je hulp nodig hebt',f' in {m}, waar je hulp nodig hebt'),lambda h,U=U:f'Na herwaardering heb je {U(h)} pt. Passen doe je met 13.',[f'2{M} is forcing, dus passen mag hier nooit.',f'Passen mag alleen met een 6-kaart {M}.'],1,None,None,f'1{M} > 2{M} > pas')
    k(f'trialm{M}{m}',f'1{M} > 2{M}','3'+m,'4'+M,['pas','3'+m,'3'+M,'4'+M],lambda h,U=U:h.p>=14 and 16<=U(h)<=17,lambda h,U=U,m=m:f'Na herwaardering heb je {U(h)} pt.: een trial bid in {m}, waar je hulp nodig hebt.',f'4{M} bied je meteen vanaf 18 pt. na herwaardering.',[f'4{M} belooft een 6-kaart {M}.',f'Openaar mag hier nog niet herwaarderen.'],1)
# ---- zij bieden tussen
k('leb♥','1♥ > (2♠)','2SA','3♥',['pas','dbl','2SA','3♥'],lambda h:h.H==3 and h.S<4 and 7<=h.p and hwd(h)<=11,'Steun met 6-11 pt.: via 2SA (Lebensohl) en daarna 3♥.','3♥ meteen is 12+ pt. en mancheforcing.',['3♥ meteen is zwak, 0-5 pt.','3♥ meteen belooft een 5-kaart ♥.'])
for m in '♣♦':
  k('nf♠'+m,f'1{m} > (2♥)','2♠','3♠',['pas','2♠','2SA','3♠'],lambda h:h.S==5 and 8<=h.p<=11,'5-kaart ♠ met 6-11 pt.: 2♠, niet forcing.','3♠ is 12+ pt. en mancheforcing.',['3♠ is zwak, 0-5 pt.','3♠ belooft een 6-kaart.'],2)
k('eerstdbl','1♥ > (2♣)','dbl','2♠',['pas','dbl','2♠','3♣'],lambda h:h.S==5 and h.H<3 and 12<=h.p<=15,'12+ pt. met een eigen 5-kaart en geen steun: eerst doublet, daarna ♠.','2♠ meteen is 8-11 pt. en niet forcing.',['2♠ meteen is mancheforcing.','2♠ meteen toont steun in ♥.'])
for M,x in(('♥','♣'),('♠','♦')):
  T=lambda h,M=M:ronde3.tel(h,M,5)
  k('cue'+M,f'1{M} > (2{x})','3'+x,'3'+M,['2'+M,'2SA','3'+x,'3'+M],lambda h,M=M,T=T:h.n(M)>=3 and 11<=T(h)<=12,lambda h,M=M,T=T:f'Na herwaardering heb je {T(h)} pt. met steun: hun kleur bieden is de uitnodiging.',f'3{M} is hier zwak, 0-5 pt.',[f'3{M} is hier mancheforcing.',f'3{M} mag niet meer na een tussenbod.'],2)
# ---- zij openen
k('muider','(1SA sterk)','2♠','2♦',['pas','2♣','2♦','2♠'],lambda h:h.S==5 and h.H<4 and max(h.D,h.C)>=4 and 10<=h.p<=14,'5-kaart ♠ met een 4+ kaart ♣ of ♦: 2♠ Muiderberg.','2♦ toont een 6-kaart ♥ of ♠.',['2♦ toont ♦ en een 4-kaart hoog.','2♦ toont ♥ én ♠.'])
k('muider2','(1SA sterk)','2♣','2♠',['pas','2♣','2♦','2♠'],lambda h:h.S==5 and h.H==4 and 10<=h.p<=14,'4+/4+ in ♥ en ♠: 2♣.','2♠ (Muiderberg) belooft een 4+ kaart ♣ of ♦ ernaast. Met beide hoge kleuren bied je 2♣.',['2♠ belooft een 6-kaart ♠.','2♠ is vanaf 16 pt.'])
k('lebdbl','(2♥) > dbl','2SA','3♣',['pas','2♠','2SA','3♣'],lambda h:h.C>=5 and h.S<4 and h.D<4 and 2<=h.p<=7,'0-7 pt. met ♣: via 2SA (Lebensohl). Partner biedt 3♣ en jij past.','3♣ meteen is 8-11 pt.',['3♣ meteen is mancheforcing.','3♣ meteen vraagt partner naar dekking in ♥.'])
# ---- Mag je passen? Per set: titel van wat je leert, en vier biedverlopen. Partner deed het laatste bod.
PAS=[
('sprong','Zwak of sterk na een tussenbod',['1♥ > 3♥','1♥ > (2♣) > 3♥','1♥ > (2♠) > 3♥','1♥ > (2♠) > 2SA > 3♣ > 3♥']),
('eigen♠','Een eigen kleur bieden',['1♣ > (1♥) > 1♠','1♣ > (2♥) > 2♠','1♣ > (2♥) > 3♠','1♣ > 2♠']),
('eigen♥','Een eigen kleur bieden',['1♦ > 1♥','1♦ > (1♠) > 2♥','1♦ > (2♠) > 3♥','1♦ > 2♥']),
('tweeweg','Na 1SA van openaar',['1♦ > 1♥ > 1SA > 2♣','1♦ > 1♥ > 1SA > 2♦','1♦ > 1♥ > 1SA > 2♥','1♦ > 1♥ > 1SA > 2♣ > 2♦ > 2♥']),
('tweeweg2','Diep na 1SA van openaar',['1♣ > 1♠ > 1SA > 2♦ > 2SA > 3♠','1♣ > 1♠ > 1SA > 2♦ > 2SA > 3SA','1♣ > 1♠ > 1SA > 2♣ > 2♦ > 3♣','1♣ > 1♠ > 1SA > 2♦ > 2SA > 3♣']),
('tweeweg3','Uitnodiging of mancheforcing',['1♦ > 1♠ > 1SA > 2♣ > 2♦ > 2♠','1♦ > 1♠ > 1SA > 2♦ > 2♠','1♦ > 1♠ > 1SA > 2♣ > 2♦','1♦ > 1♠ > 1SA > 2♣ > 2♦ > 2SA']),
('tweede','De tweede kleur van openaar',['1♦ > 1♠ > 2♥','1♦ > 1♠ > 2♣','1♥ > 1♠ > 2♦','1♥ > 1♠ > 3♦']),
('spring','Sprongen van openaar',['1♣ > 1♥ > 2♠','1♣ > 1♥ > 3♣','1♣ > 1♥ > 3♥','1♣ > 1♥ > 2SA']),
('tweesa','2SA in vier gedaanten',['1♥ > 2SA','1♥ > 2♥ > 2SA','1♥ > (2♣) > 2SA','1♥ > (2♠) > 2SA']),
('tweesa2','Nog vier keer 2SA',['1SA > 2SA','1♣ > 2SA','2♥ > 2SA','1♣ > 1♠ > 2SA']),
('hunkleur','Hun kleur of een eigen kleur',['1♥ > (2♣) > 3♣','1♥ > (2♦) > 3♣','1♥ > 3♣','1♥ > 2♣']),
('hunkleur2','Bieden na hun 2♦',['1♠ > (2♦) > 3♦','1♠ > (2♦) > 3♣','1♠ > (2♦) > 3♠','1♠ > (2♦) > dbl']),
('stay','Openaar antwoordt op je vraag',['1SA > 2♣ > 2♦','1SA > 2♣ > 3♣','1SA > 2♣ > 3♥','1SA > 3♣ > 3♦']),
('driehoog','3♥ na onze 1SA',['1SA > 2♦ > 2♥ > 3♥','1SA > 2♣ > 2♥ > 3♥','1SA > 3♣ > 3♦ > 3♥','1SA > 3♥']),
('transfer','Transfers en wat erna komt',['1SA > 2♠','1SA > 2♠ > 2SA > 3♣','1SA > 3♣','1SA > 2♥ > 2♠ > 3♠']),
('zwaktwee','Na onze zwakke 2',['2♥ > 3♠','2♠ > 3♥','2♥ > 3♥','2♠ > 2SA']),
('zwakklaver','Na onze 2♣',['2♣ > 2♠','2♣ > 2SA','2♣ > 3♦','2♣ > 2♦']),
('trial','Verder na steun',['1♠ > 2♠ > 3♣','1♠ > 2♠ > 3♠','1♥ > 2♥ > 2♠','1♠ > 3♣']),
('inverted','Inverted minors en wat erna komt',['1♣ > 2♣ > 2♥','1♣ > 2♣ > 2SA','1♣ > 2♣ > 3♣','1♣ > 2♣ > 3♥']),
('steunlaag','Steun in ♦',['1♦ > 2♦','1♦ > (1♠) > 2♦','1♦ > (2♠) > 3♦','1♦ > 3♦']),
('volg','Partner antwoordt op je volgbod',['(1♦) > 1♠ > 2♦','(1♦) > 1♠ > 2♥','(1♦) > 1♠ > 2♠','(1♦) > dbl > 2♦']),
('lebdbl','Partner antwoordt op je doublet',['(2♥) > dbl > 2SA','(2♥) > dbl > 3♣','(2♥) > dbl > 3♥','(2♥) > dbl > 2SA > 3♣ > 3SA']),
('leb1sa','Zij storen onze 1SA',['1SA > (2♥) > 2♠','1SA > (2♥) > 3♠','1SA > (2♥) > 2SA','1SA > (2♥) > 2SA > 3♣ > 3♠']),
('dubbel','Welk doublet is het?',['1♣ > (1♠) > dbl','1♥ > (1SA) > dbl','1SA > (2♠) > dbl','1♥ > (2♣) > dbl']),
('dubbel2','Welk doublet is het nu?',['1♣ > 1♥ > (1♠) > dbl','1SA > (2♣) > dbl','(1♣) > dbl','(1SA sterk) > dbl']),
('onssa','Wij bieden na hun 1SA of 2 in een kleur',['(1SA sterk) > 2♦','(1SA sterk) > 2♠','(2♥) > 3♦','(2♥) > 4♦']),
]
def plekvan(kk):
  p=partij.afs(kk);return p if p in SYS else kk
def controle(q,h,t):
  r=besloten.openen(h,q['kw'] or 0) if q['na']=='' else bank.een(q['na'],h)
  if q['kw'] is None and q['na']=='' and besloten.openen(h,1)!=r: return False
  return r==q['b']
def bouw():
  uit=[];gez=set()
  for q in KIES:
    n=0
    for _ in range(3000000):
      h=deal()
      if not q['f'](h) or tuple(h.h) in gez or not controle(q,h,None): continue
      gez.add(tuple(h.h));t=lambda x:x(h) if callable(x) else x
      pb=plekvan(q['pb'] or (q['na']+' > ' if q['na'] else '')+q['b']);pv=plekvan(q['pv'] or (q['na']+' > ' if q['na'] else '')+q['v'])
      rang=lambda b:(-2 if b=='pas' else -1 if b=='dbl' else int(b[0])*5+['♣','♦','♥','♠','SA'].index(b[1:]))
      assert q['b'] in q['o'] and q['v'] in q['o'] and len(set(q['o']))==4,q['id']
      assert pb in SYS and pv in SYS,(q['id'],pb if pb not in SYS else pv)
      uit.append({'id':f"k:{q['id']}:{'.'.join(h.h)}",'na':q['na'],'h':h.h,'bod':q['b'],'v':q['v'],'o':sorted(q['o'],key=rang),**({'bij':'Je bent niet kwetsbaar.' if q['kw']==0 else 'Je bent kwetsbaar.'} if q['kw'] is not None else {}),
        'waarom':t(q['w']),'goed':t(q['g']),'fout':q['x'],'pb':pb,'pv':pv,'mb':partij.merk(pb),'mv':partij.merk(pv)})
      n+=1
      if n==q['n']: break
    if n<q['n']: raise SystemExit(f"te weinig handen voor {q['id']}: {n}")
  ps=[]
  for id,t,l in PAS:
    rij=[]
    for kk in l:
      p=plekvan(kk);r=SYS[p];assert r.get('pas') in('Ja','Nee') and not r.get('vs') and not r.get('voorstel') and not r.get('vraag'),(kk,p,r)
      rij.append({'k':kk,'p':p,'ja':int(r['pas']=='Ja'),'m':partij.merk(p)})
    assert len(l)==4 and 0<sum(x['ja'] for x in rij)<4,(id,[x['ja'] for x in rij])
    ps.append({'id':'p:'+id,'t':t,'r':rij})
  return {'kies':uit,'pas':ps}
if __name__=='__main__':
  U=bouw()
  # NAGEKEKEN: de afspraken zoals ze luidden toen de redenen hierboven zijn nagelezen. Verandert er een, lees de redenen dan na en bevestig met: python3 expert.py -ok
  nu={p:SYS[p]['pt']+'|'+SYS[p]['tekst']+'|'+str(SYS[p].get('pas')) for p in sorted({q[x] for q in U['kies'] for x in('pb','pv')}|{r['p'] for s in U['pas'] for r in s['r']})}
  if '-ok' in sys.argv: json.dump(nu,open('expert-nagekeken.json','w'),ensure_ascii=False,indent=0)
  try: oud=json.load(open('expert-nagekeken.json'))
  except FileNotFoundError: oud={}
  if (w:=[p for p in nu if oud.get(p)!=nu[p]]): raise SystemExit('Deze afspraken zijn veranderd. Lees de Expert-vragen erover na en bevestig met: python3 expert.py -ok\n'+'\n'.join(f'{p}\n  was: {oud.get(p)}\n  nu:  {nu[p]}' for p in w))
  json.dump(U,open('expert.json','w'),ensure_ascii=False,separators=(',',':'))
  print(len(U['kies']),'keer Kies en verklaar,',len(U['pas']),'keer Mag je passen?, met',sum(x['ja'] for s in U['pas'] for x in s['r']),'keer ja van',4*len(U['pas']))
