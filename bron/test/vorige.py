# Draai vanuit de map bron, na maak.sh: terug naar het vorige scherm, met de knop in de app en met die van de browser of telefoon
import re,subprocess,time
from playwright.sync_api import sync_playwright as P
NAAM="try{localStorage.getItem('biedboek-bijnaam')||localStorage.setItem('biedboek-bijnaam','Test')}catch{}"   # anders vraagt de app eerst de naam
U='http://localhost:8163/'
srv=subprocess.Popen(['python3','-m','http.server','8163','-d','..'],stdout=-3,stderr=-3);time.sleep(1)
STAP='[data-a=stap]'
EERSTE='main .rij[data-a=ga]:not(:has-text("pas"))'   # het eerste echte bod: bij pas hoort geen uitleg
# app.js staat tussen accolades; zonder die twee kan de test bij hier, br en sessie
A=open('../app.js').read().strip();i=A.index('{');assert A[-1]=='}' and not A[:i].strip();OPEN=A[:i]+A[i+1:-1]
try:
 with P() as p:
  b=p.chromium.launch();E=[]
  def speler(u=U,w=360):
    g=b.new_context(viewport={'width':w,'height':700},service_workers='block').new_page();g.add_init_script(NAAM);g.route('**/app.js',lambda r:r.fulfill(body=OPEN,content_type='text/javascript'));g.on('pageerror',lambda e:E.append(str(e)));g.goto(u);g.wait_for_selector('.tegel, main h2');g.wait_for_timeout(400);return g
  M=lambda g:re.sub(r'\d+(?=/\d)','n',g.locator('main').inner_text());Y=lambda g:g.evaluate('scrollY');K=lambda g,s:g.locator(s).first.click()
  def rust(g): g.wait_for_timeout(60);assert g.evaluate('hier===br&&!bezig&&history.state.n===hier'),'browser en app lopen gelijk';assert g.evaluate('document.documentElement.scrollWidth<=innerWidth'),'te breed'
  def terug(g,hoe):
    if hoe=='app': g.locator(STAP).click()
    else: g.evaluate('history.back()')
    rust(g)
  # Doorlopen: elk scherm onthouden, en dan stap voor stap terug op dezelfde plek. M laat de telling per conventie weg: die gaat omhoog als het antwoord onderweg toevallig goed is
  WEG=['#tab2','[data-a=od][data-k="1"]','.zelfin [data-a=vb]','[data-a=keus]','[data-a=volg]','[data-a=keus]','main [data-a=conv]:visible','[data-a=cd][data-k="1"]','#tab1','main [data-a=ga]',EERSTE,'[data-a=uitleg]','#tab5','#meer','#tab3','#meer','#tab4']
  for hoe in('browser',):
   for w in(360,1200):
    g=speler(w=w);L=[];assert not g.locator(STAP).count(),'niets om naar terug te gaan'
    for s in WEG:
      l=g.locator(s).first;l.scroll_into_view_if_needed();n=g.evaluate('hier');t=M(g);g.evaluate("addEventListener('click',()=>{window.y0=scrollY},{capture:true,once:true})");l.click();y=g.evaluate('y0');rust(g)
      if g.evaluate('hier')>n: L.append((s,t,y))
    assert len(L)==12,(len(L),[x[0] for x in L])
    for s,t,y in reversed(L):
      terug(g,hoe);assert M(g)==t,('ander scherm',hoe,s,M(g)[:200],t[:200]);assert abs(Y(g)-y)<3,('plek',hoe,s,Y(g),y)
    assert not g.locator(STAP).count()
    g.evaluate('history.forward()');rust(g);assert g.locator('.zelf').count(),'vooruit'
  # De knop in de app blijft binnen het onderdeel, en ontbreekt op elk beginscherm
  g=speler();T=lambda:g.evaluate('tab');knop=lambda:g.locator(STAP).inner_text() if g.locator(STAP).count() else ''
  for t in('#tab0','#tab1','#tab2','#tab5','#tab0','#tab2'): g.click(t);assert not knop(),t
  for t in('#tab3','#tab4'): g.click('#meer');g.click(t);assert not knop(),t
  g.click('#tab0');K(g,'.tegel');g.click('[data-a=cd][data-k="1"]');assert knop()=='‹ Terug naar Afspraken';terug(g,'app');assert not knop() and g.locator('.tegel').count()   # tabbladen van een onderwerp zijn geen niveau
  g.click('#tab1');K(g,'main [data-a=ga]');K(g,EERSTE);k1=g.evaluate("kies.split(' > ')[0]");assert k1 in knop();n=g.evaluate('kies')
  K(g,'[data-a=uitleg]');assert T()=='Afspraken' and knop()=='‹ Terug naar Afspraken';g.click('#tab1');assert g.evaluate('kies')==n and k1 in knop()   # even weg geweest: dezelfde weg terug
  terug(g,'app');assert g.evaluate('kies')==k1 and knop()=='‹ Terug naar Biedverloop';terug(g,'app');assert T()=='Biedverloop' and not knop()
  # uit een vraag naar een afspraak: de knop naar de vraag blijft, en Terug gaat naar het beginscherm van dit onderdeel
  g.click('#tab2');K(g,'[data-a=vb][data-k=""]');assert knop()=='‹ Terug naar Oefenen';v=M(g)
  g.evaluate("ga('1SA')");g.click('#tab2') if T()=='Oefenen' else None
  assert knop()=='‹ Terug naar Biedverloop';terug(g,'app');assert T()=='Biedverloop' and not knop();g.click('#tab2');assert M(g)==v and knop()=='‹ Terug naar Oefenen'
  terug(g,'app');assert g.locator('.zelf').count() and not knop()
  # een ronde vanuit een bod: Terug gaat naar Oefenen, Stoppen naar het bod
  g.evaluate("ga('1SA')");K(g,'[data-a=oefsit]');assert knop()=='‹ Terug naar Oefenen' and 'Stoppen en terug' in M(g);terug(g,'app');assert g.locator('.zelf').count() and not knop()
  # Vraag: vorige vraag toont het gegeven antwoord en telt niet dubbel
  g=speler();g.click('#tab2');K(g,'[data-a=od][data-k="0"]');l=g.locator('.bdl [data-a=vb]').nth(4);l.scroll_into_view_if_needed();y=Y(g);l.click()
  for _ in range(3): K(g,'[data-a=keus]');g.click('[data-a=volg]')
  goed=g.evaluate('sessie.goed');v=g.evaluate("localStorage.getItem('biedboek-vragen')")
  terug(g,'browser');terug(g,'app');assert '2 van' in M(g) and g.locator('[data-a=volg]').count() and not g.locator('[data-a=keus]:enabled').count()
  g.click('[data-a=volg]');g.click('[data-a=volg]');rust(g);assert '4 van' in M(g) and g.locator('[data-a=keus]:enabled').count() and g.evaluate('sessie.goed')==goed and v==g.evaluate("localStorage.getItem('biedboek-vragen')")
  # Stoppen en uitslag: terug naar de plek waar de ronde begon; een tweede ronde laat geen spoor na
  g.click('[data-a=klaar]');rust(g);assert g.locator('.bdl').count() and abs(Y(g)-y)<3,('stoppen',Y(g),y)
  g.locator('.bdl [data-a=vb]').nth(4).click()
  def ronde(g):
    while g.locator('[data-a=keus]').count(): K(g,'[data-a=keus]');g.click('[data-a=volg]')
  ronde(g);n=g.evaluate('hier');g.click('[data-a=weer]');rust(g);assert g.evaluate('hier')<n;terug(g,'browser');assert g.locator('.bdl').count()
  # Ronde vanuit een bod: Stoppen brengt je naar dat bod
  g.click('#tab1');K(g,'main [data-a=ga]');K(g,EERSTE);k=g.evaluate('kies');K(g,'[data-a=oefsit]');K(g,'[data-a=keus]');g.click('[data-a=volg]');assert 'Stoppen en terug' in M(g);g.click('[data-a=klaar]');rust(g);assert g.evaluate('kies')==k and g.locator('.strook').count()
  # Zoeken: terug naar de zoekresultaten
  g.click('#tab0');g.fill('#zoek','1SA 2K');t=M(g);K(g,'main .rij[data-a=ga]');terug(g,'browser');assert g.input_value('#zoek')=='1SA 2K' and M(g)==t
  # Naam wijzigen en bewaren is geen stap; annuleren met de terugknop kan ook
  n=g.evaluate('hier')
  for knop in('[data-a=naamstop]','#naamf .vol',None):
    g.click('#gebruiker button');g.click(knop) if knop else terug(g,'browser');rust(g);assert g.evaluate('hier')==n and M(g)==t
  # Snel achter elkaar terug en weer verder: browser en app blijven gelijk
  g.evaluate("()=>{const k=s=>document.querySelector(s).click();k('#tab1');k('#tab5');k('#tab2');naar(hier-1);naar(hier-1);k('#tab5');naar(hier-1);k('#tab2')}");g.wait_for_timeout(300);rust(g);terug(g,'browser');assert g.evaluate('tab')=='Biedverloop'
  # Van Beheersing naar de plek bij Oefenen, en terug naar dezelfde plek in het overzicht
  g=speler();g.click('#tab5');g.locator('details.weinig').evaluate('d=>d.open=true');l=g.locator('[data-a=waar]').nth(12);l.scroll_into_view_if_needed();y=Y(g);t=M(g);l.click();g.wait_for_timeout(500);rust(g);assert g.locator('.zelf').count();terug(g,'browser');assert M(g)==t and abs(Y(g)-y)<3,('overzicht',Y(g),y)
  # Niveaus van de trainer
  g.click('#tab2');n=g.evaluate('hier');g.select_option('#kiesniv','2');g.click('[data-a=trainer]');rust(g);assert g.evaluate('hier')==n+1;g.click('[data-a=tkies]');rust(g);assert not g.locator(STAP).count();terug(g,'browser');assert 'Jouw niveau per onderwerp' in M(g);g.click('[data-a=klaar]');rust(g);assert g.locator('.zelf').count() and g.evaluate('hier')==n
  # Hele bieding: terug naar een vorig spel, en weer verder waar je was
  g.evaluate("()=>{if(od!==4){od=4;teken()}}");g.fill('#spelaantal','3');g.click('#spelform button')
  def spel(g):
    while not g.evaluate('!!sessie.af'): g.evaluate("bied(sessie,boekbod(sessie,sessie.na,0)?.bod||'pas')")
  spel(g);t=M(g);g.click('[data-a=partij]');rust(g);t2=M(g);terug(g,'browser');assert M(g)==t;g.click('[data-a=partij]');assert M(g)==t2,'zelfde spel';spel(g);g.click('[data-a=partij]');spel(g);g.click('[data-a=partij]');assert g.evaluate('sessie.eind&&sessie.uit.length===3')
  terug(g,'app');assert 'Spel 3 van 3' in M(g);g.click('[data-a=partij]');assert g.evaluate('sessie.eind&&sessie.uit.length===3');g.click('[data-a=klaar]');rust(g);assert g.locator('#spelform').count()
  # Vanzelf herladen op dezelfde plek (zoals web.js doet): de weg terug blijft bestaan
  g.click('#tab2');K(g,'[data-a=vb][data-k=""]');K(g,'[data-a=keus]');g.click('[data-a=volg]');t=M(g)
  g.evaluate("sessionStorage.setItem('biedboek-staat',JSON.stringify(staat()))");g.reload();g.wait_for_selector('[data-a=keus]');rust(g);assert M(g)==t
  terug(g,'browser');assert '1 van 10' in M(g) and g.locator('[data-a=volg]').count();terug(g,'app');assert g.locator('.zelf').count()
  # Zelf herladen begint opnieuw, en daarna werkt terug weer gewoon
  g.reload();g.wait_for_selector('.tegel');g.wait_for_timeout(300);K(g,'.tegel');rust(g);terug(g,'browser');assert g.locator('.tegel').count()>5
  # Een link met een hekje in een open app
  g.click('#tab5');g.evaluate("location.hash='#kaart'");g.wait_for_timeout(200);assert g.locator('.tegel').count();rust(g);terug(g,'browser');assert g.evaluate('tab')=='Beheersing'
  # Zonder toegang tot de browsergeschiedenis werkt de knop in de app gewoon door
  h=b.new_context(service_workers='block').new_page();h.add_init_script(NAAM+";history.pushState=history.replaceState=()=>{throw 1}");h.on('pageerror',lambda e:E.append(str(e)));h.goto(U);h.wait_for_selector('.tegel');h.click('#tab2');h.click('#tab0');h.locator('.tegel').first.click();h.click(STAP);assert h.locator('.tegel').count()
  assert not E,E;print('goed')
finally: srv.kill()
