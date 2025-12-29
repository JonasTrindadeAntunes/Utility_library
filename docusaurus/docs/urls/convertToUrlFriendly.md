---
sidebar_position: 6
title: "convertToUrlFriendly"
description: "Detailed documentation for the 'convertToUrlFriendly' function, this function takes a string as input."
tags: ["typescript", "urls"]
version: "1.0.0"
---

# `convertToUrlFriendly` Function

## Introduction

The `convertToUrlFriendly` function converts a string into a URL-friendly format . This is useful for generating clean, readable URLs or slugs from arbitrary text.

## Import

```typescript
import { convertToUrlFriendly } from "utility_lib";
```

## Function Definition

```typescript
export function convertToUrlFriendly(str: string): string | boolean {
  if (!isValidString(str)) return "";

  let result = str.toLowerCase();

  result = result.replace(/\s+/g, "-");

  result = result.replace(/[^a-z0-9\-]/g, ""); // Remove non-alphanumeric characters (except hyphens)

  result = encodeURIComponent(result);

  return result;
}
```

### Arguments

`url: string`: The string to convert into a URL-friendly format.

### Returns

`string`: The URL-friendly version of the input string.

### Example

```typescript
convertToUrlFriendly("Welcome to pvz! Lets go?");
// => "welcome-to-pvz-lets-go"
```

### Tests

```typescript
describe("convertToUrlFriendly", () => {
  it("should return a URL-friendly string when given a valid string", () => {
    const result = convertToUrlFriendly("Welcome to pvz! Lets go?");
    expect(result).toBe("welcome-to-pvz-lets-go");
  });

  it("should handle non-alphanumeric characters correctly", () => {
    const result = convertToUrlFriendly("Special #Characters! &Test");
    expect(result).toBe("special-characters-test");
  });

  it("should return an empty string for an empty input", () => {
    const result = convertToUrlFriendly("");
    expect(result).toBe("");
  });

  it("should return an empty string for invalid input", () => {
    const result = convertToUrlFriendly(null as any);
    expect(result).toBe("");
  });

  it("should handle a string with only special characters", () => {
    const result = convertToUrlFriendly("!@#$%^&*()");
    expect(result).toBe("");
  });

  it("should return the same string if it is already in URL-friendly format", () => {
    const result = convertToUrlFriendly("this-is-a-valid-url");
    expect(result).toBe("this-is-a-valid-url");
  });
});
```
