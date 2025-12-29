---
sidebar_position: 14
title: "formatDate"
description: "Detailed documentation for the 'formatDate' function, this function takes a date and a string as input."
tags: ["typescript", "dates"]
version: "1.0.0"
---

# `formatDate` Function

## Introduction

The `formatDate` function is used to format a date object into a string using a given format.

**Supports tokens:**

- YYYY: full year (2025)
- MM: month (01-12)
- DD: day of the month (01-31)
- HH: hours (00-23)
- mm: minutes (00-59)
- ss: seconds (00-59)
- Z: timezone offset ("+00:00", "-05:00")

## Import

```typescript
import { formatDate } from "utility_lib";
```

## Function Definition

```typescript
function formatTimezoneOffset(date: Date): string {
  const pad = (num: number) => String(num).padStart(2, "0");

  const offset = -date.getTimezoneOffset(); //in minutes

  const sign = offset >= 0 ? "+" : "-"; // Determine the sign of the offset

  const hours = pad(Math.floor(Math.abs(offset) / 60));

  const minutes = pad(Math.abs(offset) % 60);

  return `${sign}${hours}:${minutes}`;
}

export function formatDate(date: Date, format: string): string {
  if (!isValidDate(date)) return "";

  const pad = (num: number) => String(num).padStart(2, "0");

  const replacements = new Map<string, string>([
    ["YYYY", date.getFullYear().toString()],
    ["MM", pad(date.getMonth() + 1)],
    ["DD", pad(date.getDate())],
    ["HH", pad(date.getHours())],
    ["mm", pad(date.getMinutes())],
    ["ss", pad(date.getSeconds())],
    ["Z", formatTimezoneOffset(date)],
  ]);

  let formatted = format;

  for (const [key, value] of replacements) {
    formatted = formatted.replace(key, value);
  }

  return formatted;
}
```

### Arguments

`date: Date`: The Date object to format.

`format: string`: The desired format string.

### Returns

`string`: Returns a formatted date string.

### Example

```typescript
formatDate(new Date("2025-04-22T14:30:00"), "YYYY-MM-DD"); // => 2025-04-22
formatDate(new Date("2025-04-22T14:30:00"), "DD/MM/YYYY HH:mm"); // => 22/04/2025 14:30
formatDate(new Date("2025-04-22T14:30:45"), "HH:mm:ss"); // => 14:30:45

formatDate(new Date("2025-04-22T14:30:00"), "YYYY-MM-DD"); // => 2025-04-22
formatDate(new Date("2025-04-22T14:30:00Z"), "YYYY-MM-DDTHH:mm:ssZ"); // => 2025-04-22T15:30:00+01:00
```

### Tests

```typescript
describe("formatDate", () => {
  it("should format date as YYYY-MM-DD", () => {
    const date = new Date("2025-04-22T14:30:00");
    expect(formatDate(date, "YYYY-MM-DD")).toBe("2025-04-22");
  });

  it("should format date as DD/MM/YYYY HH:mm", () => {
    const date = new Date("2025-04-22T14:30:00");
    expect(formatDate(date, "DD/MM/YYYY HH:mm")).toBe("22/04/2025 14:30");
  });

  it("should format date as HH:mm:ss", () => {
    const date = new Date("2025-04-22T14:30:45");
    expect(formatDate(date, "HH:mm:ss")).toBe("14:30:45");
  });

  it("should format date with timezone offset as YYYY-MM-DDTHH:mm:ssZ", () => {
    const date = new Date("2025-04-22T14:30:00Z"); // UTC
    expect(formatDate(date, "YYYY-MM-DDTHH:mm:ssZ")).toBe(
      "2025-04-22T15:30:00+01:00"
    );
  });

  it("should format date with timezone offset as YYYY-MM-DDTHH:mm:ssZ for non-UTC time", () => {
    const date = new Date("2025-04-22T14:30:00+01:00"); // GMT+01:00
    expect(formatDate(date, "YYYY-MM-DDTHH:mm:ssZ")).toBe(
      "2025-04-22T14:30:00+01:00"
    );
  });

  it("should return empty string for invalid date input", () => {
    const date = new Date("invalid-date");
    expect(formatDate(date, "YYYY-MM-DD")).toBe("");
  });
});
```
