import test from 'node:test';import assert from 'node:assert/strict';
import { buildCustomPrompt,createCustomPracticeSession,recordCustomPracticeOutcome,DEFAULT_CUSTOM_STUDIO_OPTIONS,computeKanaMasteryMap } from './customPractice';
import { BASIC_HIRAGANA,KANA_BY_ID } from '../data/kanaInventory';
import {segmentMorae} from './mora';
import type {ExampleWord} from '../domain/types';
const word:ExampleWord={id:'audit-ai',kana:'あい',romaji:'ai',meaning:{en:'love',ko:'사랑',de:'Liebe'},scriptFocus:'hiragana',category:'hiragana_word',difficulty:1,moraCount:2,targetKanaIds:['hira:a','hira:i']};
test('word-reading retry preserves exact targeted kana, not the first kana of the word',()=>{
 const p=buildCustomPrompt({kanaId:'hira:i',type:'word_reading',selectedKanaIds:['hira:a','hira:i'],matchingWords:[word],fontMode:'sans',rng:()=>0.5,promptIndex:1,isRequeue:true});
 assert.equal(p.kanaId,'hira:i');assert.equal(p.word?.id,word.id);assert.ok(p.isRequeue);
 const absent=buildCustomPrompt({kanaId:'hira:u',type:'word_reading',selectedKanaIds:['hira:a','hira:i','hira:u'],matchingWords:[word],fontMode:'sans',rng:()=>0.5,promptIndex:2,isRequeue:true});
 assert.equal(absent.kanaId,'hira:u');assert.notEqual(absent.type,'word_reading');
});
test('100 seeded practice rounds repeat exact wrong kana and no word targets unrelated glyph',()=>{
 const pool=BASIC_HIRAGANA.slice(0,6).map(x=>x.id),mastery=computeKanaMasteryMap({targets:{},confusions:{},bookmarks:[]}),opts={...DEFAULT_CUSTOM_STUDIO_OPTIONS,studioMode:'practice' as const,exerciseTypes:['instant_typing','multiple_choice','word_reading','script_pair'] as const,sessionLength:'endless' as const};
 for(let seed=1;seed<=100;seed++){
  let round=createCustomPracticeSession({selectedKanaIds:pool,options:{...opts,exerciseTypes:[...opts.exerciseTypes]},masteryMap:mastery,audioAvailable:false,seed});
  const missed=round.activePrompt!.kanaId;
  round=recordCustomPracticeOutcome(round,{correct:false,responseTimeMs:100,userAnswer:'wrong'});
  let found=false;
  for(let i=0;i<4;i++){
   const p=round.activePrompt!;
   if(p.word)assert.ok(segmentMorae(p.word.kana).includes(KANA_BY_ID[p.kanaId].char));
   if(p.kanaId===missed&&p.isRequeue)found=true;
   round=recordCustomPracticeOutcome(round,{correct:true,responseTimeMs:100,userAnswer:p.displayAnswer});
  }
  assert.ok(found,'missed target not repeated, seed '+seed);
 }
});
