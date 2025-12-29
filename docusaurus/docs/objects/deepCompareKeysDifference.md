---
sidebar_position: 18
title: "deepCompareKeysDifference"
description: "Detailed documentation for the 'deepCompareKeysDifference' function, this function takes two object and a boolean as input."
tags: ["typescript", "objects"]
version: "1.0.0"
---

# `deepCompareKeysIsSubsetOf` Function

## Introduction

The `deepCompareKeysIsSubsetOf` function compares two objects and returns the keys that are present in one object but not in the other. The difference is computed as (A \ B) ∪ (B \ A), meaning keys that are in `obj1` but not in `obj2` and keys that are in `obj2` but not in `obj1`. This function includes nested keys when comparing the objects.

If `duplicates` is set to `true`, the function checks for duplicate keys as well.
If `duplicates` is set to `false`, only unique keys are considered.

"Note: `A ∖ B = { x ∊ A ∣ x ∉ B }`"

## Extra Documentation

[MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set/difference)

## Import

```typescript
import { deepCompareKeysDifference } from "utility_lib";
```

## Function Definition

```typescript
export function deepCompareKeysDifference<T extends object, U extends object>(
  obj1: T,
  obj2: U,
  duplicates: boolean = false
): Set<keyof T | keyof U> | Array<keyof T | keyof U> {
  if (!isValidObject(obj1) || !isValidObject(obj2)) return [];

  const allKeys1 = nestedKeys(obj1) as Array<keyof T | keyof U>;
  const allKeys2 = nestedKeys(obj2) as Array<keyof T | keyof U>;

  if (!duplicates) {
    const set1 = new Set(allKeys1);
    const set2 = new Set(allKeys2);

    return set1.difference(set2);
  }

  const diff = allKeys1.filter((key) => !allKeys2.includes(key));

  return diff;
}
```

### Arguments

`obj1: T`: The first object to compare (first set of keys).

`obj2: U`: The second object to compare (second set of keys).

`duplicates: boolean = false`: Whether or not to allow duplicate keys in the comparison.

### Returns

`Set<keyof T | keyof U> | Array<keyof T | keyof U>`: Returns a `Set` or `Array` of keys that are present in either `obj1` or `obj2`, but not both.

- If `duplicates` is `false`, it returns a `Set` of the unique keys present in `obj1` or `obj2`, but not in both.
- If `duplicates` is `true`, it returns an `Array` of all the keys, including duplicates, present in either `obj1` or `obj2`, but not in both.

### Example

```typescript
const p1 = {
  person: {
    name: "Jonas",
    address: {
      city: "Povoa de varzim",
      road: "Penalves",
      email: "bbb@gmail.com",
    },
    city: "Povoa de varzim",
  },
  IBAN: 22334455,
  pw: "test1",
  email: "aaa@gmail.com",
  job: "developer",
  data: { email: "bbb@gmail.com", job: "designer" },
};

const p2 = {
  person: {
    name: "Jonas",
    address: { city: "Povoa de varzim", road: "Penalves" },
    city: "Povoa de varzim",
  },
  IBAN: 22334455,
  pw: "test1",
};
deepCompareKeysDifference(p1, p2); // => {'email', 'job', 'data'}
deepCompareKeysDifference(p1, p2, true); // => ['email', 'email', 'job', 'data', 'email', 'job']
```

### Tests

```typescript
describe("deepCompareKeysDifference", () => {
  it("should return the difference of keys from two flat objects", () => {
    const obj1 = { name: "Jonas", age: 30 };
    const obj2 = { name: "Jonas", city: "Povoa" };

    const result = deepCompareKeysDifference(obj1, obj2);
    expect(result).toEqual(new Set(["age"]));
  });

  it("should return the difference of keys from two nested objects", () => {
    const obj1 = {
      person: {
        name: "Jonas",
        address: { city: "Povoa de varzim", road: "Penalves" },
      },
      IBAN: 22334455,
      pw: "test1",
      email: "aaa@gmail.com",
      job: "developer",
      data: { email: "bbb@gmail.com", job: "designer" },
    };
    const obj2 = {
      person: {
        name: "Jonas",
        address: { city: "Povoa de varzim", road: "Penalves" },
      },
      IBAN: 22334455,
      pw: "test1",
    };

    const result = deepCompareKeysDifference(obj1, obj2);
    expect(result).toEqual(new Set(["email", "job", "data"]));
  });

  it("should return the difference with duplicates allowed", () => {
    const obj1 = {
      person: {
        name: "Jonas",
        address: { city: "Povoa de varzim", road: "Penalves" },
      },
      IBAN: 22334455,
      pw: "test1",
      email: "aaa@gmail.com",
      job: "developer",
      data: { email: "bbb@gmail.com", job: "designer" },
    };
    const obj2 = {
      person: {
        name: "Jonas",
        address: { city: "Povoa de varzim", road: "Penalves" },
      },
      IBAN: 22334455,
      pw: "test1",
    };

    const result = deepCompareKeysDifference(obj1, obj2, true);
    expect(result).toEqual(["email", "job", "data", "email", "job"]);
  });

  it("should return an empty set for objects with no unique keys", () => {
    const obj1 = { name: "Jonas", age: 30 };
    const obj2 = { name: "Jonas", age: 30 };

    const result = deepCompareKeysDifference(obj1, obj2);
    expect(result).toEqual(new Set());
  });

  it("should return an empty set for two empty objects", () => {
    const obj1 = {};
    const obj2 = {};

    const result = deepCompareKeysDifference(obj1, obj2);
    expect(result).toEqual(new Set());
  });

  it("should return an empty array if both objects are empty or invalid", () => {
    const obj1 = { name: "Jonas" };
    const obj2 = {};

    const result = deepCompareKeysDifference(obj1, obj2);
    expect(result).toEqual(new Set(["name"]));
  });
});
```
