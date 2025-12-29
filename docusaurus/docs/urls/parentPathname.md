---
sidebar_position: 7
title: "parentPathname"
description: "Detailed documentation for the 'parentPathname' function, this function takes a string as input."
tags: ["typescript", "urls"]
version: "1.0.0"
---

# `parentPathname` Function

## Introduction

The `parentPathname` function retrieves the parent pathname of a given URL by removing the last segment of the pathname.

## Import

```typescript
import { parentPathname } from "utility_lib";
```

## Function Definition

```typescript
export function parentPathname(url: string): string {
  if (!isValidUrl(url)) return "";

  const path = new URL(url).pathname.split("/");
  const noEmptySegments = path.filter(Boolean);

  if (noEmptySegments.length <= 1) return "";

  noEmptySegments.pop();

  return "/" + noEmptySegments.join("/");
}
```

### Arguments

`url: string`: The URL for which the parent pathname needs to be retrieved.

### Returns

`string`: The parent pathname (e.g., "/page" from "/page/subpage"). Returns an empty string if the URL is invalid, or if URL doesnt have parent pathname .

### Example

```typescript
parentPathname("https://www.example.com"); // => ''
parentPathname("https://www.example.com/page/subpage"); // => '/page'
```

### Tests

```typescript
describe("parentPathname", () => {
  it("should return an empty string for a root URL", () => {
    expect(parentPathname("https://www.example.com")).toBe("");
  });

  it("should return an empty string for a single path segment", () => {
    expect(parentPathname("https://www.example.com/page")).toBe("");
  });

  it('should return "/page" for a two-level path', () => {
    expect(parentPathname("https://www.example.com/page/subpage")).toBe(
      "/page"
    );
  });

  it('should return "/page/subpage" for a three-level path', () => {
    expect(
      parentPathname("https://www.example.com/page/subpage/subsubpage")
    ).toBe("/page/subpage");
  });

  it("should return an empty string for a non-URL string", () => {
    expect(parentPathname("page/subpage/")).toBe("");
  });

  it("should return an empty string for an invalid URL string", () => {
    expect(parentPathname("not a url")).toBe("");
  });
});
```
