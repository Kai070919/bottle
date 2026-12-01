import React from 'react';
import { Proposal } from '../types/proposal';
import { CheckSquare, Target, CheckCircle } from 'lucide-react';

interface KpiDashboardProps {
  kpis: Proposal['kpis'];
}

export const KpiDashboard: React.FC<KpiDashboardProps> = ({ kpis }) => {
  return (
    <section id="kpi-dashboard" className="py-16 bg-white border-b border-neutral-200">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="max-w-3xl">
          <div className="text-xs font-mono font-semibold tracking-wider text-neutral-500 uppercase">
            07. 關鍵績效指標與考核
          </div>
          <h2 className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight text-neutral-900">
            OKR 與量化 KPI 驗收指標儀表板
          </h2>
          <p className="mt-3 text-neutral-600 leading-relaxed text-base">
            杜絕模糊概念，所有成果均設定清晰基線（Baseline）、目標值（Target）與第三方獨立查驗標準。
          </p>
        </div>

        {/* KPI Categories Tables */}
        <div className="mt-10 space-y-8">
          {kpis.map((cat, catIdx) => (
            <div key={catIdx} className="rounded-xl border border-neutral-200 overflow-hidden shadow-xs">
              <div className="bg-neutral-100/80 px-6 py-4 border-b border-neutral-200 flex items-center justify-between">
                <h3 className="text-sm font-bold text-neutral-900 uppercase tracking-wider flex items-center gap-2">
                  <Target className="w-4 h-4 text-neutral-700" />
                  {cat.category}
                </h3>
                <span className="text-xs text-neutral-500 font-mono">
                  {cat.metrics.length} 項考核指標
                </span>
              </div>

              <div className="overflow-x-auto bg-white">
                <table className="w-full text-left border-collapse text-xs sm:text-sm">
                  <thead>
                    <tr className="border-b border-neutral-200 bg-neutral-50/50 text-neutral-500 font-semibold">
                      <th className="py-3 px-6">指標名稱</th>
                      <th className="py-3 px-6">現況基線 (Baseline)</th>
                      <th className="py-3 px-6 text-neutral-900">目標達成值 (Target)</th>
                      <th className="py-3 px-6">驗收時限</th>
                      <th className="py-3 px-6">數據來源與驗證依據</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-neutral-200">
                    {cat.metrics.map((metric, mIdx) => (
                      <tr key={mIdx} className="hover:bg-neutral-50/50 transition-colors">
                        <td className="py-3.5 px-6 font-bold text-neutral-900">
                          {metric.name}
                        </td>
                        <td className="py-3.5 px-6 font-mono text-neutral-500 tabular-nums">
                          {metric.baseline}
                        </td>
                        <td className="py-3.5 px-6 font-mono font-bold text-emerald-700 tabular-nums">
                          {metric.target}
                        </td>
                        <td className="py-3.5 px-6 text-neutral-600 whitespace-nowrap">
                          {metric.timeHorizon}
                        </td>
                        <td className="py-3.5 px-6 text-neutral-500">
                          {metric.verification}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
