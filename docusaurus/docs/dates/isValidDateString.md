---
sidebar_position: 12
title: "isValidDateString"
description: "Detailed documentation for the 'isValidDateString' function, this function takes a string as input."
tags: ["typescript", "dates"]
version: "1.0.0"
---

# `isValidDateString` Function

## Introduction

The `isValidDateString` function is used to check if a given string can be parsed into a valid Date.

## Import

```typescript
import { isValidDateString } from "utility_lib";
```

## Function Definition

```typescript
export function isValidDateString(str: string): boolean {
  const date = new Date(str);
  return isValidDate(date);
}
```

### Arguments

`str: string`: The input date string.

### Returns

`boolean`: Returns `True` if the string is a valid date, `false` otherwise.

### Example

```typescript
isValidDateString("2025-04-22"); // => true
isValidDateString("04/22/2025"); // => true
isValidDateString("invalid-date"); // => false
```

### Tests

```typescript
describe("isValidDateString", () => {
  it("should return true for a valid date string (YYYY-MM-DD)", () => {
    expect(isValidDateString("2025-04-22")).toBe(true);
  });

  it("should return true for a valid date string (MM/DD/YYYY)", () => {
    expect(isValidDateString("04/22/2025")).toBe(true);
  });

  it("should return false for an invalid date string", () => {
    expect(isValidDateString("invalid-date")).toBe(false);
  });

  it("should return true for a valid ISO 8601 date string with time", () => {
    expect(isValidDateString("2025-04-22T14:30:00")).toBe(true);
  });

  it("should return false for an invalid date string with incorrect format", () => {
    expect(isValidDateString("2025/04/22T14:30:00")).toBe(false);
  });

  it("should return false for an empty string", () => {
    expect(isValidDateString("")).toBe(false);
  });
});
```
