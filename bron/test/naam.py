# Draai vanuit de map bron, na maak.sh: de app vraagt één keer de naam en gebruikt die bij een melding en een gedeelde link, in beide versies
import subprocess,time,urllib.parse
from playwright.sync_api import sync_playwright as P
srv=[subprocess.Popen(['python3','-m','http.server',str(o),'-d',d],stdout=-3,stderr=-3) for o,d in((8161,'..'),(8162,'.'))];time.sleep(1)
RAAR='<b>Zoë</b> & Co'
try:
 with P() as p:
  b=p.chromium.launch();E=[]
  def toestel():
    g=b.new_context(viewport={'width':320,'height':640},service_workers='block').new_page();g.on('pageerror',lambda e:E.append(str(e)));return g
  klik=lambda g,a,k:g.evaluate("([a,k])=>{const x=document.createElement('button');x.dataset.a=a;x.dataset.k=k;document.body.append(x);x.click();x.remove()}",[a,k])
  smal=lambda g:g.evaluate('document.documentElement.scrollWidth')<=320
  for poort in(8161,8162):
    U=f'http://localhost:{poort}/';g=toestel();g.goto(U);g.wait_for_selector('#naamf')
    assert 'Hoe heet je?' in g.inner_text('main') and not g.locator('nav button').count() and not g.locator('[data-a=naamstop]').count() and smal(g);g.screenshot(path=f'/tmp/n{poort}.png')
    g.fill('#naam','   ');g.click('#naamf .vol');assert 'Vul eerst je naam in' in g.inner_text('#meld') and g.locator('#naamf').count()
    g.fill('#naam','  '+RAAR+' ');g.keyboard.press('Enter');g.wait_for_selector('.tegel')
    g.reload();g.wait_for_selector('.tegel');assert not g.locator('#naamf').count(),'maar één keer vragen'
    klik(g,'ga','1SA > 2♣');g.click('[data-a=fout]');u=urllib.parse.parse_qs(urllib.parse.urlsplit(g.get_attribute('#mlink','href')).query)
    assert u['q4_textarea2'][0].startswith('Naam: '+RAAR+'\n'),u;g.click('[data-a=foutstop]')
    # wijzigen en annuleren brengen je terug op dezelfde plek
    t=g.inner_text('main');g.click('#meer');assert 'Naam: '+RAAR in g.inner_text('#menu') and smal(g);g.click('#menu [data-a=naam]');assert g.input_value('#naam')==RAAR;g.click('[data-a=naamstop]');assert g.inner_text('main')==t
    g.click('#meer');g.click('#menu [data-a=naam]');g.fill('#naam','Kaart');g.click('#naamf .vol');assert g.inner_text('main')==t and g.evaluate("localStorage.getItem('biedboek-bijnaam')")=='Kaart'
    # de naam staat op elk scherm in de kop, past op een smalle telefoon en is daar te wijzigen
    kop=lambda:g.locator('#gebruiker').inner_text().strip()
    for i in(0,1,2): g.click(f'#tab{i}');assert kop()=='Kaart'
    klik(g,'tab','3');assert kop()=='Kaart'
    g.click('#gebruiker button');assert kop()=='' and g.input_value('#naam')=='Kaart';g.fill('#naam','W'*20);g.click('#naamf .vol');assert kop()=='W'*20 and smal(g)
    assert g.evaluate("(()=>{const k=document.querySelector('#gebruiker button').getBoundingClientRect(),m=document.querySelector('#meer').getBoundingClientRect(),t=document.querySelector('#tab0').getBoundingClientRect();return k.right<=304&&k.height>=44&&k.top>=m.bottom-8&&k.bottom<=t.top+1})()"),'kop past niet';g.screenshot(path=f'/tmp/lang{poort}.png');klik(g,'tab','0')
    # opnieuw beginnen met oefenen laat de naam staan; na een naamswijziging maakt de app een nieuwe link
    klik(g,'vb','')
    while g.locator('[data-a=keus]').count():g.locator('[data-a=keus]').first.click();g.click('[data-a=volg]')
    g.click('[data-a=deel]');g.wait_for_selector('#deellink');l1=g.input_value('#deellink');g.click('main [data-a=naam]');g.fill('#naam',RAAR);g.click('#naamf .vol');assert not g.locator('#deellink').count()
    g.click('[data-a=deel]');g.wait_for_selector('#deellink');l2=g.input_value('#deellink');assert l1!=l2;klik(g,'wisja','');assert g.evaluate("localStorage.getItem('biedboek-bijnaam')")==RAAR
  # wie een link krijgt en de app nog niet kent, vult eerst een naam in en ziet dan de handen
  h=toestel();h.goto('http://localhost:8161/'+l2[l2.index('#'):]);h.wait_for_selector('#naamf');h.wait_for_timeout(500);h.fill('#naam','Partner');h.click('#naamf .vol');assert RAAR+' wil met je vergelijken' in h.inner_text('main')
  assert not E,E;print('goed')
finally:[s.kill() for s in srv]
