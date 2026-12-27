# Draai vanuit de map bron, met: python3 -m http.server 8123 &
import json
from playwright.sync_api import sync_playwright as P
NAAM="try{localStorage.getItem('biedboek-bijnaam')||localStorage.setItem('biedboek-bijnaam','Test')}catch{}"   # anders vraagt de app eerst de naam
MOCK='''(()=>{const m=new Map(),L={};const fire=()=>Object.entries(L).forEach(([c,f])=>f({docs:[...m].filter(([k])=>k.startsWith(c+'/')).map(([k,d])=>({id:k.split('/')[1],data:()=>d}))}));
window.claude={use:async()=>({doc:p=>({set:async d=>{m.set(p,JSON.parse(JSON.stringify(d)));fire()},delete:async()=>{m.delete(p);fire()}}),collection:c=>({onSnapshot:f=>{L[c]=f;fire()}})})}})()'''
O=json.load(open('open.json'));B=json.load(open('biedsysteem.json'));K={(r['na']+' > ' if r['na'] else '')+r['bod']:r for r in B if r['bod']}
live=[{'id':k.split('/')[1],'data':v} for k,v in json.load(open('../keuzes.json'))['docs'].items()]
print('eigen keuzes',len(live))
with P() as p:
  b=p.chromium.launch();g=b.new_page(viewport={'width':390,'height':844});g.add_init_script(NAAM);g.on('pageerror',lambda e:print('ERR',e));g.add_init_script(MOCK+";window.LIVE="+json.dumps([(x['id'],x['data']) for x in live]))
  G=lambda k:g.evaluate("k=>{const x=document.createElement('button');x.dataset.a='ga';x.dataset.k=k;document.body.append(x);x.click();x.remove()}",k)
  W=lambda n:(g.evaluate('document.documentElement.scrollWidth')>390) and print('BREED',n)
  g.goto('http://localhost:8123/');g.wait_for_selector('.tegel');g.wait_for_timeout(300)
  g.evaluate("async()=>{const d=await claude.use('db');for(const[i,x]of LIVE)await d.doc('bids/'+i).set(x)}");g.wait_for_timeout(100)
  g.click('#meer');g.click('#tab3');print(g.inner_text('.tel').replace('\n',' '));pass;W('open')
  for k,n in(('1SA > 2♣',1),('1♥ > 2♣',2),('(1♣) > dbl',3)): G(k);pass;W(k)
  bad=0
  weg={s['k'] for x in live for s in x['data'].get('sets') or [] if s.get('set',{}).get('weg')}   # vervallen biedingen hebben geen eigen scherm
  for k in [k for k in K if not any(k==w or k.startswith(w+' > ') for w in weg)][::3]:
    G(k);t=g.inner_text('main')
    if 'undefined' in t or 'Nog niet vastgesteld' in t or not g.locator('.kern').count(): bad+=1;print('MIS',k) if bad<6 else 0
    W(k)
  print('mis',bad)
  for o in O:
    g.click('#meer');g.click('#tab3')
    if not g.locator(f'#p-{o["id"]}').count(): continue
    for i in (1,0):
      g.click('#meer');g.click('#tab3');g.click(f'[data-a=kies][data-k="{o["id"]}"][data-n="{i}"]');g.wait_for_timeout(30)
      for s in o['keuzes'][i]['sets'][:3]:
        G(s['k'])
        if 'undefined' in g.inner_text('main'): print('MIS2',o['id'],s['k'])
      if i: g.click('#meer');g.click('#tab4');g.locator('[data-a=terugb]').first.click();g.wait_for_timeout(30)
  g.click('#meer');g.click('#tab3');print(g.inner_text('.tel').replace('\n',' '))
  g.click('#tab0');ids=g.evaluate("[...document.querySelectorAll('.tegel')].map(x=>x.dataset.k)")
  for i in ids:
    g.click(f'[data-a=conv][data-k="{i}"]');W(i)
    if i=='uitkomst': assert not g.locator('[data-a=cd][data-k="2"]').count();g.locator('[data-a=conv][data-k=""]').click();continue   # uitkomen en signaleren wordt niet geoefend
    g.locator('[data-a=cd][data-k="2"]').click();g.locator('[data-a=vb]').first.click();n=0
    while g.locator('[data-a=keus]').count(): g.locator('[data-a=keus]').first.click();n+=1;g.click('[data-a=volg]')
    if n!=10: print('AANTAL',i,n)
    g.locator('[data-a=klaar]').click();g.locator('[data-a=conv][data-k=""]').click()
