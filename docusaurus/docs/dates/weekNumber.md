---
sidebar_position: 3
title: "weekNumber"
description: "Detailed documentation for the 'weekNumber' function, this function takes a date and a boolean as input."
tags: ["typescript", "dates"]
version: "1.0.0"
---

# `weekNumber` Function

## Introduction

The `weekNumber` function is used to calculate the week number of the year for a given date, offering two distinct modes for week calculation:

- **Local Week (default)**: Weeks start on **Sunday**, with the first week beginning on January 1st.
- **ISO 8601 Week Numbering** (when `iso` is `true`): Follows the **ISO 8601 standard**, where:
  - Weeks start on **Monday**.
  - Week 1 is the one containing the **first Thursday** of the year.

## Import

```typescript
import { weekNumber } from "utility_lib";
```

## Function Definition

```typescript
export function weekNumber(date: Date, iso: boolean = false): number {
  if (!isValidDate(date)) return 0;

  if (iso) {
    const newDate = new Date(
      Date.UTC(date.getFullYear(), date.getMonth(), date.getDate())
    );

    const dayNumber = newDate.getUTCDay() || 7; // Make Sunday = 7
    newDate.setUTCDate(newDate.getUTCDate() + 4 - dayNumber); // Adjust to Thursday of the week

    const startOfYear = new Date(Date.UTC(newDate.getUTCFullYear(), 0, 1));

    const differenceInMs = newDate.getTime() - startOfYear.getTime();

    const differenceInDays =
      Math.floor(differenceInMs / (1000 * 60 * 60 * 24)) + 1; // Convert milliseconds to days and offset by 1

    const weekNumberISO = Math.ceil(differenceInDays / 7);

    return weekNumberISO;
  }

  const startOfYear = new Date(date.getFullYear(), 0);

  const differenceInMs = date.getTime() - startOfYear.getTime();

  const differenceInDays = Math.floor(differenceInMs / (1000 * 60 * 60 * 24)); // Convert milliseconds to days

  const weekNumber = Math.floor(differenceInDays / 7) + 1;

  return weekNumber;
}
```

### Arguments

`date: Date`: The date to evaluate.

`iso: boolean = false`: If true, returns the ISO 8601 week number. If false, returns the week number based on the local date.

### Returns

`number`: Returns the week number of the year (1–53).

### Example

```typescript
weekNumber(new Date("2025-01-01")); // => 1
weekNumber(new Date("2025-12-31")); // => 53

weekNumber(new Date("2025-01-01"), true); // => 1 (ISO week)
weekNumber(new Date("2025-12-28"), true); // => 52 (ISO week - Dec 28 is part of the last week of 2025)
weekNumber(new Date("2025-12-31"), true); // => 1 (ISO week - Dec 31 is part of the first week of 2026)
```

### Tests

```typescript
describe("weekNumber (Local time and ISO 8601)", () => {
  // Local time tests
  it("should return 1 for January 1, 2025 (local)", () => {
    const date = new Date("2025-01-01");
    expect(weekNumber(date, false)).toBe(1); // Local time
  });

  it("should return 53 for December 31, 2025 (local)", () => {
    const date = new Date("2025-12-31");
    expect(weekNumber(date, false)).toBe(53);
  });

  it("should return 2 for January 8, 2025 (local)", () => {
    const date = new Date("2025-01-08");
    expect(weekNumber(date, false)).toBe(2);
  });

  it("should return 0 for an invalid date (local)", () => {
    const date = new Date("invalid-date");
    expect(weekNumber(date, false)).toBe(0);
  });

  it("should return correct week number for a Sunday (local)", () => {
    const date = new Date("2025-01-05");
    expect(weekNumber(date, false)).toBe(1);
  });

  it("should return correct week number for mid-year (local)", () => {
    const date = new Date("2025-06-15");
    expect(weekNumber(date, false)).toBe(24);
  });

  it("should return correct week number for a leap year day (local)", () => {
    const date = new Date("2024-02-29");
    expect(weekNumber(date, false)).toBe(9);
  });

  // ISO 8601 tests
  it("should return 1 for January 1, 2025 (Wednesday, ISO)", () => {
    const date = new Date("2025-01-01");
    expect(weekNumber(date, true)).toBe(1); // ISO week
  });

  it("should return 52 for December 28, 2025 (Sunday, ISO)", () => {
    const date = new Date("2025-12-28");
    expect(weekNumber(date, true)).toBe(52);
  });

  it("should return 1 for December 31, 2025 (Wednesday, ISO)", () => {
    const date = new Date("2025-12-31");
    expect(weekNumber(date, true)).toBe(1);
  });

  it("should return 0 for an invalid date (ISO)", () => {
    const date = new Date("invalid-date");
    expect(weekNumber(date, true)).toBe(0);
  });

  it("should return correct ISO week number for leap year day (2024-02-29)", () => {
    const date = new Date("2024-02-29");
    expect(weekNumber(date, true)).toBe(9);
  });

  it("should return 53 for December 31, 2020 (Thursday, ISO)", () => {
    const date = new Date("2020-12-31");
    expect(weekNumber(date, true)).toBe(53);
  });

  it("should return 1 for January 4, 2021 (Monday, ISO)", () => {
    const date = new Date("2021-01-04");
    expect(weekNumber(date, true)).toBe(1);
  });

  it("should return 1, part of week 1 of 2020 (2019-12-30, ISO)", () => {
    const date = new Date("2019-12-30");
    expect(weekNumber(date, true)).toBe(1);
  });
});
```
