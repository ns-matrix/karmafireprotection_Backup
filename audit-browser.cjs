const { chromium } = require('playwright');
const { AxeBuilder } = require('@axe-core/playwright');
const fs = require('node:fs');
(async()=>{
 const browser=await chromium.launch({headless:true});
 const results=[];
 fs.mkdirSync('audit-results',{recursive:true});
 try {
 for(const port of [8000,8001]) for(const width of [390,1440]) for(const path of ['index.html','about.html','services.html','projects.html','contact.html','privacy.html']){
 const r={port,width,path,status:0,errors:[],violations:[],overflow:false,screenshot:null};
 let context;
 try {
 context=await browser.newContext({viewport:{width,height:900},reducedMotion:'reduce',serviceWorkers:'block'});
 await context.route('**/*',route=>['GET','HEAD','OPTIONS'].includes(route.request().method())?route.continue():route.abort());
 const page=await context.newPage();
 page.on('pageerror',e=>r.errors.push(e.message));
 console.log('Testing',port,width,path);
 const response=await page.goto('http://localhost:'+port+'/'+path,{waitUntil:'domcontentloaded',timeout:20000});
 r.status=response?.status()||0;
 await page.locator('h1:visible').first().waitFor({timeout:10000});
 r.title=await page.title();
 r.heading=await page.locator('h1:visible').first().innerText();
 r.overflow=await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth);
 const axe=await new AxeBuilder({page}).analyze();
 r.violations=axe.violations.map(v=>({id:v.id,impact:v.impact,count:v.nodes.length}));
 // Capture via Chromium protocol rather than Playwright's animation/font screenshot pipeline.
 const session=await context.newCDPSession(page);
 const capture=async(full)=>{
 const metrics=await session.send('Page.getLayoutMetrics');
 const size=metrics.cssContentSize;
 const opts={format:'png',captureBeyondViewport:full,fromSurface:true};
 if(full)opts.clip={x:0,y:0,width:Math.min(size.width,4096),height:Math.min(size.height,12000),scale:1};
 let timer;
 try{return await Promise.race([session.send('Page.captureScreenshot',opts),new Promise((_,reject)=>{timer=setTimeout(()=>reject(new Error('CDP capture timeout')),12000)})]);}finally{clearTimeout(timer);}
 };
 const file='audit-results/'+port+'-'+width+'-'+path+'.png';
 try{const shot=await capture(true);fs.writeFileSync(file,Buffer.from(shot.data,'base64'));r.screenshot='bounded-full-page';}
 catch(e){r.screenshotWarning=e.message;try{const shot=await capture(false);fs.writeFileSync(file,Buffer.from(shot.data,'base64'));r.screenshot='viewport-fallback';}catch(e2){r.screenshotError=e2.message;}}
 }catch(e){r.errors.push(e.message);}
 finally{results.push(r);fs.writeFileSync('audit-results/browser.json',JSON.stringify(results,null,2));if(context)await context.close().catch(()=>{});}
 }
 }finally{await browser.close();}
 if(results.some(r=>r.status!==200||r.errors.length||r.overflow||r.screenshotError))process.exitCode=1;
})().catch(e=>{console.error(e);process.exitCode=1});
