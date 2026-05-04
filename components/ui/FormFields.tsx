"use client";
// ─────────────────────────────────────────────────────────────
//  components/ui/FormFields.tsx
//  Input, Textarea, Select — consistent dark-theme form controls
// ─────────────────────────────────────────────────────────────

import { cn } from "@/lib/utils";
import { Search } from "lucide-react";

// ── Base field wrapper ────────────────────────────────────────
interface FieldProps {
  label?: string;
  hint?: string;
  error?: string;
  required?: boolean;
  children: React.ReactNode;
}

export function Field({ label, hint, error, required, children }: FieldProps) {
  return (
    <div className="space-y-1.5">
      {label && (
        <label className="block text-xs font-semibold uppercase tracking-wider"
          style={{ color: "var(--text-muted)" }}>
          {label}
          {required && <span style={{ color: "var(--amber)" }} className="ml-1">*</span>}
        </label>
      )}
      {children}
      {hint && !error && (
        <p className="text-xs" style={{ color: "var(--text-muted)" }}>{hint}</p>
      )}
      {error && (
        <p className="text-xs text-red-400">{error}</p>
      )}
    </div>
  );
}

// ── Shared input styles ───────────────────────────────────────
const inputBase = [
  "w-full rounded-xl px-3.5 py-2.5 text-sm",
  "bg-[rgba(255,255,255,0.04)] border border-[rgba(255,255,255,0.08)]",
  "text-[var(--text-primary)] placeholder:text-[var(--text-muted)]",
  "outline-none focus:border-[rgba(232,146,42,0.4)] focus:bg-[rgba(232,146,42,0.03)]",
  "transition-all duration-150",
  "disabled:opacity-40 disabled:cursor-not-allowed",
].join(" ");

// ── Input ─────────────────────────────────────────────────────
interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  className?: string;
}

export function Input({ className, ...props }: InputProps) {
  return (
    <input
      className={cn(inputBase, className)}
      {...props}
    />
  );
}

// ── Textarea ──────────────────────────────────────────────────
interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  className?: string;
}

export function Textarea({ className, ...props }: TextareaProps) {
  return (
    <textarea
      className={cn(inputBase, "resize-none leading-relaxed", className)}
      {...props}
    />
  );
}

// ── Select ────────────────────────────────────────────────────
interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  className?: string;
  options: { value: string; label: string }[];
  placeholder?: string;
}

export function Select({ className, options, placeholder, ...props }: SelectProps) {
  return (
    <select
      className={cn(inputBase, "cursor-pointer appearance-none", className)}
      style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%234d6080' stroke-width='2'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E")`,
        backgroundRepeat: "no-repeat",
        backgroundPosition: "right 12px center",
        paddingRight: "36px",
      }}
      {...props}
    >
      {placeholder && (
        <option value="" disabled style={{ background: "#1a2540" }}>
          {placeholder}
        </option>
      )}
      {options.map((opt) => (
        <option key={opt.value} value={opt.value} style={{ background: "#1a2540" }}>
          {opt.label}
        </option>
      ))}
    </select>
  );
}

// ── Search Input ──────────────────────────────────────────────
interface SearchInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  className?: string;
}

export function SearchInput({ className, ...props }: SearchInputProps) {
  return (
    <div className={cn("relative", className)}>
      <Search
        size={15}
        className="absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
        style={{ color: "var(--text-muted)" }}
      />
      <input
        type="search"
        className={cn(inputBase, "pl-9")}
        {...props}
      />
    </div>
  );
}

// ── Tag input (multi-tag selector) ────────────────────────────
interface TagInputProps {
  value: string[];
  onChange: (tags: string[]) => void;
  suggestions?: string[];
  placeholder?: string;
}

export function TagInput({ value, onChange, suggestions = [], placeholder }: TagInputProps) {
  const handleAdd = (tag: string) => {
    const trimmed = tag.toLowerCase().trim();
    if (trimmed && !value.includes(trimmed)) {
      onChange([...value, trimmed]);
    }
  };

  const handleRemove = (tag: string) => {
    onChange(value.filter((t) => t !== tag));
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    const input = e.currentTarget;
    if ((e.key === "Enter" || e.key === ",") && input.value) {
      e.preventDefault();
      handleAdd(input.value.replace(",", ""));
      input.value = "";
    }
    if (e.key === "Backspace" && !input.value && value.length > 0) {
      onChange(value.slice(0, -1));
    }
  };

  return (
    <div>
      {/* Selected tags */}
      {value.length > 0 && (
        <div className="flex flex-wrap gap-1.5 mb-2">
          {value.map((tag) => (
            <span
              key={tag}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-medium"
              style={{
                background: "var(--amber-muted)",
                color: "var(--amber)",
                border: "1px solid rgba(232,146,42,0.2)",
              }}
            >
              {tag}
              <button
                onClick={() => handleRemove(tag)}
                className="ml-0.5 hover:text-[var(--amber-light)] text-[var(--amber)] opacity-70 hover:opacity-100"
              >
                ×
              </button>
            </span>
          ))}
        </div>
      )}
      {/* Input */}
      <input
        type="text"
        placeholder={placeholder || "Type a tag and press Enter…"}
        onKeyDown={handleKeyDown}
        className={inputBase}
      />
      {/* Suggestions */}
      {suggestions.length > 0 && (
        <div className="flex flex-wrap gap-1.5 mt-2">
          {suggestions
            .filter((s) => !value.includes(s))
            .slice(0, 8)
            .map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => handleAdd(s)}
                className="tag-pill hover:border-[rgba(232,146,42,0.3)] hover:text-[var(--amber)] transition-all"
              >
                + {s}
              </button>
            ))}
        </div>
      )}
    </div>
  );
}
