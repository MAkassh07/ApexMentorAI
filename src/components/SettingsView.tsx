import React, { useState } from 'react';
import {
  Settings,
  Brain,
  Upload,
  Volume2,
  VolumeX,
  Code2,
  Sliders,
  CheckCircle2,
  ShieldCheck,
  Cpu,
  Sparkles,
  Zap,
} from 'lucide-react';
import { CompanyTrack, InterviewCategory, InterviewLevel, CandidateProfile } from '../types';
import { loadCandidateMemory, CandidateMemory } from '../services/memoryEngine';

interface SettingsViewProps {
  selectedCompany: CompanyTrack;
  selectedLevel: InterviewLevel;
  selectedCategory: InterviewCategory;
  onSaveSetup: (company: CompanyTrack, level: InterviewLevel, category: InterviewCategory) => void;
  audioEnabled: boolean;
  setAudioEnabled: (val: boolean) => void;
  onOpenRAGMemory: () => void;
  profile: CandidateProfile;
}

export const SettingsView: React.FC<SettingsViewProps> = ({
  selectedCompany,
  selectedLevel,
  selectedCategory,
  onSaveSetup,
  audioEnabled,
  setAudioEnabled,
  onOpenRAGMemory,
  profile,
}) => {
  const [comp, setComp] = useState<CompanyTrack>(selectedCompany);
  const [lvl, setLvl] = useState<InterviewLevel>(selectedLevel);
  const [cat, setCat] = useState<InterviewCategory>(selectedCategory);
  const [saved, setSaved] = useState(false);
  const memory: CandidateMemory = loadCandidateMemory();

  const handleSave = () => {
    onSaveSetup(comp, lvl, cat);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="flex-1 overflow-y-auto bg-zinc-950 p-4 sm:p-8 font-sans text-zinc-100">
      <div className="mx-auto max-w-4xl space-y-8">
        
        {/* Contextual Header Helper */}
        <div className="flex items-center justify-between border-b border-zinc-800/60 pb-3">
          <div className="flex items-center gap-2 font-mono text-xs text-zinc-400">
            <span className="flex h-2 w-2 rounded-full bg-purple-500 shadow-[0_0_8px_#8B5CF6]"></span>
            <span>Where am I? <strong className="text-zinc-200 font-semibold">Settings & Track Calibration</strong></span>
            <span className="text-zinc-600">|</span>
            <span>What to do? <strong className="text-zinc-200 font-semibold">Calibrate target track, audio feedback, or memory engine</strong></span>
          </div>
        </div>

        {/* Header */}
        <div className="space-y-2">
          <h1 className="text-2xl font-bold tracking-tight text-white flex items-center gap-2">
            <Settings className="w-6 h-6 text-purple-400" />
            Candidate Settings & Preferences
          </h1>
          <p className="text-xs text-zinc-400">
            Configure default target track, voice synthesis, and candidate long-term memory engine.
          </p>
        </div>

        {/* Target Track Calibration Card */}
        <div className="p-6 rounded-2xl border border-zinc-800 bg-zinc-900/40 space-y-6">
          <div className="flex items-center justify-between border-b border-zinc-800 pb-4">
            <div>
              <h2 className="text-sm font-bold text-white flex items-center gap-2">
                <Sliders className="w-4 h-4 text-purple-400" />
                Target Track Calibration
              </h2>
              <p className="text-xs text-zinc-400">Sets difficulty rubrics and company bar expectations.</p>
            </div>

            {saved && (
              <span className="text-xs font-mono text-emerald-400 flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" /> Saved & Calibrated!
              </span>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Company */}
            <div className="space-y-2">
              <label className="text-xs font-mono text-zinc-400">Target Company</label>
              <select
                value={comp}
                onChange={(e) => setComp(e.target.value as CompanyTrack)}
                className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-3 py-2 text-xs text-zinc-100 focus:outline-none focus:border-purple-500 font-sans"
              >
                {['Google', 'Meta', 'OpenAI', 'Amazon', 'Netflix', 'Microsoft', 'Apple', 'Stripe', 'Uber', 'NVIDIA'].map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>

            {/* Level */}
            <div className="space-y-2">
              <label className="text-xs font-mono text-zinc-400">Difficulty Level</label>
              <select
                value={lvl}
                onChange={(e) => setLvl(e.target.value as InterviewLevel)}
                className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-3 py-2 text-xs text-zinc-100 focus:outline-none focus:border-purple-500 font-sans"
              >
                {['Junior (L3)', 'Mid-Level (L4)', 'Senior (L5)', 'Staff (L6)', 'Principal (L7+)'].map((l) => (
                  <option key={l} value={l}>{l}</option>
                ))}
              </select>
            </div>

            {/* Category */}
            <div className="space-y-2">
              <label className="text-xs font-mono text-zinc-400">Default Category</label>
              <select
                value={cat}
                onChange={(e) => setCat(e.target.value as InterviewCategory)}
                className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-3 py-2 text-xs text-zinc-100 focus:outline-none focus:border-purple-500 font-sans"
              >
                {[
                  'Data Structures & Algorithms',
                  'System Design',
                  'Behavioral & Leadership',
                  'Frontend Architecture',
                  'Backend Systems',
                  'Machine Learning & AI',
                ].map((ct) => (
                  <option key={ct} value={ct}>{ct}</option>
                ))}
              </select>
            </div>
          </div>

          <button
            onClick={handleSave}
            className="px-5 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-medium text-xs transition-all shadow-sm flex items-center gap-2"
          >
            <Zap className="w-3.5 h-3.5" />
            <span>Save Calibration Preferences</span>
          </button>
        </div>

        {/* Audio Synthesis & Memory Options */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          {/* Audio Synthesis Card */}
          <div className="p-6 rounded-2xl border border-zinc-800 bg-zinc-900/40 space-y-4">
            <h2 className="text-sm font-bold text-white flex items-center gap-2">
              <Volume2 className="w-4 h-4 text-cyan-400" />
              Interviewer Audio Synthesis
            </h2>
            <p className="text-xs text-zinc-400 leading-relaxed">
              Enable real-time voice playback for lead interviewer questions and bar raiser hints.
            </p>

            <div className="flex items-center justify-between p-3 rounded-xl bg-zinc-950 border border-zinc-800">
              <div className="text-xs font-mono text-zinc-300">Voice Synthesis Active</div>
              <button
                onClick={() => setAudioEnabled(!audioEnabled)}
                className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold transition-all ${
                  audioEnabled
                    ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                    : 'bg-zinc-800 text-zinc-400 border border-zinc-700'
                }`}
              >
                {audioEnabled ? 'ENABLED' : 'DISABLED'}
              </button>
            </div>
          </div>

          {/* Long-Term Memory Engine Card */}
          <div className="p-6 rounded-2xl border border-zinc-800 bg-zinc-900/40 space-y-4">
            <h2 className="text-sm font-bold text-white flex items-center gap-2">
              <Brain className="w-4 h-4 text-purple-400" />
              Long-Term Candidate Memory
            </h2>
            <p className="text-xs text-zinc-400 leading-relaxed">
              ApexMentor persists your historical weaknesses, edge case mistakes, and preferred coding style across sessions.
            </p>

            <button
              onClick={onOpenRAGMemory}
              className="w-full py-2.5 rounded-xl border border-purple-500/30 bg-purple-950/20 text-purple-200 hover:bg-purple-900/40 text-xs font-medium font-sans transition-all flex items-center justify-center gap-2"
            >
              <Upload className="w-3.5 h-3.5 text-purple-400" />
              <span>Inspect Memory Hub & Resume</span>
            </button>
          </div>

        </div>

      </div>
    </div>
  );
};
