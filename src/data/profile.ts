/**
 * ApexMentor AI - Initial Candidate Profile Data
 */

import { CandidateProfile } from '../types';

export const INITIAL_CANDIDATE_PROFILE: CandidateProfile = {
  name: 'Alex Chen',
  title: 'Senior Software Engineer',
  targetCompany: 'Google',
  targetRole: 'Staff Software Engineer (L6)',
  targetLevel: 'Staff (L6)',
  totalXP: 14850,
  streakDays: 14,
  interviewsCompleted: 23,
  readinessScores: {
    Google: 88,
    OpenAI: 84,
    Meta: 92,
    Amazon: 90,
    Microsoft: 94,
    Apple: 87,
    Anthropic: 81,
    Netflix: 85,
    Uber: 89,
    Airbnb: 86,
    Stripe: 91,
    NVIDIA: 88,
    Palantir: 83,
    'Startup CTO': 95,
    'Principal Engineer': 86,
  },
  badges: [
    {
      id: 'b1',
      title: 'Panic Slayer',
      description: 'Recovered from a critical syntax bug under 60 seconds with 0 hints',
      icon: '⚡',
      unlockedAt: '2026-07-20',
    },
    {
      id: 'b2',
      title: 'Big-O Whisperer',
      description: 'Achieved mathematical optimal complexity in 10 consecutive sessions',
      icon: '🧮',
      unlockedAt: '2026-07-22',
    },
    {
      id: 'b3',
      title: 'L6 Architecture Vanguard',
      description: 'Passed Staff-level System Design with distinction at Google Track',
      icon: '🏛️',
      unlockedAt: '2026-07-24',
    },
  ],
};
