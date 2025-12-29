import { faker } from "@faker-js/faker";
import * as fs from "fs";

const generateFakeUrlsWithTokens = (count: number): string[] => {
  const lines: string[] = [];

  const tokens = [
    "user",
    "id",
    "name",
    "age",
    "job",
    "location",
    "token",
    "lang",
    "sort",
    "q",
    "debug",
    "mode",
    "ref",
  ];

  for (let i = 0; i < count; i++) {
    const rand = Math.random();
    const randomParams = [];

    const tokenCount = faker.number.int({ min: 1, max: 5 });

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
        case "name":
          value = `${faker.person.firstName()} ${faker.person.lastName()}`;
          break;
        case "age":
          value = faker.number.int({ min: 18, max: 100 }).toString();
          break;
        case "hobbies":
          value = faker.person.jobTitle();
          break;
        case "location":
          value = faker.location.streetAddress();
          break;
        case "token":
          value = faker.string.uuid();
          break;
        case "lang":
          value = faker.helpers.arrayElement(["en", "es", "fr", "de"]);
          break;
        case "sort":
          value = faker.helpers.arrayElement(["asc", "desc"]);
          break;
        case "q":
          value = faker.lorem.words(3);
          break;
        case "debug":
          value = faker.datatype.boolean().toString();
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

const fakeUrls = generateFakeUrlsWithTokens(1000);
fs.writeFileSync("fake_urls_with_tokens.txt", fakeUrls.join("\n"));

console.log("✅ Saved 1000 fake URLs with tokens to fake_urls_with_tokens.txt");
