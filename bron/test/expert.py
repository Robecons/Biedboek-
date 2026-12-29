# Draai vanuit de map bron, na maak.sh: de twee Expert-vormen, Kies en verklaar en Mag je passen?
import json,subprocess,time,sys
from playwright.sync_api import sync_playwright as P
NAAM="try{localStorage.getItem('biedboek-bijnaam')||localStorage.setItem('biedboek-bijnaam','Test')}catch{}"
U='http://localhost:8131/';FOTO=sys.argv[1] if len(sys.argv)>1 else ''
srv=subprocess.Popen(['python3','-m','http.server','8131','-d','..'],stdout=-3,stderr=-3);time.sleep(1)
EX=json.load(open('expert.json'));KIES={v['id']:v for v in EX['kies']};PAS={v['id']:v for v in EX['pas']}
hand=lambda v:'|'.join((s or '–').replace('T','10') for s in v['h'])
HAND={hand(v)+v['na']:v for v in EX['kies']}
try:
 with P() as p:
  b=p.chromium.launch();E=[]
  def speler(w=390,opslag={},**k):
    g=b.new_context(viewport={'width':w,'height':780},service_workers='block',**k).new_page();g.add_init_script(NAAM);g.on('pageerror',lambda e:E.append(str(e)))
    g.goto(U);g.wait_for_selector('.tegel')
    if opslag: g.evaluate("o=>{for(const k in o)localStorage.setItem(k,o[k])}",opslag);g.reload();g.wait_for_selector('.tegel')
    g.click('#tab2');g.wait_for_selector('.zelf');return g
  def breed(g): assert g.evaluate('document.documentElement.scrollWidth<=innerWidth'),'te breed'
  def foto(g,n):
    if FOTO: g.screenshot(path=f'{FOTO}/{n}.png',full_page=True)
  stand=lambda g:g.evaluate("JSON.parse(localStorage.getItem('biedboek-expert')||'{}')")
  M=lambda g:g.inner_text('main')
  def nieuw(g,voor):
    na=stand(g);d=[k for k in na if voor.get(k)!=na[k] or k not in voor];return d
  # zonder vinkje Expert is het rijtje er niet
  g=speler(opslag={'biedboek-moeilijk':'12'});assert not g.locator('[data-a=od][data-k="5"]').count()
  for w in(320,390):
    g=speler(w,device_scale_factor=2 if FOTO else 1);g.click('[data-a=od][data-k="5"]');assert g.locator('[data-a=exp]').count()==2;breed(g)
    if w==390: g.locator('[data-a=od][data-k="5"]').scroll_into_view_if_needed();foto(g,'keuze')
    # Kies en verklaar: alle vragen, afwisselend goed, verkeerd bod, verkeerde reden
    g.evaluate("localStorage.setItem('biedboek-aantal','30')");g.reload();g.wait_for_selector('.tegel');g.click('#tab2');g.click('[data-a=od][data-k="5"]');gezien=set()
    for ronde in range(4 if w==390 else 1):
      g.click('[data-a=exp][data-k=kies]' if not ronde else '[data-a=weer]');helemaal=n=0
      while g.locator('[data-a=expbod]').count():
        voor=stand(g);breed(g);assert not g.locator('[data-a=exprede]').count()
        if n==0 and not ronde and w==390: foto(g,'kies1')
        h='|'.join(x.inner_text().split(' ',1)[1].replace(' ','').strip() for x in g.locator('.hand > div').all())
        kand=[v for k,v in HAND.items() if k.startswith(h)];assert len(kand)==1,(h,len(kand));v=kand[0]
        gezien.add(v['id']);wb=n%3==1;wr=n%3==2
        tekst=[x.text_content().strip() for x in g.locator('[data-a=expbod]').all()];assert tekst==v['o'],(tekst,v['o'])
        g.locator('[data-a=expbod]').nth(v['o'].index(v['v'] if wb else v['bod'])).click()
        assert g.locator('.keus .goed').text_content().strip()==v['bod'] and g.locator('.keus .fout').count()==wb
        assert v['goed'] not in M(g).split('Waarom')[0]
        r=[x.inner_text().strip() for x in g.locator('[data-a=exprede]').all()];assert sorted(r)==sorted([v['goed']]+v['fout']),r
        if n==0 and not ronde and w==390: foto(g,'kies2')
        g.locator('[data-a=exprede]').nth(r.index(v['fout'][0] if wr else v['goed'])).click();breed(g)
        assert v['waarom'] in M(g) and 'undefined' not in M(g);goed=not wb and not wr;helemaal+=goed;assert stand(g)[v['id']]==int(goed)
        if n in(0,2) and not ronde and w==390: foto(g,f'kies3-{n}')
        if n==1 and not ronde: # afspraak opzoeken en terug naar dezelfde vraag
          t=M(g);g.locator('main [data-a=ga]').first.click();g.click('[data-a=terugoef]');assert M(g)==t
        g.click('[data-a=volg]');n+=1
      assert n==30 and f'{helemaal} van de 30 helemaal goed' in M(g),M(g)[:200]
      if not ronde: foto(g,f'uitslag-{w}')
    if w==390: assert len(gezien)>=85,('te weinig verschillende',len(gezien))
    g.click('[data-a=klaar]');assert g.locator('[data-a=exp]').count()==2
    # Mag je passen?
    g.click('[data-a=exp][data-k=pas]');n=rijgoed=0
    while g.locator('[data-a=expkijk]').count():
      breed(g);assert g.locator('[data-a=expkijk]').is_disabled();assert g.locator('.magpas').count()==4
      # volgorde van de rijen is die van de reeks
      lab=[x.get_attribute('aria-label') for x in g.locator('.magpas').all()];v=next(v for v in PAS.values() if [r['k'].replace(' > ',' – ') for r in v['r']]==lab)
      if n==0 and w==390: foto(g,'pas1')
      for i,r in enumerate(v['r']):
        a=1-r['ja'] if n%2 and i==0 else r['ja'];rijgoed+=a==r['ja'];g.click(f'[data-a=expja][data-k="{i}"][data-n="{a}"]')
      g.click('[data-a=expkijk]');breed(g);assert stand(g)[v['id']]==int(not n%2);assert M(g).count('✗')==n%2 and 'undefined' not in M(g)
      if n==1 and w==390: foto(g,'pas2')
      g.click('[data-a=volg]');n+=1
    assert n==8 and f'{rijgoed} van de 32 goed' in M(g),M(g)[:200]
  # wie opent: het filter geldt ook hier
  g=speler(opslag={'biedboek-tussenbod':'zij'});g.click('[data-a=od][data-k="5"]');g.click('[data-a=exp][data-k=kies]');assert 'Zij openen' in M(g)
  # een gewijzigde afspraak haalt de vraag weg
  g=b.new_context(service_workers='block').new_page();g.add_init_script(NAAM)
  L=json.load(open('biedsysteem.json'))
  g.route('**/biedsysteem.json',lambda r:r.fulfill(json=[{**x,'tekst':x['tekst']+' Anders.'} for x in L]));g.goto(U);g.click('#tab2');g.click('[data-a=od][data-k="5"]');assert g.locator('[data-a=exp]:disabled').count()==2
  # opnieuw beginnen wist ook deze antwoorden
  g=speler(opslag={'biedboek-expert':'{"x":1}'});g.click('#tab5');g.click('[data-a=wis]');g.click('[data-a=wisja]');assert g.evaluate("localStorage.getItem('biedboek-expert')") is None
  assert not E,E;print('Expert: alles in orde,',len(gezien),'verschillende vragen gezien')
finally: srv.kill()
