# Test design: chunk

Oracle: JSDoc (assumption 2). Page size 20 (assumption 5). Group decisions: size 0 or negative → [], fractional size rounded mathematically, string instead of array → [], numeric string size converted.

| Test Case | Purpose | Parameters | Expected Result | Scenario |
|---|---|---|---|---|
| CH-01 fourItemsSizeTwoGivesTwoFullChunks | JSDoc example | `['a','b','c','d'], 2` | [['a','b'],['c','d']] | – |
| CH-02 fourItemsSizeThreeGivesRemainderInLastChunk | JSDoc example | `['a','b','c','d'], 3` | [['a','b','c'],['d']] | – |
| CH-03 fortyProductsPageSizeTwentyGivesTwoFullPages | Search results split evenly into pages | `40 products, 20` | 2 pages: 20 + 20 | S1 |
| CH-04 fortyFiveProductsGivesPartialLastPage | Last page holds the remaining products | `45 products, 20` | 3 pages: 20 + 20 + 5 | S1 |
| CH-05 missingSizeUsesDefaultOne | Default size is 1 | `[1,2,3]` | [[1],[2],[3]] | – |
| CH-20 originalArrayIsNotModified | JSDoc: creates a new array | `45 products, 20` | input unchanged | S1 |
| CH-06 exactlyOnePageOfProductsGivesOnePage | Exactly one full page | `20 products, 20` | 1 page of 20 | S1 |
| CH-07 onePageAndOneProductGivesTwoPages | One product over a full page | `21 products, 20` | 2 pages: 20 + 1 | S1 |
| CH-08 oneProductLessThanPageGivesOnePage | One product under a full page | `19 products, 20` | 1 page of 19 | S1 |
| CH-09 singleProductGivesOnePage | Single search result | `1 product, 20` | 1 page of 1 | S1 |
| CH-10 noProductsGivesNoPages | Empty search result | `[], 20` | [] | S1 |
| CH-11 sizeLargerThanArrayGivesOneChunk | Size larger than the array | `[1,2,3], 10` | [[1,2,3]] | – |
| CH-15 missingArrayGivesEmptyArray | No array to split | `(no arguments)` | [] | – |
| CH-16 nullArrayGivesEmptyArray | null instead of an array | `null, 2` | [] | – |
| CH-17 undefinedSizeUsesDefaultOne | Missing size defaults to 1 | `['a','b'], undefined` | [['a'],['b']] | – |
| CH-12 zeroSizeGivesEmptyArray | Groups of length 0 cannot be formed (group decision) | `[1,2,3], 0` | [] | – |
| CH-13 negativeSizeGivesEmptyArray | Negative length is not meaningful (group decision) | `[1,2,3], -1` | [] | – |
| CH-14 fractionalSizeIsRoundedMathematically | Size 2.5 is rounded to 3 (group decision: mathematical rounding) | `['a','b','c','d'], 2.5` | [['a','b','c'],['d']] | – |
| CH-18 numericStringSizeIsConverted | Language rule (group decision) | `['a','b','c','d'], '2'` | [['a','b'],['c','d']] | – |
| CH-19 stringInsteadOfArrayGivesEmptyArray | A string is not an {Array} (group decision) | `'abcd', 2` | [] | – |
