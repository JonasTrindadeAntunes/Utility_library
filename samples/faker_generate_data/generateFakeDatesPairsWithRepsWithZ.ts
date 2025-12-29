import { faker } from "@faker-js/faker";
import * as fs from "fs";

const generateFakeDatesPairsWithRepsWithZ = (count: number): string[] => {
  const lines: string[] = [];

  for (let i = 0; i < count; i++) {
    const date = faker.date.between({
      from: "2010-01-01T00:00:00.000Z",
      to: "2030-12-31T00:00:00.000Z",
    });

    const offsetDays = faker.number.int({ min: 0, max: 1000 }); // up to ~3 years apart
    const end = new Date(date.getTime() + offsetDays * 86400000); // 1 day = 86400000 ms

    // const startStr = date.toISOString().split("T")[0];
    // const endStr = end.toISOString().split("T")[0];

    const includeRep = faker.number.int({ min: 0, max: 1 });

    if (includeRep === 1)
      lines.push(`${date.toISOString()},${date.toISOString()}`);
    else lines.push(`${date.toISOString()},${end.toISOString()}`);
  }

  return lines;
};

const lines = generateFakeDatesPairsWithRepsWithZ(1000);
fs.writeFileSync("fake_dates_pairs_withReps.txt", lines.join("\n"));

console.log(
  "✅ Saved 1000 fake date pairs (some with reps) to fake_dates_pairs_withReps.txt"
);
