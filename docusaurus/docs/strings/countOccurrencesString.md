---
sidebar_position: 6
title: "countOccurrencesString"
description: "Detailed documentation for the 'countOccurrencesString' function, this function takes 2 strings as input."
tags: ["typescript", "strings"]
version: "1.0.0"
---

# `countOccurrencesString` Function

## Introduction

The `countOccurrencesString` function counts how many times a given substring appears within a text. The function handles case sensitivity matching.

## Import

```typescript
import { countOccurrencesString } from "utility_lib";
```

## Function Definition

```typescript
export function countOccurrencesString(
  text: string,
  substring: string,
  caseSensitive: boolean = false
): number | string {
  if (text.length === 0 || substring.length === 0) return "";
  else if (text.length <= substring.length) return 0;

  let formatedText = caseSensitive ? text : text.toLowerCase();
  const formatedSubstring = caseSensitive ? substring : substring.toLowerCase();

  if (!formatedText.includes(formatedSubstring)) return 0;

  let count: number;
  count = 0;

  let validate: boolean = true;

  while (validate) {
    let indexStartSubstring = formatedText.indexOf(formatedSubstring);
    let indexEndSubstring = indexStartSubstring + formatedSubstring.length;

    formatedText = formatedText.slice(indexEndSubstring, formatedText.length);
    count++;

    if (
      formatedText.length === 0 ||
      formatedText.length <= formatedSubstring.length
    )
      validate = false;
  }

  return count;
}
```

### Arguments

`text: string`- The main string in which to search for occurrences of the substring.

`substring: string`- The substring to search for within the main string.

`caseSensitive: boolean = false`- A flag indicating whether the search should be case-sensitive. Default is `false` .

### Returns

`number | string`- Returns the count of occurrences of the substring within the text.
If either the text or substring is empty, returns empty string.
If the substring is longer than the text, returns `0`.

### Example

```typescript
console.log(countOccurrencesString("abababab", "ab"));
// => 3
console.log(countOccurrencesString("jonasjonasjonasjonas", "as"));
// => 4
console.log(countOccurrencesString("abcdef", "z"));
// => 0
console.log(countOccurrencesString("aaaaaa", "aa"));
// => 2
console.log(countOccurrencesString("", "a"));
// => ''
console.log(countOccurrencesString("aaa", "aaaa"));
// => 0
console.log(countOccurrencesString("123123123", "123"));
// => 2
console.log(countOccurrencesString("AAbbAA", "aa", true));
// => 0
console.log(countOccurrencesString("AAbbAA", "aa", false));
// => 2
```

### Tests

```typescript
describe("countOccurrencesString", () => {
  it('should return 3 for countOccurrencesString("abababab", "ab")', () => {
    expect(countOccurrencesString("abababab", "ab")).toBe(3);
  });

  it('should return 4 for countOccurrencesString("jonasjonasjonasjonas", "as")', () => {
    expect(countOccurrencesString("jonasjonasjonasjonas", "as")).toBe(4);
  });

  it('should return 0 for countOccurrencesString("abcdef", "z")', () => {
    expect(countOccurrencesString("abcdef", "z")).toBe(0);
  });

  it('should return 2 for countOccurrencesString("aaaaaa", "aa")', () => {
    expect(countOccurrencesString("aaaaaa", "aa")).toBe(2);
  });

  it('should return 0 for countOccurrencesString("", "a")', () => {
    expect(countOccurrencesString("", "a")).toBe("");
  });

  it('should return 0 for countOccurrencesString("aaa", "aaaa")', () => {
    expect(countOccurrencesString("aaa", "aaaa")).toBe(0);
  });

  it('should return 2 for countOccurrencesString("123123123", "123")', () => {
    expect(countOccurrencesString("123123123", "123")).toBe(2);
  });

  it('should return 0 for case-sensitive countOccurrencesString("AAbbAA", "aa", true)', () => {
    expect(countOccurrencesString("AAbbAA", "aa", true)).toBe(0);
  });

  it('should return 2 for case-insensitive countOccurrencesString("AAbbAA", "aa", false)', () => {
    expect(countOccurrencesString("AAbbAA", "aa", false)).toBe(2);
  });
});
```
