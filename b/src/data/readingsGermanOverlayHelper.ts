import { READING_ACADEMY_PASSAGES, type ReadingPassage } from './readings';
import { localizeReadingGrammarHighlight } from './readingQuizzesKoreanOverlay';
import { READING_PRODUCTION_BANK } from './readingProductionBank';
import { UNIT_DIALOGUES_GERMAN_OVERLAY } from './dialoguesGermanOverlay';
import {
  registerReadingBlockDeOverlays,
  registerReadingMetaDeOverlays,
  registerReadingProductionDeOverlays,
  registerReadingQuizDeOverlays,
  type ReadingMetaGermanOverlay,
  type ReadingProductionGermanOverlay,
  type ReadingQuestionGermanOverlay,
} from '../utils/localePacks';

export type CompactReadingQuestionDeTuple = [
  questionDe: string,
  optionsDe: string[],
  explanationDe: string,
];

export type CompactReadingDeTuple = [
  readingId: string,
  titleDe: string,
  settingDe: string,
  blocksDe: string[],
  questionsDe: CompactReadingQuestionDeTuple[],
];

const REGISTER_LABEL_DE: Record<string, string> = {
  polite: 'höfliches Register (です/ます)',
  casual: 'vertrautes Register (Schlichtform)',
  plain: 'schlichtes/sachliches Register (だ・である)',
  formal: 'formelles Register (Schrift-/Geschäftssprache)',
  keigo: 'gehobenes Höflichkeitsregister (Keigo)',
  literary: 'literarisches Register',
};

const CUSTOM_READING_PRODUCTION_MODEL_DE: Record<string, string> = {
  'read-b12-b24-05':
    'Unterwegs verletzte ich mir das Handgelenk und hätte die Serie beinahe aufgegeben, doch beim Durchsehen der am Fluss gesammelten Skizzen beschloss ich, sie bis zum Ende zu schnitzen. Nachdem ich nun in zehn Jahren alle zwölf Drucke vollendet habe, empfinde ich Erfüllung und ein wenig Wehmut – und doch schwebt mir bereits ein neues Motiv vor Augen.',
  'read-b22-03':
    'Bei der Ausarbeitung eines neuen Plans zur Regionalbelebung werden die wahren Probleme vor Ort erst sichtbar, wenn man selbst durch das Gebiet geht und unmittelbar auf die Stimmen der Bewohner hört. Nachdem ich die Verantwortung für dieses Vorhaben übernommen habe, möchte ich gemeinsam mit den zuständigen Abteilungen ohne Blick auf kurzfristige Kennzahlen ein Fundament für die kommenden zehn Jahre schaffen.',
  'read-c11-01':
    'Auch wenn der Frühlingsbeginn im Kalender bereits vorüber ist, sind Morgen mit kaltem Fallwind vom Berg Hiei noch so eisig, dass die Fingerspitzen klamm werden. Dennoch wirkt selbst die straffe Winterluft leise vom Frühling berührt, sobald sich neben der weißen Tempelmauer rote Pflaumenknospen öffnen. Diese stille Präsenz inmitten der Kälte vermag die Schritte eiliger Passanten unweigerlich innezuhalten.',
  'read-c11-03':
    'Bei nagelfreien Holzverbindungen ist nicht die geringste Abweichung erlaubt – selbst an Fugen, die nach der Fertigstellung unsichtbar bleiben. Selbst ein erfahrener Tempelzimmermann kann kein Jahrhundertbauwerk fügen, wenn er Faserverlauf und Feuchtigkeit des Holzes falsch einschätzt. Stößt man bei Restaurierungen auf jahrhundertealte Tuscheinschriften, empfindet man unwillkürlich tiefe Ehrfurcht vor den Vorgängern, die unsichtbarer Arbeit höchste Sorgfalt widmeten.',
};

function buildModelAnswerDe(
  passage: ReadingPassage,
  blocksDe: string[],
  modelAnswerEn: string
): string {
  if (CUSTOM_READING_PRODUCTION_MODEL_DE[passage.id]) {
    return CUSTOM_READING_PRODUCTION_MODEL_DE[passage.id];
  }

  let out = modelAnswerEn;

  // Replace every matched canonical English block verbatim with its authored German translation
  // Sort longest first to avoid partial substring collisions
  const pairs = passage.blocks
    .map((b, idx) => ({ en: b.english, de: blocksDe[idx] || '' }))
    .filter((p) => p.en && p.de)
    .sort((a, b) => b.en.length - a.en.length);

  for (const { en, de } of pairs) {
    if (out.includes(en)) {
      out = out.split(en).join(de);
    }
  }

  // Translate the 15 fixed Bunshō 3.1 writing-model connective wrappers into idiomatic German
  const wrapperReplacements: Array<[string, string]> = [
    [
      'I see! ',
      'Ach so! ',
    ],
    [
      ' Let us talk more from now on.',
      ' Lassen Sie uns künftig gern öfter miteinander sprechen.',
    ],
    [
      ' I look forward to getting along with you.',
      ' Ich freue mich auf ein gutes Miteinander.',
    ],
    [
      ' Next time I have free time, I would really like to try it out.',
      ' Wenn ich das nächste Mal freie Zeit habe, möchte ich das unbedingt ausprobieren.',
    ],
    [
      ' It was especially memorable how an everyday moment brought a meaningful realization.',
      ' Besonders eindrucksvoll war, wie ein alltäglicher Augenblick eine wichtige Erkenntnis brachte.',
    ],
    [
      'Understood. ',
      'Verstanden. ',
    ],
    [
      ' In that case, let us move forward with that plan.',
      ' Dann lassen Sie uns nach diesem Plan vorgehen.',
    ],
    [
      'Thank you for the update. ',
      'Vielen Dank für die Mitteilung. ',
    ],
    [
      ' After carefully confirming the details, I will prepare everything needed in advance.',
      ' Nach sorgfältiger Prüfung der Einzelheiten bereite ich alles Erforderliche im Voraus vor.',
    ],
    [
      ' The key point developed in the passage is clear: ',
      ' Der im Text herausgearbeitete Kernpunkt ist eindeutig: ',
    ],
    [
      ' Consequently, ',
      ' Folglich gilt: ',
    ],
    [
      ' Furthermore, ',
      ' Darüber hinaus gilt: ',
    ],
    [
      ' Through these layered observations, the passage builds toward its resonant closing realization.',
      ' Durch diese vielschichtigen Beobachtungen führt der Text zu seiner nachhaltigen Schlusserkenntnis.',
    ],
    [
      ' I agree with this direction, yet flexible implementation mindful of local differences remains essential.',
      ' Ich stimme dieser Richtung zu, doch bleibt eine flexible Umsetzung unter Berücksichtigung regionaler Unterschiede unerlässlich.',
    ],
    [
      ' Guided by this policy, we will coordinate promptly with all relevant teams.',
      ' Gemäß dieser Leitlinie stimmen wir uns umgehend mit allen beteiligten Teams ab.',
    ],
    [
      ' While this argument is compelling, securing long-term effectiveness requires continuous verification and institutional backing.',
      ' Zwar ist diese Argumentation überzeugend, doch erfordert eine langfristige Wirksamkeit fortlaufende Überprüfung und institutionelle Absicherung.',
    ],
  ];

  for (const [enFrag, deFrag] of wrapperReplacements) {
    if (out.includes(enFrag)) {
      out = out.split(enFrag).join(deFrag);
    }
  }

  return out;
}

function buildReadingProductionDe(
  passage: ReadingPassage,
  titleDe: string,
  settingDe: string,
  blocksDe: string[],
  questionsDe: CompactReadingQuestionDeTuple[]
): ReadingProductionGermanOverlay | null {
  const rp = READING_PRODUCTION_BANK[passage.id];
  if (!rp) return null;

  const firstQ = passage.questions[0];
  const firstQDe = questionsDe[0];
  const detailDe =
    firstQ && firstQDe
      ? firstQDe[1][firstQ.correctIndex] || firstQDe[1][0] || titleDe
      : titleDe;

  const highlights = passage.grammarHighlights
    .map((h) => localizeReadingGrammarHighlight(h, 'de'))
    .join(' / ');
  const regDe = REGISTER_LABEL_DE[passage.register] || 'passendes Register';
  const modelAnswerDe = buildModelAnswerDe(passage, blocksDe, rp.modelAnswerEn);

  switch (rp.taskKind) {
    case 'dialogue_continuation': {
      const isA1 = passage.level === 'A1.1' || passage.level === 'A1.2';
      return {
        promptDe: `Schreibe zu „${titleDe}“ (${settingDe}) eine 1–2 Sätze lange höfliche japanische Anschlussreaktion, die das Gesagte aufgreift und das Gespräch natürlich fortführt.`,
        constraintsDe: isA1
          ? `Verwende höfliches です/ます-Japanisch passend zu ${passage.level}. Greife das konkrete Detail aus dem Gespräch auf (${detailDe}).`
          : `Verwende ein stimmiges ${regDe} (${passage.level}) und greife das konkrete Detail aus dem Gespräch auf (${detailDe}).`,
        modelAnswerDe,
        rubricCriteriaDe: [
          `Greift die Situation der Gesprächspartner in „${titleDe}“ treffend auf (${detailDe})`,
          `Verwendet natürliche ${passage.level}-Gesprächsformen (${highlights || regDe})`,
          'Fügt eine klare, situationsgerechte Anschlussbemerkung oder Bestätigung hinzu',
        ],
      };
    }

    case 'short_factual':
      return {
        promptDe: `Schreibe auf Grundlage des Textes „${titleDe}“ (${settingDe}) 2 kurze höfliche japanische Sätze, die die wichtigste praktische Information wiedergeben und nennen, was du dort gern tun oder prüfen möchtest.`,
        constraintsDe: `Halte die Sätze klar und höflich (${passage.level}). Nutze passende Strukturen wie ${highlights || regDe}.`,
        modelAnswerDe,
        rubricCriteriaDe: [
          `Gibt eine konkrete Tatsache aus „${titleDe}“ genau wieder (z. B. ${detailDe})`,
          'Fügt einen passenden persönlichen Plan oder eine Reaktion auf höflichem Japanisch hinzu',
          `Verwendet korrekte Partikeln und ${passage.level}-Grammatik (${highlights || regDe})`,
        ],
      };

    case 'personal_response':
    case 'retelling':
      return {
        promptDe: `Erkläre zu „${titleDe}“ (${settingDe}) in 2 japanischen Sätzen, was die schreibende Person erlebt hat, und ergänze eine kurze persönliche Einordnung oder Erkenntnis.`,
        constraintsDe: `Schreibe 2 zusammenhängende ${passage.level}-Sätze in durchgängig stimmigem Register (${regDe}) mit Mustern wie ${highlights || regDe}.`,
        modelAnswerDe,
        rubricCriteriaDe: [
          `Gibt die konkrete Situation aus „${titleDe}“ genau wieder (${detailDe})`,
          'Enthält eine fundierte persönliche Erkenntnis mit Bezug auf den Schluss des Textes',
          `Nutzt treffende ${passage.level}-Verknüpfungen und ein einheitliches Register (${highlights || regDe})`,
        ],
      };

    case 'practical_reply':
      return {
        promptDe: `Stell dir vor, du hast „${titleDe}“ (${settingDe}) gerade erhalten oder gelesen. Schreibe eine praktische japanische Antwort in 2 Sätzen, die den Kernpunkt bestätigt (${detailDe}) und deinen nächsten Schritt nennt.`,
        constraintsDe: `Verwende ein angemessenes höfliches oder berufliches Register (${regDe}). Integriere ${highlights || regDe}.`,
        modelAnswerDe,
        rubricCriteriaDe: [
          `Beginnt mit einer passenden Bestätigung zu „${titleDe}“`,
          `Geht unmittelbar auf den praktischen Kernpunkt ein (${detailDe})`,
          `Benennt einen konkreten nächsten Schritt in stimmigem Register (${highlights || regDe})`,
        ],
      };

    case 'comparison':
    case 'summary':
    case 'explanation':
      return {
        promptDe: `Fasse den Hauptpunkt von „${titleDe}“ in 2 klaren japanischen Sätzen zusammen und hebe sowohl die Ausgangslage als auch den im Text erläuterten Grund bzw. das Ergebnis hervor (${detailDe}).`,
        constraintsDe: `Verwende verknüpfte ${passage.level}-Teilsätze (${highlights || regDe}) und vermeide wortwörtliches Abschreiben des gesamten Textes.`,
        modelAnswerDe,
        rubricCriteriaDe: [
          `Erfasst das zentrale Thema von „${titleDe}“ präzise`,
          `Verbindet das stützende Detail (${detailDe}) schlüssig mit dem Ergebnis des Textes`,
          `Setzt ${passage.level}-Verknüpfungsmittel sauber ein (${highlights || regDe})`,
        ],
      };

    case 'paraphrase':
    case 'synthesis':
      return {
        promptDe: `Verdichte die Kernszene bzw. zentrale Einsicht von „${titleDe}“ (${settingDe}) in 2–3 japanischen Sätzen und verbinde das Anfangsbild mit der Schlusserkenntnis (${detailDe}).`,
        constraintsDe: `Wahre ein durchgängiges ${regDe} und wende ${highlights || regDe} an.`,
        modelAnswerDe,
        rubricCriteriaDe: [
          `Verknüpft die Ausgangssituation von „${titleDe}“ mit der abschließenden Einsicht`,
          `Greift ein konkretes Textdetail auf (${detailDe})`,
          `Nutzt kohärente ${passage.level}-Syntax und einheitliches Register (${highlights || regDe})`,
        ],
      };

    case 'stance':
      return {
        promptDe: `Erläutere zu „${titleDe}“ das im Text dargestellte Dilemma (${detailDe}) und formuliere in 2–3 japanischen Sätzen deine eigene abgewogene Position unter Einbeziehung eines konkreten Zielkonflikts aus dem Text.`,
        constraintsDe: `Verwende durchgängigen analytischen ${passage.level}-Stil (だ・である oder 敬体) und integriere Zielmuster wie ${highlights || regDe}.`,
        modelAnswerDe,
        rubricCriteriaDe: [
          `Paraphrasiert die Kernfrage von „${titleDe}“ genau`,
          `Stützt sich auf konkrete Textbelege (${detailDe}) statt auf Allgemeinplätze`,
          `Formuliert eine differenzierte eigene Stellungnahme mit ${passage.level}-Konnektoren (${highlights || regDe})`,
        ],
      };

    case 'formal_reformulation':
      return {
        promptDe: `Reagiere formell auf Japanisch auf „${titleDe}“ (${settingDe}): Fasse den erforderlichen Handlungs- oder Politikpunkt zusammen (${detailDe}) und formuliere in 2 Sätzen eine sachliche berufliche Zusage.`,
        constraintsDe: `Verwende durchgängig formelles Geschäfts- oder Fachregister (${passage.level}) mit passendem Keigo oder Diskursrahmen (${highlights || regDe}).`,
        modelAnswerDe,
        rubricCriteriaDe: [
          `Erfasst das zentrale fachliche bzw. politische Anliegen in „${titleDe}“ präzise (${detailDe})`,
          'Sichert einen klaren, realistischen nächsten Schritt zu',
          `Hält durchgängig das formelle ${passage.level}-Register bzw. Keigo ein (${highlights || regDe})`,
        ],
      };

    case 'evidence_response':
    default:
      return {
        promptDe: `Verfasse eine beleggestützte ${passage.level}-Antwort auf Japanisch (2–3 Sätze) zu „${titleDe}“: Fasse die These des Textes zusammen, beziehe dich auf den konkreten Beleg („${detailDe}“) und bewerte eine weiterreichende Implikation oder Einschränkung.`,
        constraintsDe: `Wahre durchgängig formelles akademisch-publizistisches Japanisch (だ・である) und nutze fortgeschrittene Diskursgrammatik (${highlights || regDe}).`,
        modelAnswerDe,
        rubricCriteriaDe: [
          `Fasst die These von „${titleDe}“ präzise auf gehobenem Japanisch zusammen`,
          `Integriert den konkreten Textbeleg (${detailDe})`,
          `Ergänzt eine nuancierte ${passage.level}-Einschränkung oder Implikation mit ${highlights || regDe}`,
        ],
      };
  }
}

const PASSAGE_BY_ID = new Map(READING_ACADEMY_PASSAGES.map((p) => [p.id, p]));

export function registerReadingDeBand(entries: CompactReadingDeTuple[]): void {
  const meta: Record<string, ReadingMetaGermanOverlay> = {};
  const blocks: Record<string, string> = {};
  const quizzes: Record<string, ReadingQuestionGermanOverlay> = {};
  const productions: Record<string, ReadingProductionGermanOverlay> = {};

  for (const [readingId, titleDe, settingDe, blocksDe, questionsDe] of entries) {
    const passage = PASSAGE_BY_ID.get(readingId);
    if (!passage) continue;

    meta[readingId] = { titleDe, settingDe };

    passage.blocks.forEach((b, idx) => {
      if (blocksDe[idx]) {
        blocks[`${readingId}:${b.id}`] = blocksDe[idx];
      }
    });

    passage.questions.forEach((q, idx) => {
      const qDe = questionsDe[idx];
      if (qDe) {
        quizzes[q.id] = {
          questionDe: qDe[0],
          optionsDe: qDe[1],
          explanationDe: qDe[2],
        };
      }
    });

    const prodDe = buildReadingProductionDe(passage, titleDe, settingDe, blocksDe, questionsDe);
    if (prodDe) {
      productions[readingId] = prodDe;
    }
  }

  registerReadingMetaDeOverlays(meta);
  registerReadingBlockDeOverlays(blocks);
  registerReadingQuizDeOverlays(quizzes);
  registerReadingProductionDeOverlays(productions);
}

/**
 * Registers the 20 legacy A1 unit dialogue passages (`a11-u01..a12-u10`) into the
 * Reading Academy German stores directly from `UNIT_DIALOGUES_GERMAN_OVERLAY`,
 * including their 20 passage-specific writing activities.
 */
export function registerLegacyA1DialoguesAsReadingsDe(): void {
  const entries: CompactReadingDeTuple[] = [];
  for (const [unitId, ov] of Object.entries(UNIT_DIALOGUES_GERMAN_OVERLAY)) {
    entries.push([
      unitId,
      ov.titleDe,
      ov.settingDe,
      ov.lineTranslationsDe,
      [[ov.questionDe, ov.optionsDe, ov.explanationDe]],
    ]);
  }
  registerReadingDeBand(entries);
}
