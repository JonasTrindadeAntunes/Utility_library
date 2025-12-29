---
sidebar_position: 3
title: "isTIN"
description: "Detailed documentation for the 'isTIN' function, this function takes 2 string as input."
tags: ["typescript", "general_utilities"]
version: "1.0.0"
---

# `isTIN` Function

## Introduction

The `isTIN` function is used to validate Tax Identification Numbers (TIN) based on the country code.

## Extra Documentation

[ISO 3166-1 alpha-2 format for country code](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2)

[EU-TIN](https://taxation-customs.ec.europa.eu/online-services/online-services-and-databases-taxation/taxpayer-identification-number-tin_en)

[Regex - Quantifiers](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Regular_expressions/Quantifiers)

[Regex - Character classes](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Regular_expressions/Character_classes)

[Regex - Test](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/RegExp/test)

### Country TIN Configuration

| Country Code | Country Name   | TIN Length(s) | TIN Regex                                              |
| ------------ | -------------- | ------------- | ------------------------------------------------------ |
| AT           | Austria        | [7, 9]        | N/A                                                    |
| BE           | Belgium        | 11            | N/A                                                    |
| BG           | Bulgaria       | 10            | N/A                                                    |
| CZ           | Czech Republic | [9, 10]       | N/A                                                    |
| DE           | Germany        | 11            | N/A                                                    |
| DK           | Denmark        | 10            | N/A                                                    |
| EE           | Estonia        | 11            | N/A                                                    |
| EL           | Greece         | 9             | N/A                                                    |
| HR           | Croatia        | 11            | N/A                                                    |
| HU           | Hungary        | 10            | N/A                                                    |
| LT           | Lithuania      | 11            | N/A                                                    |
| LU           | Luxembourg     | 13            | N/A                                                    |
| NL           | Netherlands    | 9             | N/A                                                    |
| PL           | Poland         | [10, 11]      | N/A                                                    |
| PT           | Portugal       | 9             | N/A                                                    |
| RO           | Romania        | 13            | N/A                                                    |
| SE           | Sweden         | 10            | N/A                                                    |
| SI           | Slovenia       | 8             | N/A                                                    |
| SK           | Slovakia       | [9, 10]       | N/A                                                    |
| CY           | Cyprus         | 9             | `\d{8}[A-Z]`                                           |
| ES           | Spain          | 9             | `[KLMXYZ]\d{7}[A-Z]\| \d{8}[A-Z]`                      |
| FI           | Finland        | 11            | `\d{6}[+-A]\d{3}[A-Z0-9]`                              |
| FR           | France         | 13            | `[0-3]\d{12}`                                          |
| IE           | Ireland        | [8, 9]        | `\d{7}[A-Z]W?`                                         |
| IT           | Italy          | 16            | `[A-Z]{6}\d{2}[A-Z]\d{2}[A-Z]\d{3}[A-Z]`               |
| LV           | Latvia         | 11            | `(0[1-9]\|[12][0-9]\|3[01])(0[1-9]\|1[0-2])\d{2}\d{5}` |
| MT           | Malta          | [8, 9]        | `\d{7}[MGAPLHBZ]\| \d{9}`                              |

## Import

```typescript
import { isTIN } from "utility_lib";
```

## Function Definition

```typescript
import { countriesTin } from "./isTINConfig.ts";

export function isTIN(tin: string, countryCode: string): boolean {
  const countryTin = countriesTin.get(countryCode.toUpperCase());
  if (!countryTin) return false;

  let cleanedTin = tin;

  // Clean up input, regex removes spaces, dashes, slashes
  if (countryCode !== "FI") cleanedTin = tin.replace(/[\s\-\/]/g, "");

  // Clean up input, regex removes spaces and slashes
  if (countryCode === "FI") cleanedTin = tin.replace(/[\s\/]/g, "");

  const validLengths = Array.isArray(countryTin.length)
    ? countryTin.length
    : [countryTin.length];

  if (!validLengths.includes(cleanedTin.length)) {
    return false;
  }

  if (countryTin.regex && !countryTin.regex.test(cleanedTin)) {
    return false;
  }

  return true;
}
```

```typescript
interface CountryTIN {
  name: string;
  length: number | number[];
  regex?: RegExp;
}

export const countriesTin: Map<string, CountryTIN> = new Map([
  ["AT", { name: "Austria", length: [7, 9] }],
  ["BE", { name: "Belgium", length: 11 }],
  ["BG", { name: "Bulgaria", length: 10 }],
  ["CZ", { name: "Czech Republic", length: [9, 10] }],
  ["DE", { name: "Germany", length: 11 }],
  ["DK", { name: "Denmark", length: 10 }],
  ["EE", { name: "Estonia", length: 11 }],
  ["EL", { name: "Greece", length: 9 }],
  ["HR", { name: "Croatia", length: 11 }],
  ["HU", { name: "Hungary", length: 10 }],
  ["LT", { name: "Lithuania", length: 11 }],
  ["LU", { name: "Luxembourg", length: 13 }],
  ["NL", { name: "Netherlands", length: 9 }],
  ["PL", { name: "Poland", length: [10, 11] }],
  ["PT", { name: "Portugal", length: 9 }],
  ["RO", { name: "Romania", length: 13 }],
  ["SE", { name: "Sweden", length: 10 }],
  ["SI", { name: "Slovenia", length: 8 }],
  ["SK", { name: "Slovakia", length: [9, 10] }],
  ["CY", { name: "Cyprus", length: 9, regex: /\d{8}[A-Z]/ }],
  ["ES", { name: "Spain", length: 9, regex: /[KLMXYZ]\d{7}[A-Z]|\d{8}[A-Z]/ }],
  ["FI", { name: "Finland", length: 11, regex: /\d{6}[+-A]\d{3}[A-Z0-9]/ }],
  ["FR", { name: "France", length: 13, regex: /[0-3]\d{12}/ }],
  ["IE", { name: "Ireland", length: [8, 9], regex: /\d{7}[A-Z]W?/ }],
  [
    "IT",
    {
      name: "Italy",
      length: 16,
      regex: /[A-Z]{6}\d{2}[A-Z]\d{2}[A-Z]\d{3}[A-Z]/,
    },
  ],
  [
    "LV",
    {
      name: "Latvia",
      length: 11,
      regex: /(0[1-9]|[12][0-9]|3[01])(0[1-9]|1[0-2])\d{2}\d{5}/,
    },
  ],
  ["MT", { name: "Malta", length: [8, 9], regex: /(\d{7}[MGAPLHBZ]|\d{9})/ }],
]);
```

### Arguments

`tin: string`: The TIN to be validated.

`countryCode: string`: The country code (ISO 3166-1 alpha-2 format, e.g: 'PT' referes to Portugal) used to validate the TIN.

### Returns

`boolean`: Returns `true` if the TIN is valid for the given country, otherwise `false`.

### Example

```typescript
// Portugal
isTIN("257210946", "PT"); // => true

// Cyprus
isTIN("12345678A", "CY"); // => true
isTIN("87654321B", "CY"); // => true
isTIN("12341234K", "CY"); // => true

isTIN("123412349K", "CY"); // => false – too long (9 digits + 1 letter)
isTIN("123412349", "CY"); // => false – missing ending letter
isTIN("12345678a", "CY"); // => false – ends with lowercase letter

// Spain
isTIN("K1234567A", "ES"); // => true
isTIN("12345678B", "ES"); // => true
isTIN("X7654321Z", "ES"); // => true

isTIN("A1234567B", "ES"); // => false – starts with A, not in [KLMXYZ]
isTIN("1234567B", "ES"); // => false – only 7 digits before the letter
isTIN("Z12345678", "ES"); // => false – 8 digits after Z, no letter at the end

//Filand
isTIN("131052-308T", "FI"); // => true
isTIN("010101+123A", "FI"); // => true
isTIN("120498A9999", "FI"); // => true

isTIN("131052-308", "FI"); // => false – missing final letter/number
isTIN("131052#308T", "FI"); // => false – invalid separator (# not allowed)
isTIN("131052-308t", "FI"); // => false – lowercase letter at end (should be uppercase)

//France
isTIN("0237242741721", "FR"); // => true
isTIN("1625720805023", "FR"); // => true
isTIN("2332164652712", "FR"); // => true

isTIN("4123456789012", "FR"); // => false – starts with 4 (invalid)
isTIN("012345678901", "FR"); // => false – only 12 digits
isTIN("01234567890123", "FR"); // => false – 14 digits (too long)

//Ireland
isTIN("1234567A", "IE"); // => true
isTIN("7654321BW", "IE"); // => true
isTIN("9876543Z", "IE"); // => true

isTIN("123456A", "IE"); // => false – only 6 digits
isTIN("12345678AW", "IE"); // => false – 8 digits, too long
isTIN("1234567a", "IE"); // => false – lowercase letter

//Italy
isTIN("MRTMTT91D08F205J", "IT"); // => true
isTIN("VRDLGI99C11F205Z", "IT"); // => true
isTIN("BNCLNZ72E45A123Y", "IT"); // => true

isTIN("RSSMRA85M01H501", "IT"); // => false – only 15 characters
isTIN("rssmra85m01h501u", "IT"); // => false – lowercase letters
isTIN("ABCDE185M01H501U", "IT"); // => false – only 5 letters at start

//Latvia
isTIN("01019912345", "LV"); // => true
isTIN("23071267890", "LV"); // => true
isTIN("31050554321", "LV"); // => true

isTIN("32129912345", "LV"); // => false – invalid day (32nd day)
isTIN("0101991234", "LV"); // => false – too short (missing 5 digits)
isTIN("31141367889", "LV"); // => false – invalid month (14 is not a valid month)

//Malta
isTIN("897525909", "MT"); // => true
isTIN("0169164P", "MT"); // => true
isTIN("5213150M", "MT"); // => true

isTIN("1234567X", "MT"); // false – invalid letter (X is not in the allowed set)
isTIN("12345678", "MT"); // false – 8 digits, but doesn't follow the format (no letter)
isTIN("1234567890", "MT"); // false – too long (10 digits, should be 9)
```

### Tests

```typescript
describe("TIN validation tests", () => {
  // Portugal
  it("should return true for valid PT TIN", () => {
    expect(isTIN("257210946", "PT")).toBe(true);
  });

  // Cyprus
  it("should return true for valid CY TIN", () => {
    expect(isTIN("12345678A", "CY")).toBe(true);
    expect(isTIN("87654321B", "CY")).toBe(true);
    expect(isTIN("12341234K", "CY")).toBe(true);
  });

  it("should return false for invalid CY TIN", () => {
    expect(isTIN("123412349K", "CY")).toBe(false); // too long (9 digits + 1 letter)
    expect(isTIN("123412349", "CY")).toBe(false); // missing ending letter
    expect(isTIN("12345678a", "CY")).toBe(false); // ends with lowercase letter
  });

  // Spain
  it("should return true for valid ES TIN", () => {
    expect(isTIN("K1234567A", "ES")).toBe(true);
    expect(isTIN("12345678B", "ES")).toBe(true);
    expect(isTIN("X7654321Z", "ES")).toBe(true);
  });

  it("should return false for invalid ES TIN", () => {
    expect(isTIN("A1234567B", "ES")).toBe(false); // starts with A, not in [KLMXYZ]
    expect(isTIN("1234567B", "ES")).toBe(false); // only 7 digits before the letter
    expect(isTIN("Z12345678", "ES")).toBe(false); // 8 digits after Z, no letter at the end
  });

  // Finland
  it("should return true for valid FI TIN", () => {
    expect(isTIN("131052-308T", "FI")).toBe(true);
    expect(isTIN("010101+123A", "FI")).toBe(true);
    expect(isTIN("120498A9999", "FI")).toBe(true);
  });

  it("should return false for invalid FI TIN", () => {
    expect(isTIN("131052-308", "FI")).toBe(false); // missing final letter/number
    expect(isTIN("131052#308T", "FI")).toBe(false); // invalid separator (# not allowed)
    expect(isTIN("131052-308t", "FI")).toBe(false); // lowercase letter at end (should be uppercase)
  });

  // France
  it("should return true for valid FR TIN", () => {
    expect(isTIN("0237242741721", "FR")).toBe(true);
    expect(isTIN("1625720805023", "FR")).toBe(true);
    expect(isTIN("2332164652712", "FR")).toBe(true);
  });

  it("should return false for invalid FR TIN", () => {
    expect(isTIN("4123456789012", "FR")).toBe(false); // starts with 4 (invalid)
    expect(isTIN("012345678901", "FR")).toBe(false); // only 12 digits
    expect(isTIN("01234567890123", "FR")).toBe(false); // 14 digits (too long)
  });

  // Ireland
  it("should return true for valid IE TIN", () => {
    expect(isTIN("1234567A", "IE")).toBe(true);
    expect(isTIN("7654321BW", "IE")).toBe(true);
    expect(isTIN("9876543Z", "IE")).toBe(true);
  });

  it("should return false for invalid IE TIN", () => {
    expect(isTIN("123456A", "IE")).toBe(false); // only 6 digits
    expect(isTIN("12345678AW", "IE")).toBe(false); // 8 digits, too long
    expect(isTIN("1234567a", "IE")).toBe(false); // lowercase letter
  });

  // Italy
  it("should return true for valid IT TIN", () => {
    expect(isTIN("MRTMTT91D08F205J", "IT")).toBe(true);
    expect(isTIN("VRDLGI99C11F205Z", "IT")).toBe(true);
    expect(isTIN("BNCLNZ72E45A123Y", "IT")).toBe(true);
  });

  it("should return false for invalid IT TIN", () => {
    expect(isTIN("RSSMRA85M01H501", "IT")).toBe(false); // only 15 characters
    expect(isTIN("rssmra85m01h501u", "IT")).toBe(false); // lowercase letters
    expect(isTIN("ABCDE185M01H501U", "IT")).toBe(false); // only 5 letters at start
  });

  // Latvia
  it("should return true for valid LV TIN", () => {
    expect(isTIN("01019912345", "LV")).toBe(true);
    expect(isTIN("23071267890", "LV")).toBe(true);
    expect(isTIN("31050554321", "LV")).toBe(true);
  });

  it("should return false for invalid LV TIN", () => {
    expect(isTIN("32129912345", "LV")).toBe(false); // invalid day (32nd day)
    expect(isTIN("0101991234", "LV")).toBe(false); // too short (missing 5 digits)
    expect(isTIN("3105136789", "LV")).toBe(false); // invalid month (14 is not a valid month)
  });

  // Malta
  it("should return true for valid MT TIN", () => {
    expect(isTIN("897525909", "MT")).toBe(true);
    expect(isTIN("0169164P", "MT")).toBe(true);
    expect(isTIN("5213150M", "MT")).toBe(true);
  });

  it("should return false for invalid MT TIN", () => {
    expect(isTIN("1234567X", "MT")).toBe(false); // invalid letter (X is not in the allowed set)
    expect(isTIN("12345678", "MT")).toBe(false); // 8 digits, but doesnt follow the format (no letter)
    expect(isTIN("1234567890", "MT")).toBe(false); // too long (10 digits, should be 9)
  });
});
```
