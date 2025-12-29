---
sidebar_position: 10
title: "lastDayOfMonth"
description: "Detailed documentation for the 'lastDayOfMonth' function, this function takes a date and a boolean as input."
tags: ["typescript", "dates"]
version: "1.0.0"
---

# `lastDayOfMonth` Function

## Introduction

The `lastDayOfMonth` function returns a new `Date` object representing the **last day of the month** for a given input date. You can choose to compute the result in either **local time** (default) or **UTC**, depending on the optional `utc` parameter.

## Import

```typescript
import { lastDayOfMonth } from "utility_lib";
```

## Function Definition

```typescript
export function lastDayOfMonth(
  date: Date,
  utc: boolean = false
): Date | boolean {
  if (!isValidDate(date)) return false;

  if (utc)
    return new Date(
      Date.UTC(date.getUTCFullYear(), date.getUTCMonth() + 1, 0, 0, 0, 0, 0)
    );

  const lastDay = new Date(date.getFullYear(), date.getMonth() + 1, 0); // 0 means the last day of the previous month

  lastDay.setHours(0, 0, 0, 0);

  return lastDay;
}
```

### Arguments

`date: Date`: The input date.

`utc: boolean = false`: Whether to calculate the date using UTC.

### Returns

`Date | boolean`: Returns a new Date object representing the last day of the month, or false if input is invalid.

### Example

```typescript
// Local time
const date = new Date("2025-04-22T14:30:00");
lastDayOfMonth(date); // => 2025-04-30T00:00:00.00

// UTC time
//Portugal GMT+0100

const date = new Date("2025-04-22T14:30:00Z");
lastDayOfMonth(date, true); // => 2025-04-30T01:00:00.00
```

### Tests

```typescript
describe("lastDayOfMonth", () => {
  // Test for local time
  it("should return the last day of the same month in local time", () => {
    const input = new Date("2025-04-22T14:30:00");
    const result = lastDayOfMonth(input) as Date;

    expect(result.getFullYear()).toBe(2025);
    expect(result.getMonth()).toBe(3); // April
    expect(result.getDate()).toBe(30);
    expect(result.getHours()).toBe(0);
    expect(result.getMinutes()).toBe(0);
    expect(result.getSeconds()).toBe(0);
    expect(result.getMilliseconds()).toBe(0);
  });

  it("should correctly handle months with 31 days", () => {
    const input = new Date("2025-07-15");
    const result = lastDayOfMonth(input) as Date;
    expect(result.getDate()).toBe(31);
  });

  it("should correctly handle February in a leap year", () => {
    const input = new Date("2024-02-10");
    const result = lastDayOfMonth(input) as Date;
    expect(result.getDate()).toBe(29);
  });

  it("should return false for invalid input", () => {
    const result = lastDayOfMonth(new Date("invalid-date"));
    expect(result).toBe(false);
  });

  it("should not mutate the original date", () => {
    const original = new Date("2025-04-22T14:30:00");
    const copy = new Date(original.getTime());
    lastDayOfMonth(original);
    expect(original.getTime()).toBe(copy.getTime());
  });

  // Test for UTC time
  it("should return the last day of the month in UTC", () => {
    const input = new Date("2025-04-22T14:30:00");
    const result = lastDayOfMonth(input, true) as Date;

    expect(result.getUTCFullYear()).toBe(2025);
    expect(result.getUTCMonth()).toBe(3); // April
    expect(result.getUTCDate()).toBe(30);
    expect(result.getUTCHours()).toBe(0);
    expect(result.getUTCMinutes()).toBe(0);
    expect(result.getUTCSeconds()).toBe(0);
    expect(result.getUTCMilliseconds()).toBe(0);
  });

  it("should handle February in non-leap years (UTC)", () => {
    const input = new Date("2025-02-10");
    const result = lastDayOfMonth(input, true) as Date;
    expect(result.getUTCDate()).toBe(28);
  });

  it("should handle February in leap years (UTC)", () => {
    const input = new Date("2024-02-01");
    const result = lastDayOfMonth(input, true) as Date;
    expect(result.getUTCDate()).toBe(29);
  });
});
```
