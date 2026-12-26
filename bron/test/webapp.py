# Draai vanuit de map bron
import json,subprocess,time
from playwright.sync_api import sync_playwright as P
U='http://localhost:8124/'
srv=subprocess.Popen(['python3','-m','http.server','8124','-d','..'],stdout=-3,stderr=-3);time.sleep(1)
def T(g): return g.inner_text('.tel').replace('\n',' ')
def open_(g): g.click('#meer');g.click('#tab3')
with P() as p:
  b=p.chromium.launch();c=b.new_context(viewport={'width':390,'height':844},accept_downloads=True);g=c.new_page();g.on('pageerror',lambda e:print('ERR',e));g.on('requestfailed',lambda r:print('FAAL',r.url)) 
  g.on('request',lambda r:None if r.url.startswith(('http://localhost','blob')) else print('EXTERN',r.url))
  g.goto(U);g.wait_for_selector('.tegel');g.wait_for_timeout(1200);open_(g);print(T(g))
  if not g.locator('[data-a=kies]').count():   # alles is besloten: draai eerst een keuze terug
    g.click('#meer');g.click('#tab4');g.locator('[data-a=terugb]').first.click();g.wait_for_timeout(100);open_(g);print('na terugdraaien',T(g))
  g.locator('[data-a=kies]').first.click();g.wait_for_timeout(100);print('na keuze',T(g));g.reload();g.wait_for_selector('.tegel');g.wait_for_timeout(300);open_(g);print('na herladen',T(g))
  g.click('#meer');g.click('#tab4');pass
  with g.expect_download() as d: g.click('[data-w=stuur]')
  d.value.save_as('/tmp/keuzes.json');print('bestand',len(json.load(open('/tmp/keuzes.json'))['docs']))
  g.locator('[data-a=terugb]').nth(1).click();g.wait_for_timeout(80);print('gedeelde teruggedraaid',g.locator('[data-a=terugb]').count())
  c2=b.new_context(viewport={'width':390,'height':844});h=c2.new_page();h.on('pageerror',lambda e:print('ERR2',e));h.goto(U);h.wait_for_selector('.tegel');h.wait_for_timeout(300)
  h.click('#meer');h.click('#tab4');h.set_input_files('#wfile','/tmp/keuzes.json');h.wait_for_timeout(200);print(h.inner_text('#meld'),h.locator('[data-a=terugb]').count())
  open('/tmp/fout.json','w').write('{"a":1}');h.set_input_files('#wfile','/tmp/fout.json');h.wait_for_timeout(200);print(h.inner_text('#meld'))
  g.goto(U);g.wait_for_timeout(500);print('sw',g.evaluate('!!navigator.serviceWorker.controller'),g.evaluate("document.fonts.check('16px Inter')&&document.fonts.check('600 16px Outfit')"))
  srv.kill();srv.wait();g.reload();g.wait_for_selector('.tegel',timeout=15000);g.wait_for_timeout(300);open_(g);print('offline',T(g));g.click('#tab2');g.locator('[data-a=vb]').first.click();print('oefenen offline',g.locator('[data-a=keus]').count()>0);pass
