---
sidebar_position: 7
title: "mergeTwoObjects"
description: "Detailed documentation for the 'mergeTwoObjects' function, this function takes two objects as input."
tags: ["typescript", "objects"]
version: "1.0.0"
---

# `mergeTwoObjects` Function

## Introduction

The `mergeTwoObjects` function merges two objects into one. If both objects contain the same key, the value from `object2` will overwrite the value from `object1`.

## Import

```typescript
import { mergeTwoObjects } from "utility_lib";
```

## Function Definition

```typescript
export function mergeTwoObjects(
  object1: object,
  object2: object
): object | boolean {
  if (!isValidObject(object1) || !isValidObject(object2)) return false;

  return Object.assign(object1, object2);
}
```

### Arguments

`object1: object`: The first object to merge.

`object2: object`: The second object to merge.

### Returns

`boolean`: Returns the merged object if both inputs are valid objects, otherwise returns `false`.

### Example

```typescript
const obj = { name: "Jonas", age: 29, occupation: "Developer" };
const obj1 = { name: "Joao", age: 30, occupation: "Developer", city: "Porto" };
const obj2 = { name: "Jonas", age: 28, occupation: "Designer", nif: "1234567" };

mergeTwoObjects(obj, obj1); // {name: 'Joao', age: 30, occupation: 'Developer', city: 'Porto'}
mergeTwoObjects(obj, obj2); // {name: 'Jonas', age: 28, occupation: 'Designer', nif: '1234567'}
```

### Tests

```typescript
describe("mergeTwoObjects function tests", () => {
  it("should return the object merged", () => {
    const obj = { name: "Jonas", age: 29, occupation: "Developer" };
    const obj1 = {
      name: "Joao",
      age: 30,
      occupation: "Developer",
      city: "Porto",
    };
    expect(mergeTwoObjects(obj, obj1)).toStrictEqual({
      name: "Joao",
      age: 30,
      occupation: "Developer",
      city: "Porto",
    });
  });

  it("should return the object merged", () => {
    const obj = { name: "Jonas", age: 29, occupation: "Developer" };
    const obj1 = {
      name: "Jonas",
      age: 28,
      occupation: "Designer",
      nif: "1234567",
    };
    expect(mergeTwoObjects(obj, obj1)).toStrictEqual({
      name: "Jonas",
      age: 28,
      occupation: "Designer",
      nif: "1234567",
    });
  });
});
```
