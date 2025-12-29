---
sidebar_position: 2
title: "differenceBetweenDates"
description: "Detailed documentation for the 'differenceBetweenDates' function, this function takes two dates as input."
tags: ["typescript", "dates"]
version: "1.0.0"
---

# `differenceBetweenDates` Function

## Introduction

The `differenceBetweenDates` function is used calculates the absolute difference in days between two dates.

## Import

```typescript
import { differenceBetweenDates } from "utility_lib";
```

## Function Definition

```typescript
export function differenceBetweenDates(date1: Date, date2: Date): number {
  if (!isValidDate(date1, date2)) return 0;

  const timeDifference = Math.abs(date2.getTime() - date1.getTime()); // Calculate the absolute difference in milliseconds

  return Math.ceil(timeDifference / (1000 * 3600 * 24)); // 1000 * 3600 * 24 = 86,400,000 milliseconds in one day
}
```

### Arguments

`date1: Date`: The first date.

`date2: Date`: The second date.

### Returns

`number`: Returns the number of full days between the two dates, rounded up.

### Example

```typescript
const date1 = new Date("2025-04-01");
const date2 = new Date("2025-04-05");
differenceBetweenDates(date1, date2); // => 4

const date1 = new Date("2025-04-10");
const date2 = new Date("2025-04-08");
differenceBetweenDates(date1, date2); // => 2
```

### Tests

```typescript
describe("differenceBetweenDates", () => {
  it("should return 4 for dates 2025-04-01 and 2025-04-05", () => {
    const date1 = new Date("2025-04-01");
    const date2 = new Date("2025-04-05");
    expect(differenceBetweenDates(date1, date2)).toBe(4);
  });

  it("should return 2 for dates 2025-04-10 and 2025-04-08", () => {
    const date1 = new Date("2025-04-10");
    const date2 = new Date("2025-04-08");
    expect(differenceBetweenDates(date1, date2)).toBe(2);
  });

  it("should return 0 for identical dates", () => {
    const date = new Date("2025-04-10");
    expect(differenceBetweenDates(date, date)).toBe(0);
  });

  it("should handle invalid dates and return 0", () => {
    const invalidDate = new Date("invalid-date");
    const validDate = new Date("2025-04-01");
    expect(differenceBetweenDates(invalidDate, validDate)).toBe(0);
  });

  it("should return 1 for dates that are less than 24h apart but on different calendar days", () => {
    const date1 = new Date("2025-04-01T23:59:59");
    const date2 = new Date("2025-04-02T00:00:01");
    expect(differenceBetweenDates(date1, date2)).toBe(1);
  });
});
```
