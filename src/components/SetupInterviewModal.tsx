/**
 * @license
 * ApexMentor AI - Setup & Target Company Track Modal
 */

import React, { useState } from 'react';
import {
  Settings,
  X,
  CheckCircle2,
  BrainCircuit,
  Zap,
  Target,
  Layers,
  Sparkles,
} from 'lucide-react';
import { CompanyTrack, InterviewCategory, InterviewLevel } from '../types';

interface SetupInterviewModalProps {
  currentCompany: CompanyTrack;
  currentLevel: InterviewLevel;
  currentCategory: InterviewCategory;
  onSaveSetup: (
    company: CompanyTrack,
    level: InterviewLevel,
    category: InterviewCategory
  ) => void;
  onClose: () => void;
}

const COMPANIES: CompanyTrack[] = [
  'Google',
  'Meta',
  'Amazon',
  'Microsoft',
  'Apple',
  'OpenAI',
  'Anthropic',
  'Startup CTO',
  'Principal Engineer',
];

const LEVELS: InterviewLevel[] = [
  'Junior (L3)',
  'Mid-Level (L4)',
  'Senior (L5)',
  'Staff (L6)',
  'Principal (L7+)',
];

const CATEGORIES: InterviewCategory[] = [
  'Data Structures & Algorithms',
  'System Design',
  'Behavioral & Leadership',
  'Low Level Design',
  'Frontend Architecture',
  'Backend Systems',
  'Machine Learning & AI',
  'Cloud & DevOps',
];

export const SetupInterviewModal: React.FC<SetupInterviewModalProps> = ({
  currentCompany,
  currentLevel,
  currentCategory,
  onSaveSetup,
  onClose,
}) => {
  const [company, setCompany] = useState<CompanyTrack>(currentCompany);
  const [level, setLevel] = useState<InterviewLevel>(currentLevel);
  const [category, setCategory] = useState<InterviewCategory>(currentCategory);

  const handleSave = () => {
    onSaveSetup(company, level, category);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4">
      <div className="relative w-full max-w-2xl rounded-lg border border-[#1F1F23] bg-[#0A0A0C] p-5 shadow-2xl overflow-hidden font-sans">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#1F1F23] pb-2.5 font-mono">
          <div className="flex items-center space-x-2">
            <Settings className="h-4 w-4 text-[#8B5CF6]" />
            <h2 className="text-xs font-bold text-[#FAFAFA] uppercase tracking-wider">
              Target Track & AI Rigor Configuration
            </h2>
          </div>
          <button
            onClick={onClose}
            className="rounded p-1 text-[#71717A] hover:bg-[#0F0F12] hover:text-[#FAFAFA]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="space-y-4 my-4 max-h-[70vh] overflow-y-auto font-mono text-xs pr-1">
          {/* Target Company Track */}
          <div>
            <label className="block text-[#A1A1AA] font-bold text-[10px] uppercase mb-1.5">
              1. Target Company Persona & Benchmark Expectations
            </label>
            <div className="grid grid-cols-3 gap-1.5">
              {COMPANIES.map((c) => (
                <button
                  key={c}
                  onClick={() => setCompany(c)}
                  className={`flex items-center justify-between rounded border p-2 transition-all ${
                    company === c
                      ? 'border-[#8B5CF6] bg-[#8B5CF6] font-bold text-white shadow-[0_0_8px_rgba(139,92,246,0.3)]'
                      : 'border-[#1F1F23] bg-[#0F0F12] text-[#A1A1AA] hover:text-[#FAFAFA]'
                  }`}
                >
                  <span className="uppercase text-[10px]">{c}</span>
                  {company === c && <CheckCircle2 className="h-3 w-3 text-white" />}
                </button>
              ))}
            </div>
          </div>

          {/* Role Target Level */}
          <div>
            <label className="block text-[#A1A1AA] font-bold text-[10px] uppercase mb-1.5">
              2. Target Seniority Rank
            </label>
            <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-3">
              {LEVELS.map((lvl) => (
                <button
                  key={lvl}
                  onClick={() => setLevel(lvl)}
                  className={`flex items-center justify-between rounded border p-2 transition-all ${
                    level === lvl
                      ? 'border-[#8B5CF6] bg-[#8B5CF6] font-bold text-white shadow-[0_0_8px_rgba(139,92,246,0.3)]'
                      : 'border-[#1F1F23] bg-[#0F0F12] text-[#A1A1AA] hover:text-[#FAFAFA]'
                  }`}
                >
                  <span className="uppercase text-[10px]">{lvl}</span>
                  {level === lvl && <CheckCircle2 className="h-3 w-3 text-white" />}
                </button>
              ))}
            </div>
          </div>

          {/* Domain Category */}
          <div>
            <label className="block text-[#A1A1AA] font-bold text-[10px] uppercase mb-1.5">
              3. Specialized Technical Interview Domain
            </label>
            <div className="grid grid-cols-2 gap-1.5">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setCategory(cat)}
                  className={`flex items-center justify-between rounded border p-2 transition-all ${
                    category === cat
                      ? 'border-[#8B5CF6] bg-[#8B5CF6] font-bold text-white shadow-[0_0_8px_rgba(139,92,246,0.3)]'
                      : 'border-[#1F1F23] bg-[#0F0F12] text-[#A1A1AA] hover:text-[#FAFAFA]'
                  }`}
                >
                  <span className="truncate uppercase text-[10px]">{cat}</span>
                  {category === cat && <CheckCircle2 className="h-3 w-3 text-white shrink-0" />}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Footer Save */}
        <div className="flex items-center justify-end space-x-2 border-t border-[#1F1F23] pt-3 font-mono text-xs uppercase">
          <button
            onClick={onClose}
            className="rounded border border-[#1F1F23] bg-[#0F0F12] px-3.5 py-1.5 text-[#A1A1AA] hover:bg-[#1F1F23] hover:text-[#FAFAFA]"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="flex items-center space-x-1.5 rounded bg-[#8B5CF6] px-4 py-1.5 font-bold text-white shadow-[0_0_12px_rgba(139,92,246,0.3)] hover:bg-[#8B5CF6]/90 tracking-wider"
          >
            <Zap className="h-3.5 w-3.5 fill-white" />
            <span>Apply Track & Enter Room</span>
          </button>
        </div>
      </div>
    </div>
  );
};
