"""Bijwerken van biedsysteem-origineel.docx zonder de opmaak te verliezen. Gewijzigde tekst wordt geel, ouder geel verdwijnt.
Zie LEESMIJ.md, "Originele indeling". Lijst van alinea's met hun nummer: python3 wordbewerk.py
Eigenschappen van het bestand leegmaken: python3 wordbewerk.py -leeg
In een script: from wordbewerk import *, dan bijvoorbeeld R(674,"0-4 pt.","0-5 pt.") en bewaar(). Nummers gelden voor het bestand zoals het was."""
import docx,copy,difflib,re
from docx.oxml.ns import qn
from docx.oxml import OxmlElement as OE
DOC='../biedsysteem-origineel.docx';d=docx.Document(DOC); body=d.element.body
P=list(body.iter(qn('w:p'))); T=list(body.iter(qn('w:tbl')))
R_=qn('w:r');T_=qn('w:t');RP=qn('w:rPr')
SUIT='♣♦♥♠Ⓞ'; COL={'♣':'92D050','♦':'C00000','♥':'C00000'}
ORDER=['rStyle','rFonts','b','bCs','i','iCs','caps','smallCaps','strike','dstrike','outline','shadow','emboss','imprint','noProof','snapToGrid','vanish','webHidden','color','spacing','w','kern','position','sz','szCs','highlight','u']
# bestaand geel/turquoise weg: alleen de nieuwste wijzigingen geel
for h in list(body.iter(qn('w:highlight'))): h.getparent().remove(h)
for s in list(body.iter(qn('w:shd'))):
    if s.getparent().tag==RP and s.get(qn('w:fill')) in('FFFF00','00FFFF'): s.getparent().remove(s)
def mk(tag,rpr=None,s=None):
    r=OE('w:r')
    if rpr is not None: r.append(copy.deepcopy(rpr))
    if tag=='t':
        t=OE('w:t');t.text=s;t.set('{http://www.w3.org/XML/1998/namespace}space','preserve');r.append(t)
    else: r.append(OE('w:'+tag))
    return r
def put(rp,name,**a):
    for e in rp.findall(qn('w:'+name)): rp.remove(e)
    if a is None: return
    e=OE('w:'+name)
    for k,v in a.items(): e.set(qn('w:'+k),v)
    i=ORDER.index(name); pos=0
    for j,c in enumerate(rp):
        n=c.tag.split('}')[1]
        if n in ORDER and ORDER.index(n)<i: pos=j+1
    rp.insert(pos,e)
def fmt(base,ch,hl=True,bold=None):
    rp=copy.deepcopy(base) if base is not None else OE('w:rPr')
    for n in ('color','rStyle','u','vertAlign'):
        if n=='color' and ch is None: continue
        for e in rp.findall(qn('w:'+n)):
            if n in('color','vertAlign') or hl: rp.remove(e)
    if not ch:
        for e in rp.findall(qn('w:color')):
            if e.get(qn('w:val')) in('EE0000','C00000','FF0000'): rp.remove(e)
    if ch: 
        put(rp,'rFonts',ascii='Segoe UI Symbol',hAnsi='Segoe UI Symbol',cs='Segoe UI Symbol')
        if ch in COL: put(rp,'color',val=COL[ch])
    if bold is not None:
        for n in('b','bCs'):
            for e in rp.findall(qn('w:'+n)): rp.remove(e)
        if bold: put(rp,'b');put(rp,'bCs')
    if hl: put(rp,'highlight',val='yellow')
    return rp
def runs(text,base,hl=True,bold=None):
    out=[]
    for m in re.finditer(r'\*\*|[♣♦♥♠Ⓞ]|⇥|⏎|[^♣♦♥♠Ⓞ⇥⏎*]+',text):
        s=m.group()
        if s=='**': bold=not bold; continue
        if s in SUIT: out.append(mk('t',fmt(base,s,hl,bold),s))
        elif s=='⇥': out.append(mk('tab',fmt(base,None,hl,bold)))
        elif s=='⏎': out.append(mk('br',fmt(base,None,hl,bold)))
        else: out.append(mk('t',fmt(base,None,hl,bold),s))
    return out
def explode(p):
    A=[]
    for r in list(p.iter(R_)):
        kids=[c for c in r if c.tag!=RP]
        if any(c.tag not in(T_,qn('w:tab'),qn('w:br'),qn('w:lastRenderedPageBreak')) for c in kids): continue
        rp=r.find(RP)
        for c in kids:
            if c.tag==T_:
                for ch in c.text or '':
                    n=mk('t',rp,ch); r.addprevious(n); A.append((ch,n))
            elif c.tag==qn('w:tab'): n=mk('tab',rp); r.addprevious(n); A.append(('⇥',n))
            elif c.tag==qn('w:br'):
                n=mk('br',rp); n[-1].attrib.update(c.attrib); r.addprevious(n); A.append(('⏎',n))
        r.getparent().remove(r)
    return A
def join(p):
    from lxml import etree
    prev=None
    for r in list(p.iter(R_)):
        if prev is not None and r.getprevious() is prev and prev[-1].tag==T_ and r[-1].tag==T_ and len(r)<=2 and len(prev)<=2:
            a=etree.tostring(prev.find(RP)) if prev.find(RP) is not None else b'';b=etree.tostring(r.find(RP)) if r.find(RP) is not None else b''
            if a==b: prev[-1].text+=r[-1].text; prev[-1].set('{http://www.w3.org/XML/1998/namespace}space','preserve'); r.getparent().remove(r); continue
        prev=r
def tx(i): 
    p=P[i] if isinstance(i,int) else i
    return ''.join((c.text or '') if c.tag==T_ else '⇥' if c.tag==qn('w:tab') else '⏎' for r in p.iter(R_) for c in r if c.tag in(T_,qn('w:tab'),qn('w:br')))
TOK=re.compile(r'\d[\d/+\-–]*\d\+?|\d+\+?|\w+|\s|.',re.S)
def W(i,new,whole=False):
    p=P[i] if isinstance(i,int) else i
    A=explode(p); old=''.join(c for c,_ in A)
    if not A:
        rp=p.find(qn('w:pPr')); rp=rp.find(RP) if rp is not None else None
        for r in runs(new,rp): p.append(r)
        return
    o=TOK.findall(old);n=TOK.findall(new)
    ops=[('replace',0,len(o),0,len(n))] if whole else difflib.SequenceMatcher(None,o,n,autojunk=False).get_opcodes()
    pos=[0]
    for t in o: pos.append(pos[-1]+len(t))
    def base(k,lo):
        # opmaak van dichtstbijzijnde gewone tekst
        for rng in (range(k,lo),range(k-1,-1,-1),range(k,len(A))):
            for q in rng:
                if A[q][0] not in SUIT+'⇥⏎' : return A[q][1].find(RP)
        return A[0][1].find(RP)
    for op,a,b,c,e in reversed(ops):
        if op=='equal': continue
        x,y=pos[a],pos[b]
        new_=''.join(n[c:e])
        if new_:
            rs=runs(new_,base(x,y))
            if x<len(A):
                for r in rs: A[x][1].addprevious(r)
            else:
                q=A[-1][1]
                if q.getparent().tag==qn('w:hyperlink'): q=q.getparent()
                for r in reversed(rs): q.addnext(r)
        for q in range(x,y): A[q][1].getparent().remove(A[q][1])
    join(p)
def R(i,old,new,n=1):
    t=tx(i); assert t.count(old)==n,(i,old,t.count(old),t)
    W(i,t.replace(old,new))
last={}
def Ad(i,texts,tpl=None,bold=False,tabs=None,nonum=False):
    """nieuwe alinea's na i"""
    p=P[i] if isinstance(i,int) else i; q=P[tpl] if isinstance(tpl,int) else (tpl if tpl is not None else p)
    if isinstance(texts,str): texts=[texts]
    a=last.get(id(p),p)
    base=next((r.find(RP) for r in q.iter(R_) if (''.join(t.text or '' for t in r.iter(T_))).strip() and not set(''.join(t.text or '' for t in r.iter(T_)))&set(SUIT)),None)
    if base is None and q.find(qn('w:pPr')) is not None: base=q.find(qn('w:pPr')).find(RP)
    for t in texts:
        n=OE('w:p')
        pp=q.find(qn('w:pPr'))
        if pp is not None:
            pp=copy.deepcopy(pp); n.append(pp)
            for s in pp.findall(qn('w:sectPr')): pp.remove(s)
            if nonum:
                for s in pp.findall(qn('w:numPr')): pp.remove(s)
            if tabs:
                for g in ('tabs','ind'):
                    for s in pp.findall(qn('w:'+g)): pp.remove(s)
                tb=pp._add_tabs() if hasattr(pp,'_add_tabs') else None
                e=OE('w:tab');e.set(qn('w:val'),'left');e.set(qn('w:pos'),str(tabs));tb.append(e)
                ind=pp.get_or_add_ind();ind.set(qn('w:left'),str(tabs));ind.set(qn('w:hanging'),str(tabs))
        for r in runs(t,base,bold=bold): n.append(r)
        a.addnext(n);a=n
    last[id(p)]=a
    return a
def D(*ii):
    for i in ii:
        p=P[i];c=p.getparent()
        if c.tag==qn('w:tc') and len(c.findall(qn('w:p')))==1:
            for r in list(p.iter(R_)): r.getparent().remove(r)
        else: c.remove(p)
def row(i): return next(P[i].iterancestors(qn('w:tr')))
lastrow={};KEEP=[]
def Row(i,cells,before=False):
    """nieuwe tabelrij na de rij van alinea i, zelfde opmaak"""
    tr=row(i); KEEP.append(tr); n=copy.deepcopy(tr); KEEP.append(n)
    for tc,c in zip(n.findall(qn('w:tc')),cells):
        ps=tc.findall(qn('w:p'))
        src=next((p for p in ps if tx(p).strip()),ps[0])
        base=next((r.find(RP) for r in src.iter(R_) if (set(tx(src))-set(SUIT)) and ''.join(t.text or '' for t in r.iter(T_)).strip() and not set(''.join(t.text or '' for t in r.iter(T_)))&set(SUIT)),None)
        if base is None and src.find(qn('w:pPr')) is not None: base=src.find(qn('w:pPr')).find(RP)
        for p in ps:
            if p is not src: tc.remove(p)
        pp=src.find(qn('w:pPr'))
        if pp is not None:
            for s in pp.findall(qn('w:numPr')): pp.remove(s)
        for x in list(src):
            if x.tag!=qn('w:pPr'): src.remove(x)
        L=c if isinstance(c,list) else [c]
        a=src
        for k,t in enumerate(L):
            q=src if k==0 else copy.deepcopy(pp0)
            if k==0: pp0=copy.deepcopy(src)
            for r in runs(t,base,bold=False if t else None): q.append(r)
            if k: a.addnext(q)
            a=q
    if before: tr.addprevious(n)
    else:
        a=lastrow.get(id(tr),tr); a.addnext(n); lastrow[id(tr)]=n
    return n
def Delrow(i): r=row(i); r.getparent().remove(r)

def bewaar(uit=DOC):
    """bewaart zonder namen in de eigenschappen"""
    import zipfile,datetime
    c=d.core_properties;c.author=c.last_modified_by='';c.modified=datetime.datetime.now()
    for r in d.part.package.iter_parts():
        if str(r.partname)=='/docProps/app.xml': r._blob=re.sub(rb'<(Company|Manager)>[^<]*</',rb'<\1></',r.blob)
    d.save(uit)
if __name__=='__main__':
    import sys
    if '-leeg' in sys.argv:
        d=docx.Document(DOC);bewaar()   # opnieuw geopend: het geel blijft staan
    else:
        for i,p in enumerate(P):
            if tx(p).strip(): print(i,'(tabel)' if next(p.iterancestors(qn('w:tc')),None) is not None else '',tx(p))
