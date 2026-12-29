# Oefenvragen (lijst _bs9 in vragen.json) over de slechte 6 krt. ♥/♠ na partners 1♣/1♦: kwetsbaar spring je niet, maar bied je eerst 1♥/1♠ en daarna 2♥/2♠. Het negende deel van Basis.
# Eigen startgetal; het delen en de afleiders komen uit basis4.py, de regels uit ronde4.py. Draait na basis8.py.
# Alleen duidelijke gevallen: slecht is hier een 6 krt. zonder aas, heer of vrouw. Waar de grens precies ligt, is niet vastgelegd.
import json
import bank,besloten
besloten.derde()   # eerst de regels uit besloten.py, dan pas de besluiten van 28 en 29 december
import basis4,ronde4
from bank import P,O,gd
ronde4.toepassen();bank.NAKIJK=True   # een 7 krt. is geen Multi
PLAN=[]
for M in '♥♠':
  zes=lambda h,M=M:h.n(M)==6 and h.n(O[M])<4 and 6<=h.p<=10
  slecht=lambda h,M=M,zes=zes:zes(h) and not set(h.k(M))&set('AHV')
  for m in '♣♦':
    n='1'+m;f,r=P[n][:2]
    # kwetsbaar: springen met een goede kleur, met een slechte kleur eerst 1♥/1♠; daartussen geen bod
    P[n]=(f,tuple((b,(lambda h,g=g,M=M:g(h) and gd(h,M)) if b=='2'+M else g,t) for b,g,t in r)+(('1'+M,slecht,''),))+tuple(P[n][2:])
    PLAN.append(('antwpas','zes',n,'1'+M,1,slecht,1,lambda h,M=M:f'6 krt. {M} en {h.p} pt., maar je bent kwetsbaar en je kleur is slecht. Je springt dan niet naar 2{M}: eerst 1{M}, en daarna 2{M}.'))
    n=f'1{m} > 1{M} > 2{m}';f,r=P[n][:2];kort=lambda h,m=m,s=slecht:s(h) and h.n(m)<3   # met steun in ♣/♦ is passen ook te verdedigen
    P[n]=(lambda h,f=f,s=kort:f(h) or s(h),tuple((b,lambda h,g=g,f=f:f(h) and g(h),t) for b,g,t in r)+(('2'+M,kort,''),))+tuple(P[n][2:])
    PLAN.append(('na2laag','zes',n,'2'+M,2,kort,1,lambda h,M=M:f'6 krt. {M} en {h.p} pt.: 2{M}, om te spelen. Kwetsbaar en met deze slechte kleur sprong je niet meteen naar 2{M}. Openaar past.'))
if __name__=='__main__':
  U=json.load(open('vragen.json'));U.pop('_bs9',None);sl=lambda q:q['na']+q.get('tekst','')+q['bod']+'.'.join(q.get('h') or [])
  had={sl(q) for l in U.values() for q in l};L=basis4.maaklijst((),PLAN,20270229);assert not had&{sl(q) for q in L} and len({sl(q) for q in L})==len(L)
  for q in L:
    q['bij']+=' '+basis4.KWT(1)
    if q['na'] in('1♣','1♦') and '2'+q['bod'][1] not in q['o']: q['o']=sorted([*q['o'][:5],'2'+q['bod'][1]],key=basis4.BOD.index)
    assert q['bod'] in q['o'] and ('2'+q['bod'][1]) in q['o'] and len(set(q['o']))==len(q['o'])
  U['_bs9']=L;json.dump(U,open('vragen.json','w'),ensure_ascii=False,separators=(',',':'));print(len(L),'vragen over een slechte 6 krt. ♥/♠')
