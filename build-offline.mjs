import {readFile,stat,mkdir,writeFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {build} from 'esbuild';
const index=JSON.parse(await readFile('dist/offline-index.json','utf8'));
if(index.schema!==2||!index.files.some(a=>a.url==='index.html'))throw Error('Missing release index');
// Transport every non-shell asset in bounded immutable blobs. Large assets
// are split into separately verified parts, then reassembled and checked.
const limit=4*1048576,chunked=[],packs=[],small=index.files.filter(a=>a.size>0&&a.size<=limit&&!index.shell.includes(a.url));
await mkdir('dist/offline-packs',{recursive:true});
let group=[],size=0;
async function flush(){
 if(!group.length)return;
 const data=Buffer.concat(await Promise.all(group.map(a=>readFile('dist/'+a.url))));
 const sha256=createHash('sha256').update(data).digest('hex'),url='offline-packs/'+sha256+'.bin';
 let offset=0;const entries=group.map(a=>{const e={url:a.url,offset,size:a.size,sha256:a.sha256};offset+=a.size;return e});
 await writeFile('dist/'+url,data);packs.push({url,size:data.length,sha256,entries});group=[];size=0;
}
for(const a of small){if(size+a.size>limit)await flush();group.push(a);size+=a.size}await flush();
for(const a of index.files.filter(a=>a.size>limit&&!index.shell.includes(a.url))){
 const data=await readFile('dist/'+a.url),parts=[];
 if(data.length!==a.size||createHash('sha256').update(data).digest('hex')!==a.sha256)throw Error('Large asset changed: '+a.url);
 for(let offset=0;offset<data.length;offset+=limit){
  const part=data.subarray(offset,offset+limit),sha256=createHash('sha256').update(part).digest('hex'),url='offline-packs/'+sha256+'.bin';
  await writeFile('dist/'+url,part);parts.push({url,size:part.length,sha256});
 }
 chunked.push({url:a.url,parts});
}
index.packs=packs;index.chunked=chunked;index.codec="gzip-v1";await writeFile('dist/offline-index.json',JSON.stringify(index));
console.log('Offline transport bundles:',packs.length,'for',small.length,'assets;',chunked.length,'large assets split into',chunked.reduce((n,a)=>n+a.parts.length,0),'parts');
await build({entryPoints:['offlineWorker.ts'],bundle:true,format:'iife',platform:'browser',target:'es2022',minify:true,outfile:'dist/sw.js',define:{__OFFLINE_INDEX__:JSON.stringify(index)}});
console.log('Resumable offline worker:',(await stat('dist/sw.js')).size,'bytes;',index.files.length,'assets');
