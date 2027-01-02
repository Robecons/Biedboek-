#!/bin/sh
# Bouwt de hele app opnieuw. Stopt bij de eerste fout.
set -e
cd "$(dirname "$0")"
python3 keuzes.py   # met KEUZES=export.txt: ververst eerst keuzes.json
python3 gen.py      # biedafspraken, open punten en besluiten
python3 wijzigingen.py   # alle gewijzigde afspraken per dag, voor het scherm Wijzigingen
python3 conv.py     # uitleg en voorbeeldhanden, getoetst aan de regels in bank.py
python3 bank.py     # oefenvragen
python3 tussen.py   # extra oefenvragen met een tussenbod van de tegenpartij
python3 besloten.py # oefenvragen bij de keuzes van 26 december 2026
python3 zij.py      # extra oefenvragen waarbij zij openen en wij tussenbieden
python3 slem.py     # extra oefenvragen over slem: troefvrouw, heren, DOPI/ROPI en 4SA na 1SA
python3 openen.py   # extra oefenvragen over openen en passen
python3 antw.py     # extra oefenvragen over het vervolg op onze opening: passen, antwoorden en openaars tweede bod
python3 ronde1.py   # vragen die niet meer klopten na de besluiten van 28 december 2026
python3 zijop.py    # extra oefenvragen over bieden na hun opening of volgbod: volgen, doubleren of passen
python3 ronde2.py   # hetzelfde voor de tweede ronde van 28 december 2026
python3 basis4.py   # oefenvragen over de besluiten van 28 december 2026: openen, antwoorden, openaar na 1SA en volgen
python3 ronde3.py   # hetzelfde voor de derde ronde, van 29 december 2026
python3 basis5.py   # oefenvragen over de besluiten van 29 december 2026: steun, na 1SA, na de sprong en na hun volgbod
python3 ronde3.py openaar   # tweede stap: openaar telt bij steun ook meteen
python3 basis6.py   # oefenvragen over openaar die partners 1♥/1♠ steunt en meteen opnieuw telt
python3 basis7.py   # oefenvragen op de grens van afspraken die vaststaan
python3 ronde4.py   # hetzelfde voor de vierde ronde, van 29 december 2026: de lijst met 26 voorstellen
python3 ronde4.py codes   # tweede stap: de codes van de afspraken bij de vragen uit zij.py
python3 basis8.py   # oefenvragen over die 26 afspraken
python3 basis9.py   # oefenvragen over een slechte 6 krt. ♥/♠, kwetsbaar
python3 ronde5.py   # hetzelfde voor de vijfde ronde, van 29 december 2026: partner na hun verhoging, (1x) - dbl - (2x)
python3 ronde6.py   # hetzelfde voor de zesde ronde, van 31 december 2026: een kale honneur bij de regel van 20
python3 ronde7.py   # de zevende ronde, van 31 december 2026: kwetsbaar volgen na hun zwakke 1SA
python3 ronde8.py   # de achtste ronde, van 1 en 2 januari 2027: een doubleton met twee plaatjes krijgt geen extra punt
python3 bundel.py   # oefenbundels per thema, verwijzen naar de oefenvragen
python3 expert.py   # Expert: Kies en verklaar, en Mag je passen?; stopt als een afspraak erachter is veranderd
python3 regels.py   # biedregels voor de app, om zelf spellen te delen en uit te bieden
python3 pdf.py      # biedsysteem.pdf met alle afspraken; alleen opnieuw als de inhoud is veranderd
python3 word.py     # biedsysteem.docx, dezelfde inhoud als de pdf maar te bewerken in Word
python3 kaart.py    # systeemkaart.docx en systeemkaart.pdf; stopt als een afspraak op de kaart is veranderd
python3 origineel.py  # controleert of biedsysteem-origineel.docx nog bij de afspraken past; stopt als er een is veranderd
python3 web.py      # zet alles in de hoofdmap en vernieuwt sw.js
