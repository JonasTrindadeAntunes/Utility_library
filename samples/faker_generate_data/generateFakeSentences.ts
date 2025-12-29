import { faker } from "@faker-js/faker";
import * as fs from "fs";

const generateFakeSentences = (count: number): string[] => {
  const sentences: string[] = [];

  for (let i = 0; i < count; i++) {
    const sentence = faker.lorem.sentence({ min: 4, max: 10 });
    sentences.push(sentence);
  }

  return sentences;
};

const fakeSentences = generateFakeSentences(1000);

fs.writeFileSync("fake_sentences.txt", fakeSentences.join("\n"));

console.log("✅ Generated 1000 random sentences for slug testing.");
