import React from 'react';
import { OceanScene } from '../types/driftBottle';
import { 
  Waves, 
  Volume2, 
  VolumeX, 
  Sun, 
  Sunset, 
  Moon, 
  Sparkles, 
  PlusCircle, 
  Compass, 
  Shell, 
  FolderHeart 
} from 'lucide-react';

interface BottleNavbarProps {
  currentScene: OceanScene;
  onSceneChange: (scene: OceanScene) => void;
  isAudioPlaying: boolean;
  onToggleAudio: () => void;
  onOpenThrow: () => void;
  onOpenMyBeach: () => void;
  onOpenMap: () => void;
  onOpenOracle: () => void;
  myBottlesCount: number;
}

export const BottleNavbar: React.FC<BottleNavbarProps> = ({
  currentScene,
  onSceneChange,
  isAudioPlaying,
  onToggleAudio,
  onOpenThrow,
  onOpenMyBeach,
  onOpenMap,
  onOpenOracle,
  myBottlesCount
}) => {
  return (
    <header className="sticky top-0 z-40 bg-[#075985]/75 backdrop-blur-md border-b border-cyan-400/25 text-white select-none shadow-sm shadow-cyan-900/20">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4 px-6 py-3.5">
        {/* Zone 1: Single clean brand wordmark */}
        <a href="#" className="flex items-center gap-2.5 text-lg font-bold tracking-tight text-white whitespace-nowrap shrink-0 hover:opacity-90 transition-opacity">
          <div className="w-8 h-8 rounded-full bg-cyan-500/20 border border-cyan-400/30 flex items-center justify-center text-cyan-300">
            <Waves className="w-4 h-4 animate-pulse" />
          </div>
          <span className="font-extrabold tracking-wide">星海漂流瓶</span>
          <span className="hidden sm:inline text-xs font-mono text-cyan-300/80 tracking-widest uppercase">
            Ocean Whispers
          </span>
        </a>

        {/* Zone 2: Clean single-line nav links */}
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-neutral-300">
          <button
            type="button"
            onClick={onOpenMap}
            className="flex items-center gap-1.5 hover:text-white transition-colors cursor-pointer whitespace-nowrap"
          >
            <Compass className="w-4 h-4 text-cyan-400" />
            <span>洋流航圖</span>
          </button>

          <button
            type="button"
            onClick={onOpenOracle}
            className="flex items-center gap-1.5 hover:text-white transition-colors cursor-pointer whitespace-nowrap"
          >
            <Shell className="w-4 h-4 text-amber-400" />
            <span>海潮籤詩</span>
          </button>

          <button
            type="button"
            onClick={onOpenMyBeach}
            className="flex items-center gap-1.5 hover:text-white transition-colors cursor-pointer whitespace-nowrap"
          >
            <FolderHeart className="w-4 h-4 text-rose-400" />
            <span>我的海灘</span>
            {myBottlesCount > 0 && (
              <span className="text-[10px] font-mono px-1.5 py-0.2 rounded-full bg-rose-500/30 text-rose-200 border border-rose-500/40">
                {myBottlesCount}
              </span>
            )}
          </button>
        </nav>

        {/* Zone 3: 1 primary action + compact ambient toggles */}
        <div className="flex items-center gap-2.5 shrink-0">
          {/* Scene selector */}
          <div className="flex items-center bg-white/10 p-1 rounded-lg border border-white/10 text-xs">
            <button
              type="button"
              onClick={() => onSceneChange('day')}
              className={`p-1.5 rounded-md transition-colors cursor-pointer ${currentScene === 'day' ? 'bg-white/20 text-white' : 'text-neutral-400 hover:text-white'}`}
              title="晨曦白晝"
            >
              <Sun className="w-3.5 h-3.5 text-amber-300" />
            </button>
            <button
              type="button"
              onClick={() => onSceneChange('sunset')}
              className={`p-1.5 rounded-md transition-colors cursor-pointer ${currentScene === 'sunset' ? 'bg-white/20 text-white' : 'text-neutral-400 hover:text-white'}`}
              title="夕陽暮色"
            >
              <Sunset className="w-3.5 h-3.5 text-orange-400" />
            </button>
            <button
              type="button"
              onClick={() => onSceneChange('night')}
              className={`p-1.5 rounded-md transition-colors cursor-pointer ${currentScene === 'night' ? 'bg-white/20 text-white' : 'text-neutral-400 hover:text-white'}`}
              title="靜夜月影"
            >
              <Moon className="w-3.5 h-3.5 text-indigo-300" />
            </button>
            <button
              type="button"
              onClick={() => onSceneChange('galaxy')}
              className={`p-1.5 rounded-md transition-colors cursor-pointer ${currentScene === 'galaxy' ? 'bg-white/20 text-white' : 'text-neutral-400 hover:text-white'}`}
              title="浩瀚星海"
            >
              <Sparkles className="w-3.5 h-3.5 text-cyan-300" />
            </button>
          </div>

          {/* Ambient Wave Sound Toggle */}
          <button
            type="button"
            onClick={onToggleAudio}
            className={`p-2 rounded-lg border transition-colors cursor-pointer ${
              isAudioPlaying 
                ? 'bg-cyan-500/20 text-cyan-300 border-cyan-400/30' 
                : 'bg-white/10 text-neutral-400 border-white/10 hover:text-white'
            }`}
            title={isAudioPlaying ? '關閉海浪聲' : '播放海潮白噪音'}
          >
            {isAudioPlaying ? <Volume2 className="w-4 h-4 animate-pulse" /> : <VolumeX className="w-4 h-4" />}
          </button>

          {/* Primary Action Button */}
          <button
            type="button"
            onClick={onOpenThrow}
            className="flex items-center gap-1.5 px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-lg bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white text-xs sm:text-sm font-semibold shadow-md shadow-cyan-900/30 transition-all cursor-pointer whitespace-nowrap active:scale-95"
          >
            <PlusCircle className="w-4 h-4" />
            <span>扔漂流瓶</span>
          </button>
        </div>
      </div>
    </header>
  );
};
