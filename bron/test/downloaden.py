# Draai vanuit de map bron, na maak.sh: de knoppen voor pdf en Word geven een download met datum en tijd in de naam, en altijd het nieuwste bestand
import re,shutil,subprocess,tempfile,time
from playwright.sync_api import sync_playwright as P
M=tempfile.mkdtemp();shutil.copytree('..',M,dirs_exist_ok=True,ignore=shutil.ignore_patterns('.git','bron'))
srv=subprocess.Popen(['python3','-m','http.server','8153','-d',M],stdout=-3,stderr=-3);time.sleep(1);U='http://localhost:8153/'
try:
 with P() as p:
  b=p.chromium.launch();c=b.new_context(accept_downloads=True,viewport={'width':390,'height':844});c.add_init_script("try{localStorage.setItem('biedboek-bijnaam','Test')}catch{}");g=c.new_page();E=[];g.on('pageerror',lambda e:E.append(str(e)))
  def pak(doe):
    with g.expect_download() as d: doe()
    return d.value.suggested_filename,open(d.value.path(),'rb').read()
  g.goto(U);g.wait_for_selector('.tegel');g.evaluate('navigator.serviceWorker.ready.then(()=>1)');g.wait_for_timeout(2000);g.reload();g.click('#meer')
  knop=lambda f:g.locator(f'.lijstje a[href="{f}"]').click()
  for f in('biedsysteem.pdf','biedsysteem.docx','biedsysteem-origineel.docx','systeemkaart.pdf','systeemkaart.docx'):
    n,x=pak(lambda:knop(f));assert x==open(f'{M}/{f}','rb').read(),f
    assert re.fullmatch(r'Biedsysteem originele indeling\.docx' if 'origineel' in f else r'Ons Biedboek \d{4}-\d\d-\d\d \d\d\.\d\d\.(pdf|docx)' if f[0]=='b' else r'Systeemkaart\.(pdf|docx)',n),n
  open(M+'/biedsysteem.pdf','wb').write(b'nieuw');assert pak(lambda:knop('biedsysteem.pdf'))[1]==b'nieuw','oude versie'
  srv.kill();srv.wait();assert pak(lambda:knop('biedsysteem.pdf'))[1]==b'nieuw','zonder internet'
  srv=subprocess.Popen(['python3','-m','http.server','8153','-d',M],stdout=-3,stderr=-3);time.sleep(1)
  for h,e in(('boek=pdf','pdf'),('boek=word','docx'),('origineel=word','docx'),('kaart=pdf','pdf'),('kaart=word','docx')):   # zo komt iemand binnen vanuit de Claude-versie
    g.goto('about:blank');n,_=pak(lambda:g.goto(U+'#'+h));assert n.endswith(e) and n.startswith({'b':'Ons','o':'Biedsysteem originele','k':'Sys'}[h[0]]),(h,n)
  assert not E,E;print('goed')
finally:srv.kill();shutil.rmtree(M)
