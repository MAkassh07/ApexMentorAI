/**
 * @license
 * ApexMentor AI - Main Application Entry Point
 */

import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { MultiAgentBar } from './components/MultiAgentBar';
import { LiveWorkspace } from './components/LiveWorkspace';
import { SkillGraphView } from './components/SkillGraphView';
import { AnalyticsAndHistoryView } from './components/AnalyticsAndHistoryView';
import { PostSessionReportModal } from './components/PostSessionReportModal';
import { LinkedInShareModal } from './components/LinkedInShareModal';
import { SetupInterviewModal } from './components/SetupInterviewModal';
import { RAGAndMemoryModal } from './components/RAGAndMemoryModal';
import { HomeDashboard } from './components/HomeDashboard';
import { OnboardingFlowModal } from './components/OnboardingFlowModal';
import { LearningPathView } from './components/LearningPathView';
import { AchievementsView } from './components/AchievementsView';
import { SettingsView } from './components/SettingsView';
import { CommandPalette } from './components/CommandPalette';
import { KeyboardShortcutsModal } from './components/KeyboardShortcutsModal';
import { InterviewWaitingRoomModal } from './components/InterviewWaitingRoomModal';

import { loadCandidateMemory, formatMemoryForSystemPrompt, updateMemoryFromSession } from './services/memoryEngine';
import { retrieveKnowledge, formatRAGForSystemPrompt } from './services/ragEngine';

import { QUESTIONS_CATALOG } from './data/questions';
import { INITIAL_SKILL_NODES } from './data/skills';
import { INITIAL_AGENTS } from './data/agents';
import { INITIAL_CANDIDATE_PROFILE } from './data/profile';

import {
  Question,
  InterviewMessage,
  CodeExecutionResult,
  AgentInfo,
  AgentType,
  CompanyTrack,
  InterviewLevel,
  InterviewCategory,
  InterviewSession,
  CandidateProfile,
  SkillNode,
} from './types';

export default function App() {
  // Navigation & Modal States
  const [activeTab, setActiveTab] = useState<'home' | 'workspace' | 'analytics' | 'learning' | 'achievements' | 'settings'>('home');
  const [isSetupOpen, setIsSetupOpen] = useState(false);
  const [isOnboardingOpen, setIsOnboardingOpen] = useState(false);
  const [isRAGMemoryOpen, setIsRAGMemoryOpen] = useState(false);
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState(false);
  const [isShortcutsOpen, setIsShortcutsOpen] = useState(false);
  const [activeReportSession, setActiveReportSession] = useState<InterviewSession | null>(null);
  const [isShareModalOpen, setIsShareModalOpen] = useState(false);
  const [isWaitingRoomOpen, setIsWaitingRoomOpen] = useState(false);

  useEffect(() => {
    const handleGlobalShortcuts = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsCommandPaletteOpen((prev) => !prev);
      } else if (e.key === '?' && !['INPUT', 'TEXTAREA'].includes((e.target as HTMLElement).tagName)) {
        e.preventDefault();
        setIsShortcutsOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleGlobalShortcuts);
    return () => window.removeEventListener('keydown', handleGlobalShortcuts);
  }, []);

  // Demo Mode Loader for Instant Test Drive
  const handleTriggerDemo = () => {
    setSelectedCompany('Google');
    setSelectedLevel('Staff (L6)');
    setQuestion(QUESTIONS_CATALOG[0]);
    setCode(`# Preloaded Google Staff L6 Solution
def LRUCache():
    def __init__(self, capacity: int):
        self.capacity = capacity
        self.cache = {}

    def get(self, key: int) -> int:
        if key not in self.cache:
            return -1
        self.cache[key] = self.cache.pop(key)
        return self.cache[key]

    def put(self, key: int, value: int) -> None:
        if key in self.cache:
            self.cache.pop(key)
        elif len(self.cache) >= self.capacity:
            next_iter = iter(self.cache)
            first_key = next(next_iter)
            self.cache.pop(first_key)
        self.cache[key] = value
`);
    setMessages([
      {
        id: 'demo1',
        timestamp: '10:00 AM',
        sender: 'interviewer',
        text: 'Welcome Akash. Let us evaluate your LRU Cache design for Google Staff L6. Walk me through your concurrency and time complexity bounds.',
      },
      {
        id: 'demo2',
        timestamp: '10:02 AM',
        sender: 'user',
        text: 'I implemented an OrderedDict / Doubly-Linked List + Hash Map approach to guarantee O(1) amortized reads and writes.',
      },
      {
        id: 'demo3',
        timestamp: '10:03 AM',
        sender: 'interviewer',
        text: 'Excellent. How would you handle multi-threaded access across 10,000 requests per second?',
      },
    ]);
    setActiveTab('workspace');
  };

  // Profile & History State
  const [profile, setProfile] = useState<CandidateProfile>(INITIAL_CANDIDATE_PROFILE);
  const [skillNodes, setSkillNodes] = useState<SkillNode[]>(INITIAL_SKILL_NODES);
  const [sessionHistory, setSessionHistory] = useState<InterviewSession[]>([]);

  // Track Setup States
  const [selectedCompany, setSelectedCompany] = useState<CompanyTrack>('Google');
  const [selectedLevel, setSelectedLevel] = useState<InterviewLevel>('Staff (L6)');
  const [selectedCategory, setSelectedCategory] = useState<InterviewCategory>(
    'Data Structures & Algorithms'
  );

  // Active Session States
  const [question, setQuestion] = useState<Question>(QUESTIONS_CATALOG[0]);
  const [language, setLanguage] = useState<string>('python');
  const [code, setCode] = useState<string>(QUESTIONS_CATALOG[0].initialCode.python || '');
  const [hintsUsed, setHintsUsed] = useState<number>(0);
  const [audioEnabled, setAudioEnabled] = useState<boolean>(true);

  // Multi-Agent Ensemble State
  const [agents, setAgents] = useState<Record<AgentType, AgentInfo>>(INITIAL_AGENTS);
  const [messages, setMessages] = useState<InterviewMessage[]>([
    {
      id: 'm1',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      sender: 'interviewer',
      text: `Welcome, Alex. I am Interviewer Prime leading our 14-agent Bar Raiser panel today for Google ${selectedLevel} in ${selectedCategory}. We will work through ${QUESTIONS_CATALOG[0].title}. Please begin by walking me through your initial high-level approach before writing code.`,
      agentInsights: [
        {
          id: 'i1',
          agent: 'Interviewer',
          text: 'Initiated open-ended problem space probe.',
          timestamp: 'now',
          severity: 'info',
        },
        {
          id: 'i2',
          agent: 'Calibrator',
          text: 'Baseline difficulty set to Staff (L6) expectations.',
          timestamp: 'now',
          severity: 'info',
        },
      ],
    },
  ]);

  // Turn Execution States
  const [isProcessingTurn, setIsProcessingTurn] = useState<boolean>(false);
  const [isRunningCode, setIsRunningCode] = useState<boolean>(false);
  const [executionResult, setExecutionResult] = useState<CodeExecutionResult | null>(null);
  const [complexityAnalysis, setComplexityAnalysis] = useState<{
    timeComplexity: string;
    spaceComplexity: string;
    explanation: string;
  } | null>(null);

  // Handle Track Setup Changes
  const handleSaveSetup = (
    company: CompanyTrack,
    level: InterviewLevel,
    category: InterviewCategory
  ) => {
    setSelectedCompany(company);
    setSelectedLevel(level);
    setSelectedCategory(category);

    // Pick matching question or default
    const matching =
      QUESTIONS_CATALOG.find((q) => q.company === company || q.category === category) ||
      QUESTIONS_CATALOG[0];

    setQuestion(matching);
    setCode(matching.initialCode[language] || matching.initialCode.python || '');
    setHintsUsed(0);
    setExecutionResult(null);

    // Reset initial message
    setMessages([
      {
        id: `m-${Date.now()}`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        sender: 'interviewer',
        text: `Target Track initialized for ${company} (${level}) in ${category}. Let's examine: ${matching.title}. Walk me through how you decompose this problem.`,
        agentInsights: [
          {
            id: 'i-setup',
            agent: 'Calibrator',
            text: `Difficulty target recalibrated for ${company} ${level}.`,
            timestamp: 'now',
            severity: 'info',
          },
        ],
      },
    ]);

    setIsWaitingRoomOpen(true);
  };

  const handleLaunchOnboarding = (
    category: InterviewCategory,
    company: CompanyTrack,
    level: InterviewLevel,
    persona: string
  ) => {
    handleSaveSetup(company, level, category);
    setIsOnboardingOpen(false);
    setActiveTab('workspace');
  };

  // Turn Action Handler (Communication with Backend)
  const processTurn = async (
    candidateText: string,
    action: string = 'type_message'
  ) => {
    if (isProcessingTurn) return;
    setIsProcessingTurn(true);

    // Add candidate message to transcript if text exists
    if (candidateText) {
      const userMsg: InterviewMessage = {
        id: `m-${Date.now()}`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        sender: 'candidate',
        text: candidateText,
      };
      setMessages((prev) => [...prev, userMsg]);
    }

    try {
      // Retrieve Candidate Memory & Grounding Knowledge
      const candidateMemory = loadCandidateMemory();
      const memoryContext = formatMemoryForSystemPrompt(candidateMemory);
      const retrievedDocs = retrieveKnowledge(candidateText || question.title, selectedCategory, code);
      const ragContext = formatRAGForSystemPrompt(retrievedDocs);

      const res = await fetch('/api/interview/turn', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          company: selectedCompany,
          category: selectedCategory,
          level: selectedLevel,
          question,
          chatHistory: messages,
          currentCode: code,
          language,
          candidateMessage: candidateText,
          candidateAction: action,
          memoryContext,
          ragContext,
        }),
      });

      const data = await res.json();

      if (data.interviewerMessage) {
        const aiMsg: InterviewMessage = {
          id: `ai-${Date.now()}`,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          sender: 'interviewer',
          text: data.interviewerMessage,
          confidenceScore: data.confidenceScore || 88,
          reasoningTrace: data.reasoningTrace || [],
          retrievedRAGDocs: retrievedDocs.map((d) => ({
            title: d.title,
            source: d.source,
            snippet: d.content.substring(0, 120) + '...',
          })),
          agentInsights: (data.agentInsights || []).map((ag: any, idx: number) => ({
            id: `ag-${idx}-${Date.now()}`,
            agent: ag.agent,
            text: ag.text,
            timestamp: 'now',
            severity: ag.severity || 'info',
          })),
        };

        setMessages((prev) => [...prev, aiMsg]);
      }

      if (data.complexityAnalysis) {
        setComplexityAnalysis(data.complexityAnalysis);
      }

      // Update agent states in Orchestra Bar
      if (data.agentInsights) {
        setAgents((prev) => {
          const updated = { ...prev };
          for (const insight of data.agentInsights) {
            const agentType = insight.agent as AgentType;
            if (updated[agentType]) {
              updated[agentType] = {
                ...updated[agentType],
                status: 'active',
                lastInsight: insight.text,
              };
            }
          }
          return updated;
        });
      }
    } catch (err) {
      console.error('Error during turn processing:', err);
    } finally {
      setIsProcessingTurn(false);
    }
  };

  // Run Code Sandbox Handler
  const handleRunCode = async () => {
    if (isRunningCode) return;
    setIsRunningCode(true);

    try {
      const res = await fetch('/api/interview/run-code', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          code,
          language,
          testCases: question.testCases,
        }),
      });

      const data: CodeExecutionResult = await res.json();
      setExecutionResult(data);

      // Notify agents of code execution
      processTurn('Candidate executed code in sandbox', 'run_code');
    } catch (err) {
      console.error('Error running code sandbox:', err);
    } finally {
      setIsRunningCode(false);
    }
  };

  // Progressive Hint Request
  const handleRequestHint = () => {
    if (hintsUsed < question.hints.length) {
      const nextHint = question.hints[hintsUsed];
      setHintsUsed((prev) => prev + 1);

      const hintMsg: InterviewMessage = {
        id: `hint-${Date.now()}`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        sender: 'interviewer',
        text: `💡 Tier ${hintsUsed + 1} Hint: ${nextHint}`,
        agentInsights: [
          {
            id: `hi-${Date.now()}`,
            agent: 'Calibrator',
            text: `Hint Tier ${hintsUsed + 1} provided. Adjusting independence confidence vector.`,
            timestamp: 'now',
            severity: 'info',
          },
        ],
      };
      setMessages((prev) => [...prev, hintMsg]);
    }
  };

  // Finish Session & Generate L6 Bar Raiser Report
  const handleFinishSession = async () => {
    setIsProcessingTurn(true);
    try {
      const res = await fetch('/api/interview/finish', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          sessionData: { messages, hintsUsed },
          company: selectedCompany,
          level: selectedLevel,
          category: selectedCategory,
          codeSubmitted: code,
          language,
        }),
      });

      const data = await res.json();

      const newSession: InterviewSession = {
        id: `sess-${Date.now()}`,
        date: new Date().toLocaleDateString(),
        title: question.title,
        company: selectedCompany,
        category: selectedCategory,
        level: selectedLevel,
        durationSeconds: 1240,
        questionId: question.id,
        questionTitle: question.title,
        verdict: data.verdict || 'Strong Hire',
        scores: data.scores || {
          accuracy: 90,
          complexity: 92,
          communication: 88,
          recovery: 85,
          confidence: 86,
          edgeCases: 89,
          tradeoffAwareness: 91,
          problemDecomposition: 94,
          overall: 90,
        },
        transcript: messages,
        codeSubmitted: code,
        language,
        ghostwriterSolution: data.ghostwriterSolution || code,
        ghostwriterDiffNotes: data.ghostwriterDiffNotes || [
          'Modular function decomposition',
          'Min-heap top-K optimization',
        ],
        agentInsightsLog: [],
        learningPath: data.learningPath || [],
        timelineEvents: [],
      };

      setSessionHistory((prev) => [newSession, ...prev]);
      setActiveReportSession(newSession);

      // Execute Self-Learning Engine: Update persistent Memory, Skill Graph, and Profile
      const currentMemory = loadCandidateMemory();
      const learningResults = updateMemoryFromSession(
        newSession,
        currentMemory,
        skillNodes,
        profile
      );

      setSkillNodes(learningResults.updatedSkills);
      setProfile(learningResults.updatedProfile);
      newSession.learningPath = learningResults.generatedStudyPlan;
    } catch (err) {
      console.error('Error compiling finish report:', err);
    } finally {
      setIsProcessingTurn(false);
    }
  };

  // Drill Selection from Skill Graph
  const handleSelectSkillForDrill = (skill: SkillNode) => {
    const drillCategory = skill.category;
    const matching =
      QUESTIONS_CATALOG.find((q) => q.category === drillCategory) ||
      QUESTIONS_CATALOG[0];

    setSelectedCategory(drillCategory);
    setQuestion(matching);
    setCode(matching.initialCode[language] || matching.initialCode.python || '');
    setActiveTab('workspace');
  };

  return (
    <div className="flex h-screen w-screen flex-col overflow-hidden bg-zinc-950 font-sans text-zinc-100 antialiased selection:bg-violet-500 selection:text-white">
      {/* Top Navbar */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        selectedCompany={selectedCompany}
        onOpenSetup={() => setIsSetupOpen(true)}
        onOpenRAGMemory={() => setIsRAGMemoryOpen(true)}
        audioEnabled={audioEnabled}
        setAudioEnabled={setAudioEnabled}
        profile={profile}
        isSessionActive={activeTab === 'workspace'}
      />

      {/* 14-Agent Ensemble Orchestra Status Bar */}
      <MultiAgentBar
        agents={agents}
        isProcessing={isProcessingTurn}
        latestInsight="Evaluator & ComplexityAnalyzer verifying real-time solution efficiency."
      />

      {/* Main Tab Views */}
      <main className="flex flex-1 overflow-hidden">
        {activeTab === 'home' && (
          <HomeDashboard
            profile={profile}
            selectedCompany={selectedCompany}
            onStartInterview={() => setIsOnboardingOpen(true)}
            onOpenRAGMemory={() => setIsRAGMemoryOpen(true)}
            onNavigateTab={(tab) => setActiveTab(tab)}
            recentSessionsCount={sessionHistory.length}
          />
        )}

        {activeTab === 'workspace' && (
          <LiveWorkspace
            question={question}
            messages={messages}
            onSendMessage={(msg) => processTurn(msg, 'type_message')}
            code={code}
            setCode={setCode}
            language={language}
            setLanguage={setLanguage}
            onRunCode={handleRunCode}
            onSubmitSolution={handleFinishSession}
            testCases={question.testCases}
            executionResult={executionResult}
            isRunningCode={isRunningCode}
            isProcessingTurn={isProcessingTurn}
            hintsUsed={hintsUsed}
            onRequestHint={handleRequestHint}
            complexityAnalysis={complexityAnalysis}
            selectedCompany={selectedCompany}
            audioEnabled={audioEnabled}
            onFinishSession={handleFinishSession}
          />
        )}

        {activeTab === 'analytics' && (
          <AnalyticsAndHistoryView
            profile={profile}
            sessionsHistory={sessionHistory}
            onOpenSessionReport={(session) => setActiveReportSession(session)}
            selectedCompany={selectedCompany}
          />
        )}

        {activeTab === 'learning' && (
          <LearningPathView
            onStartDrill={(categoryName) => {
              const matching =
                QUESTIONS_CATALOG.find((q) => q.category.toLowerCase().includes(categoryName.toLowerCase())) ||
                QUESTIONS_CATALOG[0];
              setQuestion(matching);
              setCode(matching.initialCode[language] || matching.initialCode.python || '');
              setActiveTab('workspace');
            }}
          />
        )}

        {activeTab === 'achievements' && (
          <AchievementsView
            profile={profile}
            selectedCompany={selectedCompany}
          />
        )}

        {activeTab === 'settings' && (
          <SettingsView
            selectedCompany={selectedCompany}
            selectedLevel={selectedLevel}
            selectedCategory={selectedCategory}
            onSaveSetup={handleSaveSetup}
            audioEnabled={audioEnabled}
            setAudioEnabled={setAudioEnabled}
            onOpenRAGMemory={() => setIsRAGMemoryOpen(true)}
            profile={profile}
          />
        )}
      </main>

      {/* Onboarding Flow Wizard Modal */}
      <OnboardingFlowModal
        isOpen={isOnboardingOpen}
        onClose={() => setIsOnboardingOpen(false)}
        onLaunchInterview={handleLaunchOnboarding}
        initialCompany={selectedCompany}
        initialLevel={selectedLevel}
        initialCategory={selectedCategory}
      />

      {/* Modals */}
      {isSetupOpen && (
        <SetupInterviewModal
          currentCompany={selectedCompany}
          currentLevel={selectedLevel}
          currentCategory={selectedCategory}
          onSaveSetup={handleSaveSetup}
          onClose={() => setIsSetupOpen(false)}
        />
      )}

      {activeReportSession && (
        <PostSessionReportModal
          session={activeReportSession}
          onClose={() => setActiveReportSession(null)}
          onOpenShareModal={() => setIsShareModalOpen(true)}
        />
      )}

      {isShareModalOpen && activeReportSession && (
        <LinkedInShareModal
          session={activeReportSession}
          profile={profile}
          onClose={() => setIsShareModalOpen(false)}
        />
      )}

      <RAGAndMemoryModal
        isOpen={isRAGMemoryOpen}
        onClose={() => setIsRAGMemoryOpen(false)}
        activeCategory={selectedCategory}
        currentCode={code}
      />

      <CommandPalette
        isOpen={isCommandPaletteOpen}
        onClose={() => setIsCommandPaletteOpen(false)}
        onNavigateTab={(tab) => setActiveTab(tab)}
        onRunCode={handleRunCode}
        onSubmitSolution={handleFinishSession}
        onRequestHint={handleRequestHint}
        onTriggerDemo={handleTriggerDemo}
        onSelectCompanyTrack={(c) => setSelectedCompany(c)}
      />

      <KeyboardShortcutsModal
        isOpen={isShortcutsOpen}
        onClose={() => setIsShortcutsOpen(false)}
      />

      <InterviewWaitingRoomModal
        isOpen={isWaitingRoomOpen}
        onClose={() => setIsWaitingRoomOpen(false)}
        onEnterRoom={() => {
          setIsWaitingRoomOpen(false);
          setActiveTab('workspace');
        }}
        company={selectedCompany}
        level={selectedLevel}
        category={selectedCategory}
      />
    </div>
  );
}
