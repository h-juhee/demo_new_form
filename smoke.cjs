const {chromium}=require('playwright'),assert=require('node:assert/strict')
;(async()=>{
const browser=await chromium.launch({executablePath:process.env.CHROME})
const page=await browser.newPage({viewport:{width:1280,height:920},hasTouch:true})
const origin=process.env.DEMO_ORIGIN||'http://127.0.0.1:4186'
const errors=[]
await page.route('**/*',r=>{const u=r.request().url();if(!u.startsWith(origin+'/')||/\/(api|local)\//.test(u)){errors.push(u);return r.abort()}return r.continue()})
page.on('pageerror',e=>errors.push(e.message))
page.on('response',r=>{if(r.status()>=400)errors.push(r.status()+' '+r.url())})
let cancelOverwrite=false, prompts=0
page.on('dialog',d=>{
  if(d.message().includes('예시 데이터로')) {
    prompts++
    if(cancelOverwrite) return d.dismiss()
  }
  return d.accept()
})
page.setDefaultTimeout(5500)
const go=async p=>{await page.goto(origin+p);await page.waitForTimeout(450)}
const click=s=>page.getByText(s,{exact:true}).first().click()
const rows=()=>page.evaluate(()=>JSON.parse(localStorage.getItem('clinicfolio-v1-schedules')||'[]'))
try {
await go('/')
assert.equal(await page.getByText(/예시 양식 체험|관리자 대시보드/).count(),0)
assert.equal(await page.locator('main button,body button').count(),2)
await page.evaluate(()=>document.fonts.ready)
console.log('font',await page.evaluate(()=>getComputedStyle(document.body).fontFamily))
await click('신규개원');await click('마케팅 계약');await page.waitForURL('**/new-clinic/**')
await page.waitForTimeout(550)
console.log('new', (await page.innerText('body')).slice(0,90))
const fill='예시 데이터 한 번에 채우기'
for(const [preset,steps] of [['marketing',5],['web',5],['package',7]]) {
  if(preset!=='marketing'){
    await go('/new-clinic/?preset='+preset)
    await click('새로 시작')
  }
  await click(fill)
  await page.locator('input[value="솔여울치과의원"]').first().waitFor()
  if(preset==='marketing'){
    assert.equal(prompts,0)
    await page.locator('input[value="솔여울치과의원"]').first().fill('수정한 예시치과')
    cancelOverwrite=true
    await click(fill)
    assert(await page.locator('input[value="수정한 예시치과"]').count())
    cancelOverwrite=false
    await click(fill)
    assert.equal(prompts,2)
    assert(await page.locator('input[value="솔여울치과의원"]').count())
  }
  for(let i=0;i<steps;i++) await click('다음')
  assert.equal(await page.getByText(fill).count(),0)
  assert(!await page.locator('input[type=checkbox]').last().isChecked())
  await page.getByText('확인 후 제출 가능',{exact:true}).first().waitFor()
  console.log(preset,'sample OK')
}
await go('/new-clinic/?preset=marketing&sample=1')
for(let i=0;i<5;i++) await click('다음')
await page.locator('input[type=checkbox]').last().check({force:true})
await click('제출하기')
await page.waitForURL('**/summary/**',{timeout:12000})
await page.getByText('제출 완료',{exact:true}).first().waitFor()
assert(!new URL(page.url()).searchParams.has('pin'))
console.log('summary OK')
await go('/admin/schedule/')
await page.getByPlaceholder('아이디').fill('viewer');await page.getByPlaceholder('비밀번호').fill('invalid');await click('로그인')
await page.getByText('아이디 또는 비밀번호가 맞지 않습니다').waitFor()
await page.getByPlaceholder('아이디').fill('viewer');await page.getByPlaceholder('비밀번호').fill('viewer');await click('로그인')
await page.getByPlaceholder('치과명 검색...').fill('솔여울')
await click('솔여울치과의원')
await page.getByRole('button',{name:'처리완료',exact:true}).first().click()
await page.waitForTimeout(800)
await click('중복 통합');await click('통합 확정');await page.waitForTimeout(900)
assert.equal((await rows()).length,44)
await click('삭제');await page.waitForTimeout(900);assert.equal((await rows()).length,43)
console.log('admin OK')
await page.setViewportSize({width:390,height:844})
await go('/')
const disabled=page.getByRole('button',{name:'계약변경'})
assert(await disabled.isDisabled())
const box=await disabled.boundingBox()
await page.touchscreen.tap(box.x+box.width/2,box.y+box.height/2)
await disabled.evaluate(el=>el.focus())
assert(!await disabled.evaluate(el=>document.activeElement===el))
await page.waitForTimeout(300)
assert.equal(page.url(),origin+'/')
assert.equal((await page.request.get(origin+'/contract-change/')).status(),404)
console.log('disabled OK')
} catch(e){console.error(e.message,(await page.innerText('body')).slice(-340));process.exitCode=1}
finally{console.log('errors',errors.slice(0,12));if(errors.length)process.exitCode=1;await browser.close()}
})()
