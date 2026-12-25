"use client";

import * as React from "react";
import { Repeat2 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface FlashcardItem {
  id: string;
  front: string;
  back: string;
  hint: string | null;
}

export function LessonFlashcardDeck({ flashcards }: { flashcards: FlashcardItem[] }) {
  const [flipped, setFlipped] = React.useState<Record<string, boolean>>({});

  if (flashcards.length === 0) return null;

  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="text-base flex items-center gap-2">
          <Repeat2 className="h-4 w-4 text-[var(--color-teal-700)]" />
          Quick Revision Flashcards ({flashcards.length})
        </CardTitle>
        <p className="text-[11px] text-[var(--color-ink-muted)]">
          Tap any card to flip between active-recall prompt and answer.
        </p>
      </CardHeader>
      <CardContent className="grid gap-3 sm:grid-cols-2">
        {flashcards.map((card) => {
          const isFlipped = Boolean(flipped[card.id]);
          return (
            <button
              key={card.id}
              type="button"
              onClick={() =>
                setFlipped((prev) => ({ ...prev, [card.id]: !prev[card.id] }))
              }
              className="flex min-h-[120px] flex-col justify-between rounded-xl border border-[var(--color-border-strong)] bg-[var(--color-canvas)] p-4 text-left transition-all hover:border-[var(--color-teal-600)] hover:bg-[var(--color-surface)] cursor-pointer"
            >
              <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--color-teal-700)]">
                {isFlipped ? "Answer" : "Question"}
              </span>
              <p className="my-2 text-xs leading-relaxed font-medium text-[var(--color-ink)]">
                {isFlipped ? card.back : card.front}
              </p>
              <span className="text-[10px] text-[var(--color-ink-muted)]">
                {isFlipped ? "Tap to show question" : "Tap to reveal answer"}
              </span>
            </button>
          );
        })}
      </CardContent>
    </Card>
  );
}
