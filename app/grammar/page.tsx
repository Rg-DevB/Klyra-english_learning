"use client";
// ─────────────────────────────────────────────────────────────
//  app/grammar/page.tsx
//  Grammar rules storage and reading interface
// ─────────────────────────────────────────────────────────────

import { useState, useEffect, useMemo, Suspense } from "react";
import { Plus, Bookmark } from "lucide-react";
import { PageWrapper } from "@/components/layout/PageWrapper";
import { Button } from "@/components/ui/Button";
import { SearchInput, Select } from "@/components/ui/FormFields";
import { GrammarCard } from "@/components/grammar/GrammarCard";
import { EmptyState } from "@/components/ui/EmptyState";
import { mockGrammarRules } from "@/lib/mock-data";
import type { GrammarRule, GrammarCategory, DifficultyLevel } from "@/lib/types";

const categoryOptions = [
  { value: "", label: "All Categories" },
  { value: "tense", label: "Tenses" },
  { value: "structure", label: "Structure" },
  { value: "article", label: "Articles" },
  { value: "preposition", label: "Prepositions" },
  { value: "punctuation", label: "Punctuation" },
  { value: "conjunction", label: "Conjunctions" },
  { value: "other", label: "Other" },
];

const difficultyOptions = [
  { value: "", label: "All Levels" },
  { value: "easy", label: "Beginner" },
  { value: "medium", label: "Intermediate" },
  { value: "hard", label: "Advanced" },
];

function GrammarContent() {
  const [rules, setRules] = useState<GrammarRule[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<GrammarCategory | "">("");
  const [difficulty, setDifficulty] = useState<DifficultyLevel | "">("");
  const [bookmarkedOnly, setBookmarkedOnly] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => {
      setRules(mockGrammarRules);
      setIsLoading(false);
    }, 350);
    return () => clearTimeout(t);
  }, []);

  const filtered = useMemo(() => {
    let result = [...rules];
    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(
        (r) =>
          r.title.toLowerCase().includes(q) ||
          r.summary.toLowerCase().includes(q) ||
          r.explanation.toLowerCase().includes(q)
      );
    }
    if (category) result = result.filter((r) => r.category === category);
    if (difficulty) result = result.filter((r) => r.difficulty === difficulty);
    if (bookmarkedOnly) result = result.filter((r) => r.isBookmarked);
    return result;
  }, [rules, search, category, difficulty, bookmarkedOnly]);

  const bookmarkCount = rules.filter((r) => r.isBookmarked).length;

  return (
    <PageWrapper
      title="Grammar"
      subtitle={`${rules.length} rules saved · Click any card to expand`}
      headerRight={
        <Button variant="primary" size="md" leftIcon={<Plus size={15} strokeWidth={2.5} />}>
          Add Rule
        </Button>
      }
    >
      {/* ── Toolbar ───────────────────────────────── */}
      <div className="flex flex-col gap-3 mb-6">
        <div className="flex flex-wrap items-center gap-2">
          <SearchInput
            placeholder="Search rules, explanations…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="flex-1 min-w-48"
          />
          <Select
            options={categoryOptions}
            value={category}
            onChange={(e) => setCategory(e.target.value as GrammarCategory | "")}
            className="w-44"
          />
          <Select
            options={difficultyOptions}
            value={difficulty}
            onChange={(e) => setDifficulty(e.target.value as DifficultyLevel | "")}
            className="w-40"
          />
          <Button
            variant={bookmarkedOnly ? "outline" : "secondary"}
            size="md"
            leftIcon={<Bookmark size={14} />}
            onClick={() => setBookmarkedOnly((b) => !b)}
          >
            Saved ({bookmarkCount})
          </Button>
        </div>
      </div>

      {/* ── Content ───────────────────────────────── */}
      {isLoading ? (
        <div className="space-y-3">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="card p-5 h-20 shimmer" />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <EmptyState
          type={search || category || difficulty ? "search" : "grammar"}
          actionLabel={!search ? "Add your first rule" : undefined}
        />
      ) : (
        <div className="space-y-3">
          {filtered.map((rule, i) => (
            <GrammarCard key={rule.id} rule={rule} index={i} />
          ))}
        </div>
      )}
    </PageWrapper>
  );
}

export default function GrammarPage() {
  return (
    <Suspense fallback={<div className="px-8 py-8"><div className="h-10 w-32 shimmer rounded-xl mb-8" /><div className="space-y-3">{[0,1,2,3].map(i=><div key={i} className="card p-5 h-20 shimmer"/>)}</div></div>}>
      <GrammarContent />
    </Suspense>
  );
}
