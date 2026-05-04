// ─────────────────────────────────────────────────────────────
//  components/ui/EmptyState.tsx
//  Empty state with SVG illustrations and call-to-action
// ─────────────────────────────────────────────────────────────

import { Button } from "./Button";

type EmptyStateType = "vocabulary" | "phrases" | "grammar" | "review" | "search";

interface EmptyStateProps {
  type: EmptyStateType;
  title?: string;
  message?: string;
  actionLabel?: string;
  onAction?: () => void;
}

// SVG illustrations for each type
const illustrations: Record<EmptyStateType, React.ReactNode> = {
  vocabulary: (
    <svg width="120" height="100" viewBox="0 0 120 100" fill="none" className="animate-float">
      <rect x="15" y="20" width="70" height="60" rx="8" fill="rgba(139,124,246,0.12)" stroke="rgba(139,124,246,0.3)" strokeWidth="1.5"/>
      <rect x="25" y="35" width="50" height="4" rx="2" fill="rgba(139,124,246,0.4)"/>
      <rect x="25" y="47" width="40" height="3" rx="1.5" fill="rgba(139,124,246,0.25)"/>
      <rect x="25" y="57" width="45" height="3" rx="1.5" fill="rgba(139,124,246,0.25)"/>
      <rect x="25" y="67" width="30" height="3" rx="1.5" fill="rgba(139,124,246,0.15)"/>
      <circle cx="88" cy="28" r="18" fill="rgba(232,146,42,0.12)" stroke="rgba(232,146,42,0.3)" strokeWidth="1.5"/>
      <path d="M82 28h12M88 22v12" stroke="rgba(232,146,42,0.7)" strokeWidth="2" strokeLinecap="round"/>
      <circle cx="22" cy="22" r="6" fill="rgba(16,185,129,0.15)" stroke="rgba(16,185,129,0.3)" strokeWidth="1.5"/>
      <path d="M19 22l2 2 4-4" stroke="rgba(16,185,129,0.7)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  phrases: (
    <svg width="120" height="100" viewBox="0 0 120 100" fill="none" className="animate-float">
      <rect x="10" y="15" width="75" height="40" rx="10" fill="rgba(232,146,42,0.1)" stroke="rgba(232,146,42,0.25)" strokeWidth="1.5"/>
      <rect x="20" y="28" width="55" height="3.5" rx="1.75" fill="rgba(232,146,42,0.35)"/>
      <rect x="20" y="38" width="42" height="3" rx="1.5" fill="rgba(232,146,42,0.2)"/>
      <path d="M22 55l-5 10h10l-5-10z" fill="rgba(232,146,42,0.25)" stroke="rgba(232,146,42,0.3)" strokeWidth="1"/>
      <rect x="35" y="48" width="70" height="35" rx="10" fill="rgba(139,124,246,0.1)" stroke="rgba(139,124,246,0.25)" strokeWidth="1.5"/>
      <rect x="45" y="60" width="50" height="3.5" rx="1.75" fill="rgba(139,124,246,0.35)"/>
      <rect x="45" y="70" width="38" height="3" rx="1.5" fill="rgba(139,124,246,0.2)"/>
      <path d="M98 83l5 8H93l5-8z" fill="rgba(139,124,246,0.25)" stroke="rgba(139,124,246,0.3)" strokeWidth="1"/>
    </svg>
  ),
  grammar: (
    <svg width="120" height="100" viewBox="0 0 120 100" fill="none" className="animate-float">
      <rect x="20" y="10" width="80" height="80" rx="10" fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.1)" strokeWidth="1.5"/>
      <rect x="32" y="25" width="56" height="5" rx="2.5" fill="rgba(232,146,42,0.5)"/>
      <rect x="32" y="38" width="56" height="3" rx="1.5" fill="rgba(255,255,255,0.12)"/>
      <rect x="32" y="47" width="45" height="3" rx="1.5" fill="rgba(255,255,255,0.08)"/>
      <rect x="32" y="56" width="50" height="3" rx="1.5" fill="rgba(255,255,255,0.08)"/>
      <rect x="32" y="65" width="40" height="3" rx="1.5" fill="rgba(255,255,255,0.05)"/>
      <circle cx="96" cy="72" r="14" fill="rgba(16,185,129,0.12)" stroke="rgba(16,185,129,0.3)" strokeWidth="1.5"/>
      <path d="M90 72l3 3 7-7" stroke="rgba(16,185,129,0.7)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  review: (
    <svg width="120" height="100" viewBox="0 0 120 100" fill="none" className="animate-float">
      <rect x="20" y="15" width="80" height="55" rx="12" fill="rgba(232,146,42,0.08)" stroke="rgba(232,146,42,0.25)" strokeWidth="1.5"/>
      <rect x="35" y="30" width="50" height="5" rx="2.5" fill="rgba(232,146,42,0.4)"/>
      <rect x="40" y="43" width="40" height="3.5" rx="1.75" fill="rgba(255,255,255,0.1)"/>
      <rect x="43" y="52" width="34" height="3" rx="1.5" fill="rgba(255,255,255,0.06)"/>
      <rect x="25" y="80" width="20" height="7" rx="3.5" fill="rgba(16,185,129,0.2)" stroke="rgba(16,185,129,0.4)" strokeWidth="1"/>
      <rect x="50" y="80" width="20" height="7" rx="3.5" fill="rgba(232,146,42,0.2)" stroke="rgba(232,146,42,0.4)" strokeWidth="1"/>
      <rect x="75" y="80" width="20" height="7" rx="3.5" fill="rgba(239,68,68,0.15)" stroke="rgba(239,68,68,0.35)" strokeWidth="1"/>
    </svg>
  ),
  search: (
    <svg width="120" height="100" viewBox="0 0 120 100" fill="none" className="animate-float">
      <circle cx="52" cy="44" r="26" fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.12)" strokeWidth="2"/>
      <circle cx="52" cy="44" r="16" fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.08)" strokeWidth="1.5"/>
      <rect x="50" y="36" width="4" height="16" rx="2" fill="rgba(255,255,255,0.12)"/>
      <rect x="44" y="42" width="16" height="4" rx="2" fill="rgba(255,255,255,0.08)"/>
      <path d="M70 64l18 20" stroke="rgba(255,255,255,0.2)" strokeWidth="5" strokeLinecap="round"/>
    </svg>
  ),
};

const defaults: Record<EmptyStateType, { title: string; message: string }> = {
  vocabulary: {
    title: "No words yet",
    message: "Start building your vocabulary by adding your first word.",
  },
  phrases: {
    title: "No phrases yet",
    message: "Capture useful phrases and expressions you encounter daily.",
  },
  grammar: {
    title: "No grammar rules yet",
    message: "Save grammar patterns and rules to reference anytime.",
  },
  review: {
    title: "Nothing to review",
    message: "All caught up! Add more words and phrases to grow your review queue.",
  },
  search: {
    title: "No results found",
    message: "Try adjusting your search or filters.",
  },
};

export function EmptyState({
  type,
  title,
  message,
  actionLabel,
  onAction,
}: EmptyStateProps) {
  const d = defaults[type];
  return (
    <div className="flex flex-col items-center justify-center py-20 px-6 text-center animate-fade-in">
      <div className="mb-6 opacity-80">{illustrations[type]}</div>
      <h3
        className="text-lg font-semibold mb-2"
        style={{ color: "var(--text-primary)" }}
      >
        {title ?? d.title}
      </h3>
      <p
        className="text-sm max-w-xs mb-6 leading-relaxed"
        style={{ color: "var(--text-muted)" }}
      >
        {message ?? d.message}
      </p>
      {actionLabel && onAction && (
        <Button variant="primary" size="md" onClick={onAction}>
          {actionLabel}
        </Button>
      )}
    </div>
  );
}
