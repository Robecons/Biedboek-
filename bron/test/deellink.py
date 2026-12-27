# Draai vanuit de map bron, na sh maak.sh: oefenen, link delen, meespelen en vergelijken
import subprocess,time,json
from playwright.sync_api import sync_playwright as P
def rij_(g,i):   # rijtje bij Zelf oefenen openklappen, als het nog dicht is
  b=g.locator(f'[data-a=od][data-k="{i}"]')
  if b.get_attribute('aria-expanded')=='false': b.click()
def plak_(g,t):
  if not g.locator('#plak').is_visible(): g.locator('details:has(#plak) summary').click()
  g.fill('#plak',t)
NAAM="try{localStorage.getItem('biedboek-bijnaam')||localStorage.setItem('biedboek-bijnaam','Test')}catch{}"   # anders vraagt de app eerst de naam
U='http://localhost:8126/'
srv=subprocess.Popen(['python3','-m','http.server','8126','-d','..'],stdout=-3,stderr=-3);time.sleep(1)
try:
 with P() as p:
  b=p.chromium.launch()
  def speler():
    c=b.new_context(viewport={'width':360,'height':780},service_workers='block',permissions=['clipboard-read','clipboard-write']);g=c.new_page();g.fouten=[];g.add_init_script(NAAM);g.on('pageerror',lambda e:g.fouten.append(str(e)));return g
  def start(g,u=U): g.goto(u);g.wait_for_selector('.tegel, main h2');g.wait_for_timeout(700)
  def smal(g,n): assert g.evaluate('document.documentElement.scrollWidth')<=360,n
  def ronde(g,kies):
    r=[]
    while g.locator('[data-a=keus]').count():
      k=g.locator('[data-a=keus]');i=kies(k.count(),len(r));r.append(k.nth(i).get_attribute('data-k'));k.nth(i).click();g.click('[data-a=volg]')
    return r
  def deel(g,naam):
    g.click('main [data-a=naam]');g.fill('#naam',naam);g.click('#naamf .vol');assert naam in g.inner_text('main')
    g.click('[data-a=deel]');g.wait_for_selector('#deellink');g.wait_for_timeout(100);u=g.input_value('#deellink');assert u in g.evaluate('navigator.clipboard.readText()');return u
  A=speler();start(A);A.click('#tab2');smal(A,'overzicht');A.locator('[data-a=vb][data-k=""]').click();ra=ronde(A,lambda n,i:0);smal(A,'einde');la=deel(A,'Zoë & <b>x</b>');print(len(la),'tekens',la)
  B=speler();start(B,la);t=B.inner_text('main');assert 'Zoë & <b>x</b> wil met je vergelijken' in t,t;assert '#' not in B.url
  B.screenshot(path='/tmp/d1.png');B.click('[data-a=speelmee]')
  # zelfde handen en keuzes, en tijdens het spelen niets over de ander
  assert 'Zoë' not in B.inner_text('main')
  rb=ronde(B,lambda n,i:0 if i%2 else n-1);t=B.inner_text('main');eens=sum(x==y for x,y in zip(ra,rb));print(ra,rb,'eens',eens)
  assert f'{eens} van 10' in t and f'verschillend ({10-eens})' in t;smal(B,'vergelijking');B.screenshot(path='/tmp/d2.png',full_page=True)
  lb=deel(B,'Kaartvriend');print(len(lb),'tekens')
  start(A,U);A.click('#tab2');plak_(A,'Zo hebben wij geboden:\n'.replace('\n',' ')+lb);A.click('#plakf button');t=A.inner_text('main');assert 'Zoë & <b>x</b> en Kaartvriend' in t and f'{eens} van 10' in t;smal(A,'terug');A.screenshot(path='/tmp/d3.png')
  A.locator('[data-a=conv]').first.click() if A.locator('[data-a=conv]').count() else None
  A.click('#tab2');assert 'Kaartvriend' in A.inner_text('main');A.click('[data-a=klaar]')
  # kapotte en onbekende links
  for x,m in((la[:-9],'niet compleet'),('onzin','niet compleet'),(la.split('.')[0]+'',None),(U+'#v=1.QQ.AAAAA.AA.e','niet meer')):
    if m: plak_(A,x);A.click('#plakf button');assert m in A.inner_text('#meld'),(x,A.inner_text('#meld'))
  # link openen terwijl de app al openstaat
  A.evaluate('u=>{location.hash=u.split("#")[1]}',la);A.wait_for_timeout(200);assert 'wil met je vergelijken' in A.inner_text('main')
  # alle onderwerpen: de link geeft precies dezelfde handen terug
  C=speler();start(C);C.click('#tab2');rij_(C,0);ids=C.evaluate("[...document.querySelectorAll('[data-a=vb][data-k^=\"b:\"]')].map(x=>x.dataset.k)");rij_(C,1);ids+=C.evaluate("[...document.querySelectorAll('.zelfin [data-a=vb]')].map(x=>x.dataset.k)")
  D=speler();start(D)
  for i in ids:
    C.evaluate("k=>{const x=document.createElement('button');x.dataset.a='vb';x.dataset.k=k;document.body.append(x);x.click();x.remove()}",i);r=ronde(C,lambda n,j:j%n);C.click('[data-a=deel]');C.wait_for_selector('#deellink');u=C.input_value('#deellink')
    D.click('#tab2');D.click('#tab2') if not D.locator('#plak').count() else None;plak_(D,u);D.click('#plakf button');D.click('[data-a=speelmee]');assert not i.startswith('b:') or 'conventie' not in D.inner_text('main').lower();q=ronde(D,lambda n,j:j%n);assert q==r,(i,q,r);assert f'{len(r)} van {len(r)}' in D.inner_text('main');smal(D,i);D.click('[data-a=klaar]')
    C.click('[data-a=klaar]')
  print(len(ids),'onderwerpen heen en terug goed');assert not A.fouten+B.fouten+C.fouten+D.fouten,A.fouten+B.fouten+C.fouten+D.fouten
finally: srv.kill()
