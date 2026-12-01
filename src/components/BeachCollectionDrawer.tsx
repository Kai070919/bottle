import React, { useState } from 'react';
import { BottleMessage, BeachTreasure } from '../types/driftBottle';
import { 
  X, 
  FolderHeart, 
  Send, 
  Bookmark, 
  Sparkles, 
  Shell, 
  Navigation, 
  Heart, 
  MessageCircle,
  Eye
} from 'lucide-react';

interface BeachCollectionDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  myThrownBottles: BottleMessage[];
  savedBottles: BottleMessage[];
  treasures: BeachTreasure[];
  onOpenBottle: (bottle: BottleMessage) => void;
}

export const BeachCollectionDrawer: React.FC<BeachCollectionDrawerProps> = ({
  isOpen,
  onClose,
  myThrownBottles,
  savedBottles,
  treasures,
  onOpenBottle
}) => {
  const [activeTab, setActiveTab] = useState<'thrown' | 'saved' | 'treasures'>('thrown');

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex justify-end select-none">
      <div className="bg-white w-full max-w-lg h-full shadow-2xl flex flex-col border-l border-neutral-200 animate-in slide-in-from-right duration-200">
        {/* Drawer Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-neutral-200 bg-neutral-50/60">
          <div className="flex items-center gap-2">
            <FolderHeart className="w-5 h-5 text-rose-500" />
            <h3 className="text-base font-bold text-neutral-900">
              我的海灘與心靈陳列架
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

        {/* Tab Navigation */}
        <div className="flex border-b border-neutral-200 bg-neutral-100/50 px-6 pt-2 gap-2 text-xs font-semibold">
          <button
            type="button"
            onClick={() => setActiveTab('thrown')}
            className={`pb-2.5 px-3 border-b-2 transition-colors cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'thrown'
                ? 'border-neutral-900 text-neutral-900'
                : 'border-transparent text-neutral-500 hover:text-neutral-800'
            }`}
          >
            <Send className="w-3.5 h-3.5" />
            <span>我扔出的瓶子 ({myThrownBottles.length})</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('saved')}
            className={`pb-2.5 px-3 border-b-2 transition-colors cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'saved'
                ? 'border-neutral-900 text-neutral-900'
                : 'border-transparent text-neutral-500 hover:text-neutral-800'
            }`}
          >
            <Bookmark className="w-3.5 h-3.5" />
            <span>珍藏與回信 ({savedBottles.length})</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('treasures')}
            className={`pb-2.5 px-3 border-b-2 transition-colors cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'treasures'
                ? 'border-neutral-900 text-neutral-900'
                : 'border-transparent text-neutral-500 hover:text-neutral-800'
            }`}
          >
            <Shell className="w-3.5 h-3.5" />
            <span>海灘珍寶 ({treasures.length})</span>
          </button>
        </div>

        {/* Content Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {/* Tab 1: My Thrown Bottles */}
          {activeTab === 'thrown' && (
            <div className="space-y-4">
              {myThrownBottles.length === 0 ? (
                <div className="text-center py-12 text-neutral-400 space-y-2">
                  <div className="text-3xl">🌊</div>
                  <p className="text-sm font-medium">你還沒有向大海扔過漂流瓶</p>
                  <p className="text-xs">點擊頂部「扔漂流瓶」，將心事裝入玻璃瓶交給遠方</p>
                </div>
              ) : (
                myThrownBottles.map((bottle) => (
                  <div
                    key={bottle.id}
                    onClick={() => onOpenBottle(bottle)}
                    className="p-4 rounded-xl border border-neutral-200 bg-white hover:border-neutral-400 shadow-xs transition-all cursor-pointer space-y-2.5"
                  >
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-mono text-cyan-700 bg-cyan-50 px-2 py-0.5 rounded border border-cyan-200">
                        {bottle.currentZone}
                      </span>
                      <span className="text-neutral-400 text-[11px] font-mono">
                        {bottle.createdAt}
                      </span>
                    </div>

                    <h4 className="text-sm font-bold text-neutral-900">
                      {bottle.title}
                    </h4>

                    <p className="text-xs text-neutral-500 line-clamp-2 leading-relaxed">
                      {bottle.content}
                    </p>

                    <div className="pt-2 border-t border-neutral-100 flex items-center justify-between text-xs text-neutral-500">
                      <div className="flex items-center gap-3 font-mono">
                        <span className="flex items-center gap-1 text-rose-600">
                          <Heart className="w-3 h-3 fill-rose-500" />
                          {bottle.likesCount}
                        </span>
                        <span className="flex items-center gap-1 text-blue-600">
                          <MessageCircle className="w-3 h-3" />
                          {bottle.replies.length} 封回信
                        </span>
                      </div>
                      <span className="text-[11px] text-neutral-400 font-mono">
                        已漂流 {bottle.driftMiles} 海里
                      </span>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}

          {/* Tab 2: Saved Bottles */}
          {activeTab === 'saved' && (
            <div className="space-y-4">
              {savedBottles.length === 0 ? (
                <div className="text-center py-12 text-neutral-400 space-y-2">
                  <div className="text-3xl">🐚</div>
                  <p className="text-sm font-medium">還沒有珍藏的漂流瓶</p>
                  <p className="text-xs">在海面撈起有共鳴的瓶子時，可點擊「珍藏此瓶」保存於此</p>
                </div>
              ) : (
                savedBottles.map((bottle) => (
                  <div
                    key={bottle.id}
                    onClick={() => onOpenBottle(bottle)}
                    className="p-4 rounded-xl border border-neutral-200 bg-white hover:border-neutral-400 shadow-xs transition-all cursor-pointer space-y-2"
                  >
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-neutral-600 font-medium">
                        來自：{bottle.authorNickname}
                      </span>
                      <span className="font-mono text-neutral-400 text-[11px]">
                        {bottle.currentZone}
                      </span>
                    </div>

                    <h4 className="text-sm font-bold text-neutral-900">
                      {bottle.title}
                    </h4>

                    <p className="text-xs text-neutral-500 line-clamp-2 leading-relaxed font-serif">
                      {bottle.content}
                    </p>

                    <div className="pt-2 border-t border-neutral-100 flex items-center justify-between text-xs text-neutral-400">
                      <span>包含 {bottle.replies.length} 則溫暖對話</span>
                      <span className="text-cyan-700 font-medium flex items-center gap-1">
                        <Eye className="w-3.5 h-3.5" />
                        展開閱讀
                      </span>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}

          {/* Tab 3: Beach Treasures Cabinet */}
          {activeTab === 'treasures' && (
            <div className="space-y-4">
              <div className="text-xs text-neutral-500">
                在每次撈海瓶時，都有機會邂逅海洋贈予你的天然寶藏：
              </div>

              <div className="grid grid-cols-1 gap-3">
                {treasures.map((t) => (
                  <div
                    key={t.id}
                    className="p-4 rounded-xl border border-neutral-200 bg-neutral-50/60 flex items-start gap-3.5"
                  >
                    <div className="text-2xl p-2.5 rounded-xl bg-white border border-neutral-200 shadow-xs shrink-0">
                      {t.icon}
                    </div>
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <h4 className="text-sm font-bold text-neutral-900">
                          {t.name}
                        </h4>
                        <span className={`text-[10px] font-semibold px-2 py-0.2 rounded-full ${
                          t.rarity === 'legendary'
                            ? 'bg-purple-100 text-purple-700 border border-purple-200'
                            : t.rarity === 'rare'
                            ? 'bg-blue-100 text-blue-700 border border-blue-200'
                            : 'bg-neutral-200 text-neutral-700'
                        }`}>
                          {t.rarity === 'legendary' ? '傳說級' : t.rarity === 'rare' ? '稀有珍藏' : '海灘常見'}
                        </span>
                      </div>
                      <p className="text-xs text-neutral-600 leading-relaxed">
                        {t.description}
                      </p>
                      <div className="text-[11px] text-neutral-400 font-mono pt-1">
                        拾獲地點：{t.discoveredAt}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
