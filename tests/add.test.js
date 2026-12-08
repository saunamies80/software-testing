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

  test('case 6: propagates NaN from the augend', () => {
    expect(add(NaN, 4)).toBeNaN()
  })

  test('case 7: propagates NaN from the addend', () => {
    expect(add(4, NaN)).toBeNaN()
  })

  test('case 8: adds positive infinity to a finite number', () => {
    expect(add(Infinity, 4)).toBe(Infinity)
  })

  test('case 9: opposite infinities produce NaN', () => {
    expect(add(Infinity, -Infinity)).toBeNaN()
  })
})