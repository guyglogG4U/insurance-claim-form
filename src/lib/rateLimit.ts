// Simple in-memory rate limiter
// For production with multiple instances, use Redis/KV store

const submissions = new Map<string, number[]>();
const MAX_PER_HOUR = 3;
const HOUR_MS = 60 * 60 * 1000;

export function checkRateLimit(ip: string): {
  allowed: boolean;
  remaining: number;
} {
  const now = Date.now();
  const timestamps = submissions.get(ip) || [];

  // Remove entries older than 1 hour
  const recent = timestamps.filter((t) => now - t < HOUR_MS);

  if (recent.length >= MAX_PER_HOUR) {
    return { allowed: false, remaining: 0 };
  }

  recent.push(now);
  submissions.set(ip, recent);

  return { allowed: true, remaining: MAX_PER_HOUR - recent.length };
}
