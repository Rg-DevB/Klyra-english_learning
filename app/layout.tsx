// ─────────────────────────────────────────────────────────────
//  app/layout.tsx
//  Root layout: sidebar + main content wrapper
//  Fonts are loaded via CSS @import in globals.css
// ─────────────────────────────────────────────────────────────

import type { Metadata } from "next";
import "./globals.css";
import { Sidebar } from "@/components/layout/Sidebar";

export const metadata: Metadata = {
  title: "Lexicon — English Learning Journal",
  description: "A smart personal journal for storing and reviewing English words, phrases, and grammar.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="bg-mesh min-h-screen font-body text-text-primary antialiased">
        <div className="flex h-screen overflow-hidden">
          {/* Fixed sidebar navigation */}
          <Sidebar />

          {/* Main content area */}
          <main className="flex-1 overflow-y-auto overflow-x-hidden relative">
            {/* Subtle top gradient for depth */}
            <div
              className="pointer-events-none fixed top-0 left-[240px] right-0 h-24 z-10"
              style={{
                background:
                  "linear-gradient(to bottom, var(--canvas) 0%, transparent 100%)",
              }}
            />
            <div className="relative z-0 min-h-full">{children}</div>
          </main>
        </div>
      </body>
    </html>
  );
}
