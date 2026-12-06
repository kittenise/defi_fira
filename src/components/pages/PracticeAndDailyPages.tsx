import React from 'react';
import { DRILL_ITEMS } from '../../data/grammarData';
import { DrillItem } from '../../types/grammar';
import { checkDrillAnswer, filterDrillsByCategory } from '../../utils/workbookLogic';
import {
  CalloutBox,
  ColorPanel,
  CueSidebar,
  PageFrame,
  SectionHeading,
} from '../SheetPrimitives';

export const Page9GerondifAndUpgrades: React.FC = () => {
  return (
    <PageFrame
      id="page-9"
      pageNumber={9}
      title="7 · GÉRONDIF (EN + -ANT), QUI / QUE & NATURAL UPGRADES"
      subtitle='"by doing / while doing" · relative clauses · stopping word-for-word English translations'
      accent="saddle"
      summaryText="en + (nous - ons + ant) = by/while doing. Other prepositions take the infinitive! qui + verb; que + new subject + verb."
    >
      <SectionHeading>Part A · The Gérondif (en + -ant): Answering « Comment ? » (By / While Doing)</SectionHeading>
      <div className="grid grid-cols-1 md:grid-cols-[44mm_1fr] gap-2.5">
        <CueSidebar
          title="3-Step Formula"
          cues={[
            { label: 'Step 1', text: 'Take nous present (nous écoutons).' },
            { label: 'Step 2', text: 'Drop -ons (écout-).' },
            { label: 'Step 3', text: 'Add -ant & put en in front → en écoutant.' },
            { label: '3 Exceptions', text: 'en étant (être) · en ayant (avoir) · en sachant (savoir)' },
          ]}
        />

        <div className="space-y-2">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-xs sm:text-[8.2pt] bg-white/95">
                <thead>
                  <tr className="bg-[#1E80A0] text-white font-display">
                    <th className="p-1.5 border border-white text-left">Verb</th>
                    <th className="p-1.5 border border-white text-left">nous present</th>
                    <th className="p-1.5 border border-white text-left">Gérondif</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ['écouter / lire', 'écoutons / lisons', 'en écoutant · en lisant'],
                    ['écrire / parler', 'écrivons / parlons', 'en écrivant · en parlant'],
                    ['apprendre / faire', 'apprenons / faisons', 'en apprenant · en faisant'],
                    ['manger / commencer', 'mangeons / commençons', 'en mangeant · en commençant'],
                  ].map(([v, n, g], idx) => (
                    <tr key={v} className={idx % 2 === 0 ? 'bg-white' : 'bg-[#EFF8FA]'}>
                      <td className="p-1.5 border border-[#D8E8EE]">{v}</td>
                      <td className="p-1.5 border border-[#D8E8EE]">{n}</td>
                      <td className="p-1.5 border border-[#D8E8EE] font-bold text-[#0D2E92]">{g}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <ColorPanel title="4 Golden Rules + Preposition Trap" accent="ocean">
              <ul className="list-disc pl-4 space-y-0.5">
                <li><strong>1. Same subject:</strong> both verbs share the same doer.</li>
                <li><strong>2. Invariable:</strong> never adds -s or -e (<em>Elles lisent en écoutant</em>).</li>
                <li><strong>3. Repeat <em>en</em>:</strong> <em>en écoutant et <strong>en</strong> lisant</em>.</li>
                <li><strong>4. Reflexive matches subject:</strong> <em>Je progresse <strong>en me forçant</strong></em>.</li>
                <li><strong>TRAP:</strong> ONLY <em>en</em> takes <em>-ant</em>! Use <strong>infinitive</strong> after <em>pour écouter, sans traduire, avant d&apos;écrire</em>.</li>
              </ul>
            </ColorPanel>
          </div>

          <CalloutBox accent="cookie">
            <strong>Diary Fix:</strong>{' '}
            <span className="text-[#B91C1C]">✗ en écoute bien et lire</span>{' '}
            → <span className="text-[#0F6A4B] font-semibold">✓ J&apos;améliore ma compréhension en écoutant et en lisant.</span>
          </CalloutBox>
        </div>
      </div>

      <SectionHeading>Part B · Relative Pronouns QUI vs QUE (Linking Clauses Cleanly)</SectionHeading>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-xs sm:text-[8.3pt] bg-white/95">
            <thead>
              <tr className="bg-[#0684E5] text-white font-display">
                <th className="p-1.5 border border-white text-left w-12">Word</th>
                <th className="p-1.5 border border-white text-left">Role in 2nd Clause</th>
                <th className="p-1.5 border border-white text-left">Example</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="p-1.5 border border-[#D8E8EE] font-bold text-[#0D2E92]">qui</td>
                <td className="p-1.5 border border-[#D8E8EE]">Noun is the <strong>SUBJECT</strong> of next verb</td>
                <td className="p-1.5 border border-[#D8E8EE]">Les mots <strong>qui</strong> sont faciles</td>
              </tr>
              <tr className="bg-[#EFF8FA]">
                <td className="p-1.5 border border-[#D8E8EE] font-bold text-[#0D2E92]">que</td>
                <td className="p-1.5 border border-[#D8E8EE]">Noun is <strong>OBJECT</strong> + new subject follows</td>
                <td className="p-1.5 border border-[#D8E8EE]">Les mots <strong>que je</strong> comprends déjà</td>
              </tr>
            </tbody>
          </table>
        </div>

        <CalloutBox accent="sun">
          <strong className="block mb-0.5">Adverb Position &amp; Avant vs Déjà:</strong>
          • <strong>avant</strong> = before · <strong>déjà</strong> = already.<br />
          • Short adverbs (<em>déjà, aussi, beaucoup</em>) sit <strong>right after the conjugated verb</strong>: <em>je comprends déjà · je veux aussi écrire</em>.
        </CalloutBox>
      </div>

      <SectionHeading>Part C · Natural French Upgrades (Stop Translating Word-for-Word!)</SectionHeading>
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-xs sm:text-[8.3pt] bg-white/95">
          <thead>
            <tr className="bg-[#84572F] text-white font-display">
              <th className="p-1.5 border border-white text-left">English Habit / Trap</th>
              <th className="p-1.5 border border-white text-left">Natural French</th>
              <th className="p-1.5 border border-white text-left">Nuance to Remember</th>
            </tr>
          </thead>
          <tbody>
            {[
              ['target / course session / failure / weakness', "objectif · séance d'étude · erreur (faute) · point faible", 'faute is standard for language mistakes (faute de grammaire).'],
              ['make my French better / terrible', 'améliorer mon français · très mauvaise', 'terrible means "awesome" in casual French! Use mauvaise / nulle.'],
              ['know (person/thing) vs know (fact/skill)', 'connaître (mes points faibles) vs savoir (que… / nager)', 'connaître takes a direct noun; savoir takes a clause or infinitive.'],
              ['take / pass / obtain an exam', 'passer (sit exam) · réussir (pass) · obtenir (earn)', "J'espère réussir à obtenir le DELF B1."],
              ['Stuck on a word in brackets?', 'Explain around it in simple French!', 'e.g., "weakness" → ce que je fais mal (exact DELF oral skill!).'],
            ].map(([trap, nat, nuance], idx) => (
              <tr key={trap} className={idx % 2 === 0 ? 'bg-white' : 'bg-[#FAF3EC]'}>
                <td className="p-1.5 border border-[#D8E8EE] text-[#B91C1C] font-medium">{trap}</td>
                <td className="p-1.5 border border-[#D8E8EE] text-[#0F6A4B] font-semibold">{nat}</td>
                <td className="p-1.5 border border-[#D8E8EE]">{nuance}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </PageFrame>
  );
};

interface Page10Props {
  drillCategory: 'all' | DrillItem['category'];
  onChangeDrillCategory: (cat: 'all' | DrillItem['category']) => void;
  drillAnswers: Record<string, string>;
  onChangeDrillAnswer: (id: string, val: string) => void;
  showAllAnswers: boolean;
  onToggleShowAllAnswers: () => void;
  checkedDrills: boolean;
  onCheckDrills: () => void;
  onResetDrills: () => void;
}

export const Page10Drills: React.FC<Page10Props> = ({
  drillCategory,
  onChangeDrillCategory,
  drillAnswers,
  onChangeDrillAnswer,
  showAllAnswers,
  onToggleShowAllAnswers,
  checkedDrills,
  onCheckDrills,
  onResetDrills,
}) => {
  const visibleDrills = filterDrillsByCategory(DRILL_ITEMS, drillCategory);
  const correctCount = visibleDrills.filter((d) =>
    checkDrillAnswer(drillAnswers[d.id] ?? '', d.answer),
  ).length;

  return (
    <PageFrame
      id="page-10"
      pageNumber={10}
      title="8 · QUICK-FIRE PRACTICE DRILLS & ANSWER KEY"
      subtitle="active recall (Jin & Webb 2024: recall tests g = 1.07 vs recognition 0.50) · test yourself on screen or fold the answer key when printed"
      accent="azure"
      summaryText="Practice these blind on D+3 and D+7. Circle any item you miss and re-read that page before your next diary entry."
    >
      <div className="no-print flex flex-wrap items-center justify-between gap-2 bg-[#EFF8FA] border border-[#B3D9E0] rounded-md p-2">
        <div className="flex flex-wrap items-center gap-1 bg-white p-1 rounded border border-[#D8E8EE]">
          {[
            { id: 'all', label: 'All 22 Drills' },
            { id: 'verbs-prepositions', label: 'Verbs & Preps (8)' },
            { id: 'cod-coi-noun', label: 'COD/COI & Noun+de (8)' },
            { id: 'advanced-structures', label: 'Next Level (6)' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => onChangeDrillCategory(tab.id as 'all' | DrillItem['category'])}
              className={`px-2.5 py-1 text-xs font-semibold rounded transition-colors cursor-pointer whitespace-nowrap ${
                drillCategory === tab.id
                  ? 'bg-[#1E80A0] text-white'
                  : 'text-[#3A4D60] hover:bg-[#EAF5F8]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {checkedDrills && (
            <span className="font-mono-code text-xs font-bold text-[#0D2E92]">
              Score: {correctCount} / {visibleDrills.length}
            </span>
          )}
          <button
            type="button"
            onClick={onCheckDrills}
            className="px-3 py-1 text-xs font-semibold rounded bg-[#0684E5] text-white hover:bg-[#0D2E92] transition-colors cursor-pointer whitespace-nowrap"
          >
            Check My Answers
          </button>
          <button
            type="button"
            onClick={onToggleShowAllAnswers}
            className="px-3 py-1 text-xs font-semibold rounded border border-[#1E80A0] text-[#1E80A0] bg-white hover:bg-[#EAF5F8] transition-colors cursor-pointer whitespace-nowrap"
          >
            {showAllAnswers ? 'Hide Explanations' : 'Reveal Key'}
          </button>
          <button
            type="button"
            onClick={onResetDrills}
            className="px-2.5 py-1 text-xs font-medium rounded text-[#4A5B6E] hover:text-[#162436] hover:bg-white transition-colors cursor-pointer whitespace-nowrap"
          >
            Reset
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
        {visibleDrills.map((d, idx) => {
          const val = drillAnswers[d.id] ?? '';
          const isCorrect = checkedDrills && checkDrillAnswer(val, d.answer);
          const isWrong = checkedDrills && !isCorrect;

          return (
            <div
              key={d.id}
              className={`p-2 rounded border text-xs sm:text-[8.2pt] ${
                isCorrect
                  ? 'bg-[#EAF7EE] border-[#0F6A4B]'
                  : isWrong
                  ? 'bg-[#FDECEB] border-[#B91C1C]'
                  : 'bg-white/95 border-[#CBE2E8]'
              }`}
            >
              <div className="font-medium text-[#162436]">
                <strong className="font-mono-code text-[#0D2E92]">#{idx + 1}</strong> {d.prompt}
              </div>
              <div className="text-[7.7pt] text-[#4A5B6E] italic mt-0.5">Tip: {d.hint}</div>

              <div className="mt-1.5 no-print">
                <input
                  type="text"
                  value={val}
                  onChange={(e) => onChangeDrillAnswer(d.id, e.target.value)}
                  placeholder="Type answer (use · or , between blanks)..."
                  aria-label={`Answer for drill ${idx + 1}`}
                  className="w-full px-2 py-1 text-xs bg-white border border-[#B3D9E0] rounded focus:outline-none focus:border-[#0684E5]"
                />
              </div>

              <div className="hidden print:block h-4 border-b border-[#92ADA4] mt-1" />

              {(showAllAnswers || checkedDrills) && (
                <div className="mt-1 text-[7.8pt] leading-snug">
                  <span className="font-semibold text-[#0F6A4B]">✓ {d.answer}</span>
                  <span className="text-[#4A5B6E]"> — {d.explanation}</span>
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className={showAllAnswers ? 'block' : 'hidden print-show-answer'}>
        <SectionHeading>Printable Answer Key (Fold Under When Testing Yourself!)</SectionHeading>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-3 gap-y-1 p-2 rounded-md border border-[#84572F] bg-[#FAF3EC] text-[7.6pt]">
          {DRILL_ITEMS.map((d, idx) => (
            <div key={d.id}>
              <strong>#{idx + 1}:</strong>{' '}
              <span className="text-[#0F6A4B] font-semibold">✓ {d.answer}</span> — {d.explanation}
            </div>
          ))}
        </div>
      </div>
    </PageFrame>
  );
};

export const Page11DailyWorksheet: React.FC = () => {
  return (
    <PageFrame
      id="page-11"
      pageNumber={11}
      title="9 · MY DAILY 15-MINUTE DIARY WORKSHEET"
      subtitle="print multiple copies of this page · 10 min write + 2 min mark + 3 min fix"
      accent="turquoise"
      summaryText="One small pattern practiced daily beats memorizing ten rules at once. Bon courage !"
    >
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
        <div className="p-2 rounded-md border-[1.5px] border-[#F1A805] bg-[#FFF8E6]">
          <strong className="block font-display text-[8pt] uppercase tracking-wider text-[#84572F] mb-1">
            Date
          </strong>
          <div className="border-b border-[#84572F]/40 h-5" />
        </div>
        <div className="p-2 rounded-md border-[1.5px] border-[#4ABBBD] bg-[#EFF8FA]">
          <strong className="block font-display text-[8pt] uppercase tracking-wider text-[#1E80A0] mb-1">
            Timer
          </strong>
          <span>10 min write · 2 min mark · 3 min fix</span>
        </div>
        <div className="p-2 rounded-md border-[1.5px] border-[#84572F] bg-[#FFF5E8]">
          <strong className="block font-display text-[8pt] uppercase tracking-wider text-[#84572F] mb-1">
            Today&apos;s 1 Focus Pattern
          </strong>
          <span>☐ Verbs · ☐ Gender · ☐ Preps · ☐ COD/COI · ☐ Links</span>
        </div>
      </div>

      <CalloutBox accent="pool">
        <strong className="block mb-1 text-[#0D2E92]">Warm-Up Sentence Skeletons (Complete 2 Before Free-Writing):</strong>
        <p className="mb-1">
          1. <em>Aujourd&apos;hui, je _________________________ pendant _______________ pour _________________________.</em>
        </p>
        <p>
          2. <em>Je veux _________________________ en _________________________ (en + -ant) et _________________________.</em>
        </p>
      </CalloutBox>

      <SectionHeading>Step 1 · 10-Minute Free Write (French Only — Explain Unknown Words in Simple French!)</SectionHeading>
      <div className="border-[1.2px] border-[#1E80A0] rounded-md bg-white px-3 py-1.5">
        {Array.from({ length: 11 }).map((_, idx) => (
          <div key={idx} className="h-6 border-b border-[#C6DFE6] last:border-b-0" />
        ))}
      </div>

      <SectionHeading>Step 2 · 5-Minute Fix-It Audit (Mark Verbs &amp; Objects, Then Diagnose Why!)</SectionHeading>
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-xs sm:text-[8.4pt] bg-white/95">
          <thead>
            <tr className="bg-[#1E80A0] text-white font-display">
              <th className="p-1.5 border border-white text-left w-[34%]">What I Wrote</th>
              <th className="p-1.5 border border-white text-left w-[36%]">Corrected French</th>
              <th className="p-1.5 border border-white text-left">Why? (Which Pattern / Page?)</th>
            </tr>
          </thead>
          <tbody>
            {Array.from({ length: 5 }).map((_, idx) => (
              <tr key={idx}>
                <td className="h-7 border border-[#D8E8EE]" />
                <td className="h-7 border border-[#D8E8EE]" />
                <td className="h-7 border border-[#D8E8EE]" />
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <CalloutBox accent="sun">
        <strong className="block mb-0.5 text-[#84572F]">Final 60-Second Proofread Checklist:</strong>
        <span>
          ☐ Every <em>je</em> verb conjugated (-e / -s / -x)? &nbsp;
          ☐ Noun gender checked (<em>le/la · mon/ma · du/de la</em>)? &nbsp;
          ☐ <em>chercher / attendre / écouter / regarder</em> without <em>pour/à</em>? &nbsp;
          ☐ <em>pendant</em> for duration? &nbsp;
          ☐ Different subject after <em>vouloir</em> uses <em>que + subjunctive</em>?
        </span>
      </CalloutBox>
    </PageFrame>
  );
};
