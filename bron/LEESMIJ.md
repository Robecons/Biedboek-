# Werkbestanden van Ons Biedboek

De app in de hoofdmap wordt hieruit gemaakt. Pas dus deze bestanden aan en niet de JSON-bestanden in de hoofdmap. Bouw daarna alles opnieuw met `sh maak.sh`.

## Wat staat waar

- `gen.py`: alle biedingen, overgenomen uit het Word-biedboek
- `aanvul.py`: aanvullingen na controle met het Word-biedboek
- `besluit.py`: genomen besluiten
- `afspraak.py`: de uitgewerkte 1SA-route en de eerste open punten
- `voorstel.py`: ingevulde voorstellen, de overige open punten en het merkteken "(aangevuld)"
- `conv.py`: uitleg en voorbeeldhanden per conventie
- `bank.py`: regels waarmee de oefenvragen worden gemaakt
- `tussen.py`: extra oefenvragen met een tussenbod van de tegenpartij (lijst `_tb`), met eigen regels en een eigen startgetal. Zo blijven de vragen uit `bank.py` gelijk. `als` bij een vraag wijst naar het biedverloop zonder tussenbod waar de afspraak staat (system on, of steun met fit); `cv` naar de conventie waar de vraag bij meetelt
- `keuzes.py`: leest de genomen keuzes uit `keuzes.json` en geeft het biedsysteem met die keuzes erin (`stelsel()`)
- `besloten.py`: regels en oefenvragen (lijst `_bes`) bij de keuzes van 26 december 2026, met een eigen startgetal. Verandert ook wat `partij.py` en de voorbeeldhanden in `conv.py` volgen
- `bundel.py`: verdeelt de bestaande oefenvragen over thema's (oefenbundels). Een bundel verwijst alleen naar vragen; nieuwe vragen horen in `bank.py`. Past een vraag nergens, dan stopt het bouwen
- `partij.py`: regels voor "Hele bieding met partner". Gebruikt de regels uit `bank.py` en vult alleen vervolgen aan die uit het biedboek volgen
- `regels.py`: zet die regels om naar JavaScript (`regels.js`), zodat de app zelf nieuwe spellen deelt en uitbiedt. Wijzig regels alleen in Python, nooit in `regels.js`
- `pdf.py`: maakt `biedsysteem.pdf` in de hoofdmap uit de afspraken en `conventies.json`. Heeft `pypdf` en Chromium of Chrome nodig (pad eventueel in `CHROME`). De pdf blijft staan als de inhoud gelijk is. De Claude-versie linkt naar de pdf van de web-app, dus daar hoeft geen bestand bij
- `app.js` en `index.html`: de schermen, gelijk aan de Claude-versie
- `web.py`: maakt van de Claude-versie de losse web-app, met opslag op het toestel en offline gebruik
- `icoon.py`: tekent de iconen
- `test/`: tests in een browser (Playwright); `situatie.py` controleert of oefenen na een biedverloop afwisselt, `bundel.py` controleert de oefenbundels, `deellink.py` controleert het vergelijken via een link, `tussenbod.py` controleert de instelling met of zonder tussenbiedingen, `partij.py` speelt series spellen met partner, `regels.py` vergelijkt `regels.js` hand voor hand met de Python-regels (zonder browser), `melden.py` controleert de meldingen in beide versies, `rechten.py` controleert wie de bewerkknoppen ziet, `terug.py` controleert de weg van de uitleg terug naar de oefenvraag

## Twee versies

De app heet in beide versies "Ons Biedboek", met als ondertitel "Vijfkaart hoog met Multi". Het onderdeel met de conventies en de zoekbalk heet "Afspraken". De Claude-versie gebruikt `index.html`, `app.js` en de zeven JSON-bestanden uit deze map. Keuzes staan daar in de database, in de collectie `bids`. Zet ze over met een export (een JSON-object per regel):

    KEUZES=export.txt sh maak.sh

Zonder `KEUZES` blijft `keuzes.json` in de hoofdmap zoals het is.

## Afspraken over de inhoud

- De voortgang op het toestel hangt aan de sleutel van een vraag: biedverloop, tekst, bod en hand (`vkey` in `app.js`, `vid` in `bundel.py`). Verander die niet, anders raakt iemand zijn voortgang kwijt.
- Aanpassen van een regel waarmee handen worden getrokken in `bank.py` verandert alle vragen die daarna komen, en dus hun sleutels. Verbeter een losse foute vraag daarom achteraf in `nakijken()`. Alleen de verbeterde vraag krijgt dan een nieuwe sleutel, omdat het juiste bod erin zit.
- Een 7-kaart hoog met 9-11 pt. open je met 1 in de kleur als de regel van 20 klopt (besloten op 26 december 2026).
- Na 2♦ - 2♠ met ♥ telt openaar een doubleton (1), singleton (2) of renonce (3) mee, de zesde kaart niet (besloten op 27 december 2026). Elke hand met een 6-kaart ♥ en 9-11 pt. komt daardoor op minstens 11 pt. en biedt 4♥. 3♥ staat er nog, maar komt niet meer voor; daar zijn dus geen oefenvragen over.
- 1♣/1♦ - 1♥/1♠ - 2♥/2♠: antwoorder en daarna ook openaar herwaarderen met 4 krt. steun: doubleton 1, singleton 2, renonce 3. Antwoorder: t/m 10 pas, 11-12 3 in de kleur, vanaf 13 de manche. Openaar na 3 in de kleur: 12 pas, vanaf 13 de manche. Deze grenzen gelden alleen hier: 1♥ - 2♥ en 2♦ - 2♠ hebben een eigen afspraak (besloten op 26 december 2026).
- 2♦ - 2♠ is 12-14 pt. met minstens 3 krt. ♥, 2♥ is t/m 11 pt. of zonder steun in ♥, 2SA vanaf 15 pt. (besloten op 26 december 2026).
- Na 2SA met een 6 krt. en 8+ pt. gaat de transfer op 4-niveau voor Jacoby op 3-niveau (volgt uit de keuzes van 26 december 2026).
- Verandert een keuze de tekst of punten van een bestaand bod, zet er dan `blijf=True` bij als de oefenvragen nog kloppen. Anders laat de app ze weg. Een nieuw bod waarover oefenvragen bestaan, moet ook in de basis staan (`besluit.py`).
- Na 1♥ - 1♠ met 3 krt. ♠ én een tweede kleur passen 2♠ en 2♣/2♦ allebei. Daar is nog geen voorrang afgesproken, dus er zijn geen vragen over. Ook 15-19 pt. met 3 krt. ♠ en een 6 krt. ♥ zijn nog niet afgesproken.
- Vul niets stilzwijgend aan. Wat niet in het Word-biedboek staat en niet is besloten, krijgt "(aangevuld)" of wordt een open punt met een voorstel.
- Een keuze in de database gaat voor op de basistekst. Verander de `id` van een open punt daarom niet.
- Zet geen persoonsnamen in de bestanden: de repository en de app zijn openbaar.

## Hele bieding met partner

- De app houdt van de gedeelde spellen alleen die waarin het biedboek elk bod tot en met de laatste pas eenduidig beschrijft. Dat lukt bij ongeveer een op de drie spellen waarin wij openen. Kiest de speler een thema of conventie, dan komt daar in elk spel minstens één bod uit voor (indeling: `bundel.py`). Houdt het biedboek bij een onderwerp altijd halverwege op, zoals bij inverted minors, dan stopt het spel daar; `regels.py` toont welke onderwerpen dat zijn. `python3 partij.py -v` toont alle biedingen die voorkomen.
- De speler mag afwijken. Per verdeling staat daarom ook vast wat partner dan biedt. Is daar geen afspraak voor, dan stopt de bieding en meldt de app dat.
- Zonder letterlijke tekst in het biedboek zijn alleen vanzelfsprekende slotbiedingen toegevoegd: passen als partner je uitnodiging afslaat of de manche is bereikt, en na Niemeijer de manche in de gevonden fit, anders 3SA.
- `merk` bevat per bod een code van de tekst. Verandert iemand een afspraak, dan laat de app verdelingen met dat bod weg tot er opnieuw is gebouwd.
- De tegenstanders passen altijd. Hun handen zijn zo gekozen dat dat geloofwaardig is.

## Vergelijken via een link

Na een serie handen kan iemand een link delen. Alles zit achter het hekje van die link: bijnaam, handen en antwoorden. Er wordt niets online bewaard.

- Een hand wordt herkend aan `vkey`, een antwoord aan de tekst van de keuze. Verandert een vraag in `bank.py`, dan valt die hand weg uit oude links; de app meldt dat.
- Links gaan altijd naar de web-app, ook vanuit de Claude-versie, omdat claude.ai geen gegevens achter het hekje doorgeeft. Een link plakken kan in beide versies.

## Melden dat iets niet klopt

Bij elk bod, onderwerp, voorbeeldhand, betekeniskaartje, beantwoorde oefenvraag en gespeelde bieding staat de knop "Klopt er iets niet?". De app maakt dan een bericht dat de gebruiker zelf verstuurt.

- Er wordt niets online bewaard en niets gewijzigd. Een melding is een signaal: alleen de beheerder voert wijzigingen door, via dit project.
- Er staan geen naam, nummer of adres in de app. De gebruiker kiest zelf de ontvanger.
- `Code` in een melding: bij een oefenvraag `code(vkey(v),5)`, bij een hele bieding `pcode(d)`. Met de eerste vind je de vraag terug in `vragen.json`. Een spel is ter plekke gedeeld en staat nergens; daarom staan alle handen in de melding.

## Wie mag wijzigen

- Bewerkknoppen (Bewerk, Neem over, Draai terug, eigen voorbeelden) staan alleen in de Claude-versie, voor wie daar mag bewerken: `mag` in `app.js`, via `canEdit()`. De databaseregels voor `bids` en `voorbeelden` (schrijven vanaf `admin`) houden anderen ook echt tegen.
- In de web-app zijn er geen bewerkknoppen. Wie daar vroeger eigen keuzes maakte, houdt ze op dat toestel en kan ze bij Meer, Wijzigingen terugdraaien. Het gedeelde biedboek komt dan terug. Een melding zegt het erbij als er eigen keuzes zijn.

## Overzicht: hoe goed beheers je het systeem

Bij Oefenen, "Bekijk je overzicht". Het leest alleen de bestaande voortgang op het toestel (`biedboek-vragen`) en slaat zelf niets op.

- Per onderwerp uit `bundels.json` telt van elke vraag het laatste antwoord. Vanaf 10 beantwoorde vragen volgt een oordeel: vanaf 80% gaat het goed, daaronder vraagt het aandacht (`GENOEG` en `GOEDDEEL` in `app.js`).
- De vragen die in geen bundel zitten, tellen niet mee. De instelling voor tussenbiedingen verandert het overzicht niet.
- "Opnieuw beginnen" onder het overzicht wist na bevestiging de oefenvoortgang op het toestel (`VOORTGANG` in `app.js`). Afspraken, eigen keuzes, bijnaam en instellingen blijven staan. Komt er een nieuwe opslag voor voortgang bij, zet die dan ook in dat lijstje.
- `test/oordeel.py` controleert dit.

## Eigen toegang voor twee partners

`toegang.js`, alleen in de web-app. Zolang `STEL` daarin leeg is, doet het niets en ziet niemand er iets van.

- Ieder krijgt een persoonlijke link: `#ik=1.<1 of 2>.<geheim van 43 tekens>.<bijnaam 1>.<bijnaam 2>.e` (bijnamen in base64url). Geheim en bijnamen staan alleen in de link en op het toestel. Zet ze nooit in de repository.
- Per persoon staat één document in Firestore (`paren/<code>/deel/1` en `/2`), versleuteld met AES-GCM. De code is sha256 van `biedboek-paar|<geheim>`. `firestore.rules` laat alleen die code toe.
- Van elke vraag wint het nieuwste antwoord, ook tussen twee toestellen van dezelfde persoon. "Opnieuw beginnen" geldt voor alle toestellen van die persoon.
- Wie het eerst een link opent op een toestel, houdt de voortgang die er al stond. De ander krijgt daar een eigen plek (`-1` of `-2` achter de sleutel).
- Aanzetten: Firebase-project met Firestore, projectnaam en web-sleutel in `STEL`, de regels plakken met de code van het paar.
- `test/toegang.py` controleert dit, met `FIRESTORE_URL` ook tegen de Firestore-emulator.

## Met of zonder tussenbiedingen

De instelling bovenaan bij Oefenen (Allebei, Zonder, Met) staat op het toestel, onder `biedboek-tussenbod`. "Met" is: wij openen en de tegenpartij komt ertussen. Vragen waarbij zij openen, horen bij Zonder en Allebei. Oefenen vanuit een biedverloop en een gedeelde link volgen de instelling niet.

Hier ontbreekt een afspraak, dus er zijn geen vragen over:

- steun voor 1♦ na 1♦ - (2♣), nu inverted minors vervallen. Op 1-niveau is het besloten: 2 is 6-10 pt., 3 is 11-12 pt.
- pas, 2SA en 3SA na 1♣/1♦ en een volgbod op 1-niveau. 1SA is besloten: 6-10 pt., dekking hoeft niet
- 1SA - (dbl) met 8-9 pt.: redoublet voor straf, of de gewone antwoorden (system on)
- 1♠ - (2♥) met fit: 2♠ is gewoon 6-10 pt. en 3♠ is 8-11 pt.
- een tussenbod na 2SA, 2♦ Multi, 2♥ en 2♠
- een tussenbod later in het bieden, bijvoorbeeld na Stayman, een transfer, een verhoging of checkback. Alleen support en 1♣ - 1♦ - (1♥/1♠) zijn vastgelegd.
