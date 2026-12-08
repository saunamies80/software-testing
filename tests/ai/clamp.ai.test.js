import { describe, test, expect } from '@jest/globals'
import clamp from '../../src/clamp.js'

// Oracle: the JSDoc of clamp. "Clamps `number` within the inclusive
// `lower` and `upper` bounds", so the result must satisfy lower <= result <= upper.
// Store context: cart quantity is limited to the range 1–99.
const MIN_QTY = 1
const MAX_QTY = 99

describe('clamp – documented examples', () => {
  test('clamp(-10, -5, 5) returns -5 (below lower bound)', () => {
    expect(clamp(-10, -5, 5)).toBe(-5)
  })

  test('clamp(10, -5, 5) returns 5 (above upper bound)', () => {
    expect(clamp(10, -5, 5)).toBe(5)
  })
})

describe('clamp – normal values (inside the range)', () => {
  test('a typical cart quantity is returned unchanged', () => {
    expect(clamp(3, MIN_QTY, MAX_QTY)).toBe(3)
  })

  test('a mid-range quantity is returned unchanged', () => {
    expect(clamp(50, MIN_QTY, MAX_QTY)).toBe(50)
  })

  test('a value inside a range of negative bounds is returned unchanged', () => {
    expect(clamp(-3, -5, -1)).toBe(-3)
  })

  test('a decimal inside the range is returned unchanged (clamp does not round)', () => {
    expect(clamp(2.5, MIN_QTY, MAX_QTY)).toBe(2.5)
  })
})

describe('clamp – values outside the range', () => {
  test('a quantity of 0 is raised to the lower bound 1', () => {
    expect(clamp(0, MIN_QTY, MAX_QTY)).toBe(MIN_QTY)
  })

  test('a negative quantity is raised to the lower bound 1', () => {
    expect(clamp(-5, MIN_QTY, MAX_QTY)).toBe(MIN_QTY)
  })

  test('a quantity of 150 is lowered to the upper bound 99', () => {
    expect(clamp(150, MIN_QTY, MAX_QTY)).toBe(MAX_QTY)
  })

  test('a very large quantity is lowered to the upper bound 99', () => {
    expect(clamp(1_000_000, MIN_QTY, MAX_QTY)).toBe(MAX_QTY)
  })

  test('Infinity is lowered to the upper bound', () => {
    expect(clamp(Infinity, MIN_QTY, MAX_QTY)).toBe(MAX_QTY)
  })

  test('-Infinity is raised to the lower bound', () => {
    expect(clamp(-Infinity, MIN_QTY, MAX_QTY)).toBe(MIN_QTY)
  })
})

describe('clamp – boundary values', () => {
  test('exactly the lower bound (1) is returned unchanged (inclusive)', () => {
    expect(clamp(1, MIN_QTY, MAX_QTY)).toBe(1)
  })

  test('just above the lower bound (2) is returned unchanged', () => {
    expect(clamp(2, MIN_QTY, MAX_QTY)).toBe(2)
  })

  test('just below the lower bound (0.999) is raised to 1', () => {
    expect(clamp(0.999, MIN_QTY, MAX_QTY)).toBe(MIN_QTY)
  })

  test('exactly the upper bound (99) is returned unchanged (inclusive)', () => {
    expect(clamp(99, MIN_QTY, MAX_QTY)).toBe(99)
  })

  test('just below the upper bound (98) is returned unchanged', () => {
    expect(clamp(98, MIN_QTY, MAX_QTY)).toBe(98)
  })

  test('just above the upper bound (100) is lowered to 99', () => {
    expect(clamp(100, MIN_QTY, MAX_QTY)).toBe(MAX_QTY)
  })

  test('lower and upper bounds equal: any number becomes that value', () => {
    expect(clamp(0, 5, 5)).toBe(5)
    expect(clamp(5, 5, 5)).toBe(5)
    expect(clamp(10, 5, 5)).toBe(5)
  })

  test('result always lies within the inclusive bounds for a sweep of quantities', () => {
    for (let qty = -5; qty <= 105; qty++) {
      const result = clamp(qty, MIN_QTY, MAX_QTY)
      expect(result).toBeGreaterThanOrEqual(MIN_QTY)
      expect(result).toBeLessThanOrEqual(MAX_QTY)
    }
  })
})

// The JSDoc does not say what happens when arguments are missing.
// The only documented guarantee is @returns {number}, so these tests
// assert that contract and that a missing quantity is not turned into a
// valid-looking cart quantity.
describe('clamp – missing inputs', () => {
  test('no arguments at all does not throw and returns a number', () => {
    expect(() => clamp()).not.toThrow()
    expect(typeof clamp()).toBe('number')
  })

  test('missing number returns NaN (nothing to clamp)', () => {
    expect(clamp(undefined, MIN_QTY, MAX_QTY)).toBeNaN()
  })

  test('missing upper bound does not throw and returns a number', () => {
    expect(() => clamp(5, MIN_QTY)).not.toThrow()
    expect(typeof clamp(5, MIN_QTY)).toBe('number')
  })

  test('missing both bounds does not throw and returns a number', () => {
    expect(() => clamp(5)).not.toThrow()
    expect(typeof clamp(5)).toBe('number')
  })
})

// The JSDoc types every parameter as {number}; behaviour for other types
// is undocumented. These tests check the @returns {number} contract and
// that an invalid quantity is not silently accepted as a valid one.
describe('clamp – invalid inputs', () => {
  test('NaN as number returns NaN', () => {
    expect(clamp(NaN, MIN_QTY, MAX_QTY)).toBeNaN()
  })

  test('a non-numeric string as number returns NaN', () => {
    expect(clamp('abc', MIN_QTY, MAX_QTY)).toBeNaN()
  })

  test('an object as number returns NaN', () => {
    expect(clamp({}, MIN_QTY, MAX_QTY)).toBeNaN()
  })

  test('result type is number even for a numeric string input', () => {
    expect(typeof clamp('5', MIN_QTY, MAX_QTY)).toBe('number')
  })

  test('NaN as a bound does not throw and returns a number', () => {
    expect(() => clamp(5, NaN, MAX_QTY)).not.toThrow()
    expect(typeof clamp(5, NaN, MAX_QTY)).toBe('number')
    expect(typeof clamp(5, MIN_QTY, NaN)).toBe('number')
  })

  test('lower bound greater than upper bound does not throw and returns a number', () => {
    expect(() => clamp(50, MAX_QTY, MIN_QTY)).not.toThrow()
    expect(typeof clamp(50, MAX_QTY, MIN_QTY)).toBe('number')
  })
})
