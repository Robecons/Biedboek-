# Regels om een hele bieding met partner te spelen, tot en met de laatste pas. regels.py zet ze om voor de app.
# De regels komen uit bank.py. Hier staan alleen de vervolgen die bank.py niet als oefenvraag heeft.
import json,random,re,sys
import bank
from besloten import openen as openen_,vlak12,derde   # vult de regels in bank.py aan met wat later is besloten
from keuzes import stelsel
from ronde2 import toepassen
from zij import ZQ,ALIAS,OPENT,zstil,SUL
from bank import P,REC,ANY,O,SU,RK,DECK,Hd,openhand,opening,owhy,no4,z2
assert bank.NAKIJK is False;bank.NAKIJK=True   # openen met een 7 krt. en herwaarderen na 2♦ - 2♠ zoals besloten
random.seed(20261226);derde();toepassen()
# ---------- wat er geboden kan worden: het biedsysteem met de genomen keuzes
SYS=stelsel()
BOD=re.compile(r'([1-7](♣|♦|♥|♠|SA)|pas)$');wij=lambda k:all(BOD.match(b) for b in k.split(' > '))
KIND={}
for k,r in SYS.items():
  if wij(k) and (r['na'] or r['groep']=='Wij openen'): KIND.setdefault(r['na'],[]).append(r['bod'])
# ---------- regels: per biedverloop (voorwaarde, [(bod, wanneer, waarom)], extra uitleg)
Q={na:(e[0],list(e[1]),e[2] if len(e)>2 else None) for na,e in P.items() if e and na and na[0]!='#' and '(' not in na}
# 4-3-3-3 met 12-13 pt.: 1♦ belooft 4 krt., dus 1♣. Hier apart, zodat de oefenvragen uit besloten.py gelijk blijven
openen=lambda h,kw:'1♣' if vlak12(h) else openen_(h,kw)
for na in('1♣ > 1♦','1♣ > 1♥','1♣ > 1♠'): e=Q[na];Q[na]=(lambda h,f=e[0]:vlak12(h) or f(h),)+e[1:]
def zet(na,*rs,pre=ANY): assert na not in Q,na;Q[na]=(pre,list(rs),None)
def bij(na,*rs): Q[na][1].extend(rs)
def pas(na,w): zet(na,('pas',ANY,w))
for m in '♣♦':
  for M in '♥♠':
    o=O[M];n=f'1{m} > 1{M}'
    # checkback na 1SA en na 1♠
    s=n+' > 1SA';Q[s]=(ANY,[(b,lambda h,f=f,pre=Q[s][0]:pre(h) and f(h),w) for b,f,w in Q[s][1]],None)
    bij(s,('pas',lambda h,M=M,o=o:h.n(M)==4 and h.n(o)<(5 if M=='♥' else 4) and 6<=h.p<=10 and max(h.D,h.C)<6,f'6-10 pt. en maar 4 krt. {M}: je speelt 1SA.'))
    zet(s+' > 2♣',('2♦',ANY,'Verplicht antwoord op 2♣.'))
    pas(s+' > 2♦ > 2SA > 3SA',f'Partner heeft maar 5 krt. {M} en jij geen 3 krt. steun: 3SA is de manche.')
for m in '♣♦':
  a,b=f'1{m} > 1♥ > 1SA',f'1{m} > 1♥ > 1♠';rp=lambda h:5<=h.H<=6 and h.S<4 and max(h.D,h.C)<=4
  zet(b,('1SA',lambda h:6<=h.p<=10 and h.H==4,'6-10 pt., maar 4 krt. ♥ en geen 4 krt. ♠: altijd 1SA. Openaar kan nog 17 pt. hebben, dus je past niet.'),('2♥',lambda h:6<=h.p<=10 and h.H==5,'5 krt. ♥ en 6-10 pt.: 2♥, om te spelen.'),('2♣',lambda h:11<=h.p<=12,'5+ krt. ♥ en 11-12 pt.: inviterend, dus via 2♣.'),('2♦',lambda h:13<=h.p<=17,'5+ krt. ♥ en 13+ pt.: mancheforcing, dus 2♦.'),pre=lambda h,rp=rp:rp(h) or h.H==4 and h.S<4 and 6<=h.p<=10)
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
zet('2SA > 3♠',('4♣',ANY,'Verplicht: met zijn volgende bod vertelt partner welke hand hij heeft.'))
for M in '♥♠': zet(f'2♣ > 2{M}',('pas',z2,f'Partner heeft voorkeur voor {M} en jij bent zwak: passen.'))
for M in '♥♠': zet(f'2♣ > 2♦ > 2{M}',('pas',lambda h:h.p<=9,'Partner is zwak en jij hebt niet genoeg voor de manche: passen.'))
zet('2♦ > 2♥ > 2♠',('pas',lambda h:h.p<=9,'Partner is zwak met 6 krt. ♠ en jij hebt niet genoeg voor de manche: passen.'))
for M in '♥♠': bij('2'+M,('pas',lambda h,M=M:h.n(M)<=2 and h.p<=13 and max(h.n(s) for s in SU if s!=M)<6,f'Hooguit 2 krt. {M} en geen 15 pt.: geen geschikte verhoging, dus passen.'))
for k,r in SYS.items():   # eindbod volgens het biedboek
  if wij(k) and r['bod']!='pas' and k not in Q and k not in KIND and (r.get('doel')=='Eindbod' or re.search(r'(Partner|Openaar) past\.',r['tekst'])): pas(k,'Partners bod is een eindbod: passen.')
for na,(pre,rs,ex) in Q.items():
  v,_,b=na.rpartition(' > ')
  assert na in SYS or any(r[0]==b for r in Q[v][1]),na
  for r in rs: assert r[0]=='pas' or r[0] in KIND.get(na,[]) or '3♣ > 3♦ > ' in na,(na,r[0])   # na Niemeijer kiest openaar de manche
# ---------- zij openen, wij bieden tussen (zij.py). afs: de sleutel van de afspraak bij een echt bod
for z in SUL: ZQ[z]=(P[z][0],list(P[z][1]),None)   # ons eerste bod volgens de laatste besluiten
Q.update(ZQ);afs=lambda k:ALIAS.get(k,k)
for k in ALIAS: assert afs(k) in SYS,k
for k,r in SYS.items():
  if k[0]=='(' and not r['bod'][0]=='(' and BOD.match(r['bod']): KIND.setdefault(r['na'],[]).append(r['bod'])
for na in ZQ: assert na in SYS or na in ALIAS or any(r[0]==na.rpartition(' > ')[2] for r in Q[na.rpartition(' > ')[0]][1]),na
# ---------- het bod van het biedboek, of None als er geen (eenduidige) afspraak is
vast=lambda r:not(r.get('vraag') or r.get('voorstel') or (r.get('vs') or {}).get('pt'))
def bod(na,h,kw):
  if not na: b=openen(h,kw);return (b,('19 pt., evenwichtig, zonder 4 krt. ♦ en zonder 5 krt. hoog: 2SA.' if b=='2SA' and h.p==19 else owhy(b,kw)(h))) if b else None
  e=Q.get(na)
  if not e or not e[0](h) or openhand(na,h): return None
  g=[r for r in e[1] if r[1](h)]
  if len({r[0] for r in g})!=1: return None
  k=afs(na+' > '+g[0][0])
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
def lijn(H,kw,langs=None,start=''):   # langs: verzamelt elk bod dat voorkomt, ook als de bieding later vastloopt. start: de opening van de tegenpartij
  na=start
  for i in range(14):
    r=bod(na,H[i%2],kw)
    if not r or na==start and r[0]=='pas': return None
    na=(na+' > ' if na else '')+r[0]
    if langs is not None: langs.add(na)
    if r[0]=='pas': return na
# Zelfde code als code() in app.js. De app deelt geen spel met een afspraak die sinds het bouwen is veranderd.
def merk(k):
  r=SYS.get(afs(k))
  if not r: return ''
  x=2166136261
  for c in f"{r['pt']}|{r['tekst']}|{r.get('verd') or ''}": x=((x^ord(c))*16777619)&0xffffffff
  x^=x>>15;u=''
  for _ in range(3): u+='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_'[x%64];x//=64
  return u
def proef(n):   # willekeurige spellen: hoe vaak opent onze kant, en hoe vaak kan het biedboek de bieding helemaal afmaken?
  L={};open_=0;langs=set()
  for _ in range(n):
    c=random.sample(DECK,26);H=[hand(c[:13]),hand(c[13:])];b=bod('',H[0],0);open_+=bool(b and b[0]!='pas');l=lijn(H,0,langs)
    if l: L[l]=L.get(l,0)+1
  return L,open_,langs
def proefzij(n):   # hetzelfde als zij openen, met evenveel spellen per opening
  L={};langs=set()
  for z in OPENT:
    for _ in range(n//len(OPENT)):
      c=random.sample(DECK,26);l=lijn([hand(c[:13]),hand(c[13:])],0,langs,z)
      if l: L[l]=L.get(l,0)+1
  return L,langs
if __name__=='__main__':
  n=next((int(a) for a in sys.argv[1:] if a.isdigit()),60000);L,o,_=proef(n)
  print(f'{n} willekeurige spellen: onze kant opent {o} keer, het biedboek maakt {sum(L.values())} biedingen af, {len(L)} verschillende')
  Z,_=proefzij(n);print(f'zij openen, {n} spellen: het biedboek maakt {sum(Z.values())} biedingen af, {len(Z)} verschillende')
  if '-v' in sys.argv: print('\n'.join(f'{k} {l}' for l,k in sorted([*L.items(),*Z.items()],key=lambda x:-x[1])))
