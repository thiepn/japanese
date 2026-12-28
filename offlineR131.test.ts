import test from 'node:test';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {assetKey,pruneObsoleteContent,runtimeIntegrityRequired,acquireAsset,acquireChunkedAsset,type Asset,type Index} from './offlineCore';
const origin='https://japanese.example';
const digest=(s:string)=>createHash('sha256').update(s).digest('hex');
const asset=(url:string,body:string):Asset=>({url,revision:null,size:Buffer.byteLength(body),sha256:digest(body)});
const live=asset('assets/app-current.js','export const x=1;'),retired=asset('assets/app-old.js','export const x=0;');
const index:Index={schema:2,files:[live]};
test('removes retired content-addressed entries only, preserving live content and unrelated keys',async()=>{
 const urls=[assetKey(live),assetKey(retired),'/user-record','/__thiepn_offline_v2__/not-a-content-key',assetKey(retired)+'?other=1','https://other.example'+assetKey(retired)].map(x=>new URL(x,origin).href);
 const data=new Set(urls);
 const cache={keys:async()=>[...data].map(u=>new Request(u)),delete:async(r:Request)=>data.delete(r.url)} as unknown as Cache;
 assert.equal(await pruneObsoleteContent(cache,index,origin),1);
 assert.deepEqual([...data],urls.filter(x=>x!==new URL(assetKey(retired),origin).href));
});
test('preactivation pruning keeps the previous shell explicitly protected',async()=>{
 const keys=[new Request(new URL(assetKey(retired),origin))];let removed=0;const cache={keys:async()=>keys,delete:async()=>{removed++;return true}} as unknown as Cache;
 assert.equal(await pruneObsoleteContent(cache,index,origin,async()=>true,[retired.sha256]),0);assert.equal(removed,0);
});
test('never prunes when a waiting or installing release must be preserved',async()=>{
 let removed=0;const cache={keys:async()=>[new Request(new URL(assetKey(retired),origin))],delete:async()=>{removed++;return true}} as unknown as Cache;
 assert.equal(await pruneObsoleteContent(cache,index,origin,()=>false),0);assert.equal(removed,0);
});
test('runtime identifies corrupt executable/structured bytes for validation while noncritical media stays fast',()=>{
 assert.ok(['index.html','assets/main.js','style.css','data/vocab.json','manifest.webmanifest'].every(url=>runtimeIntegrityRequired(asset(url,''))));
 assert.equal(runtimeIntegrityRequired(asset('font.woff2','')),false);
});
test('critical cache corruption is replaced with verified bytes, while a corrupt network response is rejected',async()=>{
 const original=globalThis.fetch;
 let body='broken',saved=0;
 const cache={match:async()=>new Response(body,{headers:{'Content-Type':'application/javascript'}}),put:async(_key:string,r:Response)=>{body=await r.text();saved++}} as unknown as Cache;
 try{
  globalThis.fetch=async()=>new Response('export const x=1;',{headers:{'Content-Type':'application/javascript'}});
  assert.equal(await (await acquireAsset(cache,live,undefined,undefined,true,true)).text(),'export const x=1;');
  assert.equal(saved,1);assert.equal(body,'export const x=1;');
  body='broken';globalThis.fetch=async()=>new Response('also corrupted');
  await assert.rejects(acquireAsset(cache,live,undefined,undefined,true,true),/integrity/);assert.equal(saved,1);
 }finally{globalThis.fetch=original}
});
test('optional runtime network access works if cache storage is unavailable or reads fail; explicit persistence stays strict',async()=>{
 const original=globalThis.fetch;
 const broken={match:async()=>{throw Error('Cache storage unavailable')},put:async()=>{throw Error('Cache storage unavailable')}} as unknown as Cache;
 try{
  globalThis.fetch=async()=>new Response('export const x=1;');
  assert.equal(await (await acquireAsset(undefined,live,undefined,undefined,true,true)).text(),'export const x=1;');
  assert.equal(await (await acquireAsset(broken,live,undefined,undefined,true,true)).text(),'export const x=1;');
  await assert.rejects(acquireAsset(undefined,live),/cache unavailable/i);
  await assert.rejects(acquireAsset(broken,live),/cache storage unavailable/i);
  const whole=asset('data/whole.json','abcdef');const chunks={url:whole.url,parts:['abc','def'].map(body=>({url:'offline-packs/'+digest(body)+'.bin',size:body.length,sha256:digest(body)}))};
  globalThis.fetch=async input=>new Response(String(input).includes(chunks.parts[0].sha256)?'abc':'def');
  assert.equal(await (await acquireChunkedAsset(undefined,whole,chunks,undefined,undefined,true,true)).text(),'abcdef');
  await assert.rejects(acquireChunkedAsset(undefined,whole,chunks),/cache unavailable/i);
 }finally{globalThis.fetch=original}
});
