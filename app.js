const colors={Military:'#bb4024',Policy:'#436889',Diplomacy:'#248370',Civilian:'#a6731b'}
const byId=id=>events.find(e=>e.id===id)
let ev=byId('impact'),view='Timeline',range=2,clock=0,timer=null,only=''
const views=['Timeline','World map','People','Sources']
const icons=['M2 12H22M6 5V19M12 8V16M18 4V20','M2 12H22M12 2A10 10 0 1 1 11.99 2M12 2Q3 12 12 22Q21 12 12 2','M3 20V18Q3 13 9 13T15 18V20M9 3A4 4 0 1 1 8.99 3M16 5A3 3 0 0 1 16 11M18 14Q22 15 22 20','M4 3H17V18H4ZM8 7H13M8 11H12M8 21H21V7']
const svg=p=>'<svg width="18" height="18" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.7" fill="none" stroke-linejoin="round" stroke-linecap="round"><path d="'+p+'"/></svg>'
const ext=' target="_blank" rel="noopener noreferrer"'
const dialog=$('#dialog'),tip=$('#tip')
const esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;')
function reference(key){
 let [org,title,note,url]=S[key]
 return '<a class="ref" data-ref="'+key+'" aria-label="'+esc(org+' — '+title)+'" href="'+url+'"'+ext+'>'+String(Object.keys(S).indexOf(key)+1).padStart(2,'0')+' ↗</a>'
}
function cite(str){return str.replace(/\[([a-z ]+)\]/g,(_,keys)=>keys.split(' ').map(reference).join(''))}
function showTip(el){
 const [org,t,n,url]=S[el.dataset.ref],rect=el.getBoundingClientRect()
 let node=dialog.open?dialog:document.body
 node.append(tip);tip.innerHTML='<b>'+esc(org)+'</b><strong>'+esc(t)+'</strong>'+esc(n)+'<small>'+url+'</small>';tip.hidden=false
 tip.style.left=Math.max(6,Math.min(innerWidth-tip.offsetWidth-8,rect.left-85))+'px'
 tip.style.top=(rect.top>tip.offsetHeight+15?rect.top-tip.offsetHeight-7:rect.bottom+7)+'px'
}
for(let type of ['mouseover','focusin'])document.addEventListener(type,e=>{const el=e.target.closest('[data-ref]');if(el)showTip(el)})
for(let type of ['mouseout','focusout','scroll'])document.addEventListener(type,()=>tip.hidden=true,true)
function stamp(e,full=false){
 const date=new Date(e.date+'T12:00Z')
 let d=date.toLocaleDateString('en-GB',{day:'numeric',month:'short',year:full||e.date.startsWith('2025')?'numeric':undefined,timeZone:'UTC'})
 if(e.clock.includes(':')){
 let [h,m]=e.clock.split(':');return d+' · '+String(+h+clock).padStart(2,'0')+':'+m+(full?' '+['Havana','ET','UTC'][[0,-1,4].indexOf(clock)]:'')
 }
 if(e.id==='build')return '25–26 Dec'+(full?' 2026':'')
 return d+(full&&e.clock?' · '+e.clock:'')
}
function nav(){
 $('#nav').innerHTML=views.map((v,i)=>'<button class="'+(view===v?'active':'')+'" data-view="'+v+'">'+svg(icons[i])+v+'</button>').join('')
 $('#workspace').hidden=!['Timeline','World map'].includes(view)
 $('#directory').hidden=!$('#workspace').hidden
 $('#timeline').hidden=view!=='Timeline'
}
function face(k){
 let [n,role]=people[k]
 return '<button class="face" data-person="'+k+'"><img src="assets/'+k+'.webp" alt=""><span><b>'+n+' ↗</b><small>'+role+'</small></span></button>'
}
function row(e,label=stamp(e)){
 return '<button class="row" data-go="'+e.id+'"><small>'+label+'</small><b>'+e.short+'</b><span>→</span></button>'
}
function focus(){
 let k=ev.image
 let time=stamp(ev,true)
 $('#focus').innerHTML='<div class="fade"><div class="meta"><span>'+time+'</span><span class="tag '+(/claim|question|assessment|Interpretation/i.test(ev.status)?'caution':'')+'">'+ev.status+'</span></div><h2>'+ev.title+'</h2><button class="photo '+(people[k]?'portrait':'')+'" data-photo="'+k+'"><img src="assets/'+k+'.webp" alt="'+photos[k][0]+'"><span class="caption">Archive · '+photos[k][0]+'<span>⤢</span></span></button>'+ev.copy.map(t=>'<p>'+cite(t)+'</p>').join('')+'</div>'
 $('#context').innerHTML='<div><h3>Connected events</h3>'+Object.entries(ev.links).map(([key,val])=>row(byId(key),val)).join('')+'</div><div><h3>'+(ev.people.length?'People involved':'Places')+'</h3>'+(ev.people.length?ev.people.map(face):ev.places.map(locationButton)).join('')+'</div>'
}
function filtered(){
 let list=events.filter(e=>range===0||(range===1?e.date>='2026-12-22':events.indexOf(e)>=events.findIndex(v=>v.id==='fox')&&events.indexOf(e)<=events.findIndex(v=>v.id==='break')))
 return list.filter(e=>!only||e.track===only)
}
function rail(instant=false){
 const list=filtered(),idx=list.indexOf(ev)
 $('#ranges').innerHTML=['Full story','Final week','Strike night'].map((s,i)=>'<button data-range="'+i+'" class="'+(i===range?'active':'')+'">'+s+'</button>').join('')
 const el=$('#rail')
 el.innerHTML=list.map(e=>'<button class="event '+(ev===e?'active':'')+'" style="--track:'+colors[e.track]+'" data-go="'+e.id+'" aria-pressed="'+(ev===e)+'"><span class="clock">'+stamp(e)+'</span><strong>'+e.short+'</strong></button>').join('')
 $('#overview').innerHTML=list.map(e=>'<button aria-label="'+e.short+'" title="'+stamp(e,true)+' · '+e.short+'" style="--track:'+colors[e.track]+'" class="'+(ev===e?'active':'')+'" data-go="'+e.id+'"></button>').join('')
 $('#tracks').innerHTML=Object.keys(colors).map(k=>'<button title="Filter by '+k+'" data-track="'+k+'" style="--track:'+colors[k]+';opacity:'+(only&&only!==k?.5:1)+'"><i class="dot"></i>'+k+(only===k?' ×':'')+'</button>').join('')
 $('#counter').textContent=(idx+1)+' / '+list.length+' events · equal spacing'
 $('[data-step="-1"]').disabled=idx<=0;$('[data-step="1"]').disabled=idx===list.length-1
 let active=$('#rail .active')
 if(active)el.scrollTo({left:active.offsetLeft-el.offsetLeft-(el.clientWidth-active.offsetWidth)/2,behavior:instant||matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})
}
function stop(){clearInterval(timer);timer=null;$('#play').innerHTML='▶';$('#play').setAttribute('aria-label','Play timeline')}
function jump(id,manual=true,instant=false){
 if(manual)stop()
 ev=byId(id)
 view='Timeline'
 if(!filtered().includes(ev))only=''
 if(!filtered().includes(ev))range=ev.date>='2026-12-22'?1:0
 nav();focus();rail(instant)
 let a=ev.places[0]
 mapAt(['impact','release','order','damage'].includes(id)?'bay':ev.places.includes('tehran')?'world':'region',a)
 history.replaceState(null,'','#'+id)
}
function step(n){
 const list=filtered(),i=list.indexOf(ev)+n
 if(!list[i])return stop()
 jump(list[i].id,false)
 if(i===list.length-1)stop()
}
function locationButton(k){
 return '<button class="row" data-location="'+k+'"><b>'+locations[k][0]+'</b><span>'+events.filter(e=>e.places.includes(k)).length+' events →</span></button>'
}
function atlas(k){
 stop();view='World map';nav();site=k
 let [n,x,y,s]=locations[k]
 let rows=events.filter(e=>e.places.includes(k))
 $('#focus').innerHTML='<div class="kicker">Location index · '+rows.length+' events</div><h2>'+n+'</h2><div class="muted">'+s+'</div><div class="mapList">'+rows.map(e=>row(e)).join('')+'</div>'
 $('#context').innerHTML='<div><h3>Browse places</h3>'+Object.keys(locations).map(locationButton).join('')+'</div><div class="notes"><h3>Reading this map</h3><p>Choose a pin or place, then an event. Government seats locate policy discussions. They do not establish where a person was standing. Regional pins are approximate.</p><p>'+cite('The Casablanca marker identifies the shipyard vicinity. The reporting does not establish an exact flight path or departure airfield.[bay re]')+'</p><button class="outline" data-map="bay">Explore Havana Bay →</button></div>'
}
function profiles(){
 $('#directory').innerHTML='<h2>People & institutions</h2><p class="muted" style="margin-top:10px">Select a portrait to trace a person’s role and the events connected to it. Lines group public roles within a government.</p><div class="org"><div><h3>United States</h3><div class="small">Executive decision</div>'+face('trump')+'<div class="tree"><div class="small">Operational command</div>'+face('donovan')+'<div class="small">Military briefing</div>'+face('caine')+'<div class="small">Diplomacy</div>'+face('rubio')+'</div></div><div><h3>Cuba</h3><div class="small">Presidency</div>'+face('diaz')+'<div class="tree"><div class="small">Foreign ministry</div>'+face('bruno')+'</div></div><div><h3>United Nations</h3><div class="small">International response</div>'+face('un')+'</div></div><div class="notes"><h3>Who received the order?</h3><p>'+cite('Caine described an order from Trump to Donovan at Southern Command. Caine publicly explained the operation, while Rubio briefed legislators. These are distinct roles.[def re live]')+'</p>'+row(byId('order'))+'</div>'
}
function photoCredit(k){
 let [n,who,l]=photos[k]
 return '<a href="'+photoURLs[k]+'"'+ext+'>'+n+' ↗</a> · '+who+' · '+(l?'<a href="https://creativecommons.org/licenses/'+l+'/"'+ext+'>CC '+l.toUpperCase().replace('/',' ')+'</a>':'Public domain')
}
function sources(){
 $('#directory').innerHTML='<h2>Sources & method</h2><div class="notes"><p>Reporting through 29 December 2026, 10:41 UTC. Each numbered link identifies the evidence for the preceding text. Accounts of the same briefing share one underlying source. Official statements document what was said. They cannot independently verify the claims they contain.</p><p>'+cite('The three timed entries use Havana time (UTC−4). Cuba canceled the fall clock change. U.S. Eastern was UTC−5. Untimed entries are grouped by date and topic, with no precise order implied.[tz re air]')+'</p><p>The timeline spaces events equally. Connections describe documented sequences or related context. A link alone does not imply causation. Images are archival illustrations. Map markers show approximate areas.</p></div><div class="filter"><input id="search" type="search" aria-label="Search sources" placeholder="Search sources, claims or events"><span id="count"></span></div><div id="results"></div><div class="notes"><h3>Photography & maps</h3><p>Images from Wikimedia Commons, resized and displayed with editorial crops. Each retains the license linked below. No photograph purports to depict the attack.</p>'+Object.keys(photos).map(k=>'<p>'+photoCredit(k)+'</p>').join('')+'<p>Harbor streets © <a href="https://www.openstreetmap.org/copyright"'+ext+'>OpenStreetMap contributors</a> via <a href="https://openfreemap.org/"'+ext+'>OpenFreeMap</a> and OpenMapTiles. Country boundaries from <a href="https://www.naturalearthdata.com/"'+ext+'>Natural Earth</a> via world-atlas. D3 and TopoJSON render the geography.</p></div>'
 $('#search').oninput=results;results()
}
function results(){
 let q=$('#search').value.toLowerCase(),n=0
 $('#results').innerHTML=Object.entries(S).map(([id,[org,t,note,url]],i)=>{
 const matched=events.filter(e=>e.copy.some(c=>c.match(/\[[a-z ]+\]/g)?.some(g=>g.slice(1,-1).split(' ').includes(id))))
 if(![org,t,note,url,...matched.map(e=>e.title+' '+e.copy.join(' '))].join(' ').toLowerCase().includes(q))return ''
 n++
 return '<a class="source" href="'+url+'"'+ext+'><div class="kicker">'+String(i+1).padStart(2,'0')+' / '+org+'</div><b>'+esc(t)+' ↗</b><span>'+note+'</span><small>'+url+'</small></a>'
 }).join('')
 $('#count').textContent=n+' sources'
}
function modal(body,wide=false){
 stop();tip.hidden=true;document.body.append(tip);dialog.className=wide?'wide':''
 dialog.innerHTML='<button aria-label="Close" class="close" data-close>×</button>'+body
 if(!dialog.open)dialog.showModal()
 dialog.scrollTop=0
}
dialog.onclose=()=>{tip.hidden=true;document.body.append(tip)}
function person(k){
 let [name,title,bio]=people[k]
 modal('<div class="namecard"><img alt="" src="assets/'+k+'.webp"><div><h2>'+name+'</h2>'+title+'</div></div><p>'+cite(bio)+'</p><p><small>'+photoCredit(k)+'</small></p><h3>In the timeline</h3>'+events.filter(e=>e.people.includes(k)).map(e=>row(e)).join(''))
}
$('#brief').onclick=()=>modal(cite('<div class="kicker">Briefing · December 28</div><h2>The strike in context</h2><p>At 02:57 in Havana, U.S. bombs hit a naval shipyard in the Casablanca area. AP reporters saw debris. Cuba reported one injury. The final toll and extent of damage remain uncertain.[street bay]</p><h3>How it unfolded</h3><p>Gen. Dan Caine said Trump gave Southern Command the order at 01:25 Eastern. Four F-35As released glide bombs 23 minutes later. The weapons arrived nine minutes after release. Trump said 32 bombs were used. No launch base was disclosed.[air re]</p><h3>Why then?</h3><p>Economic pressure and intermittent negotiations preceded the strike. In May, Axios reported U.S. intelligence claims about drones. On December 27, Trump discussed freeing Cuba and alleged arms production in the same call.[seq drone fox]</p><p>Washington said it acted to eliminate a threat. Cuba denied targeting U.S. territory. The public material reviewed here does not establish an imminent attack or explain the precise timing.[wh test street]</p><h3>Afterward</h3><p>Cuba severed diplomatic ties. Guterres condemned the attack. Legislators in Washington questioned its authorization.[ap un hill]</p>')+row(byId('fox'),'Before the strike')+row(byId('evidence'),'Evidence check'))
$('#zone').onchange=e=>{clock=+e.target.value;focus();rail(true)}
$('#play').onclick=()=>{
 if(timer)return stop()
 let list=filtered()
 if(list.at(-1)===ev)jump(list[0].id,false)
 $('#play').textContent='Ⅱ';$('#play').setAttribute('aria-label','Pause timeline')
 timer=setInterval(()=>step(1),6500)
}
function switchView(v){
 stop();view=v;nav()
 if(v==='Timeline')jump(ev.id,true,true)
 if(v==='People')profiles()
 if(v==='Sources')sources()
 if(v==='World map'){atlas('hav');mapAt('world')}
}
document.addEventListener('click',e=>{
 let b=e.target.closest('button')
 if(!b)return
 let d=b.dataset
 if(d.close!==undefined||d.go||d.view)dialog.close()
 if(d.go){const up=b.closest('#context,.mapList,dialog');jump(d.go);if(up||innerWidth<801)$('#workspace').scrollIntoView({block:'start'})}
 if(d.view){switchView(d.view);scrollTo(0,0)}
 if(d.person)person(d.person)
 if(d.photo)modal('<h3>Archive photograph</h3><p><img class="full" src="assets/'+d.photo+'.webp" alt="'+photos[d.photo][0]+'"></p><p>'+photoCredit(d.photo)+'</p><p>Illustration only. This photograph predates the strike.</p>',true)
 if(d.range!==undefined){range=+d.range;only='';jump(filtered().includes(ev)?ev.id:range===2?'impact':filtered()[0].id,true,true)}
 if(d.step){stop();step(+d.step)}
 if(d.track){only=only===d.track?'':d.track;if(!filtered().length)range=0;jump(filtered().includes(ev)?ev.id:filtered()[0].id)}
 if(d.zoom!==undefined)zoomBy(+d.zoom)
 if(d.map){mapAt(d.map,d.map==='bay'?'hav':anchor);if(view==='World map'&&d.map==='bay')atlas('hav')}
 if(d.location){
 let k=d.location
 if(mode==='bay'&&k==='hav'&&view==='Timeline'){
 modal(cite('<div class="kicker">Port of Havana</div><h2>Casablanca shipyard area</h2><p>RTVE places the strike in Casablanca, across the bay from Old Havana. This marker shows the general waterfront vicinity. Its rings do not represent a blast radius.[bay street]</p><p>Four warehouse units were targeted according to U.S. officials. Their contents remain disputed.[re test]</p>')+row(byId('impact'))+row(byId('damage'))+'<button class="outline" data-photo="port">View NASA archive photograph ↗</button>')
 }else{atlas(k);mapAt(k==='tehran'?'world':mode==='bay'&&k==='hav'?'bay':'region',k);if(b.closest('#context'))$('#workspace').scrollIntoView()}
 }
})
document.addEventListener('keydown',e=>{
 if(dialog.open||view!=='Timeline'||e.target.matches('input,select')||e.altKey||e.ctrlKey)return
 if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();stop();step(e.key==='ArrowLeft'?-1:1)}
})
$('#center').innerHTML=svg('M3 9V3H9M15 3H21V9M21 15V21H15M9 21H3V15M12 9A3 3 0 1 1 11.99 9')
const initial=byId(location.hash.slice(1))||ev
jump(initial.id,true,true)
window.addEventListener('resize',()=>{if(view==='Timeline')rail(true)})
