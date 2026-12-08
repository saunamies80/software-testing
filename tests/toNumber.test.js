import toNumber from '../src/toNumber.js'

/*
 * Unit tests for toNumber (risk table: Must, used in Scenarios 1–3).
 * Test case IDs TN-01 ... TN-30 refer to the test design table in the report.
 *
 * Test oracle (test plan, assumption 2): the JSDoc of toNumber.
 *   "Converts `value` to a number."  @param {*} value  @returns {number}
 *   Examples: 3.2 -> 3.2, Number.MIN_VALUE -> 5e-324,
 *             Infinity -> Infinity, '3.2' -> 3.2
 *
 * Where the JSDoc gives no example, the JavaScript language's own numeric
 * conversion (Number(value)) is used as the reference, because all four
 * JSDoc examples agree with it. This is an addition to the test plan.
 * Decisions made by the group:
 *   - '' and null follow the language rules and give 0. Rejecting an empty
 *     price field is the front-end's validation task, not toNumber's.
 *   - Symbol(): Number() would throw, but the JSDoc promises to accept any
 *     value and to return a number, so NaN is expected (JSDoc wins).
 *
 * Naming follows the test plan: <scenario/condition><ExpectedResult>.
 * Each test follows the Arrange-Act-Assert pattern.
 *
 */

describe('toNumber – documented examples (JSDoc)', () => {
  test('TN-01 decimalNumberReturnsSameNumber', () => {
    // Arrange
    const input = 3.2

    // Act
    const result = toNumber(input)

    // Assert
    expect(result).toBe(3.2)
  })

  test('TN-02 minValueReturnsMinValue', () => {
    // Arrange
    const input = Number.MIN_VALUE

    // Act
    const result = toNumber(input)

    // Assert
    expect(result).toBe(5e-324)
  })

  test('TN-03 infinityReturnsInfinity', () => {
    // Arrange
    const input = Infinity

    // Act
    const result = toNumber(input)

    // Assert
    expect(result).toBe(Infinity)
  })

  test('TN-04 decimalStringReturnsNumber', () => {
    // Arrange
    const input = '3.2'

    // Act
    const result = toNumber(input)

    // Assert
    expect(result).toBe(3.2)
  })
})

describe('toNumber – normal values', () => {
  test('TN-05 zeroReturnsZero', () => {
    // Arrange
    const input = 0

    // Act
    const result = toNumber(input)

    // Assert
    expect(result).toBe(0)
  })

  test('TN-06 negativeNumberReturnsSameNumber', () => {
    // Arrange
    const input = -1

    // Act
    const result = toNumber(input)

    // Assert
    expect(result).toBe(-1)
  })

  test('TN-07 priceStringWithTwoDecimalsReturnsNumber', () => {
    // Arrange
    const input = '12.50'

    // Act
    const result = toNumber(input)

    // Assert
    expect(result).toBe(12.5)
  })

  test('TN-08 priceStringWithSurroundingSpacesReturnsNumber', () => {
    // Arrange
    const input = '  12.50  '

    // Act
    const result = toNumber(input)

    // Assert
    expect(result).toBe(12.5)
  })
})

describe('toNumber – boundary values', () => {
  test('TN-25 negativeZeroKeepsItsSign', () => {
    // Arrange
    const input = -0

    // Act
    const result = toNumber(input)

    // Assert
    expect(result).toBe(-0)
  })

  test('TN-26 nanReturnsNaN', () => {
    // Arrange
    const input = NaN

    // Act
    const result = toNumber(input)

    // Assert
    expect(result).toBeNaN()
  })

  test('TN-27 smallestPriceStringReturnsOneCent', () => {
    // Arrange
    const input = '0.01'

    // Act
    const result = toNumber(input)

    // Assert
    expect(result).toBe(0.01)
  })

  test('TN-28 negativePriceStringReturnsNegativeNumber', () => {
    // Arrange
    const input = '-12.50'

    // Act
    const result = toNumber(input)

    // Assert
    expect(result).toBe(-12.5)
  })

  test('TN-29 maxSafeIntegerReturnsSameNumber', () => {
    // Arrange
    const input = Number.MAX_SAFE_INTEGER

    // Act
    const result = toNumber(input)

    // Assert
    expect(result).toBe(9007199254740991)
  })

  test('TN-30 whitespaceOnlyStringReturnsZero', () => {
    // Arrange
    const input = '   '

    // Act
    const result = toNumber(input)

    // Assert
    expect(result).toBe(0)
  })
})

describe('toNumber – other numeric string formats', () => {
  test('TN-09 exponentStringReturnsNumber', () => {
    // Arrange
    const input = '1e3'

    // Act
    const result = toNumber(input)

    // Assert
    expect(result).toBe(1000)
  })

  test('TN-10 binaryStringReturnsNumber', () => {
    // Arrange
    const input = '0b101'

    // Act
    const result = toNumber(input)

    // Assert
    expect(result).toBe(5)
  })

  test('TN-11 octalStringReturnsNumber', () => {
    // Arrange
    const input = '0o17'

    // Act
    const result = toNumber(input)

    // Assert
    expect(result).toBe(15)
  })

  test('TN-12 hexStringReturnsNumber', () => {
    // Arrange
    const input = '0x1A'

    // Act
    const result = toNumber(input)

    // Assert
    expect(result).toBe(26)
  })

  test('TN-13 signedHexStringReturnsNaN', () => {
    // Arrange
    const input = '-0x1A'

    // Act
    const result = toNumber(input)

    // Assert
    expect(result).toBeNaN()
  })
})

describe('toNumber – invalid price strings', () => {
  test('TN-14 priceStringWithCommaSeparatorReturnsNaN', () => {
    // Arrange
    const input = '12,50'

    // Act
    const result = toNumber(input)

    // Assert
    expect(result).toBeNaN()
  })

  test('TN-15 nonNumericStringReturnsNaN', () => {
    // Arrange
    const input = 'abc'

    // Act
    const result = toNumber(input)

    // Assert
    expect(result).toBeNaN()
  })

  test('TN-16 emptyStringReturnsZero', () => {
    // Arrange
    const input = ''

    // Act
    const result = toNumber(input)

    // Assert
    expect(result).toBe(0)
  })
})

describe('toNumber – missing values', () => {
  test('TN-17 undefinedReturnsNaN', () => {
    // Arrange
    const input = undefined

    // Act
    const result = toNumber(input)

    // Assert
    expect(result).toBeNaN()
  })

  test('TN-18 nullReturnsZero', () => {
    // Arrange
    const input = null

    // Act
    const result = toNumber(input)

    // Assert
    expect(result).toBe(0)
  })
})

describe('toNumber – other types', () => {
  test('TN-19 trueReturnsOne', () => {
    // Arrange
    const input = true

    // Act
    const result = toNumber(input)

    // Assert
    expect(result).toBe(1)
  })

  test('TN-20 emptyArrayReturnsZero', () => {
    // Arrange
    const input = []

    // Act
    const result = toNumber(input)

    // Assert
    expect(result).toBe(0)
  })

  test('TN-21 singleElementArrayReturnsElement', () => {
    // Arrange
    const input = [5]

    // Act
    const result = toNumber(input)

    // Assert
    expect(result).toBe(5)
  })

  test('TN-22 emptyObjectReturnsNaN', () => {
    // Arrange
    const input = {}

    // Act
    const result = toNumber(input)

    // Assert
    expect(result).toBeNaN()
  })

  test('TN-23 objectWithValueOfReturnsValueOfResult', () => {
    // Arrange
    const input = { valueOf: () => 7 }

    // Act
    const result = toNumber(input)

    // Assert
    expect(result).toBe(7)
  })

  test('TN-24 symbolReturnsNaNInsteadOfThrowing', () => {
    // Arrange
    const input = Symbol('price')

    // Act
    const result = toNumber(input)

    // Assert
    expect(result).toBeNaN()
  })
})
