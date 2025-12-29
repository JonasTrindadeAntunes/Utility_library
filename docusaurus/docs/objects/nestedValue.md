---
sidebar_position: 12
title: "nestedValue"
description: "Detailed documentation for the 'nestedValue' function, this function takes an object and a string as input."
tags: ["typescript", "objects"]
version: "1.0.0"
---

# `nestedValue` Function

## Introduction

The `nestedValue` function is designed to retrieve a nested value from an object using a given path array. Traverses the object following the keys in the `path` array, if any key along the path is missing, returns `undefined`.

## Extra Documentation

[Nested Object](https://www.30secondsofcode.org/js/s/get-nested-object-value/)

## Import

```typescript
import { nestedValue } from "utility_lib";
```

## Function Definition

```typescript
export function nestedValue<T extends object, U>(obj: T, path: string[]): U {
  if (!isValidObject(obj) || !isValidArray(path)) return {} as U;

  return path.reduce<any>((acc, key) => {
    if (isValidObject(acc) && key in acc) return acc[key];

    return undefined;
  }, obj);
}
```

### Arguments

`obj: T`: The object to retrieve the nested value from.

`path: string[]`: An array of keys representing the path to the desired nested value.

### Returns

`U `: Returns the value found at the specified path, or `undefined` if the path is invalid but not empty.

### Example

```typescript
const data = {
  user: {
    name: "Jonas",
    address: {
      street: "Rua Penalves",
      city: "Povoa de Varzim",
    },
  },
};

nestedValue(data, ["user", "address", "street"]); // => Rua Penalves
nestedValue(data, ["user", "address", "city"]); // => Povoa de Varzim
nestedValue(data, ["user", "name"]); // => Jonas
nestedValue(data, ["user", "address", "city", "postalcode"]); // => undefined
```

### Tests

```typescript
describe("nestedValue", () => {
  const data = {
    user: {
      name: "Jonas",
      address: {
        street: "Rua Penalves",
        city: "Povoa de Varzim",
      },
    },
  };

  it("retrieves top-level property", () => {
    const result = nestedValue<typeof data, string>(data, ["user", "name"]);
    expect(result).toBe("Jonas");
  });

  it("retrieves deeply nested property", () => {
    const result = nestedValue<typeof data, string>(data, [
      "user",
      "address",
      "street",
    ]);
    expect(result).toBe("Rua Penalves");
  });

  it("returns undefined for non-existent deep property", () => {
    const result = nestedValue<typeof data, string>(data, [
      "user",
      "address",
      "postalcode",
    ]);
    expect(result).toBeUndefined();
  });

  it("returns undefined for non-existent mid-path key", () => {
    const result = nestedValue<typeof data, any>(data, ["account", "balance"]);
    expect(result).toBeUndefined();
  });

  it("returns undefined for empty path", () => {
    const result = nestedValue<typeof data, any>(data, []);
    expect(result).toEqual({});
  });

  it("works with objects that have falsy values", () => {
    const obj = { a: { b: 0, c: false, d: "" } };
    expect(nestedValue<typeof obj, number>(obj, ["a", "b"])).toBe(0);
    expect(nestedValue<typeof obj, boolean>(obj, ["a", "c"])).toBe(false);
    expect(nestedValue<typeof obj, string>(obj, ["a", "d"])).toBe("");
  });
});
```
