"use client";

import * as React from "react";
import Link from "next/link";
import { Bot, Send, Loader2, ArrowRight, ShieldAlert, AlertTriangle } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { LessonMarkdown } from "@/components/learning/lesson-markdown";
import { cn } from "@/lib/utils";
import type { GroundedChunk } from "@/services/rag-service";

const MODES = [
  { id: "EXPLAIN", label: "Explain" },
  { id: "MECHANISM", label: "Mechanism" },
  { id: "COMPARE", label: "Compare" },
  { id: "DRUG_PROFILE", label: "Drug Profile" },
  { id: "MCQ", label: "MCQs" },
  { id: "VIVA", label: "Viva" },
  { id: "SUMMARY", label: "Summary" },
] as const;

const STARTERS = [
  "Explain ACE inhibitors mechanism and adverse effects",
  "Compare H2 blockers vs PPIs",
  "Week-wise lab diagnosis of Enteric Fever",
  "Iron deficiency anaemia smear and iron profile",
  "Biomedical waste management 2016 colour table",
];

interface ChatMsg {
  role: "user" | "assistant";
  content: string;
  engine?: "LLM_RAG" | "RETRIEVAL_ONLY";
  llmFallback?: boolean;
  isError?: boolean;
  sources?: GroundedChunk[];
}

export function AiTutorChat({
  llmConfigured,
  publishedCount,
  initialQuery = "",
}: {
  llmConfigured: boolean;
  publishedCount: number;
  initialQuery?: string;
}) {
  const [mode, setMode] = React.useState<(typeof MODES)[number]["id"]>("EXPLAIN");
  const [input, setInput] = React.useState(initialQuery);
  const [loading, setLoading] = React.useState(false);
  const [messages, setMessages] = React.useState<ChatMsg[]>([
    {
      role: "assistant",
      engine: llmConfigured ? "LLM_RAG" : "RETRIEVAL_ONLY",
      content: llmConfigured
        ? `Ask any MBBS Second-Year question across Pathology, Pharmacology, or Microbiology. I'll retrieve relevant published lessons (${publishedCount} currently available) and cite each source.`
        : `Welcome! Ask about any high-yield IMP topic. Currently running in **Grounded Retrieval Mode**, searching **${publishedCount} published lesson${publishedCount === 1 ? "" : "s"}** directly from the MedLearn catalog with traceable source links.`,
      sources: [],
    },
  ]);
  const endRef = React.useRef<HTMLDivElement | null>(null);

  React.useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages, loading]);

  async function ask(text: string) {
    const trimmed = text.trim();
    if (trimmed.length < 3 || loading) return;

    setInput("");
    setMessages((prev) => [...prev, { role: "user", content: trimmed }]);
    setLoading(true);

    try {
      const res = await fetch("/api/ai-tutor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt: trimmed, mode }),
      });
      const json = (await res.json().catch(() => ({}))) as {
        engine?: "LLM_RAG" | "RETRIEVAL_ONLY";
        llmFallback?: boolean;
        answer?: string;
        sources?: GroundedChunk[];
        error?: string;
      };

      if (!res.ok) {
        setMessages((prev) => [
          ...prev,
          {
            role: "assistant",
            isError: true,
            content: json.error ?? `Request failed (HTTP ${res.status}). Please try again.`,
          },
        ]);
        return;
      }

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          engine: json.engine,
          llmFallback: json.llmFallback,
          content: json.answer ?? "Unable to process request right now.",
          sources: json.sources ?? [],
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          isError: true,
          content: "Network error contacting the AI Tutor endpoint. Please try again.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1.5">
          {MODES.map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => setMode(m.id)}
              className={cn(
                "rounded-full border px-3 py-1 text-xs font-semibold cursor-pointer transition-colors",
                mode === m.id
                  ? "border-transparent bg-[var(--color-ink)] text-[var(--color-canvas)]"
                  : "border-[var(--color-border-strong)] bg-[var(--color-surface)] text-[var(--color-ink-secondary)]"
              )}
            >
              {m.label}
            </button>
          ))}
        </div>

        <Badge variant={llmConfigured ? "success" : "teal"}>
          {llmConfigured ? "AI Synthesis + RAG (Sign-in)" : "Grounded Retrieval Mode"}
        </Badge>
      </div>

      {/* Message List */}
      <Card>
        <CardContent
          aria-live="polite"
          className="p-4 sm:p-5 space-y-4 max-h-[55vh] overflow-y-auto"
        >
          {messages.map((msg, i) => (
            <div
              key={i}
              className={cn(
                "flex flex-col gap-2 rounded-xl p-3.5 text-sm",
                msg.role === "user"
                  ? "ml-auto max-w-[85%] bg-[var(--color-ink)] text-[var(--color-canvas)]"
                  : msg.isError
                    ? "max-w-[95%] border border-amber-300 bg-[var(--color-warning-soft)] text-[var(--color-ink)]"
                    : "max-w-[95%] border border-[var(--color-border)] bg-[var(--color-canvas)]"
              )}
            >
              {msg.role === "assistant" && (
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wide text-[var(--color-teal-700)]">
                    {msg.isError ? (
                      <AlertTriangle className="h-3.5 w-3.5 text-[var(--color-warning)]" />
                    ) : (
                      <Bot className="h-3.5 w-3.5" />
                    )}
                    <span>{msg.isError ? "Request Issue" : "MedLearn AI Tutor"}</span>
                  </div>
                  {!msg.isError && msg.engine && (
                    <Badge
                      variant={
                        msg.llmFallback
                          ? "warning"
                          : msg.engine === "LLM_RAG"
                            ? "success"
                            : "secondary"
                      }
                      className="text-[10px] px-2 py-0"
                    >
                      {msg.llmFallback
                        ? "Fallback: Retrieval Only"
                        : msg.engine === "LLM_RAG"
                          ? "AI Synthesis + RAG"
                          : "Retrieval Only"}
                    </Badge>
                  )}
                </div>
              )}

              {msg.role === "user" ? (
                <p>{msg.content}</p>
              ) : (
                <LessonMarkdown content={msg.content} />
              )}

              {msg.sources && msg.sources.length > 0 && (
                <div className="border-t border-[var(--color-border)] pt-2.5 space-y-1.5">
                  <p className="text-[10px] font-semibold uppercase tracking-wide text-[var(--color-ink-muted)]">
                    Traceable Published Sources:
                  </p>
                  <div className="grid gap-1.5 sm:grid-cols-2">
                    {msg.sources.map((src) => (
                      <Link
                        key={src.topicId}
                        href={src.href}
                        prefetch={false}
                        className="flex items-center justify-between gap-2 rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] px-2.5 py-1.5 text-xs hover:border-[var(--color-teal-600)]"
                      >
                        <div className="min-w-0">
                          <p className="truncate font-semibold text-[var(--color-ink)]">{src.title}</p>
                          <p className="truncate text-[10px] text-[var(--color-ink-muted)]">{src.sourceNote}</p>
                        </div>
                        <ArrowRight className="h-3 w-3 shrink-0 text-[var(--color-teal-700)]" />
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}

          {loading && (
            <div className="flex items-center gap-2 text-xs text-[var(--color-ink-muted)]">
              <Loader2 className="h-4 w-4 animate-spin text-[var(--color-teal-700)]" />
              Searching published IMP lessons…
            </div>
          )}
          <div ref={endRef} />
        </CardContent>
      </Card>

      {/* Starter Chips */}
      <div className="flex flex-wrap gap-1.5">
        {STARTERS.map((s) => (
          <button
            key={s}
            type="button"
            disabled={loading}
            onClick={() => void ask(s)}
            className="rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] px-3 py-1 text-[11px] font-medium text-[var(--color-ink-secondary)] hover:border-[var(--color-teal-600)] cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {s}
          </button>
        ))}
      </div>

      {/* Input Bar */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          void ask(input);
        }}
        className="flex gap-2"
      >
        <Input
          value={input}
          maxLength={1500}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask about a mechanism, drug comparison, lab result, or IMP topic (min 3 chars)…"
          className="h-11"
        />
        <Button
          type="submit"
          variant="primary"
          disabled={loading || input.trim().length < 3}
          className="h-11 px-5"
        >
          <Send className="h-4 w-4" />
          Ask
        </Button>
      </form>

      <div className="flex items-start gap-2 text-[11px] text-[var(--color-ink-muted)]">
        <ShieldAlert className="mt-0.5 h-3.5 w-3.5 shrink-0" />
        <p>
          Educational tutor only — states uncertainty, refuses to invent citations, and must not be used as an autonomous clinical decision-maker. Secret API keys stay strictly server-side.
        </p>
      </div>
    </div>
  );
}
