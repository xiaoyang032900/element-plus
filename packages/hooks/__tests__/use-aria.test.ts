import { describe, expect, it } from 'vitest'
import { ariaProps, useAriaProps } from '../use-aria'

describe('ariaProps', () => {
  it('exposes the expected aria prop definitions', () => {
    expect(Object.keys(ariaProps)).toEqual([
      'ariaLabel',
      'ariaOrientation',
      'ariaControls',
    ])
  })

  it('constrains ariaOrientation to the allowed values', () => {
    expect(ariaProps.ariaOrientation.validator('horizontal')).toBe(true)
    expect(ariaProps.ariaOrientation.validator('vertical')).toBe(true)
    expect(ariaProps.ariaOrientation.validator('diagonal')).toBe(false)
  })
})

describe('useAriaProps', () => {
  it('picks only the requested aria props', () => {
    const picked = useAriaProps(['ariaLabel', 'ariaControls'])
    expect(Object.keys(picked)).toEqual(['ariaLabel', 'ariaControls'])
    expect(picked.ariaLabel).toBe(ariaProps.ariaLabel)
    expect(picked.ariaControls).toBe(ariaProps.ariaControls)
  })

  it('returns an empty object when no props are requested', () => {
    expect(useAriaProps([])).toEqual({})
  })

  it('returns a single prop when only one is requested', () => {
    const picked = useAriaProps(['ariaOrientation'])
    expect(Object.keys(picked)).toEqual(['ariaOrientation'])
    expect(picked.ariaOrientation).toBe(ariaProps.ariaOrientation)
  })
})
