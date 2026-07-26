import React, { useState, useEffect } from 'react';
import {
  Search,
  Zap,
  Code2,
  Layers,
  ShieldCheck,
  TrendingUp,
  Award,
  Settings,
  FileText,
  GitCompare,
  Play,
  HelpCircle,
  X,
  Maximize2,
  Sparkles,
} from 'lucide-react';
import { CompanyTrack } from '../types';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigateTab: (tab: 'home' | 'workspace' | 'analytics' | 'learning' | 'achievements' | 'settings') => void;
  onRunCode?: () => void;
  onSubmitSolution?: () => void;
  onRequestHint?: () => void;
  onOpenExport?: () => void;
  onOpenDiff?: () => void;
  onOpenShortcuts?: () => void;
  onOpenNotes?: () => void;
  onToggleFocus?: () => void;
  onTriggerDemo?: () => void;
  onSelectCompanyTrack?: (company: CompanyTrack) => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  isOpen,
  onClose,
  onNavigateTab,
  onRunCode,
  onSubmitSolution,
  onRequestHint,
  onOpenExport,
  onOpenDiff,
  onOpenShortcuts,
  onOpenNotes,
  onToggleFocus,
  onTriggerDemo,
  onSelectCompanyTrack,
}) => {
  const [query, setQuery] = useState('');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (isOpen) onClose();
        else setQuery('');
      }
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const commands = [
    {
      category: 'Quick Actions',
      items: [
        { label: 'Run Code Execution', sub: 'Ctrl + R', icon: Zap, action: () => { onRunCode?.(); onClose(); } },
        { label: 'Submit Solution & L6 Evaluation', sub: 'Ctrl + Enter', icon: Play, action: () => { onSubmitSolution?.(); onClose(); } },
        { label: 'Request Strategic Hint', sub: 'Ctrl + /', icon: Sparkles, action: () => { onRequestHint?.(); onClose(); } },
        { label: 'Export Transcript & Report (PDF/MD)', sub: 'Ctrl + Shift + T', icon: FileText, action: () => { onOpenExport?.(); onClose(); } },
        { label: 'Compare Code Evolution (Diff Viewer)', sub: 'Ctrl + Shift + D', icon: GitCompare, action: () => { onOpenDiff?.(); onClose(); } },
        { label: 'Toggle Fullscreen Focus Mode', sub: 'Esc to exit', icon: Maximize2, action: () => { onToggleFocus?.(); onClose(); } },
        { label: 'Instant 1-Click Preloaded Demo', sub: 'Zero-setup test drive', icon: Zap, action: () => { onTriggerDemo?.(); onClose(); } },
      ],
    },
    {
      category: 'Navigation',
      items: [
        { label: 'Go to Command Home', sub: 'Overview & Quick Launch', icon: Zap, action: () => { onNavigateTab('home'); onClose(); } },
        { label: 'Go to Interview Workspace', sub: 'Clean Editor & Question', icon: Code2, action: () => { onNavigateTab('workspace'); onClose(); } },
        { label: 'Go to Analytics & Skill Graph', sub: 'Radar, Heatmap & Metrics', icon: TrendingUp, action: () => { onNavigateTab('analytics'); onClose(); } },
        { label: 'Go to Learning & Study Plan', sub: 'Spaced Repetition Engine', icon: Layers, action: () => { onNavigateTab('learning'); onClose(); } },
        { label: 'Go to Badges & Achievements', sub: 'Level & Certificates', icon: Award, action: () => { onNavigateTab('achievements'); onClose(); } },
        { label: 'Go to Settings & Calibration', sub: 'Preferences & Audio', icon: Settings, action: () => { onNavigateTab('settings'); onClose(); } },
      ],
    },
    {
      category: 'Company Question Packs',
      items: [
        { label: 'Switch Track to Google Staff L6', sub: 'Distributed Systems & DP', icon: ShieldCheck, action: () => { onSelectCompanyTrack?.('Google'); onClose(); } },
        { label: 'Switch Track to Meta L5 Senior', sub: 'Graphs & Systems Design', icon: ShieldCheck, action: () => { onSelectCompanyTrack?.('Meta'); onClose(); } },
        { label: 'Switch Track to OpenAI Bar Raiser', sub: 'KV-Cache & Embeddings', icon: ShieldCheck, action: () => { onSelectCompanyTrack?.('OpenAI'); onClose(); } },
        { label: 'Switch Track to Amazon Bar Raiser', sub: 'LP Principles & DSA', icon: ShieldCheck, action: () => { onSelectCompanyTrack?.('Amazon'); onClose(); } },
      ],
    },
  ];

  const filteredCommands = commands.map((cat) => ({
    ...cat,
    items: cat.items.filter((item) =>
      item.label.toLowerCase().includes(query.toLowerCase()) ||
      item.sub.toLowerCase().includes(query.toLowerCase())
    ),
  })).filter((cat) => cat.items.length > 0);

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center bg-black/80 backdrop-blur-sm pt-20 p-4 font-sans animate-fade-in">
      <div className="w-full max-w-xl rounded-2xl border border-zinc-800 bg-zinc-950 text-zinc-100 shadow-2xl overflow-hidden flex flex-col max-h-[80vh]">
        
        {/* Search Header */}
        <div className="flex items-center px-4 py-3 border-b border-zinc-800/80 bg-zinc-900/50">
          <Search className="w-5 h-5 text-purple-400 mr-3 shrink-0" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search commands, navigate, or switch tracks... (Ctrl + K)"
            className="w-full bg-transparent text-sm text-white focus:outline-none placeholder-zinc-500 font-sans"
            autoFocus
          />
          <button
            onClick={onClose}
            className="p-1 rounded text-zinc-500 hover:text-zinc-200 transition-colors ml-2"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Command List */}
        <div className="flex-1 overflow-y-auto p-2 space-y-4">
          {filteredCommands.length === 0 ? (
            <div className="py-8 text-center text-xs font-mono text-zinc-500">
              No matching commands found for "{query}".
            </div>
          ) : (
            filteredCommands.map((cat, idx) => (
              <div key={idx} className="space-y-1">
                <div className="px-3 py-1 text-[10px] font-mono uppercase tracking-wider text-zinc-500 font-semibold">
                  {cat.category}
                </div>
                {cat.items.map((item, i) => (
                  <button
                    key={i}
                    onClick={item.action}
                    className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl hover:bg-zinc-900/80 transition-all text-left group"
                  >
                    <div className="flex items-center gap-3">
                      <div className="p-1.5 rounded-lg border border-zinc-800 bg-zinc-900 text-zinc-400 group-hover:text-purple-300 group-hover:border-purple-500/30 transition-colors">
                        <item.icon className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="text-xs font-medium text-zinc-200 group-hover:text-white transition-colors">
                          {item.label}
                        </div>
                        <div className="text-[10px] font-mono text-zinc-500">
                          {item.sub}
                        </div>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        <div className="px-4 py-2 border-t border-zinc-800/80 bg-zinc-900/40 text-[11px] font-mono text-zinc-500 flex items-center justify-between">
          <span>Use ↑↓ to navigate, Enter to select</span>
          <span className="text-purple-400 font-semibold">ApexMentor Command Palette</span>
        </div>

      </div>
    </div>
  );
};
