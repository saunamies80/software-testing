import ceil from '../src/ceil.js'

/*
 * Unit tests for ceil (risk table: Must, used in Scenarios 2–3).
 * Test case IDs CE-01 ... CE-20 refer to the test design table in the report.
 *
 * Test oracle (test plan, assumption 2): the JSDoc of ceil.
 *   "Computes `number` rounded up to `precision`."
 *   @param {number} number  @param {number} [precision=0]  @returns {number}
 *   Examples: ceil(4.006) -> 5, ceil(6.004, 2) -> 6.01, ceil(6040, -2) -> 6100
 *
 * Where the JSDoc gives no example, the JavaScript language's own numeric
 * conversion is used for non-number inputs, as with toNumber (group decision).
 * CE-13: 0.1 + 0.2 is 0.30000000000000004 in JavaScript, which is above 0.30,
 * so rounding it up to cents gives 0.31 by the JSDoc. This is correct
 * behaviour for ceil, but it shows that the shop must not apply ceil
 * directly to summed float prices.
 *
 * Naming follows the test plan: <scenario/condition><ExpectedResult>.
 * Each test follows the Arrange-Act-Assert pattern.
 */

describe('ceil – documented examples (JSDoc)', () => {
  test('CE-01 defaultPrecisionRoundsUpToInteger', () => {
    // Arrange
    const number = 4.006

    // Act
    const result = ceil(number)

    // Assert
    expect(result).toBe(5)
  })

  test('CE-02 precisionTwoRoundsUpToCents', () => {
    // Arrange
    const number = 6.004
    const precision = 2

    // Act
    const result = ceil(number, precision)

    // Assert
    expect(result).toBe(6.01)
  })

  test('CE-03 negativePrecisionRoundsUpToHundreds', () => {
    // Arrange
    const number = 6040
    const precision = -2

    // Act
    const result = ceil(number, precision)

    // Assert
    expect(result).toBe(6100)
  })
})

describe('ceil – normal values', () => {
  test('CE-04 positiveDecimalRoundsUpToNextInteger', () => {
    // Arrange
    const number = 4.2

    // Act
    const result = ceil(number)

    // Assert
    expect(result).toBe(5)
  })

  test('CE-05 negativeDecimalRoundsTowardsZero', () => {
    // Arrange
    const number = -4.2

    // Act
    const result = ceil(number)

    // Assert
    expect(result).toBe(-4)
  })

  test('CE-06 priceWithThreeDecimalsRoundsUpToCents', () => {
    // Arrange
    const number = 12.501
    const precision = 2

    // Act
    const result = ceil(number, precision)

    // Assert
    expect(result).toBe(12.51)
  })

  test('CE-07 priceWithTwoDecimalsStaysUnchanged', () => {
    // Arrange
    const number = 12.5
    const precision = 2

    // Act
    const result = ceil(number, precision)

    // Assert
    expect(result).toBe(12.5)
  })
})

describe('ceil – boundary values', () => {
  test('CE-08 integerStaysUnchanged', () => {
    // Arrange
    const number = 5

    // Act
    const result = ceil(number)

    // Assert
    expect(result).toBe(5)
  })

  test('CE-09 zeroStaysZero', () => {
    // Arrange
    const number = 0

    // Act
    const result = ceil(number)

    // Assert
    expect(result).toBe(0)
  })

  test('CE-10 slightlyAboveIntegerRoundsUp', () => {
    // Arrange
    const number = 4.000001

    // Act
    const result = ceil(number)

    // Assert
    expect(result).toBe(5)
  })

  test('CE-11 tenthOfCentRoundsUpToOneCent', () => {
    // Arrange
    const number = 0.001
    const precision = 2

    // Act
    const result = ceil(number, precision)

    // Assert
    expect(result).toBe(0.01)
  })

  test('CE-12 explicitZeroPrecisionEqualsDefault', () => {
    // Arrange
    const number = 4.2
    const precision = 0

    // Act
    const result = ceil(number, precision)

    // Assert
    expect(result).toBe(5)
  })

  test('CE-13 floatingPointSumAboveCentRoundsUpToNextCent', () => {
    // Arrange
    const number = 0.1 + 0.2
    const precision = 2

    // Act
    const result = ceil(number, precision)

    // Assert
    expect(result).toBe(0.31)
  })

  test('CE-17 infinityReturnsInfinity', () => {
    // Arrange
    const number = Infinity

    // Act
    const result = ceil(number)

    // Assert
    expect(result).toBe(Infinity)
  })
})

describe('ceil – missing values', () => {
  test('CE-14 missingNumberReturnsNaN', () => {
    // Arrange
    // no arguments

    // Act
    const result = ceil()

    // Assert
    expect(result).toBeNaN()
  })

  test('CE-15 missingPrecisionUsesDefaultZero', () => {
    // Arrange
    const number = 4.2
    const precision = undefined

    // Act
    const result = ceil(number, precision)

    // Assert
    expect(result).toBe(5)
  })
})

describe('ceil – invalid values', () => {
  test('CE-16 nanReturnsNaN', () => {
    // Arrange
    const number = NaN

    // Act
    const result = ceil(number)

    // Assert
    expect(result).toBeNaN()
  })

  test('CE-18 numericStringIsConvertedAndRoundedUp', () => {
    // Arrange
    const number = '4.2'

    // Act
    const result = ceil(number)

    // Assert
    expect(result).toBe(5)
  })

  test('CE-19 nullIsConvertedToZero', () => {
    // Arrange
    const number = null

    // Act
    const result = ceil(number)

    // Assert
    expect(result).toBe(0)
  })

  test('CE-20 nonNumericStringReturnsNaN', () => {
    // Arrange
    const number = 'abc'

    // Act
    const result = ceil(number)

    // Assert
    expect(result).toBeNaN()
  })
})
