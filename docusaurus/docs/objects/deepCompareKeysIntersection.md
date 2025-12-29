---
sidebar_position: 14
title: "deepCompareKeysIntersection"
description: "Detailed documentation for the 'deepCompareKeysIntersection' function, this function takes two object and a boolean as input."
tags: ["typescript", "objects"]
version: "1.0.0"
---

# `deepCompareKeysIntersection` Function

## Introduction

The `deepCompareKeysIntersection` function compares two objects and returns their common keys (intersection) at all levels of nesting. The function recursively collects all the keys from both objects, including nested keys, and finds the keys that exist in both objects.

If `duplicates` is set to `true`, it returns an array that includes duplicate keys.
If `duplicates` is set to `false`, it returns a set with unique intersection keys.

"Note: `A ∩ B = { x ∊ A and x ∊ B }`"

## Extra Documentation

[MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set/intersection)

## Import

```typescript
import { deepCompareKeysIntersection } from "utility_lib";
```

## Function Definition

```typescript
export function deepCompareKeysIntersection<T extends object, U extends object>(
  obj1: T,
  obj2: U,
  duplicates: boolean = false
): Set<keyof T & keyof U> | Array<keyof T & keyof U> {
  if (!isValidObject(obj1) || !isValidObject(obj2)) return [];

  const allKeys1 = nestedKeys(obj1) as Array<keyof T & keyof U>;
  const allKeys2 = nestedKeys(obj2) as Array<keyof T & keyof U>;

  if (!duplicates) {
    const set1 = new Set(allKeys1);
    const set2 = new Set(allKeys2);

    return set1.intersection(set2);
  }

  const duplicatedIntersection = [
    ...allKeys1.filter((key) => allKeys2.includes(key)),
    ...allKeys2.filter((key) => allKeys1.includes(key)),
  ];

  return duplicatedIntersection;
}
```

### Arguments

`obj1: T`: The first object to compare.

`obj2: U`: The second object to compare.

`duplicates: boolean = false`: Whether or not to allow duplicate keys in the result.

### Returns

`Set<keyof T & keyof U> | Array<keyof T & keyof U>`: Returns a Set or Array containing the intersection of keys between the two objects.

### Example

```typescript
const p1 = {
  person: {
    name: "Jonas",
    address: { city: "Povoa de varzim", road: "Penalves" },
    city: "Povoa de varzim",
  },
  IBAN: 22334455,
  pw: "test1",
};

const p2 = {
  person: { name: "Jonas", address: { city: "Povoa de varzim" } },
  data: { IBAN: 22334455, pw: "test1" },
  name: "Jonas",
};

deepCompareKeysIntersection(p1, p2); // => {'person', 'name', 'address', 'city', 'IBAN', 'pw'}

deepCompareKeysIntersection(p1, p2, true);
// => ['person', 'name', 'address', 'city', 'city', 'IBAN', 'pw', 'person', 'name', 'address', 'city', 'IBAN', 'pw', 'name']
```

### Tests

```typescript
describe("deepCompareKeysIntersection", () => {
  it("should return the intersection of keys from two flat objects", () => {
    const obj1 = { name: "Jonas", age: 30 };
    const obj2 = { name: "Jonas", city: "Povoa" };

    const result = deepCompareKeysIntersection(obj1, obj2);
    expect(result).toEqual(new Set(["name"]));
  });

  it("should return the intersection of keys from two nested objects", () => {
    const obj1 = {
      person: {
        name: "Jonas",
        address: { city: "Povoa de varzim", road: "Penalves" },
      },
      IBAN: 22334455,
      pw: "test1",
    };
    const obj2 = {
      person: { name: "Jonas", address: { city: "Povoa de varzim" } },
      data: { IBAN: 22334455, pw: "test1" },
      name: "Jonas",
    };

    const result = deepCompareKeysIntersection(obj1, obj2);
    expect(result).toEqual(
      new Set(["person", "name", "address", "city", "IBAN", "pw"])
    );
  });

  it("should return the intersection with duplicates allowed", () => {
    const obj1 = {
      person: {
        name: "Jonas",
        address: { city: "Povoa de varzim" },
        city: "Povoa de varzim",
      },
      IBAN: 22334455,
      pw: "test1",
    };
    const obj2 = {
      person: { name: "Jonas", address: { city: "Povoa de varzim" } },
      data: { IBAN: 22334455, pw: "test1" },
      name: "Jonas",
    };

    const result = deepCompareKeysIntersection(obj1, obj2, true);
    expect(result).toEqual([
      "person",
      "name",
      "address",
      "city",
      "city",
      "IBAN",
      "pw",
      "person",
      "name",
      "address",
      "city",
      "IBAN",
      "pw",
      "name",
    ]);
  });

  it("should return an empty set for objects with no common keys", () => {
    const obj1 = { name: "Jonas", age: 30 };
    const obj2 = { city: "Povoa" };

    const result = deepCompareKeysIntersection(obj1, obj2);
    expect(result).toEqual(new Set());
  });

  it("should return an empty set for two empty objects", () => {
    const obj1 = {};
    const obj2 = {};

    const result = deepCompareKeysIntersection(obj1, obj2);
    expect(result).toEqual(new Set());
  });

  it("should handle intersection of keys in different nested levels", () => {
    const obj1 = {
      person: {
        name: "Jonas",
        address: { city: "Povoa de varzim", road: "Penalves" },
      },
    };
    const obj2 = {
      person: { name: "Jonas", address: { city: "Povoa de varzim" } },
      data: { name: "Jonas" },
    };

    const result = deepCompareKeysIntersection(obj1, obj2);
    expect(result).toEqual(new Set(["person", "name", "address", "city"]));
  });
});
```
