# Wie krijgt welke systeemkaart? Draai vanuit bron, na maak.sh. Werkt op een kopie met een verzonnen geheim en verzonnen spelers.
import base64,io,os,shutil,subprocess,sys,tempfile,time
sys.path.insert(0,'.')
import kaart
from docx import Document
from pypdf import PdfReader
from playwright.sync_api import sync_playwright as P
G='geheimgeheimgeheimgeheimgeheimgeheimgeheim1';n64=lambda t:base64.urlsafe_b64encode(t.encode()).decode().rstrip('=');fout=[]
U='http://localhost:8131/';link=lambda g:f'{U}#ik=1.1.{g}.{n64("Ruit")}.{n64("Klaver")}.e'
def eis(ok,t):
  if not ok: fout.append(t);print('FOUT',t)
def tekst(x,b): return ''.join(p.extract_text() for p in PdfReader(io.BytesIO(b)).pages) if x=='pdf' else ' '.join(c.text for t in Document(io.BytesIO(b)).tables for r in t.rows for c in r.cells)
d=tempfile.mkdtemp();W=d+'/app';shutil.copytree('..',W,ignore=shutil.ignore_patterns('.git','bron'))
for x,b in kaart.maak('proef',[('1234567','Test Ruitenaas')],'Club').items(): open(f'{W}/systeemkaart.{x}.slot','wb').write(kaart.op_slot(G,x,b))
srv=subprocess.Popen(['python3','-m','http.server','8131','-d',W],stdout=-3,stderr=-3);time.sleep(1)
def kijk(g,vol,wie):
  g.wait_for_function('navigator.serviceWorker.controller');g.wait_for_timeout(1500)
  for x in('pdf','docx'):
    b=bytes(g.evaluate("async f=>[...new Uint8Array(await(await fetch(f)).arrayBuffer())]",'systeemkaart.'+x));eis(('Ruitenaas' in tekst(x,b))==vol,(wie,x))
try:
 with P() as p:
  b=p.chromium.launch()
  def nieuw():
    c=b.new_context(accept_downloads=True);c.add_init_script("try{localStorage.getItem('biedboek-bijnaam')||localStorage.setItem('biedboek-bijnaam','Test')}catch{};window.TOEGANG_STEL={project:'demo',sleutel:'x',url:'https://opslag.test'}")
    c.route('https://opslag.test/**',lambda r:r.fulfill(status=404,body='{}',headers={'Access-Control-Allow-Origin':'*'}));return c.new_page()
  g=nieuw();g.goto(U);kijk(g,False,'zonder link');eis('leeg' in g.inner_text('#kaartst'),'regel zonder link')
  g=nieuw();g.goto(link('x'*43));kijk(g,False,'verkeerd geheim');eis('gaat niet open' in g.inner_text('#kaartst'),'regel verkeerd geheim')
  g=nieuw();g.goto(link(G));kijk(g,True,'met link')
  dl=[];g.context.on('page',lambda q:q.on('download',lambda x:dl.append(x)));g.on('download',lambda x:dl.append(x))
  eis('met jullie namen' in g.inner_text('#kaartst'),'regel onder de knoppen met link')
  g.evaluate("caches.delete('kaart-eigen')")   # de knop moet het ook zonder sw.js en cache doen, zoals op Android
  g.click('#meer')
  for waar in('.pdf','.lijstje'):
    for x in('pdf','docx'):
      dl.clear();g.locator(f'{waar} a[href$="systeemkaart.{x}"]').click();g.wait_for_timeout(1500)   # echt tikken op de knop
      eis(len(dl)==1 and dl[0].suggested_filename=='Systeemkaart met namen.'+x and 'Ruitenaas' in tekst(x,open(dl[0].path(),'rb').read()),('knop',waar,x,len(dl)))
  g.reload();g.wait_for_timeout(1500)
  g.click('#tab2');g.evaluate("location.hash='kaart=pdf'");g.wait_for_timeout(500);eis(g.locator('#kaartst').count()==1 and not g.evaluate('location.hash'),'#kaart opent de knoppen')
  g.context.set_offline(True);kijk(g,True,'zonder internet');g.context.set_offline(False)
  g.evaluate('TOEGANG.stop()');g.wait_for_timeout(1500);kijk(g,False,'na loskoppelen')
finally: srv.kill();shutil.rmtree(d)
print('klaar, fouten:',len(fout));sys.exit(bool(fout))
