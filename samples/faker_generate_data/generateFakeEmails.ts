import { faker } from "@faker-js/faker";
import * as fs from "fs";

const generateFakeEmails = (count: number): string[] => {
  const emails: string[] = [];

  for (let i = 0; i < count; i++) {
    const shouldBeValid = faker.datatype.boolean();

    if (shouldBeValid) {
      // Generate a valid email
      emails.push(faker.internet.email());
    } else {
      // Generate an invalid email
      const invalidOptions = [
        faker.word.words({ count: 2 }), // missing @ and domain
        `@${faker.internet.domainName()}`, // missing local part
        `${faker.lorem.word()}@`, // missing domain
        `${faker.lorem.word()}@${faker.lorem.word()}`, // missing .com .org
        faker.internet.email().replace("@", ""),
        `${faker.internet.username()}@@${faker.internet.domainName()}`, // double @
        `${faker.internet.username()}@.com`, // domain starts with dot
        ``,
      ];
      emails.push(faker.helpers.arrayElement(invalidOptions));
    }
  }

  return emails;
};

const emails = generateFakeEmails(100);
fs.writeFileSync("fake_emails.txt", emails.join("\n"));

console.log("✅ Generated 100 fake email to fake_emails.txt");
