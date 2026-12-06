import React from 'react';
import { VERB_MATRIX } from '../../data/grammarData';
import {
  CalloutBox,
  ColorPanel,
  CueSidebar,
  MistakeFixLine,
  PageFrame,
  SectionHeading,
} from '../SheetPrimitives';

export const Page3SentenceSkeleton: React.FC = () => {
  return (
    <PageFrame
      id="page-3"
      pageNumber={3}
      title="1 · THE SENTENCE SKELETON & LINKING WORDS"
      subtitle="subject · conjugated verb · objects (COD/COI) · time, duration, purpose, manner"
      accent="sun"
      summaryText="Time + comma → Subject → Conjugated Verb → Object → Duration / Purpose. Never leave car or parce que as a standalone sentence."
    >
      <CalloutBox accent="sun">
        <strong>Master Formula:</strong>{' '}
        <span className="font-mono-code">
          [TIME,] + SUBJECT + <strong>CONJUGATED VERB</strong> + OBJECT (COD / COI) + [DURATION / PURPOSE / MANNER]
        </span>
      </CalloutBox>

      <div className="grid grid-cols-2 sm:grid-cols-5 rounded-md overflow-hidden border-[1.5px] border-[#0D2E92] text-center text-xs sm:text-[8.5pt]">
        {[
          { label: 'TIME', head: 'bg-[#0684E5] text-white', body: 'bg-[#EFF8FA]', text: "Aujourd'hui," },
          { label: 'SUBJECT', head: 'bg-[#F1A805] text-[#162436]', body: 'bg-[#FFF8E6]', text: "j'" },
          { label: 'VERB', head: 'bg-[#1E80A0] text-white', body: 'bg-[#EAF5F8]', text: 'écris' },
          { label: 'OBJECT (COD)', head: 'bg-[#4ABBBD] text-white', body: 'bg-[#EFFAEF]', text: 'un texte' },
          { label: 'EXTRA INFO', head: 'bg-[#84572F] text-white', body: 'bg-[#FFF5E8]', text: 'pendant 5 min pour progresser.' },
        ].map((slot) => (
          <div key={slot.label} className="border-r border-[#D8E8EE] last:border-r-0">
            <div className={`${slot.head} py-1 px-1.5 font-display font-bold text-[8pt]`}>{slot.label}</div>
            <div className={`${slot.body} py-1.5 px-1.5 font-bold`}>{slot.text}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-[44mm_1fr] gap-2.5">
        <CueSidebar
          cues={[
            { label: '1. What goes first?', text: 'Time expression + comma, with NO preposition.' },
            { label: '2. Where is the verb?', text: 'Right after the subject. Always conjugated!' },
            { label: '3. Can car / parce que stand alone?', text: 'No. Attach to the previous sentence with a comma.' },
            { label: '4. Punctuation space?', text: 'Put a space before ! ? : ; in French.' },
            { label: '5. Languages?', text: 'No capital letter + masculine: le français.' },
          ]}
        />

        <div className="space-y-2.5">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-xs sm:text-[8.5pt] bg-white/95">
              <thead>
                <tr className="bg-[#1E80A0] text-white font-display">
                  <th className="p-1.5 border border-white text-left w-22">Piece</th>
                  <th className="p-1.5 border border-white text-left w-28">Question</th>
                  <th className="p-1.5 border border-white text-left">Diary Examples</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ['Time', 'Quand ?', "Aujourd'hui, · Cette semaine, · Demain, · Ce soir, · Tous les jours,"],
                  ['Subject', 'Qui ?', "je (j') · tu · il / elle / on · nous · vous · ils / elles"],
                  ['Verb', 'Quelle action ?', "j'écris · je cherche · je vais améliorer (always conjugated!)"],
                  ['COD', 'quoi ? / qui ?', 'un texte · les règles · mes points faibles (no preposition)'],
                  ['COI', 'à qui / de quoi ?', 'à mon examen · à mon professeur · de mon projet'],
                  ['Duration', 'Combien de temps ?', 'pendant cinq minutes · depuis quatre ans'],
                  ['Purpose', 'Pourquoi ?', 'pour progresser · pour corriger mes erreurs (pour + infinitive)'],
                  ['Manner', 'Comment ?', 'avec des mots simples · progressivement · en lisant'],
                ].map(([piece, q, ex], idx) => (
                  <tr key={piece} className={idx % 2 === 0 ? 'bg-white' : 'bg-[#FFF8E6]'}>
                    <td className="p-1.5 border border-[#D8E8EE] font-semibold">{piece}</td>
                    <td className="p-1.5 border border-[#D8E8EE] text-[#1E80A0] font-medium">{q}</td>
                    <td className="p-1.5 border border-[#D8E8EE]">{ex}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            <ColorPanel title="Rules I Must Remember" accent="ocean">
              <ul className="list-disc pl-4 space-y-1">
                <li><strong>Time first + comma</strong>, NO preposition: <em>Cette semaine, je…</em></li>
                <li><strong>Two verbs in a row:</strong> 1st conjugated + 2nd infinitive: <em>Je veux écrire.</em></li>
                <li><strong>Elision:</strong> <em>je → j&apos;</em> before a vowel or silent h: <em>j&apos;ai, j&apos;écris, j&apos;espère</em>.</li>
                <li><strong>Car / parce que</strong> join two clauses—never leave them as fragments.</li>
              </ul>
            </ColorPanel>
            <ColorPanel title="Linking Words Toolkit" accent="turquoise">
              <ul className="list-disc pl-4 space-y-1">
                <li><strong>Order:</strong> d&apos;abord · ensuite · puis · enfin · dans un premier / deuxième temps</li>
                <li><strong>Reason:</strong> car · parce que · comme</li>
                <li><strong>Contrast:</strong> mais · pourtant · cependant</li>
                <li><strong>Result:</strong> donc · alors · c&apos;est pourquoi</li>
                <li><strong>Add:</strong> aussi · de plus · et</li>
              </ul>
            </ColorPanel>
          </div>
        </div>
      </div>

      <SectionHeading>My Mistakes → Fixed</SectionHeading>
      <div className="bg-white/95 border border-[#B3D9E0] rounded-md px-3 py-1.5">
        <MistakeFixLine wrong="Je me challenge moi pour écrire…" right="Je me lance le défi d'écrire…" note="one reflexive pronoun (me), never add moi" />
        <MistakeFixLine wrong="Dans cette semaine, j'apprend…" right="Cette semaine, j'apprends…" note="time expressions take no preposition" />
        <MistakeFixLine wrong="Parce que j'ai un target." right="…car mon objectif est de…" note="attach car / parce que to the main sentence" />
      </div>

      <CalloutBox accent="cookie">
        <strong>Reusable Sentence Template (copy 10×):</strong>{' '}
        <span className="font-mono-code">Aujourd&apos;hui, je ________ (verbe) ________ (COD/COI) pendant ________ pour ________ (infinitif).</span>
      </CalloutBox>
    </PageFrame>
  );
};

export const Page4Verbs: React.FC = () => {
  return (
    <PageFrame
      id="page-4"
      pageNumber={4}
      title="2 · VERBS: CONJUGATE AFTER EVERY SUBJECT"
      subtitle="present tense · the je-ending cheat code · two verbs in a row · near future (aller + infinitive)"
      accent="turquoise"
      summaryText="Check every je-verb ending: -e (-er verbs), -s (écrire, apprendre, comprendre), -x (vouloir, pouvoir). Second verb stays infinitive!"
    >
      <CalloutBox accent="pool">
        <strong>Golden Rule:</strong> Never leave a raw infinitive after a subject (<span className="text-[#B91C1C]">✗ j&apos;écrir / je chercher</span>). After <strong>je</strong>: <strong>-e</strong> (-er verbs) · <strong>-s</strong> (écrire, lire, dire, apprendre, comprendre, connaître, savoir) · <strong>-x</strong> (vouloir, pouvoir).
      </CalloutBox>

      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-xs sm:text-[8.1pt] bg-white/95">
          <thead>
            <tr className="bg-[#1E80A0] text-white font-display">
              <th className="p-1 border border-white text-left">Verb (Infinitive)</th>
              <th className="p-1 border border-white text-left bg-[#F1A805] text-[#162436]">je (CHECK!)</th>
              <th className="p-1 border border-white text-left">tu</th>
              <th className="p-1 border border-white text-left">il / elle</th>
              <th className="p-1 border border-white text-left">nous</th>
              <th className="p-1 border border-white text-left">vous</th>
              <th className="p-1 border border-white text-left">ils / elles</th>
            </tr>
          </thead>
          <tbody>
            {VERB_MATRIX.map((v, idx) => (
              <tr key={v.verb} className={idx % 2 === 0 ? 'bg-white' : 'bg-[#EFF8FA]'}>
                <td className="p-1 border border-[#D8E8EE]">
                  <strong>{v.verb}</strong> <span className="text-[#4A5B6E] text-[7.5pt]">({v.meaning})</span>
                </td>
                <td className="p-1 border border-[#D8E8EE] bg-[#FFF8E6] font-bold text-[#0D2E92]">{v.je}</td>
                <td className="p-1 border border-[#D8E8EE]">{v.tu}</td>
                <td className="p-1 border border-[#D8E8EE]">{v.il}</td>
                <td className="p-1 border border-[#D8E8EE]">{v.nous}</td>
                <td className="p-1 border border-[#D8E8EE]">{v.vous}</td>
                <td className="p-1 border border-[#D8E8EE]">{v.ils}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-[44mm_1fr] gap-2.5">
        <CueSidebar
          cues={[
            { label: '1. Two verbs together?', text: '1st conjugated, 2nd stays in the infinitive.' },
            { label: '2. Near future?', text: 'Conjugate aller + infinitive (je vais écrire).' },
            { label: '3. Dire vs Parler?', text: 'dire = say something; parler = speak. "direr" does not exist.' },
            { label: '4. L1 Trap (Indo/Eng)?', text: 'Indonesian verbs stay fixed; French endings carry the subject.' },
          ]}
        />

        <div className="space-y-2">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            <ColorPanel title="Two Verbs in a Row" accent="azure">
              <p className="font-semibold mb-1">1st verb conjugated + 2nd verb infinitive:</p>
              <ul className="list-disc pl-4 space-y-0.5">
                <li><em>Je veux <strong>écrire</strong>.</em> (not <span className="text-[#B91C1C]">écrite</span>)</li>
                <li><em>Je peux <strong>comprendre</strong>.</em></li>
                <li><em>Je dois <strong>réviser</strong>.</em></li>
                <li><em>J&apos;espère <strong>réussir</strong>.</em></li>
                <li><em>J&apos;aime <strong>lire</strong>.</em></li>
              </ul>
            </ColorPanel>
            <ColorPanel title="Near Future (aller + infinitive)" accent="ocean">
              <p className="font-semibold mb-1">Conjugate aller + keep action verb as is:</p>
              <ul className="list-disc pl-4 space-y-0.5">
                <li><em>Je <strong>vais améliorer</strong> mon français.</em></li>
                <li><em>Tu <strong>vas écrire</strong> cinq minutes.</em></li>
                <li><em>Nous <strong>allons parler</strong> français.</em></li>
                <li><em>Je <strong>vais me forcer</strong> à écrire.</em></li>
              </ul>
            </ColorPanel>
          </div>

          <ColorPanel title="Traps &amp; Spelling Shifts" accent="sun">
            <ul className="list-disc pl-4 space-y-0.5">
              <li><strong>Dire ≠ parler:</strong> <em>Je dis bonjour</em> (say) vs <em>Je parle français</em> (speak). <strong>&ldquo;direr&rdquo; does not exist.</strong></li>
              <li><strong>Accent shifts:</strong> <em>j&apos;espère, tu espères, ils espèrent</em> ↔ <em>nous espérons, vous espérez</em>.</li>
              <li><strong>-ger / -cer verbs:</strong> keep the soft sound before <em>-ons</em>: <em>nous corrigeons, nous commençons</em>.</li>
              <li><strong>Why this happens:</strong> In Indonesian, verbs never change (<em>saya menulis, dia menulis</em>). Train your eye to scan every <em>je</em> verb ending!</li>
            </ul>
          </ColorPanel>
        </div>
      </div>

      <SectionHeading>My Mistakes → Fixed</SectionHeading>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 bg-white/95 border border-[#B3D9E0] rounded-md px-3 py-1.5">
        <div>
          <MistakeFixLine wrong="j'ecrir quelque chose" right="j'écris quelque chose" />
          <MistakeFixLine wrong="j'apprend · je comprend" right="j'apprends · je comprends" />
        </div>
        <div>
          <MistakeFixLine wrong="je chercher" right="je cherche" />
          <MistakeFixLine wrong="je veux écrite" right="je veux écrire" />
        </div>
      </div>
    </PageFrame>
  );
};

export const Page5CodCoi: React.FC = () => {
  return (
    <PageFrame
      id="page-5"
      pageNumber={5}
      title="3 · COD vs COI: DOES THE VERB NEED A PREPOSITION?"
      subtitle="direct object (COD) · indirect object (COI) · why chercher & attendre take NO preposition"
      accent="cobalt"
      summaryText="No preposition = COD (chercher, attendre, écouter, regarder, demander). à/de = COI (penser à, répondre à, parler de, avoir besoin de)."
    >
      <CalloutBox accent="pool">
        <strong>One-Line Rule:</strong> <strong>COD</strong> = verb + object (NO preposition between them). <strong>COI</strong> = verb + <strong>à / de</strong> + object. Learn each verb <em>with</em> its preposition—or without one—as a single chunk.
      </CalloutBox>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        <ColorPanel title="COD · Complément d'Objet Direct" accent="ocean">
          <p className="mb-1"><strong>Test:</strong> Verb + <strong>quoi ? / qui ?</strong> (no <em>à / de / pour</em>)</p>
          <ul className="list-disc pl-4 space-y-0.5 mb-1.5">
            <li><em>J&apos;écris <u>un texte</u>.</em> (J&apos;écris quoi ?)</li>
            <li><em>Je cherche <u>les règles</u>.</em> (Je cherche quoi ?)</li>
            <li><em>Je regarde <u>ma sœur</u>.</em> (Je regarde qui ?)</li>
            <li><em>J&apos;apprends <u>du vocabulaire</u>.</em> (<em>du</em> = partitive article, still COD!)</li>
          </ul>
          <p><strong>Pronouns:</strong> <span className="font-mono-code">le · la · l&apos; · les</span> → <em>Je les cherche.</em></p>
        </ColorPanel>

        <ColorPanel title="COI · Complément d'Objet Indirect" accent="azure">
          <p className="mb-1"><strong>Test:</strong> Verb + <strong>à qui ? / à quoi ? / de qui ? / de quoi ?</strong></p>
          <ul className="list-disc pl-4 space-y-0.5 mb-1.5">
            <li><em>Je pense <u>à mon examen</u>.</em> (à quoi ?)</li>
            <li><em>Je parle <u>à mon professeur</u>.</em> (à qui ?)</li>
            <li><em>Il parle <u>de son voyage</u>.</em> (de quoi ?)</li>
            <li><em>J&apos;ai besoin <u>de temps</u>.</em> (de quoi ?)</li>
          </ul>
          <p><strong>Pronouns:</strong> <span className="font-mono-code">lui/leur</span> (person) · <span className="font-mono-code">y</span> (à+thing) · <span className="font-mono-code">en</span> (de+thing)</p>
        </ColorPanel>
      </div>

      <SectionHeading>Why Chercher &amp; Attendre Take NO Preposition (English Traps!)</SectionHeading>
      <CalloutBox accent="sun">
        English needs an extra word after these verbs (<em>look <strong>for</strong>, wait <strong>for</strong>, listen <strong>to</strong>, look <strong>at</strong></em>). French packs that meaning <strong>inside the verb itself</strong>. Adding <em>pour</em> in French would be like saying &ldquo;wait for for the bus&rdquo; in English! (Articles like <em>le, la, mes, du</em> are NOT prepositions—they stay!)
      </CalloutBox>

      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-xs sm:text-[8.3pt] bg-white/95">
          <thead>
            <tr>
              <th className="p-1.5 border border-white text-left bg-[#1E80A0] text-white font-display">COD Verbs (NO Preposition!)</th>
              <th className="p-1.5 border border-white text-left bg-[#1E80A0] text-white font-display">Example</th>
              <th className="p-1.5 border border-white text-left bg-[#0684E5] text-white font-display">COI Verbs (à / de Required)</th>
              <th className="p-1.5 border border-white text-left bg-[#0684E5] text-white font-display">Example</th>
            </tr>
          </thead>
          <tbody>
            {[
              ['chercher = look for', 'Je cherche mes clés.', 'répondre à = answer', 'Elle répond à la question.'],
              ['attendre = wait for', "J'attends le bus.", 'penser à = think about', 'Je pense à mon examen.'],
              ['écouter = listen to', "J'écoute la radio.", 'téléphoner à = call', 'Je téléphone à ma mère.'],
              ['regarder = look at', 'Je regarde le film.', 'parler à / de = talk to / about', 'Je parle de mon projet.'],
              ['demander = ask for', 'Je demande un conseil.', 'avoir besoin de = need', "J'ai besoin de temps."],
            ].map(([codV, codEx, coiV, coiEx], idx) => (
              <tr key={codV} className={idx % 2 === 0 ? 'bg-white' : 'bg-[#EFF8FA]'}>
                <td className="p-1.5 border border-[#D8E8EE] font-semibold">{codV}</td>
                <td className="p-1.5 border border-[#D8E8EE]">{codEx}</td>
                <td className="p-1.5 border border-[#D8E8EE] font-semibold">{coiV}</td>
                <td className="p-1.5 border border-[#D8E8EE]">{coiEx}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-[44mm_1fr] gap-2.5">
        <CueSidebar
          title="3 Quick Tests"
          cues={[
            { label: '1. Preposition test', text: 'à/de between verb & object → COI. None (or le/du) → COD.' },
            { label: '2. Deletion test', text: 'Delete it: sentence still makes sense? → Circumstantial extra info (duration), NOT COI!' },
            { label: '3. Pronoun test', text: 'le/la/les = COD. lui/leur/y/en = COI.' },
          ]}
        />

        <div className="space-y-2">
          <CalloutBox accent="mint">
            <strong>Both COD + COI in One Sentence:</strong> Je donne <strong>un livre</strong> (COD) <strong>à Marie</strong> (COI). · J&apos;écris <strong>une lettre</strong> (COD) <strong>à mon ami</strong> (COI). · Je demande <strong>un conseil</strong> (COD) <strong>à mon professeur</strong> (COI).
          </CalloutBox>

          <ColorPanel title="Traps &amp; My Mistakes → Fixed" accent="saddle">
            <ul className="list-disc pl-4 space-y-0.5 mb-1">
              <li><strong>Partitive trap:</strong> <em>du / de la / des</em> = &ldquo;some&rdquo; (article), NOT the preposition <em>de</em>. <em>J&apos;apprends du vocabulaire</em> = COD!</li>
              <li><strong>Two different verbs:</strong> <em>chercher un livre</em> (look for = COD) vs <em>chercher à comprendre</em> (try to + inf.). <em>attendre</em> (wait for = COD) vs <em>s&apos;attendre à</em> (expect = COI).</li>
            </ul>
            <MistakeFixLine wrong="je cherche pour les règles" right="je cherche les règles" />
            <MistakeFixLine wrong="j'attends pour le bus" right="j'attends le bus" note="pendant 10 min after COD is duration" />
          </ColorPanel>
        </div>
      </div>
    </PageFrame>
  );
};
