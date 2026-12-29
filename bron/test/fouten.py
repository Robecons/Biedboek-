# Draai vanuit de map bron, na maak.sh: een fout komt pas terug na minstens twintig andere vragen, ook over rondes heen, bij elke manier van oefenen
import json,subprocess,time
from playwright.sync_api import sync_playwright as P
U='http://localhost:8155/';srv=subprocess.Popen(['python3','-m','http.server','8155','-d','..'],stdout=-3,stderr=-3);time.sleep(1);fout=[]
NAAM="try{localStorage.getItem('biedboek-bijnaam')||localStorage.setItem('biedboek-bijnaam','Test')}catch{}"
src=open('../app.js').read().rstrip();assert src.endswith('}');src=src[:-1]+';window.T={start:startvb,S:()=>sessie,key:vkey,sit:situatievragen,exp:startexp,pcode,wacht:()=>[...wachtend().keys()]}}'
def eis(ok,t):
  if not ok: fout.append(t);print('FOUT',t)
RONDE="""([k,n,mis])=>{T.start(k,n);const uit=[];while(document.querySelector('[data-a=keus]')){const S=T.S(),v=S.l[S.i],g=!mis.includes(S.i),b=[...document.querySelectorAll('[data-a=keus]')],x=b.find(e=>[].concat(v.bod).includes(e.dataset.k)===g);uit.push([T.key(v),g]);x.click();document.querySelector('[data-a=volg]').click()}return uit}"""
try:
 with P() as p:
  g=p.chromium.launch().new_context(viewport={'width':390,'height':780},service_workers='block').new_page();g.add_init_script(NAAM);g.on('pageerror',lambda e:eis(False,'JS '+str(e)));g.route('**/app.js',lambda r:r.fulfill(body=src,content_type='text/javascript'))
  def begin():
    g.goto(U);g.evaluate("()=>{localStorage.clear();localStorage.setItem('biedboek-trainer',JSON.stringify({s:3,o:{}}))}");g.reload();g.wait_for_selector('.tegel');g.wait_for_timeout(400)
  for k in('t:','','b:sa','b:slem','stayman','rkc','azen','s:1SA','sa/x'):
    if k=='sa/x': k='b:slem/azen'
    for n in(5,10,20):
      begin();r=g.evaluate(RONDE,[k,n,[0,2]]);ids=[x[0] for x in r];eis(len(set(ids))==len(ids)==n,('dubbel in de ronde',k,n));mis={x[0] for x in r if not x[1]};eis(len(mis)==2,('fouten',k,n))
      rij=[x[0] for x in r]
      while len(rij)<20+3*n+n%2 and not mis<=set(rij[n:]): rij+=[x[0] for x in g.evaluate(RONDE,[k,n,[]])]
      for m in mis:
        w=[i for i,x in enumerate(rij) if x==m];eis(len(w)>1,('komt niet terug',k,n,m,len(rij)));eis(len(w)<2 or w[1]-w[0]>20,('te snel terug',k,n,w))
        eis(len(w)<3 or w[2]-w[1]>20,('na goed weer snel terug',k,n,w))
      eis(not mis&set(json.loads(g.evaluate("localStorage.getItem('biedboek-fout')"))),('lijst niet leeg',k,n))
  # weer fout: opnieuw wachten
  begin();rij=[]
  for _ in range(12): rij+=[x[0] for x in g.evaluate(RONDE,['b:sa',10,[0,1]])]
  af=[b_-a for x in set(rij) for w in[[i for i,y in enumerate(rij) if y==x]] for a,b_ in zip(w,w[1:])];eis(af and min(af)>20,('afstand bij steeds fouten',af))
  # kleine keuze: eerst alles wat er nog is, de fouten achteraan en wat het langst geleden fout ging het eerst
  begin();k,m=g.evaluate("()=>{for(const k of ['1♦ > (2♣)','2♥','2♠','2♣','2♦','1♦ > (1SA)'])if(T.sit(k).length>10&&T.sit(k).length<30)return[k,T.sit(k).length]}")
  r=g.evaluate(RONDE,['s:'+k,99,[1,4]]);mis=[x[0] for x in r if not x[1]];eis(len(r)==m,'alle');r2=[x[0] for x in g.evaluate(RONDE,['s:'+k,99,[]])]
  if m<20: eis(r2[-2:]==mis,('kleine keuze',k,m,[r2.index(x) for x in mis]))
  begin();r=g.evaluate(RONDE,['s:'+k,10,[1,4]]);mis={x[0] for x in r if not x[1]};r2=[x[0] for x in g.evaluate(RONDE,['s:'+k,10,[]])];eis(len(r2)==10,'volle ronde');print('kleine keuze',k,m,[r2.index(x) for x in mis if x in r2])
  # alleen mijn fouten wacht niet
  r=g.evaluate(RONDE,['stayman',10,[0,1,2]]);mis={x[0] for x in r if not x[1]};eis({x[0] for x in g.evaluate(RONDE,['stayman',-1,[]])}>=mis,'alleen mijn fouten')
  # Expert: wat fout ging, komt niet in de volgende rondes zolang er andere vragen zijn
  begin();e=lambda:g.evaluate("()=>{T.exp('kies');const S=T.S(),uit=S.l.map(v=>v.id);while(T.S().i<S.l.length){document.querySelector('[data-a=expbod]').click();document.querySelector('[data-a=exprede]').click();document.querySelector('[data-a=volg]').click()}return uit}")
  a=e();w=g.evaluate("T.wacht()");b2=e();eis(w and all(x[:2]=='e:' for x in w) and not {x[2:] for x in w}&set(b2),('expert',w,b2))
  # hele biedingen: hetzelfde spel komt pas terug na twintig andere biedingen of vragen
  begin();g.click('#tab2');g.click('[data-a=od][data-k="4"]')
  def serie(n,start):
    if start: g.fill('#spelaantal',str(n));g.click('#spelform button')
    else: g.click('[data-a=nogeens]')
    uit=[]
    for i in range(n):
      uit.append(g.locator('.hand').first.inner_text())
      while g.locator('[data-a=bied]').count(): g.locator('[data-a=bied][data-k=pas]').first.click()
      g.click('main .act .vol')
    return uit
  rij=[]
  for ronde in range(14):
    fl=json.loads(g.evaluate("localStorage.getItem('biedboek-foutspel')||'[]'"));w=set(g.evaluate("T.wacht()"));code=lambda l:{g.evaluate("d=>T.pcode(d)",x['d']) for x in l}
    nog=code(fl);klaar={x for x in nog if 'p:'+x not in w};a=serie(5,ronde==0);eis(len(set(a))==5,'spel dubbel in de serie')
    nu=set(g.evaluate("T.S().sp.filter(Boolean).map(x=>T.pcode(x.d))"));eis(not nu&(nog-klaar),('spel te snel terug',ronde));rij.append((len(klaar),len(nu&klaar)));eis(not klaar or nu&klaar,('klaar spel komt niet terug',ronde,klaar))
  eis(sum(x[1] for x in rij)>0,('spel komt nooit terug',rij));print('hele spellen klaar/terug',rij)
finally: srv.kill()
print('fout:',len(fout));raise SystemExit(bool(fout))
