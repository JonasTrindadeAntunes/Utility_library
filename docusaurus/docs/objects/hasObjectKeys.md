---
sidebar_position: 5
title: "hasObjectKeys"
description: "Detailed documentation for the 'hasObjectKeys' function, this function takes an object ,an array or set and a boolean as input."
tags: ["typescript", "objects"]
version: "1.0.0"
---

# `hasObjectKeys` Function

## Introduction

The `hasObjectKeys` function is used to check whether all the specified keys (provided either in an array or a set) exist in a given object. Can optionally search for keys recursively in nested objects.
The function returns `true` if all the keys in the provided array or set are present in the object, otherwise it returns `false`.

## Import

```typescript
import { hasObjectKeys } from "utility_lib";
```

## Function Definition

```typescript
export function hasObjectKeys<T extends object, K extends keyof T>(
  obj: T,
  props: Array<K> | Set<K>,
  nested: boolean = false
): boolean {
  if (!(isValidObject(obj) && (Array.isArray(props) || props instanceof Set)))
    return false;

  const propsSet = Array.isArray(props) ? new Set(props) : props;

  if (propsSet.size === 0) return false;

  if (!nested) {
    const keysInObjectSet = new Set(Object.keys(obj));

    for (const key of props) {
      if (!keysInObjectSet.has(key as string)) return false;
    }

    return true;
  }

  if (nested) {
    const keysInObjectSet = nestedKeys(obj);

    for (const key of props) {
      if (!keysInObjectSet.includes(key)) return false;
    }

    return true;
  }

  return false;
}
```

### Arguments

`obj: T`: The object to check for the specified keys.

`props: Array<K> | Set<K>`: An array or a set of property names to check for existence in the object.

`nested: boolean = false`: Whether to check for the keys recursively in nested objects.

### Returns

`boolean`: `true` if all keys are found in the object (or its nested objects if `nested` is true), otherwise `false`.

### Example

```typescript
const obj1 = { name: "Jonas", age: 29, occupation: "Developer" };
const obj2 = { name: "Joao", age: 30, occupation: "Developer", city: "Porto" };
const obj3 = {
  name: "Joao",
  age: 30,
  occupation: "Developer",
  address: { city: "Porto", zip: 4000 },
};

hasObjectKeys(obj1, ["name", "occupation"]);
// => true
hasObjectKeys(obj2, ["nonexistence"]);
// => false
hasObjectKeys(obj3, ["city"], true);
// => true
hasObjectKeys(obj3, ["city"], false);
// => false
```

### Tests

```typescript
describe("hasObjectKeys", () => {
  it("should return true if all keys from the array exist in the object", () => {
    const obj1 = { name: "Jonas", age: 29, occupation: "Developer" };
    const result = hasObjectKeys(obj1, ["name", "occupation"]);
    expect(result).toBe(true);
  });

  it("should return false if a key from the array does not exist in the object", () => {
    const obj2 = {
      name: "Joao",
      age: 30,
      occupation: "Developer",
      city: "Porto",
    };
    const result = hasObjectKeys(obj2, ["nonexistence"]);
    expect(result).toBe(false);
  });

  it("should return true if all keys from the Set exist in the object", () => {
    const obj1 = { name: "Jonas", age: 29, occupation: "Developer" };
    const propsSet = new Set(["name", "occupation"]);
    const result = hasObjectKeys(obj1, propsSet);
    expect(result).toBe(true);
  });

  it("should return false if a key from the Set does not exist in the object", () => {
    const obj2 = {
      name: "Joao",
      age: 30,
      occupation: "Developer",
      city: "Porto",
    };
    const propsSet = new Set(["name", "nonexistent"]);
    const result = hasObjectKeys(obj2, propsSet);
    expect(result).toBe(false);
  });

  it("should return false if no keys are provided in array or Set", () => {
    const obj2 = {
      name: "Joao",
      age: 30,
      occupation: "Developer",
      city: "Porto",
    };
    const result = hasObjectKeys(obj2, []);
    expect(result).toBe(false);
  });

  it("should return false if the object is empty and no keys are provided", () => {
    const obj = {};
    const result = hasObjectKeys(obj, []);
    expect(result).toBe(false);
  });

  it("should return false if a key from the array is missing in the object", () => {
    const obj = { name: "Jonas", age: 29, occupation: "Developer" };
    const result = hasObjectKeys(obj, ["name", "city"]);
    expect(result).toBe(false);
  });

  it("should return true if all keys from the Set exist in the object", () => {
    const obj = {
      name: "Jonas",
      age: 29,
      occupation: "Developer",
      city: "Porto",
    };
    const propsSet = new Set(["name", "occupation"]);
    const result = hasObjectKeys(obj, propsSet);
    expect(result).toBe(true);
  });

  it("should return false if a key in the Set is missing in the object", () => {
    const obj = { name: "Jonas", age: 29, occupation: "Developer" };
    const propsSet = new Set(["name", "city"]);
    const result = hasObjectKeys(obj, propsSet);
    expect(result).toBe(false);
  });
});
```
