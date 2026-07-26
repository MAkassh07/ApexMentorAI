import React, { useState } from 'react';
import { Brain, Search, BookOpen, ShieldCheck, Sparkles, X, CheckCircle2, AlertTriangle, TrendingUp, Cpu, Award } from 'lucide-react';
import { loadCandidateMemory, CandidateMemory } from '../services/memoryEngine';
import { KNOWLEDGE_BASE, RAGKnowledgeDoc, retrieveKnowledge } from '../services/ragEngine';

interface RAGAndMemoryModalProps {
  isOpen: boolean;
  onClose: () => void;
  activeCategory?: string;
  currentCode?: string;
}

export const RAGAndMemoryModal: React.FC<RAGAndMemoryModalProps> = ({
  isOpen,
  onClose,
  activeCategory = 'Data Structures & Algorithms',
  currentCode = '',
}) => {
  const [activeTab, setActiveTab] = useState<'memory' | 'rag'>('memory');
  const [searchQuery, setSearchQuery] = useState('');
  const [memory] = useState<CandidateMemory>(loadCandidateMemory());

  if (!isOpen) return null;

  const filteredDocs = searchQuery.trim()
    ? retrieveKnowledge(searchQuery, activeCategory, currentCode, 6)
    : KNOWLEDGE_BASE;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4 animate-fade-in">
      <div className="relative w-full max-w-5xl max-h-[90vh] bg-zinc-950 border border-zinc-800 rounded-2xl shadow-2xl flex flex-col overflow-hidden text-zinc-100 font-sans">
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-zinc-800/80 bg-zinc-900/60">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-purple-500/10 border border-purple-500/20 text-purple-400">
              <Brain className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-semibold tracking-tight text-zinc-100 flex items-center gap-2">
                Self-Improving Memory & RAG Knowledge Hub
                <span className="px-2 py-0.5 text-[10px] font-mono font-medium tracking-wide uppercase bg-purple-500/15 text-purple-300 border border-purple-500/30 rounded-full">
                  AI Grounding Active
                </span>
              </h2>
              <p className="text-xs text-zinc-400">
                Persistent candidate memory, historical weakness tracking, and FAANG architectural pattern retrieval.
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-lg text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Switcher */}
        <div className="flex items-center gap-2 px-6 pt-3 pb-2 bg-zinc-900/30 border-b border-zinc-800/50">
          <button
            onClick={() => setActiveTab('memory')}
            className={`flex items-center gap-2 px-4 py-2 text-xs font-medium rounded-lg transition-all ${
              activeTab === 'memory'
                ? 'bg-purple-600/20 text-purple-300 border border-purple-500/30 shadow-sm'
                : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/50'
            }`}
          >
            <Brain className="w-4 h-4" />
            Candidate Memory Engine ({memory.sessionsCompletedCount} Sessions)
          </button>
          <button
            onClick={() => setActiveTab('rag')}
            className={`flex items-center gap-2 px-4 py-2 text-xs font-medium rounded-lg transition-all ${
              activeTab === 'rag'
                ? 'bg-cyan-600/20 text-cyan-300 border border-cyan-500/30 shadow-sm'
                : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/50'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            RAG Knowledge Inspector ({KNOWLEDGE_BASE.length} Patterns)
          </button>
        </div>

        {/* Content Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {activeTab === 'memory' ? (
            <div className="space-y-6">
              {/* Overview Metrics Cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-4 rounded-xl bg-zinc-900/60 border border-zinc-800 flex items-center gap-3">
                  <div className="p-3 rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                    <CheckCircle2 className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs text-zinc-400 uppercase tracking-wider font-mono">
                      Sessions Analyzed
                    </div>
                    <div className="text-xl font-bold text-zinc-100 font-mono">
                      {memory.sessionsCompletedCount} Completed
                    </div>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-zinc-900/60 border border-zinc-800 flex items-center gap-3">
                  <div className="p-3 rounded-lg bg-amber-500/10 text-amber-400 border border-amber-500/20">
                    <AlertTriangle className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs text-zinc-400 uppercase tracking-wider font-mono">
                      Tracked Weak Spots
                    </div>
                    <div className="text-xl font-bold text-zinc-100 font-mono">
                      {memory.weaknesses.length} Patterns
                    </div>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-zinc-900/60 border border-zinc-800 flex items-center gap-3">
                  <div className="p-3 rounded-lg bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                    <TrendingUp className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs text-zinc-400 uppercase tracking-wider font-mono">
                      Confidence Score
                    </div>
                    <div className="text-xl font-bold text-zinc-100 font-mono">
                      {memory.confidenceTrend[memory.confidenceTrend.length - 1]?.score || 88}%
                    </div>
                  </div>
                </div>
              </div>

              {/* Strengths & Weaknesses Split */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Strengths */}
                <div className="p-5 rounded-xl bg-zinc-900/40 border border-emerald-900/30">
                  <h3 className="text-sm font-semibold text-emerald-400 flex items-center gap-2 mb-3">
                    <CheckCircle2 className="w-4 h-4" />
                    Verified Strengths & Strong Patterns
                  </h3>
                  <ul className="space-y-2">
                    {memory.strengths.map((str, i) => (
                      <li key={i} className="text-xs text-zinc-300 flex items-start gap-2 bg-emerald-950/20 p-2.5 rounded-lg border border-emerald-800/20">
                        <Sparkles className="w-3.5 h-3.5 text-emerald-400 mt-0.5 shrink-0" />
                        <span>{str}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Areas for Growth */}
                <div className="p-5 rounded-xl bg-zinc-900/40 border border-amber-900/30">
                  <h3 className="text-sm font-semibold text-amber-400 flex items-center gap-2 mb-3">
                    <AlertTriangle className="w-4 h-4" />
                    Targeted Growth Areas & Weak Spots
                  </h3>
                  <ul className="space-y-2">
                    {memory.weaknesses.map((weak, i) => (
                      <li key={i} className="text-xs text-zinc-300 flex items-start gap-2 bg-amber-950/20 p-2.5 rounded-lg border border-amber-800/20">
                        <Cpu className="w-3.5 h-3.5 text-amber-400 mt-0.5 shrink-0" />
                        <span>{weak}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Communication Profile & Recent Session Logs */}
              <div className="p-5 rounded-xl bg-zinc-900/60 border border-zinc-800 space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-semibold text-zinc-200 flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-purple-400" />
                    Communication Profile & AI Adaptive Strategy
                  </h3>
                  <span className="text-xs font-mono text-zinc-400">
                    Language: <span className="text-purple-300 uppercase">{memory.preferredLanguage}</span>
                  </span>
                </div>
                <p className="text-xs text-zinc-300 bg-zinc-950 p-3 rounded-lg border border-zinc-800/80 font-mono">
                  {memory.communicationStyle}
                </p>

                <h4 className="text-xs font-mono uppercase tracking-wider text-zinc-400 pt-2">
                  Recent Interview Memory Log
                </h4>
                <div className="space-y-2">
                  {memory.recentSessionsSummary.map((sum, i) => (
                    <div key={i} className="text-xs text-zinc-300 bg-zinc-900 p-2.5 rounded-lg border border-zinc-800/60 flex items-center gap-2">
                      <Award className="w-3.5 h-3.5 text-purple-400 shrink-0" />
                      <span>{sum}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Search input */}
              <div className="relative">
                <Search className="absolute left-3.5 top-3 w-4 h-4 text-zinc-400" />
                <input
                  type="text"
                  placeholder="Search FAANG patterns, LeetCode Blind 75, System Design Primer..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 bg-zinc-900 border border-zinc-800 rounded-xl text-xs text-zinc-100 placeholder-zinc-500 focus:outline-none focus:border-cyan-500/50 transition-all font-sans"
                />
              </div>

              {/* Knowledge Docs List */}
              <div className="grid grid-cols-1 gap-4">
                {filteredDocs.map((doc) => (
                  <div key={doc.id} className="p-5 rounded-xl bg-zinc-900/50 border border-zinc-800/80 hover:border-cyan-500/30 transition-all space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="p-1.5 rounded-md bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                          <BookOpen className="w-3.5 h-3.5" />
                        </span>
                        <h4 className="text-sm font-semibold text-zinc-100">{doc.title}</h4>
                      </div>
                      <span className="text-[11px] font-mono px-2 py-0.5 rounded-md bg-zinc-800 text-cyan-300">
                        {doc.source}
                      </span>
                    </div>

                    <p className="text-xs text-zinc-300 leading-relaxed font-mono bg-zinc-950 p-3 rounded-lg border border-zinc-800/50">
                      {doc.content}
                    </p>

                    <div className="flex flex-wrap items-center gap-1.5 pt-1">
                      {doc.keyConcepts.map((concept, idx) => (
                        <span key={idx} className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-zinc-800/80 text-zinc-400 border border-zinc-700/50">
                          #{concept}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="px-6 py-3 border-t border-zinc-800/80 bg-zinc-900/60 flex items-center justify-between text-xs text-zinc-400">
          <div className="flex items-center gap-2 font-mono">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            ApexMentor Memory Engine v2.4 Active
          </div>
          <button
            onClick={onClose}
            className="px-4 py-1.5 rounded-lg bg-zinc-800 text-zinc-200 hover:bg-zinc-700 transition-colors font-medium"
          >
            Close Window
          </button>
        </div>

      </div>
    </div>
  );
};
