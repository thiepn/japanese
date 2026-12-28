import {test} from 'node:test';import assert from 'node:assert/strict';import fs from 'node:fs';
import {buildDelayedTransferChallenges} from './fluencyPathways';import {createNewMemoryTarget,applyFSRSReview} from './fsrsEngine';
import type {LexicalEntry} from '../types/content';
const book:LexicalEntry=JSON.parse(fs.readFileSync('k/public/data/vocab-a1.json','utf8')).find((w:LexicalEntry)=>w.id==='lex:jmdict:1522150');
const now=new Date('2026-12-28T12:00:00Z'),old=new Date('2026-12-22T12:00:00Z'),next=new Date('2026-12-24T12:00:00Z');
test('delayed transfer never substitutes a different graded sense or reference-only example',()=>{
 let t=createNewMemoryTarget({entityType:'lexeme',entityId:book.id,ability:'vocab-meaning',senseIndex:0,now:old});
 t=applyFSRSReview(t,'Good',.9,old).updatedTarget;t=applyFSRSReview(t,'Good',.9,next).updatedTarget;
 const [item]=buildDelayedTransferChallenges([t],new Map([[book.id,book]]),now,5);assert.ok(item);assert.ok(book.examples.some(e=>e.senseIndex===0&&!e.referenceOnly&&e.ja===item.exampleJa),'Wrong sense: '+item.exampleJa);
 const noExample={...book,examples:book.examples.filter(e=>e.senseIndex!==0)};
 assert.equal(buildDelayedTransferChallenges([t],new Map([[book.id,noExample]]),now).length,0);
});
