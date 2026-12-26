# Genomen keuzes uit de Claude-versie. KEUZES=export.txt ververst keuzes.json; stelsel() geeft het biedsysteem met die keuzes erin.
import json,os
F='../keuzes.json'
def stelsel():
  """zelfde regels als samen() in app.js, zonder vervallen biedingen"""
  S={(r['na']+' > ' if r['na'] else '')+r['bod']:r for r in json.load(open('biedsysteem.json')) if r['bod']}
  for d in sorted(json.load(open(F))['docs'].values(),key=lambda d:d.get('op',0)):
    for s in d.get('sets') or []:
      k=s['k'];z=s.get('set',{});p=k.split(' > ')
      if k not in S and not z: continue
      n={**(S.get(k) or dict(na=' > '.join(p[:-1]),bod=p[-1],pt='',tekst='')),**z}
      for a,b in s.get('ver',[]): n['verd']=(n.get('verd') or '').replace(a,b,1)
      for v,t in s.get('bij',{}).items():
        if t not in (n.get(v) or ''): n[v]=(n[v]+'\n' if n.get(v) else '')+t
      if n.get('vs'):
        n['vs']={a:b for a,b in n['vs'].items() if a not in z and not ('forcing' in z and a in('pas','doel'))}
        if not n['vs']: n.pop('vs')
      S[k]=n
  dood=[k for k,r in S.items() if r.get('weg')]
  return {k:r for k,r in S.items() if not any(k==d or k.startswith(d+' > ') for d in dood)}
if __name__=='__main__' and os.environ.get('KEUZES'):  # export van de collectie bids, een JSON-object per regel
  D=[x for x in (json.loads(l) for l in open(os.environ['KEUZES']) if l.strip().startswith('{')) if 'data' in x]
  json.dump({'soort':'biedboek-keuzes','docs':{'bids/'+x['id']:x['data'] for x in D}},open(F,'w'),ensure_ascii=False,indent=1);print(len(D),'keuzes')
