---
sidebar_position: 1
title: "removeDuplicates"
description: "Detailed documentation for the 'removeDuplicates' function, this function takes an array and a boolean as input."
tags: ["typescript", "arrays"]
version: "1.0.0"
---

# `removeDuplicates` Function

## Introduction

The `removeDuplicates` is a function that removes duplicate entries from an array. Supports both primitive values (e.g., numbers, strings) and objects. For objects, duplicate detection is based on their key-value pairs, with optional case sensitivity for string comparisons.

**Important Notes:**

- The function considers the case sensitivity for string values but **not for object keys**. Object keys are always treated as distinct based on their casing.
- For objects with the same structure and values, duplicates are removed regardless of the order of the keys in the object.

## Import

```typescript
import { removeDuplicates } from "utility_lib";
```

## Function Definition

```typescript
export function removeDuplicates<T>(
  array: Array<T>,
  caseSensitive: boolean = false
): Array<T> {
  if (!isValidArray(array)) return [];

  // Use a Map to store unique entries, with stringified key-value pairs ["a:1","b:2"]
  // The Map format will be Map<each items stringified key-value pair, the original item>
  const map = new Map<string, T>();

  for (const item of array) {
    if (isValidPrimitive(item)) {
      const primitive = handlePrimitives(item, caseSensitive);

      if (!map.has(primitive)) map.set(primitive, item);
    }

    if (isValidObject(item)) {
      const itemKeyValuePair = handleObjects(item as object, caseSensitive);

      if (!map.has(itemKeyValuePair)) map.set(itemKeyValuePair, item);
    }
  }
  return [...map.values()];
}
```

### Arguments

`array: Array<T>`: An array with elements of type T where duplicates should be removed.

`{boolean} [caseSensitive=false]` - A flag indicating whether the comparison should be case-sensitive. Defaults to `false`.

### Returns

`Array<T>`: Returns a new array with duplicates removed.

### Example

```typescript
removeDuplicates([]);
// => Logs "Empty array", returns []
removeDuplicates([1, 2, 2, 3, 4, 4, 5]);
// => [1, 2, 3, 4, 5]
removeDuplicates(["a", "b", "a", "c", "b"]);
// => ["a", "b", "c"]
removeDuplicates([true, false, true]);
// => [true, false]
removeDuplicates([1, "1", 1, "1"]);
// => [1, "1"]

const objectsWithDuplicates = [
  { a: 1, b: 2 },
  { a: 1, b: 2 }, // Duplicate of the first object

  { a: 3, b: 4 },
  { A: 3, b: 4 }, // Always considered different because the keys are different

  { a: "a", b: 6 },
  { a: "A", b: 6 }, // Treated as duplicate if caseSensitive is false

  { A: "C", b: 7 },
  { a: "c", b: 7 }, // Always considered different because the keys are different

  { a: "d", b: 10 },
  { b: 10, a: "D" }, // Treated as duplicate if caseSensitive is false, order does not matter
];
```

### Tests

```typescript
describe("removeDuplicates function", () => {
  it("test with an empty array []", () => {
    const result = removeDuplicates([]);
    expect(result).toEqual([]);
  });

  it("Array with duplicates 2 and 4", () => {
    const result = removeDuplicates([1, 2, 2, 3, 4, 4, 5]);
    expect(result).toEqual([1, 2, 3, 4, 5]);
  });

  it("Array with duplicates a and b", () => {
    const result = removeDuplicates(["a", "b", "a", "c", "b"]);
    expect(result).toEqual(["a", "b", "c"]);
  });

  it("Array with duplicates a and A, with true case sensitive", () => {
    const result = removeDuplicates(["A", "b", "a", "c", "b"], true);
    expect(result).toEqual(["A", "b", "a", "c"]);
  });

  it("Array with duplicates a and A, with false case sensitive", () => {
    const result = removeDuplicates(["A", "b", "a", "c", "b"], false);
    expect(result).toEqual(["A", "b", "c"]);
  });

  it("Array with duplicate true", () => {
    const result = removeDuplicates([true, false, true]);
    expect(result).toEqual([true, false]);
  });

  it('Array with duplicate 1 and "1" ', () => {
    const result = removeDuplicates([1, "1", 1, "1"]);
    expect(result).toEqual([1]);
  });

  it("Array with 200 duplicates with value 10 ", () => {
    const testArray = Array(200).fill(10);
    const result = removeDuplicates(testArray);
    expect(result).toEqual([10]);
  });
});
```
