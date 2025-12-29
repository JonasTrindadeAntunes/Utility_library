---
sidebar_position: 1
title: "isLeapYear"
description: "Detailed documentation for the 'isLeapYear' function, this function takes a string, a number or a date as input."
tags: ["typescript", "dates"]
version: "1.0.0"
---

# `isLeapYear` Function

## Introduction

The `isLeapYear` function is used to determine whether a given year is a leap year.
It accepts three types of input: a `string`, a `number`, or a `Date` object.

## Leap Year Validation Algorithm

![Leap Year Flowchart](./LeapYearFlowchart.jpg)

## Import

```typescript
import { isLeapYear } from "utility_lib";
```

## Function Definition

```typescript
export function isLeapYear(param?: number | string | Date): boolean {
  if (param === undefined || param === null) return false;

  if (typeof param === "number")
    return param % 4 === 0 && (param % 100 !== 0 || param % 400 === 0);

  if (typeof param === "string" && param.length !== 0) {
    const newDate = new Date(param);
    const year = newDate.getFullYear();
    return year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0);
  }

  if (param instanceof Date)
    return (
      param.getFullYear() % 4 === 0 &&
      (param.getFullYear() % 100 !== 0 || param.getFullYear() % 400 === 0)
    );

  return false;
}
```

### Arguments

`param?`: The input year.

- If a `string`, it should represent a valid date string or valid numerical year.
- If a `number`, it should be a valid year.
- If a `Date` object, the function extracts the year from it.

### Returns

`boolean`: Returns `true` if the given year is a leap year, otherwise `false`.

### Example

```typescript
isLeapYear(""); // => false
isLeapYear("12-01-2024"); // => true
isLeapYear(new Date("12-07-2024")); // => true
isLeapYear(new Date("12-07-2025")); // => false

isLeapYear("2016"); // => true
isLeapYear("2024"); // => true
isLeapYear("2032"); // => true
isLeapYear("2022"); // => false
isLeapYear("2025"); // => false
isLeapYear("2027"); // => false

isLeapYear(2016); // => true
isLeapYear(2024); // => true
isLeapYear(2032); // => true
isLeapYear(2022); // => false
isLeapYear(2025); // => false
isLeapYear(2027); // => false
```

### Tests

```typescript
describe("isLeapYear", () => {
  it("returns false for an empty string", () => {
    expect(isLeapYear("")).toBe(false);
  });

  it("returns true for a valid date string representing a leap year", () => {
    expect(isLeapYear("12-01-2024")).toBe(true);
  });

  it("returns true for a Date object representing a leap year", () => {
    expect(isLeapYear(new Date("12-07-2024"))).toBe(true);
  });

  it("returns false for a Date object representing a non-leap year", () => {
    expect(isLeapYear(new Date("12-07-2025"))).toBe(false);
  });

  it("returns true for a leap year string", () => {
    expect(isLeapYear("2016")).toBe(true);
  });

  it("returns true for a leap year string", () => {
    expect(isLeapYear("2024")).toBe(true);
  });

  it("returns true for a leap year string", () => {
    expect(isLeapYear("2032")).toBe(true);
  });

  it("returns false for a non-leap year string", () => {
    expect(isLeapYear("2022")).toBe(false);
  });

  it("returns false for a non-leap year string", () => {
    expect(isLeapYear("2025")).toBe(false);
  });

  it("returns false for a non-leap year string", () => {
    expect(isLeapYear("2027")).toBe(false);
  });

  it("returns true for a leap year number", () => {
    expect(isLeapYear(2016)).toBe(true);
  });

  it("returns true for a leap year number", () => {
    expect(isLeapYear(2024)).toBe(true);
  });

  it("returns true for a leap year number", () => {
    expect(isLeapYear(2032)).toBe(true);
  });

  it("returns false for a non-leap year number", () => {
    expect(isLeapYear(2022)).toBe(false);
  });

  it("returns false for a non-leap year number", () => {
    expect(isLeapYear(2025)).toBe(false);
  });

  it("returns false for a non-leap year number", () => {
    expect(isLeapYear(2027)).toBe(false);
  });
});
```
