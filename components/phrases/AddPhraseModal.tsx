"use client";
// ─────────────────────────────────────────────────────────────
//  components/phrases/AddPhraseModal.tsx
//  Modal form for adding a new phrase/expression
// ─────────────────────────────────────────────────────────────

import { useState } from "react";
import { Modal } from "@/components/ui/Modal";
import { Button } from "@/components/ui/Button";
import { Field, Input, Textarea, Select, TagInput } from "@/components/ui/FormFields";
import { allTags } from "@/lib/mock-data";
import type { DifficultyLevel, Phrase, PhraseCategory } from "@/lib/types";
import { generateId } from "@/lib/utils";

interface AddPhraseModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAdd: (phrase: Phrase) => void;
}

const categoryOptions = [
  { value: "idiom", label: "Idiom" },
  { value: "phrasal-verb", label: "Phrasal Verb" },
  { value: "expression", label: "Expression" },
  { value: "collocation", label: "Collocation" },
  { value: "proverb", label: "Proverb" },
  { value: "slang", label: "Slang" },
];

const difficultyOptions = [
  { value: "easy", label: "Easy" },
  { value: "medium", label: "Medium" },
  { value: "hard", label: "Hard" },
];

const defaultForm = {
  phrase: "",
  meaning: "",
  context: "",
  exampleSentence: "",
  translation: "",
  category: "expression" as PhraseCategory,
  difficulty: "medium" as DifficultyLevel,
  tags: [] as string[],
};

export function AddPhraseModal({ isOpen, onClose, onAdd }: AddPhraseModalProps) {
  const [form, setForm] = useState(defaultForm);
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState<Partial<Record<keyof typeof defaultForm, string>>>({});

  const validate = () => {
    const errs: Partial<Record<keyof typeof defaultForm, string>> = {};
    if (!form.phrase.trim()) errs.phrase = "Phrase is required";
    if (!form.meaning.trim()) errs.meaning = "Meaning is required";
    return errs;
  };

  const handleSubmit = async () => {
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setIsLoading(true);
    await new Promise((r) => setTimeout(r, 600));
    const newPhrase: Phrase = {
      id: generateId("p"),
      phrase: form.phrase.trim(),
      meaning: form.meaning.trim(),
      context: form.context.trim(),
      exampleSentence: form.exampleSentence.trim(),
      translation: form.translation.trim(),
      category: form.category,
      tags: form.tags,
      difficulty: form.difficulty,
      reviewStatus: "new",
      createdAt: new Date().toISOString(),
      reviewCount: 0,
    };
    onAdd(newPhrase);
    setForm(defaultForm);
    setErrors({});
    setIsLoading(false);
    onClose();
  };

  const update = <K extends keyof typeof defaultForm>(k: K, v: (typeof defaultForm)[K]) => {
    setForm((f) => ({ ...f, [k]: v }));
    if (errors[k]) setErrors((e) => ({ ...e, [k]: undefined }));
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Add New Phrase" subtitle="Capture an expression or idiom" maxWidth="md">
      <div className="space-y-4">
        <Field label="Phrase" required error={errors.phrase}>
          <Input placeholder="e.g. Get the ball rolling" value={form.phrase} onChange={(e) => update("phrase", e.target.value)} autoFocus />
        </Field>

        <div className="grid grid-cols-2 gap-3">
          <Field label="Category">
            <Select options={categoryOptions} value={form.category} onChange={(e) => update("category", e.target.value as PhraseCategory)} />
          </Field>
          <Field label="Difficulty">
            <Select options={difficultyOptions} value={form.difficulty} onChange={(e) => update("difficulty", e.target.value as DifficultyLevel)} />
          </Field>
        </div>

        <Field label="Meaning" required error={errors.meaning}>
          <Textarea placeholder="What does this phrase mean?" rows={2} value={form.meaning} onChange={(e) => update("meaning", e.target.value)} />
        </Field>

        <Field label="Context" hint="When/where is this phrase used in real life?">
          <Textarea placeholder="e.g. Used in work meetings when starting a project…" rows={2} value={form.context} onChange={(e) => update("context", e.target.value)} />
        </Field>

        <Field label="Example Sentence">
          <Textarea placeholder="Write a sentence using this phrase…" rows={2} value={form.exampleSentence} onChange={(e) => update("exampleSentence", e.target.value)} />
        </Field>

        <Field label="Translation">
          <Input placeholder="Translation in your native language…" value={form.translation} onChange={(e) => update("translation", e.target.value)} />
        </Field>

        <Field label="Tags">
          <TagInput value={form.tags} onChange={(tags) => update("tags", tags)} suggestions={allTags} />
        </Field>

        <div className="flex items-center justify-end gap-3 pt-2" style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}>
          <Button variant="ghost" onClick={onClose}>Cancel</Button>
          <Button variant="primary" onClick={handleSubmit} isLoading={isLoading}>Save Phrase</Button>
        </div>
      </div>
    </Modal>
  );
}
