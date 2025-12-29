---
sidebar_position: 7
title: "retry"
description: "Detailed documentation for the 'retry' function"
tags: ["typescript", "general_utilities"]
version: "1.0.0"
---

# `retry` Function

## Introduction

The `retry` function attempts to execute an asynchronous function and retries it if it fails, up to a specified number of times.

## Extra Documentation

[Retry Function](https://tusharf5.com/posts/type-safe-retry-function-in-typescript/)

## Import

```typescript
import { retry } from "utility_lib";
```

## Function Definition

```typescript
export async function retry<T extends (...args: Parameters<T>) => Promise<any>>(
  fn: T,
  args: Parameters<T>,
  maxRetries: number,
  retryCount: number = 1
): Promise<{ result: Awaited<ReturnType<T>>; attempt: number }> {
  try {
    const result = await fn(...args);
    return { result, attempt: retryCount };
  } catch (error) {
    if (retryCount < maxRetries)
      return retry(fn, args, maxRetries, retryCount + 1);

    throw error;
  }
}
```

### Arguments

`fn: T`: The async function to execute.

`args: Parameters<T>`: The arguments to pass to the function.

`maxRetries: number`: The maximum number of attempts before giving up.

`retryCount: number = 1`: The current retry attempt.

### Returns

`Promise<Awaited<ReturnType<T>>>`: A promise that resolves with the function’s result, or rejects after max retries.

### Example

```typescript
async function callAPI(
  arg1: string,
  arg2: number,
  arg3: { id: string }
): Promise<{ data: Array<string> }> {
  if (Math.random() < 0.99) throw new Error("Fail");
  return {
    data: [
      `Received: ${arg1}`,
      `Just a useless number: ${arg2}`,
      `ID: ${arg3.id}`,
    ],
  };
}

try {
  const { result, attempt } = await retry(
    callAPI,
    [
      "This will call the above function at most 1000 times if it fails continuously.",
      2,
      { id: "Just an ID" },
    ],
    1000
  );
  console.log(`Success on attempt ${attempt}:`, result);
} catch (error) {
  console.log("Error after all retry attempts:", error);
}
```

### Tests

```typescript
import { describe, it, expect, vi } from "vitest";
import { retry } from "../../general_utilities/retry";

// Mock function to simulate async operations
const exampleFunction = vi.fn(async (shouldFail: boolean): Promise<string> => {
  if (shouldFail) {
    throw new Error("Simulated failure");
  }
  return "Success!";
});

describe("retry function", () => {
  it("should return the result on the first try if the function succeeds", async () => {
    exampleFunction.mockClear();
    exampleFunction.mockResolvedValue("Success!"); // Mock resolved value

    const { result } = await retry(exampleFunction, [false], 3);

    expect(result).toBe("Success!");
    expect(exampleFunction).toHaveBeenCalledTimes(1); // Function should be called once
  });

  it("should retry the function until it succeeds within the max retries", async () => {
    exampleFunction.mockClear();
    // Mock the function to fail once and then succeed
    exampleFunction
      .mockRejectedValueOnce(new Error("Simulated failure"))
      .mockResolvedValueOnce("Success!");

    const { result } = await retry(exampleFunction, [true], 3);

    expect(result).toBe("Success!");
    expect(exampleFunction).toHaveBeenCalledTimes(2); // 1 failed attempt + 1 successful attempt
  });

  it("should throw an error if the function fails after max retries", async () => {
    exampleFunction.mockClear();
    exampleFunction.mockRejectedValue(new Error("Simulated failure")); // Always fail

    // The retry function should throw after 3 attempts
    await expect(retry(exampleFunction, [true], 3)).rejects.toThrow(
      "Simulated failure"
    );
    expect(exampleFunction).toHaveBeenCalledTimes(3); // Should attempt 3 times
  });

  it("should respect the maxRetries parameter", async () => {
    exampleFunction.mockClear();
    exampleFunction.mockRejectedValue(new Error("Simulated failure")); // Always fail

    // If maxRetries is 0, it should throw immediately
    await expect(retry(exampleFunction, [true], 0)).rejects.toThrow(
      "Simulated failure"
    );
    expect(exampleFunction).toHaveBeenCalledTimes(1); // Only 1 attempt, since maxRetries is 0
  });

  it("should return the result when the function succeeds after multiple retries", async () => {
    exampleFunction.mockClear();
    exampleFunction
      .mockRejectedValueOnce(new Error("Simulated failure"))
      .mockRejectedValueOnce(new Error("Simulated failure"))
      .mockResolvedValueOnce("Success!");

    const { result } = await retry(exampleFunction, [true], 3);

    expect(result).toBe("Success!");
    expect(exampleFunction).toHaveBeenCalledTimes(3); // 2 failed attempts + 1 successful attempt
  });

  it("should handle functions with no arguments", async () => {
    const noArgFunction = vi.fn(async (): Promise<string> => "Success!");
    const { result } = await retry(noArgFunction, [], 3);

    expect(result).toBe("Success!");
    expect(noArgFunction).toHaveBeenCalledTimes(1); // Function should be called once
  });

  it("should handle functions with multiple arguments", async () => {
    const multiArgFunction = vi.fn(
      async (a: number, b: number): Promise<number> => {
        if (a + b < 10) {
          throw new Error("Sum is too small");
        }
        return a + b;
      }
    );

    const { result } = await retry(multiArgFunction, [5, 6], 3);

    expect(result).toBe(11);
    expect(multiArgFunction).toHaveBeenCalledTimes(1); // Function should succeed on the first try
  });
});
```
