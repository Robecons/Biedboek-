# Draai vanuit de map bron, na maak.sh: controleert het overzicht van wat goed gaat, aandacht vraagt en te weinig geoefend is
import json,subprocess,time,sys
from playwright.sync_api import sync_playwright as P
NAAM="try{localStorage.getItem('biedboek-bijnaam')||localStorage.setItem('biedboek-bijnaam','Test')}catch{}"   # anders vraagt de app eerst de naam
U='http://localhost:8142/';srv=subprocess.Popen(['python3','-m','http.server','8142','-d','..'],stdout=-3,stderr=-3);time.sleep(1)
B=json.load(open('bundels.json'))['bundels'];ow={b['id']+'/'+o['id']:o for b in B for o in b['ow']};fout=[]
def eis(ok,t):
  if not ok: fout.append(t);print('FOUT',t)
try:
 with P() as p:
  br=p.chromium.launch();c=br.new_context(viewport={'width':320,'height':780},service_workers='block');g=c.new_page();g.add_init_script(NAAM);g.on('pageerror',lambda e:eis(False,'JS '+str(e)))
  def begin(st=None,extra={},mix=None):   # zonder mix is alles door elkaar geoefend
    if st: extra={'biedboek-gemengd':st if mix is None else mix,**extra}
    g.goto(U);g.evaluate("([s,x])=>{localStorage.clear();if(s)localStorage.setItem('biedboek-vragen',JSON.stringify(s));for(const k in x)localStorage.setItem(k,x[k])}",[st,{k:v if isinstance(v,str) else json.dumps(v) for k,v in extra.items()}]);g.reload();g.wait_for_selector('.tegel');g.wait_for_timeout(300);g.click('#tab5')
  tel=lambda:[int(x) for x in g.locator('.tel b').all_inner_texts()]
  blok=lambda t:g.locator(f'main>h3:text-is("{t}") + .bdls .bdl')
  blokv=lambda:g.locator('main>h3:text-is("Voorlopig beeld") ~ .bdls').first.inner_text()
  # zonder voortgang: geen oordeel
  begin();eis(tel()==[0,0,len(ow)],('leeg',tel()));eis('nog te weinig geoefend voor een oordeel' in g.inner_text('main'),'tekst leeg')
  # grenzen: 8 van 10 is goed, 7 van 10 vraagt aandacht, 9 van 9 is te weinig
  st={}
  for k,n,goed in(('sa/niemeijer',10,8),('slem/azen',10,7),('zonderfit/twoway',10,2),('twee/multi',9,9)): st.update({x:int(i<goed) for i,x in enumerate(ow[k]['v'][:n])})
  begin(st);t=g.inner_text('main');eis(tel()==[2,1,len(ow)-3],('grenzen',tel()));eis('8 van 10 goed' in blok('Gaat goed').inner_text(),'goed')
  l=blok('Vraagt aandacht').all_inner_texts();eis(len(l)==2 and '2 van 10' in l[0] and '7 van 10' in l[1],('zwakste eerst',l));eis('9 van 9 goed' in blokv(),'te weinig')
  # smal scherm
  for w in(320,390,1100):
    g.set_viewport_size({'width':w,'height':780});eis(g.evaluate('document.documentElement.scrollWidth<=innerWidth'),('breed',w));eis(g.evaluate("[...document.querySelectorAll('main button')].every(b=>b.offsetHeight>=44&&b.scrollWidth<=b.clientWidth+1)"),('knop',w))
  # oefenen vanuit het overzicht: alleen dat onderwerp, zelfde sleutels, daarna terug met bijgewerkte stand
  g.click('[data-a=vb][data-k="b:zonderfit/twoway"]');n=0;ids=set(ow['zonderfit/twoway']['v'])
  while g.locator('[data-a=keus]').count():
    voor=g.evaluate("JSON.parse(localStorage.getItem('biedboek-vragen'))");g.locator('[data-a=keus]').first.click();na=g.evaluate("JSON.parse(localStorage.getItem('biedboek-vragen'))");eis({k for k in na if na[k]!=voor.get(k)}<=ids,'vreemde vraag');n+=1;g.click('[data-a=volg]')
  eis(n==10,('ronde',n));eis('Terug naar je overzicht' in g.inner_text('main'),'terugknop');g.click('[data-a=klaar]');eis(g.locator('.tel').count()==1,'terug naar overzicht');eis(all(k in g.evaluate("JSON.parse(localStorage.getItem('biedboek-vragen'))") for k in st),'oude voortgang weg')
  # de instelling voor tussenbiedingen verandert het overzicht niet
  begin(st,{'biedboek-tussenbod':'zonder'});eis(tel()==[2,1,len(ow)-3],('tussenbod',tel()));g.click('.weinig summary');g.click('[data-k="b:tussen/leb1sa"]');eis(g.locator('[data-a=keus]').count()>1,'tussenbod oefenen')
  # voorlopige indicatie vanaf vier antwoorden, apart van de oordelen
  S2=dict(st);S2.update({x:int(i<1) for i,x in enumerate(ow['sa/stayman']['v'][:4])});S2.update({x:1 for x in ow['sa/jacoby']['v'][:5]});S2.update({x:0 for x in ow['sa/minor']['v'][:3]})
  begin(S2);eis(tel()==[2,1,len(ow)-3],('voorlopig telt niet als oordeel',tel()));w=g.locator('main>h3:text-is("Voorlopig beeld") ~ .bdls').first.locator('.bdl').all_inner_texts();eis(len(w)==3 and '1 van 4 goed' in w[0] and 'Voorlopig: vraagt aandacht' in w[0] and all('Voorlopig: gaat goed' in x for x in w[1:]),('voorlopig',w));eis(f'Nog niets over te zeggen ({len(ow)-6})' in g.inner_text('main'),'rest')
  # eigen knop in het menu: past op een smalle telefoon, is van Oefenen af, en laat een lopende oefening staan
  for w in(320,360,390,1100):
    g.set_viewport_size({'width':w,'height':780});eis(g.evaluate("(()=>{const b=[...document.querySelectorAll('#tabs button')],r=b.map(x=>x.getBoundingClientRect());return b.length===4&&r.every(x=>x.top===r[0].top&&x.height>=44&&x.right<=innerWidth-15)&&b.every(x=>x.scrollWidth<=x.clientWidth)&&document.documentElement.scrollWidth<=innerWidth})()"),('menu past niet',w));g.screenshot(path=f'/tmp/beheer{w}.png')
  begin(S2,{'biedboek-trainer':{'s':1,'o':{}}});g.click('#tab2');eis('Hoe goed beheers' not in g.inner_text('main'),'van Oefenen af');g.click('[data-a=vb][data-k="t:"]');t=g.inner_text('main');g.click('#tab5');g.click('#tab5');eis(g.locator('.tel').count()==1,'Beheersing');g.click('[data-a=terugoef]');eis(g.inner_text('main')==t,'lopende oefening blijft')
  # weging: gericht telt voor een kwart, door elkaar gaat voor, en gericht verandert dat niet
  N=ow['sa/niemeijer']['v'];rij=lambda:g.locator('.bdl:has([data-k="b:sa/niemeijer"])').inner_text()
  begin({x:1 for x in N[:39]},mix={});eis(tel()==[0,0,len(ow)] and '39 van 39 goed in eerdere antwoorden' in rij() and 'Voorlopig: gaat goed' in rij(),('39 gericht',rij()))
  begin({x:1 for x in N[:40]},mix={});eis(tel()==[0,1,len(ow)-1],('40 gericht',tel()))
  begin({x:1 for x in N[:30]},mix={x:0 for x in N[:5]});eis(tel()==[1,0,len(ow)-1] and '0 van 5 goed door elkaar' in rij() and '25 van 25 goed in eerdere antwoorden' in rij(),('samen geteld',rij()));g.screenshot(path='/tmp/weging.png',full_page=True)
  L=lambda k:g.evaluate("k=>JSON.parse(localStorage.getItem(k)||'{}')",k)
  def ronde():
    n=0
    while g.locator('[data-a=keus]').count(): g.locator('[data-a=keus]').first.click();g.click('[data-a=volg]');n+=1
    return n
  begin();g.click('.weinig summary') if not g.locator('.weinig[open]').count() else None;g.click('[data-k="b:sa/niemeijer"]');ronde();eis(len(L('biedboek-vragen'))==10 and set(L('biedboek-gemengd').values())<={4,5} and len(L('biedboek-gemengd'))==10,'gericht staat als gericht')
  begin({x:1 for x in N[:4]},mix={x:5 for x in N[:4]});eis('4 van 4 goed gericht' in rij() and 'eerdere' not in rij(),('nieuw gericht',rij()))
  begin();eis(not g.locator('main [data-a=vb][data-k=""]').count(),'door elkaar staat alleen bij Oefenen');g.click('#tab2');g.click('main [data-a=vb][data-k=""]');ronde();eis(len(L('biedboek-gemengd'))>=8 and L('biedboek-gemengd').items()<=L('biedboek-vragen').items(),('door elkaar',len(L('biedboek-gemengd'))))
  inb={x for o in ow.values() for x in o['v']};print('door elkaar in een onderwerp:',len(set(L('biedboek-gemengd'))&inb),'van',len(L('biedboek-gemengd')))
  begin();g.click('#tab2');g.evaluate("document.querySelector('[data-a=od][data-k=\"0\"]').click()");g.click('[data-a=vb][data-k="b:sa"]');ronde();m=L('biedboek-gemengd');eis(5<=len(m)<=10 and set(m.values())<={2,3,4,5} and sum(x<4 for x in m.values())>=4,('thema',m))
  begin();g.click('#tab2');g.evaluate("document.querySelector('[data-a=od][data-k=\"2\"]').click()");g.click('[data-a=oefsit][data-k="1SA"]');ronde();m=L('biedboek-gemengd');eis(3<=len(m)<=10 and set(m.values())<={2,3,4,5} and sum(x<4 for x in m.values())>=2,('biedverloop',m))
  # twintig per thema is genoeg; een thema verandert een antwoord door elkaar niet
  begin({x:1 for x in N[:19]},mix={x:3 for x in N[:19]});eis(tel()==[0,0,len(ow)] and '19 van 19 goed per thema of biedverloop' in rij(),('19 thema',rij()))
  begin({x:1 for x in N[:20]},mix={x:3 for x in N[:20]});eis(tel()==[0,1,len(ow)-1],('20 thema',tel()))
  sa={x:1 for k,o in ow.items() if k.startswith('sa/') for x in o['v']};begin(sa);g.click('#tab2');g.evaluate("document.querySelector('[data-a=od][data-k=\"0\"]').click()");g.click('[data-a=vb][data-k="b:sa"]');ronde();eis(L('biedboek-gemengd')==sa,'thema laat door elkaar staan')
  # biedingen in hele spellen tellen dubbel, per afspraak een keer; thema telt voor 1, conventie voor een half
  g.wait_for_timeout(200);PK=g.evaluate("Object.entries(REGELS.plek).filter(([k,l])=>l.length===1&&l[0][0]+'/'+l[0][1]==='sa/niemeijer').map(x=>x[0])")
  for soort,n,tl in((0,4,[0,0]),(0,5,[0,1]),(2,9,[0,0]),(2,10,[0,1]),(4,19,[0,0]),(4,20,[0,1])): begin(None,{'biedboek-biedingen':{k:soort+1 for k in PK[:n]}});eis(tel()[:2]==tl and f'{n} van {n} goed in hele biedingen' in rij(),('hele biedingen',soort,n,tel(),rij()))
  begin(None,{'biedboek-biedingen':{**{k:0 for k in PK[:3]},**{k:1 for k in PK[3:5]}}});eis(tel()[:2]==[1,0] and '2 van 5 goed in hele biedingen' in rij(),'fout geboden');g.screenshot(path='/tmp/bieding.png')
  # wat alleen gericht goed ging, komt door elkaar weer aan de beurt
  alle={x:1 for o in ow.values() for x in o['v']};ST={'biedboek-trainer':{'s':1,'o':{}}};begin(alle,ST,mix={});g.click('#tab2');g.click('[data-a=vb][data-k="t:"]');n=ronde();eis(n==10 and len(L('biedboek-gemengd'))>=5,('trainer na gericht',n,len(L('biedboek-gemengd'))))
  # opnieuw beginnen: pas na bevestiging, en alleen de voortgang
  X={'biedboek-kaarten':'{"1SA":{"n":1,"d":1}}','biedboek-gespeeld':'{"n":3,"goed":2}','biedboek-partijen':'{"a":1}','biedboek-tussenbod':'met','biedboek-bijnaam':'Test','biedboek-keuzes':'{}'}
  begin();eis(not g.locator('[data-a=wis]').count(),'niets te wissen');begin(st,X);alles=lambda:g.evaluate('({...localStorage})');voor=alles()
  g.set_viewport_size({'width':320,'height':780});g.click('[data-a=wis]');eis(alles()==voor,'vraagt eerst');eis(g.evaluate("[...document.querySelectorAll('main button')].every(b=>b.offsetHeight>=44&&b.scrollWidth<=b.clientWidth+1)&&document.documentElement.scrollWidth<=innerWidth"),'wisknoppen smal');g.locator('#wis').screenshot(path='/tmp/wis.png')
  g.click('[data-a=wisnee]');eis(alles()==voor and g.locator('[data-a=wis]').count()==1,'nee bewaart alles')
  g.click('[data-a=wis]');g.click('[data-a=wisja]');eis(alles()=={k:v for k,v in voor.items() if k in('biedboek-tussenbod','biedboek-bijnaam','biedboek-keuzes')},('gewist',alles()));eis(tel()==[0,0,len(ow)] and 'spellen helemaal' not in g.inner_text('main'),'leeg na wissen')
  g.reload();g.wait_for_selector('.tegel');g.click('#tab5');eis(tel()==[0,0,len(ow)],'leeg na herladen')
finally: srv.kill()
print('klaar, fouten:',len(fout));sys.exit(bool(fout))
