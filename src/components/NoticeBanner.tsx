import React from 'react';
import { FileText, ArrowRight, UploadCloud, CheckCircle2 } from 'lucide-react';

interface NoticeBannerProps {
  onOpenSwitcher: () => void;
  proposalTitle: string;
}

export const NoticeBanner: React.FC<NoticeBannerProps> = ({
  onOpenSwitcher,
  proposalTitle
}) => {
  return (
    <div className="bg-neutral-900 text-neutral-200 border-b border-neutral-800 text-xs py-2.5 px-4 sm:px-6 no-print">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="w-5 h-5 rounded flex items-center justify-center bg-emerald-500/20 text-emerald-400 shrink-0">
            <CheckCircle2 className="w-3.5 h-3.5" />
          </div>
          <span className="text-neutral-300">
            已依據企劃綱領構建完整架構，目前展示：
            <strong className="text-white ml-1 font-medium">{proposalTitle}</strong>
          </span>
        </div>
        <div className="flex items-center gap-3 shrink-0 self-end md:self-auto">
          <span className="text-neutral-400 hidden lg:inline">需要展示其他方案或自訂文字？</span>
          <button
            type="button"
            onClick={onOpenSwitcher}
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-neutral-800 hover:bg-neutral-700 text-neutral-100 border border-neutral-700 transition-colors cursor-pointer"
          >
            <UploadCloud className="w-3.5 h-3.5 text-neutral-300" />
            <span>切換 / 匯入企劃案</span>
            <ArrowRight className="w-3 h-3 text-neutral-400" />
          </button>
        </div>
      </div>
    </div>
  );
};
