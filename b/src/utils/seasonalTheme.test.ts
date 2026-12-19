import test from 'node:test';
import assert from 'node:assert/strict';
import {
  SEASONAL_THEME_IDS,
  SEASONAL_THEME_OPTIONS,
  applyRootSeasonalTheme,
  getSeasonalThemeOption,
  isSeasonalTheme,
  normalizeSeasonalTheme,
} from './seasonalTheme';
import { createInitialAppState, validateAndNormalizeStateObject } from './storage';

test('seasonalTheme: normalizes all four atmospheres and safely falls back to classic', () => {
  assert.deepEqual(SEASONAL_THEME_IDS, ['classic', 'sakura', 'momiji', 'yuki']);
  for (const id of SEASONAL_THEME_IDS) {
    assert.equal(isSeasonalTheme(id), true);
    assert.equal(normalizeSeasonalTheme(id), id);
  }
  assert.equal(isSeasonalTheme('summer'), false);
  assert.equal(isSeasonalTheme(undefined), false);
  assert.equal(normalizeSeasonalTheme('invalid'), 'classic');
  assert.equal(normalizeSeasonalTheme(null), 'classic');
  assert.equal(normalizeSeasonalTheme(undefined), 'classic');
});

test('seasonalTheme: applyRootSeasonalTheme updates root data-season attribute accurately', () => {
  const attrs = new Map<string, string>();
  const mockRoot = {
    setAttribute(name: string, value: string) {
      attrs.set(name, value);
    },
  };

  for (const season of SEASONAL_THEME_IDS) {
    const applied = applyRootSeasonalTheme(mockRoot, season);
    assert.equal(applied, season);
    assert.equal(attrs.get('data-season'), season);
  }

  const fallback = applyRootSeasonalTheme(mockRoot, 'unknown-season');
  assert.equal(fallback, 'classic');
  assert.equal(attrs.get('data-season'), 'classic');

  assert.equal(applyRootSeasonalTheme(null, 'yuki'), 'yuki');
});

test('seasonalTheme: options provide complete bilingual metadata and preserve storage round-trip', () => {
  assert.equal(SEASONAL_THEME_OPTIONS.length, 4);
  const seenIds = new Set<string>();
  for (const opt of SEASONAL_THEME_OPTIONS) {
    assert.ok(!seenIds.has(opt.id));
    seenIds.add(opt.id);
    assert.ok(opt.kanji.trim().length > 0);
    assert.ok(opt.label.trim().length > 0);
    assert.ok(opt.labelKo.trim().length > 0);
    assert.ok(opt.subLabel.trim().length > 0);
    assert.ok(opt.subLabelKo.trim().length > 0);
    assert.equal(getSeasonalThemeOption(opt.id).id, opt.id);
  }

  for (const season of SEASONAL_THEME_IDS) {
    const state = createInitialAppState();
    state.settings.seasonalTheme = season;
    const res = validateAndNormalizeStateObject(state);
    assert.equal(res.valid, true);
    assert.equal(res.state?.settings.seasonalTheme, season);
  }
});
