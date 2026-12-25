"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import {
  Search,
  X,
  ArrowRight,
  Loader2,
  Box,
  Droplets,
  Dna,
  FlaskConical,
  Stethoscope,
  ClipboardCheck,
  Repeat2,
  Bot,
  Star,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface SearchHit {
  id: string;
  title: string;
  subject: "pathology" | "pharmacology" | "microbiology";
  subjectName: string;
  kind: string;
  description: string;
  href: string;
  impPriorityStars?: number | null;
}

const QUICK_JUMPS = [
  { label: "3D Bacterial Cell", href: "/interactive?tool=cell3d", sub: "Microbiology 3D", icon: Box },
  { label: "3D RBC & Anaemia", href: "/interactive?tool=rbc3d", sub: "Pathology 3D", icon: Droplets },
  { label: "3D GPCR & Drug Binding", href: "/interactive?tool=gpcr3d", sub: "Pharmacology 3D", icon: Dna },
  { label: "Virtual Practical Lab", href: "/practicals", sub: "12-step practicals", icon: FlaskConical },
  { label: "Clinical Case Centre", href: "/clinical-cases", sub: "Cross-subject cases", icon: Stethoscope },
  { label: "Examination & Mistake Notebook", href: "/examinations", sub: "Timed mock exams", icon: ClipboardCheck },
  { label: "Smart Revision Centre", href: "/revision", sub: "SM-2 flashcards", icon: Repeat2 },
  { label: "AI Learning Tutor", href: "/ai-tutor", sub: "Source-grounded RAG", icon: Bot },
];

export function CommandPalette({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const router = useRouter();
  const [query, setQuery] = React.useState("");
  const [loading, setLoading] = React.useState(false);
  const [results, setResults] = React.useState<SearchHit[]>([]);
  const [activeIdx, setActiveIdx] = React.useState(0);
  const inputRef = React.useRef<HTMLInputElement | null>(null);

  React.useEffect(() => {
    if (!open) return;
    const id = setTimeout(() => inputRef.current?.focus(), 20);
    return () => clearTimeout(id);
  }, [open]);

  React.useEffect(() => {
    if (!open) return;
    const trimmed = query.trim();
    if (!trimmed) return;

    const controller = new AbortController();
    const timer = setTimeout(() => {
      setLoading(true);
      fetch(`/api/search?q=${encodeURIComponent(trimmed)}`, {
        signal: controller.signal,
      })
        .then(async (res) => {
          if (!res.ok) return;
          const json = (await res.json()) as { results?: SearchHit[] };
          setResults((json.results ?? []).slice(0, 10));
          setActiveIdx(0);
        })
        .catch(() => {
          // Ignore aborted fetches
        })
        .finally(() => setLoading(false));
    }, 180);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [query, open]);

  if (!open) return null;

  const isSearching = query.trim().length > 0;
  const itemCount = isSearching ? results.length : QUICK_JUMPS.length;

  function handleClose() {
    setActiveIdx(0);
    setResults([]);
    setLoading(false);
    setQuery("");
    onClose();
  }

  function go(href: string) {
    handleClose();
    router.push(href);
  }

  function handleQueryChange(next: string) {
    setQuery(next);
    setActiveIdx(0);
    if (!next.trim()) {
      setResults([]);
      setLoading(false);
    }
  }

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === "Escape") {
      e.preventDefault();
      handleClose();
    } else if (e.key === "ArrowDown" && itemCount > 0) {
      e.preventDefault();
      setActiveIdx((i) => (i + 1) % itemCount);
    } else if (e.key === "ArrowUp" && itemCount > 0) {
      e.preventDefault();
      setActiveIdx((i) => (i - 1 + itemCount) % itemCount);
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (isSearching && results[activeIdx]) {
        go(results[activeIdx].href);
      } else if (!isSearching && QUICK_JUMPS[activeIdx]) {
        go(QUICK_JUMPS[activeIdx].href);
      } else if (isSearching) {
        go(`/resources?q=${encodeURIComponent(query.trim())}`);
      }
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-[var(--color-navy-950)]/55 px-4 pt-[12vh] backdrop-blur-[2px]"
      onClick={handleClose}
      role="dialog"
      aria-modal="true"
      aria-label="Global MedLearn search"
    >
      <div
        className="w-full max-w-xl overflow-hidden rounded-2xl border border-[var(--color-gold-200)] bg-[var(--color-surface)] shadow-[0_30px_80px_-20px_rgba(7,13,24,0.45)]"
        onClick={(e) => e.stopPropagation()}
        onKeyDown={handleKeyDown}
      >
        {/* Search Input */}
        <div className="flex items-center gap-3 border-b border-[var(--color-border)] px-4 py-3.5">
          <Search className="h-4.5 w-4.5 shrink-0 text-[var(--color-gold-600)]" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => handleQueryChange(e.target.value)}
            placeholder="Jump to any IMP topic, drug, organism, 3D viewer, or lab…"
            className="flex-1 bg-transparent text-sm text-[var(--color-ink)] placeholder:text-[var(--color-ink-muted)] focus:outline-none"
          />
          {loading && <Loader2 className="h-4 w-4 animate-spin text-[var(--color-gold-600)]" />}
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close search"
            className="rounded-md p-1 text-[var(--color-ink-muted)] hover:bg-[var(--color-canvas-alt)] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Results */}
        <div className="max-h-[55vh] overflow-y-auto p-2">
          {!isSearching ? (
            <>
              <p className="px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.08em] text-[var(--color-ink-muted)]">
                Quick Studio Jumps
              </p>
              <div className="space-y-0.5">
                {QUICK_JUMPS.map((item, idx) => {
                  const Icon = item.icon;
                  const active = idx === activeIdx;
                  return (
                    <button
                      key={item.href}
                      type="button"
                      onMouseEnter={() => setActiveIdx(idx)}
                      onClick={() => go(item.href)}
                      className={cn(
                        "flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left text-xs transition-colors cursor-pointer",
                        active
                          ? "bg-[var(--color-teal-50)] text-[var(--color-teal-700)]"
                          : "text-[var(--color-ink-secondary)] hover:bg-[var(--color-canvas-alt)]"
                      )}
                    >
                      <span className="flex items-center gap-2.5">
                        <Icon className="h-4 w-4 text-[var(--color-gold-600)]" />
                        <span className="font-semibold">{item.label}</span>
                      </span>
                      <span className="text-[11px] text-[var(--color-ink-muted)]">{item.sub}</span>
                    </button>
                  );
                })}
              </div>
            </>
          ) : results.length === 0 && !loading ? (
            <div className="py-10 text-center text-xs text-[var(--color-ink-muted)]">
              No direct match for &ldquo;{query}&rdquo;. Press Enter to view all results in Resources.
            </div>
          ) : (
            <div className="space-y-1">
              {results.map((hit, idx) => {
                const active = idx === activeIdx;
                return (
                  <button
                    key={hit.id}
                    type="button"
                    onMouseEnter={() => setActiveIdx(idx)}
                    onClick={() => go(hit.href)}
                    className={cn(
                      "flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left transition-colors cursor-pointer",
                      active
                        ? "bg-[var(--color-gold-50)]"
                        : "hover:bg-[var(--color-canvas-alt)]"
                    )}
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="truncate text-xs font-semibold text-[var(--color-ink)]">
                          {hit.title}
                        </span>
                        <Badge variant={hit.subject} className="px-1.5 py-0 text-[10px]">
                          {hit.subjectName}
                        </Badge>
                        {hit.impPriorityStars ? (
                          <Badge variant="warning" className="px-1.5 py-0 text-[10px]">
                            <Star className="h-2.5 w-2.5 fill-current" />
                            {hit.impPriorityStars}
                          </Badge>
                        ) : null}
                      </div>
                      <p className="mt-0.5 truncate text-[11px] text-[var(--color-ink-muted)]">
                        {hit.description}
                      </p>
                    </div>
                    <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[var(--color-gold-600)]" />
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Footer Hint */}
        <div className="flex items-center justify-between border-t border-[var(--color-border)] bg-[var(--color-canvas)] px-4 py-2 text-[10px] text-[var(--color-ink-muted)]">
          <span>↑↓ Navigate · Enter Open · Esc Close</span>
          <span className="font-mono">⌘K / Ctrl+K</span>
        </div>
      </div>
    </div>
  );
}
