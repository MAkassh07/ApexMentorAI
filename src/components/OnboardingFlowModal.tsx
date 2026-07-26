import React, { useState } from 'react';
import {
  X,
  Code2,
  Layers,
  ShieldCheck,
  Cpu,
  TrendingUp,
  Brain,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  Sparkles,
  Zap,
  Award,
  Bot,
  UserCheck,
} from 'lucide-react';
import { CompanyTrack, InterviewCategory, InterviewLevel } from '../types';

interface OnboardingFlowModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLaunchInterview: (
    category: InterviewCategory,
    company: CompanyTrack,
    level: InterviewLevel,
    persona: string
  ) => void;
  initialCompany: CompanyTrack;
  initialLevel: InterviewLevel;
  initialCategory: InterviewCategory;
}

export const OnboardingFlowModal: React.FC<OnboardingFlowModalProps> = ({
  isOpen,
  onClose,
  onLaunchInterview,
  initialCompany,
  initialLevel,
  initialCategory,
}) => {
  const [step, setStep] = useState<1 | 2 | 3 | 4 | 5>(1);

  const [category, setCategory] = useState<InterviewCategory>(initialCategory);
  const [company, setCompany] = useState<CompanyTrack>(initialCompany);
  const [level, setLevel] = useState<InterviewLevel>(initialLevel);
  const [persona, setPersona] = useState<string>('Bar Raiser');
  const [isCalibrating, setIsCalibrating] = useState<boolean>(false);

  if (!isOpen) return null;

  const handleStartCalibration = () => {
    setIsCalibrating(true);
    setTimeout(() => {
      setIsCalibrating(false);
      onLaunchInterview(category, company, level, persona);
    }, 1800);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-4 animate-fade-in font-sans">
      <div className="relative w-full max-w-2xl bg-zinc-950 border border-zinc-800 rounded-2xl shadow-2xl overflow-hidden text-zinc-100 flex flex-col">
        
        {/* Step Indicator Top Progress Bar */}
        <div className="w-full bg-zinc-900 h-1.5 flex">
          {[1, 2, 3, 4, 5].map((s) => (
            <div
              key={s}
              className={`flex-1 transition-all duration-300 ${
                s <= step ? 'bg-gradient-to-r from-purple-500 to-cyan-400' : 'bg-zinc-800'
              }`}
            />
          ))}
        </div>

        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-zinc-800/80 bg-zinc-900/60">
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono px-2 py-0.5 rounded-full bg-purple-500/10 text-purple-300 border border-purple-500/20">
              Step {step} of 5
            </span>
            <span className="text-xs text-zinc-400 font-mono">
              {step === 1 && 'Choose Practice Goal'}
              {step === 2 && 'Select Target Company'}
              {step === 3 && 'Choose Difficulty Level'}
              {step === 4 && 'Interviewer Persona'}
              {step === 5 && 'AI Calibration'}
            </span>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Step Content Area */}
        <div className="p-6 space-y-6 flex-1 min-h-[380px] flex flex-col justify-between">
          
          {/* STEP 1: Practice Goal */}
          {step === 1 && (
            <div className="space-y-4">
              <div>
                <h2 className="text-xl font-extrabold text-white">What do you want to practice?</h2>
                <p className="text-xs text-zinc-400">Select your core interview focus domain.</p>
              </div>

              <div className="grid grid-cols-2 gap-3">
                {[
                  { id: 'Data Structures & Algorithms', label: 'Coding & DSA', sub: 'Arrays, Trees, Graphs, DP', icon: Code2 },
                  { id: 'System Design', label: 'System Design', sub: 'Scalability, Caching, Rate Limiters', icon: Layers },
                  { id: 'Behavioral & Leadership', label: 'Behavioral', sub: 'STAR Method, Conflict, Bar Raiser', icon: ShieldCheck },
                  { id: 'Frontend Architecture', label: 'Frontend', sub: 'React, ABR Video, Canvas UI', icon: Cpu },
                  { id: 'Backend Systems', label: 'Backend', sub: 'Idempotency, Concurrency, SQL', icon: TrendingUp },
                  { id: 'Machine Learning & AI', label: 'ML & AI', sub: 'HNSW Vector Search, Embeddings', icon: Brain },
                ].map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setCategory(item.id as InterviewCategory)}
                    className={`flex items-start gap-3 p-3.5 rounded-xl border transition-all text-left ${
                      category === item.id
                        ? 'border-purple-500 bg-purple-950/30 text-white shadow-sm'
                        : 'border-zinc-800 bg-zinc-900/50 text-zinc-300 hover:border-zinc-700 hover:bg-zinc-800/60'
                    }`}
                  >
                    <div className={`p-2 rounded-lg border ${category === item.id ? 'bg-purple-500/20 border-purple-500/40 text-purple-300' : 'bg-zinc-800 border-zinc-700/50 text-zinc-400'}`}>
                      <item.icon className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-xs font-bold">{item.label}</div>
                      <div className="text-[10px] text-zinc-400">{item.sub}</div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* STEP 2: Target Company */}
          {step === 2 && (
            <div className="space-y-4">
              <div>
                <h2 className="text-xl font-extrabold text-white">Choose Target Company</h2>
                <p className="text-xs text-zinc-400">Calibrates company-specific evaluation benchmarks.</p>
              </div>

              <div className="grid grid-cols-3 gap-3">
                {[
                  'Google', 'Meta', 'OpenAI', 'Amazon', 'Netflix', 'Microsoft',
                  'Apple', 'Stripe', 'Uber', 'NVIDIA', 'Palantir', 'Startup CTO'
                ].map((comp) => (
                  <button
                    key={comp}
                    onClick={() => setCompany(comp as CompanyTrack)}
                    className={`p-3.5 rounded-xl border text-xs font-bold transition-all text-center ${
                      company === comp
                        ? 'border-cyan-500 bg-cyan-950/30 text-cyan-200 shadow-sm'
                        : 'border-zinc-800 bg-zinc-900/50 text-zinc-300 hover:border-zinc-700 hover:bg-zinc-800/60'
                    }`}
                  >
                    {comp}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* STEP 3: Difficulty Level */}
          {step === 3 && (
            <div className="space-y-4">
              <div>
                <h2 className="text-xl font-extrabold text-white">Choose Difficulty Level</h2>
                <p className="text-xs text-zinc-400">Sets candidate bar expectations and follow-up depth.</p>
              </div>

              <div className="space-y-2.5">
                {[
                  { id: 'Junior (L3)', label: 'Junior (L3 / SDE 1)', sub: 'Core logic, basic syntax, foundational Big-O' },
                  { id: 'Mid-Level (L4)', label: 'Mid-Level (L4 / SDE 2)', sub: 'Clean decomposition, edge case validation, trade-offs' },
                  { id: 'Senior (L5)', label: 'Senior (L5 / Senior SDE)', sub: 'System constraints, fault tolerance, optimal time/space proofs' },
                  { id: 'Staff (L6)', label: 'Staff (L6 / Principal)', sub: 'Bar raiser pressure, concurrency limits, distributed scalability' },
                  { id: 'Principal (L7+)', label: 'Principal (L7+ / Director)', sub: 'Architectural trade-offs, multi-team conflict, cost limits' },
                ].map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setLevel(item.id as InterviewLevel)}
                    className={`w-full flex items-center justify-between p-3.5 rounded-xl border text-left transition-all ${
                      level === item.id
                        ? 'border-purple-500 bg-purple-950/30 text-white shadow-sm'
                        : 'border-zinc-800 bg-zinc-900/50 text-zinc-300 hover:border-zinc-700 hover:bg-zinc-800/60'
                    }`}
                  >
                    <div>
                      <div className="text-xs font-bold">{item.label}</div>
                      <div className="text-[10px] text-zinc-400">{item.sub}</div>
                    </div>
                    {level === item.id && <CheckCircle2 className="w-4 h-4 text-purple-400" />}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* STEP 4: Interviewer Persona */}
          {step === 4 && (
            <div className="space-y-4">
              <div>
                <h2 className="text-xl font-extrabold text-white">Select Interview Style</h2>
                <p className="text-xs text-zinc-400">Choose the behavioral tone of your lead AI interviewer.</p>
              </div>

              <div className="space-y-3">
                {[
                  { id: 'Warm Mentor', label: 'Warm Mentor', desc: 'Encouraging, gives gentle nudges when stuck, ideal for learning.', icon: UserCheck },
                  { id: 'Bar Raiser', label: 'FAANG Bar Raiser', desc: 'Strict, rigorous, pushes hard on edge cases and optimal proofs.', icon: Award },
                  { id: 'Startup CTO', label: 'Startup CTO', desc: 'Pragmatic, focuses on rapid execution, clean code, and trade-offs.', icon: Bot },
                ].map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setPersona(item.id)}
                    className={`w-full flex items-start gap-3 p-4 rounded-xl border text-left transition-all ${
                      persona === item.id
                        ? 'border-emerald-500 bg-emerald-950/30 text-white shadow-sm'
                        : 'border-zinc-800 bg-zinc-900/50 text-zinc-300 hover:border-zinc-700 hover:bg-zinc-800/60'
                    }`}
                  >
                    <div className={`p-2.5 rounded-lg border ${persona === item.id ? 'bg-emerald-500/20 border-emerald-500/40 text-emerald-300' : 'bg-zinc-800 border-zinc-700/50 text-zinc-400'}`}>
                      <item.icon className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-white">{item.label}</div>
                      <div className="text-[11px] text-zinc-400 leading-relaxed mt-0.5">{item.desc}</div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* STEP 5: Calibration & Launch */}
          {step === 5 && (
            <div className="space-y-6 text-center py-4">
              {isCalibrating ? (
                <div className="space-y-4 py-8">
                  <div className="w-12 h-12 rounded-full border-2 border-purple-500 border-t-transparent animate-spin mx-auto" />
                  <div className="space-y-1">
                    <h3 className="text-base font-bold text-white">Calibrating 18-Agent Ensemble...</h3>
                    <p className="text-xs font-mono text-purple-300">
                      Injecting {company} {level} Rubrics & RAG Memory Patterns
                    </p>
                  </div>
                </div>
              ) : (
                <div className="space-y-6">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-purple-500 to-cyan-500 p-2.5 mx-auto text-white shadow-lg flex items-center justify-center">
                    <Sparkles className="w-6 h-6" />
                  </div>

                  <div className="space-y-2">
                    <h2 className="text-xl font-extrabold text-white">Ready to Launch Session</h2>
                    <p className="text-xs text-zinc-400 max-w-md mx-auto">
                      Your custom interview parameters are ready. Launching clean, de-cluttered workspace.
                    </p>
                  </div>

                  {/* Summary Box */}
                  <div className="p-4 rounded-xl bg-zinc-900 border border-zinc-800 font-mono text-xs space-y-2 text-left max-w-md mx-auto">
                    <div className="flex justify-between text-zinc-400">
                      <span>Practice Goal:</span>
                      <span className="text-purple-300 font-bold">{category}</span>
                    </div>
                    <div className="flex justify-between text-zinc-400">
                      <span>Target Company:</span>
                      <span className="text-cyan-300 font-bold">{company}</span>
                    </div>
                    <div className="flex justify-between text-zinc-400">
                      <span>Difficulty Level:</span>
                      <span className="text-emerald-300 font-bold">{level}</span>
                    </div>
                    <div className="flex justify-between text-zinc-400">
                      <span>Interviewer Persona:</span>
                      <span className="text-amber-300 font-bold">{persona}</span>
                    </div>
                  </div>

                  <button
                    onClick={handleStartCalibration}
                    className="w-full max-w-md py-3.5 rounded-xl bg-white text-black font-bold text-sm hover:bg-zinc-100 transition-all shadow-lg flex items-center justify-center gap-2 mx-auto"
                  >
                    <Zap className="w-4 h-4 fill-black" />
                    <span>Launch Interview Workspace</span>
                  </button>
                </div>
              )}
            </div>
          )}

          {/* Navigation Bottom Controls */}
          {step < 5 && (
            <div className="flex items-center justify-between pt-4 border-t border-zinc-800/80">
              <button
                onClick={() => setStep((s) => Math.max(1, s - 1) as any)}
                disabled={step === 1}
                className="flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-medium text-zinc-400 hover:text-white disabled:opacity-30 disabled:pointer-events-none transition-all"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Back</span>
              </button>

              <button
                onClick={() => setStep((s) => Math.min(5, s + 1) as any)}
                className="flex items-center gap-1.5 px-5 py-2 rounded-lg bg-purple-600 text-white font-medium text-xs hover:bg-purple-500 transition-all shadow-sm"
              >
                <span>Continue</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          )}

        </div>

      </div>
    </div>
  );
};
