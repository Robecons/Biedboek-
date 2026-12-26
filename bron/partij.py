# Hele biedingen met partner: verdelingen waarin het biedboek elk bod beschrijft, tot en met de laatste pas.
# De regels komen uit bank.py. Hier staan alleen de vervolgen die bank.py niet als oefenvraag heeft.
# Voor elke verdeling ligt vast wat partner biedt, ook als de speler een ander bod kiest dan het biedboek.
import json,random,re,sys
import bank
from bank import P,REC,ANY,O,SU,RK,DECK,Hd,openhand,opening,owhy,no4,z2
assert bank.NAKIJK is False;bank.NAKIJK=True   # openen met een 7 krt. en herwaarderen na 2♦ - 2♠ zoals besloten
random.seed(20261226)
# ---------- wat er geboden kan worden: het biedsysteem met de genomen keuzes
SYS={(r['na']+' > ' if r['na'] else '')+r['bod']:r for r in REC.values() if r['bod']}
for d in sorted(json.load(open('../keuzes.json'))['docs'].values(),key=lambda d:d.get('op',0)):
  for s in d.get('sets') or []:
    k=s['k'];p=k.split(' > ')
    if k in SYS:
      SYS[k]={**SYS[k],**s.get('set',{})}
      for a,b in s.get('ver',[]): SYS[k]['verd']=SYS[k].get('verd','').replace(a,b,1)
    elif 'set' in s: SYS[k]=dict(na=' > '.join(p[:-1]),bod=p[-1],pt='',tekst='',**{x:y for x,y in s['set'].items() if x not in('na','bod','pt','tekst')})|{x:s['set'][x] for x in('pt','tekst') if x in s['set']}
BOD=re.compile(r'([1-7](♣|♦|♥|♠|SA)|pas)$');wij=lambda k:all(BOD.match(b) for b in k.split(' > '))
KIND={}
for k,r in SYS.items():
  if wij(k) and (r['na'] or r['groep']=='Wij openen'): KIND.setdefault(r['na'],[]).append(r['bod'])
# ---------- regels: per biedverloop (voorwaarde, [(bod, wanneer, waarom)], extra uitleg)
Q={na:(e[0],list(e[1]),e[2] if len(e)>2 else None) for na,e in P.items() if e and na and na[0]!='#' and '(' not in na}
def zet(na,*rs,pre=ANY): assert na not in Q,na;Q[na]=(pre,list(rs),None)
def bij(na,*rs): Q[na][1].extend(rs)
def pas(na,w): zet(na,('pas',ANY,w))
for m in '♣♦':
  for M in '♥♠':
    o=O[M];n=f'1{m} > 1{M}';fit=lambda h,M=M:h.n(M)==4;geen=lambda h,M=M:h.n(M)<4 and not(M=='♥' and h.S>=4)
    lang=lambda h,m=m,geen=geen:geen(h) and h.n(m)==6 and h.q[1]<4
    rs=[(f'{x}{M}',lambda h,a=a,b=b,fit=fit:fit(h) and a<=h.p<=b,f'4 krt. steun in {M} en {a}-{b} pt.') for x,a,b in((2,12,14),(3,15,17),(4,18,19))]
    rs+=[('1SA',lambda h,geen=geen:geen(h) and h.bal and 12<=h.p<=13,'Evenwichtig met 12-13 pt. en geen passend ander bod: 1SA.'),
      ('2SA',lambda h,geen=geen:geen(h) and h.bal and 18<=h.p<=19,'Evenwichtig met 18-19 pt.: 2SA.')]
    rs+=[(b,lambda h,a=a,c=c,lang=lang:lang(h) and a<=h.p<=c,f'6 krt. {m} en {a}-{c} pt.') for b,a,c in(('2'+m,11,14),('3'+m,15,17),('3SA',18,19))]
    if M=='♥': rs.append(('1♠',lambda h:h.S==4 and h.H<4 and 12<=h.p<=17,'4 krt. ♠ en geen 4 krt. ♥: 1♠.'))
    if M=='♥' and m=='♣': rs.append(('2♠',lambda h:h.S==4 and h.H<4 and 18<=h.p<=19,'4 krt. ♠ en 18-19 pt.: sprong naar 2♠.'))
    if m=='♦': rs.append(('2♣',lambda h,geen=geen:geen(h) and h.D>=5 and h.C>=4 and 12<=h.p<=17,'5 krt. ♦ en 4 krt. ♣: je tweede kleur.'))
    else: rs.append(('2♦',lambda h,geen=geen:geen(h) and h.C>=5 and h.D>=4 and h.C>h.D and 16<=h.p<=19,'Langere ♣ dan ♦ en 16-19 pt.: reverse.'))
    if M=='♠': rs.append(('2♥',lambda h,m=m:h.S<4 and h.H==4 and h.n(m)>=5 and 16<=h.p<=19,f'5 krt. {m}, 4 krt. ♥ en 16-19 pt.: reverse.'))
    zet(n,*rs)
    # checkback na 1SA en na 1♠
    s=n+' > 1SA';Q[s]=(ANY,[(b,lambda h,f=f,pre=Q[s][0]:pre(h) and f(h),w) for b,f,w in Q[s][1]],None)
    bij(s,('pas',lambda h,M=M,o=o:h.n(M)==4 and h.n(o)<(5 if M=='♥' else 4) and 6<=h.p<=10 and max(h.D,h.C)<6,f'6-10 pt. en maar 4 krt. {M}: je speelt 1SA.'))
    zet(s+' > 2♣',('2♦',ANY,'Verplicht antwoord op 2♣.'))
    pas(s+' > 2♦ > 2SA > 3SA',f'Partner heeft maar 5 krt. {M} en jij geen 3 krt. steun: 3SA is de manche.')
for m in '♣♦':
  a,b=f'1{m} > 1♥ > 1SA',f'1{m} > 1♥ > 1♠';rp=lambda h:5<=h.H<=6 and h.S<4 and max(h.D,h.C)<=4
  zet(b,('2♥',lambda h:6<=h.p<=10,'5+ krt. ♥ en 6-10 pt.: 2♥, om te spelen.'),('2♣',lambda h:11<=h.p<=12,'5+ krt. ♥ en 11-12 pt.: inviterend, dus via 2♣.'),('2♦',lambda h:13<=h.p<=17,'5+ krt. ♥ en 13+ pt.: mancheforcing, dus 2♦.'),pre=rp)
  zet(b+' > 2♣',('2♦',ANY,'Verplicht antwoord op 2♣.'))
  zet(b+' > 2♦',('2♥',lambda h:h.H==3,'3 krt. ♥: de 5-3 fit is gevonden.'),('2SA',lambda h:h.H<3,'Geen 3 krt. ♥.'))
  Q[b+' > 2♦ > 2SA']=Q[a+' > 2♦ > 2SA'];Q[b+' > 2♣ > 2♦']=Q[a+' > 2♣ > 2♦']
  pas(b+' > 2♦ > 2SA > 3SA','Partner heeft maar 5 krt. ♥ en jij geen 3 krt. steun: 3SA is de manche.')
for M in '♥♠':
  for t in {'♥':('2♠','2SA','3♣','3♦'),'♠':('2SA','3♣','3♦','3♥')}[M]: pas(f'1{M} > 2{M} > {t} > 3{M}','Partner neemt je uitnodiging niet aan: passen.')
  a,x,y={'♥':('3♣','3♥','4♥'),'♠':('3♦','3♠','4♠')}[M]
  for t in(a,x):   # openaar toonde een 5 krt.; bijbieder heeft hier altijd 8-9 pt.
    zet(f'1SA > 2♣ > {t}',('3SA',lambda h,M=M:h.n(M)<3,f'Geen 3 krt. {M}: 3SA.'),(y,lambda h,M=M:h.n(M)>=3,f'3+ krt. {M} mee: de manche in {M}.'),pre=lambda h:8<=h.p<=9)
pas('1SA > 2♣ > 2♥ > 2♠ > 2SA','Partner heeft een minimum en geen fit in ♠: 2SA is hoog genoeg.')
pas('1SA > 2♠ > 3♣','Zwak met ♣: je bent waar je wilt zijn.');pas('1SA > 2SA > 3♦','Zwak met ♦: je bent waar je wilt zijn.')
for o in('1SA','2SA'):
  n=o+' > 3♣'
  pas(n+' > 3SA','Partner heeft geen 4 of 5 krt. hoog: 3SA is de manche.')
  for b,M in(('3♥','♠'),('3♠','♥')):
    zet(f'{n} > 3♦ > {b}',(f'4{M}',lambda h,M=M:h.n(M)==4,f'Partner toont met {b} juist 4 krt. {M}, en die heb jij ook: 4{M}.'),('3SA',lambda h,M=M:h.n(M)<4,f'Partner toont met {b} juist 4 krt. {M}, en die heb jij niet: 3SA.'))
    pas(f'{n} > 3♦ > {b} > 4{M}','De fit is gevonden en de manche bereikt: passen.');pas(f'{n} > 3♦ > {b} > 3SA','Geen fit in een hoge kleur, dus 3SA is de manche.')
  zet(n+' > 3♦ > 4♦',*[(f'4{M}',lambda h,M=M:h.n(M)==4,f'Partner heeft allebei de hoge kleuren en jij 4 krt. {M}: 4{M}.') for M in '♥♠'])
  for M in '♥♠': pas(f'{n} > 3♦ > 4♦ > 4{M}','De fit is gevonden en de manche bereikt: passen.')
zet('2SA > 3♥',('4♠',lambda h:h.S==4 and h.p==22,'4 krt. ♠ en 22 pt.: sprong.'),('3♠',lambda h:not(h.S==4 and h.p==22),'Gewoon de transfer aannemen.'),pre=Q['2SA > 3♦'][0])
zet('2SA > 3♠',('4♣',ANY,'Verplicht: partner past of biedt 4♦.'))
for M in '♥♠': zet(f'2♣ > 2{M}',('pas',z2,f'Partner heeft voorkeur voor {M} en jij bent zwak: passen.'))
zet('2♦ > 2♥ > 2♠',('pas',lambda h:h.p<=9,'Partner is zwak met 6 krt. ♠ en jij hebt niet genoeg voor de manche: passen.'))
for M in '♥♠': bij('2'+M,('pas',lambda h,M=M:h.n(M)<=2 and h.p<=13 and max(h.n(s) for s in SU if s!=M)<6,f'Hooguit 2 krt. {M} en geen 15 pt.: geen geschikte verhoging, dus passen.'))
for k,r in SYS.items():   # eindbod volgens het biedboek
  if wij(k) and r['bod']!='pas' and k not in Q and k not in KIND and (r.get('doel')=='Eindbod' or re.search(r'(Partner|Openaar) past\.',r['tekst'])): pas(k,'Partners bod is een eindbod: passen.')
for na,(pre,rs,ex) in Q.items():
  v,_,b=na.rpartition(' > ')
  assert na in SYS or any(r[0]==b for r in Q[v][1]),na
  for r in rs: assert r[0]=='pas' or r[0] in KIND.get(na,[]) or '3♣ > 3♦ > ' in na,(na,r[0])   # na Niemeijer kiest openaar de manche
# ---------- het bod van het biedboek, of None als er geen (eenduidige) afspraak is
vast=lambda r:not(r.get('vraag') or r.get('voorstel') or (r.get('vs') or {}).get('pt'))
def openen(h,kw):
  if h.p in(18,19) and max(h.l)<7 and h.q[1]<6:
    if h.bal and h.p==19 and h.D<4 and max(h.S,h.H)<5: return '2SA'
    if max(h.S,h.H)>=5: return None if h.S==h.H else '1♠' if h.S>h.H else '1♥'
    return '1♦' if h.D>h.C and h.D>=4 else '1♣' if h.C>h.D else None
  return opening(h,kw)
def bod(na,h,kw):
  if not na: b=openen(h,kw);return (b,('19 pt., evenwichtig, zonder 4 krt. ♦ en zonder 5 krt. hoog: 2SA.' if b=='2SA' and h.p==19 else owhy(b,kw)(h))) if b else None
  e=Q.get(na)
  if not e or not e[0](h) or openhand(na,h): return None
  g=[r for r in e[1] if r[1](h)]
  if len({r[0] for r in g})!=1: return None
  k=na+' > '+g[0][0]
  if k in SYS and not vast(SYS[k]): return None
  w=g[0][2];w=w(h) if callable(w) else w
  return g[0][0],(w+' '+e[2](h).replace('Neem aan: na','Na') if e[2] else w)
# ---------- delen
def hand(c):
  h=[[],[],[],[]]
  for s,k in c:h[s].append(k)
  return Hd([''.join(sorted(x,key=RK.index)) for x in h])
# Tegenstanders krijgen handen waarmee passen geloofwaardig is
stil=lambda h:h.p<=11 and not h.r20 and max(h.l)<=(5 if h.p>=6 else 6) and not(h.p>=9 and max(h.S,h.H)>=5)
def lijn(H,kw):
  na=''
  for i in range(14):
    r=bod(na,H[i%2],kw)
    if not r or not na and r[0]=='pas': return None
    na=(na+' > ' if na else '')+r[0]
    if r[0]=='pas': return na
# Zelfde code als code() in app.js. De app laat een verdeling weg als een afspraak daarin sinds het bouwen is veranderd.
def merk(k):
  r=SYS.get(k)
  if not r: return ''
  x=2166136261
  for c in f"{r['pt']}|{r['tekst']}|{r.get('verd') or ''}": x=((x^ord(c))*16777619)&0xffffffff
  x^=x>>15;u=''
  for _ in range(3): u+='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_'[x%64];x//=64
  return u
def boom(H,kw,jij):   # alles wat partner kan antwoorden, ook na een afwijkend bod
  W={};rij=['']
  while rij:
    na=rij.pop();n=len(na.split(' > ')) if na else 0;r=bod(na,H[n%2],kw);v=na+' > ' if na else ''
    if n%2==jij:
      if r: W[na]=list(r)
      rij+=[v+b for b in dict.fromkeys(KIND.get(na,[])+([r[0]] if r else [])) if b!='pas']
    elif r:
      W[na]=r[0]
      if r[0]!='pas': rij.append(v+r[0])
  return W
def maak(delen,per=3):
  uit=[];tel={}
  for _ in range(delen):
    c=random.sample(DECK,52);H=[hand(c[:13]),hand(c[13:26])];kw=random.random()<.4
    if H[0].p<5: continue
    l=lijn(H,kw);n=l and l.count(' > ')
    if not l: continue
    for jij in random.sample((0,1),2):
      if tel.get((l,jij),0)<(2 if n<2 else per): break
    else: continue
    rest=c[26:]
    for _ in range(60):
      T=[hand(rest[:13]),hand(rest[13:])]
      if all(map(stil,T)): break
      random.shuffle(rest)
    else: continue
    tel[l,jij]=tel.get((l,jij),0)+1
    uit.append({'kw':int(kw),'jij':jij,'l':l,'h':[H[jij].h,T[0].h,H[1-jij].h,T[1].h],'w':boom(H,kw,jij)})
  return uit
if __name__=='__main__':
  U=maak(int(sys.argv[1]) if len(sys.argv)>1 else 150000);random.shuffle(U)
  L=sorted({u['l'] for u in U})
  for u in U:
    assert sorted(k for h in u['h'] for s,x in enumerate(h) for k in [SU[s]+y for y in x])==sorted(SU[s]+k for s,k in DECK)
  T=sorted({w[1] for u in U for w in u['w'].values() if isinstance(w,list)});I={t:i for i,t in enumerate(T)}
  K=sorted({' > '.join(p[:i+1]) for u in U for k in [u['l'],*u['w'],*(k+' > '+(w if isinstance(w,str) else w[0]) for k,w in u['w'].items() if k)] for p in [k.split(' > ')] for i in range(len(p))} & set(SYS))
  D=[{**u,'w':{k:w if isinstance(w,str) else [w[0],I[w[1]]] for k,w in u['w'].items()}} for u in U]
  json.dump({'uitleg':T,'merk':{k:merk(k) for k in K},'delen':D},open('partijen.json','w'),ensure_ascii=False,separators=(',',':'))
  print(len(U),'verdelingen,',len(L),'verschillende biedingen,',sum(len(u['w']) for u in U),'stappen')
  if '-v' in sys.argv: print('\n'.join(f"{sum(u['l']==l for u in U)} {l}" for l in L))
