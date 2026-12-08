import chunk from '../src/chunk.js'

/*
 * Unit tests for chunk (risk table: Should, used in Scenario 1: pagination).
 * Test case IDs CH-01 ... CH-20 refer to the test design table in the report.
 *
 * Test oracle (test plan, assumption 2): the JSDoc of chunk.
 *   "Creates an array of elements split into groups the length of `size`.
 *    If `array` can't be split evenly, the final chunk will be the remaining
 *    elements."  @param {Array} array  @param {number} [size=1]
 *   Examples: chunk(['a','b','c','d'], 2) -> [['a','b'],['c','d']]
 *             chunk(['a','b','c','d'], 3) -> [['a','b','c'],['d']]
 *
 * Page size is 20 products (test plan, assumption 5).
 * Decisions made by the group where the JSDoc is silent:
 *   - size 0 or negative -> [] (groups of that length cannot be formed)
 *   - fractional size is rounded mathematically (2.5 -> 3)
 *   - a string instead of an array -> [] (it is not an {Array})
 *   - a numeric string size follows the language rules ('2' -> 2)
 *
 * Naming follows the test plan: <scenario/condition><ExpectedResult>.
 * Each test follows the Arrange-Act-Assert pattern.
 */

const PAGE_SIZE = 20

// Test data: n product objects with the mandatory fields of assumption 7.
const makeProducts = (n) =>
  Array.from({ length: n }, (_, i) => ({
    name: `Product ${i + 1}`,
    price: 1.99,
    producer: 'Test Farm',
  }))

describe('chunk – documented examples (JSDoc)', () => {
  test('CH-01 fourItemsSizeTwoGivesTwoFullChunks', () => {
    // Arrange
    const array = ['a', 'b', 'c', 'd']
    const size = 2

    // Act
    const result = chunk(array, size)

    // Assert
    expect(result).toEqual([['a', 'b'], ['c', 'd']])
  })

  test('CH-02 fourItemsSizeThreeGivesRemainderInLastChunk', () => {
    // Arrange
    const array = ['a', 'b', 'c', 'd']
    const size = 3

    // Act
    const result = chunk(array, size)

    // Assert
    expect(result).toEqual([['a', 'b', 'c'], ['d']])
  })
})

describe('chunk – normal values', () => {
  test('CH-03 fortyProductsPageSizeTwentyGivesTwoFullPages', () => {
    // Arrange
    const products = makeProducts(40)
    const size = PAGE_SIZE

    // Act
    const result = chunk(products, size)

    // Assert
    expect(result.map((page) => page.length)).toEqual([20, 20])
    expect(result.flat()).toEqual(products)
  })

  test('CH-04 fortyFiveProductsGivesPartialLastPage', () => {
    // Arrange
    const products = makeProducts(45)
    const size = PAGE_SIZE

    // Act
    const result = chunk(products, size)

    // Assert
    expect(result.map((page) => page.length)).toEqual([20, 20, 5])
    expect(result.flat()).toEqual(products)
  })

  test('CH-05 missingSizeUsesDefaultOne', () => {
    // Arrange
    const array = [1, 2, 3]

    // Act
    const result = chunk(array)

    // Assert
    expect(result).toEqual([[1], [2], [3]])
  })

  test('CH-20 originalArrayIsNotModified', () => {
    // Arrange
    const products = makeProducts(45)
    const copy = [...products]

    // Act
    const result = chunk(products, PAGE_SIZE)

    // Assert
    expect(products).toEqual(copy)
    expect(result).not.toBe(products)
  })
})

describe('chunk – boundary values', () => {
  test('CH-06 exactlyOnePageOfProductsGivesOnePage', () => {
    // Arrange
    const products = makeProducts(20)
    const size = PAGE_SIZE

    // Act
    const result = chunk(products, size)

    // Assert
    expect(result).toEqual([products])
  })

  test('CH-07 onePageAndOneProductGivesTwoPages', () => {
    // Arrange
    const products = makeProducts(21)
    const size = PAGE_SIZE

    // Act
    const result = chunk(products, size)

    // Assert
    expect(result.map((page) => page.length)).toEqual([20, 1])
    expect(result.flat()).toEqual(products)
  })

  test('CH-08 oneProductLessThanPageGivesOnePage', () => {
    // Arrange
    const products = makeProducts(19)
    const size = PAGE_SIZE

    // Act
    const result = chunk(products, size)

    // Assert
    expect(result).toEqual([products])
  })

  test('CH-09 singleProductGivesOnePage', () => {
    // Arrange
    const products = makeProducts(1)
    const size = PAGE_SIZE

    // Act
    const result = chunk(products, size)

    // Assert
    expect(result).toEqual([products])
  })

  test('CH-10 noProductsGivesNoPages', () => {
    // Arrange
    const products = []
    const size = PAGE_SIZE

    // Act
    const result = chunk(products, size)

    // Assert
    expect(result).toEqual([])
  })

  test('CH-11 sizeLargerThanArrayGivesOneChunk', () => {
    // Arrange
    const array = [1, 2, 3]
    const size = 10

    // Act
    const result = chunk(array, size)

    // Assert
    expect(result).toEqual([[1, 2, 3]])
  })
})

describe('chunk – missing values', () => {
  test('CH-15 missingArrayGivesEmptyArray', () => {
    // Arrange
    // no arguments

    // Act
    const result = chunk()

    // Assert
    expect(result).toEqual([])
  })

  test('CH-16 nullArrayGivesEmptyArray', () => {
    // Arrange
    const array = null
    const size = 2

    // Act
    const result = chunk(array, size)

    // Assert
    expect(result).toEqual([])
  })

  test('CH-17 undefinedSizeUsesDefaultOne', () => {
    // Arrange
    const array = ['a', 'b']
    const size = undefined

    // Act
    const result = chunk(array, size)

    // Assert
    expect(result).toEqual([['a'], ['b']])
  })
})

describe('chunk – invalid values', () => {
  test('CH-12 zeroSizeGivesEmptyArray', () => {
    // Arrange
    const array = [1, 2, 3]
    const size = 0

    // Act
    const result = chunk(array, size)

    // Assert
    expect(result).toEqual([])
  })

  test('CH-13 negativeSizeGivesEmptyArray', () => {
    // Arrange
    const array = [1, 2, 3]
    const size = -1

    // Act
    const result = chunk(array, size)

    // Assert
    expect(result).toEqual([])
  })

  test('CH-14 fractionalSizeIsRoundedMathematically', () => {
    // Arrange
    const array = ['a', 'b', 'c', 'd']
    const size = 2.5

    // Act
    const result = chunk(array, size)

    // Assert
    expect(result).toEqual([['a', 'b', 'c'], ['d']])
  })

  test('CH-18 numericStringSizeIsConverted', () => {
    // Arrange
    const array = ['a', 'b', 'c', 'd']
    const size = '2'

    // Act
    const result = chunk(array, size)

    // Assert
    expect(result).toEqual([['a', 'b'], ['c', 'd']])
  })

  test('CH-19 stringInsteadOfArrayGivesEmptyArray', () => {
    // Arrange
    const array = 'abcd'
    const size = 2

    // Act
    const result = chunk(array, size)

    // Assert
    expect(result).toEqual([])
  })
})
