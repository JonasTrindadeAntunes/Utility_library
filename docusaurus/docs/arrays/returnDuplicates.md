---
sidebar_position: 5
title: "returnDuplicates"
description: "Detailed documentation for the 'returnDuplicates' function, this function takes an array and a boolean as input."
tags: ["typescript", "arrays"]
version: "1.0.0"
---

# `returnDuplicates` Function

## Introduction

The `returnDuplicates` function identify and return the duplicate elements present in an array. If an element is found more than once, it will be added to a separate array of duplicates, which is returned at the end of the function.The comparison can be case-sensitive or case-insensitive (default is case-insensitive). It works with bothprimitive values (string, number, boolean) and plain objects. For objects, equality is determined by their key-value structure, optionally considering case.

## Import

```typescript
import { returnDuplicates } from "utility_lib";
```

## Function Definition

```typescript
export function returnDuplicates<T>(
  array: Array<T>,
  caseSensitive: boolean = false
): Array<T> {
  if (!isValidArray(array)) return [];

  const set = new Set<string>();
  const setDuplicates = new Set<T>();

  for (const item of array) {
    if (isValidPrimitive(item)) {
      const primitive = handlePrimitives(item, caseSensitive);

      if (!set.has(primitive)) set.add(primitive);
      else setDuplicates.add(item); // If set has the primitive add the item to setDuplicates
    }

    if (isValidObject(item)) {
      const itemKeyValuePair = handleObjects(item as object, caseSensitive);

      if (!set.has(itemKeyValuePair)) set.add(itemKeyValuePair);
      else setDuplicates.add(item); // If set has the itemKeyValuePair add the item to setDuplicates
    }
  }
  return [...setDuplicates];
}
```

### Arguments

`array: Array<T>`: An array of elements of type T.

`{boolean} [caseSensitive=false]` - A flag indicating whether the comparison should be case-sensitive. Defaults to `false`

### Returns

`Array<T>`: The return type is an array containing duplicate elements from the input array.

### Example

```typescript
returnDuplicates([]);
// => []
returnDuplicates([1, 2, 2, 3, 4, 4, 5]);
// => [2,4]
returnDuplicates(["a", "b", "a", "c", "b"]);
// => ["a", "b"]
returnDuplicates([true, false, true]);
// => [true]
returnDuplicates([1, "1", 1, "1"]);
// => [1, "1"]
returnDuplicates([1, "1", "a", "A"], true);
// => ['a']
returnDuplicates([1, "1", "a", "A"], false);
// => []

const arrayReturnDuplicates = [
  { a: 1, b: 2 }, // unique
  { a: 7, b: 9 }, // unique

  { a: "a", b: 6 }, // occurrence 1
  { a: "a", b: 6 }, // duplicate (occurrence 2)
  { a: "A", b: 6 }, // duplicate if caseSensitive = false

  { a: "3", b: 4 }, // occurrence 1
  { a: "3", b: 4 }, // duplicate (occurrence 2)
  { a: "3", b: 4 }, // duplicate (occurrence 3)
];
```

### Tests

```typescript
describe("returnDuplicates", () => {
  it("should return an empty array when given an empty array", () => {
    expect(returnDuplicates([])).toEqual([]);
  });

  it("should return duplicate numbers in an array", () => {
    expect(returnDuplicates([1, 2, 2, 3, 4, 4, 5])).toEqual([2, 4]);
  });

  it("should return duplicate strings in an array", () => {
    expect(returnDuplicates(["a", "b", "a", "c", "b"])).toEqual(["a", "b"]);
  });

  it("should return duplicate boolean values", () => {
    expect(returnDuplicates([true, false, true])).toEqual([true]);
  });

  it("should differentiate between numbers and strings", () => {
    expect(returnDuplicates([1, "1", 1, "1"])).toEqual([1, "1"]);
  });

  it("should return case-sensitive duplicates", () => {
    expect(returnDuplicates([1, "1", "a", "A"], true)).toEqual(["a"]);
  });

  it("should return an empty array when case insensitivity", () => {
    expect(returnDuplicates([1, "1", "a", "A"], false)).toEqual([]);
  });
});
```
