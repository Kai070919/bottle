import React, { useState } from 'react';
import { BottleMessage, BottleType } from '../types/driftBottle';
import { Sparkles, Heart, MessageCircle, Waves, Compass, ArrowRight, ShieldCheck, Clock, Feather } from 'lucide-react';

interface OceanWhispersSectionProps {
  bottles: BottleMessage[];
  onOpenBottle: (bottle: BottleMessage) => void;
  onOpenThrow: () => void;
}

export const OceanWhispersSection: React.FC<OceanWhispersSectionProps> = ({
  bottles,
  onOpenBottle,
  onOpenThrow
}) => {
  const [filterType, setFilterType] = useState<string>('all');

  const filteredBottles = filterType === 'all'
    ? bottles
    : bottles.filter(b => b.type === filterType);

  return (
    <section id="ocean-whispers" className="relative py-20 bg-gradient-to-b from-[#075985] via-[#0c4a6e] to-[#021c2e] text-white border-t border-cyan-400/20 select-none overflow-hidden">
      {/* Ocean Caustics & Water Ripple Ambient Layer */}
      <div className="absolute inset-0 ocean-caustics pointer-events-none opacity-40 z-0" />
      
      {/* Floating Ocean Bubbles in Background */}
      <div className="ocean-bubble w-3 h-3 left-[12%] animate-[bubbleRise_7s_infinite_linear]" style={{ animationDelay: '0s' }} />
      <div className="ocean-bubble w-2 h-2 left-[35%] animate-[bubbleRise_9s_infinite_linear]" style={{ animationDelay: '2.5s' }} />
      <div className="ocean-bubble w-4 h-4 left-[68%] animate-[bubbleRise_8s_infinite_linear]" style={{ animationDelay: '1.2s' }} />
      <div className="ocean-bubble w-2.5 h-2.5 left-[85%] animate-[bubbleRise_10s_infinite_linear]" style={{ animationDelay: '4s' }} />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-white/10">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-mono text-cyan-400 uppercase tracking-widest font-semibold mb-2">
              <Waves className="w-4 h-4" />
              <span>浪潮回音壁 · WHISPERS ON THE WAVES</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
              在浩瀚的洋流中，聆聽素昧平生的心跳
            </h2>
            <p className="mt-2 text-xs sm:text-sm text-cyan-100/80 max-w-2xl leading-relaxed">
              每一行文字都在真實的洋流經緯度中旅行。點選任一隻漂流瓶，讀取對方的生活片刻，並留下一抹溫暖。
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap items-center gap-1.5 p-1 bg-white/5 rounded-xl border border-white/10 text-xs shrink-0 self-start md:self-auto">
            <button
              type="button"
              onClick={() => setFilterType('all')}
              className={`px-3 py-1.5 rounded-lg font-medium transition-colors cursor-pointer ${
                filterType === 'all' ? 'bg-white text-slate-900 font-bold' : 'text-slate-400 hover:text-white'
              }`}
            >
              全部瓶子
            </button>
            <button
              type="button"
              onClick={() => setFilterType('whisper')}
              className={`px-3 py-1.5 rounded-lg font-medium transition-colors cursor-pointer ${
                filterType === 'whisper' ? 'bg-white text-slate-900 font-bold' : 'text-slate-400 hover:text-white'
              }`}
            >
              心事信箋
            </button>
            <button
              type="button"
              onClick={() => setFilterType('confession')}
              className={`px-3 py-1.5 rounded-lg font-medium transition-colors cursor-pointer ${
                filterType === 'confession' ? 'bg-white text-slate-900 font-bold' : 'text-slate-400 hover:text-white'
              }`}
            >
              深夜告白
            </button>
            <button
              type="button"
              onClick={() => setFilterType('blessing')}
              className={`px-3 py-1.5 rounded-lg font-medium transition-colors cursor-pointer ${
                filterType === 'blessing' ? 'bg-white text-slate-900 font-bold' : 'text-slate-400 hover:text-white'
              }`}
            >
              溫暖祈福
            </button>
            <button
              type="button"
              onClick={() => setFilterType('capsule')}
              className={`px-3 py-1.5 rounded-lg font-medium transition-colors cursor-pointer ${
                filterType === 'capsule' ? 'bg-white text-slate-900 font-bold' : 'text-slate-400 hover:text-white'
              }`}
            >
              時光膠囊
            </button>
          </div>
        </div>

        {/* Bottles Grid */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredBottles.map((bottle) => (
            <div
              key={bottle.id}
              onClick={() => onOpenBottle(bottle)}
              className="group p-6 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-cyan-400/40 transition-all duration-300 cursor-pointer flex flex-col justify-between shadow-lg transform hover:-translate-y-1"
            >
              <div>
                <div className="flex items-center justify-between text-xs text-slate-400 mb-3 pb-3 border-b border-white/10">
                  <span className="flex items-center gap-1 font-mono text-cyan-300">
                    <Compass className="w-3.5 h-3.5" />
                    {bottle.currentZone}
                  </span>
                  <span className="font-mono text-[11px] text-slate-500">
                    {bottle.createdAt}
                  </span>
                </div>

                <h3 className="text-base sm:text-lg font-bold text-white group-hover:text-cyan-200 transition-colors line-clamp-1">
                  {bottle.title}
                </h3>

                <p className="mt-3 text-xs sm:text-sm text-slate-300 line-clamp-3 leading-relaxed font-serif">
                  {bottle.content}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between text-xs text-slate-400">
                <div className="flex items-center gap-3 font-mono">
                  <span className="flex items-center gap-1 text-rose-400">
                    <Heart className="w-3.5 h-3.5 fill-rose-500/40" />
                    {bottle.likesCount}
                  </span>
                  <span className="flex items-center gap-1 text-cyan-400">
                    <MessageCircle className="w-3.5 h-3.5" />
                    {bottle.replies.length}
                  </span>
                </div>

                <span className="text-cyan-300 group-hover:translate-x-1 transition-transform flex items-center gap-1 text-xs font-semibold">
                  <span>拆閱信紙</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
