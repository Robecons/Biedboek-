import json,random,re,sys,time
random.seed(20261225)
SU='♠♥♦♣';RK='AHVBT98765432';HP=dict(A=4,H=3,V=2,B=1)
REC={((r['na']),r['bod']):r for r in json.load(open('biedsysteem.json'))}
DECK=[(s,k) for s in range(4) for k in RK]
class Hd:
  def __init__(s,h):
    s.h=h;s.l=[len(x) for x in h];s.S,s.H,s.D,s.C=s.l;s.p=sum(HP.get(k,0) for x in h for k in x)
    q=sorted(s.l,reverse=True);s.q=q;s.bal=q[3]>=2 and q[2]>=3 and q[0]<=5
  @property
  def r20(s): return r20n(s)>=20
  def n(s,x): return s.l[SU.index(x)]
  def k(s,x): return s.h[SU.index(x)]
  def st(s,x):
    k=s.k(x);return 'A' in k or('H' in k and len(k)>1) or('V' in k and len(k)>2)
  def nost(s,x):   # duidelijk geen dekking (Bxxx is een twijfelgeval)
    return not s.st(x) and not(len(s.k(x))>3 and 'B' in s.k(x))
# De afspraken van 28 december 2026 (zie ronde1.py). Pas aan na het trekken van alle oudere vragen, zodat die hun sleutel houden
DEC28=False
# biedingen waarvan de oude handen nog volgens de vorige afspraak zijn getrokken: ronde1.py verbetert en controleert die
LATER={*[(f'1{m}{x}','2'+M) for m in '♣♦' for x in('',' > (dbl)') for M in '♥♠'],('1♥ > (2♦)','2♠'),('1♥ > (2♦)','3♣'),('2SA > 3♠ > 4♣','pas')}
RONDE2=False   # de tweede ronde van 28 december 2026, zie ronde2.py
RONDE3=False   # de besluiten van 29 december 2026, zie ronde3.py
RONDE4=False   # de vierde ronde van 29 december 2026, zie ronde4.py
RONDE5=False   # partner na (1x) - dbl - (2x), zie ronde5.py
RONDE6=False   # een kale H, V of B telt één punt minder bij de regel van 20, zie ronde6.py
RONDE8=False   # een doubleton heer-vrouw, heer-boer of vrouw-boer krijgt bij herwaarderen geen extra punt, zie ronde8.py
kaal=lambda h:sum(k in('H','V','B') for k in h.h)
r20n=lambda h:h.p+h.q[0]+h.q[1]-(kaal(h) if RONDE6 else 0)   # de telling voor de regel van 20
zes=lambda h:h.q==[6,3,2,2] and max(h.S,h.H)<=3   # 6-3-2-2 met een 6 krt. ♣/♦ is sinds ronde 2 een SA-verdeling
def deal():
  c=random.sample(DECK,13);h=[[],[],[],[]]
  for s,k in c:h[s].append(k)
  return Hd([''.join(sorted(x,key=RK.index)) for x in h])
P={}
def pos(na,pre,*rs): P[na]=(pre or(lambda h:True),rs)
O={'♥':'♠','♠':'♥'}
ANY=lambda h:True
# ---------- openaarshanden
def sa1(h): return 14<=h.p<=17 and (h.bal and not(max(h.S,h.H)>=5 and min(h.S,h.H)>=4) or RONDE2 and zes(h))
sa2=lambda h:20<=h.p<=22 and (h.bal and not(max(h.S,h.H)>=5 and min(h.S,h.H)>=4) or RONDE2 and zes(h))
# ---------- na 1SA
R1=lambda h:h.p<=14 and sum(x>=5 for x in h.l)<=1 and max(h.l)<=7
M4=lambda h:max(h.S,h.H)==4
no4=lambda h:max(h.S,h.H)<4
g41=lambda h:h.C==1 and h.S==h.H==h.D==4
pos('1SA',R1,
 ('2♣',lambda h:M4(h) and 8<=h.p<=9,'Een vierkaart hoog en 8-9 pt.: Stayman. Vanaf 10 pt. zou je 3♣ bieden.'),
 ('2♣',lambda h:no4(h) and h.p==9 and max(h.D,h.C)<6,'Geen vierkaart hoog, wel 9 pt.: inviteren gaat via 2♣ en daarna 2SA.'),
 ('2♣',lambda h:g41(h) and h.p<8,'Zwakke 4-4-4-1: Garbage Stayman. Je past op elk antwoord op 2-niveau.'),
 ('2♣',lambda h:sorted((h.S,h.H))==[4,5] and h.p<=8,'5-4 in de hoge kleuren en te zwak voor de manche: eerst 2♣, daarna eventueel je vijfkaart.'),
 ('2♦',lambda h:h.H>=5 and h.S<4,'Een 5+ krt. ♥: Jacoby. Je biedt de kleur eronder, met elke kracht.'),
 ('2♥',lambda h:h.S>=5 and h.H<4,'Een 5+ krt. ♠: Jacoby. Je biedt de kleur eronder, met elke kracht.'),
 ('2♠',lambda h:h.C>=6 and h.p<=7 and no4(h),'Zwak met een 6 krt. ♣: transfer. Je speelt liever in ♣ dan in SA.'),
 ('2SA',lambda h:h.D>=6 and h.p<=7 and no4(h),'Zwak met een 6 krt. ♦: 2SA is de transfer voor ♦.'),
 ('3♣',lambda h:M4(h) and h.p>=10 and max(h.l)<6,'Een vierkaart hoog en 10+ pt.: altijd Niemeijer. 2♣ is hooguit 9 pt.'),
 ('3♦',lambda h:h.H==5 and h.S==4 and h.p>=10,'5 krt. ♥ met 4 krt. ♠ en manchekracht: 3♦, daarna 3SA om de 5-4 te tonen.'),
 ('3♥',lambda h:h.S==5 and h.H==4 and h.p>=10,'5 krt. ♠ met 4 krt. ♥ en manchekracht: 3♥, daarna 3SA om de 5-4 te tonen.'),
 ('3SA',lambda h:no4(h) and h.p>=11 and max(h.l)<6,'Manchekracht zonder vierkaart hoog: gewoon 3SA.'),
 ('pas',lambda h:h.p<=7 and max(h.S,h.H)<5 and max(h.D,h.C)<6 and not(h.q==[4,4,4,1]) and not(h.S==h.H==4),'Te zwak om iets te vragen en geen lange kleur: passen.'))
pos('1SA > 2♣',sa1,
 ('3♣',lambda h:h.H==5 and h.p<=15,'5 krt. ♥ met 14-15 pt.: 3♣.'),('3♥',lambda h:h.H==5 and h.p>=16,'5 krt. ♥ met 16-17 pt.: 3♥.'),
 ('3♦',lambda h:h.S==5 and h.p<=15,'5 krt. ♠ met 14-15 pt.: 3♦.'),('3♠',lambda h:h.S==5 and h.p>=16,'5 krt. ♠ met 16-17 pt.: 3♠.'),
 ('2♥',lambda h:h.H==4,'4 krt. ♥. Heb je er ook 4 krt. ♠ bij, dan bied je toch eerst 2♥.'),('2♠',lambda h:h.S==4 and h.H<4,'4 krt. ♠ en geen 4 krt. ♥.'),
 ('2♦',lambda h:no4(h),'Geen vierkaart hoog: 2♦.'))
bid2k=lambda h:(M4(h) and 8<=h.p<=9) or (no4(h) and h.p==9 and max(h.D,h.C)<6) or (g41(h) and h.p<8) or (sorted((h.S,h.H))==[4,5] and h.p<=8)
pos('1SA > 2♣ > 2♦',bid2k,
 ('pas',lambda h:g41(h) and h.p<8,'Zwakke 4-4-4-1: je was alleen op de vlucht uit 1SA, dus je past.'),
 ('2♥',lambda h:h.H==5 and h.S==4 and h.p<=7,'Zwak met 5 krt. ♥: om te spelen.'),('2♠',lambda h:h.S==5 and h.H==4 and h.p<=7,'Zwak met 5 krt. ♠: om te spelen.'),
 ('3♥',lambda h:h.H==5 and h.S==4 and h.p==8,'8-9 pt. met 5 krt. ♥: inviterend.'),('3♠',lambda h:h.S==5 and h.H==4 and h.p==8,'8-9 pt. met 5 krt. ♠: inviterend.'),
 ('2SA',lambda h:max(h.S,h.H)<5 and h.p>=8,'8-9 pt. en geen fit gevonden: inviteren met 2SA.'))
pos('1SA > 2♣ > 2♥',bid2k,
 ('pas',lambda h:h.p<8,'Zwak: 2♥ is een prima eindstation.'),('3♥',lambda h:h.H>=4 and h.p>=8,'Fit in ♥ met 8-9 pt.: inviteren.'),
 ('2♠',lambda h:h.S==4 and h.H<4 and h.p>=8,'Geen fit in ♥, wel 4 krt. ♠ met 8-9 pt.: 2♠ is inviterend.'),
 ('2SA',lambda h:no4(h) and h.p>=8,'Geen fit in ♥ en geen 4 krt. ♠: inviteren met 2SA.'))
pos('1SA > 2♣ > 2♠',bid2k,
 ('pas',lambda h:h.p<8,'Zwak: 2♠ is een prima eindstation.'),('3♠',lambda h:h.S>=4 and h.p>=8,'Fit in ♠ met 8-9 pt.: inviteren.'),
 ('2SA',lambda h:h.S<4 and h.p>=8,'Geen fit in ♠: inviteren met 2SA.'))
low=lambda h:h.p<=15;hi=lambda h:h.p==17
for x,f in(('♦',no4),('♥',lambda h:h.H==4),('♠',lambda h:h.S==4 and h.H<4)):
  pos(f'1SA > 2♣ > 2{x} > 2SA',lambda h,f=f:sa1(h) and f(h),('pas',low,'Partner inviteert met 8-9 pt. Met 14-16 pt. neem je dat niet aan.'),('3SA',hi,'Partner inviteert met 8-9 pt. Met 16 goede of 17 pt. bied je de manche.'))
pos('1SA > 2♣ > 2♥ > 2♠',lambda h:sa1(h) and h.H==4,
 ('pas',lambda h:h.S==4 and low(h),'4 krt. ♠ mee, maar minimum: passen op de fit.'),('4♠',lambda h:h.S==4 and hi(h),'4 krt. ♠ mee en maximum: de manche in ♠.'),
 ('2SA',lambda h:h.S<4 and low(h),'Geen 4 krt. ♠ en minimum: 2SA.'),('3SA',lambda h:h.S<4 and hi(h),'Geen 4 krt. ♠ maar wel maximum: 3SA.'))
for t,M in(('2♦','♥'),('2♥','♠')):
  pos(f'1SA > {t}',sa1,(f'3{M}',lambda h,M=M:h.n(M)==4 and h.p==17,f'4 krt. {M} en 17 pt.: met een sprong laat je de mooie steun zien.'),(f'2{M}',lambda h,M=M:not(h.n(M)==4 and h.p==17),f'Gewoon de transfer aannemen. Springen doe je alleen met 4 krt. {M} én 17 pt.'))
  A=lambda h,M=M:R1(h) and 5<=h.n(M)<=6 and h.n(O[M])<4
  pos(f'1SA > {t} > 2{M}',A,
   ('pas',lambda h:h.p<=7,'0-7 pt.: de transfer was genoeg, je past.'),
   ('2SA',lambda h,M=M:h.n(M)==5 and 8<=h.p<=9,f'5 krt. {M} en 8-9 pt.: inviteren.'),
   ('3SA',lambda h,M=M:h.n(M)==5 and h.p>=10,f'5 krt. {M} en 10-14 pt.: 3SA.'),
   (f'3{M}',lambda h,M=M:h.n(M)==6 and 8<=h.p<=9,f'6 krt. {M} en 8-9 pt.: inviteren in je eigen kleur.'),
   (f'4{M}',lambda h,M=M:h.n(M)==6 and h.p>=10,f'6 krt. {M} en 10+ pt.: partner heeft minstens 2 kaarten mee, dus de manche.'))
top=lambda h,s:h.n(s)>=3 and bool(set(h.k(s))&set('AHV'))
pos('1SA > 2♠',sa1,('2SA',lambda h:top(h,'♣'),'3+ krt. ♣ met minstens de vrouw: je toont goede steun.'),('3♣',lambda h:not top(h,'♣'),'Te weinig ♣, of geen vrouw of hoger in ♣: gewoon 3♣.'))
pos('1SA > 2SA',sa1,('3♣',lambda h:top(h,'♦'),'3+ krt. ♦ met minstens de vrouw: met 3♣ toon je goede steun.'),('3♦',lambda h:not top(h,'♦'),'Te weinig ♦, of geen vrouw of hoger in ♦: gewoon 3♦.'))
for o,f in(('1SA',sa1),('2SA',sa2)):
  pos(o+' > 3♣',f,('3♥',lambda h:h.H==5,'5 krt. ♥: die toon je meteen.'),('3♠',lambda h:h.S==5,'5 krt. ♠: die toon je meteen.'),('3♦',lambda h:M4(h),'Geen 5 krt. hoog, wel minstens één 4 krt. hoog.'),('3SA',no4,'Geen 4 of 5 krt. hoog.'))
  pos(o+' > 3♣ > 3♦',(lambda h:R1(h) and h.p>=10 and M4(h) and max(h.l)<6) if o=='1SA' else (lambda h:5<=h.p<=9 and max(h.S,h.H)<5 and max(h.l)<(7 if DEC28 and h.p<=7 else 6)),
   ('3♥',lambda h:h.S==4 and h.H<4,'Je hebt 4 krt. ♠. Je biedt de kleur die je níet hebt, dus 3♥.'),('3♠',lambda h:h.H==4 and h.S<4,'Je hebt 4 krt. ♥. Je biedt de kleur die je níet hebt, dus 3♠.'),
   ('4♦',lambda h:h.S==h.H==4,'Allebei de hoge kleuren: partner mag kiezen.'),('3SA',no4,'Geen vierkaart hoog: 3SA.'))
W2=lambda h:h.p<=9 and sum(x>=5 for x in h.l)<=1
# Na 2SA met een 6 krt. en 8+ pt.: transfer op 4-niveau (besloten op 26 december 2026). Pas na het trekken van de handen, zie nakijken()
slem6=lambda h:NAKIJK and max(h.l)>=6 and h.p>=8
def slemtransfers():
  e=P['2SA'];P['2SA']=(e[0],e[1]+tuple((b,lambda h,s=s:h.n(s)==6 and h.p>=8 and all(h.n(x)<4 for x in '♠♥' if x!=s),f'6 krt. {s} en 8+ pt.: sleminteresse. Met {b} laat je openaar {s} zien.') for b,s in(('4♣','♦'),('4♦','♥'),('4♥','♠'))))
pos('2SA',W2,
 ('pas',lambda h:h.p<=4 and max(h.S,h.H)<5 and max(h.D,h.C)<6,'0-4 pt. zonder lange kleur: passen.'),
 ('3♣',lambda h:h.p>=5 and max(h.S,h.H)<5 and max(h.D,h.C)<(7 if DEC28 and h.p<=7 else 6),'5-9 pt. zonder 5 krt. hoog: via 3♣. Direct 3SA zou 5 krt. ♠ en 4 krt. ♥ tonen.'),
 ('3♦',lambda h:h.H>=5 and h.S<4 and not slem6(h),'5+ krt. ♥: Jacoby op 3-niveau, met elke kracht.'),('3♥',lambda h:h.S>=5 and h.H<4 and not slem6(h),'5+ krt. ♠: Jacoby op 3-niveau, met elke kracht.'),
 ('3♠',lambda h:h.p<=4 and max(h.D,h.C)>=6 and no4(h),'0-4 pt. met een 6 krt. ♣ of ♦: partner biedt 4♣, jij past of corrigeert naar 4♦.'),
 ('3SA',lambda h:h.S==5 and h.H==4 and h.p>=5,'Precies 5 krt. ♠ en 4 krt. ♥ met 5-9 pt.'))
pos('2SA > 3♠ > 4♣',lambda h:h.p<=4 and max(h.D,h.C)>=6 and no4(h),('pas',lambda h:h.C>=6,'♣ is je lange kleur: passen.'),('4♦',lambda h:h.D>=6,'♦ is je lange kleur: corrigeren.'))
pos('2SA > 3♦',sa2,('4♥',lambda h:h.H==4 and h.p==22,'4 krt. ♥ en 22 pt.: sprong.'),('3♥',lambda h:not(h.H==4 and h.p==22),'Gewoon de transfer aannemen.'))
# ---------- 1 laag
def r1m(m):
  o='♦' if m=='♣' else '♣'
  L=[('1♥',lambda h:(4<=h.H<=5 or DEC28 and h.H>=6 and h.p>=11) and h.S<4 and h.p>=6 and not(h.p>=12 and h.n(o)>=5),lambda h:'4+ krt. ♥ en 6+ pt.'+(' De sprong naar 2♥ is hooguit 10 pt.' if h.H>=6 else ' Je ♦ zijn langer, maar onder 12 pt. gaat de hoge kleur voor (Walsh).' if m=='♣' and h.D>h.H else ' Een hoge kleur gaat voor steun in '+m+' of SA.')),
     ('1♠',lambda h:(4<=h.S<=5 or DEC28 and h.S>=6 and h.p>=11) and h.H<4 and h.p>=6 and not(h.p>=12 and h.n(o)>=5),lambda h:'4+ krt. ♠ en 6+ pt.'+(' De sprong naar 2♠ is hooguit 10 pt.' if h.S>=6 else ' Je ♦ zijn langer, maar onder 12 pt. gaat de hoge kleur voor (Walsh).' if m=='♣' and h.D>h.S else ' Een hoge kleur gaat voor steun in '+m+' of SA.')),
     ('2♥',lambda h:h.H>=6 and h.S<4 and 6<=h.p<=(10 if DEC28 else 11),'6 krt. ♥ en 6-10 pt.: sprong.'),('2♠',lambda h:h.S>=6 and h.H<4 and 6<=h.p<=(10 if DEC28 else 11),'6 krt. ♠ en 6-10 pt.: sprong.')]
  if m=='♣': L+=[
     ('1♦',lambda h:no4(h) and 6<=h.p<=10 and 4<=h.D<=5 and h.C<4,'Geen vierkaart hoog en minder dan 12 pt.: 1♦.'),
     ('1♦',lambda h:h.p>=12 and h.D>=5 and max(h.S,h.H)==4 and min(h.S,h.H)<4,'12+ pt., 5+ krt. ♦ en een vierkaart hoog: mancheforcing beginnen met 1♦.'),
     ('1♦',lambda h:h.p>=16 and no4(h),'16+ pt. zonder vierkaart hoog: 1♦, mancheforcing.'),
     ('2♦',lambda h:h.D>=6 and no4(h) and 6<=h.p<=11,'6 krt. ♦ en 6-11 pt.: sprong.'),
     ('1SA',lambda h:no4(h) and h.C>=4 and 6<=h.p<=10,'4+ krt. ♣, geen vierkaart hoog en 6-10 pt.: 1SA.'),
     ('2♣',lambda h:no4(h) and h.D<4 and h.C>=5 and 11<=h.p<=12,'5+ krt. ♣ en 11-12 pt.: de enkele verhoging is de sterke.'),
     ('3♣',lambda h:no4(h) and h.C>=5 and h.p<=5,'5+ krt. ♣ en 0-5 pt.: de sprong is de zwakke.'),
     ('2SA',lambda h:no4(h) and h.bal and h.C<=4 and h.D<=4 and h.p==12,'Evenwichtig, 11-12 pt. en geen vierkaart hoog.'),
     ('3SA',lambda h:no4(h) and h.bal and h.C<=4 and h.D<=4 and 13<=h.p<=15,'Evenwichtig, 13-15 pt. en geen vierkaart hoog.')]
  else: L+=[
     ('2♣',lambda h:h.C>=5 and no4(h) and h.D<4 and 10<=h.p<=15,'5+ krt. ♣, 10+ pt. en geen andere vierkaart.'),
     ('2♣',lambda h:h.C>=5 and h.p>=12 and max(h.S,h.H)==4 and min(h.S,h.H)<4,'12+ pt. met 5+ krt. ♣ en een vierkaart hoog: mancheforcing beginnen met 2♣.'),
     ('3♣',lambda h:h.C>=6 and no4(h) and 6<=h.p<=9,'6 krt. ♣ en 6-11 pt.: sprong.'),
     ('1SA',lambda h:no4(h) and h.C<=5 and 6<=h.p<=10,'6-10 pt. en geen vierkaart hoog. Ook met 4 krt. ♦ mee.'),
     ('2♦',lambda h:no4(h) and h.D>=4 and h.C<5 and 11<=h.p<=12,'4+ krt. ♦ en 11-12 pt.: de enkele verhoging is de sterke.'),
     ('3♦',lambda h:no4(h) and h.D>=4 and h.p<=5,'4+ krt. ♦ en 0-5 pt.: de sprong is de zwakke.'),
     ('2SA',lambda h:no4(h) and h.bal and h.D<4 and h.C<=4 and 11<=h.p<=12,'Evenwichtig, 11-12 pt., geen vierkaart hoog en geen ♦-steun.'),
     ('3SA',lambda h:no4(h) and h.bal and h.C<=4 and h.D<4 and 13<=h.p<=15,'Evenwichtig, 13-15 pt. en geen vierkaart hoog.')]
  return L
pos('1♣',lambda h:h.p<=18 and max(h.l)<=7,*r1m('♣'));pos('1♦',lambda h:h.p<=18 and max(h.l)<=7,*r1m('♦'))
o1k=lambda h:h.p>=12 and max(h.S,h.H)<=4 and h.C>=4 and h.C>h.D and not sa1(h)
o1r=lambda h:h.p>=12 and max(h.S,h.H)<=4 and h.D>=4 and (h.D>h.C or DEC28 and h.D==h.C) and not sa1(h)
sg=lambda h,s:h.n(s)<=1 and 14<=h.p<=15
def ss(x,no): return lambda h:h.st(x) and all(h.nost(y) for y in no) and min(h.l)>=2 and h.p<=15
pos('1♣ > 2♣',lambda h:o1k(h) and h.p<=15,
 ('2SA',lambda h:h.bal and h.p<=13 and h.st('♥') and h.st('♠'),'Gebalanceerd minimum met ♥ en ♠ allebei gestopt.'),
 ('2♦',lambda h:h.st('♦') and (h.nost('♥') or h.nost('♠')) and min(h.l)>=2,'Je hebt een ♦-stop, maar niet allebei de hoge kleuren gestopt.'),
 ('2♥',ss('♥','♦♠'),'Wel een ♥-stop, geen stop in ♦ en ♠.'),('2♠',ss('♠','♦♥'),'Wel een ♠-stop, geen stop in ♦ en ♥.'),
 *[('3'+s,(lambda h,s=s:sg(h,s)),f'14-15 pt. met een singleton of renonce {s}: splinter.') for s in '♦♥♠'])
pos('1♦ > 2♦',lambda h:o1r(h) and h.p<=15,
 ('2SA',lambda h:h.bal and h.p<=13 and h.st('♥') and h.st('♠'),'Gebalanceerd minimum met ♥ en ♠ allebei gestopt.'),
 ('2♥',lambda h:h.st('♥') and h.nost('♠') and min(h.l)>=2 and h.C<4,'Wel een ♥-stop, geen ♠-stop.'),('2♠',lambda h:h.st('♠') and h.nost('♥') and min(h.l)>=2 and h.C<4,'Wel een ♠-stop, geen ♥-stop.'),
 *[('3'+s,(lambda h,s=s:sg(h,s) and h.C<4),f'14-15 pt. met een singleton of renonce {s}: splinter.') for s in '♥♠'])
# ---------- 1 hoog
def relay(M,m):
  o=O[M];x='♦' if m=='♣' else '♣'
  return lambda h:h.n(m)>=4 and h.n(x)<4 and ((h.n(o)==4 and h.n(M)<3 and (10 if DEC28 else 11)<=h.p<=17) or (h.n(M)==3 and 11<=h.p<=12 and h.n(o)<4) or (h.n(M)>=3 and 16<=h.p<=19 and h.n(o)<4) or (h.n(m)>=6 and 12<=h.p<=17 and h.n(M)<3 and h.n(o)<4))
def rwhy(M,m):
  o=O[M]
  def w(h):
    if h.n(M)>=3: return f'Fit in {M} met {"11-12 pt.: eerst 2"+m+", later 3"+M if h.p<=12 else "16-19 pt.: eerst 2"+m+", later 4"+M}.'
    if h.n(o)==4: return f'4 krt. {m} en 4 krt. {o} met 10+ pt.: relay, op zoek naar een fit in {o}.'
    return f'6+ krt. {m} en 12+ pt.: eerst 2{m}, later herhaal je de kleur.'
  return w
for M in '♥♠':
  o=O[M];f=lambda h,M=M:h.n(M)
  L=[(f'2{M}',lambda h,M=M:h.n(M)>=3 and 6<=h.p<=10,f'3+ krt. {M} en 6-10 pt.: de enkele verhoging.'),
   (f'3{M}',lambda h,M=M:h.n(M)>=4 and h.p<=5,f'4+ krt. {M} en 0-5 pt.: preëmptief.'),
   (f'4{M}',lambda h,M=M:h.n(M)>=3 and 13<=h.p<=15,f'3+ krt. {M} en 13-15 pt.: direct de manche.'),
   (f'4{M}',lambda h,M=M:h.n(M)>=4 and 11<=h.p<=12,f'4+ krt. {M} en 11-12 pt.: direct de manche.'),
   ('2♣',relay(M,'♣'),rwhy(M,'♣')),('2♦',relay(M,'♦'),rwhy(M,'♦')),
   ('2SA',lambda h,M=M,o=o:h.n(M)<3 and h.n(o)<4 and 11<=h.p<=12 and h.bal,'Geen fit, evenwichtig en 11-12 pt.'),
   ('3SA',lambda h,M=M,o=o:h.n(M)<3 and h.n(o)<4 and 13<=h.p<=15 and h.bal,'Geen fit, evenwichtig en 13-15 pt.'),
   *[('3'+m,lambda h,M=M,o=o,m=m:h.n(M)<3 and h.n(o)<4 and h.n(m)>=6 and 8<=h.p<=11,f'6 krt. {m} en geen fit: sprong. Kwetsbaar heb je 8-11 pt. nodig.') for m in '♣♦']]
  if M=='♥': L+=[('1♠',lambda h:h.H<3 and h.S>=4 and 6<=h.p<=9,'4+ krt. ♠ en geen fit in ♥.'),('2♠',lambda h:h.H<3 and h.S>=5 and (10 if NAKIJK else 11)<=h.p<=15 and max(h.D,h.C)<5,'5+ krt. ♠, 10+ pt. en geen fit: sprong naar 2♠.'),('1SA',lambda h:h.H<3 and h.S<4 and max(h.D,h.C)<6 and 6<=h.p<=10,'6-10 pt., geen fit en geen 4 krt. ♠.')]
  else: L+=[('2♥',lambda h:h.S<3 and h.H>=5 and 10<=h.p<=15 and max(h.D,h.C)<5,'5 krt. ♥, 10+ pt. en geen fit in ♠.'),('1SA',lambda h:h.S<3 and h.H<=5 and max(h.D,h.C)<6 and 6<=h.p<=10 and not(DEC28 and h.p==10 and h.H==4),'6-10 pt. en geen fit in ♠.')]
  pos('1'+M,lambda h:max(h.l)<=7,*L)
def los(k):
  n=min(3,len(k));t=set(k[:3]) if len(k)>=3 else set(k)
  if n>=3: return 3-len(t&set('AHV'))
  if n==2: return 2-len(t&set('AH'))
  return 0 if k in('','A') else 1
verlies=lambda h:sum(los(k) for k in h.h)   # verliezers in de hele hand; de Wereldconventie vraagt er hoogstens 5
# herwaarderen met steun: doubleton 1, singleton 2, renonce 3
# sinds ronde 6 telt bij een kale H, V of B de kaart of de singleton, de hoogste van de twee: een kale H of V krijgt er niets bij, een kale B 1
kaal2=lambda h:sum({'H':2,'V':2,'B':1}.get(k,0) for k in h.h) if RONDE6 else 0
# sinds ronde 8 krijgt een doubleton met twee plaatjes zonder aas er ook niets bij: HV is 5, HB 4 en VB 3
plaat=lambda h:sum(k in('HV','HB','VB') for k in h.h) if RONDE8 else 0
hwd=lambda h:h.p+sum({2:1,1:2,0:3}.get(x,0) for x in h.l)-kaal2(h)-plaat(h)
xt=lambda h,M,n:max(0,h.n(M)+n-8)   # troeven boven de acht; partner heeft er n beloofd. Telt sinds ronde 3 mee
def hwdt(h,w,x=0):   # x: extra troeven
  k2=sum(k in('H','V') for k in h.h) if RONDE6 else 0   # singletons die niet meetellen
  n=[(sum(x==k for x in h.l)-(k2 if k==1 else plaat(h) if k==2 else 0),a) for k,a in((2,'een doubleton'),(1,'een singleton'),(0,'een renonce'))]
  t=' en '.join({1:a,2:a.replace('een ','twee ')+'s',3:a.replace('een ','drie ')+'s'}[c] for c,a in n if c)
  if plaat(h): w=' '.join([f'Je doubleton {a} telt al {b} pt. en krijgt er niets bij.' for k,a,b in(('HV','heer-vrouw',5),('HB','heer-boer',4),('VB','vrouw-boer',3)) if k in h.h])+' '+w
  if kaal2(h): w=' '.join([f'Je kale {a} telt al {b} pt., dus de singleton telt {c}.' for k,a,b,c in(('H','heer',3,'niet extra'),('V','vrouw',2,'niet extra'),('B','boer',1,'maar 1 pt. extra')) if k in h.h])+' '+w
  if x:
    u=f'{x} voor '+('je extra troef' if x==1 else 'je extra troeven')
    return f'Je telt {h.p} pt. plus '+(f'{hwd(h)-h.p} voor {t} en ' if t else '')+u+f', dus {hwd(h)+x} pt. '+w
  return (f'Je telt {h.p} pt. plus {hwd(h)-h.p} voor {t}, dus {hwd(h)} pt. ' if t else f'Je telt {h.p} pt. ' if kaal2(h) or plaat(h) else f'Je hebt geen doubleton, singleton of renonce, dus het blijft {h.p} pt. ')+w
# na 1♥/1♠ - 2♥/2♠ telt bij elke volgende keuze iedereen zo, openaar en partner (besloten op 27 december 2026); de handen zijn nog met de oude telling getrokken
hwp=lambda h:hwd(h) if NAKIJK else h.p
TRIAL=[]
TWEE=False   # aan na het trekken van de oudere vragen: met twee kleuren om hulp in te vragen kies je de langste, zie hulp()
def hulp(h,l):   # l staat op volgorde van het laagste bod
  m=max([h.n(s) for s in l]+[0]);return [s for s in l if h.n(s)==m][:1] if TWEE else l
PASTM=13   # openaar past t/m dit aantal punten na herwaardering
for M in '♥♠':
  o=O[M]
  hw=lambda h,M=M:hwd(h) if NAKIJK else h.p+sum({0:3,1:2}.get(x,0) for i,x in enumerate(h.l) if SU[i]!=M)+max(0,h.n(M)-5)
  pre=lambda h,M=M,o=o:h.n(M)>=5 and h.n(o)<5 and (h.r20 or h.p>=12) and h.p>=10 and not sa1(h) and not(h.n(M)>=6 and h.p<=11)
  oth=[s for s in '♣♦♥♠' if s!=M]
  alle=lambda h,oth=oth,M=M:[s for s in ('♠♣♦' if M=='♥' else oth) if h.n(s)>=3 and los(h.k(s))>=2]
  ts=lambda h,alle=alle:hulp(h,alle(h))
  lab=lambda s,M=M:('2♠' if s=='♠' else '3'+s)
  L=[('pas',lambda h,hw=hw:11<=hw(h)<=(PASTM if NAKIJK else 12),lambda h:hwdt(h,f'Met {PASTM} pt. is er geen manche in zicht: passen.')),(f'3{M}',lambda h,hw=hw:(PASTM+1 if NAKIJK else 13)<=hw(h)<=14,lambda h,M=M:hwdt(h,f'Met 14 pt. bied je 3{M}.')),
     ('2SA',lambda h,hw=hw,ts=ts:15<=hw(h)<=17 and not ts(h),lambda h:hwdt(h,'Met 15-17 pt. en geen kleur waarin je hulp nodig hebt is het 2SA: de generieke trial.'))]
  L+=[(lab(s),lambda h,hw=hw,ts=ts,s=s:15<=hw(h)<=17 and ts(h)==[s],lambda h,s=s,alle=alle:hwdt(h,f'Met 15-17 pt. en 2 of 3 verliezers in {s} vraag je daar om hulp.' if len(alle(h))==1 else f'Met 15-17 pt. vraag je om hulp. '+(f'Dat kan in meer kleuren: neem je langste, {s}.' if [h.n(x) for x in alle(h)].count(h.n(s))==1 else f'Dat kan in kleuren die even lang zijn: neem het laagste bod, {lab(s)}.'))) for s in oth]
  pos(f'1{M} > 2{M}',pre,*L)
  R2=lambda h,M=M:h.n(M)>=3 and 6<=h.p<=10
  pos(f'1{M} > 2{M} > 2SA',R2,(f'3{M}',lambda h:hwp(h)<=8,lambda h:hwdt(h,'6-8 pt. is een minimum: afzwaaien.')),(f'4{M}',lambda h:hwp(h)>=9,lambda h:hwdt(h,'Vanaf 9 pt. heb je een maximum: de manche.')))
  TRIAL+=[f'1{M} > 2{M}',f'1{M} > 2{M} > 2SA']
  for s in oth:
    pos(f'1{M} > 2{M} > {lab(s)}',R2,(f'4{M}',lambda h,s=s:los(h.k(s))<=1,f'Hooguit één verliezer in {s}: precies de hulp die partner zoekt, dus de manche.'),
     (f'4{M}',lambda h,s=s:los(h.k(s))==2 and hwp(h)>=9,lambda h,s=s:hwdt(h,f'Twee verliezers in {s}, maar vanaf 9 pt. heb je een maximum: toch de manche.')),(f'3{M}',lambda h,s=s:los(h.k(s))==2 and hwp(h)<=8,lambda h,s=s:hwdt(h,f'Twee verliezers in {s} en 6-8 pt. is een minimum: niet verder.')))
    TRIAL.append(f'1{M} > 2{M} > {lab(s)}')
def manche18():   # openaar vanaf 18 pt. na herwaardering; pas toegevoegd na het trekken van de oudere vragen
  global TWEE
  TWEE=True
  for M in '♥♠':
    e=P[f'1{M} > 2{M}'];P[f'1{M} > 2{M}']=(e[0],e[1]+((f'4{M}',lambda h:hwd(h)>=18,lambda h,M=M:hwdt(h,f'Vanaf 18 pt. bied je meteen 4{M}.')),))+tuple(e[2:])
# ---------- checkback
for m in '♣♦':
  for M in '♥♠':
    b=f'1{m} > 1{M} > 1SA';n=lambda h,M=M:h.n(M);o=O[M]
    rp=lambda h,M=M,o=o:h.n(M)>=5 and h.n(o)<4 and max(h.D,h.C)<=5 and max(h.l)<=6
    pos(b,lambda h,rp=rp:rp(h),(f'2{M}',lambda h,M=M:6<=h.p<=10 and not(DEC28 and h.n(M)>=6),f'5 krt. {M} en 6-10 pt.: gewoon 2{M}, om te spelen.'),('2♣',lambda h:11<=h.p<=12,f'5+ krt. {M} en 11-12 pt.: inviterend, dus via 2♣.'),('2♦',lambda h:13<=h.p<=17,f'5+ krt. {M} en 13+ pt.: mancheforcing, dus 2♦.'))
    five=lambda h,m:h.n(m)>=5
    pos(b+' > 2♣ > 2♦',lambda h,rp=rp:rp(h) and 11<=h.p<=12,(f'2{M}',lambda h,M=M:h.n(M)>=6 and h.p>=11,f'6+ krt. {M} en 11-12 pt.'),('2SA',lambda h,M=M:h.n(M)==5 and h.p>=11 and max(h.D,h.C)<5,f'Precies 5 krt. {M} en 11-12 pt.'),
     ('3♣',lambda h,M=M:h.n(M)==5 and h.C>=5,f'5-5 in {M} en ♣ met 11-12 pt.: inviterend.'),('3♦',lambda h,M=M:h.n(M)==5 and h.D>=5,f'5-5 in {M} en ♦ met 11-12 pt.: inviterend.'))
    pos(b+' > 2♦',lambda h,m=m,M=M:h.bal and 12<=h.p<=13 and max(h.S,h.H)<=4 and h.n(M)<4 and not(M=='♥' and h.S==4) and (h.C>=3 and h.C>=h.D if m=='♣' else h.D>=4 and h.D>=h.C),(f'2{M}',lambda h,M=M:h.n(M)==3,f'3 krt. {M}: de 5-3 fit is gevonden.'),('2SA',lambda h,M=M:h.n(M)<3,f'Geen 3 krt. {M}.'))
    pos(b+' > 2♦ > 2SA',lambda h,rp=rp:rp(h) and 13<=h.p<=17,(f'3{M}',lambda h,M=M:h.n(M)>=6,f'6+ krt. {M}: nog steeds een mogelijke fit.'),('3SA',lambda h,M=M:h.n(M)==5 and max(h.D,h.C)<5,f'Maar 5 krt. {M} en geen tweede vijfkaart: 3SA.'),
     ('3♣',lambda h,M=M:h.n(M)==5 and h.C>=5,f'5-5 in {M} en ♣.'),('3♦',lambda h,M=M:h.n(M)==5 and h.D>=5,f'5-5 in {M} en ♦.'))
    q=lambda h,m=m,M=M:h.bal and 18<=h.p<=19 and max(h.S,h.H)<=4 and h.n(M)<4 and not(M=='♥' and h.S==4) and (h.C>=3 and h.C>=h.D if m=='♣' else h.D>=4 and h.D>=h.C)
    c=f'1{m} > 1{M} > 2SA > 3♣'
    if M=='♥': pos(c,q,('3♥',lambda h:h.H==3,'3 krt. ♥: laten zien.'),('3♦',lambda h:h.H<3,'Geen 3 krt. ♥: 3♦.'))
    else: pos(c,q,('3♠',lambda h:h.S==3,'3 krt. ♠: die toon je altijd eerst, ook met 4 krt. ♥ erbij.'),('3♥',lambda h:h.S<3 and h.H==4,'Geen 3 krt. ♠, wel 4 krt. ♥.'),('3♦',lambda h:h.S<3 and h.H<4,'Geen 3 krt. ♠ en geen 4 krt. ♥: 3♦.'))
# ---------- openen
NAKIJK=False   # wordt aan gezet na het trekken van de handen, zie nakijken()
def drie(h,kw):   # 7 krt. ♥/♠ met 5-9 pt.: kwetsbaar zelf 7 slagen nodig, niet kwetsbaar 6. Is niet zeker of een heer of vrouw ernaast een slag is, dan geen antwoord
  M='♠' if h.S>h.H else '♥';nodig=7 if kw else 6;zij=[h.k(s) for s in SU if s!=M]
  zeker=7-los(h.k(M))+sum((2 if 'H' in k else 1) if 'A' in k else 0 for k in zij);kans=sum(len(k)>1 and('H' in k or 'V' in k) for k in zij)
  return '3'+M if zeker>=nodig else 'pas' if zeker+kans<nodig else None
def opening(h,kw):
  p,S,H,D,C=h.p,h.S,h.H,h.D,h.C
  if RONDE6 and max(S,H)==6 and (min(S,H)>=4 or max(D,C)==5) and p<=11 and p+h.q[0]+h.q[1]>=20 and not h.r20: return None   # 6-4 hoog of 6-5 met een kale honneur: niets afgesproken
  if RONDE3 and max(S,H)==7 and h.q==[7,2,2,2] and p==10: return drie(h,kw)
  if RONDE4 and max(S,H)==6 and min(S,H)==4 and p==9: return '2♦'   # 6-4 hoog: met 10-11 pt. open je de 6 krt.
  if RONDE3 and max(S,H)==6 and max(D,C)==5 and p==9: return '1♠' if S>H else '1♥'
  if RONDE2 and max(S,H)==7 and min(S,H)<4 and max(D,C)<5 and 5<=p<=9 and not h.r20: return drie(h,kw)
  if NAKIJK and max(S,H)>=7:   # Multi is een 6 krt.; 3♥/3♠ is zwak met 7+ krt.
    if max(S,H)==7 and min(S,H)<4 and max(D,C)<5 and 9<=p<=11:
      if h.r20: return '1♠' if S>H else '1♥'
      if not kw and not RONDE2: return '3♠' if S>H else '3♥'
    return None   # kwetsbaar geldt voor 3♥/3♠ de 2-regel: niet als oefenvraag
  if 6<=p<=10 and S>=4 and H>=4 and S+H<=9: return '2♣'
  if max(S,H)>=6 and min(S,H)<4 and 9<=p<=11 and max(D,C)<5: return '2♦'
  if max(h.l)>=7 or p>22 or p in(18,19): return None
  if sa1(h): return '1SA'
  if sa2(h): return '2SA'
  if p>=20: return None
  if p>=12 or(p>=10 and h.r20):
    if max(S,H)>=5: return ('1♠' if RONDE3 else None) if S==H else('1♠' if S>H else '1♥')
    if D>=4 and (D>C or DEC28 and D==C): return '1♦'
    if C>D: return '1♣'
    return None
  if max(S,H)>=5 and min(S,H)<4 and max(D,C)<5:
    M='♠' if S>H else '♥'
    if max(S,H)==5: return ('2'+M if (10<=p<=11 if kw else 6<=p<=11) else 'pas' if p<=9 else None)
    if p<=8: return '2'+M if(not kw and p>=6) else 'pas' if kw or p<=3 else None
    return None
  if p<=9 and max(h.l)<=5 and max(S,H)<5: return 'pas'
  return None
OW={'2♣':'6-10 pt. met 4/4 of 5/4 in de hoge kleuren: zwakke 2♣.','2♦':'6 krt. hoog en 9-11 pt.: Multi. Dat gaat voor de regel van 20.','1SA':'Evenwichtig met 14-17 pt.','2SA':'Evenwichtig met 20-22 pt.','1♠':'5+ krt. ♠ en genoeg om te openen (12 pt. of de regel van 20).','1♥':'5+ krt. ♥ en genoeg om te openen (12 pt. of de regel van 20).','1♦':'Geen 5 krt. hoog en niet geschikt voor 1SA: 1♦ met 4+ krt. ♦.','1♣':'Geen 5 krt. hoog en niet geschikt voor 1SA: 1♣.'}
def owhy(b,kw):
  def w(h):
    if b in OW: return OW[b]
    if b=='pas':
      if max(h.S,h.H)==7: return f'7 krt., maar te weinig slagen: voor 3♥ of 3♠ heb je er {"kwetsbaar 7" if kw else "niet kwetsbaar 6"} nodig. Je past.'
      if kw and max(h.S,h.H)>=5 and h.p>=6: return 'Kwetsbaar moet een 2♥/2♠-opening 10-11 pt. met een 5 krt. zijn. Hier pas je dus.'
      return 'Geen openingskracht en geen hand voor een zwakke opening: passen.'
    if b[0]=='3': return f'7 krt. {b[1]} en {h.p} pt.: preventief {b}. Je hebt zelf {"7 slagen, en die heb je kwetsbaar ook nodig" if kw else "minstens 6 slagen, genoeg als je niet kwetsbaar bent"}.'
    n=max(h.S,h.H);return f'{n} krt. {b[1]} en {h.p} pt.: Zwakke 2♥/2♠.'+(' Kwetsbaar is dat 10-11 pt. met precies een 5 krt.' if kw else ' Niet kwetsbaar mag dat met 6-11 pt. en een 5 krt., of 6-8 pt. en een 6 krt.')+(' De regel van 20 klopt niet, want een kale heer, vrouw of boer telt daarbij één punt minder.' if RONDE6 and n==5 and h.p>=10 and h.p+h.q[0]+h.q[1]>=20 else '')
  return w
for kw in(0,1):
  pos(f'#{kw}',None,*[(b,lambda h,b=b,kw=kw:opening(h,kw)==b,owhy(b,kw)) for b in('2♣','2♦','1SA','2SA','1♠','1♥','1♦','1♣','2♥','2♠','pas')])
  P[f'#{kw}']=(P[f'#{kw}'][0],list(P[f'#{kw}'][1]))
pos('2♣',lambda h:sum(x>=5 for x in h.l)<=1 and h.p<=19,
 ('2SA',lambda h:h.p>=15,'15+ pt.: vragen naar verdeling en kracht.'),('2♥',lambda h:h.p<=13 and h.H>=3 and h.H>h.S,'Voorkeur voor ♥, met minstens 3 kaarten.'),('2♠',lambda h:h.p<=13 and h.S>=3 and h.S>h.H,'Voorkeur voor ♠, met minstens 3 kaarten.'),
 ('2♦',lambda h:h.p<=13 and h.S==h.H and max(h.D,h.C)<6,'Geen voorkeur tussen ♥ en ♠: laat openaar kiezen.'),('3♣',lambda h:h.p<=13 and h.C>=6 and max(h.S,h.H)<3,'6 krt. ♣ en geen steun: om te spelen.'),('3♦',lambda h:h.p<=13 and h.D>=6 and max(h.S,h.H)<3,'6 krt. ♦ en geen steun: om te spelen.'))
z2=lambda h:6<=h.p<=10 and h.S>=4 and h.H>=4 and h.S+h.H<=9
pos('2♣ > 2SA',z2,('3♣',lambda h:h.p<=8 and h.S+h.H==9,'6-8 pt. met 5/4 hoog.'),('3♦',lambda h:h.p<=8 and h.S==h.H,'6-8 pt. met 4/4 hoog.'),('3♥',lambda h:h.p>=9 and h.S==5,'9-10 pt. met 5 krt. ♠ en 4 krt. ♥.'),('3♠',lambda h:h.p>=9 and h.H==5,'9-10 pt. met 4 krt. ♠ en 5 krt. ♥.'),('3SA',lambda h:h.p>=9 and h.S==h.H,'9-10 pt. met 4/4 hoog.'))
mu=lambda h:max(h.S,h.H)==6 and min(h.S,h.H)<4 and 9<=h.p<=11 and max(h.D,h.C)<5
pos('2♦',lambda h:max(h.S,h.H)<5 and max(h.l)<6,('2♥',lambda h:h.p<=(11 if NAKIJK else 9),'Te weinig voor de manche: vraag met 2♥ welke hoge kleur het is.'),('2♥',lambda h:10<=h.p<=13 and h.H<3,'Geen steun in ♥ en geen 15+ pt.: gewoon 2♥ als vraag.'),('2♠',lambda h:(12 if NAKIJK else 11)<=h.p<=13 and h.H>=3 and h.S<3,'Steun in ♥ en 12-14 pt.: heeft partner ♥, dan is de manche kansrijk. Met ♠ mag hij passen.'),('2SA',lambda h:15<=h.p<=19,'15+ pt.: vragen naar kleur en kracht.'))
pos('2♦ > 2♥',mu,('pas',lambda h:h.H==6,'♥ is je kleur: passen.'),('2♠',lambda h:h.S==6,'♠ is je kleur: corrigeren.'))
# 2♦ - 2♠ met ♥: herwaarderen voor een doubleton (1), singleton (2) of renonce (3), niet voor de zesde kaart (besloten op 27 december 2026)
# 3♥ is 11 pt. na herwaardering, 4♥ vanaf 12
OUD=False   # telling zonder doubleton en met de grens bij 11, alleen nog nodig in nakijken()
kort=lambda h:sum(({1:2,0:3} if OUD else {2:1,1:2,0:3}).get(x,0) for x in h.l)
hwm=lambda h:h.p+(kort(h) if NAKIJK else 0)
def hwt(h):
  n=h.p+kort(h);w=[]
  if 0 in h.l: w=w+['3 voor je renonce']
  if 1 in h.l: w=w+['2 voor je singleton']
  if h.q[2]==h.q[3]==2: w=w+['2 voor je twee doubletons']
  elif 2 in h.l: w=w+['1 voor je doubleton']
  t=f'Je telt {h.p} pt. plus {" en ".join(w)}, dus {n} pt.'
  return f'♥ is je kleur. {t} '+('Met 11 pt. na herwaardering bied je 3♥.' if n<=11 else 'Vanaf 12 pt. na herwaardering bied je 4♥.')
pos('2♦ > 2♠',mu,('pas',lambda h:h.S==6,'♠ is je kleur: passen.'),('3♥',lambda h:h.H==6 and hwm(h)<=(11 if NAKIJK and not OUD else 10),hwt),('4♥',lambda h:h.H==6 and hwm(h)>(11 if NAKIJK and not OUD else 10),hwt))
pos('2♦ > 2SA',mu,('3♣',lambda h:h.H==6 and h.p<=10,'6 krt. ♥ met 9-10 pt.'),('3♦',lambda h:h.S==6 and h.p<=10,'6 krt. ♠ met 9-10 pt.'),('3♥',lambda h:h.S==6 and h.p==11,'6 krt. ♠ met 11 pt. Je biedt de andere kleur, zodat partner leider wordt.'),('3♠',lambda h:h.H==6 and h.p==11,'6 krt. ♥ met 11 pt. Je biedt de andere kleur, zodat partner leider wordt.'))
for M in '♥♠':
  o=O[M]
  L=[('2SA',lambda h:h.p>=16,'15+ pt.: vragen naar kracht en verdeling.')]
  L+=[('3'+m,lambda h,m=m,M=M,o=o:h.n(m)>=6 and h.n(M)<=1 and 7<=h.p<=13 and h.n(o)<4,f'6+ krt. {m} en hooguit 1 krt. {M}: om te spelen.') for m in '♣♦']
  L+=[(('2♠' if M=='♥' else '3♥'),lambda h,M=M,o=o:h.n(o)>=6 and h.n(M)<=1 and 7<=h.p<=13,f'6+ krt. {o} en hooguit 1 krt. {M}: om te spelen.')]
  pos('2'+M,(lambda h,M=M:h.p>=16 and h.p<=20 and max(h.l)<6 and (M=='♥' or h.S>=3 or h.H>=5)) and (lambda h,M=M:(16<=h.p<=20 and max(h.l)<6 and (M=='♥' or h.S>=2)) or h.p<=13),*L)
  w=lambda h,M=M,o=o:h.n(o)<4 and max(h.D,h.C)<5 and ((h.n(M)==5 and 6<=h.p<=11 and not(h.p>=10 and h.r20)) or (h.n(M)==6 and 6<=h.p<=8))
  a3,b3=('3♦','3♠') if M=='♥' else ('3♦','3♥')
  pos(f'2{M} > 2SA',w,('3♣',lambda h,M=M,o=o:h.n(M)==5 and h.p<=8 and h.n(o)<3,f'5 krt. {M}, 6-8 pt. en geen 3 krt. {o}.'),(a3,lambda h,M=M,o=o:h.n(M)==5 and h.p<=8 and h.n(o)==3,f'5 krt. {M}, 6-8 pt. en 3 krt. {o}.'),
   ('3'+M,lambda h,M=M:h.n(M)==6,f'6 krt. {M} en 6-8 pt.'),(b3,lambda h,M=M,o=o:h.n(M)==5 and h.p>=9 and h.n(o)==3,f'5 krt. {M}, 9-11 pt. en 3 krt. {o}.'),('3SA',lambda h,M=M,o=o:h.n(M)==5 and h.p>=9 and h.n(o)<3,f'5 krt. {M}, 9-11 pt. en geen 3 krt. {o}.'))
# ---------- zij tussen
pos('1♣ > (1♦)',lambda h:6<=h.p<=12 and h.C<5 and h.D<5,('dbl',lambda h:M4(h),'Een 4 krt. ♥ en/of ♠ en 6+ pt.: doublet.'),('1♥',lambda h:h.H>=5 and h.S<4,'5+ krt. ♥: die bied je gewoon.'),('1♠',lambda h:h.S>=5 and h.H<4,'5+ krt. ♠: die bied je gewoon.'))
for m in '♣♦': pos(f'1{m} > (1♥)',lambda h,m=m:6<=h.p<=12 and h.n(m)<4+(m=='♣') and h.H<5,('dbl',lambda h:h.S==4,'Precies 4 krt. ♠ en 6+ pt.: negatief doublet.'),('1♠',lambda h:h.S>=5,'5+ krt. ♠: 1♠. Met een 4 krt. zou je doubleren.'))
pos('1♣ > (1♠)',lambda h:6<=h.p<=11 and h.C<5 and h.S<5,('dbl',lambda h:h.H==4,'4 krt. ♥ en 6+ pt.: negatief doublet.'),('2♥',lambda h:h.H>=5 and h.p>=8 and h.D<5,'5 krt. ♥ en 8-11 pt.'),('2♦',lambda h:h.D>=5 and h.p>=8 and h.H<4,'5 krt. ♦ en 8-11 pt.'))
pos('1♦ > (1♠)',lambda h:6<=h.p<=11 and h.D<4 and h.S<5,('dbl',lambda h:h.H==4,'4 krt. ♥ en 6+ pt.: negatief doublet.'),('2♥',lambda h:h.H>=5 and h.p>=8 and h.C<5,'5 krt. ♥ en 8-11 pt.'),('2♣',lambda h:h.C>=5 and h.p>=8 and h.H<4,'5 krt. ♣ en 8-11 pt.'))
pos('1♦ > (2♣)',lambda h:6<=h.p<=11 and h.D<4 and h.C<5,('dbl',lambda h:M4(h),'Een 4 krt. ♥ en/of ♠ en 6+ pt.: negatief doublet.'),('2♥',lambda h:h.H>=5 and h.S<4 and h.p>=8,'5+ krt. ♥ en 8-11 pt.'),('2♠',lambda h:h.S>=5 and h.H<4 and h.p>=8,'5+ krt. ♠ en 8-11 pt.'))
for m in '♣♦':
  x=lambda h,m=m:h.S<4 and h.H<=4 and (h.C>=4 and h.C>h.D if m=='♣' else h.D>=4 and h.D>h.C) and h.p>=12 and max(h.l)<=7
  pos(f'1{m} > 1♥ > (1♠)',lambda h,x=x:x(h) and not(sa1(h)),
   ('dbl',lambda h:h.H==3 and h.p<=17,'Precies 3 krt. ♥: supportdoublet. Met 4 krt. zou je echt steunen.'),('2♥',lambda h:h.H==4 and h.p<=14,'4 krt. ♥ en 12-14 pt.: echte steun.'),('3♥',lambda h:h.H==4 and 15<=h.p<=17,'4 krt. ♥ en 15-17 pt.: steun met een sprong.'),
   ('2'+m,lambda h,m=m:h.H<3 and h.n(m)>=6 and h.p<=14,f'Geen steun in ♥, wel 6 krt. {m} en 11-14 pt.'),('3'+m,lambda h,m=m:h.H<3 and h.n(m)>=6 and 15<=h.p<=17,f'Geen steun in ♥, wel 6 krt. {m} en 15-17 pt.'),
   ('2SA',lambda h:h.H<3 and h.bal and 18<=h.p<=19 and h.st('♠'),'18-19 pt. met een ♠-stop.'),('2♠',lambda h:h.H<3 and h.bal and 18<=h.p<=19 and h.nost('♠'),'18-19 pt. zonder ♠-stop: hun kleur bieden.'))
  for M in '♥♠':
    y=lambda h,m=m,M=M:h.n(O[M])<4 and h.n(M)<=4 and (h.C>=4 and h.C>h.D if m=='♣' else h.D>=4 and h.D>h.C) and 12<=h.p<=17 and not sa1(h)
    pos(f'1{m} > 1{M} > (dbl)',y,('rdbl',lambda h,M=M:h.n(M)==3,f'Precies 3 krt. {M} na een doublet: support-redoublet.'),(f'2{M}',lambda h,M=M:h.n(M)==4 and h.p<=14,f'4 krt. {M} en 12-14 pt.: gewoon steunen.'),(f'3{M}',lambda h,M=M:h.n(M)==4 and h.p>=15,f'4 krt. {M} en 15-17 pt.: steunen met een sprong.'))
idx='♣♦♥♠'.index
for X in '♥♠♦':
  um=[M for M in '♥♠' if M!=X]
  weak=lambda h,X=X:h.p<=7 and any((h.n(s)>=(6 if s in '♣♦' else 5)) and (idx(s)<idx(X)) for s in '♣♦♥♠' if s!=X)
  v5=lambda h,X=X:[s for s in '♣♦♥♠' if s!=X and h.n(s)>=5]
  L=[('2'+s,lambda h,s=s,v5=v5:h.p<=7 and v5(h)==[s],f'Zwak met 5+ krt. {s}, en die kan nog op 2-niveau.') for s in '♣♦♥♠' if idx(s)>idx(X)]
  L+=[('2SA',lambda h,weak=weak,v5=v5:weak(h) and len(v5(h))==1,'Zwak met een lange kleur die niet meer op 2-niveau kan: via 2SA en daarna je kleur.'),
   ('2SA',lambda h,X=X,um=um,v5=v5:10<=h.p<=14 and not v5(h) and all(h.n(M)<4 for M in um) and h.nost(X) and h.n(X)<5,f'Manchekracht zónder {X}-stop: eerst 2SA, daarna 3SA.'),
   ('3SA',lambda h,X=X,um=um,v5=v5:10<=h.p<=14 and not v5(h) and all(h.n(M)<4 for M in um) and h.st(X) and h.n(X)<5,f'Manchekracht mét {X}-stop: direct 3SA.'),
   ('3'+X,lambda h,X=X,um=um,v5=v5:10<=h.p<=14 and not v5(h) and any(h.n(M)==4 for M in um) and h.n(X)<5,f'Manchekracht en een vierkaart hoog: hun kleur bieden is Stayman.'),
   ('dbl',lambda h,X=X,v5=v5:h.p==9 and not v5(h) and h.n(X)>=3,f'9 pt. en lengte in {X}: strafdoublet.')]
  L+=[('3'+s,lambda h,s=s,v5=v5:10<=h.p<=14 and v5(h)==[s] and all(h.n(M)<4 for M in '♥♠' if M!=s),f'5+ krt. {s} en 10+ pt.: direct op 3-niveau is mancheforcing.') for s in '♣♦♥♠' if s!=X]
  pos(f'1SA > (2{X})',lambda h:max(h.l)<=7,*L)
  pos(f'1SA > (2{X}) > 2SA > 3♣',lambda h,weak=weak,X=X,um=um,v5=v5:(weak(h) and len(v5(h))==1) or (10<=h.p<=14 and not v5(h) and all(h.n(M)<4 for M in um) and h.nost(X) and h.n(X)<5),
   ('pas',lambda h:h.p<=7 and h.C>=6,'Zwak met ♣: je bent waar je wilt zijn.'),*[('3'+s,lambda h,s=s:h.p<=7 and h.n(s)>=(6 if s=='♦' else 5),f'Zwak met {s}: om te spelen.') for s in '♦♥♠' if s!=X],
   ('3SA',lambda h:h.p>=10,f'Via 2SA toont 3SA: manchekracht zónder {X}-stop.'))
for op,X in(('♣','♦'),('♣','♥'),('♣','♠'),('♦','♥'),('♦','♠'),('♥','♠')):
  fit=lambda h,op=op:h.n(op)>={'♣':5,'♦':4,'♥':3}[op]
  um=[M for M in '♥♠' if M not in(X,op)];nw=[s for s in '♣♦♥♠' if s not in(X,op)]
  v5=lambda h,nw=nw:[s for s in nw if h.n(s)>=5]
  L=[('dbl',lambda h,um=um,v5=v5,fit=fit:6<=h.p<=11 and any(h.n(M)==4 for M in um) and not v5(h) and not fit(h),'6+ pt. en een ongeboden 4 krt. hoog: negatief doublet.')] if um else []
  L+=[('2'+s,lambda h,s=s,v5=v5,fit=fit:6<=h.p<=11 and v5(h)==[s] and not fit(h),f'5+ krt. {s} en 6-11 pt.: kan nog op 2-niveau, niet forcing.') for s in nw if idx(s)>idx(X)]
  L+=[('3'+s,lambda h,s=s,v5=v5,fit=fit:12<=h.p<=16 and v5(h)==[s] and not fit(h),f'5+ krt. {s} en 12+ pt.: direct op 3-niveau is mancheforcing.') for s in nw]
  L+=[('3'+op,lambda h,fit=fit,v5=v5:12<=h.p<=16 and fit(h) and not v5(h),f'Steun in {op} en 12+ pt.: direct op 3-niveau.'),
   ('3SA',lambda h,X=X,um=um,v5=v5,fit=fit:12<=h.p<=15 and h.bal and h.st(X) and not v5(h) and not fit(h) and all(h.n(M)<4 for M in um),f'12+ pt. mét {X}-stopper: direct 3SA.'),
   ('2SA',lambda h,X=X,um=um,v5=v5,fit=fit:12<=h.p<=15 and h.bal and h.nost(X) and h.n(X)<5 and not v5(h) and not fit(h) and all(h.n(M)<4 for M in um),f'12+ pt. zónder {X}-stopper: eerst 2SA, daarna 3SA.'),
   ('2SA',lambda h,um=um,v5=v5,fit=fit:6<=h.p<=11 and fit(h) and not v5(h) and all(h.n(M)<4 for M in um),f'Steun in {op} en 6-11 pt.: via 2SA, daarna 3{op}.'),
   ('2SA',lambda h,X=X,v5=v5,fit=fit:6<=h.p<=11 and len(v5(h))==1 and idx(v5(h)[0])<idx(X) and not fit(h),'6-11 pt. met een kleur die niet meer op 2-niveau kan: via 2SA en daarna je kleur.')]
  if op=='♣': L=[(b,f,w) if not(b=='2SA' and 'niet meer' in w) else (b,f,w) for b,f,w in L]
  pos(f'1{op} > (2{X})',lambda h:max(h.l)<=7,*L)
# ---------- zij openen
for s in '♣♦♥♠':
  un=[x for x in '♥♠' if x!=s];mn=[x for x in '♣♦' if x!=s];rest=[x for x in '♣♦♥♠' if x!=s]
  rap=lambda h,un=un,mn=mn:10<=h.p<=15 and any(h.n(M)==4 for M in un) and any(h.n(m)>=5 for m in mn) and all(h.n(M)<5 for M in un)
  L=[('dbl',lambda h,rest=rest,s=s:11<=h.p<=15 and all(3<=h.n(x)<=4 for x in rest) and h.n(s)<=2,f'11-15 pt. en minstens 3 kaarten in elke andere kleur: informatiedoublet.'),
   ('dbl',lambda h,rest=rest:17<=h.p<=20 and sum(h.n(x)>=5 for x in rest)==1 and max(h.l)<=6,'16+ pt. met een eigen kleur: te sterk voor een volgbod, dus eerst doublet.'),
   ('1SA',rap,'Raptor: een 4 krt. in een ongeboden hoge kleur met een langere lage kleur.')]
  if s in '♣♦': L+=[('2'+s,lambda h:h.S>=4 and h.H>=4 and h.S+h.H<=9 and 6<=h.p<=10,f'4+/4+ in ♥ en ♠ met 6-10 pt.: hun kleur bieden.'),('2SA',lambda h:h.S>=5 and h.H>=5 and 8<=h.p<=11,'5/5 in ♥ en ♠ met 8-11 pt.')]
  else:
    o=O[s];r=(6,10) if s=='♥' else(8,11)
    L+=[('2'+s,lambda h,o=o,r=r:h.n(o)>=5 and max(h.C,h.D)>=5 and r[0]<=h.p<=r[1],f'5+ krt. {o} en 5+ krt. in een lage kleur met {r[0]}-{r[1]} pt.: hun kleur bieden.'),('2SA',lambda h:h.C>=5 and h.D>=5 and 8<=h.p<=11,'5/5 in ♣ en ♦ met 8-11 pt.')]
  for x in rest:
    if idx(x)>idx(s): L.append(('1'+x,lambda h,x=x,rest=rest,un=un:11<=h.p<=15 and h.n(x)>=5 and all(h.n(y)<4 for y in rest if y!=x),f'5+ krt. {x} en 11-15 pt.: een gewoon volgbod op 1-niveau.'))
    elif s!='♣': L.append(('2'+x,lambda h,x=x,rest=rest:10<=h.p<=15 and h.n(x)>=5 and all(h.n(y)<4 for y in rest if y!=x),f'5+ krt. {x} en 8-15 pt.: een volgbod op 2-niveau.'))
  pos(f'(1{s})',lambda h:max(h.l)<=7,*L)
  A=[x for x in rest]
  best=lambda h,A=A:max(h.n(x) for x in A)>=4
  pos(f'(1{s}) > dbl',lambda h,best=best,s=s:best(h) and h.n(s)<5 and max(h.l)<=5,('zonder sprong',lambda h:h.p<=7,'0-7 pt.: je moet bieden, maar zonder sprong.'),('met sprong',lambda h:8<=h.p<=11,'8-11 pt.: laat je kracht zien met een sprong.'),('cuebid',lambda h:12<=h.p<=16,'12+ pt.: hun kleur bieden.'))
  pos(f'(1{s}) > dbl > (2{s})',lambda h,s=s:h.n(s)<=4,('dbl',lambda h,A=A:8<=h.p<=11 and sum(h.n(x)==4 for x in A)>=2 and max(h.n(x) for x in A)==4,'8+ pt. met twee vierkaarten: laat partner kiezen met een teruggekaatst doublet.'),('pas',lambda h:h.p<=7 and max(h.l)<6,'0-7 pt.: na hun verhoging hoef je niet meer te bieden.'))
pos('(1SA sterk)',lambda h:max(h.l)<=7,
 ('2♣',lambda h:h.S>=4 and h.H>=4 and h.S+h.H<=9 and 10<=h.p<=15,'4+/4+ in ♥ en ♠.'),('2♦',lambda h:max(h.S,h.H)>=6 and min(h.S,h.H)<4 and max(h.D,h.C)<5 and 10<=h.p<=15,'6+ krt. in één hoge kleur.'),
 *[('2'+M,lambda h,M=M:h.n(M)==5 and h.n(O[M])<4 and max(h.C,h.D)>=4 and 10<=h.p<=15,f'Muiderberg: precies 5 krt. {M} met minstens 4 krt. ♣ of ♦.') for M in '♥♠'],
 ('2SA',lambda h:h.C>=5 and h.D>=5 and 10<=h.p<=15,'5/5 in ♣ en ♦.'),('dbl',lambda h:16<=h.p<=18 and h.bal,'16-18 pt. met een SA-verdeling.'),('pas',lambda h:11<=h.p<=15 and h.bal and max(h.S,h.H)<5 and not(h.S==h.H==4),'11-15 pt. met een SA-verdeling: passen.'))
for X in '♦♥♠':
  na='(2♦ zwak)' if X=='♦' else f'(2{X})';rest=[x for x in '♣♦♥♠' if x!=X]
  W={'♦':{'4♦':('♥','♠')},'♥':{'4♣':('♣','♠'),'4♦':('♦','♠'),'4♥':('♣','♦')},'♠':{'4♣':('♣','♥'),'4♦':('♦','♥'),'4♠':('♣','♦')}}[X]
  L=[('dbl',lambda h,rest=rest,X=X:13<=h.p<=15 and all(3<=h.n(x)<=4 for x in rest) and h.n(X)<=2,'13-15 pt., kort in hun kleur en steun voor de rest.'),
   ('2SA',lambda h:16<=h.p<=18 and h.bal and max(h.S,h.H)<5,'16-18 pt. en evenwichtig.')]
  L+=[('2'+x,lambda h,x=x,rest=rest:11<=h.p<=15 and h.n(x)>=5 and all(h.n(y)<4 for y in rest if y!=x) and len(set(h.k(x))&set('AHV'))>=2,f'Goede 5+ krt. {x} en 10-15 pt.') for x in rest if idx(x)>idx(X)]
  L+=[('3'+x,lambda h,x=x,rest=rest:12<=h.p<=15 and h.n(x)>=6 and all(h.n(y)<4 for y in rest if y!=x) and len(set(h.k(x))&set('AHV'))>=2,f'Goede 6+ krt. {x} en 12-15 pt.') for x in rest if idx(x)<idx(X)]
  L+=[(b,lambda h,a=a:14<=h.p<=18 and all(h.n(x)>=5 for x in a) and (not NAKIJK or verlies(h)<=5),f'Wereldconventie: sterke 5-5 in {a[0]} en {a[1]}.') for b,a in W.items()]
  pos(na,lambda h:max(h.l)<=7,*L)
  l4=lambda h,rest=rest:[x for x in rest if h.n(x)>=4]
  L=[('2'+x,lambda h,x=x,l4=l4:h.p<=7 and l4(h)==[x],f'0-7 pt. en {x} kan nog op 2-niveau.') for x in rest if idx(x)>idx(X)]
  L+=[('2SA',lambda h,l4=l4,X=X:h.p<=7 and len(l4(h))==1 and idx(l4(h)[0])<idx(X),'0-7 pt. met een kleur die niet meer op 2-niveau kan: via 2SA (Lebensohl).')]
  L+=[('3'+x,lambda h,x=x,l4=l4:8<=h.p<=11 and l4(h)==[x],f'8-11 pt. met 4+ krt. {x}: direct op 3-niveau.') for x in rest]
  L+=[('3SA',lambda h,X=X:12<=h.p<=15 and h.bal and h.st(X) and max(h.S,h.H)<(4 if X!='♦' else 4),'12+ pt. mét dekking in hun kleur: direct 3SA.')]
  pos(na+' > dbl',lambda h,X=X:h.n(X)<=4 and max(h.l)<=6,*L)
gd=lambda h,M:len(set(h.k(M))&set('AHV'))>=2
pos('(2♦ Multi)',lambda h:max(h.l)<=7,
 ('2SA',lambda h:16<=h.p<=18 and h.bal and max(h.S,h.H)<5,'16-18 pt. en evenwichtig. Een stop is niet vereist.'),('dbl',lambda h:13<=h.p<=15 and max(h.S,h.H)<5 and max(h.l)<6,'13-15 pt. zonder goede eigen kleur: krachttonend doublet.'),
 *[('2'+M,lambda h,M=M:gd(h,M) and h.n(O[M])<4 and max(h.D,h.C)<5 and ((h.n(M)==5 and 10<=h.p<=15) or (h.n(M)==6 and 10<=h.p<=11)),f'Goede {M}-kleur: een 5 krt. met 10-15 pt., of een 6 krt. met 10-11 pt.') for M in '♥♠'],
 *[('3'+M,lambda h,M=M:gd(h,M) and h.n(M)==6 and 12<=h.p<=15 and h.n(O[M])<4 and max(h.D,h.C)<5,f'Goede 6 krt. {M} en 12-15 pt.: op 3-niveau.') for M in '♥♠'],
 *[('3'+m,lambda h,m=m:gd(h,m) and h.n(m)>=6 and 12<=h.p<=15 and max(h.S,h.H)<4,f'Goede 6 krt. {m} en 12-15 pt.') for m in '♣♦'],
 ('pas',lambda h:17<=h.p<=21 and max(h.l)>=5 and not h.bal,'Sterk en onevenwichtig: eerst passen en later alsnog bieden, zodra hun kleur bekend is.'))
# ---------- slem
def kc(h,t): return sum('A' in x for x in h.h)+('H' in h.k(t))
P['rkc']=P['azen']=None
# ---------- samenstellen
# Handen die een open punt raken doen niet mee; hun biedingen blijven wel als afleider
AFL={};VOL={}   # VOL: alle regels, voor de open punten die inmiddels zijn besloten (besloten.py)
def openhand(na,h):
  if not na.startswith('1SA') or '(' in na: return False
  if len(na.split(' > '))%2==0: return False   # openaar aan bod
  return sorted((h.S,h.H))[0]>=4 and max(h.S,h.H)>=5 or (h.q==[4,4,4,1] and h.p<8)
for na,e in list(P.items()):
  if e and na.startswith('1SA') and '(' not in na and len(na.split(' > '))%2==1:
    weg=[r for r in e[1] if isinstance(r[2],str) and re.search(r'4-4-4-1|5-4 in de|5 krt\. .( met 4 krt|: om te|: inviterend)|^Zwak: 2|^Zwak met 5',r[2]) and 'transfer' not in r[2]]
    if weg: VOL[na]=e;P[na]=(e[0],tuple(r for r in e[1] if r not in weg))+tuple(e[2:]); AFL[na]=[r[0] for r in weg]
def een(na,h):
  e=P[na]
  if not e[0](h) or openhand(na,h): return None
  ok={r[0] for r in e[1] if r[1](h)}
  return ok.pop() if len(ok)==1 else None
LB=lambda s,k:SU[s]+('10' if k=='T' else k)
HERW={'2♦ > 2♠':hwm,**{na:hwp for na in TRIAL}}   # biedverlopen waarin je punten na herwaardering telt
def anders(na,h,bod):
  best=[]
  for s in range(4):
    for i,k in enumerate(h.h[s]):
      for n in RK:
        if n in h.h[s] or HP.get(n,0)==HP.get(k,0): continue
        g=[list(x) for x in h.h];g[s][i]=n;x=Hd([''.join(sorted(y,key=RK.index)) for y in g]);b=een(na,x)
        if b and b!=bod: best.append((abs(x.p-h.p),random.random(),b,f'Had je {LB(s,n)} in plaats van {LB(s,k)}, dus {HERW[na](x)} pt. na herwaardering, dan was het {b}.' if na in HERW and HERW[na](x)!=x.p else f'Had je {LB(s,n)} in plaats van {LB(s,k)}, dus {x.p} pt., dan was het {b}.'))
    kl=[k for k in h.h[s] if k not in HP]
    if kl:
      for t in range(4):
        vr=[n for n in '98765432' if n not in h.h[t]]
        if t==s or not vr: continue
        g=[list(x) for x in h.h];g[s].remove(kl[-1]);g[t].append(vr[-1]);x=Hd([''.join(sorted(y,key=RK.index)) for y in g]);b=een(na,x)
        if b and b!=bod: best.append((1.5,random.random(),b,f'Had je één {SU[t]} meer en één {SU[s]} minder (verdeling {x.S}-{x.H}-{x.D}-{x.C}), dan was het {b}.'))
  if not best: return None
  _,_,b,t=min(best);return {'bod':b,'t':t}
def rol(na):
  if na.startswith('#') or na=='': return ''
  n=len([b for b in na.split(' > ') if b[0]!='('])
  if na[0]=='(': return 'Jij komt na hun opening aan bod.' if n==0 else 'Jij bent de partner.'
  return 'Jij bent de openaar.' if n%2==0 else 'Jij bent de partner van de openaar.'
def maak(na,doel,seen,pogingen=400000):
  e=P[na];pre,rs=e[0],e[1];ex=e[2] if len(e)>2 else None
  R=[r for r in rs if r[0]==doel] if isinstance(doel,str) else [rs[doel]]
  for t in range(pogingen):
    h=deal()
    if not any(r[1](h) for r in R) or not pre(h): continue
    ok={r[0] for r in rs if r[1](h)}
    if ok!={R[0][0]} or openhand(na,h): continue
    if tuple(h.h) in seen: continue
    seen.add(tuple(h.h));w=next(r[2] for r in R if r[1](h));w=w(h) if callable(w) else w
    q={'na':'' if na[0]=='#' else na,'h':h.h,'bod':R[0][0],'waarom':w}
    b=[rol(na)]
    if na[0]=='#': b=['Je bent kwetsbaar.' if na[1]=='1' else 'Je bent niet kwetsbaar.']
    if ex: b.append(ex(h))
    b=' '.join(x for x in b if x)
    if b: q['bij']=b
    al=list(dict.fromkeys(r[0] for r in rs));al=[x for x in al if x!=q['bod']]
    al+=[x for x in dict.fromkeys(AFL.get(na,[])) if x not in al and x!=q['bod']]
    z=anders(na,h,q['bod'])
    if z: q['anders']=z
    random.shuffle(al)
    if z: al=[z['bod']]+[x for x in al if x!=z['bod']]
    o=[q['bod']]+al[:5]
    if len(o)<4 and 'pas' not in o and not na.startswith('#'): o.append('pas')
    k=lambda b:(-1 if b=='pas' else 0 if 'dbl' in b else int(b[0])*5+['♣','♦','♥','♠','S'].index(b[1]) if b[0].isdigit() else 50)
    q['o']=sorted(o,key=k) if o[0] not in('zonder sprong','met sprong','cuebid') else ['zonder sprong','met sprong','cuebid']
    return q
  pogingen>1e5 and print('  GEEN HAND',na,doel);return None
def bank(plan,n=50):
  # plan: (positie, [biedingen] of None voor alle regels, gewicht)
  T=[]
  for na,bs,w in plan:
    rs=P[na][1];ix=[i for i,r in enumerate(rs) if bs is None or r[0] in bs]
    assert ix and(bs is None or {rs[i][0] for i in ix}==set(bs)),(na,bs,{r[0] for r in rs})
    T.append([na,ix,w,0])
  out=[];seen=set();cnt=[0]*len(T);dood=set()
  while len(out)<n:
    j=min((x for x in range(len(T)) if x not in dood),key=lambda x:cnt[x]/T[x][2]);na,ix,w,k=T[j]
    q=maak(na,ix[k%len(ix)],seen);T[j][3]+=1;cnt[j]+=1
    if q: out.append(q)
    else: ix.pop(k%len(ix))
    if not ix: dood.add(j)
  random.shuffle(out);return out
def nakijken(U):
  # Multi belooft een 6 krt., maar bij het trekken telde een 7 krt. ook mee. De regel daar aanpassen verandert
  # alle volgende handen en dus hun sleutels. Daarom worden alleen de foute vragen hier achteraf verbeterd.
  global NAKIJK,OUD,TWEE
  NAKIJK=OUD=True
  P['#0'][1].extend((b,lambda h,b=b:opening(h,0)==b,'') for b in('3♥','3♠'))
  for k,l in U.items():
    for q in l[:]:
      if q['na'] or q.get('kop') or 'h' not in q: continue
      kw=int(q['bij']=='Je bent kwetsbaar.');h=Hd(q['h']);b=opening(h,kw)
      assert b,(k,q)
      if b!=q['bod']:
        print('verbeterd:',k,q['h'],q['bod'],'wordt',b)
        if b not in q['o']: q['o'][q['o'].index('1♣')]=b
        q['o'].sort(key=lambda x:-1 if x=='pas' else int(x[0])*5+'♣♦♥♠S'.index(x[1]))
        q.update(bod=b,waarom=(f'7 krt. {b[1]} en een zwakke hand: {b}.' if b[0]=='3' else f'7 krt. {b[1]} en de regel van 20 klopt: {h.p} pt. plus {h.q[0]} en {h.q[1]} kaarten is {h.p+h.q[0]+h.q[1]}. Dan open je {b}.')+' Multi 2♦ belooft een 6 krt.')
        q.pop('anders',None)
      elif not re.search(r'verdeling (7-|\d-7-)',q.get('anders',{}).get('t','')): continue
      q.pop('anders',None);z=anders(f'#{kw}',h,b)
      if z and z['bod'] in q['o']: q['anders']=z
  # 2♦ - 2♠ met ♥: sinds het herwaarderen telt een singleton of renonce mee. Eerst met de oude telling zonder doubleton:
  # dan blijven de handen die hierna worden getrokken gelijk
  na='2♦ > 2♠';tel={};zien=set()
  for k,l in U.items():
    for q in l:
      if q['na']!=na: continue
      h=Hd(q['h']);b=een(na,h);assert b in q['o'],(k,q);tel[b]=tel.get(b,0)+1;zien.add(tuple(q['h']))
      if b=='pas': continue
      if b!=q['bod']: print('verbeterd:',k,q['h'],q['bod'],'wordt',b)
      zelfde=b==q['bod'] and not kort(h)
      q.update(bod=b,waarom=hwt(h))
      if zelfde: continue
      q.pop('anders',None);z=anders(na,h,b)
      if z: q['anders']=z
  for i,r in enumerate(P[na][1]):
    while tel.get(r[0],0)<4: U['_sit'].append(maak(na,i,zien));tel[r[0]]=tel.get(r[0],0)+1
  # 2SA met een 6 krt. en 8+ pt.: transfer op 4-niveau
  slemtransfers();manche18();TWEE=False
  for k,l in U.items():
    for q in l:
      if q['na']!='2SA' or q.get('kop'): continue
      h=Hd(q['h'])
      if not slem6(h): continue
      b=een('2SA',h);assert b,(k,q);print('verbeterd:',k,q['h'],q['bod'],'wordt',b)
      if b not in q['o']: q['o'][next(i for i,x in enumerate(q['o']) if x not in('pas',q['bod']))]=b
      q['o'].sort(key=lambda x:-1 if x=='pas' else int(x[0])*5+'♣♦♥♠S'.index(x[1]))
      q.update(bod=b,waarom=next(r[2] for r in P['2SA'][1] if r[0]==b and r[1](h)));q.pop('anders',None)
  # 2♦ - 2♠ is sinds 26 december 2026 12-14 pt. met steun in ♥; met 11 pt. bied je 2♥
  na='2♦';tel={};zien=set()
  for k,l in U.items():
    for q in l:
      if q['na']!=na or q.get('kop'): continue
      h=Hd(q['h']);b=een(na,h);assert b in q['o'],(k,q);tel[b]=tel.get(b,0)+1;zien.add(tuple(q['h']))
      oud=q['bod']
      if b!=oud: print('verbeterd:',k,q['h'],oud,'wordt',b);q.update(bod=b,waarom='Met steun in ♥ is 2♠ 12-14 pt. Met 11 pt. of minder vraag je gewoon met 2♥ welke hoge kleur het is.')
      q.pop('anders',None);z=anders(na,h,b)
      if z and z['bod'] in q['o']: q['anders']=z
  for i,r in enumerate(P[na][1]):
    while tel.get(r[0],0)<4: U['_sit'].append(maak(na,i,zien));tel[r[0]]=tel.get(r[0],0)+1
  # 2♦ - 2♠ met ♥: een doubleton telt nu ook 1 pt. en 4♥ is vanaf 12 pt.
  OUD=False;na='2♦ > 2♠';tel={};zien=set()
  for k,l in U.items():
    for q in l:
      if q['na']!=na or q['bod']=='pas': continue
      h=Hd(q['h']);b=een(na,h);assert b in q['o'],(k,q);tel[b]=tel.get(b,0)+1;zien.add(tuple(q['h']))
      if b!=q['bod']: print('verbeterd:',k,q['h'],q['bod'],'wordt',b)
      q.update(bod=b,waarom=hwt(h));q.pop('anders',None);z=anders(na,h,b)
      if z and z['bod'] in q['o']: q['anders']=z
  for i,b in enumerate(r[0] for r in P[na][1]):   # van elk bod minstens 4 vragen
    while b!='pas' and tel.get(b,0)<4: U['_sit'].append(maak(na,i,zien));tel[b]=tel.get(b,0)+1
  # na 1♥/1♠ - 2♥/2♠ telt iedereen opnieuw. Met twee kleuren om hulp in te vragen is geen bod afgesproken: daar komt een andere hand. Het toeval gaat daarna verder waar het was, zodat latere vragen gelijk blijven
  toeval=random.getstate()
  for k,l in U.items():
    for q in l:
      if q['na'] not in TRIAL: continue
      h=Hd(q['h']);b=een(q['na'],h);q.pop('bij',None)
      if not b:
        assert len([s for s in SU if h.n(s)>=3 and los(h.k(s))>=2])>1,q
        print('andere hand:',k,q['na'],q['h'],q['bod']);z=maak(q['na'],q['bod'],{tuple(x['h']) for y in U.values() for x in y if x['na']==q['na']});q.pop('anders',None);q.update(z);continue
      if b not in q['o']: q['o'][next(i for i,x in enumerate(q['o']) if x not in('pas',q['bod']))]=b;q['o'].sort(key=lambda x:-1 if x=='pas' else int(x[0])*5+'♣♦♥♠S'.index(x[1]))
      if b!=q['bod']: print('verbeterd:',k,q['na'],q['h'],q['bod'],'wordt',b)
      q.update(bod=b,waarom=next(w(h) if callable(w) else w for x,f,w in P[q['na']][1] if x==b and f(h)));q.pop('anders',None);z=anders(q['na'],h,b)
      if z and z['bod'] in q['o']: q['anders']=z
  for na in TRIAL:   # van elk bod minstens 4 vragen
    l=[q for x in U.values() for q in x if q['na']==na];zien={tuple(q['h']) for q in l}
    for b in dict.fromkeys(r[0] for r in P[na][1]):
      for _ in range(4-sum(q['bod']==b for q in l)): U['_sit'].append(maak(na,b,zien))
  # met twee of drie kleuren om hulp in te vragen: van elk trial bid 2 vragen, en bij gelijke lengte ook
  TWEE=True
  for M in '♥♠':
    na=f'1{M} > 2{M}';e=P[na];zien={tuple(q['h']) for x in U.values() for q in x if q['na']==na}
    nood=lambda h:[h.n(s) for s in SU if s!=M and h.n(s)>=3 and los(h.k(s))>=2]
    for gelijk in(False,True):
      P[na]=(lambda h:e[0](h) and len(nood(h))>1 and (nood(h).count(max(nood(h)))>1)==gelijk,)+tuple(e[1:])
      for b in [r[0] for r in e[1] if r[0] in ('2♠','3♣','3♦','3♥') and r[0]!='3'+M]:
        if not gelijk or b in('2♠','3♣'): U['_sit']+=[maak(na,b,zien) for _ in range(2)]
    P[na]=e
  # de Wereldconventie vraagt hoogstens 5 verliezers. Bij het trekken telde dat niet mee: een hand met meer wordt vervangen
  for k,l in U.items():
    for q in l:
      if q['na'] not in('(2♦ zwak)','(2♥)','(2♠)') or 'h' not in q or q.get('kop'): continue
      if q['bod'][0]=='4' and verlies(Hd(q['h']))>5:
        print('andere hand:',k,q['na'],q['h'],q['bod']);z=maak(q['na'],q['bod'],{tuple(x['h']) for y in U.values() for x in y if x['na']==q['na']});q.pop('anders',None);q.update(z)
      elif q.get('anders',{}).get('bod','')[:1]=='4':
        q.pop('anders');z=anders(q['na'],Hd(q['h']),q['bod'])
        if z and z['bod'] in q['o']: q['anders']=z
  random.setstate(toeval)
def both(f): return [x for M in '♥♠' for x in f(M)]
PLAN={
'stayman':[('1SA',['2♣'],14),('1SA',['3♣','2♦','2♥','pas','3SA'],6),('1SA > 2♣',None,12),('1SA > 2♣ > 2♦',None,4),('1SA > 2♣ > 2♥',None,8),('1SA > 2♣ > 2♠',None,3),('1SA > 2♣ > 2♥ > 2♠',None,3)],
'jacoby':[('1SA',['2♦','2♥'],14),('1SA',['2♣','3♣'],4),('1SA > 2♦',None,5),('1SA > 2♥',None,5),('1SA > 2♦ > 2♥',None,9),('1SA > 2♥ > 2♠',None,9),('2SA',['3♦','3♥'],4)],
'minor':[('1SA',['2♠','2SA'],20),('1SA',['pas','2♣','3SA'],8),('1SA > 2♠',None,11),('1SA > 2SA',None,11)],
'niemeijer':[('1SA',['3♣'],10),('1SA',['2♣','3SA'],7),('1SA > 3♣',None,13),('1SA > 3♣ > 3♦',['3♥','3♠','4♦'],10),('2SA > 3♣',None,6),('2SA > 3♣ > 3♦',None,4)],
'sa2':[('2SA',None,28),('2SA > 3♣',None,8),('2SA > 3♣ > 3♦',None,6),('2SA > 3♠ > 4♣',None,4),('2SA > 3♦',None,4)],
'inverted':[('1♣',['2♣','3♣','1SA','2SA','3SA'],15),('1♦',['2♦','3♦','1SA','2SA','3SA'],15),('1♣ > 2♣',None,10),('1♦ > 2♦',None,10)],
'walsh':[('1♣',['1♦'],18),('1♣',['1♥','1♠'],22),('1♣',['1SA','2♦','2♥','2♠'],10)],
'major':[('1♥',['2♥','3♥','4♥'],8),('1♠',['2♠','3♠','4♠'],8)]+both(lambda M:[(f'1{M} > 2{M}',None,7),(f'1{M} > 2{M} > 2SA',None,3),(f'1{M} > 2{M} > 3♣',None,3),(f'1{M} > 2{M} > 3♦',None,2)])+[('1♥ > 2♥ > 2♠',None,2),('1♠ > 2♠ > 3♥',None,2)],
'relay':[('1♥',['2♣','2♦'],16),('1♠',['2♣','2♦'],16),('1♥',['2♠','2SA','3SA','3♣','3♦','4♥'],9),('1♠',['2♥','2SA','3SA','3♣','3♦','4♠'],9)],
'twoway':[(f'1{m} > 1{M} > 1SA'+x,None,w) for m,M in(('♣','♥'),('♦','♠'),('♣','♠'),('♦','♥')) for x,w in(('',4),(' > 2♣ > 2♦',3),(' > 2♦',3),(' > 2♦ > 2SA',3))],
'checkback2':[(f'1{m} > 1{M} > 2SA > 3♣',None,w) for m in '♣♦' for M,w in(('♥',10),('♠',15))],
'tweeklaver':[('#0',['2♣'],10),('#0',['2♥','2♠','1♥','pas','2♦'],10),('2♣',None,16),('2♣ > 2SA',None,14)],
'multi':[('#0',['2♦'],7),('#1',['2♦'],3),('#0',['2♥','2♠','1♠','1♥'],8),('2♦',None,12),('2♦ > 2♥',None,5),('2♦ > 2♠',None,7),('2♦ > 2SA',None,8)],
'strict':[('#0',['2♥','2♠'],8),('#1',['2♥','2♠'],6),('#1',['pas'],6),('#0',['2♦','1♥','1♠','2♣'],6),('2♥',None,5),('2♠',None,4),('2♥ > 2SA',None,8),('2♠ > 2SA',None,7)],
'negatief':[(x,None,1) for x in('1♣ > (1♦)','1♣ > (1♥)','1♣ > (1♠)','1♦ > (1♥)','1♦ > (1♠)','1♦ > (2♣)')],
'support':[('1♣ > 1♥ > (1♠)',None,15),('1♦ > 1♥ > (1♠)',None,15)]+[(f'1{m} > 1{M} > (dbl)',None,5) for m in '♣♦' for M in '♥♠'],
'leb1sa':[('1SA > (2♥)',None,14),('1SA > (2♠)',None,12),('1SA > (2♦)',None,10),('1SA > (2♥) > 2SA > 3♣',None,5),('1SA > (2♠) > 2SA > 3♣',None,5),('1SA > (2♦) > 2SA > 3♣',None,4)],
'leb1k':[(f'1{o} > (2{X})',None,1) for o,X in(('♣','♦'),('♣','♥'),('♣','♠'),('♦','♥'),('♦','♠'),('♥','♠'))],
'raptor':[(f'(1{s})',['1SA'],6) for s in '♣♦♥♠']+[(f'(1{s})',['dbl'],3) for s in '♣♦♥♠']+[('(1♣)',['1♥','1♠'],4),('(1♦)',['1♠','2♣'],3),('(1♥)',['1♠','2♦'],4),('(1♠)',['2♣','2♥'],3)],
'infodbl':[(f'(1{s})',['dbl'],5) for s in '♣♦♥♠']+[('(1♣)',['1♥'],2),('(1♦)',['1♠','2♣'],3),('(1♥)',['1♠','1SA'],3),('(1♠)',['2♥','1SA'],2)]+[(f'(1{s}) > dbl',None,3) for s in '♣♦♥♠']+[(f'(1{s}) > dbl > (2{s})',None,2) for s in '♣♦♥♠'],
'tweekleuren':[(f'(1{s})',['2'+s,'2SA'],9) for s in '♣♦♥♠']+[('(1♣)',['1♠'],3),('(1♦)',['1♥','2♣'],4),('(1♥)',['1♠','2♣'],4),('(1♠)',['2♥','2♦'],3)],
'landy':[('(1SA sterk)',None,1)],
'zwak2':[('(2♥)',None,10),('(2♠)',None,10),('(2♦ zwak)',None,7),('(2♥) > dbl',None,9),('(2♠) > dbl',None,9),('(2♦ zwak) > dbl',None,5)],
'tegenmulti':[('(2♦ Multi)',None,1)],
}
if __name__=='__main__':
  t=time.time();U={}
  for k,p in PLAN.items(): U[k]=bank(p);print(k,len(U[k]),round(time.time()-t))
  U['_1sa']=bank([('1SA',None,1)],100)
  # RKC en azen
  L=[];seen=set();want=['5♣','5♦','5♥','5♠']*20
  while len(L)<50:
    b=want[len(L)];h=deal();t_='♠♥♦♣'[random.choice([0,0,1,1,2,3])]
    if h.n(t_)<4 or not 8<=h.p<=20: continue
    n=kc(h,t_);v='V' in h.k(t_);a=['5♣','5♦','5♠' if v else '5♥','5♣','5♦'][n] if n<5 else None
    if a!=b or tuple(h.h) in seen: continue
    seen.add(tuple(h.h));az=sum('A' in x for x in h.h);tel=f'{az} {"aas" if az==1 else "azen"}'+(f' en troefheer' if 'H' in h.k(t_) else ', geen troefheer')
    L.append({'na':'4SA (troef)','h':h.h,'bod':a,'bij':f'Troef is {t_}. Partner vraagt met 4SA.','o':['5♣','5♦','5♥','5♠'],'waarom':f'{tel}: {n} keycard{"" if n==1 else "s"}.'+(f' Met twee keycards vertel je ook over de troefvrouw: die heb je {"wel" if v else "niet"}.' if n==2 else ' 5♣ is 0 of 3, 5♦ is 1 of 4.')})
  random.shuffle(L);U['rkc']=L
  L=[];want=['5♣','5♦','5♥']*20
  while len(L)<50:
    b=want[len(L)];h=deal()
    if not(h.bal and 12<=h.p<=22): continue
    n=sum('A' in x for x in h.h);a=['5♣','5♦','5♥','5♣','5♦'][n]
    if a!=b or tuple(h.h) in seen: continue
    seen.add(tuple(h.h));L.append({'na':'4SA (in SA)','h':h.h,'bod':a,'bij':'Jullie spelen SA. Partner vraagt met 4SA azen.','o':['5♣','5♦','5♥'],'waarom':f'Je hebt {n} {"aas" if n==1 else "azen"}. 5♣ is 0 of 3, 5♦ is 1 of 4, 5♥ is 2.'})
  random.shuffle(L);U['azen']=L
  # controles + slemzone
  L=[]
  def ctl(h,s): k=h.k(s);return 'A' in k or k==''
  def geen(h,s): k=h.k(s);return len(k)>=2 and 'A' not in k and 'H' not in k
  cyc=0
  while len(L)<34:
    M='♠♥'[cyc%2];h=deal();sd=[s for s in '♣♦♥♠' if s!=M];doel=(sd+['x'])[cyc//2%4]
    if h.n(M)<4 or not 9<=h.p<=18 or not all(ctl(h,s) or geen(h,s) for s in sd) or tuple(h.h) in seen: continue
    if M=='♥': vlg=['♠','♣','♦'];lv={'♠':'3♠','♣':'4♣','♦':'4♦'};start='3♥';af='4♥'
    else: vlg=['♣','♦','♥'];lv={'♣':'4♣','♦':'4♦','♥':'4♥'};start='3♠';af='4♠'
    f=next((s for s in vlg if ctl(h,s)),None)
    if (f or 'x')!=doel: continue
    seen.add(tuple(h.h));cyc+=1;a=lv[f] if f else af
    w=(f'{f} is de goedkoopste kleur waarin je een eerste controle hebt ({"renonce" if h.k(f)=="" else "aas"}).'+(''.join(f' {s} sla je over: daarmee ontken je daar een controle.' for s in vlg[:vlg.index(f)]))) if f else f'Je hebt in geen enkele bijkleur een controle: terug naar de manche.'
    L.append({'na':'','kop':'Welke controle bied je?','tekst':f'Troef staat vast op {M}: partner heeft net {start} geboden en er is sleminteresse.','h':h.h,'bod':a,'o':[lv[s] for s in vlg]+[af],'waarom':w})
  gz=[('troef',n) for n in range(27,38)]+[('SA',n) for n in range(29,38)];random.shuffle(gz)
  for c,n in gz[:16]:
    a='Manche' if n<(30 if c=='troef' else 32) else 'Klein slem onderzoeken' if n<=(34 if c=='troef' else 35) else 'Groot slem onderzoeken'
    L.append({'na':'','kop':'Hoe ver ga je?','tekst':f'Jullie hebben samen {n} goede punten en spelen '+('een troefcontract met een goede fit.' if c=='troef' else 'SA.'),'bod':a,'o':['Manche','Klein slem onderzoeken','Groot slem onderzoeken'],'waarom':'Troefcontract: klein slem vanaf 30, groot slem vanaf 35 goede punten.' if c=='troef' else 'SA: klein slem vanaf 32, groot slem vanaf 36 goede punten.'})
  random.shuffle(L);U['controles']=L
  # vierde kleur
  L=[];SQ=[('♦','♠','♣','♥','2♥'),('♥','♠','♣','♦','2♦'),('♥','♠','♦','♣','3♣')];cyc=0
  naam={'2♥':1}
  while len(L)<38:
    a,b,c,v,vb=SQ[cyc%3];soort=cyc//3%3;h=deal()
    if not(12<=h.p<=16 and h.n(a)>=5 and h.n(c)>=4 and h.n(b)<=3 and h.n(a)>=h.n(c)) or tuple(h.h) in seen: continue
    stp,ns=h.st(v),h.nost(v)
    if soort==0 and stp: bod='2SA' if vb[0]=='2' else '3SA';w=f'Dekking in {v} gaat altijd voor, ook als je steun hebt.'
    elif soort==1 and ns and h.n(b)==3: bod=('2' if vb[0]=='2' else '3')+b;w=f'Geen dekking in {v}, wel 3 krt. steun in partners {b}.'
    elif soort==2 and ns and h.n(b)<3 and h.n(a)>=6 and h.n(c)==4: bod='3'+a if idx(a)>idx(v) or vb[0]=='2' else None;w=f'Geen dekking in {v} en geen steun in {b}: laat je extra lengte in {a} zien.'
    else: continue
    if not bod or (vb=='2♦' and bod=='3♥') : 
      if vb=='2♦' and soort==2: bod='2♥'
      else: continue
    seen.add(tuple(h.h));cyc+=1
    opt=[('2SA' if vb[0]=='2' else '3SA'),('2' if vb[0]=='2' else '3')+b,('2♥' if vb=='2♦' else '3'+a),('3'+c if vb[0]=='2' else '4'+c)]
    opt.sort(key=lambda b:int(b[0])*5+'♣♦♥♠S'.index(b[1]))
    L.append({'na':'','kop':'Wat antwoord je op de vierde kleur?','tekst':f'Het bieden ging 1{a} – 1{b} – 2{c} – {vb}. Jij bent de openaar.','h':h.h,'bod':bod,'o':opt,'waarom':w})
  FK=[('1♦ – 1♠ – 2♣','♥',2),('1♥ – 1♠ – 2♣','♦',2),('1♥ – 1♠ – 2♦','♣',3),('1♥ – 2♣ – 2♦','♠',2),('1♠ – 2♣ – 2♥','♦',3),('1♠ – 2♦ – 2♥','♣',3)]
  for s,v,l in FK:
    L.append({'na':'','kop':'Welk bod is hier de vierde kleur?','tekst':f'Het bieden ging {s}. Jij bent nu aan bod.','bod':f'{l}{v}','o':[f'{l}{v}']+[x for x in(f'{l}{y}' for y in '♣♦♥♠') if x!=f'{l}{v}'],'waarom':f'{v} is de enige kleur die nog niet geboden is.'+(' Op 3-niveau is dat mancheforcing.' if l==3 else ' Op 2-niveau is dat één ronde forcing.')})
    L.append({'na':'','kop':'Hoeveel punten beloof je met de vierde kleur?','tekst':f'Het bieden ging {s} – {l}{v}.','bod':'13/14 of meer' if l==3 else '10 of meer','o':['6 of meer','10 of meer','13/14 of meer'],'waarom':'Op 3-niveau is de vierde kleur mancheforcing.' if l==3 else 'Op 2-niveau is de vierde kleur rondeforcing vanaf 10 pt.'})
  for q in L[38:]: q['o']=sorted(q['o'],key=lambda x:'♣♦♥♠'.find(x[-1])) if q['kop'][0]=='W' else q['o']
  random.shuffle(L);U['vierde']=L
  # uitkomen
  L=[];gez=set();lbl=lambda k:'10' if k=='T' else k
  def kl_(sa):
    n=random.choice([2,3,4,5]);k=''.join(sorted(random.sample(RK,n),key=RK.index));i=[RK.index(x) for x in k]
    if 'A' in k and not k.startswith('AVBT'): return
    def rij(j): 
      m=1
      while j+m<n and i[j+m]==i[j]+m:m+=1
      return m
    hon=sum(x in 'AHVBT' for x in k)
    if n==2:
      if i[0]>=5 or not sa and k in('HV','VB','BT'): return k,k[0],'Van een tweekaart de hoogste.' if k not in('HV','VB','BT') else 'Van een serie de hoogste.'
      return
    if k.startswith(('HBT','HT9')) or k.startswith('AVBT'): return k,k[1],f'Interne serie: de hoogste van {"-".join(lbl(x) for x in k[1:1+rij(1)])}.'
    m=rij(0)
    if sa:
      if m>=3 and k[0] in 'HVB': return k,k[0],'Goede serie van minstens drie kaarten: de hoogste.'
      if n==3 and k[:2] in('HV','VB'): return k,k[0],'Precies een driekaart met twee opeenvolgende honneurs: de hoogste.'
    elif m>=2 and k[0] in 'HVB': return k,k[0],'Tegen een troefcontract is twee op rij al genoeg: de hoogste.'
    if any(i[j+1]==i[j]+1 and i[j]<=4 for j in range(n-1)) and not(sa and k[:2] in('HV','VB') and m==2): return
    if n==3: return (k,k[2],'Geen serie: van een driekaart met een honneur de derde van boven.') if k[0] in 'HVB' else None
    if n==4: return k,k[2],'Geen goede serie: van een vierkaart de derde van boven.'
    return k,k[4],'Geen goede serie: van een vijfkaart de vijfde van boven.'
  tel={}
  while len(L)<40:
    sa=len(L)%2==0;r=kl_(sa)
    if not r or (sa,r[0]) in gez or tel.get((sa,r[2][:22]),0)>=6: continue
    gez.add((sa,r[0]));tel[(sa,r[2][:22])]=tel.get((sa,r[2][:22]),0)+1
    L.append({'na':'','kop':'Met welke kaart kom je uit?','tekst':'Je komt uit in deze kleur tegen '+('3SA' if sa else 'een troefcontract')+': '+' '.join(lbl(x) for x in r[0]),'bod':lbl(r[1]),'o':[lbl(x) for x in r[0]],'waarom':r[2]})
  for j,k in enumerate(['84','973','9642','72','853','8753','95','742','T863','964']):
    ev=len(k)%2==0;L.append({'na':'','kop':'Hoe signaleer je?','tekst':f'{"Partner" if j%2 else "De leider"} speelt deze kleur voor. Jij hebt {" ".join(lbl(x) for x in k)}.','bod':'Eerst hoog, dan laag' if ev else 'Eerst laag, dan hoog','o':['Eerst hoog, dan laag','Eerst laag, dan hoog'],'waarom':f'Je hebt {len(k)} kaarten, een {"even" if ev else "oneven"} aantal. Hoog-laag toont een even aantal.'})
  random.shuffle(L);U['uitkomst']=L
  # aanvullen per biedsituatie: van elk mogelijk bod minstens 4 vragen, zodat oefenen na een biedverloop altijd afwisselt
  tel={};zien={}
  for l in U.values():
    for q in l:
      if 'h' in q and not q.get('kop'): tel[q['na'],q['bod']]=tel.get((q['na'],q['bod']),0)+1;zien.setdefault(q['na'],set()).add(tuple(q['h']))
  X=[];leeg=[]
  for na,e in P.items():
    if not e or na[0]=='#': continue
    for b in dict.fromkeys(r[0] for r in e[1]):
      ix=[i for i,r in enumerate(e[1]) if r[0]==b];k=0
      while tel.get((na,b),0)<4 and ix:
        q=maak(na,ix[k%len(ix)],zien.setdefault(na,set()),60000)
        if q: X.append(q);tel[na,b]=tel.get((na,b),0)+1;k+=1
        else: ix.pop(k%len(ix))
      if not tel.get((na,b)): leeg.append((na,b))
  U['_sit']=X;print(len(X),'aangevuld per situatie; zonder vraag:',leeg)
  nakijken(U)
  # controle
  C=[c['id'] for c in json.load(open('conventies.json'))];fout=0
  assert set(C)==set(U)-{'_1sa','_sit'},(set(C)^set(U))
  for k,l in U.items():
    assert k=='_sit' or len(l)==(100 if k[0]=='_' else 50),(k,len(l))
    for q in l:
      assert q['bod'] in q['o'] and len(set(q['o']))==len(q['o'])>=2,(k,q)
      if 'h' in q:
        assert sum(map(len,q['h']))==13
        p=sum(HP.get(x,0) for s in q['h'] for x in s)
        r=REC.get((q['na'],q['bod']))
        if q['na'] and not r and q['bod']!='pas' and '(dbl)' not in q['na'] : print('GEEN AFSPRAAK',k,q['na'],q['bod']);fout+=1
        if r and not q.get('kop') and k!='major' and q['na'] not in('1♥ > 2♥','1♠ > 2♠','2♦ > 2♠'):
          m=(q['na'],q['bod']) not in LATER and re.match(r'(\d+)(?:-(\d+)|(\+))?$',r['pt'])
          if m and not int(m[1])<=p<=int(m[2] or(99 if m[3] else m[1])): print('BUITEN',k,q['na'],q['bod'],p,r['pt'],q['h']);fout+=1
          if r.get('vraag') or r.get('voorstel'): print('OPEN',k,q['na'],q['bod']);fout+=1
  json.dump(U,open('vragen.json','w'),ensure_ascii=False,separators=(',',':'))
  print('klaar',sum(map(len,U.values())),'vragen, fouten',fout,'in',round(time.time()-t),'s')
