import React from 'react';
import { Proposal } from '../types/proposal';
import { Layers, ArrowRight, UserCheck, CheckCircle2 } from 'lucide-react';

interface StrategyPillarsProps {
  pillars: Proposal['strategicPillars'];
}

export const StrategyPillars: React.FC<StrategyPillarsProps> = ({ pillars }) => {
  return (
    <section id="strategic-pillars" className="py-16 bg-neutral-50/50 border-b border-neutral-200">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="max-w-3xl">
          <div className="text-xs font-mono font-semibold tracking-wider text-neutral-500 uppercase">
            04. 策略藍圖與執行架構
          </div>
          <h2 className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight text-neutral-900">
            四大策略支柱與具體行動方案
          </h2>
          <p className="mt-3 text-neutral-600 leading-relaxed text-base">
            以體系化思維落實頂層戰略，將整體目標分解為可衡量、具備明確權責歸屬之具體行動模組。
          </p>
        </div>

        {/* Pillars Grid */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-6">
          {pillars.map((pillar) => (
            <div
              key={pillar.number}
              className="p-6 rounded-xl bg-white border border-neutral-200 shadow-xs flex flex-col justify-between"
            >
              <div>
                {/* Pillar Header */}
                <div className="flex items-baseline justify-between gap-4 pb-4 border-b border-neutral-100">
                  <span className="font-mono text-2xl font-black text-neutral-300">
                    {pillar.number}
                  </span>
                  <span className="text-xs font-medium text-neutral-500 flex items-center gap-1">
                    <UserCheck className="w-3.5 h-3.5 text-neutral-400" />
                    主責：{pillar.owner}
                  </span>
                </div>

                <h3 className="mt-4 text-xl font-bold text-neutral-900">
                  {pillar.title}
                </h3>
                <p className="mt-1 text-xs sm:text-sm font-semibold text-neutral-700">
                  {pillar.tagline}
                </p>
                <p className="mt-3 text-sm text-neutral-600 leading-relaxed">
                  {pillar.description}
                </p>

                {/* Sub-Initiatives List */}
                <div className="mt-6 space-y-3">
                  <div className="text-xs font-bold uppercase tracking-wider text-neutral-400">
                    重點落實子項目 (Action Items)
                  </div>
                  {pillar.initiatives.map((item, idx) => (
                    <div
                      key={idx}
                      className="p-3.5 rounded-lg bg-neutral-50 border border-neutral-200/60 text-xs"
                    >
                      <div className="font-bold text-neutral-900 flex items-start gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{item.name}</span>
                      </div>
                      <div className="mt-2 pl-5 space-y-1 text-neutral-600">
                        <div>
                          <span className="font-medium text-neutral-800">具體產出：</span>
                          {item.output}
                        </div>
                        <div className="text-emerald-700 font-medium">
                          <span>考核標準：</span>
                          {item.kpiTarget}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
