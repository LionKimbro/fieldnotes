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
        const verifiedWikipediaOnly=['Morón','Matanzas','Haina'].includes(subject.querySelector('button')?.textContent)
        if(linkCount!==(verifiedWikipediaOnly?1:2))throw Error(e.id)
        count++
      }
      for(const link of all('#focus [data-person]'))if(!people[link.dataset.person])throw Error('No person')
    }
    for(const key of Object.keys(people)){
      person(key)
      if(all('dialog .profile-links a').length!==2)throw Error(key)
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
  console.log('Passed calendar guides, mobile scrolling, all five scales at eight widths, time ratio, arrows, drill-down, clock, wheel, zoom, profiles, tooltip, '+checks+' background subjects and all event selections.')
 } finally {await browser.close()}
})()
