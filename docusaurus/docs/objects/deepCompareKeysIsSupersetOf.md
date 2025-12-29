---
sidebar_position: 16
title: "deepCompareKeysIsSupersetOf"
description: "Detailed documentation for the 'deepCompareKeysIsSupersetOf' function, this function takes two object and a boolean as input."
tags: ["typescript", "objects"]
version: "1.0.0"
---

# `deepCompareKeysIsSupersetOf` Function

## Introduction

The `deepCompareKeysIsSupersetOf` function compares two objects and checks if the keys of the first object (obj1) are a superset of the keys of the second object (obj2). A superset means that all the keys in the second object (obj2) are also present in the first object (obj1). The function recursively collects all the keys from both objects, including nested keys, and verifies whether all keys from the second object are also present in the first object.

If `duplicates` is set to `true`, it checks for the presence of duplicate keys as well.
If `duplicates` is set to `false`, it checks only the unique keys.

Note: A ⊇ B ⇔ ∀x ∊ B , x ∊ A

## Extra Documentation

[MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set/isSupersetOf)

## Import

```typescript
import { deepCompareKeysIsSupersetOf } from "utility_lib";
```

## Function Definition

```typescript
export function deepCompareKeysIsSupersetOf<T extends object, U extends object>(
  obj1: T,
  obj2: U,
  duplicates: boolean = false
): boolean {
  if (!isValidObject(obj1) || !isValidObject(obj2)) return false;

  const allKeys1 = nestedKeys(obj1) as Array<keyof T | keyof U>;
  const allKeys2 = nestedKeys(obj2) as Array<keyof T | keyof U>;

  if (!duplicates) {
    const set1 = new Set(allKeys1);
    const set2 = new Set(allKeys2);

    return set1.isSupersetOf(set2);
  }

  const diff = allKeys2.filter((key) => !allKeys1.includes(key));

  return diff.length === 0;
}
```

### Arguments

`obj1: T`: The first object to compare (the potential superset).

`obj2: U`: The second object to compare (the potential subset).

`duplicates: boolean = false`: Whether or not to allow duplicate keys in the result.

### Returns

`boolean`: Returns `true` if all keys in `obj2` are present in `obj1` (i.e., `obj1` is a superset of `obj2`), otherwise returns `false`.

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

deepCompareKeysIsSupersetOf(p1, p2); // => true
deepCompareKeysIsSupersetOf(p2, p1); // => false
```

### Tests

```typescript
describe("deepCompareKeysIsSupersetOf", () => {
  it("should return true when all keys of obj2 are present in obj1 (flat objects)", () => {
    const obj1 = { name: "Jonas", age: 30, city: "Povoa" };
    const obj2 = { name: "Jonas", city: "Povoa" };

    const result = deepCompareKeysIsSupersetOf(obj1, obj2);
    expect(result).toBe(true);
  });

  it("should return false when obj1 does not contain all keys from obj2 (flat objects)", () => {
    const obj1 = { name: "Jonas", age: 30 };
    const obj2 = { name: "Jonas", city: "Povoa" };

    const result = deepCompareKeysIsSupersetOf(obj1, obj2);
    expect(result).toBe(false);
  });

  it("should return true when all keys from obj2 are present in obj1 (nested objects)", () => {
    const obj1 = {
      person: {
        name: "Jonas",
        address: { city: "Povoa de varzim", road: "Penalves" },
        city: "Povoa de varzim",
      },
      IBAN: 22334455,
      pw: "test1",
    };
    const obj2 = {
      person: {
        name: "Jonas",
        address: { city: "Povoa de varzim" },
        city: "Povoa de varzim",
      },
      IBAN: 22334455,
      pw: "test1",
    };

    const result = deepCompareKeysIsSupersetOf(obj1, obj2);
    expect(result).toBe(true);
  });

  it("should return false when obj1 does not contain all keys from obj2 (nested objects)", () => {
    const obj1 = {
      person: {
        name: "Jonas",
        address: { city: "Povoa de varzim" },
        city: "Povoa de varzim",
      },
      IBAN: 22334455,
    };
    const obj2 = {
      person: {
        name: "Jonas",
        address: { city: "Povoa de varzim" },
        city: "Povoa de varzim",
      },
      IBAN: 22334455,
      pw: "test1",
    };

    const result = deepCompareKeysIsSupersetOf(obj1, obj2);
    expect(result).toBe(false);
  });

  it("should return true when all keys from obj2 are present in obj1, with duplicates allowed", () => {
    const obj1 = {
      person: {
        name: "Jonas",
        address: { city: "Povoa de varzim", road: "Penalves" },
        city: "Povoa de varzim",
      },
      IBAN: 22334455,
      pw: "test1",
    };
    const obj2 = {
      person: {
        name: "Jonas",
        address: { city: "Povoa de varzim" },
        city: "Povoa de varzim",
      },
      IBAN: 22334455,
      pw: "test1",
      name: "Jonas",
    };

    const result = deepCompareKeysIsSupersetOf(obj1, obj2, true);
    expect(result).toBe(true);
  });

  it("should return false when obj1 does not contain all keys from obj2, with duplicates allowed", () => {
    const obj1 = {
      person: {
        name: "Jonas",
        address: { city: "Povoa de varzim" },
        city: "Povoa de varzim",
      },
      IBAN: 22334455,
    };
    const obj2 = {
      person: {
        name: "Jonas",
        address: { city: "Povoa de varzim" },
        city: "Povoa de varzim",
      },
      IBAN: 22334455,
      pw: "test1",
    };

    const result = deepCompareKeysIsSupersetOf(obj1, obj2, true);
    expect(result).toBe(false);
  });

  it("should return true when obj1 and obj2 are identical (flat objects)", () => {
    const obj1 = { name: "Jonas", age: 30, city: "Povoa" };
    const obj2 = { name: "Jonas", age: 30, city: "Povoa" };

    const result = deepCompareKeysIsSupersetOf(obj1, obj2);
    expect(result).toBe(true);
  });

  it("should return true when obj1 and obj2 are identical (nested objects)", () => {
    const obj1 = {
      person: {
        name: "Jonas",
        address: { city: "Povoa de varzim", road: "Penalves" },
        city: "Povoa de varzim",
      },
      IBAN: 22334455,
      pw: "test1",
    };
    const obj2 = {
      person: {
        name: "Jonas",
        address: { city: "Povoa de varzim", road: "Penalves" },
        city: "Povoa de varzim",
      },
      IBAN: 22334455,
      pw: "test1",
    };

    const result = deepCompareKeysIsSupersetOf(obj1, obj2);
    expect(result).toBe(true);
  });

  it("should return false for an empty obj1 and non-empty obj2", () => {
    const obj1 = {};
    const obj2 = { name: "Jonas", age: 30 };

    const result = deepCompareKeysIsSupersetOf(obj1, obj2);
    expect(result).toBe(false);
  });

  it("should return true for two empty objects", () => {
    const obj1 = {};
    const obj2 = {};

    const result = deepCompareKeysIsSupersetOf(obj1, obj2);
    expect(result).toBe(true);
  });
});
```
