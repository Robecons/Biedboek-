"""Staat alles uit de pdf ook in het Word-bestand, in dezelfde volgorde? Draai vanuit bron: python3 test/word.py"""
import re,sys
sys.path.insert(0,'.')
import pdf
from docx import Document
from docx.oxml.ns import qn
from lxml import html
kaal=lambda t:re.sub(r'\s+','',t)
D=Document('../biedsysteem.docx');kop=lambda n:[p.text for p in D.paragraphs if p.style.name==f'Heading {n}']
W=kaal(''.join('-' if e.tag==qn('w:noBreakHyphen') else e.text or '' for e in D.element.body.iter(qn('w:t'),qn('w:noBreakHyphen'))))
artikelen=html.fromstring(pdf.document('')).find('body').findall('article');n=0;plek=W.rindex(kaal(artikelen[0].find('h1').text_content()))
for a in artikelen:
  for e in a.iter():
    if e.tag in('h1','h2','h3','p') or {'rij','noot'}&set((e.get('class') or '').split()):
      t=kaal(re.sub(r', blz\. \d+','',e.text_content()).rstrip('.') if 'zie' in (e.get('class') or '') else e.text_content());i=W.find(t,plek)
      assert i>=0 and not re.search('[a-z]{25}',W[plek:i]),('ontbreekt of staat op een andere plek',t,W[plek:i][:80]);plek=i+len(t);n+=1
assert len(kop(1))==len(artikelen)
assert not re.search('blz\\.0|[^0-9]00$',W),'bladzijdenummer ontbreekt'
print(n,'onderdelen gelijk aan de pdf,',len(D.tables),'tabellen')
