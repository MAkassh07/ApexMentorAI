import React from 'react';
import {
  Award,
  Flame,
  Zap,
  CheckCircle2,
  Lock,
  Share2,
  TrendingUp,
  ShieldCheck,
  Star,
  Sparkles,
} from 'lucide-react';
import { CandidateProfile, CompanyTrack } from '../types';

interface AchievementsViewProps {
  profile: CandidateProfile;
  selectedCompany: CompanyTrack;
}

export const AchievementsView: React.FC<AchievementsViewProps> = ({
  profile,
  selectedCompany,
}) => {
  const badges = [
    { id: 'b1', title: 'Staff L6 Bar Raiser', desc: 'Passed Staff level interview with 90+ overall score', unlocked: true, icon: Award, color: 'text-purple-400 bg-purple-950/30 border-purple-500/30' },
    { id: 'b2', title: 'Streak Master (14 Days)', desc: 'Practiced consistently for 14 consecutive days', unlocked: true, icon: Flame, color: 'text-amber-400 bg-amber-950/30 border-amber-500/30' },
    { id: 'b3', title: 'System Design Architect', desc: 'Solved Paged KV-Cache with zero memory fragmentation', unlocked: true, icon: Zap, color: 'text-cyan-400 bg-cyan-950/30 border-cyan-500/30' },
    { id: 'b4', title: 'Clean Edge Case Sentinel', desc: 'Wrote 10 consecutive bug-free boundary defense guards', unlocked: true, icon: ShieldCheck, color: 'text-emerald-400 bg-emerald-950/30 border-emerald-500/30' },
    { id: 'b5', title: 'OpenAI L5 Senior Engineer', desc: 'Achieved 88%+ readiness benchmark for OpenAI L5', unlocked: true, icon: Star, color: 'text-indigo-400 bg-indigo-950/30 border-indigo-500/30' },
    { id: 'b6', title: 'Google L7 Principal Bar', desc: 'Complete 10 Staff L6 interviews with zero critical bugs', unlocked: false, icon: Lock, color: 'text-zinc-500 bg-zinc-900 border-zinc-800' },
  ];

  return (
    <div className="flex-1 overflow-y-auto bg-zinc-950 p-4 sm:p-8 font-sans text-zinc-100">
      <div className="mx-auto max-w-6xl space-y-8">
        
        {/* Contextual Header Helper */}
        <div className="flex items-center justify-between border-b border-zinc-800/60 pb-3">
          <div className="flex items-center gap-2 font-mono text-xs text-zinc-400">
            <span className="flex h-2 w-2 rounded-full bg-amber-500 shadow-[0_0_8px_#F59E0B]"></span>
            <span>Where am I? <strong className="text-zinc-200 font-semibold">Candidate Achievements & Badges</strong></span>
            <span className="text-zinc-600">|</span>
            <span>What to do? <strong className="text-zinc-200 font-semibold">Inspect unlocked badges and share candidate certificates</strong></span>
          </div>
        </div>

        {/* Level & XP Banner */}
        <div className="p-6 sm:p-8 rounded-2xl border border-zinc-800 bg-gradient-to-br from-zinc-900 via-zinc-950 to-zinc-900 flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-xl">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-300 font-mono text-xs">
              <Zap className="w-3.5 h-3.5 fill-amber-400" />
              Level 8 Staff Candidate
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
              {profile.name} • Candidate Level 8
            </h1>
            <p className="text-xs sm:text-sm text-zinc-400">
              Total XP Earned: <strong className="text-amber-400 font-mono">{profile.totalXP} XP</strong> | Rank: <strong className="text-emerald-400 font-mono">Top 3% Globally</strong>
            </p>

            <div className="w-full max-w-md bg-zinc-800 h-2.5 rounded-full overflow-hidden">
              <div className="bg-gradient-to-r from-amber-500 to-yellow-400 h-full w-[78%] rounded-full" />
            </div>
            <div className="text-[11px] text-zinc-500 font-mono">
              780 / 1000 XP to Candidate Level 9 (Principal)
            </div>
          </div>

          <div className="flex flex-col gap-2 shrink-0">
            <div className="p-4 rounded-xl bg-zinc-900 border border-zinc-800 text-center space-y-1">
              <div className="text-2xl font-extrabold text-amber-400 font-mono flex items-center justify-center gap-1">
                <Flame className="w-5 h-5 fill-amber-400" /> {profile.streakDays} Days
              </div>
              <div className="text-[10px] text-zinc-400 uppercase font-mono">Active Practice Streak</div>
            </div>
          </div>
        </div>

        {/* Unlocked Badges Grid */}
        <div className="space-y-4">
          <h2 className="text-base font-bold text-white flex items-center gap-2">
            <Award className="w-4 h-4 text-amber-400" />
            Unlocked Interview Badges & Verification Milestones
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {badges.map((b) => (
              <div
                key={b.id}
                className={`p-5 rounded-2xl border transition-all flex items-start gap-4 ${
                  b.unlocked
                    ? 'border-zinc-800 bg-zinc-900/50 hover:border-amber-500/30'
                    : 'border-zinc-800/40 bg-zinc-950/40 opacity-50'
                }`}
              >
                <div className={`p-3 rounded-xl border ${b.color} shrink-0`}>
                  <b.icon className="w-5 h-5" />
                </div>
                <div className="space-y-1">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xs font-bold text-white">{b.title}</h3>
                    {b.unlocked && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />}
                  </div>
                  <p className="text-[11px] text-zinc-400 leading-relaxed">
                    {b.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Company Readiness Certificates Table */}
        <div className="space-y-4 pt-4">
          <h2 className="text-base font-bold text-white flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            Calibrated Company Readiness Index
          </h2>

          <div className="rounded-2xl border border-zinc-800 bg-zinc-900/40 overflow-hidden">
            <div className="divide-y divide-zinc-800/80">
              {['Google', 'Meta', 'OpenAI', 'Amazon', 'Netflix', 'Stripe'].map((comp) => {
                const score = profile.readinessScores[comp as CompanyTrack] || 82;
                return (
                  <div key={comp} className="p-4 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                      <div>
                        <div className="text-xs font-bold text-white">{comp} Staff L6 Track</div>
                        <div className="text-[10px] text-zinc-400 font-mono">Verified against Bar Raiser rubric</div>
                      </div>
                    </div>

                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <div className="text-sm font-extrabold text-emerald-400 font-mono">{score}%</div>
                        <div className="text-[10px] text-zinc-500 font-mono">Readiness</div>
                      </div>
                      <span className="px-3 py-1 rounded-lg bg-emerald-950/30 border border-emerald-500/30 text-emerald-300 font-mono text-[11px] font-medium">
                        VERIFIED
                      </span>
                    </div>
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
