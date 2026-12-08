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

// The JSDoc does not say what happens when an argument is missing.
// Assumption: a missing argument contributes nothing to the sum (0 is the
// identity of addition), so an empty cart totals 0, and the result is
// still a number as @returns {number} promises.
describe('add – missing inputs', () => {
  test('no arguments returns 0 (empty cart)', () => {
    expect(add()).toBe(0)
  })

  test('missing addend returns the augend', () => {
    expect(add(6)).toBe(6)
  })

  test('missing augend returns the addend', () => {
    expect(add(undefined, 4)).toBe(4)
  })

  test('result is always a number when an argument is missing', () => {
    expect(typeof add()).toBe('number')
    expect(typeof add(6)).toBe('number')
    expect(typeof add(undefined, 4)).toBe('number')
  })
})

// The JSDoc types both parameters as {number} and promises a number back.
// A price must never become a string such as '1.992.50' in the cart.
describe('add – invalid inputs', () => {
  test('NaN as augend returns NaN', () => {
    expect(add(NaN, 4)).toBeNaN()
  })

  test('NaN as addend returns NaN', () => {
    expect(add(6, NaN)).toBeNaN()
  })

  test('numeric string + number returns a number, not concatenated text', () => {
    expect(typeof add('6', 4)).toBe('number')
  })

  test('number + numeric string returns a number, not concatenated text', () => {
    expect(typeof add(6, '4')).toBe('number')
  })

  test('two numeric price strings do not concatenate into "1.992.50"', () => {
    expect(add('1.99', '2.50')).not.toBe('1.992.50')
    expect(typeof add('1.99', '2.50')).toBe('number')
  })

  test('a non-numeric string returns NaN', () => {
    expect(add('abc', 4)).toBeNaN()
  })

  test('an object returns NaN', () => {
    expect(add({}, 4)).toBeNaN()
  })

  test('null does not throw and returns a number', () => {
    expect(() => add(null, 4)).not.toThrow()
    expect(typeof add(null, 4)).toBe('number')
  })

  test('a boolean does not throw and returns a number', () => {
    expect(() => add(true, 4)).not.toThrow()
    expect(typeof add(true, 4)).toBe('number')
  })
})
