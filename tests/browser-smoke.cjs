const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const fs=require('node:fs');
(async()=>{
 const browser=await chromium.launch({
  ...(process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH}:{}),
  args:['--no-sandbox','--enable-webgl','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']
 });
 try{
 for(const viewport of [{width:390,height:844},{width:1280,height:800}]){
  const page=await browser.newPage({viewport});
  const errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.goto('http://127.0.0.1:8000/');
  // Test the historical text-based route explicitly, even after the new
  // authored cases become the default for fresh rounds.
  await page.evaluate(async()=>{const {newRun,newRound}=await import('./desk.js');const r=newRun(1);r.round=newRound();localStorage.setItem('aoba.quai13.v3',JSON.stringify({version:6,level:1,sound:false,runs:{1:r},album:{},archive:{}}));});
  await page.reload();
  await page.locator('#startBtn').click();
  await page.locator('[data-witness]').first().waitFor();
  assert.equal(await page.locator('[data-witness]').count(),3);
  assert.equal(await page.locator('#graphicsError').isVisible(),false);
  await page.waitForFunction(()=>{const img=document.querySelector('.portrait-sprite img');return img?.complete&&img.naturalWidth>0;});
  for(let i=0;i<3;i++){
   await page.locator('[data-witness]').nth(i).click();
   await page.locator('[data-give]').click();
   if(await page.locator('#nextCase').isVisible())break;
  }
  assert.equal(await page.locator('#nextCase').isVisible(),true);
  await page.reload();
  await page.locator('#startBtn').click();
  await page.locator('#nextCase').waitFor();
  // Start the full Expert route with fresh storage.
  await page.evaluate(()=>{const key='aoba.quai13.v3';const s=JSON.parse(localStorage.getItem(key));s.level=5;delete s.runs[5];localStorage.setItem(key,JSON.stringify(s));});
  await page.reload();
  await page.locator('#startBtn').click();
  const solved=[];
  for(let i=0;i<16;i++){
   await page.locator('.mystery-card').first().waitFor();
   const dossier=await page.evaluate(async()=>{
    const {catalogue,makeFile}=await import('./desk.js');
    const s=JSON.parse(localStorage.getItem('aoba.quai13.v3')),r=s.runs[5],c=catalogue.get(r.deck[r.index]);
    const f=makeFile(c,r.round.seed,!r.replay,r.round.generation);
    return {key:c.key,winner:f.winner,owner:f.claims[f.winner].name,wrong:(f.winner+1)%3,misses:r.round.misses};
   });
   assert.equal(await page.locator('[data-give]').count(),3,dossier.key);
   assert.equal(await page.locator('.mystery-card .portrait-sprite').count(),3,dossier.key);
   await page.waitForFunction(()=>{const imgs=[...document.querySelectorAll('.mystery-card .portrait-sprite img')];return imgs.length===3&&imgs.every(img=>img.complete&&img.naturalWidth>0);});
   const identities=await page.locator('.mystery-card .portrait-sprite').evaluateAll(nodes=>nodes.map(el=>el.dataset.portrait));
   assert.equal(new Set(identities).size,3,dossier.key);
   assert.deepEqual(identities,await page.locator('.mystery-card h3').allTextContents(),dossier.key);
   assert.equal(await page.locator('.mystery-card .portrait-sprite').evaluateAll(nodes=>nodes.every(el=>Math.abs(el.clientWidth-el.clientHeight)<=2)),true,dossier.key);
   assert.equal(await page.locator('.mystery-card .evidence-sample').count(),6,dossier.key);
   assert.equal(await page.locator('#graphicsError').isVisible(),false,dossier.key);
   assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),dossier.key+' horizontal overflow');
   if(process.env.SCREENSHOT_DIR&&(viewport.width===1280||['compass@5','camera@5','fan@5'].includes(dossier.key))){
    fs.mkdirSync(process.env.SCREENSHOT_DIR,{recursive:true});
    await page.screenshot({path:process.env.SCREENSHOT_DIR+'/'+dossier.key.replace('@','-')+'-'+viewport.width+'.png',fullPage:true,animations:'disabled'});
   }
   await page.locator('#hint').click();
   assert.match(await page.locator('.case-note').innerText(),/deux échantillons/);
   await page.locator('[data-give="'+dossier.wrong+'"]').click();
   assert.equal(await page.locator('.verdict').isVisible(),true);
   assert.equal(await page.locator('#nextCase').isVisible(),false);
   if(i===0){
    await page.reload();await page.locator('#startBtn').click();
    assert.equal(await page.locator('.mystery-card').count(),3);
   }
   await page.locator('[data-give="'+dossier.winner+'"]').click();
   await page.locator('#nextCase').waitFor();
   const entry=await page.evaluate(key=>JSON.parse(localStorage.getItem('aoba.quai13.v3')).album[key],dossier.key);
   assert.equal(entry.name,dossier.owner);assert.equal(entry.first,false);
   assert.match(await page.locator('.case-lead').innerText(),/échantillons/);
   if(i===0){await page.reload();await page.locator('#startBtn').click();await page.locator('#nextCase').waitFor();}
   solved.push(dossier.key);console.log(viewport.width,dossier.key,'OK');
   await page.locator('#nextCase').click();
   if((i+1)%4===0)await page.locator('#shiftNext').click();
  }
  assert.equal(new Set(solved).size,16);
  assert.deepEqual(errors,[]);
  await page.close();
 }
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
