// ─────────────────────────────────────────────────────────────
//  lib/utils.ts
//  Shared utility functions
// ─────────────────────────────────────────────────────────────

import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";
import type { DifficultyLevel, ReviewStatus } from "./types";

// ── Class name helper (clsx + tailwind-merge) ─────────────────
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// ── Difficulty color mapping ───────────────────────────────────
export function getDifficultyColor(level: DifficultyLevel): string {
  const map: Record<DifficultyLevel, string> = {
    easy: "text-emerald bg-emerald-muted border-emerald/20",
    medium: "text-amber bg-amber-muted border-amber/20",
    hard: "text-red-400 bg-red-400/10 border-red-400/20",
  };
  return map[level];
}

// ── Review status color mapping ───────────────────────────────
export function getStatusColor(status: ReviewStatus): string {
  const map: Record<ReviewStatus, string> = {
    new: "text-violet bg-violet-muted border-violet/20",
    learning: "text-amber bg-amber-muted border-amber/20",
    review: "text-blue-400 bg-blue-400/10 border-blue-400/20",
    mastered: "text-emerald bg-emerald-muted border-emerald/20",
  };
  return map[status];
}

// ── Date formatting ───────────────────────────────────────────
export function formatDate(isoString: string): string {
  return new Date(isoString).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export function formatRelativeDate(isoString: string): string {
  const date = new Date(isoString);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

  if (diffDays === 0) return "Today";
  if (diffDays === 1) return "Yesterday";
  if (diffDays < 7) return `${diffDays} days ago`;
  if (diffDays < 30) return `${Math.floor(diffDays / 7)} weeks ago`;
  return formatDate(isoString);
}

// ── Generate a simple ID ──────────────────────────────────────
export function generateId(prefix: string): string {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

// ── Calculate mastery percentage ─────────────────────────────
export function masteryPercent(mastered: number, total: number): number {
  if (total === 0) return 0;
  return Math.round((mastered / total) * 100);
}

// ── Minutes to hours and minutes display ─────────────────────
export function formatDuration(minutes: number): string {
  if (minutes < 60) return `${minutes}m`;
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return m > 0 ? `${h}h ${m}m` : `${h}h`;
}
