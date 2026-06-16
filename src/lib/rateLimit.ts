/**
 * In-memory request bucket used by simple API throttling.
 * Note: this resets on process restart and does not sync across instances.
 */
type Bucket = {
  count: number
  resetAt: number
}

const buckets = new Map<string, Bucket>()

/**
 * Windowed rate-limit parameters.
 */
type RateLimitOptions = {
  limit: number
  windowMs: number
}

/**
 * Applies a fixed-window throttle to a caller key (typically IP + endpoint).
 */
export const rateLimit = (key: string, { limit, windowMs }: RateLimitOptions) => {
  const now = Date.now()
  const existing = buckets.get(key)

  // First hit in the window (or expired window): create a fresh bucket.
  if (!existing || existing.resetAt <= now) {
    const bucket = { count: 1, resetAt: now + windowMs }
    buckets.set(key, bucket)
    return { ok: true, remaining: limit - 1, resetAt: bucket.resetAt }
  }

  // Existing bucket still active: increment usage and evaluate allowance.
  existing.count += 1
  buckets.set(key, existing)

  return {
    ok: existing.count <= limit,
    remaining: Math.max(0, limit - existing.count),
    resetAt: existing.resetAt,
  }
}
