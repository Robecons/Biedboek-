# Draai vanuit de map bron: web-app zonder bewerkknoppen, eigen keuzes van vroeger terugdraaien, offline
import json,subprocess,time
from playwright.sync_api import sync_playwright as P
U='http://localhost:8124/'
srv=subprocess.Popen(['python3','-m','http.server','8124','-d','..'],stdout=-3,stderr=-3);time.sleep(1)
BEWERK=','.join(f'[data-a={a}]' for a in('bewerk','nieuw','kies','kf','ka','vbnieuw','vbweg','terugb','terug'))
D=json.load(open('../keuzes.json'))['docs'];N=len(D)
gedeeld=next(k for k,v in D.items() if v.get('sets'))
afspraak={'k':'1SA > 2♣','na':'1SA','bod':'2♣','pt':'9+','tekst':'EIGEN TEKST','hfst':'x','op':1}
docid=lambda k:''.join(c if c.isascii() and c.isalnum() else f'-{ord(c):x}-' for c in k)
OUD={'bids/'+docid('1SA > 2♣'):afspraak,gedeeld:{**D[gedeeld],'titel':'EIGEN TITEL'},'voorbeelden/v1':{'c':'stayman','na':'1SA','bod':'2♣','h':['AHVB','AHVB','AHV','42'],'waarom':'EIGEN HAND','op':1}}
try:
 with P() as p:
  b=p.chromium.launch();E=[]
  def speler(oud=None):
    c=b.new_context(viewport={'width':390,'height':844});g=c.new_page();g.on('pageerror',lambda e:E.append(str(e)));g.on('request',lambda r:None if r.url.startswith(('http://localhost','blob')) else E.append('EXTERN '+r.url))
    if oud:g.goto(U+'manifest.webmanifest');g.evaluate("o=>localStorage.setItem('biedboek-keuzes',JSON.stringify(o))",oud)
    g.goto(U);g.wait_for_selector('.tegel');g.wait_for_timeout(500);return g
  klik=lambda g,a,k:g.evaluate("([a,k])=>{const x=document.createElement('button');x.dataset.a=a;x.dataset.k=k;document.body.append(x);x.click();x.remove()}",[a,k])
  def wijz(g):g.click('#meer');g.click('#tab4')
  def kaal(g):
    for a,k in(('ga','1SA > 2♣'),('ga','1SA'),('tab','1'),('conv','stayman'),('cd','1'),('tab','3')):klik(g,a,k);assert not g.locator(BEWERK).count(),(a,k)
  g=speler();kaal(g);wijz(g);assert not g.locator(BEWERK+',[data-w]').count();t=g.inner_text('main')
  # wie vroeger eigen keuzes maakte
  h=speler(OUD);klik(h,'ga','1SA > 2♣');assert 'EIGEN TEKST' in h.inner_text('main') and not h.locator(BEWERK).count()
  klik(h,'conv','stayman');klik(h,'cd','1');assert h.locator('[data-a=vbweg]').count()==1 and not h.locator('[data-a=vbnieuw]').count();h.locator('[data-a=vbweg]').click();h.locator('[data-a=vbweg]').click();assert not h.locator('[data-a=vbweg]').count()
  wijz(h);assert h.locator('[data-a=terug]').count()==1 and h.locator('[data-a=terugb]').count()==1 and 'EIGEN TITEL' in h.inner_text('main')
  h.click('[data-a=terugb]');assert D[gedeeld]['titel'] in h.inner_text('main') and 'EIGEN TITEL' not in h.inner_text('main')   # de gedeelde keuze komt terug
  h.click('[data-a=terug]');h.reload();h.wait_for_selector('.tegel');h.wait_for_timeout(500);wijz(h);assert h.inner_text('main')==t and not h.locator('[data-w]').count()
  i=speler(OUD);wijz(i)
  with i.expect_download() as d:i.click('[data-w=stuur]')
  d.value.save_as('/tmp/keuzes.json');assert len(json.load(open('/tmp/keuzes.json'))['docs'])==N+2
  i.click('[data-w=wis]');i.click('[data-w=wis]');assert not i.locator('[data-w]').count();klik(i,'ga','1SA > 2♣');assert 'EIGEN TEKST' not in i.inner_text('main')
  # offline
  g.goto(U);g.wait_for_timeout(500);assert g.evaluate('!!navigator.serviceWorker.controller')
  srv.kill();srv.wait();g.reload();g.wait_for_selector('.tegel',timeout=15000);g.wait_for_timeout(300);g.click('#tab2');g.locator('[data-a=vb]').first.click();assert g.locator('[data-a=keus]').count()
  assert not E,E;print('goed')
finally:srv.kill()
