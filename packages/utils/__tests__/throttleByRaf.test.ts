import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { throttleByRaf } from '../throttleByRaf'

describe('throttleByRaf', () => {
  beforeEach(() => {
    vi.useFakeTimers()
  })
  afterEach(() => {
    vi.useRealTimers()
    vi.restoreAllMocks()
  })

  it('invokes the callback on the next animation frame', () => {
    const cb = vi.fn()
    const throttled = throttleByRaf(cb)

    throttled()
    expect(cb).not.toHaveBeenCalled()

    vi.runAllTimers()
    expect(cb).toHaveBeenCalledTimes(1)
  })

  it('forwards the latest arguments to the callback', () => {
    const cb = vi.fn()
    const throttled = throttleByRaf(cb)

    throttled('a', 1)
    vi.runAllTimers()

    expect(cb).toHaveBeenCalledWith('a', 1)
  })

  it('coalesces multiple calls within a single frame into one invocation', () => {
    const cb = vi.fn()
    const throttled = throttleByRaf(cb)

    throttled('first')
    throttled('second')
    throttled('third')
    vi.runAllTimers()

    expect(cb).toHaveBeenCalledTimes(1)
    expect(cb).toHaveBeenCalledWith('third')
  })

  it('runs again on a subsequent frame after the timer resets', () => {
    const cb = vi.fn()
    const throttled = throttleByRaf(cb)

    throttled('one')
    vi.runAllTimers()
    throttled('two')
    vi.runAllTimers()

    expect(cb).toHaveBeenCalledTimes(2)
    expect(cb).toHaveBeenNthCalledWith(1, 'one')
    expect(cb).toHaveBeenNthCalledWith(2, 'two')
  })

  it('cancel() prevents a pending callback from firing', () => {
    const cb = vi.fn()
    const throttled = throttleByRaf(cb)

    throttled()
    throttled.cancel()
    vi.runAllTimers()

    expect(cb).not.toHaveBeenCalled()
  })
})
