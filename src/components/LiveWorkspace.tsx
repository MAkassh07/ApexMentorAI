/**
 * @license
 * ApexMentor AI - Live Interview Workspace Container
 */

import React, { useState } from 'react';
import { ProblemCard } from './ProblemCard';
import { InterviewerAvatar } from './InterviewerAvatar';
import { ChatTranscript } from './ChatTranscript';
import { CodeEditorPanel } from './CodeEditorPanel';
import { SystemDesignCanvas } from './SystemDesignCanvas';
import { InterviewTimer } from './InterviewTimer';
import { ExportTranscriptModal } from './ExportTranscriptModal';
import { CodeDiffModal } from './CodeDiffModal';
import { CodePlaybackModal } from './CodePlaybackModal';
import { SmartNotesDrawer } from './SmartNotesDrawer';
import { InterviewTimeMachineModal } from './InterviewTimeMachineModal';
import {
  Code2,
  Layers,
  Sparkles,
  Award,
  CheckCircle2,
  Zap,
  HelpCircle,
  FileText,
  GitCompare,
  History,
  Maximize2,
  Minimize2,
  Clock,
} from 'lucide-react';
import {
  Question,
  InterviewMessage,
  CodeExecutionResult,
  AgentInfo,
  AgentType,
  CompanyTrack,
} from '../types';

interface LiveWorkspaceProps {
  question: Question;
  messages: InterviewMessage[];
  onSendMessage: (text: string) => void;
  code: string;
  setCode: (code: string) => void;
  language: string;
  setLanguage: (lang: string) => void;
  onRunCode: () => void;
  onSubmitSolution: () => void;
  testCases: any[];
  executionResult: CodeExecutionResult | null;
  isRunningCode: boolean;
  isProcessingTurn: boolean;
  hintsUsed: number;
  onRequestHint: () => void;
  complexityAnalysis?: {
    timeComplexity: string;
    spaceComplexity: string;
    explanation: string;
  } | null;
  selectedCompany: CompanyTrack;
  audioEnabled: boolean;
  onFinishSession: () => void;
}

export const LiveWorkspace: React.FC<LiveWorkspaceProps> = ({
  question,
  messages,
  onSendMessage,
  code,
  setCode,
  language,
  setLanguage,
  onRunCode,
  onSubmitSolution,
  testCases,
  executionResult,
  isRunningCode,
  isProcessingTurn,
  hintsUsed,
  onRequestHint,
  complexityAnalysis,
  selectedCompany,
  audioEnabled,
  onFinishSession,
}) => {
  const [rightView, setRightView] = useState<'editor' | 'canvas'>('editor');
  const [isFocusMode, setIsFocusMode] = useState(false);
  const [isExportOpen, setIsExportOpen] = useState(false);
  const [isDiffOpen, setIsDiffOpen] = useState(false);
  const [isPlaybackOpen, setIsPlaybackOpen] = useState(false);
  const [isNotesOpen, setIsNotesOpen] = useState(false);
  const [isTimeMachineOpen, setIsTimeMachineOpen] = useState(false);

  const latestInterviewerMessage = messages
    .filter((m) => m.sender === 'interviewer')
    .slice(-1)[0]?.text;

  return (
    <div className={`flex flex-1 flex-col overflow-hidden bg-[#050505] ${isFocusMode ? 'p-1' : 'p-3 sm:p-4'}`}>
      {/* View Switcher & Tooling Header Bar */}
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 rounded-lg border border-[#1F1F23] bg-[#0A0A0C] p-2">
        <div className="flex items-center space-x-2 font-mono text-xs">
          <span className="flex h-2 w-2 rounded-full bg-[#10B981] shadow-[0_0_6px_#10B981]"></span>
          <span className="font-bold text-[#FAFAFA] uppercase tracking-wider">
            {selectedCompany} L6 Staff Track
          </span>
          <InterviewTimer />
        </div>

        {/* Productivity Tool Controls */}
        <div className="flex items-center space-x-1.5 font-mono text-xs">
          <button
            onClick={() => setIsNotesOpen(true)}
            className="flex items-center space-x-1 rounded border border-zinc-800 bg-zinc-900 px-2.5 py-1 text-[11px] text-zinc-300 hover:text-white hover:border-zinc-700 transition-all"
            title="Smart Session Notes"
          >
            <FileText className="h-3.5 w-3.5 text-purple-400" />
            <span className="hidden md:inline">Notes</span>
          </button>

          <button
            onClick={() => setIsDiffOpen(true)}
            className="flex items-center space-x-1 rounded border border-zinc-800 bg-zinc-900 px-2.5 py-1 text-[11px] text-zinc-300 hover:text-white hover:border-zinc-700 transition-all"
            title="Code Evolution Diff"
          >
            <GitCompare className="h-3.5 w-3.5 text-cyan-400" />
            <span className="hidden md:inline">Diff</span>
          </button>

          <button
            onClick={() => setIsTimeMachineOpen(true)}
            className="flex items-center space-x-1 rounded border border-purple-500/50 bg-purple-950/40 px-2.5 py-1 text-[11px] text-purple-300 hover:bg-purple-900/50 transition-all font-bold"
            title="Interview Time Machine & FAANG Replay"
          >
            <Clock className="h-3.5 w-3.5 text-purple-400" />
            <span className="hidden xl:inline">Time Machine</span>
          </button>

          <button
            onClick={() => setIsPlaybackOpen(true)}
            className="flex items-center space-x-1 rounded border border-zinc-800 bg-zinc-900 px-2.5 py-1 text-[11px] text-zinc-300 hover:text-white hover:border-zinc-700 transition-all"
            title="Code Playback History"
          >
            <History className="h-3.5 w-3.5 text-amber-400" />
            <span className="hidden lg:inline">Replay</span>
          </button>

          <button
            onClick={() => setIsExportOpen(true)}
            className="flex items-center space-x-1 rounded border border-zinc-800 bg-zinc-900 px-2.5 py-1 text-[11px] text-zinc-300 hover:text-white hover:border-zinc-700 transition-all"
            title="Export Transcript (PDF/MD)"
          >
            <FileText className="h-3.5 w-3.5 text-emerald-400" />
            <span className="hidden lg:inline">Export</span>
          </button>

          <button
            onClick={() => setIsFocusMode(!isFocusMode)}
            className="flex items-center space-x-1 rounded border border-zinc-800 bg-zinc-900 px-2 py-1 text-[11px] text-zinc-300 hover:text-white hover:border-zinc-700 transition-all"
            title="Toggle Fullscreen Focus Mode"
          >
            {isFocusMode ? <Minimize2 className="h-3.5 w-3.5 text-purple-400" /> : <Maximize2 className="h-3.5 w-3.5 text-purple-400" />}
          </button>

          {/* Mode Toggle: Code Editor vs Architecture Canvas */}
          <div className="flex rounded border border-[#1F1F23] bg-[#050505] p-0.5 ml-2">
            <button
              onClick={() => setRightView('editor')}
              className={`flex items-center space-x-1.5 rounded px-2.5 py-1 text-[11px] transition-all uppercase tracking-wider ${
                rightView === 'editor'
                  ? 'bg-[#8B5CF6] text-white font-bold shadow-[0_0_10px_rgba(139,92,246,0.3)]'
                  : 'text-[#A1A1AA] hover:text-[#FAFAFA]'
              }`}
            >
              <Code2 className="h-3.5 w-3.5" />
              <span>IDE</span>
            </button>

            <button
              onClick={() => setRightView('canvas')}
              className={`flex items-center space-x-1.5 rounded px-2.5 py-1 text-[11px] transition-all uppercase tracking-wider ${
                rightView === 'canvas'
                  ? 'bg-[#8B5CF6] text-white font-bold shadow-[0_0_10px_rgba(139,92,246,0.3)]'
                  : 'text-[#A1A1AA] hover:text-[#FAFAFA]'
              }`}
            >
              <Layers className="h-3.5 w-3.5" />
              <span>Canvas</span>
            </button>
          </div>

          <button
            onClick={onFinishSession}
            className="flex items-center space-x-1.5 rounded border border-[#10B981]/60 bg-[#10B981] px-3 py-1 font-mono text-[11px] font-bold text-black uppercase tracking-wider shadow-[0_0_12px_rgba(16,185,129,0.3)] hover:bg-[#10B981]/90"
          >
            <Award className="h-3.5 w-3.5 text-black" />
            <span>Finish & Report</span>
          </button>
        </div>
      </div>

      {/* Main Split Layout Grid */}
      <div className="grid flex-1 grid-cols-1 gap-3 overflow-hidden lg:grid-cols-12">
        {/* Left Column (5 Cols): Problem Prompt + Avatar + Chat Stream */}
        {!isFocusMode && (
          <div className="flex flex-col space-y-3 lg:col-span-5 overflow-hidden">
            {/* Top Half: Problem Description & Avatar */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 min-h-[220px]">
              <div className="sm:col-span-2 overflow-hidden">
                <ProblemCard
                  question={question}
                  hintsUsed={hintsUsed}
                  onRequestHint={onRequestHint}
                  difficultyLevel={question.difficulty}
                />
              </div>

              <div className="sm:col-span-1 overflow-hidden">
                <InterviewerAvatar
                  isSpeaking={false}
                  isProcessing={isProcessingTurn}
                  latestSpeechText={latestInterviewerMessage}
                  onSendCandidateSpeech={onSendMessage}
                  audioEnabled={audioEnabled}
                />
              </div>
            </div>

            {/* Bottom Half: Real-time Transcript & AI Agent Notes */}
            <div className="flex-1 overflow-hidden">
              <ChatTranscript
                messages={messages}
                onSendMessage={onSendMessage}
                isProcessing={isProcessingTurn}
              />
            </div>
          </div>
        )}

        {/* Right Column (7 or 12 Cols): IDE Editor or System Canvas */}
        <div className={`${isFocusMode ? 'lg:col-span-12' : 'lg:col-span-7'} flex flex-col overflow-hidden`}>
          {rightView === 'editor' ? (
            <CodeEditorPanel
              code={code}
              setCode={setCode}
              language={language}
              setLanguage={setLanguage}
              onRunCode={onRunCode}
              onSubmitSolution={onSubmitSolution}
              testCases={testCases}
              executionResult={executionResult}
              isRunningCode={isRunningCode}
              complexityAnalysis={complexityAnalysis}
              initialCodeTemplates={question.initialCode}
            />
          ) : (
            <SystemDesignCanvas />
          )}
        </div>
      </div>

      {/* Modals & Drawers */}
      <ExportTranscriptModal
        isOpen={isExportOpen}
        onClose={() => setIsExportOpen(false)}
        question={question}
        messages={messages}
        code={code}
        selectedCompany={selectedCompany}
      />

      <CodeDiffModal
        isOpen={isDiffOpen}
        onClose={() => setIsDiffOpen(false)}
        initialCode={question.initialCode[language] || question.initialCode.python || ''}
        currentCode={code}
        questionTitle={question.title}
      />

      <CodePlaybackModal
        isOpen={isPlaybackOpen}
        onClose={() => setIsPlaybackOpen(false)}
        code={code}
        questionTitle={question.title}
      />

      <SmartNotesDrawer
        isOpen={isNotesOpen}
        onClose={() => setIsNotesOpen(false)}
        questionTitle={question.title}
      />

      <InterviewTimeMachineModal
        isOpen={isTimeMachineOpen}
        onClose={() => setIsTimeMachineOpen(false)}
        question={question}
        messages={messages}
        code={code}
      />
    </div>
  );
};
