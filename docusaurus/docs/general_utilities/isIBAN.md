---
sidebar_position: 1
title: "isIBAN"
description: "Detailed documentation for the 'isIBAN' function, this function takes 1 string as input."
tags: ["typescript", "general_utilities"]
version: "1.0.0"
---

# `isIBAN` Function

## Introduction

The `isIBAN` function is used to validate International Bank Account Numbers (IBANs). It checks whether a given IBAN string conforms to the correct structure and rules based on the country-specific IBAN format. The function follows the official IBAN validation algorithm, ensuring that the IBAN is both structurally correct and has valid check digits.

## Extra Documentation

[Bank of Portugal](https://www.bportugal.pt/page/iban)

[IBAN-EU-Structure](https://www.iban.com/structure)

### IBAN Validation Algorithm

1. **Check IBAN Length**

   - Verify that the total IBAN length matches the expected length for the given country.
   - If the length is incorrect, the IBAN is invalid.

2. **Rearrange Characters**

   - Move the first four characters (country code + check digits) to the end of the string.

3. **Replace Letters with Numbers**

   - Convert each letter in the IBAN to a two-digit number using the mapping:
     - A = 10, B = 11, ..., Z = 35.
   - This expands the string into a numeric format.

4. **Convert to Integer and Compute Modulo**

   - Interpret the transformed string as a decimal integer.
   - Compute the remainder when dividing by `97`.

5. **Final Validation**
   - If the remainder is `1`, the IBAN passes the check-digit test and is considered valid.
   - Otherwise, the IBAN is invalid.

## Import

```typescript
import { isIBAN } from "utility_lib";
```

## Function Definition

```typescript
export function isIBAN(stringIban: string): boolean {
  if (stringIban.length === 0) return false;

  const countryCode = stringIban.slice(0, 2);

  if (!euCountryIbanLengths.has(countryCode)) return false;
  if (!(euCountryIbanLengths.get(countryCode) === stringIban.length))
    return false;

  const ibanFirstFourChar = stringIban.slice(0, 4);
  const removeFirstFourChar = stringIban.slice(4, stringIban.length);
  const shiftIbanFirstFourChar = removeFirstFourChar.concat(ibanFirstFourChar);

  const formatedIban = shiftIbanFirstFourChar.replace(/[A-Z]/g, (char) => {
    const value = ibanLetterToValue.get(char);

    if (value !== undefined) return value;
    else return "-";
  });

  if (formatedIban.includes("-")) return false;

  const parsedBigInt = BigInt(formatedIban);
  const remainder = parsedBigInt % BigInt(97);

  if (!(remainder === BigInt(1))) return false;

  return true;
}
```

### Arguments

`stringIban: string`: The IBAN string to validate.

### Returns

`boolean`: Returns `true` if the IBAN is valid, otherwise `false`.

### Example

```typescript
isIBAN("DE44500105175407324931");
// => true (Valid Germany IBAN)
isIBAN("DE99123456781234567890");
// => false (Incorrect Check Digits)

isIBAN("FR7630006000011234567890189");
// => true (Valid France IBAN)
isIBAN("FR12345678901234567890");
// => false (Invalid Length)

isIBAN("BE71096123456769");
// => true (Valid Belgium IBAN)
isIBAN("BE12345678901234567890");
// => false (Invalid Length)

isIBAN("AT611904300234573201");
// => true (Valid Austria IBAN)
isIBAN("AT99999999999999999999");
// => false (Invalid Length)

isIBAN("DK5000400440116243");
// => true (Valid Denmark IBAN)
isIBAN("DK5000400440116244");
// => false (Incorrect Check Digits)

isIBAN("IE29AIBK93115212345678");
// => true (Valid Ireland IBAN)
isIBAN("IE00AIBK93115212345678");
// => false (Incorrect Check Digits)

isIBAN("PT50000201231234567890154");
// => true (Valid Portugal IBAN)
isIBAN("PT12345678901234567890123");
// => false (Incorrect Check Digits)
```

### Tests

```typescript
describe("isIBAN function", () => {
  it("should return true for valid Germany IBAN", () => {
    expect(isIBAN("DE44500105175407324931")).toBe(true);
  });

  it("should return false for incorrect check digits in Germany IBAN", () => {
    expect(isIBAN("DE99123456781234567890")).toBe(false);
  });

  it("should return true for valid France IBAN", () => {
    expect(isIBAN("FR7630006000011234567890189")).toBe(true);
  });

  it("should return false for invalid length France IBAN", () => {
    expect(isIBAN("FR12345678901234567890")).toBe(false);
  });

  it("should return true for valid Belgium IBAN", () => {
    expect(isIBAN("BE71096123456769")).toBe(true);
  });

  it("should return false for invalid length Belgium IBAN", () => {
    expect(isIBAN("BE12345678901234567890")).toBe(false);
  });

  it("should return true for valid Austria IBAN", () => {
    expect(isIBAN("AT611904300234573201")).toBe(true);
  });

  it("should return false for invalid length Austria IBAN", () => {
    expect(isIBAN("AT99999999999999999999")).toBe(false);
  });

  it("should return true for valid Denmark IBAN", () => {
    expect(isIBAN("DK5000400440116243")).toBe(true);
  });

  it("should return false for incorrect check digits in Denmark IBAN", () => {
    expect(isIBAN("DK5000400440116244")).toBe(false);
  });

  it("should return true for valid Ireland IBAN", () => {
    expect(isIBAN("IE29AIBK93115212345678")).toBe(true);
  });

  it("should return false for incorrect check digits in Ireland IBAN", () => {
    expect(isIBAN("IE00AIBK93115212345678")).toBe(false);
  });

  it("should return true for valid Portugal IBAN", () => {
    expect(isIBAN("PT50000201231234567890154")).toBe(true);
  });

  it("should return false for incorrect check digits in Portugal IBAN", () => {
    expect(isIBAN("PT12345678901234567890123")).toBe(false);
  });
});
```

### User Interface

![React](./isIbanUI.png)

### Benchmark

![Benchmark](./isIbanBenchmark.png)
