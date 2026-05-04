"use client";
// ─────────────────────────────────────────────────────────────
//  components/vocabulary/AddWordModal.tsx
//  Modal form for adding a new vocabulary word
// ─────────────────────────────────────────────────────────────

import { useState } from "react";
import { Modal } from "@/components/ui/Modal";
import { Button } from "@/components/ui/Button";
import { Field, Input, Textarea, Select, TagInput } from "@/components/ui/FormFields";
import { allTags } from "@/lib/mock-data";
import type { DifficultyLevel, Word } from "@/lib/types";
import { generateId } from "@/lib/utils";

interface AddWordModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAdd: (word: Word) => void;
}

const difficultyOptions = [
  { value: "easy", label: "Easy" },
  { value: "medium", label: "Medium" },
  { value: "hard", label: "Hard" },
];

const defaultForm = {
  word: "",
  meaning: "",
  exampleSentence: "",
  translation: "",
  pronunciation: "",
  notes: "",
  difficulty: "medium" as DifficultyLevel,
  tags: [] as string[],
};

export function AddWordModal({ isOpen, onClose, onAdd }: AddWordModalProps) {
  const [form, setForm] = useState(defaultForm);
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState<Partial<typeof defaultForm>>({});

  const validate = () => {
    const errs: Partial<typeof defaultForm> = {};
    if (!form.word.trim()) errs.word = "Word is required";
    if (!form.meaning.trim()) errs.meaning = "Meaning is required";
    return errs;
  };

  const handleSubmit = async () => {
    const errs = validate();
    if (Object.keys(errs).length) {
      setErrors(errs);
      return;
    }
    setIsLoading(true);
    // Simulate API delay — replace with real POST
    await new Promise((r) => setTimeout(r, 600));
    const newWord: Word = {
      id: generateId("w"),
      word: form.word.trim(),
      meaning: form.meaning.trim(),
      exampleSentence: form.exampleSentence.trim(),
      translation: form.translation.trim(),
      pronunciation: form.pronunciation.trim() || undefined,
      notes: form.notes.trim() || undefined,
      tags: form.tags,
      difficulty: form.difficulty,
      reviewStatus: "new",
      createdAt: new Date().toISOString(),
      reviewCount: 0,
    };
    onAdd(newWord);
    setForm(defaultForm);
    setErrors({});
    setIsLoading(false);
    onClose();
  };

  const update = <K extends keyof typeof defaultForm>(key: K, value: (typeof defaultForm)[K]) => {
    setForm((f) => ({ ...f, [key]: value }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Add New Word"
      subtitle="Save a word to your personal vocabulary journal"
      maxWidth="md"
    >
      <div className="space-y-4">
        {/* Word + Pronunciation */}
        <div className="grid grid-cols-2 gap-3">
          <Field label="Word" required error={errors.word}>
            <Input
              placeholder="e.g. serendipity"
              value={form.word}
              onChange={(e) => update("word", e.target.value)}
              autoFocus
            />
          </Field>
          <Field label="Pronunciation" hint="IPA or phonetic">
            <Input
              placeholder="e.g. /ˌser.ənˈdɪp.ɪ.ti/"
              value={form.pronunciation}
              onChange={(e) => update("pronunciation", e.target.value)}
            />
          </Field>
        </div>

        {/* Meaning */}
        <Field label="Meaning" required error={errors.meaning}>
          <Textarea
            placeholder="Clear definition in English…"
            rows={2}
            value={form.meaning}
            onChange={(e) => update("meaning", e.target.value)}
          />
        </Field>

        {/* Example sentence */}
        <Field label="Example Sentence">
          <Textarea
            placeholder="Write a sentence using this word…"
            rows={2}
            value={form.exampleSentence}
            onChange={(e) => update("exampleSentence", e.target.value)}
          />
        </Field>

        {/* Translation */}
        <Field label="Translation" hint="In your native language">
          <Input
            placeholder="e.g. Sérendipité (French)"
            value={form.translation}
            onChange={(e) => update("translation", e.target.value)}
          />
        </Field>

        {/* Difficulty + Tags row */}
        <div className="grid grid-cols-2 gap-3">
          <Field label="Difficulty">
            <Select
              options={difficultyOptions}
              value={form.difficulty}
              onChange={(e) => update("difficulty", e.target.value as DifficultyLevel)}
            />
          </Field>
          <div /> {/* Spacer */}
        </div>

        {/* Tags */}
        <Field label="Tags" hint="Press Enter to add">
          <TagInput
            value={form.tags}
            onChange={(tags) => update("tags", tags)}
            suggestions={allTags}
          />
        </Field>

        {/* Notes */}
        <Field label="Notes" hint="Personal notes, mnemonics, context…">
          <Textarea
            placeholder="Any extra notes…"
            rows={2}
            value={form.notes}
            onChange={(e) => update("notes", e.target.value)}
          />
        </Field>

        {/* Actions */}
        <div
          className="flex items-center justify-end gap-3 pt-2"
          style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}
        >
          <Button variant="ghost" onClick={onClose}>
            Cancel
          </Button>
          <Button
            variant="primary"
            onClick={handleSubmit}
            isLoading={isLoading}
          >
            Save Word
          </Button>
        </div>
      </div>
    </Modal>
  );
}
