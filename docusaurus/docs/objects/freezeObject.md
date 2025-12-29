---
sidebar_position: 4
title: "freezeObject"
description: "Detailed documentation for the 'freezeObject' function, this function takes an object as input."
tags: ["typescript", "objects"]
version: "1.0.0"
---

# `freezeObject` Function

## Introduction

The `freezeObject` function freezes an object. Freezing an object prevents extensions and makes existing properties non-writable and non-configurable. A frozen object can no longer be changed: new properties cannot be added, existing properties cannot be removed, their enumerability, configurability, writability, or value cannot be changed, and the object's prototype cannot be re-assigned.

## Import

```typescript
import { freezeObject } from "utility_lib";
```

## Function Definition

```typescript
export function freezeObject(obj: object): boolean | object {
  if (!isValidObject(obj)) return false;

  return Object.freeze(obj);
}
```

### Arguments

`obj: object`: The object to be frozen.

### Returns

`boolean | object`: Returns the frozen object if successful, otherwise returns false if the input is not a valid object.

### Example

```typescript
const obj1 = { name: "Jonas", age: 29, occupation: "Developer" };
const obj2 = { name: "Joao", age: 30, occupation: "Developer", city: "Porto" };

Object.isFrozen(freezeObject(obj1));
// => true
Object.isFrozen(freezeObject(obj2));
// => true
```

### Tests

```typescript
describe("freezeObject", () => {
  it("should freeze a non-empty object and return true", () => {
    const obj = { name: "Jonas", age: 29 };
    const result = freezeObject(obj);
    expect(Object.isFrozen(obj)).toBe(true);
    expect(result).toBe(obj);
  });

  it("should return an empty frozen object if an empty object is passed", () => {
    const obj = {};
    const result = freezeObject(obj);
    expect(Object.isFrozen(obj)).toBe(true);
    expect(result).toEqual({});
  });

  it("should prevent modifications to a frozen object", () => {
    const obj = { name: "Joao", age: 30, occupation: "Developer" };
    freezeObject(obj);
    expect(() => (obj.name = "Jonas")).toThrow();
    expect(() => (obj.age = 35)).toThrow();
    expect(obj).toEqual({ name: "Joao", age: 30, occupation: "Developer" });
  });
});
```
