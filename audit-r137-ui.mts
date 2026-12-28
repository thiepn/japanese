import {chromium} from 'playwright';
import {preview} from 'vite';
import {practiceEntries} from './practiceCatalogData.ts';
import fs from 'node:fs';
const server=await preview({configFile:false,preview:{host:'127.0.0.1',port:42892,strictPort:true}});
const base='http://127.0.0.1:42892';
const b=await chromium.launch({executablePath:process.env.CHROME_PATH||'/tmp/chromium',args:['--no-sandbox']});
const p=await b.newPage({viewport:{width:390,height:844},serviceWorkers:'block',reducedMotion:'reduce'});
await p.addInitScript({content:"globalThis.__name=function(x){return x}"});
const paths=[['today','/'],['learn','/?view=learn'],['practice','/?view=practice'],['review','/?view=review'],['library','/?view=library'],['settings','/?view=settings'],['vocabulary','/?module=kotoba&section=vocabulary'],['kanji','/?module=kotoba&section=kanji'],['grammar-academy','/?module=bunshou&section=grammar'],['sentence-academy','/?module=bunshou&section=sentences'],['reading-academy','/?module=bunshou&section=reading'],['dictionary','/?module=kotoba&section=dictionary'],['kana-course','/?module=foundations&section=course#academy'],...practiceEntries.map(x=>[x.id,x.href])];
const modes=process.env.MODES?.split(',')??['dark','light'];const rows:any[]=[];const errors:string[]=[];p.on('pageerror',e=>errors.push(String(e)));
try{
 await p.goto(base);await p.waitForFunction(()=>!!window.studyOptions);
 for(const mode of modes){
  await p.evaluate(async mode=>{await window.studyOptions.save({theme:mode})},mode);
  for(const [id,path] of paths){
   if(process.env.ONLY&&!process.env.ONLY.split(',').includes(id))continue;
   await p.evaluate(path=>window.japaneseNavigate(path),path);await p.waitForFunction(()=>!document.querySelector('.route-progress:not([hidden])')&&!!document.querySelector('main'),{},{timeout:20000});await p.waitForTimeout(120);
   const result=await p.evaluate(()=>{
    const canvas=document.createElement('canvas');canvas.width=canvas.height=1;const cv=canvas.getContext('2d')!;const cache=new Map<string,number[]>();
    function color(s:string){if(cache.has(s))return cache.get(s)!;cv.clearRect(0,0,1,1);cv.fillStyle=s;cv.fillRect(0,0,1,1);const d=Array.from(cv.getImageData(0,0,1,1).data);d[3]/=255;cache.set(s,d);return d}
    const blend=(a:number[],bg:number[])=>[...a.slice(0,3).map((x,i)=>x*a[3]+bg[i]*(1-a[3])),1];
    const lum=(c:number[])=>c.slice(0,3).map(x=>x/255).map(x=>x<=.04045?x/12.92:((x+.055)/1.055)**2.4).reduce((sum,x,i)=>sum+x*[.2126,.7152,.0722][i],0);
    const contrast=(a:number[],c:number[])=>{const x=lum(a),y=lum(c);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05)};
    const styles=new Map<Element,CSSStyleDeclaration>();const css=(e:Element)=>{if(!styles.has(e))styles.set(e,getComputedStyle(e));return styles.get(e)!};
    const surfaces=new Map<string,number>();const lows:any[]=[];const tiny:any[]=[];const missing:any[]=[];const bgCache=new Map<Element,number[]>();
    function background(e:Element):number[]{if(bgCache.has(e))return bgCache.get(e)!;const c=color(css(e).backgroundColor);const bg=c[3]===1?c:blend(c,e.parentElement?background(e.parentElement):[255,255,255,1]);bgCache.set(e,bg);return bg}
    const visible=(e:Element)=>e.getClientRects().length&&css(e).visibility!=='hidden'&&!e.closest('[hidden],[aria-hidden=true],.sr-only');
    const short=(e:Element)=>({tag:e.tagName,cls:String(e.className).slice(0,180),text:(e.textContent??'').trim().replace(/\s+/g,' ').slice(0,65)});
    for(const e of document.querySelectorAll('main *')){
     if(!visible(e)||e instanceof SVGElement)continue;
     const c=css(e),bg=color(c.backgroundColor);if(bg[3]>.99&&e.getBoundingClientRect().width>110&&e.getBoundingClientRect().height>32){const key=bg.slice(0,3).join(',');surfaces.set(key,(surfaces.get(key)??0)+1)}
     if(e.matches('button,a,select,input,textarea')&&!e.closest(':disabled')){
      if(e.matches('button,a')&&!e.textContent?.trim()&&!e.getAttribute('aria-label')&&!e.getAttribute('aria-labelledby')&&!e.getAttribute('title'))missing.push(short(e));
      if(e.matches('button,a')&&e.getBoundingClientRect().height<32&&!e.closest('.activities,.r89-activity-disclosure'))tiny.push({...short(e),h:Math.round(e.getBoundingClientRect().height)});
     }
     const direct=Array.from(e.childNodes).some(n=>n.nodeType===3&&!!n.textContent?.trim());if(!direct||e.closest(':disabled,[aria-disabled=true]')||c.opacity!=='1'||c.backgroundImage!=='none')continue;
     const fg=color(c.color),back=background(e);if(fg[3]<.95)continue;const ratio=contrast(fg,back);const sz=parseFloat(c.fontSize);const large=sz>=24||sz>=18.66&&Number(c.fontWeight)>=700;if(ratio<(large?3:4.5)-.05)lows.push({...short(e),ratio:Number(ratio.toFixed(2)),fg:c.color,bg:back.slice(0,3).map(Math.round).join(','),size:sz});
    }
    const off=[...document.querySelectorAll('main *')].filter(e=>visible(e)&&e.getBoundingClientRect().right>innerWidth+2&&!e.closest('[class*="overflow-x-auto"],[class*="overflow-auto"]')).slice(0,5).map(short);
    return {overflow:document.documentElement.scrollWidth-innerWidth,off,heading:[...document.querySelectorAll('main h1,main h2')].filter(visible).slice(0,3).map(x=>x.textContent?.trim()),surfaces:[...surfaces.entries()].sort((a,b)=>b[1]-a[1]).slice(0,15),lows:lows.sort((a,b)=>a.ratio-b.ratio).slice(0,24),lowCount:lows.length,tiny:tiny.slice(0,12),tinyCount:tiny.length,missing:missing.slice(0,10),error:!!document.querySelector('[data-testid=study-error-notice]')};
   });
   const row={mode,id,path,...result};rows.push(row);console.log(JSON.stringify({mode,id,overflow:result.overflow,low:result.lowCount,tiny:result.tinyCount,missing:result.missing.length,surfaces:result.surfaces.slice(0,4),heading:result.heading[0],error:result.error}));
   if(['today','vocabulary','grammar-academy','kana-course','context','reading-academy','settings'].includes(id)&&process.env.SHOTS==='1'){await p.screenshot({path:'/tmp/r137-'+mode+'-'+id+'.png',fullPage:false})}
  }
 }
 fs.writeFileSync(process.env.OUT||'/tmp/r137-audit.json',JSON.stringify({rows,errors},null,2));console.log('DONE',rows.length,'PAGE_ERRORS',errors);
}finally{await b.close();server.httpServer.close()}
