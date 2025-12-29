---
sidebar_position: 6
title: "objectWithSpecifiedKeys"
description: "Detailed documentation for the 'objectWithSpecifiedKeys' function, this function takes an object and an array as input."
tags: ["typescript", "objects"]
version: "1.0.0"
---

# `objectWithSpecifiedKeys` Function

## Introduction

The `objectWithSpecifiedKeys` function creates a new object containing only the specified keys from the original object while preserving property descriptors.

## Import

```typescript
import { objectWithSpecifiedKeys } from "utility_lib";
```

## Function Definition

```typescript
export function objectWithSpecifiedKeys<T extends object, K extends keyof T>(
  obj: T,
  keys: K[]
): T {
  if (!isValidObject(obj)) return {} as T;
  if (keys.length <= 0) return obj as T;

  const keysInObject = Object.keys(obj);
  const newKeysSet = new Set(keys);

  const newObject = {} as T;

  for (const key of keysInObject) {
    if (newKeysSet.has(key as K)) {
      const descriptor = Object.getOwnPropertyDescriptor(obj, key);
      if (descriptor) {
        Object.defineProperty(newObject, key, descriptor);
      }
    }
  }

  return newObject;
}
```

### Arguments

`obj: T`: The original object to extract keys from.

`keys: K[]`: The array of keys to retain in the new object.

### Returns

`T`: Returns a new object containing only the specified keys with the original descriptors.

### Example

```typescript
const obj1 = { name: "Jonas", age: 29, occupation: "Developer" };
const obj2 = { name: "Joao", age: 30, occupation: "Developer", city: "Porto" };

objectWithSpecifiedKeys(obj1, ["name", "occupation"]);
// => {name: 'Jonas', occupation: 'Developer'}
objectWithSpecifiedKeys(obj2, ["city"]);
// => { city: 'Porto' }
```

### Tests

```typescript
describe("objectWithSpecifiedKeys function tests", () => {
  it("should return an object with the specified keys ", () => {
    const obj1 = { name: "Jonas", age: 29, occupation: "Developer" };
    expect(objectWithSpecifiedKeys(obj1, ["name", "occupation"])).toStrictEqual(
      {
        name: "Jonas",
        occupation: "Developer",
      }
    );
  });

  it("should return an object with the specified keys", () => {
    const obj2 = {
      name: "Joao",
      age: 30,
      occupation: "Developer",
      city: "Porto",
    };
    expect(objectWithSpecifiedKeys(obj2, ["city"])).toStrictEqual({
      city: "Porto",
    });
  });
});
```
