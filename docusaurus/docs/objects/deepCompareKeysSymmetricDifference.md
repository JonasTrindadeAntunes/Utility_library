---
sidebar_position: 15
title: "deepCompareKeysSymmetricDifference"
description: "Detailed documentation for the 'deepCompareKeysSymmetricDifference' function, this function takes two object and a boolean as input."
tags: ["typescript", "objects"]
version: "1.0.0"
---

# `deepCompareKeysSymmetricDifference` Function

## Introduction

The `deepCompareKeysSymmetricDifference` function compares two objects and returns the symmetric difference of their keys (keys that are in one object but not the other). The function recursively collects all the keys from both objects, including nested keys, and finds the keys that are unique to each object (i.e., they do not exist in both objects).

If `duplicates` is set to `true`, it returns an array that includes duplicate keys.
If `duplicates` is set to `false`, it returns a set with unique keys from the symmetric difference.

Note: A ⊖ B = ( A ∖ B ) ∪ ( B ∖ A)

## Extra Documentation

[MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set/symmetricDifference)

## Import

```typescript
import { deepCompareKeysSymmetricDifference } from "utility_lib";
```

## Function Definition

```typescript
export function deepCompareKeysSymmetricDifference<
  T extends object,
  U extends object,
>(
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

    return set1.symmetricDifference(set2);
  }

  const duplicatedSymmetricDifference = [
    ...allKeys1.filter((key) => !allKeys2.includes(key)),
    ...allKeys2.filter((key) => !allKeys1.includes(key)),
  ];

  return duplicatedSymmetricDifference;
}
```

### Arguments

`obj1: T`: The first object to compare.

`obj2: U`: The second object to compare.

`duplicates: boolean = false`: Whether or not to allow duplicate keys in the result.

### Returns

`Set<keyof T & keyof U> | Array<keyof T & keyof U>`: Returns a Set or Array containing the symmetric difference of keys between the two objects.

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
  data: { IBAN: 22334455, pw: "test1", email: "bbb@gmail.com" },
  name: "Jonas",
  email: "aaa@gmail.com",
};

deepCompareKeysSymmetricDifference(p1, p2); // => {'road', 'data', 'email'}

deepCompareKeysSymmetricDifference(p1, p2, true); // => ['road', 'data', 'email', 'email']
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
