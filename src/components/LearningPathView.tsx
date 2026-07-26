import React, { useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  Calendar,
  Clock,
  Sparkles,
  ArrowRight,
  Brain,
  Search,
  Code2,
  ShieldCheck,
  ChevronRight,
  Flame,
} from 'lucide-react';
import { KNOWLEDGE_BASE } from '../services/ragEngine';

interface LearningPathViewProps {
  onStartDrill: (category: string) => void;
}

export const LearningPathView: React.FC<LearningPathViewProps> = ({ onStartDrill }) => {
  const [activeFilter, setActiveFilter] = useState<'all' | 'dsa' | 'sysdesign' | 'behavioral'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const [days, setDays] = useState([
    { day: 1, topic: 'Dynamic Programming Memory Limits', task: 'Review state compression and bottom-up DP table bounds', mins: 30, done: true },
    { day: 2, topic: 'vLLM PagedAttention KV Cache', task: 'Study virtual block allocation and prefix hash caching', mins: 45, done: true },
    { day: 3, topic: 'HNSW Vector Search Min-Heap Top-K', task: 'Practice cosine similarity heap maintenance in O(N log K)', mins: 35, done: false },
    { day: 4, topic: 'Sliding Window Rate Limiting', task: 'Implement Redis ZSET atomic window log cleanup scripts', mins: 40, done: false },
    { day: 5, topic: 'STAR Behavioral Conflict Resolution', task: 'Record 3-min oral articulation of technical disagreement', mins: 30, done: false },
    { day: 6, topic: 'Staff L6 Timed Bar Raiser Drill', task: 'Complete high-pressure 25-minute mock interview', mins: 45, done: false },
    { day: 7, topic: 'Readiness Verification & Review', task: 'Retake target track evaluation to verify +10% score growth', mins: 50, done: false },
  ]);

  const toggleDay = (index: number) => {
    setDays((prev) =>
      prev.map((d, i) => (i === index ? { ...d, done: !d.done } : d))
    );
  };

  const filteredDocs = KNOWLEDGE_BASE.filter((doc) => {
    if (activeFilter === 'dsa' && doc.category !== 'Data Structures & Algorithms') return false;
    if (activeFilter === 'sysdesign' && doc.category !== 'System Design') return false;
    if (activeFilter === 'behavioral' && doc.category !== 'Behavioral & Leadership') return false;

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      return (
        doc.title.toLowerCase().includes(q) ||
        doc.keyConcepts.some((c) => c.toLowerCase().includes(q))
      );
    }
    return true;
  });

  return (
    <div className="flex-1 overflow-y-auto bg-zinc-950 p-4 sm:p-8 font-sans text-zinc-100">
      <div className="mx-auto max-w-6xl space-y-8">
        
        {/* Contextual Header Helper */}
        <div className="flex items-center justify-between border-b border-zinc-800/60 pb-3">
          <div className="flex items-center gap-2 font-mono text-xs text-zinc-400">
            <span className="flex h-2 w-2 rounded-full bg-cyan-500 shadow-[0_0_8px_#06B6D4]"></span>
            <span>Where am I? <strong className="text-zinc-200 font-semibold">Learning & Study Plan Hub</strong></span>
            <span className="text-zinc-600">|</span>
            <span>What to do? <strong className="text-zinc-200 font-semibold">Complete daily spaced repetition tasks or study FAANG patterns</strong></span>
          </div>
        </div>

        {/* Hero Section */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 p-6 sm:p-8 rounded-2xl border border-zinc-800 bg-zinc-900/40">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-300 font-mono text-xs">
              <Sparkles className="w-3.5 h-3.5" />
              7-Day Spaced Repetition Engine
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
              Targeted FAANG Learning Plan
            </h1>
            <p className="text-xs sm:text-sm text-zinc-400 max-w-2xl">
              Generated dynamically based on your historical interview weaknesses, edge case mistakes, and memory logs.
            </p>
          </div>

          <div className="flex items-center gap-3 font-mono text-xs text-zinc-300">
            <div className="p-3 rounded-xl bg-zinc-900 border border-zinc-800 text-center">
              <div className="text-lg font-bold text-emerald-400">2 / 7</div>
              <div className="text-[10px] text-zinc-500 uppercase">Days Done</div>
            </div>
            <div className="p-3 rounded-xl bg-zinc-900 border border-zinc-800 text-center">
              <div className="text-lg font-bold text-cyan-400">275 min</div>
              <div className="text-[10px] text-zinc-500 uppercase">Plan Total</div>
            </div>
          </div>
        </div>

        {/* 7-Day Checklist Timeline */}
        <div className="space-y-4">
          <h2 className="text-base font-bold text-white flex items-center gap-2">
            <Calendar className="w-4 h-4 text-purple-400" />
            Your Personalized 7-Day Spaced Repetition Study Plan
          </h2>

          <div className="grid grid-cols-1 gap-3">
            {days.map((item, idx) => (
              <div
                key={idx}
                onClick={() => toggleDay(idx)}
                className={`flex items-start gap-4 p-4 rounded-xl border cursor-pointer transition-all ${
                  item.done
                    ? 'border-emerald-900/40 bg-emerald-950/10 text-zinc-400'
                    : 'border-zinc-800 bg-zinc-900/50 hover:border-zinc-700 text-zinc-100'
                }`}
              >
                <div className={`p-2 rounded-lg mt-0.5 border ${item.done ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30' : 'bg-zinc-800 text-zinc-400 border-zinc-700'}`}>
                  <CheckCircle2 className="w-4 h-4" />
                </div>

                <div className="flex-1 space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono font-bold text-purple-400 uppercase">
                      Day {item.day} • {item.topic}
                    </span>
                    <span className="text-[10px] font-mono text-zinc-400 flex items-center gap-1">
                      <Clock className="w-3 h-3 text-zinc-500" /> {item.mins} mins
                    </span>
                  </div>
                  <p className={`text-xs ${item.done ? 'line-through text-zinc-500' : 'text-zinc-300'}`}>
                    {item.task}
                  </p>
                </div>

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onStartDrill(item.topic);
                  }}
                  className="px-3 py-1.5 rounded-lg border border-purple-500/30 bg-purple-950/30 text-purple-200 hover:bg-purple-900/50 text-xs font-mono font-medium flex items-center gap-1 shrink-0"
                >
                  Start Drill <ArrowRight className="w-3 h-3" />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* FAANG Architectural Knowledge Hub */}
        <div className="space-y-4 pt-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <h2 className="text-base font-bold text-white flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-cyan-400" />
              FAANG Architectural Knowledge Base & RAG Cards
            </h2>

            {/* Filter Tabs */}
            <div className="flex items-center gap-1 font-mono text-xs bg-zinc-900 p-1 rounded-lg border border-zinc-800">
              <button
                onClick={() => setActiveFilter('all')}
                className={`px-3 py-1 rounded-md transition-all ${activeFilter === 'all' ? 'bg-zinc-800 text-white font-medium' : 'text-zinc-400 hover:text-white'}`}
              >
                All
              </button>
              <button
                onClick={() => setActiveFilter('dsa')}
                className={`px-3 py-1 rounded-md transition-all ${activeFilter === 'dsa' ? 'bg-zinc-800 text-white font-medium' : 'text-zinc-400 hover:text-white'}`}
              >
                DSA
              </button>
              <button
                onClick={() => setActiveFilter('sysdesign')}
                className={`px-3 py-1 rounded-md transition-all ${activeFilter === 'sysdesign' ? 'bg-zinc-800 text-white font-medium' : 'text-zinc-400 hover:text-white'}`}
              >
                System Design
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredDocs.map((doc) => (
              <div key={doc.id} className="p-5 rounded-2xl border border-zinc-800 bg-zinc-900/40 hover:border-cyan-500/30 transition-all space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-bold text-white">{doc.title}</h3>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-cyan-950/40 border border-cyan-800/40 text-cyan-300">
                    {doc.source}
                  </span>
                </div>

                <p className="text-xs text-zinc-300 font-mono leading-relaxed bg-zinc-950 p-3 rounded-xl border border-zinc-800/80">
                  {doc.content}
                </p>

                <div className="flex items-center justify-between pt-1">
                  <div className="flex flex-wrap gap-1">
                    {doc.keyConcepts.map((c, i) => (
                      <span key={i} className="text-[10px] font-mono text-zinc-400 bg-zinc-800 px-2 py-0.5 rounded">
                        #{c}
                      </span>
                    ))}
                  </div>

                  <button
                    onClick={() => onStartDrill(doc.category)}
                    className="text-xs text-cyan-400 hover:text-cyan-300 font-medium inline-flex items-center gap-1 font-mono"
                  >
                    Practice Pattern <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};
