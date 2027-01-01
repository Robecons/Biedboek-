import json,re
B=json.load(open('biedsysteem.json'));K={(r['na'],r['bod']) for r in B}
P=dict(A=4,H=3,V=2,B=1);C=[]
def c(id,groep,naam,kort,uitleg,stap,vb=()):
  st=[]
  for s in stap:
    s,_,ti=s.partition(' || ')
    na,_,b=s.partition(' :: '); bs=b.split() if b else []
    for x in bs: assert (na,x) in K,(id,na,x)
    assert any(k[0]==na for k in K),(id,na); st.append({**({'na':na,'bod':bs} if bs else {'na':na}),**({'titel':ti} if ti else {})})
  ex=[]
  for v in vb:
    na,hand,bod,pt,vorm,why=v[:6]; h=hand.split(); assert len(h)==4
    h=['' if x=='-' else x for x in h]; n=[len(x) for x in h]
    assert sum(n)==13,(id,hand,n); assert all(len(set(x))==len(x) and set(x)<=set('AHVBT98765432') for x in h),(id,hand)
    p=sum(P.get(k,0) for x in h for k in x); assert p==pt,(id,hand,p,pt)
    assert ''.join(map(str,n))==vorm,(id,hand,n,vorm); assert (na,bod) in K,(id,na,bod)
    e={'na':na,'h':h,'bod':bod,'waarom':why}
    if len(v)>6: e['bij']=v[6]
    ex.append(e)
  C.append({'id':id,'groep':groep,'naam':naam,'kort':kort,'uitleg':uitleg,'stap':st,'vb':ex})
G='Na onze SA-opening'
c('stayman',G,'Stayman','Zoeken naar een 4-4 fit in ♥ of ♠.','Met een 4-4 fit in ♥ of ♠ speelt de manche vaak beter dan 3SA. Daarom vraag je eerst of openaar een hoge kleur heeft.\n\nJullie gebruiken 2♣ ook als omweg om te inviteren, omdat een directe 2SA de transfer voor ♦ is. Daardoor weet openaar na 2♣ nog niet zeker of je een vierkaart hoog hebt.\n\nGarbage Stayman is de noodrem: met een zwakke 4-4-4-1 met een singleton ♣ speel je liever een kleur dan 1SA.\n\nMet 5-4 in ♥ en ♠ begin je t/m 9 pt. ook met 2♣. Na 2♦ bied je dan je vijfkaart: 2♥/2♠ met 0-7 pt., 3♥/3♠ met 8-9 pt. Vanaf 10 pt. bied je direct 3♦ (5 krt. ♥) of 3♥ (5 krt. ♠).\n\nHeeft openaar een vierkaart in jouw kleur, dan tel je opnieuw: korte kleuren tellen mee. Met 8-9 pt. nodig je uit met 3♥ of 3♠, vanaf 10 pt. bied je de manche.',
 ['1SA :: 2♣','1SA > 2♣','1SA > 2♣ > 2♦','1SA > 2♣ > 2♥'],[
 ('1SA','HV74 A6 8532 974','2♣',9,'4243','9 pt. met 4 krt. ♠: Stayman, op zoek naar een fit.'),
 ('1SA','H74 A62 V853 T97','2♣',9,'3343','9 pt. zonder vierkaart hoog: inviteren via 2♣, daarna 2SA.'),
 ('1SA','V874 B963 T852 7','2♣',3,'4441','Zwakke 4441: Garbage Stayman. Na 2♦, 2♥ of 2♠ pas je.'),
 ('1SA > 2♣ > 2♥','HV74 A6 8532 974','2♠',9,'4243','Geen fit in ♥, wel 4 krt. ♠ en 8-9 pt.: 2♠ is inviterend.'),
 ('1SA > 2♣ > 2♥','V85 HB74 H63 974','3♥',9,'3433','Fit in ♥ en 8-9 pt.: inviteren.'),
 ('1SA','HB974 AV63 85 72','3♥',10,'5422','5 krt. ♠ en 4 krt. ♥ met 10 pt.: 3♥. Na 3♠ van openaar bied je 3SA.'),
 ('1SA > 2♣ > 2♦','HB974 A863 85 72','3♠',8,'5422','5 krt. ♠, 4 krt. ♥ en 8-9 pt.: inviteren in je vijfkaart.'),
 ('1SA > 2♣ > 2♦','V93 HB74 H82 974','2SA',9,'3433','Geen fit gevonden, 8-9 pt.: inviteren.')])
c('jacoby',G,'Jacoby-transfer','Met een 5-kaart hoog laat je openaar jouw kleur bieden.','Je biedt de kleur onder je eigen kleur en laat openaar jouw kleur bieden. Zo wordt de sterke hand leider en blijven zijn honneurs verborgen. Je krijgt bovendien een extra beurt om je kracht te vertellen.\n\nMet een vijfkaart zijn 2SA (8-9 pt.) en 3SA (10-15 pt.) gewone punten. Met een zeskaart staat de fit vast: korte kleuren tellen dan mee. Met 8-9 pt. nodig je uit met 3♥ of 3♠, vanaf 10 pt. bied je 4♥ of 4♠.',
 ['1SA :: 2♦ 2♥','1SA > 2♦','1SA > 2♦ > 2♥','2SA :: 3♦ 3♥'],[
 ('1SA','84 V9752 B63 853','2♦',3,'2533','5 krt. ♥: transfer, ook met een zwakke hand. Daarna pas je op 2♥.'),
 ('1SA > 2♥ > 2♠','AB964 85 HV3 T72','3SA',10,'5233','10 pt. en precies 5 krt. ♠.'),
 ('1SA > 2♦ > 2♥','A5 HB8642 V73 95','4♥',10,'2632','6 krt. ♥ en 10+ pt.: openaar heeft minstens 2 kaarten, dus de fit is zeker.'),
 ('2SA','HB963 85 V742 T3','3♥',6,'5242','Na 2SA toont 3♥ een 5 krt. ♠.')])
c('minor',G,'Transfer naar ♣ en ♦','Zwakke hand met een lange lage kleur.','Met een zwakke hand en een lange lage kleur maak je in die kleur vaak meer slagen dan in 1SA. Openaar vertelt meteen of hij goede steun heeft. Dan kan 3SA soms een kansrijke gok zijn, omdat jouw lange kleur meteen loopt.',
 ['1SA :: 2♠ 2SA','1SA > 2♠','1SA > 2SA'],[
 ('1SA','85 973 62 HB9754','2♠',4,'2326','6 krt. ♣ en 0-7 pt.'),
 ('1SA','94 B63 HT9752 83','2SA',4,'2362','6 krt. ♦ en 0-7 pt.'),
 ('1SA > 2♠','AB5 HV42 A83 V76','2SA',16,'3433','Jij bent openaar: 3 krt. ♣ met de vrouw, dus je toont steun.')])
c('niemeijer',G,'Niemeijer','Sterk vragen naar 4- én 5-kaarten hoog.','Je hebt genoeg voor de manche en zoekt de beste. Anders dan bij Stayman hoor je ook meteen of openaar een vijfkaart hoog heeft.\n\nNa 3♦ bied je de hoge kleur die je níet hebt. Zo wordt openaar leider in de fit.\n\nMet 5-4 in ♥ en ♠ gebruik je Niemeijer niet: dan bied je 3♦ of 3♥.',
 ['1SA :: 3♣','1SA > 3♣','1SA > 3♣ > 3♦','2SA :: 3♣'],[
 ('1SA','HV74 A6 V853 B97','3♣',12,'4243','10+ pt. en een vierkaart hoog: Niemeijer, geen Stayman.'),
 ('1SA > 3♣','A5 HVB72 AB3 985','3♥',15,'2533','Jij bent openaar met een 5 krt. ♥.'),
 ('1SA > 3♣','HV84 A73 AB3 H85','3♦',17,'4333','Jij bent openaar: geen 5 krt., wel een 4 krt. hoog.'),
 ('1SA > 3♣ > 3♦','AB72 H5 V864 H93','3♥',13,'4243','Je hebt 4 krt. ♠, dus je biedt 3♥. Dit is de omgekeerde stap.')])
c('sa2',G,'Na onze 2SA-opening','Weinig ruimte, dus elk bod telt.','Openaar heeft 20-22 pt. Let op: direct 3SA is niet gewoon om te spelen, maar toont 5 krt. ♠ en 4 krt. ♥. Met een vlakke hand ga je via 3♣ naar 3SA.\n\nMet een 6-kaart en sleminteresse (vanaf 8 pt.) gebruik je een transfer: 4♣ toont ♦, 4♦ toont ♥ en 4♥ toont ♠. Met ♣ begin je met 3♠. Dat bod heeft twee betekenissen: 0-4 pt. met een 6-kaart ♣ of ♦, of 8+ pt. met een 6-kaart ♣. Openaar biedt verplicht 4♣ en daarna betekent 4♥: 6-kaart ♣ met sleminteresse. Dat zegt niets over ♥. Openaar biedt 5♣ met een minimum; met een maximum vraagt hij azen met 4SA of biedt hij 6♣. Die 4♥ kan vanaf 8 pt. Met 0-4 pt. pas je op 4♣, of je biedt 4♦ als dat je kleur is. Met 5-7 pt. en een 6-kaart ♣ of ♦ bied je geen 3♠, maar ga je via 3♣ naar 3SA. Wil je zelf al naar slem, dan bied je na 4♣ 4SA: RKC 0314 met ♣ als troef.\n\nMet een 6-kaart ♥ of ♠ en 8+ pt. bied je dus altijd 4♦ of 4♥, en niet 3♦ of 3♥.',
 ['2SA','2SA > 3♣','2SA > 3♣ > 3♦','2SA > 3♠','2SA > 3♠ > 4♣','2SA > 3♠ > 4♣ > 4SA'],[
 ('2SA','84 632 B5 VT9742','3♠',3,'2326','Zwak met lange ♣: na 4♣ van openaar pas je.'),
 ('2SA','H75 V63 B862 B97','3♣',7,'3343','Vlakke hand: via 3♣ naar 3SA.'),
 ('2SA','HB974 V863 85 T2','3SA',6,'5422','Precies 5 krt. ♠ en 4 krt. ♥.'),
 ('2SA','84 AHT964 V73 52','4♦',9,'2632','6 krt. ♥ en 8+ pt.: sleminteresse. 4♦ is de transfer voor ♥.')])
G='Na onze opening van 1 in een kleur'
c('inverted',G,'Inverted minors','Steun in ♣ of ♦: laag is sterk, hoog is zwak.','Na 1♣ of 1♦ is de enkele verhoging 11-12 pt. en de sprong naar 3 juist 0-5 pt. Beide ontkennen een vierkaart hoog. Je telt meteen opnieuw: korte kleuren en extra troeven tellen mee. Na een doublet blijft dit gelden, na een ander tussenbod niet. Volgen zij op 1-niveau, dan is de enkele verhoging gewoon 6-10 pt. en de sprong 11-12 pt.',
 ['1♣ :: 2♣ 3♣ 1SA','1♣ > 2♣','1♦ :: 2♦ 3♦','1♦ > 2♦'],[
 ('1♣','854 A73 H6 HB984','2♣',11,'3325','11 pt. plus 1 voor je doubleton is 12 pt., met 5 krt. ♣ en geen vierkaart hoog.'),
 ('1♦','943 863 HT865 97','3♦',3,'3352','Zwak met lange steun, ook na het bijtellen van je doubleton en extra troef: maak het de tegenpartij lastig.'),
 ('1♣ > 2♣','AB42 HT3 V85 H96','2SA',13,'4333','Jij bent openaar: gebalanceerd minimum met beide hoge kleuren gedekt.'),
 ('1♦ > 2♦','7 AB5 AVT874 T93','3♠',11,'1363','Jij bent openaar. 11 pt. plus 2 voor je singleton en 2 voor je extra troeven is 15 pt.: splinter in ♠.')])
c('walsh',G,'Walsh','Na 1♣ gaat een vierkaart hoog voor ruiten.','Met minder dan manchekracht sla je ♦ over en bied je meteen je vierkaart hoog. Met 4-4 in ♥ en ♠ is dat altijd 1♥. 1♦ is daardoor óf een zwakkere hand zonder hoge kleur, óf een mancheforcing hand.\n\nNa 1♦ heeft partner dus meestal geen vierkaart hoog. Daarom toont openaar met 1♥ of 1♠ een sterke hand: 16-19 pt. met minstens een 5-kaart ♣. Met 12-13 pt. en een vlakke hand biedt hij 1SA, ook met een vierkaart hoog.',
 ['1♣ :: 1♦ 1♥ 1♠','1♣ > 1♦'],[
 ('1♣','AB74 85 HV963 72','1♠',10,'4252','Je ruiten zijn langer, maar onder 12 pt. gaat de hoge kleur voor.'),
 ('1♣','B52 84 HV863 T72','1♦',6,'3253','Geen vierkaart hoog en 6-11 pt.'),
 ('1♣','AB74 8 AHV63 T72','1♦',14,'4153','Mancheforcing met 5 krt. ♦ en 4 krt. ♠: eerst 1♦, later ♠.'),
 ('1♣ > 1♦','AH74 8 V53 HT962','2♣',12,'4135','Jij bent openaar: 5 krt. ♣ met een singleton en 11-15 pt. 1♠ zou 16-19 pt. zijn.')])
c('major',G,'Major-verhogingen en trial bids','Steun in ♥ of ♠ en onderzoek naar de manche.','Heb je steun, dan staat de fit vast en tel je meteen extra punten: een doubleton 1 pt. (HV, HB of VB 0), een singleton 2 pt. (met een kale H of V 0, met een kale B 1), een renonce 3 pt. en elke troef boven de acht samen 1 pt. Partner opent 1♥ met minstens 5 krt., dus met 4 krt. ♥ heb je één troef extra.\n\nMet die punten steun je zo:\n• 6-10 pt.: 2♥\n• 11-12 pt.: eerst 2♣ of 2♦, daarna 3♥\n• 13-15 pt.: 4♥\n• 16-19 pt.: eerst 2♣ of 2♦, daarna 4♥\n• 20 pt. of meer: eerst 2♣ of 2♦, daarna 4SA om azen te vragen\n3♥ is 0-5 pt. met 4 krt. steun. Ook daarbij tellen korte kleuren en extra troeven mee.\n\nNa 2♥ telt openaar net zo. Hij past t/m 13 pt. en biedt 3♥ met 14 pt. Met 15-17 pt. vraagt hij met een trial bid of partner aan de goede kant zit. Heeft hij in meer kleuren hulp nodig, dan biedt hij de langste, en bij gelijke lengte het laagste bod. Vanaf 18 pt. biedt hij meteen 4♥. Na 2SA biedt partner 3♥ met 6-8 pt. en 4♥ vanaf 9 pt. Biedt hij een kleur, dan vraagt hij om hulp in die kleur. Voorbeeld in ♥; in ♠ werkt het hetzelfde.\n\nPartner kijkt dan naar zijn verliezers in die kleur. Met hooguit één verliezer biedt hij de manche. Met twee verliezers tellen zijn punten: vanaf 9 pt. biedt hij de manche, met 6-8 pt. niet.\n\nZo tel je verliezers in een kleur:\n• Drie kaarten of meer: kijk naar de hoogste drie. Elke aas, heer of vrouw die je mist, is een verliezer. HB2 heeft er twee, HV2 een.\n• Twee kaarten: alleen aas en heer tellen. H2 heeft een verliezer, 72 twee.\n• Singleton: een verliezer, behalve een kale aas.\n• Renonce: geen verliezer.\n\nNa een gewoon volgbod gelden dezelfde verhogingen. Met steun en 11-12 pt. bied je dan de kleur van de tegenstander, bijvoorbeeld 1♥ - (1♠) - 2♠. Openaar biedt dan 3♥ met 12-13 pt. en 4♥ vanaf 14 pt.',
 ['1♥ :: 2♥ 3♥ 4♥','1♥ > 2♥','1♥ > 2♥ > 3♣','1♥ > 2♥ > 2SA'],[
 ('1♥','84 H973 A852 964','2♥',7,'2443','7 pt. plus 1 voor je doubleton en 1 voor je vierde troef is 9 pt.: 2♥.'),
 ('1♠','V9752 8 B974 T63','3♠',3,'5143','0-5 pt. met 4+ krt. steun: preëmptief.'),
 ('1♥ > 2♥','5 AHB84 AH3 T972','3♣',15,'1534','Jij bent openaar en hebt hulp nodig in ♣: long suit trial.'),
 ('1♥ > 2♥ > 3♣','A84 V973 8652 H5','4♥',9,'3442','Hooguit één verliezer in ♣: de manche.'),
 ('1♠ > 2♠ > 3♥','A763 HB2 92 T876','4♠',8,'4324','Twee verliezers in ♥, maar met de doubleton ♦ en je vierde troef tel je 10 pt.: een maximum.')])
c('relay',G,'2♣/2♦-relay na 1♥/1♠','Eén bod voor verschillende sterkere handen.','Vanaf 10 pt. begin je met 2♣ of 2♦. In de basis vraagt dat naar de andere hoge kleur. Met je volgende bod maak je duidelijk welke hand je hebt. Heb je steun voor partners kleur, dan tel je je punten na herwaardering: met 11-12 pt. bied je daarna 3 in zijn kleur, met 16-19 pt. 4. Vanaf 20 pt. vraag je azen met 4SA.',
 ['1♥ :: 2♣ 2♦','1♥ > 2♣','1♠ :: 2♣ 2♦'],[
 ('1♥','HV74 85 A6 HB963','2♣',13,'4225','4 krt. ♠ en lange ♣: relay, op zoek naar de ♠-fit.'),
 ('1♠','V73 A52 HB86 V92','2♦',12,'3343','Steun in ♠ en 11-12 pt.: eerst 2♦, later 3♠.'),
 ('1♠','HB73 A52 HB86 92','4♠',12,'4342','12 pt. plus 1 voor je doubleton en 1 voor je vierde troef is 14 pt.: meteen 4♠.')])
c('twoway',G,'Two-way checkback','Na 1SA van openaar alsnog een 5-3 fit vinden.','Openaar begint met 1♣ of 1♦, bijbieder biedt 1♥ of 1♠ en openaar zegt 1SA (12-13 pt.). Bijbieder heeft een 5 krt. of langer. Hij wil weten of er toch een fit is, of hij wil een tweede lange kleur laten zien.\n\nDaarvoor heeft bijbieder twee kunstmatige biedingen. Ze zeggen niets over ♣ of ♦, alleen hoe sterk hij is:\n• 2♣ = 11-12 pt. Openaar biedt altijd 2♦. Dat is alleen een tussenstap; daarna beschrijft bijbieder zijn hand.\n• 2♦ = 13 pt. of meer. De manche wordt zeker geboden. Openaar vertelt meteen of hij 3 krt. in de kleur van bijbieder heeft.\n\nMet 6-10 pt. gebruik je geen van beide: je biedt gewoon 2 in je vijfkaart en openaar past.\n\nVoorbeeld: bijbieder heeft 11 pt. en zes hartens. Het gaat dan 1♣ - 1♥ - 1SA - 2♣ - 2♦ - 2♥. Openaar mag nu passen of 4♥ bieden.\n\nHieronder staat alles voor 1♣ - 1♥ - 1SA. Na 1♦ of met ♠ werkt het hetzelfde.',
 ['1♣ > 1♥ > 1SA :: 2♥ 2♣ 2♦ || Stap 1: bijbieder vertelt hoe sterk hij is','1♣ > 1♥ > 1SA > 2♣ || Met 11-12 pt.: openaar biedt altijd 2♦','1♣ > 1♥ > 1SA > 2♣ > 2♦ || Daarna beschrijft bijbieder zijn hand','1♣ > 1♥ > 1SA > 2♦ || Met 13+ pt.: openaar vertelt of hij 3 krt. ♥ heeft','1♣ > 1♥ > 1SA > 2♦ > 2SA || Openaar heeft geen 3 krt. ♥: bijbieder kiest'],[
 ('1♣ > 1♥ > 1SA','84 HB974 B63 V52','2♥',7,'2533','5 krt. ♥ en 7 pt.: gewoon 2♥, om te spelen.'),
 ('1♣ > 1♥ > 1SA','A4 HV973 HB5 962','2♦',13,'2533','5 krt. ♥ en 13 pt.: mancheforcing vragen naar 3 krt. steun.'),
 ('1♦ > 1♠ > 1SA','AB9742 H5 V63 B4','2♣',11,'6232','6 krt. ♠ en 11 pt.: inviterend, via 2♣.'),
 ('1♦ > 1♠ > 1SA > 2♣ > 2♦','AB9742 H5 V63 B4','2♠',11,'6232','Nu toon je de 6-kaart en 11-12 pt.'),
 ('1♣ > 1♥ > 1SA > 2♦','V84 A62 V73 HB85','2♥',12,'3334','Jij bent openaar en hebt 3 krt. ♥.')])
c('checkback2',G,'Checkback na 2SA','Na 2SA van openaar is 3♣ een vraag.','Openaar toont met 2SA 18-19 pt. Je biedt 3♣ om te horen of hij een 3-kaart steun heeft in jouw hoge kleur. Openaar toont eerst een driekaart steun, daarna pas een vierkaart ♥.',
 ['1♣ > 1♠ > 2SA','1♣ > 1♠ > 2SA > 3♣','1♣ > 1♥ > 2SA > 3♣'],[('1♣ > 1♠ > 2SA > 3♣','A74 AHB5 H63 A98','3♠',19,'3433','Jij bent openaar: 3 krt. ♠ gaat voor de 4 krt. ♥.'),('1♣ > 1♠ > 2SA','HB963 A5 9742 83','3♣',8,'5242','5 krt. ♠: vraag of openaar er 3 heeft.')])
c('vierde',G,'Vierde kleur forcing','De laatste kleur bieden is een vraag, geen kleur.','Zijn er drie kleuren geboden, dan vraagt de vierde kleur in de eerste plaats om dekking voor SA.',['4e kleur'])
G='Onze zwakke en sterke openingen'
c('tweeklaver',G,'2♣: zwak hoog of sterk','Zwak met beide hoge kleuren, of juist een sterke hand.','Meestal heeft openaar 6-10 pt. met ♥ en ♠. Partner kiest een kleur, of vraagt met 2SA vanaf 15 pt. Heeft partner geen voorkeur, dan biedt hij 2♦. De zwakke hand noemt daarna zijn langste hoge kleur, en met 4-4 altijd 2♥. Biedt openaar daarna zelf hoger door, dan heeft hij de sterke variant.',
 [' :: 2♣','2♣','2♣ > 2♦ :: 2♥ 2♠','2♣ > 2SA'],[
 ('2♣ > 2♦','HV84 B963 72 A84','2♥',10,'4423','Jij bent openaar: met 4-4 altijd 2♥.'),
 ('','HB74 V9853 B6 82','2♣',7,'4522','4 krt. ♠, 5 krt. ♥ en 6-10 pt.'),
 ('2♣','A5 982 HT74 B963','2♥',8,'2344','Voorkeur voor ♥, met 3 kaarten.'),
 ('2♣ > 2SA','AB74 HB63 85 942','3SA',9,'4423','Jij bent openaar: 4/4 hoog met 9-10 pt.'),
 ('2♣','AH5 HV2 A974 V86','2SA',18,'3343','15+ pt.: vraag naar verdeling en kracht.')])
c('multi',G,'2♦ Multi','Zwakke zeskaart hoog, of een sterke hand.','Openaar heeft meestal 9-11 pt. met een 6-kaart ♥ of ♠. Partner weet niet welke en biedt 2♥; openaar past of corrigeert. Biedt partner 2♠ en heb je ♥, dan bied je altijd 4♥. Partner heeft 3 krt. ♥, dus je telt je korte kleuren mee en 1 pt. voor de negende troef. Daarmee kom je altijd op minstens 12 pt.\n\nWat bied je op 2♦?\n• 2♥: t/m 11 pt., of t/m 14 pt. zonder steun in ♥\n• 2♠: 12-14 pt. met minstens 3 krt. ♥\n• 2SA: vanaf 15 pt.',
 [' :: 2♦','2♦','2♦ > 2♥','2♦ > 2♠','2♦ > 2SA'],[
 ('2♦ > 2♠','97 AHBT42 T63 V9','4♥',10,'2632','Jij bent openaar met ♥. 10 pt. plus 2 voor je twee doubletons en 1 voor je zesde harten is 13 pt.: 4♥.'),
 ('2♦ > 2♠','85 HVT963 A74 92','4♥',9,'2632','Jij bent openaar met ♥. 9 pt. plus 2 voor je twee doubletons en 1 voor je zesde harten is 12 pt.: ook 4♥.'),
 ('2♦ > 2♠','9 AHBT42 T63 V93','4♥',10,'1633','10 pt. plus 2 voor je singleton en 1 voor je zesde harten is 13 pt.: 4♥.'),
 ('','HVT963 85 A74 92','2♦',9,'6232','6 krt. ♠ en 9-11 pt.: Multi.'),
 ('2♦','A74 85 HV93 B762','2♥',10,'3244','Geen 3 krt. ♥ en minder dan 15 pt.: vraag welke hoge kleur het is.'),
 ('2♦','84 HV5 AB93 V1062'.replace('10','T'),'2♠',12,'2344','12 pt. met 3 krt. ♥: 2♠. Heeft partner ♥, dan is de manche kansrijk.'),
 ('2♦ > 2♥','HVT963 85 A74 92','2♠',9,'6232','Jij bent openaar: je kleur is ♠, dus je corrigeert.')])
c('strict',G,'Zwakke 2♥/2♠','2♥ of 2♠ met weinig punten en meestal een vijfkaart.','Een preëmptieve opening met een 5-kaart hoog. Niet kwetsbaar mag het ook met een 6-kaart en 6-8 pt.; kwetsbaar is het altijd een 5-kaart met 10-11 pt. Verhogen is ook preëmptief. Alleen 2SA is een sterke vraag.',
 [' :: 2♥ 2♠','2♥','2♥ > 2SA'],[
 ('','V4 HB975 T863 72','2♥',6,'2542','Niet kwetsbaar: 5 krt. ♥ en 6-11 pt.'),
 ('2♥','A4 H83 AV95 HV92','2SA',18,'2344','15+ pt.: vraag naar kracht en verdeling.'),
 ('2♥ > 2SA','V84 HB975 T63 72','3♦',6,'3532','Jij bent openaar: minimum met 3 krt. ♠ ernaast.')])
G='Zij bieden tussen'
c('negatief',G,'Negatief doublet','Doublet toont de hoge kleur die nog niet geboden is.','Biedt de tegenpartij tussen, dan is jouw doublet niet voor straf. Het belooft een vierkaart in een niet-geboden hoge kleur. Na 1♥ - (1♠) en 1♠ - (2♥) toont het juist 4 krt. ♣ en 4 krt. ♦.',
 ['1♣ > (1♦)','1♣ > (1♥)','1♦ > (1♠)'],[
 ('1♣ > (1♥)','HB74 85 A963 T82','dbl',8,'4243','4 krt. ♠ en 6+ pt.'),
 ('1♣ > (1♥)','HB974 85 A96 T82','1♠',8,'5233','Met een 5 krt. bied je 1♠.'),
 ('1♣ > (1♦)','85 HV74 963 AB52','dbl',10,'2434','4 krt. ♥: doublet. 1♥ zou een 5 krt. beloven.'),
 ('1♦ > (1♠)','84 HV73 B52 V964','dbl',8,'2434','4 krt. ♥ en 6+ pt.')])
c('support',G,'Supportdoublet','Openaar toont precies een driekaart steun.','Partner heeft 1♥ of 1♠ geboden en de tegenpartij komt ertussen. Met doublet vertel je dat je 3 kaarten in zijn kleur hebt. Na een doublet doe je dat met redoublet. Dat doe je ook als je een zeskaart ♣ hebt. Heb je 4 kaarten, dan steun je gewoon: enkel met 12-14 pt., met een sprong met 15-17 pt.',
 ['1♣ > 1♥ > (1♠)','1♣ > 1♥ > (dbl)'],[
 ('1♣ > 1♥ > (1♠)','85 HV4 A73 AV962','dbl',15,'2335','3 krt. ♥.'),
 ('1♦ > 1♠ > (dbl)','HB4 72 AH853 B94','rdbl',12,'3253','3 krt. ♠ na een doublet: redoublet.')])
c('leb1sa',G,'Lebensohl na 1SA','Zwakke en sterke handen uit elkaar houden.','De tegenpartij volgt over onze 1SA. Direct op 3-niveau is mancheforcing; zwakke handen gaan via 2SA, waarop openaar verplicht 3♣ biedt. Onthoud: direct 3SA is mét stop.',
 ['1SA > (2♥)','1SA > (2♥) > 2SA > 3♣'],[
 ('1SA > (2♥)','84 96 HVT752 B83','2SA',6,'2263','Zwak met lange ♦: via 2SA en daarna 3♦.'),
 ('1SA > (2♥)','A54 HB4 V975 H83','3SA',13,'3343','Manchekracht mét ♥-stop: direct 3SA.'),
 ('1SA > (2♠)','84 AV5 HV73 B962','2SA',12,'2344','Manchekracht zonder ♠-stop: begin met 2SA.'),
 ('1SA > (2♠) > 2SA > 3♣','84 AV5 HV73 B962','3SA',12,'2344','Nu toont 3SA dat je géén stop hebt.')])
c('leb1k',G,'Lebensohl na 1 in een kleur','Dezelfde gedachte na een zwak volgbod op 2-niveau.','Kun je je kleur nog op 2-niveau bieden, dan is dat 6-11 pt. Lukt dat niet, dan gaat de zwakke hand via 2SA. Direct op 3-niveau is altijd 12+ en mancheforcing. Dat geldt ook voor steun: na 1♥ - (2♠) is 3♥ sterk, terwijl 3♥ na een gewoon volgbod zoals 1♥ - (2♣) zwak is (0-5 pt.). Met steun tel je steeds na herwaardering.',
 ['1♣ > (2♥)','1♣ > (2♥) > 2SA > 3♣'],[
 ('1♣ > (2♥)','HVT64 85 B73 952','2♠',6,'5233','5 krt. ♠ kan nog op 2-niveau: 6-11 pt., niet forcing.'),
 ('1♦ > (2♠)','84 AB9732 85 HT6','2SA',8,'2623','♥ kan niet meer op 2-niveau: via 2SA en daarna 3♥.'),
 ('1♥ > (2♠)','84 H73 AB52 9864','2SA',8,'2344','Steun met 6-11 pt.: via 2SA en daarna 3♥. Direct 3♥ is 12+.'),
 ('1♣ > (2♥)','AB4 HV5 HB93 T72','3SA',14,'3343','12+ pt. mét ♥-stopper.')])
G='Zij openen en wij volgen'
c('raptor',G,'Raptor','1SA-volgbod: vierkaart hoog met langere lage kleur.','Direct na hun opening is 1SA niet evenwichtig. Je toont een 4-kaart in een ongeboden hoge kleur en een 5+ kaart in een ongeboden lage kleur. In de uitpas is 1SA gewoon reëel.\n\nHeeft partner dekking in hun kleur, dan is 2SA een uitnodiging met 13-15 pt. Jij gaat door vanaf 11 pt. Vanaf 16 pt. biedt partner zelf 3SA.',
 ['(1♥) :: 1SA','(1♥) > 1SA'],[
 ('(1♥)','HB74 95 AV963 H8','1SA',13,'4252','4 krt. ♠ en 5 krt. ♦.'),
 ('(1♣)','85 AV74 HB963 H4','1SA',13,'2452','4 krt. ♥ en 5 krt. ♦.')])
c('infodbl',G,'Informatiedoublet','Steun voor alle andere kleuren.','Met 11-15 pt. en minstens drie kaarten in elke ongeboden kleur doubleer je. Sterkere handen beginnen ook met doublet en bieden daarna door: vanaf 16 pt. met een eigen 5-kaart, of met een evenwichtige hand. Met die evenwichtige hand bied je daarna SA, want direct 1SA is Raptor. Verhoogt de tegenpartij, dan is doublet van partner "teruggekaatst": kies jij maar een kleur. Dat is 8-11 pt. Na 1♣ en 1♦ belooft het 4 krt. ♥ en 4 krt. ♠; met maar één van die twee biedt partner die kleur. Na 1♥ en 1♠ belooft het 4 krt. ♣ en 4 krt. ♦; met 4 krt. in de andere hoge kleur biedt partner die.',
 ['(1♥) :: dbl','(1♥) > dbl','(1♥) > dbl > (2♥)'],[
 ('(1♣)','AV74 HVB5 H963 4','dbl',15,'4441','Kort in ♣, steun voor alle andere kleuren en 11-15 pt.'),
 ('(1♥)','A73 HB4 AV82 H95','dbl',17,'3343','Evenwichtig met 16+ pt.: eerst doublet, daarna SA.'),
 ('(1♥) > dbl > (2♥)','B8 742 HB63 AT95','dbl',9,'2344','8-11 pt. met 4 krt. ♣ en 4 krt. ♦, zonder 4 krt. ♠: partner mag kiezen.')])
c('tweekleuren',G,'Tweekleuren-volgbod','Twee lange kleuren in één bod.','Hun kleur bieden op 2-niveau of 2SA springen toont twee kleuren. Welke dat zijn, hangt af van hun opening.',
 ['(1♣) :: 2♣ 2SA','(1♦) :: 2♦ 2SA','(1♥) :: 2♥ 2SA','(1♠) :: 2♠ 2SA'],[
 ('(1♣)','HB74 V9853 B6 82','2♣',7,'4522','Beide hoge kleuren en 6-10 pt.'),
 ('(1♠)','5 AV974 HB863 82','2♠',10,'1552','5 krt. ♥ en 5 krt. ♦.'),
 ('(1♥)','85 4 HV973 AT852','2SA',9,'2155','5/5 in ♣ en ♦.')])
c('landy',G,'Multi Landy','Tussenbieden na een sterke 1SA.','Tegen een 1SA van 15-17 pt. toont elk bod een verdeling. Tegen een zwakke SA en in de uitpas spelen jullie dit niet; dan is alles reëel.',
 ['(1SA sterk)'],[
 ('(1SA sterk)','AV973 85 HB64 72','2♠',10,'5242','Muiderberg: precies 5 krt. ♠ met een 4 krt. ♦.'),
 ('(1SA sterk)','HVT74 AB63 85 92','2♣',10,'5422','Beide hoge kleuren.'),
 ('(1SA sterk)','AVB963 5 H82 T74','2♦',10,'6133','6 krt. in één hoge kleur.'),
 ('(1SA sterk)','5 84 AVB73 HT962','2SA',10,'1255','5/5 in ♣ en ♦.')])
c('zwak2',G,'Tegen een zwakke 2','Doublet, volgbod of wereldconventie.','Na een zwakke 2♦, 2♥ of 2♠ is doublet informatief. Met een goede 6-kaart ♥ of ♠ en 12-15 pt. volg je met een sprong. Partner gebruikt na een doublet Lebensohl: zwak via 2SA, 8-11 pt. direct op 3-niveau. Een bod op 4-niveau kan een sterke 5-5 tonen, vanaf 14 pt. Dat gaat voor een doublet.',
 ['(2♥)','(2♥) > dbl','(2♥) > dbl > 2SA > 3♣'],[
 ('(2♥)','HB74 5 AV83 HT62','dbl',13,'4144','Kort in ♥, steun voor de rest.'),
 ('(2♦ zwak)','84 AHB972 A5 T63','3♥',12,'2623','Goede 6 krt. ♥ en 12-15 pt.: een sprong. 2♥ is hooguit 11 pt. met een 6 krt.'),
 ('(2♥) > dbl','V853 974 B62 T84','2♠',3,'4333','Zwak, en ♠ kan nog op 2-niveau.'),
 ('(2♠) > dbl','974 T853 V62 T84','2SA',2,'3433','Zwak: via 2SA en daarna 3♥.'),
 ('(2♥)','AHB74 5 AHV63 82','4♦',17,'5152','Wereldconventie: sterke 5-5 in ♦ en ♠.')])
c('tegenmulti',G,'Tegen Multi 2♦','Begrensd bieden zolang hun kleur onbekend is.','Je weet nog niet of ze ♥ of ♠ hebben. Daarom past een sterke onevenwichtige hand eerst en biedt die later alsnog.',
 ['(2♦ Multi)'],[
 ('(2♦ Multi)','A5 AHB974 V63 85','3♥',14,'2632','Goede 6 krt. ♥ met 12-15 pt.'),
 ('(2♦ Multi)','AV4 HB5 A973 H82','2SA',17,'3343','Evenwichtig met 16-18 pt.'),
 ('(2♦ Multi)','AH963 7 AVB4 HV5','pas',19,'5143','Sterk en onevenwichtig: eerst passen, later bieden.')])
G='Slem en uitkomen'
c('rkc',G,'RKC Blackwood 0314','Azen en troefheer tellen.','Bij een vaste troef vraagt 4SA naar de vier azen en de troefheer. Biedt de tegenpartij ertussen, dan geldt DOPI/ROPI. Met twee keycards bied je na een bod de eerste kleur boven hun bod zonder troefvrouw, en de tweede met troefvrouw.',
 ['4SA (troef)','4SA (troef) > 5♣ > eerstvolgende kleur'],[
 ('4SA (troef)','AH974 V5 A83 762','5♣',13,'5233','Twee azen en de troefheer: 3 keycards.','Troef is ♠'),
 ('4SA (troef)','AV974 A5 B83 H62','5♠',14,'5233','Twee azen en de troefvrouw.','Troef is ♠')])
c('controles',G,'Controlebiedingen','Laten zien waar je geen slagen verliest.','Is de troef bekend en is er sleminteresse, dan bied je vanaf 3♠ je controles van laag naar hoog. Een kleur overslaan zegt dus ook iets.',['Controles','Slemzone'])
c('azen',G,'Azen vragen bij SA','4SA zonder troefkleur.','Bij een SA-contract gebruik je geen controlebiedingen. 4SA vraagt azen, het volgende bod vraagt heren.\n\nUitzondering: direct na onze 1SA vraagt 4SA geen azen. Dan nodigt het met 16-17 pt. uit voor 6SA. Met 15 pt. bied je 3SA, met 18 pt. of meer direct 6SA.\n\nNa onze 2SA is het andersom: 4SA vraagt azen en 5SA nodigt met 10-11 pt. uit voor 6SA. Springt openaar naar 2SA met 18-19 pt., bijvoorbeeld 1♣ - 1♥ - 2SA, dan nodigt 5SA uit met 13-14 pt.: openaar biedt 6SA met 19 pt.',['4SA (in SA)'],[
 ('4SA (in SA)','A74 HV5 A83 HB62','5♥',17,'3334','Twee azen.')])
c('uitkomst',G,'Uitkomen en signaleren','Welke kaart speel je voor?','Tegen SA wil je slagen ontwikkelen, tegen een troefcontract vooral niets weggeven.',['Uitkomst SA','Uitkomst troef','Signaleren'])
json.dump(C,open('conventies.json','w'),ensure_ascii=False,indent=1)
print(len(C),'conventies',sum(len(x['vb']) for x in C),'handen')

# elk voorbeeld moet volgens de rekenregels precies het genoemde bod opleveren
import bank,besloten   # besloten.py vult de regels aan met de keuzes van 26 december 2026
besloten.derde();bank.NAKIJK=True;from ronde8 import toepassen;toepassen()   # voorbeelden volgen de huidige regels
for x in C:
  for v in x['vb']:
    if v['na'] in bank.P and bank.P[v['na']] and 'open' not in v and x['id']!='major':
      h=bank.Hd(v['h']);b={r[0] for r in bank.P[v['na']][1] if r[1](h)}; assert b=={v['bod']},(x['id'],v,b)
