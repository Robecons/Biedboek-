# De besluiten van 28 december 2026, tweede ronde (vijftien vragen over Basis). Werkt net als ronde1.py: alle oudere vragen zijn dan al getrokken,
# toepassen() zet de nieuwe regels aan en alleen vragen die niet meer kloppen worden verbeterd. Alle andere vragen houden hun sleutel.
# De openingen staan achter bank.RONDE2 in bank.py, besloten.py, tussen.py en openen.py; de rest staat hier.
import json
import bank,besloten,ronde1,tussen
from bank import P,Hd,O,SU,idx,pos
from ronde1 import aanzet
def opent(h,m): return besloten.openen(h,0) not in('1SA','2SA') and not(m=='♣' and h.D==h.C>=4)   # met 6-3-2-2 en een 6 krt. ♣/♦ open je 1SA of 2SA
def nieuw(na,b,*rs,houd=lambda w:False):   # vervangt de regels van bod b; ook na hun doublet, want daar gelden de gewone antwoorden
  for n,z in((na,''),(na+' > (dbl)','Na hun doublet blijven de gewone antwoorden gelden. ')):
    if n not in P: continue
    e=P[n];w=lambda t,z=z:(lambda h:z+(t(h) if callable(t) else t)) if z else t
    P[n]=(e[0],tuple(r for r in e[1] if r[0]!=b or houd(r[2] if isinstance(r[2],str) else r[2](PROEF)))+tuple((b,f,w(t)) for f,t in rs))+tuple(e[2:])
PROEF=Hd(['AHV2','AHV2','AH2','A2'])   # alleen om vaste teksten op te vragen
def toepassen():
  """zet alle besluiten van 28 december 2026 aan, ook voor partij.py; na derde() uit besloten.py"""
  if not bank.DEC28: ronde1.toepassen()
  bank.RONDE2=True;no4=bank.no4
  for na,e in list(P.items()):   # deze handen openen nu 1SA of 2SA, dus openaar kan ze na 1♣/1♦ niet meer hebben
    if e and na[:2] in('1♣','1♦') and aanzet(na)%2==0: P[na]=(lambda h,f=e[0],m=na[1]:opent(h,m) and f(h),)+tuple(e[1:])
  # met 4-4 in ♥ en ♠ altijd eerst 1♥
  for m in '♣♦':
    nieuw('1'+m,'1♥',(lambda h,o='♦' if m=='♣' else '♣':h.S==h.H==4 and h.p>=6 and not(h.p>=12 and h.n(o)>=5),'4-4 in ♥ en ♠: dan bied je altijd eerst 1♥.'),houd=lambda w:True)
  # 1♣: evenwichtig met 11-12 pt. is 2SA, en 1♦ begint bij 6 pt.
  nieuw('1♣','1♦',(lambda h:no4(h) and 6<=h.p<=10 and 4<=h.D<=5 and h.C<4,'Geen vierkaart hoog en 6-11 pt.: 1♦.'),houd=lambda w:'minder dan 12' not in w)
  nieuw('1♣','2SA',(lambda h:no4(h) and h.bal and h.C<=4 and 11<=h.p<=12,'Evenwichtig, 11-12 pt. en geen vierkaart hoog.'))
  # de sprong met een 6 krt. is hooguit 9 pt. als dezelfde kleur vanaf 10 pt. op 2-niveau kan
  nieuw('1♦','3♣',(lambda h:h.C>=6 and no4(h) and 6<=h.p<=9,'6 krt. ♣ en 6-9 pt.: sprong. Vanaf 10 pt. bied je 2♣.'))
  nieuw('1♠','3♥',(lambda h:h.S<3 and h.H==6 and max(h.D,h.C)<5 and 8<=h.p<=9,'6 krt. ♥, geen steun in ♠ en 6-9 pt.: de sprong naar 3♥. Kwetsbaar is dat 8-9 pt. Vanaf 10 pt. bied je 2♥.'))
  nieuw('1♠','2♥',(lambda h:h.S<3 and h.H>=5 and 10<=h.p<=15 and max(h.D,h.C)<5,lambda h:f'{h.H} krt. ♥, 10+ pt. en geen fit in ♠.'))
  # openaar na 1♥/1♠ - 1SA: dezelfde punten als na 1♥ - 1♠
  for M in '♥♠':
    an=[s for s in '♣♦♥' if s!=M];lang=lambda h,an=an:[s for s in an if h.n(s)>=4 and h.n(s)==max(h.n(x) for x in an)]
    een6=lambda h,M=M,an=an:h.n(M)==6 and all(h.n(s)<4 for s in an)
    pos(f'1{M} > 1SA',lambda h,M=M:h.p>=12 and besloten.openen(h,0)=='1'+M and h.n(M)<=6 and h.n(O[M])<=4 and h.q[1]<5,
     ('pas',lambda h:h.bal and h.p<=13,'Evenwichtig met 12-13 pt.: passen. Partner heeft hooguit 10 pt.'),
     *[('2'+s,lambda h,s=s,M=M,lang=lang:h.n(M)==5 and lang(h)==[s] and h.p<=17,f'5 krt. {M} en 4 krt. {s} met 12-17 pt.: je tweede kleur.') for s in an],
     ('2'+M,lambda h,een6=een6:een6(h) and h.p<=14,f'6 krt. {M} en 11-14 pt.: 2{M}.'),('3'+M,lambda h,een6=een6:een6(h) and 15<=h.p<=17,f'6 krt. {M} en 15-17 pt.: 3{M}.'),
     ('2SA',lambda h:h.bal and 18<=h.p<=19,'Evenwichtig met 18-19 pt.: 2SA.'),
     *[('3'+s,lambda h,s=s,M=M,lang=lang:h.n(M)==5 and lang(h)==[s] and 18<=h.p<=19,f'5 krt. {M} en 4 krt. {s} met 18-19 pt.: je tweede kleur met een sprong, mancheforcing.') for s in an])
  # zij openen 1 in een kleur: doublet met een evenwichtige hand vanaf 16 pt.
  for s in '♣♦♥♠':
    e=P[f'(1{s})'];P[f'(1{s})']=(e[0],tuple(e[1])+(('dbl',lambda h:16<=h.p<=20 and h.bal,'16+ pt. en evenwichtig: eerst doublet, daarna SA. 1SA is hier Raptor.'),))+tuple(e[2:])
  # zij openen een zwakke 2: met een goede 6 krt. en 12-15 pt. spring je
  for X in '♦♥':
    na='(2♦ zwak)' if X=='♦' else f'(2{X})';rest=[x for x in '♣♦♥♠' if x!=X]
    for x in [x for x in '♥♠' if idx(x)>idx(X)]:
      kort=lambda h,x=x,rest=rest:all(h.n(y)<4 for y in rest if y!=x) and bank.gd(h,x)
      nieuw(na,'2'+x,(lambda h,x=x,kort=kort:kort(h) and h.n(x)==5 and 10<=h.p<=15,f'Goede 5 krt. {x} en 10-15 pt.'),(lambda h,x=x,kort=kort:kort(h) and h.n(x)==6 and 10<=h.p<=11,f'Goede 6 krt. {x} en 10-11 pt. Vanaf 12 pt. spring je naar 3{x}.'))
      nieuw(na,'3'+x,(lambda h,x=x,kort=kort:kort(h) and h.n(x)==6 and 12<=h.p<=15,f'Goede 6 krt. {x} en 12-15 pt.: een sprong naar 3{x}.'))
if __name__=='__main__':
  ronde1.herstel(20270116,'tweede ronde',toepassen,lambda na,h:not na[:2] in('1♣','1♦') or opent(h,na[1]),True)
  # de openingen zelf
  U=json.load(open('vragen.json'));n=0
  for k,l in U.items():
    for q in l:
      if q['na'] or q.get('kop') or 'h' not in q or 'wetsbaar' not in q.get('bij',''): continue
      h=Hd(q['h']);kw=int(q['bij'].startswith('Je bent kwetsbaar'));b=besloten.openen(h,kw)
      if b and b!=q['bod']:
        print('opening verbeterd:',k,q['h'],q['bod'],'wordt',b);n+=1;q.pop('anders',None);q.update(bod=b,waarom=bank.owhy(b,kw)(h))
        if b not in q['o']: q['o']=sorted({b,*q['o']},key=ronde1.BOD)
  json.dump(U,open('vragen.json','w'),ensure_ascii=False,separators=(',',':'));print(n,'openingen verbeterd')
