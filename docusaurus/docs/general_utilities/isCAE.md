---
sidebar_position: 8
title: "isCAE"
description: "Detailed documentation for the 'isCae' function, this function takes a string or a number as input."
tags: ["typescript", "general_utilities"]
version: "1.0.0"
---

# `isCAE` Function

## Introduction

The `isCAE` function checks whether a given value is a valid CAE code format (Portuguese Economic Activity Code). A valid CAE code consists of exactly 5 numeric digits.

## Extra Documentation

[INE](https://www.ine.pt/ine_novidades/semin/cae/CAE_REV_3.pdf)

### CAE Configuration

In Portugal, the Código de Atividade Económica (CAE) is a classification code used to identify a company's business activity. This code always consists of exactly five digits. To ensure that input values conform to this format, a regular expression is used for validation.

The function isCAE checks whether a given input (either a string or a number) matches the Portuguese CAE format using the following **regular expression**:

```typescript
/^\d{5}$/;
```

## Import

```typescript
import { isCAE } from "utility_lib";
```

## Function Definition

```typescript
export function isCAE(cae: string | number): boolean {
  const regex = /^\d{5}$/;

  if (typeof cae === "number") return regex.test(cae.toString());

  if (typeof cae === "string") return regex.test(cae);

  return false;
}
```

### Arguments

`cae: string | number`: The CAE code to validate, as a string or number.

### Returns

`boolean`: Returns `true` if the value matches the valid CAE format, otherwise `false`.

### Example

```typescript
isCAE("12345"); // => true
isCAE(67890); //  => true
isCAE("12a45"); // => false
```

### Tests

```typescript
describe("isCae", () => {
  it("returns true for valid 5-digit string", () => {
    expect(isCAE("12345")).toBe(true);
  });

  it("returns true for valid 5-digit number", () => {
    expect(isCAE(67890)).toBe(true);
  });

  it("returns false for string with less than 5 digits", () => {
    expect(isCAE("1234")).toBe(false);
  });

  it("returns false for string with more than 5 digits", () => {
    expect(isCAE("123456")).toBe(false);
  });

  it("returns false for non-numeric string", () => {
    expect(isCAE("abcde")).toBe(false);
  });

  it("returns false for number with less than 5 digits", () => {
    expect(isCAE(123)).toBe(false);
  });

  it("returns false for number with more than 5 digits", () => {
    expect(isCAE(123456)).toBe(false);
  });

  it("returns false for mixed alphanumeric string", () => {
    expect(isCAE("12a45")).toBe(false);
  });
});
```
