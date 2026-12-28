# Soorten vragen per onderwerp: de regels op het scherm "Indeling per niveau", waar de beheerder zelf aangeeft hoe moeilijk iets is.
# Per onderwerp: (id, omschrijving, biedverloop, juiste bod). De eerste regel die past geldt. Bij vragen met een eigen kop staat die, of het soort vraag, in plaats van het biedverloop.
# Een lege omschrijving hoort bij de regel met dezelfde id. 'elders': deze vragen staan ook bij een ander onderwerp en worden daar ingedeeld.
# Verander de id's niet: daar hangen de keuzes aan. bundel.py zet het resultaat in bundels.json en stopt als een vraag nergens past.
import re
K='[♣♦♥♠]';L='[♣♦]';M='[♥♠]';A='.*'
S={
'stayman':[('vraag','Na 1SA: met welke hand bied je 2♣?','1SA',A),('openaar','Openaar antwoordt op 2♣','1SA > 2♣',A),('verder','Antwoorder gaat verder na 2♦, 2♥ of 2♠',f'1SA > 2♣ > 2{K}',A),('slot','Openaar beslist na de uitnodiging','1SA > 2♣ > 2.*',A)],
'jacoby':[('vraag','Na 1SA: transfer naar ♥ of ♠','1SA',A),('dbl','Transfer nadat zij 1SA doubleren',r'1SA > \(dbl\)',A),('openaar','Openaar voert de transfer uit of springt','1SA > 2.',A),('verder','Antwoorder na de transfer: passen, uitnodigen of manche','1SA > 2. > 2.',A),('vraag2','Na 2SA: transfer naar ♥ of ♠','2SA',A),('openaar2','Na 2SA: openaar voert de transfer uit of springt','2SA > 3.',A)],
'minor':[('vraag','Na 1SA: transfer naar ♣ of ♦','1SA',A),('dbl','Dezelfde transfer nadat zij 1SA doubleren',r'1SA > \(dbl\)',A),('openaar','Openaar laat zien of er goede steun is','1SA > 2.*',A)],
'niemeijer':[('vraag','Na 1SA: met welke hand bied je 3♣?','1SA',A),('dbl','3♣ nadat zij 1SA doubleren',r'1SA > \(dbl\)',A),('openaar','Openaar antwoordt op 3♣','[12]SA > 3♣',A),('verder','Antwoorder gaat verder na 3♦','[12]SA > 3♣ > 3♦',A),('vraag2','Na 2SA: met welke hand bied je 3♣?','2SA',A)],
'sa2':[('hoog','Eerste antwoord: vragen naar of tonen van ♥ en ♠, of gewoon SA','2SA','3[♣♦♥]|3SA|pas'),('hoogslem','6-kaart met sleminteresse: 4♣, 4♦ of 4♥','2SA','4.'),('laagvraag','3♠: wanneer bied je dat?','2SA','3♠'),('laagverder','Antwoorder na 3♠ - 4♣','2SA > 3♠ > 4♣',A),('laagrkc','Openaar antwoordt op 4SA met ♣ als troef','2SA > 3♠ > 4♣ > 4SA',A),('niemeijer','Openaar antwoordt op 3♣ (Niemeijer)','2SA > 3♣',A),('niemeijerna','Antwoorder na 3♣ - 3♦','2SA > 3♣ > 3♦',A),('transfer','Openaar na de transfer 3♦','2SA > 3♦',A)],
'tweehoog':[('vraag','Na 1SA: 3♦ of 3♥ met een tweekleurenhand','1SA',A),('verder','Daarna je tweede kleur laten zien','1SA > 3.*',A)],
'gewoon1sa':[('manche','Passen of 3SA','1SA','pas|3SA'),('elders','','1SA','4SA|6SA'),('dbl','Passen of 3SA nadat zij 1SA doubleren',r'1SA > \(dbl\)',A),('elders','','1SA > 4SA',A)],
'kwant':[('vraag','Na 1SA: 3SA, 4SA of 6SA?','1SA',A),('openaar','Openaar na 4SA: passen of 6SA','1SA > 4SA',A)],
'walsh':[('antwoord','1♦, 1♥ of 1♠ na 1♣','1♣',A),('dbl','Hetzelfde nadat zij 1♣ doubleren',r'1♣ > \(dbl\)',A)],
'inverted':[('antwoord','Sterk of zwak verhogen in ♣ of ♦','1.',A),('dbl','Hetzelfde nadat zij doubleren',r'1. > \(dbl\)',A)],
'invertedna':[('openaar','Openaar na 1♣ - 2♣ of 1♦ - 2♦','1. > 2.',A)],
'nasteun':[('antwoorder','Antwoorder telt opnieuw: passen, uitnodigen of manche',f'1{L} > 1{M} > 2{M}',A),('openaar','Openaar telt opnieuw na 3♥ of 3♠',f'1{L} > 1{M} > 2{M} > 3{M}',A)],
'naopen':[('na1ruit','Openaar na 1♣ - 1♦ (Walsh)','1♣ > 1♦',A),('na2klaver','Openaar na 1♦ - 2♣','1♦ > 2♣',A),('steun','Na 1♥ of 1♠: partner steunen','1. > 1♥','[234]♥'),('steun','','1. > 1♠','[234]♠'),('sa','Na 1♥ of 1♠: SA bieden',f'1. > 1{M}','.SA'),('kleur','Na 1♥ of 1♠: eigen kleur of tweede kleur',f'1. > 1{M}',A)],
'gewoonlaag':[('sa','1SA, 2SA of 3SA na 1♣ of 1♦',f'1{L}','.SA'),('kleur','Een kleur bieden na 1♣ of 1♦, ook met een sprong',f'1{L}',A),('dbl','Dezelfde antwoorden nadat zij doubleren',r'1. > \(dbl\)',A)],
'major':[('steun','2, 3 of 4 in partners kleur',f'1{M}',A),('dbl','Hetzelfde nadat zij doubleren',r'1. > \(dbl\)',A)],
'trial':[('openaar','Openaar na 1♥ - 2♥ of 1♠ - 2♠: passen, trial bid of manche','(1♥ > 2♥|1♠ > 2♠)',A),('na2sa','Partner beslist na 2SA','1. > 2. > 2SA',A),('nakleur','Partner beslist na een trial bid in een kleur','1. > 2. > ..',A)],
'relay':[('antwoord','2♣ of 2♦ na 1♥ of 1♠',f'1{M}',A),('dbl','Hetzelfde nadat zij doubleren',r'1. > \(dbl\)',A)],
'gewoonhoog':[('sa','1SA, 2SA of 3SA na 1♥ of 1♠',f'1{M}','.SA'),('kleur','Een nieuwe kleur na 1♥ of 1♠, ook met een sprong',f'1{M}',A),('dbl','Dezelfde antwoorden nadat zij doubleren',r'1. > \(dbl\)',A)],
'na1s':[('steun','Steun in ♠: 2♠, 3♠ of 4♠',A,'.♠'),('tweede','Een tweede kleur, met of zonder sprong',A,'.[♣♦]'),('rest','1SA, 2♥ of 3♥',A,A)],
'twoway':[('vraag','Antwoorder na 1SA: 2♣, 2♦ of je eigen kleur',f'1{L} > 1{M} > 1SA',A),('na2klaver','Antwoorder na 2♣ - 2♦',f'1{L} > 1{M} > 1SA > 2♣ > 2♦',A),('openaar','Openaar antwoordt op 2♦',f'1{L} > 1{M} > 1SA > 2♦',A),('na2ruit','Antwoorder na 2♦ - 2SA',f'1{L} > 1{M} > 1SA > 2♦ > 2SA',A)],
'checkback2':[('openaar','Openaar antwoordt op 3♣ na 2SA',A,A)],
'vierde':[('punten','Hoeveel punten beloof je met de vierde kleur?','Hoeveel punten.*',A),('openaar','Openaar antwoordt op de vierde kleur','Wat antwoord.*',A)],
'tweeklaver':[('open','Wanneer open je 2♣?','','2♣'),('antwoord','Antwoorden op 2♣','2♣',A),('tussen','Antwoorden nadat zij 2♦ volgen',r'2♣ > \(2♦\)',A),('na2sa','Openaar na 2♣ - 2SA','2♣ > 2SA',A),('na2ruit','Openaar na 2♣ - 2♦','2♣ > 2♦',A)],
'multi':[('open','Wanneer open je 2♦?','','2♦'),('antwoord','Antwoorden op 2♦','2♦',A),('na2h','Openaar na 2♦ - 2♥','2♦ > 2♥',A),('na2s','Openaar na 2♦ - 2♠, met herwaarderen','2♦ > 2♠',A),('na2sa','Openaar na 2♦ - 2SA','2♦ > 2SA',A)],
'strict':[('open','Wanneer open je 2♥ of 2♠?','',A),('antwoord','Antwoorden op 2♥ en 2♠','2.',A),('na2sa','Openaar na 2SA','2. > 2SA',A)],
'gewoonopen':[('open','Toch 1♥, 1♠ of 3♥ openen','','[13].'),('pas','Passen in plaats van openen','','pas')],
'negatief':[('dbl','Negatief doublet',A,'dbl'),('kleur','Een eigen kleur in plaats van doublet',A,A)],
'sa1volg':[('sa','1SA na hun volgbod op 1♣ of 1♦',A,A)],
'steunlaag':[('steun','2 of 3 in partners ♣ of ♦ na hun volgbod',A,A)],
'support':[('kleur','Openaar na 1♥ en hun 1♠: doublet, steun of iets anders',r'.*\(1♠\)',A),('dbl','Openaar na hun doublet: redoublet of steun',r'.*\(dbl\)',A)],
'leb1sa':[('na2klaver','Eerste bod na 1SA - (2♣)',r'1SA > \(2♣\)',A),('nahoger','Eerste bod na 1SA - (2♦), (2♥) of (2♠)',r'1SA > \(2.\)',A),('verder','Na 2SA - 3♣: vertellen wat je hebt',r'1SA > \(2.\) > 2SA > 3♣',A)],
'leb1k':[('oplaag','Eerste bod na 1♣ of 1♦ en hun zwakke 2',f'1{L} > '+r'\(2.\)',A),('ophoog','Eerste bod na 1♥ en hun zwakke 2♠',r'1♥ > \(2.\)',A),('verder','Na 2SA - 3♣: vertellen wat je hebt',r'1. > \(2.\) > 2SA > 3♣',A)],
'na1hoog':[('steun','Partners kleur verhogen',r'1♥ > .*','.♥'),('steun','',r'1♠ > .*','.♠'),('cue','Hun kleur bieden als uitnodiging',r'.*\(1♠\)','2♠'),('cue','',r'.*\(2♣\)','3♣'),('cue','',r'.*\(2♦\)','3♦'),('cue','',r'.*\(2♥\)','3♥'),('dbl','Doublet',A,'dbl'),('sa','SA bieden met dekking',A,'.SA'),('pas','Passen',A,'pas'),('kleur','Een nieuwe kleur',A,A)],
'na1sa':[('dbl','Passen of doubleren voor straf',A,'pas|dbl'),('kleur','Een eigen kleur bieden',A,A)],
'openaar':[('pas','Passen of 1SA, met of zonder dekking',A,'pas|1SA'),('dbl','Doublet',A,'dbl'),('kleur','Een kleur of 2SA bieden',A,A)],
'heropen':[('pas','Passen, 1SA of redoublet',A,'pas|1SA|rdbl'),('kleur','Een kleur bieden',A,A)],
'infodbl':[('dbl','Wanneer doubleer je hun opening?',r'\(1.\)',A),('antwoord','Partner antwoordt op het doublet',r'\(1.\) > dbl',A),('steun','Partner nadat zij hun kleur steunen',r'\(1.\) > dbl > .*',A)],
'raptor':[('bied','Wanneer bied je 1SA als Raptor?',r'\(1.\)',A),('antwoord','Partner antwoordt op Raptor',r'\(1.\) > 1SA',A)],
'tweekleuren':[('cue','Hun kleur bieden met een tweekleurenhand',A,'2.'),('sa','2SA met de twee andere kleuren',A,'2SA')],
'gewoonvolg':[('laag','Volgbod op 1-niveau',A,'1.'),('hoog','Volgbod op 2-niveau',A,'2.')],
'navolg':[('antwoord','Partner na ons volgbod: passen, steunen, nieuwe kleur of cuebid',A,A)],
'landy':[('bied','Welk bod na hun sterke 1SA?',r'\(1SA sterk\)',A),('na2klaver','Partner na onze 2♣ (♥ en ♠)',r'.* > 2♣',A),('na2ruit','Partner na onze 2♦ (een lange ♥ of ♠)',r'.* > 2♦',A),('nahoog','Partner na onze 2♥ of 2♠ (Muiderberg)',r'.* > 2[♥♠]',A),('na2sa','Partner na onze 2SA (♣ en ♦)',r'.* > 2SA',A)],
'zwak2':[('dbl','Doublet op hun zwakke 2',r'\([^)]*\)','dbl'),('vijfvijf','4♣, 4♦ of 4♥ met een 5-5 (Wereldconventie)',r'\(2♠\)','4[♣♦♥]'),('vijfvijf','',r'\(2♥\)','4[♣♦♥]'),('vijfvijf','',r'\(2♦ zwak\)','4[♣♦]'),('kleur','Een eigen kleur of SA op hun zwakke 2',r'\([^)]*\)',A),('nadbl','Partner antwoordt op ons doublet',r'\([^)]*\) > dbl',A),('lebensohl','Na doublet, 2SA en 3♣: vertellen wat je hebt',r'.* > dbl > 2SA > 3♣',A),('navolg','Partner na ons volgbod 2♥ of 2♠',r'\([^)]*\) > 2.',A)],
'tegenmulti':[('dbl','Passen of doubleren',A,'pas|dbl'),('kleur','Een eigen kleur of 2SA bieden',A,A)],
'controles':[('bied','Welke controle bied je?',A,A)],
'slemzone':[('zone','Manche, klein slem of groot slem, op basis van jullie punten',A,A)],
'rkc':[('antwoord','Antwoord op 4SA: hoeveel keycards?',r'4SA \(troef\)',A)],
'dopi':[('ropi','Zij doubleren 4SA (ROPI)','.*doubleert.*',A),('dopi','Zij bieden iets over 4SA (DOPI)',A,A)],
'vrouw':[('vraag','Met welk bod vraag je naar de troefvrouw?','vrouw vragen',A),('antwoord','Antwoorden of je de troefvrouw hebt, en welke heer erbij','troefvrouw',A)],
'heren':[('vraag','Met welk bod vraag je naar heren?','heren vragen',A),('antwoord','Antwoorden hoeveel heren je hebt','heren',A)],
'azen':[('antwoord','Antwoord op 4SA in SA: hoeveel azen?',r'4SA \(in SA\)',A)],
}
# Geeft (1) per soort [id, omschrijving, aantal vragen per moeilijkheid, moeilijkheid van de meeste vragen, plaats van twee voorbeelden in de vragenlijst] en (2) per vraag een teken: het nummer van de soort
# Slemvragen uit slem.py, en onderwerpen met één niveau die pas laat aan bod komen (trap 3), beginnen minstens op Gevorderd: de moeilijkheid per vraag vergelijkt alleen binnen het onderwerp.
def soorten(ow,q,n,trap):
  R=S.get(ow,[]);g={};bij=[]
  for i,(v,m) in enumerate(zip(q,n)):
    kop=v.get('kop') or '';waar=v['na'] if v['na'] or not kop else v['vl'] if v.get('vl') in('vrouw vragen','troefvrouw','heren vragen','heren') else v['tekst'] if ow=='dopi' else kop
    k=next((r[0] for r in R if re.fullmatch(r[2],waar) and re.fullmatch(r[3],v['bod'])),None)
    assert k,('soorten.py: geen soort voor',ow,waar,v['bod'])
    bij.append(k)
    if k!='elders': g.setdefault(k,[]).append((int(m),i,v))
  uit=[]
  for k in dict.fromkeys(r[0] for r in R if r[0]!='elders'):
    l=g.get(k);assert l,('soorten.py: geen vragen bij',ow,k)
    c=[sum(x[0]==j for x in l) for j in(1,2,3)];nu=1+c.index(max(c));e=[(i,v) for m,i,v in l if m==nu];a=e[0][1]
    # Het tweede voorbeeld liefst met een ander bod, en als het kan na een ander biedverloop
    e2=sorted(e[1:],key=lambda x:(x[1]['bod']==a['bod'],x[1]['na']==a['na']))[:1]
    uit.append([ow+'-'+k,next(r[1] for r in R if r[0]==k and r[1]),c,max(nu,2) if any(v.get('vl') for _,_,v in l) or trap==3 and set(n)=={'1'} else nu,[i for i,_ in e[:1]+e2]])
  volg=[x[0][len(ow)+1:] for x in uit];assert len(volg)<36
  return uit,''.join('-' if k=='elders' else '0123456789abcdefghijklmnopqrstuvwxyz'[volg.index(k)] for k in bij)
