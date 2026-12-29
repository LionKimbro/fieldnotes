import math,subprocess as sp,json,concurrent.futures as cf
z=14
def xy(lon,lat):return int((lon+180)/360*2**z),int((1-math.asinh(math.tan(math.radians(lat)))/math.pi)/2*2**z)
a,b=xy(-82.382,23.170)
c,d=xy(-82.300,23.114)
def tile(pos):
 x,y=pos
 u=json.load(open('.work/planet.json'))['tiles'][0].format(z=z,x=x,y=y)
 print(x,y,u,sp.run(['curl.exe','--compressed','-fsSL',u,'-o',f'.work/{z}_{x}_{y}.pbf']).returncode)
with cf.ThreadPoolExecutor(4) as ex:list(ex.map(tile,[(x,y) for x in range(a,c+1) for y in range(b,d+1)]))

