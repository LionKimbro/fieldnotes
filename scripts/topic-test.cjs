// Topic selectors: preview, commit, release, grouping and layout.
const assert=require('node:assert/strict')
const {pathToFileURL}=require('node:url')
const {chromium}=require('../.work/node_modules/playwright-core')
;(async()=>{
  const browser=await chromium.launch({channel:'msedge',headless:true})
  try{
    const p=await browser.newPage({viewport:{width:1420,height:960},reducedMotion:'reduce'})
    p.setDefaultTimeout(4000)
    const errors=[]
    p.on('pageerror',e=>errors.push(e.message))
    await p.goto(pathToFileURL(process.cwd()+'/reports/havana-2026/index.html').href)
    await p.evaluate(()=>document.fonts.ready)
    const button=k=>p.locator('#topics [data-topic="'+k+'"]')
    const pressed=()=>p.locator('#topics [aria-pressed=true]').evaluateAll(a=>a.map(b=>b.dataset.topic))
    const marked=()=>p.locator('#timeline [data-topical]').count()
    // Every mark, card and badge must agree with the event tags.
    const agrees=key=>p.evaluate(key=>{
      const hit=id=>byId(id).tags.includes(key)
      for(const el of all('#timeline .moment,#timeline [data-anchor],#members [data-go]')){
        const ids=(el.dataset.group||el.dataset.go||el.dataset.anchor).split(','),n=ids.filter(hit).length
        if(el.dataset.topical!==(n?'yes':'no'))return 'Mark '+ids
        if(el.dataset.group&&el.querySelector('b').textContent!==(n?n+'/'+ids.length:el.querySelector('b').dataset.total))return 'Badge '+ids
        const opacity=+getComputedStyle(el).opacity
        if(!n&&!(opacity>.2&&opacity<.5))return 'Not dimmed but visible '+ids
      }
      return 'ok'
    },key)
    const away=()=>p.mouse.move(5,5)
    await p.click('[data-range="0"]')
    const badges=await p.locator('.moment.bundle b').allTextContents()
    assert.equal(await marked(),0)
    await button('drones').hover()
    assert.equal(await agrees('drones'),'ok')
    assert.deepEqual(await pressed(),[])
    await away()
    assert.equal(await marked(),0)
    assert.deepEqual(await p.locator('.moment.bundle b').allTextContents(),badges)
    await button('drones').click()
    await away()
    assert.deepEqual(await pressed(),['drones'])
    assert.equal(await agrees('drones'),'ok')
    await button('embargo').hover()
    assert.equal(await agrees('embargo'),'ok')
    assert.deepEqual(await pressed(),['drones'])
    await away()
    assert.equal(await agrees('drones'),'ok')
    await button('embargo').click()
    assert.deepEqual(await pressed(),['embargo'])
    for(let i=0;i<5;i++){
      await p.click('[data-range="'+i+'"]')
      assert.equal(await agrees('embargo'),'ok')
    }
    await p.click('[data-range="0"]')
    await p.click('#rail [data-group*="ration"]')
    // The zoom can leave the pointer over a card, and the hover trace wins there.
    await away()
    assert.ok(await p.locator('#members [data-topical=no]').count())
    assert.equal(await agrees('embargo'),'ok')
    await button('embargo').click()
    assert.deepEqual(await pressed(),[])
    assert.equal(await marked(),0,'release must show while the pointer is still there')
    await away()
    await button('aid').focus()
    await p.keyboard.press('Tab');await p.keyboard.press('Shift+Tab')
    assert.equal(await agrees('aid'),'ok')
    await p.keyboard.press('Enter')
    assert.deepEqual(await pressed(),['aid'])
    await p.keyboard.press('Enter')
    assert.deepEqual(await pressed(),[])
    for(const width of [1800,1541,1540,1420,1200,1010,800,640,390,360]){
      await p.setViewportSize({width,height:960})
      const bad=await p.evaluate(()=>{
        const r=$('.tools').getBoundingClientRect(),parts=[...$('.tools').children].filter(e=>e.offsetWidth&&!e.matches('.spacer'))
        if(document.body.scrollWidth>innerWidth)return 'page overflow'
        if(innerWidth>480&&$("#topics").offsetHeight>40)return "topics wrap"
        const boxes=parts.map(e=>e.getBoundingClientRect())
        if(boxes.some(b=>b.right>r.right+1||b.left<r.left-1))return 'outside toolbar'
        for(const a of boxes)for(const b of boxes)if(a!==b&&a.left<b.right-1&&b.left<a.right-1&&a.top<b.bottom-1&&b.top<a.bottom-1)return 'overlap'
      })
      assert.equal(bad,undefined,width+'px '+bad)
      if([1420,1200,390].includes(width)||width===1541){
        await p.evaluate(()=>{topic='drones';chooseRange(0)})
        await p.screenshot({path:'.work/topics-'+width+'.png'})
        await p.evaluate(()=>{topic='';showTopic()})
      }
    }
    // A tap commits without leaving a hover preview behind.
    const phone=await browser.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true})
    const t=await phone.newPage()
    await t.goto(pathToFileURL(process.cwd()+'/reports/havana-2026/index.html').href)
    await t.tap('[data-topic="attack"]')
    assert.deepEqual(await t.evaluate(()=>[topic,topicPreview]),['attack',''])
    await t.tap('[data-topic="attack"]')
    assert.equal(await t.evaluate(()=>topic+$('#timeline').classList.contains('by-topic')),'false')
    assert.deepEqual(errors,[])
    console.log('Passed topic preview, commit, switching, release, groups, keyboard, touch and toolbar layout.')
  }finally{await browser.close()}
})()
