# Draai vanuit de map bron, na maak.sh: een fout komt niet in dezelfde ronde terug, maar in de volgende of die daarna, bij elke manier van oefenen
import json,subprocess,time
from playwright.sync_api import sync_playwright as P
U='http://localhost:8155/';srv=subprocess.Popen(['python3','-m','http.server','8155','-d','..'],stdout=-3,stderr=-3);time.sleep(1);fout=[]
NAAM="try{localStorage.getItem('biedboek-bijnaam')||localStorage.setItem('biedboek-bijnaam','Test')}catch{}"
src=open('../app.js').read().rstrip();assert src.endswith('}');src=src[:-1]+';window.T={start:startvb,S:()=>sessie,key:vkey}}'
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
      twee=g.evaluate(RONDE,[k,n,[]]);drie=g.evaluate(RONDE,[k,n,[]]);t2={x[0] for x in twee};t3={x[0] for x in drie};eis(mis<=t2|t3,('komt niet terug',k,n,mis-t2-t3));eis(mis&t2,('niets in de volgende ronde',k,n));eis(not json.loads(g.evaluate("localStorage.getItem('biedboek-fout')")),('lijst niet leeg',k,n))
  # hele biedingen: hetzelfde spel komt in de volgende serie terug, niet in dezelfde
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
  for _ in range(4):
    a=serie(5,_==0);eis(len(set(a))==5,'spel dubbel in de serie');mis=json.loads(g.evaluate("localStorage.getItem('biedboek-foutspel')||'[]'"))
    if _ and vorig: eis(len(set(a)&hand)>=1,('spel komt niet terug',len(vorig)))
    vorig=mis;hand=set(a)|(hand if _ else set())
finally: srv.kill()
print('fout:',len(fout));raise SystemExit(bool(fout))
