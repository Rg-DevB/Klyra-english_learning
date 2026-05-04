// ─────────────────────────────────────────────────────────────
//  components/ui/Skeleton.tsx
//  Shimmer skeleton loaders for all content types
// ─────────────────────────────────────────────────────────────

import { cn } from "@/lib/utils";

// ── Base skeleton block ────────────────────────────────────────
interface SkeletonProps {
  className?: string;
  width?: string;
  height?: string;
}

export function Skeleton({ className, width, height }: SkeletonProps) {
  return (
    <div
      className={cn("shimmer rounded-lg", className)}
      style={{ width, height: height ?? "1rem" }}
    />
  );
}

// ── Word card skeleton ─────────────────────────────────────────
export function WordCardSkeleton() {
  return (
    <div className="card p-5 space-y-3">
      <div className="flex items-start justify-between">
        <Skeleton className="w-32 h-6 rounded-lg" />
        <Skeleton className="w-14 h-5 rounded-md" />
      </div>
      <Skeleton className="w-full h-4" />
      <Skeleton className="w-3/4 h-4" />
      <div className="flex gap-2 pt-1">
        <Skeleton className="w-16 h-5 rounded-full" />
        <Skeleton className="w-20 h-5 rounded-full" />
      </div>
    </div>
  );
}

// ── Stat card skeleton ────────────────────────────────────────
export function StatCardSkeleton() {
  return (
    <div className="card p-5 space-y-3">
      <div className="flex items-center justify-between">
        <Skeleton className="w-24 h-3" />
        <Skeleton className="w-8 h-8 rounded-lg" />
      </div>
      <Skeleton className="w-16 h-8" />
      <Skeleton className="w-full h-2 rounded-full" />
    </div>
  );
}

// ── Table row skeleton ────────────────────────────────────────
export function TableRowSkeleton() {
  return (
    <div className="flex items-center gap-4 px-5 py-3.5"
      style={{ borderBottom: "1px solid rgba(255,255,255,0.04)" }}>
      <Skeleton className="w-28 h-4" />
      <Skeleton className="flex-1 h-4" />
      <Skeleton className="w-16 h-5 rounded-md" />
      <Skeleton className="w-14 h-5 rounded-md" />
    </div>
  );
}

// ── Page skeleton (3 stat cards + list) ──────────────────────
export function PageSkeleton() {
  return (
    <div className="px-8 py-8 max-w-6xl mx-auto animate-fade-in">
      {/* Header */}
      <div className="mb-8 space-y-2">
        <Skeleton className="w-48 h-10 rounded-xl" />
        <Skeleton className="w-64 h-4" />
      </div>
      {/* Stats row */}
      <div className="grid grid-cols-3 gap-4 mb-8">
        {[0, 1, 2].map((i) => (
          <StatCardSkeleton key={i} />
        ))}
      </div>
      {/* Content list */}
      <div className="card overflow-hidden">
        {[0, 1, 2, 3, 4].map((i) => (
          <TableRowSkeleton key={i} />
        ))}
      </div>
    </div>
  );
}
