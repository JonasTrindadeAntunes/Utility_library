---
sidebar_position: 4
title: "countOccurrences"
description: "Detailed documentation for the 'countOccurrences' function, this function takes one array and a boolean as input."
tags: ["typescript", "arrays"]
version: "1.0.0"
---

# `countOccurrences` Function

## Introduction

The `countOccurrences` function counts the occurrences of elements in an array. This function handles both primitive values and objects, and respects case sensitivity for string comparison.

- **For primitive values**: counts their occurrences.
- **For objects**: counts the occurrences of key-value pairs (ignores key order), and respects case sensitivity for string values.

## Import

```typescript
import { countOccurrences } from "utility_lib";
```

## Function Definition

```typescript
export function countOccurrences<T>(
  array: Array<T>,
  caseSensitive: boolean = false
): Array<[string, number]> {
  if (!isValidArray(array)) return [];

  const map = new Map<string, number>();

  for (const item of array) {
    if (isValidPrimitive(item)) {
      const primitive = handlePrimitives(item, caseSensitive);
      map.set(primitive, (map.get(primitive) || 0) + 1);
    }

    if (isValidObject(item)) {
      const itemKeyValuePair = handleObjects(item as object, caseSensitive);
      map.set(itemKeyValuePair, (map.get(itemKeyValuePair) || 0) + 1);
    }
  }

  return [...map];
}
```

### Arguments

`arrayX: Array<T>`: The array of elements of type T.

`{boolean} [caseSensitive=false]` - A flag indicating whether the comparison should be case-sensitive. Defaults to `false`.

### Returns

`Array<[string, number]>`: An array of tuples, where each tuple contains an element and its count in the array.

### Example

```typescript
countOccurrences([]);
// => Logs "Empty arrays", returns []
countOccurrences([1, 2, 2, 8, 4, 10, 5]);
// => [ [1, 1],[2, 2],[8, 1],[4, 1],[10, 1],[5, 1] ]
countOccurrences(["a", "z", "a", "c", "x"]);
// => [ ["a", 2],["z", 1],["c", 1],["x", 1] ]
countOccurrences([true, true]);
// => [ [true, 2] ]
countOccurrences([4, "5", 4, "5"]);
// => [ [4, 2],["5", 2] ]
countOccurrences([1, "banana", 1, "cherry", "banana", 1]);
// => [ [1, 3],["banana", 2],["cherry", 1] ]
countOccurrences(["a", "A", "a", "A"], true);
// => [['a', 4]]
countOccurrences(["apple", "Apple", "apple", "apple", "Apple"], false);
// => [['apple', 3], ['Apple', 2]]

const arrayX = [
  { a: 1, b: 2 }, // unique
  { a: 7, b: 9 }, // unique

  { a: "a", b: 6 }, // occurrence 1
  { a: "a", b: 6 }, // occurrence 2
  { a: "A", b: 6 }, // occurrence 3 if caseSensitive = false

  { a: "3", b: 4 }, // occurrence 1
  { a: "3", b: 4 }, // occurrence 2
  { a: "3", b: 4 }, // occurrence 3
];
```

### Tests

```typescript
describe("countOccurrences", () => {
  it("should return an empty array for an empty input array", () => {
    expect(countOccurrences([])).toEqual([]);
  });

  it("should return count of occurrences for numeric elements", () => {
    expect(countOccurrences([1, 2, 2, 8, 4, 10, 5])).toEqual([
      ["1", 1],
      ["2", 2],
      ["8", 1],
      ["4", 1],
      ["10", 1],
      ["5", 1],
    ]);
  });

  it("should return count of occurrences for string elements", () => {
    expect(countOccurrences(["a", "z", "a", "c", "x"])).toEqual([
      ["a", 2],
      ["z", 1],
      ["c", 1],
      ["x", 1],
    ]);
  });

  it("should return count of occurrences for boolean elements", () => {
    expect(countOccurrences([true, true])).toEqual([["true", 2]]);
  });

  it("should return count of occurrences for mixed types of numbers and strings", () => {
    expect(countOccurrences([4, "5", 4, "5"])).toEqual([
      ["4", 2],
      ["5", 2],
    ]);
  });

  it("should return count of occurrences for mixed types of numbers and strings", () => {
    expect(countOccurrences([1, "banana", 1, "cherry", "banana", 1])).toEqual([
      ["1", 3],
      ["banana", 2],
      ["cherry", 1],
    ]);
  });

  it("should count occurrences with case-sensitive", () => {
    expect(countOccurrences(["a", "A", "a", "A"], true)).toEqual([
      ["a", 2],
      ["A", 2],
    ]);
  });

  it("should count occurrences with case-insensitive", () => {
    expect(
      countOccurrences(["apple", "Apple", "apple", "apple", "Apple"], false)
    ).toEqual([["apple", 5]]);
  });
});
```
