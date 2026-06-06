import { mount } from '@vue/test-utils'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { EVENT_CODE } from '@element-plus/constants'
import { useEscapeKeydown } from '../use-escape-keydown'

const dispatchKeydown = (code: string) => {
  document.dispatchEvent(new KeyboardEvent('keydown', { code }))
}

const mountWithHandler = (handler: (e: KeyboardEvent) => void) =>
  mount({
    setup() {
      useEscapeKeydown(handler)
      return () => undefined
    },
  })

describe('useEscapeKeydown', () => {
  afterEach(() => {
    document.body.innerHTML = ''
  })

  it('calls the handler when the escape key is pressed', () => {
    const handler = vi.fn()
    mountWithHandler(handler)

    dispatchKeydown(EVENT_CODE.esc)
    expect(handler).toHaveBeenCalledTimes(1)
  })

  it('ignores non-escape keys', () => {
    const handler = vi.fn()
    mountWithHandler(handler)

    dispatchKeydown(EVENT_CODE.enter)
    expect(handler).not.toHaveBeenCalled()
  })

  it('supports multiple registered handlers for the same keypress', () => {
    const first = vi.fn()
    const second = vi.fn()
    mountWithHandler(first)
    mountWithHandler(second)

    dispatchKeydown(EVENT_CODE.esc)
    expect(first).toHaveBeenCalledTimes(1)
    expect(second).toHaveBeenCalledTimes(1)
  })

  it('stops calling the handler once the component is unmounted', () => {
    const handler = vi.fn()
    const wrapper = mountWithHandler(handler)

    dispatchKeydown(EVENT_CODE.esc)
    expect(handler).toHaveBeenCalledTimes(1)

    wrapper.unmount()
    dispatchKeydown(EVENT_CODE.esc)
    expect(handler).toHaveBeenCalledTimes(1)
  })
})
