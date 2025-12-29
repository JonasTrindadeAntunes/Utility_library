---
sidebar_position: 7
title: "sortArrayByKey"
description: "Detailed documentation for the 'sortArrayByKey' function, this function takes an array, a key, and a boolean as input."
tags: ["typescript", "arrays"]
version: "1.0.0"
---

# `sortArrayByKey` Function

## Introduction

The `sortArrayByKey` function is a utility function to sort an array of objects based on a specific key. The sorting can be done in either ascending or descending order, with ascending as the default.

## Import

```typescript
import { sortArrayByKey } from "utility_lib";
```

## Function Definition

```typescript
export function sortArrayByKey<T, K extends keyof T>(
  array: Array<T>,
  key: K,
  desc: boolean = false
): Array<T> {
  if (!isValidArray(array)) return [];

  return array.sort((a, b) => {
    const firstValue = a[key];
    const secondValue = b[key];

    if (firstValue < secondValue) return desc ? 1 : -1;

    if (firstValue > secondValue) return desc ? -1 : 1;

    return 0;
  });
}
```

### Arguments

`arr: Array<T>`: The array of objects to sort.

`key: K` - The key within the objects to sort the array by.

`{boolean} [desc=false]` - Whether to sort in descending order. Defaults to ascending.

### Returns

`Array<T>`: Return the sorted array of objects.

### Example

```typescript
const arrx = [
  { name: "Jonas", age: 30 },
  { name: "Joao", age: 33 },
  { name: "Quim", age: 31 },
];

sortArrayByKey(arrx, "age");
// [
//   { name: 'Jonas', age: 30 },
//   { name: 'Quim', age: 31 },
//   { name: 'Joao', age: 33 }
// ]

const arry = [
  { name: "Jonas", age: 30 },
  { name: "Joao", age: 33 },
  { name: "Quim", age: 31 },
];

sortArrayByKey(arry, "age", true);
// [
//   { name: 'Joao', age: 33 },
//   { name: 'Quim', age: 31 },
//   { name: 'Jonas', age: 30 }
// ]
```

### Tests

```typescript
describe("sortArrayByKey", () => {
  const inputArray = [
    { name: "Jonas", age: 30 },
    { name: "Joao", age: 33 },
    { name: "Quim", age: 31 },
  ];

  it('should sort objects by "age" in ascending order', () => {
    const arrx = [...inputArray];
    const result = sortArrayByKey(arrx, "age");
    expect(result).toEqual([
      { name: "Jonas", age: 30 },
      { name: "Quim", age: 31 },
      { name: "Joao", age: 33 },
    ]);
  });

  it('should sort objects by "age" in descending order when desc is true', () => {
    const arry = [...inputArray];
    const result = sortArrayByKey(arry, "age", true);
    expect(result).toEqual([
      { name: "Joao", age: 33 },
      { name: "Quim", age: 31 },
      { name: "Jonas", age: 30 },
    ]);
  });

  it("should return an empty array when input is empty", () => {
    const result = sortArrayByKey([], "age");
    expect(result).toEqual([]);
  });
});
```
