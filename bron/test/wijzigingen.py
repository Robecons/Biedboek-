# Draai vanuit de map bron: het scherm Wijzigingen, met gewijzigde afspraken per dag, in beide versies. Met een map erachter maakt hij ook schermafbeeldingen.
import json,subprocess,sys,time
from playwright.sync_api import sync_playwright as P
UIT=sys.argv[1] if len(sys.argv)>1 else ''
NAAM="try{localStorage.getItem('biedboek-bijnaam')||localStorage.setItem('biedboek-bijnaam','Test')}catch{}"
D=json.load(open('../keuzes.json'))['docs'];W=json.load(open('wijzigingen.json'));N=sum(len(d['l']) for d in W['dagen'])
nieuw={'k':'besluit:1','na':'','bod':'','titel':'Proefkeuze','sets':[{'k':'1♥ > 1♠','set':{'forcing':'Mancheforcing','pas':'Nee'}}],'op':1900000000000}
MOCK='''(()=>{const A=DOCS;const db={doc:()=>({set:async()=>{},delete:async()=>{}}),collection:c=>({onSnapshot:f=>f({docs:Object.entries(A).filter(([k])=>k.startsWith(c+'/')).map(([k,d])=>({id:k.split('/')[1],data:()=>d}))})})};window.claude={use:async n=>n==='user'?{canEdit:async()=>MAG}:db}})()'''
srv=subprocess.Popen(['python3','-m','http.server','8147','-d','..'],stdout=-3,stderr=-3);time.sleep(1)
try:
 with P() as p:
  b=p.chromium.launch()
  for naam,pad,docs,mag,maat in(('web telefoon','',None,False,(390,844)),('web smal','',None,False,(340,700)),('web computer','',None,False,(1200,850)),('Claude, beheerder','bron/',D,True,(390,844)),('Claude, bezoeker','bron/',D,False,(390,844)),('Claude, nieuwe keuze','bron/',{**D,'bids/besluit-1900000000000':nieuw},False,(390,844))):
    g=b.new_page(viewport={'width':maat[0],'height':maat[1]},device_scale_factor=2);E=[];g.on('pageerror',lambda e:E.append(str(e)));g.add_init_script(NAAM)
    if docs: g.add_init_script(MOCK.replace('DOCS',json.dumps(docs)).replace('MAG',str(mag).lower()))
    g.goto('http://localhost:8147/'+pad);g.wait_for_selector('.tegel');g.wait_for_timeout(500)
    g.click('#meer')
    if UIT and naam=='web telefoon': g.screenshot(path=UIT+'/menu.png')
    g.click('#tab4');assert g.locator('.wzg').count()==N,naam
    dagen=g.locator('details.wdag:has(.wzg)');assert dagen.count()==len(W['dagen'])
    assert dagen.first.evaluate('d=>d.open') and not dagen.nth(1).evaluate('d=>d.open'),naam   # alleen de nieuwste dag staat open
    if UIT: g.screenshot(path=f'{UIT}/{naam.replace(", ","-").replace(" ","-")}.png')
    g.evaluate("document.querySelectorAll('details.wdag').forEach(d=>d.open=true)")
    t=g.inner_text('main');assert 'undefined' not in t and 'Invalid' not in t,naam
    assert g.evaluate('document.documentElement.scrollWidth')<=maat[0],naam+' te breed'
    assert (g.locator('[data-a=terugb]').count()>0)==mag,naam   # terugdraaien alleen voor wie mag bewerken
    assert ('Net gekozen' in t)==(naam=='Claude, nieuwe keuze'),naam
    met=[w for d in W['dagen'] for w in d['l'] if w.get('k')];assert g.locator('.wzg [data-a=ga]').count()==len(met),naam
    g.locator('.wzg [data-a=ga]').nth(40).click();assert g.locator('.kern').count(),naam
    g.go_back();g.wait_for_timeout(300);assert g.locator('.wzg').count()==N,naam   # met de terugknop weer op de lijst
    assert not E,E;print(naam,'goed');g.close()
finally:srv.kill()
