import capitalize from '../src/capitalize.js'

/*
 * Unit tests for capitalize (risk table: Should, used in Scenario 3:
 * product descriptions start with an upper-case letter).
 * Test case IDs CA-01 ... CA-20 refer to the test design table in the report.
 *
 * Test oracle (test plan, assumption 2): the JSDoc of capitalize.
 *   "Converts the first character of `string` to upper case and the
 *    remaining to lower case."
 *   @param {string} [string='']  @returns {string}
 *   Example: capitalize('FRED') -> 'Fred'
 *
 * Product names and descriptions may contain Finnish characters (assumption 8).
 * Decisions made by the group where the JSDoc is silent or does not match
 * the store's needs:
 *   - CA-14: a leading space is skipped and the first letter is capitalized
 *     (' leipä' -> ' Leipä'). This follows the store requirement "the first
 *     word starts with an upper-case letter" rather than the JSDoc wording
 *     "first character".
 *   - CA-17: null is treated as a missing value and gives ''.
 *   - CA-18: a number is converted to a string (language rule).
 * CA-19 and CA-20 document behaviour that matches the JSDoc but matters for
 * the store: only the first sentence is capitalized, and words after the
 * first are lower-cased even if they are proper nouns.
 *
 * Naming follows the test plan: <scenario/condition><ExpectedResult>.
 * Each test follows the Arrange-Act-Assert pattern.
 */

describe('capitalize – documented examples (JSDoc)', () => {
  test('CA-01 upperCaseWordBecomesCapitalized', () => {
    // Arrange
    const input = 'FRED'

    // Act
    const result = capitalize(input)

    // Assert
    expect(result).toBe('Fred')
  })
})

describe('capitalize – normal values', () => {
  test('CA-02 lowerCaseWordGetsCapitalFirstLetter', () => {
    // Arrange
    const input = 'fred'

    // Act
    const result = capitalize(input)

    // Assert
    expect(result).toBe('Fred')
  })

  test('CA-03 mixedCaseWordIsNormalized', () => {
    // Arrange
    const input = 'fRED'

    // Act
    const result = capitalize(input)

    // Assert
    expect(result).toBe('Fred')
  })

  test('CA-04 productDescriptionGetsCapitalFirstLetter', () => {
    // Arrange
    const input = 'ruisleipä on hyvää'

    // Act
    const result = capitalize(input)

    // Assert
    expect(result).toBe('Ruisleipä on hyvää')
  })

  test('CA-05 upperCaseDescriptionBecomesSentenceCase', () => {
    // Arrange
    const input = 'TUORE MAITO'

    // Act
    const result = capitalize(input)

    // Assert
    expect(result).toBe('Tuore maito')
  })
})

describe('capitalize – Finnish characters (assumption 8)', () => {
  test('CA-06 lowerCaseAeAtStartBecomesUpperCase', () => {
    // Arrange
    const input = 'äidin leipä'

    // Act
    const result = capitalize(input)

    // Assert
    expect(result).toBe('Äidin leipä')
  })

  test('CA-07 upperCaseWordStartingWithOeIsCapitalized', () => {
    // Arrange
    const input = 'ÖLJY'

    // Act
    const result = capitalize(input)

    // Assert
    expect(result).toBe('Öljy')
  })

  test('CA-08 lowerCaseAaAtStartBecomesUpperCase', () => {
    // Arrange
    const input = 'åland cheese'

    // Act
    const result = capitalize(input)

    // Assert
    expect(result).toBe('Åland cheese')
  })
})

describe('capitalize – boundary values', () => {
  test('CA-09 singleLowerCaseLetterBecomesUpperCase', () => {
    // Arrange
    const input = 'a'

    // Act
    const result = capitalize(input)

    // Assert
    expect(result).toBe('A')
  })

  test('CA-10 singleUpperCaseLetterStaysUpperCase', () => {
    // Arrange
    const input = 'A'

    // Act
    const result = capitalize(input)

    // Assert
    expect(result).toBe('A')
  })

  test('CA-11 emptyStringStaysEmpty', () => {
    // Arrange
    const input = ''

    // Act
    const result = capitalize(input)

    // Assert
    expect(result).toBe('')
  })

  test('CA-12 alreadyCapitalizedWordStaysUnchanged', () => {
    // Arrange
    const input = 'Fred'

    // Act
    const result = capitalize(input)

    // Assert
    expect(result).toBe('Fred')
  })

  test('CA-13 stringStartingWithDigitIsNotChanged', () => {
    // Arrange
    const input = '1 kg perunoita'

    // Act
    const result = capitalize(input)

    // Assert
    expect(result).toBe('1 kg perunoita')
  })

  test('CA-14 leadingSpaceIsSkippedAndFirstLetterCapitalized', () => {
    // Arrange
    const input = ' leipä'

    // Act
    const result = capitalize(input)

    // Assert
    expect(result).toBe(' Leipä')
  })

  test('CA-19 onlyTheFirstSentenceIsCapitalized', () => {
    // Arrange
    const input = 'hyvää. tuoretta.'

    // Act
    const result = capitalize(input)

    // Assert
    expect(result).toBe('Hyvää. tuoretta.')
  })

  test('CA-20 companyNameAfterFirstWordIsLowerCased', () => {
    // Arrange
    const input = 'valio Oy'

    // Act
    const result = capitalize(input)

    // Assert
    expect(result).toBe('Valio oy')
  })
})

describe('capitalize – missing values', () => {
  test('CA-15 missingArgumentReturnsEmptyString', () => {
    // Arrange
    // no arguments

    // Act
    const result = capitalize()

    // Assert
    expect(result).toBe('')
  })

  test('CA-16 undefinedReturnsEmptyString', () => {
    // Arrange
    const input = undefined

    // Act
    const result = capitalize(input)

    // Assert
    expect(result).toBe('')
  })

  test('CA-17 nullIsTreatedAsMissingAndReturnsEmptyString', () => {
    // Arrange
    const input = null

    // Act
    const result = capitalize(input)

    // Assert
    expect(result).toBe('')
  })
})

describe('capitalize – invalid values', () => {
  test('CA-18 numberIsConvertedToString', () => {
    // Arrange
    const input = 123

    // Act
    const result = capitalize(input)

    // Assert
    expect(result).toBe('123')
  })
})
