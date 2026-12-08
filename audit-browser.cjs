const { chromium } = require('playwright');
const { AxeBuilder } = require('@axe-core/playwright');
const fs = require('node:fs');
(async()=>{
 const browser=await chromium.launch({headless:true});
 const results=[];
 try {
 for(const port of [8000,8001]) for(const width of [390,1440]) for(const path of ['index.html','about.html','services.html','projects.html','contact.html','privacy.html']){
 const context=await browser.newContext({viewport:{width,height:900},reducedMotion:'reduce'});
 // Prevent production writes and telemetry during regression checks.
 await context.route('**/*',route=>['GET','HEAD','OPTIONS'].includes(route.request().method())?route.continue():route.abort());
 const page=await context.newPage();
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 const response=await page.goto('http://localhost:'+port+'/'+path,{waitUntil:'domcontentloaded'});
 await page.locator('h1:visible').first().waitFor({timeout:15000});
 await page.screenshot({path:'audit-results/'+port+'-'+width+'-'+path+'.png',fullPage:true,animations:'disabled',timeout:90000});
 const axe=await new AxeBuilder({page}).analyze();
 results.push({port,width,path,status:response.status(),title:await page.title(),heading:await page.locator('h1:visible').first().innerText(),errors,violations:axe.violations.map(v=>({id:v.id,impact:v.impact,count:v.nodes.length})),overflow:await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth)});
 await context.close();
 }
 } finally {fs.writeFileSync('audit-results/browser.json',JSON.stringify(results,null,2));await browser.close();}
 if(results.some(r=>r.status!==200||r.errors.length||r.overflow))process.exitCode=1;
})().catch(e=>{console.error(e);process.exitCode=1});
