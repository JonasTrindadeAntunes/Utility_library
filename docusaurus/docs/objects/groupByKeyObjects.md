---
sidebar_position: 11
title: "groupByKeyObjects"
description: "Detailed documentation for the 'groupByKeyObjects' function, this function takes an object and a key as input."
tags: ["typescript", "objects"]
version: "1.0.0"
---

# `groupByKeyObjects` Function

## Introduction

The `groupByKeyObjects` function is designed to group an array of objects based on a specified key. It iterates over the provided objects, extracts the value associated with the given key, and groups the objects into an object where each key represents a unique value from the specified key, and the corresponding value is an array of objects that share the same key value.

## Import

```typescript
import { groupByKeyObjects } from "utility_lib";
```

## Function Definition

```typescript
export function groupByKeyObjects<T extends object, K extends keyof T>(
  objects: T[],
  key: K
): T {
  if (!isValidObject(objects)) return {} as T;

  const result: { [key: string]: object[] } = {};

  for (const obj of objects) {
    const descriptor = Object.getOwnPropertyDescriptor(obj, key);
    if (descriptor !== undefined) {
      const keyValue = descriptor.value;

      if (!result[keyValue]) {
        result[keyValue] = [];
        result[keyValue].push(obj);
      } else result[keyValue].push(obj);
    }
  }

  return result as T;
}
```

### Arguments

`obj: T[]`: The array of objects to be grouped.

`key: k`: The key used to group the objects by.

### Returns

`T`: Returns an object where the keys are the unique values of the specified key, and the values are arrays of objects that have the corresponding key value.

### Example

```typescript
const obj1 = [
  { name: "Jonas", age: 29, occupation: "Developer" },
  { name: "Jonas", age: 29, occupation: "Designer" },
  { name: "Jonas", age: 29, occupation: "Developer" },
  { name: "Jonas", age: 29, occupation: "Designer" },
  { name: "Jonas", age: 29, occupation: "Developer" },
  { name: "Jonas1", age: 29, occupation: "Designer" },
  { name: "Jonas2", age: 29, occupation: "Developer" },
  { name: "Jonas3", age: 30, occupation: "Designer" },
  { name: "Jonas4", age: 30, occupation: "Developer" },
  { name: "Joao", age: 30, occupation: "Designer" },
  { name: "Joao", age: 30, occupation: "Developer" },
  { name: "Joao", age: 30, occupation: "Designer" },
  { name: "Joao", age: 30, occupation: "Developer" },
  { name: "Joao1", age: 30, occupation: "Developer" },
  { name: "Joao2", age: 30, occupation: "Designer" },
  { name: "Joao3", age: 30, occupation: "Developer" },
  { name: "Joao4", age: 30, occupation: "Designer" },
];

groupByKeyObjects(obj1, "occupation");

// Output:
// {
//   Developer: [
//     { name: 'Jonas', age: 29, occupation: 'Developer' },
//     { name: 'Jonas1', age: 29, occupation: 'Developer' },
//     { name: 'Jonas3', age: 30, occupation: 'Developer' },
//     { name: 'Joao1', age: 30, occupation: 'Developer' },
//     { name: 'Joao3', age: 30, occupation: 'Developer' }
//   ],
//   Designer: [
//     { name: 'Jonas2', age: 30, occupation: 'Designer' },
//     { name: 'Joao', age: 30, occupation: 'Designer' },
//     { name: 'Joao2', age: 30, occupation: 'Designer' },
//     { name: 'Joao4', age: 30, occupation: 'Designer' }
//   ]
// }
```

### Tests

```typescript
describe("groupByKeyObjects", () => {
  const obj1 = [
    { name: "Jonas", age: 29, occupation: "Developer" },
    { name: "Jonas", age: 29, occupation: "Designer" },
    { name: "Jonas", age: 29, occupation: "Developer" },
    { name: "Jonas", age: 29, occupation: "Designer" },
    { name: "Jonas", age: 29, occupation: "Developer" },
    { name: "Jonas1", age: 29, occupation: "Designer" },
    { name: "Jonas2", age: 29, occupation: "Developer" },
    { name: "Jonas3", age: 30, occupation: "Designer" },
    { name: "Jonas4", age: 30, occupation: "Developer" },
    { name: "Joao", age: 30, occupation: "Designer" },
    { name: "Joao", age: 30, occupation: "Developer" },
    { name: "Joao", age: 30, occupation: "Designer" },
    { name: "Joao", age: 30, occupation: "Developer" },
    { name: "Joao1", age: 30, occupation: "Developer" },
    { name: "Joao2", age: 30, occupation: "Designer" },
    { name: "Joao3", age: 30, occupation: "Developer" },
    { name: "Joao4", age: 30, occupation: "Designer" },
  ];

  it("should group objects by occupation", () => {
    const result = groupByKeyObjects(obj1, "occupation");

    expect(result).toHaveProperty("Developer");
    expect(result).toHaveProperty("Designer");

    expect(result["Developer"]).toEqual([
      { name: "Jonas", age: 29, occupation: "Developer" },
      { name: "Jonas", age: 29, occupation: "Developer" },
      { name: "Jonas", age: 29, occupation: "Developer" },
      { name: "Jonas2", age: 29, occupation: "Developer" },
      { name: "Jonas4", age: 30, occupation: "Developer" },
      { name: "Joao", age: 30, occupation: "Developer" },
      { name: "Joao", age: 30, occupation: "Developer" },
      { name: "Joao1", age: 30, occupation: "Developer" },
      { name: "Joao3", age: 30, occupation: "Developer" },
    ]);

    expect(result["Designer"]).toEqual([
      { name: "Jonas", age: 29, occupation: "Designer" },
      { name: "Jonas", age: 29, occupation: "Designer" },
      { name: "Jonas1", age: 29, occupation: "Designer" },
      { name: "Jonas3", age: 30, occupation: "Designer" },
      { name: "Joao", age: 30, occupation: "Designer" },
      { name: "Joao", age: 30, occupation: "Designer" },
      { name: "Joao2", age: 30, occupation: "Designer" },
      { name: "Joao4", age: 30, occupation: "Designer" },
    ]);
  });

  it("should return an empty object when no objects are passed", () => {
    const result = groupByKeyObjects([], "occupation");
    expect(result).toEqual({});
  });

  it("should return an empty object when objects do not contain the specified key", () => {
    const objWithoutKey = [
      { name: "Jonas", age: 29 },
      { name: "Joao", age: 30 },
    ];
    const result = groupByKeyObjects(objWithoutKey, "occupation" as "name");
    expect(result).toEqual({});
  });
});
```
