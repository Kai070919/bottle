import React, { useState, useEffect } from 'react';
import { Proposal } from '../types/proposal';
import { 
  X, 
  ChevronLeft, 
  ChevronRight, 
  Maximize2, 
  Minimize2, 
  Timer, 
  BookOpen, 
  CheckCircle 
} from 'lucide-react';

interface PresentationModalProps {
  proposal: Proposal;
  isOpen: boolean;
  onClose: () => void;
}

export const PresentationModal: React.FC<PresentationModalProps> = ({
  proposal,
  isOpen,
  onClose
}) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [secondsElapsed, setSecondsElapsed] = useState(0);
  const [showNotes, setShowNotes] = useState(false);

  const slides = [
    {
      title: '專案封面與關鍵指標',
      section: 'Cover & Metrics',
      content: (
        <div className="h-full flex flex-col justify-center">
          <div className="text-xs font-mono uppercase tracking-widest text-neutral-400 mb-2">
            {proposal.code} · {proposal.department}
          </div>
          <h1 className="text-3xl sm:text-5xl font-black text-white leading-tight">
            {proposal.title}
          </h1>
          <p className="mt-4 text-base sm:text-xl text-neutral-400 max-w-3xl leading-relaxed">
            {proposal.subtitle}
          </p>
          <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-4">
            {proposal.headlineMetrics.map((m, i) => (
              <div key={i} className="p-4 rounded-xl bg-neutral-900 border border-neutral-800">
                <div className="text-xs text-neutral-400">{m.label}</div>
                <div className="text-2xl sm:text-3xl font-bold font-mono text-white mt-1 tabular-nums">
                  {m.value}
                </div>
                <div className="text-[11px] text-neutral-500 mt-1">{m.unit}</div>
              </div>
            ))}
          </div>
        </div>
      ),
      note: '重點：開場直接點出專案核心價值與亮眼指標，給決策者最強大的信心保證。'
    },
    {
      title: '企劃緣起與現況三大痛點',
      section: 'Strategic Context',
      content: (
        <div className="h-full flex flex-col justify-center">
          <div className="text-xs font-mono uppercase tracking-wider text-amber-400 mb-2">
            01. 戰略背景與亟待解決之瓶頸
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-6">
            為什麼現在必須啟動這項企劃？
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {proposal.executiveSummary.problemStatements.map((prob, i) => (
              <div key={i} className="p-5 rounded-xl bg-neutral-900 border border-neutral-800 flex flex-col justify-between">
                <div>
                  <div className="text-xs font-mono text-neutral-500 mb-2 font-bold">PAIN 0{i + 1}</div>
                  <h3 className="text-lg font-bold text-white mb-2">{prob.title}</h3>
                  <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed">{prob.description}</p>
                </div>
                <div className="mt-4 pt-3 border-t border-neutral-800 text-xs text-rose-400 font-medium">
                  {prob.impact}
                </div>
              </div>
            ))}
          </div>
        </div>
      ),
      note: '重點：痛點分析不可泛泛而談，務必強調如果不轉型將造成的具體商業損失。'
    },
    {
      title: '市場空間 TAM/SAM/SOM 與競品護城河',
      section: 'Market Opportunity',
      content: (
        <div className="h-full flex flex-col justify-center">
          <div className="text-xs font-mono uppercase tracking-wider text-blue-400 mb-2">
            02. 市場機會與競爭優勢
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-6">
            市場總量足以支撐規模增長，且我方護城河明確
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <div className="p-4 rounded-xl bg-neutral-900 border border-neutral-800">
              <div className="text-xs text-neutral-400">TAM 總體市場</div>
              <div className="text-2xl font-bold font-mono text-white mt-1 tabular-nums">{proposal.marketAnalysis.tam.value}</div>
              <div className="text-xs text-neutral-500 mt-1">{proposal.marketAnalysis.tam.label}</div>
            </div>
            <div className="p-4 rounded-xl bg-neutral-900 border border-neutral-800">
              <div className="text-xs text-neutral-400">SAM 可服務市場</div>
              <div className="text-2xl font-bold font-mono text-white mt-1 tabular-nums">{proposal.marketAnalysis.sam.value}</div>
              <div className="text-xs text-neutral-500 mt-1">{proposal.marketAnalysis.sam.label}</div>
            </div>
            <div className="p-4 rounded-xl bg-emerald-950/60 border border-emerald-800/80">
              <div className="text-xs text-emerald-400">SOM 企劃首期目標</div>
              <div className="text-2xl font-bold font-mono text-emerald-200 mt-1 tabular-nums">{proposal.marketAnalysis.som.value}</div>
              <div className="text-xs text-emerald-300 mt-1">{proposal.marketAnalysis.som.label}</div>
            </div>
          </div>
          <div className="p-4 rounded-xl bg-neutral-900 border border-neutral-800 text-xs sm:text-sm text-neutral-300">
            <strong className="text-white">我方關鍵優勢：</strong>
            {proposal.marketAnalysis.competitors[0]?.ourAdvantage || '全渠道虛實整合閉環與高度在地化生態體驗'}
          </div>
        </div>
      ),
      note: '重點：向評審與決策層展現我們對市場規模的精準測算，證明 SOM 是務實可達成的。'
    },
    {
      title: '目標受眾與體驗旅程',
      section: 'Target Customer',
      content: (
        <div className="h-full flex flex-col justify-center">
          <div className="text-xs font-mono uppercase tracking-wider text-purple-400 mb-2">
            03. 目標客群與全流程體驗
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-2">
            {proposal.targetPersona.segment}
          </h2>
          <div className="text-xs text-neutral-400 mb-6 font-mono">
            特徵：{proposal.targetPersona.demographics}
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {proposal.targetPersona.journey.map((step, idx) => (
              <div key={idx} className="p-4 rounded-xl bg-neutral-900 border border-neutral-800 text-xs">
                <div className="font-mono text-neutral-500 font-bold mb-1">STAGE 0{idx + 1}</div>
                <div className="font-bold text-white text-sm mb-2">{step.stage}</div>
                <div className="text-neutral-400 mb-3">{step.touchpoint}</div>
                <div className="pt-2 border-t border-neutral-800 text-emerald-400 font-medium leading-relaxed">
                  {step.solution}
                </div>
              </div>
            ))}
          </div>
        </div>
      ),
      note: '重點：以客為尊，展示從初次接觸到成為忠實擁護者的完整路徑。'
    },
    {
      title: '四大核心策略支柱',
      section: 'Strategic Pillars',
      content: (
        <div className="h-full flex flex-col justify-center">
          <div className="text-xs font-mono uppercase tracking-wider text-emerald-400 mb-2">
            04. 策略藍圖架構
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-6">
            落地的四大支柱與關鍵子項目
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {proposal.strategicPillars.map((p) => (
              <div key={p.number} className="p-4 rounded-xl bg-neutral-900 border border-neutral-800">
                <div className="flex items-center justify-between text-xs text-neutral-400 font-mono mb-1">
                  <span>PILLAR {p.number}</span>
                  <span>主責：{p.owner}</span>
                </div>
                <h3 className="text-base font-bold text-white">{p.title}</h3>
                <p className="text-xs text-neutral-400 mt-1 line-clamp-2">{p.description}</p>
                <div className="mt-3 text-xs text-emerald-400 font-medium">
                  → {p.initiatives[0]?.name}
                </div>
              </div>
            ))}
          </div>
        </div>
      ),
      note: '重點：明確責任分工，展現每個策略支柱都有對應的專責團隊落實。'
    },
    {
      title: '推進甘特時程與檢核里程碑',
      section: 'Roadmap & Milestones',
      content: (
        <div className="h-full flex flex-col justify-center">
          <div className="text-xs font-mono uppercase tracking-wider text-amber-400 mb-2">
            05. 執行推進時程
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-6">
            清晰排程與交付成果
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {proposal.timeline.map((phase, idx) => (
              <div key={idx} className="p-4 rounded-xl bg-neutral-900 border border-neutral-800 text-xs">
                <div className="flex justify-between text-neutral-400 font-mono mb-1">
                  <span>{phase.phase}</span>
                  <span>{phase.period}</span>
                </div>
                <div className="font-semibold text-neutral-200 mt-1">{phase.focus}</div>
                <div className="mt-3 space-y-1 text-neutral-400 border-t border-neutral-800 pt-2">
                  {phase.milestones.slice(0, 2).map((m, mi) => (
                    <div key={mi} className="flex items-center gap-2">
                      <span className="text-emerald-400">✓</span>
                      <span className="text-neutral-300 font-medium">{m.title}</span>
                      <span className="text-neutral-500 font-mono ml-auto">({m.date})</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      ),
      note: '重點：向主管說明專案有條不紊，各里程碑有確切的驗收成果。'
    },
    {
      title: '預算資源結構與 ROI 效益試算',
      section: 'Budget & ROI',
      content: (
        <div className="h-full flex flex-col justify-center">
          <div className="text-xs font-mono uppercase tracking-wider text-emerald-400 mb-2">
            06. 預算配置與投資回報
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-6">
            專案總預算：{proposal.budget.totalFormatted}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="space-y-3">
              <div className="text-xs text-neutral-400 font-semibold uppercase">預算各模組比例</div>
              {proposal.budget.categories.map((c, i) => (
                <div key={i} className="text-xs">
                  <div className="flex justify-between text-neutral-300 mb-1">
                    <span>{c.name}</span>
                    <span className="font-mono">{c.percentage}%</span>
                  </div>
                  <div className="w-full h-1.5 bg-neutral-800 rounded-full overflow-hidden">
                    <div className="h-full bg-emerald-500 rounded-full" style={{ width: `${c.percentage}%` }} />
                  </div>
                </div>
              ))}
            </div>
            <div className="p-5 rounded-xl bg-neutral-900 border border-neutral-800 text-xs space-y-3">
              <div className="text-sm font-bold text-white">收益回收預估摘要</div>
              <div className="flex justify-between py-1 border-b border-neutral-800">
                <span className="text-neutral-400">預期帶動增量營收</span>
                <span className="font-mono font-bold text-emerald-400">超額回報</span>
              </div>
              <div className="flex justify-between py-1 border-b border-neutral-800">
                <span className="text-neutral-400">預估投資回收期</span>
                <span className="font-mono font-bold text-white">7.2 個月</span>
              </div>
              <div className="text-neutral-400 pt-1 leading-relaxed">
                預算採分階段里程碑撥款，每一筆支出均有明確 KPI 產出對應。
              </div>
            </div>
          </div>
        </div>
      ),
      note: '重點：強調資金使用審慎嚴謹，並具備優異的回報率與風險控制。'
    },
    {
      title: '總結與決策簽核',
      section: 'Conclusion & Approval',
      content: (
        <div className="h-full flex flex-col justify-center text-center max-w-2xl mx-auto">
          <div className="w-12 h-12 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto mb-4">
            <CheckCircle className="w-6 h-6" />
          </div>
          <h2 className="text-3xl font-extrabold text-white">
            時機成熟 · 戰略就緒 · 敬請核准立項
          </h2>
          <p className="mt-4 text-sm text-neutral-400 leading-relaxed">
            本企劃已完成跨部門資源協調與可行性驗證，各模組團隊隨時可啟動推進。
          </p>
          <div className="mt-8 flex justify-center gap-6 text-xs text-neutral-400 font-mono">
            <div>提案主持：{proposal.leadAuthor}</div>
            <div>·</div>
            <div>部門：{proposal.department}</div>
            <div>·</div>
            <div>日期：{proposal.date}</div>
          </div>
        </div>
      ),
      note: '重點：懇請決策層給予正式批准，隨時可展開各分項執行。'
    }
  ];

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === ' ') {
        e.preventDefault();
        setCurrentSlide((prev) => Math.min(prev + 1, slides.length - 1));
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        setCurrentSlide((prev) => Math.max(prev - 1, 0));
      } else if (e.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, slides.length, onClose]);

  useEffect(() => {
    if (!isOpen) return;
    const interval = setInterval(() => {
      setSecondsElapsed((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [isOpen]);

  if (!isOpen) return null;

  const formatTimer = (sec: number) => {
    const mins = Math.floor(sec / 60);
    const remainingSecs = sec % 60;
    return `${mins.toString().padStart(2, '0')}:${remainingSecs.toString().padStart(2, '0')}`;
  };

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().then(() => setIsFullscreen(true)).catch(() => {});
    } else {
      document.exitFullscreen().then(() => setIsFullscreen(false)).catch(() => {});
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black flex flex-col justify-between select-none">
      <div className="flex items-center justify-between px-6 py-4 bg-neutral-950/80 border-b border-neutral-800 text-white text-xs">
        <div className="flex items-center gap-3">
          <span className="font-mono font-bold text-neutral-400">PLANSTRAT PITCH</span>
          <span className="text-neutral-600">/</span>
          <span className="text-neutral-300 font-medium">
            投影片 {currentSlide + 1} 之 {slides.length}：{slides[currentSlide].title}
          </span>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1.5 text-neutral-400 font-mono bg-neutral-900 px-2.5 py-1 rounded border border-neutral-800">
            <Timer className="w-3.5 h-3.5 text-amber-400" />
            <span>{formatTimer(secondsElapsed)}</span>
          </div>

          <button
            type="button"
            onClick={() => setShowNotes(!showNotes)}
            className={`flex items-center gap-1 px-2.5 py-1 rounded border transition-colors cursor-pointer ${
              showNotes ? 'bg-amber-500/20 text-amber-300 border-amber-600' : 'bg-neutral-900 text-neutral-400 border-neutral-800'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>演講備忘</span>
          </button>

          <button
            type="button"
            onClick={toggleFullscreen}
            className="p-1.5 rounded hover:bg-neutral-800 text-neutral-400 hover:text-white cursor-pointer"
            title="切換全螢幕"
          >
            {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
          </button>

          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded hover:bg-neutral-800 text-neutral-400 hover:text-white cursor-pointer"
            title="退出簡報 (Esc)"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div className="flex-1 max-w-6xl w-full mx-auto px-8 py-6 flex flex-col justify-center overflow-y-auto">
        {slides[currentSlide].content}

        {showNotes && (
          <div className="mt-6 p-4 rounded-xl bg-amber-950/60 border border-amber-800 text-amber-200 text-xs sm:text-sm">
            <div className="font-bold text-amber-300 mb-1">📢 演說備忘提要：</div>
            <p>{slides[currentSlide].note}</p>
          </div>
        )}
      </div>

      <div className="px-6 py-4 bg-neutral-950/80 border-t border-neutral-800 flex items-center justify-between">
        <button
          type="button"
          disabled={currentSlide === 0}
          onClick={() => setCurrentSlide(prev => Math.max(prev - 1, 0))}
          className="flex items-center gap-1 px-4 py-2 rounded-lg bg-neutral-900 hover:bg-neutral-800 disabled:opacity-30 disabled:cursor-not-allowed text-xs font-semibold text-white cursor-pointer transition-colors"
        >
          <ChevronLeft className="w-4 h-4" />
          <span>上一頁 (←)</span>
        </button>

        <div className="flex items-center gap-1.5">
          {slides.map((_, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setCurrentSlide(idx)}
              className={`h-2 rounded-full transition-all cursor-pointer ${
                currentSlide === idx ? 'w-6 bg-white' : 'w-2 bg-neutral-700 hover:bg-neutral-500'
              }`}
              title={`跳至第 ${idx + 1} 頁`}
            />
          ))}
        </div>

        <button
          type="button"
          disabled={currentSlide === slides.length - 1}
          onClick={() => setCurrentSlide(prev => Math.min(prev + 1, slides.length - 1))}
          className="flex items-center gap-1 px-4 py-2 rounded-lg bg-neutral-900 hover:bg-neutral-800 disabled:opacity-30 disabled:cursor-not-allowed text-xs font-semibold text-white cursor-pointer transition-colors"
        >
          <span>下一頁 (→ / 空白鍵)</span>
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
