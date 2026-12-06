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
  CustomDiaryEntriesSection,
  Page12YslBreakdown,
  Page13YslCleanAndFacts,
  Page14YslTensesAndPreps,
  Page15YslQueSiAndSounds,
  Page16YslDrillsAndExercises,
} from './components/pages/DiaryRepositoryPages';
import {
  Page17GlossaryMascNouns,
  Page18GlossaryFemNouns,
  Page19GlossaryVerbs,
  Page20GlossaryModifiers,
  Page21YslGlossaryNouns,
  Page22YslGlossaryVerbsIdioms,
} from './components/pages/GlossaryPages';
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
import {
  GLOSSARY_NOUNS,
  GLOSSARY_OTHER,
  YSL_GLOSSARY_NOUNS,
  YSL_GLOSSARY_OTHER,
} from './data/glossaryData';
import { DIARY_SENTENCES, REVIEW_SCHEDULE } from './data/grammarData';
import { YSL_SENTENCES } from './data/yslRepositoryData';
import {
  CustomDiaryEntry,
  DrillItem,
  GlossaryCategory,
  GlossarySessionFilter,
  YslDrillCategory,
} from './types/grammar';
import {
  buildStandaloneHtml,
  calculateReviewCompletion,
  filterDiarySentences,
  filterGlossaryEntries,
  filterRepositoryCustomEntries,
} from './utils/workbookLogic';

const STORAGE_KEYS = {
  reviewChecked: 'carnet_grammaire_review_checked_v1',
  reviewNotes: 'carnet_grammaire_review_notes_v1',
  drillAnswers: 'carnet_grammaire_drill_answers_v1',
  yslDrillAnswers: 'carnet_grammaire_ysl_drills_v1',
  customEntries: 'carnet_grammaire_custom_entries_v1',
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

function readStorageArray<T>(key: string, fallback: T[]): T[] {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return parsed as T[];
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
  const [yslDrillAnswers, setYslDrillAnswers] = useState<Record<string, string>>(() =>
    readStorageObject<Record<string, string>>(STORAGE_KEYS.yslDrillAnswers, {}),
  );
  const [customEntries, setCustomEntries] = useState<CustomDiaryEntry[]>(() =>
    readStorageArray<CustomDiaryEntry>(STORAGE_KEYS.customEntries, []),
  );

  const [searchQuery, setSearchQuery] = useState('');
  const [glossaryQuery, setGlossaryQuery] = useState('');
  const [glossaryCategory, setGlossaryCategory] = useState<GlossaryCategory>('all');
  const [glossarySession, setGlossarySession] = useState<GlossarySessionFilter>('all');
  const [drillCategory, setDrillCategory] = useState<'all' | DrillItem['category']>('all');
  const [showAllAnswers, setShowAllAnswers] = useState(false);
  const [checkedDrills, setCheckedDrills] = useState(false);
  const [yslDrillCategory, setYslDrillCategory] = useState<'all' | YslDrillCategory>('all');
  const [showYslAnswers, setShowYslAnswers] = useState(false);
  const [checkedYslDrills, setCheckedYslDrills] = useState(false);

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

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.yslDrillAnswers, JSON.stringify(yslDrillAnswers));
    } catch {
      // Ignore storage quota errors
    }
  }, [yslDrillAnswers]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.customEntries, JSON.stringify(customEntries));
    } catch {
      // Ignore storage quota errors
    }
  }, [customEntries]);

  const filteredEntry1Sentences = useMemo(
    () => filterDiarySentences(DIARY_SENTENCES, searchQuery),
    [searchQuery],
  );

  const filteredEntry2Sentences = useMemo(
    () => filterDiarySentences(YSL_SENTENCES, searchQuery),
    [searchQuery],
  );

  const filteredCustomEntries = useMemo(
    () => filterRepositoryCustomEntries(customEntries, searchQuery),
    [customEntries, searchQuery],
  );

  const filteredGlossaryNouns = useMemo(
    () => filterGlossaryEntries(GLOSSARY_NOUNS, glossaryCategory, glossaryQuery, glossarySession),
    [glossaryCategory, glossaryQuery, glossarySession],
  );

  const filteredGlossaryOther = useMemo(
    () => filterGlossaryEntries(GLOSSARY_OTHER, glossaryCategory, glossaryQuery, glossarySession),
    [glossaryCategory, glossaryQuery, glossarySession],
  );

  const filteredYslNouns = useMemo(
    () => filterGlossaryEntries(YSL_GLOSSARY_NOUNS, glossaryCategory, glossaryQuery, glossarySession),
    [glossaryCategory, glossaryQuery, glossarySession],
  );

  const filteredYslOther = useMemo(
    () => filterGlossaryEntries(YSL_GLOSSARY_OTHER, glossaryCategory, glossaryQuery, glossarySession),
    [glossaryCategory, glossaryQuery, glossarySession],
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

  const handleChangeYslDrillAnswer = (id: string, val: string) => {
    setYslDrillAnswers((prev) => ({
      ...prev,
      [id]: val,
    }));
    if (checkedYslDrills) {
      setCheckedYslDrills(false);
    }
  };

  const handleResetYslDrills = () => {
    setYslDrillAnswers({});
    setCheckedYslDrills(false);
    setShowYslAnswers(false);
  };

  const handleAddCustomEntry = (
    entry: Omit<CustomDiaryEntry, 'id' | 'entryNumber' | 'createdAt'>,
  ) => {
    setCustomEntries((prev) => {
      const nextEntryNumber = prev.reduce((max, item) => Math.max(max, item.entryNumber), 2) + 1;
      return [
        ...prev,
        {
          ...entry,
          id: `custom-entry-${Date.now()}`,
          entryNumber: nextEntryNumber,
          createdAt: new Date().toISOString(),
        },
      ];
    });
  };

  const handleDeleteCustomEntry = (id: string) => {
    setCustomEntries((prev) => prev.filter((item) => item.id !== id));
  };

  const handleDownloadHtml = () => {
    const htmlContent = buildStandaloneHtml(customEntries);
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

  const glossarySharedProps = {
    glossaryQuery,
    glossaryCategory,
    glossarySession,
    onGlossaryQueryChange: setGlossaryQuery,
    onGlossaryCategoryChange: setGlossaryCategory,
    onGlossarySessionChange: setGlossarySession,
    filteredNouns: filteredGlossaryNouns,
    filteredOther: filteredGlossaryOther,
    filteredYslNouns,
    filteredYslOther,
  };

  return (
    <div className="min-h-screen bg-[#EBF4F6] text-[#162436]">
      <TopBar onPrint={() => window.print()} />

      <WorkspaceToolbar
        reviewCompleted={reviewStats.completed}
        reviewTotal={reviewStats.total}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        matchedCount={filteredEntry1Sentences.length + filteredEntry2Sentences.length}
        totalDiaryCount={DIARY_SENTENCES.length + YSL_SENTENCES.length}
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
          filteredEntry1Sentences={filteredEntry1Sentences}
          filteredEntry2Sentences={filteredEntry2Sentences}
          searchQuery={searchQuery}
          customEntries={customEntries}
          onAddCustomEntry={handleAddCustomEntry}
          onDeleteCustomEntry={handleDeleteCustomEntry}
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
        <Page12YslBreakdown
          filteredYslSentences={filteredEntry2Sentences}
          searchQuery={searchQuery}
        />
        <Page13YslCleanAndFacts />
        <Page14YslTensesAndPreps />
        <Page15YslQueSiAndSounds />
        <Page16YslDrillsAndExercises
          yslDrillCategory={yslDrillCategory}
          onChangeYslDrillCategory={setYslDrillCategory}
          yslDrillAnswers={yslDrillAnswers}
          onChangeYslDrillAnswer={handleChangeYslDrillAnswer}
          showYslAnswers={showYslAnswers}
          onToggleShowYslAnswers={() => setShowYslAnswers((prev) => !prev)}
          checkedYslDrills={checkedYslDrills}
          onCheckYslDrills={() => setCheckedYslDrills(true)}
          onResetYslDrills={handleResetYslDrills}
        />
        <CustomDiaryEntriesSection
          customEntries={filteredCustomEntries}
          onDeleteCustomEntry={handleDeleteCustomEntry}
        />
        <Page17GlossaryMascNouns {...glossarySharedProps} />
        <Page18GlossaryFemNouns {...glossarySharedProps} />
        <Page19GlossaryVerbs {...glossarySharedProps} />
        <Page20GlossaryModifiers {...glossarySharedProps} />
        <Page21YslGlossaryNouns {...glossarySharedProps} />
        <Page22YslGlossaryVerbsIdioms {...glossarySharedProps} />
      </main>
    </div>
  );
}
