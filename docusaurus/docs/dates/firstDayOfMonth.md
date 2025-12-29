---
sidebar_position: 9
title: "firstDayOfMonth"
description: "Detailed documentation for the 'firstDayOfMonth' function, this function takes a date and a boolean as input."
tags: ["typescript", "dates"]
version: "1.0.0"
---

# `firstDayOfMonth` Function

## Introduction

The `firstDayOfMonth` function returns a new `Date` object representing the **first day of the month** for a given input date. You can choose to perform the calculation in either **local time** (default) or **UTC**, based on the optional `utc` parameter.

## Import

```typescript
import { firstDayOfMonth } from "utility_lib";
```

## Function Definition

```typescript
export function firstDayOfMonth(
  date: Date,
  utc: boolean = false
): Date | boolean {
  if (!isValidDate(date)) return false;

  if (utc)
    return new Date(
      Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), 1, 0, 0, 0, 0)
    );

  const firstDay = new Date(date);
  firstDay.setDate(1);
  firstDay.setHours(0, 0, 0, 0);

  return firstDay;
}
```

### Arguments

`date: Date`: The input date.

`utc: boolean = false`: Whether to use UTC mode.

### Returns

`Date | boolean`: Returns a new Date object representing the first day of the month, or false if input is invalid.

### Example

```typescript
// Local time
const date = new Date("2025-04-22T14:30:00");
firstDayOfMonth(date); // => 2025-04-01T00:00:00

// UTC time
//Portugal GMT+0100

const date = new Date("2025-04-22T14:30:00Z");
firstDayOfMonth(date, true); // => 2025-04-01T01:00:00.00
```

### Tests

```typescript
describe("firstDayOfMonth", () => {
  // Test for local time
  it("should return the first day of the same month in local time", () => {
    const input = new Date("2025-04-22T14:30:00");
    const result = firstDayOfMonth(input) as Date;

    expect(result.getFullYear()).toBe(2025);
    expect(result.getMonth()).toBe(3); // April
    expect(result.getDate()).toBe(1);
    expect(result.getHours()).toBe(0);
    expect(result.getMinutes()).toBe(0);
    expect(result.getSeconds()).toBe(0);
    expect(result.getMilliseconds()).toBe(0);
  });

  // Test for UTC time (using utc=true)
  it("should return the first day of the month in UTC time", () => {
    const input = new Date("2025-04-22T14:30:00");
    const result = firstDayOfMonth(input, true) as Date;

    expect(result.getUTCFullYear()).toBe(2025);
    expect(result.getUTCMonth()).toBe(3); // April
    expect(result.getUTCDate()).toBe(1);
    expect(result.getUTCHours()).toBe(0);
    expect(result.getUTCMinutes()).toBe(0);
    expect(result.getUTCSeconds()).toBe(0);
    expect(result.getUTCMilliseconds()).toBe(0);
  });

  it("should not mutate the original date", () => {
    const original = new Date("2025-04-22T14:30:00");
    const copy = new Date(original.getTime());
    firstDayOfMonth(original);
    expect(original.getTime()).toBe(copy.getTime());
  });

  it("should return false for invalid input", () => {
    const result = firstDayOfMonth(new Date("invalid-date"));
    expect(result).toBe(false);
  });
});
```
