import {chromium} from "playwright"
import {preview} from "vite"
const server=await preview({configFile:false,preview:{host:"127.0.0.1",port:4274,strictPort:true}})
const browser=await chromium.launch({executablePath:process.env.CHROME_PATH})
try {
 for(let i=0;i<4;i++){
 const page=await browser.newPage({serviceWorkers:"block"})
 await page.goto("http://127.0.0.1:4274/")
 await page.getByTestId("top-nav-header").waitFor()
 const result=await page.evaluate(async()=>{
 const start=performance.now(),events=[]
 const log=msg=>events.push([msg,Math.round(performance.now()-start)])
 const orig=Element.prototype.scrollIntoView
 Element.prototype.scrollIntoView=function(...args){log('scroll begin');orig.apply(this,args);log('scroll end')}
 const repo=window.japaneseHost.T
 for(const method of ['loadState','loadRecordings']){
 const fn=repo[method]
 repo[method]=async(...args)=>{log(method);const res=await fn(...args);log(method+' done');return res}
 }
 const observer=new MutationObserver(()=>{if(document.querySelector('html[data-workspace="t"] #main-content h1')){log('heading');observer.disconnect()}})
 observer.observe(document.body,{subtree:true,childList:true})
 document.querySelector('.activities a').click()
 const frame=()=>new Promise(r=>requestAnimationFrame(r))
 while(!document.querySelector('html[data-workspace="t"] #main-content h1')&&performance.now()-start<5000)await frame()
 await frame();log("frame")
 return {events,resources:performance.getEntriesByType("resource").filter(r=>r.startTime>start).map(r=>[r.name.split("/").pop(),Math.round(r.startTime-start),Math.round(r.responseEnd-start)]).slice(0,14)}
 })
 console.log(JSON.stringify(result))
 await page.close()
 }
}finally{await browser.close();server.httpServer.close()}
