import type { PracticeItemGermanOverlay } from '../utils/localePacks';
import {
  CONJUGATION_ADJECTIVE_BANK,
  CONJUGATION_VERB_BANK,
  conjugateAdjective,
  conjugateVerb,
  localizeAdjectiveFormMeta,
  localizeAdjectiveMeaning,
  localizeVerbFormMeta,
  localizeVerbMeaning,
  type AdjectiveFormKey,
  type VerbFormKey,
} from '../utils/conjugation';
import { ALL_LEVELS, type LevelId } from '../types/curriculum';

const ALL_VERB_FORMS: VerbFormKey[] = [
  'dictionary',
  'polite',
  'politeNegative',
  'politePast',
  'negative',
  'past',
  'teForm',
  'potential',
  'passive',
  'causative',
  'causativePassive',
  'volitional',
  'conditionalBa',
  'imperative',
];

const ALL_ADJ_FORMS: AdjectiveFormKey[] = [
  'presentPlain',
  'presentPolite',
  'negativePlain',
  'negativePolite',
  'pastPlain',
  'pastPolite',
  'pastNegativePlain',
  'teForm',
  'adverbial',
  'conditionalBa',
];

const DCONJ_FORMS_BY_LEVEL: Record<LevelId, VerbFormKey[]> = {
  'A1.1': ['polite', 'politeNegative'],
  'A1.2': ['politePast', 'politeNegative'],
  'A2.1': ['teForm', 'negative'],
  'A2.2': ['past', 'potential'],
  'B1.1': ['passive', 'volitional'],
  'B1.2': ['causative', 'conditionalBa'],
  'B2.1': ['causativePassive', 'imperative'],
  'B2.2': ['passive', 'causative'],
  'C1.1': ['causativePassive', 'conditionalBa'],
  'C1.2': ['causativePassive', 'volitional'],
};

function buildMorphologicalGermanOverlays(): Record<string, PracticeItemGermanOverlay> {
  const out: Record<string, PracticeItemGermanOverlay> = {};

  // 1) All verified morphological verb items (`mconj-v-${verb.id}-${formKey}`)
  for (const verb of CONJUGATION_VERB_BANK) {
    const meaningDe = localizeVerbMeaning(verb, 'de');
    const groupDe =
      verb.group === 'godan'
        ? 'Godan-Verb'
        : verb.group === 'ichidan'
        ? 'Ichidan-Verb'
        : 'unregelmäßiges Verb';
    const kanjiForms = conjugateVerb(verb.dictionary, verb.group);
    const kanaForms = conjugateVerb(verb.reading, verb.group);

    for (const formKey of ALL_VERB_FORMS) {
      const meta = localizeVerbFormMeta(formKey, 'de');
      const expectedKanji = kanjiForms[formKey];
      const expectedKana = kanaForms[formKey];
      out[`mconj-v-${verb.id}-${formKey}`] = {
        sourceDe: `${meaningDe} (${groupDe})`,
        instructionDe: `Konjugieren Sie das Verb in die ${meta.label} (${meta.jpLabel}).`,
        explanationDe: `${verb.dictionary} (${verb.reading}) → ${expectedKanji} (${expectedKana}). ${meta.usageHint}`,
      };
    }
  }

  // 2) All verified morphological adjective items (`mconj-a-${adj.id}-${formKey}`)
  for (const adj of CONJUGATION_ADJECTIVE_BANK) {
    const meaningDe = localizeAdjectiveMeaning(adj, 'de');
    const groupDe = adj.group === 'i_adj' ? 'い-Adjektiv' : 'な-Adjektiv';
    const kanjiForms = conjugateAdjective(adj.dictionary, adj.group);
    const kanaForms = conjugateAdjective(adj.reading, adj.group);

    for (const formKey of ALL_ADJ_FORMS) {
      const meta = localizeAdjectiveFormMeta(formKey, 'de');
      const expectedKanji = kanjiForms[formKey];
      const expectedKana = kanaForms[formKey];
      out[`mconj-a-${adj.id}-${formKey}`] = {
        sourceDe: `${meaningDe} (${groupDe})`,
        instructionDe: `Konjugieren Sie dieses Adjektiv in die ${meta.label} (${meta.jpLabel}).`,
        explanationDe: `${adj.dictionary} (${adj.reading}) → ${expectedKanji} (${expectedKana}). ${meta.usageHint}`,
      };
    }
  }

  // 3) Deterministic conjugation transformations (`dconj-${lvl}-${verb.id}-${formKey}`)
  for (const lvl of ALL_LEVELS) {
    const forms = DCONJ_FORMS_BY_LEVEL[lvl];
    const directVerbs = CONJUGATION_VERB_BANK.filter((v) => v.level === lvl);
    const verbs =
      directVerbs.length >= 3
        ? directVerbs.slice(0, 3)
        : [
            ...directVerbs,
            ...CONJUGATION_VERB_BANK.slice()
              .reverse()
              .filter((v) => !directVerbs.some((d) => d.id === v.id)),
          ].slice(0, 3);
    for (let i = 0; i < verbs.length; i++) {
      const verb = verbs[i];
      const formKey = forms[i % forms.length];
      const meaningDe = localizeVerbMeaning(verb, 'de');
      const groupDe =
        verb.group === 'godan'
          ? 'Godan-Verb'
          : verb.group === 'ichidan'
          ? 'Ichidan-Verb'
          : 'unregelmäßiges Verb';
      const kanjiForms = conjugateVerb(verb.dictionary, verb.group);
      const kanaForms = conjugateVerb(verb.reading, verb.group);
      const meta = localizeVerbFormMeta(formKey, 'de');
      out[`dconj-${lvl}-${verb.id}-${formKey}`] = {
        sourceDe: `${meaningDe} (${groupDe})`,
        instructionDe: `Formen Sie das Verb in die ${meta.label} (${meta.jpLabel}) um.`,
        explanationDe: `${verb.dictionary} → ${kanjiForms[formKey]} (${kanaForms[formKey]}). ${meta.usageHint}`,
      };
    }
  }

  return out;
}

export const PRACTICE_GERMAN_OVERLAY_MORPHOLOGICAL: Record<string, PracticeItemGermanOverlay> =
  buildMorphologicalGermanOverlays();
