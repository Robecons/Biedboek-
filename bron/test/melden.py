# Draai vanuit de map bron, na maak.sh: melden dat iets niet klopt, op elke plek, in de web-app (..) en de Claude-versie (.)
import json,subprocess,time,urllib.parse
from playwright.sync_api import sync_playwright as P
NAAM="try{localStorage.getItem('biedboek-bijnaam')||localStorage.setItem('biedboek-bijnaam','Test')}catch{}"   # anders vraagt de app eerst de naam
MOCK='''(()=>{const L={};window.claude={use:async()=>({doc:()=>({set:async()=>{window.GESCHREVEN=1;throw 0},delete:async()=>{throw 0}}),collection:c=>({onSnapshot:f=>{L[c]=f;f({docs:[]});window.VUUR=()=>L.bids({docs:[]})}})})}})()'''
MEL=[dict(id='1',datum='2026-12-27',waar='1SA – 2♣',k='1SA > 2♣',tekst='<b>Klopt</b> niet',bij='Hand: ♠ A'),dict(id='2',datum='2026-12-26',waar='Stayman',c='stayman',tekst='Oud',besluit='Blijft zo.')]
srv=[subprocess.Popen(['python3','-m','http.server',str(o),'-d',d],stdout=-3,stderr=-3) for o,d in((8128,'..'),(8132,'.'))];time.sleep(1)
try:
 with P() as p:
  b=p.chromium.launch();E=[]
  for poort in(8128,8132):
    web=poort==8128;c=b.new_context(viewport={'width':320,'height':640},service_workers='block');c.route('**/meldingen.json',lambda r:r.fulfill(json=MEL));g=c.new_page();g.add_init_script(NAAM);g.on('pageerror',lambda e:E.append(str(e)))
    if not web:g.add_init_script(MOCK)
    g.goto(f'http://localhost:{poort}/');g.wait_for_selector('.tegel');g.wait_for_timeout(500)
    klik=lambda a,k:g.evaluate("([a,k])=>{const x=document.createElement('button');x.dataset.a=a;x.dataset.k=k;document.body.append(x);x.click();x.remove()}",[a,k])
    def melding(naam,moet,foto=None):
      g.locator('[data-a=fout]').last.click();assert g.evaluate("document.activeElement.id")=='mt',naam
      g.click('#mlink');assert 'Schrijf eerst' in g.inner_text('#meld')   # leeg gaat niet
      g.keyboard.type('Dit is <b>8-9</b> & meer');u=urllib.parse.parse_qs(urllib.parse.urlsplit(g.get_attribute('#mlink','href')).query)
      assert u['q3_textarea1']==['Dit is <b>8-9</b> & meer'],u;t=u['q4_textarea2'][0]
      for x in['Naam: Test','web-app' if web else 'Claude-versie']+moet: assert x in t,(naam,x,t)
      assert 'undefined' not in t and 'null' not in t,t
      assert g.evaluate('document.documentElement.scrollWidth')<=320,('breed',naam)
      if foto:g.locator('#mf').scroll_into_view_if_needed();g.screenshot(path=foto)
      if web:print(f'--- {naam}\n{t}')
      if not web:   # nieuwe gegevens uit de database terwijl iemand typt
        g.focus('#mt');g.evaluate('VUUR()');assert g.input_value('#mt')=='Dit is <b>8-9</b> & meer' and g.evaluate("document.activeElement.id")=='mt'
      g.click('[data-a=foutstop]');assert not g.locator('#mf').count()
    # de open melding telt mee in het menu, de afgehandelde niet
    n=1 if web else 1+len(json.load(open('open.json')))   # de proefdatabase van de Claude-versie heeft nog geen besluiten
    assert g.inner_text('#meer')==f'Meer ({n})',g.inner_text('#meer');g.click('#meer');assert g.inner_text('#tab3')==f'Open punten ({n})',g.inner_text('#tab3');g.click('#meer')
    klik('ga','1SA > 2♣');melding('afspraak',['Afspraak: 1SA – 2♣','Er staat: '],f'/tmp/a{poort}.png')
    assert 'Hierover is een melding' in g.inner_text('main') and '<b>Klopt</b> niet' in g.inner_text('main')
    klik('tab','3');m=g.inner_text('main');assert 'Gemeld door gebruikers' in m and '1\nGemeld' in m and m.index('<b>Klopt</b>')<m.index('Afgehandelde meldingen')<m.index('Blijft zo.');g.screenshot(path=f'/tmp/o{poort}.png');assert g.evaluate('document.documentElement.scrollWidth')<=320
    g.locator('article [data-a=ga][data-k="1SA > 2♣"]').first.click();assert g.locator('.strook').count()
    klik('conv','stayman');melding('onderwerp',['Onderwerp: Stayman'])
    g.click('[data-a=cd][data-k="1"]');g.locator('details summary').first.click();g.locator('details [data-a=fout]').first.wait_for()
    g.locator('details [data-a=fout]').first.click();assert 'Voorbeeldhand bij: Stayman' in g.evaluate("document.querySelector('#mb').textContent");g.click('[data-a=foutstop]')
    for k in('','controles','b:slem'):
      klik('vb',k);assert not g.locator('[data-a=fout]').count(),'niet voor het antwoord';a=g.locator('[data-a=keus]').first;kz=a.get_attribute('data-k');a.click()
      melding('vraag '+k,['Mijn antwoord: '+kz,'Volgens het biedboek: ','Code: '],f'/tmp/v{poort}.png' if not k else None)
    klik('start','1SA');g.click('[data-a=toon]');melding('kaartje',['Afspraak: 1SA'])
    klik('klaar','');g.click('#spelform button');n=0
    while g.locator('.pasbod').count() and n<9:g.click('.pasbod');n+=1
    melding('hele bieding',['Hele bieding met partner','Partner: ♠'])
    assert not g.evaluate('window.GESCHREVEN')
  assert not E,E;print('goed')
finally:[s.kill() for s in srv]
