# Oefenvragen (lijst _open in vragen.json) over openen en passen: het dagelijkse werk dat in de andere lijsten bijna ontbrak.
# Gevraagd door de gebruiker op 28 december 2026. Een eigen bestand met een eigen startgetal: zo blijven alle andere vragen en hun sleutels gelijk.
# kan() geeft elke opening die volgens de afspraken past. Alleen handen waarbij er precies één overblijft worden een vraag. Weggelaten, omdat er geen duidelijke afspraak is:
# sinds de tweede ronde van 28 december 2026 (bank.RONDE2) is er wel een antwoord op 5-5 in ♣/♦, kwetsbaar op 3-niveau, 2SA met 5 krt. hoog of 6 krt. laag en 14-17 pt. met 6-3-2-2. kan() volgt die besluiten pas als dat aan staat; de vragen hieronder zijn van daarvoor.
# 5-5 in ♣/♦ (4-4 in ♣/♦ ontbreekt ook: dat is sinds 28 december 2026 altijd 1♦, maar deze vragen zijn van vlak daarvoor), een lage kleur die langer is dan een vijfkaart hoog, een zwakke 6-kaart ♣/♦, kwetsbaar op 3-niveau, 2SA met 5 krt. hoog of 6 krt. laag, 14-17 pt. met 6-3-2-2 en een 6 krt. laag (1SA mag, 1♣/1♦ past ook) en alles wat sterk 2♣ of 2♦ kan zijn.
import json,random
import bank
from bank import P,Hd,HP,SU
KL='♣♦♥♠'
r20=bank.r20n   # sinds ronde 6 telt een kale H, V of B één punt minder
HON=lambda h,s:sum(k in h.k(s) for k in 'AHV')
def kan(h,kw):
  """Alle openingen die passen; None als de afspraken geen duidelijk antwoord geven."""
  p,S,H,D,C=h.p,h.S,h.H,h.D,h.C;M=max(S,H);m=max(D,C);lang=[s for s in KL if h.n(s)==h.q[0]]
  if bank.RONDE2:   # de besluiten van de tweede ronde
    if bank.sa1(h): return {'1SA'}
    if bank.sa2(h) or p==19 and bank.zes(h) and C==6: return {'2SA'}
    if D==C==5 and (p>=12 or r20(h)>=20) and p<18: return {'1♦'}
    if D==C==4 and p<18 and M<5 and (p>=12 or r20(h)>=20): return {'1♦'}
  if bank.RONDE6 and M==6 and (min(S,H)>=4 or m==5) and p<=11 and p+h.q[0]+h.q[1]>=20 and r20(h)<20: return None   # niets afgesproken
  if bank.RONDE4 and M==6 and min(S,H)==4 and 9<=p<18: return {'2♦'} if p==9 else {'1♠' if S>H else '1♥'}
  if bank.RONDE3:   # de besluiten van de derde ronde
    if S==H==5 and (p>=12 or r20(h)>=20) and p<18: return {'1♠'}
    if M==6 and m==5 and 9<=p<18: return {'1♠' if S>H else '1♥'}
    if M==7 and h.q==[7,2,2,2] and p==10: return {b} if (b:=bank.drie(h,kw)) else None
  if h.q[0]>7 or p>22 or h.q[1]>=5 and (h.q[0]==5 or m>=6 and M>=5): return None      # 5-5, en een lage kleur langer dan een vijfkaart hoog
  if h.q[1]>=5 and p<12 and not(M<4): return None
  if h.q[0]==7:   # alleen overduidelijke preventieve handen, niet kwetsbaar
    s=lang[0]
    if kw and bank.RONDE2 and s in '♥♠' and 5<=p<=8 and min(S,H)<4 and m<5: return {b} if (b:=bank.drie(h,1)) else None
    if kw or not 5<=p<=8 or HON(h,s)!=2 or h.q[1]>3 or sum(HP.get(k,0) for x in SU if x!=s for k in h.k(x))>2: return None
    return {'3'+s}
  vlak=min(h.l)>=2 and h.q[2]>=3 and h.q[0]<=5   # 4-3-3-3, 4-4-3-2 en 5-3-3-2
  zes=h.q==[6,3,2,2]
  if p>=20: return {'2SA'} if vlak and M<5 else None
  if p==19 and vlak and D<4 and M<5: return {'2SA'}
  if p>=18 and h.q[0]>=6: return None      # kan een sterke 2♣ of 2♦ zijn
  if 14<=p<=17:
    if vlak: return {'1SA'}
    if zes and m==6: return {'1SA','1'+lang[0]}   # passen allebei, dus geen vraag
    if h.q==[5,4,2,2] and not(S>=4 and H>=4): return None
  if p>=12 or r20(h)>=20:
    if p<12:
      if S>=4 and H>=4 and p<=10: return None
      if M==6 and p>=9: return {'2♦'} if min(S,H)<4 and m<5 else None
      if p<9: return None
    if M>=5: return {'1♠' if S>H else '1♥'}
    if D==C and D>=4: return None
    return {'1♦' if D>=4 and D>C else '1♣'}
  # te zwak voor een opening van 1
  if 6<=p<=10 and S>=4 and H>=4: return {'2♣'} if S+H<=9 else None
  if M==6:
    if min(S,H)>=4 or m>=5: return None
    if p>=9: return {'2♦'}
    if p>=6: return {'pas'} if kw else {'2♠' if S>H else '2♥'}
    return {'pas'} if kw else None
  if M==5:
    if m>=5 or min(S,H)>=4: return None
    if (10 if kw else 6)<=p<=11: return {'2♠' if S>H else '2♥'}
    return {'pas'}
  if m>=6: return None      # misschien 3♣ of 3♦
  return {'pas'}
KL1={'H':'heer','V':'vrouw','B':'boer'}
def tel(h):
  k=[KL1[x] for x in h.h if x in KL1] if bank.RONDE6 else []
  return f'{h.p} pt.'+(f' min {len(k)} voor je kale {" en ".join(k)}' if k else '')+f' plus {h.q[0]} en {h.q[1]} kaarten is {r20(h)}'
def waarom(b,kw,h):
  M=max(h.S,h.H);k=b[1:];e=min(h.l)<=1
  if b=='pas':
    if h.p>=9 and M<5: return f'De regel van 20 klopt niet: {tel(h)}. Je past.'
    if M==6: return f'6 krt. {"♠" if h.S>h.H else "♥"} en {h.p} pt., maar je bent kwetsbaar. Met een zwakke 6 krt. pas je dan.'
    if M==5 and kw and h.p>=6: return f'5 krt. {"♠" if h.S>h.H else "♥"} en {h.p} pt., maar je bent kwetsbaar. Een zwakke 2♥ of 2♠ is dan 10-11 pt., dus je past.'
    if M==5: return f'5 krt. {"♠" if h.S>h.H else "♥"}, maar met {h.p} pt. is dat ook voor een zwakke 2♥ of 2♠ te weinig: passen.'
    return f'{h.p} pt. is te weinig om te openen, en je hebt geen hand voor een zwakke opening: passen.'
  if b=='1SA':
    if M==5: return f'Evenwichtig met {h.p} pt.: 1SA. Dat mag ook met een 5 krt. {"♠" if h.S==5 else "♥"}, als je geen 4 krt. in de andere hoge kleur hebt.'
    return f'Evenwichtig met {h.p} pt.: 1SA. Dat is 14-17 pt.'+(f' Een 5 krt. {"♦" if h.D==5 else "♣"} mag.' if max(h.D,h.C)==5 else '')
  if b=='2SA': return f'Evenwichtig met {h.p} pt.: 2SA. Dat is 20-22 pt.' if h.p>=20 else 'Evenwichtig met 19 pt., geen 4 krt. ♦ en geen 5 krt. hoog: 2SA.'
  if b=='2♣': return f'{h.p} pt. met 4/4 of 5/4 in ♥ en ♠: zwakke 2♣.'
  if b=='2♦': return f'6 krt. hoog en {h.p} pt.: 2♦ Multi.'+(' Dat gaat voor de regel van 20.' if r20(h)>=20 else '')
  if b[0]=='2': return (f'De regel van 20 klopt niet: {tel(h)}. ' if h.p>=9 else '')+f'5 krt. {k} en {h.p} pt.: een zwakke 2{k}.'
  if b[0]=='3': return f'7 krt. {k}, bijna al je punten in die kleur en te zwak voor een opening van 1: preventief 3{k}.'
  w=f'De regel van 20 klopt: {tel(h)}. ' if h.p<12 else ''
  if h.p>=12 and min(h.l)>=2 and h.q[2]>=3 and h.q[0]<=5: w+=f'Evenwichtig met {h.p} pt. is te {"weinig" if h.p<14 else "veel"} voor 1SA. '
  elif 14<=h.p<=17 and h.q[0]==6 and M==6: w+=f'Met een 6 krt. {k} mag je geen 1SA openen. '
  elif 14<=h.p<=17 and h.S>=4 and h.H>=4 and M==5 and not e: w+='Met 5-4 in ♥ en ♠ mag je geen 1SA openen. '
  elif 14<=h.p<=17 and e: w+=f'Met een {"renonce" if min(h.l)==0 else "singleton"} mag je geen 1SA openen. '
  elif h.p==19 and h.D>=4: w+='Met 19 pt. en een 4 krt. ♦ open je geen 2SA. '
  if h.p==19 and min(h.l)>=2 and h.q[2]>=3 and h.q[0]<=5: w=f'Met 19 pt. en een '+(f'5 krt. {k}' if k in '♥♠' else '4 krt. ♦')+' open je geen 2SA. '
  n=h.n(k)
  if k in '♥♠': return w+f'{n} krt. {k}: 1{k}.'+(f' Je {"♥" if k=="♠" else "♠"} zijn korter.' if min(h.S,h.H)==4 else '')
  if k=='♦': return w+f'Geen 5 krt. hoog, wel {n} krt. ♦: 1♦.'
  return w+('Geen 5 krt. hoog en geen 4 krt. ♦: 1♣. Dat kan al met 2 krt. ♣.' if n<4 else f'Geen 5 krt. hoog. ♣ is je langste lage kleur: 1♣.')
BOD=['pas','1♣','1♦','1♥','1♠','1SA','2♣','2♦','2♥','2♠','2SA','3♣','3♦','3♥','3♠']
for kw in(0,1):
  def g(h,b,kw=kw):
    k=kan(h,kw)
    if not k: return False
    return b in k
  P[f'#{kw}']=(lambda h:True,[(b,(lambda h,b=b,g=g:g(h,b)),(lambda h,b=b,kw=kw:waarom(b,kw,h))) for b in BOD])
vl=lambda h:min(h.l)>=2 and h.q[2]>=3 and h.q[0]<=5
M5=lambda h:max(h.S,h.H)==5
# vl is het onderwerp in bundel.py, so de soort in soorten.py: onderwerp, soort, bod, aantal, voorwaarde, kwetsbaar (None: om en om)
PLAN=[
 # openen met 1 in een kleur: 48
 ('open1','laag','1♣',5,lambda h:12<=h.p<=13 and vl(h) and h.C<4,None),('open1','laag','1♣',2,lambda h:h.p==18 and vl(h) and h.C<4,None),('open1','laag','1♣',7,lambda h:12<=h.p<=16 and h.C>=5 and h.D<4,None),
 ('open1','laag','1♦',5,lambda h:12<=h.p<=13 and h.D==4,None),('open1','laag','1♦',2,lambda h:h.p==18 and h.D==4,None),('open1','laag','1♦',5,lambda h:12<=h.p<=16 and h.D>=5 and h.C<4,None),
 *[('open1','laag',b,2,lambda h,b=b:12<=h.p<=16 and h.n(b[1])>=5 and min(h.D,h.C)==4,None) for b in('1♣','1♦')],*[('open1','laag',b,2,lambda h,b=b:12<=h.p<=16 and h.n(b[1])>=5 and max(h.S,h.H)==4,None) for b in('1♣','1♦')],
 *[('open1','hoog',b,n,f,None) for b in('1♥','1♠') for n,f in((2,lambda h:12<=h.p<=13 and vl(h)),(3,lambda h:12<=h.p<=17 and h.q[:2]==[5,4] and max(h.D,h.C)==4),(1,lambda h:12<=h.p<=17 and min(h.S,h.H)==4),(1,lambda h:h.p==18 and vl(h)))],
 # regel van 20: 32
 ('regel20','open','1♣',2,lambda h:h.p==11 and h.C==5,None),('regel20','open','1♣',2,lambda h:h.p==10 and h.C==6,None),('regel20','open','1♦',2,lambda h:h.p==11 and h.D==5,None),('regel20','open','1♦',1,lambda h:h.p==10 and h.D==6,None),('regel20','open','1♦',1,lambda h:h.p==9 and h.D==6 and h.C==5,None),
 *[('regel20','open',b,4,lambda h:h.p==11 and max(h.D,h.C)==4,None) for b in('1♥','1♠')],
 ('regel20','niet','pas',6,lambda h:h.p==11,None),('regel20','niet','pas',4,lambda h:h.p==10 and h.q[:2]==[5,4],None),('regel20','niet','pas',2,lambda h:h.p==9,None),
 *[('regel20','niet',b,2,lambda h:10<=h.p<=11 and h.q[0]==5,None) for b in('2♥','2♠')],
 # 1SA: 40, en net geen 1SA: 24
 *[('open1sa','sa','1SA',3,lambda h,p=p:h.p==p and h.q[0]==4,None) for p in(14,15,16,17)],*[('open1sa','sa','1SA',n,lambda h,p=p:h.p==p and h.q[0]==5 and not M5(h),None) for p,n in((14,3),(15,2),(16,2),(17,3))],
 *[('open1sa','sa','1SA',n,lambda h,p=p,s=s:h.p==p and h.n(s)==5,None) for s in '♥♠' for p,n in((14,2),(15,1),(16,1),(17,2))],
 *[('open1sa','net',b,2,f,None) for b in('1♣','1♦') for f in(lambda h:h.p==13 and vl(h),lambda h:h.p==18 and vl(h),lambda h:14<=h.p<=17 and min(h.l)==1)],
 *[('open1sa','net',b,2,f,None) for b in('1♥','1♠') for f in(lambda h:14<=h.p<=17 and min(h.l)==1 and h.q[0]==5,lambda h:14<=h.p<=16 and h.q[0]==6 and min(h.l)==2,lambda h:14<=h.p<=17 and min(h.S,h.H)==4 and min(h.l)==2)],
 # 2SA: 20
 *[('open2sa','sa','2SA',3,lambda h,p=p:h.p==p and h.q[0]==4,None) for p in(20,21,22)],('open2sa','sa','2SA',2,lambda h:h.p>=20 and h.q[0]==5,None),('open2sa','sa','2SA',4,lambda h:h.p==19 and h.C<=4,None),
 ('open2sa','net','1♦',2,lambda h:h.p==19 and vl(h),None),('open2sa','net','1♥',1,lambda h:h.p==19 and vl(h),None),('open2sa','net','1♠',1,lambda h:h.p==19 and vl(h),None),('open2sa','net','1♣',1,lambda h:h.p==18 and vl(h),None),
 # preventief: 24, alleen niet kwetsbaar
 *[('open3','open',b,6,None,0) for b in('3♣','3♦','3♥','3♠')],
 # passen: 24
 ('passen','pas','pas',5,lambda h:h.p<=5 and not M5(h),None),('passen','pas','pas',5,lambda h:6<=h.p<=8 and h.q[0]==5 and not M5(h),None),('passen','pas','pas',4,lambda h:6<=h.p<=8 and h.q[0]==4,None),('passen','pas','pas',2,lambda h:3<=h.p<=5 and M5(h),0),
 ('passen','kwets','pas',4,lambda h:6<=h.p<=9 and M5(h),1),('passen','kwets','pas',4,lambda h:6<=h.p<=8 and max(h.S,h.H)==6,1)]
OW={'open1':('Openen met 1 in een kleur',48),'regel20':('Regel van 20: openen of passen',32),'open1sa':('Openen met 1SA, of net niet',58),'open2sa':('Openen met 2SA, of net niet',20),'open3':('Preventief openen: 3♣, 3♦, 3♥ of 3♠',24),'passen':('Passen als je als eerste mag bieden',24)}
def maaklijst():
  random.seed(20270101);uit=[];seen=set();j=0
  for ow,so,b,n,f,kwv in PLAN:
    k=0
    while k<n:
      j+=1;kw=j%2 if kwv is None else kwv;na=f'#{kw}'
      # alleen loten binnen de voorwaarde; maak() zou voor een zeldzame hand te lang zoeken en kent f niet
      while 1:
        h=bank.deal()
        if (not f or f(h)) and tuple(h.h) not in seen and bank.een(na,h)==b: break
      seen.add(tuple(h.h));z=bank.anders(na,h,b);w=waarom(b,kw,h)
      # afleiders: het bod van de vergelijkingshand, dan buren die in de buurt van de hand liggen, dan de rest
      s=max('♠♥♦♣',key=h.n);buur=['pas','1'+s,'1SA','2'+s if s in '♥♠' else '3'+s,'2♦' if h.q[0]>=6 and s in '♥♠' else '2♣' if h.S>=4 and h.H>=4 else '1♣','1♦','2SA' if h.p>=17 else '3'+s if h.q[0]>=6 else '1♥','1♠','2♣']
      o=list(dict.fromkeys(x for x in [b]+([z['bod']] if z else [])+buur))[:6]
      q={'na':'','h':h.h,'bod':b,'waarom':w,'bij':f'Je bent {"" if kw else "niet "}kwetsbaar.',**({'anders':z} if z else {}),'o':sorted(o,key=BOD.index),'vl':ow,'so':so}
      assert b in q['o'] and 4<=len(set(q['o']))==len(q['o']);uit.append(q);k+=1
  for ow,(t,n) in OW.items(): assert sum(q['vl']==ow for q in uit)==n,(ow,sum(q['vl']==ow for q in uit))
  return uit
if __name__=='__main__':
  U=json.load(open('vragen.json'));U.pop('_open',None);sl=lambda q:q['na']+q.get('tekst','')+q['bod']+'.'.join(q.get('h') or [])
  had={sl(q) for l in U.values() for q in l};L=maaklijst();assert not had&{sl(q) for q in L}
  U['_open']=L;json.dump(U,open('vragen.json','w'),ensure_ascii=False,separators=(',',':'));print(len(L),'vragen over openen en passen')
