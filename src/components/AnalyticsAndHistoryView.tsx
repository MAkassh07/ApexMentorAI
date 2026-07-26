/**
 * @license
 * ApexMentor AI - Analytics & Interview History Page
 */

import React from 'react';
import {
  BarChart3,
  TrendingUp,
  Award,
  Calendar,
  Flame,
  Zap,
  CheckCircle2,
  ChevronRight,
  ShieldCheck,
} from 'lucide-react';
import { CandidateProfile, InterviewSession, CompanyTrack } from '../types';

interface AnalyticsAndHistoryViewProps {
  profile: CandidateProfile;
  sessionsHistory: InterviewSession[];
  onOpenSessionReport: (session: InterviewSession) => void;
  selectedCompany: CompanyTrack;
}

export const AnalyticsAndHistoryView: React.FC<AnalyticsAndHistoryViewProps> = ({
  profile,
  sessionsHistory,
  onOpenSessionReport,
  selectedCompany,
}) => {
  return (
    <div className="flex flex-1 flex-col overflow-y-auto bg-[#050505] p-3 sm:p-5">
      {/* Header */}
      <div className="mb-4 border-b border-[#1F1F23] pb-3 font-mono">
        <div className="flex items-center space-x-2">
          <BarChart3 className="h-5 w-5 text-[#8B5CF6]" />
          <h1 className="text-sm font-extrabold text-[#FAFAFA] uppercase tracking-wider">
            Performance Telemetry & Session Archive
          </h1>
        </div>
        <p className="mt-0.5 text-[10px] text-[#A1A1AA] font-sans">
          Bar Raiser analytics evaluating candidate mastery against L6/L7 Principal Staff criteria.
        </p>
      </div>

      {/* Top Metric Cards */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-4 mb-4">
        <div className="rounded border border-[#1F1F23] bg-[#0A0A0C] p-3 font-mono">
          <div className="flex items-center justify-between text-[#A1A1AA] text-[10px] uppercase">
            <span>Interviews Completed</span>
            <Calendar className="h-3.5 w-3.5 text-[#8B5CF6]" />
          </div>
          <div className="mt-1.5 text-2xl font-black text-[#FAFAFA]">
            {profile.interviewsCompleted}
          </div>
          <p className="mt-0.5 text-[9px] text-[#10B981] uppercase">+3 sessions this week</p>
        </div>

        <div className="rounded border border-[#1F1F23] bg-[#0A0A0C] p-3 font-mono">
          <div className="flex items-center justify-between text-[#A1A1AA] text-[10px] uppercase">
            <span>Total Experience (XP)</span>
            <Zap className="h-3.5 w-3.5 text-amber-400 fill-amber-400" />
          </div>
          <div className="mt-1.5 text-2xl font-black text-amber-300">
            {profile.totalXP} XP
          </div>
          <p className="mt-0.5 text-[9px] text-amber-400 uppercase">Level 14 Engineer</p>
        </div>

        <div className="rounded border border-[#1F1F23] bg-[#0A0A0C] p-3 font-mono">
          <div className="flex items-center justify-between text-[#A1A1AA] text-[10px] uppercase">
            <span>Daily Streak</span>
            <Flame className="h-3.5 w-3.5 text-orange-400 fill-orange-400" />
          </div>
          <div className="mt-1.5 text-2xl font-black text-orange-400">
            {profile.streakDays} Days
          </div>
          <p className="mt-0.5 text-[9px] text-[#71717A] uppercase">Consistency Multiplier Active</p>
        </div>

        <div className="rounded border border-[#1F1F23] bg-[#0A0A0C] p-3 font-mono">
          <div className="flex items-center justify-between text-[#A1A1AA] text-[10px] uppercase">
            <span>{selectedCompany} Readiness</span>
            <ShieldCheck className="h-3.5 w-3.5 text-[#10B981]" />
          </div>
          <div className="mt-1.5 text-2xl font-black text-[#10B981]">
            {profile.readinessScores[selectedCompany] || 88}%
          </div>
          <p className="mt-0.5 text-[9px] text-[#10B981] uppercase">L6 Target Reached</p>
        </div>
      </div>

      {/* Target Company Readiness Grid */}
      <div className="mb-4 rounded border border-[#1F1F23] bg-[#0A0A0C] p-4">
        <h2 className="font-mono text-xs font-bold text-[#FAFAFA] uppercase mb-2.5 tracking-wider">
          Company Bar Raiser Readiness Benchmarks
        </h2>
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 md:grid-cols-5 font-mono text-[10px]">
          {Object.entries(profile.readinessScores).map(([company, score]) => (
            <div
              key={company}
              className="rounded border border-[#1F1F23] bg-[#050505] p-2.5 flex flex-col justify-between"
            >
              <div className="text-[#A1A1AA] font-semibold uppercase">{company}</div>
              <div className="mt-1.5 flex items-baseline justify-between">
                <span className="text-base font-black text-[#8B5CF6]">{score}%</span>
                <span className="text-[9px] text-[#10B981] uppercase">PASS</span>
              </div>
              <div className="mt-1.5 h-1 w-full rounded-full bg-[#1F1F23] overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-[#8B5CF6] to-[#10B981]"
                  style={{ width: `${score}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Unlocked Badges */}
      <div className="mb-4 rounded border border-[#1F1F23] bg-[#0A0A0C] p-4">
        <h2 className="font-mono text-xs font-bold text-[#FAFAFA] uppercase mb-2.5 tracking-wider">
          Unlocked Engineer Badges & Achievements
        </h2>
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3 font-mono text-xs">
          {profile.badges.map((badge) => (
            <div
              key={badge.id}
              className="flex items-start space-x-2.5 rounded border border-amber-500/30 bg-amber-500/10 p-2.5"
            >
              <span className="text-xl">{badge.icon}</span>
              <div>
                <div className="font-bold text-amber-300 uppercase text-[11px]">{badge.title}</div>
                <div className="mt-0.5 text-[10px] text-[#A1A1AA] font-sans">{badge.description}</div>
                <div className="mt-1 text-[9px] text-amber-400/80">Unlocked: {badge.unlockedAt}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Session Logs History Table */}
      <div className="rounded border border-[#1F1F23] bg-[#0A0A0C] p-4">
        <h2 className="font-mono text-xs font-bold text-[#FAFAFA] uppercase mb-2.5 tracking-wider">
          Historic Interview Session Logs
        </h2>

        <div className="space-y-2 font-mono text-xs">
          {sessionsHistory.map((sess) => (
            <div
              key={sess.id}
              onClick={() => onOpenSessionReport(sess)}
              className="flex items-center justify-between rounded border border-[#1F1F23] bg-[#050505] p-3 hover:border-[#8B5CF6]/50 cursor-pointer transition-all"
            >
              <div className="flex items-center space-x-3">
                <div className="flex h-8 w-8 items-center justify-center rounded bg-[#8B5CF6]/10 text-[#8B5CF6] font-black border border-[#8B5CF6]/30 text-xs">
                  {sess.scores.overall}
                </div>
                <div>
                  <div className="font-bold text-[#FAFAFA] uppercase text-[11px]">{sess.title}</div>
                  <div className="text-[10px] text-[#71717A]">
                    {sess.company} • {sess.level} • {sess.category}
                  </div>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <span className="rounded border border-[#10B981]/40 bg-[#10B981]/10 px-2 py-0.5 text-[#10B981] font-bold text-[10px] uppercase">
                  {sess.verdict}
                </span>
                <ChevronRight className="h-4 w-4 text-[#71717A]" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
