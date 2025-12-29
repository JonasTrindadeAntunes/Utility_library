---
sidebar_position: 2
title: "parseURLToObject"
description: "Detailed documentation for the 'parseURLToObject' function, this function takes a string or a url as input."
tags: ["typescript", "urls"]
version: "1.0.0"
---

# `parseURLToObject` Function

## Introduction

The `parseURLToObject` function parses query parameters from a URL (string or URL object) into a plain object. If a query key appears multiple times, its values are returned as an array. Otherwise, values are returned as strings.

## Import

```typescript
import { parseURLToObject } from "utility_lib";
```

## Function Definition

```typescript
export function parseURLToObject<T>(url: string | URL): T {
  const obj: { [key: string]: string | string[] } = {};
  let searchParams: URLSearchParams = new URLSearchParams();

  if (isValidString(url)) {
    const newURL = new URL(url);
    searchParams = newURL.searchParams;
  }

  if (isValidUrl(url) && url instanceof URL) searchParams = url.searchParams;

  for (const [key, value] of searchParams.entries()) {
    if (obj.hasOwnProperty(key)) {
      if (Array.isArray(obj[key])) obj[key].push(value);
      else obj[key] = [obj[key], value];
    } else obj[key] = value;
  }

  return obj as T;
}
```

### Arguments

`url: string | URL`: The input URL to parse, either as a string or a URL instance.

### Returns

`T`: Returns an object representing the parsed query parameters.

### Example

```typescript
parseURLToObject("https://www.test.org/?param_1=val_1&x=7&y=9&y=10");
// => { param_1: 'val_1', x: '7', y: ['9', '10'] }
```

### Tests

```typescript
describe("parseURLToObject", () => {
  it("parses single query parameters correctly", () => {
    const result = parseURLToObject<{
      param_1: string;
      x: string;
      y: string[];
    }>("https://www.test.org/?param_1=val_1&x=7&y=9&y=10");
    expect(result).toEqual({
      param_1: "val_1",
      x: "7",
      y: ["9", "10"],
    });
  });

  it("parses multiple keys with repeated values", () => {
    const result = parseURLToObject<{
      user: string;
      age: string;
      hobbies: string;
      occupation: string[];
    }>(
      "https://example.com/?user=Jonas&age=30&hobbies=gaming&occupation=developer&occupation=designer"
    );
    expect(result).toEqual({
      user: "Jonas",
      age: "30",
      hobbies: "gaming",
      occupation: ["developer", "designer"],
    });
  });

  it("works with a URL object input", () => {
    const url = new URL("https://site.com/?a=1&a=2&b=3");
    const result = parseURLToObject<{ a: string[]; b: string }>(url);
    expect(result).toEqual({
      a: ["1", "2"],
      b: "3",
    });
  });

  it("returns an empty object for URLs with no query params", () => {
    const result = parseURLToObject<{}>("https://example.com/");
    expect(result).toEqual({});
  });

  it("handles keys with single and multiple occurrences", () => {
    const result = parseURLToObject<{ foo: string; bar: string[] }>(
      "https://test.com/?foo=1&bar=2&bar=3"
    );
    expect(result).toEqual({
      foo: "1",
      bar: ["2", "3"],
    });
  });
});
```
