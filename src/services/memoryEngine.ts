/**
 * ApexMentor AI - Self-Improving Long-Term Memory & Learning Engine
 */

import { CandidateProfile, InterviewSession, SkillNode, LearningItem } from '../types';

export interface CandidateMemory {
  id: string;
  updatedAt: string;
  preferredLanguage: string;
  strengths: string[];
  weaknesses: string[];
  communicationStyle: string;
  recurringErrors: string[];
  confidenceTrend: { date: string; score: number }[];
  previousHintsUsed: number;
  sessionsCompletedCount: number;
  topicMasteryMap: Record<string, number>; // topic -> 0-100 score
  recentSessionsSummary: string[];
}

const MEMORY_STORAGE_KEY = 'apexmentor_candidate_memory';

export const DEFAULT_MEMORY: CandidateMemory = {
  id: 'mem-user-default',
  updatedAt: new Date().toISOString(),
  preferredLanguage: 'python',
  strengths: [
    'Modular code decomposition',
    'Clear verbal articulation during approach walk-through',
    'Strong familiarity with min-heap / priority queues',
  ],
  weaknesses: [
    'Edge case validation on zero/empty input vectors',
    'Hesitation under time-complexity trade-off pressure',
    'DP state transitions when constrained by memory limits',
  ],
  communicationStyle: 'Analytical and structured. Tends to outline high-level logic before typing.',
  recurringErrors: [
    'Forgets null-check guard on empty collection parameters',
    'Occasional off-by-one boundary in sliding window bounds',
  ],
  confidenceTrend: [
    { date: '2026-07-18', score: 78 },
    { date: '2026-07-20', score: 82 },
    { date: '2026-07-22', score: 85 },
    { date: '2026-07-25', score: 88 },
  ],
  previousHintsUsed: 3,
  sessionsCompletedCount: 4,
  topicMasteryMap: {
    'Vector Similarity & Search': 88,
    'Paged KV-Cache Memory': 75,
    'Sliding Window Counter': 82,
    'STAR Leadership Conflict': 91,
    'Dynamic Programming': 68,
    'Distributed Rate Limiting': 80,
  },
  recentSessionsSummary: [
    'Google (Staff L6): Passed HNSW Vector Search with 91/100 score. Demonstrated strong heap usage.',
    'OpenAI (Senior L5): Solved Paged KV Cache with O(B) allocation; noted minor delay in ref counting.',
    'Meta (Staff L6): Implemented Sliding Window Rate Limiter log correctly.',
  ],
};

export function loadCandidateMemory(): CandidateMemory {
  try {
    const raw = localStorage.getItem(MEMORY_STORAGE_KEY);
    if (raw) {
      return JSON.parse(raw);
    }
  } catch (e) {
    console.warn('Failed to load candidate memory from localStorage:', e);
  }
  return DEFAULT_MEMORY;
}

export function saveCandidateMemory(memory: CandidateMemory): void {
  try {
    localStorage.setItem(MEMORY_STORAGE_KEY, JSON.stringify(memory));
  } catch (e) {
    console.warn('Failed to save candidate memory to localStorage:', e);
  }
}

/**
 * Self-Learning Engine: Updates memory, skills, and profile after every completed session.
 */
export function updateMemoryFromSession(
  session: InterviewSession,
  currentMemory: CandidateMemory,
  currentSkills: SkillNode[],
  currentProfile: CandidateProfile
): {
  updatedMemory: CandidateMemory;
  updatedSkills: SkillNode[];
  updatedProfile: CandidateProfile;
  generatedStudyPlan: LearningItem[];
} {
  const dateStr = new Date().toLocaleDateString();

  // 1. Extract new strengths and weaknesses based on session scores
  const newStrengths = [...currentMemory.strengths];
  const newWeaknesses = [...currentMemory.weaknesses];

  if (session.scores.accuracy >= 90) {
    const str = `High logic correctness in ${session.category} (${session.questionTitle})`;
    if (!newStrengths.includes(str)) newStrengths.unshift(str);
  }
  if (session.scores.communication >= 90) {
    const str = `Outstanding articulate problem decomposition in ${session.company} interviews`;
    if (!newStrengths.includes(str)) newStrengths.unshift(str);
  }
  if (session.scores.edgeCases < 80) {
    const weak = `Boundary and empty input handling in ${session.category}`;
    if (!newWeaknesses.includes(weak)) newWeaknesses.unshift(weak);
  }
  if (session.scores.complexity < 80) {
    const weak = `Time/Space Big-O trade-off optimization in ${session.category}`;
    if (!newWeaknesses.includes(weak)) newWeaknesses.unshift(weak);
  }

  // Trim to top 6 items
  const finalStrengths = newStrengths.slice(0, 6);
  const finalWeaknesses = newWeaknesses.slice(0, 6);

  // 2. Update confidence trend
  const updatedTrend = [
    ...currentMemory.confidenceTrend,
    { date: dateStr, score: session.scores.confidence || session.scores.overall },
  ].slice(-10);

  // 3. Update topic mastery map
  const updatedMasteryMap = { ...currentMemory.topicMasteryMap };
  updatedMasteryMap[session.questionTitle] = session.scores.overall;

  // 4. Update recent sessions summary
  const summaryLine = `${session.company} (${session.level}): Verdict ${session.verdict} (${session.scores.overall}/100) on ${session.questionTitle}.`;
  const updatedSummaries = [summaryLine, ...currentMemory.recentSessionsSummary].slice(0, 5);

  const updatedMemory: CandidateMemory = {
    ...currentMemory,
    updatedAt: new Date().toISOString(),
    strengths: finalStrengths,
    weaknesses: finalWeaknesses,
    confidenceTrend: updatedTrend,
    sessionsCompletedCount: currentMemory.sessionsCompletedCount + 1,
    topicMasteryMap: updatedMasteryMap,
    recentSessionsSummary: updatedSummaries,
    preferredLanguage: session.language || currentMemory.preferredLanguage,
  };

  saveCandidateMemory(updatedMemory);

  // 5. Dynamic Skill Graph updates
  const updatedSkills = currentSkills.map((node) => {
    if (node.category === session.category) {
      const scoreDelta = Math.round((session.scores.overall - node.mastery) * 0.2);
      const newMastery = Math.min(100, Math.max(10, node.mastery + scoreDelta));
      return {
        ...node,
        mastery: newMastery,
        growthVector: scoreDelta > 0 ? scoreDelta : 1,
        recentSessionsCount: node.recentSessionsCount + 1,
        decayRisk: 'low' as const,
      };
    }
    return node;
  });

  // 6. Update Candidate Profile readiness score for session.company
  const currentCompanyReadiness = currentProfile.readinessScores[session.company] || 75;
  const newReadiness = Math.min(99, Math.max(40, Math.round(currentCompanyReadiness * 0.7 + session.scores.overall * 0.3)));

  const updatedProfile: CandidateProfile = {
    ...currentProfile,
    totalXP: currentProfile.totalXP + 250,
    interviewsCompleted: currentProfile.interviewsCompleted + 1,
    streakDays: currentProfile.streakDays + 1,
    readinessScores: {
      ...currentProfile.readinessScores,
      [session.company]: newReadiness,
    },
  };

  // 7. Generate targeted 7-Day Spaced Repetition Study Plan
  const generatedStudyPlan: LearningItem[] = [
    {
      day: 1,
      topic: `${session.category} Boundary Validation`,
      task: `Review edge case defense patterns for ${session.questionTitle}`,
      estimatedMinutes: 30,
      skillId: 'sk-dsa-edge-cases',
      completed: false,
    },
    {
      day: 2,
      topic: `${session.company} Bar Raiser Deep Dive`,
      task: `Study architectural trade-offs specific to ${session.company} ${session.level} benchmarks`,
      estimatedMinutes: 45,
      skillId: 'sk-company-benchmarks',
      completed: false,
    },
    {
      day: 3,
      topic: 'Optimal Refactoring & Modularity',
      task: `Compare candidate solution against Ghostwriter L6 optimal implementation`,
      estimatedMinutes: 40,
      skillId: 'sk-refactoring',
      completed: false,
    },
    {
      day: 4,
      topic: 'Time/Space Big-O Proofs',
      task: 'Formalize time complexity recurrence relations and auxiliary space bounds',
      estimatedMinutes: 35,
      skillId: 'sk-big-o',
      completed: false,
    },
    {
      day: 5,
      topic: 'STAR Method Verbal Alignment',
      task: 'Record 3-minute oral articulation of system design trade-offs',
      estimatedMinutes: 30,
      skillId: 'sk-star-method',
      completed: false,
    },
    {
      day: 6,
      topic: 'High-Pressure Timed Drill',
      task: 'Complete 25-minute mock interview under Staff level escalation constraints',
      estimatedMinutes: 45,
      skillId: 'sk-timed-drill',
      completed: false,
    },
    {
      day: 7,
      topic: 'Mastery Verification & Review',
      task: 'Retake target track evaluation to verify +10% readiness score growth',
      estimatedMinutes: 50,
      skillId: 'sk-mastery-verify',
      completed: false,
    },
  ];

  return {
    updatedMemory,
    updatedSkills,
    updatedProfile,
    generatedStudyPlan,
  };
}

/**
 * Formats long-term memory into an adaptive prompt inject string for Gemini.
 */
export function formatMemoryForSystemPrompt(memory: CandidateMemory): string {
  return `
[CANDIDATE LONG-TERM MEMORY & HISTORICAL PROFILE]:
- Total Completed Sessions: ${memory.sessionsCompletedCount}
- Preferred Coding Language: ${memory.preferredLanguage}
- Identified Candidate Strengths: ${memory.strengths.join('; ')}
- Historical Weaknesses & Areas for Growth: ${memory.weaknesses.join('; ')}
- Recurring Mistakes: ${memory.recurringErrors.join('; ')}
- Communication Profile: ${memory.communicationStyle}
- Recent Performance Log: ${memory.recentSessionsSummary.join(' | ')}

ADAPTIVE INSTRUCTION: Personalize questions and agent feedback based on this candidate profile. Challenge them specifically on their historical weaknesses (e.g., edge cases and time complexity proofs), while acknowledging their strengths.`;
}
