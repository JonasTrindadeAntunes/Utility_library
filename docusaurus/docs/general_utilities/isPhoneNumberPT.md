---
sidebar_position: 2
title: "isPhoneNumberPT"
description: "Detailed documentation for the 'isPhoneNumberPT' function, this function takes 1 String as input."
tags: ["typescript", "general_utilities"]
version: "1.0.0"
---

# `isPhoneNumberPT` Function

## Introduction

The `isPhoneNumberPT` function validate Portuguese phone numbers. It accepts a string input representing a phone number and returns a boolean indicating whether the phone number is valid according to the official Portuguese phone number format.

### Modular Configuration

- **Centralized Management**: Region and mobile prefixes are stored in a dedicated `isPhoneNumberConfig.ts` file. This centralization allows for easy maintenance and updates, enabling modifications to prefixes without affecting the core validation logic.

### Reusability

- **Consistency and Avoid Redundancy**: The `isPhoneNumberConfig.ts` file can be reused across the application for phone number validation, promoting consistency and reducing redundancy. This improves both code readability and maintainability.

### Scalability

- **Future-proof**: As the application evolves, new prefixes for regions or services can be added to the configuration file without altering the main validation function. This scalable approach ensures that the system can grow and adapt to changing requirements with minimal effort.

## Extra Documentation

[ANACOM](https://www.anacom.pt/pnn/pnnNiveis.do?channel=&jscript=on&languageId=0&ssl=false&dataInicioDia=dd&dataInicioMes=mm&dataInicioAno=yyyy&dataFimDia=dd&dataFimMes=mm&dataFimAno=yyyy&assunto=Introduzir+qualquer+c%F3digo%2C+designa%E7%E3o+de+servi%E7o+ou+entidade&estado=&niveisSelected=14&niveisSelected=15&indicativo=0&localidade=0&niveisSelected=16&niveisSelected=182118&niveisSelected=17&niveisSelected=18&niveisSelected=19&niveisSelected=20)

### Portugues Phone Number Validation Steps

The function checks the following conditions to validate a Portuguese phone number:

1. **Presence of only numeric characters**  
   The function ensures that the phone number contains only numeric characters, ignoring any spaces and dashes.

2. **Correct country code**  
   It checks whether the phone number starts with the correct country code:

   - `+351`
   - `00351`

3. **Correct length of 9 digits**  
   The function verifies that after the country code, the phone number has exactly 9 digits.

4. **Valid mobile or regional prefix**  
   It ensures that the number belongs to a valid mobile or regional prefix based on the following lists:

   - **Mobile prefixes**: `91`, `92`, `93`, `96`
   - **Regional prefixes**:
     - `21`, `22`, `30`,`231`, `232`, `233`, `234`, `235`, `236`, `238`, `239`, `241`, `242`, `243`, `244`, `245`, `249`, `251`, `252`, `253`, `254`, `255`, `256`, `258`, `259`, `261`, `262`, `263`, `265`, `266`, `268`, `269`, `271`, `272`, `273`, `274`, `275`, `276`, `277`, `278`, `279`, `281`, `282`, `283`, `284`, `285`, `286`, `289`, `291`, `292`, `295`, `296`

## Import

```typescript
import { isPhoneNumberPT } from "utility_lib";
```

## Function Definition

```typescript
export function isPhoneNumberPT(stringPhoneNumber: string): boolean {
  if (stringPhoneNumber.length === 0 || stringPhoneNumber.match(/[A-Z]|[a-z]/))
    return false;

  let strPhone = stringPhoneNumber.replace(/ +|-/g, "");

  // Handle (+351) on +351 912 345 678
  if (strPhone.startsWith("+351")) strPhone = strPhone.slice(4);

  // Handle (00351) 00351 915 678 234
  if (strPhone.startsWith("00351")) strPhone = strPhone.slice(5);

  // Handle PT length number === 9 (Example : PT number === 915 678 234)
  if (strPhone.length !== 9) return false;

  // Handle indicatives mobile or region (91)5 678 234 or (22) 642 53 83
  const twoDigitsIndicative = strPhone.slice(0, 2);

  // Handle indicatives region 351 (252) 64 53 83
  const threeDigitsIndicative = strPhone.slice(0, 3);

  // Check if the phone number matches any region or mobile prefix
  if (
    regionPrefixesPT.has(twoDigitsIndicative) ||
    mobilePrefixesPT.has(twoDigitsIndicative)
  )
    return true;

  if (regionPrefixesPT.has(threeDigitsIndicative)) return true;

  return false;
}
```

### Arguments

`stringPhoneNumber: string`: The phone number string to validate.

### Returns

`boolean`: Returns `true` if the phone number is valid, otherwise `false`.

### Example

```typescript
// Portugal
// Valid mobile phone numbers
isPhoneNumberPT("+351 912 345 678"); //   => True
isPhoneNumberPT("00351 915 678 234"); //  => True
isPhoneNumberPT("+351 922 345 678"); //   => True
isPhoneNumberPT("00351 932 876 543"); //  => True
isPhoneNumberPT("+351 968 234 567"); //   => True
isPhoneNumberPT("00351 967 654 321"); //  => True
isPhoneNumberPT("+351 923 111 222"); //   => True
isPhoneNumberPT("00351 931 999 888"); //  => True
isPhoneNumberPT("+351 926 555 444"); //   => True
isPhoneNumberPT("00351 961 777 666"); //  => True
isPhoneNumberPT("00351-93-1234-567"); //  => True
isPhoneNumberPT("+351 91-2345-678"); //   => True

// Invalid mobile phone numbers
isPhoneNumberPT("00351 96 34567"); // =>    False: only 8 digits
isPhoneNumberPT("+351 9123456789"); // =>   False: 10 digits instead of 9
isPhoneNumberPT("+351 961 777 66a"); // =>  False: contains a letter

// Valid landline phone numbers
isPhoneNumberPT("+351 252 64 53 83"); // => True
isPhoneNumberPT("+351 284 64 53 83"); // => True
isPhoneNumberPT("+351 251 64 53 83"); // => True
isPhoneNumberPT("+351 22 642 53 83"); // => True

// Invalid landline phone numbers
isPhoneNumberPT("+351 250 123 456"); // => False (non-existent prefix)
isPhoneNumberPT("+351 260 987 654"); // => False (non-existent prefix)
isPhoneNumberPT("+351 297 654 321"); // => False (non-existent prefix)
isPhoneNumberPT("+351 310 111 222"); // => False (non-existent prefix)
```

### Tests

```typescript
describe("isPhoneNumberPT", () => {
  // Valid mobile phone numbers
  it("should return true for valid Portuguese mobile number +351 912 345 678", () => {
    expect(isPhoneNumberPT("+351 912 345 678")).toBe(true);
  });

  it("should return true for valid Portuguese mobile number 00351 915 678 234", () => {
    expect(isPhoneNumberPT("00351 915 678 234")).toBe(true);
  });

  it("should return true for valid Portuguese mobile number +351 922 345 678", () => {
    expect(isPhoneNumberPT("+351 922 345 678")).toBe(true);
  });

  it("should return true for valid Portuguese mobile number 00351 932 876 543", () => {
    expect(isPhoneNumberPT("00351 932 876 543")).toBe(true);
  });

  it("should return true for valid Portuguese mobile number +351 968 234 567", () => {
    expect(isPhoneNumberPT("+351 968 234 567")).toBe(true);
  });

  it("should return true for valid Portuguese mobile number 00351 967 654 321", () => {
    expect(isPhoneNumberPT("00351 967 654 321")).toBe(true);
  });

  it("should return true for valid Portuguese mobile number +351 923 111 222", () => {
    expect(isPhoneNumberPT("+351 923 111 222")).toBe(true);
  });

  it("should return true for valid Portuguese mobile number 00351 931 999 888", () => {
    expect(isPhoneNumberPT("00351 931 999 888")).toBe(true);
  });

  it("should return true for valid Portuguese mobile number +351 926 555 444", () => {
    expect(isPhoneNumberPT("+351 926 555 444")).toBe(true);
  });

  it("should return true for valid Portuguese mobile number 00351 961 777 666", () => {
    expect(isPhoneNumberPT("00351 961 777 666")).toBe(true);
  });

  it("should return true for valid Portuguese mobile number 00351-93-1234-567", () => {
    expect(isPhoneNumberPT("00351-93-1234-567")).toBe(true);
  });

  it("should return true for valid Portuguese mobile number +351 91-2345-678", () => {
    expect(isPhoneNumberPT("+351 91-2345-678")).toBe(true);
  });

  // Invalid mobile phone numbers
  it("should return false for invalid Portuguese mobile number 00351 96 34567 (only 8 digits)", () => {
    expect(isPhoneNumberPT("00351 96 34567")).toBe(false);
  });

  it("should return false for invalid Portuguese mobile number +351 9123456789 (10 digits instead of 9)", () => {
    expect(isPhoneNumberPT("+351 9123456789")).toBe(false);
  });

  it("should return false for invalid Portuguese mobile number +351 961 777 66a (contains a letter)", () => {
    expect(isPhoneNumberPT("+351 961 777 66a")).toBe(false);
  });

  // Valid landline phone numbers
  it("should return true for valid Portuguese landline number +351 252 64 53 83", () => {
    expect(isPhoneNumberPT("+351 252 64 53 83")).toBe(true);
  });

  it("should return true for valid Portuguese landline number +351 284 64 53 83", () => {
    expect(isPhoneNumberPT("+351 284 64 53 83")).toBe(true);
  });

  it("should return true for valid Portuguese landline number +351 251 64 53 83", () => {
    expect(isPhoneNumberPT("+351 251 64 53 83")).toBe(true);
  });

  it("should return true for valid Portuguese landline number +351 22 642 53 83", () => {
    expect(isPhoneNumberPT("+351 22 642 53 83")).toBe(true);
  });

  // Invalid landline phone numbers
  it("should return false for invalid Portuguese landline number +351 250 123 456 (non-existent prefix)", () => {
    expect(isPhoneNumberPT("+351 250 123 456")).toBe(false);
  });

  it("should return false for invalid Portuguese landline number +351 260 987 654 (non-existent prefix)", () => {
    expect(isPhoneNumberPT("+351 260 987 654")).toBe(false);
  });

  it("should return false for invalid Portuguese landline number +351 297 654 321 (non-existent prefix)", () => {
    expect(isPhoneNumberPT("+351 297 654 321")).toBe(false);
  });

  it("should return false for invalid Portuguese landline number +351 310 111 222 (non-existent prefix)", () => {
    expect(isPhoneNumberPT("+351 310 111 222")).toBe(false);
  });
});
```
