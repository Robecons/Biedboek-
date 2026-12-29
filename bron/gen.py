import json,re
rows=[];ch='';pa='';gr=None
def D(s):
    """# hoofdstuk / @ pad / bod | punten | tekst | open vraag ; '= tekst | vraag' = toelichting bij de stand"""
    global ch,pa,gr
    for l in s.strip().split('\n'):
        l=l.strip()
        if not l: continue
        if l[0]=='#': ch=l[1:].strip();continue
        if l[0]=='%': gr=l[1:].strip();continue
        if l[0]=='@': pa=l[1:].strip();continue
        if l[0]=='=': x=['','']+[a.strip() for a in l[1:].split('|')]
        else: x=[a.strip() for a in l.split('|')]
        x+=['']*(4-len(x))
        r={'na':pa,'bod':x[0],'pt':x[1],'tekst':x[2].replace('\\n','\n')}
        if x[3]: r['vraag']=x[3]
        if not pa and x[0]: r['groep']=gr
        r['hfst']=ch
        rows.append(r)
O={'♥':'♠','♠':'♥'}
D('''
% Wij openen
# Basissysteem in een overzicht
@
1♣ | 12+ | 2+ krt. ♣. Regel van 20 en elke 12-punter.
1♦ | 12+ | 4+ krt. ♦. Regel van 20 en elke 12-punter.
1♥ | 12+ | 5+ krt. ♥. Regel van 20 en elke 12-punter; met 10 pt. alleen volgens de regel van 20. Met 6 krt. ♥ en 9-11 pt. gaat 2♦ Multi voor.
1♠ | 12+ | 5+ krt. ♠. Regel van 20 en elke 12-punter; met 10 pt. alleen volgens de regel van 20. Met 6 krt. ♠ en 9-11 pt. gaat 2♦ Multi voor.
1SA | 14-17 | 5/6 krt. ♣/♦ of 5 krt. ♥/♠ zonder 4 krt. ♥/♠ ernaast. Géén 6 krt. ♥/♠, 5-5 hoog, renonce of singleton.
2♣ | 6-10 of sterk | Zwak met ♥ én ♠ (4/4 of 4/5), óf semi-manche forcing met 8 of 10 slagen in ♣/♦/♥/♠, óf 23/24 SA. | Met 8 slagen in ♣/♦ past een hand zowel in 2♣ als in 2♦ Multi (daar staat 8-9 slagen). Welke opening gaat voor?
2♦ | 9-11 of sterk | Multi: 6 krt. ♥ of ♠ (9-11 pt.), óf 8-9 slagen in ♣/♦, óf SF met 9 slagen in ♥/♠, óf 25/26 SA.
2♥ | 6-11 | Zwakke 2♥/2♠: 5 krt. ♥, of 6 krt. ♥ met 6-8 pt. Géén 5/4 met ♠. Niet kwetsbaar 6-11, kwetsbaar 10-11 pt. | Kwetsbaar geldt 10-11 pt., maar met een 6-kaart 6-8 pt. Vervalt de 6-kaart dus als je kwetsbaar bent?
2♠ | 6-11 | Zwakke 2♥/2♠: 5 krt. ♠, of 6 krt. ♠ met 6-8 pt. Géén 5/4 met ♥. Niet kwetsbaar 6-11, kwetsbaar 10-11 pt.
2SA | 20-22 | Evenwichtig, of 19 pt. met 2+ krt. ♣.
3♣ | zwak | Preëmptief, 6+ krt. ♣. Kwetsbaar: 2-regel. Niet kwetsbaar: zwakke hand.
3♦ | zwak | Preëmptief, 6+ krt. ♦. Kwetsbaar: 2-regel. Niet kwetsbaar: zwakke hand.
3♥ | zwak | Preëmptief, 7+ krt. ♥. Kwetsbaar: 2-regel. Niet kwetsbaar: zwakke hand.
3♠ | zwak | Preëmptief, 7+ krt. ♠. Kwetsbaar: 2-regel. Niet kwetsbaar: zwakke hand.
3SA |  | Dichte 7 krt. ♣/♦, geen A/H ernaast.
4♣ |  | Preëmptief, 8+ krt. ♣. Geen interesse in SA.
4♦ |  | Preëmptief, 8+ krt. ♦. Geen interesse in SA.
4♥ |  | 7+ krt. ♥. Geen interesse in SA, goede maakkans.
4♠ |  | 7+ krt. ♠. Geen interesse in SA, goede maakkans.
5♣ |  | 9+ krt. ♣. Geen interesse in SA, goede maakkans.
5♦ |  | 9+ krt. ♦. Geen interesse in SA, goede maakkans.
@3SA
4♣ |  | Openaar past met ♣ of biedt 4♦.
@1♣
1♦ | < 12 of MF | Walsh: < 12 pt. zonder 4 krt. ♥/♠, óf MF 12+ pt. met 5+ krt. ♦ en 4+ krt. ♥/♠, óf MF 16+ pt. zonder 4+ krt. ♥/♠.
1♥ | 6+ | 4+ krt. ♥. Ontkent geen 4 krt. ♦.
1♠ | 6+ | 4+ krt. ♠. Ontkent geen 4 krt. ♦.
1SA | 6-10 | 4+ krt. ♣, geen 4 krt. ♥/♠. Niet forcing, constructief.
2♣ | 11-12 | Inverted minor: 5/6+ krt. ♣. Ontkent 4 krt. ♦/♥/♠.
2♦ | 6-11 | 6 krt. ♦. Let op kwetsbaarheid.
2♥ | 6-11 | 6 krt. ♥. Let op kwetsbaarheid.
2♠ | 6-11 | 6 krt. ♠. Let op kwetsbaarheid.
2SA | 11-12 | Geen 4 krt. ♥/♠.
3♣ | 0-5 | Inverted minor, zwak: 5/6+ krt. ♣. Ontkent 4 krt. ♥/♠.
3SA | 13-15 | Geen 4 krt. ♥/♠.
@1♦
1♥ | 6+ | 4+ krt. ♥.
1♠ | 6+ | 4+ krt. ♠.
1SA | 6-10 | Geen 4 krt. ♥/♠, mogelijk 4+ krt. ♦. Niet forcing, constructief.
2♣ | 10+ | 5+ krt. ♣ zonder 4 krt. ♦/♥/♠, óf MF 12+ pt. met 5+ krt. ♣ en 4+ krt. ♥/♠, óf MF 16+ pt. zonder 4+ krt. ♥/♠.
2♦ | 11-12 | Inverted minor: 4+ krt. ♦. Ontkent 4 krt. ♥/♠.
2♥ | 6-11 | 6 krt. ♥. Let op kwetsbaarheid.
2♠ | 6-11 | 6 krt. ♠. Let op kwetsbaarheid.
2SA | 11-12 | Geen 4 krt. ♥/♠.
3♣ | 6-11 | 6 krt. ♣. Let op kwetsbaarheid.
3♦ | 0-5 | Inverted minor, zwak: 4+ krt. ♦. Ontkent 4 krt. ♥/♠. | Het overzicht zegt 4+ krt. ♦, het hoofdstuk Inverted minors 5/6+ krt. Wat geldt?
3SA | 13-15 | Geen 4 krt. ♥/♠.
# Opening 1♣/1♦ (Inverted minors)
@1♣ > 2♣
2♦ |  | ♦-stop.
2♥ |  | ♥-stop, ♦/♠ niet gestopt.
2♠ |  | ♠-stop, ♦/♥ niet gestopt.
2SA | 11-13 | Gebalanceerd minimum, beide hoge kleuren gedekt.
3♣ | min. | Minimum, om te spelen.
3♦ | 14-15 | Splinter ♦.
3♥ | 14-15 | Splinter ♥.
3♠ | 14-15 | Splinter ♠.
@1♦ > 2♦
2♥ |  | ♥-stop, ♠ niet gestopt.
2♠ |  | ♠-stop, ♥ niet gestopt.
2SA | 11-13 | Gebalanceerd minimum, beide hoge kleuren gedekt.
3♣ |  | Tweede kleur, 5-4+.
3♦ | min. | Minimum, om te spelen.
3♥ | 14-15 | Splinter ♥.
3♠ | 14-15 | Splinter ♠.
''')
for m in '♣♦':
  for M in '♥♠':
    new = ('1♠ | 12-17 | 4 krt. ♠. Niet forcing.\n' if M=='♥' else '')
    sa='1SA |  | Evenwichtige hand, geen passend ander bod. | Het puntental van deze herbieding staat niet in het biedboek. Is dat 12-13?'
    two='2♣ | 12-17 | 4+ krt. ♣, minstens 5-4. Niet forcing.' if m=='♦' else '2♣ | 11-14 | 6 krt. ♣.'
    rev='2♦ | 11-14 | 6 krt. ♦.' if m=='♦' else '2♦ | 16-19 | Reverse, hogere kleur op 2-niveau. Rondeforcing.'
    extra='2♥ | 16-19 | Reverse, hogere kleur op 2-niveau. Rondeforcing.' if M=='♠' else '2♠ | 18-19 | Sprong met 4 krt. ♠.'
    D(f'''
# Verder bieden na een opening van een in een kleur
@1{m} > 1{M}
= | De verhogingen van partners {M} zonder tussenbod (2{M}, 3{M}, 4{M}) staan niet uitgeschreven in het biedboek. Welke punten horen erbij?
{new}{sa}
{two}
{rev}
{extra}
2SA | 18-19 | Evenwichtig. Daarna is 3♣ Checkback Stayman.
3{m} | 15-17 | 6 krt. {m}.
3SA | 18-19 | 6 krt. {m}.
# Checkback Stayman na 2SA-herbieding
@1{m} > 1{M} > 2SA
3♣ |  | Checkback Stayman, geen natuurlijk klaverenbod. Vraagt vooral naar 3 krt. steun in {M}. | De antwoorden van openaar op 3♣ ontbreken in het biedboek. Wat spreken jullie af?
''')
    for via in (['1SA','1♠'] if M=='♥' else ['1SA']):
      b=f'1{m} > 1{M} > {via}'
      zwak=f'pas | 6-10 | Zwak zonder 5 krt. {M}: speelt 1SA.\n2{M} | 6-10 | 5+ krt. {M}, om te spelen. Openaar past.\n' if via=='1SA' else f'2{M} | 6-10 | 5+ krt. {M}, om te spelen. Openaar past.\n'
      D(f'''
# Two-way checkback Stayman
@{b}
= Two-way checkback: 2♣ is niet-mancheforcing, 2♦ is mancheforcing. Alleen voor een mogelijke 5-3 fit in {M} of een verdelingshand, niet voor gewone invites.
2♣ | 11-12 | Inviterend fit-onderzoek in {M}, of 5-5 met een lage kleur.
2♦ | 13+ | Mancheforcing fit-onderzoek in {M}.
{zwak}@{b} > 2♣
2♦ |  | Verplicht.
@{b} > 2♣ > 2♦
2{M} | 11-12 | 6+ krt. {M}, inviterend.
2SA | 11-12 | 5 krt. {M}, inviterend.
3♣ | 11-12 | 5 krt. {M} en 5+ krt. ♣, inviterend.
3♦ | 11-12 | 5 krt. {M} en 5+ krt. ♦, inviterend.
@{b} > 2♦
2{M} | 13+ | 3 krt. {M}. Vervolg: common sense. | Hier staat 13+ pt. bij de openaar. Hoort dat bij partner?
2SA | 13+ | Geen 3 krt. {M}.
@{b} > 2♦ > 2SA
3{M} | 13+ | 6+ krt. {M}, mancheforcing.
3SA | 13+ | 5 krt. {M}.
3♣ | 13+ | 5 krt. {M} en 5+ krt. ♣, mancheforcing.
3♦ | 13+ | 5 krt. {M} en 5+ krt. ♦, mancheforcing.
''')
for M in '♥♠':
  o=O[M]
  D(f'''
# Opening 1♥/♠ (Major conventie)
@1{M}
{'1♠ | 6-9 | 4+ krt. ♠, geen fit.' if M=='♥' else ''}
1SA | 6-10 | Geen fit.
2♣ | 10+ | Relay, vraagt in de basis naar 4 krt. {o}. Tik voor de mogelijke handen.
2♦ | 10+ | Relay, vraagt in de basis naar 4 krt. {o}. Tik voor de mogelijke handen.
2{M} | 6-10 | 3+ krt. {M}.
{'2♠ | 10+ | 5+ krt. ♠. Enige uitzondering op het sprongbijbod.' if M=='♥' else '2♥ | 10+ | 5 krt. ♥, geen fit.'}
2SA | 11-12 | Geen fit.
3♣ | 6-11 | 6 krt. ♣. Kwetsbaar 8-11 pt.
3♦ | 6-11 | 6 krt. ♦. Kwetsbaar 8-11 pt.
{'3♥ | 6-11 | 6 krt. ♥. Kwetsbaar 8-11 pt.' if M=='♠' else ''}
3{M} | 0-5 | 4+ krt. {M}.
3SA | 13-15 | Geen fit.
4{M} | 13-15 | 3+ krt. {M}; of 11-12 pt. met 4+ krt. {M}.
@1{M} > 2{M}
pas | 11-12 | Punten na herwaardering. In competitie: partner past met 6-8 pt. en biedt 3{M} met 9-10 pt.
{'2♠ | 15-17 | Long suit trial in ♠: 2 of 3 verliezers in die kleur.' if M=='♥' else ''}
2SA | 15-17 | Generieke trial zonder duidelijke trialkleur. Scheve hand, vaak met singleton of renonce; geen 1SA-hand.
3♣ | 15-17 | Long suit trial in ♣: 2 of 3 verliezers in die kleur.
3♦ | 15-17 | Long suit trial in ♦: 2 of 3 verliezers in die kleur.
{'3♥ | 15-17 | Long suit trial in ♥: 2 of 3 verliezers in die kleur.' if M=='♠' else ''}
3{M} | 13-14 | Na herwaardering. Partner past.
@1{M} > 2{M} > 2SA
3{M} | 6-8 | Minimum.
4{M} | 9-10 | Maximum.
''')
  for t in (['2♠','3♣','3♦'] if M=='♥' else ['3♣','3♦','3♥']):
    D(f'''@1{M} > 2{M} > {t}
3{M} | 6-8 | Twee verliezers in {t[1]} en minimum.
4{M} | 6-10 | Geen of één verliezer in {t[1]}; of twee verliezers en 9-10 pt.''')
  for m in '♣♦':
    six='\\n• 6 krt. ♠, 12+ pt.: later 2♠' if M=='♥' else ''
    D(f'''@1{M} > 2{m}
= Mogelijke handen van partner:\\n• 4 krt. {m} en 4 krt. {o}, 10+ pt.\\n• 3+ krt. {M}, 11-12 pt. na herwaardering: later 3{M}{six}\\n• 3+ krt. {M}, 16-19 pt. na herwaardering: later 4{M}\\n• 3+ krt. {M}, 20+ pt. na herwaardering: later 4SA (azen)\\n• hooguit 2 krt. {M}, 16-19 pt.: later 3SA\\n• 5/5 ♣/♦, 10+ pt.: eerst 2♦, later ♣\\n• 6+ krt. {m}, 12+ pt.: later kleurherhaling\\nDe ontbrekende kleur bieden is hier al vierde kleur. | De herbiedingen van openaar staan als "common sense". Willen jullie die vastleggen?''')
D('''
# Verder bieden na een opening van een in een kleur
@1♥ > 1♠
2♣ | 12-17 | Minstens 5-4. Niet forcing.
2♦ | 12-17 | Minstens 5-4. Niet forcing.
3♣ | 18-19 | Sprong, minstens 5-4. Mancheforcing.
3♦ | 18-19 | Sprong, minstens 5-4. Mancheforcing.
@1♠ > 2♥
2SA | 12-13 | Geen fit.
3SA | 15-19 | Geen fit.
# Verder bieden na een 1SA-opening
@1SA
2♣ | 0+ | (Garbage) Stayman. Drie mogelijke handen:\\n1. Stayman met 8+ pt.\\n2. 4441-verdeling met < 8 pt.\\n3. 5/4 in ♥/♠
2♦ | 0+ | Jacoby: 5+ krt. ♥.
2♥ | 0+ | Jacoby: 5+ krt. ♠.
2♠ | 0-7 | Transfer: 6 krt. ♣.
2SA | 0-7 óf 8-9 | Transfer met 6 krt. ♦ (0-7), óf inviterend met 8 goede of 9 pt. | 2SA heeft twee betekenissen. Kiezen jullie transfer voor ♦ of de invite? En hoe biedt de andere hand dan?
3♣ | 10+ | Niemeijer: vraagt naar hoge kleuren. | Met 10+ pt. en een 4 krt. hoog kan zowel 2♣ Stayman als 3♣ Niemeijer. Wanneer kies je welke?
3♦ | 9/10+ | 5 krt. ♥ met 4 krt. ♠, of 5/5 met ♥.
3♥ | 9/10+ | 5 krt. ♠ met 4 krt. ♥, of 5/5 met ♠.
3SA | 10+ | Om te spelen, vanaf 10 goede of 11 pt. Openaar past. | Er staat geen bovengrens. Vanaf hoeveel punten zoek je slem in plaats van 3SA te bieden?
@1SA > 2♣
2♦ |  | Geen 4 krt. ♥/♠.
2♥ |  | 4 krt. ♥, eventueel ook 4 krt. ♠.
2♠ |  | 4 krt. ♠, geen 4 krt. ♥.
3♣ | 14-15 | 5 krt. ♥.
3♦ | 14-15 | 5 krt. ♠.
3♥ | 16-17 | 5 krt. ♥.
3♠ | 16-17 | 5 krt. ♠.
@1SA > 2♣ > 2♦
pas | < 8 | 4441-verdeling.
2♥ | 0-7 | 5 krt. ♥ (en 4 krt. ♠).
2♠ | 0-7 | 5 krt. ♠ (en 4 krt. ♥).
2SA | 8-9 | Inviterend.
3♥ | 8-9 | 5 krt. ♥ (en 4 krt. ♠).
3♠ | 8-9 | 5 krt. ♠ (en 4 krt. ♥).
3SA | 10-14 | Om te spelen.
@1SA > 2♣ > 2♥
pas | < 8 | Zwakke hand.
2SA | 8-9 | Geen fit.
3♥ | 8-9 | Troefsteun.
3SA | 10-14 | Geen fit.
4♥ | 10-14 | Troefsteun.
@1SA > 2♣ > 2♠
pas | < 8 | Zwakke hand.
2SA | 8-9 | Geen fit.
3♠ | 8-9 | Troefsteun.
3SA | 10-14 | Geen fit.
4♠ | 10-14 | Troefsteun.
@1SA > 2♠
2SA |  | 3 krt. ♣ met minimaal ♣V. Daarna 3♣ of 3SA.
3♣ |  | Minder dan 3 krt. ♣, of 3 krt. zonder ♣V. Partner past.
@1SA > 2♠ > 2SA
3♣ |  | Om te spelen.
3SA |  | Om te spelen.
@1SA > 2SA
= Dit vervolg geldt alleen als 2SA de transfer voor ♦ is. Is het de invite: pas met 14-16, 3SA met 16 goede of 17 pt.
3♣ |  | 3 krt. ♦ met minimaal ♦V. Daarna 3♦ of 3SA.
3♦ |  | Minder dan 3 krt. ♦, of 3 krt. zonder ♦V. Partner past.
@1SA > 2SA > 3♣
3♦ |  | Om te spelen.
3SA |  | Om te spelen.
''')
for t,M,x in (('2♦','♥','2♥'),('2♥','♠','2♠')):
  D(f'''@1SA > {t}
{x} |  | Neemt de transfer aan.
3{M} | 17 | Sprong: 4 krt. steun in {M}.
@1SA > {t} > {x}
pas | 0-7 | 5 krt. {M}.
2SA | 8-9 | 5 krt. {M}.
3{M} | 8-9 | 6 krt. {M}. Openaar kiest pas, 3SA of 4{M}.
3SA | 10-14 | 5 krt. {M}.
4{M} | 10+ | 6 krt. {M}.''')
for o1 in ('1SA','2SA'):
  if o1=='2SA': D('''
# Verder bieden na een 2SA-opening
@2SA
pas | 0-4 | 
3♣ |  | Niemeijer: vraagt naar hoge kleuren.
3♦ | 0+ | Jacoby: 5+ krt. ♥ (0-3 zwak, of 4+ pt.). Met een 6 krt. ♥ en 8+ pt. bied je altijd 4♦.
3♥ | 0+ | Jacoby: 5+ krt. ♠ (0-3 zwak, of 4+ pt.). Met een 6 krt. ♠ en 8+ pt. bied je altijd 4♥.
3♠ | zwak | 5+ krt. ♣/♦. | Het overzicht noemt 3♠ t/m 4♥ "transfer met sleminteresse", het hoofdstuk zegt 3♠ = zwak met ♣/♦. Wat geldt?
3SA | 5-9 | 5 krt. ♠ en 4 krt. ♥. Openaar past. | Het overzicht noemt 3SA een eindbod, het hoofdstuk zegt 5 krt. ♠ en 4 krt. ♥. Hoe bied je een gewone vlakke hand met 5-9 pt.?
4♣ |  | 6 krt. ♣, sleminvite. Vervolg common sense.
4♦ |  | 6 krt. ♦, sleminvite. Vervolg common sense.
4♥ |  | 6 krt. ♥, sleminvite. Vervolg common sense.
4♠ |  | 6 krt. ♠, sleminvite. Vervolg common sense.
@2SA > 3♦
3♥ |  | Neemt de transfer aan. Vervolg common sense.
4♥ | 22 | Sprong: 4 krt. steun in ♥.
@2SA > 3♥
3♠ |  | Neemt de transfer aan. Vervolg common sense.
4♠ | 22 | Sprong: 4 krt. steun in ♠.
@2SA > 3♠
4♣ |  | Verplicht. Partner past of biedt 4♦.
@2SA > 3♠ > 4♣
pas | 0-7 | Speelt ♣.
4♦ |  | Speelt ♦.
''')
  D(f'''@{o1} > 3♣
3♦ |  | Minstens één 4 krt. ♥/♠.
3♥ |  | 5 krt. ♥. Vervolg common sense.
3♠ |  | 5 krt. ♠. Vervolg common sense.
3SA |  | Geen 4 krt. hoog. Vervolg common sense.
@{o1} > 3♣ > 3♦
3♥ |  | 4+ krt. ♠ (let op: omgekeerd).
3♠ |  | 4+ krt. ♥ (let op: omgekeerd).
3SA |  | Geen 4 krt. ♥/♠.
4♦ |  | 4+ krt. ♥ én 4+ krt. ♠.''')
D('''
# Verder bieden na een 1SA-opening
@1SA > 3♦
3♥ |  | Volgende kleur.
@1SA > 3♦ > 3♥
3SA | 9/10+ | 5/4 in de hoge kleuren.
4♣ | 9+ | 5/5 met 5 krt. ♣.
4♦ | 9+ | 5/5 met 5 krt. ♦.
4♥ | 9+ | 5/5 in de hoge kleuren.
@1SA > 3♥
3♠ |  | Volgende kleur.
@1SA > 3♥ > 3♠
3SA | 9/10+ | 5/4 in de hoge kleuren.
4♣ | 9+ | 5/5 met 5 krt. ♣.
4♦ | 9+ | 5/5 met 5 krt. ♦.
4♥ | 9+ | 5/5 in de hoge kleuren.
# Basissysteem in een overzicht
@2♣
2♦ | < 15 | Relay, geen voorkeur.
2♥ | < 15 | Voorkeur voor ♥, vanaf 3 krt.
2♠ | < 15 | Voorkeur voor ♠, vanaf 3 krt.
2SA | 15+ | Vraagt naar verdeling en kracht.
3♣ | < 15 | 6 krt. ♣, om te spelen.
3♦ | < 15 | 6 krt. ♦, om te spelen.
@2♣ > 2SA
= | Een 4-4 met precies 9 pt. heeft geen antwoord: 3♦ is 6-8 en 3SA is 10. Waar hoort die hand?
3♣ | 6-8 | 5/4 hoog.
3♦ | 6-8 | 4/4 hoog.
3♥ | 9-10 | 5 krt. ♠ en 4 krt. ♥.
3♠ | 9-10 | 4 krt. ♠ en 5 krt. ♥.
3SA | 10 | 4-4 in ♥/♠.
''')
for a in ('2♦','2♥','2♠'):
  D(f'@2♣ > {a}')
  D('''= Onderstaande biedingen tonen de sterke varianten.
2SA | 23-24 | Evenwichtig. Vervolg als na de 2SA-opening.''')
  for s in '♣♦♥♠': D(f'3{s} |  | Semi-manche forcing, 8 slagen in {s}.')
  for s in '♣♦♥♠': D(f'4{s} |  | 10 slagen in {s}.')
D('''
# Verder bieden na Multi colour 2♦
@2♦
2♥ | 0-14 | Relay, vraagt naar de hoge kleur.
2♠ |  | Kansrijke manche met ♥. Openaar past of corrigeert.
2SA | 14+ | Vraagt naar hoge kleur en kracht.
@2♦ > 2♥
pas | 9-11 | Zwak met 6 krt. ♥.
2♠ | 9-11 | Zwak met 6 krt. ♠.
2SA | 25-26 | Evenwichtig. Vervolg als na de 2SA-opening.
3♣ |  | 8-9 slagen in ♣.
3♦ |  | 8-9 slagen in ♦.
3♥ |  | Semiforcing, 9 slagen in ♥.
3♠ |  | Semiforcing, 9 slagen in ♠.
3SA |  | 11 slagen, 5+/5+ in ♣/♦.
4♣ |  | 10 slagen, 5+/5+ in ♥/♠.
4♦ |  | 10 slagen, 5+/5+ in een lage en een hoge kleur.
@2♦ > 2♠
pas | 9-11 | Zwak met 6 krt. ♠.
3♥ | 9-11 | Zwak met 6 krt. ♥. | Het biedboek zegt alleen "pas of correct". Corrigeert openaar met 3♥, of springt hij naar 4♥ met een goede hand?
@2♦ > 2SA
= | Het antwoord met de variant van 8-9 slagen in ♣/♦ of 9 slagen in ♥/♠ ontbreekt hier.
3♣ | 9-10 | Zwakke ♥.
3♦ | 9-10 | Zwakke ♠.
3♥ | 11 | Sterke ♠, converteerbaar.
3♠ | 11 | Sterke ♥, converteerbaar.
3SA | 25-26 | Evenwichtig.
# Verder bieden na Zwakke 2♥/2♠
@2♥
pas |  | Geen geschikte verhoging, ook mogelijk met 3 krt. ♥ in een vlakke of zwakke hand.
2♠ |  | 6+ krt. ♠, om te spelen. Singleton of renonce ♥.
2SA | 15+ | Vraagt naar kracht en verdeling, eventueel 5+ krt. ♠. Antwoorden zonder herwaardering.
3♣ |  | 6+ krt. ♣, om te spelen. Singleton of renonce ♥.
3♦ |  | 6+ krt. ♦, om te spelen. Singleton of renonce ♥.
3♥ |  | Preëmptief, 3+ krt. ♥ met speelwaarde. Kwetsbaarheid meewegen.
3♠ |  | 6+ krt. ♠, mancheforcing.
4♥ |  | Sterk preëmptief, doorgaans 4+ krt. ♥ en duidelijke verdelingswaarde.
@2♥ > 2SA
3♣ | 6-8 | 5 krt. ♥.
3♦ | 6-8 | 5 krt. ♥ en 3 krt. ♠.
3♥ | 6-8 | 6 krt. ♥.
3♠ | 9-11 | 5 krt. ♥ en 3 krt. ♠.
3SA | 9-11 | Geen 3 krt. ♠.
4♥ | 9-11 | 6 krt. ♥. | Met een 6-kaart en 9-11 pt. open je 2♦ Multi. Deze hand kan hier dus niet voorkomen. Schrappen?
@2♠
pas |  | Geen geschikte verhoging, ook mogelijk met 3 krt. ♠ in een vlakke of zwakke hand.
2SA | 15+ | Fit in ♠ of 5+ krt. ♥.
3♣ |  | 6+ krt. ♣, om te spelen. Singleton of renonce ♠.
3♦ |  | 6+ krt. ♦, om te spelen. Singleton of renonce ♠.
3♥ |  | 6+ krt. ♥, om te spelen. Singleton of renonce ♠.
3♠ |  | Preëmptief, 3+ krt. ♠ met speelwaarde. Kwetsbaarheid meewegen.
4♥ |  | 6+ krt. ♥, mancheforcing.
4♠ |  | Sterk preëmptief, doorgaans 4+ krt. ♠ en duidelijke verdelingswaarde.
@2♠ > 2SA
3♣ | 6-8 | 5 krt. ♠.
3♦ | 6-8 | 5 krt. ♠ en 3 krt. ♥.
3♥ | 9-11 | 5 krt. ♠ en 3 krt. ♥.
3♠ | 6-8 | 6 krt. ♠.
3SA | 9-11 | Geen 3 krt. ♠. | Hier is vermoedelijk "geen 3 krt. ♥" bedoeld: openaar heeft al 5 krt. ♠. Klopt dat?
4♠ | 9-11 | 6 krt. ♠. | Met een 6-kaart en 9-11 pt. open je 2♦ Multi. Deze hand kan hier dus niet voorkomen. Schrappen?
''')
# --- tussenbiedingen
sb='11-12 | Straf.'
def comp(o,ov,lines,intro=''):
  D(f'# Na tussenbieding op onze opening\n@{o}\n({ov}) |  | {intro or "Tegenstander biedt tussen."}\n@{o} > ({ov})\n'+lines)
for o in ('1♣','1♦','1♥','1♠'):
  comp(o,'dbl','= System on: de gewone antwoorden blijven gelden.','Tegenstander doubleert: system on.')
def sas(st): return f'2SA | 11-12 | Met dekking.\n3SA | 13-15 | Met dekking.'
comp('1♣','1♦','= Inverted minors en Walsh vervallen.\ndbl | 6+ | 4 krt. ♥ en 4 krt. ♠.\n1♥ | 6+ | 4+ krt. ♥.\n1♠ | 6+ | 4+ krt. ♠.')
comp('1♣','1♥','= Inverted minors en Walsh vervallen.\ndbl | 6+ | 4 krt. ♠.\n1♠ | 6+ | 5 krt. ♠.')
comp('1♣','1♠','= Inverted minors en Walsh vervallen.\ndbl | 6+ | 4 krt. ♥.\n2♦ | 8-11 | 5 krt. ♦.\n2♥ | 8-11 | 5 krt. ♥.')
comp('1♦','1♥','= Inverted minors vervallen.\ndbl | 6+ | 4 krt. ♠.\n1♠ | 6+ | 5 krt. ♠.')
comp('1♦','1♠','= Inverted minors vervallen.\ndbl | 6+ | 4 krt. ♥.\n2♣ | 8-11 | 5 krt. ♣.\n2♥ | 8-11 | 5 krt. ♥.')
comp('1♦','2♣','= Inverted minors vervallen.\ndbl | 6+ | 4 krt. ♥ en/of ♠.\n2♥ | 8-11 | 5+ krt. ♥.\n2♠ | 8-11 | 5+ krt. ♠.')
comp('1♥','1♠','= Met fit gelden de gewone antwoorden.\npas | 0-10 | \ndbl | 6+ | 4 krt. ♣ en 4 krt. ♦.\n1SA | 6-10 | Dekking ♠ optioneel.\n2♣ | 8-11 | 5 krt. ♣.\n2♦ | 8-11 | 5 krt. ♦.\n'+sas(''))
for o in ('1♣','1♦','1♥','1♠'):
  x=''.join(f'2{s} | 8-11 | 5 krt. {s}.\n' for s in '♣♦♥♠' if s!=o[1])
  comp(o,'1SA','pas | 0-10 | \ndbl | 11-12 | Straf.\n'+x)
q='Het overzicht zegt 2SA = 11-12 met dekking, het Lebensohl-hoofdstuk maakt 2SA na een volgbod op 2-niveau conventioneel. Geldt Lebensohl ook hier?'
comp('1♥','2♣',f'= Met fit gelden de gewone antwoorden.\npas | 0-10 | \ndbl | 6+ | 4+ krt. ♠.\n2♦ | 8-11 | 5 krt. ♦.\n2♠ | 8-11 | 5 krt. ♠.\n2SA | 11-12 | Met dekking. | {q}\n3SA | 13-15 | Met dekking.')
comp('1♥','2♦',f'= Met fit gelden de gewone antwoorden.\npas | 0-10 | \ndbl | 6+ | 4 krt. ♠.\n2♠ | 8-11 | 5 krt. ♠.\n2SA | 11-12 | Met dekking. | {q}\n3♣ | 8-11 | 5 krt. ♣.\n3SA | 13-15 | Met dekking.')
comp('1♠','2♣',f'= Met fit gelden de gewone antwoorden.\npas | 0-10 | \ndbl | 6+ | 4+ krt. ♥.\n2♦ | 8-11 | 5 krt. ♦.\n2♥ | 8-11 | 5 krt. ♥.\n2SA | 11-12 | Met dekking. | {q}\n3SA | 13-15 | Met dekking.')
comp('1♠','2♦',f'= Met fit gelden de gewone antwoorden.\npas | 0-10 | \ndbl | 6+ | 4 krt. ♥.\n2♥ | 8-11 | 5 krt. ♥.\n2SA | 11-12 | Met dekking. | {q}\n3♣ | 8-11 | 5/6 krt. ♣.\n3SA | 13-15 | Met dekking.')
comp('1♠','2♥',f'= Met fit gelden de gewone antwoorden. Bij een fit op 3-niveau is 3♠ 8-11 pt.\npas | 0-10 | \ndbl | 6+ | 4 krt. ♣ en 4 krt. ♦.\n2SA | 11-12 | Met dekking. | {q}\n3♣ | 8-11 | 5 krt. ♣.\n3♦ | 8-11 | 5 krt. ♦.\n3♠ | 8-11 | Fit in ♠.\n3SA | 13-15 | Met dekking.')
R='♣♦♥♠'
for o,ov in (('1♣','2♦'),('1♣','2♥'),('1♣','2♠'),('1♦','2♥'),('1♦','2♠'),('1♥','2♠')):
  os,vs=o[1],ov[1]; two=[s for s in R if R.index(s)>R.index(vs) and s!=os]; thr=[s for s in R if s not in(os,vs)]
  ex=' | Het overzicht noemt na 1♥ - (2♠) een verhoging naar 3♥ met 8-11 pt., het Lebensohl-hoofdstuk zegt 12+ en mancheforcing. Wat geldt?' if o=='1♥' else ''
  D(f'''# Lebensohl na opening in een kleur (Fast Shows Stop)
@{o}
({ov}) |  | Zwak volgbod op 2-niveau: Lebensohl met Fast Shows Stop.
@{o} > ({ov})
pas | 0-11 | Geen geschikte actie.
dbl | 6+ | Negatief: minstens één ongeboden 4 krt. hoog.''')
  for s in two: D(f'2{s} | 6-11 | 5+ krt. {s}, niet forcing.')
  D('2SA |  | Lebensohl: verplicht 3♣.')
  for s in R:
    if s==os: D(f'3{s} | 12+ | Fit, mancheforcing.{ex}')
    elif s==vs: D(f'3{s} | 12+ | Cuebid, mancheforcing: meestal fit of geen passend natuurlijk bod.')
    else: D(f'3{s} | 12+ | 5+ krt. {s}, mancheforcing.')
  D(f'3SA | 12+ | Om te spelen, mét stopper in {vs}.\n@{o} > ({ov}) > 2SA\n3♣ |  | Verplicht.\n@{o} > ({ov}) > 2SA > 3♣')
  D('pas | 0-5 | Zwak met ♣.')
  for s in R[1:]:
    if s==os: D(f'3{s} | 6-11 | Constructieve steun.')
    elif s!=vs and s not in two: D(f'3{s} | 6-11 | 5+ krt. {s}.')
  D(f'3SA | 12+ | Zonder stopper in {vs} (Slow Shows Stop).')
D('''# Lebensohl na 1SA (Fast Shows Stop)
@1SA
(dbl) |  | Tegenstander doubleert: system on. Redoublet is 8-9 pt. voor straf.
@1SA > (dbl)
= System on: de gewone antwoorden op 1SA blijven gelden.
rdbl | 8-9 | Straf.''')
for vs in R:
  D(f'''@1SA
(2{vs}) |  | Volgbod op 2-niveau: Lebensohl met Fast Shows Stop.
@1SA > (2{vs})
dbl | 8-9 | Straf, 8 goede of 9 pt. Denk aan kwetsbaarheid.''')
  for s in R:
    if R.index(s)>R.index(vs): D(f'2{s} | 0-7 | 5+ krt. {s}.')
  D('2SA |  | Lebensohl: verplicht 3♣.')
  for s in R: D(f'3{s} | 10+ | '+('Stayman, mancheforcing.' if s==vs else f'Eigen kleur {s}, mancheforcing.'))
  D(f'3SA | 10-14 | Om te spelen, mét stop in {vs}.\n@1SA > (2{vs}) > 2SA\n3♣ |  | Verplicht.\n@1SA > (2{vs}) > 2SA > 3♣')
  if vs!='♣': D('pas | 0-7 | 6+ krt. ♣.')
  for s in R[1:]:
    if s!=vs: D(f'3{s} | 0-7 | {6 if s=="♦" else 5}+ krt. {s}.')
  D(f'3SA | 10-14 | Zonder stop in {vs}.')
D('''# Basissysteem in een overzicht
@2♣
(2♦) |  | Tegenstander volgt 2♦.
(2♥) |  | Tegenstander volgt 2♥.
(2♠) |  | Tegenstander volgt 2♠.
@2♣ > (2♦)
= Verder system on.
pas | < 15 | Geen voorkeur.
@2♣ > (2♥)
= Verder system on.
pas | < 15 | Geen voorkeur.
dbl | 15-17 | Mogelijk straf.
@2♣ > (2♠)
= Verder system on.
pas | < 15 | Geen voorkeur.
dbl | 15-17 | Mogelijk straf.
3♥ | < 15 | Om te spelen.''')
for m in '♣♦':
  D(f'''# Wij openen en zij volgen
@1{m} > 1♥
(1♠) |  | Tegenstander volgt na het bijbod.
(dbl) |  | Tegenstander doubleert na het bijbod.
@1{m} > 1♥ > (dbl)
rdbl |  | Support-redoublet: 3 krt. ♥.
@1{m} > 1♥ > (1♠)
dbl |  | Supportdoublet: 3 krt. ♥.
1SA | 13-14 | Eventueel dekking in ♠.
2{m} | 11-14 | 6 krt. {m}.
2♥ | 12-14 | Fit in ♥.
2♠ | 18-19 | Geen dekking.
2SA | 18-19 | Met dekking.
3{m} | 15-17 | 6 krt. {m}.
3♥ | 15-17 | Fit in ♥.
@1{m} > 1♠
(dbl) |  | Tegenstander doubleert na het bijbod.
@1{m} > 1♠ > (dbl)
rdbl |  | Support-redoublet: 3 krt. ♠.''')
for v in '♥♠':
  u=O[v]
  D(f'''@1♣ > 1♦
(1{v}) |  | Tegenstander volgt na het bijbod.
@1♣ > 1♦ > (1{v})
pas | 11-14 | Evenwichtig, géén dekking.
dbl | 11-14 | 4 krt. {'♠' if v=='♥' else '♥'} en 5 krt. ♣.{' | Doublet en 1♠ tonen hier allebei 4 krt. ♠ en 5 krt. ♣. Wat is het verschil?' if v=='♥' else ''}
{'1♠ | 11-14 | 4 krt. ♠ en 5 krt. ♣.' if v=='♥' else ''}
1SA | 11-14 | Evenwichtig, met dekking.
2♣ | 11-14 | 6 krt. ♣.
2♦ | 13-17 | 5 krt. ♣ en 4 krt. ♦.
2{u} | 15-17 | 4 krt. {u} en 5 krt. ♣.
2SA | 18-19 | Elke hand. Vervolg: Stayman, Jacoby en transfer naar ♣/♦.
3♣ | 15-17 | 6 krt. ♣.
3SA | 18-19 | 6 krt. ♣, géén 4 krt. ♥/♠.''')
for o in ('1♣','1♦','1♥','1♠'):
  s=o[1]; hi=[x for x in R if R.index(x)>R.index(s)]; lo=[x for x in R if R.index(x)<R.index(s)]
  D(f'''@{o}
pas-pas-(dbl) |  | Partner past, tegenstander heropent met doublet. Jij bent weer aan de beurt.
@{o} > pas-pas-(dbl)
pas | 11-14 | Geen 4+ krt. in een hogere kleur.
rdbl | 18-19 | Onevenwichtige hand.''')
  for x in hi: D(f'1{x} | 11-14 | 4+ krt. {x}.')
  D('1SA | 18-19 | Evenwichtige hand.')
  for x in lo: D(f'2{x} | 11-17 | 5/4 krt. Let op kwetsbaarheid.')
  D(f"2{s} | {'11-14' if s in '♣♦' else '12-14'} | 6+ krt. {s}.")
# --- zij openen
D('''
% Zij openen
# Zij openen en wij volgen
@
(1♣) |  | Tegenpartij opent 1♣.
(1♦) |  | Tegenpartij opent 1♦.
(1♥) |  | Tegenpartij opent 1♥.
(1♠) |  | Tegenpartij opent 1♠.
(1SA sterk) | 15-17 | Tegenpartij opent een sterke 1SA.
(1SA zwak) | 11-14 | Tegenpartij opent een zwakke 1SA.
(2♦ zwak) |  | Reële zwakke 2♦.
(2♥) |  | Reële zwakke 2♥.
(2♠) |  | Reële zwakke 2♠.
(2♦ Multi) |  | Multi: hoge kleur nog onbekend.
(3 in een kleur) |  | Preëmptief op 3-niveau.
''')
def antw_dbl(p): D(f'''@{p} > dbl
= Na pas van de tegenpartij is bieden verplicht. Biedt de tegenpartij: pas 0-7, bieden 8-11, cuebid 12+.
zonder sprong | 0-7 | 4+ krt.
met sprong | 8-11 | 4+ krt.
cuebid | 12+ | ''')
def antw_volg(p): D(f'''@{p}
steun | 8-11 | Verhoging van partners kleur.
nieuwe kleur | 8-11 | 5+ krt.
cuebid | 12+ | Mancheforcing.''')
for s in R:
  p=f'(1{s})'; hi=[x for x in R if R.index(x)>R.index(s)]; un=[x for x in '♥♠' if x!=s]; mn=[x for x in '♣♦' if x!=s]
  D(f'''@{p}
dbl | 11-14, 16+ of 18+ | Drie mogelijkheden:\\n• 11-14 pt. met minimaal 3 krt. in elke niet-geboden kleur\\n• 16+ pt. met een eigen 5+ krt.\\n• 18+ pt. met een SA-verdeling | 15 punten met een take-outverdeling valt buiten alle drie de groepen (11-14, 16+, 18+). Doubleren?''' if s=='♣' else f'''@{p}
dbl | 11-14, 16+ of 18+ | Drie mogelijkheden:\\n• 11-14 pt. met minimaal 3 krt. in elke niet-geboden kleur\\n• 16+ pt. met een eigen 5+ krt.\\n• 18+ pt. met een SA-verdeling''')
  for x in hi: D(f'1{x} | 6-15 | 5+ krt. {x}. Kwetsbaar 10-15 pt. Constructief: met 11-15 pt. normaal op 1-niveau.')
  D(f"1SA | 8-15 | Raptor: 4 krt. {'/'.join(un)} en 5+ krt. {'/'.join(mn)}. Kwetsbaar 10-15 pt. Alleen direct na de opening; in de uitpas is 1SA reëel.")
  T={'♣':'''2♣ | 6-10 | 4+/4+ in ♥/♠.
2♦ | 6-10 | 5+ krt. ♦, obstructief.
2♥ | 6-10 | 5+ krt. ♥, obstructief.
2♠ | 6-10 | 5+ krt. ♠, obstructief.
2SA | 8-11 | 5/5 in ♥/♠.''','♦':'''2♣ | 8-15 | 5+ krt. ♣.
2♦ | 6-10 | 4+/4+ in ♥/♠.
2♥ | 6-10 | 5+ krt. ♥, obstructief.
2♠ | 6-10 | 5+ krt. ♠, obstructief.
2SA | 8-11 | 5/5 in ♥/♠.''','♥':'''2♣ | 8-15 | 5+ krt. ♣.
2♦ | 8-15 | 5+ krt. ♦.
2♥ | 6-10 | 5+ krt. ♠ en 5+ krt. ♣/♦. | Na 1♥ is deze tweekleurenhand 6-10 pt., na 1♠ is dezelfde afspraak 8-11 pt. Bewust verschil?
2♠ | 8-11 | 5+ krt. ♠.
2SA | 8-11 | 5/5 in ♣/♦.''','♠':'''2♣ | 8-15 | 5+ krt. ♣.
2♦ | 8-15 | 5+ krt. ♦.
2♥ | 8-15 | 5+ krt. ♥.
2♠ | 8-11 | 5+ krt. ♥ en 5+ krt. ♣/♦.
2SA | 8-11 | 5/5 in ♣/♦.'''}
  D(T[s]); antw_dbl(p)
  for x in hi: antw_volg(f'{p} > 1{x}')
  D(f'''@{p} > 1SA
bekende kleur | | Sign-off.
onbekende kleur | | Laagste bod: pass-or-correct.
cuebid | | Vraagt om dekking in {s}.
2SA | sterk | Met dekking in {s}.''')
  if s in '♣♦':
    for x in ('♦♥♠' if s=='♣' else '♥♠'):
      D(f'''@{p} > 2{x}
= Als partner heeft voorgepast mag dit volgbod ruimer: tot een goede 11 en incidenteel 12 pt. De vervolgen hieronder gelden dan.
3{x} |  | Competitief of preëmptief, niet inviterend.
cuebid |  | '''+('Maximale voorgepaste hand met goede ♦-steun en manche-interesse. Verder common sense.' if x=='♦' else f'Inviterend naar 4{x}: maximaal met goede troefsteun. Volgbieder biedt 3{x} met minimum, 4{x} met goede bovenkant of extra speelwaarde.')+('' if x=='♦' else f'\n4{x} |  | Om te spelen: sterke fit en duidelijke verdelingswaarde.'))
D('''@(1SA sterk)
= Multi Landy, 8-15 pt. (kwetsbaar 10-15). In de uitpas GEEN Multi Landy: alles reëel.
pas | 11-15 | Ook met een SA-verdeling.
dbl | 16-18 | SA-verdeling.
2♣ | 8-15 | 4+/4+ in ♥/♠.
2♦ | 8-15 | Minimaal 6 krt. ♥ of ♠.
2♥ | 8-15 | Muiderberg: ♥ met een lage kleur. | De lengtes van Muiderberg en de vervolgbiedingen op Multi Landy staan niet in het biedboek. Uitwerken?
2♠ | 8-15 | Muiderberg: ♠ met een lage kleur.
2SA | 8-15 | 5/5 in ♣/♦.
@(1SA zwak)
= Geen Multi Landy.
pas | 0-13 | Geen geschikte 5+ krt.
dbl | 14+ | Mogelijkheden:\\n• 14-17 pt. zonder eigen 5+ krt.\\n• 16+ pt. met een eigen 5+ krt.\\n• 18+ pt. met een SA-verdeling
2♣ | 8-15 | 5+ krt. ♣.
2♦ | 8-15 | 5+ krt. ♦.
2♥ | 8-15 | 5+ krt. ♥.
2♠ | 8-15 | 5+ krt. ♠.
# Na een reële preëmptieve opening op 2-niveau''')
for lab,s in (('(2♦ zwak)','♦'),('(2♥)','♥'),('(2♠)','♠')):
  D(f'''@{lab}
= Regel van 7: met ongeveer 13+ pt. mag je rekenen op zo'n 7 pt. bij partner. Kleurkwaliteit, verdeling, kwetsbaarheid en niveau wegen mee.
dbl | 13-15, 16+ of 19+ | Drie mogelijkheden:\\n• 13-15 pt. met minimaal 3 krt. in elke niet-geboden kleur\\n• 16+ pt. met een eigen 5+ krt.\\n• 19+ pt. met elke hand''')
  for x in R:
    if R.index(x)>R.index(s): D(f'2{x} | 10-15 | Goede 5+ krt. {x}. Circa 5 eigen slagen, kwetsbaar 5½.')
  D('2SA | 16-18 | Evenwichtig, dekking niet vereist. Vervolg zoals na de 2SA-opening; cuebid vraagt om dekking.')
  for x in R:
    D(f'3{x} | 16-18 | Cuebid, sterke take-outhand: kort in {s}, geen goede eigen 5+ krt.' if x==s else f'3{x} | 12-15 | Goede 5+ krt. {x}, liefst 6+. Circa 6 eigen slagen, kwetsbaar 6½.')
  W={'♦':['♣ met een hoge kleur','♥ en ♠','',''],'♥':['♣ en ♠','♦ en ♠','♣ en ♦',''],'♠':['♣ en ♥','♦ en ♥','','♣ en ♦']}[s]
  for x,w in zip(R,W): D(f'4{x} | 14+ | Wereldconventie: 5-5 in {w}, max. 5 verliezers, mancheforcing.' if w else f'4{x} |  | Om te spelen.')
  t2=[x for x in R if R.index(x)>R.index(s)]
  D(f'@{lab} > dbl\n= Na pas van de tegenpartij is bieden verplicht.')
  for x in t2: D(f'2{x} | 0-7 | 4+ krt. {x}.')
  D('2SA | 0-7 of 12+ | Lebensohl: verplicht 3♣.')
  for x in R: D(f'3{x} | 12+ | Cuebid, mancheforcing. Vraagt primair om dekking.' if x==s else f'3{x} | 8-11 | 4+ krt. {x}.')
  D(f'''3SA | 12+ | Manche, mét dekking in {s}.
@{lab} > dbl > 2SA
3♣ |  | Verplicht.
@{lab} > dbl > 2SA > 3♣
pas | 0-7 | Speelt ♣.
beste kleur | 0-7 | 4+ krt.
3SA | 12+ | Manche, zonder dekking in {s}.''')
  for x in t2: D(f'''@{lab} > 2{x}
pas | 0-7 | 
steun | 8-11 | 3+ krt. {x}.
nieuwe kleur | 8-11 | Goede 5+ krt. Alleen met 0-1 krt. {x}, of met 2 krt. {x} en een goede 6+ kleur.
2SA | 11-13 | Evenwichtig, met dekking.
cuebid | 12+ | Mancheforcing, vraagt primair om dekking.
3SA | 14-15 | Evenwichtig, met dekking.''')
D('''# Na een Multi 2♦-opening
@(2♦ Multi)
= Directe biedingen zijn begrensd. Met een sterke onevenwichtige hand (16+) pas je eerst en bied je later alsnog.
pas |  | Geen geschikt bod, óf een sterke hand die eerst meer informatie afwacht.
dbl | 13-15 | Krachttonend, geen take-out.
2♥ | 10-15 | Goede 5+ krt. ♥.
2♠ | 10-15 | Goede 5+ krt. ♠.
2SA | 16-18 | Evenwichtig. Vervolg zoals na de 2SA-opening.
3♣ | 12-15 | Goede 5+ krt. ♣, liefst 6+.
3♦ | 12-15 | Goede 5+ krt. ♦, liefst 6+.
3♥ | 12-15 | Goede 5+ krt. ♥, liefst 6+. | 2♥ is 10-15 en 3♥ is 12-15 pt. Met 12-15 en een 6-kaart kunnen beide. Welke kiest wie?
3♠ | 12-15 | Goede 5+ krt. ♠, liefst 6+.
# Na een preëmptieve opening op 3-niveau
@(3 in een kleur)
pas |  | Geen geschikte actie.
dbl | 16+ | Sterke hand die niet geschikt is voor 3SA.
3 eigen kleur | 13-15 | Goede 5+ krt.
3SA | 16-18 | Evenwichtig met dekking, om te spelen.
4 openingskleur | 16+ | Cuebid: sterke 5-5, beide hoog óf beide laag.
4 eigen kleur | 16+ | Goede 6+ krt.
% Slem en overig
# Slemonderzoek
@
Slemzone |  | Hoeveel punten samen?
Controles |  | Controlebiedingen bij vastgestelde troef.
4SA (troef) |  | RKC Blackwood 0314.
4SA (in SA) |  | Azen vragen bij een SA-contract.
@Slemzone
= Punten zijn een richtlijn. Extra waarde: 9+ troeven, singleton of renonce, lange slagenbron, AK-combinaties, tussenkaarten. Minder waarde: 4-3-3-3, verspreide heren, twijfelachtige controles.
troef, klein | 30-34 | Klein slem onderzoeken.
troef, groot | 35-37 | Groot slem onderzoeken.
SA, klein | 32-35 | Klein slem onderzoeken.
SA, groot | 36-37 | Groot slem onderzoeken.
@Controles
= Vanaf 3♠, economisch bieden. Een overgeslagen kleur ontkent in beginsel controle. Missen beide spelers controle in een kleur, stop dan in de manche.
1e controle |  | Aas of renonce. Altijd bieden.
2e controle |  | Heer of singleton. Goede tweede controles ook bieden.
@4SA (troef)
= Keycards: de vier azen en troefheer.
5♣ |  | 0 of 3 keycards.
5♦ |  | 1 of 4 keycards.
5♥ |  | 2 keycards zonder troefvrouw.
5♠ |  | 2 keycards met troefvrouw.
(tussenbod) |  | DOPI: doublet = 0/3, pas = 1/4. Daarna de gewone stappen.
(dbl) |  | ROPI: redoublet = 0/3, pas = 1/4. Daarna de gewone stappen.''')
for r in ('5♣','5♦'): D(f'''@4SA (troef) > {r}
eerstvolgende kleur |  | Vraagt naar troefvrouw (niet de troefkleur zelf). Alleen als je veilig in klein slem kunt stoppen.
@4SA (troef) > {r} > eerstvolgende kleur
1e stap |  | Geen troefvrouw.
2e stap |  | Troefvrouw, 0 heren.
hogere kleur |  | Troefvrouw met de heer in die kleur, óf de twee andere heren.''')
D('''@4SA (in SA)
5♣ |  | 0 of 3 azen.
5♦ |  | 1 of 4 azen.
5♥ |  | 2 azen.''')
for r in ('5♣','5♦','5♥'): D(f'''@4SA (in SA) > {r}
eerstvolgend bod |  | Vraagt heren: 1e stap 0, 2e 1, 3e 2, 4e 3, 5e 4 heren.''')
D('''# Overige conventies
@
5SA |  | Kwantitatief bij SA: met maximum 6SA.
4e kleur |  | Vierde kleur forcing.
Doublet |  | Verschijningsvormen van het doublet.
@4e kleur
= Openaar antwoordt in deze volgorde:\\n• eerst: dekking in de vierde kleur\\n• daarna: 3 krt. steun in partners eerste kleur\\n• als laatste: extra lengte of kracht
2-niveau | 10+ | Rondeforcing.
3-niveau of sprong | 13/14+ | Mancheforcing.
@Doublet
negatief |  | Tot en met 2♠.
support |  | 1x - pas - 1♥/♠ - tussenbod: doublet toont 3 krt. steun.
support-rdbl |  | 1x - pas - 1♥/♠ - doublet: redoublet toont 3 krt. steun.
# Uitkomen en signaleren
@
Uitkomst SA |  | Welke kaart tegen SA?
Uitkomst troef |  | Welke kaart tegen een troefcontract?
Signaleren |  | Aantal, Romeins en honneursignaal.
@Uitkomst SA
= Kies een kleur waarin je slagen kunt ontwikkelen en let op entrees.
goede serie |  | Hoogste van minimaal drie opeenvolgende kaarten met twee honneurs: HVB → H, VB10 → V, B109 → B.
interne serie |  | Hoogste van de interne serie: HB10 → B, H109 → 10, AVB10 → V.
driekaart |  | Met twee opeenvolgende honneurs de hoogste: HVx → H, VBx → V.
geen serie |  | 1e / 3e / 5e van boven; van een tweekaart de hoogste. HVxx(x) en VBxx(x) gelden niet als serie.
@Uitkomst troef
= Voorkom dat de uitkomst een slag weggeeft. Liever niet onder een heer uit, en ook onder een vrouw is minder aantrekkelijk.
serie |  | Twee of meer opeenvolgende honneurs: de hoogste. HVx → H, VBx → V, B10x → B.
interne serie |  | Hoogste van de interne serie: HB10 → B, H109 → 10, AVB10 → V.
geen serie |  | 1e / 3e / 5e van boven; van een tweekaart de hoogste.
@Signaleren
voorspelen |  | Partner of leider speelt voor: hoog-laag is een even aantal.
niet bekennen |  | Romeins en honneursignaal.
''')
# controle
from aanvul import aanvul
aanvul(rows,D)
import copy
def taal(rows):  # vakafkortingen voluit
  for r in rows:
    r['pt']={'zwakker dan MF':'< 13','< 12 of MF':'< 12 of sterk'}.get(r['pt'],r['pt'])
    t=r['tekst']
    for a,b in(('óf MF 12+ pt. met','óf 12+ pt. (mancheforcing) met'),('óf MF 16+ pt. zonder','óf 16+ pt. (mancheforcing) zonder'),('óf SF met 9 slagen','óf een sterke hand met 9 slagen')): t=t.replace(a,b)
    if '2♣ > 2♦' in r['na'] and '1SA' in r['na'] or '1♠ > 2♣ > 2♦' in r['na']:
      if r['bod'] in('3♣','3♦') and r['pt']=='< 13' and 'Niet sterk' not in t: t=t.rstrip('.')+'. Niet sterk genoeg voor de manche.'
    if r['bod']=='2♦' and r['na'].endswith('> 2♣') and t=='Verplicht.': t='Verplicht antwoord. Het zegt niets over de ♦ van openaar.'
    r['tekst']=t
taal(rows)
from besluit import besluit,BESLUITEN
oud={((r['na']+' > ' if r['na'] else '')+r['bod']+('' if r['bod'] else '#')):copy.deepcopy(r) for r in rows}
besluit(rows)
taal(rows)
from afspraak import velden,OPEN
kk=lambda r:(r['na']+' > ' if r['na'] else '')+r['bod']+('' if r['bod'] else '#')
f=lambda r:((r['pt']+(' pt. ' if re.search(r'[0-9+]$',r['pt']) else '. ') if r['pt'] else '')+r['tekst']).strip()
nw={kk(r):r for r in rows};d=[]
for k in list(dict.fromkeys(list(oud)+list(nw))):
  a,b=oud.get(k),nw.get(k)
  if not a or not b or f(a)!=f(b): d.append({'k':k,'was':f(a) if a else '','nu':f(b) if b else ''})
json.dump({'datum':'25 december 2026','besluiten':[{'groep':g,'punten':p} for g,p in BESLUITEN],'biedingen':d},open('besluiten.json','w'),ensure_ascii=False,indent=1)
print(len(d),'biedingen gewijzigd')

velden(rows)
import besluit as besluit_
from voorstel import voorstellen,punten,bundel,merk,punten2
besluit_.af3(rows);voorstellen(rows);punten(OPEN);bundel(rows,OPEN);punten2(rows,OPEN);besluit_.af4(rows);merk(rows)
json.dump(OPEN,open('open.json','w'),ensure_ascii=False,indent=1)
_K={(r['na']+' > ' if r['na'] else '')+r['bod'] for r in rows if r['bod']}
for o in OPEN:
  assert not o['na'] or o['na'] in _K,o['id']
  for x in o['raakt']: assert x in _K,(o['id'],x)
seen=set();err=[]
def val(b):
  m=re.match(r'\(?([1-7])(♣|♦|♥|♠|SA)',b); return int(m[1])*5+['♣','♦','♥','♠','SA'].index(m[2]) if m else None
full=set()
for r in rows:
  k=(r['na'],r['bod']); 
  if k in seen: err.append(('dubbel',k))
  seen.add(k)
  if r['bod']: full.add((r['na']+' > ' if r['na'] else '')+r['bod'])
for r in rows:
  if r['na'] and r['na'] not in full: err.append(('wees',r['na'],r['bod']))
  v=val(r['bod']); prev=[val(x) for x in r['na'].split(' > ') if val(x) is not None]
  if v is not None and prev and v<=max(prev): err.append(('onwettig',r['na'],r['bod']))
print(len(rows),'regels',sum('vraag' in r for r in rows),'vragen');print(*err,sep='\n')
0 or open('biedsysteem.json','w').write('[\n'+',\n'.join(json.dumps(r,ensure_ascii=False) for r in rows)+'\n]\n')

