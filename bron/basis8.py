# Oefenvragen (lijst _bs8 in vragen.json) over de lijst met 26 afspraken die op 29 december 2026 in één keer is goedgekeurd: het achtste deel van Basis.
# Eigen startgetal; het delen en de afleiders komen uit basis4.py, de regels uit ronde4.py. Draait na ronde4.py.
import json
import bank,besloten
besloten.derde()   # eerst de regels uit besloten.py, dan pas de besluiten van 28 en 29 december
import basis4,ronde4
from bank import P,hwd
ronde4.toepassen();bank.NAKIJK=True   # een 7 krt. is geen Multi
for na in [n for n in P if n[0]=='(' and n.endswith('> 1SA')]: P['z'+na]=P[na]
_a=basis4.antwoord;basis4.antwoord=lambda na,h,b,kw,vl:bank.een(na,h) if na[:1]=='(' and '>' in na else _a(na,h,b,kw,vl)
PLAN=[];ALT=lambda h:True
def p(vl,so,na,b,n=1,f=ALT,w=None): PLAN.append((vl,so,na,b,n,f,None,w))
T=lambda na:bank.HERW[na]
op=lambda na,*q:(lambda h:T(na)(h) in q)             # precies zoveel punten na herwaardering
meer=lambda na,*q:(lambda h:T(na)(h) in q and T(na)(h)!=h.p)   # en dat zijn er meer dan je gewone punten
# 1 en 11: steun voor 1♥/1♠
for M in '♥♠':
  n='1'+M
  p('steunhw','drie',n,'3'+M,2,lambda h,n=n:T(n)(h) in(4,5));p('steunhw','drie',n,'2'+M,2,lambda h,n=n,M=M:h.n(M)>=4 and h.p<=5 and T(n)(h)>=6)
  for m in '♣♦': p('steunhw','groot',n,'2'+m,1,lambda h,n=n,M=M:h.n(M)>=3 and T(n)(h)>=20)
# 3: openaar met een 6 krt. na 1♥, 1♠ en 1SA
for m in '♣♦':
  n=f'1{m} > 1♥ > 1♠ > 1SA'
  p('na1lsa','lang',n,'2'+m,2);p('na1lsa','lang',n,'3'+m,2)
# 4: steun voor openaars tweede kleur
for o,s in('♥♣','♥♦','♠♣','♠♦','♠♥'): p('na1sa4','mee',f'1{o} > 1SA > 2{s}','3'+s,1)
# 5: steun in een lage kleur, geteld
for m in '♣♦':
  n='1'+m
  p('tel4','laag',n,'2'+m,1,lambda h,n=n:h.p<=10 and T(n)(h) in(11,12));p('tel4','laag',n,'2'+m,1,lambda h,n=n:T(n)(h)==12)
  p('tel4','laag',n,'3'+m,2,lambda h,n=n:T(n)(h) in(3,4,5) and T(n)(h)!=h.p);p('tel4','laag',n,'1SA',1,lambda h,n=n,m=m:h.n(m)>=5-(m=='♦') and T(n)(h)==10)
# 6: na Stayman en na een transfer met een 6 krt.
for M,t in('♥♦','♠♥'):
  n='1SA > 2♣ > 2'+M;p('tel4','sa',n,'4'+M,1);p('tel4','sa',n,'3'+M,1,meer(n,9))
  n=f'1SA > 2{t} > 2{M}';p('tel4','sa',n,'4'+M,1,lambda h,n=n:h.p<=9 and T(n)(h)>=10);p('tel4','sa',n,'3'+M,1,lambda h,n=n:h.p<=7 and T(n)(h)>=8)
n='1SA > 2♣ > 2♥ > 2♠';p('tel4','sa',n,'4♠',1,op(n,17,18));p('tel4','sa',n,'pas',1,op(n,15))
# 8: partner na de sprong van openaar
for a,M in(('1♣','♥'),('1♣','♠'),('1♦','♥'),('1♦','♠'),('1♥','♠')):
  n=f'{a} > 1{M} > 3{M}';p('tel4','sprong',n,'pas',1,op(n,8));p('tel4','sprong',n,'4'+M,1,op(n,9))
# 10: openaar na hun kleur als uitnodiging
for n in('1♥ > (1♠) > 2♠','1♥ > (2♣) > 3♣','1♥ > (2♦) > 3♦','1♠ > (2♣) > 3♣','1♠ > (2♦) > 3♦','1♠ > (2♥) > 3♥'):
  l=lambda h,M=n[1]:max(h.C,h.D)<=h.n(M)   # een langere ♣ of ♦ naast een 5 krt. hoog: daarover is niets afgesproken
  p('tel4','hun',n,'3'+n[1],1,lambda h,n=n,l=l:l(h) and op(n,13)(h));p('tel4','hun',n,'4'+n[1],1,lambda h,n=n,l=l:l(h) and meer(n,14)(h))
# 13: 6-4 in ♥ en ♠
for M,o in('♥♠','♠♥'):
  v=lambda h,M=M,o=o:h.n(M)==6 and h.n(o)==4
  p('open1','zesvier','','2♦',1,v,lambda h,M=M,o=o:f'6 krt. {M} en 4 krt. {o} met 9 pt.: 2♦ Multi. Met 10-11 pt. zou je 1{M} openen.')
  p('open1','zesvier','','1'+M,2,lambda h,v=v:v(h) and h.p in(10,11),lambda h,M=M,o=o:f'6 krt. {M} en 4 krt. {o} met {h.p} pt.: de regel van 20 klopt, dus 1{M}. Met 9 pt. zou je 2♦ openen.')
# 14: 5-5 met ♥ na 1♣/1♦
p('walsh2','vijfvijf','1♣','1♥',2,lambda h:h.H==h.D==5 and h.p>=12);p('walsh2','vijfvijf','1♦','1♥',2,lambda h:h.H==h.C==5 and h.p>=12)
# 15: supportdoublet met een 6 krt. ♣
p('navolg2','zes','1♣ > 1♥ > (1♠)','dbl',2,lambda h:h.C==6 and h.p<=14,lambda h:f'Precies 3 krt. ♥: supportdoublet. Dat gaat met {h.p} pt. voor je 6 krt. ♣.')
# 16, 17 en 20: openaar na 1♣ - 1♦ en 1♦ - 2♣
n='1♣ > 1♦'
p('her2','ruit',n,'2♣',1,lambda h:h.C==6 and h.p==14);p('her2','ruit',n,'3♣',1,lambda h:h.p==15)
for M in '♥♠': p('her2','ruit',n,'1'+M,1,lambda h,M=M:h.C==6 and h.n(M)==4,lambda h,M=M:f'4 krt. {M} en {h.p} pt.: 1{M}. Dat gaat vanaf 16 pt. voor je 6 krt. ♣.')
p('her2','ruit',n,'2SA',2);p('her2','ruit','1♦ > 2♣','3♣',2)
# 18: 3 krt. ♥ met een singleton na 1♦ - 1♥
p('her2','drie','1♦ > 1♥','2♥',2,lambda h:h.H==3 and h.D==5,lambda h:f'3 krt. ♥ met een singleton of renonce en {h.p} pt.: 2♥. Alleen met een 6 krt. ♦ bied je 2♦.')
p('her2','drie','1♦ > 1♥','2♦',2,lambda h:h.H==3 and min(h.l)<=1 and 12<=h.p<=14,lambda h:f'6 krt. ♦ en {h.p} pt.: 2♦. Dat gaat hier voor steun met 3 krt. ♥.')
# 19: 15-19 pt. met 3 krt. ♠ na 1♥ - 1♠
n='1♥ > 1♠'
for b in('2♣','2♦'): p('her2','later',n,b,1,lambda h:h.S==3)
for b in('3♣','3♦'): p('her2','later',n,b,1,lambda h:h.S==3)
p('her2','later',n,'3♥',2,lambda h:h.S==3)
# 21 en 22: sleminteresse na 2SA
n='2SA > 3♠ > 4♣'
p('grens','slem',n,'4♥',1,lambda h:h.p==10);p('grens','slem',n,'4SA',2,lambda h:h.p<=13)
for a,b,c in(('♣','♥','pas'),('♦','♥','6SA'),('♦','♠','pas'),('♦','♠','6SA')): p('grens','slem',f'1{a} > 1{b} > 2SA > 5SA',c)   # vlak met 19 pt. en geen 4 krt. ♦ open je 2SA, dus na 1♣ is het altijd 18
# 24: 15 pt. na hun volgbod op onze 1SA
for X in '♣♦♥♠': p('grens2','sa',f'1SA > (2{X})','3SA' if X in '♣♥' else '2SA',1,lambda h:h.p==15)
n='1SA > 2♥ > 2♠';p('tel4','sa',n,'3SA',1,lambda h:h.p==15)
# 25: partner na Raptor
for X in '♣♦♥♠': p('naop','raptor',f'(1{X}) > 1SA','2SA' if X in '♣♠' else '3SA',1)
p('naop','raptor','(1♥) > 1SA','2SA',1);p('naop','raptor','(1♣) > 1SA','3SA',1)
if __name__=='__main__':
  U=json.load(open('vragen.json'));U.pop('_bs8',None);sl=lambda q:q['na']+q.get('tekst','')+q['bod']+'.'.join(q.get('h') or [])
  had={sl(q) for l in U.values() for q in l};L=basis4.maaklijst((),PLAN,20270125);assert not had&{sl(q) for q in L} and len({sl(q) for q in L})==len(L)
  for q in L:
    if q['so']=='raptor': q['bij']='Jij bent de partner.';q['o']=[x for x in q['o'] if x!='dbl']
  U['_bs8']=L;json.dump(U,open('vragen.json','w'),ensure_ascii=False,separators=(',',':'));print(len(L),'vragen over de lijst van 29 december 2026')
