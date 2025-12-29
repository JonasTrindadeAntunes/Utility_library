---
sidebar_position: 6
title: "daysInMonth"
description: "Detailed documentation for the 'daysInMonth' function, this function takes two numbers as input."
tags: ["typescript", "dates"]
version: "1.0.0"
---

# `daysInMonth` Function

## Introduction

The `daysInMonth` function is used to returns the number of days in a given month of a specific year.

## Import

```typescript
import { daysInMonth } from "utility_lib";
```

## Function Definition

```typescript
export function daysInMonth(year: number, month: number): number {
  if (!isValidInteger(year, month) || year < 0 || month < 1 || month > 12)
    return 0;

  return new Date(year, month, 0).getDate();
}
```

### Arguments

`year: number`: The full year.

`month: number`: The month.

### Returns

`number`: Returns the number of days in the specified month and year.

### Example

```typescript
daysInMonth(2025, 2); // => 28 (February in a non-leap year)
daysInMonth(2024, 2); // => 29 (February in a leap year)
daysInMonth(2025, 12); // => 31 (December)
```

### Tests

```typescript
describe("daysInMonth", () => {
  it("should return 31 for January", () => {
    expect(daysInMonth(2025, 1)).toBe(31);
  });

  it("should return 28 for February in non-leap year", () => {
    expect(daysInMonth(2025, 2)).toBe(28);
  });

  it("should return 29 for February in leap year", () => {
    expect(daysInMonth(2024, 2)).toBe(29);
  });

  it("should return 30 for April", () => {
    expect(daysInMonth(2025, 4)).toBe(30);
  });

  it("should return 31 for December", () => {
    expect(daysInMonth(2025, 12)).toBe(31);
  });

  it("should return 0 for invalid month", () => {
    expect(daysInMonth(2025, 13)).toBe(0);
    expect(daysInMonth(2025, 0)).toBe(0);
  });

  it("should return 0 for negative year", () => {
    expect(daysInMonth(-100, 5)).toBe(0);
  });

  it("should return 0 for non-integer input", () => {
    expect(daysInMonth(2025, NaN)).toBe(0);
    expect(daysInMonth(NaN, 3)).toBe(0);
  });
});
```
