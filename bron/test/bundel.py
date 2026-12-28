# Draai vanuit de map bron, na maak.sh: controleert de oefenbundels per thema
import json,subprocess,time,re,collections,sys
from playwright.sync_api import sync_playwright as P
def rij_(g,i):   # rijtje bij Zelf oefenen openklappen, als het nog dicht is
  b=g.locator(f'[data-a=od][data-k="{i}"]')
  if b.get_attribute('aria-expanded')=='false': b.click()
NAAM="try{localStorage.getItem('biedboek-bijnaam')||localStorage.setItem('biedboek-bijnaam','Test')}catch{}"   # anders vraagt de app eerst de naam
U='http://localhost:8125/';SL='biedboek-vragen'
srv=subprocess.Popen(['python3','-m','http.server','8125','-d','..'],stdout=-3,stderr=-3);time.sleep(1)
B=json.load(open('bundels.json'))['bundels'];V=json.load(open('vragen.json'))
vid=lambda v:v['na']+v.get('tekst','')+v['bod']+'.'.join(v.get('h') or [])
Q={vid(v):v for l in V.values() for v in l}
VERRAAD=re.compile(r'stayman|jacoby|transfer|niemeijer|walsh|inverted|trial|relay|checkback|vierde kleur|lebensohl|negatief|support|raptor|informatiedoublet|tweekleuren|landy|muiderberg|strict|zwakke 2♥/2♠|rkc|blackwood|controle|azen|conventie',re.I)
fout=[]
def eis(ok,t):
  if not ok: fout.append(t);print('FOUT',t)
def pagina(b,w=390,**k):
  c=b.new_context(viewport={'width':w,'height':780},service_workers='block',**k);g=c.new_page();g.add_init_script(NAAM);g.on('pageerror',lambda e:eis(False,'JS '+str(e)));return g
def begin(g,sel='[data-a=vb]'): g.goto(U);g.wait_for_selector('.tegel');g.wait_for_timeout(250);g.click('#tab2');g.wait_for_selector(sel);rij_(g,0)
stand=lambda g:g.evaluate(f"JSON.parse(localStorage.getItem('{SL}')||'{{}}')")
def ronde(g,b,goed=True):
  """Speelt een ronde uit; geeft de sleutels in volgorde en de getoonde onderwerpen terug."""
  namen={o['naam'] for o in b['ow']};ks=[];ows=[]
  while g.locator('[data-a=keus]').count():
    t=g.inner_text('main').split(b['titel'],1)[1]  # alles na de titel van het thema
    m=VERRAAD.search(t);eis(not m,(b['id'],'verraadt vooraf',m and m[0],t[:150]));eis(not g.locator('.onderw').count(),'onderwerp te vroeg')
    voor=stand(g)
    g.locator('[data-a=keus]').first.click()
    na=stand(g);d=[k for k in na if voor.get(k)!=na[k]]
    juist=g.locator('.keus .goed').get_attribute('data-k')
    if d: eis(len(d)==1 and Q[d[0]]['bod']==juist,'sleutel hoort bij vraag');ks.append(d[0])
    else: ks.append(None)
    o=g.locator('.onderw').inner_text().split(' · ');ows.append(o);eis(set(o)<=namen,('onderwerp na antwoord',o));eis('undefined' not in g.inner_text('main'),'undefined')
    eis(g.locator('[data-a=conv],main [data-a=ga]').count()>0 or juist=='pas','verwijzing naar afspraak '+str(ks[-1]))
    eis(g.evaluate('document.documentElement.scrollWidth<=innerWidth'),'te breed')
    g.click('[data-a=volg]')
  return ks,ows
with P() as p:
  br=p.chromium.launch();g=pagina(br);begin(g)
  eis(g.locator('.bdl').count()==len(B),'alle bundels')
  for b in B:
    ids={x for o in b['ow'] for x in o['v']};g.evaluate(f"localStorage.removeItem('{SL}')");tot=[]
    for i in range(3):
      if g.locator('[data-a=weer]').count(): g.click('[data-a=weer]')
      else: g.click(f'[data-a=vb][data-k="b:{b["id"]}"]')
      ks,ows=ronde(g,b);eis(len(ks)==10,(b['id'],'aantal',len(ks)))
      if i<2: # daarna kunnen fouten terugkomen
        k=[x for x in ks if x];eis(len(set(k))==len(k),(b['id'],'dubbel'))
      eis({x for x in ks if x}<=ids,(b['id'],'vreemde vraag'))
      if b['id']!='sa':
        c=collections.Counter(o[0] for o in ows);n=[c[o['naam']] for o in b['ow']];n=[c[o['naam']] for o in b['ow'] if o['id'] not in('rkc','azen')];eis(max(n)-min(n)<=1 and all(c[o['naam']]<=1 for o in b['ow'] if o['id'] in('rkc','azen')),(b['id'],'spreiding',c));eis(all(x!=y for x,y in zip(ows,ows[1:])),(b['id'],'twee keer achter elkaar hetzelfde onderwerp'))
      else: eis({y for o in ows for y in o}=={o['naam'] for o in b['ow']},'sa: elk onderwerp komt voor');n=dict(collections.Counter(y for o in ows for y in o))
      tot.append(n)
    print(b['id'],tot);g.click('[data-a=klaar]');eis(g.locator('.bdl').count()==len(B),'terug naar overzicht')
  # eerdere fouten: hooguit drie vooraan, daarna nieuwe vragen; goede vragen pas als laatste
  b=next(x for x in B if x['id']=='tussen');ids=[x for o in b['ow'] for x in o['v']];f=ids[::60];goedv=[x for x in ids if x not in f][::2]
  g.evaluate(f"s=>['{SL}','biedboek-gemengd'].forEach(k=>localStorage.setItem(k,s))",json.dumps({**{x:0 for x in f},**{x:1 for x in goedv}}));g.click(f'[data-a=vb][data-k="b:tussen"]')
  hands=[]
  while g.locator('[data-a=keus]').count():
    h=''.join(re.sub(r'10','T',x.inner_text()) for x in g.locator('.hand').all());hands.append(re.sub(r'[^AHVBT2-9\n♠♥♦♣–]','',h));g.locator('[data-a=keus]').first.click();g.click('[data-a=volg]')
  hk={'\n'.join(s+(x or '–') for s,x in zip('♠♥♦♣',Q[i]['h'])):i for i in ids};k=[hk.get(h) for h in hands]
  eis(None not in k,('hand niet herkend',hands[:1]));eis(sum(x in f for x in k)==4,('vier fouten',sum(x in f for x in k)));eis(not any(x in goedv for x in k),'geen al goede vragen zolang er nieuwe zijn');eis(len(set(k))==10,'dubbel');print('fouten eerst:',sum(x in f for x in k),'van',len(f))
  g.click('[data-a=klaar]')
  # dezelfde voortgang bij conventie en bundel; oude voortgang blijft
  x=vid(V['stayman'][0]);g.evaluate(f"s=>localStorage.setItem('{SL}',s)",json.dumps({x:1}))
  g.reload();g.wait_for_selector('.tegel');g.click('#tab2');rij_(g,0);eis('1 van' in g.locator('.bdl',has=g.locator('[data-k="b:sa"]')).inner_text(),'bundel telt bestaande voortgang');rij_(g,1);eis(f'1/{50+sum(v.get("cv")=="stayman" for v in V["_tb"]+V["_bes"])}' in g.locator('[data-a=vb][data-k=stayman]').inner_text(),'conventie telt bestaande voortgang')
  # een conventie: hooguit twee van de tien vragen waarbij je hem niet gebruikt
  g.evaluate(f"localStorage.removeItem('{SL}')");rij_(g,1);g.click('[data-a=vb][data-k=twoway]')
  while g.locator('[data-a=keus]').count(): g.locator('[data-a=keus]').first.click();g.click('[data-a=volg]')
  x=g.evaluate(f"Object.keys(JSON.parse(localStorage.getItem('{SL}')))");nt=[vid(v) for v in V['twoway'] if v['na'].endswith('> 1SA') and v['bod'] not in('2♣','2♦')];eis(len(x)==10 and len(nt)>3 and sum(k in nt for k in x)<=2,('conventie echt gebruikt',x));g.click('[data-a=klaar]')
  # losse conventie, biedsituatie en alles door elkaar
  g.click('[data-a=vb][data-k=stayman]');n=0
  while g.locator('[data-a=keus]').count(): g.locator('[data-a=keus]').first.click();eis(not g.locator('.onderw').count(),'los zonder onderwerp');g.click('[data-a=volg]');n+=1
  eis(n==10,'conventieronde');g.click('[data-a=klaar]');eis(g.locator('.zelf').count()==1,'terug naar Oefenen')
  g.click('#tab0');g.locator('[data-a=conv][data-k=stayman]').first.click();g.click('[data-a=cd][data-k="2"]');eis('kaartje' not in g.inner_text('main'),'kaartjes weg');g.click('[data-a=vb][data-k=stayman]:not([data-n])');g.click('[data-a=klaar]');eis(g.locator('.deel [data-a=cd]').count()==3,'terug naar conventie')
  g.click('#tab2');rij_(g,2);g.locator('[data-a=oefsit]').first.click();eis(g.locator('[data-a=keus]').count()>1,'situatie');g.click('[data-a=klaar]')
  g.click('[data-a=vb][data-k=""]');eis(g.locator('[data-a=keus]').count()>1,'alles');g.click('[data-a=klaar]');rij_(g,0)
  # naar de afspraak en terug naar dezelfde vraag
  for _ in range(2):
    g.click('[data-a=vb][data-k="b:hoog"]');gezien=set()
    while g.locator('[data-a=keus]').count():
      g.locator('[data-a=keus]').first.click();t=g.inner_text('main');l=g.locator('main [data-a=conv],main [data-a=ga]').first;gezien.add(l.get_attribute('data-a'));l.click();g.locator('.terug').first.click();eis(g.inner_text('main')==t,'terug naar dezelfde vraag');g.click('[data-a=volg]')
    eis(gezien=={'conv','ga'},'beide verwijzingen');g.click('[data-a=klaar]');eis(g.locator('.bdl').count()==len(B),'terug na afspraak')
  # smal scherm
  for w in(320,360,390):
    g.set_viewport_size({'width':w,'height':780})
    for i in(0,1,2,4):
      rij_(g,i);eis(g.evaluate('document.documentElement.scrollWidth<=innerWidth'),('breed',w,i));eis(g.evaluate("[...document.querySelectorAll('main button')].filter(b=>b.checkVisibility({contentVisibilityAuto:true})).every(b=>b.offsetHeight>=44&&b.scrollWidth<=b.clientWidth+1)"),('knop',w,i))
    rij_(g,0)
  # minder dan tien vragen, en geen bundelbestand
  d=json.load(open('bundels.json'));b=d['bundels'][0];b['ow']=b['ow'][:2]
  for o in b['ow']: o['v']=o['v'][:3]+B[0]['ow'][0]['v'][:1]
  h=pagina(br);h.route('**/bundels.json',lambda r:r.fulfill(json=d));begin(h);t=h.locator('.bdl').first.inner_text();h.locator('.bdl button').first.click();t2=h.inner_text('main');n=0
  while h.locator('[data-a=keus]').count(): h.locator('[data-a=keus]').first.click();h.click('[data-a=volg]');n+=1
  print('kort:',t.replace('\n',' | '),'->',n);eis(n==6 and 'Nu 6 vragen' in t and 'korter dan 10' in t2,'korte ronde')
  h=pagina(br);h.route('**/bundels.json',lambda r:r.abort());h.goto(U);h.wait_for_selector('.tegel');h.wait_for_timeout(250);h.click('#tab2');eis(not h.locator('[data-a=od][data-k="0"]').count(),'geen themas zonder bundelbestand');rij_(h,1);eis(h.locator('.zelfin [data-a=vb]').count()>20 and not h.locator('.bdl').count(),'zonder bundelbestand')
srv.kill();print('klaar, fouten:',len(fout));sys.exit(bool(fout))
