"use client";
// ─────────────────────────────────────────────────────────────
//  components/dashboard/QuickActions.tsx
//  Quick action cards to add word/phrase/grammar from dashboard
// ─────────────────────────────────────────────────────────────

import { useRouter } from "next/navigation";
import { Plus, BookOpen, MessageSquareQuote, GraduationCap, RefreshCw } from "lucide-react";

interface QuickAction {
  label: string;
  sublabel: string;
  icon: React.ElementType;
  href: string;
  color: { bg: string; border: string; icon: string; hover: string };
}

const actions: QuickAction[] = [
  {
    label: "Add Word",
    sublabel: "Vocabulary",
    icon: BookOpen,
    href: "/vocabulary?add=1",
    color: {
      bg: "rgba(139,124,246,0.08)",
      border: "rgba(139,124,246,0.2)",
      icon: "var(--violet)",
      hover: "rgba(139,124,246,0.14)",
    },
  },
  {
    label: "Add Phrase",
    sublabel: "Expressions",
    icon: MessageSquareQuote,
    href: "/phrases?add=1",
    color: {
      bg: "rgba(232,146,42,0.08)",
      border: "rgba(232,146,42,0.2)",
      icon: "var(--amber)",
      hover: "rgba(232,146,42,0.14)",
    },
  },
  {
    label: "Add Rule",
    sublabel: "Grammar",
    icon: GraduationCap,
    href: "/grammar?add=1",
    color: {
      bg: "rgba(16,185,129,0.08)",
      border: "rgba(16,185,129,0.2)",
      icon: "var(--emerald)",
      hover: "rgba(16,185,129,0.14)",
    },
  },
  {
    label: "Start Review",
    sublabel: "Flashcards",
    icon: RefreshCw,
    href: "/review",
    color: {
      bg: "rgba(248,113,113,0.08)",
      border: "rgba(248,113,113,0.2)",
      icon: "#f87171",
      hover: "rgba(248,113,113,0.14)",
    },
  },
];

export function QuickActions() {
  const router = useRouter();

  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 animate-slide-up stagger-2">
      {actions.map((action, i) => {
        const Icon = action.icon;
        return (
          <button
            key={action.href}
            onClick={() => router.push(action.href)}
            className="group flex flex-col items-center gap-3 p-4 rounded-2xl text-center transition-all duration-200 cursor-pointer"
            style={{
              background: action.color.bg,
              border: `1px solid ${action.color.border}`,
              animationDelay: `${i * 0.06}s`,
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.background = action.color.hover;
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.background = action.color.bg;
            }}
          >
            {/* Icon circle */}
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center transition-transform group-hover:scale-110"
              style={{
                background: "rgba(255,255,255,0.06)",
                border: `1px solid ${action.color.border}`,
              }}
            >
              <Icon size={18} style={{ color: action.color.icon }} strokeWidth={1.75} />
            </div>

            {/* Labels */}
            <div>
              <p
                className="text-sm font-semibold"
                style={{ color: "var(--text-primary)" }}
              >
                {action.label}
              </p>
              <p
                className="text-[10px] uppercase tracking-wider mt-0.5"
                style={{ color: "var(--text-muted)" }}
              >
                {action.sublabel}
              </p>
            </div>

            {/* Plus indicator */}
            <div
              className="w-5 h-5 rounded-full flex items-center justify-center"
              style={{ background: "rgba(255,255,255,0.06)" }}
            >
              <Plus size={11} style={{ color: action.color.icon }} strokeWidth={2.5} />
            </div>
          </button>
        );
      })}
    </div>
  );
}
