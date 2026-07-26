/**
 * @license
 * ApexMentor AI - Monaco Code Editor & Test Execution Panel
 */

import React, { useState } from 'react';
import Editor from '@monaco-editor/react';
import {
  Play,
  CheckCircle2,
  XCircle,
  Terminal,
  Code2,
  Sparkles,
  Gauge,
  Clock,
  RotateCcw,
} from 'lucide-react';
import { TestCase, CodeExecutionResult } from '../types';

interface CodeEditorPanelProps {
  code: string;
  setCode: (newCode: string) => void;
  language: string;
  setLanguage: (lang: string) => void;
  onRunCode: () => void;
  onSubmitSolution: () => void;
  testCases: TestCase[];
  executionResult: CodeExecutionResult | null;
  isRunningCode: boolean;
  complexityAnalysis?: {
    timeComplexity: string;
    spaceComplexity: string;
    explanation: string;
  } | null;
  initialCodeTemplates: Record<string, string>;
}

export const CodeEditorPanel: React.FC<CodeEditorPanelProps> = ({
  code,
  setCode,
  language,
  setLanguage,
  onRunCode,
  onSubmitSolution,
  testCases,
  executionResult,
  isRunningCode,
  complexityAnalysis,
  initialCodeTemplates,
}) => {
  const [activeBottomTab, setActiveBottomTab] = useState<'terminal' | 'testresults'>('testresults');

  const handleLanguageChange = (newLang: string) => {
    setLanguage(newLang);
    if (initialCodeTemplates[newLang]) {
      setCode(initialCodeTemplates[newLang]);
    }
  };

  const resetToTemplate = () => {
    if (initialCodeTemplates[language]) {
      setCode(initialCodeTemplates[language]);
    }
  };

  return (
    <div className="flex h-full flex-col rounded-lg border border-[#1F1F23] bg-[#0A0A0C] shadow-xl overflow-hidden">
      {/* Editor Top Bar */}
      <div className="flex items-center justify-between border-b border-[#1F1F23] bg-[#0A0A0C] px-3 py-2">
        <div className="flex items-center space-x-2 font-mono">
          <div className="flex items-center space-x-1.5 text-xs text-[#FAFAFA]">
            <Code2 className="h-3.5 w-3.5 text-[#8B5CF6]" />
            <span className="font-bold uppercase tracking-wider text-[11px]">IDE Workspace</span>
          </div>

          {/* Language Selector */}
          <select
            value={language}
            onChange={(e) => handleLanguageChange(e.target.value)}
            className="rounded border border-[#27272A] bg-[#050505] px-2 py-0.5 text-xs font-mono font-bold text-[#8B5CF6] focus:border-[#8B5CF6] focus:outline-none uppercase"
          >
            <option value="python">Python 3</option>
            <option value="typescript">TypeScript</option>
            <option value="cpp">C++ 20</option>
            <option value="java">Java 17</option>
          </select>

          {/* Reset Template */}
          <button
            onClick={resetToTemplate}
            className="flex items-center space-x-1 text-[10px] text-[#71717A] hover:text-[#A1A1AA] font-mono uppercase"
            title="Reset code template"
          >
            <RotateCcw className="h-3 w-3" />
            <span>Reset</span>
          </button>
        </div>

        {/* Big-O Complexity Badge */}
        {complexityAnalysis && (
          <div className="hidden items-center space-x-2 rounded border border-amber-500/30 bg-amber-500/10 px-2 py-0.5 text-[10px] font-mono sm:flex">
            <Gauge className="h-3 w-3 text-amber-400" />
            <span className="text-[#A1A1AA]">O(T):</span>
            <span className="font-bold text-amber-300">{complexityAnalysis.timeComplexity}</span>
            <span className="text-[#A1A1AA]">O(S):</span>
            <span className="font-bold text-amber-300">{complexityAnalysis.spaceComplexity}</span>
          </div>
        )}

        {/* Action Buttons: Run & Submit */}
        <div className="flex items-center space-x-2 font-mono text-[11px]">
          <button
            onClick={onRunCode}
            disabled={isRunningCode}
            className="flex items-center space-x-1 rounded border border-[#27272A] bg-[#0F0F12] px-2.5 py-1 text-xs font-semibold text-[#FAFAFA] transition-all hover:border-[#8B5CF6] disabled:opacity-50 uppercase tracking-wider"
          >
            <Play className={`h-3 w-3 text-[#10B981] ${isRunningCode ? 'animate-spin' : ''}`} />
            <span>Run</span>
          </button>

          <button
            onClick={onSubmitSolution}
            disabled={isRunningCode}
            className="flex items-center space-x-1 rounded bg-[#10B981] px-3 py-1 text-xs font-bold text-black transition-all hover:bg-[#10B981]/90 shadow-[0_0_10px_rgba(16,185,129,0.3)] disabled:opacity-50 uppercase tracking-wider"
          >
            <CheckCircle2 className="h-3 w-3 text-black" />
            <span>Submit Solution</span>
          </button>
        </div>
      </div>

      {/* Monaco Code Editor Container */}
      <div className="relative flex-1 min-h-[300px]">
        <Editor
          height="100%"
          language={language === 'cpp' ? 'cpp' : language}
          value={code}
          onChange={(value) => setCode(value || '')}
          theme="vs-dark"
          options={{
            fontSize: 13,
            fontFamily: "'JetBrains Mono', monospace",
            minimap: { enabled: false },
            scrollBeyondLastLine: false,
            automaticLayout: true,
            tabSize: 2,
            padding: { top: 12 },
            lineNumbersMinChars: 3,
            smoothScrolling: true,
            cursorBlinking: 'smooth',
          }}
        />
      </div>

      {/* Bottom Console / Test Results Drawer */}
      <div className="border-t border-[#1F1F23] bg-[#0A0A0C] p-2.5">
        {/* Bottom Drawer Tabs */}
        <div className="mb-2 flex items-center justify-between border-b border-[#1F1F23] pb-1.5 font-mono">
          <div className="flex items-center space-x-3 text-[11px]">
            <button
              onClick={() => setActiveBottomTab('testresults')}
              className={`flex items-center space-x-1 uppercase tracking-wider font-bold ${
                activeBottomTab === 'testresults'
                  ? 'text-[#10B981]'
                  : 'text-[#71717A] hover:text-[#A1A1AA]'
              }`}
            >
              <CheckCircle2 className="h-3 w-3" />
              <span>Test Suite ({testCases.length})</span>
            </button>

            <button
              onClick={() => setActiveBottomTab('terminal')}
              className={`flex items-center space-x-1 uppercase tracking-wider font-bold ${
                activeBottomTab === 'terminal'
                  ? 'text-[#8B5CF6]'
                  : 'text-[#71717A] hover:text-[#A1A1AA]'
              }`}
            >
              <Terminal className="h-3 w-3" />
              <span>Console Stream</span>
            </button>
          </div>

          {executionResult && (
            <span className="font-mono text-[10px] text-[#71717A] uppercase">
              Latency: {executionResult.executionTimeMs}ms
            </span>
          )}
        </div>

        {/* Drawer Content */}
        <div className="max-h-36 overflow-y-auto font-mono text-[11px]">
          {activeBottomTab === 'testresults' && (
            <div className="space-y-1.5">
              {executionResult ? (
                executionResult.testResults.map((tr, idx) => (
                  <div
                    key={tr.id || idx}
                    className={`flex items-center justify-between rounded border p-1.5 ${
                      tr.passed
                        ? 'border-[#10B981]/40 bg-[#10B981]/10 text-[#10B981]'
                        : 'border-rose-500/40 bg-rose-950/20 text-rose-200'
                    }`}
                  >
                    <div className="flex items-center space-x-2">
                      {tr.passed ? (
                        <CheckCircle2 className="h-3.5 w-3.5 text-[#10B981] shrink-0" />
                      ) : (
                        <XCircle className="h-3.5 w-3.5 text-rose-400 shrink-0" />
                      )}
                      <div>
                        <span className="font-bold">Test Case #{idx + 1}</span>
                        <div className="text-[9px] text-[#A1A1AA]">
                          Input: {tr.input} | Expected: {tr.expectedOutput}
                        </div>
                      </div>
                    </div>
                    <span className="text-[9px] text-[#71717A]">
                      {tr.executionTimeMs}ms
                    </span>
                  </div>
                ))
              ) : (
                <div className="text-[#71717A] text-[10px] uppercase">
                  Click <span className="text-[#10B981] font-bold">Run</span> to execute sandbox test suite.
                </div>
              )}
            </div>
          )}

          {activeBottomTab === 'terminal' && (
            <pre className="whitespace-pre-wrap rounded bg-[#050505] p-2 font-mono text-[10px] text-[#A1A1AA] border border-[#1F1F23]">
              {executionResult
                ? executionResult.stdout
                : '[ApexRunner Sandbox] Ready for code execution.'}
            </pre>
          )}
        </div>
      </div>
    </div>
  );
};
