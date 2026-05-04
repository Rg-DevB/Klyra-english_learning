// ─────────────────────────────────────────────────────────────
//  components/dashboard/StatCard.tsx
//  Individual stat card with icon, number, label, and progress
// ─────────────────────────────────────────────────────────────

import { cn } from "@/lib/utils";

interface StatCardProps {
  label: string;
  value: number | string;
  subtitle?: string;
  icon: React.ReactNode;
  progress?: number; // 0–100
  trend?: { value: number; label: string }; // e.g. +3 today
  accentColor?: "amber" | "violet" | "emerald" | "red";
  delay?: number; // animation stagger delay index
}

const accentMap = {
  amber: {
    iconBg: "rgba(232,146,42,0.12)",
    iconColor: "var(--amber)",
    progressColor: "linear-gradient(90deg, var(--amber) 0%, var(--amber-light) 100%)",
    border: "rgba(232,146,42,0.12)",
  },
  violet: {
    iconBg: "rgba(139,124,246,0.12)",
    iconColor: "var(--violet)",
    progressColor: "linear-gradient(90deg, var(--violet) 0%, var(--violet-light) 100%)",
    border: "rgba(139,124,246,0.12)",
  },
  emerald: {
    iconBg: "rgba(16,185,129,0.12)",
    iconColor: "var(--emerald)",
    progressColor: "linear-gradient(90deg, var(--emerald) 0%, var(--emerald-light) 100%)",
    border: "rgba(16,185,129,0.12)",
  },
  red: {
    iconBg: "rgba(239,68,68,0.12)",
    iconColor: "#f87171",
    progressColor: "linear-gradient(90deg, #ef4444 0%, #f87171 100%)",
    border: "rgba(239,68,68,0.12)",
  },
};

export function StatCard({
  label,
  value,
  subtitle,
  icon,
  progress,
  trend,
  accentColor = "amber",
  delay = 0,
}: StatCardProps) {
  const accent = accentMap[accentColor];

  return (
    <div
      className={cn(
        "card p-5 animate-slide-up",
        `stagger-${Math.min(delay + 1, 6)}`
      )}
    >
      {/* Top row: label + icon */}
      <div className="flex items-start justify-between mb-3">
        <p
          className="text-xs font-semibold uppercase tracking-wider"
          style={{ color: "var(--text-muted)" }}
        >
          {label}
        </p>
        <div
          className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
          style={{
            background: accent.iconBg,
            border: `1px solid ${accent.border}`,
          }}
        >
          <span style={{ color: accent.iconColor }}>{icon}</span>
        </div>
      </div>

      {/* Value */}
      <div className="flex items-end gap-3 mb-1">
        <span
          className="text-display text-3xl font-medium leading-none"
          style={{ color: "var(--text-primary)" }}
        >
          {value}
        </span>
        {trend && (
          <span
            className="text-xs font-medium pb-0.5"
            style={{ color: trend.value >= 0 ? "var(--emerald)" : "#f87171" }}
          >
            {trend.value >= 0 ? "+" : ""}
            {trend.value} {trend.label}
          </span>
        )}
      </div>

      {/* Subtitle */}
      {subtitle && (
        <p className="text-xs mb-3" style={{ color: "var(--text-muted)" }}>
          {subtitle}
        </p>
      )}

      {/* Progress bar */}
      {progress !== undefined && (
        <div className="mt-3">
          <div
            className="h-1.5 rounded-full overflow-hidden"
            style={{ background: "rgba(255,255,255,0.06)" }}
          >
            <div
              className="h-full rounded-full transition-all duration-1000"
              style={{
                width: `${Math.min(progress, 100)}%`,
                background: accent.progressColor,
              }}
            />
          </div>
          <p
            className="text-[10px] mt-1.5 text-right"
            style={{ color: "var(--text-muted)" }}
          >
            {Math.round(progress)}% complete
          </p>
        </div>
      )}
    </div>
  );
}
