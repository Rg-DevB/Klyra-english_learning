// ─────────────────────────────────────────────────────────────
//  components/dashboard/RecentWords.tsx
//  Recent words list for the dashboard
// ─────────────────────────────────────────────────────────────

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { DifficultyBadge, StatusBadge } from "@/components/ui/Badge";
import { formatRelativeDate } from "@/lib/utils";
import type { Word } from "@/lib/types";

interface RecentWordsProps {
  words: Word[];
}

export function RecentWords({ words }: RecentWordsProps) {
  const recent = words.slice(0, 5);

  return (
    <div className="card overflow-hidden animate-slide-up stagger-4">
      {/* Header */}
      <div
        className="flex items-center justify-between px-5 py-4"
        style={{ borderBottom: "1px solid rgba(255,255,255,0.05)" }}
      >
        <h3 className="text-sm font-semibold" style={{ color: "var(--text-primary)" }}>
          Recent Words
        </h3>
        <Link
          href="/vocabulary"
          className="flex items-center gap-1 text-xs font-medium transition-colors hover:text-[var(--amber)]"
          style={{ color: "var(--text-muted)" }}
        >
          View all
          <ArrowRight size={12} />
        </Link>
      </div>

      {/* Word list */}
      <div className="divide-y" style={{ borderColor: "rgba(255,255,255,0.04)" }}>
        {recent.map((word, i) => (
          <Link
            key={word.id}
            href={`/vocabulary/${word.id}`}
            className="flex items-center gap-4 px-5 py-3.5 transition-all hover:bg-white/[0.02] group"
            style={{ animationDelay: `${i * 0.05}s` }}
          >
            {/* Word */}
            <div className="min-w-0 flex-1">
              <p
                className="text-sm font-semibold truncate group-hover:text-[var(--amber)] transition-colors"
                style={{ color: "var(--text-primary)" }}
              >
                {word.word}
              </p>
              <p
                className="text-xs truncate mt-0.5"
                style={{ color: "var(--text-muted)" }}
              >
                {word.meaning}
              </p>
            </div>

            {/* Badges */}
            <div className="flex items-center gap-2 shrink-0">
              <StatusBadge status={word.reviewStatus} />
              <DifficultyBadge level={word.difficulty} />
            </div>

            {/* Date */}
            <span
              className="text-[10px] shrink-0 hidden sm:block"
              style={{ color: "var(--text-muted)" }}
            >
              {formatRelativeDate(word.createdAt)}
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
