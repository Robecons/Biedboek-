# Draai vanuit de map bron, na maak.sh: speelt series spellen met partner die de app zelf deelt, goed en met afwijkende biedingen
import json,subprocess,time,random,sys
sys.path.insert(0,'.')
import partij as R
from playwright.sync_api import sync_playwright as P
NAAM="try{localStorage.getItem('biedboek-bijnaam')||localStorage.setItem('biedboek-bijnaam','Test')}catch{}"   # anders vraagt de app eerst de naam
U='http://localhost:8141/';random.seed(3)
srv=subprocess.Popen(['python3','-m','http.server','8141','-d','..'],stdout=-3,stderr=-3);time.sleep(1)
fout=[];SU='♠♥♦♣'
def eis(ok,t):
  if not ok: fout.append(t);print('FOUT',t)
try:
  with P() as p:
    b=p.chromium.launch();c=b.new_context(viewport={'width':390,'height':844},service_workers='block');g=c.new_page();g.add_init_script(NAAM);g.on('pageerror',lambda e:eis(False,'JS '+str(e)))
    LEES="s=>[...document.querySelectorAll(s)].map(H=>[...H.children].map(x=>x.innerText.slice(1).replace(/[ –]/g,'').replace(/10/g,'T')))"
    KEUS="[...document.querySelectorAll('[data-a=bied]')].map(x=>x.dataset.k)"
    def begin(): g.goto(U);g.wait_for_selector('.tegel');g.wait_for_timeout(300);g.click('#tab2');g.click('[data-a=od][data-k="4"]');g.wait_for_selector('#spelform')
    klik=lambda k:g.evaluate("k=>[...document.querySelectorAll('[data-a=bied]')].find(x=>x.dataset.k===k).click()",k)
    def start(wat,n): g.select_option('#spelwat',wat);g.fill('#spelaantal',str(n));g.click('#spelform button')
    begin();W=g.evaluate("[...document.querySelectorAll('#spelwat option')].map(x=>x.value)");print(W)
    eis(W[0]=='' and {'t:sa','t:laag','t:hoog','t:zonderfit','t:twee','c:stayman','c:inverted','c:relay'}<=set(W),'keuzes');eis({'w','z','t:tegen1','t:tegenbijz','c:landy','c:infodbl','c:raptor','c:zwak2'}<=set(W),'keuzes als zij openen');eis(not {'t:tussen','c:negatief','c:checkback2','c:tweekleuren','c:tegenmulti'}&set(W),'geen onderwerp zonder vervolg')
    import re
    plek=json.loads(re.search(r'const plek=(.*?),stop=',open('regels.js').read())[1])
    lijnen=set();handen=set();stil=0;zijn=[]
    def gang():   # het biedverloop op het scherm, zoals de speler het ziet
      s=g.locator('.schema').first
      if not s.count(): return []
      l=[x.split(' ',1) for x in s.get_attribute('aria-label').split(': ',1)[1].split(', ')]
      return ([f'({l[0][1]})'] if l[0][0] in('Links','Rechts') else [])+[b for w,b in l if w in('Jij','Partner')]
    def speel(goed,wat,nr,n):
      global stil
      t=g.inner_text('main');eis(n==1 or f'Spel {nr} van {n}' in t,('teller',nr,n));h=R.Hd(g.evaluate(LEES,'.hand:not(.klein)')[0]);kw=int('Jullie zijn kwetsbaar' in t)
      eis(g.locator('.tafel').count()==0,'andere handen verborgen');eis(wat=='' or not any(x in t for x in('Stayman','Jacoby','Niemeijer','Walsh')),'conventienaam niet vooraf')
      while g.locator('[data-a=bied]').count():
        na=' > '.join(gang());w=R.bod(na,h,kw);keus=g.evaluate(KEUS)
        if goed: eis(w and w[0] in keus,('geen boekbod',na,h.h));k=w[0]
        else: k=random.choice([x for x in keus if x=='pas' or (na+' > ' if na else '')+x in R.SYS or R.afs((na+' > ' if na else '')+x) in R.SYS] or ['pas'])
        klik(k)
      t=g.inner_text('main');eis('undefined' not in t and 'null' not in t,('tekst',na));H=g.evaluate(LEES,'.tafel .hand');eis(len(H)==4,'vier handen')
      eis(g.evaluate('document.documentElement.scrollWidth')<=390,'breed');eis(sorted(k+s for x in H for s,y in zip(SU,x) for k in y)==sorted(k+s for s in SU for k in R.RK),'52 kaarten')
      T,L_,Z=R.Hd(H[0]),R.Hd(H[1]),R.Hd(H[2]);na=' > '.join(gang());z=na.split(' > ')[0] if na[:1]=='(' else '';zijn.append(z)
      if z: op,mt=(Z,L_) if g.locator('.schema').first.get_attribute('aria-label').split(': ',1)[1].startswith('Rechts') else (L_,Z);eis(R.OPENT[z](op) and R.zstil(mt,z),('hun handen',na))
      else: eis(R.stil(L_) and R.stil(Z),'tegenstanders passen terecht')
      eis(wat!='w' or not z,'wij openen');eis(wat!='z' or z,'zij openen');p_=na.split(' > ');st=[' > '.join(p_[:i+1]) for i in range(len(p_))];handen.add(str(H))
      if goed:
        # partner bood zelf ook volgens de regels
        jij=int(next(x for x in g.locator('.schema').first.get_attribute('aria-label').split(': ',1)[1].split(', ') if x.split(' ')[0].lower() in('jij','partner')).lower().startswith('partner'))   # wie begon
        if R.lijn([T,h] if jij else [h,T],kw,None,z)!=na: jij=None
        half='Hier stopt het biedboek' in t
        if half: stil+=1;eis('Tot hier ging alles volgens het biedboek' in t,('half',na))
        else:
          eis(jij is not None and 'De hele bieding ging volgens het biedboek' in t,('lijn',na))
          q_=p_[1:] if z else p_;t_=[x for x in q_ if x not in('pas','dbl')];wie=[x[1:] for x in q_].index(t_[-1][1:])%2==jij;eis(f"Het contract is {t_[-1]}, gespeeld door {'jou' if wie else 'partner'}" in t,('leider',na))
        lijnen.add(na)
        if wat not in('','w','z'): eis(any(wat in('t:'+x[0],'c:'+x[2]) for k in st for x in plek.get(k,[])),('hoort niet bij',wat,na))
      return na
    def serie(goed,wat,n):
      r=[]
      for i in range(n): r.append(speel(goed,wat,i+1,n));g.click('[data-a=partij]')
      t=g.inner_text('main');eis(g.locator('.stapje').count()==n and f'van de {n} ' in t,('uitslag',wat));goed and eis(f'{n} van de {n}' in t,('alles goed',wat,t[:60]));return r
    # elk bod telt bij Beheersing: willekeurig 0 of 1, thema 2 of 3, conventie 4 of 5; lichter verandert zwaarder niet
    PB=lambda:g.evaluate("JSON.parse(localStorage.getItem('biedboek-biedingen')||'{}')");wis=lambda:g.evaluate("localStorage.removeItem('biedboek-biedingen')")
    wis();start('c:stayman',4);serie(True,'c:stayman',4);m=PB();eis(m and set(m.values())=={5},('conventie',m));g.click('[data-a=klaar]')
    start('t:sa',4);serie(True,'t:sa',4);m2=PB();eis(3 in m2.values() and set(m)<=set(m2),('thema',m2));g.click('[data-a=klaar]')
    wis();start('',12);serie(True,'',12);m=PB();eis(len(m)>3 and set(m.values())=={1},('willekeurig',m));g.click('[data-a=klaar]')
    start('c:stayman',4);serie(True,'c:stayman',4);m2=PB();eis(all(m2[k]==1 for k in m),'lichter verandert zwaarder niet');g.click('[data-a=klaar]');wis();start('',12);serie(False,'',12);eis({x%2 for x in PB().values()}=={0,1} or 0 in PB().values(),('fout',PB()));g.click('[data-a=klaar]')
    start('',40);r=serie(True,'',40);print('willekeurig:',len(set(r)),'verschillend van 40')
    eis(4<=sum(map(bool,zijn))<=26,('verdeling wij en zij',sum(map(bool,zijn))));g.click('[data-a=nogeens]');serie(False,'',40);g.click('[data-a=klaar]')
    for w in W[1:]: start(w,5);r=serie(True,w,5);print(w,r[:3]);g.click('[data-a=klaar]')
    # een conventie: in de meeste spellen echt gebruikt (gemiddeld vier op de vijf), en niet steeds dezelfde bieding
    start('c:twoway',30);r=serie(True,'c:twoway',30);x=[re.search(r'1SA > 2[♣♦]',l) for l in r];print('checkback:',sum(map(bool,x)),'van 30,',len(set(r)),'verschillend');eis(sum(map(bool,x))>=16 and len(set(r))>=10,('checkback echt gebruikt',r));g.click('[data-a=klaar]')
    start('z',30);r=serie(True,'z',30);print('zij openen:',len(set(r)),'verschillend van 30',r[:8]);g.click('[data-a=nogeens]');serie(False,'z',30);g.click('[data-a=klaar]')
    start('t:hoog',25);serie(False,'t:hoog',25);g.click('[data-a=klaar]')
    print(len(handen),'spellen gespeeld,',len(lijnen),'verschillende goede biedingen, waarvan',stil,'keer gestopt waar het biedboek ophoudt')
    eis('spellen gespeeld' in g.inner_text('main') and g.input_value('#spelwat')=='t:hoog' and g.input_value('#spelaantal')=='25','keuze en voortgang bewaard')
    g.click('#tab5');eis('spellen helemaal volgens het biedboek' in g.inner_text('main'),'in het overzicht');g.click('#tab2')
    # een bod zonder afspraak telt niet als bod; opzoeken en terug
    start('',1);eis('Spel 1 van' not in g.inner_text('main'),'geen teller bij een spel');klik('7SA');eis('geen afspraak' in g.inner_text('#meld'),'melding zonder afspraak');eis(g.locator('[data-a=bied]').count()>0,'mag opnieuw')
    h=g.evaluate(LEES,'.hand');g.click('#tab0');g.click('[data-a=terugoef]');eis(g.evaluate(LEES,'.hand')==h,'terug naar dezelfde bieding')
    g.click('[data-a=klaar]')
    # een gewijzigde afspraak komt niet meer voor
    g.context.route('**/keuzes.json',lambda r:r.fulfill(json={'docs':{'bids/x':{'k':'1SA','na':'','bod':'1SA','pt':'15-17','tekst':'Anders.','groep':'Wij openen','op':1}}}));begin()
    start('w',30)
    for _ in range(30):
      while g.locator('[data-a=bied]').count(): klik('pas')
      eis(not gang()[0].startswith('1SA'),'1SA is gewijzigd en doet niet mee');g.click('[data-a=partij]')
    g.click('[data-a=klaar]');start('c:stayman',2);eis('geen spellen' in g.inner_text('#meld'),'melding zonder spellen')
    b.close()
finally: srv.kill()
print('fouten',len(fout));sys.exit(bool(fout))
