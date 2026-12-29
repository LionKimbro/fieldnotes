const fs=require('fs'),{chromium}=require('../.work/node_modules/playwright-core')
const {VectorTile}=require('../.work/node_modules/@mapbox/vector-tile/index.js')
const {PbfReader}=require('../.work/node_modules/pbf/index.js')
const topo=require('../assets/topojson.min.js')
const world=require('../.work/world.json'),detail=require('../.work/detail.json')
fs.writeFileSync('assets/world.js','const world='+JSON.stringify(world)+';const cuba='+JSON.stringify(topo.feature(detail,detail.objects.countries.geometries.find(g=>g.id=='192')))+';')
;(async()=>{
const browser=await chromium.launch({channel:'msedge',headless:true})
try{
const page=await browser.newPage()
await page.setContent('<canvas width="4000" height="3200"></canvas>')
for(const file of fs.readdirSync('.work').filter(x=>/^14_.*pbf$/.test(x))){
const [z,x,y]=file.split('.')[0].split('_').map(Number), {layers}=new VectorTile(new PbfReader(fs.readFileSync('.work/'+file)))
let groups={}
for(const layer of ['landcover','landuse','water','transportation','building','poi']){
let l=layers[layer];for(let i=0;i<(l?.length||0);i++){
let f=l.feature(i),c=f.properties.class
if(/Astillero|Granma|Drydock|Caribbean Dry|Casablanca/i.test(f.properties.name)) console.log(f.properties.name,JSON.stringify(f.toGeoJSON(x,y,z).geometry).slice(0,105))
if(layer==='poi')continue
let k=layer=='transportation'?(['motorway','trunk','primary','secondary'].includes(c)?'major':'street'):layer
if(f.type===1||c==='ferry'||(layer==='transportation'&&f.type!==2))continue
groups[k]??=''
for(let line of f.loadGeometry()) groups[k]+='M'+line.map(p=>p.x+','+p.y).join('L')+(f.type===3?'Z':'')
}}
await page.evaluate(({x,y,groups})=>{
let g=document.querySelector('canvas').getContext('2d')
g.save();g.translate((x-4442)*800,(y-7107)*800);g.scale(800/4096,800/4096);g.beginPath();g.rect(0,0,4096,4096);g.clip()
g.fillStyle='#34515b';g.fillRect(0,0,4096,4096)
for(let [k,c,w] of [['landuse','#3c5963'],['landcover','#385e5e'],['water','#102d3e'],['building','#48646c'],['street','#779095',5],['major','#98aaab',10]]){
if(!groups[k])continue
let p=new Path2D(groups[k]);g.fillStyle=g.strokeStyle=c
if(w){g.lineWidth=w;g.stroke(p)}else{g.fill(p);if(k==='water'){g.strokeStyle='#719199';g.lineWidth=5;g.stroke(p)}}
}g.restore()
},{x,y,groups})
}
let b64=await page.evaluate(()=>document.querySelector('canvas').toDataURL('image/webp',.92).split(',')[1])
fs.writeFileSync('assets/bay.webp',Buffer.from(b64,'base64'))
}finally{await browser.close()}
})()
