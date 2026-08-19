export type GradeLevel = 'grade-6' | 'grade-7' | 'grade-8' | 'grade-9';
export type Gender = 'male' | 'female' | 'other';
export type GameType = 'scenario' | 'radar' | 'quiz' | 'matching' | 'bystander';

export type AppView = 
  | 'home'
  | 'profile-setup'
  | 'game-hub'
  | 'play-scenario'
  | 'play-radar'
  | 'play-quiz'
  | 'play-matching'
  | 'play-bystander'
  | 'achievements'
  | 'teacher-dashboard'
  | 'report-box'
  | 'counselor-chat';

export interface StudentProfile {
  name: string;
  grade: GradeLevel;
  className: string;
  gender: Gender;
  avatarId: string;
  totalXP: number;
  completedGameCount: number;
  unlockedBadgeIds: string[];
  streakDays: number;
  gameScores: {
    scenario: number;
    radar: number;
    quiz: number;
    matching: number;
    bystander: number;
  };
  history?: GameHistoryEntry[];
}

export interface GameHistoryEntry {
  id: string;
  gameType: GameType;
  score: number;
  maxScore: number;
  xpEarned: number;
  timestamp: string;
  grade: GradeLevel;
}

export interface Badge {
  id: string;
  title: string;
  description: string;
  icon: string;
  category: 'knowledge' | 'action' | 'courage' | 'master';
  requiredXP?: number;
  requiredCondition?: string;
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
}

export interface ScenarioChoice {
  id: string;
  text: string;
  isCorrect: boolean;
  score: number;
  feedback: string;
  advice: string;
  fptValue: string; // e.g. "Tôn trọng sự khác biệt", "Bảo vệ bạn bè", "Dũng cảm lên tiếng"
}

export interface ScenarioItem {
  id: string;
  title: string;
  grades: GradeLevel[];
  genderRelevance?: Gender[];
  context: string;
  story: string;
  character: string;
  characterAvatar: string;
  location: string;
  tags: string[];
  choices: ScenarioChoice[];
}

export type BullyingCategory = 'physical' | 'emotional' | 'verbal' | 'cyber' | 'healthy_joke';

export interface BullyingRadarItem {
  id: string;
  statement: string;
  category: BullyingCategory;
  categoryName: string;
  isBullying: boolean;
  severity: 'mild' | 'moderate' | 'severe' | 'safe';
  explanation: string;
  solution: string;
  grades: GradeLevel[];
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  tip: string;
  grades: GradeLevel[];
  category: string;
}

export interface MatchingPair {
  id: string;
  situation: string;
  solution: string;
  category: string;
  grades: GradeLevel[];
}

export interface BystanderChallenge {
  id: string;
  title: string;
  context: string;
  ruleType: 'direct' | 'distract' | 'delegate' | 'delay'; // 4D Model
  ruleNameVi: string;
  question: string;
  options: {
    id: string;
    action: string;
    isOptimal: boolean;
    feedback: string;
    safetyRating: 1 | 2 | 3 | 4 | 5;
  }[];
  grades: GradeLevel[];
}

export interface AnonymousReport {
  id: string;
  timestamp: string;
  grade: GradeLevel;
  className: string;
  gender: Gender;
  type: string;
  description: string;
  urgency: 'low' | 'medium' | 'high' | 'critical';
  status: 'pending' | 'reviewed' | 'resolved';
  teacherNotes?: string;
}

export interface LeaderboardEntry {
  id: string;
  name: string;
  className: string;
  grade: GradeLevel;
  gender: Gender;
  avatarId: string;
  xp: number;
  badgeCount: number;
  rank: number;
}
