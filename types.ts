export enum Difficulty {
  Beginner = 'Beginner',
  Intermediate = 'Intermediate',
  Advanced = 'Advanced',
}

export type UserRole = 'Student' | 'Creator';

export interface User {
  id: string;
  username: string;
  email: string;
  role: UserRole;
  xp: number;
  level: number;
  adaBalance: number;
  walletAddress?: string;
  completedLessonIds: string[];
  badges: string[];
  createdCourseIds?: string[]; // For creators
}

export interface Course {
  id: string;
  title: string;
  description: string;
  thumbnailUrl: string;
  difficulty: Difficulty;
  totalXp: number;
  totalAdaReward: number;
  lessonsCount: number;
  category: 'Blockchain' | 'Security' | 'AI' | 'Development';
  authorId?: string;
  isPublished?: boolean;
}

export interface QuizQuestion {
  id: string;
  text: string;
  options: string[];
  correctOptionIndex: number;
}

export interface Lesson {
  id: string;
  courseId: string;
  title: string;
  content: string; // Markdown or HTML string
  videoUrl?: string;
  xpReward: number;
  adaReward: number;
  order: number;
  quiz: QuizQuestion[];
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string; // Lucide icon name
  condition: string;
}

export interface LeaderboardEntry {
  rank: number;
  username: string;
  xp: number;
  badgesCount: number;
}