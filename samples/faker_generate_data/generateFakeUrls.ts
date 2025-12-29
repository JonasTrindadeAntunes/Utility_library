import { faker } from "@faker-js/faker";
import * as fs from "fs";

const generateFakeUrls = (count: number): string[] => {
  const lines: string[] = [];

  for (let i = 0; i < count; i++) {
    const rand = Math.random();
    let url = "";

    if (rand < 0.4) {
      // 40% chance: valid secure URL
      url = `https://${faker.internet.domainName()}/${faker.lorem.slug()}`;
    }

    if (rand >= 0.4 && rand < 0.7) {
      // 30% chance: valid insecure URL
      url = `http://${faker.internet.domainName()}/${faker.lorem.slug()}`;
    }

    if (rand >= 0.7 && rand < 0.9) {
      // 20% chance: other valid protocol
      const protocol = faker.helpers.arrayElement(["ftp", "mailto", "file"]);
      url = `${protocol}://${faker.internet.domainName()}`;
    }

    if (rand >= 0.9) {
      // 10% chance: invalid URL
      url = faker.lorem.words({ min: 1, max: 4 });
    }

    lines.push(url);
  }

  return lines;
};

const fakeUrls = generateFakeUrls(1000);
fs.writeFileSync("fake_urls.txt", fakeUrls.join("\n"));

console.log("✅ Saved 1000 fake URLs to fake_urls.txt");
