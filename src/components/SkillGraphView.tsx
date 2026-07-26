/**
 * @license
 * ApexMentor AI - Living Skill Knowledge Graph
 */

import React, { useState } from 'react';
import {
  BrainCircuit,
  TrendingUp,
  AlertCircle,
  CheckCircle2,
  Zap,
  ArrowRight,
  Filter,
  Sparkles,
  Award,
} from 'lucide-react';
import { SkillNode, InterviewCategory, CompanyTrack } from '../types';

interface SkillGraphViewProps {
  skillNodes: SkillNode[];
  onSelectSkillForDrill: (skill: SkillNode) => void;
  selectedCompany: CompanyTrack;
}

export const SkillGraphView: React.FC<SkillGraphViewProps> = ({
  skillNodes,
  onSelectSkillForDrill,
  selectedCompany,
}) => {
  const [selectedNodeId, setSelectedNodeId] = useState<string>(skillNodes[0]?.id || '');
  const [categoryFilter, setCategoryFilter] = useState<string>('All');

  const selectedNode = skillNodes.find((n) => n.id === selectedNodeId) || skillNodes[0];

  const filteredNodes =
    categoryFilter === 'All'
      ? skillNodes
      : skillNodes.filter((n) => n.category === categoryFilter);

  return (
    <div className="flex flex-1 flex-col overflow-hidden bg-[#050505] p-3 sm:p-5">
      {/* Header */}
      <div className="mb-3 flex flex-col justify-between gap-3 border-b border-[#1F1F23] pb-3 sm:flex-row sm:items-center font-mono">
        <div>
          <div className="flex items-center space-x-2">
            <BrainCircuit className="h-5 w-5 text-[#8B5CF6]" />
            <h1 className="text-sm font-extrabold text-[#FAFAFA] uppercase tracking-wider">
              Living Skill Vector Knowledge Graph
            </h1>
          </div>
          <p className="mt-0.5 text-[10px] text-[#A1A1AA] font-sans">
            Real-time mastery matrix tracked across every mock interview, code execution, and trade-off explanation.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex items-center space-x-1.5 overflow-x-auto text-[10px] font-mono uppercase">
          <Filter className="h-3.5 w-3.5 text-[#71717A]" />
          {['All', 'Data Structures & Algorithms', 'System Design', 'Backend Systems', 'Machine Learning & AI'].map(
            (cat) => (
              <button
                key={cat}
                onClick={() => setCategoryFilter(cat)}
                className={`rounded border px-2.5 py-1 transition-all ${
                  categoryFilter === cat
                    ? 'border-[#8B5CF6] bg-[#8B5CF6] font-bold text-white shadow-[0_0_8px_rgba(139,92,246,0.3)]'
                    : 'border-[#1F1F23] bg-[#0F0F12] text-[#A1A1AA] hover:text-[#FAFAFA]'
                }`}
              >
                {cat}
              </button>
            )
          )}
        </div>
      </div>

      {/* Split Grid: Interactive SVG Graph (Left 7 Cols) + Detail Drawer (Right 5 Cols) */}
      <div className="grid flex-1 grid-cols-1 gap-4 overflow-hidden lg:grid-cols-12">
        {/* Left: SVG Knowledge Graph Canvas */}
        <div className="relative flex flex-col items-center justify-center rounded-lg border border-[#1F1F23] bg-[#0A0A0C] p-4 shadow-xl lg:col-span-7 overflow-hidden">
          <div className="absolute top-3 left-3 flex items-center space-x-1.5 rounded border border-[#27272A] bg-[#050505] px-2.5 py-1 text-[10px] font-mono text-[#FAFAFA] uppercase">
            <Sparkles className="h-3 w-3 text-amber-400" />
            <span>Interactive Node Topology</span>
          </div>

          {/* SVG Connection Lines & Nodes */}
          <div className="relative w-full h-[380px] flex items-center justify-center">
            <svg className="absolute inset-0 h-full w-full">
              <defs>
                <linearGradient id="lineGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0.4" />
                  <stop offset="100%" stopColor="#10B981" stopOpacity="0.4" />
                </linearGradient>
              </defs>

              {/* Sample Connection Network Lines */}
              <line x1="20%" y1="30%" x2="50%" y2="50%" stroke="url(#lineGrad)" strokeWidth="1.5" strokeDasharray="4 4" />
              <line x1="50%" y1="50%" x2="80%" y2="30%" stroke="url(#lineGrad)" strokeWidth="1.5" />
              <line x1="50%" y1="50%" x2="35%" y2="75%" stroke="url(#lineGrad)" strokeWidth="1.5" />
              <line x1="50%" y1="50%" x2="70%" y2="75%" stroke="url(#lineGrad)" strokeWidth="1.5" />
            </svg>

            {/* Interactive Graph Nodes Grid */}
            <div className="relative z-10 grid grid-cols-2 gap-4 sm:grid-cols-3 max-w-xl">
              {filteredNodes.map((node) => {
                const isSelected = node.id === selectedNode.id;
                return (
                  <button
                    key={node.id}
                    onClick={() => setSelectedNodeId(node.id)}
                    className={`group relative flex flex-col items-center rounded border p-2.5 font-mono transition-all duration-300 hover:scale-105 ${
                      isSelected
                        ? 'border-[#8B5CF6] bg-[#0F0F12] shadow-[0_0_12px_rgba(139,92,246,0.3)]'
                        : 'border-[#1F1F23] bg-[#0A0A0C] hover:border-[#27272A]'
                    }`}
                  >
                    <div className="flex h-9 w-9 items-center justify-center rounded bg-[#050505] border border-[#27272A] text-[#8B5CF6] group-hover:border-[#8B5CF6]">
                      <BrainCircuit className="h-4 w-4" />
                    </div>
                    <span className="mt-2 text-center text-[11px] font-bold text-[#FAFAFA] line-clamp-1">
                      {node.name}
                    </span>
                    <div className="mt-1 flex items-center space-x-1 text-[9px] uppercase">
                      <span className="text-[#71717A]">Mastery:</span>
                      <span className="font-bold text-[#10B981]">{node.mastery}%</span>
                    </div>

                    {/* Decay Pulse Warning */}
                    {node.decayRisk === 'high' && (
                      <span className="absolute -top-1 -right-1 flex h-2.5 w-2.5">
                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-rose-400 opacity-75"></span>
                        <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-rose-500"></span>
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right: Selected Node Detail Drawer */}
        <div className="flex flex-col justify-between rounded-lg border border-[#1F1F23] bg-[#0A0A0C] p-4 shadow-xl lg:col-span-5 overflow-y-auto">
          <div>
            <div className="flex items-center justify-between border-b border-[#1F1F23] pb-2 font-mono">
              <div>
                <span className="rounded bg-[#8B5CF6]/10 px-2 py-0.5 text-[9px] text-[#8B5CF6] border border-[#8B5CF6]/30 uppercase">
                  {selectedNode.category}
                </span>
                <h2 className="mt-1 text-sm font-bold text-[#FAFAFA] uppercase">{selectedNode.name}</h2>
              </div>
              <div className="text-right">
                <div className="text-xl font-black text-[#10B981]">{selectedNode.mastery}%</div>
                <div className="text-[9px] text-[#71717A] uppercase">Mastery Index</div>
              </div>
            </div>

            <p className="mt-2.5 text-xs leading-relaxed text-[#A1A1AA]">{selectedNode.description}</p>

            {/* Growth & Decay Risk Metrics */}
            <div className="mt-3 grid grid-cols-2 gap-2.5 font-mono text-xs">
              <div className="rounded border border-[#1F1F23] bg-[#0F0F12] p-2.5">
                <div className="flex items-center space-x-1 text-[#10B981] text-[10px] uppercase font-bold">
                  <TrendingUp className="h-3.5 w-3.5" />
                  <span>Growth Vector</span>
                </div>
                <div className="mt-1 text-sm font-extrabold text-[#FAFAFA]">
                  +{selectedNode.growthVector}% this week
                </div>
              </div>

              <div className="rounded border border-[#1F1F23] bg-[#0F0F12] p-2.5">
                <div className="flex items-center space-x-1 text-amber-400 text-[10px] uppercase font-bold">
                  <AlertCircle className="h-3.5 w-3.5" />
                  <span>Decay Risk</span>
                </div>
                <div className="mt-1 text-sm font-extrabold text-[#FAFAFA] capitalize">
                  {selectedNode.decayRisk} Risk
                </div>
              </div>
            </div>

            {/* Target Company Relevance Breakdown */}
            <div className="mt-4">
              <h3 className="font-mono text-[10px] font-bold text-[#A1A1AA] uppercase mb-1.5">
                Target Track Relevance Index
              </h3>
              <div className="space-y-1.5 font-mono text-[10px]">
                {Object.entries(selectedNode.companyRelevance || {}).map(([comp, score]) => (
                  <div key={comp} className="flex items-center justify-between">
                    <span className="text-[#A1A1AA] uppercase">{comp}</span>
                    <div className="flex items-center space-x-2">
                      <div className="h-1.5 w-24 rounded-full bg-[#1F1F23] overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-[#8B5CF6] to-[#10B981]"
                          style={{ width: `${score}%` }}
                        ></div>
                      </div>
                      <span className="font-bold text-[#FAFAFA]">{score}%</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Action Button: Launch Practice Drill */}
          <div className="mt-4 border-t border-[#1F1F23] pt-3">
            <button
              onClick={() => onSelectSkillForDrill(selectedNode)}
              className="flex w-full items-center justify-center space-x-2 rounded bg-[#8B5CF6] py-2.5 font-mono text-xs font-bold text-white shadow-[0_0_12px_rgba(139,92,246,0.3)] hover:bg-[#8B5CF6]/90 transition-all uppercase tracking-wider"
            >
              <Zap className="h-3.5 w-3.5 fill-white" />
              <span>Launch Targeted {selectedNode.name} Drill</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
