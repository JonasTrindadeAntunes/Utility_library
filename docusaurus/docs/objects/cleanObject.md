---
sidebar_position: 9
title: "cleanObject"
description: "Detailed documentation for the 'cleanObject' function, this function takes an object and a boolean as input."
tags: ["typescript", "objects"]
version: "1.0.0"
---

# `cleanObject` Function

## Introduction

The `cleanObject` function is used to clean an object by removing properties with null or undefined values. If `nested` is `true`, the cleaning is applied recursively to all nested objects.

## Import

```typescript
import { cleanObject } from "utility_lib";
```

## Function Definition

```typescript
function deepCleanObject(obj: object): void {
  for (const [key, value] of Object.entries(obj)) {
    if (isValidObject(obj) && !Array.isArray(value) && value !== null) {
      deepCleanObject(value);
      if (Object.keys(value).length === 0) Reflect.deleteProperty(obj, key);
    }

    if (value === null || value === undefined) Reflect.deleteProperty(obj, key);
  }
}

export function cleanObject(obj: object, nested: boolean = false): object {
  if (!isValidObject(obj)) return {};

  if (!nested) {
    for (const [key, value] of Object.entries(obj)) {
      if (value === null || value === undefined)
        Reflect.deleteProperty(obj, key);
    }
  }

  if (nested) deepCleanObject(obj);

  return obj;
}
```

### Arguments

`obj: object`: The object from which `null` and `undefined` values should be removed.

`nested: boolean = false`: Whether to clean nested objects recursively.

### Returns

`object`: Returns the updated object without `null` or `undefined` values.

### Example

```typescript
const obj1 = { name: "Jonas", age: 29, occupation: null };
const obj2 = {
  name: "Joao",
  age: 30,
  occupation: "Developer",
  city: undefined,
};
const obj3 = {
  name: "Joao",
  age: 30,
  occupation: "Developer",
  address: { city: undefined, zip: "12345" },
};

cleanObject(obj1);
// => { name: 'Jonas', age: 29 };
cleanObject(obj2);
// => { name: 'Joao', age: 30, occupation: 'Developer' }
cleanObject(obj3, true);
// =>  { name: 'Joao', age: 30, occupation: 'Developer', address: { zip: '12345' } }
```

### Tests

```typescript
describe("cleanObject", () => {
  it("should remove keys with null values", () => {
    const obj = { name: "Jonas", age: 29, occupation: null };
    const result = cleanObject(obj);
    expect(result).toEqual({ name: "Jonas", age: 29 });
  });

  it("should remove keys with undefined values", () => {
    const obj = {
      name: "Joao",
      age: 30,
      occupation: "Developer",
      city: undefined,
    };
    const result = cleanObject(obj);
    expect(result).toEqual({ name: "Joao", age: 30, occupation: "Developer" });
  });

  it("should return an empty object if all values are null or undefined", () => {
    const obj = { name: null, age: undefined };
    const result = cleanObject(obj);
    expect(result).toEqual({});
  });

  it("should return the same object if no values are null or undefined", () => {
    const obj = { name: "Alice", age: 25, city: "Paris" };
    const result = cleanObject(obj);
    expect(result).toEqual(obj);
  });

  it("should return an empty object if the input object is empty", () => {
    const obj = {};
    const result = cleanObject(obj);
    expect(result).toEqual({});
  });
});
```
