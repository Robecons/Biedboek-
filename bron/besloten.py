# Oefenvragen (lijst _bes in vragen.json) en regels bij de keuzes van 26 december 2026.
# Een eigen bestand met een eigen startgetal: zo blijven alle andere vragen en hun sleutels gelijk.
# Wie dit bestand importeert, krijgt de regels ook in bank.P. tussen.py doet dat bewust niet, om dezelfde reden.
import json,random,re
import bank
from bank import P,VOL,O,pos,maak,sa1,no4,M4,HP
bank.openhand=lambda na,h:False   # 5-4 en 4-4-4-1 na 1SA zijn besloten
P.update(VOL)
random.seed(20261227)
def anders(na,f,*rs,pre=None):   # regel van een bod vervangen (f(bod, uitleg)) en nieuwe regels toevoegen
  e=P[na];P[na]=(pre or e[0],tuple(r for r in e[1] if not f(r[0],r[2] if isinstance(r[2],str) else ''))+rs)+tuple(e[2:])
h54=lambda h:sorted((h.S,h.H))==[4,5]
vlak=lambda h:h.bal and no4(h)
anders('1SA',lambda b,w:b=='3SA' or w.startswith('5-4 in de'),
 ('2♣',lambda h:h54(h) and h.p<=9,'5-4 in ♥ en ♠ en hooguit 9 pt.: eerst 2♣. Vanaf 10 pt. bied je 3♦ of 3♥.'),
 ('3SA',lambda h:no4(h) and 11<=h.p<=15 and max(h.l)<6,'11-15 pt. zonder vierkaart hoog: gewoon 3SA.'),
 ('4SA',lambda h:vlak(h) and 16<=h.p<=17,'Vlak met 16-17 pt.: 4SA nodigt uit voor 6SA. Het vraagt geen azen.'),
 ('6SA',lambda h:vlak(h) and 18<=h.p<=21,'Vlak met 18+ pt.: samen heb je minstens 32 pt., dus 6SA.'),
 pre=lambda h:h.p<=21 and sum(x>=5 for x in h.l)<=1 and max(h.l)<=7)
b2=lambda h:P['1SA'][0](h) and [r[0] for r in P['1SA'][1] if r[1](h)]==['2♣']
anders('1SA > 2♣ > 2♦',lambda b,w:b in('3♥','3♠'),*[('3'+M,lambda h,M=M:h54(h) and h.n(M)==5 and 8<=h.p<=9,f'8-9 pt. met 5 krt. {M} en 4 krt. in de andere hoge kleur: inviterend.') for M in '♥♠'],pre=b2)
for M in '♥♠': P['1SA > 2♣ > 2'+M]=(b2,)+tuple(P['1SA > 2♣ > 2'+M][1:])
for t,M,o in(('3♦','♥','♠'),('3♥','♠','♥')):
  pos(f'1SA > {t}',sa1,('3'+M,lambda h:True,'Verplicht: je biedt de volgende kleur.'))
  pos(f'1SA > {t} > 3{M}',lambda h,M=M:h.n(M)==5 and 10<=h.p<=14,
   ('3SA',lambda h,o=o:h.n(o)==4,f'5 krt. {M} en 4 krt. {o} met 10+ pt.: 3SA maakt je verdeling bekend.'),
   *[('4'+m,lambda h,m=m:h.n(m)==5,f'5 krt. {M} en 5 krt. {m}: die tweede kleur bied je nu.') for m in '♣♦'],
   *([('4♥',lambda h:h.H==5,'5-5 in ♥ en ♠: na 3♥ en 3♠ bied je 4♥.')] if M=='♠' else []))
pos('1SA > 4SA',sa1,('pas',lambda h:h.p<=15,'14-15 pt. is een minimum: passen.'),('6SA',lambda h:h.p>=16,'16-17 pt. is een maximum: 6SA.'))
bank.slemtransfers();bank.manche18();e=P['2SA'];P['2SA']=(lambda h:h.p<=11 and sum(x>=5 for x in h.l)<=1 and (h.p<=9 or bank.slem6(h)),)+tuple(e[1:])
# ---------- openaar na 1♥ - 1♠. Met 3 krt. ♠ én een tweede kleur passen 2♠ en 2♣/2♦ allebei: geen vraag
tk=lambda h,m:h.n(m)>=4 and h.n(m)>h.n('♦' if m=='♣' else '♣') and h.S<3
pos('1♥ > 1♠',lambda h:h.p>=12 and 5<=h.H<=6 and h.H>h.S and h.H>=max(h.l) and not sa1(h) and not(h.S>=3 and max(h.D,h.C)>=4),
 ('1SA',lambda h:h.H==5 and h.bal and h.S<=2 and max(h.D,h.C)<4 and h.p<=13,'12-13 pt., vlak, hooguit 2 krt. ♠ en geen tweede kleur: 1SA.'),
 ('2♠',lambda h:h.H==5 and 3<=h.S<=4 and h.p<=14,lambda h:f'{h.S} krt. ♠ en 12-14 pt.: 2♠ laat de steun en je minimum zien.'),
 ('3♠',lambda h:h.S==4 and 15<=h.p<=17,'4 krt. ♠ en 15-17 pt.: steunen met een sprong.'),
 ('4♠',lambda h:h.S==4 and 18<=h.p<=19,'4 krt. ♠ en 18-19 pt.: direct de manche.'),
 *[('2'+m,lambda h,m=m:tk(h,m) and h.p<=17,f'5+ krt. ♥ en 4+ krt. {m} met 12-17 pt.: je tweede kleur.') for m in '♣♦'],
 *[('3'+m,lambda h,m=m:tk(h,m) and 18<=h.p<=19,f'5+ krt. ♥ en 4+ krt. {m} met 18-19 pt.: je tweede kleur met een sprong, mancheforcing.') for m in '♣♦'])
# ---------- openaar na 1♣/1♦ en een antwoord. Passen er twee afspraken, dan is de hand geen vraag
def openen(h,kw):
  if h.p in(18,19) and max(h.l)<7 and h.q[1]<6:
    if h.bal and h.p==19 and h.D<4 and max(h.S,h.H)<5 or bank.RONDE2 and h.p==19 and bank.zes(h) and h.C==6: return '2SA'
    if max(h.S,h.H)>=5: return ('1♠' if bank.RONDE3 else None) if h.S==h.H else '1♠' if h.S>h.H else '1♥'
    return '1♦' if h.D>=4 and (h.D>h.C or bank.DEC28 and h.D==h.C) else '1♣' if h.C>h.D else None
  return bank.opening(h,kw)
for m in '♣♦':
  for M in '♥♠':
    o=O[M];n=f'1{m} > 1{M}';fit=lambda h,M=M:h.n(M)==4;geen=lambda h,M=M:h.n(M)<4 and not(M=='♥' and h.S>=4)
    lang=lambda h,m=m,geen=geen:geen(h) and h.n(m)==6 and h.q[1]<4
    rs=[(f'{x}{M}',lambda h,a=a,b=b,fit=fit:fit(h) and a<=h.p<=b,f'4 krt. steun in {M} en {a}-{b} pt.') for x,a,b in((2,12,14),(3,15,17),(4,18,19))]
    rs+=[('1SA',lambda h,geen=geen:geen(h) and h.bal and 12<=h.p<=13,'Evenwichtig met 12-13 pt. en geen passend ander bod: 1SA.'),
      ('2SA',lambda h,geen=geen:geen(h) and h.bal and 18<=h.p<=19,'Evenwichtig met 18-19 pt.: 2SA.')]
    rs+=[(b,lambda h,a=a,c=c,lang=lang:lang(h) and a<=h.p<=c,f'6 krt. {m} en {a}-{c} pt.') for b,a,c in(('2'+m,11,14),('3'+m,15,17),('3SA',18,19))]
    if M=='♥': rs.append(('1♠',lambda h:h.S==4 and h.H<4 and 12<=h.p<=17,'4 krt. ♠ en geen 4 krt. ♥: 1♠.'))
    if M=='♥': rs.append(('2♠',lambda h:h.S==4 and h.H<4 and 18<=h.p<=19,'4 krt. ♠ en 18-19 pt.: sprong naar 2♠.'))
    if m=='♦': rs.append(('2♣',lambda h,geen=geen:geen(h) and h.D>=5 and h.C>=4 and 12<=h.p<=17,'5 krt. ♦ en 4 krt. ♣: je tweede kleur.'))
    else: rs.append(('2♦',lambda h,geen=geen:geen(h) and h.C>=5 and h.D>=4 and h.C>h.D and 16<=h.p<=19,'Langere ♣ dan ♦ en 16-19 pt.: reverse.'))
    if M=='♠': rs.append(('2♥',lambda h,m=m:h.S<4 and h.H==4 and h.n(m)>=5 and 16<=h.p<=19,f'5 krt. {m}, 4 krt. ♥ en 16-19 pt.: reverse.'))
    rs.append(('2'+M,lambda h,M=M:h.n(M)==3 and min(h.l)<=1 and 12<=h.p<=14,f'3 krt. {M} met een singleton of renonce en 12-14 pt.: ook dan steun je.'))
    pos(n,lambda h,m=m:openen(h,0)=='1'+m,*rs)
pos('1♣ > 1♦',lambda h:openen(h,0)=='1♣',
 *[('1'+M,lambda h,M=M:h.n(M)==4 and h.C>=5 and 16<=h.p<=19,f'4 krt. {M}, minstens 5 krt. ♣ en 16-19 pt.: forcing.') for M in '♥♠'],
 ('1SA',lambda h:h.bal and 12<=h.p<=13,lambda h:'Evenwichtig met 12-13 pt.: 1SA.'+(' Je vierkaart hoog sla je over: partner heeft er meestal geen, en 1♥ of 1♠ is 16-19 pt.' if max(h.S,h.H)==4 else '')),
 ('2♣',lambda h:h.C==5 and min(h.l)<=1 and h.D<4 and 11<=h.p<=15,'5 krt. ♣ met een singleton of renonce en 11-15 pt.: 2♣.'),
 ('2♣',lambda h:h.C==6 and 11<=h.p<=15,'6 krt. ♣ en 11-15 pt.: 2♣.'),
 ('3♣',lambda h:h.C==6 and 15<=h.p<=17,'6 krt. ♣ en 15-17 pt.: 3♣.'),('3SA',lambda h:h.C==6 and 18<=h.p<=19,'6 krt. ♣ en 18-19 pt.: 3SA.'))
pos('1♦ > 2♣',lambda h:openen(h,0)=='1♦',
 ('2♦',lambda h:h.D==6 and 11<=h.p<=14,'6 krt. ♦ en 11-14 pt.: 2♦.'),
 *[('2'+M,lambda h,M=M:h.n(M)==4 and h.D>=5 and 16<=h.p<=19,f'4 krt. {M}, langere ♦ en 16-19 pt.: reverse, rondeforcing.') for M in '♥♠'],
 ('2SA',lambda h:h.bal and 12<=h.p<=13 and max(h.S,h.H)<4,'Evenwichtig met 12-13 pt.: 2SA. Partner mag passen.'),
 ('3♦',lambda h:h.D==6 and 15<=h.p<=17,'6 krt. ♦ en 15-17 pt.: 3♦, mancheforcing.'),('3SA',lambda h:h.D==6 and 18<=h.p<=19,'6 krt. ♦ en 18-19 pt.: 3SA.'))
# onze 2♣ na 2♦ van partner: de langste hoge kleur, met 4-4 altijd 2♥
pos('2♣ > 2♦',bank.z2,('2♥',lambda h:h.H>=h.S,lambda h:'4-4 in de hoge kleuren: dan bied je altijd 2♥.' if h.S==h.H else '♥ is je langste hoge kleur.'),('2♠',lambda h:h.S>h.H,'♠ is je langste hoge kleur.'))
# ---------- 1♣/1♦ - 1♥/1♠ - 2♥/2♠: allebei herwaarderen met 4+ krt. in de kleur. Geldt alleen in dit biedverloop
STEUN=[(m,M,f'1{m} > 1{M} > 2{M}') for m in '♣♦' for M in '♥♠']
hwd,hwdt=bank.hwd,bank.hwdt
vlak12=lambda h:h.D==h.C==3 and max(h.S,h.H)==4 and 12<=h.p<=13   # 4-3-3-3: 1♦ belooft 4 krt., dus 1♣
for m,M,s in STEUN:
  bank.HERW[s]=bank.HERW[f'{s} > 3{M}']=hwd
  pos(s,lambda h,m=m,M=M:h.n(M)>=4 and hwd(h)<=16 and bank.een('1'+m,h)=='1'+M,
   ('pas',lambda h:hwd(h)<=10,lambda h:hwdt(h,'T/m 10 pt. pas je.')),
   ('3'+M,lambda h:11<=hwd(h)<=12,lambda h,M=M:hwdt(h,f'Met 11-12 pt. nodig je uit met 3{M}.')),
   ('4'+M,lambda h:hwd(h)>=13,lambda h,M=M:hwdt(h,f'Vanaf 13 pt. bied je 4{M}.')))
  pos(f'{s} > 3{M}',lambda h,m=m,M=M:h.n(M)==4 and 12<=h.p<=14 and (bank.opening(h,False)=='1'+m or m=='♣' and vlak12(h)),
   ('pas',lambda h:hwd(h)==12,lambda h:hwdt(h,'Met 12 pt. heb je een minimum en pas je.')),
   ('4'+M,lambda h:hwd(h)>=13,lambda h,M=M:hwdt(h,f'Vanaf 13 pt. neem je de uitnodiging aan met 4{M}.')))
DRIE='6 krt. ♦, een sterke 3 krt. ♠ en minstens 15 pt.: 2♠, rondeforcing. Heeft partner dekking in ♥, dan kan het nog 3SA worden.'
# ---------- keuzes die pas na de eerdere vragen zijn genomen. Apart, zodat het trekken van die vragen gelijk blijft
def derde():
  # 1♦ - 2♣ - 2♠ mag sinds 27 december 2026 ook met een sterke 3 krt. ♠. Dan passen 2♠ en 3♦ of 3SA allebei: geen vraag en geen spel
  e=P['1♦ > 2♣'];P['1♦ > 2♣']=(e[0],tuple(e[1])+(('2♠',lambda h:h.D==6 and h.S==3 and 15<=h.p<=19 and sum(k in h.k('♠') for k in 'AHVB')>=2 and h.H<4,DRIE),))+tuple(e[2:])
  # openaar na 1♥ - 1♠: met 12-14 pt. gaat steun voor een tweede kleur; 2♥ en 3♥ met een 6 krt.
  t3=lambda h,m:h.n(m)>=4 and h.n(m)>h.n('♦' if m=='♣' else '♣') and h.S<=3 and not(h.S==3 and(h.p<15 or h.p>17))
  een6=lambda h:h.H==6 and h.S<3 and max(h.D,h.C)<4
  w=lambda h,m:f'5+ krt. ♥ en 4+ krt. {m} met 12-17 pt.: je tweede kleur.'+(' Met 3 krt. ♠ steun je alleen met 12-14 pt.' if h.S==3 else '')
  pos('1♥ > 1♠',lambda h:openen(h,0)=='1♥' and h.H<=6 and h.H>h.S,
   ('2♠',lambda h:3<=h.S<=4 and 12<=h.p<=14,lambda h:f'{h.S} krt. ♠ en 12-14 pt.: 2♠.'+(' Steun gaat voor je tweede kleur.' if max(h.D,h.C)>=4 else '')),
   ('2♥',lambda h:een6(h) and 11<=h.p<=14,'6 krt. ♥, geen steun in ♠ en 11-14 pt.: 2♥.'),('3♥',lambda h:een6(h) and 15<=h.p<=17,'6 krt. ♥, geen steun in ♠ en 15-17 pt.: 3♥. Partner mag passen.'),
   *[('2'+m,lambda h,m=m:t3(h,m) and 12<=h.p<=17,lambda h,m=m:w(h,m)) for m in '♣♦'],
   *[r for r in P['1♥ > 1♠'][1] if r[0] in('1SA','3♠','4♠','3♣','3♦')])
  # 5-5 na 1SA: 3♦ of 3♥ vanaf 9 pt.
  h55=lambda h:sum(x==5 for x in h.l)==2 and max(h.S,h.H)==5
  e=P['1SA'];P['1SA']=(lambda h,e=e:e[0](h) or h55(h) and 9<=h.p<=14,tuple((b,lambda h,f=f:not h55(h) and f(h),u) for b,f,u in e[1])+(
   ('3♦',lambda h:h55(h) and h.S<5 and h.p>=9,'5-5 met ♥ en 9+ pt.: 3♦. Je tweede kleur bied je daarna.'),
   ('3♥',lambda h:h55(h) and h.S==5 and h.p>=9,lambda h:'5-5 met ♠ en 9+ pt.: 3♥. '+('Daarna laat je met 4♥ ook je ♥ zien.' if h.H==5 else 'Je tweede kleur bied je daarna.')))) +tuple(e[2:])
  for t,M in(('3♦','♥'),('3♥','♠')):
    n=f'1SA > {t} > 3{M}';e=P[n];P[n]=(lambda h,M=M,e=e:e[0](h) or h55(h) and h.n(M)==5 and h.p==9,)+tuple(e[1:])
  # 2SA - 3♠ - 4♣: ♣ met sleminteresse vanaf 8 pt.; 4SA is RKC met ♣ als troef. Vanaf hoeveel punten je zelf 4SA biedt is niet afgesproken
  k6=lambda h:h.C==6 and no4(h) and h.D<5
  e=P['2SA'];P['2SA']=(lambda h,e=e:e[0](h) or k6(h) and (8 if bank.DEC28 else 5)<=h.p<=9,e[1]+(('3♠',lambda h:k6(h) and (8 if bank.DEC28 else 5)<=h.p<=9,lambda h:'6 krt. ♣: via 3♠. '+('Na 4♣ laat je met 4♥ je sleminteresse zien.' if h.p>=8 else 'Na 4♣ van openaar pas je.')),))+tuple(e[2:])
  n='2SA > 3♠ > 4♣';e=P[n];P[n]=(lambda h,e=e:e[0](h) or k6(h) and (8 if bank.DEC28 else 5)<=h.p<=9,(('pas',lambda h:h.C>=6 and h.p<=7,'♣ is je lange kleur en je hebt een zwakke hand: passen.'),('4♥',lambda h:k6(h) and h.p>=8,'6 krt. ♣ en 8+ pt.: 4♥ toont sleminteresse in ♣. Het zegt niets over ♥.'),*[r for r in e[1] if r[0]!='pas']))+tuple(e[2:])
  def rkc(b):
    def f(h):
      k=bank.kc(h,'♣');v='V' in h.k('♣');return k<5 and b==['5♣','5♦','5♠' if v else '5♥','5♣','5♦'][k]
    return f
  def tel(h):
    k=bank.kc(h,'♣');a=sum('A' in x for x in h.h)
    return f'RKC met ♣ als troef: {a} {"aas" if a==1 else "azen"}'+(' en ♣H' if 'H' in h.k('♣') else ', geen ♣H')+f', dus {k} keycard{"" if k==1 else "s"}.'+(f' Met twee keycards vertel je ook over ♣V: die heb je {"wel" if "V" in h.k("♣") else "niet"}.' if k==2 else ' 5♣ is 0 of 3, 5♦ is 1 of 4.')
  pos(n+' > 4SA',bank.sa2,*[(b,rkc(b),tel) for b in('5♣','5♦','5♥','5♠')])
# (biedverloop, bod, aantal, alleen handen die hieraan voldoen, conventie waar de vraag bij meetelt)
PLAN=[*[('2SA',b,5,None,'sa2') for b in('4♣','4♦','4♥')],('1SA','2♣',8,h54,'stayman'),('1SA','3♦',5,None,None),('1SA','3♥',5,None,None),('1SA','3SA',4,lambda h:h.p==15,None),('1SA','4SA',5,None,None),('1SA','6SA',5,None,None),
 *[('1SA > 2♣ > 2♦',b,4,h54,'stayman') for b in('2♥','2♠','3♥','3♠')],
 *[(f'1SA > {t} > 3{M}','3SA',4,None,None) for t,M in(('3♦','♥'),('3♥','♠'))],
 ('1SA > 4SA','pas',5,None,None),('1SA > 4SA','6SA',5,None,None),
 *[('1♥ > 1♠',b,n,None,None) for b,n in(('1SA',6),('2♠',8),('3♠',5),('4♠',5),('2♣',5),('2♦',5),('3♣',4),('3♦',4))],
 # tweede ronde
 *[('1♣ > 1♦',b,5,None,'walsh') for b in('1♥','1♠','1SA','2♣','3♣','3SA')],*[('1♦ > 2♣',b,4,None,None) for b in('2♦','2♥','2♠','2SA','3♦','3SA')],
 ('2♣ > 2♦','2♥',6,None,'tweeklaver'),('2♣ > 2♦','2♠',4,None,'tweeklaver'),
 *[(f'1{m} > 1{M}',b,3,None,None) for m in '♣♦' for M in '♥♠' for b in dict.fromkeys(r[0] for r in P[f'1{m} > 1{M}'][1])],
 # na 1♦ - 1♥ past met 3 krt. ♥ altijd ook 2♣ of 2♦
 *[(f'1{m} > 1{M}','2'+M,3,lambda h,M=M:h.n(M)==3,None) for m,M in(('♣','♥'),('♣','♠'),('♦','♠'))],
 ('1♥','2♠',5,lambda h:h.p==10,None),
 # herwaarderen na steun
 *[(s,b,3,None,None) for _,M,s in STEUN for b in('pas','3'+M,'4'+M)],*[(f'{s} > 3{M}',b,2,None,None) for m,M,s in STEUN for b in('pas','4'+M) if b!='pas' or m=='♣'],   # na 1♦ heeft openaar altijd een doubleton, dus nooit 12
 derde,
 ('1♥ > 1♠','2♠',6,lambda h:max(h.D,h.C)>=4,None),('1♥ > 1♠','2♥',6,None,None),('1♥ > 1♠','3♥',6,None,None),*[('1♥ > 1♠','2'+m,3,lambda h:h.S==3,None) for m in '♣♦'],
 ('1SA','3♦',5,lambda h:h.p==9,None),('1SA','3♥',5,lambda h:h.p==9,None),*[(f'1SA > {t} > 3{M}',b,2,None,None) for t,M in(('3♦','♥'),('3♥','♠')) for b in('4♣','4♦')],('1SA > 3♥ > 3♠','4♥',3,None,None),
 ('2SA','3♠',4,lambda h:h.p>=8,'sa2'),('2SA > 3♠ > 4♣','4♥',5,None,'sa2'),('2SA > 3♠ > 4♣','pas',3,lambda h:h.p>=5,'sa2'),*[('2SA > 3♠ > 4♣ > 4SA',b,3,None,'sa2') for b in('5♣','5♦','5♥','5♠')]]
if __name__=='__main__':
  from keuzes import stelsel
  bank.NAKIJK=True;S=stelsel();U=json.load(open('vragen.json'));U.pop('_bes',None)
  sl=lambda q:q['na']+q.get('tekst','')+q['bod']+'.'.join(q.get('h') or []);had={sl(q) for l in U.values() for q in l};uit=[]
  for stap in PLAN:
    if callable(stap): stap();continue
    na,b,n,f,cv=stap
    pre,rs=P[na][:2];seen=set();tel=k=0
    if f: P[na]=(lambda h,pre=pre,f=f:pre(h) and f(h),)+tuple(P[na][1:])
    ix=[i for i,r in enumerate(rs) if r[0]==b]
    while tel<n:
      assert ix,('geen hand',na,b)
      # bij de verkeerde vergelijkingshand mag de beperking f niet meetellen, daarom pas daarna zoeken
      q=maak(na,ix[k%len(ix)],seen,400000);k+=1
      if not q: ix.pop((k-1)%len(ix));continue
      if sl(q) in had: continue
      P_=P[na];P[na]=(pre,)+tuple(P_[1:]);q.pop('anders',None);h=bank.Hd(q['h']);assert bank.een(na,h)==b,(na,b,q['h'])
      z=bank.anders(na,h,b);P[na]=P_
      if z:
        q['anders']=z
        if z['bod'] not in q['o']:
          for i in range(len(q['o'])):
            if q['o'][i]!=b: q['o'][i]=z['bod'];break
          q['o'].sort(key=lambda x:-1 if x=='pas' else int(x[0])*5+'♣♦♥♠S'.index(x[1]))
      r=S[na+' > '+b];m=re.match(r'(\d+)(?:-(\d+)|(\+))?$',r['pt'] or '');p=hwd(h) if bank.HERW.get(na)is hwd else h.p
      assert not r.get('voorstel') and not r.get('vraag') and not (r.get('vs') or {}).get('pt'),('open',na,b)
      assert not m or (na,b) in bank.LATER or int(m[1])<=p<=int(m[2] or(99 if m[3] else m[1])),('buiten',na,b,p,r['pt'])
      assert b in q['o'] and len(set(q['o']))==len(q['o'])>=2,q
      if cv: q['cv']=cv
      uit.append(q);tel+=1
    P[na]=(pre,)+tuple(P[na][1:])
  # de hand uit de melding van 27 december 2026: 2♠ is nu goed. 3♦ past ook en staat daarom niet meer bij de keuzes
  q,=[q for q in uit if q['na']=='1♦ > 2♣' and q['h']==['HB5','','AH9854','HBT6']];q.update(bod='2♠',waarom=DRIE,o=[b for b in q['o'] if b!='3♦'])
  U['_bes']=uit;json.dump(U,open('vragen.json','w'),ensure_ascii=False,separators=(',',':'));print(len(uit),'vragen bij de keuzes van 26 december')
