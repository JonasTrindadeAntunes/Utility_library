---
sidebar_position: 4
title: "stringToTitleCase"
description: "Detailed documentation for the 'stringToTitleCase' function, this function takes 1 string as input."
tags: ["typescript", "strings"]
version: "1.0.0"
---

# `stringToTitleCase` Function

## Introduction

The `stringToTitleCase` function converts a given string to title case format, capitalizing the first letter of each word. This function can handle text that includes mixed case,
punctuation, numbers, and special characters, while ensuring that spaces and symbols are preserved in their original positions.

## Import

```typescript
import { stringToTitleCase } from "utility_lib";
```

## Function Definition

```typescript
export function stringToTitleCase(string: string): string {
  if (string.length === 0) return "";

  let str = string.toLowerCase();
  str = str.replace(/\b\w/g, (char) => char.toUpperCase());

  return str;
}
```

### Arguments

`string: string`: The input string to be converted.

### Returns

`string`: The title case formatted string. Returns an empty string if input is empty.

### Example

```typescript
stringToTitleCase("jonas fIlipe,trIndade antuNes!lives in povoa ");
// => Jonas Filipe,Trindade Antunes!Lives In Povoa
stringToTitleCase("JONAS fIlipe,trIndade antuNes!          lives in povoa? ");
// => Jonas Filipe,Trindade Antunes!          Lives In Povoa?
stringToTitleCase("");
// => ''
stringToTitleCase(
  "thIs is @a coMPleX! test-case_with 50 words: mixED letTers, numbers123, symBols*like#these, punctuations!?., AND random CapiTaliZations—lets SEE how it WORKS!! 2024 edition, testing-title_case_function correctly. spaces   between  words  should remain! "
);
// => This Is @A Complex! Test-Case_with 50 Words: Mixed Letters, Numbers123, Symbols*Like#These, Punctuations!?., And Random Capitalizations—Lets See How It Works!! 2024 Edition, Testing-Title_case_function Correctly. Spaces   Between  Words  Should Remain!
```

### Tests

```typescript
describe("stringToTitleCase", () => {
  it("should convert a regular sentence to title case", () => {
    expect(
      stringToTitleCase("jonas fIlipe,trIndade antuNes!lives in povoa ")
    ).toBe("Jonas Filipe,Trindade Antunes!Lives In Povoa ");
  });

  it("should handle uppercase and extra spaces", () => {
    expect(
      stringToTitleCase(
        "JONAS fIlipe,trIndade antuNes!          lives in povoa? "
      )
    ).toBe("Jonas Filipe,Trindade Antunes!          Lives In Povoa? ");
  });

  it("should return an empty string when input is empty", () => {
    expect(stringToTitleCase("")).toBe("");
  });

  it("should correctly capitalize a complex string with mixed characters", () => {
    expect(
      stringToTitleCase(
        "thIs is @a coMPleX! test-case_with 50 words: mixED letTers, numbers123, symBols*like#these, punctuations!?., AND random CapiTaliZations—lets SEE how it WORKS!! 2024 edition, testing-title_case_function correctly. spaces   between  words  should remain! "
      )
    ).toBe(
      "This Is @A Complex! Test-Case_with 50 Words: Mixed Letters, Numbers123, Symbols*Like#These, Punctuations!?., And Random Capitalizations—Lets See How It Works!! 2024 Edition, Testing-Title_case_function Correctly. Spaces   Between  Words  Should Remain! "
    );
  });
});
```
