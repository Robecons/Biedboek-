# De besluiten van 29 december 2026 (vijfde ronde): partner na (1 in een kleur) - dbl - (2 in die kleur), met 8-11 pt. Werkt net als ronde1.py t/m ronde4.py:
# toepassen() zet de nieuwe regels aan en alleen vragen die niet meer kloppen worden verbeterd. Daarna komen er acht vragen bij (lijst _rd5).
# Handen met 8-11 pt. die bij geen van deze biedingen passen, zijn niet afgesproken: die komen niet in de vragen. Hetzelfde geldt voor een 5 krt. ernaast.
import json,random
import bank,ronde1,ronde4
from ronde2 import nieuw
KEUS={f'(1{s}) > dbl > (2{s})':o for s,o in (('♣',['pas','dbl','2♥','2♠']),('♦',['pas','dbl','2♥','2♠']),('♥',['pas','dbl','2♠']),('♠',['pas','dbl','3♥']))}
def toepassen():
  """zet alle besluiten aan; na derde() uit besloten.py"""
  if bank.RONDE5: return
  if not bank.RONDE4: ronde4.toepassen()
  bank.RONDE5=True
  k=lambda h:8<=h.p<=11 and max(h.l)==4   # geen 5 krt.
  for s in '♣♦':
    na=f'(1{s}) > dbl > (2{s})'
    nieuw(na,'dbl',(lambda h:k(h) and h.H==h.S==4,'8-11 pt. met 4 krt. ♥ en 4 krt. ♠: doublet. Partner kiest de kleur.'))
    for M,o in(('♥','♠'),('♠','♥')): nieuw(na,'2'+M,(lambda h,M=M,o=o:k(h) and h.n(M)==4 and h.n(o)<4,f'8-11 pt. met een 4 krt. {M} en geen 4 krt. {o}: 2{M}. Doublet is hier alleen voor 4 krt. ♥ en 4 krt. ♠.'))
  for s,o,b in(('♥','♠','2♠'),('♠','♥','3♥')):
    na=f'(1{s}) > dbl > (2{s})'
    nieuw(na,'dbl',(lambda h,o=o:k(h) and h.C==h.D==4 and h.n(o)<4,f'8-11 pt. met 4 krt. ♣ en 4 krt. ♦, zonder 4 krt. {o}: doublet. Partner kiest de kleur.'))
    nieuw(na,b,(lambda h,o=o:k(h) and h.n(o)==4,f'8-11 pt. met een 4 krt. {o}: {b}. Doublet is hier alleen voor 4 krt. ♣ en 4 krt. ♦, zonder 4 krt. {o}.'))
if __name__=='__main__':
  ronde1.herstel(20270201,'vijfde ronde',toepassen,lambda na,h:True,True,ronde4.toepassen)
  U=json.load(open('vragen.json'));random.seed(20270202)
  zien={na:{tuple(q['h']) for l in U.values() for q in l if q['na']==na} for na in KEUS}
  U['_rd5']=[bank.maak(f'(1{s}) > dbl > (2{s})',b,zien[f'(1{s}) > dbl > (2{s})']) for s,b in (('♣','dbl'),('♣','2♠'),('♣','2♠'),('♦','dbl'),('♦','dbl'),('♦','2♠'),('♥','dbl'),('♠','3♥'))]   # wat na het verbeteren te weinig voorkomt
  for l in U.values():
    for q in l:
      if q['na'] in KEUS: q['o']=KEUS[q['na']][:];assert q['bod'] in q['o'] and q.get('anders',q)['bod'] in q['o'],q   # steeds dezelfde keuzes
  json.dump(U,open('vragen.json','w'),ensure_ascii=False,separators=(',',':'))
