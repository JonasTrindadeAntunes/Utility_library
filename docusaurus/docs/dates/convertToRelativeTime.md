---
sidebar_position: 8
title: "convertToRelativeTime"
description: "Detailed documentation for the 'convertToRelativeTime' function, this function takes a date as input."
tags: ["typescript", "dates"]
version: "1.0.0"
---

# `convertToRelativeTime` Function

## Introduction

The `convertToRelativeTime` function is used to convert a date to a relative time string ("x minutes ago", "y days ago"). When dealing with time calculations, one common consideration is the use of **UTC** (Coordinated Universal Time) to avoid local time zone effects. However, in this case, we do not need to convert the input date or current date to UTC explicitly because the function's main goal is to compare the current system time with the input date in the user's local time zone.

In other words, the difference between the current date and the input date is inherently dependent on the local time zone where the code is executed. Since relative time calculations (e.g., "2 days ago") are often displayed in the local time context, converting everything to UTC would remove the sense of "locality" which might not be necessary for this use case.

## Import

```typescript
import { convertToRelativeTime } from "utility_lib";
```

## Function Definition

```typescript
export function convertToRelativeTime(date: Date): string {
  if (!isValidDate(date)) return "";

  const currentTime = new Date();
  const differenceInMs = date.getTime() - currentTime.getTime();
  const isFuture = differenceInMs > 0;
  const absDiff = Math.abs(differenceInMs);

  const seconds = Math.floor(absDiff / 1000);
  const minutes = Math.floor(seconds / 60);
  const hours = Math.floor(minutes / 60);
  const days = Math.floor(hours / 24);
  const months = Math.floor(days / 30);
  const years = Math.floor(days / 365);

  const suffix = isFuture ? "from now" : "ago";

  if (years > 0)
    return years === 1 ? `1 year ${suffix}` : `${years} years ${suffix}`;
  if (months > 0)
    return months === 1 ? `1 month ${suffix}` : `${months} months ${suffix}`;
  if (days > 0)
    return days === 1 ? `1 day ${suffix}` : `${days} days ${suffix}`;
  if (hours > 0)
    return hours === 1 ? `1 hour ${suffix}` : `${hours} hours ${suffix}`;
  if (minutes > 0)
    return minutes === 1
      ? `1 minute ${suffix}`
      : `${minutes} minutes ${suffix}`;
  if (seconds > 0)
    return seconds === 1
      ? `1 second ${suffix}`
      : `${seconds} seconds ${suffix}`;

  return "In the present"; // Time difference less than a second
}
```

### Arguments

`date: Date`: The date to convert to relative time.

### Returns

`string`: Returns a string representing the relative time.

### Example

```typescript
const date1 = new Date("2025-04-20T10:30:00");
convertToRelativeTime(date1); // => "2 days ago"

const date2 = new Date("2023-04-20T10:30:00");
convertToRelativeTime(date2); // => "2 years ago"

const date3 = new Date();
convertToRelativeTime(date3); // => "In the present"
```

### Tests

```typescript
describe("convertToRelativeTime", () => {
  const fixedNow = new Date("2025-04-22T12:00:00");

  beforeEach(() => {
    vi.useFakeTimers();
    vi.setSystemTime(fixedNow);
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('should return "In the present" for a date equal to now', () => {
    expect(convertToRelativeTime(new Date("2025-04-22T12:00:00"))).toBe(
      "In the present"
    );
  });

  it('should return "1 second ago"', () => {
    expect(convertToRelativeTime(new Date("2025-04-22T11:59:59"))).toBe(
      "1 second ago"
    );
  });

  it('should return "45 seconds ago"', () => {
    expect(convertToRelativeTime(new Date("2025-04-22T11:59:15"))).toBe(
      "45 seconds ago"
    );
  });

  it('should return "1 minute ago"', () => {
    expect(convertToRelativeTime(new Date("2025-04-22T11:59:00"))).toBe(
      "1 minute ago"
    );
  });

  it('should return "10 minutes ago"', () => {
    expect(convertToRelativeTime(new Date("2025-04-22T11:50:00"))).toBe(
      "10 minutes ago"
    );
  });

  it('should return "1 hour ago"', () => {
    expect(convertToRelativeTime(new Date("2025-04-22T11:00:00"))).toBe(
      "1 hour ago"
    );
  });

  it('should return "3 hours ago"', () => {
    expect(convertToRelativeTime(new Date("2025-04-22T09:00:00"))).toBe(
      "3 hours ago"
    );
  });

  it('should return "1 day ago"', () => {
    expect(convertToRelativeTime(new Date("2025-04-21T12:00:00"))).toBe(
      "1 day ago"
    );
  });

  it('should return "5 days ago"', () => {
    expect(convertToRelativeTime(new Date("2025-04-17T12:00:00"))).toBe(
      "5 days ago"
    );
  });

  it('should return "1 month ago"', () => {
    expect(convertToRelativeTime(new Date("2025-03-22T12:00:00"))).toBe(
      "1 month ago"
    );
  });

  it('should return "6 months ago"', () => {
    expect(convertToRelativeTime(new Date("2024-10-22T12:00:00"))).toBe(
      "6 months ago"
    );
  });

  it('should return "1 year ago"', () => {
    expect(convertToRelativeTime(new Date("2024-04-22T12:00:00"))).toBe(
      "1 year ago"
    );
  });

  it('should return "2 years ago"', () => {
    expect(convertToRelativeTime(new Date("2023-04-22T12:00:00"))).toBe(
      "2 years ago"
    );
  });

  it("should return empty string for invalid date", () => {
    expect(convertToRelativeTime(new Date("invalid-date"))).toBe("");
  });
});
```
