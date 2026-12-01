import React from 'react';
import { Proposal } from '../types/proposal';
import { AlertTriangle, Compass, Target, Sparkles } from 'lucide-react';

interface ExecutiveSummaryProps {
  summary: Proposal['executiveSummary'];
}

export const ExecutiveSummary: React.FC<ExecutiveSummaryProps> = ({ summary }) => {
  return (
    <section id="executive-summary" className="py-16 bg-white border-b border-neutral-200">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="max-w-3xl">
          <div className="text-xs font-mono font-semibold tracking-wider text-neutral-500 uppercase">
            01. 企劃緣起與戰略現況
          </div>
          <h2 className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight text-neutral-900">
            戰略背景與亟待破局之核心痛點
          </h2>
          <p className="mt-3 text-neutral-600 leading-relaxed text-base">
            深入洞察行業演進脈絡，剖析現存營運模式瓶頸，明確本次企劃之根本出發點。
          </p>
        </div>

        {/* Background Paragraph */}
        <div className="mt-8 p-6 rounded-xl bg-neutral-50 border border-neutral-200/80 leading-relaxed text-neutral-700 text-base">
          <h3 className="text-sm font-bold text-neutral-900 uppercase tracking-wider mb-2 flex items-center gap-2">
            <Compass className="w-4 h-4 text-neutral-700" />
            企劃發起背景 (Strategic Context)
          </h3>
          <p>{summary.background}</p>
        </div>

        {/* 3 Core Problem Statements */}
        <div className="mt-8">
          <div className="text-sm font-bold text-neutral-900 uppercase tracking-wider mb-4 flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-amber-600" />
            三大核心經營挑戰與業務痛點 (Critical Pain Points)
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {summary.problemStatements.map((prob, idx) => (
              <div
                key={idx}
                className="flex flex-col justify-between p-6 rounded-xl bg-white border border-neutral-200 shadow-xs hover:border-neutral-300 transition-colors"
              >
                <div>
                  <div className="text-xs font-mono font-bold text-neutral-400 mb-2">
                    PROBLEM 0{idx + 1}
                  </div>
                  <h4 className="text-base font-bold text-neutral-900 leading-snug">
                    {prob.title}
                  </h4>
                  <p className="mt-3 text-sm text-neutral-600 leading-relaxed">
                    {prob.description}
                  </p>
                </div>
                <div className="mt-5 pt-4 border-t border-neutral-100 text-xs font-medium text-neutral-700 bg-neutral-50 -mx-6 -mb-6 p-4 rounded-b-xl">
                  <span className="font-semibold text-neutral-900">衝擊後果：</span>
                  {prob.impact}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Strategic Imperative & Vision Grid */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-6 rounded-xl bg-neutral-900 text-white">
            <div className="flex items-center gap-2 text-xs font-mono text-neutral-300 tracking-wider uppercase mb-2">
              <Sparkles className="w-4 h-4 text-amber-400" />
              戰略必然性 (Strategic Imperative)
            </div>
            <h3 className="text-lg font-bold text-white mb-2">核心解決方針</h3>
            <p className="text-sm text-neutral-300 leading-relaxed">
              {summary.strategicImperative}
            </p>
          </div>

          <div className="p-6 rounded-xl bg-neutral-50 border border-neutral-200">
            <div className="flex items-center gap-2 text-xs font-mono text-neutral-500 tracking-wider uppercase mb-2">
              <Target className="w-4 h-4 text-neutral-700" />
              企劃願景目標 (Vision & Goals)
            </div>
            <h3 className="text-lg font-bold text-neutral-900 mb-2">12 個月量化轉型願景</h3>
            <p className="text-sm text-neutral-600 leading-relaxed">
              {summary.visionGoal}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
