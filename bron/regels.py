# Zet de biedregels van partij.py om naar JavaScript (regels.js), zodat de app zelf spellen kan delen en uitbieden.
# De regels blijven in Python staan; hier wordt niets aan de afspraken toegevoegd. test/regels.py vergelijkt beide versies hand voor hand.
import ast,json,types,sys
import partij,bank
from partij import Q,KIND,SYS,vast,merk,openen,openhand,owhy,stil,afs,ALIAS,OPENT,zstil
BOMEN={}
def boom(f):   # het stuk broncode dat bij een functie hoort
  c=f.__code__;fn=c.co_filename
  if fn not in BOMEN: BOMEN[fn]=[n for n in ast.walk(ast.parse(open(fn).read())) if isinstance(n,(ast.Lambda,ast.FunctionDef))]
  if c.co_name!='<lambda>': return next(n for n in BOMEN[fn] if isinstance(n,ast.FunctionDef) and n.name==c.co_name and n.lineno==c.co_firstlineno)
  p=[x for x in c.co_positions() if x[0] and x[3]];a=min((x[0],x[2]) for x in p);z=max((x[1],x[3]) for x in p)
  l=[n for n in BOMEN[fn] if isinstance(n,ast.Lambda) and (n.body.lineno,n.body.col_offset)==a and (n.body.end_lineno,n.body.end_col_offset)==z]
  assert len(l)==1,(fn,a,z,len(l));return l[0]
UIT={};NAAM={}   # javascript van een functie -> naam
J=lambda v:json.dumps(v,ensure_ascii=False)
def waarde(v):
  if v is bank.P: return 'P'   # regels die naar andere regels verwijzen: P staat als geheel in de uitvoer
  if isinstance(v,types.FunctionType): return functie(v)
  if v is None or isinstance(v,(bool,int,str)): return J(v)
  if isinstance(v,(tuple,list,set)): return '['+','.join(map(waarde,v))+']'
  if isinstance(v,dict): return '{'+','.join(f'{J(str(k))}:{waarde(x)}' for k,x in v.items())+'}'
  if isinstance(v,types.BuiltinMethodType) and v.__name__=='index' and isinstance(v.__self__,str): return f'(x=>{J(v.__self__)}.indexOf(x))'
  raise TypeError(v)
def functie(f):
  if id(f) in NAAM: return NAAM[id(f)][0]
  n=boom(f);a=n.args;zelf=dict(zip(f.__code__.co_freevars,f.__closure__ or ()))
  def vrij(x):
    if x in zelf: return zelf[x].cell_contents
    if x in f.__globals__: return f.__globals__[x]
    raise NameError((x,f.__code__.co_filename,n.lineno))
  js=Om(vrij).fun(n,[waarde(d) for d in f.__defaults__ or ()])
  if js not in UIT: UIT[js]=f'f{len(UIT)}'
  NAAM[id(f)]=(UIT[js],f);return UIT[js]   # f bewaren, anders kan zijn id opnieuw gebruikt worden
OPS={ast.Add:'+',ast.Sub:'-',ast.Mult:'*',ast.Mod:'%'};VGL={ast.Lt:'<',ast.LtE:'<=',ast.Gt:'>',ast.GtE:'>='}
BI={'len':'len','sum':'som','min':'min','max':'max','sorted':'sorteer','any':'een','all':'alle','str':'String','list':'lijst','set':'uniek','bool':'waar','enumerate':'genummerd','abs':'Math.abs'}
class Om:   # Python naar JavaScript, alleen wat in de regels voorkomt; al het andere is een fout
  def __init__(s,vrij): s.vrij=vrij;s.lok=[]
  def fun(s,n,std):
    a=[x.arg for x in n.args.args];assert not(n.args.vararg or n.args.kwarg or n.args.kwonlyargs)
    s.lok.append(set(a));k=len(a)-len(std);p='('+','.join(x+'_'+('='+std[i-k] if i>=k else '') for i,x in enumerate(a))+')=>'
    r=p+(s.e(n.body) if isinstance(n,ast.Lambda) else '{'+s.blok(n.body)+'}');s.lok.pop();return r
  def blok(s,l): return ''.join(map(s.st,l))
  def zet(s,t):
    if isinstance(t,ast.Tuple): return '['+','.join(map(s.zet,t.elts))+']'
    s.lok[-1].add(t.id);return t.id+'_'
  def st(s,n):
    if isinstance(n,ast.Return): return 'return '+(s.e(n.value) if n.value else 'null')+';'
    if isinstance(n,ast.Assign):
      w=s.e(n.value);return ''.join(f'var {s.zet(t)}={w};' for t in n.targets)
    if isinstance(n,ast.AugAssign): return f'{n.target.id}_=plus({n.target.id}_,{s.e(n.value)});' if isinstance(n.op,ast.Add) else s.nee(n)
    if isinstance(n,ast.If): return f'if({s.b(n.test)}){{{s.blok(n.body)}}}'+(f'else{{{s.blok(n.orelse)}}}' if n.orelse else '')
    if isinstance(n,ast.For): w=s.e(n.iter);return f'for(var {s.zet(n.target)} of {w}){{{s.blok(n.body)}}}'
    if isinstance(n,ast.FunctionDef): s.lok[-1].add(n.name);return f'var {n.name}_={s.fun(n,[s.e(d) for d in n.args.defaults])};'
    s.nee(n)
  def nee(s,n): raise NotImplementedError(ast.unparse(n)[:200])
  def b(s,n):   # als voorwaarde: een lege lijst is in JavaScript waar, in Python niet
    if isinstance(n,(ast.Compare,ast.BoolOp)) or isinstance(n,ast.UnaryOp): return s.e(n)
    return f'waar({s.e(n)})'
  def e(s,n):
    t=type(n)
    if t is ast.Constant: return waarde(n.value)
    if t is ast.Name:
      if any(n.id in l for l in s.lok): return n.id+'_'
      return BI[n.id] if n.id in BI else waarde(s.vrij(n.id))
    if t is ast.Attribute:
      if isinstance(n.value,ast.Name) and not any(n.value.id in l for l in s.lok) and isinstance(m:=s.vrij(n.value.id),types.ModuleType): return waarde(getattr(m,n.attr))
      return f'{s.e(n.value)}.{n.attr}'
    if t is ast.BoolOp: o=' && ' if isinstance(n.op,ast.And) else ' || ';return '('+o.join([*map(s.b if any(isinstance(x,(ast.Name,ast.Subscript,ast.List)) for x in n.values) else s.e,n.values[:-1]),s.e(n.values[-1])])+')'
    if t is ast.UnaryOp:
      if isinstance(n.op,ast.Not): return f'!{s.b(n.operand)}'
      if isinstance(n.op,ast.USub): return f'(-{s.e(n.operand)})'
    if t is ast.IfExp: return f'({s.b(n.test)}?{s.e(n.body)}:{s.e(n.orelse)})'
    if t is ast.BinOp:
      a,b=s.e(n.left),s.e(n.right)
      if isinstance(n.op,ast.Add): return f'plus({a},{b})'
      if isinstance(n.op,ast.BitAnd): return f'snij({a},{b})'
      if type(n.op) in OPS: return f'({a}{OPS[type(n.op)]}{b})'
    if t is ast.Compare:
      l=[n.left,*n.comparators];r=[]
      for x,o,y in zip(l,n.ops,l[1:]):
        x,y=s.e(x),s.e(y)
        r.append(f'{x}{VGL[type(o)]}{y}' if type(o) in VGL else {ast.Eq:f'gelijk({x},{y})',ast.Is:f'gelijk({x},{y})',ast.NotEq:f'!gelijk({x},{y})',ast.IsNot:f'!gelijk({x},{y})',ast.In:f'zit({x},{y})',ast.NotIn:f'!zit({x},{y})'}[type(o)])
      return '('+' && '.join(r)+')'
    if t is ast.Subscript:
      if isinstance(n.slice,ast.Slice):
        assert not n.slice.step;a=[s.e(x) if x else 'undefined' for x in(n.slice.lower,n.slice.upper)];return f'{s.e(n.value)}.slice({",".join(a)})'
      return f'op({s.e(n.value)},{s.e(n.slice)})'
    if t is ast.Call:
      f=n.func;a=[s.e(x) for x in n.args]
      if n.keywords: assert isinstance(f,ast.Name) and f.id=='sorted' and [k.arg for k in n.keywords]==['reverse'];return f'sorteer({a[0]},true)'
      if isinstance(f,ast.Attribute):
        if f.attr=='join': return f'lijst({a[0]}).join({s.e(f.value)})'
        if f.attr=='replace': return f'{s.e(f.value)}.replaceAll({",".join(a)})'
        if f.attr=='index': return f'{s.e(f.value)}.indexOf({",".join(a)})'
        if f.attr=='get': return f'haal({",".join([s.e(f.value)]+a)})'
        if f.attr=='count': return f'tel({s.e(f.value)},{a[0]})'
      return f'{s.e(f)}({",".join(a)})'
    if t is ast.JoinedStr: return '['+','.join(J(x.value) if isinstance(x,ast.Constant) else s.e(x.value) for x in n.values)+"].join('')"
    if t in(ast.List,ast.Tuple,ast.Set): return '['+','.join(('...' if isinstance(x,ast.Starred) else '')+s.e(x.value if isinstance(x,ast.Starred) else x) for x in n.elts)+']'
    if t is ast.Dict: return '{'+','.join(f'[{s.e(k)}]:{s.e(v)}' for k,v in zip(n.keys,n.values))+'}'
    if t in(ast.ListComp,ast.GeneratorExp,ast.SetComp):
      s.lok.append(set());k=''
      for g in n.generators:
        w=s.e(g.iter);k+=f'for(const {s.zet(g.target)} of {w})'+''.join(f'if({s.b(i)})' for i in g.ifs)
      r=f'(()=>{{const u=[];{k}u.push({s.e(n.elt)});return u}})()';s.lok.pop();return r
    if t is ast.Lambda: return '('+s.fun(n,[s.e(d) for d in n.args.defaults])+')'
    s.nee(n)
# Kleine hulpjes die doen wat Python doet, en de hand (Hd in bank.py)
KOP=r'''// Gemaakt door bron/regels.py uit de biedregels. Niet met de hand wijzigen.
window.REGELS=(()=>{
const waar=x=>Array.isArray(x)?x.length>0:!!x,lijst=x=>[...x],uniek=x=>[...new Set(x)],genummerd=x=>[...x].map((v,i)=>[i,v]),snij=(a,b)=>a.filter(x=>b.includes(x)),len=x=>x.length,een=l=>l.some(waar),alle=l=>l.every(waar),som=l=>l.reduce((a,b)=>a+Number(b),0),op=(l,i)=>l[i<0?l.length+i:i],haal=(d,k,s=null)=>k in d?d[k]:s;
const min=(...a)=>Math.min(...(a.length>1?a:a[0])),max=(...a)=>Math.max(...(a.length>1?a:a[0])),sorteer=(l,om)=>{const r=[...l].sort((a,b)=>a<b?-1:a>b?1:0);return om?r.reverse():r};
const plus=(a,b)=>Array.isArray(a)?[...a,...b]:a+b,gelijk=(a,b)=>Array.isArray(a)&&Array.isArray(b)?a.length===b.length&&a.every((x,i)=>gelijk(x,b[i])):a===b,zit=(x,l)=>typeof l==='string'?l.includes(x):Array.isArray(l)?l.some(y=>gelijk(x,y)):x in l,tel=(l,x)=>typeof l==='string'?l.split(x).length-1:l.filter(y=>gelijk(x,y)).length;
const KL='♠♥♦♣',RK='AHVBT98765432',HP={A:4,H:3,V:2,B:1};
class Hd{constructor(h){this.h=h;this.l=h.map(x=>x.length);[this.S,this.H,this.D,this.C]=this.l;let p=0;for(const x of h)for(const k of x)p+=HP[k]||0;this.p=p;const q=this.q=[...this.l].sort((a,b)=>b-a);this.bal=q[3]>=2&&q[2]>=3&&q[0]<=5;this.r20=p+q[0]+q[1]-h.filter(x=>x==='H'||x==='V'||x==='B').length>=20}
n(x){return this.l[KL.indexOf(x)]}k(x){return this.h[KL.indexOf(x)]}st(x){const k=this.k(x);return k.includes('A')||k.includes('H')&&k.length>1||k.includes('V')&&k.length>2}nost(x){return!this.st(x)&&!(this.k(x).length>3&&this.k(x).includes('B'))}}
'''
STAART=r'''// Het bod van het biedboek met de uitleg, of null als er geen eenduidige afspraak is. Zelfde stappen als bod() in partij.py
const bod=(na,h,kw)=>{if(!na){const b=openen(h,kw);return b?[b,b==='2SA'&&h.p===19?'19 pt., evenwichtig, zonder 4 krt. ♦ en zonder 5 krt. hoog: 2SA.':owhy(b,kw)(h)]:null}
 const e=Q[na];if(!e||!waar(e[0](h))||waar(openhand(na,h)))return null;let g=null;
 for(const r of e[1])if(waar(r[1](h))){if(g&&g[0]!==r[0])return null;g=g||r}
 if(!g)return null;const w=typeof g[2]==='function'?g[2](h):g[2];return[g[0],e[2]?w+' '+e[2](h).replaceAll('Neem aan: na','Na'):w]};
const R=[];for(let s=0;s<4;s++)for(const k of RK)R.push([s,k]);
const schud=c=>{for(let i=c.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[c[i],c[j]]=[c[j],c[i]]}return c};
const hand=c=>{const h=[[],[],[],[]];for(const[s,k]of c)h[s].push(k);return new Hd(h.map(x=>x.sort((a,b)=>RK.indexOf(a)-RK.indexOf(b)).join('')))};
// start: de opening van de tegenpartij, of niets als wij openen. mag(na): zolang dit waar is, gaat het uitbieden door. Geeft het hele biedverloop, of null. Met half mag het ook stoppen waar geen afspraak meer is
const lijn=(H,kw,mag,half,start='')=>{let na=start;for(let i=0;i<14;i++){const r=bod(na,H[i%2],kw);if(!r)return half&&na!==start?na:null;if(na===start&&r[0]==='pas')return null;na=(na?na+' > ':'')+r[0];if(!mag(na))return null;if(r[0]==='pas')return na}return null};
// Deelt tot het biedboek een spel helemaal kan uitbieden en goed(biedverloop) klopt; na ms milliseconden null.
// Z: openingen van de tegenpartij om uit te kiezen ('' is: wij openen). Per keer staat er een vast, zodat zeldzame openingen ook aan bod komen
const deel=(mag,goed,half=false,ms=4000,Z=[''])=>{const t=Date.now();let n=0,z=schud([...Z])[0],tz=t;do{if(Date.now()-tz>700){z=schud([...Z])[0];tz=Date.now()}for(let j=0;j<200;j++){n++;const c=schud([...R]),H=[hand(c.slice(0,13)),hand(c.slice(13,26))],kw=Math.random()<.4?1:0,l=lijn(H,kw,mag,half,z);if(!l||!goed(l))continue;
 const r=c.slice(26);for(let i=0;i<(z?300:60);i++){const T=[hand(r.slice(0,13)),hand(r.slice(13))];if(z?waar(OPENT[z](T[0]))&&waar(zstil(T[1],z)):T.every(x=>waar(stil(x)))){const jij=Math.random()<.5?1:0;
   // hun openaar zit rechts van wie van ons als eerste biedt
   if(z&&!jij)T.reverse();return{kw,jij,l,z,h:[H[jij].h,T[0].h,H[1-jij].h,T[1].h],n}}schud(r)}}}while(Date.now()-t<ms);return null};
return{bod,deel,merk,plek,stop,als,Z:Object.keys(OPENT),hand:h=>new Hd(h)}})();
'''
if __name__=='__main__':
  import bundel
  q='const Q={'+',\n'.join(f'{J(na)}:[{waarde(a)},[{",".join(f"[{J(b)},{waarde(w)},{waarde(u)}]" for b,w,u in rs)}],{waarde(ex)}]' for na,(a,rs,ex) in Q.items())+'};\n'
  pp='const P={'+',\n'.join(f'{J(na)}:{waarde(e)}' for na,e in bank.P.items() if e and na and na[0]!='#' and '(' not in na)+'};\n'
  rest=f'const openen={waarde(openen)},owhy={waarde(owhy)},openhand={waarde(openhand)},stil={waarde(stil)},OPENT={waarde(OPENT)},zstil={waarde(zstil)},als={J(ALIAS)};\n'
  # alles wat in een hele bieding kan voorkomen, met de code van de afspraak; '!' is nog niet vastgesteld
  st=[('',b) for b in KIND['']]+[(na,r[0]) for na,(_,rs,_) in Q.items() for r in rs]
  k=lambda na,b:(na+' > ' if na else '')+b
  alle=dict.fromkeys([k(na,b) for na,b in st]+[k(na,b) for na,l in KIND.items() for b in l]+list(ALIAS))
  M={x:merk(x) if vast(SYS[afs(x)]) else '!' for x in alle if afs(x) in SYS}
  # bij welk onderwerp uit de oefenbundels en bij welke conventie een bod hoort
  PL={}
  for na,b in dict.fromkeys(st):
    n_,_,b_=afs(k(na,b)).rpartition(' > ');v={'na':n_,'bod':b_,'tekst':'','h':None}
    for t,_,_,ows in bundel.BUNDELS:
      for i,_,c,f in ows:
        if f(v): PL.setdefault(k(na,b),[]).append([t,i,c or ''])
  # onderwerpen waarvan het biedboek (bijna) geen bieding helemaal afmaakt: daar mag een spel stoppen waar de afspraken ophouden
  L,_,langs=partij.proef(60000);Lz,lz=partij.proefzij(120000);L.update(Lz);langs|=lz;tel={}
  # een onderwerp dat geen enkel spel bereikt, doet niet mee
  leeft={(t,w) for x in langs for t,w,_ in PL.get(x,[])};dood=sorted({(t,w) for l in PL.values() for t,w,_ in l}-leeft);print('niet te spelen:',*dood)
  PL={x:m for x,l in PL.items() if (m:=[y for y in l if (y[0],y[1]) in leeft])}
  for l in L:
    p=l.split(' > ')
    for o in {o for i in range(len(p)) for t,w,c in PL.get(' > '.join(p[:i+1]),[]) for o in(f't:{t}/{w}',f'c:{c}')}: tel[o]=tel.get(o,0)+1
  # openen zij en kent het biedboek alleen ons eerste bod, dan valt er samen niets te bieden
  kort={(t,w) for k,l in PL.items() if k[0]=='(' for t,w,_ in l if tel.get(f't:{t}/{w}',0)<2};PL={x:m for x,l in PL.items() if (m:=[y for y in l if (y[0],y[1]) not in kort])};print('alleen een eerste bod:',*kort)
  stop=sorted({o for l in PL.values() for t,w,c in l for o in(f't:{t}/{w}',f'c:{c}') if o!='c:' and tel.get(o,0)<2})
  js=KOP+''.join(f'const {n}={t};\n' for t,n in UIT.items())+rest+pp+q+f'const merk={J(M)};\nconst plek={J(PL)},stop={J(stop)};\n'+STAART
  open('regels.js','w').write(js);print(len(UIT),'regels omgezet,',len(js)//1024,'kB;',len(PL),'biedingen bij een thema; stopt waar het biedboek ophoudt:',*stop)
