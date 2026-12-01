import React from 'react';
import { BeachTreasure } from '../types/driftBottle';
import { X, Sparkles, FolderHeart, Check } from 'lucide-react';

interface CatchTreasureModalProps {
  treasure: BeachTreasure | null;
  isOpen: boolean;
  onClose: () => void;
  onOpenMyBeach: () => void;
}

export const CatchTreasureModal: React.FC<CatchTreasureModalProps> = ({
  treasure,
  isOpen,
  onClose,
  onOpenMyBeach
}) => {
  if (!isOpen || !treasure) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4 select-none">
      <div className="bg-slate-900 text-white rounded-2xl shadow-2xl max-w-md w-full p-6 text-center border border-cyan-500/40 relative overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        <div className="absolute top-0 right-0 w-36 h-36 bg-cyan-500/20 rounded-full blur-2xl pointer-events-none" />

        <div className="w-16 h-16 rounded-2xl bg-cyan-500/20 text-4xl flex items-center justify-center mx-auto mb-4 border border-cyan-400/30">
          {treasure.icon}
        </div>

        <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300 text-[11px] font-mono mb-2">
          <Sparkles className="w-3 h-3" />
          <span>海洋的意外饋贈 · {treasure.rarity === 'legendary' ? '傳說級珍寶' : '自然拾獲'}</span>
        </div>

        <h3 className="text-xl font-bold text-white mb-2">
          你撈到了一枚【{treasure.name}】！
        </h3>

        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-sm mx-auto mb-6">
          {treasure.description}
        </p>

        <div className="flex items-center justify-center gap-3">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-200 transition-colors cursor-pointer"
          >
            放入背包
          </button>
          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenMyBeach();
            }}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 text-xs font-bold transition-colors cursor-pointer"
          >
            <FolderHeart className="w-3.5 h-3.5" />
            <span>前往珍寶陳列架</span>
          </button>
        </div>
      </div>
    </div>
  );
};
