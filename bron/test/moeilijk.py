# Draai vanuit de map bron, na maak.sh: de vinkjes "Welk niveau?" bij Oefenen geven overal alleen vragen van de aangevinkte niveaus
import subprocess,time
from playwright.sync_api import sync_playwright as P
U='http://localhost:8156/';srv=subprocess.Popen(['python3','-m','http.server','8156','-d','..'],stdout=-3,stderr=-3);time.sleep(1);fout=[]
NAAM="try{localStorage.getItem('biedboek-bijnaam')||localStorage.setItem('biedboek-bijnaam','Test')}catch{}"
src=open('../app.js').read().rstrip();assert src.endswith('}');src=src[:-1]+';window.T={start:startvb,S:()=>sessie,key:vkey,niv:vinkniveau,spel:nivspel,past:spelpast,sit:situatievragen,tb:tbsoort,poel,al:()=>C.flatMap(c=>poel(c.id))}}'
def eis(ok,t):
  if not ok: fout.append(t);print('FOUT',t)
# Het niveau telt op het moment van kiezen
RONDE="""([k,n])=>{T.start(k,n);const uit=[],vast=k==='t:'?null:(T.S()?.l||[]).map(T.niv);let kop='';while(document.querySelector('[data-a=keus]')){const S=T.S(),v=S.l[S.i],b=[...document.querySelectorAll('[data-a=keus]')];if(!S.i)kop=document.querySelector('main').innerText;uit.push([T.key(v),vast?vast[S.i]:T.niv(v)]);(b.find(e=>[].concat(v.bod).includes(e.dataset.k)&&Math.random()<.8)||b[0]).click();document.querySelector('[data-a=volg]').click()}document.querySelector('[data-a=klaar]')?.click();return[uit,kop,document.querySelector('#meld').textContent]}"""
WIS="['biedboek-vragen','biedboek-gemengd','biedboek-fout','biedboek-wacht'].forEach(k=>localStorage.removeItem(k))"
aan=lambda g:''.join(str(n) for n in(1,2,3) if g.is_checked('#nivv%d'%n))
try:
 with P() as p:
  b=p.chromium.launch()
  def speler(toegang=0,oud=None):
    g=b.new_context(viewport={'width':320,'height':780},service_workers='block').new_page();g.add_init_script(NAAM);g.on('pageerror',lambda e:eis(False,'JS '+str(e)));g.route('**/app.js',lambda r:r.fulfill(body=src,content_type='text/javascript'))
    if toegang: g.route('**/toegang.js',lambda r:r.fulfill(body="window.TOEGANG={ik:%d,namen:['Klaver','Ruit'],sleutel:k=>k,vanpartner:()=>false,tijd:()=>1,straks(){},ander:()=>({}),andertrainer:()=>null,stand:()=>'',kaart:()=>'',start(){},antwoord(){},ververs(){},wis(){}};"%toegang,content_type='text/javascript'))
    if oud: g.add_init_script("localStorage.getItem('biedboek-moeilijk')||localStorage.setItem('biedboek-moeilijk','%s')"%oud)
    g.goto(U);g.wait_for_selector('.tegel');g.wait_for_timeout(300);g.evaluate("localStorage.setItem('biedboek-trainer',JSON.stringify({s:3,o:{}}))");g.click('#tab2');return g
  for wie,oud,wil in((0,None,'123'),(1,None,'23'),(2,None,'123'),(1,'alles','123'),(2,'hoog','23')):
    g=speler(wie,oud);eis(aan(g)==wil,('standaard',wie,oud,aan(g)));g.context.close()
  g=speler()
  def kies(w):
    g.click('#tab2')
    for n in(1,2,3):
      if str(n) in w: g.check('#nivv%d'%n)
    for n in(1,2,3):
      if str(n) not in w: g.uncheck('#nivv%d'%n)
    eis(aan(g)==w and g.evaluate("localStorage.getItem('biedboek-moeilijk')")==w,('bewaard',w))
  # het laatste vinkje blijft aan
  kies('2');g.click('#nivv2');eis(aan(g)=='2' and 'minstens één' in g.inner_text('#meld'),'laatste vinkje');eis(g.evaluate("document.activeElement.id")=='nivv2','focus')
  eis(g.evaluate("document.documentElement.scrollWidth<=innerWidth"),'smal');eis(g.evaluate("[...document.querySelectorAll('.vinken label')].every(e=>e.offsetHeight>=44)"),'tikhoogte')
  kies('23');eis('alleen vragen op niveau Gevorderd en Expert' in g.inner_text('main'),'tekst');g.locator('.vinken').scroll_into_view_if_needed();g.screenshot(path='/tmp/kiesmo.png')
  for w in('1','2','3','12','13','23','123'):
    kies(w);gezien=set()
    for k in('t:','','b:sa','b:slem','b:tussen','jacoby','azen','s:1SA','s:1♥ > (2♣)'):
      for _ in range(2):
        g.evaluate(WIS);g.reload();g.wait_for_selector('.tegel');g.wait_for_timeout(150);g.click('#tab2')
        r,kop,m=g.evaluate(RONDE,[k,10]);x={y[1] for y in r};gezien|=x
        eis(x<={int(c) for c in w},('ander niveau',w,k,x));eis(len(r)==len({y[0] for y in r}),('dubbel',w,k))
        if k in('t:','','b:sa') or w!='3' and k in('b:slem','b:tussen'): eis(len(r)==10,('tien',w,k,len(r)))
        elif not r: eis('geen vragen op niveau' in m,('melding leeg',w,k,m))
        elif len(r)<10: eis('korter dan 10' in kop,('melding kort',w,k,len(r)))
    eis(gezien=={int(c) for c in w},('elk niveau komt voor',w,gezien))
  # te weinig: niet stil een ander niveau
  kies('1');r,_,m=g.evaluate(RONDE,['controles',10]);eis(not r and 'geen vragen op niveau Basis' in m,('leeg',len(r),m))
  kies('3');r,kop,m=g.evaluate(RONDE,['s:2SA > 3♠ > 4♣',10]);eis(0<len(r)<10 and f'Hier zijn nu {len(r)} geschikte vragen op niveau Expert' in kop,('kort',len(r),kop[:200]))
  # een eerdere fout van een niveau dat uit staat, wacht tot het weer aan staat
  kies('1');g.evaluate(WIS);k=g.evaluate("()=>{const v=T.al().find(v=>T.niv(v)===3);localStorage.setItem('biedboek-fout',JSON.stringify([T.key(v)]));return T.key(v)}")
  r,_,_=g.evaluate(RONDE,['',10]);eis(k not in{y[0] for y in r} and k in g.evaluate("localStorage.getItem('biedboek-fout')"),'fout wacht')
  kies('3');r,_,_=g.evaluate(RONDE,['',10]);eis(k in{y[0] for y in r},'fout terug')
  for w in('1','2','3','23'):
    kies(w);n,ms=g.evaluate("()=>{let n=0;const al=[],t=performance.now();for(let i=0;i<20;i++){const d=T.spel('',al);al.push(d.l);n+=T.past(d)}return[n,(performance.now()-t)/20]}");print('spellen',w,n,'van 20,',round(ms),'ms per spel');eis(n>=12 or w=='3',('spellen',w,n))
  # vanuit Afspraken en Biedverloop: alle niveaus door elkaar, ongeacht de vinkjes, ook in een volgende ronde
  RH="""(sel)=>{const m=document.querySelector('main').innerText;document.querySelector(sel).click();const f=()=>{const S=T.S(),v=S.l.map(T.niv),k=document.querySelector('main').innerText;while(document.querySelector('[data-a=keus]')){document.querySelector('[data-a=keus]').click();document.querySelector('[data-a=volg]').click()}return[v,k,!!S.heel]},a=f();document.querySelector('[data-a=weer]').click();const b=f();document.querySelector('[data-a=klaar]').click();return[a,b,m]}"""
  for w in('3','23','123'):
    for id in('stayman','jacoby','rkc'):
      g.evaluate(WIS);kies(w);g.reload();g.wait_for_selector('.tegel');g.wait_for_timeout(150);g.click('#tab0');t=g.locator(f'[data-a=conv][data-k="{id}"]').first;t.click();g.click('[data-a=cd][data-k="2"]')
      wil=g.evaluate("id=>[...new Set(T.poel(id,true).map(T.niv))].sort()",id);n=g.evaluate("id=>T.poel(id,true).length",id);eis(f'Alle {n}' in g.inner_text('main'),('alle geteld',w,id,n))
      a,b_,m=g.evaluate(RH,'[data-a=vb][data-h]');eis('telt hier niet mee' in m,('tekst afspraak',w,id))
      eis(sorted(set(a[0]))==wil,('onderdeel alle niveaus',w,id,a[0],wil))
      # fouten uit de eerste ronde schuiven soorten omhoog, dus de tweede ronde kan anders verdeeld zijn
      for x,kop,heel in(a,b_): eis(len(x)==10 and heel,('volle ronde',w,id,len(x),heel));eis('op niveau' not in kop,('kop',w,id))
    g.click('#tab1');g.evaluate("()=>{const e=document.createElement('button');e.dataset.a='ga';e.dataset.k='1SA';document.querySelector('main').append(e);e.click()}");wil=g.evaluate("[...new Set(T.sit('1SA').map(T.niv))].sort()")
    a,b_,_=g.evaluate(RH,'[data-a=oefsit][data-h][data-k="1SA"]')
    eis(sorted(set(a[0]))==wil and len(a[0])==len(b_[0])==10 and b_[2],('biedverloop alle niveaus',w,a,b_[2],wil))
  # geen enkele instelling van Oefenen telt mee: niet wie opent, niet het tussenbod, niet het aantal
  kies('3')
  for tb in('zonder','met','zij'):
    for id in('major','negatief','landy','stayman'):
      g.evaluate(WIS);g.click('#tab2');g.select_option('#kiestb',tb);g.select_option('#kiesn','20');g.reload();g.wait_for_selector('.tegel');g.wait_for_timeout(150);g.click('#tab0');g.locator(f'[data-a=conv][data-k="{id}"]').first.click();g.click('[data-a=cd][data-k="2"]')
      n=g.evaluate("id=>T.poel(id,true).length",id);wil=g.evaluate("id=>[...new Set(T.poel(id,true).map(T.tb))].sort()",id);t=g.inner_text('main');eis(f'Alle {n}' in t and '10 vragen' in t and 'tussenbod van de tegenpartij' not in t.split('Oefenvragen met uitleg')[1],('los van instelling',tb,id,n))
      g.click('[data-a=vb][data-h]:not([data-n])');l=g.evaluate("T.S().l.map(T.tb)");eis(len(l)==10 and sorted(set(l))==wil,('alle varianten',tb,id,l,wil));g.click('[data-a=klaar]')
      g.click('[data-a=vb][data-n="99"]');eis(g.evaluate("T.S().l.length")==n,('alle',id));g.click('[data-a=klaar]')
    g.click('#tab1');g.evaluate("()=>{const e=document.createElement('button');e.dataset.a='ga';e.dataset.k='1SA';document.querySelector('main').append(e);e.click()}");g.click('[data-a=oefsit][data-n="99"][data-k="1SA"]');eis(g.evaluate("T.S().l.length===T.sit('1SA').length"),'heel biedverloop');g.click('[data-a=klaar]');g.click('[data-a=oefsit][data-k="1SA"]:not([data-n])');eis(g.evaluate("T.S().l.length")==10,'tien na biedverloop');g.click('[data-a=klaar]')
    # andersom gelden de instellingen op Oefenen daar gewoon
    g.evaluate("T.start('major')");eis(g.evaluate("!T.S()||T.S().l.every(v=>T.tb(v)==='%s'&&T.niv(v)===3)"%tb),('Oefenen volgt',tb));g.click('#tab2') if not g.locator('[data-a=klaar]').count() else g.click('[data-a=klaar]')
  g.click('#tab2');g.select_option('#kiestb','');g.select_option('#kiesn','10')
  kies('3');g.click('[data-a=od][data-k="4"]');eis('bijna geen hele spellen' in g.inner_text('main'),'melding hele spellen')
finally: srv.kill()
print('fout:',len(fout));raise SystemExit(bool(fout))
