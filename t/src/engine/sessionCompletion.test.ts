import {test} from 'node:test';
import assert from 'node:assert/strict';
import {checkpointReadyToComplete} from './sessionCompletion';
import {createInMemoryFoundationsRepository} from '../convergence/repository';
import type {SessionCheckpoint,CompletedSessionRecord,LessonProgressRecord} from '../domain/types';
const cp={sessionId:'session-r133',purpose:'lesson',title:{en:'Kana',ko:'가나'},items:[{id:'one'},{id:'two'}],completedItemIds:['one','two'],results:[{itemId:'one'},{itemId:'two'}]} as SessionCheckpoint;
test('completion requires every exact planned card and exactly one result per card',()=>{
 assert.equal(checkpointReadyToComplete(cp),true);
 assert.equal(checkpointReadyToComplete({...cp,completedItemIds:['one']}),false);
 assert.equal(checkpointReadyToComplete({...cp,completedItemIds:['one','one']}),false);
 assert.equal(checkpointReadyToComplete({...cp,results:[cp.results[0],cp.results[0]]}),false);
 assert.equal(checkpointReadyToComplete({...cp,completedItemIds:['one','unknown']}),false);
 assert.equal(checkpointReadyToComplete({...cp,items:[],completedItemIds:[],results:[]}),false);
});
test('replayed final commit never inserts a duplicate session or changes lesson count',async()=>{
 const repo=createInMemoryFoundationsRepository();
 const session={sessionId:cp.sessionId,purpose:'lesson',lessonId:'lesson-a',totalItems:2} as CompletedSessionRecord;
 const lessonProgress={lessonId:'lesson-a',status:'completed',completionCount:1} as LessonProgressRecord;
 await repo.saveCheckpoint(cp);
 await repo.completeSession({session,lessonProgress});
 await repo.completeSession({session,lessonProgress:{...lessonProgress,completionCount:2}});
 const state=await repo.loadState();
 assert.equal(state.sessions.length,1);
 assert.equal(state.lessons['lesson-a'].completionCount,1);
 assert.equal(state.activeCheckpoint,null);
});
test('replaying a completed session cannot erase a newer checkpoint',async()=>{
 const repo=createInMemoryFoundationsRepository();
 const session={sessionId:cp.sessionId,purpose:'lesson',totalItems:2} as CompletedSessionRecord;
 await repo.completeSession({session});
 const newer={...cp,sessionId:'newer'};
 await repo.saveCheckpoint(newer);
 await repo.completeSession({session});
 const state=await repo.loadState();
 assert.equal(state.sessions.length,1);
 assert.equal(state.activeCheckpoint?.sessionId,'newer');
});
