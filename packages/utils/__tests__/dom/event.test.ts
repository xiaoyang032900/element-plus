import { describe, expect, it, vi } from 'vitest'
import { composeEventHandlers, whenMouse } from '../../dom/event'

describe('composeEventHandlers', () => {
  it('calls ours handler when theirs handler does not prevent default', () => {
    const theirs = vi.fn(() => false)
    const ours = vi.fn()
    const handler = composeEventHandlers(theirs, ours)

    const event = { type: 'click' }
    handler(event)

    expect(theirs).toHaveBeenCalledWith(event)
    expect(ours).toHaveBeenCalledWith(event)
  })

  it('skips ours handler when theirs handler returns a truthy value', () => {
    const theirs = vi.fn(() => true)
    const ours = vi.fn()
    const handler = composeEventHandlers(theirs, ours)

    handler({})

    expect(theirs).toHaveBeenCalled()
    expect(ours).not.toHaveBeenCalled()
  })

  it('always calls ours handler when checkForDefaultPrevented is false', () => {
    const theirs = vi.fn(() => true)
    const ours = vi.fn()
    const handler = composeEventHandlers(theirs, ours, {
      checkForDefaultPrevented: false,
    })

    handler({})

    expect(theirs).toHaveBeenCalled()
    expect(ours).toHaveBeenCalled()
  })

  it('returns ours handler result and tolerates missing handlers', () => {
    const ours = vi.fn(() => 'result')
    const handler = composeEventHandlers(undefined, ours)
    expect(handler({})).toBe('result')

    const noop = composeEventHandlers()
    expect(noop({})).toBeUndefined()
  })
})

describe('whenMouse', () => {
  it('invokes the handler for mouse pointer events', () => {
    const inner = vi.fn(() => 'called')
    const wrapped = whenMouse(inner)

    const event = { pointerType: 'mouse' } as PointerEvent
    expect(wrapped(event)).toBe('called')
    expect(inner).toHaveBeenCalledWith(event)
  })

  it('ignores non-mouse pointer events', () => {
    const inner = vi.fn()
    const wrapped = whenMouse(inner)

    expect(wrapped({ pointerType: 'touch' } as PointerEvent)).toBeUndefined()
    expect(inner).not.toHaveBeenCalled()
  })
})
