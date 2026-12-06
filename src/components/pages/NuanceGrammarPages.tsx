import React from 'react';
import {
  CalloutBox,
  ColorPanel,
  CueSidebar,
  MistakeFixLine,
  PageFrame,
  SectionHeading,
} from '../SheetPrimitives';

export const Page6Prepositions: React.FC = () => {
  return (
    <PageFrame
      id="page-6"
      pageNumber={6}
      title="4 · PREPOSITIONS: VERB CHAINS & TIME / DURATION"
      subtitle="verb + (à / de) + infinitive · pendant, pour, en, dans, depuis, il y a · zero-preposition time words"
      accent="sun"
      summaryText="Duration = pendant. Ongoing from past = depuis. Purpose = pour + infinitive. Learn se forcer à, réussir à, essayer de, capacité à."
    >
      <CalloutBox accent="sun">
        <strong>Memory Rule:</strong> Prepositions belong to the verb—learn them as chunks:{' '}
        <em>vouloir + inf.</em> · <em>se forcer <strong>à</strong> + inf.</em> · <em>essayer <strong>de</strong> + inf.</em>
      </CalloutBox>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
        <ColorPanel title="Verb + Infinitive (Nothing)" accent="turquoise">
          <p className="font-semibold mb-1.5">vouloir · pouvoir · devoir · aller · savoir · espérer · aimer · préférer</p>
          <ul className="list-disc pl-4 space-y-0.5">
            <li><em>Je veux écrire.</em></li>
            <li><em>J&apos;espère réussir.</em></li>
            <li><em>Je vais parler.</em></li>
          </ul>
        </ColorPanel>
        <ColorPanel title="Verb + à + Infinitive" accent="sun">
          <p className="font-semibold mb-1.5">se forcer à · réussir à · commencer à · apprendre à · se mettre à · continuer à · chercher à</p>
          <ul className="list-disc pl-4 space-y-0.5">
            <li><em>Je me force <strong>à</strong> écrire et <strong>à</strong> parler.</em></li>
            <li><em>Je réussis <strong>à</strong> obtenir le DELF.</em></li>
          </ul>
        </ColorPanel>
        <ColorPanel title="Verb + de + Infinitive" accent="ocean">
          <p className="font-semibold mb-1.5">essayer de · décider de · arrêter de · finir de · oublier de · avoir envie de · avoir besoin de</p>
          <ul className="list-disc pl-4 space-y-0.5">
            <li><em>J&apos;essaie <strong>de</strong> parler.</em></li>
            <li><em>J&apos;arrête <strong>de</strong> traduire.</em></li>
          </ul>
        </ColorPanel>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-xs sm:text-[8.4pt] bg-white/95">
          <tbody>
            <tr className="bg-[#FFF8E6]">
              <td className="p-1.5 border border-[#D8E8EE] font-semibold w-44">Noun + de / à + infinitive</td>
              <td className="p-1.5 border border-[#D8E8EE]">
                un défi <strong>d&apos;</strong>écrire · mon objectif est <strong>de</strong> valider · une capacité <strong>à</strong> parler · une envie <strong>de</strong> voyager
              </td>
            </tr>
            <tr>
              <td className="p-1.5 border border-[#D8E8EE] font-semibold">pour / sans / avant de + inf.</td>
              <td className="p-1.5 border border-[#D8E8EE]">
                <em>pour développer</em> (in order to) · <em>sans traduire</em> (without) · <em>avant d&apos;écrire</em> (before) — NEVER use <em>-ant</em> after these!
              </td>
            </tr>
            <tr className="bg-[#FFF8E6]">
              <td className="p-1.5 border border-[#D8E8EE] font-semibold">Repeat à / de for 2nd verb</td>
              <td className="p-1.5 border border-[#D8E8EE]">
                <em>ma capacité <strong>à</strong> parler et <strong>à</strong> écrire</em> · <em>réussir <strong>à</strong> obtenir ou <strong>à</strong> parler</em>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <SectionHeading>Time &amp; Duration: Pick the Exact Word</SectionHeading>
      <div className="grid grid-cols-1 md:grid-cols-[44mm_1fr] gap-2.5">
        <CueSidebar
          cues={[
            { label: 'How long it lasts?', text: 'pendant (NOT pour!)' },
            { label: 'Time to finish?', text: 'en (en un mois)' },
            { label: 'Still true now?', text: 'depuis (+ present tense)' },
            { label: 'No preposition?', text: "cette semaine, ce soir, aujourd'hui, demain" },
          ]}
        />

        <div className="space-y-2">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-xs sm:text-[8.4pt] bg-white/95">
              <thead>
                <tr className="bg-[#F1A805] text-[#162436] font-display">
                  <th className="p-1.5 border border-white text-left w-18">Word</th>
                  <th className="p-1.5 border border-white text-left w-36">Meaning</th>
                  <th className="p-1.5 border border-white text-left">Example</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ['pendant', 'how long an action lasts', "J'écris pendant cinq minutes."],
                  ['pour', 'purpose, or a planned stay', 'Je lis pour apprendre. · Je pars pour deux semaines.'],
                  ['en', 'time needed to complete', 'Je finis en cinq minutes. · Parler couramment en un mois.'],
                  ['dans', 'how far in the future', "Je commence dans cinq minutes. (d'ici un mois = by 1 month)"],
                  ['depuis', 'started in past, still true', "J'apprends le français depuis quatre ans."],
                  ['il y a', 'ago (completed past)', "J'ai commencé il y a quatre ans."],
                ].map(([w, m, ex], idx) => (
                  <tr key={w} className={idx % 2 === 0 ? 'bg-white' : 'bg-[#FFF8E6]'}>
                    <td className="p-1.5 border border-[#D8E8EE] font-bold text-[#0D2E92]">{w}</td>
                    <td className="p-1.5 border border-[#D8E8EE]">{m}</td>
                    <td className="p-1.5 border border-[#D8E8EE]">{ex}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            <CalloutBox accent="pool">
              <strong className="block mb-0.5">Zero-Preposition Time Words:</strong>
              <em>cette semaine · ce matin · ce soir · aujourd&apos;hui · demain · tous les jours · chaque jour · une fois par semaine</em>
            </CalloutBox>
            <CalloutBox accent="peach">
              <strong className="block mb-0.5">4 Sessions of 5 Minutes:</strong>
              <span className="text-[#B91C1C]">✗ quatre fois en cinq minutes</span> (= 5 min total)<br />
              <span className="text-[#0F6A4B] font-semibold">✓ quatre fois pendant cinq minutes</span> / <em>quatre séances de cinq minutes</em>
            </CalloutBox>
          </div>
        </div>
      </div>

      <SectionHeading>My Mistakes → Fixed</SectionHeading>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 bg-white/95 border border-[#B3D9E0] rounded-md px-3 py-1.5">
        <div>
          <MistakeFixLine wrong="écrire pour cinq minutes" right="écrire pendant cinq minutes" />
          <MistakeFixLine wrong="en mois" right="en un mois" />
        </div>
        <div>
          <MistakeFixLine wrong="capacité pour écrire" right="capacité à écrire" />
          <MistakeFixLine wrong="j'espère (i manage) a achieve" right="j'espère réussir à obtenir" />
        </div>
      </div>
    </PageFrame>
  );
};

export const Page7NounDeNoun: React.FC = () => {
  return (
    <PageFrame
      id="page-7"
      pageNumber={7}
      title="5 · NOUN + DE + NOUN & NOUN GENDER"
      subtitle="complément du nom (reverse English noun stacks) · contractions · gender & partitive articles"
      accent="mint"
      summaryText="Reverse English noun stacks with [Main Noun + de + Noun]. Learn le/la with every noun; vocabulaire is singular (du vocabulaire)."
    >
      <CalloutBox accent="mint">
        <strong>Memory Trick (Read Right-to-Left):</strong> English puts the describing noun first (<em>study session</em>). French puts the main noun first + <strong>de</strong> + describing noun: <strong>une séance d&apos;étude</strong>.
      </CalloutBox>

      <div className="grid grid-cols-1 md:grid-cols-[44mm_1fr] gap-2.5">
        <CueSidebar
          cues={[
            { label: '1. Which noun first?', text: "The main thing you're talking about." },
            { label: '2. Article after de?', text: 'Generic type = NO article. Specific = du/des/de la/de l’.' },
            { label: '3. Vowel rule?', text: "de + vowel → d'." },
            { label: '4. What agrees?', text: 'The FIRST (main) noun controls verb & adjective!' },
            { label: '5. de vs à vs en?', text: 'de = content/topic; à = purpose; en = material.' },
          ]}
        />

        <div className="space-y-2">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-xs sm:text-[8.3pt] bg-white/95">
              <thead>
                <tr className="bg-[#1E80A0] text-white font-display">
                  <th className="p-1.5 border border-white text-left w-28">Meaning</th>
                  <th className="p-1.5 border border-white text-left">2nd Noun Tells You</th>
                  <th className="p-1.5 border border-white text-left">Examples</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ['Type / Category', 'what kind of thing it is', "une salle de classe · une carte de crédit · une séance d'étude"],
                  ['Topic / Subject', 'what it is about', 'un livre de grammaire · une règle de grammaire · un cours de français'],
                  ['Content / Qty', 'what it holds', "un verre d'eau · une liste d'objectifs · un kilo de pommes"],
                  ["Owner (No 's!)", 'whose it is', 'la voiture de Marie · le cahier de mon ami (use ma voiture if me)'],
                  ['Origin / Time', 'where from / when', 'un vin de Bordeaux · le cours du soir · le journal du matin'],
                ].map(([m, t, ex], idx) => (
                  <tr key={m} className={idx % 2 === 0 ? 'bg-white' : 'bg-[#EFFAEF]'}>
                    <td className="p-1.5 border border-[#D8E8EE] font-semibold">{m}</td>
                    <td className="p-1.5 border border-[#D8E8EE]">{t}</td>
                    <td className="p-1.5 border border-[#D8E8EE]">{ex}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            <ColorPanel title="3 Rules for Noun + de + Noun" accent="ocean">
              <ul className="list-disc pl-4 space-y-0.5">
                <li><strong>A. Generic vs Specific:</strong> Generic type = NO article (<em>un cours de français</em>). Specific = article + contraction: <em>de+le → <strong>du</strong></em>, <em>de+les → <strong>des</strong></em>, <em>de la</em>, <em>de l&apos;</em> (<em>la photo de la famille</em>).</li>
                <li><strong>B. Vowel elision:</strong> <em>de → <strong>d&apos;</strong></em> before vowel/silent h (<em>liste d&apos;objectifs</em>).</li>
                <li><strong>C. Singular vs Plural:</strong> Generic label = singular (<em>salle de classe</em>). Holds several items = plural (<em>liste d&apos;objectifs</em>).</li>
                <li><strong>Agreement:</strong> Main noun rules! <em><strong>La liste</strong> d&apos;objectifs <strong>est longue</strong>.</em></li>
              </ul>
            </ColorPanel>
            <ColorPanel title="de vs à vs en" accent="saddle">
              <ul className="list-disc pl-4 space-y-1">
                <li><strong>Noun + de + Noun:</strong> content, topic, owner<br /><em>une tasse <strong>de</strong> café</em> (coffee inside it)</li>
                <li><strong>Noun + à + Noun:</strong> purpose / function<br /><em>une tasse <strong>à</strong> café</em> (made for coffee)<br /><em>brosse à dents · machine à laver</em></li>
                <li><strong>Noun + en + Noun:</strong> material<br /><em>une table <strong>en</strong> bois · un pull <strong>en</strong> laine</em></li>
              </ul>
            </ColorPanel>
          </div>
        </div>
      </div>

      <SectionHeading>Noun Gender, Possessives &amp; Partitive Articles (Pool Blue = Masc · Warm Peach = Fem)</SectionHeading>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
        <CalloutBox accent="pool">
          <strong className="block mb-0.5 text-[#0D2E92]">Masculine (le / un / mon / ce / du):</strong>
          <ul className="list-disc pl-4 space-y-0.5">
            <li>Languages: <strong>le français</strong> (mon français, lowercase)</li>
            <li>Diary nouns: <strong>le défi, le niveau, le diplôme, l&apos;objectif, le texte, le point faible, le vocabulaire</strong></li>
            <li>Partitive (&ldquo;some&rdquo;): <strong>du vocabulaire</strong> (never <span className="text-[#B91C1C]">les vocabulaires</span>!)</li>
          </ul>
        </CalloutBox>
        <CalloutBox accent="peach">
          <strong className="block mb-0.5 text-[#84572F]">Feminine (la / une / ma / cette / de la):</strong>
          <ul className="list-disc pl-4 space-y-0.5">
            <li>Endings <strong>-tion / -sion / -té</strong>: <strong>la production, la compréhension, la capacité</strong></li>
            <li>Diary nouns: <strong>la grammaire, la règle, la faute, l&apos;erreur, la séance, la liste, la semaine</strong></li>
            <li>Adjectives agree: <em>ma production écrit<strong>e</strong> et oral<strong>e</strong> · très mauvais<strong>e</strong></em></li>
          </ul>
        </CalloutBox>
      </div>

      <SectionHeading>My Mistakes → Fixed</SectionHeading>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 bg-white/95 border border-[#B3D9E0] rounded-md px-3 py-1.5">
        <div>
          <MistakeFixLine wrong="deux course session" right="deux séances d'étude" />
          <MistakeFixLine wrong="mon production · le grammaire" right="ma production · la grammaire" />
        </div>
        <div>
          <MistakeFixLine wrong="mon liste ma target" right="ma liste d'objectifs" />
          <MistakeFixLine wrong="j'apprend les vocabulaires" right="j'apprends du vocabulaire" />
        </div>
      </div>
    </PageFrame>
  );
};

export const Page8AdvancedPart1: React.FC = () => {
  return (
    <PageFrame
      id="page-8"
      pageNumber={8}
      title="6 · REFLEXIVE VERBS, ADVERBS IN -MENT & SUBJUNCTIVE"
      subtitle="everything behind « Je veux m'améliorer progressivement » and why you can't say « je veux il… »"
      accent="ocean"
      summaryText="Reflexive pronoun matches subject and sits before infinitive (Je veux m'améliorer). Different subject after vouloir = que + subjunctive."
    >
      <SectionHeading>Part A · Reflexive Verbs After Vouloir / Aller / Pouvoir / Devoir</SectionHeading>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
        <ColorPanel title="Formula &amp; Placement" accent="ocean">
          <div className="font-mono-code text-[8.2pt] bg-[#EFF8FA] px-2 py-1 rounded mb-1.5">
            Subject + vouloir (conj.) + <strong>pronoun</strong> + infinitive
          </div>
          <ul className="list-disc pl-4 space-y-0.5">
            <li>The pronoun <strong>matches the subject</strong> and sits <strong>right before the infinitive</strong>.</li>
            <li>Elision before vowel: <strong>me → m&apos; · te → t&apos; · se → s&apos;</strong>.</li>
            <li><strong>Negative:</strong> <em>Je <strong>ne</strong> veux <strong>pas</strong> m&apos;arrêter.</em> (<em>ne…pas</em> wraps 1st verb).</li>
            <li><strong>s&apos;améliorer</strong> (get better) vs <strong>améliorer + COD</strong> (<em>améliorer mon français</em>).</li>
          </ul>
        </ColorPanel>

        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-xs sm:text-[8.1pt] bg-white/95">
            <thead>
              <tr className="bg-[#1E80A0] text-white font-display">
                <th className="p-1.5 border border-white text-left">Subject</th>
                <th className="p-1.5 border border-white text-left">With Vouloir / Aller</th>
                <th className="p-1.5 border border-white text-left">Avoid</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="p-1.5 border border-[#D8E8EE] font-semibold">je</td>
                <td className="p-1.5 border border-[#D8E8EE]">Je veux <strong>m&apos;</strong>améliorer. / Je vais <strong>me</strong> forcer.</td>
                <td className="p-1.5 border border-[#D8E8EE] text-[#B91C1C]">✗ Je veux me améliorer</td>
              </tr>
              <tr className="bg-[#EFF8FA]">
                <td className="p-1.5 border border-[#D8E8EE] font-semibold">tu</td>
                <td className="p-1.5 border border-[#D8E8EE]">Tu veux <strong>t&apos;</strong>améliorer. / Tu dois <strong>te</strong> reposer.</td>
                <td className="p-1.5 border border-[#D8E8EE] text-[#B91C1C]">✗ Je veux s&apos;améliorer</td>
              </tr>
              <tr>
                <td className="p-1.5 border border-[#D8E8EE] font-semibold">il / elle</td>
                <td className="p-1.5 border border-[#D8E8EE]">Il veut <strong>s&apos;</strong>améliorer. / Elle va <strong>s&apos;</strong>entraîner.</td>
                <td className="p-1.5 border border-[#D8E8EE] text-[#B91C1C]">✗ Je me veux améliorer</td>
              </tr>
              <tr className="bg-[#EFF8FA]">
                <td className="p-1.5 border border-[#D8E8EE] font-semibold">nous / vous</td>
                <td className="p-1.5 border border-[#D8E8EE]">Nous voulons <strong>nous</strong> améliorer. / Vous voulez <strong>vous</strong>…</td>
                <td className="p-1.5 border border-[#D8E8EE] text-[#B91C1C]">✗ Je veux améliorer moi</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <SectionHeading>Part B · Adverbs in -ment (How an Action Is Done)</SectionHeading>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
        <ColorPanel title="1. Consonant → Fem + -ment" accent="sun">
          <ul className="list-disc pl-4 space-y-0.5">
            <li>progressif → progressive → <strong>progressivement</strong></li>
            <li>lent → lente → <strong>lentement</strong></li>
            <li>doux → douce → <strong>doucement</strong></li>
            <li>sérieux → sérieuse → <strong>sérieusement</strong></li>
            <li>complet → complète → <strong>complètement</strong></li>
          </ul>
        </ColorPanel>
        <ColorPanel title="2. Vowel → Masc + -ment" accent="turquoise">
          <ul className="list-disc pl-4 space-y-0.5">
            <li>vrai → <strong>vraiment</strong> (really)</li>
            <li>poli → <strong>poliment</strong> (politely)</li>
            <li>rapide → <strong>rapidement</strong> (quickly)</li>
            <li>facile → <strong>facilement</strong> (easily)</li>
            <li>simple → <strong>simplement</strong> (simply)</li>
          </ul>
        </ColorPanel>
        <ColorPanel title="3. -ent / -ant &amp; Irregulars" accent="azure">
          <ul className="list-disc pl-4 space-y-0.5">
            <li><strong>-ent → -emment:</strong> évident → <strong>évidemment</strong>, récent → <strong>récemment</strong></li>
            <li><strong>-ant → -amment:</strong> courant → <strong>couramment</strong></li>
            <li><strong>Irregular:</strong> bon → <strong>bien</strong> · mauvais → <strong>mal</strong> · meilleur → <strong>mieux</strong> (<em>Je parle mieux</em>)</li>
          </ul>
        </ColorPanel>
      </div>

      <SectionHeading>Part C · Why You Can&apos;t Say « je veux il… » (Subjunctive!)</SectionHeading>
      <CalloutBox accent="peach">
        English allows <em>&ldquo;I want him to come / I want it to get better&rdquo;</em>. French does <strong>NOT</strong>! When the subject changes after <em>vouloir / il faut / souhaiter / préférer / pour que / avant que</em>, use <strong>que + new subject + subjunctive</strong>.
      </CalloutBox>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-xs sm:text-[8.1pt] bg-white/95">
            <thead>
              <tr className="bg-[#0D2E92] text-white font-display">
                <th className="p-1.5 border border-white text-left">Situation</th>
                <th className="p-1.5 border border-white text-left">Structure</th>
                <th className="p-1.5 border border-white text-left">Example</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="p-1.5 border border-[#D8E8EE] font-semibold">Same subject</td>
                <td className="p-1.5 border border-[#D8E8EE]">vouloir + infinitive</td>
                <td className="p-1.5 border border-[#D8E8EE]">Je veux <strong>m&apos;améliorer</strong>. <span className="text-[#B91C1C]">(✗ que je…)</span></td>
              </tr>
              <tr className="bg-[#EFF8FA]">
                <td className="p-1.5 border border-[#D8E8EE] font-semibold">Different subject</td>
                <td className="p-1.5 border border-[#D8E8EE]">vouloir + <strong>que</strong> + subj.</td>
                <td className="p-1.5 border border-[#D8E8EE]">Je veux <strong>que ma production s&apos;améliore</strong>.</td>
              </tr>
              <tr>
                <td className="p-1.5 border border-[#D8E8EE] font-semibold">Different subject</td>
                <td className="p-1.5 border border-[#D8E8EE]">vouloir + <strong>que</strong> + subj.</td>
                <td className="p-1.5 border border-[#D8E8EE]">Je veux <strong>que mon prof corrige</strong> mes textes.</td>
              </tr>
              <tr className="bg-[#FFF8E6]">
                <td className="p-1.5 border border-[#D8E8EE] font-semibold">WARNING</td>
                <td className="p-1.5 border border-[#D8E8EE]">espérer / penser que</td>
                <td className="p-1.5 border border-[#D8E8EE]">J&apos;espère <strong>que tu réussiras</strong>. <em>(Indicative, NOT subj.!)</em></td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-xs sm:text-[8.1pt] bg-white/95">
            <thead>
              <tr className="bg-[#1E80A0] text-white font-display">
                <th className="p-1.5 border border-white text-left">Subjunctive</th>
                <th className="p-1.5 border border-white text-left">parler (ils parlent)</th>
                <th className="p-1.5 border border-white text-left">finir (ils finissent)</th>
                <th className="p-1.5 border border-white text-left">4 Key Irregulars</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="p-1.5 border border-[#D8E8EE] font-semibold">que je / qu&apos;il</td>
                <td className="p-1.5 border border-[#D8E8EE]">parl<strong>e</strong></td>
                <td className="p-1.5 border border-[#D8E8EE]">finiss<strong>e</strong></td>
                <td className="p-1.5 border border-[#D8E8EE]">être → <strong>sois / soit</strong></td>
              </tr>
              <tr className="bg-[#EFF8FA]">
                <td className="p-1.5 border border-[#D8E8EE] font-semibold">que tu</td>
                <td className="p-1.5 border border-[#D8E8EE]">parl<strong>es</strong></td>
                <td className="p-1.5 border border-[#D8E8EE]">finiss<strong>es</strong></td>
                <td className="p-1.5 border border-[#D8E8EE]">avoir → <strong>aie / ait</strong></td>
              </tr>
              <tr>
                <td className="p-1.5 border border-[#D8E8EE] font-semibold">que nous</td>
                <td className="p-1.5 border border-[#D8E8EE]">parl<strong>ions</strong></td>
                <td className="p-1.5 border border-[#D8E8EE]">finiss<strong>ions</strong></td>
                <td className="p-1.5 border border-[#D8E8EE]">aller → <strong>aille / aille</strong></td>
              </tr>
              <tr className="bg-[#EFF8FA]">
                <td className="p-1.5 border border-[#D8E8EE] font-semibold">que vous / qu&apos;ils</td>
                <td className="p-1.5 border border-[#D8E8EE]">parl<strong>iez</strong> / parl<strong>ent</strong></td>
                <td className="p-1.5 border border-[#D8E8EE]">finiss<strong>iez</strong> / finiss<strong>ent</strong></td>
                <td className="p-1.5 border border-[#D8E8EE]">faire → <strong>fasse / fasse</strong></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </PageFrame>
  );
};
