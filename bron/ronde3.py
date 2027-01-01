# De besluiten van 29 december 2026 (derde ronde). Werkt net als ronde1.py en ronde2.py: alle oudere vragen zijn dan al getrokken,
# toepassen() zet de nieuwe regels aan en alleen vragen die niet meer kloppen worden verbeterd. Alle andere vragen houden hun sleutel.
# Herwaarderen: staat de troefkleur vast, dan telt een doubleton 1, een singleton 2, een renonce 3 en elke troef boven de acht samen 1 pt.
# Dat geldt meteen bij de eerste steun. xt(h,M,n) telt de extra troeven als partner er n heeft beloofd.
import json,re,sys
import bank,besloten,ronde1,ronde2
from bank import P,Hd,O,pos,hwd,hwdt,xt,no4,los
from ronde2 import nieuw
def voeg(na,*rs): e=P[na];P[na]=(e[0],tuple(e[1])+rs)+tuple(e[2:])
stil=lambda h:h.p<=5 and max(h.l)<=5 and h.q[1]<5   # als in antw.py
def basis():
  """wat al in de vragen zit: de tweede ronde en de twee regels uit basis4.py"""
  ronde2.toepassen()
  voeg('1♣',('pas',lambda h:stil(h) and h.C<5 and no4(h),lambda h:f'{h.p} pt. is te weinig om te antwoorden: passen. Voor 1♦ heb je minstens 6 pt. nodig.'))
  for m in '♣♦': pos(f'1{m} > 1♥ > 1♠',lambda h,m=m:bank.een('1'+m,h)=='1♥' and h.H==4 and h.S<4 and h.p<=10 and max(h.D,h.C)<6,('1SA',lambda h:True,lambda h:f'{h.p} pt., 4 krt. ♥ en geen 4 krt. ♠: 1SA. Dat is 6-10 pt. Op 1♠ pas je niet.'))
tel=lambda h,M,n:hwd(h)+xt(h,M,n)   # punten na herwaardering
def steun1(M):
  """antwoorder met steun voor 1♥/1♠: meteen geherwaardeerd"""
  o=O[M];T=lambda h,M=M:tel(h,M,5);w=lambda t,M=M:(lambda h:hwdt(h,t,xt(h,M,5)))
  nieuw('1'+M,'2'+M,(lambda h,M=M,T=T:h.n(M)>=3 and 6<=T(h)<=10,w(f'Steun in {M} met 6-10 pt.: 2{M}.')))
  # met 4 krt. steun, 0-5 gewone punten en na herwaardering 6 of meer passen 2 en 3 allebei: daarover is niets gezegd, dus geen vraag
  nieuw('1'+M,'3'+M,(lambda h,M=M:h.n(M)>=4 and h.p<=5,f'4+ krt. {M} en 0-5 pt.: preëmptief.'))
  nieuw('1'+M,'4'+M,(lambda h,M=M,T=T:h.n(M)>=3 and 13<=T(h)<=15,w('Met steun en 13-15 pt. bied je direct de manche.')))
  for m in '♣♦':
    x='♦' if m=='♣' else '♣'
    fit=lambda h,M=M,m=m,x=x,o=o,T=T:h.n(M)>=3 and h.n(m)>=4 and h.n(x)<4 and h.n(o)<4 and(11<=T(h)<=12 or 16<=T(h)<=19)
    nieuw('1'+M,'2'+m,(fit,lambda h,M=M,m=m,T=T:hwdt(h,f'Met steun en 11-12 pt. bied je eerst 2{m} en daarna 3{M}.' if T(h)<=12 else f'Met steun en 16-19 pt. bied je eerst 2{m} en daarna 4{M}.',xt(h,M,5))),houd=lambda u:True)
    # de oude regel telt gewone punten: die geldt alleen nog zonder steun
    for na in('1'+M,f'1{M} > (dbl)'):
      e=P[na];P[na]=(e[0],tuple((b,(lambda h,f=f,M=M:h.n(M)<3 and f(h)),u) if b=='2'+m and f is not fit else (b,f,u) for b,f,u in e[1]))+tuple(e[2:])
  for v in(('1♠','2♣','2♦') if M=='♥' else('2♣','2♦','2♥')):
    na=f'1{M} > ({v})';z='Met fit gelden de gewone antwoorden. ';hun=('2' if v=='1♠' else '3')+v[1];an=[s for s in '♣♦♥♠' if s not in(M,v[1])]
    nieuw(na,'2'+M,(lambda h,M=M,T=T:h.n(M)>=3 and 6<=T(h)<=10,w(z+f'Steun met 6-10 pt.: 2{M}.')))
    nieuw(na,'3'+M,(lambda h,M=M:h.n(M)>=4 and h.p<=5,z+f'4+ krt. {M} en 0-5 pt.: preëmptief.'))
    nieuw(na,'4'+M,(lambda h,M=M,T=T:h.n(M)>=3 and 13<=T(h)<=15,w(z+'Met 13-15 pt. bied je direct de manche.')))
    nieuw(na,hun,(lambda h,M=M,T=T,X=v[1],an=an:h.n(M)>=3 and 11<=T(h)<=12 and h.n(X)<=4 and all(h.n(s)<(4 if s in '♥♠' else 5) for s in an),w(f'Steun met 11-12 pt.: hun kleur bieden is de uitnodiging. 3{M} zou zwak zijn, 0-5 pt.')))
    if v!='1♠':   # 12+ pt. en een eigen 5 krt.: eerst doublet
      l5=lambda h,an=an:[s for s in an if h.n(s)>=5]
      voeg(na,('dbl',lambda h,M=M,l5=l5:12<=h.p<=15 and h.n(M)<3 and len(l5(h))==1,lambda h,l5=l5:f'{h.n(l5(h)[0])} krt. {l5(h)[0]} en {h.p} pt.: direct je kleur bieden is 8-11 pt. Je doubleert eerst en biedt daarna {l5(h)[0]}; partner mag dan niet passen.'))
    bank.HERW[na]=lambda h,M=M,T=T:T(h) if h.n(M)>=3 else h.p
  for na in('1'+M,f'1{M} > (dbl)'): bank.HERW[na]=lambda h,M=M,T=T:T(h) if h.n(M)>=3 else h.p
def trials(M):
  """na 1♥/1♠ - 2♥/2♠: een extra troef telt mee, bij openaar en bij partner"""
  na=f'1{M} > 2{M}';T=lambda h,M=M:tel(h,M,3);e=P[na];oth=[s for s in '♣♦♥♠' if s!=M];lab=lambda s,M=M:'2♠' if s=='♠' and M=='♥' else '3'+s
  alle=lambda h,L='♠♣♦' if M=='♥' else '♣♦♥':[s for s in L if h.n(s)>=3 and los(h.k(s))>=2]
  def ts(h,alle=alle):
    l=alle(h);m=max([h.n(s) for s in l]+[0]);return [s for s in l if h.n(s)==m][:1]
  w=lambda t,M=M:(lambda h:hwdt(h,t,xt(h,M,3)))
  pos(na,e[0],('pas',lambda h,T=T:T(h)<=13,w('T/m 13 pt. is er geen manche in zicht: passen.')),('3'+M,lambda h,T=T:T(h)==14,w(f'Met 14 pt. bied je 3{M}.')),
   ('2SA',lambda h,T=T,ts=ts:15<=T(h)<=17 and not ts(h),w('Met 15-17 pt. en geen kleur waarin je hulp nodig hebt is het 2SA: de generieke trial.')),
   *[(lab(s),lambda h,T=T,ts=ts,s=s:15<=T(h)<=17 and ts(h)==[s],lambda h,s=s,alle=alle,M=M:hwdt(h,f'Met 15-17 pt. en 2 of 3 verliezers in {s} vraag je daar om hulp.' if len(alle(h))==1 else 'Met 15-17 pt. vraag je om hulp. Dat kan in meer kleuren: neem je langste'+(f', dus {s}.' if len([x for x in alle(h) if h.n(x)==h.n(s)])==1 else f', en bij gelijke lengte het laagste bod, dus {s}.'),xt(h,M,3))) for s in oth],
   ('4'+M,lambda h,T=T:T(h)>=18,w(f'Vanaf 18 pt. bied je meteen 4{M}.')))
  bank.HERW[na]=T;A=lambda h,M=M:tel(h,M,5);R=lambda h,M=M,A=A:h.n(M)>=3 and 6<=A(h)<=10;v=lambda t,M=M:(lambda h:hwdt(h,t,xt(h,M,5)))
  pos(na+' > 2SA',R,('3'+M,lambda h,A=A:A(h)<=8,v('6-8 pt. is een minimum: afzwaaien.')),('4'+M,lambda h,A=A:A(h)>=9,v('Vanaf 9 pt. heb je een maximum: de manche.')))
  bank.HERW[na+' > 2SA']=A
  for s in oth:
    n=f'{na} > {lab(s)}';bank.HERW[n]=A
    pos(n,R,('4'+M,lambda h,s=s:los(h.k(s))<=1,f'Hooguit één verliezer in {s}: precies de hulp die partner zoekt, dus de manche.'),
     ('4'+M,lambda h,s=s,A=A:los(h.k(s))==2 and A(h)>=9,v(f'Twee verliezers in {s}, maar vanaf 9 pt. heb je een maximum: toch de manche.')),
     ('3'+M,lambda h,s=s,A=A:los(h.k(s))==2 and A(h)<=8,v(f'Twee verliezers in {s} en 6-8 pt. is een minimum: niet verder.')))
def steunop(m,M):
  """openaar steunt partners 1♥/1♠ met 4 krt.: ook hij telt meteen"""
  na=f'1{m} > 1{M}'
  for n in((na,na+' > (dbl)')):
    for b,a,c in(('2',12,14),('3',15,17),('4',18,30)):
      e=P[n]
      if not any(r[0]==b+M for r in e[1]): continue
      f=lambda h,M=M,a=a,c=c:h.n(M)==4 and a<=hwd(h)<=c;t=f'Met 4 krt. {M} en '+(f'{a}-{c} pt.' if c<30 else 'vanaf 18 pt.')+f' steun je met {b}{M}.'
      P[n]=(e[0],tuple((x,(lambda h,g=g,M=M:h.n(M)!=4 and g(h)) if x==b+M else g,u) for x,g,u in e[1])+((b+M,f,lambda h,t=t:hwdt(h,t)),))+tuple(e[2:])
    bank.HERW[n]=lambda h,M=M:hwd(h) if h.n(M)==4 else h.p
def openaar():
  """openaar telt ook meteen als hij partners 1♥/1♠ met 4 krt. steunt"""
  for M in '♥♠':
    for m in '♣♦': steunop(m,M);n=f'1{m} > 1{M} > 2{M} > 3{M}';e=P[n];P[n]=(lambda h,f=e[0]:f(h) and hwd(h)<=14,)+tuple(e[1:])
  for b,a,c in(('2♠',12,14),('3♠',15,17),('4♠',18,30)):
    e=P['1♥ > 1♠'];t=f'Met 4 krt. ♠ en '+(f'{a}-{c} pt.' if c<30 else 'vanaf 18 pt.')+f' steun je met {b}.'
    P['1♥ > 1♠']=(e[0],tuple((x,(lambda h,g=g:h.S!=4 and g(h)) if x==b else g,u) for x,g,u in e[1])+((b,lambda h,a=a,c=c:h.S==4 and a<=hwd(h)<=c,lambda h,t=t:hwdt(h,t)),))
  bank.HERW['1♥ > 1♠']=lambda h:hwd(h) if h.S==4 else h.p
def toepassen(mee=True):
  """zet alle besluiten aan, ook voor partij.py; na derde() uit besloten.py. mee=False: zonder openaar()"""
  if not bank.RONDE2: basis()
  bank.RONDE3=True
  for M in '♥♠': steun1(M);trials(M)
  for m in '♣♦':
    for M in '♥♠':
      s=f'1{m} > 1{M} > 2{M}';e=P[s]   # met een 5 krt. is de fit 5-3 of 5-4: telt de extra troef? Alleen handen waarbij dat niets uitmaakt
      vak=lambda t:0 if t<=10 else 1 if t<=12 else 2
      P[s]=(lambda h,f=e[0],M=M,vak=vak:f(h) and vak(hwd(h))==vak(hwd(h)+h.n(M)-4),)+tuple(e[1:])
  # 2♦ - 2♠ met ♥: door de zesde kaart is het altijd 12+ pt., dus altijd 4♥
  e=P['2♦ > 2♠'];P['2♦ > 2♠']=(e[0],(('pas',lambda h:h.S==6,'♠ is je kleur: passen.'),('4♥',lambda h:h.H==6,lambda h:'♥ is je kleur. '+hwdt(h,'Vanaf 12 pt. bied je 4♥, en dat heb je hier altijd.',1))));bank.HERW['2♦ > 2♠']=lambda h:tel(h,'♥',3) if h.H==6 else h.p
  # 1♣/1♦: ook met een 6 krt. ♥/♠ pas je met 0-5 pt.
  for m in '♣♦': voeg('1'+m,('pas',lambda h,m=m:h.p<=5 and max(h.S,h.H)==6 and h.q[1]<5 and h.n(m)<4,lambda h:f'{h.p} pt. is te weinig om te antwoorden, ook met een 6 krt.: passen. De sprong naar 2♥ of 2♠ is 6-10 pt.'))
  # openaar na de sprong 1♣/1♦ - 2♥/2♠ (6 krt.), met minstens 3 krt. mee
  for m in '♣♦':
    for M in '♥♠':
      T=lambda h,M=M:tel(h,M,6);w=lambda t,M=M:(lambda h:hwdt(h,t,xt(h,M,6)));na=f'1{m} > 2{M}'
      pos(na,lambda h,m=m,M=M:h.p>=12 and besloten.openen(h,0)=='1'+m and h.n(M)>=3,('pas',lambda h,T=T:T(h)<=14,w('T/m 14 pt. pas je.')),('3'+M,lambda h,T=T:15<=T(h)<=17,w(f'Met 15-17 pt. nodig je uit met 3{M}.')),('4'+M,lambda h,T=T:T(h)>=18,w(f'Vanaf 18 pt. bied je 4{M}.')));bank.HERW[na]=T
      # partner na de uitnodiging: alleen als gewone punten en geherwaardeerde punten hetzelfde zeggen
      pos(na+' > 3'+M,lambda h,m=m,M=M:bank.een('1'+m,h)=='2'+M and (h.p>=9 or hwd(h)<=8),('pas',lambda h:h.p<=8,'6-8 pt. is een minimum: passen.'),('4'+M,lambda h:h.p>=9,'9-10 pt.: je neemt de uitnodiging aan.'))
  # na 1♥/1♠ - 1SA
  for M in '♥♠':
    an=[s for s in '♣♦♥' if s!=M]
    for s in an:
      pos(f'1{M} > 1SA > 2{s}',lambda h,M=M:bank.een('1'+M,h)=='1SA',('pas',lambda h,s=s:h.n(s)>=4 and h.p<=8,f'4 krt. {s} en een minimum: passen.'),
       ('2'+M,lambda h,s=s,M=M:h.n(M)==2 and h.n(s)<=3 and h.p<=8,f'6-8 pt., 2 krt. {M} en geen 4 krt. {s}: terug naar de lange kleur van partner.'),('2SA',lambda h,s=s:h.n(s)<=3 and h.p>=9,f'9-10 pt. en geen 4 krt. {s}: 2SA nodigt uit voor 3SA.'))
  for o in '♣♦♥♠':
    pos(f'1{o} > 1SA > 2SA',lambda h,o=o:bank.een('1'+o,h)=='1SA',('pas',lambda h:h.p==6,'6 pt. tegenover 18-19 is hooguit 25: passen.'),('3SA',lambda h:h.p>=7,lambda h:f'{h.p} pt. tegenover 18-19: 3SA. Passen doe je alleen met 6 pt.'))
  for m in '♣♦':
    hoog=[s for s in '♣♦♥♠' if '♣♦♥♠'.index(s)>'♣♦♥♠'.index(m)]
    vier=lambda h,m=m:[s for s in '♣♦♥♠' if s!=m and h.n(s)>=4]
    zes=lambda h,m=m,vier=vier:h.n(m)==6 and not vier(h)
    pos(f'1{m} > 1SA',lambda h,m=m:h.p>=12 and besloten.openen(h,0)=='1'+m,('pas',lambda h:h.bal and h.p<=13,'Evenwichtig met 12-13 pt.: passen. Partner heeft hooguit 10 pt.'),
     ('2'+m,lambda h,zes=zes:zes(h) and h.p<=14,f'6 krt. {m} en 11-14 pt.: 2{m}.'),('3'+m,lambda h,zes=zes:zes(h) and 15<=h.p<=17,f'6 krt. {m} en 15-17 pt.: 3{m}.'),
     ('2SA',lambda h:h.bal and 18<=h.p<=19,'Evenwichtig met 18-19 pt.: 2SA.'),
     *[('2'+s,lambda h,s=s,m=m,vier=vier:h.n(m)>=5 and h.n(m)>h.n(s) and vier(h)==[s] and 16<=h.p<=19,f'5+ krt. {m}, 4 krt. {s} en 16-19 pt.: reverse. Partner moet nog een keer bieden.') for s in hoog])
    pos(f'1{m} > 2SA',lambda h,m=m:12<=h.p<=17 and h.bal and besloten.openen(h,0)=='1'+m,('pas',lambda h:h.p<=12,'12 pt. tegenover 11-12: passen.'),('3SA',lambda h:h.p>=13,'Vanaf 13 pt. bied je 3SA.'))
    # antwoorder na 1♣/1♦ - 1♥/1♠ - 2♣/2♦
    for M in '♥♠':
      n=f'1{m} > 1{M} > 2{m}'
      pos(n,lambda h,m=m,M=M:bank.een('1'+m,h)=='1'+M and h.n(O[M])<=4 and h.n(m)<=3,('pas',lambda h,M=M:h.p<=10 and h.n(M)<=5,'6-10 pt.: passen. Voor je eigen kleur heb je een 6 krt. nodig.'),
       ('2SA',lambda h:h.bal and 11<=h.p<=12,'11-12 pt.: 2SA nodigt uit voor 3SA.'),('3SA',lambda h:h.bal and 13<=h.p<=15,'Vanaf 13 pt. bied je zelf 3SA.'))
      pos(n+' > 2SA',lambda h,m=m,M=M:h.p>=12 and h.n(m)==6 and bank.een(f'1{m} > 1{M}',h)=='2'+m,('pas',lambda h:h.p<=12,'11-12 pt. is een minimum: passen.'),('3SA',lambda h:h.p>=13,'13-14 pt.: je neemt de uitnodiging aan.'))
    # steun voor openaars 1♠, en openaar na 1SA
    n=f'1{m} > 1♥ > 1♠';e=P[n];S4=lambda h,m=m:bank.een('1'+m,h)=='1♥' and h.S>=4;T=lambda h:tel(h,'♠',4);w=lambda t:(lambda h:hwdt(h,t,xt(h,'♠',4)))
    P[n]=(lambda h,f=e[0],S4=S4:f(h) or S4(h),tuple((b,lambda h,f=f:h.S<4 and f(h),u) for b,f,u in e[1])+(('2♠',lambda h,T=T:h.S>=4 and T(h)<=10,w('4 krt. ♠ en 6-10 pt.: 2♠.')),('3♠',lambda h,T=T:h.S>=4 and 11<=T(h)<=12,w('4 krt. ♠ en 11-12 pt.: 3♠ nodigt uit.')),('4♠',lambda h,T=T:h.S>=4 and 13<=T(h)<=17,w('4 krt. ♠ en 13+ pt.: 4♠.'))))
    bank.HERW[n]=lambda h,T=T:T(h) if h.S>=4 else h.p
    pos(n+' > 1SA',lambda h,m=m:h.p>=12 and bank.een(f'1{m} > 1♥',h)=='1♠' and h.n(m)<=5 and h.q[1]<5,('pas',lambda h:h.p<=15,lambda h:f'{h.p} pt.: passen. Vanaf 16 pt. nodig je uit met 2SA.'),('2SA',lambda h:16<=h.p<=17,'16-17 pt.: 2SA nodigt uit voor 3SA.'))
    pos(n+' > 1SA > 2SA',lambda h,n=n:bank.een(n,h)=='1SA',('pas',lambda h:h.p<=8,'6-8 pt.: passen.'),('3SA',lambda h:h.p>=9,'9-10 pt.: je neemt de uitnodiging aan.'))
  # onze 2SA
  vl=lambda h:h.bal and no4(h) and max(h.D,h.C)<=5
  e=P['2SA'];P['2SA']=(lambda h,f=e[0],vl=vl:f(h) or vl(h) and 10<=h.p<=15,tuple((b,lambda h,f=f,vl=vl:not(vl(h) and h.p>=10) and f(h),u) for b,f,u in e[1])+(('5SA',lambda h,vl=vl:vl(h) and 10<=h.p<=11,'Evenwichtig met 10-11 pt.: 5SA nodigt uit voor 6SA.'),('4SA',lambda h,vl=vl:vl(h) and h.p>=12,'Evenwichtig met 12+ pt.: eerst azen vragen met 4SA. Daarna bied je 6SA, tenzij er twee azen ontbreken.')))+tuple(e[2:])
  pos('2SA > 5SA',bank.sa2,('pas',lambda h:h.p<=21,'Alleen met 22 pt. ga je naar 6SA: passen.'),('6SA',lambda h:h.p==22,'22 pt. is een maximum: 6SA. Samen heb je minstens 32 pt.'))
  # splinter na 1♣ - 2♣ en 1♦ - 2♦: ook in een lage kleur telt alles mee
  for m,n in(('♣',5),('♦',4)):
    na=f'1{m} > 2{m}';T=lambda h,m=m,n=n:tel(h,m,n);e=P[na];rest=[s for s in '♦♥♠' if s!=m]
    P[na]=(lambda h,f=e[0],m=m:f(h) or 10<=h.p<=11 and min(h.l)<=1 and besloten.openen(h,0)=='1'+m,tuple(r for r in e[1] if r[0][0]!='3')+tuple(('3'+s,lambda h,s=s,T=T,m=m:h.n(s)<=1 and 14<=T(h)<=15 and max(h.S,h.H)<=4 and(m=='♣' or h.C<4),lambda h,s=s,m=m,n=n:hwdt(h,f'Met 14-15 pt. en een singleton of renonce {s} is het 3{s}: splinter.',xt(h,m,n))) for s in rest))+tuple(e[2:])
    bank.HERW[na]=lambda h,T=T:T(h) if min(h.l)<=1 else h.p
  if mee: openaar()
def klopt(na,h):   # kan openaar deze hand nog hebben?
  return True
if __name__=='__main__':
  # in twee stappen, want de eerste stond al online en basis5.py bouwt daarop voort: zo blijven die vragen gelijk
  if 'openaar' in sys.argv: ronde1.herstel(20270118,'openaars steun',openaar,klopt,True,lambda:toepassen(False))
  else: ronde1.herstel(20270117,'derde ronde',lambda:toepassen(False),klopt,True,basis)
  U=json.load(open('vragen.json'));n=0   # de openingen zelf
  for k,l in U.items():
    for q in l:
      if ' pt. Je telt ' in q.get('waarom',''): q['waarom']=re.sub(r'^Je hebt \d+ pt\. (?=Je telt)','',q['waarom'])   # niet twee keer hetzelfde getal
      if q['na'] or q.get('kop') or 'h' not in q or 'wetsbaar' not in q.get('bij',''): continue
      h=Hd(q['h']);kw=int(q['bij'].startswith('Je bent kwetsbaar'));b=besloten.openen(h,kw)
      if b and b!=q['bod']:
        print('opening verbeterd:',k,q['h'],q['bod'],'wordt',b);n+=1;q.pop('anders',None);q.update(bod=b,waarom=bank.owhy(b,kw)(h))
        if b not in q['o']: q['o']=sorted([*q['o'],b],key=ronde1.BOD)
  json.dump(U,open('vragen.json','w'),ensure_ascii=False,separators=(',',':'));print(n,'openingen verbeterd')
