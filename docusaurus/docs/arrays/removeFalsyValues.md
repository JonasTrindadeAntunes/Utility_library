---
sidebar_position: 6
title: "removeFalsyValues"
description: "Detailed documentation for the 'removeFalsyValues' function, this function takes an array as input."
tags: ["typescript", "arrays"]
version: "1.0.0"
---

# `removeFalsyValues` Function

## Introduction

The `removeFalsyValues` function is a utility designed to clean up arrays by removing all falsy values, with the exception of true. Falsy values include false, 0, '' (empty string), null, undefined, and NaN.

## Import

```typescript
import { removeFalsyValues } from "utility_lib";
```

## Function Definition

```typescript
export function removeFalsyValues<T>(array: Array<T>): Array<T> {
  if (!isValidArray(array)) return [];

  return array.filter((value) => Boolean(value));
}
```

### Arguments

`array: Array<T>`: An array of elements of type T.

### Returns

`Array<T>`: Returns a new array with all falsy values removed, except `true`.

### Example

```typescript
removeFalsyValues([0, 1, true, false, 2, "", 3, null, undefined, NaN, 4]);
// => [1, true, 2, 3, 4]

const complexArray = [
  0, // Falsy
  "", // Falsy
  null, // Falsy
  undefined, // Falsy
  NaN, // Falsy
  false, // Falsy
  true, // Truthy
  { key: "value" }, // Truthy (object)
  [1, 2, 3], // Truthy (array)
  { nested: { key: "value" } }, // Truthy (nested object)
  [], // Truthy (empty array)
  {}, // Truthy (empty object)
  42, // Truthy (number)
  () => {}, // Truthy (function)
];
```

### Tests

```typescript
describe("removeFalsyValues", () => {
  it("should remove all falsy values except true", () => {
    const input = [0, 1, true, false, 2, "", 3, null, undefined, NaN, 4];
    const result = removeFalsyValues(input);
    expect(result).toEqual([1, true, 2, 3, 4]);
  });

  it("should return an empty array when input is empty", () => {
    expect(removeFalsyValues([])).toEqual([]);
  });

  it("should remove all falsy values except true from a mixed array", () => {
    const input = [false, null, undefined, 0, "", NaN, true];
    expect(removeFalsyValues(input)).toEqual([true]);
  });

  it("should return only `true` when input is all falsy except true", () => {
    const input = [false, null, 0, "", NaN, undefined, true];
    const result = removeFalsyValues(input);
    expect(result).toEqual([true]);
  });
});
```
