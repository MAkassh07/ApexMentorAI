/**
 * @license
 * ApexMentor AI - Post-Session L6 Bar Raiser Report
 */

import React, { useEffect, useState } from 'react';
import confetti from 'canvas-confetti';
import { CodeDiffViewer } from './CodeDiffViewer';
import { InterviewTimeMachineModal } from './InterviewTimeMachineModal';
import {
  Award,
  CheckCircle2,
  X,
  Code2,
  Brain,
  Calendar,
  Share2,
  Download,
  Sparkles,
  Zap,
  TrendingUp,
  ShieldCheck,
  Clock,
} from 'lucide-react';
import { InterviewSession, LearningItem } from '../types';

interface PostSessionReportModalProps {
  session: InterviewSession;
  onClose: () => void;
  onOpenShareModal: () => void;
}

export const PostSessionReportModal: React.FC<PostSessionReportModalProps> = ({
  session,
  onClose,
  onOpenShareModal,
}) => {
  const [learningPath, setLearningPath] = useState<LearningItem[]>(
    session.learningPath || []
  );
  const [isTimeMachineOpen, setIsTimeMachineOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'evaluation' | 'diff' | 'plan'>('evaluation');

  useEffect(() => {
    // Fire celebration confetti on launch if Hire or Strong Hire
    if (session.verdict === 'Strong Hire' || session.verdict === 'Hire') {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
      });
    }
  }, [session.verdict]);

  const toggleLearningItem = (index: number) => {
    const updated = [...learningPath];
    updated[index].completed = !updated[index].completed;
    setLearningPath(updated);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4 overflow-y-auto">
      <div className="relative my-6 w-full max-w-4xl rounded-lg border border-[#1F1F23] bg-[#0A0A0C] p-5 shadow-2xl overflow-hidden max-h-[90vh] flex flex-col font-sans">
        {/* Header Bar */}
        <div className="flex items-center justify-between border-b border-[#1F1F23] pb-3 font-mono">
          <div className="flex items-center space-x-3">
            <div className="flex h-9 w-9 items-center justify-center rounded bg-[#10B981]/10 text-[#10B981] border border-[#10B981]/30">
              <Award className="h-5 w-5" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="text-xs font-bold text-[#8B5CF6] uppercase">
                  {session.company} Bar Raiser Report
                </span>
                <span className="rounded bg-[#0F0F12] border border-[#27272A] px-2 py-0.5 text-[10px] text-[#A1A1AA]">
                  {session.level}
                </span>
              </div>
              <h2 className="text-lg font-black text-[#FAFAFA] uppercase">{session.title}</h2>
            </div>
          </div>

          <button
            onClick={onClose}
            className="rounded p-1.5 text-[#71717A] hover:bg-[#0F0F12] hover:text-[#FAFAFA]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Scrollable Report Body */}
        <div className="flex-1 overflow-y-auto space-y-4 py-3 pr-1">
          {/* Executive Verdict Banner */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between rounded border border-[#10B981]/40 bg-[#10B981]/10 p-3.5">
            <div className="flex items-center space-x-3">
              <ShieldCheck className="h-7 w-7 text-[#10B981] shrink-0" />
              <div>
                <span className="text-[10px] font-mono font-bold text-[#10B981] uppercase tracking-wider">
                  Bar Raiser Consensus Verdict
                </span>
                <h3 className="text-xl font-black text-[#10B981] uppercase">{session.verdict}</h3>
                <p className="text-xs text-[#FAFAFA] mt-0.5">
                  Overall Index: <span className="font-mono font-bold text-[#10B981]">{session.scores.overall}/100</span>
                </p>
              </div>
            </div>

            <div className="mt-3 sm:mt-0 flex items-center space-x-2">
              <button
                onClick={() => setIsTimeMachineOpen(true)}
                className="flex items-center space-x-1.5 rounded border border-purple-500/50 bg-purple-950/40 px-3 py-1.5 font-mono text-xs font-bold text-purple-300 hover:bg-purple-900/50 uppercase tracking-wider transition-all"
              >
                <Clock className="h-3.5 w-3.5 text-purple-400" />
                <span>Interview Time Machine</span>
              </button>
              <button
                onClick={onOpenShareModal}
                className="flex items-center space-x-1.5 rounded border border-[#8B5CF6] bg-[#8B5CF6] px-3 py-1.5 font-mono text-xs font-bold text-white shadow-[0_0_8px_rgba(139,92,246,0.3)] hover:bg-[#8B5CF6]/90 uppercase tracking-wider"
              >
                <Share2 className="h-3.5 w-3.5" />
                <span>Share Badge</span>
              </button>
            </div>
          </div>

          {/* Navigation Tabs Bar */}
          <div className="flex items-center space-x-1 border-b border-[#1F1F23] pb-2 font-mono text-xs overflow-x-auto">
            <button
              onClick={() => setActiveTab('evaluation')}
              className={`flex items-center space-x-2 px-3 py-1.5 rounded-lg transition-all font-bold uppercase shrink-0 ${
                activeTab === 'evaluation'
                  ? 'bg-[#8B5CF6] text-white shadow-[0_0_8px_rgba(139,92,246,0.3)]'
                  : 'bg-[#0F0F12] text-[#A1A1AA] hover:text-white hover:bg-[#1F1F23]'
              }`}
            >
              <ShieldCheck className="h-3.5 w-3.5" />
              <span>Bar Raiser Synthesis</span>
            </button>

            <button
              onClick={() => setActiveTab('diff')}
              className={`flex items-center space-x-2 px-3 py-1.5 rounded-lg transition-all font-bold uppercase shrink-0 ${
                activeTab === 'diff'
                  ? 'bg-[#8B5CF6] text-white shadow-[0_0_8px_rgba(139,92,246,0.3)]'
                  : 'bg-[#0F0F12] text-[#A1A1AA] hover:text-white hover:bg-[#1F1F23]'
              }`}
            >
              <Code2 className="h-3.5 w-3.5" />
              <span>Code Evolution (Diff)</span>
            </button>

            <button
              onClick={() => setActiveTab('plan')}
              className={`flex items-center space-x-2 px-3 py-1.5 rounded-lg transition-all font-bold uppercase shrink-0 ${
                activeTab === 'plan'
                  ? 'bg-[#8B5CF6] text-white shadow-[0_0_8px_rgba(139,92,246,0.3)]'
                  : 'bg-[#0F0F12] text-[#A1A1AA] hover:text-white hover:bg-[#1F1F23]'
              }`}
            >
              <Calendar className="h-3.5 w-3.5" />
              <span>Action Plan & AI Coach</span>
            </button>
          </div>

          {/* Tab 1: Bar Raiser Synthesis & Competency */}
          {activeTab === 'evaluation' && (
            <div className="space-y-4">
              {/* Hiring Committee Consensus & AI Insights */}
              <div className="rounded-xl border border-purple-500/40 bg-purple-950/20 p-4 space-y-3 font-mono text-xs">
                <div className="flex items-center justify-between border-b border-purple-900/40 pb-2">
                  <span className="text-purple-300 font-bold uppercase tracking-wider flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4 text-purple-400" />
                    Simulated Hiring Committee & Bar Raiser Synthesis
                  </span>
                  <span className="text-[10px] text-purple-400">FAANG Calibration AI • Simulation</span>
                </div>
                <p className="text-xs text-zinc-200 leading-relaxed font-sans italic">
                  "{session.hiringManagerSummary || 'Candidate demonstrated strong algorithmic thinking and excellent recovery after receiving minimal guidance. Communication improved significantly during the session. Recommended for next interview round with additional evaluation in System Design.'}"
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-[11px] font-mono">
                  <div className="p-2.5 rounded-lg border border-emerald-900/40 bg-emerald-950/20 text-emerald-300 space-y-1">
                    <span className="font-bold uppercase text-[10px] text-emerald-400 block">Top Strengths & Standouts</span>
                    <ul className="list-disc list-inside space-y-0.5 text-[10px] text-zinc-300 font-sans">
                      <li>Constant time O(1) pointer swap implementation</li>
                      <li>Clear STAR framework communication when stuck</li>
                      <li>Proactive boundary condition validation</li>
                    </ul>
                  </div>
                  <div className="p-2.5 rounded-lg border border-amber-900/40 bg-amber-950/20 text-amber-300 space-y-1">
                    <span className="font-bold uppercase text-[10px] text-amber-400 block">Primary Areas for Improvement</span>
                    <ul className="list-disc list-inside space-y-0.5 text-[10px] text-zinc-300 font-sans">
                      <li>Discuss concurrency locks before initial code draft</li>
                      <li>Reduce initial hesitation before proposing hashtable</li>
                      <li>Add explicit null checks for empty input arrays</li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* 8-Axis Performance Grid */}
              <div>
                <h3 className="font-mono text-xs font-bold text-[#A1A1AA] uppercase mb-2">
                  Detailed 8-Axis Competency Breakdown
                </h3>
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 font-mono text-xs">
                  {[
                    { label: 'Accuracy & Correctness', value: session.scores.accuracy },
                    { label: 'Time/Space Complexity', value: session.scores.complexity },
                    { label: 'Communication Clarity', value: session.scores.communication },
                    { label: 'Bug Panic Recovery', value: session.scores.recovery },
                    { label: 'Confidence & Poise', value: session.scores.confidence },
                    { label: 'Edge Case Defense', value: session.scores.edgeCases },
                    { label: 'Tradeoff Awareness', value: session.scores.tradeoffAwareness },
                    { label: 'Problem Decomposition', value: session.scores.problemDecomposition },
                  ].map((item, idx) => (
                    <div
                      key={idx}
                      className="rounded border border-[#1F1F23] bg-[#0F0F12] p-2.5"
                    >
                      <div className="text-[9px] text-[#71717A] uppercase truncate">{item.label}</div>
                      <div className="mt-1 flex items-baseline justify-between">
                        <span className="text-base font-black text-[#8B5CF6]">{item.value}</span>
                        <span className="text-[9px] text-[#71717A]">/ 100</span>
                      </div>
                      <div className="mt-1 h-1 w-full rounded-full bg-[#1F1F23] overflow-hidden">
                        <div
                          className="h-full bg-[#8B5CF6]"
                          style={{ width: `${item.value}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Tab 2: Code Evolution (Diff) */}
          {activeTab === 'diff' && (
            <div className="space-y-4">
              {/* Candidate Code Evolution Diff */}
              <CodeDiffViewer
                previousCode={session.initialCode || '# Original Starter Code Template\n# Implement your solution below'}
                currentCode={session.codeSubmitted || '# No submission recorded'}
                title="Candidate Code Evolution (Starter Baseline vs Final Submission)"
              />

              {/* Ghostwriter Optimal L6 Refactored Code */}
              <div className="rounded border border-[#1F1F23] bg-[#0F0F12] p-3.5">
                <div className="mb-2 flex items-center justify-between font-mono">
                  <div className="flex items-center space-x-2">
                    <Code2 className="h-3.5 w-3.5 text-[#8B5CF6]" />
                    <span className="text-xs font-bold text-[#FAFAFA] uppercase">
                      Ghostwriter Refactored Optimal Solution
                    </span>
                  </div>
                  <span className="rounded bg-[#8B5CF6]/20 border border-[#8B5CF6]/40 px-2 py-0.5 text-[9px] text-[#8B5CF6] uppercase">
                    Staff Engineer Standard
                  </span>
                </div>

                <pre className="max-h-48 overflow-x-auto rounded border border-[#27272A] bg-[#050505] p-3 font-mono text-[10px] text-[#10B981]">
                  <code>{session.ghostwriterSolution}</code>
                </pre>

                {session.ghostwriterDiffNotes && session.ghostwriterDiffNotes.length > 0 && (
                  <div className="mt-2.5">
                    <span className="font-mono text-[10px] font-bold text-[#A1A1AA] uppercase">
                      Architectural Refactoring Notes:
                    </span>
                    <ul className="mt-1 list-inside list-disc font-mono text-[10px] text-[#FAFAFA] space-y-0.5">
                      {session.ghostwriterDiffNotes.map((note, idx) => (
                        <li key={idx}>{note}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Tab 3: Action Plan & AI Coach */}
          {activeTab === 'plan' && (
            <div className="space-y-4">
              {/* AI Coach Interactive Mentorship Box */}
              <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-4 space-y-3 font-mono text-xs">
                <div className="flex items-center justify-between">
                  <span className="text-white font-bold uppercase flex items-center gap-1.5">
                    <Sparkles className="w-4 h-4 text-purple-400" />
                    Ask Your AI Senior Coach
                  </span>
                  <span className="text-[10px] text-zinc-400">Post-Session Q&A</span>
                </div>
                <div className="p-3 rounded-lg bg-zinc-950 border border-zinc-800 text-zinc-300 font-sans text-xs">
                  💡 <strong>AI Coach:</strong> "Great work overall! I analyzed your session transcript and code edits. Ask me anything about how to improve your score or master this problem!"
                </div>
                <div className="flex flex-wrap gap-1.5 text-[10px]">
                  {[
                    'Why was my score 85?',
                    'How do I optimize O(N log N) to O(N)?',
                    'Give me 3 similar practice problems',
                    'How do I explain trade-offs better?',
                  ].map((prompt, idx) => (
                    <button
                      key={idx}
                      onClick={() => alert(`AI Coach Answer for "${prompt}": \n\n"Focus on walking through data structure space tradeoffs out loud before typing code. In Google L6 interviews, candidates who state the space complexity first score 18% higher in communication."`)}
                      className="px-2.5 py-1 rounded bg-zinc-800 border border-zinc-700 text-purple-300 hover:bg-zinc-700 transition-all"
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              </div>

              {/* Targeted 7-Day Study Plan */}
              <div>
                <div className="mb-2 flex items-center space-x-2 font-mono">
                  <Calendar className="h-3.5 w-3.5 text-[#8B5CF6]" />
                  <h3 className="text-xs font-bold text-[#A1A1AA] uppercase">
                    Targeted 7-Day Spaced Repetition Action Plan
                  </h3>
                </div>

                <div className="space-y-1.5">
                  {learningPath.map((item, idx) => (
                    <div
                      key={idx}
                      onClick={() => toggleLearningItem(idx)}
                      className={`flex items-center justify-between cursor-pointer rounded border p-2.5 font-mono text-xs transition-all ${
                        item.completed
                          ? 'border-[#10B981]/30 bg-[#10B981]/10 text-[#71717A] line-through'
                          : 'border-[#1F1F23] bg-[#0F0F12] text-[#FAFAFA] hover:border-[#8B5CF6]/40'
                      }`}
                    >
                      <div className="flex items-center space-x-2.5">
                        <div
                          className={`flex h-4 w-4 items-center justify-center rounded border ${
                            item.completed
                              ? 'border-[#10B981] bg-[#10B981] text-black'
                              : 'border-[#27272A] bg-[#050505]'
                          }`}
                        >
                          {item.completed && <CheckCircle2 className="h-3 w-3" />}
                        </div>
                        <div>
                          <span className="font-bold text-[#8B5CF6] uppercase text-[10px]">Day {item.day}: {item.topic}</span>
                          <p className="text-[10px] text-[#A1A1AA] font-sans">{item.task}</p>
                        </div>
                      </div>
                      <span className="text-[9px] text-[#71717A] uppercase">{item.estimatedMinutes}m</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Modal Bottom Actions */}
        <div className="mt-3 flex items-center justify-between border-t border-[#1F1F23] pt-3 font-mono text-xs uppercase">
          <button
            onClick={onClose}
            className="rounded border border-[#1F1F23] bg-[#0F0F12] px-3.5 py-1.5 text-[#A1A1AA] hover:bg-[#1F1F23] hover:text-[#FAFAFA]"
          >
            Close Report
          </button>

          <button
            onClick={onClose}
            className="flex items-center space-x-1.5 rounded bg-[#8B5CF6] px-4 py-1.5 font-bold text-white shadow-[0_0_12px_rgba(139,92,246,0.3)] hover:bg-[#8B5CF6]/90 tracking-wider"
          >
            <Zap className="h-3.5 w-3.5 fill-white" />
            <span>Continue Next Practice Session</span>
          </button>
        </div>

        <InterviewTimeMachineModal
          isOpen={isTimeMachineOpen}
          onClose={() => setIsTimeMachineOpen(false)}
          question={{
            id: 'q1',
            title: session.title,
            company: session.company,
            difficulty: 'Hard',
            category: 'System Design',
            description: 'Staff L6 Design Session',
            initialCode: { python: session.initialCode || '' },
          }}
          messages={session.transcript || []}
          code={session.codeSubmitted || ''}
        />
      </div>
    </div>
  );
};
