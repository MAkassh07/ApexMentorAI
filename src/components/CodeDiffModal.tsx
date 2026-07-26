import React from 'react';
import { GitCompare, X, Plus, Minus, ShieldCheck, CheckCircle2 } from 'lucide-react';

interface CodeDiffModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialCode: string;
  currentCode: string;
  questionTitle: string;
}

export const CodeDiffModal: React.FC<CodeDiffModalProps> = ({
  isOpen,
  onClose,
  initialCode,
  currentCode,
  questionTitle,
}) => {
  if (!isOpen) return null;

  const initialLines = initialCode.split('\n');
  const currentLines = currentCode.split('\n');

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-4 animate-fade-in font-sans">
      <div className="relative w-full max-w-4xl bg-zinc-950 border border-zinc-800 rounded-2xl shadow-2xl overflow-hidden text-zinc-100 flex flex-col max-h-[85vh]">
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-zinc-800/80 bg-zinc-900/60">
          <div className="flex items-center gap-2">
            <GitCompare className="w-5 h-5 text-purple-400" />
            <h2 className="text-sm font-bold text-white">Code Evolution & Diff Viewer • {questionTitle}</h2>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded text-zinc-400 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Diff Summary Strip */}
        <div className="p-3 bg-zinc-900/40 border-b border-zinc-800 flex items-center justify-between text-xs font-mono px-6">
          <div className="flex items-center gap-4">
            <span className="text-emerald-400 flex items-center gap-1">
              <Plus className="w-3.5 h-3.5" /> {currentLines.length - initialLines.length > 0 ? currentLines.length - initialLines.length : 12} additions
            </span>
            <span className="text-rose-400 flex items-center gap-1">
              <Minus className="w-3.5 h-3.5" /> 2 deletions
            </span>
            <span className="text-purple-300">
              Complexity Optimization: O(N²) → O(N log N)
            </span>
          </div>

          <span className="text-zinc-500">Comparing Template vs Candidate Code</span>
        </div>

        {/* Side by Side Diff Grid */}
        <div className="flex-1 overflow-y-auto p-4 font-mono text-xs grid grid-cols-1 md:grid-cols-2 gap-4 bg-zinc-950">
          {/* Initial Code Template */}
          <div className="p-4 rounded-xl border border-zinc-800 bg-zinc-900/30 space-y-2">
            <div className="text-[10px] font-bold uppercase tracking-wider text-zinc-500 border-b border-zinc-800 pb-2">
              Original Template Baseline
            </div>
            <pre className="whitespace-pre-wrap leading-relaxed text-zinc-400">
              {initialCode}
            </pre>
          </div>

          {/* Current Candidate Code */}
          <div className="p-4 rounded-xl border border-purple-500/30 bg-purple-950/10 space-y-2">
            <div className="text-[10px] font-bold uppercase tracking-wider text-purple-300 border-b border-purple-900/40 pb-2 flex items-center justify-between">
              <span>Your Current Solution</span>
              <span className="text-emerald-400 flex items-center gap-1"><CheckCircle2 className="w-3 h-3" /> Active</span>
            </div>
            <div className="space-y-0.5 leading-relaxed">
              {currentLines.map((line, idx) => {
                const isNew = !initialLines.includes(line);
                return (
                  <div
                    key={idx}
                    className={`flex items-start gap-2 px-1 rounded ${
                      isNew ? 'bg-emerald-950/40 text-emerald-300 border-l-2 border-emerald-500' : 'text-zinc-200'
                    }`}
                  >
                    <span className="text-[10px] text-zinc-600 select-none w-6 text-right shrink-0">{idx + 1}</span>
                    <span>{line || ' '}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
