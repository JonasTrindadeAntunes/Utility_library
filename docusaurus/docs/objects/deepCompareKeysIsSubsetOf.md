---
sidebar_position: 17
title: "deepCompareKeysIsSubsetOf"
description: "Detailed documentation for the 'deepCompareKeysIsSubsetOf' function, this function takes two object and a boolean as input."
tags: ["typescript", "objects"]
version: "1.0.0"
---

# `deepCompareKeysIsSubsetOf` Function

## Introduction

The `deepCompareKeysIsSubsetOf` function compares two objects and checks if the keys of the first object (`obj1`) are a subset of the keys of the second object (`obj2`). A subset means that all the keys in the first object (`obj1`) must also be present in the second object (`obj2`). This function includes nested keys when comparing the objects.

If `duplicates` is set to `true`, the function checks for duplicate keys as well.
If `duplicates` is set to `false`, only unique keys are checked.

Note: A ⊆ B ⇔ ∀x ∊ A , x ∊ B

## Extra Documentation

[MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set/isSubsetOf)

## Import

```typescript
import { deepCompareKeysIsSubsetOf } from "utility_lib";
```

## Function Definition

```typescript
export function deepCompareKeysIsSubsetOf<T extends object, U extends object>(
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
    return set1.isSubsetOf(set2);
  }

  const diff = allKeys1.filter((key) => !allKeys2.includes(key));

  return diff.length === 0;
}
```

### Arguments

`obj1: T`: The first object to compare (the potential subset).

`obj2: U`: The second object to compare (the potential superset).

`duplicates: boolean = false`: Whether or not to allow duplicate keys in the result.

### Returns

`boolean`: Returns `true` if all keys in `obj1` are present in `obj2` (i.e., `obj1` is a subset of `obj2`), otherwise returns `false`.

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

deepCompareKeysIsSubsetOf(p2, p1); // => true
deepCompareKeysIsSubsetOf(p1, p2); // => false
```

### Tests

```typescript
describe("deepCompareKeysIsSubsetOf", () => {
  it("should return true when all keys of obj1 are present in obj2 (flat objects)", () => {
    const obj1 = { name: "Jonas", city: "Povoa" };
    const obj2 = { name: "Jonas", city: "Povoa", age: 30 };

    const result = deepCompareKeysIsSubsetOf(obj1, obj2);
    expect(result).toBe(true);
  });

  it("should return false when obj1 has keys not present in obj2 (flat objects)", () => {
    const obj1 = { name: "Jonas", age: 30 };
    const obj2 = { name: "Jonas", city: "Povoa" };

    const result = deepCompareKeysIsSubsetOf(obj1, obj2);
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

    const result = deepCompareKeysIsSubsetOf(obj2, obj1);
    expect(result).toBe(true);
  });

  it("should return false when obj1 has keys not present in obj2 (nested objects)", () => {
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
      person: {
        name: "Jonas",
        address: { city: "Povoa de varzim" },
        city: "Povoa de varzim",
      },
      IBAN: 22334455,
    };

    const result = deepCompareKeysIsSubsetOf(obj1, obj2);
    expect(result).toBe(false);
  });

  it("should return true when all keys from obj1 are present in obj2, with duplicates allowed", () => {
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

    const result = deepCompareKeysIsSubsetOf(obj2, obj1, true);
    expect(result).toBe(true);
  });

  it("should return false when obj1 has keys not present in obj2, with duplicates allowed", () => {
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
      person: {
        name: "Jonas",
        address: { city: "Povoa de varzim" },
        city: "Povoa de varzim",
      },
      IBAN: 22334455,
    };

    const result = deepCompareKeysIsSubsetOf(obj1, obj2, true);
    expect(result).toBe(false);
  });

  it("should return true when obj1 and obj2 are identical (flat objects)", () => {
    const obj1 = { name: "Jonas", city: "Povoa" };
    const obj2 = { name: "Jonas", city: "Povoa" };

    const result = deepCompareKeysIsSubsetOf(obj1, obj2);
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

    const result = deepCompareKeysIsSubsetOf(obj1, obj2);
    expect(result).toBe(true);
  });

  it("should return true for two empty objects", () => {
    const obj1 = {};
    const obj2 = {};

    const result = deepCompareKeysIsSubsetOf(obj1, obj2);
    expect(result).toBe(true);
  });
});
```
