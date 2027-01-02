# Werkbestanden van Onze Bridgetrainer

De app in de hoofdmap wordt hieruit gemaakt. Pas dus deze bestanden aan en niet de JSON-bestanden in de hoofdmap. Bouw daarna alles opnieuw met `sh maak.sh`.

## Wat staat waar

- `gen.py`: alle biedingen, overgenomen uit het Word-biedboek
- `aanvul.py`: aanvullingen na controle met het Word-biedboek
- `besluit.py`: genomen besluiten
- `wijzigingen.py`: alle gewijzigde afspraken per dag, voor het scherm Wijzigingen, zie Wijzigingen
- `afspraak.py`: de uitgewerkte 1SA-route en de eerste open punten
- `voorstel.py`: ingevulde voorstellen, de overige open punten en het merkteken "(aangevuld)"
- `conv.py`: uitleg en voorbeeldhanden per conventie
- `bank.py`: regels waarmee de oefenvragen worden gemaakt
- `tussen.py`: extra oefenvragen met een tussenbod van de tegenpartij (lijst `_tb`), met eigen regels en een eigen startgetal. Zo blijven de vragen uit `bank.py` gelijk. `als` bij een vraag wijst naar het biedverloop zonder tussenbod waar de afspraak staat (system on, of steun met fit); `cv` naar de conventie waar de vraag bij meetelt. `m` is een code van de tekst van een afspraak die pas door een keuze is ontstaan (`merk()` in `partij.py`); verandert die tekst, dan laat de app de vraag weg
- `zij.py`: het vervolg nadat zij openen en wij tussenbieden: oefenvragen (lijst `_zij`, eigen startgetal) en de regels voor "Hele bieding met partner". `ALIAS` wijst van een echt bod (2♣) naar de omschrijving in het biedboek (zonder sprong)
- `keuzes.py`: leest de genomen keuzes uit `keuzes.json` en geeft het biedsysteem met die keuzes erin (`stelsel()`)
- `besloten.py`: regels en oefenvragen (lijst `_bes`) bij de keuzes van 26 december 2026, met een eigen startgetal. Verandert ook wat `partij.py` en de voorbeeldhanden in `conv.py` volgen
- `openen.py`: oefenvragen over openen en passen (lijst `_open`, eigen startgetal). `kan()` geeft elke opening die volgens de afspraken past; alleen handen met precies één passend bod worden een vraag. `vl` is het onderwerp, `so` de soort. Bovenin staat wat bewust ontbreekt
- `antw.py`: op dezelfde manier oefenvragen over het vervolg op onze opening (lijst `_antw`): passen of antwoorden, en de grenzen van openaars tweede bod
- `zijop.py`: op dezelfde manier oefenvragen over bieden na hun opening of volgbod (lijst `_zop`). Past er geen enkel vastgelegd bod, dan is het antwoord pas
- `ronde1.py`: zet de besluiten van 28 december 2026 aan (`toepassen()`, ook voor `partij.py`) en vervangt of verbetert de vragen die daardoor niet meer klopten
- `ronde2.py`: hetzelfde voor de tweede ronde van 28 december 2026
- `basis4.py`: oefenvragen over de besluiten van 28 december 2026 (lijst `_bs4`), bij de onderwerpen van `openen.py`, `antw.py` en `zijop.py`. Draait na `ronde2.py`; `mag()` in `zijop.py` volgt die besluiten als `bank.RONDE2` aan staat
- `ronde3.py`: de derde ronde, van 29 december 2026. Draait na `basis4.py`, zodat ook die vragen worden nagekeken. `basis()` zet aan wat al in de vragen zit, `toepassen()` zet daarna de nieuwe regels aan (ook voor `partij.py` en `conv.py`)
- `basis5.py`: oefenvragen over de besluiten van 29 december 2026 (lijst `_bs5`), gemaakt met `maaklijst()` uit `basis4.py`. Draait na `ronde3.py`; de regels voor de handen staan in `ronde3.py`. Bovenin staat wat is weggelaten omdat er geen duidelijke afspraak is
- `basis6.py`: oefenvragen over openaar die partners 1♥/1♠ met 4 krt. steunt en meteen opnieuw telt (lijst `_bs6`). Draait na de tweede stap van `ronde3.py`
- `basis7.py`: oefenvragen met punten net op de rand van afspraken die vaststaan (lijst `_bs7`), het laatste deel van Basis. Draait na `basis6.py`. Bovenin staat wat toen is weggelaten omdat er nog een voorstel openlag
- `ronde4.py`: de vierde ronde, van 29 december 2026: de lijst met 26 voorstellen. `toepassen()` zet ook alle eerdere rondes aan; gebruik die voor nieuwe vragen. De eerste stap verbetert de vragen, de tweede (`codes`) vernieuwt de codes van de afspraken bij de vragen uit `zij.py`
- `basis8.py`: oefenvragen over die 26 afspraken (lijst `_bs8`). Draait na `ronde4.py`
- `ronde5.py`: de vijfde ronde, van 29 december 2026: partner na hun verhoging, (1x) - dbl - (2x). Draait na `basis9.py` en maakt ook acht nieuwe vragen (lijst `_rd5`). `toepassen()` zet ook alle eerdere rondes aan; gebruik die voor nieuwe vragen
- `ronde6.py`: de zesde ronde, van 31 december 2026: een kale H, V of B bij de regel van 20. Draait na `ronde5.py` en maakt ook acht nieuwe vragen (lijst `_rd6`). `toepassen()` zet ook alle eerdere rondes aan; gebruik die voor nieuwe vragen
- `ronde7.py`: de zevende ronde, van 31 december 2026: kwetsbaar volgen na hun zwakke 1SA. Draait na `ronde6.py` en maakt ook zes nieuwe vragen (lijst `_rd7`). Geen `toepassen()`
- `ronde8.py`: de achtste ronde, van 1 januari 2027: een doubleton HV, HB of VB krijgt bij herwaarderen geen extra punt. Draait na `ronde7.py` en maakt ook dertien nieuwe vragen (lijst `_rd8`), drie over het besluit van 2 januari 2027. `toepassen()` zet ook alle eerdere rondes aan; gebruik die voor nieuwe vragen
- `basis9.py`: oefenvragen over een slechte 6 krt. ♥/♠ na partners 1♣/1♦, kwetsbaar (lijst `_bs9`). Draait na `basis8.py`. Alleen duidelijke gevallen: zonder aas, heer of vrouw in de kleur
- `bundel.py`: verdeelt de bestaande oefenvragen over thema's (oefenbundels). Een bundel verwijst alleen naar vragen; nieuwe vragen horen in `bank.py`. Past een vraag nergens, dan stopt het bouwen
- `soorten.py`: verdeelt de vragen van elk onderwerp in soorten, met een omschrijving. `bundel.py` zet ze in `bundels.json` (`s`, en `sv` per vraag). Past een nieuwe vraag nergens, dan stopt het bouwen: voeg dan een regel toe. Verander de id's niet, daar hangen keuzes en standen aan
- `expert.py`: maakt `expert.json` met de twee Expert-vormen, zie "Expert: Kies en verklaar en Mag je passen?". Stopt als een afspraak achter een vraag is veranderd: lees die vragen dan na en bevestig met `python3 expert.py -ok`
- `partij.py`: regels voor "Hele bieding met partner". Gebruikt de regels uit `bank.py` en vult alleen vervolgen aan die uit het biedboek volgen
- `regels.py`: zet die regels om naar JavaScript (`regels.js`), zodat de app zelf nieuwe spellen deelt en uitbiedt. Wijzig regels alleen in Python, nooit in `regels.js`
- `pdf.py`: maakt `biedsysteem.pdf` in de hoofdmap uit de afspraken en `conventies.json`. `pdf.js` verdeelt de tekst daarbij over de bladzijden. Heeft `pypdf` en Chromium of Chrome nodig (pad eventueel in `CHROME`). De pdf blijft staan als de inhoud gelijk is. De Claude-versie verwijst naar de web-app, dus daar hoeft geen bestand bij
- `word.py`: maakt `biedsysteem.docx` in de hoofdmap. Leest de opmaak die `pdf.py` maakt, dus inhoud en indeling zijn vanzelf gelijk aan de pdf. Heeft `python-docx`, `pypdf` en LibreOffice nodig (pad eventueel in `SOFFICE`); LibreOffice telt de bladzijden voor de inhoudsopgave. Ook dit bestand blijft staan als er niets is veranderd
- `origineel.py` en `wordbewerk.py`: bewaken en bijwerken van `biedsysteem-origineel.docx`, zie Originele indeling
- `kaart.py`: maakt `systeemkaart.docx` en `systeemkaart.pdf` in de hoofdmap, zie Systeemkaart. Heeft hetzelfde nodig als `word.py`
- `app.js` en `index.html`: de schermen, gelijk aan de Claude-versie
- `web.py`: maakt van de Claude-versie de losse web-app, met voortgang op het toestel, vanzelf verversen en offline gebruik
- `icoon.py`: tekent de iconen
- `test/`: tests in een browser (Playwright); `situatie.py` controleert of oefenen na een biedverloop afwisselt, `bundel.py` controleert de oefenbundels, `deellink.py` controleert het vergelijken via een link, `tussenbod.py` controleert de instelling met of zonder tussenbiedingen, `partij.py` speelt series spellen met partner, `regels.py` vergelijkt `regels.js` hand voor hand met de Python-regels (zonder browser), `melden.py` controleert de meldingen in beide versies, `naam.py` controleert het vragen van de naam, `verversen.py` controleert of de web-app nieuwe versies ophaalt, `rechten.py` controleert wie de bewerkknoppen ziet, `niveau.py` controleert het algemene niveau, `balk.py` of de blauwe balk blijft staan, `bewaard.py` of een update alles laat staan, `indeling.py` het niveau per soort vraag en wie dat scherm ziet, `fouten.py` of fouten pas in een volgende ronde terugkomen, `terug.py` controleert de weg van de uitleg terug naar de oefenvraag, `vorige.py` controleert de terugknop naar het vorige scherm, ook die van de browser, `word.py` controleert of het Word-bestand alles uit de pdf bevat (zonder browser)

## Twee versies

De app heet in beide versies "Onze Bridgetrainer", met als ondertitel "Ons biedsysteem: vijfkaart hoog met Multi" (sinds 28 december 2026). Onder het icoon op een telefoon staat "Bridgetrainer", omdat de hele naam daar niet past. De pdf en het Word-bestand heten "Ons Biedboek". Wie een persoonlijke link heeft geopend, ziet onder de ondertitel ook de twee namen uit die link (`#paar`); zet die namen nooit in de bestanden. Het onderdeel met de conventies en de zoekbalk heet "Afspraken". De Claude-versie gebruikt `index.html`, `app.js` en de JSON-bestanden uit deze map (ook `wijzigingen.json`). Keuzes staan daar in de database, in de collectie `bids`. Zet ze over met een export (een JSON-object per regel):

    KEUZES=export.txt sh maak.sh

Zonder `KEUZES` blijft `keuzes.json` in de hoofdmap zoals het is.

## Wijzigingen

Wens van de gebruiker (31 december 2026): alle gewijzigde afspraken in één overzicht in de app. Het staat onder Meer, Wijzigingen: per dag, de nieuwste bovenaan, met wat het was en wat het nu is.

- Verandert een afspraak, zet dan bovenaan `LIJST` in `wijzigingen.py` een regel bij, onder de dag waarop het is besloten. Een regel gaat over één afspraak, niet over elk bod apart. Vervangt hij een oudere regel, zet dan bij die oudere de datum als `later`.
- Alleen afspraken: geen nieuwe schermen, oefenvragen of verbeterde tekst. "Was" is wat er echt in het biedboek stond; stond er niets, laat het dan leeg.
- `python3 origineel.py -ok` weigert als er afspraken zijn veranderd en de lijst niet. Verandert er niets aan het bieden: `-ok -tekst`.
- Een keuze die in de Claude-versie is gemaakt en nog niet is verwerkt, staat daar vanzelf bovenaan. Bij "werk de app bij" komt hij ook in `LIJST`.
- `test/wijzigingen.py` controleert dit in beide versies.

## Pdf en Word

Bij elke wijziging in de afspraken gaan de pdf en het Word-bestand mee: `sh maak.sh` maakt ze allebei opnieuw. Zet ze samen met de rest in de hoofdmap. Beide versies van de app linken naar de bestanden van de web-app.

- Het Word-bestand is uitvoer. Wat iemand in zijn eigen kopie verandert, komt niet terug in de app en staat ook niet in een volgend bestand. Een nieuwe afspraak hoort dus altijd in de bron.
- Een onderdeel dat nieuw is in de opmaak van `pdf.py`, moet `word.py` ook kennen. `test/word.py` controleert of alle tekst uit de pdf in het Word-bestand staat.
- Navigeren in de pdf: de balk boven elke bladzijde, de inhoud, "blz. N" achter een bod en de regel "Zij bieden tussen" onder een hoofdstuktitel zijn links. In Word staat onder elk blok een regel terug naar het hoofdstuk en de inhoud.
- `tikbaar()` in `pdf.py` laat elke link rechtstreeks naar een bladzijde wijzen (niet elke lezer op een telefoon volgt een benoemde bestemming) en maakt de tikvlakken groter dan de tekst.
- De knoppen geven een download, geen geopend bestand. `web.js` haalt het nieuwste bestand zelf op en geeft het de naam "Ons Biedboek" met datum en tijd, dezelfde als onderaan elke bladzijde. Zo toont een telefoon geen oude versie. De knoppen in de Claude-versie openen de web-app met `#boek=pdf`, `#boek=word`, `#origineel=word`, `#kaart=pdf` of `#kaart=word`; die downloadt dan meteen. `test/downloaden.py` controleert dit.
- Bladzijden: een blok blijft heel als dat past. Een lang blok gaat verder met "vervolg" (pdf) of een herhaalde kopregel (Word). In Word begint elk hoofdstuk op een nieuwe bladzijde.
- `test/word.py` controleert ook of alle links in beide bestanden ergens uitkomen.

### Originele indeling

`biedsysteem-origineel.docx` in de hoofdmap is het met de hand gemaakte biedsysteem, in de oorspronkelijke indeling (sinds 30 december 2026 onder Meer als "Biedsysteem, originele indeling (Word)"). Dit is het uitgangspunt: het vervangt het document van 1 september 2026.

- Het wordt niet gebouwd maar bijgewerkt. Verwerk elke nieuwe of gewijzigde afspraak hier ook in, met een regel voorin (datum en wat er veranderde). Wat nog open is, staat daar ook; vul het niet zelf in.
- `origineel.py` loopt mee in `maak.sh` en stopt als er sinds de laatste keer afspraken zijn veranderd. Werk het document bij en bevestig met `python3 origineel.py -ok`. Bevestig nooit zonder te kijken.
- `wordbewerk.py` helpt bij het bijwerken: de opmaak blijft, nieuwe tekst wordt geel en ouder geel verdwijnt. Kijk daarna naar de bladzijden (LibreOffice, `--convert-to pdf`) en naar de paginanummers in de inhoudsopgave.
- Er staan geen namen in, ook niet in de eigenschappen. De versie van iemand zelf, met namen, hoort nooit in deze map.

## Systeemkaart

Twee kanten A4 liggend, in drieën te vouwen, met de indeling van de systeemkaart van de NBB. De pdf komt uit het Word-bestand.

- De tekst is met de hand ingekort en staat in `VAK` in `kaart.py`. Bij elk vak staat op welke biedingen het rust. `kaart.json` bewaart hoe die luidden bij de laatste controle.
- Verandert zo'n afspraak, dan stopt `maak.sh` en noemt het vak met de oude en de nieuwe tekst. Pas het vak zo nodig aan, bevestig met `python3 kaart.py -ok` en bouw opnieuw. Bevestig nooit zonder te kijken.
- `eigen` in `VAK`: wat alleen op de oude kaart stond en niet in het biedboek. Ook psychs, Lavinthal en verdeling later komen van die kaart.
- Er is één kaart. Wie de app met een persoonlijke link heeft geopend, krijgt achter dezelfde knoppen de kaart met namen en lidnummers; anderen krijgen lege regels. De app zegt onder de knoppen welke van de twee je krijgt. De knoppen in de Claude-versie openen de web-app bij die knoppen (`#kaart`).
- De ingevulde kaart staat als `systeemkaart.pdf.slot` en `systeemkaart.docx.slot` in de hoofdmap, versleuteld met AES-GCM (sleutel: sha256 van `biedboek-kaart|<geheim>`). `toegang.js` ontsleutelt hem en geeft hem zelf als bestand. Vertrouw niet alleen op `sw.js`: Android haalt een download soms daarbuiten op. Voor wie het adres rechtstreeks opent staat hij ook in de cache `kaart-eigen`.
- `kaart.py` heeft het geheim en de spelerslijst nodig, uit de projectbestanden (`toegang/geheim.txt`, `systeemkaart/spelers.txt`) of via `GEHEIM` en `SPELERS`. Ontbreken ze terwijl de kaart verandert, dan stopt het bouwen. Zet ze nooit in de repository. Ook nodig: `cryptography`.
- `test/kaartnamen.py` controleert wie welke kaart krijgt.
- `test/kaart.py` controleert of elk aantal punten op de kaart ook in de onderliggende biedingen staat, en of er twee kanten zijn.

## Afspraken over de inhoud

- De voortgang op het toestel hangt aan de sleutel van een vraag: biedverloop, tekst, bod en hand (`vkey` in `app.js`, `vid` in `bundel.py`). Verander die niet, anders raakt iemand zijn voortgang kwijt.
- Aanpassen van een regel waarmee handen worden getrokken in `bank.py` verandert alle vragen die daarna komen, en dus hun sleutels. Verbeter een losse foute vraag daarom achteraf in `nakijken()`. Alleen de verbeterde vraag krijgt dan een nieuwe sleutel, omdat het juiste bod erin zit.
- De opening 2♥/2♠ heet sinds 27 december 2026 "Zwakke 2♥/2♠". Daarvoor heette die "Strict 5 M+", maar het mag ook met een zwakke 6-kaart. De `id` blijft `strict`, en zoeken op de oude naam blijft werken (`convzoek` in `app.js`).
- Een 7-kaart hoog met 9-11 pt. open je met 1 in de kleur als de regel van 20 klopt (besloten op 26 december 2026).
- Na 2♦ - 2♠ met ♥ telt openaar een doubleton (1), singleton (2) of renonce (3) mee, en 1 pt. voor de zesde kaart. Hij heeft dan altijd minstens 12 pt. en biedt dus altijd 4♥; 3♥ is vervallen (besloten op 29 december 2026).
- 1♣/1♦ - 1♥/1♠ - 2♥/2♠: antwoorder en daarna ook openaar herwaarderen met 4 krt. steun. Antwoorder: t/m 10 pas, 11-12 3 in de kleur, vanaf 13 de manche. Openaar na 3 in de kleur: 11-12 pas, vanaf 13 de manche. Deze grenzen gelden alleen hier: na 1♥ - 2♥ en 2♦ - 2♠ gelden andere (besloten op 26 december 2026).
- Herwaarderen gaat overal hetzelfde zodra de troefkleur vaststaat: doubleton 1 (HV, HB of VB 0, zie de achtste ronde), singleton 2, renonce 3 en elke troef boven de acht samen 1. Ook de eerste steun telt meteen zo, en ook bij een fit in ♣/♦ (besloten op 29 december 2026; vervangt de regels van 27 december). `xt(h,M,n)` in `bank.py` telt de extra troeven als partner er n heeft beloofd. Uitzondering: na 2♥/2♠ - 2SA staat de troefkleur nog niet vast, dus daar geen herwaardering.
- 1♥/1♠ - 2♥/2♠, openaar na herwaardering: 13 pas (`PASTM` in `bank.py`; minder komt niet voor), 14 is 3 in de kleur, 15-17 trial bid, vanaf 18 de manche. Met meer kleuren om hulp in te vragen: de langste, bij gelijke lengte het laagste bod (`hulp()`). Partner na 2SA: 6-8 is 3 in de kleur, vanaf 9 de manche. Na een trial bid in een kleur geldt dat met twee verliezers in die kleur (besloten op 27 december 2026). Hoe je verliezers telt staat in `los()` en in de uitleg bij trial bids.
- Na (1SA sterk) - 2♥/2♠ (Muiderberg) vraagt 3♥/3♠ een 4 krt. steun en 6-9 pt.; met een 3 krt. is het pas (`MUID` in `zij.py`). De Wereldconventie vraagt hoogstens 5 verliezers (`verlies()` in `bank.py`, telling zoals bij trial bids). De app week daarvan af en is op 28 december 2026 gelijkgemaakt aan de afspraak.
- 2♦ - 2♠ is 12-14 pt. met minstens 3 krt. ♥, 2♥ is t/m 11 pt. of zonder steun in ♥, 2SA vanaf 15 pt. (besloten op 26 december 2026).
- Na een gewoon volgbod op 1♥/1♠ (ook 1♠ - (2♥)) gelden de gewone verhogingen; 3 in de kleur blijft dus zwak. Hun kleur bieden is 11-12 pt. na herwaardering met 3+ krt. steun, omdat de relay 2♣/2♦ dan niet kan. Na hun zwakke sprong, 1♥ - (2♠), geldt dit niet (besloten op 27 december 2026).
- Na 2SA met een 6 krt. en 8+ pt. gaat de transfer op 4-niveau voor Jacoby op 3-niveau (volgt uit de keuzes van 26 december 2026).
- Verandert een keuze de tekst of punten van een bestaand bod, zet er dan `blijf=True` bij als de oefenvragen nog kloppen. Anders laat de app ze weg. Een nieuw bod waarover oefenvragen bestaan, moet ook in de basis staan (`besluit.py`).
- 1♦ - 2♣ - 2♠ mag ook met een sterke 3 krt. ♠ (zoals HBx), 6 krt. ♦ en minstens 15 pt. (besloten op 27 december 2026, na een melding). 3♦ en 3SA blijven bestaan, dus zulke handen worden niet getrokken; één oefenvraag laat 2♠ zien (`DRIE` in `besloten.py`). De grens voor "sterk" is niet afgesproken; de code laat voor de zekerheid elke 3 krt. ♠ met twee honneurs weg.
- Na 1♥ - 1♠ met 3 krt. ♠: met 12-14 pt. gaat 2♠ voor, met 15-19 pt. eerst je eigen kleur en daarna steun (besloten op 29 december 2026).
- Besloten op 28 december 2026, eerste ronde. De regels staan achter `DEC28` in `bank.py`, `besloten.py` en `tussen.py`; `ronde1.py` zet ze aan en verbetert daarna alleen de vragen die niet meer klopten. Neem voor een volgend besluit over bestaande vragen dezelfde weg: oude regel laten staan voor het trekken, nieuwe regel achter een schakelaar.
  - 4-4 in ♣ en ♦ opent altijd 1♦.
  - 1♣/1♦ - 2♥/2♠ is 6-10 pt. met 6 krt. (was 6-11), ook na hun doublet. Met 11-12 pt. eerst 1♥/1♠ en na 1SA 2♣. De andere sprongen blijven 6-11 pt.
  - De relay 2♣/2♦ na 1♥/1♠ kan vanaf 10 pt. met 4 krt. in de andere hoge kleur en 4+ krt. ♣/♦. Na 1♠ gaat dat met 10 pt. voor 1SA. 1♠ na 1♥ blijft 6-9 pt. De andere handen voor de relay houden hun eigen punten.
  - 1♥ - (2♦) - 2♠/3♣ is 8-11 pt. met 5 krt., niet forcing (was 10+). Wat je met 12+ pt. en een eigen 5 krt. biedt, is nog niet afgesproken.
  - 2SA - 3♠ zwak is 0-4 pt. met 6 krt. ♣/♦. Met 0-4 pt. en maar een 5 krt. pas je op 2SA, met 5-7 pt. ga je via 3♣ naar 3SA, met ♣ en 8+ pt. blijft 3♠ de weg naar slem.
  - 1SA - pas is 0-7 pt. of een matige 8, zonder 5 krt. hoog. Wat matig is, bepaalt de speler zelf; daarom zijn er geen vragen met 8 pt.
- Besloten op 28 december 2026, tweede ronde. De openingen staan achter `RONDE2` in `bank.py` (ook in `besloten.py`, `tussen.py` en `openen.py`), de andere regels in `toepassen()` van `ronde2.py`. Dat zet ook de eerste ronde aan; gebruik voor nieuwe vragen dus `ronde2.toepassen()`. De tekst staat in `besluit.py`.
  - Openen: 6-3-2-2 met een 6 krt. ♣/♦ en 14-17 pt. is altijd 1SA; 2SA mag met dezelfde verdelingen als 1SA; 5-5 in ♣ en ♦ is 1♦; met 5 krt. hoog en 10-11 pt. gaat de regel van 20 voor de zwakke 2♥/2♠.
  - 3 in een kleur is 5-9 pt. Kwetsbaar zelf 7 slagen, niet kwetsbaar 6, anders passen. `drie()` in `bank.py` telt alleen zekere slagen; is een heer of vrouw ernaast misschien een slag, dan is er geen antwoord. Dat geldt ook voor 7-2-2-2 met 10 pt.
  - 1♣/1♦ met 4-4 in ♥ en ♠: altijd 1♥. Na 1♣: pas is 0-5, 1♦ vanaf 6 pt., evenwichtig met 11-12 pt. is 2SA.
  - 1♦ - 2♣ en 1♠ - 2♥ vanaf 10 pt., ook met een 6 krt.; 1♦ - 3♣ en 1♠ - 3♥ zijn 6-9 pt. (was 6-11).
  - 1♣/1♦ - 1♥ - 1♠ - 1SA is 6-10 pt. met 4 krt. ♥ en zonder 4 krt. ♠.
  - Openaar na 1♥/1♠ - 1SA: dezelfde punten als na 1♥ - 1♠; evenwichtig met 12-13 pt. past hij, met 18-19 pt. is het 2SA.
  - Volgen op 1 in een kleur: met een 5 krt. op 1-niveau, springen met een 6 krt. Doublet met een evenwichtige hand vanaf 16 pt., daarna SA.
  - Hun zwakke 2♦/2♥: met een goede 6 krt. ♥/♠ en 12-15 pt. een sprong naar 3♥/3♠.
  - Direct na onze 2SA vraagt 4SA azen en is 5SA (10-11 pt.) de uitnodiging voor 6SA.
- Besloten op 29 december 2026, derde ronde. Aan met `ronde3.toepassen()`, dat ook de eerdere rondes aanzet; gebruik die voor nieuwe vragen. De tekst staat in `ronde3()` en `steun3()` in `besluit.py`.
  - De eerste steun na 1♥/1♠, na herwaardering: 6-10 is 2♥/2♠, 11-12 is 2♣/2♦ en daarna 3♥/3♠, 13-15 is 4♥/4♠, 16-19 is 2♣/2♦ en daarna 4♥/4♠. 3♥/3♠ is 0-5 gewone punten met 4+ krt. (In de vierde ronde is ook dit na herwaardering geworden.)
  - Openaar die 1♥/1♠ van partner met 4 krt. steunt, telt ook meteen: 12-14, 15-17, vanaf 18 (`openaar()` in `ronde3.py`, als tweede stap in `maak.sh`). Met 3 krt. en een korte kleur blijft het 12-14 gewone punten.
  - 1♥/1♠ - 1SA - 2 in een lagere kleur: 6-8 pt. past met 4 krt. mee en gaat met 2 krt. in de openingskleur terug naar 2♥/2♠; 9-10 is 2SA. Met 9-10 pt. en 4 krt. mee: zie de vierde ronde.
  - 1 in een kleur - 1SA - 2SA (18-19) is niet forcing: pas met 6 pt., 3SA vanaf 7. 1♣/1♦ - 2SA: 3SA vanaf 13 pt.
  - 1♣/1♦ - 1SA: 6 krt. is 2♣/2♦ met 11-14 en 3♣/3♦ met 15-17 pt.; een hogere tweede kleur is een reverse, 16-19 pt.
  - 1♣/1♦ - 1♥ - 1♠ met 4 krt. ♠: 2♠ 6-10, 3♠ 11-12, 4♠ vanaf 13. Na 1SA is 2SA van openaar 16-17 pt. (3SA met 9-10). Met een 6 krt. ♣/♦: zie de vierde ronde.
  - 1♣ - 1♥/1♠ - 2♣ en 1♦ - 1♥/1♠ - 2♦: 6-10 pt. past, ook met een 5 krt.; 2♥/2♠ is een 6 krt.; 2SA is 11-12, 3SA vanaf 13.
  - 1♣/1♦ - 2♥/2♠ met fit: t/m 14 pas, 15-17 is 3♥/3♠, vanaf 18 is 4♥/4♠, na herwaardering. Met 0-5 pt. en een 6 krt. ♥/♠ past partner op 1♣/1♦.
  - 2SA - 5SA: openaar biedt alleen met 22 pt. 6SA. Evenwichtig met 12+ pt. vraagt partner eerst azen met 4SA.
  - Na 1♦/1♥/1♠ en een volgbod op 2-niveau: 12+ pt. met een eigen 5 krt. en geen fit is eerst doublet, daarna die kleur. Partner mag dan niet passen.
  - Openen: 5-5 in ♥ en ♠ is 1♠; 6 krt. hoog met 5 krt. laag en 9-11 pt. is 1♥/1♠ en geen 2♦.
- Besloten op 29 december 2026, vierde ronde: 26 voorstellen, in één keer goedgekeurd. Aan met `ronde4.toepassen()`. De lijst staat in `BESLUITEN` in `besluit.py`, de tekst in `ronde4()` en `af4()`. De openingen staan achter `RONDE4` in `bank.py` en `openen.py`; `zij.py` trekt zijn handen nog met de derde ronde, zodat die vragen gelijk blijven.
  - Herwaarderen geldt nu bij elke fit, ook bij ♣/♦, na Stayman, na een transfer met een 6 krt., na een tussenbod en bij steun voor een volgbod. Niet na een zwakke opening.
  - Nog niet besloten: steun in ♣/♦ met 6-10 of 13+ getelde punten als geen ander bod past; ROPI met 2 keycards; 5-5 in ♠ en ♦ na 1♣; wanneer je zelf 4SA biedt en wat een goede tweede controle is; troefvrouw vragen met drie heren; openaars herbieding na de relay en na sprongen; openen met een 5 krt. hoog en een langere ♣/♦.
- Besloten op 29 december 2026, vijfde ronde: partner na (1x) - dbl - (2x) met 8-11 pt. Aan met `ronde5.toepassen()`. Het open punt `cterug` is daarmee vervallen.
  - Na 1♣ en 1♦: doublet met 4 krt. ♥ en 4 krt. ♠, met maar één van die twee 2♥ of 2♠.
  - Na 1♥ en 1♠: met 4 krt. in de andere hoge kleur 2♠ of 3♥, zonder die kleur doublet met 4 krt. ♣ en 4 krt. ♦.
  - Vanaf 12 pt. blijft het hun kleur bieden, zonder extra afspraken. Niet besloten: handen met 8-11 pt. die hier niet bij passen.
- Besloten op 31 december 2026, zevende ronde (na een melding): na hun zwakke 1SA volg je kwetsbaar met 10-15 pt., niet kwetsbaar met 8-15 pt. Voor welke kleuren staat in `KW10` in `ronde7.py`.
- Besloten op 31 december 2026, zesde ronde (na meldingen): een kale H, V of B telt één punt minder bij de regel van 20. Aan met `ronde6.toepassen()`; de telling is `r20n` in `bank.py`. Elke 12-punter open je nog steeds, en voor andere afspraken tellen de punten gewoon.
  - Bij herwaarderen telt van een kale H, V of B en de singleton alleen de hoogste: een kale H of V krijgt er niets bij, een kale B 1 (`hwd` en `hwdt` in `bank.py`).
  - Niet besloten: wat je opent als de regel van 20 hierdoor niet meer klopt en 2♥/2♠ ook niet past: 5-5 in ♥ en ♠ met 10 pt., 5-4 met 11 pt., 6-4 met 10 pt. en 6-5 met 9 pt.
- Besloten op 1 januari 2027, achtste ronde: staat de troefkleur vast, dan krijgt een doubleton HV, HB of VB geen extra punt (samen 5, 4 en 3). Een doubleton met een aas of een kleine kaart (AH, H4, V4) houdt het extra punt. Aan met `ronde8.toepassen()`; de telling is `plaat` en `hwd` in `bank.py`.
  - Openaar kan hierdoor na herwaardering 11 pt. hebben. Na 1♥/1♠ - 2♥/2♠ past hij dan (t/m 13 pt.).
  - Besloten op 2 januari 2027: steunt openaar partners 1♥/1♠ met 4 krt. en telt hij maar 11 pt., dan is het gewoon 2♥/2♠. Antwoordt hij op hun kleur als uitnodiging, dan is het 3♥/3♠. Na 2♥/2♠ - 3♥/3♠ past hij met 11-12 pt.
- Vul niets stilzwijgend aan. Wat niet in het Word-biedboek staat en niet is besloten, krijgt "(aangevuld)" of wordt een open punt met een voorstel.
- Een keuze in de database gaat voor op de basistekst. Verander de `id` van een open punt daarom niet.
- Zet geen persoonsnamen in de bestanden: de repository en de app zijn openbaar.

## Hele bieding met partner

- De app houdt van de gedeelde spellen alleen die waarin het biedboek elk bod tot en met de laatste pas eenduidig beschrijft. Dat lukt bij ongeveer een op de drie spellen waarin wij openen. Kiest de speler een thema of conventie, dan komt daar in elk spel minstens één bod uit voor (indeling: `bundel.py`). In vier op de vijf van die spellen wordt de afspraak echt gebruikt, met voorrang voor wat verder in de bieding ligt; houdt het biedboek daar op, dan stopt het spel daar (`deelspel`, wens van de gebruiker, 28 december 2026). Houdt het biedboek bij een onderwerp altijd halverwege op, zoals bij inverted minors, dan stopt het spel daar; `regels.py` toont welke onderwerpen dat zijn. `python3 partij.py -v` toont alle biedingen die voorkomen.
- De speler mag afwijken. Per verdeling staat daarom ook vast wat partner dan biedt. Is daar geen afspraak voor, dan stopt de bieding en meldt de app dat.
- Zonder letterlijke tekst in het biedboek zijn alleen vanzelfsprekende slotbiedingen toegevoegd: passen als partner je uitnodiging afslaat of de manche is bereikt, en na Niemeijer de manche in de gevonden fit, anders 3SA.
- `merk` bevat per bod een code van de tekst. Verandert iemand een afspraak, dan laat de app verdelingen met dat bod weg tot er opnieuw is gebouwd.
- Openen wij, dan passen de tegenstanders altijd. In ongeveer een op de drie willekeurige spellen openen zij, en passen ze daarna. Hun handen zijn zo gekozen dat dat geloofwaardig is.
- Opent de tegenpartij en is het eerste bod van ons het enige waarover iets is afgesproken (tweekleuren-volgbod, tegen Multi), dan is er geen spel van te maken.

## Vergelijken via een link

Na een serie handen kan iemand een link delen. Alles zit achter het hekje van die link: naam, handen en antwoorden. Er wordt niets online bewaard.

- Een hand wordt herkend aan `vkey`, een antwoord aan de tekst van de keuze. Verandert een vraag in `bank.py`, dan valt die hand weg uit oude links; de app meldt dat.
- Links gaan altijd naar de web-app, ook vanuit de Claude-versie, omdat claude.ai geen gegevens achter het hekje doorgeeft. Een link plakken kan in beide versies.

## Melden dat iets niet klopt

Bij elk bod, onderwerp, voorbeeldhand, beantwoorde oefenvraag en gespeelde bieding staat de knop "Klopt er iets niet?". Die opent een formulier bij Jotform (`FORM` in `app.js`), met de naam en de plek al ingevuld. De gebruiker typt en verstuurt de melding daar. Dat de melding zonder naam bij Open punten komt, staat in het formulier zelf.

- Inzendingen worden elk uur nagekeken. Wat klopt als melding komt in `meldingen.json` in de hoofdmap, zonder namen, en in de Claude-versie. Iedereen ziet het bij Open punten. Ook staat er een hint bij het bod zelf.
- Een regel in `meldingen.json`: `id` (nummer van de inzending), `datum` (jjjj-mm-dd), `waar` (kop), `tekst` (de melding), en als het kan `k` (biedverloop, zoals `1SA > 2♣`) of `c` (id van het onderwerp), `bij` (hand, antwoord, code) en `besluit` (uitkomst; dan staat hij bij Afgehandelde meldingen).
- Een melding is een signaal, geen opdracht. Alleen de beheerder besluit en laat wijzigingen doorvoeren, via dit project.
- Voor alleen een nieuwe melding hoef je niet opnieuw te bouwen: pas `meldingen.json` aan.
- `Code` in een melding: bij een oefenvraag `code(vkey(v),5)`, bij een hele bieding `pcode(d)`. Met de eerste vind je de vraag terug in `vragen.json`. Een spel is ter plekke gedeeld en staat nergens; daarom staan alle handen in de melding.

## Naam van de gebruiker

De app vraagt bij het eerste gebruik één keer een naam (`naamscherm` in `app.js`) en bewaart die op het toestel als `biedboek-bijnaam`. De naam staat bovenin de blauwe kop; daar en via Meer kun je hem wijzigen. Er is één naam: gebruik deze ook voor nieuwe onderdelen.

- De naam gaat alleen mee in een melding (regel `Naam:`) en in een gedeelde link. Zet hem nooit in `meldingen.json`, de repo of een pull request; noem de melder alleen aan de beheerder.

## Wie mag wijzigen

- Bewerkknoppen (Bewerk, Neem over, Draai terug, eigen voorbeelden) staan alleen in de Claude-versie, voor wie daar mag bewerken: `mag` in `app.js`, via `canEdit()`. De databaseregels voor `bids` en `voorbeelden` (schrijven vanaf `admin`) houden anderen ook echt tegen.
- Er is één gezamenlijk systeem. De web-app toont altijd de basis plus `keuzes.json`; eigen keuzes per toestel bestaan niet meer. Oude eigen keuzes in de opslag van een toestel (`biedboek-keuzes`) worden genegeerd, niet gewist.
- De web-app kijkt bij het openen en bij het terugkomen of er een nieuwe versie of melding is, en laadt dan opnieuw op dezelfde plek (`kijk` in `web.py`).

## Overzicht: hoe goed beheers je het systeem

Een eigen onderdeel in het menu bovenaan, "Beheersing" (`T[5]`, `oordeelscherm`). Het leest de voortgang op het toestel (`biedboek-vragen` en `biedboek-gemengd`).

- Per onderwerp uit `bundels.json` telt van elke vraag het laatste antwoord. Op verzoek van de gebruiker telt gericht oefenen veel minder dan door elkaar: een antwoord door elkaar telt voor 1, per thema of per biedverloop voor de helft (`HALF`), gericht voor een kwart (`GERICHT`). Vanaf 10 punten volgt een oordeel: vanaf 80% gaat het goed, daaronder vraagt het aandacht (`GENOEG` en `GOEDDEEL` in `app.js`). Daaronder staat er vanaf 4 antwoorden een voorlopige indicatie (`VOORLOPIG`); die telt niet mee als oordeel. Gaat zo'n onderwerp voorlopig goed, dan staat het onder "Voorlopig beeld"; anders bij de hiaten.
- Ingeschat niveau (`inschatting`): elke vraag heeft een moeilijkheid (`n` in `bundels.json`: Basis, Gevorderd, Expert), een bod in een hele bieding die van de vragen over dezelfde afspraak. Het niveau is het hoogste waarop minstens 80% klopt, met dezelfde weging. Een niveau telt pas mee vanaf 10 punten. Oefenen en Beheersing tonen deze inschatting alleen zolang iemand nog geen niveau heeft gekozen. Daarna tonen ze allebei het algemene niveau van de trainer (`t.s`, zie "Trainer op niveau"); de balken per moeilijkheid blijven staan.
- Hiaten (`hiaatblok`): onderwerpen die aandacht vragen, ook voorlopig, per thema, met de afspraken waar het fout ging. Zijn er in een thema meer, dan is het advies het hele thema.
- Het overzicht start zelf geen vragen. Bij elk onderwerp staat waar het bij Oefenen te vinden is (`plek`, `waarlink`); erop tikken opent die plek (`naarplek`). `test/oordeel.py` controleert dat elke plek bestaat.
- Door elkaar is: de trainer en alles door elkaar. Gericht is: per conventie, en elke vraag waarvan dezelfde afspraak eerder in die serie langskwam (`zwaarte`). De manier van oefenen staat in `biedboek-gemengd` (0 of 1 door elkaar, 2 of 3 per thema of biedverloop, 4 of 5 gericht); lichter oefenen verandert een zwaarder antwoord niet. Een vraag die alleen lichter tellend goed ging, komt bij zwaarder tellend oefenen gewoon weer aan de beurt (`vmix`).
- Hele biedingen met partner tellen dubbel (`DUBBEL`): elk eigen bod waarvoor het biedboek een afspraak heeft, telt bij het onderwerp van die afspraak (`plek` in `regels.js`). Willekeurige spellen tellen voor 2, een thema voor 1, een conventie voor een half. Per afspraak telt alleen het laatste bod (`pzet`, opslag `biedboek-biedingen`). Spellen van vóór 27 december 2026 tellen niet per onderwerp mee; daarvan is alleen het totaal bewaard.
- Antwoorden van vóór deze weging (27 december 2026) staan alleen in `biedboek-vragen`. Hoe er toen geoefend is, is niet bewaard; ze tellen voor een kwart en heten "eerdere antwoorden".
- De vragen die in geen bundel zitten, tellen niet mee. De instelling voor tussenbiedingen verandert het overzicht niet.
- "Opnieuw beginnen" onder het overzicht wist na bevestiging de oefenvoortgang op het toestel (`VOORTGANG` in `app.js`). Afspraken, eigen keuzes, naam en instellingen blijven staan. Komt er een nieuwe opslag voor voortgang bij, zet die dan ook in dat lijstje.
- `test/oordeel.py` controleert dit.

## Eigen toegang voor twee partners

`toegang.js`, alleen in de web-app. Aangezet op 27 december 2026. Zonder persoonlijke link merk je er niets van, behalve de plek onder het overzicht om een link te plakken. De web-sleutel in `STEL` is openbaar; de regels en het geheim beschermen de gegevens.

- Ieder krijgt een persoonlijke link: `#ik=1.<1 of 2>.<geheim van 43 tekens>.<bijnaam 1>.<bijnaam 2>.e` (bijnamen in base64url). Geheim en bijnamen staan alleen in de link en op het toestel. Zet ze nooit in de repository.
- Per persoon staat één document in Firestore (`paren/<code>/deel/1` en `/2`), versleuteld met AES-GCM. De code is sha256 van `biedboek-paar|<geheim>`. `firestore.rules` laat alleen die code toe.
- Van elke vraag wint het nieuwste antwoord, ook tussen twee toestellen van dezelfde persoon. "Opnieuw beginnen" geldt voor alle toestellen van die persoon.
- Antwoorden door elkaar gaan mee in dezelfde lijst, met een `g` voor de code van de vraag, en biedingen met partner met een `p` voor de code van de afspraak. Een toestel met een oudere versie laat ze ongemoeid.
- De niveaus van de trainer gaan mee: per onderwerp wint de nieuwste stand (`t`). Een ander gekozen niveau laat die standen staan; alleen "Opnieuw beginnen" laat ze vervallen. Van het algemene niveau telt de laatste wijziging (`nt`) en daarvan de nieuwste reeks antwoorden (`wt`); een nieuw veld in de trainerstand moet ook in `trainer()` en `zelfde()` in `toegang.js`. Het totaal aantal gespeelde spellen blijft per toestel.
- Wie het eerst een link opent op een toestel, houdt de voortgang die er al stond. De ander krijgt daar een eigen plek (`-1` of `-2` achter de sleutel).
- Bij het openen van een persoonlijke link komt de naam uit de link in `biedboek-bijnaam`, ook als er al een naam stond. Wijzigen kan daarna via Meer, maar niet in de naam van je partner. Je eigen naam komt daarna uit `biedboek-bijnaam`, die van je partner uit de link. Namen gaan niet naar Firestore.
- Opnieuw inrichten: Firebase-project met Firestore, projectnaam en web-sleutel in `STEL`, de regels plakken met de code van het paar.
- `test/toegang.py` controleert dit, met `FIRESTORE_URL` ook tegen de Firestore-emulator.

## Een update zet niets op nul

Vaste eis van de gebruiker (28 december 2026): na een update van de app staan alle antwoorden, het algemene niveau, de niveaus per onderwerp en de telling voor omhoog of terug er nog precies zo. Alleen "Opnieuw beginnen" wist iets.

- Verander geen opslagsleutels (`biedboek-...`), vraagsleutels, onderwerp-id's in `bundels.json` of de betekenis van bestaande velden. Moet het toch, zet de oude gegevens dan eerst om, zonder iets weg te gooien.
- Een nieuw veld mag ontbreken: de app moet met een oude stand gewoon verder kunnen, en die ook goed tonen.
- `test/bewaard.py` opent de app met een vastgelegde stand van eind december 2026 en controleert dat alles blijft staan. Pas die stand niet aan om de test te laten slagen; voeg bij een nieuwe vorm een stand toe.

## Punten bij elke hand

Wens van de gebruiker (1 januari 2027): onder elke hand staan meteen de punten, ook voordat je antwoordt. Alleen A 4, H 3, V 2 en B 1, zonder herwaardering. `handje()` in `app.js` zet ze er zelf bij; zet ze er dus niet nog eens apart onder. Na een hele bieding staan ze al naast de naam van de speler (`tel=false`). Test: `test/punten.py`.

## Blauwe balk blijft staan

Wens van de gebruiker (29 december 2026): de blauwe balk blijft bovenaan staan bij het scrollen. `app.js` meet de hoogte (`--kh`, `--kt`), de rest staat bij `header` in `index.html`. Op een laag scherm (telefoon op zijn kant), en op een telefoon als er nog een vaste balk onder staat (Biedverloop, Indeling per niveau), blijft alleen de rij met knoppen staan. Een nieuwe vaste balk krijgt `top:var(--vast)`, geen `top:0`. Test: `test/balk.py`.

## Terug naar het vorige scherm

Sinds 28 december 2026, op verzoek van de gebruiker. Sinds 29 december 2026 blijft de knop "‹ Terug naar …" binnen het onderdeel waar je bent.

- De knop gaat een niveau terug binnen het onderdeel (`terugplek`). Op het beginscherm van een onderdeel staat hij niet (`beginscherm`). Kwam je uit een ander onderdeel, dan gaat hij naar het beginscherm van het onderdeel waar je nu bent. Naar een ander onderdeel ga je met het menu.
- De terugknop van browser en telefoon gaat wel altijd naar het vorige scherm, ook in een ander onderdeel. Anders sluit de telefoon de app.
- `teken()` roept `onthoud()` aan. Is het scherm veranderd (`gelijk`), dan komt het vorige in `PAD`, met scrollplek, zoektekst, open rijtje en open uitklapvakken. Een nieuw scherm hoeft niets te doen als het met de bestaande variabelen werkt en eerst `teken()` aanroept en dan pas scrolt. Heeft het een eigen variabele, zet die dan in `plaats`, `gelijk` en `naar`.
- Elk scherm is ook een stap in de browser. `schuif()` houdt app en browser gelijk.
- Bij oefenen is elke vraag en elk spel een stap. Een beantwoorde vraag toont het gegeven antwoord en telt niet opnieuw.
- "Stoppen" en "Terug naar …" op de uitslag (`klaar`) gaan naar het scherm waar de ronde begon (`oorsprong`).
- De knop "Terug naar de oefenvraag" blijft daarnaast bestaan voor wie verder kijkt in het biedboek.

## Uitkomen en signaleren niet oefenen

Sinds 27 december 2026 worden uitkomen en signaleren niet meer geoefend (`NIETOEF` in `app.js`, `buiten` in `bundel.py`). De uitleg staat nog bij Afspraken. De vragen blijven in `vragen.json`, zodat oude deellinks blijven werken.

## Indeling van Oefenen

Sinds 27 december 2026, op verzoek van de gebruiker:

- Bovenaan "Wat ga je oefenen?" (`keuzeblok`) met twee keuzelijsten: welke biedingen (wie opent, en wie tussenbiedt) en hoeveel vragen (`biedboek-aantal`: 5, 10, 20 of 30). Die gelden voor trainen en voor zelf oefenen. Gewone keuzelijsten, geen uitklapvakken (wens van de gebruiker, 28 december 2026).
- Dan "Trainen op jouw niveau" (`trainblok`), met het niveau als keuzelijst. De trainer kiest onderwerp en moeilijkheid aan de hand van eerdere antwoorden.
- Dan "Zelf oefenen", met vragen van elk niveau: door elkaar, per thema, per conventie, per biedverloop en de hele bieding met partner (`partijblok`). Eén tik op een keuze begint meteen; bij de hele bieding kies je eerst welke spellen en hoeveel. De twee keuzelijsten bovenaan gelden ook hier, behalve dat een biedverloop zelf al zegt wie opent. De biedverlopen in de lijst (`sitlijst`) zijn die na een opening of na een tussenbod op onze opening, met minstens tien vragen. Wat iemand zelf kiest, telt mee voor de trainer.
- Wie een conventie oefent, gebruikt hem in minstens vier van de vijf vragen echt, de lastigste eerst (`conventieronde`, `zwaar` komt uit `n` in `bundels.json`). `NIET` in `app.js` zegt per conventie bij welke eerste keuzes je hem juist niet gebruikt; passen telt ook zo. Een nieuwe conventie heeft hier een regel nodig als er vragen zijn waarbij je hem niet gebruikt.
- De hele bieding telt niet mee voor de trainer.
- Na elke ronde met vragen, ook van de trainer, staat op het eindscherm "Deel deze ronde met je partner". Een ontvangen link plakken kan daar en onderaan Oefenen, ingeklapt (`plakblok`).
- De kaartjes ("Wat betekent dit bod?") zijn overal weg. `biedboek-kaarten` staat alleen nog in `VOORTGANG`, zodat "Opnieuw beginnen" oude gegevens opruimt.

## Trainer op niveau

Bij Oefenen, "Trainen op jouw niveau". Kiest bestaande vragen bij wat iemand al kan. Er zijn geen eigen vragen of afspraken voor gemaakt.

- `bundel.py` zet de volgorde van de onderwerpen (`LEERPAD`, `trap` 1 tot en met 3) en het niveau van elke vraag (`n`) in `bundels.json`. Dat niveau is dat van de soort vraag (zie "Niveau per soort vraag"), voor een vraag in twee onderwerpen het hoogste. Veel onderwerpen hebben daardoor maar een of twee niveaus; een bewaard niveau dat een onderwerp niet meer heeft, telt als het dichtstbijzijnde lagere en blijft bewaard (`gepast`).
- Per onderwerp een eigen niveau (Basis, Gevorderd, Expert), en los daarvan de status Beheerst. Drie keer achter elkaar goed is omhoog, twee keer achter elkaar fout is terug, vijf keer goed op het hoogste niveau is beheerst (`TOP`, `TNEER` en `TKLAAR` in `app.js`).
- Gaat het eigen niveau goed (16 van de laatste 20), dan komen onderwerpen op het niveau erboven eerder aan de beurt (`rijp`).
- Tien vragen achter elkaar hebben liefst tien verschillende onderwerpen, niet die van de vorige ronde, hooguit twee uit hetzelfde thema en elk biedverloop één keer (♣ en ♦ tellen daarbij als gelijk, ♥ en ♠ ook: `soort` en `verloop` in `app.js`). Een fout beantwoorde vraag, of een andere hand met dezelfde afspraak, komt niet in dezelfde ronde terug. De volgende vraag wordt pas na het antwoord gekozen. De laatste zestig trainervragen staan in `biedboek-recent`. Een goed beantwoorde vraag komt pas terug als de andere op zijn, ook bij Alles door elkaar.
- Het startniveau kiezen of aanpassen gebeurt op Oefenen en legt het niveau alleen vast; het start geen vragen (verzoek van de gebruiker, 28 december 2026). Zonder niveau is de startknop uit. De niveaus per onderwerp blijven staan (sinds 28 december 2026); het gekozen niveau geldt voor onderwerpen waar nog niets van bekend is.
- Heeft een onderwerp geen trainerstand, dan berekent `uitantwoorden` het niveau uit de bewaarde antwoorden: vanaf 3 antwoorden op een moeilijkheid, en een niveau hoger bij minstens 80% goed. Dat wordt niet opgeslagen. Zijn het er te weinig, dan staat het onderwerp onder "Wel geoefend, nog te weinig voor een niveau".
- Het algemene niveau past zichzelf aan (verzoek van de gebruiker, 28 december 2026; grenzen gekozen door Claude). Per moeilijkheid bewaart `t.w` de laatste 20 antwoorden sinds de vorige wijziging. Aan het einde van een ronde of serie spellen kijkt `niveaucheck`: minstens 16 van de 20 goed op het niveau erboven is een niveau omhoog, minder dan 12 van de 20 goed op het eigen niveau of lager is een niveau terug. Vragen uit een conventie of één onderwerp, en herhalingen binnen een ronde, tellen hiervoor niet.
- Het eindscherm meldt de wijziging, met de knop "Zet terug naar ...". Die knop staat ook op Oefenen (`t.van`). Na elke wijziging, ook terugzetten, begint `t.w` leeg, dus er zijn 20 nieuwe antwoorden nodig. De niveaus per onderwerp (`t.o`) blijven daarbij altijd staan. Test: `test/niveau.py`.
- Antwoorden uit andere oefenvormen tellen mee zodra iemand een startniveau heeft gekozen. De stand staat op het toestel onder `biedboek-trainer`. De trainer volgt de instelling voor tussenbiedingen.
- `test/trainer.py` controleert dit.

## Niveau per soort vraag

Wens van de gebruiker (28 december 2026): persoon 1 geeft zelf aan wat Basis, Gevorderd of Expert is. Dat is de moeilijkheid van een soort vraag. Beheerst is geen niveau maar persoonlijke voortgang. De beginindeling van de app is het uitgangspunt. De app verschuift niets zelf (dat zat er kort in en is op verzoek weer weg). Persoon 2 mag de indeling zien, maar niet aanpassen.

- Elke soort vraag (`s` in `bundels.json`, uit `soorten.py`) heeft één niveau, voor beide partners. De beginindeling staat in de tabel `NIVEAU` in `soorten.py` en is op 28 december 2026 door de gebruiker goedgekeurd. Verander daar niets zonder akkoord. Een nieuwe soort moet er een niveau krijgen, anders stopt `bundel.py`. De verdeling hoeft niet naar een percentage toe.
- Beheerst: de knop "Dit beheers ik", voor elke partner apart en zonder het niveau te veranderen. Op het toestel `biedboek-beheerst`, online `bh` in het eigen document; per soort wint de nieuwste. Een 4 in `biedboek-indeling` uit een eerdere versie telt als Beheerst van persoon 1.
- Scherm "Indeling per niveau" (`T[6]`, onder Meer): alleen in de web-app met een persoonlijke link (`indzien`); aanpassen kan alleen persoon 1 (`beheer`, ook gecontroleerd in `indzet`).
- Zonder iets te openen moet duidelijk zijn wat een soort is: per onderwerp een zin (`WAT` in `soorten.py`, in `bundels.json` als `wat`), per soort een naam die op zichzelf te begrijpen is, en een voorbeeld met het goede antwoord en de uitleg. `TYPISCH` kiest een gewoon voorbeeld als het eerste een uitzondering is. Zet er geen afspraken in die nergens anders staan.
- "Download als pdf" (`indpdf`): de indeling van dat moment, op het toestel gemaakt door `indeling.js`, zonder namen.
- Opslag op het toestel: `biedboek-indeling`. Online: `in` in het document van persoon 1; per soort wint de nieuwste. "Opnieuw beginnen" wist de keuzes niet. `biedboek-soort`, `biedboek-indeling-partner` en `ip` zijn van een eerdere versie en doen niets meer.
- Bij het kiezen van vragen: `soortniveau(k)` geeft het niveau, `vbeheerst(v)` of iemand de vraag beheerst; `fris` laat Beheerst bijna altijd weg (wat onlangs fout ging blijft terugkomen). Het algemene niveau en de stand per onderwerp in de trainer bewegen wel mee: die gaan over de persoon, niet over de indeling.
- Test: `test/indeling.py`.

## Welk niveau?

Wens van de gebruiker (28 december 2026): drie vinkjes bij Oefenen, Basis, Gevorderd en Expert, in elke combinatie. Ze gelden voor de trainer en voor zelf oefenen, en je krijgt alleen vragen van de aangevinkte niveaus. Er blijft altijd minstens één vinkje aan. Bewaard onder `biedboek-moeilijk` als cijfers (`23`), per persoon en per toestel; `alles` en `hoog` van de oudere keuzelijst blijven gelden. Zonder keuze staan ze alle drie aan, behalve voor persoon 1 van de persoonlijke links: Gevorderd en Expert.

`opniv(lijst)` is de enige plek die filtert, op `vinkniveau(v)`: het niveau per soort vraag van wie oefent (zie hieronder). Beheerst heeft geen vinkje: zo'n vraag houdt het niveau van zijn soort. Ook een eerdere fout komt alleen terug als zijn niveau aan staat. Zijn er te weinig vragen, dan is de ronde korter en staat dat erbij; de app vult nooit stil aan. Bij hele biedingen telt de moeilijkste afspraak in het spel; is zo'n spel na een paar keer delen niet te vinden, dan komt er een ander. Met alleen Expert is dat bijna altijd zo; dat staat erbij. Test: `test/moeilijk.py`.

Uitzondering (wens van de gebruiker, 29 december 2026): wie vanuit Afspraken of Biedverloop een onderdeel oefent, krijgt alle varianten van dat onderdeel. Geen enkele instelling van de pagina Oefenen telt daar mee: niet het niveau, niet "Welke biedingen?" en niet het aantal. Een ronde heeft 10 vragen, of alle met de knop ernaast. `omenom` mengt de niveaus, en daarbinnen zonder tussenbod, met tussenbod en hun opening; wat Beheerst is doet ook mee. Zulke knoppen hebben `data-h`, de ronde heeft `S.heel`, en `poel(id,true)` geeft alle vragen. De instellingen op Oefenen gelden alleen voor wat je daar start, ook per conventie en per biedverloop.

## Expert: Kies en verklaar en Mag je passen?
Gekozen door de gebruiker op 29 december 2026, na een proefserie. Beide vormen staan bij Oefenen, Zelf oefenen, Expert, en alleen als Expert is aangevinkt.
- Kies en verklaar: eerst het bod, dan de vraag waarom het verleidelijke andere bod niet klopt, met drie redenen. Bod en reden tellen apart; helemaal goed is alleen allebei goed. De hand volgt uit de regels van `bank.py`, de redenen zijn tekst in `expert.py`.
- Mag je passen?: vier biedverlopen die op elkaar lijken, per verloop ja of nee. Partner deed het laatste bod en jij hebt een minimum. Het antwoord is het veld `pas` van de afspraak. Een reeks van vier telt als één vraag; het gekozen aantal wordt gedeeld door vier.
- 1♣/1♦ - 1♥ - 1♠ doet niet mee: het veld zegt dat je mag passen, de tekst erna van niet.
- `expert-nagekeken.json` bevat de afspraken zoals ze luidden toen de redenen zijn nagelezen. In de app valt een vraag vanzelf weg als de afspraak anders is (`eklopt`).
- De antwoorden staan in `biedboek-expert`, alleen op het toestel. Ze tellen niet mee voor de trainer en Beheersing. De keuze bij "Welke biedingen?" geldt wel.
- Test: `test/expert.py`; met een map erachter maakt die ook schermafbeeldingen.

## Fouten komen terug na twintig andere vragen

Wens van de gebruiker (28 en 29 december 2026), voor alle manieren van oefenen. `biedboek-fout` onthoudt tot 60 fout beantwoorde vragen; goed beantwoord gaat een vraag eraf. Een fout komt pas terug na minstens 20 andere vragen (`WACHT`), ook over rondes heen; `biedboek-wacht` telt dat. Een ronde neemt er daarna hooguit vier op de tien uit (`foutmax`), de nieuwste eerst; per conventie geldt dat maximum niet. Heeft een kleine keuze te weinig andere vragen (`spaar`), dan vult aan wat het langst wacht, achter in de ronde (`achteraan`). "Alleen mijn fouten" wacht niet. Bij hele biedingen bewaart `biedboek-foutspel` tot twintig spellen die niet volgens het biedboek gingen; die komen na hetzelfde wachten met dezelfde handen terug in een volgende serie van dezelfde soort. Elk eigen bod telt daar als een vraag. Deze lijsten blijven per toestel. Test: `test/fouten.py`.

## Slemvragen

Wens van de gebruiker (28 december 2026): gewone antwoorden op een azenvraag weinig, DOPI/ROPI, troefvrouw vragen, heren vragen en 4SA als uitnodiging vaak. `slem.py` maakt daar extra vragen over (lijst `_slem`), alleen met bestaande afspraken. `vl` is het soort vraag, `zw` de zwaarte. In `app.js` regelen `WEINIG`, `VAAK` en `slemmix` hoe vaak ze komen. Hier ontbreekt een afspraak, dus er zijn geen vragen over:

- 4SA direct na onze 2SA-opening, en wanneer 5SA kwantitatief is
- het antwoord op de vraag naar de troefvrouw met drie heren
- het antwoord op de vraag naar de troefvrouw als ♥ troef is en je ♠H wilt tonen, of als het antwoord op 4SA 5♦ was
- DOPI/ROPI met 2 keycards na een doublet of na 5♣: welke stap is dan de eerste?

## Met of zonder tussenbiedingen

De keuze "Welke biedingen?" bij Oefenen staat op het toestel, onder `biedboek-tussenbod`: alles (leeg), wij openen zonder tussenbod (`zonder`), wij openen en zij bieden tussen (`met`), zij openen en wij bieden tussen (`zij`). Vragen over slem en uitkomen horen bij `zonder`. De trainer volgt de instelling. Oefenen vanuit een biedverloop en een gedeelde link volgen de instelling niet.

Hier ontbreekt een afspraak, dus er zijn geen vragen over:

- steun voor 1♦ na 1♦ - (2♣), nu inverted minors vervallen. Op 1-niveau is het besloten: 2 is 6-10 pt., 3 is 11-12 pt.
- pas, 2SA en 3SA na 1♣/1♦ en een volgbod op 1-niveau. 1SA is besloten: 6-10 pt., dekking hoeft niet
- 1SA - (dbl) met 8-9 pt.: redoublet voor straf, of de gewone antwoorden (system on)
- een tussenbod na 2SA, 2♦ Multi, 2♥ en 2♠
- een tussenbod later in het bieden, bijvoorbeeld na Stayman, een transfer, een verhoging of checkback. Alleen support en 1♣ - 1♦ - (1♥/1♠) zijn vastgelegd.

### Zij openen, wij bieden tussen

Hier ontbreekt een afspraak. Er zijn geen oefenvragen over, en zo'n hand komt niet voor in een hele bieding:

- wanneer de volgbieder een uitnodiging aanneemt: na steun, na doublet met een sprong, en na 3♥/3♠ op Landy 2♣
- de volgbieder na een cuebid of een nieuwe kleur van partner
- partner na een volgbod op 2-niveau op hun 1 in een kleur, en na een tweekleuren-volgbod
- 1♥/1♠ of de sprong naar 2♥/2♠ met 6-10 pt. en een 5+ krt. na hun 1♣/1♦: allebei passen
- 8-11 pt. na een volgbod op 1-niveau met een doubleton in partners kleur en geen steun
- Raptor: het vervolg na 2SA van partner
- Landy: de antwoorden op 2SA (na 2♦, 2♥ en 2♠), en 2♦ - 2♠ als de volgbieder ♥ heeft
- het vervolg na 2SA op hun zwakke 2: de grenzen van de 2SA-opening passen niet bij 16-18 pt.
- elk vervolg na ons eerste bod op Multi 2♦, een zwakke 1SA of een opening op 3-niveau
- bieden in de uitpas
