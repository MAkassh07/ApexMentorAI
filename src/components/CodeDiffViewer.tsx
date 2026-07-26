import React, { useState } from 'react';
import { GitCompare, Plus, Minus, CheckCircle2, Columns, Layers } from 'lucide-react';

interface CodeDiffViewerProps {
  previousCode: string;
  currentCode: string;
  title?: string;
}

export const CodeDiffViewer: React.FC<CodeDiffViewerProps> = ({
  previousCode,
  currentCode,
  title = 'Code Evolution Diff',
}) => {
  const [viewMode, setViewMode] = useState<'split' | 'unified'>('split');

  const prevLines = (previousCode || '').split('\n');
  const currLines = (currentCode || '').split('\n');

  // Compute basic line diff
  const prevSet = new Set(prevLines.map((l) => l.trim()));
  const currSet = new Set(currLines.map((l) => l.trim()));

  const addedCount = currLines.filter((l) => l.trim() !== '' && !prevSet.has(l.trim())).length;
  const removedCount = prevLines.filter((l) => l.trim() !== '' && !currSet.has(l.trim())).length;

  return (
    <div className="rounded-xl border border-zinc-800 bg-zinc-950 overflow-hidden font-sans text-xs">
      {/* Header bar */}
      <div className="flex items-center justify-between px-4 py-2.5 bg-zinc-900/60 border-b border-zinc-800">
        <div className="flex items-center space-x-2">
          <GitCompare className="w-4 h-4 text-purple-400" />
          <span className="font-mono font-bold text-zinc-100 uppercase tracking-wider text-[11px]">
            {title}
          </span>
        </div>

        <div className="flex items-center space-x-3 font-mono text-[10px]">
          <span className="text-emerald-400 flex items-center space-x-1">
            <Plus className="w-3 h-3" />
            <span>{addedCount} added</span>
          </span>
          <span className="text-rose-400 flex items-center space-x-1">
            <Minus className="w-3 h-3" />
            <span>{removedCount} removed</span>
          </span>

          <div className="flex rounded border border-zinc-800 bg-zinc-900 p-0.5 ml-2">
            <button
              onClick={() => setViewMode('split')}
              className={`px-2 py-0.5 rounded text-[10px] transition-all uppercase ${
                viewMode === 'split' ? 'bg-purple-600 text-white font-bold' : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              Side-by-Side
            </button>
            <button
              onClick={() => setViewMode('unified')}
              className={`px-2 py-0.5 rounded text-[10px] transition-all uppercase ${
                viewMode === 'unified' ? 'bg-purple-600 text-white font-bold' : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              Unified
            </button>
          </div>
        </div>
      </div>

      {/* Diff Content */}
      {viewMode === 'split' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-zinc-800/80 font-mono text-[11px]">
          {/* Previous Version */}
          <div className="bg-zinc-950 p-3 overflow-x-auto space-y-0.5">
            <div className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider border-b border-zinc-800/80 pb-1.5 mb-2 flex items-center justify-between">
              <span>Previous Version / Initial Baseline</span>
              <span className="text-zinc-600">{prevLines.length} lines</span>
            </div>
            {prevLines.map((line, idx) => {
              const isRemoved = line.trim() !== '' && !currSet.has(line.trim());
              return (
                <div
                  key={idx}
                  className={`flex items-start space-x-2 px-1.5 py-0.5 rounded ${
                    isRemoved ? 'bg-rose-950/40 text-rose-300 border-l-2 border-rose-500' : 'text-zinc-400'
                  }`}
                >
                  <span className="text-[10px] text-zinc-600 w-5 text-right shrink-0 select-none">{idx + 1}</span>
                  <span className="whitespace-pre">{line || ' '}</span>
                </div>
              );
            })}
          </div>

          {/* Current Submission */}
          <div className="bg-zinc-950 p-3 overflow-x-auto space-y-0.5">
            <div className="text-[10px] font-bold text-purple-300 uppercase tracking-wider border-b border-purple-900/40 pb-1.5 mb-2 flex items-center justify-between">
              <span>Current Submission Solution</span>
              <span className="text-emerald-400 flex items-center gap-1">
                <CheckCircle2 className="w-3 h-3" /> Submitted
              </span>
            </div>
            {currLines.map((line, idx) => {
              const isAdded = line.trim() !== '' && !prevSet.has(line.trim());
              return (
                <div
                  key={idx}
                  className={`flex items-start space-x-2 px-1.5 py-0.5 rounded ${
                    isAdded ? 'bg-emerald-950/40 text-emerald-300 border-l-2 border-emerald-500 font-medium' : 'text-zinc-200'
                  }`}
                >
                  <span className="text-[10px] text-zinc-600 w-5 text-right shrink-0 select-none">{idx + 1}</span>
                  <span className="whitespace-pre">{line || ' '}</span>
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        /* Unified View */
        <div className="bg-zinc-950 p-4 font-mono text-[11px] overflow-x-auto space-y-0.5">
          {currLines.map((line, idx) => {
            const isAdded = line.trim() !== '' && !prevSet.has(line.trim());
            return (
              <div
                key={`curr-${idx}`}
                className={`flex items-start space-x-3 px-2 py-0.5 rounded ${
                  isAdded
                    ? 'bg-emerald-950/40 text-emerald-300 border-l-2 border-emerald-500 font-medium'
                    : 'text-zinc-200'
                }`}
              >
                <span className="text-emerald-500 text-[10px] w-4 shrink-0 font-bold select-none">{isAdded ? '+' : ' '}</span>
                <span className="text-[10px] text-zinc-600 w-6 text-right shrink-0 select-none">{idx + 1}</span>
                <span className="whitespace-pre">{line || ' '}</span>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
