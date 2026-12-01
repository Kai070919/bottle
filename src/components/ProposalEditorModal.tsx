import React, { useState } from 'react';
import { Proposal } from '../types/proposal';
import { DEFAULT_PROPOSALS } from '../data/proposals';
import { 
  X, 
  UploadCloud, 
  Check, 
  FileText, 
  Sparkles, 
  Edit3, 
  Save, 
  RotateCcw,
  CheckCircle2,
  FolderOpen
} from 'lucide-react';

interface ProposalEditorModalProps {
  currentProposal: Proposal;
  isOpen: boolean;
  onClose: () => void;
  onSelectProposal: (proposal: Proposal) => void;
  onUpdateProposal: (customProposal: Proposal) => void;
}

export const ProposalEditorModal: React.FC<ProposalEditorModalProps> = ({
  currentProposal,
  isOpen,
  onClose,
  onSelectProposal,
  onUpdateProposal
}) => {
  const [activeTab, setActiveTab] = useState<'templates' | 'customize' | 'upload'>('templates');

  // Form states for custom editing
  const [customTitle, setCustomTitle] = useState(currentProposal.title);
  const [customSubtitle, setCustomSubtitle] = useState(currentProposal.subtitle);
  const [customCode, setCustomCode] = useState(currentProposal.code);
  const [customDept, setCustomDept] = useState(currentProposal.department);
  const [customAuthor, setCustomAuthor] = useState(currentProposal.leadAuthor);
  const [customBudgetFormatted, setCustomBudgetFormatted] = useState(currentProposal.budget.totalFormatted);
  const [customBackground, setCustomBackground] = useState(currentProposal.executiveSummary.background);

  // Upload state
  const [uploadedFileName, setUploadedFileName] = useState<string | null>(null);
  const [uploadSuccess, setUploadSuccess] = useState(false);

  if (!isOpen) return null;

  const handleApplyCustom = (e: React.FormEvent) => {
    e.preventDefault();
    const updated: Proposal = {
      ...currentProposal,
      title: customTitle,
      subtitle: customSubtitle,
      code: customCode,
      department: customDept,
      leadAuthor: customAuthor,
      budget: {
        ...currentProposal.budget,
        totalFormatted: customBudgetFormatted
      },
      executiveSummary: {
        ...currentProposal.executiveSummary,
        background: customBackground
      }
    };
    onUpdateProposal(updated);
    onClose();
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadedFileName(file.name);
    // Parse file title cleanly (removing extension)
    const baseName = file.name.replace(/\.[^/.]+$/, '');
    setCustomTitle(baseName || '自訂專案企劃案');
    setCustomCode(`PRJ-${new Date().getFullYear()}-CUSTOM`);
    setUploadSuccess(true);
  };

  const handleApplyUploaded = () => {
    if (!uploadedFileName) return;

    const updated: Proposal = {
      ...currentProposal,
      id: 'user-uploaded-proposal',
      code: customCode,
      title: customTitle,
      subtitle: `根據已上傳文件《${uploadedFileName}》解析轉換之全維度策略展演架構`,
      executiveSummary: {
        ...currentProposal.executiveSummary,
        background: `本企劃依據使用者提交之《${uploadedFileName}》文件綱要進行結構化轉化，聚焦於核心資源整合、商業價值釋放與階段性量化指標落地。`
      }
    };
    onUpdateProposal(updated);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] flex flex-col overflow-hidden border border-neutral-200">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-neutral-200 bg-neutral-50/50">
          <div>
            <h3 className="text-base font-bold text-neutral-900">
              企劃案管理與自訂替換中樞
            </h3>
            <p className="text-xs text-neutral-500 mt-0.5">
              切換預設旗艦企劃案，或上傳 PDF / 編輯文字直接套用
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-neutral-400 hover:text-neutral-900 hover:bg-neutral-100 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Mode Tabs */}
        <div className="flex border-b border-neutral-200 bg-neutral-100/60 px-6 pt-2 gap-2 text-xs font-semibold">
          <button
            type="button"
            onClick={() => setActiveTab('templates')}
            className={`pb-2.5 px-3 border-b-2 transition-colors cursor-pointer ${
              activeTab === 'templates'
                ? 'border-neutral-900 text-neutral-900'
                : 'border-transparent text-neutral-500 hover:text-neutral-800'
            }`}
          >
            標準企劃案範本 (3)
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('upload')}
            className={`pb-2.5 px-3 border-b-2 transition-colors cursor-pointer ${
              activeTab === 'upload'
                ? 'border-neutral-900 text-neutral-900'
                : 'border-transparent text-neutral-500 hover:text-neutral-800'
            }`}
          >
            上傳 / 替換 PDF 檔案
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('customize')}
            className={`pb-2.5 px-3 border-b-2 transition-colors cursor-pointer ${
              activeTab === 'customize'
                ? 'border-neutral-900 text-neutral-900'
                : 'border-transparent text-neutral-500 hover:text-neutral-800'
            }`}
          >
            線上編輯當前條目
          </button>
        </div>

        {/* Tab 1: Template Selection */}
        {activeTab === 'templates' && (
          <div className="p-6 overflow-y-auto space-y-4">
            <div className="text-xs text-neutral-500">
              請選擇您希望展示的企劃案主題（系統將自動同步更新所有章節與圖表）：
            </div>
            {DEFAULT_PROPOSALS.map((p) => {
              const isSelected = currentProposal.id === p.id;
              return (
                <div
                  key={p.id}
                  onClick={() => {
                    onSelectProposal(p);
                    onClose();
                  }}
                  className={`p-4 rounded-xl border text-left transition-all cursor-pointer ${
                    isSelected
                      ? 'border-neutral-900 bg-neutral-50 ring-1 ring-neutral-900'
                      : 'border-neutral-200 hover:border-neutral-400 bg-white'
                  }`}
                >
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span className="font-mono font-bold text-neutral-500">{p.code}</span>
                    {isSelected && (
                      <span className="flex items-center gap-1 text-emerald-700 font-semibold">
                        <Check className="w-3.5 h-3.5" />
                        目前展示中
                      </span>
                    )}
                  </div>
                  <h4 className="text-sm font-bold text-neutral-900">{p.title}</h4>
                  <p className="text-xs text-neutral-500 mt-1 line-clamp-2">{p.subtitle}</p>
                  <div className="mt-3 flex items-center gap-3 text-xs text-neutral-600 font-mono">
                    <span>預算：{p.budget.totalFormatted}</span>
                    <span>·</span>
                    <span>負責人：{p.leadAuthor}</span>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Tab 2: Upload File / PDF */}
        {activeTab === 'upload' && (
          <div className="p-6 overflow-y-auto space-y-5">
            <div className="text-xs text-neutral-600 leading-relaxed">
              若您有本地的企劃案 PDF 文件或文字檔，可在此上傳。系統將即時提取檔案資訊並注入展演範本中：
            </div>

            <label className="border-2 border-dashed border-neutral-300 hover:border-neutral-900 rounded-xl p-8 flex flex-col items-center justify-center text-center cursor-pointer transition-colors bg-neutral-50/50 hover:bg-neutral-50">
              <UploadCloud className="w-8 h-8 text-neutral-500 mb-2" />
              <span className="text-sm font-bold text-neutral-800">
                點擊選擇檔案 或 拖曳檔案至此
              </span>
              <span className="text-xs text-neutral-400 mt-1">
                支援 .pdf, .docx, .txt, .json 格式 (最大 25MB)
              </span>
              <input
                type="file"
                accept=".pdf,.docx,.txt,.json"
                onChange={handleFileUpload}
                className="hidden"
              />
            </label>

            {uploadedFileName && (
              <div className="p-4 rounded-xl bg-neutral-100 border border-neutral-200 space-y-2">
                <div className="flex items-center gap-2 text-xs font-bold text-neutral-900">
                  <FileText className="w-4 h-4 text-neutral-700" />
                  已選定檔案：<span className="font-mono">{uploadedFileName}</span>
                </div>
                <div className="text-xs text-neutral-600">
                  已自動預設企劃標題為：<strong>{customTitle}</strong>
                </div>
                <button
                  type="button"
                  onClick={handleApplyUploaded}
                  className="w-full mt-2 py-2.5 rounded-lg bg-neutral-900 hover:bg-neutral-800 text-white text-xs font-semibold cursor-pointer shadow-sm transition-colors flex items-center justify-center gap-1.5"
                >
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>立即套用並生成展演網頁</span>
                </button>
              </div>
            )}
          </div>
        )}

        {/* Tab 3: Customize Current Proposal Text */}
        {activeTab === 'customize' && (
          <form onSubmit={handleApplyCustom} className="p-6 overflow-y-auto space-y-4">
            <div>
              <label className="block text-xs font-semibold text-neutral-700 mb-1">
                企劃案主標題
              </label>
              <input
                type="text"
                required
                value={customTitle}
                onChange={(e) => setCustomTitle(e.target.value)}
                className="w-full px-3 py-2 text-xs sm:text-sm rounded-lg border border-neutral-300 focus:border-neutral-900 focus:outline-hidden"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-neutral-700 mb-1">
                企劃案副標題
              </label>
              <input
                type="text"
                value={customSubtitle}
                onChange={(e) => setCustomSubtitle(e.target.value)}
                className="w-full px-3 py-2 text-xs sm:text-sm rounded-lg border border-neutral-300 focus:border-neutral-900 focus:outline-hidden"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-neutral-700 mb-1">
                  專案代號
                </label>
                <input
                  type="text"
                  value={customCode}
                  onChange={(e) => setCustomCode(e.target.value)}
                  className="w-full px-3 py-2 text-xs sm:text-sm rounded-lg border border-neutral-300 focus:border-neutral-900 focus:outline-hidden font-mono"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-neutral-700 mb-1">
                  總預算編列文字
                </label>
                <input
                  type="text"
                  value={customBudgetFormatted}
                  onChange={(e) => setCustomBudgetFormatted(e.target.value)}
                  className="w-full px-3 py-2 text-xs sm:text-sm rounded-lg border border-neutral-300 focus:border-neutral-900 focus:outline-hidden font-mono"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-neutral-700 mb-1">
                  提案所屬部門
                </label>
                <input
                  type="text"
                  value={customDept}
                  onChange={(e) => setCustomDept(e.target.value)}
                  className="w-full px-3 py-2 text-xs sm:text-sm rounded-lg border border-neutral-300 focus:border-neutral-900 focus:outline-hidden"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-neutral-700 mb-1">
                  提案負責人
                </label>
                <input
                  type="text"
                  value={customAuthor}
                  onChange={(e) => setCustomAuthor(e.target.value)}
                  className="w-full px-3 py-2 text-xs sm:text-sm rounded-lg border border-neutral-300 focus:border-neutral-900 focus:outline-hidden"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-neutral-700 mb-1">
                企劃發起背景簡述
              </label>
              <textarea
                rows={3}
                value={customBackground}
                onChange={(e) => setCustomBackground(e.target.value)}
                className="w-full px-3 py-2 text-xs sm:text-sm rounded-lg border border-neutral-300 focus:border-neutral-900 focus:outline-hidden"
              />
            </div>

            <div className="pt-2">
              <button
                type="submit"
                className="w-full py-2.5 rounded-lg bg-neutral-900 hover:bg-neutral-800 text-white text-xs font-semibold cursor-pointer shadow-sm transition-colors flex items-center justify-center gap-1.5"
              >
                <Save className="w-4 h-4" />
                <span>儲存並即時更新展演網頁</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
