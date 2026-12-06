import React from 'react';
import {
  ALL_GLOSSARY_NOUNS,
  ALL_GLOSSARY_OTHER,
  GLOSSARY_NOUNS,
  GLOSSARY_OTHER,
  YSL_GLOSSARY_NOUNS,
  YSL_GLOSSARY_OTHER,
} from '../../data/glossaryData';
import {
  GlossaryCategory,
  GlossaryEntry,
  GlossarySessionFilter,
} from '../../types/grammar';
import { CalloutBox, PageFrame, SectionHeading } from '../SheetPrimitives';

interface GlossaryFilterProps {
  glossaryQuery: string;
  glossaryCategory: GlossaryCategory;
  glossarySession: GlossarySessionFilter;
  onGlossaryQueryChange: (value: string) => void;
  onGlossaryCategoryChange: (cat: GlossaryCategory) => void;
  onGlossarySessionChange: (session: GlossarySessionFilter) => void;
  filteredNouns: GlossaryEntry[];
  filteredOther: GlossaryEntry[];
  filteredYslNouns: GlossaryEntry[];
  filteredYslOther: GlossaryEntry[];
}

const TOTAL_GLOSSARY_COUNT = ALL_GLOSSARY_NOUNS.length + ALL_GLOSSARY_OTHER.length;

const FILTER_OPTIONS: { id: GlossaryCategory; label: string }[] = [
  { id: 'all', label: `All (${TOTAL_GLOSSARY_COUNT})` },
  { id: 'noun-m', label: 'Masc. (m.)' },
  { id: 'noun-f', label: 'Fem. (f.)' },
  { id: 'verb', label: 'Verbs' },
  { id: 'adj-adv-expr', label: 'Adj/Adv/Expr' },
];

const SESSION_OPTIONS: { id: GlossarySessionFilter; label: string }[] = [
  { id: 'all', label: 'All Sessions' },
  { id: 'S1', label: 'S1: Goals' },
  { id: 'S2', label: 'S2: YSL' },
];

function getSourceColorClass(sourceLabel: string): string {
  if (sourceLabel.includes('draft + final')) return 'text-[#0D2E92]';
  if (sourceLabel.includes('final')) return 'text-[#0F6A4B]';
  if (sourceLabel.includes('draft')) return 'text-[#B91C1C]';
  if (sourceLabel.includes('video')) return 'text-[#84572F]';
  return 'text-[#4A5B6E]';
}

const GlossaryTable: React.FC<{
  entries: GlossaryEntry[];
  headerBg: string;
  headerText?: string;
  rowAltBg: string;
  badgeBg: string;
  wordColLabel: string;
  typeColLabel?: string;
}> = ({
  entries,
  headerBg,
  headerText = 'text-white',
  rowAltBg,
  badgeBg,
  wordColLabel,
  typeColLabel = 'Gender / Type',
}) => (
  <div className="overflow-x-auto">
    <table className="w-full border-collapse text-xs sm:text-[8pt] bg-white/95">
      <thead>
        <tr className={`${headerBg} ${headerText} font-display`}>
          <th className="py-1 px-2 border border-white text-left w-[26%]">{wordColLabel}</th>
          <th className="py-1 px-2 border border-white text-center w-[11%]">{typeColLabel}</th>
          <th className="py-1 px-2 border border-white text-left w-[33%]">What It May Mean</th>
          <th className="py-1 px-2 border border-white text-left w-[30%]">Origin &amp; Usage Tip</th>
        </tr>
      </thead>
      <tbody>
        {entries.map((entry, idx) => (
          <tr key={entry.id} className={idx % 2 === 0 ? 'bg-white' : rowAltBg}>
            <td className="py-0.5 px-2 border border-[#D8E8EE] font-semibold text-[#162436] align-top">
              {entry.word}
            </td>
            <td className="py-0.5 px-2 border border-[#D8E8EE] text-center align-top whitespace-nowrap">
              <span className={`font-mono-code font-bold px-1.5 py-0.5 rounded text-[7.3pt] ${badgeBg}`}>
                {entry.genderBadge}
              </span>
            </td>
            <td className="py-0.5 px-2 border border-[#D8E8EE] text-[#162436] align-top">
              {entry.meanings}
            </td>
            <td className="py-0.5 px-2 border border-[#D8E8EE] align-top">
              <span className={`font-semibold text-[7.2pt] mr-1 ${getSourceColorClass(entry.sourceLabel)}`}>
                [{entry.sourceLabel}]
              </span>
              <span className="text-[#3A4D60]">{entry.usageNote}</span>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

const ActiveFilterBanner: React.FC<{
  glossaryQuery: string;
  glossaryCategory: GlossaryCategory;
  glossarySession: GlossarySessionFilter;
  onReset: () => void;
  shownCount: number;
  totalCount: number;
  pageLabel: string;
}> = ({
  glossaryQuery,
  glossaryCategory,
  glossarySession,
  onReset,
  shownCount,
  totalCount,
  pageLabel,
}) => {
  if (!glossaryQuery.trim() && glossaryCategory === 'all' && glossarySession === 'all') return null;
  return (
    <div className="no-print flex items-center justify-between gap-2 bg-[#FFF8E6] border border-[#F1A805] rounded-md px-3 py-1.5 text-xs">
      <span>
        Glossary filter active: {shownCount}/{totalCount} entries on {pageLabel}.
      </span>
      <button
        type="button"
        onClick={onReset}
        className="font-semibold text-[#0D2E92] underline cursor-pointer whitespace-nowrap"
      >
        Reset filter
      </button>
    </div>
  );
};

export const Page17GlossaryMascNouns: React.FC<GlossaryFilterProps> = ({
  glossaryQuery,
  glossaryCategory,
  glossarySession,
  onGlossaryQueryChange,
  onGlossaryCategoryChange,
  onGlossarySessionChange,
  filteredNouns,
}) => {
  const mascNouns =
    glossarySession === 'S2'
      ? []
      : filteredNouns.filter((n) => n.category === 'noun-m');
  const totalMasc = GLOSSARY_NOUNS.filter((n) => n.category === 'noun-m').length;
  const hasFilter =
    glossaryQuery.trim().length > 0 ||
    glossaryCategory !== 'all' ||
    glossarySession !== 'all';

  const resetFilter = () => {
    onGlossaryQueryChange('');
    onGlossaryCategoryChange('all');
    onGlossarySessionChange('all');
  };

  return (
    <PageFrame
      id="page-17"
      pageNumber={17}
      totalPages={22}
      title="PERSONAL GLOSSARY I: S1 MASCULINE NOUNS (LE / UN)"
      subtitle="Entry #1 masculine nouns (draft & final) · Entry #2 YSL nouns on Page 21"
      accent="ocean"
      summaryText="All languages (le français), -ment/-eau nouns, and uncountable le vocabulaire are masculine: use le / un / mon / du."
    >
      <div className="no-print bg-[#EFF8FA] border border-[#B3D9E0] rounded-md p-2 space-y-1.5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1">
            {FILTER_OPTIONS.map((opt) => {
              const active = glossaryCategory === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => onGlossaryCategoryChange(opt.id)}
                  className={`px-2 py-1 rounded text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                    active
                      ? 'bg-[#1E80A0] text-white'
                      : 'bg-white text-[#162436] border border-[#B3D9E0] hover:bg-[#EAF5F8]'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
            <span aria-hidden="true" className="mx-1 text-[#92ADA4]">|</span>
            {SESSION_OPTIONS.map((opt) => {
              const active = glossarySession === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => onGlossarySessionChange(opt.id)}
                  className={`px-2 py-1 rounded text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                    active
                      ? 'bg-[#0D2E92] text-white'
                      : 'bg-white text-[#162436] border border-[#B3D9E0] hover:bg-[#EAF5F8]'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
          <div className="flex items-center gap-1.5 shrink-0">
            <input
              type="search"
              value={glossaryQuery}
              onChange={(e) => onGlossaryQueryChange(e.target.value)}
              placeholder="Filter all 116 glossary words..."
              aria-label="Filter personal glossary"
              className="w-full md:w-48 px-2.5 py-1 text-xs bg-white border border-[#92ADA4] rounded text-[#162436] placeholder:text-[#68808E] focus:outline-none focus:border-[#0684E5]"
            />
            {hasFilter && (
              <button
                type="button"
                onClick={resetFilter}
                className="px-2 py-1 text-xs font-semibold text-[#0D2E92] hover:underline whitespace-nowrap cursor-pointer"
              >
                Reset
              </button>
            )}
          </div>
        </div>
        {hasFilter && (
          <p className="text-[11px] text-[#4A5B6E]">
            Showing {mascNouns.length}/{totalMasc} Session 1 masc. nouns on Page 17 (check Pages 18–22 for Fem/Verbs/YSL). Reset before printing for all 22 pages.
          </p>
        )}
      </div>

      <CalloutBox accent="pool">
        <strong>Origin Key:</strong>{' '}
        <span className="font-semibold text-[#0D2E92]">[draft + final]</span> = kept ·{' '}
        <span className="font-semibold text-[#0F6A4B]">[final]</span> = clean upgrade ·{' '}
        <span className="font-semibold text-[#B91C1C]">[draft]</span> = needs swap ·{' '}
        <span className="font-semibold text-[#84572F]">[video]</span> = YSL transcript word.
      </CalloutBox>

      {mascNouns.length === 0 ? (
        <CalloutBox accent="peach">
          No Session 1 masculine nouns match this filter. Check Pages 18–22 or{' '}
          <button type="button" onClick={resetFilter} className="font-semibold text-[#0D2E92] underline cursor-pointer">
            reset filter
          </button>
          .
        </CalloutBox>
      ) : (
        <>
          <SectionHeading>Session 1 Masculine Nouns — le / un / mon / ce / du ({mascNouns.length})</SectionHeading>
          <GlossaryTable
            entries={mascNouns}
            headerBg="bg-[#1E80A0]"
            rowAltBg="bg-[#EFF8FA]"
            badgeBg="bg-[#EAF5F8] text-[#0D2E92]"
            wordColLabel="Masculine Noun"
            typeColLabel="Gender"
          />
        </>
      )}

      <CalloutBox accent="sun">
        <strong>Masculine Trap Watch:</strong> <em>le cours</em> (m. = class/lesson) vs <em>la course</em> (f. = race/errands) · <em>le temps</em> (m. = time/tense/weather) vs <em>la fois</em> (f. = occasion, e.g. 4 fois).
      </CalloutBox>
    </PageFrame>
  );
};

export const Page18GlossaryFemNouns: React.FC<GlossaryFilterProps> = ({
  glossaryQuery,
  glossaryCategory,
  glossarySession,
  onGlossaryQueryChange,
  onGlossaryCategoryChange,
  onGlossarySessionChange,
  filteredNouns,
}) => {
  const femNouns =
    glossarySession === 'S2'
      ? []
      : filteredNouns.filter((n) => n.category === 'noun-f');
  const totalFem = GLOSSARY_NOUNS.filter((n) => n.category === 'noun-f').length;
  const resetFilter = () => {
    onGlossaryQueryChange('');
    onGlossaryCategoryChange('all');
    onGlossarySessionChange('all');
  };

  return (
    <PageFrame
      id="page-18"
      pageNumber={18}
      totalPages={22}
      title="PERSONAL GLOSSARY II: S1 FEMININE NOUNS (LA / UNE)"
      subtitle="Entry #1 feminine nouns · -tion/-sion/-té patterns · Entry #2 YSL fem. nouns on Page 21"
      accent="saddle"
      summaryText="Memorize la/ma with -tion (production), -sion (compréhension), -té (capacité), plus la grammaire, la liste, une erreur, la faute."
    >
      <ActiveFilterBanner
        glossaryQuery={glossaryQuery}
        glossaryCategory={glossaryCategory}
        glossarySession={glossarySession}
        onReset={resetFilter}
        shownCount={femNouns.length}
        totalCount={totalFem}
        pageLabel="Page 18"
      />

      {femNouns.length === 0 ? (
        <CalloutBox accent="peach">
          No Session 1 feminine nouns match this filter.{' '}
          <button type="button" onClick={resetFilter} className="font-semibold text-[#0D2E92] underline cursor-pointer">
            Reset filter
          </button>
          .
        </CalloutBox>
      ) : (
        <>
          <SectionHeading>Session 1 Feminine Nouns — la / une / ma / cette / de la ({femNouns.length})</SectionHeading>
          <GlossaryTable
            entries={femNouns}
            headerBg="bg-[#84572F]"
            rowAltBg="bg-[#FFF5E8]"
            badgeBg="bg-[#FFE4B9] text-[#84572F]"
            wordColLabel="Feminine Noun"
            typeColLabel="Gender"
          />
        </>
      )}

      <CalloutBox accent="mint">
        <strong>Vowel-Start Trap (l&apos;):</strong> <em>l&apos;erreur</em>, <em>l&apos;étude</em>, <em>l&apos;étape</em>, <em>l&apos;écoute</em>, <em>l&apos;aisance</em> all use <em>l&apos;</em> before a vowel, so test with <strong>une</strong>: <em>une erreur, une étude</em>! Exception: <em>mon étude</em> replaces <em>ma</em> only for smooth sound, even though the noun is still feminine.
      </CalloutBox>
    </PageFrame>
  );
};

export const Page19GlossaryVerbs: React.FC<GlossaryFilterProps> = ({
  glossaryQuery,
  glossaryCategory,
  glossarySession,
  onGlossaryQueryChange,
  onGlossaryCategoryChange,
  onGlossarySessionChange,
  filteredOther,
}) => {
  const verbs =
    glossarySession === 'S2'
      ? []
      : filteredOther.filter((e) => e.category === 'verb');
  const totalVerbs = GLOSSARY_OTHER.filter((e) => e.category === 'verb').length;
  const resetFilter = () => {
    onGlossaryQueryChange('');
    onGlossaryCategoryChange('all');
    onGlossarySessionChange('all');
  };

  return (
    <PageFrame
      id="page-19"
      pageNumber={19}
      totalPages={22}
      title="PERSONAL GLOSSARY III: S1 ACTION VERBS"
      subtitle="Entry #1 verbs · possible meanings · COD/COI & conjugation · Entry #2 YSL verbs on Page 22"
      accent="azure"
      summaryText="Pair every verb with its object rule: chercher/écouter take NO preposition (COD); se forcer à / réussir à take à + infinitive."
    >
      <ActiveFilterBanner
        glossaryQuery={glossaryQuery}
        glossaryCategory={glossaryCategory}
        glossarySession={glossarySession}
        onReset={resetFilter}
        shownCount={verbs.length}
        totalCount={totalVerbs}
        pageLabel="Page 19"
      />

      {verbs.length === 0 ? (
        <CalloutBox accent="peach">
          No Session 1 verbs match this filter.{' '}
          <button type="button" onClick={resetFilter} className="font-semibold text-[#0D2E92] underline cursor-pointer">
            Reset filter
          </button>
          .
        </CalloutBox>
      ) : (
        <>
          <SectionHeading>Session 1 Verbs ({verbs.length})</SectionHeading>
          <GlossaryTable
            entries={verbs}
            headerBg="bg-[#0684E5]"
            rowAltBg="bg-[#EEF6FD]"
            badgeBg="bg-[#EEF6FD] text-[#0D2E92]"
            wordColLabel="Verb (Infinitive)"
            typeColLabel="Type"
          />
        </>
      )}

      <CalloutBox accent="pool">
        <strong>Double-Meaning Verbs to Watch:</strong> <em>comprendre</em> = understand OR include · <em>apprendre</em> = learn OR teach (à qqn) · <em>chercher</em> = look for (COD) OR try to (+ à + inf.) · <em>vouloir dire</em> = to mean.
      </CalloutBox>
    </PageFrame>
  );
};

export const Page20GlossaryModifiers: React.FC<GlossaryFilterProps> = ({
  glossaryQuery,
  glossaryCategory,
  glossarySession,
  onGlossaryQueryChange,
  onGlossaryCategoryChange,
  onGlossarySessionChange,
  filteredOther,
}) => {
  const modifiers =
    glossarySession === 'S2'
      ? []
      : filteredOther.filter((e) => e.category === 'adj-adv-expr');
  const totalModifiers = GLOSSARY_OTHER.filter((e) => e.category === 'adj-adv-expr').length;
  const resetFilter = () => {
    onGlossaryQueryChange('');
    onGlossaryCategoryChange('all');
    onGlossarySessionChange('all');
  };

  return (
    <PageFrame
      id="page-20"
      pageNumber={20}
      totalPages={22}
      title="PERSONAL GLOSSARY IV: S1 ADJECTIVES (m./f.), PRONOUNS & PHRASES"
      subtitle="gender agreement (écrit/écrite, oral/orale) · pronouns (ça, celui-ci) · adverbs & connectors"
      accent="sun"
      summaryText="Adjectives match the noun's gender (m./f.); pronouns replace nouns (celui-ci for m. texte); adverbs (-ment, bien, mieux) stay invariable."
    >
      <ActiveFilterBanner
        glossaryQuery={glossaryQuery}
        glossaryCategory={glossaryCategory}
        glossarySession={glossarySession}
        onReset={resetFilter}
        shownCount={modifiers.length}
        totalCount={totalModifiers}
        pageLabel="Page 20"
      />

      {modifiers.length === 0 ? (
        <CalloutBox accent="peach">
          No Session 1 modifiers match this filter.{' '}
          <button type="button" onClick={resetFilter} className="font-semibold text-[#0D2E92] underline cursor-pointer">
            Reset filter
          </button>
          .
        </CalloutBox>
      ) : (
        <>
          <SectionHeading>
            Session 1 Adjectives (m./f.), Pronouns &amp; Phrases ({modifiers.length})
          </SectionHeading>
          <GlossaryTable
            entries={modifiers}
            headerBg="bg-[#4ABBBD]"
            rowAltBg="bg-[#EDF9F9]"
            badgeBg="bg-[#FFF8E6] text-[#84572F]"
            wordColLabel="Word / Form (m. · f.)"
            typeColLabel="Gender / Type"
          />
        </>
      )}

      <CalloutBox accent="cookie">
        <strong>Quick Gender Agreement Check:</strong> Masculine noun → <em>un texte écrit · un examen oral · un mauvais niveau</em>. Feminine noun → <em>une production écrit<strong>e</strong> · une compréhension oral<strong>e</strong> · une mauvais<strong>e</strong> note</em>. Neutral pronouns (<em>ça, quelque chose</em>) are always masculine!
      </CalloutBox>
    </PageFrame>
  );
};

export const Page21YslGlossaryNouns: React.FC<GlossaryFilterProps> = ({
  glossaryQuery,
  glossaryCategory,
  glossarySession,
  onGlossaryQueryChange,
  onGlossaryCategoryChange,
  onGlossarySessionChange,
  filteredYslNouns,
}) => {
  const shown = glossarySession === 'S1' ? [] : filteredYslNouns;
  const resetFilter = () => {
    onGlossaryQueryChange('');
    onGlossaryCategoryChange('all');
    onGlossarySessionChange('all');
  };

  return (
    <PageFrame
      id="page-21"
      pageNumber={21}
      totalPages={22}
      title="PERSONAL GLOSSARY V · ENTRY #2 (YSL) NOUNS (M. & F.)"
      subtitle="masculine & feminine nouns from Yves Saint Laurent summary + video · gender traps & false friends"
      accent="turquoise"
      summaryText="Memorize la vidéo, la mode (fashion) vs le mode (way), le monde, sa jeunesse (fem.), une personne (always fem.), école ≠ collège."
    >
      <ActiveFilterBanner
        glossaryQuery={glossaryQuery}
        glossaryCategory={glossaryCategory}
        glossarySession={glossarySession}
        onReset={resetFilter}
        shownCount={shown.length}
        totalCount={YSL_GLOSSARY_NOUNS.length}
        pageLabel="Page 21"
      />

      {shown.length === 0 ? (
        <CalloutBox accent="peach">
          No Entry #2 YSL nouns match this filter.{' '}
          <button type="button" onClick={resetFilter} className="font-semibold text-[#0D2E92] underline cursor-pointer">
            Reset filter
          </button>
          .
        </CalloutBox>
      ) : (
        <>
          <SectionHeading>Entry #2 (YSL &amp; Video) Nouns — Masculine &amp; Feminine ({shown.length})</SectionHeading>
          <GlossaryTable
            entries={shown}
            headerBg="bg-[#4ABBBD]"
            rowAltBg="bg-[#EDF9F9]"
            badgeBg="bg-[#EAF5F8] text-[#0D2E92]"
            wordColLabel="YSL Noun (with Article)"
            typeColLabel="Gender"
          />
        </>
      )}

      <CalloutBox accent="sun">
        <strong>YSL Noun Traps:</strong> <em>le génie</em> (m. = genius noun) vs <em>génial</em> (adj.) · <em>un prix / un concours</em> stay invariant in plural · <em>un collège</em> = middle school, NOT university!
      </CalloutBox>
    </PageFrame>
  );
};

export const Page22YslGlossaryVerbsIdioms: React.FC<GlossaryFilterProps> = ({
  glossaryQuery,
  glossaryCategory,
  glossarySession,
  onGlossaryQueryChange,
  onGlossaryCategoryChange,
  onGlossarySessionChange,
  filteredYslOther,
}) => {
  const shown = glossarySession === 'S1' ? [] : filteredYslOther;
  const resetFilter = () => {
    onGlossaryQueryChange('');
    onGlossaryCategoryChange('all');
    onGlossarySessionChange('all');
  };

  return (
    <PageFrame
      id="page-22"
      pageNumber={22}
      totalPages={22}
      title="PERSONAL GLOSSARY VI · ENTRY #2 (YSL) VERBS, ADJ & IDIOMS"
      subtitle="naître, remporter, embaucher, aspirer à, se tromper · aisé(e), licencié(e), prêt-à-porter, voir le jour, tirer sa révérence"
      accent="cobalt"
      summaryText="Pair each YSL word with its pattern: aspirer à + inf., se tromper (reflexive), lui (stress pronoun ≠ his), même s'il + clause vs malgré + noun."
    >
      <ActiveFilterBanner
        glossaryQuery={glossaryQuery}
        glossaryCategory={glossaryCategory}
        glossarySession={glossarySession}
        onReset={resetFilter}
        shownCount={shown.length}
        totalCount={YSL_GLOSSARY_OTHER.length}
        pageLabel="Page 22"
      />

      {shown.length === 0 ? (
        <CalloutBox accent="peach">
          No Entry #2 YSL verbs/idioms match this filter.{' '}
          <button type="button" onClick={resetFilter} className="font-semibold text-[#0D2E92] underline cursor-pointer">
            Reset filter
          </button>
          .
        </CalloutBox>
      ) : (
        <>
          <SectionHeading>Entry #2 (YSL &amp; Video) Verbs, Adjectives &amp; Idioms ({shown.length})</SectionHeading>
          <GlossaryTable
            entries={shown}
            headerBg="bg-[#0D2E92]"
            rowAltBg="bg-[#EDF1FA]"
            badgeBg="bg-[#FFF8E6] text-[#84572F]"
            wordColLabel="Word / Expression"
            typeColLabel="Type / m.·f."
          />
        </>
      )}

      <CalloutBox accent="pool">
        <strong>YSL Video Key Expressions:</strong> <em>une famille aisée</em> (well-off) · <em>être licencié</em> (fired) · <em>voir le jour</em> (be founded) · <em>prendre la relève</em> (take over) · <em>prêt-à-porter</em> (ready-to-wear) · <em>tirer sa révérence</em> (retire).
      </CalloutBox>
    </PageFrame>
  );
};
