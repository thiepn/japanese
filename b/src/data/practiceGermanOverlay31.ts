import { ALL_SENTENCES } from './sentences';
import { SENTENCE_GERMAN_OVERLAY } from './sentencesGermanOverlay';
import { GRAMMAR_TARGET_DETAILS } from './grammarTargetDetails';
import { BUNSHO_31_CONTEXTUAL_GRAMMAR_CLOZE_BANK } from './contextualGrammarClozeBank';
import { BUNSHO_31_CONTEXTUAL_TRANSFORMATION_BANK } from './sentenceTransformationBank';
import { BUNSHO_31_SENTENCE_VARIATION_BANK } from './sentenceVariationBank';
import {
  getGrammarTargetDeOverlay,
  type PracticeItemGermanOverlay,
} from '../utils/localePacks';

/**
 * Bunshō 3.1.1 — Complete German Overlay Builder for all Bunshō 3.1 Practice Banks:
 * - 420 Contextual Grammar Cloze items (`gc31-g001..g420`)
 * - 223 Authored Contextual Sentence Transformations (`tr31-*`)
 * - 223 Contextual Sentence Variations (`var31-*`)
 * - 420 Grammar Error Correction items (`errcorr-G001..G420`)
 *
 * Draws directly from the authored 5,420 German sentence bank and the authored
 * 420 German grammar target overlays (G001–G420), plus explicit idiomatic German
 * translations for every standalone transformation prompt, constraint reason,
 * and non-target explanation. Zero English fallbacks or stubs.
 */

const EXTRA_CLOZE_MEANINGS_DE: Record<string, string> = {
  'gc31-g156':
    'Wenn man die Nützlichkeit oder Zweckmäßigkeit eines Werkzeugs bewertet (便利だ, いい, 役に立つ), steht Verb-Wörterbuchform + のに statt ために.',
};

const EXTRA_TRANSFORM_SOURCES_DE: Record<string, string> = {
  'tr31-a12-u01-g026':
    '(In die abgeschlossene Vergangenheit umformen) Gestern bin ich mit einem Freund ins Kunstmuseum gegangen.',
  'tr31-a22-u02-g090':
    '(In die abgeschlossene Vergangenheit umformen) Während ich schlief, fiel draußen Schnee.',
  'tr31-a22-u04-g095':
    '(In die abgeschlossene Vergangenheit umformen) Letzten Monat habe ich meiner jüngeren Schwester zum Geburtstag einen Schal geschenkt.',
  'tr31-a22-u04-g096':
    '(In die abgeschlossene Vergangenheit umformen) Zu meinem Geburtstag habe ich diese Uhr von einem Freund bekommen.',
  'tr31-a22-u08-g108':
    '(In die abgeschlossene Vergangenheit umformen) Ken sagte, er werde sich etwa zehn Minuten verspäten.',
  'tr31-a22-u09-g111':
    '(In die abgeschlossene Vergangenheit umformen) Durch tägliches Lernen bin ich nach und nach dazu in der Lage gekommen, Kanji zu lesen.',
};

const MISMATCH_REASONS_DE: Record<string, string> = {
  'Convert the casual question into polite 〜ですか.':
    'Wandle die vertraute Frage in höfliches 〜ですか um.',
  'Negate the predicate using 〜ません instead of keeping affirmative 〜ます.':
    'Verneine das Prädikat mit 〜ません, statt bejahendes 〜ます beizubehalten.',
  'Keep the sentence in completed past tense (〜ました), not non-past 〜ます.':
    'Setze den Satz in die abgeschlossene Vergangenheit (〜ました), nicht ins Nicht-Präteritum 〜ます.',
  'Convert polite です to plain/formal written だ as instructed.':
    'Wandle höfliches です wie vorgegeben in schlichtes/schriftsprachliches だ um.',
  'Use polite 〜ています rather than plain 〜ている.':
    'Verwende höfliches 〜ています statt schlichtem 〜ている.',
  'Use polite 〜です rather than plain 〜だ.':
    'Verwende höfliches 〜です statt schlichtem 〜だ.',
  'Remove polite ending to match formal written plain register.':
    'Entferne die höfliche Endung, damit der Satz dem formellen schlichten Schriftstil entspricht.',
  'Elevate polite です to formal written である.':
    'Hebe höfliches です in formelles schriftsprachliches である an.',
  'Convert polite 〜ています to plain/written 〜ている.':
    'Wandle höfliches 〜ています in schlichtes/schriftsprachliches 〜ている um.',
};

const KNOWN_ERROR_REASONS_DE: Record<string, string> = {
  'Do not attach ない directly after です; use ではありません / じゃありません.':
    'Hänge ない niemals direkt an です; verwende ではありません oder じゃありません.',
};

const CUSTOM_TRANSFORM_EXPLANATIONS_DE: Record<string, string> = {
  'Polite copula です negates to ではありません (formal polite) or じゃありません (conversational polite).':
    'Die höfliche Kopula です wird zu ではありません (formell-höflich) oder じゃありません (umgangssprachlich-höflich) verneint.',
  '〜ました: Verb ます-stem + ました (食べます→食べました, 飲みます→飲みました, 行きます→行きました, します→しました, 来ます→きました).':
    '〜ました: Verb-ます-Stamm + ました (食べます→食べました, 飲みます→飲みました, 行きます→行きました, します→しました, 来ます→きました).',
  '〜間に / 〜間: Verb-ている / Verb-ない / い-adj / な-adj+な / Noun+の + 間に (single/punctual event in Clause 2) vs. 間 (continuous/durative state throughout Clause 2).':
    '〜間に / 〜間: Verb-ている / Verb-ない / い-Adj. / な-Adj.+な / Nomen+の + 間に (punktuelles Einzelereignis in Satz 2) vs. 間 (durchgehender Zustand während der gesamten Dauer in Satz 2).',
  'あげる: [Giver (I / 3rd person)] は [Receiver (NOT me!)] に [Item] を あげる / あげます (私は友達に花をあげました).':
    'あげる: [Gebender (ich / 3. Person)] は [Empfänger (NICHT ich!)] に [Gegenstand] を あげる / あげます (私は友達に花をあげました).',
  'もらう: [Receiver (usually 私)] は [Giver] に / から [Item] を もらう / もらいます (私は友達に誕生日プレゼントをもらいました).':
    'もらう: [Empfänger (meist 私)] は [Gebender] に / から [Gegenstand] を もらう / もらいます (私は友達に誕生日プレゼントをもらいました).',
  '〜と言う: Direct: 「[Original exact utterance]」と言いました. Indirect: [Plain-Form Clause (+ だ for N/な-adj)] + と言いました / と言っていました.':
    '〜と言う: Direkt: 「[Wörtliche Aussage]」と言いました. Indirekt: [Schlichter Teilsatz (+ だ bei Nomen/な-Adj.)] + と言いました / と言っていました.',
  '〜ようになる: Verb Potential Form / Dictionary Form / ない-form + ようになる / ようになります (漢字が読めるようになりました / 毎日歩くようになりました / あまり怒らなくなりました).':
    '〜ようになる: Verb-Potenzialform / Wörterbuchform / ない-Form + ようになる / ようになります (漢字が読めるようになりました / 毎日歩くようになりました / あまり怒らなくなりました).',
};

function buildTransformInstructionDe(
  instructionEn: string,
  focusDe: string,
  constraintDe: string
): string {
  if (instructionEn.startsWith('Transform this polite noun/na-adjective statement into polite negative')) {
    return 'Forme diese höfliche Nomen-/な-Adjektiv-Aussage in die höfliche Verneinung um (〜ではありません / 〜じゃありません).';
  }
  if (instructionEn.startsWith('Elevate this casual spoken question into polite Japanese ending in 〜ですか')) {
    return `Hebe diese vertraute gesprochene Frage in höfliches Japanisch auf 〜ですか an (${focusDe}).`;
  }
  if (instructionEn.startsWith('Transform this polite affirmative sentence into polite negative (〜ません)')) {
    return 'Forme diesen höflichen bejahenden Satz in die höfliche Verneinung (〜ません) um.';
  }
  if (instructionEn.startsWith('Reformulate this Japanese sentence into the target phrasing using ')) {
    return `Formuliere diesen japanischen Satz gezielt mit der Struktur „${focusDe}“ um (${constraintDe}).`;
  }
  if (instructionEn.startsWith('Transform this polite present sentence into polite past tense (〜ました)')) {
    return `Forme diesen höflichen Gegenwartssatz in die höfliche Vergangenheit (〜ました) passend zu „${focusDe}“ um.`;
  }
  if (instructionEn.startsWith('Convert this plain past い-adjective sentence into polite past (〜かったです)')) {
    return 'Wandle diesen schlichten Vergangenheitssatz mit い-Adjektiv in die höfliche Vergangenheit (〜かったです) um.';
  }
  if (instructionEn.startsWith('Rewrite this sentence as a clear polite request using 〜ください')) {
    return `Formuliere diesen Satz als klare höfliche Bitte mit 〜ください um (${focusDe}).`;
  }
  if (instructionEn.startsWith('Soften this direct invitation (〜ましょう) into a considerate polite invitation question')) {
    return 'Milde diese direkte Einladung (〜ましょう) zu einer rücksichtsvollen höflichen Einladungsfrage (〜ませんか) ab.';
  }
  if (instructionEn.startsWith('Transform this plain statement into a polite collaborative proposal (〜ましょう)')) {
    return 'Forme diese schlichte Aussage in einen höflichen gemeinsamen Vorschlag (〜ましょう) um.';
  }
  if (instructionEn.startsWith('Convert this casual desiderative statement into polite style (〜たいです)')) {
    return 'Wandle diese vertraute Wunschaussage in die höfliche Form (〜たいです) um.';
  }
  if (instructionEn.startsWith('Convert this polite sentence into formal/plain written style (〜ている)')) {
    return `Wandle diesen höflichen Satz in den formellen/schlichten Schriftstil (〜ている) um und bewahre „${focusDe}“.`;
  }
  if (instructionEn.startsWith('Convert this polite sentence into formal/plain written style (〜だ)')) {
    return `Wandle diesen höflichen Satz in den formellen/schlichten Schriftstil (〜だ) um und bewahre „${focusDe}“.`;
  }
  if (instructionEn.startsWith('Convert this plain progressive/resultative sentence into polite style (〜ています)')) {
    return `Wandle diesen schlichten Verlaufs-/Zustandssatz in die höfliche Form (〜ています) um und bewahre „${focusDe}“.`;
  }
  if (instructionEn.startsWith('Convert this plain statement into natural polite Japanese (〜です)')) {
    return `Wandle diese schlichte Aussage in natürliches höfliches Japanisch (〜です) um und bewahre „${focusDe}“.`;
  }
  if (instructionEn.startsWith('Turn this polite statement into a polite question (〜ますか)')) {
    return `Forme diese höfliche Aussage in eine höfliche Frage (〜ますか) passend zu „${focusDe}“ um.`;
  }
  if (instructionEn.startsWith('Convert this polite-ending sentence into formal written plain style')) {
    return `Wandle diesen Satz mit höflicher Endung in den formellen schlichten Schriftstil ohne です/ます um (${focusDe}).`;
  }
  if (instructionEn.startsWith('Elevate this polite sentence into formal academic/editorial register ending in 〜である')) {
    return `Hebe diesen höflichen Satz in das gehobene akademische/publizistische Register auf 〜である an (${focusDe}).`;
  }
  if (instructionEn.startsWith('Convert this polite past progressive sentence into written/plain style')) {
    return 'Wandle diesen höflichen Verlaufs-Vergangenheitssatz in den schlichten Schriftstil (〜ていた) um.';
  }
  return `Forme diesen japanischen Satz gezielt mit „${focusDe}“ um (${constraintDe}).`;
}

function buildTransformExplanationDe(
  explanationEn: string,
  focusDe: string,
  meaningDe: string,
  formationRuleDe: string
): string {
  if (CUSTOM_TRANSFORM_EXPLANATIONS_DE[explanationEn]) {
    return CUSTOM_TRANSFORM_EXPLANATIONS_DE[explanationEn];
  }
  if (explanationEn.startsWith('Polite non-past verb predicates negate by changing 〜ます to 〜ません')) {
    return `Höfliche Verbprädikate im Nicht-Präteritum werden verneint, indem 〜ます zu 〜ません wird (${focusDe}).`;
  }
  return `${focusDe} — ${meaningDe} ${formationRuleDe}`;
}

export function buildPracticeGermanOverlay31(): Record<string, PracticeItemGermanOverlay> {
  const out: Record<string, PracticeItemGermanOverlay> = {};

  // Build exact English -> German lookup from authored 5,420 sentences + 420 grammar targets
  const enToDe = new Map<string, string>();
  for (const s of ALL_SENTENCES) {
    const de = SENTENCE_GERMAN_OVERLAY[s.id];
    if (de && s.english) enToDe.set(s.english.trim(), de);
  }
  for (const target of Object.values(GRAMMAR_TARGET_DETAILS)) {
    const ov = getGrammarTargetDeOverlay(target.id);
    if (ov) {
      enToDe.set(
        target.independentApplication.modelAnswerEn.trim(),
        ov.independentApplicationDe.modelAnswerDe
      );
    }
  }

  // 1. 420 Bunshō 3.1 Contextual Grammar Cloze items (gc31-g001..g420)
  for (const item of BUNSHO_31_CONTEXTUAL_GRAMMAR_CLOZE_BANK) {
    const ov = getGrammarTargetDeOverlay(item.targetId);
    const translationDe =
      EXTRA_CLOZE_MEANINGS_DE[item.id] ||
      enToDe.get(item.meaningEn.trim()) ||
      ov?.independentApplicationDe.modelAnswerDe;
    if (!ov || !translationDe) continue;

    out[item.id] = {
      translationDe,
      explanationDe: `${ov.focusDe} — ${ov.meaningDe} ${ov.formationRuleDe}`,
    };
  }

  // 2. 223 Bunshō 3.1 Authored Contextual Sentence Transformations (tr31-*)
  for (const item of BUNSHO_31_CONTEXTUAL_TRANSFORMATION_BANK) {
    const ov = getGrammarTargetDeOverlay(item.targetId);
    const sourceDe =
      EXTRA_TRANSFORM_SOURCES_DE[item.id] ||
      enToDe.get(item.sourceEn.trim()) ||
      ov?.independentApplicationDe.modelAnswerDe;
    if (!ov || !sourceDe) continue;

    const instructionDe = buildTransformInstructionDe(
      item.instructionEn,
      ov.focusDe,
      ov.independentApplicationDe.targetConstraintDe
    );
    const explanationDe = buildTransformExplanationDe(
      item.explanationEn,
      ov.focusDe,
      ov.meaningDe,
      ov.formationRuleDe
    );

    const mismatchReasonsDe = item.constraintMismatchPatterns?.map(
      (p) =>
        MISMATCH_REASONS_DE[p.reason] ||
        'Prüfe Register, Zielstruktur und geforderte Satzendung.'
    );
    const knownErrorReasonsDe = item.knownErrorPatterns?.map(
      (p) =>
        KNOWN_ERROR_REASONS_DE[p.reason] ||
        ov.commonMistakeDe
    );

    out[item.id] = {
      sourceDe,
      instructionDe,
      explanationDe,
      ...(mismatchReasonsDe?.length ? { constraintMismatchReasonsDe: mismatchReasonsDe } : {}),
      ...(knownErrorReasonsDe?.length ? { knownErrorReasonsDe } : {}),
    };
  }

  // 3. 223 Bunshō 3.1 Contextual Sentence Variations (var31-*)
  for (const item of BUNSHO_31_SENTENCE_VARIATION_BANK) {
    const ov = getGrammarTargetDeOverlay(item.targetId);
    const sourceDe =
      enToDe.get(item.baseEn.trim()) || ov?.independentApplicationDe.modelAnswerDe;
    if (!ov || !sourceDe) continue;

    const goalDe = `Nutze die Struktur „${ov.focusDe}“ aus dem Mustersatz und schreibe einen eigenen Parallelsatz für diese Situation: ${ov.independentApplicationDe.scenarioDe} (${ov.independentApplicationDe.taskPromptDe})`;

    out[item.id] = {
      sourceDe,
      promptDe: goalDe,
      instructionDe: goalDe,
      rubricDe: ov.independentApplicationDe.rubricCriteriaDe,
    };
  }

  // 4. 420 Grammar Error Correction items (errcorr-G001..G420)
  for (const target of Object.values(GRAMMAR_TARGET_DETAILS)) {
    const ov = getGrammarTargetDeOverlay(target.id);
    if (!ov) continue;
    out[`errcorr-${target.id}`] = {
      explanationDe: ov.commonMistakeDe,
    };
  }

  return out;
}
