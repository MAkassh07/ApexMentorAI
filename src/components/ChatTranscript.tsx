/**
 * @license
 * ApexMentor AI - Chat Transcript & Agent Highlights Component
 */

import React, { useState, useRef, useEffect } from 'react';
import { Send, User, Bot, Sparkles, AlertCircle, CheckCircle2, Info, ArrowUpRight } from 'lucide-react';
import { InterviewMessage, AgentInsight } from '../types';

interface ChatTranscriptProps {
  messages: InterviewMessage[];
  onSendMessage: (text: string) => void;
  isProcessing: boolean;
}

export const ChatTranscript: React.FC<ChatTranscriptProps> = ({
  messages,
  onSendMessage,
  isProcessing,
}) => {
  const [inputText, setInputText] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isProcessing]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim() || isProcessing) return;
    onSendMessage(inputText.trim());
    setInputText('');
  };

  const handleQuickPrompt = (promptText: string) => {
    if (isProcessing) return;
    onSendMessage(promptText);
  };

  return (
    <div className="flex h-full flex-col rounded-lg border border-[#1F1F23] bg-[#0A0A0C] p-3 shadow-xl">
      {/* Transcript Header */}
      <div className="mb-2 flex items-center justify-between border-b border-[#1F1F23] pb-2 font-mono">
        <div className="flex items-center space-x-2">
          <Bot className="h-3.5 w-3.5 text-[#8B5CF6]" />
          <span className="text-xs font-bold text-[#FAFAFA] uppercase tracking-wider">
            Live Dialogue Stream
          </span>
        </div>
        <span className="text-[10px] text-[#71717A] uppercase">
          {messages.length} TURNS
        </span>
      </div>

      {/* Messages Feed */}
      <div className="flex-1 overflow-y-auto space-y-3 pr-1 text-xs">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex flex-col space-y-1 ${
              msg.sender === 'candidate' ? 'items-end' : 'items-start'
            }`}
          >
            {/* Sender Label */}
            <div className="flex items-center space-x-1.5 text-[10px] text-[#A1A1AA] font-mono">
              {msg.sender === 'candidate' ? (
                <>
                  <span className="uppercase text-[9px] text-[#A1A1AA]">Candidate</span>
                  <User className="h-3 w-3 text-[#10B981]" />
                </>
              ) : (
                <>
                  <Bot className="h-3 w-3 text-[#8B5CF6]" />
                  <span className="text-[#8B5CF6] font-bold uppercase text-[9px]">Interviewer Prime</span>
                  <span className="text-[#71717A] text-[9px]">{msg.timestamp}</span>
                </>
              )}
            </div>

            {/* Bubble */}
            <div
              className={`rounded p-2.5 max-w-[92%] leading-relaxed ${
                msg.sender === 'candidate'
                  ? 'bg-[#8B5CF6] text-white shadow-[0_0_12px_rgba(139,92,246,0.3)] font-sans'
                  : 'border border-[#1F1F23] bg-[#0F0F12] text-[#FAFAFA] font-sans'
              }`}
            >
              <p className="whitespace-pre-wrap text-[12px]">{msg.text}</p>

              {msg.codeSnippet && (
                <pre className="mt-2 overflow-x-auto rounded border border-[#27272A] bg-[#050505] p-2 font-mono text-[10px] text-[#10B981]">
                  <code>{msg.codeSnippet}</code>
                </pre>
              )}
            </div>

            {/* Attached Reasoning Trace & RAG Docs */}
            {msg.reasoningTrace && msg.reasoningTrace.length > 0 && (
              <details className="mt-1.5 w-full max-w-[95%] border border-purple-900/30 bg-purple-950/20 rounded p-2 text-[10px] font-mono">
                <summary className="cursor-pointer font-bold text-purple-300 hover:text-purple-200 flex items-center gap-1.5 uppercase tracking-wider">
                  <Sparkles className="h-3 w-3 text-purple-400" />
                  Tree-of-Thought Reasoning Trace ({msg.reasoningTrace.length} Steps)
                </summary>
                <div className="mt-2 space-y-1.5 pt-1 border-t border-purple-900/30 text-zinc-300">
                  {msg.reasoningTrace.map((rt, i) => (
                    <div key={i} className="flex items-start gap-1.5">
                      <span className="text-purple-400 font-bold shrink-0">[{rt.step}]:</span>
                      <span>{rt.thought}</span>
                    </div>
                  ))}
                </div>
              </details>
            )}

            {/* Attached AI Agent Highlights */}
            {msg.agentInsights && msg.agentInsights.length > 0 && (
              <div className="mt-1 w-full space-y-1 max-w-[95%]">
                {msg.agentInsights.map((insight, idx) => (
                  <div
                    key={idx}
                    className="flex items-start space-x-2 rounded border border-[#1F1F23] bg-[#050505] p-2 font-mono text-[10px]"
                  >
                    <Sparkles className="h-3 w-3 text-amber-400 shrink-0 mt-0.5" />
                    <div>
                      <span className="font-bold text-[#8B5CF6] uppercase">{insight.agent}: </span>
                      <span className="text-[#A1A1AA]">{insight.text}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}

        {isProcessing && (
          <div className="rounded-xl border border-amber-500/30 bg-amber-950/20 p-3 space-y-2 font-mono text-[11px] animate-fade-in">
            <div className="flex items-center space-x-2 text-amber-400 font-bold uppercase tracking-wider text-[10px]">
              <Sparkles className="h-3.5 w-3.5 text-amber-400 animate-spin" />
              <span>🧠 AI Multi-Agent Pipeline Working...</span>
            </div>
            <div className="space-y-1 text-zinc-300 text-[10px] pl-2 border-l border-amber-500/40">
              <div className="flex items-center space-x-1.5 text-emerald-400">
                <span>✓</span>
                <span>Retrieving FAANG Algorithm Patterns & Memory</span>
              </div>
              <div className="flex items-center space-x-1.5 text-emerald-400">
                <span>✓</span>
                <span>Evaluating Code Correctness & Edge Cases</span>
              </div>
              <div className="flex items-center space-x-1.5 text-purple-300">
                <span>✓</span>
                <span>Measuring Candidate STAR Communication Clarity</span>
              </div>
              <div className="flex items-center space-x-1.5 text-amber-300 animate-pulse">
                <span>➔</span>
                <span>Updating Skill Graph & Synthesizing Response...</span>
              </div>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Quick Action Chips */}
      <div className="mt-2 flex items-center space-x-1.5 overflow-x-auto py-1 font-mono text-[10px]">
        <button
          onClick={() => handleQuickPrompt('I would like to walk through my proposed strategy before writing code.')}
          className="shrink-0 rounded border border-[#1F1F23] bg-[#0F0F12] px-2 py-0.5 text-[#A1A1AA] hover:border-[#8B5CF6] hover:text-[#FAFAFA] uppercase tracking-wider"
        >
          💡 Walkthrough Strategy
        </button>
        <button
          onClick={() => handleQuickPrompt('Let us discuss the Time & Space complexity tradeoffs of this approach.')}
          className="shrink-0 rounded border border-[#1F1F23] bg-[#0F0F12] px-2 py-0.5 text-[#A1A1AA] hover:border-[#8B5CF6] hover:text-[#FAFAFA] uppercase tracking-wider"
        >
          🧮 Big-O Tradeoffs
        </button>
        <button
          onClick={() => handleQuickPrompt('What edge cases or memory boundaries should I be most concerned about?')}
          className="shrink-0 rounded border border-[#1F1F23] bg-[#0F0F12] px-2 py-0.5 text-[#A1A1AA] hover:border-[#8B5CF6] hover:text-[#FAFAFA] uppercase tracking-wider"
        >
          🛡️ Ask Edge Cases
        </button>
      </div>

      {/* Text Input */}
      <form onSubmit={handleSubmit} className="mt-2 flex items-center space-x-1.5">
        <input
          type="text"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          placeholder="Type explanation or answer to interviewer..."
          disabled={isProcessing}
          className="flex-1 rounded border border-[#1F1F23] bg-[#050505] px-3 py-1.5 text-xs text-[#FAFAFA] placeholder-[#71717A] focus:border-[#8B5CF6] focus:outline-none disabled:opacity-50"
        />
        <button
          type="submit"
          disabled={!inputText.trim() || isProcessing}
          className="flex h-7 w-7 items-center justify-center rounded bg-[#8B5CF6] text-white transition-all hover:bg-[#8B5CF6]/90 disabled:opacity-40 shadow-[0_0_8px_rgba(139,92,246,0.3)]"
        >
          <Send className="h-3.5 w-3.5" />
        </button>
      </form>
    </div>
  );
};
