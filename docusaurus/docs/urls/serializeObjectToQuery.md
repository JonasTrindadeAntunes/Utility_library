---
sidebar_position: 3
title: "serializeObjectToQuery"
description: "Detailed documentation for the 'serializeObjectToQuery' function, this function takes an object as input."
tags: ["typescript", "urls"]
version: "1.0.0"
---

# `serializeObjectToQuery` Function

## Introduction

The `serializeObjectToQuery` function serializes a flat object into a URL query string. Handles both string values and arrays of strings. If a key contains an array, each value in the array is serialized as a separate key-value pair using the same key.

## Import

```typescript
import { serializeObjectToQuery } from "utility_lib";
```

## Function Definition

```typescript
export function serializeObjectToQuery<T extends object>(obj: T): string {
  let query = "";

  for (const key in obj) {
    const value = obj[key];

    if (Array.isArray(value)) {
      value.forEach((v) => {
        query += `${query ? "&" : ""}${encodeURIComponent(key)}=${encodeURIComponent(v as string)}`;
      });
    } else
      query += `${query ? "&" : ""}${encodeURIComponent(key)}=${encodeURIComponent(value as string)}`;
  }

  return query;
}
```

### Arguments

`obj: T`: The object to serialize into a query string.

### Returns

`string`: The resulting URL query string.

### Example

```typescript
serializeObjectToQuery({
  user: "Jonas",
  age: 30,
  hobbies: ["gym", "gaming"],
  occupation: ["developer", "designer"],
});
// => "user=Jonas&age=30&hobbies=gym&hobbies=gaming&occupation=developer&occupation=designer"
```

### Tests

```typescript
describe("serializeObjectToQuery", () => {
  it("serializes flat object with string values", () => {
    const result = serializeObjectToQuery({
      user: "Jonas",
      age: "30",
    });
    expect(result).toBe("user=Jonas&age=30");
  });

  it("serializes object with array values", () => {
    const result = serializeObjectToQuery({
      hobbies: ["gym", "gaming"],
      occupation: ["developer", "designer"],
    });
    expect(result).toBe(
      "hobbies=gym&hobbies=gaming&occupation=developer&occupation=designer"
    );
  });

  it("serializes mixed string and array values", () => {
    const result = serializeObjectToQuery({
      user: "Jonas",
      age: "30",
      hobbies: ["gym", "gaming"],
    });
    expect(result).toBe("user=Jonas&age=30&hobbies=gym&hobbies=gaming");
  });

  it("handles special characters with proper encoding", () => {
    const result = serializeObjectToQuery({
      query: "a+b &c",
      tags: ["dev&ops", "node.js"],
    });
    expect(result).toBe("query=a%2Bb%20%26c&tags=dev%26ops&tags=node.js");
  });

  it("returns empty string for empty object", () => {
    const result = serializeObjectToQuery({});
    expect(result).toBe("");
  });
});
```
