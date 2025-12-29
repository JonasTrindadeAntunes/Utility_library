---
sidebar_position: 3
title: "removePropertiesFromObject"
description: "Detailed documentation for the 'removePropertiesFromObject' function, this function takes an object ,an array or set and a boolean as input."
tags: ["typescript", "objects"]
version: "1.0.0"
---

# `removePropertiesFromObject` Function

## Introduction

The `removePropertiesFromObject` function removes specific properties from an object. It accepts an object and either an array or a Set of property names to be removed. This operation mutates the original object.

The function allows flexibility in how properties are specified for removal. You can provide the properties to be removed using an **array** of strings or a **Set** of strings.

If `nested` is true, it will also remove matching keys from nested objects recursively.

## Import

```typescript
import { removePropertiesFromObject } from "utility_lib";
```

## Function Definition

```typescript
export function removePropertiesFromObject<T extends object, K extends keyof T>(
  obj: T,
  props: Array<K> | Set<K>,
  nested: boolean = false
): T {
  if (!(isValidObject(obj) && (Array.isArray(props) || isValidSet(props))))
    return {} as T;

  const propsSet = Array.isArray(props) ? new Set(props) : props;

  if (propsSet.size === 0) return {} as T;

  if (nested) removeNestedKeys(obj, props as Array<K>);

  if (!nested)
    for (const key of Object.keys(obj)) {
      if (propsSet.has(key as K)) Reflect.deleteProperty(obj, key);
    }

  return obj;
}
```

### Arguments

`obj: object`: The object from which properties will be removed.

` props: Array<K> | Set<K>`: An array or Set of property names to be removed.

` nested: boolean = false`: If true, remove matching keys recursively from nested objects.

### Returns

`T`: The updated object with the specified properties removed.

### Example

```typescript
const obj1 = { name: "Jonas", age: 29, occupation: "Developer" };
const obj2 = { name: "Joao", age: 30, occupation: "Developer", city: "Porto" };
const obj3 = {
  name: "Maria",
  age: 25,
  occupation: "Designer",
  country: "Portugal",
};
const obj4 = {
  name: "Ana",
  details: { age: 28, city: "Lisbon" },
  occupation: "Engineer",
};

// Example 1: Removing multiple properties using an array
removePropertiesFromObject(obj1, ["name", "occupation"]);
// => { age: 29 }

// Example 2: Removing a property using a Set
removePropertiesFromObject(obj2, new Set(["city"]));
// => { name: 'Joao', age: 30, occupation: 'Developer' }

// Example 3: Removing non-existent property
removePropertiesFromObject(obj3, ["nonExistentKey" as keyof typeof obj3]);
// => { name: 'Maria', age: 25, occupation: 'Designer', country: 'Portugal' }

// Example 4: Removing nested keys (non-nested mode)
removePropertiesFromObject(obj4, ["city" as keyof typeof obj4], false);
// => 'city' inside 'details' is NOT removed

// Example 5: Removing nested keys (nested mode)
removePropertiesFromObject(obj4, ["city" as keyof typeof obj4], true);
// => 'city' is removed from 'details'
```

### Tests

```typescript
describe("removePropertiesFromObject", () => {
  it("should remove specified properties using an array", () => {
    const obj1 = { name: "Jonas", age: 29, occupation: "Developer" };
    const result = removePropertiesFromObject(obj1, ["name", "occupation"]);
    expect(result).toEqual({ age: 29 });
  });

  it("should remove specified properties using an array", () => {
    const obj2 = {
      name: "Joao",
      age: 30,
      occupation: "Developer",
      city: "Porto",
    };
    const result = removePropertiesFromObject(obj2, ["city"]);
    expect(result).toEqual({ name: "Joao", age: 30, occupation: "Developer" });
  });

  it("should prioritize remove prop age", () => {
    const obj = {
      name: "Jonas",
      age: 29,
      occupation: "Developer",
      city: "Porto",
    };
    const result = removePropertiesFromObject(obj, ["age"]);
    expect(result).toEqual({
      name: "Jonas",
      occupation: "Developer",
      city: "Porto",
    });
  });
});
```
