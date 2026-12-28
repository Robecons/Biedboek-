# Draai vanuit de map bron, na maak.sh: controleert de eigen toegang voor twee personen, elk op een eigen toestel.
# Gebruikt een nagebootste opslag. Met FIRESTORE_URL (de Firestore-emulator) worden ook de echte regels gebruikt.
import json,subprocess,time,sys,os,base64
from playwright.sync_api import sync_playwright as P
U='http://localhost:8129/';FS=os.environ.get('FIRESTORE_URL','');srv=subprocess.Popen(['python3','-m','http.server','8129','-d','..'],stdout=-3,stderr=-3);time.sleep(1)
B=json.load(open('bundels.json'))['bundels'];ow={b['id']+'/'+o['id']:o['v'] for b in B for o in b['ow']};fout=[];docs={};weg=False
G=os.environ.get('GEHEIM','geheimgeheimgeheimgeheimgeheimgeheimgeheim1');n64=lambda t:base64.urlsafe_b64encode(t.encode()).decode().rstrip('=')
link=lambda i,g=G:f'{U}#ik=1.{i}.{g}.{n64("Ruit")}.{n64("Klaver")}.e'
def eis(ok,t):
  if not ok: fout.append(t);print('FOUT',t)
def opslag(r):
  if weg: return r.abort()
  k=r.request.url.split('?')[0]
  if r.request.method=='PATCH': docs[k]=r.request.post_data;return r.fulfill(body=docs[k],content_type='application/json',headers={'Access-Control-Allow-Origin':'*'})
  if r.request.method=='OPTIONS': return r.fulfill(status=204,headers={'Access-Control-Allow-Origin':'*','Access-Control-Allow-Headers':'*','Access-Control-Allow-Methods':'*'})
  r.fulfill(status=200 if k in docs else 404,body=docs.get(k,'{}'),content_type='application/json',headers={'Access-Control-Allow-Origin':'*'})
def toestel(b,stel=True,naam=True,**k):
  c=b.new_context(viewport={'width':320,'height':780},service_workers='block',**k);g=c.new_page();g.on('pageerror',lambda e:eis(False,'JS '+str(e)))
  if naam: c.add_init_script("try{localStorage.getItem('biedboek-bijnaam')||localStorage.setItem('biedboek-bijnaam','Test')}catch{}")
  if stel: c.add_init_script('window.TOEGANG_STEL='+json.dumps({'project':'demo-bied','sleutel':'x','url':FS or 'https://opslag.test'}));
  if stel and not FS: c.route('https://opslag.test/**',opslag)
  g.goto(U);return g
def zet(g,st): g.evaluate("s=>['biedboek-vragen','biedboek-gemengd'].forEach(k=>localStorage.setItem(k,JSON.stringify(s)))",st)
def lees(g,k='biedboek-vragen'): return g.evaluate("k=>JSON.parse(localStorage.getItem(k)||'{}')",k)
def naar(g,u): g.goto('about:blank');g.goto(u);g.wait_for_selector('.tegel');g.wait_for_timeout(700)
def over(g,w=''):
  g.click('#tab5')
  if w: g.click(f'[data-a=wie][data-k={w}]')
  g.wait_for_timeout(500);return g.inner_text('main')
tel=lambda g:[int(x) for x in g.locator('.tel b').all_inner_texts()]
def antwoord(g,k):
  g.click('#tab2')
  if g.locator('[data-a=od][data-k="1"][aria-expanded=false]').count(): g.click('[data-a=od][data-k="1"]')
  g.click(f'main [data-a=vb][data-k="{k.split("/")[1]}"]');n=0
  while g.locator('[data-a=keus]').count(): g.locator('[data-a=keus]').first.click();g.click('[data-a=volg]');n+=1
  return n
A={x:int(i<9) for i,x in enumerate(ow['sa/stayman'][:10])};K={x:int(i<3) for i,x in enumerate(ow['sa/stayman'][:12])}
try:
 with P() as p:
  b=p.chromium.launch()
  # zonder persoonlijke link gaat er niets naar buiten
  g=toestel(b,False);net=[];g.on('request',lambda r:net.append(r.url));g.reload();g.wait_for_selector('.tegel');t=over(g);eis(not g.locator('#paar').is_visible() and g.text_content('#paar')=='','zonder link geen namen onder de titel');eis('persoonlijke link' in t and not g.locator('[data-a=wie]').count(),'zonder link alleen de plek om te plakken');eis(all(x.startswith(U) for x in net),('zonder link geen verkeer',net[-3:]))
  # ieder een eigen toestel; bestaande voortgang gaat mee
  a=toestel(b);zet(a,A);naar(a,link(1));eis('#' not in a.url,'link uit de adresbalk');eis(tel(a)==[] and lees(a)==A,'voortgang blijft')
  k=toestel(b);zet(k,K);naar(k,link(2));eis(k.inner_text('#paar')=='Ruit en Klaver','namen onder de titel');t=over(k);eis('3 van 12 goed' in t,'eigen oordeel');t=over(k,'ander');eis('9 van 10 goed' in t and 'Ruit' in t and not k.locator('main .waar').count() and k.locator('#niveau').count()==1,('ander',t[:200]))
  eis(not k.locator('[data-a=wie][data-k=samen]').count() and '9 van 10 goed door elkaar' in t,'ander, zonder samen');eis(k.evaluate("(()=>{const n=document.querySelector('.deel.twee').getBoundingClientRect(),b=[...document.querySelectorAll('.deel.twee button')].map(x=>x.getBoundingClientRect());return b.length===2&&Math.abs(b[0].width-b[1].width)<1&&n.right-b[1].right<2})()"),'balk past om twee keuzes');k.set_viewport_size({'width':1100,'height':700});k.screenshot(path='/tmp/ander_breed.png');k.set_viewport_size({'width':320,'height':780})
  eis(k.evaluate("document.documentElement.scrollWidth<=innerWidth&&[...document.querySelectorAll('main button')].every(b=>b.offsetHeight>=44&&b.scrollWidth<=b.clientWidth+1)"),'smal scherm');k.screenshot(path='/tmp/ander.png')
  naar(a,U);eis('3 van 12 goed' in over(a,'ander') and 'Klaver' in a.inner_text('main'),'andersom')
  if not FS:
    eis(len(docs)==2 and not any(x in v+u for u,v in docs.items() for x in('Ruit','Klaver','stayman',G,'AHV')),'alleen versleuteld opgeslagen')
  # verkeerde geheime code: niets te zien
  if not FS:
    x=toestel(b);naar(x,link(1,'x'*43));over(x,'ander');eis(tel(x)[:2]==[0,0],'andere code ziet niets')
  # tweede toestel van dezelfde persoon neemt de stand over en werkt terug
  a2=toestel(b);naar(a2,link(1));eis(lees(a2)==A,('tweede toestel',len(lees(a2))));n=antwoord(a2,'sa/niemeijer');eis(n==10,'ronde');a2.wait_for_timeout(5200);na=lees(a2);eis(len(na)==20,'20 antwoorden');naar(a,U);eis(lees(a)==na,'terug op het eerste toestel');ga=lees(a,'biedboek-gemengd');eis(lees(a2,'biedboek-gemengd')==ga and {k:v for k,v in ga.items() if v<4}==A and len(ga)==20,'manier van oefenen gaat mee')
  # biedingen uit hele spellen gaan mee naar het tweede toestel, en de ander ziet ze
  naar(a,U);a.click('#tab2');a.evaluate("serie('',1)");PB='biedboek-biedingen';n=0
  while not lees(a,PB) and n<12:
    n+=1
    while not a.locator('[data-a=partij]').count(): a.locator('[data-a=bied][data-k=pas]').click()
    a.click('[data-a=partij]');a.click('[data-a=nogeens]')
  a.wait_for_timeout(5200);eis(lees(a,PB)!={},'bod bewaard');naar(a2,U);eis(lees(a2,PB)==lees(a,PB),('biedingen tweede toestel',lees(a2,PB)));naar(k,U);over(k,'ander');eis('in hele biedingen' in k.locator('main').text_content(),'ander ziet biedingen');eis(lees(k,PB)=={},'niet gemengd met de ander')
  # elke manier van oefenen komt met de juiste weging op het tweede toestel en bij de ander
  for id_,ok in(('',{0,1}),('t:',{0,1}),('b:sa',{2,3}),('s:1SA',{2,3}),('stayman',{4,5}),('b:sa/jacoby',{4,5})):
    naar(a,U);voor=lees(a,'biedboek-gemengd');a.click('#tab2');a.evaluate("([k])=>{if(k==='t:'&&!localStorage.getItem('biedboek-trainer'))localStorage.setItem('biedboek-trainer','{\"s\":1,\"o\":{},\"st\":1}');startvb(k)}",[id_]);nn=0
    while a.locator('[data-a=keus]').count(): a.locator('[data-a=keus]').first.click();a.click('[data-a=volg]');nn+=1
    a.wait_for_timeout(5200);na_=lees(a,'biedboek-gemengd');nw={k:v for k,v in na_.items() if voor.get(k)!=v};print('manier',id_ or 'door elkaar',nn,sorted(nw.values()));eis(nn==10 and ok&set(nw.values()) and set(nw.values())<=ok|{4,5},('manier',id_,nw));naar(a2,U);eis(lees(a2,'biedboek-gemengd')==na_,('manier op tweede toestel',id_))
  naar(k,U);over(k,'ander');tx=k.locator('main').text_content();eis(all(x in tx for x in('door elkaar','per thema of biedverloop','goed gericht')),'ander ziet alle manieren');na=lees(a)
  # twee personen op een toestel lopen niet door elkaar
  naar(a,link(2));eis(lees(a)==na and lees(a,'biedboek-vragen-2')==K,('gescheiden op een toestel',len(lees(a,'biedboek-vragen-2'))));eis('3 van 12 goed' in over(a),'oordeel tweede persoon');naar(a,link(1));eis(lees(a)==na,'terug naar de eerste')
  # geen verbinding: gewoon door oefenen, later bijwerken
  if not FS:
    weg=True;naar(k,U);t=over(k);eis('geen verbinding' in t and '3 van 12' in t,'zonder verbinding');weg=False
  # opnieuw beginnen geldt voor alle toestellen van die persoon en niet voor de ander
  naar(a,U);over(a);a.click('[data-a=wis]');a.click('[data-a=wisja]');a.wait_for_timeout(1500);eis(lees(a)=={}==lees(a,'biedboek-gemengd')==lees(a,PB),'gewist');naar(a2,U);eis(lees(a2)=={}==lees(a2,'biedboek-gemengd')==lees(a2,PB),('ook tweede toestel',len(lees(a2))));naar(a,U);eis(lees(a)=={},'komt niet terug');naar(k,U);eis(lees(k)==K,'ander houdt alles');over(k,'ander');eis(tel(k)[:2]==[0,0],'ander ziet leeg')
  a.wait_for_timeout(1100);antwoord(a,'sa/minor');a.wait_for_timeout(5200);naar(a2,U);eis(len(lees(a2))==10,('na wissen weer oefenen',len(lees(a2))))
  # niveaus van de trainer lopen gelijk op beide toestellen, ook na een nieuw startniveau en na opnieuw beginnen
  tr=lambda g:lees(g,'biedboek-trainer')
  def train(g):
    naar(g,U);g.click('#tab2');n=0
    if not tr(g): g.select_option('#kiesniv','2')
    g.click('[data-a=vb][data-k="t:"]')
    while g.locator('[data-a=keus]').count(): g.locator('[data-a=keus]').first.click();g.click('[data-a=volg]');n+=1
    g.wait_for_timeout(5200);return n
  eis(train(a)==10,'trainerronde');eis(len(tr(a)['o'])>3,'standen');naar(a2,U);eis(len(lees(a,'biedboek-gemengd'))>5 and lees(a2,'biedboek-gemengd')==lees(a,'biedboek-gemengd'),'gemengd op tweede toestel');eis(tr(a2)==tr(a),('trainer op tweede toestel',tr(a2)));train(a2);naar(a,U);eis(tr(a)==tr(a2),'trainer terug')
  naar(a,U);a.click('#tab2');a.click('[data-a=trainer]');a.click('[data-a=tkies]');o_=tr(a)['o'];a.wait_for_timeout(1100);a.select_option('#kiesniv','3');a.wait_for_timeout(2500);naar(a2,U);eis(tr(a2)['s']==3 and tr(a2)['o']==o_ and len(o_)>3,('nieuw niveau, onderwerpen blijven',tr(a2)));eis(tr(k)=={},'trainer niet naar de ander')
  # een niveau dat zichzelf aanpast en het terugzetten gaan mee naar het tweede toestel; de partner ziet hetzelfde niveau in het overzicht
  a.evaluate("(()=>{const k='biedboek-trainer',t=JSON.parse(localStorage.getItem(k));t.w={1:'0'.repeat(20)};t.wt=Math.floor(Date.now()/1e3)+5;localStorage.setItem(k,JSON.stringify(t))})()");a.wait_for_timeout(1100);train(a);t=tr(a);eis(t['s']==2 and t['van']==3 and len(t['o'])>3,('aangepast',t));naar(a2,U);eis(tr(a2)==t,('aanpassing op tweede toestel',tr(a2)))
  naar(k,U);over(k,'ander');k.wait_for_timeout(500);eis(k.inner_text('#niveau h3')=='Niveau: Gevorderd',('niveau van de ander',k.inner_text('#niveau h3')))
  a2.wait_for_timeout(1100);a2.click('#tab2');a2.click('[data-a=nivterug]');a2.wait_for_timeout(2500);naar(a,U);eis(tr(a)==tr(a2) and tr(a)['s']==3 and 'van' not in tr(a) and tr(a)['o']==t['o'],('terugzetten op eerste toestel',tr(a)))
  naar(a,U);over(a);a.click('[data-a=wis]');a.click('[data-a=wisja]');a.wait_for_timeout(1500);naar(a2,U);eis(tr(a2)=={} and tr(a)=={},'trainer gewist');naar(a,U);eis(tr(a)=={},'trainer komt niet terug')
  # link plakken in de geinstalleerde app, en stoppen
  q=toestel(b);q.wait_for_selector('.tegel');q.wait_for_timeout(300);over(q);q.click('details:has(#toegangf) summary');q.fill('#tlink','kapot');q.click('#toegangf button');eis('niet compleet' in q.inner_text('#meld'),'kapotte link');q.fill('#tlink',link(2));q.click('#toegangf button');q.wait_for_timeout(1200);eis(lees(q)==K,'geplakt')
  over(q);q.click('summary:text("Jouw toegang")');q.click('[data-a=toegangstop]');q.click('[data-a=toegangstop]');q.wait_for_timeout(700);over(q);eis(not q.locator('[data-a=wie]').count() and lees(q)==K and not q.locator('#paar').is_visible(),'gestopt, voortgang blijft')
  # een nieuw toestel zonder naam neemt de naam uit de link; een naam die er al is, blijft
  z=toestel(b,naam=False);naar(z,link(2));eis(not z.locator('#naamf').count() and z.evaluate("localStorage.getItem('biedboek-bijnaam')")=='Klaver','naam uit de link')
  nm=lambda g:g.evaluate("localStorage.getItem('biedboek-bijnaam')");eis(nm(q)=='Klaver','link vervangt een oude naam')
  over(z);eis(z.locator('[data-a=wie]').all_inner_texts()==['Klaver','Ruit'],'namen in het overzicht')
  # wijzigen mag, maar niet in de naam van de partner; stond die er al, dan herstelt de app dat
  def naam(g,n): g.click('#meer');g.click('[data-a=naam]');g.fill('#naam',n);g.click('#naamf .vol')
  naam(z,' ruit');eis('Zo heet je partner al' in z.inner_text('#meld') and nm(z)=='Klaver','niet de naam van de partner');z.fill('#naam','Klaas');z.click('#naamf .vol');eis(nm(z)=='Klaas','wijzigen');naar(z,U);eis(nm(z)=='Klaas','wijziging blijft')
  z.evaluate("localStorage.setItem('biedboek-bijnaam','Ruit')");naar(z,U);eis(nm(z)=='Klaver','gelijke naam hersteld')
finally: srv.kill()
print('klaar, fouten:',len(fout));sys.exit(bool(fout))
