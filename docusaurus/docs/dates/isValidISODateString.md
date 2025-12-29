---
sidebar_position: 13
title: "isValidISODateString"
description: "Detailed documentation for the 'isValidISODateString' function, this function takes a string as input."
tags: ["typescript", "dates"]
version: "1.0.0"
---

# `isValidISODateString` Function

## Introduction

The `isValidISODateString` function is used to checks if a string is a valid ISO 8601 date.

**Supports formats like:**

- YYYY-MM-DD
- YYYY-MM-DDTHH:mm:ss
- YYYY-MM-DDTHH:mm:ss.sss
- YYYY-MM-DDTHH:mm:ssZ
- YYYY-MM-DDTHH:mm:ss.sssZ
- YYYY-MM-DDTHH:mm:ss±HH:MM
- YYYY-MM-DDTHH:mm:ss.sss±HH:MM

**ISO 8601 Date-Time format validation:**

- YYYY-MM-DDTHH:mm:ss.sssZ
- YYYY-MM-DDTHH:mm:ss.sss±HH:MM

**Regex decomposition:**

- YYYY = \d{4}
- MM = \d{2}
- DD = \d{2}
- T = T
- HH = \d{2}
- MM = \d{2}
- SS = \d{2}
- sss = (\.\d{3})?
- Z = Z
- ±HH:MM = ([+-]\d{2}:\d{2})?
- ^ = start of string and $ = end of string. "^.....$" is used to match the whole string, not just a part of it
- escape slash "\/" and dot "\." in regex

## Import

```typescript
import { isValidISODateString } from "utility_lib";
```

## Function Definition

```typescript
export function isValidISODateString(strDate: string): boolean {
  // ISO 8601 Date-Time format validation (YYYY-MM-DDTHH:mm:ss.sssZ or YYYY-MM-DDTHH:mm:ss.sss±HH:MM)
  // YYYY = \d{4}
  // MM = \d{2}
  // DD = \d{2}
  // T = T
  // HH = \d{2}
  // MM = \d{2}
  // SS = \d{2}
  // sss = (\.\d{3})?
  // Z = Z
  // ±HH:MM = ([+-]\d{2}:\d{2})?
  // ^ = start of string and $ = end of string. "^.....$" is used to match the whole string, not just a part of it
  // escape slash "\/" and dot "\." in regex
  const iso8601Regex = new RegExp(
    /^\d{4}-\d{2}-\d{2}(T\d{2}:\d{2}:\d{2}(\.\d{3})?([+-]\d{2}:\d{2}|Z)?)?$/
  );

  if (iso8601Regex.test(strDate)) return true;

  return false;
}
```

### Arguments

`str: string`: The input ISO 8601 date string.

### Returns

`boolean`: Returns `True` if the string is a valid ISO date, `false` otherwise.

### Example

```typescript
isValidISODateString("2025-04-22"); // => true
isValidISODateString("2025-04-22T14:30:20"); // => true
isValidISODateString("2025-04-22T14:30:00.123"); // => true
isValidISODateString("2025-04-22T14:30:00Z"); // => true
isValidISODateString("2025-04-22T14:30:00.123Z"); // => true
isValidISODateString("2025-04-22T14:30:00+03:00"); // => true
isValidISODateString("2025-04-22T14:30:00.123-05:30"); // => true
```

### Tests

```typescript
describe("isValidISODateString", () => {
  it("should return true for a valid ISO 8601 date string (YYYY-MM-DD)", () => {
    expect(isValidISODateString("2025-04-22")).toBe(true);
  });

  it("should return true for a valid ISO 8601 date string with time (YYYY-MM-DDTHH:mm:ss)", () => {
    expect(isValidISODateString("2025-04-22T14:30:00")).toBe(true);
  });

  it("should return true for a valid ISO 8601 date string with milliseconds (YYYY-MM-DDTHH:mm:ss.sss)", () => {
    expect(isValidISODateString("2025-04-22T14:30:00.123")).toBe(true);
  });

  it("should return true for a valid ISO 8601 date string with Zulu time (YYYY-MM-DDTHH:mm:ssZ)", () => {
    expect(isValidISODateString("2025-04-22T14:30:00Z")).toBe(true);
  });

  it("should return true for a valid ISO 8601 date string with timezone offset (YYYY-MM-DDTHH:mm:ss±HH:MM)", () => {
    expect(isValidISODateString("2025-04-22T14:30:00+03:00")).toBe(true);
  });

  it("should return true for a valid ISO 8601 date string with milliseconds and timezone offset (YYYY-MM-DDTHH:mm:ss.sss±HH:MM)", () => {
    expect(isValidISODateString("2025-04-22T14:30:00.123-05:30")).toBe(true);
  });

  it("should return false for an invalid ISO 8601 date string with incorrect format", () => {
    expect(isValidISODateString("2025/04/22T14:30:00")).toBe(false);
  });

  it("should return false for an empty string", () => {
    expect(isValidISODateString("")).toBe(false);
  });

  it("should return false for an invalid ISO 8601 date string (with unsupported character)", () => {
    expect(isValidISODateString("2025-04-22T14:30:00$")).toBe(false);
  });
});
```
