# Test design: ceil

Oracle: JSDoc (assumption 2); non-number inputs follow JavaScript's numeric conversion (group decision).

| Test Case | Purpose | Parameters | Expected Result | Scenario |
|---|---|---|---|---|
| CE-01 defaultPrecisionRoundsUpToInteger | JSDoc example | `ceil(4.006)` | 5 | – |
| CE-02 precisionTwoRoundsUpToCents | JSDoc example | `ceil(6.004, 2)` | 6.01 | – |
| CE-03 negativePrecisionRoundsUpToHundreds | JSDoc example | `ceil(6040, -2)` | 6100 | – |
| CE-04 positiveDecimalRoundsUpToNextInteger | Round up to the next integer | `ceil(4.2)` | 5 | – |
| CE-05 negativeDecimalRoundsTowardsZero | Round up means towards +Infinity | `ceil(-4.2)` | -4 | – |
| CE-06 priceWithThreeDecimalsRoundsUpToCents | Price rounded up to cents | `ceil(12.501, 2)` | 12.51 | S2 |
| CE-07 priceWithTwoDecimalsStaysUnchanged | A two-decimal price is not changed | `ceil(12.5, 2)` | 12.5 | S2, S3 |
| CE-08 integerStaysUnchanged | An integer is already rounded | `ceil(5)` | 5 | – |
| CE-09 zeroStaysZero | Zero | `ceil(0)` | 0 | – |
| CE-10 slightlyAboveIntegerRoundsUp | Just above an integer | `ceil(4.000001)` | 5 | – |
| CE-11 tenthOfCentRoundsUpToOneCent | Smallest amount rounds up to one cent | `ceil(0.001, 2)` | 0.01 | S2 |
| CE-12 explicitZeroPrecisionEqualsDefault | Explicit default precision | `ceil(4.2, 0)` | 5 | – |
| CE-13 floatingPointSumAboveCentRoundsUpToNextCent | 0.1 + 0.2 = 0.30000000000000004 is above 0.30 (JSDoc); shop must not ceil raw float sums | `ceil(0.1 + 0.2, 2)` | 0.31 | S2 |
| CE-17 infinityReturnsInfinity | Infinity | `ceil(Infinity)` | Infinity | – |
| CE-14 missingNumberReturnsNaN | No number to round | `ceil()` | NaN | – |
| CE-15 missingPrecisionUsesDefaultZero | Missing precision defaults to 0 | `ceil(4.2, undefined)` | 5 | – |
| CE-16 nanReturnsNaN | NaN cannot be rounded | `ceil(NaN)` | NaN | – |
| CE-18 numericStringIsConvertedAndRoundedUp | Language rule (group decision) | `ceil('4.2')` | 5 | S3 |
| CE-19 nullIsConvertedToZero | Language rule (group decision) | `ceil(null)` | 0 | – |
| CE-20 nonNumericStringReturnsNaN | Text is not a number | `ceil('abc')` | NaN | S3 |
