"""Bewaakt biedsysteem-origineel.docx in de hoofdmap: het biedsysteem in de oorspronkelijke indeling, met de hand bijgehouden.
origineel.json bewaart hoe alle afspraken luidden toen het document voor het laatst is bijgewerkt. Is er een veranderd, dan stopt
het bouwen en noemt het de verschillen: werk het document bij (wordbewerk.py) en bevestig met python3 origineel.py -ok
Ook wijzigingen.py (het scherm Wijzigingen) moet dan een regel erbij hebben: -ok weigert als die lijst nog dezelfde is. Verandert er niets
aan het bieden, bijvoorbeeld alleen een spelfout, gebruik dan -ok -tekst.
Controleert ook dat er geen maker of bedrijf in de eigenschappen van het bestand staat."""
import hashlib,json,re,sys,zipfile
from keuzes import stelsel
DOC='../biedsysteem-origineel.docx';STAND='origineel.json'
def nu():
  t={k:' | '.join(str(r.get(v) or '') for v in('pt','tekst','verd')) for k,r in stelsel().items()}
  return {**t,**{'uitleg: '+c['naam']:json.dumps(c,ensure_ascii=False,sort_keys=True) for c in json.load(open('conventies.json'))}}
lijst=lambda:hashlib.sha1(json.dumps(__import__('wijzigingen').LIJST,ensure_ascii=False).encode()).hexdigest()[:10]
def eigenschappen():
  z=zipfile.ZipFile(DOC);x=''.join(z.read(n).decode() for n in('docProps/core.xml','docProps/app.xml'))
  vol=[t for t in('dc:creator','cp:lastModifiedBy','Company','Manager') if re.search(f'<{t}>[^<]+</{t}>',x)]
  if vol: raise SystemExit('Er kan een naam in de eigenschappen van biedsysteem-origineel.docx staan, maak ze leeg met python3 wordbewerk.py -leeg: '+', '.join(vol))
if __name__=='__main__':
  eigenschappen();n=nu()
  if '-ok' in sys.argv:
    o=json.load(open(STAND));w=o.pop('_wijzigingen','')
    if o!=n and w==lijst() and '-tekst' not in sys.argv: raise SystemExit('Er zijn afspraken veranderd, maar wijzigingen.py is nog dezelfde. Zet daar bovenaan wat het was en wat het nu is. Verandert er niets aan het bieden: python3 origineel.py -ok -tekst')
    json.dump({**n,'_wijzigingen':lijst()},open(STAND,'w'),ensure_ascii=False,indent=0,sort_keys=True);print('origineel: bijgewerkt en bevestigd')
  o=json.load(open(STAND));o.pop('_wijzigingen',None);v=[f'  {k}\n    was: {o.get(k)}\n    nu:  {n.get(k)}' for k in sorted({*o,*n}) if o.get(k)!=n.get(k)]
  if v: raise SystemExit(f'{len(v)} afspraken zijn veranderd. Werk biedsysteem-origineel.docx en wijzigingen.py bij en bevestig met: python3 origineel.py -ok\n'+'\n'.join(v))
