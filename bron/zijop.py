# Oefenvragen (lijst _zop in vragen.json) nadat zij openen, of volgen op onze opening: volgen, doubleren of passen.
# Gevraagd door de gebruiker op 28 december 2026, het derde deel van Basis. Eigen bestand en eigen startgetal, net als openen.py en antw.py.
# mag() geeft per biedverloop elk bod dat volgens de tekst van de afspraken past. Alleen handen met precies één passend bod worden een vraag; past er geen bod, dan is het antwoord pas.
# Weggelaten, omdat er geen duidelijke afspraak is: na hun 1 in een kleur 16-17 pt. evenwichtig, en 6-10 pt. met een 5 krt. (gewoon volgen of springen);
# (over die twee is daarna in de tweede ronde van 28 december 2026 besloten, zie ronde2.py; mag() volgt die besluiten als bank.RONDE2 aan staat, dus pas voor vragen uit basis4.py)
# na hun zwakke 1SA 6-7 pt. met een 5 krt.; na hun zwakke 2 een eigen 5 krt. met minder dan 16 pt.; 5-5 met 8+ pt.; en 3SA van openaar na hun volgbod.
import json,random
import bank
from bank import P
from openen import kan
SU='♠♥♦♣';VOLG=['♣','♦','♥','♠'];BOD=['pas','dbl']+[f'{n}{s}' for n in range(1,8) for s in('♣','♦','♥','♠','SA')]
vlak=lambda h:min(h.l)>=2 and h.q[2]>=3 and h.q[0]<=5
def mag(na,h):
  """Alle biedingen die passen, of None als de afspraken geen duidelijk antwoord geven."""
  p=h.p;ok=set();lang=[s for s in VOLG if h.n(s)>=5]
  if h.q[0]>7 or len(lang)>1: return None
  if na in('(1♣)','(1♦)','(1♥)','(1♠)'):
    x=na[2];ei=[s for s in lang if s!=x];un=[M for M in '♥♠' if M!=x]
    t=16 if bank.RONDE2 else 18
    if 16<=p<t and not ei or p>20: return None
    if 11<=p<=15 and all(h.n(s)>=3 for s in SU if s!=x) or p>=16 and ei or p>=t and vlak(h): ok.add('dbl')
    if p>=t and not ok: return None
    if ei and bank.RONDE2 and 6<=p<=11:   # niet kwetsbaar: een 5 krt. op 1-niveau, springen met een 6 krt.
      s=ei[0];n=h.n(s);hoger=VOLG.index(s)>VOLG.index(x)
      if n>6 or not hoger and p<8 or n==6 and hoger and x=='♥' and p in(6,7,11): return None
      if p<=10: ok.add(('1' if hoger and n==5 else '2')+s)
    elif 6<=p<=10 and ei: return None
    for s in ei:
      if 11<=p<=15: ok.add(('1' if VOLG.index(s)>VOLG.index(x) else '2')+s)
      if 8<=p<=15 and s in '♣♦' and any(h.n(M)==4 for M in un): ok.add('1SA')
    if x in '♣♦' and min(h.S,h.H)>=4 and 6<=p<=10: ok.add('2'+x)
  elif na=='(1SA zwak)':
    if p>21 or lang and 6<=p<=7: return None
    if 14<=p<=17 and not lang or p>=16 and lang or p>=18 and vlak(h): ok.add('dbl')
    if p>=18 and not ok: return None
    if lang and 8<=p<=15: ok.add('2'+lang[0])
  elif na in('(2♦ zwak)','(2♥)','(2♠)'):
    x=na[2];ei=[s for s in lang if s!=x]
    if p>21: return None
    if ei and p<16:
      s=ei[0];n=h.n(s)
      if not bank.RONDE2 or p<10 or n>6 or s in '♣♦' or VOLG.index(s)<VOLG.index(x) or not bank.gd(h,s): return None
      ok.add(('3' if n==6 and p>=12 else '2')+s)
    if 13<=p<=15 and all(h.n(s)>=3 for s in SU if s!=x) or p>=16 and ei or p>=19: ok.add('dbl')
    if 16<=p<=18 and vlak(h): ok.add('2SA')
    if 16<=p<=18 and h.n(x)<=2 and not ei: ok.add('3'+x)
    if p>=16 and not ok: return None
  else:   # openaar na 1♣/1♦ - 1♥/1♠ en hun volgbod
    m,M=na[1],na.split(' > ')[1][1];n=h.n(M)
    if p<12 or p>17 or kan(h,0)!={'1'+m}: return None
    if n==3: ok.add('dbl')
    elif n==4 or not na.endswith('(1♠)'): return None   # na hun 2♣, 2♦ of 2♥ staat alleen het supportdoublet vast
    else:
      if vlak(h) and p==13: ok.add('1SA')
      if h.n(m)>=6: ok.add(('2' if p<=14 else '3')+m)
      if not ok: return None
  return ok or {'pas'}
def kaarten(h,x): return f'{h.n(x)} krt. {x}'
def waarom(na,b,h):
  p=h.p;x=na[2] if na[0]=='(' and na[2] in SU else '';lang=[s for s in SU if h.n(s)>=5 and s!=x]
  if '> (' in na:
    M=na.split(' > ')[1][1]
    return f'Precies 3 krt. {M}: doublet. Met 4 krt. {M} zou je echt steunen.' if b=='dbl' else f'Evenwichtig met 13 pt. en maar {h.n(M)} krt. {M}: 1SA. Dekking in ♠ hoeft niet.'
  if na=='(1SA zwak)':
    if b=='pas': return f'{p} pt. en geen 5 krt.: passen. Doubleren doe je vanaf 14 pt.' if not lang else f'Een 5 krt., maar {p} pt. is te weinig om te volgen: passen.'
    if b=='dbl': return f'{p} pt. en een eigen {h.n(lang[0])} krt. {lang[0]}: te sterk om te volgen, dus doublet.' if lang else f'{p} pt. zonder 5 krt.: doublet. Dat kan vanaf 14 pt.'
    return f'{h.n(lang[0])} krt. {lang[0]} en {p} pt.: volgen met {b}. Dat is 8-15 pt.'
  twee=na[1]=='2'
  if b=='dbl':
    if lang and p>=16: return f'{p} pt. en een eigen {h.n(lang[0])} krt. {lang[0]}: te sterk om te volgen, dus eerst doublet.'
    if p>=16: return f'{p} pt.: zo sterk dat je met elke hand doubleert.' if twee else f'{p} pt. met een SA-verdeling: doublet.'
    return f'{p} pt. en minstens 3 kaarten in elke andere kleur: informatiedoublet.'
  if b!='pas': return f'{h.n(b[1])} krt. {b[1]} en {p} pt.: gewoon volgen met {b}.'
  t=13 if twee else 11
  if p<6: return f'{p} pt. is te weinig om te bieden: passen.'
  if h.n(x)>=5 and p>=6: return f'{p} pt., maar {x} is je enige lange kleur en die hebben zij geboden: passen.'
  if p>=t:
    k=[s for s in SU if s!=x and h.n(s)<3];return f'{p} pt., maar geen eigen 5 krt. en maar {kaarten(h,k[0])}. Voor een doublet heb je minstens 3 kaarten nodig in elke andere kleur: passen.'
  return f'{p} pt. en geen eigen 5 krt.: passen.'+(f' Een doublet vraagt minstens {t} pt.' if p>=8 else '')
SIT=['(1♣)','(1♦)','(1♥)','(1♠)','(1SA zwak)','(2♦ zwak)','(2♥)','(2♠)']+[f'1{m} > 1♥ > (1♠)' for m in '♣♦']+['1♣ > 1♥ > (2♦)','1♦ > 1♥ > (2♣)','1♣ > 1♠ > (2♦)','1♦ > 1♠ > (2♣)','1♣ > 1♠ > (2♥)','1♦ > 1♠ > (2♥)']
for na in SIT: P['z'+na]=(lambda h:True,tuple((b,lambda h,na=na,b=b:(mag(na,h) or ())=={b},None) for b in BOD))   # voor bank.een en bank.anders
eigen=lambda h,x:any(h.n(s)>=5 for s in SU if s!=x)
PLAN=[];p=lambda *a:PLAN.append(a)
for na in SIT[:4]:   # hun 1 in een kleur: 32
  x=na[2];i=VOLG.index(x);hoog=['♥','♠','♠','♥'][i]
  p('naop','pas',na,'pas',1,lambda h:h.p<=5 and h.q[0]<=5);p('naop','pas',na,'pas',1,lambda h:8<=h.p<=10 and h.q[0]==4)
  p('naop','pas',na,'pas',2,lambda h,x=x:12<=h.p<=15 and h.n(x)<=4);p('naop','pas',na,'pas',1,lambda h,x=x:10<=h.p<=14 and h.n(x)==5)
  p('naop','dbl',na,'dbl',1,lambda h,x=x:11<=h.p<=12 and h.n(x)<=2);p('naop','dbl',na,'dbl',1,lambda h,x=x:16<=h.p<=18 and eigen(h,x))
  p('naop','volg',na,('2' if x=='♠' else '1')+hoog,1,lambda h:11<=h.p<=15)
# hun zwakke 1SA: 24
q='(1SA zwak)'
p('nazwak1','pas',q,'pas',2,lambda h:h.p<=9);p('nazwak1','pas',q,'pas',3,lambda h:10<=h.p<=12);p('nazwak1','pas',q,'pas',3,lambda h:h.p==13)
p('nazwak1','dbl',q,'dbl',3,lambda h:h.p==14);p('nazwak1','dbl',q,'dbl',2,lambda h:15<=h.p<=17 and h.q[0]==4);p('nazwak1','dbl',q,'dbl',2,lambda h:16<=h.p<=17 and h.q[0]>=5);p('nazwak1','dbl',q,'dbl',1,lambda h:h.p>=18)
for s in VOLG: p('nazwak1','volg',q,'2'+s,1,lambda h:8<=h.p<=11);p('nazwak1','volg',q,'2'+s,1,lambda h:12<=h.p<=15)
# hun zwakke 2: 12
for na in SIT[5:8]:
  x=na[2];p('nazwak2','pas',na,'pas',1,lambda h:9<=h.p<=12 and h.q[0]<=5);p('nazwak2','pas',na,'pas',1,lambda h:13<=h.p<=15 and h.q[0]<=5)
  p('nazwak2','dbl',na,'dbl',1,lambda h,x=x:16<=h.p<=18 and eigen(h,x));p('nazwak2','dbl',na,'dbl',1,lambda h,x=x:19<=h.p<=20 and h.q[0]<=4)
# openaar na hun volgbod: 18
for na in SIT[8:10]: p('navolg2','sa',na,'1SA',3,None)
for na in SIT[10:]: p('navolg2','dbl',na,'dbl',1,lambda h:h.p<=13);p('navolg2','dbl',na,'dbl',1,lambda h:14<=h.p<=17)
OW={'naop':('Zij openen 1 in een kleur: volgen, doubleren of passen',32),'nazwak1':('Zij openen een zwakke 1SA',24),'nazwak2':('Zij openen zwak op 2-niveau: doubleren of passen',12),'navolg2':('Zij volgen op onze opening: supportdoublet of 1SA',18)}
GRENS=600000
def maaklijst():
  random.seed(20270103);uit=[];seen=set();klaar=[[] for _ in PLAN];over=list(range(len(PLAN)));t=0
  while over:   # elke gedeelde hand langs alle rijen die nog niet vol zijn
    h=bank.deal();t+=1;assert t<GRENS,[PLAN[i][:4] for i in over]
    for i in over:
      vl,so,na,b,n,f=PLAN[i]
      if (not f or f(h)) and mag(na,h)=={b}: klaar[i].append(h);over=[x for x in over if len(klaar[x])<PLAN[x][4]];break
  for (vl,so,na,b,n,f),hs in zip(PLAN,klaar):
    for h in hs:
      z=bank.anders('z'+na,h,b);x=na.split(' > ')[-1].strip('()').split()[0];laag=BOD.index(x);lang=sorted(SU,key=h.n,reverse=True)
      hoger=lambda s:next(c for c in(BOD[k] for k in range(laag+1,len(BOD))) if c.endswith(s) and c[1:]==s)
      ja=[r['bod'] for r in bank.REC.values() if r['na']==na and r['bod'] in BOD]
      o=list(dict.fromkeys([b]+([z['bod']] if z else [])+['pas','dbl']+[c for c in(hoger(s) for s in lang[:2]) if c in ja or not ja]+[hoger('SA')]+sorted(ja,key=BOD.index)+[hoger(s) for s in lang]))[:6]
      uit.append({'na':na,'h':h.h,'bod':b,'waarom':waarom(na,b,h),'bij':'Jij bent de openaar.' if '> ' in na else 'Zij openen een zwakke 1SA. Jij bent aan de beurt.' if na=='(1SA zwak)' else 'Jij komt na hun opening aan bod.',**({'anders':z} if z else {}),'o':sorted(o,key=BOD.index),'vl':vl,'so':so,**({'afs':'Doublet > support'} if (vl,b)==('navolg2','dbl') else {})})   # afs: deze afspraak staat in het biedboek bij 'Doublet'
      assert b in o and len(o)>=5 and tuple(h.h) not in seen;seen.add(tuple(h.h))
  for vl,(t,n) in OW.items(): assert sum(q['vl']==vl for q in uit)==n,(vl,sum(q['vl']==vl for q in uit))
  return uit
if __name__=='__main__':
  U=json.load(open('vragen.json'));U.pop('_zop',None);sl=lambda q:q['na']+q.get('tekst','')+q['bod']+'.'.join(q.get('h') or [])
  had={sl(q) for l in U.values() for q in l};L=maaklijst();assert not had&{sl(q) for q in L}
  U['_zop']=L;json.dump(U,open('vragen.json','w'),ensure_ascii=False,separators=(',',':'));print(len(L),'vragen na hun opening of volgbod')
