# Draai vanuit de map bron: bewerkknoppen in de Claude-versie, alleen voor wie mag bewerken
import subprocess,time
from playwright.sync_api import sync_playwright as P
NAAM="try{localStorage.getItem('biedboek-bijnaam')||localStorage.setItem('biedboek-bijnaam','Test')}catch{}"   # anders vraagt de app eerst de naam
srv=subprocess.Popen(['python3','-m','http.server','8131'],stdout=-3,stderr=-3);time.sleep(1)
MOCK='''(()=>{const db={doc:()=>({set:async()=>{},delete:async()=>{}}),collection:()=>({onSnapshot:f=>f({docs:[]})})};window.claude={use:async n=>n==='user'?USER:DB}})()'''
try:
 with P() as p:
  b=p.chromium.launch()
  for naam,user,db,ja in(('beheerder','{canEdit:async()=>true}','db',True),('bezoeker','{canEdit:async()=>false}','db',False),('rechten onbekend','null','db',True),('niet ingelogd','null','null',False)):
    g=b.new_page();E=[];g.add_init_script(NAAM);g.on('pageerror',lambda e:E.append(str(e)));g.add_init_script(MOCK.replace('USER',user).replace('DB',db));g.goto('http://localhost:8131/');g.wait_for_selector('.tegel');g.wait_for_timeout(400)
    klik=lambda a,k:g.evaluate("([a,k])=>{const x=document.createElement('button');x.dataset.a=a;x.dataset.k=k;document.body.append(x);x.click();x.remove()}",[a,k])
    for a,k,knop in(('ga','1SA > 2♣','bewerk'),('ga','1SA > 2♣','nieuw'),('ga','1SA > 2♣','ka'),('tab','1','nieuw'),('tab','3','kies')):klik(a,k);assert (g.locator(f'[data-a={knop}]').count()>0)==ja,(naam,knop)
    klik('conv','stayman');klik('cd','1');assert (g.locator('[data-a=vbnieuw]').count()>0)==ja,naam
    klik('ga','1SA > 2♣');assert g.locator('[data-a=fout]').count(),naam   # melden kan altijd
    assert not E,E;print(naam,'goed')
finally:srv.kill()
