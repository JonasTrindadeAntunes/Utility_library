---
sidebar_position: 13
title: "nestedKeys"
description: "Detailed documentation for the 'nestedKeys' function, this function takes an object as input."
tags: ["typescript", "objects"]
version: "1.0.0"
---

# `nestedKeys` Function

## Introduction

The `nestedKeys` function recursively retrieves all keys (including nested keys) from an object. This function traverses the object deeply and collects keys from all levels of nesting, including the top-level keys as well as keys from nested objects.

## Import

```typescript
import { nestedKeys } from "utility_lib";
```

## Function Definition

```typescript
export function nestedKeys<T extends object, K extends keyof T>(
  obj: T
): Array<K> {
  const topLevelKeys = new Array<K>();

  for (const topLevelKey of Object.keys(obj)) {
    topLevelKeys.push(topLevelKey as K);

    const value = obj[topLevelKey as K];

    if (isValidObject(value) && !Array.isArray(value)) {
      const nestKeys = nestedKeys(value as object);

      for (const nestedKey of nestKeys) topLevelKeys.push(nestedKey);
    }
  }

  return topLevelKeys;
}
```

### Arguments

`obj: T`: The object to extract the keys from.

### Returns

`Array<K>`: Returns an array of keys from the object, including keys from nested objects.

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

nestedKeys(p1); // => ['person', 'name', 'address', 'city', 'road', 'city', 'IBAN', 'pw']
```

### Tests

```typescript
describe("nestedKeys", () => {
  it("should return keys from a flat object", () => {
    const obj = { name: "Jonas", age: 30 };
    const result = nestedKeys(obj);
    expect(result).toEqual(["name", "age"]);
  });

  it("should return keys from a nested object", () => {
    const obj = {
      person: {
        name: "Jonas",
        address: { city: "Povoa de varzim", road: "Penalves" },
        city: "Povoa de varzim",
      },
      IBAN: 22334455,
      pw: "test1",
    };
    const result = nestedKeys(obj);
    expect(result).toEqual([
      "person",
      "name",
      "address",
      "city",
      "road",
      "city",
      "IBAN",
      "pw",
    ]);
  });

  it("should return keys from multiple levels of nesting", () => {
    const obj = {
      person: {
        name: "Jonas",
        address: {
          city: "Povoa de varzim",
          road: { name: "Penalves", number: 123 },
        },
      },
      IBAN: 22334455,
    };
    const result = nestedKeys(obj);
    expect(result).toEqual([
      "person",
      "name",
      "address",
      "city",
      "road",
      "name",
      "number",
      "IBAN",
    ]);
  });

  it("should return an empty array for an empty object", () => {
    const obj = {};
    const result = nestedKeys(obj);
    expect(result).toEqual([]);
  });

  it("should handle arrays and not traverse them", () => {
    const obj = { items: [{ id: 1 }, { id: 2 }] };
    const result = nestedKeys(obj);
    expect(result).toEqual(["items"]);
  });
});
```
