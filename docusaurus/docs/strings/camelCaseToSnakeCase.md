---
sidebar_position: 1
title: "camelCaseToSnakeCase"
description: "Detailed documentation for the 'camelCaseToSnakeCase' function, this function takes 1 string and 1 boolean as input."
tags: ["typescript", "strings"]
version: "1.0.0"
---

# `camelCaseToSnakeCase` Function

## Introduction

The `camelCaseToSnakeCase` function converts a given camelCase string into snake_case format. If the `toConst` parameter is set to `true`, the function converts the result into uppercase `SNAKE_CASE_CONST` format. `toConst` Default´s to false.

## Import

```typescript
import { camelCaseToSnakeCase } from "utility_lib";
```

## Function Definition

```typescript
export function camelCaseToSnakeCase(
  string: string,
  toConst: boolean = false
): string {
  if (string.length === 0) return "";

  const formatedString = toConst
    ? string.replace(/[A-Z]/g, (char) => " " + char)
    : string.replace(/[A-Z]/g, (char) => " " + char.toLowerCase());

  console.log(formatedString);

  const snakeCase = toConst
    ? formatedString.replace(/ /g, "_").toUpperCase()
    : formatedString.replace(/ /g, "_");

  return snakeCase;
}
```

### Arguments

`string: string`: The camelCase string to convert.

`toConst: boolean = false`: Whether to convert the result to snake_case or SNAKE_CASE_CONST. Default´s to false.

### Returns

`string`: The converted snake_case or SNAKE_CASE_CONST string.

### Example

```typescript
camelCaseToSnakeCase("numberOfPeople");
// => number_of_people
camelCaseToSnakeCase("numberOfPeople", true);
// => NUMBER_OF_PEOPLE
```

### Tests

```typescript
describe("camelCaseToSnakeCase", () => {
  it("should convert camelCase to snake_case", () => {
    expect(camelCaseToSnakeCase("numberOfPeople")).toBe("number_of_people");
  });

  it("should convert camelCase to SNAKE_CASE when toConst is true", () => {
    expect(camelCaseToSnakeCase("numberOfPeople", true)).toBe(
      "NUMBER_OF_PEOPLE"
    );
  });

  it("should return an empty string when given an empty string", () => {
    expect(camelCaseToSnakeCase("")).toBe("");
  });
});
```
