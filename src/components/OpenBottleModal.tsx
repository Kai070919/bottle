import React, { useState } from 'react';
import { BottleMessage } from '../types/driftBottle';
import { soundSystem } from '../utils/audio';
import { 
  X, 
  Heart, 
  Send, 
  Bookmark, 
  Waves, 
  Compass, 
  MessageSquare, 
  Check, 
  Sparkles,
  Share2
} from 'lucide-react';

interface OpenBottleModalProps {
  bottle: BottleMessage | null;
  isOpen: boolean;
  onClose: () => void;
  onLikeBottle: (bottleId: string) => void;
  onReplyBottle: (bottleId: string, replyContent: string, senderName: string) => void;
  onSaveToBeach: (bottle: BottleMessage) => void;
}

export const OpenBottleModal: React.FC<OpenBottleModalProps> = ({
  bottle,
  isOpen,
  onClose,
  onLikeBottle,
  onReplyBottle,
  onSaveToBeach
}) => {
  const [replyText, setReplyText] = useState('');
  const [senderName, setSenderName] = useState('');
  const [isLiked, setIsLiked] = useState(false);
  const [isSaved, setIsSaved] = useState(false);
  const [showReplyForm, setShowReplyForm] = useState(false);
  const [replySuccess, setReplySuccess] = useState(false);

  if (!isOpen || !bottle) return null;

  // Visual paper styles matching author choice
  const paperTheme = {
    parchment: 'bg-amber-50/90 text-amber-950 border-amber-200',
    ocean_breeze: 'bg-cyan-50/90 text-cyan-950 border-cyan-200',
    midnight_star: 'bg-slate-900 text-slate-100 border-slate-700',
    sunset_glow: 'bg-rose-50/90 text-rose-950 border-rose-200',
    minimal_white: 'bg-white text-neutral-900 border-neutral-200'
  }[bottle.stationery] || 'bg-amber-50 text-amber-950';

  const handleLike = () => {
    if (!isLiked) {
      soundSystem.playChimeSound();
      setIsLiked(true);
      onLikeBottle(bottle.id);
    }
  };

  const handleSave = () => {
    setIsSaved(true);
    soundSystem.playChimeSound();
    onSaveToBeach(bottle);
  };

  const handleSendReply = (e: React.FormEvent) => {
    e.preventDefault();
    if (!replyText.trim()) return;

    soundSystem.playCorkSound();
    onReplyBottle(bottle.id, replyText.trim(), senderName.trim() || '海灘訪客');
    setReplyText('');
    setReplySuccess(true);
    setTimeout(() => {
      setReplySuccess(false);
      setShowReplyForm(false);
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4 select-none">
      <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[92vh] flex flex-col overflow-hidden border border-neutral-200 animate-in fade-in zoom-in-95 duration-200">
        {/* Top Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-neutral-100 bg-neutral-50/60">
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono text-cyan-700 bg-cyan-100/70 px-2 py-0.5 rounded border border-cyan-200">
              {bottle.currentZone}
            </span>
            <span className="text-xs text-neutral-400">·</span>
            <span className="text-xs text-neutral-500 font-mono">
              已漂流 {bottle.driftMiles.toLocaleString()} 海里
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-neutral-400 hover:text-neutral-900 hover:bg-neutral-100 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Scrollable Letter Canvas */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* Parchment Styled Letter */}
          <div className={`p-6 sm:p-8 rounded-2xl border shadow-sm relative ${paperTheme}`}>
            {/* Wax Seal in Top-Right Corner */}
            <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-red-800 text-amber-200 flex items-center justify-center shadow-md border-2 border-red-900 text-base">
              {bottle.waxSeal === 'anchor' ? '⚓' : bottle.waxSeal === 'star' ? '⭐' : bottle.waxSeal === 'heart' ? '💖' : bottle.waxSeal === 'moon' ? '🌙' : '🪶'}
            </div>

            {/* Letter Header */}
            <div className="pb-4 border-b border-black/10 pr-12">
              <h2 className="text-xl sm:text-2xl font-bold tracking-tight">
                {bottle.title}
              </h2>
              <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs opacity-70 font-medium">
                <span>寄信人：{bottle.authorNickname}</span>
                <span>·</span>
                <span>投放時間：{bottle.createdAt}</span>
              </div>
            </div>

            {/* Letter Content */}
            <div className="mt-6 text-sm sm:text-base leading-relaxed whitespace-pre-line font-serif">
              {bottle.content}
            </div>

            {/* Letter Footer Signature */}
            <div className="mt-8 pt-4 border-t border-black/10 flex items-center justify-between text-xs opacity-70">
              <span>封緘：願此信遇見善良溫暖之人</span>
              <span className="font-mono"># {bottle.id.slice(-6)}</span>
            </div>
          </div>

          {/* Social Responses Bar (Wave / Hearts / Save / Reply) */}
          <div className="flex flex-wrap items-center justify-between gap-3 p-4 rounded-xl bg-neutral-50 border border-neutral-200">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleLike}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all cursor-pointer ${
                  isLiked
                    ? 'bg-rose-50 border-rose-200 text-rose-600'
                    : 'bg-white border-neutral-200 text-neutral-700 hover:bg-neutral-100'
                }`}
              >
                <Heart className={`w-3.5 h-3.5 ${isLiked ? 'fill-rose-500 text-rose-500' : ''}`} />
                <span>{isLiked ? '已送出浪花' : '送一朵浪花'}</span>
                <span className="font-mono font-bold text-neutral-500">
                  ({bottle.likesCount + (isLiked ? 1 : 0)})
                </span>
              </button>

              <button
                type="button"
                onClick={handleSave}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all cursor-pointer ${
                  isSaved
                    ? 'bg-amber-50 border-amber-200 text-amber-700'
                    : 'bg-white border-neutral-200 text-neutral-700 hover:bg-neutral-100'
                }`}
              >
                <Bookmark className={`w-3.5 h-3.5 ${isSaved ? 'fill-amber-500 text-amber-500' : ''}`} />
                <span>{isSaved ? '已珍藏' : '珍藏此瓶'}</span>
              </button>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setShowReplyForm(!showReplyForm)}
                className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-neutral-900 hover:bg-neutral-800 text-white transition-colors cursor-pointer"
              >
                <MessageSquare className="w-3.5 h-3.5" />
                <span>寫回信塞入瓶中</span>
              </button>
            </div>
          </div>

          {/* Interactive Reply Writing Box */}
          {showReplyForm && (
            <div className="p-5 rounded-xl bg-white border border-neutral-300 shadow-sm space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-700 flex items-center gap-1.5">
                <Send className="w-3.5 h-3.5 text-cyan-600" />
                寫一段溫暖的回信（將塞回瓶中一同漂流）
              </h4>

              {replySuccess ? (
                <div className="p-4 rounded-lg bg-emerald-50 text-emerald-800 text-xs font-semibold flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-600" />
                  回信已塞入玻璃瓶並重新封蠟，隨著洋流漂向遠方！
                </div>
              ) : (
                <form onSubmit={handleSendReply} className="space-y-3">
                  <input
                    type="text"
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder="你的匿名稱呼（例如：海風信差、在基隆看海的人）"
                    className="w-full px-3.5 py-2 text-xs rounded-lg border border-neutral-300 focus:border-neutral-900 focus:outline-hidden"
                  />

                  <textarea
                    rows={3}
                    required
                    value={replyText}
                    onChange={(e) => setReplyText(e.target.value)}
                    placeholder="寫下一句安慰、一段祝福、或者你當下的生活心情..."
                    className="w-full px-3.5 py-2 text-xs sm:text-sm rounded-lg border border-neutral-300 focus:border-neutral-900 focus:outline-hidden leading-relaxed"
                  />

                  <div className="flex justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => setShowReplyForm(false)}
                      className="px-3 py-1.5 text-xs text-neutral-600 hover:text-neutral-900 cursor-pointer"
                    >
                      取消
                    </button>
                    <button
                      type="submit"
                      className="px-4 py-1.5 text-xs font-semibold rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white cursor-pointer shadow-xs"
                    >
                      塞入瓶中拋回大海
                    </button>
                  </div>
                </form>
              )}
            </div>
          )}

          {/* Existing Replies in the Bottle */}
          {bottle.replies && bottle.replies.length > 0 && (
            <div className="space-y-3">
              <div className="text-xs font-bold uppercase tracking-wider text-neutral-500">
                瓶中已有的旅人回信 ({bottle.replies.length})
              </div>
              <div className="space-y-2.5">
                {bottle.replies.map((reply) => (
                  <div
                    key={reply.id}
                    className="p-3.5 rounded-xl bg-neutral-50 border border-neutral-200 text-xs text-neutral-700"
                  >
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="font-bold text-neutral-900 flex items-center gap-1.5">
                        <span>{reply.senderAvatar}</span>
                        <span>{reply.sender}</span>
                      </span>
                      <span className="text-[11px] text-neutral-400 font-mono">
                        {reply.createdAt}
                      </span>
                    </div>
                    <p className="leading-relaxed">{reply.content}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Modal Bottom Actions */}
        <div className="px-6 py-3.5 bg-neutral-50 border-t border-neutral-200 flex items-center justify-between text-xs">
          <span className="text-neutral-500">
            點擊「放歸大海」讓這只瓶子繼續在世界洋流中旅行
          </span>
          <button
            type="button"
            onClick={() => {
              soundSystem.playSplashSound();
              onClose();
            }}
            className="flex items-center gap-1 px-4 py-2 rounded-lg bg-neutral-900 hover:bg-neutral-800 text-white font-semibold transition-colors cursor-pointer"
          >
            <Waves className="w-3.5 h-3.5 text-cyan-300" />
            <span>放歸大海 (Release to Ocean)</span>
          </button>
        </div>
      </div>
    </div>
  );
};
