import type { CustomLexicalEntry, MemoryTarget, PersonalDeck } from '../types/learner';

export interface VocabularyImportCommit {
  deckId: string;
  canonicalIds: string[];
  customEntries: CustomLexicalEntry[];
  targets: MemoryTarget[];
}
export interface VocabularyImportResult {
  deck: PersonalDeck;
  customEntries: CustomLexicalEntry[];
  targets: MemoryTarget[];
  linkedCanonical: number;
  skipped: number;
}

/** Merge one import against the current repository state; never overwrite review targets. */
export function prepareVocabularyImport(input: VocabularyImportCommit, deck: PersonalDeck | undefined, existingCustom: CustomLexicalEntry[], existingTargets: MemoryTarget[]): VocabularyImportResult {
  if (!deck || deck.id !== input.deckId) throw Error('The selected personal deck is no longer available.');
  const forms = new Set(existingCustom.map(entry => entry.primaryForm));
  const ids = new Set(existingCustom.map(entry => entry.id));
  const members = new Set(deck.itemIds), accepted = new Set<string>();
  const customEntries: CustomLexicalEntry[] = [];
  let linkedCanonical = 0, skipped = 0;
  for (const id of input.canonicalIds) {
    if (!id || members.has(id)) { skipped++; continue; }
    members.add(id); accepted.add(id); linkedCanonical++;
  }
  for (const entry of input.customEntries) {
    if (!entry.primaryForm || forms.has(entry.primaryForm) || ids.has(entry.id)) { skipped++; continue; }
    forms.add(entry.primaryForm); ids.add(entry.id); members.add(entry.id); accepted.add(entry.id); customEntries.push(entry);
  }
  const targetIds = new Set(existingTargets.map(target => target.id));
  const targets = input.targets.filter(target => {
    if (!accepted.has(target.entityId) || targetIds.has(target.id)) return false;
    targetIds.add(target.id); return true;
  });
  return {deck:{...deck,itemIds:[...members],updatedAt:new Date().toISOString()},customEntries,targets,linkedCanonical,skipped};
}
