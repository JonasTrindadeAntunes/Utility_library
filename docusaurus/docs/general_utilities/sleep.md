---
sidebar_position: 6
title: "sleep"
description: "Detailed documentation for the 'sleep' function, this function takes a number as input."
tags: ["typescript", "general_utilities"]
version: "1.0.0"
---

# `sleep` Function

## Introduction

The `sleep` function pauses execution for a given period of time and returns `true` after completion.

## Import

```typescript
import { sleep } from "utility_lib";
```

## Function Definition

```typescript
export function sleep(ms: number): Promise<boolean> {
  return new Promise((resolve) => setTimeout(() => resolve(true), ms));
}
```

### Arguments

`ms: number`: The time to sleep in milliseconds.

### Returns

`boolean`: Returns a promise that resolves with `true` after the given time has passed.

### Example

```typescript
const result = await sleep(1000); // Pauses for 1 second, result will be `true`
```

### Tests

```typescript
describe("sleep function", () => {
  it("should resolve after the specified time", async () => {
    const start = Date.now();
    await sleep(1000);
    const end = Date.now();

    expect(end - start).toBeGreaterThanOrEqual(1000);
  });

  it("should resolve with true after the sleep period", async () => {
    const result = await sleep(500);
    expect(result).toBe(true);
  });

  it("should resolve with true after a small sleep period (e.g., 0ms)", async () => {
    const result = await sleep(0);
    expect(result).toBe(true);
  });

  it("should handle large sleep periods correctly", async () => {
    const start = Date.now();
    await sleep(5000);
    const end = Date.now();
    expect(end - start).toBeGreaterThanOrEqual(5000);
  }, 10000);
});
```
