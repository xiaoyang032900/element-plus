import { describe, expect, it } from 'vitest'
import { easeInOutCubic } from '../easings'

describe('easeInOutCubic', () => {
  it('returns the begin value at the start of the duration', () => {
    expect(easeInOutCubic(0, 0, 100, 1000)).toBe(0)
    expect(easeInOutCubic(0, 50, 100, 1000)).toBe(50)
  })

  it('returns the end value at the end of the duration', () => {
    expect(easeInOutCubic(1000, 0, 100, 1000)).toBe(100)
    expect(easeInOutCubic(1000, 50, 150, 1000)).toBe(150)
  })

  it('returns the midpoint value at half the duration', () => {
    expect(easeInOutCubic(500, 0, 100, 1000)).toBe(50)
  })

  it('uses the cubic-in branch for the first half of the duration', () => {
    // t / (d / 2) < 1 → accelerating segment
    expect(easeInOutCubic(250, 0, 100, 1000)).toBeCloseTo(6.25)
  })

  it('uses the cubic-out branch for the second half of the duration', () => {
    // t / (d / 2) >= 1 → decelerating segment, symmetric to the in branch
    expect(easeInOutCubic(750, 0, 100, 1000)).toBeCloseTo(93.75)
  })

  it('is symmetric around the midpoint', () => {
    const first = easeInOutCubic(250, 0, 100, 1000)
    const second = easeInOutCubic(750, 0, 100, 1000)
    expect(first + second).toBeCloseTo(100)
  })
})
