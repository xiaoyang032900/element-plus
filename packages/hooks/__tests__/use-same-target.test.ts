import { describe, expect, it, vi } from 'vitest'
import { useSameTarget } from '../use-same-target'

const createEvent = (sameTarget: boolean) => {
  const currentTarget = {}
  return {
    target: sameTarget ? currentTarget : {},
    currentTarget,
  } as unknown as MouseEvent
}

describe('useSameTarget', () => {
  it('returns NOOP handlers when no click handler is provided', () => {
    const { onClick, onMousedown, onMouseup } = useSameTarget()
    expect(() => {
      onClick(createEvent(true))
      onMousedown(createEvent(true))
      onMouseup(createEvent(true))
    }).not.toThrow()
  })

  it('fires the handler when mousedown and mouseup both hit the target', () => {
    const handleClick = vi.fn()
    const { onClick, onMousedown, onMouseup } = useSameTarget(handleClick)

    onMousedown(createEvent(true))
    onMouseup(createEvent(true))
    const clickEvent = createEvent(true)
    onClick(clickEvent)

    expect(handleClick).toHaveBeenCalledTimes(1)
    expect(handleClick).toHaveBeenCalledWith(clickEvent)
  })

  it('does not fire the handler when mousedown is on a different target', () => {
    const handleClick = vi.fn()
    const { onClick, onMousedown, onMouseup } = useSameTarget(handleClick)

    onMousedown(createEvent(false))
    onMouseup(createEvent(true))
    onClick(createEvent(true))

    expect(handleClick).not.toHaveBeenCalled()
  })

  it('does not fire the handler when mouseup is on a different target', () => {
    const handleClick = vi.fn()
    const { onClick, onMousedown, onMouseup } = useSameTarget(handleClick)

    onMousedown(createEvent(true))
    onMouseup(createEvent(false))
    onClick(createEvent(true))

    expect(handleClick).not.toHaveBeenCalled()
  })

  it('resets state after each click so a stale mousedown cannot retrigger', () => {
    const handleClick = vi.fn()
    const { onClick, onMousedown, onMouseup } = useSameTarget(handleClick)

    onMousedown(createEvent(true))
    onMouseup(createEvent(true))
    onClick(createEvent(true))
    expect(handleClick).toHaveBeenCalledTimes(1)

    // a second bare click without new mousedown/mouseup must not fire
    onClick(createEvent(true))
    expect(handleClick).toHaveBeenCalledTimes(1)
  })
})
