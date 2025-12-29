import { faker } from "@faker-js/faker";
import * as fs from "fs";

const generateFakeCAE = (count: number): (string | number)[] => {
  const values: (string | number)[] = [];

  for (let i = 0; i < count; i++) {
    const shouldBeValid = faker.datatype.boolean();

    if (shouldBeValid) {
      // Generate a valid CAE
      const validCae = faker.string.numeric({
        length: 5,
        allowLeadingZeros: true,
      });
      values.push(faker.datatype.boolean() ? validCae : parseInt(validCae, 10));
    } else {
      // Generate an invalid CAE
      const invalidOptions = [
        faker.string.numeric({ length: faker.number.int({ min: 1, max: 4 }) }),
        faker.string.numeric({ length: faker.number.int({ min: 6, max: 8 }) }),
        faker.string.alphanumeric({ length: 5 }),
        faker.lorem.word(),
        "",
        faker.number.float({ min: 0, max: 99999, fractionDigits: 2 }), // decimal number
      ];
      values.push(faker.helpers.arrayElement(invalidOptions));
    }
  }

  return values;
};

const caes = generateFakeCAE(100);
fs.writeFileSync("fake_CAEs.txt", caes.join("\n"));

console.log("✅ Generated 100 fake CAE values to fake_CAEs.txt");
