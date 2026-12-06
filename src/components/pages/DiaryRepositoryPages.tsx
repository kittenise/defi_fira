import React from 'react';
import {
  YSL_BRACKET_FIXES,
  YSL_CLEAN_VERSION,
  YSL_PAST_BIO_MODEL,
  YSL_PATTERNS,
  YSL_SENTENCES,
  YSL_TIMELINE_FACTS,
} from '../../data/yslRepositoryData';
import { CustomDiaryEntry, DiarySentenceFix } from '../../types/grammar';
import { CalloutBox, ColorPanel, CueSidebar, PageFrame, SectionHeading } from '../SheetPrimitives';

interface Page12Props {
  filteredYslSentences: DiarySentenceFix[];
  searchQuery: string;
}

export const Page12YslBreakdown: React.FC<Page12Props> = ({
  filteredYslSentences,
  searchQuery,
}) => {
  const rowsToShow = filteredYslSentences.length > 0 ? filteredYslSentences : YSL_SENTENCES;
  const hasSearch = searchQuery.trim().length > 0;

  return (
    <PageFrame
      id="page-12"
      pageNumber={12}
      totalPages={22}
      title="ENTRY #2 · YVES SAINT LAURENT SUMMARY (ALL 11 SENTENCES)"
      subtitle="Sun, 6 Dec 2026 · Session 2 (15-min video summary) · what I wrote vs. clean French & parse notes"
      accent="cobalt"
      summaryText="YSL Entry #2 shows stronger je-endings (je regarde, j'apprends, je travaille). Top fixes: gender, que vs si, prepositions, elision, accents."
    >
      <CalloutBox accent="pool" className="text-[8pt]">
        <strong>Parse Formula:</strong>{' '}
        <span className="font-mono-code text-[#0D2E92]">
          S (who) + V (verb) + COD (quoi/qui, no prep) + COI (à/de + person) + CC (when/where/why)
        </span>{' '}
        — e.g. <em>Il propose ses dessins (COD) à Christian Dior (COI) en 1955 (CC).</em>
      </CalloutBox>

      {hasSearch && filteredYslSentences.length === 0 && (
        <CalloutBox accent="peach">
          No Entry #2 sentences matched &ldquo;{searchQuery}&rdquo; — showing all 11 YSL sentences below.
        </CalloutBox>
      )}

      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-xs sm:text-[7.5pt] bg-white/95">
          <thead>
            <tr className="bg-[#0D2E92] text-white font-display">
              <th className="p-1 border border-white text-center w-6">#</th>
              <th className="p-1 border border-white text-left w-[45%]">What I Wrote (Original Mistake)</th>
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
                <td className="p-1 border border-[#D8E8EE] align-top leading-snug">
                  <div className="text-[#B91C1C] font-medium">✗ {s.original}</div>
                  <div className="text-[#4A5B6E] italic text-[7.1pt] mt-0.5">Meaning: {s.meaning}</div>
                </td>
                <td className="p-1 border border-[#D8E8EE] align-top leading-snug">
                  <div className="text-[#0F6A4B] font-semibold">✓ {s.corrected}</div>
                  <div className="flex flex-wrap gap-x-2 gap-y-0.5 text-[7pt] text-[#162436] mt-0.5">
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
    </PageFrame>
  );
};

export const Page13YslCleanAndFacts: React.FC = () => {
  return (
    <PageFrame
      id="page-13"
      pageNumber={13}
      totalPages={22}
      title="ENTRY #2 · CLEAN VERSION, BIO MODEL & 5-MINUTE RETRY PLAN"
      subtitle="read-aloud clean text · passé composé vs imparfait bio model · video fact-check · 12-fact 1936–2008 timeline"
      accent="turquoise"
      summaryText="Use passé composé for what you did (j'ai regardé) and biography events (il est né, il a remporté); use imparfait for background (était)."
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
        <ColorPanel title="1. Your Clean Version (Ideas Kept, Grammar Fixed)" accent="azure">
          {YSL_CLEAN_VERSION.map((para, i) => (
            <p key={i} className="text-[7.5pt] leading-snug mb-1.5 last:mb-0">
              {para}
            </p>
          ))}
        </ColorPanel>

        <div className="space-y-2 flex flex-col justify-between">
          <ColorPanel title="2. Biography Past-Tense Model (Passé Composé + Imparfait)" accent="ocean">
            <p className="text-[7.7pt] leading-snug mb-1">{YSL_PAST_BIO_MODEL}</p>
            <p className="text-[7.2pt] text-[#0D2E92] font-semibold">
              Choices: est né, a remporté, l&apos;a embauché, a travaillé = completed events (passé composé). était = background (imparfait). l&apos; sits before helper a!
            </p>
          </ColorPanel>

          <ColorPanel title="3. Content Fact-Check Against the Video (1936–2008)" accent="saddle">
            <ul className="list-disc pl-4 space-y-0.5 text-[7.4pt] leading-snug">
              <li>
                <strong>Accurate:</strong> Born in Oran, Algeria (1936) in a <em>famille aisée</em>; won fashion contests (17–18); worked for Dior.
              </li>
              <li>
                <strong>Wait — corrections:</strong> Left couture school after a few months (not prestigious degree). Sent drawings to <em>Michel de Brunhoff</em> (Vogue), who introduced him to Dior (1955).
              </li>
              <li>
                <strong>Pierre Bergé &amp; milestones:</strong> Met in 1958, partners in life &amp; work (<em>Il vivait en couple avec Pierre Bergé</em>). Trapèze (1958), fired after depression (1960), YSL house (1961), Smoking (1966).
              </li>
            </ul>
          </ColorPanel>
        </div>
      </div>

      <SectionHeading>4. Your 5-Minute Second Try — 12 Timeline Facts &amp; Model Sentences (1936–2008)</SectionHeading>
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-xs sm:text-[7.5pt] bg-white/95">
          <thead>
            <tr className="bg-[#1E80A0] text-white font-display">
              <th className="p-1 border border-white text-center w-16">When</th>
              <th className="p-1 border border-white text-left w-[36%]">Fact from Video</th>
              <th className="p-1 border border-white text-left">Natural French Model Sentence (Passé Composé)</th>
            </tr>
          </thead>
          <tbody>
            {YSL_TIMELINE_FACTS.map((row, idx) => (
              <tr key={row.when} className={idx % 2 === 0 ? 'bg-white' : 'bg-[#EFF8FA]'}>
                <td className="p-1 border border-[#D8E8EE] text-center font-mono-code font-bold text-[#0D2E92] whitespace-nowrap">
                  {row.when}
                </td>
                <td className="p-1 border border-[#D8E8EE] text-[#3A4D60]">{row.fact}</td>
                <td className="p-1 border border-[#D8E8EE] font-semibold text-[#0F6A4B]">{row.model}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </PageFrame>
  );
};

export const Page14YslTensesAndPreps: React.FC = () => {
  return (
    <PageFrame
      id="page-14"
      pageNumber={14}
      totalPages={22}
      title="ENTRY #2 DEEP DIVE I · 7 PATTERNS, NO CONTINUOUS TENSE & PAST TENSES"
      subtitle="why je suis regarder breaks · passé composé (avoir vs être + Vandertramp) · imparfait · futur · 13 bracket fixes"
      accent="ocean"
      summaryText="French has NO 'am -ing' tense (use présent or en + -ant). Completed = passé composé; background/was-ing = imparfait."
    >
      <SectionHeading>Part A · The 7 Patterns Behind All Mistakes in Entry #2 (YSL)</SectionHeading>
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-xs sm:text-[7.5pt] bg-white/95">
          <thead>
            <tr className="bg-[#0D2E92] text-white font-display">
              <th className="p-1 border border-white text-center w-6">#</th>
              <th className="p-1 border border-white text-left w-32">Pattern</th>
              <th className="p-1 border border-white text-left w-[36%]">I Wrote → Clean French</th>
              <th className="p-1 border border-white text-left">One-Line Rule</th>
            </tr>
          </thead>
          <tbody>
            {YSL_PATTERNS.map((p, idx) => (
              <tr key={p.id} className={idx % 2 === 0 ? 'bg-[#FFFDF7]' : 'bg-[#EFF8FA]'}>
                <td className="p-1 border border-[#D8E8EE] text-center font-display font-bold text-[#0D2E92]">{p.id}</td>
                <td className="p-1 border border-[#D8E8EE] font-semibold">{p.title}</td>
                <td className="p-1 border border-[#D8E8EE]">
                  <span className="text-[#B91C1C]">✗ {p.wrongExamples}</span>
                  <br />
                  <span className="text-[#0F6A4B] font-semibold">✓ {p.rightExamples}</span>
                </td>
                <td className="p-1 border border-[#D8E8EE]">{p.ruleInOneLine}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-[44mm_1fr] gap-2">
        <CueSidebar
          title="13 Bracket Fixes"
          cues={YSL_BRACKET_FIXES.slice(0, 7).map((b) => ({
            label: b.bracket,
            text: b.french,
          }))}
        />

        <div className="space-y-2">
          <ColorPanel title="Rule 1 · NO Continuous Tense (Never « je suis regarder »!)" accent="sun">
            <div className="text-[7.7pt] leading-snug space-y-1">
              <p>
                <strong>Rule:</strong> <em>être</em> is NEVER followed by a bare infinitive. Remove English <em>am/is/are/was + -ing</em>!
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-1.5 pt-0.5">
                <div className="bg-[#FFF8E6] p-1.5 rounded border border-[#F1A805]/50">
                  <strong>Now / Always:</strong> <em>Présent</em> → Je regarde · Il traverse une période difficile.
                </div>
                <div className="bg-[#EAF5F8] p-1.5 rounded border border-[#1E80A0]/40">
                  <strong>Right now (mid-action):</strong> <em>être en train de</em> + inf. → Je suis en train de regarder.
                </div>
                <div className="bg-[#EFFAEF] p-1.5 rounded border border-[#92ADA4]">
                  <strong>While / By (same subj.):</strong> <em>en + -ant</em> → en regardant. (Different subj: <em>pendant que</em>).
                </div>
              </div>
            </div>
          </ColorPanel>

          <ColorPanel title="Rule 2 · Choosing Tenses: Présent, Passé Composé (avoir/être) & Imparfait" accent="azure">
            <div className="text-[7.5pt] leading-snug space-y-1">
              <p>
                <strong>Passé Composé (finished event):</strong> helper (<em>avoir</em> or <em>être</em>) + past participle (<em>-é / -i / -u</em>; irregular: <em>fait, eu, été, pris, appris, mis, vu, pu, voulu, su, venu, né, mort, dit</em>).
              </p>
              <p>
                <strong>16 Être Verbs (Dr &amp; Mrs Vandertramp) + Reflexives:</strong> Devenir, Revenir, Monter, Rester, Sortir, Venir, Aller, Naître (<em>est né</em>), Descendre, Entrer, Rentrer, Tomber, Retourner, Arriver, Mourir (<em>est mort</em>), Partir, plus <em>se tromper</em>. With <strong>être</strong>, participle agrees with subject (<em>elle est née, ils sont nés</em>).
              </p>
              <p>
                <strong>Imparfait (background / habit / was-ing):</strong> take <em>nous</em> present, drop <em>-ons</em>, add <em>-ais, -ais, -ait, -ions, -iez, -aient</em> (<em>nous occupons → ils occupaient</em>; only <em>être</em> uses <strong>ét-</strong> → <em>l&apos;Algérie était</em>).
              </p>
              <p className="text-[#0D2E92] font-semibold">
                Remaining 6 brackets: {YSL_BRACKET_FIXES.slice(7).map((b) => `${b.bracket} → ${b.french}`).join(' · ')}
              </p>
            </div>
          </ColorPanel>
        </div>
      </div>
    </PageFrame>
  );
};

export const Page15YslQueSiAndSounds: React.FC = () => {
  return (
    <PageFrame
      id="page-15"
      pageNumber={15}
      totalPages={22}
      title="ENTRY #2 DEEP DIVE II · QUE vs SI, ELISION, SOUND-ALIKES & PREPOSITIONS"
      subtitle="que ('that') vs si ('if/whether') · 3 'if' patterns · apostrophes · avait/avaient tests · à/en/au/aux/dans & time map"
      accent="sun"
      summaryText="Que = that (mandatory, repeat after et); Si = if/whether (no futur/cond. after if-si). En never takes an article; cities take à."
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
        <ColorPanel title="Part A · QUE ('that') vs SI ('if / whether') + 3 'If' Patterns" accent="azure">
          <div className="text-[7.5pt] leading-snug space-y-1">
            <p>
              • <strong>Que = &quot;that&quot;</strong> after thinking/saying (<em>penser que, apprendre que, savoir que, dire que</em>). Never drop <em>que</em>, and <strong>repeat que</strong> after <em>et</em>: <em>parce que ses parents sont riches et <strong>qu&apos;il</strong> a réussi</em>.<br />
              • <strong>Si = &quot;if&quot; or &quot;whether&quot;</strong>: <em>Je ne sais pas s&apos;il est…</em> (whether). After <em>penser que si…</em>: <em>Je pense <strong>que si</strong> je travaille…</em>
            </p>
            <table className="w-full border-collapse text-[7.2pt] bg-white">
              <thead>
                <tr className="bg-[#0684E5] text-white font-display">
                  <th className="p-1 border border-white text-left">Type</th>
                  <th className="p-1 border border-white text-left">Si-Clause</th>
                  <th className="p-1 border border-white text-left">Result Clause</th>
                </tr>
              </thead>
              <tbody>
                <tr className="bg-white">
                  <td className="p-1 border border-[#D8E8EE] font-semibold">Real (future)</td>
                  <td className="p-1 border border-[#D8E8EE]">si + présent</td>
                  <td className="p-1 border border-[#D8E8EE]">futur / présent (<em>je peux / pourrai</em>)</td>
                </tr>
                <tr className="bg-[#EFF8FA]">
                  <td className="p-1 border border-[#D8E8EE] font-semibold">Imagined</td>
                  <td className="p-1 border border-[#D8E8EE]">si + imparfait</td>
                  <td className="p-1 border border-[#D8E8EE]">conditionnel (<em>Si je travaillais, je voudrais</em>)</td>
                </tr>
                <tr className="bg-white">
                  <td className="p-1 border border-[#D8E8EE] font-semibold">Past regret</td>
                  <td className="p-1 border border-[#D8E8EE]">si + plus-que-parf.</td>
                  <td className="p-1 border border-[#D8E8EE]">cond. passé (<em>j&apos;aurais gagné</em>)</td>
                </tr>
              </tbody>
            </table>
            <p className="text-[#B91C1C] font-semibold">
              Golden Rule: NEVER put futur or conditionnel right after &quot;if&quot;-si! (Exception: whether-si: <em>Je ne sais pas s&apos;il viendra</em>).
            </p>
          </div>
        </ColorPanel>

        <ColorPanel title="Part B · Elision & The 7 Sound-Alike Tests (Spell Checker)" accent="turquoise">
          <div className="text-[7.4pt] leading-snug space-y-1">
            <p>
              <strong>Elision:</strong> <em>je, me, te, se, ne, le, la, de, que, ce, lorsque, puisque, jusque</em> drop final vowel before <em>a, e, i, o, u, y, silent h</em> (<em>d&apos;Yves, qu&apos;il, l&apos;école</em>). <strong>Si</strong> elides ONLY before <em>il/ils</em> (<em>s&apos;il</em>, NEVER <em>si elle / si on</em>)!
            </p>
            <table className="w-full border-collapse text-[7.1pt] bg-white">
              <thead>
                <tr className="bg-[#4ABBBD] text-white font-display">
                  <th className="p-1 border border-white text-left">Pair</th>
                  <th className="p-1 border border-white text-left">Quick Swap Test</th>
                </tr>
              </thead>
              <tbody>
                <tr><td className="p-0.5 px-1 border border-[#D8E8EE] font-semibold">a / à</td><td className="p-0.5 px-1 border border-[#D8E8EE]">If <strong>avait</strong> fits → <strong>a</strong> (has). Else → <strong>à</strong> (to/at: <em>à vivre</em>).</td></tr>
                <tr className="bg-[#EFF8FA]"><td className="p-0.5 px-1 border border-[#D8E8EE] font-semibold">ont / on</td><td className="p-0.5 px-1 border border-[#D8E8EE]">If <strong>avaient</strong> fits → <strong>ont</strong> (<em>ils ont</em>). If <em>nous</em> → <strong>on</strong>.</td></tr>
                <tr><td className="p-0.5 px-1 border border-[#D8E8EE] font-semibold">est / et</td><td className="p-0.5 px-1 border border-[#D8E8EE]">If <strong>était</strong> fits → <strong>est</strong> (is). Else → <strong>et</strong> (and).</td></tr>
                <tr className="bg-[#EFF8FA]"><td className="p-0.5 px-1 border border-[#D8E8EE] font-semibold">son / sont</td><td className="p-0.5 px-1 border border-[#D8E8EE]">If <strong>étaient</strong> fits → <strong>sont</strong> (are). Else → <strong>son</strong> (his/her).</td></tr>
                <tr><td className="p-0.5 px-1 border border-[#D8E8EE] font-semibold">ou / où</td><td className="p-0.5 px-1 border border-[#D8E8EE]">If <strong>ou bien</strong> fits → <strong>ou</strong> (or). Place/time → <strong>où</strong>.</td></tr>
                <tr className="bg-[#EFF8FA]"><td className="p-0.5 px-1 border border-[#D8E8EE] font-semibold">ses / ces / c&apos;est</td><td className="p-0.5 px-1 border border-[#D8E8EE]"><strong>ses</strong> (his pl.) · <strong>ces</strong> (these pl.) · <strong>c&apos;est</strong> (it is).</td></tr>
                <tr><td className="p-0.5 px-1 border border-[#D8E8EE] font-semibold">ce / se</td><td className="p-0.5 px-1 border border-[#D8E8EE]"><strong>ce</strong> (+ masc. noun: <em>ce pays</em>) · <strong>se</strong> (reflexive verb: <em>se tromper</em>).</td></tr>
              </tbody>
            </table>
          </div>
        </ColorPanel>
      </div>

      <SectionHeading>Part C · Place, Time &amp; Topic Preposition Map (Why « en Paris / en la monde » Fail)</SectionHeading>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
        <table className="w-full border-collapse text-xs sm:text-[7.4pt] bg-white/95">
          <thead>
            <tr className="bg-[#1E80A0] text-white font-display">
              <th className="p-1 border border-white text-left">Place Idea</th>
              <th className="p-1 border border-white text-left">Prep + Rule</th>
              <th className="p-1 border border-white text-left">Examples</th>
            </tr>
          </thead>
          <tbody>
            <tr><td className="p-1 border border-[#D8E8EE] font-semibold">City (in/to)</td><td className="p-1 border border-[#D8E8EE]"><strong>à</strong> + city</td><td className="p-1 border border-[#D8E8EE]">à Paris, à Oran, à Marrakech</td></tr>
            <tr className="bg-[#EFF8FA]"><td className="p-1 border border-[#D8E8EE] font-semibold">Fem. / Vowel country</td><td className="p-1 border border-[#D8E8EE]"><strong>en</strong> (no article!)</td><td className="p-1 border border-[#D8E8EE]">en France, en Algérie, en Italie</td></tr>
            <tr><td className="p-1 border border-[#D8E8EE] font-semibold">Masc. / Plural country</td><td className="p-1 border border-[#D8E8EE]"><strong>au</strong> (m.) / <strong>aux</strong> (pl.)</td><td className="p-1 border border-[#D8E8EE]">au Maroc, au Canada, aux États-Unis</td></tr>
            <tr className="bg-[#EFF8FA]"><td className="p-1 border border-[#D8E8EE] font-semibold">From city / country</td><td className="p-1 border border-[#D8E8EE]"><strong>de/d&apos;</strong> (f.), <strong>du</strong> (m.), <strong>des</strong></td><td className="p-1 border border-[#D8E8EE]">d&apos;Algérie, de Paris, du Maroc</td></tr>
            <tr><td className="p-1 border border-[#D8E8EE] font-semibold">Inside (with article)</td><td className="p-1 border border-[#D8E8EE]"><strong>dans</strong> + article</td><td className="p-1 border border-[#D8E8EE]">dans une famille, dans le monde, chez Dior</td></tr>
          </tbody>
        </table>

        <table className="w-full border-collapse text-xs sm:text-[7.4pt] bg-white/95">
          <thead>
            <tr className="bg-[#84572F] text-white font-display">
              <th className="p-1 border border-white text-left">Time / Topic Idea</th>
              <th className="p-1 border border-white text-left">Word</th>
              <th className="p-1 border border-white text-left">Example</th>
            </tr>
          </thead>
          <tbody>
            <tr><td className="p-1 border border-[#D8E8EE] font-semibold">Exact date / Year / Age</td><td className="p-1 border border-[#D8E8EE]"><strong>le</strong> · <strong>en</strong> · <strong>à</strong></td><td className="p-1 border border-[#D8E8EE]">le 1er août 1936 · en 1953 · à 17 ans</td></tr>
            <tr className="bg-[#FFF5E8]"><td className="p-1 border border-[#D8E8EE] font-semibold">Duration / Still going</td><td className="p-1 border border-[#D8E8EE]"><strong>pendant</strong> · <strong>depuis</strong></td><td className="p-1 border border-[#D8E8EE]">pendant deux ans · depuis 1954</td></tr>
            <tr><td className="p-1 border border-[#D8E8EE] font-semibold">Until / Ago / Later</td><td className="p-1 border border-[#D8E8EE]"><strong>jusqu&apos;en</strong> · <strong>il y a</strong></td><td className="p-1 border border-[#D8E8EE]">jusqu&apos;en 1962 · il y a 2 ans · 3 ans plus tard</td></tr>
            <tr className="bg-[#FFF5E8]"><td className="p-1 border border-[#D8E8EE] font-semibold">At that time / Later</td><td className="p-1 border border-[#D8E8EE]"><strong>à cette époque</strong> · <strong>dans</strong></td><td className="p-1 border border-[#D8E8EE]">À cette époque… · dans deux ans (from now)</td></tr>
            <tr><td className="p-1 border border-[#D8E8EE] font-semibold">&quot;About&quot;</td><td className="p-1 border border-[#D8E8EE]"><strong>parler de</strong> / noun + <strong>sur</strong></td><td className="p-1 border border-[#D8E8EE]">elle parle d&apos;YSL · une vidéo sur lui</td></tr>
          </tbody>
        </table>
      </div>
    </PageFrame>
  );
};

export const Page16YslAdjectivesPronounsTraps: React.FC = () => {
  return (
    <PageFrame
      id="page-16"
      pageNumber={16}
      totalPages={22}
      title="ENTRY #2 DEEP DIVE III · ADJECTIVES, PRONOUNS, FALSE FRIENDS & CHECKLIST"
      subtitle="BAGS adjective order · lui ≠ son · c'est vs il est · qui/que/où/dont · negation · English traps · 5-sec pre-sentence check"
      accent="saddle"
      summaryText="Run the 5-Second Check before every sentence: Subject/verb match? Tense? Noun gender + agreement? Small word? Elision?"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
        <ColorPanel title="1. Adjectives (BAGS), Ce/Cette & C'est vs Il est" accent="sun">
          <ul className="list-disc pl-4 space-y-0.5 text-[7.5pt] leading-snug">
            <li>
              <strong>Position:</strong> Most adjectives go <strong>AFTER</strong> the noun (<em>une famille riche, une école prestigieuse</em>). Only <strong>BAGS</strong> go BEFORE: <strong>B</strong>eauty (<em>beau, joli</em>), <strong>A</strong>ge (<em>jeune, vieux, nouveau</em>), <strong>G</strong>oodness (<em>bon, mauvais</em>), <strong>S</strong>ize (<em>grand, petit, gros, long</em>). <em>Grande famille</em> = big/distinguished, NOT rich!
            </li>
            <li>
              <strong>This/These:</strong> <em>ce</em> (m. cons.) · <em>cet</em> (m. vowel: <em>cet homme</em>) · <em>cette</em> (f.: <em>cette vidéo</em>) · <em>ces</em> (pl.: <em>ces robes</em>).
            </li>
            <li>
              <strong>C&apos;est vs Il est:</strong> <em>c&apos;est</em> + article + noun (<em>c&apos;est un génie</em>) or neutral opinion (<em>c&apos;est intéressant</em>). <em>il est</em> + bare adj./job/nationality (<em>il est génial, il est couturier, il est algérien</em>).
            </li>
          </ul>
        </ColorPanel>

        <ColorPanel title="2. Pronouns (Lui ≠ Son), Relatives & Negation" accent="cobalt">
          <ul className="list-disc pl-4 space-y-0.5 text-[7.5pt] leading-snug">
            <li>
              <strong>Lui ≠ Son/Sa/Ses:</strong> <em>lui</em> = him / to him (stress pronoun after prep/<em>comme/que</em>: <em>comme lui, le même prix que lui</em>). Possessive agrees with thing owned: <em>sa jeunesse, ses dessins</em>.
            </li>
            <li>
              <strong>COD/COI Pronouns sit BEFORE verb/infinitive:</strong> <em>pour <strong>les</strong> montrer · il <strong>le</strong> cache · Dior <strong>l&apos;</strong>a embauché</em>. Never double subject in writing (write <em>YSL a fait</em>, not <em>YSL, il a fait</em>).
            </li>
            <li>
              <strong>Relatives:</strong> <em>qui</em> (subject: <em>qui organise</em>) · <em>que/qu&apos;</em> (object: <em>qu&apos;ils rachètent</em>) · <em>où</em> (place/time) · <em>dont</em> (<em>de</em>-phrase: <em>le couturier dont je parle</em>).
            </li>
            <li>
              <strong>Negation:</strong> <em>ne…pas / jamais / plus / rien / personne / que (only)</em>. Articles become <em>de</em>: <em>il n&apos;a pas d&apos;amis</em>. Prefer <strong>active</strong> (<em>les Français occupent</em>) over passive.
            </li>
          </ul>
        </ColorPanel>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
        <ColorPanel title="3. False Friends (Looks Like English, Means Something Else)" accent="peach">
          <table className="w-full border-collapse text-[7.2pt] bg-white">
            <thead>
              <tr className="bg-[#84572F] text-white font-display">
                <th className="p-1 border border-white text-left">French Trap</th>
                <th className="p-1 border border-white text-left">Actually Means</th>
                <th className="p-1 border border-white text-left">Say English Word As</th>
              </tr>
            </thead>
            <tbody>
              <tr><td className="p-0.5 px-1 border border-[#D8E8EE] font-semibold">l&apos;actualité / actuel</td><td className="p-0.5 px-1 border border-[#D8E8EE]">the news / current</td><td className="p-0.5 px-1 border border-[#D8E8EE]">en fait · vraiment · réel</td></tr>
              <tr className="bg-[#FFF5E8]"><td className="p-0.5 px-1 border border-[#D8E8EE] font-semibold">un collège</td><td className="p-0.5 px-1 border border-[#D8E8EE]">middle school (11–15)</td><td className="p-0.5 px-1 border border-[#D8E8EE]">une école · une université</td></tr>
              <tr><td className="p-0.5 px-1 border border-[#D8E8EE] font-semibold">sensible</td><td className="p-0.5 px-1 border border-[#D8E8EE]">sensitive</td><td className="p-0.5 px-1 border border-[#D8E8EE]">raisonnable (sensible)</td></tr>
              <tr className="bg-[#FFF5E8]"><td className="p-0.5 px-1 border border-[#D8E8EE] font-semibold">assister à / attendre</td><td className="p-0.5 px-1 border border-[#D8E8EE]">to attend / wait for</td><td className="p-0.5 px-1 border border-[#D8E8EE]">aider (assist) · assister à</td></tr>
              <tr><td className="p-0.5 px-1 border border-[#D8E8EE] font-semibold">rester / demander</td><td className="p-0.5 px-1 border border-[#D8E8EE]">to stay / to ask</td><td className="p-0.5 px-1 border border-[#D8E8EE]">se reposer (rest) · exiger</td></tr>
              <tr className="bg-[#FFF5E8]"><td className="p-0.5 px-1 border border-[#D8E8EE] font-semibold">éventuellement / déception</td><td className="p-0.5 px-1 border border-[#D8E8EE]">possibly / disappointment</td><td className="p-0.5 px-1 border border-[#D8E8EE]">finalement · tromperie</td></tr>
            </tbody>
          </table>
        </ColorPanel>

        <ColorPanel title="4. Smart Guesses (Eng → Fr Suffixes) & Capitals" accent="mint">
          <div className="text-[7.3pt] leading-snug space-y-1">
            <p>
              • <strong>-tion → -tion</strong> (f.: <em>collection</em>) · <strong>-ty → -té</strong> (f.: <em>société, liberté</em>) · <strong>-ous → -eux/-euse</strong> (<em>talentueux, prestigieux</em>) · <strong>-ic → -ique</strong> (<em>historique</em>) · <strong>-ist → -iste</strong> (<em>artiste</em>) · <strong>-ary → -aire</strong> (<em>anniversaire</em>) · <strong>-ly → -ment</strong> (<em>vraiment, spécialement</em>).
            </p>
            <p>
              • <strong>Verbs English Merges:</strong> <em>savoir</em> (fact/clause) vs <em>connaître</em> (noun); <em>parler de</em> (topic) vs <em>dire</em> (say) vs <em>raconter</em> (story); <em>gagner</em> (contest) vs <em>remporter</em> (prize).
            </p>
            <p>
              • <strong>Capitals:</strong> Nationality as person = CAP (<em>les Français, un Algérien</em>). Nationality adj., languages, months &amp; days = lowercase (<em>le français, août, dimanche</em>).
            </p>
          </div>
        </ColorPanel>
      </div>

      <CalloutBox accent="pool">
        <strong className="font-display text-[#0D2E92] block mb-0.5">
          5-Second Check Before Every Sentence (Your Pre-Flight Habit)
        </strong>
        <div className="text-[7.6pt] leading-snug">
          <strong>1.</strong> Subject &amp; verb match? (<em>je + -e/-s/-x, il + -e/-t, ils + -ent</em>) &nbsp;
          <strong>2.</strong> Finished or background? (<em>passé composé vs imparfait</em>) &nbsp;
          <strong>3.</strong> Noun gender &amp; agreement checked? &nbsp;
          <strong>4.</strong> Small word right? (<em>que/si · à/dans/en · à/de + inf.</em>) &nbsp;
          <strong>5.</strong> Vowel sound follows? Shorten: <em>j&apos;, qu&apos;, s&apos;, d&apos;, l&apos;</em>!
        </div>
      </CalloutBox>
    </PageFrame>
  );
};

interface CustomEntriesProps {
  customEntries: CustomDiaryEntry[];
  onDeleteCustomEntry: (id: string) => void;
}

export const CustomDiaryEntriesSection: React.FC<CustomEntriesProps> = ({
  customEntries,
  onDeleteCustomEntry,
}) => {
  if (customEntries.length === 0) return null;

  return (
    <>
      {customEntries.map((entry) => (
        <article
          key={entry.id}
          id={entry.id}
          className="a4-sheet sheet-paper p-4 sm:p-[10mm] rounded-sm scroll-mt-24 min-w-0 overflow-x-hidden"
        >
          <div className="flex-1 min-w-0 w-full">
            <div className="bg-[#1E80A0] text-white px-4 py-2.5 rounded-md mb-3 flex flex-wrap items-end justify-between gap-2">
              <div className="min-w-0">
                <h2 className="font-display text-lg sm:text-[15.5pt] font-bold leading-tight tracking-tight">
                  ENTRY #{entry.entryNumber} · {entry.topicTitle.toUpperCase()}
                </h2>
                <p className="text-xs sm:text-[8.8pt] opacity-90 mt-0.5">
                  {entry.dateLabel} · {entry.sessionLabel} · Focus: {entry.focusTag}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => onDeleteCustomEntry(entry.id)}
                  className="no-print px-2 py-0.5 text-xs bg-white/20 hover:bg-white/30 rounded text-white cursor-pointer"
                >
                  Delete Entry
                </button>
                <span className="font-mono-code text-xs font-semibold opacity-95 whitespace-nowrap">
                  REPO #{entry.entryNumber}
                </span>
              </div>
            </div>

            <div className="space-y-3">
              <ColorPanel title="What I Wrote (Original Draft)" accent="peach">
                <p className="text-xs sm:text-[8.8pt] text-[#B91C1C] whitespace-pre-wrap leading-relaxed">
                  {entry.draftText}
                </p>
              </ColorPanel>

              <ColorPanel title="Clean Corrected French" accent="mint">
                <p className="text-xs sm:text-[8.8pt] text-[#0F6A4B] font-medium whitespace-pre-wrap leading-relaxed">
                  {entry.correctedText}
                </p>
              </ColorPanel>

              <ColorPanel title="Explanations, Mistakes & Tips to Remember" accent="ocean">
                <p className="text-xs sm:text-[8.8pt] text-[#162436] whitespace-pre-wrap leading-relaxed">
                  {entry.explanationNotes}
                </p>
              </ColorPanel>
            </div>
          </div>

          <footer className="mt-3 px-3 py-2 rounded-md border-[1.5px] border-[#1E80A0] bg-[#EAF5F8] flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs sm:text-[8.6pt]">
            <strong className="font-display uppercase tracking-wider text-[8pt] text-[#0D2E92] shrink-0">
              Summary
            </strong>
            <span className="text-[#162436]">
              Added to your personal Production Écrite archive ({entry.dateLabel}). Re-read aloud and check patterns!
            </span>
          </footer>
        </article>
      ))}
    </>
  );
};
