const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)]
const locations={
 hav:['Havana',-82.35,23.14,'Port, Cuban government and civilian accounts'],
 gtmo:['Guantánamo Bay',-75.15,19.91,'U.S. base and defensive preparations'],
 dc:['Washington, D.C.',-77.04,38.9,'U.S. policy and Congress'],
 ny:['New York',-74,40.75,'United Nations headquarters'],
 palm:['Palm Beach',-80.04,26.69,'Mar-a-Lago briefing'],
 // Before Key West, so that Key West stays on top where the two pins overlap.
 summerland:['Summerland Key',-81.44,24.66,'Takeoff and landing point of the December 4 leaflet flight'],
 keys:['Key West',-81.78,24.56,'Possible target in the May allegation'],
 fl:['Florida',-81.8,28.6,'Regional context for reported aircraft movements'],
 caracas:['Caracas',-66.9,10.49,'January raid and Venezuelan oil supply'],
 tehran:['Tehran',51.39,35.69,'Iran, named in a U.S. intelligence assessment'],
 moron:['Morón',-78.63,22.11,'Central Cuban city where protests began in March'],
 matanzas:['Matanzas',-81.57,23.04,'Port receiving Russian crude in March'],
 haina:['Haina',-70.03,18.42,'Dominican port associated with the December diesel seizure']
}
const globe=topojson.feature(world,world.objects.countries)
const bay=new Image();bay.src='assets/bay.webp'
let mode='bay',zoom=1,dx=0,dy=0,anchor='hav',site='hav',highlights=['hav']
// One entry replaces the regional map with a close view of estimated drone ranges.
let exhibit=''
const carto=$('#carto'), canvas=$('#plot'), ctx=canvas.getContext('2d')
function geoXY(lon,lat){
 return [((lon+180)/360*16384-4442)*800,((1-Math.asinh(Math.tan(lat*Math.PI/180))/Math.PI)*8192-7107)*800]
}
function mapAt(next,places='hav'){
 highlights=Array.isArray(places)?places:[places]
 $('.feature').classList.toggle('ranges',!!exhibit)
 mode=next;anchor=highlights[0];zoom=1;dx=dy=0;draw()
 carto.animate([{opacity:.55,transform:'scale(.98)'},{opacity:1,transform:'none'}],{duration:300})
}
const MILE=1609.344
const rangeOrigin=[-82.3345,23.144] // The shipyard, within a mile or so of the Havana pin.
const rangeRings=[[20,'20 miles','Hann, for the Skywalker X8',[]],[62,'Up to 62 miles','Bendett’s upper estimate',[7,5]]]
// Labels sit in open water and point back with thin lines, clear of the pins.
function drawRanges(p,path,label,W,H){
 const small=W<560
 const line=(points,color='#dfe9eccc',dash=[],width=1)=>{
  ctx.beginPath();points.forEach((q,i)=>i?ctx.lineTo(...q):ctx.moveTo(...q))
  ctx.setLineDash(dash);ctx.strokeStyle=color;ctx.lineWidth=width;ctx.stroke();ctx.setLineDash([])
 }
 const ring=miles=>d3.geoCircle().center(rangeOrigin).radius(miles*MILE/6371000*180/Math.PI)()
 for(const [miles,,,dash] of rangeRings){
  ctx.beginPath();path(ring(miles));ctx.setLineDash(dash)
  ctx.strokeStyle='#ffc46b';ctx.lineWidth=1.8;ctx.stroke();ctx.setLineDash([])
 }
 // A point on a ring at a compass bearing.
 const edge=(miles,bearing)=>{
  const [x,y]=p(rangeOrigin),r=y-p(d3.geoCircle().center(rangeOrigin).radius(miles*MILE/6371000*180/Math.PI)().coordinates[0].reduce((a,b)=>b[1]>a[1]?b:a))[1],t=bearing*Math.PI/180
  return [x+r*Math.sin(t),y-r*Math.cos(t)]
 }
 const key=p(locations.keys.slice(1,3)),home=p(rangeOrigin)
 line([home,key],'#ffffffd9',[2,4],1.5)
 const text=(at,title,note,cls='')=>label('range-label '+cls,at[0],at[1],'<b>'+title+'</b>'+(note?'<span>'+note+'</span>':''))
 const [near,far]=rangeRings
 const nearAt=p([-84.15,small?25.75:25.02]),farAt=p([-84.15,small?20.75:20.95]),keyAt=p([-80.35,23.75])
 if(zoom===1)nearAt[1]=Math.max(76,nearAt[1]) // Stay below the map tabs.
 line([[nearAt[0]+(small?62:120),nearAt[1]+16],edge(20,350)])
 line([[farAt[0]+30,farAt[1]-16],edge(62,small?218:225)])
 const third=home.map((v,i)=>v+(key[i]-v)*.76)
 line([third,[keyAt[0]-4,keyAt[1]]])
 text(nearAt,near[1],near[2]);text(farAt,far[1],far[2]);text(keyAt,'About 103 miles','Havana to Key West')
 const homeAt=p([-81.95,21.78])
 line([[homeAt[0],homeAt[1]-10],[home[0]+2,home[1]+10]])
 label('range-place',homeAt[0],homeAt[1],'Havana','data-location="hav" title="Browse Havana"')
 const base=p(locations.gtmo.slice(1,3)),box=small?{right:8,top:base[1]+26}:{right:W-base[0]+26,top:base[1]+44}
 const inside=base[0]>0&&base[0]<W&&base[1]>0&&base[1]<H-60
 if(inside)line([[base[0]-3,base[1]+8],small?[base[0]-6,box.top]:[W-box.right,box.top+1]])
 const note=(cls,style,body)=>'<div class="range-note '+cls+'" style="'+style+'">'+body+'</div>'
 return note('launch','','<b>Note</b> Drones could launch from elsewhere on the coast, or from boats, which would extend their reach.')+
  (inside?note('base','right:'+box.right+'px;top:'+box.top+'px','<b>Guantánamo Bay</b> About 500 miles from Havana, but on the island itself. A drone launched nearby could reach the U.S. base. Several analysts called it a more realistic target than Florida.'):'')+
  note('caveat','','Two estimates for the small drones in the released photos. A few others reach past Key West. The rings are not flight paths or known launch sites. Explosives would shorten the range.')
}
function draw(){
 const W=canvas.clientWidth,H=canvas.clientHeight
 if(!W||!H)return
 const r=Math.min(2,window.devicePixelRatio||1)
 canvas.width=W*r;canvas.height=H*r;ctx.scale(r,r)
 let html='',credit='',scale=0
 const ranges=exhibit==='ranges'&&mode==='region'
 function label(cls,x,y,title,attr=''){
 const kind=attr.includes('data-location=')?'button':'div'
 html+='<'+kind+' class="'+cls+'" style="left:'+x+'px;top:'+y+'px" '+attr+'>'+title+'</'+kind+'>'
 }
 if(mode==='bay'){
 let s=Math.max(W/2900,H/2320)*zoom,[cx,cy]=geoXY(-82.343,23.139)
 let x=Math.min(0,Math.max(W-4000*s,W/2-cx*s+dx)),y=Math.min(0,Math.max(H-3200*s,H/2-cy*s+dy))
 if(bay.naturalWidth)ctx.drawImage(bay,x,y,4000*s,3200*s)
 scale=2.81/s
 const xy=(a,b)=>geoXY(a,b).map((v,i)=>v*s+(i?y:x))
 for(let [a,b,t,c='place'] of [[-82.364,23.139,'Havana','place big'],[-82.353,23.132,'Old Havana'],[-82.329,23.124,'Regla'],[-82.338,23.136,'Havana Bay','sea'],[-82.356,23.155,'Straits of Florida','sea'],[-82.318,23.153,'Habana del Este'],[-82.347,23.148,'La Cabaña']]){
 let [u,v]=xy(a,b)
 if(u>26&&u<W-32&&v>60&&v<H-13&&!(W<560&&['La Cabaña','Habana del Este','Regla'].includes(t)))label(c,u,v,t,t==='Havana'?'data-location="hav"':'')
 }
 const [u,v]=xy(-82.3345,23.144)
 label('spot',u,v,'<strong><em>Shipyard area</em>Casablanca</strong>','data-location="hav" aria-label="Casablanca shipyard area, approximate"')
 credit='<a href="https://openfreemap.org/" target="_blank" rel="noopener">OpenFreeMap</a> · <a href="https://openmaptiles.org/" target="_blank" rel="noopener">OpenMapTiles</a> · <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">© OpenStreetMap</a>'
 }else{
 let global=mode==='world',p=global?d3.geoNaturalEarth1():d3.geoMercator()
 const subjects=highlights.map(k=>locations[k].slice(1,3))
 const center=d3.geoCentroid({type:'MultiPoint',coordinates:subjects})
 if(!global){
 let broad=highlights.some(k=>['dc','ny','caracas'].includes(k))
 const inset=H<350?45:0
 p.center(broad?[-76,26]:[-79.9,23.4]).scale(Math.min(W/(broad?47:23),(H-inset)/(broad?45:15))*57.3*zoom)
 if(ranges)p.center([-79.25,W<560?21.1:22.2]).scale(W/10.1*57.3*zoom)
 if(zoom>1.4)p.center(ranges?[-82,23.6]:center)
 scale=6371000*Math.cos(center[1]*Math.PI/180)/p.scale()
 }else p.fitExtent([[12,34],[W-12,H-15]],{type:'Sphere'}).scale(p.scale()*zoom)
 p.translate([W/2+dx,H/2+dy+(!global&&H<350?16:0)])
 let path=d3.geoPath(p,ctx)
 ctx.beginPath();path(d3.geoGraticule().step([global?30:5,global?30:5])());ctx.strokeStyle='#294351';ctx.lineWidth=.6;ctx.stroke()
 for(let f of globe.features){
 if(f.id==='192')continue
 ctx.beginPath();path(f);ctx.fillStyle='#405d67';ctx.fill();ctx.strokeStyle='#789098';ctx.lineWidth=.55;ctx.stroke()
 }
 ctx.beginPath();path(cuba);ctx.fillStyle='#91ada7';ctx.fill();ctx.strokeStyle='#c1d2c9';ctx.stroke()
 if(ranges){const notes=drawRanges(p,path,label,W,H);html+=notes}
 const spread=global&&zoom<2
 // Every regional map shows the same places. See CLAUDE.md for the exceptions.
 const candidates=ranges?['keys','gtmo',...(W<560?[]:['moron'])]:spread?['hav','dc','caracas','tehran']:Object.keys(locations)
 const distance=(a,b)=>{
   const [x,y]=p(locations[a].slice(1,3)),[u,v]=p(locations[b].slice(1,3))
   return Math.hypot(x-u,y-v)
 }
 // Reserve label space for the highlighted places before adding context.
 const items=[...highlights,...candidates.filter(k=>!highlights.includes(k)&&
   (!global||highlights.every(h=>distance(h,k)>14)))]
 let taken=[]
 for(let key of items){
 let [name,a,b]=locations[key],[x,y]=p([a,b])
 if(x<0||y<0||x>W||y>H)continue
 const hot=highlights.includes(key)
 let side=['dc','fl','hav','keys','caracas'].includes(key)?' west':''
 if(x<80)side=''
 if(x>W-130)side=' west'
 if(ranges&&key==='keys')side=''
 if(key==='fl'&&mode==='region'&&W>570)side=' up'
 const fits=s=>!taken.some(([xx,yy,d])=>Math.abs(y-yy)<26&&Math.abs(x-xx)<110&&d===s)
 if(hot&&!fits(side))side=side===' west'?'':' west'
 let canFit=hot||fits(side)
 if(canFit)taken.push([x,y,side])
 // Leave room for the next dot even around the tightly spaced Florida pins.
 const nearest=Math.min(...items.filter(k=>k!==key).map(k=>distance(key,k)))
 const hit=Math.max(12,Math.min(32,nearest-1))
 const compact=hot&&highlights.some(k=>k!==key&&distance(key,k)<38)
 label('pin'+side+(hot?' hot':'')+(compact?' compact':''),x,y,'<i aria-hidden="true" style="width:'+hit+'px;height:'+hit+'px"></i>'+(canFit&&!(ranges&&key==='hav')?'<span>'+name+'</span>':''),'data-location="'+key+'" title="Browse '+name+'" aria-label="'+name+'"')
 }
 credit='<a href="https://www.naturalearthdata.com/" target="_blank" rel="noopener">Natural Earth</a> · Places indicate context, not routes'
 }
 $('#labels').innerHTML=html
 $('#credit').innerHTML=credit
 $('#inset').hidden=mode!=='bay'
 $('#maptabs').innerHTML=['bay','region','world'].map((m,i)=>'<button data-map="'+m+'" class="'+(m===mode?'active':'')+'">'+['Havana Bay','Region','World'][i]+'</button>').join('')
 $('#scalebar').hidden=!scale
 if(scale){const unit=ranges?MILE:1000;let d=[50,100,200,500,1000,2000,5000,10000,20000,50000,100000,200000,500000,1000000].filter(v=>v<scale*110).pop()||50
 if(ranges)d=[1,2,5,10,20,50,100].map(v=>v*MILE).filter(v=>v<scale*110).pop()||MILE
 $('#scalebar').style.width=d/scale+'px';$('#scalebar').innerHTML='<span>'+(ranges?Math.round(d/unit)+' mi':d>=1000?d/1000+' km':d+' m')+'</span>'}
}
function zoomBy(f){
 if(!f){mapAt(mode,highlights);return}
 let z=Math.max(1,Math.min(mode==='bay'?4:9,zoom*f))
 dx*=z/zoom;dy*=z/zoom;zoom=z
 if(z===1)dx=dy=0
 draw()
}
let drag
carto.addEventListener('pointerdown',e=>{if(e.target.closest('button'))return;drag=[e.clientX-dx,e.clientY-dy];carto.setPointerCapture(e.pointerId)})
carto.addEventListener('pointermove',e=>{if(!drag)return;dx=e.clientX-drag[0];dy=e.clientY-drag[1];draw()})
carto.onlostpointercapture=()=>drag=null
carto.addEventListener('wheel',e=>{if(!e.ctrlKey&&!e.shiftKey)return;e.preventDefault();zoomBy(e.deltaY<0?1.25:.8)},{passive:false})
new ResizeObserver(draw).observe(carto);bay.onload=draw
function locator(){
 let c=$('#locator').getContext('2d'),p=d3.geoMercator().center([-79,22.9]).translate([185,96]).scale(1220),path=d3.geoPath(p,c)
 c.fillStyle='#102736';c.fillRect(0,0,370,195)
 c.fillStyle='#4b6671';c.beginPath();path(globe);c.fill()
 c.beginPath();path(cuba);c.fillStyle='#d8dfd8';c.fill()
 c.beginPath();c.arc(...p([-82.34,23.14]),8,0,Math.PI*2);c.fillStyle='#f46542';c.fill();c.strokeStyle='white';c.lineWidth=2;c.stroke()
}
locator()
