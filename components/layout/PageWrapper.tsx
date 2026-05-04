// ─────────────────────────────────────────────────────────────
//  components/layout/PageWrapper.tsx
//  Consistent page wrapper with header slot and content area
// ─────────────────────────────────────────────────────────────

interface PageWrapperProps {
  title: string;
  subtitle?: string;
  headerRight?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}

export function PageWrapper({
  title,
  subtitle,
  headerRight,
  children,
  className = "",
}: PageWrapperProps) {
  return (
    <div className={`px-8 py-8 max-w-6xl mx-auto ${className}`}>
      {/* Page header */}
      <div className="flex items-start justify-between mb-8 animate-slide-up">
        <div>
          <h1
            className="text-display text-4xl font-light leading-tight"
            style={{ color: "var(--text-primary)" }}
          >
            {title}
          </h1>
          {subtitle && (
            <p className="mt-1.5 text-sm" style={{ color: "var(--text-muted)" }}>
              {subtitle}
            </p>
          )}
        </div>
        {headerRight && (
          <div className="flex items-center gap-3 pt-1 shrink-0 ml-8">
            {headerRight}
          </div>
        )}
      </div>

      {/* Page content */}
      <div>{children}</div>
    </div>
  );
}
