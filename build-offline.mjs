import {readFile,stat} from 'node:fs/promises';
import {build} from 'esbuild';
const index=JSON.parse(await readFile('dist/offline-index.json','utf8'));
if(index.schema!==2||!index.files.some(a=>a.url==='index.html'))throw Error('Missing release index');
await build({entryPoints:['offlineWorker.ts'],bundle:true,format:'iife',platform:'browser',target:'es2022',minify:true,outfile:'dist/sw.js',define:{__OFFLINE_INDEX__:JSON.stringify(index)}});
console.log('Resumable offline worker:',(await stat('dist/sw.js')).size,'bytes;',index.files.length,'assets');
