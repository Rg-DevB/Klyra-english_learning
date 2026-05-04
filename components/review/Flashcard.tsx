"use client";
// ─────────────────────────────────────────────────────────────
//  components/review/Flashcard.tsx
//  Flip-card with spaced-repetition answer buttons
// ─────────────────────────────────────────────────────────────

import { useState } from "react";
import { Eye, EyeOff, RotateCcw } from "lucide-react";
import { DifficultyBadge, StatusBadge, TagPill } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import type { Word, Phrase, ReviewAnswer } from "@/lib/types";

interface FlashcardProps {
  item: Word | Phrase;
  itemNumber: number;
  totalItems: number;
  onAnswer: (answer: ReviewAnswer) => void;
}

function isWord(item: Word | Phrase): item is Word {
  return "word" in item;
}

export function Flashcard({ item, itemNumber, totalItems, onAnswer }: FlashcardProps) {
  const [isFlipped, setIsFlipped] = useState(false);

  const front = isWord(item) ? item.word : item.phrase;
  const back = item.meaning;
  const example = isWord(item) ? item.exampleSentence : item.exampleSentence;
  const extra = isWord(item) ? item.translation : item.translation;
  const type = isWord(item) ? "Word" : "Phrase";

  const handleFlip = () => setIsFlipped((f) => !f);

  const handleAnswer = (answer: ReviewAnswer) => {
    setIsFlipped(false);
    setTimeout(() => onAnswer(answer), 150);
  };

  return (
    <div className="flex flex-col items-center gap-6 w-full max-w-2xl mx-auto">
      {/* Progress indicator */}
      <div className="w-full flex items-center gap-3">
        <div
          className="flex-1 h-1.5 rounded-full overflow-hidden"
          style={{ background: "rgba(255,255,255,0.06)" }}
        >
          <div
            className="h-full rounded-full transition-all duration-500"
            style={{
              width: `${(itemNumber / totalItems) * 100}%`,
              background: "linear-gradient(90deg, var(--amber) 0%, var(--amber-light) 100%)",
            }}
          />
        </div>
        <span className="text-xs shrink-0" style={{ color: "var(--text-muted)" }}>
          {itemNumber} / {totalItems}
        </span>
      </div>

      {/* Flashcard */}
      <div
        className="flashcard-scene w-full"
        style={{ height: 320 }}
        onClick={handleFlip}
      >
        <div className={`flashcard-inner ${isFlipped ? "flipped" : ""}`}>
          {/* FRONT */}
          <div className="flashcard-face cursor-pointer">
            <div
              className="w-full h-full rounded-3xl flex flex-col items-center justify-center gap-4 p-8 text-center"
              style={{
                background: "linear-gradient(135deg, #1a2540 0%, #131c30 100%)",
                border: "1px solid rgba(255,255,255,0.08)",
                boxShadow: "0 20px 60px rgba(0,0,0,0.5), 0 0 0 1px rgba(255,255,255,0.04)",
              }}
            >
              {/* Type label */}
              <span
                className="text-[10px] font-semibold uppercase tracking-widest px-3 py-1 rounded-full"
                style={{ background: "var(--amber-muted)", color: "var(--amber)", border: "1px solid rgba(232,146,42,0.2)" }}
              >
                {type}
              </span>

              {/* Front text */}
              <h2
                className="text-display text-5xl font-medium"
                style={{ color: "var(--text-primary)" }}
              >
                {front}
              </h2>

              {/* Pronunciation */}
              {"pronunciation" in item && item.pronunciation && (
                <p className="text-mono text-base" style={{ color: "var(--text-muted)" }}>
                  {item.pronunciation}
                </p>
              )}

              {/* Tags */}
              <div className="flex flex-wrap justify-center gap-2 mt-2">
                {item.tags.slice(0, 3).map((t) => (
                  <TagPill key={t} tag={t} />
                ))}
              </div>

              {/* Tap hint */}
              <div
                className="flex items-center gap-1.5 mt-4 opacity-40"
                style={{ color: "var(--text-muted)" }}
              >
                <Eye size={13} />
                <span className="text-xs">Tap to reveal</span>
              </div>
            </div>
          </div>

          {/* BACK */}
          <div className="flashcard-face flashcard-back cursor-pointer">
            <div
              className="w-full h-full rounded-3xl flex flex-col items-start justify-start gap-4 p-8 overflow-y-auto"
              style={{
                background: "linear-gradient(135deg, #1f2d4a 0%, #162035 100%)",
                border: "1px solid rgba(232,146,42,0.15)",
                boxShadow: "0 20px 60px rgba(0,0,0,0.5), 0 0 20px rgba(232,146,42,0.08)",
              }}
            >
              {/* Word echo */}
              <div className="w-full flex items-center justify-between">
                <h3 className="text-display text-2xl font-medium" style={{ color: "var(--amber)" }}>
                  {front}
                </h3>
                <div className="flex gap-2">
                  <DifficultyBadge level={item.difficulty} />
                  <StatusBadge status={item.reviewStatus} />
                </div>
              </div>

              {/* Meaning */}
              <div className="w-full">
                <p className="text-[10px] font-semibold uppercase tracking-wider mb-1.5" style={{ color: "var(--text-muted)" }}>
                  Meaning
                </p>
                <p className="text-base leading-relaxed" style={{ color: "var(--text-primary)" }}>
                  {back}
                </p>
              </div>

              {/* Example */}
              {example && (
                <div className="w-full">
                  <p className="text-[10px] font-semibold uppercase tracking-wider mb-1.5" style={{ color: "var(--text-muted)" }}>
                    Example
                  </p>
                  <p className="text-sm italic leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                    "{example}"
                  </p>
                </div>
              )}

              {/* Translation */}
              {extra && (
                <div className="w-full">
                  <p className="text-[10px] font-semibold uppercase tracking-wider mb-1.5" style={{ color: "var(--text-muted)" }}>
                    Translation
                  </p>
                  <p className="text-sm" style={{ color: "var(--violet-light)" }}>
                    {extra}
                  </p>
                </div>
              )}

              {/* Re-flip hint */}
              <div
                className="flex items-center gap-1.5 mt-auto opacity-30"
                style={{ color: "var(--text-muted)" }}
              >
                <EyeOff size={12} />
                <span className="text-xs">Tap to flip back</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Answer buttons — only shown when card is flipped */}
      <div
        className="w-full grid grid-cols-3 gap-3 transition-all duration-300"
        style={{ opacity: isFlipped ? 1 : 0, pointerEvents: isFlipped ? "auto" : "none" }}
      >
        {/* Hard */}
        <button
          onClick={() => handleAnswer("hard")}
          className="flex flex-col items-center gap-1.5 p-4 rounded-2xl transition-all hover:scale-[1.02] active:scale-[0.98]"
          style={{
            background: "rgba(239,68,68,0.08)",
            border: "1px solid rgba(239,68,68,0.2)",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(239,68,68,0.14)")}
          onMouseLeave={(e) => (e.currentTarget.style.background = "rgba(239,68,68,0.08)")}
        >
          <span className="text-xl">😓</span>
          <span className="text-sm font-semibold" style={{ color: "#f87171" }}>Hard</span>
          <span className="text-[10px]" style={{ color: "var(--text-muted)" }}>Review soon</span>
        </button>

        {/* Medium */}
        <button
          onClick={() => handleAnswer("medium")}
          className="flex flex-col items-center gap-1.5 p-4 rounded-2xl transition-all hover:scale-[1.02] active:scale-[0.98]"
          style={{
            background: "rgba(232,146,42,0.08)",
            border: "1px solid rgba(232,146,42,0.25)",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(232,146,42,0.14)")}
          onMouseLeave={(e) => (e.currentTarget.style.background = "rgba(232,146,42,0.08)")}
        >
          <span className="text-xl">🤔</span>
          <span className="text-sm font-semibold" style={{ color: "var(--amber)" }}>Medium</span>
          <span className="text-[10px]" style={{ color: "var(--text-muted)" }}>Review in 3d</span>
        </button>

        {/* Easy */}
        <button
          onClick={() => handleAnswer("easy")}
          className="flex flex-col items-center gap-1.5 p-4 rounded-2xl transition-all hover:scale-[1.02] active:scale-[0.98]"
          style={{
            background: "rgba(16,185,129,0.08)",
            border: "1px solid rgba(16,185,129,0.2)",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(16,185,129,0.14)")}
          onMouseLeave={(e) => (e.currentTarget.style.background = "rgba(16,185,129,0.08)")}
        >
          <span className="text-xl">😎</span>
          <span className="text-sm font-semibold" style={{ color: "var(--emerald)" }}>Easy</span>
          <span className="text-[10px]" style={{ color: "var(--text-muted)" }}>Review in 7d</span>
        </button>
      </div>

      {/* Flip button (when not yet flipped) */}
      {!isFlipped && (
        <Button
          variant="primary"
          size="lg"
          onClick={handleFlip}
          leftIcon={<Eye size={16} />}
        >
          Reveal Answer
        </Button>
      )}
    </div>
  );
}

// ── Session complete screen ────────────────────────────────────
interface SessionCompleteProps {
  easyCount: number;
  mediumCount: number;
  hardCount: number;
  totalItems: number;
  onRestart: () => void;
}

export function SessionComplete({
  easyCount,
  mediumCount,
  hardCount,
  totalItems,
  onRestart,
}: SessionCompleteProps) {
  return (
    <div className="flex flex-col items-center gap-8 py-12 text-center animate-slide-up">
      {/* Celebration icon */}
      <div
        className="w-24 h-24 rounded-3xl flex items-center justify-center text-5xl animate-float"
        style={{
          background: "rgba(232,146,42,0.1)",
          border: "1px solid rgba(232,146,42,0.2)",
          boxShadow: "0 0 40px rgba(232,146,42,0.15)",
        }}
      >
        🎉
      </div>

      <div>
        <h2
          className="text-display text-4xl font-medium mb-2"
          style={{ color: "var(--text-primary)" }}
        >
          Session Complete!
        </h2>
        <p style={{ color: "var(--text-muted)" }}>
          You reviewed {totalItems} items
        </p>
      </div>

      {/* Score breakdown */}
      <div className="grid grid-cols-3 gap-4 w-full max-w-sm">
        {[
          { label: "Easy", count: easyCount, color: "var(--emerald)", emoji: "😎" },
          { label: "Medium", count: mediumCount, color: "var(--amber)", emoji: "🤔" },
          { label: "Hard", count: hardCount, color: "#f87171", emoji: "😓" },
        ].map((item) => (
          <div
            key={item.label}
            className="flex flex-col items-center gap-1 p-4 rounded-2xl"
            style={{
              background: "rgba(255,255,255,0.03)",
              border: "1px solid rgba(255,255,255,0.06)",
            }}
          >
            <span className="text-2xl">{item.emoji}</span>
            <span
              className="text-display text-2xl font-medium"
              style={{ color: item.color }}
            >
              {item.count}
            </span>
            <span className="text-xs" style={{ color: "var(--text-muted)" }}>
              {item.label}
            </span>
          </div>
        ))}
      </div>

      <Button
        variant="outline"
        size="lg"
        onClick={onRestart}
        leftIcon={<RotateCcw size={16} />}
      >
        Review Again
      </Button>
    </div>
  );
}
