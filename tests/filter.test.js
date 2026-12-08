import { jest } from '@jest/globals'
import filter from '../src/filter.js'

describe('filter - Phase 1 selected utility tests', () => {
  test('returns elements whose predicate is truthy', () => {
    const users = [
      { user: 'barney', active: true },
      { user: 'fred', active: false }
    ]

    expect(filter(users, ({ active }) => active)).toEqual([users[0]])
  })

  test('returns an empty array when the input is empty', () => {
    expect(filter([], () => true)).toEqual([])
  })

  test('returns an empty array when no elements match', () => {
    expect(filter([1, 2, 3], () => false)).toEqual([])
  })

  test('passes each value, index, and original array to the predicate', () => {
    const values = ['a', 'b']
    const predicate = jest.fn(() => false)

    filter(values, predicate)

    expect(predicate).toHaveBeenNthCalledWith(1, 'a', 0, values)
    expect(predicate).toHaveBeenNthCalledWith(2, 'b', 1, values)
  })

  test('returns a new array without changing the input', () => {
    const values = [1, 2, 3]

    const result = filter(values, value => value > 1)

    expect(result).toEqual([2, 3])
    expect(result).not.toBe(values)
    expect(values).toEqual([1, 2, 3])
  })
})