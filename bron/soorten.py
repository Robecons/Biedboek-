# Soorten vragen per onderwerp: de regels op het scherm "Indeling per niveau", waar de beheerder zelf aangeeft hoe moeilijk iets is.
# Per onderwerp: (id, omschrijving, biedverloop, juiste bod). De eerste regel die past geldt. Bij vragen met een eigen kop staat die, of het soort vraag, in plaats van het biedverloop.
# Een vijfde deel is het begin van de uitleg bij de vraag, voor handen die alleen daaraan te herkennen zijn.
# Een lege omschrijving hoort bij de regel met dezelfde id. 'elders': deze vragen staan ook bij een ander onderwerp en worden daar ingedeeld.
# Verander de id's niet: daar hangen de keuzes aan. bundel.py zet het resultaat in bundels.json en stopt als een vraag nergens past.
import re
K='[♣♦♥♠]';L='[♣♦]';M='[♥♠]';A='.*'
S={
'open1':[('laag','Openen met 1♣ of 1♦','laag',A),('hoog','Openen met 1♥ of 1♠','hoog',A),('zesvier','Een zeskaart ♥ of ♠ met een vierkaart in de andere: 2♦ of 1 in je zeskaart','zesvier',A)],
'regel20':[('open','De regel van 20 klopt: openen','open',A),('niet','De regel van 20 klopt net niet: passen of een zwakke 2','niet',A)],
'open1sa':[('sa','Openen met 1SA','sa',A),('net','Net geen 1SA: wat open je dan?','net',A)],
'open2sa':[('sa','Openen met 2SA','sa',A),('net','18 of 19 punten, maar geen 2SA','net',A)],
'open3':[('open','Openen met 3♣, 3♦, 3♥ of 3♠','open',A),('niet','Een zevenkaart ♥ of ♠, maar kwetsbaar te weinig slagen: passen','niet',A)],
'passen':[('pas','Te weinig punten om te openen','pas',A),('kwets','Zwakke hand met ♥ of ♠, maar kwetsbaar','kwets',A)],
'naop':[('pas','Zij openen 1 in een kleur en je past','pas',A),('dbl','Zij openen 1 in een kleur en je doubleert','dbl',A),('volg','Zij openen 1 in een kleur en je volgt','volg',A),('licht','Volgen met een vijfkaart en 6-10 punten','licht',A),('spring','Springen met een zeskaart en een zwakke hand','spring',A),('kwets','Een vijfkaart, maar kwetsbaar te zwak om te volgen','kwets',A),('sadbl','Doubleren met 16-17 punten en een evenwichtige hand','sadbl',A),('raptor','Partner volgt met 1SA (Raptor) en je hebt 13 of meer punten','raptor',A)],
'nazwak1':[('pas','Passen op hun zwakke 1SA','pas',A),('dbl','Hun zwakke 1SA doubleren','dbl',A),('volg','Volgen op hun zwakke 1SA met een vijfkaart','volg',A),('kwets','Een vijfkaart na hun zwakke 1SA, maar kwetsbaar te weinig punten: passen','kwets',A)],
'nazwak2':[('pas','Passen op hun zwakke 2♦, 2♥ of 2♠','pas',A),('dbl','Hun zwakke 2♦, 2♥ of 2♠ doubleren met een sterke hand','dbl',A),('volg','Na hun zwakke 2♦ of 2♥: ♥ of ♠ volgen, of springen','volg',A)],
'navolg2':[('sa','Openaar biedt 1SA na hun 1♠','sa',A),('dbl','Supportdoublet na hun 2♣, 2♦ of 2♥','dbl',A),('zes','Supportdoublet met ook een zeskaart ♣','zes',A)],
'grens2':[('volg','Wij openen, zij volgen: net genoeg punten voor je bod','volg',A),('sa','Zij volgen op onze 1SA: 15 punten is de manche','sa',A)],
'navolg3':[('dbl','Eerst doubleren met 12-15 punten en een eigen vijfkaart','dbl',A),('kleur','Direct je eigen kleur met 8-11 punten','kleur',A)],
'antwpas':[('pas','Te weinig punten om partner te antwoorden','pas',A),('net','Net genoeg punten om partner te antwoorden','net',A),('spr','Na 1♠: sprong naar 3♥ met een zeskaart ♥','spr',A),('vier','Met 4-4 in ♥ en ♠ eerst 1♥','vier',A),('licht','Na 1♣: 1♦ met 6-10 punten','licht',A),('sa','Na 1♣: 2SA met 11-12 punten','sa',A),('zes','Een lange kleur: gewoon bieden of springen','zes',A)],
'walsh2':[('hoog','Na 1♣ met minder dan 12 punten: ♥ of ♠ gaat voor langere ♦','hoog',A),('ruiten','Na 1♣ met 12 of meer punten: eerst de langere ♦','ruiten',A),('vijfvijf','Met 5-5 in ♥ en een lage kleur eerst 1♥','vijfvijf',A)],
'her2':[('steun','Openaar steunt ♥ of ♠: naar 2, 3 of 4','steun',A),('eigen','Openaar herhaalt zijn zeskaart ♣ of ♦: naar 2 of 3','eigen',A),('sa','Openaar biedt 1SA of 2SA','sa',A),('tweede','Openaar biedt een tweede kleur','tweede',A),('tel','Openaar steunt partners 1♥ of 1♠, met korte kleuren erbij geteld','tel',A),('ruit','Openaar na 1♣ - 1♦ en na 1♦ - 2♣','ruit',A),('drie','Na 1♦ - 1♥: steunen met een driekaart en een singleton, of je zeskaart ♦','drie',A),('later','Na 1♥ - 1♠ met 15 of meer punten: eerst je eigen kleur, ♠ steunen komt later','later',A)],
'na1sa2':[('pas','Passen op openaars 1SA met maar een vierkaart','pas',A),('kleur','Na openaars 1SA je vijfkaart herhalen','kleur',A),('eensa','Na openaars 1♠: 1SA met 6-10 punten','eensa',A),('steun','Na openaars 1♠ steunen met een vierkaart','steun',A),('uitn','Na openaars 2SA: passen of 3SA','uitn',A)],
'grens':[('sa','Na onze 1SA of 2SA, met punten op de rand','sa',A),('twee','Na onze 2♣, 2♦, 2♥ of 2♠: 14 of 15 punten','twee',A),('ruit','Openaar na 1♦ - 2♣, met punten op de rand','ruit',A),('kwets','Een zeskaart ♣ of ♦ met 6-7 punten: kwetsbaar of niet','kwets',A),('slem','Na 2SA: ga je zelf naar slem of niet?','slem',A)],
'steunhw':[('twee','Partners 1♥ of 1♠ steunen naar 2, met korte kleuren erbij geteld','twee',A),('vier','Partners 1♥ of 1♠ steunen naar 4, met korte kleuren en extra troeven erbij geteld','vier',A),('drie','Een zwakke hand met een vierkaart mee: naar 2 of naar 3','drie',A),('groot','Steun met 20 of meer punten: eerst 2♣ of 2♦','groot',A)],
'tel4':[('laag','Partners 1♣ of 1♦ verhogen, met korte kleuren erbij geteld','laag',A),('sa','Na Stayman of een transfer: passen, uitnodigen of de manche','sa',A),('sprong','Openaar springt naar 3♥ of 3♠: passen of de manche','sprong',A),('hun','Openaar nadat partner hun kleur biedt als uitnodiging','hun',A)],
'na1sa4':[('kleur','Je bood 1SA en openaar biedt een tweede kleur','kleur',A),('sa','Je bood 1SA en openaar biedt 2SA','sa',A),('mee','Je hebt een vierkaart mee in openaars tweede kleur: uitnodigen','mee',A)],
'na1lsa':[('een','Na 1♣ of 1♦ - 1SA: passen of 2SA','een',A),('zes','Na 1♣ of 1♦ - 1SA: je zeskaart herhalen, naar 2 of 3','zes',A),('rev','Na 1♣ of 1♦ - 1SA: een hogere tweede kleur met 16-19 punten','rev',A),('twee','Na 1♣ of 1♦ - 2SA: passen of 3SA','twee',A),('na1s','Je bood 1♠ en partner biedt 1SA: passen of uitnodigen','na1s',A),('lang','Je bood 1♠ en partner biedt 1SA: je zeskaart ♣ of ♦ herhalen','lang',A)],
'na2laag':[('zes','Openaar herhaalt 2♣ of 2♦: je slechte zeskaart ♥ of ♠ herhalen','zes',A),('pas','Openaar herhaalt 2♣ of 2♦: passen','pas',A),('sa','Openaar herhaalt 2♣ of 2♦: 2SA of 3SA','sa',A),('openaar','Je herhaalde 2♣ of 2♦ en partner nodigt uit met 2SA','openaar',A)],
'na2hoog':[('openaar','Partner sprong naar 2♥ of 2♠: passen, uitnodigen of de manche','openaar',A),('partner','Je sprong naar 2♥ of 2♠ en openaar nodigt uit','partner',A)],
'na1hsa':[('pas','Openaar past met 12-13 punten','pas',A),('kleur','Openaar herhaalt zijn zeskaart: naar 2 of 3','kleur',A),('sa','Openaar biedt 2SA met 18-19 punten','sa',A),('tweede','Openaar biedt na 1SA een tweede kleur, met of zonder sprong','tweede',A)],
'tr2sa':[('aan','Na 2SA - 3♥: gewoon 3♠ bieden','aan',A),('spr','Na 2SA - 3♥: springen naar 4♠','spr',A)],
'zwakpas':[('klaver','Je opende zwak 2♣ en partner kiest 2♥ of 2♠','klaver',A),('hoog','Partner opent zwak 2♥ of 2♠ en je hebt geen steun','hoog',A)],
'stayman':[('vraag','Na 1SA: met welke hand bied je 2♣?','1SA',A),('openaar','Openaar antwoordt op 2♣','1SA > 2♣',A),('verder','Antwoorder gaat verder na 2♦, 2♥ of 2♠',f'1SA > 2♣ > 2{K}',A),('slot','Openaar beslist na de uitnodiging','1SA > 2♣ > 2.*',A)],
'jacoby':[('vraag','Na 1SA: transfer naar ♥ of ♠','1SA',A),('dbl','Transfer nadat zij 1SA doubleren',r'1SA > \(dbl\)',A),('openaar','Openaar voert de transfer uit of springt','1SA > 2.',A),('verder','Antwoorder na de transfer: passen, uitnodigen of manche','1SA > 2. > 2.',A),('vraag2','Na 2SA: transfer naar ♥ of ♠','2SA',A),('openaar2','Na 2SA: openaar voert de transfer uit of springt','2SA > 3.',A)],
'minor':[('vraag','Na 1SA: transfer naar ♣ of ♦','1SA',A),('dbl','Transfer naar ♣ of ♦ nadat zij 1SA doubleren',r'1SA > \(dbl\)',A),('openaar','Openaar laat zien of er goede steun is voor ♣ of ♦','1SA > 2.*',A)],
'niemeijer':[('vraag','Na 1SA: met welke hand bied je 3♣?','1SA',A),('dbl','Na 1SA en hun doublet: met welke hand bied je 3♣?',r'1SA > \(dbl\)',A),('openaar','Openaar antwoordt op 3♣','[12]SA > 3♣',A),('verder','Antwoorder gaat verder na 3♦','[12]SA > 3♣ > 3♦',A),('vraag2','Na 2SA: met welke hand bied je 3♣?','2SA',A)],
'sa2':[('hoog','Eerste antwoord op 2SA: vragen naar ♥ en ♠, ze tonen, of gewoon SA','2SA','3[♣♦♥]|3SA|pas'),('hoogslem','Na 2SA: 6-kaart met sleminteresse, 4♣, 4♦ of 4♥','2SA','4.'),('laagvraag','Na 2SA: 3♠ met een zwakke hand en een lange ♣ of ♦','2SA','3♠','0-4 pt'),('laagvraagslem','Na 2SA: 3♠ met een lange ♣ en sleminteresse','2SA','3♠'),('laagslem','Na 2SA - 3♠ - 4♣: met 4♥ sleminteresse tonen','2SA > 3♠ > 4♣','4♥'),('laagverder','Na 2SA - 3♠ - 4♣: passen of corrigeren','2SA > 3♠ > 4♣','pas|4♦'),('laagrkc','Openaar antwoordt op 4SA met ♣ als troef','2SA > 3♠ > 4♣ > 4SA',A),('niemeijer','Openaar antwoordt op 3♣ (Niemeijer)','2SA > 3♣',A),('niemeijerna','Antwoorder na 3♣ - 3♦','2SA > 3♣ > 3♦',A),('transfer','Openaar na de transfer 3♦','2SA > 3♦',A)],
'tweehoog':[('vraag','Na 1SA: 3♦ of 3♥ met een tweekleurenhand','1SA',A),('verder','Na 1SA - 3♦ of 3♥: je tweede kleur laten zien','1SA > 3.*',A)],
'gewoon1sa':[('manche','Na 1SA: passen of 3SA','1SA','pas|3SA'),('elders','','1SA','4SA|6SA'),('dbl','Passen of 3SA nadat zij 1SA doubleren',r'1SA > \(dbl\)',A),('elders','','1SA > 4SA',A)],
'kwant':[('vraag','Na 1SA: 3SA, 4SA of 6SA?','1SA',A),('openaar','Openaar na 4SA: passen of 6SA','1SA > 4SA',A)],
'walsh':[('antwoord','Na 1♣: antwoord je 1♦, 1♥ of 1♠?','1♣',A),('dbl','Na 1♣ en hun doublet: 1♦, 1♥ of 1♠?',r'1♣ > \(dbl\)',A)],
'inverted':[('antwoord','Na 1♣ of 1♦: partners kleur sterk of zwak verhogen','1.',A),('dbl','Na 1♣ of 1♦ en hun doublet: sterk of zwak verhogen',r'1. > \(dbl\)',A)],
'invertedna':[('openaar','Openaar na 1♣ - 2♣ of 1♦ - 2♦','1. > 2.',A)],
'nasteun':[('antwoorder','Antwoorder telt opnieuw: passen, uitnodigen of manche',f'1{L} > 1{M} > 2{M}',A),('openaar','Openaar telt opnieuw na 3♥ of 3♠',f'1{L} > 1{M} > 2{M} > 3{M}',A)],
'naopen':[('na1ruit','Openaar na 1♣ - 1♦ (Walsh)','1♣ > 1♦',A),('na2klaver','Openaar na 1♦ - 2♣','1♦ > 2♣',A),('steun','Na 1♥ of 1♠: partner steunen','1. > 1♥','[234]♥'),('steun','','1. > 1♠','[234]♠'),('sa','Na 1♥ of 1♠: SA bieden',f'1. > 1{M}','.SA'),('kleur','Na 1♥ of 1♠: eigen kleur of tweede kleur',f'1. > 1{M}',A)],
'gewoonlaag':[('sa','1SA, 2SA of 3SA na 1♣ of 1♦',f'1{L}','.SA'),('kleur','Een kleur bieden na 1♣ of 1♦, ook met een sprong',f'1{L}',A),('dbl','Na 1♣ of 1♦ en hun doublet: SA of een kleur bieden',r'1. > \(dbl\)',A)],
'major':[('steun','Na 1♥ of 1♠: partners kleur verhogen naar 2, 3 of 4',f'1{M}',A),('dbl','Na 1♥ of 1♠ en hun doublet: partners kleur verhogen',r'1. > \(dbl\)',A)],
'trial':[('openaar','Openaar na 1♥ - 2♥ of 1♠ - 2♠: passen, trial bid of manche','(1♥ > 2♥|1♠ > 2♠)',A),('na2sa','Partner beslist na 2SA','1. > 2. > 2SA',A),('nakleur','Partner beslist na een trial bid in een kleur','1. > 2. > ..',A)],
'relay':[('antwoord','Na 1♥ of 1♠: met welke hand bied je 2♣ of 2♦?',f'1{M}',A),('dbl','Na 1♥ of 1♠ en hun doublet: met welke hand bied je 2♣ of 2♦?',r'1. > \(dbl\)',A)],
'gewoonhoog':[('sa','1SA, 2SA of 3SA na 1♥ of 1♠',f'1{M}','.SA'),('kleur','Een nieuwe kleur na 1♥ of 1♠, ook met een sprong',f'1{M}',A),('dbl','Na 1♥ of 1♠ en hun doublet: SA of een nieuwe kleur bieden',r'1. > \(dbl\)',A)],
'na1s':[('steun','Openaar steunt ♠: 2♠, 3♠ of 4♠',A,'.♠'),('tweede','Openaar biedt een tweede kleur, met of zonder sprong',A,'.[♣♦]'),('rest','Openaar zonder steun of tweede kleur: 1SA, 2♥ of 3♥',A,A)],
'twoway':[('vraag','Antwoorder na 1SA: 2♣, 2♦ of je eigen kleur',f'1{L} > 1{M} > 1SA',A),('na2klaver','Antwoorder na 2♣ - 2♦',f'1{L} > 1{M} > 1SA > 2♣ > 2♦',A),('openaar','Openaar antwoordt op 2♦',f'1{L} > 1{M} > 1SA > 2♦',A),('na2ruit','Antwoorder na 2♦ - 2SA',f'1{L} > 1{M} > 1SA > 2♦ > 2SA',A)],
'checkback2':[('openaar','Openaar antwoordt op 3♣ na 2SA',A,A)],
'vierde':[('punten','Hoeveel punten beloof je met de vierde kleur?','Hoeveel punten.*',A),('openaar','Openaar antwoordt op de vierde kleur','Wat antwoord.*',A)],
'tweeklaver':[('open','Wanneer open je 2♣?','','2♣'),('antwoord','Antwoorden op 2♣','2♣',A),('tussen','Antwoorden op 2♣ nadat zij 2♦ volgen',r'2♣ > \(2♦\)',A),('na2sa','Openaar na 2♣ - 2SA','2♣ > 2SA',A),('na2ruit','Openaar na 2♣ - 2♦','2♣ > 2♦',A)],
'multi':[('open','Wanneer open je 2♦?','','2♦'),('antwoord','Antwoorden op 2♦','2♦',A),('na2h','Openaar na 2♦ - 2♥','2♦ > 2♥',A),('na2s','Openaar na 2♦ - 2♠, met herwaarderen','2♦ > 2♠',A),('na2sa','Openaar na 2♦ - 2SA','2♦ > 2SA',A)],
'strict':[('open','Wanneer open je 2♥ of 2♠?','',A),('antwoord','Antwoorden op 2♥ en 2♠','2.',A),('na2sa','Openaar na 2♥ of 2♠ en de vraag 2SA','2. > 2SA',A)],
'gewoonopen':[('open','Toch 1♥, 1♠ of 3♥ openen','','[13].'),('pas','Passen in plaats van openen','','pas')],
'negatief':[('dbl','Doubleren na hun volgbod op 1♣ of 1♦',A,'dbl'),('kleur','Een eigen kleur bieden na hun volgbod op 1♣ of 1♦',A,A)],
'sa1volg':[('sa','1SA na hun volgbod op 1♣ of 1♦',A,A)],
'steunlaag':[('steun','2 of 3 in partners ♣ of ♦ na hun volgbod',A,A)],
'support':[('kleur','Openaar na 1♥ en hun 1♠: doublet, steun of iets anders',r'.*\(1♠\)',A),('dbl','Openaar na hun doublet: redoublet of steun',r'.*\(dbl\)',A)],
'leb1sa':[('na2klaver','Eerste bod na 1SA - (2♣)',r'1SA > \(2♣\)',A),('nahoger','Eerste bod na 1SA - (2♦), (2♥) of (2♠)',r'1SA > \(2.\)',A),('verder','Na 1SA, hun volgbod, 2SA en 3♣: vertellen wat je hebt',r'1SA > \(2.\) > 2SA > 3♣',A)],
'leb1k':[('oplaag','Eerste bod na 1♣ of 1♦ en hun zwakke 2',f'1{L} > '+r'\(2.\)',A),('ophoog','Eerste bod na 1♥ en hun zwakke 2♠',r'1♥ > \(2.\)',A),('verder','Na hun zwakke 2, onze 2SA en 3♣: vertellen wat je hebt',r'1. > \(2.\) > 2SA > 3♣',A)],
'na1hoog':[('steun','Na hun volgbod: partners ♥ of ♠ verhogen',r'1♥ > .*','.♥'),('steun','',r'1♠ > .*','.♠'),('cue','Na hun volgbod: hun kleur bieden als uitnodiging',r'.*\(1♠\)','2♠'),('cue','',r'.*\(2♣\)','3♣'),('cue','',r'.*\(2♦\)','3♦'),('cue','',r'.*\(2♥\)','3♥'),('dbl','Na hun volgbod: doubleren',A,'dbl'),('sa','Na hun volgbod: SA bieden',A,'.SA'),('pas','Na hun volgbod: passen',A,'pas'),('kleur','Na hun volgbod: een nieuwe kleur bieden',A,A)],
'na1sa':[('dbl','Na hun 1SA: passen of doubleren voor straf',A,'pas|dbl'),('kleur','Na hun 1SA: een eigen kleur bieden',A,A)],
'openaar':[('pas','Openaar past of biedt 1SA, met of zonder dekking',A,'pas|1SA'),('dbl','Openaar doubleert hun volgbod',A,'dbl'),('kleur','Openaar biedt een kleur of 2SA',A,A)],
'heropen':[('pas','Openaar past, biedt 1SA of redoubleert',A,'pas|1SA|rdbl'),('kleur','Openaar biedt een kleur',A,A)],
'infodbl':[('dbl','Wanneer doubleer je hun opening?',r'\(1.\)',A),('antwoord','Partner antwoordt op het doublet',r'\(1.\) > dbl',A),('steun','Partner nadat zij hun kleur steunen',r'\(1.\) > dbl > .*',A)],
'raptor':[('bied','Wanneer bied je 1SA als Raptor?',r'\(1.\)',A),('antwoord','Partner antwoordt op Raptor',r'\(1.\) > 1SA',A)],
'tweekleuren':[('cue','Met een tweekleurenhand hun kleur bieden',A,'2.'),('sa','Met een tweekleurenhand 2SA bieden',A,'2SA')],
'gewoonvolg':[('laag','Een kleur volgen op 1-niveau',A,'1.'),('hoog','Een kleur volgen op 2-niveau',A,'2.')],
'navolg':[('antwoord','Partner na ons volgbod: passen, steunen, nieuwe kleur of cuebid',A,A)],
'landy':[('bied','Welk bod na hun sterke 1SA?',r'\(1SA sterk\)',A),('na2klaver','Partner na onze 2♣ (♥ en ♠)',r'.* > 2♣',A),('na2ruit','Partner na onze 2♦ (een lange ♥ of ♠)',r'.* > 2♦',A),('nahoog','Partner na onze 2♥ of 2♠ (Muiderberg)',r'.* > 2[♥♠]',A),('na2sa','Partner na onze 2SA (♣ en ♦)',r'.* > 2SA',A)],
'zwak2':[('dbl','Hun zwakke 2 doubleren',r'\([^)]*\)','dbl'),('vijfvijf','4♣, 4♦ of 4♥ met een 5-5 (Wereldconventie)',r'\(2♠\)','4[♣♦♥]'),('vijfvijf','',r'\(2♥\)','4[♣♦♥]'),('vijfvijf','',r'\(2♦ zwak\)','4[♣♦]'),('kleur','Een eigen kleur of SA op hun zwakke 2',r'\([^)]*\)',A),('nadbl','Partner antwoordt op ons doublet',r'\([^)]*\) > dbl',A),('lebensohl','Na ons doublet, 2SA en 3♣: vertellen wat je hebt',r'.* > dbl > 2SA > 3♣',A),('navolg','Partner na ons volgbod 2♥ of 2♠',r'\([^)]*\) > 2.',A)],
'tegenmulti':[('dbl','Na hun 2♦ Multi: passen of doubleren',A,'pas|dbl'),('kleur','Na hun 2♦ Multi: een eigen kleur of 2SA bieden',A,A)],
'controles':[('bied','Welke kleur bied je om een controle te tonen?',A,A)],
'slemzone':[('zone','Manche, klein slem of groot slem, op basis van jullie punten',A,A)],
'rkc':[('antwoord','Antwoord op 4SA: hoeveel keycards?',r'4SA \(troef\)',A)],
'dopi':[('ropi','Zij doubleren 4SA (ROPI)','.*doubleert.*',A),('dopi','Zij bieden iets over 4SA (DOPI)',A,A)],
'vrouw':[('vraag','Met welk bod vraag je naar de troefvrouw?','vrouw vragen',A),('antwoord','Antwoorden of je de troefvrouw hebt, en welke heer erbij','troefvrouw',A)],
'heren':[('vraag','Met welk bod vraag je naar heren?','heren vragen',A),('antwoord','Antwoorden hoeveel heren je hebt','heren',A)],
'azen':[('antwoord','Antwoord op 4SA in SA: hoeveel azen?',r'4SA \(in SA\)',A)],
}
# Per onderwerp in één zin waar het over gaat, voor wie de naam niets zegt. Staat onder de naam op hetzelfde scherm. Alleen wat al in de afspraken staat (conv.py, gen.py).
WAT={
'open1':'Je opent 1 in een kleur met 12 of meer punten. 1♥ en 1♠ beloven een vijfkaart, 1♦ een vierkaart, 1♣ kan al met twee kaarten.',
'regel20':'Met minder dan 12 punten tel je je punten op bij de lengte van je twee langste kleuren. Is dat 20 of meer, dan open je.',
'open1sa':'1SA is een evenwichtige hand met 14-17 pt.',
'open2sa':'2SA is een evenwichtige hand met 20-22 pt., soms met 19.',
'open3':'Met een lange kleur en een zwakke hand maak je het de tegenpartij lastig.',
'passen':'Niet elke hand is een opening. Wanneer pas je als eerste?',
'naop':'Zij openen 1♣, 1♦, 1♥ of 1♠. Volgen doe je met een vijfkaart, doubleren met steun voor alle andere kleuren of met een sterke hand.',
'nazwak1':'Na een zwakke 1SA van hen doubleer je vanaf 14 punten. Met een vijfkaart en 8-15 pt. volg je, kwetsbaar met 10-15 pt.',
'nazwak2':'Zij openen zwak 2♦, 2♥ of 2♠. Met een goede ♥ of ♠ volg je. Een doublet belooft steun voor de andere kleuren of een sterke hand.',
'navolg2':'Je opende, partner bood ♥ of ♠ en zij volgen. Met precies drie kaarten steun doubleer je.',
'grens2':'Partner opende en zij volgen. Je hebt precies genoeg punten voor een bod, of net te weinig.',
'navolg3':'Partner opende 1♥ of 1♠ en zij volgen op 2-niveau. Je punten bepalen of je meteen je eigen kleur biedt.',
'antwpas':'Een antwoord op 1 in een kleur vraagt minstens 6 punten. Met minder pas je, tenzij je steun hebt.',
'walsh2':'Na 1♣ bied je met minder dan 12 punten eerst een vierkaart ♥ of ♠, ook als je ♦ langer zijn.',
'her2':'Je opende 1 in een kleur en partner bood 1♥ of 1♠. Met je tweede bod vertel je hoe sterk je bent.',
'na1sa2':'Openaar biedt 1♠ of 1SA na jouw antwoord. Pas je, bied je SA of steun je?',
'grens':'Je punten liggen precies op de rand van een afspraak. Bied je nog net wel of net niet hoger?',
'steunhw':'Partner opent 1♥ of 1♠ en je hebt steun. Je telt korte kleuren en extra troeven meteen mee.',
'tel4':'Er is een fit gevonden. Korte kleuren en extra troeven tellen meteen mee, ook in ♣ en ♦, na 1SA en als zij tussenbieden.',
'na1sa4':'Partner opende, jij bood 1SA en openaar biedt nog een keer. Pas je of ga je door?',
'na1lsa':'Je opende 1♣ of 1♦ en partner biedt SA. Je punten en je verdeling bepalen je volgende bod.',
'na2laag':'Openaar herhaalt zijn ♣ of ♦. Wat doe je met je punten of je zeskaart, en wat doet openaar na 2SA?',
'na2hoog':'Na 1♣ of 1♦ springt partner naar 2♥ of 2♠ met een zeskaart en 6-10 punten. Ga je naar de manche?',
'na1hsa':'Je opende 1♥ of 1♠ en partner bood 1SA. Met je tweede bod vertel je hoe sterk je bent.',
'tr2sa':'Partner biedt 3♥ na jouw 2SA en heeft dus minstens vijf ♠.',
'zwakpas':'Een zwakke opening hoeft niet verder. Wanneer is 2♥ of 2♠ hoog genoeg?',
'stayman':'Na 1SA vraagt 2♣ of openaar een vierkaart ♥ of ♠ heeft.',
'jacoby':'Met een vijfkaart ♥ of ♠ bied je de kleur eronder, zodat openaar jouw kleur biedt.',
'minor':'Na 1SA zijn 2♠ en 2SA transfers: je bent zwak en hebt een lange ♣ of ♦.',
'niemeijer':'3♣ na onze SA-opening: je vraagt naar een vier- of vijfkaart ♥ of ♠ en wilt de manche spelen.',
'sa2':'Partner opent 2SA met 20-22 pt. Wat antwoord je, en hoe gaat het verder?',
'tweehoog':'Na 1SA toon je met 3♦ of 3♥ twee kleuren en genoeg punten voor de manche.',
'gewoon1sa':'Partner opent 1SA en je hebt niets bijzonders te vertellen.',
'kwant':'Direct na 1SA vraagt 4SA geen azen. Het is een uitnodiging voor 6SA.',
'walsh':'Na 1♣ bied je een vierkaart ♥ of ♠ meestal eerder dan ♦.',
'inverted':'Na 1♣ of 1♦ is verhogen naar 2 sterk (11-12 pt.) en naar 3 zwak (0-5 pt.).',
'invertedna':'Partner verhoogde 1♣ of 1♦ sterk naar 2. Openaar vertelt meer.',
'nasteun':'Openaar steunde jouw ♥ of ♠. Je telt je punten opnieuw, met extra voor korte kleuren en voor elke troef boven de acht.',
'naopen':'Je opende 1♣ of 1♦ en partner antwoordde. Wat is je tweede bod?',
'gewoonlaag':'Partner opent 1♣ of 1♦. Je antwoordt met SA of een kleur, zonder conventie.',
'major':'Partner opent 1♥ of 1♠ en je hebt steun. Hoe hoog verhoog je?',
'trial':'Na 1♥ - 2♥ of 1♠ - 2♠: is de manche haalbaar? Een trial bid vraagt partner om hulp.',
'relay':'Na 1♥ of 1♠ zijn 2♣ en 2♦ een vraag, meestal met een sterkere hand.',
'gewoonhoog':'Partner opent 1♥ of 1♠ en je hebt geen steun.',
'na1s':'Je opende 1♥ en partner zegt 1♠. Wat is je tweede bod?',
'twoway':'Na bijvoorbeeld 1♣ - 1♥ - 1SA zijn 2♣ en 2♦ vragen, geen echte kleuren. 2♣ is 11-12 pt., 2♦ is 13 of meer.',
'checkback2':'Openaar biedt 2SA als tweede bod. Met 3♣ vraagt partner naar steun voor ♥ of ♠.',
'vierde':'Er zijn drie kleuren geboden. De vierde kleur is dan een vraag, geen echte kleur.',
'tweeklaver':'Onze 2♣ is zwak met ♥ en ♠, of juist een sterke hand.',
'multi':'Onze 2♦ is een zwakke hand met een zeskaart ♥ of ♠, of een sterke hand.',
'strict':'Onze 2♥ en 2♠ zijn zwak, meestal met een vijfkaart.',
'gewoonopen':'Handen die op een 2-opening lijken, maar waarmee je iets anders doet.',
'negatief':'Wij openen 1♣ of 1♦ en zij volgen. Een doublet belooft dan ♥ of ♠, het is niet voor straf.',
'sa1volg':'Wij openen 1♣ of 1♦, zij volgen en jij biedt 1SA.',
'steunlaag':'Wij openen 1♣ of 1♦, zij volgen en jij hebt steun voor partner.',
'support':'Je opende, partner bood ♥ of ♠ en zij komen ertussen. Met een doublet toon je precies drie kaarten steun.',
'leb1sa':'Zij volgen op onze 1SA. Met 2SA als tussenstap houd je zwakke en sterke handen uit elkaar.',
'leb1k':'Zij volgen zwak op 2-niveau na onze opening van 1. Ook hier is 2SA een tussenstap.',
'na1hoog':'Wij openen 1♥ of 1♠ en zij bieden een kleur. Wat doet partner?',
'na1sa':'Wij openen 1 in een kleur en zij bieden 1SA. Wat doet partner?',
'openaar':'Je opende 1♣ of 1♦, partner antwoordde en zij volgen. Wat is je tweede bod?',
'heropen':'Je opende, daarna twee passen en een doublet van hen. Wat doe jij nu?',
'infodbl':'Zij openen 1 in een kleur. Met een doublet vraag je partner een kleur te kiezen.',
'raptor':'Zij openen en jij volgt 1SA: een vierkaart ♥ of ♠ met een langere ♣ of ♦.',
'tweekleuren':'Zij openen en jij toont in één bod twee lange kleuren.',
'gewoonvolg':'Zij openen en jij biedt gewoon je eigen lange kleur.',
'navolg':'Zij openden, partner volgde met een kleur. Wat doe jij?',
'landy':'Zij openen een sterke 1SA. Elk bod van ons vertelt welke kleuren we hebben.',
'zwak2':'Zij openen zwak 2♦, 2♥ of 2♠. Wat doen wij?',
'tegenmulti':'Zij openen 2♦ Multi. Je weet nog niet of ze ♥ of ♠ hebben.',
'controles':'Troef staat vast en slem lonkt. Je laat zien in welke kleur je een aas, heer of korte kleur hebt.',
'slemzone':'Je telt jullie punten samen op. Stop je in de manche of ga je naar slem?',
'rkc':'4SA vraagt naar keycards: de vier azen en de troefheer.',
'vrouw':'Na het antwoord op 4SA vraag je of partner ook de troefvrouw heeft.',
'dopi':'Partner vraagt met 4SA naar keycards en zij komen ertussen. DOPI is na een bod, ROPI na een doublet.',
'azen':'Jullie spelen SA. 4SA vraagt dan naar azen.',
'heren':'Jullie spelen SA. Na het antwoord op 4SA vraag je hoeveel heren partner heeft.',
}
# Bij deze soorten is het eerste voorbeeld op het scherm een vraag met deze uitleg, omdat de eerste vraag een uitzondering is
TYPISCH={'stayman-vraag':'Een vierkaart hoog en 8-9','naopen-steun':'Je telt','strict-open':'5 krt','na1sa-dbl':'11-12 pt.','support-kleur':'Precies 3 krt','invertedna-openaar':'Wel een'}
# Het niveau per soort, goedgekeurd door de gebruiker op 28 december 2026: 1 Basis, 2 Gevorderd, 3 Expert. Een vervolgbod of een doublet van hen maakt een soort niet vanzelf moeilijker.
# Pas dit alleen aan als de gebruiker dat vraagt. Een nieuwe soort moet hier ook staan, anders stopt bundel.py.
NIVEAU={i.split(':')[0]+'-'+k:n for n,t in {
1:'''stayman:vraag,openaar jacoby:vraag,dbl,openaar,vraag2,openaar2 minor:vraag,dbl niemeijer:vraag,dbl,openaar,vraag2
 sa2:hoog,laagvraag,laagverder,niemeijer,transfer gewoon1sa:manche,dbl walsh:antwoord,dbl naopen:na2klaver,steun,sa,kleur gewoonlaag:sa,kleur,dbl
 major:steun,dbl gewoonhoog:sa,kleur,dbl na1s:steun,tweede,rest vierde:punten tweeklaver:open,antwoord,na2ruit multi:open,antwoord,na2h
 strict:open,antwoord gewoonopen:pas negatief:dbl,kleur sa1volg:sa steunlaag:steun support:kleur,dbl na1hoog:steun,dbl,sa,pas,kleur na1sa:dbl,kleur
 openaar:pas,kleur heropen:kleur infodbl:dbl,antwoord raptor:bied tweekleuren:cue,sa gewoonvolg:laag,hoog landy:bied,na2sa zwak2:dbl,kleur
 rkc:antwoord azen:antwoord open1:laag,hoog,zesvier regel20:open,niet open1sa:sa,net open2sa:sa,net open3:open,niet passen:pas,kwets
 antwpas:pas,net,spr,vier,licht,sa,zes walsh2:hoog,ruiten her2:steun,eigen,sa,tweede,tel,drie,later na1sa2:pas,kleur,eensa,steun,uitn steunhw:twee,vier,drie tel4:sprong grens:sa,twee,ruit,kwets na1sa4:kleur,sa,mee na1lsa:een,zes,rev,twee,na1s,lang na2laag:pas,sa,openaar,zes na2hoog:openaar,partner na1hsa:pas,kleur,sa,tweede tr2sa:aan,spr zwakpas:klaver,hoog
 naop:pas,dbl,volg,licht,spring,kwets,sadbl nazwak1:pas,dbl,volg,kwets nazwak2:pas,dbl,volg navolg2:sa,dbl navolg3:dbl,kleur grens2:volg''',
2:'''stayman:verder,slot jacoby:verder minor:openaar niemeijer:verder sa2:laagrkc,niemeijerna,laagvraagslem tweehoog:vraag,verder kwant:vraag,openaar
 inverted:antwoord,dbl invertedna:openaar nasteun:antwoorder,openaar naopen:na1ruit trial:openaar,na2sa,nakleur relay:antwoord,dbl
 twoway:vraag,na2klaver,openaar,na2ruit checkback2:openaar vierde:openaar tweeklaver:tussen,na2sa multi:na2s,na2sa strict:na2sa gewoonopen:open
 leb1sa:na2klaver,nahoger,verder leb1k:oplaag,ophoog,verder na1hoog:cue openaar:dbl heropen:pas infodbl:steun raptor:antwoord navolg:antwoord
 landy:na2klaver,na2ruit,nahoog zwak2:nadbl,lebensohl,navolg tegenmulti:dbl,kleur her2:ruit walsh2:vijfvijf steunhw:groot tel4:laag,sa,hun navolg2:zes grens2:sa naop:raptor controles:bied slemzone:zone vrouw:vraag heren:vraag,antwoord''',
3:'''grens:slem sa2:hoogslem,laagslem zwak2:vijfvijf vrouw:antwoord dopi:ropi,dopi''',
}.items() for i in t.split() for k in i.split(':')[1].split(',')}
# Geeft (1) per soort [id, omschrijving, aantal vragen, niveau, plaats van twee voorbeelden in de vragenlijst] en (2) per vraag een teken: het nummer van de soort
# n: hoe lastig een vraag is vergeleken met de rest van het onderwerp (niveaus() in bundel.py). Alleen om een gewoon voorbeeld te kiezen.
def soorten(ow,q,n):
  R=S.get(ow,[]);g={};bij=[]
  for i,(v,m) in enumerate(zip(q,n)):
    kop=v.get('kop') or '';waar=v['so'] if 'so' in v else v['na'] if v['na'] or not kop else v['vl'] if v.get('vl') in('vrouw vragen','troefvrouw','heren vragen','heren') else v['tekst'] if ow=='dopi' else kop
    k=next((r[0] for r in R if re.fullmatch(r[2],waar) and re.fullmatch(r[3],v['bod']) and (len(r)<5 or (v.get('waarom') or '').startswith(r[4]))),None)
    assert k,('soorten.py: geen soort voor',ow,waar,v['bod'])
    bij.append(k)
    if k!='elders': g.setdefault(k,[]).append((int(m),i,v))
  uit=[]
  for k in dict.fromkeys(r[0] for r in R if r[0]!='elders'):
    l=g.get(k);assert l,('soorten.py: geen vragen bij',ow,k)
    c=[sum(x[0]==j for x in l) for j in(1,2,3)];e=[(i,v) for m,i,v in l if m==1+c.index(max(c))];assert ow+'-'+k in NIVEAU,('soorten.py: geen niveau voor',ow,k);ty=TYPISCH.get(ow+'-'+k,'');e.sort(key=lambda x:not (x[1].get('waarom') or '').startswith(ty));a=e[0][1];assert (a.get('waarom') or '').startswith(ty),('soorten.py: geen typisch voorbeeld',ow,k)
    # Het tweede voorbeeld liefst met een ander bod, en als het kan na een ander biedverloop
    e2=sorted(e[1:],key=lambda x:(x[1]['bod']==a['bod'],x[1]['na']==a['na']))[:1]
    uit.append([ow+'-'+k,next(r[1] for r in R if r[0]==k and r[1]),len(l),NIVEAU[ow+'-'+k],[i for i,_ in e[:1]+e2]])
  volg=[x[0][len(ow)+1:] for x in uit];assert len(volg)<36
  return uit,''.join('-' if k=='elders' else '0123456789abcdefghijklmnopqrstuvwxyz'[volg.index(k)] for k in bij)
