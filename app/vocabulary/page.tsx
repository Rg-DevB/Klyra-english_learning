"use client";
import { useState, useEffect, useMemo, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { Plus, LayoutGrid, List, SlidersHorizontal } from "lucide-react";
import { PageWrapper } from "@/components/layout/PageWrapper";
import { Button } from "@/components/ui/Button";
import { SearchInput, Select } from "@/components/ui/FormFields";
import { TagPill } from "@/components/ui/Badge";
import { WordCard } from "@/components/vocabulary/WordCard";
import { AddWordModal } from "@/components/vocabulary/AddWordModal";
import { EmptyState } from "@/components/ui/EmptyState";
import { WordCardSkeleton } from "@/components/ui/Skeleton";
import { mockWords, allTags } from "@/lib/mock-data";
import type { Word, DifficultyLevel, ReviewStatus, SortOption } from "@/lib/types";

type ViewMode = "grid" | "list";

const sortOptions = [
  { value: "newest", label: "Newest First" },
  { value: "oldest", label: "Oldest First" },
  { value: "alphabetical", label: "A → Z" },
  { value: "difficulty", label: "By Difficulty" },
];
const difficultyOptions = [
  { value: "", label: "All Difficulties" },
  { value: "easy", label: "Easy" },
  { value: "medium", label: "Medium" },
  { value: "hard", label: "Hard" },
];
const statusOptions = [
  { value: "", label: "All Statuses" },
  { value: "new", label: "New" },
  { value: "learning", label: "Learning" },
  { value: "review", label: "Review" },
  { value: "mastered", label: "Mastered" },
];

function VocabularyContent() {
  const searchParams = useSearchParams();
  const [words, setWords] = useState<Word[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [difficulty, setDifficulty] = useState<DifficultyLevel | "">("");
  const [status, setStatus] = useState<ReviewStatus | "">("");
  const [sortBy, setSortBy] = useState<SortOption>("newest");
  const [activeTags, setActiveTags] = useState<string[]>([]);
  const [viewMode, setViewMode] = useState<ViewMode>("grid");
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => {
      setWords(mockWords);
      setIsLoading(false);
      if (searchParams.get("add") === "1") setIsAddOpen(true);
    }, 400);
    return () => clearTimeout(t);
  }, [searchParams]);

  const filtered = useMemo(() => {
    let result = [...words];
    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(w =>
        w.word.toLowerCase().includes(q) ||
        w.meaning.toLowerCase().includes(q) ||
        w.exampleSentence.toLowerCase().includes(q)
      );
    }
    if (difficulty) result = result.filter(w => w.difficulty === difficulty);
    if (status) result = result.filter(w => w.reviewStatus === status);
    if (activeTags.length) result = result.filter(w => activeTags.every(t => w.tags.includes(t)));
    switch (sortBy) {
      case "newest": result.sort((a, b) => b.createdAt.localeCompare(a.createdAt)); break;
      case "oldest": result.sort((a, b) => a.createdAt.localeCompare(b.createdAt)); break;
      case "alphabetical": result.sort((a, b) => a.word.localeCompare(b.word)); break;
      case "difficulty": {
        const order = { easy: 0, medium: 1, hard: 2 };
        result.sort((a, b) => order[a.difficulty] - order[b.difficulty]);
        break;
      }
    }
    return result;
  }, [words, search, difficulty, status, activeTags, sortBy]);

  const toggleTag = (tag: string) =>
    setActiveTags(t => t.includes(tag) ? t.filter(x => x !== tag) : [...t, tag]);
  const handleAdd = (word: Word) => setWords(prev => [word, ...prev]);
  const hasFilters = !!(search || difficulty || status || activeTags.length);

  return (
    <PageWrapper
      title="Vocabulary"
      subtitle={`${words.length} words in your journal`}
      headerRight={
        <Button variant="primary" size="md" leftIcon={<Plus size={15} strokeWidth={2.5} />} onClick={() => setIsAddOpen(true)}>
          Add Word
        </Button>
      }
    >
      <div className="flex flex-col gap-3 mb-5">
        <div className="flex items-center gap-2">
          <SearchInput placeholder="Search words, meanings…" value={search} onChange={e => setSearch(e.target.value)} className="flex-1" />
          <Button variant={showFilters ? "outline" : "secondary"} size="md" leftIcon={<SlidersHorizontal size={14} />} onClick={() => setShowFilters(s => !s)}>
            Filters {hasFilters && <span className="ml-1 w-4 h-4 rounded-full text-[9px] flex items-center justify-center font-bold" style={{ background: "var(--amber)", color: "white" }}>!</span>}
          </Button>
          <div className="flex items-center rounded-xl overflow-hidden" style={{ border: "1px solid rgba(255,255,255,0.08)" }}>
            {(["grid", "list"] as const).map(m => (
              <button key={m} onClick={() => setViewMode(m)} className="p-2.5 transition-all"
                style={{ background: viewMode === m ? "rgba(232,146,42,0.12)" : "transparent", color: viewMode === m ? "var(--amber)" : "var(--text-muted)" }}>
                {m === "grid" ? <LayoutGrid size={15} /> : <List size={15} />}
              </button>
            ))}
          </div>
        </div>
        {showFilters && (
          <div className="flex flex-wrap items-center gap-3 p-4 rounded-2xl animate-slide-up"
            style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)" }}>
            <Select options={difficultyOptions} value={difficulty} onChange={e => setDifficulty(e.target.value as DifficultyLevel | "")} className="w-40" />
            <Select options={statusOptions} value={status} onChange={e => setStatus(e.target.value as ReviewStatus | "")} className="w-40" />
            <Select options={sortOptions} value={sortBy} onChange={e => setSortBy(e.target.value as SortOption)} className="w-44" />
            {hasFilters && (
              <Button variant="ghost" size="sm" onClick={() => { setSearch(""); setDifficulty(""); setStatus(""); setActiveTags([]); }}>
                Clear all
              </Button>
            )}
          </div>
        )}
        <div className="flex flex-wrap gap-1.5">
          {allTags.map(tag => (
            <TagPill key={tag} tag={tag} onClick={() => toggleTag(tag)} isActive={activeTags.includes(tag)} />
          ))}
        </div>
      </div>

      {isLoading ? (
        <div className={viewMode === "grid" ? "grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4" : "card overflow-hidden"}>
          {Array.from({ length: 6 }).map((_, i) => <WordCardSkeleton key={i} />)}
        </div>
      ) : filtered.length === 0 ? (
        <EmptyState type={hasFilters ? "search" : "vocabulary"} actionLabel={!hasFilters ? "Add your first word" : undefined} onAction={!hasFilters ? () => setIsAddOpen(true) : undefined} />
      ) : viewMode === "grid" ? (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filtered.map((word, i) => <WordCard key={word.id} word={word} style="grid" index={i} />)}
        </div>
      ) : (
        <div className="card overflow-hidden">
          {filtered.map((word, i) => <WordCard key={word.id} word={word} style="list" index={i} />)}
        </div>
      )}
      <AddWordModal isOpen={isAddOpen} onClose={() => setIsAddOpen(false)} onAdd={handleAdd} />
    </PageWrapper>
  );
}

export default function VocabularyPage() {
  return (
    <Suspense fallback={
      <div className="px-8 py-8 max-w-6xl mx-auto">
        <div className="h-10 w-40 shimmer rounded-xl mb-8" />
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {Array.from({ length: 6 }).map((_, i) => <WordCardSkeleton key={i} />)}
        </div>
      </div>
    }>
      <VocabularyContent />
    </Suspense>
  );
}
