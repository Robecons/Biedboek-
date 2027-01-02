# Besluiten van 25 december 2026. Alles wat in deze ronde is gekozen of als correctie is goedgekeurd.
import re
BESLUITEN=[
('Na 1SA',['Invite met 8 goede of 9 pt. zonder 4 krt. hoog: 2♣ en daarna 2SA. 1SA - 2SA is alleen de transfer voor ♦.','1SA - 2♣ - 2♥ - 2♠ is 8-9 pt. met 4 krt. ♠. Openaar: pas of 4♠ met 4 krt. ♠, 2SA of 3SA zonder.','10+ pt. met een 4 krt. hoog: altijd 3♣. 2♣ is hooguit 9 pt.','1SA - 3♦ of 3♥ kan met een 5-5 vanaf 9 pt. Met 5-4 in ♥ en ♠ is het 10+ pt.','1SA - 3SA is 10-15 pt.','1SA - pas is 0-7 pt., of een matige 8, zonder 5 krt. ♥/♠.']),
('Openingen en herbiedingen',['Kwetsbaar 2♥/2♠: 5 krt. en 10-11 pt. Een zwakke 6 krt. past.','Sterk met ♣/♦: 8 slagen opent 2♣, 9 slagen opent 2♦.','Steun met 4 krt. in partners hoge kleur: 12-14, 15-17 en vanaf 18 pt., na herwaardering.','1♣ - 1♦ - 1SA en 1♦ - 2♣ - 2SA zijn 12-13 pt., evenwichtig. Partner mag passen.','1♣/♦ - 1♥/♠ - 1SA is 12-13 pt.','1♦ - 2♣ - 2♠ mag ook met een sterke 3 krt. ♠ en 6 krt. ♦, vanaf 15 pt.','1♣/♦ - 1♥/♠ - 2♥/♠: antwoorder herwaardeert. Een doubleton telt 1 pt. (HV, HB of VB 0), een singleton 2 pt. (met een kale H of V 0, met een kale B 1), een renonce 3 pt. en elke troef boven de acht samen 1 pt. T/m 10 pt. pas, 11-12 pt. 3♥/♠, vanaf 13 pt. 4♥/♠. Na 3♥/♠ telt openaar net zo: met 11-12 pt. past hij, vanaf 13 pt. biedt hij de manche.','Antwoorden op Checkback na 2SA vastgelegd.','1♦ - 3♦ belooft 4+ krt. ♦.','1♠ na 1♥ is 6-9 pt. en 2♠ is 10+ pt.','4-4 in ♣ en ♦ opent altijd 1♦.','1♣/♦ - 2♥/♠ is 6-10 pt. met 6 krt. Met 11-12 pt. bied je eerst 1♥/♠ en na 1SA 2♣.','1♥/♠ - 2♣/♦ kan vanaf 10 pt. met 4 krt. in de andere hoge kleur en 4+ krt. ♣/♦. 1♠ na 1♥ blijft 6-9 pt.','1♥ - 1♠ is één ronde forcing: openaar biedt altijd nog een keer.','1♥ - 1♠, herbieding met een minimum: 2♠ is 12-14 pt. met 3 of 4 krt. ♠, ook met een tweede kleur. 1SA is 12-13 pt., evenwichtig, met hooguit 2 krt. ♠ en zonder tweede kleur. Partner mag op beide passen.','1♥ - 1♠, met 6 krt. ♥ en zonder steun in ♠: 2♥ is 11-14 pt. en 3♥ is 15-17 pt. Partner mag passen.','1♥ - 1♠, met 4 krt. ♠: 3♠ is 15-17 pt. en 4♠ is 18-19 pt.','1♥/♠ - 2♥/♠: daarna telt iedereen opnieuw. Een doubleton telt 1 pt. (HV, HB of VB 0), een singleton 2 pt. (met een kale H of V 0, met een kale B 1) en een renonce 3 pt.; een extra troef telt niet. De steun zelf geef je nog op gewone punten.','1♥/♠ - 2♥/♠, openaar na herwaardering: pas met 13 pt., 3♥/♠ met 14 pt., een trial bid met 15-17 pt. en 4♥/♠ vanaf 18 pt.','1♥/♠ - 2♥/♠ en hulp nodig in meer kleuren: vraag het in je langste. Zijn ze even lang, dan neem je het laagste bod.','1♥/♠ - 2♥/♠ en 2SA: partner biedt 3♥/♠ met 6-8 pt. en 4♥/♠ vanaf 9 pt., na herwaardering. Na een trial bid in een kleur geldt dat met twee verliezers in die kleur.','7 krt. ♥/♠ met 9-11 pt.: klopt de regel van 20, dan 1♥/1♠ en niet 3♥/3♠.','14-17 pt. met 6-3-2-2 en een 6 krt. ♣/♦: altijd 1SA. 2SA mag met dezelfde verdelingen als 1SA.','5-5 in ♣ en ♦ opent 1♦, daarna bied je 2♣.','5 krt. ♥/♠ met 10-11 pt.: klopt de regel van 20, dan 1♥/1♠ en niet 2♥/2♠.','3 in een kleur is 5-9 pt. Kwetsbaar heb je zelf 7 slagen nodig, niet kwetsbaar 6.','1♣/♦ met 4-4 in ♥ en ♠: altijd eerst 1♥.','1♣ - pas is 0-5 pt. 1♦ begint bij 6 pt.','1♣ - 2SA is evenwichtig met 11-12 pt. en gaat voor 1♦.','1♦ - 2♣ en 1♠ - 2♥ zijn vanaf 10 pt., ook met een 6 krt. De sprongen 1♦ - 3♣ en 1♠ - 3♥ zijn 6-9 pt.','1♣/♦ - 1♥ - 1♠ - 1SA is 6-10 pt. met 4 krt. ♥ en zonder 4 krt. ♠. Je past niet op 1♠.','1♥/♠ - 1SA, openaar: een tweede kleur is 12-17 pt., 2♥/♠ is 11-14 pt. en 3♥/♠ is 15-17 pt. met 6 krt. Evenwichtig pas je met 12-13 pt. en is 2SA 18-19 pt.']),
('Na 2SA, 2♣ en Multi',['2SA - 3♠ is 0-4 pt. met 6 krt. ♣/♦, of een 6 krt. ♣ met sleminteresse vanaf 8 pt. Met maar een 5 krt. ♣/♦ en 0-4 pt. pas je op 2SA. Met 5-7 pt. ga je via 3♣ naar 3SA.','2SA - 3♠ - 4♣ - 4♥ is een 6 krt. ♣ vanaf 8 pt. 4SA is daar RKC 0314 met ♣ als troef.','Na 2SA gaat met een 6 krt. en 8+ pt. de transfer op 4-niveau altijd voor 3♦ of 3♥.','2SA met een vlakke hand: via 3♣ naar 3SA. Direct 3SA is 5 krt. ♠ en 4 krt. ♥.','2♣ - 2SA - 3SA is 4/4 hoog met 9-10 pt.','2♦ - 2♠ met ♥: altijd 4♥.','2SA - 4SA vraagt azen. 2SA - 5SA is 10-11 pt. en nodigt uit voor 6SA.']),
('Zij bieden tussen',['1♥ - (2♦): 2♠ en 3♣ zijn 8-11 pt. met 5 krt., niet forcing. Zo is het ook na de andere gewone volgbiedingen.','1♣/♦ - 1♥/♠ - (doublet): redoublet is precies 3 krt. steun. Met 4 krt. steun is 2♥/2♠ 12-14 pt. en 3♥/3♠ 15-17 pt.','Na een volgbod op 1-niveau op 1♣ of 1♦ is de enkele verhoging 6-10 pt. en de sprong 11-12 pt. Inverted minors gelden dan niet.','Na een volgbod op 1-niveau op 1♣ of 1♦ is 1SA 6-10 pt. Dekking in hun kleur hoeft niet, net als na 1♥ - (1♠).','Na een gewoon volgbod op 1♥ of 1♠ blijft de sprong naar 3 zwak (0-5 pt., 4+ krt.). Met steun en 11-12 pt. na herwaardering bied je hun kleur: 1♥ - (1♠) - 2♠, 1♠ - (2♣) - 3♣.','1♣ - (1♦): doublet is 4 krt. ♥ en/of ♠, 1♥/1♠ is 5+ krt.','1♥ - (2♠): steun met 6-11 pt. via 2SA, direct 3♥ is 12+.','Na een gewoon volgbod zonder sprong, zoals 1♥ - (2♣), is 2SA 11-12 pt. met dekking.','1♣ - 1♦ - (1♥): 4 krt. ♠ is 1♠. Doublet heeft geen betekenis.']),
('Zij openen',['Partner na (1♣/♦) - doublet - (2♣/♦) met 8-11 pt.: doublet met 4 krt. ♥ en 4 krt. ♠, met maar één van die twee die kleur.','Partner na (1♥/♠) - doublet - (2♥/♠) met 8-11 pt.: de andere hoge kleur met 4 krt., en zonder die kleur doublet met 4 krt. ♣ en 4 krt. ♦.','Informatiedoublet is 11-15 pt. met steun voor elke andere kleur.','(1♥) - 2♥ blijft 6-10 pt. en (1♠) - 2♠ blijft 8-11 pt.','Muiderberg: precies 5 krt. hoog en minstens 4 krt. laag.','Tegen Multi: 3♥/3♠ is een 6 krt. met 12-15 pt.','Na hun 1 in een kleur: doublet met een evenwichtige hand is vanaf 16 pt. Daarna bied je SA.','(1♣/♦) - 1♥/1♠ is met een 5 krt., (1♣/♦) - 2♥/2♠ met een 6 krt. en 6-10 pt. (1♥) - 2♠ is een 6 krt. met 8-11 pt.','Tegen een zwakke 2♦ of 2♥: met een goede 6 krt. ♥/♠ en 12-15 pt. spring je naar 3♥/3♠. Op 2-niveau is het een 5 krt. met 10-15 pt., of een 6 krt. met 10-11 pt.']),
('Besluiten van 29 december 2026',['Staat de troefkleur vast, dan tel je punten bij: doubleton 1 (HV, HB of VB 0), singleton 2 (met een kale H of V 0, met een kale B 1), renonce 3 en elke troef boven de acht samen 1. Ook bij een fit in ♣/♦. Na 2♥/2♠ - 2SA staat de troefkleur nog niet vast.','De eerste steun na 1♥/1♠ telt meteen zo: 6-10 is 2♥/2♠, 11-12 is 2♣/2♦ en daarna 3♥/3♠, 13-15 is 4♥/4♠.','1♥/1♠ - 1SA - 2 in een lagere kleur: pas met 4 krt. mee, terug naar 2♥/2♠ met 2 krt. in de openingskleur en 6-8 pt., 2SA met 9-10 pt.','1 in een kleur - 1SA - 2SA is 18-19 pt.: pas met 6 pt., 3SA vanaf 7 pt.','1♣/♦ - 1SA: 6 krt. is 2♣/♦ met 11-14 en 3♣/♦ met 15-17 pt. Een hogere tweede kleur is een reverse met 16-19 pt.','1♣/♦ - 2SA: 3SA vanaf 13 pt.','1♣/♦ - 1♥ - 1♠ met 4 krt. ♠: 2♠ 6-10, 3♠ 11-12, 4♠ vanaf 13 pt. Na 1SA nodigt openaar uit met 2SA en 16-17 pt.','1♣/♦ - 1♥/♠ - 2♣/♦: met 6-10 pt. pas je, ook met een 5 krt. hoog. 2♥/♠ is een 6 krt. 2SA is 11-12 pt.','1♣/♦ - 2♥/♠ met fit: t/m 14 pt. pas, 15-17 pt. 3♥/♠, vanaf 18 pt. 4♥/♠.','Met 0-5 pt. en een 6 krt. ♥/♠ pas je op 1♣ en 1♦.','2SA - 5SA: openaar biedt alleen met 22 pt. 6SA. Evenwichtig met 12+ pt. vraagt partner eerst azen met 4SA.','Na 1♦/♥/♠ en een volgbod op 2-niveau: met 12+ pt. en een eigen 5 krt. zonder fit eerst doublet, daarna je kleur. Partner mag dan niet passen.','Met 5-5 in ♥ en ♠ open je 1♠. Met een 6 krt. ♥/♠ en een 5 krt. ♣/♦ en 9-11 pt. open je 1♥/1♠, geen 2♦.','7-2-2-2 met een 7 krt. ♥/♠ en 10 pt.: 3♥/3♠, als je genoeg slagen hebt.']),
('Besluiten van 2 januari 2027',['Steun je als openaar partners 1♥/♠ met 4 krt. en tel je maar 11 pt., dan bied je gewoon 2♥/♠. Met ♠ HB ♥ B843 ♦ VB ♣ H10632 open je 1♣ en bied je na 1♥ dus 2♥. Zo ook als partner hun kleur biedt als uitnodiging: met 11 pt. bied je het minimum, 3♥/♠.']),
('Besluiten van 1 januari 2027',['Staat de troefkleur vast, dan krijgt een doubleton heer-vrouw, heer-boer of vrouw-boer geen extra punt: samen 5, 4 of 3 pt. Een doubleton met een aas of een kleine kaart, zoals AH, H4 of V4, houdt het extra punt. Met ♠ 1095 ♥ H84 ♦ VB ♣ A7632 heb je na 1♥ 10 pt. en bied je 2♥.']),
('Besluiten van 31 december 2026',['Regel van 20: een kale H, V of B telt één punt minder. Met ♠ 1074 ♥ VB1074 ♦ H ♣ HV86 kom je op 19 en open je dus 2♥ en geen 1♥. Elke 12-punter open je nog steeds.','Steun je partner of steunt partner jou, dan telt van een kale H, V of B en de singleton alleen de hoogste. Een kale H of V krijgt er dus niets bij, een kale B 1 pt. Met ♠ B53 ♥ H ♦ HB872 ♣ B1095 heb je na 1♦ 10 pt. en bied je 1SA.','Na hun zwakke 1SA volg je met een 5+ krt.: niet kwetsbaar met 8-15 pt., kwetsbaar met 10-15 pt. Met ♠ 752 ♥ B8542 ♦ AB7 ♣ H4 bied je dus 2♥ als je niet kwetsbaar bent, en pas je kwetsbaar.']),
 ('Lijst van 26 voorstellen, goedgekeurd op 29 december 2026',['1♥/♠ met 4+ krt. steun: 2 in de kleur is 6-10 pt. en 3 in de kleur is 0-5 pt., allebei na herwaardering.','1♣/♦ - 1♥/♠ - 2♣/♦ - 2♥/♠ is 6-10 pt. met een slechte 6 krt., voor als je kwetsbaar bent. Dan spring je niet meteen naar 2♥/♠.','1♣/♦ - 1♥ - 1♠ - 1SA, openaar met 6 krt. ♣/♦: 2♣/♦ is 11-14 pt. en 3♣/♦ is 15-17 pt.','1♥/♠ - 1SA - 2 in een lagere kleur: met 9-10 pt. en 4 krt. mee nodig je uit met 3 in die kleur.','Herwaarderen geldt ook bij steun in ♣ en ♦: 1♣ - 2♣ en 1♦ - 2♦ zijn 11-12 pt., 1♣ - 3♣ en 1♦ - 3♦ zijn 0-5 pt.','Herwaarderen geldt ook na Stayman en na een transfer met een 6 krt.: 8-9 pt. nodigt uit, vanaf 10 pt. bied je de manche. Niet na een zwakke opening.','Herwaarderen geldt ook als zij tussenbieden en als je partners volgbod steunt. 1♥ - (2♠) - 3♥ is dus 12+ pt. na herwaardering.','1♣/♦/♥ - 1♥/♠ - 3 in die kleur: pas met 6-8 pt., de manche vanaf 9 pt., na herwaardering.','1♣/♦ - 1♥ - 1♠ is één ronde forcing.','1♥/♠ - (volgbod) - hun kleur als uitnodiging: openaar biedt 3♥/♠ met 12-13 pt. en 4♥/♠ vanaf 14 pt., na herwaardering.','1♥/♠ met steun en 20+ pt. na herwaardering: eerst 2♣/♦, daarna 4SA voor azen.','Na hun zwakke 2 bied je met een sterke 5-5 vanaf 14 pt. de Wereldconventie, geen doublet.','6 krt. ♥/♠ met 4 krt. in de andere hoge kleur: 2♦ met 9 pt., 1♥/♠ met 10-11 pt.','1♣ met 5-5 in ♥ en ♦ en 12+ pt.: eerst 1♥, daarna ♦. Na 1♦ met 5-5 in ♥ en ♣ net zo.','1♣ - 1♥ - (1♠) met 3 krt. ♥ en 6 krt. ♣: supportdoublet.','1♣ - 1♦ met 6 krt. ♣: 2♣ is 11-14 pt. en 3♣ is 15-17 pt. Met 16+ pt. en 4 krt. ♥/♠ gaat 1♥/♠ voor.','1♣ - 1♦ - 2SA is evenwichtig met 18-19 pt.','1♦ - 1♥ met 3 krt. ♥ en een singleton: 2♥ met 12-14 pt., behalve met een 6 krt. ♦.','1♥ - 1♠ met 15-19 pt. en 3 krt. ♠: eerst je eigen kleur, daarna steun.','1♦ - 2♣ - 3♣ is 12-14 pt. met 4 krt. ♣.','2SA - 3♠ - 4♣ met ♣: 4SA vanaf 11 pt., 4♥ met 8-10 pt. Na 4♥ vraagt 4SA azen met ♣ als troef.','5SA na een sprong naar 2SA is 13-14 pt.: partner biedt 6SA met 19 pt. Verder alleen direct na de 2SA-opening.','DOPI met 2 keycards: de eerste kleur boven hun bod is zonder troefvrouw, de tweede met troefvrouw.','1SA - transfer - 3SA is 10-15 pt. Ook 3SA na een tussenbod op 1SA is 10-15 pt.','Na Raptor: 2SA is 13-15 pt. met dekking en nodigt uit, 3SA is 16+ pt. Partner gaat door vanaf 11 pt.','1♣ - 1♦ - (1♥) - 1♠ blijft 11-14 pt.']),
('Correcties in de tekst',['2♠ - 2SA - 3SA: "geen 3 krt. ♠" is "geen 3 krt. ♥" geworden.','2♥/♠ - 2SA - 4♥/♠ is vervallen: die hand opent 2♦.','Two-way checkback: de 13+ pt. hoort bij partner, niet bij openaar.','Two-way checkback: 2♣ is altijd 11-12 pt., ook met een 5-5. Eerder stond hier ten onrechte "t/m 12".','Na 1SA van openaar: met 6-10 pt. en een 5 krt. bied je gewoon 2 in je kleur, om te spelen.'])]
hw3='na herwaardering: een doubleton telt 1 pt. (HV, HB of VB 0), een singleton 2 pt. (met een kale H of V 0, met een kale B 1), een renonce 3 pt. en elke troef boven de acht samen 1 pt.'
def steun3(z,g):
  for M in '♥♠':
    z('1'+M,'2'+M,None,f'3+ krt. {M}. Punten {hw3}');z('1'+M,'3'+M,None,f'4+ krt. {M}. Gewone punten.')
    z('1'+M,'4'+M,'13-15',f'3+ krt. {M}. Punten {hw3} Met 11-12 pt. ga je via 2♣ of 2♦ en bied je daarna 3{M}.')
# de besluiten van 29 december 2026, derde ronde
NIEUW3=set()   # bij deze biedingen vult af3() de rest in
def ronde3(rows,g,z,nieuw_):
  def nieuw(na,b,*a): NIEUW3.add(na+' > '+b);nieuw_(na,b,*a)
  for M in '♥♠':
    s=f'1{M} > 1SA'
    for x in '♣♦♥':
      if x==M: continue
      n=f'{s} > 2{x}'
      nieuw(n,'pas','6-8',f'4+ krt. {x}.')
      nieuw(n,'2'+M,'6-8',f'2 krt. {M} en geen 4 krt. {x}: terug naar de lange kleur van openaar.')
      nieuw(n,'2SA','9-10',f'Geen 4 krt. {x}. Nodigt uit voor 3SA. Openaar past met een minimum.');g(n,'2SA')['doel']='Inviterend'
  for M in '♣♦♥♠':
    s=f'1{M} > 1SA > 2SA'
    if M in '♣♦':
      m=M;n=f'1{m} > 1SA'
      nieuw(n,'pas','12-13','Evenwichtig.');nieuw(n,'2'+m,'11-14',f'6 krt. {m}. Niet forcing.');nieuw(n,'3'+m,'15-17',f'6 krt. {m}. Niet forcing.');nieuw(n,'2SA','18-19','Evenwichtig. Niet forcing.')
      for x in ('♦♥♠' if m=='♣' else '♥♠'): nieuw(n,'2'+x,'16-19',f'Reverse: 5+ krt. {m} en 4 krt. {x}. Rondeforcing: partner moet nog een keer bieden.')
      nieuw(f'1{m} > 2SA','pas','t/m 12','Minimum.');nieuw(f'1{m} > 2SA','3SA','13+','Neemt de uitnodiging aan.')
    nieuw(s,'pas','6','Samen hooguit 25 pt.');nieuw(s,'3SA','7-10','De manche.')
  for m in '♣♦':
    if m=='♦': nieuw('1♦','pas','0-5','Ook met een 4, 5 of 6 krt. ♥/♠.')
    for M in '♥♠':
      n=f'1{m} > 1{M} > 2{m}'
      nieuw(n,'pas','6-10',f'Ook met een 5 krt. {M}.');nieuw(n,'2'+M,'6-10',f'6 krt. {M}, om te spelen. Openaar past.');nieuw(n,'2SA','11-12','Nodigt uit voor 3SA.');g(n,'2SA')['doel']='Inviterend';nieuw(n,'3SA','13+','De manche.')
      nieuw(n+' > 2SA','pas','11-12','Minimum.');nieuw(n+' > 2SA','3SA','13-14','Neemt de uitnodiging aan.')
      n=f'1{m} > 2{M}'
      nieuw(n,'pas','t/m 14',f'Met 3+ krt. {M} mee. Punten {hw3}');nieuw(n,'3'+M,'15-17',f'Steun: uitnodiging voor de manche. Punten {hw3} Partner gaat door met 9-10 pt.');g(n,'3'+M)['doel']='Inviterend';nieuw(n,'4'+M,'18+',f'Steun: de manche. Punten {hw3}')
      nieuw(f'{n} > 3{M}','pas','6-8','Minimum.');nieuw(f'{n} > 3{M}','4'+M,'9-10','Neemt de uitnodiging aan.')
      for n in(f'1{m} > 1{M}',f'1{m} > 1{M} > (dbl)'):
        for b,p in(('2','12-14'),('3','15-17'),('4','18+')):
          if [r for r in rows if r['na']==n and r['bod']==b+M]: z(n,b+M,p,f'Steun: 4 krt. {M}. Punten {hw3}')
          if b=='2' and '(' not in n: g(n,b+M)['vw']=f'Met 4 krt. {M} tel je punten {hw3}'
    n=f'1{m} > 1♥ > 1♠'
    nieuw(n,'2♠','6-10',f'Steun: 4 krt. ♠. Punten {hw3}');nieuw(n,'3♠','11-12',f'Steun: 4 krt. ♠. Nodigt uit voor de manche. Punten {hw3}');g(n,'3♠')['doel']='Inviterend';nieuw(n,'4♠','13+',f'Steun: 4 krt. ♠. De manche. Punten {hw3}')
    n+=' > 1SA'
    nieuw(n,'pas','12-15',f'Ook met een 5 krt. {m}.');nieuw(n,'2SA','16-17','Nodigt uit voor 3SA.');g(n,'2SA')['doel']='Inviterend'
    nieuw(n+' > 2SA','pas','6-8','Minimum.');nieuw(n+' > 2SA','3SA','9-10','Neemt de uitnodiging aan.')
    for x in ('♦♥♠' if m=='♣' else '♥♠'): g(f'1{m} > 2{m}','3'+x)['tekst']+=f' Punten {hw3}'
  for b,p in(('2','12-14'),('3','15-17'),('4','18+')): r=g('1♥ > 1♠',b+'♠');r['pt']=p;r['tekst']+=(' Met 4 krt. ♠ tel je punten ' if b=='2' else ' Punten ')+hw3
  for o,x in(('♥','♣'),('♥','♦'),('♠','♣'),('♠','♦'),('♠','♥'),('♦','♣')):
    g(f'1{o} > (2{x})','dbl')['tekst']+=' Of 12+ pt. met een eigen 5 krt. en geen fit: daarna bied je die kleur, en partner mag dan niet passen.'
def af3(rows):   # wat voorstel.py zelf niet kan afleiden: alle nieuwe biedingen zonder andere tekst zijn niet forcing
  for r in rows:   # partner na hun verhoging: 8-11 pt., net als de andere antwoorden met 8-11 pt. op een doublet
    if re.match(r'\(1(.)\) > dbl > \(2\1\)$',r['na']) and r['bod']!='dbl': r.update(forcing='Niet forcing',pas='Ja',aard='Natuurlijk',vsw='Uitnodiging: partner past met een minimum.',doel='Inviterend',aan=['forcing','aard','doel'])
  for r in rows:
    if r['na']+' > '+r['bod'] in NIEUW3 and r['bod']!='pas' and not r.get('forcing'):
      r.update(forcing='Niet forcing',pas='Ja',aard='Natuurlijk')
      if r['bod'] in('3SA','4♥','4♠') and not r.get('doel'): r['doel']='Eindbod'
# de besluiten van 29 december 2026, vierde ronde: de lijst met 26 voorstellen, in één keer goedgekeurd
def ronde4(rows,g,z,nieuw_):
  nieuw=lambda na,b,*a:(NIEUW3.add(na+' > '+b),nieuw_(na,b,*a))
  def erbij(na,b,t): r=g(na,b);r['tekst']=r['tekst'].rstrip()+' '+t
  P3=f'Punten {hw3}'
  # 1. de sprong naar 3 in de kleur telt ook mee
  for r in rows:
    if r['tekst'].startswith('4+ krt. ') and r['tekst'].endswith(' Gewone punten.') and r['bod'] in('3♥','3♠'): r['tekst']=r['tekst'].replace('Gewone punten.',P3)
  for m in '♣♦':
    for M in '♥♠':
      n=f'1{m} > 1{M}'
      # 2. eerst 1♥/1♠ en daarna 2♥/2♠
      z(n+f' > 2{m}','2'+M,'6-10',f'6 krt. {M}, om te spelen. Voor als je kwetsbaar bent en een slechte kleur hebt: anders was je meteen naar 2{M} gesprongen. Openaar past.')
      z(f'1{m}','2'+M,'6-10',f'6 krt. {M}. Kwetsbaar met een slechte kleur spring je niet: dan bied je eerst 1{M} en daarna 2{M}. Met 11-12 pt. bied je eerst 1{M} en na 1SA 2♣.')
      # 8. partner na de sprong van openaar
      nieuw(f'{n} > 3{M}','pas','6-8',f'Minimum, {hw3}');nieuw(f'{n} > 3{M}','4'+M,'9+',f'De manche, {hw3}')
      # 22. 5SA na de sprong naar 2SA
      nieuw(n+' > 2SA','5SA','13-14','Evenwichtig. Nodigt uit voor 6SA.');g(n+' > 2SA','5SA')['doel']='Inviterend'
      nieuw(n+' > 2SA > 5SA','pas','18','Minimum.');nieuw(n+' > 2SA > 5SA','6SA','19','Maximum.');g(n+' > 2SA > 5SA','6SA')['doel']='Eindbod'
    # 3. openaar met een 6 krt. laag na 1SA
    n=f'1{m} > 1♥ > 1♠ > 1SA'
    nieuw(n,'2'+m,'11-14',f'6 krt. {m}. Niet forcing.');nieuw(n,'3'+m,'15-17',f'6 krt. {m}. Niet forcing.')
    # 5. steun in een lage kleur
    for b in '23': erbij(f'1{m}',b+m,P3)
    # 9. 1♠ is één ronde forcing
    z(f'1{m} > 1♥','1♠',None,'4 krt. ♠. Rondeforcing: partner moet nog een keer bieden.')
  nieuw('1♥ > 1♠ > 3♠','pas','6-8',f'Minimum, {hw3}');nieuw('1♥ > 1♠ > 3♠','4♠','9+',f'De manche, {hw3}')
  # 4. steun voor de tweede kleur van openaar
  for M in '♥♠':
    for x in '♣♦♥':
      if x==M: continue
      n=f'1{M} > 1SA > 2{x}';nieuw(n,'3'+x,'9-10',f'4+ krt. {x}. Nodigt uit voor de manche. Openaar past met een minimum. Gewone punten.');g(n,'3'+x)['doel']='Inviterend'
  # 6. na Stayman en transfers
  for M in '♥♠':
    n='1SA > 2♣ > 2'+M
    erbij(n,'3'+M,P3);nieuw(n,'4'+M,'10+',f'Steun in {M}: de manche. {P3}')
    n=f"1SA > {'2♦' if M=='♥' else '2♥'} > 2{M}"
    for b in '34': erbij(n,b+M,P3)
  for b in('pas','4♠'): erbij('1SA > 2♣ > 2♥ > 2♠',b,P3)
  z('1SA > 2♣ > 2♥ > 2♠','4♠','16+')
  # 7. steun als zij tussenbieden: overal waar we partners kleur steunen
  for r in rows:
    na,b,t=r['na'],r['bod'],r['tekst']
    if '(' not in na or hw3 in t or not b: continue
    if (re.match(r'Fit, mancheforcing|Constructieve steun|Verhoging van partners kleur|Steun: [45]\+ krt',t) or re.match(r'Fit in .\.',t) or (na.startswith('(1SA sterk)') and re.search('met steun in',t)) or (na[:2]=='(2' and b=='steun')): r['tekst']=t.rstrip()+' '+P3
  # 10. openaar na hun kleur als uitnodiging
  for M,vs in(('♥',('1♠','2♣','2♦')),('♠',('2♣','2♦','2♥'))):
    for v in vs:
      n=f'1{M} > ({v}) > {2 if v=="1♠" else 3}{v[1]}'
      nieuw(n,'3'+M,'11-13',f'Minimum, {hw3}');nieuw(n,'4'+M,'14+',f'De manche, {hw3}')
  # 12. sterke 5-5 na hun zwakke 2
  for X in('(2♦ zwak)','(2♥)','(2♠)'): erbij(X,'dbl','\nMet een 5-5 vanaf 14 pt. bied je geen doublet, maar de Wereldconventie.')
  for X in('(2♦ zwak)','(2♥)','(2♠)'): r=g(X,'dbl');r['tekst']=r['tekst'].replace(' Met een 5-5','\nMet een 5-5')
  # 13. 6-4 in ♥ en ♠
  for M,o in('♥♠','♠♥'):
    r=g('','2'+M);assert ', met een andere 4+ krt. hoog ernaast 2♣.' in r['tekst'];r['tekst']=r['tekst'].replace(', met een andere 4+ krt. hoog ernaast 2♣.',f'. Met 6 krt. {M} en 4 krt. {o} is dat alleen met 9 pt.; met 10-11 pt. open je 1{M}.')
  # 14. 5-5 met ♥ na 1♣ en 1♦
  for m,o in('♣♦','♦♣'): erbij('1'+m,'1♥',f'Ook met 5-5 in ♥ en {o} en 12+ pt.: daarna laat je {o} zien.')
  # 15. supportdoublet gaat voor een 6 krt.
  erbij('1♣ > 1♥ > (1♠)','dbl','Ook met een 6 krt. ♣ en 11-14 pt.')
  # 17. vlak met 18-19 na 1♣ - 1♦
  nieuw('1♣ > 1♦','2SA','18-19','Evenwichtig. Mancheforcing.')
  # 18. 3 krt. ♥ met een singleton
  g('1♦ > 1♥','2♥')['uitz']='Met 3 krt. ♥ en een singleton of renonce steun je met 12-14 pt. Alleen met een 6 krt. ♦ bied je 2♦.'
  # 19. sterke openaar met 3 krt. ♠
  for b in('2♣','2♦'): erbij('1♥ > 1♠',b,'Met 15-17 pt. en 3 krt. ♠ bied je dit ook: je steunt ♠ later.')
  for b in('3♣','3♦'): erbij('1♥ > 1♠',b,'Ook met 3 krt. ♠: je steunt later.')
  z('1♥ > 1♠','3♥',None,'6 krt. ♥ zonder 4 krt. ♠. Met 3 krt. ♠ steun je later. Niet forcing.')
  # 20. steun na 1♦ - 2♣
  nieuw('1♦ > 2♣','3♣','12-14','Steun: 4 krt. ♣. Gewone punten. Niet forcing.')
  # 21. azen vragen na 4♥
  nieuw('2SA > 3♠ > 4♣ > 4♥','4SA','','Maximum: vraagt azen.')
  # 22. 5SA
  g('','5SA') if any(r['na']=='' and r['bod']=='5SA' for r in rows) else None
  next(r for r in rows if r['bod']=='5SA' and r['na'] in('','SA') or r['bod']=='5SA' and 'Kwantitatief' in r['tekst'])['tekst']='Nodigt uit voor 6SA. Alleen direct na onze opening 2SA (10-11 pt.) en na een sprong van openaar naar 2SA met 18-19 pt. (13-14 pt.). Partner biedt 6SA met een maximum.'
  # 23. DOPI met 2 keycards
  r=next(r for r in rows if 'DOPI: ' in r['tekst'] and r['bod']=='(tussenbod)');r['tekst']='DOPI: doublet = 0/3, pas = 1/4. De eerste kleur boven hun bod = 2 zonder troefvrouw, de tweede = 2 met troefvrouw.'
  # 25. partner na Raptor
  for r in [r for r in rows if re.match(r'\(1.\) > 1SA$',r['na']) and r['bod']=='2SA']:
    X=r['na'][2];z(r['na'],'2SA','13-15',f'Met dekking in {X}. Nodigt uit voor 3SA.');n=r['na']
    nieuw(n,'3SA','16+',f'Met dekking in {X}. Om te spelen.');nieuw(n+' > 2SA','pas','8-10','Minimum.');nieuw(n+' > 2SA','3SA','11-15','Neemt de uitnodiging aan.');g(n+' > 2SA','3SA')['doel']='Eindbod'
def af4(rows):
  """extra uitleg bij biedingen waarvan de tekst uit een eerdere keuze komt; draait na voorstellen()"""
  V={(r['na']+' > ' if r['na'] else '')+r['bod']:r for r in rows if r['bod']}
  def vw(k,t): V[k]['vw']=(V[k]['vw']+'\n' if V[k].get('vw') else '')+t
  for m in '♣♦': V[f'1{m} > 1♥ > 1♠'].update(forcing='Eén ronde forcing',pas='Nee')
  vw('1♣ > 1♦ > 2♣','Met een 6 krt. ♣ is het 11-14 pt. Met 15 pt. en een 6 krt. bied je 3♣.')
  vw('1♣ > 1♦ > 3♣','Heb je 16+ pt. en ook 4 krt. ♥ of ♠, dan bied je eerst 1♥ of 1♠.')
  for M in '♥♠': vw(f'1♣ > 1♦ > 1{M}',f'Met 4 krt. {M} en 16+ pt. gaat dit voor 3♣ of 3SA.')
  vw('1♣ > 1♦ > (1♥) > 1♠','Zonder volgbod is 1♠ juist 16-19 pt.')
  vw('2SA > 3♠ > 4♣ > 4♥','Dit is 8-10 pt. Vanaf 11 pt. bied je zelf 4SA.')
  vw('2SA > 3♠ > 4♣ > 4SA','Vanaf 11 pt.')
  vw('2SA > 3♠ > 4♣ > 4♥ > 4SA','RKC 0314 met ♣ als troef.')
  vw('2♦','Heb je naast je 6 krt. ♥ of ♠ ook 4 krt. in de andere hoge kleur, dan open je 2♦ alleen met 9 pt. Met 10-11 pt. open je je 6 krt.')
  for k in V:
    if re.match(r'1[♣♦♥] > 1([♥♠])( > \((1♠|dbl)\))? > 2\1$',k): vw(k,'Tel je met 4 krt. steun na herwaardering maar 11 pt., dan bied je dit ook.')
  for k,r in V.items():
    if re.match(r'\(1.\) > 1SA > 2SA$',k): r.update(doel='Inviterend',vsw='Uitnodiging: partner gaat door vanaf 11 pt.')
    if re.match(r'\(1.\) > 1SA > 3SA$',k): r['aard']='Natuurlijk'
    if re.match(r'1[♣♦] > 1([♥♠]) > 3\1$',k) or k=='1♥ > 1♠ > 3♠': r.update(doel='Inviterend',vsw='Uitnodiging: partner past met 6-8 pt.')
    if k.startswith('(1SA sterk)') and 'met steun in' in r['tekst'] and hw3 not in r['tekst']: r['tekst']+=' Punten '+hw3
    if re.match(r'\([12][^)]*\) > ([1-3])[♣♦♥♠] > cuebid$',k) and r['pt']=='12+': vw(k,'Met steun voor partners kleur tel je punten na herwaardering.')
rang=lambda b:(lambda m:int(m[1])*5+['♣','♦','♥','♠','SA'].index(m[2]) if m else (0 if re.match(r'pas|r?dbl',b) else 99))(re.match(r'([1-7])(♣|♦|♥|♠|SA)$',b))
def besluit(rows):
  sl=lambda r:(r['na']+' > ' if r['na'] else '')+r['bod']
  def g(na,b):
    l=[r for r in rows if r['na']==na and r['bod']==b]; assert len(l)==1,(na,b,len(l)); return l[0]
  def z(na,b,pt=None,t=None):   # wijzigen en open vraag sluiten
    r=g(na,b); r.pop('vraag',None)
    if pt is not None:r['pt']=pt
    if t is not None:r['tekst']=t
  def weg(na,b):
    r=g(na,b); k=sl(r); rows[:]=[x for x in rows if x is not r and not (b and (x['na']==k or x['na'].startswith(k+' > ')))]
  def nieuw(na,b,pt,t,h=None):
    assert not [r for r in rows if r['na']==na and r['bod']==b],(na,b)
    h=h or next((r['hfst'] for r in rows if r['na']==na),None) or next(r['hfst'] for r in rows if sl(r)==na)
    i=next((i for i,r in enumerate(rows) if r['na']==na and r['bod'] and r['bod'][0]!='(' and b[0]!='(' and rang(r['bod'])>rang(b)),len(rows))
    rows.insert(i,{'na':na,'bod':b,'pt':pt,'tekst':t,'hfst':h})
  # na 1SA
  z('1SA','2♣','0-9','(Garbage) Stayman, hooguit 9 pt. Belooft niet altijd een 4 krt. hoog. Mogelijke handen:\n1. 8-9 pt. met een 4 krt. ♥/♠\n2. 8 goede of 9 pt. zonder 4 krt. ♥/♠, daarna 2SA\n3. 4441-verdeling met < 8 pt.\n4. 5/4 in ♥/♠')
  z('1SA','2SA','0-7','Transfer: 6 krt. ♦.'); weg('1SA > 2SA','')
  z('1SA','3♣','10+','Niemeijer: vraagt naar hoge kleuren. Met een 4 krt. ♥/♠ en 10+ pt. bied je altijd 3♣.')
  z('1SA','3SA','10-14','Om te spelen, vanaf 10 goede of 11 pt. Geen 4 krt. ♥/♠. Openaar past.')
  weg('1SA > 2♣ > 2♦','3SA')
  for M in '♥♠': weg('1SA > 2♣ > 2'+M,'3SA'); weg('1SA > 2♣ > 2'+M,'4'+M)
  z('1SA > 2♣ > 2♦','2SA','8-9','Inviterend met 8 goede of 9 pt., met of zonder 4 krt. ♥/♠.')
  z('1SA > 2♣ > 2♥','2SA','8-9','Inviterend met 8 goede of 9 pt., geen fit in ♥ en geen 4 krt. ♠.')
  z('1SA > 2♣ > 2♠','2SA','8-9','Inviterend met 8 goede of 9 pt., geen fit in ♠. Met of zonder 4 krt. ♥.')
  nieuw('1SA > 2♣ > 2♥','2♠','8-9','Inviterend met 4 krt. ♠, geen fit in ♥. Openaar kiest ♠ of SA.')
  for x in '♦♥♠':
    nieuw(f'1SA > 2♣ > 2{x} > 2SA','pas','14-16','Minimum.'); nieuw(f'1SA > 2♣ > 2{x} > 2SA','3SA','16-17','16 goede of 17 pt.: de manche.')
  p='1SA > 2♣ > 2♥ > 2♠'
  nieuw(p,'pas','14-16','Minimum met 4 krt. ♠.');nieuw(p,'2SA','14-16','Minimum zonder 4 krt. ♠.');nieuw(p,'3SA','16-17','16 goede of 17 pt., zonder 4 krt. ♠.');nieuw(p,'4♠','16-17','16 goede of 17 pt., met 4 krt. ♠.')
  nieuw('1SA','4SA','16-17','Nodigt uit voor 6SA.');nieuw('1SA','6SA','18+','Samen minstens 32 pt.');nieuw('1SA > 4SA','pas','14-15','Minimum.');nieuw('1SA > 4SA','6SA','16-17','Maximum.')
  g('4SA (in SA)','')['tekst']+=' Uitzondering: direct na onze 1SA vraagt 4SA geen azen, maar nodigt het uit voor 6SA (16-17 pt.). Direct na onze 2SA vraagt 4SA wel azen; daar is 5SA de uitnodiging (10-11 pt.).'
  nieuw('1♣ > 1♦','1SA','12-13','Evenwichtig, eventueel met een 4 krt. ♥ of ♠. Niet forcing.');nieuw('1♦ > 2♣','2SA','12-13','Evenwichtig. Niet forcing.')
  for M in '♥♠': nieuw('2♣ > 2'+M,'pas','6-10','Zwakke hand.')
  nieuw('2♣ > 2♦','2♥','6-10','Zwak: ♥ is het langst, of 4-4.');nieuw('2♣ > 2♦','2♠','6-10','Zwak: ♠ is het langst.')
  # openaar na 1♥ - 1♠ (besloten op 26 december 2026)
  nieuw('1♥ > 1♠','1SA','12-13','Evenwichtig met 5 krt. ♥, hooguit 2 krt. ♠ en geen tweede kleur. Niet forcing.')
  nieuw('1♥ > 1♠','2♠','12-14','Steun: 3 of 4 krt. ♠, ook met een tweede kleur. Niet forcing.')
  nieuw('1♥ > 1♠','2♥','11-14','6 krt. ♥ zonder steun in ♠. Niet forcing.');nieuw('1♥ > 1♠','3♥','15-17','6 krt. ♥ zonder steun in ♠. Niet forcing.')
  for m in '♣♦': z('1♥ > 1♠','2'+m,None,'Minstens 5-4. Niet forcing. Met 12-14 pt. en 3 of 4 krt. ♠ gaat 2♠ voor.')
  # besloten op 27 december 2026, na een melding
  z('1♦ > 2♣','2♠','15-19','Reverse: 4 krt. ♠ en langere ♦ met 16-19 pt. Mag ook vanaf 15 pt. met 6 krt. ♦ en een sterke 3 krt. ♠, zoals HBx. Rondeforcing.')
  # 2SA - 3♠ - 4♣ met ♣ en sleminteresse
  n4='2SA > 3♠ > 4♣'
  z(n4,'pas','0-4','6 krt. ♣ en zwak: speelt ♣.');z(n4,'4♦','0-4','6 krt. ♦ en zwak: speelt ♦.')   # besloten op 28 december 2026
  z('2SA','pas','0-4','Ook met een 5 krt. ♣/♦.')
  nieuw(n4,'4♥','8+','6 krt. ♣ met sleminteresse. Zegt niets over ♥.');nieuw(n4,'4SA','','Lange ♣: wil naar slem. RKC 0314 met ♣ als troef.')
  for b,t in (('5♣','0 of 3 keycards.'),('5♦','1 of 4 keycards.'),('5♥','2 keycards zonder ♣V.'),('5♠','2 keycards met ♣V.')): nieuw(n4+' > 4SA',b,'',t+' De vier azen en ♣H tellen mee.')
  nieuw('1♥ > 1♠','3♠','15-17','Steun: 4 krt. ♠.');nieuw('1♥ > 1♠','4♠','18-19','Steun: 4 krt. ♠.')
  # besloten op 28 december 2026
  nieuw('1SA','pas','0-7, of matige 8','Geen 5 krt. ♥/♠.')
  for m in '♣♦':
    for M in '♥♠': z('1'+m,'2'+M,'6-10',f'6 krt. {M}. Let op kwetsbaarheid. Met 11-12 pt. bied je eerst 1{M} en na 1SA 2♣.')
  # tweede ronde van 28 december 2026: vijftien vragen over Basis
  z('1♣','1♦','6-11, of sterk','Walsh: 6-11 pt. zonder 4 krt. ♥/♠, óf 12+ pt. (mancheforcing) met 5+ krt. ♦ en 4+ krt. ♥/♠, óf 16+ pt. (mancheforcing) zonder 4+ krt. ♥/♠. Evenwichtig is het 6-10 pt.: met 11-12 pt. bied je 2SA.')
  nieuw('1♣','pas','0-5','Ook met een 4, 5 of 6 krt. ♥/♠. Met een 5 krt. ♣ bied je 3♣.')
  z('1♣','2SA',None,'Evenwichtig, geen 4 krt. ♥/♠. Gaat voor 1♦.')
  for m in '♣♦':
    g('1'+m,'1♥')['tekst']+=' Met 4-4 in ♥ en ♠ bied je altijd eerst 1♥.';g('1'+m,'1♠')['tekst']+=' Met 4-4 in ♥ en ♠ bied je eerst 1♥.'
    nieuw(f'1{m} > 1♥ > 1♠','1SA','6-10','Altijd met 4 krt. ♥ en zonder 4 krt. ♠. Je past dus niet op 1♠. Niet forcing.')
  z('1♦','3♣','6-9','6 krt. ♣. Let op kwetsbaarheid. Vanaf 10 pt. bied je 2♣.')
  z('1♠','2♥','10+','5+ krt. ♥, geen fit.');z('1♠','3♥','6-9','6 krt. ♥. Kwetsbaar 8-9 pt. Vanaf 10 pt. bied je 2♥.')
  for M in '♥♠':
    s=f'1{M} > 1SA'
    nieuw(s,'pas','12-13','Evenwichtig.')
    for x in '♣♦♥':
      if x!=M: nieuw(s,'2'+x,'12-17',f'Minstens 5 krt. {M} en 4 krt. {x}. Niet forcing.');nieuw(s,'3'+x,'18-19',f'Minstens 5 krt. {M} en 4 krt. {x}. Mancheforcing.')
    nieuw(s,'2'+M,'11-14',f'6 krt. {M}. Niet forcing.');nieuw(s,'3'+M,'15-17',f'6 krt. {M}. Niet forcing.');nieuw(s,'2SA','18-19','Evenwichtig. Niet forcing.')
  z('','2SA',None,'Evenwichtig, met dezelfde verdelingen als 1SA. Of 19 pt. met 2+ krt. ♣.');g('','2SA')['verd']='Mag: een 5 of 6 krt. ♣/♦, of precies 5 krt. ♥/♠ zonder 4 krt. in de andere hoge kleur.\nMag niet: 6 krt. ♥/♠, singleton of renonce.'
  # 4SA en 5SA direct na onze 2SA (besloten op 28 december 2026)
  nieuw('2SA','4SA','','Azen vragen, zoals altijd bij SA: 5♣ is 0 of 3, 5♦ is 1 of 4, 5♥ is 2. Evenwichtig met 12+ pt. bied je daarna 6SA, tenzij er twee azen ontbreken. Uitnodigen voor slem doe je met 5SA.');nieuw('2SA','5SA','10-11','Evenwichtig. Nodigt uit voor 6SA.')
  nieuw('2SA > 5SA','pas','19-21','Met alles behalve 22 pt.');nieuw('2SA > 5SA','6SA','22','Maximum: alleen met 22 pt.')
  for m in '♣♦': z('','3'+m,'5-9',f'Preëmptief, 6+ krt. {m}. Kwetsbaar heb je zelf 7 slagen nodig (regel van 2), niet kwetsbaar 6 (regel van 3). Heb je er minder, dan pas je.')
  for M in '♥♠': z('','3'+M,'5-9',f'Preëmptief, 7+ krt. {M}. Kwetsbaar heb je zelf 7 slagen nodig (regel van 2), niet kwetsbaar 6 (regel van 3). Heb je er minder, dan pas je.')
  for s in '♣♦♥♠':
    r=g(f'(1{s})','dbl');r['tekst']=r['tekst'].replace('18+ pt. met een SA-verdeling','16+ pt. met een SA-verdeling; daarna bied je SA')
  for s,l in(('♣','♦♥♠'),('♦','♥♠'),('♥','♠')):
    for x in l: r=g(f'(1{s})','2'+x);r['tekst']=r['tekst'].replace('5+ krt.','6 krt.')+' Met een 5 krt. volg je op 1-niveau.'
  for X,l in(('(2♦ zwak)','♥♠'),('(2♥)','♠')):
    for x in l:
      r=g(X,'2'+x);r['tekst']=r['tekst'].replace(f'Goede 5+ krt. {x}.',f'Goede 5 krt. {x}, of een goede 6 krt. met 10-11 pt.')
      r=g(X,'3'+x);r['tekst']=r['tekst'].replace(f'Goede 5+ krt. {x}, liefst 6+.',f'Goede 6 krt. {x}.')
  # openingen
  for M,o in ('♥♠','♠♥'):
    z('','2'+M,'6-11',f'Zwakke 2♥/2♠, géén 5/4 met {o}.\n• Niet kwetsbaar: 5 krt. {M} met 6-11 pt., of 6 krt. {M} met 6-8 pt.\n• Kwetsbaar: altijd 5 krt. {M} met 10-11 pt. Met een zwakke 6 krt. pas je.\nKlopt met een 5 krt. de regel van 20, dan open je 1{M}. Met 6 krt. {M} en 9-11 pt. open je 2♦, met een andere 4+ krt. hoog ernaast 2♣.')
  r=g('','2♣'); r.pop('vraag'); 
  z('','2♦',None,'Multi: 6 krt. ♥ of ♠ (9-11 pt.), óf 9 slagen in ♣/♦, óf SF met 9 slagen in ♥/♠, óf 25/26 SA.')
  for m in '♣♦': z('2♦ > 2♥','3'+m,None,f'9 slagen in {m}.')
  for m in '♣♦':
    for M in '♥♠':
      b=f'1{m} > 1{M}'
      weg(b,''); z(b,'1SA','12-13')
      for n,pt in ((2,'12-14'),(3,'15-17'),(4,'18-19')): nieuw(b,f'{n}{M}',pt,f'Steun: 4 krt. {M}.')
      # herwaarderen na enkele steun (besloten op 26 december 2026)
      s=f'{b} > 2{M}';hw='na herwaardering: een doubleton telt 1 pt. (HV, HB of VB 0), een singleton 2 pt. (met een kale H of V 0, met een kale B 1), een renonce 3 pt. en elke troef boven de acht samen 1 pt.'
      nieuw(s,'pas','6-10',f'Minimum, {hw}');nieuw(s,'3'+M,'11-12',f'Uitnodiging, {hw}');nieuw(s,'4'+M,'13+',f'De manche, {hw}');g(s,'3'+M)['doel']='Inviterend'
      nieuw(f'{s} > 3{M}','pas','11-12',f'Minimum, {hw}');nieuw(f'{s} > 3{M}','4'+M,'13+',f'Neemt de uitnodiging aan, {hw}')
      z(b+' > 2SA','3♣')
      c=b+' > 2SA > 3♣'
      if M=='♥': nieuw(c,'3♦','18-19','Geen 3 krt. ♥.'); nieuw(c,'3♥','18-19','3 krt. ♥.')
      else: nieuw(c,'3♦','18-19','Geen 3 krt. ♠ en geen 4 krt. ♥.'); nieuw(c,'3♥','18-19','4 krt. ♥, geen 3 krt. ♠.'); nieuw(c,'3♠','18-19','3 krt. ♠.')
      for via in (['1SA','1♠'] if M=='♥' else ['1SA']):
        z(f'{b} > {via} > 2♦','2'+M,'',f'3 krt. {M}. Vervolg: common sense.'); z(f'{b} > {via} > 2♦','2SA','')
  # na 1♥/1♠ - 2♥/2♠ telt bij elke keuze iedereen opnieuw (besloten op 27 december 2026)
  hw='na herwaardering: een doubleton telt 1 pt. (HV, HB of VB 0), een singleton 2 pt. (met een kale H of V 0, met een kale B 1), een renonce 3 pt. en elke troef boven de acht samen 1 pt.'
  for M,T in(('♥',('2♠','3♣','3♦')),('♠',('3♣','3♦','3♥'))):
    s=f'1{M} > 2{M}'
    z(s,'pas','11-13',f'Minimum, {hw} Minder dan 13 pt. heb je alleen met een kale H of V, of met HV, HB of VB als doubleton. In competitie telt partner net zo: hij past met 6-8 pt. en biedt 3{M} vanaf 9 pt.')
    nieuw(s,'4'+M,'18+',f'De manche, {hw} Partner past.')
    z(s,'3'+M,'14',f'Net iets meer, {hw} Partner past.')
    z(s,'2SA','15-17',f'Generieke trial zonder duidelijke trialkleur, {hw} Scheve hand, vaak met singleton of renonce; geen 1SA-hand.')
    for t in T: z(s,t,'15-17',f'Long suit trial in {t[1]}: 2 of 3 verliezers in die kleur. Heb je in meer kleuren hulp nodig, dan bied je de langste, en bij gelijke lengte het laagste bod. Punten {hw}')
    z(s+' > 2SA','3'+M,None,f'Minimum, {hw}')
    z(s+' > 2SA','4'+M,'6-10',f'Maximum, vanaf 9 pt. {hw}')
    for t in T:
      s=f'1{M} > 2{M} > {t}'
      z(s,'3'+M,None,f'Twee verliezers in {t[1]} en een minimum, {hw}')
      z(s,'4'+M,None,f'Geen of één verliezer in {t[1]}. Of twee verliezers en een maximum, vanaf 9 pt. {hw}')
  z('1♦','3♦')
  for M in '♥♠':
    for m in '♣♦':
      r=g(f'1{M} > 2{m}',''); r.pop('vraag'); r['tekst']+='\nHerbiedingen van openaar: common sense.'
  # 2SA, 2♣, Multi
  z('2SA','3♣',None,'Niemeijer: vraagt naar hoge kleuren. Ook de weg naar 3SA met een vlakke hand, of met 5-7 pt. en een 6 krt. ♣/♦.')
  z('2SA','3♠','0-4','6 krt. ♣/♦, om in die kleur te spelen.')
  z('2SA','3SA',None,'5 krt. ♠ en 4 krt. ♥. Openaar past. Met een gewone vlakke hand ga je via 3♣.')
  weg('2♣ > 2SA',''); z('2♣ > 2SA','3SA','9-10')
  weg('2♦ > 2♠','3♥'); nieuw('2♦ > 2♠','4♥','9-11','De manche met 6 krt. ♥. Daar is elke Multi-opening met ♥ goed genoeg voor.')
  g('2♦ > 2SA','')['vraag']='Later bespreken: wat antwoordt openaar met 9 slagen? Voorstel: zijn kleur op 4-niveau.'
  z('2♠ > 2SA','3SA',None,'Geen 3 krt. ♥.')
  for M in '♥♠': weg(f'2{M} > 2SA','4'+M)
  # zij tussen
  z('1♣ > (1♦)','dbl','6+','4 krt. ♥ en/of ♠.')
  for M in '♥♠': z('1♣ > (1♦)','1'+M,None,f'5+ krt. {M}.')
  z('1♥ > (2♠)','3♥')
  # met fit gelden na een gewoon volgbod op 1♥/1♠ de gewone antwoorden: hier uitgeschreven, zodat ze bij het volgbod zelf staan
  steun3(z,g)   # voor het overnemen na een volgbod
  for M,vs in (('♥',('1♠','2♣','2♦')),('♠',('2♣','2♦','2♥'))):
    for v in vs:
      na=f'1{M} > ({v})'
      for n in '234':
        b=g('1'+M,n+M)
        if (M,v,n)==('♠','2♥','3'): z(na,'3♠',b['pt'],b['tekst']);continue   # was 8-11 pt.; system on sinds 27 december 2026
        nieuw(na,n+M,b['pt'],b['tekst'].replace('ga je via 2♣ of 2♦ en bied je daarna 3'+M,'bied je hun kleur'))
      # hun kleur bieden: de uitnodiging met een 3-kaart, want de relay 2♣/2♦ kan na een volgbod niet meer (besloten op 27 december 2026)
      nieuw(na,f'{2 if v=="1♠" else 3}{v[1]}','11-12',f'Hun kleur: uitnodiging voor de manche met 3+ krt. {M}. Punten {hw3} Zonder volgbod ging deze hand via 2♣ of 2♦.')
      r=g(na,'')
      if M=='♥': r['tekst']+=' Let op: 3♥ is hier zwak (0-5 pt.). Na hun zwakke sprong, 1♥ - (2♠), is 3♥ juist sterk: 12+ pt. en mancheforcing.'
      else: r['tekst']=r['tekst'].replace(' Bij een fit op 3-niveau is 3♠ 8-11 pt.','')+' Let op: 3♠ is hier zwak (0-5 pt.). Na 1♠ - (3♣) is 3♠ 8-11 pt.'
  g('1♥ > (2♠)','')['tekst']+=' Let op: 3♥ is hier dus sterk. Na een gewoon volgbod, zoals 1♥ - (2♣), is 3♥ juist zwak (0-5 pt.) en 2♥ 6-10 pt.'
  g('1♠ > (3♣)','3♠')['tekst']+=' Na 1♠ - (2♣), (2♦) en (2♥) is 3♠ juist zwak (0-5 pt.).'
  # vierkaart steun na hun doublet op het bijbod (besloten op 26 december 2026)
  for m in '♣♦':
    for M in '♥♠': nieuw(f'1{m} > 1{M} > (dbl)','2'+M,'12-14',f'Steun: 4 krt. {M}.');nieuw(f'1{m} > 1{M} > (dbl)','3'+M,'15-17',f'Steun: 4 krt. {M}.')
  # steun na een volgbod op 1-niveau: gewoon in plaats van inverted (besloten op 26 december 2026)
  for m,v in (('♣','♦'),('♣','♥'),('♣','♠'),('♦','♥'),('♦','♠')):
    n='5+' if m=='♣' else '4+'
    nieuw(f'1{m} > (1{v})','1SA','6-10',f'Geen fit in {m} en geen {"4 krt. ♥/♠" if v=="♦" else "4 krt. "+("♠" if v=="♥" else "♥")}. Dekking in {v} hoeft niet.')
    nieuw(f'1{m} > (1{v})','2'+m,'6-10',f'Steun: {n} krt. {m}. Inverted minors gelden hier niet.');nieuw(f'1{m} > (1{v})','3'+m,'11-12',f'Steun: {n} krt. {m}. Inverted minors gelden hier niet.')
  for o,v in (('1♥','2♣'),('1♥','2♦'),('1♠','2♣'),('1♠','2♦'),('1♠','2♥')): z(f'{o} > ({v})','2SA',None,'Met dekking. Lebensohl geldt alleen na een zwak sprongvolgbod.')
  weg('1♣ > 1♦ > (1♥)','dbl')
  # zij openen
  z('Doublet','teruggekaatst','8+','(1♥) - doublet - (2♥) - doublet: de tegenpartij verhoogt na het doublet van partner. Jij hebt genoeg om te bieden en laat partner de kleur kiezen.')
  for s in '♣♦♥♠':
    r=g(f'(1{s})','dbl'); r.pop('vraag',None); r['pt']='11-15, of 16+'; assert '11-14 pt.' in r['tekst']; r['tekst']=r['tekst'].replace('11-14 pt.','11-15 pt.')
    h=r['hfst']; nieuw(f'(1{s}) > dbl',f'(2{s})','','Tegenpartij verhoogt.',h); nieuw(f'(1{s}) > dbl > (2{s})','dbl','8+','Teruggekaatst doublet: laat partner de kleur kiezen.',h)
  g('(1♥)','2♥').pop('vraag')
  for M in '♥♠': z('(1SA sterk)','2'+M,None,f'Muiderberg: precies 5 krt. {M} en 4+ krt. ♣/♦.')
  g('(1SA sterk)','')['vraag']='Later bespreken: hoe biedt partner verder na Muiderberg en de andere Multi Landy-biedingen?'
  for M in '♥♠':
    z('(2♦ Multi)','2'+M,None,f'Goede 5 krt. {M}, of een 6 krt. met 10-11 pt.'); z('(2♦ Multi)','3'+M,None,f'Goede 6 krt. {M}.')
  ronde3(rows,g,z,nieuw)
  ronde4(rows,g,z,nieuw)
  # partner na hun verhoging, vijfde ronde van 29 december 2026
  for s in '♣♦♥♠':
    n=f'(1{s}) > dbl > (2{s})'
    if s in '♣♦':
      z(n,'dbl','8-11','Teruggekaatst doublet: 4 krt. ♥ en 4 krt. ♠. Partner kiest de kleur.')
      for M,o in(('♥','♠'),('♠','♥')): nieuw(n,'2'+M,'8-11',f'4 krt. {M}, geen 4 krt. {o}.')
    else:
      o='♠' if s=='♥' else '♥'
      z(n,'dbl','8-11',f'Teruggekaatst doublet: 4 krt. ♣ en 4 krt. ♦, zonder 4 krt. {o}. Partner kiest de kleur.');nieuw(n,'2♠' if s=='♥' else '3♥','8-11',f'4 krt. {o}.')
  z('Doublet','teruggekaatst','8-11','(1♥) - doublet - (2♥) - doublet: de tegenpartij verhoogt na het doublet van partner. Na 1♣ en 1♦ belooft het 4 krt. ♥ en 4 krt. ♠, na 1♥ en 1♠ 4 krt. ♣ en 4 krt. ♦. Partner kiest de kleur. Met maar één 4 krt. hoog bied je die kleur.')
  # kwetsbaar volgen na hun zwakke 1SA, zevende ronde van 31 december 2026
  from ronde7 import KW10
  for s in KW10: z('(1SA zwak)','2'+s,None,f'5+ krt. {s}. Kwetsbaar 10-15 pt.')
  # doorgetrokken biedingen die nog niet door jullie zijn bevestigd
  for r in rows:
    if (r['na'] in('1♣ > 1♦','1♦ > 2♣') and r['bod'] and r['bod'][0]!='(') or (r['na'],r['bod'])==('1♦ > 1♥','2♠'): r['voorstel']=(r['na'],r['bod']) not in(('1♣ > 1♦','1SA'),('1♦ > 2♣','2SA'),('1♣ > 1♦','2SA'),('1♦ > 2♣','3♣'))
