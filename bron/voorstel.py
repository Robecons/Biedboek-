# Ingevulde voorstellen (vs) voor wat nog niet is vastgesteld, met een korte reden. Niets hiervan is een afspraak tot iemand het overneemt.
import re
NF,R1,MF='Niet forcing','Eén ronde forcing','Mancheforcing'
NAT,K='Natuurlijk','Kunstmatig'
ONV='Ongewijzigd: zoals in het vorige bod';GEEN='Geen extra informatie';GRENS='Geen vaste grens'
tp=lambda b:b.startswith('(') or b.startswith('pas-pas')
def hoogst(t):
  m=re.findall(r'\d+',t or ''); return int(m[-1]) if m else None
def regel(r):
  """geeft (forcing, reden, doel, aard, pt) ; None = geen mening"""
  na,b,t,pt=r['na'],r['bod'],r['tekst'],r['pt'];p=na.split(' > ') if na else [];d=len(p);lo=(re.match(r'\d+',pt) or [None])[0];lo=int(lo) if lo else None
  laatste=p[-1] if p else '';o=p[0] if p else '';F=None;W='';D=None;A=None;P=None
  def x(f,w,doel=None,aard=None,pt=None): return f,w,doel,aard,pt
  if b=='pas': return x(NF,'Pas beëindigt het bieden of laat de beslissing aan partner.',None,None,'< 15' if na in('2♥','2♠') else GRENS)
  # openingen
  if not na:
    if b in('1♣','1♦','1♥','1♠'): return x(NF,'Partner mag passen met 0-5 pt. zonder steun.',None,NAT)
    if b=='2♣': return x(R1,'Kan zwak of heel sterk zijn, dus partner moet antwoorden.',None,K)
    if b=='2♦': return x(R1,'Kan zwak of heel sterk zijn, dus partner moet antwoorden.',None,K)
    if b=='2SA': return x(NF,'De kracht is begrensd.',None,NAT)
    if b=='3SA': return x(NF,'Partner past als hij de andere kleuren stopt.',None,K,'9-12')
    return x(NF,'Preëmptief: partner beslist.',None,NAT,'< 12')
  if o=='3SA': return x(NF,'Openaar past of verbetert naar zijn eigen kleur.',None,K,GRENS)
  zijo=tp(o);tb=[i for i,q in enumerate(p) if tp(q)]
  if 'erplicht' in t[:10]: return x(R1 if b=='2♦' else NF,'Bijbieder heeft in jullie biedboek altijd een vervolg.' if b=='2♦' else 'Partner past met een zwakke hand in deze kleur.',None,K,GEEN)
  if t.startswith('Neemt de transfer aan. '): return x(NF,'Partner past met een zwakke hand.',None,K,GEEN)
  if 'splinter' in t.lower(): return x(MF,'11-12 tegenover 14-15 pt. met een singleton is genoeg voor de manche.',None,K)
  if t.startswith('Reverse'): return x(R1,'',None,NAT)
  if 'ancheforcing' in t and 'óf' not in t and 'niet' not in t.lower(): return x(MF,'',None,K if b=='cuebid' else NAT,'15+')
  if t.startswith(('Support',)): return x(R1,'Toont 3 krt. steun; partner kiest het contract.',None,K,'Elke kracht')
  if tb==[1] and ('Inverted minors gelden hier niet' in t or b=='1SA' and 'hoeft niet' in t): return x(NF,f'Begrensd op {pt.split("-")[-1]} pt.; openaar mag passen.',None,NAT)
  if re.fullmatch(r'1[♣♦] > 1[♥♠] > \(dbl\)',na) and b!='rdbl': return x(NF,f'Begrensd op {pt.split("-")[-1]} pt.; partner mag passen.',None,NAT)
  if tb==[1] and o in('1♥','1♠') and b[1:]==o[1:] and re.match(r'[34]\+ krt',t): return x(NF,'Om te spelen.','Eindbod',NAT) if b[0]=='4' else x(NF,'De kracht is begrensd.',None,NAT)
  # wij openen, zonder tussenbod
  if not zijo and not tb:
    if o=='1♥' and d==1 or o=='1♠' and d==1:
      if b in('1♠',) or b=='2♠' or(o=='1♠' and b=='2♥'): return x(R1,'Een nieuwe kleur zonder bovengrens; openaar biedt door.' if b!='1♠' else 'Openaar weet nog niet hoe jouw kleuren liggen en biedt door.',None,NAT)
      if b=='1SA': return x(NF,'Begrensd op 10 pt.; openaar mag passen.',None,NAT)
      if b in('2♣','2♦'): return x(R1,'Relay zonder bovengrens.',None,K)
      if b=='2SA': return x(NF,'11-12 pt. nodigt uit; openaar past met een minimum.','Inviterend',NAT)
      if b=='3SA' or b[0]=='4': return x(NF,'Om te spelen.','Eindbod',NAT)
      return x(NF,'De kracht is begrensd.',None,NAT)
    if d==1 and o in('1♣','1♦'):
      if b=='1♦': return x(R1,'Kan mancheforcing zijn, dus openaar moet bieden.',None,K)
      if b in('1♥','1♠'): return x(R1,'Een nieuwe kleur op 1-niveau zonder bovengrens.',None,NAT)
      if b=='1SA': return x(NF,'Begrensd op 10 pt.',None,NAT)
      if b=='2♣' and o=='1♦': return x(R1,'Kan mancheforcing zijn, dus openaar moet bieden.',None,NAT)
      if b[1:]==o[1:] and b[0]=='2': return x(R1,'Inverted minor met 11-12 pt.: jullie zoeken eerst of 3SA kan.',None,NAT)
      if b=='2SA': return x(NF,'11-12 pt. nodigt uit; openaar past met een minimum.','Inviterend',NAT)
      if b=='3SA': return x(NF,'Om te spelen.','Eindbod',NAT)
      return x(NF,'De kracht is begrensd.',None,NAT)
    if na in('1♣ > 2♣','1♦ > 2♦'):
      if '-stop' in t: return x(R1,'Openaar zoekt 3SA; bijbieder moet door.',None,K,'12+')
      if 'Tweede kleur' in t: return x(R1,'Openaar zoekt nog het beste contract.',None,NAT,'12+')
      return x(NF,'Minimum; bijbieder heeft ook hooguit 12 pt.',None,NAT)
    if o in('1♣','1♦') and d==2 and p[1] in('1♥','1♠'):
      if b=='2SA': return x(MF,'18-19 plus minstens 6 pt. is samen minstens 24.',None,NAT)
      if b=='2♠' and pt=='18-19': return x(MF,'18-19 plus minstens 6 pt. is samen minstens 24.',None,NAT)
      if pt=='15-17': return x(NF,'Uitnodiging: partner past met een minimum.','Inviterend',NAT)
      if pt=='18-19': return x(NF,'De manche is geboden.','Eindbod',NAT)
      return x(NF,'Minimum; partner mag passen.',None,NAT)
    if na=='1♣ > 1♦' or na=='1♦ > 2♣':
      z=na=='1♦ > 2♣'
      if b[0]=='3' and b!='3SA': return x(MF,'15-17 plus minstens 10 pt. is genoeg voor de manche.',None,NAT) if z else x(NF,'Uitnodiging: 1♦ kan zwak zijn.','Inviterend',NAT)
      if b=='3SA': return x(NF,'Om te spelen.','Eindbod',NAT)
      return x(NF,'Minimum; partner mag passen met 10-11 pt.' if z else 'Minimum; 1♦ kan zwak zijn.',None,NAT)
    if o in('1♣','1♦') and d in(3,4) and p[1] in('1♥','1♠') and p[2]=='2'+p[1][1:] and (d==3 or p[3]=='3'+p[1][1:]):
      if b[0]=='3': return x(NF,'Uitnodiging: openaar past met een minimum.','Inviterend',NAT)
      return x(NF,'De manche is geboden.','Eindbod',NAT)
    if d==3 and laatste=='2SA' and p[1] in('1♥','1♠'): return x(MF,'2SA was al genoeg voor de manche.',None,K,'6+')
    if d>=4 and p[2]=='2SA' and p[3]=='3♣': return x(MF,'Samen minstens 24 pt.',None,K if b=='3♦' else NAT)
    if d>=4 and p[3]=='2♣' and laatste=='2♦' and p[2] in('1SA','1♠'):
      return x(NF,'Uitnodiging: openaar past met een minimum.','Inviterend',NAT) if pt=='11-12' else x(NF,'Niet sterk genoeg voor de manche: openaar kiest een kleur.',None,NAT)
    if d>=4 and p[3]=='2♦':
      if b=='3SA': return x(NF,'Openaar past of verbetert naar 4 in de hoge kleur.',None,NAT)
      return x(MF,'2♦ was mancheforcing.',None,NAT,ONV)
    if na in('1♥ > 2♥','1♠ > 2♠'):
      if b in('3♥','3♠') and b[1]==o[1]: return x(NF,'',None,NAT)
      return x(R1,'Partner kiest tussen 3 en 4 in de troefkleur.','Inviterend',K if b=='2SA' else NAT)
    if na.startswith(('1♥ > 2♥','1♠ > 2♠')): return x(NF,'Antwoord op de uitnodiging.','Eindbod' if b[0]=='4' else None,NAT)
    if na=='1♥ > 1♠': 
      if b in('3♠','3♥'): return x(NF,'Uitnodiging: partner past met een minimum.','Inviterend',NAT)
      if b=='4♠': return x(NF,'De manche is geboden.','Eindbod',NAT)
      return x(MF,'',None,NAT) if b[0]=='3' else x(NF,'Minimum; partner mag passen.',None,NAT)
    if na=='1♠ > 2♥': return x(NF,'Minimum; partner past met 10-11 pt.' if b=='2SA' else 'Om te spelen.',None if b=='2SA' else 'Eindbod',NAT)
    if o=='1SA':
      if na=='1SA > 2♣': return x(R1,'Je kunt niet in deze kunstmatige kleur spelen.',None,K) if b in('3♣','3♦') else x(NF,'Bijbieder past met een zwakke hand.',None,NAT)
      if na=='1SA > 2♣ > 2♦': return x(NF,'Uitnodiging: openaar past met een minimum.','Inviterend',NAT) if b[0]=='3' else x(NF,'Zwak: openaar past of kiest de andere hoge kleur.',None,NAT)
      if na in('1SA > 2♠','1SA > 2SA'): return x(R1,'Bijbieder moet kiezen: 3 in zijn kleur of 3SA.' if b!='3♦' else '',None,K,ONV) if 'goede steun:' in t and t.startswith('Toont') else x(NF,'',None,K,ONV)
      if na in('1SA > 2♦','1SA > 2♥'): return x(NF,'Partner past met een heel zwakke hand.',None,NAT)
      if d==3 and p[1] in('2♦','2♥'):
        if b=='2SA': return x(NF,'Uitnodiging: openaar past met een minimum.','Inviterend',NAT)
        if b=='3SA': return x(NF,'Openaar past, of kiest 4 in de hoge kleur met 3 krt. steun.',None,NAT)
        return x(NF,'De manche is geboden.','Eindbod',NAT)
      if d==3 and p[1] in('3♦','3♥'):
        if b in('4♣','4♦'): return x(MF,'Nog geen manche geboden, dus openaar kiest.',None,NAT)
        return x(NF,'Openaar past of kiest de andere kleur.',None,NAT)
    if o=='2SA':
      if na=='2SA':
        if b=='3♣': return x(MF,'Vanaf 5 pt. is er genoeg voor de manche.',None,K,'5+')
        if b in('3♦','3♥'): return x(R1,'Openaar moet de transfer aannemen.',None,K)
        if b=='3♠': return x(R1,'',None,K)
        if b=='3SA': return x(NF,'',None,K)
        if b in('4♣','4♦'): return x(R1,'Sleminvite onder de manche: openaar moet kiezen.','Inviterend',NAT,'8+')
        return x(NF,'Openaar past met een minimum.','Inviterend',NAT,'8+')
      if na=='2SA > 3♣': return x(MF,'3♣ was mancheforcing.',None,K if b=='3♦' else NAT,ONV) if b!='3SA' else x(NF,'Bijbieder past of biedt slem.',None,NAT,ONV)
      if na=='2SA > 3♣ > 3♦': return x(NF,'Om te spelen.','Eindbod',NAT,ONV) if b=='3SA' else x(MF,'Openaar kiest de manche.',None,K,ONV)
      if na=='2SA > 3♠ > 4♣': return x(NF,'Om te spelen.','Eindbod',NAT,ONV)
      return x(NF,'De manche is geboden.',None,NAT)
    if o=='2♣':
      if na=='2♣':
        if b=='2♦': return x(R1,'Openaar moet zijn hand vertellen.',None,K)
        if b=='2SA': return x(R1,'Openaar moet antwoorden.',None,K)
        return x(NF,'Met de zwakke hand past openaar.',None,NAT)
      if na=='2♣ > 2SA':
        return x(NF,'Bijbieder kiest het contract.',None,NAT) if b=='3SA' else x(R1,'Beschrijft de verdeling; bijbieder kiest.',None,K)
      if b=='2SA': return x(NF,'Begrensd; partner past alleen met 0-1 pt.',None,NAT)
      if b[0]=='3': return x(NF,'Semi-manche forcing: partner past alleen als hij geen slag kan bijdragen.','Inviterend',NAT,'Sterk, telt in slagen')
      return x(NF,'De manche is geboden.' if b in('4♥','4♠') else 'Partner biedt 5 met één slag.',None if b in('4♣','4♦') else 'Eindbod',NAT,'Sterk, telt in slagen')
    if o=='2♦':
      if na=='2♦': return x(NF,'',None,K,'10-13, met steun in ♥') if b=='2♠' else x(R1,'Openaar moet antwoorden.',None,K)
      if na=='2♦ > 2♥':
        if b=='2♠': return x(NF,'Zwak: partner past meestal.',None,NAT)
        if b=='2SA': return x(NF,'Begrensd; partner mag passen.',None,NAT)
        if b in('3♣','3♦'): return x(NF,'Partner past zonder bruikbare slagen.',None,NAT,'Sterk, telt in slagen')
        if b in('3♥','3♠'): return x(NF,'Semiforcing: partner past alleen als hij geen slag kan bijdragen.','Inviterend',NAT,'Sterk, telt in slagen')
        return x(R1,'Partner moet een kleur kiezen.',None,K,'Sterk, telt in slagen')
      if na=='2♦ > 2♠': return x(NF,'Partner past met een minimum.' if b=='3♥' else 'De manche is geboden.',None if b=='3♥' else 'Eindbod',NAT)
      if na=='2♦ > 2SA':
        if b=='3SA': return x(R1,'Samen minstens 40 pt.: partner biedt slem.',None,NAT)
        return x(R1,'Partner kiest tussen deelscore en manche.',None,K) if pt=='9-10' else x(MF,'11 plus minstens 15 pt. is genoeg voor de manche.',None,K)
    if o in('2♥','2♠'):
      if d==1:
        if b=='2SA': return x(R1,'Openaar moet antwoorden.',None,K)
        if b[1:]==o[1:]: return x(NF,'Openaar past.','Eindbod' if b[0]=='4' else None,NAT,'< 15')
        if 'mancheforcing' in t: return x(MF,'',None,NAT,'15+')
        return x(NF,'',None,NAT,'< 15')
      if b=='3SA': return x(NF,'Partner past of kiest 4 in de hoge kleur.',None,NAT)
      if b=='3'+o[1] : return x(NF,'Minimum; partner kiest.',None,NAT)
      return x(MF,'9-11 plus minstens 15 pt. is genoeg voor de manche.',None,K) if pt=='9-11' else x(R1,'Partner kiest het contract.',None,K)
  # wij openen, tussenbod
  if not zijo and tb:
    i=tb[-1];n=d-1-i;v=p[i]
    if o=='2♣': return x(NF,'Laat de beslissing aan openaar.' if b=='dbl' else '',None,NAT)
    if o=='1SA':
      if n==0:
        if b in('dbl','rdbl'): return x(NF,'Voor straf: partner past.',None,NAT)
        return x(NF,'Zwak: openaar past.',None,NAT)
      if b=='3SA': return x(NF,'Openaar past met een stop en zoekt anders verder.',None,NAT)
      return x(NF,'Zwak: openaar past.','Eindbod',NAT)
    if v.startswith('pas-pas'):
      if b=='rdbl': return x(R1,'Toont kracht; partner moet iets doen als zij uitnemen.',None,K)
      return x(NF,'Partner had al gepast.',None,NAT)
    if d>=3 and i==2 or(d==3): # openaar aan bod na bijbod
      if na.startswith(('1♣ > 1♦','1♦ > 1♥ > (1♠)','1♣ > 1♥ > (1♠)')):
        if b=='dbl': return x(R1,'Toont 4 krt. ♥; partner kiest.',None,K)
        if b=='2♠' and pt=='18-19': return x(MF,'Hun kleur bieden: vraagt om dekking, samen minstens 24 pt.',None,K)
        if b=='2SA': return x(NF,'1♦ kan zwak zijn, dus partner mag passen.',None,NAT) if p[1]=='1♦' else x(MF,'18-19 plus minstens 6 pt. is samen minstens 24.',None,NAT)
        if pt=='15-17': return x(NF,'Uitnodiging: partner past met een minimum.','Inviterend',NAT)
        return x(NF,'De kracht is begrensd.',None,NAT)
    if n==0:
      if b=='dbl':
        if t.startswith('Straf'): return x(NF,'Voor straf: partner past.',None,NAT)
        return x(R1,'Negatief doublet: openaar moet bieden.',None,K)
      if t.startswith('Hun kleur: '): return x(R1,'Hun kleur bieden is kunstmatig: openaar moet kiezen.','Inviterend',K)
      if b=='2SA' and 'Lebensohl: ' in t: return x(R1,'',None,K,'0-11, of 12+ zonder stopper')
      if b=='2SA': return x(NF,'11-12 pt. nodigt uit; openaar past met een minimum.','Inviterend',NAT)
      if b=='3SA': return x(NF,'Om te spelen.','Eindbod',NAT)
      if b=='1SA': return x(NF,'Begrensd op 10 pt.',None,NAT)
      if b in('1♥','1♠') or pt=='10+': return x(R1,'Een nieuwe kleur zonder bovengrens.',None,NAT)
      return x(NF,'Begrensd op 11 pt.; openaar mag passen.',None,NAT)
    if n==1 and b!='3♣' or n==2:
      if b=='3SA': return x(NF,'Openaar past met een stopper en zoekt anders verder.',None,NAT)
      return x(NF,'Begrensd op 11 pt.; openaar mag passen.',None,NAT)
  # zij openen
  if zijo:
    if d==1:
      k=o.strip('()');sterk=pt in('16+','16-18')
      if b=='dbl':
        if 'SA' in o: return x(NF,'Toont kracht: partner mag voor straf passen.',None,NAT)
        if 'Multi' in o: return x(R1,'Hun 2♦ is kunstmatig, dus partner past niet zomaar.',None,K)
        return x(R1,'Informatiedoublet: partner moet bieden.',None,K)
      if b=='1SA': return x(R1,'Raptor: partner moet een kleur kiezen.',None,K)
      if b=='4 openingskleur' or t.startswith('Cuebid'): return x(R1,'Hun kleur: partner moet kiezen.',None,K)
      if b=='2SA' and '5/5' in t: return x(R1,'Partner moet een kleur kiezen.',None,K)
      if '4+/4+' in t or t.startswith(('Minimaal 6 krt. ♥ of ♠','5+ krt. ♠ en 5+ krt. ♣/♦','5+ krt. ♥ en 5+ krt. ♣/♦')): return x(R1,'Partner moet een kleur kiezen.',None,K)
      if t.startswith('Muiderberg'): return x(NF,'Partner past met steun in de hoge kleur.',None,NAT)
      if b in('2SA','3SA'): return x(NF,'De kracht is begrensd.',None,NAT)
      return x(NF,'Volgbod met begrensde kracht.',None,NAT,GRENS)
    l=laatste
    if tp(l) and b=='dbl': return x(R1,'Partner moet een kleur kiezen.',None,K)
    if b=='cuebid':
      if l=='1SA': return x(R1,'Partner moet antwoorden.',None,K,'12+')
      if l in('2♦','2♥','2♠') and not r['pt']: return x(R1,'Partner kiest tussen deelscore en manche.','Inviterend',K,'10-11')
      return x(MF,'12+ pt. tegenover een openingshand.',None,K)
    if l=='dbl':
      if b=='3SA': return x(NF,'Om te spelen.','Eindbod',NAT)
      return x(NF,'Uitnodiging: partner past met een minimum.','Inviterend',NAT) if pt=='8-11' else x(NF,'Zwak antwoord op het doublet.',None,NAT)
    if l=='3♣':
      return x(NF,'Doubleerder past met dekking en zoekt anders verder.',None,NAT) if b=='3SA' else x(NF,'Zwak: om te spelen.','Eindbod',NAT)
    if l=='1SA':
      if b=='2SA': return x(NF,'Uitnodiging naar 3SA.','Inviterend',NAT)
      return x(NF,'Om te spelen.','Eindbod',NAT,'0-11') if b=='bekende kleur' else x(NF,'Partner past of verbetert.',None,K,'0-11')
    if b=='steun': return x(NF,'Uitnodiging: partner past met een minimum.','Inviterend',NAT)
    if b=='nieuwe kleur': return x(NF,'Begrensd op 11 pt.; partner mag passen.',None,NAT)
    if b=='2SA': return x(NF,'Uitnodiging naar 3SA.','Inviterend',NAT)
    if b=='3SA': return x(NF,'Om te spelen.','Eindbod',NAT)
    if b[0] in '34': return x(NF,'Partner past.','Eindbod' if b[0]=='4' else None,NAT,GRENS)
def voorstellen(rows):
  G={r['bod']:r.get('groep') for r in rows if not r['na'] and r['bod']};n=0;mis=[]
  for r in rows:
    b=r['bod']
    if not b or tp(b) or G.get((r['na'] or b).split(' > ')[0]) in('Slem en overig','Niet spelen'): continue
    if b=='2SA' and re.match('Evenwichtig|Elke hand',r['tekst']) and r.get('aard')=='Kunstmatig': r['aard']=None
    if (r['na'],b) in(('2♣ > 2SA','3♥'),('2♣ > 2SA','3♠')): r['aard']=None
    wat=[f for f in('forcing','aard') if not r.get(f)]
    if b=='pas': wat=[f for f in wat if f!='aard']
    if not r['pt'] and not r.get('vol') and (b!='pas' or not r['na'].endswith('4♣')): wat.append('pt')
    if not wat: continue
    z=regel(r)
    if not z: mis.append((r['na'],b,r['tekst'][:40]));continue
    f,w,doel,aard,pt=z;v={}
    f=r.get('forcing') or f
    if 'forcing' in wat: v['forcing']=f; v['pas']='Ja' if f==NF else 'Nee'
    if 'forcing' in wat and doel and not r.get('doel'): v['doel']=doel
    if 'aard' in wat: v['aard']=aard
    if 'pt' in wat:
      if not pt: mis.append(('PT',r['na'],b,r['tekst'][:50]))
      else: v['pt']=pt
    if any(q is None for q in v.values()): mis.append(('LEEG',r['na'],b,v))
    r['vs']=v; n+=1
    if 'forcing' in v and w: r['vsw']=w
  print(n,'biedingen met ingevuld voorstel');print(*mis,sep='\n');return n
# ---- open punten: keuzes die direct verwerkt kunnen worden
def N(k,t,pt='',verd='',f=NF,aard=NAT,doel=''):
  s={'tekst':t,'pt':pt,'forcing':f,'pas':'Ja' if f==NF else 'Nee','aard':aard,'vol':True,'basis':'biedboek'}
  if verd: s['verd']=verd
  if doel: s['doel']=doel
  return {'k':k,'set':s}
def S(k,**s): return {'k':k,'set':s}
def bij(k,**s): return {'k':k,'bij':s}
def ver(k,*l): return {'k':k,'ver':[list(x) for x in l]}
weg=lambda k:{'k':k,'set':{'weg':True}}
def punten(OPEN):
  O={o['id']:o for o in OPEN};A='1SA > '
  def kz(id,*l,advies=0,reden=None):
    O[id]['keuzes']=[{'t':t,'sets':s} for t,s in l];O[id]['advies']=advies;O[id].pop('voorstel',None);O[id]['reden']=reden
  s54='• 5-4 in ♥ en ♠'
  kz('vijfvier',('T/m 9 pt. via 2♣. Vanaf 10 pt. via 3♦ (5 krt. ♥) of 3♥ (5 krt. ♠).',[ver(A+'2♣',[s54,'• 5-4 in ♥ en ♠, t/m 9 pt.']),*[bij(A+x,uitz='Met 5-4 in ♥ en ♠ gaat 2♣ voor t/m 9 pt., en 3♦/3♥ vanaf 10 pt.') for x in('2♦','2♥')],*[bij(A+x,vw='Met 5-5 vanaf 9 pt., met 5-4 in ♥ en ♠ vanaf 10 pt.') for x in('3♦','3♥')],S(A+'3♣',uitz='Met 5-4 in ♥ en ♠ bied je 3♦ (5 krt. ♥) of 3♥ (5 krt. ♠).'),S(A+'2♣',uitz='Vanaf 10 pt. met een 4 krt. ♥/♠ bied je 3♣. Met 5-4 in ♥ en ♠ bied je dan 3♦ of 3♥.'),*[S(A+x+' > 3SA',pt='10+',blijf=True) for x in('3♦ > 3♥','3♥ > 3♠')]]),
   ('Altijd Jacoby met de 5 krt.; de 4 krt. laat je dan zitten.',[ver(A+'2♣',['\n'+s54,'']),*[bij(A+x,vw='Ook met 4 krt. in de andere hoge kleur.') for x in('2♦','2♥')],ver(A+'3♦',['5 krt. ♥ met 4 krt. ♠, of ','']),ver(A+'3♥',['5 krt. ♠ met 4 krt. ♥, of ','']),S(A+'3♣',uitz='Met 5-4 in ♥ en ♠ gaat Jacoby voor.'),*[weg(A+'2♣ > 2♦ > '+x) for x in('2♥','2♠','3♥','3♠')],weg(A+'3♦ > 3♥ > 3SA'),weg(A+'3♥ > 3♠ > 3SA')]),
   reden='Elke route in het biedboek krijgt dan een eigen plek en je vindt ook de fit in de 4 krt. Met de voorbeeldhand bied je 3♥.')
  g='• 4-4-4-1 met minder dan 8 pt.'
  kz('4441',('Alleen met een singleton ♣.',[ver(A+'2♣',[g,'• 4-4-4-1 met singleton ♣ en minder dan 8 pt.']),S(A+'2♣ > 2♦ > pas',verd='4-4-4-1 met singleton ♣.')]),('Met elke 4-4-4-1.',[ver(A+'2♣',[g,'• elke 4-4-4-1 met minder dan 8 pt.']),S(A+'2♣ > 2♦ > pas',verd='Elke 4-4-4-1.')]),reden='Dan heb je na 2♦, 2♥ en 2♠ altijd 4 krt. steun en kun je veilig passen.')
  r1=[]
  for b,M in(('3♣','♥'),('3♦','♠'),('3♥','♥'),('3♠','♠')):
    q=A+'2♣ > '+b+' > '
    r1.append(N(q+('pas' if b[1]==M else '3'+M),f'Zwak: speelt 3{M}.','0-7',doel='Eindbod'))
    r1+= [N(q+'3SA',f'Geen fit in {M}: om te spelen.','8-9',f'Hooguit 2 krt. {M}.',doel='Eindbod'),N(q+'4'+M,f'Fit in {M}: naar de manche.','8-9',f'3+ krt. {M}.',doel='Eindbod')]
  kz('sprongantwoord',('Zwak: 3 in de getoonde kleur of passen. Met 8-9 pt.: 4 in die kleur met 3 krt. steun, anders 3SA.',r1),('Openaar springt niet meer: met een 5 krt. hoog biedt hij gewoon 2♥ of 2♠.',[*[weg(A+'2♣ > '+x) for x in('3♣','3♦','3♥','3♠')],S(A+'2♣ > 2♥',tekst='4 of 5 krt. ♥. Kan ook 4 krt. ♠ hebben.',verd='4 of 5 krt. ♥; ♠ hooguit 4 krt.'),S(A+'2♣ > 2♠',tekst='4 of 5 krt. ♠ en geen 4 krt. ♥.',verd='4 of 5 krt. ♠; ♥ hooguit 3 krt.')]),reden='Dit past bij wat er al staat. Met een zwakke hand kom je wel soms op 3-niveau terecht.')
  G='Goede punten: een 5 krt., of minstens twee tienen of negens bij je honneurs. Een 4-3-3-3 is nooit goed.'
  kz('goede',('Goed = een 5 krt., of minstens twee tienen of negens bij je honneurs. Een 4-3-3-3 is nooit goed.',[bij(k,vw=G) for k in O['goede']['raakt']]),('Eigen inzicht, zonder vaste regel.',[bij(k,vw='Goede punten: eigen inzicht, zonder vaste regel.') for k in O['goede']['raakt']]),reden='Jullie noemen bij slem al vergelijkbare kenmerken.')
  kz('vijfvijf',('Altijd via 3♥ (♠ eerst), daarna 4♥.',[ver(A+'3♦',['5 krt. ♥ met een andere 5 krt.','5 krt. ♥ met 5 krt. ♣/♦.']),weg(A+'3♦ > 3♥ > 4♥'),bij(A+'3♥',vw='Met 5-5 in ♥ en ♠ begin je hier.')]),('Altijd via 3♦ (♥ eerst), daarna 4♥.',[ver(A+'3♥',['5 krt. ♠ met een andere 5 krt.','5 krt. ♠ met 5 krt. ♣/♦.']),weg(A+'3♥ > 3♠ > 4♥'),bij(A+'3♦',vw='Met 5-5 in ♥ en ♠ begin je hier.')]),reden='Na 3♥ – 3♠ – 4♥ kan openaar passen of 4♠ kiezen, allebei de manche.')
  O['slem1sa']['raakt']=['1SA','1SA > 3SA'];O['slem1sa']['hand']=['AH4','HV5','HB83','V62']
  kz('slem1sa',('15 pt.: 3SA. 16-17 pt.: 4SA als uitnodiging. 18+ pt.: 6SA.',[S(A+'3SA',pt='10-15',blijf=True),N(A+'4SA','Nodigt uit voor 6SA. Openaar past met een minimum.','16-17','Vlakke hand zonder 4 krt. hoog.',doel='Inviterend'),N(A+'4SA > pas','Minimum.','14-15',doel='Eindbod'),N(A+'4SA > 6SA','Maximum.','16-17',doel='Eindbod'),N(A+'6SA','Samen minstens 32 pt.','18+','Vlakke hand.',doel='Eindbod')]),
   ('4SA vraagt azen, zoals nu in het slemhoofdstuk staat.',[N(A+'4SA','Vraagt azen. Antwoorden: 5♣ = 0 of 3, 5♦ = 1 of 4, 5♥ = 2.','15+',f=R1,aard=K)]),reden='Slem in SA vraagt samen 32 pt. Tegenover 14-17 pt. is 15 dan net te weinig en 18 altijd genoeg. De voorbeeldhand (18 pt.) biedt 6SA. Let op: 4SA direct na 1SA vraagt dan geen azen.')
  O['zeslaag']['raakt']+=['1SA > 2♣','1SA > 3SA'];O['zeslaag']['hand']=['84','H6','A32','HB9764']
  kz('zeslaag',('8-9 pt.: via 2♣ inviteren. 10+ pt.: direct 3SA.',[ver(A+'2♣',['(daarna 2SA)','(daarna 2SA); ook met een 6 krt. ♣/♦']),bij(A+'3SA',vw='Mag een 6 krt. ♣/♦ bevatten.')]),('De transfer ook met 8+ pt. gebruiken en daarna 3SA bieden.',[*[S(A+x,pt='0+',tekst=f'Transfer: 6 krt. {m}, zwak of vanaf 8 pt.') for x,m in(('2♠','♣'),('2SA','♦'))],*[S(A+x,oefuit=True) for x in('2♣','3SA')]]),reden='De transfers blijven dan altijd zwak. De voorbeeldhand (11 pt.) biedt 3SA.')
  O['zesvier']['hand']=['HB9743','V863','8','72']
  kz('zesvier',('Behandelen als een 6 krt.: Jacoby.',[bij(A+x,vw='Ook met 6-4 in ♥ en ♠: transfer naar de 6 krt.') for x in('2♦','2♥')]),('Behandelen als 5-4.',[bij(A+x,uitz='Met 6-4 in ♥ en ♠: bied zoals met 5-4.') for x in('2♦','2♥')]),reden='Een 6 krt. is altijd een goede troefkleur tegenover 1SA. De voorbeeldhand biedt 2♥ en past op 2♠.')
  kz('2sa19',('Met 19 pt. 2SA, behalve met een 4 krt. ♦ of een 5 krt. ♥/♠.',[bij('2SA',vw='19 pt. alleen zonder 4 krt. ♦ en zonder 5 krt. ♥/♠.'),bij('1♣',uitz='Evenwichtig met 19 pt. en zonder 4 krt. ♦: open 2SA.')]),('Met 19 pt. altijd eerst 1 in een kleur.',[S('2SA',tekst='Evenwichtig.',vw='Met 19 pt. open je 1 in een kleur en bied je daarna 2SA.')]),reden='Dit volgt de tekst van het biedboek het nauwst: het gaat om handen die anders 1♣ met weinig ♣ zouden openen.')
  kz('multi9',('Openaar biedt zijn kleur op 4-niveau.',[N('2♦ > 2SA > 4'+m,f'9 slagen in {m}.','Sterk, telt in slagen',f=NF if m in '♥♠' else R1) for m in '♣♦♥♠']),('♣/♦ op 4-niveau; ♥/♠ eerst zoals een maximum (3♠/3♥) en daarna doorbieden.',[*[N('2♦ > 2SA > 4'+m,f'9 slagen in {m}.','Sterk, telt in slagen',f=R1) for m in '♣♦'],bij('2♦ > 2SA > 3♥',vw='Kan ook 9 slagen in ♠ zijn: openaar biedt daarna door.'),bij('2♦ > 2SA > 3♠',vw='Kan ook 9 slagen in ♥ zijn: openaar biedt daarna door.')]),reden='Eén bod laat dan meteen kleur en kracht zien.')
  L='(1SA sterk) > ';u=[]
  u+=[N(L+'2♣ > 2♦','Even lang in ♥ en ♠: vraagt partner naar zijn langste.','0-11',f=R1,aard=K),N(L+'2♣ > 2♥','Voorkeur voor ♥.','0-11','Langer in ♥.'),N(L+'2♣ > 2♠','Voorkeur voor ♠.','0-11','Langer in ♠.'),N(L+'2♣ > 3♥','Uitnodiging met steun in ♥.','8-11','4+ krt. ♥.',doel='Inviterend'),N(L+'2♣ > 3♠','Uitnodiging met steun in ♠.','8-11','4+ krt. ♠.',doel='Inviterend')]
  u+=[N(L+'2♦ > 2♥','Partner past met ♥ of verbetert naar 2♠.','0-11',aard=K),N(L+'2♦ > 2♠','Kansen op de manche als partner ♥ heeft. Partner past met ♠.','8-11','Steun in ♥.',aard=K),N(L+'2♦ > 2SA','Vraagt naar kleur en kracht.','12+',f=R1,aard=K)]
  for M in '♥♠': u+=[N(L+f'2{M} > pas',f'Speelt 2{M}.','0-9',doel='Eindbod'),N(L+f'2{M} > 2SA','Vraagt naar de lage kleur.','10+',f=R1,aard=K),N(L+f'2{M} > 3♣','Partner past met ♣ of verbetert naar 3♦.','0-9',f'Kort in {M}.',aard=K),N(L+f'2{M} > 3{M}',f'Verhoogt met steun in {M}.','6-9',f'4 krt. {M}.')]
  u+=[N(L+'2SA > 3♣','Voorkeur voor ♣.','0-11'),N(L+'2SA > 3♦','Voorkeur voor ♦.','0-11')]
  kz('landy',('Een compleet setje antwoorden: voorkeur bieden, uitnodigen met een sprong, en 2SA als sterke vraag.',u),('Alleen voorkeur bieden, zonder uitnodigingen of vragen.',[x for x in u if x['set']['pt'] in('0-11','0-9')]),reden='Hiermee vind je bijna altijd de goede kleur en mis je minder manches. De losse antwoorden kun je daarna per bod aanpassen.')
  O['landy']['onduidelijk']='Hoe biedt partner daarna verder?';O['4441']['onduidelijk']=O['4441']['onduidelijk']
# ---- gewone aanvullingen direct verwerken; alleen echte keuzes blijven open, gebundeld per vraag
def bundel(rows,OPEN):
  V={(r['na']+' > ' if r['na'] else '')+r['bod']:r for r in rows if r['bod']}
  def F(k,f):
    s={'forcing':f,'pas':'Ja' if f==NF else 'Nee'};v=V[k].get('vs',{})
    s['doel']=v.get('doel','') if f==v.get('forcing') else ''
    return S(k,**s)
  oud={r['bod'] for r in rows}
  ks=lambda f:[k for k,r in V.items() if r.get('vs',{}).get('forcing') and f(k,r)]
  G=[]
  def g(id,titel,na,l,vast,vraag,a,b,reden,hand=None,soort='Forcing'):
    l=list(l);assert l,id
    o=dict(id=id,soort=soort,titel=titel,na=na,raakt=l,vast=vast,onduidelijk=vraag,keuzes=[{'t':t,'sets':[F(k,f) for k in l]} for t,f in(a,b)],advies=0,reden=reden,groep=True)
    if hand:o['hand']=hand
    G.append(o)
  g('g2sa','Openaar toont 18-19 punten','1♣ > 1♥ > 2SA',ks(lambda k,r:r['pt']=='18-19' and r['vs']['forcing']==MF and len(k.split(' > ')) in(3,4) and k.split(' > ')[1] in('1♥','1♠') and r['bod'] in('2SA','2♠')),'2SA is 18-19 pt. en evenwichtig. 2♠ na 1♥ is 18-19 pt. met 4 krt. ♠; na hun 1♠ is het 18-19 pt. zonder dekking.','Mag partner passen met een minimale 1♥ of 1♠?',('Nee, dit is mancheforcing.',MF),('Ja, partner mag passen met 6 pt.',NF),'18-19 plus minstens 6 pt. is samen minstens 24.')
  g('g10','Antwoord met 10+ punten op 1♥ of 1♠','1♥ > 2♣',['1♥ > 2♣','1♥ > 2♦','1♥ > 2♠','1♠ > 2♣','1♠ > 2♦','1♠ > 2♥'],'Deze biedingen beloven 10+ pt.','Hoe ver is dit forcing?',('Eén ronde forcing: met 10-11 pt. mag je onder de manche stoppen.',R1),('Mancheforcing.',MF),'10-11 tegenover een minimale opening is vaak te weinig voor de manche.')
  g('g1s','1♠ na 1♥','1♥ > 1♠',['1♥ > 1♠'],'1♠ is 6-9 pt. met 4+ krt. ♠ en geen fit.','Moet openaar altijd bieden, ook al is 1♠ begrensd op 9 pt.?',('Ja, één ronde forcing.',R1),('Nee, openaar mag passen met een minimum.',NF),'Openaar kan nog 18-19 pt. hebben, en zo hoef je nooit te twijfelen.')
  g('ginv','Inverted minor: 1♣ – 2♣ en 1♦ – 2♦','1♣ > 2♣',['1♣ > 2♣','1♦ > 2♦'],'Het bod is 11-12 pt. met steun en zonder 4 krt. hoog.','Mag openaar passen?',('Nee, één ronde forcing.',R1),('Ja, met een minimum.',NF),'Openaar kan dan eerst zijn stops tonen, zoals het biedboek beschrijft.')
  g('g8','Sterke hand met 8 of 9 slagen','2♣ > 2♦ > 3♥',ks(lambda k,r:r['tekst'].startswith(('Semi-manche forcing, 8','Semiforcing, 9'))),'Het biedboek noemt dit "semi-manche forcing" of "semiforcing".','Wat betekent dat voor partner?',('Partner mag passen, maar alleen als hij geen slag kan bijdragen.',NF),('Partner moet nog één keer bieden.',R1),'Met 8 slagen is een partner zonder een enkele slag niet genoeg voor de manche.')
  g('g23','2SA met 23-24 punten','2♣ > 2♦ > 2SA',ks(lambda k,r:k.startswith('2♣ > 2') and r['bod']=='2SA' and r['pt']=='23-24'),'Openaar toont 23-24 pt. en een evenwichtige hand.','Mag partner passen?',('Ja, met 0-1 pt.',NF),('Nee, mancheforcing.',MF),'Met 0-1 pt. zijn er samen vaak maar 24. Vanaf 2 pt. bied je gewoon door.')
  g('gvrij','Nieuwe kleur na hun volgbod, 8-11 punten','1♥ > (2♣) > 2♦',ks(lambda k,r:'(' in k and not k.startswith('(') and r['pt']=='8-11' and re.match(r'5(/6|\+)? krt',r['tekst']) and len(k.split(' > '))==3 and '(1SA)' not in k),'Je toont een 5 krt. en 8-11 pt.','Mag openaar passen?',('Ja, het bod is begrensd op 11 pt.',NF),('Nee, één ronde forcing.',R1),'De bovengrens van 11 pt. staat al vast. Met meer punten begin je met een doublet of een sterker bod.')
  g('gvolg','Nieuwe kleur na ons volgbod, 8-11 punten','(1♣) > 1♥',ks(lambda k,r:r['bod']=='nieuwe kleur'),'Partner volgt, jij biedt een nieuwe kleur met een 5+ krt. en 8-11 pt.','Mag partner passen?',('Ja, het bod is begrensd op 11 pt.',NF),('Nee, één ronde forcing.',R1),'Vanaf 12 pt. gebruik je de cuebid.')
  g('gdrie','1♦ – 2♣ – 3♦','1♦ > 2♣ > 3♦',['1♦ > 2♣ > 3♦'],'3♦ is 15-17 pt. met 6 krt. ♦, 2♣ is minstens 10 pt.','Mag partner passen?',('Nee, mancheforcing.',MF),('Ja, met precies 10 pt.',NF),'Samen hebben jullie minstens 25 pt.')
  g('gmdbl','Doublet op hun Multi 2♦','(2♦ Multi) > dbl',['(2♦ Multi) > dbl'],'Het doublet toont 13-15 pt. en is geen informatiedoublet.','Mag partner passen?',('Nee, partner moet bieden.',R1),('Ja, met een lange ♦.',NF),'Hun 2♦ zegt niets over ♦, dus 2♦ gedoubleerd is zelden een goed contract.')
  def h(id,titel,na,l,vast,vraag,a,b,reden):
    G.append(dict(id=id,soort='Kracht',titel=titel,na=na,raakt=l,vast=vast,onduidelijk=vraag,keuzes=[{'t':t,'sets':[S(k,pt=p) for k in l]} for t,p in(a,b)],advies=0,reden=reden,groep=True))
  h('gm2s','Multi: 2♠ als antwoord op 2♦','2♦ > 2♠',['2♦ > 2♠'],'2♠ toont een kansrijke manche als openaar ♥ heeft.','Hoeveel punten hoort daarbij?',('10-13 pt. met steun in ♥.','10-13, met steun in ♥'),('Geen vaste grens: speelkracht en steun in ♥ bepalen het.','Geen vaste grens, met steun in ♥'),'Vanaf 14 pt. bied je 2SA.')
  # besloten op 26 december 2026, afwijkend van het eerste voorstel (10-13 pt.)
  G[-1]['keuzes'][0]={'t':'2♠ is 12-14 pt. met minstens 3 krt. ♥. 2♥ is t/m 11 pt., of zonder steun in ♥. 2SA is vanaf 15 pt.','sets':[S('2♦ > 2♠',pt='12-14',verd='Minstens 3 krt. ♥.'),S('2♦ > 2♥',vw='Met 3+ krt. ♥ is het hooguit 11 pt.; met 12-14 pt. bied je dan 2♠.'),S('2♦ > 2SA',pt='15+',blijf=True)]}
  G[-1]['reden']='Met minstens negen harten samen is de manche vaak al met 23-24 pt. goed te spelen. Vanaf 15 pt. bied je 2SA.'
  h('gslem','2SA – 4 in een kleur als sleminvite','2SA > 4♣',['2SA > 4'+m for m in '♣♦♥'],'Je hebt een 6 krt. en nodigt uit voor slem.','Vanaf hoeveel punten doe je dat?',('Vanaf 8 pt.','8+'),('Vanaf 10 pt.','10+'),'Met een 6 krt. en 20-22 pt. tegenover je is 8 pt. al genoeg om uit te nodigen.')
  # doorgetrokken biedingen
  for id,na,t in(('d1','1♣ > 1♦','Herbieding van openaar na 1♣ – 1♦'),('d2','1♦ > 2♣','Herbieding van openaar na 1♦ – 2♣'),('d3','1♦ > 1♥','1♦ – 1♥ – 2♠')):
    l=[k for k,r in V.items() if r.get('voorstel') and r['na']==na];assert l,id
    G.append(dict(id=id,soort='Nog bevestigen',titel=t,na=na,raakt=l,toonbod=True,vast='Deze biedingen stonden niet in het Word-biedboek. Ik heb ze doorgetrokken uit een vergelijkbare serie.' if len(l)>1 else 'Dit bod stond niet in het Word-biedboek. Het is doorgetrokken uit een vergelijkbare serie.',onduidelijk='Willen jullie ze zo spelen?' if len(l)>1 else 'Willen jullie het zo spelen?',
      keuzes=[{'t':'Ja, zo vastleggen.','sets':[S(k,voorstel=False) for k in l]},{'t':'Nee, uit het biedboek halen.','sets':[weg(k) for k in l]}],advies=0,reden='De biedingen sluiten aan op de afspraken na 1♥ en 1♠.',groep=True))
  # besloten op 26 december 2026: na 1♣ - 1♦ anders dan het voorstel, na 1♦ - 2♣ met 2SA erbij
  n='1♣ > 1♦ > ';q=next(o for o in G if o['id']=='d1')
  q['keuzes'][0]={'t':'1♥/1♠ is 16-19 pt. met minstens 5 krt. ♣ en forcing. 1SA is 12-13 pt. en vlak. 2♣ is 11-15 pt. met 6 krt. ♣, of 5 krt. ♣ met een singleton of renonce. 3♣ en 3SA beloven 6 krt. ♣.','sets':
    [S(n+'1'+M,pt='16-19',tekst=f'4 krt. {M} en minstens 5 krt. ♣. Eén ronde forcing.',verd=f'4 krt. {M}, 5+ krt. ♣.',forcing=R1,pas='Nee',voorstel=False,blijf=True) for M in '♥♠']+
    [S(n+'2♣',pt='11-15',tekst='6 krt. ♣, of 5 krt. ♣ met een singleton of renonce.',voorstel=False,blijf=True),S(n+'3♣',voorstel=False),S(n+'3SA',voorstel=False)]}
  q['reden']='Partner heeft door Walsh meestal geen vierkaart hoog. Daarom toon je die alleen met een sterke hand.'
  q=next(o for o in G if o['id']=='d2');q['keuzes'][0]['t']='Ja, zo vastleggen, met 2SA als 12-13 pt., vlak en niet forcing.'
  G[-1]['vast']=G[-1]['vast'].replace('Ik heb ze','Ze zijn');G[-2]['vast']=G[-2]['vast'].replace('Ik heb ze','Ze zijn');G[-3]['vast']=G[-3]['vast'].replace('Ik heb ze','Ze zijn')
  open_f={k for o in G if o['soort']=='Forcing' for k in o['raakt']};open_p={k for o in G if o['soort']=='Kracht' for k in o['raakt']}
  n=0
  for k,r in V.items():
    v=r.pop('vs',None)
    if not v: continue
    if 'forcing' not in v and 'doel' in v: pass
    blijf={}
    if k in open_f:
      for x in('forcing','pas','doel'):
        if x in v: blijf[x]=v.pop(x)
      assert blijf.get('forcing'),k
    if k in open_p: blijf['pt']=v.pop('pt')
    r.update(v)
    if v: r['aan']=[x for x in('forcing','aard','pt') if x in v];n+=1
    if blijf: r['vs']=blijf
  OPEN+=G
  print(n,'aangevuld;',sum('vs' in r for r in rows),'geel;',len(OPEN),'vragen;',[(o['id'],len(o['raakt'])) for o in G])
# ---- controle tegen het Word-biedboek (25-12-2026): alles wat er niet letterlijk in staat, krijgt een merkteken
MAGPT={ONV,GEEN,'Sterk, telt in slagen','0-11, of 12+ zonder stopper'}
LF=re.compile(r'[Mm]ancheforcing|[Rr]ondeforcing|[Nn]iet forcing|[Oo]m te spelen|Sign-off|(Openaar|Partner) past|[Vv]erplicht')
LD=re.compile(r'nviterend|itnodig|invit|[Oo]m te spelen|Sign-off')
def merk(rows):
  G={r['bod']:r.get('groep') for r in rows if not r['na'] and r['bod']};n=0
  for r in rows:
    b=r['bod']
    if not b or tp(b) or G.get((r['na'] or b).split(' > ')[0]) in('Slem en overig','Niet spelen'): continue
    a=set(r.get('aan',[]));v=r.get('vs',{})
    if 'pt' in a and r['pt'] not in MAGPT: r['pt']='';a.discard('pt')
    if r.get('forcing') and not LF.search(r['tekst']): a.add('forcing')
    if LF.search(r['tekst']) : a.discard('forcing')
    if r.get('aard'): a.add('aard')
    if r.get('doel') and not LD.search(r['tekst']): a.add('doel')
    r.pop('basis',None);r['aan']=[x for x in('forcing','aard','doel','pt') if x in a and x not in v];n+=bool(r['aan'])
    if not r['aan']: r.pop('aan')
  print(n,'met merkteken')
def punten2(rows,OPEN):
  V={(r['na']+' > ' if r['na'] else '')+r['bod']:r for r in rows if r['bod']}
  # 4SA en 6SA na 1SA staan in de basis, zodat er ook oefenvragen over kunnen zijn
  for o in OPEN:
    if o['id']=='slem1sa':
      for x in o['keuzes'][0]['sets']:
        if x['k']!='1SA > 3SA': V[x['k']].update(x['set'])
  l=['2SA > 4'+m for m in '♣♦♥♠']
  for k in l: V[k]['aard']=None;V[k].setdefault('vs',{})['aard']=NAT
  q='2SA > 3♠ > 4♣'
  # besloten op 26 december 2026: transfers, en ♣ met sleminteresse via 3♠
  tr=[S('2SA > 4'+a,aard=K,forcing=R1,pas='Nee',tekst=f'Transfer: 6 krt. {b} met sleminteresse. Vervolg: common sense.',verd=f'6 krt. {b}.',blijf=True) for a,b in(('♣','♦'),('♦','♥'),('♥','♠'))]+[weg('2SA > 4♠'),
    S('2SA > 3♠',pt='0-4, of 8+ met ♣',tekst='6 krt. ♣/♦ met 0-4 pt., om in die kleur te spelen. Of een 6 krt. ♣ met sleminteresse, vanaf 8 pt.',vw='Na 4♣ vertelt je volgende bod welke hand je hebt.\nMet 0-4 pt. en maar een 5 krt. ♣/♦ pas je op 2SA. Met 5-7 pt. ga je via 3♣ naar 3SA.',blijf=True),
    S(q,tekst='Verplicht. Zwak: partner past of biedt 4♦. Met ♣ en sleminteresse: 4♥ of 4SA.',blijf=True),
    N(q+' > 4♥','6 krt. ♣ met sleminteresse. Zegt niets over ♥.','8+','6 krt. ♣.',f=R1,aard=K,doel='Inviterend'),
    N(q+' > 4♥ > 4SA','Maximum: vraagt azen.','',f=R1,aard=K),N(q+' > 4♥ > 5♣','Minimum.','',doel='Eindbod'),N(q+' > 4♥ > 6♣','Maximum: klein slem.','',doel='Eindbod'),
    N(q+' > 4SA','Lange ♣: wil naar slem. RKC 0314 met ♣ als troef.','','Lange ♣.',f=R1,aard=K)]
  OPEN.append(dict(id='c2sa4',soort='Tegenstrijdig of geen voorrang',groep=True,titel='2SA – 4♣/4♦/4♥/4♠: eigen kleur of transfer?',na='2SA > 4♣',raakt=l,vast='Je hebt een 6 krt. en sleminteresse.',onduidelijk='Het Word-biedboek zegt twee dingen: in het overzicht zijn 3♠ t/m 4♥ transfers, in het hoofdstuk over 2SA bied je je eigen 6 krt. Wat geldt?',
    keuzes=[{'t':'Transfer: 4♣ toont ♦, 4♦ toont ♥ en 4♥ toont ♠. Met ♣ bied je 3♠, en na 4♣ dan 4♥ (sleminteresse) of 4SA (RKC 0314 met ♣ als troef).','sets':tr},{'t':'Je biedt je eigen 6 krt.','sets':[S(k,aard=NAT) for k in l]}],advies=0,reden='Zo heeft elke kleur een eigen route en blijft 4SA azen vragen.'))
  for x in tr:   # staan in de basis, zodat er oefenvragen over kunnen zijn
    if x['k'] in(q+' > 4♥',q+' > 4SA'):
      for a in('vsw','doel','aan'): V[x['k']].pop(a,None)
      V[x['k']].update(x['set'])
  r=V['2SA > 4SA'];r.pop('vsw',None);r.pop('doel',None);r.update(forcing=R1,pas='Nee',aard=K);V['2SA > 5SA'].update(doel='Inviterend',vsw='Openaar past met een minimum.')   # besloten op 28 december 2026
  for b in('5♣','5♦','5♥','5♠'):   # antwoorden op RKC: alleen op 5♣, de troefkleur, kan partner passen
    r=V[q+' > 4SA > '+b];r.pop('vsw',None);r.pop('doel',None);r.update(forcing=NF if b=='5♣' else R1,pas='Ja' if b=='5♣' else 'Nee',aard=K)
  p=[N('2♣ > 2♥ > pas','Zwakke hand.','6-10'),N('2♣ > 2♠ > pas','Zwakke hand.','6-10')]
  OPEN.append(dict(id='c2kl',soort='Ontbreekt',titel='2♣ – 2♦: welke hoge kleur biedt openaar?',na='2♣ > 2♦',raakt=['2♣ > 2♦'],vast='2♦ zegt: geen voorkeur voor ♥ of ♠. Openaar heeft meestal 6-10 pt. met beide hoge kleuren.',onduidelijk='Het Word-biedboek noemt niet wat openaar met de zwakke hand doet.',hand=['HV84','AB963','72','84'],
    keuzes=[{'t':'Zijn langste hoge kleur; met 4-4 biedt hij 2♥.','sets':p+[N('2♣ > 2♦ > 2♥','Zwak: ♥ is het langst, of 4-4.','6-10'),N('2♣ > 2♦ > 2♠','Zwak: ♠ is het langst.','6-10')]},{'t':'Zijn langste hoge kleur; met 4-4 biedt hij de beste.','sets':p+[N('2♣ > 2♦ > 2♥','Zwak: ♥ is het langst, of 4-4 met de beste ♥.','6-10'),N('2♣ > 2♦ > 2♠','Zwak: ♠ is het langst, of 4-4 met de beste ♠.','6-10')]}],advies=0,reden='Een vaste regel is het makkelijkst te onthouden. De voorbeeldhand biedt 2♥.'))
  for x in OPEN[-1]['keuzes'][0]['sets']: V[x['k']].update(x['set'])   # staan in de basis, zodat er oefenvragen over kunnen zijn
  st=[k for k,r in V.items() if r['tekst'].startswith('Steun: 4 krt.') and r['pt']=='12-14' and not k.startswith('1♥') and '(' not in k]
  OPEN.append(dict(id='c4steun',soort='Onduidelijk',titel='Hoeveel steun voor partners hoge kleur?',na='1♣ > 1♥',raakt=st,vast='Steun is 12-14, 15-17 of 18-19 pt., afhankelijk van de hoogte.',onduidelijk='Belooft 2♥ of 2♠ altijd een 4 krt.? Dat staat niet in het Word-biedboek.',
    keuzes=[{'t':'Meestal 4 krt., maar 2♥ of 2♠ mag met 3 krt. en een singleton of renonce. 3 en 4 in de kleur beloven altijd 4 krt.','sets':[S(k,tekst=f'Steun: 4 krt. {k[-1]}, of 3 krt. met een singleton of renonce.',blijf=True) for k in st]},{'t':'Ja, altijd 4 krt.','sets':[S(k,bev4=True) for k in st]}],advies=0,reden='Met 5-4-3-1 is er anders geen passend bod.'))
  t=[k for k in V if re.match(r'\(1[♣♦♠]\) > dbl > \(2.\) > dbl$',k)];assert len(t)==3
  for k in t: V[k]['voorstel']=True
  OPEN.append(dict(id='cterug',soort='Nog bevestigen',groep=True,titel='Teruggekaatst doublet na andere openingen',na='(1♠) > dbl > (2♠)',raakt=t,toonbod=True,vast='Jullie hebben afgesproken: na (1♥) – dbl – (2♥) is doublet 8+ pt. en laat je partner kiezen.',onduidelijk='Geldt dat ook als zij 1♣, 1♦ of 1♠ openen? Dat is er zonder jullie bevestiging bij gezet.',
    keuzes=[{'t':'Ja, na elke opening hetzelfde.','sets':[S(k,voorstel=False) for k in t]},{'t':'Nee, alleen na 1♥.','sets':[weg(x) for k in t for x in(k,k.rsplit(' > ',1)[0])]}],advies=0,reden='Eén regel voor alle openingen is het makkelijkst.'))
