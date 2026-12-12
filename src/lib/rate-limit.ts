import { NextResponse } from "next/server";

interface Bucket {
  timestamps: number[];
}

const store = new Map<string, Bucket>();

function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0]?.trim() || "unknown";
  }
  return request.headers.get("x-real-ip")?.trim() || "unknown";
}

export function checkRateLimit(
  request: Request,
  key: string,
  limit = 12,
  windowMs = 60_000
): NextResponse | null {
  const ip = getClientIp(request);
  const bucketKey = `${key}:${ip}`;
  const now = Date.now();
  const cutoff = now - windowMs;

  const existing = store.get(bucketKey);
  const recent = existing ? existing.timestamps.filter((t) => t > cutoff) : [];

  if (recent.length >= limit) {
    const oldest = recent[0] ?? now;
    const retryAfterSec = Math.max(1, Math.ceil((oldest + windowMs - now) / 1000));
    return NextResponse.json(
      { error: `Too many requests. Please try again in ${retryAfterSec}s.` },
      {
        status: 429,
        headers: { "Retry-After": String(retryAfterSec) },
      }
    );
  }

  recent.push(now);
  store.set(bucketKey, { timestamps: recent });

  // Periodic cleanup to prevent unbounded map growth
  if (store.size > 500) {
    for (const [k, v] of store.entries()) {
      const valid = v.timestamps.filter((t) => t > cutoff);
      if (valid.length === 0) store.delete(k);
    }
  }

  return null;
}

