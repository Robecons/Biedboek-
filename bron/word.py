"""Maakt biedsysteem.docx in de hoofdmap: dezelfde inhoud en indeling als biedsysteem.pdf, maar te bewerken in Word.
Leest de opmaak die pdf.py maakt en zet die om in echte koppen, tabellen, een inhoudsopgave en verwijzingen.
Is de inhoud niet veranderd, dan blijft het bestaande bestand staan. Forceren: python3 word.py -f"""
import hashlib,json,os,re,shutil,subprocess,sys,tempfile
from datetime import datetime
from zoneinfo import ZoneInfo
from docx import Document
from docx.enum.section import WD_SECTION
from docx.enum.style import WD_STYLE_TYPE
from docx.enum.text import WD_ALIGN_PARAGRAPH,WD_TAB_ALIGNMENT,WD_TAB_LEADER
from docx.oxml import OxmlElement
from docx.oxml.ns import qn
from docx.shared import Mm,Pt,RGBColor
from docx.table import _Cell
from docx.text.paragraph import Paragraph as _P
from lxml import html as LH
import pdf
UIT='../biedsysteem.docx'
FONT='Calibri';BLAUW,GRIJS,INKT='123F7A','50607A','13233D'
KLEUR=dict(zip('♣♦♥♠',('0B7A3B','C85A00','C4162A','1747B8')))
BREED=Mm(182).twips;KOLOM=(BREED-Mm(8).twips)//2
STAP=KOLOM//36                    # een kolom is een raster van 36 stapjes; inspringen gaat met 2 stapjes
KOP={'h1':'Heading 1','h2':'Heading 2','h3':'Heading 3'}
LANG=26                           # tot zoveel regels blijft een blok bij elkaar
blz={}                            # bladzijde per anker, uit een proefafdruk

def el(tag,**a):
  e=OxmlElement('w:'+tag)
  for k,v in a.items(): e.set(qn('w:'+k),str(v))
  return e
def klas(e): return (e.get('class') or '').split()

class Maker:
  def __init__(s,stand):
    s.d=Document();s.d.settings.element.find(qn('w:zoom')).set(qn('w:percent'),'100');s.nr=0;s.gehad=set();s.stijlen();s.pagina(s.d.sections[0]);s.voet(stand)
  # --- opmaak
  def stijlen(s):
    S=s.d.styles
    def st(naam,pt,kleur=INKT,vet=False,voor=0,na=0,basis=None,regel=1.0,houd=None):
      x=S[naam] if naam in [y.name for y in S] else S.add_style(naam,WD_STYLE_TYPE.PARAGRAPH)
      if basis: x.base_style=S[basis]
      r=x.element.get_or_add_rPr()
      for o in r.findall(qn('w:rFonts')): r.remove(o)
      r.insert(0,el('rFonts',ascii=FONT,hAnsi=FONT,cs=FONT,eastAsia=FONT))
      x.font.size=Pt(pt);x.font.bold=vet;x.font.italic=False;x.font.color.rgb=RGBColor.from_string(kleur)
      f=x.paragraph_format;f.space_before=Pt(voor);f.space_after=Pt(na);f.line_spacing=regel
      if houd is not None: f.keep_with_next=houd
      x.quick_style=True;x.hidden=False
      return x
    st('Normal',10)
    S['Normal'].element.get_or_add_rPr().append(el('lang',val='nl-NL',eastAsia='nl-NL'))
    for l in S.element.iter(qn('w:lang')): l.set(qn('w:val'),'nl-NL')
    st('Title',40,BLAUW,True);st('Subtitle',17,BLAUW,True,na=2)
    for o in S['Title'].element.pPr.findall(qn('w:pBdr')): S['Title'].element.pPr.remove(o)
    st('Heading 1',22,BLAUW,True,voor=0,na=10,houd=True);st('Heading 2',15,BLAUW,True,voor=14,na=5,houd=True);st('Heading 3',12,BLAUW,True,voor=6.5,na=2.5,houd=True)
    rand=el('pBdr');rand.append(el('bottom',val='single',sz=12,space=5,color=BLAUW));s.pp(S['Heading 1'].element.get_or_add_pPr(),rand)
    s.pp(S['Heading 3'].element.get_or_add_pPr(),el('shd',val='clear',color='auto',fill='EAF1FB'))
    st('Toelichting',10,na=5,basis='Normal');st('Biedregel',10,voor=1.5,na=1.5,basis='Normal')
    o=st('Opsomming',10,basis='List Bullet');o.paragraph_format.left_indent=Mm(4);o.paragraph_format.first_line_indent=Mm(-3.5)
    t=st('toc 1',11.5,BLAUW,voor=4,na=4,basis='Normal');t.paragraph_format.tab_stops.add_tab_stop(BREED*635,WD_TAB_ALIGNMENT.RIGHT,WD_TAB_LEADER.DOTS)
    st('Inhoudsregel',10,voor=6,basis='Normal')
    st('Inhoudskop',15,BLAUW,True,voor=16,na=2,basis='Normal',houd=True)
    st('Terug',7.5,GRIJS,voor=1,na=1,basis='Normal').paragraph_format.alignment=WD_ALIGN_PARAGRAPH.RIGHT
    st('Wegwijzer',9.5,GRIJS,na=8,basis='Normal',regel=1.15)
    st('Footer',8,GRIJS)
  def pp(s,pPr,e):
    """randen en arcering op de plek die Word voorschrijft"""
    na=[qn('w:'+t) for t in 'shd tabs suppressAutoHyphens kinsoku wordWrap overflowPunct topLinePunct autoSpaceDE autoSpaceDN bidi adjustRightInd snapToGrid spacing ind contextualSpacing mirrorIndents suppressOverlap jc textDirection textAlignment textboxTightWrap outlineLvl divId cnfStyle rPr sectPr pPrChange'.split()]
    if e.tag==qn('w:shd'): na=na[1:]
    i=next((i for i,x in enumerate(pPr) if x.tag in na),len(pPr));pPr.insert(i,e)
  def pagina(s,sec):
    sec.page_width,sec.page_height=Mm(210),Mm(297);sec.left_margin=sec.right_margin=Mm(14);sec.top_margin=Mm(12);sec.bottom_margin=Mm(13);sec.footer_distance=Mm(7);sec.header_distance=Mm(7)
  def kolommen(s,n):
    p=s.d.sections[-1]._sectPr
    for c in p.findall(qn('w:cols')): p.remove(c)
    c=el('cols',num=n,space=Mm(8).twips);g=p.find(qn('w:docGrid'))
    p.append(c) if g is None else g.addprevious(c)
  def deel(s,n,nieuw=False):
    s.d.add_section(WD_SECTION.NEW_PAGE if nieuw else WD_SECTION.CONTINUOUS);s.kolommen(n)
  def voet(s,stand):
    p=s.d.sections[0].footer.paragraphs[0]
    p.paragraph_format.tab_stops.add_tab_stop(BREED*635,WD_TAB_ALIGNMENT.RIGHT)
    st=s.d.styles['Footer'].element.pPr.find(qn('w:tabs'))
    if st is not None: s.d.styles['Footer'].element.pPr.remove(st)
    p.add_run(f'Ons Biedboek, stand van {stand}\t');s.veld(p._p,'PAGE','1',vet=True)
  # --- tekst
  def run(s,ouder,t,vet=False,schuin=False,kleur=None,pt=None,kader=False):
    """tekst met gekleurde kaartsymbolen en streepjes waarop de regel niet afbreekt"""
    for d in re.split('([♣♦♥♠])',t):
      if not d: continue
      r=el('r');q=el('rPr');teken=d in KLEUR
      if teken: q.append(el('rFonts',ascii='Arial',hAnsi='Arial',cs='Arial',eastAsia='Arial'))
      if vet and not teken: q.append(el('b'))
      if schuin and not teken: q.append(el('i'))
      if teken or kleur: q.append(el('color',val=KLEUR.get(d,kleur)))
      if pt: q.append(el('sz',val=int(pt*2)))
      if kader: q.append(el('bdr',val='dashed',sz=4,space=0,color=GRIJS))
      if len(q): r.append(q)
      for i,x in enumerate(re.split(r'(?<=[\d½])-(?=[\d½])',d)):
        if i: r.append(el('noBreakHyphen'))
        for j,y in enumerate(x.split('\t')):
          if j: r.append(el('tab'))
          if y: e=el('t');e.text=y;e.set('{http://www.w3.org/XML/1998/namespace}space','preserve');r.append(e)
      ouder.append(r)
  def veld(s,ouder,code,uitkomst,**o):
    for soort in('begin','separate','end'):
      r=el('r');r.append(el('fldChar',fldCharType=soort));ouder.append(r)
      if soort=='begin':
        r=el('r');i=el('instrText');i.text=f' {code} ';i.set('{http://www.w3.org/XML/1998/namespace}space','preserve');r.append(i);ouder.append(r)
      if soort=='separate': s.run(ouder,uitkomst,**o)
  def anker(s,p,id_):
    if not id_ or id_ in s.gehad: return
    s.gehad.add(id_);s.nr+=1
    a=el('bookmarkStart',id=s.nr,name=id_);plek=p.find(qn('w:pPr'))
    p.insert(0,a) if plek is None else plek.addnext(a)
    a.addnext(el('bookmarkEnd',id=s.nr))
  def inhoud(s,e,p,nieuw,**o):
    """zet de inhoud van een html-element in alinea p; nieuw(opsomming) begint een volgende alinea. Geeft de laatste alinea terug"""
    def zet(t):
      if t: s.run(p._p,re.sub(r'[ \n]+',' ',t),**o)
    zet(e.text)
    for c in e:
      k=klas(c)
      if c.tag=='br': p=nieuw(False)
      elif 'bul' in k:
        p=nieuw(True);p=s.inhoud(c,p,nieuw,**o)
        if (c.tail or '').strip() or (c.getnext() is not None and 'bul' not in klas(c.getnext())): p=nieuw(False)
      elif c.tag=='a':
        if 'naar' in k: s.run(p._p,'›\u00a0',kleur=BLAUW)
        s.link(p._p,c)
      elif c.tag=='small': s.run(p._p,' ');s.run(p._p,' '+c.text_content(),kleur=GRIJS,pt=9);p.runs[-1].bold=False
      else: p=s.inhoud(c,p,nieuw,**{**o,**({'vet':True} if c.tag=='b' and k[:1]!=['s'] and not re.fullmatch('s[0-3]',' '.join(k)) else {}),**({'schuin':True,'kleur':GRIJS} if c.tag=='i' else {}),**({'kleur':BLAUW} if 'pt' in k else {}),**({'kader':True} if 'zij' in k else {})})
      zet(c.tail)
    return p
  def link(s,ouder,a,**o):
    """html-link met daarin eventueel het bladzijdenummer (span.blz) als veld dat Word zelf bijwerkt"""
    doel=a.get('href')[1:];h=el('hyperlink',anchor=doel,history=1);ouder.append(h);o={'kleur':BLAUW,**o}
    def loop(e,vet):
      if e.text: s.run(h,e.text,**o,vet=vet)
      for c in e:
        if 'blz' in klas(c): s.veld(h,'PAGEREF '+doel+' \\h',str(blz.get(doel,0)),**o,vet=vet or 'naar' not in klas(a) and ', blz' not in a.text_content())
        else: loop(c,vet or c.tag=='b' and not klas(c))
        if c.tail: s.run(h,c.tail,**o,vet=vet)
    loop(a,False)
  def terug(s,p):
    """klein regeltje onder een blok: terug naar het begin van het hoofdstuk of naar de inhoud"""
    p.style='Terug';s.run(p._p,'↑ ',kleur=GRIJS)
    for i,(id_,t) in enumerate((s.hoofdstuk,('inhoud','Inhoud'))):
      if i: s.run(p._p,'  ·  ',kleur=GRIJS)
      h=el('hyperlink',anchor=id_,history=1);p._p.append(h);s.run(h,t,kleur=GRIJS)
  def alinea(s,e,stijl):
    p=eerste=s.d.add_paragraph(style=stijl);s.anker(p._p,e.get('id'))
    s.inhoud(e,p,lambda b:s.d.add_paragraph(style='Opsomming' if b else stijl));return eerste
  # --- tabellen: een per onderwerp; het vervolg op een bod springt in
  def rijen(s,ouder,diep=0,id_=None):
    """alle rijen onder een blok: (diepte, breedte bod, element, anker)"""
    l=[c for c in ouder if {'rij','noot','zie','sub'}&set(klas(c))];b=5
    for c in l:
      if 'rij' in klas(c):   # ruimte voor het langste woord; korte namen passen op een regel
        t=c[0].text_content();maat=lambda n:-(-n*4//5)+1
        b=max(b,min(13,maat(max(map(len,re.split('[ -]',t))))),min(8,maat(len(t))))
    for c in l:
      if 'sub' in klas(c): yield from s.rijen(c,diep+1,c.get('id'))
      else: yield diep,b,c,id_
      if 'sub' not in klas(c): id_=None
  def tabel(s,rijen,titel=None):
    n=36;regels=[1+max(len(e.text_content())//(50-3*d) if 'rij' in klas(e) else len(e.text_content())//(54-3*d)+len(e.findall('.//br')),0)+len(e.findall('.//span[@class="bul"]')) for d,_,e,_ in rijen];lang=sum(regels)>LANG
    t=s.d.add_table(0,0)._tbl;pr=t.tblPr
    for c in list(pr): pr.remove(c)
    pr.append(el('tblW',w=n*STAP,type='dxa'));pr.append(el('tblLayout',type='fixed'))
    m=el('tblCellMar');m.append(el('left',w=40,type='dxa'));m.append(el('right',w=40,type='dxa'));pr.append(m)
    g=t.tblGrid
    for _ in range(n): g.append(el('gridCol',w=STAP))
    if lang and titel is not None:   # kopregel die Word bovenaan elke volgende kolom of bladzijde herhaalt
      b=max(rijen[0][1],5);r=el('tr');q=el('trPr');q.append(el('cantSplit'));q.append(el('tblHeader'));r.append(q);t.append(r)
      for w,x in((b,'Bod'),(n-b,'Betekenis'+(' na '+titel if titel else ''))):
        c=el('tc');z=el('tcPr');z.append(el('tcW',w=w*STAP,type='dxa'));z.append(el('gridSpan',val=w));rand=el('tcBorders');rand.append(el('bottom',val='single',sz=6,space=0,color='B9C9E2'));z.append(rand);c.append(z);r.append(c)
        p=_Cell(c,s.d).add_paragraph(style='Biedregel');s.run(p._p,x,kleur=GRIJS,pt=8.5)
    eerste=len(t.tr_lst)
    for diep,b,e,id_ in rijen:
      r=el('tr');q=el('trPr');in_=min(diep*2,10)
      if in_: q.append(el('gridBefore',val=in_));q.append(el('wBefore',w=in_*STAP,type='dxa'))
      q.append(el('cantSplit'));r.append(q);t.append(r)
      twee='rij' in klas(e);delen=[(b,e[0]),(n-in_-b,e[1])] if twee else [(n-in_,e)]
      for i,(w,x) in enumerate(delen):
        c=el('tc');z=el('tcPr');z.append(el('tcW',w=w*STAP,type='dxa'))
        if w>1: z.append(el('gridSpan',val=w))
        rand=el('tcBorders')
        if diep and not i: rand.append(el('left',val='single',sz=8,space=0,color='B9C9E2'))
        rand.append(el('bottom',val='single',sz=2,space=0,color='D5DCE8'));z.append(rand)
        if 'noot' in klas(e): z.append(el('shd',val='clear',color='auto',fill='F6F8FB'))
        c.append(z);r.append(c);cel=_Cell(c,s.d);p=cel.add_paragraph(style='Biedregel')
        if not i: s.anker(p._p,id_)
        def nieuw(bul,cel=cel):
          l=cel.paragraphs[-1]
          if not l.text and not bul: return l
          if not l.text: l._p.getparent().remove(l._p)
          else: l.paragraph_format.space_after=Pt(0)
          p=cel.add_paragraph(style='Opsomming' if bul else 'Biedregel')
          if not bul: p.paragraph_format.space_before=Pt(0)
          return p
        s.inhoud(x,p,nieuw,**({'vet':True} if twee and not i else {'kleur':GRIJS} if 'zie' in klas(e) else {}))
    # een kort blok blijft heel; in een lang blok blijven het begin, het eind en elk bod met zijn eerste vervolg bij elkaar
    R=t.tr_lst;m=len(rijen)
    for i,r in enumerate(R[:eerste]+R[eerste:]):
      j=i-eerste
      if j==m-1 and sum(regels)<=5: continue
      if j<0 or not lang or j<2 or j>=m-2 or rijen[j+1][0]>rijen[j][0]:
        for p in r.iter(qn('w:p')): _P(p,None).paragraph_format.keep_with_next=True
    p=s.d.add_paragraph()             # Word wil een alinea na een tabel
    if sum(regels)>5 and any('rij' in klas(e) for _,_,e,_ in rijen): s.terug(p)
    else: p.paragraph_format.space_after=Pt(0);p.paragraph_format.line_spacing=Pt(5)
  def stuk(s,ouder,titel=''):
    """loopt de onderdelen langs; rijen achter elkaar vormen een tabel"""
    rij=[]
    def klaar():
      if rij: s.tabel(rij,titel);rij.clear()
    alle=list(s.rijen(ouder));n=0
    for c in ouder:
      k=set(klas(c))
      if k&{'rij','noot','zie','sub'}:
        m=sum(1 for _ in s.rijen(c,1)) if 'sub' in k else 1
        rij+=alle[n:n+m];n+=m;continue
      klaar()
      if c.tag in KOP: s.alinea(c,KOP[c.tag])
      elif c.tag=='p':
        p=s.alinea(c,'Toelichting')
        # bovenaan een hoofdstuk niet nodig, en LibreOffice laat daar dan regels weg
        if 'intro' in k and c.getnext() is not None and ouder.tag!='article': p.paragraph_format.keep_with_next=True
      else:
        t=re.sub('<[^>]+>','',c.get('data-t') or '');s.stuk(c,t if re.search(r'[♣♦♥♠]|^\(?\dSA',t) else titel)
    klaar()
    if 'conv' in klas(ouder):
      P=ouder.findall('p');W=s.d.paragraphs[-len(P)-len(ouder.findall('.//span[@class="bul"]'))*2:] if len(ouder.text_content())<900 else s.d.paragraphs[-1:]
      for p in W:
        if p.style.name in('Toelichting','Opsomming'): p.paragraph_format.keep_with_next=True
      s.terug(s.d.add_paragraph())
  # --- het hele document
  def voorblad(s,v):
    d=s.d;s.anker(d.add_paragraph('Ons Biedboek','Title')._p,'inhoud');d.add_paragraph('Vijfkaart hoog met Multi','Subtitle')
    for c in v:
      if 'datum' in klas(c): p=s.alinea(c,'Toelichting');p.paragraph_format.space_after=Pt(16)
      elif 'leg' in klas(c):
        for x in c: s.alinea(x,'Toelichting')
      elif 'leeg' in klas(c): s.alinea(c,'Toelichting')
    d.add_paragraph('Inhoud','Inhoudskop')
  def inhoudsopgave(s,koppen,nav):
    laatste=None
    for i,(n,id_,t) in enumerate(koppen):
      p=s.d.add_paragraph(style=f'toc {n}')
      if not i:
        for soort in('begin','code','separate'):
          r=el('r');p._p.append(r)
          if soort=='code': x=el('instrText');x.text=' TOC \\o "1-1" \\h \\z ';x.set('{http://www.w3.org/XML/1998/namespace}space','preserve');r.append(x)
          else: r.append(el('fldChar',fldCharType=soort))
      h=el('hyperlink',anchor=id_,history=1);p._p.append(h);s.run(h,t+'\t');s.veld(h,'PAGEREF '+id_+' \\h',str(blz.get(id_,0)));laatste=p
    r=el('r');r.append(el('fldChar',fldCharType='end'));laatste._p.append(r)
    hoofd=''
    for c in nav:   # de onderdelen van de lange hoofdstukken, op een rij
      if c.tag=='a': hoofd=c[0].text_content();continue
      p=s.d.add_paragraph(style='Inhoudsregel');s.run(p._p,hoofd+': ',vet=True)
      for i,a in enumerate(c.findall('a')):
        if i: s.run(p._p,' · ')
        s.link(p._p,a)

def maak(stand,merk):
  boom=LH.fromstring(pdf.document(stand));body=boom.find('body');m=Maker(stand)
  koppen=[(1,a.find('h1').get('id'),a.find('h1').text_content()) for a in body.findall('article')];voor=body[0]
  leeg=voor.find_class('leeg')[0];leeg.text=leeg.text.replace('Klik op','Klik (in Word op een computer: Ctrl en klik) op')
  m.voorblad(voor);m.inhoudsopgave(koppen,voor.find('nav'))
  for a in body.findall('article'):
    # een doorlopende sectie maakt de kolommen van het vorige hoofdstuk even lang; daarna begint een nieuwe bladzijde
    m.deel(1);kop=a.find('h1');m.hoofdstuk=(kop.get('id'),kop.text_content());p=m.alinea(kop,'Heading 1');a.remove(kop)
    p.paragraph_format.page_break_before=True
    for w in a.find_class('weg'): m.alinea(w,'Wegwijzer');a.remove(w)
    m.deel(2);m.stuk(a)
  c=m.d.core_properties;c.title='Ons Biedboek';c.subject='Vijfkaart hoog met Multi';c.author='';c.last_modified_by='';c.comments='';c.keywords='';c.language='nl-NL';c.identifier=merk
  nu=datetime.now(ZoneInfo('UTC')).replace(tzinfo=None);c.created=c.modified=nu
  return m.d

if __name__=='__main__':
  merk=hashlib.sha256((pdf.document('')+open('word.py').read()).encode()).hexdigest()[:16]
  if os.path.exists(UIT) and '-f' not in sys.argv and Document(UIT).core_properties.identifier==merk: print('biedsysteem.docx is nog gelijk');sys.exit()
  office=os.environ.get('SOFFICE') or shutil.which('soffice') or shutil.which('libreoffice')
  if not office: raise SystemExit('Geen LibreOffice gevonden, nodig voor de bladzijdenummers. Zet het pad in de variabele SOFFICE.')
  from pypdf import PdfReader
  nu=datetime.now(ZoneInfo('Europe/Amsterdam'));stand=f"{nu.day} {'januari februari maart april mei juni juli augustus september oktober november december'.split()[nu.month-1]} {nu.year}"
  with tempfile.TemporaryDirectory() as d:
    for _ in range(4):   # herhalen tot de bladzijdenummers kloppen
      maak(stand,merk).save(d+'/a.docx')
      f=json.dumps({'ExportBookmarksToPDFDestination':{'type':'boolean','value':'true'}})
      subprocess.run([office,'-env:UserInstallation=file://'+d+'/u','--headless','--convert-to','pdf:writer_pdf_Export:'+f,'--outdir',d,d+'/a.docx'],check=True,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL,timeout=180)
      R=PdfReader(d+'/a.pdf');n={k.lstrip('/'):R.get_destination_page_number(x)+1 for k,x in R.named_destinations.items()}
      if n==blz: break
      blz.clear();blz.update(n)
    else: raise SystemExit('bladzijdenummers komen niet tot rust')
    if not n: raise SystemExit('geen bladzijdenummers gevonden')
    shutil.copy(d+'/a.docx',UIT)
    if os.environ.get('PROEF'): shutil.copy(d+'/a.pdf',os.environ['PROEF'])
  print('biedsysteem.docx',len(R.pages),'bladzijden')
