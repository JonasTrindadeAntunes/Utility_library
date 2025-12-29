---
sidebar_position: 1
title: "countKeysInObject"
description: "Detailed documentation for the 'countKeysInObject' function, this function takes an object and a boolean as input."
tags: ["typescript", "objects"]
version: "1.0.0"
---

# `countKeysInObject` Function

## Introduction

The `countKeysInObject` function counts the number of keys in a given object.

## Import

```typescript
import { countKeysInObject } from "utility_lib";
```

## Function Definition

```typescript
export function countKeysInObject(
  obj: object,
  nested: boolean = false
): number {
  if (!isValidObject(obj)) return 0;

  if (nested) return nestedKeys(obj).length;
  else return Object.keys(obj).length;
}
```

### Arguments

`obj: object`: The object to count keys for.

`nested: boolean = false`: Whether to count keys recursively in nested objects.

### Returns

`number`: Returns the number of keys in the object. Returns 0 if the input is not a valid object.

### Example

```typescript
const obj1 = {};
const obj2 = { name: "Jonas", age: 29, occupation: "Developer" };
const obj3 = { name: "Joao", age: 30, occupation: "Developer", city: "Porto" };
const obj4 = {
  name: "Joao",
  age: 30,
  occupation: "Developer",
  address: { city: "Porto", zip: 4000 },
};

countKeysInObject(obj1); // => 0
countKeysInObject(obj2); // => 3
countKeysInObject(obj3); // => 4

countKeysInObject(obj4); // => 4
countKeysInObject(obj4, true); // => 6 (includes 'city' and 'zip' from nested object)
```

### Tests

```typescript
describe("countKeysInObject function tests", () => {
  it("should return 0 for an empty object", () => {
    const obj1 = {};
    expect(countKeysInObject(obj1)).toBe(0);
  });

  it("should return 3 for an object with 3 keys", () => {
    const obj2 = { name: "Jonas", age: 29, occupation: "Developer" };
    expect(countKeysInObject(obj2)).toBe(3);
  });

  it("should return 4 for an object with 4 keys", () => {
    const obj3 = {
      name: "Joao",
      age: 30,
      occupation: "Developer",
      city: "Porto",
    };
    expect(countKeysInObject(obj3)).toBe(4);
  });
});
```
