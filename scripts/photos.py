from pathlib import Path
import re,subprocess as sp, concurrent.futures as cf, time, json,urllib.parse as ul
def get(url,f):
 return sp.run(['curl.exe','-sfL','--max-time','16','-A','HavanaChronology/1.0 (local research; noncommercial)','-o',f,url]).returncode==0
picks=dict(tanker='Boeing_KC-46_Pegasus',base='Guantanamo_Bay_Naval_Base',un='António_Guterres',capitol='United_States_Capitol',caracas='Caracas',trump='Donald_Trump',rubio='Marco_Rubio',caine='Dan_Caine',donovan='Francis_L._Donovan',diaz='Miguel_Díaz-Canel',bruno='Bruno_Rodríguez_Parrilla',jet='Lockheed_Martin_F-35_Lightning_II',port='Port_of_Havana',harbor='Port_of_Havana',city='Havana',palace='Havana')
def save(i):
 name,article=i
 src=Path('.work/'+article+'.txt').read_text('utf-8').splitlines()[5 if name in ['harbor','palace'] else 0].split('?')[0]
 src='https:'+src if src.startswith('//') else src
 f='.work/'+name+'.jpg'
 large=name in ['tanker','base','caracas','capitol','jet','port','harbor','city','palace']
 original=src.replace('thumb.wikimedia','upload.wikimedia').replace('/thumb/','/').rsplit('/',1)[0]
 url='https://commons.wikimedia.org/wiki/File:'+original.split('/')[-1]
 for loc in [re.sub(r'/\d+px-', '/1280px-' if large else '/500px-',src).replace('thumb.wikimedia','upload.wikimedia'),original,src]:
  if Path(f).exists() or get(loc,f):
   if not sp.run(['magick',f,'-auto-orient','-resize','1600x1400>' if large else '500x640>','-quality','86','assets/'+name+'.webp']).returncode:break
  time.sleep(2)
 print(name,Path('assets/'+name+'.webp').exists(),url,flush=True)
 if not Path('.work/'+name+'-cc.html').exists(): get(url,'.work/'+name+'-cc.html')
 time.sleep(.6)
 return (name,url)
with cf.ThreadPoolExecutor(3) as ex: 
 urls=dict(ex.map(save,picks.items()))
 Path('research/images.json').write_text(json.dumps(urls,indent=2))

