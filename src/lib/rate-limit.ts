interface RateBucket {
  count: number;
  resetAt: number;
}

const buckets = new Map<string, RateBucket>();
const MAX_BUCKETS = 5_000;

/**
 * Lightweight in-memory sliding-window rate limiter suitable for dev and single-node deployments.
 * Swap the backing store for Redis/Upstash when deploying across multi-region serverless instances.
 */
export function checkRateLimit(
  key: string,
  limit: number,
  windowMs: number
): { allowed: boolean; retryAfterSecs: number } {
  const now = Date.now();
  if (buckets.size >= MAX_BUCKETS) {
    for (const [k, v] of buckets) {
      if (v.resetAt <= now) buckets.delete(k);
    }
    // Evict oldest insertion-order buckets if active flood still exceeds cap
    if (buckets.size >= MAX_BUCKETS) {
      const overflow = buckets.size - MAX_BUCKETS + 1;
      let removed = 0;
      for (const k of buckets.keys()) {
        buckets.delete(k);
        removed += 1;
        if (removed >= overflow) break;
      }
    }
  }

  const existing = buckets.get(key);
  if (!existing || existing.resetAt <= now) {
    buckets.set(key, { count: 1, resetAt: now + windowMs });
    return { allowed: true, retryAfterSecs: 0 };
  }

  if (existing.count >= limit) {
    return {
      allowed: false,
      retryAfterSecs: Math.max(1, Math.ceil((existing.resetAt - now) / 1000)),
    };
  }

  existing.count += 1;
  return { allowed: true, retryAfterSecs: 0 };
}

export function getClientIpKey(req: Request): string {
  const vercelIp = req.headers.get("x-vercel-forwarded-for")?.split(",")[0]?.trim();
  const realIp = req.headers.get("x-real-ip")?.trim();
  const forwarded = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  return vercelIp || realIp || forwarded || "unknown-client";
}
