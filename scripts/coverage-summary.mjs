import fs from 'node:fs';import path from 'node:path';
const dir=process.env.AUDIT_DIR||'verification/deep-audit/final';
const ledger=JSON.parse(fs.readFileSync(path.join(dir,'interaction-ledger.json'),'utf8'));
const rows=fs.readdirSync(dir).filter(f=>/^interactive-.*\.jsonl$/.test(f)).flatMap(f=>fs.readFileSync(path.join(dir,f),'utf8').trim().split('\n').filter(Boolean).map(x=>JSON.parse(x)));
const unique=(arr)=>new Set(arr).size;
const inventory=rows.filter(r=>r.status==='INVENTORY'),action=rows.filter(r=>['tab','disclosure'].includes(r.action));
const visibleInstances=rows.filter(r=>r.controls).flatMap(r=>r.controls.map(c=>({route:r.id,lang:r.lang,state:r.action??'entry',trigger:r.key??null,...c})));
const literalId=(x)=>typeof x==='string'&&/^["'][^"']+["']$/.test(x)?x.slice(1,-1):null;
const verifiedIds=new Map();
for(const r of action.filter(r=>r.status==='PASS')){
 const key=r.action==='disclosure'?r.key?.split('|')[1]:r.key;
 if(key)verifiedIds.set(key,{route:r.id,lang:r.lang,action:r.action});
}
let exactStaticMatches=0;
for(const c of ledger.controls){
 const key=literalId(c.testId);
 if(key&&verifiedIds.has(key)){c.interactionStatus='RUNTIME_ACTION_VERIFIED';c.evidence=verifiedIds.get(key);exactStaticMatches++}
 else if(key&&visibleInstances.some(x=>x.testId===key)){c.interactionStatus='RUNTIME_SEEN_NOT_INDIVIDUALLY_EXERCISED';c.reason='Observed in runtime inventory; independent behavior evidence not inferred.'}
}
const summary={source:ledger.summary,exactStaticMatches,sourceStatus:Object.fromEntries([...new Set(ledger.controls.map(c=>c.interactionStatus))].map(k=>[k,ledger.controls.filter(c=>c.interactionStatus===k).length])),routeLocaleInventories:inventory.length,distinctRoutes:unique(inventory.map(r=>r.id)),tabAndDisclosureActions:action.length,passedActions:action.filter(r=>r.status==='PASS').length,failedActions:action.filter(r=>r.status==='FAIL').length,unverifiedActions:action.filter(r=>r.status==='UNVERIFIED').length,enumeratedControlObservations:visibleInstances.length,uniqueControlSignatures:unique(visibleInstances.map(x=>JSON.stringify([x.route,x.lang,x.tag,x.testId,x.role,x.label,x.href]))),limitations:'Runtime inventories include dynamic repeated controls; not unique feature count. Literal source test-ID matching is conservative; other end-to-end browser fixtures are separate evidence, not blanket coverage. Unverified source sites are not certified.'};
fs.writeFileSync(path.join(dir,'interaction-ledger-with-evidence.json'),JSON.stringify({...ledger,summary},null,2));fs.writeFileSync(path.join(dir,'coverage-summary.json'),JSON.stringify(summary,null,2));console.log(JSON.stringify(summary,null,2));
