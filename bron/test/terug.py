# Draai vanuit de map bron, na maak.sh: van de uitleg terug naar dezelfde oefenvraag, in elke oefenvorm
import subprocess,time
from playwright.sync_api import sync_playwright as P
NAAM="try{localStorage.getItem('biedboek-bijnaam')||localStorage.setItem('biedboek-bijnaam','Test')}catch{}"   # anders vraagt de app eerst de naam
U='http://localhost:8127/'
srv=subprocess.Popen(['python3','-m','http.server','8127','-d','..'],stdout=-3,stderr=-3);time.sleep(1)
KNOP='[data-a=terugoef]'
try:
 with P() as p:
  b=p.chromium.launch();E=[];tel={}
  def speler(u=U):
    g=b.new_context(viewport={'width':320,'height':640},service_workers='block').new_page();g.add_init_script(NAAM);g.on('pageerror',lambda e:E.append(str(e)));g.goto(u);g.wait_for_selector('.tegel, main h2');g.wait_for_timeout(500);return g
  def klik(g,a,k): g.evaluate("([a,k])=>{const x=document.createElement('button');x.dataset.a=a;x.dataset.k=k;document.body.append(x);x.click();x.remove()}",[a,k])
  M=lambda g:g.inner_text('main');Y=lambda g:g.evaluate('scrollY')
  def heen_en_weer(g,link,naam,dwaal=False):
    link.scroll_into_view_if_needed();t=M(g);g.evaluate("addEventListener('click',()=>{window.y0=scrollY},{capture:true,once:true})");link.click();y=g.evaluate('y0');assert g.locator(KNOP).count()==1 and M(g)!=t,naam
    if dwaal: # verder kijken in het biedboek, daarna in één tik terug
      if g.locator('main [data-a=cd]').count(): g.click('[data-a=cd][data-k="1"]');g.click('[data-a=cd][data-k="0"]')
      g.locator('main [data-a=ga]').first.click();assert g.locator(KNOP).count()==1,'knop blijft'
    g.evaluate('scrollTo(0,1e6)');g.wait_for_timeout(30);bx=g.locator(KNOP).bounding_box();assert 0<=bx['y']<640,('knop uit beeld',naam,bx);assert g.evaluate('document.documentElement.scrollWidth')<=320,'breed'
    if dwaal=='tab': g.click('#tab2')
    else: g.click(KNOP)
    assert M(g)==t,('andere vraag',naam);assert abs(Y(g)-y)<3,('plek',naam,Y(g),y);assert not g.locator(KNOP).count()
    tel[naam]=tel.get(naam,0)+1
  def ronde(g,naam):
    n=0
    while g.locator('[data-a=keus]').count():
      g.locator('[data-a=keus]').first.click();l=g.locator('main [data-a=conv],main [data-a=ga]')
      if l.count(): heen_en_weer(g,l.first,naam,[False,True,'tab'][n%3])
      g.click('[data-a=volg]');n+=1
    return n
  g=speler();g.click('#tab2')
  for k,naam in(('','door elkaar'),('stayman','conventie'),('uitkomst','uitkomen'),('b:sa','thema sa'),('b:laag','thema laag'),('b:slem','thema slem')):
    klik(g,'vb',k);assert ronde(g,naam)==10
    if k=='': 
      g.click('[data-a=deel]');g.wait_for_selector('#deellink');link=g.input_value('#deellink')
    g.click('[data-a=klaar]');assert not g.locator(KNOP).count()
  # situatie vanuit het biedverloop: na de uitleg brengt Stoppen je nog steeds naar dat biedverloop
  klik(g,'ga','1SA');g.locator('[data-a=oefsit]').first.click();g.locator('[data-a=keus]').first.click();t=M(g)
  assert 'Stoppen en terug' in t;g.click('#tab0');g.click(KNOP);assert M(g)==t;g.click('[data-a=klaar]');assert g.locator('.strook').count()==1 and not g.locator(KNOP).count()
  # midden in een vraag iets opzoeken, zonder antwoord
  klik(g,'vb','b:hoog');t=M(g);g.click('#tab1');g.click(KNOP);assert M(g)==t and g.locator('[data-a=keus]:enabled').count()>1
  # nieuwe ronde vanuit de uitleg: de oude terugknop verdwijnt
  g.click('#tab0');klik(g,'vb','walsh');assert not g.locator(KNOP).count()
  # gedeelde serie, uitslag en vergelijking
  h=speler(link);h.click('[data-a=speelmee]');assert ronde(h,'gedeelde serie')==10
  d=h.locator('details');d.count() and d.first.locator('summary').click();heen_en_weer(h,h.locator('main [data-a=conv]').last,'vergelijking na afloop')
  h.click('[data-a=deel]');h.wait_for_function("document.querySelector('#deellink')");l2=h.input_value('#deellink')
  i=speler(l2);x=i.locator('details summary');x.count() and x.first.click();heen_en_weer(i,i.locator('main [data-a=conv]').last,'ontvangen vergelijking')
  assert not E,E;print('goed, aantal keer heen en terug:',tel)
finally: srv.kill()
