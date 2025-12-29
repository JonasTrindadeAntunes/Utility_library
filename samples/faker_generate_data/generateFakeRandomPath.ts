import { faker } from "@faker-js/faker";
import * as fs from "fs";

const generateFakeRandomPath = (): string => {
  const depth = faker.number.int({ min: 0, max: 4 });
  const segments = [];

  for (let i = 0; i < depth; i++) {
    segments.push(faker.lorem.slug());
  }

  const path = segments.join("/");

  return faker.datatype.boolean() ? `https://www.example.com/${path}` : path;
};

const generateFakePaths = (count: number): string[] => {
  const results: string[] = [];

  for (let i = 0; i < count; i++) {
    results.push(generateFakeRandomPath());
  }

  return results;
};

const fakePaths = generateFakePaths(100);
fs.writeFileSync("fake_paths.txt", fakePaths.join("\n"));

console.log("✅ Generated 100 fake paths");
