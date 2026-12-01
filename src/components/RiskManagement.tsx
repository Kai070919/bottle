import React from 'react';
import { Proposal } from '../types/proposal';
import { ShieldAlert, AlertTriangle, LifeBuoy } from 'lucide-react';

interface RiskManagementProps {
  risks: Proposal['risks'];
}

export const RiskManagement: React.FC<RiskManagementProps> = ({ risks }) => {
  return (
    <section id="risk-management" className="py-16 bg-neutral-50/50 border-b border-neutral-200">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="max-w-3xl">
          <div className="text-xs font-mono font-semibold tracking-wider text-neutral-500 uppercase">
            08. 風險評估與因應機制
          </div>
          <h2 className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight text-neutral-900">
            潛在風險矩陣與前瞻應變 SOP
          </h2>
          <p className="mt-3 text-neutral-600 leading-relaxed text-base">
            落實事前預警與雙軌因應策略，防範執行過程中的不確定性，保障專案如期、如質、如預算交付。
          </p>
        </div>

        {/* Risks Grid */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
          {risks.map((item, idx) => (
            <div
              key={idx}
              className="p-6 rounded-xl bg-white border border-neutral-200 shadow-xs flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-3 pb-3 border-b border-neutral-100">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono font-bold text-neutral-400">
                      RISK 0{idx + 1}
                    </span>
                    <span className="text-xs font-semibold px-2 py-0.5 rounded bg-neutral-100 text-neutral-700">
                      {item.category}風險
                    </span>
                  </div>
                  <div className="flex items-center gap-3 text-xs">
                    <span className="text-neutral-500">
                      機率：<strong className="text-neutral-800">{item.probability}</strong>
                    </span>
                    <span className="text-neutral-500">
                      衝擊：<strong className={item.impact === '高' ? 'text-rose-700' : 'text-neutral-800'}>{item.impact}</strong>
                    </span>
                  </div>
                </div>

                <h3 className="mt-4 text-base font-bold text-neutral-900">
                  {item.risk}
                </h3>

                <div className="mt-4 space-y-3 text-xs sm:text-sm">
                  <div className="p-3 rounded-lg bg-neutral-50 border border-neutral-100">
                    <span className="font-semibold text-neutral-900 block mb-1">
                      🛡️ 主動預防措施 (Mitigation Plan)：
                    </span>
                    <p className="text-neutral-600 leading-relaxed">
                      {item.mitigation}
                    </p>
                  </div>

                  <div className="p-3 rounded-lg bg-amber-50/50 border border-amber-200/50">
                    <span className="font-semibold text-amber-950 block mb-1">
                      ⚠️ 觸發應急對策 (Contingency SOP)：
                    </span>
                    <p className="text-amber-900 leading-relaxed">
                      {item.contingency}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
