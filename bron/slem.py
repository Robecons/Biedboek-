# Oefenvragen (lijst _slem in vragen.json) over het slemonderzoek na de azenvraag: troefvrouw vragen, heren vragen, DOPI/ROPI en 4SA als uitnodiging na 1SA.
# Gevraagd door de gebruiker op 28 december 2026: gewone azenvragen zijn te makkelijk. Een eigen bestand met een eigen startgetal: zo blijven alle andere vragen en hun sleutels gelijk.
# Alleen vaste afspraken. Weggelaten, omdat het biedboek er niets over zegt: het antwoord op de vrouwvraag met drie heren, en met troef ♥ het antwoord dat ♠H zou tonen
# of na 5♦ (de stappen gaan dan voorbij 6♥); DOPI/ROPI met 2 keycards, behalve na 5♦, want daar zijn de eerstvolgende stappen gelijk aan de gewone.
# vl = soort vraag, zodat ze bij door elkaar niet allemaal als dezelfde vraag tellen. zw = zwaarte binnen het onderwerp, voor de niveaus in bundel.py.
import json,random
import besloten
from bank import deal,kc,een,sa1
KOP='Wat bied je?'
gezien=set()
def nieuw(h):
  if tuple(h.h) in gezien: return False
  gezien.add(tuple(h.h));return True
def vraag(tekst,bod,o,waarom,vl,zw,cv,h=None,**x):
  q={'na':'','kop':KOP,'tekst':tekst,**({'h':h.h} if h else {}),'bod':bod,'o':o,'waarom':waarom,'cv':cv,'vl':vl,**x}
  if zw: q['zw']=zw
  assert bod in o and len(set(o))==len(o)>=2,q
  return q
def vrouwvraag(t,a): return next(b for b in ('5♦','5♥','5♠') if '♣♦♥♠'.index(b[1])>'♣♦♥♠'.index(a[1]) and b[1]!=t)
def vrouw():
  L=[]
  for t in '♠♥♦♣':
    for a in('5♣','5♦'):
      g=vrouwvraag(t,a);L.append(vraag(f'Troef is {t}. Jij vroeg met 4SA en partner antwoordt {a}. Je wilt weten of partner de troefvrouw heeft.',g,['5♦','5♥','5♠','5SA'] if a=='5♣' else ['5♥','5♠','5SA','6♣'],
       f'De eerstvolgende kleur vraagt naar de troefvrouw, maar niet de troefkleur zelf. Na {a} is dat {g}. Doe dit alleen als je veilig in klein slem kunt stoppen.','vrouw vragen',0,'rkc'))
  # antwoorden: (troef, antwoord op 4SA, vraag, geen vrouw, vrouw zonder heren, kleuren waarin een heer te tonen is)
  G=[('♠','5♣','5♦','5♥','5♠','♣♦♥'),('♠','5♦','5♥','5♠','5SA','♣♦♥'),('♥','5♣','5♦','5♥','5♠','♣♦')]
  for t,a,g,s1,s2,toon in G:
    bij=[s for s in '♣♦♥♠' if s!=t]
    for soort,n in(('geen',4),('nul',4),('een',5),('twee',4)):
      k=0
      while k<n:
        h=deal();w=kc(h,t)
        if h.n(t)<4 or not 8<=h.p<=20 or w not in((3,) if a=='5♣' else (1,4)): continue
        v='V' in h.k(t);hr=[s for s in bij if 'H' in h.k(s)]
        if soort=='geen':
          if v: continue
          b=s1;u=f'Je hebt de troefvrouw niet. Dat is de eerste stap: {s1}.'
        elif not v or len(hr)!={'nul':0,'een':1,'twee':2}[soort]: continue
        elif soort=='nul': b=s2;u=f'Je hebt ♠V maar geen heer in een andere kleur. Dat is de tweede stap: {s2}.'.replace('♠V',t+'V')
        elif soort=='een':
          if hr[0] not in toon: continue
          b='6'+hr[0];u=f'Je hebt {t}V en ook {hr[0]}H. Met de troefvrouw bied je de kleur waarin je de heer hebt: {b}.'
        else:
          m=next(s for s in bij if s not in hr)
          if m not in toon: continue
          b='6'+m;u=f'Je hebt {t}V en de heren in {hr[0]} en {hr[1]}. {b} toont de troefvrouw met {m}H, of de twee andere heren.'
        if not nieuw(h): continue
        L.append(vraag(f'Troef is {t}. Partner vroeg met 4SA en jij antwoordde {a}. Partner biedt nu {g}.',b,[s1,s2]+['6'+s for s in toon],u,'troefvrouw',2 if soort in('een','twee') else 1,'rkc',h));k+=1
  return L
def heren():
  L=[];TR=['5♣','5♦','5♥','5♠','5SA','6♣','6♦','6♥','6♠']
  for a in('5♣','5♦','5♥'):
    g=TR[TR.index(a)+1];s=TR[TR.index(g)+1:][:5]
    L.append(vraag(f'Jullie spelen SA. Jij vroeg met 4SA en partner antwoordt {a}. Je wilt weten hoeveel heren partner heeft.',g,TR[TR.index(a)+1:][:4],f'Het eerstvolgende bod vraagt heren. Na {a} is dat {g}.','heren vragen',0,'azen'))
    for n in range(5):
      k=0
      while k<(3 if 0<n<4 else 2 if n==0 else 1):
        h=deal();az=sum('A' in x for x in h.h)
        if not(h.bal and 12<=h.p<=22) or az not in {'5♣':(0,3),'5♦':(1,4),'5♥':(2,)}[a] or sum('H' in x for x in h.h)!=n or not nieuw(h): continue
        L.append(vraag(f'Jullie spelen SA. Partner vroeg met 4SA en jij antwoordde {a}. Partner biedt nu {g}.',s[n],s,f'{g} vraagt heren. Je hebt {n or "geen"} {"heer" if n==1 else "heren"}: dat is stap {n+1}, dus {s[n]}. De eerste stap is 0 heren, elke volgende stap is er een meer.','heren',1 if a=='5♣' else 2,'azen',h));k+=1
  return L
def dopi():
  L=[]
  for x in('dbl','5♣','5♦'):
    for n in((0,1,3,4,1,3) if x!='5♦' else (0,1,3,4,2,2,2,2,2,2,2,2)):
      while 1:
        h=deal();t=random.choice('♠♥');v='V' in h.k(t)
        if h.n(t)<4 or not 8<=h.p<=20 or kc(h,t)!=n or n==2 and v!=(sum(q.get('zw',0)>0 for q in L)%2==1) or not nieuw(h): continue
        break
      d='rdbl' if x=='dbl' else 'dbl';b='pas' if n in(1,4) else d if n!=2 else '5♠' if v else '5♥'
      L.append(vraag(f'Troef is {t}. Partner vraagt met 4SA, en de tegenstander rechts van je {"doubleert" if x=="dbl" else "biedt "+x}.',b,['pas',d]+(['5♣','5♦','5♥'] if x=='dbl' else ['5♥','5♠']),
       f'{n} keycard{"" if n==1 else "s"}. Na een {"doublet" if x=="dbl" else "tussenbod"}: {"redoublet" if x=="dbl" else "doublet"} is 0 of 3, pas is 1 of 4.'+(f' Met 2 keycards bied je de gewone stappen: 5♥ zonder en 5♠ met de troefvrouw. Je hebt {t}V {"wel" if v else "niet"}.' if n==2 else ''),'dopi',2 if n==2 else 0,'rkc',h,tb=1))
  return L
def kwant():
  L=[];vlak=besloten.vlak
  U={'3SA':'Vlak met 15 pt.: gewoon 3SA. Vanaf 16 pt. nodig je met 4SA uit voor slem.','4SA':'Vlak met 16-17 pt.: 4SA nodigt uit voor 6SA. Het vraagt geen azen.','6SA':'Vlak met 18+ pt.: samen heb je minstens 32 pt., dus 6SA.','pas':'14-15 pt. is een minimum: passen.'}
  for na,goed,plan,bij in(('1SA',vlak,[('3SA',15)]*5+[('4SA',16)]*5+[('4SA',17)]*5+[('6SA',18)]*4+[('6SA',19)],'Jij bent de partner van de openaar.'),
   ('1SA > 4SA',sa1,[('pas',14)]*3+[('pas',15)]*6+[('6SA',16)]*6+[('6SA',17)]*3,'Jij bent de openaar.')):
    for b,p in plan:
      while 1:
        h=deal()
        if h.p==p and goed(h) and een(na,h)==b and nieuw(h): break
      L.append({'na':na,'h':h.h,'bod':b,'waarom':'16-17 pt. is een maximum: 6SA.' if na!='1SA' and b=='6SA' else U[b],'bij':bij,'o':['pas','6SA'] if na!='1SA' else ['2SA','3SA','4SA','6SA'],'cv':'azen','vl':'kwant','zw':1 if p in(15,16,17,18) else 0})
  return L
if __name__=='__main__':
  U=json.load(open('vragen.json'));U.pop('_slem',None);sl=lambda q:q['na']+q.get('tekst','')+q['bod']+'.'.join(q.get('h') or [])
  had={sl(q) for l in U.values() for q in l};gezien|={tuple(q['h']) for l in U.values() for q in l if q.get('h')}
  random.seed(20261231);D=[vrouw(),heren(),dopi(),kwant()];uit=[q for l in D for q in l];assert len({sl(q) for q in uit}|had)==len(uit)+len(had)
  U['_slem']=uit;json.dump(U,open('vragen.json','w'),ensure_ascii=False,separators=(',',':'));print('slemvragen: vrouw, heren, dopi, 4SA na 1SA',[len(l) for l in D])
