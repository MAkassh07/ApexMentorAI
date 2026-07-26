/**
 * @license
 * ApexMentor AI - Type Definitions
 */

export type AgentType =
  | 'Interviewer'
  | 'Evaluator'
  | 'Calibrator'
  | 'SkillGraphBuilder'
  | 'LearningStrategist'
  | 'RecoveryAnalyzer'
  | 'DifficultyEngine'
  | 'ProgressTracker'
  | 'Ghostwriter'
  | 'InsightGenerator'
  | 'Psychologist'
  | 'CommunicationCoach'
  | 'CodeReviewer'
  | 'ComplexityAnalyzer'
  | 'MemoryEngineAgent'
  | 'RAGKnowledgeAgent'
  | 'SalaryNegotiator'
  | 'HiringManager';

export interface AgentInfo {
  type: AgentType;
  name: string;
  role: string;
  avatar: string;
  color: string;
  status: 'idle' | 'thinking' | 'active' | 'calibrating';
  confidence: number; // 0-100
  lastInsight?: string;
}

export type CompanyTrack =
  | 'Google'
  | 'Meta'
  | 'Amazon'
  | 'Microsoft'
  | 'Apple'
  | 'OpenAI'
  | 'Anthropic'
  | 'Netflix'
  | 'Uber'
  | 'Airbnb'
  | 'Stripe'
  | 'NVIDIA'
  | 'Palantir'
  | 'Startup CTO'
  | 'Principal Engineer';

export type InterviewCategory =
  | 'Data Structures & Algorithms'
  | 'System Design'
  | 'Behavioral & Leadership'
  | 'Low Level Design'
  | 'Frontend Architecture'
  | 'Backend Systems'
  | 'Machine Learning & AI'
  | 'Cloud & DevOps'
  | 'Cybersecurity & SRE';

export type InterviewLevel = 'Junior (L3)' | 'Mid-Level (L4)' | 'Senior (L5)' | 'Staff (L6)' | 'Principal (L7+)';

export interface TestCase {
  id: string;
  input: string;
  expectedOutput: string;
  actualOutput?: string;
  passed?: boolean;
  isHidden?: boolean;
  executionTimeMs?: number;
}

export interface Question {
  id: string;
  title: string;
  company: CompanyTrack;
  category: InterviewCategory;
  difficulty: 'Easy' | 'Medium' | 'Hard' | 'Expert';
  prompt: string;
  initialCode: Record<string, string>; // lang -> template
  testCases: TestCase[];
  constraints: string[];
  hints: string[];
  optimalSolution: Record<string, string>;
  optimalComplexity: {
    time: string;
    space: string;
    explanation: string;
  };
}

export interface AgentInsight {
  id: string;
  agent: AgentType;
  text: string;
  timestamp: string;
  severity: 'info' | 'positive' | 'warning' | 'critical';
}

export interface InterviewMessage {
  id: string;
  timestamp: string;
  sender: 'interviewer' | 'candidate' | 'agent-note' | 'system';
  text: string;
  codeSnippet?: string;
  language?: string;
  agentInsights?: AgentInsight[];
  audioUrl?: string;
  sentiment?: 'confident' | 'hesitant' | 'panicked' | 'analytical';
  confidenceScore?: number;
  reasoningTrace?: {
    step: string;
    thought: string;
    agent: AgentType;
  }[];
  retrievedRAGDocs?: {
    title: string;
    source: string;
    snippet: string;
  }[];
}

export interface SessionScores {
  accuracy: number;           // 0-100
  complexity: number;         // 0-100
  communication: number;      // 0-100
  recovery: number;           // 0-100
  confidence: number;         // 0-100
  edgeCases: number;          // 0-100
  tradeoffAwareness: number;  // 0-100
  problemDecomposition: number; // 0-100
  overall: number;            // 0-100
}

export interface SkillNode {
  id: string;
  name: string;
  category: InterviewCategory;
  level: number; // 1-10
  mastery: number; // 0-100%
  growthVector: number; // e.g. +8
  decayRisk: 'low' | 'medium' | 'high';
  prerequisites: string[];
  description: string;
  companyRelevance: Partial<Record<CompanyTrack, number>>; // company -> relevance score
  recentSessionsCount: number;
}

export interface LearningItem {
  day: number;
  topic: string;
  task: string;
  estimatedMinutes: number;
  skillId: string;
  completed: boolean;
}

export interface InterviewSession {
  id: string;
  date: string;
  title: string;
  company: CompanyTrack;
  category: InterviewCategory;
  level: InterviewLevel;
  durationSeconds: number;
  questionId: string;
  questionTitle: string;
  verdict: 'Strong Hire' | 'Hire' | 'Leaning Hire' | 'Needs Work' | 'No Hire';
  scores: SessionScores;
  transcript: InterviewMessage[];
  codeSubmitted: string;
  initialCode?: string;
  language: string;
  ghostwriterSolution: string;
  ghostwriterDiffNotes: string[];
  agentInsightsLog: AgentInsight[];
  learningPath: LearningItem[];
  timelineEvents: {
    timeSec: number;
    event: string;
    agent: AgentType;
    type: 'positive' | 'warning' | 'neutral';
  }[];
}

export interface CandidateProfile {
  name: string;
  title: string;
  targetCompany: CompanyTrack;
  targetRole: string;
  targetLevel: InterviewLevel;
  totalXP: number;
  streakDays: number;
  interviewsCompleted: number;
  readinessScores: Record<CompanyTrack, number>; // company -> 0-100 readiness
  badges: {
    id: string;
    title: string;
    description: string;
    icon: string;
    unlockedAt: string;
  }[];
}

export interface CodeExecutionResult {
  success: boolean;
  testResults: TestCase[];
  stdout: string;
  stderr?: string;
  timeComplexityDetected?: string;
  spaceComplexityDetected?: string;
  executionTimeMs: number;
}
