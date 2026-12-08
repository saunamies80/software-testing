import isEmpty from '../src/isEmpty.js'

describe('isEmpty - Phase 1 selected utility tests', () => {
  test.each([null, undefined, true, false, 0, 1, NaN])('%p is empty', value => {
    expect(isEmpty(value)).toBe(true)
  })

  test.each(['', [], {}, new Map(), new Set()])('%p is empty', value => {
    expect(isEmpty(value)).toBe(true)
  })

  test.each(['abc', [1, 2, 3], { a: 1 }, new Map([['a', 1]]), new Set([1])])(
    '%p is not empty',
    value => {
      expect(isEmpty(value)).toBe(false)
    }
  )

  test('treats an object with only inherited properties as empty', () => {
    const value = Object.create({ inherited: true })

    expect(isEmpty(value)).toBe(true)
  })

  test('treats an object with an own enumerable property as non-empty', () => {
    expect(isEmpty({ name: 'rye bread' })).toBe(false)
  })
})