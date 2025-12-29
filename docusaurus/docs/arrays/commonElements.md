---
sidebar_position: 2
title: "commonElements"
description: "Detailed documentation for the 'commonElements' function, this function takes two arrays and a boolean as input."
tags: ["typescript", "arrays"]
version: "1.0.0"
---

# `commonElements` Function

## Introduction

The `commonElements` function Finds and returns common elements between two arrays **WITHOUT DUPLICATES**. Supports both primitive values and plain objects.

- For **primitive values** (string, number, etc.), comparison is based on value.
- For **objects**, comparison is based on their key-value pairs with keys sorted for consistency.
- Object key casing is always case-sensitive, but string **values** can be compared case-insensitively.

## Import

```typescript
import { commonElements } from "utility_lib";
```

## Function Definition

```typescript
export function commonElements<T>(
  arrayX: Array<T>,
  arrayY: Array<T>,
  caseSensitive: boolean = false
): Array<T> {
  if (!isValidArray(arrayX, arrayY)) return [];

  const set = new Set<string>();
  const commonSet = new Set<T>();

  for (const item of arrayX) {
    if (isValidPrimitive(item)) {
      const primitive = handlePrimitives(item, caseSensitive);
      set.add(primitive);
    }

    if (isValidObject(item)) {
      const itemKeyValuePair = handleObjects(item as object, caseSensitive);
      set.add(itemKeyValuePair);
    }
  }

  for (const item of arrayY) {
    if (isValidPrimitive(item)) {
      const primitive = handlePrimitives(item, caseSensitive);
      if (set.has(primitive)) {
        commonSet.add(item);
        set.delete(primitive); // Ensure we dont add duplicates
      }
    }

    if (isValidObject(item)) {
      const itemKeyValuePair = handleObjects(item as object, caseSensitive);
      if (set.has(itemKeyValuePair)) {
        commonSet.add(item);
        set.delete(itemKeyValuePair); // Ensure we dont add duplicates
      }
    }
  }

  return [...commonSet];
}
```

### Arguments

`arrayX: Array<T>`: The first array of elements of type T.

`arrayY: Array<T>`: The second array of elements of type T.

`{boolean} [caseSensitive=false]` - A flag indicating whether the comparison should be case-sensitive. Defaults to `false`.

### Returns

`Array<T>`: Returns an array of elements that are present in both input arrays.

### Example

```typescript
commonElements([], []);
// => []
commonElements([1, 2, 2, 8, 4, 10, 5], [1, 2, 2, 3, 4, 4, 5]);
// => [1, 2, 2, 4, 5]
commonElements(["a", "z", "a", "c", "x"], ["a", "b", "a", "c", "b"]);
// => ["a", "a", "c"]
commonElements([true, true], [true, false, true]);
// => [true,true]
commonElements([1, "2", 1, "1"], [1, "10", 1, "1"]);
// => [1, 1, "1"]
commonElements([1, "2", 1, "1"], [1, "10", 3, "1"]);
// => [1, 1, "1"]
commonElements(["A", "b", "C"], ["a", "B", "c"], false);
// => []
commonElements(["A", "b", "C"], ["a", "B", "c"], true);
// => [a, b, c]

const arrayX = [
  { a: 1, b: 2 },
  { a: 1, b: 2 },
  { a: 1, b: 2 },
  { a: "3", b: 4 },
  { a: "a", b: 6 },
  { A: "C", b: 7 },
  { a: "d", b: 10 },
  { a: 7, b: 9 },
];

const arrayY = [
  { a: 7, b: 9 }, // COMMON
  { a: 1, b: 2 }, // COMMON
  { a: 1, b: 2 }, // COMMON
  { a: "A", b: 6 }, // common if caseSensitive = false
  { b: 10, a: "D" }, // common if caseSensitive = false

  { A: "3", b: 4 }, // not common
  { a: "c", b: 7 }, // not common
  { a: 32, b: 43 }, // not common
];
```

### Tests

```typescript
describe("commonElements", () => {
  it("should return an empty array for empty input arrays", () => {
    expect(commonElements([], [])).toEqual([]);
  });

  it("should return common elements between two arrays with numbers", () => {
    expect(
      commonElements([1, 2, 2, 8, 4, 10, 5], [1, 2, 2, 3, 4, 4, 5])
    ).toEqual([1, 2, 4, 5]);
  });

  it("should return common elements between two arrays with strings", () => {
    expect(
      commonElements(["a", "z", "a", "c", "x"], ["a", "b", "a", "c", "b"])
    ).toEqual(["a", "c"]);
  });

  it("should return common elements between two arrays with booleans", () => {
    expect(commonElements([true, true], [true, false, true])).toEqual([true]);
  });

  it("should return common elements between arrays with mixed numbers and strings", () => {
    expect(commonElements([1, "2", 1, "1"], [1, "10", 1, "1"])).toEqual([1]);
  });

  it("should return common elements with case-insensitive strings", () => {
    expect(commonElements(["A", "b", "C"], ["a", "B", "c"], false)).toEqual([
      "a",
      "B",
      "c",
    ]);
  });

  it("should return common elements with case-sensitive strings", () => {
    expect(commonElements(["A", "b", "C"], ["a", "B", "c"], true)).toEqual([]);
  });
});
```
