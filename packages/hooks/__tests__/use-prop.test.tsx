import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { useProp } from '../use-prop'

describe('useProp', () => {
  it('returns a computed ref reflecting the given prop value', () => {
    const wrapper = mount(
      {
        props: {
          type: { type: String, default: 'primary' },
        },
        setup() {
          const type = useProp<string>('type')
          return { type }
        },
        render: () => undefined,
      },
      {
        props: { type: 'success' },
      }
    )

    expect(wrapper.vm.type).toBe('success')
  })

  it('reacts to prop updates', async () => {
    const wrapper = mount(
      {
        props: {
          size: { type: String, default: 'default' },
        },
        setup() {
          const size = useProp<string>('size')
          return { size }
        },
        render: () => undefined,
      },
      {
        props: { size: 'small' },
      }
    )

    expect(wrapper.vm.size).toBe('small')
    await wrapper.setProps({ size: 'large' })
    expect(wrapper.vm.size).toBe('large')
  })

  it('returns undefined for an unknown prop name', () => {
    const wrapper = mount({
      setup() {
        const missing = useProp<string>('missing')
        return { missing }
      },
      render: () => undefined,
    })

    expect(wrapper.vm.missing).toBeUndefined()
  })
})
