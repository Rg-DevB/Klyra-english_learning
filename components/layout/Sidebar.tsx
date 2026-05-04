"use client";
// ─────────────────────────────────────────────────────────────
//  components/layout/Sidebar.tsx
//  Fixed sidebar with navigation, streak indicator, and branding
// ─────────────────────────────────────────────────────────────

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  BookOpen,
  MessageSquareQuote,
  GraduationCap,
  RefreshCw,
  Flame,
  Sparkles,
  ChevronRight,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface NavItem {
  href: string;
  icon: React.ElementType;
  label: string;
  badge?: number;
}

const navItems: NavItem[] = [
  { href: "/", icon: LayoutDashboard, label: "Dashboard" },
  { href: "/vocabulary", icon: BookOpen, label: "Vocabulary", badge: 47 },
  { href: "/phrases", icon: MessageSquareQuote, label: "Phrases", badge: 23 },
  { href: "/grammar", icon: GraduationCap, label: "Grammar", badge: 12 },
  { href: "/review", icon: RefreshCw, label: "Review" },
];

const CURRENT_STREAK = 12; // Would come from store/API

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside
      className="flex flex-col w-[240px] shrink-0 h-screen border-r overflow-hidden"
      style={{
        borderColor: "var(--border)",
        background:
          "linear-gradient(180deg, rgba(13,20,36,0.98) 0%, rgba(8,13,26,0.98) 100%)",
        backdropFilter: "blur(20px)",
      }}
    >
      {/* ── Brand / Logo ─────────────────────────────── */}
      <div className="px-5 pt-6 pb-4">
        <div className="flex items-center gap-2.5 group">
          {/* Logo mark */}
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0 animate-glow-pulse"
            style={{
              background:
                "linear-gradient(135deg, var(--amber) 0%, var(--amber-light) 100%)",
              boxShadow: "0 0 16px rgba(232,146,42,0.3)",
            }}
          >
            <Sparkles size={15} className="text-white" strokeWidth={2.5} />
          </div>
          <div>
            <h1
              className="text-display text-lg leading-none font-semibold"
              style={{ color: "var(--text-primary)" }}
            >
              Lexicon
            </h1>
            <p className="text-[10px] mt-0.5" style={{ color: "var(--text-muted)" }}>
              English Journal
            </p>
          </div>
        </div>
      </div>

      {/* Divider */}
      <div className="mx-4 mb-4 divider" />

      {/* ── Navigation ───────────────────────────────── */}
      <nav className="flex-1 px-3 space-y-0.5 overflow-y-auto">
        {navItems.map((item, i) => {
          const Icon = item.icon;
          // Match exact path for dashboard, prefix match for others
          const isActive =
            item.href === "/"
              ? pathname === "/"
              : pathname.startsWith(item.href);

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-150 group relative",
                "hover:bg-white/5",
                isActive
                  ? "nav-link-active"
                  : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              )}
              style={{
                animationDelay: `${i * 0.05}s`,
              }}
            >
              {/* Icon */}
              <Icon
                size={17}
                strokeWidth={isActive ? 2 : 1.75}
                className={cn(
                  "shrink-0 transition-colors",
                  isActive ? "text-amber" : "text-[var(--text-muted)]"
                )}
                style={isActive ? { color: "var(--amber)" } : {}}
              />

              {/* Label */}
              <span className="flex-1">{item.label}</span>

              {/* Badge */}
              {item.badge && (
                <span
                  className="text-[10px] font-semibold px-1.5 py-0.5 rounded-md"
                  style={{
                    background: isActive
                      ? "rgba(232,146,42,0.2)"
                      : "rgba(255,255,255,0.06)",
                    color: isActive ? "var(--amber)" : "var(--text-muted)",
                  }}
                >
                  {item.badge}
                </span>
              )}

              {/* Active indicator chevron */}
              {isActive && (
                <ChevronRight
                  size={14}
                  className="shrink-0"
                  style={{ color: "var(--amber)" }}
                />
              )}
            </Link>
          );
        })}
      </nav>

      {/* ── Bottom: Streak + User ─────────────────────── */}
      <div className="p-3 space-y-2">
        {/* Streak indicator */}
        <div
          className="flex items-center gap-3 px-3 py-2.5 rounded-xl"
          style={{
            background: "rgba(232,146,42,0.06)",
            border: "1px solid rgba(232,146,42,0.12)",
          }}
        >
          <div className="animate-streak-flame">
            <Flame
              size={18}
              strokeWidth={2}
              style={{ color: "var(--amber)" }}
              fill="rgba(232,146,42,0.3)"
            />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs font-semibold" style={{ color: "var(--amber)" }}>
              {CURRENT_STREAK} day streak
            </p>
            <p className="text-[10px]" style={{ color: "var(--text-muted)" }}>
              Keep it up!
            </p>
          </div>
        </div>

        {/* Version / info */}
        <div className="px-3 pb-1">
          <p className="text-[10px]" style={{ color: "var(--text-muted)" }}>
            v0.1.0 · Personal Edition
          </p>
        </div>
      </div>
    </aside>
  );
}
