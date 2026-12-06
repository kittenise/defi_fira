import React from 'react';

interface TopBarProps {
  onPrint: () => void;
}

export const TopBar: React.FC<TopBarProps> = ({ onPrint }) => {
  return (
    <header className="no-print sticky top-0 z-30 bg-white/95 backdrop-blur-sm border-b border-[#B3D9E0]">
      <div className="max-w-[1280px] mx-auto px-3 sm:px-6 h-16 flex items-center justify-between gap-3 md:gap-8">
        <a
          href="#page-1"
          className="font-display text-base sm:text-lg font-bold tracking-tight text-[#0D2E92] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#0684E5] rounded"
        >
          Mon Carnet de Grammaire
        </a>

        <nav aria-label="Workbook sections" className="hidden md:flex items-center gap-5 text-sm font-medium text-[#3A4D60]">
          <a href="#page-1" className="hover:text-[#0D2E92] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0">
            Dashboard
          </a>
          <a href="#page-2" className="hover:text-[#0D2E92] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0">
            Repository
          </a>
          <a href="#page-12" className="hover:text-[#0D2E92] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0">
            YSL Entry #2
          </a>
          <a href="#page-10" className="hover:text-[#0D2E92] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0">
            S1 Drills
          </a>
          <a href="#page-16" className="hover:text-[#0D2E92] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0">
            YSL Drills
          </a>
          <a href="#page-17" className="hover:text-[#0D2E92] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0">
            Glossary
          </a>
        </nav>

        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onPrint}
            className="px-3 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm font-semibold text-white bg-[#1E80A0] hover:bg-[#0D2E92] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0684E5]"
          >
            Print / Save PDF
          </button>
        </div>
      </div>
    </header>
  );
};
