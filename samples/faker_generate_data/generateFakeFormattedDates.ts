import { faker } from "@faker-js/faker";
import { writeFileSync } from "fs";

const formats = [
  "YYYY-MM-DD",
  "YYYY-MM-DDTHH:mm:ssZ",
  "DD/MM/YYYY HH:mm",
  "HH:mm:ss",
  "MM-DD-YYYY",
  "YYYY/MM/DD",
];

function generateFakeFormattedDates(count: number): string[] {
  const lines: string[] = [];

  for (let i = 0; i < count; i++) {
    const date = faker.date.between({
      from: "2000-01-01T00:00:00.000Z",
      to: "2035-12-31T23:59:59.000Z",
    });

    const format = faker.helpers.arrayElement(formats);

    const isoString = date.toISOString();
    lines.push(`${isoString}, ${format}`);
  }

  return lines;
}

const testLines = generateFakeFormattedDates(1000);
writeFileSync("fake_dates_formats.txt", testLines.join("\n"), "utf-8");

console.log("✅ Generated test input file: fake_dates_formats.txt");
