# Werkbestanden van het interactieve biedboek

De app in de hoofdmap wordt hieruit gemaakt. Pas dus deze bestanden aan en niet de JSON-bestanden in de hoofdmap. Bouw daarna alles opnieuw met `sh maak.sh`.

## Wat staat waar

- `gen.py`: alle biedingen, overgenomen uit het Word-biedboek
- `aanvul.py`: aanvullingen na controle met het Word-biedboek
- `besluit.py`: genomen besluiten
- `afspraak.py`: de uitgewerkte 1SA-route en de eerste open punten
- `voorstel.py`: ingevulde voorstellen, de overige open punten en het merkteken "(aangevuld)"
- `conv.py`: uitleg en voorbeeldhanden per conventie
- `bank.py`: regels waarmee de oefenvragen worden gemaakt
- `bundel.py`: verdeelt de bestaande oefenvragen over thema's (oefenbundels). Een bundel verwijst alleen naar vragen; nieuwe vragen horen in `bank.py`. Past een vraag nergens, dan stopt het bouwen
- `app.js` en `index.html`: de schermen, gelijk aan de Claude-versie
- `web.py`: maakt van de Claude-versie de losse web-app, met opslag op het toestel, delen en offline gebruik
- `icoon.py`: tekent de iconen
- `test/`: tests in een browser (Playwright); `situatie.py` controleert of oefenen na een biedverloop afwisselt, `bundel.py` controleert de oefenbundels

## Twee versies

De Claude-versie heet "Interactief biedboek" en gebruikt `index.html`, `app.js` en de zes JSON-bestanden uit deze map. Keuzes staan daar in de database, in de collectie `bids`. Zet ze over met een export (een JSON-object per regel):

    KEUZES=export.txt sh maak.sh

Zonder `KEUZES` blijft `keuzes.json` in de hoofdmap zoals het is.

## Afspraken over de inhoud

- De voortgang op het toestel hangt aan de sleutel van een vraag: biedverloop, tekst, bod en hand (`vkey` in `app.js`, `vid` in `bundel.py`). Verander die niet, anders raakt iemand zijn voortgang kwijt.
- Vul niets stilzwijgend aan. Wat niet in het Word-biedboek staat en niet is besloten, krijgt "(aangevuld)" of wordt een open punt met een voorstel.
- Een keuze in de database gaat voor op de basistekst. Verander de `id` van een open punt daarom niet.
- Zet geen persoonsnamen in de bestanden: de repository en de app zijn openbaar.
