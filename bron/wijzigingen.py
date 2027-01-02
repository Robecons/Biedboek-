"""Alle gewijzigde afspraken, voor het scherm Wijzigingen (onder Meer). Maakt wijzigingen.json.
Verandert een afspraak, zet dan bovenaan LIJST een regel bij: wat het was en wat het nu is. origineel.py stopt het bouwen als dat ontbreekt.
Alleen afspraken: geen nieuwe schermen, oefenvragen of verbeterde tekst die niets aan het bieden verandert. Geen namen.
Een regel: (situatie, titel, was, nu, bod) of (situatie, titel, was, nu, bod, later).
 situatie: WIJ = alleen wij bieden, TUSSEN = wij openen en zij bieden tussen, ZIJ = zij openen
 was: leeg als er nog niets over in het biedboek stond
 bod: waar de knop "Bekijk dit bod" heen gaat (sleutel zoals in biedsysteem.json); leeg als het over meer biedingen gaat
 later: datum waarop dit opnieuw is veranderd. Zet die erbij als een nieuwe wijziging een oude vervangt
De datum is de dag waarop het is besloten."""
import json
from keuzes import stelsel
WIJ,TUSSEN,ZIJ='wij','tussen','zij'
LIJST=[
('2027-01-02',[
 (WIJ,'1♣/1♦/1♥ - 1♥/1♠ - 2♥/2♠ met 4 krt. steun','12-14 pt. na herwaardering.','11-14 pt. na herwaardering. 11 pt. heb je alleen bij een lichte opening waarvan de korte kleuren weinig extra tellen. Na 3♥/3♠ van partner pas je met 11-12 pt.','1♣ > 1♥ > 2♥'),
 (TUSSEN,'1♥/1♠ - (volgbod) - hun kleur, openaar met een minimum','3♥/3♠ met 12-13 pt. na herwaardering.','3♥/3♠ met 11-13 pt. na herwaardering.','1♠ > (2♦) > 3♦ > 3♠'),
]),
('2027-01-01',[
 (WIJ,'Punten tellen na een fit met een doubleton HV, HB of VB','De plaatjes telden mee en de doubleton ook nog voor 1.','Zo\'n doubleton krijgt er niets bij: HV is samen 5, HB 4 en VB 3. Een doubleton met een aas of een kleine kaart, zoals AH, H4 of V4, houdt het extra punt. Dit geldt ook als zij tussenbieden of openen.',''),
 (WIJ,'1♥/1♠ - 2♥/2♠, openaar past','Met 12-13 pt. na herwaardering.','Met 11-13 pt. na herwaardering. Minder dan 13 heb je alleen met een kale H of V, of met HV, HB of VB als doubleton.','1♥ > 2♥ > pas'),
]),
('2026-12-31',[
 (WIJ,'Regel van 20 met een kale H, V of B','De kale honneur telde gewoon mee.','Een kale H, V of B telt één punt minder. Elke hand met 12 pt. open je nog steeds.','1♥'),
 (WIJ,'Punten tellen na een fit met een kale H, V of B','De honneur telde mee en de singleton ook nog voor 2.','Alleen de hoogste van de twee telt. Een kale H of V krijgt er niets bij, een kale B 1 pt. Dit geldt ook als zij tussenbieden of openen.',''),
 (WIJ,'1♥/1♠ - 2♥/2♠, openaar past','Met 13 pt. na herwaardering.','Met 12-13 pt. na herwaardering. Minder dan 13 heb je alleen met een kale H of V.','1♥ > 2♥ > pas','2027-01-01'),
 (ZIJ,'(Zwakke 1SA) - 2♣/2♦/2♥/2♠','8-15 pt. met een 5+ krt., kwetsbaar of niet.','8-15 pt. met een 5+ krt., kwetsbaar 10-15 pt.','(1SA zwak) > 2♥'),
]),
('2026-12-29',[
 (WIJ,'Punten tellen na een fit','Doubleton 1, singleton 2, renonce 3. Een extra troef telde niet, en het gold alleen in ♥ en ♠.','Doubleton 1, singleton 2, renonce 3 en elke troef boven de acht samen 1. Dit geldt bij elke fit, ook in ♣ en ♦, na Stayman en na een transfer met een 6 krt. Ook de eerste steun telt meteen zo. Niet na een zwakke opening.','','2027-01-01'),
 (WIJ,'1♥/1♠ - 2♥/2♠','6-10 gewone punten.','6-10 pt. na herwaardering.','1♥ > 2♥'),
 (WIJ,'1♥/1♠ - 3♥/3♠','0-5 gewone punten met 4+ krt. steun.','0-5 pt. na herwaardering met 4+ krt. steun.','1♥ > 3♥'),
 (WIJ,'1♥/1♠ - 4♥/4♠','13-15 pt., of 11-12 pt. met 4+ krt. steun.','13-15 pt. na herwaardering. Met 11-12 pt. bied je eerst 2♣/2♦ en daarna 3♥/3♠.','1♥ > 4♥'),
 (WIJ,'1♥/1♠ met steun en 20+ pt.','','Eerst 2♣/2♦, daarna 4SA om azen te vragen. Punten na herwaardering.','1♥ > 2♣'),
 (WIJ,'Openaar steunt 1♥/1♠ van partner met 4 krt.','12-14, 15-17 of 18-19 gewone punten.','12-14, 15-17 of 18+ pt., meteen na herwaardering.','1♣ > 1♥ > 3♥'),
 (WIJ,'1♣/1♦/1♥ - 1♥/1♠ - 3 in partners kleur','','Partner past met 6-8 pt. en biedt de manche vanaf 9 pt., na herwaardering.','1♣ > 1♥ > 3♥ > 4♥'),
 (WIJ,'2♦ - 2♠ met ♥','3♥ met 11 pt., 4♥ vanaf 12 pt.','Altijd 4♥.','2♦ > 2♠ > 4♥'),
 (WIJ,'1♣ - 2♣ en 1♦ - 2♦','11-12 gewone punten.','11-12 pt. na herwaardering.','1♣ > 2♣'),
 (WIJ,'1♣ - 3♣ en 1♦ - 3♦','0-5 gewone punten.','0-5 pt. na herwaardering.','1♣ > 3♣'),
 (WIJ,'1♣/1♦ met 0-5 pt. en een 6 krt. ♥/♠','','Passen.','1♣ > pas'),
 (WIJ,'1♣ - 1♥ met 5-5 in ♥ en ♦, 12+ pt.','','Eerst 1♥, daarna ♦. Na 1♦ met 5-5 in ♥ en ♣ net zo.','1♣ > 1♥'),
 (WIJ,'1♣/1♦ - 2♥/2♠ met een slechte 6 krt., kwetsbaar','Er stond alleen: let op de kwetsbaarheid.','Niet springen. Bied eerst 1♥/1♠ en daarna 2♥/2♠.','1♣ > 2♥'),
 (WIJ,'1♣/1♦ - 2♥/2♠, openaar met steun','','Pas t/m 14 pt., 3♥/3♠ met 15-17 pt., 4♥/4♠ vanaf 18 pt., na herwaardering.','1♣ > 2♥ > 3♥'),
 (WIJ,'1♣/1♦ - 1♥ - 1♠','12-17 pt., partner mocht passen.','12-17 pt., één ronde forcing.','1♣ > 1♥ > 1♠'),
 (WIJ,'1♣/1♦ - 1♥ - 1♠ met 4 krt. ♠','','2♠ met 6-10 pt., 3♠ met 11-12 pt., 4♠ vanaf 13 pt., na herwaardering.','1♣ > 1♥ > 1♠ > 2♠'),
 (WIJ,'1♣/1♦ - 1♥ - 1♠ - 1SA, het vervolg van openaar','','Pas met 12-15 pt., 2SA met 16-17 pt. Met een 6 krt. ♣/♦: 2♣/2♦ met 11-14 pt., 3♣/3♦ met 15-17 pt.','1♣ > 1♥ > 1♠ > 1SA > 2SA'),
 (WIJ,'1♣ - 1♥/1♠ - 2♣ en 1♦ - 1♥/1♠ - 2♦','','Met 6-10 pt. past partner, ook met een 5 krt. ♥/♠. 2♥/2♠ is een 6 krt. 2SA is 11-12 pt., 3SA vanaf 13 pt.','1♣ > 1♥ > 2♣ > 2SA'),
 (WIJ,'1♣ - 1♦ - 2SA','','Evenwichtig met 18-19 pt., mancheforcing.','1♣ > 1♦ > 2SA'),
 (WIJ,'1♦ - 2♣ - 3♣','','12-14 pt. met 4 krt. ♣. Partner mag passen.','1♦ > 2♣ > 3♣'),
 (WIJ,'1♦ - 1♥/1♠ met 3 krt. steun en een 6 krt. ♦','Er stond niet wat voorgaat.','2♦. Zonder 6 krt. ♦ is het 2♥/2♠ met 3 krt. steun en een singleton of renonce.','1♦ > 1♥ > 2♦'),
 (WIJ,'1♥ - 1♠ met 3 krt. ♠ en 15-19 pt.','Alleen met 15-17 pt. en een tweede kleur stond vast: eerst die kleur.','Altijd eerst je eigen kleur, daarna steun.','1♥ > 1♠ > 3♥'),
 (WIJ,'1♣/1♦ - 1SA, het vervolg van openaar','','Evenwichtig met 12-13 pt. pas je. Een 6 krt. is 2♣/2♦ met 11-14 pt. en 3♣/3♦ met 15-17 pt. Een hogere tweede kleur is 16-19 pt. 2SA is 18-19 pt.','1♣ > 1SA > 2♣'),
 (WIJ,'1 in een kleur - 1SA - 2SA','','18-19 pt. Partner past met 6 pt. en biedt 3SA vanaf 7 pt.','1♥ > 1SA > 2SA > 3SA'),
 (WIJ,'1♣/1♦ - 2SA, openaar','','Pas t/m 12 pt., 3SA vanaf 13 pt.','1♣ > 2SA > 3SA'),
 (WIJ,'1♥/1♠ - 1SA - 2 in een lagere kleur, partner','','Met 6-8 pt.: pas met 4 krt. mee, of terug naar 2♥/2♠ met een doubleton in de openingskleur. Met 9-10 pt.: 3 in die kleur met 4 krt. mee, anders 2SA.','1♥ > 1SA > 2♣ > 2♥'),
 (WIJ,'Openen met 5-5 in ♥ en ♠','','1♠.','1♠'),
 (WIJ,'Openen met 6 krt. ♥/♠ en 4 krt. in de andere hoge kleur, 9-11 pt.','2♣.','2♦ met 9 pt., 1♥/1♠ met 10-11 pt.','2♥'),
 (WIJ,'Openen met 6 krt. ♥/♠ en 5 krt. ♣/♦, 9-11 pt.','2♦ (Multi).','1♥/1♠.','1♥'),
 (WIJ,'1SA - 2♦/2♥ (transfer) - 2♥/2♠ - 3SA','10-14 pt.','10-15 pt.','1SA > 2♦ > 2♥ > 3SA'),
 (WIJ,'2SA - 5SA','Openaar gaat met een maximum naar 6SA.','Alleen met 22 pt. gaat openaar naar 6SA.','2SA > 5SA > 6SA'),
 (WIJ,'2SA - 4SA met een evenwichtige hand','Er stond geen grens bij.','Vanaf 12 pt.: eerst azen vragen, daarna 6SA.','2SA > 4SA'),
 (WIJ,'2SA - 3♠ - 4♣ met lange ♣','4♥ vanaf 8 pt. Bij 4SA stond geen grens.','4♥ met 8-10 pt., 4SA vanaf 11 pt.','2SA > 3♠ > 4♣ > 4SA'),
 (WIJ,'5SA als uitnodiging voor slem','Er stond niet wanneer 5SA dit betekent.','Alleen direct na onze opening 2SA (10-11 pt.) en na een sprong van openaar naar 2SA (13-14 pt.).','5SA'),
 (TUSSEN,'Punten tellen als zij tussenbieden','Steun gaf je op gewone punten.','Net als zonder tussenbod: na herwaardering.','1♥ > (1♠) > 2♥'),
 (TUSSEN,'1♥/1♠ - (volgbod) - 4♥/4♠','13-15 pt., of 11-12 pt. met 4+ krt. steun.','13-15 pt. na herwaardering. Met 11-12 pt. bied je hun kleur.','1♥ > (2♣) > 4♥'),
 (TUSSEN,'1♥/1♠ - (volgbod) - hun kleur','11-12 pt. met precies 3 krt. steun. Het vervolg stond er niet bij.','11-12 pt. na herwaardering met 3+ krt. steun. Openaar biedt 3♥/3♠ met 12-13 pt. en 4♥/4♠ vanaf 14 pt.','1♥ > (1♠) > 2♠'),
 (TUSSEN,'1♦/1♥/1♠ - (volgbod op 2-niveau) met 12+ pt. en een eigen 5 krt., zonder fit','','Eerst doublet, daarna je kleur. Partner mag dan niet passen.','1♥ > (2♣) > dbl'),
 (TUSSEN,'1♣ - 1♥ - (1♠) met 3 krt. ♥ en 6 krt. ♣','Er stond niet wat voorgaat.','Doublet: 3 krt. steun.','1♣ > 1♥ > (1♠) > dbl'),
 (TUSSEN,'1SA - (volgbod) - 3SA','10-14 pt.','10-15 pt. Dat geldt ook via 2SA.','1SA > (2♥) > 3SA'),
 (TUSSEN,'4SA - (tussenbod) met 2 keycards (DOPI)','De gewone stappen.','De eerste kleur boven hun bod is zonder troefvrouw, de tweede met troefvrouw.','4SA (troef) > (tussenbod)'),
 (ZIJ,'Partner na (1♣/1♦) - doublet - (2♣/2♦)','Doublet was 8+ pt., partner kiest een kleur.','Met 8-11 pt.: doublet met 4 krt. ♥ en 4 krt. ♠. Met maar één van die twee bied je 2♥ of 2♠.','(1♣) > dbl > (2♣) > dbl'),
 (ZIJ,'Partner na (1♥/1♠) - doublet - (2♥/2♠)','Doublet was 8+ pt., partner kiest een kleur.','Met 8-11 pt. en 4 krt. in de andere hoge kleur: 2♠ of 3♥. Zonder die kleur: doublet met 4 krt. ♣ en 4 krt. ♦.','(1♥) > dbl > (2♥) > dbl'),
 (ZIJ,'Partners volgbod steunen','8-11 gewone punten.','8-11 pt. na herwaardering.','(1♥) > 1♠ > steun'),
 (ZIJ,'(Zwakke 2) met een sterke 5-5','Er stond niet of je doubleert of de Wereldconventie biedt.','Vanaf 14 pt. de Wereldconventie, geen doublet.','(2♥) > dbl'),
 (ZIJ,'(1 in een kleur) - 1SA (Raptor) - 2SA of 3SA','2SA was "sterk", met dekking. 3SA stond er niet.','2SA is 13-15 pt. met dekking en nodigt uit. 3SA is 16+ pt. met dekking. Na 2SA gaat partner door vanaf 11 pt.','(1♥) > 1SA > 2SA'),
]),
('2026-12-28',[
 (WIJ,'Openen met 4-4 of 5-5 in ♣ en ♦','','Altijd 1♦.','1♦'),
 (WIJ,'Openen met 6-3-2-2, 6 krt. ♣/♦ en 14-17 pt.','1SA mocht.','Altijd 1SA, niet 1♣ of 1♦.','1SA'),
 (WIJ,'2SA openen','Evenwichtig. Meer stond er niet over de verdeling.','Dezelfde verdelingen als bij 1SA, dus ook met een 5 krt. ♥/♠ of een 5 of 6 krt. ♣/♦.','2SA'),
 (WIJ,'Openen met een 5 krt. ♥/♠ en 10-11 pt.','Er stond niet wat voorgaat.','Klopt de regel van 20, dan 1♥/1♠. Anders 2♥/2♠.','2♥'),
 (WIJ,'3 in een kleur openen','Een zwakke hand, zonder punten erbij.','5-9 pt. Kwetsbaar heb je zelf 7 slagen nodig, niet kwetsbaar 6. Heb je er minder, dan pas je.','3♥'),
 (WIJ,'1♣ - pas en 1♣ - 1♦','1♦ was minder dan 12 pt., zonder ondergrens.','Pas is 0-5 pt. 1♦ begint bij 6 pt.','1♣ > 1♦'),
 (WIJ,'1♣/1♦ met 4-4 in ♥ en ♠','','Altijd eerst 1♥.','1♣ > 1♥'),
 (WIJ,'1♣ met 11-12 pt., evenwichtig','Zowel 1♦ als 2SA paste.','2SA gaat voor 1♦.','1♣ > 2SA'),
 (WIJ,'1♣/1♦ - 2♥/2♠','6-11 pt.','6-10 pt. Met 11-12 pt. bied je eerst 1♥/1♠ en na 1SA 2♣.','1♣ > 2♥'),
 (WIJ,'1♦ - 3♣ en 1♠ - 3♥','6-11 pt.','6-9 pt. Vanaf 10 pt. bied je 2♣ of 2♥, ook met een 6 krt.','1♠ > 3♥'),
 (WIJ,'1♣/1♦ - 1♥ - 1♠ - 1SA','','6-10 pt. met 4 krt. ♥ en zonder 4 krt. ♠.','1♣ > 1♥ > 1♠ > 1SA'),
 (WIJ,'1♥/1♠ - 2♣/2♦ met 4 krt. in de andere hoge kleur','Vanaf 11 pt.','Vanaf 10 pt., met 4+ krt. ♣/♦. 1♠ na 1♥ blijft 6-9 pt.','1♥ > 2♣'),
 (WIJ,'1♥/1♠ - 1SA, het vervolg van openaar','','Evenwichtig met 12-13 pt. pas je, met 18-19 pt. bied je 2SA. Een tweede kleur is 12-17 pt. Een 6 krt. is 2♥/2♠ met 11-14 pt. en 3♥/3♠ met 15-17 pt.','1♥ > 1SA > 2♥'),
 (WIJ,'1SA - pas','','0-7 pt. of een matige 8, zonder 5 krt. ♥/♠.','1SA > pas'),
 (WIJ,'2SA met een zwakke hand en lange ♣/♦','3♠ was zwak met 5+ krt. ♣/♦.','3♠ is 0-4 pt. met een 6 krt. Met een 5 krt. en 0-4 pt. pas je. Met 5-7 pt. ga je via 3♣ naar 3SA.','2SA > 3♠'),
 (WIJ,'2SA - 4SA en 2SA - 5SA','','4SA vraagt azen. 5SA is 10-11 pt. en nodigt uit voor 6SA.','2SA > 5SA'),
 (TUSSEN,'1♥ - (2♦) - 2♠ of 3♣','10+ pt. met 5 krt.','8-11 pt. met 5 krt. Partner mag passen.','1♥ > (2♦) > 2♠'),
 (ZIJ,'(1 in een kleur) - doublet met een evenwichtige hand','Vanaf 18 pt.','Vanaf 16 pt. Daarna bied je SA.','(1♥) > dbl'),
 (ZIJ,'(1 in een kleur) en springen naar 2','Met een 5+ krt.','Met een 6 krt. Met een 5 krt. volg je op 1-niveau.','(1♣) > 2♥'),
 (ZIJ,'(Zwakke 2♦/2♥) en zelf 2♥/2♠ of 3♥/3♠ bieden','Allebei met een goede 5+ krt.','Op 2-niveau een 5 krt., of een 6 krt. met 10-11 pt. De sprong naar 3♥/3♠ is een goede 6 krt. met 12-15 pt.','(2♥) > 3♠'),
]),
('2026-12-27',[
 (WIJ,'1♥/1♠ - 2♥/2♠, openaar','Pas met 11-12 pt., 3♥/3♠ met 13-14 pt.','Pas met 13 pt., 3♥/3♠ met 14 pt., hulp vragen in een kleur (trial bid) met 15-17 pt., 4♥/4♠ vanaf 18 pt., na herwaardering.','1♥ > 2♥ > 3♥','2026-12-31'),
 (WIJ,'1♥/1♠ - 2♥/2♠ met hulp nodig in meer kleuren','','Vraag hulp in je langste kleur. Zijn ze even lang, dan neem je het laagste bod.','1♥ > 2♥ > 3♣'),
 (WIJ,'1♥/1♠ - 2♥/2♠ - 2SA of een trial bid, partner','Een minimum is 6-8 pt., een maximum 9-10 gewone punten.','Dezelfde grens, maar na herwaardering: vanaf 9 pt. is het een maximum.','1♥ > 2♥ > 2SA > 4♥'),
 (WIJ,'1♦ - 2♣ - 2♠','Alleen met 4 krt. ♠ en 16-19 pt.','Ook vanaf 15 pt. met 6 krt. ♦ en een sterke 3 krt. ♠, zoals HBx.','1♦ > 2♣ > 2♠'),
 (WIJ,'2♦ - 2♠ met ♥','3♥ met 9-10 pt., 4♥ vanaf 11 pt. Een doubleton telde niet mee.','3♥ met 11 pt., 4♥ vanaf 12 pt. Een doubleton telt 1 pt.','2♦ > 2♠ > 4♥','2026-12-29'),
 (TUSSEN,'1♥/1♠ - (volgbod) - hun kleur','','11-12 pt. met precies 3 krt. steun: uitnodiging voor de manche.','1♥ > (1♠) > 2♠','2026-12-29'),
 (TUSSEN,'1♠ - (2♥) - 3♠','8-11 pt.','0-5 pt. met 4+ krt. steun, net als zonder volgbod.','1♠ > (2♥) > 3♠'),
]),
('2026-12-26',[
 (WIJ,'Openen met een 7 krt. ♥/♠ en 9-11 pt.','Er stond niet wat voorgaat.','Klopt de regel van 20, dan 1♥/1♠. Een 7 krt. open je niet met 2♦.','1♥'),
 (WIJ,'1♣ - 1♦, het vervolg van openaar','1♥/1♠ was 12-17 pt. en partner mocht passen. 2♣ was 11-14 pt. met 6 krt. 1SA stond er niet.','1♥/1♠ is 16-19 pt. met 5+ krt. ♣, één ronde forcing. 1SA is 12-13 pt., evenwichtig. 2♣ mag tot 15 pt. ook met een 5 krt. ♣ en een singleton of renonce.','1♣ > 1♦ > 1♥'),
 (WIJ,'1♦ - 2♣ - 2SA','','12-13 pt., evenwichtig. Partner mag passen.','1♦ > 2♣ > 2SA'),
 (WIJ,'1♦ - 2♣ - 3♦','Er stond niet of partner mag passen.','Mancheforcing.','1♦ > 2♣ > 3♦'),
 (WIJ,'1♣ - 2♣ en 1♦ - 2♦','Er stond niet of openaar mag passen.','Eén ronde forcing.','1♣ > 2♣'),
 (WIJ,'1♣/1♦ - 1♥/1♠ - 2♥/2♠','4 krt. steun.','4 krt. steun, of 3 krt. met een singleton of renonce.','1♣ > 1♥ > 2♥'),
 (WIJ,'1♣/1♦ - 1♥/1♠ - 2♥/2♠, partner','','Pas met 6-10 pt., 3♥/3♠ met 11-12 pt., 4♥/4♠ vanaf 13 pt., na herwaardering. Na 3♥/3♠ past openaar met 12 pt.','1♣ > 1♥ > 2♥ > 3♥'),
 (WIJ,'1♥ - 1♠','6-10 pt.','6-9 pt., één ronde forcing.','1♥ > 1♠'),
 (WIJ,'1♥ - 1♠, het vervolg van openaar','','1SA is 12-13 pt., evenwichtig. 2♠ is 12-14 pt. met 3 of 4 krt. ♠, ook met een tweede kleur. 3♠ is 15-17 pt. en 4♠ 18-19 pt. met 4 krt. ♠. 2♥ is 11-14 pt. en 3♥ 15-17 pt. met een 6 krt. ♥.','1♥ > 1♠ > 2♠','2026-12-29'),
 (WIJ,'1SA met 5-4 in ♥ en ♠','Via 2♣, of via 3♦/3♥ met "9/10+" pt.','T/m 9 pt. via 2♣, vanaf 10 pt. via 3♦ of 3♥. Met 5-5 blijft het vanaf 9 pt.','1SA > 3♦'),
 (WIJ,'1SA - 3SA','10-14 pt.','10-15 pt.','1SA > 3SA'),
 (WIJ,'1SA - 4SA en 1SA - 6SA','','4SA is 16-17 pt. en nodigt uit voor 6SA. 6SA is 18+ pt.','1SA > 4SA'),
 (WIJ,'Wat een goede 8, 10 of 16 is na 1SA','','Een hand met een 5 krt., of met minstens twee tienen of negens bij je honneurs. Met 4-3-3-3 is het nooit goed.','1SA > 2♣ > 2♦ > 2SA'),
 (WIJ,'2SA met een 6 krt. en sleminteresse','4♣, 4♦, 4♥ en 4♠ waren je eigen kleur.','Een transfer vanaf 8 pt.: 4♣ toont ♦, 4♦ toont ♥, 4♥ toont ♠. Met ♣ ga je via 3♠. Dit gaat voor 3♦ en 3♥.','2SA > 4♣'),
 (WIJ,'2SA - 3♠ - 4♣ met een 6 krt. ♣','Dan was je altijd zwak.','4♥ is vanaf 8 pt. met sleminteresse. 4SA vraagt azen, met ♣ als troef.','2SA > 3♠ > 4♣ > 4♥','2026-12-29'),
 (WIJ,'2♣ - 2♦, openaar met een zwakke hand','','Hij biedt zijn langste hoge kleur. Met 4-4 biedt hij 2♥.','2♣ > 2♦ > 2♥'),
 (WIJ,'Passen na onze sterke 2♣ of 2♦','Er stond niet of partner mag passen.','Biedt openaar daarna 3 in zijn kleur (8 of 9 slagen), dan past partner alleen als hij geen slag heeft. Is het 2SA met 23-24 pt., dan past hij alleen met 0-1 pt.','2♣ > 2♦ > 2SA'),
 (WIJ,'2♦ - 2♥, 2♠ en 2SA','2♠ had geen punten. 2SA was 14+ pt.','2♠ is 12-14 pt. met 3+ krt. ♥. 2♥ is t/m 11 pt., of zonder steun in ♥. 2SA is 15+ pt.','2♦ > 2♠'),
 (WIJ,'2♦ - 2♠ met ♥','3♥ met 9-10 pt., 4♥ met 11 pt.','Een singleton telt 2 pt. en een renonce 3 pt. Daarna 3♥ met 9-10 pt., 4♥ vanaf 11 pt.','2♦ > 2♠ > 4♥','2026-12-27'),
 (WIJ,'2♦ - 2SA met negen slagen','','Openaar biedt zijn kleur op 4-niveau.','2♦ > 2SA > 4♣'),
 (TUSSEN,'1♣/1♦ - (volgbod op 1-niveau) met steun','','2 in de kleur is 6-10 pt. en 3 in de kleur is 11-12 pt.','1♣ > (1♥) > 2♣'),
 (TUSSEN,'1♣/1♦ - (volgbod op 1-niveau) - 1SA','','6-10 pt. Dekking in hun kleur hoeft niet.','1♣ > (1♥) > 1SA'),
 (TUSSEN,'1♣/1♦ - 1♥/1♠ - (doublet) met 4 krt. steun','','2♥/2♠ met 12-14 pt., 3♥/3♠ met 15-17 pt. Redoublet is precies 3 krt. steun.','1♣ > 1♥ > (dbl) > 2♥'),
 (TUSSEN,'1♥/1♠ - (gewoon volgbod) met steun','','Zoals zonder volgbod: 2 in de kleur is 6-10 pt., 3 is 0-5 pt. en 4 is 13-15 pt.','1♥ > (1♠) > 2♥','2026-12-29'),
 (TUSSEN,'Nieuwe kleur na hun volgbod, 8-11 pt.','Er stond niet of openaar mag passen.','Openaar mag passen.','1♦ > (1♠) > 2♥'),
 (ZIJ,'Nieuwe kleur na ons volgbod, 8-11 pt.','Er stond niet of partner mag passen.','Partner mag passen.','(1♣) > 1♥ > nieuwe kleur'),
 (ZIJ,'Doublet op hun Multi 2♦','Er stond niet of partner mag passen.','Partner moet bieden.','(2♦ Multi) > dbl'),
]),
('2026-12-25',[
 (WIJ,'2♥/2♠ openen, kwetsbaar','10-11 pt. Er stond niet of een zwakke 6 krt. ook mocht.','Alleen met een 5 krt. en 10-11 pt. Met een zwakke 6 krt. pas je.','2♥'),
 (WIJ,'2♦ openen met een sterke hand in ♣/♦','8 of 9 slagen.','9 slagen. Met 8 slagen open je 2♣.','2♦'),
 (WIJ,'2SA openen met 19 pt.','Met minstens 2 krt. ♣.','Met minstens 2 krt. ♣, maar niet met een 4 krt. ♦ of een 5 krt. ♥/♠.','2SA'),
 (WIJ,'1♣/1♦ - 1♥/1♠ - 1SA','Er stonden geen punten bij.','12-13 pt.','1♣ > 1♥ > 1SA'),
 (WIJ,'1♣/1♦ - 1♥/1♠, openaar met 4 krt. steun','','2♥/2♠ met 12-14 pt., 3♥/3♠ met 15-17 pt., 4♥/4♠ met 18-19 pt.','1♣ > 1♥ > 2♥','2026-12-29'),
 (WIJ,'1♣/1♦ - 1♥/1♠ - 2SA','Er stond niet of partner mag passen. De antwoorden op 3♣ stonden er niet.','18-19 pt., mancheforcing. Na 3♣ toont 3 in partners kleur 3 krt. steun en is 3♦ zonder die steun. Na 1♠ is 3♥ een 4 krt. ♥.','1♣ > 1♠ > 2SA'),
 (WIJ,'1♥/1♠ met 10+ pt.','Er stond niet of het forcing is.','Een nieuwe kleur is één ronde forcing. Met 10-11 pt. mag je onder de manche stoppen.','1♥ > 2♣'),
 (WIJ,'1SA - 2♣','0+ pt.','0-9 pt. Met een 4 krt. ♥/♠ en 10+ pt. bied je 3♣.','1SA > 2♣'),
 (WIJ,'1SA - 2♣ met 4-4-4-1 en minder dan 8 pt.','Met elke singleton.','Alleen met een singleton ♣.','1SA > 2♣'),
 (WIJ,'1SA - 2♣, openaar toont een 5 krt. ♥/♠','','Zwak: pas of 3 in die kleur. Met 8-9 pt.: 4 in die kleur met 3 krt. steun, anders 3SA.','1SA > 2♣ > 3♣'),
 (WIJ,'1SA - 2♣ - 2♥ - 2♠','','8-9 pt. met 4 krt. ♠. Openaar biedt pas of 4♠ met 4 krt. ♠, en 2SA of 3SA zonder.','1SA > 2♣ > 2♥ > 2♠'),
 (WIJ,'1SA - 2SA','6 krt. ♦, of een uitnodiging met 8-9 pt.','Alleen 6 krt. ♦ met 0-7 pt. Uitnodigen gaat via 2♣ en daarna 2SA.','1SA > 2SA'),
 (WIJ,'1SA - 3SA','10+ pt.','10-14 pt., zonder 4 krt. ♥/♠.','1SA > 3SA','2026-12-26'),
 (WIJ,'1SA met een 6 krt. ♣/♦','Er stond niet hoe je dit biedt vanaf 8 pt.','Met 8-9 pt. nodig je uit via 2♣. Met 10+ pt. bied je 3SA.','1SA > 2♣'),
 (WIJ,'1SA met 5-5 in ♥ en ♠','Er stond niet welke kleur eerst komt.','Altijd eerst ♠ met 3♥, daarna 4♥.','1SA > 3♥'),
 (WIJ,'1SA met 6-4 in ♥ en ♠','Er stond niet wat voorgaat.','Bied het als een 6 krt.: een transfer.','1SA > 2♦'),
 (WIJ,'2♣ - 2SA - 3SA','10 pt. met 4-4 in ♥ en ♠.','9-10 pt. met 4-4 in ♥ en ♠.','2♣ > 2SA > 3SA'),
 (WIJ,'2♦ - 2♠ met ♥','3♥ met 9-11 pt.','3♥ met 9-10 pt., 4♥ met 11 pt.','2♦ > 2♠ > 4♥','2026-12-26'),
 (WIJ,'2♥/2♠ - 2SA - 4♥/4♠','9-11 pt. met een 6 krt.','Vervallen. Die hand opent 2♦.','2♥ > 2SA'),
 (TUSSEN,'1♣ - (1♦) - doublet, 1♥ of 1♠','Doublet was 4 krt. ♥ en 4 krt. ♠. 1♥/1♠ was een 4+ krt.','Doublet is 4 krt. ♥ en/of ♠. 1♥/1♠ is een 5+ krt.','1♣ > (1♦) > dbl'),
 (TUSSEN,'1♣ - 1♦ - (1♥) met 4 krt. ♠','Doublet.','1♠. Doublet heeft geen betekenis.','1♣ > 1♦ > (1♥) > 1♠'),
 (ZIJ,'(1 in een kleur) - doublet','11-14 pt. met steun voor elke andere kleur.','11-15 pt. met steun voor elke andere kleur.','(1♥) > dbl'),
 (ZIJ,'(1 in een kleur) - doublet - (verhoging) - doublet','Er stond geen uitleg bij.','8+ pt., partner kiest een kleur.','(1♥) > dbl > (2♥) > dbl','2026-12-29'),
 (ZIJ,'(1SA) - 2♥/2♠ (Muiderberg)','♥ of ♠ met een lage kleur.','Precies 5 krt. ♥/♠ en 4+ krt. ♣/♦.','(1SA sterk) > 2♥'),
 (ZIJ,'(1SA) - 2♣ (Landy), de antwoorden','','2♥/2♠ is voorkeur en 2♦ vraagt naar de langste kleur. 3♥/3♠ nodigt uit met 8-11 pt. 2SA is de sterke vraag.','(1SA sterk) > 2♣ > 2♦'),
 (ZIJ,'(2♦ Multi) - 2♥/2♠ of 3♥/3♠','Allebei met een goede 5+ krt.','Op 2-niveau een 5 krt., of een 6 krt. met 10-11 pt. 3♥/3♠ is een goede 6 krt. met 12-15 pt.','(2♦ Multi) > 3♥'),
]),
]
def maak():
  S=stelsel();uit=[];dagen=[d for d,_ in LIJST]
  assert dagen==sorted(set(dagen),reverse=True),'nieuwste datum bovenaan, elke datum één keer'
  for d,l in LIJST:
    r=[]
    for s,t,was,nu,k,*later in l:
      assert s in(WIJ,TUSSEN,ZIJ) and t and nu and was!=nu,(d,t)
      if k and k not in S: raise SystemExit(f'wijzigingen.py: het bod bij "{t}" ({d}) bestaat niet: {k}')
      if later and not(later[0]>d and later[0] in dagen): raise SystemExit(f'wijzigingen.py: "later" klopt niet bij "{t}" ({d})')
      r.append({'s':s,'t':t,'was':was,'nu':nu,**({'k':k} if k else {}),**({'later':later[0]} if later else {})})
    uit.append({'d':d,'l':r})
  return {'dagen':uit,'keuzes':sorted(k.split('/')[1] for k in json.load(open('../keuzes.json'))['docs'])}   # keuzes: wat hier al in verwerkt is; een nieuwere keuze uit de Claude-versie zet app.js er los boven
if __name__=='__main__':
  u=maak();json.dump(u,open('wijzigingen.json','w'),ensure_ascii=False,indent=1);print(sum(len(x['l']) for x in u['dagen']),'gewijzigde afspraken')
