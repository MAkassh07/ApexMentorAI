import React, { useState, useEffect } from 'react';
import { FileText, X, Save, Check, Sparkles, BookOpen } from 'lucide-react';

interface SmartNotesDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  questionTitle: string;
}

export const SmartNotesDrawer: React.FC<SmartNotesDrawerProps> = ({
  isOpen,
  onClose,
  questionTitle,
}) => {
  const storageKey = `apexmentor_notes_${questionTitle.toLowerCase().replace(/\s+/g, '_')}`;
  const [notes, setNotes] = useState(() => {
    return localStorage.getItem(storageKey) || `## Session Scratchpad & Key Insights
- Edge cases identified: None, Empty Array, Single Node Loop
- Time Complexity Target: O(N log N)
- Trade-offs: Memory limit capped at 512MB
`;
  });
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    localStorage.setItem(storageKey, notes);
  }, [notes, storageKey]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-y-0 right-0 z-50 w-full sm:w-96 bg-zinc-950 border-l border-zinc-800 shadow-2xl p-4 font-sans text-zinc-100 flex flex-col justify-between animate-slide-left">
      <div className="space-y-4">
        <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
          <div className="flex items-center gap-2">
            <FileText className="w-4 h-4 text-purple-400" />
            <h2 className="text-xs font-bold text-white uppercase tracking-wider">
              Smart Interview Notes
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded text-zinc-400 hover:text-white transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="text-[11px] font-mono text-purple-300 bg-purple-950/20 border border-purple-900/30 p-2 rounded-lg flex items-center justify-between">
          <span>Auto-saved to Local Storage</span>
          <Check className="w-3.5 h-3.5 text-emerald-400" />
        </div>

        <textarea
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Jot down trade-offs, edge cases, formulas, or interviewer questions..."
          className="w-full h-[65vh] bg-zinc-900/60 border border-zinc-800 rounded-xl p-3 text-xs font-mono text-zinc-200 focus:outline-none focus:border-purple-500/50 leading-relaxed resize-none"
        />
      </div>

      <div className="pt-3 border-t border-zinc-800 flex items-center justify-between text-[11px] font-mono text-zinc-500">
        <span>{notes.length} Characters</span>
        <span className="text-purple-400">Attached to Session</span>
      </div>
    </div>
  );
};
