import assert from 'node:assert/strict';import {chromium} from 'playwright';import {preview} from 'vite';
const s=await preview({configFile:false,preview:{host:'127.0.0.1',port:42960,strictPort:true}});
const b=await chromium.launch({executablePath:process.env.CHROME_PATH||'/tmp/chromium',args:['--no-sandbox','--disable-dev-shm-usage']});const p=await b.newPage({viewport:{width:320,height:450},serviceWorkers:'block'});
try{
 await p.goto('http://127.0.0.1:42960/?module=bunshou&section=grammar');await p.getByRole('tab',{name:'Conjugation Dojo',exact:true}).click();
 async function inspect(label){const row=await p.evaluate(()=>({width:innerWidth,scroll:document.documentElement.scrollWidth,nodes:[...document.querySelectorAll('main *')].filter(e=>{const r=e.getBoundingClientRect();return r.width&&r.height&&r.right>innerWidth+2&&!e.closest('[hidden]')}).filter(e=>{for(let x=e.parentElement;x&&x!==document.body;x=x.parentElement){if(/auto|scroll/.test(getComputedStyle(x).overflowX)&&x.scrollWidth>x.clientWidth+1)return false}return true}).slice(0,20).map(e=>({tag:e.tagName,cls:String(e.className).slice(0,200),text:e.textContent?.trim().slice(0,70),right:Math.round(e.getBoundingClientRect().right)}))}));console.log(label,row);assert.equal(row.scroll,row.width);assert.equal(row.nodes.length,0)}
 await inspect('CONJUGATION');
 await p.goto('http://127.0.0.1:42960/?module=kotoba&section=dictionary');await p.getByTestId('dict-tab-import').click();await inspect('IMPORT');
}finally{await b.close();s.httpServer.close()}
