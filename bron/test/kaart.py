"""Klopt de systeemkaart met het biedboek? Draai vanuit bron: python3 test/kaart.py"""
import re,sys
sys.path.insert(0,'.')
import kaart
from docx import Document
from pypdf import PdfReader
kaart.nakijken();n=0
PT=r'\d+(?:-\d+)|\d+\+(?! krt| ?[♣♦♥♠]| steun|/)'
for v,(t,b,eigen) in kaart.VAK.items():
  t=t.replace('\u00a0',' ');bron=' '.join(kaart.steun(b).values()).replace('/','-')+' '+' '.join(b)
  for e in eigen: assert e in t,(v,e);t=t.replace(e,'')
  for x in re.findall(PT,t):
    n+=1
    assert x in bron or x in('5-4','5-5'),(v,x)   # verdelingen staan in het biedboek ook als 4/5 en 5+/5+
W=Document('../systeemkaart.docx');P=PdfReader('../systeemkaart.pdf')
kaal=lambda s:re.sub(r'[\s\u2011\u00ad-]','',s)
pdf=kaal(''.join(p.extract_text() for p in P.pages))
assert len(P.pages)==2
for t in W.tables:
  for r in t._tbl.tr_lst:
    for c in r.tc_lst:
      for p in c.p_lst:
        for w in re.findall(r'[A-Za-zë]{5,}',''.join(x.text or '' for x in p.iter('{http://schemas.openxmlformats.org/wordprocessingml/2006/main}t'))): assert w in pdf,w
c=W.core_properties;assert not c.author and not c.last_modified_by
print(n,'puntentallen bekeken, twee kanten')
