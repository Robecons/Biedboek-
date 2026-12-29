# Oefenvragen (lijst _bs5 in vragen.json) over de besluiten van 29 december 2026: het vijfde deel van Basis.
# Eigen startgetal; het delen en de afleiders komen uit basis4.py. Draait na ronde3.py, en zet zelf alle besluiten aan. De regels staan in ronde3.py.
# Weggelaten, omdat er geen duidelijke afspraak is: openaar die partners 1♥/1♠ steunt (was toen nog niet besloten), 9-10 pt. met 4 krt. mee in openaars tweede kleur,
# en 0-5 pt. met 4 krt. steun die na herwaardering 6 of meer is. 2SA - 4SA en 2SA - 5SA zijn geen Basis en staan hier ook niet.
import json
import bank,besloten
besloten.derde()   # eerst de regels uit besloten.py, dan pas de besluiten van 28 en 29 december
import basis4,ronde3
from bank import P,O,hwd
from ronde3 import tel
ronde3.toepassen(False);bank.NAKIJK=True   # een 7 krt. is geen Multi
for kw in(0,1): P[f'#{kw}']=(lambda h:True,tuple((b,lambda h,b=b,kw=kw:besloten.openen(h,kw)==b,None) for b in basis4.BOD[:20] if b!='dbl'))
PLAN=[]
def p(vl,so,na,b,n,f=None,kw=None,w=None): PLAN.append((vl,so,na,b,n,f or(lambda h:True),kw,w))
r20=basis4.r20
# openen: 8
p('open1','hoog','','1♠',2,lambda h:h.S==h.H==5 and 11<=h.p<=16,None,lambda h:r20(h)+'5-5 in ♥ en ♠: je opent 1♠.')
p('open1','hoog','','1♠',2,lambda h:h.S==h.H==5 and h.p==10,None,lambda h:r20(h)+'5-5 in ♥ en ♠: je opent 1♠.')
for M in '♥♠': p('open1','hoog','','1'+M,2,lambda h,M=M:h.n(M)==6 and max(h.D,h.C)==5 and 9<=h.p<=11,None,lambda h,M=M:r20(h)+f'Met een 5 krt. {"♦" if h.D==5 else "♣"} ernaast open je 1{M} en geen 2♦.')
# passen met een 6 krt. hoog: 4
for m in '♣♦':
  for M in '♥♠': p('antwpas','pas','1'+m,'pas',1,lambda h,M=M:h.n(M)==6 and h.p>=2)
# de eerste steun, met korte kleuren mee: 12
for M in '♥♠':
  T=lambda h,M=M:tel(h,M,5)
  p('steunhw','twee','1'+M,'2'+M,2,lambda h,T=T:4<=h.p<=5 and T(h)>=6);p('steunhw','twee','1'+M,'2'+M,1,lambda h,T=T:8<=h.p<=9 and T(h)==10)
  p('steunhw','vier','1'+M,'4'+M,3,lambda h,T=T:9<=h.p<=12)
# antwoorder na 1 in een kleur - 1SA: 23. Met 10 pt. en een 5 krt. ♥ is het na 1♠ geen 1SA maar 2♥; bank.py slaat 5-5 daar over
geen=lambda h:h.p<10 or h.H<5
for M in '♥♠':
  for s in '♣♦♥':
    if s!=M: n=f'1{M} > 1SA > 2{s}';p('na1sa4','kleur',n,'pas',1);p('na1sa4','kleur',n,'2'+M,1);p('na1sa4','kleur',n,'2SA',1,geen)
for o in '♣♦♥♠': n=f'1{o} > 1SA > 2SA';p('na1sa4','sa',n,'pas',1);p('na1sa4','sa',n,'3SA',1,lambda h:h.p<=8)
# openaar na 1♣/1♦ - 1SA en - 2SA: 19
for m in '♣♦':
  n=f'1{m} > 1SA'
  p('na1lsa','een',n,'pas',1);p('na1lsa','een',n,'2SA',1);p('na1lsa','zes',n,'2'+m,1,lambda h:h.p>=12);p('na1lsa','zes',n,'3'+m,1)
  for s in '♦♥♠':
    if s!=m: p('na1lsa','rev',n,'2'+s,1)
  p('na1lsa','twee',f'1{m} > 2SA','pas',1);p('na1lsa','twee',f'1{m} > 2SA','3SA',2)
# 1♣/1♦ - 1♥/1♠ - 2♣/2♦: antwoorder 16, openaar na 2SA 8
for m in '♣♦':
  for M in '♥♠':
    n=f'1{m} > 1{M} > 2{m}'
    p('na2laag','pas',n,'pas',1,lambda h,M=M:h.n(M)==5 and h.p>=8);p('na2laag','pas',n,'pas',1,lambda h,M=M:h.n(M)==4 and h.p>=8);p('na2laag','sa',n,'2SA',1);p('na2laag','sa',n,'3SA',1)
    p('na2laag','openaar',n+' > 2SA','pas',1);p('na2laag','openaar',n+' > 2SA','3SA',1)
# 1♣/1♦ - 1♥ - 1♠: steun 8, en na 1SA 10
for m in '♣♦':
  n=f'1{m} > 1♥ > 1♠'
  p('na1sa2','steun',n,'2♠',2);p('na1sa2','steun',n,'3♠',1);p('na1sa2','steun',n,'4♠',1)
  p('na1lsa','na1s',n+' > 1SA','pas',2,lambda h:h.p>=13);p('na1lsa','na1s',n+' > 1SA','2SA',1)
  p('na1sa2','uitn',n+' > 1SA > 2SA','pas',1);p('na1sa2','uitn',n+' > 1SA > 2SA','3SA',1)
# na de sprong 1♣/1♦ - 2♥/2♠: 20
for m in '♣♦':
  for M in '♥♠':
    n=f'1{m} > 2{M}'
    p('na2hoog','openaar',n,'pas',1);p('na2hoog','openaar',n,'3'+M,1);p('na2hoog','openaar',n,'4'+M,1)
    p('na2hoog','partner',f'{n} > 3{M}','pas',1);p('na2hoog','partner',f'{n} > 3{M}','4'+M,1)
# na hun volgbod op 2-niveau: je eigen vijfkaart, 18
for M in '♥♠':
  for v in('♣','♦') if M=='♥' else('♣','♦','♥'):
    n=f'1{M} > (2{v})';p('navolg3','dbl',n,'dbl',2,lambda h,M=M,v=v:12<=h.p<=15 and h.n(M)<3 and max(h.n(s) for s in '♣♦♥♠' if s not in(M,v))>=5)
for n,b in(('1♥ > (2♣)','2♠'),('1♥ > (2♣)','2♦'),('1♥ > (2♦)','2♠'),('1♥ > (2♦)','3♣'),('1♠ > (2♣)','2♥'),('1♠ > (2♦)','2♥'),('1♠ > (2♥)','3♣'),('1♠ > (2♥)','3♦')): p('navolg3','kleur',n,b,1)
if __name__=='__main__':
  U=json.load(open('vragen.json'));U.pop('_bs5',None);sl=lambda q:q['na']+q.get('tekst','')+q['bod']+'.'.join(q.get('h') or [])
  had={sl(q) for l in U.values() for q in l};L=basis4.maaklijst((),PLAN,20270105);assert not had&{sl(q) for q in L} and len({sl(q) for q in L})==len(L)
  U['_bs5']=L;json.dump(U,open('vragen.json','w'),ensure_ascii=False,separators=(',',':'));print(len(L),'vragen over de besluiten van 29 december 2026')
