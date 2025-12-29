---
sidebar_position: 4
title: "removeQueryParam"
description: "Detailed documentation for the 'removeQueryParam' function, this function takes two strings as input."
tags: ["typescript", "urls"]
version: "1.0.0"
---

# `removeQueryParam` Function

## Introduction

The `removeQueryParam` function removes a query parameter from a given URL string.

## Import

```typescript
import { removeQueryParam } from "utility_lib";
```

## Function Definition

```typescript
export function removeQueryParam(url: string, key: string): string {
  if (!isValidUrl(url)) return "";

  const parsedUrl = new URL(url);
  parsedUrl.searchParams.delete(key);

  return parsedUrl.toString();
}
```

### Arguments

`url: string`: The full URL string to process.

`key: string`: The query parameter key to remove.

### Returns

`string`: The updated URL string without the specified query parameter, or an empty string if the input URL is invalid.

### Example

```typescript
removeQueryParam("https://example.com/?user=Jonas&age=30", "user"); // => 'https://example.com/?age=30'
```

### Tests

```typescript
describe("removeQueryParam", () => {
  const url =
    "https://example.com/?user=Jonas&age=30&hobbies=gaming&occupation=developer&occupation=designer";

  it("removes a single query parameter", () => {
    const result = removeQueryParam(url, "user");
    expect(result).toBe(
      "https://example.com/?age=30&hobbies=gaming&occupation=developer&occupation=designer"
    );
  });

  it("removes a parameter with multiple values", () => {
    const result = removeQueryParam(url, "occupation");
    expect(result).toBe(
      "https://example.com/?user=Jonas&age=30&hobbies=gaming"
    );
  });

  it("returns original URL if key not found", () => {
    const result = removeQueryParam(url, "nonexistent");
    expect(result).toBe(url);
  });

  it("returns an empty string for an invalid URL", () => {
    const result = removeQueryParam("not-a-url", "user");
    expect(result).toBe("");
  });
});
```
