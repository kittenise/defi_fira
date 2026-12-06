import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildStandaloneHtml,
  calculateReviewCompletion,
  checkDrillAnswer,
  filterDiarySentences,
  filterDrillsByCategory,
  normalizeAnswer,
} from './workbookLogic';
import { DIARY_SENTENCES, DRILL_ITEMS } from '../data/grammarData';

test('calculateReviewCompletion computes counts and percentages accurately', () => {
  assert.deepEqual(calculateReviewCompletion({}), { completed: 0, total: 5, percent: 0 });
  assert.deepEqual(calculateReviewCompletion({ 'rev-d1': true, 'rev-d7': true }), {
    completed: 2,
    total: 5,
    percent: 40,
  });
  assert.deepEqual(
    calculateReviewCompletion({
      'rev-d1': true,
      'rev-d3': true,
      'rev-d7': true,
      'rev-d14': true,
      'rev-d30': true,
    }),
    { completed: 5, total: 5, percent: 100 },
  );
});

test('filterDrillsByCategory filters correctly', () => {
  assert.equal(filterDrillsByCategory(DRILL_ITEMS, 'all').length, 22);
  assert.equal(filterDrillsByCategory(DRILL_ITEMS, 'verbs-prepositions').length, 8);
  assert.equal(filterDrillsByCategory(DRILL_ITEMS, 'cod-coi-noun').length, 8);
  assert.equal(filterDrillsByCategory(DRILL_ITEMS, 'advanced-structures').length, 6);
});

test('filterDiarySentences finds relevant sentences by mistake or rule', () => {
  assert.equal(filterDiarySentences(DIARY_SENTENCES, '').length, 11);
  const chercherMatches = filterDiarySentences(DIARY_SENTENCES, 'chercher');
  assert.ok(chercherMatches.some((s) => s.num === 8));
  assert.ok(chercherMatches.some((s) => s.num === 9));
});

test('normalizeAnswer and checkDrillAnswer handle curly quotes, punctuation, and separators', () => {
  assert.equal(normalizeAnswer("  J’écris ! "), "j'écris");
  assert.equal(checkDrillAnswer("écris, pendant", "écris · pendant"), true);
  assert.equal(checkDrillAnswer("écris / pendant", "écris · pendant"), true);
  assert.equal(checkDrillAnswer("  La liste d’objectifs est longue. ", "La liste d'objectifs est longue."), true);
  assert.equal(checkDrillAnswer("pour", "depuis"), false);
});

test('buildStandaloneHtml produces a valid 11-page standalone HTML file with embedded CSS and beach palette', () => {
  const html = buildStandaloneHtml();
  assert.ok(html.startsWith('<!doctype html>'));
  assert.ok(html.includes('<style>'));
  assert.ok(html.includes('@media print'));
  assert.ok(html.includes('@page'));
  assert.ok(html.includes('Sunday, 6 December 2026'));
  assert.ok(html.includes('PAGE 1 / 11'));
  assert.ok(html.includes('PAGE 11 / 11'));
  // Beach and summer color palette tokens present
  assert.ok(html.includes('#FFE4B9'));
  assert.ok(html.includes('#4ABBBD'));
  assert.ok(html.includes('#1E80A0'));
  assert.ok(html.includes('#F1A805'));
  // Contains all key grammar modules requested by user
  assert.ok(html.includes('COD vs COI'));
  assert.ok(html.includes('NOUN + DE + NOUN'));
  assert.ok(html.includes('SUBJUNCTIVE'));
  assert.ok(html.includes('GÉRONDIF'));
  assert.ok(html.includes('avec les mots que je comprends déjà'));
});
