# Draai vanuit de map bron, na maak.sh: speelt hele biedingen met partner, goed en met afwijkende biedingen
import json,subprocess,time,random,sys
from playwright.sync_api import sync_playwright as P
U='http://localhost:8129/';random.seed(3)
srv=subprocess.Popen(['python3','-m','http.server','8129','-d','..'],stdout=-3,stderr=-3);time.sleep(1)
D=json.load(open('partijen.json'));fout=[]
def eis(ok,t):
  if not ok: fout.append(t);print('FOUT',t)
try:
  with P() as p:
    b=p.chromium.launch();c=b.new_context(viewport={'width':390,'height':844},service_workers='block');g=c.new_page();g.on('pageerror',lambda e:eis(False,'JS '+str(e)))
    # de sessie is van buiten niet te lezen; de hand op het scherm wijst de verdeling aan
    HAND="[...document.querySelectorAll('.hand:not(.klein)>div')].map(x=>x.innerText.slice(1).replace(/[ –]/g,'').replace(/10/g,'T')).join('.')"
    op_={}
    for d in D['delen']: op_.setdefault('.'.join(d['h'][0]),[]).append(d)
    def begin(): g.goto(U);g.wait_for_selector('.tegel');g.wait_for_timeout(300);g.click('#tab2');g.wait_for_selector('[data-a=partij]')
    klik=lambda k:g.evaluate("k=>[...document.querySelectorAll('[data-a=bied]')].find(x=>x.dataset.k===k).click()",k)
    begin();g.locator('[data-a=partij]').click();lijnen=set();stil=0
    for n in range(160):
      d=op_[g.evaluate(HAND)][0];na='' if not d['jij'] else d['w'][''];goed=n%2==0;st=0
      eis(g.locator('.tafel').count()==0 and 'Partner\n' not in g.inner_text('main').split('Wat bied je?')[0],'andere handen verborgen')
      while g.locator('[data-a=bied]').count():
        st+=1;w=d['w'].get(na);keus=g.evaluate("[...document.querySelectorAll('[data-a=bied]')].map(x=>x.dataset.k)")
        if goed: eis(w and w[0] in keus,('geen boekbod',na,d['l']));k=w[0]
        else: k=random.choice([x for x in keus if x=='pas' or (na+' > ' if na else '')+x in D['merk']] or ['pas'])
        klik(k);na=(na+' > ' if na else '')+k
        if isinstance(d['w'].get(na),str): na+=' > '+d['w'][na]
      t=g.inner_text('main');eis('undefined' not in t and 'null' not in t,('tekst',d['l']));eis(g.locator('.tafel .hand').count()==4,'vier handen')
      eis(g.evaluate('document.documentElement.scrollWidth')<=390,('breed',d['l']))
      if goed: eis(na==d['l'] and 'De hele bieding ging volgens het biedboek' in t,('lijn',na,d['l']));lijnen.add(na)
      if goed:
        t_=[x for x in na.split(' > ') if x!='pas'];wie=[x[1:] for x in t_].index(t_[-1][1:])%2==d['jij'];eis(f"Het contract is {t_[-1]}, gespeeld door {'jou' if wie else 'partner'}" in t,('leider',na))
      elif 'Hier stopt het biedboek' in t: stil+=1
      g.locator('[data-a=partij]').click()
    print('goed gespeeld:',len(lijnen),'verschillende biedingen; gestopt zonder afspraak:',stil)
    # een bod zonder afspraak telt niet als bod
    klik('7SA');eis('geen afspraak' in g.inner_text('#meld'),'melding zonder afspraak');eis(g.locator('[data-a=bied]').count()>0,'mag opnieuw')
    # opzoeken en terug
    h=g.evaluate(HAND);g.click('#tab0');g.click('[data-a=terugoef]');eis(g.evaluate(HAND)==h,'terug naar dezelfde bieding')
    g.click('[data-a=klaar]');eis('verdelingen gespeeld' in g.inner_text('main'),'voortgang')
    # een gewijzigde afspraak haalt de verdelingen eruit
    g.evaluate("""()=>localStorage.setItem('biedboek-keuzes',JSON.stringify({'bids/x':{k:'1SA',na:'',bod:'1SA',pt:'15-17',tekst:'Anders.',groep:'Wij openen',op:Date.now()}}))""");begin()
    for _ in range(40):
      g.locator('[data-a=partij]').first.click();d=op_[g.evaluate(HAND)][0];eis(not d['l'].startswith('1SA'),'1SA is gewijzigd en doet niet mee');g.click('[data-a=klaar]')
    b.close()
finally: srv.kill()
print('fouten',len(fout));sys.exit(bool(fout))
