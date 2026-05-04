"use client";
// ─────────────────────────────────────────────────────────────
//  components/grammar/GrammarCard.tsx
//  Card for displaying a grammar rule with examples
// ─────────────────────────────────────────────────────────────

import { useState } from "react";
import { Bookmark, BookmarkCheck, ChevronDown, ChevronUp, CheckCircle, XCircle } from "lucide-react";
import { DifficultyBadge, Badge } from "@/components/ui/Badge";
import type { GrammarRule } from "@/lib/types";

const categoryColors: Record<string, "amber" | "violet" | "emerald" | "red" | "default"> = {
  tense: "amber",
  structure: "violet",
  punctuation: "default",
  preposition: "emerald",
  article: "emerald",
  conjunction: "default",
  other: "default",
};

interface GrammarCardProps {
  rule: GrammarRule;
  index?: number;
}

// Simple markdown-lite renderer (bold + em + code support)
function renderExplanation(text: string) {
  // Split by newlines and render each paragraph
  return text.split("\n").map((line, i) => {
    if (!line.trim()) return <br key={i} />;

    // Convert **bold**, *em*, `code`
    const parts = line.split(/(\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`)/g);
    const rendered = parts.map((part, j) => {
      if (part.startsWith("**") && part.endsWith("**")) {
        return <strong key={j} style={{ color: "var(--text-primary)", fontWeight: 600 }}>{part.slice(2, -2)}</strong>;
      }
      if (part.startsWith("*") && part.endsWith("*") && !part.startsWith("**")) {
        return <em key={j} style={{ color: "var(--amber-light)" }}>{part.slice(1, -1)}</em>;
      }
      if (part.startsWith("`") && part.endsWith("`")) {
        return (
          <code key={j} style={{
            fontFamily: "var(--font-mono)",
            fontSize: "0.85em",
            background: "rgba(255,255,255,0.06)",
            padding: "1px 5px",
            borderRadius: 4,
            color: "var(--violet-light)",
          }}>
            {part.slice(1, -1)}
          </code>
        );
      }
      return part;
    });

    return (
      <p key={i} className="text-sm leading-relaxed mb-1" style={{ color: "var(--text-secondary)" }}>
        {rendered}
      </p>
    );
  });
}

export function GrammarCard({ rule, index = 0 }: GrammarCardProps) {
  const [expanded, setExpanded] = useState(false);
  const [bookmarked, setBookmarked] = useState(rule.isBookmarked);

  return (
    <div
      className="card overflow-hidden animate-slide-up"
      style={{ animationDelay: `${index * 0.05}s` }}
    >
      {/* Header */}
      <div
        className="flex items-start justify-between gap-4 p-5 cursor-pointer hover:bg-white/[0.02] transition-colors"
        onClick={() => setExpanded((e) => !e)}
      >
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap mb-1">
            <Badge variant={categoryColors[rule.category]}>
              {rule.category}
            </Badge>
            <DifficultyBadge level={rule.difficulty} />
          </div>
          <h3
            className="text-base font-semibold mt-1"
            style={{ color: "var(--text-primary)" }}
          >
            {rule.title}
          </h3>
          <p className="text-sm mt-0.5" style={{ color: "var(--text-muted)" }}>
            {rule.summary}
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0 mt-0.5">
          {/* Bookmark button */}
          <button
            onClick={(e) => { e.stopPropagation(); setBookmarked((b) => !b); }}
            className="p-1.5 rounded-lg transition-all hover:bg-white/8"
            style={{ color: bookmarked ? "var(--amber)" : "var(--text-muted)" }}
          >
            {bookmarked ? <BookmarkCheck size={16} /> : <Bookmark size={16} />}
          </button>
          {/* Expand toggle */}
          <button
            className="p-1.5 rounded-lg transition-all hover:bg-white/8"
            style={{ color: "var(--text-muted)" }}
          >
            {expanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
          </button>
        </div>
      </div>

      {/* Expanded content */}
      {expanded && (
        <div style={{ borderTop: "1px solid rgba(255,255,255,0.05)" }}>
          {/* Explanation */}
          <div className="px-5 py-4 space-y-1">
            {renderExplanation(rule.explanation)}
          </div>

          {/* Examples */}
          {rule.examples.length > 0 && (
            <div
              className="px-5 py-4 space-y-3"
              style={{ borderTop: "1px solid rgba(255,255,255,0.04)" }}
            >
              <p
                className="text-[10px] font-semibold uppercase tracking-wider mb-2"
                style={{ color: "var(--text-muted)" }}
              >
                Examples
              </p>
              {rule.examples.map((ex, i) => (
                <div key={i} className="space-y-1.5">
                  {/* Correct */}
                  <div className="flex items-start gap-2">
                    <CheckCircle
                      size={14}
                      className="shrink-0 mt-0.5"
                      style={{ color: "var(--emerald)" }}
                    />
                    <p className="text-sm" style={{ color: "var(--text-secondary)" }}>
                      {ex.correct}
                    </p>
                  </div>
                  {/* Incorrect */}
                  {ex.incorrect && (
                    <div className="flex items-start gap-2">
                      <XCircle
                        size={14}
                        className="shrink-0 mt-0.5"
                        style={{ color: "#f87171" }}
                      />
                      <p className="text-sm line-through" style={{ color: "var(--text-muted)" }}>
                        {ex.incorrect}
                      </p>
                    </div>
                  )}
                  {/* Explanation */}
                  {ex.explanation && (
                    <p
                      className="text-xs ml-5 pl-2 italic"
                      style={{
                        color: "var(--text-muted)",
                        borderLeft: "2px solid rgba(255,255,255,0.06)",
                      }}
                    >
                      {ex.explanation}
                    </p>
                  )}
                </div>
              ))}
            </div>
          )}

          {/* Tags */}
          {rule.tags.length > 0 && (
            <div
              className="px-5 py-3 flex gap-2 flex-wrap"
              style={{ borderTop: "1px solid rgba(255,255,255,0.04)" }}
            >
              {rule.tags.map((t) => (
                <span key={t} className="tag-pill">{t}</span>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
