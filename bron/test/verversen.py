# Draai vanuit de map bron: een open of geïnstalleerde web-app haalt een nieuwe versie of melding vanzelf op en blijft op dezelfde plek
import json,re,shutil,subprocess,tempfile,time
from playwright.sync_api import sync_playwright as P
NAAM="try{localStorage.getItem('biedboek-bijnaam')||localStorage.setItem('biedboek-bijnaam','Test')}catch{}"   # anders vraagt de app eerst de naam
M=tempfile.mkdtemp();shutil.copytree('..',M,dirs_exist_ok=True,ignore=shutil.ignore_patterns('.git','bron'))
srv=subprocess.Popen(['python3','-m','http.server','8151','-d',M],stdout=-3,stderr=-3);time.sleep(1)
def nieuw(v,titel):   # doe alsof er is gepubliceerd
  for f in('sw.js','web.js'):
    t=open(f'{M}/{f}').read();open(f'{M}/{f}','w').write(re.sub(r"(const N='biedboek-|const VERSIE=')\w+",lambda m:m.group(1)+v,t))
  t=open(f'{M}/index.html').read();open(f'{M}/index.html','w').write(re.sub('<title>.*?</title>',f'<title>{titel}</title>',t))
try:
 with P() as p:
  b=p.chromium.launch();g=b.new_context(viewport={'width':390,'height':844}).new_page();E=[];g.add_init_script(NAAM);g.on('pageerror',lambda e:E.append(str(e)));L=[];g.on('load',lambda:L.append(1))
  terug=lambda:g.evaluate("document.dispatchEvent(new Event('visibilitychange'))")
  g.goto('http://localhost:8151/');g.wait_for_selector('.tegel');g.wait_for_timeout(5000);assert len(L)==1,'niet verversen zonder reden'
  g.click('#tab2');g.locator('[data-a=vb][data-k=""]').click();g.locator('[data-a=keus]').first.click();t=g.inner_text('main')
  terug();g.wait_for_timeout(500);assert len(L)==1
  nieuw('aaaa1','Nieuw');terug();g.wait_for_function("document.title==='Nieuw'");g.wait_for_selector('[data-a=volg]');assert g.inner_text('main')==t,'zelfde vraag'
  open(f'{M}/meldingen.json','w').write(json.dumps([dict(id='1',datum='2026-12-27',waar='1SA – 2♣',k='1SA > 2♣',tekst='Proef')]))
  g.wait_for_timeout(4500);n=len(L);g.click('#meer');g.click('#tab3')
  open(f'{M}/meldingen.json','w').write(json.dumps([dict(id='2',datum='2026-12-27',waar='1SA',k='1SA',tekst='Tweede proef')]))
  terug();g.wait_for_function("document.querySelector('main').innerText.includes('Tweede proef')");assert len(L)==n+1
  terug();terug();g.wait_for_timeout(5000);assert len(L)==n+1,'geen lus'
  srv.kill();srv.wait();terug();g.wait_for_timeout(300);g.reload();g.wait_for_selector('.tegel',timeout=15000)   # offline blijft het werken
  assert not E,E;print('goed')
finally:srv.kill();shutil.rmtree(M)
