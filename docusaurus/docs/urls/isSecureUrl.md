---
sidebar_position: 1
title: "isSecureUrl"
description: "Detailed documentation for the 'isSecureUrl' function, this function takes a string as input."
tags: ["typescript", "urls"]
version: "1.0.0"
---

# `isSecureUrl` Function

## Introduction

The `isSecureUrl` function checks if a URL uses HTTPS protocol. This utility ensures the provided URL is valid before checking its protocol. It returns `true` only if the URL is valid and explicitly uses `https:` as its protocol.

## Import

```typescript
import { isSecureUrl } from "utility_lib";
```

## Function Definition

```typescript
export function isSecureUrl(url: string): boolean {
  if (isValidUrl(url)) return new URL(url).protocol === "https:";
  else return false;
}
```

### Arguments

`url: string`: The URL string to validate and check.

### Returns

`File`: Returns `true` if the URL is valid and uses HTTPS, otherwise `false`.

### Example

```typescript
isSecureUrl("https://example.com"); // => true
isSecureUrl("http://example.com"); // => false
isSecureUrl("not-a-url"); // => false
```

### Tests

```typescript
describe("isSecureUrl", () => {
  it("should return true for a valid https URL", () => {
    expect(isSecureUrl("https://example.com")).toBe(true);
  });

  it("should return false for a valid http URL", () => {
    expect(isSecureUrl("http://example.com")).toBe(false);
  });

  it("should return false for a URL with a different protocol (ftp)", () => {
    expect(isSecureUrl("ftp://example.com")).toBe(false);
  });

  it("should return false for an invalid URL string", () => {
    expect(isSecureUrl("not-a-url")).toBe(false);
  });

  it("should return false for an empty string", () => {
    expect(isSecureUrl("")).toBe(false);
  });

  it("should return true for a secure URL with port and path", () => {
    expect(isSecureUrl("https://example.com:443/path")).toBe(true);
  });
});
```
