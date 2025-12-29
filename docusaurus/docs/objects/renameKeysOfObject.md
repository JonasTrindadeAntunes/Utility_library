---
sidebar_position: 8
title: "renameKeysOfObject"
description: "Detailed documentation for the 'renameKeysOfObject' function, this function takes two object as input."
tags: ["typescript", "objects"]
version: "1.0.0"
---

# `renameKeysOfObject` Function

## Introduction

The `renameKeysOfObject` function Rrnames specified keys in an object while preserving property descriptors and removes the old keys after renaming.

## Import

```typescript
import { renameKeysOfObject } from "utility_lib";
```

## Function Definition

```typescript
export function renameKeysOfObject(obj: object, objNewKeys: object): object {
  if (!isValidObject(obj)) return {};
  if (!isValidObject(objNewKeys)) return obj;

  const keysInObjectSet = new Set(Object.keys(obj));

  for (const [oldKey, newKey] of Object.entries(objNewKeys)) {
    if (keysInObjectSet.has(oldKey)) {
      const descriptor = Object.getOwnPropertyDescriptor(obj, oldKey);
      if (descriptor) {
        Object.defineProperty(obj, newKey, descriptor);
        Reflect.deleteProperty(obj, oldKey);
      }
    }
  }

  return obj;
}
```

### Arguments

`obj: object`: The original object whose keys should be renamed.

`objNewKeys: object`: An object mapping old keys to new keys.

### Returns

`object`: A modified object with renamed keys, while maintaining the original property descriptors.

### Example

```typescript
const obj = { name: "Jonas", age: 29, occupation: "Developer" };
const newKeys = { name: "fullName", age: "yearsOld" };

const newObject = renameKeysOfObject(obj, newKeys);
console.log(newObject);
// => {occupation: 'Developer', fullName: 'Jonas', yearsOld: 29}
```

### Tests

```typescript
describe("renameKeysOfObject function tests", () => {
  it("should return original object whose keys should be renamed.", () => {
    const obj = { name: "Jonas", age: 29, occupation: "Developer" };
    const newKeys = { name: "fullName", age: "yearsOld" };
    expect(renameKeysOfObject(obj, newKeys)).toStrictEqual({
      occupation: "Developer",
      fullName: "Jonas",
      yearsOld: 29,
    });
  });
});
```
