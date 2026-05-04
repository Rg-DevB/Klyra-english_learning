// ─────────────────────────────────────────────────────────────
//  components/ui/Button.tsx
//  Reusable Button with variants: primary, secondary, ghost, danger
// ─────────────────────────────────────────────────────────────

import { cn } from "@/lib/utils";
import { Loader2 } from "lucide-react";

type ButtonVariant = "primary" | "secondary" | "ghost" | "danger" | "outline";
type ButtonSize = "sm" | "md" | "lg";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  isLoading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

const variantStyles: Record<ButtonVariant, string> = {
  primary: [
    "text-white font-semibold",
    "bg-gradient-to-r from-[#e8922a] to-[#f0a84a]",
    "hover:from-[#f0a84a] hover:to-[#e8922a]",
    "shadow-[0_0_20px_rgba(232,146,42,0.25)]",
    "hover:shadow-[0_0_28px_rgba(232,146,42,0.4)]",
    "border border-[rgba(232,146,42,0.3)]",
  ].join(" "),

  secondary: [
    "font-medium",
    "bg-[rgba(255,255,255,0.06)] hover:bg-[rgba(255,255,255,0.09)]",
    "border border-[rgba(255,255,255,0.08)] hover:border-[rgba(255,255,255,0.14)]",
    "text-[var(--text-secondary)] hover:text-[var(--text-primary)]",
  ].join(" "),

  ghost: [
    "font-medium",
    "bg-transparent hover:bg-[rgba(255,255,255,0.05)]",
    "text-[var(--text-secondary)] hover:text-[var(--text-primary)]",
    "border border-transparent",
  ].join(" "),

  outline: [
    "font-medium",
    "bg-transparent hover:bg-[rgba(232,146,42,0.06)]",
    "border border-[rgba(232,146,42,0.3)] hover:border-[rgba(232,146,42,0.5)]",
    "text-[var(--amber)] hover:text-[var(--amber-light)]",
  ].join(" "),

  danger: [
    "font-medium",
    "bg-[rgba(239,68,68,0.1)] hover:bg-[rgba(239,68,68,0.15)]",
    "border border-[rgba(239,68,68,0.2)] hover:border-[rgba(239,68,68,0.35)]",
    "text-red-400 hover:text-red-300",
  ].join(" "),
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: "h-8 px-3 text-xs gap-1.5 rounded-lg",
  md: "h-9 px-4 text-sm gap-2 rounded-xl",
  lg: "h-11 px-6 text-[15px] gap-2.5 rounded-xl",
};

export function Button({
  variant = "secondary",
  size = "md",
  isLoading = false,
  leftIcon,
  rightIcon,
  className,
  children,
  disabled,
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(
        "inline-flex items-center justify-center",
        "transition-all duration-150",
        "disabled:opacity-40 disabled:pointer-events-none",
        "focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--amber)]",
        variantStyles[variant],
        sizeStyles[size],
        className
      )}
      disabled={disabled || isLoading}
      {...props}
    >
      {isLoading ? (
        <Loader2 size={15} className="animate-spin shrink-0" />
      ) : (
        leftIcon && <span className="shrink-0">{leftIcon}</span>
      )}
      {children}
      {!isLoading && rightIcon && <span className="shrink-0">{rightIcon}</span>}
    </button>
  );
}
