---
sidebar_position: 2
title: "fileToBlob"
description: "Detailed documentation for the 'fileToBlob' function, this function takes a file as input."
tags: ["typescript", "files"]
version: "1.0.0"
---

# `fileToBlob` Function

## Introduction

The `fileToBlob` function converts a File object to a Blob object.

## Import

```typescript
import { fileToBlob } from "utility_lib";
```

## Function Definition

```typescript
export function fileToBlob(file: File): Blob {
  return new Blob([file], { type: file.type });
}
```

### Arguments

`file: File`: The file to convert.

### Returns

`Blob`: Returns a Blob object representing the file.

### Example

```typescript
const file = new File(["This is a test for a file"], "test.txt", {
  type: "text/plain",
});
const blob = fileToBlob(file); // Converts the file to a Blob

blob.type; // => 'text/plain'
blob.size; // => 25 (length of "This is a test for a file")
blob.text(); // Returns a promise that resolves to the text content of the Blob ("This is a test for a file")

const obj = { name: "jonas", age: 30, hobbies: ["sports", "gaming"] };
const blob = new File([JSON.stringify(obj)], "person.json", {
  type: "application/json",
});

blob.size; // => 55 (length of the JSON string)
blob.type; // => 'application/json'
blob.name; // => 'person.json'
blob.text(); // => "{\"name\":\"jonas\",\"age\":30,\"hobbies\":[\"sports\",\"gaming\"]}"
```

### Tests

```typescript
describe("fileToBlob", () => {
  it("should convert a real text file to a Blob", async () => {
    const filePath = path.resolve(__dirname, "test_big_data.txt");
    const content = fs.readFileSync(filePath, "utf-8");

    const file = new File([content], "test_big_data.txt", {
      type: "text/plain",
    });

    const blob = fileToBlob(file);

    expect(blob).toBeInstanceOf(Blob);
    expect(blob.type).toBe("text/plain");

    const blobText = await blob.text();
    expect(blobText).toBe(content);
  });

  it("should convert a real JSON file to a Blob with the correct MIME type and content", async () => {
    const filePath = path.resolve(__dirname, "test_big_data.json");
    const jsonContent = fs.readFileSync(filePath, "utf-8");
    const parsedJson = JSON.parse(jsonContent);

    const file = new File([jsonContent], "test_big_data.json", {
      type: "application/json",
    });

    const blob = fileToBlob(file);

    expect(blob).toBeInstanceOf(Blob);
    expect(blob.type).toBe("application/json");

    const blobText = await blob.text();
    expect(JSON.parse(blobText)).toEqual(parsedJson);
  });
});
```
