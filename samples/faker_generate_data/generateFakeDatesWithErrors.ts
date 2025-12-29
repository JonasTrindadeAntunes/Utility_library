import { faker } from "@faker-js/faker";
import * as fs from "fs";

const generateFakeDatesWithErrors = (count: number): string[] => {
  const lines: string[] = [];

  for (let i = 0; i < count; i++) {
    const shouldBeValid = Math.random() < 0.7; // 70% valid, 30% invalid

    if (shouldBeValid) {
      const date = faker.date.between({
        from: "2010-01-01T00:00:00.000Z",
        to: "2030-12-31T23:59:59.999Z",
      });

      const formats = [
        date.toISOString(),
        date.toUTCString(),
        date.toDateString(),
      ];
      lines.push(faker.helpers.arrayElement(formats));
    } else {
      const invalidSamples = [
        "not-a-date",
        "2025-13-40",
        "Feb 30 2022",
        "1234567890",
        "2025/14/01",
        "June 99, 2025",
        "2025-02-29T25:61:00Z",
        "null",
        "undefined",
      ];
      lines.push(faker.helpers.arrayElement(invalidSamples));
    }
  }

  return lines;
};

const lines = generateFakeDatesWithErrors(1000);
fs.writeFileSync("fake_dates_with_erros.txt", lines.join("\n"));

console.log(
  "✅ Saved 1000 mixed (valid + invalid) fake dates to fake_dates_with_erros.txt"
);
