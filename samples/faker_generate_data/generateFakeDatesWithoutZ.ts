import { faker } from "@faker-js/faker";
import * as fs from "fs";

const generateFakeDatesWithoutZ = (count: number): string[] => {
  const lines: string[] = [];

  for (let i = 0; i < count; i++) {
    const date = faker.date.between({
      from: "2010-01-01T00:00:00.000Z",
      to: "2030-12-31T00:00:00.000Z",
    });

    const dateStr = date.toISOString().split("T")[0];
    lines.push(dateStr);
  }

  return lines;
};

const lines = generateFakeDatesWithoutZ(1000);
fs.writeFileSync("fake_dates_without_z.txt", lines.join("\n"));

console.log("✅ Saved 1000 fake dates to fake_dates_without_z.txt");
