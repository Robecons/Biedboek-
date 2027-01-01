# Zij openen, wij bieden tussen: het vervolg na ons eerste bod.
# Regels voor de extra oefenvragen (lijst _zij in vragen.json, met een eigen startgetal) en voor "Hele bieding met partner" (partij.py).
# Alleen afspraken uit het biedboek. Wat daar ontbreekt, staat in LEESMIJ.md onder "Zij openen, wij bieden tussen".
import json,random,re
import bank
from bank import P,ANY,O,HP,Hd,idx,maak
KL='♣♦♥♠'
# Biedt het biedboek een omschrijving in plaats van een bod ("zonder sprong"), dan staat hier per echt bod om welke afspraak het gaat
ALIAS={}
ZQ={}   # biedverloop -> (voorwaarde, [(bod, wanneer, waarom)]), met echte biedingen
def zet(na,pre,*rs): assert na not in ZQ,na;ZQ[na]=(pre,list(rs),None)
def pas(na,w,pre=ANY): zet(na,pre,('pas',ANY,w))
MUID=4   # zoveel krt. steun vraagt 3♥/3♠ na onze Muiderberg; bij het trekken van de oefenvragen nog 3, zie verbeter()
SUL=[f'(1{s})' for s in KL]+['(1SA sterk)','(2♦ zwak)','(2♥)','(2♠)']   # openingen waarna we samen verder kunnen bieden
for z in SUL: ZQ[z]=(P[z][0],list(P[z][1]),None)
laag=lambda x,s:f'{1 if idx(x)>idx(s) else 2}{x}'   # laagste bod in x na een opening van 1 in s
VRAAG=[]   # (biedverloop, conventie waar de vraag bij meetelt)
# ---------- informatiedoublet: 0-7 pt. zonder sprong, daarna is een gewone doubleur klaar
for s in KL:
  na=f'(1{s}) > dbl';A=[x for x in KL if x!=s]
  lang=lambda h,x,A=A:h.n(x)>=4 and all(h.n(y)<h.n(x) for y in A if y!=x)
  zet(na,lambda h,s=s:h.n(s)<5 and max(h.l)<=5,*[(laag(x,s),lambda h,x=x,lang=lang:h.p<=7 and lang(h,x),f'0-7 pt. en {x} is je langste kleur: je moet bieden, maar zonder sprong.') for x in A])
  for x in A:
    l=laag(x,s);ALIAS[f'{na} > {l}']=f'{na} > zonder sprong';ALIAS[f'{na} > {int(l[0])+1}{x}']=f'{na} > met sprong'
    pas(f'{na} > {l}','Partner heeft hooguit 7 pt. en jij een gewoon doublet: passen.',lambda h:h.p<=15)
  ALIAS[f'{na} > 2{s}']=f'{na} > cuebid'
# ---------- partner na ons volgbod op 1-niveau
for s in KL:
  for y in KL:
    if idx(y)<=idx(s): continue
    na=f'(1{s}) > 1{y}';vrij=[x for x in KL if x not in(s,y)];v5=lambda h,vrij=vrij:[x for x in vrij if h.n(x)>=5]
    niets=('pas',lambda h,y=y:h.p<=7 and h.n(y)<=3,'0-7 pt.: alle antwoorden op een volgbod beginnen bij 8 pt., dus passen.')
    P[na]=(lambda h:max(h.l)<=6,(niets,
     ('steun',lambda h,y=y,v5=v5:8<=h.p<=11 and h.n(y)>=3 and not v5(h),f'Steun in {y} en 8-11 pt.: partners kleur verhogen. Dat is een uitnodiging.'),
     ('nieuwe kleur',lambda h,y=y,v5=v5:8<=h.p<=11 and h.n(y)<=1 and len(v5(h))==1,f'8-11 pt., geen steun in {y} en een eigen 5+ krt.: die bied je.'),
     ('cuebid',lambda h:12<=h.p<=16,'12+ pt.: hun kleur bieden is mancheforcing.')))
    VRAAG.append((na,None));zet(na,P[na][0],niets)
    ALIAS[f'{na} > 2{y}']=f'{na} > steun';ALIAS[f'{na} > 2{s}']=f'{na} > cuebid'
    for x in vrij: ALIAS[f'{na} > {1 if idx(x)>idx(y) else 2}{x}']=f'{na} > nieuwe kleur'
# ---------- Raptor: partner kent één kleur
for s in KL:
  na=f'(1{s}) > 1SA';zwak=lambda h:h.p<=7
  if s in '♣♦':
    m='♦' if s=='♣' else '♣';weet=f'2{m}' if s=='♣' else '2♣'
    rs=[(weet,lambda h,m=m:h.p<=7 and h.n(m)>=3 and max(h.S,h.H)<=3,f'Partner heeft 5+ krt. {m} en jij steun: de bekende kleur bieden is om te spelen.'),
        ('2♥',lambda h,m=m:h.p<=7 and h.n(m)<=2 and min(h.S,h.H)>=4,'Je speelt liever in partners hoge kleur, en die ken je nog niet. 2♥: partner past met ♥ of verbetert naar 2♠.')]
    pas(f'{na} > {weet}','Partner kiest je bekende kleur om te spelen: passen.')
    zet(f'{na} > 2♥',ANY,('pas',lambda h:h.H==4 and h.S<4,'♥ is je hoge kleur: passen.'),('2♠',lambda h:h.S==4 and h.H<4,'♥ is niet je kleur, ♠ wel: verbeteren naar 2♠.'))
    pas(f'{na} > 2♥ > 2♠','Partner heeft nu zijn hoge kleur laten zien: passen.')
    onb='2♥'
  else:
    M=O[s];weet='2'+M
    rs=[(weet,lambda h,M=M:h.p<=7 and h.n(M)>=4,f'Partner heeft 4 krt. {M} en jij ook: de bekende kleur bieden is om te spelen.'),
        ('2♣',lambda h,M=M:h.p<=7 and h.n(M)<=2 and min(h.C,h.D)>=3,f'Geen steun in {M}, wel in allebei de lage kleuren. 2♣: partner past met ♣ of verbetert naar 2♦.')]
    pas(f'{na} > {weet}','Partner kiest je bekende kleur om te spelen: passen.')
    zet(f'{na} > 2♣',ANY,('pas',lambda h:h.C>=5 and h.D<5,'♣ is je lage kleur: passen.'),('2♦',lambda h:h.D>=5 and h.C<5,'♣ is niet je kleur, ♦ wel: verbeteren naar 2♦.'))
    pas(f'{na} > 2♣ > 2♦','Partner heeft nu zijn lage kleur laten zien: passen.')
    onb='2♣'
  zet(na,lambda h:max(h.l)<=6,*rs);ALIAS[f'{na} > {weet}']=f'{na} > bekende kleur';ALIAS[f'{na} > {onb}']=f'{na} > onbekende kleur';ALIAS[f'{na} > 2{s}']=f'{na} > cuebid'
  P[na]=(lambda h:max(h.l)<=6,tuple((ALIAS[f'{na} > {b}'].split(' > ')[-1],f,w) for b,f,w in rs));VRAAG.append((na,'raptor'))
# ---------- Multi Landy
na='(1SA sterk)'
zet(na+' > 2♣',lambda h:max(h.l)<=6,
 ('2♥',lambda h:h.p<=7 and h.H>=3 and h.H>h.S,'0-11 pt. en meer ♥ dan ♠: je voorkeur geven.'),('2♠',lambda h:h.p<=7 and h.S>=3 and h.S>h.H,'0-11 pt. en meer ♠ dan ♥: je voorkeur geven.'),
 ('2♦',lambda h:h.p<=7 and h.S==h.H,'Even lang in ♥ en ♠: met 2♦ vraag je partner naar zijn langste.'),
 ('3♥',lambda h:8<=h.p<=11 and h.H>=4 and h.H>h.S,'8-11 pt. met steun in ♥: uitnodigen.'),('3♠',lambda h:8<=h.p<=11 and h.S>=4 and h.S>h.H,'8-11 pt. met steun in ♠: uitnodigen.'))
zet(na+' > 2♣ > 2♦',ANY,('2♥',lambda h:h.H>h.S,'Partner vraagt naar je langste hoge kleur: ♥.'),('2♠',lambda h:h.S>h.H,'Partner vraagt naar je langste hoge kleur: ♠.'))
for M in '♥♠': pas(f'{na} > 2♣ > 2{M}',f'Partner kiest {M} en nodigt niet uit: passen.');pas(f'{na} > 2♣ > 2♦ > 2{M}','De langste hoge kleur is gevonden en jij bent zwak: passen.')
zet(na+' > 2♦',lambda h:max(h.l)<=6,
 ('2♥',lambda h:h.p<=7 or 8<=h.p<=11 and h.H<=2,lambda h:'2♥: partner past met ♥ of verbetert naar 2♠.'+(' Met 2♠ zou je kansen op de manche in ♥ beloven, en daar heb je geen steun.' if h.p>=8 else '')),
 ('2♠',lambda h:8<=h.p<=11 and h.H>=3 and h.S<=2,'Steun in ♥ en 8-11 pt.: heeft partner ♥, dan is er kans op de manche. Met ♠ past hij.'),
 ('2SA',lambda h:12<=h.p<=15,'12+ pt.: vragen naar kleur en kracht.'))
zet(na+' > 2♦ > 2♥',ANY,('pas',lambda h:h.H>=6,'♥ is je kleur: passen.'),('2♠',lambda h:h.S>=6,'♠ is je kleur: verbeteren naar 2♠.'))
pas(na+' > 2♦ > 2♥ > 2♠','Partner heeft ♠ en jij vroeg niet verder: passen.');zet(na+' > 2♦ > 2♠',ANY,('pas',lambda h:h.S>=6,'♠ is je kleur: passen.'))
for M in '♥♠':
  n=f'{na} > 2{M}'
  zet(n,lambda h:max(h.l)<=6,
   ('pas',lambda h,M=M:2<=h.n(M)<MUID and h.p<=9 or h.n(M)>=MUID and h.p<=5,lambda h,M=M:f'Voor 3{M} heb je een 4 krt. nodig: je speelt 2{M}.' if h.n(M)==3 and h.p>=6 else f'Te zwak om verder te gaan: je speelt 2{M}.'),
   ('3'+M,lambda h,M=M:h.n(M)>=MUID and 6<=h.p<=9,f'4+ krt. {M} en 6-9 pt.: verhogen.'),
   ('2SA',lambda h,M=M:h.n(M)<=2 and 10<=h.p<=14,'10+ pt.: vragen naar de lage kleur.'),
   ('3♣',lambda h,M=M:h.n(M)<=1 and min(h.C,h.D)>=3 and h.p<=9,f'Kort in {M} en wel steun in de lage kleuren. 3♣: partner past met ♣ of verbetert naar 3♦.'))
  zet(n+' > 3♣',ANY,('pas',lambda h:h.C>=4 and h.D<4,'♣ is je lage kleur: passen.'),('3♦',lambda h:h.D>=4 and h.C<4,'♦ is je lage kleur: verbeteren naar 3♦.'));pas(n+' > 3♣ > 3♦','Partner heeft nu zijn lage kleur laten zien: passen.')
zet(na+' > 2SA',lambda h:max(h.l)<=6 and h.p<=11,('3♣',lambda h:h.C>h.D,'Meer ♣ dan ♦: voorkeur voor ♣.'),('3♦',lambda h:h.D>h.C,'Meer ♦ dan ♣: voorkeur voor ♦.'))
for m in '♣♦': pas(f'{na} > 2SA > 3{m}',f'Partner kiest {m}: passen.')
for b in('2♣','2♦','2♥','2♠','2SA'): P[f'{na} > {b}']=(ZQ[f'{na} > {b}'][0],tuple(ZQ[f'{na} > {b}'][1]));VRAAG.append((f'{na} > {b}','landy'))
# ---------- na een zwakke 2 van hen
for X in '♦♥♠':
  z='(2♦ zwak)' if X=='♦' else f'(2{X})';na=z+' > dbl';rest=[x for x in KL if x!=X];sa=lambda h,X=X:12<=h.p<=15 and h.bal and h.nost(X) and max(h.S,h.H)<4
  zet(na,P[na][0],*P[na][1],('2SA',sa,'12+ pt. zónder dekking in hun kleur: eerst 2SA, daarna 3SA.'))
  for x in rest:
    if idx(x)>idx(X): pas(f'{na} > 2{x}','Partner heeft hooguit 7 pt. en jij een gewoon doublet: passen.',lambda h:h.p<=15)
  pas(na+' > 3SA','Partner kiest de manche: passen.')
  n=na+' > 2SA';zet(n,ANY,('3♣',ANY,'Verplicht: met zijn volgende bod vertelt partner welke hand hij heeft.'))
  lg=[x for x in rest if idx(x)<idx(X)];een4=lambda h,x,rest=rest:[y for y in rest if h.n(y)>=4]==[x]
  zet(n+' > 3♣',lambda h,X=X:h.n(X)<=4 and max(h.l)<=6,('pas',lambda h,een4=een4:h.p<=7 and een4(h,'♣'),'0-7 pt. en ♣ is je kleur: passen.'),*[('3'+x,lambda h,x=x,een4=een4:h.p<=7 and een4(h,x),f'0-7 pt. en {x} is je kleur: die bied je om te spelen.') for x in lg if x!='♣'],('3SA',sa,f'12+ pt. zónder dekking in {X}: via 2SA naar 3SA.'))
  for x in lg:
    if x!='♣': ALIAS[f'{n} > 3♣ > 3{x}']=n+' > 3♣ > beste kleur';pas(f'{n} > 3♣ > 3{x}','Partner is zwak en kiest zijn kleur om te spelen: passen.')
  pas(n+' > 3♣ > 3SA','Partner kiest de manche: passen.')
  v=ZQ[n+' > 3♣'];P[n+' > 3♣']=(v[0],tuple((ALIAS.get(f'{n} > 3♣ > {b}',b).split(' > ')[-1],f,w) for b,f,w in v[1]));VRAAG.append((n+' > 3♣','zwak2'))
  # partner na ons volgbod op 2-niveau
  for y in rest:
    if idx(y)<=idx(X): continue
    na=f'{z} > 2{y}';vrij=[x for x in KL if x not in(X,y)]
    goed=lambda h,vrij=vrij:[x for x in vrij if h.n(x)>=5]
    P[na]=(lambda h:max(h.l)<=6,(('pas',lambda h:h.p<=7,'0-7 pt.: passen.'),
     ('steun',lambda h,y=y,goed=goed:8<=h.p<=10 and h.n(y)>=3 and not goed(h),f'3+ krt. {y} en 8-11 pt.: verhogen als uitnodiging.'),
     ('nieuwe kleur',lambda h,y=y,goed=goed:8<=h.p<=11 and h.n(y)<=1 and len(goed(h))==1 and len(set(h.k(goed(h)[0]))&set('AHV'))>=2,f'8-11 pt., kort in {y} en een goede eigen 5+ krt.: die bied je.'),
     ('2SA',lambda h,X=X,y=y:11<=h.p<=13 and h.bal and h.st(X) and h.n(y)<=2 and max(h.l)<5,f'11-13 pt., evenwichtig en dekking in {X}: 2SA is een uitnodiging.'),
     ('cuebid',lambda h,X=X,y=y:12<=h.p<=16 and h.nost(X) and h.n(y)<=2 and max(h.l)<5,f'12+ pt. zonder dekking in {X}: hun kleur bieden is mancheforcing en vraagt om dekking.'),
     ('3SA',lambda h,X=X,y=y:14<=h.p<=15 and h.bal and h.st(X) and h.n(y)<=2 and max(h.l)<5,f'14-15 pt., evenwichtig en dekking in {X}: 3SA.')))
    VRAAG.append((na,'zwak2'));zet(na,P[na][0],*[r for r in P[na][1] if r[0] in('pas','2SA','3SA')]);pas(na+' > 3SA','Partner kiest de manche: passen.')
    ALIAS[f'{na} > 3{y}']=f'{na} > steun';ALIAS[f'{na} > 3{X}']=f'{na} > cuebid'
    for x in vrij: ALIAS[f'{na} > {2 if idx(x)>idx(y) else 3}{x}']=f'{na} > nieuwe kleur'
# ---------- hun handen: een gewone opening die daarna geloofwaardig past, en een partner die niets te melden heeft
def opent(z):
  t=z[1:3];s=z[2]
  if 'SA' in z: return lambda h:15<=h.p<=17 and h.bal and max(h.S,h.H)<5
  if t[0]=='2': return lambda h,s=s:6<=h.p<=10 and h.n(s)==6 and all(h.n(M)<4 for M in '♥♠' if M!=s)
  if s in '♥♠': return lambda h,s=s:12<=h.p<=15 and h.n(s)==5 and max(h.n(x) for x in '♠♥♦♣' if x!=s)<=4
  a='♦' if s=='♣' else '♣';return lambda h,s=s,a=a:12<=h.p<=14 and max(h.S,h.H)<5 and max(h.l)<=5 and h.n(s)>=(3 if s=='♣' else 4) and h.n(s)>h.n(a)
OPENT={z:opent(z) for z in SUL}
zstil=lambda h,z:h.p<=8 and max(h.l)<=5 and ('SA' in z or h.n(z[2])<=2)
# ---------- oefenvragen
if __name__=='__main__':
  from keuzes import stelsel
  import ronde3,ronde4,ronde6,ronde8;ronde4.toepassen=ronde3.toepassen;ronde8.toepassen=ronde6.toepassen   # de handen zijn getrokken vóór de vierde ronde; ronde4.py en ronde8.py verbeteren daarna wat niet meer klopt
  from partij import merk
  REC={(r["na"],r["bod"]):r for r in stelsel().values()}   # met de genomen keuzes, zoals de antwoorden op Landy
  import zij;zij.MUID=3   # partij.py haalt de regels als module op, en die staan dan in P
  random.seed(20261229);U=json.load(open('vragen.json'));U.pop('_zij',None);sl=lambda q:q['na']+q.get('tekst','')+q['bod']+'.'.join(q.get('h') or []);had={sl(q) for l in U.values() for q in l};uit=[]
  for na,cv in VRAAG:
    seen=set();n=6 if cv=='landy' else 5 if cv=='zwak2' else 4
    for b in dict.fromkeys(r[0] for r in P[na][1]):
      ix=[i for i,r in enumerate(P[na][1]) if r[0]==b];r=REC.get((na,b));assert r or b=='pas',('geen afspraak',na,b)
      for i in range(n):
        q=maak(na,ix[i%len(ix)],seen);assert q,('geen hand',na,b)
        p=Hd(q['h']).p;m=re.match(r'(\d+)(?:-(\d+)|(\+))?$',r['pt'] or '') if r else None
        assert not m or int(m[1])<=p<=int(m[2] or 99 if not m[3] else 99),('buiten',na,b,p,r['pt'])
        assert b in q['o'] and len(set(q['o']))==len(q['o'])>=2 and sl(q) not in had
        if b=='cuebid':   # maak() geeft hier de keuzes die bij een doublet horen
          o=[x for x in dict.fromkeys(r[0] for r in P[na][1]) if x!=b];random.shuffle(o);z=(q.get('anders') or {}).get('bod');o=[b]+([z] if z else [])+[x for x in o if x!=z]
          q['o']=sorted(o[:6],key=['pas','2SA','3SA','steun','nieuwe kleur','cuebid'].index)
        if cv: q['cv']=cv
        if r and (na,b) not in bank.REC: q['m']=merk(na+' > '+b)   # de afspraak komt uit een keuze: code van de tekst waar de vraag bij is gemaakt
        had.add(sl(q));uit.append(q)
  # 3♥/3♠ na Muiderberg vraagt een 4 krt. Achteraf verbeteren, zodat alle andere vragen gelijk blijven
  zij.MUID=4
  for q in uit:
    na=q['na']
    if na not in('(1SA sterk) > 2♥','(1SA sterk) > 2♠'): continue
    h=Hd(q['h']);b=bank.een(na,h);assert b in q['o'],q
    if b!=q['bod']: print('verbeterd:',na,q['h'],q['bod'],'wordt',b);q['m']=merk(na+' > '+b)
    w=next(w for x,f,w in P[na][1] if x==b and f(h));q.update(bod=b,waarom=w(h) if callable(w) else w);q.pop('anders',None);z=bank.anders(na,h,b)
    if z and z['bod'] in q['o']: q['anders']=z
  U['_zij']=uit;json.dump(U,open('vragen.json','w'),ensure_ascii=False,separators=(',',':'));print(len(uit),'vragen waarbij zij openen erbij')
