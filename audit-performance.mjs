import {chromium} from 'playwright';import {preview} from 'vite';import fs from 'node:fs';import assert from 'node:assert/strict';
const previous=process.env.PREVIOUS_DIST||'../r142-fq11-baseline-dist',port=42970;
const old=await preview({configFile:false,build:{outDir:previous},preview:{host:'127.0.0.1',port,strictPort:true}});
const current=await preview({configFile:false,preview:{host:'127.0.0.1',port:port+1,strictPort:true}});
const b=await chromium.launch({executablePath:process.env.CHROME_PATH||'/tmp/chromium',args:['--no-sandbox','--disable-dev-shm-usage']});
const rows=[];
const paths=[['today','/','.journey-main-action'],['context','/?module=kotoba&section=practice&tab=context','[data-testid=context-r93-studio]'],['dictionary','/?module=kotoba&section=dictionary','[data-testid=dict-tab-search]']];
try{
 for(let round=0;round<3;round++){
  for(const [version,n] of (round%2===0?[['baseline',port],['candidate',port+1]]:[['candidate',port+1],['baseline',port]])){
   const context=await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block',isMobile:true,hasTouch:true,reducedMotion:'reduce'});const p=await context.newPage();p.setDefaultTimeout(60000);
   try{
    for(const [name,route,marker] of paths){
     const start=performance.now();await p.goto('http://127.0.0.1:'+n+route,{waitUntil:'domcontentloaded'});await p.locator(marker).filter({visible:true}).first().waitFor();rows.push({version,round,name,kind:'page-launch',ms:Math.round(performance.now()-start)});
    }
    for(let j=0;j<3;j++)for(const [name,route,marker] of paths){const start=performance.now();await p.evaluate(route=>window.japaneseNavigate(route),route);await p.locator(marker).filter({visible:true}).first().waitFor();rows.push({version,round,name,kind:'warm-route',ms:Math.round(performance.now()-start)})}
   }finally{await context.close()}
  }
 }
 const groups={};for(const r of rows){const k=[r.version,r.kind,r.name].join('/');(groups[k]??=[]).push(r.ms)}
 const summary=Object.fromEntries(Object.entries(groups).map(([key,values])=>{values.sort((a,b)=>a-b);return [key,{n:values.length,median:values[Math.floor(values.length/2)],p95:values[Math.ceil(values.length*.95)-1]}]}));
 console.log(JSON.stringify(summary,null,2));fs.writeFileSync((process.env.AUDIT_DIR||'verification/deep-audit')+'/performance.json',JSON.stringify({rows,summary,limitations:'Local Chromium under current host contention, service worker blocked, mixed cold/warm HTTP cache; small sample, descriptive not physical-device certification.'},null,2));
 assert.equal(rows.length,72);
}finally{await b.close();old.httpServer.close();current.httpServer.close()}
