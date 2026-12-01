import React, { useState } from 'react';
import { Proposal } from '../types/proposal';
import { Calculator, RotateCcw, TrendingUp, DollarSign, PieChart, Info } from 'lucide-react';

interface RoiCalculatorProps {
  budget: Proposal['budget'];
}

export const RoiCalculator: React.FC<RoiCalculatorProps> = ({ budget }) => {
  const defaults = budget.roiDefaults;

  const [inputBudget, setInputBudget] = useState<number>(defaults.budget);
  const [avgOrderValue, setAvgOrderValue] = useState<number>(defaults.avgOrderValue);
  const [targetAudience, setTargetAudience] = useState<number>(defaults.targetCustomers);
  const [conversionRate, setConversionRate] = useState<number>(defaults.conversionRate);

  // Calculations
  const payingCustomers = Math.round(targetAudience * (conversionRate / 100));
  const estimatedRevenue = payingCustomers * avgOrderValue;
  const netGain = estimatedRevenue - inputBudget;
  const roiPercentage = inputBudget > 0 ? ((netGain / inputBudget) * 100) : 0;
  const cac = payingCustomers > 0 ? Math.round(inputBudget / payingCustomers) : 0;

  const handleReset = () => {
    setInputBudget(defaults.budget);
    setAvgOrderValue(defaults.avgOrderValue);
    setTargetAudience(defaults.targetCustomers);
    setConversionRate(defaults.conversionRate);
  };

  const formatCurrency = (val: number) => {
    return `NT$ ${val.toLocaleString('zh-TW')}`;
  };

  return (
    <section id="roi-calculator" className="py-16 bg-neutral-50/50 border-b border-neutral-200">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="max-w-3xl">
          <div className="text-xs font-mono font-semibold tracking-wider text-neutral-500 uppercase">
            06. 預算配置與效益試算
          </div>
          <h2 className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight text-neutral-900">
            資源預算結構與動態 ROI 效益模擬
          </h2>
          <p className="mt-3 text-neutral-600 leading-relaxed text-base">
            審慎規劃各模組資金投入佔比，並提供即時敏感度試算工具，動態評估投資報酬率與獲客成本。
          </p>
        </div>

        {/* Budget Allocation Breakdown Cards */}
        <div className="mt-8 p-6 rounded-xl bg-white border border-neutral-200 shadow-xs">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-neutral-200">
            <div>
              <span className="text-xs font-mono uppercase text-neutral-500 font-semibold">
                專案整體總預算編列
              </span>
              <div className="text-2xl sm:text-3xl font-bold font-mono text-neutral-900 tabular-nums mt-1">
                {budget.totalFormatted}
              </div>
            </div>
            <div className="text-xs text-neutral-500 max-w-sm sm:text-right">
              本預算包含系統軟硬體、全渠道行銷、權益回饋池與應變備用金，採逐月依進度核銷機制。
            </div>
          </div>

          {/* Allocation Table / Bars */}
          <div className="mt-6 space-y-4">
            {budget.categories.map((cat, idx) => (
              <div key={idx} className="space-y-1.5">
                <div className="flex flex-wrap items-baseline justify-between text-xs sm:text-sm gap-2">
                  <span className="font-bold text-neutral-900">{cat.name}</span>
                  <div className="flex items-center gap-2 font-mono tabular-nums text-xs">
                    <span className="font-semibold text-neutral-700">{formatCurrency(cat.amount)}</span>
                    <span className="text-neutral-400">({cat.percentage}%)</span>
                  </div>
                </div>
                {/* Progress bar */}
                <div className="w-full h-2 rounded-full bg-neutral-100 overflow-hidden">
                  <div
                    className="h-full bg-neutral-800 rounded-full"
                    style={{ width: `${cat.percentage}%` }}
                  />
                </div>
                <p className="text-xs text-neutral-500">{cat.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Dynamic ROI Simulator Box */}
        <div className="mt-10 p-6 sm:p-8 rounded-xl bg-neutral-900 text-white shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-neutral-800">
            <div>
              <div className="flex items-center gap-2 text-xs font-mono text-neutral-400 uppercase tracking-wider">
                <Calculator className="w-4 h-4 text-amber-400" />
                動態投資回報率模擬器 (Interactive Financial Simulator)
              </div>
              <h3 className="text-xl font-bold text-white mt-1">
                調整變數即時試算收益與回收效率
              </h3>
            </div>
            <button
              type="button"
              onClick={handleReset}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-neutral-800 hover:bg-neutral-700 text-neutral-300 transition-colors cursor-pointer self-start sm:self-auto"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>恢復企劃預設基準</span>
            </button>
          </div>

          {/* Sliders & Outputs 2-Column Grid */}
          <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
            {/* Sliders Column */}
            <div className="space-y-6">
              {/* Slider 1: Budget */}
              <div className="space-y-2">
                <div className="flex justify-between text-xs">
                  <span className="text-neutral-300 font-medium">投入總預算 (Capital Investment)</span>
                  <span className="font-mono text-white font-bold tabular-nums">{formatCurrency(inputBudget)}</span>
                </div>
                <input
                  type="range"
                  min={1000000}
                  max={50000000}
                  step={500000}
                  value={inputBudget}
                  onChange={(e) => setInputBudget(Number(e.target.value))}
                  className="w-full h-1.5 bg-neutral-700 rounded-lg appearance-none cursor-pointer accent-white"
                />
                <div className="flex justify-between text-[10px] text-neutral-500 font-mono">
                  <span>NT$ 100萬</span>
                  <span>NT$ 5,000萬</span>
                </div>
              </div>

              {/* Slider 2: Target Audience */}
              <div className="space-y-2">
                <div className="flex justify-between text-xs">
                  <span className="text-neutral-300 font-medium">接觸目標受眾人數 (Audience Reach)</span>
                  <span className="font-mono text-white font-bold tabular-nums">{targetAudience.toLocaleString()} 人</span>
                </div>
                <input
                  type="range"
                  min={5000}
                  max={250000}
                  step={5000}
                  value={targetAudience}
                  onChange={(e) => setTargetAudience(Number(e.target.value))}
                  className="w-full h-1.5 bg-neutral-700 rounded-lg appearance-none cursor-pointer accent-white"
                />
                <div className="flex justify-between text-[10px] text-neutral-500 font-mono">
                  <span>5,000 人</span>
                  <span>250,000 人</span>
                </div>
              </div>

              {/* Slider 3: Conversion Rate */}
              <div className="space-y-2">
                <div className="flex justify-between text-xs">
                  <span className="text-neutral-300 font-medium">預估結算轉換率 (Conversion Rate)</span>
                  <span className="font-mono text-white font-bold tabular-nums">{conversionRate}%</span>
                </div>
                <input
                  type="range"
                  min={0.5}
                  max={12}
                  step={0.1}
                  value={conversionRate}
                  onChange={(e) => setConversionRate(Number(e.target.value))}
                  className="w-full h-1.5 bg-neutral-700 rounded-lg appearance-none cursor-pointer accent-white"
                />
                <div className="flex justify-between text-[10px] text-neutral-500 font-mono">
                  <span>0.5%</span>
                  <span>12.0%</span>
                </div>
              </div>

              {/* Slider 4: Average Order Value */}
              <div className="space-y-2">
                <div className="flex justify-between text-xs">
                  <span className="text-neutral-300 font-medium">平均顧客訂單單價 (AOV / LTV)</span>
                  <span className="font-mono text-white font-bold tabular-nums">{formatCurrency(avgOrderValue)}</span>
                </div>
                <input
                  type="range"
                  min={500}
                  max={20000}
                  step={250}
                  value={avgOrderValue}
                  onChange={(e) => setAvgOrderValue(Number(e.target.value))}
                  className="w-full h-1.5 bg-neutral-700 rounded-lg appearance-none cursor-pointer accent-white"
                />
                <div className="flex justify-between text-[10px] text-neutral-500 font-mono">
                  <span>NT$ 500</span>
                  <span>NT$ 20,000</span>
                </div>
              </div>
            </div>

            {/* Live Outputs Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-neutral-800/80 p-6 rounded-xl border border-neutral-700">
              <div className="space-y-1">
                <div className="text-xs text-neutral-400">預估付費顧客數</div>
                <div className="text-2xl font-bold font-mono text-white tabular-nums">
                  {payingCustomers.toLocaleString()} 人
                </div>
                <div className="text-[11px] text-neutral-400">
                  轉換漏斗有效成單數
                </div>
              </div>

              <div className="space-y-1">
                <div className="text-xs text-neutral-400">平均單客獲取成本 (CAC)</div>
                <div className="text-2xl font-bold font-mono text-white tabular-nums">
                  {formatCurrency(cac)}
                </div>
                <div className="text-[11px] text-neutral-400">
                  投入預算 / 付費客戶
                </div>
              </div>

              <div className="space-y-1 sm:col-span-2 pt-3 border-t border-neutral-700">
                <div className="text-xs text-neutral-400">預估帶動總營收 (Total Revenue)</div>
                <div className="text-3xl font-extrabold font-mono text-white tabular-nums">
                  {formatCurrency(estimatedRevenue)}
                </div>
              </div>

              <div className="space-y-1 sm:col-span-2 pt-3 border-t border-neutral-700">
                <div className="text-xs text-neutral-400">淨增利與預估 ROI</div>
                <div className="flex items-baseline gap-3">
                  <span className={`text-2xl font-bold font-mono tabular-nums ${netGain >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                    {netGain >= 0 ? `+${formatCurrency(netGain)}` : formatCurrency(netGain)}
                  </span>
                  <span className={`text-sm font-bold font-mono ${roiPercentage >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                    (ROI: {roiPercentage.toFixed(1)}%)
                  </span>
                </div>
                <div className="text-[11px] text-neutral-400">
                  {netGain >= 0 ? '投資具備良好財務效益與正向回報週期' : '投入成本高於短期產出，建議調優客單價或提高轉換率'}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
