import test from 'node:test';
import assert from 'node:assert/strict';
import {
  CONJUGATION_ADJECTIVE_BANK,
  CONJUGATION_VERB_BANK,
  conjugateAdjective,
  conjugateVerb,
  generateConjugationDrill,
} from './conjugation';

test('Deterministic verb conjugation handles Ichidan, Godan, 行く exception, 来る, and する accurately', () => {
  const taberu = conjugateVerb('食べる', 'ichidan');
  assert.equal(taberu.polite, '食べます');
  assert.equal(taberu.negative, '食べない');
  assert.equal(taberu.past, '食べた');
  assert.equal(taberu.teForm, '食べて');
  assert.equal(taberu.potential, '食べられる');
  assert.equal(taberu.passive, '食べられる');
  assert.equal(taberu.causative, '食べさせる');
  assert.equal(taberu.volitional, '食べよう');

  const kau = conjugateVerb('買う', 'godan');
  assert.equal(kau.negative, '買わない'); // う -> わ exception
  assert.equal(kau.teForm, '買って');
  assert.equal(kau.past, '買った');
  assert.equal(kau.potential, '買える');

  const iku = conjugateVerb('行く', 'godan');
  assert.equal(iku.teForm, '行って'); // 行く て-form exception
  assert.equal(iku.past, '行った');
  assert.equal(iku.negative, '行かない');

  const nomu = conjugateVerb('飲む', 'godan');
  assert.equal(nomu.teForm, '飲んで');
  assert.equal(nomu.past, '飲んだ');
  assert.equal(nomu.causative, '飲ませる');

  const kuru = conjugateVerb('来る', 'irregular');
  assert.equal(kuru.polite, '来ます');
  assert.equal(kuru.teForm, '来て');
  assert.equal(kuru.negative, '来ない');
  assert.equal(kuru.potential, '来られる');

  const suru = conjugateVerb('勉強する', 'irregular');
  assert.equal(suru.polite, '勉強します');
  assert.equal(suru.negative, '勉強しない');
  assert.equal(suru.potential, '勉強できる');
  assert.equal(suru.passive, '勉強される');
  assert.equal(suru.causative, '勉強させる');
});

test('Deterministic adjective conjugation handles い-adjectives, いい exception, and な-adjectives', () => {
  const takai = conjugateAdjective('高い', 'i_adj');
  assert.equal(takai.negativePlain, '高くない');
  assert.equal(takai.pastPlain, '高かった');
  assert.equal(takai.teForm, '高くて');
  assert.equal(takai.adverbial, '高く');
  assert.equal(takai.conditionalBa, '高ければ');

  const ii = conjugateAdjective('いい', 'i_adj');
  assert.equal(ii.negativePlain, 'よくない');
  assert.equal(ii.pastPlain, 'よかった');
  assert.equal(ii.teForm, 'よくて');
  assert.equal(ii.conditionalBa, 'よければ');

  const shizuka = conjugateAdjective('静か', 'na_adj');
  assert.equal(shizuka.presentPolite, '静かです');
  assert.equal(shizuka.pastPlain, '静かだった');
  assert.equal(shizuka.teForm, '静かで');
  assert.equal(shizuka.adverbial, '静かに');
});

test('Conjugation bank and 4-choice drill generator always produce valid distinct options', () => {
  assert.equal(CONJUGATION_VERB_BANK.length, 30);
  assert.equal(CONJUGATION_ADJECTIVE_BANK.length, 8);

  const drill = generateConjugationDrill(CONJUGATION_VERB_BANK[2], 'teForm', 42);
  assert.equal(drill.correctAnswer, '行って');
  assert.equal(drill.options.length, 4);
  assert.equal(new Set(drill.options).size, 4);
  assert.equal(drill.options.includes('行って'), true);
});
