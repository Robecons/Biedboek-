"""Maakt biedsysteem.pdf in de hoofdmap: alle biedafspraken als leesbaar en printbaar document.
Bron: biedsysteem.json met de genomen keuzes (keuzes.py) en de uitleg uit conventies.json.
Is de inhoud niet veranderd, dan blijft de bestaande pdf staan. Forceren: python3 pdf.py -f"""
import json,re,html,base64,hashlib,io,os,sys
from datetime import datetime
from zoneinfo import ZoneInfo
from keuzes import stelsel
UIT='../biedsysteem.pdf'
S=stelsel();basis=json.load(open('biedsysteem.json'));C=json.load(open('conventies.json'))
sl=lambda r:(r['na']+' > ' if r['na'] else '')+r['bod']
opp=lambda b:b.startswith('(') or b.startswith('pas-pas')
def rang(b):
  m=re.match(r'\(?([1-7])(♣|♦|♥|♠|SA)',b)
  return int(m[1])*5+['♣','♦','♥','♠','SA'].index(m[2]) if m else 0 if re.match(r'pas|r?dbl',b) else 99

# Boom in dezelfde volgorde als de app: toegevoegde biedingen op hun plek tussen de andere
kind,noot={},{}
oud={sl(r) for r in basis if r['bod']}
for r in basis:
  if not r['bod']: noot.setdefault(r['na'],[]).append(S.get(r['na']+' > #',r))
for k,r in S.items():
  if r['bod']=='#': continue
  l=kind.setdefault(r['na'],[])
  i=next((i for i,x in enumerate(l) if k not in oud and opp(x['bod'])==opp(r['bod']) and rang(x['bod'])>rang(r['bod'])),len(l))
  l.insert(i,r)
groep=lambda g:[r for r in kind[''] if r.get('groep')==g]
K=lambda k:kind.get(k,[])
N=lambda k:[n['tekst'] for n in noot.get(k,[]) if n['tekst'].strip()]

def kl(s):
  s=re.sub(r'\n*^• (.*)$\n?',r'<span class="bul">\1</span>',html.escape(s,quote=False),flags=re.M).replace('\n','<br>')
  s=re.sub(r'(\d\+?|\d/\d\+?) (krt\.|pt\.)','\\1\u00a0\\2',s)
  s=re.sub('(krt\\.) ([♣♦♥♠])','\\1\u00a0\\2',s)
  s=re.sub(r'[\d½]+(?:[-/][\d½]+)+\+?(?:\u00a0(?:pt|krt)\.)?',r'<span class="nb">\g<0></span>',s)
  return re.sub('[♣♦♥♠]',lambda m:f'<b class="s{"♣♦♥♠".index(m[0])}">{m[0]}</b>',s)
toon=lambda k:k.replace(' > ',' – ').replace('pas-pas-(dbl)','pas – pas – (dbl)')
def kracht(r):
  if 'pt' in r.get('aan',[]) or not r['pt']: return ''   # "ongewijzigd" en "geen extra informatie" zijn vulling voor de app
  return r['pt']+(' pt.' if re.search(r'[\d+]$',r['pt']) and r.get('groep')!='Slem en overig' else '')
def dubbel(v,t):
  """staat de verdeling al letterlijk in de tekst?"""
  v=v.strip()
  if v.rstrip('.') and v.rstrip('.').lower() in t.lower(): return True
  m=re.fullmatch(r'(Precies |Minstens )?(\d)(\+?) krt\. ([♣♦♥♠])(?: en (\d)(\+?) krt\. ([♣♦♥♠]))?\.',v)
  if not m: return False
  def in_(n,plus,s):
    if m[1]=='Precies ' and 'precies' not in t.lower(): return False
    if plus or m[1]=='Minstens ': return f'{n}+ krt. {s}' in t or f'minstens {n} krt. {s}' in t.lower()
    return f'{n} krt. {s}' in t
  return in_(m[2],m[3],m[4]) and (not m[5] or in_(m[5],m[6],m[7]))
def tekst(r):
  t=r['tekst'].replace(' Tik voor de mogelijke handen.','')
  x=[kl(t)] if t else []
  v=r.get('verd') or ''
  if v and not dubbel(v,t): x.append(kl(v))
  for veld in('vw','uitz'):
    if r.get(veld) and r[veld] not in t: x.append(kl(r[veld]))
  f=r.get('forcing')
  if f in('Eén ronde forcing','Mancheforcing') and not re.search('forcing|verplicht',t,re.I):
    x.append(f'<i>{f}{"*" if "forcing" in r.get("aan",[]) else ""}.</i>')
  return ' '.join(x)
def kaart(b): return f'<span class="bod{" zij" if opp(b) else ""}{" lang" if len(b)>7 else ""}">{kl(b.replace("pas-pas-(dbl)","pas – pas – (dbl)"))}</span>'
def blz(a): return f'<span class="blz">{PAG.get(a,"00")}</span>'
def rij(r,naar=''):
  """naar: waar het vervolg op dit bod staat, als dat een eigen kop heeft"""
  p=kracht(r);l=f' <a class="naar" href="#{naar}">blz.\u00a0{blz(naar)}</a>' if naar else ''
  return f'<div class="rij">{kaart(r["bod"])}<div>{f"<b class=pt>{kl(p)}</b> " if p else ""}{tekst(r)}{l}</div></div>'

# Precies gelijke vervolgen staan er een keer in; daarna volgt een verwijzing met bladzijde
gezien,doel={},{}
def sig(k): return json.dumps([N(k),[[r['bod'],kracht(r),tekst(r),sig(sl(r))] for r in K(k)]],ensure_ascii=False)
def aantal(k): return sum(1+aantal(sl(r)) for r in K(k))
def anker(k): return 'k'+hashlib.md5(k.encode()).hexdigest()[:8]
def verwijs(k):
  """html van de verwijzing als dit vervolg al eerder is uitgeschreven, anders None"""
  if aantal(k)<4: return None
  s=sig(k)
  if s in gezien: 
    a=anker(gezien[s]);return f'<p class="zie">Vervolg precies zoals na <a href="#{a}">{kl(toon(gezien[s]))}, blz. {blz(a)}</a>.</p>'
  gezien[s]=k
def noten(k): return ''.join(f'<div class="noot">{kl(t)}</div>' for t in N(k))
def boom(k):
  h=noten(k)
  for r in K(k):
    q=sl(r);h+=rij(r)
    if K(q) or N(q):
      z=verwijs(q);h+=f'<div class="sub" id="{anker(q)}" data-t="{html.escape(kl(toon(q)))}">{z or boom(q)}</div>'
  return h
def beurt(k,g):
  if g=='Slem en overig': return ''
  p=k.split(' > ')
  if 'pas-pas' in p[-1]: return 'openaar biedt'
  n=sum(not opp(b) for b in p)
  return ('partner biedt' if n%2 else 'jij biedt') if g=='Zij openen' else ('partner biedt' if n%2 else 'openaar biedt')
def blok(k,g,kop='h3'):
  z=verwijs(k);b=beurt(k,g)
  return f'<section class="blok" data-t="{html.escape(kl(toon(k)))}"><{kop} id="{anker(k)}">{kl(toon(k))}{f" <small>{b}</small>" if b else ""}</{kop}>{z or boom(k)}</section>'
def opening(r,g,kop='h1',extra=''):
  k=sl(r);l=K(k);wij=[x for x in l if not opp(x['bod'])];zij=[x for x in l if opp(x['bod'])]
  weg=wegwijzer('Zij bieden tussen',[(anker(sl(x)),kl(x['bod'].replace('pas-pas-(dbl)','pas – pas – (dbl)'))) for x in zij]) if kop=='h1' and zij else ''
  p=kracht(r);h=f'<{kop} id="{anker(k)}"{extra}>{kl(TITEL.get(k,k))}</{kop}>{weg}<p class="intro">{f"<b class=pt>{kl(p)}</b> " if p else ""}{tekst(r)}</p>'+noten(k)
  if wij: h+=f'<section class="blok" data-t="{html.escape(kl(TITEL.get(k,k)))}"><h3>{ {"Zij openen":"Jij biedt","Slem en overig":""}.get(g,"Antwoorden van partner")}</h3>'.replace('<h3></h3>','')+''.join(rij(x,anker(sl(x)) if K(sl(x)) or N(sl(x)) else '') for x in wij)+'</section>'
  h+=''.join(blok(sl(x),g) for x in wij if K(sl(x)) or N(sl(x)))
  if zij:
    h+='<h2>'+('Bij een tussenbod' if g!='Wij openen' else 'Zij bieden tussen')+'</h2>'
    for x in zij:
      q=sl(x);t=tekst(x) if x['tekst'] not in('Tegenstander biedt tussen.',) else ''
      h+=f'<section class="blok" data-t="{html.escape(kl(toon(q)))}"><h3 id="{anker(q)}">{kl(toon(q))}{f" <small>{beurt(q,g)}</small>" if K(q) and beurt(q,g) else ""}</h3>'+(f'<p class="intro">{t}</p>' if t else '')+(verwijs(q) or boom(q))+'</section>'
  return h
def wegwijzer(t,l): return f'<p class="weg"><b>{t}:</b> '+' · '.join(f'<a href="#{a}">{s}\u00a0{blz(a)}</a>' for a,s in l)+'</p>'
TITEL={'2♦':'2♦ Multi','(1SA sterk)':'(1SA) sterk','(1SA zwak)':'(1SA) zwak','(2♦ zwak)':'(2♦) zwak','(2♦ Multi)':'(2♦) Multi','4SA (troef)':'4SA bij een troefcontract','4SA (in SA)':'4SA bij een SA-contract','4e kleur':'Vierde kleur','Uitkomst SA':'Uitkomen tegen SA','Uitkomst troef':'Uitkomen tegen een troefcontract'}
DOOR={anker(k) for k in('2♦','2♥','2♠','2SA')}|{'niet'}   # korte hoofdstukken lopen door op dezelfde bladzijde
G=['Wij openen','Zij openen','Slem en overig','Niet spelen']

def document(stand):
  gezien.clear();inh=[];h=''
  def hoofd(id_,titel,html_,sub=()):
    nonlocal h
    inh.append((id_,titel,sub));h+=f'<article data-t="{html.escape(titel)}"{" class=door" if id_ in DOOR else ""}>{html_}</article>'
  W=groep(G[0]);kop=lambda i,t:f'<h1 id="{i}">{t}</h1>'
  hoofd('open','Onze openingen',kop('open','Onze openingen')+noten('')+''.join(rij(r,anker(sl(r)) if K(sl(r)) else '') for r in W)+''.join(blok(sl(r),G[0]) for r in W if K(sl(r)) and rang(r['bod'])>14 and r['bod'] not in('2SA',)))
  for r in W:
    if rang(r['bod'])<=14 and K(sl(r)): hoofd(anker(sl(r)),kl('Opening '+TITEL.get(r['bod'],r['bod'])),opening(r,G[0]).replace('">','">Opening ',1))
  for i,g,t in(('zij',G[1],'Zij openen'),('slem',G[2],'Slem, doublet, uitkomen en signaleren')):
    L=groep(g)
    sub=[(anker(sl(r)),kl(TITEL.get(sl(r),sl(r)))) for r in L]
    hoofd(i,t,kop(i,t)+wegwijzer('Hierin',sub)+''.join('<div class="deel">'+opening(r,g,'h2')+'</div>' for r in L),sub)
  c='';vg='';sub=[('c-'+x['id'],kl(x['naam'])) for x in C]
  for x in C:
    u=x['uitleg'].replace('Hieronder staat alles voor 1♣ - 1♥ - 1SA. ','').replace(' Voorbeeld in ♥; in ♠ werkt het hetzelfde.','')
    if x['groep']!=vg: vg=x['groep'];c+=f'<h2>{kl(vg)}</h2>'
    c+=f'<section class="blok conv" data-t="{html.escape(kl(x["naam"]))}"><h3 id="c-{x["id"]}">{kl(x["naam"])}</h3>'+''.join(f'<p>{kl(p)}</p>' for p in u.split('\n\n'))+'</section>'
  hoofd('conv','Conventies uitgelegd',kop('conv','Conventies uitgelegd')+wegwijzer('Hierin',sub)+c,sub)
  t='Wat we niet spelen'
  hoofd('niet',t,kop('niet',t)+'<p class="intro">Alleen ter informatie. Dit hoort niet bij het systeem.</p>'+''.join('<div class="deel">'+opening(r,'Wij openen','h2')+'</div>' for r in groep(G[3])))
  toc=''.join(f'<a href="#{i}"><span>{t}</span><i></i><b>{blz(i)}</b></a>'+(('<div class="subs">'+' · '.join(f'<a href="#{a}">{s}\u00a0<b>{blz(a)}</b></a>' for a,s in sub)+'</div>') if sub else '') for i,t,sub in inh)
  balk=[('inhoud','Inhoud'),('open','Openingen')]+[(anker(sl(r)),kl(r['bod'])) for r in W if rang(r['bod'])<=14 and K(sl(r))]+[('zij','Zij openen'),('slem','Slem'),('conv','Conventies')]
  font=lambda n,w:f"@font-face{{font-family:{n};font-weight:{w};src:url(data:font/woff2;base64,{base64.b64encode(open(f'../fonts/{n.lower()}-latin-{w}-normal.woff2','rb').read()).decode()}) format('woff2')}}"
  return f'''<!DOCTYPE html><html lang="nl"><head><meta charset="utf-8"><title>Ons Biedboek</title><style>
{''.join(font('Inter',w) for w in(400,500,600))}{''.join(font('Outfit',w) for w in(600,700))}
{CSS.replace('STAND',stand)}</style></head><body data-voet="Ons Biedboek, stand van {stand}">
<div class="voor blad"><h1 class="titel" id="inhoud">Ons Biedboek</h1><p class="onder">Vijfkaart hoog met Multi</p><p class="datum">Alle biedafspraken, stand van {stand}</p>
<div class="leg"><div><b>Punten</b> staan vet voor de betekenis. Krt. is kaart: 5 krt. ♥ is een vijfkaart harten, 5+ krt. is vijf of langer.</div>
<div><b>Haakjes</b> zijn biedingen van de tegenpartij: {kaart('(1♠)')}. Dbl is doublet, rdbl is redoublet.</div>
<div><b>Inspringen</b> betekent: het vervolg op het bod erboven.</div>
<div><b>Sterretje</b> bij forcing: dat stond niet in het oorspronkelijke biedboek en is later aangevuld.</div></div>
<p class="leeg">Klik op een onderdeel, een bod of een bladzijde om erheen te gaan. Staat een situatie er niet in, dan is daar nog geen afspraak over.</p>
<h2>Inhoud</h2><nav>{toc}</nav></div>
<div class="balk">{''.join(f'<a href="#{a}">{t}</a>' for a,t in balk)}</div>
{h}</body></html>'''.replace('5 krt. ♥ is een','5 krt. '+kl('♥')+' is een')
CSS='''@page{size:A4;margin:0}
.blad{width:210mm;height:296.9mm;position:relative;overflow:hidden;break-after:page}.blad:last-child{break-after:auto}
.balk{position:absolute;left:14mm;right:14mm;top:7mm;display:flex;gap:1mm}.balk a{flex:1 1 auto;text-align:center;font:500 8pt/5.6mm Inter,sans-serif;text-decoration:none;color:#123f7a;background:#eaf1fb;border-radius:1mm;padding:0 1mm;white-space:nowrap}
.balk a.hier{background:#123f7a;color:#fff}.balk a.hier b{color:#fff}
.inh{position:absolute;left:14mm;right:14mm;top:17.5mm;bottom:15mm}.voet{position:absolute;left:14mm;right:14mm;bottom:6.5mm;display:flex;justify-content:space-between;font:7.5pt Inter,sans-serif;color:#50607a}.voet b{font-size:9pt}
.kols{display:grid;grid-template-columns:1fr 1fr;gap:8mm;align-items:start}.kol{min-width:0}.meet .kol{width:87mm}.u,.kop,.u .sub{display:flow-root}.u p{margin:.6mm 0 1.4mm}
.kop h1{font-size:21pt;font-weight:700;border-bottom:1.4pt solid #123f7a;padding-bottom:2mm;margin-bottom:3mm}
.weg{margin:0 0 3.5mm;color:#50607a;line-height:1.5}.weg a{text-decoration:none;white-space:nowrap}.weg .blz{font-weight:600}
.verv{font:600 9.5pt/1.2 Outfit,'DejaVu Sans',sans-serif;color:#123f7a;padding:0 0 .8mm;border-bottom:.8pt solid #b9c9e2}.verv small{font:400 8pt Inter,sans-serif;color:#50607a}
.naar{white-space:nowrap;text-decoration:none;font-weight:500;color:#123f7a}.naar::before{content:'› '}
.krap{line-height:1.3}.krap .rij{padding:.45mm 0}
*{box-sizing:border-box}body{margin:0;font:400 9pt/1.38 Inter,'DejaVu Sans',sans-serif;color:#13233d;-webkit-print-color-adjust:exact;print-color-adjust:exact}
b{font-weight:600}.s0{color:#0b7a3b}.s1{color:#c85a00}.s2{color:#c4162a}.s3{color:#1747b8}.s0,.s1,.s2,.s3{font-family:'DejaVu Sans',sans-serif;font-weight:400}
h1,h2,h3{font-family:Outfit,'DejaVu Sans',sans-serif;line-height:1.15;margin:0;break-after:avoid;color:#123f7a}
h2{font-size:14pt;font-weight:600;margin:0 0 2mm;border-bottom:.8pt solid #123f7a;padding-bottom:1mm}h3{font-size:11pt;font-weight:600;margin:0 0 1mm;padding:1.1mm 2mm;background:#eaf1fb;border-radius:1mm}
h3 small{font:400 8pt Inter,sans-serif;color:#50607a;margin-left:1mm}
.intro{margin:0 0 3mm;break-after:avoid}h3+.intro{margin:1mm 0}
.rij{display:grid;grid-template-columns:auto minmax(0,1fr);column-gap:2mm;padding:.75mm 0;border-bottom:.3pt solid #d5dce8;break-inside:avoid;align-items:baseline}
.bod{font:600 9.5pt/1.25 Outfit,'DejaVu Sans',sans-serif;min-width:9mm;max-width:24mm}.bod.zij{min-width:9mm;border:.6pt dashed #50607a;border-radius:.8mm;padding:0 .8mm}.bod.lang{font-size:8.5pt}
.pt{color:#123f7a}.rij i{color:#50607a}
.sub{margin-left:2.2mm;padding-left:2.6mm;border-left:.9pt solid #b9c9e2}
.noot{background:#f6f8fb;border-radius:1mm;padding:1.4mm 2mm;margin:1mm 0 1.5mm;font-size:8.5pt;break-inside:avoid}
.bul{display:block;padding-left:3mm;position:relative}.bul::before{content:'•';position:absolute;left:.6mm}
.nb{white-space:nowrap}.zie{margin:1mm 0;color:#50607a}a{color:#123f7a}
.voor{padding:14mm}.voor h2{border:0;padding:0}
.titel{font-size:38pt;font-weight:700}.onder{font:600 16pt Outfit,sans-serif;margin:1mm 0 0}.datum{font-size:11pt;margin:1mm 0 8mm;color:#50607a}
.leg{display:grid;grid-template-columns:1fr 1fr;gap:3mm 8mm;font-size:9.5pt}.leeg{margin:5mm 0 0;font-size:9.5pt}.voor h2{margin-top:7mm}
nav>a{display:flex;align-items:baseline;gap:2mm;text-decoration:none;font-size:11pt;padding:1.15mm 0}nav i{flex:1;border-bottom:.6pt dotted #8a97ad}.subs{font-size:9pt;padding:0 0 1.5mm 4mm;color:#50607a}.subs a{text-decoration:none;white-space:nowrap}'''
PAG={}

def tikbaar(w):
  """Elke link wijst rechtstreeks naar een bladzijde en plek, want niet elke lezer op een telefoon volgt een naam. En het tikvlak wordt groter dan de tekst"""
  from pypdf.generic import ArrayObject,FloatObject,NameObject
  D=w._root_object['/Dests']
  for i,p in enumerate(w.pages):
    L=[a for a in(x.get_object() for x in p.get('/Annots') or []) if a['/Subtype']=='/Link'];B,H=map(float,p.mediabox[2:]);R=[[float(x) for x in a['/Rect']] for a in L]
    kolom=lambda r:(r[0]+r[2])/2>B/2
    for a,r in zip(L,R):
      a[NameObject('/Dest')]=ArrayObject(D[a['/Dest']])   # een naam die niet bestaat, stopt het bouwen
      x0,y0,x1,y1=r
      if i and y0>H-40: y0-=4;y1=H                        # de balk: tot de bovenrand
      elif i and sum(abs(q[1]-y0)<4 and kolom(q)==kolom(r) for q in R)==1:   # de enige link op de regel: de hele kolom
        x0,x1=(B/2+6,B-39) if kolom(r) else (39,B/2-6);y0-=3;y1+=3
      a[NameObject('/Rect')]=ArrayObject(map(FloatObject,(x0,y0,x1,y1)))

if __name__=='__main__':
  from pypdf import PdfReader,PdfWriter
  merk=hashlib.sha256((document('')+open('pdf.py').read()+open('pdf.js').read()).encode()).hexdigest()[:16]
  if os.path.exists(UIT) and '-f' not in sys.argv and (PdfReader(UIT).metadata or {}).get('/Inhoud')==merk:
    print('biedsysteem.pdf is nog gelijk');sys.exit()
  import shutil,subprocess,tempfile
  chrome=os.environ.get('CHROME') or next((x for x in('/opt/pw-browsers/chromium',*map(shutil.which,('chromium','google-chrome','chrome')))if x and os.path.exists(x)),None)
  if not chrome: raise SystemExit('Geen Chromium of Chrome gevonden. Zet het pad in de variabele CHROME.')
  nu=datetime.now(ZoneInfo('Europe/Amsterdam'))
  stand=f"{nu.day} {'januari februari maart april mei juni juli augustus september oktober november december'.split()[nu.month-1]} {nu.year}, {nu:%H.%M} uur"
  with tempfile.TemporaryDirectory() as d:
    for _ in range(5):   # herhalen tot de bladzijdenummers kloppen
      open(d+'/a.html','w').write(document(stand).replace('</body>','<script>'+open('pdf.js').read()+'</script></body>'))
      subprocess.run([chrome,'--headless','--no-sandbox','--disable-gpu','--user-data-dir='+d+'/u','--virtual-time-budget=5000','--no-pdf-header-footer','--generate-pdf-document-outline','--print-to-pdf='+d+'/a.pdf','file://'+d+'/a.html'],check=True,stderr=subprocess.DEVNULL,timeout=180)
      R=PdfReader(io.BytesIO(open(d+'/a.pdf','rb').read()));n={k.lstrip('/'):R.get_destination_page_number(x)+1 for k,x in R.named_destinations.items()}
      if n==PAG: break
      PAG.clear();PAG.update(n)
    else: raise SystemExit('bladzijdenummers komen niet tot rust')
  w=PdfWriter(clone_from=R);tikbaar(w);w.metadata=None
  w.add_metadata({'/Title':'Ons Biedboek','/Subject':'Vijfkaart hoog met Multi','/Inhoud':merk,'/Stand':stand,'/Tijd':f'{nu:%Y-%m-%d %H.%M}'});w.write(UIT)
  print('biedsysteem.pdf',len(R.pages),'bladzijden')
