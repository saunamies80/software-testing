# Test design: toNumber

Oracle: JSDoc (assumption 2); where the JSDoc is silent, JavaScript's Number() conversion. Group decisions: '' and null → 0, Symbol → NaN.

| Test Case | Purpose | Parameters | Expected Result | Scenario |
|---|---|---|---|---|
| TN-01 decimalNumberReturnsSameNumber | JSDoc example: a number is returned unchanged | `3.2` | 3.2 | – |
| TN-02 minValueReturnsMinValue | JSDoc example: smallest positive number | `Number.MIN_VALUE` | 5e-324 | – |
| TN-03 infinityReturnsInfinity | JSDoc example: Infinity | `Infinity` | Infinity | – |
| TN-04 decimalStringReturnsNumber | JSDoc example: numeric string | `'3.2'` | 3.2 | – |
| TN-05 zeroReturnsZero | Zero is returned unchanged | `0` | 0 | S2 |
| TN-06 negativeNumberReturnsSameNumber | A negative number is returned unchanged | `-1` | -1 | S2 |
| TN-07 priceStringWithTwoDecimalsReturnsNumber | Price typed by a producer is converted | `'12.50'` | 12.5 | S3 |
| TN-08 priceStringWithSurroundingSpacesReturnsNumber | Whitespace around a typed price is ignored | `'  12.50  '` | 12.5 | S3 |
| TN-25 negativeZeroKeepsItsSign | -0 is returned unchanged, including the sign | `-0` | -0 | – |
| TN-26 nanReturnsNaN | NaN is of type number and is returned as is | `NaN` | NaN | – |
| TN-27 smallestPriceStringReturnsOneCent | Smallest price, one cent | `'0.01'` | 0.01 | S2, S3 |
| TN-28 negativePriceStringReturnsNegativeNumber | Negative amount, e.g. a discount | `'-12.50'` | -12.5 | S2 |
| TN-29 maxSafeIntegerReturnsSameNumber | Largest exact integer | `Number.MAX_SAFE_INTEGER` | 9007199254740991 | – |
| TN-30 whitespaceOnlyStringReturnsZero | Only spaces is treated like an empty string (group decision) | `'   ' (spaces only)` | 0 | S3 |
| TN-09 exponentStringReturnsNumber | Exponent form from spreadsheet exports | `'1e3'` | 1000 | S3 |
| TN-10 binaryStringReturnsNumber | Binary string format | `'0b101'` | 5 | – |
| TN-11 octalStringReturnsNumber | Octal string format | `'0o17'` | 15 | – |
| TN-12 hexStringReturnsNumber | Hexadecimal string format | `'0x1A'` | 26 | – |
| TN-13 signedHexStringReturnsNaN | Signed hexadecimal is not a valid number format | `'-0x1A'` | NaN | – |
| TN-14 priceStringWithCommaSeparatorReturnsNaN | Comma as decimal separator is invalid (assumption 3) | `'12,50'` | NaN | S3 |
| TN-15 nonNumericStringReturnsNaN | Text in a price field | `'abc'` | NaN | S3 |
| TN-16 emptyStringReturnsZero | Empty field follows the language rule (group decision) | `'' (empty string)` | 0 | S3 |
| TN-17 undefinedReturnsNaN | Missing value | `undefined` | NaN | S1 |
| TN-18 nullReturnsZero | null follows the language rule (group decision) | `null` | 0 | S1 |
| TN-19 trueReturnsOne | Boolean is converted | `true` | 1 | – |
| TN-20 emptyArrayReturnsZero | Empty array is converted | `[]` | 0 | – |
| TN-21 singleElementArrayReturnsElement | Array with one number is converted | `[5]` | 5 | – |
| TN-22 emptyObjectReturnsNaN | Plain object is not a number | `{}` | NaN | – |
| TN-23 objectWithValueOfReturnsValueOfResult | Object's own valueOf is used | `{ valueOf: () => 7 }` | 7 | – |
| TN-24 symbolReturnsNaNInsteadOfThrowing | JSDoc promises a number for any value (group decision) | `Symbol('price')` | NaN | – |
