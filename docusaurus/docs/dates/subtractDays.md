---
sidebar_position: 7
title: "subtractDays"
description: "Detailed documentation for the 'subtractDays' function, this function takes a date, a number and a boolean as input."
tags: ["typescript", "dates"]
version: "1.0.0"
---

# `subtractDays` Function

## Introduction

The `subtractDays` function returns a new date by subtracting a specified number of days from a given Date object. It supports both `local time` and `UTC-based` calculations, depending on the optional `utc` parameter.

## Import

```typescript
import { subtractDays } from "utility_lib";
```

## Function Definition

```typescript
export function subtractDays(
  date: Date,
  days: number,
  utc: boolean = false
): Date | boolean {
  if (!isValidDate(date) || !isValidInteger(days)) return false;

  const newDate = new Date(date);

  if (utc) {
    newDate.setUTCDate(newDate.getUTCDate() - days);
    return newDate;
  }

  newDate.setDate(newDate.getDate() - days);

  return newDate;
}
```

### Arguments

`date: Date`: The date from which days will be subtracted.

`days: number`: The number of days to subtract.

`boolean = false`: Whether to use UTC methods for subtraction.

### Returns

`Date | boolean`: Returns the new date after subtracting the specified number of days, or `false` if invalid input.

### Example

```typescript
// Local time
const date = new Date("2025-04-23T00:00:00");

subtractDays(date, 5); // => 2025-04-18T00:00:00

// UTC time
//Portugal GMT+0100

const dateUTC = new Date("2025-04-23T00:00:00Z");
subtractDays(dateUTC, 5, true); // => 2025-04-18T01:00:00
```

### Tests

```typescript
describe("subtractDays", () => {
  it("should subtract days correctly", () => {
    const date = new Date("2025-04-23T00:00:00");
    const result = subtractDays(date, 5) as Date;

    const expected = new Date("2025-04-18T00:00:00");
    expect(result.getFullYear()).toBe(expected.getFullYear());
    expect(result.getMonth()).toBe(expected.getMonth());
    expect(result.getDate()).toBe(expected.getDate());
    expect(result.getHours()).toBe(expected.getHours());
    expect(result.getMinutes()).toBe(expected.getMinutes());
  });

  it("should handle month rollover", () => {
    const date = new Date("2025-05-01T00:00:00");
    const result = subtractDays(date, 1) as Date;

    expect(result.getDate()).toBe(30);
    expect(result.getMonth()).toBe(3); // April
  });

  it("should handle leap years correctly", () => {
    const date = new Date("2024-03-01T00:00:00");
    const result = subtractDays(date, 1) as Date;

    expect(result.getDate()).toBe(29);
    expect(result.getMonth()).toBe(1);
  });

  it("should return false for invalid date", () => {
    expect(subtractDays(new Date("invalid"), 3)).toBe(false);
  });

  it("should return false for invalid days", () => {
    expect(subtractDays(new Date(), NaN)).toBe(false);
  });

  it("should not mutate the original date", () => {
    const original = new Date("2025-04-23T00:00:00");
    const originalCopy = new Date(original);
    subtractDays(originalCopy, 2);

    expect(originalCopy.getTime()).toBe(original.getTime());
  });
});
```
