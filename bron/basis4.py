# Oefenvragen (lijst _bs4 in vragen.json) over de besluiten van 28 december 2026: het vierde deel van Basis.
# Eigen bestand en eigen startgetal, net als openen.py, antw.py en zijop.py. Draait na ronde2.py, en zet zelf alle besluiten aan.
# De vragen horen bij de onderwerpen van die drie bestanden (vl) en krijgen soms een eigen soort (so).
import json,random
import bank,besloten,openen,antw,zijop,ronde2
from bank import P,O
ronde2.toepassen()
BOD=['pas','dbl']+[f'{n}{s}' for n in range(1,8) for s in('♣','♦','♥','♠','SA')]
vlak=lambda h:min(h.l)>=2 and h.q[2]>=3 and h.q[0]<=5
zes=lambda h:h.q==[6,3,2,2]
no4=lambda h:max(h.S,h.H)<4
antw.erbij('1♣',('pas',lambda h:antw.stil(h) and h.C<5 and no4(h),lambda h:f'{h.p} pt. is te weinig om te antwoorden: passen. Voor 1♦ heb je minstens 6 pt. nodig.'))
for m in '♣♦':
  P[f'1{m} > 1♥ > 1♠']=(lambda h,m=m:bank.een('1'+m,h)=='1♥' and h.H==4 and h.S<4 and h.p<=10 and max(h.D,h.C)<6,(('1SA',lambda h:True,lambda h:f'{h.p} pt., 4 krt. ♥ en geen 4 krt. ♠: 1SA. Dat is 6-10 pt. Op 1♠ pas je niet.'),))
P['#3']=(lambda h:max(h.S,h.H)==7,tuple((b,lambda h,b=b:besloten.openen(h,1)==b,None) for b in('pas','3♥','3♠')))   # kwetsbaar op 3-niveau: kan() slaat 9 pt. over
PLAN=[]
def p(vl,so,na,b,n,f=None,kw=None,w=None): PLAN.append((vl,so,na,b,n,f or(lambda h:True),kw,w))
# openen: 38
for m in '♣♦':
  for q in(14,15,16,17): p('open1sa','sa','',f'1SA',1,lambda h,q=q,m=m:h.p==q and zes(h) and h.n(m)==6,None,lambda h,m=m:f'6-3-2-2 met een 6 krt. {m} en {h.p} pt.: 1SA. Dat gaat met 14-17 pt. altijd voor 1{m}.')
  p('open2sa','sa','','2SA',2,lambda h,m=m:h.p>=20 and zes(h) and h.n(m)==6,None,lambda h,m=m:f'{h.p} pt. en 6-3-2-2 met een 6 krt. {m}: 2SA. Dezelfde verdelingen als bij 1SA mogen.')
for M in '♥♠': p('open2sa','sa','','2SA',2,lambda h,M=M:h.p>=20 and h.n(M)==5,None,lambda h,M=M:f'Evenwichtig met {h.p} pt.: 2SA. Dat mag ook met een 5 krt. {M}, als je geen 4 krt. in de andere hoge kleur hebt.')
r20=lambda h:'' if h.p>=12 else f'De regel van 20 klopt: {openen.tel(h)}. '
p('open1','laag','','1♦',4,lambda h:h.D==h.C==5 and h.p<=16,None,lambda h:r20(h)+'5-5 in ♣ en ♦: je opent 1♦. Daarna kun je 2♣ bieden.')
p('open1','laag','','1♦',4,lambda h:h.D==h.C==4 and 12<=h.p<=13 and vlak(h),None,lambda h:f'4-4 in ♣ en ♦ met {h.p} pt.: altijd 1♦.')
p('open1','laag','','1♦',2,lambda h:h.D==h.C==4 and 14<=h.p<=17 and min(h.l)==1 and no4(h)==False,None,lambda h:'Met een singleton mag je geen 1SA openen. 4-4 in ♣ en ♦: altijd 1♦.')
def slag(h):
  M='♠' if h.S>h.H else '♥';return f'7 krt. {M} en {h.p} pt.'
for M in '♥♠':
  p('open3','open','','3'+M,3,lambda h,M=M:h.n(M)==7,1,lambda h,M=M:f'{slag(h)} Kwetsbaar heb je zelf 7 slagen nodig, en die heb je: 3{M}.')
  p('open3','niet','','pas',4,lambda h,M=M:h.n(M)==7 and h.p>=6,1,lambda h,M=M:f'{slag(h)}, maar je bent kwetsbaar. Je hebt dan zelf 7 slagen nodig (regel van 2), en die haal je niet: passen.')
# antwoorden op 1 in een kleur: 44
for m in '♣♦':
  for a,b in((6,7),(8,9),(10,11),(12,15)): p('antwpas','vier','1'+m,'1♥',1,lambda h,a=a,b=b:a<=h.p<=b and h.S==h.H==4,None,lambda h:f'4-4 in ♥ en ♠ met {h.p} pt.: je biedt altijd eerst 1♥.')
p('antwpas','pas','1♣','pas',4,lambda h:h.p>=3 and no4(h))
for q in(6,7,9,10): p('antwpas','licht','1♣','1♦',1,lambda h,q=q:h.p==q and no4(h),None,lambda h:f'{h.p} pt. en geen 4 krt. hoog: 1♦. Dat kan vanaf 6 pt.')
p('antwpas','sa','1♣','2SA',6,None,None,lambda h:f'Evenwichtig met {h.p} pt. en geen 4 krt. hoog: 2SA. Dat gaat voor 1♦.')
p('antwpas','zes','1♦','2♣',4,lambda h:h.C==6 and h.p<=11,None,lambda h:f'6 krt. ♣ en {h.p} pt.: 2♣. De sprong naar 3♣ is maar 6-9 pt.')
p('antwpas','zes','1♦','3♣',4,lambda h:h.p>=8,None,lambda h:f'6 krt. ♣ en {h.p} pt.: de sprong naar 3♣. Dat is 6-9 pt.; vanaf 10 pt. bied je 2♣.')
p('antwpas','zes','1♠','2♥',4,lambda h:h.H==6 and h.p<=11,None,lambda h:f'6 krt. ♥ en {h.p} pt., geen steun in ♠: 2♥. De sprong naar 3♥ is maar 6-9 pt.')
p('antwpas','zes','1♠','2♥',2,lambda h:h.H==5 and h.p<=11,None,lambda h:f'5 krt. ♥ en {h.p} pt., geen steun in ♠: 2♥.')
for m in '♣♦':
  for a,b in((6,6),(7,8),(9,9),(10,10)): p('na1sa2','eensa',f'1{m} > 1♥ > 1♠','1SA',1,lambda h,a=a,b=b:a<=h.p<=b)
# openaar na 1♥/1♠ - 1SA: 32
for M in '♥♠':
  na=f'1{M} > 1SA';pt=lambda t:(lambda h:f'Je hebt {h.p} pt. '+t)
  for q in(12,13): p('na1hsa','pas',na,'pas',1,lambda h,q=q:h.p==q)
  for a,b in((12,12),(13,14)): p('na1hsa','kleur',na,'2'+M,1,lambda h,a=a,b=b:a<=h.p<=b)
  for q in(15,17): p('na1hsa','kleur',na,'3'+M,1,lambda h,q=q:h.p==q)
  for q in(18,19): p('na1hsa','sa',na,'2SA',1,lambda h,q=q:h.p==q)
  for s in '♣♦♥':
    if s==M: continue
    p('na1hsa','tweede',na,'2'+s,1,lambda h:12<=h.p<=14);p('na1hsa','tweede',na,'2'+s,1,lambda h:15<=h.p<=17)
    p('na1hsa','tweede',na,'3'+s,2 if (M,s)==('♠','♥') else 1)
# na hun opening: 47
NK=0   # niet kwetsbaar
for x,s in('♣♦','♣♥','♣♠','♦♥','♦♠','♥♠'):
  p('naop','licht',f'(1{x})','1'+s,1,lambda h:6<=h.p<=9,NK,lambda h,s=s:f'5 krt. {s} en {h.p} pt.: volgen met 1{s}. Ben je niet kwetsbaar, dan kan dat vanaf 6 pt. Met een 6 krt. spring je.')
  p('naop','spring',f'(1{x})','2'+s,2 if (x,s) in(('♣','♥'),('♦','♠')) else 1,None,NK,lambda h,s=s,x=x:f'6 krt. {s} en {h.p} pt.: springen naar 2{s}. Dat is {"8-11" if x=="♥" else "6-10"} pt.')
  if x+s in('♣♠','♦♥','♥♠'): p('naop','licht',f'(1{x})','1'+s,1,lambda h:h.p==10,1,lambda h,s=s:f'5 krt. {s} en 10 pt.: volgen met 1{s}. Kwetsbaar is dat 10-15 pt.')
  if x+s in('♣♥','♣♠','♦♠','♥♠'): p('naop','kwets',f'(1{x})','#1'+s,1,lambda h:7<=h.p<=9,1,lambda h,s=s:f'5 krt. {s}, maar {h.p} pt. is te weinig: kwetsbaar volg je op 1-niveau vanaf 10 pt. Je past.')
for x,s in('♦♣','♥♣','♥♦','♠♣','♠♦','♠♥'): p('naop','licht',f'(1{x})','2'+s,1,lambda h,s=s:8<=h.p<=10 and h.n(s)==5,None,lambda h,s=s:f'5 krt. {s} en {h.p} pt.: volgen met 2{s}. Op 2-niveau is dat 8-15 pt.')
for x in '♣♦♥♠':
  for q in(16,17): p('naop','sadbl',f'(1{x})','dbl',1,lambda h,q=q:h.p==q and vlak(h) and h.q[0]==4,None,lambda h:f'Evenwichtig met {h.p} pt.: doublet, en daarna bied je SA. Direct 1SA is Raptor.')
for na,s in(('(2♦ zwak)','♥'),('(2♦ zwak)','♠'),('(2♥)','♠')):
  p('nazwak2','volg',na,'2'+s,1,lambda h,s=s:h.n(s)==5 and h.p<=12,None,lambda h,s=s:f'Goede 5 krt. {s} en {h.p} pt.: volgen met 2{s}. Voor een sprong heb je een 6 krt. nodig.')
  p('nazwak2','volg',na,'2'+s,1,lambda h,s=s:h.n(s)==6,None,lambda h,s=s:f'Goede 6 krt. {s}, maar {h.p} pt.: 2{s}. Springen doe je vanaf 12 pt.')
  p('nazwak2','volg',na,'3'+s,2,None,None,lambda h,s=s:f'Goede 6 krt. {s} en {h.p} pt.: springen naar 3{s}. Dat is 12-15 pt.')
BIJ={1:'Partner opent.',2:'Jij bent de openaar.',3:'Partner is de openaar.'}
KWT=lambda kw:f'Je bent {"" if kw else "niet "}kwetsbaar.'
GRENS=6000000
def antwoord(na,h,b,kw,vl):   # het enige juiste bod, of None
  if vl=='open3': return bank.een('#3',h)
  if na=='': return bank.een(f'#{kw}',h)
  if na[0]=='(':
    if b[0]!='#': return next(iter(m)) if len(m:=zijop.mag(na,h) or())==1 else None
    return b if zijop.mag(na,h)=={b[1:]} else None   # niet kwetsbaar zou je volgen, kwetsbaar pas je
  return bank.een(na,h)
def maaklijst(had=(),PLAN=PLAN,zaad=20270104):   # ook voor basis5.py
  random.seed(zaad);uit=[];klaar=[[] for _ in PLAN];over=list(range(len(PLAN)));t=0;seen=set(had)
  while over:   # elke gedeelde hand langs alle rijen die nog niet vol zijn
    h=bank.deal();t+=1;assert t<GRENS,[(PLAN[i][:4],len(klaar[i])) for i in over]
    if tuple(h.h) in seen: continue
    for i in over:
      vl,so,na,b,n,f,kw,w=PLAN[i];k=kw if kw is not None else (i+len(klaar[i]))%2
      if f(h) and antwoord(na,h,b,k,vl)==b: klaar[i].append((h,k));seen.add(tuple(h.h));over=[x for x in over if len(klaar[x])<PLAN[x][4]];break
  for (vl,so,na,b,n,f,kw,w),hs in zip(PLAN,klaar):
    for h,k in hs:
      sl='#3' if vl=='open3' else f'#{k}' if na=='' else 'z'+na if na[0]=='(' else na;echt=b;z=None
      if b[0]=='#': echt='pas'
      elif not(na[:1]=='(' and k==1 and kw==1): z=bank.anders(sl,h,b)
      if not w: w_=next(r[2] for r in P[na][1] if r[0]==b and r[1](h));w_=w_(h) if callable(w_) else w_
      else: w_=w(h)
      if vl=='na1hsa': w_=f'Je hebt {h.p} pt. '+w_
      b=echt;i=BOD.index(b);laag=BOD.index((na.split(' > ')[-1].strip('()').split() or['pas'])[0]);lang=sorted('♠♥♦♣',key=h.n,reverse=True)
      ja=[r[0] for r in P[sl][1] if r[0] in BOD] if na else []
      if na[:1]=='(': ja=[r['bod'] for r in bank.REC.values() if r['na']==na and r['bod'] in BOD]+['dbl']
      hoger=[next(c for c in BOD[max(laag,1)+1:] if c[1:]==s) for s in lang[:2]+['SA']]
      buur=['pas','1'+lang[0],'1SA']+(['2SA'] if h.p>=17 else [])+(['2'+lang[0],'3'+lang[0]] if h.q[0]>=6 else ['1'+lang[1],'2SA','2♣'])+['1♣','1♦','1♥'] if na=='' else ['pas']+hoger[:1]+sorted(set(ja),key=lambda x:(abs(BOD.index(x)-i),BOD.index(x)))+hoger[1:]+[BOD[k] for k in range(max(laag,1)+1,len(BOD))]
      o=list(dict.fromkeys([b]+([z['bod']] if z else [])+buur))[:6]
      bij=KWT(k) if na=='' else ('Jij komt na hun opening aan bod.'+(' '+KWT(k) if kw is not None else '')) if na[0]=='(' else BIJ[1 if(wij:=sum(b[0]!='(' for b in na.split(' > ')))==1 else 3 if wij%2 else 2]
      uit.append({'na':na,'h':h.h,'bod':b,'waarom':w_,'bij':bij,**({'anders':z} if z else {}),'o':sorted(o,key=BOD.index),'vl':vl,'so':so});assert b in o and len(o)>=5,(na,o)
  return uit
if __name__=='__main__':
  U=json.load(open('vragen.json'));U.pop('_bs4',None);sl=lambda q:q['na']+q.get('tekst','')+q['bod']+'.'.join(q.get('h') or [])
  had={sl(q) for l in U.values() for q in l};L=maaklijst();assert not had&{sl(q) for q in L} and len({sl(q) for q in L})==len(L)
  U['_bs4']=L;json.dump(U,open('vragen.json','w'),ensure_ascii=False,separators=(',',':'));print(len(L),'vragen over de besluiten van 28 december 2026')
