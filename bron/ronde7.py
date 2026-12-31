# Het besluit van 31 december 2026 (zevende ronde), na een melding over ♠ 752 ♥ B8542 ♦ AB7 ♣ H4: na hun zwakke 1SA volg je kwetsbaar pas vanaf 10 pt. Niet kwetsbaar blijft het 8-15 pt.
# KW10 zegt voor welke kleuren dat geldt. besluit.py zet er de tekst van de biedingen mee.
# Vragen waarbij de kwetsbaarheid uitmaakt (8 of 9 pt., ook in de vergelijking) zeggen nu dat je niet kwetsbaar bent. Daarna komen er zes vragen bij waarin je wel kwetsbaar bent (lijst _rd7).
import json,random,re
KW10='♣♦♥♠';NA='(1SA zwak)'
if __name__=='__main__':
  import bank,zijop
  from bank import Hd
  from basis4 import KWT
  U=json.load(open('vragen.json'));U.pop('_rd7',None);random.seed(20270401);n=0
  L=[q for l in U.values() for q in l if q['na']==NA]
  for q in L:
    b,p=q['bod'],Hd(q['h']).p;a=q.get('anders') or {}
    if b[0]=='2' and b[1] in KW10: assert q['waarom'].endswith('Dat is 8-15 pt.');q['waarom']=q['waarom'][:-1]+', kwetsbaar 10-15 pt.'
    ap=int(m[1]) if (m:=re.search(r'dus (\d+) pt',a.get('t',''))) else p
    if b[0]=='2' and b[1] in KW10 and p<10 or a.get('bod','')[:1]=='2' and a['bod'][1] in KW10 and ap<10: q['bij']+=' '+KWT(0);n+=1
  print(n,'vragen zeggen nu dat je niet kwetsbaar bent')
  had={tuple(q['h']) for q in L};nieuw=[]
  def vraag(s,g,b,w):
    while 1:
      h=bank.deal()
      if tuple(h.h) not in had and max(h.l)==h.n(s)==5 and h.l.count(5)==1 and g(h) and zijop.mag(NA,h)=={'2'+s}: break
    had.add(tuple(h.h));lang=sorted('♠♥♦♣',key=h.n,reverse=True)
    o=list(dict.fromkeys(['pas','dbl','2'+s,*('2'+x for x in lang),'2SA']))[:6]
    nieuw.append({'na':NA,'h':h.h,'bod':b,'waarom':w(h),'bij':'Zij openen een zwakke 1SA. Jij bent aan de beurt. '+KWT(1),'o':sorted(o,key=zijop.BOD.index),'vl':'nazwak1','so':'kwets' if b=='pas' else 'volg'})
  for s in KW10: vraag(s,lambda h:8<=h.p<=9,'pas',lambda h,s=s:f'5 krt. {s}, maar {h.p} pt. is te weinig: kwetsbaar volg je na hun zwakke 1SA vanaf 10 pt. Je past.')
  for s in KW10[-2:]: vraag(s,lambda h:h.p==10,'2'+s,lambda h,s=s:f'5 krt. {s} en 10 pt.: volgen met 2{s}. Kwetsbaar is dat 10-15 pt.')
  for q in nieuw: print('nieuw:',q['h'],q['bod'],q['o'],q['waarom'])
  U['_rd7']=nieuw;json.dump(U,open('vragen.json','w'),ensure_ascii=False,separators=(',',':'));print(len(nieuw),'vragen over kwetsbaar volgen na hun zwakke 1SA')
