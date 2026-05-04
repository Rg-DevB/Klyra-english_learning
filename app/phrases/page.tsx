"use client";
import { useState, useEffect, useMemo, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { Plus } from "lucide-react";
import { PageWrapper } from "@/components/layout/PageWrapper";
import { Button } from "@/components/ui/Button";
import { SearchInput, Select } from "@/components/ui/FormFields";
import { TagPill } from "@/components/ui/Badge";
import { PhraseCard } from "@/components/phrases/PhraseCard";
import { AddPhraseModal } from "@/components/phrases/AddPhraseModal";
import { EmptyState } from "@/components/ui/EmptyState";
import { mockPhrases, allTags } from "@/lib/mock-data";
import type { Phrase, PhraseCategory } from "@/lib/types";

const categoryOptions = [
  { value: "", label: "All Categories" },
  { value: "idiom", label: "Idioms" },
  { value: "phrasal-verb", label: "Phrasal Verbs" },
  { value: "expression", label: "Expressions" },
  { value: "collocation", label: "Collocations" },
  { value: "proverb", label: "Proverbs" },
  { value: "slang", label: "Slang" },
];

const CATEGORY_STATS = [
  { key: "idiom", label: "Idioms", color: "var(--amber)" },
  { key: "phrasal-verb", label: "Phrasal Verbs", color: "var(--violet)" },
  { key: "expression", label: "Expressions", color: "var(--emerald)" },
  { key: "slang", label: "Slang", color: "#f87171" },
];

function PhrasesContent() {
  const searchParams = useSearchParams();
  const [phrases, setPhrases] = useState<Phrase[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<PhraseCategory | "">("");
  const [activeTags, setActiveTags] = useState<string[]>([]);

  useEffect(() => {
    const t = setTimeout(() => {
      setPhrases(mockPhrases);
      setIsLoading(false);
      if (searchParams.get("add") === "1") setIsAddOpen(true);
    }, 350);
    return () => clearTimeout(t);
  }, [searchParams]);

  const filtered = useMemo(() => {
    let result = [...phrases];
    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(p =>
        p.phrase.toLowerCase().includes(q) ||
        p.meaning.toLowerCase().includes(q) ||
        p.context.toLowerCase().includes(q)
      );
    }
    if (category) result = result.filter(p => p.category === category);
    if (activeTags.length) result = result.filter(p => activeTags.every(t => p.tags.includes(t)));
    return result;
  }, [phrases, search, category, activeTags]);

  const handleAdd = (phrase: Phrase) => setPhrases(prev => [phrase, ...prev]);

  return (
    <PageWrapper
      title="Phrases & Expressions"
      subtitle={`${phrases.length} phrases saved`}
      headerRight={
        <Button variant="primary" size="md" leftIcon={<Plus size={15} strokeWidth={2.5} />} onClick={() => setIsAddOpen(true)}>
          Add Phrase
        </Button>
      }
    >
      {/* Category stat cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6 animate-slide-up">
        {CATEGORY_STATS.map((cat, i) => {
          const count = phrases.filter(p => p.category === cat.key).length;
          return (
            <button key={cat.key} onClick={() => setCategory(category === cat.key ? "" : cat.key as PhraseCategory)}
              className="card p-4 text-left transition-all hover:scale-[1.01] active:scale-[0.99]"
              style={{
                animationDelay: `${i * 0.05}s`,
                borderColor: category === cat.key ? cat.color : undefined,
                background: category === cat.key ? `${cat.color}10` : undefined,
              }}>
              <p className="text-display text-2xl font-medium mb-0.5" style={{ color: cat.color }}>{count}</p>
              <p className="text-xs" style={{ color: "var(--text-muted)" }}>{cat.label}</p>
            </button>
          );
        })}
      </div>

      {/* Toolbar */}
      <div className="flex flex-col gap-3 mb-5">
        <div className="flex items-center gap-2">
          <SearchInput placeholder="Search phrases, meanings, contexts…" value={search} onChange={e => setSearch(e.target.value)} className="flex-1" />
          <Select options={categoryOptions} value={category} onChange={e => setCategory(e.target.value as PhraseCategory | "")} className="w-44" />
        </div>
        <div className="flex flex-wrap gap-1.5">
          {allTags.map(tag => (
            <TagPill key={tag} tag={tag}
              onClick={() => setActiveTags(t => t.includes(tag) ? t.filter(x => x !== tag) : [...t, tag])}
              isActive={activeTags.includes(tag)} />
          ))}
        </div>
      </div>

      {/* Content */}
      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[0, 1, 2, 3].map(i => <div key={i} className="card p-5 h-48 shimmer" />)}
        </div>
      ) : filtered.length === 0 ? (
        <EmptyState
          type={search || category || activeTags.length ? "search" : "phrases"}
          actionLabel={!search && !category ? "Add your first phrase" : undefined}
          onAction={() => setIsAddOpen(true)}
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filtered.map((phrase, i) => <PhraseCard key={phrase.id} phrase={phrase} index={i} />)}
        </div>
      )}

      <AddPhraseModal isOpen={isAddOpen} onClose={() => setIsAddOpen(false)} onAdd={handleAdd} />
    </PageWrapper>
  );
}

export default function PhrasesPage() {
  return (
    <Suspense fallback={
      <div className="px-8 py-8 max-w-6xl mx-auto">
        <div className="h-10 w-48 shimmer rounded-xl mb-8" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[0,1,2,3].map(i => <div key={i} className="card p-5 h-48 shimmer" />)}
        </div>
      </div>
    }>
      <PhrasesContent />
    </Suspense>
  );
}
