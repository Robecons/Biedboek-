# Draai vanuit de map bron: controleert dat oefenen per situatie afwisselt
import json,subprocess,time
from playwright.sync_api import sync_playwright as P
NAAM="try{localStorage.getItem('biedboek-bijnaam')||localStorage.setItem('biedboek-bijnaam','Test')}catch{}"   # anders vraagt de app eerst de naam
srv=subprocess.Popen(['python3','-m','http.server','8124','-d','..'],stdout=-3,stderr=-3);time.sleep(1)
K=[(r['na']+' > ' if r['na'] else '')+r['bod'] for r in json.load(open('../biedsysteem.json')) if r['bod']]
with P() as p:
  b=p.chromium.launch();g=b.new_page(viewport={'width':390,'height':844},service_workers='block');g.add_init_script(NAAM);g.on('pageerror',lambda e:print('ERR',e))
  G=lambda k:g.evaluate("k=>{const x=document.createElement('button');x.dataset.a='ga';x.dataset.k=k;document.body.append(x);x.click();x.remove()}",k)
  g.goto('http://localhost:8124/');g.wait_for_selector('.tegel');g.wait_for_timeout(400);n=met=0
  def ronde(sel):
    g.locator(sel).click();r=[]
    while g.locator('[data-a=keus]').count():
      g.locator('[data-a=keus]').first.click();r.append(g.locator('.keus .goed').inner_text().replace('\n',''));assert 'undefined' not in g.inner_text('main');g.click('[data-a=volg]')
    g.locator('[data-a=klaar]').click();return r
  for k in('1♥','1♥ > 2♣','1SA','(1♥)','1♥ > 2♥ > 2SA'):
    G(k);B=g.locator('[data-a=oefsit]:not([data-n])');print(k,'|',B.all_inner_texts());g.locator('.act:has([data-a=oefsit])').scroll_into_view_if_needed()
    if k=='1♥ > 2♣': g.screenshot(path='/tmp/sit.png')
    for i in range(B.count()):
      d=B.nth(i).get_attribute('data-k');r=ronde(f'[data-a=oefsit][data-k="{d}"]:not([data-n])');print('   ',d or 'openen',r);assert len(set(r))>1;assert g.locator('.strook').count()==1
  for k in K:
    G(k);n+=1;met+=g.locator('[data-a=oefsit]').count()>0
    if g.evaluate('document.documentElement.scrollWidth')>390: print('BREED',k)
  print(n,'schermen,',met,'met oefenvragen')
srv.kill()
