import type { DifficultyTier, LevelId, SentenceRegister } from '../types/curriculum';
import type { RawSentenceSeed } from './units';

export type Bunsho23SentenceTuple = [
  unitId: string,
  level: LevelId,
  annotatedJapanese: string,
  english: string,
  korean: string,
  difficulty: DifficultyTier,
  register: SentenceRegister,
  topic: string,
  situation: string,
  grammarTags: string[],
  grammarTargetIds: string[],
  vocabTags: string[],
  koreanNote?: string,
];

/**
 * Deterministic expansion helper for Bunshō 2.3 persistent sentence batches.
 * Assigns stable, collision-free canonical IDs (`${unitId}-b23-01`, etc.) per unit.
 */
export function expandBunsho23Sentences(rows: Bunsho23SentenceTuple[]): RawSentenceSeed[] {
  const unitCounter: Record<string, number> = {};
  return rows.map(
    ([
      unitId,
      level,
      annotatedJapanese,
      english,
      korean,
      difficulty,
      register,
      topic,
      situation,
      grammarTags,
      grammarTargetIds,
      vocabTags,
      koreanNote,
    ]) => {
      const n = (unitCounter[unitId] = (unitCounter[unitId] || 0) + 1);
      return {
        id: `${unitId}-b23-${String(n).padStart(2, '0')}`,
        unitId,
        level,
        annotatedJapanese,
        english,
        korean,
        difficulty,
        register,
        topic,
        situation,
        grammarTags,
        grammarTargetIds,
        vocabTags,
        koreanNote,
        isAnchor: n <= 2,
        editorialStatus: 'ai_assisted_linguistic_check',
        provenance: 'bunsho_23_authored',
      };
    }
  );
}
