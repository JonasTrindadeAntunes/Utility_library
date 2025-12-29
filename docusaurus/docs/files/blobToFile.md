---
sidebar_position: 1
title: "blobToFile"
description: "Detailed documentation for the 'blobToFile' function, this function takes a blob and a string as input."
tags: ["typescript", "files"]
version: "1.0.0"
---

# `blobToFile` Function

## Introduction

The `blobToFile` function converts a Blob object to a File object with a specified file name. This function creates a new `File` object from a `Blob` and assigns the specified file name, MIME type (from the Blob), and last modification time.

## Import

```typescript
import { blobToFile } from "utility_lib";
```

## Function Definition

```typescript
export function blobToFile(blob: Blob, fileName: string): File {
  return new File([blob], fileName, {
    type: blob.type,
    lastModified: Date.now(),
  });
}
```

### Arguments

`blob: Blob`: The Blob object to be converted to a File.

`fileName: string`: The name to assign to the resulting File.

### Returns

`File`: Returns a new File object that represents the Blob with the specified name and properties.

### Example

```typescript
const myBlob = new Blob(["This is a test for a file"], { type: "text/plain" });
const myFile = blobToFile(myBlob, "test.txt");
myFile.name; // => 'test.txt'
myFile.type; // => 'text/plain'
myFile.lastModified; // => Timestamp of the last modification
```

### Tests

```typescript
describe("blobToFile", () => {
  it("should convert a text Blob loaded from file into a File with the same content", async () => {
    const filePath = path.resolve(__dirname, "test_big_data.txt");
    const content = fs.readFileSync(filePath, "utf-8");
    const blob = new Blob([content], { type: "text/plain" });

    const file = blobToFile(blob, "test_big_data.txt");

    expect(file).toBeInstanceOf(File);
    expect(file.name).toBe("test_big_data.txt");
    expect(file.type).toBe("text/plain");

    const fileText = await file.text();
    expect(fileText).toBe(content);
  });

  it("should convert a JSON Blob to a File and retain its structured content", async () => {
    const filePath = path.resolve(__dirname, "test_big_data.json");
    const jsonContent = fs.readFileSync(filePath, "utf-8");
    const parsed = JSON.parse(jsonContent);

    const blob = new Blob([jsonContent], { type: "application/json" });
    const file = blobToFile(blob, "test_big_data.json");

    expect(file).toBeInstanceOf(File);
    expect(file.name).toBe("test_big_data.json");
    expect(file.type).toBe("application/json");

    const fileText = await file.text();
    expect(JSON.parse(fileText)).toEqual(parsed);
  });

  it("should convert a Blob to a File with correct name and type", () => {
    const content = "Hello, world!";
    const blob = new Blob([content], { type: "text/plain" });
    const fileName = "greeting.txt";

    const file = blobToFile(blob, fileName);

    expect(file).toBeInstanceOf(File);
    expect(file.name).toBe(fileName);
    expect(file.type).toBe("text/plain");

    const now = Date.now();
    expect(file.lastModified).toBeGreaterThan(now - 1000);
    expect(file.lastModified).toBeLessThanOrEqual(now);
  });

  it("should retain the content of the original Blob", async () => {
    const text = "Some file content";
    const blob = new Blob([text], { type: "text/plain" });
    const file = blobToFile(blob, "example.txt");

    const fileText = await file.text();
    expect(fileText).toBe(text);
  });
});
```
