/**
 * @license
 * ApexMentor AI - Multi-Agent AI OS Orchestra Bar
 */

import React, { useState } from 'react';
import {
  Sparkles,
  Bot,
  ChevronDown,
  ChevronUp,
  Cpu,
  Zap,
  CheckCircle2,
  AlertTriangle,
  Brain,
  ShieldCheck,
  TrendingUp,
  Code2,
  Gauge,
  HelpCircle,
} from 'lucide-react';
import { AgentInfo, AgentType } from '../types';

interface MultiAgentBarProps {
  agents: Record<AgentType, AgentInfo>;
  latestInsight?: string;
  isProcessing: boolean;
}

export const MultiAgentBar: React.FC<MultiAgentBarProps> = ({
  agents,
  latestInsight,
  isProcessing,
}) => {
  const [expanded, setExpanded] = useState(false);

  const agentList: AgentInfo[] = Object.values(agents) as AgentInfo[];

  return (
    <div className="w-full border-b border-[#1F1F23] bg-[#0A0A0C] px-4 py-1.5 transition-all">
      <div className="mx-auto flex max-w-7xl items-center justify-between">
        {/* Left: AI OS Status Indicator & Active Count */}
        <div className="flex items-center space-x-3">
          <div className="flex items-center space-x-2 rounded border border-[#27272A] bg-[#0F0F12] px-2.5 py-1 text-xs font-mono">
            <Cpu className={`h-3.5 w-3.5 text-[#8B5CF6] ${isProcessing ? 'animate-spin' : ''}`} />
            <span className="font-bold text-[#FAFAFA] uppercase text-[10px] tracking-wider">14-Agent Ensemble</span>
            <span className="flex h-1.5 w-1.5 rounded-full bg-[#10B981] shadow-[0_0_6px_#10B981]"></span>
          </div>

          {/* Real-time Ticker / Stream Message */}
          <div className="hidden items-center space-x-2 text-xs text-[#A1A1AA] md:flex font-mono">
            <span className="text-[10px] uppercase tracking-widest text-[#71717A] font-bold">Insight Stream:</span>
            <span className="truncate max-w-md text-[11px] text-[#FAFAFA]">
              {isProcessing
                ? '[ANALYZING] Synthesizing consensus across code, voice, and complexity...'
                : latestInsight || '[EVAL] Calibrator, Psychologist & Bar Raiser active.'}
            </span>
          </div>
        </div>

        {/* Center: Agent Avatars Row */}
        <div className="hidden items-center -space-x-1 sm:flex">
          {agentList.slice(0, 8).map((agent) => (
            <div
              key={agent.type}
              className="group relative flex h-6 w-6 items-center justify-center rounded border border-[#1F1F23] bg-[#0F0F12] transition-transform hover:z-10 hover:scale-110"
              style={{ borderColor: agent.color }}
              title={`${agent.name} (${agent.role})`}
            >
              <img
                src={agent.avatar}
                alt={agent.name}
                className="h-full w-full rounded object-cover opacity-85 group-hover:opacity-100"
              />
              {agent.status === 'active' && (
                <span className="absolute -top-0.5 -right-0.5 h-1.5 w-1.5 rounded-full bg-[#10B981] shadow-[0_0_4px_#10B981]"></span>
              )}
            </div>
          ))}
          <span className="pl-2 font-mono text-[10px] text-[#71717A] uppercase">+6 MORE</span>
        </div>

        {/* Right: Drawer Toggle Button */}
        <button
          onClick={() => setExpanded(!expanded)}
          className="flex items-center space-x-1.5 rounded border border-[#27272A] bg-[#0F0F12] px-2.5 py-1 text-[11px] font-mono text-[#A1A1AA] hover:border-[#8B5CF6] hover:text-[#FAFAFA]"
        >
          <Bot className="h-3.5 w-3.5 text-[#8B5CF6]" />
          <span className="uppercase tracking-wider text-[10px]">Inspect Ensemble</span>
          {expanded ? (
            <ChevronUp className="h-3.5 w-3.5 text-[#71717A]" />
          ) : (
            <ChevronDown className="h-3.5 w-3.5 text-[#71717A]" />
          )}
        </button>
      </div>

      {/* Expanded Agent Grid Drawer */}
      {expanded && (
        <div className="mx-auto mt-3 max-w-7xl rounded-xl border border-[#1F1F23] bg-[#0A0A0C] p-4 shadow-2xl transition-all">
          <div className="mb-3 flex items-center justify-between border-b border-[#1F1F23] pb-2">
            <div>
              <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-[#FAFAFA]">
                ApexMentor AI Multi-Agent Intelligence System
              </h3>
              <p className="text-[10px] text-[#A1A1AA]">
                14 specialized neural agents evaluating every keystroke, voice hesitation, and system design decision.
              </p>
            </div>
            <div className="flex items-center space-x-2 rounded bg-[#050505] border border-[#27272A] px-2.5 py-1 text-[10px] font-mono text-[#10B981]">
              <ShieldCheck className="h-3.5 w-3.5" />
              <span className="uppercase">Real-Time Consensus Active</span>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {agentList.map((agent) => (
              <div
                key={agent.type}
                className="flex flex-col justify-between rounded-lg border border-[#1F1F23] bg-[#0F0F12] p-2.5 transition-all hover:border-[#8B5CF6]/50"
              >
                <div className="flex items-center space-x-2.5">
                  <img
                    src={agent.avatar}
                    alt={agent.name}
                    className="h-7 w-7 rounded border border-[#27272A] object-cover"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between">
                      <span className="truncate font-mono text-xs font-semibold text-[#FAFAFA]">
                        {agent.name}
                      </span>
                      <span
                        className="h-1.5 w-1.5 rounded-full"
                        style={{ backgroundColor: agent.color }}
                      ></span>
                    </div>
                    <p className="truncate text-[9px] uppercase tracking-wider text-[#71717A]">{agent.role}</p>
                  </div>
                </div>

                <div className="mt-2 text-[11px] text-[#A1A1AA]">
                  <p className="line-clamp-2 font-mono text-[10px] text-[#D4D4D8]">
                    "{agent.lastInsight || 'Monitoring session metrics...'}"
                  </p>
                </div>

                <div className="mt-2 flex items-center justify-between border-t border-[#1F1F23] pt-1.5 text-[10px] font-mono">
                  <span className="text-[#71717A] uppercase text-[9px]">Confidence</span>
                  <span className="font-bold text-[#8B5CF6]">{agent.confidence}%</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
