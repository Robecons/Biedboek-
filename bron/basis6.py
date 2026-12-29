# Oefenvragen (lijst _bs6 in vragen.json) bij het besluit van 29 december 2026 dat openaar meteen opnieuw telt als hij partners 1♥/1♠ met 4 krt. steunt: het zesde deel van Basis.
# Eigen startgetal; het delen en de afleiders komen uit basis4.py. Draait na de tweede stap van ronde3.py. Alleen steun met 4 krt.; met 3 krt. en een korte kleur blijven het gewone punten.
import json
import bank,besloten
besloten.derde()   # eerst de regels uit besloten.py, dan pas de besluiten van 28 en 29 december
import basis4,ronde3
from bank import hwd
ronde3.toepassen();bank.NAKIJK=True   # een 7 krt. is geen Multi
PLAN=[]
def p(na,b,n,f): PLAN.append(('her2','tel',na,b,n,f,None,None))
for o,M in(('♣','♥'),('♣','♠'),('♦','♥'),('♦','♠'),('♥','♠')):
  na=f'1{o} > 1{M}';s4=lambda h,M=M:h.n(M)==4
  p(na,'2'+M,1,lambda h,s4=s4:s4(h) and h.p>=12 and hwd(h)==14)            # bovengrens van 2
  p(na,'3'+M,1,lambda h,s4=s4:s4(h) and h.p==13)                            # gewoon 13, met korte kleuren 15 of meer
  p(na,'3'+M,1,lambda h,s4=s4:s4(h) and h.p==14)
  p(na,'3'+M,1,lambda h,s4=s4:s4(h) and h.p>=15)                            # blijft 15-17
  p(na,'4'+M,1,lambda h,s4=s4:s4(h) and h.p==15)                            # gewoon 15-17, met korte kleuren 18 of meer
  p(na,'4'+M,1,lambda h,s4=s4:s4(h) and 16<=h.p<=17)
if __name__=='__main__':
  U=json.load(open('vragen.json'));U.pop('_bs6',None);sl=lambda q:q['na']+q.get('tekst','')+q['bod']+'.'.join(q.get('h') or [])
  had={sl(q) for l in U.values() for q in l};L=basis4.maaklijst((),PLAN,20270106);assert not had&{sl(q) for q in L} and len({sl(q) for q in L})==len(L)
  U['_bs6']=L;json.dump(U,open('vragen.json','w'),ensure_ascii=False,separators=(',',':'));print(len(L),'vragen over openaars steun, met korte kleuren erbij geteld')
