// In-memory sliding-window rate limiter. State lives in the instance, so on
// Vercel each function instance keeps its own window: good enough for a
// low-traffic form whose main bot defence is the honeypot.

export type RateLimiter = {
  /** Records an attempt for `key`; returns false when the limit is already reached. */
  tryAcquire: (key: string) => boolean
}

type RateLimiterOptions = {
  maxRequests?: number
  now?: () => number
  windowMs?: number
}

export function createRateLimiter({
  maxRequests = 3,
  now = Date.now,
  windowMs = 60_000,
}: RateLimiterOptions = {}): RateLimiter {
  const requestLog = new Map<string, number[]>()

  return {
    tryAcquire(key) {
      const currentTime = now()
      const recent = (requestLog.get(key) ?? []).filter(
        (timestamp) => currentTime - timestamp < windowMs
      )

      if (recent.length >= maxRequests) {
        requestLog.set(key, recent)

        return false
      }

      recent.push(currentTime)
      requestLog.set(key, recent)

      return true
    },
  }
}
