---
sidebar_position: 8
title: "encodeStringToBase64"
description: "Detailed documentation for the 'encodeStringToBase64' function, this function takes a string as input."
tags: ["typescript", "strings"]
version: "1.0.0"
---

# `encodeStringToBase64` Function

## Introduction

The `encodeStringToBase64` function is a utility function that converts a given string into its **Base64** representation.

This function supports both **browser** and **Node.js** environments:

- In **browsers**, it utilizes `window.btoa()`.
- In **Node.js**, it falls back to `Buffer` to handle encoding.

## Import

```typescript
import { encodeStringToBase64 } from "utility_lib";
```

## Function Definition

```typescript
export function encodeStringToBase64(string: string): string {
  if (string.length === 0) return "";

  if (typeof window !== "undefined" && window.btoa) {
    return window.btoa(string);
  } else {
    return Buffer.from(string, "utf-8").toString("base64");
  }
}
```

### Arguments

`string: string`: The input string to be encoded.

### Returns

`string`: The Base64 encoded string.

### Example

```typescript
encodeStringToBase64("");
// => ""
encodeStringToBase64("hello jonas");
// => "aGVsbG8gam9uYXM="
encodeStringToBase64("JavaScript");
// => "SmF2YVNjcmlwdA=="
encodeStringToBase64("12345");
// => "MTIzNDU="
encodeStringToBase64("special chars: !@#$%^&*()");
// => "c3BlY2lhbCBjaGFyczogIUAjJCVeJiooKQ=="
```

### Tests

```typescript
describe("encodeStringToBase64", () => {
  it("should return an empty string when input is empty", () => {
    expect(encodeStringToBase64("")).toBe("");
  });

  it('should encode "hello jonas" to Base64', () => {
    expect(encodeStringToBase64("hello jonas")).toBe("aGVsbG8gam9uYXM=");
  });

  it('should encode "JavaScript" to Base64', () => {
    expect(encodeStringToBase64("JavaScript")).toBe("SmF2YVNjcmlwdA==");
  });

  it('should encode "12345" to Base64', () => {
    expect(encodeStringToBase64("12345")).toBe("MTIzNDU=");
  });

  it("should encode special characters correctly", () => {
    expect(encodeStringToBase64("special chars: !@#$%^&*()")).toBe(
      "c3BlY2lhbCBjaGFyczogIUAjJCVeJiooKQ=="
    );
  });
});
```
