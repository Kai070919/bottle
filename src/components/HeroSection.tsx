import React from 'react';
import { Proposal } from '../types/proposal';
import { Presentation, Printer, Calculator, FileCheck, Calendar, User, Building2 } from 'lucide-react';

interface HeroSectionProps {
  proposal: Proposal;
  onOpenPitch: () => void;
  onOpenCalculator: () => void;
  onOpenEditor: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  proposal,
  onOpenPitch,
  onOpenCalculator,
  onOpenEditor
}) => {
  return (
    <section id="hero" className="relative pt-12 pb-16 bg-white border-b border-neutral-200">
      <div className="max-w-7xl mx-auto px-6">
        {/* Document Metadata Kicker - Zero Pill Discipline */}
        <div className="flex flex-wrap items-center gap-y-2 gap-x-3 text-xs text-neutral-500 font-medium pb-6 border-b border-neutral-100">
          <span className="font-mono text-neutral-800 tracking-wider uppercase font-semibold">
            {proposal.code}
          </span>
          <span aria-hidden="true" className="text-neutral-300">·</span>
          <span className="flex items-center gap-1.5 text-neutral-700">
            <Building2 className="w-3.5 h-3.5 text-neutral-400" />
            {proposal.department}
          </span>
          <span aria-hidden="true" className="text-neutral-300">·</span>
          <span className="flex items-center gap-1.5 text-neutral-700">
            <User className="w-3.5 h-3.5 text-neutral-400" />
            提案主持：{proposal.leadAuthor}（{proposal.leadRole}）
          </span>
          <span aria-hidden="true" className="text-neutral-300">·</span>
          <span className="flex items-center gap-1.5 text-neutral-700">
            <Calendar className="w-3.5 h-3.5 text-neutral-400" />
            {proposal.date}
          </span>
          <span aria-hidden="true" className="text-neutral-300">·</span>
          <span className="text-emerald-700 font-medium">
            {proposal.status}
          </span>
        </div>

        {/* Main Hero Header */}
        <div className="pt-8 pb-10 max-w-4xl">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-neutral-900 leading-[1.18] text-balance">
            {proposal.title}
          </h1>
          <p className="mt-5 text-lg sm:text-xl text-neutral-600 leading-relaxed max-w-3xl">
            {proposal.subtitle}
          </p>

          {/* Tagline / tags - Clean unboxed text */}
          <div className="mt-6 flex flex-wrap items-center gap-2 text-xs text-neutral-500">
            <span className="text-neutral-400">關鍵領域：</span>
            {proposal.tags.map((tag, idx) => (
              <React.Fragment key={tag}>
                <span className="text-neutral-700 font-medium">{tag}</span>
                {idx < proposal.tags.length - 1 && <span className="text-neutral-300">/</span>}
              </React.Fragment>
            ))}
          </div>

          {/* Action CTAs */}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onOpenPitch}
              className="flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-neutral-900 hover:bg-neutral-800 rounded-lg shadow-sm transition-all whitespace-nowrap cursor-pointer"
            >
              <Presentation className="w-4 h-4" />
              <span>啟動全螢幕簡報模式 (Pitch Slides)</span>
            </button>

            <button
              type="button"
              onClick={onOpenCalculator}
              className="flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-neutral-800 hover:text-neutral-900 bg-neutral-100 hover:bg-neutral-200 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
            >
              <Calculator className="w-4 h-4 text-neutral-600" />
              <span>試算預算與 ROI 投報</span>
            </button>

            <button
              type="button"
              onClick={() => window.print()}
              className="flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-neutral-700 hover:text-neutral-900 bg-white border border-neutral-300 hover:bg-neutral-50 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
            >
              <Printer className="w-4 h-4 text-neutral-500" />
              <span>列印 / 另存企劃書 (PDF)</span>
            </button>
          </div>
        </div>

        {/* 4-Column Headline Metrics Strip - Tabular Numerals */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-6 border-t border-neutral-200">
          {proposal.headlineMetrics.map((metric, idx) => (
            <div
              key={idx}
              className="p-5 rounded-xl bg-neutral-50 border border-neutral-200/80 transition-all hover:border-neutral-300"
            >
              <div className="text-xs font-medium text-neutral-500 uppercase tracking-wider">
                {metric.label}
              </div>
              <div className="mt-2 flex items-baseline gap-1.5">
                <span className="text-2xl sm:text-3xl font-bold font-mono text-neutral-900 tabular-nums">
                  {metric.value}
                </span>
                <span className="text-xs font-semibold text-neutral-600">
                  {metric.unit}
                </span>
              </div>
              <div className="mt-2 text-xs text-neutral-500 line-clamp-2">
                {metric.context}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
