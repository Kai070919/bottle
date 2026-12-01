import React from 'react';
import { Waves, ArrowUp, Heart, Sparkles } from 'lucide-react';

export const BottleFooter: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#021422] text-cyan-200/60 text-xs py-12 border-t border-cyan-500/20 select-none relative z-10">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div>
          <div className="flex items-center gap-2 text-white text-base font-bold tracking-tight">
            <Waves className="w-4 h-4 text-cyan-400" />
            <span>星海漂流瓶 · OCEAN WHISPERS</span>
          </div>
          <p className="mt-1.5 text-slate-400 max-w-md leading-relaxed">
            給生活在城市喧囂中的靈魂，留一片可以聽見海浪潮汐與未名心跳的純淨角落。
          </p>
        </div>

        <div className="flex items-center gap-6 self-stretch md:self-auto justify-between border-t border-white/5 pt-4 md:border-0 md:pt-0">
          <div className="flex items-center gap-2 font-mono text-[11px] text-slate-500">
            <span>經緯座標：23°48'N 121°32'E</span>
            <span>·</span>
            <span className="flex items-center gap-1 text-slate-400">
              <Sparkles className="w-3 h-3 text-cyan-400" />
              潮汐常伴
            </span>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-white transition-colors cursor-pointer"
            title="回到海面"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 mt-8 pt-6 border-t border-white/5 flex flex-col sm:flex-row justify-between items-center text-slate-600 text-[11px]">
        <div>
          © {new Date().getFullYear()} 星海漂流瓶實驗室 · 願每一顆孤獨的心都能被溫柔以待
        </div>
        <div className="mt-2 sm:mt-0 font-mono">
          SLOW LIFE & EMOTIONAL RESONANCE
        </div>
      </div>
    </footer>
  );
};
