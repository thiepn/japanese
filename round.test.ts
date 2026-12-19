import {test} from 'node:test'
import assert from 'node:assert/strict'
import {begin,progress} from './round'
import type {ReviewTargetEnvelope as T} from './t/src/convergence/sharedContract'
const word={sourceApp:'kotoba',entity:{kind:'lexeme',domain:'lexical'},sourceTargetId:'w',senseRef:{senseIndex:1},ability:'vocab-reading',rawState:{card:{reps:1}}} as T
const grammar={sourceApp:'bunsho',sourceTargetId:'g',entity:{kind:'grammar-target'},ability:'grammar-recall',rawState:{totalReviews:2}} as T
test('session scope deduplicates identity and excludes suspended and protected material',()=>{
 const rows=[word,word,grammar,{...word,suspended:true,sourceTargetId:"x"},{...grammar,entity:{kind:"assessment-item"}} as T]
 const round=begin(rows,"2026-01-01",[1,3])
 assert.equal(round.targets.length,2)
 assert.equal(begin(rows,"2026-01-01",[3]).targets.length,1)
 assert.deepEqual(progress(round,rows,rows).pending,[1,3])
})
test('unrelated sense and exposure cannot complete a review, and suspension is deferred',()=>{
 const round=begin([word,grammar],"2026-01-01",[1,3])
 const more={...word,rawState:{card:{reps:1},exposureCount:12}}
 const wrong={...word,senseRef:{...word.senseRef!,senseIndex:0},rawState:{card:{reps:4}}}
 const current=progress(round,[more,wrong,{...grammar,suspended:true}],[more])
 assert.equal(current.done,0);assert.equal(current.skipped,1);assert.deepEqual(current.pending,[1])
})
test('native review counters advance and undo reverses session progress',()=>{
 const round=begin([word,grammar],"2026-01-01",[1,3])
 const after=[{...word,rawState:{card:{reps:2}}},{...grammar,rawState:{totalReviews:3}}]
 assert.equal(progress(round,after,[]).done,2)
 assert.deepEqual(progress(round,[after[0],grammar],[grammar]).pending,[3])
})
