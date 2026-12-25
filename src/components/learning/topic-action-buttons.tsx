"use client";

import * as React from "react";
import Link from "next/link";
import { Bookmark, CheckCircle2, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";

export function TopicActionButtons({ topicId }: { topicId: string }) {
  const [completed, setCompleted] = React.useState(false);
  const [bookmarked, setBookmarked] = React.useState(false);
  const [authenticated, setAuthenticated] = React.useState<boolean | null>(null);
  const [saving, setSaving] = React.useState(false);
  const [notice, setNotice] = React.useState<string | null>(null);

  React.useEffect(() => {
    let active = true;
    Promise.all([
      fetch(`/api/progress?topicId=${encodeURIComponent(topicId)}`).then((r) => r.json()).catch(() => null),
      fetch(`/api/bookmarks?topicId=${encodeURIComponent(topicId)}`).then((r) => r.json()).catch(() => null),
    ]).then(([prog, bm]) => {
      if (!active) return;
      setAuthenticated(Boolean(prog?.authenticated));
      setCompleted(prog?.status === "COMPLETED");
      setBookmarked(Boolean(bm?.bookmarked));
    });
    return () => {
      active = false;
    };
  }, [topicId]);

  async function toggleComplete() {
    setNotice(null);
    if (!authenticated) {
      setNotice("Sign in with a free student account to save completion status.");
      return;
    }
    setSaving(true);
    try {
      const nextStatus = completed ? "IN_PROGRESS" : "COMPLETED";
      const res = await fetch("/api/progress", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ topicId, status: nextStatus }),
      });
      if (res.ok) {
        setCompleted(nextStatus === "COMPLETED");
      } else {
        setNotice("Could not save progress right now.");
      }
    } finally {
      setSaving(false);
    }
  }

  async function toggleBookmark() {
    setNotice(null);
    if (!authenticated) {
      setNotice("Sign in with a free student account to bookmark topics.");
      return;
    }
    setSaving(true);
    try {
      const res = await fetch("/api/bookmarks", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ topicId }),
      });
      if (res.ok) {
        const json = await res.json();
        setBookmarked(Boolean(json.bookmarked));
      }
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="space-y-2">
      <div className="flex flex-wrap gap-2">
        <Button
          variant={completed ? "primary" : "outline"}
          size="sm"
          onClick={toggleComplete}
          disabled={saving}
        >
          {saving ? (
            <Loader2 className="h-3.5 w-3.5 animate-spin" />
          ) : (
            <CheckCircle2 className="h-3.5 w-3.5" />
          )}
          {completed ? "Completed" : "Mark Complete"}
        </Button>

        <Button
          variant={bookmarked ? "secondary" : "outline"}
          size="sm"
          onClick={toggleBookmark}
          disabled={saving}
        >
          <Bookmark className={bookmarked ? "h-3.5 w-3.5 fill-current" : "h-3.5 w-3.5"} />
          {bookmarked ? "Bookmarked" : "Bookmark"}
        </Button>
      </div>
      {notice && (
        <p className="text-[11px] text-[var(--color-ink-muted)]">
          {notice}{" "}
          <Link href="/auth/login" className="font-semibold text-[var(--color-teal-700)] hover:underline">
            Sign in →
          </Link>
        </p>
      )}
    </div>
  );
}
