import React, { useState } from 'react';
import { Clock, Play, Pause, X, Sparkles, CheckCircle2, AlertTriangle, ArrowRight, Brain, Zap, ShieldCheck } from 'lucide-react';
import { InterviewMessage, Question } from '../types';

interface TimelineMoment {
  time: string;
  seconds: number;
  type: 'event' | 'insight' | 'code' | 'hint' | 'milestone';
  title: string;
  candidateAction: string;
  interviewerThought: string;
  verdictScoreChange?: string;
  badge?: string;
}

interface InterviewTimeMachineModalProps {
  isOpen: boolean;
  onClose: () => void;
  question: Question;
  messages: InterviewMessage[];
  code: string;
}

export const InterviewTimeMachineModal: React.FC<InterviewTimeMachineModalProps> = ({
  isOpen,
  onClose,
  question,
  messages,
  code,
}) => {
  const [activeStepIndex, setActiveStepIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  if (!isOpen) return null;

  const moments: TimelineMoment[] = [
    {
      time: '00:00',
      seconds: 0,
      type: 'event',
      title: 'Interview Session Initialized',
      candidateAction: 'Read problem prompt and evaluated input constraints.',
      interviewerThought: 'Checking if candidate clarifies memory limits and boundary conditions before jumping to code.',
      badge: 'Initialization',
    },
    {
      time: '02:31',
      seconds: 151,
      type: 'insight',
      title: 'Strategy Formulation & Tradeoff Choice',
      candidateAction: 'Proposed Doubly-Linked List + Hash Map hybrid datastructure.',
      interviewerThought: 'Excellent. Recognized that O(1) time complexity for both get and put requires constant-time lookup and deletion.',
      verdictScoreChange: '+12% Accuracy Score',
      badge: 'Architecture Pick',
    },
    {
      time: '04:52',
      seconds: 292,
      type: 'hint',
      title: 'Hint Requested & Panic Recovery',
      candidateAction: 'Requested strategic hint on tail eviction edge cases.',
      interviewerThought: 'Asking for hints when stuck is a positive indicator at FAANG. Avoids silent spinning or uncommunicative delay.',
      verdictScoreChange: '+15% Recovery Score',
      badge: 'Recovery Detected ⭐',
    },
    {
      time: '07:14',
      seconds: 434,
      type: 'code',
      title: 'Complexity Optimization Applied',
      candidateAction: 'Refactored linear search eviction loop to O(1) pointer swap.',
      interviewerThought: 'Key milestone! Reduced time complexity from O(N²) to O(1) amortized per operation.',
      verdictScoreChange: '+18% Complexity Score',
      badge: 'O(N²) → O(1) Peak',
    },
    {
      time: '10:30',
      seconds: 630,
      type: 'insight',
      title: 'Structured STAR Communication',
      candidateAction: 'Clearly explained trade-offs between thread safety and lock contention.',
      interviewerThought: 'Demonstrated Staff L6 communication clarity. Proactively addressed concurrent request race conditions.',
      verdictScoreChange: '+10% Communication Score',
      badge: 'Communication Star',
    },
    {
      time: '12:00',
      seconds: 720,
      type: 'milestone',
      title: 'Session Completed & Bar Raiser Evaluation',
      candidateAction: 'Final code submitted and verified across all test cases.',
      interviewerThought: 'Unanimous Strong Hire. Met all Google Staff L6 production engineering requirements.',
      verdictScoreChange: 'Overall Index: 92/100',
      badge: 'Strong Hire Verdict',
    },
  ];

  const currentMoment = moments[activeStepIndex];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-4 animate-fade-in font-sans">
      <div className="relative w-full max-w-4xl bg-zinc-950 border border-zinc-800 rounded-2xl shadow-2xl overflow-hidden text-zinc-100 flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-zinc-800/80 bg-zinc-900/60">
          <div className="flex items-center gap-2">
            <Clock className="w-5 h-5 text-purple-400" />
            <h2 className="text-sm font-bold text-white uppercase tracking-wider">
              Interview Time Machine & AI Replay • {question.title}
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded text-zinc-400 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Timeline Slider Navigation */}
        <div className="p-4 bg-zinc-900/40 border-b border-zinc-800 space-y-3 px-6">
          <div className="flex items-center justify-between text-xs font-mono">
            <span className="text-purple-300 font-bold flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5" /> Replay Step {activeStepIndex + 1} of {moments.length}
            </span>
            <span className="text-zinc-400">Timestamp: {currentMoment.time}</span>
          </div>

          <div className="relative flex items-center gap-2">
            <input
              type="range"
              min={0}
              max={moments.length - 1}
              value={activeStepIndex}
              onChange={(e) => setActiveStepIndex(Number(e.target.value))}
              className="w-full accent-purple-500 cursor-pointer h-2 bg-zinc-800 rounded-lg"
            />
          </div>

          <div className="flex items-center justify-between gap-2 overflow-x-auto pt-1 font-mono text-[10px]">
            {moments.map((m, idx) => (
              <button
                key={idx}
                onClick={() => setActiveStepIndex(idx)}
                className={`px-2.5 py-1 rounded-lg border shrink-0 transition-all ${
                  activeStepIndex === idx
                    ? 'border-purple-500 bg-purple-950/60 text-white font-bold'
                    : 'border-zinc-800 bg-zinc-900 text-zinc-400 hover:text-zinc-200'
                }`}
              >
                {m.time} • {m.badge}
              </button>
            ))}
          </div>
        </div>

        {/* Active Timeline Card View */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-zinc-950">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            
            {/* Candidate Perspective */}
            <div className="p-4 rounded-xl border border-zinc-800 bg-zinc-900/40 space-y-3">
              <div className="flex items-center justify-between border-b border-zinc-800 pb-2">
                <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-zinc-400">
                  Candidate Action at {currentMoment.time}
                </span>
                <span className="px-2 py-0.5 rounded bg-zinc-800 border border-zinc-700 text-[10px] text-zinc-300 font-mono">
                  {currentMoment.badge}
                </span>
              </div>
              <h3 className="text-sm font-bold text-white">{currentMoment.title}</h3>
              <p className="text-xs text-zinc-300 leading-relaxed font-sans">
                {currentMoment.candidateAction}
              </p>
              {currentMoment.verdictScoreChange && (
                <div className="text-xs font-mono text-emerald-400 font-bold bg-emerald-950/30 border border-emerald-900/40 p-2 rounded-lg inline-block">
                  {currentMoment.verdictScoreChange}
                </div>
              )}
            </div>

            {/* AI FAANG Interviewer Inner Thought */}
            <div className="p-4 rounded-xl border border-purple-500/40 bg-purple-950/20 space-y-3 relative overflow-hidden">
              <div className="flex items-center justify-between border-b border-purple-900/40 pb-2">
                <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-purple-300 flex items-center gap-1.5">
                  <Brain className="w-3.5 h-3.5 text-purple-400" />
                  FAANG Interviewer Internal Thought Process
                </span>
                <span className="text-[10px] font-mono text-purple-400">Staff Bar Raiser</span>
              </div>
              <p className="text-xs text-purple-100 leading-relaxed italic font-sans">
                "{currentMoment.interviewerThought}"
              </p>
              <div className="text-[10px] font-mono text-purple-300/80 pt-2 border-t border-purple-900/30">
                Evaluating candidate against Google Staff L6 hiring criteria.
              </div>
            </div>

          </div>

          {/* Full Chronological Story Log */}
          <div className="pt-4 border-t border-zinc-800 space-y-2">
            <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-zinc-400">
              Full Chronological Session Story Log
            </h4>
            <div className="space-y-2 font-mono text-xs">
              {moments.map((m, idx) => (
                <div
                  key={idx}
                  onClick={() => setActiveStepIndex(idx)}
                  className={`p-3 rounded-xl border cursor-pointer transition-all flex items-center justify-between ${
                    activeStepIndex === idx
                      ? 'border-purple-500 bg-purple-950/40 text-white'
                      : 'border-zinc-800/80 bg-zinc-900/30 text-zinc-400 hover:border-zinc-700'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <span className="px-2 py-0.5 rounded bg-zinc-800 border border-zinc-700 text-purple-300 text-[10px] font-bold">
                      {m.time}
                    </span>
                    <span className="font-semibold text-zinc-200">{m.title}</span>
                  </div>
                  <span className="text-[10px] text-zinc-500">{m.badge}</span>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Footer */}
        <div className="p-4 bg-zinc-900/60 border-t border-zinc-800 flex items-center justify-between text-xs font-mono">
          <span className="text-zinc-500">ApexMentor AI Time Machine • Interactive Session Storyboard</span>
          <button
            onClick={onClose}
            className="px-4 py-1.5 rounded-lg bg-white text-black font-bold hover:bg-zinc-100 transition-all"
          >
            Close Time Machine
          </button>
        </div>

      </div>
    </div>
  );
};
