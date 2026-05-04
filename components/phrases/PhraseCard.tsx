// ─────────────────────────────────────────────────────────────
//  components/phrases/PhraseCard.tsx
//  Card for displaying a phrase/expression
// ─────────────────────────────────────────────────────────────

import { DifficultyBadge, StatusBadge, TagPill, Badge } from "@/components/ui/Badge";
import type { Phrase } from "@/lib/types";

const categoryColors: Record<string, string> = {
  idiom: "amber",
  "phrasal-verb": "violet",
  expression: "emerald",
  collocation: "default",
  proverb: "default",
  slang: "red",
};

const categoryLabels: Record<string, string> = {
  idiom: "Idiom",
  "phrasal-verb": "Phrasal Verb",
  expression: "Expression",
  collocation: "Collocation",
  proverb: "Proverb",
  slang: "Slang",
};

interface PhraseCardProps {
  phrase: Phrase;
  index?: number;
}

export function PhraseCard({ phrase, index = 0 }: PhraseCardProps) {
  return (
    <div
      className="card p-5 flex flex-col gap-3 animate-slide-up"
      style={{ animationDelay: `${index * 0.05}s` }}
    >
      {/* Top row */}
      <div className="flex items-start justify-between gap-3">
        <h3
          className="text-base font-semibold leading-snug"
          style={{ color: "var(--text-primary)" }}
        >
          {phrase.phrase}
        </h3>
        <Badge variant={categoryColors[phrase.category] as "amber" | "violet" | "emerald" | "red" | "default"}>
          {categoryLabels[phrase.category]}
        </Badge>
      </div>

      {/* Meaning */}
      <p className="text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
        {phrase.meaning}
      </p>

      {/* Context badge */}
      {phrase.context && (
        <div
          className="flex items-start gap-2 p-3 rounded-xl"
          style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.05)" }}
        >
          <span className="text-[10px] font-semibold uppercase tracking-wider shrink-0 mt-0.5" style={{ color: "var(--amber)" }}>
            Context
          </span>
          <p className="text-xs leading-relaxed" style={{ color: "var(--text-muted)" }}>
            {phrase.context}
          </p>
        </div>
      )}

      {/* Example sentence */}
      {phrase.exampleSentence && (
        <p
          className="text-xs italic leading-relaxed pl-3 line-clamp-2"
          style={{
            color: "var(--text-muted)",
            borderLeft: "2px solid rgba(255,255,255,0.08)",
          }}
        >
          "{phrase.exampleSentence}"
        </p>
      )}

      {/* Footer */}
      <div className="flex items-center justify-between pt-1 mt-auto">
        <div className="flex items-center gap-2">
          <StatusBadge status={phrase.reviewStatus} />
          <DifficultyBadge level={phrase.difficulty} />
        </div>
        <div className="flex gap-1.5">
          {phrase.tags.slice(0, 2).map((t) => (
            <TagPill key={t} tag={t} />
          ))}
        </div>
      </div>
    </div>
  );
}
