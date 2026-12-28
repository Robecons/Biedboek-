# Draai vanuit de map bron, na maak.sh: controleert dat het algemene niveau zichzelf aanpast, dat meldt, en terug te zetten is
import json,subprocess,time
from playwright.sync_api import sync_playwright as P
NAAM="try{localStorage.getItem('biedboek-bijnaam')||localStorage.setItem('biedboek-bijnaam','Test')}catch{}"   # anders vraagt de app eerst de naam
U='http://localhost:8153/';srv=subprocess.Popen(['python3','-m','http.server','8153','-d','..'],stdout=-3,stderr=-3);time.sleep(1);fout=[]
def eis(ok,t):
  if not ok: fout.append(t);print('FOUT',t)
try:
 with P() as p:
  br=p.chromium.launch();g=br.new_context(viewport={'width':320,'height':780},service_workers='block').new_page();g.add_init_script(NAAM);g.on('pageerror',lambda e:eis(False,'JS '+str(e)))
  st=lambda:json.loads(g.evaluate("localStorage.getItem('biedboek-trainer')||'null'"))
  def begin(t,n=5):
    g.goto(U);g.evaluate("([t,n])=>{localStorage.clear();if(t)localStorage.setItem('biedboek-trainer',JSON.stringify(t));localStorage.setItem('biedboek-aantal',n)}",[t,n]);g.reload();g.wait_for_selector('.tegel');g.wait_for_timeout(300);g.click('#tab2')
  def ronde(k='',n=5):
    if k is not None: g.click(f'main [data-a=vb][data-k="{k}"]')
    i=0
    while g.locator('[data-a=keus]').count(): eis(not g.locator('#nivmeld').count(),'melding pas aan het einde');g.locator('[data-a=keus]').first.click();g.click('[data-a=volg]');i+=1
    eis(i==n,('ronde',i))
  smal=lambda t:eis(g.evaluate("document.documentElement.scrollWidth<=innerWidth&&[...document.querySelectorAll('main button')].filter(b=>b.checkVisibility({contentVisibilityAuto:true})).every(b=>b.offsetHeight>=44&&b.scrollWidth<=b.clientWidth+1)"),('smal',t))
  def zeggen(naam):   # Oefenen en Beheersing noemen hetzelfde niveau
    g.click('#tab2');eis(g.locator('#kiesniv option:checked').inner_text().startswith(naam+':'),('Oefenen',naam));eis('Ingeschat niveau' not in g.inner_text('main'),'geen tweede niveau op Oefenen');smal('Oefenen')
    g.click('#tab5');eis(g.inner_text('#niveau h3')=='Jouw niveau: '+naam,('Beheersing',naam,g.inner_text('#niveau h3')));smal('Beheersing')
  O={'sa/niemeijer':{'n':2,'r':1}}
  # omlaag: meer dan een ronde aan fouten; de niveaus per onderwerp blijven staan
  begin({'s':3,'o':O,'w':{'2':'0'*20}});ronde();m=g.inner_text('#nivmeld');eis('Je niveau gaat van Expert naar Gevorderd.' in m and 'Van je laatste 20 antwoorden op niveau Gevorderd' in m,m);t=st();eis(t['s']==2 and t['van']==3 and 'w' not in t and 'sa/niemeijer' in t['o'],('omlaag',t));smal('melding');g.screenshot(path='/tmp/nivmeld.png')
  zeggen('Gevorderd');g.screenshot(path='/tmp/nivbeheers.png',full_page=True);g.click('#tab2');g.locator('[data-a=nivterug]').scroll_into_view_if_needed();g.screenshot(path='/tmp/nivoefen.png')
  # terugzetten op het eindscherm, en dan blijft het staan tot er 20 nieuwe antwoorden zijn
  begin({'s':3,'o':O,'w':{'2':'0'*20}});ronde();g.click('#nivmeld [data-a=nivterug]');t=st();eis(t['s']==3 and 'van' not in t and 'w' not in t and 'sa/niemeijer' in t['o'],('terug',t));eis('Je niveau is weer Expert.' in g.inner_text('#nivmeld') and not g.locator('[data-a=nivterug]').count(),'teruggezet');zeggen('Expert')
  g.click('#tab2');ronde();eis(st()['s']==3 and not g.locator('#nivmeld').count(),'blijft staan');eis(sum(map(len,st()['w'].values()))==5,('telt opnieuw',st()['w']))
  # terugzetten kan ook later, op Oefenen
  begin({'s':2,'o':O,'van':1});g.click('[data-a=nivterug]');eis(st()['s']==1 and st()['o']==O,'terug op Oefenen');zeggen('Basis')
  # omhoog: een ronde van vijf haalt van twintig keer goed hooguit vijf weg, dus vul alleen niveau 2 en speel niveau 1 na via de grenzen
  G=lambda s,w:g.evaluate("([s,w])=>{localStorage.setItem('biedboek-trainer',JSON.stringify({s,o:{},w}))}",[s,w])
  for s,w,wil in((1,{'2':'1'*16+'0'*4},2),(1,{'2':'1'*15+'0'*5},1),(1,{'2':'1'*19},1),(3,{'3':'1'*20},3),(2,{'2':'1'*12+'0'*8},2),(2,{'2':'1'*11+'0'*9},1),(1,{'1':'0'*20},1),(3,{'1':'0'*20},2),(1,{'1':'0'*20,'2':'1'*20},1)):
    begin({'s':s,'o':{}});g.click('main [data-a=vb][data-k=""]')
    while g.locator('[data-a=keus]').count():
      g.locator('[data-a=keus]').first.click()
      if 'score' in g.inner_text('[data-a=volg]'): G(s,w)   # vlak voor het einde de stand klaarzetten
      g.click('[data-a=volg]')
    eis(st()['s']==wil,('grens',s,w,st()));eis(g.locator('#nivmeld').count()==(s!=wil),('melding',s,w))
  # gericht oefenen telt niet mee; hele spellen wel
  begin({'s':2,'o':{}});g.click('[data-a=od][data-k="1"]');ronde('niemeijer');eis('w' not in st(),('conventie telt niet',st()))
  begin({'s':2,'o':{},'w':{'2':'0'*20}});g.click('[data-a=od][data-k="4"]');g.fill('#spelaantal','2');g.click('#spelform button')
  for i in range(2):
    while g.locator('[data-a=bied]').count(): g.locator('[data-a=bied][data-k=pas]').first.click()
    g.click('main .act .vol')
  eis('volgens het biedboek' in g.inner_text('h2') and 'Je niveau gaat van Gevorderd naar Basis.' in g.inner_text('#nivmeld'),('melding na hele biedingen',g.inner_text('main')[:300]))
  # zonder gekozen niveau: geen melding, wel een inschatting
  begin(None);ronde();eis(st() is None and not g.locator('#nivmeld').count(),'zonder niveau');br.close()
finally: srv.kill()
print('fout:',len(fout));raise SystemExit(bool(fout))
