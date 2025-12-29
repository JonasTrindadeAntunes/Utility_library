---
sidebar_position: 2
title: "snakeCaseToCamelCase"
description: "Detailed documentation for the 'snakeCaseToCamelCase' function, this function takes 1 string as input."
tags: ["typescript", "strings"]
version: "1.0.0"
---

# `snakeCaseToCamelCase` Function

## Introduction

The `snakeCaseToCamelCase` function converts a given snake_case string into camelCase format. It ensures that words separated by underscores are transformed into a single concatenated string, where each word (except the first one) starts with an uppercase letter.

## Import

```typescript
import { snakeCaseToCamelCase } from "utility_lib";
```

## Function Definition

```typescript
export function snakeCaseToCamelCase(string: string): string {
  const removedSnakeCase = string.replace(/_/g, " ");
  const stringToLowerCase = removedSnakeCase.toLocaleLowerCase();
  const capitalizeAllFirstLetter = stringToLowerCase.replace(/\b\w/g, (char) =>
    char.toUpperCase()
  );
  const removeSpaces = capitalizeAllFirstLetter.replace(/ /g, "");
  const firstLetterToLowerCase = removeSpaces.replace(/\w/, (char) =>
    char.toLowerCase()
  );

  return firstLetterToLowerCase;
}
```

### Arguments

`string: string`: The snake_case string to convert.

### Returns

`string`: The converted camelCase string.

### Example

```typescript
snakeCaseToCamelCase("number_of_people");
// => numberOfPeople
snakeCaseToCamelCase("NUMBER_OF_PEOPLE");
// => numberOfPeople
```

### Tests

```typescript
describe("snakeCaseToCamelCase", () => {
  it("should convert snake_case to camelCase", () => {
    expect(snakeCaseToCamelCase("number_of_people")).toBe("numberOfPeople");
  });

  it("should convert snake_case to camelCase", () => {
    expect(snakeCaseToCamelCase("NUMBER_OF_PEOPLE")).toBe("numberOfPeople");
  });

  it("should return an empty string when given an empty string", () => {
    expect(snakeCaseToCamelCase("")).toBe("");
  });
});
```
