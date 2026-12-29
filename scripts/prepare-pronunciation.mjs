// Reproducible, optional static audio pack. No paid API, native executable or network calls.
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { gzipSync } from 'node:zlib';
import { build } from 'esbuild';
const root='k/public/pronunciation-v2', wasm='node_modules/wasm_open_jtalk', jtalk='node_modules/openjtalk.js';
await mkdir(root,{recursive:true});
const files=[];
async function add(name,bytes,decoded=name){
 await writeFile(root+'/'+name,bytes);
 files.push({name,decoded,bytes:bytes.length,sha256:createHash('sha256').update(bytes).digest('hex')});
}
let js=(await readFile(wasm+'/js/open_jtalk.js','utf8')).replace(/^#![^\n]*\n/,'');
if(!js.includes('function callMain(args)')||!js.includes('var FS='))throw new Error('Unexpected Open JTalk glue');
// The upstream CLI was built with Emscripten. Expose its existing in-memory FS and
// main entry point, without invoking the CLI until the worker supplies input.
const nodeOnly='else{throw new Error("NODERAWFS is currently only supported on Node.js environment.")}';
if(!js.includes(nodeOnly))throw Error('Unexpected upstream filesystem glue');
js=js.replace(nodeOnly,''); // Use the already-initialized Emscripten MEMFS in the browser.
await add('engine.js',Buffer.from(js+'\nModule.FS=FS;Module.callMain=(args)=>{const sp=stackSave();try{return callMain(args)}finally{stackRestore(sp)}};\n'));
await add('engine.wasm',await readFile(wasm+'/js/open_jtalk.wasm'));
for(const file of ['char.bin','matrix.bin','sys.dic','unk.dic']){
 await add(file+'.gz',gzipSync(await readFile(jtalk+'/dic/open_jtalk_dic_utf_8-1.11/'+file),{level:9}),file);
}
await add('mei.htsvoice',await readFile(jtalk+'/voice/mei/mei_normal.htsvoice'));
await add('ENGINE-LICENSE.txt',await readFile(wasm+'/LICENSE'));
await add('DICTIONARY-LICENSE.txt',await readFile(jtalk+'/dic/open_jtalk_dic_utf_8-1.11/COPYING'));
await add('VOICE-LICENSE.txt',await readFile(jtalk+'/voice/mei/COPYRIGHT.txt'));
const version=createHash('sha256').update(JSON.stringify(files)).digest('hex').slice(0,16);
await writeFile(root+'/manifest.json',JSON.stringify({schema:1,version,files,bytes:files.reduce((s,f)=>s+f.bytes,0)}));
console.log('Independent Japanese audio pack:',version,Math.round(files.reduce((s,f)=>s+f.bytes,0)/1048576),'MiB');

await build({entryPoints:['t/src/services/pronunciation.worker.ts'],bundle:true,format:'iife',platform:'browser',target:'es2020',minify:true,outfile:'k/public/pronunciation-worker-v2.js'});
