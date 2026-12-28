import fs from 'node:fs';import assert from 'node:assert/strict';
import {contextReviewWords,authoredReviewWords} from './k/src/engine/reviewExercises.ts';
import {BUNSHO_31_CONTEXTUAL_GRAMMAR_CLOZE_BANK as bank} from './b/src/data/contextualGrammarClozeBank.ts';
import {getClozeFeedbackR96 as feedback} from './b/src/data/clozeFeedbackR96.ts';
const data=name=>JSON.parse(fs.readFileSync('k/public/data/'+name+'.json'));
const vocab=['a1','a2','b1','b2','c1'].flatMap(dataName=>data('vocab-'+dataName)),words=new Map(vocab.map(w=>[w.id,w]));
const kanji=data('kanji-joyo');
assert.equal(new Set(kanji.map(k=>k.id)).size,2136);
let authored=0,phrases=0,links=0;
for(const k of kanji){
 const pool=k.exampleVocabIds.map(id=>{const word=words.get(id);assert.ok(word,k.literal+' missing '+id);assert.ok(word.primaryForm.includes(k.literal),k.literal+' '+id);return word});
 links+=pool.length;
 const refs=authoredReviewWords(k.literal);authored+=refs.length;
 assert.ok(contextReviewWords(k,pool).length,k.literal+' missing eligible review word');
 for(const w of refs){assert.ok(w.word.includes(k.literal)&&w.reading&&w.en&&w.ko&&w.de,k.literal+' malformed reference');if(w.phrase)phrases++;}
}
assert.equal(authored,839);assert.equal(phrases,724);assert.equal(links,7653);
assert.equal(bank.length,420);assert.equal(new Set(bank.map(x=>x.targetId)).size,420);
for(const item of bank){for(const lang of ['en','ko','de'])assert.ok(feedback(item.id,lang)?.trim(),item.id+' '+lang);}
console.log(JSON.stringify({kanji:kanji.length,eligibleContextCoverage:kanji.length,authored,phrases,links,grammarTargets:bank.length,contextualFeedback:bank.length*3},null,2));
