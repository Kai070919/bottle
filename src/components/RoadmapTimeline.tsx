import React, { useState } from 'react';
import { Proposal } from '../types/proposal';
import { Clock, CheckCircle2, CircleDashed, Calendar, Flag } from 'lucide-react';

interface RoadmapTimelineProps {
  timeline: Proposal['timeline'];
}

export const RoadmapTimeline: React.FC<RoadmapTimelineProps> = ({ timeline }) => {
  const [selectedPhaseIndex, setSelectedPhaseIndex] = useState<number | 'all'>('all');

  const filteredTimeline = selectedPhaseIndex === 'all'
    ? timeline
    : [timeline[selectedPhaseIndex]];

  return (
    <section id="roadmap" className="py-16 bg-white border-b border-neutral-200">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-neutral-200">
          <div className="max-w-3xl">
            <div className="text-xs font-mono font-semibold tracking-wider text-neutral-500 uppercase">
              05. 執行進度與里程碑排程
            </div>
            <h2 className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight text-neutral-900">
              專案生命週期甘特進度與關鍵交付物
            </h2>
            <p className="mt-3 text-neutral-600 leading-relaxed text-base">
              嚴格管控專案四大發展階段，制定明確檢核節點（Milestones）與各階段具體交付成果。
            </p>
          </div>

          {/* Interactive Phase Filter Buttons */}
          <div className="flex flex-wrap items-center gap-1.5 p-1 bg-neutral-100 rounded-lg shrink-0 self-start md:self-auto">
            <button
              type="button"
              onClick={() => setSelectedPhaseIndex('all')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                selectedPhaseIndex === 'all'
                  ? 'bg-white text-neutral-900 shadow-xs'
                  : 'text-neutral-600 hover:text-neutral-900'
              }`}
            >
              全部階段
            </button>
            {timeline.map((phase, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setSelectedPhaseIndex(idx)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                  selectedPhaseIndex === idx
                    ? 'bg-white text-neutral-900 shadow-xs'
                    : 'text-neutral-600 hover:text-neutral-900'
                }`}
              >
                階段 {idx + 1}
              </button>
            ))}
          </div>
        </div>

        {/* Timeline Phases */}
        <div className="mt-10 space-y-8">
          {filteredTimeline.map((phase, phaseIdx) => (
            <div
              key={phaseIdx}
              className="p-6 rounded-xl bg-neutral-50 border border-neutral-200"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-neutral-200">
                <div>
                  <span className="text-xs font-mono font-bold text-neutral-500 uppercase">
                    PHASE {timeline.findIndex(p => p.phase === phase.phase) + 1}
                  </span>
                  <h3 className="text-lg font-bold text-neutral-900">
                    {phase.phase}
                  </h3>
                </div>
                <div className="flex items-center gap-2 text-xs font-mono text-neutral-600 bg-white px-3 py-1.5 rounded-md border border-neutral-200 shrink-0 self-start sm:self-auto">
                  <Clock className="w-3.5 h-3.5 text-neutral-400" />
                  {phase.period}
                </div>
              </div>

              <div className="mt-3 text-xs sm:text-sm text-neutral-700 font-medium">
                <span className="text-neutral-500">本期核心焦點：</span> {phase.focus}
              </div>

              {/* Milestones list */}
              <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
                {phase.milestones.map((ms, msIdx) => (
                  <div
                    key={msIdx}
                    className="p-4 rounded-lg bg-white border border-neutral-200 shadow-xs flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 text-xs mb-2">
                        <span className="font-mono text-neutral-500 font-semibold flex items-center gap-1">
                          <Calendar className="w-3 h-3 text-neutral-400" />
                          {ms.date}
                        </span>
                        <span className={`text-[11px] font-semibold ${
                          ms.status === 'completed'
                            ? 'text-emerald-700'
                            : ms.status === 'in-progress'
                            ? 'text-blue-700'
                            : 'text-neutral-500'
                        }`}>
                          {ms.status === 'completed' ? '✓ 已完成' : ms.status === 'in-progress' ? '● 進行中' : '○ 規劃中'}
                        </span>
                      </div>
                      <h4 className="text-sm font-bold text-neutral-900 leading-snug">
                        {ms.title}
                      </h4>
                    </div>

                    <div className="mt-3 pt-2.5 border-t border-neutral-100 text-xs text-neutral-600">
                      <span className="font-semibold text-neutral-800">交付物：</span>
                      <p className="mt-0.5 text-neutral-500 leading-relaxed">
                        {ms.deliverable}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
