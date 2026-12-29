# Draai vanuit de map bron, na maak.sh: controleert het scherm "Indeling per niveau". Alleen persoon 1 past aan, persoon 2 kijkt mee; de keuzes gaan mee naar een tweede toestel en verdwijnen nergens door.
import json,subprocess,time,sys,base64
from pypdf import PdfReader
from playwright.sync_api import sync_playwright as P
U='http://localhost:8131/';srv=subprocess.Popen(['python3','-m','http.server','8131','-d','..'],stdout=-3,stderr=-3);time.sleep(1)
AL=[s for b in json.load(open('bundels.json'))['bundels'] for o in b['ow'] for s in o['s']];fout=[];docs={};weg=False
n64=lambda t:base64.urlsafe_b64encode(t.encode()).decode().rstrip('=');link=lambda i:f'{U}#ik=1.{i}.{"g"*43}.{n64("Ruit")}.{n64("Klaver")}.e'
def eis(ok,t):
  if not ok: fout.append(t);print('FOUT',t)
def opslag(r):
  if weg: return r.abort()
  k=r.request.url.split('?')[0];H={'Access-Control-Allow-Origin':'*'}
  if r.request.method=='PATCH': docs[k]=r.request.post_data;return r.fulfill(body=docs[k],content_type='application/json',headers=H)
  if r.request.method=='OPTIONS': return r.fulfill(status=204,headers={**H,'Access-Control-Allow-Headers':'*','Access-Control-Allow-Methods':'*'})
  r.fulfill(status=200 if k in docs else 404,body=docs.get(k,'{}'),content_type='application/json',headers=H)
def toestel(b,ik=0,breed=360):
  c=b.new_context(viewport={'width':breed,'height':780},service_workers='block');g=c.new_page();g.on('pageerror',lambda e:eis(False,'JS '+str(e)))
  c.add_init_script("try{localStorage.getItem('biedboek-bijnaam')||localStorage.setItem('biedboek-bijnaam','Test')}catch{}");c.add_init_script('window.TOEGANG_STEL='+json.dumps({'project':'x','sleutel':'x','url':'https://opslag.test'}));c.route('https://opslag.test/**',opslag)
  g.goto(link(ik) if ik else U);g.wait_for_selector('.tegel');g.wait_for_timeout(500);return g
def open_(g): g.click('#meer');g.click('#tab6');g.wait_for_selector('#indkop')
K=lambda g,p='':{k:v[0] for k,v in g.evaluate("p=>JSON.parse(localStorage.getItem('biedboek-indeling'+p)||'{}')",p).items()}
# de vragen van één soort
BU=json.load(open('bundels.json'))['bundels'];V={v['na']+v.get('tekst','')+v['bod']+'.'.join(v.get('h') or []):v for l in json.load(open('vragen.json')).values() for v in l}
van=lambda i:next([V[k] for k,c in zip(o['v'],o['sv']) if c==str(n)] for b in BU for o in b['ow'] for n,x in enumerate(o['s']) if x[0]==i)
kies=lambda g,i,n:g.click(f'#s-{i} [data-a=ind][data-n="{n}"]')
aantal=lambda g:[int(x) for x in g.locator('.indtabs b').all_inner_texts()]
maat=lambda g,w:eis(g.evaluate("document.documentElement.scrollWidth<=innerWidth&&[...document.querySelectorAll('main button')].every(b=>b.offsetHeight>=44&&b.scrollWidth<=b.clientWidth+1)"),('past op het scherm',w))
try:
 eis(len({s[0] for s in AL})==len(AL),'dubbele id')
 with P() as p:
  b=p.chromium.launch()
  for ik in (0,):
    g=toestel(b,ik);g.click('#meer');eis(not g.locator('#tab6').count() and 'Indeling' not in g.inner_text('body'),('niet te zien voor',ik))
    # ook niet via een bewaarde plek of een nagemaakte knop
    g.evaluate("()=>{const x=document.createElement('button');x.dataset.a='tab';x.dataset.k='6';document.body.append(x);x.click()}");eis(not g.locator('#indkop').count(),('niet te openen voor',ik))
  a=toestel(b,1);open_(a);n0=aantal(a);eis(n0[0]==len(AL) and sum(n0[1:])==len(AL) and n0[1:]==[sum(s[3]==n for s in AL) for n in(1,2,3)],('beginstand',n0));maat(a,360);a.screenshot(path='/tmp/ind1.png')
  # zonder iets te openen: bij elke soort een eigen naam, een voorbeeld met het goede antwoord, en bij elk onderwerp waar het over gaat
  a.click('[data-a=indtab][data-k="0"]');eis(a.locator('.soort').count()==len(AL)==len({s[1] for s in AL}),'alle soorten, elk een eigen naam');eis(a.evaluate("[...document.querySelectorAll('.soort')].every(e=>{const v=e.querySelector(':scope>.svb');return v&&v.offsetHeight>50&&/Voorbeeld\\. \\S/.test(v.innerText)&&/Goed: \\S/.test(v.innerText)&&!/undefined|null/.test(e.innerText)})"),'voorbeeld meteen zichtbaar');eis(a.evaluate("[...document.querySelectorAll('.indow')].every(e=>e.querySelector('.owat')?.innerText.length>20)"),'uitleg per onderwerp');maat(a,'alles');a.click('[data-a=indtab][data-k="1"]')
  kies(a,'stayman-vraag',3);eis(a.locator('#s-stayman-vraag .sz').inner_text()=='Expert' and aantal(a)[3]==n0[3]+1,'verplaatst en blijft staan');a.click('[data-a=indheel][data-k=jacoby]');a.click('[data-a=indo][data-k=jacoby][data-n="3"]')
  J=sum(s[0].startswith('jacoby-') for s in AL);eis(aantal(a)[3]==n0[3]+1+J,'heel onderwerp');a.click('#s-stayman-vraag summary');a.wait_for_timeout(200);eis(a.locator('#s-stayman-vraag details .svb').count()==1,'tweede voorbeeld');a.screenshot(path='/tmp/ind2.png')
  a.wait_for_timeout(2200);eis('Alles is bewaard' in a.inner_text('#indkop'),a.inner_text('#indkop'));k=K(a);eis(len(k)==1+J,k)
  # tweede toestel, terugzetten, en terug naar het eerste
  c=toestel(b,1);eis(K(c)==k,'tweede toestel');open_(c);c.click('[data-a=indtab][data-k="3"]');c.click('#s-stayman-vraag [data-n="0"]');c.wait_for_timeout(2200);a.reload();a.wait_for_selector('#app h2,.tegel');a.wait_for_timeout(700);eis(K(a)['stayman-vraag']==0,'terugzetten gaat mee')
  # zonder verbinding blijft een keuze staan en gaat later mee
  weg=True;open_(a);a.click('[data-a=indtab][data-k="1"]');kies(a,'stayman-vraag',2);a.wait_for_timeout(1500);eis('Geen verbinding' in a.inner_text('#indkop'),'melding zonder verbinding');weg=False;a.reload();a.wait_for_timeout(1200);c.reload();c.wait_for_timeout(1200);eis(K(c)['stayman-vraag']==2,'later mee')
  # opnieuw beginnen wist de indeling niet, en antwoorden veranderen er niet door
  a.evaluate("localStorage.setItem('biedboek-vragen',JSON.stringify({x:1}))");a.click('#tab5');a.click('[data-a=wis]');a.click('[data-a=wisja]');a.wait_for_timeout(1200);eis(K(a)==K(c),'opnieuw beginnen laat de indeling staan')
  # de app verschuift zelf niets, hoe er ook geantwoord wordt, en de stand uit een eerdere versie telt niet meer
  d=toestel(b,1);nv='(v)=>soortniveau(v.na+(v.tekst||"")+v.bod+(v.h||[]).join("."))';l=van('walsh-antwoord');voor=[d.evaluate(nv,v) for v in l];k0=K(d)
  d.evaluate("localStorage.setItem('biedboek-soort',JSON.stringify({'walsh-antwoord':{n:4,w:'',t:9e9,c:9e9,s:[1,4,9]}}))");d.evaluate("l=>{localStorage.setItem('biedboek-vragen',JSON.stringify(Object.fromEntries(l.map(k=>[k,0]))));localStorage.setItem('biedboek-fout',JSON.stringify(l))}",[k for k,v in V.items() if v in l]);d.reload();d.wait_for_timeout(1000)
  eis([d.evaluate(nv,v) for v in l]==voor and K(d)==k0,'niets verschuift vanzelf')
  # de partner ziet dezelfde indeling, zonder knoppen om iets te veranderen; Beheerst geldt alleen voor persoon 1
  open_(d);d.click('[data-a=indtab][data-k="0"]');kies(d,'walsh-antwoord',3);d.click('#s-relay-antwoord [data-a=beh]');eis('✓' in d.inner_text('#s-relay-antwoord [data-a=beh]') and d.locator('#s-relay-antwoord .sn').inner_text()=='Gevorderd','Beheerst laat het niveau staan');d.wait_for_timeout(2200);k1=K(d);q=toestel(b,2);q.wait_for_timeout(900);open_(q);q.click('[data-a=indtab][data-k="0"]');maat(q,'partner')
  eis('Expert (aangepast, was Basis)' in q.inner_text('#s-walsh-antwoord'),q.inner_text('#s-walsh-antwoord'));eis('Niveau: Gevorderd' in q.inner_text('#s-relay-antwoord') and '✓' not in q.inner_text('#s-relay-antwoord') and 'Beheerst' not in q.inner_text('#indkop'),'Beheerst is van iemand zelf');eis(q.locator('.soort').count()==len(AL) and not q.locator('.seg,[data-a=ind],[data-a=indo],[data-a=indheel]').count(),'alleen kijken')
  R=van('relay-antwoord')[0];be='v=>vbeheerst(v)';eis(q.evaluate(nv,l[0])==3 and d.evaluate(nv,l[0])==3 and d.evaluate(nv,R)==q.evaluate(nv,R)==2 and d.evaluate(be,R) and not q.evaluate(be,R),'vragen volgen de indeling')
  # Beheerst: ook de partner heeft een eigen lijst, en die gaat mee naar een tweede toestel zonder iets bij de ander te veranderen
  q.click('#s-stayman-vraag [data-a=beh]');q.wait_for_timeout(2200);q2=toestel(b,2);q2.wait_for_timeout(700);S_=van('stayman-vraag')[0];d.reload();d.wait_for_timeout(1300);eis(q2.evaluate(be,S_) and not d.evaluate(be,S_) and d.evaluate(be,R),'Beheerst per persoon')
  open_(q2);q2.select_option('#indthema','+');eis(q2.eval_on_selector_all('.soort','l=>l.map(x=>x.id)')==['s-stayman-vraag'],'alleen beheerst');q2.click('#s-stayman-vraag [data-a=beh]');q2.wait_for_timeout(2200);q.reload();q.wait_for_timeout(1300);eis(not q.evaluate(be,S_),'weer uit');open_(q);q.click('[data-a=indtab][data-k="0"]')
  # een 4 uit een eerdere versie telt als Beheerst van persoon 1, en het niveau is dat van de indeling
  d.evaluate("()=>{const k=JSON.parse(localStorage.getItem('biedboek-indeling'));k['walsh-dbl']=[4,9e9];localStorage.setItem('biedboek-indeling',JSON.stringify(k))}");d.reload();d.wait_for_timeout(1800);W=van('walsh-dbl')[0];eis(d.evaluate(be,W) and d.evaluate(nv,W)==1,'oude 4');q.reload();q.wait_for_timeout(1300);eis(not q.evaluate(be,W) and q.evaluate(nv,W)==1,'oude 4 bij de partner');open_(q);q.click('[data-a=indtab][data-k="0"]');k1=K(d)
  q.evaluate("()=>{const x=document.createElement('button');x.dataset.a='ind';x.dataset.k='walsh-antwoord';x.dataset.n='1';document.body.append(x);x.click()}");eis(K(q)['walsh-antwoord']==3,'nagemaakte knop doet niets');q.evaluate('TOEGANG.straks()');q.wait_for_timeout(1800);d.reload();d.wait_for_timeout(1200);eis(K(d)==k1,'partner overschrijft niets')
  # pdf: alle soorten, met de keuzes van nu en zonder namen
  for g,wie,n in((d,1,len(AL)),(q,2,len(AL))):
    if not g.locator('#indkop').count(): open_(g)
    with g.expect_download() as x: g.click('[data-a=indpdf]')
    x.value.save_as('/tmp/ind.pdf');P_=PdfReader('/tmp/ind.pdf');t='\n'.join(y.extract_text() for y in P_.pages);eis(x.value.suggested_filename.endswith('.pdf') and t.count('Goed:')==n,('pdf',wie,t.count('Goed:')));eis('aangepast, was Basis' in t and ('(beheers je)' in t)==(wie==1) and 'Ruit' not in t and 'Klaver' not in t,('inhoud pdf',wie))
  # terugknop, thema en smal scherm
  d.click('#tab0');open_(d);d.select_option('#indthema','slem');eis(all(x.startswith('s-') for x in d.eval_on_selector_all('.soort','l=>l.map(x=>x.id)')) and d.locator('main h3').count()==1,'thema');eis(not d.locator('[data-a=stap]').count(),'beginscherm van een onderdeel');d.go_back();d.wait_for_timeout(100);eis(not d.locator('#indkop').count(),'terug')
  for w in(320,1100):
    g=toestel(b,1,w);open_(g);g.click('[data-a=indtab][data-k="0"]');eis(g.locator('.soort').count()==len(AL),'alles');maat(g,w)
  g.emulate_media(color_scheme='dark');g.set_viewport_size({'width':360,'height':780});g.screenshot(path='/tmp/ind3.png')
finally: srv.terminate()
print('fouten',len(fout));sys.exit(bool(fout))
