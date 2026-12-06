export type BeachColorKey =
  | 'ocean'
  | 'azure'
  | 'cobalt'
  | 'turquoise'
  | 'pool'
  | 'mint'
  | 'sage'
  | 'sun'
  | 'butter'
  | 'peach'
  | 'cookie'
  | 'saddle';

export interface RecurringPattern {
  id: number;
  title: string;
  wrongExamples: string;
  rightExamples: string;
  ruleInOneLine: string;
  pageRef: string;
  color: BeachColorKey;
}

export interface DiarySentenceFix {
  num: number;
  original: string;
  meaning: string;
  corrected: string;
  keyFixes: string[];
  pageRef: string;
}

export interface ReviewScheduleRow {
  id: string;
  interval: string;
  dateLabel: string;
  focusTip: string;
}

export interface VerbConjugationRow {
  verb: string;
  meaning: string;
  je: string;
  tu: string;
  il: string;
  nous: string;
  vous: string;
  ils: string;
  highlightNote?: string;
}

export interface DrillItem {
  id: string;
  category: 'verbs-prepositions' | 'cod-coi-noun' | 'advanced-structures';
  prompt: string;
  hint: string;
  answer: string;
  explanation: string;
}

export type YslDrillCategory = 'tenses-no-ing' | 'que-si-sounds' | 'preps-traps';

export interface YslDrillItem {
  id: string;
  category: YslDrillCategory;
  prompt: string;
  hint: string;
  answer: string;
  explanation: string;
}

export interface YslWorkedExample {
  topic: string;
  wrong: string;
  right: string;
  why: string;
}

export interface YslErrorHuntItem {
  id: string;
  flawedSentence: string;
  trapsHint: string;
  correctedSentence: string;
  why: string;
}

export interface PageMeta {
  id: string;
  number: number;
  shortTitle: string;
  sectionTag: string;
  accent: BeachColorKey;
}

export type GlossaryCategory = 'all' | 'noun-m' | 'noun-f' | 'verb' | 'adj-adv-expr';

export type GlossarySessionFilter = 'all' | 'S1' | 'S2';

export interface GlossaryEntry {
  id: string;
  word: string;
  category: Exclude<GlossaryCategory, 'all'>;
  genderBadge: string;
  sourceLabel: string;
  session?: 'S1' | 'S2';
  meanings: string;
  usageNote: string;
}

export interface DiaryRepositoryMeta {
  id: string;
  entryNumber: number;
  dateLabel: string;
  sessionLabel: string;
  topicTitle: string;
  sentenceCount: number;
  targetPageId: string;
  pageRangeLabel: string;
  topFocus: string;
  isCustom?: boolean;
}

export interface CustomDiaryEntry {
  id: string;
  entryNumber: number;
  dateLabel: string;
  sessionLabel: string;
  topicTitle: string;
  draftText: string;
  correctedText: string;
  explanationNotes: string;
  focusTag: string;
  createdAt: string;
}
