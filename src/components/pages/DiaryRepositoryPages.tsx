import React from 'react';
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
} from '../../data/yslRepositoryData';
import { CustomDiaryEntry, DiarySentenceFix, YslDrillCategory } from '../../types/grammar';
import { checkDrillAnswer, filterDrillsByCategory } from '../../utils/workbookLogic';
import { CalloutBox, ColorPanel, PageFrame, SectionHeading } from '../SheetPrimitives';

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
                <td className="p-1.5 border border-[#D8E8EE] text-center font-display font-bold text-[#0D2E92] align-top">
                  {s.num}
                </td>
                <td className="p-1.5 border border-[#D8E8EE] align-top leading-snug">
                  <div className="text-[#B91C1C] font-medium">✗ {s.original}</div>
                  <div className="text-[#4A5B6E] italic text-[7.2pt] mt-0.5">Meaning: {s.meaning}</div>
                </td>
                <td className="p-1.5 border border-[#D8E8EE] align-top leading-snug">
                  <div className="text-[#0F6A4B] font-semibold">✓ {s.corrected}</div>
                  <div className="flex flex-wrap gap-x-2 gap-y-0.5 text-[7.1pt] text-[#162436] mt-0.5">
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

      <CalloutBox accent="sun" className="text-[7.8pt] py-1.5">
        <strong className="font-display text-[#84572F]">Session 1 → Session 2 Progress Check:</strong>{' '}
        Big win — your present-tense <em>je</em> endings (<em>je regarde, j&apos;apprends, je travaille</em>) and connectors (<em>car, parce que</em>) improved! Lock in 4 habits on Pages 13–16:{' '}
        <strong>(1)</strong> noun gender (<em>la vidéo, une personne</em>), <strong>(2)</strong> <em>que</em> vs <em>si</em>, <strong>(3)</strong> place prepositions (<em>à Paris, dans le monde</em>), and <strong>(4)</strong> elision &amp; accents (<em>qu&apos;il, s&apos;il, très</em>).
      </CalloutBox>
    </PageFrame>
  );
};

export const Page13YslCleanAndFacts: React.FC = () => {
  return (
    <PageFrame
      id="page-13"
      pageNumber={13}
      totalPages={22}
      title="ENTRY #2 · CLEAN BIO, WORKED TENSE EXAMPLES & 12-FACT TIMELINE"
      subtitle="read-aloud clean text · passé composé vs imparfait contrasts · video fact-check · 1936–2008 timeline + guided retry stems"
      accent="turquoise"
      summaryText="Use passé composé for completed bio events (est né, a remporté, l'a embauché); use imparfait for background (était, traversait)."
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
        <ColorPanel title="1. Your Clean Version (Read Aloud Daily)" accent="azure">
          {YSL_CLEAN_VERSION.map((para, i) => (
            <p key={i} className="text-[7.3pt] leading-snug mb-1.5 last:mb-0">
              {para}
            </p>
          ))}
        </ColorPanel>

        <div className="space-y-1.5">
          <ColorPanel title="2. Past-Tense Biography Model (Passé Composé + Imparfait)" accent="ocean">
            <p className="text-[7.3pt] leading-snug mb-1">{YSL_PAST_BIO_MODEL}</p>
            <p className="text-[7pt] text-[#0D2E92] font-semibold">
              Rule check: est né / a remporté / l&apos;a embauché / a travaillé = finished actions · était = background · l&apos; goes before helper a!
            </p>
          </ColorPanel>

          <ColorPanel title="3. Video Content Fact-Check (1936–2008)" accent="saddle">
            <ul className="list-disc pl-3.5 space-y-0.5 text-[7.1pt] leading-snug">
              <li><strong>Accurate:</strong> Born in Oran, Algeria (1936) in a <em>famille aisée</em>; won dress contests; worked for Dior.</li>
              <li><strong>Fact fix:</strong> Left couture school after a few months; sent sketches to <em>Michel de Brunhoff</em> (Vogue) → introduced to Dior (1955).</li>
              <li><strong>Milestones:</strong> Met Pierre Bergé (1958, partners), Trapèze (1958), fired (1960), YSL house (1961), Smoking (1966).</li>
            </ul>
          </ColorPanel>
        </div>
      </div>

      <SectionHeading>4. Worked Bio Grammar Examples — Why Each Tense &amp; Pronoun Fits</SectionHeading>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-1.5">
        {YSL_BIO_TENSE_EXAMPLES.map((ex) => (
          <div key={ex.topic} className="border border-[#B3D9E0] rounded p-1.5 bg-white/95 text-[7.1pt] leading-snug">
            <div className="font-display font-bold text-[#0D2E92] mb-0.5">{ex.topic}</div>
            <div className="text-[#B91C1C]">✗ {ex.wrong}</div>
            <div className="text-[#0F6A4B] font-semibold">✓ {ex.right}</div>
            <div className="text-[#4A5B6E] mt-0.5">{ex.why}</div>
          </div>
        ))}
      </div>

      <SectionHeading>5. 12 Timeline Facts (1936–2008) &amp; Guided 5-Min Retry Stems</SectionHeading>
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-xs sm:text-[7pt] bg-white/95">
          <thead>
            <tr className="bg-[#1E80A0] text-white font-display">
              <th className="p-0.5 px-1 border border-white text-center w-14">When</th>
              <th className="p-0.5 px-1 border border-white text-left w-[36%]">Fact from Video</th>
              <th className="p-0.5 px-1 border border-white text-left">Natural French Model Sentence (Passé Composé)</th>
            </tr>
          </thead>
          <tbody>
            {YSL_TIMELINE_FACTS.map((row, idx) => (
              <tr key={row.when} className={idx % 2 === 0 ? 'bg-white' : 'bg-[#EFF8FA]'}>
                <td className="p-0.5 px-1 border border-[#D8E8EE] text-center font-mono-code font-bold text-[#0D2E92] whitespace-nowrap">
                  {row.when}
                </td>
                <td className="p-0.5 px-1 border border-[#D8E8EE] text-[#3A4D60]">{row.fact}</td>
                <td className="p-0.5 px-1 border border-[#D8E8EE] font-semibold text-[#0F6A4B]">{row.model}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <CalloutBox accent="sun" className="text-[7.2pt] py-1.5">
        <strong className="font-display text-[#84572F] block mb-0.5">Quick Warm-Up · Complete These 4 Bio Stems Before Your Next 5-Min Rewrite:</strong>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-3 gap-y-0.5">
          {YSL_RETRY_STEMS.map((stem) => (
            <div key={stem.prompt}>
              <span>{stem.prompt}</span>{' '}
              <span className="text-[#4A5B6E] italic">[{stem.cue}]</span>
            </div>
          ))}
        </div>
      </CalloutBox>
    </PageFrame>
  );
};

export const Page14YslTensesAndPreps: React.FC = () => {
  return (
    <PageFrame
      id="page-14"
      pageNumber={14}
      totalPages={22}
      title="ENTRY #2 COMPACT GUIDE I · 7 PATTERNS, NO CONTINUOUS & PAST TENSES"
      subtitle="why je suis regarder breaks · passé composé (avoir/être + Vandertramp) · imparfait · futur · 13 bracket fixes + worked examples"
      accent="ocean"
      summaryText="French has NO 'être + infinitive' (-ing). Completed = passé composé; background/was-ing = imparfait; real future after si = futur simple."
    >
      <SectionHeading>Part A · The 7 Recurring Patterns in Entry #2 (YSL)</SectionHeading>
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-xs sm:text-[7.2pt] bg-white/95">
          <thead>
            <tr className="bg-[#0D2E92] text-white font-display">
              <th className="p-0.5 px-1 border border-white text-center w-6">#</th>
              <th className="p-0.5 px-1 border border-white text-left w-32">Pattern</th>
              <th className="p-0.5 px-1 border border-white text-left w-[38%]">I Wrote → Clean French</th>
              <th className="p-0.5 px-1 border border-white text-left">One-Line Rule</th>
            </tr>
          </thead>
          <tbody>
            {YSL_PATTERNS.map((p, idx) => (
              <tr key={p.id} className={idx % 2 === 0 ? 'bg-[#FFFDF7]' : 'bg-[#EFF8FA]'}>
                <td className="p-0.5 px-1 border border-[#D8E8EE] text-center font-display font-bold text-[#0D2E92]">{p.id}</td>
                <td className="p-0.5 px-1 border border-[#D8E8EE] font-semibold">{p.title}</td>
                <td className="p-0.5 px-1 border border-[#D8E8EE]">
                  <span className="text-[#B91C1C]">✗ {p.wrongExamples}</span>{' '}
                  <span className="text-[#4A5B6E]">→</span>{' '}
                  <span className="text-[#0F6A4B] font-semibold">✓ {p.rightExamples}</span>
                </td>
                <td className="p-0.5 px-1 border border-[#D8E8EE]">{p.ruleInOneLine}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
        <ColorPanel title="Part B · Rule 1: NO Continuous Tense (4 Real Fixes)" accent="sun">
          <div className="text-[7.2pt] leading-snug space-y-1">
            <p>
              <strong>Rule:</strong> NEVER put <em>être + infinitive</em> (<span className="text-[#B91C1C]">✗ je suis regarder · il est avoir</span>). Pick one of these 4:
            </p>
            <div className="grid grid-cols-2 gap-1">
              <div className="bg-[#FFF8E6] p-1 rounded border border-[#F1A805]/40">
                <strong>1. Simple Présent:</strong> <em>Je regarde la vidéo · Il traverse une crise.</em>
              </div>
              <div className="bg-[#EAF5F8] p-1 rounded border border-[#1E80A0]/40">
                <strong>2. Right now:</strong> <em>Je suis <strong>en train de</strong> regarder la vidéo.</em>
              </div>
              <div className="bg-[#EFFAEF] p-1 rounded border border-[#92ADA4]">
                <strong>3. While (same subj.):</strong> <em>J&apos;apprends <strong>en regardant</strong>.</em>
              </div>
              <div className="bg-[#FAF3EC] p-1 rounded border border-[#84572F]/40">
                <strong>4. While (2 subjs / past):</strong> <em>Pendant qu&apos;il créait, les Français occupaient.</em>
              </div>
            </div>
            <div className="border-t border-dashed border-[#CBE2E8] pt-1 space-y-0.5">
              <div><span className="text-[#B91C1C]">✗ quand je suis regarder</span> → <span className="text-[#0F6A4B] font-semibold">✓ en regardant la vidéo</span> (same subject)</div>
              <div><span className="text-[#B91C1C]">✗ l&apos;Algérie est en temp difficile</span> → <span className="text-[#0F6A4B] font-semibold">✓ l&apos;Algérie traverse / traversait une période difficile</span></div>
            </div>
          </div>
        </ColorPanel>

        <ColorPanel title="Part C · Rule 2: Passé Composé (avoir/être) + Imparfait + Futur" accent="azure">
          <div className="text-[7.1pt] leading-snug space-y-1">
            <p>
              <strong>1. Passé Composé (event):</strong> <em>avoir</em> (or <em>être</em>) + past part. (<em>-é, -i, -u; fait, eu, été, pris, appris, mis, vu, pu, su, né, mort</em>).
            </p>
            <p>
              <strong>2. 16 Être Verbs (Dr &amp; Mrs Vandertramp) + Reflexives:</strong> Devenir, Revenir, Monter, Rester, Sortir, Venir, Aller, <strong>Naître (est né)</strong>, Descendre, Entrer, Rentrer, Tomber, Retourner, Arriver, <strong>Mourir (est mort)</strong>, Partir + <em>se tromper</em>. Agreement: <em>il est né · elle est née · ils sont nés · elle s&apos;est trompée</em>!
            </p>
            <p>
              <strong>3. Imparfait (scene / habit / was-ing):</strong> <em>nous</em> form minus <em>-ons</em> + <em>-ais/-ais/-ait/-ions/-iez/-aient</em> (only être = <strong>ét-</strong>: <em>l&apos;Algérie était</em>).
            </p>
            <p>
              <strong>4. Futur Simple:</strong> infinitive + <em>-ai/-as/-a/-ons/-ez/-ont</em> (<em>je travaillerai</em>; irregs: <em>serai, aurai, irai, ferai, pourrai, saurai</em>).
            </p>
          </div>
        </ColorPanel>
      </div>

      <ColorPanel title="Part D · Worked Tense Contrasts & All 13 English Bracket Upgrades" accent="mint">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-[7.3pt] leading-snug">
          <div className="space-y-1 border-r-0 md:border-r md:pr-2 border-[#CBE2E8]">
            <strong className="text-[#0D2E92] block">Worked Tense Examples (Mistake → Natural French):</strong>
            <div><span className="text-[#B91C1C]">✗ Hier je regarde la vidéo.</span> → <span className="text-[#0F6A4B] font-semibold">✓ Hier, j&apos;ai regardé la vidéo.</span> (finished = PC)</div>
            <div><span className="text-[#B91C1C]">✗ Il a né en 1936 et il a mort en 2008.</span> → <span className="text-[#0F6A4B] font-semibold">✓ Il est né en 1936 et il est mort en 2008.</span> (être verbs)</div>
            <div><span className="text-[#B91C1C]">✗ En 1958, la mode est très stricte.</span> → <span className="text-[#0F6A4B] font-semibold">✓ En 1958, la mode était très stricte.</span> (era = imparfait)</div>
            <div><span className="text-[#B91C1C]">✗ En 1960, il traverse une crise et est licencié.</span> → <span className="text-[#0F6A4B] font-semibold">✓ En 1960, il traversait une crise et a été licencié.</span> (scene vs event)</div>
            <div><span className="text-[#B91C1C]">✗ Si je travaille, je voudrais réussir.</span> → <span className="text-[#0F6A4B] font-semibold">✓ Si je travaille, je pourrai réussir.</span> (si + prés. → futur)</div>
            <div><span className="text-[#B91C1C]">✗ Je veux travailler pour accomplir progrès.</span> → <span className="text-[#0F6A4B] font-semibold">✓ Je veux travailler pour progresser.</span> (pour + inf.)</div>
          </div>
          <div>
            <strong className="text-[#0D2E92] block mb-0.5">All 13 English Brackets Converted to Natural French:</strong>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-2 gap-y-0.5">
              {YSL_BRACKET_FIXES.map((b) => (
                <div key={b.bracket}>
                  <strong className="text-[#84572F]">{b.bracket}:</strong> {b.french}
                </div>
              ))}
            </div>
          </div>
        </div>
      </ColorPanel>
    </PageFrame>
  );
};

export const Page15YslQueSiAndSounds: React.FC = () => {
  return (
    <PageFrame
      id="page-15"
      pageNumber={15}
      totalPages={22}
      title="ENTRY #2 COMPACT GUIDE II · QUE/SI, SOUNDS, PREPOSITIONS, BAGS & TRAPS"
      subtitle="que vs si + 3 patterns · elision & 7 sound-alikes · place/time map · BAGS · c'est/il est · false friends · 6 worked contrasts"
      accent="sun"
      summaryText="Que = that (repeat after et); Si = if/whether; En takes NO article; non-BAGS adjectives follow noun; run the 5-Sec Check on every sentence."
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
        <ColorPanel title="1. QUE ('that') vs SI ('if/whether') + 3 Patterns w/ Examples" accent="azure">
          <div className="text-[7.5pt] leading-snug space-y-1.5">
            <p>
              • <strong>Que = &quot;that&quot;</strong> (mandatory after <em>penser/apprendre/savoir/dire</em>; repeat after <em>et</em>):{' '}
              <span className="text-[#0F6A4B] font-semibold">J&apos;apprends qu&apos;il est né à Oran et qu&apos;il a réussi.</span>
              <br />
              • <strong>Si = &quot;if/whether&quot;</strong>:{' '}
              <span className="text-[#0F6A4B] font-semibold">Je ne sais pas s&apos;il est marié. · Je pense que si je travaille…</span>
            </p>
            <table className="w-full border-collapse text-[7.2pt] bg-white">
              <thead>
                <tr className="bg-[#0684E5] text-white font-display">
                  <th className="p-1 border border-white text-left">Type</th>
                  <th className="p-1 border border-white text-left">Pattern</th>
                  <th className="p-1 border border-white text-left">Worked Example</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="p-1 border border-[#D8E8EE] font-semibold">Real</td>
                  <td className="p-1 border border-[#D8E8EE]">si + prés. → prés./futur</td>
                  <td className="p-1 border border-[#D8E8EE]">Si je travaille, je peux / pourrai gagner.</td>
                </tr>
                <tr className="bg-[#EFF8FA]">
                  <td className="p-1 border border-[#D8E8EE] font-semibold">Imagined</td>
                  <td className="p-1 border border-[#D8E8EE]">si + imparf. → cond.</td>
                  <td className="p-1 border border-[#D8E8EE]">Si j&apos;avais son talent, je créerais une marque.</td>
                </tr>
                <tr>
                  <td className="p-1 border border-[#D8E8EE] font-semibold">Past</td>
                  <td className="p-1 border border-[#D8E8EE]">si + p.-q.-p. → cond. passé</td>
                  <td className="p-1 border border-[#D8E8EE]">Si Dior n&apos;était pas mort, Yves serait resté.</td>
                </tr>
              </tbody>
            </table>
            <p className="text-[#B91C1C] font-semibold">Rule: NEVER futur or conditionnel right after &quot;if&quot;-si!</p>
          </div>
        </ColorPanel>

        <ColorPanel title="2. Elision & 7 Sound-Alike Tests With Contrast Examples" accent="turquoise">
          <div className="text-[7.4pt] leading-snug space-y-1">
            <p>
              <strong>Elision:</strong> <em>je, me, te, se, ne, le, la, de, que, ce, puisque</em> → <em>j&apos;, qu&apos;, d&apos;Yves, l&apos;école</em>.{' '}
              <strong>Si</strong> elides ONLY before <em>il/ils</em> (<strong>s&apos;il</strong>, NEVER <em>si elle / si on</em>).
            </p>
            <table className="w-full border-collapse text-[7.1pt] bg-white">
              <thead>
                <tr className="bg-[#4ABBBD] text-white font-display">
                  <th className="p-1 border border-white text-left w-20">Pair</th>
                  <th className="p-1 border border-white text-left">Test &amp; Worked Example</th>
                </tr>
              </thead>
              <tbody>
                <tr><td className="p-0.5 px-1 border border-[#D8E8EE] font-semibold">a / à</td><td className="p-0.5 px-1 border border-[#D8E8EE]"><em>avait</em>? → Il <strong>a</strong> réussi <strong>à</strong> 17 ans (<em>à vivre</em>).</td></tr>
                <tr className="bg-[#EFF8FA]"><td className="p-0.5 px-1 border border-[#D8E8EE] font-semibold">ont / on</td><td className="p-0.5 px-1 border border-[#D8E8EE]"><em>avaient</em>? → Ils <strong>ont</strong> du mal · <strong>On</strong> regarde (= nous).</td></tr>
                <tr><td className="p-0.5 px-1 border border-[#D8E8EE] font-semibold">est / et</td><td className="p-0.5 px-1 border border-[#D8E8EE]"><em>était</em>? → Il <strong>est</strong> jeune <strong>et</strong> très talentueux.</td></tr>
                <tr className="bg-[#EFF8FA]"><td className="p-0.5 px-1 border border-[#D8E8EE] font-semibold">son / sont</td><td className="p-0.5 px-1 border border-[#D8E8EE]"><em>étaient</em>? → <strong>Son</strong> style plaît · Ses robes <strong>sont</strong> belles.</td></tr>
                <tr><td className="p-0.5 px-1 border border-[#D8E8EE] font-semibold">ou / où</td><td className="p-0.5 px-1 border border-[#D8E8EE]"><em>ou bien</em>? → À Paris <strong>ou</strong> à Oran, là <strong>où</strong> il est né.</td></tr>
                <tr className="bg-[#EFF8FA]"><td className="p-0.5 px-1 border border-[#D8E8EE] font-semibold">ses/ces/c&apos;est</td><td className="p-0.5 px-1 border border-[#D8E8EE]"><strong>Ses</strong> dessins · <strong>Ces</strong> robes · <strong>C&apos;est</strong> un vrai génie.</td></tr>
                <tr><td className="p-0.5 px-1 border border-[#D8E8EE] font-semibold">ce / se</td><td className="p-0.5 px-1 border border-[#D8E8EE]"><strong>Ce</strong> pays traverse une crise · Il ne <strong>se</strong> trompe pas.</td></tr>
              </tbody>
            </table>
          </div>
        </ColorPanel>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
        <ColorPanel title="3. Place Prepositions (Never 'en Paris' or 'en la monde'!)" accent="ocean">
          <table className="w-full border-collapse text-[7.3pt] bg-white">
            <thead>
              <tr className="bg-[#1E80A0] text-white font-display">
                <th className="p-1 border border-white text-left">Place</th>
                <th className="p-1 border border-white text-left">Rule + Fix Example</th>
              </tr>
            </thead>
            <tbody>
              <tr><td className="p-1 border border-[#D8E8EE] font-semibold">City (in/to)</td><td className="p-1 border border-[#D8E8EE]"><strong>à</strong> + city → <span className="text-[#0F6A4B]">à Paris, à Oran</span> (<span className="text-[#B91C1C]">✗ en Paris</span>)</td></tr>
              <tr className="bg-[#EFF8FA]"><td className="p-1 border border-[#D8E8EE] font-semibold">Fem/Vowel country</td><td className="p-1 border border-[#D8E8EE]"><strong>en</strong> (no article!) → <span className="text-[#0F6A4B]">en Algérie, en France</span></td></tr>
              <tr><td className="p-1 border border-[#D8E8EE] font-semibold">Masc./Pl. country</td><td className="p-1 border border-[#D8E8EE]"><strong>au</strong> (m.) / <strong>aux</strong> (pl.) → <span className="text-[#0F6A4B]">au Maroc, aux États-Unis</span></td></tr>
              <tr className="bg-[#EFF8FA]"><td className="p-1 border border-[#D8E8EE] font-semibold">From place</td><td className="p-1 border border-[#D8E8EE]"><strong>de/d&apos;</strong> (f.), <strong>du</strong> (m.) → <span className="text-[#0F6A4B]">d&apos;Algérie, du Maroc</span></td></tr>
              <tr><td className="p-1 border border-[#D8E8EE] font-semibold">Inside (w/ article)</td><td className="p-1 border border-[#D8E8EE]"><strong>dans</strong> + art. → <span className="text-[#0F6A4B]">dans une famille, dans le monde</span> (<span className="text-[#B91C1C]">✗ en la</span>)</td></tr>
            </tbody>
          </table>
        </ColorPanel>

        <ColorPanel title="4. Time, Topic & Verbs English Merges" accent="saddle">
          <table className="w-full border-collapse text-[7.3pt] bg-white">
            <thead>
              <tr className="bg-[#84572F] text-white font-display">
                <th className="p-1 border border-white text-left">Idea</th>
                <th className="p-1 border border-white text-left">French + Contrast Example</th>
              </tr>
            </thead>
            <tbody>
              <tr><td className="p-1 border border-[#D8E8EE] font-semibold">Date / Year / Age</td><td className="p-1 border border-[#D8E8EE]"><strong>le</strong> 1er août 1936 · <strong>en</strong> 1953 · <strong>à</strong> 17 ans</td></tr>
              <tr className="bg-[#FFF5E8]"><td className="p-1 border border-[#D8E8EE] font-semibold">Duration / Still true</td><td className="p-1 border border-[#D8E8EE]"><strong>pendant</strong> 2 ans (finished) · <strong>depuis</strong> 1954 (still)</td></tr>
              <tr><td className="p-1 border border-[#D8E8EE] font-semibold">At that time / About</td><td className="p-1 border border-[#D8E8EE]"><strong>à cette époque</strong> · <strong>parler d&apos;</strong>YSL · vidéo <strong>sur</strong> lui</td></tr>
              <tr className="bg-[#FFF5E8]"><td className="p-1 border border-[#D8E8EE] font-semibold">Know (clause vs noun)</td><td className="p-1 border border-[#D8E8EE]"><strong>savoir s&apos;il</strong>… (fact) ≠ <strong>connaître</strong> sa vie (noun)</td></tr>
              <tr><td className="p-1 border border-[#D8E8EE] font-semibold">Say vs Speak vs Win</td><td className="p-1 border border-[#D8E8EE]"><em>dire</em> (that) · <em>parler de</em> (about) · <em>remporter un prix</em></td></tr>
            </tbody>
          </table>
        </ColorPanel>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
        <ColorPanel title="5. BAGS, Ce/Cette & C'est/Il est" accent="cobalt">
          <div className="text-[7.2pt] leading-snug space-y-1">
            <div><strong>Most adj. AFTER:</strong> <em>une famille riche/aisée · une école prestigieuse</em>.</div>
            <div><strong>BAGS BEFORE:</strong> <strong>B</strong>eau, <strong>A</strong>ge (<em>jeune/vieux</em>), <strong>G</strong>ood (<em>bon</em>), <strong>S</strong>ize (<em>grand/petit</em>). <em>Grande famille</em> = distinguished, NOT rich!</div>
            <div><strong>This/These:</strong> <em>ce pays · cet homme · cette vidéo · ces robes</em>.</div>
            <div><strong>C&apos;est + noun/neutral:</strong> <em>c&apos;est un génie · c&apos;est génial</em>. <strong>Il est + adj./job:</strong> <em>il est génial · il est couturier</em>.</div>
          </div>
        </ColorPanel>

        <ColorPanel title="6. Pronouns, Relatives & Negation" accent="mint">
          <div className="text-[7.2pt] leading-snug space-y-1">
            <div><strong>Lui ≠ Son/Sa/Ses:</strong> <em>comme lui</em> (him) vs <em>sa jeunesse, ses dessins</em> (agrees with owned noun).</div>
            <div><strong>COD before verb/inf.:</strong> <em>pour <strong>les</strong> montrer · il <strong>le</strong> cache · Dior <strong>l&apos;</strong>a embauché</em>. No double subject!</div>
            <div><strong>Relatives:</strong> <em>qui</em> (subj: <em>qui gagne</em>) · <em>que</em> (obj: <em>que j&apos;admire</em>) · <em>où</em> (place/time) · <em>dont</em> (<em>dont je parle</em>).</div>
            <div><strong>Neg. &amp; Active:</strong> <em>pas d&apos;amis</em> (de!) · Prefer active: <em>Les Français occupent le pays</em>.</div>
          </div>
        </ColorPanel>

        <ColorPanel title="7. False Friends & Suffixes (6 Traps)" accent="peach">
          <table className="w-full border-collapse text-[6.9pt] bg-white">
            <thead>
              <tr className="bg-[#F1A805] text-[#162436] font-display">
                <th className="p-0.5 px-1 border border-white text-left">Trap</th>
                <th className="p-0.5 px-1 border border-white text-left">Means / Say Instead</th>
              </tr>
            </thead>
            <tbody>
              <tr><td className="p-0.5 px-1 border border-[#D8E8EE] font-semibold">actualité</td><td className="p-0.5 px-1 border border-[#D8E8EE]">news → <strong>en fait / vraiment</strong></td></tr>
              <tr className="bg-[#FFF8E6]"><td className="p-0.5 px-1 border border-[#D8E8EE] font-semibold">collège</td><td className="p-0.5 px-1 border border-[#D8E8EE]">middle school → <strong>école / fac</strong></td></tr>
              <tr><td className="p-0.5 px-1 border border-[#D8E8EE] font-semibold">sensible</td><td className="p-0.5 px-1 border border-[#D8E8EE]">sensitive → <strong>raisonnable</strong></td></tr>
              <tr className="bg-[#FFF8E6]"><td className="p-0.5 px-1 border border-[#D8E8EE] font-semibold">rester</td><td className="p-0.5 px-1 border border-[#D8E8EE]">stay → <strong>le reste</strong> (rest of)</td></tr>
              <tr><td className="p-0.5 px-1 border border-[#D8E8EE] font-semibold">demander</td><td className="p-0.5 px-1 border border-[#D8E8EE]">ask → <strong>exiger</strong> (demand)</td></tr>
              <tr className="bg-[#FFF8E6]"><td className="p-0.5 px-1 border border-[#D8E8EE] font-semibold">Caps/Suffix</td><td className="p-0.5 px-1 border border-[#D8E8EE]"><em>un Algérien</em> vs <em>le français</em> · <em>-té/-eux</em></td></tr>
            </tbody>
          </table>
        </ColorPanel>
      </div>

      <SectionHeading>8. Worked Grammar Contrasts — Why Each Fix Works (Mistake → Natural French)</SectionHeading>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-1.5">
        {YSL_DEEP2_EXAMPLES.map((ex) => (
          <div key={ex.topic} className="border border-[#B3D9E0] rounded p-1.5 bg-white/95 text-[7.1pt] leading-snug">
            <div className="font-display font-bold text-[#0D2E92] mb-0.5">{ex.topic}</div>
            <div className="text-[#B91C1C]">✗ {ex.wrong}</div>
            <div className="text-[#0F6A4B] font-semibold">✓ {ex.right}</div>
            <div className="text-[#4A5B6E] mt-0.5">{ex.why}</div>
          </div>
        ))}
      </div>

      <CalloutBox accent="pool" className="text-[7.5pt] py-1.5">
        <strong className="font-display text-[#0D2E92]">5-Second Check Before Every Sentence: </strong>
        <strong>1.</strong> Subject/verb match (-e/-s/-x)? &nbsp;
        <strong>2.</strong> Event (<em>PC</em>) or background (<em>imparfait</em>)? &nbsp;
        <strong>3.</strong> Gender &amp; adj. position (BAGS)? &nbsp;
        <strong>4.</strong> Small word (<em>que/si · à/dans/en</em>)? &nbsp;
        <strong>5.</strong> Vowel next → <em>j&apos;, qu&apos;, s&apos;il, d&apos;</em>!
      </CalloutBox>
    </PageFrame>
  );
};

interface Page16Props {
  yslDrillCategory: 'all' | YslDrillCategory;
  onChangeYslDrillCategory: (cat: 'all' | YslDrillCategory) => void;
  yslDrillAnswers: Record<string, string>;
  onChangeYslDrillAnswer: (id: string, val: string) => void;
  showYslAnswers: boolean;
  onToggleShowYslAnswers: () => void;
  checkedYslDrills: boolean;
  onCheckYslDrills: () => void;
  onResetYslDrills: () => void;
}

export const Page16YslDrillsAndExercises: React.FC<Page16Props> = ({
  yslDrillCategory,
  onChangeYslDrillCategory,
  yslDrillAnswers,
  onChangeYslDrillAnswer,
  showYslAnswers,
  onToggleShowYslAnswers,
  checkedYslDrills,
  onCheckYslDrills,
  onResetYslDrills,
}) => {
  const visibleDrills = filterDrillsByCategory(YSL_DRILL_ITEMS, yslDrillCategory);
  const drillCorrectCount = visibleDrills.filter((d) =>
    checkDrillAnswer(yslDrillAnswers[d.id] ?? '', d.answer),
  ).length;
  const huntCorrectCount = YSL_ERROR_HUNT_ITEMS.filter((item) =>
    checkDrillAnswer(yslDrillAnswers[item.id] ?? '', item.correctedSentence),
  ).length;

  return (
    <PageFrame
      id="page-16"
      pageNumber={16}
      totalPages={22}
      title="ENTRY #2 · YSL PRACTICE DRILLS, ERROR-HUNT & ANSWER KEY"
      subtitle="active recall for Session 2 (18 targeted drills + 4 multi-trap sentence rewrites) · check live or fold the key when printed"
      accent="saddle"
      summaryText="Drill Session 2 blind after reviewing Pages 13–15. Spot the verb tense, que/si choice, elision, preposition, and false friend in each sentence."
    >
      <div className="no-print flex flex-wrap items-center justify-between gap-2 bg-[#FFF8E6] border border-[#F1A805] rounded-md p-2">
        <div className="flex flex-wrap items-center gap-1 bg-white p-1 rounded border border-[#D8E8EE]">
          {[
            { id: 'all', label: 'All 18 YSL Drills' },
            { id: 'tenses-no-ing', label: 'Tenses & No -ing (6)' },
            { id: 'que-si-sounds', label: 'Que/Si & Sounds (6)' },
            { id: 'preps-traps', label: 'Preps, BAGS & Traps (6)' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => onChangeYslDrillCategory(tab.id as 'all' | YslDrillCategory)}
              className={`px-2.5 py-1 text-xs font-semibold rounded transition-colors cursor-pointer whitespace-nowrap ${
                yslDrillCategory === tab.id
                  ? 'bg-[#84572F] text-white'
                  : 'text-[#3A4D60] hover:bg-[#FAF3EC]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {checkedYslDrills && (
            <span
              data-testid="ysl-drill-score"
              className="font-mono-code text-xs font-bold text-[#0D2E92]"
            >
              YSL Score: {drillCorrectCount}/{visibleDrills.length} · Rewrites: {huntCorrectCount}/{YSL_ERROR_HUNT_ITEMS.length}
            </span>
          )}
          <button
            type="button"
            onClick={onCheckYslDrills}
            className="px-3 py-1 text-xs font-semibold rounded bg-[#0684E5] text-white hover:bg-[#0D2E92] transition-colors cursor-pointer whitespace-nowrap"
          >
            Check My Answers
          </button>
          <button
            type="button"
            onClick={onToggleShowYslAnswers}
            className="px-3 py-1 text-xs font-semibold rounded border border-[#84572F] text-[#84572F] bg-white hover:bg-[#FAF3EC] transition-colors cursor-pointer whitespace-nowrap"
          >
            {showYslAnswers ? 'Hide Explanations' : 'Reveal Key'}
          </button>
          <button
            type="button"
            onClick={onResetYslDrills}
            className="px-2.5 py-1 text-xs font-medium rounded text-[#4A5B6E] hover:text-[#162436] hover:bg-white transition-colors cursor-pointer whitespace-nowrap"
          >
            Reset
          </button>
        </div>
      </div>

      <SectionHeading>Part A · 18 Session 2 Quick-Fire Drills (Tenses, Que/Si, Sounds, Preps &amp; BAGS)</SectionHeading>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-1.5">
        {visibleDrills.map((d, idx) => {
          const val = yslDrillAnswers[d.id] ?? '';
          const isCorrect = checkedYslDrills && checkDrillAnswer(val, d.answer);
          const isWrong = checkedYslDrills && !isCorrect;

          return (
            <div
              key={d.id}
              data-testid={`ysl-drill-card-${d.id}`}
              className={`p-1.5 rounded border text-xs sm:text-[7.2pt] ${
                isCorrect
                  ? 'bg-[#EAF7EE] border-[#0F6A4B]'
                  : isWrong
                  ? 'bg-[#FDECEB] border-[#B91C1C]'
                  : 'bg-white/95 border-[#CBE2E8]'
              }`}
            >
              <div className="font-medium text-[#162436] leading-snug">
                <strong className="font-mono-code text-[#0D2E92]">#{idx + 1}</strong> {d.prompt}
              </div>
              <div className="text-[6.8pt] text-[#4A5B6E] italic mt-0.5">Tip: {d.hint}</div>

              <div className="mt-1 no-print">
                <input
                  type="text"
                  value={val}
                  onChange={(e) => onChangeYslDrillAnswer(d.id, e.target.value)}
                  placeholder="Type answer (· between blanks)..."
                  aria-label={`Answer for YSL drill ${idx + 1}`}
                  className="w-full px-1.5 py-0.5 text-[7.6pt] bg-white border border-[#B3D9E0] rounded focus:outline-none focus:border-[#0684E5]"
                />
              </div>

              <div className="hidden print:block h-3.5 border-b border-[#92ADA4] mt-1" />

              {(showYslAnswers || checkedYslDrills) && (
                <div className="mt-0.5 text-[6.8pt] leading-snug">
                  <span className="font-semibold text-[#0F6A4B]">✓ {d.answer}</span>
                  <span className="text-[#4A5B6E]"> — {d.explanation}</span>
                </div>
              )}
            </div>
          );
        })}
      </div>

      <SectionHeading>Part B · Error-Hunt Challenge (Spot All Traps &amp; Rewrite Clean French)</SectionHeading>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
        {YSL_ERROR_HUNT_ITEMS.map((item, idx) => {
          const val = yslDrillAnswers[item.id] ?? '';
          const isCorrect = checkedYslDrills && checkDrillAnswer(val, item.correctedSentence);
          const isWrong = checkedYslDrills && !isCorrect;

          return (
            <div
              key={item.id}
              data-testid={`ysl-hunt-card-${item.id}`}
              className={`p-1.5 rounded border text-xs sm:text-[7.2pt] ${
                isCorrect
                  ? 'bg-[#EAF7EE] border-[#0F6A4B]'
                  : isWrong
                  ? 'bg-[#FDECEB] border-[#B91C1C]'
                  : 'bg-[#FFFDF7] border-[#F2D6A1]'
              }`}
            >
              <div className="text-[#B91C1C] font-medium leading-snug">
                <strong className="font-mono-code text-[#84572F]">Fix #{idx + 1}:</strong> ✗ {item.flawedSentence}
              </div>
              <div className="text-[6.8pt] text-[#4A5B6E] italic mt-0.5">{item.trapsHint}</div>
              <div className="mt-1 no-print">
                <input
                  type="text"
                  value={val}
                  onChange={(e) => onChangeYslDrillAnswer(item.id, e.target.value)}
                  placeholder="Rewrite clean French sentence..."
                  aria-label={`Rewrite for YSL error hunt ${idx + 1}`}
                  className="w-full px-1.5 py-0.5 text-[7.6pt] bg-white border border-[#B3D9E0] rounded focus:outline-none focus:border-[#0684E5]"
                />
              </div>
              <div className="hidden print:block h-4 border-b border-[#92ADA4] mt-1" />
              {(showYslAnswers || checkedYslDrills) && (
                <div className="mt-0.5 text-[6.8pt] leading-snug">
                  <span className="font-semibold text-[#0F6A4B]">✓ {item.correctedSentence}</span>
                  <span className="text-[#4A5B6E]"> — {item.why}</span>
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className={showYslAnswers ? 'block' : 'hidden print-show-answer'}>
        <SectionHeading>Printable Session 2 Answer Key (Fold Under When Practicing!)</SectionHeading>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-2.5 gap-y-0.5 p-2 rounded-md border border-[#84572F] bg-[#FAF3EC] text-[6.7pt] leading-snug">
          {YSL_DRILL_ITEMS.map((d, idx) => (
            <div key={d.id}>
              <strong>#{idx + 1}:</strong>{' '}
              <span className="text-[#0F6A4B] font-semibold">✓ {d.answer}</span> — {d.explanation}
            </div>
          ))}
          {YSL_ERROR_HUNT_ITEMS.map((item, idx) => (
            <div key={item.id} className="sm:col-span-2 lg:col-span-3 border-t border-dashed border-[#84572F]/30 pt-0.5">
              <strong>Rewrite #{idx + 1}:</strong>{' '}
              <span className="text-[#0F6A4B] font-semibold">✓ {item.correctedSentence}</span> — {item.why}
            </div>
          ))}
        </div>
      </div>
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
