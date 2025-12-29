---
sidebar_position: 5
title: "isValidEmail"
description: "Detailed documentation for the 'isValidEmail' function, this function takes a string as input."
tags: ["typescript", "general_utilities"]
version: "1.0.0"
---

# `isValidEmail` Function

## Introduction

The `isValidEmail` function validates whether the input string is a valid email address.

## Extra Documentation

[Github](https://github.com/angular/angular.js/blob/65f800e19ec669ab7d5abbd2f6b82bf60110651a/src/ng/directive/input.js)

## Import

```typescript
import { isValidEmail } from "utility_lib";
```

## Function Definition

```typescript
export function isValidEmail(email: string): boolean {
  const regex =
    /^(?=.{1,254}$)(?=.{1,64}@)[-!#$%&'*+/0-9=?A-Z^_`a-z{|}~]+(\.[-!#$%&'*+/0-9=?A-Z^_`a-z{|}~]+)*@[A-Za-z0-9]([A-Za-z0-9-]{0,61}[A-Za-z0-9])?(\.[A-Za-z0-9]([A-Za-z0-9-]{0,61}[A-Za-z0-9])?)*$/;
  return regex.test(email);
}
```

### Arguments

`email: string`: The email address to validate.

### Returns

`boolean`: Returns `true` if the email is valid, otherwise `false`.

### Example

```typescript
isValidEmail("test@example.com"); // => true
isValidEmail("invalid-email"); // => false
```

### Tests

```typescript
describe("isValidEmail", () => {
  it("should return true for valid email addresses", () => {
    expect(isValidEmail("test@example.com")).toBe(true);
    expect(isValidEmail("user.name+tag+sorting@example.com")).toBe(true);
    expect(isValidEmail("user_name@example.co.uk")).toBe(true);
    expect(isValidEmail("user-name@sub.domain.com")).toBe(true);
    expect(isValidEmail("x@y.io")).toBe(true);
  });

  it("should return false for invalid email addresses", () => {
    expect(isValidEmail("plainaddress")).toBe(false);
    expect(isValidEmail("@missing-local.org")).toBe(false);
    expect(isValidEmail("username@.com")).toBe(false);
    expect(isValidEmail("username@.com.")).toBe(false);
    expect(isValidEmail("username@-example.com")).toBe(false);
    expect(isValidEmail("username@example..com")).toBe(false);
    expect(isValidEmail("a".repeat(65) + "@example.com")).toBe(false); // local part too long
    expect(isValidEmail("test@" + "a".repeat(250) + ".com")).toBe(false); // domain too long
  });

  it("should handle edge cases", () => {
    expect(isValidEmail("")).toBe(false);
    expect(isValidEmail(" ")).toBe(false);
  });
});
```
