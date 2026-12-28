# Draai vanuit de map bron, na maak.sh: een update van de app laat antwoorden, niveaus en telling staan. Zie LEESMIJ.md, "Een update zet niets op nul".
import json,subprocess,time
from playwright.sync_api import sync_playwright as P
U='http://localhost:8154/';srv=subprocess.Popen(['python3','-m','http.server','8154','-d','..'],stdout=-3,stderr=-3);time.sleep(1);fout=[]
def eis(ok,t):
  if not ok: fout.append(t);print('FOUT',t)
OW={b['id']+'/'+o['id']:o for b in json.load(open('bundels.json'))['bundels'] for o in b['ow']};V=OW['sa/niemeijer']['v']+OW['sa/jacoby']['v']
# Standen zoals eerdere versies ze opsloegen. Niet aanpassen om de test te laten slagen; bij een nieuwe vorm een stand toevoegen.
O={'sa/niemeijer':{'n':2,'r':1},'sa/jacoby':{'n':1,'r':-1,'t':1798460000},'slem/azen':{'n':1,'r':0,'b':1}}
BASIS={'biedboek-vragen':{k:int(i%5>0) for i,k in enumerate(V)},'biedboek-gemengd':{k:i%6 for i,k in enumerate(V[:20])},'biedboek-biedingen':{'2♣':5,'2♦':4},'biedboek-gespeeld':{'n':7,'goed':5},'biedboek-recent':[]}
ST=[('voor PR 67',{'s':2,'o':O},'Gevorderd'),('voor PR 67, met persoonlijke link',{'s':3,'o':O,'st':1798463411},'Expert'),('niveau dat een onderwerp niet meer heeft',{'s':3,'o':{**O,'sa/jacoby':{'n':3,'r':2},'sa/niemeijer':{'n':3,'r':-1}}},'Expert'),('PR 67, met telling',{'s':2,'o':O,'w':{'2':'1101','3':'11'},'van':1,'nt':1798466700,'wt':1798466800},'Gevorderd')]
try:
 with P() as p:
  g=p.chromium.launch().new_context(viewport={'width':390,'height':780},service_workers='block').new_page();g.on('pageerror',lambda e:eis(False,'JS '+str(e)))
  for naam,t,niv in ST:
    S={**BASIS,'biedboek-trainer':t};g.goto(U);g.evaluate("x=>{localStorage.clear();localStorage.setItem('biedboek-bijnaam','Test');for(const k in x)localStorage.setItem(k,JSON.stringify(x[k]))}",S)
    zelfde=lambda w:[eis(json.loads(g.evaluate('k=>localStorage.getItem(k)',k) or 'null')==v,(naam,w,k)) for k,v in S.items()]
    g.reload();g.wait_for_selector('.tegel');g.wait_for_timeout(300);zelfde('openen')
    g.click('#tab5');eis(g.inner_text('#niveau h3')=='Jouw niveau: '+niv,(naam,'Beheersing'));g.click('#tab2');eis(g.locator('#kiesniv option:checked').inner_text().startswith(niv),(naam,'Oefenen'))
    if 'w' in t: g.click('#tab5');eis('2 van de laatste 2 goed' in g.inner_text('#niveau') and '3 van de laatste 4 goed' in g.inner_text('#niveau'),(naam,'telling'));g.click('#tab2')
    g.click('[data-a=trainer]');n=[int(x) for x in g.locator('.tel b').all_inner_texts()];eis(sum(n)>=2 and g.inner_text('main').count('Beheerst: 1')==1,(naam,'per onderwerp',n));zelfde('bekijken')
finally: srv.kill()
print('fout:',len(fout));raise SystemExit(bool(fout))
