---
sidebar_position: 19
title: "deepCompare"
description: "Detailed documentation for the 'deepCompare' function, this function takes 2 values as input."
tags: ["typescript", "objects"]
version: "1.0.0"
---

# `deepCompare` Function

## Introduction

The `deepCompare` function recursively compares two values (objects or arrays) for deep equality. Supports nested structures, including arrays and plain objects. Returns `true` if both inputs are deeply equal, `false` otherwise.

## Extra Documentation

[Stackoverflow](https://stackoverflow.com/questions/1068834/object-comparison-in-javascript)

## Import

```typescript
import { deepCompare } from "utility_lib";
```

## Function Definition

```typescript
export function deepCompare<T, K extends keyof T>(var1: T, var2: T): boolean {
  if (var1 === var2) return true;

  if (
    typeof var1 !== "object" ||
    var1 === null ||
    typeof var2 !== "object" ||
    var2 === null
  )
    return false;

  // Arrays
  if (Array.isArray(var1) && Array.isArray(var2)) {
    if (var1.length !== var2.length) return false;

    for (let i = 0; i < var1.length; i++)
      if (!deepCompare(var1[i], var2[i])) return false;

    return true;
  }

  if (Array.isArray(var1) || Array.isArray(var2)) return false;

  // Objects
  const keysVar1 = Object.keys(var1) as K[];
  const keysVar2 = Object.keys(var2) as K[];

  if (keysVar1.length !== keysVar2.length) return false;

  for (const key of keysVar1) {
    if (!keysVar2.includes(key)) return false;

    if (!deepCompare(var1[key], var2[key])) return false;
  }

  // Maps
  if (var1 instanceof Map && var2 instanceof Map) {
    if (var1.size !== var2.size) return false;

    for (const [key, val] of var1)
      if (!var2.has(key) || !deepCompare(val, var2.get(key))) return false;

    return true;
  }

  // Sets
  if (var1 instanceof Set && var2 instanceof Set) {
    if (var1.size !== var2.size) return false;

    for (const val of var1)
      if (![...var2].some((other) => deepCompare(val, other))) return false;

    return true;
  }

  // Dates
  if (var1 instanceof Date && var2 instanceof Date)
    return var1.getTime() === var2.getTime();

  return true;
}
```

### Arguments

`var1: T`: The first value to compare.

`var2: T`: The second value to compare.

### Returns

`boolean`: Returns `true` if the two values are deeply equal.

### Example

```typescript
deepCompare([1, 2], [1, 2]); // => true
deepCompare({ a: [1] }, { a: [2] }); // => false
deepCompare(new Set([1, 2]), new Set([2, 1])); // true
deepCompare(new Map([["a", 1]]), new Map([["a", 1]])); // true

const p1 = { person: { name: "Jonas", address: { city: "Povoa de varzim" } } };
const p2 = { person: { name: "Jonas", address: { city: "Povoa de varzim" } } };
deepCompare(p1, p2); // => true;
```

### Tests

```typescript
describe("deepCompare", () => {
  it("should return true for same primitive values", () => {
    expect(deepCompare(42, 42)).toBe(true);
    expect(deepCompare("x", "x")).toBe(true);
    expect(deepCompare(null, null)).toBe(true);
  });

  it("should return false for different primitive values", () => {
    expect(deepCompare(42, 43)).toBe(false);
    expect(deepCompare("x", "y")).toBe(false);
    expect(deepCompare(null, undefined)).toBe(false);
  });

  it("should return true for deeply equal objects", () => {
    const obj1 = { a: 1, b: { c: 2 } };
    const obj2 = { a: 1, b: { c: 2 } };
    expect(deepCompare(obj1, obj2)).toBe(true);
  });

  it("should return false for objects with different keys or values", () => {
    const obj1 = { a: 1, b: 2 };
    const obj2 = { a: 1, b: 3 };
    expect(deepCompare(obj1, obj2)).toBe(false);
  });

  it("should return true for equal arrays", () => {
    const arr1 = [1, 2, 3];
    const arr2 = [1, 2, 3];
    expect(deepCompare(arr1, arr2)).toBe(true);
  });

  it("should return false for arrays with different elements", () => {
    const arr1 = [1, 2, 3];
    const arr2 = [1, 2, 4];
    expect(deepCompare(arr1, arr2)).toBe(false);
  });

  it("should return false for object vs array", () => {
    expect(deepCompare({ 0: "a" }, ["a"])).toBe(false);
  });

  it("should handle nested arrays and objects", () => {
    const val1 = { a: [1, { b: 2 }] };
    const val2 = { a: [1, { b: 2 }] };
    expect(deepCompare(val1, val2)).toBe(true);
  });

  it("should return false for mismatched nested values", () => {
    const val1 = { a: [1, { b: 2 }] };
    const val2 = { a: [1, { b: 3 }] };
    expect(deepCompare(val1, val2)).toBe(false);
  });
});
```
