# Oefenvragen (lijst _antw in vragen.json) over het vervolg op onze opening: passen of antwoorden, en de grenzen van openaars tweede bod.
# Gevraagd door de gebruiker op 28 december 2026, het tweede deel van Basis. Eigen bestand en eigen startgetal, net als openen.py.
# De regels komen uit bank.py en besloten.py. Hier staan alleen de keren dat je past, 1♠ - 3♥ en openaar na 2SA - 3♥ of na de zwakke 2♣.
# Weggelaten, omdat er geen duidelijke afspraak is: 4-4 in ♥ en ♠ na 1♣/1♦; 0-5 pt. zonder 4 krt. hoog na 1♣ (1♦ staat op "minder dan 12 pt.");
# 0-5 pt. met een 6 krt.; 0-5 pt. met 3 krt. steun in ♥/♠; openaar met 3 krt. steun en een singleton; openaar na een lichte opening (10-11 pt.); openaar met 14-17 pt. en 5-4-2-2;
# openaar met een 6 krt. ♣/♦ en een 4 krt. ernaast die hij kan bieden; 1♠ met 6 krt. ♥ en 10-11 pt. (2♥ en 3♥ passen allebei).
import json,random
import bank
import besloten   # vult de regels in bank.P aan
from bank import P,O
from openen import kan
BOD=['pas']+[f'{n}{s}' for n in range(1,7) for s in('♣','♦','♥','♠','SA')]
def erbij(na,*rs,pre=None): e=P.get(na,(lambda h:True,()));P[na]=(pre or e[0],tuple(e[1])+rs)
M44=lambda h:h.S>=4 and h.H>=4
stil=lambda h:h.p<=5 and max(h.l)<=5 and h.q[1]<5   # te zwak om te antwoorden
kwart=lambda h:sorted((h.S,h.H))[0]<4<=max(h.S,h.H)
WEINIG=lambda x:lambda h:f'{h.p} pt. en geen {x}: te weinig om te antwoorden. Een ander antwoord vraagt minstens 6 pt., dus je past.'
erbij('1♣',('pas',lambda h:stil(h) and h.C<5 and kwart(h),WEINIG('5 krt. ♣')))
erbij('1♦',('pas',lambda h:stil(h) and h.D<4,WEINIG('4 krt. ♦')))
for M in '♥♠': erbij('1'+M,('pas',lambda h,M=M:stil(h) and h.n(M)<3,WEINIG('steun in '+M)))
erbij('1♠',('3♥',lambda h:h.S<3 and h.H==6 and max(h.D,h.C)<5 and 8<=h.p<=9,'6 krt. ♥, geen steun in ♠ en 6-11 pt.: de sprong naar 3♥. Kwetsbaar is dat 8-11 pt.'))
for m in '♣♦':
  for M in '♥♠':
    e=P[f'1{m} > 1{M} > 1SA'];P[f'1{m} > 1{M} > 1SA']=(e[0],tuple((b,lambda h,f=f,g=e[0]:g(h) and f(h),w) for b,f,w in e[1]))   # die regels gaan uit van een 5 krt.
    erbij(f'1{m} > 1{M} > 1SA',('pas',lambda h,M=M:h.n(M)==4 and h.n(O[M])<4 and 6<=h.p<=10 and max(h.D,h.C)<6,f'6-10 pt. en maar 4 krt. {M}: je speelt 1SA. Voor 2{M} heb je er 5 nodig.'),
    pre=lambda h,M=M:4<=h.n(M)<=6 and h.n(O[M])<4 and max(h.D,h.C)<=5)
sa2=lambda h:kan(h,0)=={'2SA'} and h.p>=20
P['2SA > 3♥']=(sa2,(('4♠',lambda h:h.S==4 and h.p==22,'4 krt. ♠ en 22 pt.: met een sprong laat je de mooie steun zien.'),('3♠',lambda h:not(h.S==4 and h.p==22),lambda h:'Gewoon de transfer aannemen. '+(f'Met 4 krt. ♠ spring je pas met 22 pt., en je hebt er {h.p}.' if h.S==4 else 'Springen doe je alleen met 4 krt. ♠ en 22 pt.'))))
for M in '♥♠':
  P['2♣ > 2'+M]=(lambda h:kan(h,0)=={'2♣'},(('pas',lambda h:True,lambda h,M=M:f'Je hebt de zwakke 2♣ met {h.p} pt. Partner kiest 2{M} en heeft minder dan 15 pt.'+(' Ook met 5 krt.' if h.n(M)==5 else ' Ook met een maximum' if h.p==10 else ' Je')+' pas je.'.replace(' pas je' if h.n(M)<5 and h.p<10 else '§',' past') ),))
  erbij('2'+M,('pas',lambda h,M=M:h.n(M)<3 and max(h.l)<6 and h.q[1]<5 and h.p<=14,lambda h,M=M:f'Geen steun in {M}, geen 6 krt. en {h.p} pt. Vanaf 15 pt. vraag je door met 2SA; nu pas je.'),pre=lambda h:h.p<=19)
# openaar aan bod: alleen handen die zeker 1♣ of 1♦ openen, vanaf 12 pt.
def oo(h,m,M): return h.p>=12 and kan(h,0)=={'1'+m} and not(h.n(M)==3 and min(h.l)<=1) and not(h.n(M)==4 and(h.n(O[M])==4 or h.p>=18 and h.bal))
PLAN=[]
def p(vl,so,na,b,n,f=lambda h:True,kw=None): PLAN.append((vl,so,na,b,n,f,kw))
# passen of antwoorden op 1 in een kleur: 24
for o in('1♣','1♦','1♥','1♠'):
  p('antwpas','pas',o,'pas',1,lambda h:h.p<=3);p('antwpas','pas',o,'pas',3,lambda h:4<=h.p<=5)
for o,b in(('1♣','1♥'),('1♣','1♠'),('1♦','1♥'),('1♦','1♠'),('1♥','1♠'),('1♥','1SA'),('1♠','1SA'),('1♠','2♠')): p('antwpas','net',o,b,1,lambda h:h.p==6 and not M44(h))
# Walsh: 16
for b,M in(('1♥','♥'),('1♠','♠')):
  p('walsh2','hoog','1♣',b,3,lambda h,M=M:6<=h.p<=9 and h.D==5 and h.n(M)==4);p('walsh2','hoog','1♣',b,3,lambda h,M=M:10<=h.p<=11 and h.D==5 and h.n(M)==4)
  p('walsh2','ruiten','1♣','1♦',2,lambda h,M=M:12<=h.p<=14 and h.D==5 and h.n(M)==4 and not M44(h))
p('spr3','spr','1♠','3♥',6)
# openaars tweede bod, op de grens: 40
for m in '♣♦':
  for M in '♥♠':
    na=f'1{m} > 1{M}';k=lambda q,m=m,M=M:lambda h:h.p==q and oo(h,m,M)
    for b,q in((f'2{M}',14),(f'3{M}',15),(f'3{M}',17),(f'4{M}',18)): p('her2','steun',na,b,1,k(q))
    for b,q in((f'2{m}',14),(f'3{m}',15)): p('her2','eigen',na,b,1,k(q))
    p('her2','sa',na,'1SA',1,k(13));p('her2','sa',na,'2SA',1,lambda h,m=m,M=M:h.p==18 and oo(h,m,M) and h.n(O[M])<4 and(m=='♦' or h.D<4))
  p('her2','eigen',f'1{m} > 1♥','3'+m,1,lambda h,m=m:h.p==17 and oo(h,m,'♥'))
  p('her2','tweede',f'1{m} > 1♥','1♠',1,lambda h,m=m:h.p==17 and h.n(m)<6 and oo(h,m,'♥'));p('her2','tweede',f'1{m} > 1♥','2♠',1,lambda h,m=m:h.p==18 and h.n(m)<6 and oo(h,m,'♥'))
  p('her2','tweede',f'1{m} > 1♠','2♥',1,lambda h,m=m:h.p==16 and h.n(m)<6 and oo(h,m,'♠'))
# passen op openaars 1SA: 16
for m in '♣♦':
  for M in '♥♠':
    na=f'1{m} > 1{M} > 1SA';p('na1sa2','pas',na,'pas',2,lambda h:9<=h.p<=10 and min(h.l)>=2);p('na1sa2','pas',na,'pas',1,lambda h:6<=h.p<=8 and min(h.l)>=2);p('na1sa2','kleur',na,'2'+M,1,lambda h,M=M:h.n(M)==5 and h.q[1]<5)
# openaar na 2SA - 3♥: 8
p('tr2sa','aan','2SA > 3♥','3♠',3,lambda h:h.S==4);p('tr2sa','aan','2SA > 3♥','3♠',2,lambda h:h.p==22);p('tr2sa','spr','2SA > 3♥','4♠',3)
# passen op 2-niveau: 20
for M in '♥♠':
  p('zwakpas','klaver','2♣ > 2'+M,'pas',2,lambda h,M=M:h.n(M)==5 and h.p>=9);p('zwakpas','klaver','2♣ > 2'+M,'pas',2,lambda h,M=M:h.n(M)==4)
  for a,b in((3,7),(8,11),(12,14)): p('zwakpas','hoog','2'+M,'pas',2,lambda h,a=a,b=b:a<=h.p<=b)
OW={'antwpas':('Passen of antwoorden op partners 1 in een kleur',30),'walsh2':('Na 1♣: ♥ en ♠ gaan voor langere ♦ (Walsh)',16),'her2':('Openaars tweede bod: de grenzen',40),'na1sa2':('Partner biedt 1SA: passen of 2♥/2♠',16),'tr2sa':('Openaar na 2SA - 3♥',8),'zwakpas':('Passen op 2♥ of 2♠',20)}
BIJ={1:'Partner opent.',2:'Jij bent de openaar.',3:'Partner is de openaar.'}
GRENS=3000000
def maaklijst():
  random.seed(20270102);uit=[];seen=set();j=0;klaar=[[] for _ in PLAN];open_=list(range(len(PLAN)));t=0
  while open_:   # elke gedeelde hand langs alle rijen die nog niet vol zijn, dat is veel sneller dan per rij delen
    h=bank.deal();t+=1;assert t<GRENS,[(PLAN[i][:4],len(klaar[i])) for i in open_]
    for i in open_:
      vl,so,na,b,n,f,kwv=PLAN[i]
      if f(h) and bank.een(na,h)==b: klaar[i].append(h);open_=[x for x in open_ if len(klaar[x])<PLAN[x][4]];break
  for (vl,so,na,b,n,f,kwv),hs in zip(PLAN,klaar):
    for h in hs:
      j+=1;seen.add(tuple(h.h));z=bank.anders(na,h,b);w=next(r[2] for r in P[na][1] if r[0]==b and r[1](h));w=w(h) if callable(w) else w
      if vl=='her2': w=f'Je hebt {h.p} pt. '+w
      i=BOD.index(b);r=sorted({x[0] for x in P[na][1]}|{'pas'},key=lambda x:(abs(BOD.index(x)-i),BOD.index(x)));extra=[BOD[x] for x in sorted(range(len(BOD)),key=lambda x:abs(x-i)) if x>(BOD.index(na.split(' > ')[-1]))]
      o=list(dict.fromkeys(x for x in [b]+([z['bod']] if z else [])+(['pas'] if vl!='her2' or b=='1SA' else [])+r+extra))[:6 if len(r)>4 else 5]
      kw='' if vl!='spr3' else f' Je bent {"" if j%2 else "niet "}kwetsbaar.'
      uit.append({'na':na,'h':h.h,'bod':b,'waarom':w,'bij':BIJ[na.count('>')+1]+kw,**({'anders':z} if z else {}),'o':sorted(o,key=BOD.index),'vl':'antwpas' if vl=='spr3' else vl,'so':so})
      assert b in o and len(o)>=4
  for vl,(t,n) in OW.items(): assert sum(q['vl']==vl for q in uit)==n,(vl,sum(q['vl']==vl for q in uit))
  return uit
if __name__=='__main__':
  U=json.load(open('vragen.json'));U.pop('_antw',None);sl=lambda q:q['na']+q.get('tekst','')+q['bod']+'.'.join(q.get('h') or [])
  had={sl(q) for l in U.values() for q in l};L=maaklijst();assert not had&{sl(q) for q in L}
  U['_antw']=L;json.dump(U,open('vragen.json','w'),ensure_ascii=False,separators=(',',':'));print(len(L),'vragen over het vervolg op onze opening')
