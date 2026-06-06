import { ref } from 'vue'
import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import {
  SIZE_INJECTION_KEY,
  useGlobalSize,
  useSizeProp,
  useSizeProps,
} from '../use-size'

import type { ComponentSize } from '@element-plus/constants'

describe('useSizeProp', () => {
  it('is an optional prop exposed under the `size` key', () => {
    expect(useSizeProp.required).toBe(false)
    expect(useSizeProps.size).toBe(useSizeProp)
  })

  it('validates the value against the allowed component sizes', () => {
    expect(useSizeProp.validator('large')).toBe(true)
    expect(useSizeProp.validator('small')).toBe(true)
    expect(useSizeProp.validator('huge')).toBe(false)
  })
})

describe('useGlobalSize', () => {
  const mountWithSize = (size?: ComponentSize) =>
    mount(
      {
        setup() {
          const globalSize = useGlobalSize()
          return { globalSize }
        },
        render: () => undefined,
      },
      {
        global: {
          provide:
            size === undefined
              ? {}
              : { [SIZE_INJECTION_KEY as symbol]: { size: ref(size) } },
        },
      }
    )

  it('returns the injected size', () => {
    const wrapper = mountWithSize('large')
    expect(wrapper.vm.globalSize).toBe('large')
  })

  it('falls back to an empty string when no size is injected', () => {
    const wrapper = mountWithSize()
    expect(wrapper.vm.globalSize).toBe('')
  })

  it('falls back to an empty string when the injected size is empty', () => {
    const wrapper = mountWithSize('')
    expect(wrapper.vm.globalSize).toBe('')
  })
})
