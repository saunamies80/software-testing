import words from '../src/words.js'

/*
 * Unit tests for words (risk table: Should, used in Scenario 1: search terms
 * and Scenario 3: product descriptions).
 * Test case IDs WO-01 ... WO-18 refer to the test design table in the report.
 *
 * Test oracle (test plan, assumption 2): the JSDoc of words.
 *   "Splits `string` into an array of its words."
 *   @param {string} [string='']  @param {RegExp|string} [pattern]
 *   @returns {Array}
 *   Examples: words('fred, barney, & pebbles') -> ['fred', 'barney', 'pebbles']
 *             words('fred, barney, & pebbles', /[^, ]+/g)
 *               -> ['fred', 'barney', '&', 'pebbles']
 *
 * Product names and descriptions may contain Finnish characters (assumption 8).
 * Decisions made by the group where the JSDoc is silent:
 *   - numbers count as words ('500 g' -> '500', 'g')
 *   - a hyphen separates words ('luomu-kananmuna' -> 'luomu', 'kananmuna'),
 *     so that a search for 'kananmuna' finds the product
 *   - null is treated as a missing value (as in capitalize, CA-17)
 *   - a number is converted to a string (language rule)
 *
 * Naming follows the test plan: <scenario/condition><ExpectedResult>.
 * Each test follows the Arrange-Act-Assert pattern.
 */

describe('words – documented examples (JSDoc)', () => {
  test('WO-01 defaultPatternSplitsOnPunctuationAndSpaces', () => {
    // Arrange
    const input = 'fred, barney, & pebbles'

    // Act
    const result = words(input)

    // Assert
    expect(result).toEqual(['fred', 'barney', 'pebbles'])
  })

  test('WO-02 customRegExpPatternKeepsAmpersand', () => {
    // Arrange
    const input = 'fred, barney, & pebbles'
    const pattern = /[^, ]+/g

    // Act
    const result = words(input, pattern)

    // Assert
    expect(result).toEqual(['fred', 'barney', '&', 'pebbles'])
  })
})

describe('words – normal values', () => {
  test('WO-03 finnishCharactersInsideWordsAreKept', () => {
    // Arrange
    const input = 'ruisleipä on hyvää'

    // Act
    const result = words(input)

    // Assert
    expect(result).toEqual(['ruisleipä', 'on', 'hyvää'])
  })

  test('WO-04 finnishCharactersAtWordStartAreKept', () => {
    // Arrange
    const input = 'Åland Öljy Äyriäinen'

    // Act
    const result = words(input)

    // Assert
    expect(result).toEqual(['Åland', 'Öljy', 'Äyriäinen'])
  })

  test('WO-05 searchQueryWithPunctuationIsSplit', () => {
    // Arrange
    const input = 'maito,juusto;voi'

    // Act
    const result = words(input)

    // Assert
    expect(result).toEqual(['maito', 'juusto', 'voi'])
  })

  test('WO-06 numbersInDescriptionAreWords', () => {
    // Arrange
    const input = 'Täysjyvä ruisleipä, 500 g'

    // Act
    const result = words(input)

    // Assert
    expect(result).toEqual(['Täysjyvä', 'ruisleipä', '500', 'g'])
  })
})

describe('words – boundary values', () => {
  test('WO-07 singleWordGivesOneWord', () => {
    // Arrange
    const input = 'leipä'

    // Act
    const result = words(input)

    // Assert
    expect(result).toEqual(['leipä'])
  })

  test('WO-08 emptyStringGivesNoWords', () => {
    // Arrange
    const input = ''

    // Act
    const result = words(input)

    // Assert
    expect(result).toEqual([])
  })

  test('WO-09 spacesOnlyGivesNoWords', () => {
    // Arrange
    const input = '   '

    // Act
    const result = words(input)

    // Assert
    expect(result).toEqual([])
  })

  test('WO-10 extraSpacesAreIgnored', () => {
    // Arrange
    const input = '  leipä   maito  '

    // Act
    const result = words(input)

    // Assert
    expect(result).toEqual(['leipä', 'maito'])
  })

  test('WO-11 hyphenatedCompoundIsSplitIntoTwoWords', () => {
    // Arrange
    const input = 'luomu-kananmuna'

    // Act
    const result = words(input)

    // Assert
    expect(result).toEqual(['luomu', 'kananmuna'])
  })

  test('WO-12 punctuationOnlyGivesNoWords', () => {
    // Arrange
    const input = '& - !'

    // Act
    const result = words(input)

    // Assert
    expect(result).toEqual([])
  })
})

describe('words – pattern', () => {
  test('WO-13 stringPatternIsAccepted', () => {
    // Arrange
    const input = 'a-b-c'
    const pattern = '[^-]+'

    // Act
    const result = words(input, pattern)

    // Assert
    expect(result).toEqual(['a', 'b', 'c'])
  })

  test('WO-14 patternWithNoMatchGivesEmptyArray', () => {
    // Arrange
    const input = 'leipä'
    const pattern = /\d+/g

    // Act
    const result = words(input, pattern)

    // Assert
    expect(result).toEqual([])
  })
})

describe('words – missing values', () => {
  test('WO-15 missingArgumentGivesNoWords', () => {
    // Arrange
    // no arguments

    // Act
    const result = words()

    // Assert
    expect(result).toEqual([])
  })

  test('WO-16 undefinedGivesNoWords', () => {
    // Arrange
    const input = undefined

    // Act
    const result = words(input)

    // Assert
    expect(result).toEqual([])
  })

  test('WO-17 nullIsTreatedAsMissingAndGivesNoWords', () => {
    // Arrange
    const input = null

    // Act
    const result = words(input)

    // Assert
    expect(result).toEqual([])
  })
})

describe('words – invalid values', () => {
  test('WO-18 numberIsConvertedToString', () => {
    // Arrange
    const input = 123

    // Act
    const result = words(input)

    // Assert
    expect(result).toEqual(['123'])
  })
})
