# Het besluit van 1 januari 2027 (achtste ronde): een doubleton heer-vrouw, heer-boer of vrouw-boer krijgt bij herwaarderen geen extra punt (samen 5, 4 en 3).
# Een doubleton met een aas of een kleine kaart (AH, H4, V4) houdt het extra punt. De telling staat in bank.py (plaat, hwd en hwdt); toepassen() zet hem aan.
# Alleen vragen die niet meer kloppen worden verbeterd. Daarna komen er dertien vragen bij (lijst _rd8).
# Besloten op 2 januari 2027: openaar met een lichte opening die na herwaardering maar 11 pt. telt, zoals ♠ HB ♥ B843 ♦ VB ♣ HT632 na 1♣ - 1♥, geeft gewoon de laagste steun (2♥).
# Zo ook na hun kleur als uitnodiging, 1♠ - (2♦) - 3♦: 3♠. Daarover gaan de laatste drie vragen van _rd8.
import json
import bank,ronde1,ronde6
from bank import P,hwd,hwdt,plaat,kaal
HUN=('1♥ > (1♠) > 2♠','1♥ > (2♣) > 3♣','1♥ > (2♦) > 3♦','1♠ > (2♣) > 3♣','1♠ > (2♦) > 3♦','1♠ > (2♥) > 3♥')
def toepassen():
  """zet alle besluiten aan; na derde() uit besloten.py"""
  if bank.RONDE8: return
  if not bank.RONDE6: ronde6.toepassen()
  bank.RONDE8=True
  for na in HUN:
    e=P[na];T=bank.HERW[na];b='3'+na[1];t=f'Ook met 11 pt. bied je hier het minimum: {b}.'
    P[na]=(e[0],tuple((x,(lambda h,g=g,T=T:g(h) and T(h)>=12) if x==b else g,u) for x,g,u in e[1])+((b,lambda h,T=T:T(h)<=11,lambda h,t=t:hwdt(h,t)),))+tuple(e[2:])
  for na in [f'1{m} > 1{M}'+x for m in '♣♦' for M in '♥♠' for x in('',' > (dbl)')]+['1♥ > 1♠']:
    M=na[6];e=P[na];t=f'Met 4 krt. {M} en een minimum steun je met 2{M}, ook als het maar 11 pt. is.'
    P[na]=(e[0],tuple(e[1])+(('2'+M,lambda h,M=M:h.n(M)==4 and hwd(h)==11,lambda h,t=t:hwdt(h,t)),))+tuple(e[2:])
if __name__=='__main__':
  ronde1.herstel(20270501,'achtste ronde',toepassen,lambda na,h:True,True,ronde6.toepassen)
  import basis4
  T=lambda na:bank.HERW[na]
  een=lambda na,n:(lambda h:plaat(h)==1 and not kaal(h) and T(na)(h)==n)   # op de grens: met de oude telling was het een ander bod
  mooi=lambda na,n:(lambda h:not plaat(h) and not kaal(h) and h.l.count(2)==1 and T(na)(h)==n and any(len(k)==2 and k[0] in 'AHV' and k not in('AT',) for k in h.h))   # het extra punt blijft
  def w(na,b):
    def f(h):
      u=next(r[2] for r in P[na][1] if r[0]==b and r[1](h));return (u(h) if callable(u) else u)+' Een doubleton met een aas of een kleine kaart krijgt gewoon 1 pt. extra.'
    return f
  def laag(h): k=next(k for k in h.h if k in('HV','HB','VB'));return f'Je telt {h.p} pt. Je doubleton {dict(HV="heer-vrouw",HB="heer-boer",VB="vrouw-boer")[k]} krijgt er niets bij, dus je komt niet aan de 11-12 pt. voor 2♦. Met 6-10 pt. en geen vierkaart hoog is het 1SA.'
  R=[('steunhw','twee','1♥','2♥',10,een),('steunhw','twee','1♠','2♠',10,een),('tel4','laag','1♦','1SA',10,een),('tel4','sa','1SA > 2♣ > 2♠','3♠',9,een),('tel4','sprong','1♣ > 1♥ > 3♥','pas',8,een),('tel4','hun','1♠ > (2♦) > 3♦','3♠',13,een),
     ('steunhw','vier','1♠','4♠',13,mooi),('steunhw','vier','1♥','4♥',13,mooi),('tel4','sprong','1♦ > 1♠ > 3♠','4♠',9,mooi),('tel4','hun','1♥ > (2♣) > 3♣','4♥',14,mooi)]
  PLAN=[(vl,so,na,b,1,g(na,n) if so!='laag' else (lambda h,g=g(na,n):h.D>=4 and g(h)),None,w(na,b) if g is mooi else laag if so=='laag' else None) for vl,so,na,b,n,g in R]
  U=json.load(open('vragen.json'));U.pop('_rd8',None);sl=lambda q:q['na']+q.get('tekst','')+q['bod']+'.'.join(q.get('h') or [])
  had={sl(q) for l in U.values() for q in l if q.get('na') is not None};L=basis4.maaklijst((),PLAN,20270503)+basis4.maaklijst((),[('her2','tel','1♣ > 1♥','2♥',1,lambda h:h.H==4 and hwd(h)==11,None,None),('her2','tel','1♦ > 1♠','2♠',1,lambda h:h.S==4 and hwd(h)==11,None,None),('tel4','hun','1♠ > (2♦) > 3♦','3♠',1,lambda h:T('1♠ > (2♦) > 3♦')(h)==11 and h.p==11,None,None)],20270504);assert not had&{sl(q) for q in L} and len({sl(q) for q in L})==len(L)
  for q in L: print('nieuw:',q['na'],q['h'],q['bod'],q['o'],q['bij'],q['waarom'],q.get('anders'))
  U['_rd8']=L;json.dump(U,open('vragen.json','w'),ensure_ascii=False,separators=(',',':'));print(len(L),'vragen over een doubleton met twee plaatjes')
