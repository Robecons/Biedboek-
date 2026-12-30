# Het besluit van 31 december 2026 (zesde ronde), na meldingen over ♠ 1074 ♥ VB1074 ♦ H ♣ HV86: een kale H, V of B telt bij de regel van 20 één punt minder.
# De telling staat in bank.py (kaal, r20n en Hd.r20) en openen.py (tel, kan); toepassen() zet hem aan. Alleen vragen die niet meer kloppen worden verbeterd. Daarna komen er acht vragen bij (lijst _rd6).
# Bij steun (herwaarderen) telt van een kale H, V of B en de singleton alleen de hoogste: een kale H of V krijgt er niets bij, een kale B 1 pt. Dat staat in hwd en hwdt in bank.py.
# Elke 12-punter open je nog steeds, ook met een kale heer. Punten voor andere afspraken (2♥/2♠, Multi, 1SA) veranderen niet.
# Niet afgesproken, dus geen vraag: handen die hierdoor nergens meer bij passen, zoals 5-5 in ♥ en ♠ met 10 pt. en een kale honneur.
import json,random
import bank,ronde1,ronde5
from bank import P,Hd
def opent(h): return h.p>=12 or not bank.kaal(h) or h.r20 or h.p+h.q[0]+h.q[1]<20   # alleen handen die door dit besluit afvallen
def toepassen():
  """zet alle besluiten aan; na derde() uit besloten.py"""
  if bank.RONDE6: return
  if not bank.RONDE5: ronde5.toepassen()
  bank.RONDE6=True
  e=P['2♦ > 2♠'];P['2♦ > 2♠']=(e[0],tuple((b,g,(lambda h:'♥ is je kleur. '+bank.hwdt(h,'Met ♥ bied je hier altijd 4♥.',1)) if b=='4♥' else w) for b,g,w in e[1]))+tuple(e[2:])
  for na,e in list(P.items()):   # openaar kan deze hand niet meer hebben
    if e and na[:2] in('1♣','1♦','1♥','1♠') and ronde1.aanzet(na)%2==0: P[na]=(lambda h,f=e[0]:opent(h) and f(h),)+tuple(e[1:])
if __name__=='__main__':
  ronde1.herstel(20270301,'zesde ronde',toepassen,lambda na,h:not(na[:2] in('1♣','1♦','1♥','1♠') and ronde1.aanzet(na)%2==0) or opent(h),True,ronde5.toepassen)
  import besloten,openen,basis4
  U=json.load(open('vragen.json'));random.seed(20270302);n=0
  for k,l in U.items():   # de openingen zelf
    for q in l:
      if q['na'] or q.get('kop') or 'h' not in q or 'wetsbaar' not in q.get('bij',''): continue
      kw=int(q['bij'].startswith('Je bent kwetsbaar'));h=Hd(q['h'])
      if opent(h) and not(q.get('anders') and not opent(ronde1.ander(q))): continue
      b=besloten.openen(h,kw)
      if b is None:   # voor deze hand is niets afgesproken: een andere hand met dezelfde punten en verdeling
        oud=h.h
        while 1:
          h=bank.deal()
          if h.l==Hd(oud).l and h.p==Hd(oud).p and opent(h) and besloten.openen(h,kw)==q['bod']: break
        assert ' pt. plus ' in q['waarom'];print('andere hand:',k,oud,q['bod'],'wordt',h.h);b=q['bod'];q['h']=h.h
      elif b!=q['bod']:
        print('opening verbeterd:',k,q['h'],q['bod'],'wordt',b);q.update(bod=b,waarom=openen.waarom(b,kw,h))
        if q.get('vl')=='regel20': q['so']='niet'
      n+=1;q.pop('anders',None)
      if z:=bank.anders(f'#{kw}',h,b): q['anders']=z
      q['o']=sorted(dict.fromkeys([*q['o'],b,*([z['bod']] if z else [])]),key=openen.BOD.index)
      while len(q['o'])>6: q['o'].remove(next(x for x in q['o'][::-1] if x not in(b,z and z['bod'])))
  print(n,'openingen verbeterd')
  # nieuwe vragen: de regel van 20 met een kale honneur
  tw=lambda h:h.p<12 and bank.kaal(h)==1 and h.p+h.q[0]+h.q[1]==20 and not h.r20
  w=lambda b:lambda h:openen.waarom(b,0,h)
  PLAN=[('regel20','niet','','2'+M,2,lambda h,M=M:tw(h) and h.n(M)==5,None,w('2'+M)) for M in '♥♠']+[('regel20','niet','','pas',2,lambda h:tw(h) and max(h.S,h.H)<5,None,w('pas'))]
  PLAN+=[('regel20','open','','1'+M,1,lambda h:h.p==11 and bank.kaal(h)==1 and h.r20,None,w('1'+M)) for M in '♥♠']
  U.pop('_rd6',None);sl=lambda q:q['na']+q.get('tekst','')+q['bod']+'.'.join(q.get('h') or [])
  had={sl(q) for l in U.values() for q in l if q.get('na') is not None};L=basis4.maaklijst((),PLAN,20270303);assert not had&{sl(q) for q in L} and len({sl(q) for q in L})==len(L)
  for q in L: print('nieuw:',q['h'],q['bod'],q['o'],q['bij'],q['waarom'],q.get('anders'))
  U['_rd6']=L;json.dump(U,open('vragen.json','w'),ensure_ascii=False,separators=(',',':'));print(len(L),'vragen over een kale honneur')
