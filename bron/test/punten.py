# Draai vanuit de map bron, na maak.sh: onder elke hand staan meteen de gewone punten, zonder herwaardering. Met een map erachter ook schermafbeeldingen.
import json,re,subprocess,time,sys
from playwright.sync_api import sync_playwright as P
NAAM="try{localStorage.getItem('biedboek-bijnaam')||localStorage.setItem('biedboek-bijnaam','Test')}catch{}"
U='http://localhost:8133/';FOTO=sys.argv[1] if len(sys.argv)>1 else ''
srv=subprocess.Popen(['python3','-m','http.server','8133','-d','..'],stdout=-3,stderr=-3);time.sleep(1)
LEES="()=>[...document.querySelectorAll('.hand')].map(h=>[h.textContent,h.nextElementSibling?.matches('.hpt')?h.nextElementSibling.textContent:'',!!h.closest('.tafel'),h.parentElement.textContent])"
def kijk(g,minst=1):
  L=g.evaluate(LEES);assert len(L)>=minst,L
  for h,t,tafel,om in L:
    n=sum({'A':4,'H':3,'V':2,'B':1}.get(k,0) for k in h)
    if tafel: assert not t and f'{n} pt.' in om,(h,t,om)
    else: assert t==f"{n} {'punt' if n==1 else 'punten'}",(h,t)
  assert g.evaluate('document.documentElement.scrollWidth<=innerWidth'),'te breed'
  return len(L)
try:
 with P() as p:
  b=p.chromium.launch();E=[];tot=0
  g=b.new_context(viewport={'width':360,'height':780},device_scale_factor=2 if FOTO else 1,service_workers='block').new_page();g.add_init_script(NAAM);g.on('pageerror',lambda e:E.append(str(e)))
  foto=lambda n:FOTO and g.screenshot(path=f'{FOTO}/{n}.png')
  def oefenen(): g.goto(U);g.wait_for_selector('.tegel');g.click('#tab2');g.wait_for_selector('.zelf')
  # gewone vragen: voor en na het antwoord
  oefenen();g.locator('.zelf [data-a=vb][data-k=""]').first.click()
  for i in range(8):
    if not g.locator('[data-a=keus]').count(): break
    if g.locator('.hand').count(): tot+=kijk(g)
    if not i: foto('vraag')
    g.locator('[data-a=keus]').first.click()
    if g.locator('.hand').count(): kijk(g)
    g.click('[data-a=volg]')
  assert tot>=5,tot
  # Expert: de punten staan er maar een keer
  oefenen();g.click('[data-a=od][data-k="5"]');g.click('[data-a=exp][data-k=kies]');kijk(g);assert len(re.findall(r'\d+ punten',g.inner_text('main')))==1
  # hele bieding: de eigen hand tijdens het bieden, daarna alle vier met de punten bij de naam
  oefenen();g.click('[data-a=od][data-k="4"]');g.click('#spelform button');kijk(g);foto('spel')
  for _ in range(12):
    if g.locator('.tafel').count(): break
    g.click('[data-a=bied][data-k=pas]')
  assert kijk(g,4)==4
  # voorbeeldhanden bij een conventie
  g.goto(U);g.wait_for_selector('.tegel');g.click('#tab0');g.locator('[data-a=conv]').first.click();g.locator('[data-a=cd][data-k="1"]').click();print('voorbeeldhanden',kijk(g,2));foto('voorbeeld')
  assert not E,E;print('punten goed bij',tot,'vragen')
finally: srv.kill()
