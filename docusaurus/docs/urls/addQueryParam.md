---
sidebar_position: 5
title: "addQueryParam"
description: "Detailed documentation for the 'addQueryParam' function, this function takes three strings as input."
tags: ["typescript", "urls"]
version: "1.0.0"
---

# `addQueryParam` Function

## Introduction

The `addQueryParam` function adds or updates a query parameter in the given URL. This function adds a new query parameter with the specified key and value to the URL. If the key already exists, its value will be updated to the new value. The function will return the updated URL as a string. If the URL is invalid, it returns an empty string.

## Import

```typescript
import { addQueryParam } from "utility_lib";
```

## Function Definition

```typescript
export function addQueryParam(url: string, key: string, value: string): string {
  if (!isValidUrl(url)) return "";

  const parsedUrl = new URL(url);
  parsedUrl.searchParams.set(key, value);

  return parsedUrl.toString();
}
```

### Arguments

`url: string`: The URL to which the query parameter will be added or updated.

`key: string`: The key (name) of the query parameter.

`value: string`: The value of the query parameter to be set.

### Returns

`string`: The updated URL with the new or updated query parameter,, or an empty string if the input URL is invalid.

### Example

```typescript
addQueryParam("https://example.com/?user=Jonas&age=30", "hobbies", "gaming");
// => 'https://example.com/?user=Jonas&age=30&hobbies=gaming'
```

### Tests

```typescript
describe("addQueryParam", () => {
  it("should add a new query parameter to the URL", () => {
    const result = addQueryParam(
      "https://example.com/?user=Jonas&age=30",
      "hobbies",
      "gaming"
    );
    expect(result).toBe(
      "https://example.com/?user=Jonas&age=30&hobbies=gaming"
    );
  });

  it("should update an existing query parameter value in the URL", () => {
    const result = addQueryParam(
      "https://example.com/?user=Jonas&age=30&hobbies=gaming",
      "age",
      "31"
    );
    expect(result).toBe(
      "https://example.com/?user=Jonas&age=31&hobbies=gaming"
    );
  });

  it("should update the value of a duplicate query parameter in the URL", () => {
    const result = addQueryParam(
      "https://example.com/?user=Jonas&age=30&hobbies=gaming&occupation=developer&occupation=designer",
      "occupation",
      "manager"
    );
    expect(result).toBe(
      "https://example.com/?user=Jonas&age=30&hobbies=gaming&occupation=manager"
    );
  });

  it("should return an empty string for an invalid URL", () => {
    const result = addQueryParam("not-a-url", "user", "Jonas");
    expect(result).toBe("");
  });

  it("should add multiple query parameters", () => {
    const result = addQueryParam("https://example.com/", "user", "Jonas");
    const updatedResult = addQueryParam(result as string, "age", "30");
    expect(updatedResult).toBe("https://example.com/?user=Jonas&age=30");
  });

  it("should handle empty query parameters correctly", () => {
    const result = addQueryParam("https://example.com/", "", "value");
    expect(result).toBe("https://example.com/?=value");
  });

  it("should handle URLs with no query parameters", () => {
    const result = addQueryParam("https://example.com/", "newParam", "test");
    expect(result).toBe("https://example.com/?newParam=test");
  });
});
```
