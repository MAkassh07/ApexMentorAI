/**
 * ApexMentor AI - Specialist Agent Definitions
 */

import { AgentInfo, AgentType } from '../types';

export const INITIAL_AGENTS: Record<AgentType, AgentInfo> = {
  Interviewer: {
    type: 'Interviewer',
    name: 'Interviewer Prime',
    role: 'Lead Conversation & Question Direction',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    color: '#8B5CF6', // Electric Violet
    status: 'idle',
    confidence: 98,
    lastInsight: 'Guiding candidate through problem space with open-ended probes.',
  },
  Evaluator: {
    type: 'Evaluator',
    name: 'Logic & Correctness Engine',
    role: 'Code Syntax, Edge Cases & Verification',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    color: '#10B981', // Neon Emerald
    status: 'idle',
    confidence: 95,
    lastInsight: 'Static analysis checking boundary condition on empty array inputs.',
  },
  Calibrator: {
    type: 'Calibrator',
    name: 'Difficulty & Pacing Calibrator',
    role: 'Dynamic Level & Pressure Tuning',
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80',
    color: '#F59E0B', // Amber
    status: 'idle',
    confidence: 92,
    lastInsight: 'Calibrating interview tension: candidate solved warm-up in 3m 12s.',
  },
  SkillGraphBuilder: {
    type: 'SkillGraphBuilder',
    name: 'Knowledge Vector Grapher',
    role: 'Skill Matrix Real-Time Mapper',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
    color: '#06B6D4', // Cyan
    status: 'idle',
    confidence: 96,
    lastInsight: 'Mapped +12% Mastery to Graph Traversal (DFS/BFS) vector.',
  },
  LearningStrategist: {
    type: 'LearningStrategist',
    name: 'Spaced Repetition Curator',
    role: 'Custom Study Plan Architect',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80',
    color: '#EC4899', // Pink
    status: 'idle',
    confidence: 90,
    lastInsight: 'Synthesizing targeted 7-day memory refresh cycle for dynamic programming.',
  },
  RecoveryAnalyzer: {
    type: 'RecoveryAnalyzer',
    name: 'Panic & Resiliency Monitor',
    role: 'Bug Fix & Panic Recovery Tracker',
    avatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=150&auto=format&fit=crop&q=80',
    color: '#F43F5E', // Rose
    status: 'idle',
    confidence: 94,
    lastInsight: 'Candidate encountered IndexOutOfBoundsException and recovered in 45s.',
  },
  DifficultyEngine: {
    type: 'DifficultyEngine',
    name: 'Pressure & Twist Engine',
    role: 'Follow-Up & Constraint Escalation',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80',
    color: '#6366F1', // Indigo
    status: 'idle',
    confidence: 91,
    lastInsight: 'Preparing Staff-level memory constraint follow-up ($256MB$ RAM constraint).',
  },
  ProgressTracker: {
    type: 'ProgressTracker',
    name: 'Benchmark & XP Engine',
    role: 'Readiness Index & Badge System',
    avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150&auto=format&fit=crop&q=80',
    color: '#84CC16', // Lime
    status: 'idle',
    confidence: 97,
    lastInsight: 'Tracked +150 XP towards L6 Staff Engineer Milestone.',
  },
  Ghostwriter: {
    type: 'Ghostwriter',
    name: 'L6 Code Architect',
    role: 'Optimal Solution & Diff Generator',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&auto=format&fit=crop&q=80',
    color: '#A855F7', // Purple
    status: 'idle',
    confidence: 99,
    lastInsight: 'Synthesizing clean TypeScript solution using two-pointer sliding window.',
  },
  InsightGenerator: {
    type: 'InsightGenerator',
    name: 'Tradeoff & Nuance Miner',
    role: 'Engineering Tradeoff Extractor',
    avatar: 'https://images.unsplash.com/photo-1501196354995-cbb51c65aaea?w=150&auto=format&fit=crop&q=80',
    color: '#3B82F6', // Blue
    status: 'idle',
    confidence: 93,
    lastInsight: 'Extracted clear articulate tradeoffs between Hash Map lookup vs Binary Search.',
  },
  Psychologist: {
    type: 'Psychologist',
    name: 'Behavioral & Vocal Pulse',
    role: 'Confidence, Hesitation & Tone Sentinel',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80',
    color: '#14B8A6', // Teal
    status: 'idle',
    confidence: 89,
    lastInsight: 'Detected high verbal clarity during problem decomposition phase.',
  },
  CommunicationCoach: {
    type: 'CommunicationCoach',
    name: 'Articulation & Structure Coach',
    role: 'STAR Method & Clarity Evaluator',
    avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150&auto=format&fit=crop&q=80',
    color: '#F97316', // Orange
    status: 'idle',
    confidence: 96,
    lastInsight: 'Communication structure rated 94/100: concise, structured thoughts.',
  },
  CodeReviewer: {
    type: 'CodeReviewer',
    name: 'Clean Code Sentinel',
    role: 'Naming, Modularity & Idiomatic Patterns',
    avatar: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=150&auto=format&fit=crop&q=80',
    color: '#0284C7', // Sky Blue
    status: 'idle',
    confidence: 95,
    lastInsight: 'Identified crisp function decomposition with descriptive variable names.',
  },
  ComplexityAnalyzer: {
    type: 'ComplexityAnalyzer',
    name: 'Big-O Theorem Solver',
    role: 'Time & Space Mathematical Auditor',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    color: '#EAB308', // Yellow
    status: 'idle',
    confidence: 99,
    lastInsight: 'Formally proven O(N log K) time complexity using min-heap priority queue.',
  },
  MemoryEngineAgent: {
    type: 'MemoryEngineAgent',
    name: 'Long-Term Memory Sentinel',
    role: 'Historical Profile & Weakness Tracker',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    color: '#8B5CF6', // Purple
    status: 'idle',
    confidence: 97,
    lastInsight: 'Recalled past session: candidate previously needed edge case hint on empty vector inputs.',
  },
  RAGKnowledgeAgent: {
    type: 'RAGKnowledgeAgent',
    name: 'RAG Vector Indexer',
    role: 'FAANG Knowledge & Paper Retriever',
    avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150&auto=format&fit=crop&q=80',
    color: '#06B6D4', // Cyan
    status: 'idle',
    confidence: 98,
    lastInsight: 'Retrieved 3 architectural patterns: vLLM PagedAttention, Min-Heap Top K, and Sliding Window.',
  },
  SalaryNegotiator: {
    type: 'SalaryNegotiator',
    name: 'Compensation & Offer Strategist',
    role: 'FAANG Equity & Leveling Advisor',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80',
    color: '#10B981', // Emerald
    status: 'idle',
    confidence: 94,
    lastInsight: 'Calibrating L6 offer band target: $380k - $460k TC benchmark.',
  },
  HiringManager: {
    type: 'HiringManager',
    name: 'Bar Raiser Committee Rep',
    role: 'Final Hiring Decision & Consensus Lead',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
    color: '#F43F5E', // Rose
    status: 'idle',
    confidence: 99,
    lastInsight: 'Evaluating candidate against Staff L6 bar raiser non-negotiable criteria.',
  },
};
