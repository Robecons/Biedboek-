# Extra oefenvragen waarbij de tegenpartij tussenbiedt (lijst _tb in vragen.json), bovenop die uit bank.py.
# Alleen afspraken die in het biedboek staan. Een eigen bestand met een eigen startgetal: zo blijven alle andere vragen en hun sleutels gelijk.
# 'als' bij een vraag: de afspraak staat bij dat biedverloop zonder tussenbod (system on, of steun met fit).
# 'cv' bij een vraag: de vraag telt ook mee bij het oefenen van die conventie.
import json,random,re
import bank
from bank import P,pos,maak,openhand,Hd,REC,HP,SU,deal,kc,O,idx
random.seed(20261226)
ALS={};CV={}
F4=lambda h,s:h.n(s)
# ---------- system on: dezelfde antwoorden als zonder doublet
def systemon(o,extra=lambda h:True):
  pre,rs=P[o][0],P[o][1];z='Na hun doublet blijven de gewone antwoorden gelden. '
  P[f'{o} > (dbl)']=(lambda h:pre(h) and extra(h),tuple((b,f,(lambda h,w=w:z+(w(h) if callable(w) else w))) for b,f,w in rs));ALS[f'{o} > (dbl)']=o
for o in('1♣','1♦','1♥','1♠'): systemon(o)
# Met 8-9 pt. kan het na 1SA - (dbl) ook redoublet zijn: niet als vraag
systemon('1SA',lambda h:h.p not in(8,9) and not openhand('1SA',h))
P['1SA > (dbl)']=(P['1SA > (dbl)'][0],tuple(r for r in P['1SA > (dbl)'][1] if r[1] is not None))
CV['1SA > (dbl)']={'2♣':'stayman','2♦':'jacoby','2♥':'jacoby','2♠':'minor','2SA':'minor','3♣':'niemeijer'}
CV['1♣ > (dbl)']={'1♦':'walsh','1♥':'walsh','1♠':'walsh','2♣':'inverted','3♣':'inverted'}
CV['1♦ > (dbl)']={'2♦':'inverted','3♦':'inverted'}
for M in '♥♠': CV[f'1{M} > (dbl)']={'2'+M:'major','3'+M:'major','4'+M:'major','2♣':'relay','2♦':'relay'}
# ---------- volgbod na 1♥/1♠
for o,X in(('♥','♠'),('♥','♣'),('♥','♦'),('♠','♣'),('♠','♦'),('♠','♥')):
  lv='1' if (o,X)==('♥','♠') else '2';na=f'1{o} > ({lv}{X})';u=O[o] if O[o]!=X else None
  vrij=[s for s in '♣♦♥♠' if s not in(o,X)]
  los5=lambda h,vrij=vrij:[s for s in vrij if h.n(s)>=5]
  geen=lambda h,o=o,u=u,los5=los5:h.n(o)<3 and not los5(h) and (not u or h.n(u)<4) and (u or not h.C==h.D==4)
  L=[('pas',lambda h,geen=geen,top=5 if lv=='1' else 10:geen(h) and h.p<=top,'Geen fit, geen eigen kleur die je mag bieden en geen hand voor een doublet: passen.')]
  if u: L.append(('dbl',lambda h,o=o,u=u,los5=los5:h.n(o)<3 and h.n(u)==4 and not los5(h) and 6<=h.p<=10,f'4 krt. {u} en 6+ pt.: negatief doublet.'))
  else: L.append(('dbl',lambda h,o=o,X=X:h.n(o)<3 and h.C==h.D==4 and h.nost(X) and 6<=h.p<=10,'4 krt. ♣ en 4 krt. ♦ met 6+ pt.: doublet.'))
  if lv=='1': L.append(('1SA',lambda h,geen=geen:geen(h) and 6<=h.p<=10,'6-10 pt. en geen fit. Dekking in ♠ hoeft niet.'))
  L+=[('2SA',lambda h,geen=geen,X=X:geen(h) and h.bal and h.st(X) and 11<=h.p<=12,f'11-12 pt., geen fit en dekking in {X}.'),
      ('3SA',lambda h,geen=geen,X=X:geen(h) and h.bal and h.st(X) and 13<=h.p<=15,f'13-15 pt., geen fit en dekking in {X}.')]
  for r in [r for (n,b),r in REC.items() if n==na and re.fullmatch('[23][♣♦♥♠]',b) and b[1] not in(o,X)]:
    s=r['bod'][1];a,b=(8,11);assert r['pt']=='8-11',r;later=(na,r['bod']) in bank.LATER   # tot 28 december 2026: 10+ pt.
    L.append((r['bod'],lambda h,s=s,o=o,u=u,a=a,b=b,los5=los5,later=later:h.n(o)<3 and los5(h)==[s] and h.n(s)==5 and (not u or s==u or h.n(u)<4) and (10 if later and not bank.DEC28 else a)<=h.p<=(15 if later and not bank.DEC28 else b),f'5 krt. {s} en {r["pt"]} pt., geen fit in {o}.'))
  # met fit de gewone antwoorden; de steunvragen na 1♠ - (2♥) staan in steunharten(), met een eigen startgetal
  if (o,X)!=('♠','♥'):
    z='Met fit gelden de gewone antwoorden. '
    L+=[('2'+o,lambda h,o=o:h.n(o)>=3 and 6<=h.p<=10,z+f'3+ krt. {o} en 6-10 pt.: de enkele verhoging.'),
        ('3'+o,lambda h,o=o:h.n(o)>=4 and h.p<=5,z+f'4+ krt. {o} en 0-5 pt.: preëmptief.'),
        ('4'+o,lambda h,o=o:h.n(o)>=3 and 13<=h.p<=15 or h.n(o)>=4 and 11<=h.p<=12,z+f'Genoeg kracht en steun in {o}: direct de manche.')]
    ALS[na]='1'+o;CV[na]={f'{n}{o}':'major' for n in '234'}
  pos(na,lambda h,X=X:max(h.l)<=6 and h.n(X)<=4,*L)
# ---------- zij volgen met 1SA
for o in '♣♦♥♠':
  fit=lambda h,o=o:h.n(o)>={'♣':5,'♦':4,'♥':3,'♠':3}[o];r=[s for s in '♣♦♥♠' if s!=o]
  v5=lambda h,r=r:[s for s in r if h.n(s)>=5]
  pos(f'1{o} > (1SA)',lambda h,fit=fit:not fit(h) and max(h.l)<=6,
   ('pas',lambda h,v5=v5:h.p<=10 and (not v5(h) or h.p<=6),'0-10 pt. en geen 5 krt. met 8-11 pt.: passen.'),
   ('dbl',lambda h,v5=v5:11<=h.p<=12 and not v5(h),'11-12 pt.: doublet voor straf.'),
   *[('2'+s,lambda h,s=s,v5=v5:v5(h)==[s] and h.n(s)==5 and 8<=h.p<=10,f'5 krt. {s} en 8-11 pt.') for s in r])
# ---------- Lebensohl na 1SA - (2♣)
v5=lambda h:[s for s in '♦♥♠' if h.n(s)>=5]
no=lambda h:not v5(h) and h.S<4 and h.H<4 and h.C<5
pos('1SA > (2♣)',lambda h:max(h.l)<=6,
 *[('2'+s,lambda h,s=s:h.p<=7 and v5(h)==[s],f'Zwak met 5+ krt. {s}, en die kan nog op 2-niveau.') for s in '♦♥♠'],
 ('dbl',lambda h:h.p==9 and not v5(h) and h.C>=3,'9 pt. en lengte in ♣: strafdoublet.'),
 ('2SA',lambda h:10<=h.p<=14 and no(h) and h.nost('♣'),'Manchekracht zónder ♣-stop: eerst 2SA, daarna 3SA.'),
 ('3SA',lambda h:10<=h.p<=14 and no(h) and h.st('♣'),'Manchekracht mét ♣-stop: direct 3SA.'),
 ('3♣',lambda h:10<=h.p<=14 and not v5(h) and max(h.S,h.H)==4 and h.C<5,'Manchekracht en een vierkaart hoog: hun kleur bieden is Stayman.'),
 *[('3'+s,lambda h,s=s:10<=h.p<=14 and v5(h)==[s] and all(h.n(M)<4 for M in '♥♠' if M!=s),f'5+ krt. {s} en 10+ pt.: direct op 3-niveau is mancheforcing.') for s in '♦♥♠'])
CV['1SA > (2♣)']=dict.fromkeys(['2♦','2♥','2♠','dbl','2SA','3SA','3♣','3♦','3♥','3♠'],'leb1sa')
# ---------- Lebensohl na 1 in een kleur: het vervolg na 2SA - 3♣
for op,X in(('♣','♥'),('♣','♠'),('♦','♥'),('♦','♠'),('♥','♠')):
  na=f'1{op} > (2{X}) > 2SA > 3♣';nw=[s for s in '♣♦♥♠' if s not in(op,X)]
  fit=lambda h,op=op:h.n(op)>={'♣':5,'♦':4,'♥':3}[op];l5=lambda h,nw=nw:[s for s in nw if h.n(s)>=5]
  um=[M for M in '♥♠' if M not in(op,X)]
  L=[('3SA',lambda h,X=X,fit=fit,l5=l5,um=um:12<=h.p<=15 and h.bal and h.nost(X) and h.n(X)<5 and not fit(h) and not l5(h) and all(h.n(M)<4 for M in um),f'Via 2SA toont 3SA: 12+ pt. zónder {X}-stopper.'),
     ('pas',lambda h,op=op,fit=fit:h.p<=5 and h.C>=6 and (op=='♣' or not fit(h)),'Zwak met ♣: je bent waar je wilt zijn.')]
  for b in[b for n,b in REC if n==na and b not in('pas','3SA')]:
    s=b[1]
    if s==op: L.append((b,lambda h,fit=fit,l5=l5,um=um:6<=h.p<=11 and fit(h) and not l5(h) and all(h.n(M)<4 for M in um),f'Steun in {op} en 6-11 pt.: via 2SA.'))
    else: L.append((b,lambda h,s=s,fit=fit,l5=l5:6<=h.p<=11 and l5(h)==[s] and not fit(h),f'5+ krt. {s} en 6-11 pt.: via 2SA, want op 2-niveau kon het niet meer.'))
  pos(na,lambda h:max(h.l)<=7,*L);CV[na]={b:'leb1k' for b in[r[0] for r in L]}
# ---------- onze 2♣, zij volgen
pos('2♣ > (2♦)',lambda h:sum(x>=5 for x in h.l)<=1 and h.p<=19 and h.D<5,
 ('pas',lambda h:h.p<=13 and h.S==h.H and h.C<6,'Geen voorkeur tussen ♥ en ♠, en minder dan 15 pt.: passen.'),
 ('2♥',lambda h:h.p<=13 and h.H>=3 and h.H>h.S,'Voorkeur voor ♥, met minstens 3 kaarten.'),('2♠',lambda h:h.p<=13 and h.S>=3 and h.S>h.H,'Voorkeur voor ♠, met minstens 3 kaarten.'),
 ('2SA',lambda h:h.p>=15,'15+ pt.: vragen naar verdeling en kracht. Hun volgbod verandert dat niet.'),('3♣',lambda h:h.p<=13 and h.C>=6 and max(h.S,h.H)<3,'6 krt. ♣ en geen steun: om te spelen.'))
ALS['2♣ > (2♦)']='2♣';CV['2♣ > (2♦)']=dict.fromkeys(['pas','2♥','2♠','2SA','3♣'],'tweeklaver')
# ---------- openaar na 1♣ - 1♦ en een volgbod
sa=lambda h:14<=h.p<=17 and(h.bal or bank.RONDE2 and bank.zes(h))
for X in '♥♠':
  u=O[X];k5=lambda h:h.C==5 and h.D<4;toon='1♠' if X=='♥' else 'dbl'
  pos(f'1♣ > 1♦ > (1{X})',lambda h,X=X:h.p>=12 and h.C>=2 and h.C>=h.D and max(h.S,h.H)<=4 and h.n(X)<4 and not sa(h) and max(h.l)<=6,
   ('pas',lambda h,X=X,u=u:h.bal and h.p<=13 and h.nost(X) and h.n(u)<4 and h.D<4,f'Evenwichtig minimum zonder dekking in {X}: passen.'),
   (toon,lambda h,u=u,k5=k5:h.n(u)==4 and k5(h) and h.p<=14,f'5 krt. ♣ en 4 krt. {u} met 11-14 pt.'),
   ('1SA',lambda h,X=X,u=u:h.bal and h.p<=13 and h.st(X) and h.n(u)<4 and h.D<4,f'Evenwichtig minimum met dekking in {X}.'),
   ('2♣',lambda h,u=u:h.C==6 and h.p<=14 and h.n(u)<4 and h.D<4,'6 krt. ♣ en 11-14 pt.'),
   ('2♦',lambda h,u=u:h.C==5 and h.D==4 and 13<=h.p<=17 and h.n(u)<4,'5 krt. ♣ en 4 krt. ♦ met 13-17 pt.'),
   ('2'+u,lambda h,u=u,k5=k5:h.n(u)==4 and k5(h) and 15<=h.p<=17 and min(h.l)==1,f'5 krt. ♣ en 4 krt. {u} met 15-17 pt. en een singleton.'),
   ('2SA',lambda h:h.bal and 18<=h.p<=19,'18-19 pt. en evenwichtig.'),
   ('3♣',lambda h,u=u:h.C==6 and 15<=h.p<=17 and h.n(u)<4 and h.D<4,'6 krt. ♣ en 15-17 pt.'))
# ---------- openaar als zij heropenen met een doublet
for o in '♣♦♥♠':
  hi=[s for s in '♥♠' if idx(s)>idx(o)]+(['♦'] if o=='♣' else []);lo=[s for s in '♣♦♥' if idx(s)<idx(o)];lang=5 if o in '♥♠' else 4
  bij=lambda h,o=o:[s for s in '♣♦♥♠' if s!=o and h.n(s)>=4]
  L=[('pas',lambda h,o=o,bij=bij:h.p<=13 and h.n(o)<6 and not bij(h),'11-14 pt., geen tweede kleur en geen 6 krt.: passen.'),
     ('rdbl',lambda h:18<=h.p<=19 and not h.bal,'18-19 pt. en een onevenwichtige hand: redoublet.'),
     ('1SA',lambda h:18<=h.p<=19 and h.bal,'18-19 pt. en evenwichtig.'),
     ('2'+o,lambda h,o=o,bij=bij:h.p<=14 and h.n(o)==6 and not bij(h),f'6 krt. {o} en geen tweede kleur, met een minimum.')]
  L+=[('1'+s,lambda h,s=s,bij=bij:h.p<=14 and bij(h)==[s],f'4 krt. {s} en 11-14 pt.: die kan nog op 1-niveau.') for s in hi]
  L+=[('2'+s,lambda h,s=s,o=o,bij=bij:h.p<=16 and bij(h)==[s] and h.n(o)==5,f'5 krt. {o} en 4 krt. {s} met 11-17 pt.') for s in lo]
  pos(f'1{o} > pas-pas-(dbl)',lambda h,o=o,lang=lang:h.p>=12 and h.n(o)>=lang and h.n(o)==max(h.l) and h.l.count(h.n(o))==1 and not sa(h) and max(h.S if o!='♠' else 0,h.H if o!='♥' else 0)<=4,*L)
NIEUW=[na for na in P if na in ALS or na in CV or re.fullmatch(r'1[♥♠] > \((1♠|2[♣♦♥])\)|1. > \(1SA\)|1♣ > 1♦ > \(1.\)|1. > pas-pas-\(dbl\)',na)]
def maaklijst(n=4,alleen={}):
  out=[];leeg=[]
  for na in NIEUW:
    seen=set()
    for b in alleen.get(na) or dict.fromkeys(r[0] for r in P[na][1]):
      ix=[i for i,r in enumerate(P[na][1]) if r[0]==b];k=tel=0
      while tel<n and ix:
        q=maak(na,ix[k%len(ix)],seen,150000)
        if not q: ix.pop(k%len(ix));continue
        k+=1;tel+=1;r=REC.get((na,b));a=ALS.get(na)
        if not r and a: r=REC.get((a,b));q['als']=a
        assert r or b=='pas',('geen afspraak',na,b)
        if r:
          assert not r.get('voorstel') and not r.get('vraag') and not (r.get('vs') or {}).get('pt'),('open',na,b)
          p=sum(HP.get(x,0) for s in q['h'] for x in s);m=re.match(r'(\d+)(?:-(\d+)|(\+))?$',r['pt'] or '')
          # 4♥/4♠ mag ook met 4+ krt. steun en 11-12 pt.
          assert not m or (na,b) in bank.LATER or a and b[0]=='4' or int(m[1])<=p<=int(m[2] or(99 if m[3] else m[1])),('buiten',na,b,p,r['pt'],q['h'])
        if 'pas-pas' in na: q['bij']='Jij bent de openaar.'
        if CV.get(na,{}).get(b): q['cv']=CV[na][b]
        assert b in q['o'] and len(set(q['o']))==len(q['o'])>=3
        out.append(q)
      if not tel: leeg.append((na,b))
  print(len(out),'vragen met tussenbod erbij; zonder vraag:',leeg);return out
# ---------- steun voor 1♣/1♦ na een volgbod op 1-niveau. Met een eigen startgetal, zodat de vragen hierboven gelijk blijven
def steunlaag():
  global NIEUW
  random.seed(20261227);NIEUW=[];doel={}
  for m,X in(('♣','♦'),('♣','♥'),('♣','♠'),('♦','♥'),('♦','♠')):
    na=f'1{m} > (1{X})';oud,rs=P[na][0],P[na][1];n=5 if m=='♣' else 4;an=[s for s in '♣♦♥♠' if s not in(m,X)]
    fit=lambda h,m=m,X=X,n=n,an=an:n<=h.n(m)<=6 and h.nost(X) and h.n(X)<5 and all(h.n(s)<(4 if s in '♥♠' else 5) for s in an)
    P[na]=(lambda h,oud=oud,fit=fit:oud(h) or fit(h),tuple(rs)+(
      ('2'+m,lambda h,fit=fit:fit(h) and 6<=h.p<=10,f'Steun in {m} en 6-10 pt.: de enkele verhoging. Na een volgbod gelden inverted minors niet.'),
      ('3'+m,lambda h,fit=fit:fit(h) and 11<=h.p<=12,f'Steun in {m} en 11-12 pt.: de sprong. Na een volgbod gelden inverted minors niet.')))
    CV[na]={'2'+m:'inverted','3'+m:'inverted'};NIEUW.append(na);doel[na]=('2'+m,'3'+m)
  return maaklijst(6,doel)
# 1SA na een volgbod op 1-niveau: dekking hoeft niet. Weer een eigen startgetal
def sazonder():
  global NIEUW
  random.seed(20261228);NIEUW=[];doel={}
  for m,X in(('♣','♦'),('♣','♥'),('♣','♠'),('♦','♥'),('♦','♠')):
    na=f'1{m} > (1{X})';oud,rs=P[na][0],P[na][1];an=[s for s in '♣♦♥♠' if s not in(m,X)];n=5 if m=='♣' else 4
    f=lambda h,m=m,X=X,n=n,an=an:6<=h.p<=10 and h.bal and h.n(m)<n and h.n(X)<5 and all(h.n(s)<(4 if s in '♥♠' else 5) for s in an)
    w=lambda h,X=X:f'6-10 pt., geen fit en geen vierkaart hoog om te bieden: 1SA. '+(f'Je hebt geen dekking in {X}, maar dat hoeft ook niet.' if h.nost(X) else f'Dekking in {X} hoeft niet.')
    P[na]=(lambda h,oud=oud,f=f:oud(h) or f(h),tuple(rs)+(('1SA',lambda h,f=f,X=X:f(h) and h.nost(X),w),('1SA',lambda h,f=f,X=X:f(h) and not h.nost(X),w)));NIEUW.append(na);doel[na]=('1SA',)
  return maaklijst(8,doel)
# hun kleur bieden: 11-12 pt. met precies 3 krt. steun voor 1♥/1♠.
def huncue():
  global NIEUW
  random.seed(20261229);NIEUW=[];doel={}
  for o,X in(('♥','♠'),('♥','♣'),('♥','♦'),('♠','♣'),('♠','♦')):
    na=f'1{o} > ({"1" if X=="♠" else "2"}{X})';b=f'{"2" if X=="♠" else "3"}{X}';oud,rs=P[na][0],P[na][1];an=[s for s in '♣♦♥♠' if s not in(o,X)]
    f=lambda h,o=o,X=X,an=an:h.n(o)==3 and 11<=h.p<=12 and h.n(X)<=4 and all(h.n(s)<(4 if s in '♥♠' else 5) for s in an)
    P[na]=(lambda h,oud=oud,f=f:oud(h) or f(h),tuple(rs)+((b,f,f'3 krt. {o} en 11-12 pt.: hun kleur bieden is de uitnodiging. 3{o} zou zwak zijn, 0-5 pt.'),))
    CV[na]={b:'major'};NIEUW.append(na);doel[na]=(b,)
  return maaklijst(6,doel)
# steun na 1♠ - (2♥): ook daar system on
def steunharten():
  global NIEUW
  random.seed(20261230);na='1♠ > (2♥)';oud,rs=P[na][0],P[na][1];NIEUW=[na];z='Met fit gelden de gewone antwoorden. '
  L=(('2♠',lambda h:h.S>=3 and 6<=h.p<=10,z+'3+ krt. ♠ en 6-10 pt.: de enkele verhoging.'),
     ('3♠',lambda h:h.S>=4 and h.p<=5,z+'4+ krt. ♠ en 0-5 pt.: preëmptief.'),
     ('4♠',lambda h:h.S>=3 and 13<=h.p<=15 or h.S>=4 and 11<=h.p<=12,z+'Genoeg kracht en steun in ♠: direct de manche.'),
     ('3♥',lambda h:h.S==3 and 11<=h.p<=12 and h.C<5 and h.D<5,'3 krt. ♠ en 11-12 pt.: hun kleur bieden is de uitnodiging. 3♠ zou zwak zijn, 0-5 pt.'))
  P[na]=(oud,tuple(rs)+L);ALS[na]='1♠';CV[na]={b:'major' for b,_,_ in L}
  return maaklijst(6,{na:[b for b,_,_ in L]})
# RKC met een tussenbod: DOPI en ROPI. Alleen handen met 0, 1, 3 of 4 keycards; daarboven gelden de gewone stappen
def dopi():
  L=[];seen=set();doel=['dbl','pas','rdbl','pas']*5
  while len(L)<16:
    i=len(L);h=deal();t='♠♥'[i//4%2];n=kc(h,t);x='dbl' if i%4>1 else '5♦' if t=='♠' and i%8<4 else '5♣'
    b=('rdbl' if x=='dbl' else 'dbl') if n in(0,3) else 'pas' if n in(1,4) else None
    if h.n(t)<4 or not 8<=h.p<=20 or b!=doel[i] or tuple(h.h) in seen: continue
    seen.add(tuple(h.h));a=doel[i] if doel[i]!='pas' else ('rdbl' if x=='dbl' else 'dbl')
    L.append({'na':'','kop':'Wat bied je?','tekst':f'Troef is {t}. Partner vraagt met 4SA, en de tegenstander rechts van je {"doubleert" if x=="dbl" else "biedt "+x}.','h':h.h,'bod':b,'o':['pas',a]+(['5♣','5♦','5♥'] if x=='dbl' else ['5♥','5♠']),
     'waarom':f'{n} keycard{"" if n==1 else "s"}. Na een {"doublet" if x=="dbl" else "tussenbod"}: {"redoublet" if x=="dbl" else "doublet"} is 0 of 3, pas is 1 of 4.','tb':1,'cv':'rkc','vl':'dopi'})
  return L
if __name__=='__main__':
  U=json.load(open('vragen.json'));U.pop('_tb',None);sl=lambda q:q['na']+q.get('tekst','')+q['bod']+'.'.join(q.get('h') or []);had={sl(q) for l in U.values() for q in l}
  U['_tb']=[q for q in maaklijst()+dopi()+steunlaag()+sazonder()+huncue()+steunharten() if sl(q) not in had]
  json.dump(U,open('vragen.json','w'),ensure_ascii=False,separators=(',',':'))
