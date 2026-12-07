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

  test('case 6: rejects NaN as the number', () => {
    expect(() => clamp(NaN, -5, 5)).toThrow(TypeError)
  })

  test('case 7: rejects missing bounds', () => {
    expect(() => clamp(5, undefined, undefined)).toThrow(TypeError)
  })

  test('case 8: rejects an object as the number', () => {
    expect(() => clamp({ number: 5 }, -5, 5)).toThrow(TypeError)
  })

  test('case 9: handles inverted bounds as planned', () => {
    expect(clamp(5, 10, -5)).toBe(5)
  })

  test('case 10: rejects null as the number', () => {
    expect(() => clamp(null, -5, 10)).toThrow(TypeError)
  })
})