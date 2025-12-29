---
sidebar_position: 8
title: "pathSegments"
description: "Detailed documentation for the 'pathSegments' function, this function takes a string as input."
tags: ["typescript", "urls"]
version: "1.0.0"
---

# `pathSegments` Function

## Introduction

The `pathSegments` function extracts and returns the non-empty path segments of a given valid URL.

## Import

```typescript
import { pathSegments } from "utility_lib";
```

## Function Definition

```typescript
export function pathSegments(url: string): string[] {
  if (!isValidUrl(url)) return [];

  return new URL(url).pathname.split("/").filter(Boolean);
}
```

### Arguments

`url: string`: The full URL string from which to extract pathname segments.

### Returns

`string`: Returns an array of path segments if the URL is valid, or an empty array if the URL is invalid.

### Example

```typescript
pathSegments("https://example.com"); // => []
pathSegments("invalid-url"); // => []
pathSegments("https://example.com/page/subpage/subsubpage"); // => ['page', 'subpage','subsubpage']
```

### Tests

```typescript
describe("pathSegments", () => {
  it("should return an empty array for a URL with no path segments", () => {
    expect(pathSegments("https://example.com")).toEqual([]);
  });

  it("should return a single path segment", () => {
    expect(pathSegments("https://example.com/page")).toEqual(["page"]);
  });

  it("should return multiple path segments", () => {
    expect(pathSegments("https://example.com/page/subpage")).toEqual([
      "page",
      "subpage",
    ]);
  });

  it("should return multiple path segments for deeper paths", () => {
    expect(pathSegments("https://example.com/page/subpage/subsubpage")).toEqual(
      ["page", "subpage", "subsubpage"]
    );
  });

  it("should return an empty array for an invalid URL", () => {
    expect(pathSegments("invalid-url")).toStrictEqual([]);
  });
});
```
