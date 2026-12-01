import React from 'react';
import { ArrowUp, Printer, Shield } from 'lucide-react';

interface FooterProps {
  proposalCode: string;
  department: string;
}

export const Footer: React.FC<FooterProps> = ({ proposalCode, department }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-neutral-900 text-neutral-400 text-xs py-12 border-t border-neutral-800">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
        <div>
          <div className="flex items-center gap-2 text-white text-base font-bold tracking-tight">
            <span className="w-2.5 h-2.5 rounded-sm bg-white"></span>
            <span>PLANSTRAT 企劃展演系統</span>
          </div>
          <p className="mt-2 text-neutral-400 max-w-md leading-relaxed">
            專為高階決策委員會、專案投資人及策略執行團隊打造之頂級企劃案數位展演與成效追蹤平台。
          </p>
          <div className="mt-3 flex items-center gap-3 text-neutral-500 font-mono text-[11px]">
            <span className="flex items-center gap-1 text-neutral-400">
              <Shield className="w-3 h-3 text-neutral-400" />
              文件密級：業務機密 · 內部審閱專用
            </span>
            <span>·</span>
            <span>專案編號：{proposalCode}</span>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 self-stretch md:self-auto justify-between border-t border-neutral-800 pt-6 md:border-0 md:pt-0">
          <nav className="flex flex-wrap gap-x-6 gap-y-2 text-neutral-400">
            <a href="#executive-summary" className="hover:text-white transition-colors">企劃緣起</a>
            <a href="#market-analysis" className="hover:text-white transition-colors">市場分析</a>
            <a href="#strategic-pillars" className="hover:text-white transition-colors">策略架構</a>
            <a href="#roadmap" className="hover:text-white transition-colors">時程甘特</a>
            <a href="#roi-calculator" className="hover:text-white transition-colors">預算ROI</a>
          </nav>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => window.print()}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-neutral-800 hover:bg-neutral-700 text-white transition-colors cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>列印企劃</span>
            </button>

            <button
              type="button"
              onClick={scrollToTop}
              className="p-2 rounded-lg bg-neutral-800 hover:bg-neutral-700 text-white transition-colors cursor-pointer"
              title="回到頁首"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 mt-8 pt-6 border-t border-neutral-800/80 flex flex-col sm:flex-row justify-between items-center text-neutral-500 text-[11px]">
        <div>
          © {new Date().getFullYear()} {department} · 保留所有權利
        </div>
        <div className="mt-2 sm:mt-0 font-mono">
          PLANSTRAT STRATEGY SUITE v3.2
        </div>
      </div>
    </footer>
  );
};
