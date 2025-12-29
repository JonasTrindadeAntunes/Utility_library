---
sidebar_position: 2
title: "isObjectEmpty"
description: "Detailed documentation for the 'isObjectEmpty' function, this function takes an object as input."
tags: ["typescript", "objects"]
version: "1.0.0"
---

# `isObjectEmpty` Function

## Introduction

The `isObjectEmpty` function checks whether a given object is empty, meaning it has no enumerable properties.

## Import

```typescript
import { isObjectEmpty } from "utility_lib";
```

## Function Definition

```typescript
export function isObjectEmpty(obj: object): boolean {
  if (isValidObject(obj) && Object.keys(obj).length === 0) return true;
  else return false;
}
```

### Arguments

`obj: object`: The object to check if it´s empty

### Returns

`boolean`: Returns `true` if the object is empty, otherwise `false`

### Example

```typescript
const obj1 = {};
const obj2 = { name: "Jonas", age: 29, occupation: "Developer" };
const obj3 = { name: "Joao", age: 30, occupation: "Developer", city: "Porto" };

isObjectEmpty(obj1); // => true
isObjectEmpty(obj2); // => false
isObjectEmpty(obj3); // => false
```

### Tests

```typescript
describe("isObjectEmpty function tests", () => {
  it("should return true for an empty object", () => {
    const obj1 = {};
    expect(isObjectEmpty(obj1)).toBe(true);
  });

  it("should return false for an object with properties", () => {
    const obj2 = { name: "Jonas", age: 29, occupation: "Developer" };
    expect(isObjectEmpty(obj2)).toBe(false);
  });

  it("should return false for an object with properties", () => {
    const obj3 = {
      name: "Joao",
      age: 30,
      occupation: "Developer",
      city: "Porto",
    };
    expect(isObjectEmpty(obj3)).toBe(false);
  });
});
```
