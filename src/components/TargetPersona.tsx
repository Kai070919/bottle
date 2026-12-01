import React from 'react';
import { Proposal } from '../types/proposal';
import { Users, CheckCircle, HelpCircle, Zap, ArrowRight } from 'lucide-react';

interface TargetPersonaProps {
  persona: Proposal['targetPersona'];
}

export const TargetPersona: React.FC<TargetPersonaProps> = ({ persona }) => {
  return (
    <section id="target-persona" className="py-16 bg-white border-b border-neutral-200">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="max-w-3xl">
          <div className="text-xs font-mono font-semibold tracking-wider text-neutral-500 uppercase">
            03. 目標客群與顧客旅程
          </div>
          <h2 className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight text-neutral-900">
            使用者立體畫像與端到端體驗歷程
          </h2>
          <p className="mt-3 text-neutral-600 leading-relaxed text-base">
            以真實用戶行為數據為基礎，深入剖析核心受眾之價值追求、深層痛點與購買觸發機制。
          </p>
        </div>

        {/* Persona Profile Card */}
        <div className="mt-8 p-6 rounded-xl bg-neutral-50 border border-neutral-200">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-neutral-200">
            <div>
              <div className="text-xs font-mono uppercase text-neutral-500 font-semibold">
                核心客群定位 (Core Target Segment)
              </div>
              <h3 className="text-xl font-bold text-neutral-900 mt-1">
                {persona.segment}
              </h3>
            </div>
            <div className="text-xs sm:text-sm text-neutral-600 font-medium bg-white px-4 py-2 rounded-lg border border-neutral-200 self-start md:self-auto">
              <span className="font-semibold text-neutral-800">人口特徵：</span> {persona.demographics}
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-700 flex items-center gap-1.5 mb-3">
                <CheckCircle className="w-3.5 h-3.5 text-emerald-600" />
                核心期待與訴求 (Primary Goals)
              </h4>
              <ul className="space-y-2 text-xs sm:text-sm text-neutral-600">
                {persona.primaryGoals.map((goal, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-neutral-400 font-mono mt-0.5">•</span>
                    <span>{goal}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-700 flex items-center gap-1.5 mb-3">
                <HelpCircle className="w-3.5 h-3.5 text-amber-600" />
                最大阻礙與困擾 (Frustrations)
              </h4>
              <ul className="space-y-2 text-xs sm:text-sm text-neutral-600">
                {persona.frustrations.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-neutral-400 font-mono mt-0.5">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-700 flex items-center gap-1.5 mb-3">
                <Zap className="w-3.5 h-3.5 text-blue-600" />
                下單與決策觸發點 (Triggers)
              </h4>
              <ul className="space-y-2 text-xs sm:text-sm text-neutral-600">
                {persona.decisionTriggers.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-neutral-400 font-mono mt-0.5">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* 4-Stage Journey Map */}
        <div className="mt-10">
          <h3 className="text-sm font-bold text-neutral-900 uppercase tracking-wider mb-4">
            全生命週期互動旅程與解決方案 (End-to-End Customer Journey)
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {persona.journey.map((step, idx) => (
              <div
                key={idx}
                className="p-5 rounded-xl bg-white border border-neutral-200 shadow-xs flex flex-col justify-between"
              >
                <div>
                  <div className="text-xs font-mono font-bold text-neutral-400 mb-1">
                    STAGE 0{idx + 1}
                  </div>
                  <h4 className="text-base font-bold text-neutral-900 mb-3">
                    {step.stage}
                  </h4>

                  <div className="text-xs space-y-2 text-neutral-600">
                    <div>
                      <span className="font-semibold text-neutral-800">主要觸點：</span>
                      <p className="mt-0.5 text-neutral-500">{step.touchpoint}</p>
                    </div>

                    <div className="pt-2 border-t border-neutral-100">
                      <span className="font-semibold text-neutral-800">關鍵行為：</span>
                      <p className="mt-0.5 text-neutral-500">{step.keyAction}</p>
                    </div>
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-neutral-100 bg-neutral-50 -mx-5 -mb-5 p-3.5 rounded-b-xl text-xs">
                  <span className="font-semibold text-neutral-900">本企劃承接解法：</span>
                  <p className="mt-1 text-neutral-700 leading-relaxed font-medium">
                    {step.solution}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
