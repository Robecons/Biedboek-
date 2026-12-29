# Oefenvragen (lijst _bs7 in vragen.json) op de grens van afspraken die vaststaan: het zevende en laatste deel van Basis. De punten liggen steeds net op de rand.
# Eigen startgetal; het delen en de afleiders komen uit basis4.py. Draait na basis6.py. Weggelaten: alles waarover nog een voorstel openligt (steun die opnieuw geteld wordt in ♣/♦,
# na 1SA en na een volgbod, 3 krt. steun met een singleton, passen op 1♠, 15 pt. na een transfer), en 1SA met 8 pt.: wat matig is, bepaalt de speler zelf.
import json
import bank,besloten
besloten.derde()   # eerst de regels uit besloten.py, dan pas de besluiten van 28 en 29 december
import basis4,ronde3
from bank import P,hwd,xt
from ronde3 import voeg
ronde3.toepassen();bank.NAKIJK=True   # een 7 krt. is geen Multi
no4=lambda h:max(h.S,h.H)<4
# grenzen die in de afspraken staan, maar waar bank.py net niet komt
voeg('1SA',('3SA',lambda h:h.p==10 and no4(h) and h.q[0]==5,'10 pt. met een 5 krt. is goed genoeg: 3SA. Vanaf 11 pt. mag het met elke vlakke hand zonder vierkaart hoog.'))
voeg('2♣',('2♥',lambda h:h.p==14 and h.H>=3 and h.H>h.S,'14 pt. is nog geen 2SA, dat is 15+ pt. Voorkeur voor ♥, met minstens 3 kaarten.'),('2♠',lambda h:h.p==14 and h.S>=3 and h.S>h.H,'14 pt. is nog geen 2SA, dat is 15+ pt. Voorkeur voor ♠, met minstens 3 kaarten.'),
 ('2♦',lambda h:h.p==14 and h.S==h.H and max(h.D,h.C)<6,'14 pt. is nog geen 2SA, dat is 15+ pt. Geen voorkeur tussen ♥ en ♠: laat openaar kiezen.'))
voeg('2♦',('2♥',lambda h:h.p==14 and h.H<3,'14 pt. is nog geen 2SA, dat is 15+ pt. Geen steun in ♥: gewoon 2♥ als vraag.'),('2♠',lambda h:h.p==14 and h.H>=3 and h.S<3,'Steun in ♥ en 12-14 pt.: heeft partner ♥, dan is de manche kansrijk. Met ♠ mag hij passen.'))
for M in '♥♠':
  v=lambda h:h.p==15 and h.bal and 2<=h.S<=4 and 2<=h.H<=4
  e=P['2'+M];P['2'+M]=(lambda h,f=e[0],v=v:f(h) or v(h),tuple(e[1])+(('2SA',v,'15 pt. is precies genoeg: 2SA vraagt naar kracht en verdeling.'),))+tuple(e[2:])
PLAN=[]
def p(vl,so,na,b,q,f=None,w=None,kw=None,n=1): PLAN.append((vl,so,na,b,n,lambda h:h.p in(q if isinstance(q,tuple) else(q,)) and (not f or f(h)),kw,w))
G=lambda so,na,b,q,f=None: p('grens',so,na,b,q,f)
# na onze 1SA en 2SA
for m in '♣♦': G('sa','1SA','3SA',10,lambda h,m=m:h.n(m)==5)
for na in('1SA > 2♣','1SA > 3♣'):
  for b,q in((('2♦',14),('2♦',17),('2♥',17),('2♠',14)) if na[-2]=='2' else(('3♦',17),('3♥',14),('3♠',17),('3SA',17),('3SA',14))): G('sa',na,b,q)
G('sa','2SA','3SA',9);G('sa','2SA','3SA',5)
# na onze 2♣, 2♦, 2♥ en 2♠
for b in('2♥','2♠','2♦'): G('twee','2♣',b,14)
G('twee','2♣','2SA',15);G('twee','2♦','2♥',14);G('twee','2♦','2♠',14);G('twee','2♦','2SA',15);G('twee','2♥','2SA',15);G('twee','2♠','2SA',15)
# openaar na 1♦ - 2♣
for b,q in(('2♦',11),('2♦',14),('2♥',16),('2♠',16),('3♦',17),('3SA',18)): G('ruit','1♦ > 2♣',b,q,(lambda h:h.C<4) if b!='2♠' else(lambda h:h.C<4 and h.S==4))
# wij openen, zij volgen
for na,b,q,f in(('1♣ > (1♦)','dbl',6,None),('1♣ > (1♦)','1♥',6,None),('1♣ > (1♠)','2♥',11,None),('1♣ > (1♠)','2♦',8,None),('1♦ > (2♣)','dbl',6,None),('1♦ > (2♣)','2♥',11,None),('1♦ > (2♣)','2♠',8,None),
 ('1♥ > (1♠)','2♣',11,None),('1♥ > (2♣)','2♦',11,None),('1♥ > (2♦)','3♣',8,None),('1♥ > (2♣)','3SA',15,None),('1♥ > (1♠)','3SA',15,None),('1♣ > (1SA)','pas',10,lambda h:h.C<4),('1♥ > (1SA)','dbl',11,None)): p('grens2','volg',na,b,q,f)
# ons tweede bod en het vervolg
for m,M in('♣♥','♦♠'):
  p('na1lsa','een',f'1{m} > 1SA','pas',12);p('na1lsa','zes',f'1{m} > 1SA','2'+m,14);p('na1lsa','zes',f'1{m} > 1SA','3'+m,17);p('na1lsa','rev',f'1{m} > 1SA','2'+M,19)
  p('na2laag','pas',f'1{m} > 1{M} > 2{m}','pas',6);p('na2laag','sa',f'1{m} > 1{M} > 2{m}','2SA',12);p('na2laag','openaar',f'1{m} > 1{M} > 2{m} > 2SA','3SA',14)
  n=f'1{m} > 1♥ > 1♠';T=lambda h:hwd(h)+xt(h,'♠',4)
  p('na1sa2','steun',n,'2♠',(7,8,9),lambda h,T=T:T(h)==10);p('na1sa2','steun',n,'3♠',(8,9,10,11),lambda h,T=T:T(h)==12)
  p('na1sa2','uitn',n+' > 1SA > 2SA','pas',8);p('na1lsa','na1s',n+' > 1SA','pas',12);p('na1lsa','na1s',n+' > 1SA','pas',15)
  p('her2','tweede',f'1{m} > 1{M}','2♦' if m=='♣' else '2♥',19)
p('na1lsa','na1s','1♣ > 1♥ > 1♠ > 1SA','2SA',17)
for o in '♣♥': p('na1sa4','sa',f'1{o} > 1SA > 2SA','3SA',10)
for o,s in('♥♣','♠♥'):
  n=f'1{o} > 1SA > 2{s}';p('na1sa4','kleur',n,'pas',8);p('na1sa4','kleur',n,'2'+o,8);p('na1sa4','kleur',n,'2SA',10,lambda h:h.H<5)
for o,s,t in('♥♣♦','♠♦♣'): p('na1hsa','kleur',f'1{o} > 1SA','2'+o,14);p('na1hsa','tweede',f'1{o} > 1SA','2'+s,17);p('na1hsa','tweede',f'1{o} > 1SA','3'+t,19)
# zij openen
V=lambda so,na,b,q,w,kw=None: p({'(1':'naop','(2':'nazwak2'}[na[:2]] if 'SA' not in na else 'nazwak1',so,na,b,q,(lambda h:h.q[0]==5) if so=='licht' else None,w,kw)
for na,b in(('(1♣)','1♥'),('(1♦)','1♠')): V('licht',na,b,6,lambda h,b=b:f'5 krt. {b[1]} en 6 pt.: volgen met {b}. Ben je niet kwetsbaar, dan kan dat vanaf 6 pt.',0)
for na,b,q in(('(1♣)','1♠',15),('(1♠)','2♥',15),('(1♦)','2♣',15),('(1♥)','2♣',8)): V('volg' if q==15 else 'licht',na,b,q,lambda h,b=b,q=q:f'5+ krt. {b[1]} en {q} pt.: volgen met {b}. Op {b[0]}-niveau is dat {"8-15" if b[0]=="2" else "6-15"} pt.'+(' Vanaf 16 pt. doubleer je eerst.' if q==15 else ''))
V('spring','(1♣)','2♦',10,lambda h:'6 krt. ♦ en 10 pt.: springen naar 2♦. Dat is 6-10 pt.',0);V('spring','(1♥)','2♠',8,lambda h:'6 krt. ♠ en 8 pt.: springen naar 2♠. Dat is 8-11 pt.',0)
for s,q in('♣',8),('♥',8),('♦',15): V('volg','(1SA zwak)','2'+s,q,lambda h,s=s,q=q:f'5+ krt. {s} en {q} pt.: volgen met 2{s}. Dat is 8-15 pt.')
V('volg','(2♦ zwak)','3♥',15,lambda h:'Goede 6 krt. ♥ en 15 pt.: springen naar 3♥. Dat is 12-15 pt.')
# de sprong naar 3♣ of 3♦: kwetsbaar vanaf 8 pt., anders vanaf 6. Kwetsbaar met 6-7 pt. is het 1SA
S6=lambda M,m:(lambda h:h.n(m)==6 and h.n(M)<3 and max(h.S,h.H,h.D if m=='♣' else h.C)<4 and 6<=h.p<=7)
KW=[[],[]]
for M in '♥♠':
  for m in '♣♦':
    KW[0].append(('grens','kwets','1'+M,'3'+m,1,S6(M,m),None,lambda h,m=m:f'6 krt. {m} en {h.p} pt.: de sprong naar 3{m}. Ben je niet kwetsbaar, dan is dat 6-11 pt.; kwetsbaar 8-11 pt.'))
    KW[1].append(('grens','kwets','1'+M,'1SA',1,S6(M,m),None,lambda h,m=m:f'6 krt. {m}, maar {h.p} pt.: kwetsbaar is de sprong naar 3{m} pas vanaf 8 pt. Je biedt 1SA, 6-10 pt. zonder steun.'))
def lijst():
  L=basis4.maaklijst((),PLAN,20270107)
  for kw in(0,1):
    oud={'1'+M:P['1'+M] for M in '♥♠'}
    for M in '♥♠':
      voeg('1'+M,*[('1SA' if kw else '3'+m,S6(M,m),'') for m in '♣♦'])
    l=basis4.maaklijst([tuple(q['h']) for q in L],KW[kw],20270108+kw);P.update(oud)
    for q in l: q['bij']='Partner opent. '+basis4.KWT(kw)
    L+=l
  return L
if __name__=='__main__':
  U=json.load(open('vragen.json'));U.pop('_bs7',None);sl=lambda q:q['na']+q.get('tekst','')+q['bod']+'.'.join(q.get('h') or [])
  had={sl(q) for l in U.values() for q in l};L=lijst();assert not had&{sl(q) for q in L} and len({sl(q) for q in L})==len(L)
  U['_bs7']=L;json.dump(U,open('vragen.json','w'),ensure_ascii=False,separators=(',',':'));print(len(L),'vragen op de grens van vaste afspraken')
