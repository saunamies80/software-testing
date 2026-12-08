import { describe, test, expect } from '@jest/globals'
import add from '../../src/add.js'

// Oracle: the JSDoc of add. "Adds two numbers" and @returns {number} the total.
// Store context: row totals and cart total in euros with two decimals.
// add does not promise rounding, so euro sums are compared with
// toBeCloseTo(expected, 2), i.e. to the nearest cent.

describe('add – documented example', () => {
  test('add(6, 4) returns 10', () => {
    expect(add(6, 4)).toBe(10)
  })
})

describe('add – normal values', () => {
  test('adds two positive integers', () => {
    expect(add(2, 3)).toBe(5)
  })

  test('adds two euro prices with two decimals', () => {
    expect(add(2.49, 3.75)).toBeCloseTo(6.24, 2)
  })

  test('adds row totals into a cart total', () => {
    const rows = [1.99, 4.5, 12.35]
    const total = rows.reduce((sum, row) => add(sum, row), 0)
    expect(total).toBeCloseTo(18.84, 2)
  })

  test('classic floating-point case 0.1 + 0.2 equals 0.30 to the cent', () => {
    expect(add(0.1, 0.2)).toBeCloseTo(0.3, 2)
  })

  test('is commutative', () => {
    expect(add(1.25, 8.4)).toBe(add(8.4, 1.25))
  })

  test('adds a negative number (e.g. a discount)', () => {
    expect(add(10, -2.5)).toBeCloseTo(7.5, 2)
  })

  test('adds two negative numbers', () => {
    expect(add(-3, -4)).toBe(-7)
  })

  test('result is of type number', () => {
    expect(typeof add(1.5, 2.5)).toBe('number')
  })
})

describe('add – boundary values', () => {
  test('adding zero returns the other number (0 + x)', () => {
    expect(add(0, 4.99)).toBe(4.99)
  })

  test('adding zero returns the other number (x + 0)', () => {
    expect(add(4.99, 0)).toBe(4.99)
  })

  test('0 + 0 is 0', () => {
    expect(add(0, 0)).toBe(0)
  })

  test('smallest price unit: 0.01 + 0.01 is 0.02', () => {
    expect(add(0.01, 0.01)).toBeCloseTo(0.02, 2)
  })

  test('opposite numbers sum to 0 (full refund of a row)', () => {
    expect(add(5.99, -5.99)).toBeCloseTo(0, 2)
  })

  test('a large cart total stays exact to the cent', () => {
    expect(add(99999.99, 0.01)).toBeCloseTo(100000, 2)
  })

  test('largest safe integers add exactly', () => {
    expect(add(Number.MAX_SAFE_INTEGER - 1, 1)).toBe(Number.MAX_SAFE_INTEGER)
  })

  test('overflow beyond MAX_VALUE gives Infinity', () => {
    expect(add(Number.MAX_VALUE, Number.MAX_VALUE)).toBe(Infinity)
  })

  test('Infinity + a number is Infinity', () => {
    expect(add(Infinity, 1)).toBe(Infinity)
  })

  test('Infinity + -Infinity is NaN', () => {
    expect(add(Infinity, -Infinity)).toBeNaN()
  })
})

describe('add – NaN numeric values', () => {
  test('NaN as augend returns NaN', () => {
    expect(add(NaN, 4)).toBeNaN()
  })

  test('NaN as addend returns NaN', () => {
    expect(add(6, NaN)).toBeNaN()
  })
})