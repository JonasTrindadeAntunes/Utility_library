---
sidebar_position: 3
title: "removeDuplicateSpacesAndNormalizes"
description: "Detailed documentation for the 'removeDuplicateSpacesAndNormalizes' function, this function takes 2 strings as input."
tags: ["typescript", "strings"]
version: "1.0.0"
---

# `removeDuplicateSpacesAndNormalizes` Function

## Introduction

The `removeDuplicateSpacesAndNormalizes` function removes duplicate spaces from a given string and normalize it based on the Unicode Normalization Form specified. Text is formatted with single spaces and conforms to the normalization standard.

This function replaces multiple consecutive spaces with a single space and applies Unicode normalization to ensure consistent representation of characters (e.g., é as a single code point or as e + ́).

By default, the normalization form used is NFC (Normalization Form Canonical Composition). If an optional `form` is provided and matches 'NFD', 'NFKC', or 'NFKD', the function will use that instead.

## Import

```typescript
import { removeDuplicateSpacesAndNormalizes } from "utility_lib";
```

## Function Definition

```typescript
export function removeDuplicateSpacesAndNormalizes(
  string: string,
  form?: string
): string {
  if (string.length === 0) return "";

  if (form === "NFD" || form === "NFKC" || form === "NFKD")
    return string.replace(/ +/g, " ").normalize(form);

  return string.replace(/ +/g, " ").normalize(); //Defaults to NFC
}
```

### Arguments

`string: string`: The input string to remove extra spaces and normalize.

`form?: string`: An optional string that specifies the Unicode Normalization Form. Accepted values are "NFD", "NFKC", and "NFKD". If no value is provided, the function defaults to using "NFC" normalization.

### Returns

`string`: The normalized string with single spaces.

### Example

```typescript
removeDuplicateSpacesAndNormalizes("wqeqweqwe    dqwdqwdqwdqw");
// => wqeqweqwe dqwdqwdqwdqw
removeDuplicateSpacesAndNormalizes("awdawda    daawdawdawd   w  ");
// => awdawda daawdawdawd w
```

### Tests

```typescript
describe("removeDuplicateSpacesAndNormalizes", () => {
  it("should return an empty string when given an empty string", () => {
    expect(removeDuplicateSpacesAndNormalizes("")).toBe("");
  });

  it("should remove duplicate spaces and normalize the string", () => {
    expect(removeDuplicateSpacesAndNormalizes("aa bb cc  DD  EE ff")).toBe(
      "aa bb cc DD EE ff"
    );
  });

  it("should remove duplicate spaces and normalize the string", () => {
    expect(removeDuplicateSpacesAndNormalizes("Adawdawd  aaa")).toBe(
      "Adawdawd aaa"
    );
  });

  it("should remove duplicate spaces and normalize the string", () => {
    expect(
      removeDuplicateSpacesAndNormalizes("wqeqweqwe    dqwdqwdqwdqw")
    ).toBe("wqeqweqwe dqwdqwdqwdqw");
  });

  it("should remove duplicate spaces and normalize the string", () => {
    expect(
      removeDuplicateSpacesAndNormalizes("AdwAAA BduhdqHHH  dqdqdqwd")
    ).toBe("AdwAAA BduhdqHHH dqdqdqwd");
  });

  it("should remove leading and trailing spaces and normalize the string", () => {
    expect(
      removeDuplicateSpacesAndNormalizes("  awdawda    daawdawdawd   w  ")
    ).toBe(" awdawda daawdawdawd w ");
  });

  it("should remove duplicate spaces and normalize the string", () => {
    expect(removeDuplicateSpacesAndNormalizes("Addqwdqwd   dqdqdqd")).toBe(
      "Addqwdqwd dqdqdqd"
    );
  });
});
```
