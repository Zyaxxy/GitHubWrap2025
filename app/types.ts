export interface TopStarredRepo {
  name: string;
  stars: number;
  language: string | null;
}

export interface CommitSin {
  label: string;
  count: number;
  color: string;
}

export interface CommitVibe {
  sins: CommitSin[];
  shortestCommit: string;
  avgLength: number;
  vibeCoderScore: number; // 0-100
  vibeLabel: string;
  roast: string;
}

export interface GitHubStats {
  year: number;
  username: string;
  avatarUrl: string;
  totalHours: number;
  totalCommits: number;
  peakTime: string; // e.g., "14:00"
  peakTimeCategory: 'Vampire' | 'Early Bird' | 'Lunch Breaker' | 'Night Owl';
  hourlyActivity: number[]; // 24-element array of event counts per hour
  topLanguages: { name: string; count: number; fill: string }[];
  commitWords: string[]; // Specific commit messages found
  additions: number;
  deletions: number;
  ignoredReviews: number;
  forcePushes: number;
  fridayDeploys: number;
  heaviestRepo: string;
  heaviestRepoSizeKb: number;
  totalRepos: number;
  totalStars: number;
  abandonedRepos: number;
  topStarredRepo: TopStarredRepo;
  commitDates: string[];
  commitVibe: CommitVibe;
  developerRank: 'S+' | 'S' | 'A' | 'B' | 'C' | 'D' | 'F';
  rankTitle: string;
  cardId: string;
  archetype: Archetype;
}

export interface Archetype {
  name: string;
  description: string;
  quote: string;
}

export type SlideId =
  | 'intro'
  | 'rhythm'
  | 'languages'
  | 'days-coded'
  | 'commit-vibes'
  | 'hoarder'
  | 'friday'
  | 'danger'
  | 'trash'
  | 'summary';

export const COLORS = {
  green: '#1DB954',
  lime: '#A3FF12',
  cyan: '#00F0FF',
  violet: '#8B5CF6',
  magenta: '#FF2E93',
  rose: '#EE3124',
  pink: '#FFB5B5',
  blue: '#2E77D0',
  white: '#FFFFFF',
  black: '#000000',
  surface: '#121212',
};

export interface SlideProps {
  data: GitHubStats;
  isActive: boolean;
  onReset?: () => void;
}
