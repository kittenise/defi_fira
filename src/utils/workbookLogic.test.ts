import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildStandaloneHtml,
  calculateReviewCompletion,
  checkDrillAnswer,
  filterDiarySentences,
  filterDrillsByCategory,
  filterGlossaryEntries,
  filterRepositoryCustomEntries,
  normalizeAnswer,
} from './workbookLogic';
import {
  ALL_GLOSSARY_NOUNS,
  ALL_GLOSSARY_OTHER,
  GLOSSARY_NOUNS,
  GLOSSARY_OTHER,
  YSL_GLOSSARY_NOUNS,
  YSL_GLOSSARY_OTHER,
} from '../data/glossaryData';
import { DIARY_SENTENCES, DRILL_ITEMS } from '../data/grammarData';
import {
  YSL_BIO_TENSE_EXAMPLES,
  YSL_DEEP2_EXAMPLES,
  YSL_DRILL_ITEMS,
  YSL_ERROR_HUNT_ITEMS,
  YSL_SENTENCES,
} from '../data/yslRepositoryData';
import { CustomDiaryEntry } from '../types/grammar';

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

test('filterDrillsByCategory filters Session 1 and Session 2 YSL drills correctly', () => {
  assert.equal(filterDrillsByCategory(DRILL_ITEMS, 'all').length, 22);
  assert.equal(filterDrillsByCategory(DRILL_ITEMS, 'verbs-prepositions').length, 8);
  assert.equal(filterDrillsByCategory(DRILL_ITEMS, 'cod-coi-noun').length, 8);
  assert.equal(filterDrillsByCategory(DRILL_ITEMS, 'advanced-structures').length, 6);

  assert.equal(YSL_BIO_TENSE_EXAMPLES.length, 6);
  assert.equal(YSL_DEEP2_EXAMPLES.length, 6);
  assert.equal(YSL_ERROR_HUNT_ITEMS.length, 4);
  assert.equal(filterDrillsByCategory(YSL_DRILL_ITEMS, 'all').length, 18);
  assert.equal(filterDrillsByCategory(YSL_DRILL_ITEMS, 'tenses-no-ing').length, 6);
  assert.equal(filterDrillsByCategory(YSL_DRILL_ITEMS, 'que-si-sounds').length, 6);
  assert.equal(filterDrillsByCategory(YSL_DRILL_ITEMS, 'preps-traps').length, 6);
});

test('filterDiarySentences finds relevant sentences in Entry #1 and Entry #2 YSL', () => {
  assert.equal(filterDiarySentences(DIARY_SENTENCES, '').length, 11);
  const chercherMatches = filterDiarySentences(DIARY_SENTENCES, 'chercher');
  assert.ok(chercherMatches.some((s) => s.num === 8));
  assert.ok(chercherMatches.some((s) => s.num === 9));

  assert.equal(filterDiarySentences(YSL_SENTENCES, '').length, 11);
  const yslVideoMatches = filterDiarySentences(YSL_SENTENCES, 'vidéo');
  assert.ok(yslVideoMatches.some((s) => s.num === 1));
  assert.ok(yslVideoMatches.some((s) => s.num === 2));
});

test('filterGlossaryEntries filters by category, session, and query across all 116 entries', () => {
  assert.equal(GLOSSARY_NOUNS.length, 35);
  assert.equal(GLOSSARY_OTHER.length, 40);
  assert.equal(YSL_GLOSSARY_NOUNS.length, 19);
  assert.equal(YSL_GLOSSARY_OTHER.length, 22);
  assert.equal(ALL_GLOSSARY_NOUNS.length + ALL_GLOSSARY_OTHER.length, 116);

  assert.equal(filterGlossaryEntries(GLOSSARY_NOUNS, 'all', '').length, 35);
  assert.equal(filterGlossaryEntries(GLOSSARY_NOUNS, 'noun-m', '').length, 16);
  assert.equal(filterGlossaryEntries(GLOSSARY_NOUNS, 'noun-f', '').length, 19);
  assert.equal(filterGlossaryEntries(GLOSSARY_OTHER, 'verb', '').length, 19);
  assert.equal(filterGlossaryEntries(GLOSSARY_OTHER, 'adj-adv-expr', '').length, 21);

  assert.equal(filterGlossaryEntries(ALL_GLOSSARY_NOUNS, 'all', '', 'S2').length, 19);
  assert.equal(filterGlossaryEntries(ALL_GLOSSARY_OTHER, 'all', '', 'S2').length, 22);
  assert.equal(filterGlossaryEntries(YSL_GLOSSARY_NOUNS, 'all', '', 'S1').length, 0);

  const fluencyMatches = filterGlossaryEntries([...ALL_GLOSSARY_NOUNS, ...ALL_GLOSSARY_OTHER], 'all', 'fluency');
  assert.ok(fluencyMatches.some((e) => e.word.includes("l'aisance")));
  assert.ok(fluencyMatches.some((e) => e.word.includes('couramment')));

  const yslMatches = filterGlossaryEntries([...ALL_GLOSSARY_NOUNS, ...ALL_GLOSSARY_OTHER], 'verb', 'remporter', 'S2');
  assert.equal(yslMatches.length, 1);
  assert.ok(yslMatches[0].word.includes('remporter'));

  const ruleMatches = filterGlossaryEntries(GLOSSARY_NOUNS, 'noun-f', 'ruler');
  assert.equal(ruleMatches.length, 1);
  assert.ok(ruleMatches[0].word.includes('la règle'));
});

test('filterRepositoryCustomEntries matches topic, session, or corrected text', () => {
  const sampleEntries: CustomDiaryEntry[] = [
    {
      id: 'custom-1',
      entryNumber: 3,
      dateLabel: 'Mon, 7 Dec 2026',
      sessionLabel: 'Session 3',
      topicTitle: 'Podcast sur Coco Chanel',
      focusTag: 'Passé composé',
      draftText: "J'ai écouté à un podcast.",
      correctedText: "J'ai écouté un podcast.",
      explanationNotes: 'écouter takes direct COD (no à).',
      createdAt: '2026-12-07T09:00:00.000Z',
    },
  ];
  assert.equal(filterRepositoryCustomEntries(sampleEntries, '').length, 1);
  assert.equal(filterRepositoryCustomEntries(sampleEntries, 'Chanel').length, 1);
  assert.equal(filterRepositoryCustomEntries(sampleEntries, 'direct COD').length, 1);
  assert.equal(filterRepositoryCustomEntries(sampleEntries, 'introuvable').length, 0);
});

test('normalizeAnswer and checkDrillAnswer handle curly quotes, punctuation, and separators', () => {
  assert.equal(normalizeAnswer("  J’écris ! "), "j'écris");
  assert.equal(checkDrillAnswer("écris, pendant", "écris · pendant"), true);
  assert.equal(checkDrillAnswer("écris / pendant", "écris · pendant"), true);
  assert.equal(checkDrillAnswer("  La liste d’objectifs est longue. ", "La liste d'objectifs est longue."), true);
  assert.equal(checkDrillAnswer("pour", "depuis"), false);
});

test('buildStandaloneHtml produces a valid 22-page repository HTML and appends custom entries cleanly', () => {
  const html = buildStandaloneHtml();
  assert.ok(html.startsWith('<!doctype html>'));
  assert.ok(html.includes('<style>'));
  assert.ok(html.includes('@media print'));
  assert.ok(html.includes('@page'));
  assert.ok(html.includes('Sunday, 6 December 2026'));
  assert.ok(html.includes('PAGE 1 / 22'));
  assert.ok(html.includes('PAGE 12 / 22'));
  assert.ok(html.includes('PAGE 16 / 22'));
  assert.ok(html.includes('PAGE 17 / 22'));
  assert.ok(html.includes('PAGE 21 / 22'));
  assert.ok(html.includes('PAGE 22 / 22'));
  // Beach and summer color palette tokens present
  assert.ok(html.includes('#FFE4B9'));
  assert.ok(html.includes('#4ABBBD'));
  assert.ok(html.includes('#1E80A0'));
  assert.ok(html.includes('#F1A805'));
  // Entry #1 + Core grammar + Glossary checks
  assert.ok(html.includes('COD vs COI'));
  assert.ok(html.includes('NOUN + DE + NOUN'));
  assert.ok(html.includes('SUBJUNCTIVE'));
  assert.ok(html.includes('GÉRONDIF'));
  assert.ok(html.includes('avec les mots que je comprends déjà'));
  assert.ok(html.includes('le défi (un défi)'));
  assert.ok(html.includes('la production (une production)'));
  assert.ok(html.includes('couramment'));
  // Entry #2 YSL + Deep Dives + Page 16 YSL Drills + YSL Glossary checks
  assert.ok(html.includes('YVES SAINT LAURENT'));
  assert.ok(html.includes("s'il"));
  assert.ok(html.includes('avait'));
  assert.ok(html.includes('au Maroc'));
  assert.ok(html.includes("c'est un génie"));
  assert.ok(html.includes('YSL PRACTICE DRILLS, ERROR-HUNT'));
  assert.ok(html.includes('Worked Grammar Contrasts'));
  assert.ok(html.includes('Session 1 → Session 2 Progress Check'));
  assert.ok(html.includes('en regardant'));
  assert.ok(html.includes('aisé / aisée'));
  assert.ok(html.includes('tirer sa révérence'));
  assert.ok(html.includes('prêt-à-porter'));

  // With custom entry
  const customHtml = buildStandaloneHtml([
    {
      id: 'custom-3',
      entryNumber: 3,
      dateLabel: 'Mon, 7 Dec 2026',
      sessionLabel: 'Session 3',
      topicTitle: 'Ma journée au café',
      focusTag: 'Articles',
      draftText: "J'ai bu un café <avec> lait.",
      correctedText: "J'ai bu un café au lait.",
      explanationNotes: 'Use au (= à + le) for café au lait.',
      createdAt: '2026-12-07T10:00:00.000Z',
    },
  ]);
  assert.ok(customHtml.includes('PAGE 1 / 23'));
  assert.ok(customHtml.includes('PAGE 17 / 23'));
  assert.ok(customHtml.includes('PAGE 23 / 23'));
  assert.ok(customHtml.includes('MA JOURNÉE AU CAFÉ'));
  assert.ok(customHtml.includes('&lt;avec&gt;'));
});
