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
  def begin(st=None,extra={}):
    g.goto(U);g.evaluate("([s,x])=>{localStorage.clear();if(s)localStorage.setItem('biedboek-vragen',JSON.stringify(s));for(const k in x)localStorage.setItem(k,x[k])}",[st,extra]);g.reload();g.wait_for_selector('.tegel');g.wait_for_timeout(300);g.click('#tab2');g.click('[data-a=oordeel]')
  tel=lambda:[int(x) for x in g.locator('.tel b').all_inner_texts()]
  blok=lambda t:g.locator(f'main>h3:text-is("{t}") + .bdls .bdl')
  # zonder voortgang: geen oordeel
  begin();eis(tel()==[0,0,len(ow)],('leeg',tel()));eis('nog te weinig geoefend voor een oordeel' in g.inner_text('main'),'tekst leeg')
  # grenzen: 8 van 10 is goed, 7 van 10 vraagt aandacht, 9 van 9 is te weinig
  st={}
  for k,n,goed in(('sa/niemeijer',10,8),('slem/azen',10,7),('zonderfit/twoway',10,2),('twee/multi',9,9)): st.update({x:int(i<goed) for i,x in enumerate(ow[k]['v'][:n])})
  begin(st);t=g.inner_text('main');eis(tel()==[2,1,len(ow)-3],('grenzen',tel()));eis('8 van 10 goed' in blok('Gaat goed').inner_text(),'goed')
  l=blok('Vraagt aandacht').all_inner_texts();eis(len(l)==2 and '2 van 10' in l[0] and '7 van 10' in l[1],('zwakste eerst',l));g.click('.weinig summary');eis('9 van 9 goed' in g.inner_text('.weinig'),'te weinig')
  # smal scherm
  for w in(320,390,1100):
    g.set_viewport_size({'width':w,'height':780});eis(g.evaluate('document.documentElement.scrollWidth<=innerWidth'),('breed',w));eis(g.evaluate("[...document.querySelectorAll('main button')].every(b=>b.offsetHeight>=44&&b.scrollWidth<=b.clientWidth+1)"),('knop',w))
  # oefenen vanuit het overzicht: alleen dat onderwerp, zelfde sleutels, daarna terug met bijgewerkte stand
  g.click('[data-a=vb][data-k="b:zonderfit/twoway"]');n=0;ids=set(ow['zonderfit/twoway']['v'])
  while g.locator('[data-a=keus]').count():
    voor=g.evaluate("JSON.parse(localStorage.getItem('biedboek-vragen'))");g.locator('[data-a=keus]').first.click();na=g.evaluate("JSON.parse(localStorage.getItem('biedboek-vragen'))");eis({k for k in na if na[k]!=voor.get(k)}<=ids,'vreemde vraag');n+=1;g.click('[data-a=volg]')
  eis(n==10,('ronde',n));eis('Terug naar je overzicht' in g.inner_text('main'),'terugknop');g.click('[data-a=klaar]');eis(g.locator('.tel').count()==1,'terug naar overzicht');eis(all(k in g.evaluate("JSON.parse(localStorage.getItem('biedboek-vragen'))") for k in st),'oude voortgang weg')
  g.click('[data-a=klaar]');eis(g.locator('[data-a=oordeel]').count()==1,'terug naar Oefenen')
  # de instelling voor tussenbiedingen verandert het overzicht niet
  begin(st,{'biedboek-tussenbod':'zonder'});eis(tel()==[2,1,len(ow)-3],('tussenbod',tel()));g.click('.weinig summary');g.click('[data-k="b:tussen/leb1sa"]');eis(g.locator('[data-a=keus]').count()>1,'tussenbod oefenen')
  # Oefenen zelf: wat goed gaat en wat niet, met een voorlopige indicatie vanaf vier antwoorden
  S2=dict(st);S2.update({x:int(i<1) for i,x in enumerate(ow['sa/stayman']['v'][:4])});S2.update({x:1 for x in ow['sa/jacoby']['v'][:5]});S2.update({x:0 for x in ow['sa/minor']['v'][:3]})
  begin(S2);eis(tel()==[2,1,len(ow)-3],('voorlopig telt niet als oordeel',tel()));g.click('.weinig summary');w=g.locator('.weinig .bdl').all_inner_texts();eis('1 van 4 goed' in w[0] and 'Voorlopig: vraagt aandacht' in w[0] and 'Voorlopig: gaat goed' in w[1]+w[2],('voorlopig eerst',w[:3]));eis(sum('Voorlopig' in x for x in w)==3,'drie voorlopig')
  g.set_viewport_size({'width':320,'height':780});g.click('main [data-a=klaar]');b=[x.split('\n') for x in g.locator('.beheers dd').all_inner_texts()];b=[[y.strip() for y in x if y.strip()] for x in b]
  eis(b==[['Two-way checkback','Azen vragen bij SA','Stayman voorlopig'],['Niemeijer','2♦ Multi voorlopig','Jacoby-transfer voorlopig']],('op Oefenen',b));eis(f'Over {len(ow)-6} andere onderwerpen' in g.inner_text('main'),'rest');eis(g.evaluate('document.documentElement.scrollWidth<=innerWidth'),'smal Oefenen');g.locator('.beheers').scroll_into_view_if_needed();g.screenshot(path='/tmp/beheers.png')
  begin();g.click('main [data-a=klaar]');eis(not g.locator('.beheers').count() and 'Na 4 vragen' in g.inner_text('main'),'Oefenen zonder voortgang')
  # opnieuw beginnen: pas na bevestiging, en alleen de voortgang
  X={'biedboek-kaarten':'{"1SA":{"n":1,"d":1}}','biedboek-gespeeld':'{"n":3,"goed":2}','biedboek-partijen':'{"a":1}','biedboek-tussenbod':'met','biedboek-bijnaam':'Test','biedboek-keuzes':'{}'}
  begin();eis(not g.locator('[data-a=wis]').count(),'niets te wissen');begin(st,X);alles=lambda:g.evaluate('({...localStorage})');voor=alles()
  g.set_viewport_size({'width':320,'height':780});g.click('[data-a=wis]');eis(alles()==voor,'vraagt eerst');eis(g.evaluate("[...document.querySelectorAll('main button')].every(b=>b.offsetHeight>=44&&b.scrollWidth<=b.clientWidth+1)&&document.documentElement.scrollWidth<=innerWidth"),'wisknoppen smal');g.locator('#wis').screenshot(path='/tmp/wis.png')
  g.click('[data-a=wisnee]');eis(alles()==voor and g.locator('[data-a=wis]').count()==1,'nee bewaart alles')
  g.click('[data-a=wis]');g.click('[data-a=wisja]');eis(alles()=={k:v for k,v in voor.items() if k in('biedboek-tussenbod','biedboek-bijnaam','biedboek-keuzes')},('gewist',alles()));eis(tel()==[0,0,len(ow)] and 'spellen' not in g.inner_text('main'),'leeg na wissen')
  g.reload();g.wait_for_selector('.tegel');g.click('#tab2');g.click('[data-a=oordeel]');eis(tel()==[0,0,len(ow)],'leeg na herladen')
finally: srv.kill()
print('klaar, fouten:',len(fout));sys.exit(bool(fout))
