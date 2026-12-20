const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const fs=require('node:fs');
(async()=>{
 const browser=await chromium.launch({...(process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH}:{}),args:['--no-sandbox','--enable-webgl','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 try{
 for(const viewport of [{width:390,height:844},{width:1280,height:800}]){
  const page=await browser.newPage({viewport});
  const errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.goto('http://127.0.0.1:8000/');
  const levels=await page.evaluate(async()=>{const {investigations}=await import('./casework.js');return Array.from(new Set(Object.keys(investigations).map(k=>Number(k.split('@')[1]))));});
  for(const level of levels){
   await page.evaluate(async(level)=>{
    const {newRun}=await import('./desk.js');const k='aoba.quai13.v3';
    const s=JSON.parse(localStorage.getItem(k)||'null')||{version:6,level,sound:false,runs:{},album:{},archive:{}};
    s.level=level;s.runs[level]=newRun(level);localStorage.setItem(k,JSON.stringify(s));
   },level);
   await page.reload();await page.locator('#startBtn').click();
   for(let i=0;i<16;i++){
    await page.locator('.workbench').waitFor();
    const d=await page.evaluate(async()=>{
     const {catalogue,makeFile}=await import('./desk.js');const {caseworkFor,inspectionMax}=await import('./casework.js');
     const s=JSON.parse(localStorage.getItem('aoba.quai13.v3')),r=s.runs[s.level],c=catalogue.get(r.deck[r.index]),f=makeFile(c,r.round.seed,!r.replay,r.round.generation);
     const dossier=caseworkFor(c.key);return {key:c.key,winner:f.winner,owner:f.claims[f.winner].name,max:inspectionMax(dossier),current:r.round.inspection,mechanic:dossier.mechanic,code:dossier.evidence.code};
    });
    assert.equal(await page.locator('.casework-witness').count(),3,d.key);
    await page.waitForFunction(()=>[...document.querySelectorAll('.casework-witness img')].every(i=>i.complete&&i.naturalWidth>0));
    const tabs=page.locator('[data-inspection-jump]');
    if(await tabs.count()>1){
     await tabs.last().click();
     assert.ok(await page.evaluate(()=>{const s=JSON.parse(localStorage.getItem('aoba.quai13.v3'));return s.runs[s.level].round.inspection>0}),d.key+' tab jump');
     await tabs.first().click();
    }
    let expected=d.max;
    if(d.mechanic==='lock'){
     const wheels=page.locator('[data-lock-wheel]');
     assert.equal(await wheels.count(),3);
     assert.match(await page.locator('[data-inspection-observation]').innerText(),/Fermé/);
     // A wrong combination must not expose the compartment.
     await wheels.nth(1).click();
     assert.match(await page.locator('[data-inspection-observation]').innerText(),/Fermé/);
     await wheels.nth(1).click();await wheels.nth(1).click();
     for(let w=0;w<3;w++)for(let n=0;n<d.code[w];n++)await wheels.nth(w).click();
     expected=d.code[0]*9+d.code[1]*3+d.code[2];
     assert.match(await page.locator('[data-inspection-observation]').innerText(),/Compartiment ouvert/);
     await page.reload();await page.locator('#startBtn').click();await page.locator('.workbench').waitFor();
     assert.match(await page.locator('[data-inspection-observation]').innerText(),/Compartiment ouvert/);
    }else{
    const states=new Set([await page.locator('[data-inspection-visual]').innerHTML()]);
    for(let n=0;n<d.max;n++){
     await page.locator('[data-inspection-next]').click();
     states.add(await page.locator('[data-inspection-visual]').innerHTML());
    }
    assert.equal(states.size,d.max+1,d.key);
    }
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),d.key+' overflow');
    assert.equal(await page.locator('#graphicsError').isVisible(),false,d.key);
    if(i===0&&d.max>0){
     await page.reload();await page.locator('#startBtn').click();await page.locator('.workbench').waitFor();
     assert.equal(await page.evaluate(()=>{const s=JSON.parse(localStorage.getItem('aoba.quai13.v3'));return s.runs[s.level].round.inspection}),expected);
    }
    if(process.env.SCREENSHOT_DIR&&(i<2||viewport.width===1280&&i%4===0)){
     fs.mkdirSync(process.env.SCREENSHOT_DIR,{recursive:true});
     await page.screenshot({path:process.env.SCREENSHOT_DIR+'/casework-'+d.key.replace('@','-')+'-'+viewport.width+'.png',fullPage:true,animations:'disabled'});
    }
    await page.locator('[data-give="'+((d.winner+1)%3)+'"]').click();
    assert.equal(await page.locator('.verdict').isVisible(),true,d.key);
    await page.locator('[data-give="'+d.winner+'"]').click();await page.locator('#nextCase').waitFor();
    const entry=await page.evaluate(key=>JSON.parse(localStorage.getItem('aoba.quai13.v3')).album[key],d.key);
    assert.equal(entry.name,d.owner);assert.equal(entry.first,false);
    console.log('CASEWORK',viewport.width,d.key,'OK');
    await page.locator('#nextCase').click();
    if((i+1)%4===0&&i<15)await page.locator('#shiftNext').click();
   }
   if(await page.locator('#closeDialog').isVisible())await page.locator('#closeDialog').click();
   if(await page.locator('#homeBtn').isVisible())await page.locator('#homeBtn').click();
  }
  assert.deepEqual(errors,[]);
  await page.close();
 }
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
