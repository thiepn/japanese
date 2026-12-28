import test from 'node:test';
import assert from 'node:assert/strict';
import {academyShortcuts,maxPins,normalizeShortcuts,recordShortcut,shortcutForPath,studyShortcuts,toggleShortcut} from './studyShortcuts';
import {matchesPracticeGoal,normalizePracticeGoal,practiceEntries,practiceGoals} from './practiceCatalogData';
test('every catalog shortcut resolves to its own canonical ID',()=>{
 for(const item of studyShortcuts)assert.equal(shortcutForPath(item.href)?.id,item.id,item.href);
});
test('canonical submode distinctions and private route parameters are not persisted',()=>{
 assert.equal(shortcutForPath('/?module=bunshou&section=reading&lab=1&depth=1&level=C1.1')?.id,'listening-depth');
 assert.equal(shortcutForPath('/?module=bunshou&section=reading')?.id,'learn-reading');
 assert.equal(shortcutForPath('/?module=kotoba&section=dictionary&q=private')?.href,'/?module=kotoba&section=dictionary');
 assert.equal(shortcutForPath('/?module=bunshou&section=resume&checkpoint=private'),undefined);
 assert.equal(shortcutForPath('/?view=today'),undefined);
});
test('persistent preferences reject malformed IDs, dedupe and bound visits',()=>{
 let state=normalizeShortcuts({pinned:['context','context','fake',null],recent:['fake','sprint','sprint','context']});
 assert.deepEqual(state,{pinned:['context'],recent:['sprint','context']});
 for(const item of studyShortcuts)state=recordShortcut(state,item.id);
 assert.equal(state.recent.length,6);assert.equal(state.recent[0],studyShortcuts.at(-1)?.id);assert.deepEqual(state.pinned,['context']);
});
test('pin and unpin preserve visit order and respect the maximum',()=>{
 let state=normalizeShortcuts({recent:['context']});
 for(const item of studyShortcuts)state=toggleShortcut(state,item.id);
 assert.equal(state.pinned.length,maxPins);assert.deepEqual(state.recent,['context']);
 const first=state.pinned[0];state=toggleShortcut(state,first);assert.ok(!state.pinned.includes(first));assert.equal(state.pinned.length,maxPins-1);
});
test('all learning goals reference real activities and preserve the complete catalog',()=>{
 assert.equal(normalizePracticeGoal('unknown'),'all');
 for(const goal of practiceGoals)assert.ok(practiceEntries.filter(x=>matchesPracticeGoal(x.id,goal.id)).length>=5,goal.id);
 assert.ok(practiceEntries.every(x=>matchesPracticeGoal(x.id,'all')));
 assert.ok(matchesPracticeGoal('spontaneous','conversation'));
 assert.ok(!matchesPracticeGoal('kana-games','conversation'));
});
