import React from 'react';
import { WORKBOOK_META, WORKBOOK_PAGES } from '../data/grammarData';

interface WorkspaceToolbarProps {
  reviewCompleted: number;
  reviewTotal: number;
  searchQuery: string;
  onSearchChange: (value: string) => void;
  matchedCount: number;
  totalDiaryCount: number;
  onDownloadHtml: () => void;
}

export const WorkspaceToolbar: React.FC<WorkspaceToolbarProps> = ({
  reviewCompleted,
  reviewTotal,
  searchQuery,
  onSearchChange,
  matchedCount,
  totalDiaryCount,
  onDownloadHtml,
}) => {
  const hasQuery = searchQuery.trim().length > 0;

  return (
    <section
      aria-label="Workbook tools and page index"
      className="no-print bg-[#F7FCFD] border-b border-[#B3D9E0]"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 py-3 space-y-2.5">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-2.5">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs sm:text-sm text-[#3A4D60]">
            <span className="font-semibold text-[#0D2E92] whitespace-nowrap">{WORKBOOK_META.dateWritten}</span>
            <span aria-hidden="true">·</span>
            <span className="whitespace-nowrap">made by fira, for fira</span>
            <span aria-hidden="true">·</span>
            <span className="whitespace-nowrap">DELF B1 → B2</span>
            <span aria-hidden="true">·</span>
            <span className="whitespace-nowrap">22+ A4 Pages</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono-code font-semibold text-[#1E80A0] whitespace-nowrap">
              Review: {reviewCompleted}/{reviewTotal}
            </span>
          </div>

          <div className="flex flex-wrap sm:flex-nowrap items-center gap-2 shrink-0">
            <div className="relative flex items-center flex-1 sm:flex-initial min-w-[200px]">
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Search diary archive (e.g. chercher, vidéo)..."
                aria-label="Search diary repository"
                className="w-full sm:w-64 px-3 py-1.5 text-xs sm:text-sm bg-white border border-[#92ADA4] rounded-md text-[#162436] placeholder:text-[#68808E] focus:outline-none focus:border-[#0684E5]"
              />
              {hasQuery && (
                <button
                  type="button"
                  onClick={() => onSearchChange('')}
                  className="ml-1.5 px-2 py-1 text-xs font-medium text-[#4A5B6E] hover:text-[#0D2E92] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Clear
                </button>
              )}
            </div>

            {hasQuery && (
              <a
                href="#page-2"
                className="text-xs font-semibold text-[#0684E5] hover:underline whitespace-nowrap shrink-0"
              >
                {matchedCount}/{totalDiaryCount} in Repo →
              </a>
            )}

            <button
              type="button"
              onClick={onDownloadHtml}
              className="px-3 py-1.5 text-xs sm:text-sm font-semibold text-[#0D2E92] bg-[#FFE4B9] hover:bg-[#F2D6A1] border border-[#84572F]/40 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Download .html
            </button>

            <a
              href="/mon-carnet-de-grammaire.html"
              target="_blank"
              rel="noopener noreferrer"
              className="px-2.5 py-1.5 text-xs sm:text-sm font-medium text-[#1E80A0] hover:text-[#0D2E92] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
            >
              Open Standalone
            </a>
          </div>
        </div>

        <nav
          aria-label="Quick page jump"
          className="flex items-center gap-1.5 overflow-x-auto pb-0.5 text-xs"
        >
          <span className="font-display font-bold uppercase tracking-wider text-[10px] text-[#4A5B6E] mr-1 whitespace-nowrap shrink-0">
            Pages:
          </span>
          {WORKBOOK_PAGES.map((page) => (
            <a
              key={page.id}
              href={`#${page.id}`}
              className="px-2 py-1 rounded border border-[#CBE2E8] bg-white hover:bg-[#EAF5F8] hover:border-[#1E80A0] text-[#162436] font-medium transition-colors whitespace-nowrap shrink-0"
            >
              <span className="font-mono-code font-bold text-[#0D2E92]">{page.number}</span>{' '}
              <span className="hidden sm:inline">· {page.sectionTag}</span>
            </a>
          ))}
        </nav>
      </div>
    </section>
  );
};
