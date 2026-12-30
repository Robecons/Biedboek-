# Centrale vastlegging. Uitgewerkt voor de 1SA-route; voor de rest wordt alleen afgeleid wat letterlijk of uit het vastgelegde vervolg blijkt.
import re
from besluit import hw3
NF,R1,MF='Niet forcing','Eén ronde forcing','Mancheforcing'
JA,NEE='Ja','Nee'
def velden(rows):
  V={((r['na']+' > ') if r['na'] else '')+r['bod']:r for r in rows if r['bod']}
  kind={}
  for r in rows:
    if r['bod']: kind.setdefault(r['na'],[]).append(r)
  def S(k,kern,aard,forc,pas,pt=None,verd=None,doel=None,vw=None,uitz=None,basis='biedboek'):
    r=V[k]; r['tekst']=kern; r['aard']=aard; r['forcing']=forc; r['pas']=pas; r['basis']=basis; r['vol']=True
    if pt is not None: r['pt']=pt
    for a,b in(('verd',verd),('doel',doel),('vw',vw),('uitz',uitz)):
      if b: r[a]=b
  N,K='Natuurlijk','Kunstmatig'; af='afgeleid'
  S('1SA','Evenwichtige hand met 14-17 punten.',N,NF,JA,verd='Mag: een 5 of 6 krt. ♣/♦, of precies 5 krt. ♥/♠ zonder 4 krt. in de andere hoge kleur.\nMag niet: 6 krt. ♥/♠, 5-5 in de hoge kleuren, singleton of renonce.\nMet 6-3-2-2 en een 6 krt. ♣/♦ open je altijd 1SA, niet 1♣ of 1♦.',basis=af)
  S('1SA > 2♣','Stayman: vraagt openaar naar een 4 of 5 krt. hoog. Belooft zelf niet altijd een 4 krt. hoog.',K,R1,NEE,'0-9','Eén van deze handen:\n• precies 4 krt. ♥ en/of ♠, met 8-9 pt.\n• geen 4 krt. ♥/♠, met 8 goede of 9 pt. (daarna 2SA)\n• 4-4-4-1 met minder dan 8 pt. (Garbage Stayman: vluchten uit 1SA)\n• 5-4 in ♥ en ♠',uitz='Vanaf 10 pt. met een 4 krt. ♥/♠ bied je 3♣.',basis=af)
  for t,M,o in(('2♦','♥','♠'),('2♥','♠','♥')):
    S(f'1SA > {t}',f'Transfer (Jacoby): toont minstens 5 krt. {M} en vraagt openaar {M} te bieden.',K,R1,NEE,'0+',f'Minstens 5 krt. {M}.',vw='Met elke kracht. Je volgende bod vertelt hoe sterk je bent.',basis=af)
    x='2'+M
    S(f'1SA > {t} > {x}','Neemt de transfer aan. Zegt niets extra over de hand.',K,NF,JA,'',basis=af)
    S(f'1SA > {t} > 3{M}',f'Neemt de transfer aan met een sprong: precies 4 krt. {M} en 17 pt.',N,None,None,'17',f'4 krt. {M}.')
    S(f'1SA > {t} > {x} > pas','Zwak: om te spelen.',N,NF,JA,'0-7',f'5 krt. {M}.','Eindbod')
    S(f'1SA > {t} > {x} > 2SA',f'8-9 pt. met precies 5 krt. {M}.',N,None,None,'8-9',f'Precies 5 krt. {M}.')
    S(f'1SA > {t} > {x} > 3{M}',f'8-9 pt. met 6 krt. {M}: openaar kiest pas, 3SA of 4{M}. Punten {hw3}',N,NF,JA,'8-9',f'6 krt. {M}.','Inviterend')
    S(f'1SA > {t} > {x} > 3SA',f'Manchekracht met precies 5 krt. {M}.',N,None,None,'10-15',f'Precies 5 krt. {M}.')
    S(f'1SA > {t} > {x} > 4{M}',f'Manchekracht met 6 krt. {M}. Punten {hw3}',N,None,None,'10+',f'6 krt. {M}.')
  for t,m,j,n in(('2♠','♣','2SA','3♣'),('2SA','♦','3♣','3♦')):
    S(f'1SA > {t}',f'Transfer: zwakke hand met 6 krt. {m}.',K,R1,NEE,'0-7',f'6 krt. {m}.',basis=af)
    S(f'1SA > {t} > {j}',f'Toont goede steun: minstens 3 krt. {m} met minimaal {m}V.',K,None,None,'',f'3+ krt. {m} met aas, heer of vrouw.')
    S(f'1SA > {t} > {n}',f'Geen goede steun: minder dan 3 krt. {m}, of 3 krt. zonder {m}V of hoger.',K,NF,JA,'',basis='biedboek')
    S(f'1SA > {t} > {j} > 3{m}',f'Speelt het contract in {m}.',N,NF,JA,'0-7',f'6 krt. {m}.','Eindbod')
    S(f'1SA > {t} > {j} > 3SA','Gokt op de manche, nu openaar goede steun heeft.',N,NF,JA,'0-7',f'6 krt. {m}.','Eindbod')
  S('1SA > 3♣','Niemeijer: vraagt openaar naar een 4 of 5 krt. hoog, met manchekracht.',K,MF,NEE,'10+','Precies 4 krt. ♥ en/of ♠.',uitz='Met 5-4 in de hoge kleuren noemt het biedboek 3♦ en 3♥. Welke route voorgaat, staat bij de open punten.',basis=af)
  S('1SA > 3♦','Tweekleurenhand met ♥ en manchekracht. Openaar biedt 3♥.',K,MF,NEE,'9/10+','5 krt. ♥ met 4 krt. ♠, of 5 krt. ♥ met een andere 5 krt.',basis=af)
  S('1SA > 3♥','Tweekleurenhand met ♠ en manchekracht. Openaar biedt 3♠.',K,MF,NEE,'9/10+','5 krt. ♠ met 4 krt. ♥, of 5 krt. ♠ met een andere 5 krt.',basis=af)
  S('1SA > 3SA','Om te spelen.',N,NF,JA,'10-14','Geen 4 krt. ♥/♠.','Eindbod',vw='Vanaf 10 goede of 11 pt.')
  p='1SA > 2♣'
  S(p+' > 2♦','Geen 4 of 5 krt. hoog.',K,NF,JA,'14-17','♥ en ♠ allebei hooguit 3 krt.',basis=af)
  S(p+' > 2♥','Precies 4 krt. ♥. Kan ook 4 krt. ♠ hebben.',N,NF,JA,'14-17','Precies 4 krt. ♥; ♠ hooguit 4 krt.',basis=af)
  S(p+' > 2♠','Precies 4 krt. ♠ en geen 4 krt. ♥.',N,NF,JA,'14-17','Precies 4 krt. ♠; ♥ hooguit 3 krt.',basis=af)
  for b,M,q in(('3♣','♥','14-15'),('3♦','♠','14-15'),('3♥','♥','16-17'),('3♠','♠','16-17')):
    S(p+' > '+b,f'Precies 5 krt. {M} met {"minimum" if q=="14-15" else "maximum"}.',N if b[1]==M else K,None,None,q,f'Precies 5 krt. {M}.')
  S(p+' > 2♦ > pas','Zwakke 4-4-4-1: speelt 2♦.',N,NF,JA,'< 8','4-4-4-1.','Eindbod')
  for M,o in('♥♠','♠♥'):
    S(p+' > 2♦ > 2'+M,f'Zwak met 5 krt. {M} en 4 krt. {o}.',N,None,None,'0-7',f'Precies 5 krt. {M} en 4 krt. {o}.')
    S(p+' > 2♦ > 3'+M,f'8-9 pt. met 5 krt. {M} en 4 krt. {o}.',N,None,None,'8-9',f'Precies 5 krt. {M} en 4 krt. {o}.')
  S(p+' > 2♦ > 2SA','Inviterend: vraagt openaar naar 3SA met een maximum.',N,NF,JA,'8-9','Met of zonder 4 krt. ♥/♠.','Inviterend',vw='8 goede of 9 pt.; met een 4 krt. hoog 8-9 pt.')
  S(p+' > 2♥ > 2SA','Inviterend zonder fit in ♥ en zonder 4 krt. ♠.',N,NF,JA,'8-9','♥ en ♠ allebei hooguit 3 krt.','Inviterend',vw='8 goede of 9 pt.')
  S(p+' > 2♠ > 2SA','Inviterend zonder fit in ♠.',N,NF,JA,'8-9','Hooguit 3 krt. ♠; kan 4 krt. ♥ hebben.','Inviterend')
  for M in '♥♠':
    S(p+f' > 2{M} > pas',f'Zwakke hand: speelt 2{M}. Heb je steun, dan tel je punten na herwaardering.',N,NF,JA,'< 8',doel='Eindbod')
    S(p+f' > 2{M} > 3{M}',f'Inviterend met steun in {M}. Punten {hw3}',N,NF,JA,'8-9',f'4 krt. {M}.','Inviterend',basis=af)
  S(p+' > 2♥ > 2♠','Inviterend met 4 krt. ♠ en geen fit in ♥. Openaar kiest ♠ of SA.',N,NF,JA,'8-9','Precies 4 krt. ♠; ♥ hooguit 3 krt.','Inviterend')
  for x in '♦♥♠':
    S(p+f' > 2{x} > 2SA > pas','Minimum: neemt de uitnodiging niet aan.',N,NF,JA,'14-16',doel='Eindbod',vw='Met 16 pt. telt of het "16 goede" zijn.')
    S(p+f' > 2{x} > 2SA > 3SA','Maximum: neemt de uitnodiging aan.',N,NF,JA,'16-17',doel='Eindbod',vw='16 goede of 17 pt.')
  q=p+' > 2♥ > 2♠'
  S(q+' > pas',f'Minimum met 4 krt. ♠: speelt 2♠. Punten {hw3}',N,NF,JA,'14-16','4 krt. ♠.','Eindbod'); S(q+' > 2SA','Minimum zonder 4 krt. ♠.',N,NF,JA,'14-16','Hooguit 3 krt. ♠.')
  S(q+' > 3SA','Maximum zonder 4 krt. ♠.',N,NF,JA,'16-17','Hooguit 3 krt. ♠.','Eindbod',vw='16 goede of 17 pt.'); S(q+' > 4♠',f'Maximum met 4 krt. ♠. Punten {hw3}',N,NF,JA,'16+','4 krt. ♠.','Eindbod',vw='16 goede of 17 pt.')
  n='1SA > 3♣'
  S(n+' > 3♦','Geen 5 krt. hoog, wel minstens één 4 krt. hoog.',K,MF,NEE,'14-17','4 krt. ♥ en/of 4 krt. ♠.',basis=af)
  for M in '♥♠': S(n+' > 3'+M,f'Precies 5 krt. {M}.',N,MF,NEE,'14-17',f'Precies 5 krt. {M}.',basis=af)
  S(n+' > 3SA','Geen 4 of 5 krt. hoog.',N,NF,JA,'14-17','♥ en ♠ allebei hooguit 3 krt.',basis=af)
  S(n+' > 3♦ > 3♥','Toont 4 krt. ♠. Je biedt de hoge kleur die je níet hebt.',K,MF,NEE,'10+','4 krt. ♠, geen 4 krt. ♥.',basis=af)
  S(n+' > 3♦ > 3♠','Toont 4 krt. ♥. Je biedt de hoge kleur die je níet hebt.',K,MF,NEE,'10+','4 krt. ♥, geen 4 krt. ♠.',basis=af)
  S(n+' > 3♦ > 4♦','Toont 4 krt. ♥ én 4 krt. ♠. Openaar kiest.',K,MF,NEE,'10+','4 krt. ♥ en 4 krt. ♠.',basis=af)
  S(n+' > 3♦ > 3SA','Geen 4 krt. hoog.',N,NF,JA,'10+',basis=af)
  for t,M in(('3♦','♥'),('3♥','♠')):
    S(f'1SA > {t} > 3{M}','Verplicht: biedt de volgende kleur.',K,MF,NEE,'',basis=af)
    b=f'1SA > {t} > 3{M} > '
    S(b+'3SA',f'5 krt. {M} en 4 krt. in de andere hoge kleur.',N,None,None,'9/10+')
    for y in '♣♦': S(b+'4'+y,f'5 krt. {M} en 5 krt. {y}.',N,None,None,'9+',f'5-5 in {M} en {y}.')
    S(b+'4♥','5 krt. ♥ en 5 krt. ♠.',N,None,None,'9+','5-5 in ♥ en ♠.')
  # na een tussenbod op 1SA
  S('1SA > (dbl) > rdbl','Voor straf: jullie kunnen 1SA geredoubleerd spelen.',N,None,None,'8-9')
  for X in '♣♦♥♠':
    c=f'1SA > (2{X}) > '
    S(c+'dbl','Strafdoublet.',N,None,None,'8-9',vw='8 goede of 9 pt. Let op kwetsbaarheid.')
    for r in kind[c[:-3]]:
      b=r['bod'];y=b[1:]
      if b[0]=='2' and b!='2SA': S(c+b,f'Zwak met minstens 5 krt. {y}: concurreren.',N,None,None,'0-7',f'5+ krt. {y}.')
      elif b=='3'+X: S(c+b,'Hun kleur bieden: Stayman met manchekracht.',K,MF,NEE,'10+')
      elif b[0]=='3' and b!='3SA': S(c+b,f'Eigen kleur {y} met manchekracht.',N,MF,NEE,'10+')
    S(c+'2SA','Lebensohl: openaar moet 3♣ bieden. Daarna vertel je wat je hebt.',K,R1,NEE,'0-7 of 10-15','Zwak met een lange kleur, of manchekracht zonder stop in hun kleur.',basis=af)
    S(c+'3SA',f'Om te spelen, mét {X}-stop.',N,NF,JA,'10-15',f'{X}-stop.','Eindbod')
    S(c+'2SA > 3♣','Verplicht antwoord. Zegt niets over ♣.',K,NF,JA,'',basis=af)
    for r in kind[c+'2SA > 3♣']:
      b=r['bod'];y='♣' if b=='pas' else b[1:]
      if b=='3SA': S(c+'2SA > 3♣ > 3SA',f'Manchekracht zónder {X}-stop. Openaar past alleen met een stop.' if False else f'Manchekracht zónder {X}-stop.',N,None,None,'10-15',f'Geen {X}-stop.')
      else: S(c+'2SA > 3♣ > '+b,f'Zwak met {y}.',N,NF if b=='pas' else None,JA if b=='pas' else None,'0-7',f'{"6+" if y in "♣♦" else "5+"} krt. {y}.')
  # overige delen: alleen wat blijkt
  for k,r in V.items():
    if r.get('vol'): continue
    t=r['tekst'];sub=kind.get(k,[]);own=[x for x in sub if x['bod'][0]!='(']
    f=p=b=None
    if r['bod'].startswith('(') : continue
    if re.search(r'(?<!niet )(?<!niet-)[Mm]ancheforcing',t) and 'óf' not in t and 'niet mancheforcing' not in t: f,p,b=MF,NEE,'biedboek'
    elif 'ondeforcing' in t: f,p,b=R1,NEE,'biedboek'
    elif re.search(r'[Nn]iet forcing',t): f,p,b=NF,JA,'biedboek'
    elif r['bod']=='pas' or re.search(r'[Oo]m te spelen|(Openaar|Partner) past',t): f,p,b=NF,JA,'biedboek'
    elif 'verplicht 3♣' in t or any(x['tekst'].startswith('Verplicht') for x in own): f,p,b=R1,NEE,'afgeleid'
    elif any(x['bod']=='pas' for x in own): f,p,b=NF,JA,'afgeleid'
    r['forcing'],r['pas'],r['basis']=f,p,b or 'biedboek'
    if re.search(r'om te spelen|Om te spelen',t): r['doel']='Eindbod'
    elif 'nviterend' in t: r['doel']='Inviterend'
    m=re.match(r'[1-7](♣|♦|♥|♠)$',r['bod'])
    if re.search(r'Stayman|[Tt]ransfer|Jacoby|Niemeijer|[Rr]elay|[Cc]heckback|Raptor|Multi:|[Ss]plinter|Lebensohl:|[Cc]uebid|^Verplicht|Muiderberg|Wereldconventie|Walsh|-stop\b|Checkback',t) or re.search(r'fit-onderzoek',t): r['aard']=K
    elif m and re.search(r'\d\+? krt\. '+m[1],t): r['aard']=N
  for r in rows:
    if not r['bod']: continue
    if not r['na'] and r['bod'] in('1♣','1♦','1♥','1♠'): r['pt']='12+, of lichter (regel van 20)'
  V['1♥']['tekst']='Minstens 5 krt. ♥. Openen met elke 12-punter, of lichter als de regel van 20 klopt.'
  V['1♠']['tekst']='Minstens 5 krt. ♠. Openen met elke 12-punter, of lichter als de regel van 20 klopt.'
  V['1♣']['tekst']='Minstens 2 krt. ♣. Openen met elke 12-punter, of lichter als de regel van 20 klopt. Met 4-4 of 5-5 in ♣ en ♦ open je altijd 1♦.'
  V['1♦']['tekst']='Minstens 4 krt. ♦. Openen met elke 12-punter, of lichter als de regel van 20 klopt. Met 4-4 of 5-5 in ♣ en ♦ open je altijd 1♦.'
  for M in '♥♠': V['1'+M]['uitz']=f'Met 6 krt. {M} en 9-11 pt. gaat 2♦ Multi voor, behalve met een 5 krt. ♣/♦ ernaast, of met 10-11 pt. en 4 krt. in de andere hoge kleur. Met 10 pt. open je alleen als de regel van 20 klopt. Met een 7 krt. {M} en 9-11 pt. gaat 1{M} voor 3{M} als de regel van 20 klopt. Met 5-5 in ♥ en ♠ open je 1♠ en bied je daarna ♥.'
  for x in '♣♦♥♠': V['1'+x]['vw']='Regel van 20: punten plus de lengte van je twee langste kleuren is minstens 20. Een kale H, V of B telt daarbij één punt minder.'
  for r in rows:  # oude losse vragen gaan naar het register
    r.pop('vraag',None)
# ---------------- register van open punten
OPEN=[
dict(id='vijfvier',soort='Tegenstrijdig of geen voorrang',titel='5-4 in ♥ en ♠ tegenover 1SA',na='1SA',raakt=['1SA > 2♣','1SA > 2♦','1SA > 2♥','1SA > 3♣','1SA > 3♦','1SA > 3♥','1SA > 2♣ > 2♦ > 2♥','1SA > 2♣ > 2♦ > 2♠','1SA > 2♣ > 2♦ > 3♥','1SA > 2♣ > 2♦ > 3♠'],
 vast='2♣ kan 5-4 in de hoge kleuren zijn. 2♦/2♥ toont elke 5 krt. ♥/♠. 3♦/3♥ toont 5-4 met 9/10+ pt. En met 10+ en een 4 krt. hoog bied je 3♣.',
 onduidelijk='Welke van die routes gaat voor als je precies 5-4 hebt?',keuzes=['t/m 9 pt. via 2♣, vanaf 10 pt. via 3♦ of 3♥. Jacoby en 3♣ gelden dan niet met 5-4.','Altijd Jacoby met de 5 krt.; de 4 krt. laat je dan zitten.'],
 hand=['HB974','AV63','85','72'],voorstel='Keuze 1. Dan krijgt elke route in het biedboek een eigen plek en vind je ook de fit in de 4 krt.'),
dict(id='4441',soort='Onduidelijk',titel='Garbage Stayman: welke 4-4-4-1?',na='1SA',raakt=['1SA > 2♣','1SA > 2♣ > 2♦ > pas'],vast='2♣ mag met 4-4-4-1 en minder dan 8 pt. Na 2♦ pas je.',onduidelijk='Moet de singleton in ♣ zitten? Met een singleton ♦ speel je na 2♦ in je kortste kleur.',keuzes=['Alleen met een singleton (of renonce) ♣.','Met elke 4-4-4-1.'],hand=['V874','B963','T852','7'],voorstel='Keuze 1. Dan kun je op 2♦, 2♥ en 2♠ altijd passen met minstens 4 krt. steun.'),
dict(id='sprongantwoord',soort='Ontbreekt',titel='Stayman: openaar toont een 5 krt. hoog',na='1SA > 2♣ > 3♣',raakt=['1SA > 2♣ > 3♣','1SA > 2♣ > 3♦','1SA > 2♣ > 3♥','1SA > 2♣ > 3♠'],vast='Openaar biedt 3♣/3♦ (14-15 pt.) of 3♥/3♠ (16-17 pt.) met een 5 krt. hoog.',onduidelijk='Wat doet bijbieder daarna? Met een zwakke Garbage-hand zit je al op 3-niveau, en 3♣ en 3♦ zijn kunstmatig, dus daar kun je niet op passen.',keuzes=['Zwak: 3 in de getoonde kleur of passen. 8-9 pt. met fit: de manche.','Garbage Stayman alleen spelen als je dit risico accepteert, met eigen antwoorden.'],hand=['V874','B963','T852','7'],voorstel='Keuze 1. Bijbieder heeft bij Garbage altijd minstens 4 krt. mee.'),
dict(id='goede',soort='Onduidelijk',titel='Wat zijn "goede" punten?',na='1SA',raakt=['1SA > 2♣ > 2♦ > 2SA','1SA > 2♣ > 2♥ > 2SA','1SA > 2♣ > 2♠ > 2SA','1SA > 3SA'],vast='Het biedboek noemt 8 goede, 10 goede en 16 goede punten.',onduidelijk='Wanneer is een hand "goed"? Er staat alleen een uitleg bij slem.',keuzes=['Goed = een 5 krt. of minstens twee tienen of negens bij honneurs; 4-3-3-3 is nooit goed.','Eigen inzicht, zonder vaste regel.'],voorstel='Keuze 1, omdat jullie bij slem al dezelfde kenmerken noemen.'),
dict(id='vijfvijf',soort='Tegenstrijdig of geen voorrang',titel='5-5 in ♥ en ♠ tegenover 1SA',na='1SA',raakt=['1SA > 3♦','1SA > 3♥','1SA > 3♦ > 3♥ > 4♥','1SA > 3♥ > 3♠ > 4♥'],vast='Zowel 3♦ als 3♥ kan 5-5 in de hoge kleuren zijn; 4♥ laat dat daarna zien.',onduidelijk='Via welke van de twee begin je?',keuzes=['Altijd via 3♥ (♠ eerst), daarna 4♥.','Altijd via 3♦ (♥ eerst), daarna 4♥.'],voorstel='Keuze 1. Na 3♥ - 3♠ - 4♥ kan openaar passen of 4♠ kiezen, zonder hoger te gaan.'),
dict(id='slem1sa',soort='Ontbreekt',titel='15 of meer punten tegenover 1SA',na='1SA',raakt=['1SA > 3SA'],vast='3SA is 10-14 pt. Klein slem in SA onderzoek je vanaf samen 32 pt.',onduidelijk='Wat bied je met 15+ pt. en een vlakke hand?',keuzes=['4SA inviterend met 15-16, 6SA met 17+.','4SA vraagt azen, zoals nu in het slemhoofdstuk staat.']),
dict(id='zeslaag',soort='Ontbreekt',titel='6 krt. ♣ of ♦ met 8 of meer punten',na='1SA',raakt=['1SA > 2♠','1SA > 2SA'],vast='De transfers naar ♣ en ♦ zijn 0-7 pt.',onduidelijk='Wat bied je met een 6 krt. laag en 8+ pt. zonder 4 krt. hoog?',keuzes=['8-9 pt. via 2♣ inviteren, 10+ pt. direct 3SA.','De transfer ook met 8+ pt. gebruiken.']),
dict(id='zesvier',soort='Ontbreekt',titel='6-4 in ♥ en ♠ tegenover 1SA',na='1SA',raakt=['1SA > 2♣','1SA > 2♦','1SA > 2♥'],vast='Voor 5-4 en 5-5 zijn er biedingen.',onduidelijk='Wat bied je met 6-4 in de hoge kleuren?',keuzes=['Behandelen als een 6 krt.: Jacoby.','Behandelen als 5-4.']),
dict(id='2sa19',soort='Onduidelijk',titel='2SA openen met 19 punten',na='',raakt=['2SA'],vast='2SA is 20-22 pt., "of 19 pt. 2+ krt. ♣". Na 1♣/1♦ en een bijbod toont 2SA ook 18-19 pt.',onduidelijk='Wanneer open je met 19 pt. 2SA, en wanneer 1♣ of 1♦?',keuzes=['19 pt. zonder 4 krt. ♦ en zonder 5 krt. hoog: 2SA in plaats van een 1♣ met weinig ♣.','19 pt. altijd eerst 1 in een kleur.']),
dict(id='multi9',soort='Ontbreekt',titel='Multi met negen slagen',na='2♦ > 2SA',raakt=['2♦ > 2SA'],vast='Voor 9-11 pt. en voor 25-26 pt. zijn er antwoorden op 2SA.',onduidelijk='Wat antwoordt openaar met negen slagen in een kleur?',keuzes=['Zijn kleur op 4-niveau.','Anders.'],voorstel='Keuze 1. Je hebt dit op 25 december naar later verschoven.'),
dict(id='landy',soort='Ontbreekt',titel='Antwoorden op Multi Landy',na='(1SA sterk)',raakt=['(1SA sterk) > 2♣','(1SA sterk) > 2♦','(1SA sterk) > 2♥','(1SA sterk) > 2♠','(1SA sterk) > 2SA'],vast='De volgbiedingen zelf zijn vastgelegd.',onduidelijk='Hoe biedt partner daarna verder?',keuzes=['Uitwerken als eigen onderwerp.'],voorstel='Je hebt dit op 25 december naar later verschoven.'),
]
