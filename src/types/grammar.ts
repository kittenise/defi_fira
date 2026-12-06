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

export interface PageMeta {
  id: string;
  number: number;
  shortTitle: string;
  sectionTag: string;
  accent: BeachColorKey;
}
