/**
 * @license
 * ApexMentor AI - AI Interviewer Neural Avatar & Voice Input
 */

import React, { useState, useEffect, useRef } from 'react';
import {
  Mic,
  MicOff,
  Volume2,
  VolumeX,
  Radio,
  Bot,
  Sparkles,
  Zap,
} from 'lucide-react';

interface InterviewerAvatarProps {
  isSpeaking: boolean;
  isProcessing: boolean;
  latestSpeechText?: string;
  onSendCandidateSpeech: (text: string) => void;
  audioEnabled: boolean;
}

export const InterviewerAvatar: React.FC<InterviewerAvatarProps> = ({
  isSpeaking,
  isProcessing,
  latestSpeechText,
  onSendCandidateSpeech,
  audioEnabled,
}) => {
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const recognitionRef = useRef<any>(null);

  // Initialize Web Speech Recognition if supported
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const SpeechRecognition =
        (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

      if (SpeechRecognition) {
        const rec = new SpeechRecognition();
        rec.continuous = true;
        rec.interimResults = true;
        rec.lang = 'en-US';

        rec.onresult = (event: any) => {
          let current = '';
          for (let i = event.resultIndex; i < event.results.length; i++) {
            current += event.results[i][0].transcript;
          }
          setTranscript(current);
        };

        rec.onerror = (e: any) => {
          console.warn('Speech recognition error:', e);
          setIsListening(false);
        };

        rec.onend = () => {
          setIsListening(false);
        };

        recognitionRef.current = rec;
      }
    }
  }, []);

  // Text-To-Speech for AI Interviewer Output
  useEffect(() => {
    if (audioEnabled && latestSpeechText && typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(latestSpeechText);
      utterance.rate = 1.05;
      utterance.pitch = 1.0;
      window.speechSynthesis.speak(utterance);
    }
  }, [latestSpeechText, audioEnabled]);

  const toggleMic = () => {
    if (!recognitionRef.current) {
      alert('Speech recognition is not supported in this browser. You can type your responses in chat!');
      return;
    }

    if (isListening) {
      recognitionRef.current.stop();
      setIsListening(false);
      if (transcript.trim()) {
        onSendCandidateSpeech(transcript.trim());
        setTranscript('');
      }
    } else {
      setTranscript('');
      recognitionRef.current.start();
      setIsListening(true);
    }
  };

  const submitSpokenText = () => {
    if (transcript.trim()) {
      onSendCandidateSpeech(transcript.trim());
      setTranscript('');
      if (isListening && recognitionRef.current) {
        recognitionRef.current.stop();
        setIsListening(false);
      }
    }
  };

  return (
    <div className="relative flex flex-col items-center justify-between rounded-lg border border-[#1F1F23] bg-[#0A0A0C] p-3 shadow-xl h-full">
      {/* Neural Node Avatar */}
      <div className="relative flex flex-col items-center my-1">
        {/* Pulsing Glow Rings */}
        <div
          className={`absolute -inset-3 rounded-full opacity-25 blur-md transition-all duration-700 ${
            isProcessing
              ? 'bg-amber-500 animate-pulse'
              : isSpeaking
              ? 'bg-[#10B981] animate-ping'
              : 'bg-[#8B5CF6]'
          }`}
        ></div>

        {/* Geometric Avatar Frame */}
        <div className="relative flex h-16 w-16 items-center justify-center rounded-lg border border-[#8B5CF6]/60 bg-[#0F0F12] shadow-[0_0_12px_rgba(139,92,246,0.25)]">
          <img
            src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80"
            alt="AI Interviewer"
            className="h-full w-full rounded object-cover"
          />

          {/* Activity Badge */}
          <div className="absolute -bottom-1 -right-1 flex h-5 w-5 items-center justify-center rounded border border-[#1F1F23] bg-[#8B5CF6]">
            <Bot className="h-3 w-3 text-white" />
          </div>
        </div>

        {/* State Label Badge */}
        <div className="mt-2 flex items-center space-x-1.5 rounded border border-[#27272A] bg-[#050505] px-2 py-0.5 font-mono text-[10px]">
          <span
            className={`h-1.5 w-1.5 rounded-full ${
              isProcessing
                ? 'bg-amber-400 animate-ping'
                : isSpeaking
                ? 'bg-[#10B981] shadow-[0_0_4px_#10B981]'
                : 'bg-[#8B5CF6] shadow-[0_0_4px_#8B5CF6]'
            }`}
          ></span>
          <span className="font-bold text-[#FAFAFA] uppercase tracking-wider">
            {isProcessing
              ? 'Reasoning...'
              : isSpeaking
              ? 'Speaking'
              : 'Observing'}
          </span>
        </div>

        {/* Live Telemetry: Communication Score & AI Confidence */}
        <div className="mt-2.5 w-full space-y-1.5 font-mono text-[9px] border-t border-zinc-800/80 pt-2">
          <div className="flex items-center justify-between text-zinc-400">
            <span>Live Communication</span>
            <span className="text-emerald-400 font-bold">78%</span>
          </div>
          <div className="h-1 w-full bg-zinc-800 rounded-full overflow-hidden">
            <div className="h-full bg-emerald-500 w-[78%]"></div>
          </div>

          <div className="flex items-center justify-between text-zinc-400 pt-0.5">
            <span>AI Confidence</span>
            <span className="text-purple-400 font-bold">96%</span>
          </div>
          <div className="h-1 w-full bg-zinc-800 rounded-full overflow-hidden">
            <div className="h-full bg-purple-500 w-[96%]"></div>
          </div>
        </div>
      </div>

      {/* Voice Input Section */}
      <div className="w-full border-t border-[#1F1F23] pt-2 mt-2 font-mono">
        <div className="flex items-center justify-between mb-1.5 text-[10px]">
          <span className="font-bold text-[#A1A1AA] uppercase tracking-wider">
            Voice Link
          </span>
          {isListening && (
            <span className="flex items-center space-x-1 text-[#10B981] animate-pulse uppercase">
              <Radio className="h-3 w-3" />
              <span>REC</span>
            </span>
          )}
        </div>

        {/* Live Speech Buffer Box */}
        {isListening && (
          <div className="mb-2 rounded border border-[#10B981]/40 bg-[#10B981]/10 p-1.5 text-[10px] text-[#10B981]">
            <p className="line-clamp-2">{transcript || 'Listening to your voice...'}</p>
            <button
              onClick={submitSpokenText}
              disabled={!transcript.trim()}
              className="mt-1 flex items-center space-x-1 rounded bg-[#10B981] px-2 py-0.5 font-bold text-black hover:bg-[#10B981]/90 disabled:opacity-50 uppercase text-[9px]"
            >
              <Zap className="h-2.5 w-2.5" />
              <span>Transmit Voice</span>
            </button>
          </div>
        )}

        <button
          onClick={toggleMic}
          className={`flex w-full items-center justify-center space-x-1.5 rounded border py-1.5 text-[11px] font-bold transition-all uppercase tracking-wider ${
            isListening
              ? 'border-[#10B981] bg-[#10B981] text-black shadow-[0_0_12px_rgba(16,185,129,0.3)]'
              : 'border-[#27272A] bg-[#0F0F12] text-[#FAFAFA] hover:border-[#8B5CF6]'
          }`}
        >
          {isListening ? (
            <>
              <MicOff className="h-3.5 w-3.5 text-black" />
              <span>Stop Recording</span>
            </>
          ) : (
            <>
              <Mic className="h-3.5 w-3.5 text-[#8B5CF6]" />
              <span>Talk Aloud</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
};
