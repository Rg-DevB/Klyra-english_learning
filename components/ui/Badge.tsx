// ─────────────────────────────────────────────────────────────
//  components/ui/Badge.tsx
//  Small label badges for status, difficulty, tags, categories
// ─────────────────────────────────────────────────────────────

import { cn, getDifficultyColor, getStatusColor } from "@/lib/utils";
import type { DifficultyLevel, ReviewStatus } from "@/lib/types";

// ── Generic Badge ──────────────────────────────────────────────
interface BadgeProps {
  children: React.ReactNode;
  className?: string;
  variant?: "default" | "amber" | "violet" | "emerald" | "red";
}

export function Badge({ children, className, variant = "default" }: BadgeProps) {
  const variants: Record<string, string> = {
    default: "bg-white/6 text-[var(--text-secondary)] border-white/8",
    amber: "bg-[var(--amber-muted)] text-[var(--amber)] border-[rgba(232,146,42,0.2)]",
    violet: "bg-[var(--violet-muted)] text-[var(--violet)] border-[rgba(139,124,246,0.2)]",
    emerald: "bg-[var(--emerald-muted)] text-[var(--emerald)] border-[rgba(16,185,129,0.2)]",
    red: "bg-red-400/10 text-red-400 border-red-400/20",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 px-2 py-0.5 rounded-md",
        "text-[10px] font-semibold uppercase tracking-wide",
        "border",
        variants[variant],
        className
      )}
    >
      {children}
    </span>
  );
}

// ── Difficulty Badge ───────────────────────────────────────────
export function DifficultyBadge({ level }: { level: DifficultyLevel }) {
  const labels: Record<DifficultyLevel, string> = {
    easy: "Easy",
    medium: "Medium",
    hard: "Hard",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center px-2 py-0.5 rounded-md",
        "text-[10px] font-semibold uppercase tracking-wide border",
        getDifficultyColor(level)
      )}
    >
      {labels[level]}
    </span>
  );
}

// ── Review Status Badge ────────────────────────────────────────
export function StatusBadge({ status }: { status: ReviewStatus }) {
  const labels: Record<ReviewStatus, string> = {
    new: "New",
    learning: "Learning",
    review: "Review",
    mastered: "Mastered",
  };

  const icons: Record<ReviewStatus, string> = {
    new: "◆",
    learning: "◐",
    review: "◑",
    mastered: "●",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 px-2 py-0.5 rounded-md",
        "text-[10px] font-semibold uppercase tracking-wide border",
        getStatusColor(status)
      )}
    >
      <span className="text-[8px]">{icons[status]}</span>
      {labels[status]}
    </span>
  );
}

// ── Tag Pill ───────────────────────────────────────────────────
interface TagPillProps {
  tag: string;
  onClick?: () => void;
  isActive?: boolean;
  className?: string;
}

export function TagPill({ tag, onClick, isActive, className }: TagPillProps) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "tag-pill cursor-default",
        onClick && "cursor-pointer hover:border-[rgba(232,146,42,0.3)] hover:text-[var(--amber)]",
        isActive && "bg-[var(--amber-muted)] border-[rgba(232,146,42,0.25)] text-[var(--amber)]",
        "transition-all duration-150",
        className
      )}
    >
      {tag}
    </button>
  );
}
