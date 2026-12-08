import { describe, expect, it } from 'vitest'

import { createRateLimiter } from '@/lib/contact/rate-limiter'

function clock(start = 0) {
  let time = start

  return {
    advance: (ms: number) => {
      time += ms
    },
    now: () => time,
  }
}

describe('createRateLimiter', () => {
  it('allows three requests per minute and refuses the fourth', () => {
    const { now } = clock()
    const limiter = createRateLimiter({ now })

    expect([1, 2, 3, 4].map(() => limiter.tryAcquire('a'))).toEqual([
      true,
      true,
      true,
      false,
    ])
  })

  it('frees a slot once the oldest request leaves the window', () => {
    const time = clock()
    const limiter = createRateLimiter({ now: time.now })

    limiter.tryAcquire('a')
    time.advance(30_000)
    limiter.tryAcquire('a')
    limiter.tryAcquire('a')

    time.advance(29_999)
    expect(limiter.tryAcquire('a')).toBe(false)

    time.advance(1)
    expect(limiter.tryAcquire('a')).toBe(true)
  })

  it('keeps a separate window per key', () => {
    const { now } = clock()
    const limiter = createRateLimiter({ now })

    for (let attempt = 0; attempt < 3; attempt++) limiter.tryAcquire('a')

    expect(limiter.tryAcquire('a')).toBe(false)
    expect(limiter.tryAcquire('b')).toBe(true)
  })
})
