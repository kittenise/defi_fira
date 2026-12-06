import React, { useState } from 'react';
import {
  DIARY_SENTENCES,
  RECURRING_PATTERNS,
  REVIEW_SCHEDULE,
  WORKBOOK_META,
} from '../../data/grammarData';
import { DIARY_REPOSITORY_INDEX, YSL_SENTENCES } from '../../data/yslRepositoryData';
import { CustomDiaryEntry, DiarySentenceFix } from '../../types/grammar';
import { CalloutBox, PageFrame, SectionHeading } from '../SheetPrimitives';

interface Page1Props {
  reviewChecked: Record<string, boolean>;
  reviewNotes: Record<string, string>;
  onToggleReview: (id: string) => void;
  onChangeReviewNote: (id: string, note: string) => void;
}

const PATTERN_ROW_BG = [
  { num: 'bg-[#F1A805] text-[#162436]', row: 'bg-[#FFF8E6]' },
  { num: 'bg-[#4ABBBD] text-white', row: 'bg-[#EFF8FA]' },
  { num: 'bg-[#0684E5] text-white', row: 'bg-[#EAF5F8]' },
  { num: 'bg-[#1E80A0] text-white', row: 'bg-[#EFFAEF]' },
  { num: 'bg-[#84572F] text-white', row: 'bg-[#FFF5E8]' },
];

export const Page1Dashboard: React.FC<Page1Props> = ({
  reviewChecked,
  reviewNotes,
  onToggleReview,
  onChangeReviewNote,
}) => {
  return (
    <PageFrame
      id="page-1"
      pageNumber={1}
      totalPages={22}
      title="MON CARNET DE GRAMMAIRE"
      subtitle="made by fira, for fira"
      accent="ocean"
      summaryText="Fix the recurring patterns from Entry #1 (p. 2–11) & Entry #2 YSL (p. 12–16), keep the 15-min daily loop, and review on D+1 to D+30."
    >
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
        <div className="p-2.5 rounded-md border-[1.5px] border-[#F1A805] bg-[#FFF8E6] text-xs">
          <strong className="block font-display text-[8pt] uppercase tracking-wider text-[#84572F] mb-0.5">
            Written
          </strong>
          <span className="font-semibold text-[#162436]">{WORKBOOK_META.dateWritten}</span>
        </div>
        <div className="p-2.5 rounded-md border-[1.5px] border-[#4ABBBD] bg-[#EFF8FA] text-xs">
          <strong className="block font-display text-[8pt] uppercase tracking-wider text-[#1E80A0] mb-0.5">
            Goal
          </strong>
          <span className="font-semibold text-[#162436]">{WORKBOOK_META.goal}</span>
        </div>
        <div className="p-2.5 rounded-md border-[1.5px] border-[#84572F] bg-[#FFF5E8] text-xs">
          <strong className="block font-display text-[8pt] uppercase tracking-wider text-[#84572F] mb-0.5">
            Daily Habit
          </strong>
          <span className="font-semibold text-[#162436]">{WORKBOOK_META.dailyHabit}</span>
        </div>
      </div>

      <SectionHeading>My 5 Core Recurring Patterns (Entry #1) — Plus Entry #2 YSL Archive (p. 12–16)</SectionHeading>
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-xs sm:text-[8.6pt] bg-white/95">
          <thead>
            <tr className="bg-[#1E80A0] text-white font-display">
              <th className="p-1.5 border border-white text-center w-7">#</th>
              <th className="p-1.5 border border-white text-left w-32">Pattern</th>
              <th className="p-1.5 border border-white text-left">I Wrote → Say Instead</th>
              <th className="p-1.5 border border-white text-left">Fix in One Line</th>
              <th className="p-1.5 border border-white text-center w-16">Page</th>
            </tr>
          </thead>
          <tbody>
            {RECURRING_PATTERNS.map((p, idx) => {
              const style = PATTERN_ROW_BG[idx];
              return (
                <tr key={p.id} className={style.row}>
                  <td className={`p-1.5 border border-white text-center font-display font-extrabold text-sm align-middle ${style.num}`}>
                    {p.id}
                  </td>
                  <td className="p-1.5 border border-white font-semibold align-top">{p.title}</td>
                  <td className="p-1.5 border border-white align-top">
                    <div className="text-[#B91C1C] font-medium">✗ {p.wrongExamples}</div>
                    <div className="text-[#0F6A4B] font-semibold mt-0.5">✓ {p.rightExamples}</div>
                  </td>
                  <td className="p-1.5 border border-white align-top">{p.ruleInOneLine}</td>
                  <td className="p-1.5 border border-white text-center align-middle font-mono-code font-bold text-[#0D2E92] whitespace-nowrap">
                    {p.pageRef}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <SectionHeading>How to Use This Sheet: The 15-Minute Daily Loop</SectionHeading>
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-2">
        {[
          {
            step: '1 · WRITE',
            time: '10 min',
            head: 'bg-[#0684E5] text-white',
            body: 'bg-[#EEF6FD]',
            text: 'French only, no dictionary. Stuck on a word? Explain it in simple French and keep going.',
          },
          {
            step: '2 · MARK',
            time: '2 min',
            head: 'bg-[#F1A805] text-[#162436]',
            body: 'bg-[#FFF8E6]',
            text: 'Underline every verb and check its je ending. Circle each object: COD or COI?',
          },
          {
            step: '3 · FIX',
            time: '3 min',
            head: 'bg-[#1E80A0] text-white',
            body: 'bg-[#EAF5F8]',
            text: 'Rewrite each wrong sentence on Page 11 and note why you made the mistake.',
          },
          {
            step: '4 · REVIEW',
            time: 'Dates',
            head: 'bg-[#4ABBBD] text-white',
            body: 'bg-[#EDF9F9]',
            text: 'Re-read this sheet on the spaced dates below. Notes only help if you actively review them.',
          },
        ].map((card) => (
          <div key={card.step} className="rounded-md overflow-hidden border border-[#B3D9E0]">
            <div className={`${card.head} px-2.5 py-1 flex items-center justify-between font-display font-bold text-xs`}>
              <span>{card.step}</span>
              <span className="font-mono-code text-[8pt]">{card.time}</span>
            </div>
            <div className={`${card.body} p-2 text-xs sm:text-[8.3pt] leading-snug h-full`}>
              {card.text}
            </div>
          </div>
        ))}
      </div>

      <SectionHeading>Spaced Review Tracker (Tick Each Box When Done)</SectionHeading>
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-xs sm:text-[8.5pt] bg-white/95">
          <thead>
            <tr className="bg-[#0D2E92] text-white font-display">
              <th className="p-1.5 border border-white text-left w-14">Review</th>
              <th className="p-1.5 border border-white text-left w-28">Date</th>
              <th className="p-1.5 border border-white text-center w-12">Done</th>
              <th className="p-1.5 border border-white text-left">What to Review</th>
              <th className="p-1.5 border border-white text-left w-48">One Rule I Remember Now</th>
            </tr>
          </thead>
          <tbody>
            {REVIEW_SCHEDULE.map((row) => {
              const checked = Boolean(reviewChecked[row.id]);
              return (
                <tr key={row.id} className={checked ? 'bg-[#EAF7EE]' : 'bg-[#EFF8FA]'}>
                  <td className="p-1.5 border border-[#D8E8EE] font-mono-code font-bold text-[#0D2E92]">
                    {row.interval}
                  </td>
                  <td className="p-1.5 border border-[#D8E8EE] tabular-nums">{row.dateLabel}</td>
                  <td className="p-1.5 border border-[#D8E8EE] text-center align-middle">
                    <label className="inline-flex items-center justify-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => onToggleReview(row.id)}
                        aria-label={`Mark ${row.interval} review (${row.dateLabel}) as done`}
                        className="w-4 h-4 accent-[#1E80A0] cursor-pointer"
                      />
                    </label>
                  </td>
                  <td className="p-1.5 border border-[#D8E8EE]">{row.focusTip}</td>
                  <td className="p-1 border border-[#D8E8EE]">
                    <input
                      type="text"
                      value={reviewNotes[row.id] ?? ''}
                      onChange={(e) => onChangeReviewNote(row.id, e.target.value)}
                      placeholder="Write 1 rule..."
                      aria-label={`Rule remembered for ${row.interval}`}
                      className="w-full bg-transparent text-xs px-1 py-0.5 border-b border-transparent focus:border-[#1E80A0] focus:outline-none placeholder:text-[#92ADA4]"
                    />
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <CalloutBox accent="cookie">
        <strong className="font-display text-[#84572F] block mb-1">
          Why This Sheet Is Built Like This (Research-Backed Design)
        </strong>
        <ul className="list-disc pl-4 space-y-0.5 text-xs sm:text-[8.1pt]">
          <li>
            <strong>Cornell-style layout</strong> (cue column + structured notes + bottom summary) significantly improved EFL grammar scores (Davoudi, Moattarian, &amp; Zareian, 2015).
          </li>
          <li>
            <strong>Strategy-guided notes + reviewing</strong> produced much larger learning gains than unreviewed notes (Jin &amp; Webb, 2024: <em>g</em> = 0.88 vs 0.33; Ganap &amp; Kondo, 2025).
          </li>
          <li>
            <strong>Diagnosing why a mistake happened</strong> and comparing L1 traps (English / Indonesian) are among the strongest Grammar Learning Strategies (Aisyah, Hidayad, &amp; Purwanto, 2024).
          </li>
        </ul>
      </CalloutBox>
    </PageFrame>
  );
};

interface Page2Props {
  filteredEntry1Sentences: DiarySentenceFix[];
  filteredEntry2Sentences: DiarySentenceFix[];
  searchQuery: string;
  customEntries: CustomDiaryEntry[];
  onAddCustomEntry: (entry: Omit<CustomDiaryEntry, 'id' | 'entryNumber' | 'createdAt'>) => void;
  onDeleteCustomEntry: (id: string) => void;
}

export const Page2DiaryComparison: React.FC<Page2Props> = ({
  filteredEntry1Sentences,
  filteredEntry2Sentences,
  searchQuery,
  customEntries,
  onAddCustomEntry,
  onDeleteCustomEntry,
}) => {
  const [showAddForm, setShowAddForm] = useState(false);
  const [dateLabel, setDateLabel] = useState('Mon, 7 Dec 2026');
  const [sessionLabel, setSessionLabel] = useState(`Session ${3 + customEntries.length}`);
  const [topicTitle, setTopicTitle] = useState('');
  const [focusTag, setFocusTag] = useState('');
  const [draftText, setDraftText] = useState('');
  const [correctedText, setCorrectedText] = useState('');
  const [explanationNotes, setExplanationNotes] = useState('');
  const [formError, setFormError] = useState('');

  const rowsToShow = filteredEntry1Sentences.length > 0 ? filteredEntry1Sentences : DIARY_SENTENCES;
  const hasSearch = searchQuery.trim().length > 0;

  const handleSaveEntry = (e: React.FormEvent) => {
    e.preventDefault();
    if (!topicTitle.trim() || !draftText.trim() || !correctedText.trim()) {
      setFormError('Please fill in at least Topic Title, What I Wrote (Draft), and Corrected French.');
      return;
    }
    onAddCustomEntry({
      dateLabel: dateLabel.trim() || 'Sun, 6 Dec 2026',
      sessionLabel: sessionLabel.trim() || `Session ${3 + customEntries.length}`,
      topicTitle: topicTitle.trim(),
      focusTag: focusTag.trim() || 'Grammar & fluency',
      draftText: draftText.trim(),
      correctedText: correctedText.trim(),
      explanationNotes: explanationNotes.trim() || 'Self-corrected entry saved in repository.',
    });
    setTopicTitle('');
    setFocusTag('');
    setDraftText('');
    setCorrectedText('');
    setExplanationNotes('');
    setFormError('');
    setSessionLabel(`Session ${4 + customEntries.length}`);
    setShowAddForm(false);
  };

  return (
    <PageFrame
      id="page-2"
      pageNumber={2}
      totalPages={22}
      title="PRODUCTION ÉCRITE REPOSITORY · INDEX & ENTRY #1"
      subtitle="Sunday, 6 December 2026 · Session 1 (My Study Goals) · all diary entries & explanations in one archive"
      accent="azure"
      summaryText="Use the Repository Index above to jump between Entry #1 (p. 2–11), Entry #2 YSL (p. 12–16), and your future diary entries."
    >
      {/* Interactive Repository Archive Hub */}
      <div className="no-print bg-[#EFF8FA] border-[1.5px] border-[#4ABBBD] rounded-md p-2.5 space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="font-display text-xs sm:text-sm font-bold text-[#0D2E92]">
              My Production Écrite Archive ({DIARY_REPOSITORY_INDEX.length + customEntries.length} Entries Saved)
            </h3>
            <p className="text-[11px] text-[#3A4D60]">
              Quick lookup across all dated writing sessions, corrections, and grammar rules.
            </p>
          </div>
          <button
            type="button"
            aria-expanded={showAddForm}
            onClick={() => setShowAddForm((prev) => !prev)}
            className="px-2.5 py-1 text-xs font-semibold rounded bg-[#0D2E92] text-white hover:bg-[#0684E5] transition-colors cursor-pointer whitespace-nowrap"
          >
            {showAddForm ? 'Close Form' : '+ Log New Diary Entry'}
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-xs bg-white">
            <thead>
              <tr className="bg-[#1E80A0] text-white font-display">
                <th className="py-1 px-2 border border-white text-center w-12">Entry</th>
                <th className="py-1 px-2 border border-white text-left w-36">Date / Session</th>
                <th className="py-1 px-2 border border-white text-left">Topic &amp; Key Grammar Focus</th>
                <th className="py-1 px-2 border border-white text-center w-24">Lookup</th>
              </tr>
            </thead>
            <tbody>
              {DIARY_REPOSITORY_INDEX.map((item) => (
                <tr key={item.id} className="bg-white hover:bg-[#F7FCFD]">
                  <td className="py-1 px-2 border border-[#D8E8EE] text-center font-mono-code font-bold text-[#0D2E92]">
                    #{item.entryNumber}
                  </td>
                  <td className="py-1 px-2 border border-[#D8E8EE] tabular-nums">
                    <div className="font-semibold text-[#162436]">{item.dateLabel}</div>
                    <div className="text-[10.5px] text-[#4A5B6E]">{item.sessionLabel} · {item.sentenceCount} sent.</div>
                  </td>
                  <td className="py-1 px-2 border border-[#D8E8EE]">
                    <div className="font-semibold text-[#0D2E92]">{item.topicTitle}</div>
                    <div className="text-[11px] text-[#3A4D60]">{item.topFocus}</div>
                  </td>
                  <td className="py-1 px-2 border border-[#D8E8EE] text-center whitespace-nowrap">
                    <a
                      href={`#${item.targetPageId}`}
                      className="inline-block px-2 py-0.5 rounded bg-[#EAF5F8] border border-[#1E80A0]/40 text-[#0D2E92] font-semibold text-[11px] hover:bg-[#B3D9E0]"
                    >
                      Open {item.pageRangeLabel}
                    </a>
                  </td>
                </tr>
              ))}
              {customEntries.map((entry) => (
                <tr key={entry.id} className="bg-[#FFFBF0]">
                  <td className="py-1 px-2 border border-[#D8E8EE] text-center font-mono-code font-bold text-[#84572F]">
                    #{entry.entryNumber}
                  </td>
                  <td className="py-1 px-2 border border-[#D8E8EE] tabular-nums">
                    <div className="font-semibold text-[#162436]">{entry.dateLabel}</div>
                    <div className="text-[10.5px] text-[#84572F]">{entry.sessionLabel} · Saved</div>
                  </td>
                  <td className="py-1 px-2 border border-[#D8E8EE]">
                    <div className="font-semibold text-[#84572F]">{entry.topicTitle}</div>
                    <div className="text-[11px] text-[#3A4D60]">{entry.focusTag}</div>
                  </td>
                  <td className="py-1 px-2 border border-[#D8E8EE] text-center whitespace-nowrap space-x-1">
                    <a
                      href={`#${entry.id}`}
                      className="inline-block px-2 py-0.5 rounded bg-[#FFE4B9] text-[#84572F] font-semibold text-[11px] hover:bg-[#F2D6A1]"
                    >
                      View
                    </a>
                    <button
                      type="button"
                      onClick={() => onDeleteCustomEntry(entry.id)}
                      aria-label={`Delete Entry #${entry.entryNumber} (${entry.topicTitle})`}
                      className="inline-block px-1.5 py-0.5 rounded text-[11px] font-semibold text-[#B91C1C] hover:bg-[#FDECEB] cursor-pointer"
                    >
                      Remove
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {showAddForm && (
          <form onSubmit={handleSaveEntry} className="bg-white border border-[#1E80A0] rounded-md p-2.5 space-y-2 text-xs">
            <div className="font-display font-bold text-[#0D2E92]">
              Save New Production Écrite Entry &amp; Explanations (Stored in Browser &amp; Printable)
            </div>
            {formError && (
              <div className="px-2 py-1 rounded bg-[#FDECEB] border border-[#B91C1C]/40 text-[#B91C1C] font-medium">
                {formError}
              </div>
            )}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              <label className="block">
                <span className="font-semibold text-[#3A4D60] block mb-0.5">Date</span>
                <input
                  type="text"
                  value={dateLabel}
                  onChange={(e) => setDateLabel(e.target.value)}
                  className="w-full px-2 py-1 border border-[#92ADA4] rounded bg-white"
                />
              </label>
              <label className="block">
                <span className="font-semibold text-[#3A4D60] block mb-0.5">Session Label</span>
                <input
                  type="text"
                  value={sessionLabel}
                  onChange={(e) => setSessionLabel(e.target.value)}
                  className="w-full px-2 py-1 border border-[#92ADA4] rounded bg-white"
                />
              </label>
              <label className="block">
                <span className="font-semibold text-[#3A4D60] block mb-0.5">Main Grammar Focus</span>
                <input
                  type="text"
                  value={focusTag}
                  onChange={(e) => setFocusTag(e.target.value)}
                  placeholder="e.g. Passé composé, prepositions"
                  className="w-full px-2 py-1 border border-[#92ADA4] rounded bg-white"
                />
              </label>
            </div>
            <label className="block">
              <span className="font-semibold text-[#3A4D60] block mb-0.5">Topic Title *</span>
              <input
                type="text"
                value={topicTitle}
                onChange={(e) => setTopicTitle(e.target.value)}
                placeholder="e.g. Ma routine du matin / Podcast sur Coco Chanel"
                className="w-full px-2 py-1 border border-[#92ADA4] rounded bg-white"
              />
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <label className="block">
                <span className="font-semibold text-[#B91C1C] block mb-0.5">What I Wrote (15-Min Draft) *</span>
                <textarea
                  rows={3}
                  value={draftText}
                  onChange={(e) => setDraftText(e.target.value)}
                  placeholder="Paste your French draft with mistakes/brackets..."
                  className="w-full px-2 py-1 border border-[#92ADA4] rounded bg-white"
                />
              </label>
              <label className="block">
                <span className="font-semibold text-[#0F6A4B] block mb-0.5">Clean Corrected French *</span>
                <textarea
                  rows={3}
                  value={correctedText}
                  onChange={(e) => setCorrectedText(e.target.value)}
                  placeholder="Paste clean natural French version..."
                  className="w-full px-2 py-1 border border-[#92ADA4] rounded bg-white"
                />
              </label>
            </div>
            <label className="block">
              <span className="font-semibold text-[#0D2E92] block mb-0.5">Why / Explanations &amp; Tips to Remember</span>
              <textarea
                rows={2}
                value={explanationNotes}
                onChange={(e) => setExplanationNotes(e.target.value)}
                placeholder="Write key fixes, mistakes caught, or new vocabulary..."
                className="w-full px-2 py-1 border border-[#92ADA4] rounded bg-white"
              />
            </label>
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setShowAddForm(false)}
                className="px-3 py-1 rounded border border-[#92ADA4] text-[#3A4D60] cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-3 py-1 rounded bg-[#1E80A0] text-white font-semibold hover:bg-[#0D2E92] cursor-pointer"
              >
                Save to Repository
              </button>
            </div>
          </form>
        )}

        {hasSearch && (
          <div className="text-[11px] font-medium text-[#0D2E92] bg-white px-2.5 py-1 rounded border border-[#B3D9E0]">
            Archive search &ldquo;{searchQuery}&rdquo;: {filteredEntry1Sentences.length}/{DIARY_SENTENCES.length} in Entry #1 (below) ·{' '}
            <a href="#page-12" className="underline font-bold">
              {filteredEntry2Sentences.length}/{YSL_SENTENCES.length} in Entry #2 YSL (Page 12) →
            </a>
          </div>
        )}
      </div>

      {hasSearch && filteredEntry1Sentences.length === 0 && (
        <CalloutBox accent="peach">
          No sentences matched &ldquo;{searchQuery}&rdquo; in Entry #1 — showing all 11 sentences below. (Check Page 12 for Entry #2 matches!)
        </CalloutBox>
      )}

      <SectionHeading>Entry #1 · Sun, 6 Dec · Session 1: My Study Goals (All 11 Sentences)</SectionHeading>
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-xs sm:text-[7.8pt] bg-white/95">
          <thead>
            <tr className="bg-[#0684E5] text-white font-display">
              <th className="p-1 border border-white text-center w-6">#</th>
              <th className="p-1 border border-white text-left w-[44%]">What I Wrote (Original Mistake)</th>
              <th className="p-1 border border-white text-left">Clean Natural French &amp; Key Fixes</th>
              <th className="p-1 border border-white text-center w-14">Ref</th>
            </tr>
          </thead>
          <tbody>
            {rowsToShow.map((s, idx) => (
              <tr key={s.num} className={idx % 2 === 0 ? 'bg-white' : 'bg-[#EFF8FA]'}>
                <td className="p-1 border border-[#D8E8EE] text-center font-display font-bold text-[#0D2E92] align-top">
                  {s.num}
                </td>
                <td className="p-1 border border-[#D8E8EE] align-top">
                  <div className="text-[#B91C1C] font-medium">✗ {s.original}</div>
                  <div className="text-[#4A5B6E] italic text-[7.4pt] mt-0.5">Meaning: {s.meaning}</div>
                </td>
                <td className="p-1 border border-[#D8E8EE] align-top">
                  <div className="text-[#0F6A4B] font-semibold">✓ {s.corrected}</div>
                  <div className="flex flex-wrap gap-x-2 gap-y-0.5 text-[7.3pt] text-[#162436] mt-0.5">
                    {s.keyFixes.map((fix) => (
                      <span key={fix}>• {fix}</span>
                    ))}
                  </div>
                </td>
                <td className="p-1 border border-[#D8E8EE] text-center font-mono-code font-bold text-[#1E80A0] align-middle whitespace-nowrap">
                  {s.pageRef}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <CalloutBox accent="pool">
        <strong className="font-display text-[#0D2E92] block mb-0.5">
          Entry #1 Clean Version to Read Aloud (DELF Practice)
        </strong>
        <p className="mb-0.5 text-[7.9pt] leading-snug">
          Bonjour ! Je me lance le défi d&apos;écrire pendant cinq minutes pour développer ma production écrite et orale. Cette semaine, je vais améliorer ma capacité à parler et à écrire en français, car mon objectif est de valider mon diplôme avec un niveau B2. Ensuite, je vais me forcer à écrire et à parler beaucoup avec les mots que je comprends déjà.
        </p>
        <p className="mb-0.5 text-[7.9pt] leading-snug">
          Aujourd&apos;hui, j&apos;ai deux séances d&apos;étude pour améliorer mon français. Dans un premier temps, j&apos;écris un texte comme celui-ci pour connaître mes points faibles à l&apos;écrit. Je sais que ma production écrite est très mauvaise, mais je veux m&apos;améliorer progressivement. Dans un deuxième temps, je cherche les règles de grammaire pour corriger mes erreurs ; bien sûr, il y a beaucoup de fautes. Pour continuer, je veux aussi écrire quatre fois pendant cinq minutes et chercher la bonne règle de grammaire. Avec ça, j&apos;apprends du vocabulaire, je révise la grammaire et j&apos;améliore ma compréhension orale et écrite en écoutant et en lisant. Voilà, c&apos;est tout pour ma liste d&apos;objectifs d&apos;aujourd&apos;hui. J&apos;espère réussir à obtenir le DELF B1 ou à parler couramment en un mois. Coucou !
        </p>
        <p className="text-[7.4pt] text-[#0D2E92] font-semibold">
          Word genders &amp; meanings for all sessions: Personal Glossary on Pages 17–22. Entry #2 (YSL) starts on Page 12.
        </p>
      </CalloutBox>
    </PageFrame>
  );
};
