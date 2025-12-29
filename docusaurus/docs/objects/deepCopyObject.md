---
sidebar_position: 10
title: "deepCopyObject"
description: "Detailed documentation for the 'deepCopyObject' function, this function takes an object as input."
tags: ["typescript", "objects"]
version: "1.0.0"
---

# `deepCopyObject` Function

## Introduction

The `deepCopyObject` function creates a deep copy of an object. This function ensures that all nested objects or arrays are also copied, rather than just referenced. It uses `JSON.parse()` and `JSON.stringify()` to perform the deep copy, ensuring that the original object and the copied object do not share references. If the input is not a valid object, it returns an empty object.

## Extra Documentation

[MDN Web Docs](https://developer.mozilla.org/en-US/docs/Glossary/Deep_copy)

## Import

```typescript
import { deepCopyObject } from "utility_lib";
```

## Function Definition

```typescript
export function deepCopyObject(obj: object): object {
  if (isValidObject(obj)) return JSON.parse(JSON.stringify(obj));
  else return {};
}
```

### Arguments

`obj: object`: The object to be deeply copied.

### Returns

`object`: Returns a new object that is a deep copy of the provided object, or an empty object if the input is not a valid object.

### Example

```typescript
const obj1 = {
  name: "Jonas",
  age: 29,
  occupation: "Developer",
  nested: { name: "Joao", age: 30, occupation: "Designer", city: "Porto" },
};

const copy = deepCopyObject(obj1);
copy.name = "Joaquim";
copy.nested.age = 10;

console.log(obj1);
// => { name: 'Jonas', age: 29, occupation: 'Developer', nested: { name: 'Joao', age: 30, occupation: 'Designer', city: 'Porto' }}
console.log(copy);
// => { name: 'Joaquim', age: 29, occupation: 'Developer', nested: { name: 'Joao', age: 10, occupation: 'Designer', city: 'Porto' }}
```

### Tests

```typescript
describe("deepCopyObject", () => {
  it("should create a deep copy of an object", () => {
    const obj = {
      name: "Jonas",
      age: 29,
      occupation: "Developer",
      address: { city: "Portugal", nif: 12345 },
    };
    const copiedObj = deepCopyObject(obj);

    // Copied object is not the same reference as the original
    expect(copiedObj).not.toBe(obj);

    // Deep copy has the same values as the original
    expect(copiedObj).toEqual(obj);

    // Nested object is also a new reference
    expect(copiedObj.address).not.toBe(obj.address);
    expect(copiedObj.address).toEqual(obj.address);
  });

  it("should handle an empty object correctly", () => {
    const obj = {};
    const copiedObj = deepCopyObject(obj);

    expect(copiedObj).not.toBe(obj);
    expect(copiedObj).toEqual({});
  });

  it("should correctly copy objects with arrays", () => {
    const obj = { name: "Jonas", skills: ["JavaScript", "TypeScript"] };
    const copiedObj = deepCopyObject(obj);

    expect(copiedObj.skills).not.toBe(obj.skills);
    expect(copiedObj.skills).toEqual(obj.skills);
  });
});
```
