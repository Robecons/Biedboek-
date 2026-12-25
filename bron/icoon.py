from playwright.sync_api import sync_playwright as P
def svg(pad,r): 
  s=512;q=(s-2*pad)/2
  g=''.join(f'<g transform="translate({pad+q*(i%2)+q/2} {pad+q*(i//2)+q/2}) scale({q/120})"><path d="{d}" fill="{c}"/></g>' for i,(d,c) in enumerate([
  ('M0-42C12-22 42-4 42 16C42 34 20 40 7 26C8 36 12 42 18 46H-18C-12 42-8 36-7 26C-20 40-42 34-42 16C-42-4-12-22 0-42Z','#fff'),
  ('M0 44C-10 26-44 6-44-16C-44-38-14-46 0-22C14-46 44-38 44-16C44 6 10 26 0 44Z','#ff8d96'),
  ('M0-46L36 0L0 46L-36 0Z','#ffb21a'),
  ('M0-44a19 19 0 0 1 14 32a19 19 0 1 1-7 33C8 34 12 42 18 46H-18C-12 42-8 34-7 21a19 19 0 1 1-7-33A19 19 0 0 1 0-44Z','#8fe0ac')]))
  return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="100%" height="100%" style="display:block"><rect width="512" height="512" rx="{r}" fill="#123f7a"/>{g}</svg>'
with P() as p:
  b=p.chromium.launch()
  for n,z,pad,r in(('icon-192',192,70,96),('icon-512',512,70,96),('icon-maskable',512,120,0),('apple-touch-icon',180,85,0)):
    g=b.new_page(viewport={'width':z,'height':z});g.set_content(f'<body style="margin:0;background:transparent">{svg(pad,r)}');g.screenshot(path=f'../icons/{n}.png',omit_background=True)
