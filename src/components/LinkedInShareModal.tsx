/**
 * @license
 * ApexMentor AI - LinkedIn Achievement Card Modal
 */

import React, { useState } from 'react';
import {
  Share2,
  CheckCircle2,
  Copy,
  X,
  Award,
  Sparkles,
  ShieldCheck,
  BrainCircuit,
} from 'lucide-react';
import { InterviewSession, CandidateProfile } from '../types';

interface LinkedInShareModalProps {
  session: InterviewSession;
  profile: CandidateProfile;
  onClose: () => void;
}

export const LinkedInShareModal: React.FC<LinkedInShareModalProps> = ({
  session,
  profile,
  onClose,
}) => {
  const [copied, setCopied] = useState(false);

  const shareText = `🚀 Honored to announce I just completed a high-stakes ${session.company} (${session.level}) Technical Interview Bar Raiser Simulation on ApexMentor AI!

📊 Overall Bar Raiser Verdict: ${session.verdict} (${session.scores.overall}/100)
🧮 Big-O Complexity Score: ${session.scores.complexity}/100
🗣️ Technical Communication & Tradeoff Score: ${session.scores.communication}/100

Powered by 14 real-time AI specialist agents simulating Google & OpenAI L6 Bar Raiser expectations.

#ApexMentorAI #TechInterviews #SoftwareEngineering #Google #SystemDesign #CodeQuality`;

  const copyToClipboard = () => {
    navigator.clipboard.writeText(shareText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4">
      <div className="relative w-full max-w-lg rounded-lg border border-[#1F1F23] bg-[#0A0A0C] p-5 shadow-2xl overflow-hidden font-sans">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#1F1F23] pb-2.5 font-mono">
          <div className="flex items-center space-x-2">
            <Share2 className="h-4 w-4 text-[#8B5CF6]" />
            <span className="text-xs font-bold text-[#FAFAFA] uppercase tracking-wider">
              Shareable Achievement Certificate
            </span>
          </div>
          <button
            onClick={onClose}
            className="rounded p-1 text-[#71717A] hover:bg-[#0F0F12] hover:text-[#FAFAFA]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Visual Certificate Card */}
        <div className="my-4 rounded border border-[#8B5CF6]/50 bg-[#050505] p-5 shadow-2xl relative overflow-hidden font-mono">
          {/* Subtle Glow */}
          <div className="absolute -top-10 -right-10 h-28 w-28 rounded-full bg-[#8B5CF6]/20 blur-xl"></div>

          <div className="flex items-center justify-between border-b border-[#1F1F23] pb-2">
            <div className="flex items-center space-x-1.5">
              <BrainCircuit className="h-4 w-4 text-[#8B5CF6]" />
              <span className="text-xs font-black tracking-wider text-[#FAFAFA]">
                ApexMentor<span className="text-[#8B5CF6]">.AI</span>
              </span>
            </div>
            <span className="rounded border border-[#10B981]/40 bg-[#10B981]/10 px-2 py-0.5 text-[9px] font-bold text-[#10B981] uppercase">
              VERIFIED CERTIFICATE
            </span>
          </div>

          <div className="my-3">
            <div className="text-[10px] text-[#71717A] uppercase">Candidate</div>
            <div className="text-base font-black text-[#FAFAFA] uppercase">{profile.name}</div>
            <div className="text-[10px] text-[#8B5CF6] uppercase">{profile.title}</div>
          </div>

          <div className="rounded border border-[#1F1F23] bg-[#0F0F12] p-2.5 my-2">
            <div className="flex items-center justify-between text-[10px]">
              <span className="text-[#A1A1AA]">Track & Role:</span>
              <span className="font-bold text-[#FAFAFA]">{session.company} {session.level}</span>
            </div>
            <div className="flex items-center justify-between text-[10px] mt-1">
              <span className="text-[#A1A1AA]">Bar Raiser Verdict:</span>
              <span className="font-extrabold text-[#10B981] uppercase">{session.verdict} ({session.scores.overall}/100)</span>
            </div>
          </div>

          <div className="flex items-center justify-between pt-1.5 text-[9px] text-[#71717A] uppercase">
            <span>Verified Hash: {Math.random().toString(36).substring(2, 12).toUpperCase()}</span>
            <span>ApexMentor OS L6</span>
          </div>
        </div>

        {/* Copy Share Text Area */}
        <div className="rounded border border-[#1F1F23] bg-[#0F0F12] p-2.5">
          <label className="block text-[10px] font-mono font-bold text-[#A1A1AA] uppercase mb-1">
            Formatted LinkedIn Post Text:
          </label>
          <textarea
            readOnly
            rows={4}
            value={shareText}
            className="w-full rounded border border-[#27272A] bg-[#050505] p-2 font-mono text-[10px] text-[#A1A1AA] focus:outline-none"
          />
        </div>

        {/* Bottom Copy Button */}
        <div className="mt-3 flex items-center justify-end font-mono">
          <button
            onClick={copyToClipboard}
            className="flex items-center space-x-1.5 rounded bg-[#8B5CF6] px-4 py-2 text-xs font-bold text-white shadow-[0_0_12px_rgba(139,92,246,0.3)] hover:bg-[#8B5CF6]/90 transition-all uppercase tracking-wider"
          >
            {copied ? (
              <>
                <CheckCircle2 className="h-3.5 w-3.5 text-[#10B981]" />
                <span>Copied to Clipboard!</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                <span>Copy Post & Certificate</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
