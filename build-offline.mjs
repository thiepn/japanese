import {readFile,stat,mkdir,writeFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {build} from 'esbuild';
const index=JSON.parse(await readFile('dist/offline-index.json','utf8'));
if(index.schema!==2||!index.files.some(a=>a.url==='index.html'))throw Error('Missing release index');
// Group small files (principally split font subsets) into a few immutable
// transport bundles. They remain individually indexed and cached.
const packs=[],small=index.files.filter(a=>a.size>0&&a.size<=256*1024&&!index.shell.includes(a.url));
await mkdir('dist/offline-packs',{recursive:true});
let group=[],size=0;
async function flush(){
 if(!group.length)return;
 const data=Buffer.concat(await Promise.all(group.map(a=>readFile('dist/'+a.url))));
 const sha256=createHash('sha256').update(data).digest('hex'),url='offline-packs/'+sha256+'.bin';
 let offset=0;const entries=group.map(a=>{const e={url:a.url,offset,size:a.size,sha256:a.sha256};offset+=a.size;return e});
 await writeFile('dist/'+url,data);packs.push({url,size:data.length,sha256,entries});group=[];size=0;
}
for(const a of small){if(size+a.size>4*1048576)await flush();group.push(a);size+=a.size}await flush();
index.packs=packs;await writeFile('dist/offline-index.json',JSON.stringify(index));
console.log('Offline transport bundles:',packs.length,'for',small.length,'small assets');
await build({entryPoints:['offlineWorker.ts'],bundle:true,format:'iife',platform:'browser',target:'es2022',minify:true,outfile:'dist/sw.js',define:{__OFFLINE_INDEX__:JSON.stringify(index)}});
console.log('Resumable offline worker:',(await stat('dist/sw.js')).size,'bytes;',index.files.length,'assets');
