import React from 'react';
import { OceanScene, BottleMessage } from '../types/driftBottle';
import { Sparkles, Waves, ArrowRight } from 'lucide-react';

interface OceanCanvasProps {
  scene: OceanScene;
  bottles: BottleMessage[];
  onCatchBottle: () => void;
  onOpenThrow: () => void;
  onSelectBottle: (bottle: BottleMessage) => void;
  isFishing: boolean;
}

export const OceanCanvas: React.FC<OceanCanvasProps> = ({
  scene,
  bottles,
  onCatchBottle,
  onOpenThrow,
  onSelectBottle,
  isFishing
}) => {
  // Pure ocean themes across different atmospheric times (all deep, expansive sea)
  const sceneThemes = {
    day: {
      sky: 'from-[#0284c7] via-[#0369a1] to-[#075985]',
      waveColor1: 'rgba(255, 255, 255, 0.35)',
      waveColor2: 'rgba(56, 189, 248, 0.45)',
      waveColor3: 'rgba(2, 132, 199, 0.85)',
      titleColor: 'text-white',
      descColor: 'text-cyan-100'
    },
    sunset: {
      sky: 'from-[#0f172a] via-[#0369a1] to-[#075985]',
      waveColor1: 'rgba(125, 211, 252, 0.35)',
      waveColor2: 'rgba(14, 165, 233, 0.45)',
      waveColor3: 'rgba(3, 105, 161, 0.9)',
      titleColor: 'text-white',
      descColor: 'text-cyan-100'
    },
    night: {
      sky: 'from-[#020617] via-[#0b1329] to-[#075985]',
      waveColor1: 'rgba(148, 163, 184, 0.25)',
      waveColor2: 'rgba(14, 165, 233, 0.35)',
      waveColor3: 'rgba(8, 47, 73, 0.95)',
      titleColor: 'text-white',
      descColor: 'text-slate-200'
    },
    galaxy: {
      sky: 'from-[#050515] via-[#0c1e3d] to-[#075985]',
      waveColor1: 'rgba(147, 197, 253, 0.35)',
      waveColor2: 'rgba(59, 130, 246, 0.45)',
      waveColor3: 'rgba(2, 6, 23, 0.95)',
      titleColor: 'text-white',
      descColor: 'text-cyan-200'
    }
  };

  const currentTheme = sceneThemes[scene] || sceneThemes.day;

  // Staggered positions for drift bottles floating directly on the ocean water
  const bottlePositions = [
    { left: '10%', bottom: '58px', delay: '0s', tilt: '-6deg' },
    { left: '28%', bottom: '82px', delay: '0.8s', tilt: '4deg' },
    { left: '48%', bottom: '52px', delay: '1.6s', tilt: '-4deg' },
    { left: '68%', bottom: '78px', delay: '1.2s', tilt: '6deg' },
    { left: '86%', bottom: '60px', delay: '0.4s', tilt: '-5deg' }
  ];

  return (
    <div className={`relative min-h-[85vh] w-full overflow-hidden bg-gradient-to-b ${currentTheme.sky} transition-all duration-1000 flex flex-col justify-between select-none`}>
      {/* Ocean Caustics & Gentle Water Shimmer Overlay */}
      <div className="absolute inset-0 ocean-caustics pointer-events-none z-0 opacity-70" />
      <div className="absolute inset-0 god-rays pointer-events-none z-0 opacity-50" />

      {/* Floating Ocean Plankton / Bioluminescent Sparks */}
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="ocean-bubble w-3 h-3 left-[15%] animate-[bubbleRise_8s_infinite_linear]" style={{ animationDelay: '0s' }} />
        <div className="ocean-bubble w-2 h-2 left-[38%] animate-[bubbleRise_10s_infinite_linear]" style={{ animationDelay: '3s' }} />
        <div className="ocean-bubble w-2.5 h-2.5 left-[62%] animate-[bubbleRise_9s_infinite_linear]" style={{ animationDelay: '1.5s' }} />
        <div className="ocean-bubble w-3 h-3 left-[82%] animate-[bubbleRise_11s_infinite_linear]" style={{ animationDelay: '4.5s' }} />
      </div>

      {/* Hero Atmosphere Title & Subtitle */}
      <div className="relative z-10 max-w-4xl mx-auto px-6 pt-14 text-center">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-xs text-white/95 mb-4 shadow-xs">
          <Sparkles className="w-3.5 h-3.5 text-cyan-300" />
          <span>浩瀚大洋 · 全球第 4,821 處深海波紋共振中</span>
        </div>

        <h1 className={`text-3xl sm:text-5xl md:text-6xl font-black tracking-tight ${currentTheme.titleColor} transition-colors drop-shadow-sm`}>
          將心事交給海洋，讓靈魂與遠方相遇
        </h1>
        <p className={`mt-4 text-sm sm:text-base md:text-lg max-w-2xl mx-auto ${currentTheme.descColor} transition-colors leading-relaxed drop-shadow-xs`}>
          廣袤的深藍海面，每一個漂流瓶都在洋流中隨波浮沉。在此扔下你的祕密與祝福，或在碧波之上撈起一段未知的溫暖心聲。
        </p>

        {/* Action Center in Ocean */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <button
            type="button"
            disabled={isFishing}
            onClick={onCatchBottle}
            className={`group flex items-center gap-2.5 px-6 py-3.5 rounded-xl font-bold text-sm sm:text-base text-neutral-900 bg-white hover:bg-neutral-100 shadow-xl shadow-black/20 hover:shadow-2xl transition-all cursor-pointer transform hover:-translate-y-0.5 active:translate-y-0 ${
              isFishing ? 'opacity-80 animate-pulse' : ''
            }`}
          >
            <div className="w-7 h-7 rounded-lg bg-cyan-100 flex items-center justify-center text-cyan-700 group-hover:rotate-12 transition-transform">
              <Waves className="w-4 h-4" />
            </div>
            <span>{isFishing ? '正在深海浪潮中打撈中...' : '撈一個漂流瓶 (Catch a Bottle)'}</span>
          </button>

          <button
            type="button"
            onClick={onOpenThrow}
            className="flex items-center gap-2 px-6 py-3.5 rounded-xl font-bold text-sm sm:text-base text-white bg-black/35 hover:bg-black/55 backdrop-blur-md border border-white/25 shadow-lg transition-all cursor-pointer transform hover:-translate-y-0.5 active:translate-y-0"
          >
            <span>扔出我的瓶子</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Expansive Ocean Surface With Realistically Floating Bottles */}
      <div className="relative w-full h-72 sm:h-88 mt-6 overflow-hidden z-20">
        {/* Wave Layer 1 (Deep background sea swell) */}
        <div
          className="absolute inset-x-0 bottom-16 h-48 opacity-65 pointer-events-none"
          style={{
            background: currentTheme.waveColor1,
            clipPath: 'path("M0,50 C200,100 450,10 700,60 C950,110 1200,20 1450,70 C1600,90 1800,40 2000,60 L2000,300 L0,300 Z")',
            animation: 'waveSlide 14s linear infinite'
          }}
        />

        {/* Floating Bottles Bobbing in the Ocean Water */}
        <div className="absolute inset-x-0 bottom-0 h-48 z-10 pointer-events-auto">
          {bottles.slice(0, 5).map((bottle, idx) => {
            const pos = bottlePositions[idx % bottlePositions.length];
            return (
              <div
                key={bottle.id}
                onClick={() => onSelectBottle(bottle)}
                className="absolute group flex flex-col items-center cursor-pointer transition-transform duration-300 hover:scale-115 bottle-sea-float"
                style={{
                  left: pos.left,
                  bottom: pos.bottom,
                  animationDelay: pos.delay
                }}
              >
                {/* Tooltip on Hover */}
                <div className="mb-2 text-center opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                  <span className="text-[11px] font-bold text-white bg-slate-900/85 backdrop-blur-md px-3 py-1 rounded-full border border-cyan-400/40 whitespace-nowrap shadow-xl">
                    {bottle.authorNickname} 的心事瓶
                  </span>
                </div>

                {/* Glass Bottle Body floating in water */}
                <div className="relative w-12 h-20 flex flex-col items-center drop-shadow-xl group-hover:drop-shadow-2xl">
                  {/* Wooden Cork */}
                  <div className="w-3.5 h-3 bg-amber-800 rounded-t-xs border border-amber-950 z-10" />
                  {/* Bottle Neck */}
                  <div className="w-4.5 h-3.5 bg-white/40 backdrop-blur-xs border border-white/50 border-t-0" />
                  {/* Translucent Glass Body with rolled parchment letter inside */}
                  <div 
                    className="w-12 h-14 rounded-2xl bg-white/35 backdrop-blur-md border border-white/60 relative overflow-hidden flex items-center justify-center shadow-inner"
                    style={{ borderColor: bottle.bottleColor }}
                  >
                    {/* Rolled Letter inside */}
                    <div className="w-6 h-9 rounded-sm bg-amber-100/90 border border-amber-300/80 shadow-xs rotate-6 flex flex-col items-center justify-center p-0.5">
                      <div className="w-3.5 h-0.5 bg-amber-500 mb-0.5 rounded-full" />
                      <div className="w-4 h-0.5 bg-amber-500/70 mb-0.5 rounded-full" />
                      <div className="w-3 h-0.5 bg-amber-500/50 rounded-full" />
                    </div>
                    {/* Sea water highlight on glass */}
                    <div className="absolute top-1 left-1.5 w-1.5 h-8 bg-white/65 rounded-full blur-[0.5px] -rotate-12" />
                    {/* Submerged water refraction gradient on bottom of bottle */}
                    <div className="absolute inset-x-0 bottom-0 h-4 bg-cyan-700/40 pointer-events-none" />
                  </div>
                </div>

                {/* Circular water ripple pulsing on the sea surface around the bottle */}
                <div className="bottle-water-ripple" />
              </div>
            );
          })}
        </div>

        {/* Wave Layer 2 (Rolling middle wave passing around bottles) */}
        <div
          className="absolute inset-x-0 bottom-8 h-40 opacity-75 pointer-events-none"
          style={{
            background: currentTheme.waveColor2,
            clipPath: 'path("M0,35 C250,-15 500,75 750,25 C1000,-15 1250,70 1500,25 C1750,-10 1900,60 2000,30 L2000,300 L0,300 Z")',
            animation: 'waveSlide 9s linear infinite reverse'
          }}
        />

        {/* Wave Layer 3 (Deep foreground ocean crest with sea foam) */}
        <div
          className="absolute inset-x-0 bottom-0 h-28 pointer-events-none"
          style={{
            background: currentTheme.waveColor3,
            clipPath: 'path("M0,25 C300,60 650,-10 950,40 C1300,80 1550,5 1800,35 C1900,45 1950,20 2000,35 L2000,300 L0,300 Z")',
            animation: 'waveSlide 7s linear infinite'
          }}
        />

        {/* Ocean Surface foam crest shimmer */}
        <div className="absolute inset-x-0 bottom-0 h-5 bg-gradient-to-t from-[#0369a1]/80 to-transparent pointer-events-none" />

        {/* Live Ocean Ticker */}
        <div className="absolute bottom-2 inset-x-0 z-30 px-6 text-center text-xs text-white/90 font-medium drop-shadow-sm flex items-center justify-center gap-2 pointer-events-none">
          <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
          <span>海洋實時動態：太平洋黑潮暖流正將 5 只心事瓶推向蔚藍公海...</span>
        </div>
      </div>

      {/* Slide wave animation */}
      <style>{`
        @keyframes waveSlide {
          0% { transform: translateX(0); }
          100% { transform: translateX(-80px); }
        }
      `}</style>
    </div>
  );
};
