---
sidebar_position: 4
title: "addToDate"
description: "Detailed documentation for the 'addToDate' function, this function takes a date, seconds,minutes, hours, days, months, years and a boolean as input."
tags: ["typescript", "dates"]
version: "1.0.0"
---

# `addToDate` Function

## Introduction

The `addToDate` function allows to manipulate a given date by adding a specified number of seconds, minutes, hours, days, months and years.
It provides flexibility to work with both `local time` and `UTC time`, depending on the value of the utc parameter.
By default, the function uses local time for the calculations, but you can switch to UTC mode for consistent date manipulation across time zones.

## Import

```typescript
import { addToDate } from "utility_lib";
```

## Function Definition

```typescript
export function addToDate(
  date: Date,
  seconds: number = 0,
  minutes: number = 0,
  hours: number = 0,
  days: number = 0,
  months: number = 0,
  years: number = 0,
  utc: boolean = false
): Date | boolean {
  if (!isValidDate(date)) return false;
  if (!isValidInteger(seconds, minutes, hours, days, months, years))
    return false;
  if (
    seconds < 0 ||
    minutes < 0 ||
    hours < 0 ||
    days < 0 ||
    months < 0 ||
    years < 0
  )
    return false;

  if (utc) {
    const newDate = new Date(date);

    if (seconds != 0) newDate.setUTCSeconds(newDate.getUTCSeconds() + seconds);

    if (minutes !== 0) newDate.setUTCMinutes(newDate.getUTCMinutes() + minutes);

    if (hours !== 0) newDate.setUTCHours(newDate.getUTCHours() + hours);

    if (days !== 0) newDate.setUTCDate(newDate.getUTCDate() + days);

    if (months !== 0) newDate.setUTCMonth(newDate.getUTCMonth() + months);

    if (years !== 0) newDate.setUTCFullYear(newDate.getUTCFullYear() + years);

    return newDate;
  }

  const newDate = new Date(date);

  if (seconds !== 0) newDate.setSeconds(newDate.getSeconds() + seconds);

  if (minutes !== 0) newDate.setMinutes(newDate.getMinutes() + minutes);

  if (hours !== 0) newDate.setHours(newDate.getHours() + hours);

  if (days !== 0) newDate.setDate(newDate.getDate() + days);

  if (months !== 0) newDate.setMonth(newDate.getMonth() + months);

  if (years !== 0) newDate.setFullYear(newDate.getFullYear() + years);

  return newDate;
}
```

### Arguments

`date: Date`: The initial date.

`seconds: number = 0`: The number of seconds to add. `Defaults` to 0.

`minutes: number = 0`: The number of minutes to add. `Defaults` to 0.

`hours: number = 0`: The number of hours to add. `Defaults` to 0.

`days: number = 0`: The number of days to add. `Defaults` to 0.

`months: number = 0`: The number of months to add. `Defaults` to 0.

`years: number = 0`: The number of years to add. `Defaults` to 0.

`utc: boolean = false`: Whether to use UTC methods for date manipulation.

### Returns

`Date | boolean`: Returns the resulting date after adding the specified values or `false` if the input date is invalid or non-numeric values are passed for time units.

### Example

```typescript
// Local time
const initialDate = new Date("2025-04-22T14:30:00");

addToDate(initialDate, 0, 0, 5, 0, 0, 0); // Add 5 hours => 2025-04-22T19:30:00

addToDate(initialDate, 0, 0, 0, 10, 0, 0); // Add 10 days => 2025-05-02T14:30:00

addToDate(initialDate, 0, 0, 0, 0, 2, 0); // Add 2 months => 2025-06-22T14:30:00

addToDate(initialDate, 0, 0, 3, 7, 1, 0); // Add 3 hours, 7 days, and 1 month => 2025-05-29T17:30:00

// Using UTC mode
const initialDate = new Date("2025-04-22T14:30:00Z");

//Portugal GMT+0100

addToDate(initialDate, 0, 0, 5, 0, 0, 0, true); // Add 5 hours => 2025-04-22T20:30:00

addToDate(initialDate, 0, 0, 0, 10, 0, 0, true); // Add 10 days => 2025-05-02T15:30:00

addToDate(initialDate, 0, 0, 0, 0, 2, 0, true); // Add 2 months => 2025-06-22T15:30:00

addToDate(initialDate, 0, 0, 3, 7, 1, 0, true); // Add 3 hours, 7 days, and 1 month => 2025-05-29T18:30:00
```

### Tests

```typescript
describe("addToDate (local time and UTC time)", () => {
  // Base date for testing
  const baseDate = new Date("2025-04-22T14:30:00"); // Local time
  const baseDateUTC = new Date("2025-04-22T14:30:00Z"); // UTC time

  // Tests for local time
  describe("Local time", () => {
    it("should add hours correctly", () => {
      const result = addToDate(baseDate, 5) as Date;
      const expected = new Date("2025-04-22T14:30:00");
      expect(result.getFullYear()).toBe(expected.getFullYear());
      expect(result.getMonth()).toBe(expected.getMonth());
      expect(result.getDate()).toBe(expected.getDate());
      expect(result.getHours()).toBe(expected.getHours());
      expect(result.getMinutes()).toBe(expected.getMinutes());
    });

    it("should add days correctly", () => {
      const result = addToDate(baseDate, 0, 0, 0, 10, 0, 0) as Date;
      const expected = new Date("2025-05-02T14:30:00");
      expect(result.toString()).toBe(expected.toString());
    });

    it("should add months correctly", () => {
      const result = addToDate(baseDate, 0, 0, 0, 0, 2, 0) as Date;
      const expected = new Date("2025-06-22T14:30:00");
      expect(result.toString()).toBe(expected.toString());
    });

    it("should add hours, days, and months together correctly", () => {
      const result = addToDate(baseDate, 0, 0, 3, 7, 1, 0) as Date;
      const expected = new Date("2025-05-29T17:30:00");
      expect(result.toString()).toBe(expected.toString());
    });

    it("should return false for invalid date", () => {
      const result = addToDate(new Date("invalid-date"), 1, 2, 3);
      expect(result).toBe(false);
    });

    it("should not mutate the original date", () => {
      const original = new Date(baseDate);
      addToDate(original, 1, 1, 1);
      expect(original.toString()).toBe(baseDate.toString());
    });
  });

  // Tests for UTC time
  describe("UTC time", () => {
    it("should add hours correctly in UTC", () => {
      const result = addToDate(baseDateUTC, 0, 0, 5, 0, 0, 0, true) as Date;
      const expected = new Date("2025-04-22T19:30:00Z");
      expect(result.toISOString()).toBe(expected.toISOString());
    });

    it("should add days correctly in UTC", () => {
      const result = addToDate(baseDateUTC, 0, 0, 0, 10, 0, 0, true) as Date;
      const expected = new Date("2025-05-02T14:30:00Z");
      expect(result.toISOString()).toBe(expected.toISOString());
    });

    it("should add months correctly in UTC", () => {
      const result = addToDate(baseDateUTC, 0, 0, 0, 0, 2, 0, true) as Date;
      const expected = new Date("2025-06-22T14:30:00Z");
      expect(result.toISOString()).toBe(expected.toISOString());
    });

    it("should add hours, days, and months together correctly in UTC", () => {
      const result = addToDate(baseDateUTC, 0, 0, 3, 7, 1, 0, true) as Date;
      const expected = new Date("2025-05-29T17:30:00Z");
      expect(result.toISOString()).toBe(expected.toISOString());
    });

    it("should return false for invalid UTC date", () => {
      const result = addToDate(
        new Date("invalid-date"),
        0,
        0,
        0,
        1,
        1,
        1,
        true
      );
      expect(result).toBe(false);
    });

    it("should return false for invalid UTC input types", () => {
      // @ts-expect-error - intentionally wrong input
      const result = addToDate(baseDateUTC, "5", 1, 1, true);
      expect(result).toBe(false);
    });

    it("should handle leap year date correctly in UTC", () => {
      const result = addToDate(
        new Date("2024-02-29T08:00:00Z"),
        0,
        0,
        0,
        0,
        1,
        0,
        true
      ) as Date;
      const expected = new Date("2024-03-29T08:00:00Z");
      expect(result.toISOString()).toBe(expected.toISOString());
    });

    it("should not mutate the original UTC date", () => {
      const copy = new Date(baseDateUTC);
      addToDate(copy, 0, 0, 2, 2, 2, 0, true);
      expect(copy.toISOString()).toBe(baseDateUTC.toISOString());
    });
  });
});
```
