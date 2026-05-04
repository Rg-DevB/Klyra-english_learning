// ─────────────────────────────────────────────────────────────
//  app/page.tsx
//  Dashboard — home page with stats, streak, activity, recent
// ─────────────────────────────────────────────────────────────

import { BookOpen, MessageSquareQuote, GraduationCap, Clock } from "lucide-react";
import { PageWrapper } from "@/components/layout/PageWrapper";
import { StatCard } from "@/components/dashboard/StatCard";
import { ActivityChart, StreakCalendar } from "@/components/dashboard/ActivityChart";
import { RecentWords } from "@/components/dashboard/RecentWords";
import { QuickActions } from "@/components/dashboard/QuickActions";
import {
  getWords,
  getOverallStats,
  getDailyStats,
  getStreakData,
} from "@/lib/mock-data";
import { masteryPercent, formatDuration } from "@/lib/utils";

export default async function DashboardPage() {
  // All data fetched server-side (swap with real API calls)
  const [words, stats, dailyStats, streak] = await Promise.all([
    getWords(),
    getOverallStats(),
    getDailyStats(),
    getStreakData(),
  ]);

  // Today's stats from last entry
  const today = dailyStats[dailyStats.length - 1];

  const greeting = getGreeting();

  return (
    <PageWrapper
      title={`${greeting} 👋`}
      subtitle="Here's your English learning progress at a glance"
      headerRight={
        <div
          className="flex items-center gap-2 px-3.5 py-2 rounded-xl text-sm"
          style={{
            background: "rgba(255,255,255,0.04)",
            border: "1px solid rgba(255,255,255,0.07)",
            color: "var(--text-muted)",
          }}
        >
          <Clock size={13} />
          {new Date().toLocaleDateString("en-US", {
            weekday: "long",
            month: "long",
            day: "numeric",
          })}
        </div>
      }
    >
      {/* ── Quick Actions ────────────────────────────── */}
      <section className="mb-6">
        <p
          className="text-xs font-semibold uppercase tracking-wider mb-3"
          style={{ color: "var(--text-muted)" }}
        >
          Quick Actions
        </p>
        <QuickActions />
      </section>

      {/* ── Stats Row ────────────────────────────────── */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard
          label="Total Words"
          value={stats.totalWords}
          subtitle={`${stats.masteredWords} mastered`}
          icon={<BookOpen size={16} />}
          progress={masteryPercent(stats.masteredWords, stats.totalWords)}
          trend={{ value: today.wordsAdded, label: "today" }}
          accentColor="violet"
          delay={0}
        />
        <StatCard
          label="Phrases"
          value={stats.totalPhrases}
          subtitle={`${stats.masteredPhrases} mastered`}
          icon={<MessageSquareQuote size={16} />}
          progress={masteryPercent(stats.masteredPhrases, stats.totalPhrases)}
          trend={{ value: today.phrasesAdded, label: "today" }}
          accentColor="amber"
          delay={1}
        />
        <StatCard
          label="Grammar Rules"
          value={stats.totalGrammarRules}
          subtitle="Saved rules"
          icon={<GraduationCap size={16} />}
          accentColor="emerald"
          delay={2}
        />
        <StatCard
          label="Study Time"
          value={formatDuration(stats.totalStudyTimeMinutes)}
          subtitle={`Avg ${stats.averageSessionMinutes}m/session`}
          icon={<Clock size={16} />}
          trend={{ value: today.studyTimeMinutes, label: "min today" }}
          accentColor="red"
          delay={3}
        />
      </section>

      {/* ── Middle Row: Streak + Chart ─────────────── */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-6">
        <div className="lg:col-span-1">
          <StreakCalendar
            weeklyActivity={streak.weeklyActivity}
            currentStreak={streak.currentStreak}
            longestStreak={streak.longestStreak}
          />
        </div>
        <div className="lg:col-span-2">
          <ActivityChart data={dailyStats} />
        </div>
      </section>

      {/* ── Recent Words ──────────────────────────── */}
      <section>
        <RecentWords words={words} />
      </section>
    </PageWrapper>
  );
}

function getGreeting() {
  const hour = new Date().getHours();
  if (hour < 12) return "Good morning";
  if (hour < 18) return "Good afternoon";
  return "Good evening";
}
