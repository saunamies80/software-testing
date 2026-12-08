import get from '../src/get.js'

describe('get - Phase 1 selected utility tests', () => {
  const object = { a: [{ b: { c: 3 } }] }

  test('gets a nested value using a dot and bracket path', () => {
    expect(get(object, 'a[0].b.c')).toBe(3)
  })

  test('gets a nested value using an array path', () => {
    expect(get(object, ['a', '0', 'b', 'c'])).toBe(3)
  })

  test('returns the default when a path does not resolve', () => {
    expect(get(object, 'a.b.c', 'default')).toBe('default')
  })

  test('returns the default when the resolved value is undefined', () => {
    expect(get({ a: undefined }, 'a', 'default')).toBe('default')
  })

  test('returns null instead of the default when the resolved value is null', () => {
    expect(get({ a: null }, 'a', 'default')).toBeNull()
  })

  test('preserves falsy resolved values', () => {
    expect(get({ zero: 0, no: false, empty: '' }, 'zero', 'default')).toBe(0)
    expect(get({ zero: 0, no: false, empty: '' }, 'no', 'default')).toBe(false)
    expect(get({ zero: 0, no: false, empty: '' }, 'empty', 'default')).toBe('')
  })

  test('returns the default when the object is nullish', () => {
    expect(get(null, 'a.b', 'default')).toBe('default')
  })
})