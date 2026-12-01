import React from 'react';
import { Presentation, SlidersHorizontal, Printer, FolderOpen } from 'lucide-react';

interface NavbarProps {
  onOpenPitch: () => void;
  onOpenSwitcher: () => void;
  currentCode: string;
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenPitch,
  onOpenSwitcher,
  currentCode
}) => {
  const handlePrint = () => {
    window.print();
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-neutral-200">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-8 px-6 py-4">
        {/* Zone 1: Single text element wordmark */}
        <a href="#hero" className="flex items-center gap-2.5 text-lg font-bold tracking-tight text-neutral-900 whitespace-nowrap shrink-0 hover:opacity-85 transition-opacity">
          <span className="w-2.5 h-2.5 rounded-sm bg-neutral-900"></span>
          <span>PLANSTRAT 企劃展演</span>
          <span className="hidden sm:inline text-xs font-mono px-2 py-0.5 rounded bg-neutral-100 text-neutral-600 border border-neutral-200">
            {currentCode}
          </span>
        </a>

        {/* Zone 2: 4-5 concise single-line nav links */}
        <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-neutral-600">
          <a href="#executive-summary" className="hover:text-neutral-900 transition-colors whitespace-nowrap shrink-0">企劃緣起</a>
          <a href="#market-analysis" className="hover:text-neutral-900 transition-colors whitespace-nowrap shrink-0">市場洞察</a>
          <a href="#strategic-pillars" className="hover:text-neutral-900 transition-colors whitespace-nowrap shrink-0">策略藍圖</a>
          <a href="#roadmap" className="hover:text-neutral-900 transition-colors whitespace-nowrap shrink-0">執行時程</a>
          <a href="#roi-calculator" className="hover:text-neutral-900 transition-colors whitespace-nowrap shrink-0">預算與ROI</a>
          <a href="#kpi-dashboard" className="hover:text-neutral-900 transition-colors whitespace-nowrap shrink-0">關鍵KPI</a>
        </nav>

        {/* Zone 3: 1 primary action + compact tool triggers */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onOpenSwitcher}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-neutral-700 bg-neutral-100 hover:bg-neutral-200 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            title="切換或自訂企劃案"
          >
            <FolderOpen className="w-3.5 h-3.5 text-neutral-600" />
            <span className="hidden sm:inline">切換企劃</span>
          </button>

          <button
            type="button"
            onClick={handlePrint}
            className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-neutral-700 hover:text-neutral-900 bg-white border border-neutral-200 hover:bg-neutral-50 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            title="列印或另存為 PDF"
          >
            <Printer className="w-3.5 h-3.5 text-neutral-500" />
            <span>匯出報告</span>
          </button>

          <button
            type="button"
            onClick={onOpenPitch}
            className="flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-neutral-900 hover:bg-neutral-800 rounded-lg shadow-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Presentation className="w-3.5 h-3.5" />
            <span>簡報模式</span>
          </button>
        </div>
      </div>
    </header>
  );
};
