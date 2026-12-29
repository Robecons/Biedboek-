# Oefenbundels per thema: verwijst per onderwerp naar bestaande vragen in vragen.json.
# De indeling kijkt naar het biedverloop en het juiste bod van elke vraag, niet naar het lijstje waar de vraag in staat.
import json,re
from keuzes import stelsel
from soorten import soorten,WAT,NIVEAU
V=json.load(open('vragen.json'));REC={(r['na'],r['bod']):r for r in stelsel().values()}
HP=dict(A=4,H=3,V=2,B=1)
# Zelfde sleutel als vkey in app.js. Hieraan hangt ook de voortgang op het toestel: niet veranderen.
def vid(v): return v['na']+v.get('tekst','')+v['bod']+'.'.join(v.get('h') or [])
def pt(v): return sum(HP.get(x,0) for s in v.get('h') or [] for x in s)
M='[♥♠]';L='[♣♦]';K='[♣♦♥♠]'
# Waar de afspraak staat: na een tussenbod soms bij het biedverloop zonder tussenbod (system on, of steun met fit)
def plek(v): return v['als'] if 'als' in v and (v['na'],v['bod']) not in REC else v['na']
def r(na,bod='.*'):  # vraag past als het biedverloop en het juiste bod allebei passen
  a,b=re.compile(na),re.compile(bod);return lambda v:not v.get('kop') and 'so' not in v and bool(a.fullmatch(plek(v)) and b.fullmatch(v['bod']))
def kop(k,t=''): return lambda v:v.get('kop')==k and t in v['tekst']
steunlaag=lambda v:of(r(rf'1♣ > \(1{K}\)','[23]♣'),r(rf'1♦ > \(1{K}\)','[23]♦'))(v)
def of(*f): return lambda v:any(g(v) for g in f)
# Zonder de extra vragen uit slem.py, zodat dit onderwerp en ieders niveau erin gelijk blijven
def oud(*f): return lambda v:v.get('vl')!='kwant' and of(*f)(v)
# De vragen uit openen.py, antw.py, zijop.py, basis4.py, basis5.py, basis6.py, basis7.py, basis8.py en basis9.py horen bij de thema's 'openen', 'vervolg' en 'nahun' en nergens anders
def open_(i): return lambda v:v.get('vl')==i and 'so' in v
# id, titel, omschrijving, onderwerpen: (id, naam na het antwoord, conventie voor de uitleg of None, regel)
BUNDELS=[
('openen','Openen of passen','Jij mag als eerste bieden. Open je, en waarmee?',[
 ('open1','Openen met 1 in een kleur',None,open_('open1')),
 ('regel20','De regel van 20',None,open_('regel20')),
 ('open1sa','Openen met 1SA, of net niet',None,open_('open1sa')),
 ('open2sa','Openen met 2SA, of net niet',None,open_('open2sa')),
 ('open3','Preventief openen op 3-niveau',None,open_('open3')),
 ('passen','Passen als eerste',None,open_('passen'))]),
('vervolg','Het vervolg op onze opening','Partner of jij hebt geopend. Pas je, of bied je door?',[
 ('antwpas','Passen of antwoorden op partners 1 in een kleur',None,open_('antwpas')),
 ('steunhw','Partners 1♥ of 1♠ steunen: korte kleuren tellen mee',None,open_('steunhw')),
 ('tel4','Na een fit: ook in ♣ en ♦ en na 1SA tellen korte kleuren mee',None,open_('tel4')),
 ('walsh2','Na 1♣: ♥ en ♠ voor langere ♦','walsh',open_('walsh2')),
 ('her2','Openaars tweede bod: de grenzen',None,open_('her2')),
 ('na1sa2','Antwoorder na openaars 1♠ of 1SA',None,open_('na1sa2')),
 ('na1sa4','Antwoorder na 1♥/1♠ - 1SA en openaars tweede bod',None,open_('na1sa4')),
 ('na2laag','Na openaars 2♣ of 2♦: passen of naar SA',None,open_('na2laag')),
 ('na2hoog','Na de sprong naar 2♥ of 2♠',None,open_('na2hoog')),
 ('na1hsa','Openaar na 1♥ - 1SA en 1♠ - 1SA',None,open_('na1hsa')),
 ('na1lsa','Openaar na partners 1SA of 2SA',None,open_('na1lsa')),
 ('grens','Net wel of net niet genoeg punten',None,open_('grens')),
 ('tr2sa','Openaar na 2SA - 3♥',None,open_('tr2sa')),
 ('zwakpas','Passen op 2♥ of 2♠',None,open_('zwakpas'))]),
('nahun','Volgen, doubleren of passen','Zij openen, of ze volgen op onze opening. Doe je mee?',[
 ('naop','Na hun 1 in een kleur',None,open_('naop')),
 ('nazwak1','Na hun zwakke 1SA',None,open_('nazwak1')),
 ('nazwak2','Na hun zwakke 2: volgen, doubleren of passen',None,open_('nazwak2')),
 ('navolg2','Na hun volgbod: supportdoublet of 1SA','support',open_('navolg2')),
 ('navolg3','Na hun volgbod op 2-niveau: doubleren of je eigen kleur',None,open_('navolg3')),
 ('grens2','Na hun volgbod: net genoeg punten',None,open_('grens2'))]),
('sa','Na onze SA-opening','Vragen naar een hoge kleur, transfers of gewoon SA, na 1SA en 2SA.',[
 ('stayman','Stayman','stayman',of(r('1SA','2♣'),r('1SA > 2♣( > .*)?'))),
 ('jacoby','Jacoby-transfer','jacoby',of(r('[12]SA > 2[♦♥]( > .*)?|2SA > 3[♦♥]( > .*)?'),r('1SA','2[♦♥]'),r('2SA','3[♦♥]'))),
 ('minor','Transfer naar ♣ en ♦','minor',of(r('1SA','2♠|2SA'),r('1SA > (2♠|2SA)'))),
 ('niemeijer','Niemeijer','niemeijer',of(r('[12]SA','3♣'),r('[12]SA > 3♣( > .*)?'))),
 ('sa2','Na onze 2SA-opening','sa2',r('2SA( > .*)?')),
 ('tweehoog','Tweekleurenhand met manchekracht',None,of(r('1SA','3[♦♥]'),r('1SA > 3[♦♥]( > .*)?'))),
 ('gewoon1sa','Geen conventie: passen of SA na 1SA',None,oud(r('1SA','pas|[346]SA'),r('1SA > 4SA'))),
 ('kwant','4SA als uitnodiging na 1SA','azen',of(r('1SA','[46]SA'),r('1SA > 4SA'),lambda v:v.get('vl')=='kwant'))]),
('laag','Na onze opening in een lage kleur','Antwoorden op 1♣ en 1♦, en hoe het daarna verdergaat.',[
 ('walsh','Walsh','walsh',r('1♣',f'1[♦♥♠]')),
 ('inverted','Inverted minors','inverted',of(r('1♣','[23]♣'),r('1♦','[23]♦'))),
 ('invertedna','Vervolg na inverted minors','inverted',r('1♣ > 2♣|1♦ > 2♦')),
 ('nasteun','Herwaarderen na steun van de openaar',None,r('1[♣♦] > (1♥ > 2♥|1♠ > 2♠)( > .*)?')),
 ('naopen','Openaar na het antwoord op 1♣ of 1♦',None,r('1♣ > 1♦|1♦ > 2♣|1[♣♦] > 1[♥♠]')),
 ('gewoonlaag','Gewoon antwoord op 1♣ of 1♦',None,of(r('1[♣♦]','[123]SA'),r('1♣','2[♦♥♠]'),r('1♦',f'1{M}|2[♣♥♠]|3♣')))]),
('hoog','Na onze opening in een hoge kleur','Met of zonder fit na 1♥ en 1♠: hoe sterk ben je en wat vertel je?',[
 ('major','Major-verhogingen','major',of(r('1♥','[234]♥'),r('1♠','[234]♠'))),
 ('trial','Trial bids en het vervolg na een verhoging','major',r('(1♥ > 2♥|1♠ > 2♠)( > .*)?')),
 ('relay','2♣/2♦-relay','relay',r('1'+M,'2'+L)),
 ('gewoonhoog','Gewoon antwoord zonder fit',None,of(r('1♥','1♠|2♠|[123]SA|3'+L),r('1♠','2♥|[123]SA|3'+L))),
 ('na1s','Openaar na 1♥ – 1♠',None,r('1♥ > 1♠'))]),
('zonderfit','Verder bieden zonder gevonden fit','Na de herbieding van de openaar alsnog de beste speelsoort zoeken.',[
 ('twoway','Two-way checkback','twoway',r(f'1{L} > 1{M} > 1SA( > .*)?')),
 ('checkback2','Checkback na 2SA','checkback2',r(f'1{L} > 1{M} > 2SA( > .*)?')),
 ('vierde','Vierde kleur forcing','vierde',of(kop('Wat antwoord je op de vierde kleur?'),kop('Hoeveel punten beloof je met de vierde kleur?')))]),
('twee','Onze bijzondere 2-openingen','Welke opening past bij je hand, en hoe gaat het verder?',[
 ('tweeklaver','2♣: zwak hoog of sterk','tweeklaver',of(r('','2♣'),r('2♣( > .*)?'))),
 ('multi','2♦ Multi','multi',of(r('','2♦'),r('2♦( > .*)?'))),
 ('strict','Zwakke 2♥/2♠','strict',of(r('','2'+M),r(f'2{M}( > .*)?'))),
 ('gewoonopen','Geen 2-opening: 1♥, 1♠, 3♥ of pas',None,r('','[13][♥♠]|pas'))]),
('tussen','Zij bieden tussen','Wij openen en de tegenpartij mengt zich erin.',[
 ('negatief','Negatief doublet of een eigen kleur','negatief',lambda v:r(rf'1{L} > \((1{K}|2♣)\)')(v) and not steunlaag(v) and v['bod']!='1SA'),
 ('sa1volg','1SA na een volgbod',None,r(rf'1{L} > \(1{K}\)','1SA')),
 ('steunlaag','Steun voor onze lage kleur','inverted',lambda v:steunlaag(v)),
 ('support','Supportdoublet of een ander bod','support',r(rf'1{L} > 1{M} > \(.*\)')),
 ('leb1sa','Lebensohl na 1SA','leb1sa',r(r'1SA > \(.*\)( > .*)?')),
 ('leb1k','Lebensohl na 1 in een kleur','leb1k',of(r(rf'1♣ > \(2[♦♥♠]\)( > .*)?'),r(rf'1[♦♥] > \(2♠\)( > .*)?|1♦ > \(2♥\)( > .*)?'))),
 ('na1hoog','Zij volgen op 1♥ of 1♠',None,r(r'1♥ > \((1♠|2♣|2♦)\)|1♠ > \((2♣|2♦|2♥)\)')),
 ('na1sa','Zij volgen met 1SA',None,r(rf'1{K} > \(1SA\)')),
 ('openaar','Openaar na 1♣, 1♦ en een volgbod',None,r(rf'1♣ > 1♦ > \(1{M}\)')),
 ('heropen','Zij heropenen met een doublet',None,r(rf'1{K} > pas-pas-\(dbl\)'))]),
('tegen1','Tegen hun kleuropening','Zij openen 1 in een kleur: doublet, volgbod of iets bijzonders?',[
 ('infodbl','Informatiedoublet','infodbl',of(r(rf'\(1{K}\)','dbl'),r(rf'\(1{K}\) > dbl( > .*)?'))),
 ('raptor','Raptor','raptor',of(r(rf'\(1{K}\)','1SA'),r(rf'\(1{K}\) > 1SA( > .*)?'))),
 ('tweekleuren','Tweekleuren-volgbod','tweekleuren',of(r(rf'\(1{K}\)','2SA'),*[r(rf'\(1{k}\)','2'+k) for k in '♣♦♥♠'])),
 ('gewoonvolg','Gewoon volgbod',None,of(*[r(rf'\(1{k}\)',f'[12](?!{k}){K}') for k in '♣♦♥♠'])),
 ('navolg','Partner na ons volgbod',None,r(rf'\(1{K}\) > 1{K}( > .*)?'))]),
('tegenbijz','Tegen hun bijzondere openingen','Zij openen een sterke 1SA, een zwakke 2 of Multi 2♦.',[
 ('landy','Multi Landy','landy',r(r'\(1SA sterk\)( > .*)?')),
 ('zwak2','Tegen een zwakke 2','zwak2',r(r'\((2♥|2♠|2♦ zwak)\)( > .*)?')),
 ('tegenmulti','Tegen Multi 2♦','tegenmulti',r(r'\(2♦ Multi\)( > .*)?'))]),
('slem','Slemonderzoek','Hoe ver ga je, en hoe vraag en beantwoord je het?',[
 ('controles','Controlebiedingen','controles',kop('Welke controle bied je?')),
 ('slemzone','Slemzone: hoe ver ga je?','controles',kop('Hoe ver ga je?')),
 ('rkc','RKC Blackwood 0314','rkc',r(r'4SA \(troef\)( > .*)?')),
 ('vrouw','Troefvrouw vragen na RKC','rkc',lambda v:v.get('vl') in('vrouw vragen','troefvrouw')),
 ('dopi','RKC met een tussenbod','rkc',lambda v:v.get('vl')=='dopi'),
 ('azen','Azen vragen bij SA','azen',r(r'4SA \(in SA\)( > .*)?')),
 ('heren','Heren vragen bij SA','azen',lambda v:v.get('vl') in('heren vragen','heren'))])]
# Trainer: in welke volgorde de onderwerpen aan bod komen. 1 = eerst, 3 = laatst. Elk onderwerp moet hier precies één keer staan.
LEERPAD={1:'open1 regel20 open1sa open2sa open3 passen antwpas steunhw walsh2 her2 na1sa2 na1sa4 na2laag na2hoog na1hsa na1lsa grens tr2sa zwakpas naop nazwak1 nazwak2 navolg2 navolg3 grens2 stayman jacoby gewoon1sa walsh gewoonlaag naopen major gewoonhoog na1s tweeklaver multi strict gewoonopen infodbl gewoonvolg',
 2:'tel4 minor niemeijer sa2 inverted invertedna nasteun trial relay twoway vierde negatief sa1volg steunlaag openaar support navolg raptor tweekleuren landy zwak2 rkc azen kwant',
 3:'tweehoog checkback2 leb1sa leb1k na1hoog na1sa heropen tegenmulti controles slemzone dopi vrouw heren'}
TRAP={i:t for t,l in LEERPAD.items() for i in l.split()}
# Hoe lastig is een vraag binnen zijn onderwerp? Alleen om een gewoon voorbeeld bij elke soort te kiezen; het niveau staat in soorten.py. Telt hoe ver de bieding al is, of zij tussenbieden, en of een kleine
# verandering in de hand tot een ander bod leidt. Daarna in drie groepen; een te kleine groep gaat bij de buren.
def stappen(v): return v['na'].count(' > ')+bool(v['na'])
def tussenin(v): return not v['na'].startswith('(') and any(b.startswith(('(','pas-pas')) for b in v['na'].split(' > '))
def grens(v):
  t=v.get('anders',{}).get('t','')
  a=re.match(r'Had je .(\S+) in plaats van .(\S+?),',t)
  return 0 if not t else 2 if a and abs(HP.get(a[1],0)-HP.get(a[2],0))==1 else 1
KLEIN=6
def niveaus(q):
  if 'so' in q[0]: return '1'*len(q)   # openen.py, antw.py, zijop.py, basis4.py, basis5.py, basis6.py, basis7.py, basis8.py en basis9.py zijn allemaal Basis
  kort=min(map(stappen,q));al=all(map(tussenin,q))
  p=[2*(stappen(v)-kort)+(tussenin(v) and not al)+grens(v)+v.get('zw',0) for v in q];g=[[],[],[]];n=0
  for x in sorted(set(p)): g[int(3*(n+p.count(x)/2)/len(q))].append(x);n+=p.count(x)
  g=[x for x in g if x];tel=lambda x:sum(y in x for y in p)
  while len(g)>1 and min(map(tel,g))<KLEIN:
    i=min(range(len(g)),key=lambda i:tel(g[i]));j=i-1 if i else 1;g[min(i,j)]=g[min(i,j)]+g[max(i,j)];del g[max(i,j)]
  return ''.join(str(1+next(i for i,x in enumerate(g) if y in x)) for y in p)
# Teksten die vooraf het antwoord of de conventie verraden, met de neutrale tekst in een themaronde
NEUTRAAL={'kop':{'Wat antwoord je op de vierde kleur?':'Wat bied je?','Hoeveel punten beloof je met de vierde kleur?':'Hoeveel punten beloof je met je laatste bod?','Welke controle bied je?':'Wat bied je?'},
 'bij':{'Jullie spelen SA. Partner vraagt met 4SA azen.':'Jullie spelen SA. Partner vraagt met 4SA.'}}
# Vragen die in geen bundel komen. Ze blijven gewoon in de losse oefeningen staan.
KW='Kwetsbaarheid telt mee, maar staat niet bij de vraag'
def buiten(v):
  if v.get('kop') in('Met welke kaart kom je uit?','Hoe signaleer je?'): return 'Uitkomen en signaleren worden niet geoefend'
  if v.get('kop')=='Welk bod is hier de vierde kleur?': return 'De vraag noemt zelf de conventie'
  if v.get('kop'): return
  a=REC.get((plek(v),v['bod']))
  if not a and v['bod']!='pas' and 'afs' not in v:   # afs: de afspraak staat ergens anders, zoals het supportdoublet na hun 2♣, 2♦ of 2♥ bij 'Doublet'
    return 'Dit bod staat niet als afspraak in het biedboek'
  if a and re.search('Let op kwetsbaarheid|Kwetsbaarheid en speelsterkte',a['tekst']) and pt(v)<8: return KW
if __name__=='__main__':
  assert sorted(TRAP)==sorted(o[0] for b in BUNDELS for o in b[3]) and len(TRAP)==sum(len(l.split()) for l in LEERPAD.values()),'LEERPAD klopt niet'
  alle=[(c,v) for c,l in V.items() for v in l];ids=[vid(v) for _,v in alle];assert len(set(ids))==len(ids),'dubbele vraag-id'
  weg={};uit=[];zit={}
  for _,v in alle:
    w=buiten(v)
    if w: weg.setdefault(w,[]).append(v)
  af={vid(v) for l in weg.values() for v in l}
  # vaststaand() in app.js laat een vraag alleen zien als elk bod in het verloop een afspraak is; met afs staat de afspraak ergens anders
  heel=lambda v:all((' > '.join(d[:i]),x) in REC for d in [v['na'].split(' > ')[:-1 if 'afs' in v else None]] for i,x in enumerate(d))
  onz=[(v['na'],v['bod']) for _,v in alle if not v.get('kop') and v['na'] and vid(v) not in af and not heel(v)];assert not onz,('nooit te zien in de app',onz[:9])
  for b,titel,kort,ows in BUNDELS:
    print(titel);o=[]
    for i,naam,conv,f in ows:
      q=[v for _,v in alle if f(v) and vid(v) not in af];l=[vid(v) for v in q];assert l,(b,i);nv=niveaus(q);so,sv=soorten(i,q,nv)
      for x in l: zit.setdefault(x,set()).add(b)
      print(f'  {len(l):4} {naam} (trap {TRAP[i]})');o.append({'id':i,'naam':naam,'wat':WAT[i],'conv':conv,'trap':TRAP[i],'s':so,'sv':sv,'v':l})
    uit.append({'id':b,'titel':titel,'kort':kort,'ow':o})
  rest=[(c,v['na'],v['bod']) for c,v in alle if vid(v) not in zit and vid(v) not in af];assert not rest,('zonder bundel',rest[:9])
  assert all(len(b)==1 for b in zit.values())
  for w,l in weg.items(): print(f'niet in een bundel: {len(l)} - {w}',sorted({(v["na"] or v["tekst"])+" > "+v["bod"] for v in l})[:12])
  # n: het niveau per vraag, uit de soort. Hoort een vraag bij twee onderwerpen, dan telt het hoogste. De app rekent er eigen keuzes bij (tvan in app.js).
  lv={};al=[o for b in uit for o in b['ow']]
  for o in al:
    for x,c in zip(o['v'],o['sv']):
      if c!='-': lv[x]=max(lv.get(x,1),o['s'][int(c,36)][3])
  for o in al: o['n']=''.join(str(lv[x]) for x in o['v'])
  ids=[s[0] for o in al for s in o['s']];assert sorted(ids)==sorted(NIVEAU),('NIVEAU klopt niet',set(ids)^set(NIVEAU));print('soorten per niveau',[list(NIVEAU.values()).count(x) for x in(1,2,3)],'vragen',[list(lv.values()).count(x) for x in(1,2,3)])
  json.dump({'neutraal':NEUTRAAL,'bundels':uit},open('bundels.json','w'),ensure_ascii=False,separators=(',',':'))
  print(len(zit),'vragen in',len(uit),'bundels')
