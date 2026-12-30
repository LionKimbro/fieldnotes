const colors={Military:'#bb4024',Policy:'#436889',Diplomacy:'#248370',Civilian:'#a6731b'}
const byId=id=>events.find(e=>e.id===id)
let ev=byId('impact'),view='Timeline',clock=0,timer=null,only=''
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
 const [org,t,n,url]=el.dataset.publisher
   ? [el.dataset.publisher,el.dataset.article,'Background reading · encyclopedia',el.href]
   : S[el.dataset.ref]
 const rect=el.getBoundingClientRect()
 let node=dialog.open?dialog:document.body
 node.append(tip);tip.innerHTML='<b>'+esc(org)+'</b><strong>'+esc(t)+'</strong>'+esc(n)+'<small>'+url+'</small>';tip.hidden=false
 tip.style.left=Math.max(6,Math.min(innerWidth-tip.offsetWidth-8,rect.left-85))+'px'
 tip.style.top=(rect.top>tip.offsetHeight+15?rect.top-tip.offsetHeight-7:rect.bottom+7)+'px'
}
for(let type of ['mouseover','focusin'])document.addEventListener(type,e=>{const el=e.target.closest('[data-ref],[data-publisher]');if(el)showTip(el)})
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
 return '<button class="face" data-person="'+k+'">'+portrait(k)+'<span><b>'+n+' ↗</b><small>'+role+'</small></span></button>'
}
function row(e,label=stamp(e)){
 return '<button class="row" data-go="'+e.id+'"><small>'+label+'</small><b>'+e.short+'</b><span>→</span></button>'
}
// The picture area is wide and short, so each photo can name its focal point.
function photoButton(k){
 if(!k)return ''
 const [caption,,,,at]=photos[k]
 return '<button class="photo '+(people[k]?'portrait':'')+'" data-photo="'+k+'" title="About this photo"><img src="assets/'+k+'.webp" alt="'+esc(caption)+'"'+(at?' style="object-position:'+at+'"':'')+'><span class="caption">'+caption+'<span>⤢</span></span></button>'
}
// A set of photos shares one frame. Arrows flip through it, and the photo opens the notes.
let shown='',shownFor=''
function photoSet(k){
 return view==='Timeline'&&galleries[ev.id]?.includes(k)?galleries[ev.id]:released[k]?Object.keys(released):[k]
}
function flipButtons(list,k){
 return '<button class="flip back" data-flip="-1" aria-label="Previous photo">‹</button><button class="flip next" data-flip="1" aria-label="Next photo">›</button><span class="count">'+(list.indexOf(k)+1)+' / '+list.length+'</span>'
}
function photoFrame(k){
 const list=galleries[ev.id]
 if(!list)return photoButton(k)
 if(shownFor!==ev.id||!list.includes(shown)){shown=k;shownFor=ev.id}
 return '<div class="gallery" role="group" aria-label="Photos released by U.S. officials">'+photoButton(shown)+flipButtons(list,shown)+'</div>'
}
function photoNotes(k){
 const list=photoSet(k),many=list.length>1
 const picture='<img class="full" src="assets/'+k+'.webp" alt="'+esc(photos[k][0])+'">'
 modal('<h3>About this photo</h3>'+(many?'<div class="gallery stage" data-showing="'+k+'">'+picture+flipButtons(list,k)+'</div>':'<p>'+picture+'</p>')+'<p>'+photoCredit(k)+'</p>'+aircraftReading('',k)+(released[k]?released[k].map(t=>'<p>'+cite(t)+'</p>').join(''):'')+placeGuide(photoSites[k]||[],false)+(released[k]?'':'<p>'+(photos[k][3]||'Archive photograph for context. It does not show the event described.')+'</p>'),true)
}
function flip(by,from){
 const open=from.closest('dialog'),current=open?from.dataset.showing:shown,list=photoSet(current)
 const k=list[(list.indexOf(current)+by+list.length)%list.length]
 const button=document.activeElement?.dataset?.flip
 if(galleries[ev.id]?.includes(k)&&view==='Timeline'){
  shown=k;shownFor=ev.id
  const frame=$('#focus .gallery');if(frame)frame.outerHTML=photoFrame(k)
 }
 if(open)photoNotes(k)
 if(button)(open?dialog:$('#focus')).querySelector('[data-flip="'+button+'"]')?.focus({preventScroll:true})
 for(const n of [1,-1])new Image().src='assets/'+list[(list.indexOf(k)+n+list.length)%list.length]+'.webp'
}
// The label above a paragraph says how firm it is and whose account it is.
function claim(copy,seen){
 const {level,who,text}=splitClaim(copy)
 const label=level?'<button class="cert '+level+'" data-certainty title="'+esc(certainty[level][1])+'"><b>'+certainty[level][0]+'</b>'+(who?'<span>'+who+'</span>':'')+'</button>':''
 return label+'<p>'+cite(lifeLinks(text,seen))+'</p>'
}
const certaintyKey=()=>'<dl class="cert-key">'+Object.entries(certainty).map(([k,[name,about]])=>'<dt><span class="cert '+k+'"><b>'+name+'</b></span></dt><dd>'+about+'</dd>').join('')+'</dl>'
function focus(){
 let k=ev.image
 let time=stamp(ev,true)
 const seen=new Set(),content=ev.title+' '+ev.copy.map(c=>splitClaim(c).text).join(' ')
 $('#focus').innerHTML='<div class="fade"><div class="meta"><span>'+time+'</span><span class="tag '+(/claim|question|assessment|Interpretation|disputed|unnamed/i.test(ev.status)?'caution':'')+'">'+ev.status+'</span></div><h2>'+ev.title+'</h2>'+photoFrame(k)+ev.copy.map(t=>claim(t,seen)).join('')+aircraftReading(content,k)+bombReading(content)+droneReading(content)+eventGeography(ev,content)+otherReading(content)+'</div>'
 $('#context').innerHTML='<div><h3>Connected events</h3>'+Object.entries(ev.links).map(([key,val])=>row(byId(key),val)).join('')+'</div><div><h3>'+(ev.people.length?'People involved':'Places')+'</h3>'+(ev.people.length?ev.people.map(face):ev.places.map(locationButton)).join('')+'</div>'
}
function stop(){clearInterval(timer);timer=null;$('#play').innerHTML='▶';$('#play').setAttribute('aria-label','Play timeline')}
function jump(id,manual=true){
 if(manual)stop()
 ev=byId(id)
 view='Timeline'
 if(!filtered().includes(ev))only=''
 revealEvent(ev)
 nav();focus();rail();followSelection()
 for(const b of all('#members [data-go]'))b.classList.toggle('current',b.dataset.go===ev.id)
 exhibit=id==='evidence'?'ranges':''
 mapAt(['impact','release','order','damage'].includes(id)?'bay':ev.pins.includes('tehran')?'world':'region',ev.pins)
 history.replaceState(null,'','#'+id)
}
function step(n){
 const list=filtered(),i=n>0?list.findIndex(e=>events.indexOf(e)>events.indexOf(ev)):list.findLastIndex(e=>events.indexOf(e)<events.indexOf(ev))
 if(!list[i])return stop()
 jump(list[i].id,false)
 if(i===list.length-1)stop()
}
function locationButton(k){
 const active=view==='World map'&&site===k
 return '<button class="row" data-location="'+k+'"'+(active?' aria-current="location"':'')+'><b>'+locations[k][0]+'</b><span>'+events.filter(e=>e.places.includes(k)).length+' events →</span></button>'
}
function atlas(k){
 exhibit=''
 stop();traceEvent(null);view='World map';nav();site=k
 let [n,x,y,s]=locations[k]
 let rows=events.filter(e=>e.places.includes(k))
 $('#focus').innerHTML='<div class="kicker">Location index · '+rows.length+' events</div><h2>'+n+'</h2><div class="muted">'+s+'</div><div class="mapList">'+rows.map(e=>row(e)).join('')+'</div>'
 $('#context').innerHTML='<div><h3>Browse places</h3>'+Object.keys(locations).map(locationButton).join('')+'</div><div class="notes"><h3>Reading this map</h3><p>Choose a pin or place, then an event. Government seats locate policy discussions. They do not establish where a person was standing. Regional pins are approximate.</p><p>'+cite('The Casablanca marker identifies the shipyard vicinity. The reporting does not establish an exact flight path or departure airfield.[bay re]')+'</p><button class="outline" data-map="bay">Explore Havana Bay →</button></div>'
 $('#focus .mapList').insertAdjacentHTML('beforebegin',placeGuide([k,...(localTopics[k]||[])],false))
 if(k==='hav')$('#focus .muted').insertAdjacentHTML('afterend','<button class="shipyard-note" data-shipyard>Casablanca shipyard notes ↗</button>')
}
// Pins, place labels and directory rows share a destination, including deep links.
function openPlace(k,remember=true){
 atlas(k)
 mapAt(k==='tehran'?'world':'region',k)
 const hash='#place-'+k
 if(remember&&location.hash!==hash)history.pushState(null,'',hash)
 const heading=$('#focus h2')
 heading.tabIndex=-1
 heading.focus({preventScroll:true})
 window.scrollTo(0,0)
}
function profiles(){
 const card=k=>{const [title,roles]=directory[k];return '<section><h3>'+title+'</h3>'+roles.map(([role,who])=>'<div class="small">'+role+'</div><div class="faces">'+who.map(face).join('')+'</div>').join('')+'</section>'}
 $('#directory').innerHTML='<h2>People & institutions</h2><p class="muted" style="margin-top:10px">Select a person or organization to see their part in the story, the sources, and the events connected to them.</p><div class="org">'+card('us')+card('cuba')+'<div>'+card('un')+card('canada')+'</div></div><section class="groups"><h3>Organizations</h3><div class="faces">'+Object.keys(groups).map(groupCard).join('')+'</div></section><div class="notes"><h3>Who received the order?</h3><p>'+cite('Caine described an order from Trump to Donovan at Southern Command. Caine publicly explained the operation, while Rubio briefed legislators. These are distinct roles.[def re live]')+'</p>'+row(byId('order'))+'<p class="muted">Listed here are public officials, and one private citizen who made himself part of the story. Residents and workers named in reporting are not profiled. A profile without a photo means we found no freely licensed one.</p></div>'
}
const initials=name=>name.match(/^[A-Z]{2,}/)?.[0]||name.replace(/^U\.S\. /,'').split(' ').filter(w=>/^\p{Lu}/u.test(w)).slice(0,2).map(w=>w[0]).join('')
const portrait=k=>photos[k]?'<img src="assets/'+k+'.webp" alt="">':'<span class="initials" aria-hidden="true">'+initials(people[k][0])+'</span>'
function groupCard(k){
 const [name,kind]=groups[k]
 return '<button class="face" data-group-card="'+k+'"><span class="initials square" aria-hidden="true">'+initials(name)+'</span><span><b>'+name+' ↗</b><small>'+kind+'</small></span></button>'
}
function organization(k){
 const [name,kind,bio,related]=groups[k]
 modal('<h2>'+name+'</h2>'+kind+'<p>'+cite(bio)+'</p><h3>In the timeline</h3>'+related.map(id=>row(byId(id))).join(''))
}
function photoCredit(k){
 let [n,who,l]=photos[k]
 return '<a href="'+photoURLs[k]+'"'+ext+'>'+n+' ↗</a> · '+who+' · '+(l==='cc0'?'<a href="https://creativecommons.org/publicdomain/zero/1.0/"'+ext+'>CC0</a>':l==='gov'?'Released by the U.S. government; author unknown':l?'<a href="https://creativecommons.org/licenses/'+l+'/"'+ext+'>CC '+l.toUpperCase().replace('/',' ')+'</a>':'Public domain')
}
function sources(){
 $('#directory').innerHTML='<h2>Sources & method</h2><div class="notes"><p>Reporting through 29 December 2026. Statements, talks and the Security Council meeting were followed to the end of that day. Other entries were last checked at 13:11 UTC. Each numbered link identifies the evidence for the preceding text. Accounts of the same briefing, official statement or image release share one underlying source. Official statements document the position of their authors. Access limitations, republications and indexed material are noted in the source descriptions.</p><h3>How firm is each claim?</h3><p>From December 4 on, entries about the strike label their claims and name who made them. A paragraph without a label is background or our own comment.</p>'+certaintyKey()+'<p>Spanish-language material is summarized in English and linked to the original publication where available. Dates marked Reporting or Analysis are publication or assessment dates.</p><p>'+cite('The three timed entries use Havana time (UTC−4). Cuba canceled the fall clock change. U.S. Eastern was UTC−5. Untimed entries are grouped by date and topic, with no precise order implied.[tz re air]')+'</p><p>Horizontal distance measures elapsed time. At close zoom, entries without clock times appear beside the scale. Fades are editorial estimates of approximate periods. Arrows show a direct step or response. The connected events list also includes context. Encyclopedia links are background reading only. Photos show the people, places, equipment or conditions an entry describes, and each caption gives the date. Entries without a fitting photo have none. Map markers show approximate areas.</p></div><div class="filter"><input id="search" type="search" aria-label="Search sources" placeholder="Search sources, claims or events"><span id="count"></span></div><div id="results"></div><div class="notes"><h3>Photography & maps</h3><p>Images from Wikimedia Commons, resized and displayed with editorial crops. Each retains the license linked below. Pictures released by U.S. officials are labeled as such. Their original photographers are unknown. Some are listed as public domain on Commons; the others are shown as official government releases, and that status is unconfirmed. No photograph here shows the attack or its damage.</p>'+Object.keys(photos).map(k=>'<p>'+photoCredit(k)+'</p>').join('')+'<p>Harbor streets © <a href="https://www.openstreetmap.org/copyright"'+ext+'>OpenStreetMap contributors</a> via <a href="https://openfreemap.org/"'+ext+'>OpenFreeMap</a> and OpenMapTiles. Country boundaries from <a href="https://www.naturalearthdata.com/"'+ext+'>Natural Earth</a> via world-atlas. D3 and TopoJSON render the geography.</p></div>'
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
 modal('<div class="namecard">'+portrait(k)+'<div><h2>'+name+'</h2>'+title+'<div class="profile-links">'+readingLinks(k,true)+(k==='mylrea'?'<a class="read-link" href="'+S.pilotvideo[3]+'"'+ext+' data-ref="pilotvideo">YouTube channel ↗</a>':'')+'</div></div></div><p>'+cite(bio)+'</p>'+otherReading(bio)+''+(photos[k]?'<p><small>'+photoCredit(k)+'</small></p>':'')+'<h3>In the timeline</h3>'+events.filter(e=>e.people.includes(k)).map(e=>row(e)).join(''))
}
$('#brief').onclick=()=>modal(cite('<div class="kicker">Briefing · December 28</div><h2>The strike in context</h2><p>At 02:57 in Havana, U.S. bombs hit the Granma military industrial shipyard in the Casablanca area. AP reporters saw debris; EFE observed emergency vehicles. The Cuban government reported one injury and a fire. The final toll and extent of damage remain uncertain.[street efesite cubamap cubatext]</p><h3>Did the two governments talk?</h3><p>Trump says Rubio was in contact with Cuba before and after the strike, and that Cuba wants to talk. Cuba denies any talks. The New York Times and Bloomberg, citing unnamed sources, reported one call after the strike between Rubio and Raúl Castro’s grandson.[rev bgov brunodenial calltimes callbloomberg]</p><h3>What had Cuba said?</h3><p>On December 8 Cuba said it could stop unauthorized flights, after a Canadian pilot dropped leaflets over Havana. On December 19 its president promised hell on earth for any invader. On December 27 he said Cuba was no threat and did not want war. The warnings we found described a response to an attack or intrusion.[minrex speech dcbefore]</p><h3>How it unfolded</h3><p>Gen. Dan Caine said Trump gave Southern Command the order at 01:25 Eastern. Four F-35As released glide bombs 23 minutes later. The weapons arrived nine minutes after release. Trump said 32 bombs were used. No launch base was disclosed.[air re]</p><h3>Nearly a year of fuel restrictions</h3><p>The loss of Venezuelan oil and the January 29 tariff threat sharply reduced Cuba’s fuel supply, deepening a longstanding economic and energy crisis. A Russian tanker and limited U.S. private-sector imports provided some relief. Power, water, food production and health care remained severely disrupted.[oil rtveoil privatefuel water who agriculture]</p><p>Cuba said in May that it had no diesel or fuel oil left. The national grid failed three times in eight days in July, and again in August and September. UN officials reported more than 100,000 people waiting for surgery and, by August, about 3.5 million affected by water shortages. Counts of blackouts and protests vary by source.[maydiesel julyaj oncubagrid unmay vaccines acaps]</p><h3>What do we know about the drones?</h3><p>Earlier Cuban imagery documents unmanned aircraft, including surveillance devices and a 2025 firefighting demonstration. Independent Cuban analysis identified signs of military adaptation. In May, Axios reported intelligence claims about 300-plus imported military drones, without a public inventory.[meteoro dronecuba drone]</p><p>Images released after the strike show small aircraft, maritime hulls and a torpedo-like object. Specialists question their range and sophistication. Cuba denies hostile intent; the available evidence leaves the full arsenal, operational capabilities and imminence of any attack unestablished.[droneimages dronephoto test efecuba]</p><h3>Why then?</h3><p>On December 27, Trump discussed freeing Cuba and alleged arms production in the same call. The public record still leaves the precise timing of the decision open.[fox politics]</p><h3>Afterward</h3><p>Cuba severed diplomatic ties and suspended flights returning deportees; its government linked the attack to the fuel blockade. Guterres condemned the strike. Legislators in Washington questioned its authorization. The Security Council met on December 29 and took no action.[cubanips cubatext un hill councilap]</p>')+aircraftReading('F-35A')+placeGuide([...harborSites,'hav','Cuba','United States'],false)+row(byId('energy'),'Fuel blockade')+row(byId('humanitarian'),'UN relief plan')+row(byId('julythird'),'July blackouts')+row(byId('hospitals'),'Hospitals under strain')+row(byId('dronehistory'),'Earlier drone evidence')+row(byId('evidence'),'Evidence check')+row(byId('break'),'Cuban response')+row(byId('fox'),'Before the strike')+row(byId('statement'),'Cuba’s message that day')+row(byId('contact'),'Disputed contact'))
$('#zone').onchange=e=>{clock=+e.target.value;focus();rail(true)}
$('#play').onclick=()=>{
 if(timer)return stop()
 let list=filtered()
 if(!list.includes(ev)||list.at(-1)===ev)jump(list[0].id,false)
 $('#play').textContent='Ⅱ';$('#play').setAttribute('aria-label','Pause timeline')
 timer=setInterval(()=>step(1),6500)
}
function switchView(v){
 stop();view=v;nav()
 if(v==='Timeline')jump(ev.id)
 if(v==='People')profiles()
 if(v==='Sources')sources()
 if(v==='World map'){atlas('hav');mapAt('world')}
}
document.addEventListener('click',e=>{
 let b=e.target.closest('button')
 if(!b)return
 let d=b.dataset
 if(d.close!==undefined||d.go||d.view)dialog.close()
 if(d.go){const up=b.closest('#context,.mapList,dialog');jump(d.go);if(up||innerWidth<801)$('#timeline').scrollIntoView({block:'start'})}
 if(d.view){switchView(d.view);scrollTo(0,0)}
 if(d.person)person(d.person)
 if(d.groupCard)organization(d.groupCard)
 if(d.certainty!==undefined)modal('<h2>How firm is each claim?</h2><p>Entries about the run-up to the strike, the strike itself and the response label their claims, and name who made them. A paragraph without a label is background or our own comment.</p>'+certaintyKey())
 if(d.photo)photoNotes(d.photo)
 if(d.flip)flip(+d.flip,b.closest('.gallery'))
 if(d.range!==undefined)chooseRange(+d.range)
 if(d.step){stop();step(+d.step)}
 if(d.track){only=only===d.track?'':d.track;rail()}
 if(d.zoom!==undefined)zoomBy(+d.zoom)
 if(d.map){
   if(view==='World map'&&d.map==='bay')atlas('hav')
   mapAt(d.map,view==='Timeline'?ev.pins:site)
 }
 if(d.location)openPlace(d.location)
 if(d.shipyard!==undefined){
 modal(cite('<div class="kicker">Port of Havana</div><h2>Casablanca shipyard area</h2><p>RTVE places the strike in Casablanca, across the bay from Old Havana. This marker shows the general waterfront vicinity. Its rings do not represent a blast radius.[bay street]</p><p>Four warehouse units were targeted according to U.S. officials. Their contents remain disputed.[re test]</p>')+placeGuide([...harborSites,'Old Havana','hav'],false)+row(byId('impact'))+row(byId('damage'))+'<button class="outline" data-photo="port">View NASA archive photograph ↗</button>')
 }
})
document.addEventListener('keydown',e=>{
 const frame=dialog.open?dialog.querySelector('.gallery'):e.target.closest?.('#focus .gallery')
 if(frame&&['ArrowLeft','ArrowRight'].includes(e.key)&&!e.altKey&&!e.ctrlKey){e.preventDefault();flip(e.key==='ArrowLeft'?-1:1,frame);return}
 if(dialog.open||view!=='Timeline'||e.target.matches('input,select')||e.altKey||e.ctrlKey)return
 if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();stop();step(e.key==='ArrowLeft'?-1:1)}
})
// Swipe sideways on touch screens.
let touch=null
document.addEventListener('touchstart',e=>{const frame=e.target.closest('.gallery');touch=frame&&e.touches.length===1?[frame,e.touches[0].clientX,e.touches[0].clientY]:null},{passive:true})
document.addEventListener('touchend',e=>{
 if(!touch)return
 const [frame,x,y]=touch,dx=e.changedTouches[0].clientX-x,dy=e.changedTouches[0].clientY-y;touch=null
 if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy)*1.5&&frame.isConnected){e.preventDefault();flip(dx<0?1:-1,frame)}
},{passive:false})
$('#center').innerHTML=svg('M3 9V3H9M15 3H21V9M21 15V21H15M9 21H3V15M12 9A3 3 0 1 1 11.99 9')
function showRoute(){
 const key=location.hash.slice(1)
 if(key.startsWith('place-')&&Object.hasOwn(locations,key.slice(6)))openPlace(key.slice(6),false)
 else jump(byId(key)?.id||ev.id)
}
initTimeline()
showRoute()
window.addEventListener('popstate',showRoute)
window.addEventListener('resize',()=>{if(view==='Timeline'){rail();followSelection()}})
