// Reproducible local qualification. Uses isolated browser contexts and never
// deploys, modifies production records, or contacts paid CI.
import {spawnSync} from 'node:child_process';
import {existsSync,mkdirSync,openSync,closeSync,writeFileSync} from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {chromium} from 'playwright';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
process.chdir(root);
const logDir=path.join(root,'verification','final-qualification');
mkdirSync(logDir,{recursive:true});
mkdirSync(path.join(root,'verification','final'),{recursive:true});
const chrome=process.env.CHROME_PATH||chromium.executablePath();
if(!existsSync(chrome))throw Error('Set CHROME_PATH to an installed Chromium executable, or install Playwright Chromium.');
const env={...process.env,CHROME_PATH:chrome,EXPECT_COMPLETE:'yes',LANGS:'en,de,ko',OUT:path.join(logDir,'contrast.json')};
for(const key of ['ONLY','BASELINE','MODES','BUILD_DIR'])delete env[key];
if(env.PREVIOUS_DIST)env.PREVIOUS_DIST=path.resolve(env.PREVIOUS_DIST);
const checks=[];
function run(name,cmd,args,cwd=root){
 const start=Date.now(),file=path.join(logDir,name+'.log'),fd=openSync(file,'w');
 let result;
 try{result=spawnSync(cmd,args,{cwd,env,stdio:['ignore',fd,fd],timeout:30*60*1000});}
 finally{closeSync(fd);}
 const record={name,status:result.status===0?'PASS':'FAIL',exit:result.status,error:result.error?.message,elapsedMs:Date.now()-start,log:path.relative(root,file)};
 checks.push(record);console.log(record.status,name,record.elapsedMs+'ms');
 writeFileSync(path.join(logDir,'results.json'),JSON.stringify(checks,null,2)+'\n');
}
const node=(name,file)=>run(name,process.execPath,['--import','tsx',file]);
run('production-build','npm',['run','build']);
if(checks.at(-1).status==='FAIL')process.exit(1);
run('typecheck','npm',['run','check']);
run('root-tests','npm',['test']);
run('release-content','npm',['run','check:release']);
run('content-structure',process.execPath,['content-check.mjs']);
node('current-content-invariants','final-content-invariants.mjs');
run('kana-engine',process.execPath,['--import','tsx','--test','t/src/engine/core.test.ts','t/src/engine/customPractice.test.ts']);
run('bunsho-engine',process.execPath,['--import','tsx','--test','--test-concurrency=2',...['src/utils/bugAuditRegression.test.ts','src/utils/bunsho21.test.ts','src/utils/bunsho25.test.ts','src/utils/bunsho26.test.ts','src/utils/bunsho27.test.ts','src/utils/bunsho28.test.ts','src/utils/bunsho30.test.ts','src/utils/bunsho31.test.ts','src/utils/conjugation.test.ts','src/utils/fullAuditRegression.test.ts','src/utils/interactionMaturity.test.ts','src/utils/learningMasteryUpgrade.test.ts','src/utils/localizationClosure.test.ts','src/utils/p05ContractAlignment.test.ts','src/utils/p05GrammarCoreAlignment.test.ts','src/utils/preConvergence.test.ts','src/utils/qolBundle.test.ts','src/utils/seasonalTheme.test.ts','src/utils/spec201.test.ts','src/data/sentences.test.ts']],path.join(root,'b'));
writeFileSync(path.join(root,'verification/final/route-matrix.jsonl'),'');
for(const file of ['final-route-qualification.mts','audit-r137-ui.mts','final-pack-recovery-browser.mjs','final-academy-pack-browser.mjs','final-learning-browser.mjs','final-placement-browser.mjs','final-appearance-tail-browser.mjs','r138-session-browser.mjs','r138-practice-browser.mjs','backup-browser.mjs','audit-r130-offline.mjs','stress-corrupt-browser.mjs','stress-kana-completion.mts','stress-kana-recovery.mts','stress-draft-browser.mts','stress-bunsho-recovery.mjs','r141-navigation-browser.mjs','r142-mobile-loading-browser.mjs','appearance-r134-browser.mjs','appearance-r136-browser.mjs','korean-flow.mjs','reading-flow.mjs','grammar-disclosure.mjs','disclosure-flow.mjs','curriculum-flow.mjs','subtitle-flow.mjs']){
 node(file.replace(/\.(mjs|mts)$/,''),file);
}
if(env.PREVIOUS_DIST)node('two-version-quota-upgrade','stress-quota-browser.mjs');
else {checks.push({name:'two-version-quota-upgrade',status:'UNVERIFIED',reason:'PREVIOUS_DIST not supplied'});console.log('UNVERIFIED two-version-quota-upgrade: supply predecessor production build.');}
writeFileSync(path.join(logDir,'results.json'),JSON.stringify(checks,null,2)+'\n');
if(checks.some(x=>x.status==='FAIL'))process.exitCode=1;
