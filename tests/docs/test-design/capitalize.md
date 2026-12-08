# Test design: capitalize

Oracle: JSDoc (assumption 2); Finnish characters (assumption 8). Group decisions: leading space skipped (CA-14, store requirement), null → '' (CA-17), number converted to string (CA-18).

| Test Case | Purpose | Parameters | Expected Result | Scenario |
|---|---|---|---|---|
| CA-01 upperCaseWordBecomesCapitalized | JSDoc example | 'FRED' | 'Fred' | – |
| CA-02 lowerCaseWordGetsCapitalFirstLetter | First letter to upper case | 'fred' | 'Fred' | – |
| CA-03 mixedCaseWordIsNormalized | Rest of the string to lower case | 'fRED' | 'Fred' | – |
| CA-04 productDescriptionGetsCapitalFirstLetter | Product description sentence | 'ruisleipä on hyvää' | 'Ruisleipä on hyvää' | S3 |
| CA-05 upperCaseDescriptionBecomesSentenceCase | All words after the first to lower case | 'TUORE MAITO' | 'Tuore maito' | S3 |
| CA-06 lowerCaseAeAtStartBecomesUpperCase | ä as the first letter | 'äidin leipä' | 'Äidin leipä' | S3 |
| CA-07 upperCaseWordStartingWithOeIsCapitalized | Ö first, rest to lower case | 'ÖLJY' | 'Öljy' | S3 |
| CA-08 lowerCaseAaAtStartBecomesUpperCase | å as the first letter | 'åland cheese' | 'Åland cheese' | S3 |
| CA-09 singleLowerCaseLetterBecomesUpperCase | Shortest non-empty string | 'a' | 'A' | – |
| CA-10 singleUpperCaseLetterStaysUpperCase | Already upper case | 'A' | 'A' | – |
| CA-11 emptyStringStaysEmpty | Empty string | '' | '' | S3 |
| CA-12 alreadyCapitalizedWordStaysUnchanged | Already correct | 'Fred' | 'Fred' | – |
| CA-13 stringStartingWithDigitIsNotChanged | Digit first: nothing to capitalize | '1 kg perunoita' | '1 kg perunoita' | S3 |
| CA-14 leadingSpaceIsSkippedAndFirstLetterCapitalized | Store requirement (group decision): first letter, not first character | ' leipä' | ' Leipä' | S3 |
| CA-19 onlyTheFirstSentenceIsCapitalized | Only the first character changes, not every sentence | 'hyvää. tuoretta.' | 'Hyvää. tuoretta.' | S3 |
| CA-20 companyNameAfterFirstWordIsLowerCased | JSDoc: the rest becomes lower case, proper nouns too | 'valio Oy' | 'Valio oy' | S3 |
| CA-15 missingArgumentReturnsEmptyString | Default value '' (JSDoc) | (no arguments) | '' | – |
| CA-16 undefinedReturnsEmptyString | Default value '' (JSDoc) | undefined | '' | – |
| CA-17 nullIsTreatedAsMissingAndReturnsEmptyString | null is a missing value (group decision) | null | '' | S3 |
| CA-18 numberIsConvertedToString | Language rule: number to string | 123 | '123' | – |
