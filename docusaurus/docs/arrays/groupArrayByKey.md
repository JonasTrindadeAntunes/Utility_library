---
sidebar_position: 8
title: "groupArrayByKey"
description: "Detailed documentation for the 'groupArrayByKey' function, this function takes an array and a key as input."
tags: ["typescript", "arrays"]
version: "1.0.0"
---

# `groupArrayByKey` Function

## Introduction

The `groupArrayByKey` function iterates over the array and groups the objects by the value of the specified key, returning an array of arrays where each inner array contains elements grouped by that key.

## Import

```typescript
import { groupArrayByKey } from "utility_lib";
```

## Function Definition

```typescript
export function groupArrayByKey<T, K extends keyof T>(
  array: Array<T>,
  key: K
): Array<T[]> {
  if (!isValidArray(array)) return [];

  const groupMap = new Map<string, T[]>();

  for (const element of array) {
    const valueHasNewKey = element[key] as string;

    if (!groupMap.has(valueHasNewKey)) groupMap.set(valueHasNewKey, []);

    const existGroup = groupMap.get(valueHasNewKey);
    if (existGroup !== undefined) {
      existGroup.push(element);
    }
  }

  return [...groupMap.values()];
}
```

### Arguments

`array: Array<T>`: The array of objects to be grouped.

`key: K` - The key on which to group the elements.

### Returns

`Array<T[]>`: Returns an array of arrays, where each inner array contains elements grouped by the value of the specified key.

### Example

```typescript
const arr = [
  { name: "Jonas", age: 30, occupation: "Developer" },
  { name: "Joao", age: 33, occupation: "Designer" },
  { name: "Quim", age: 34, occupation: "Developer" },
  { name: "Quim1", age: 37, occupation: "Designer" },
  { name: "Quim2", age: 39, occupation: "Designer" },
];

groupArrayByKey(arr, "occupation");
// [
//   [
//     { name: 'Jonas', age: 30, occupation: 'Developer' },
//     { name: 'Quim', age: 34, occupation: 'Developer' }
//   ],
//   [
//     { name: 'Joao', age: 33, occupation: 'Designer' },
//     { name: 'Quim1', age: 37, occupation: 'Designer' },
//     { name: 'Quim2', age: 39, occupation: 'Designer' }
//   ]
// ]
```

### Tests

```typescript
describe("groupArrayByKey", () => {
  const inputArray = [
    { name: "Jonas", age: 30, occupation: "Developer" },
    { name: "Joao", age: 33, occupation: "Designer" },
    { name: "Quim", age: 34, occupation: "Developer" },
    { name: "Quim1", age: 37, occupation: "Designer" },
    { name: "Quim2", age: 39, occupation: "Designer" },
  ];

  it("should group the array by occupation", () => {
    const result = groupArrayByKey(inputArray, "occupation");
    expect(result).toEqual([
      [
        { name: "Jonas", age: 30, occupation: "Developer" },
        { name: "Quim", age: 34, occupation: "Developer" },
      ],
      [
        { name: "Joao", age: 33, occupation: "Designer" },
        { name: "Quim1", age: 37, occupation: "Designer" },
        { name: "Quim2", age: 39, occupation: "Designer" },
      ],
    ]);
  });

  it("should return an empty array when the input is empty", () => {
    const result = groupArrayByKey([], "occupation");
    expect(result).toEqual([]);
  });
});
```
