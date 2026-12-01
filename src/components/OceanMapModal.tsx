import React, { useState } from 'react';
import { CURRENT_ZONES } from '../data/driftData';
import { BottleMessage } from '../types/driftBottle';
import { 
  X, 
  Compass, 
  Thermometer, 
  Wind, 
  Waves, 
  MapPin, 
  Sparkles,
  ArrowRight
} from 'lucide-react';

interface OceanMapModalProps {
  isOpen: boolean;
  onClose: () => void;
  bottles: BottleMessage[];
  onSelectCurrent: (zoneName: string) => void;
}

export const OceanMapModal: React.FC<OceanMapModalProps> = ({
  isOpen,
  onClose,
  bottles,
  onSelectCurrent
}) => {
  const [selectedZoneId, setSelectedZoneId] = useState<string>(CURRENT_ZONES[0].id);

  if (!isOpen) return null;

  const currentZone = CURRENT_ZONES.find(z => z.id === selectedZoneId) || CURRENT_ZONES[0];
  const bottlesInZone = bottles.filter(b => b.currentZone === currentZone.name);

  return (
    <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs flex items-center justify-center p-4 select-none">
      <div className="bg-slate-950 text-white rounded-2xl shadow-2xl max-w-3xl w-full max-h-[90vh] flex flex-col overflow-hidden border border-slate-800 animate-in fade-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-slate-900/60">
          <div className="flex items-center gap-2">
            <Compass className="w-5 h-5 text-cyan-400 animate-spin-slow" />
            <div>
              <h3 className="text-base font-bold text-white">
                全球洋流航圖與漂流瓶分佈軌跡
              </h3>
              <p className="text-xs text-slate-400">
                觀測世界五大水系洋流溫度、流速與瓶中信即時漂移方向
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Ocean Map Visualization Canvas */}
        <div className="p-6 overflow-y-auto space-y-6">
          {/* Stylized Ocean World Graphic */}
          <div className="relative h-48 sm:h-64 rounded-xl bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 border border-slate-800 overflow-hidden flex items-center justify-center">
            {/* Grid Coordinates Overlay */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:2.5rem_2.5rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-40" />

            {/* Glowing Current Nodes on Map */}
            <div className="relative z-10 w-full max-w-lg px-4 flex flex-wrap items-center justify-around gap-4">
              {CURRENT_ZONES.map((zone) => {
                const isSelected = selectedZoneId === zone.id;
                const count = bottles.filter(b => b.currentZone === zone.name).length;
                return (
                  <button
                    key={zone.id}
                    type="button"
                    onClick={() => setSelectedZoneId(zone.id)}
                    className={`group relative p-3 rounded-xl border transition-all cursor-pointer text-left ${
                      isSelected
                        ? 'bg-cyan-950/80 border-cyan-400 ring-2 ring-cyan-500/30'
                        : 'bg-slate-900/60 border-slate-700 hover:border-slate-500'
                    }`}
                  >
                    <div className="flex items-center gap-1.5 text-xs font-bold text-white">
                      <span className="w-2 h-2 rounded-full animate-ping" style={{ backgroundColor: zone.color }} />
                      <span>{zone.name}</span>
                    </div>
                    <div className="mt-1 flex items-center justify-between gap-3 text-[11px] font-mono text-slate-400">
                      <span>{zone.waterTemp}</span>
                      <span className="text-cyan-300 font-bold">{count} 只瓶子</span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Selected Current Detail Panel */}
          <div className="p-5 rounded-xl bg-slate-900 border border-slate-800 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-800">
              <div>
                <span className="text-xs font-mono text-cyan-400 uppercase tracking-wider font-semibold">
                  洋流觀測站 · CURRENT OBSERVATION
                </span>
                <h4 className="text-lg font-bold text-white mt-0.5">
                  {currentZone.name}
                </h4>
              </div>

              <div className="flex items-center gap-4 text-xs font-mono text-slate-300">
                <span className="flex items-center gap-1">
                  <Thermometer className="w-3.5 h-3.5 text-rose-400" />
                  水溫：{currentZone.waterTemp}
                </span>
                <span className="flex items-center gap-1">
                  <Wind className="w-3.5 h-3.5 text-cyan-400" />
                  流速：{currentZone.speed}
                </span>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              {currentZone.description}
            </p>

            {/* Bottles Currently in this Ocean Current */}
            <div className="pt-2">
              <div className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2.5">
                此洋流中正在漂流的信件 ({bottlesInZone.length})
              </div>

              {bottlesInZone.length === 0 ? (
                <div className="text-xs text-slate-500 py-3">
                  目前這片海域安靜無波，尚無漂流中的瓶子。
                </div>
              ) : (
                <div className="space-y-2">
                  {bottlesInZone.map((b) => (
                    <div
                      key={b.id}
                      className="p-3 rounded-lg bg-slate-850 border border-slate-800 text-xs flex items-center justify-between"
                    >
                      <div>
                        <div className="font-semibold text-white">{b.title}</div>
                        <div className="text-slate-400 text-[11px] mt-0.5">
                          寄件人：{b.authorNickname} · 已航行 {b.driftMiles} 海里
                        </div>
                      </div>
                      <span className="text-cyan-400 text-xs font-mono">
                        {b.replies.length} 則回音
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
