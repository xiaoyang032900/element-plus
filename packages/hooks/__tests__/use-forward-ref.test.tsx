import { defineComponent, h, inject, ref } from 'vue'
import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import {
  FORWARD_REF_INJECTION_KEY,
  useForwardRef,
  useForwardRefDirective,
} from '../use-forward-ref'

import type { ForwardRefInjectionContext } from '../use-forward-ref'

describe('useForwardRef', () => {
  it('provides a setForwardRef that updates the target ref', () => {
    const target = ref<string | null>(null)
    let context: ForwardRefInjectionContext | undefined

    const Child = defineComponent({
      setup() {
        context = inject(FORWARD_REF_INJECTION_KEY)
        return () => undefined
      },
    })

    mount({
      setup() {
        useForwardRef(target)
        return () => h(Child)
      },
    })

    expect(context).toBeTruthy()
    context!.setForwardRef('el')
    expect(target.value).toBe('el')
  })
})

describe('useForwardRefDirective', () => {
  it('forwards the element on mount and update, and clears it on unmount', () => {
    const target = ref<HTMLElement | null>(null)
    const directive = useForwardRefDirective((el) => {
      target.value = el
    })

    const mounted = document.createElement('div')
    directive.mounted!(mounted, {} as any, {} as any, {} as any)
    expect(target.value).toBe(mounted)

    const updated = document.createElement('span')
    directive.updated!(updated, {} as any, {} as any, {} as any)
    expect(target.value).toBe(updated)

    directive.unmounted!({} as any, {} as any, {} as any, {} as any)
    expect(target.value).toBeNull()
  })
})
