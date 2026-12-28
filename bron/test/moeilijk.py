# Draai vanuit de map bron, na maak.sh: de vinkjes "Welk niveau?" bij Oefenen geven overal alleen vragen van de aangevinkte niveaus
import subprocess,time
from playwright.sync_api import sync_playwright as P
U='http://localhost:8156/';srv=subprocess.Popen(['python3','-m','http.server','8156','-d','..'],stdout=-3,stderr=-3);time.sleep(1);fout=[]
NAAM="try{localStorage.getItem('biedboek-bijnaam')||localStorage.setItem('biedboek-bijnaam','Test')}catch{}"
src=open('../app.js').read().rstrip();assert src.endswith('}');src=src[:-1]+';window.T={start:startvb,S:()=>sessie,key:vkey,niv:vinkniveau,spel:nivspel,past:spelpast,al:()=>C.flatMap(c=>poel(c.id))}}'
def eis(ok,t):
  if not ok: fout.append(t);print('FOUT',t)
# Het niveau telt op het moment van kiezen, want een antwoord kan de soort laten verschuiven
RONDE="""([k,n])=>{T.start(k,n);const uit=[],vast=k==='t:'?null:(T.S()?.l||[]).map(T.niv);let kop='';while(document.querySelector('[data-a=keus]')){const S=T.S(),v=S.l[S.i],b=[...document.querySelectorAll('[data-a=keus]')];if(!S.i)kop=document.querySelector('main').innerText;uit.push([T.key(v),vast?vast[S.i]:T.niv(v)]);(b.find(e=>[].concat(v.bod).includes(e.dataset.k)&&Math.random()<.8)||b[0]).click();document.querySelector('[data-a=volg]').click()}document.querySelector('[data-a=klaar]')?.click();return[uit,kop,document.querySelector('#meld').textContent]}"""
WIS="['biedboek-soort','biedboek-vragen','biedboek-gemengd','biedboek-fout'].forEach(k=>localStorage.removeItem(k))"
aan=lambda g:''.join(str(n) for n in(1,2,3) if g.is_checked('#nivv%d'%n))
try:
 with P() as p:
  b=p.chromium.launch()
  def speler(toegang=0,oud=None):
    g=b.new_context(viewport={'width':320,'height':780},service_workers='block').new_page();g.add_init_script(NAAM);g.on('pageerror',lambda e:eis(False,'JS '+str(e)));g.route('**/app.js',lambda r:r.fulfill(body=src,content_type='text/javascript'))
    if toegang: g.route('**/toegang.js',lambda r:r.fulfill(body="window.TOEGANG={ik:%d,namen:['Klaver','Ruit'],sleutel:k=>k,vanpartner:()=>false,tijd:()=>1,straks(){},ander:()=>({}),andertijd:()=>({}),andersoort:()=>({}),andertrainer:()=>null,stand:()=>'',kaart:()=>'',start(){},antwoord(){},ververs(){},wis(){}};"%toegang,content_type='text/javascript'))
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
        # elke ronde vers, anders schuiven soorten die steeds goed gaan omlaag
        g.evaluate(WIS);g.reload();g.wait_for_selector('.tegel');g.wait_for_timeout(150);g.click('#tab2')
        r,kop,m=g.evaluate(RONDE,[k,10]);x={y[1] for y in r};gezien|=x
        eis(x<={int(c) for c in w},('ander niveau',w,k,x));eis(len(r)==len({y[0] for y in r}),('dubbel',w,k))
        if k in('t:','','b:sa','b:slem','b:tussen','jacoby','azen'): eis(len(r)==10,('tien',w,k,len(r)))
        elif not r: eis('geen vragen op niveau' in m,('melding leeg',w,k,m))
        elif len(r)<10: eis('korter dan 10' in kop,('melding kort',w,k,len(r)))
    eis(gezien=={int(c) for c in w},('elk niveau komt voor',w,gezien))
  # te weinig: niet stil een ander niveau
  kies('1');r,_,m=g.evaluate(RONDE,['controles',10]);eis(not r and 'geen vragen op niveau Basis' in m,('leeg',len(r),m))
  kies('3');r,kop,m=g.evaluate(RONDE,['multi',10]);eis(len(r)==7 and 'Hier zijn nu 7 geschikte vragen op niveau Expert' in kop,('kort',len(r),kop[:200]))
  # een eerdere fout van een niveau dat uit staat, wacht tot het weer aan staat
  kies('1');g.evaluate(WIS);k=g.evaluate("()=>{const v=T.al().find(v=>T.niv(v)===3);localStorage.setItem('biedboek-fout',JSON.stringify([T.key(v)]));return T.key(v)}")
  r,_,_=g.evaluate(RONDE,['',10]);eis(k not in{y[0] for y in r} and k in g.evaluate("localStorage.getItem('biedboek-fout')"),'fout wacht')
  kies('3');r,_,_=g.evaluate(RONDE,['',10]);eis(k in{y[0] for y in r},'fout terug')
  for w in('1','2','3','23'):
    kies(w);n,ms=g.evaluate("()=>{let n=0;const al=[],t=performance.now();for(let i=0;i<20;i++){const d=T.spel('',al);al.push(d.l);n+=T.past(d)}return[n,(performance.now()-t)/20]}");print('spellen',w,n,'van 20,',round(ms),'ms per spel');eis(n>=12,('spellen',w,n))
finally: srv.kill()
print('fout:',len(fout));raise SystemExit(bool(fout))
