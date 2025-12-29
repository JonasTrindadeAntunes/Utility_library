import { faker } from "@faker-js/faker";
import * as fs from "fs";

const generateFakeYearMonthPairs = (count: number): string[] => {
  const lines: string[] = [];

  for (let i = 0; i < count; i++) {
    const year = faker.number.int({ min: 1900, max: 2100 });
    const month = faker.number.int({ min: 1, max: 12 }); // 1 = January, 12 = December
    lines.push(`${year}, ${month}`);
  }

  return lines;
};

const lines = generateFakeYearMonthPairs(1000);
fs.writeFileSync("fake_year_month_pairs_DaysInMonth.txt", lines.join("\n"));

console.log(
  "✅ Saved fake year-month pairs to fake_year_month_pairs_DaysInMonth.txt"
);
