import React from 'react';
import {
  Zap,
  Play,
  Upload,
  RotateCcw,
  Sparkles,
  TrendingUp,
  Target,
  Award,
  BookOpen,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  Brain,
  Code2,
  Layers,
  Cpu,
  Flame,
} from 'lucide-react';
import { CandidateProfile, CompanyTrack, InterviewCategory } from '../types';

interface HomeDashboardProps {
  profile: CandidateProfile;
  selectedCompany: CompanyTrack;
  onStartInterview: () => void;
  onOpenRAGMemory: () => void;
  onNavigateTab: (tab: 'workspace' | 'analytics' | 'learning' | 'achievements' | 'settings') => void;
  recentSessionsCount: number;
}

export const HomeDashboard: React.FC<HomeDashboardProps> = ({
  profile,
  selectedCompany,
  onStartInterview,
  onOpenRAGMemory,
  onNavigateTab,
  recentSessionsCount,
}) => {
  const readiness = profile.readinessScores[selectedCompany] || profile.overallScore || 78;

  return (
    <div className="flex-1 overflow-y-auto bg-zinc-950 p-4 sm:p-8 font-sans text-zinc-100">
      <div className="mx-auto max-w-6xl space-y-8">
        
        {/* Contextual Header Helper */}
        <div className="flex items-center justify-between border-b border-zinc-800/60 pb-3">
          <div className="flex items-center gap-2 font-mono text-xs text-zinc-400">
            <span className="flex h-2 w-2 rounded-full bg-emerald-500 shadow-[0_0_8px_#10B981]"></span>
            <span>Where am I? <strong className="text-zinc-200 font-semibold">ApexMentor Command Dashboard</strong></span>
            <span className="text-zinc-600">|</span>
            <span>What to do? <strong className="text-zinc-200 font-semibold">Launch target interview or review weak spots</strong></span>
          </div>
          <div className="hidden sm:flex items-center gap-2">
            <span className="px-2.5 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-300 font-mono text-xs">
              Linear + Notion + Cursor UX Active
            </span>
          </div>
        </div>

        {/* Hero Banner Greeting */}
        <div className="relative overflow-hidden rounded-2xl border border-zinc-800 bg-gradient-to-br from-zinc-900 via-zinc-950 to-zinc-900 p-6 sm:p-8 shadow-2xl">
          <div className="absolute top-0 right-0 -mr-16 -mt-16 h-64 w-64 rounded-full bg-purple-600/10 blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-1/3 -mb-16 h-48 w-48 rounded-full bg-cyan-600/10 blur-3xl pointer-events-none" />

          <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full bg-purple-500/10 border border-purple-500/20 px-3 py-1 font-mono text-xs font-medium text-purple-300">
                <Sparkles className="h-3.5 w-3.5 text-purple-400" />
                AI-Powered FAANG Interview Coach
              </div>

              <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white">
                Hey Akash 👋 <span className="text-zinc-400 font-normal">Welcome back.</span>
              </h1>

              <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
                You are <strong className="text-emerald-400 font-semibold">{readiness}% ready</strong> for a <span className="text-white font-semibold">{selectedCompany} Staff L6</span> interview. Let's conquer your <span className="text-purple-300 underline underline-offset-4 decoration-purple-500/50 font-medium">Dynamic Programming</span> weak spots today.
              </p>

              <div className="flex items-center gap-4 text-xs font-mono text-zinc-400 pt-1">
                <span className="flex items-center gap-1.5 text-amber-400 font-medium">
                  <Flame className="h-4 w-4 fill-amber-400/20" />
                  {profile.streakDays} Day Streak
                </span>
                <span>•</span>
                <span className="flex items-center gap-1.5 text-zinc-300">
                  Estimated session time: <strong className="text-white">35 min</strong>
                </span>
              </div>
            </div>

            {/* Single Prominent Start Action */}
            <div className="flex flex-col sm:flex-row md:flex-col gap-3 shrink-0">
              <button
                onClick={onStartInterview}
                className="group relative flex items-center justify-center gap-3 rounded-xl bg-white px-7 py-4 text-sm font-bold text-black shadow-[0_0_25px_rgba(255,255,255,0.2)] transition-all hover:bg-zinc-100 hover:shadow-[0_0_35px_rgba(255,255,255,0.3)] hover:scale-[1.02] active:scale-[0.98]"
              >
                <Play className="h-5 w-5 fill-black transition-transform group-hover:translate-x-0.5" />
                <span>Start Interview</span>
              </button>

              <div className="flex items-center gap-2">
                <button
                  onClick={onOpenRAGMemory}
                  className="flex-1 flex items-center justify-center gap-2 rounded-xl border border-zinc-800 bg-zinc-900/80 px-4 py-2.5 text-xs font-medium text-zinc-300 hover:bg-zinc-800 hover:text-white transition-all"
                >
                  <Upload className="h-3.5 w-3.5 text-purple-400" />
                  <span>Resume & Memory</span>
                </button>
                <button
                  onClick={() => onNavigateTab('analytics')}
                  className="flex items-center justify-center rounded-xl border border-zinc-800 bg-zinc-900/80 p-2.5 text-zinc-300 hover:bg-zinc-800 hover:text-white transition-all"
                  title="Continue Previous Session"
                >
                  <RotateCcw className="h-4 w-4 text-cyan-400" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Essential Progress Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          
          {/* Readiness Gauge Card */}
          <div className="rounded-2xl border border-zinc-800 bg-zinc-900/50 p-5 space-y-3">
            <div className="flex items-center justify-between text-xs text-zinc-400 font-mono">
              <span>Overall Readiness</span>
              <Target className="h-4 w-4 text-emerald-400" />
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-extrabold text-white font-mono">{readiness}%</span>
              <span className="text-xs text-emerald-400 font-medium font-mono">+4% this week</span>
            </div>
            <div className="w-full bg-zinc-800 h-2 rounded-full overflow-hidden">
              <div
                className="bg-gradient-to-r from-emerald-500 to-teal-400 h-full rounded-full transition-all duration-500"
                style={{ width: `${readiness}%` }}
              />
            </div>
            <p className="text-[11px] text-zinc-400">Targeting {selectedCompany} L6 benchmark</p>
          </div>

          {/* Current Streak */}
          <div className="rounded-2xl border border-zinc-800 bg-zinc-900/50 p-5 space-y-3">
            <div className="flex items-center justify-between text-xs text-zinc-400 font-mono">
              <span>Current Streak</span>
              <Flame className="h-4 w-4 text-amber-400" />
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-extrabold text-white font-mono">{profile.streakDays} Days</span>
              <span className="text-xs text-amber-400 font-medium font-mono">Top 5% candidates</span>
            </div>
            <p className="text-[11px] text-zinc-400">Daily practice active for 2+ weeks</p>
          </div>

          {/* Weakest Skill */}
          <div className="rounded-2xl border border-zinc-800 bg-zinc-900/50 p-5 space-y-3">
            <div className="flex items-center justify-between text-xs text-zinc-400 font-mono">
              <span>Weakest Skill</span>
              <Cpu className="h-4 w-4 text-rose-400" />
            </div>
            <div className="text-lg font-bold text-white truncate">Dynamic Programming</div>
            <p className="text-[11px] text-rose-400 font-mono">State transitions & memory limits</p>
            <button
              onClick={() => onNavigateTab('learning')}
              className="text-xs text-purple-400 hover:text-purple-300 font-medium inline-flex items-center gap-1"
            >
              Practice DP Drills <ArrowRight className="h-3 w-3" />
            </button>
          </div>

          {/* Strongest Skill */}
          <div className="rounded-2xl border border-zinc-800 bg-zinc-900/50 p-5 space-y-3">
            <div className="flex items-center justify-between text-xs text-zinc-400 font-mono">
              <span>Strongest Skill</span>
              <Award className="h-4 w-4 text-cyan-400" />
            </div>
            <div className="text-lg font-bold text-white truncate">System Design</div>
            <p className="text-[11px] text-cyan-400 font-mono">92% score on KV-Cache & Rate Limiters</p>
            <button
              onClick={() => onNavigateTab('analytics')}
              className="text-xs text-cyan-400 hover:text-cyan-300 font-medium inline-flex items-center gap-1"
            >
              View Skill Graph <ArrowRight className="h-3 w-3" />
            </button>
          </div>

        </div>

        {/* Quick Launch Track Selection Grid */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-white flex items-center gap-2">
              <Zap className="h-4 w-4 text-amber-400" />
              Practice Domains & Target Companies
            </h2>
            <button
              onClick={onStartInterview}
              className="text-xs text-zinc-400 hover:text-white font-medium flex items-center gap-1"
            >
              Custom Setup <ArrowRight className="h-3 w-3" />
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {[
              { title: 'Coding', sub: 'DSA & Algorithms', icon: Code2, color: 'border-purple-500/30 text-purple-400 bg-purple-950/20' },
              { title: 'System Design', sub: 'Distributed & KV Cache', icon: Layers, color: 'border-cyan-500/30 text-cyan-400 bg-cyan-950/20' },
              { title: 'Behavioral', sub: 'STAR & Disagree Commit', icon: ShieldCheck, color: 'border-emerald-500/30 text-emerald-400 bg-emerald-950/20' },
              { title: 'Frontend', sub: 'React & Adaptive Bitrate', icon: Cpu, color: 'border-amber-500/30 text-amber-400 bg-amber-950/20' },
              { title: 'Backend', sub: 'Idempotency & Concurrency', icon: TrendingUp, color: 'border-rose-500/30 text-rose-400 bg-rose-950/20' },
              { title: 'ML & AI', sub: 'HNSW & Embeddings', icon: Brain, color: 'border-indigo-500/30 text-indigo-400 bg-indigo-950/20' },
            ].map((item, i) => (
              <button
                key={i}
                onClick={onStartInterview}
                className="flex flex-col items-start p-4 rounded-xl border border-zinc-800/80 bg-zinc-900/40 hover:border-zinc-700 hover:bg-zinc-800/60 transition-all text-left space-y-2 group"
              >
                <div className={`p-2 rounded-lg border ${item.color}`}>
                  <item.icon className="h-4 w-4" />
                </div>
                <div>
                  <div className="text-xs font-bold text-white group-hover:text-purple-300 transition-colors">{item.title}</div>
                  <div className="text-[10px] text-zinc-400 truncate">{item.sub}</div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Target Companies Strip */}
        <div className="rounded-2xl border border-zinc-800/80 bg-zinc-900/30 p-5 space-y-3">
          <div className="text-xs font-mono uppercase tracking-wider text-zinc-400">
            Calibrated FAANG & AI Bar Raiser Benchmarks
          </div>
          <div className="flex flex-wrap items-center gap-3">
            {['Google', 'Meta', 'OpenAI', 'Amazon', 'Netflix', 'Stripe', 'Apple', 'NVIDIA'].map((comp) => (
              <button
                key={comp}
                onClick={onStartInterview}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-medium border transition-all ${
                  comp === selectedCompany
                    ? 'border-purple-500/50 bg-purple-950/30 text-purple-200 font-semibold shadow-sm'
                    : 'border-zinc-800 bg-zinc-900 text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800'
                }`}
              >
                {comp}
              </button>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};
