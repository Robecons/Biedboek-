"""Staat alles uit de pdf ook in het Word-bestand, in dezelfde volgorde, en werken alle links in beide? Draai vanuit bron: python3 test/word.py"""
import re,sys
sys.path.insert(0,'.')
import pdf
from docx import Document
from docx.oxml.ns import qn
from lxml import html
from pypdf import PdfReader
kaal=lambda t:re.sub(r'[\s›]+','',t)
D=Document('../biedsysteem.docx');kop=lambda n:[p.text for p in D.paragraphs if p.style.name==f'Heading {n}']
nav={D.styles[n].style_id for n in('Terug','Wegwijzer','toc 1','Inhoudsregel')}   # regels om te navigeren en herhaalde kopregels horen niet bij de inhoud
def telt(p):
  s=p.find(qn('w:pPr')+'/'+qn('w:pStyle'));r=next(p.iterancestors(qn('w:tr')),None)
  return not(s is not None and s.get(qn('w:val')) in nav) and (r is None or r.find('.//'+qn('w:tblHeader')) is None)
def nummer(e):   # bladzijdenummers verschillen tussen Word en pdf en tellen niet mee
  v=e.getparent().getprevious();return v is not None and v.find(qn('w:fldChar')) is not None and re.fullmatch(r'\d+',e.text or '')
W=kaal(''.join('-' if e.tag==qn('w:noBreakHyphen') else e.text or '' for p in D.element.body.iter(qn('w:p')) if telt(p) for e in p.iter(qn('w:t'),qn('w:noBreakHyphen')) if not nummer(e)))
boom=html.fromstring(pdf.document(''));artikelen=boom.find('body').findall('article');n=0;plek=W.rindex(kaal(artikelen[0].find('h1').text_content()))
for x in boom.find_class('blz'): x.text=''
for a in artikelen:
  for e in a.iter():
    k=(e.get('class') or '').split()
    if 'weg' not in k and (e.tag in('h1','h2','h3','p') or {'rij','noot'}&set(k)):
      t=kaal(e.text_content());i=W.find(t,plek)
      assert i>=0 and not re.search('[a-z]{25}',W[plek:i]),('ontbreekt of staat op een andere plek',t,W[plek:i][:80]);plek=i+len(t);n+=1
assert len(kop(1))==len(artikelen)
# links in Word
b=D.element.body;doelen={x.get(qn('w:name')) for x in b.iter(qn('w:bookmarkStart'))};L=[x.get(qn('w:anchor')) for x in b.iter(qn('w:hyperlink'))]
V=[x.text.split()[1] for x in b.iter(qn('w:instrText')) if 'PAGEREF' in x.text]
assert L and set(L)|set(V)<=doelen,('dode link in Word',(set(L)|set(V))-doelen)
nummers=[''.join(t.text or '' for t in h.iter(qn('w:t'))) for h in b.iter(qn('w:hyperlink')) if h.find('.//'+qn('w:instrText')) is not None]
assert not [t for t in nummers if not re.search(r'[1-9]\d*\.?$',t)],'bladzijdenummer ontbreekt in Word'
# links in de pdf: elke bladzijde na de eerste heeft de balk bovenaan
R=PdfReader('../biedsysteem.pdf');B={p.indirect_reference.idnum:i for i,p in enumerate(R.pages)};tel=0
for i,p in enumerate(R.pages):
  # elke link wijst rechtstreeks naar een bladzijde, niet naar een naam: niet elke telefoon volgt die
  l=[x.get('/Dest') for x in(x.get_object() for x in p.get('/Annots') or []) if x['/Subtype']=='/Link'];tel+=len(l)
  assert all(isinstance(d,list) and list.__getitem__(d,0).idnum in B for d in l),('dode link in de pdf',i+1)
  assert not i or any(B[list.__getitem__(d,0).idnum]==0 for d in l),('geen balk',i+1)
assert not re.search(r'blz\.\s*0',''.join(p.extract_text() for p in R.pages))
print(n,'onderdelen gelijk aan de pdf,',len(D.tables),'tabellen,',len(L),'links in Word,',tel,'in de pdf')
