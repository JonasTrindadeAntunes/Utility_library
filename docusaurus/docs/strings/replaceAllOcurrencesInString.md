---
sidebar_position: 5
title: "replaceAllOcurrencesInString"
description: "Detailed documentation for the 'replaceAllOcurrencesInString' function, this function takes 3 strings as input."
tags: ["typescript", "strings"]
version: "1.0.0"
---

# `replaceAllOcurrencesInString` Function

## Introduction

The `replaceAllOcurrencesInString` function replaces all occurrences of a given substring within a text with a specified replacement string. The function handles case sensitivity matching.

## Import

```typescript
import { replaceAllOcurrencesInString } from "utility_lib";
```

## Function Definition

```typescript
export function replaceAllOcurrencesInString(
  text: string,
  substringSearch: string,
  substringReplace: string,
  caseSensitive: boolean = false
): string {
  if (
    text.length === 0 ||
    substringSearch.length === 0 ||
    substringReplace.length === 0
  )
    return "";
  else if (text.length <= substringSearch.length) return "";

  const flags = caseSensitive ? "g" : "gi";

  const regex = new RegExp(substringSearch, flags);

  const replaceOcurrences = text.replace(regex, substringReplace);

  return replaceOcurrences;
}
```

### Arguments

`text: string`: The main string in which replacements will be performed.

`substringSearch: string`: The substring to search for within the text.

`substringReplace: string`: The substring that will replace all occurrences of `substringSearch`.

`caseSensitive: boolean = false`: A flag to determine if the search should be case-sensitive. Defaults to `false`.

### Returns

`string`: A new string with all occurrences of substringSearch replaced. Returns an empty string if any input is empty.

### Example

```typescript
replaceAllOcurrencesInString("abababab", "ab", "xt");
// => xtxtxtxt
replaceAllOcurrencesInString("jonasjonasjonasjonas", "as", "AS");
// => jonASjonASjonASjonAS
replaceAllOcurrencesInString("abcdef", "z", "ZT");
// => abcdef
replaceAllOcurrencesInString("aaaaaaa", "aa", "xx");
// => xxxxxxa
replaceAllOcurrencesInString("", "a", "aaaa");
// => ''
replaceAllOcurrencesInString("aaa", "aaaa", "ddd");
// => ''
replaceAllOcurrencesInString("123123155", "123", "kk");
// => kkkk155
replaceAllOcurrencesInString("AAbbAA", "aa", "DD", true);
// => AAbbAA
replaceAllOcurrencesInString("AAbbAA", "aa", "DD", false);
// => DDbbDD
replaceAllOcurrencesInString("PT50 0002 0123 5678 9015 4321 7", " ", "");
// => PT50000201235678901543217
```

### Tests

```typescript
describe("replaceAllOcurrencesInString", () => {
  it('should replace "ab" with "xt" in "abababab"', () => {
    expect(replaceAllOcurrencesInString("abababab", "ab", "xt")).toBe(
      "xtxtxtxt"
    );
  });

  it('should replace "as" with "AS" in "jonasjonasjonasjonas"', () => {
    expect(
      replaceAllOcurrencesInString("jonasjonasjonasjonas", "as", "AS")
    ).toBe("jonASjonASjonASjonAS");
  });

  it('should return the same string if "z" is not found in "abcdef"', () => {
    expect(replaceAllOcurrencesInString("abcdef", "z", "ZT")).toBe("abcdef");
  });

  it('should replace "aa" with "xx" in "aaaaaaa"', () => {
    expect(replaceAllOcurrencesInString("aaaaaaa", "aa", "xx")).toBe("xxxxxxa");
  });

  it("should return an empty string when replacing in an empty string", () => {
    expect(replaceAllOcurrencesInString("", "a", "aaaa")).toBe("");
  });

  it("should return an empty string when substring is longer than the text", () => {
    expect(replaceAllOcurrencesInString("aaa", "aaaa", "ddd")).toBe("");
  });

  it('should replace "123" with "kk" in "123123155"', () => {
    expect(replaceAllOcurrencesInString("123123155", "123", "kk")).toBe(
      "kkkk155"
    );
  });

  it('should return the same string when case-sensitive, string "AAbbAA", substringSearch "aa" and substringReplace "DD" ', () => {
    expect(replaceAllOcurrencesInString("AAbbAA", "aa", "DD", true)).toBe(
      "AAbbAA"
    );
  });

  it('should replace "aa" with "DD" in "AAbbAA" when case-insensitive search is false', () => {
    expect(replaceAllOcurrencesInString("AAbbAA", "aa", "DD", false)).toBe(
      "DDbbDD"
    );
  });
});
```
