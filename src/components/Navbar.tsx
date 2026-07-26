/**
 * @license
 * ApexMentor AI - Navigation Header
 */

import React from 'react';
import {
  Home,
  Target,
  TrendingUp,
  BookOpen,
  Award,
  Settings,
  Flame,
  Zap,
  Volume2,
  VolumeX,
  Sparkles,
  Cpu,
} from 'lucide-react';
import { CompanyTrack, CandidateProfile } from '../types';

interface NavbarProps {
  activeTab: 'home' | 'workspace' | 'analytics' | 'learning' | 'achievements' | 'settings';
  setActiveTab: (tab: 'home' | 'workspace' | 'analytics' | 'learning' | 'achievements' | 'settings') => void;
  selectedCompany: CompanyTrack;
  onOpenSetup: () => void;
  onOpenRAGMemory: () => void;
  audioEnabled: boolean;
  setAudioEnabled: (val: boolean) => void;
  profile: CandidateProfile;
  isSessionActive: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  selectedCompany,
  onOpenSetup,
  onOpenRAGMemory,
  audioEnabled,
  setAudioEnabled,
  profile,
  isSessionActive,
}) => {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#1F1F23] bg-[#0A0A0C]">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-4 sm:px-6">
        {/* Brand Logo & Geometric Tagline */}
        <div className="flex items-center space-x-3">
          <div className="relative flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-[#8B5CF6] to-[#D946EF] shadow-[0_0_12px_rgba(139,92,246,0.3)]">
            <span className="font-black text-xs text-white tracking-tighter">AX</span>
            {isSessionActive && (
              <span className="absolute -top-1 -right-1 flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#10B981] opacity-75"></span>
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#10B981] shadow-[0_0_6px_#10B981]"></span>
              </span>
            )}
          </div>

          <div>
            <div className="flex items-center space-x-2">
              <h1 className="text-sm font-bold tracking-tight text-[#FAFAFA]">
                APEXMENTOR <span className="font-mono text-[#8B5CF6]">AI</span>
              </h1>
              <span className="rounded-sm border border-[#27272A] bg-[#18181B] px-1.5 py-0.5 text-[9px] font-mono uppercase tracking-wider text-[#8B5CF6]">
                OS v4.2
              </span>
            </div>
            <p className="hidden text-[10px] uppercase tracking-widest text-[#A1A1AA] sm:block leading-none">
              Distributed Intelligence Engine
            </p>
          </div>
        </div>

        {/* Center Navigation Tabs - Linear/Notion Style */}
        <nav className="flex items-center space-x-1 rounded-lg border border-zinc-800 bg-zinc-950 p-1 font-sans">
          <button
            onClick={() => setActiveTab('home')}
            className={`flex items-center space-x-1.5 rounded-md px-3 py-1 text-xs transition-all ${
              activeTab === 'home'
                ? 'bg-zinc-800 text-white font-medium shadow-sm'
                : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900'
            }`}
          >
            <Home className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Home</span>
          </button>

          <button
            onClick={() => setActiveTab('workspace')}
            className={`flex items-center space-x-1.5 rounded-md px-3 py-1 text-xs transition-all ${
              activeTab === 'workspace'
                ? 'bg-purple-600 text-white font-medium shadow-sm'
                : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900'
            }`}
          >
            <Target className="h-3.5 w-3.5" />
            <span>Interview</span>
          </button>

          <button
            onClick={() => setActiveTab('analytics')}
            className={`flex items-center space-x-1.5 rounded-md px-3 py-1 text-xs transition-all ${
              activeTab === 'analytics'
                ? 'bg-zinc-800 text-white font-medium shadow-sm'
                : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900'
            }`}
          >
            <TrendingUp className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Progress</span>
          </button>

          <button
            onClick={() => setActiveTab('learning')}
            className={`flex items-center space-x-1.5 rounded-md px-3 py-1 text-xs transition-all ${
              activeTab === 'learning'
                ? 'bg-zinc-800 text-white font-medium shadow-sm'
                : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900'
            }`}
          >
            <BookOpen className="h-3.5 w-3.5" />
            <span className="hidden md:inline">Learn</span>
          </button>

          <button
            onClick={() => setActiveTab('achievements')}
            className={`flex items-center space-x-1.5 rounded-md px-3 py-1 text-xs transition-all ${
              activeTab === 'achievements'
                ? 'bg-zinc-800 text-white font-medium shadow-sm'
                : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900'
            }`}
          >
            <Award className="h-3.5 w-3.5" />
            <span className="hidden lg:inline">Badges</span>
          </button>

          <button
            onClick={() => setActiveTab('settings')}
            className={`flex items-center space-x-1.5 rounded-md px-2.5 py-1 text-xs transition-all ${
              activeTab === 'settings'
                ? 'bg-zinc-800 text-white font-medium shadow-sm'
                : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900'
            }`}
            title="Settings & Track Calibration"
          >
            <Settings className="h-3.5 w-3.5" />
          </button>
        </nav>

        {/* Right Controls */}
        <div className="flex items-center space-x-2 sm:space-x-3">
          {/* RAG Memory & Knowledge Hub Button */}
          <button
            onClick={onOpenRAGMemory}
            className="group flex items-center space-x-1.5 rounded border border-purple-500/30 bg-purple-950/20 px-2.5 py-1 text-xs transition-all hover:border-purple-400 hover:bg-purple-900/30"
            title="Inspect Candidate Long-Term Memory & RAG Knowledge"
          >
            <Sparkles className="h-3.5 w-3.5 text-purple-400 group-hover:animate-pulse" />
            <span className="font-mono text-[11px] text-purple-200 font-medium hidden sm:inline">
              Memory & RAG
            </span>
          </button>

          {/* Target Track Selector Badge */}
          <button
            onClick={onOpenSetup}
            className="group flex items-center space-x-2 rounded border border-[#27272A] bg-[#0F0F12] px-2.5 py-1 text-xs transition-all hover:border-[#8B5CF6]"
            title="Configure Target Track"
          >
            <div className="h-1.5 w-1.5 rounded-full bg-[#8B5CF6] shadow-[0_0_6px_#8B5CF6]"></div>
            <span className="font-mono text-[11px] text-[#FAFAFA] group-hover:text-[#8B5CF6]">
              {selectedCompany}
            </span>
            <span className="text-[9px] font-mono text-[#71717A] uppercase">Track</span>
            <Settings className="h-3 w-3 text-[#A1A1AA] group-hover:text-[#8B5CF6]" />
          </button>

          {/* User Telemetry Pill */}
          <div className="hidden items-center space-x-2 border-x border-[#1F1F23] px-3 py-1 font-mono text-[11px] text-[#A1A1AA] md:flex">
            <div className="flex items-center space-x-1 text-amber-400">
              <Zap className="h-3 w-3 fill-amber-400" />
              <span className="font-bold">{profile.totalXP}</span>
            </div>
            <span className="text-[#27272A]">|</span>
            <div className="flex items-center space-x-1 text-orange-400">
              <Flame className="h-3 w-3 fill-orange-400" />
              <span className="font-bold">{profile.streakDays}d</span>
            </div>
            <span className="text-[#27272A]">|</span>
            <div className="flex items-center space-x-1 text-[#10B981]">
              <Award className="h-3 w-3 text-[#10B981]" />
              <span className="font-bold">{profile.readinessScores[selectedCompany] || 88}%</span>
            </div>
          </div>

          {/* Audio Synthesis Toggle */}
          <button
            onClick={() => setAudioEnabled(!audioEnabled)}
            className={`flex h-7 w-7 items-center justify-center rounded border transition-all ${
              audioEnabled
                ? 'border-[#10B981]/40 bg-[#10B981]/10 text-[#10B981] shadow-[0_0_8px_rgba(16,185,129,0.2)]'
                : 'border-[#1F1F23] bg-[#0F0F12] text-[#71717A] hover:text-[#A1A1AA]'
            }`}
            title={audioEnabled ? 'Neural Audio Link Active' : 'Audio Link Muted'}
          >
            {audioEnabled ? <Volume2 className="h-3.5 w-3.5" /> : <VolumeX className="h-3.5 w-3.5" />}
          </button>

          {/* Command Palette Trigger */}
          <button
            onClick={() => {
              window.dispatchEvent(new KeyboardEvent('keydown', { key: 'k', ctrlKey: true }));
            }}
            className="flex items-center space-x-1.5 rounded border border-zinc-800 bg-zinc-900/80 px-2.5 py-1 font-mono text-[11px] text-zinc-400 hover:text-white hover:border-zinc-700 transition-all hidden lg:flex"
            title="Command Palette (Ctrl + K)"
          >
            <span className="text-purple-400 font-bold">⌘K</span>
            <span>Search</span>
          </button>
        </div>
      </div>
    </header>
  );
};
