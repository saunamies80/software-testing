import add from '../src/add.js'

describe('add - Phase 1 planned test cases', () => {
  test('case 1: adds two positive numbers', () => {
    expect(add(6, 4)).toBe(10)
  })

  test('case 2: adds two negative numbers', () => {
    expect(add(-6, -4)).toBe(-10)
  })

  test('case 3: adds a negative and a positive number', () => {
    expect(add(-5, 15)).toBe(10)
  })

  test('case 4: adds zero', () => {
    expect(add(3, 0)).toBe(3)
  })

  test('case 5: adds floating-point numbers', () => {
    expect(add(1.5, 2.5)).toBe(4.0)
  })

  test('case 6: returns NaN when the addend is missing', () => {
    expect(add(3, undefined)).toBeNaN()
  })

  test('case 7: rejects non-numeric strings', () => {
    expect(() => add('apple', 'orange')).toThrow(TypeError)
  })

  test('case 8: returns NaN for null values', () => {
    expect(add(null, null)).toBeNaN()
  })

  test('case 9: rejects object values', () => {
    expect(() => add({}, {})).toThrow(TypeError)
  })
})