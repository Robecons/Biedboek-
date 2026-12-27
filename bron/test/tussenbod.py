# Draai vanuit de map bron, na maak.sh: controleert de instelling met of zonder tussenbiedingen.
# Sneller in delen naast elkaar: tussenbod.py zonder | met | allebei | zij | zijsit | situatie0 | situatie1
import json,re,subprocess,time,sys
from playwright.sync_api import sync_playwright as P
def rij_(g,i):   # rijtje bij Zelf oefenen openklappen, als het nog dicht is
  b=g.locator(f'[data-a=od][data-k="{i}"]')
  if b.get_attribute('aria-expanded')=='false': b.click()
def keuze_(g,a,k):   # uitklapbare keuze van de trainer
  g.locator(f'details.keuze:has([data-a={a}]) summary').click();g.click(f'[data-a={a}][data-k="{k}"]')
NAAM="try{localStorage.getItem('biedboek-bijnaam')||localStorage.setItem('biedboek-bijnaam','Test')}catch{}"   # anders vraagt de app eerst de naam
DEEL=['zonder','met','allebei','zij','zijsit','situatie0','situatie1'];deel=sys.argv[1:] or DEEL;PO=str(8150+DEEL.index(deel[0]))
U=f'http://localhost:{PO}/';srv=subprocess.Popen(['python3','-m','http.server',PO,'-d','..'],stdout=-3,stderr=-3);time.sleep(1)
V=json.load(open('vragen.json'));vid=lambda v:v['na']+v.get('tekst','')+v['bod']+'.'.join(v.get('h') or [])
Q={vid(v):v for l in V.values() for v in l};assert len(Q)==sum(map(len,V.values())),'dubbele sleutel'
zij=lambda b:b[0]=='(' or b.startswith('pas-pas')
def met(v): p=v['na'].split(' > ');return bool(v.get('tb')) or bool(v['na']) and p[0][0]!='(' and any(map(zij,p))
soortvan=lambda v:'zij' if v['na'][:1]=='(' else 'met' if met(v) else 'zonder'
fout=[]
def eis(ok,t):
  if not ok: fout.append(t);print('FOUT',t)
try:
 with P() as p:
  b=p.chromium.launch();c=b.new_context(viewport={'width':320,'height':700},service_workers='block');g=c.new_page();g.add_init_script(NAAM);g.on('pageerror',lambda e:eis(False,'JS '+str(e)))
  def begin(): g.goto(U);g.wait_for_selector('.tegel');g.wait_for_timeout(300);g.click('#tab2');g.wait_for_selector('[data-a=tkeus]',state='attached')
  stand=lambda:g.evaluate("JSON.parse(localStorage.getItem('biedboek-vragen')||'{}')")
  def ronde(soort):
    n=0;s=set()
    while g.locator('[data-a=keus]').count():
      voor=stand();g.locator('[data-a=keus]').first.click();na=stand();t=g.inner_text('main');eis('undefined' not in t and 'NaN' not in t,t[:200])
      for k in na:
        if k not in voor: s.add(k);eis(not soort or soortvan(Q[k])==soort,(soort,k))
      eis(g.evaluate('document.documentElement.scrollWidth<=innerWidth'),'breed');g.click('[data-a=volg]');n+=1
    g.click('[data-a=klaar]');return n,s
  begin();eis(g.locator('[data-a=tkeus][aria-pressed=true]').text_content()=='Alles','begint met allebei')
  for k in[{'allebei':''}.get(x,x) for x in deel if x not in('zijsit','situatie0','situatie1')]:
    g.evaluate("localStorage.removeItem('biedboek-vragen')");begin();keuze_(g,'tkeus',k);begin()  # keuze blijft na herladen
    eis(g.locator('[data-a=tkeus][aria-pressed=true]').get_attribute('data-k')==k,'onthouden')
    for _ in range(3): n,s=ronde(k) if g.click('[data-a=vb][data-k=""]') is None else 0;eis(n==10,('door elkaar',k,n))
    rij_(g,0)
    aan=[x.get_attribute('data-k') for x in g.locator('.bdl button:enabled').all()];print(repr(k),'themas:',aan)
    for x in aan: g.click(f'[data-a=vb][data-k="{x}"]');n,s=ronde(k);eis(n==10,(x,k,n))
    rij_(g,1);cs=[x.get_attribute('data-k') for x in g.locator('.zelfin [data-a=vb]').all()];print('  conventies:',len(cs))
    for x in cs:
      rij_(g,1);g.click(f'[data-a=vb][data-k="{x}"]');n,s=ronde(k);eis(n>=1,(x,k,n));g.click('#tab2')
    rij_(g,2);g.click('.zelfin [data-a=oefsit][data-k="%s"]'%({'met':'1SA > (2♥)','zij':'(1♥)'}.get(k,'1SA')));n,s=ronde(k);eis(n==10,('1sa',n))
  # elke nieuwe vraag: afspraak en uitleg kloppen op het scherm, en oefenen kan vanuit het biedverloop
  G=lambda k:g.evaluate("k=>{const x=document.createElement('button');x.dataset.a='ga';x.dataset.k=k;document.body.append(x);x.click();x.remove()}",k)
  for na in[n for i,n in enumerate(sorted({v['na'] for v in V['_tb'] if v['na']})) if f'situatie{i%2}' in deel]:
    G(na);l=g.locator(f'[data-a=oefsit][data-k="{na}"]');eis(l.count()==1,('geen oefenknop',na))
    if l.count():
      l.click()
      while g.locator('[data-a=keus]').count():
        g.locator('[data-a=keus]').first.click();j=g.locator('.keus .goed').get_attribute('data-k');t=g.inner_text('main');eis('Onze afspraak' in t or j=='pas',('zonder afspraak',na,j));eis('Met tussenbod' in t,na);g.click('[data-a=volg]')
      g.click('[data-a=klaar]')
  # elke situatie waarin zij openen: afspraak en goede antwoord staan op het scherm
  for na in dict.fromkeys(v['na'] for v in V['_zij']) if 'zijsit' in deel else ():
    G(na);l=g.locator(f'[data-a=oefsit][data-k="{na}"]');eis(l.count()==1,('geen oefenknop',na))
    if l.count():
      l.click()
      while g.locator('[data-a=keus]').count():
        g.locator('[data-a=keus]').first.click();j=g.locator('.keus .goed').get_attribute('data-k');t=g.inner_text('main');eis('Onze afspraak' in t or j=='pas',('zonder afspraak',na,j));eis('Zij openen' in t,na);eis('undefined' not in t,na);g.click('[data-a=volg]')
      g.click('[data-a=klaar]')
finally: srv.kill()
print('klaar, fouten:',len(fout));sys.exit(bool(fout))
