import {readFile,stat,mkdir,writeFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {build} from 'esbuild';
const index=JSON.parse(await readFile('dist/offline-index.json','utf8'));
if(index.schema!==2||!index.files.some(a=>a.url==='index.html'))throw Error('Missing release index');
const digest=bytes=>createHash('sha256').update(bytes).digest('hex');
const htmlAsset=index.files.find(a=>a.url==='index.html');
const baseHtml=(await readFile('dist/index.html','utf8')).replace(/<meta name="thiepn-release" content="[a-f0-9]{64}">/g,'');
index.releaseId=digest(JSON.stringify(index.files.map(a=>[a.url,a.url==='index.html'?digest(baseHtml):a.sha256]).sort((a,b)=>a[0].localeCompare(b[0]))));
const html=baseHtml.replace('</head>','<meta name="thiepn-release" content="'+index.releaseId+'"></head>');
if(html===baseHtml)throw Error('Could not embed release identity');
await writeFile('dist/index.html',html);htmlAsset.sha256=digest(html);htmlAsset.size=Buffer.byteLength(html);htmlAsset.revision=htmlAsset.sha256;
// Vite's hashed static imports are in the generated ES module prelude.
const byUrl=new Map(index.files.map(a=>[a.url,a])),shell=new Set(index.shell);
async function includeModule(url){
 if(shell.has(url)||!byUrl.has(url))return;
 shell.add(url);
 const source=await readFile('dist/'+url,'utf8');
 for(const m of source.matchAll(/(?:from|import)\s*["']\.\/([^"']+\.js)["']/g))await includeModule('assets/'+m[1]);
}
const pathChunk=index.files.find(a=>/^assets\/learningPath-.*\.js$/.test(a.url));
if(!pathChunk)throw Error('Missing required Today learning-path chunk');
await includeModule(pathChunk.url);if(byUrl.has('pronunciation-worker-v2.js'))shell.add('pronunciation-worker-v2.js');
index.shell=[...shell];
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
