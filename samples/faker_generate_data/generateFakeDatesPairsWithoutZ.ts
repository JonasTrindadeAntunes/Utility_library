import { faker } from "@faker-js/faker";
import * as fs from "fs";

const generateFakeDatesPairsWithoutZ = (count: number): string[] => {
  const lines: string[] = [];

  for (let i = 0; i < count; i++) {
    const start = faker.date.between({
      from: "2010-01-01T00:00:00.000Z",
      to: "2030-12-31T00:00:00.000Z",
    });

    const offsetDays = faker.number.int({ min: 0, max: 1000 }); // up to ~3 years apart
    const end = new Date(start.getTime() + offsetDays * 86400000); // 1 day = 86400000 ms

    const startStr = start.toISOString().split("T")[0];
    const endStr = end.toISOString().split("T")[0];

    lines.push(`${startStr},${endStr}`);
  }

  return lines;
};

const lines = generateFakeDatesPairsWithoutZ(1000);
fs.writeFileSync("fake_dates_pairs_withoutZ.txt", lines.join("\n"));

console.log("✅ Saved 1000 fake date pairs to fake_dates_pairs_withoutZ.txt");
