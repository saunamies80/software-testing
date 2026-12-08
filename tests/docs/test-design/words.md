# Test design: words

Oracle: JSDoc (assumption 2); Finnish characters (assumption 8). Group decisions: numbers are words, hyphen separates words, null → [], number converted to string.

| Test Case | Purpose | Parameters | Expected Result | Scenario |
|---|---|---|---|---|
| WO-01 defaultPatternSplitsOnPunctuationAndSpaces | JSDoc example | 'fred, barney, & pebbles' | ['fred', 'barney', 'pebbles'] | – |
| WO-02 customRegExpPatternKeepsAmpersand | JSDoc example with a pattern | 'fred, barney, & pebbles', /[^, ]+/g | ['fred', 'barney', '&', 'pebbles'] | – |
| WO-03 finnishCharactersInsideWordsAreKept | Finnish characters inside and at the end of words (assumption 8) | 'ruisleipä on hyvää' | ['ruisleipä', 'on', 'hyvää'] | S1, S3 |
| WO-04 finnishCharactersAtWordStartAreKept | Finnish characters at the start of words (assumption 8) | 'Åland Öljy Äyriäinen' | ['Åland', 'Öljy', 'Äyriäinen'] | S1, S3 |
| WO-05 searchQueryWithPunctuationIsSplit | Punctuation separates search terms | 'maito,juusto;voi' | ['maito', 'juusto', 'voi'] | S1 |
| WO-06 numbersInDescriptionAreWords | Numbers count as words (group decision) | 'Täysjyvä ruisleipä, 500 g' | ['Täysjyvä', 'ruisleipä', '500', 'g'] | S1, S3 |
| WO-07 singleWordGivesOneWord | Single word | 'leipä' | ['leipä'] | S1 |
| WO-08 emptyStringGivesNoWords | Empty string | '' | [] | S1 |
| WO-09 spacesOnlyGivesNoWords | Only spaces | '   ' | [] | S1 |
| WO-10 extraSpacesAreIgnored | Leading, trailing and repeated spaces | '  leipä   maito  ' | ['leipä', 'maito'] | S1 |
| WO-11 hyphenatedCompoundIsSplitIntoTwoWords | Hyphen separates words so that a search finds the part (group decision) | 'luomu-kananmuna' | ['luomu', 'kananmuna'] | S1 |
| WO-12 punctuationOnlyGivesNoWords | Only punctuation | '& - !' | [] | S1 |
| WO-13 stringPatternIsAccepted | JSDoc: pattern can be a string | 'a-b-c', '[^-]+' | ['a', 'b', 'c'] | – |
| WO-14 patternWithNoMatchGivesEmptyArray | @returns {Array}: no match gives an empty array | 'leipä', /\d+/g | [] | – |
| WO-15 missingArgumentGivesNoWords | Default value '' (JSDoc) | (no arguments) | [] | – |
| WO-16 undefinedGivesNoWords | Default value '' (JSDoc) | undefined | [] | – |
| WO-17 nullIsTreatedAsMissingAndGivesNoWords | null is a missing value (group decision, as CA-17) | null | [] | S3 |
| WO-18 numberIsConvertedToString | Language rule: number to string | 123 | ['123'] | – |
