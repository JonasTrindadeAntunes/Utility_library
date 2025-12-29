---
sidebar_position: 3
title: "arrayDifference"
description: "Detailed documentation for the 'arrayDifference' function, this function takes two arrays and two booleans as input."
tags: ["typescript", "arrays"]
version: "1.0.0"
---

# `arrayDifference` Function

## Introduction

The `arrayDifference` function returns a new array containing elements that are present in arrayX but not in arrayY.
The comparison supports both primitives and objects, and respects case sensitivity for strings.

- For **primitive values**: values must not appear in `arrayY`.
- For **objects**: comparison is based on key-value pairs (ignores key order), and string values respect `caseSensitive`.

## Import

```typescript
import { arrayDifference } from "utility_lib";
```

## Function Definition

```typescript
export function arrayDifference<T>(
  arrayX: Array<T>,
  arrayY: Array<T>,
  caseSensitive: boolean = false,
  withDuplicates: boolean = false
): Array<T> {
  if (!isValidArray(arrayX)) return [];
  if (!isValidArray(arrayY)) return arrayX;

  const map = new Map<string, number>();
  const arrDifference = new Array<T>();
  const seen = new Set<string>();

  for (const item of arrayY) {
    if (isValidPrimitive(item)) {
      const primitive = handlePrimitives(item, caseSensitive);
      map.set(primitive, (map.get(primitive) || 0) + 1);
    }

    if (isValidObject(item)) {
      const itemKeyValuePair = handleObjects(item as object, caseSensitive);
      map.set(itemKeyValuePair, (map.get(itemKeyValuePair) || 0) + 1);
    }
  }

  for (const item of arrayX) {
    let key: string | undefined;
    if (isValidPrimitive(item)) key = handlePrimitives(item, caseSensitive);

    if (isValidObject(item)) key = handleObjects(item as object, caseSensitive);

    if (key !== undefined) {
      const count = map.get(key) || 0;

      if (count === 0 && withDuplicates) arrDifference.push(item);

      if (count === 0 && !withDuplicates && !seen.has(key)) {
        arrDifference.push(item);
        seen.add(key);
      }

      if (count > 0) map.set(key, count - 1);
    }
  }

  return arrDifference;
}
```

### Arguments

`arrayX: Array<T>`: The first array of elements of type T.

`arrayY: Array<T>`: The second array of elements of type T.

`{boolean} [caseSensitive=false]` - A flag indicating whether the comparison should be case-sensitive. Defaults to `false`

### Returns

`Array<T>`: Returns an array of elements that are in arrayX but not in arrayY.

### Example

```typescript
arrayDifference([], []);
// => []
arrayDifference([1, 2, 2, 8, 4, 10, 5], [1, 2, 2, 3, 4, 4, 5]);
// => [8,10]
arrayDifference(["a", "z", "a", "c", "x"], ["a", "b", "a", "c", "b"]);
// => ["z", "x"]
arrayDifference([true, true], [false, false]);
// => [true]
arrayDifference([true, true], [false, false, true]);
// => []
arrayDifference([1, "2", 3, "1"], [1, "10", 1, "1"]);
// => ["2", 3]
arrayDifference([], [1, "10", 1, "1"]);
// => []
arrayDifference([1, "2", 3, "1"], []);
// => [1, '2', 3, '1']
arrayDifference(["a", "A", "z", "X"], ["a", "b", "A", "c"], true);
// => ["z", "x"]
arrayDifference(["a", "A", "z", "X"], ["a", "b", "A", "c"], false);
// => ["z","X"]

const arrayX = [
  { a: 1, b: 2 }, // common
  { a: 7, b: 9 }, // common
  { a: "a", b: 6 }, // common if caseSensitive = false
  { a: "d", b: 10 }, // common if caseSensitive = false

  { a: "3", b: 4 }, // not common, should appear in result
  { a: "3", b: 4 }, // not common, should appear in result if withDuplicates = true
  { a: "3", b: 4 }, // not common, should appear in result if withDuplicates = true
  { A: "C", b: 7 }, // not common, should appear in result
  { a: 12, b: 99 }, // not common, should appear in result
];

const arrayY = [
  { a: 1, b: 2 }, // common
  { a: 7, b: 9 }, // common
  { a: "A", b: 6 }, // common if caseSensitive = false
  { b: 10, a: "D" }, // common if caseSensitive = false

  { A: "3", b: 4 }, // not common, but shouldnt appear in result
  { a: "c", b: 7 }, // not common, but shouldnt appear in result
  { a: 32, b: 43 }, // not common, but shouldnt appear in result
];

arrayDifference(arrayX, arrayY, false, false);
// => [ {a: '3', b: 4} , {A: 'C', b: 7}, {a: 12, b: 99} ]

arrayDifference(arrayX, arrayY, false, true);
// => [ {a: '3', b: 4}, {a: '3', b: 4}, {a: '3', b: 4}, {A: 'C', b: 7}, {a: 12, b: 99} ]

arrayDifference(arrayX, arrayY, true, true);
// => [ {a: 'a', b: 6}, {a: 'd', b: 10}, {a: '3', b: 4}, {a: '3', b: 4}, {a: '3', b: 4}, {A: 'C', b: 7}, {a: 12, b: 99} ]
```

### Tests

```typescript
describe("arrayDifference", () => {
  it("should return an empty array for empty input arrays", () => {
    expect(arrayDifference([], [])).toEqual([]);
  });

  it("should return elements present in arrayX but not in arrayY", () => {
    expect(
      arrayDifference([1, 2, 2, 8, 4, 10, 5], [1, 2, 2, 3, 4, 4, 5])
    ).toEqual([8, 10]);
  });

  it("should return elements present in arrayX but not in arrayY (strings)", () => {
    expect(
      arrayDifference(["a", "z", "a", "c", "x"], ["a", "b", "a", "c", "b"])
    ).toEqual(["z", "x"]);
  });

  it("should return elements present in arrayX but not in arrayY (booleans)", () => {
    expect(arrayDifference([true, true], [false, false])).toEqual([true]);
  });

  it("should return elements present in arrayX but not in arrayY (mixed types)", () => {
    expect(arrayDifference([1, "2", 3, "1"], [1, "10", 1, "1"])).toEqual([
      "2",
      3,
    ]);
  });

  it("should return an empty array when arrayX is empty", () => {
    expect(arrayDifference([], [1, "10", 1, "1"])).toEqual([]);
  });

  it("should return all elements of arrayX when arrayY is empty", () => {
    expect(arrayDifference([1, "2", 3, "1"], [])).toEqual([1, "2", 3, "1"]);
  });

  it("should return elements present in arrayX but not in arrayY (case-sensitive)", () => {
    expect(
      arrayDifference(["a", "A", "z", "X"], ["a", "b", "A", "c"], true)
    ).toEqual(["z", "X"]);
  });

  it("should return elements present in arrayX but not in arrayY (case-insensitive)", () => {
    expect(
      arrayDifference(["a", "A", "z", "X"], ["a", "b", "A", "c"], false)
    ).toEqual(["z", "X"]);
  });
});
```
