# Draai vanuit de map bron, na maak.sh: de keuze "Welk niveau?" bij Oefenen geeft overal vooral Gevorderd en Expert
import json,subprocess,time
from playwright.sync_api import sync_playwright as P
U='http://localhost:8156/';srv=subprocess.Popen(['python3','-m','http.server','8156','-d','..'],stdout=-3,stderr=-3);time.sleep(1);fout=[]
NAAM="try{localStorage.getItem('biedboek-bijnaam')||localStorage.setItem('biedboek-bijnaam','Test')}catch{}"
src=open('../app.js').read().rstrip();assert src.endswith('}');src=src[:-1]+';window.T={start:startvb,S:()=>sessie,key:vkey,mo:moeilijk,spel:zwaarspel,st:stappen,an:afspraakniveau}}'
def eis(ok,t):
  if not ok: fout.append(t);print('FOUT',t)
RONDE="""([k,n])=>{T.start(k,n);const uit=[];while(document.querySelector('[data-a=keus]')){const S=T.S(),v=S.l[S.i],b=[...document.querySelectorAll('[data-a=keus]')];uit.push([T.key(v),T.mo(v)]);(b.find(e=>[].concat(v.bod).includes(e.dataset.k)&&Math.random()<.8)||b[0]).click();document.querySelector('[data-a=volg]').click()}return uit}"""
try:
 with P() as p:
  b=p.chromium.launch()
  def speler(toegang=0):
    g=b.new_context(viewport={'width':320,'height':780},service_workers='block').new_page();g.add_init_script(NAAM);g.on('pageerror',lambda e:eis(False,'JS '+str(e)));g.route('**/app.js',lambda r:r.fulfill(body=src,content_type='text/javascript'))
    if toegang: g.route('**/toegang.js',lambda r:r.fulfill(body="window.TOEGANG={ik:%d,namen:['Klaver','Ruit'],sleutel:k=>k,vanpartner:()=>false,tijd:()=>1,straks(){},ander:()=>({}),andertrainer:()=>null,stand:()=>'',kaart:()=>'',start(){},antwoord(){},ververs(){},wis(){}};"%toegang,content_type='text/javascript'))
    g.goto(U);g.wait_for_selector('.tegel');g.wait_for_timeout(300);g.evaluate("localStorage.setItem('biedboek-trainer',JSON.stringify({s:3,o:{}}))");g.click('#tab2');return g
  for wie,wil in((0,'alles'),(1,'hoog'),(2,'alles')):
    g=speler(wie);eis(g.input_value('#kiesmo')==wil,('standaard',wie,g.input_value('#kiesmo')));g.context.close()
  g=speler();g.select_option('#kiesmo','hoog');eis(g.evaluate("localStorage.getItem('biedboek-moeilijk')")=='hoog','bewaard');eis('vooral vragen op niveau Gevorderd en Expert' in g.inner_text('main'),'tekst');eis(g.evaluate("document.documentElement.scrollWidth<=innerWidth"),'smal');g.locator('#kiesmo').scroll_into_view_if_needed();g.screenshot(path='/tmp/kiesmo.png')
  for k,minst in(('t:',.85),('',.85),('b:sa',.95),('b:slem',.95),('stayman',.95),('jacoby',.95),('s:1SA',.95),('azen',.95)):
    n=h=0
    for _ in range(6):
      # elke ronde vers, anders schuiven soorten die steeds goed gaan omlaag
      g.evaluate("['biedboek-soort','biedboek-vragen','biedboek-gemengd'].forEach(k=>localStorage.removeItem(k))");g.reload();g.wait_for_selector('.tegel');g.wait_for_timeout(200);g.click('#tab2')
      r=g.evaluate(RONDE,[k,10]);eis(len(r)==10==len({x[0] for x in r}),('tien',k,len(r)));n+=len(r);h+=sum(x[1] for x in r)
    print(k or 'door elkaar',h,'van',n);eis(h/n>=minst,('te veel Basis',k,h,n))
  deel=lambda:g.evaluate("()=>{let n=0;const al=[];for(let i=0;i<20;i++){const d=T.spel('',al);al.push(d.l);n+=T.st(d.l).some(k=>T.an().get(k)>1)}return n}")
  h=deel();g.click('#tab2');g.select_option('#kiesmo','alles');a=deel();print('spellen met Gevorderd of Expert',h,'tegen',a,'van 20');eis(h>=14,('spellen',h))
  r=[x for _ in range(6) for x in g.evaluate(RONDE,['',10])];eis(sum(not x[1] for x in r)>=6,('alle niveaus',sum(not x[1] for x in r)))
finally: srv.kill()
print('fout:',len(fout));raise SystemExit(bool(fout))
