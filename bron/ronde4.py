# De besluiten van 29 december 2026 (vierde ronde): de lijst met 26 voorstellen, in één keer goedgekeurd. Werkt net als ronde1.py t/m ronde3.py:
# alle oudere vragen zijn dan al getrokken, toepassen() zet de nieuwe regels aan en alleen vragen die niet meer kloppen worden verbeterd.
# Herwaarderen geldt nu ook bij steun in ♣/♦, na Stayman en na een transfer met een 6 krt., en als zij tussenbieden.
import json,re,sys
import bank,besloten,ronde1,ronde3
import zij   # vult de regels in bank.P aan voor als zij openen
from bank import P,Hd,O,pos,hwd,hwdt,xt,no4
from ronde2 import nieuw
from ronde3 import voeg,tel
MUID=zij.MUID
def beperk(na,b,f):
  """de bestaande regels van bod b gelden alleen nog als f ook klopt; ook na hun doublet"""
  for n in(na,na+' > (dbl)'):
    if P.get(n): e=P[n];P[n]=(e[0],tuple((x,(lambda h,g=g:f(h) and g(h)) if x==b else g,u) for x,g,u in e[1]))+tuple(e[2:])
def tekst(na,b,oud,nw):
  e=P[na];n=sum(r[0]==b and isinstance(r[2],str) and oud in r[2] for r in e[1]);assert n,(na,b,oud)
  P[na]=(e[0],tuple((x,g,u.replace(oud,nw) if x==b and isinstance(u,str) else u) for x,g,u in e[1]))+tuple(e[2:])
def pre(na,f): e=P[na];P[na]=(f(e[0]),)+tuple(e[1:])
def w(t,M,n): return lambda h:hwdt(h,t,xt(h,M,n))
NM={'♣':5,'♦':4}   # zoveel kaarten heb je nodig om partners 1♣/1♦ te steunen
def tm(m):
  """punten na herwaardering met steun voor 1♣/1♦; bij ♣ kan openaar er 2 of 3 hebben, en dan moet dat niets uitmaken"""
  def f(h):
    a=tel(h,m,2 if m=='♣' else 4);b=tel(h,m,3) if m=='♣' else a
    vak=lambda t:0 if t<=5 else 1 if t<=10 else 2 if t<=12 else 3
    return a if vak(a)==vak(b) else -1
  return f
def toepassen():
  """zet alle besluiten aan, ook voor partij.py; na derde() uit besloten.py"""
  if bank.RONDE4: return
  if not bank.RONDE3: ronde3.toepassen()
  bank.RONDE4=True
  for M in '♥♠':
    o=O[M];T=lambda h,M=M:tel(h,M,5)
    # 1. de sprong naar 3 is 0-5 pt. na herwaardering
    f3=lambda h,M=M,T=T:h.n(M)>=4 and T(h)<=5;t3=f'4+ krt. {M} en 0-5 pt.: preëmptief.'
    nieuw('1'+M,'3'+M,(f3,w(t3,M,5)))
    for v in(('1♠','2♣','2♦') if M=='♥' else('2♣','2♦','2♥')): nieuw(f'1{M} > ({v})','3'+M,(f3,w('Met fit gelden de gewone antwoorden. '+t3,M,5)))
    # 11. met 20+ pt. eerst 2♣/2♦, daarna azen vragen
    for m,x in(('♣','♦'),('♦','♣')):
      voeg('1'+M,('2'+m,lambda h,M=M,m=m,x=x,o=o,T=T:h.n(M)>=3 and h.n(m)>=4 and h.n(x)<4 and h.n(o)<4 and T(h)>=20,w(f'Met steun en 20+ pt. bied je eerst 2{m}. Daarna vraag je azen met 4SA.',M,5)))
    # 4. steun voor openaars tweede kleur
    for s in [s for s in '♣♦♥' if s!=M]: voeg(f'1{M} > 1SA > 2{s}',('3'+s,lambda h,s=s:h.n(s)>=4 and h.p>=9,f'9-10 pt. en 4 krt. {s}: je nodigt uit met 3{s}.'))
  # 8. partner na de sprong van openaar naar 3
  for a,M in(('1♣','♥'),('1♣','♠'),('1♦','♥'),('1♦','♠'),('1♥','♠')):
    na=f'{a} > 1{M} > 3{M}';T=lambda h,M=M:tel(h,M,4);bank.HERW[na]=T
    pos(na,lambda h,a=a,M=M:bank.een(a,h)=='1'+M,('pas',lambda h,T=T:T(h)<=8,w('6-8 pt. is een minimum: passen.',M,4)),('4'+M,lambda h,T=T:T(h)>=9,w('Vanaf 9 pt. bied je de manche.',M,4)))
  for m in '♣♦':
    # 3. openaar met een 6 krt. ♣/♦ na 1♥, 1♠ en 1SA
    n=f'1{m} > 1♥ > 1♠ > 1SA';f=lambda h,m=m:h.n(m)<6
    beperk(n,'pas',f);beperk(n,'2SA',f)
    pre(n,lambda g,m=m:lambda h:g(h) or h.p>=12 and h.n(m)==6 and bank.een(f'1{m} > 1♥',h)=='1♠')
    voeg(n,('2'+m,lambda h,m=m:h.n(m)==6 and h.p<=14,f'6 krt. {m} en 11-14 pt.: 2{m}.'),('3'+m,lambda h,m=m:h.n(m)==6 and 15<=h.p<=17,f'6 krt. {m} en 15-17 pt.: 3{m} nodigt uit.'))
    # 5. steun in een lage kleur telt meteen mee
    T=tm(m);k='h.D<4' if m=='♣' else 'h.C<5';ok=(lambda h:h.D<4) if m=='♣' else(lambda h:h.C<5);st=lambda h,m=m:no4(h) and h.n(m)>=NM[m]
    beperk('1'+m,'1SA',lambda h,T=T,st=st:not st(h) or 6<=T(h)<=10)
    ex=lambda t,m=m:w(t,m,2 if m=='♣' else 4)
    nieuw('1'+m,'2'+m,(lambda h,T=T,st=st,ok=ok:st(h) and ok(h) and 11<=T(h)<=12,ex(f'{NM[m]}+ krt. {m} en 11-12 pt.: de enkele verhoging is de sterke.')))
    nieuw('1'+m,'3'+m,(lambda h,T=T,st=st:st(h) and 0<=T(h)<=5,ex(f'{NM[m]}+ krt. {m} en 0-5 pt.: de sprong is de zwakke.')))
    for n in('1'+m,f'1{m} > (dbl)'): bank.HERW[n]=lambda h,T=T,st=st:T(h) if st(h) and T(h)>=0 else h.p
    # 14. 5-5 met ♥ en de andere lage kleur
    x='♦' if m=='♣' else '♣'
    nieuw('1'+m,'1♥',(lambda h,x=x:h.H==h.n(x)==5 and h.p>=12,f'5-5 in ♥ en {x} met 12+ pt.: eerst 1♥. Daarna laat je {x} zien.'),houd=lambda u:True)
    # 22. 5SA na de sprong naar 2SA
    for M in '♥♠':
      n=f'1{m} > 1{M}'
      pos(n+' > 2SA > 5SA',lambda h,n=n:bank.een(n,h)=='2SA',('pas',lambda h:h.p==18,'18 pt. is een minimum: passen.'),('6SA',lambda h:h.p==19,'19 pt. is een maximum: 6SA.'))
  # 6. na Stayman en na een transfer met een 6 krt.
  for M in '♥♠':
    na='1SA > 2♣ > 2'+M;T=lambda h,M=M:tel(h,M,4);fit=lambda h,M=M:h.n(M)>=4
    beperk(na,'pas',lambda h,fit=fit:not fit(h))
    voeg(na,('pas',lambda h,T=T,fit=fit:fit(h) and T(h)<=7,w(f't/m 7 pt.: je speelt 2{M}.',M,4)))
    nieuw(na,'3'+M,(lambda h,T=T,fit=fit:fit(h) and 8<=T(h)<=9,w(f'Fit in {M} met 8-9 pt.: inviteren.',M,4)))
    voeg(na,('4'+M,lambda h,T=T,fit=fit:fit(h) and T(h)>=10,w(f'Fit in {M} en vanaf 10 pt.: de manche.',M,4)))
    bank.HERW[na]=lambda h,T=T,fit=fit:T(h) if fit(h) else h.p
    na=f"1SA > {'2♦' if M=='♥' else '2♥'} > 2{M}";T=lambda h,M=M:tel(h,M,2);zes=lambda h,M=M:h.n(M)==6
    pre(na,lambda g,M=M:lambda h:g(h) or h.p==15 and h.n(M)==5 and h.n(O[M])<4 and h.q[1]<5)
    beperk(na,'pas',lambda h,zes=zes:not zes(h));tekst(na,'3SA','10-14','10-15')
    voeg(na,('pas',lambda h,T=T,zes=zes:zes(h) and T(h)<=7,w('t/m 7 pt. was de transfer genoeg: je past.',M,2)))
    nieuw(na,'3'+M,(lambda h,T=T,zes=zes:zes(h) and 8<=T(h)<=9,w(f'6 krt. {M} en 8-9 pt.: inviteren in je eigen kleur.',M,2)))
    nieuw(na,'4'+M,(lambda h,T=T,zes=zes:zes(h) and T(h)>=10,w('Met een 6 krt. en vanaf 10 pt. bied je de manche: partner heeft minstens 2 kaarten mee.',M,2)))
    bank.HERW[na]=lambda h,T=T,zes=zes:T(h) if zes(h) else h.p
  na='1SA > 2♣ > 2♥ > 2♠';T=lambda h:tel(h,'♠',4)   # precies 16 pt. blijft weg: gewoon is dat geen duidelijk maximum
  nieuw(na,'pas',(lambda h,T=T:h.S==4 and T(h)<=15,w('4 krt. ♠ mee en hooguit 15 pt.: passen op de fit.','♠',4)))
  nieuw(na,'4♠',(lambda h,T=T:h.S==4 and T(h)>=17,w('4 krt. ♠ mee en vanaf 16 pt.: de manche in ♠.','♠',4)))
  bank.HERW[na]=lambda h,T=T:T(h) if h.S==4 else h.p
  # 7. steun na hun sprong naar 2 (Lebensohl)
  for na in [n for n in P if re.match(r'1[♣♦♥] > \(2[♦♥♠]\)$',n)]:
    o=na[1];X=na[7];b='3'+o
    if not P.get(na) or not any(r[0]==b and 'direct op 3-niveau' in str(r[2]) and 'Steun' in str(r[2]) for r in P[na][1]): continue
    T=(lambda h,o=o:tel(h,o,5)) if o in '♥♠' else tm(o);nn=5 if o in '♥♠' else 2 if o=='♣' else 4;mn=3 if o in '♥♠' else NM[o]
    nw=[s for s in '♣♦♥♠' if s not in(o,X)];um=[s for s in '♥♠' if s in nw]
    fit=lambda h,o=o,mn=mn,nw=nw:h.n(o)>=mn and all(h.n(s)<5 for s in nw);lf=lambda h,fit=fit,um=um:fit(h) and all(h.n(s)<4 for s in um)
    nieuw(na,b,(lambda h,T=T,fit=fit:fit(h) and 12<=T(h)<=17,w(f'Steun in {o} en 12+ pt.: direct op 3-niveau.',o,nn)))
    nieuw(na,'2SA',(lambda h,T=T,lf=lf:lf(h) and 6<=T(h)<=11,w(f'Steun in {o} en 6-11 pt.: via 2SA, daarna 3{o}.',o,nn)),houd=lambda u:not u.startswith('Steun in'))
    bank.HERW[na]=lambda h,T=T,mn=mn,o=o:T(h) if h.n(o)>=mn and T(h)>=0 else h.p
    if o!='♣':
      n=na+' > 2SA > 3♣';nieuw(n,b,(lambda h,T=T,lf=lf:lf(h) and 6<=T(h)<=11,w(f'Steun in {o} en 6-11 pt.: via 2SA.',o,nn)));bank.HERW[n]=bank.HERW[na]
  # 7. steun voor 1♣/1♦ na hun volgbod op 1-niveau; de regels voor 1SA en de steun stonden nog alleen in antw.py
  for m in '♣♦':
    for X in [x for x in '♦♥♠' if x!=m]:
      na=f'1{m} > (1{X})';T=tm(m);nn=2 if m=='♣' else 4;z=' Na een volgbod gelden inverted minors niet.'
      eigen=lambda h,m=m,X=X:any(h.n(s)>=(4 if s in '♥♠' else 5) for s in '♣♦♥♠' if s not in(m,X))
      st=lambda h,m=m,eigen=eigen:h.n(m)>=NM[m] and not eigen(h);sa=lambda h,m=m,X=X,eigen=eigen:h.n(m)<NM[m] and h.n(X)<5 and not eigen(h) and 6<=h.p<=10
      pre(na,lambda g,st=st,sa=sa:lambda h:g(h) or st(h) or sa(h))
      voeg(na,('2'+m,lambda h,T=T,st=st:st(h) and 6<=T(h)<=10,w(f'Steun in {m} en 6-10 pt.: de enkele verhoging.'+z,m,nn)),('3'+m,lambda h,T=T,st=st:st(h) and 11<=T(h)<=12,w(f'Steun in {m} en 11-12 pt.: de sprong.'+z,m,nn)),
       ('1SA',sa,lambda h,X=X:'6-10 pt., geen fit en geen vierkaart hoog om te bieden: 1SA. '+(f'Je hebt geen dekking in {X}, maar dat hoeft ook niet.' if h.nost(X) else f'Dekking in {X} hoeft niet.')))
      bank.HERW[na]=lambda h,T=T,st=st:T(h) if st(h) and T(h)>=0 else h.p
  for m in '♣♦':
    na=f'1{m} > 1♥ > (1♠)'
    for b,a,c in(('2♥',12,14),('3♥',15,17)): nieuw(na,b,(lambda h,a=a,c=c:h.H==4 and a<=hwd(h)<=c,w(f'4 krt. ♥ en {a}-{c} pt.: echte steun'+('.' if a==12 else ' met een sprong.'),'♥',4)))
    bank.HERW[na]=lambda h:hwd(h) if h.H==4 else h.p
  # 7. steun voor een volgbod van partner
  for na in [n for n in P if re.match(r'\(1[♣♦♥]\) > 1[♦♥♠]$',n)]:
    y=na[-1];T=lambda h,y=y:tel(h,y,5);vrij=[s for s in '♣♦♥♠' if s not in(y,na[2])];s3=lambda h,y=y:h.n(y)>=3
    beperk(na,'pas',lambda h,T=T,s3=s3:not s3(h) or T(h)<=7)
    nieuw(na,'steun',(lambda h,T=T,s3=s3,vrij=vrij:s3(h) and 8<=T(h)<=11 and all(h.n(x)<5 for x in vrij),w(f'Steun in {y} met 8-11 pt.: partners kleur verhogen. Dat is een uitnodiging.',y,5)))
    nieuw(na,'cuebid',(lambda h,s3=s3:not s3(h) and 12<=h.p<=16,'12+ pt.: hun kleur bieden is mancheforcing.'),(lambda h,T=T,s3=s3:s3(h) and 12<=T(h)<=17,w('Vanaf 12 pt. bied je hun kleur: mancheforcing.',y,5)))
    bank.HERW[na]=lambda h,T=T,s3=s3:T(h) if s3(h) else h.p
  for na in [n for n in P if re.match(r'\(2[♦♥][^)]*\) > 2[♥♠]$',n)]:
    y=na[-1];T=lambda h,y=y:tel(h,y,5);vrij=[s for s in '♣♦♥♠' if s not in(y,na[2])];s3=lambda h,y=y:h.n(y)>=3
    beperk(na,'pas',lambda h,T=T,s3=s3:not s3(h) or T(h)<=7)
    nieuw(na,'steun',(lambda h,T=T,s3=s3,vrij=vrij:s3(h) and 8<=T(h)<=11 and all(h.n(x)<5 for x in vrij),w(f'3+ krt. {y} met 8-11 pt.: verhogen als uitnodiging.',y,5)))
    bank.HERW[na]=lambda h,T=T,s3=s3:T(h) if s3(h) else h.p
  na='(1SA sterk) > 2♣'
  for M in '♥♠':
    o=O[M];T=lambda h,M=M:tel(h,M,4);S=lambda h,M=M,o=o:h.n(M)>=4 and h.n(M)>h.n(o)
    beperk(na,'2'+M,lambda h,T=T,S=S:not S(h) or T(h)<=7)
    nieuw(na,'3'+M,(lambda h,T=T,S=S:S(h) and 8<=T(h)<=11,w(f'Steun in {M} met 8-11 pt.: uitnodigen.',M,4)))
    n='(1SA sterk) > 2'+M;U=lambda h,M=M:tel(h,M,5);s4=lambda h,M=M:h.n(M)>=MUID
    beperk(n,'pas',lambda h,U=U,s4=s4:not s4(h) or U(h)<=5)
    nieuw(n,'3'+M,(lambda h,U=U,s4=s4:s4(h) and 6<=U(h)<=9,w(f'4+ krt. {M} en 6-9 pt.: verhogen.',M,5)))
    bank.HERW[n]=lambda h,U=U,s4=s4:U(h) if s4(h) else h.p
  bank.HERW[na]=lambda h:max(tel(h,'♥',4) if h.H>=4 and h.H>h.S else 0,tel(h,'♠',4) if h.S>=4 and h.S>h.H else 0) or h.p
  # 10. openaar na hun kleur als uitnodiging
  for M,vs in(('♥',('1♠','2♣','2♦')),('♠',('2♣','2♦','2♥'))):
    for v in vs:
      na=f'1{M} > ({v}) > {2 if v=="1♠" else 3}{v[1]}';T=lambda h,M=M:tel(h,M,3);bank.HERW[na]=T
      pos(na,lambda h,M=M:h.p>=10 and besloten.openen(h,0)=='1'+M,('3'+M,lambda h,T=T:T(h)<=13,w(f'12-13 pt. is een minimum: 3{M}.',M,3)),('4'+M,lambda h,T=T:T(h)>=14,w('Vanaf 14 pt. neem je de uitnodiging aan.',M,3)))
  # 16 en 17. openaar na 1♣ - 1♦
  n='1♣ > 1♦'
  nieuw(n,'2♣',(lambda h:h.C==6 and 11<=h.p<=14,'6 krt. ♣ en 11-14 pt.: 2♣. Met 15 pt. en een 6 krt. bied je 3♣.'),houd=lambda u:u.startswith('5 krt.'))
  for b in('3♣','3SA'): beperk(n,b,lambda h:no4(h) or h.p<=15)
  voeg(n,('2SA',lambda h:h.bal and 18<=h.p<=19,'Evenwichtig met 18-19 pt.: 2SA, mancheforcing.'))
  # 18. 3 krt. ♥ met een singleton na 1♦ - 1♥: steun, behalve met een 6 krt. ♦
  kort=lambda h:h.H==3 and min(h.l)<=1 and 12<=h.p<=14
  beperk('1♦ > 1♥','2♥',lambda h:h.H==4 or h.D<6);beperk('1♦ > 1♥','2♣',lambda h,kort=kort:not kort(h))
  # 19. openaar met 15-19 pt. en 3 krt. ♠ na 1♥ - 1♠: eerst de eigen kleur
  n='1♥ > 1♠'
  voeg(n,('3♥',lambda h:h.H==6 and h.S==3 and max(h.D,h.C)<4 and 15<=h.p<=17,'6 krt. ♥ en 15-17 pt.: 3♥. Met 3 krt. ♠ steun je later.'),
   *[('3'+m,lambda h,m=m:h.S==3 and h.n(m)>=4 and h.H==5 and 18<=h.p<=19,f'5 krt. ♥ en 4+ krt. {m} met 18-19 pt.: eerst je tweede kleur met een sprong. ♠ steun je later.') for m in '♣♦'])
  # 20. steun na 1♦ - 2♣
  voeg('1♦ > 2♣',('3♣',lambda h:h.C==4 and 12<=h.p<=14 and max(h.S,h.H)<4,'4 krt. ♣ en 12-14 pt.: 3♣, steun met een minimum.'))
  # 21. 6 krt. ♣ met sleminteresse na 2SA
  n='2SA > 3♠ > 4♣';k6=lambda h:h.C==6 and no4(h) and h.D<5
  pre(n,lambda g,k6=k6:lambda h:g(h) or k6(h) and 8<=h.p<=15)
  nieuw(n,'4♥',(lambda h,k6=k6:k6(h) and 8<=h.p<=10,'6 krt. ♣ en 8-10 pt.: 4♥ toont sleminteresse in ♣. Het zegt niets over ♥.'))
  voeg(n,('4SA',lambda h,k6=k6:k6(h) and h.p>=11,'6 krt. ♣ en 11+ pt.: je vraagt zelf azen met 4SA. ♣ is troef.'))
  # 24. 3SA met 15 pt. na hun volgbod op onze 1SA
  for X in '♣♦♥♠':
    na=f'1SA > (2{X})'
    if P.get(na):
      e=P[na];um=[M for M in '♥♠' if M!=X]
      g=lambda h,um=um,X=X:h.p==15 and all(h.n(s)<5 for s in '♣♦♥♠') and all(h.n(M)<4 for M in um)
      voeg(na,('2SA',lambda h,g=g,X=X:g(h) and h.nost(X),f'Manchekracht zónder {X}-stop: eerst 2SA, daarna 3SA.'),('3SA',lambda h,g=g,X=X:g(h) and h.st(X),f'Manchekracht mét {X}-stop: direct 3SA.'))
      n=na+' > 2SA > 3♣'
      if P.get(n): pre(n,lambda f,g=g,X=X:lambda h:f(h) or g(h) and h.nost(X))
  # 25. partner na Raptor
  for X in '♣♦♥♠':
    na=f'(1{X}) > 1SA'
    if P.get(na):
      hoog=[M for M in '♥♠' if M!=X];g=lambda h,X=X,hoog=hoog:h.st(X) and all(h.n(M)<4 for M in hoog) and max(h.l)<6
      voeg(na,('2SA',lambda h,g=g:g(h) and 13<=h.p<=15,f'13-15 pt. met dekking in {X}: 2SA nodigt uit voor 3SA.'),('3SA',lambda h,g=g:g(h) and h.p>=16,f'16+ pt. met dekking in {X}: 3SA.'))
if __name__=='__main__':
  if 'codes' in sys.argv:   # tweede stap, apart omdat partij.py de regels zelf opbouwt: de code van de afspraak bij de vragen uit zij.py
    import partij
    U=json.load(open('vragen.json'));n=0
    for l in U.values():
      for q in l:
        c=partij.merk(q['na']+' > '+q['bod']) if 'm' in q else ''
        if c and c!=q['m']: q['m']=c;n+=1
    json.dump(U,open('vragen.json','w'),ensure_ascii=False,separators=(',',':'));print(n,'codes van afspraken vernieuwd');sys.exit()
  ronde1.herstel(20270122,'vierde ronde',toepassen,lambda na,h:True,True,ronde3.toepassen,lambda na:bool(re.match(r'1[♥♠] > \((1♠|2[♣♦♥])\)$|1[♣♦] > \(1[♦♥♠]\)$',na)))
  U=json.load(open('vragen.json'));n=0
  for k,l in U.items():   # de openingen zelf
    for q in l:
      if q['na'] or q.get('kop') or 'h' not in q or 'wetsbaar' not in q.get('bij',''): continue
      h=Hd(q['h']);kw=int(q['bij'].startswith('Je bent kwetsbaar'));b=besloten.openen(h,kw)
      if b and b!=q['bod']:
        print('opening verbeterd:',k,q['h'],q['bod'],'wordt',b);n+=1;q.pop('anders',None);q.update(bod=b,waarom=bank.owhy(b,kw)(h))
        if b not in q['o']: q['o']=sorted([*q['o'],b],key=ronde1.BOD)   # geen verzameling: dan wisselt de volgorde per keer
  json.dump(U,open('vragen.json','w'),ensure_ascii=False,separators=(',',':'));print(n,'openingen verbeterd')
