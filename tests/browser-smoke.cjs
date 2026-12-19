const {chromium}=require('playwright');
const assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({args:['--enable-webgl','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 try{
 for(const viewport of [{width:390,height:844},{width:1280,height:800}]){
  const page=await browser.newPage({viewport});
  const errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.goto('http://127.0.0.1:8000/');
  await page.locator('#startBtn').click();
  await page.locator('[data-witness]').first().waitFor();
  assert.equal(await page.locator('[data-witness]').count(),3);
  assert.equal(await page.locator('#graphicsError').isVisible(),false);
  for(let i=0;i<3;i++){
   await page.locator('[data-witness]').nth(i).click();
   await page.locator('[data-give]').click();
   if(await page.locator('#nextCase').isVisible())break;
  }
  assert.equal(await page.locator('#nextCase').isVisible(),true);
  await page.reload();
  await page.locator('#startBtn').click();
  await page.locator('#nextCase').waitFor();
  assert.deepEqual(errors,[]);
  await page.goto('http://127.0.0.1:8000/?niveau=5');
  await page.evaluate(()=>{const key='aoba.quai13.v3';const s=JSON.parse(localStorage.getItem(key));s.level=5;delete s.runs[5];localStorage.setItem(key,JSON.stringify(s));});
  await page.reload();
  await page.locator('#startBtn').click();
  await page.evaluate(async()=>{const {makeDeck}=await import('/desk.js');const key='aoba.quai13.v3';const s=JSON.parse(localStorage.getItem(key));s.runs[5].index=makeDeck(5).indexOf('compass@5');s.runs[5].round=null;localStorage.setItem(key,JSON.stringify(s));});
  await page.reload();
  await page.locator('#startBtn').click();
  await page.locator('[data-give]').first().waitFor();
  assert.equal(await page.locator('[data-give]').count(),3);
  assert.equal(await page.locator('.deposition svg').count(),3);
  for(let i=0;i<3;i++){
   await page.locator('[data-give]').nth(i).click();
   if(await page.locator('#nextCase').isVisible())break;
  }
  assert.equal(await page.locator('#nextCase').isVisible(),true);
  assert.deepEqual(errors,[]);
  await page.close();
 }
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
