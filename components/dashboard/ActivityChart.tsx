"use client";
// ─────────────────────────────────────────────────────────────
//  components/dashboard/ActivityChart.tsx
//  Weekly activity bar chart — pure CSS/SVG, no chart library
// ─────────────────────────────────────────────────────────────

import type { DailyStats } from "@/lib/types";

interface ActivityChartProps {
  data: DailyStats[];
}

const DAY_LABELS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

export function ActivityChart({ data }: ActivityChartProps) {
  const maxItems = Math.max(
    ...data.map((d) => d.wordsAdded + d.phrasesAdded + d.reviewsCompleted),
    1
  );

  const last7 = data.slice(-7);

  return (
    <div
      className="card p-5 animate-slide-up stagger-5"
      style={{ minHeight: 200 }}
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-5">
        <div>
          <h3
            className="text-sm font-semibold"
            style={{ color: "var(--text-primary)" }}
          >
            Weekly Activity
          </h3>
          <p className="text-xs mt-0.5" style={{ color: "var(--text-muted)" }}>
            Words · Phrases · Reviews
          </p>
        </div>
        {/* Legend */}
        <div className="flex items-center gap-4">
          {[
            { color: "var(--violet)", label: "Words" },
            { color: "var(--amber)", label: "Reviews" },
          ].map((l) => (
            <div key={l.label} className="flex items-center gap-1.5">
              <div
                className="w-2 h-2 rounded-full"
                style={{ background: l.color }}
              />
              <span className="text-[10px]" style={{ color: "var(--text-muted)" }}>
                {l.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Chart bars */}
      <div className="flex items-end justify-between gap-2" style={{ height: 100 }}>
        {last7.map((day, i) => {
          const total = day.wordsAdded + day.phrasesAdded + day.reviewsCompleted;
          const wordsPct = ((day.wordsAdded + day.phrasesAdded) / maxItems) * 100;
          const reviewsPct = (day.reviewsCompleted / maxItems) * 100;
          const isEmpty = total === 0;
          const label = DAY_LABELS[i] ?? "";

          return (
            <div key={day.date} className="flex-1 flex flex-col items-center gap-1">
              {/* Stacked bar */}
              <div
                className="w-full flex flex-col justify-end rounded-t-md overflow-hidden"
                style={{
                  height: 80,
                  background: "rgba(255,255,255,0.04)",
                  border: "1px solid rgba(255,255,255,0.04)",
                  borderRadius: "6px 6px 0 0",
                }}
              >
                {!isEmpty && (
                  <>
                    {/* Words segment */}
                    <div
                      style={{
                        height: `${wordsPct}%`,
                        background: "rgba(139,124,246,0.6)",
                        transition: `height 0.8s cubic-bezier(0.16,1,0.3,1) ${i * 0.06}s`,
                        minHeight: wordsPct > 0 ? 3 : 0,
                      }}
                    />
                    {/* Reviews segment */}
                    <div
                      style={{
                        height: `${reviewsPct}%`,
                        background: "rgba(232,146,42,0.5)",
                        transition: `height 0.8s cubic-bezier(0.16,1,0.3,1) ${i * 0.06}s`,
                        minHeight: reviewsPct > 0 ? 3 : 0,
                      }}
                    />
                  </>
                )}
              </div>

              {/* Day label */}
              <span
                className="text-[9px] font-medium uppercase tracking-wider"
                style={{
                  color: isEmpty ? "var(--text-muted)" : "var(--text-secondary)",
                  opacity: isEmpty ? 0.5 : 1,
                }}
              >
                {label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ── Streak calendar dots ──────────────────────────────────────
interface StreakCalendarProps {
  weeklyActivity: boolean[]; // 7 days
  currentStreak: number;
  longestStreak: number;
}

export function StreakCalendar({
  weeklyActivity,
  currentStreak,
  longestStreak,
}: StreakCalendarProps) {
  return (
    <div className="card p-5 animate-slide-up stagger-3">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-semibold" style={{ color: "var(--text-primary)" }}>
          This Week
        </h3>
        <div className="flex items-center gap-3">
          <div className="text-center">
            <p className="text-display text-xl font-medium" style={{ color: "var(--amber)" }}>
              {currentStreak}
            </p>
            <p className="text-[9px] uppercase tracking-wider" style={{ color: "var(--text-muted)" }}>
              Current
            </p>
          </div>
          <div
            className="w-px h-8"
            style={{ background: "var(--border)" }}
          />
          <div className="text-center">
            <p className="text-display text-xl font-medium" style={{ color: "var(--text-secondary)" }}>
              {longestStreak}
            </p>
            <p className="text-[9px] uppercase tracking-wider" style={{ color: "var(--text-muted)" }}>
              Best
            </p>
          </div>
        </div>
      </div>

      {/* Day dots */}
      <div className="flex items-center justify-between">
        {["M", "T", "W", "T", "F", "S", "S"].map((d, i) => (
          <div key={i} className="flex flex-col items-center gap-1.5">
            <div
              className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-semibold transition-all"
              style={
                weeklyActivity[i]
                  ? {
                      background: "var(--amber-muted)",
                      border: "1px solid rgba(232,146,42,0.3)",
                      color: "var(--amber)",
                      boxShadow: "0 0 8px rgba(232,146,42,0.15)",
                    }
                  : {
                      background: "rgba(255,255,255,0.04)",
                      border: "1px solid rgba(255,255,255,0.06)",
                      color: "var(--text-muted)",
                    }
              }
            >
              {weeklyActivity[i] ? "✓" : ""}
            </div>
            <span
              className="text-[9px] font-medium uppercase"
              style={{ color: "var(--text-muted)" }}
            >
              {d}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
