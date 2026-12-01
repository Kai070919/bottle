import React, { useState } from 'react';
import { BottleType, BottleMood, Stationery, WaxSeal, BottleMessage } from '../types/driftBottle';
import { CURRENT_ZONES } from '../data/driftData';
import { soundSystem } from '../utils/audio';
import { 
  X, 
  Send, 
  Sparkles, 
  FileText, 
  Heart, 
  Moon, 
  Compass, 
  Smile, 
  Check, 
  Waves
} from 'lucide-react';

interface ThrowBottleModalProps {
  isOpen: boolean;
  onClose: () => void;
  onThrowSuccess: (newBottle: BottleMessage) => void;
}

export const ThrowBottleModal: React.FC<ThrowBottleModalProps> = ({
  isOpen,
  onClose,
  onThrowSuccess
}) => {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [nickname, setNickname] = useState('');
  const [type, setType] = useState<BottleType>('whisper');
  const [mood, setMood] = useState<BottleMood>('hope');
  const [stationery, setStationery] = useState<Stationery>('parchment');
  const [waxSeal, setWaxSeal] = useState<WaxSeal>('feather');
  const [selectedZone, setSelectedZone] = useState<string>(CURRENT_ZONES[0].name);
  const [isThrowing, setIsThrowing] = useState(false);

  if (!isOpen) return null;

  const bottleTypes: { id: BottleType; label: string; icon: string }[] = [
    { id: 'whisper', label: '尋常心事', icon: '🍃' },
    { id: 'confession', label: '深夜告白', icon: '🌙' },
    { id: 'blessing', label: '溫暖祝福', icon: '💌' },
    { id: 'capsule', label: '時光膠囊', icon: '⏳' },
    { id: 'dream', label: '夢想願望', icon: '✨' }
  ];

  const moods: { id: BottleMood; label: string; color: string }[] = [
    { id: 'hope', label: '充滿希望', color: 'bg-emerald-50 text-emerald-700 border-emerald-200' },
    { id: 'peace', label: '寧靜沉澱', color: 'bg-cyan-50 text-cyan-700 border-cyan-200' },
    { id: 'sadness', label: '釋放難過', color: 'bg-blue-50 text-blue-700 border-blue-200' },
    { id: 'lost', label: '尋找方向', color: 'bg-amber-50 text-amber-700 border-amber-200' },
    { id: 'joy', label: '分享快樂', color: 'bg-rose-50 text-rose-700 border-rose-200' }
  ];

  const papers: { id: Stationery; name: string; bgClass: string; textClass: string }[] = [
    { id: 'parchment', name: '復古羊皮紙', bgClass: 'bg-amber-50 border-amber-300', textClass: 'text-amber-950' },
    { id: 'ocean_breeze', name: '蔚藍海風', bgClass: 'bg-cyan-50 border-cyan-200', textClass: 'text-cyan-950' },
    { id: 'midnight_star', name: '夜空星河', bgClass: 'bg-slate-900 border-slate-700', textClass: 'text-slate-100' },
    { id: 'sunset_glow', name: '夕暮微光', bgClass: 'bg-rose-50 border-rose-200', textClass: 'text-rose-950' },
    { id: 'minimal_white', name: '極簡純白', bgClass: 'bg-white border-neutral-200', textClass: 'text-neutral-900' }
  ];

  const seals: { id: WaxSeal; label: string; icon: string }[] = [
    { id: 'feather', label: '羽毛印', icon: '🪶' },
    { id: 'wave', label: '浪花印', icon: '🌊' },
    { id: 'star', label: '星芒印', icon: '⭐' },
    { id: 'heart', label: '愛心印', icon: '💖' },
    { id: 'moon', label: '新月印', icon: '🌙' },
    { id: 'anchor', label: '鐵錨印', icon: '⚓' }
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!content.trim()) return;

    setIsThrowing(true);
    soundSystem.playCorkSound();

    setTimeout(() => {
      soundSystem.playSplashSound();

      const newBottle: BottleMessage = {
        id: `bottle-${Date.now()}`,
        title: title.trim() || '無題的漂流信',
        content: content.trim(),
        type,
        mood,
        stationery,
        waxSeal,
        authorNickname: nickname.trim() || '海邊的旅人',
        createdAt: '剛剛',
        currentZone: selectedZone,
        driftMiles: 0,
        likesCount: 1,
        replies: [],
        isMine: true,
        bottleColor: '#38bdf8'
      };

      onThrowSuccess(newBottle);
      setIsThrowing(false);
      onClose();
    }, 800);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 select-none">
      <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[92vh] flex flex-col overflow-hidden border border-neutral-200 animate-in fade-in zoom-in-95 duration-200">
        {/* Modal Top Bar */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-neutral-100 bg-neutral-50/50">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-cyan-500 animate-ping" />
            <h3 className="text-base font-bold text-neutral-900">
              撰寫並扔出你的漂流瓶
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-neutral-400 hover:text-neutral-900 hover:bg-neutral-100 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* Step 1: Type Selection */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-neutral-600 mb-2">
              1. 選擇漂流瓶類型
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
              {bottleTypes.map((bt) => (
                <button
                  key={bt.id}
                  type="button"
                  onClick={() => setType(bt.id)}
                  className={`flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl border text-xs font-semibold transition-all cursor-pointer ${
                    type === bt.id
                      ? 'border-neutral-900 bg-neutral-900 text-white shadow-sm'
                      : 'border-neutral-200 bg-neutral-50 text-neutral-700 hover:bg-neutral-100'
                  }`}
                >
                  <span>{bt.icon}</span>
                  <span>{bt.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Step 2: Content Writing Area */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-neutral-600 mb-2">
              2. 寫下你想說的話 (匿名傾訴)
            </label>
            
            <div className="space-y-3">
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="信件主旨（例如：寫給三年後的自己、今天看見的日落...）"
                className="w-full px-4 py-2.5 text-sm rounded-xl border border-neutral-300 focus:border-neutral-900 focus:outline-hidden bg-neutral-50 focus:bg-white transition-colors"
              />

              <div className={`p-4 rounded-xl border transition-all ${papers.find(p => p.id === stationery)?.bgClass}`}>
                <textarea
                  required
                  rows={5}
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  placeholder="寫下你的秘密、心願、困惑、或是對某個人的祝福... 這裡沒有人認識你，大海會溫柔聆聽。"
                  className={`w-full text-sm bg-transparent border-0 resize-none focus:outline-hidden leading-relaxed ${
                    papers.find(p => p.id === stationery)?.textClass
                  }`}
                />
                <div className="flex items-center justify-between text-[11px] opacity-60 pt-2 border-t border-black/10">
                  <span>文字將被捲入玻璃瓶，密封後拋向公海</span>
                  <span>{content.length} 字</span>
                </div>
              </div>
            </div>
          </div>

          {/* Step 3: Choose Stationery & Wax Seal */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-neutral-600 mb-2">
                3. 信紙材質風格
              </label>
              <div className="grid grid-cols-2 gap-2">
                {papers.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setStationery(p.id)}
                    className={`py-2 px-3 rounded-lg border text-xs font-medium transition-all cursor-pointer text-left ${
                      stationery === p.id
                        ? 'border-neutral-900 bg-neutral-100 font-bold text-neutral-900'
                        : 'border-neutral-200 text-neutral-600 hover:bg-neutral-50'
                    }`}
                  >
                    {p.name}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-neutral-600 mb-2">
                4. 軟木塞封蠟標記
              </label>
              <div className="grid grid-cols-3 gap-2">
                {seals.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setWaxSeal(s.id)}
                    className={`flex items-center justify-center gap-1 py-2 px-2.5 rounded-lg border text-xs transition-all cursor-pointer ${
                      waxSeal === s.id
                        ? 'border-neutral-900 bg-neutral-100 font-bold text-neutral-900'
                        : 'border-neutral-200 text-neutral-600 hover:bg-neutral-50'
                    }`}
                  >
                    <span>{s.icon}</span>
                    <span>{s.label}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Step 4: Nickname & Ocean Current */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-neutral-600 mb-1.5">
                寄信人匿名稱呼
              </label>
              <input
                type="text"
                value={nickname}
                onChange={(e) => setNickname(e.target.value)}
                placeholder="例如：深夜的信差、看海的人..."
                className="w-full px-3.5 py-2 text-xs sm:text-sm rounded-lg border border-neutral-300 focus:border-neutral-900 focus:outline-hidden"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-neutral-600 mb-1.5">
                投放目標洋流
              </label>
              <select
                value={selectedZone}
                onChange={(e) => setSelectedZone(e.target.value)}
                className="w-full px-3.5 py-2 text-xs sm:text-sm rounded-lg border border-neutral-300 focus:border-neutral-900 focus:outline-hidden bg-white"
              >
                {CURRENT_ZONES.map((zone) => (
                  <option key={zone.id} value={zone.name}>
                    {zone.name} ({zone.waterTemp})
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Bottom Button */}
          <div className="pt-2">
            <button
              type="submit"
              disabled={isThrowing || !content.trim()}
              className="w-full py-3.5 rounded-xl bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold text-sm shadow-lg shadow-cyan-900/20 transition-all cursor-pointer flex items-center justify-center gap-2"
            >
              {isThrowing ? (
                <>
                  <Waves className="w-4 h-4 animate-spin" />
                  <span>塞緊木塞，拋向波濤洶湧的大海...</span>
                </>
              ) : (
                <>
                  <Send className="w-4 h-4" />
                  <span>封裝木塞 · 拋向大海 (Throw into Ocean)</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
