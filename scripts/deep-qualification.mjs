import {spawn} from 'node:child_process';
import {existsSync,mkdirSync,openSync,closeSync,writeFileSync,readFileSync} from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {chromium} from 'playwright';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');process.chdir(root);
const out=path.resolve(process.env.AUDIT_DIR||'verification/deep-audit/final');mkdirSync(out,{recursive:true});mkdirSync('verification/final',{recursive:true});mkdirSync('verification/R2',{recursive:true});
const chrome=process.env.CHROME_PATH||chromium.executablePath();if(!existsSync(chrome))throw Error('CHROME_PATH must identify Chromium');
const env={...process.env,CHROME_PATH:chrome,EXPECT_COMPLETE:'yes',EXPECT_FIXED:'1',LANGS:'en,de,ko',MODES:'light,dark',OUT:path.join(out,'contrast.json'),AUDIT_DIR:out};
for(const key of ['ONLY','BASELINE','BUILD_DIR','BASE_URL'])delete env[key];
if(env.PREVIOUS_DIST)env.PREVIOUS_DIST=path.resolve(env.PREVIOUS_DIST);
const checks=[];
const previousAttempts=[];
const gatePath=path.join(out,'gate-checks.json');
let releaseId='unbuilt';
function report(){writeFileSync(path.join(out,'gate-checks.json'),JSON.stringify({releaseId,checks,previousAttempts},null,2))}
function run(phase,name,cmd,args,cwd=root,overrides={}){return new Promise(resolve=>{
 const start=Date.now(),log=path.join(out,name+'.log'),fd=openSync(log,'w');
 const child=spawn(cmd,args,{cwd,env:{...env,...overrides},stdio:['ignore',fd,fd]});let timedOut=false;const timer=setTimeout(()=>{timedOut=true;child.kill('SIGTERM')},30*60*1000);
 child.on('error',e=>console.log(name,e.message));
 child.on('close',(code,signal)=>{clearTimeout(timer);closeSync(fd);const row={phase,name,status:code===0?'PASS':'FAIL',exit:code,signal,timedOut,elapsedMs:Date.now()-start,log:path.relative(root,log)};checks.push(row);console.log(JSON.stringify(row));report();resolve(row)});
 })};
const n=(phase,file,overrides={})=>[phase,file.replace(/\.(mjs|mts)$/,''),process.execPath,['--import','tsx',file],root,overrides];
if(process.env.RESUME==='1' && process.env.PREBUILT!=='1')throw Error('RESUME requires PREBUILT=1');
if(process.env.PREBUILT!=='1'){const build=await run('A12','build','npm',['run','build']);if(build.status!=='PASS')process.exit(1)}
if(!existsSync('dist/offline-index.json'))throw Error('Missing qualified build');
releaseId=JSON.parse(readFileSync('dist/offline-index.json','utf8')).releaseId;
if(process.env.RESUME==='1' && existsSync(gatePath)){
 const prior=JSON.parse(readFileSync(gatePath,'utf8'));
 if(prior.releaseId!==releaseId)throw Error('Resume evidence describes a different offline release');
 previousAttempts.push(...(prior.previousAttempts??[]),...prior.checks.filter(x=>x.status!=='PASS'));
 checks.push(...prior.checks.filter(x=>x.status==='PASS'));
}
report();
const engine=[
 ['A12','typecheck','npm',['run','check']],
 ['A07','root-tests','npm',['test']],
 ['A08','import-engine',process.execPath,['--import','tsx','--test','k/src/engine/importAudit.test.ts','k/src/engine/delayedTransferAudit.test.ts']],
 ['A11','release-content','npm',['run','check:release']],
 ['A11','content-structure',process.execPath,['content-check.mjs']],
 n('A11','final-content-invariants.mjs'),
 ['A05','kana-engine',process.execPath,['--import','tsx','--test','t/src/engine/core.test.ts','t/src/engine/customPractice.test.ts','t/src/engine/kanaRetryAudit.test.ts']],
 ['A06','bunsho-engine',process.execPath,['--import','tsx','--test','--test-concurrency=2',...['src/utils/bugAuditRegression.test.ts','src/utils/bunsho21.test.ts','src/utils/bunsho25.test.ts','src/utils/bunsho26.test.ts','src/utils/bunsho27.test.ts','src/utils/bunsho28.test.ts','src/utils/bunsho30.test.ts','src/utils/bunsho31.test.ts','src/utils/conjugation.test.ts','src/utils/fullAuditRegression.test.ts','src/utils/interactionMaturity.test.ts','src/utils/learningMasteryUpgrade.test.ts','src/utils/localizationClosure.test.ts','src/utils/p05ContractAlignment.test.ts','src/utils/p05GrammarCoreAlignment.test.ts','src/utils/preConvergence.test.ts','src/utils/qolBundle.test.ts','src/utils/seasonalTheme.test.ts','src/utils/spec201.test.ts','src/data/sentences.test.ts']],path.join(root,'b')],
];
const ui=[
 ['A01','interaction-source-ledger',process.execPath,['scripts/interaction-ledger.mjs','k/src/components/ReferenceModal.tsx','k/src/storage/vocabImport.ts']],
 n('A02','audit-repeat-reference.mjs'),n('A02','audit-shortcut-overlay.mjs'),n('A02','audit-overflow-probe.mjs'),n('A02','audit-kana-modal.mjs'),n('A02','audit-reading-inspector.mjs'),
 n('A08','audit-dictionary-import.mjs'),n('A08','audit-import-fault.mjs'),n('A02','audit-reference-dialogs.mjs'),
 n('A02','install-guide-browser.mjs'),
 n('A03','audit-interactions.mts',{MODES:'',LANGS:'en,de,ko'}),
 n('A04','final-route-qualification.mts',{MODES:'',LANGS:'en,de,ko'}),
 n('A04','audit-r137-ui.mts'),
 n('A04','appearance-r134-browser.mjs'),n('A04','appearance-r136-browser.mjs'),n('A04','final-appearance-tail-browser.mjs'),
 n('A03','r141-navigation-browser.mjs'),n('A10','r142-mobile-loading-browser.mjs')
];
const learning=[
 n('A05','curriculum-flow.mjs'),n('A06','audit-delayed-transfer.mjs'),n('A03','audit-context-game-return.mjs'),n('A05','audit-games.mjs'),n('A08','audit-game-fault.mjs'),n('A05','audit-kana-game.mjs'),['A08','audit-kana-game-fault',process.execPath,['audit-kana-game.mjs'],root,{INJECT:'1'}],n('A05','korean-flow.mjs'),n('A05','five-flow.mjs'),n('A06','final-learning-browser.mjs'),n('A06','reading-flow.mjs'),n('A06','grammar-disclosure.mjs'),n('A07','disclosure-flow.mjs'),n('A07','final-placement-browser.mjs'),n('A06','subtitle-flow.mjs'),
 n('A07','r138-session-browser.mjs'),n('A03','r138-practice-browser.mjs'),
 n('A08','backup-browser.mjs'),n('A08','stress-kana-completion.mts'),n('A08','stress-kana-recovery.mts'),n('A08','stress-draft-browser.mts'),n('A08','stress-bunsho-recovery.mjs'),
 n('A09','final-pack-recovery-browser.mjs'),n('A09','final-academy-pack-browser.mjs'),
 n('A09','stress-corrupt-browser.mjs'),n('A09','audit-r130-offline.mjs'),
];
if(env.PREVIOUS_DIST)learning.push(n('A09','stress-quota-browser.mjs'));
else {checks.push({phase:'A09',name:'two-version-quota-upgrade',status:'UNVERIFIED',reason:'PREVIOUS_DIST required'});report()}
const lane=async(items)=>{for(const args of items)if(!checks.some(x=>x.name===args[1]&&x.status==='PASS'))await run(...args)};
await Promise.all([lane([...engine,...learning]),lane(ui)]);
if(env.PREVIOUS_DIST)await lane([n('A10','audit-performance.mjs')]);
const bad=checks.filter(x=>x.status!=='PASS');console.log('GATES',checks.length-bad.length,'/',checks.length,'FAIL_OR_UNVERIFIED',bad.map(x=>x.name));if(bad.length)process.exitCode=1;
