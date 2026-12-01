import React, { useState } from 'react';
import { ORACLE_CARDS } from '../data/driftData';
import { OracleCard } from '../types/driftBottle';
import { soundSystem } from '../utils/audio';
import { X, Sparkles, Shell, RotateCcw, Compass, Heart } from 'lucide-react';

interface ShellOracleModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ShellOracleModal: React.FC<ShellOracleModalProps> = ({
  isOpen,
  onClose
}) => {
  const [selectedCard, setSelectedCard] = useState<OracleCard | null>(null);
  const [isCracking, setIsCracking] = useState(false);

  if (!isOpen) return null;

  const handlePickShell = (cardIndex: number) => {
    setIsCracking(true);
    soundSystem.playCorkSound();

    setTimeout(() => {
      soundSystem.playChimeSound();
      const card = ORACLE_CARDS[cardIndex % ORACLE_CARDS.length];
      setSelectedCard(card);
      setIsCracking(false);
    }, 700);
  };

  const handleReset = () => {
    setSelectedCard(null);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4 select-none">
      <div className="bg-gradient-to-b from-indigo-950 via-slate-900 to-slate-950 text-white rounded-2xl shadow-2xl max-w-lg w-full p-6 sm:p-8 flex flex-col border border-indigo-900/60 relative overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        {/* Subtle decorative glow */}
        <div className="absolute top-0 right-0 w-48 h-48 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

        {/* Top Close */}
        <div className="flex items-center justify-between pb-4 border-b border-white/10">
          <div className="flex items-center gap-2 text-cyan-300">
            <Sparkles className="w-4 h-4" />
            <h3 className="text-base font-bold text-white">
              每日海潮貝殼籤詩 (Ocean Oracle)
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="py-6">
          {!selectedCard ? (
            <div className="text-center space-y-6">
              <p className="text-xs sm:text-sm text-slate-300 max-w-sm mx-auto leading-relaxed">
                靜下心來，在心中默想一個你近期的困惑或期盼，在三只被浪花拂送上岸的發光彩貝中，挑選最有感應的一只：
              </p>

              {/* 3 Glowing Shells to Choose */}
              <div className="grid grid-cols-3 gap-4 pt-2">
                {[0, 1, 2].map((idx) => (
                  <button
                    key={idx}
                    type="button"
                    disabled={isCracking}
                    onClick={() => handlePickShell(idx)}
                    className="group p-5 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-cyan-400/60 shadow-lg transition-all transform hover:-translate-y-1.5 active:translate-y-0 cursor-pointer flex flex-col items-center gap-2"
                  >
                    <div className="text-4xl group-hover:scale-115 transition-transform duration-300">
                      🐚
                    </div>
                    <span className="text-xs font-mono text-cyan-300 font-semibold">
                      第 {idx + 1} 貝
                    </span>
                  </button>
                ))}
              </div>

              {isCracking && (
                <div className="text-xs text-cyan-300 font-medium animate-pulse flex items-center justify-center gap-2">
                  <Shell className="w-4 h-4 animate-spin" />
                  <span>正在聆聽海螺深處的浪潮心聲...</span>
                </div>
              )}
            </div>
          ) : (
            <div className="space-y-6 animate-in fade-in duration-300">
              <div className="p-6 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 text-center space-y-4 shadow-xl">
                <div className="w-12 h-12 rounded-full bg-cyan-400/20 text-cyan-300 flex items-center justify-center mx-auto text-xl border border-cyan-400/30">
                  ✨
                </div>

                <h4 className="text-lg sm:text-xl font-black text-cyan-200 tracking-wide">
                  {selectedCard.title}
                </h4>

                <blockquote className="text-sm sm:text-base font-serif italic text-white/95 leading-relaxed bg-black/20 p-4 rounded-xl border border-white/10">
                  {selectedCard.quote}
                </blockquote>

                <div className="text-left space-y-2 text-xs sm:text-sm text-slate-300 pt-2 border-t border-white/10">
                  <div>
                    <strong className="text-cyan-300">潮汐指引：</strong>
                    <span className="leading-relaxed">{selectedCard.meaning}</span>
                  </div>

                  <div className="pt-2 text-amber-200">
                    <strong className="text-amber-300">今日療癒小事：</strong>
                    <span>{selectedCard.suggestedAction}</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={handleReset}
                  className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-semibold text-slate-200 transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>重新感應抽取</span>
                </button>

                <button
                  type="button"
                  onClick={onClose}
                  className="px-5 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-neutral-950 text-xs font-bold transition-colors cursor-pointer"
                >
                  收下祝福
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
