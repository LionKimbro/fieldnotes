import re, subprocess as sp, concurrent.futures as cf,html,sys
from pathlib import Path
def fetch(n):
 p=Path('.work/'+n+'.html')
 if not p.exists():
  sp.run(['curl.exe','-fsSL','--max-time','25','https://en.wikipedia.org/wiki/'+n,'-o',str(p)])
 if not p.exists():return
 t=p.read_text('utf-8')
 names=[html.unescape(x) for x in re.findall('<img[^>]+?src="([^"]+)"',t) if re.search('\\.(jpg|jpeg|png|webp)',x,re.I) and not re.search('svg|icon|map|flag|logo|coat_of|seal|symbol',x,re.I)]
 Path('.work/'+n+'.txt').write_text('\n'.join(names),'utf-8')
 print(n, ' : ', ' | '.join(str(i)+' '+v.split('/')[-2] for i,v in enumerate(names[:6])))
with cf.ThreadPoolExecutor(6) as ex: list(ex.map(fetch,sys.argv[1:]))

