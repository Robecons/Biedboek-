# Draai vanuit de map bron, na maak.sh: de blauwe balk blijft staan bij het scrollen. Met een map erachter maakt de test ook schermafbeeldingen.
import subprocess,sys,time
from playwright.sync_api import sync_playwright as P
NAAM="try{localStorage.getItem('biedboek-bijnaam')||localStorage.setItem('biedboek-bijnaam','Test')}catch{}"
srv=subprocess.Popen(['python3','-m','http.server','8171','-d','..'],stdout=-3,stderr=-3);time.sleep(1)
try:
 with P() as p:
  b=p.chromium.launch();E=[]
  for w,h in((360,640),(390,844),(740,360),(1200,800)):
    g=b.new_context(viewport={'width':w,'height':h},service_workers='block').new_page();g.add_init_script(NAAM);g.add_init_script("window.TOEGANG_STEL={project:'x',sleutel:'x',url:'https://opslag.test'}");g.on('pageerror',lambda e:E.append(str(e)));g.route('https://opslag.test/**',lambda r:r.abort());g.goto('http://localhost:8171/#ik=1.1.'+'g'*43+'.UnVpdA.S2xhdmVy.e');g.wait_for_selector('.tegel')
    vak=lambda s:g.locator(s).first.evaluate('e=>{const r=e.getBoundingClientRect();return[r.top,r.bottom]}')
    ga=lambda k:g.evaluate("k=>{const x=document.createElement('button');x.dataset.a='ga';x.dataset.k=k;document.body.append(x);x.click();x.remove()}",k)
    def omlaag(naam,y=500):
      g.evaluate("document.querySelector('#app').style.minHeight='3000px';");g.evaluate('y=>scrollTo(0,y)',y);g.wait_for_timeout(80);assert g.evaluate('scrollY')==y
      t,o=vak('header');assert (t==0 if h>500 and not(w<700 and g.locator('.strook,.indbalk').count()) else t<0) and o>50,(w,naam,'balk weg',t,o)
      a=vak('#tab1');assert a[0]>=0 and a[1]<=o,(w,naam,'knoppen weg',a)
      assert g.evaluate("(()=>{const r=document.querySelector('#tab1').getBoundingClientRect();return document.elementFromPoint(r.x+r.width/2,r.y+r.height/2).id})()")=='tab1',(w,naam,'iets over de knoppen')
      assert g.evaluate('document.documentElement.scrollWidth<=innerWidth'),(w,naam,'te breed')
      if len(sys.argv)>1: g.screenshot(path=f'{sys.argv[1]}/{w}-{naam}.png')
      return o
    omlaag('afspraken');g.click('#tab1');assert g.evaluate('scrollY')==0
    # een tweede balk sluit er precies onder aan
    ga('1♥ > 2♣');o=omlaag('bod');assert abs(vak('.strook')[0]-o)<1.5,(w,'strook',vak('.strook'),o)
    g.click('#tab2');g.locator('[data-a=vb][data-k=""]').first.click();omlaag('vraag');ga('1SA');o=omlaag('uitleg');assert abs(vak('.oefbalk')[0]-o)<1.5,(w,'oefbalk')
    # Meer opent ook halverwege de pagina, en het laatste punt is te bereiken
    g.click('#tab0')
    if h>500: omlaag('x')
    g.click('#meer');l=vak('.lijstje');assert l[1]<=h,(w,'menu te lang',l);g.locator('.lijstje>*').last.scroll_into_view_if_needed();g.wait_for_timeout(50);n=vak('.lijstje>:last-child');assert n[1]<=h,(w,'laatste punt',n)
    if len(sys.argv)>1: g.screenshot(path=f'{sys.argv[1]}/{w}-meer.png')
    # Indeling: een ander niveau kiezen begint bovenaan de lijst, onder de balken
    assert g.locator('#tab6').count()
    g.click('#tab6');o=omlaag('indeling',1200);assert abs(vak('.indbalk')[0]-o)<1.5,(w,'indbalk',vak('.indbalk'),o)
    g.evaluate('scrollTo(0,1500)');g.locator('[data-a=indtab]').nth(1).click();g.wait_for_timeout(80);assert g.evaluate('scrollY')<1000,(w,'lijst niet bovenaan',g.evaluate('scrollY'));assert g.locator('.indbalk+p').evaluate('e=>e.getBoundingClientRect().top')>=vak('.indbalk')[1]-1
    print(w,h,'balk',o)
  assert not E,E;print('goed')
finally: srv.kill()
