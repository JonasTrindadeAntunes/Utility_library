---
sidebar_position: 5
title: "isSameDay"
description: "Detailed documentation for the 'isSameDay' function, this function takes two dates and a boolean as input."
tags: ["typescript", "dates"]
version: "1.0.0"
---

# `isSameDay` Function

## Introduction

The `isSameDay` function is used to check if two Date objects represent the same calendar day .

**Use a local time-based comparison (without UTC) when:**

1. You want to compare two dates as perceived by the user, in their local time zone.

2. For example, if you're building a scheduling or calendar app, where users from different time zones should see events as occurring on their local day.

3. The comparison is more context-sensitive to the user's specific time zone and might need to account for local shifts like Daylight Saving Time.

**Use UTC comparison when:**

1. You want to check if two dates are on the same calendar day, independent of time zone.

2. You're working with dates that are standardized to UTC, such as timestamps from servers, APIs, or logs where local time doesn't matter.

3. You are dealing with global applications or events that span multiple time zones and need to treat all timestamps uniformly.

## Import

```typescript
import { isSameDay } from "utility_lib";
```

## Function Definition

```typescript
export function isSameDay(
  date1: Date,
  date2: Date,
  utc: boolean = false
): boolean {
  if (!isValidDate(date1, date2)) return false;

  if (utc) {
    return (
      date1.getUTCFullYear() === date2.getUTCFullYear() &&
      date1.getUTCMonth() === date2.getUTCMonth() &&
      date1.getUTCDate() === date2.getUTCDate()
    );
  }

  return (
    date1.getFullYear() === date2.getFullYear() &&
    date1.getMonth() === date2.getMonth() &&
    date1.getDate() === date2.getDate()
  );
}
```

### Arguments

`date1: Date`: The first date to compare.

`date2: Date`: The second date to compare.

`utc: boolean = false`: Whether to compare using UTC time.

### Returns

`boolean`: Returns `true` if both dates fall on the same calendar day, otherwise `false`.

### Example

```typescript
// Local time comparison
const date1 = new Date("2025-04-22T00:00:00");
const date2 = new Date("2025-04-22T23:59:59");

isSameDay(date1, date2); // => true

// UTC time comparison

const date1 = new Date("2025-04-22T00:00:00Z");
const date2 = new Date("2025-04-22T23:59:59Z");

isSameDay(date1, date2, true); // => true
```

### Tests

```typescript
describe("isSameDay", () => {
  // Tests for local time comparison
  describe("local time comparison", () => {
    it("should return true for same calendar day", () => {
      const date1 = new Date("2025-04-22T00:00:00");
      const date2 = new Date("2025-04-22T23:59:59");
      expect(isSameDay(date1, date2)).toBe(true);
    });

    it("should return false for different days", () => {
      const date1 = new Date("2025-04-22T23:59:59");
      const date2 = new Date("2025-04-23T00:00:00");
      expect(isSameDay(date1, date2)).toBe(false);
    });

    it("should return false for invalid dates", () => {
      const invalid = new Date("invalid");
      expect(isSameDay(invalid, new Date())).toBe(false);
    });

    it("should handle same timestamp", () => {
      const date = new Date("2025-04-22T12:00:00");
      expect(isSameDay(date, new Date(date))).toBe(true);
    });
  });

  // Tests for UTC time comparison
  describe("UTC time comparison", () => {
    it("should return true for same UTC day", () => {
      const date1 = new Date("2025-04-22T00:00:00Z");
      const date2 = new Date("2025-04-22T23:59:59Z");
      expect(isSameDay(date1, date2, true)).toBe(true);
    });

    it("should return false for different UTC days", () => {
      const date1 = new Date("2025-04-22T23:59:59Z");
      const date2 = new Date("2025-04-23T00:00:00Z");
      expect(isSameDay(date1, date2, true)).toBe(false);
    });

    it("should return false for invalid inputs", () => {
      const invalid = new Date("invalid");
      expect(isSameDay(invalid, new Date(), true)).toBe(false);
    });

    it("should handle exact same UTC timestamp", () => {
      const date = new Date("2025-04-22T14:00:00Z");
      expect(isSameDay(date, new Date(date), true)).toBe(true);
    });
  });
});
```
