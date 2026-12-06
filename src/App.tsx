/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useMemo, useState } from 'react';
import { TopBar } from './components/TopBar';
import { WorkspaceToolbar } from './components/WorkspaceToolbar';
import {
  Page3SentenceSkeleton,
  Page4Verbs,
  Page5CodCoi,
} from './components/pages/CoreGrammarPages';
import {
  Page1Dashboard,
  Page2DiaryComparison,
} from './components/pages/CoverAndDiaryPages';
import {
  Page6Prepositions,
  Page7NounDeNoun,
  Page8AdvancedPart1,
} from './components/pages/NuanceGrammarPages';
import {
  Page10Drills,
  Page11DailyWorksheet,
  Page9GerondifAndUpgrades,
} from './components/pages/PracticeAndDailyPages';
import { DIARY_SENTENCES, REVIEW_SCHEDULE } from './data/grammarData';
import { DrillItem } from './types/grammar';
import {
  buildStandaloneHtml,
  calculateReviewCompletion,
  filterDiarySentences,
} from './utils/workbookLogic';

const STORAGE_KEYS = {
  reviewChecked: 'carnet_grammaire_review_checked_v1',
  reviewNotes: 'carnet_grammaire_review_notes_v1',
  drillAnswers: 'carnet_grammaire_drill_answers_v1',
};

function readStorageObject<T extends Record<string, unknown>>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
      return parsed as T;
    }
    return fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [reviewChecked, setReviewChecked] = useState<Record<string, boolean>>(() =>
    readStorageObject<Record<string, boolean>>(STORAGE_KEYS.reviewChecked, {}),
  );
  const [reviewNotes, setReviewNotes] = useState<Record<string, string>>(() =>
    readStorageObject<Record<string, string>>(STORAGE_KEYS.reviewNotes, {}),
  );
  const [drillAnswers, setDrillAnswers] = useState<Record<string, string>>(() =>
    readStorageObject<Record<string, string>>(STORAGE_KEYS.drillAnswers, {}),
  );

  const [searchQuery, setSearchQuery] = useState('');
  const [drillCategory, setDrillCategory] = useState<'all' | DrillItem['category']>('all');
  const [showAllAnswers, setShowAllAnswers] = useState(false);
  const [checkedDrills, setCheckedDrills] = useState(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.reviewChecked, JSON.stringify(reviewChecked));
    } catch {
      // Ignore storage quota errors
    }
  }, [reviewChecked]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.reviewNotes, JSON.stringify(reviewNotes));
    } catch {
      // Ignore storage quota errors
    }
  }, [reviewNotes]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.drillAnswers, JSON.stringify(drillAnswers));
    } catch {
      // Ignore storage quota errors
    }
  }, [drillAnswers]);

  const filteredSentences = useMemo(
    () => filterDiarySentences(DIARY_SENTENCES, searchQuery),
    [searchQuery],
  );

  const reviewStats = useMemo(
    () => calculateReviewCompletion(reviewChecked, REVIEW_SCHEDULE.length),
    [reviewChecked],
  );

  const handleToggleReview = (id: string) => {
    setReviewChecked((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const handleChangeReviewNote = (id: string, note: string) => {
    setReviewNotes((prev) => ({
      ...prev,
      [id]: note,
    }));
  };

  const handleChangeDrillAnswer = (id: string, val: string) => {
    setDrillAnswers((prev) => ({
      ...prev,
      [id]: val,
    }));
    if (checkedDrills) {
      setCheckedDrills(false);
    }
  };

  const handleResetDrills = () => {
    setDrillAnswers({});
    setCheckedDrills(false);
    setShowAllAnswers(false);
  };

  const handleDownloadHtml = () => {
    const htmlContent = buildStandaloneHtml();
    const blob = new Blob([htmlContent], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'mon-carnet-de-grammaire.html';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  return (
    <div className="min-h-screen bg-[#EBF4F6] text-[#162436]">
      <TopBar onPrint={() => window.print()} />

      <WorkspaceToolbar
        reviewCompleted={reviewStats.completed}
        reviewTotal={reviewStats.total}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        matchedCount={filteredSentences.length}
        totalDiaryCount={DIARY_SENTENCES.length}
        onDownloadHtml={handleDownloadHtml}
      />

      <main className="print-container py-6 px-3 sm:px-6 space-y-6">
        <Page1Dashboard
          reviewChecked={reviewChecked}
          reviewNotes={reviewNotes}
          onToggleReview={handleToggleReview}
          onChangeReviewNote={handleChangeReviewNote}
        />
        <Page2DiaryComparison
          filteredSentences={filteredSentences}
          searchQuery={searchQuery}
        />
        <Page3SentenceSkeleton />
        <Page4Verbs />
        <Page5CodCoi />
        <Page6Prepositions />
        <Page7NounDeNoun />
        <Page8AdvancedPart1 />
        <Page9GerondifAndUpgrades />
        <Page10Drills
          drillCategory={drillCategory}
          onChangeDrillCategory={setDrillCategory}
          drillAnswers={drillAnswers}
          onChangeDrillAnswer={handleChangeDrillAnswer}
          showAllAnswers={showAllAnswers}
          onToggleShowAllAnswers={() => setShowAllAnswers((prev) => !prev)}
          checkedDrills={checkedDrills}
          onCheckDrills={() => setCheckedDrills(true)}
          onResetDrills={handleResetDrills}
        />
        <Page11DailyWorksheet />
      </main>
    </div>
  );
}
