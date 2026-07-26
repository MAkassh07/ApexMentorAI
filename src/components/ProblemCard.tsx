/**
 * @license
 * ApexMentor AI - Problem Card Component
 */

import React, { useState } from 'react';
import {
  FileText,
  Lightbulb,
  CheckCircle,
  Clock,
  ShieldAlert,
  ChevronDown,
  ChevronUp,
  Sparkles,
  Zap,
} from 'lucide-react';
import { Question } from '../types';

interface ProblemCardProps {
  question: Question;
  hintsUsed: number;
  onRequestHint: () => void;
  difficultyLevel: string;
}

export const ProblemCard: React.FC<ProblemCardProps> = ({
  question,
  hintsUsed,
  onRequestHint,
  difficultyLevel,
}) => {
  const [activeTab, setActiveTab] = useState<'problem' | 'hints' | 'testcases'>('problem');

  return (
    <div className="flex h-full flex-col rounded-lg border border-[#1F1F23] bg-[#0A0A0C] p-3 shadow-xl">
      {/* Question Header */}
      <div className="mb-2 flex items-start justify-between border-b border-[#1F1F23] pb-2">
        <div>
          <div className="flex items-center space-x-1.5 font-mono text-[10px]">
            <span className="rounded border border-[#8B5CF6]/40 bg-[#8B5CF6]/10 px-1.5 py-0.5 font-bold text-[#8B5CF6] uppercase">
              {question.company}
            </span>
            <span className="rounded border border-amber-500/40 bg-amber-500/10 px-1.5 py-0.5 font-bold text-amber-400 uppercase">
              {difficultyLevel || question.difficulty}
            </span>
            <span className="rounded border border-[#27272A] bg-[#18181B] px-1.5 py-0.5 text-[#A1A1AA] uppercase">
              {question.category}
            </span>
          </div>
          <h2 className="mt-1 text-sm font-bold tracking-tight text-[#FAFAFA]">
            {question.title}
          </h2>
        </div>
      </div>

      {/* Tabs */}
      <div className="mb-2 flex items-center space-x-2 border-b border-[#1F1F23] pb-1 font-mono text-[11px]">
        <button
          onClick={() => setActiveTab('problem')}
          className={`flex items-center space-x-1 border-b-2 px-2 py-1 transition-all uppercase tracking-wider ${
            activeTab === 'problem'
              ? 'border-[#8B5CF6] text-[#8B5CF6] font-bold'
              : 'border-transparent text-[#71717A] hover:text-[#A1A1AA]'
          }`}
        >
          <FileText className="h-3 w-3" />
          <span>Description</span>
        </button>

        <button
          onClick={() => setActiveTab('testcases')}
          className={`flex items-center space-x-1 border-b-2 px-2 py-1 transition-all uppercase tracking-wider ${
            activeTab === 'testcases'
              ? 'border-[#8B5CF6] text-[#8B5CF6] font-bold'
              : 'border-transparent text-[#71717A] hover:text-[#A1A1AA]'
          }`}
        >
          <CheckCircle className="h-3 w-3" />
          <span>Cases ({question.testCases.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('hints')}
          className={`flex items-center space-x-1 border-b-2 px-2 py-1 transition-all uppercase tracking-wider ${
            activeTab === 'hints'
              ? 'border-[#8B5CF6] text-[#8B5CF6] font-bold'
              : 'border-transparent text-[#71717A] hover:text-[#A1A1AA]'
          }`}
        >
          <Lightbulb className="h-3 w-3 text-amber-400" />
          <span>Hints ({hintsUsed}/{question.hints.length})</span>
        </button>
      </div>

      {/* Tab Content */}
      <div className="flex-1 overflow-y-auto text-xs leading-relaxed text-[#A1A1AA] pr-1">
        {activeTab === 'problem' && (
          <div className="space-y-3">
            <div className="whitespace-pre-line font-sans text-[12px] text-[#FAFAFA]">
              {question.prompt}
            </div>

            {/* Constraints */}
            {question.constraints && question.constraints.length > 0 && (
              <div className="rounded border border-[#1F1F23] bg-[#0F0F12] p-2.5">
                <div className="mb-1 flex items-center space-x-1.5 text-amber-400 font-mono text-[10px]">
                  <ShieldAlert className="h-3 w-3" />
                  <span className="font-bold uppercase tracking-wider">Constraints & Escalations</span>
                </div>
                <ul className="list-inside list-disc space-y-1 font-mono text-[10px] text-[#A1A1AA]">
                  {question.constraints.map((c, i) => (
                    <li key={i}>{c}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}

        {activeTab === 'testcases' && (
          <div className="space-y-2">
            {question.testCases.map((tc, idx) => (
              <div
                key={tc.id}
                className="rounded border border-[#1F1F23] bg-[#0F0F12] p-2 font-mono text-[10px]"
              >
                <div className="mb-1 text-[#71717A] uppercase">Test Case #{idx + 1}</div>
                <div className="text-[#8B5CF6]">Input: <span className="text-[#FAFAFA]">{tc.input}</span></div>
                <div className="text-[#10B981]">Expected: <span className="text-[#FAFAFA]">{tc.expectedOutput}</span></div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'hints' && (
          <div className="space-y-2">
            {question.hints.slice(0, hintsUsed).map((hint, idx) => (
              <div
                key={idx}
                className="rounded border border-amber-500/30 bg-amber-500/10 p-2 font-sans text-amber-200"
              >
                <div className="mb-0.5 flex items-center space-x-1 font-mono text-[10px] font-bold text-amber-400 uppercase">
                  <Lightbulb className="h-3 w-3" />
                  <span>Tier {idx + 1} Hint</span>
                </div>
                <p className="text-[11px]">{hint}</p>
              </div>
            ))}

            {hintsUsed < question.hints.length && (
              <div className="pt-1">
                <button
                  onClick={onRequestHint}
                  className="flex w-full items-center justify-center space-x-1.5 rounded border border-amber-500/40 bg-amber-500/15 py-1.5 font-mono text-[10px] font-bold text-amber-300 transition-all hover:bg-amber-500/25 uppercase tracking-wider"
                >
                  <Sparkles className="h-3 w-3" />
                  <span>Request Progressive Hint ({hintsUsed + 1}/{question.hints.length})</span>
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
