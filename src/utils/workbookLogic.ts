import {
  DIARY_SENTENCES,
  DRILL_ITEMS,
  RECURRING_PATTERNS,
  REVIEW_SCHEDULE,
  VERB_MATRIX,
  WORKBOOK_META,
} from '../data/grammarData';
import {
  ALL_GLOSSARY_NOUNS,
  ALL_GLOSSARY_OTHER,
  GLOSSARY_NOUNS,
  GLOSSARY_OTHER,
  YSL_GLOSSARY_NOUNS,
  YSL_GLOSSARY_OTHER,
} from '../data/glossaryData';
import {
  YSL_BIO_TENSE_EXAMPLES,
  YSL_BRACKET_FIXES,
  YSL_CLEAN_VERSION,
  YSL_DEEP2_EXAMPLES,
  YSL_DRILL_ITEMS,
  YSL_ERROR_HUNT_ITEMS,
  YSL_PAST_BIO_MODEL,
  YSL_PATTERNS,
  YSL_RETRY_STEMS,
  YSL_SENTENCES,
  YSL_TIMELINE_FACTS,
} from '../data/yslRepositoryData';
import {
  CustomDiaryEntry,
  DiarySentenceFix,
  DrillItem,
  GlossaryCategory,
  GlossaryEntry,
  GlossarySessionFilter,
} from '../types/grammar';

export function calculateReviewCompletion(
  checkedIds: Record<string, boolean>,
  total: number = REVIEW_SCHEDULE.length,
): { completed: number; total: number; percent: number } {
  const completed = REVIEW_SCHEDULE.filter((row) => Boolean(checkedIds[row.id])).length;
  const safeTotal = Math.max(total, 1);
  return {
    completed,
    total,
    percent: Math.round((completed / safeTotal) * 100),
  };
}

export function filterDrillsByCategory<T extends { category: string }>(
  drills: T[],
  category: 'all' | T['category'],
): T[] {
  if (category === 'all') return drills;
  return drills.filter((item) => item.category === category);
}

export function filterDiarySentences(
  sentences: DiarySentenceFix[],
  query: string,
): DiarySentenceFix[] {
  const normalized = query.trim().toLowerCase();
  if (!normalized) return sentences;
  return sentences.filter(
    (s) =>
      s.original.toLowerCase().includes(normalized) ||
      s.corrected.toLowerCase().includes(normalized) ||
      s.meaning.toLowerCase().includes(normalized) ||
      s.keyFixes.some((fix) => fix.toLowerCase().includes(normalized)),
  );
}

export function filterGlossaryEntries(
  entries: GlossaryEntry[],
  category: GlossaryCategory,
  query: string,
  session: GlossarySessionFilter = 'all',
): GlossaryEntry[] {
  const normalized = query.trim().toLowerCase();
  return entries.filter((entry) => {
    const entrySession = entry.session ?? 'S1';
    if (session !== 'all' && entrySession !== session) {
      return false;
    }
    if (category !== 'all' && entry.category !== category) {
      return false;
    }
    if (!normalized) return true;
    return (
      entry.word.toLowerCase().includes(normalized) ||
      entry.meanings.toLowerCase().includes(normalized) ||
      entry.usageNote.toLowerCase().includes(normalized) ||
      entry.genderBadge.toLowerCase().includes(normalized) ||
      entry.sourceLabel.toLowerCase().includes(normalized)
    );
  });
}

export function filterRepositoryCustomEntries(
  entries: CustomDiaryEntry[],
  query: string,
): CustomDiaryEntry[] {
  const normalized = query.trim().toLowerCase();
  if (!normalized) return entries;
  return entries.filter(
    (e) =>
      e.topicTitle.toLowerCase().includes(normalized) ||
      e.dateLabel.toLowerCase().includes(normalized) ||
      e.sessionLabel.toLowerCase().includes(normalized) ||
      e.focusTag.toLowerCase().includes(normalized) ||
      e.draftText.toLowerCase().includes(normalized) ||
      e.correctedText.toLowerCase().includes(normalized) ||
      e.explanationNotes.toLowerCase().includes(normalized),
  );
}

export function normalizeAnswer(value: string): string {
  return value
    .trim()
    .toLowerCase()
    .replace(/[’‘]/g, "'")
    .replace(/\s+/g, ' ')
    .replace(/[.!?]+$/, '')
    .trim();
}

export function checkDrillAnswer(userInput: string, expectedAnswer: string): boolean {
  const userNorm = normalizeAnswer(userInput);
  if (!userNorm) return false;
  const expectedNorm = normalizeAnswer(expectedAnswer);
  if (userNorm === expectedNorm) return true;
  // Also accept comma/slash separated instead of middle dot
  const userCleaned = userNorm.replace(/\s*[,/·]\s*/g, ' · ');
  const expectedCleaned = expectedNorm.replace(/\s*[,/·]\s*/g, ' · ');
  return userCleaned === expectedCleaned;
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function buildStandaloneHtml(customEntries: CustomDiaryEntry[] = []): string {
  const totalPages = 22 + customEntries.length;
  const gPageStart = 17 + customEntries.length;

  const patternsHtml = RECURRING_PATTERNS.map(
    (p, idx) => `
      <tr class="row-tint-${idx + 1}">
        <td class="num-cell num-bg-${idx + 1}">${p.id}</td>
        <td><strong>${escapeHtml(p.title)}</strong></td>
        <td>
          <div class="wrong-line"><span class="mark-x">✗</span> ${escapeHtml(p.wrongExamples)}</div>
          <div class="right-line"><span class="mark-ok">✓</span> ${escapeHtml(p.rightExamples)}</div>
        </td>
        <td>${escapeHtml(p.ruleInOneLine)}</td>
        <td class="center-cell"><strong>${escapeHtml(p.pageRef)}</strong></td>
      </tr>`,
  ).join('\n');

  const reviewRowsHtml = REVIEW_SCHEDULE.map(
    (r) => `
      <tr>
        <td><strong>${escapeHtml(r.interval)}</strong></td>
        <td>${escapeHtml(r.dateLabel)}</td>
        <td class="center-cell checkbox-cell">☐</td>
        <td>${escapeHtml(r.focusTip)}</td>
        <td class="write-line-cell"></td>
      </tr>`,
  ).join('\n');

  const diaryRowsHtml = DIARY_SENTENCES.map(
    (s) => `
      <tr>
        <td class="center-cell"><strong>${s.num}</strong></td>
        <td>
          <div class="wrong-line"><span class="mark-x">✗</span> ${escapeHtml(s.original)}</div>
          <div class="meaning-line"><em>Meaning:</em> ${escapeHtml(s.meaning)}</div>
        </td>
        <td>
          <div class="right-line"><span class="mark-ok">✓</span> ${escapeHtml(s.corrected)}</div>
          <div class="fix-list">${s.keyFixes.map((k) => `<span>• ${escapeHtml(k)}</span>`).join(' ')}</div>
        </td>
        <td class="center-cell"><strong>${escapeHtml(s.pageRef)}</strong></td>
      </tr>`,
  ).join('\n');

  const verbRowsHtml = VERB_MATRIX.map(
    (v) => `
      <tr>
        <td><strong>${escapeHtml(v.verb)}</strong> <span class="muted">(${escapeHtml(v.meaning)})</span></td>
        <td class="je-col"><strong>${escapeHtml(v.je)}</strong></td>
        <td>${escapeHtml(v.tu)}</td>
        <td>${escapeHtml(v.il)}</td>
        <td>${escapeHtml(v.nous)}</td>
        <td>${escapeHtml(v.vous)}</td>
        <td>${escapeHtml(v.ils)}</td>
      </tr>`,
  ).join('\n');

  const drillsHtml = (cat: DrillItem['category']) =>
    DRILL_ITEMS.filter((d) => d.category === cat)
      .map(
        (d, i) => `
        <div class="drill-row">
          <div class="drill-q"><strong>${i + 1}.</strong> ${escapeHtml(d.prompt)}</div>
          <div class="drill-hint"><em>Tip:</em> ${escapeHtml(d.hint)}</div>
          <div class="drill-blank"></div>
        </div>`,
      )
      .join('\n');

  const answerKeyHtml = DRILL_ITEMS.map(
    (d, i) => `
      <div class="key-item">
        <strong>#${i + 1} (${escapeHtml(d.id.toUpperCase())}):</strong> <span class="mark-ok">✓</span> <strong>${escapeHtml(d.answer)}</strong> — ${escapeHtml(d.explanation)}
      </div>`,
  ).join('\n');

  const renderGlossaryRows = (items: GlossaryEntry[], badgeClass: string) =>
    items
      .map(
        (entry) => `
      <tr>
        <td><strong>${escapeHtml(entry.word)}</strong></td>
        <td class="center-cell"><span class="gender-tag ${badgeClass}">${escapeHtml(entry.genderBadge)}</span></td>
        <td>${escapeHtml(entry.meanings)}</td>
        <td><span class="src-tag">[${escapeHtml(entry.sourceLabel)}]</span> ${escapeHtml(entry.usageNote)}</td>
      </tr>`,
      )
      .join('\n');

  const glossaryMascRowsHtml = renderGlossaryRows(
    GLOSSARY_NOUNS.filter((n) => n.category === 'noun-m'),
    'gtag-m',
  );
  const glossaryFemRowsHtml = renderGlossaryRows(
    GLOSSARY_NOUNS.filter((n) => n.category === 'noun-f'),
    'gtag-f',
  );
  const glossaryVerbRowsHtml = renderGlossaryRows(
    GLOSSARY_OTHER.filter((e) => e.category === 'verb'),
    'gtag-v',
  );
  const glossaryOtherRowsHtml = renderGlossaryRows(
    GLOSSARY_OTHER.filter((e) => e.category === 'adj-adv-expr'),
    'gtag-o',
  );
  const yslGlossaryNounsHtml = renderGlossaryRows(YSL_GLOSSARY_NOUNS, 'gtag-m');
  const yslGlossaryOtherHtml = renderGlossaryRows(YSL_GLOSSARY_OTHER, 'gtag-o');

  const yslRowsHtml = YSL_SENTENCES.map(
    (s) => `
      <tr>
        <td class="center-cell"><strong>${s.num}</strong></td>
        <td>
          <div class="wrong-line"><span class="mark-x">✗</span> ${escapeHtml(s.original)}</div>
          <div class="meaning-line"><em>Meaning:</em> ${escapeHtml(s.meaning)}</div>
        </td>
        <td>
          <div class="right-line"><span class="mark-ok">✓</span> ${escapeHtml(s.corrected)}</div>
          <div class="fix-list">${s.keyFixes.map((k) => `<span>• ${escapeHtml(k)}</span>`).join(' ')}</div>
        </td>
        <td class="center-cell"><strong>${escapeHtml(s.pageRef)}</strong></td>
      </tr>`,
  ).join('\n');

  const yslPatternRowsHtml = YSL_PATTERNS.map(
    (p, idx) => `
      <tr class="row-tint-${(idx % 5) + 1}">
        <td class="center-cell"><strong>${p.id}</strong></td>
        <td><strong>${escapeHtml(p.title)}</strong></td>
        <td>
          <div class="wrong-line"><span class="mark-x">✗</span> ${escapeHtml(p.wrongExamples)}</div>
          <div class="right-line"><span class="mark-ok">✓</span> ${escapeHtml(p.rightExamples)}</div>
        </td>
        <td>${escapeHtml(p.ruleInOneLine)}</td>
      </tr>`,
  ).join('\n');

  const yslTimelineHtml = YSL_TIMELINE_FACTS.map(
    (r) => `
      <tr>
        <td class="center-cell"><strong>${escapeHtml(r.when)}</strong></td>
        <td>${escapeHtml(r.fact)}</td>
        <td class="right-line" style="margin-top:0;">${escapeHtml(r.model)}</td>
      </tr>`,
  ).join('\n');

  const yslBioExamplesHtml = YSL_BIO_TENSE_EXAMPLES.map(
    (ex) => `
      <div class="ysl-ex-card">
        <div class="ysl-ex-title">${escapeHtml(ex.topic)}</div>
        <div class="wrong-line"><span class="mark-x">✗</span> ${escapeHtml(ex.wrong)}</div>
        <div class="right-line" style="margin-top:1px;"><span class="mark-ok">✓</span> ${escapeHtml(ex.right)}</div>
        <div class="muted" style="font-size:6.5pt;margin-top:1px;">${escapeHtml(ex.why)}</div>
      </div>`,
  ).join('\n');

  const yslDeep2ExamplesHtml = YSL_DEEP2_EXAMPLES.map(
    (ex) => `
      <div class="ysl-ex-card" style="padding:5px 7px;font-size:7pt;line-height:1.28;">
        <div class="ysl-ex-title" style="font-size:7.3pt;">${escapeHtml(ex.topic)}</div>
        <div class="wrong-line"><span class="mark-x">✗</span> ${escapeHtml(ex.wrong)}</div>
        <div class="right-line" style="margin-top:1px;"><span class="mark-ok">✓</span> ${escapeHtml(ex.right)}</div>
        <div class="muted" style="font-size:6.6pt;margin-top:2px;">${escapeHtml(ex.why)}</div>
      </div>`,
  ).join('\n');

  const yslRetryStemsHtml = YSL_RETRY_STEMS.map(
    (stem) => `<div>${escapeHtml(stem.prompt)} <span class="muted">[${escapeHtml(stem.cue)}]</span></div>`,
  ).join('\n');

  const yslDrillsHtml = YSL_DRILL_ITEMS.map(
    (d, i) => `
      <div class="ysl-drill-card">
        <div><strong>#${i + 1}</strong> ${escapeHtml(d.prompt)}</div>
        <div class="muted" style="font-size:6.3pt;"><em>Tip:</em> ${escapeHtml(d.hint)}</div>
        <div class="drill-blank" style="height:11px;margin-top:2px;"></div>
      </div>`,
  ).join('\n');

  const yslErrorHuntHtml = YSL_ERROR_HUNT_ITEMS.map(
    (item, i) => `
      <div class="ysl-hunt-card">
        <div class="wrong-line"><strong>Fix #${i + 1}:</strong> <span class="mark-x">✗</span> ${escapeHtml(item.flawedSentence)}</div>
        <div class="muted" style="font-size:6.4pt;">${escapeHtml(item.trapsHint)}</div>
        <div class="drill-blank" style="height:13px;margin-top:2px;"></div>
      </div>`,
  ).join('\n');

  const yslAnswerKeyHtml = [
    ...YSL_DRILL_ITEMS.map(
      (d, i) => `
      <div class="key-item">
        <strong>#${i + 1}:</strong> <span class="mark-ok">✓</span> <strong>${escapeHtml(d.answer)}</strong> — ${escapeHtml(d.explanation)}
      </div>`,
    ),
    ...YSL_ERROR_HUNT_ITEMS.map(
      (item, i) => `
      <div class="key-item" style="grid-column:1 / -1;border-top:1px dashed rgba(132,87,47,0.3);padding-top:2px;">
        <strong>Rewrite #${i + 1}:</strong> <span class="mark-ok">✓</span> <strong>${escapeHtml(item.correctedSentence)}</strong> — ${escapeHtml(item.why)}
      </div>`,
    ),
  ].join('\n');

  const customPagesHtml = customEntries
    .map(
      (entry, idx) => `
    <!-- CUSTOM REPO PAGE ${17 + idx} -->
    <section class="page">
      <div class="page-body">
        <div class="banner bg-ocean">
          <div>
            <h2>ENTRY #${entry.entryNumber} · ${escapeHtml(entry.topicTitle.toUpperCase())}</h2>
            <div class="sub">${escapeHtml(entry.dateLabel)} · ${escapeHtml(entry.sessionLabel)} · Focus: ${escapeHtml(entry.focusTag)}</div>
          </div>
          <div class="page-num">PAGE ${17 + idx} / ${totalPages}</div>
        </div>
        <div class="panel" style="margin-bottom:8px;">
          <div class="panel-head bg-saddle">What I Wrote (Original Draft)</div>
          <div class="panel-body wrong-line" style="white-space:pre-wrap;">${escapeHtml(entry.draftText)}</div>
        </div>
        <div class="panel" style="margin-bottom:8px;">
          <div class="panel-head bg-turq">Clean Corrected French</div>
          <div class="panel-body right-line" style="margin-top:0;white-space:pre-wrap;">${escapeHtml(entry.correctedText)}</div>
        </div>
        <div class="panel">
          <div class="panel-head bg-azure">Explanations, Mistakes &amp; Tips to Remember</div>
          <div class="panel-body" style="white-space:pre-wrap;">${escapeHtml(entry.explanationNotes)}</div>
        </div>
      </div>
      <div class="summary-band">
        <strong class="tag">Summary</strong>
        <span>Added to your Production Écrite Repository (${escapeHtml(entry.dateLabel)}). Re-read aloud daily!</span>
      </div>
    </section>`,
    )
    .join('\n');

  const _allWordsTotal = ALL_GLOSSARY_NOUNS.length + ALL_GLOSSARY_OTHER.length;
  void _allWordsTotal;

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtml(WORKBOOK_META.title)} — Printable French Grammar Sheet</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=DM+Sans:ital,wght@0,400;0,500;0,700;1,400&family=JetBrains+Mono:wght@400;500;600&family=Outfit:wght@600;700;800&display=swap" rel="stylesheet" />
  <style>
    :root {
      --sand-peach: #FFE4B9;
      --seafoam-mint: #C0ECB8;
      --lagoon-turq: #4ABBBD;
      --ocean-teal: #1E80A0;
      --azure-wave: #0684E5;
      --deep-cobalt: #0D2E92;
      --sugar-cookie: #EDD5C0;
      --pool-water: #B3D9E0;
      --breeze-sage: #92ADA4;
      --butter-sun: #F2D6A1;
      --tuscan-sun: #F1A805;
      --saddle-brown: #84572F;

      --tint-ocean: #EAF5F8;
      --tint-pool: #EFF8FA;
      --tint-mint: #EFFAEF;
      --tint-sun: #FFF8E6;
      --tint-peach: #FFF5E8;
      --tint-cookie: #FAF3EC;
      --tint-wrong: #FDECEB;
      --tint-right: #EAF7EE;
      --ink: #162436;
      --ink-muted: #4A5B6E;
      --wrong: #B91C1C;
      --right: #0F6A4B;
      --grid-line: rgba(30, 128, 160, 0.08);
    }

    * {
      box-sizing: border-box;
      -webkit-print-color-adjust: exact !important;
      print-color-adjust: exact !important;
    }

    html, body {
      margin: 0;
      padding: 0;
      background: #EBF4F6;
      color: var(--ink);
      font-family: 'DM Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
      font-size: 10.2pt;
      line-height: 1.42;
    }

    .print-bar {
      position: sticky;
      top: 0;
      z-index: 20;
      background: #FFFFFF;
      border-bottom: 1.5px solid var(--pool-water);
      padding: 10px 24px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 16px;
    }

    .print-bar-title {
      font-family: 'Outfit', sans-serif;
      font-weight: 700;
      color: var(--deep-cobalt);
      font-size: 15px;
    }

    .print-btn {
      background: var(--ocean-teal);
      color: #FFFFFF;
      border: none;
      border-radius: 6px;
      padding: 8px 16px;
      font-family: 'DM Sans', sans-serif;
      font-weight: 700;
      font-size: 13px;
      cursor: pointer;
    }

    .sheet-stack {
      padding: 20px 12px 48px;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 20px;
    }

    .page {
      width: 210mm;
      min-height: 297mm;
      background-color: #FFFFFF;
      background-image:
        linear-gradient(to right, var(--grid-line) 1px, transparent 1px),
        linear-gradient(to bottom, var(--grid-line) 1px, transparent 1px);
      background-size: 5mm 5mm;
      padding: 11mm 12mm 10mm;
      box-shadow: 0 10px 30px rgba(13, 46, 146, 0.08);
      border: 1px solid #D3E6EC;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      page-break-after: always;
      break-after: page;
    }

    .page:last-child {
      page-break-after: auto;
      break-after: auto;
    }

    .page-body {
      flex: 1;
    }

    .banner {
      padding: 9px 13px;
      border-radius: 6px;
      color: #FFFFFF;
      margin-bottom: 8px;
      display: flex;
      justify-content: space-between;
      align-items: flex-end;
      gap: 12px;
    }

    .banner.dark-text {
      color: var(--ink);
    }

    .banner h1, .banner h2 {
      font-family: 'Outfit', sans-serif;
      margin: 0;
      font-size: 15.5pt;
      line-height: 1.15;
      letter-spacing: -0.01em;
    }

    .banner .sub {
      font-size: 8.6pt;
      opacity: 0.94;
      margin-top: 2px;
    }

    .banner .page-num {
      font-family: 'JetBrains Mono', monospace;
      font-size: 8.5pt;
      font-weight: 600;
      white-space: nowrap;
      opacity: 0.92;
    }

    .bg-ocean { background: var(--ocean-teal); }
    .bg-azure { background: var(--azure-wave); }
    .bg-cobalt { background: var(--deep-cobalt); }
    .bg-turq { background: var(--lagoon-turq); }
    .bg-sun { background: var(--tuscan-sun); }
    .bg-mint { background: var(--seafoam-mint); }
    .bg-saddle { background: var(--saddle-brown); }

    .meta-strip {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 7px;
      margin-bottom: 9px;
    }

    .meta-card {
      padding: 7px 10px;
      border-radius: 5px;
      border: 1.5px solid;
      font-size: 8.8pt;
    }

    .meta-card strong {
      display: block;
      font-family: 'Outfit', sans-serif;
      font-size: 8.2pt;
      text-transform: uppercase;
      letter-spacing: 0.04em;
      margin-bottom: 2px;
    }

    .mc-sun { background: var(--tint-sun); border-color: var(--tuscan-sun); }
    .mc-turq { background: var(--tint-pool); border-color: var(--lagoon-turq); }
    .mc-peach { background: var(--tint-peach); border-color: var(--saddle-brown); }

    h3.sec-head {
      font-family: 'Outfit', sans-serif;
      font-size: 10.5pt;
      font-weight: 700;
      margin: 9px 0 5px;
      padding-bottom: 2px;
      border-bottom: 2px solid var(--pool-water);
      color: var(--deep-cobalt);
    }

    table {
      width: 100%;
      border-collapse: collapse;
      font-size: 8.7pt;
      margin-bottom: 7px;
      background: rgba(255, 255, 255, 0.92);
    }

    th {
      font-family: 'Outfit', sans-serif;
      font-weight: 700;
      text-align: left;
      padding: 5px 7px;
      color: #FFFFFF;
      background: var(--ocean-teal);
      border: 1px solid #FFFFFF;
      font-size: 8.5pt;
    }

    th.dark-th {
      color: var(--ink);
    }

    td {
      padding: 4.5px 7px;
      border: 1px solid #D8E8EE;
      vertical-align: top;
    }

    .center-cell { text-align: center; vertical-align: middle; white-space: nowrap; }
    .num-cell { text-align: center; vertical-align: middle; font-family: 'Outfit', sans-serif; font-weight: 800; color: #FFFFFF; font-size: 10pt; width: 24px; }
    .num-bg-1 { background: var(--tuscan-sun); color: var(--ink); }
    .num-bg-2 { background: var(--lagoon-turq); }
    .num-bg-3 { background: var(--azure-wave); }
    .num-bg-4 { background: var(--ocean-teal); }
    .num-bg-5 { background: var(--saddle-brown); }

    .row-tint-1 { background: var(--tint-sun); }
    .row-tint-2 { background: var(--tint-pool); }
    .row-tint-3 { background: var(--tint-ocean); }
    .row-tint-4 { background: var(--tint-mint); }
    .row-tint-5 { background: var(--tint-peach); }

    .wrong-line { color: var(--wrong); font-weight: 500; }
    .right-line { color: var(--right); font-weight: 600; margin-top: 2px; }
    .mark-x { font-weight: 800; color: var(--wrong); }
    .mark-ok { font-weight: 800; color: var(--right); }
    .meaning-line { color: var(--ink-muted); font-size: 8pt; margin-top: 2px; }
    .fix-list { display: flex; flex-wrap: wrap; gap: 3px 8px; font-size: 7.8pt; color: var(--ink); margin-top: 2px; }
    .muted { color: var(--ink-muted); font-size: 8pt; }

    .loop-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 6px;
      margin-bottom: 7px;
    }

    .loop-card {
      border-radius: 5px;
      overflow: hidden;
      border: 1px solid #D8E8EE;
      font-size: 8.3pt;
    }

    .loop-card-head {
      padding: 4px 7px;
      font-family: 'Outfit', sans-serif;
      font-weight: 700;
      color: #FFFFFF;
      display: flex;
      justify-content: space-between;
      font-size: 8.3pt;
    }

    .loop-card-head.dark { color: var(--ink); }
    .loop-card-body { padding: 6px 7px; background: #FFFFFF; }

    .cornell-grid {
      display: grid;
      grid-template-columns: 42mm 1fr;
      gap: 8px;
      margin-bottom: 6px;
    }

    .cue-col {
      background: var(--tint-pool);
      border: 1.2px solid var(--pool-water);
      border-radius: 5px;
      padding: 7px 8px;
      font-size: 8.2pt;
    }

    .cue-col h4 {
      font-family: 'Outfit', sans-serif;
      margin: 0 0 5px;
      font-size: 8.5pt;
      color: var(--deep-cobalt);
      text-transform: uppercase;
      letter-spacing: 0.04em;
      border-bottom: 1px solid var(--pool-water);
      padding-bottom: 3px;
    }

    .cue-item {
      margin-bottom: 7px;
    }

    .cue-item strong {
      display: block;
      color: var(--ocean-teal);
      font-size: 8.3pt;
    }

    .callout {
      border-radius: 5px;
      padding: 7px 10px;
      border: 1.5px solid;
      margin-bottom: 7px;
      font-size: 8.9pt;
    }

    .callout-sun { background: var(--tint-sun); border-color: var(--tuscan-sun); }
    .callout-pool { background: var(--tint-pool); border-color: var(--lagoon-turq); }
    .callout-mint { background: var(--tint-mint); border-color: var(--breeze-sage); }
    .callout-peach { background: var(--tint-peach); border-color: var(--saddle-brown); }
    .callout-cookie { background: var(--tint-cookie); border-color: var(--sugar-cookie); }

    .formula-bar {
      display: grid;
      grid-template-columns: 24mm 20mm 32mm 34mm 1fr;
      border-radius: 5px;
      overflow: hidden;
      border: 1.5px solid var(--deep-cobalt);
      margin-bottom: 7px;
      font-size: 8.5pt;
    }

    .formula-cell-head {
      padding: 4px 5px;
      font-family: 'Outfit', sans-serif;
      font-weight: 700;
      text-align: center;
      color: #FFFFFF;
      font-size: 8pt;
    }

    .formula-cell-body {
      padding: 6px 5px;
      text-align: center;
      font-weight: 700;
      background: #FFFFFF;
      border-top: 1px solid #D8E8EE;
    }

    .two-col {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 8px;
      margin-bottom: 7px;
    }

    .three-col {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 7px;
      margin-bottom: 7px;
    }

    .panel {
      border: 1.2px solid #CDE2E9;
      border-radius: 5px;
      overflow: hidden;
      background: rgba(255, 255, 255, 0.94);
      font-size: 8.5pt;
    }

    .panel-head {
      padding: 4.5px 8px;
      font-family: 'Outfit', sans-serif;
      font-weight: 700;
      color: #FFFFFF;
      font-size: 8.8pt;
    }

    .panel-head.dark { color: var(--ink); }
    .panel-body { padding: 6px 8px; }
    .panel-body ul { margin: 0; padding-left: 15px; }
    .panel-body li { margin-bottom: 3px; }

    .je-col {
      background: var(--tint-sun) !important;
      color: var(--deep-cobalt);
    }

    .mono {
      font-family: 'JetBrains Mono', monospace;
      font-size: 8.3pt;
    }

    .summary-band {
      margin-top: 6px;
      padding: 6px 10px;
      border-radius: 5px;
      border: 1.5px solid var(--ocean-teal);
      background: var(--tint-ocean);
      font-size: 8.6pt;
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 10px;
    }

    .summary-band strong.tag {
      font-family: 'Outfit', sans-serif;
      color: var(--deep-cobalt);
      text-transform: uppercase;
      font-size: 8pt;
      letter-spacing: 0.05em;
      white-space: nowrap;
    }

    .checkbox-cell { font-size: 12pt; }
    .write-line-cell { min-width: 45mm; }

    .drill-row {
      padding: 4px 0;
      border-bottom: 1px dashed #B9D4DC;
      font-size: 8.6pt;
    }

    .drill-hint {
      font-size: 7.8pt;
      color: var(--ink-muted);
      margin-top: 1px;
    }

    .drill-blank {
      height: 14px;
      border-bottom: 1px solid #92ADA4;
      margin-top: 2px;
    }

    .key-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 3px 10px;
      font-size: 7.6pt;
      background: var(--tint-cookie);
      border: 1.2px solid var(--saddle-brown);
      border-radius: 5px;
      padding: 6px 8px;
    }

    .lined-box {
      border: 1.2px solid var(--ocean-teal);
      border-radius: 5px;
      background: #FFFFFF;
      padding: 4px 10px;
      margin-bottom: 7px;
    }

    .ruled-line {
      height: 22px;
      border-bottom: 1px solid #C6DFE6;
    }

    table.glossary-table {
      font-size: 7.9pt;
      margin-bottom: 6px;
    }

    table.glossary-table th {
      padding: 4px 6px;
      font-size: 8pt;
    }

    table.glossary-table td {
      padding: 2.4px 6px;
      line-height: 1.24;
    }

    table.ysl-table {
      font-size: 6.95pt;
      margin-bottom: 5px;
    }

    table.ysl-table th {
      padding: 4px 5px;
      font-size: 7.4pt;
    }

    table.ysl-table td {
      padding: 2.6px 5px;
      line-height: 1.2;
    }

    table.ysl-table .meaning-line {
      font-size: 6.45pt;
      margin-top: 1px;
    }

    table.ysl-table .right-line {
      margin-top: 0;
    }

    table.ysl-table .fix-list {
      font-size: 6.35pt;
      gap: 1px 6px;
      margin-top: 1px;
    }

    .gender-tag {
      font-family: 'JetBrains Mono', monospace;
      font-weight: 700;
      font-size: 7pt;
      padding: 1px 4px;
      border-radius: 3px;
      display: inline-block;
    }

    .gtag-m { background: #EAF5F8; color: #0D2E92; }
    .gtag-f { background: #FFE4B9; color: #84572F; }
    .gtag-v { background: #EEF6FD; color: #0D2E92; }
    .gtag-o { background: #FFF8E6; color: #84572F; }
    .src-tag { font-weight: 700; font-size: 7pt; color: #1E80A0; }

    .ysl-ex-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 5px;
      margin-bottom: 5px;
    }

    .ysl-ex-card {
      border: 1px solid var(--pool-water);
      border-radius: 4px;
      padding: 4px 6px;
      background: rgba(255, 255, 255, 0.94);
      font-size: 6.8pt;
      line-height: 1.24;
    }

    .ysl-ex-title {
      font-family: 'Outfit', sans-serif;
      font-weight: 700;
      color: var(--deep-cobalt);
      margin-bottom: 1px;
    }

    .ysl-drills-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 4px 6px;
      margin-bottom: 5px;
    }

    .ysl-drill-card {
      border: 1px solid #CBE2E8;
      border-radius: 4px;
      padding: 4px 6px;
      background: rgba(255, 255, 255, 0.95);
      font-size: 6.7pt;
      line-height: 1.22;
    }

    .ysl-hunt-grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 5px;
      margin-bottom: 5px;
    }

    .ysl-hunt-card {
      border: 1px solid #F2D6A1;
      border-radius: 4px;
      padding: 4px 6px;
      background: #FFFDF7;
      font-size: 6.8pt;
      line-height: 1.22;
    }

    @page {
      size: A4;
      margin: 7mm;
    }

    @media print {
      html, body {
        background: #FFFFFF;
      }
      .print-bar {
        display: none !important;
      }
      .sheet-stack {
        padding: 0;
        gap: 0;
      }
      .page {
        box-shadow: none;
        border: none;
        width: 100%;
        min-height: 282mm;
        padding: 6mm 7mm;
      }
    }
  </style>
</head>
<body>
  <div class="print-bar">
    <div class="print-bar-title">Mon Carnet de Grammaire · ${totalPages}-Page Printable French Repository &amp; Workbook (${escapeHtml(WORKBOOK_META.dateWritten)})</div>
    <button class="print-btn" onclick="window.print()">Print / Save as PDF</button>
  </div>

  <div class="sheet-stack">
    <!-- PAGE 1 -->
    <section class="page">
      <div class="page-body">
        <div class="banner bg-ocean">
          <div>
            <h1>MON CARNET DE GRAMMAIRE</h1>
            <div class="sub">made by fira, for fira</div>
          </div>
          <div class="page-num">PAGE 1 / ${totalPages}</div>
        </div>

        <div class="meta-strip">
          <div class="meta-card mc-sun">
            <strong>Written</strong>
            ${escapeHtml(WORKBOOK_META.dateWritten)}
          </div>
          <div class="meta-card mc-turq">
            <strong>Goal</strong>
            ${escapeHtml(WORKBOOK_META.goal)}
          </div>
          <div class="meta-card mc-peach">
            <strong>Daily Habit</strong>
            ${escapeHtml(WORKBOOK_META.dailyHabit)}
          </div>
        </div>

        <h3 class="sec-head">My 5 Biggest Recurring Patterns — Fix These &amp; Most Errors Disappear</h3>
        <table>
          <thead>
            <tr>
              <th style="width:26px;">#</th>
              <th style="width:125px;">Pattern</th>
              <th>I Wrote → Say Instead</th>
              <th>Fix in One Line</th>
              <th style="width:58px;text-align:center;">Page</th>
            </tr>
          </thead>
          <tbody>
            ${patternsHtml}
          </tbody>
        </table>

        <h3 class="sec-head">How to Use This Sheet: The 15-Minute Daily Loop</h3>
        <div class="loop-grid">
          <div class="loop-card">
            <div class="loop-card-head bg-azure"><span>1 · WRITE</span><span>10 min</span></div>
            <div class="loop-card-body">French only, no dictionary. Stuck on a word? Explain it in simple French and keep going.</div>
          </div>
          <div class="loop-card">
            <div class="loop-card-head bg-sun dark"><span>2 · MARK</span><span>2 min</span></div>
            <div class="loop-card-body">Underline every verb and check its <strong>je</strong> ending. Circle each object: COD or COI?</div>
          </div>
          <div class="loop-card">
            <div class="loop-card-head bg-ocean"><span>3 · FIX</span><span>3 min</span></div>
            <div class="loop-card-body">Rewrite each wrong sentence on <strong>Page 11</strong> and note <em>why</em> you made the mistake.</div>
          </div>
          <div class="loop-card">
            <div class="loop-card-head bg-turq"><span>4 · REVIEW</span><span>Dates</span></div>
            <div class="loop-card-body">Re-read this sheet on the spaced dates below. Notes only work if you actively review them.</div>
          </div>
        </div>

        <h3 class="sec-head">Spaced Review Tracker (Tick Each Box When Done)</h3>
        <table>
          <thead>
            <tr>
              <th style="width:52px;">Review</th>
              <th style="width:110px;">Date</th>
              <th style="width:44px;text-align:center;">Done</th>
              <th>What to Review</th>
              <th>One Rule I Remember Now</th>
            </tr>
          </thead>
          <tbody>
            ${reviewRowsHtml}
          </tbody>
        </table>

        <div class="callout callout-cookie">
          <strong>Why This Sheet Is Built Like This (Research-Backed Design):</strong><br/>
          • <strong>Cornell-style Cue + Notes + Bottom Summary</strong> boosts grammar retention and recall (Davoudi, Moattarian, &amp; Zareian, 2015).<br/>
          • <strong>Strategy-guided notes + active review</strong> produces major gains over unreviewed notes (Jin &amp; Webb, 2024: <em>g</em> = 0.88 vs 0.33; Ganap &amp; Kondo, 2025).<br/>
          • <strong>Figuring out why you made a mistake</strong> &amp; comparing L1 traps (English/Indonesian) is a top learner grammar strategy (Aisyah et al., 2024).
        </div>
      </div>
      <div class="summary-band">
        <strong class="tag">Summary</strong>
        <span>Fix the 5 patterns first, keep the 15-minute daily loop, and review on D+1, D+3, D+7, D+14, and D+30.</span>
      </div>
    </section>

    <!-- PAGE 2 -->
    <section class="page">
      <div class="page-body">
        <div class="banner bg-azure">
          <div>
            <h1>PRODUCTION ÉCRITE REPOSITORY · ENTRY #1 (ALL 11 SENTENCES)</h1>
            <div class="sub">Sunday, 6 December 2026 · Session 1 (My Writing Goals) · Entry #2 (YSL) on p. 12–16</div>
          </div>
          <div class="page-num">PAGE 2 / ${totalPages}</div>
        </div>

        <table>
          <thead>
            <tr>
              <th style="width:24px;text-align:center;">#</th>
              <th style="width:43%;">What I Wrote (Original Mistake)</th>
              <th>Clean Natural French &amp; Key Fixes</th>
              <th style="width:58px;text-align:center;">Ref</th>
            </tr>
          </thead>
          <tbody>
            ${diaryRowsHtml}
          </tbody>
        </table>

        <div class="callout callout-pool" style="margin-top:4px;">
          <strong>Entry #1 Clean Version to Read Aloud for Fluency:</strong><br/>
          Bonjour ! Je me lance le défi d'écrire pendant cinq minutes pour développer ma production écrite et orale. Cette semaine, je vais améliorer ma capacité à parler et à écrire en français, car mon objectif est de valider mon diplôme avec un niveau B2. Ensuite, je vais me forcer à écrire et à parler beaucoup avec les mots que je comprends déjà.<br/>
          Aujourd'hui, j'ai deux séances d'étude pour améliorer mon français. Dans un premier temps, j'écris un texte comme celui-ci pour connaître mes points faibles à l'écrit. Je sais que ma production écrite est très mauvaise, mais je veux m'améliorer progressivement. Dans un deuxième temps, je cherche les règles de grammaire pour corriger mes erreurs ; bien sûr, il y a beaucoup de fautes. Pour continuer, je veux aussi écrire quatre fois pendant cinq minutes et chercher la bonne règle de grammaire. Avec ça, j'apprends du vocabulaire, je révise la grammaire et j'améliore ma compréhension orale et écrite en écoutant et en lisant.<br/>
          Voilà, c'est tout pour ma liste d'objectifs d'aujourd'hui. J'espère réussir à obtenir le DELF B1 ou à parler couramment en un mois. Coucou !<br/>
          <strong style="color:#0D2E92;font-size:8pt;">Glossary on Pages ${gPageStart}–${totalPages}. Entry #2 (Yves Saint Laurent) starts on Page 12.</strong>
        </div>
      </div>
      <div class="summary-band">
        <strong class="tag">Summary</strong>
        <span>Repository index: Entry #1 (p. 2–11) &amp; Entry #2 YSL (p. 12–16). Re-read clean diary aloud daily to train rhythm.</span>
      </div>
    </section>

    <!-- PAGE 3 -->
    <section class="page">
      <div class="page-body">
        <div class="banner bg-sun dark-text">
          <div>
            <h2>1 · THE SENTENCE SKELETON &amp; LINKING WORDS</h2>
            <div class="sub">subject · conjugated verb · objects (COD/COI) · time, duration, purpose, manner</div>
          </div>
          <div class="page-num">PAGE 3 / ${totalPages}</div>
        </div>

        <div class="callout callout-sun">
          <strong>Master Formula:</strong> <span class="mono">[TIME,] + SUBJECT + <strong>CONJUGATED VERB</strong> + OBJECT (COD / COI) + [DURATION / PURPOSE / MANNER]</span>
        </div>

        <div class="formula-bar">
          <div>
            <div class="formula-cell-head bg-azure">TIME</div>
            <div class="formula-cell-body" style="background:var(--tint-pool);">Aujourd'hui,</div>
          </div>
          <div>
            <div class="formula-cell-head bg-sun dark" style="color:var(--ink);">SUBJECT</div>
            <div class="formula-cell-body" style="background:var(--tint-sun);">j'</div>
          </div>
          <div>
            <div class="formula-cell-head bg-ocean">VERB</div>
            <div class="formula-cell-body" style="background:var(--tint-ocean);">écris</div>
          </div>
          <div>
            <div class="formula-cell-head bg-turq">OBJECT</div>
            <div class="formula-cell-body" style="background:var(--tint-mint);">un texte</div>
          </div>
          <div>
            <div class="formula-cell-head bg-saddle">EXTRA INFO (WHY / HOW LONG)</div>
            <div class="formula-cell-body" style="background:var(--tint-peach);">pendant cinq minutes pour progresser.</div>
          </div>
        </div>

        <div class="cornell-grid">
          <div class="cue-col">
            <h4>Cornell Cues</h4>
            <div class="cue-item"><strong>1. What goes first?</strong>Time expression + comma, NO preposition.</div>
            <div class="cue-item"><strong>2. Where is the verb?</strong>Right after subject. MUST be conjugated.</div>
            <div class="cue-item"><strong>3. Can car / parce que start alone?</strong>No! Attach to previous clause.</div>
            <div class="cue-item"><strong>4. Punctuation?</strong>Space before ! ? : ;</div>
            <div class="cue-item"><strong>5. Languages?</strong>Lowercase + masculine: <em>le français</em>.</div>
          </div>
          <div>
            <table>
              <thead>
                <tr>
                  <th style="width:76px;">Piece</th>
                  <th style="width:92px;">Question</th>
                  <th>Diary Examples</th>
                </tr>
              </thead>
              <tbody>
                <tr><td><strong>Time</strong></td><td>Quand ?</td><td>Aujourd'hui, · Cette semaine, · Demain, · Ce soir, · Tous les jours,</td></tr>
                <tr><td><strong>Subject</strong></td><td>Qui ?</td><td>je (j') · tu · il / elle / on · nous · vous · ils / elles</td></tr>
                <tr><td><strong>Verb</strong></td><td>Action ?</td><td>j'écris · je cherche · je vais améliorer <em>(always conjugated!)</em></td></tr>
                <tr><td><strong>COD</strong></td><td>quoi ? / qui ?</td><td>un texte · les règles · mes points faibles <em>(no preposition)</em></td></tr>
                <tr><td><strong>COI</strong></td><td>à qui / de quoi ?</td><td>à mon examen · à mon professeur · de mon projet</td></tr>
                <tr><td><strong>Duration</strong></td><td>Combien de temps ?</td><td>pendant cinq minutes · depuis quatre ans</td></tr>
                <tr><td><strong>Purpose</strong></td><td>Pourquoi ?</td><td>pour progresser · pour corriger mes erreurs <em>(pour + infinitive)</em></td></tr>
                <tr><td><strong>Manner</strong></td><td>Comment ?</td><td>avec des mots simples · progressivement · en lisant</td></tr>
              </tbody>
            </table>

            <div class="two-col">
              <div class="panel">
                <div class="panel-head bg-ocean">Rules I Must Remember</div>
                <div class="panel-body">
                  <ul>
                    <li><strong>Time first, then comma</strong>, NO preposition: <em>Cette semaine, je…</em></li>
                    <li><strong>Two verbs in a row</strong>: 1st conjugated + 2nd infinitive: <em>Je veux écrire</em>.</li>
                    <li><strong>Elision</strong>: <em>je → j'</em> before vowel or silent h: <em>j'ai, j'écris, j'espère</em>.</li>
                    <li><strong>Car / parce que</strong> connect two clauses; never leave them alone as a fragment.</li>
                  </ul>
                </div>
              </div>
              <div class="panel">
                <div class="panel-head bg-turq">Linking Words Toolkit</div>
                <div class="panel-body">
                  <ul>
                    <li><strong>Order:</strong> d'abord · ensuite · puis · enfin · dans un premier / deuxième temps</li>
                    <li><strong>Reason:</strong> car · parce que · comme</li>
                    <li><strong>Contrast:</strong> mais · pourtant · cependant</li>
                    <li><strong>Result:</strong> donc · alors · c'est pourquoi</li>
                    <li><strong>Add:</strong> aussi · de plus · et</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>

        <h3 class="sec-head">My Mistakes → Fixed</h3>
        <table>
          <thead>
            <tr><th style="width:36%;">I Wrote</th><th style="width:38%;">Correct</th><th>Why</th></tr>
          </thead>
          <tbody>
            <tr>
              <td class="wrong-line"><span class="mark-x">✗</span> Je me challenge moi pour écrire…</td>
              <td class="right-line"><span class="mark-ok">✓</span> Je me lance le défi d'écrire…</td>
              <td>One reflexive pronoun (me); never add <em>moi</em>.</td>
            </tr>
            <tr>
              <td class="wrong-line"><span class="mark-x">✗</span> Dans cette semaine, j'apprend…</td>
              <td class="right-line"><span class="mark-ok">✓</span> Cette semaine, j'apprends…</td>
              <td>Time expressions take NO preposition in French.</td>
            </tr>
            <tr>
              <td class="wrong-line"><span class="mark-x">✗</span> Parce que j'ai un target.</td>
              <td class="right-line"><span class="mark-ok">✓</span> …car mon objectif est de…</td>
              <td>Attach <em>car / parce que</em> to the main sentence.</td>
            </tr>
          </tbody>
        </table>

        <div class="callout callout-cookie">
          <strong>Reusable Sentence Template:</strong> <span class="mono">Aujourd'hui, je ________ (verbe) ________ (COD/COI) pendant ________ pour ________ (infinitif).</span>
        </div>
      </div>
      <div class="summary-band">
        <strong class="tag">Summary</strong>
        <span>Time + comma → Subject → Conjugated Verb → Object → Duration / Purpose. Never leave car/parce que alone.</span>
      </div>
    </section>

    <!-- PAGE 4 -->
    <section class="page">
      <div class="page-body">
        <div class="banner bg-turq">
          <div>
            <h2>2 · VERBS: CONJUGATE AFTER EVERY SUBJECT</h2>
            <div class="sub">present tense · the je-ending cheat code · infinitive rule · near future (aller + infinitive)</div>
          </div>
          <div class="page-num">PAGE 4 / ${totalPages}</div>
        </div>

        <div class="callout callout-pool">
          <strong>Golden Rule:</strong> Never put a raw infinitive after a subject (<span class="wrong-line">✗ j'écrir / je chercher</span>). After <strong>je</strong>: <strong>-e</strong> (-er verbs) · <strong>-s</strong> (écrire, lire, dire, apprendre, comprendre, connaître, savoir) · <strong>-x</strong> (vouloir, pouvoir).
        </div>

        <table>
          <thead>
            <tr>
              <th>Verb (Infinitive)</th>
              <th class="bg-sun dark-th" style="color:var(--ink);">je (CHECK!)</th>
              <th>tu</th>
              <th>il / elle</th>
              <th>nous</th>
              <th>vous</th>
              <th>ils / elles</th>
            </tr>
          </thead>
          <tbody>
            ${verbRowsHtml}
          </tbody>
        </table>

        <div class="cornell-grid">
          <div class="cue-col">
            <h4>Cornell Cues</h4>
            <div class="cue-item"><strong>1. Two verbs together?</strong>1st conjugated, 2nd infinitive.</div>
            <div class="cue-item"><strong>2. Near future?</strong>Conjugate <em>aller</em> + infinitive.</div>
            <div class="cue-item"><strong>3. Say vs Speak?</strong><em>dire</em> = say; <em>parler</em> = speak.</div>
            <div class="cue-item"><strong>4. L1 Trap (Indo/Eng)?</strong>French endings carry the subject!</div>
          </div>
          <div>
            <div class="two-col">
              <div class="panel">
                <div class="panel-head bg-azure">Two Verbs in a Row</div>
                <div class="panel-body">
                  <strong>1st verb conjugated + 2nd verb infinitive:</strong>
                  <ul>
                    <li><em>Je veux <strong>écrire</strong>.</em> (not <span class="wrong-line">écrite</span>)</li>
                    <li><em>Je peux <strong>comprendre</strong>.</em></li>
                    <li><em>Je dois <strong>réviser</strong>.</em></li>
                    <li><em>J'espère <strong>réussir</strong>.</em></li>
                    <li><em>J'aime <strong>lire</strong>.</em></li>
                  </ul>
                </div>
              </div>
              <div class="panel">
                <div class="panel-head bg-ocean">Near Future (aller + infinitive)</div>
                <div class="panel-body">
                  <strong>Conjugate aller + keep action verb in infinitive:</strong>
                  <ul>
                    <li><em>Je <strong>vais améliorer</strong> mon français.</em></li>
                    <li><em>Tu <strong>vas écrire</strong> cinq minutes.</em></li>
                    <li><em>Nous <strong>allons parler</strong> français.</em></li>
                    <li><em>Je <strong>vais me forcer</strong> à écrire.</em></li>
                  </ul>
                </div>
              </div>
            </div>

            <div class="panel">
              <div class="panel-head bg-sun dark">Traps &amp; Spelling Shifts</div>
              <div class="panel-body">
                <ul>
                  <li><strong>Dire ≠ parler:</strong> <em>Je dis bonjour</em> (say something) vs <em>Je parle français</em> (speak). <strong>"direr" does not exist.</strong></li>
                  <li><strong>Accent shifts:</strong> <em>j'espère, tu espères, ils espèrent</em> ↔ <em>nous espérons, vous espérez</em>.</li>
                  <li><strong>-ger / -cer verbs:</strong> keep the soft sound before <em>-ons</em>: <em>nous corrigeons, nous commençons</em>.</li>
                  <li><strong>Why this feels hard:</strong> Indonesian verbs don't change (<em>saya menulis, dia menulis</em>); in French, the ending is mandatory.</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        <h3 class="sec-head">My Mistakes → Fixed</h3>
        <table>
          <thead>
            <tr><th>I Wrote</th><th>Correct</th><th>I Wrote</th><th>Correct</th></tr>
          </thead>
          <tbody>
            <tr>
              <td class="wrong-line"><span class="mark-x">✗</span> j'ecrir quelque chose</td>
              <td class="right-line"><span class="mark-ok">✓</span> j'écris quelque chose</td>
              <td class="wrong-line"><span class="mark-x">✗</span> je chercher</td>
              <td class="right-line"><span class="mark-ok">✓</span> je cherche</td>
            </tr>
            <tr>
              <td class="wrong-line"><span class="mark-x">✗</span> j'apprend · je comprend</td>
              <td class="right-line"><span class="mark-ok">✓</span> j'apprends · je comprends</td>
              <td class="wrong-line"><span class="mark-x">✗</span> je veux écrite</td>
              <td class="right-line"><span class="mark-ok">✓</span> je veux écrire</td>
            </tr>
          </tbody>
        </table>
      </div>
      <div class="summary-band">
        <strong class="tag">Summary</strong>
        <span>Check every je-verb: -e (-er), -s (écrire/apprendre/comprendre), -x (veux/peux). Second verb stays infinitive!</span>
      </div>
    </section>

    <!-- PAGE 5 -->
    <section class="page">
      <div class="page-body">
        <div class="banner bg-cobalt">
          <div>
            <h2>3 · COD vs COI: DOES THE VERB NEED A PREPOSITION?</h2>
            <div class="sub">direct object (COD) · indirect object (COI) · why chercher &amp; attendre take NO preposition</div>
          </div>
          <div class="page-num">PAGE 5 / ${totalPages}</div>
        </div>

        <div class="callout callout-pool">
          <strong>One-Line Rule:</strong> <strong>COD</strong> = verb + object (NO preposition). <strong>COI</strong> = verb + <strong>à / de</strong> + object. Learn every verb as a chunk <em>with</em> or <em>without</em> its preposition!
        </div>

        <div class="two-col">
          <div class="panel">
            <div class="panel-head bg-ocean">COD · Complément d'Objet Direct</div>
            <div class="panel-body">
              <strong>Test:</strong> Verb + <strong>quoi ? / qui ?</strong> (no <em>à / de / pour</em>)<br/>
              • <em>J'écris <u>un texte</u>.</em> (J'écris quoi ?)<br/>
              • <em>Je cherche <u>les règles</u>.</em> (Je cherche quoi ?)<br/>
              • <em>Je regarde <u>ma sœur</u>.</em> (Je regarde qui ?)<br/>
              • <em>J'apprends <u>du vocabulaire</u>.</em> (<em>du</em> = article, still COD!)<br/>
              <strong>Pronouns:</strong> <span class="mono">le · la · l' · les</span> → <em>Je les cherche.</em>
            </div>
          </div>
          <div class="panel">
            <div class="panel-head bg-azure">COI · Complément d'Objet Indirect</div>
            <div class="panel-body">
              <strong>Test:</strong> Verb + <strong>à qui ? / à quoi ? / de qui ? / de quoi ?</strong><br/>
              • <em>Je pense <u>à mon examen</u>.</em> (à quoi ?)<br/>
              • <em>Je parle <u>à mon professeur</u>.</em> (à qui ?)<br/>
              • <em>Il parle <u>de son voyage</u>.</em> (de quoi ?)<br/>
              • <em>J'ai besoin <u>de temps</u>.</em> (de quoi ?)<br/>
              <strong>Pronouns:</strong> <span class="mono">lui/leur</span> (person) · <span class="mono">y</span> (à+thing) · <span class="mono">en</span> (de+thing)
            </div>
          </div>
        </div>

        <h3 class="sec-head">Why Chercher &amp; Attendre Take NO Preposition (English Traps!)</h3>
        <div class="callout callout-sun">
          English adds "for/to/at" after verbs (<em>look for, wait for, listen to, look at</em>). French packs that meaning <strong>inside the verb itself</strong>. Adding <em>pour</em> in French would be like saying "wait for for the bus"!
        </div>

        <table>
          <thead>
            <tr>
              <th class="bg-ocean">COD Verbs (NO Preposition!)</th>
              <th class="bg-ocean">Example</th>
              <th class="bg-azure">COI Verbs (à / de Required)</th>
              <th class="bg-azure">Example</th>
            </tr>
          </thead>
          <tbody>
            <tr><td><strong>chercher</strong> = look for</td><td>Je cherche <u>mes clés</u>.</td><td><strong>répondre à</strong> = answer</td><td>Elle répond <u>à la question</u>.</td></tr>
            <tr><td><strong>attendre</strong> = wait for</td><td>J'attends <u>le bus</u>.</td><td><strong>penser à</strong> = think about</td><td>Je pense <u>à mon examen</u>.</td></tr>
            <tr><td><strong>écouter</strong> = listen to</td><td>J'écoute <u>la radio</u>.</td><td><strong>téléphoner à</strong> = call</td><td>Je téléphone <u>à ma mère</u>.</td></tr>
            <tr><td><strong>regarder</strong> = look at</td><td>Je regarde <u>le film</u>.</td><td><strong>parler à / de</strong> = talk to / about</td><td>Je parle <u>de mon projet</u>.</td></tr>
            <tr><td><strong>demander</strong> = ask for</td><td>Je demande <u>un conseil</u>.</td><td><strong>avoir besoin de</strong> = need</td><td>J'ai besoin <u>de temps</u>.</td></tr>
          </tbody>
        </table>

        <div class="cornell-grid">
          <div class="cue-col">
            <h4>3 Quick Tests</h4>
            <div class="cue-item"><strong>1. Preposition?</strong>à/de between verb &amp; object → COI. None (or article le/du) → COD.</div>
            <div class="cue-item"><strong>2. Deletion test</strong>Delete phrase: still makes sense? → Circumstantial (extra info), NOT COI!</div>
            <div class="cue-item"><strong>3. Pronoun test</strong><em>le/la/les</em> = COD.<br/><em>lui/leur/y/en</em> = COI.</div>
          </div>
          <div>
            <div class="callout callout-mint">
              <strong>Both COD + COI in One Sentence:</strong>
              Je donne <strong>un livre</strong> (COD) <strong>à Marie</strong> (COI). · J'écris <strong>une lettre</strong> (COD) <strong>à mon ami</strong> (COI). · Je demande <strong>un conseil</strong> (COD) <strong>à mon professeur</strong> (COI).
            </div>

            <div class="panel">
              <div class="panel-head bg-saddle">Traps &amp; My Mistakes → Fixed</div>
              <div class="panel-body">
                <ul>
                  <li><strong>Partitive trap:</strong> <em>du / de la / des</em> = "some" (article), NOT preposition <em>de</em>. <em>J'apprends du vocabulaire</em> = COD!</li>
                  <li><strong>2 meanings:</strong> <em>chercher un livre</em> (look for = COD) vs <em>chercher à comprendre</em> (try to + inf.). <em>attendre</em> (wait for = COD) vs <em>s'attendre à</em> (expect = COI).</li>
                  <li><span class="wrong-line">✗ je cherche pour les règles</span> → <span class="right-line">✓ je cherche les règles</span></li>
                  <li><span class="wrong-line">✗ j'attends pour le bus</span> → <span class="right-line">✓ j'attends le bus</span> (<em>pendant 10 min</em> after COD is duration!)</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="summary-band">
        <strong class="tag">Summary</strong>
        <span>No preposition = COD (chercher, attendre, écouter, regarder, demander). à/de = COI (penser à, répondre à, parler de).</span>
      </div>
    </section>

    <!-- PAGE 6 -->
    <section class="page">
      <div class="page-body">
        <div class="banner bg-sun dark-text">
          <div>
            <h2>4 · PREPOSITIONS: VERB CHAINS &amp; TIME / DURATION</h2>
            <div class="sub">verb + (à / de) + infinitive · pendant, pour, en, dans, depuis, il y a · zero-preposition time words</div>
          </div>
          <div class="page-num">PAGE 6 / ${totalPages}</div>
        </div>

        <div class="callout callout-sun">
          <strong>Memory Rule:</strong> Prepositions belong to the verb—learn them as chunks: <em>vouloir + inf.</em> · <em>se forcer <strong>à</strong> + inf.</em> · <em>essayer <strong>de</strong> + inf.</em>
        </div>

        <div class="three-col">
          <div class="panel">
            <div class="panel-head bg-turq">Verb + Infinitive (Nothing)</div>
            <div class="panel-body">
              <strong>vouloir · pouvoir · devoir · aller · savoir · espérer · aimer · préférer</strong><br/><br/>
              • <em>Je veux écrire.</em><br/>
              • <em>J'espère réussir.</em><br/>
              • <em>Je vais parler.</em>
            </div>
          </div>
          <div class="panel">
            <div class="panel-head bg-sun dark">Verb + à + Infinitive</div>
            <div class="panel-body">
              <strong>se forcer à · réussir à · commencer à · apprendre à · se mettre à · continuer à · chercher à</strong><br/><br/>
              • <em>Je me force <strong>à</strong> écrire et <strong>à</strong> parler.</em><br/>
              • <em>Je réussis <strong>à</strong> obtenir le DELF.</em>
            </div>
          </div>
          <div class="panel">
            <div class="panel-head bg-ocean">Verb + de + Infinitive</div>
            <div class="panel-body">
              <strong>essayer de · décider de · arrêter de · finir de · oublier de · avoir envie de · avoir besoin de</strong><br/><br/>
              • <em>J'essaie <strong>de</strong> parler.</em><br/>
              • <em>J'arrête <strong>de</strong> traduire.</em>
            </div>
          </div>
        </div>

        <table>
          <tbody>
            <tr>
              <td style="width:185px;"><strong>Noun + de / à + infinitive</strong></td>
              <td>un défi <strong>d'</strong>écrire · mon objectif est <strong>de</strong> valider · une capacité <strong>à</strong> parler · une envie <strong>de</strong> voyager</td>
            </tr>
            <tr>
              <td><strong>pour / sans / avant de + inf.</strong></td>
              <td><em>pour développer</em> (in order to) · <em>sans traduire</em> (without) · <em>avant d'écrire</em> (before) — NEVER use <em>-ant</em> after these!</td>
            </tr>
            <tr>
              <td><strong>Repeat à / de for 2nd verb</strong></td>
              <td><em>ma capacité <strong>à</strong> parler et <strong>à</strong> écrire</em> · <em>réussir <strong>à</strong> obtenir ou <strong>à</strong> parler</em></td>
            </tr>
          </tbody>
        </table>

        <h3 class="sec-head">Time &amp; Duration: Pick the Exact Word</h3>
        <div class="cornell-grid">
          <div class="cue-col">
            <h4>Cornell Cues</h4>
            <div class="cue-item"><strong>How long it lasts?</strong><em>pendant</em> (NOT pour!)</div>
            <div class="cue-item"><strong>Time to finish?</strong><em>en</em> (en un mois)</div>
            <div class="cue-item"><strong>Still true now?</strong><em>depuis</em> (+ present)</div>
            <div class="cue-item"><strong>No preposition?</strong><em>cette semaine, ce soir, aujourd'hui, demain</em></div>
          </div>
          <div>
            <table>
              <thead>
                <tr><th style="width:66px;">Word</th><th style="width:130px;">Meaning</th><th>Example</th></tr>
              </thead>
              <tbody>
                <tr><td><strong>pendant</strong></td><td>how long an action lasts</td><td>J'écris <strong>pendant</strong> cinq minutes.</td></tr>
                <tr><td><strong>pour</strong></td><td>purpose, or a planned stay</td><td>Je lis <strong>pour</strong> apprendre. · Je pars <strong>pour</strong> deux semaines.</td></tr>
                <tr><td><strong>en</strong></td><td>time needed to complete</td><td>Je finis <strong>en</strong> cinq minutes. · Parler couramment <strong>en</strong> un mois.</td></tr>
                <tr><td><strong>dans</strong></td><td>how far in the future</td><td>Je commence <strong>dans</strong> cinq minutes. (<em>d'ici un mois</em> = by 1 month)</td></tr>
                <tr><td><strong>depuis</strong></td><td>started in past, still true</td><td>J'apprends le français <strong>depuis</strong> quatre ans.</td></tr>
                <tr><td><strong>il y a</strong></td><td>ago (completed past)</td><td>J'ai commencé <strong>il y a</strong> quatre ans.</td></tr>
              </tbody>
            </table>

            <div class="two-col">
              <div class="callout callout-pool" style="margin-bottom:0;">
                <strong>Zero-Preposition Time Words:</strong><br/>
                <em>cette semaine · ce matin · ce soir · aujourd'hui · demain · tous les jours · chaque jour · une fois par semaine</em>
              </div>
              <div class="callout callout-peach" style="margin-bottom:0;">
                <strong>4 Sessions of 5 Minutes:</strong><br/>
                <span class="wrong-line">✗ quatre fois en cinq minutes</span> (= within 5 min total)<br/>
                <span class="right-line">✓ quatre fois pendant cinq minutes</span> / <em>quatre séances de cinq minutes</em>
              </div>
            </div>
          </div>
        </div>

        <h3 class="sec-head">My Mistakes → Fixed</h3>
        <table>
          <tbody>
            <tr>
              <td class="wrong-line"><span class="mark-x">✗</span> écrire pour cinq minutes</td>
              <td class="right-line"><span class="mark-ok">✓</span> écrire pendant cinq minutes</td>
              <td class="wrong-line"><span class="mark-x">✗</span> capacité pour écrire</td>
              <td class="right-line"><span class="mark-ok">✓</span> capacité à écrire</td>
            </tr>
            <tr>
              <td class="wrong-line"><span class="mark-x">✗</span> en mois</td>
              <td class="right-line"><span class="mark-ok">✓</span> en un mois</td>
              <td class="wrong-line"><span class="mark-x">✗</span> j'espère (i manage) a achieve</td>
              <td class="right-line"><span class="mark-ok">✓</span> j'espère réussir à obtenir</td>
            </tr>
          </tbody>
        </table>
      </div>
      <div class="summary-band">
        <strong class="tag">Summary</strong>
        <span>Duration = pendant. Still ongoing = depuis. Purpose = pour + inf. Learn se forcer à, réussir à, essayer de, capacité à.</span>
      </div>
    </section>

    <!-- PAGE 7 -->
    <section class="page">
      <div class="page-body">
        <div class="banner bg-mint dark-text">
          <div>
            <h2>5 · NOUN + DE + NOUN &amp; NOUN GENDER</h2>
            <div class="sub">complément du nom (reverse English noun stacks) · contractions · gender &amp; partitive articles</div>
          </div>
          <div class="page-num">PAGE 7 / ${totalPages}</div>
        </div>

        <div class="callout callout-mint">
          <strong>Memory Trick (Right-to-Left):</strong> English puts the describing noun first (<em>study session</em>). French puts the main noun first + <strong>de</strong> + describing noun: <strong>une séance d'étude</strong>.
        </div>

        <div class="cornell-grid">
          <div class="cue-col">
            <h4>Cornell Cues</h4>
            <div class="cue-item"><strong>1. Which noun first?</strong>The main thing you're talking about.</div>
            <div class="cue-item"><strong>2. Article after de?</strong>Generic type = NO article. Specific = du/des/de la/de l'.</div>
            <div class="cue-item"><strong>3. Vowel rule?</strong>de + vowel → d'.</div>
            <div class="cue-item"><strong>4. What agrees?</strong>The FIRST (main) noun!</div>
            <div class="cue-item"><strong>5. de vs à vs en?</strong>de = content/topic<br/>à = purpose<br/>en = material.</div>
          </div>
          <div>
            <table>
              <thead>
                <tr><th style="width:92px;">Meaning</th><th>What 2nd Noun Tells You</th><th>Examples</th></tr>
              </thead>
              <tbody>
                <tr><td><strong>Type / Category</strong></td><td>what kind of thing it is</td><td>une salle de classe · une carte de crédit · une séance d'étude</td></tr>
                <tr><td><strong>Topic / Subject</strong></td><td>what it is about</td><td>un livre de grammaire · une règle de grammaire · un cours de français</td></tr>
                <tr><td><strong>Content / Qty</strong></td><td>what it holds</td><td>un verre d'eau · une liste d'objectifs · un kilo de pommes</td></tr>
                <tr><td><strong>Owner (No 's!)</strong></td><td>whose it is</td><td>la voiture de Marie · le cahier de mon ami <em>(use ma voiture if me)</em></td></tr>
                <tr><td><strong>Origin / Time</strong></td><td>where from / when</td><td>un vin de Bordeaux · le cours du soir · le journal du matin</td></tr>
              </tbody>
            </table>

            <div class="two-col">
              <div class="panel">
                <div class="panel-head bg-ocean">3 Rules for Noun + de + Noun</div>
                <div class="panel-body">
                  <ul>
                    <li><strong>A. Generic vs Specific:</strong> Generic type = NO article (<em>un cours de français</em>). Specific = article + contraction: <em>de+le → <strong>du</strong></em>, <em>de+les → <strong>des</strong></em>, <em>de la</em>, <em>de l'</em> (<em>la photo de la famille</em>).</li>
                    <li><strong>B. Vowel elision:</strong> <em>de → <strong>d'</strong></em> before vowel/silent h (<em>liste d'objectifs, séance d'étude</em>).</li>
                    <li><strong>C. Singular vs Plural:</strong> Generic label = singular (<em>salle de classe</em>). Holds multiple items = plural (<em>liste d'objectifs</em>).</li>
                    <li><strong>Agreement:</strong> Main noun rules! <em><strong>La liste</strong> d'objectifs <strong>est longue</strong>.</em></li>
                  </ul>
                </div>
              </div>
              <div class="panel">
                <div class="panel-head bg-saddle">de vs à vs en</div>
                <div class="panel-body">
                  <ul>
                    <li><strong>Noun + de + Noun:</strong> content, topic, owner<br/><em>une tasse <strong>de</strong> café</em> (has coffee inside)</li>
                    <li><strong>Noun + à + Noun:</strong> purpose / function<br/><em>une tasse <strong>à</strong> café</em> (designed for coffee)<br/><em>une brosse à dents · une machine à laver</em></li>
                    <li><strong>Noun + en + Noun:</strong> material<br/><em>une table <strong>en</strong> bois · un pull <strong>en</strong> laine</em></li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>

        <h3 class="sec-head">Noun Gender, Possessives &amp; Partitive Articles (Blue = Masc · Peach/Rose = Fem)</h3>
        <div class="two-col">
          <div class="callout callout-pool" style="margin-bottom:0;">
            <strong>Masculine (le / un / mon / ce / du):</strong><br/>
            • Languages: <strong>le français</strong> (mon français)<br/>
            • Common diary nouns: <strong>le défi, le niveau, le diplôme, l'objectif, le texte, le point faible, le vocabulaire</strong><br/>
            • Partitive ("some" / uncountable): <strong>du vocabulaire</strong> (never <span class="wrong-line">les vocabulaires</span>!)
          </div>
          <div class="callout callout-peach" style="margin-bottom:0;">
            <strong>Feminine (la / une / ma / cette / de la):</strong><br/>
            • Endings <strong>-tion / -sion / -té</strong>: <strong>la production, la compréhension, la capacité</strong> (ma production)<br/>
            • Common diary nouns: <strong>la grammaire, la règle, la faute, l'erreur, la séance, la liste, la semaine</strong><br/>
            • Adjectives agree: <em>ma production écrit<strong>e</strong> et oral<strong>e</strong> · très mauvais<strong>e</strong></em>
          </div>
        </div>

        <h3 class="sec-head" style="margin-top:7px;">My Mistakes → Fixed</h3>
        <table>
          <tbody>
            <tr>
              <td class="wrong-line"><span class="mark-x">✗</span> deux course session</td>
              <td class="right-line"><span class="mark-ok">✓</span> deux séances d'étude</td>
              <td class="wrong-line"><span class="mark-x">✗</span> mon liste ma target</td>
              <td class="right-line"><span class="mark-ok">✓</span> ma liste d'objectifs</td>
            </tr>
            <tr>
              <td class="wrong-line"><span class="mark-x">✗</span> mon production · le grammaire</td>
              <td class="right-line"><span class="mark-ok">✓</span> ma production · la grammaire</td>
              <td class="wrong-line"><span class="mark-x">✗</span> j'apprend les vocabulaires</td>
              <td class="right-line"><span class="mark-ok">✓</span> j'apprends du vocabulaire</td>
            </tr>
          </tbody>
        </table>
      </div>
      <div class="summary-band">
        <strong class="tag">Summary</strong>
        <span>Reverse English noun pairs with [Main Noun + de + Noun]. Learn le/la with every noun; vocabulaire is singular (du).</span>
      </div>
    </section>

    <!-- PAGE 8 -->
    <section class="page">
      <div class="page-body">
        <div class="banner bg-ocean">
          <div>
            <h2>6 · REFLEXIVE VERBS, ADVERBS IN -MENT &amp; SUBJUNCTIVE</h2>
            <div class="sub">everything behind « Je veux m'améliorer progressivement » and why you can't say « je veux il… »</div>
          </div>
          <div class="page-num">PAGE 8 / ${totalPages}</div>
        </div>

        <h3 class="sec-head">Part A · Reflexive Verbs After Vouloir / Aller / Pouvoir / Devoir</h3>
        <div class="two-col">
          <div class="panel">
            <div class="panel-head bg-ocean">Formula &amp; Placement</div>
            <div class="panel-body">
              <div class="mono" style="margin-bottom:4px;">Subject + vouloir (conj.) + <strong>pronoun</strong> + infinitive</div>
              • The pronoun <strong>matches the subject</strong> and sits <strong>right before the infinitive</strong>.<br/>
              • Drop <em>e</em> before a vowel: <strong>me → m' · te → t' · se → s'</strong>.<br/>
              • <strong>Negative:</strong> <em>Je <strong>ne</strong> veux <strong>pas</strong> m'arrêter.</em> (<em>ne…pas</em> wraps 1st verb).<br/>
              • <strong>s'améliorer</strong> (I improve myself) vs <strong>améliorer + COD</strong> (<em>améliorer mon français</em>).
            </div>
          </div>
          <table>
            <thead>
              <tr><th>Subject</th><th>With Vouloir / Aller</th><th>Watch Out!</th></tr>
            </thead>
            <tbody>
              <tr><td>je</td><td>Je veux <strong>m'</strong>améliorer. / Je vais <strong>me</strong> forcer.</td><td class="wrong-line">✗ Je veux me améliorer</td></tr>
              <tr><td>tu</td><td>Tu veux <strong>t'</strong>améliorer. / Tu dois <strong>te</strong> reposer.</td><td class="wrong-line">✗ Je veux s'améliorer</td></tr>
              <tr><td>il / elle</td><td>Il veut <strong>s'</strong>améliorer. / Elle va <strong>s'</strong>entraîner.</td><td class="wrong-line">✗ Je me veux améliorer</td></tr>
              <tr><td>nous / vous</td><td>Nous voulons <strong>nous</strong> améliorer. / Vous voulez <strong>vous</strong>…</td><td class="wrong-line">✗ Je veux améliorer moi</td></tr>
            </tbody>
          </table>
        </div>

        <h3 class="sec-head">Part B · Adverbs in -ment (How an Action Is Done)</h3>
        <div class="three-col">
          <div class="panel">
            <div class="panel-head bg-sun dark">1. Consonant → Fem + -ment</div>
            <div class="panel-body">
              • progressif → progressive → <strong>progressivement</strong><br/>
              • lent → lente → <strong>lentement</strong><br/>
              • doux → douce → <strong>doucement</strong><br/>
              • sérieux → sérieuse → <strong>sérieusement</strong><br/>
              • complet → complète → <strong>complètement</strong>
            </div>
          </div>
          <div class="panel">
            <div class="panel-head bg-turq">2. Vowel → Masc + -ment</div>
            <div class="panel-body">
              • vrai → <strong>vraiment</strong> (really)<br/>
              • poli → <strong>poliment</strong> (politely)<br/>
              • rapide → <strong>rapidement</strong> (quickly)<br/>
              • facile → <strong>facilement</strong> (easily)<br/>
              • simple → <strong>simplement</strong> (simply)
            </div>
          </div>
          <div class="panel">
            <div class="panel-head bg-azure">3. -ent / -ant &amp; Irregulars</div>
            <div class="panel-body">
              • -ent → <strong>-emment</strong>: évident → <strong>évidemment</strong>, récent → <strong>récemment</strong><br/>
              • -ant → <strong>-amment</strong>: courant → <strong>couramment</strong><br/>
              • <strong>Irregular:</strong> bon → <strong>bien</strong> · mauvais → <strong>mal</strong> · meilleur → <strong>mieux</strong> (<em>Je parle mieux</em>)
            </div>
          </div>
        </div>

        <h3 class="sec-head">Part C · Why You Can't Say « je veux il… » (Subjunctive!)</h3>
        <div class="callout callout-peach">
          English allows <em>"I want him to come / I want it to get better"</em>. French does <strong>NOT</strong>! When the subject changes after <em>vouloir / il faut / souhaiter / préférer / pour que / avant que</em>, you MUST use <strong>que + new subject + subjunctive</strong>.
        </div>

        <div class="two-col">
          <table>
            <thead>
              <tr><th>Situation</th><th>Structure</th><th>Example</th></tr>
            </thead>
            <tbody>
              <tr><td><strong>Same subject</strong></td><td>vouloir + infinitive</td><td>Je veux <strong>m'améliorer</strong>. <span class="wrong-line">(✗ Je veux que je…)</span></td></tr>
              <tr><td><strong>Different subject</strong></td><td>vouloir + <strong>que</strong> + subj.</td><td>Je veux <strong>que ma production s'améliore</strong>.</td></tr>
              <tr><td><strong>Different subject</strong></td><td>vouloir + <strong>que</strong> + subj.</td><td>Je veux <strong>que mon prof corrige</strong> mes textes.</td></tr>
              <tr><td><strong>WARNING (Indicative!)</strong></td><td>espérer que / penser que</td><td>J'espère <strong>que tu réussiras</strong>. <em>(NOT subjunctive!)</em></td></tr>
            </tbody>
          </table>

          <table>
            <thead>
              <tr><th>Subjunctive Formation</th><th>parler (ils parlent)</th><th>finir (ils finissent)</th><th>4 Key Irregulars (que je…)</th></tr>
            </thead>
            <tbody>
              <tr><td>que je / qu'il</td><td>parl<strong>e</strong></td><td>finiss<strong>e</strong></td><td>être → <strong>sois / soit</strong></td></tr>
              <tr><td>que tu</td><td>parl<strong>es</strong></td><td>finiss<strong>es</strong></td><td>avoir → <strong>aie / ait</strong></td></tr>
              <tr><td>que nous</td><td>parl<strong>ions</strong></td><td>finiss<strong>ions</strong></td><td>aller → <strong>aille / aille</strong></td></tr>
              <tr><td>que vous / qu'ils</td><td>parl<strong>iez</strong> / parl<strong>ent</strong></td><td>finiss<strong>iez</strong> / finiss<strong>ent</strong></td><td>faire → <strong>fasse / fasse</strong></td></tr>
            </tbody>
          </table>
        </div>
      </div>
      <div class="summary-band">
        <strong class="tag">Summary</strong>
        <span>Pronoun matches subject &amp; sits before infinitive (m'améliorer). Different subject after vouloir = que + subjunctive.</span>
      </div>
    </section>

    <!-- PAGE 9 -->
    <section class="page">
      <div class="page-body">
        <div class="banner bg-saddle">
          <div>
            <h2>7 · GÉRONDIF (EN + -ANT), QUI / QUE &amp; NATURAL UPGRADES</h2>
            <div class="sub">"by doing / while doing" · relative clauses · stopping word-for-word English translations</div>
          </div>
          <div class="page-num">PAGE 9 / ${totalPages}</div>
        </div>

        <h3 class="sec-head">Part A · The Gérondif (en + -ant): Answering « Comment ? » (By / While Doing)</h3>
        <div class="cornell-grid">
          <div class="cue-col">
            <h4>3-Step Formula</h4>
            <div class="cue-item"><strong>Step 1</strong>Take <strong>nous</strong> present (<em>nous écoutons</em>).</div>
            <div class="cue-item"><strong>Step 2</strong>Drop <strong>-ons</strong> (<em>écout-</em>).</div>
            <div class="cue-item"><strong>Step 3</strong>Add <strong>-ant</strong> &amp; put <strong>en</strong> in front → <strong>en écoutant</strong>.</div>
            <div class="cue-item"><strong>3 Exceptions</strong><em>en étant</em> (être)<br/><em>en ayant</em> (avoir)<br/><em>en sachant</em> (savoir)</div>
          </div>
          <div>
            <div class="two-col">
              <table>
                <thead><tr><th>Verb</th><th>nous present</th><th>Gérondif</th></tr></thead>
                <tbody>
                  <tr><td>écouter / lire</td><td>écoutons / lisons</td><td><strong>en écoutant · en lisant</strong></td></tr>
                  <tr><td>écrire / parler</td><td>écrivons / parlons</td><td><strong>en écrivant · en parlant</strong></td></tr>
                  <tr><td>apprendre / faire</td><td>apprenons / faisons</td><td><strong>en apprenant · en faisant</strong></td></tr>
                  <tr><td>manger / commencer</td><td>mangeons / commençons</td><td><strong>en mangeant · en commençant</strong></td></tr>
                </tbody>
              </table>
              <div class="panel">
                <div class="panel-head bg-ocean">4 Golden Rules + Preposition Trap</div>
                <div class="panel-body">
                  <ul>
                    <li><strong>1. Same subject:</strong> both verbs share the same doer.</li>
                    <li><strong>2. Invariable:</strong> never adds -s or -e (<em>Elles lisent en écoutant</em>).</li>
                    <li><strong>3. Repeat <em>en</em>:</strong> <em>en écoutant et <strong>en</strong> lisant</em>.</li>
                    <li><strong>4. Reflexive matches subject:</strong> <em>Je progresse <strong>en me forçant</strong></em>.</li>
                    <li><strong>TRAP:</strong> ONLY <em>en</em> takes <em>-ant</em>! Use <strong>infinitive</strong> after <em>pour écouter, sans traduire, avant d'écrire</em>!</li>
                  </ul>
                </div>
              </div>
            </div>
            <div class="callout callout-cookie">
              <strong>Original mistake:</strong> <span class="wrong-line">✗ en écoute bien et lire</span> → <span class="right-line">✓ J'améliore ma compréhension en écoutant et en lisant.</span>
            </div>
          </div>
        </div>

        <h3 class="sec-head">Part B · Relative Pronouns QUI vs QUE (Linking Clauses Cleanly)</h3>
        <div class="two-col">
          <table>
            <thead><tr><th style="width:45px;">Word</th><th>Role in Second Clause</th><th>Example</th></tr></thead>
            <tbody>
              <tr><td><strong>qui</strong></td><td>Noun is the <strong>SUBJECT</strong> of the next verb</td><td>Les mots <strong>qui</strong> sont faciles (<em>the words are easy</em>)</td></tr>
              <tr><td><strong>que</strong></td><td>Noun is the <strong>OBJECT</strong> + new subject follows</td><td>Les mots <strong>que je</strong> comprends déjà (<em>I understand the words</em>)</td></tr>
            </tbody>
          </table>
          <div class="callout callout-sun" style="margin-bottom:0;">
            <strong>Adverb Position &amp; Avant vs Déjà:</strong><br/>
            • <strong>avant</strong> = before · <strong>déjà</strong> = already.<br/>
            • Short adverbs (<em>déjà, aussi, beaucoup</em>) sit <strong>right after the conjugated verb</strong>: <em>je comprends déjà · je veux aussi écrire</em>.
          </div>
        </div>

        <h3 class="sec-head">Part C · Natural French Upgrades (Stop Translating Word-for-Word!)</h3>
        <table>
          <thead>
            <tr><th>English Habit / Trap</th><th>Natural French</th><th>Nuance to Remember</th></tr>
          </thead>
          <tbody>
            <tr><td>target / course session / failure / weakness</td><td><strong>objectif · séance d'étude · erreur (faute) · point faible</strong></td><td><em>faute</em> is standard for language mistakes (<em>faute de grammaire</em>).</td></tr>
            <tr><td>make my French better / terrible</td><td><strong>améliorer mon français · très mauvaise</strong></td><td><em>terrible</em> means "awesome" in casual French! Use <em>mauvaise / nulle</em>.</td></tr>
            <tr><td>know (person/thing) vs know (fact/skill)</td><td><strong>connaître</strong> (<em>mes points faibles</em>) vs <strong>savoir</strong> (<em>que… / nager</em>)</td><td><em>connaître</em> takes a direct noun; <em>savoir</em> takes a clause or infinitive.</td></tr>
            <tr><td>take / pass / obtain an exam</td><td><strong>passer</strong> (sit exam) · <strong>réussir</strong> (pass) · <strong>obtenir</strong> (earn)</td><td><em>J'espère réussir à obtenir le DELF B1.</em></td></tr>
            <tr><td>Stuck on a word in brackets?</td><td>Explain around it in <strong>simple French</strong>!</td><td>e.g., "weakness" → <em>ce que je fais mal</em> (DELF oral skill!).</td></tr>
          </tbody>
        </table>
      </div>
      <div class="summary-band">
        <strong class="tag">Summary</strong>
        <span>en + (nous - ons + ant) = by/while doing. Other prepositions = infinitive. qui + verb; que + new subject + verb.</span>
      </div>
    </section>

    <!-- PAGE 10 -->
    <section class="page">
      <div class="page-body">
        <div class="banner bg-azure">
          <div>
            <h2>8 · QUICK-FIRE PRACTICE DRILLS &amp; ANSWER KEY</h2>
            <div class="sub">active recall (Jin &amp; Webb 2024: recall tests g = 1.07 vs recognition 0.50) · cover the bottom box when practicing</div>
          </div>
          <div class="page-num">PAGE 10 / ${totalPages}</div>
        </div>

        <div class="two-col">
          <div class="panel">
            <div class="panel-head bg-ocean">Drill 1 · Verbs &amp; Prepositions (8 items)</div>
            <div class="panel-body">${drillsHtml('verbs-prepositions')}</div>
          </div>
          <div class="panel">
            <div class="panel-head bg-turq">Drill 2 · COD / COI &amp; Noun + de + Noun (8 items)</div>
            <div class="panel-body">${drillsHtml('cod-coi-noun')}</div>
          </div>
        </div>

        <div class="panel" style="margin-bottom:7px;">
          <div class="panel-head bg-sun dark">Drill 3 · Reflexive, -ment, Subjunctive, Gérondif &amp; qui / que (6 items)</div>
          <div class="panel-body" style="display:grid;grid-template-columns:1fr 1fr;gap:4px 14px;">
            ${drillsHtml('advanced-structures')}
          </div>
        </div>

        <h3 class="sec-head">Answer Key (Fold Under When Testing Yourself!)</h3>
        <div class="key-grid">
          ${answerKeyHtml}
        </div>
      </div>
      <div class="summary-band">
        <strong class="tag">Summary</strong>
        <span>Do these blind on D+3 and D+7. Circle any item you miss and re-read that page number before writing.</span>
      </div>
    </section>

    <!-- PAGE 11 -->
    <section class="page">
      <div class="page-body">
        <div class="banner bg-turq">
          <div>
            <h2>9 · MY DAILY 15-MINUTE DIARY WORKSHEET</h2>
            <div class="sub">print multiple copies of this page · 10 min write + 2 min mark + 3 min fix</div>
          </div>
          <div class="page-num">PAGE 11 / ${totalPages}</div>
        </div>

        <div class="meta-strip">
          <div class="meta-card mc-sun"><strong>Date</strong>__________________________</div>
          <div class="meta-card mc-turq"><strong>Timer</strong>10 min write · 2 min mark · 3 min fix</div>
          <div class="meta-card mc-peach"><strong>Today's 1 Focus Pattern</strong>☐ Verbs  ☐ Gender  ☐ Preps  ☐ COD/COI  ☐ Links</div>
        </div>

        <div class="callout callout-pool">
          <strong>Warm-Up Sentence Skeletons (Complete 2 Before Free-Writing):</strong><br/>
          1. <em>Aujourd'hui, je _________________________ pendant _______________ pour _________________________.</em><br/>
          2. <em>Je veux _________________________ en _________________________ (en + -ant) et _________________________.</em>
        </div>

        <h3 class="sec-head">Step 1 · 10-Minute Free Write (French Only — Explain Unknown Words in Simple French!)</h3>
        <div class="lined-box">
          ${Array.from({ length: 12 }).map(() => '<div class="ruled-line"></div>').join('')}
        </div>

        <h3 class="sec-head">Step 2 · 5-Minute Fix-It Audit (Mark Verbs &amp; Objects, Then Diagnose Why!)</h3>
        <table>
          <thead>
            <tr>
              <th style="width:34%;">What I Wrote</th>
              <th style="width:36%;">Corrected French</th>
              <th>Why? (Which Pattern / Page?)</th>
            </tr>
          </thead>
          <tbody>
            ${Array.from({ length: 5 }).map(() => '<tr><td style="height:24px;"></td><td></td><td></td></tr>').join('')}
          </tbody>
        </table>

        <div class="callout callout-sun" style="margin-bottom:0;">
          <strong>Final 60-Second Proofread Checklist:</strong>
          ☐ Every <em>je</em> verb conjugated (-e / -s / -x)? &nbsp;
          ☐ Noun gender checked (<em>le/la · mon/ma · du/de la</em>)? &nbsp;
          ☐ <em>chercher / attendre / écouter / regarder</em> without <em>pour/à</em>? &nbsp;
          ☐ <em>pendant</em> for duration? &nbsp;
          ☐ Different subject after <em>vouloir</em> uses <em>que + subjunctive</em>?
        </div>
      </div>
      <div class="summary-band">
        <strong class="tag">Summary</strong>
        <span>One small pattern practiced daily beats memorizing ten rules at once. Bon courage !</span>
      </div>
    </section>

    <!-- PAGE 12: ENTRY #2 YSL 11 SENTENCES -->
    <section class="page" style="padding:7.5mm 10mm 7mm;">
      <div class="page-body">
        <div class="banner bg-cobalt" style="padding:6px 11px;margin-bottom:5px;">
          <div>
            <h2 style="font-size:13.5pt;">ENTRY #2 · YVES SAINT LAURENT SUMMARY (ALL 11 SENTENCES)</h2>
            <div class="sub" style="font-size:8pt;">Sun, 6 Dec 2026 · Session 2 (15-min video summary) · what I wrote vs. clean French &amp; parse notes</div>
          </div>
          <div class="page-num">PAGE 12 / ${totalPages}</div>
        </div>

        <div class="callout callout-pool" style="font-size:7.3pt;margin-bottom:4px;padding:4px 8px;">
          <strong>Parse Order:</strong> <span class="mono" style="font-size:7.3pt;">S (who) + V (verb) + COD (quoi/qui, no prep) + COI (à/de + person) + CC (time/place/reason)</span> — e.g. <em>Il propose ses dessins à Christian Dior en 1955.</em>
        </div>

        <table class="glossary-table ysl-table" style="margin-bottom:6px;">
          <thead>
            <tr>
              <th style="width:22px;text-align:center;background:var(--deep-cobalt);">#</th>
              <th style="width:44%;background:var(--deep-cobalt);">What I Wrote (Original Mistake)</th>
              <th style="background:var(--deep-cobalt);">Clean Natural French &amp; Key Fixes</th>
              <th style="width:48px;text-align:center;background:var(--deep-cobalt);">Ref</th>
            </tr>
          </thead>
          <tbody>
            ${yslRowsHtml}
          </tbody>
        </table>

        <div class="callout callout-sun" style="margin-bottom:0;padding:5px 8px;font-size:7.3pt;line-height:1.3;">
          <strong style="color:#84572F;">Session 1 → Session 2 Progress Check:</strong>
          Big win — your present-tense <em>je</em> endings (<em>je regarde, j'apprends, je travaille</em>) and connectors (<em>car, parce que</em>) improved! Lock in 4 habits on Pages 13–16:
          <strong>(1)</strong> noun gender (<em>la vidéo, une personne</em>), <strong>(2)</strong> <em>que</em> vs <em>si</em>, <strong>(3)</strong> place prepositions (<em>à Paris, dans le monde</em>), and <strong>(4)</strong> elision &amp; accents (<em>qu'il, s'il, très</em>).
        </div>
      </div>
      <div class="summary-band">
        <strong class="tag">Summary</strong>
        <span>YSL Entry #2 shows stronger je-endings (je regarde, j'apprends, je travaille). Top fixes: gender, que vs si, prepositions, elision, accents.</span>
      </div>
    </section>

    <!-- PAGE 13: ENTRY #2 CLEAN VERSION, WORKED BIO EXAMPLES & 12-FACT TIMELINE -->
    <section class="page" style="padding:8mm 10mm 7.5mm;">
      <div class="page-body">
        <div class="banner bg-turq" style="padding:6px 11px;margin-bottom:6px;">
          <div>
            <h2 style="font-size:13.5pt;">ENTRY #2 · CLEAN BIO, WORKED TENSE EXAMPLES &amp; 12-FACT TIMELINE</h2>
            <div class="sub" style="font-size:7.8pt;">read-aloud clean text · passé composé vs imparfait contrasts · video fact-check · 1936–2008 timeline + guided retry stems</div>
          </div>
          <div class="page-num">PAGE 13 / ${totalPages}</div>
        </div>

        <div class="two-col" style="margin-bottom:5px;gap:6px;">
          <div class="panel">
            <div class="panel-head bg-azure" style="padding:3.5px 7px;font-size:8.2pt;">1. Your Clean Version (Read Aloud Daily)</div>
            <div class="panel-body" style="font-size:7.1pt;line-height:1.28;padding:5px 7px;">
              <p style="margin:0 0 4px;">${escapeHtml(YSL_CLEAN_VERSION[0])}</p>
              <p style="margin:0;">${escapeHtml(YSL_CLEAN_VERSION[1])}</p>
            </div>
          </div>
          <div>
            <div class="panel" style="margin-bottom:5px;">
              <div class="panel-head bg-ocean" style="padding:3.5px 7px;font-size:8.2pt;">2. Past-Tense Biography Model (Passé Composé + Imparfait)</div>
              <div class="panel-body" style="font-size:7.1pt;line-height:1.28;padding:5px 7px;">
                ${escapeHtml(YSL_PAST_BIO_MODEL)}<br/>
                <strong style="color:#0D2E92;">Rule check:</strong> est né, a remporté, l'a embauché, a travaillé = finished actions · était = background · l' goes before helper a!
              </div>
            </div>
            <div class="panel">
              <div class="panel-head bg-saddle" style="padding:3.5px 7px;font-size:8.2pt;">3. Video Content Fact-Check (1936–2008)</div>
              <div class="panel-body" style="font-size:6.9pt;line-height:1.26;padding:4px 7px;">
                • <strong>Accurate:</strong> Born in Oran, Algeria (1936) in a <em>famille aisée</em>; won dress contests; worked for Dior.<br/>
                • <strong>Fact fix:</strong> Left couture school after a few months; sent sketches to <em>Michel de Brunhoff</em> (Vogue) → introduced to Dior (1955).<br/>
                • <strong>Milestones:</strong> Met Pierre Bergé (1958, partners), Trapèze (1958), fired (1960), YSL house (1961), Smoking (1966).
              </div>
            </div>
          </div>
        </div>

        <h3 class="sec-head" style="margin:3px 0 4px;font-size:9.3pt;">4. Worked Bio Grammar Examples — Why Each Tense &amp; Pronoun Fits</h3>
        <div class="ysl-ex-grid">
          ${yslBioExamplesHtml}
        </div>

        <h3 class="sec-head" style="margin:3px 0 4px;font-size:9.3pt;">5. 12 Timeline Facts (1936–2008) &amp; Guided 5-Min Retry Stems</h3>
        <table class="glossary-table" style="font-size:6.8pt;margin-bottom:5px;">
          <thead>
            <tr>
              <th style="width:52px;text-align:center;padding:2.5px 4px;font-size:7.2pt;">When</th>
              <th style="width:36%;padding:2.5px 5px;font-size:7.2pt;">Fact from Video</th>
              <th style="padding:2.5px 5px;font-size:7.2pt;">Natural French Model Sentence (Passé Composé)</th>
            </tr>
          </thead>
          <tbody>
            ${yslTimelineHtml}
          </tbody>
        </table>

        <div class="callout callout-sun" style="margin-bottom:0;padding:5px 8px;font-size:6.9pt;line-height:1.28;">
          <strong style="color:#84572F;display:block;margin-bottom:2px;">Quick Warm-Up · Complete These 4 Bio Stems Before Your Next 5-Min Rewrite:</strong>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:2px 10px;">
            ${yslRetryStemsHtml}
          </div>
        </div>
      </div>
      <div class="summary-band" style="margin-top:4px;padding:5px 9px;font-size:8.1pt;">
        <strong class="tag">Summary</strong>
        <span>Use passé composé for completed bio events (est né, a remporté, l'a embauché); use imparfait for background (était, traversait).</span>
      </div>
    </section>

    <!-- PAGE 14: ENTRY #2 COMPACT GUIDE I -->
    <section class="page" style="padding:8mm 10mm 7.5mm;">
      <div class="page-body">
        <div class="banner bg-ocean" style="padding:6px 11px;margin-bottom:6px;">
          <div>
            <h2 style="font-size:13.5pt;">ENTRY #2 COMPACT GUIDE I · 7 PATTERNS, NO CONTINUOUS &amp; PAST TENSES</h2>
            <div class="sub" style="font-size:7.8pt;">why je suis regarder breaks · passé composé (avoir/être + Vandertramp) · imparfait · futur · 13 bracket fixes + worked examples</div>
          </div>
          <div class="page-num">PAGE 14 / ${totalPages}</div>
        </div>

        <h3 class="sec-head" style="margin:4px 0 5px;font-size:9.6pt;">Part A · The 7 Recurring Patterns in Entry #2 (YSL)</h3>
        <table class="glossary-table" style="font-size:7.2pt;margin-bottom:7px;">
          <thead>
            <tr>
              <th style="width:20px;text-align:center;background:var(--deep-cobalt);padding:3.5px 4px;font-size:7.5pt;">#</th>
              <th style="width:118px;background:var(--deep-cobalt);padding:3.5px 5px;font-size:7.5pt;">Pattern</th>
              <th style="width:38%;background:var(--deep-cobalt);padding:3.5px 5px;font-size:7.5pt;">I Wrote → Clean French</th>
              <th style="background:var(--deep-cobalt);padding:3.5px 5px;font-size:7.5pt;">One-Line Rule</th>
            </tr>
          </thead>
          <tbody>
            ${yslPatternRowsHtml}
          </tbody>
        </table>

        <div class="two-col" style="margin-bottom:7px;gap:7px;">
          <div class="panel">
            <div class="panel-head bg-sun dark" style="padding:4px 7px;font-size:8.4pt;">Part B · Rule 1: NO Continuous Tense (4 Real Fixes)</div>
            <div class="panel-body" style="font-size:7.3pt;line-height:1.32;padding:6px 8px;">
              <strong>Rule:</strong> NEVER put <em>être + infinitive</em> (<span class="wrong-line">✗ je suis regarder · il est avoir</span>). Pick one:<br/>
              <div style="display:grid;grid-template-columns:1fr 1fr;gap:4px;margin:5px 0;">
                <div style="background:var(--tint-sun);padding:4.5px;border-radius:4px;border:1px solid rgba(241,168,5,0.45);"><strong>1. Simple Présent:</strong> <em>Je regarde · Il traverse une crise.</em></div>
                <div style="background:var(--tint-ocean);padding:4.5px;border-radius:4px;border:1px solid rgba(30,128,160,0.45);"><strong>2. Right now:</strong> <em>Je suis <strong>en train de</strong> regarder.</em></div>
                <div style="background:var(--tint-mint);padding:4.5px;border-radius:4px;border:1px solid var(--breeze-sage);"><strong>3. While (same subj.):</strong> <em>J'apprends <strong>en regardant</strong>.</em></div>
                <div style="background:var(--tint-cookie);padding:4.5px;border-radius:4px;border:1px solid rgba(132,87,47,0.45);"><strong>4. While (2 subjs / past):</strong> <em>Pendant qu'il créait…</em></div>
              </div>
              <div style="border-top:1px dashed #CBE2E8;padding-top:4px;">
                <span class="wrong-line">✗ quand je suis regarder</span> → <span class="right-line">✓ en regardant la vidéo</span> (same subject)<br/>
                <span class="wrong-line">✗ l'Algérie est en temp difficile</span> → <span class="right-line">✓ l'Algérie traverse / traversait une période difficile</span>
              </div>
            </div>
          </div>

          <div class="panel">
            <div class="panel-head bg-azure" style="padding:4px 7px;font-size:8.4pt;">Part C · Rule 2: Passé Composé (avoir/être) + Imparfait + Futur</div>
            <div class="panel-body" style="font-size:7.25pt;line-height:1.32;padding:6px 8px;">
              <strong>1. Passé Composé (event):</strong> <em>avoir</em> (or <em>être</em>) + past part. (<em>-é, -i, -u; fait, eu, été, pris, appris, mis, vu, pu, su, né, mort</em>).<br/>
              <strong>2. 16 Être Verbs (Dr &amp; Mrs Vandertramp) + Reflexives:</strong> Devenir, Revenir, Monter, Rester, Sortir, Venir, Aller, <strong>Naître (est né)</strong>, Descendre, Entrer, Rentrer, Tomber, Retourner, Arriver, <strong>Mourir (est mort)</strong>, Partir + <em>se tromper</em>. Agreement: <em>elle est née, ils sont nés, elle s'est trompée</em>.<br/>
              <strong>3. Imparfait (scene / habit / was-ing):</strong> <em>nous</em> stem + <em>-ais/-ais/-ait/-ions/-iez/-aient</em> (être = <strong>ét-</strong> → <em>était</em>).<br/>
              <strong>4. Futur Simple:</strong> inf. + <em>-ai/-as/-a/-ons/-ez/-ont</em> (irregs: <em>serai, aurai, pourrai, saurai</em>).
            </div>
          </div>
        </div>

        <div class="panel" style="margin-bottom:0;">
          <div class="panel-head bg-mint dark" style="padding:4px 7px;font-size:8.4pt;">Part D · Worked Tense Contrasts &amp; All 13 English Bracket Upgrades</div>
          <div class="panel-body" style="font-size:7.15pt;line-height:1.3;padding:6px 8px;display:grid;grid-template-columns:1fr 1.05fr;gap:8px;">
            <div style="border-right:1px solid #CBE2E8;padding-right:8px;">
              <strong style="color:#0D2E92;display:block;margin-bottom:3px;">Worked Tense Examples (Mistake → Natural French):</strong>
              <div style="margin-bottom:2px;"><span class="wrong-line">✗ Hier je regarde la vidéo.</span> → <span class="right-line">✓ Hier, j'ai regardé la vidéo.</span> (finished = PC)</div>
              <div style="margin-bottom:2px;"><span class="wrong-line">✗ Il a né en 1936 et a mort en 2008.</span> → <span class="right-line">✓ Il est né en 1936 et est mort en 2008.</span> (être verbs)</div>
              <div style="margin-bottom:2px;"><span class="wrong-line">✗ En 1958, la mode est stricte.</span> → <span class="right-line">✓ En 1958, la mode était stricte.</span> (era = imparfait)</div>
              <div style="margin-bottom:2px;"><span class="wrong-line">✗ En 1960, il traverse une crise et est licencié.</span> → <span class="right-line">✓ En 1960, il traversait une crise et a été licencié.</span> (scene vs event)</div>
              <div style="margin-bottom:2px;"><span class="wrong-line">✗ Si je travaille, je voudrais réussir.</span> → <span class="right-line">✓ Si je travaille, je pourrai réussir.</span> (si + prés. → futur)</div>
              <div><span class="wrong-line">✗ Je veux travailler pour accomplir progrès.</span> → <span class="right-line">✓ Je veux travailler pour progresser.</span> (pour + inf.)</div>
            </div>
            <div>
              <strong style="color:#0D2E92;display:block;margin-bottom:3px;">All 13 English Brackets Converted to Natural French:</strong>
              <div style="display:grid;grid-template-columns:1fr 1fr;gap:2px 6px;">
                ${YSL_BRACKET_FIXES.map((b) => `<div><strong style="color:#84572F;">${escapeHtml(b.bracket)}:</strong> ${escapeHtml(b.french)}</div>`).join('')}
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="summary-band" style="margin-top:4px;padding:5px 9px;font-size:8.1pt;">
        <strong class="tag">Summary</strong>
        <span>French has NO "être + infinitive" (-ing). Completed = passé composé; background/was-ing = imparfait; real future after si = futur simple.</span>
      </div>
    </section>

    <!-- PAGE 15: ENTRY #2 COMPACT GUIDE II -->
    <section class="page" style="padding:8mm 10mm 7.5mm;">
      <div class="page-body">
        <div class="banner bg-sun dark-text" style="padding:6px 11px;margin-bottom:6px;">
          <div>
            <h2 style="font-size:13.5pt;">ENTRY #2 COMPACT GUIDE II · QUE/SI, SOUNDS, PREPOSITIONS, BAGS &amp; TRAPS</h2>
            <div class="sub" style="font-size:7.8pt;">que vs si + 3 patterns · elision &amp; 7 sound-alikes · place/time map · BAGS · c'est/il est · false friends · 6 worked contrasts</div>
          </div>
          <div class="page-num">PAGE 15 / ${totalPages}</div>
        </div>

        <div class="two-col" style="margin-bottom:6px;gap:7px;">
          <div class="panel">
            <div class="panel-head bg-azure" style="padding:4px 7px;font-size:8.3pt;">1. QUE ('that') vs SI ('if/whether') + 3 Patterns w/ Examples</div>
            <div class="panel-body" style="font-size:7.4pt;line-height:1.3;padding:6px 8px;">
              • <strong>Que = "that"</strong> (mandatory after <em>penser/apprendre/savoir</em>; repeat after <em>et</em>): <span class="right-line">J'apprends qu'il est né à Oran et qu'il a réussi.</span><br/>
              • <strong>Si = "if/whether"</strong>: <span class="right-line">Je ne sais pas s'il est marié. · Je pense que si je travaille…</span>
              <table class="glossary-table" style="font-size:7.1pt;margin:5px 0;">
                <thead><tr><th style="padding:2.5px 5px;font-size:7.3pt;">Type</th><th style="padding:2.5px 5px;font-size:7.3pt;">Pattern</th><th style="padding:2.5px 5px;font-size:7.3pt;">Worked Example</th></tr></thead>
                <tbody>
                  <tr><td style="padding:2.5px 5px;"><strong>Real</strong></td><td style="padding:2.5px 5px;">si + prés. → prés./futur</td><td style="padding:2.5px 5px;">Si je travaille, je peux / pourrai gagner.</td></tr>
                  <tr><td style="padding:2.5px 5px;"><strong>Imagined</strong></td><td style="padding:2.5px 5px;">si + imparf. → cond.</td><td style="padding:2.5px 5px;">Si j'avais son talent, je créerais une marque.</td></tr>
                  <tr><td style="padding:2.5px 5px;"><strong>Past</strong></td><td style="padding:2.5px 5px;">si + p.-q.-p. → cond. passé</td><td style="padding:2.5px 5px;">Si Dior n'était pas mort, Yves serait resté.</td></tr>
                </tbody>
              </table>
              <strong style="color:#B91C1C;">Rule:</strong> NEVER futur or conditionnel right after "if"-si!
            </div>
          </div>

          <div class="panel">
            <div class="panel-head bg-turq" style="padding:4px 7px;font-size:8.3pt;">2. Elision &amp; 7 Sound-Alike Tests With Contrast Examples</div>
            <div class="panel-body" style="font-size:7.3pt;line-height:1.28;padding:6px 8px;">
              <strong>Elision:</strong> <em>je, me, te, se, ne, le, la, de, que, ce</em> → <em>j', qu', d'Yves, l'école</em>. <strong>Si</strong> elides ONLY before <em>il/ils</em> (<strong>s'il</strong>, NEVER <em>si elle/si on</em>).
              <table class="glossary-table" style="font-size:7.05pt;margin:4px 0 0;">
                <thead><tr><th style="padding:2.5px 5px;font-size:7.2pt;">Pair</th><th style="padding:2.5px 5px;font-size:7.2pt;">Test &amp; Worked Example</th></tr></thead>
                <tbody>
                  <tr><td style="padding:2px 5px;"><strong>a / à</strong></td><td style="padding:2px 5px;"><em>avait</em>? → Il <strong>a</strong> réussi <strong>à</strong> 17 ans (<em>à vivre</em>).</td></tr>
                  <tr><td style="padding:2px 5px;"><strong>ont / on</strong></td><td style="padding:2px 5px;"><em>avaient</em>? → Ils <strong>ont</strong> du mal · <strong>On</strong> regarde (= nous).</td></tr>
                  <tr><td style="padding:2px 5px;"><strong>est / et</strong></td><td style="padding:2px 5px;"><em>était</em>? → Il <strong>est</strong> jeune <strong>et</strong> très talentueux.</td></tr>
                  <tr><td style="padding:2px 5px;"><strong>son / sont</strong></td><td style="padding:2px 5px;"><em>étaient</em>? → <strong>Son</strong> style plaît · Ses robes <strong>sont</strong> belles.</td></tr>
                  <tr><td style="padding:2px 5px;"><strong>ou / où</strong></td><td style="padding:2px 5px;"><em>ou bien</em>? → À Paris <strong>ou</strong> à Oran, là <strong>où</strong> il est né.</td></tr>
                  <tr><td style="padding:2px 5px;"><strong>ses/ces/c'est</strong></td><td style="padding:2px 5px;"><strong>Ses</strong> dessins · <strong>Ces</strong> robes · <strong>C'est</strong> un vrai génie.</td></tr>
                  <tr><td style="padding:2px 5px;"><strong>ce / se</strong></td><td style="padding:2px 5px;"><strong>Ce</strong> pays traverse une crise · Il ne <strong>se</strong> trompe pas.</td></tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div class="two-col" style="margin-bottom:6px;gap:7px;">
          <div class="panel">
            <div class="panel-head bg-ocean" style="padding:4px 7px;font-size:8.3pt;">3. Place Prepositions (Never 'en Paris' or 'en la monde'!)</div>
            <div class="panel-body" style="padding:5px 8px;">
              <table class="glossary-table" style="font-size:7.2pt;margin-bottom:0;">
                <thead><tr><th style="padding:2.5px 5px;font-size:7.3pt;">Place</th><th style="padding:2.5px 5px;font-size:7.3pt;">Rule + Fix Example</th></tr></thead>
                <tbody>
                  <tr><td style="padding:2.5px 5px;"><strong>City</strong></td><td style="padding:2.5px 5px;"><strong>à</strong> + city → <span class="right-line">à Paris, à Oran</span> (<span class="wrong-line">✗ en Paris</span>)</td></tr>
                  <tr><td style="padding:2.5px 5px;"><strong>Fem/Vowel Country</strong></td><td style="padding:2.5px 5px;"><strong>en</strong> (no article!) → <span class="right-line">en Algérie, en France</span></td></tr>
                  <tr><td style="padding:2.5px 5px;"><strong>Masc./Pl. Country</strong></td><td style="padding:2.5px 5px;"><strong>au</strong> (m.) / <strong>aux</strong> (pl.) → <span class="right-line">au Maroc, aux États-Unis</span></td></tr>
                  <tr><td style="padding:2.5px 5px;"><strong>From Place</strong></td><td style="padding:2.5px 5px;"><strong>de/d'</strong> (f.), <strong>du</strong> (m.) → <span class="right-line">d'Algérie, du Maroc</span></td></tr>
                  <tr><td style="padding:2.5px 5px;"><strong>Inside (w/ art.)</strong></td><td style="padding:2.5px 5px;"><strong>dans</strong> + art. → <span class="right-line">dans une famille, dans le monde</span> (<span class="wrong-line">✗ en la</span>)</td></tr>
                </tbody>
              </table>
            </div>
          </div>

          <div class="panel">
            <div class="panel-head bg-saddle" style="padding:4px 7px;font-size:8.3pt;">4. Time, Topic &amp; Verbs English Merges</div>
            <div class="panel-body" style="padding:5px 8px;">
              <table class="glossary-table" style="font-size:7.2pt;margin-bottom:0;">
                <thead><tr><th style="background:var(--saddle-brown);padding:2.5px 5px;font-size:7.3pt;">Idea</th><th style="background:var(--saddle-brown);padding:2.5px 5px;font-size:7.3pt;">French + Contrast Example</th></tr></thead>
                <tbody>
                  <tr><td style="padding:2.5px 5px;"><strong>Date/Year/Age</strong></td><td style="padding:2.5px 5px;"><strong>le</strong> 1er août 1936 · <strong>en</strong> 1953 · <strong>à</strong> 17 ans</td></tr>
                  <tr><td style="padding:2.5px 5px;"><strong>Duration/Still</strong></td><td style="padding:2.5px 5px;"><strong>pendant</strong> 2 ans (finished) · <strong>depuis</strong> 1954 (still)</td></tr>
                  <tr><td style="padding:2.5px 5px;"><strong>Time / About</strong></td><td style="padding:2.5px 5px;"><strong>à cette époque</strong> · <strong>parler d'</strong>YSL · vidéo <strong>sur</strong> lui</td></tr>
                  <tr><td style="padding:2.5px 5px;"><strong>Know (clause/noun)</strong></td><td style="padding:2.5px 5px;"><strong>savoir s'il</strong>… (fact) ≠ <strong>connaître</strong> sa vie (noun)</td></tr>
                  <tr><td style="padding:2.5px 5px;"><strong>Say/Speak/Win</strong></td><td style="padding:2.5px 5px;"><em>dire</em> (that) · <em>parler de</em> (about) · <em>remporter un prix</em></td></tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div class="three-col" style="margin-bottom:6px;gap:7px;">
          <div class="panel">
            <div class="panel-head bg-cobalt" style="padding:4px 7px;font-size:8.1pt;">5. BAGS, Ce/Cette &amp; C'est/Il est</div>
            <div class="panel-body" style="font-size:7.15pt;line-height:1.3;padding:5px 7px;">
              <strong>Most adj. AFTER:</strong> <em>une famille riche/aisée · une école prestigieuse</em>.<br/>
              <strong>BAGS BEFORE:</strong> <strong>B</strong>eau, <strong>A</strong>ge (<em>jeune/vieux</em>), <strong>G</strong>ood (<em>bon</em>), <strong>S</strong>ize (<em>grand/petit</em>). <em>Grande famille</em> = distinguished, NOT rich!<br/>
              <strong>This/These:</strong> <em>ce pays · cet homme · cette vidéo · ces robes</em>.<br/>
              <strong>C'est + noun:</strong> <em>c'est un génie</em> vs <strong>Il est + adj.:</strong> <em>il est génial / couturier</em>.
            </div>
          </div>

          <div class="panel">
            <div class="panel-head bg-mint dark" style="padding:4px 7px;font-size:8.1pt;">6. Pronouns, Relatives &amp; Negation</div>
            <div class="panel-body" style="font-size:7.15pt;line-height:1.3;padding:5px 7px;">
              <strong>Lui ≠ Son/Sa/Ses:</strong> <em>comme lui</em> (him) vs <em>sa jeunesse, ses dessins</em> (matches owned noun).<br/>
              <strong>COD before verb/inf.:</strong> <em>pour <strong>les</strong> montrer · il <strong>le</strong> cache · Dior <strong>l'</strong>a embauché</em>.<br/>
              <strong>Relatives:</strong> <em>qui</em> (subj.) · <em>que</em> (obj.) · <em>où</em> (place/time) · <em>dont</em> (<em>dont je parle</em>).<br/>
              <strong>Neg. &amp; Active:</strong> <em>pas d'amis</em> (de!) · Prefer active: <em>Les Français occupent le pays</em>.
            </div>
          </div>

          <div class="panel">
            <div class="panel-head bg-sun dark" style="padding:4px 7px;font-size:8.1pt;">7. False Friends &amp; Suffixes (6 Traps)</div>
            <div class="panel-body" style="padding:4px 6px;">
              <table class="glossary-table" style="font-size:6.85pt;margin-bottom:0;">
                <thead><tr><th class="dark-th" style="background:var(--tuscan-sun);padding:2px 4px;font-size:7pt;">Trap</th><th class="dark-th" style="background:var(--tuscan-sun);padding:2px 4px;font-size:7pt;">Means / Say Instead</th></tr></thead>
                <tbody>
                  <tr><td style="padding:1.8px 4px;"><strong>actualité</strong></td><td style="padding:1.8px 4px;">news → <strong>en fait / vraiment</strong></td></tr>
                  <tr><td style="padding:1.8px 4px;"><strong>collège</strong></td><td style="padding:1.8px 4px;">middle school → <strong>école / fac</strong></td></tr>
                  <tr><td style="padding:1.8px 4px;"><strong>sensible</strong></td><td style="padding:1.8px 4px;">sensitive → <strong>raisonnable</strong></td></tr>
                  <tr><td style="padding:1.8px 4px;"><strong>rester</strong></td><td style="padding:1.8px 4px;">stay → <strong>le reste</strong> (rest of)</td></tr>
                  <tr><td style="padding:1.8px 4px;"><strong>demander</strong></td><td style="padding:1.8px 4px;">ask → <strong>exiger</strong> (demand)</td></tr>
                  <tr><td style="padding:1.8px 4px;"><strong>Caps/Suffix</strong></td><td style="padding:1.8px 4px;"><em>un Algérien</em> vs <em>le français</em> · <em>-té/-eux</em></td></tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <h3 class="sec-head" style="margin:4px 0 5px;font-size:9.5pt;">8. Worked Grammar Contrasts — Why Each Fix Works (Mistake → Natural French)</h3>
        <div class="ysl-ex-grid" style="margin-bottom:6px;gap:6px;">
          ${yslDeep2ExamplesHtml}
        </div>

        <div class="callout callout-pool" style="margin-bottom:0;padding:5.5px 9px;font-size:7.4pt;">
          <strong>5-Second Check Before Every Sentence:</strong>
          <strong>1.</strong> Subject/verb match (-e/-s/-x)? &nbsp;
          <strong>2.</strong> Event (<em>PC</em>) or background (<em>imparfait</em>)? &nbsp;
          <strong>3.</strong> Gender &amp; adj. position (BAGS)? &nbsp;
          <strong>4.</strong> Small word (<em>que/si · à/dans/en</em>)? &nbsp;
          <strong>5.</strong> Vowel next → <em>j', qu', s'il, d'</em>!
        </div>
      </div>
      <div class="summary-band" style="margin-top:4px;padding:5px 9px;font-size:8.1pt;">
        <strong class="tag">Summary</strong>
        <span>Que = that (repeat after et); Si = if/whether; En takes NO article; non-BAGS adjectives follow noun; run the 5-Sec Check on every sentence.</span>
      </div>
    </section>

    <!-- PAGE 16: ENTRY #2 YSL PRACTICE DRILLS, ERROR-HUNT & ANSWER KEY -->
    <section class="page" style="padding:8mm 10mm 7.5mm;">
      <div class="page-body">
        <div class="banner bg-saddle" style="padding:6px 11px;margin-bottom:5px;">
          <div>
            <h2 style="font-size:13.5pt;">ENTRY #2 · YSL PRACTICE DRILLS, ERROR-HUNT &amp; ANSWER KEY</h2>
            <div class="sub" style="font-size:7.8pt;">active recall for Session 2 (18 targeted drills + 4 multi-trap sentence rewrites) · fold the bottom key when practicing</div>
          </div>
          <div class="page-num">PAGE 16 / ${totalPages}</div>
        </div>

        <h3 class="sec-head" style="margin:2px 0 4px;font-size:9.1pt;">Part A · 18 Session 2 Quick-Fire Drills (Tenses, Que/Si, Sounds, Preps &amp; BAGS)</h3>
        <div class="ysl-drills-grid">
          ${yslDrillsHtml}
        </div>

        <h3 class="sec-head" style="margin:3px 0 4px;font-size:9.1pt;">Part B · Error-Hunt Challenge (Spot All Traps &amp; Rewrite Clean French)</h3>
        <div class="ysl-hunt-grid">
          ${yslErrorHuntHtml}
        </div>

        <h3 class="sec-head" style="margin:3px 0 4px;font-size:9.1pt;">Answer Key (Fold Under When Testing Yourself!)</h3>
        <div class="key-grid" style="grid-template-columns:repeat(3, 1fr);gap:2px 8px;font-size:6.35pt;line-height:1.2;padding:4px 7px;">
          ${yslAnswerKeyHtml}
        </div>
      </div>
      <div class="summary-band" style="margin-top:4px;padding:5px 9px;font-size:8.1pt;">
        <strong class="tag">Summary</strong>
        <span>Drill Session 2 blind after reviewing Pages 13–15. Spot the verb tense, que/si choice, elision, preposition, and false friend in each sentence.</span>
      </div>
    </section>

    ${customPagesHtml}

    <!-- GLOSSARY I -->
    <section class="page">
      <div class="page-body">
        <div class="banner bg-ocean">
          <div>
            <h2>PERSONAL GLOSSARY I: S1 MASCULINE NOUNS (LE / UN)</h2>
            <div class="sub">Entry #1 masculine nouns (draft &amp; final) · Entry #2 YSL nouns on Page ${gPageStart + 4}</div>
          </div>
          <div class="page-num">PAGE ${gPageStart} / ${totalPages}</div>
        </div>

        <div class="callout callout-pool" style="font-size:8pt;margin-bottom:5px;">
          <strong>Origin Key:</strong> <strong>[draft + final]</strong> = kept · <strong>[final]</strong> = clean upgrade · <strong>[draft]</strong> = needs swap · <strong>[video]</strong> = YSL transcript.
        </div>

        <h3 class="sec-head">Session 1 Masculine Nouns — le / un / mon / ce / du (16)</h3>
        <table class="glossary-table">
          <thead>
            <tr>
              <th style="width:26%;">Masculine Noun</th>
              <th style="width:10%;text-align:center;">Gender</th>
              <th style="width:33%;">What It May Mean</th>
              <th style="width:31%;">Origin &amp; Usage Tip</th>
            </tr>
          </thead>
          <tbody>
            ${glossaryMascRowsHtml}
          </tbody>
        </table>

        <div class="callout callout-sun" style="margin-bottom:0;font-size:8pt;">
          <strong>Masculine Trap Watch:</strong> <em>le cours</em> (m. = class/lesson) vs <em>la course</em> (f. = race/errands) · <em>le temps</em> (m. = time/tense/weather) vs <em>la fois</em> (f. = occasion, e.g. 4 fois).
        </div>
      </div>
      <div class="summary-band">
        <strong class="tag">Summary</strong>
        <span>All languages (le français), -ment/-eau nouns, and uncountable le vocabulaire are masculine: use le / un / mon / du.</span>
      </div>
    </section>

    <!-- GLOSSARY II -->
    <section class="page">
      <div class="page-body">
        <div class="banner bg-saddle">
          <div>
            <h2>PERSONAL GLOSSARY II: S1 FEMININE NOUNS (LA / UNE)</h2>
            <div class="sub">Entry #1 feminine nouns · -tion/-sion/-té patterns · Entry #2 YSL nouns on Page ${gPageStart + 4}</div>
          </div>
          <div class="page-num">PAGE ${gPageStart + 1} / ${totalPages}</div>
        </div>

        <h3 class="sec-head">Session 1 Feminine Nouns — la / une / ma / cette / de la (19)</h3>
        <table class="glossary-table">
          <thead>
            <tr>
              <th style="width:26%;background:var(--saddle-brown);">Feminine Noun</th>
              <th style="width:10%;text-align:center;background:var(--saddle-brown);">Gender</th>
              <th style="width:33%;background:var(--saddle-brown);">What It May Mean</th>
              <th style="width:31%;background:var(--saddle-brown);">Origin &amp; Usage Tip</th>
            </tr>
          </thead>
          <tbody>
            ${glossaryFemRowsHtml}
          </tbody>
        </table>

        <div class="callout callout-mint" style="margin-bottom:0;font-size:8pt;">
          <strong>Vowel-Start Trap (l'):</strong> <em>l'erreur</em>, <em>l'étude</em>, <em>l'étape</em>, <em>l'écoute</em>, <em>l'aisance</em> all use <em>l'</em> before a vowel, so test with <strong>une</strong>: <em>une erreur, une étude</em>!
        </div>
      </div>
      <div class="summary-band">
        <strong class="tag">Summary</strong>
        <span>Memorize la/ma with -tion (production), -sion (compréhension), -té (capacité), plus la grammaire, la liste, une erreur, la faute.</span>
      </div>
    </section>

    <!-- GLOSSARY III -->
    <section class="page">
      <div class="page-body">
        <div class="banner bg-azure">
          <div>
            <h2>PERSONAL GLOSSARY III: S1 ACTION VERBS</h2>
            <div class="sub">Entry #1 verbs · possible meanings · COD/COI &amp; conjugation · Entry #2 YSL verbs on Page ${gPageStart + 5}</div>
          </div>
          <div class="page-num">PAGE ${gPageStart + 2} / ${totalPages}</div>
        </div>

        <h3 class="sec-head">Session 1 Verbs (19)</h3>
        <table class="glossary-table">
          <thead>
            <tr>
              <th style="width:25%;background:var(--azure-wave);">Verb (Infinitive)</th>
              <th style="width:10%;text-align:center;background:var(--azure-wave);">Type</th>
              <th style="width:34%;background:var(--azure-wave);">What It May Mean</th>
              <th style="width:31%;background:var(--azure-wave);">Origin &amp; Usage Tip</th>
            </tr>
          </thead>
          <tbody>
            ${glossaryVerbRowsHtml}
          </tbody>
        </table>

        <div class="callout callout-pool" style="margin-bottom:0;font-size:8pt;">
          <strong>Double-Meaning Verbs to Watch:</strong> <em>comprendre</em> = understand OR include · <em>apprendre</em> = learn OR teach (à qqn) · <em>chercher</em> = look for (COD) OR try to (+ à + inf.) · <em>vouloir dire</em> = to mean.
        </div>
      </div>
      <div class="summary-band">
        <strong class="tag">Summary</strong>
        <span>Pair every verb with its object rule: chercher/écouter take NO preposition (COD); se forcer à / réussir à take à + infinitive.</span>
      </div>
    </section>

    <!-- GLOSSARY IV -->
    <section class="page">
      <div class="page-body">
        <div class="banner bg-sun dark-text">
          <div>
            <h2>PERSONAL GLOSSARY IV: S1 ADJECTIVES (m./f.), PRONOUNS &amp; PHRASES</h2>
            <div class="sub">gender agreement (écrit/écrite, oral/orale) · pronouns (ça, celui-ci) · adverbs &amp; connectors</div>
          </div>
          <div class="page-num">PAGE ${gPageStart + 3} / ${totalPages}</div>
        </div>

        <h3 class="sec-head">Session 1 Adjectives (m./f.), Pronouns, Adverbs &amp; Expressions (21)</h3>
        <table class="glossary-table">
          <thead>
            <tr>
              <th style="width:25%;background:var(--lagoon-turq);">Word / Form (m. · f.)</th>
              <th style="width:11%;text-align:center;background:var(--lagoon-turq);">Gender / Type</th>
              <th style="width:34%;background:var(--lagoon-turq);">What It May Mean</th>
              <th style="width:30%;background:var(--lagoon-turq);">Origin &amp; Usage Tip</th>
            </tr>
          </thead>
          <tbody>
            ${glossaryOtherRowsHtml}
          </tbody>
        </table>

        <div class="callout callout-cookie" style="margin-bottom:0;font-size:8pt;">
          <strong>Quick Gender Agreement Check:</strong> Masculine noun → <em>un texte écrit · un examen oral</em>. Feminine noun → <em>une production écrit<strong>e</strong> · une compréhension oral<strong>e</strong></em>. Neutral pronouns (<em>ça, quelque chose</em>) are always masculine!
        </div>
      </div>
      <div class="summary-band">
        <strong class="tag">Summary</strong>
        <span>Adjectives match the noun's gender (m./f.); pronouns replace nouns (celui-ci for m. texte); adverbs (-ment, bien, mieux) stay invariable.</span>
      </div>
    </section>

    <!-- GLOSSARY V: YSL NOUNS -->
    <section class="page">
      <div class="page-body">
        <div class="banner bg-turq">
          <div>
            <h2>PERSONAL GLOSSARY V · ENTRY #2 (YSL) NOUNS (M. &amp; F.)</h2>
            <div class="sub">masculine &amp; feminine nouns from Yves Saint Laurent summary + video · gender traps &amp; false friends</div>
          </div>
          <div class="page-num">PAGE ${gPageStart + 4} / ${totalPages}</div>
        </div>

        <h3 class="sec-head">Entry #2 (YSL &amp; Video) Nouns — Masculine &amp; Feminine (19)</h3>
        <table class="glossary-table">
          <thead>
            <tr>
              <th style="width:25%;background:var(--lagoon-turq);">YSL Noun (with Article)</th>
              <th style="width:10%;text-align:center;background:var(--lagoon-turq);">Gender</th>
              <th style="width:34%;background:var(--lagoon-turq);">What It May Mean</th>
              <th style="width:31%;background:var(--lagoon-turq);">Origin &amp; Usage Tip</th>
            </tr>
          </thead>
          <tbody>
            ${yslGlossaryNounsHtml}
          </tbody>
        </table>

        <div class="callout callout-sun" style="margin-bottom:0;font-size:8pt;">
          <strong>YSL Noun Traps:</strong> <em>le génie</em> (m. = genius noun) vs <em>génial</em> (adj.) · <em>un prix / un concours</em> stay invariant in plural · <em>un collège</em> = middle school, NOT university!
        </div>
      </div>
      <div class="summary-band">
        <strong class="tag">Summary</strong>
        <span>Memorize la vidéo, la mode (fashion) vs le mode (way), le monde, sa jeunesse (fem.), une personne (always fem.), école ≠ collège.</span>
      </div>
    </section>

    <!-- GLOSSARY VI: YSL VERBS & IDIOMS -->
    <section class="page">
      <div class="page-body">
        <div class="banner bg-cobalt">
          <div>
            <h2>PERSONAL GLOSSARY VI · ENTRY #2 (YSL) VERBS, ADJ &amp; IDIOMS</h2>
            <div class="sub">naître, remporter, embaucher, aspirer à, se tromper · aisé(e), licencié(e), prêt-à-porter, voir le jour, tirer sa révérence</div>
          </div>
          <div class="page-num">PAGE ${gPageStart + 5} / ${totalPages}</div>
        </div>

        <h3 class="sec-head">Entry #2 (YSL &amp; Video) Verbs, Adjectives &amp; Idioms (22)</h3>
        <table class="glossary-table">
          <thead>
            <tr>
              <th style="width:25%;background:var(--deep-cobalt);">Word / Expression</th>
              <th style="width:11%;text-align:center;background:var(--deep-cobalt);">Type / m.·f.</th>
              <th style="width:34%;background:var(--deep-cobalt);">What It May Mean</th>
              <th style="width:30%;background:var(--deep-cobalt);">Origin &amp; Usage Tip</th>
            </tr>
          </thead>
          <tbody>
            ${yslGlossaryOtherHtml}
          </tbody>
        </table>

        <div class="callout callout-pool" style="margin-bottom:0;font-size:8pt;">
          <strong>YSL Video Key Expressions:</strong> <em>une famille aisée</em> (well-off) · <em>être licencié</em> (fired) · <em>voir le jour</em> (be founded) · <em>prendre la relève</em> (take over) · <em>prêt-à-porter</em> (ready-to-wear) · <em>tirer sa révérence</em> (retire).
        </div>
      </div>
      <div class="summary-band">
        <strong class="tag">Summary</strong>
        <span>Pair each YSL word with its pattern: aspirer à + inf., se tromper (reflexive), lui (stress pronoun ≠ his), même s'il + clause vs malgré + noun.</span>
      </div>
    </section>
  </div>
</body>
</html>`;
}
