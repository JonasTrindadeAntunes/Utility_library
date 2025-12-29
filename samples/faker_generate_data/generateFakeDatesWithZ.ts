import { faker } from "@faker-js/faker";
import * as fs from "fs";

const generateFakeDates = (count: number): string[] => {
  const lines: string[] = [];

  for (let i = 0; i < count; i++) {
    const date = faker.date.between({
      from: "2010-01-01T00:00:00.000Z",
      to: "2030-12-31T00:00:00.000Z",
    });

    // const dateStr = date.toISOString().split("T")[0];
    // lines.push(date.toDateString());
    lines.push(date.toISOString());
    lines.push(date.toUTCString());
    // lines.push(date.toLocaleDateString());
    // lines.push(date.toTimeString());
    // lines.push(date.toLocaleTimeString());
  }

  return lines;
};

const lines = generateFakeDates(1000);
fs.writeFileSync("fake_dates_with_z.txt", lines.join("\n"));

console.log("✅ Saved 1000 fake dates to fake_dates_with_z.txt");
