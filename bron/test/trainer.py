# Draai vanuit de map bron, na maak.sh: controleert de trainer op niveau
import json,subprocess,time,re,sys,collections
from playwright.sync_api import sync_playwright as P
def rij_(g,i):   # rijtje bij Zelf oefenen openklappen, als het nog dicht is
  b=g.locator(f'[data-a=od][data-k="{i}"]')
  if b.get_attribute('aria-expanded')=='false': b.click()
def keuze_(g,a,k):   # keuzelijst bovenaan Oefenen
  g.select_option({'tkeus':'#kiestb','aantal':'#kiesn'}[a],str(k))
NAAM="try{localStorage.getItem('biedboek-bijnaam')||localStorage.setItem('biedboek-bijnaam','Test')}catch{}"   # anders vraagt de app eerst de naam
U='http://localhost:8147/';srv=subprocess.Popen(['python3','-m','http.server','8147','-d','..'],stdout=-3,stderr=-3);time.sleep(1)
B=json.load(open('bundels.json'))['bundels'];OW={b['id']+'/'+o['id']:o for b in B for o in b['ow']};fout=[]
V=json.load(open('vragen.json'));leer={};vid=lambda v:v['na']+v.get('tekst','')+v['bod']+'.'.join(v.get('h') or []);Q={vid(v):v for l in V.values() for v in l}
def eis(ok,t):
  if not ok: fout.append(t);print('FOUT',t)
# moeilijkheid: het niveau van de soort; een vraag in twee onderwerpen heeft overal hetzelfde niveau
HN={}
for i,o in OW.items():
  eis(len(o['n'])==len(o['v'])==len(o['sv']),('lengte',i));eis(all(c=='-' or int(n)==o['s'][int(c,36)][3] for n,c in zip(o['n'],o['sv'])),('niveau van de soort',i));eis(all(HN.setdefault(x,n)==n for x,n in zip(o['v'],o['n'])),('overal gelijk',i))
try:
 with P() as p:
  br=p.chromium.launch();g=br.new_context(viewport={'width':320,'height':780},service_workers='block').new_page();g.add_init_script(NAAM);g.on('pageerror',lambda e:eis(False,'JS '+str(e)))
  ls=lambda k:json.loads(g.evaluate("k=>localStorage.getItem(k)||'{}'",k))
  def begin(x={}):
    g.goto(U);g.evaluate("x=>{localStorage.clear();for(const k in x)localStorage.setItem(k,JSON.stringify(x[k]))}",x);g.reload();g.wait_for_selector('.tegel');g.wait_for_timeout(300);g.click('#tab2')
  smal=lambda w:eis(g.evaluate("document.documentElement.scrollWidth<=innerWidth&&[...document.querySelectorAll('main button')].filter(b=>b.checkVisibility({contentVisibilityAuto:true})).every(b=>b.offsetHeight>=44&&b.scrollWidth<=b.clientWidth+1)"),('smal',w))
  def start(k):   # het niveau kiezen legt het alleen vast; pas de startknop geeft vragen
    eis(g.locator('[data-a=vb][data-k="t:"]').is_disabled() and g.input_value('#kiesniv')=='','eerst een niveau');smal('startkeuze');g.select_option('#kiesniv',str(k))
    eis(not g.locator('[data-a=keus]').count() and ls('biedboek-trainer')=={'s':k,'o':{}},'alleen vastleggen');eis(g.locator('#kiesniv option:checked').inner_text()==['Basis: ik leer het systeem nog','Gevorderd: ik ken de basis','Expert: ik ken het systeem goed'][k-1],'niveau zichtbaar');g.click('[data-a=vb][data-k="t:"]')
  def ronde(goed):
    """goed(i, id) bepaalt of het antwoord klopt. Geeft per vraag (onderwerp, moeilijkheid, sleutel)."""
    uit=[]
    while g.locator('[data-a=keus]').count():
      S=g.evaluate("(()=>{const x=document.querySelector('main').innerText;return x})()");eis(not g.locator('.onderw').count(),'onderwerp te vroeg');namen=[o['naam'] for o in OW.values() if len(o['naam'])>12];eis(not any(n in S for n in namen),('verraadt',S[:120]))
      voor=ls('biedboek-vragen');tv=ls('biedboek-trainer');b=g.locator('[data-a=keus]')
      # juiste bod opzoeken via hand en tekst
      ho=g.locator('.hand').inner_text() if g.locator('.hand').count() else '';hand=re.sub(r'[^AHVBT2-9\n♠♥♦♣–]','',ho.replace('10','T'));ks=[x.get_attribute('data-k') for x in b.all()]
      kand=[v for v in Q.values() if (('\n'.join(s+(x or '–') for s,x in zip('♠♥♦♣',v['h']))==hand) if v.get('h') and hand else not hand and not v.get('h') and v.get('tekst','') and v['tekst'] in S) and v['bod'] in ks]
      juist={v['bod'] for v in kand};i=len(uit);sl=re.sub(r'^.*?goed\n','',S,count=1,flags=re.S);juist=juist or leer.get(sl,set())
      wil=goed(i);k=next((x for x in ks if (x in juist)==wil),ks[0]);b.nth(ks.index(k)).click()
      na=ls('biedboek-vragen');d=[x for x in na if voor.get(x)!=na[x]];gk=g.locator('.keus .goed').get_attribute('data-k');ok=gk==k;leer[sl]={gk}  # zonder opzoeken: de tweede keer weet de test het antwoord
      # een vraag zonder hand, met alleen een biedschema, is vooraf niet op te zoeken
      eis(ok==wil or not kand,('antwoord',i,wil,S[:80]));eis(len(kand)<2 or len(juist)==1,'dubbelzinnig')
      v=(d or [None])[0] or (vid(kand[0]) if kand else None)
      if not v: uit.append(([],0,i));g.click('[data-a=volg]');continue
      n=g.locator('main p.dim').first.inner_text();lab={'Basis':1,'Gevorderd':2,'Expert':3}[re.match(r'Niveau (\w+) · ',n)[1]]
      ids=[o for o,x in OW.items() if v in x['v']];ns=[int(OW[o]['n'][OW[o]['v'].index(v)]) for o in ids]
      # op het scherm staat het niveau van de soort vraag: dat van de vraag zelf, of waar de soort begint
      sr=[OW[o]['s'][int(c,36)] for o in ids for c in OW[o]['sv'][OW[o]['v'].index(v)] if c!='-'];eis(lab in ns+[x[3] for x in sr],('niveau klopt',v,lab));op=lab;lab=lab if lab in ns else max(ns)
      uit.append((ids,lab,v,op));smal('vraag');g.click('[data-a=volg]')
    eis(len(uit)==10,('tien',len(uit)));eis(len({x[2] for x in uit})==10,'dubbele vraag');eis(all(set(a[0]).isdisjoint(b[0]) or len(a[0])+len(b[0])>2 for a,b in zip(uit,uit[1:])),'twee keer achter elkaar hetzelfde onderwerp');smal('einde');return uit
  st=lambda:ls('biedboek-trainer')
  # beginner: alleen basis uit de eerste trap; alles goed: niveaus omhoog, moeilijker en later onderwerpen erbij
  begin();start(1);r=ronde(lambda i:True);eis(all(x[1]==1 for x in r) and sum(any(OW[o]['trap']==1 for o in x[0]) for x in r)>=6,('beginner',[(x[0],x[1]) for x in r]))
  som=[]
  for i in range(14): g.click('[data-a=weer]');r=ronde(lambda i:True);som.append(sum(x[1] for x in r)/10)
  o=st()['o'];eis(all(x['r']>=0 for k,x in o.items() if k!='zonderfit/vierde') and max(x['n'] for x in o.values())>1,'omhoog');print('gemiddelde moeilijkheid',som,'onderwerpen',len(o));eis(sum(som[-5:])/5>1.35,'wordt moeilijker')  # de eerste ronde is 1,0; daarna schommelt het, want nieuwe onderwerpen beginnen op Basis
  eis(all(1<=x['n']<=int(max(OW[k]['n'])) for k,x in o.items()),'binnen de grenzen')
  # alles fout: terug
  voor=st()['o'];g.click('[data-a=weer]');ronde(lambda i:False);nu=st()['o'];c=lambda x:4 if x.get('b') else x['n'];eis(('Even terug' in g.inner_text('main'))==any(c(nu[k])<c(voor[k]) for k in voor),'terug zichtbaar')
  for i in range(3): g.click('[data-a=weer]');ronde(lambda i:False)
  na=st()['o'];eis(sum(x['n'] for k,x in na.items() if k in voor)<sum(x['n'] for x in voor.values()),'niveaus omlaag');print('na fouten',sum(x['n'] for x in voor.values()),'->',sum(x['n'] for k,x in na.items() if k in voor))
  g.screenshot(path='/tmp/tr-eind.png',full_page=True)
  g.click('[data-a=trainer]');smal('niveaus');eis(sum(int(x) for x in g.locator('.tel b').all_inner_texts())==sum(not x.get('b') for x in na.values()),'telling');eis(g.locator('.tel div').count()==3 and 'Beheerst' not in g.inner_text('.tel'),'Beheerst is geen niveau');g.screenshot(path='/tmp/tr-niv.png',full_page=True)
  # opnieuw kiezen: eerst niets kwijt
  t=st();eis(not g.locator('main [data-a=vb]').count(),'geen vragen starten bij de niveaus');g.click('[data-a=tkies]');eis(g.evaluate("document.activeElement.id")=='kiesniv' and st()==t,'aanpassen op Oefenen');smal('niveau aanpassen');eis('Inmiddels, per onderwerp' in g.inner_text('main'),'stand per onderwerp')
  g.select_option('#kiesniv','3') if t['s']!=3 else None;n=st();eis(n['s']==3 and n['o']==t['o'] and 'w' not in n and not g.locator('[data-a=keus]').count() and 'blijven staan' in g.inner_text('#meld'),'nieuw niveau, onderwerpen blijven');smal('nieuw niveau');g.screenshot(path='/tmp/tr-oef.png')
  # zonder trainerstand komt het niveau per onderwerp uit de bewaarde antwoorden; met te weinig antwoorden staat het apart
  X=OW['sa/niemeijer'];kn=lambda *a:{x:int(i<gd) for m,n_,gd in a for i,x in enumerate([y for y,z in zip(X['v'],X['n']) if int(z)==m][:n_])};mx=int(max(X['n']))
  for a,wil in(([(1,2,2)],'Wel geoefend'),([(1,3,3)],'Gevorderd' if mx>1 else 'Basis'),([(1,4,2)],'Basis'),([(1,4,4),(2,4,2)],'Gevorderd'),([(1,2,0)],'Basis'),([(mx,5,5)],'Beheerst')):
    q=kn(*a);begin({'biedboek-vragen':q,'biedboek-trainer':{'s':3,'o':{}}});g.click('[data-a=trainer]');g.evaluate("document.querySelectorAll('details').forEach(d=>d.open=true)")
    waar=g.evaluate("n=>{const l=[...document.querySelectorAll('main li')].find(x=>x.textContent.startsWith(n)),u=l.parentElement;let e=u.previousElementSibling||u.parentElement;if(e.tagName==='P')e=e.previousElementSibling;return e.textContent}",X['naam']);eis(waar.startswith(wil),('uit antwoorden',a,wil,waar[:60]));eis(ls('biedboek-vragen')==q and st()=={'s':3,'o':{}},'niets overschreven');smal('uit antwoorden')
  begin({'biedboek-trainer':{'s':3,'o':{}},'biedboek-biedingen':{'2♣':5}});g.click('[data-a=trainer]');eis('Wel geoefend, nog te weinig voor een niveau (1)' in g.inner_text('main') and f'Nog niet aan de beurt geweest ({len(OW)-1})' in g.inner_text('main'),'hele bieding is geoefend')
  # ervaren: moeilijk en uit alle trappen
  begin();start(3);r=[]
  for i in range(4):
    if i: g.click('[data-a=weer]')
    r+=ronde(lambda i:True)
  eis(all(len(x[0])!=1 or max(x[1],x[3])>=int(max(OW[x[0][0]]['n'])) for x in r),'ervaren krijgt het hoogste niveau');eis({OW[o]['trap'] for x in r for o in x[0]}=={1,2,3},'alle trappen')
  # eerdere voortgang telt mee bij het begin, en fouten in een andere oefening ook
  w=OW['sa/stayman'];begin({'biedboek-vragen':{x:1 for x in w['v'][:12]},'biedboek-trainer':{'s':1,'o':{}}})
  rij_(g,1);g.click('[data-a=vb][data-k=stayman]')
  while g.locator('[data-a=keus]').count(): g.locator('[data-a=keus]').first.click();g.click('[data-a=volg]')
  eis('sa/stayman' in st()['o'],'andere oefening telt mee')
  # beheerst na vijf keer goed op het hoogste niveau; onderwerp met één fout komt eerst terug
  begin({'biedboek-trainer':{'s':1,'o':{'slem/azen':{'n':1,'r':4},'slem/rkc':{'n':1,'r':-1}}},'biedboek-fout':[OW['slem/rkc']['v'][0],OW['slem/azen']['v'][0]]});g.click('[data-a=vb][data-k="t:"]');r=ronde(lambda i:True);eis(st()['o']['slem/azen'].get('b')==1,('beheerst',st()));eis('dit beheers je nu' in g.inner_text('main'),'melding beheerst');eis(sum('slem/rkc' in x[0] for x in r)>=1,'eerdere fout komt aan bod')
  # wat fout ging, komt niet in dezelfde ronde terug, ook niet als andere hand met dezelfde afspraak, en pas na twintig andere vragen
  begin();start(2);r=ronde(lambda i:i not in(0,3));mis=[r[i][2] for i in(0,3) if r[i][0]];af=lambda x:Q[x].get('na') and (Q[x]['na'],Q[x]['bod'])
  eis(len({x[2] for x in r})==10 and not any(af(x[2]) in[af(m) for m in mis if af(m)] for x in r if x[0] and x[2] not in mis),('zelfde ronde',mis));eis(set(mis)<=set(ls('biedboek-fout')),('lijst',mis,ls('biedboek-fout')))
  for i in range(4):
    g.click('[data-a=weer]');r2={x[2] for x in ronde(lambda i:True)};eis(i or not set(mis)&r2,('volgende ronde',mis))
  eis(not set(mis)&set(ls('biedboek-fout')),('lijst leeg',ls('biedboek-fout')))
  # afwisseling: zonder fouten elk onderwerp en elk soort biedverloop één keer, en niets uit de vorige ronde
  vouw=lambda t:re.sub('[♥♠]','M',re.sub('[♣♦]','L',t));vl=lambda x:vouw(Q[x[2]]['na'] or Q[x[2]].get('vl') or Q[x[2]].get('kop') or 'open')  # zoals verloop() in app.js
  begin();start(2);vorig=set();dub=0;goedv=set()
  for i in range(6):
    if i and i!=3: g.click('[data-a=weer]')
    if i==3: g.reload();g.wait_for_selector('.tegel');g.wait_for_timeout(300);g.click('#tab2');g.click('[data-a=vb][data-k="t:"]')
    terug_={o for k in ls('biedboek-fout') for o in OW if k in OW[o]['v']};r=[x for x in ronde(lambda i:True) if x[0]];eis(not goedv&{x[2] for x in r},'goede vraag komt terug');goedv|={x[2] for x in r};nu={x[0][0] for x in r};eis(len(nu)>=8,('verschillende onderwerpen',len(nu)));eis(len(nu&vorig-terug_)<=2,  # onderwerpen binnen SA delen soms een vraag
     ('uit de vorige ronde',nu&vorig));dub+=len(r)-len({vl(x) for x in r});vorig=nu
    eis(max(collections.Counter(x[0][0].split('/')[0] for x in r).values())<=3,'te veel uit een thema')
  eis(dub<=6,('zelfde biedverloop',dub))
  # uitkomen en signaleren: nergens te oefenen, wel bij Afspraken
  eis(not any('uitkomst'==b['id'] for b in B),'bundel uitkomst');g.click('[data-a=klaar]');rij_(g,1);eis(not g.locator('[data-a=vb][data-k=uitkomst]').count() and g.locator('.zelfin [data-a=vb]').count()>20,'conventie uitkomst')
  g.click('#tab0');g.click('[data-a=conv][data-k=uitkomst]');eis(g.locator('.deel [data-a=cd]').count()==2  and g.locator('main .rij').count()>3,'uitleg blijft')
  # indeling van Oefenen: trainer met uitklapbare keuzes eerst, dan zelf oefenen, met door elkaar vooraan en alles ingeklapt
  begin();k=g.locator('main h2').all_inner_texts();eis([x[:12] for x in k]==[x[:12] for x in('Wat ga je oefenen?','Trainen op jouw niveau','Zelf oefenen')],('volgorde',k))
  eis(g.locator('.zelf>button b').all_inner_texts()==['Door elkaar','Per thema','Per conventie','Per biedverloop','Hele bieding met partner','Expert'] and not g.locator('.zelfin,details[open]').count() and g.locator('[data-a=vb][data-k=""]').count()==1,'door elkaar vooraan')
  rij_(g,2);g.click('main [data-a=tab][data-k="1"]');eis(g.locator('#tab1[aria-pressed=true]').count()==1,'naar biedverloop')
  # aantal vragen: geldt overal, blijft bewaard, en ook met weinig onderwerpen niet twee keer achter elkaar hetzelfde
  begin()
  for n in(5,20,30):
    g.reload();g.wait_for_selector('.tegel');g.wait_for_timeout(200);g.click('#tab2')
    keuze_(g,'aantal',n);g.reload();g.wait_for_selector('.tegel');g.wait_for_timeout(200);g.click('#tab2');eis(g.input_value('#kiesn')==str(n),('onthouden',n))
    for tb,klik in(('',['[data-a=vb][data-k="t:"]']),('zij',['[data-a=vb][data-k="t:"]']),('',['[data-a=vb][data-k=""]']),('',['[data-a=od][data-k="0"]','[data-a=vb][data-k="b:sa"]']),('',['[data-a=od][data-k="1"]','[data-a=vb][data-k=stayman]'])):
      if not g.locator('#kiestb').count(): g.click('#tab2')
      if not g.locator('#kiestb').count(): g.click('#tab2')
      keuze_(g,'tkeus',tb);smal('oefenen')
      if not ls('biedboek-trainer'): g.select_option('#kiesniv','1')
      for x in klik: rij_(g,x[-3]) if 'a=od' in x else g.locator(x).first.click()
      m=0;ks=[];ow=[]
      while g.locator('[data-a=keus]').count():
        v=ls('biedboek-vragen');g.locator('[data-a=keus]').first.click();na=ls('biedboek-vragen');ks+=[x for x in na if x not in v];ow.append(g.locator('.onderw').inner_text() if g.locator('.onderw').count() else str(m));g.click('[data-a=volg]');m+=1
      eis(g.locator('[data-a=deel]').count()==1,('delen na de ronde',klik));eis(m==n,('aantal',n,tb,klik,m));eis('t:' not in klik[0] or sum(a==b for a,b in zip(ow,ow[1:]))<=1,('achter elkaar',n,tb,ow));eis(g.locator('main h2').first.inner_text().endswith(f'van de {n} goed'),'score')
  # stoppen halverwege: de gemaakte vragen tellen mee
  begin({'biedboek-trainer':{'s':1,'o':{}}});g.click('[data-a=vb][data-k="t:"]')
  for i in range(3): g.locator('[data-a=keus]').first.click();g.click('[data-a=volg]') if i<2 else None
  g.click('[data-a=klaar]');eis(len(ls('biedboek-vragen'))==3 and st()['o'],'stoppen telt mee')
  # door elkaar, thema, conventie en biedverloop tellen mee voor de trainer
  for naam,klik in(('door elkaar',['[data-a=vb][data-k=""]']),('thema',['[data-a=od][data-k="0"]','[data-a=vb][data-k="b:hoog"]']),('conventie',['[data-a=od][data-k="1"]','[data-a=vb][data-k=walsh]']),('biedverloop',['[data-a=od][data-k="2"]','[data-a=oefsit][data-k="1SA"]'])):
    begin({'biedboek-trainer':{'s':1,'o':{}}})
    for x in klik: rij_(g,x[-3]) if 'a=od' in x else g.locator(x).first.click()
    while g.locator('[data-a=keus]').count(): g.locator('[data-a=keus]').first.click();g.click('[data-a=volg]')
    eis(st()['o'],(naam,'telt niet mee'))
  # instelling tussenbiedingen, uitleg en terug, wissen
  begin({'biedboek-trainer':{'s':1,'o':{}},'biedboek-tussenbod':'met'} );g.evaluate("localStorage.setItem('biedboek-tussenbod','met')");g.reload();g.wait_for_selector('.tegel');g.click('#tab2');g.click('[data-a=vb][data-k="t:"]');eis('Met tussenbod' in g.inner_text('main'),'met tussenbod');r=ronde(lambda i:i%2==0);g.click('[data-a=weer]')
  g.locator('[data-a=keus]').first.click();t=g.inner_text('main');g.locator('main [data-a=conv],main [data-a=ga]').first.click();g.locator('.terug').first.click();eis(g.inner_text('main')==t,'terug naar dezelfde vraag');g.click('[data-a=volg]');g.click('[data-a=klaar]')
  g.click('#tab5');g.click('[data-a=wis]');g.click('[data-a=wisja]');eis(st()=={},'wissen')
  # vormgeving op telefoon
  g.set_viewport_size({'width':390,'height':800});begin();g.screenshot(path='/tmp/tr-start.png',full_page=False);g.select_option('#kiesniv','2');g.screenshot(path='/tmp/tr-kies.png',full_page=True)
finally: srv.kill()
print('klaar, fouten:',len(fout));sys.exit(bool(fout))
