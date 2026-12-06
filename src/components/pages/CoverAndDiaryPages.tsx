import React from 'react';
import {
  DIARY_SENTENCES,
  RECURRING_PATTERNS,
  REVIEW_SCHEDULE,
  WORKBOOK_META,
} from '../../data/grammarData';
import { DiarySentenceFix } from '../../types/grammar';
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
      title="MON CARNET DE GRAMMAIRE"
      subtitle="made by fira, for fira"
      accent="ocean"
      summaryText="Fix the 5 recurring patterns first, keep the 15-minute daily loop, and review on D+1, D+3, D+7, D+14, and D+30."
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

      <SectionHeading>My 5 Biggest Recurring Patterns — Fix These &amp; Most Errors Disappear</SectionHeading>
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
  filteredSentences: DiarySentenceFix[];
  searchQuery: string;
}

export const Page2DiaryComparison: React.FC<Page2Props> = ({ filteredSentences, searchQuery }) => {
  const rowsToShow = filteredSentences.length > 0 ? filteredSentences : DIARY_SENTENCES;

  return (
    <PageFrame
      id="page-2"
      pageNumber={2}
      title="MY DIARY BREAKDOWN · ALL 11 SENTENCES"
      subtitle="Sunday, 6 December 2026 · side-by-side comparison of what I wrote vs. clean natural French"
      accent="azure"
      summaryText="Every error maps directly to one of the 5 recurring patterns. Read the clean diary block aloud daily to build natural rhythm."
    >
      {searchQuery.trim() && filteredSentences.length === 0 && (
        <CalloutBox accent="peach">
          No diary sentences matched &ldquo;{searchQuery}&rdquo; — showing all 11 sentences below.
        </CalloutBox>
      )}

      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-xs sm:text-[8.1pt] bg-white/95">
          <thead>
            <tr className="bg-[#0684E5] text-white font-display">
              <th className="p-1.5 border border-white text-center w-7">#</th>
              <th className="p-1.5 border border-white text-left w-[44%]">What I Wrote (Original Mistake)</th>
              <th className="p-1.5 border border-white text-left">Clean Natural French &amp; Key Fixes</th>
              <th className="p-1.5 border border-white text-center w-16">Ref</th>
            </tr>
          </thead>
          <tbody>
            {rowsToShow.map((s, idx) => (
              <tr key={s.num} className={idx % 2 === 0 ? 'bg-white' : 'bg-[#EFF8FA]'}>
                <td className="p-1.5 border border-[#D8E8EE] text-center font-display font-bold text-[#0D2E92] align-top">
                  {s.num}
                </td>
                <td className="p-1.5 border border-[#D8E8EE] align-top">
                  <div className="text-[#B91C1C] font-medium">✗ {s.original}</div>
                  <div className="text-[#4A5B6E] italic text-[7.7pt] mt-0.5">Meaning: {s.meaning}</div>
                </td>
                <td className="p-1.5 border border-[#D8E8EE] align-top">
                  <div className="text-[#0F6A4B] font-semibold">✓ {s.corrected}</div>
                  <div className="flex flex-wrap gap-x-2.5 gap-y-0.5 text-[7.6pt] text-[#162436] mt-0.5">
                    {s.keyFixes.map((fix) => (
                      <span key={fix}>• {fix}</span>
                    ))}
                  </div>
                </td>
                <td className="p-1.5 border border-[#D8E8EE] text-center font-mono-code font-bold text-[#1E80A0] align-middle whitespace-nowrap">
                  {s.pageRef}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <CalloutBox accent="pool">
        <strong className="font-display text-[#0D2E92] block mb-1">
          Clean Version to Read Aloud for Fluency (DELF Practice)
        </strong>
        <p className="mb-1">
          Bonjour ! Je me lance le défi d&apos;écrire pendant cinq minutes pour développer ma production écrite et orale. Cette semaine, je vais améliorer ma capacité à parler et à écrire en français, car mon objectif est de valider mon diplôme avec un niveau B2. Ensuite, je vais me forcer à écrire et à parler beaucoup avec les mots que je comprends déjà.
        </p>
        <p className="mb-1">
          Aujourd&apos;hui, j&apos;ai deux séances d&apos;étude pour améliorer mon français. Dans un premier temps, j&apos;écris un texte comme celui-ci pour connaître mes points faibles à l&apos;écrit. Je sais que ma production écrite est très mauvaise, mais je veux m&apos;améliorer progressivement. Dans un deuxième temps, je cherche les règles de grammaire pour corriger mes erreurs ; bien sûr, il y a beaucoup de fautes. Pour continuer, je veux aussi écrire quatre fois pendant cinq minutes et chercher la bonne règle de grammaire. Avec ça, j&apos;apprends du vocabulaire, je révise la grammaire et j&apos;améliore ma compréhension orale et écrite en écoutant et en lisant.
        </p>
        <p>
          Voilà, c&apos;est tout pour ma liste d&apos;objectifs d&apos;aujourd&apos;hui. J&apos;espère réussir à obtenir le DELF B1 ou à parler couramment en un mois. Coucou !
        </p>
      </CalloutBox>
    </PageFrame>
  );
};
