"use client";
import { useEffect, useState, Suspense } from "react";
import { useParams, useRouter } from "next/navigation";
import { ArrowLeft, Volume2, Calendar, RefreshCw, BookOpen } from "lucide-react";
import { DifficultyBadge, StatusBadge, TagPill } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { getWordById } from "@/lib/mock-data";
import { formatRelativeDate } from "@/lib/utils";
import type { Word } from "@/lib/types";

function WordDetailContent() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const [word, setWord] = useState<Word | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    getWordById(id).then(w => {
      setWord(w ?? null);
      setIsLoading(false);
    });
  }, [id]);

  if (isLoading) {
    return (
      <div className="px-8 py-8 max-w-3xl mx-auto">
        <div className="h-8 w-24 shimmer rounded-lg mb-8" />
        <div className="card p-8 space-y-4">
          <div className="h-12 w-48 shimmer rounded-xl" />
          <div className="h-5 w-64 shimmer rounded-lg" />
          <div className="h-24 w-full shimmer rounded-xl" />
        </div>
      </div>
    );
  }

  if (!word) {
    return (
      <div className="px-8 py-8 max-w-3xl mx-auto text-center pt-32">
        <p className="text-4xl mb-4">🔍</p>
        <p className="text-lg font-semibold mb-2" style={{ color: "var(--text-primary)" }}>Word not found</p>
        <p className="text-sm mb-6" style={{ color: "var(--text-muted)" }}>This word may have been deleted or the link is incorrect.</p>
        <Button variant="primary" onClick={() => router.push("/vocabulary")}>Back to Vocabulary</Button>
      </div>
    );
  }

  return (
    <div className="px-8 py-8 max-w-3xl mx-auto">
      {/* Back */}
      <button onClick={() => router.back()}
        className="flex items-center gap-2 mb-6 text-sm transition-colors hover:text-[var(--amber)] animate-fade-in"
        style={{ color: "var(--text-muted)" }}>
        <ArrowLeft size={15} /> Back to Vocabulary
      </button>

      {/* Main card */}
      <div className="card p-8 mb-5 animate-slide-up">
        <div className="flex items-start justify-between gap-4 mb-6">
          <div>
            <h1 className="text-display text-5xl font-medium mb-1" style={{ color: "var(--text-primary)" }}>{word.word}</h1>
            {word.pronunciation && (
              <div className="flex items-center gap-2">
                <p className="text-mono text-base" style={{ color: "var(--text-muted)" }}>{word.pronunciation}</p>
                <button className="p-1 rounded transition-colors hover:text-[var(--amber)]" style={{ color: "var(--text-muted)" }} title="Play pronunciation">
                  <Volume2 size={14} />
                </button>
              </div>
            )}
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <StatusBadge status={word.reviewStatus} />
            <DifficultyBadge level={word.difficulty} />
          </div>
        </div>

        <div className="divider mb-6" />

        {/* Meaning */}
        <section className="mb-6">
          <p className="text-[10px] font-semibold uppercase tracking-widest mb-2" style={{ color: "var(--text-muted)" }}>Meaning</p>
          <p className="text-lg leading-relaxed" style={{ color: "var(--text-secondary)" }}>{word.meaning}</p>
        </section>

        {/* Example sentence */}
        {word.exampleSentence && (
          <section className="mb-6">
            <p className="text-[10px] font-semibold uppercase tracking-widest mb-2" style={{ color: "var(--text-muted)" }}>Example Sentence</p>
            <blockquote className="pl-4 py-1 text-base italic leading-relaxed" style={{ borderLeft: "3px solid rgba(232,146,42,0.4)", color: "var(--text-secondary)" }}>
              "{word.exampleSentence}"
            </blockquote>
          </section>
        )}

        {/* Translation */}
        {word.translation && (
          <section className="mb-6">
            <p className="text-[10px] font-semibold uppercase tracking-widest mb-2" style={{ color: "var(--text-muted)" }}>Translation</p>
            <p className="text-base" style={{ color: "var(--violet-light)" }}>{word.translation}</p>
          </section>
        )}

        {/* Notes */}
        {word.notes && (
          <section className="mb-6">
            <p className="text-[10px] font-semibold uppercase tracking-widest mb-2" style={{ color: "var(--text-muted)" }}>Personal Notes</p>
            <div className="p-4 rounded-xl text-sm leading-relaxed" style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)", color: "var(--text-secondary)" }}>
              {word.notes}
            </div>
          </section>
        )}

        {/* Tags */}
        {word.tags.length > 0 && (
          <section>
            <p className="text-[10px] font-semibold uppercase tracking-widest mb-2" style={{ color: "var(--text-muted)" }}>Tags</p>
            <div className="flex flex-wrap gap-2">
              {word.tags.map(tag => <TagPill key={tag} tag={tag} />)}
            </div>
          </section>
        )}
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-3 gap-4 mb-5 animate-slide-up stagger-2">
        {[
          { icon: <Calendar size={14} />, label: "Added", value: formatRelativeDate(word.createdAt) },
          { icon: <RefreshCw size={14} />, label: "Reviews", value: `${word.reviewCount}×` },
          { icon: <BookOpen size={14} />, label: "Last review", value: word.lastReviewedAt ? formatRelativeDate(word.lastReviewedAt) : "Never" },
        ].map(stat => (
          <div key={stat.label} className="card px-5 py-4 flex items-center gap-3">
            <span style={{ color: "var(--text-muted)" }}>{stat.icon}</span>
            <div>
              <p className="text-[10px] uppercase tracking-wider" style={{ color: "var(--text-muted)" }}>{stat.label}</p>
              <p className="text-sm font-semibold" style={{ color: "var(--text-primary)" }}>{stat.value}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Actions */}
      <div className="flex gap-3 animate-slide-up stagger-3">
        <Button variant="primary" leftIcon={<RefreshCw size={15} />} onClick={() => router.push("/review")}>Add to Review</Button>
        <Button variant="secondary" onClick={() => router.push("/vocabulary")}>Back to List</Button>
      </div>
    </div>
  );
}

export default function WordDetailPage() {
  return (
    <Suspense fallback={<div className="px-8 py-8 max-w-3xl mx-auto"><div className="h-8 w-24 shimmer rounded-lg mb-8" /><div className="card p-8 h-64 shimmer" /></div>}>
      <WordDetailContent />
    </Suspense>
  );
}
