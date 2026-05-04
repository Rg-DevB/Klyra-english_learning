"use client";
// ─────────────────────────────────────────────────────────────
//  app/review/page.tsx
//  Flashcard spaced-repetition review session
// ─────────────────────────────────────────────────────────────

import { useState, useEffect } from "react";
import { RefreshCw, BookOpen, MessageSquareQuote } from "lucide-react";
import { PageWrapper } from "@/components/layout/PageWrapper";
import { Button } from "@/components/ui/Button";
import { Flashcard, SessionComplete } from "@/components/review/Flashcard";
import { EmptyState } from "@/components/ui/EmptyState";
import { mockWords, mockPhrases } from "@/lib/mock-data";
import type { Word, Phrase, ReviewAnswer } from "@/lib/types";

type ReviewFilter = "all" | "words" | "phrases";

// Items eligible for review
function getReviewItems(filter: ReviewFilter): (Word | Phrase)[] {
  const shouldInclude = (s: string) =>
    s === "new" || s === "learning" || s === "review";

  const words =
    filter !== "phrases"
      ? mockWords.filter((w) => shouldInclude(w.reviewStatus))
      : [];
  const phrases =
    filter !== "words"
      ? mockPhrases.filter((p) => shouldInclude(p.reviewStatus))
      : [];

  // Shuffle
  const all = [...words, ...phrases];
  return all.sort(() => Math.random() - 0.5);
}

export default function ReviewPage() {
  const [filter, setFilter] = useState<ReviewFilter>("all");
  const [items, setItems] = useState<(Word | Phrase)[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [sessionStarted, setSessionStarted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // Score tracking
  const [easy, setEasy] = useState(0);
  const [medium, setMedium] = useState(0);
  const [hard, setHard] = useState(0);

  const startSession = (f: ReviewFilter = filter) => {
    setIsLoading(true);
    setTimeout(() => {
      const reviewItems = getReviewItems(f);
      setItems(reviewItems);
      setCurrentIndex(0);
      setEasy(0);
      setMedium(0);
      setHard(0);
      setSessionStarted(true);
      setIsLoading(false);
    }, 400);
  };

  const handleAnswer = (answer: ReviewAnswer) => {
    if (answer === "easy") setEasy((n) => n + 1);
    else if (answer === "medium") setMedium((n) => n + 1);
    else setHard((n) => n + 1);

    setCurrentIndex((i) => i + 1);
  };

  const handleRestart = () => {
    startSession(filter);
  };

  const isComplete = sessionStarted && currentIndex >= items.length;
  const currentItem = items[currentIndex];

  // Pre-session screen
  if (!sessionStarted || isComplete) {
    return (
      <PageWrapper
        title="Review"
        subtitle="Spaced repetition flashcard session"
      >
        {isComplete ? (
          // Session complete
          <SessionComplete
            easyCount={easy}
            mediumCount={medium}
            hardCount={hard}
            totalItems={items.length}
            onRestart={handleRestart}
          />
        ) : (
          // Pre-session setup
          <div className="max-w-xl mx-auto">
            {/* Filter selector */}
            <div
              className="card p-6 mb-6 animate-slide-up"
            >
              <h2
                className="text-display text-xl font-medium mb-5"
                style={{ color: "var(--text-primary)" }}
              >
                What would you like to review?
              </h2>

              <div className="grid grid-cols-3 gap-3 mb-6">
                {(
                  [
                    { key: "all", label: "Everything", icon: RefreshCw, count: getReviewItems("all").length },
                    { key: "words", label: "Words only", icon: BookOpen, count: getReviewItems("words").length },
                    { key: "phrases", label: "Phrases only", icon: MessageSquareQuote, count: getReviewItems("phrases").length },
                  ] as const
                ).map((opt) => {
                  const Icon = opt.icon;
                  const isSelected = filter === opt.key;
                  return (
                    <button
                      key={opt.key}
                      onClick={() => setFilter(opt.key)}
                      className="flex flex-col items-center gap-2.5 p-4 rounded-2xl transition-all"
                      style={{
                        background: isSelected
                          ? "var(--amber-muted)"
                          : "rgba(255,255,255,0.04)",
                        border: `1px solid ${isSelected ? "rgba(232,146,42,0.3)" : "rgba(255,255,255,0.07)"}`,
                      }}
                    >
                      <Icon
                        size={20}
                        strokeWidth={1.75}
                        style={{ color: isSelected ? "var(--amber)" : "var(--text-muted)" }}
                      />
                      <div className="text-center">
                        <p
                          className="text-sm font-semibold"
                          style={{ color: isSelected ? "var(--amber)" : "var(--text-primary)" }}
                        >
                          {opt.label}
                        </p>
                        <p className="text-[11px]" style={{ color: "var(--text-muted)" }}>
                          {opt.count} items
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>

              {getReviewItems(filter).length === 0 ? (
                <EmptyState
                  type="review"
                  title="Nothing to review!"
                  message="All your items are mastered. Add more words and phrases to grow your queue."
                />
              ) : (
                <Button
                  variant="primary"
                  size="lg"
                  className="w-full"
                  isLoading={isLoading}
                  onClick={() => startSession()}
                  leftIcon={<RefreshCw size={17} />}
                >
                  Start Session ({getReviewItems(filter).length} items)
                </Button>
              )}
            </div>

            {/* Tips */}
            <div
              className="card p-5 animate-slide-up stagger-2"
            >
              <p
                className="text-[10px] font-semibold uppercase tracking-wider mb-3"
                style={{ color: "var(--text-muted)" }}
              >
                How it works
              </p>
              <div className="space-y-2">
                {[
                  { emoji: "👀", text: "A word or phrase is shown — try to recall its meaning" },
                  { emoji: "💡", text: "Tap the card or 'Reveal Answer' to see the full definition" },
                  { emoji: "⚡", text: "Rate your confidence: Easy, Medium, or Hard" },
                  { emoji: "📈", text: "Items are scheduled based on your answers" },
                ].map((tip, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <span className="text-base shrink-0">{tip.emoji}</span>
                    <p className="text-sm" style={{ color: "var(--text-secondary)" }}>
                      {tip.text}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </PageWrapper>
    );
  }

  // Active session
  return (
    <div className="px-6 py-8 min-h-screen flex flex-col">
      {/* Minimal header */}
      <div className="flex items-center justify-between mb-8 max-w-2xl mx-auto w-full">
        <h1 className="text-display text-xl font-medium" style={{ color: "var(--text-primary)" }}>
          Review Session
        </h1>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setSessionStarted(false)}
        >
          Exit
        </Button>
      </div>

      {/* Flashcard */}
      <div className="flex-1 flex items-start justify-center">
        {currentItem && (
          <Flashcard
            item={currentItem}
            itemNumber={currentIndex + 1}
            totalItems={items.length}
            onAnswer={handleAnswer}
          />
        )}
      </div>
    </div>
  );
}
