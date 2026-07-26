import React, { useState } from 'react';
import { Clock, ShieldCheck, UserCheck, Sparkles, X, Play, Brain, CheckCircle2, Calendar } from 'lucide-react';
import { CompanyTrack, InterviewCategory, InterviewLevel } from '../types';

interface InterviewWaitingRoomModalProps {
  isOpen: boolean;
  onClose: () => void;
  onEnterRoom: () => void;
  company: CompanyTrack;
  level: InterviewLevel;
  category: InterviewCategory;
}

export const InterviewWaitingRoomModal: React.FC<InterviewWaitingRoomModalProps> = ({
  isOpen,
  onClose,
  onEnterRoom,
  company,
  level,
  category,
}) => {
  const [isEntering, setIsEntering] = useState(false);

  if (!isOpen) return null;

  const handleEnter = () => {
    setIsEntering(true);
    setTimeout(() => {
      setIsEntering(false);
      onEnterRoom();
    }, 1200);
  };

  const getInterviewerName = (comp: CompanyTrack) => {
    switch (comp) {
      case 'Google': return 'Dr. Sarah Chen (Staff L6 Bar Raiser)';
      case 'Meta': return 'Alex Rivera (E6 Tech Lead)';
      case 'Amazon': return 'Marcus Vance (Principal Bar Raiser)';
      case 'Microsoft': return 'Elena Rostova (Partner Architect)';
      case 'OpenAI': return 'Dr. Ilya K. (Research Lead)';
      default: return 'Senior Staff Bar Raiser';
    }
  };

  const getPersonaDescription = (comp: CompanyTrack) => {
    switch (comp) {
      case 'Google': return 'Calm, analytical, focused on mathematical trade-offs and distributed bounds.';
      case 'Meta': return 'Fast-paced, production execution focused, rapid iteration.';
      case 'Amazon': return 'Deeply rooted in Leadership Principles, Customer Obsession & Ownership.';
      case 'OpenAI': return 'Algorithmic rigor, KV-cache awareness, advanced memory optimization.';
      default: return 'Pragmatic system architecture & scalable shipping speed.';
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-4 font-sans animate-fade-in">
      <div className="relative w-full max-w-2xl bg-zinc-950 border border-zinc-800 rounded-2xl shadow-2xl overflow-hidden text-zinc-100 flex flex-col">
        
        {/* Top Waiting Room Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-zinc-800 bg-zinc-900/60">
          <div className="flex items-center space-x-2">
            <span className="flex h-2.5 w-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
            <span className="font-mono text-xs font-bold uppercase tracking-wider text-purple-300">
              Live AI Interview Waiting Room
            </span>
          </div>
          <button onClick={onClose} className="p-1 rounded text-zinc-400 hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Room Details & Agenda Body */}
        <div className="p-6 space-y-5">
          
          {/* Target Track Banner */}
          <div className="p-4 rounded-xl border border-purple-500/30 bg-purple-950/20 flex items-center justify-between font-mono text-xs">
            <div>
              <span className="text-zinc-400 text-[10px] uppercase block">Assigned Target Track</span>
              <span className="text-white font-bold text-sm">{company} • {level}</span>
            </div>
            <span className="px-3 py-1 rounded-lg bg-purple-900/50 border border-purple-500/40 text-purple-200 font-bold">
              {category}
            </span>
          </div>

          {/* Assigned AI Interviewer Profile */}
          <div className="p-4 rounded-xl border border-zinc-800 bg-zinc-900/40 space-y-2">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-full border border-purple-500/50 bg-purple-950 flex items-center justify-center font-mono font-bold text-purple-300">
                <Brain className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-xs font-bold text-white font-mono">{getInterviewerName(company)}</h3>
                <p className="text-[11px] text-purple-300 font-mono">Assigned Panel Lead • FAANG AI Calibration Engine</p>
              </div>
            </div>
            <p className="text-xs text-zinc-300 italic pt-1 border-t border-zinc-800/80">
              "{getPersonaDescription(company)}"
            </p>
          </div>

          {/* Session Agenda */}
          <div className="space-y-2">
            <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-zinc-400 flex items-center space-x-1.5">
              <Calendar className="w-3.5 h-3.5 text-purple-400" />
              <span>Session Agenda & Time Allocation (45 Mins Total)</span>
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 font-mono text-xs">
              <div className="p-2.5 rounded-lg border border-zinc-800 bg-zinc-900/30 flex items-center justify-between">
                <span className="text-zinc-300">1. Problem Clarification</span>
                <span className="text-zinc-500 text-[10px]">5 mins</span>
              </div>
              <div className="p-2.5 rounded-lg border border-zinc-800 bg-zinc-900/30 flex items-center justify-between">
                <span className="text-zinc-300">2. Architecture & Trade-offs</span>
                <span className="text-zinc-500 text-[10px]">10 mins</span>
              </div>
              <div className="p-2.5 rounded-lg border border-zinc-800 bg-zinc-900/30 flex items-center justify-between">
                <span className="text-zinc-300">3. Live Code Implementation</span>
                <span className="text-zinc-500 text-[10px]">20 mins</span>
              </div>
              <div className="p-2.5 rounded-lg border border-zinc-800 bg-zinc-900/30 flex items-center justify-between">
                <span className="text-zinc-300">4. Edge Case & Bar Evaluation</span>
                <span className="text-zinc-500 text-[10px]">10 mins</span>
              </div>
            </div>
          </div>

        </div>

        {/* Enter Button Footer */}
        <div className="p-4 bg-zinc-900/60 border-t border-zinc-800 flex items-center justify-between">
          <span className="text-xs font-mono text-zinc-500">All systems calibrated and ready.</span>
          <button
            onClick={handleEnter}
            disabled={isEntering}
            className="flex items-center space-x-2 px-6 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs shadow-lg transition-all"
          >
            {isEntering ? (
              <>
                <Sparkles className="w-4 h-4 animate-spin" />
                <span>Entering Interview Room...</span>
              </>
            ) : (
              <>
                <Play className="w-4 h-4 fill-white" />
                <span>Enter Interview Room Now</span>
              </>
            )}
          </button>
        </div>

      </div>
    </div>
  );
};
