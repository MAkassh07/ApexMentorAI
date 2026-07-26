import React from 'react';
import { HelpCircle, X, Keyboard } from 'lucide-react';

interface KeyboardShortcutsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const KeyboardShortcutsModal: React.FC<KeyboardShortcutsModalProps> = ({
  isOpen,
  onClose,
}) => {
  if (!isOpen) return null;

  const shortcuts = [
    { key: 'Ctrl + Enter', desc: 'Submit Solution for Staff L6 Bar Raiser Evaluation' },
    { key: 'Ctrl + R', desc: 'Run Code Execution in Sandboxed Container' },
    { key: 'Ctrl + /', desc: 'Request Strategic Interviewer Hint' },
    { key: 'Ctrl + K', desc: 'Open Command Palette' },
    { key: 'Ctrl + Shift + T', desc: 'Export Transcript & Report (PDF / Markdown)' },
    { key: 'Ctrl + Shift + D', desc: 'Open Code Diff Viewer & Baseline Comparison' },
    { key: 'Esc', desc: 'Close open modals or exit Fullscreen Focus Mode' },
    { key: '?', desc: 'Open Keyboard Shortcuts Guide' },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-4 animate-fade-in font-sans">
      <div className="relative w-full max-w-md bg-zinc-950 border border-zinc-800 rounded-2xl shadow-2xl overflow-hidden text-zinc-100 flex flex-col">
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-zinc-800/80 bg-zinc-900/60">
          <div className="flex items-center gap-2">
            <Keyboard className="w-5 h-5 text-purple-400" />
            <h2 className="text-sm font-bold text-white">Keyboard Shortcuts</h2>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded text-zinc-400 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Shortcuts Table */}
        <div className="p-6 space-y-3 font-mono text-xs">
          {shortcuts.map((sc, i) => (
            <div key={i} className="flex items-center justify-between p-2.5 rounded-xl border border-zinc-800/60 bg-zinc-900/40">
              <span className="text-zinc-300 font-sans">{sc.desc}</span>
              <kbd className="px-2 py-1 rounded bg-zinc-800 border border-zinc-700 text-purple-300 font-bold shrink-0">
                {sc.key}
              </kbd>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};
