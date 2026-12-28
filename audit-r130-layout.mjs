import {chromium} from 'playwright';import {preview} from 'vite';import fs from 'node:fs';
const server=await preview({configFile:false,preview:{host:'127.0.0.1',port:42844,strictPort:true}});const base='http://127.0.0.1:42844';
const b=await chromium.launch({executablePath:process.env.CHROME_PATH,args:['--no-sandbox']});const p=await b.newPage({viewport:{width:320,height:812},serviceWorkers:'block'});
const rows=JSON.parse(fs.readFileSync('verification/audit-r130-routes.json','utf8'));
let failures=0;
try{await p.goto(base);await p.waitForFunction(()=>!!window.japaneseNavigate);
for(const row of rows){
 await p.evaluate(s=>window.japaneseNavigate(s),row.path);await p.waitForFunction(()=>!document.querySelector('.route-progress:not([hidden])')&&!!document.querySelector('main'),{},{timeout:20000});await p.waitForTimeout(120);
 for(const w of [320,390,768,1440]){
  await p.setViewportSize({width:w,height:820});await p.waitForTimeout(70);
  const v=await p.evaluate(()=>{let overflow=document.documentElement.scrollWidth-innerWidth;let list=overflow>1?[...document.querySelectorAll('main *')].filter(e=>e.getClientRects().length&&e.getBoundingClientRect().right>innerWidth+1).slice(0,12).map(e=>({tag:e.tagName,cls:String(e.className).slice(0,170),right:Math.round(e.getBoundingClientRect().right),text:e.textContent?.slice(0,65)})):[];return{overflow,list};});
  if(v.overflow>1){failures++;console.log(JSON.stringify({id:row.id,w,...v}));}
 }
}
console.log('LAYOUT_DONE',rows.length*4);if(failures)throw Error(failures+' overflowing viewports');
}finally{await b.close();server.httpServer.close()}
