# Draai vanuit de map bron, na maak.sh: controleert het scherm "Indeling per niveau". Alleen persoon 1 ziet het; de keuzes gaan mee naar een tweede toestel en verdwijnen nergens door.
import json,subprocess,time,sys,base64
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
so=lambda g,i:g.evaluate("i=>JSON.parse(localStorage.getItem('biedboek-soort')||'{}')[i]",i)
# antwoorden op vragen van één soort: g goed, f fout, G goed bij gericht oefenen
BU=json.load(open('bundels.json'))['bundels'];V={v['na']+v.get('tekst','')+v['bod']+'.'.join(v.get('h') or []):v for l in json.load(open('vragen.json')).values() for v in l}
van=lambda i:next([V[k] for k,c in zip(o['v'],o['sv']) if c==str(n)] for b in BU for o in b['ow'] for n,x in enumerate(o['s']) if x[0]==i)
def antw(g,i,r):
  l=van(i)
  for n,x in enumerate(r): g.evaluate('([v,g,x])=>soortbij(v,g,x)',[l[n%len(l)],x!='f',x=='G'])
kies=lambda g,i,n:g.click(f'#s-{i} [data-a=ind][data-n="{n}"]')
aantal=lambda g:[int(x) for x in g.locator('.indtabs b').all_inner_texts()]
maat=lambda g,w:eis(g.evaluate("document.documentElement.scrollWidth<=innerWidth&&[...document.querySelectorAll('main button')].every(b=>b.offsetHeight>=44&&b.scrollWidth<=b.clientWidth+1)"),('past op het scherm',w))
try:
 eis(len({s[0] for s in AL})==len(AL),'dubbele id')
 with P() as p:
  b=p.chromium.launch()
  for ik in (0,2):
    g=toestel(b,ik);g.click('#meer');eis(not g.locator('#tab6').count() and 'Indeling' not in g.inner_text('body'),('niet te zien voor',ik))
    # ook niet via een bewaarde plek of een nagemaakte knop
    g.evaluate("()=>{const x=document.createElement('button');x.dataset.a='tab';x.dataset.k='6';document.body.append(x);x.click()}");eis(not g.locator('#indkop').count(),('niet te openen voor',ik))
  a=toestel(b,1);open_(a);n0=aantal(a);eis(n0[0]==len(AL) and sum(n0[1:])==len(AL) and n0[4]==0,('beginstand',n0));maat(a,360);a.screenshot(path='/tmp/ind1.png')
  kies(a,'stayman-vraag',3);eis(a.locator('#s-stayman-vraag .sz').inner_text()=='Expert' and aantal(a)[3]==n0[3]+1,'verplaatst en blijft staan');a.click('[data-a=indheel][data-k=jacoby]');a.click('[data-a=indo][data-k=jacoby][data-n="4"]')
  eis(aantal(a)[4]==sum(s[0].startswith('jacoby-') for s in AL),'heel onderwerp');a.click('#s-stayman-vraag summary');a.wait_for_timeout(200);eis(a.locator('#s-stayman-vraag details .uit').count()==2,'voorbeelden');a.screenshot(path='/tmp/ind2.png')
  a.wait_for_timeout(2200);eis('Alles is bewaard' in a.inner_text('#indkop'),a.inner_text('#indkop'));k=K(a);eis(len(k)==1+aantal(a)[4],k)
  # tweede toestel, terugzetten, en terug naar het eerste
  c=toestel(b,1);eis(K(c)==k,'tweede toestel');open_(c);c.click('[data-a=indtab][data-k="3"]');c.click('#s-stayman-vraag [data-n="0"]');c.wait_for_timeout(2200);a.reload();a.wait_for_selector('#app h2,.tegel');a.wait_for_timeout(700);eis(K(a)['stayman-vraag']==0,'terugzetten gaat mee')
  # zonder verbinding blijft een keuze staan en gaat later mee
  weg=True;open_(a);a.click('[data-a=indtab][data-k="1"]');kies(a,'stayman-vraag',2);a.wait_for_timeout(1500);eis('Geen verbinding' in a.inner_text('#indkop'),'melding zonder verbinding');weg=False;a.reload();a.wait_for_timeout(1200);c.reload();c.wait_for_timeout(1200);eis(K(c)['stayman-vraag']==2,'later mee')
  # opnieuw beginnen wist de indeling niet, en antwoorden veranderen er niet door
  a.evaluate("localStorage.setItem('biedboek-vragen',JSON.stringify({x:1}))");a.click('#tab5');a.click('[data-a=wis]');a.click('[data-a=wisja]');a.wait_for_timeout(1200);eis(K(a)==K(c),'opnieuw beginnen laat de indeling staan')
  # de partner krijgt er in de app niets van, en overschrijft niets
  q=toestel(b,2);q.click('#tab5');q.click('[data-a=wie][data-k=ander]');q.wait_for_timeout(600);eis('Indeling' not in q.inner_text('body'),'partner');d=toestel(b,1);eis(K(d)==K(c),'na partner')
  # verschuiven: steeds fout omhoog, steeds goed omlaag, na een eigen keuze opnieuw tellen
  antw(d,'walsh-antwoord','fgf');eis(so(d,'walsh-antwoord')['n']==1,'twee fouten is nog niet genoeg');antw(d,'walsh-antwoord','f');eis(so(d,'walsh-antwoord')['n']==2,'drie van vier fout is omhoog')
  antw(d,'walsh-antwoord','GGGGGG');eis(so(d,'walsh-antwoord')['n']==2,'gericht goed telt niet');antw(d,'walsh-antwoord','ggggg');eis(so(d,'walsh-antwoord')['n']==1,'vijf goed is omlaag');antw(d,'walsh-antwoord','ggggg');eis(so(d,'walsh-antwoord')['n']==4,'na Basis komt Beheerst');antw(d,'walsh-antwoord','ff');eis(so(d,'walsh-antwoord')['n']==1,'niet beheerst: terug')
  open_(d);d.click('[data-a=indtab][data-k="0"]');eis('van Beheerst naar Basis' in d.inner_text('#s-walsh-antwoord'),d.inner_text('#s-walsh-antwoord'));d.screenshot(path='/tmp/ind4.png');kies(d,'walsh-antwoord',3);eis('Verschoven' not in d.inner_text('#s-walsh-antwoord'),'eigen keuze gaat voor');antw(d,'walsh-antwoord','ggggf');eis(so(d,'walsh-antwoord')['n']==3,'opnieuw tellen');antw(d,'walsh-antwoord','ggggg');eis(so(d,'walsh-antwoord')['n']==2,'app verschuift ook een eigen keuze')
  d.click('[data-a=indtab][data-k="0"]');d.locator('#s-walsh-antwoord').scroll_into_view_if_needed();d.screenshot(path='/tmp/ind5.png');d.select_option('#indthema','*');eis(d.locator('.soort').count()==1 and 'Jouw keuze was Expert' in d.inner_text('.soort'),'lijst met wat verschoven is')
  # per persoon: de keuze voor persoon 1 is het begin voor persoon 2, daarna los van elkaar
  antw(q,'relay-antwoord','fff');q.evaluate("TOEGANG.straks()");q.wait_for_timeout(1800);d.select_option('#indthema','');d.click('[data-a=indwie][data-k="2"]');d.evaluate("TOEGANG.straks()");d.wait_for_timeout(1800);d.click('[data-a=indtab][data-k="0"]')
  eis('Overgenomen' in d.inner_text('#s-stayman-vraag') and d.locator('#s-relay-antwoord .sn').inner_text()=='Gevorderd' and 'Verschoven' in d.inner_text('#s-relay-antwoord') and 'Beheerst' not in [d.locator('#s-jacoby-vraag .sn').inner_text()],'partner in het overzicht')
  kies(d,'relay-antwoord',1);d.wait_for_timeout(1800);q.evaluate("TOEGANG.straks()");q.wait_for_timeout(1800);eis(K(q,'-partner')=={'relay-antwoord':1} and 'relay-antwoord' not in K(d),'keuze voor de partner komt aan')
  antw(q,'relay-antwoord','f');eis((so(q,'relay-antwoord')['n'],so(q,'relay-antwoord')['w'])==(1,'0'),('partner telt opnieuw',so(q,'relay-antwoord')))
  x=toestel(b);antw(x,'relay-antwoord','fff');eis(so(x,'relay-antwoord')['n']==2,'ook zonder persoonlijke link')
  d.click('[data-a=indwie][data-k="1"]')
  # terugknop, thema en smal scherm
  d.click('#tab0');open_(d);d.select_option('#indthema','slem');eis(all(x.startswith('s-') for x in d.eval_on_selector_all('.soort','l=>l.map(x=>x.id)')) and d.locator('main h3').count()==1,'thema');d.click('[data-a=stap]');eis(not d.locator('#indkop').count(),'terug')
  for w in(320,1100):
    g=toestel(b,1,w);open_(g);g.click('[data-a=indtab][data-k="0"]');eis(g.locator('.soort').count()==len(AL),'alles');maat(g,w)
  g.emulate_media(color_scheme='dark');g.set_viewport_size({'width':360,'height':780});g.screenshot(path='/tmp/ind3.png')
finally: srv.terminate()
print('fouten',len(fout));sys.exit(bool(fout))
