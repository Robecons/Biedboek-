# Draai vanuit de map bron, na maak.sh: geeft regels.js (de app) precies dezelfde biedingen en uitleg als de Python-regels?
import json,random,subprocess,sys,os
sys.path.insert(0,'.')
import partij as p
random.seed(int(sys.argv[1]) if len(sys.argv)>1 else 7)
NA=['']+list(p.Q);raak={n:0 for n in NA};N=16000;H=[]
for i in range(N):   # de helft met een voorkeur voor honneurs, anders komen de regels voor sterke handen te weinig aan bod
  c=random.sample(p.DECK,13) if i%2 else sorted(p.DECK,key=lambda k:random.random()**(1+3*random.random()*('AHVB'.find(k[1])>=0)))[-13:]
  H.append(p.hand(c).h)
sc='''global.window={};require(process.cwd()+'/regels.js');const R=window.REGELS,[NA,H]=JSON.parse(require('fs').readFileSync(0));
const uit=H.map(h=>{const x=R.hand(h),u={};NA.forEach((n,i)=>{for(const kw of n?[0]:[0,1]){const b=R.bod(n,x,kw);if(b)u[i+'.'+kw]=b}});return JSON.stringify(u)});process.stdout.write(uit.join('\\n'))'''
r=subprocess.run(['node','-e',sc],input=json.dumps([NA,H]),capture_output=True,text=True);assert not r.returncode,r.stderr[-900:]
fout=0
for h,js in zip(H,r.stdout.split('\n'),strict=True):
  js=json.loads(js);x=p.Hd(h);py={}
  for i,n in enumerate(NA):
    for kw in((0,) if n else (0,1)):
      b=p.bod(n,x,kw)
      if b: py[f'{i}.{kw}']=list(b);raak[n]+=1
  if py!=js:
    fout+=1
    if fout<6: print('VERSCHIL',h,[(NA[int(k.split('.')[0])],py.get(k),js.get(k)) for k in {**py,**js} if py.get(k)!=js.get(k)][:3])
nooit=[n for n in NA if not raak[n]]
print(N,'handen,',len(NA),'biedverlopen,',sum(raak.values()),'biedingen vergeleken; niet geraakt:',nooit);print('fouten',fout+len(nooit));sys.exit(bool(fout or nooit))
