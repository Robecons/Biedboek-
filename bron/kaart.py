"""Maakt systeemkaart.docx en systeemkaart.pdf in de hoofdmap: twee kanten A4 liggend, in drieën te vouwen.
De tekst hieronder is een korte versie van het biedboek. `bij` noemt per vak de biedingen waar die tekst op rust;
kaart.json bewaart hoe die biedingen luidden toen het vak voor het laatst is nagekeken. Is er een veranderd, dan
stopt het bouwen: pas het vak zo nodig aan en bevestig met python3 kaart.py -ok
De ingevulde kaart (systeemkaart.*.slot) is versleuteld. Lijst (per regel "lidnummer | naam", en "voor | club") en geheim
staan in de projectbestanden, nooit in de repository; andere paden kunnen in SPELERS en GEHEIM.
Is de inhoud niet veranderd, dan blijven de bestanden staan. Forceren: python3 kaart.py -f"""
import hashlib,io,json,os,re,shutil,subprocess,sys,tempfile
from datetime import datetime
from zoneinfo import ZoneInfo
from cryptography.hazmat.primitives.ciphers.aead import AESGCM
from docx import Document
from docx.enum.section import WD_ORIENT,WD_SECTION
from docx.enum.text import WD_BREAK
from docx.oxml.ns import qn
from docx.shared import Mm,Pt
from pypdf import PdfReader
from pdf import S,noot
from word import el,Maker
UIT='../systeemkaart';PRIVE='/mnt/project-files/';STAND='kaart.json'
BLAUW,ORANJE,GRIJS,INKT,LICHT='00508F','C96A00','50607A','13233D','E4ECF5'

# --- de inhoud. (tekst, bij, eigen): `eigen` noemt punten die alleen op de oude systeemkaart staan en niet in het biedboek,
# of die in het biedboek alleen in de toelichting staan (6-4, 8-10 en 11+)
ZWAK2=('(2♦ zwak)','(2♥)','(2♠)');EEN=('(1♣)','(1♦)','(1♥)','(1♠)')
def met(l,*b): return [f'{k} > {x}' for k in l for x in b]
VAK={
'infodbl':('''Dbl = 11-15 pt. met min. 3 krt. in elke ongeboden kleur; óf 16+ pt. met eigen 5+ krt. of SA-verdeling
**Na pas:** zonder sprong 0-7, met sprong 8-11, cuebid 12+ (MF)
**Na bod tegenpartij:** pas 0-7, bieden 8-11, cuebid 12+ (MF)
**In uitpas:** dbl = regel van 15''',met(EEN,'dbl','dbl > *','dbl > #'),['regel van 15']),
'volgbod':('''**1-niveau:** 5+ krt., 6-15 pt. (KW 10-15), constructief
**2-niveau zonder sprong:** 5+ krt., 8-15 pt.
**Sprong na 1♣/1♦:** 6 krt., 6-10 pt., obstructief; na voorpas van partner tot 12 pt.
**Na 1♥:** 2♠ = 6 krt., 8-11 pt.
Bij 6-10 pt.: 5 krt. op 1-niveau, 6 krt. met sprong''',['(1♣) > #','(1♦) > #','(1♣) > 1♦','(1♣) > 1♥','(1♣) > 1♠','(1♦) > 1♥','(1♦) > 1♠','(1♥) > 1♠','(1♣) > 2♦','(1♣) > 2♥','(1♣) > 2♠','(1♣) > 2♦ > #','(1♣) > 2♥ > #','(1♣) > 2♠ > #','(1♦) > 2♣','(1♦) > 2♥','(1♦) > 2♠','(1♥) > 2♣','(1♥) > 2♦','(1♥) > 2♠','(1♠) > 2♣','(1♠) > 2♦','(1♠) > 2♥'],[]),
'raptor':('''1SA = 4 krt. ongeboden hoog en 5+ krt. ongeboden laag; 8-15 pt. (KW 10-15)
Alleen direct na de opening; in uitpas is 1SA reëel''',met(EEN,'1SA'),[]),
'tweekleuren':('''**Na 1♣/1♦:** 2♣/2♦ = 4+/4+ ♥/♠, 6-10; 2SA = 5-5 ♥/♠, 8-11
**Na 1♥:** 2♥ = 5+ ♠ en 5+ ♣/♦, 6-10; 2SA = 5-5 ♣/♦, 8-11
**Na 1♠:** 2♠ = 5+ ♥ en 5+ ♣/♦, 8-11; 2SA = 5-5 ♣/♦, 8-11
In uitpas vervallen de tweekleurenvolgbiedingen''',['(1♣) > 2♣','(1♦) > 2♦','(1♥) > 2♥','(1♠) > 2♠']+met(EEN,'2SA'),[]),
'sterk1sa':('''**Sterke 1SA (15-17):** Multi-Landy, 8-15 pt. (KW 10-15)
Dbl = 16-18; 2♣ = 4+/4+ ♥/♠; 2♦ = 6+ krt. ♥ óf ♠; 2♥/2♠ = Muiderberg (5 krt. en 4+ krt. ♣/♦); 2SA = 5-5 ♣/♦''',['(1SA sterk)','(1SA sterk) > #','(1SA sterk) > *'],[]),
'zwak1sa':('''**Zwakke 1SA (11-14):** geen Multi-Landy
Dbl = 14-17 zonder eigen 5+ krt., of 16+ met 5+ krt., of 18+ vlak; 2♣/2♦/2♥/2♠ = 5+ krt., 8-15 (KW 10-15)
**In uitpas:** conventies vervallen, alles reëel''',['(1SA zwak)','(1SA zwak) > #','(1SA zwak) > *'],[]),
'zwak2':('''**Dbl** = 13-15 met min. 3 krt. in de overige kleuren; 16+ met eigen 5+ krt.; 19+ elke hand
**2-niveau** = goede 5 krt., 10-15, of 6 krt., 10-11; **3-niveau** = goede 5+ krt., liefst 6+, 12-15; met sprong 6 krt.
**2SA** = 16-18 evenwichtig, stop niet vereist
**Cuebid** = 16-18, sterke take-out
**4♣/4♦ en cuebid op 4-niveau** = wereldconventie: sterke 5-5, 14+, max. 5 verliezers, MF''',met(ZWAK2,'*'),[]),
'multi':('''Dbl = 13-15, krachttonend, geen take-out; 2♥/2♠ = 10-15, goede 5+ krt.; 2SA = 16-18 evenwichtig
3♣/3♦ = 12-15, goede 5+ krt., liefst 6+; 3♥/3♠ = 12-15, goede 6 krt.
Sterke onevenwichtige hand (16+): eerst pas''',['(2♦ Multi) > *','(2♦ Multi) > #'],[]),
'drie':('''Dbl = 16+; 3SA = 16-18, evenwichtig met stop
Eigen kleur op 3-niveau = 13-15, goede 5+ krt.
Cuebid = 16+, sterke 5-5 hoog óf laag
Eigen kleur op 4-niveau = 16+, goede 6+ krt.''',['(3 in een kleur) > *'],[]),
'uitkomst':('Hoogste van een (gebroken) serie vanaf 10 en hoger',['Uitkomst SA > *','Uitkomst troef > *'],[]),
'signaal':('Hoog-laag = even aantal',['Signaleren > voorspelen'],[]),
'bekennen':('Romeins en honneur is aan',['Signaleren > niet bekennen'],[]),
'stijl':('''Vijfkaart hoog; regel van 20 (kale H/V/B: -1) en elke 12-punter; 4e hand regel van 15
1SA-opening: 14-17 pt., evenwichtig, hooguit 5 krt. hoog
**2♣:** zwak met beide hoge kleuren óf sterk; **2♦:** Multi
**2♥/2♠:** zwak met 5 krt.; **2SA:** 20-22 pt.; **3SA:** Gambling
**Fit gevonden:** tel erbij doubleton 1 (HV/HB/VB: 0), singleton 2 (kale H/V: 0, kale B: 1), renonce 3, elke troef boven de 8: 1''',['#','1SA','2♣','2♦','2♥','2♠','2SA','3SA'],[]),
'let2k':('Zwak ♥ én ♠ (4-4 of 5-4), 6-10 óf sterk',['2♣'],[]),
'let2r':('Multi: 6 krt. ♥/♠, 9-11 óf sterk',['2♦'],[]),
'let2h':('5 krt. óf zwakke 6 krt.; geen andere 4+ krt. hoog',['2♥','2♠'],[]),
'let3s':('Gambling: dichte 7 krt. ♣/♦, geen A/H ernaast',['3SA'],[]),
'speciaal':('''Inverted Minors (IM), Walsh, Major-conventie, Two-Way Checkback
Na dbl: IM en Walsh system on; na ander tussenbod vervallen ze
Na zwak sprongvolgbod en na 1SA - (2x): Lebensohl, Fast Shows Stop
Nieuwe kleur met sprong: zwak, 6 krt.; kwetsbaarheid meewegen''',['1♣ > (dbl) > #','1♦ > (dbl) > #','1♣ > (1♦) > #','1♣ > (1♥) > #','1♣ > (1♠) > #','1♦ > (1♥) > #','1♦ > (1♠) > #','1♦ > (2♣) > #','1♣ > (2♥)','1♥ > (2♠)','1SA > (2♥)','1SA > (2♥) > #','1♣ > 1♥ > 1SA > #','1♣ > 2♠'],[]),
'dbls':('''**Negatief dbl:** t/m 2♠; na 2-volgbod ook 12+ met eigen 5 krt., geen fit
**Support dbl/rdbl:** precies 3 krt. steun voor partners ♥/♠
**Teruggekaatst dbl:** 8-11; na 1♣/1♦ 4-4 in ♥/♠, na 1♥/1♠ 4-4 in ♣/♦
**1SA - (dbl) - rdbl:** 8-9 pt., straf
**Overig rdbl:** SOS, of 10+ pt. zonder 5 krt. ♥/♠''',['Doublet > *','1♥ > (2♣) > dbl','1♠ > (2♥) > dbl','1♦ > (2♣) > dbl','1♣ > 1♥ > (dbl) > rdbl','1SA > (dbl)','1SA > (dbl) > rdbl'],['10+ pt.','4-4']),
# binnenkant
'1k-om':('Regel van 20 en elke 12-punter\n4e hand: regel van 15\n4-4 of 5-5 in ♣ en ♦: 1♦',['1♣','#'],[]),
'1k-an':('''**Walsh:** 1♦ = 6-11 zonder 4 krt. ♥/♠, óf sterk; 1♥/1♠ = 6+, met 4-4 eerst 1♥
**IM:** 2♣ = 11-12, 3♣ = 0-5
1SA = 6-10; 2SA = 11-12 vlak; 3SA = 13-15; sprong = zwak, 6 krt. (2♥/2♠ 6-10)''',['1♣ > *'],[]),
'1r-om':('Regel van 20 en elke 12-punter\n4e hand: regel van 15\nOok met 4-4 of 5-5 in ♣ en ♦',['1♦','#'],[]),
'1r-an':('''1♥/1♠ = 6+, met 4-4 eerst 1♥; 2♣ = 10+, 5+ krt., met 4 krt. ♥/♠ pas vanaf 12
**IM:** 2♦ = 11-12, 3♦ = 0-5
1SA = 6-10; 2SA = 11-12; 3SA = 13-15; sprong = zwak, 6 krt. (2♥/2♠ 6-10, 3♣ 6-9)''',['1♦ > *'],[]),
'1l-ve':('''**Steun ♥/♠:** 11-14 met 4 krt., 12-14 met 3 krt. en kortheid, met sprong 15-17, manche 18+
**Vlak:** 1SA = 12-13, 2SA = 18-19
**6 krt. ♣/♦:** 11-14, met sprong 15-17, 3SA = 18-19
**Reverse:** 16-19
**1♣ - 1♦:** 1♥/1♠ = 16-19 met 5+ krt. ♣; 1SA = 12-13, ook met 4 krt. hoog
**1♥ - 1♠:** 2♠ = 6-10, 3♠ = 11-12, 4♠ = 13+''',['1♣ > 1♥ > 1♠ > *','1♦ > 1♥ > 1♠ > *','1♣ > 1♥ > *','1♣ > 1♠ > *','1♦ > 1♥ > *','1♦ > 1♠ > *','1♣ > 1♦ > *'],[]),
'1l-tb':('''**Na dbl:** system on
**Na volgbod op 1-niveau:** steun = 6-10, met sprong 11-12; 1SA = 6-10
**Na zwakke sprong naar 2-niveau:** Lebensohl, Fast Shows Stop''',[f'1{a} > {b} > *' for a,l in(('♣',('(1♦)','(1♥)','(1♠)','(2♥)')),('♦',('(1♥)','(1♠)','(2♠)'))) for b in l]+['1♣ > (dbl) > #'],[]),
'1h-om':('Regel van 20 en elke 12-punter; 4e hand regel van 15\n6 krt. ♥, 9-11 → 2♦; 6-4: 10+ → 1♥; 6-5: 1♥\n7 krt. en regel van 20: 1♥',['1♥','#','2♦','3♥'],['6-4','10+','6-5']),
'1h-an':('''**Fit:** 2♥ = 6-10, 3+ krt.; 3♥ = 0-5, 4+ krt.; 4♥ = 13-15; 11-12 via 2♣/2♦
1♠ = 6-9, forcing; 2♠ = 10+, 5+ krt.; 2♣/2♦ = relay, 10+
**Geen fit:** 1SA = 6-10; 2SA = 11-12; 3SA = 13-15; 3♣/3♦ = zwak, 6 krt.''',['1♥ > *'],[]),
'1s-om':('Regel van 20 en elke 12-punter; 4e hand regel van 15\n6 krt. ♠, 9-11 → 2♦; 6-4: 10+ → 1♠; 6-5, 5-5: 1♠\n7 krt. en regel van 20: 1♠',['1♠','#','2♦','3♠'],['6-4','10+','6-5']),
'1s-an':('''**Fit:** 2♠ = 6-10, 3+ krt.; 3♠ = 0-5, 4+ krt.; 4♠ = 13-15; 11-12 via 2♣/2♦
2♥ = 10+, 5+ krt.; 2♣/2♦ = relay, 10+
**Geen fit:** 1SA = 6-10; 2SA = 11-12; 3SA = 13-15; 3♣/3♦/3♥ = zwak, 6 krt. (3♥ 6-9)''',['1♠ > *'],[]),
'1m-ve':('''**Na 1SA:** pas = 12-13 vlak, 2SA = 18-19; verder als hieronder
**Na 1♥ - 1♠:** 2♠ = 12-14, 3+ krt. ♠ (4 krt.: ook 11); 3♠ = 15-17 en 4♠ = 18+ met 4 krt.
1SA = 12-13 vlak; 2♣/2♦ = 12-17, 5-4, NF; 3♣/3♦ = 18-19, MF
2♥ = 11-14, 3♥ = 15-17 met 6 krt. ♥
**Na 2♥/2♠**, na herwaardering: pas = 11-13, 3♥/3♠ = 14, trial bid = 15-17; manche = 18+''',['1♥ > 1♠ > *','1♥ > 1SA > *','1♠ > 1SA > *','1♥ > 2♥ > *','1♠ > 2♠ > *'],[]),
'1m-tb':('''**Na dbl:** system on
**Na volgbod, met fit:** 2♥/2♠ = 6-10; 3♥/3♠ = 0-5; hun kleur = 11-12; 4♥/4♠ = 13-15
**1♥ - (2♠) zwak:** Lebensohl, Fast Shows Stop; 3♥ = 12+, MF''',['1♥ > (dbl) > #','1♠ > (dbl) > #']+[f'{a} > *' for a in('1♥ > (1♠)','1♥ > (2♣)','1♥ > (2♦)','1♥ > (2♠)','1♠ > (2♣)','1♠ > (2♦)','1♠ > (2♥)')],[]),
'1sa-om':('Evenwichtig; 5 krt. ♥/♠ en 6 krt. ♣/♦ mag\nNiet: 6 krt. ♥/♠, 5-5 ♥/♠, singleton of renonce',['1SA'],[]),
'1sa-an':('''Pas = 0-7 of matige 8; 2♣ = Garbage Stayman, 0-9; 2♦/2♥ = Jacoby, 0+; 2♠ → ♣ en 2SA → ♦: 6 krt., 0-7
3♣ = Niemeijer, 10+; 3♦/3♥ = Jacoby ♥/♠, MF: 5-4 ♥/♠ vanaf 10, 5-5 vanaf 9
4SA = uitnodiging voor 6SA, 16-17''',['1SA > *','1SA > 3♦ > 3♥ > *','1SA > 3♥ > 3♠ > *'],[]),
'1sa-ve':('''**Na 2♣:** 3♣/3♦ = 5 krt. ♥/♠, 14-15; 3♥/3♠ = 5 krt., 16-17
**Na 2♦/2♥:** sprong = 4 krt. en 17
**Na 3♣:** 3♦ = 4 krt. ♥/♠; 3♥/3♠ = 5 krt.''',['1SA > 2♣ > *','1SA > 2♦ > *','1SA > 2♥ > *','1SA > 3♣ > *'],[]),
'1sa-tb':('''**Na dbl:** system on; rdbl = straf, 8-9
**Na 2x:** dbl = straf, 8-9; Lebensohl, Fast Shows Stop''',['1SA > (dbl)','1SA > (dbl) > *']+[f'1SA > (2{k}) > *' for k in '♣♦♥♠'],[]),
'2k-om':('Zwak: 4-4 of 5-4 ♥/♠\nSterk: 8 of 10 slagen, óf SA 23-24',['2♣'],[]),
'2k-an':('2♦ = relay, geen voorkeur; 2♥/2♠ = voorkeur, 3+ krt.\n3♣/3♦ = 6 krt., om te spelen; 2SA = 15+, vraagt',['2♣ > *'],[]),
'2k-ve':('''**Na 2♦/2♥/2♠:** 3 in een kleur = 8 slagen; 4 in een kleur = 10 slagen; 2SA = 23-24, vervolg als na 2SA-opening
**Na 2SA:** 3♣ = 5-4 en 3♦ = 4-4, 6-8; 3♥/3♠ = 5 krt. ♠/♥ en 3SA = 4-4, 9-10''',['2♣ > 2♦ > *','2♣ > 2♥ > *','2♣ > 2♠ > *','2♣ > 2SA > *'],[]),
'2r-om':('Multi: 6 krt. ♥/♠, 9-11\nSterk: 9 slagen, óf SA 25-26',['2♦'],[]),
'2r-an':('2♥ = relay, t/m 11 pt. of zonder steun ♥; 2♠ = 12-14 met 3+ krt. ♥\n2SA = 15+, vraagt kleur en kracht',['2♦ > *'],['t/m 11 pt.']),
'2r-ve':('''**Na 2♥:** 3 in een kleur = 9 slagen; 3SA = 11 slagen 5-5 ♣/♦; 4♣ = 10 slagen 5-5 ♥/♠; 4♦ = 10 slagen 5-5 laag en hoog; 2SA = 25-26
**Na 2♠:** pas = ♠; met ♥ altijd 4♥
**Na 2SA:** 3♣/3♦ = ♥/♠, 9-10; 3♥/3♠ = ♠/♥, 11; 4 in een kleur = 9 slagen''',['2♦ > 2♥ > *','2♦ > 2♠ > *','2♦ > 2SA > *'],[]),
'2h-om':('NKW: 5 krt. 6-11, óf 6 krt. 6-8\nKW: altijd 5 krt., 10-11\nGeen andere 4+ krt. hoog',['2♥'],[]),
'2h-an':('''2SA = 15+, met fit óf 5+ krt. ♠; 2♠/3♣/3♦ = 6+ krt., om te spelen, singleton/renonce ♥
3♥ = preëmptief, 3+ steun; 4♥ = sterk preëmptief, meestal 4+ steun; 3♠ = 6+ krt., MF''',['2♥ > *'],[]),
'2h-ve':('''**Na 2SA, 6-8:** 3♣ = 5 krt. ♥; 3♦ = ook 3 krt. ♠; 3♥ = 6 krt. ♥
**9-11:** 3♠ = ook 3 krt. ♠; 3SA = geen 3 krt. ♠''',['2♥ > 2SA > *'],[]),
'2s-om':('NKW: 5 krt. 6-11, óf 6 krt. 6-8\nKW: altijd 5 krt., 10-11\nGeen andere 4+ krt. hoog',['2♠'],[]),
'2s-an':('''2SA = 15+, met fit óf 5+ krt. ♥; 3♣/3♦/3♥ = 6+ krt., om te spelen, singleton/renonce ♠
3♠ = preëmptief, 3+ steun; 4♠ = sterk preëmptief, meestal 4+ steun; 4♥ = 6+ krt., MF''',['2♠ > *'],[]),
'2s-ve':('''**Na 2SA, 6-8:** 3♣ = 5 krt. ♠; 3♦ = ook 3 krt. ♥; 3♠ = 6 krt. ♠
**9-11:** 3♥ = ook 3 krt. ♥; 3SA = geen 3 krt. ♥''',['2♠ > 2SA > *'],[]),
'2sa-om':('Evenwichtig, verdeling als 1SA; ook 19 met 2+ krt. ♣',['2SA'],[]),
'2sa-an':('''3♣ = Niemeijer, MF; 3♦/3♥ = Jacoby; 3♠ = 0-4 met 6 krt. ♣/♦, óf slem in ♣ (8+); 3SA = 5 krt. ♠ en 4 krt. ♥, 5-9
4♣ → ♦, 4♦ → ♥, 4♥ → ♠: 6 krt., 8+, sleminteresse; 4SA = azen; 5SA = uitnodiging, 10-11''',['2SA > *'],[]),
'2sa-ve':('''**Na 3♣:** 3♦ = 4 krt. ♥/♠; 3♥/3♠ = 5 krt.; 3SA = geen van beide
**Na 3♠:** 4♣ verplicht; dan pas/4♦ = zwak, 4♥ = slem in ♣ (8-10), 4SA = RKC ♣ (11+)''',['2SA > 3♣ > *','2SA > 3♠ > *','2SA > 3♠ > 4♣ > *'],['8-10','11+']),
'3l':('Preëmptief, 5-9, 7 krt. (of heel goede 6 krt.). KW 7 slagen, NKW 6',['3♣','3♦'],[]),
'3m':('Preëmptief, 5-9, 7 krt. KW 7 slagen, NKW 6',['3♥','3♠'],[]),
'3sa':('Gambling: dichte 7 krt. ♣/♦, geen A/H ernaast. Antwoord 4♣ = pas of 4♦',['3SA','3SA > *'],[]),
'4l':('Preëmptief, 8+ krt.; geen interesse in SA',['4♣','4♦'],[]),
'4m':('Preëmptief, 7+ krt.; geen interesse in SA, goede maakkans',['4♥','4♠'],[]),
'5l':('Preëmptief, 9+ krt.; geen interesse in SA, goede maakkans',['5♣','5♦'],[]),
'slem':('''**Troef:** controles vanaf 3♠; 1e altijd, goede 2e ook
**RKC 0314:** 5♣ = 0/3; 5♦ = 1/4; 5♥ = 2 zonder TV; 5♠ = 2 met TV. Na 5♣/5♦ vraagt de volgende kleur naar TV
**TV-antwoord:** 1e stap = geen TV; 2e = TV zonder H; hogere kleur = TV en H in die kleur óf 2 andere H
**Na tussenbod:** DOPI/ROPI (2 keycards: 1e kleur = zonder TV, 2e = met)
**SA:** 4SA = azen 0314 (direct na 1SA: uitnodiging); 5SA = uitnodiging, na 2SA''',['Controles > #','Controles > *','4SA (troef) > *','4SA (troef) > 5♣ > *','4SA (in SA) > #','4SA (in SA) > *','5SA','1SA > 4SA'],[]),
}
AFK='KW = kwetsbaar, NKW = niet kwetsbaar\nMF = mancheforcing, NF = niet forcing\nTV = troefvrouw, 2x = 2 in een kleur'

# --- nakijken: gelden de biedingen onder elk vak nog?
def steun(bij):
  """de huidige tekst van alle biedingen onder een vak; "k > *" is elk vervolg op k, "k > #" de opmerking bij k"""
  uit={}
  regel=lambda r:' | '.join(str(r.get(v) or '') for v in('pt','tekst','verd'))
  for p in bij:
    k,_,l=p.rpartition(' > ')
    if l=='*': t={q:regel(r) for q,r in S.items() if r['na']==k and r['bod']!='#' and (k.endswith(')') or not r['bod'].startswith('('))}
    elif l=='#': t={p:'\n'.join(n['tekst'] for n in noot.get(k,[]))}
    else: t={p:regel(S[p])} if p in S else {}
    if not t or p.endswith('#') and not t[p]: raise SystemExit(f'systeemkaart: {p} bestaat niet in het biedboek')
    uit.update(t)
  return uit
def nakijken():
  nu={v:steun(b) for v,(_,b,_) in VAK.items()}
  if '-ok' in sys.argv: json.dump(nu,open(STAND,'w'),ensure_ascii=False,indent=1);print('systeemkaart: alle vakken bevestigd')
  oud=json.load(open(STAND));fout=[]
  for v in nu:
    a,b=oud.get(v,{}),nu[v]
    for k in sorted({*a,*b}):
      if a.get(k)!=b.get(k): fout.append(f'  vak {v}, {k}\n    was: {a.get(k)}\n    nu:  {b.get(k)}')
  if fout: raise SystemExit('Het biedboek is veranderd op plekken die ook op de systeemkaart staan. Kijk deze vakken na in kaart.py en bevestig met: python3 kaart.py -ok\n'+'\n'.join(fout))

# --- opmaak
class Kaart:
  def __init__(s,datum,merk,spelers=(),voor=''):
    s.spelers=list(spelers) or [('','')]*3;s.voor=voor;s.d=d=Document();d.settings.element.find(qn('w:zoom')).set(qn('w:percent'),'100')
    n=d.styles['Normal'];r=n.element.get_or_add_rPr()
    for o in r.findall(qn('w:rFonts')): r.remove(o)
    r.insert(0,el('rFonts',ascii='Arial',hAnsi='Arial',cs='Arial',eastAsia='Arial'));n.font.size=Pt(8)
    n.paragraph_format.space_after=n.paragraph_format.space_before=Pt(0);n.paragraph_format.line_spacing=1.0
    for l in d.styles.element.iter(qn('w:lang')): l.set(qn('w:val'),'nl-NL')
    s.vlak(d.sections[0],6,3);s.buiten(datum)
    s.vlak(d.add_section(WD_SECTION.NEW_PAGE),6,1);s.binnen(datum)
    c=d.core_properties;c.title='Systeemkaart';c.subject='Vijfkaart hoog met Multi';c.author=c.last_modified_by=c.comments=c.keywords='';c.language='nl-NL';c.identifier=merk
    c.created=c.modified=datetime.now(ZoneInfo('UTC')).replace(tzinfo=None)
  def vlak(s,sec,rand,kol):
    sec.orientation=WD_ORIENT.LANDSCAPE;sec.page_width,sec.page_height=Mm(297),Mm(210)
    sec.left_margin=sec.right_margin=sec.top_margin=Mm(rand);sec.bottom_margin=Mm(4);sec.header_distance=sec.footer_distance=Mm(3)
    p=sec._sectPr
    for c in p.findall(qn('w:cols')): p.remove(c)
    c=el('cols',num=kol,space=Mm(12).twips);g=p.find(qn('w:docGrid'))   # 12 mm wit: de vouw valt precies in het midden
    p.append(c) if g is None else g.addprevious(c)
  def tekst(s,cel,t,pt,kleur=INKT,vet=False,midden=False):
    for i,regel in enumerate(t.split('\n')):
      p=el('p')
      q=el('pPr')
      if i: q.append(el('spacing',before=14))
      if midden: q.append(el('jc',val='center'))
      if len(q): p.append(q)
      regel=re.sub(r'(\d\+?|\d/\d\+?) (krt\.|pt\.)','\\1\u00a0\\2',regel);regel=re.sub('(krt\\.) ([♣♦♥♠])','\\1\u00a0\\2',regel);regel=re.sub(r' = ','\u00a0= ',regel)
      for j,x in enumerate(regel.split('**')): Maker.run(None,p,x,vet=vet or j%2==1,kleur=kleur,pt=pt)
      cel.append(p)
  def tabel(s,breed,rijen,rand=True):
    """rijen: (hoogte in mm of None, [(aantal kolommen, inhoud, opties)])"""
    t=s.d.add_table(0,0)._tbl;pr=t.tblPr
    for c in list(pr): pr.remove(c)
    W=[Mm(b).twips for b in breed]
    pr.append(el('tblW',w=sum(W),type='dxa'))
    b=el('tblBorders')
    for z in('top','left','bottom','right'): b.append(el(z,val='single',sz=12,space=0,color=BLAUW))
    for z in('insideH','insideV'): b.append(el(z,val='single',sz=2,space=0,color='A9B6C8'))
    pr.append(b);pr.append(el('tblLayout',type='fixed'))
    m=el('tblCellMar')
    for z,w in(('top',12),('left',60),('bottom',12),('right',40)): m.append(el(z,w=w,type='dxa'))
    pr.append(m)
    for w in W: t.tblGrid.append(el('gridCol',w=w))
    for hoog,cellen in rijen:
      r=el('tr');q=el('trPr');q.append(el('cantSplit'))
      if hoog: q.append(el('trHeight',val=Mm(hoog).twips,hRule='atLeast'))
      r.append(q);t.append(r);i=0
      for n,x,o in cellen:
        c=el('tc');z=el('tcPr');z.append(el('tcW',w=sum(W[i:i+n]),type='dxa'));i+=n
        if n>1: z.append(el('gridSpan',val=n))
        if 'samen' in o: z.append(el('vMerge',**({'val':'restart'} if o['samen'] else {})))
        if o.get('vul'): z.append(el('shd',val='clear',color='auto',fill=o['vul']))
        if o.get('mid'): z.append(el('vAlign',val='center'))
        c.append(z);r.append(c);s.tekst(c,x,o.get('pt',8),o.get('kleur',INKT),o.get('vet',False),o.get('mid',False))
    return t
  def paneel(s,rijen,breed):
    """een van de drie vouwdelen; rijen: ('T',titel) ('K',kop) of cellen"""
    n=len(breed);uit=[]
    for r in rijen:
      if r[0]=='T': uit.append((7,[(n,r[1],dict(pt=13,kleur=ORANJE,vet=True,mid=True))]))
      elif r[0]=='K': uit.append((None,[(n,r[1],dict(pt=10,kleur=BLAUW,vet=True,vul=LICHT))]))
      else: uit.append(r)
    s.tabel(breed,uit)
  def door(s):
    p=s.d.add_paragraph();p.paragraph_format.line_spacing=Pt(1);p.add_run().add_break(WD_BREAK.COLUMN)
  def buiten(s,datum):
    P=9.7;v=lambda k,n:(None,[(n,VAK[k][0],dict(pt=P))]);g=dict(pt=P,kleur=GRIJS,vet=True)
    s.paneel([('T','Tegenbieden'),('K','Informatiedoublet plus speciale antwoorden'),v('infodbl',1),('K','Gewoon volgbod'),v('volgbod',1),('K','1SA-volgbod: Raptor'),v('raptor',1),('K','Tweekleurenvolgbiedingen'),v('tweekleuren',1),('K','Tegen 1SA-opening'),v('sterk1sa',1),v('zwak1sa',1)],[87]);s.door()
    B=[14,10,21,21,21];rij=lambda a,b:(None,[(3,a,dict(pt=P)),(2,b,dict(pt=P))])
    s.paneel([('T','Tegenbieden (vervolg)'),('K','Tegen reële zwakke 2-opening'),v('zwak2',5),('K','Tegen Multi 2♦'),v('multi',5),('K','Tegen preëmptieve 3-opening'),v('drie',5),('T','Tegenspelen'),('K','Uitkomstprincipes'),
      rij('Tegen troef en tegen SA','1e / 3e / 5e'),rij('In partners kleur, later voorspelen','Idem'),rij('Overig uitkomen',VAK['uitkomst'][0]),
      ('K','Signalen'),(None,[(2,'Tegen',g),(1,'Partner speelt voor',g),(1,'Leider of blinde speelt voor',g),(1,'Bij niet bekennen',g)]),
      (None,[(2,'Troef en SA',dict(pt=P,vet=True)),(2,'Distributie, 1e / 3e / 5e\n'+VAK['signaal'][0],dict(pt=P)),(1,VAK['bekennen'][0],dict(pt=P))]),
      ('K','Bijzondere signalen'),rij('Verdeling later','☒ Huidig\n☐ Oorspronkelijk'),rij('Kleurvoorkeurmethode','Lavinthal')],B);s.door()
    C=[14,16,57];w=lambda a,b,h=None:(h,[(2,a,g),(1,b,dict(pt=P))]);o=lambda a,k:(None,[(1,a,dict(pt=P,vet=True)),(2,VAK[k][0],dict(pt=P))])
    s.paneel([('T','Systeemkaart'),(None,[(2,'Lidnummer',g),(1,'Naam',g)])]+[(7,[(2,a,dict(pt=P)),(1,b,dict(pt=P,vet=True))]) for a,b in s.spelers]+[w('Uitkomend voor',s.voor,7),w('Versiedatum',datum),
      ('K','Algemene aanpak en stijl'),v('stijl',3),('K','Biedingen waarop de tegenpartij bedacht moet zijn'),o('2♣','let2k'),o('2♦','let2r'),o('2♥/2♠','let2h'),o('3SA','let3s'),
      ('K','Speciale antwoorden en competitieve biedingen'),v('speciaal',3),('K','Speciale doubletten en redoubletten'),v('dbls',3),w('Psychs','☐ Nooit  ☒ Zelden  ☐ Regelmatig'),
      ('K','Afkortingen'),(None,[(3,AFK,dict(pt=P))])],C)
  def binnen(s,datum):
    P=8.2;B=[13,11,12,17,43,80,61,48];k=dict(pt=9,kleur=BLAUW,vet=True,vul=LICHT,mid=True);x=lambda n,t,**o:(n,VAK[t][0],{'pt':P,**o});m=dict(pt=P,mid=True);leeg=lambda n=1:(n,'',{'samen':0,'pt':P})
    kop=lambda b,kunst,lang,kracht:[(1,b,dict(pt=10.5,vet=True,mid=True)),(1,'☒' if kunst else '☐',{**m,'pt':9}),(1,lang,m),(1,kracht,m)]
    R=[(6,[(8,'Openingen en vervolg',dict(pt=11.5,kleur=ORANJE,vet=True,mid=True))]),
      (None,[(1,'Ope-\nning',k),(1,'Kunst-\nmatig',{**k,'pt':7.5}),(1,'Min. lengte',{**k,'pt':7.5}),(1,'Punten',k),(1,'Omschrijving',k),(1,'Antwoorden',k),(1,'Verder bieden',k),(1,'Na tussenbod',k)])]
    a=lambda *r:R.append((None,list(r)))
    a(*kop('1♣',1,'2 krt.','10-19'),x(1,'1k-om'),x(1,'1k-an'),x(1,'1l-ve',samen=1),x(1,'1l-tb',samen=1))
    a(*kop('1♦',0,'4 krt.','10-19'),x(1,'1r-om'),x(1,'1r-an'),leeg(),leeg())
    a(*kop('1♥',0,'5 krt.','10-19'),x(1,'1h-om'),x(1,'1h-an'),x(1,'1m-ve',samen=1),x(1,'1m-tb',samen=1))
    a(*kop('1♠',0,'5 krt.','10-19'),x(1,'1s-om'),x(1,'1s-an'),leeg(),leeg())
    a(*kop('1SA',0,'','14-17'),x(1,'1sa-om'),x(1,'1sa-an'),x(1,'1sa-ve'),x(1,'1sa-tb'))
    a(*kop('2♣',1,'♥/♠','6-10\nof sterk'),x(1,'2k-om'),x(1,'2k-an'),x(2,'2k-ve'))
    a(*kop('2♦',1,'♥/♠','9-11\nof sterk'),x(1,'2r-om'),x(1,'2r-an'),x(2,'2r-ve'))
    a(*kop('2♥',0,'5 krt.','6-11\nKW 10-11'),x(1,'2h-om'),x(1,'2h-an'),x(2,'2h-ve'))
    a(*kop('2♠',0,'5 krt.','6-11\nKW 10-11'),x(1,'2s-om'),x(1,'2s-an'),x(2,'2s-ve'))
    a(*kop('2SA',0,'','20-22'),x(1,'2sa-om'),x(1,'2sa-an'),x(2,'2sa-ve'))
    a(*kop('3♣/♦',0,'6/7 krt.','5-9'),x(2,'3l'),(2,'Slembieden',dict(pt=9,kleur=BLAUW,vet=True,vul=LICHT)))
    a(*kop('3♥/♠',0,'7 krt.','5-9'),x(2,'3m'),x(2,'slem',samen=1))
    for b,l,v in(('3SA','7 krt.','3sa'),('4♣/♦','8 krt.','4l'),('4♥/♠','7 krt.','4m'),('5♣/♦','9 krt.','5l')): a(*kop(b,0,l,''),x(2,v),leeg(2))
    s.tabel(B,R)
    p=s.d.add_paragraph();p.paragraph_format.line_spacing=Pt(7);Maker.run(None,p._p,f'Ons Biedboek, vijfkaart hoog met Multi, stand van {datum}. Indeling naar de systeemkaart van de Nederlandse Bridge Bond.',kleur=GRIJS,pt=6)

# --- de ingevulde kaart: versleuteld in de hoofdmap, alleen te openen met het geheim uit een persoonlijke link (toegang.js)
def sleutel(geheim): return AESGCM(hashlib.sha256(('biedboek-kaart|'+geheim).encode()).digest())
def op_slot(geheim,soort,inhoud): iv=os.urandom(12);return iv+sleutel(geheim).encrypt(iv,inhoud,('kaart.'+soort).encode())
def van_slot(geheim,soort,b): return sleutel(geheim).decrypt(b[:12],b[12:],('kaart.'+soort).encode())
def lees_spelers(pad):
  l=[tuple(map(str.strip,r.split('|'))) for r in open(pad) if '|' in r]
  return [r for r in l if r[0]!='voor'],next((r[1] for r in l if r[0]=='voor'),'')
def merk(*extra): return hashlib.sha256((repr((sorted(VAK.items()),*extra))+open('kaart.py').read()).encode()).hexdigest()[:16]
def maak(m,spelers=(),voor=''):
  """geeft {'docx':inhoud,'pdf':inhoud}"""
  office=os.environ.get('SOFFICE') or shutil.which('soffice') or shutil.which('libreoffice')
  if not office: raise SystemExit('Geen LibreOffice gevonden. Zet het pad in de variabele SOFFICE.')
  nu=datetime.now(ZoneInfo('Europe/Amsterdam'));datum=f'{nu.day}-{nu.month}-{nu.year}'
  with tempfile.TemporaryDirectory() as d:
    p=d+'/systeemkaart';Kaart(datum,m,spelers,voor).d.save(p+'.docx')
    subprocess.run([office,'-env:UserInstallation=file://'+d+'/u','--headless','--convert-to','pdf','--outdir',d,p+'.docx'],check=True,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL,timeout=180)
    n=len(PdfReader(p+'.pdf').pages)
    if n!=2: raise SystemExit(f'de systeemkaart past niet meer op twee kanten ({n}); kort een vak in')
    return {x:open(f'{p}.{x}','rb').read() for x in('docx','pdf')}
def gelijk(b,m): return Document(io.BytesIO(b)).core_properties.identifier==m

if __name__=='__main__':
  nakijken();forceer='-f' in sys.argv;m=merk()
  if not forceer and all(os.path.exists(f'{UIT}.{x}') for x in('docx','pdf')) and gelijk(open(UIT+'.docx','rb').read(),m): print('systeemkaart is nog gelijk');nieuw=False
  else:
    leeg=maak(m);nieuw=True
  # eerst de ingevulde kaart, zodat de twee nooit uit elkaar lopen
  G,L=os.environ.get('GEHEIM',PRIVE+'toegang/geheim.txt'),os.environ.get('SPELERS',PRIVE+'systeemkaart/spelers.txt')
  if os.path.exists(G) and os.path.exists(L):
    geheim=open(G).read().strip();sp=lees_spelers(L);me=merk(sp)
    try: vol=gelijk(van_slot(geheim,'docx',open(UIT+'.docx.slot','rb').read()),me)
    except Exception: vol=False
    if vol and not forceer: print('ingevulde systeemkaart is nog gelijk')
    else:
      for x,b in maak(me,*sp).items(): open(f'{UIT}.{x}.slot','wb').write(op_slot(geheim,x,b))
      print('ingevulde systeemkaart op slot gezet')
  elif nieuw: raise SystemExit('De systeemkaart is veranderd, maar het geheim of de spelerslijst ontbreekt. Zet de paden in GEHEIM en SPELERS; anders blijft de ingevulde kaart achter.')
  if nieuw:
    for x,b in leeg.items(): open(f'{UIT}.{x}','wb').write(b)
    print('systeemkaart.docx en systeemkaart.pdf, twee kanten')
