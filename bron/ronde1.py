# De besluiten van 28 december 2026, eerste ronde. Dit bestand maakt geen eigen lijst: het verbetert de vragen die door de besluiten niet meer klopten.
# De nieuwe regels staan bij de oude in bank.py, besloten.py en tussen.py en gaan aan met bank.DEC28. Dat gebeurt pas als alle oudere vragen zijn getrokken.
# Zo houden alle vragen die nog goed zijn hun sleutel, en houdt iedereen zijn voortgang.
import json,random,re
import bank
from bank import P,Hd,HP,SU,RK
def open1k(h): return not(h.D==h.C>=4 or h.p==19 and h.bal and h.D<4)   # 4-4 in ♣/♦ opent 1♦; vlak 19 zonder 4 krt. ♦ opent 2SA
def aanzet(na): return len([b for b in na.split(' > ') if b[0]!='('])   # hoeveel keer wij al hebben geboden
def toepassen():
  """zet de nieuwe regels aan, ook voor partij.py; na derde() uit besloten.py"""
  bank.DEC28=True
  for na,e in list(P.items()):
    if e and na.startswith('1♣') and aanzet(na)%2==0: P[na]=(lambda h,f=e[0]:open1k(h) and f(h),)+tuple(e[1:])
BOD=lambda x:-1 if x=='pas' else 0 if 'dbl' in x else int(x[0])*5+'♣♦♥♠S'.index(x[1]) if x[0].isdigit() else 50   # 50: steun, nieuwe kleur, cuebid
def ander(q):   # de hand waar "Had je ..." over gaat
  t=q['anders']['t'];g=[list(x) for x in q['h']]
  if m:=re.match(r'Had je (.)(10|.) in plaats van (.)(10|.),',t):
    s=SU.index(m[1]);g[s].remove(m[4].replace('10','T'));g[s].append(m[2].replace('10','T'))
  else:
    m=re.match(r'Had je één (.) meer en één (.) minder',t);a,b=SU.index(m[1]),SU.index(m[2]);k=[x for x in g[b] if x not in HP][-1]
    g[b].remove(k);g[a].append([x for x in '98765432' if x not in g[a]][-1])
  return Hd([''.join(sorted(x,key=RK.index)) for x in g])
def herstel(zaad,titel,aan,klopt=lambda na,h:True,uitleg=False,basis=None,streng=lambda na:False):
  """verbetert de vragen die na aan() niet meer kloppen. klopt(na,h): kan deze hand nog zo ver zijn gekomen? basis: de besluiten die al in de vragen zitten. streng(na): hier geldt alleen wat de nieuwe regels zeggen, ook als de oude regels de vraag niet kenden. uitleg: ook de uitleg vernieuwen als alleen die is veranderd"""
  from besloten import derde
  import tussen,antw   # vullen de regels in bank.P aan
  from keuzes import stelsel
  bank.NAKIJK=True;derde();basis and basis();S=stelsel();U=json.load(open('vragen.json'));random.seed(zaad)
  A=[(k,q) for k,l in U.items() for q in l if 'h' in q and not q.get('kop') and q['na'] and P.get(q['na'])]
  # besloten.py en tussen.py vullen regels aan bij biedverlopen die bank.py al kende; daarom eerst kijken wat er vóór deze ronde uitkwam
  oud={id(q):bank.een(q['na'],Hd(q['h'])) for _,q in A}
  def want(q): h=Hd(q['h']);w=next((r[2] for r in P[q['na']][1] if r[0]==q['bod'] and r[1](h)),'');return w(h) if callable(w) else w
  oudw={id(q):want(q) for _,q in A} if uitleg else {}
  al={id(q) for _,q in A if uitleg and q.get('anders') and bank.een(q['na'],ander(q))!=q['anders']['bod']}   # de vergelijking komt uit eigen regels, zoals in zijop.py
  aan()
  zien={};n=[0,0,0,0]
  for _,q in A: zien.setdefault(q['na'],set()).add(tuple(q['h']))
  for k,q in A:
    na=q['na'];h=Hd(q['h']);b=bank.een(na,h);fout=oud[id(q)]==q['bod']!=b or streng(na) and q['bod']!=b
    if aanzet(na)%2==0: fout=fout or not klopt(na,h)
    if (na,q['bod']) in bank.LATER:
      m=re.match(r'(\d+)-(\d+)$',(S.get(f'{na} > {q["bod"]}') or S[f'{na.replace(" > (dbl)","")} > {q["bod"]}'])['pt']);fout=fout or not int(m[1])<=h.p<=int(m[2])
    if fout:
      if b:   # zelfde hand, ander bod
        print('verbeterd:',k,na,q['h'],q['bod'],'wordt',b)
        w=next(r[2] for r in P[na][1] if r[0]==b and r[1](h));q.pop('anders',None);z=bank.anders(na,h,b)
        q['o']=sorted(dict.fromkeys([*q['o'],b,*([z['bod']] if z else [])]),key=BOD)
        while len(q['o'])>6: q['o'].remove(next(x for x in q['o'][::-1] if x not in(b,q['bod'],z and z['bod'])))
        q.update(bod=b,waarom=w(h) if callable(w) else w,**({'anders':z} if z else {}))
        if q.get('cv'): q['cv']=tussen.CV.get(na,{}).get(b) or q.pop('cv')
        if q.get('cv') is None: q.pop('cv',None)
        n[0]+=1
      else:
        z=bank.maak(na,q['bod'],zien[na]);assert z,('geen hand',na,q['bod']);print('andere hand:',k,na,q['h'],q['bod'],'wordt',z['h'])
        if 'pas-pas' in na: z.pop('bij',None)
        q.pop('anders',None);q.update(z);n[1]+=1
    elif id(q) not in al and q.get('anders') and bank.een(na,h)==q['bod'] and bank.een(na,ander(q))!=q['anders']['bod']:   # de vergelijkingshand klopt niet meer
      q.pop('anders');z=bank.anders(na,h,q['bod']);n[2]+=1
      if z:
        q['anders']=z
        if z['bod'] not in q['o']: q['o']=sorted([*q['o'],z['bod']],key=BOD)
    if not fout and oudw.get(id(q)) and oudw[id(q)] in q['waarom'] and (w:=want(q)) and w!=oudw[id(q)]: q['waarom']=q['waarom'].replace(oudw[id(q)],w);n[3]+=1
    assert q['bod'] in q['o'] and len(set(q['o']))==len(q['o'])<=7,q
    r=S.get(f'{na} > {q["bod"]}');h=Hd(q['h']);m=r and (na,q['bod']) in bank.LATER and re.match(r'(\d+)-(\d+)$',r['pt'])
    assert not m or int(m[1])<=h.p<=int(m[2]),('buiten',q)
  sl=[q['na']+q.get('tekst','')+q['bod']+'.'.join(q.get('h') or []) for _,q in A];assert len(sl)==len(set(sl)),'dubbele vraag'
  json.dump(U,open('vragen.json','w'),ensure_ascii=False,separators=(',',':'));print(f'{titel}: {n[0]} verbeterd, {n[1]} andere hand, {n[2]} andere vergelijking'+(f', {n[3]} andere uitleg' if uitleg else ''))
if __name__=='__main__': herstel(20270115,'ronde van 28 december',toepassen,lambda na,h:not na.startswith('1♣') or open1k(h))
