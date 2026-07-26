import React, { useState, useEffect } from 'react';
import { Play, Pause, RotateCcw, FastForward, X, History, Sparkles } from 'lucide-react';

interface CodePlaybackModalProps {
  isOpen: boolean;
  onClose: () => void;
  code: string;
  questionTitle: string;
}

export const CodePlaybackModal: React.FC<CodePlaybackModalProps> = ({
  isOpen,
  onClose,
  code,
  questionTitle,
}) => {
  const lines = code.split('\n');
  const [currentStep, setCurrentStep] = useState(1);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    let timer: any;
    if (isPlaying && currentStep < lines.length) {
      timer = setTimeout(() => {
        setCurrentStep((prev) => prev + 1);
      }, 400);
    } else if (currentStep >= lines.length) {
      setIsPlaying(false);
    }
    return () => clearTimeout(timer);
  }, [isPlaying, currentStep, lines.length]);

  if (!isOpen) return null;

  const visibleCode = lines.slice(0, currentStep).join('\n');

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-4 animate-fade-in font-sans">
      <div className="relative w-full max-w-3xl bg-zinc-950 border border-zinc-800 rounded-2xl shadow-2xl overflow-hidden text-zinc-100 flex flex-col max-h-[85vh]">
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-zinc-800/80 bg-zinc-900/60">
          <div className="flex items-center gap-2">
            <History className="w-5 h-5 text-cyan-400" />
            <h2 className="text-sm font-bold text-white">Code Construction Playback • {questionTitle}</h2>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded text-zinc-400 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Playback Timeline Controls */}
        <div className="p-4 bg-zinc-900/40 border-b border-zinc-800 flex items-center justify-between gap-4 font-mono text-xs px-6">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="p-2 rounded-lg bg-cyan-500 text-black hover:bg-cyan-400 font-bold transition-all shadow-sm flex items-center gap-1.5"
            >
              {isPlaying ? <Pause className="w-4 h-4 fill-black" /> : <Play className="w-4 h-4 fill-black" />}
              <span>{isPlaying ? 'Pause' : 'Play Replay'}</span>
            </button>

            <button
              onClick={() => { setCurrentStep(1); setIsPlaying(false); }}
              className="p-2 rounded-lg border border-zinc-800 bg-zinc-900 text-zinc-300 hover:text-white hover:bg-zinc-800 transition-all"
              title="Reset"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>

          <div className="flex items-center gap-3 flex-1 max-w-md">
            <input
              type="range"
              min={1}
              max={lines.length}
              value={currentStep}
              onChange={(e) => setCurrentStep(Number(e.target.value))}
              className="w-full accent-cyan-400 cursor-pointer"
            />
            <span className="text-zinc-400 text-[11px] whitespace-nowrap">
              Line {currentStep} / {lines.length}
            </span>
          </div>
        </div>

        {/* Replay Code Display */}
        <div className="flex-1 overflow-y-auto p-6 font-mono text-xs text-cyan-300 bg-zinc-950 leading-relaxed min-h-[300px]">
          <pre className="whitespace-pre-wrap">{visibleCode}</pre>
        </div>

      </div>
    </div>
  );
};
