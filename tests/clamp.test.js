import clamp from '../src/clamp.js'

describe('clamp - Phase 1 planned test cases', () => {
  test('case 1: leaves a number within the bounds unchanged', () => {
    expect(clamp(0, -5, 5)).toBe(0)
  })

  test('case 2: clamps a number above the upper bound', () => {
    expect(clamp(10, -5, 5)).toBe(5)
  })

  test('case 3: clamps a number below the lower bound', () => {
    expect(clamp(-10, -5, 5)).toBe(-5)
  })

  test('case 4: leaves a number equal to the upper bound unchanged', () => {
    expect(clamp(5, -5, 5)).toBe(5)
  })

  test('case 5: leaves a number equal to the lower bound unchanged', () => {
    expect(clamp(-5, -5, 5)).toBe(-5)
  })

  test('case 6: preserves a decimal within the bounds', () => {
    expect(clamp(2.5, 0, 5)).toBe(2.5)
  })

  test('case 7: clamps a decimal below the lower bound', () => {
    expect(clamp(0.5, 1, 2)).toBe(1)
  })

  test('case 8: clamps a decimal above the upper bound', () => {
    expect(clamp(2.5, 1, 2)).toBe(2)
  })

  test('case 9: preserves a number within negative bounds', () => {
    expect(clamp(-3, -5, -1)).toBe(-3)
  })

  test('case 10: returns the shared value when both bounds are equal', () => {
    expect(clamp(0, 5, 5)).toBe(5)
  })
})