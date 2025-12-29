---
sidebar_position: 7
title: "decodeStringFromBase64"
description: "Detailed documentation for the 'decodeStringFromBase64' function, this function takes a string as input."
tags: ["typescript", "strings"]
version: "1.0.0"
---

# `decodeStringFromBase64` Function

## Introduction

The `decodeStringFromBase64` function decodes a **Base64**-encoded string into its original string representation.

This function supports both **browser** and **Node.js** environments:

- In **browser**, it utilizes `window.atob()` method to decode the string.
- In **Node.js**, it utilizes the `Buffer` class to decode the string from Base64.

## Import

```typescript
import { decodeStringFromBase64 } from "utility_lib";
```

## Function Definition

```typescript
export function decodeStringFromBase64(string: string): string {
  if (string.length === 0) return "";

  if (typeof window !== "undefined" && window.atob) {
    return window.atob(string);
  } else {
    return Buffer.from(string, "base64").toString("utf-8");
  }
}
```

### Arguments

`string: string`: The Base64-encoded string to be decoded.

### Returns

`string`: The decoded string.

### Example

```typescript
decodeStringFromBase64("");
// => ""
decodeStringFromBase64("aGVsbG8gam9uYXM=");
// => "hello jonas"
decodeStringFromBase64("SmF2YVNjcmlwdA==");
// => "JavaScript"
decodeStringFromBase64("MTIzNDU=");
// => "12345"
decodeStringFromBase64("c3BlY2lhbCBjaGFyczogIUAjJCVeJiooKQ==");
// => "special chars: !@#$%^&*()"
```

### Tests

```typescript
describe("decodeStringFromBase64", () => {
  it("should return an empty string when input is empty", () => {
    expect(decodeStringFromBase64("")).toBe("");
  });

  it('should decode "aGVsbG8gam9uYXM=" to "hello jonas"', () => {
    expect(decodeStringFromBase64("aGVsbG8gam9uYXM=")).toBe("hello jonas");
  });

  it('should decode "SmF2YVNjcmlwdA==" to "JavaScript"', () => {
    expect(decodeStringFromBase64("SmF2YVNjcmlwdA==")).toBe("JavaScript");
  });

  it('should decode "MTIzNDU=" to "12345"', () => {
    expect(decodeStringFromBase64("MTIzNDU=")).toBe("12345");
  });

  it('should decode "c3BlY2lhbCBjaGFyczogIUAjJCVeJiooKQ==" to "special chars: !@#$%^&*()"', () => {
    expect(decodeStringFromBase64("c3BlY2lhbCBjaGFyczogIUAjJCVeJiooKQ==")).toBe(
      "special chars: !@#$%^&*()"
    );
  });
});
```
