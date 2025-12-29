---
sidebar_position: 11
title: "isWeekend"
description: "Detailed documentation for the 'isWeekend' function, this function takes a date and a boolean as input."
tags: ["typescript", "dates"]
version: "1.0.0"
---

# `isWeekend` Function

## Introduction

The `isWeekend` function determines whether a given `Date` object falls on a weekend — specifically, **Saturday (6)** or **Sunday (0)**. It can perform this check in either **local time** (default) or **UTC**, depending on the `utc` parameter.

## Import

```typescript
import { isWeekend } from "utility_lib";
```

## Function Definition

```typescript
export function isWeekend(date: Date, utc: boolean = false): boolean {
  if (!isValidDate(date)) return false;

  if (utc) {
    const day = date.getUTCDay();
    return day === 0 || day === 6; // Sunday = 0, Saturday = 6
  }

  const day = date.getDay();
  return day === 0 || day === 6; // JavaScript `getDay()` Sunday = 0 and Saturday = 6.
}
```

### Arguments

`date: Date`: The date to check.

`utc: boolean = false`: If true, checks the weekend status in UTC time. If false, checks in local time.

### Returns

`boolean`: Returns `True` if it's a weekend, `false` otherwise.

### Example

```typescript
// Local time
isWeekend(new Date("2025-04-19")); // => true (Saturday)
isWeekend(new Date("2025-04-20")); // => true (Sunday)
isWeekend(new Date("2025-04-21")); // => false (Monday)

// UTC time
isWeekend(new Date("2025-04-19T00:00:00Z"), true); // => true (Saturday)
isWeekend(new Date("2025-04-20T00:00:00Z"), true); // => true (Sunday)
isWeekend(new Date("2025-04-21T00:00:00Z"), true); // => false (Monday)
```

### Tests

```typescript
describe("isWeekend", () => {
  // Local time tests
  describe("Local time", () => {
    it("should return true for a Saturday", () => {
      const saturday = new Date("2025-04-19");
      expect(isWeekend(saturday)).toBe(true);
    });

    it("should return true for a Sunday", () => {
      const sunday = new Date("2025-04-20");
      expect(isWeekend(sunday)).toBe(true);
    });

    it("should return false for a weekday", () => {
      const monday = new Date("2025-04-21");
      expect(isWeekend(monday)).toBe(false);
    });

    it("should return false for invalid date", () => {
      expect(isWeekend(new Date("invalid-date"))).toBe(false);
    });

    it("should not throw on edge case midnight time", () => {
      const edgeCase = new Date("2025-04-20T00:00:00");
      expect(() => isWeekend(edgeCase)).not.toThrow();
    });
  });

  // UTC time tests
  describe("UTC time", () => {
    it("should return true for a Saturday in UTC", () => {
      const saturdayUTC = new Date("2025-04-19T00:00:00Z");
      expect(isWeekend(saturdayUTC, true)).toBe(true);
    });

    it("should return true for a Sunday in UTC", () => {
      const sundayUTC = new Date("2025-04-20T00:00:00Z");
      expect(isWeekend(sundayUTC, true)).toBe(true);
    });

    it("should return false for a Monday in UTC", () => {
      const mondayUTC = new Date("2025-04-21T00:00:00Z");
      expect(isWeekend(mondayUTC, true)).toBe(false);
    });

    it("should return false for invalid date", () => {
      expect(isWeekend(new Date("invalid-date"), true)).toBe(false);
    });

    it("should accurately handle time zone neutrality", () => {
      const ambiguousDate = new Date(Date.UTC(2025, 3, 19, 23, 59, 59)); // 2025-04-19T23:59:59Z
      expect(isWeekend(ambiguousDate, true)).toBe(true);
    });
  });
});
```
