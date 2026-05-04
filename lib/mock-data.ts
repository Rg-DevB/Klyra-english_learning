// ─────────────────────────────────────────────────────────────
//  lib/mock-data.ts
//  Realistic mock data — replace with API calls when backend is ready
//  All fetch functions are async to mirror real API patterns
// ─────────────────────────────────────────────────────────────

import type {
  Word,
  Phrase,
  GrammarRule,
  ReviewSession,
  DailyStats,
  StreakData,
  OverallStats,
} from "./types";

// ── Words ─────────────────────────────────────────────────────

export const mockWords: Word[] = [
  {
    id: "w1",
    word: "Serendipity",
    meaning: "The occurrence of events by chance in a happy or beneficial way",
    exampleSentence: "Finding this book in the old shop was pure serendipity.",
    translation: "Sérendipité (découverte heureuse par hasard)",
    tags: ["formal", "abstract"],
    difficulty: "hard",
    reviewStatus: "learning",
    createdAt: "2025-01-10T09:00:00Z",
    lastReviewedAt: "2025-01-20T11:00:00Z",
    reviewCount: 4,
    pronunciation: "/ˌser.ənˈdɪp.ɪ.ti/",
    notes: "Often used in literary and romantic contexts",
  },
  {
    id: "w2",
    word: "Ubiquitous",
    meaning: "Present, appearing, or found everywhere",
    exampleSentence: "Smartphones have become ubiquitous in modern society.",
    translation: "Omniprésent, qu'on trouve partout",
    tags: ["formal", "academic"],
    difficulty: "medium",
    reviewStatus: "review",
    createdAt: "2025-01-11T10:00:00Z",
    lastReviewedAt: "2025-01-21T14:00:00Z",
    reviewCount: 6,
    pronunciation: "/juːˈbɪk.wɪ.təs/",
  },
  {
    id: "w3",
    word: "Ephemeral",
    meaning: "Lasting for a very short time",
    exampleSentence: "The ephemeral beauty of cherry blossoms makes them precious.",
    translation: "Éphémère, qui dure très peu de temps",
    tags: ["formal", "literary", "abstract"],
    difficulty: "hard",
    reviewStatus: "new",
    createdAt: "2025-01-15T08:30:00Z",
    reviewCount: 0,
    pronunciation: "/ɪˈfem.ər.əl/",
  },
  {
    id: "w4",
    word: "Leverage",
    meaning: "Use something to maximum advantage; also means influence",
    exampleSentence: "We can leverage our existing network to grow the business.",
    translation: "Tirer parti de, utiliser comme levier",
    tags: ["business", "professional"],
    difficulty: "medium",
    reviewStatus: "mastered",
    createdAt: "2025-01-05T09:00:00Z",
    lastReviewedAt: "2025-01-22T10:00:00Z",
    reviewCount: 9,
    pronunciation: "/ˈlev.ər.ɪdʒ/",
  },
  {
    id: "w5",
    word: "Nuanced",
    meaning: "Characterized by subtle distinctions or variations",
    exampleSentence: "Her analysis of the situation was remarkably nuanced.",
    translation: "Nuancé, subtil",
    tags: ["formal", "academic", "business"],
    difficulty: "medium",
    reviewStatus: "learning",
    createdAt: "2025-01-12T11:00:00Z",
    lastReviewedAt: "2025-01-19T09:00:00Z",
    reviewCount: 3,
    pronunciation: "/ˈnjuː.ɑːnst/",
  },
  {
    id: "w6",
    word: "Candid",
    meaning: "Truthful and straightforward; frank",
    exampleSentence: "I appreciate your candid feedback on my presentation.",
    translation: "Franc, sincère, direct",
    tags: ["casual", "professional"],
    difficulty: "easy",
    reviewStatus: "mastered",
    createdAt: "2025-01-03T10:00:00Z",
    lastReviewedAt: "2025-01-18T15:00:00Z",
    reviewCount: 12,
    pronunciation: "/ˈkæn.dɪd/",
  },
  {
    id: "w7",
    word: "Tenacious",
    meaning: "Tending to keep a firm hold; persistent; not easily stopped",
    exampleSentence: "Her tenacious spirit helped her overcome every obstacle.",
    translation: "Tenace, persévérant",
    tags: ["formal", "inspirational"],
    difficulty: "medium",
    reviewStatus: "review",
    createdAt: "2025-01-08T14:00:00Z",
    lastReviewedAt: "2025-01-21T10:00:00Z",
    reviewCount: 5,
    pronunciation: "/təˈneɪ.ʃəs/",
  },
  {
    id: "w8",
    word: "Bandwidth",
    meaning: "Mental or physical capacity; also literal data transfer rate",
    exampleSentence: "I don't have the bandwidth to take on another project right now.",
    translation: "Capacité (mentale ou technique)",
    tags: ["slang", "tech", "business"],
    difficulty: "easy",
    reviewStatus: "mastered",
    createdAt: "2025-01-06T09:00:00Z",
    lastReviewedAt: "2025-01-20T11:00:00Z",
    reviewCount: 8,
  },
  {
    id: "w9",
    word: "Pragmatic",
    meaning: "Dealing with things sensibly and realistically",
    exampleSentence: "We need a pragmatic approach to solve this budget issue.",
    translation: "Pragmatique, pratique",
    tags: ["formal", "business", "academic"],
    difficulty: "medium",
    reviewStatus: "learning",
    createdAt: "2025-01-14T10:00:00Z",
    lastReviewedAt: "2025-01-22T09:00:00Z",
    reviewCount: 2,
    pronunciation: "/præɡˈmæt.ɪk/",
  },
  {
    id: "w10",
    word: "Meticulous",
    meaning: "Showing great attention to detail; very careful and precise",
    exampleSentence: "She was meticulous in her research, leaving no stone unturned.",
    translation: "Méticuleux, minutieux",
    tags: ["formal", "professional"],
    difficulty: "medium",
    reviewStatus: "new",
    createdAt: "2025-01-22T08:00:00Z",
    reviewCount: 0,
    pronunciation: "/məˈtɪk.jʊ.ləs/",
  },
];

// ── Phrases ───────────────────────────────────────────────────

export const mockPhrases: Phrase[] = [
  {
    id: "p1",
    phrase: "Get the ball rolling",
    meaning: "To start something or make a beginning",
    context: "Used in work meetings or when starting a project",
    exampleSentence: "Let's get the ball rolling on the new marketing campaign.",
    translation: "Lancer les choses, prendre l'initiative",
    category: "idiom",
    tags: ["business", "informal"],
    difficulty: "easy",
    reviewStatus: "mastered",
    createdAt: "2025-01-05T09:00:00Z",
    lastReviewedAt: "2025-01-20T10:00:00Z",
    reviewCount: 10,
  },
  {
    id: "p2",
    phrase: "Bite the bullet",
    meaning: "To endure a painful situation that is unavoidable",
    context: "When you must do something difficult you've been avoiding",
    exampleSentence: "I need to bite the bullet and have that difficult conversation with my boss.",
    translation: "Prendre son courage à deux mains, serrer les dents",
    category: "idiom",
    tags: ["casual", "motivational"],
    difficulty: "medium",
    reviewStatus: "review",
    createdAt: "2025-01-08T11:00:00Z",
    lastReviewedAt: "2025-01-21T14:00:00Z",
    reviewCount: 6,
  },
  {
    id: "p3",
    phrase: "Touch base",
    meaning: "To make brief contact or a short discussion with someone",
    context: "Corporate/professional environment, scheduling a quick call",
    exampleSentence: "Let's touch base next week to see how the project is progressing.",
    translation: "Prendre contact, faire un point rapide",
    category: "expression",
    tags: ["business", "professional"],
    difficulty: "easy",
    reviewStatus: "mastered",
    createdAt: "2025-01-06T10:00:00Z",
    lastReviewedAt: "2025-01-22T09:00:00Z",
    reviewCount: 8,
  },
  {
    id: "p4",
    phrase: "Run into",
    meaning: "To meet someone unexpectedly; also to encounter a problem",
    context: "Casual encounters or when facing unexpected issues",
    exampleSentence: "I ran into my old professor at the coffee shop yesterday.",
    translation: "Tomber sur quelqu'un; rencontrer un problème",
    category: "phrasal-verb",
    tags: ["casual", "everyday"],
    difficulty: "easy",
    reviewStatus: "learning",
    createdAt: "2025-01-10T14:00:00Z",
    lastReviewedAt: "2025-01-20T11:00:00Z",
    reviewCount: 4,
  },
  {
    id: "p5",
    phrase: "The elephant in the room",
    meaning: "An obvious problem that everyone is aware of but no one wants to discuss",
    context: "Meetings, family gatherings, or any situation with avoided conflict",
    exampleSentence: "Nobody mentioned the failed launch — it was the elephant in the room.",
    translation: "Le sujet qu'on évite d'aborder, le non-dit évident",
    category: "idiom",
    tags: ["casual", "business", "social"],
    difficulty: "medium",
    reviewStatus: "new",
    createdAt: "2025-01-22T08:00:00Z",
    reviewCount: 0,
  },
  {
    id: "p6",
    phrase: "Take something with a grain of salt",
    meaning: "To view something with skepticism; not take it too seriously",
    context: "When someone shares information that might not be entirely accurate",
    exampleSentence: "Take his reviews with a grain of salt — he's notoriously hard to please.",
    translation: "Prendre avec des pincettes, ne pas prendre au pied de la lettre",
    category: "idiom",
    tags: ["casual", "skepticism"],
    difficulty: "medium",
    reviewStatus: "learning",
    createdAt: "2025-01-15T10:00:00Z",
    lastReviewedAt: "2025-01-21T13:00:00Z",
    reviewCount: 3,
  },
];

// ── Grammar Rules ─────────────────────────────────────────────

export const mockGrammarRules: GrammarRule[] = [
  {
    id: "g1",
    title: "Present Perfect vs Simple Past",
    summary: "When to use 'have done' vs 'did'",
    explanation: `The **Present Perfect** connects the past to the present. Use it when:\n- The time is not specified or not important\n- The action has a result in the present\n- With words like: *just, already, yet, ever, never, recently*\n\nThe **Simple Past** refers to a completed action at a specific past time. Use it when:\n- The time is specified (yesterday, last week, in 2020)\n- The action is completely finished with no connection to present\n- Telling a story or sequence of events`,
    examples: [
      {
        correct: "I have visited Paris. (at some point in my life)",
        incorrect: "I have visited Paris last year.",
        explanation: "'Last year' specifies the time, so use Simple Past",
      },
      {
        correct: "I visited Paris last year.",
        explanation: "Specific time mentioned → Simple Past",
      },
      {
        correct: "She has just finished the report.",
        explanation: "'Just' signals recent completion → Present Perfect",
      },
    ],
    category: "tense",
    tags: ["tense", "intermediate", "common-mistake"],
    difficulty: "medium",
    createdAt: "2025-01-05T09:00:00Z",
    isBookmarked: true,
  },
  {
    id: "g2",
    title: "Articles: A, An, The",
    summary: "When to use definite vs indefinite articles",
    explanation: `**A / An** (Indefinite Article):\n- Use with singular countable nouns when introducing something for the first time\n- *A* before consonant sounds, *An* before vowel sounds\n- Means "one of many" or "any"\n\n**The** (Definite Article):\n- Use when both speaker and listener know which specific thing\n- Second mention of something\n- With superlatives, unique things, and geographic features\n\n**No Article** (Zero Article):\n- Uncountable nouns in general sense\n- Plural nouns in general sense\n- Most proper nouns`,
    examples: [
      {
        correct: "I saw a dog in the park. The dog was huge.",
        explanation: "First mention → 'a', second mention → 'the'",
      },
      {
        correct: "She is an engineer. (vowel sound)",
        incorrect: "She is a engineer.",
      },
      {
        correct: "I love coffee. (general, uncountable → no article)",
        incorrect: "I love the coffee.",
      },
    ],
    category: "article",
    tags: ["articles", "beginner", "fundamental"],
    difficulty: "easy",
    createdAt: "2025-01-07T10:00:00Z",
    isBookmarked: false,
  },
  {
    id: "g3",
    title: "Conditional Sentences: Zero, First, Second, Third",
    summary: "The four main conditional structures and their uses",
    explanation: `**Zero Conditional** (Always true facts):\nIf + Present Simple, Present Simple\n*If you heat water to 100°C, it boils.*\n\n**First Conditional** (Real future possibility):\nIf + Present Simple, will + infinitive\n*If it rains tomorrow, I will stay home.*\n\n**Second Conditional** (Unreal/hypothetical present/future):\nIf + Past Simple, would + infinitive\n*If I had more time, I would learn piano.*\n\n**Third Conditional** (Unreal past — things didn't happen):\nIf + Past Perfect, would have + past participle\n*If she had studied harder, she would have passed.*`,
    examples: [
      {
        correct: "If I were you, I would apologize. (2nd conditional — advice)",
        explanation: "Note: 'were' is used for all persons in 2nd conditional",
      },
      {
        correct: "If he had called earlier, I would have answered.",
        explanation: "3rd conditional — past unreal situation",
      },
    ],
    category: "structure",
    tags: ["conditionals", "intermediate", "advanced"],
    difficulty: "hard",
    createdAt: "2025-01-10T11:00:00Z",
    isBookmarked: true,
  },
  {
    id: "g4",
    title: "Passive Voice",
    summary: "How to form and when to use passive constructions",
    explanation: `The passive voice is used when:\n- The action is more important than who does it\n- The agent (doer) is unknown or obvious\n- In formal, academic, or scientific writing\n\n**Structure**: Object + *to be* (conjugated) + Past Participle\n\n- Present: *The report is written every week.*\n- Past: *The email was sent yesterday.*\n- Future: *The project will be completed soon.*\n- Present Perfect: *The problem has been solved.*`,
    examples: [
      {
        correct: "The window was broken. (unknown who broke it)",
        incorrect: "Someone broken the window.",
      },
      {
        correct: "The cake is being made by Sarah.",
        explanation: "When you want to specify the agent, use 'by'",
      },
    ],
    category: "structure",
    tags: ["passive", "intermediate", "formal-writing"],
    difficulty: "medium",
    createdAt: "2025-01-12T09:00:00Z",
    isBookmarked: false,
  },
];

// ── Stats & Progress ──────────────────────────────────────────

export const mockStreakData: StreakData = {
  currentStreak: 12,
  longestStreak: 28,
  lastStudiedAt: new Date().toISOString(),
  weeklyActivity: [true, true, false, true, true, true, true], // Mon-Sun
};

export const mockOverallStats: OverallStats = {
  totalWords: 47,
  masteredWords: 18,
  totalPhrases: 23,
  masteredPhrases: 9,
  totalGrammarRules: 12,
  totalReviewSessions: 34,
  totalStudyTimeMinutes: 1240,
  averageSessionMinutes: 36,
};

export const mockDailyStats: DailyStats[] = [
  { date: "2025-01-16", wordsAdded: 3, phrasesAdded: 1, reviewsCompleted: 12, studyTimeMinutes: 25 },
  { date: "2025-01-17", wordsAdded: 2, phrasesAdded: 2, reviewsCompleted: 8, studyTimeMinutes: 20 },
  { date: "2025-01-18", wordsAdded: 0, phrasesAdded: 0, reviewsCompleted: 0, studyTimeMinutes: 0 },
  { date: "2025-01-19", wordsAdded: 5, phrasesAdded: 1, reviewsCompleted: 15, studyTimeMinutes: 45 },
  { date: "2025-01-20", wordsAdded: 2, phrasesAdded: 3, reviewsCompleted: 10, studyTimeMinutes: 30 },
  { date: "2025-01-21", wordsAdded: 4, phrasesAdded: 2, reviewsCompleted: 18, studyTimeMinutes: 50 },
  { date: "2025-01-22", wordsAdded: 2, phrasesAdded: 1, reviewsCompleted: 5, studyTimeMinutes: 15 },
];

export const mockReviewSessions: ReviewSession[] = [
  {
    id: "rs1",
    date: "2025-01-22",
    totalItems: 10,
    completedItems: 10,
    easyCount: 4,
    mediumCount: 4,
    hardCount: 2,
    durationSeconds: 480,
  },
  {
    id: "rs2",
    date: "2025-01-21",
    totalItems: 15,
    completedItems: 15,
    easyCount: 7,
    mediumCount: 5,
    hardCount: 3,
    durationSeconds: 720,
  },
];

// ── Mock API functions ─────────────────────────────────────────
// These simulate async API calls — swap with real fetch() calls later

export async function getWords(): Promise<Word[]> {
  // TODO: Replace with: return fetch('/api/words').then(r => r.json())
  await new Promise((r) => setTimeout(r, 300));
  return mockWords;
}

export async function getWordById(id: string): Promise<Word | undefined> {
  await new Promise((r) => setTimeout(r, 200));
  return mockWords.find((w) => w.id === id);
}

export async function getPhrases(): Promise<Phrase[]> {
  await new Promise((r) => setTimeout(r, 300));
  return mockPhrases;
}

export async function getGrammarRules(): Promise<GrammarRule[]> {
  await new Promise((r) => setTimeout(r, 300));
  return mockGrammarRules;
}

export async function getStreakData(): Promise<StreakData> {
  await new Promise((r) => setTimeout(r, 150));
  return mockStreakData;
}

export async function getOverallStats(): Promise<OverallStats> {
  await new Promise((r) => setTimeout(r, 150));
  return mockOverallStats;
}

export async function getDailyStats(): Promise<DailyStats[]> {
  await new Promise((r) => setTimeout(r, 200));
  return mockDailyStats;
}

export async function getReviewItems(): Promise<(Word | Phrase)[]> {
  await new Promise((r) => setTimeout(r, 300));
  // Return items that need review (new or learning status)
  const reviewWords = mockWords.filter(
    (w) => w.reviewStatus === "new" || w.reviewStatus === "learning" || w.reviewStatus === "review"
  );
  const reviewPhrases = mockPhrases.filter(
    (p) => p.reviewStatus === "new" || p.reviewStatus === "learning" || p.reviewStatus === "review"
  );
  return [...reviewWords, ...reviewPhrases];
}

// All unique tags across words and phrases
export const allTags = Array.from(
  new Set([
    ...mockWords.flatMap((w) => w.tags),
    ...mockPhrases.flatMap((p) => p.tags),
  ])
).sort();
