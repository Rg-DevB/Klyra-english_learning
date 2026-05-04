// ─────────────────────────────────────────────────────────────
//  lib/types.ts
//  Central type definitions for the English Learning App
// ─────────────────────────────────────────────────────────────

// ── Vocabulary ────────────────────────────────────────────────

export type DifficultyLevel = "easy" | "medium" | "hard";
export type ReviewStatus = "new" | "learning" | "review" | "mastered";

export interface Word {
  id: string;
  word: string;
  meaning: string;
  exampleSentence: string;
  translation: string; // translation to user's native language
  tags: string[];
  difficulty: DifficultyLevel;
  reviewStatus: ReviewStatus;
  createdAt: string; // ISO date string
  lastReviewedAt?: string; // ISO date string
  nextReviewAt?: string; // ISO date string
  reviewCount: number;
  notes?: string;
  pronunciation?: string; // IPA or phonetic spelling
}

// ── Phrases & Expressions ─────────────────────────────────────

export type PhraseCategory =
  | "idiom"
  | "collocation"
  | "phrasal-verb"
  | "expression"
  | "proverb"
  | "slang";

export interface Phrase {
  id: string;
  phrase: string;
  meaning: string;
  context: string; // real-life situation where it's used
  exampleSentence: string;
  translation: string;
  category: PhraseCategory;
  tags: string[];
  difficulty: DifficultyLevel;
  reviewStatus: ReviewStatus;
  createdAt: string;
  lastReviewedAt?: string;
  reviewCount: number;
}

// ── Grammar ───────────────────────────────────────────────────

export type GrammarCategory =
  | "tense"
  | "structure"
  | "punctuation"
  | "preposition"
  | "article"
  | "conjunction"
  | "other";

export interface GrammarExample {
  correct: string;
  incorrect?: string;
  explanation?: string;
}

export interface GrammarRule {
  id: string;
  title: string;
  summary: string; // Short one-line summary
  explanation: string; // Full explanation (markdown-like)
  examples: GrammarExample[];
  category: GrammarCategory;
  tags: string[];
  difficulty: DifficultyLevel;
  createdAt: string;
  isBookmarked: boolean;
}

// ── Review / Spaced Repetition ────────────────────────────────

export type ReviewItemType = "word" | "phrase";

export interface ReviewItem {
  id: string;
  type: ReviewItemType;
  front: string; // What's shown initially
  back: string; // What's revealed
  example: string;
  tags: string[];
  difficulty: DifficultyLevel;
  reviewStatus: ReviewStatus;
}

export type ReviewAnswer = "easy" | "medium" | "hard";

export interface ReviewSession {
  id: string;
  date: string;
  totalItems: number;
  completedItems: number;
  easyCount: number;
  mediumCount: number;
  hardCount: number;
  durationSeconds: number;
}

// ── Dashboard / Stats ─────────────────────────────────────────

export interface DailyStats {
  date: string;
  wordsAdded: number;
  phrasesAdded: number;
  reviewsCompleted: number;
  studyTimeMinutes: number;
}

export interface StreakData {
  currentStreak: number;
  longestStreak: number;
  lastStudiedAt: string;
  weeklyActivity: boolean[]; // 7 booleans, Mon-Sun
}

export interface OverallStats {
  totalWords: number;
  masteredWords: number;
  totalPhrases: number;
  masteredPhrases: number;
  totalGrammarRules: number;
  totalReviewSessions: number;
  totalStudyTimeMinutes: number;
  averageSessionMinutes: number;
}

// ── UI State ──────────────────────────────────────────────────

export type SortOption = "newest" | "oldest" | "alphabetical" | "difficulty";
export type FilterTag = string;

export interface FilterState {
  search: string;
  tags: FilterTag[];
  difficulty?: DifficultyLevel;
  reviewStatus?: ReviewStatus;
  sortBy: SortOption;
}
