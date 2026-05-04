// ─────────────────────────────────────────────────────────────
//  components/vocabulary/WordCard.tsx
//  Card displayed in the vocabulary grid/list view
// ─────────────────────────────────────────────────────────────

import Link from "next/link";
import { Volume2, ArrowRight } from "lucide-react";
import { DifficultyBadge, StatusBadge, TagPill } from "@/components/ui/Badge";
import type { Word } from "@/lib/types";

interface WordCardProps {
  word: Word;
  style?: "grid" | "list";
  index?: number;
}

export function WordCard({ word, style = "grid", index = 0 }: WordCardProps) {
  if (style === "list") {
    return (
      <Link
        href={`/vocabulary/${word.id}`}
        className="flex items-center gap-4 px-5 py-4 transition-all hover:bg-white/[0.025] group animate-slide-up"
        style={{
          borderBottom: "1px solid rgba(255,255,255,0.04)",
          animationDelay: `${index * 0.04}s`,
        }}
      >
        {/* Word + meaning */}
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <span
              className="text-sm font-semibold group-hover:text-[var(--amber)] transition-colors"
              style={{ color: "var(--text-primary)" }}
            >
              {word.word}
            </span>
            {word.pronunciation && (
              <span
                className="text-mono text-[11px]"
                style={{ color: "var(--text-muted)" }}
              >
                {word.pronunciation}
              </span>
            )}
          </div>
          <p
            className="text-xs mt-0.5 truncate"
            style={{ color: "var(--text-muted)" }}
          >
            {word.meaning}
          </p>
        </div>

        {/* Tags (hidden on small) */}
        <div className="hidden md:flex items-center gap-1.5 shrink-0">
          {word.tags.slice(0, 2).map((t) => (
            <TagPill key={t} tag={t} />
          ))}
        </div>

        {/* Badges */}
        <div className="flex items-center gap-2 shrink-0">
          <StatusBadge status={word.reviewStatus} />
          <DifficultyBadge level={word.difficulty} />
        </div>

        <ArrowRight
          size={14}
          className="shrink-0 opacity-0 group-hover:opacity-100 transition-opacity"
          style={{ color: "var(--text-muted)" }}
        />
      </Link>
    );
  }

  // Grid card
  return (
    <Link
      href={`/vocabulary/${word.id}`}
      className="card p-5 flex flex-col gap-3 cursor-pointer animate-slide-up group"
      style={{ animationDelay: `${index * 0.05}s` }}
    >
      {/* Top row */}
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <h3
            className="text-base font-semibold group-hover:text-[var(--amber)] transition-colors truncate"
            style={{ color: "var(--text-primary)" }}
          >
            {word.word}
          </h3>
          {word.pronunciation && (
            <p
              className="text-mono text-[11px] mt-0.5"
              style={{ color: "var(--text-muted)" }}
            >
              {word.pronunciation}
            </p>
          )}
        </div>
        <DifficultyBadge level={word.difficulty} />
      </div>

      {/* Meaning */}
      <p
        className="text-sm leading-relaxed line-clamp-2"
        style={{ color: "var(--text-secondary)" }}
      >
        {word.meaning}
      </p>

      {/* Example sentence */}
      {word.exampleSentence && (
        <p
          className="text-xs italic leading-relaxed line-clamp-2 pl-3"
          style={{
            color: "var(--text-muted)",
            borderLeft: "2px solid rgba(255,255,255,0.08)",
          }}
        >
          "{word.exampleSentence}"
        </p>
      )}

      {/* Footer */}
      <div className="flex items-center justify-between mt-auto pt-1">
        <StatusBadge status={word.reviewStatus} />
        <div className="flex items-center gap-1.5">
          {word.tags.slice(0, 2).map((t) => (
            <TagPill key={t} tag={t} />
          ))}
          {word.tags.length > 2 && (
            <span className="tag-pill">+{word.tags.length - 2}</span>
          )}
        </div>
      </div>
    </Link>
  );
}
