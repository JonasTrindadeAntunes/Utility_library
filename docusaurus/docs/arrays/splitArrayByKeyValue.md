---
sidebar_position: 10
title: "splitArrayByKeyValue"
description: "Detailed documentation for the 'retsplitArrayByKeyValueurnDuplicates' function, this function takes an array a key and a value as input."
tags: ["typescript", "arrays"]
version: "1.0.0"
---

# `splitArrayByKeyValue` Function

## Introduction

The `splitArrayByKeyValue` function is a generic utility that splits an array of objects into two subarrays based on whether each object matches a specific key-value pair.

The function iterates over each element in the input array and checks if the value of the specified key matches the given value.

It returns a tuple (array of two arrays):

- The first array contains all elements where the value of the specified key equals the given value.
- The second array contains all other elements.

## Import

```typescript
import { splitArrayByKeyValue } from "utility_lib";
```

## Function Definition

```typescript
export function splitArrayByKeyValue<T, K extends keyof T, V extends T[K]>(
  array: Array<T>,
  key: K,
  value: V
): Array<T[]> {
  if (!isValidArray(array)) return [];

  const splitedArray: Array<T[]> = [[], []];

  array.reduce((arr, element) => {
    if (element[key] === value) splitedArray[0].push(element);
    else splitedArray[1].push(element);
    return arr;
  }, splitedArray);

  return splitedArray;
}
```

### Arguments

`array: Array<T>`: The array of objects to be split.

`key: K` - The key whose value is used for comparison.

`value: V` - The value to match against each object's key.

### Returns

`Array<T[]>`: Returns an array containing two subarrays: [matchedItems, unmatchedItems].

### Example

```typescript
const arr = [
  { name: "Joao", age: 30, occupation: "Designer" },
  { name: "Jonas1", age: 29, occupation: "Designer" },
  { name: "Jonas", age: 28, occupation: "Developer" },
  { name: "Joao1", age: 30, occupation: "Tester" },
  { name: "Joao2", age: 30, occupation: "QA" },
];

const splitedArray = splitArrayByKeyValue(arr, "age", 30);
console.log(JSON.stringify(splitedArray, null, 1));
// [
// 	[
// 		{
// 			name: 'Joao',
// 			age: 30,
// 			occupation: 'Designer',
// 		},
// 		{
// 			name: 'Joao1',
// 			age: 30,
// 			occupation: 'Tester',
// 		},
// 		{
// 			name: 'Joao2',
// 			age: 30,
// 			occupation: 'QA',
// 		},
// 	],
// 	[
// 		{
// 			name: 'Jonas1',
// 			age: 29,
// 			occupation: 'Designer',
// 		},
// 		{
// 			name: 'Jonas',
// 			age: 28,
// 			occupation: 'Developer',
// 		},
// 	],
// ];
```

### Tests

```typescript
describe("splitArrayByKeyValue", () => {
  it("should split the array into matching and non-matching groups based on key and value", () => {
    const arr = [
      { name: "Joao", age: 30, occupation: "Designer" },
      { name: "Jonas1", age: 29, occupation: "Designer" },
      { name: "Jonas", age: 28, occupation: "Developer" },
      { name: "Joao1", age: 30, occupation: "Tester" },
      { name: "Joao2", age: 30, occupation: "QA" },
    ];

    const result = splitArrayByKeyValue(arr, "age", 30);

    expect(result).toEqual([
      [
        { name: "Joao", age: 30, occupation: "Designer" },
        { name: "Joao1", age: 30, occupation: "Tester" },
        { name: "Joao2", age: 30, occupation: "QA" },
      ],
      [
        { name: "Jonas1", age: 29, occupation: "Designer" },
        { name: "Jonas", age: 28, occupation: "Developer" },
      ],
    ]);
  });
});
```
