import React from 'react';
import { BeachColorKey } from '../types/grammar';

const ACCENT_MAP: Record<BeachColorKey, { bg: string; text: string; tint: string; border: string }> = {
  ocean: { bg: 'bg-[#1E80A0]', text: 'text-white', tint: 'bg-[#EAF5F8]', border: 'border-[#1E80A0]' },
  azure: { bg: 'bg-[#0684E5]', text: 'text-white', tint: 'bg-[#EEF6FD]', border: 'border-[#0684E5]' },
  cobalt: { bg: 'bg-[#0D2E92]', text: 'text-white', tint: 'bg-[#EDF1FA]', border: 'border-[#0D2E92]' },
  turquoise: { bg: 'bg-[#4ABBBD]', text: 'text-white', tint: 'bg-[#EDF9F9]', border: 'border-[#4ABBBD]' },
  pool: { bg: 'bg-[#B3D9E0]', text: 'text-[#162436]', tint: 'bg-[#EFF8FA]', border: 'border-[#B3D9E0]' },
  mint: { bg: 'bg-[#C0ECB8]', text: 'text-[#162436]', tint: 'bg-[#EFFAEF]', border: 'border-[#92ADA4]' },
  sage: { bg: 'bg-[#92ADA4]', text: 'text-white', tint: 'bg-[#F1F6F4]', border: 'border-[#92ADA4]' },
  sun: { bg: 'bg-[#F1A805]', text: 'text-[#162436]', tint: 'bg-[#FFF8E6]', border: 'border-[#F1A805]' },
  butter: { bg: 'bg-[#F2D6A1]', text: 'text-[#162436]', tint: 'bg-[#FFFBF0]', border: 'border-[#F1A805]' },
  peach: { bg: 'bg-[#FFE4B9]', text: 'text-[#162436]', tint: 'bg-[#FFF7EB]', border: 'border-[#84572F]' },
  cookie: { bg: 'bg-[#EDD5C0]', text: 'text-[#162436]', tint: 'bg-[#FAF3EC]', border: 'border-[#84572F]' },
  saddle: { bg: 'bg-[#84572F]', text: 'text-white', tint: 'bg-[#FAF3EC]', border: 'border-[#84572F]' },
};

interface PageFrameProps {
  id: string;
  pageNumber: number;
  totalPages?: number;
  title: string;
  subtitle: string;
  accent: BeachColorKey;
  summaryText: string;
  children: React.ReactNode;
}

export const PageFrame: React.FC<PageFrameProps> = ({
  id,
  pageNumber,
  totalPages = 22,
  title,
  subtitle,
  accent,
  summaryText,
  children,
}) => {
  const palette = ACCENT_MAP[accent];
  return (
    <article
      id={id}
      data-testid={`workbook-page-${pageNumber}`}
      className="a4-sheet sheet-paper p-4 sm:p-[10mm] rounded-sm scroll-mt-24 min-w-0 overflow-x-hidden"
    >
      <div className="flex-1 min-w-0 w-full">
        <div className={`${palette.bg} ${palette.text} px-4 py-2.5 rounded-md mb-3 flex flex-wrap items-end justify-between gap-2`}>
          <div className="min-w-0">
            <h2 className="font-display text-lg sm:text-[15.5pt] font-bold leading-tight tracking-tight text-balance">
              {title}
            </h2>
            <p className="text-xs sm:text-[8.8pt] opacity-90 mt-0.5">{subtitle}</p>
          </div>
          <span className="font-mono-code text-xs font-semibold opacity-95 whitespace-nowrap">
            PAGE {pageNumber} / {totalPages}
          </span>
        </div>

        <div className="space-y-2.5 min-w-0">{children}</div>
      </div>

      <footer className="mt-3 px-3 py-2 rounded-md border-[1.5px] border-[#1E80A0] bg-[#EAF5F8] flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs sm:text-[8.6pt]">
        <strong className="font-display uppercase tracking-wider text-[8pt] text-[#0D2E92] shrink-0">
          Summary
        </strong>
        <span className="text-[#162436]">{summaryText}</span>
      </footer>
    </article>
  );
};

export const SectionHeading: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <h3 className="font-display text-sm sm:text-[10.5pt] font-bold text-[#0D2E92] border-b-2 border-[#B3D9E0] pb-0.5 pt-1">
    {children}
  </h3>
);

export const CalloutBox: React.FC<{
  accent?: BeachColorKey;
  children: React.ReactNode;
  className?: string;
}> = ({ accent = 'pool', children, className = '' }) => {
  const palette = ACCENT_MAP[accent];
  return (
    <div className={`px-3 py-2 rounded-md border-[1.5px] ${palette.tint} ${palette.border} text-xs sm:text-[8.9pt] leading-relaxed ${className}`}>
      {children}
    </div>
  );
};

export const ColorPanel: React.FC<{
  title: string;
  accent: BeachColorKey;
  children: React.ReactNode;
}> = ({ title, accent, children }) => {
  const palette = ACCENT_MAP[accent];
  return (
    <div className="border border-[#B3D9E0] rounded-md overflow-hidden bg-white/95 flex flex-col">
      <div className={`${palette.bg} ${palette.text} px-3 py-1.5 font-display font-bold text-xs sm:text-[8.8pt]`}>
        {title}
      </div>
      <div className="p-2.5 text-xs sm:text-[8.5pt] leading-relaxed flex-1">{children}</div>
    </div>
  );
};

export const CueSidebar: React.FC<{
  title?: string;
  cues: { label: string; text: string }[];
}> = ({ title = 'Cornell Cues', cues }) => (
  <aside className="bg-[#EFF8FA] border border-[#B3D9E0] rounded-md p-2.5 text-xs sm:text-[8.2pt]">
    <h4 className="font-display font-bold text-[8.3pt] uppercase tracking-wider text-[#0D2E92] border-b border-[#B3D9E0] pb-1 mb-2">
      {title}
    </h4>
    <div className="space-y-2">
      {cues.map((c) => (
        <div key={c.label}>
          <strong className="block text-[#1E80A0] font-semibold">{c.label}</strong>
          <span className="text-[#162436]">{c.text}</span>
        </div>
      ))}
    </div>
  </aside>
);

export const MistakeFixLine: React.FC<{ wrong: string; right: string; note?: string }> = ({
  wrong,
  right,
  note,
}) => (
  <div className="text-xs sm:text-[8.4pt] leading-snug py-1 border-b border-dashed border-[#CBE2E8] last:border-b-0">
    <span className="text-[#B91C1C] font-medium">✗ {wrong}</span>
    <span className="mx-1.5 text-[#4A5B6E]">→</span>
    <span className="text-[#0F6A4B] font-semibold">✓ {right}</span>
    {note && <span className="text-[#4A5B6E] ml-1.5">({note})</span>}
  </div>
);
