import { faker } from "@faker-js/faker";
import * as fs from "fs";

const generateFakeUrlsWithRepQueryParam = (count: number): string[] => {
  const lines: string[] = [];

  const tokens = ["user", "id", "token", "lang", "mode", "ref"];

  for (let i = 0; i < count; i++) {
    const rand = Math.random();
    const randomParams = [];

    // Select some random tokens and assign fake values
    const tokenCount = faker.number.int({ min: 1, max: 6 });

    for (let j = 0; j < tokenCount; j++) {
      const key = faker.helpers.arrayElement(tokens);
      let value: string;

      switch (key) {
        case "user":
          value = faker.internet.username();
          break;
        case "id":
          value = faker.string.uuid();
          break;
        case "token":
          value = faker.string.uuid();
          break;
        case "lang":
          value = faker.helpers.arrayElement(["en", "es", "fr", "de"]);
          break;
        case "mode":
          value = faker.helpers.arrayElement(["light", "dark"]);
          break;
        case "ref":
          value = faker.internet.url();
          break;
        default:
          value = faker.lorem.word();
          break;
      }

      randomParams.push(`${key}=${encodeURIComponent(value)}`);
    }

    const url = `https://example.com/?${randomParams.join("&")}`;
    lines.push(url);
  }

  return lines;
};

const fakeUrls = generateFakeUrlsWithRepQueryParam(1000);
fs.writeFileSync("fake_urls_with_rep_param.txt", fakeUrls.join("\n"));

console.log(
  "✅ Saved 1000 fake URLs with tokens to fake_urls_with_rep_param.txt"
);
