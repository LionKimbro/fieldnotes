// Run from the repository root using the same Edge setup as scripts/test.cjs.
const assert = require('node:assert/strict')
const {pathToFileURL} = require('node:url')
const {chromium} = require('../.work/node_modules/playwright-core')
;(async()=>{
 const browser=await chromium.launch({channel:'msedge',headless:true})
 try {
  const p=await browser.newPage({viewport:{width:1410,height:970},reducedMotion:'reduce'})
  const errors=[]
  p.on('pageerror',e=>errors.push(e.message))
  p.setDefaultTimeout(4000)
  await p.goto(pathToFileURL(process.cwd()+'/reports/havana-2026/index.html').href)
  await p.waitForSelector('#rail .chosen')
  await p.evaluate(()=>document.fonts.ready)
  const shot=async name=>p.locator('#timeline').screenshot({path:'.work/check-'+name+'.png'})
  const go=i=>p.click('#ranges [data-range="'+i+'"]')
  await shot('strike')
  for (const width of [1410,1180,1050,860,725,520,390,360]){
    await p.setViewportSize({width,height:970})
    const report=await p.evaluate(()=>{
      const bad=[]
      function checkGuides(selector,start,end){
        const box=$(selector).getBoundingClientRect()
        const width=box.width-($(selector+' .unknown')?.offsetWidth||0)
        const boundaries=all(selector+' .year-boundary,'+selector+' .month-boundary')
        const expected=[]
        for(let y=2025;y<=2027;y++)for(let m=0;m<12;m++){
          const t=Date.UTC(y,m,1)/60000
          if(t>start&&t<end)expected.push({t,y,m})
        }
        if(boundaries.length!==expected.length)return bad.push('Calendar count '+selector+' '+start)
        boundaries.forEach((line,index)=>{
          const {t,y,m}=expected[index]
          const x=box.left+width*(t-start)/(end-start)
          if(Math.abs(line.getBoundingClientRect().left-x)>.5)bad.push('Displaced boundary '+y+'/'+(m+1))
          if(m!==0){
            if(!line.matches('.month-boundary')||line.textContent)bad.push('Unexpected month label')
            return
          }
          const left=line.querySelector('.year-left'),right=line.querySelector('.year-right')
          if(+left.textContent!==y-1||+right.textContent!==y)bad.push('Incorrect year boundary '+y)
          const pair=line.querySelector('.year-pair').getBoundingClientRect()
          const area=selector==='#overview'?$('#timeline').getBoundingClientRect():box
          if(pair.left<area.left||pair.right>area.right)bad.push('Clipped year '+selector+' '+y)
        })
      }
      function checkWindow(){
        const start=leftTime+(span<=2*DAY?clock*60:0),end=start+span
        const y=fmt(start,'%Y'),z=fmt(end-.001,'%Y')
        const box=$('.timebox')
        if((box.clientWidth===box.scrollWidth||y===z)&&$('#axis-years').textContent!==(y===z?y:y+'–'+z))bad.push('Missing axis year '+y)
        if(!$('#window').textContent.includes(y)||!$('#window').textContent.includes(z))bad.push('Missing footer year '+y)
        checkGuides('#rail',start,end)
        checkGuides('#overview',storyStart,storyEnd)
        if(document.body.scrollWidth>innerWidth)bad.push('Page overflow '+start)
      }
      for(const [start,length] of [[day('2026-09-08'),141*DAY],[day('2025-12-31'),44*DAY],
        [day('2026-01-01'),365*DAY],[day('2026-02-28'),2*DAY],[day('2027-01-01')-20,40]]){
        setWindow(start,length)
        rail()
        checkWindow()
      }
      for(let i=0;i<presets.length;i++){
        chooseRange(i)
        checkWindow()
        const ids=all('#rail .moment').flatMap(b=>(b.dataset.group||b.dataset.go).split(','))
        for(const e of events.filter(inView))if(!ids.includes(e.id))bad.push('Missing '+e.id)
        const boxes=all('#rail .moment').map(b=>b.getBoundingClientRect())
        for(let a=0;a<boxes.length;a++)for(let b=0;b<a;b++){
          const l=boxes[a],r=boxes[b]
          if(l.left<r.right&&l.right>r.left&&l.top<r.bottom&&l.bottom>r.top)bad.push('Overlap in '+presets[i][0])
        }
      }
      const pos=id=>parseFloat($('[data-anchor="'+id+'"]').style.left)
      const ratio=(pos('release')-pos('order'))/(pos('impact')-pos('release'))
      if(Math.abs(ratio-23/9)>.001)bad.push('Incorrect ratio')
      for(const [a,b] of [['order','release'],['release','impact'],['release','return'],['impact','damage']]){
        if(!$('.edges [data-from="'+a+'"][data-to="'+b+'"]'))bad.push('Missing link '+a+' → '+b)
      }
      if($('.edges [data-from="damage"]'))bad.push('Incorrect outgoing arrow')
      return bad
    })
    assert.deepEqual(report,[],width+'px • '+report)
  }
  await shot('mobile-years')
  await go(0)
  for(const [offset,years] of [[0,'2025'],[350,'2026'],[900,'2026–2027']]){
    await p.evaluate(x=>$('.timebox').scrollLeft=x,offset)
    await p.waitForFunction(label=>$('#axis-years').textContent===label,years)
  }
  await shot('mobile-full')
  await p.setViewportSize({width:1410,height:970})
  await p.evaluate(()=>{setWindow(day('2026-09-08'),141*DAY);rail()})
  await shot('september')
  await go(3);await shot('two')
  assert.equal(await p.locator('.fuzzy').count(),2)
  await go(2);await shot('week')
  await go(1);await shot('season')
  await p.click('#rail [data-group*="impact"]')
  assert.equal(await p.locator('#ranges .active').textContent(),'Strike night')
  assert.ok(await p.locator('#members [data-go="support"]').isVisible())
  await p.click('#members [data-go="support"]')
  const aircraftLinks=p.locator('#focus .reading:not(.geography) .read-link')
  assert.equal(await aircraftLinks.count(),4)
  assert.equal(await p.locator('#focus .geography .read-link').count(),12)
  await p.click('#focus [data-person="caine"]')
  assert.ok((await p.locator('dialog [data-publisher="Grokipedia"]').getAttribute('href')).endsWith('/Daniel_Caine'))
  await p.hover('dialog [data-publisher="Grokipedia"]')
  assert.ok(await p.locator('#tip').isVisible())
  await p.keyboard.press('Escape')
  await go(4)
  await p.selectOption('#zone','4')
  assert.match(await p.locator('#rail [data-go="impact"]').innerText(),/06:57/)
  const position=await p.evaluate(()=>leftTime)
  await p.hover('#rail')
  await p.mouse.wheel(-90,0)
  await p.waitForFunction(t=>leftTime<t,position)
  await p.click('[data-scale="out"]')
  assert.ok(await p.evaluate(()=>span>54))
  await go(0)
  await shot('years')
  await p.click('#rail [data-group*="march"]')
  assert.ok(await p.locator('#members [data-go="march"]').isVisible())
  const checks=await p.evaluate(()=>{
    let count=0
    for(const e of events){
      jump(e.id)
      if(!$('#rail .chosen'))throw Error('Not visible '+e.id)
      for(const subject of all('#focus .subject')){
        const linkCount=subject.querySelectorAll('.read-link').length
        const oneLink=['Morón','Cabañas','2020 True Centre Flying Boat'].some(name=>subject.textContent.startsWith(name))
        if(linkCount!==(oneLink?1:2))throw Error(e.id)
        count++
      }
      for(const link of all('#focus [data-person]'))if(!people[link.dataset.person])throw Error('No person')
    }
    for(const key of Object.keys(people)){
      person(key)
      const slugs=reading[key]||[],expected=(slugs.length?slugs.length===1?2:slugs.filter(Boolean).length:0)+(key==='mylrea')
      if(all('dialog .profile-links a').length!==expected||!!photos[key]!==!!$('dialog .namecard img'))throw Error(key)
      dialog.close()
    }
    return count
  })
  assert.ok(checks>=9)
  assert.deepEqual(errors,[])
  // The oil thread reads as one connected story when zoomed to early 2026.
  await p.setViewportSize({width:1420,height:1000})
  const thread=await p.evaluate(()=>{
    only=''
    return [[75,'2025-12-16'],[50,'2025-12-28']].flatMap(([days,from])=>{
      span=days*DAY;leftTime=day(from);rail()
      return [['caracas','ultimatum'],['ultimatum','energy'],['energy','ration']].filter(([a,b])=>!$('#rail .edges [data-from="'+a+'"][data-to="'+b+'"]')).map(v=>days+' days '+v)
    }).join(' / ')
  })
  if(thread)throw Error('Missing oil thread arrows: '+thread)
  // Same-day entries stay in context: pairs show at once, larger groups open in place.
  await go(2)
  await p.waitForSelector('#rail [aria-expanded=false]')
  const week=()=>p.evaluate(()=>[leftTime,span,$('#rail').offsetHeight])
  const [from,length,tall]=await week()
  for(const id of ['dec22','senatefuel','statement','contact','council','call','damage','flights'])assert.equal(await p.locator('#rail [data-go="'+id+'"]').count(),1,id)
  await p.click('#rail [data-group*="congress"]')
  const after=await week()
  assert.deepEqual(after.slice(0,2),[from,length],'opening a group must not zoom')
  assert.ok(after[2]>tall)
  for(const id of ['case','congress','evidence'])assert.ok(await p.locator('#rail [data-go="'+id+'"]').isVisible(),id)
  const aligned=await p.evaluate(()=>{
    const lanes=all('#rail .lane').map(e=>Math.round(e.getBoundingClientRect().top)),names=all('#tracks [data-track]').map(e=>Math.round(e.getBoundingClientRect().top))
    const boxes=all('#rail .moment').map(e=>e.getBoundingClientRect()),rail=$('#rail').getBoundingClientRect()
    const clash=boxes.some((a,i)=>a.right>rail.right+1||a.left<rail.left-1||boxes.some((b,j)=>j<i&&a.left<b.right&&a.right>b.left&&a.top<b.bottom&&a.bottom>b.top))
    return lanes.every((y,i)=>Math.abs(y-names[i])<2)&&!clash
  })
  assert.ok(aligned,'track names and cards must line up with an open group')
  await p.click('#rail [data-go="evidence"]')
  assert.equal(await p.evaluate(()=>ev.id),'evidence')
  assert.equal(await p.locator('#rail [aria-expanded=true]').count(),1)
  await p.keyboard.press('Escape')
  await p.click('#rail [aria-expanded=true]')
  assert.equal((await week())[2],tall)
  await p.setViewportSize({width:390,height:844})
  await go(2)
  const phone=await week()
  await p.locator('#rail [data-group*="congress"]').click()
  assert.deepEqual(await week(),phone)
  assert.ok(await p.locator('#members [data-go="congress"]').isVisible())
  await p.setViewportSize({width:1410,height:970})
  // Claims in the strike story carry labels, and no status leaves out who reports it.
  const claims=await p.evaluate(()=>{
    const bad=events.filter(e=>/^(Reported|Public warning|Reported remarks)$/.test(e.status)).map(e=>'Bare status '+e.id)
    for(const e of events){
      jump(e.id)
      const wanted=e.copy.filter(c=>c.startsWith('{')).length
      if(all('#focus .cert').length!==wanted||$('#focus').textContent.includes('{'))bad.push('Labels '+e.id)
      if(e.date>='2026-12-04'&&e.tags.includes('attack')&&!wanted)bad.push('Unlabeled '+e.id)
    }
    const listed=Object.values(directory).flatMap(([,roles])=>roles.flatMap(([,who])=>who)).sort()
    if(listed.join()!==Object.keys(people).sort().join())bad.push('People page is missing someone')
    jump('contact')
    if($('#focus').querySelectorAll('[data-person="bruno"]').length!==1)bad.push('Foreign minister link')
    jump('call')
    if($('#focus [data-person="bruno"]'))bad.push('Rodríguez Castro linked to the foreign minister')
    switchView('People')
    for(const k of Object.keys(groups)){organization(k);if(!$('dialog .row')||!$('dialog .ref'))bad.push('Organization '+k);dialog.close()}
    switchView('Timeline')
    return bad
  })
  assert.deepEqual(claims,[])
  // House rules in CLAUDE.md: regional maps share their pins, and missing articles are listed.
  const maps=await p.evaluate(()=>{
    const seen={},bad=[]
    for(const e of events){
      jump(e.id)
      if(exhibit)continue
      mapAt('region',e.pins)
      const pins=all('#labels [data-location]').map(b=>b.dataset.location).sort().join()
      const frame=e.pins.some(k=>['dc','ny','caracas'].includes(k))?'wide':'near'
      if((seen[frame]??=pins)!==pins)bad.push(e.id+' '+pins)
    }
    return bad
  })
  assert.deepEqual(maps,[])
  const missing=await p.evaluate(()=>[
    ...Object.keys(people).filter(k=>!reading[k]||reading[k][1]===null).map(k=>people[k][0]),
    ...Object.keys(placeReading).filter(k=>placeReading[k][1]===null).map(k=>locations[k]?.[0]||k)
  ])
  const pending=require('node:fs').readFileSync('PENDING-LINKS.md','utf8')
  for(const name of missing)assert.ok(pending.includes(name.replace('Steven Edwin','Steven')),'Add to PENDING-LINKS.md: '+name)
  // Every photo loads, has a caption and a note where needed, and none is generic filler.
  const pictures=await p.evaluate(async()=>{
    const bad=[]
    for(const e of events){
      jump(e.id)
      const img=$('#focus .photo img')
      if(!!img!==!!e.image){bad.push('Photo mismatch '+e.id);continue}
      if(!img)continue
      await img.decode().catch(()=>bad.push('Broken photo '+e.id))
      if(!$('#focus .caption').textContent.includes(photos[e.image][0])||!photoURLs[e.image])bad.push('Caption '+e.id)
    }
    for(const k of Object.keys(photos))if(!people[k]&&!released[k]&&!events.some(e=>e.image===k))bad.push('Unused photo '+k)
    return bad
  })
  assert.deepEqual(pictures,[])
  console.log('Passed calendar guides, mobile scrolling, all five scales at eight widths, time ratio, arrows, drill-down, clock, wheel, zoom, profiles, tooltip, '+checks+' background subjects and all event selections.')
 } finally {await browser.close()}
})()
