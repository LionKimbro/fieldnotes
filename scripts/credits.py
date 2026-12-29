import re,html
from pathlib import Path
for p in Path('.work').glob('*-cc.html'):
 t=p.read_text('utf-8')
 def attr(field):
  m=re.search('id="fileinfotpl&#95;'+field+r'".*?</td>\s*<td[^>]*>(.*?)</td>',t,re.S)
  if not m:return '?'
  return ' '.join(html.unescape(re.sub('<[^>]+>','',m[1])).split())[:170]
 print(p.stem,attr('aut'),attr('date') )

