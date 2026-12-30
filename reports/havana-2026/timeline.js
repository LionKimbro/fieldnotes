// The plot uses Havana calendar minutes. Convert the three clock readings for
// display only. Calendar events keep the date used by the reporting.
const DAY = 1440
const day = iso => Date.parse(iso+'T00:00:00Z')/60000
const strikeDay = day('2026-12-28')
// Include January in full so the final year label fits to the right of Jan 1.
const storyStart = day('2025-06-15'), storyEnd = day('2027-02-01')
const storySpan = storyEnd-storyStart, minSpan = 22
const presets = [
  ['Full story',storyStart,storySpan],
  ['Season',day('2026-06-01'),220*DAY],
  ['Final week',day('2026-12-22'),8*DAY],
  ['Two days',day('2026-12-27'),2*DAY],
  ['Strike night',strikeDay+134,54]
]
const nightIndex=presets.length-1
const lanes=['Policy','Diplomacy','Military','Civilian']
// These are directed steps, operational support and documented responses.
// Context links can go both ways, so never use them to infer cause and effect.
const directLinks=[
  ['caracas','ultimatum'],['ultimatum','energy'],['energy','ration'],['energy','humanitarian'],['energy','embargovote'],
  ['support','release'],['order','release'],['release','impact'],
  ...['damage','break','un','flights','congress','case','motives'].map(id=>['impact',id]),
  ['case','evidence'],['release','return'],
  ['leaflets','airwarning'],['impact','reply'],['impact','readytalk'],['impact','call'],['un','council']
]
function chainFrom(ids,reverse){
  const visited=new Set(ids)
  for(const id of visited){
    for(const [from,to] of directLinks){
      if(id===(reverse?to:from))visited.add(reverse?from:to)
    }
  }
  return visited
}
let tracedButton=null
function traceEvent(button){
  if(button===tracedButton)return
  tracedButton=button
  const chart=$('#timeline')
  for(const node of chart.querySelectorAll('[data-trace]'))node.removeAttribute('data-trace')
  chart.classList.toggle('tracing',!!button)
  if(!button)return
  const idsOf=el=>(el.dataset.group||el.dataset.go||el.dataset.anchor||'').split(',')
  const roots=new Set(idsOf(button))
  // Walk each direction independently. Going up to a parent, then down its
  // other branches, would incorrectly highlight siblings as consequences.
  const earlier=chainFrom(roots,true),later=chainFrom(roots,false)
  const has=(ids,set)=>ids.some(id=>set.has(id))
  for(const el of chart.querySelectorAll('.moment, [data-anchor], #members [data-go]')){
    const ids=idsOf(el)
    el.dataset.trace=has(ids,roots)?'here':has(ids,earlier)?'before':has(ids,later)?'after':'muted'
  }
  for(const el of chart.querySelectorAll('.edges [data-from]')){
    const {from,to}=el.dataset
    el.dataset.trace=earlier.has(to)?'before':later.has(from)?'after':'muted'
  }
  const before=earlier.size-roots.size,after=later.size-roots.size
  $('#chain-key').innerHTML=before+after?
    '<span>'+before+' preceding</span> → <b>'+(roots.size>1?roots.size+' grouped':byId([...roots][0]).short)+'</b> → <span>'+after+' following</span>':
    'No direct links recorded'
}
function bindTrace(){
  const chart=$('#timeline')
  const eventButton=el=>el?.closest?.('.moment, #members [data-go]')||null
  for(const type of ['pointerover','pointerout','focusin','focusout']){
    chart.addEventListener(type,e=>{
      if(e.pointerType==='touch'||dragging)return
      const entering=type==='pointerover'||type==='focusin'
      const button=eventButton(e.target)
      if(!button)return
      const related=eventButton(e.relatedTarget)
      if(button===related)return
      if(entering)traceEvent(button)
      else if(button===tracedButton)traceEvent(related)
    })
  }
  window.addEventListener('blur',()=>traceEvent(null))
}
// One topic can be selected. Pointing at or focusing another previews it.
// This only marks elements, so the layout never shifts under the pointer.
let topic='',topicPreview=''
function showTopic(){
  const active=topicPreview||topic,chart=$('#timeline')
  chart.classList.toggle('by-topic',!!active)
  for(const b of all('#topics button')){
    b.setAttribute('aria-pressed',b.dataset.topic===topic)
    b.classList.toggle('preview',b.dataset.topic===topicPreview)
  }
  const matches=id=>byId(id).tags.includes(active)
  for(const el of chart.querySelectorAll('.moment, [data-anchor], #members [data-go], .edges [data-from]')){
    const {group,go,anchor,from,to}=el.dataset
    const ids=from?[from,to]:(group||go||anchor).split(',')
    const count=ids.filter(matches).length
    if(active)el.dataset.topical=(from?count===2:count)?'yes':'no'
    else delete el.dataset.topical
    const badge=group&&el.querySelector('b')
    if(badge){
      badge.dataset.total??=badge.textContent
      badge.textContent=active&&count?count+'/'+ids.length:badge.dataset.total
    }
  }
}
function initTopics(){
  const box=$('#topics')
  box.innerHTML=Object.entries(topics).map(([key,[name,about]])=>'<button data-topic="'+key+'" aria-pressed="false" title="'+esc(about+' · '+events.filter(e=>e.tags.includes(key)).length+' events')+'">'+name+'</button>').join('')
  const preview=key=>{if(key!==topicPreview){topicPreview=key;showTopic()}}
  const keyOf=el=>el?.closest?.('[data-topic]')?.dataset.topic||''
  box.addEventListener('pointerover',e=>{if(e.pointerType!=='touch')preview(keyOf(e.target))})
  box.addEventListener('pointerleave',()=>preview(''))
  box.addEventListener('focusin',e=>{if(e.target.matches(':focus-visible'))preview(keyOf(e.target))})
  box.addEventListener('focusout',()=>preview(''))
  box.addEventListener('click',e=>{
    const key=keyOf(e.target)
    if(!key)return
    topic=topic===key?'':key
    // Drop the preview too, so releasing a topic shows at once under the pointer.
    topicPreview=''
    showTopic()
  })
}
const laneHeight=63,memberStep=28
const exact = e=>e.clock.includes(':')
const periods = {
  build: [0,2*DAY,false,'25–26 Dec'],
  support: [12*60,18*60,true,'Afternoon'],
  case: [6*60,12*60,true,'Morning']
}
function interval(e){
  const date=day(e.date)
  if(exact(e)){
    const [h,m]=e.clock.split(':').map(Number)
    return [date+h*60+m,date+h*60+m]
  }
  if(periods[e.id])return periods[e.id].slice(0,2).map(n=>n+date)
  return [date,date+DAY]
}
const midpoint=e=>interval(e).reduce((a,b)=>(a+b)/2)
const fmt=(t,pattern)=>d3.utcFormat(pattern)(new Date(t*60000))
const limit=(n,a,b)=>Math.min(b,Math.max(a,n))
let leftTime, span, preset, dragging
// The group unfolded in its track, as comma-separated event ids.
let opened=''
// Zooming can only separate entries by date or clock time. These have neither.
const inseparable=list=>list.every(e=>e.date===list[0].date&&!exact(e))
function setWindow(start,width,index=-1){
  $('#members').hidden=true
  if(width!==span)opened=''
  span=limit(width,minSpan,storySpan)
  leftTime=limit(start,storyStart,storyEnd-span)
  preset=span===storySpan?0:index
}
function chooseRange(i){
  stop()
  only=''
  setWindow(presets[i][1],presets[i][2],i)
  if(!inView(ev))jump('impact')
  else rail()
  followSelection()
}
function filtered(){return events.filter(e=>!only||e.track===only)}
function inView(e){
  const [a,b]=interval(e)
  return (exact(e)?b>=leftTime:b>leftTime)&&a<leftTime+span
}
function revealEvent(e){
  if(leftTime===undefined){
    const i=exact(e)||['damage','return'].includes(e.id)?nightIndex:e.date>='2026-12-22'?2:0
    setWindow(presets[i][1],presets[i][2],i)
  }
  if(inView(e))return
  if(span<2*DAY&&!exact(e)){
    if(e.date>='2026-12-22')setWindow(presets[2][1],presets[2][2],2)
    else setWindow(midpoint(e)-5*DAY,10*DAY)
  }else setWindow(midpoint(e)-span/2,span)
}
function timeZoom(width,t,ratio=.5){
  stop()
  width=limit(width,minSpan,storySpan)
  setWindow(t-ratio*width,width)
  rail()
}
function scaleAroundSelection(width){
  const t=midpoint(ev)
  const inside=t>leftTime&&t<leftTime+span
  const target=inside&&(exact(ev)||span>DAY*2)?t:leftTime+span/2
  timeZoom(width,target,limit((target-leftTime)/span,.21,.79))
}
function moveWindow(start){
  stop()
  setWindow(start,span)
  drawTimeline()
  updateControls()
}
function eventDate(e){
  if(exact(e))return fmt(midpoint(e)+clock*60,'%H:%M')
  return e.id==='build'?'25–26 Dec':fmt(day(e.date),'%-d %b')
}
function groupLabel(list){
  if(list.every(e=>e.date==='2026-12-28')){
    if(list.some(e=>exact(e)))return 'Airstrike'
    if(list.length>1)return {Diplomacy:'Responses',Civilian:'Civilian impact',Policy:'U.S. response',Military:'Operation'}[list[0].track]
  }
  if(list.some(e=>e.id==='impact'))return 'Strike & lead-up'
  if(list.some(e=>e.id==='fox'))return '“Free Cuba” & more'
  return list[0].track+' events'
}
function openGroup(ids){
  const list=ids.split(',').map(byId)
  const measured=list.filter(exact)
  const listMembers=()=>{
    const el=$('#members')
    el.hidden=false
    el.innerHTML='<span class="small">In this group</span>'+list.map(e=>'<button data-go="'+e.id+'" class="'+(e===ev?'current':'')+'">'+eventDate(e)+' · '+e.short+'</button>').join('')+'<button data-dismiss="1" aria-label="Close group">×</button>'
    showTopic()
  }
  const showMembers=()=>{
    if(!list.includes(ev))jump((list.find(e=>inView(e)&&e.tags.includes(topic))||list.find(inView)||list[0]).id)
    listMembers()
    followSelection()
  }
  // Keep the surrounding dates in view. Small screens list the group below.
  if(inseparable(list)){
    if(innerWidth<=720){listMembers();return}
    opened=opened===ids?'':ids
    drawTimeline()
    $('#rail [data-group="'+ids+'"]')?.focus({preventScroll:true})
    return
  }
  if(measured.length>=2){
    if(span>54){chooseRange(nightIndex);showMembers();return}
    const a=midpoint(measured[0]),b=midpoint(measured.at(-1))
    if(span>minSpan+1){timeZoom(Math.max(minSpan,(b-a)*1.6),(a+b)/2);showMembers();return}
  }
  const start=day(list[0].date),end=day(list.at(-1).date)+DAY
  if(end-start>DAY&&span>(end-start)*1.3){
    const next=Math.min(span*.68,(end-start)*1.25)
    timeZoom(next,(start+end)/2)
    showMembers()
    return
  }
  modal('<div class="kicker">'+list[0].track+' · '+stamp(list[0]).split(' · ')[0]+'</div><h2>'+groupLabel(list)+'</h2><p>These entries share a reporting window. Their order here does not establish precise timing.</p>'+list.map(e=>row(e,e.clock||eventDate(e))).join(''))
}
function groupItems(items,x,w,cardW){
  // Group only within a lane. A common timestamp never becomes two different times.
  // Beyond two days, an approximate hour would only pull neighboring dates together.
  const place=e=>span>2*DAY&&periods[e.id]?.[2]?day(e.date)+DAY/2:midpoint(e)
  const groups=[]
  for(const e of items.slice().sort((a,b)=>place(a)-place(b))){
    const center=limit(x(place(e)),cardW/2+5,w-cardW/2-5)
    const prev=groups.at(-1)
    if(prev&&center-prev.center<cardW+6){
      prev.list.push(e)
      prev.center=(prev.first+center)/2
    }else groups.push({list:[e],first:center,center})
  }
  return groups
}
// Calendar boundaries are independent of the tick density chosen for labels.
// The mini-map always uses the full reporting calendar. Only the detailed
// clock axis moves with the time zone selector.
function calendarGuides(start,end,width){
  const months=d3.utcMonth.range(new Date(start*60000),new Date(end*60000))
  return months.map(date=>{
    const fraction=(+date/60000-start)/(end-start)
    if(fraction<=0)return ''
    const position=width?fraction*width+'px':fraction*100+'%'
    if(date.getUTCMonth()!==0)return '<div class="month-boundary" style="left:'+position+'"></div>'
    const year=date.getUTCFullYear()
    // At the very edge, move the pair of labels inward, never the line.
    const edge=width&&fraction*width<42?' near-start':width&&(1-fraction)*width<42?' near-end':''
    return '<div class="year-boundary'+edge+'" style="left:'+position+'"><span class="year-pair"><strong class="year-left">'+(year-1)+'</strong><strong class="year-right">'+year+'</strong></span></div>'
  }).join('')
}
const overviewGuides=calendarGuides(storyStart,storyEnd)
function axisWindow(){
  const start=leftTime+(span<=2*DAY?clock*60:0),end=start+span
  return {start,end}
}
// The pinned corner describes just the part visible past the sticky track
// column. The footer still describes the entire selected zoom window.
function updateAxisYears(){
  const box=$('.timebox'),width=$('#rail').clientWidth-($('#rail .unknown')?.offsetWidth||0)
  if(!width)return
  const {start}=axisWindow()
  const left=limit(box.scrollLeft,0,width)
  const right=Math.min(width,left+box.clientWidth-$('#tracks').offsetWidth)
  const first=fmt(start+span*left/width,'%Y'),last=fmt(start+span*right/width-.001,'%Y')
  const label=first===last?first:first+'–'+last
  if($('#axis-years').textContent!==label)$('#axis-years').textContent=label
}
function updateControls(){
  const list=filtered(),idx=events.indexOf(ev)
  $('#ranges').innerHTML=presets.map(([name],i)=>'<button data-range="'+i+'" aria-pressed="'+(i===preset)+'" class="'+(i===preset?'active':'')+'">'+name+'</button>').join('')
  for(const n of [-1,1]){
    $('[data-step="'+n+'"]').disabled=!list.some(e=>n*(events.indexOf(e)-idx)>0)
    $('[data-pan="'+n+'"]').disabled=n<0?leftTime<=storyStart:leftTime+span>=storyEnd
  }
  $('[data-scale="in"]').disabled=span<=minSpan
  $('[data-scale="out"]').disabled=span>=storySpan
  $('#scale').value=Math.round(1000*Math.log(storySpan/span)/Math.log(storySpan/minSpan))
  $('#scale').setAttribute('aria-valuetext',span<DAY?Math.round(span)+' minutes':Math.round(span/DAY)+' days')
  const {start:a,end}=axisWindow(),b=end-.001
  const label=span<DAY?fmt(a,'%-d %b %Y · %H:%M')+' – '+fmt(end,fmt(a,'%Y-%m-%d')===fmt(end,'%Y-%m-%d')?'%H:%M':'%-d %b %Y · %H:%M'):
    fmt(a,fmt(a,'%Y')!==fmt(b,'%Y')?'%-d %b %Y':'%-d %b')+' – '+fmt(b,'%-d %b %Y')
  $('#window').textContent=label
  const top=100*(leftTime-storyStart)/storySpan,coverage=100*span/storySpan
  $('#overview').innerHTML=overviewGuides+events.map(e=>'<i data-anchor="'+e.id+'" style="left:'+100*(midpoint(e)-storyStart)/storySpan+'%;background:'+colors[e.track]+'"></i>').join('')+'<b style="left:min('+top+'%,calc(100% - 12px));width:'+coverage+'%"></b>'
  showTopic()
}
function rail(){
  updateControls()
  drawTimeline()
}
function followSelection(){
  const box=$('.timebox'),selected=$('#rail .chosen')
  if(!selected||box.scrollWidth<=box.clientWidth)return
  box.scrollLeft=selected.offsetLeft+selected.offsetWidth/2-(box.clientWidth-$('#tracks').offsetWidth)/2
  updateAxisYears()
}
function drawTimeline(){
  traceEvent(null)
  const el=$('#rail'),width=el.clientWidth
  if(!width)return
  const close=span<=2*DAY
  const visible=filtered().filter(inView)
  // Keep a calendar-day entry out of the clock plot. If the two-day
  // comparison includes the interview, mark its *whole* date explicitly.
  const timed=visible.filter(e=>exact(e)||!close||periods[e.id]||(e.id==='fox'&&span===2*DAY))
  const docked=visible.filter(e=>!timed.includes(e))
  const dockW=docked.length?Math.min(217,Math.max(166,width*.2)):0
  const w=width-dockW
  const cardW=limit(w*.116,105,130)
  const fullStory=span===storySpan
  const headerHeight=52
  el.parentElement.style.setProperty('--axis-height',headerHeight+'px')
  const x=t=>(t-leftTime)*w/span
  // An unfolded group adds height to its own track and moves the others down.
  const openList=opened?opened.split(',').map(byId):[]
  const rows=[]
  let h=headerHeight
  for(const track of lanes){
    const groups=groupItems(timed.filter(e=>e.track===track),x,w,cardW)
    const extras=docked.filter(e=>e.track===track)
    const isOpen=openList.length>2&&[...groups.map(g=>g.list),extras].some(list=>list.map(e=>e.id).join(',')===opened)
    const height=laneHeight+(isOpen?openList.length*memberStep+7:0)
    rows.push({track,groups,extras,top:h,height})
    h+=height
  }
  const {start,end}=axisWindow()
  const scale=d3.scaleUtc().domain([new Date(start*60000),new Date(end*60000)]).range([0,w])
  const ticks=fullStory ? scale.ticks(d3.utcMonth) :
    span>2*DAY&&span<=14*DAY ? scale.ticks(d3.utcDay) : scale.ticks(Math.max(3,Math.floor(w/(span<DAY?74:88))))
  let html='',grid=calendarGuides(start,end,w),svgPaths='',positions={}
  el.classList.toggle('multi-year',fmt(start,'%Y')!==fmt(end-.001,'%Y'))
  const monthScale=ticks.every(t=>t.getUTCDate()===1)
  let lastLabel=-100
  for(const t of ticks){
    const xx=scale(t)
    const pattern=close?(+t%86400000===0?'%-d %b':'%H:%M'):monthScale?'%b':'%-d %b'
    const label=d3.utcFormat(pattern)(t)
    const show=xx>lastLabel+(fullStory?34:55)&&xx+label.length*7<w-5
    if(show)lastLabel=xx
    const firstOfMonth=t.getUTCDate()===1&&+t%86400000===0
    grid+='<div class="rule'+(firstOfMonth?' calendar-tick':'')+'" style="left:'+xx+'px">'+(show?'<span>'+label+'</span>':'')+'</div>'
  }
  const dockDay=dockW&&docked.every(e=>e.date===docked[0].date)?eventDate(docked[0])+' · ':''
  if(dockW)grid+='<div class="unknown" style="width:'+dockW+'px"><span>'+dockDay+'No exact time</span></div>'
  const labels=lanes.map((key,i)=>{
    const count=events.filter(e=>e.track===key&&inView(e)).length
    return '<button data-track="'+key+'" aria-pressed="'+(only===key)+'" title="'+(only===key?'Show all tracks':'Show only '+key)+'" style="--track:'+colors[key]+';height:'+rows[i].height+'px"><i class="dot"></i>'+key+'<small>'+(only===key?'×':count||'')+'</small></button>'
  }).join('')
  if($('#tracks').dataset.view!==labels){
    $('#tracks').innerHTML='<button id="allTracks" data-clear="1" title="Show all tracks"><strong id="axis-years"></strong>'+(only?'Show all':'Tracks')+'</button>'+labels
    $('#tracks').dataset.view=labels
  }
  function card(list,mid,y,wide,docked=false,compact=false){
    const ids=list.map(v=>v.id).join(','),opens=list.length>1&&inseparable(list),isOpen=opens&&opened===ids
    const e=list[0],multi=list.length>1,active=list.includes(ev)&&!isOpen,timedOne=exact(e)&&!multi
    const shown=active?ev:e
    const color=colors[e.track]
    const dates=eventDate(e)+(multi&&e.date!==list.at(-1).date?' – '+eventDate(list.at(-1)):'')
    let title=multi?groupLabel(list):e.short
    let meta=docked?(multi?eventDate(e):e.clock||eventDate(e)):dates
    const approximate=!multi&&periods[e.id]?.[2]&&close
    if(approximate)meta=periods[e.id][3]
    if(e.id==='fox'&&close)meta='27 Dec · untimed'
    if(multi&&e.id==='build')meta='25 – '+eventDate(list.at(-1))
    if(multi&&docked&&!opens)title=shown.short
    if(multi&&e.track==='Military'&&list.some(exact)&&e.date===list.at(-1).date)meta='28 Dec'
    const key=(multi?'data-group="'+ids+'"'+(opens?' aria-expanded="'+isOpen+'"':''):'data-go="'+e.id+'"')+(approximate?' data-fade="true"':'')
    const desc=esc((multi?(isOpen?'Close ':opens?'Show ':'Explore ')+list.length+' events · ':'')+list.map(v=>stamp(v,true)+' — '+v.short).join(' / '))
    const left=mid-wide/2
    const box={l:left,r:left+wide,y,mid,half:compact?12:21}
    if(!multi)positions[e.id]=box
    else if(!isOpen&&(list.every(exact)||list.every(v=>v.date<'2026-12-28'))){
      // One target for the whole group. Suppress internal arrows until expanded.
      // Mixed strike-day groups stay unlinked, or their arrows would imply an order.
      for(const item of list)positions[item.id]=box
    }
    html+='<button '+key+' title="'+desc+'" aria-label="'+desc+'" class="moment '+(multi?'bundle ':'')+(opens?'opens ':'')+(compact&&!docked&&span>14*DAY?'dated ':'')+(active?'chosen ':'')+(timedOne?'precise ':'')+(docked?'no-clock ':'')+(compact?'thin':'')+'" style="--track:'+color+';left:'+left+'px;top:'+(y-(compact?12:21))+'px;width:'+wide+'px"><small>'+meta+'</small><strong>'+title+'</strong>'+(multi?'<b>'+(docked&&!opens?'+'+(list.length-1):list.length)+'</b>':'')+'</button>'
  }
  // Entries under an open group. They sit below the track's other cards.
  function members(list,mid,y,docked){
    const wide=docked?dockW-26:176
    const center=docked?mid:limit(mid,wide/2+5,w-wide/2-5)
    list.forEach((e,j)=>card([e],center,y+laneHeight/2+10+j*memberStep,wide,docked,true))
  }
  rows.forEach(({track:k,groups,extras,top,height})=>{
    const y=top+laneHeight/2
    grid+='<div class="lane" style="top:'+top+'px;height:'+height+'px;--track:'+colors[k]+'"></div>'
    const row=timed.filter(e=>e.track===k)
    for(const e of row){
      const [a,b]=interval(e),start=limit(x(a),0,w),end=limit(x(b),0,w)
      const period=periods[e.id]
      if(period){
        const fuzzy=period[2]
        grid+='<div data-anchor="'+e.id+'" class="period '+(fuzzy?'fuzzy':'')+'" style="--track:'+colors[k]+';top:'+(y-25)+'px;left:'+start+'px;width:'+Math.max(2,end-start)+'px;--full:'+(x(b)-x(a))+'px;--offset:'+(x(a)-start)+'px"></div>'
      }
      const anchor=(start+end)/2
      if(exact(e)||!period||end-start<10){
        grid+='<i class="anchor '+(exact(e)?'point':'')+'" data-anchor="'+e.id+'" style="--track:'+colors[k]+';top:'+(y+25)+'px;left:'+anchor+'px;width:'+(!exact(e)?Math.max(3,end-start):7)+'px"></i>'
      }
    }
    groups.forEach(({list,center},j)=>{
      if(list.length===2&&inseparable(list)){
        // Show a same-day pair at once, as wide as the neighbors allow.
        const room=[groups[j-1],groups[j+1]].filter(Boolean).map(g=>2*(Math.abs(g.center-center)-cardW/2-6))
        const wide=limit(Math.min(...room,2*(center-3),2*(w-3-center)),cardW,176)
        list.forEach((e,n)=>card([e],center,y+(n?10:-16),wide,false,true))
        return
      }
      card(list,center,y,cardW)
      if(opened===list.map(e=>e.id).join(',')&&height>laneHeight)members(list,center,y,false)
    })
    if(extras.length===2&&extras[0].date===extras[1].date){
      extras.forEach((e,j)=>card([e],w+dockW/2,y+(j?14:-14),dockW-26,true,true))
    }else if(extras.length){
      card(extras,w+dockW/2,y,dockW-26,true)
      if(height>laneHeight&&opened===extras.map(e=>e.id).join(','))members(extras,w+dockW/2,y,true)
    }
  })
  // Arrows are curated separately from related reading. Branch after release,
  // not after the civilian response. No minute is assigned to the return.
  const drawn=new Map()
  function direct(a,b,branch=false){
    const p=positions[a],q=positions[b]
    if(!p||!q||p===q)return
    // Cards on different tracks can overlap in time. Join their facing edges.
    const stacked=p.r>=q.l-6
    if(stacked&&(branch||p.y===q.y||q.mid<=p.mid))return
    // Several links can join the same two groups. Draw one arrow.
    if(drawn.get(p)?.has(q))return
    drawn.set(p,(drawn.get(p)||new Set()).add(q))
    const first=p.r+2,last=q.l-4,gap=last-first,mid=(first+last)/2
    let d='M'+first+' '+p.y+' H'+last
    if(branch){
      d='M'+(p.r-14)+' '+(p.y+21)+' q0 8 9 8 H'+(last-29)+' Q'+(last-13)+' '+(p.y+29)+' '+(last-13)+' '+(p.y+13)+' Q'+(last-13)+' '+p.y+' '+last+' '+p.y
    }else if(p.y!==q.y){
      d='M'+first+' '+p.y+' C'+mid+' '+p.y+' '+mid+' '+q.y+' '+last+' '+q.y
    }
    if(stacked){
      const way=Math.sign(q.y-p.y),x1=Math.max(p.mid,p.r-20),x2=Math.min(q.mid,q.l+20),y1=p.y+way*(p.half+2),y2=q.y-way*(q.half+4),bend=(y1+y2)/2
      d='M'+x1+' '+y1+' C'+x1+' '+bend+' '+x2+' '+bend+' '+x2+' '+y2
    }
    const link=' data-from="'+a+'" data-to="'+b+'"'
    if(branch)svgPaths+='<path class="bridge"'+link+' d="'+d+'"/>'
    svgPaths+='<path'+link+' d="'+d+'" marker-end="url(#arr)"/>'
    if(!branch&&p.y===q.y&&gap>20&&exact(byId(a))&&exact(byId(b))){
      const diff=midpoint(byId(b))-midpoint(byId(a))
      svgPaths+='<text'+link+' x="'+mid+'" y="'+(p.y-(gap>46?7:25))+'">'+diff+' min</text>'
    }
  }
  for(const [a,b] of directLinks)direct(a,b,b==='return'&&positions.release!==positions.impact)
  if(!visible.length)html+='<button class="empty-time" data-home="1">No entries in view · Return to selection ↗</button>'
  const arrows='<svg class="edges" width="'+width+'" height="'+h+'"><defs><marker id="arr" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0 0L6 3L0 6Z" fill="#667c86"/></marker></defs>'+svgPaths+'</svg>'
  el.innerHTML=grid+arrows+html
  showTopic()
  updateAxisYears()
}
function initTimeline(){
  bindTrace()
  initTopics()
  $('.timebox').addEventListener('scroll',updateAxisYears)
  const railEl=$('#rail'),strip=$('#overview')
  const slider=$('#scale')
  slider.oninput=()=>scaleAroundSelection(storySpan*(minSpan/storySpan)**(+slider.value/1000))
  slider.onchange=followSelection
  function pan(e){
    if(!dragging)return
    const {start,time,width,overview}=dragging
    const delta=(e.clientX-start)/width
    if(overview)moveWindow(time+delta*storySpan)
    else moveWindow(time-delta*span)
  }
  for(const area of [railEl,strip]){
    area.onpointerdown=e=>{
      if(e.button!==0||e.target.closest('button')||e.pointerType==='touch'&&area===railEl&&$('.timebox').scrollWidth>$('.timebox').clientWidth)return
      const overview=area===strip
      const width=area.clientWidth-(overview?0:($('#rail .unknown')?.offsetWidth||0))
      if(overview&&e.target.tagName!=='B')moveWindow(storyStart+(e.clientX-area.getBoundingClientRect().left)*storySpan/width-span/2)
      dragging={start:e.clientX,time:leftTime,width,overview}
      area.setPointerCapture(e.pointerId)
    }
    area.onpointermove=pan
    area.onlostpointercapture=()=>dragging=null
  }
  railEl.addEventListener('wheel',e=>{
    const r=railEl.getBoundingClientRect()
    if(e.ctrlKey||e.metaKey){
      e.preventDefault()
      const pos=limit((e.clientX-r.left)/(r.width-($('#rail .unknown')?.offsetWidth||0)),0,1)
      timeZoom(span*Math.exp(limit(e.deltaY*.004,-1,1)),leftTime+span*pos,pos)
    }else if(e.shiftKey||Math.abs(e.deltaX)>Math.abs(e.deltaY)){
      e.preventDefault()
      moveWindow(leftTime+(e.deltaX||e.deltaY)*span/r.width)
    }
  },{passive:false})
  $('#timeline').addEventListener('click',e=>{
    const b=e.target.closest('button')
    if(!b)return
    const d=b.dataset
    if(d.clear){only='';rail()}
    if(d.dismiss)$('#members').hidden=true
    if(d.home){only='';revealEvent(ev);rail()}
    if(d.group){stop();openGroup(d.group)}
    if(d.scale){scaleAroundSelection(span*(d.scale==='in' ? .5 : 2));followSelection()}
    if(d.pan)moveWindow(leftTime+Number(d.pan)*span*.65)
    if(((d.group&&!b.hasAttribute('aria-expanded'))||d.scale||d.range!==undefined)&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
      railEl.animate([{opacity:.45,transform:'scaleX(.985)'},{opacity:1,transform:'none'}],{duration:220,easing:'ease-out'})
    }
  })
  $('#how').onclick=()=>modal('<div class="kicker">Timeline guide</div><h2>Reading the tracks</h2><p>Hover over an event or focus it with Tab to trace the preceding steps in blue and the consequences in rust. Counts include directly linked events outside the current window. Groups combine their members’ links. Background reading is excluded.</p><p>Horizontal distance measures time. Drag the grid or scroll sideways to move through time. Use the slider, + and −, or Ctrl + wheel to zoom. The strip below the chart covers the full story.</p><p>Click a numbered group to zoom in on it. When its entries share a date and have no clock times, zooming cannot separate them, so the group opens in place instead. Click it again to close it. Two entries on the same day appear together without a click. Select a track name to isolate it.</p><p>Topic buttons beside the time ranges highlight related events across every track and fade the rest. Point at one to preview it, click to keep it, and click again to release it. On a group, 3/13 means that three of its 13 events match. Topics are editorial labels, and an event can have more than one.</p><p>Dots mark clock times. Thin bars mark calendar dates. Read positions from the markers below the labels. A solid band covers a reported period, including the two dates of the tanker movements. Fades indicate rough windows for morning (06–12) or afternoon (12–18) in Havana. These are editorial guides, not measured probabilities or flight durations.</p><p>At close zoom the separate right column holds events with no established hour. Arrows identify direct steps or responses. The return branch starts at release because the reporting does not place the turn relative to impact. No connection is inferred from the order of rows.</p>'+row(byId('release'),'View the release'))
}
