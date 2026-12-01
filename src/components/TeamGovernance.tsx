import React, { useState } from 'react';
import { Proposal, TeamMember } from '../types/proposal';
import { Users, FileCheck2, Send, CheckCircle, Award } from 'lucide-react';

interface TeamGovernanceProps {
  team: Proposal['team'];
  proposalCode: string;
}

export const TeamGovernance: React.FC<TeamGovernanceProps> = ({ team, proposalCode }) => {
  const [reviewerName, setReviewerName] = useState('');
  const [reviewerDept, setReviewerDept] = useState('');
  const [decision, setDecision] = useState<'approved' | 'conditional' | 'revisions'>('approved');
  const [feedback, setFeedback] = useState('');
  const [submittedSignature, setSubmittedSignature] = useState<{
    name: string;
    dept: string;
    decision: string;
    time: string;
  } | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewerName.trim()) return;

    const decisionText =
      decision === 'approved'
        ? '正式核准通過 (Approved)'
        : decision === 'conditional'
        ? '附帶條件通過 (Conditional)'
        : '建議調整重審 (Revisions)';

    setSubmittedSignature({
      name: reviewerName,
      dept: reviewerDept || '專案審核委員會',
      decision: decisionText,
      time: new Date().toLocaleDateString('zh-TW', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit'
      })
    });
  };

  return (
    <section id="team-governance" className="py-16 bg-white border-b border-neutral-200">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="max-w-3xl">
          <div className="text-xs font-mono font-semibold tracking-wider text-neutral-500 uppercase">
            09. 組織治理與審核推進
          </div>
          <h2 className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight text-neutral-900">
            專案執行團隊與決策審核簽署
          </h2>
          <p className="mt-3 text-neutral-600 leading-relaxed text-base">
            由具備深厚跨領域實戰經驗之核心主導團隊護航，確保戰略意圖在執行端不走樣、精準落地。
          </p>
        </div>

        {/* Team Grid */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {team.map((member, idx) => (
            <div
              key={idx}
              className="p-6 rounded-xl bg-neutral-50 border border-neutral-200 shadow-xs flex flex-col justify-between"
            >
              <div>
                <div className="w-10 h-10 rounded-full bg-neutral-900 text-white font-bold flex items-center justify-center text-sm font-mono mb-4">
                  {member.name.slice(0, 1)}
                </div>
                <h3 className="text-lg font-bold text-neutral-900">
                  {member.name}
                </h3>
                <div className="text-xs font-semibold text-neutral-600 mt-0.5">
                  {member.role}
                </div>
                <div className="mt-4 pt-3 border-t border-neutral-200 text-xs text-neutral-600">
                  <span className="font-semibold text-neutral-800">負責權責：</span>
                  <p className="mt-0.5 text-neutral-500">{member.responsibility}</p>
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-neutral-200 text-xs text-neutral-500">
                <span className="font-semibold text-neutral-700">資歷背景：</span>
                <p className="mt-0.5 line-clamp-3">{member.experience}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Interactive Proposal Sign-Off / Approval Form */}
        <div className="mt-12 p-6 sm:p-8 rounded-xl bg-white border border-neutral-200 shadow-sm max-w-3xl">
          <div className="flex items-center gap-2.5 text-xs font-mono text-neutral-500 uppercase tracking-wider mb-2">
            <FileCheck2 className="w-4 h-4 text-neutral-800" />
            企劃審議簽核表單 (Executive Sign-Off Panel)
          </div>
          <h3 className="text-xl font-bold text-neutral-900">
            線上專案覆核與裁決反饋
          </h3>
          <p className="mt-1 text-xs text-neutral-500">
            對應專案代號：<span className="font-mono font-semibold text-neutral-800">{proposalCode}</span>
          </p>

          {submittedSignature ? (
            <div className="mt-6 p-5 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-900 space-y-2">
              <div className="flex items-center gap-2 font-bold text-sm text-emerald-800">
                <CheckCircle className="w-4 h-4 text-emerald-600" />
                已成功登記企劃審核簽署意見！
              </div>
              <div className="text-xs space-y-1 text-emerald-800/90 pt-1 font-mono">
                <div>簽署人員：{submittedSignature.name}（{submittedSignature.dept}）</div>
                <div>審決結果：{submittedSignature.decision}</div>
                <div>簽核時戳：{submittedSignature.time}</div>
              </div>
              <button
                type="button"
                onClick={() => setSubmittedSignature(null)}
                className="mt-3 text-xs text-emerald-700 underline font-semibold cursor-pointer"
              >
                重新填寫或追加簽核意見
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-neutral-700 mb-1.5">
                    審核人姓名 / 職稱 *
                  </label>
                  <input
                    type="text"
                    required
                    value={reviewerName}
                    onChange={(e) => setReviewerName(e.target.value)}
                    placeholder="例如：王審查委員 / 處長"
                    className="w-full px-3.5 py-2 text-xs sm:text-sm rounded-lg border border-neutral-300 focus:outline-hidden focus:border-neutral-900 bg-neutral-50 focus:bg-white transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-neutral-700 mb-1.5">
                    所屬單位 / 決策部門
                  </label>
                  <input
                    type="text"
                    value={reviewerDept}
                    onChange={(e) => setReviewerDept(e.target.value)}
                    placeholder="例如：營運委員會 / 財務處"
                    className="w-full px-3.5 py-2 text-xs sm:text-sm rounded-lg border border-neutral-300 focus:outline-hidden focus:border-neutral-900 bg-neutral-50 focus:bg-white transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-neutral-700 mb-1.5">
                  審議決策結果
                </label>
                <div className="grid grid-cols-3 gap-2">
                  <button
                    type="button"
                    onClick={() => setDecision('approved')}
                    className={`py-2 px-3 text-xs font-medium rounded-lg border transition-colors cursor-pointer text-center ${
                      decision === 'approved'
                        ? 'border-neutral-900 bg-neutral-900 text-white'
                        : 'border-neutral-200 bg-neutral-50 text-neutral-700 hover:bg-neutral-100'
                    }`}
                  >
                    核准立項
                  </button>
                  <button
                    type="button"
                    onClick={() => setDecision('conditional')}
                    className={`py-2 px-3 text-xs font-medium rounded-lg border transition-colors cursor-pointer text-center ${
                      decision === 'conditional'
                        ? 'border-neutral-900 bg-neutral-900 text-white'
                        : 'border-neutral-200 bg-neutral-50 text-neutral-700 hover:bg-neutral-100'
                    }`}
                  >
                    附條件通過
                  </button>
                  <button
                    type="button"
                    onClick={() => setDecision('revisions')}
                    className={`py-2 px-3 text-xs font-medium rounded-lg border transition-colors cursor-pointer text-center ${
                      decision === 'revisions'
                        ? 'border-neutral-900 bg-neutral-900 text-white'
                        : 'border-neutral-200 bg-neutral-50 text-neutral-700 hover:bg-neutral-100'
                    }`}
                  >
                    退回修訂
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-neutral-700 mb-1.5">
                  決策簽核意見 / 指示事項 (選填)
                </label>
                <textarea
                  rows={3}
                  value={feedback}
                  onChange={(e) => setFeedback(e.target.value)}
                  placeholder="請在此輸入對預算配置、時程安排或 KPI 具體落實之補充要求..."
                  className="w-full px-3.5 py-2 text-xs sm:text-sm rounded-lg border border-neutral-300 focus:outline-hidden focus:border-neutral-900 bg-neutral-50 focus:bg-white transition-colors"
                />
              </div>

              <button
                type="submit"
                className="flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-neutral-900 hover:bg-neutral-800 rounded-lg shadow-sm transition-colors cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" />
                <span>提交簽核登記</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};
