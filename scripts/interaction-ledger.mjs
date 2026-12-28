import {parse} from '@babel/parser';
import {readFileSync,existsSync,writeFileSync,mkdirSync} from 'node:fs';
import path from 'node:path';
import {execFileSync} from 'node:child_process';
const root=process.cwd(),out=process.env.AUDIT_DIR||'verification/deep-audit';
const tracked=execFileSync('git',['ls-files'],{encoding:'utf8'}).trim().split('\n');
const isSource=p=>/\.[cm]?tsx?$/.test(p)&&!/(?:\.test\.|\.spec\.|\.d\.ts$)/.test(p)&&!p.endsWith('.mts');
const files=new Set(tracked.filter(isSource));
for(const p of process.argv.slice(2))files.add(p);
const cache=new Map();const read=p=>{if(!cache.has(p)){const source=readFileSync(p,'utf8');cache.set(p,{source,ast:parse(source,{sourceType:'unambiguous',plugins:['typescript',...(p.endsWith('.tsx')?['jsx']:[])]})})}return cache.get(p)};
function traverse(n,fn){if(!n||typeof n!=='object')return;if(n.type)fn(n);for(const [key,value] of Object.entries(n))if(!['loc','start','end','extra','comments','leadingComments','trailingComments','innerComments'].includes(key)){if(Array.isArray(value))value.forEach(v=>traverse(v,fn));else if(value&&typeof value==='object'&&value.type)traverse(value,fn)}}
function relative(p,imp){if(!imp.startsWith('.'))return null;const stem=path.posix.normalize(path.posix.join(path.posix.dirname(p),imp)).replace(/\.js$/,'');for(const candidate of [stem,stem+'.ts',stem+'.tsx',stem+'/index.ts',stem+'/index.tsx'])if(files.has(candidate)&&existsSync(candidate))return candidate;return null}
const reach=new Set(),edges=[];
function visitFile(p){if(reach.has(p)||!files.has(p))return;reach.add(p);const {ast}=read(p);traverse(ast,n=>{
 const i=['ImportDeclaration','ExportNamedDeclaration','ExportAllDeclaration'].includes(n.type)?n.source?.value:n.type==='CallExpression'&&n.callee?.type==='Import'?n.arguments[0]?.value:n.type==='ImportExpression'?n.source?.value:undefined;
 if(typeof i==='string'){const target=relative(p,i);if(target){edges.push([p,target]);visitFile(target)}}
 })}
visitFile('main.tsx');
const controls=[],overlays=[],routes=new Set();
const knownTags=new Set(['button','a','input','textarea','select','summary','form','dialog','details','audio','video']);
const patterns=/^on(?:Click|Change|Submit|KeyDown|KeyUp|PointerDown|PointerUp|PointerMove|TouchStart|TouchEnd|DragEnd|Drop|Blur|Focus|Cancel|Close|Input|Wheel|Play|Pause)$/;
function short(n,src){return n?src.slice(n.start,n.end).replace(/\s+/g,' ').slice(0,180):null}
for(const p of [...files].filter(p=>p.endsWith('.tsx')).sort()){
 const {source:src,ast}=read(p);traverse(ast,n=>{
 if(n.type==='JSXOpeningElement'){
  const tag=short(n.name,src),attrs={};
  for(const a of n.attributes)if(a.type==='JSXAttribute')attrs[short(a.name,src)]=short(a.value,src);
  const events=Object.keys(attrs).filter(k=>patterns.test(k));
  const role=attrs.role??'',line=n.loc.start.line;
  const row={id:p+':'+line,file:p,line,tag,events,role,testId:attrs['data-testid']??null,label:attrs['aria-label']??attrs.title??null,href:attrs.href??null,importReachability:reach.has(p)?'IMPORT_REACHABLE':'IMPORT_NOT_FOUND',interactionStatus:'UNVERIFIED',reason:reach.has(p)?'Static import graph only; actual rendering and action evidence required':'No relative import path from main found; inspect standalone/dynamic entry before classifying'};
  if(events.length||knownTags.has(tag)||/button|menuitem|tab|link|checkbox|radio/.test(role))controls.push(row);
  if(tag==='dialog'||/dialog|menu/.test(role)||attrs['aria-haspopup']||attrs['aria-modal'])overlays.push(row);
  if(attrs.href?.startsWith('"/?')||attrs.href?.startsWith("'/?"))routes.add(attrs.href.slice(1,-1));
 }
 })
}
mkdirSync(out,{recursive:true});
const summary={trackedTsx:[...files].filter(x=>x.endsWith('.tsx')).length,importReachableTsx:[...reach].filter(x=>x.endsWith('.tsx')).length,controls:controls.length,importReachableControls:controls.filter(x=>x.importReachability==='IMPORT_REACHABLE').length,overlayTriggersAndContainers:overlays.length,staticHrefRoutes:routes.size,limitations:'Counts source JSX sites, not unique runtime controls or branch coverage; imports can include dormant branches; dynamic lists require runtime enumeration.'};
writeFileSync(out+'/interaction-ledger.json',JSON.stringify({summary,controls,overlays,routes:[...routes],edges},null,2));
console.log(JSON.stringify(summary));
