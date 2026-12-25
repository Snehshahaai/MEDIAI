"use client";

import * as React from "react";
import { Clock } from "lucide-react";

const FLUSH_INTERVAL_MS = 60_000;
const MIN_FLUSH_SECS = 10;

export function TopicStudyTimer({ topicId }: { topicId: string }) {
  const [loggedSecs, setLoggedSecs] = React.useState(0);
  const pendingSecsRef = React.useRef(0);
  const lastTickRef = React.useRef(0);

  React.useEffect(() => {
    lastTickRef.current = Date.now();
    pendingSecsRef.current = 0;

    const flush = (useKeepalive = false) => {
      const now = Date.now();
      if (!document.hidden && lastTickRef.current > 0) {
        const elapsed = Math.floor((now - lastTickRef.current) / 1000);
        if (elapsed > 0) pendingSecsRef.current += elapsed;
      }
      lastTickRef.current = document.hidden ? 0 : now;

      const delta = Math.min(180, pendingSecsRef.current);
      if (delta < MIN_FLUSH_SECS) return;
      pendingSecsRef.current = Math.max(0, pendingSecsRef.current - delta);

      const payload = JSON.stringify({
        topicId,
        deltaSecs: delta,
        activityType: "LESSON",
      });

      fetch("/api/study-session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: payload,
        keepalive: useKeepalive,
      })
        .then((res) => (res.ok ? res.json() : null))
        .then((json: { topicTimeSecs?: number } | null) => {
          if (typeof json?.topicTimeSecs === "number") {
            setLoggedSecs(json.topicTimeSecs);
          }
        })
        .catch(() => {
          // Silently ignore transient network blips
        });
    };

    const interval = window.setInterval(() => flush(false), FLUSH_INTERVAL_MS);

    const onVisibility = () => {
      if (document.hidden) {
        flush(true);
        lastTickRef.current = 0;
      } else {
        lastTickRef.current = Date.now();
      }
    };

    const onBeforeUnload = () => flush(true);

    document.addEventListener("visibilitychange", onVisibility);
    window.addEventListener("beforeunload", onBeforeUnload);

    return () => {
      window.clearInterval(interval);
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("beforeunload", onBeforeUnload);
      flush(true);
    };
  }, [topicId]);

  const mins = Math.floor(loggedSecs / 60);

  return (
    <span
      title="Active reading time is tracked automatically while this tab is visible"
      className="inline-flex items-center gap-1.5 rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] px-2.5 py-1 font-mono text-[10.5px] font-medium text-[var(--color-ink-secondary)] tabular-nums"
    >
      <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-teal-500)]" />
      <Clock className="h-3 w-3 text-[var(--color-teal-600)]" />
      {mins > 0 ? `${mins}m logged` : "Tracking time"}
    </span>
  );
}
