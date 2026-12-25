# Aanvullingen na de controle regel voor regel met het Word-document
def aanvul(rows,D):
  V={(r['na'],r['bod']):r for r in rows}
  def plus(na,bod,t):  # tekst achteraan toevoegen
    r=V[(na,bod)]; r['tekst']=(r['tekst']+(' ' if not t.startswith('\n') else '')+t).strip()
  def intro(na,t,h=None,groep=None):
    if (na,'') in V: r=V[(na,'')]; r['tekst']=(r['tekst']+'\n'+t).strip()
    else:
      r={'na':na,'bod':'','pt':'','tekst':t,'hfst':h or next(x['hfst'] for x in rows if x['na']==na)}
      if groep: r['groep']=groep
      rows.append(r); V[(na,'')]=r
  intro('','Basis: vijfkaart hoog. Je opent volgens de regel van 20 (punten plus de lengte van je twee langste kleuren is minstens 20) en met elke 12-punter.\nVierde hand in de uitpas: regel van 15 (punten plus aantal schoppen is minstens 15).','Basissysteem in een overzicht','Wij openen')
  for M in '♥♠': plus('1'+M+' > 2'+M,'pas','Een opening met de regel van 20 is na herwaardering doorgaans 13-14 pt.')
  plus('','2♥','Met 6 krt. ♥ en 9-11 pt. open je 2♦, met een andere 4+ krt. hoog ernaast 2♣.')
  plus('','2♠','Met 6 krt. ♠ en 9-11 pt. open je 2♦, met een andere 4+ krt. hoog ernaast 2♣.')
  for M in '♥♠':
    plus('2'+M,'3'+M,'Met minimaal 8 gezamenlijke troeven (Law) is verhogen vaak verantwoord.')
    plus('2'+M,'4'+M,'Geen automatisme: kortheid, speelsterkte en kwetsbaarheid zijn bepalend.')
  for v in '♥♠':
    u='♠' if v=='♥' else '♥'
    plus(f'1♣ > 1♦ > (1{v})','2'+u,'Singleton in een van de overige kleuren.')
  V[('1♣ > (1♦)','dbl')]['vraag']='Dit punt stond nog op jullie lijst: belooft het doublet na 1♣ - (1♦) 4-4 in de hoge kleuren, of een 4 krt. ♥ en/of ♠? Het overzicht zegt nu 4-4.'
  for r in rows:
    na=r['na']
    if r['hfst'].startswith('Lebensohl na opening'):
      if r['bod']=='dbl': r['tekst']+=' Kwetsbaarheid en speelsterkte zijn bepalend. Kan ook sterk zijn.'
      if r['bod']=='pas' and na.count('>')==1: r['tekst']+=' Geen ongeboden 4 krt. hoog, geen biedbare 5 krt., geen steun en geen manche-interesse.'
  for o,ov in (('1♣','2♦'),('1♣','2♥'),('1♣','2♠'),('1♦','2♥'),('1♦','2♠'),('1♥','2♠')):
    intro(f'{o} > ({ov})','Direct op 3-niveau is altijd 12+ pt. en mancheforcing; steun via 2SA is 6-11 pt. Direct 3SA is mét stopper, via 2SA - 3♣ - 3SA zonder stopper.')
  for s in '♣♦♥♠': intro(f'1SA > (2{s})','Fast Shows Stop: direct 3SA is mét stop. Dit is bewust omgedraaid ten opzichte van klassiek Lebensohl, omdat 3SA zonder dekking onnatuurlijk is en misverstanden geeft.')
  for m in '♣♦':
    for M in '♥♠':
      for via in (['1SA','1♠'] if M=='♥' else ['1SA']):
        intro(f'1{m} > 1{M} > {via}','Je gebruikt de biedruimte alleen als het antwoord invloed heeft op het eindcontract.')
  for s in '♣♦':
    intro(f'(1{s})','Kiezen tussen 1- en 2-niveau met 5+ krt.:\n• 1-niveau: constructief, biedruimte voor partner is belangrijk. Met 11-15 pt. de normale keuze.\n• 2-niveau: druk zetten, met een goede kleur of extra lengte en weinig verdedigende waarden. Normaal 6-10 pt.\n• Pas: matige hand met te weinig speelsterkte.\nKwetsbaar vraagt 2-niveau om een betere kleur en meer speelsterkte.')
    for x in ('♦♥♠' if s=='♣' else '♥♠'): intro(f'(1{s}) > 2{x}','Met een normale constructieve 11-15 pt. blijft ook dan het 1-niveau de voorkeur houden.\nKort: verhogen is concurreren, cuebid is uitnodigen, directe manche is spelen.')
  R7='Regel van 7: met ongeveer 13+ pt. mag je rekenen op gemiddeld zo\'n 7 pt. bij partner, en met een goede 5+ krt. op enige steun. Het is een richtlijn, geen garantie en geen zelfstandige biedregel. Kijk vooral naar kwaliteit en lengte van je kleur, kortheid in hun kleur, eigen slagen en verliezers, kwetsbaarheid en het niveau. Voorbeeld: na (2♥) kan 3♠ verantwoord zijn met 13-15 pt., een goede 5+ krt. ♠ en kortheid in ♥.'
  for l in ('(2♦ zwak)','(2♥)','(2♠)'):
    V[(l,'')]['tekst']=R7
    for r in rows:
      if r['na']==l and r['tekst'].startswith('Goede 5+'): r['tekst']+=' Met genoeg eigen slagen mag je met minder punten volgen.'
  intro('(2♦ Multi)','Later alsnog bieden, zodra de hoge kleur bekend is, laat zien dat je niet de begrensde hand van een direct doublet of volgbod had. Regel van 7, niveau, kwetsbaarheid, verdeling en speelsterkte beslissen.')
  intro('(3 in een kleur)','Er is weinig biedruimte, dus je beslist vaak direct. Naast punten tellen kleurkwaliteit, verdeling, eigen speelsterkte, kwetsbaarheid en de regel van 7.')
  intro('4e kleur','Doel: dekking vragen voor SA, 3 krt. steun in de eerste hoge kleur zoeken en de kracht bepalen.\nUitzondering: na 1♥/1♠ - 2♣/2♦ toont partner in de basis al twee vierkaarten. De ontbrekende kleur bieden is dan al vierde kleur.')
  V[('Doublet','support')]['tekst']='1x - pas - 1♥/♠ - tussenbod van 1♠ of 2♣/♦/♥: doublet van openaar toont 3 krt. steun.'
  V[('4SA (in SA)','5♣')]
  intro('4SA (in SA)','Bij SA gebruik je geen controlebiedingen. Het slemonderzoek rust op punten, azen, stoppers, slagenbronnen en handkwaliteit.')
  plus('Uitkomst SA','geen serie','Biedverloop, entrees en noodzaak kunnen een reden zijn om toch een honneur te spelen.')
  intro('Uitkomst SA','Een lange kleur zonder entree is minder waard.')
  intro('Uitkomst troef','Kies bij twijfel een veilige andere kleur.')
  D('''
# Verder bieden na een opening van een in een kleur
@1♣ > 1♦
1♥ | 12-17 | 4 krt. ♥. Niet forcing.
1♠ | 12-17 | 4 krt. ♠. Niet forcing.
2♣ | 11-14 | 6 krt. ♣.
3♣ | 15-17 | 6 krt. ♣.
3SA | 18-19 | 6 krt. ♣.
@1♦ > 2♣
2♦ | 11-14 | 6 krt. ♦.
2♥ | 16-19 | Reverse, hogere kleur op 2-niveau. Rondeforcing.
2♠ | 16-19 | Reverse, hogere kleur op 2-niveau. Rondeforcing.
3♦ | 15-17 | 6 krt. ♦.
3SA | 18-19 | 6 krt. ♦.
# Na tussenbieding op onze opening
@1♠
(3♣) |  | Tegenstander volgt 3♣.
@1♠ > (3♣)
3♠ | 8-11 | Fit in ♠. Bij een fit op 3-niveau geldt 8-11 pt.
# Overige conventies
@Doublet
teruggekaatst |  | Staat in het biedboek zonder uitleg. | Wat verstaan jullie onder het "teruggekaatst doublet"?
% Niet spelen
# Wat we niet spelen
@
1♣ (zwakke SA) | 14-17 | 3e en 4e hand, voorlopig NIET spelen. 2+ krt. ♣, geen 5 krt. ♥/♠:\\n• evenwichtig 14-17 pt.\\n• 11-14 of 14-17 pt. met 6 krt. ♣\\n• 14-17 pt. met 5 krt. ♣ en 4 krt. ♦\\n• 14-17 pt. met 4 krt. ♥ en/of ♠
1♦ (zwakke SA) | 11-13 of 18-19 | 3e en 4e hand, voorlopig NIET spelen. 2+ krt. ♦, geen 5 krt. ♥/♠, regel van 20:\\n• 18-19 pt. met elke hand\\n• onevenwichtig 11-13 pt.\\n• 11-14 of 14-17 pt. met 6 krt. ♦\\n• 14-17 pt. met 5 krt. ♦ en 4 krt. ♣\\n• 14-17 pt. met 4 krt. ♥ en/of ♠
1♥/♠ (zwakke SA) | 11+ | 3e en 4e hand, voorlopig NIET spelen. 5+ krt., regel van 20. Verder het standaardsysteem.
1SA (zwakke SA) | 10-13 | 3e en 4e hand, voorlopig NIET spelen. Evenwichtig zonder 5 krt. ♥/♠, ook 2-2-4-5, 4-4-1-4 en 4-4-4-1. System on. Geen manche-interesse; let op kwetsbaarheid.
@1♣ (zwakke SA)
= Na een tussenbieding: doublet is system on. Na 1♦/♥/♠ is ons doublet 8+ pt., een cuebid op 2-niveau Stayman met 8+ pt., pas 0-7 pt. en 2♣/3♣ inverted minors. Verder nog uit te werken.
1♦ | 0+ | Verplicht, behalve met inverted minors.
2♣ | 11-12 | 5/6+ krt. ♣.
3♣ | 0-5 | 6+ krt. ♣.
@1♣ (zwakke SA) > 1♦
1♥ | 14-17 | 4 krt. ♥.
1♠ | 14-17 | 4 krt. ♠.
1SA | 14-17 | Evenwichtig. Vervolg als bij 1SA.
2♣ | 11-14 | 6 krt. ♣.
2♦ | 15-17 | 5 krt. ♣ en 4 krt. ♦.
2♥ | 18-19 | 4 krt. ♥.
2♠ | 18-19 | 4 krt. ♠.
3♣ | 15-17 | 6 krt. ♣.
@1♦ (zwakke SA)
= Tussenbiedingen zijn nog uit te werken.
pas | 0-5 | 
1♥ | 6+ | 
1♠ | 6+ | 
1SA | 6+ | 
2♣ | 10+ | 
2♦ | 11-12 | Inverted minor: 5/6+ krt. ♦.
3♦ | 0-5 | 6+ krt. ♦.''')
  for M in '♥♠': D(f'''@1♦ (zwakke SA) > 1{M}
1SA | 11-13 | Evenwichtig.
2♣ | 11-13 | 5 krt. ♦ en 4 krt. ♣.
2♦ | 11-14 | 6 krt. ♦.
2SA | 18-19 | Vervolg als bij SA.
3♦ | 15-17 | 6 krt. ♦.''')
