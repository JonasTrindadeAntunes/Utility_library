---
sidebar_position: 9
title: "removeDuplicatesByKeyInArray"
description: "Detailed documentation for the 'removeDuplicatesByKeyInArray' function, this function takes an array, a key and a boolean as input."
tags: ["typescript", "arrays"]
version: "1.0.0"
---

# `removeDuplicatesByKeyInArray` Function

## Introduction

The `removeDuplicatesByKeyInArray` function removes duplicate objects from an array based on a specified key.

- The comparison supports case sensitivity for string values.
- Only the first occurrence of each unique key value is retained.

## Import

```typescript
import { removeDuplicatesByKeyInArray } from "utility_lib";
```

## Function Definition

```typescript
export function removeDuplicatesByKeyInArray<T, K extends keyof T>(
  array: Array<T>,
  key: K,
  caseSensitive: boolean = false
): Array<T> {
  if (!isValidArray(array)) return [];

  const seen = new Set<string>();
  const result = new Array<T>();

  for (const item of array) {
    const keyValue = item[key];

    if (isValidPrimitive(keyValue)) {
      const primitive = handlePrimitives(keyValue, caseSensitive);

      if (!seen.has(primitive)) {
        seen.add(primitive);
        result.push(item);
      }
    }
  }

  return result;
}
```

### Arguments

`arr: Array<T>`: The input array of objects to be filtered.

`key: K` - The key in the objects used to check for duplicates.

`caseSensitive: boolean = false` - Whether string comparison should be case-sensitive.

### Returns

`Array<T>`: Return a new array with duplicate objects removed based on the specified key.

### Example

```typescript
const arr = [
  { name: "Jonas", age: 29, occupation: "Developer" },
  { name: "Jonas", age: 30, occupation: "Designer" },
  { name: "Joao", age: 30, occupation: "Designer" },
];

removeDuplicatesByKeyInArray(arr, "name");
// => {name: 'Jonas', age: 29, occupation: 'Developer'}
// => {name: 'Joao', age: 30, occupation: 'Designer'}

const obj = [
  { name: "Jonas", age: 29 },
  { name: "Jonas", age: 29 }, // Duplicate of the first object
  { name: "Jonas", age: 29 }, // Duplicate of the first object

  { name: "jonas", age: 30 }, // Duplicate of the first object if caseSensitive = false
  { name: "jonas", age: 30 }, // Duplicate of the first object if caseSensitive = false
  { name: "jonas", age: 30 }, // Duplicate of the first object if caseSensitive = false
  { name: "Joao", age: 30 },
];
```

### Tests

```typescript
describe("removeDuplicatesByKeyInArray", () => {
  it("should remove duplicates based on the provided key", () => {
    const arr = [
      { name: "Jonas", age: 29, occupation: "Developer" },
      { name: "Jonas", age: 30, occupation: "Designer" },
      { name: "Joao", age: 30, occupation: "Designer" },
    ];

    const result = removeDuplicatesByKeyInArray(arr, "name");

    expect(result).toEqual([
      { name: "Jonas", age: 29, occupation: "Developer" },
      { name: "Joao", age: 30, occupation: "Designer" },
    ]);
  });

  it("should return the same array if there are no duplicates", () => {
    const arr = [
      { name: "Jonas", age: 29, occupation: "Developer" },
      { name: "Joao", age: 30, occupation: "Designer" },
    ];

    const result = removeDuplicatesByKeyInArray(arr, "name");
    expect(result).toEqual(arr);
  });

  it("should handle objects with missing keys", () => {
    const arr = [
      { name: "Jonas", age: 29, occupation: "Developer" },
      { age: 30, occupation: "Designer" },
      { name: "Joao", age: 30, occupation: "Designer" },
    ];

    const result = removeDuplicatesByKeyInArray(arr, "name");

    expect(result).toEqual([
      { name: "Jonas", age: 29, occupation: "Developer" },
      { age: 30, occupation: "Designer" },
      { name: "Joao", age: 30, occupation: "Designer" },
    ]);
  });
});
```
