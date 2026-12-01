import React from 'react';
import { Proposal } from '../types/proposal';
import { BarChart3, TrendingUp, ShieldCheck, Layers } from 'lucide-react';

interface MarketAnalysisProps {
  market: Proposal['marketAnalysis'];
}

export const MarketAnalysis: React.FC<MarketAnalysisProps> = ({ market }) => {
  return (
    <section id="market-analysis" className="py-16 bg-neutral-50/50 border-b border-neutral-200">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="max-w-3xl">
          <div className="text-xs font-mono font-semibold tracking-wider text-neutral-500 uppercase">
            02. 市場洞察與競品矩陣
          </div>
          <h2 className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight text-neutral-900">
            市場總體容量、前瞻趨勢與競爭防線
          </h2>
          <p className="mt-3 text-neutral-600 leading-relaxed text-base">
            {market.summary}
          </p>
        </div>

        {/* TAM / SAM / SOM Market Sizing Cards */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-xl bg-white border border-neutral-200 shadow-xs">
            <div className="text-xs font-mono font-semibold text-neutral-400 uppercase tracking-wider">
              TAM 總潛在市場
            </div>
            <div className="mt-2 text-2xl sm:text-3xl font-bold font-mono text-neutral-900 tabular-nums">
              {market.tam.value}
            </div>
            <div className="mt-1 text-sm font-semibold text-neutral-800">
              {market.tam.label}
            </div>
            <p className="mt-3 text-xs text-neutral-500 leading-relaxed border-t border-neutral-100 pt-3">
              {market.tam.note}
            </p>
          </div>

          <div className="p-6 rounded-xl bg-white border border-neutral-200 shadow-xs">
            <div className="text-xs font-mono font-semibold text-neutral-400 uppercase tracking-wider">
              SAM 可服務市場
            </div>
            <div className="mt-2 text-2xl sm:text-3xl font-bold font-mono text-neutral-900 tabular-nums">
              {market.sam.value}
            </div>
            <div className="mt-1 text-sm font-semibold text-neutral-800">
              {market.sam.label}
            </div>
            <p className="mt-3 text-xs text-neutral-500 leading-relaxed border-t border-neutral-100 pt-3">
              {market.sam.note}
            </p>
          </div>

          <div className="p-6 rounded-xl bg-neutral-900 text-white shadow-xs">
            <div className="text-xs font-mono font-semibold text-neutral-400 uppercase tracking-wider">
              SOM 企劃目標份額 (Year 1-3)
            </div>
            <div className="mt-2 text-2xl sm:text-3xl font-bold font-mono text-white tabular-nums">
              {market.som.value}
            </div>
            <div className="mt-1 text-sm font-semibold text-neutral-200">
              {market.som.label}
            </div>
            <p className="mt-3 text-xs text-neutral-300 leading-relaxed border-t border-neutral-800 pt-3">
              {market.som.note}
            </p>
          </div>
        </div>

        {/* 3 Forward-looking Trends */}
        <div className="mt-10">
          <h3 className="text-sm font-bold text-neutral-900 uppercase tracking-wider mb-4 flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-neutral-700" />
            推動本次企劃之三大關鍵產業趨勢
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {market.trends.map((item, idx) => (
              <div key={idx} className="p-5 rounded-xl bg-white border border-neutral-200 shadow-xs">
                <div className="text-xs font-mono font-bold text-neutral-400 mb-1">
                  TREND 0{idx + 1}
                </div>
                <h4 className="text-base font-bold text-neutral-900 mb-2">
                  {item.trend}
                </h4>
                <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed">
                  {item.implication}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Competitor Benchmark Matrix Table */}
        <div className="mt-10">
          <h3 className="text-sm font-bold text-neutral-900 uppercase tracking-wider mb-4 flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-neutral-700" />
            競品戰力矩陣與我方戰略護城河對比
          </h3>

          <div className="overflow-x-auto rounded-xl border border-neutral-200 bg-white shadow-xs">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-neutral-100/70 border-b border-neutral-200 text-xs font-bold text-neutral-700 uppercase">
                  <th className="py-3.5 px-4">競品類型</th>
                  <th className="py-3.5 px-4">市場定位</th>
                  <th className="py-3.5 px-4">對手優勢</th>
                  <th className="py-3.5 px-4">對手瓶頸 / 弱點</th>
                  <th className="py-3.5 px-4 bg-neutral-900 text-white">本企劃勝出護城河</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-200">
                {market.competitors.map((comp, idx) => (
                  <tr key={idx} className="hover:bg-neutral-50/50 transition-colors">
                    <td className="py-3.5 px-4 font-bold text-neutral-900 whitespace-nowrap">
                      {comp.name}
                    </td>
                    <td className="py-3.5 px-4 text-neutral-600">
                      {comp.position}
                    </td>
                    <td className="py-3.5 px-4 text-neutral-600">
                      {comp.strength}
                    </td>
                    <td className="py-3.5 px-4 text-neutral-600">
                      {comp.weakness}
                    </td>
                    <td className="py-3.5 px-4 font-medium text-emerald-800 bg-emerald-50/40">
                      {comp.ourAdvantage}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
};
